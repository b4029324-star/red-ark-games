'use strict';
/* Three.js valley: terrain, water, sky, props, village and tribe camps. */

window.G3 = window.G3 || {};
(function () {
  const G3 = window.G3;
  const S = 0.05;                       // world pixels -> metres
  G3.S = S;
  G3.toX = wx => wx * S;
  G3.toZ = wy => wy * S;
  G3.toWX = x => x / S;
  G3.toWZ = z => z / S;
  G3.WATER_Y = 0;
  G3.heightStep = 16;                   // px between height samples

  /* ---------------- procedural textures ---------------- */
  function noiseCanvas(size, base, spread, grain) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const n = G.fbm(x / size * 7, y / size * 7, 4, 11) * 0.6 + G.fbm(x / size * 23, y / size * 23, 2, 5) * 0.4;
        const speck = Math.random() < grain ? (Math.random() * 40 - 20) : 0;
        const v = G.clamp(base + (n - 0.5) * spread + speck, 0, 255);
        const i = (y * size + x) * 4;
        img.data[i] = img.data[i + 1] = img.data[i + 2] = v;
        img.data[i + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function normalCanvas(size) {
    const h = new Float32Array(size * size);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      h[y * size + x] = G.fbm(x / size * 5, y / size * 5, 4, 3) + G.fbm(x / size * 13, y / size * 13, 2, 8) * 0.5;
    }
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const ctx = c.getContext('2d');
    const img = ctx.createImageData(size, size);
    const at = (x, y) => h[((y + size) % size) * size + ((x + size) % size)];
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const dx = (at(x + 1, y) - at(x - 1, y)) * 2.2;
      const dy = (at(x, y + 1) - at(x, y - 1)) * 2.2;
      const len = Math.hypot(dx, dy, 1);
      const i = (y * size + x) * 4;
      img.data[i] = ((-dx / len) * 0.5 + 0.5) * 255;
      img.data[i + 1] = ((-dy / len) * 0.5 + 0.5) * 255;
      img.data[i + 2] = ((1 / len) * 0.5 + 0.5) * 255;
      img.data[i + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    return c;
  }
  function tex(canvas, repeat) {
    const t = new THREE.CanvasTexture(canvas);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    if (repeat) t.repeat.set(repeat, repeat);
    t.anisotropy = 4;
    return t;
  }

  G3.initMaterials = function () {
    const grain = tex(noiseCanvas(128, 206, 70, 0.05), 60);
    const waterN = tex(normalCanvas(128), 26);
    G3.mats = {
      ground: new THREE.MeshStandardMaterial({ map: grain, vertexColors: true, roughness: 0.97, metalness: 0 }),
      bark: new THREE.MeshStandardMaterial({ map: tex(noiseCanvas(64, 120, 60, 0.1), 2), color: 0x6b4f34, roughness: 0.95 }),
      leaf: new THREE.MeshStandardMaterial({ map: tex(noiseCanvas(64, 190, 60, 0.08), 2), color: 0x33502c, roughness: 0.9 }),
      leafLight: new THREE.MeshStandardMaterial({ map: tex(noiseCanvas(64, 190, 60, 0.08), 2), color: 0x4a6b34, roughness: 0.9 }),
      rock: new THREE.MeshStandardMaterial({ map: tex(noiseCanvas(64, 150, 55, 0.12), 2), color: 0x7a7d80, roughness: 1, flatShading: true }),
      water: new THREE.MeshStandardMaterial({
        color: 0x2a5f76, roughness: 0.08, metalness: 0.35, transparent: true, opacity: 0.88,
        normalMap: waterN, normalScale: new THREE.Vector2(0.55, 0.55)
      }),
      hide: new THREE.MeshStandardMaterial({ color: 0x8a6a4a, roughness: 0.9 }),
      wood: new THREE.MeshStandardMaterial({ map: tex(noiseCanvas(64, 120, 60, 0.1), 2), color: 0x7a5a3a, roughness: 0.92 }),
      thatch: new THREE.MeshStandardMaterial({ color: 0x8f7440, roughness: 1, flatShading: true }),
      flame: new THREE.MeshBasicMaterial({ color: 0xffb347, transparent: true, opacity: 0.92 }),
      ember: new THREE.MeshBasicMaterial({ color: 0xff7a2a, transparent: true, opacity: 0.7 })
    };
    G3.waterNormal = waterN;
  };

  /* ---------------- height field ---------------- */
  const TILE_BASE = [0.55, 1.15, -2.2, 4.6, 0.12, 0.62];  // grass forest water rock sand dirt
  G3.buildHeightGrid = function () {
    const step = G3.heightStep;
    const nw = Math.ceil(G.MAP_W * G.TILE / step) + 1;
    const nh = Math.ceil(G.MAP_H * G.TILE / step) + 1;
    const h = new Float32Array(nw * nh);
    const R = G.TILE * 0.95;
    for (let gy = 0; gy < nh; gy++) {
      for (let gx = 0; gx < nw; gx++) {
        const wx = gx * step, wy = gy * step;
        let sum = 0, wsum = 0;
        // blur the tile height so shores and cliffs slope instead of stepping
        for (let oy = -1; oy <= 1; oy++) {
          for (let ox = -1; ox <= 1; ox++) {
            const t = G.tileAt(wx + ox * R, wy + oy * R);
            const w = (ox === 0 && oy === 0) ? 2.2 : (ox === 0 || oy === 0 ? 1.2 : 0.7);
            sum += TILE_BASE[t] * w; wsum += w;
          }
        }
        let base = sum / wsum;
        const t = G.tileAt(wx, wy);
        const rolling = (G.fbm(wx / 900, wy / 900, 4, 41) - 0.5);
        let y = base + rolling * (t === G.T.ROCK ? 9 : 2.6);
        // flatten the village clearing
        const d = G.dist(wx, wy, G.world.campX, G.world.campY);
        if (d < 700) {
          const k = G.smooth(G.clamp((d - 240) / 460, 0, 1));
          y = G.lerp(0.75, y, k);
        }
        h[gy * nw + gx] = y;
      }
    }
    G3.hgrid = { w: nw, h: nh, step, data: h };
  };

  G3.heightAt = function (wx, wy) {
    const g = G3.hgrid;
    if (!g) return 0.6;
    const fx = G.clamp(wx / g.step, 0, g.w - 1.001);
    const fy = G.clamp(wy / g.step, 0, g.h - 1.001);
    const x0 = Math.floor(fx), y0 = Math.floor(fy);
    const tx = fx - x0, ty = fy - y0;
    const i = y0 * g.w + x0;
    const a = g.data[i], b = g.data[i + 1], c = g.data[i + g.w], d = g.data[i + g.w + 1];
    return G.lerp(G.lerp(a, b, tx), G.lerp(c, d, tx), ty);
  };
  // three-space helpers
  G3.groundY = function (x, z) { return G3.heightAt(x / S, z / S); };

  /* ---------------- terrain mesh ---------------- */
  const BIOME_COLOR = {
    0: [0.42, 0.55, 0.28],   // grass
    1: [0.24, 0.36, 0.2],    // forest floor
    2: [0.35, 0.4, 0.33],    // river bed
    3: [0.44, 0.44, 0.43],   // rock
    4: [0.72, 0.66, 0.48],   // sand
    5: [0.5, 0.42, 0.29]     // dirt
  };

  G3.buildTerrain = function (scene) {
    const chunk = 32;                  // metres per chunk edge
    const seg = 16;                    // quads per edge
    const mapW = G.MAP_W * G.TILE * S, mapH = G.MAP_H * G.TILE * S;
    const cols = Math.ceil(mapW / chunk), rows = Math.ceil(mapH / chunk);
    const group = new THREE.Group();
    const stepW = chunk / seg;
    for (let cz = 0; cz < rows; cz++) {
      for (let cx = 0; cx < cols; cx++) {
        const w = Math.min(seg, Math.ceil((mapW - cx * chunk) / stepW));
        const d = Math.min(seg, Math.ceil((mapH - cz * chunk) / stepW));
        if (w < 1 || d < 1) continue;
        const geo = new THREE.PlaneGeometry(w * stepW, d * stepW, w, d);
        geo.rotateX(-Math.PI / 2);
        const pos = geo.attributes.position;
        const colors = new Float32Array(pos.count * 3);
        const ox = cx * chunk + (w * stepW) / 2, oz = cz * chunk + (d * stepW) / 2;
        for (let i = 0; i < pos.count; i++) {
          const x = pos.getX(i) + ox, z = pos.getZ(i) + oz;
          const y = G3.groundY(x, z);
          pos.setY(i, y);
          const wx = x / S, wy = z / S;
          const t = G.tileAt(wx, wy);
          const c = BIOME_COLOR[t] || BIOME_COLOR[0];
          const v = 0.86 + G.fbm(wx / 260, wy / 260, 3, 7) * 0.34;
          const slope = 1;
          colors[i * 3] = c[0] * v * slope;
          colors[i * 3 + 1] = c[1] * v * slope;
          colors[i * 3 + 2] = c[2] * v * slope;
        }
        geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
        geo.computeVertexNormals();
        const m = new THREE.Mesh(geo, G3.mats.ground);
        m.position.set(ox, 0, oz);
        m.receiveShadow = true;
        m.matrixAutoUpdate = false; m.updateMatrix();
        group.add(m);
      }
    }
    scene.add(group);
    G3.terrain = group;

    // river/lake surface
    const water = new THREE.Mesh(new THREE.PlaneGeometry(mapW, mapH, 1, 1), G3.mats.water);
    water.rotation.x = -Math.PI / 2;
    water.position.set(mapW / 2, G3.WATER_Y, mapH / 2);
    water.receiveShadow = false;
    scene.add(water);
    G3.water = water;
  };

  /* ---------------- sky ---------------- */
  G3.buildSky = function (scene) {
    const geo = new THREE.SphereGeometry(2600, 24, 16);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x2f6ea8) },
        bottom: { value: new THREE.Color(0xc9d8dd) },
        sunDir: { value: new THREE.Vector3(0, 1, 0) },
        sunColor: { value: new THREE.Color(0xffe6b0) }
      },
      vertexShader: [
        'varying vec3 vDir;',
        'void main(){ vDir = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }'
      ].join('\n'),
      fragmentShader: [
        'uniform vec3 top; uniform vec3 bottom; uniform vec3 sunDir; uniform vec3 sunColor;',
        'varying vec3 vDir;',
        'void main(){',
        '  float h = clamp(vDir.y * 0.5 + 0.5, 0.0, 1.0);',
        '  vec3 col = mix(bottom, top, pow(h, 0.85));',
        '  float d = max(dot(normalize(vDir), normalize(sunDir)), 0.0);',
        '  col += sunColor * pow(d, 90.0) * 1.4;',
        '  col += sunColor * pow(d, 6.0) * 0.16;',
        '  gl_FragColor = vec4(col, 1.0);',
        '}'
      ].join('\n')
    });
    const dome = new THREE.Mesh(geo, mat);
    dome.frustumCulled = false;
    scene.add(dome);
    G3.sky = dome; G3.skyMat = mat;

    const sunGeo = new THREE.SphereGeometry(26, 12, 10);
    const sun = new THREE.Mesh(sunGeo, new THREE.MeshBasicMaterial({ color: 0xfff0c0, fog: false }));
    scene.add(sun);
    G3.sunMesh = sun;
    const moon = new THREE.Mesh(new THREE.SphereGeometry(16, 12, 10), new THREE.MeshBasicMaterial({ color: 0xdfe8ff, fog: false }));
    scene.add(moon);
    G3.moonMesh = moon;

    G3.sunLight = new THREE.DirectionalLight(0xffe8c0, 2.1);
    G3.sunLight.castShadow = true;
    G3.sunLight.shadow.mapSize.set(1024, 1024);
    const c = G3.sunLight.shadow.camera;
    c.left = -70; c.right = 70; c.top = 70; c.bottom = -70; c.near = 1; c.far = 460;
    G3.sunLight.shadow.bias = -0.0012;
    G3.sunLight.shadow.normalBias = 0.18;
    scene.add(G3.sunLight);
    scene.add(G3.sunLight.target);

    G3.hemi = new THREE.HemisphereLight(0xa8c6e0, 0x3d4429, 0.85);
    scene.add(G3.hemi);
    G3.ambient = new THREE.AmbientLight(0x404455, 0.35);
    scene.add(G3.ambient);
    scene.fog = new THREE.Fog(0xc9d8dd, 60, 340);
  };

  /* ---------------- props (instanced) ---------------- */
  function instanced(geo, mat, count, shadow) {
    const m = new THREE.InstancedMesh(geo, mat, Math.max(count, 1));
    m.castShadow = !!shadow;
    m.receiveShadow = true;
    m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    m.count = count;
    return m;
  }
  const _m4 = new THREE.Matrix4(), _q = new THREE.Quaternion(), _v = new THREE.Vector3(), _s = new THREE.Vector3();
  function setInst(mesh, i, x, y, z, sx, sy, sz, rotY) {
    _q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rotY || 0);
    _v.set(x, y, z); _s.set(sx, sy, sz);
    _m4.compose(_v, _q, _s);
    mesh.setMatrixAt(i, _m4);
  }

  G3.buildProps = function (scene) {
    const trees = G.world.props.filter(p => p.type === 'tree');
    const rocks = G.world.props.filter(p => p.type === 'rock');
    const bushes = G.world.props.filter(p => p.type === 'bush');

    // conifer trunk + two cone tiers; deciduous trees are scaled spheres
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.3, 1, 6);
    trunkGeo.translate(0, 0.5, 0);
    const coneGeo = new THREE.ConeGeometry(1, 1, 8);
    coneGeo.translate(0, 0.5, 0);
    const blobGeo = new THREE.IcosahedronGeometry(1, 1);
    const rockGeo = new THREE.IcosahedronGeometry(1, 0);
    const bushGeo = new THREE.IcosahedronGeometry(1, 1);

    const trunks = instanced(trunkGeo, G3.mats.bark, trees.length, true);
    const canA = instanced(coneGeo, G3.mats.leaf, trees.length, true);
    const canB = instanced(coneGeo, G3.mats.leafLight, trees.length, true);
    const crowns = instanced(blobGeo, G3.mats.leaf, trees.length, true);
    const rockMesh = instanced(rockGeo, G3.mats.rock, rocks.length, true);
    const bushMesh = instanced(bushGeo, G3.mats.leafLight, bushes.length, true);

    const hide = i => setInst(trunks, i, 0, -999, 0, 0.001, 0.001, 0.001, 0),
      hideA = i => setInst(canA, i, 0, -999, 0, 0.001, 0.001, 0.001, 0),
      hideB = i => setInst(canB, i, 0, -999, 0, 0.001, 0.001, 0.001, 0),
      hideC = i => setInst(crowns, i, 0, -999, 0, 0.001, 0.001, 0.001, 0),
      hideR = i => setInst(rockMesh, i, 0, -999, 0, 0.001, 0.001, 0.001, 0),
      hideS = i => setInst(bushMesh, i, 0, -999, 0, 0.001, 0.001, 0.001, 0);

    trees.forEach((p, i) => {
      p._i3 = i; p._conifer = p.variant < 0.68;
      hideA(i); hideB(i); hideC(i);
    });
    rocks.forEach((p, i) => { p._i3 = i; hideR(i); });
    bushes.forEach((p, i) => { p._i3 = i; hideS(i); });

    function placeTree(p) {
      const i = p._i3;
      const x = G3.toX(p.x), z = G3.toZ(p.y);
      const y = G3.groundY(x, z);
      const h = 4.6 + p.variant * 6.5;
      const rad = 1.5 + p.variant * 1.1;
      setInst(trunks, i, x, y - 0.1, z, 1, h * 0.62, 1, p.sway);
      if (p._conifer) {
        hideC(i);
        setInst(canA, i, x, y + h * 0.32, z, rad, h * 0.5, rad, p.sway);
        setInst(canB, i, x, y + h * 0.62, z, rad * 0.62, h * 0.42, rad * 0.62, p.sway + 1.1);
      } else {
        hideA(i); hideB(i);
        setInst(crowns, i, x, y + h * 0.66, z, rad * 1.25, h * 0.3, rad * 1.25, p.sway);
      }
    }
    function placeRock(p) {
      const x = G3.toX(p.x), z = G3.toZ(p.y);
      const y = G3.groundY(x, z);
      const s = 0.5 + p.variant * 1.15;
      setInst(rockMesh, p._i3, x, y + s * 0.18, z, s * 1.3, s, s * 1.15, p.variant * 6.28);
    }
    function placeBush(p) {
      const x = G3.toX(p.x), z = G3.toZ(p.y);
      const y = G3.groundY(x, z);
      const s = 0.42 + p.variant * 0.4;
      setInst(bushMesh, p._i3, x, y + s * 0.55, z, s * 1.35, s, s * 1.35, p.variant * 6.28);
    }

    G3.propMeshes = { trunks, canA, canB, crowns, rockMesh, bushMesh };
    G3.syncProps = function () {
      for (const p of G.world.props) {
        const alive = p.alive ? 1 : 0;
        if (p._alive3d === alive) continue;
        p._alive3d = alive;
        if (p.type === 'tree') {
          if (alive) placeTree(p); else { const i = p._i3; hide(i); hideA(i); hideB(i); hideC(i); }
        } else if (p.type === 'rock') {
          if (alive) placeRock(p); else hideR(p._i3);
        } else {
          if (alive) placeBush(p); else hideS(p._i3);
        }
      }
      trunks.instanceMatrix.needsUpdate = true;
      canA.instanceMatrix.needsUpdate = true;
      canB.instanceMatrix.needsUpdate = true;
      crowns.instanceMatrix.needsUpdate = true;
      rockMesh.instanceMatrix.needsUpdate = true;
      bushMesh.instanceMatrix.needsUpdate = true;
    };
    scene.add(trunks, canA, canB, crowns, rockMesh, bushMesh);
    G3.syncProps();
  };
})();
