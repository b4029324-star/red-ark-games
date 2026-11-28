// Environments: three selectable maps, built into a root group so a map can be swapped.
var World = (function () {
  var W = {
    scene: null, camera: null, renderer: null,
    bounds: { x: 8.5, z: 27 },
    quality: 'high', shakeAmt: 0, sun: null, fill: null,
    root: null, mapId: 'gali', maps: [], onMap: null, spawn: { x: 0, z: 6 }
  };
  var cam = {
    yaw: 0.35, pitch: 0.30, dist: 7.6,
    target: new THREE.Vector3(0, 1.1, 4),
    pos: new THREE.Vector3(0, 5, 12)
  };
  var tmpV = new THREE.Vector3();
  var tmpV2 = new THREE.Vector3();
  var ray = new THREE.Raycaster();
  var ndc = new THREE.Vector2();
  var groundPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  var shadowsOn = true;
  var blobMat = null;

  W.maps = [
    { id: 'gali', name: 'Gali Bazaar', tag: 'DAY', desc: 'Shuttered shops, wires and hot afternoon light.' },
    { id: 'night', name: 'Night Bazaar', tag: 'NIGHT', desc: 'The same street after dark — lanterns and neon.' },
    { id: 'yard', name: 'Concrete Yard', tag: 'DAY', desc: 'Walled compound, pillars, gravel and a ramp.' },
    { id: 'roof', name: 'Rooftop Terrace', tag: 'NIGHT', desc: 'Water tanks, laundry lines and a city glowing below.' },
    { id: 'ghat', name: 'Dusk Ghat', tag: 'DUSK', desc: 'River steps, temple pillars and oil lamps at sunset.' },
    { id: 'shed', name: 'Warehouse', tag: 'DAY', desc: 'Steel columns, crate stacks and a lamplit loading floor.' },
    { id: 'pass', name: 'Underpass', tag: 'NIGHT', desc: 'Sodium light, fat pillars, graffiti and wet concrete.' },
    { id: 'gaon', name: 'Village Square', tag: 'DAY', desc: 'Mud huts, a banyan tree, a well and a hay cart.' }
  ];

  // ------------------------------------------------------------- small utils
  function canvasTexture(w, h, draw, rx, ry) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx || 1, ry || 1);
    // sharp ground at grazing angles, within what the GPU allows
    var maxA = (W.renderer && W.renderer.capabilities) ? W.renderer.capabilities.getMaxAnisotropy() : 1;
    t.anisotropy = Math.max(1, Math.min(8, maxA));
    return t;
  }

  function speckle(ctx, w, h, n, alpha, lo, hi) {
    for (var i = 0; i < n; i++) {
      var v = lo + Math.floor(Math.random() * (hi - lo));
      ctx.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + alpha + ')';
      var s = 1 + Math.random() * 3;
      ctx.fillRect(Math.random() * w, Math.random() * h, s, s);
    }
  }

  function cssHex(n) {
    return '#' + ('000000' + (n >>> 0).toString(16)).slice(-6);
  }

  // lighten (amt > 0) or darken (amt < 0) a packed colour
  function shade(n, amt) {
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    function f(c) { return Math.max(0, Math.min(255, Math.round(amt >= 0 ? c + (255 - c) * amt : c * (1 + amt)))); }
    return 'rgb(' + f(r) + ',' + f(g) + ',' + f(b) + ')';
  }

  // Equirectangular sky: gradient, haze band at the horizon and a soft sun bloom.
  // Used as the backdrop and, through PMREM, as the image-based light rig, which
  // is what gives the roughness/metalness materials their realistic response.
  function makeSkyTexture(pal) {
    var t = canvasTexture(512, 256, function (ctx, w, h) {
      var horizon = Math.round(h * 0.54);
      var sky = ctx.createLinearGradient(0, 0, 0, horizon);
      sky.addColorStop(0, shade(pal.sky, -0.42));
      sky.addColorStop(0.55, shade(pal.sky, -0.06));
      sky.addColorStop(1, shade(pal.fog, 0.14));
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, horizon);

      var ground = ctx.createLinearGradient(0, horizon, 0, h);
      ground.addColorStop(0, shade(pal.fog, 0.02));
      ground.addColorStop(1, shade(pal.hemiGround, -0.34));
      ctx.fillStyle = ground;
      ctx.fillRect(0, horizon, w, h - horizon);

      var sx = w * 0.68, sy = horizon * 0.4;
      var bloom = ctx.createRadialGradient(sx, sy, 1, sx, sy, w * 0.26);
      bloom.addColorStop(0, 'rgba(255,248,226,0.95)');
      bloom.addColorStop(0.1, 'rgba(255,240,203,0.6)');
      bloom.addColorStop(0.4, 'rgba(255,229,178,0.14)');
      bloom.addColorStop(1, 'rgba(255,229,178,0)');
      ctx.fillStyle = bloom;
      ctx.fillRect(0, 0, w, horizon);

      for (var i = 0; i < 10; i++) {
        var cy = 6 + Math.random() * horizon * 0.78;
        ctx.fillStyle = 'rgba(255,255,255,' + (0.03 + Math.random() * 0.05).toFixed(3) + ')';
        ctx.beginPath();
        ctx.ellipse(Math.random() * w, cy, 40 + Math.random() * 150, 3 + Math.random() * 7, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.encoding = THREE.sRGBEncoding;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    return t;
  }

  var envTarget = null;

  function applyEnvironment(tex) {
    if (!W.renderer || !THREE.PMREMGenerator) return;
    if (!W.pmrem) W.pmrem = new THREE.PMREMGenerator(W.renderer);
    if (envTarget) { envTarget.dispose(); envTarget = null; }
    try {
      if (W.pmrem.compileEquirectangularShader) W.pmrem.compileEquirectangularShader();
      envTarget = W.pmrem.fromEquirectangular(tex);
      W.scene.environment = envTarget.texture;
    } catch (err) {
      W.scene.environment = null;
    }
  }

  function std(color, rough, extra) {
    var o = { color: color, roughness: rough === undefined ? 0.95 : rough };
    if (extra) for (var k in extra) o[k] = extra[k];
    return new THREE.MeshStandardMaterial(o);
  }

  // Flat sections (road, paint, sidewalk slabs) get polygon offset so they never
  // z-fight with the ground plane they sit a couple of centimetres above.
  function flat(w, d, mat, x, y, z) {
    var m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), mat);
    m.rotation.x = -Math.PI / 2;
    m.position.set(x, y, z);
    m.receiveShadow = shadowsOn;
    m.renderOrder = 1;
    W.root.add(m);
    return m;
  }

  function box(w, h, d, mat, x, y, z, parent) {
    var m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    m.castShadow = shadowsOn;
    m.receiveShadow = shadowsOn;
    (parent || W.root).add(m);
    return m;
  }

  function cyl(r1, r2, h, seg, mat, x, y, z) {
    var m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), mat);
    m.position.set(x, y, z);
    m.castShadow = shadowsOn;
    m.receiveShadow = shadowsOn;
    W.root.add(m);
    return m;
  }

  function line(points, color) {
    var geo = new THREE.BufferGeometry().setFromPoints(points);
    var l = new THREE.Line(geo, new THREE.LineBasicMaterial({ color: color || 0x241f1b }));
    W.root.add(l);
    return l;
  }

  function groundTex(base, streak) {
    return canvasTexture(256, 256, function (ctx, w, h) {
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, w, h);

      // broad uneven patches: worn concrete, damp spots, old repairs
      for (var i = 0; i < 24; i++) {
        var r = 16 + Math.random() * 56;
        var gx = Math.random() * w, gy = Math.random() * h;
        var tone = Math.random() < 0.5 ? 255 : 0;
        var patch = ctx.createRadialGradient(gx, gy, 1, gx, gy, r);
        patch.addColorStop(0, 'rgba(' + tone + ',' + tone + ',' + tone + ',0.05)');
        patch.addColorStop(1, 'rgba(' + tone + ',' + tone + ',' + tone + ',0)');
        ctx.fillStyle = patch;
        ctx.beginPath();
        ctx.arc(gx, gy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      speckle(ctx, w, h, 2400, 0.13, 70, 210);
      speckle(ctx, w, h, 500, 0.22, 30, 105);

      // hairline cracks so the surface reads as aged rather than flat
      ctx.strokeStyle = 'rgba(38,32,26,0.28)';
      ctx.lineWidth = 1;
      for (var c = 0; c < 6; c++) {
        var x = Math.random() * w, y = Math.random() * h;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (var seg = 0; seg < 6; seg++) {
          x += (Math.random() - 0.5) * 44;
          y += (Math.random() - 0.5) * 44;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      if (streak) {
        ctx.strokeStyle = 'rgba(90,80,66,0.3)';
        for (var k = 0; k < 12; k++) {
          ctx.beginPath();
          ctx.moveTo(Math.random() * w, 0);
          ctx.lineTo(Math.random() * w, h);
          ctx.stroke();
        }
      }
    }, 40, 40);
  }

  // Patchy roughness so rain-worn ground catches the light unevenly.
  function groundRough(lo, hi) {
    return canvasTexture(128, 128, function (ctx, w, h) {
      ctx.fillStyle = 'rgb(' + hi + ',' + hi + ',' + hi + ')';
      ctx.fillRect(0, 0, w, h);
      for (var i = 0; i < 160; i++) {
        var r = 4 + Math.random() * 26;
        var v = lo + Math.random() * (hi - lo);
        var gx = Math.random() * w, gy = Math.random() * h;
        var g2 = ctx.createRadialGradient(gx, gy, 1, gx, gy, r);
        g2.addColorStop(0, 'rgba(' + v + ',' + v + ',' + v + ',0.7)');
        g2.addColorStop(1, 'rgba(' + v + ',' + v + ',' + v + ',0)');
        ctx.fillStyle = g2;
        ctx.beginPath();
        ctx.arc(gx, gy, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }, 24, 24);
  }

  function bigGround(size, base, streak) {
    var mat = new THREE.MeshStandardMaterial({
      color: 0xffffff, map: groundTex(base, streak), roughness: 0.95,
      roughnessMap: groundRough(90, 255), metalness: 0, envMapIntensity: 0.55
    });
    var g = new THREE.Mesh(new THREE.PlaneGeometry(size, size), mat);
    g.rotation.x = -Math.PI / 2;
    g.receiveShadow = shadowsOn;
    W.root.add(g);
    return g;
  }

  // ------------------------------------------------------------- street map
  var STREET = { half: 4.5, walkOut: 8.9, front: 9.0, end: 28.2, rows: [-24, -16, -8, 0, 8, 16, 24] };

  function buildStreet(pal) {
    bigGround(200, pal.ground, true);

    var roadMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.76, metalness: 0, envMapIntensity: 1.1,
      map: canvasTexture(128, 128, function (ctx, w, h) {
        ctx.fillStyle = pal.road;
        ctx.fillRect(0, 0, w, h);
        for (var p = 0; p < 14; p++) {
          var r = 8 + Math.random() * 26;
          var gx = Math.random() * w, gy = Math.random() * h;
          var tone = Math.random() < 0.5 ? 255 : 0;
          var pg = ctx.createRadialGradient(gx, gy, 1, gx, gy, r);
          pg.addColorStop(0, 'rgba(' + tone + ',' + tone + ',' + tone + ',0.06)');
          pg.addColorStop(1, 'rgba(' + tone + ',' + tone + ',' + tone + ',0)');
          ctx.fillStyle = pg;
          ctx.beginPath();
          ctx.arc(gx, gy, r, 0, Math.PI * 2);
          ctx.fill();
        }
        speckle(ctx, w, h, 900, 0.18, 50, 150);
      }, 3, 26),
      roughnessMap: groundRough(70, 235),
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    flat(9, STREET.end * 2, roadMat, 0, 0.02, 0);

    var walkMat = new THREE.MeshStandardMaterial({
      color: pal.walk, roughness: 0.88, metalness: 0, envMapIntensity: 0.7,
      roughnessMap: groundRough(110, 255),
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    var curbMat = std(pal.curb, 0.9);
    var dashMat = new THREE.MeshStandardMaterial({
      color: pal.dash, roughness: 0.9,
      polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6
    });

    for (var s = -1; s <= 1; s += 2) {
      // sidewalk runs right up to the shopfront so there is no bare strip
      flat(STREET.walkOut - 4.85, STREET.end * 2, walkMat, s * (4.85 + (STREET.walkOut - 4.85) / 2), 0.05, 0);
      box(0.35, 0.2, STREET.end * 2, curbMat, s * 4.675, 0.1, 0);
    }
    for (var z0 = -STREET.end + 1.5; z0 < STREET.end; z0 += 6) {
      flat(0.2, 2.6, dashMat, 0, 0.035, z0);
    }

    var idx = 0;
    for (var r = 0; r < STREET.rows.length; r++) {
      for (var side = -1; side <= 1; side += 2) {
        shop(side, STREET.rows[r], 8.05, 7 + (idx % 3) * 1.8, idx++, pal);
      }
    }

    // end walls sit exactly where the street stops, so the road cannot poke through
    box(17.6, 11, 1.2, std(pal.wall[1], 0.94), 0, 5.5, -STREET.end - 0.6);
    box(17.6, 10, 1.2, std(pal.wall[3], 0.94), 0, 5, STREET.end + 0.6);
    box(17.6, 0.3, 1.5, std(pal.curb, 0.9), 0, 11, -STREET.end - 0.6);

    poles(pal);
    trees();
    if (pal.lights) stringLights(pal);
    if (pal.neon) neonSigns(pal);
  }

  function shop(side, z, depth, height, idx, pal) {
    var front = STREET.front;
    var wallMat = std(pal.wall[idx % pal.wall.length], 0.94);
    // solid block behind the facade
    box(7.2, height, depth, wallMat, side * (front + 3.6), height / 2, z);
    box(7.3, 0.28, depth + 0.06, std(pal.curb, 0.9), side * (front + 3.6), height + 0.14, z);

    // shutters, door, glass — pulled just clear of the facade to avoid z-fighting
    var fx = side * (front - 0.05);
    box(0.1, 2.5, Math.min(3.2, depth - 1.2), std(0x7c8f96, 0.35, { metalness: 0.2 }), fx, 1.35, z);
    box(0.12, 0.22, Math.min(3.4, depth - 1), std(0x2b2722, 0.95), fx - side * 0.02, 2.72, z);
    box(0.1, 1.3, 0.95, std(pal.shutter, 0.6, { metalness: 0.4 }), fx - side * 0.03, 3.35, z - depth * 0.24);
    if (pal.glow) {
      box(0.06, 2.3, Math.min(2.8, depth - 1.6), new THREE.MeshStandardMaterial({
        color: 0xffcf8a, emissive: 0xffa64d, emissiveIntensity: 0.55, roughness: 0.8
      }), fx - side * 0.03, 1.3, z + 0.9);
    }

    // awning
    var cloth = std(pal.cloth[idx % pal.cloth.length], 0.95, { side: THREE.DoubleSide });
    var aw = new THREE.Mesh(new THREE.PlaneGeometry(depth - 0.4, 1.9), cloth);
    aw.rotation.set(-Math.PI / 2 + 0.22, side > 0 ? Math.PI / 2 : -Math.PI / 2, 0);
    aw.position.set(fx - side * 0.95, 2.85, z);
    aw.castShadow = shadowsOn;
    W.root.add(aw);

    // signboard with painted name
    var names = ['CHAI', 'KIRANA', 'PAAN', 'TAILOR', 'MOBILE', 'DHABA'];
    var sc = canvasTexture(256, 64, function (ctx, cw, ch) {
      ctx.fillStyle = '#20180f';
      ctx.fillRect(0, 0, cw, ch);
      ctx.fillStyle = ['#f1c14a', '#f4efe3', '#e2643c'][idx % 3];
      ctx.font = 'bold 34px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(names[idx % names.length], cw / 2, ch / 2);
    }, 1, 1);
    var signMat = new THREE.MeshStandardMaterial({ map: sc, roughness: 0.8 });
    if (pal.glow) { signMat.emissive = new THREE.Color(0xffa23a); signMat.emissiveIntensity = 0.5; signMat.emissiveMap = sc; }
    box(0.12, 0.56, depth - 0.9, signMat, fx - side * 0.06, 3.62, z);

    // upper windows
    var floors = Math.max(1, Math.floor((height - 3.6) / 2.4));
    var winMat = pal.glow
      ? new THREE.MeshStandardMaterial({ color: 0xffe6b8, emissive: 0xffb04a, emissiveIntensity: 0.35, roughness: 0.4 })
      : std(0x7c8f96, 0.35, { metalness: 0.2 });
    for (var f = 0; f < floors; f++) {
      box(0.1, 1.1, 1.05, winMat, fx, 4.5 + f * 2.4, z - depth * 0.22);
      box(0.1, 1.1, 1.05, winMat, fx, 4.5 + f * 2.4, z + depth * 0.22);
      box(0.14, 0.1, 2.6, std(0x2b2722, 0.95), fx, 4.02 + f * 2.4, z);
    }
    if (idx % 3 === 0) box(1.2, 1.1, 1.2, std(pal.tank, 0.9), side * (front + 4.6), height + 0.7, z + 1.2);
    if (idx % 4 === 1) box(0.85, 0.6, 0.6, std(0x6f7478, 0.45, { metalness: 0.7 }), fx - side * 0.3, 3.15, z + depth * 0.3);
  }

  function poles(pal) {
    var poleMat = std(0x6f7478, 0.45, { metalness: 0.8 });
    var zs = [-22, -10, 2, 14, 26];
    for (var i = 0; i < zs.length; i++) {
      var px = (i % 2 === 0) ? 5.5 : -5.5;
      cyl(0.11, 0.15, 7.6, 8, poleMat, px, 3.8, zs[i]);
      box(1.3, 0.1, 0.12, poleMat, px, 7.1, zs[i]);
      if (i < zs.length - 1) {
        var nx = ((i + 1) % 2 === 0) ? 5.5 : -5.5;
        for (var k = 0; k < 3; k++) {
          var pts = [];
          for (var t = 0; t <= 8; t++) {
            var u = t / 8;
            var sag = Math.sin(u * Math.PI) * (0.7 + k * 0.12);
            pts.push(new THREE.Vector3(px + (nx - px) * u, 7.05 - k * 0.26 - sag, zs[i] + (zs[i + 1] - zs[i]) * u));
          }
          line(pts, 0x241f1b);
        }
      }
    }
  }

  function trees() {
    var woodMat = std(0x6d4b2c, 0.9);
    var leafMat = std(0x4b7a3a, 0.95);
    for (var tz = -21; tz <= 21; tz += 7) {
      for (var ts = -1; ts <= 1; ts += 2) {
        if ((tz * 3 + ts) % 2 === 0) continue;
        var tx = ts * 6.8;
        cyl(0.16, 0.22, 2.6, 8, woodMat, tx, 1.3, tz + 1.5);
        for (var b = 0; b < 3; b++) {
          var ball = new THREE.Mesh(new THREE.SphereGeometry(0.95 - b * 0.12, 10, 8), leafMat);
          ball.position.set(tx + (b - 1) * 0.5, 2.9 + b * 0.35, tz + 1.5 + (b % 2 ? 0.4 : -0.3));
          ball.castShadow = shadowsOn;
          W.root.add(ball);
        }
      }
    }
  }

  function stringLights(pal) {
    var bulbGeo = new THREE.SphereGeometry(0.055, 6, 5);
    var bulbMat = new THREE.MeshBasicMaterial({ color: 0xffd27a });
    for (var lz = -16; lz <= 24; lz += 8) {
      for (var bn = 0; bn < 15; bn++) {
        var u = bn / 14;
        var bulb = new THREE.Mesh(bulbGeo, bulbMat);
        bulb.position.set(-5.2 + u * 10.4, 5.35 - Math.sin(u * Math.PI) * 0.6, lz);
        W.root.add(bulb);
      }
      var pts = [];
      for (var q = 0; q <= 12; q++) {
        var u3 = q / 12;
        pts.push(new THREE.Vector3(-5.2 + u3 * 10.4, 5.35 - Math.sin(u3 * Math.PI) * 0.6, lz));
      }
      line(pts, 0x2a2520);
      if (pal.lampLights) {
        var pl = new THREE.PointLight(0xffb066, 1.5, 16, 2);
        pl.position.set(0, 4.9, lz);
        W.root.add(pl);
      }
    }
  }

  function neonSigns() {
    var cols = [0x39e6ff, 0xff4d8d, 0xffd166, 0x7cff6b];
    for (var i = 0; i < 8; i++) {
      var side = i % 2 ? 1 : -1;
      var mat = new THREE.MeshBasicMaterial({ color: cols[i % cols.length] });
      box(0.09, 0.42, 2.4, mat, side * 8.86, 4.3 + (i % 2) * 1.3, -22 + i * 6.4);
    }
  }

  // ------------------------------------------------------------- concrete yard
  function buildYard(pal) {
    bigGround(140, pal.ground, true);
    var slabMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.98,
      map: canvasTexture(256, 256, function (ctx, w, h) {
        ctx.fillStyle = '#9a978e';
        ctx.fillRect(0, 0, w, h);
        speckle(ctx, w, h, 1400, 0.18, 70, 190);
        ctx.strokeStyle = 'rgba(70,70,68,0.35)';
        ctx.lineWidth = 2;
        for (var i = 0; i <= 4; i++) {
          ctx.beginPath(); ctx.moveTo(i * 64, 0); ctx.lineTo(i * 64, h); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(0, i * 64); ctx.lineTo(w, i * 64); ctx.stroke();
        }
      }, 4, 4),
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    flat(27, 27, slabMat, 0, 0.03, 0);

    var wallMat = std(0xa9a49a, 0.97);
    var trimMat = std(0x6f6c66, 0.95);
    var s;
    for (s = -1; s <= 1; s += 2) {
      box(1.2, 4.2, 28, wallMat, s * 13.6, 2.1, 0);
      box(1.5, 0.26, 28, trimMat, s * 13.6, 4.25, 0);
      box(28, 4.2, 1.2, wallMat, 0, 2.1, s * 13.6);
      box(28, 0.26, 1.5, trimMat, 0, 4.25, s * 13.6);
    }
    // gate gap in the +z wall, with two posts
    box(0.9, 4.6, 0.9, trimMat, -2.4, 2.3, 13.6);
    box(0.9, 4.6, 0.9, trimMat, 2.4, 2.3, 13.6);
    box(4.6, 0.35, 0.5, trimMat, 0, 4.5, 13.6);

    // hazard paint by the gate
    var paint = new THREE.MeshBasicMaterial({
      color: 0xd8b23a, transparent: true, opacity: 0.75,
      polygonOffset: true, polygonOffsetFactor: -6, polygonOffsetUnits: -6
    });
    for (var i = 0; i < 6; i++) flat(0.35, 1.6, paint, -2.2 + i * 0.9, 0.05, 11.6);

    // pillars
    var colMat = std(0xbdb8ac, 0.95);
    var spots = [[-6.5, -6.5], [6.5, -6.5], [-6.5, 6.5], [6.5, 6.5], [0, -9]];
    for (var k = 0; k < spots.length; k++) {
      cyl(0.42, 0.46, 4.6, 12, colMat, spots[k][0], 2.3, spots[k][1]);
      box(1.1, 0.22, 1.1, trimMat, spots[k][0], 4.7, spots[k][1]);
    }

    // raised platform + ramp
    box(6.4, 1.3, 5.2, trimMat, 6.6, 0.65, -8.4);
    box(6.4, 0.2, 5.2, colMat, 6.6, 1.4, -8.4);
    var ramp = box(4.4, 0.24, 6.6, colMat, 6.6, 0.78, -2.6);
    ramp.rotation.x = -0.2;

    // water tank on legs
    var legMat = std(0x5d5a54, 0.9);
    for (var l = 0; l < 4; l++) {
      box(0.16, 3.4, 0.16, legMat, -8.4 + (l % 2) * 2.2, 1.7, -9.6 + ((l / 2) | 0) * 2.2);
    }
    cyl(1.3, 1.3, 1.8, 16, std(pal.tank, 0.85), -7.3, 4.3, -8.5);
    cyl(1.36, 1.36, 0.18, 16, trimMat, -7.3, 5.25, -8.5);

    // floodlight masts
    for (var f = 0; f < 4; f++) {
      var fx2 = (f % 2 ? 1 : -1) * 11.2;
      var fz = (f > 1 ? 1 : -1) * 11.2;
      cyl(0.09, 0.12, 5.4, 8, legMat, fx2, 2.7, fz);
      box(0.7, 0.45, 0.3, std(0x2b2722, 0.6), fx2, 5.5, fz);
      var spot = new THREE.SpotLight(0xffe0b0, 1.1, 26, 0.7, 0.5, 1.4);
      spot.position.set(fx2, 5.4, fz);
      spot.target.position.set(fx2 * 0.2, 0, fz * 0.2);
      W.root.add(spot);
      W.root.add(spot.target);
    }

    // shed roof along one wall
    box(12, 0.22, 4.4, std(0x8a8f92, 0.6, { metalness: 0.5 }), -5, 3.6, -11);
    for (var p = 0; p < 3; p++) cyl(0.08, 0.08, 3.6, 6, legMat, -10.4 + p * 5.4, 1.8, -9.4);
  }

  // ------------------------------------------------------------- rooftop terrace
  function buildRoof(pal) {
    bigGround(120, '#33363b', true);
    var deckMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.94,
      map: canvasTexture(128, 128, function (ctx, w, h) {
        ctx.fillStyle = '#6b6a64';
        ctx.fillRect(0, 0, w, h);
        speckle(ctx, w, h, 700, 0.22, 60, 170);
      }, 9, 9),
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    flat(24, 24, deckMat, 0, 0.04, 0);

    var wallMat = std(0x8f8b80, 0.97);
    var trimMat = std(0x625f57, 0.95);
    for (var s = -1; s <= 1; s += 2) {
      box(25, 1.0, 0.5, wallMat, 0, 0.5, s * 12.2);
      box(0.5, 1.0, 25, wallMat, s * 12.2, 0.5, 0);
      box(25.4, 0.14, 0.7, trimMat, 0, 1.06, s * 12.2);
      box(0.7, 0.14, 25.4, trimMat, s * 12.2, 1.06, 0);
    }

    // stair hut, with a lit window strip
    box(5, 3.2, 4.4, std(pal.wall[0], 0.95), -7.4, 1.6, -8.6);
    box(5.4, 0.22, 4.8, trimMat, -7.4, 3.3, -8.6);
    box(1.1, 2.1, 0.12, std(0x2b2722, 0.9), -7.4, 1.05, -6.4);
    box(2.4, 0.5, 0.1, new THREE.MeshStandardMaterial({
      color: 0xffdca8, emissive: 0xffa845, emissiveIntensity: 0.8, roughness: 0.6
    }), -5.2, 2.4, -6.4);

    // water tanks on legs
    var legMat = std(0x54554f, 0.9);
    for (var t = 0; t < 2; t++) {
      var tx = 7.2, tz = -7.4 + t * 4.2;
      for (var l = 0; l < 4; l++) box(0.14, 1.7, 0.14, legMat, tx - 1 + (l % 2) * 2, 0.85, tz - 1 + ((l / 2) | 0) * 2);
      cyl(1.05, 1.05, 1.9, 14, std(pal.tank, 0.8), tx, 2.65, tz);
      cyl(1.1, 1.1, 0.14, 14, trimMat, tx, 3.68, tz);
    }

    // AC units with fan faces
    for (var a = 0; a < 3; a++) {
      var ax = -3.2 + a * 3.4, az = -11.2;
      box(1.5, 1.0, 1.5, std(0x9aa0a2, 0.7, { metalness: 0.25 }), ax, 0.5, az);
      var fan = cyl(0.5, 0.5, 0.08, 12, std(0x2a2c2d, 0.6), ax, 1.03, az);
      fan.rotation.x = Math.PI / 2;
    }

    // laundry lines with hanging cloth
    for (var w2 = 0; w2 < 2; w2++) {
      var z2 = 1.5 + w2 * 3.4;
      line([new THREE.Vector3(-9, 2.6, z2), new THREE.Vector3(9, 2.6, z2)], 0x3a3a38);
      for (var c = 0; c < 4; c++) {
        var cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 1.7),
          std(pal.cloth[(c + w2) % pal.cloth.length], 0.95, { side: THREE.DoubleSide }));
        cloth.position.set(-6.5 + c * 4, 1.75, z2);
        cloth.rotation.y = Math.PI / 2;
        cloth.castShadow = shadowsOn;
        W.root.add(cloth);
      }
    }

    // vents, antenna, a satellite dish
    cyl(0.32, 0.32, 1.3, 10, std(0x77797a, 0.7), 1.6, 0.65, -3.2);
    cyl(0.05, 0.05, 4.2, 6, legMat, -1.2, 2.1, 8.2);
    box(1.5, 0.06, 0.06, legMat, -1.2, 3.6, 8.2);
    var dish = cyl(0.85, 0.55, 0.22, 14, std(0xd8d6cd, 0.6), 4.6, 1.5, 9.2);
    dish.rotation.set(-0.5, 0, 0.3);
    cyl(0.07, 0.07, 1.5, 6, legMat, 4.6, 0.75, 9.2);

    // one warm bulb so the terrace reads at night
    var bulb = new THREE.PointLight(0xffb45c, 1.4, 18, 2);
    bulb.position.set(-4.2, 3.0, -6.2);
    W.root.add(bulb);
    box(0.24, 0.24, 0.24, new THREE.MeshBasicMaterial({ color: 0xffd08a }), -4.2, 3.0, -6.2);
  }

  // ------------------------------------------------------------- riverside ghat
  function buildGhat(pal) {
    bigGround(170, pal.ground, true);
    var stone = std(0xa89d88, 0.96);
    var stoneDark = std(0x887e6c, 0.97);

    flat(26, 26, stone, 0, 0.03, -6);
    for (var i = 0; i < 7; i++) {
      box(26, 0.3, 1.9, i % 2 ? stoneDark : stone, 0, -0.15 - i * 0.3, 7.4 + i * 1.85);
    }

    // river
    var water = new THREE.Mesh(new THREE.PlaneGeometry(90, 50),
      new THREE.MeshStandardMaterial({ color: pal.water, roughness: 0.22, metalness: 0.55 }));
    water.rotation.x = -Math.PI / 2;
    water.position.set(0, -2.35, 26);
    W.root.add(water);

    // temple front on the -x side: pillars, plinth, hanging lamps
    box(7.4, 0.5, 12, stoneDark, -9.6, 0.25, -4);
    for (var p = 0; p < 3; p++) {
      cyl(0.3, 0.34, 4.4, 10, std(0xc6b79c, 0.9), -9.6, 2.5, -9 + p * 4.6);
      box(0.9, 0.2, 0.9, stoneDark, -9.6, 4.8, -9 + p * 4.6);
      cyl(0.14, 0.1, 0.34, 8, new THREE.MeshStandardMaterial({
        color: 0xffd9a0, emissive: 0xff9a33, emissiveIntensity: 1.1, roughness: 0.7
      }), -9.6, 3.9, -9 + p * 4.6);
    }
    box(1.2, 4.0, 11, std(pal.wall[0], 0.95), -11.4, 2.0, -4);

    // river steps lamp posts
    for (var g = 0; g < 2; g++) {
      var lz = 5.5 + g * 4.2;
      cyl(0.09, 0.12, 2.5, 8, stoneDark, 8.6, 1.25, lz);
      cyl(0.16, 0.12, 0.3, 8, new THREE.MeshStandardMaterial({
        color: 0xffe2b0, emissive: 0xffa23a, emissiveIntensity: 1.2, roughness: 0.6
      }), 8.6, 2.6, lz);
    }

    // boats pulled up on the water
    for (var b = 0; b < 2; b++) {
      var bx = -5 + b * 9;
      var hull = box(1.8, 0.6, 5, std(0x5b4a34, 0.9), bx, -1.9, 20);
      hull.rotation.z = 0.12;
      box(1.2, 0.12, 3.6, std(0x7a6444, 0.92), bx, -1.58, 20);
    }

    // palms on the dry side
    for (var t2 = 0; t2 < 2; t2++) {
      var px2 = 10.4 - t2 * 2.2, pz2 = -8 + t2 * 3;
      var trunk = cyl(0.16, 0.24, 5.2, 8, std(0x6f5b41, 0.95), px2, 2.6, pz2);
      trunk.rotation.z = t2 ? -0.08 : 0.06;
      for (var f = 0; f < 6; f++) {
        var ang = (f / 6) * Math.PI * 2;
        var leaf = box(0.22, 0.06, 3.2, std(0x3f6b34, 0.95), px2 + Math.sin(ang) * 1.3, 5.1, pz2 + Math.cos(ang) * 1.3);
        leaf.rotation.y = ang;
        leaf.rotation.x = 0.32;
      }
    }

    // low wall behind the player
    box(26, 1.4, 0.6, stoneDark, 0, 0.7, -13.8);
    box(0.6, 1.4, 15, stoneDark, 12.4, 0.7, -7);
    box(0.6, 1.4, 15, stoneDark, -12.4, 0.7, -7);
  }

  // ------------------------------------------------------------- warehouse shed
  function buildShed(pal) {
    bigGround(150, pal.ground, true);
    var floorMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.97,
      map: canvasTexture(128, 128, function (ctx, w, h) {
        ctx.fillStyle = '#8b8c88';
        ctx.fillRect(0, 0, w, h);
        speckle(ctx, w, h, 800, 0.2, 60, 170);
      }, 6, 6),
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    flat(28, 26, floorMat, 0, 0.03, 0);

    var steel = std(pal.steel, 0.6, { metalness: 0.55 });
    var wallMat = std(pal.wall[0], 0.95);

    // steel columns and the corrugated roof they carry
    for (var cx = -1; cx <= 1; cx++) {
      for (var cz = -1; cz <= 1; cz++) {
        box(0.34, 6, 0.34, steel, cx * 6.4, 3, cz * 6.4);
      }
    }
    var roof = box(16, 0.2, 16, std(0x9aa3a6, 0.55, { metalness: 0.6 }), 0, 6.2, 0);
    roof.rotation.z = 0.03;
    for (var b = 0; b < 5; b++) box(16, 0.16, 0.16, steel, 0, 5.9, -7 + b * 3.5);

    // back and side walls with a roller shutter
    box(16, 6.2, 0.4, wallMat, 0, 3.1, -8);
    box(0.4, 6.2, 16, wallMat, -8, 3.1, 0);
    box(0.4, 6.2, 16, wallMat, 8, 3.1, 0);
    box(4.6, 4.2, 0.2, std(0xb9bcc0, 0.45, { metalness: 0.7 }), 3.2, 2.1, -7.75);
    for (var r = 0; r < 9; r++) box(4.6, 0.06, 0.26, std(0x8f9296, 0.5, { metalness: 0.6 }), 3.2, 0.4 + r * 0.44, -7.7);

    // crate stacks and pallets
    var crateMat = std(0x9d7442, 0.92), crateDark = std(0x7f5c35, 0.92);
    var stacks = [[-5.4, -5.2, 0], [-5.4, -5.2, 1.1], [-2.6, -6.2, 0], [6, -5, 0], [6, -5, 1.05], [6, 4.6, 0]];
    for (var k = 0; k < stacks.length; k++) {
      var sp = stacks[k];
      box(1.6, 1.0, 1.6, k % 2 ? crateDark : crateMat, sp[0], 0.5 + sp[2], sp[1]);
      box(1.64, 0.1, 0.16, crateDark, sp[0], 0.85 + sp[2], sp[1] + 0.75);
    }
    for (var pl = 0; pl < 3; pl++) box(1.4, 0.16, 1.2, std(0x8b6a44, 0.95), -1.4 + pl * 1.8, 0.08, 1.6);

    // sacks
    for (var sk = 0; sk < 4; sk++) {
      var sack = new THREE.Mesh(new THREE.SphereGeometry(0.42, 10, 8), std(0xc2b391, 0.98));
      sack.scale.set(1, 0.72, 1.2);
      sack.position.set(-6.4 + sk * 1.0, 0.32, 4.4);
      sack.castShadow = shadowsOn;
      W.root.add(sack);
    }

    // hanging work lamps
    for (var hl = 0; hl < 2; hl++) {
      box(0.5, 0.26, 0.5, new THREE.MeshStandardMaterial({
        color: 0xffe6bd, emissive: 0xffc27a, emissiveIntensity: 0.9, roughness: 0.6
      }), -3 + hl * 6, 4.6, 0);
      cyl(0.03, 0.03, 1.5, 4, steel, -3 + hl * 6, 5.5, 0);
    }
    var lamp = new THREE.PointLight(0xffd9a8, 1.5, 22, 2);
    lamp.position.set(0, 4.4, 0);
    W.root.add(lamp);
  }

  // ------------------------------------------------------------- highway underpass
  function buildPass(pal) {
    bigGround(190, '#3a3b39', true);
    var roadMat = new THREE.MeshStandardMaterial({
      color: 0xffffff, roughness: 0.95,
      map: canvasTexture(128, 128, function (ctx, w, h) {
        ctx.fillStyle = '#454644';
        ctx.fillRect(0, 0, w, h);
        speckle(ctx, w, h, 700, 0.2, 40, 120);
      }, 6, 20),
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    flat(26, 44, roadMat, 0, 0.03, 0);

    var paint = new THREE.MeshBasicMaterial({
      color: 0xd8d2b4, transparent: true, opacity: 0.6,
      polygonOffset: true, polygonOffsetFactor: -5, polygonOffsetUnits: -5
    });
    for (var d = 0; d < 9; d++) flat(0.3, 2.6, paint, 0, 0.05, -18 + d * 4.4);

    var concrete = std(0x9c9a92, 0.95);
    var concreteDark = std(0x7d7b74, 0.96);

    // ceiling slab on two rows of fat pillars
    box(28, 0.5, 44, concreteDark, 0, 6.4, 0);
    for (var p = 0; p < 4; p++) {
      for (var s = -1; s <= 1; s += 2) {
        box(1.5, 6.2, 1.5, concrete, s * 8.4, 3.1, -15 + p * 10);
        box(2.0, 0.3, 2.0, concreteDark, s * 8.4, 0.15, -15 + p * 10);
      }
    }

    // graffiti walls
    var graf = canvasTexture(256, 128, function (ctx, w, h) {
      ctx.fillStyle = '#6d6a63';
      ctx.fillRect(0, 0, w, h);
      speckle(ctx, w, h, 400, 0.16, 60, 150);
      var cols = ['#d94f3d', '#3fa9c9', '#e0c13c', '#7bd16a', '#c159c9'];
      for (var i = 0; i < 14; i++) {
        ctx.strokeStyle = cols[i % cols.length];
        ctx.lineWidth = 4 + Math.random() * 7;
        ctx.beginPath();
        ctx.moveTo(Math.random() * w, Math.random() * h);
        ctx.bezierCurveTo(Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h, Math.random() * w, Math.random() * h);
        ctx.stroke();
      }
    }, 3, 1);
    var grafMat = new THREE.MeshStandardMaterial({ map: graf, roughness: 0.96 });
    for (var s2 = -1; s2 <= 1; s2 += 2) {
      box(0.5, 5.6, 44, s2 > 0 ? grafMat : concreteDark, s2 * 12.6, 2.8, 0);
    }

    // sodium lamps under the slab
    for (var l2 = 0; l2 < 3; l2++) {
      box(1.2, 0.22, 0.4, new THREE.MeshStandardMaterial({
        color: 0xffdca0, emissive: 0xff9c22, emissiveIntensity: 1.3, roughness: 0.6
      }), 0, 6.05, -12 + l2 * 12);
      box(0.24, 0.5, 0.24, concreteDark, 0, 6.2, -12 + l2 * 12);
    }
    var glow = new THREE.PointLight(0xff9a2e, 1.8, 30, 2);
    glow.position.set(0, 5.6, 0);
    W.root.add(glow);

    // pipes and dangling cables along the ceiling
    cyl(0.16, 0.16, 42, 8, std(0x6b6560, 0.7, { metalness: 0.5 }), -3.4, 5.9, 0);
    cyl(0.1, 0.1, 42, 8, std(0x5a5249, 0.8, { metalness: 0.4 }), 3.6, 5.95, 0);
    for (var cb = 0; cb < 6; cb++) line([new THREE.Vector3(-11, 6.1, -18 + cb * 7), new THREE.Vector3(11, 6.1, -18 + cb * 7)], 0x2a2a28);

    // jersey barriers and puddles
    for (var j = 0; j < 5; j++) {
      var bar = box(0.9, 1.0, 2.4, concrete, -6 + j * 3.1, 0.5, 9.4);
      bar.rotation.y = 0.04 * j;
    }
    var puddleMat = new THREE.MeshStandardMaterial({ color: 0x1b2326, roughness: 0.12, metalness: 0.7 });
    for (var pd = 0; pd < 4; pd++) {
      var pud = flat(2.6, 3.4, puddleMat, -4 + pd * 3.2, 0.05, -6 + pd * 3.6);
      pud.rotation.z = 0.4 * pd;
    }
  }

  // ------------------------------------------------------------- village square
  function buildGaon(pal) {
    bigGround(170, pal.ground, true);
    flat(30, 30, std(pal.plaza, 0.99), 0, 0.03, 0);

    var mud = std(pal.hut, 0.98);
    var thatch = std(pal.thatch, 0.97);
    var wood = std(0x6b5136, 0.95);

    // three huts with thatched roofs
    var huts = [[-8.6, -7.4, 5.2, 4.2], [0.6, -9.6, 5.6, 4.6], [8.4, -5.6, 4.6, 4.4]];
    for (var h2 = 0; h2 < huts.length; h2++) {
      var ht = huts[h2];
      box(ht[2], 2.9, ht[3], mud, ht[0], 1.45, ht[1]);
      box(1.0, 1.9, 0.12, wood, ht[0], 0.95, ht[1] + ht[3] / 2 + 0.02);
      var hRoof = cyl(0.1, ht[2] * 0.78, 1.8, 4, thatch, ht[0], 3.75, ht[1]);
      hRoof.rotation.y = Math.PI / 4;
      box(ht[2] * 0.9, 0.1, ht[3] * 0.9, thatch, ht[0], 2.92, ht[1]);
    }

    // banyan tree: trunk, roots, broad canopy
    var trunk = cyl(0.42, 0.66, 5.4, 10, std(0x6a5340, 0.97), 6.2, 2.7, 5.4);
    trunk.rotation.z = -0.05;
    for (var rt = 0; rt < 5; rt++) {
      var ang2 = (rt / 5) * Math.PI * 2;
      var root = cyl(0.1, 0.24, 2.2, 6, std(0x6a5340, 0.97), 6.2 + Math.sin(ang2) * 0.9, 1.0, 5.4 + Math.cos(ang2) * 0.9);
      root.rotation.z = Math.sin(ang2) * 0.3;
      root.rotation.x = -Math.cos(ang2) * 0.3;
    }
    var canopyMat = std(0x3c6b34, 0.98);
    var blobs = [[0, 5.9, 0, 3.0], [-2.2, 5.4, 0.6, 2.2], [2.1, 5.5, -0.5, 2.3], [0.4, 6.9, 1.2, 2.0]];
    for (var cb2 = 0; cb2 < blobs.length; cb2++) {
      var can = new THREE.Mesh(new THREE.SphereGeometry(blobs[cb2][3], 12, 10), canopyMat);
      can.position.set(6.2 + blobs[cb2][0], blobs[cb2][1], 5.4 + blobs[cb2][2]);
      can.scale.y = 0.72;
      can.castShadow = shadowsOn;
      W.root.add(can);
    }

    // stone well with a little roof
    cyl(1.35, 1.45, 0.9, 16, std(0x8d887c, 0.97), -6.4, 0.45, 4.2);
    cyl(1.05, 1.05, 0.06, 16, new THREE.MeshStandardMaterial({ color: 0x1d2a2e, roughness: 0.2, metalness: 0.5 }), -6.4, 0.9, 4.2);
    for (var wp = 0; wp < 2; wp++) box(0.14, 2.2, 0.14, wood, -7.4 + wp * 2, 1.1, 4.2);
    box(2.4, 0.12, 2.0, thatch, -6.4, 2.4, 4.2);

    // hay stacks and a cart
    for (var hs = 0; hs < 3; hs++) {
      var hay = cyl(0.1, 1.1, 1.5, 12, std(0xc9ab63, 0.98), -10.5 + hs * 1.6, 0.75, 7.6);
      hay.rotation.z = 0.05 * hs;
    }
    box(2.6, 0.24, 1.7, wood, 2.4, 0.78, 8.6);
    for (var wh = 0; wh < 2; wh++) {
      var wheel = cyl(0.62, 0.62, 0.14, 14, std(0x5a432c, 0.95), 1.5 + wh * 2.2, 0.62, 9.5);
      wheel.rotation.x = Math.PI / 2;
    }
    box(0.1, 0.1, 2.4, wood, 3.6, 0.7, 10.2);

    // low mud boundary walls
    for (var s3 = -1; s3 <= 1; s3 += 2) {
      box(30, 1.1, 0.6, mud, 0, 0.55, s3 * 13.4);
      box(0.6, 1.1, 30, mud, s3 * 13.4, 0.55, 0);
    }
  }

  // ------------------------------------------------------------- palettes
  var PAL = {
    gali: {
      sky: 0xcfd8dc, fog: 0xd8d2c2, fogNear: 32, fogFar: 82, exposure: 1.08,
      hemiSky: 0xdff0ff, hemiGround: 0xb99a70, hemiInt: 0.62,
      sunColor: 0xfff0cf, sunInt: 1.15, fillColor: 0xbfd4ff, fillInt: 0.28,
      ground: '#a8946f', road: '#7d766c', walk: 0xbdae93, curb: 0xbfb6a2, dash: 0xdccfae,
      tank: 0x9aa0a3, shutter: 0x8b939a,
      wall: [0xd8b58c, 0xc49a76, 0xdcc7a4, 0xb98f6a, 0xcfae90],
      cloth: [0xd94f3d, 0x2f7f9e, 0xe0a13c, 0x4b8a5a, 0xc4557a, 0xd9d2c2],
      glow: false, lights: false, neon: false, lampLights: false,
      bounds: { x: 8.5, z: 27 }, spawn: { x: 0, z: 7 }, build: buildStreet
    },
    night: {
      sky: 0x070a12, fog: 0x0d1422, fogNear: 16, fogFar: 66, exposure: 1.02,
      hemiSky: 0x2b3a63, hemiGround: 0x0b0a10, hemiInt: 0.5,
      sunColor: 0xa9c0ff, sunInt: 0.34, fillColor: 0x33406b, fillInt: 0.22,
      ground: '#4a463d', road: '#2e2c29', walk: 0x46423b, curb: 0x555049, dash: 0xb8a878,
      tank: 0x5e646b, shutter: 0x4a5157,
      wall: [0x5b4a3c, 0x4d3f34, 0x63513f, 0x443a31, 0x574637],
      cloth: [0x9c3123, 0x245c74, 0xa8761f, 0x356242, 0x8d3c58, 0x8d867a],
      glow: true, lights: true, neon: true, lampLights: true,
      bounds: { x: 8.5, z: 27 }, spawn: { x: 0, z: 7 }, build: buildStreet
    },
    yard: {
      sky: 0xc3cdd0, fog: 0xccd2d1, fogNear: 28, fogFar: 70, exposure: 1.04,
      hemiSky: 0xe4f2ff, hemiGround: 0x8b877c, hemiInt: 0.58,
      sunColor: 0xfff4d8, sunInt: 1.05, fillColor: 0xc2d6ff, fillInt: 0.3,
      ground: '#8d8a80', tank: 0x8e9497,
      bounds: { x: 11.8, z: 11.8 }, spawn: { x: 0, z: 8 }, build: buildYard
    },
    roof: {
      sky: 0x090f18, fog: 0x111a28, fogNear: 14, fogFar: 62, exposure: 1.0,
      hemiSky: 0x2c3f63, hemiGround: 0x0a0c12, hemiInt: 0.52,
      sunColor: 0xa8c0ff, sunInt: 0.3, fillColor: 0x3a4c7a, fillInt: 0.24,
      ground: '#3b3d41', tank: 0x6a7076,
      wall: [0x5a4c40], cloth: [0x9c3123, 0x245c74, 0xa8761f, 0x356242],
      glow: true, lights: true, neon: false, lampLights: false,
      bounds: { x: 11.4, z: 11.4 }, spawn: { x: 0, z: 8 }, build: buildRoof
    },
    ghat: {
      sky: 0xe6a071, fog: 0xd79a72, fogNear: 24, fogFar: 78, exposure: 1.05,
      hemiSky: 0xffd0a0, hemiGround: 0x6a4a38, hemiInt: 0.6,
      sunColor: 0xffb070, sunInt: 1.05, fillColor: 0x8fa8d8, fillInt: 0.26,
      ground: '#b3a285', water: 0x2f5058,
      wall: [0xc0a184], cloth: [0xcf6b3a, 0x8d3c58],
      glow: true, lights: true, neon: false, lampLights: false,
      bounds: { x: 11.6, z: 6.6 }, spawn: { x: 0, z: -5 }, build: buildGhat
    },
    shed: {
      sky: 0xb9c4c7, fog: 0xc4cccd, fogNear: 22, fogFar: 62, exposure: 1.02,
      hemiSky: 0xdfefff, hemiGround: 0x6f6d66, hemiInt: 0.55,
      sunColor: 0xfff2d6, sunInt: 0.85, fillColor: 0xb8cdf0, fillInt: 0.3,
      ground: '#8a8b86', steel: 0x6b7075,
      wall: [0x9c978c], cloth: [0x9c3123],
      glow: false, lights: true, neon: false, lampLights: false,
      bounds: { x: 7.2, z: 7.2 }, spawn: { x: 0, z: 5 }, build: buildShed
    },
    pass: {
      sky: 0x070a10, fog: 0x0b111a, fogNear: 12, fogFar: 58, exposure: 1.04,
      hemiSky: 0x25314c, hemiGround: 0x08090c, hemiInt: 0.44,
      sunColor: 0x93a8d8, sunInt: 0.22, fillColor: 0x2f3c60, fillInt: 0.2,
      ground: '#3a3b39', tank: 0x5d636a,
      wall: [0x6d6a63], cloth: [0x9c3123],
      glow: true, lights: true, neon: false, lampLights: false,
      bounds: { x: 11.2, z: 19.0 }, spawn: { x: 0, z: 14 }, build: buildPass
    },
    gaon: {
      sky: 0xd7e3e8, fog: 0xdcd8c6, fogNear: 30, fogFar: 84, exposure: 1.07,
      hemiSky: 0xe8f4ff, hemiGround: 0x9a7f55, hemiInt: 0.62,
      sunColor: 0xfff1cd, sunInt: 1.12, fillColor: 0xc6d8ff, fillInt: 0.28,
      ground: '#9b8a67', plaza: 0xa2916c, hut: 0xb99b74, thatch: 0x9c8149,
      wall: [0xb99b74], cloth: [0xd94f3d, 0x2f7f9e],
      glow: false, lights: false, neon: false, lampLights: false,
      bounds: { x: 12.6, z: 12.6 }, spawn: { x: 0, z: 8 }, build: buildGaon
    }
  };

  function clearRoot() {
    if (!W.root) return;
    W.root.traverse(function (o) {
      if (!o.isMesh && !o.isLine && !o.isPoints) return;
      if (o.geometry) o.geometry.dispose();
      var mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      for (var i = 0; i < mats.length; i++) {
        if (mats[i].map && mats[i].map !== shadowTex) mats[i].map.dispose();
        if (mats[i].roughnessMap && mats[i].roughnessMap !== shadowTex) mats[i].roughnessMap.dispose();
        mats[i].dispose();
      }
    });
    if (W.root.parent) W.root.parent.remove(W.root);
    W.root = null;
  }

  function lights(pal) {
    // the sky IBL already fills the scene, so the hemi light only adds a hint of bounce
    var hemi = new THREE.HemisphereLight(pal.hemiSky, pal.hemiGround, pal.hemiInt * 0.62);
    W.root.add(hemi);
    W.hemi = hemi;

    var sun = new THREE.DirectionalLight(pal.sunColor, pal.sunInt);
    sun.position.set(-16, 24, 14);
    sun.castShadow = shadowsOn;
    sun.shadow.mapSize.width = 2048;
    sun.shadow.mapSize.height = 2048;
    var sc = sun.shadow.camera;
    sc.left = -26; sc.right = 26; sc.top = 26; sc.bottom = -26;
    sc.near = 1; sc.far = 90;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.028;
    W.root.add(sun);
    W.root.add(sun.target);
    W.sun = sun;

    var fill = new THREE.DirectionalLight(pal.fillColor, pal.fillInt);
    fill.position.set(14, 10, -10);
    W.root.add(fill);
    W.fill = fill;
  }

  function setMap(id) {
    var pal = PAL[id] || PAL.gali;
    if (!PAL[id]) id = 'gali';
    var info = W.maps[0];
    for (var i = 0; i < W.maps.length; i++) if (W.maps[i].id === id) info = W.maps[i];

    clearRoot();
    W.root = new THREE.Group();
    W.scene.add(W.root);
    W.mapId = id;
    W.bounds = { x: pal.bounds.x, z: pal.bounds.z };
    W.spawn = { x: pal.spawn.x, z: pal.spawn.z };

    if (W.skyTex) W.skyTex.dispose();
    W.skyTex = makeSkyTexture(pal);
    W.scene.background = W.skyTex;
    W.scene.fog = new THREE.Fog(pal.fog, pal.fogNear, pal.fogFar);
    if (W.renderer) W.renderer.toneMappingExposure = pal.exposure;
    if (shadowsOn) applyEnvironment(W.skyTex);
    else W.scene.environment = null;

    lights(pal);
    pal.build(pal);

    cam.pitch = 0.3;
    if (W.onMap) W.onMap(id);
    return info;
  }

  // ------------------------------------------------------------- soft contact shadow
  var shadowTex = null;
  var shadowMaterial = null;

  function makeShadowMat() {
    shadowTex = canvasTexture(64, 64, function (ctx, w, h) {
      var g = ctx.createRadialGradient(w / 2, h / 2, 2, w / 2, h / 2, w / 2);
      g.addColorStop(0, 'rgba(0,0,0,0.55)');
      g.addColorStop(0.55, 'rgba(0,0,0,0.22)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);
    }, 1, 1);
    shadowMaterial = new THREE.MeshBasicMaterial({
      map: shadowTex, transparent: true, opacity: 0.85, depthWrite: false
    });
  }

  function shadowBlob(radius) {
    var m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), shadowMaterial);
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.04;
    m.renderOrder = 2;
    m.userData.noShadow = true;
    return m;
  }

  // ------------------------------------------------------------- lifecycle
  function init(canvas) {
    W.scene = new THREE.Scene();

    W.camera = new THREE.PerspectiveCamera(62, 1, 0.1, 220);
    W.camera.position.copy(cam.pos);

    W.renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, powerPreference: 'high-performance' });
    W.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    W.renderer.shadowMap.enabled = true;
    W.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    W.renderer.outputEncoding = THREE.sRGBEncoding;
    W.renderer.toneMapping = THREE.ACESFilmicToneMapping;

    makeShadowMat();
    setMap('gali');
    resize();
    updateCamera(0.016, cam.target, true);
  }

  function resize() {
    if (!W.renderer) return;
    var w = window.innerWidth, h = window.innerHeight;
    W.renderer.setSize(w, h, false);
    W.camera.aspect = w / h;
    W.camera.updateProjectionMatrix();
  }

  function setQuality(q) {
    W.quality = q;
    var high = q !== 'low';
    shadowsOn = high;
    if (W.renderer) {
      W.renderer.shadowMap.enabled = high;
      W.renderer.setPixelRatio(high ? Math.min(2, window.devicePixelRatio || 1) : 1);
    }
    if (W.sun) W.sun.castShadow = high;
    // real sun shadows replace much of the painted contact blobs, so they get lighter
    if (shadowMaterial) shadowMaterial.opacity = high ? 0.3 : 0.85;
    if (W.scene) {
      W.scene.traverse(function (o) {
        if (!o.isMesh || o.userData.noShadow) return;
        o.castShadow = high;
        o.receiveShadow = high;
      });
      if (high) {
        if (W.skyTex) applyEnvironment(W.skyTex);
      } else {
        W.scene.environment = null;
      }
    }
  }

  function shake(amount) {
    W.shakeAmt = Math.min(0.9, W.shakeAmt + amount);
  }

  function orbit(dyaw, dpitch) {
    cam.yaw += dyaw;
    cam.pitch = Math.max(-0.15, Math.min(0.95, cam.pitch + dpitch));
  }

  function zoom(d) {
    cam.dist = Math.max(3.2, Math.min(16, cam.dist + d));
  }

  function forward(out) {
    out = out || new THREE.Vector3();
    out.set(-Math.sin(cam.yaw), 0, -Math.cos(cam.yaw));
    return out;
  }

  function updateCamera(dt, targetPos, snap) {
    if (!W.camera) return;
    var k = snap ? 1 : Math.min(1, dt * 9);
    tmpV.copy(targetPos || cam.target);
    tmpV.y += 1.15;
    cam.target.lerp(tmpV, k);

    var cp = Math.cos(cam.pitch), sp = Math.sin(cam.pitch);
    var dist = cam.dist;
    var desired = tmpV2.set(
      cam.target.x + Math.sin(cam.yaw) * cp * dist,
      cam.target.y + sp * dist + 0.55,
      cam.target.z + Math.cos(cam.yaw) * cp * dist
    );
    if (desired.y < 0.6) desired.y = 0.6;

    var posK = snap ? 1 : Math.min(1, dt * 11);
    W.camera.position.lerp(desired, posK);

    if (W.shakeAmt > 0.0005) {
      W.camera.position.x += (Math.random() - 0.5) * W.shakeAmt * 0.5;
      W.camera.position.y += (Math.random() - 0.5) * W.shakeAmt * 0.4;
      W.camera.position.z += (Math.random() - 0.5) * W.shakeAmt * 0.5;
      W.shakeAmt *= Math.pow(0.02, dt);
    } else {
      W.shakeAmt = 0;
    }

    W.camera.lookAt(cam.target);
    if (W.sun) {
      W.sun.target.position.copy(cam.target);
      W.sun.position.set(cam.target.x - 16, cam.target.y + 24, cam.target.z + 14);
    }
  }

  function raycastGround(x, z) {
    var origin = tmpV.set(x, 40, z);
    var dir = tmpV2.set(0, -1, 0);
    ray.set(origin, dir);
    var hit = ray.ray.intersectPlane(groundPlane, new THREE.Vector3());
    return hit;
  }

  function pick(clientX, clientY, objects) {
    if (!W.camera) return null;
    var rect = W.renderer.domElement.getBoundingClientRect();
    ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
    ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    ray.setFromCamera(ndc, W.camera);
    var hits = ray.intersectObjects(objects, true);
    for (var i = 0; i < hits.length; i++) {
      var o = hits[i].object;
      while (o && !o.userData.owner && o.parent) o = o.parent;
      var owner = o && o.userData.owner ? o.userData.owner : hits[i].object;
      return { object: hits[i].object, owner: owner, point: hits[i].point, distance: hits[i].distance };
    }
    return null;
  }

  W.init = init;
  W.setMap = setMap;
  W.shadow = shadowBlob;
  W.setQuality = setQuality;
  W.updateCamera = updateCamera;
  W.shake = shake;
  W.orbit = orbit;
  W.zoom = zoom;
  W.resize = resize;
  W.forward = forward;
  W.raycastGround = raycastGround;
  W.pick = pick;
  W.cam = cam;
  return W;
})();
