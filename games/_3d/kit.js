/* RED ARK GAMES — shared 3D kit for the small in-house games.
   Keeps every title to one scene, one renderer and no external assets. */
(function () {
  'use strict';

  var K = {};

  K.stage = function (o) {
    o = o || {};
    var host = document.getElementById('stage');
    var renderer = new THREE.WebGLRenderer({ antialias: o.aa !== false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !!o.shadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
    if (THREE.ACESFilmicToneMapping !== undefined) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = o.exposure || 1.02;
    }
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(o.bg === undefined ? 0x05060a : o.bg);
    if (o.fog) scene.fog = new THREE.Fog(o.fog, o.fogNear || 20, o.fogFar || 180);

    var camera = new THREE.PerspectiveCamera(o.fov || 62, window.innerWidth / window.innerHeight, 0.1, o.far || 600);

    window.addEventListener('resize', function () {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    return { renderer: renderer, scene: scene, camera: camera };
  };

  /* Fixed-ish timestep loop with a dt clamp so a background tab never flings the player away. */
  K.loop = function (fn) {
    var last = performance.now(), running = true;
    function tick(t) {
      if (!running) return;
      var dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      fn(dt);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    return { pause: function () { running = false; } };
  };

  K.keys = (function () {
    var map = {}, blocked = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1, Space: 1 };
    window.addEventListener('keydown', function (e) {
      map[e.code] = true;
      if (blocked[e.code] && e.target === document.body) e.preventDefault();
    }, { passive: false });
    window.addEventListener('keyup', function (e) { map[e.code] = false; });
    window.addEventListener('blur', function () { map = {}; });
    return {
      down: function (c) { return !!map[c]; },
      any: function () { for (var k in map) if (map[k]) return true; return false; },
      clear: function () { map = {}; }
    };
  })();

  K.hud = function () {
    var el = document.getElementById('hud');
    return {
      set: function (html) { if (el) el.innerHTML = html; },
      show: function (on) { if (el) el.style.display = on === false ? 'none' : 'flex'; }
    };
  };

  /* One overlay used for "press to start" and for game over. */
  K.overlay = function (onAction) {
    var el = document.getElementById('scrim');
    var title = el.querySelector('h1');
    var sub = el.querySelector('p');
    var btn = el.querySelector('button');
    var handler = null;
    function fire() {
      el.classList.remove('on');
      if (handler) handler();
    }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      fire();
    });
    el.addEventListener('click', fire);
    if (onAction) onAction(fire);
    return {
      show: function (t, s, label, cb) {
        title.textContent = t;
        sub.textContent = s || '';
        btn.textContent = label || 'START';
        handler = cb || null;
        el.classList.add('on');
      },
      hide: function () { el.classList.remove('on'); }
    };
  };

  /* Procedural canvas textures — one 256px sheet per material, no downloads. */
  K.tex = function (w, h, draw, rx, ry) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx || 1, ry || 1);
    if (THREE.sRGBEncoding !== undefined) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  };

  /* Speckle pass used by every surface so nothing looks like flat plastic. */
  K.grain = function (g, w, h, count, alpha, spread) {
    for (var i = 0; i < count; i++) {
      var v = Math.floor(Math.random() * (spread || 60));
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + (alpha || 0.08) + ')';
      g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
  };

  /* Soft radial sprite, used for headlights, flames, embers and pickups. */
  K.glow = function (color, size) {
    var t = K.tex(64, 64, function (g, w, h) {
      var grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.35, 'rgba(255,255,255,.55)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.fillRect(0, 0, w, h);
    });
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: t, color: color, blending: THREE.AdditiveBlending,
      transparent: true, depthWrite: false
    }));
    sp.scale.set(size || 3, size || 3, 1);
    return sp;
  };

  /* Key light with a shadow frustum tight enough to stay sharp on a small map. */
  K.sun = function (scene, o) {
    o = o || {};
    var light = new THREE.DirectionalLight(o.color === undefined ? 0xfff1df : o.color, o.intensity || 1.4);
    light.position.set(o.x === undefined ? 12 : o.x, o.y === undefined ? 24 : o.y, o.z === undefined ? 10 : o.z);
    if (o.shadows !== false) {
      light.castShadow = true;
      var size = o.size || 24;
      light.shadow.mapSize.set(o.map || 1024, o.map || 1024);
      light.shadow.camera.left = -size;
      light.shadow.camera.right = size;
      light.shadow.camera.top = size;
      light.shadow.camera.bottom = -size;
      light.shadow.camera.near = 1;
      light.shadow.camera.far = o.far || 90;
      light.shadow.bias = -0.0008;
      light.shadow.normalBias = 0.02;
    }
    scene.add(light);
    scene.add(light.target);
    return light;
  };

  /* Deterministic little PRNG so layouts look hand-placed but stay cheap. */
  K.rng = function (seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  };

  K.best = function (key) {
    var store = null;
    try { store = window.localStorage; store.getItem(key); } catch (e) { store = null; }
    return {
      get: function () { try { return parseInt(store && store.getItem(key), 10) || 0; } catch (e) { return 0; } },
      set: function (v) { try { if (store) store.setItem(key, String(v)); } catch (e) {} }
    };
  };

  K.fmt = function (n) { return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };

  /* ---------- Painted surfaces ----------
     Six kinds of wall/floor/fabric drawn once into a canvas, with a normal
     map derived from the same picture so light actually breaks across the
     grain. Everything stays procedural: no downloads. */
  var PAINTS = {
    concrete: function (g, w, h, r) {
      g.fillStyle = '#9a9893'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 5000; i++) {
        var v = 100 + Math.floor(r() * 70);
        g.fillStyle = 'rgba(' + v + ',' + (v - 2) + ',' + (v - 6) + ',' + (0.05 + r() * 0.16) + ')';
        g.fillRect(r() * w, r() * h, 1 + r() * 2.5, 1 + r() * 2.5);
      }
      for (var k = 0; k < 10; k++) {
        g.strokeStyle = 'rgba(52,50,50,.30)'; g.lineWidth = 1;
        g.beginPath();
        var x = r() * w, y = r() * h, a = r() * 6.28;
        g.moveTo(x, y);
        for (var s2 = 0; s2 < 5; s2++) { a += (r() - 0.5) * 1.3; x += Math.cos(a) * 10; y += Math.sin(a) * 10; g.lineTo(x, y); }
        g.stroke();
      }
      g.strokeStyle = 'rgba(70,68,66,.20)'; g.lineWidth = 3;
      for (var j = 1; j < 4; j++) { g.beginPath(); g.moveTo(0, j * h / 4); g.lineTo(w, j * h / 4); g.stroke(); }
      g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.stroke();
    },
    brick: function (g, w, h, r) {
      g.fillStyle = '#6d6560'; g.fillRect(0, 0, w, h);
      var bh = h / 12;
      for (var row = 0; row < 12; row++) {
        var off = (row % 2) * (w / 8);
        for (var col = -1; col < 4; col++) {
          var v = 88 + Math.floor(r() * 48);
          g.fillStyle = 'rgb(' + (v + 22) + ',' + (v - 18) + ',' + (v - 24) + ')';
          g.fillRect(col * (w / 4) + off + 2, row * bh + 2, w / 4 - 4, bh - 4);
        }
      }
      for (var i = 0; i < 2200; i++) {
        var d = Math.floor(r() * 50);
        g.fillStyle = 'rgba(' + d + ',' + d + ',' + d + ',' + (r() * 0.14) + ')';
        g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 3);
      }
    },
    wood: function (g, w, h, r) {
      g.fillStyle = '#6a4a2c'; g.fillRect(0, 0, w, h);
      for (var p = 0; p < 5; p++) {
        var y0 = p * h / 5;
        var tint = 74 + Math.floor(r() * 46);
        g.fillStyle = 'rgba(' + (tint + 34) + ',' + (tint - 6) + ',' + (tint - 34) + ',.9)';
        g.fillRect(0, y0, w, h / 5 - 2);
        for (var i = 0; i < 26; i++) {
          var y = y0 + r() * (h / 5);
          g.strokeStyle = 'rgba(40,24,10,' + (0.10 + r() * 0.22) + ')';
          g.lineWidth = 0.6 + r() * 1.6;
          g.beginPath(); g.moveTo(0, y);
          for (var x = 0; x <= w; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 1.6 + (r() - 0.5) * 2);
          g.stroke();
        }
        g.strokeStyle = 'rgba(20,12,6,.55)'; g.lineWidth = 2;
        g.beginPath(); g.moveTo(0, y0); g.lineTo(w, y0); g.stroke();
      }
    },
    sand: function (g, w, h, r) {
      g.fillStyle = '#c2a274'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 6000; i++) {
        var v = 150 + Math.floor(r() * 80);
        g.fillStyle = 'rgba(' + v + ',' + (v - 26) + ',' + (v - 74) + ',' + (0.08 + r() * 0.2) + ')';
        g.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 2);
      }
      for (var k = 0; k < 26; k++) {
        g.strokeStyle = 'rgba(120,92,56,' + (0.10 + r() * 0.12) + ')'; g.lineWidth = 1 + r() * 2;
        g.beginPath();
        var y = r() * h;
        for (var x = 0; x <= w; x += 12) g.lineTo(x, y + Math.sin(x * 0.06 + k) * 4);
        g.stroke();
      }
    },
    stone: function (g, w, h, r) {
      g.fillStyle = '#5f6066'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 140; i++) {
        var v = 60 + Math.floor(r() * 70);
        g.fillStyle = 'rgba(' + v + ',' + v + ',' + (v + 6) + ',' + (0.12 + r() * 0.3) + ')';
        var s = 4 + r() * 22;
        g.beginPath(); g.ellipse(r() * w, r() * h, s, s * (0.5 + r()), r() * 3, 0, 6.29); g.fill();
      }
      g.strokeStyle = 'rgba(28,28,32,.55)'; g.lineWidth = 2;
      for (var j = 0; j < 7; j++) {
        g.beginPath();
        var x = r() * w, y = r() * h;
        g.moveTo(x, y);
        for (var s3 = 0; s3 < 6; s3++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; g.lineTo(x, y); }
        g.stroke();
      }
    },
    metal: function (g, w, h, r) {
      g.fillStyle = '#8b9199'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 900; i++) {
        var y = r() * h;
        g.strokeStyle = 'rgba(' + (150 + Math.floor(r() * 90)) + ',' + (156 + Math.floor(r() * 90)) + ',168,' + (0.05 + r() * 0.10) + ')';
        g.lineWidth = 0.5 + r() * 1.4;
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y + (r() - 0.5) * 3); g.stroke();
      }
      for (var k = 0; k < 24; k++) {
        g.fillStyle = 'rgba(60,50,46,' + (0.10 + r() * 0.22) + ')';
        g.beginPath(); g.arc(r() * w, r() * h, 2 + r() * 9, 0, 6.29); g.fill();
      }
    },
    fabric: function (g, w, h, r) {
      g.fillStyle = '#5a4b57'; g.fillRect(0, 0, w, h);
      for (var y = 0; y < h; y += 3) {
        g.strokeStyle = 'rgba(255,255,255,' + (0.03 + r() * 0.05) + ')';
        g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke();
      }
      for (var x = 0; x < w; x += 3) {
        g.strokeStyle = 'rgba(0,0,0,' + (0.04 + r() * 0.05) + ')';
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke();
      }
      for (var i = 0; i < 1800; i++) {
        var v = Math.floor(r() * 40);
        g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + (r() * 0.1) + ')';
        g.fillRect(r() * w, r() * h, 1, 1);
      }
    },
    dirt: function (g, w, h, r) {
      g.fillStyle = '#4a3a2a'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 4200; i++) {
        var v = 40 + Math.floor(r() * 70);
        g.fillStyle = 'rgba(' + (v + 18) + ',' + v + ',' + Math.floor(v * 0.7) + ',' + (0.10 + r() * 0.24) + ')';
        g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2);
      }
      for (var k = 0; k < 90; k++) {
        g.fillStyle = 'rgba(120,116,108,' + (0.16 + r() * 0.3) + ')';
        g.beginPath(); g.ellipse(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2.4, r() * 3, 0, 6.29); g.fill();
      }
    },
    plaster: function (g, w, h, r) {
      g.fillStyle = '#b3aa99'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 240; i++) {
        g.fillStyle = 'rgba(' + (120 + Math.floor(r() * 60)) + ',' + (112 + Math.floor(r() * 50)) + ',' + (96 + Math.floor(r() * 46)) + ',' + (0.05 + r() * 0.12) + ')';
        g.beginPath(); g.ellipse(r() * w, r() * h, 8 + r() * 40, 6 + r() * 26, r() * 3, 0, 6.29); g.fill();
      }
      /* Damp stains run downward from the top of the wall. */
      for (var k = 0; k < 7; k++) {
        var sx = r() * w, sw = 6 + r() * 22, sh = 30 + r() * 90;
        var grd = g.createLinearGradient(0, 0, 0, sh);
        grd.addColorStop(0, 'rgba(70,60,46,.22)'); grd.addColorStop(1, 'rgba(70,60,46,0)');
        g.fillStyle = grd; g.fillRect(sx, 0, sw, sh);
      }
      g.lineWidth = 1;
      for (var c = 0; c < 9; c++) {
        g.strokeStyle = 'rgba(58,50,40,' + (0.16 + r() * 0.2) + ')';
        g.beginPath();
        var cx = r() * w, cy = r() * h;
        g.moveTo(cx, cy);
        for (var seg = 0; seg < 5; seg++) { cx += (r() - 0.5) * 34; cy += 8 + r() * 22; g.lineTo(cx, cy); }
        g.stroke();
      }
      for (var n = 0; n < 2000; n++) {
        var v = Math.floor(r() * 60);
        g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + (r() * 0.08) + ')';
        g.fillRect(r() * w, r() * h, 1, 1);
      }
    },
    rust: function (g, w, h, r) {
      g.fillStyle = '#4a3226'; g.fillRect(0, 0, w, h);
      for (var i = 0; i < 900; i++) {
        var t = r();
        g.fillStyle = t > 0.6 ? 'rgba(150,86,42,' + (0.1 + r() * 0.4) + ')'
          : t > 0.3 ? 'rgba(96,60,38,' + (0.1 + r() * 0.35) + ')'
          : 'rgba(58,52,48,' + (0.12 + r() * 0.4) + ')';
        g.beginPath(); g.ellipse(r() * w, r() * h, 1 + r() * 9, 1 + r() * 7, r() * 3, 0, 6.29); g.fill();
      }
      for (var k = 0; k < 26; k++) {
        g.fillStyle = 'rgba(178,104,52,' + (0.06 + r() * 0.16) + ')';
        g.fillRect(r() * w, r() * h, 1 + r() * 3, 10 + r() * 40);
      }
    }
  };

  function texFrom(c, rx, ry) {
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx || 1, ry || 1);
    if (THREE.sRGBEncoding !== undefined) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  }

  /* Height from brightness: a cheap but honest normal map. */
  K.normalFrom = function (c, strength) {
    var w = c.width, h = c.height;
    var cm = c.getContext('2d');
    var src = cm.getImageData(0, 0, w, h).data;
    var out = document.createElement('canvas');
    out.width = w; out.height = h;
    var octx = out.getContext('2d');
    var img = octx.createImageData(w, h);
    var s = strength === undefined ? 1.6 : strength;
    function lum(x, y) {
      x = (x + w) % w; y = (y + h) % h;
      var i = (y * w + x) * 4;
      return (src[i] * 0.299 + src[i + 1] * 0.587 + src[i + 2] * 0.114) / 255;
    }
    for (var y = 0; y < h; y++) {
      for (var x = 0; x < w; x++) {
        var dx = (lum(x + 1, y) - lum(x - 1, y)) * s;
        var dy = (lum(x, y + 1) - lum(x, y - 1)) * s;
        var nx = -dx, ny = -dy, nz = 1;
        var len = Math.sqrt(nx * nx + ny * ny + 1) || 1;
        var i2 = (y * w + x) * 4;
        img.data[i2] = (nx / len * 0.5 + 0.5) * 255;
        img.data[i2 + 1] = (ny / len * 0.5 + 0.5) * 255;
        img.data[i2 + 2] = (nz / len * 0.5 + 0.5) * 255;
        img.data[i2 + 3] = 255;
      }
    }
    octx.putImageData(img, 0, 0);
    var t = new THREE.CanvasTexture(out);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  };

  /* { map, normalMap } for one of the painted surfaces. */
  K.surface = function (kind, rx, ry, seed) {
    var paint = PAINTS[kind] || PAINTS.concrete;
    var c = document.createElement('canvas');
    c.width = c.height = 256;
    paint(c.getContext('2d'), 256, 256, K.rng(seed || 2027));
    var map = texFrom(c, rx || 1, ry || 1);
    var nrm = K.normalFrom(c, 1.8);
    nrm.repeat.set(rx || 1, ry || 1);
    return { map: map, normalMap: nrm };
  };

  /* Finished material from a surface, with sane wear values. */
  K.mat = function (kind, o) {
    o = o || {};
    var s = K.surface(kind, o.rx, o.ry, o.seed);
    var m = new THREE.MeshStandardMaterial({
      color: o.color === undefined ? 0xffffff : o.color,
      map: s.map,
      normalMap: s.normalMap,
      normalScale: new THREE.Vector2(o.bump === false ? 0 : 0.9, o.bump === false ? 0 : 0.9),
      roughness: o.rough === undefined ? 0.82 : o.rough,
      metalness: o.metal === undefined ? 0 : o.metal
    });
    if (o.emissive !== undefined) { m.emissive = new THREE.Color(o.emissive); m.emissiveIntensity = o.glow === undefined ? 0.6 : o.glow; }
    return m;
  };

  /* Lit environment: a painted sky ball (sun, cloud band, ground) turned into
     an image-based light, so metal and glass pick up the scene's colours. */
  K.env = function (renderer, scene, o) {
    o = o || {};
    var top = o.top || 0x1b2a44, hor = o.horizon || 0x93a6b8, gnd = o.ground || 0x241c18;
    var c = document.createElement('canvas');
    c.width = 512; c.height = 256;
    var g = c.getContext('2d');
    var grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, hex(top)); grd.addColorStop(0.48, hex(hor));
    grd.addColorStop(0.52, hex(gnd)); grd.addColorStop(1, hex(0x000000));
    g.fillStyle = grd; g.fillRect(0, 0, 512, 256);
    if (o.sun !== false) {
      var sx = o.sunX === undefined ? 360 : o.sunX, sy = o.sunY === undefined ? 92 : o.sunY;
      var sun = g.createRadialGradient(sx, sy, 0, sx, sy, 60);
      var col = o.sunColour || '#ffe6b8';
      sun.addColorStop(0, col); sun.addColorStop(0.25, 'rgba(255,220,170,.55)'); sun.addColorStop(1, 'rgba(255,220,170,0)');
      g.fillStyle = sun; g.beginPath(); g.arc(sx, sy, 60, 0, 6.29); g.fill();
    }
    for (var i = 0; i < 26; i++) {
      g.fillStyle = 'rgba(255,255,255,' + (0.02 + Math.random() * 0.06) + ')';
      var cy = 40 + Math.random() * 80;
      g.beginPath(); g.ellipse(Math.random() * 512, cy, 30 + Math.random() * 70, 4 + Math.random() * 8, 0, 0, 6.29); g.fill();
    }
    for (var k = 0; k < 500; k++) {
      var v = Math.floor(Math.random() * 20);
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + Math.random() * 0.05 + ')';
      g.fillRect(Math.random() * 512, Math.random() * 256, 2, 1);
    }
    var eq = new THREE.CanvasTexture(c);
    eq.mapping = THREE.EquirectangularReflectionMapping;
    if (THREE.sRGBEncoding !== undefined) eq.encoding = THREE.sRGBEncoding;
    try {
      var pm = new THREE.PMREMGenerator(renderer);
      pm.compileEquirectangularShader();
      var rt = pm.fromEquirectangular(eq);
      scene.environment = rt.texture;
      pm.dispose();
    } catch (e) {
      scene.environment = null;
    }
    eq.dispose();
    return scene.environment;
  };

  function hex(n) { return '#' + ('000000' + n.toString(16)).slice(-6); }

  /* Soft contact shadow so nothing appears to float. */
  K.blob = function (size, opacity) {
    var t = K.tex(64, 64, function (g, w, h) {
      var grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      grd.addColorStop(0, 'rgba(0,0,0,1)');
      grd.addColorStop(0.55, 'rgba(0,0,0,.45)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd; g.fillRect(0, 0, w, h);
    });
    var sp = new THREE.Mesh(new THREE.PlaneGeometry(size || 1.6, size || 1.6),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, opacity: opacity === undefined ? 0.5 : opacity, depthWrite: false }));
    sp.rotation.x = -Math.PI / 2;
    sp.position.y = 0.012;
    return sp;
  };

  /* Drifting motes: dust in a shaft, embers, drizzle. */
  K.dust = function (scene, o) {
    o = o || {};
    var n = o.count || 220, spread = o.spread || 26, hgt = o.height || 10;
    var pos = new Float32Array(n * 3), spd = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      pos[i * 3] = (Math.random() - 0.5) * spread;
      pos[i * 3 + 1] = Math.random() * hgt;
      pos[i * 3 + 2] = (Math.random() - 0.5) * spread;
      spd[i] = 0.15 + Math.random() * 0.5;
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    var pts = new THREE.Points(geo, new THREE.PointsMaterial({
      color: o.color === undefined ? 0xffe6c4 : o.color,
      size: o.size || 0.07, transparent: true, opacity: o.opacity === undefined ? 0.5 : o.opacity,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
    }));
    pts.frustumCulled = false;
    scene.add(pts);
    pts.userData.tick = function (dt, t) {
      var a = geo.attributes.position.array;
      for (var j = 0; j < n; j++) {
        a[j * 3 + 1] += spd[j] * dt * (o.rise === false ? -0.4 : 0.6);
        a[j * 3] += Math.sin(t * 0.5 + j) * dt * 0.14;
        if (a[j * 3 + 1] > hgt) a[j * 3 + 1] = 0;
        if (a[j * 3 + 1] < 0) a[j * 3 + 1] = hgt;
      }
      geo.attributes.position.needsUpdate = true;
    };
    return pts;
  };

  /* Vertical gradient backdrop for interiors: a big unlit cylinder. */
  K.backdrop = function (scene, o) {
    o = o || {};
    var c = document.createElement('canvas');
    c.width = 16; c.height = 256;
    var g = c.getContext('2d');
    var grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, hex(o.top === undefined ? 0x101820 : o.top));
    grd.addColorStop(0.65, hex(o.mid === undefined ? 0x1d1712 : o.mid));
    grd.addColorStop(1, hex(o.bottom === undefined ? 0x05060a : o.bottom));
    g.fillStyle = grd; g.fillRect(0, 0, 16, 256);
    var t = new THREE.CanvasTexture(c);
    if (THREE.sRGBEncoding !== undefined) t.encoding = THREE.sRGBEncoding;
    var mesh = new THREE.Mesh(new THREE.CylinderGeometry(o.radius || 60, o.radius || 60, o.height || 60, 40, 1, true),
      new THREE.MeshBasicMaterial({ map: t, side: THREE.BackSide, depthWrite: false, fog: false }));
    mesh.position.y = (o.height || 60) / 2 - 2;
    scene.add(mesh);
    return mesh;
  };


  window.RedArk3D = K;
})();
