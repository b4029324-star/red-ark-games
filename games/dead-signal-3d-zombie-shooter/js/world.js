/* DEAD SIGNAL — level geometry, weather, collision, ray tests */
(function () {
  const DS = (window.DS = window.DS || {});
  const V3 = THREE.Vector3;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = a => a[Math.floor(Math.random() * a.length)];

  function canvas2d(size) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    return c;
  }

  function asphaltTexture() {
    const c = canvas2d(512), g = c.getContext('2d');
    g.fillStyle = '#191b1d';
    g.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 26000; i++) {
      const v = 20 + Math.random() * 45;
      g.fillStyle = 'rgba(' + v + ',' + (v + 1) + ',' + (v + 3) + ',0.55)';
      g.fillRect(Math.random() * 512, Math.random() * 512, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
    g.strokeStyle = 'rgba(6,6,7,0.75)';
    for (let i = 0; i < 14; i++) {
      g.lineWidth = 0.6 + Math.random() * 1.4;
      g.beginPath();
      let x = Math.random() * 512, y = Math.random() * 512;
      g.moveTo(x, y);
      for (let s = 0; s < 9; s++) {
        x += rand(-34, 34); y += rand(-34, 34);
        g.lineTo(x, y);
      }
      g.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const grd = g.createRadialGradient(0, 0, 2, 0, 0, 40);
      grd.addColorStop(0, 'rgba(5,6,7,0.6)');
      grd.addColorStop(1, 'rgba(5,6,7,0)');
      g.save();
      g.translate(Math.random() * 512, Math.random() * 512);
      g.fillStyle = grd;
      g.beginPath(); g.arc(0, 0, 40, 0, Math.PI * 2); g.fill();
      g.restore();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(16, 16);
    t.anisotropy = 4;
    return t;
  }

  function concreteTexture(base) {
    const c = canvas2d(256), g = c.getContext('2d');
    g.fillStyle = base || '#3a3a38';
    g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 9000; i++) {
      const a = Math.random() * 0.16;
      g.fillStyle = 'rgba(' + (Math.random() < .5 ? '255,255,255' : '0,0,0') + ',' + a + ')';
      g.fillRect(Math.random() * 256, Math.random() * 256, 2, 2);
    }
    for (let i = 0; i < 16; i++) {
      const x = Math.random() * 256;
      const grd = g.createLinearGradient(0, 0, 0, 256);
      grd.addColorStop(0, 'rgba(0,0,0,0.18)');
      grd.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = grd;
      g.fillRect(x, rand(0, 120), rand(2, 9), rand(60, 200));
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }

  function facadeTexture(baseColor, litChance) {
    const W = 256, H = 256;
    const c = canvas2d(256), g = c.getContext('2d');
    g.fillStyle = baseColor;
    g.fillRect(0, 0, W, H);
    for (let i = 0; i < 5000; i++) {
      g.fillStyle = 'rgba(0,0,0,' + Math.random() * 0.13 + ')';
      g.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }
    const cols = 4, rows = 4;
    const cw = W / cols, ch = H / rows;
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const px = x * cw + cw * 0.22, py = y * ch + ch * 0.18;
        const ww = cw * 0.56, wh = ch * 0.48;
        g.fillStyle = '#0b0d0f';
        g.fillRect(px - 2, py - 2, ww + 4, wh + 4);
        const lit = Math.random() < litChance;
        if (lit) g.fillStyle = Math.random() < 0.65 ? '#c99a4e' : '#cfc49a';
        else g.fillStyle = Math.random() < 0.1 ? '#26313a' : '#11161a';
        g.fillRect(px, py, ww, wh);
        if (lit) {
          g.fillStyle = 'rgba(255,220,150,0.20)';
          g.fillRect(px, py, ww, wh * 0.35);
        }
        if (!lit && Math.random() < 0.22) {
          g.save();
          g.translate(px, py);
          g.rotate(-0.1);
          g.fillStyle = '#4a3a26';
          g.fillRect(-4, wh * 0.25, ww + 8, 6);
          g.fillRect(-4, wh * 0.62, ww + 8, 6);
          g.restore();
        }
        g.strokeStyle = 'rgba(0,0,0,0.55)';
        g.lineWidth = 2;
        g.strokeRect(px, py, ww, wh);
      }
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }

  function radialGlow() {
    const c = canvas2d(128), g = c.getContext('2d');
    const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    grd.addColorStop(0, 'rgba(255,240,210,1)');
    grd.addColorStop(0.25, 'rgba(255,200,140,0.45)');
    grd.addColorStop(1, 'rgba(255,180,100,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 128, 128);
    return new THREE.CanvasTexture(c);
  }

  function textTexture(text, color, bg) {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = bg || 'rgba(8,8,10,1)';
    g.fillRect(0, 0, 512, 128);
    g.font = 'bold 74px "Arial Narrow", Arial, sans-serif';
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.shadowColor = color;
    g.shadowBlur = 26;
    g.fillStyle = color;
    g.fillText(text, 256, 70);
    g.strokeStyle = 'rgba(255,255,255,0.22)';
    g.lineWidth = 4;
    g.strokeRect(6, 6, 500, 116);
    const t = new THREE.CanvasTexture(c);
    t.anisotropy = 4;
    return t;
  }

  class World {
    constructor(scene) {
      this.scene = scene;
      this.colliders = [];
      this.spawnPoints = [];
      this.beacons = [];
      this.bounds = { x: 54, z: 54 };
      this.time = 0;
      this.lightning = 0;
      this.nextLightning = rand(12, 26);
      this.playerStart = new V3(0, 1.7, 30);
      this.glowTex = radialGlow();
    }

    build() {
      this.buildSky();
      this.buildGround();
      this.buildBuildings();
      this.buildProps();
      this.buildLights();
      this.buildRain();
      this.buildSpawnPoints();
    }

    buildSky() {
      const sky = new THREE.Mesh(
        new THREE.SphereGeometry(240, 24, 16),
        new THREE.MeshBasicMaterial({ color: 0x0a0d12, side: THREE.BackSide, fog: false })
      );
      this.scene.add(sky);
      const c = canvas2d(256), g = c.getContext('2d');
      const grd = g.createLinearGradient(0, 0, 0, 256);
      grd.addColorStop(0, 'rgba(20,26,36,0)');
      grd.addColorStop(0.65, 'rgba(40,50,64,0.22)');
      grd.addColorStop(1, 'rgba(80,60,40,0.30)');
      g.fillStyle = grd; g.fillRect(0, 0, 256, 256);
      const dome = new THREE.Mesh(
        new THREE.CylinderGeometry(150, 150, 60, 24, 1, true),
        new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), side: THREE.BackSide, transparent: true, depthWrite: false, fog: false })
      );
      dome.position.y = 18;
      this.scene.add(dome);
    }

    buildGround() {
      const mat = new THREE.MeshStandardMaterial({ map: asphaltTexture(), color: 0x9aa0a4, roughness: 0.88, metalness: 0.06 });
      const ground = new THREE.Mesh(new THREE.PlaneGeometry(180, 180), mat);
      ground.rotation.x = -Math.PI / 2;
      ground.receiveShadow = true;
      this.scene.add(ground);
      this.ground = ground;

      const sideMat = new THREE.MeshStandardMaterial({ map: concreteTexture('#4a4a46'), roughness: 0.9 });
      const strips = [[-8.5, 0, 3.2, 108], [8.5, 0, 3.2, 108], [0, -8.5, 108, 3.2], [0, 8.5, 108, 3.2]];
      for (const [x, z, w, d] of strips) {
        const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.16, d), sideMat);
        m.position.set(x, 0.08, z);
        m.receiveShadow = true;
        this.scene.add(m);
      }

      const lineMat = new THREE.MeshBasicMaterial({ color: 0x8c8258, transparent: true, opacity: 0.32 });
      for (let i = -5; i <= 5; i++) {
        const a = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 3.2), lineMat);
        a.rotation.x = -Math.PI / 2;
        a.position.set(0, 0.012, i * 7);
        this.scene.add(a);
        const b = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 0.22), lineMat);
        b.rotation.x = -Math.PI / 2;
        b.position.set(i * 7, 0.012, 0);
        this.scene.add(b);
      }

      const pudMat = new THREE.MeshStandardMaterial({ color: 0x0c1015, roughness: 0.12, metalness: 0.85, transparent: true, opacity: 0.75 });
      for (let i = 0; i < 26; i++) {
        const p = new THREE.Mesh(new THREE.CircleGeometry(rand(0.7, 2.6), 14), pudMat);
        p.rotation.x = -Math.PI / 2;
        p.position.set(rand(-46, 46), 0.014, rand(-46, 46));
        p.scale.set(1, rand(0.5, 1.2), 1);
        this.scene.add(p);
      }
    }

    addCollider(x, z, w, d, h) {
      this.colliders.push({ minX: x - w / 2, maxX: x + w / 2, minZ: z - d / 2, maxZ: z + d / 2, h: h || 8 });
    }

    building(x, z, w, d, h, opts) {
      opts = opts || {};
      const base = opts.color || pick(['#4b4741', '#413d3a', '#4d4a44', '#3a3c40', '#524a40']);
      const tex = facadeTexture(base, opts.lit === undefined ? 0.16 : opts.lit);
      const wallMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.92, metalness: 0.05 });
      wallMat.map.repeat.set(Math.max(1, Math.round(w / 7)), Math.max(1, Math.round(h / 6)));
      const roofMat = new THREE.MeshStandardMaterial({ color: 0x232527, roughness: 0.95 });
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), [wallMat, wallMat, roofMat, roofMat, wallMat, wallMat]);
      mesh.position.set(x, h / 2, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      this.scene.add(mesh);
      this.addCollider(x, z, w, d, h);

      if (h > 5 && Math.random() < 0.85) {
        const clutter = new THREE.Group();
        const dark = new THREE.MeshStandardMaterial({ color: 0x2c2e30, roughness: 0.8, metalness: 0.3 });
        const ac = new THREE.Mesh(new THREE.BoxGeometry(rand(1.2, 2), rand(0.6, 1), rand(1, 1.6)), dark);
        ac.position.set(rand(-w / 3, w / 3), h + 0.4, rand(-d / 3, d / 3));
        clutter.add(ac);
        if (Math.random() < 0.4) {
          const tank = new THREE.Mesh(new THREE.CylinderGeometry(0.9, 0.9, 2.2, 10), new THREE.MeshStandardMaterial({ color: 0x4a4038, roughness: 0.8 }));
          tank.position.set(rand(-w / 3, w / 3), h + 1.5, rand(-d / 3, d / 3));
          clutter.add(tank);
          for (let i = 0; i < 4; i++) {
            const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 1.2, 0.1), dark);
            leg.position.set(tank.position.x + Math.cos(i * Math.PI / 2) * 0.6, h + 0.4, tank.position.z + Math.sin(i * Math.PI / 2) * 0.6);
            clutter.add(leg);
          }
        }
        this.scene.add(clutter);
      }
      return mesh;
    }

    sign(x, y, z, ry, text, color) {
      const m = new THREE.Mesh(
        new THREE.PlaneGeometry(6, 1.5),
        new THREE.MeshBasicMaterial({ map: textTexture(text, color), transparent: true, side: THREE.DoubleSide })
      );
      m.position.set(x, y, z);
      m.rotation.y = ry;
      this.scene.add(m);
      const light = new THREE.PointLight(color, 0.55, 12, 2);
      light.position.set(x + Math.sin(ry) * 0.8, y, z + Math.cos(ry) * 0.8);
      this.scene.add(light);
      return m;
    }

    buildBuildings() {
      this.building(-27, -27, 20, 15, 10, { lit: 0.14 });
      this.building(-26, -7, 15, 11, 6.5, { lit: 0.2 });
      this.building(-43, -32, 12, 22, 12, { lit: 0.1 });
      this.building(26, -28, 18, 14, 9, { lit: 0.18 });
      this.building(27, -8, 14, 9, 5.5, { lit: 0.25 });
      this.building(44, -27, 12, 22, 11, { lit: 0.12 });
      this.building(-27, 27, 20, 16, 8, { lit: 0.18 });
      this.building(-10, 38, 13, 9, 5, { lit: 0.22 });
      this.building(-43, 24, 12, 24, 10, { lit: 0.12 });
      this.building(26, 28, 18, 15, 9, { lit: 0.16 });
      this.building(43, 32, 15, 18, 7, { lit: 0.14 });
      this.building(12, 42, 11, 8, 4.5, { lit: 0.2 });
      this.building(-38, 48, 22, 10, 13, { lit: 0.08 });
      this.building(0, 52, 24, 8, 9, { lit: 0.1 });
      this.building(38, 48, 20, 10, 12, { lit: 0.08 });
      this.building(-52, 0, 9, 26, 10, { lit: 0.08 });
      this.building(52, 2, 9, 26, 9, { lit: 0.08 });
      this.building(-20, -48, 26, 9, 8, { lit: 0.06 });
      this.building(22, -48, 22, 9, 10, { lit: 0.06 });

      this.sign(-26, 7.6, -5.2, 0, 'MOTEL', '#ff8a3c');
      this.sign(26, 6.4, -12.2, Math.PI, 'DINER', '#5ad0e6');
      this.sign(33, 9.4, 20.3, Math.PI, 'PHARMACY', '#7bff9d');
      this.sign(-14, 4.4, 43.6, Math.PI, 'GAS', '#ffcf4a');
    }

    buildProps() {
      const metal = new THREE.MeshStandardMaterial({ color: 0x2b2e31, roughness: 0.6, metalness: 0.6 });
      const rust = new THREE.MeshStandardMaterial({ color: 0x5a3a2a, roughness: 0.9, metalness: 0.3 });
      const wood = new THREE.MeshStandardMaterial({ color: 0x4a3a28, roughness: 0.95 });
      const concrete = new THREE.MeshStandardMaterial({ map: concreteTexture('#55524c'), roughness: 0.95 });

      const carSpots = [
        [5.5, 24, 0.15, 0x2b2f33], [-4, 12, 1.4, 0x3b2b26], [6, -18, -0.2, 0x22282c],
        [-22, 4, 1.1, 0x39302b], [30, 12, 0.4, 0x2c2f2a], [-6, -36, 2.9, 0x2a2521],
        [16, 44, 0.9, 0x33302c], [-36, -12, -1.2, 0x2b3336]
      ];
      for (const [x, z, ry, col] of carSpots) this.car(x, z, ry, col, metal, rust);

      for (const [x, z, ry] of [[-17, -17, 0.3], [17, -19, 1.2], [-16, 18, 2.1], [36, 20, 0.6], [-36, 34, 1.9]]) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.3, 1.3), new THREE.MeshStandardMaterial({ color: 0x2e4a3a, roughness: 0.85, metalness: 0.3 }));
        body.position.y = 0.65;
        body.castShadow = true;
        g.add(body);
        const lid = new THREE.Mesh(new THREE.BoxGeometry(2.24, 0.1, 1.34), metal);
        lid.position.set(0, 1.34, -0.1);
        lid.rotation.x = -0.18;
        g.add(lid);
        g.position.set(x, 0, z);
        g.rotation.y = ry;
        this.scene.add(g);
        this.addCollider(x, z, 2.4, 1.5, 1.4);
      }

      for (let i = 0; i < 16; i++) {
        const x = rand(-46, 46), z = rand(-46, 46);
        if (Math.abs(x) < 10 && Math.abs(z) < 10) continue;
        const b = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.95, 10), Math.random() < 0.4 ? rust : metal);
        b.position.set(x, 0.48, z);
        b.rotation.z = Math.random() < 0.2 ? Math.PI / 2 : 0;
        b.castShadow = true;
        this.scene.add(b);
        if (Math.random() < 0.4) {
          const fire = new THREE.PointLight(0xff7a2a, 0.8, 6, 2);
          fire.position.set(x, 1.1, z);
          this.scene.add(fire);
        }
      }

      for (const [x, z, ry] of [[0, 15, 0], [0, -15, 0], [-9, -2, Math.PI / 2], [9, 2, Math.PI / 2]]) {
        const b = new THREE.Mesh(new THREE.BoxGeometry(3.4, 1.05, 0.55), concrete);
        b.position.set(x, 0.52, z);
        b.rotation.y = ry;
        b.castShadow = true;
        b.receiveShadow = true;
        this.scene.add(b);
        this.addCollider(x, z, ry ? 0.7 : 3.5, ry ? 3.5 : 0.7, 1.1);
      }

      for (const [x, z, s] of [[-13, 21, 1], [-12.2, 21.8, 0.8], [19, -14, 1.1], [20, -13, 0.9], [-30, 10, 1]]) {
        const c = new THREE.Mesh(new THREE.BoxGeometry(s, s, s), wood);
        c.position.set(x, s / 2, z);
        c.rotation.y = rand(0, 1);
        c.castShadow = true;
        this.scene.add(c);
      }

      for (const [x, z] of [[-34, 6], [34, -6], [8, 34], [-8, -34], [18, 20], [-20, 16]]) {
        const g = new THREE.Group();
        const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.28, 4.2, 7), new THREE.MeshStandardMaterial({ color: 0x2a231c, roughness: 1 }));
        trunk.position.y = 2.1;
        trunk.castShadow = true;
        g.add(trunk);
        for (let i = 0; i < 5; i++) {
          const br = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.08, rand(1.2, 2.2), 5), trunk.material);
          br.position.set(rand(-0.3, 0.3), rand(2.6, 4), rand(-0.3, 0.3));
          br.rotation.set(rand(-0.9, 0.9), rand(0, 3), rand(-0.9, 0.9));
          g.add(br);
        }
        g.position.set(x, 0, z);
        this.scene.add(g);
        this.addCollider(x, z, 0.5, 0.5, 4);
      }

      this.fence(-14, -38, 14, 0);
      this.fence(38, -6, 12, Math.PI / 2);
      this.fence(-38, 40, 13, 0);

      for (const [x, z] of [[-9.5, 18], [9.5, -18], [-9.5, -30], [9.5, 30], [-30, 9.5], [30, -9.5]]) this.lamp(x, z);
    }

    car(x, z, ry, col, metal, rust) {
      const g = new THREE.Group();
      const bodyMat = new THREE.MeshStandardMaterial({ color: col, roughness: 0.75, metalness: 0.35 });
      const body = new THREE.Mesh(new THREE.BoxGeometry(4.1, 0.85, 1.85), bodyMat);
      body.position.y = 0.72;
      body.castShadow = true;
      g.add(body);
      const cabin = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.7, 1.7), bodyMat);
      cabin.position.set(-0.2, 1.42, 0);
      cabin.castShadow = true;
      g.add(cabin);
      const glass = new THREE.Mesh(new THREE.BoxGeometry(2.14, 0.5, 1.74), new THREE.MeshStandardMaterial({ color: 0x0b1216, roughness: 0.15, metalness: 0.6 }));
      glass.position.set(-0.2, 1.48, 0);
      g.add(glass);
      for (const dx of [-1.35, 1.35]) {
        for (const dz of [-0.92, 0.92]) {
          const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.22, 10), metal);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(dx, 0.34, dz);
          g.add(wheel);
        }
      }
      const patch = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.6), rust);
      patch.position.set(rand(-1.2, 1.2), 0.8, 0.94);
      g.add(patch);
      g.position.set(x, 0, z);
      g.rotation.y = ry;
      if (Math.random() < 0.25) g.rotation.z = 0.08;
      this.scene.add(g);
      this.addCollider(x, z, 4.2, 2.0, 1.6);
    }

    fence(x, z, len, ry) {
      const g = new THREE.Group();
      const postMat = new THREE.MeshStandardMaterial({ color: 0x3a3d3f, roughness: 0.7, metalness: 0.5 });
      for (let i = 0; i <= len / 2; i++) {
        const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 2.4, 5), postMat);
        p.position.set(i * 2 - len / 2, 1.2, 0);
        g.add(p);
      }
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(len, 2.2),
        new THREE.MeshBasicMaterial({ color: 0x6d7378, transparent: true, opacity: 0.16, side: THREE.DoubleSide })
      );
      mesh.position.set(0, 1.2, 0);
      g.add(mesh);
      g.position.set(x, 0, z);
      g.rotation.y = ry;
      this.scene.add(g);
      const along = Math.abs(Math.cos(ry)) > 0.5;
      this.addCollider(x, z, along ? len : 0.3, along ? 0.3 : len, 2.4);
    }

    lamp(x, z) {
      const g = new THREE.Group();
      const pMat = new THREE.MeshStandardMaterial({ color: 0x22262a, roughness: 0.5, metalness: 0.6 });
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 6.2, 8), pMat);
      pole.position.y = 3.1;
      pole.castShadow = true;
      g.add(pole);
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.1, 0.1), pMat);
      arm.position.set(0.7, 6.1, 0);
      g.add(arm);
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 0.16, 0.4), pMat);
      head.position.set(1.4, 6.02, 0);
      g.add(head);
      const bulb = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.04, 0.3), new THREE.MeshBasicMaterial({ color: 0xffd9a0 }));
      bulb.position.set(1.4, 5.93, 0);
      g.add(bulb);
      const light = new THREE.PointLight(0xffb066, 1.15, 22, 2);
      light.position.set(1.4, 5.8, 0);
      g.add(light);
      const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.glowTex, color: 0xffbb77, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending }));
      glow.scale.set(4, 4, 1);
      glow.position.set(1.4, 5.9, 0);
      g.add(glow);
      g.position.set(x, 0, z);
      this.scene.add(g);
      this.addCollider(x, z, 0.4, 0.4, 6);
      if (Math.random() < 0.3) {
        this.flickerLights = this.flickerLights || [];
        this.flickerLights.push({ light, base: 1.15, t: rand(0, 4) });
      }
    }

    buildLights() {
      this.hemi = new THREE.HemisphereLight(0x5c6f8a, 0x1a1614, 0.55);
      this.scene.add(this.hemi);

      const moon = new THREE.DirectionalLight(0x9db2c8, 0.5);
      moon.position.set(-30, 48, 18);
      moon.castShadow = true;
      moon.shadow.mapSize.set(1024, 1024);
      const cam = moon.shadow.camera;
      cam.near = 1; cam.far = 140;
      cam.left = -55; cam.right = 55; cam.top = 55; cam.bottom = -55;
      moon.shadow.bias = -0.0008;
      this.scene.add(moon);
      this.moon = moon;

      this.scene.add(new THREE.AmbientLight(0x2a3138, 0.5));
      this.scene.fog = new THREE.FogExp2(0x0a0d12, 0.020);
    }

    buildRain() {
      const count = 3800;
      const pos = new Float32Array(count * 3);
      this.rainVel = new Float32Array(count);
      for (let i = 0; i < count; i++) {
        pos[i * 3] = rand(-26, 26);
        pos[i * 3 + 1] = rand(0, 26);
        pos[i * 3 + 2] = rand(-26, 26);
        this.rainVel[i] = rand(16, 26);
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      this.rain = new THREE.Points(geo, new THREE.PointsMaterial({
        color: 0x9fb6c9, size: 0.075, transparent: true, opacity: 0.5,
        depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
      }));
      this.rain.frustumCulled = false;
      this.scene.add(this.rain);
    }

    buildSpawnPoints() {
      const pts = [
        [0, -47], [0, 47], [-47, 0], [47, 0],
        [-18, -44], [18, -44], [-18, 44], [18, 44],
        [-44, -18], [44, -18], [-44, 18], [44, 18],
        [-16, -18], [16, -17], [-17, 17], [17, 18],
        [-31, -12], [31, 12], [4, -31], [-4, 31]
      ];
      for (const [x, z] of pts) this.spawnPoints.push(new V3(x, 0, z));
    }

    resolveCollision(pos, radius) {
      const b = this.bounds;
      pos.x = Math.max(-b.x, Math.min(b.x, pos.x));
      pos.z = Math.max(-b.z, Math.min(b.z, pos.z));
      const r = radius || 0.4;
      for (const c of this.colliders) {
        if (c.h < 0.6) continue;
        const cx = Math.max(c.minX, Math.min(c.maxX, pos.x));
        const cz = Math.max(c.minZ, Math.min(c.maxZ, pos.z));
        const dx = pos.x - cx, dz = pos.z - cz;
        const d2 = dx * dx + dz * dz;
        if (d2 < r * r) {
          if (d2 > 1e-6) {
            const d = Math.sqrt(d2);
            pos.x = cx + (dx / d) * r;
            pos.z = cz + (dz / d) * r;
          } else {
            const dl = pos.x - c.minX, dr = c.maxX - pos.x, db = pos.z - c.minZ, dt = c.maxZ - pos.z;
            const m = Math.min(dl, dr, db, dt);
            if (m === dl) pos.x = c.minX - r;
            else if (m === dr) pos.x = c.maxX + r;
            else if (m === db) pos.z = c.minZ - r;
            else pos.z = c.maxZ + r;
          }
        }
      }
    }

    raycast(origin, dir, maxDist) {
      let best = maxDist === undefined ? 200 : maxDist;
      let hit = null;
      if (dir.y < -1e-4) {
        const t = -origin.y / dir.y;
        if (t > 0 && t < best) { best = t; hit = { dist: t, normal: new V3(0, 1, 0), kind: 'ground' }; }
      }
      for (const c of this.colliders) {
        const h = c.h || 8;
        let tmin = 0, tmax = best, axis = null, sign = 1;
        if (Math.abs(dir.x) < 1e-8) {
          if (origin.x < c.minX || origin.x > c.maxX) continue;
        } else {
          let t1 = (c.minX - origin.x) / dir.x, t2 = (c.maxX - origin.x) / dir.x;
          let s = -1;
          if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; s = 1; }
          if (t1 > tmin) { tmin = t1; axis = 'x'; sign = s; }
          if (t2 < tmax) tmax = t2;
          if (tmin > tmax) continue;
        }
        if (Math.abs(dir.z) < 1e-8) {
          if (origin.z < c.minZ || origin.z > c.maxZ) continue;
        } else {
          let t1 = (c.minZ - origin.z) / dir.z, t2 = (c.maxZ - origin.z) / dir.z;
          let s = -1;
          if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; s = 1; }
          if (t1 > tmin) { tmin = t1; axis = 'z'; sign = s; }
          if (t2 < tmax) tmax = t2;
          if (tmin > tmax) continue;
        }
        if (Math.abs(dir.y) < 1e-8) {
          if (origin.y < 0 || origin.y > h) continue;
        } else {
          let t1 = (0 - origin.y) / dir.y, t2 = (h - origin.y) / dir.y;
          let s = -1;
          if (t1 > t2) { const tt = t1; t1 = t2; t2 = tt; s = 1; }
          if (t1 > tmin) { tmin = t1; axis = 'y'; sign = s; }
          if (t2 < tmax) tmax = t2;
          if (tmin > tmax) continue;
        }
        if (tmin > 0.01 && tmin < best) {
          best = tmin;
          const n = new V3(0, 0, 0);
          if (axis === 'x') n.x = sign;
          else if (axis === 'z') n.z = sign;
          else n.y = sign;
          hit = { dist: tmin, normal: n, kind: 'wall' };
        }
      }
      if (hit) hit.point = new V3().copy(origin).addScaledVector(dir, hit.dist);
      return hit;
    }

    setBeacon(pos, label) {
      this.clearBeacon();
      const g = new THREE.Group();
      const beam = new THREE.Mesh(
        new THREE.CylinderGeometry(0.55, 0.9, 26, 14, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xff7a18, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending })
      );
      beam.position.y = 13;
      g.add(beam);
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(0.9, 1.15, 28),
        new THREE.MeshBasicMaterial({ color: 0xff7a18, transparent: true, opacity: 0.7, side: THREE.DoubleSide })
      );
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.05;
      g.add(ring);
      const light = new THREE.PointLight(0xff7a18, 1.4, 12, 2);
      light.position.y = 2;
      g.add(light);
      g.position.copy(pos);
      this.scene.add(g);
      this.beacons.push({ group: g, beam, ring, pos: pos.clone(), label: label || '' });
    }

    clearBeacon() {
      for (const b of this.beacons) this.scene.remove(b.group);
      this.beacons.length = 0;
    }

    randomSpawnPoint(playerPos, minDist, maxDist) {
      const options = this.spawnPoints.filter(p => !playerPos || p.distanceTo(playerPos) > (minDist || 18));
      if (!options.length) return this.spawnPoints[Math.floor(Math.random() * this.spawnPoints.length)].clone();
      // Prefer spawns close enough to reach the player soon; keep the far ring as a fallback.
      const near = maxDist ? options.filter(p => p.distanceTo(playerPos) <= maxDist) : [];
      return pick(near.length ? near : options).clone();
    }

    update(dt, camera, opts) {
      this.time += dt;
      const rainOn = !opts || opts.rain !== false;
      if (this.rain) {
        this.rain.visible = rainOn;
        if (rainOn) {
          const p = this.rain.geometry.attributes.position;
          const arr = p.array;
          for (let i = 0; i < this.rainVel.length; i++) {
            arr[i * 3 + 1] -= this.rainVel[i] * dt;
            if (arr[i * 3 + 1] < 0) {
              arr[i * 3 + 1] = 26;
              arr[i * 3] = rand(-26, 26);
              arr[i * 3 + 2] = rand(-26, 26);
            }
          }
          p.needsUpdate = true;
          this.rain.position.set(camera.position.x, 0, camera.position.z);
        }
      }
      if (this.flickerLights) {
        for (const f of this.flickerLights) {
          f.t -= dt;
          if (f.t < 0) f.t = rand(0.4, 3.5);
          f.light.intensity = f.t < 0.5 ? f.base * (0.15 + Math.random() * 0.35) : f.base;
        }
      }
      for (const b of this.beacons) {
        const s = 0.92 + Math.sin(this.time * 2.4) * 0.08;
        b.ring.scale.setScalar(s);
        b.beam.rotation.y += dt * 0.25;
      }
      this.nextLightning -= dt;
      if (this.nextLightning <= 0) {
        this.nextLightning = rand(14, 34);
        this.lightning = 1;
        if (DS.audio && DS.audio.thunder) DS.audio.thunder();
      }
      if (this.lightning > 0) {
        this.lightning = Math.max(0, this.lightning - dt * 3.2);
        const f = this.lightning * this.lightning;
        this.hemi.intensity = 0.55 + f * 2.4;
        this.moon.intensity = 0.5 + f * 1.6;
      }
    }
  }

  DS.World = World;
})();
