/* DEAD SIGNAL — particles, tracers, decals, explosions */
(function () {
  const DS = (window.DS = window.DS || {});
  const V = THREE.Vector3;

  function makeHoleTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const grd = g.createRadialGradient(32, 32, 2, 32, 32, 30);
    grd.addColorStop(0, 'rgba(0,0,0,0.95)');
    grd.addColorStop(0.35, 'rgba(15,12,10,0.8)');
    grd.addColorStop(0.7, 'rgba(35,28,22,0.35)');
    grd.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = grd;
    g.fillRect(0, 0, 64, 64);
    g.strokeStyle = 'rgba(25,20,16,0.55)';
    for (let i = 0; i < 7; i++) {
      g.beginPath();
      const a = Math.random() * Math.PI * 2;
      g.moveTo(32, 32);
      g.lineTo(32 + Math.cos(a) * (14 + Math.random() * 16), 32 + Math.sin(a) * (14 + Math.random() * 16));
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    return t;
  }

  function makeBloodTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.clearRect(0, 0, 128, 128);
    for (let i = 0; i < 16; i++) {
      const x = 64 + (Math.random() - 0.5) * 62;
      const y = 64 + (Math.random() - 0.5) * 62;
      const r = 8 + Math.random() * 26;
      const grd = g.createRadialGradient(x, y, 1, x, y, r);
      grd.addColorStop(0, 'rgba(95,10,8,0.9)');
      grd.addColorStop(0.7, 'rgba(70,8,6,0.55)');
      grd.addColorStop(1, 'rgba(50,5,4,0)');
      g.fillStyle = grd;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    return new THREE.CanvasTexture(c);
  }

  class Effects {
    constructor(scene) {
      this.scene = scene;
      this.holeTex = makeHoleTexture();
      this.bloodTex = makeBloodTexture();
      this.time = 0;
      this._initBlood();
      this._initEmbers();
      this._initSmoke();
      this._initDecals();
      this._initCasings();
      this._initTracers();
      this.flashLight = new THREE.PointLight(0xffa040, 0, 18, 2);
      this.flashLight.visible = false;
      scene.add(this.flashLight);
      this.flashT = 0;
    }

    _initPoints(count, size, blending, opacity) {
      const geo = new THREE.BufferGeometry();
      const pos = new Float32Array(count * 3);
      const col = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) { pos[i * 3 + 1] = -999; }
      geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
      const mat = new THREE.PointsMaterial({
        size, vertexColors: true, transparent: true, opacity,
        depthWrite: false, blending, sizeAttenuation: true
      });
      const pts = new THREE.Points(geo, mat);
      pts.frustumCulled = false;
      this.scene.add(pts);
      return { pts, geo, pos, col, data: new Array(count).fill(null), cursor: 0, count };
    }

    _initBlood() {
      const p = this._initPoints(500, 0.1, THREE.NormalBlending, 0.95);
      this.blood = p;
    }

    _initEmbers() {
      const p = this._initPoints(260, 0.07, THREE.AdditiveBlending, 0.9);
      this.embers = p;
    }

    _initSmoke() {
      const p = this._initPoints(120, 0.9, THREE.NormalBlending, 0.16);
      this.smoke = p;
    }

    _emit(pool, x, y, z, vx, vy, vz, r, g, b, life, gravity) {
      const i = pool.cursor;
      pool.cursor = (pool.cursor + 1) % pool.count;
      pool.pos[i * 3] = x; pool.pos[i * 3 + 1] = y; pool.pos[i * 3 + 2] = z;
      pool.col[i * 3] = r; pool.col[i * 3 + 1] = g; pool.col[i * 3 + 2] = b;
      pool.data[i] = { vx, vy, vz, life, maxLife: life, gravity: gravity === undefined ? 9.8 : gravity };
    }

    _stepPool(pool, dt) {
      const { pos, col, data, geo } = pool;
      for (let i = 0; i < pool.count; i++) {
        const d = data[i];
        if (!d) continue;
        d.life -= dt;
        if (d.life <= 0) {
          pos[i * 3 + 1] = -999;
          data[i] = null;
          continue;
        }
        d.vy -= d.gravity * dt;
        pos[i * 3] += d.vx * dt;
        pos[i * 3 + 1] += d.vy * dt;
        pos[i * 3 + 2] += d.vz * dt;
        const k = d.life / d.maxLife;
        col[i * 3] *= 0.985; col[i * 3 + 1] *= 0.985; col[i * 3 + 2] *= 0.985;
        if (pos[i * 3 + 1] < 0.02) {
          pos[i * 3 + 1] = 0.02;
          d.vy *= -0.25; d.vx *= 0.6; d.vz *= 0.6;
          if (d.life > 0.4) d.life = 0.4;
        }
      }
      geo.attributes.position.needsUpdate = true;
      geo.attributes.color.needsUpdate = true;
    }

    _initDecals() {
      this.decals = [];
      const mat = new THREE.MeshBasicMaterial({
        map: this.holeTex, transparent: true, depthWrite: false,
        polygonOffset: true, polygonOffsetFactor: -4
      });
      const geo = new THREE.PlaneGeometry(0.18, 0.18);
      for (let i = 0; i < 46; i++) {
        const m = new THREE.Mesh(geo, mat);
        m.visible = false;
        this.scene.add(m);
        this.decals.push({ mesh: m, life: 0 });
      }
      this.decalCursor = 0;

      this.bloodDecals = [];
      const bmat = new THREE.MeshBasicMaterial({
        map: this.bloodTex, transparent: true, depthWrite: false, opacity: 0.85,
        polygonOffset: true, polygonOffsetFactor: -3
      });
      const bgeo = new THREE.PlaneGeometry(1.5, 1.5);
      for (let i = 0; i < 22; i++) {
        const m = new THREE.Mesh(bgeo, bmat.clone());
        m.rotation.x = -Math.PI / 2;
        m.visible = false;
        this.scene.add(m);
        this.bloodDecals.push({ mesh: m, life: 0 });
      }
      this.bloodCursor = 0;
    }

    _initCasings() {
      this.casings = [];
      const geo = new THREE.CylinderGeometry(0.012, 0.012, 0.045, 5);
      const mat = new THREE.MeshStandardMaterial({ color: 0xb08a3a, metalness: 0.8, roughness: 0.4 });
      for (let i = 0; i < 30; i++) {
        const m = new THREE.Mesh(geo, mat);
        m.visible = false;
        this.scene.add(m);
        this.casings.push({ mesh: m, v: new V(), spin: new V(), life: 0 });
      }
      this.casingCursor = 0;
    }

    _initTracers() {
      this.tracers = [];
      const geo = new THREE.BoxGeometry(0.014, 0.014, 1);
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffd28a, transparent: true, opacity: 0.85,
        blending: THREE.AdditiveBlending, depthWrite: false
      });
      for (let i = 0; i < 16; i++) {
        const m = new THREE.Mesh(geo, mat.clone());
        m.visible = false;
        this.scene.add(m);
        this.tracers.push({ mesh: m, life: 0 });
      }
      this.tracerCursor = 0;
    }

    bloodBurst(pos, dir, power) {
      const n = Math.round(10 + power * 6);
      for (let i = 0; i < n; i++) {
        const s = 1.6 + Math.random() * 3.4;
        this._emit(this.blood,
          pos.x, pos.y, pos.z,
          (dir.x + (Math.random() - 0.5) * 1.3) * s,
          Math.random() * 2.6 + 0.6,
          (dir.z + (Math.random() - 0.5) * 1.3) * s,
          0.34 + Math.random() * 0.22, 0.02, 0.02,
          0.5 + Math.random() * 0.7);
      }
    }

    bloodPool(pos, scale) {
      const d = this.bloodDecals[this.bloodCursor];
      this.bloodCursor = (this.bloodCursor + 1) % this.bloodDecals.length;
      d.mesh.position.set(pos.x, 0.012, pos.z);
      d.mesh.rotation.z = Math.random() * Math.PI * 2;
      d.mesh.scale.setScalar((scale || 1) * (0.7 + Math.random() * 0.6));
      d.mesh.material.opacity = 0.9;
      d.mesh.visible = true;
      d.life = 30;
    }

    sparks(pos, normal) {
      const n = 5 + Math.floor(Math.random() * 5);
      for (let i = 0; i < n; i++) {
        const s = 2 + Math.random() * 5;
        this._emit(this.embers,
          pos.x, pos.y, pos.z,
          (normal.x + (Math.random() - 0.5)) * s,
          (normal.y + Math.random() * 0.9) * s,
          (normal.z + (Math.random() - 0.5)) * s,
          1, 0.55 + Math.random() * 0.35, 0.15,
          0.18 + Math.random() * 0.3, 7);
      }
    }

    bulletHole(point, normal) {
      const d = this.decals[this.decalCursor];
      this.decalCursor = (this.decalCursor + 1) % this.decals.length;
      d.mesh.position.copy(point).addScaledVector(normal, 0.012);
      const q = new THREE.Quaternion().setFromUnitVectors(new V(0, 0, 1), normal.clone().normalize());
      d.mesh.quaternion.copy(q);
      d.mesh.rotation.z = Math.random() * Math.PI;
      d.mesh.visible = true;
      d.life = 18;
    }

    casing(pos) {
      const c = this.casings[this.casingCursor];
      this.casingCursor = (this.casingCursor + 1) % this.casings.length;
      c.mesh.position.copy(pos);
      c.mesh.visible = true;
      c.v.set((Math.random() - 0.5) * 1.6, 1.4 + Math.random(), (Math.random() - 0.5) * 1.6);
      c.spin.set(Math.random() * 14, Math.random() * 14, Math.random() * 14);
      c.life = 2.2;
    }

    tracer(from, to) {
      const t = this.tracers[this.tracerCursor];
      this.tracerCursor = (this.tracerCursor + 1) % this.tracers.length;
      const mid = from.clone().add(to).multiplyScalar(0.5);
      const len = from.distanceTo(to);
      t.mesh.position.copy(mid);
      t.mesh.scale.set(1, 1, Math.max(0.05, len));
      t.mesh.lookAt(to);
      t.mesh.visible = true;
      t.mesh.material.opacity = 0.8;
      t.life = 0.06;
    }

    flash(pos) {
      this.flashLight.position.copy(pos);
      this.flashLight.intensity = 7;
      this.flashLight.visible = true;
      this.flashT = 0.06;
    }

    explosion(pos) {
      for (let i = 0; i < 60; i++) {
        const s = 4 + Math.random() * 12;
        const a = Math.random() * Math.PI * 2;
        this._emit(this.embers, pos.x, pos.y + 0.4, pos.z,
          Math.cos(a) * s, Math.random() * 8 + 2, Math.sin(a) * s,
          1, 0.5 + Math.random() * 0.4, 0.1, 0.6 + Math.random() * 0.7, 9);
      }
      for (let i = 0; i < 26; i++) {
        this._emit(this.smoke, pos.x, pos.y + 0.8, pos.z,
          (Math.random() - 0.5) * 4, 1 + Math.random() * 3, (Math.random() - 0.5) * 4,
          0.22, 0.2, 0.18, 1.4 + Math.random(), -0.4);
      }
      this.flashLight.position.copy(pos).setY(pos.y + 1.2);
      this.flashLight.intensity = 22;
      this.flashLight.visible = true;
      this.flashT = 0.3;
    }

    update(dt) {
      this.time += dt;
      this._stepPool(this.blood, dt);
      this._stepPool(this.embers, dt);
      this._stepPool(this.smoke, dt);

      if (this.flashT > 0) {
        this.flashT -= dt;
        if (this.flashT <= 0) { this.flashLight.visible = false; this.flashLight.intensity = 0; }
        else this.flashLight.intensity *= 0.82;
      }

      for (const d of this.decals) {
        if (d.life > 0) { d.life -= dt; if (d.life <= 0) d.mesh.visible = false; }
      }
      for (const d of this.bloodDecals) {
        if (d.life > 0) {
          d.life -= dt;
          if (d.life < 4) d.mesh.material.opacity = Math.max(0, d.life / 4) * 0.9;
          if (d.life <= 0) d.mesh.visible = false;
        }
      }
      for (const c of this.casings) {
        if (c.life <= 0) continue;
        c.life -= dt;
        c.v.y -= 12 * dt;
        c.mesh.position.addScaledVector(c.v, dt);
        c.mesh.rotation.x += c.spin.x * dt;
        c.mesh.rotation.y += c.spin.y * dt;
        if (c.mesh.position.y < 0.03) { c.mesh.position.y = 0.03; c.v.multiplyScalar(0.3); c.spin.multiplyScalar(0.3); }
        if (c.life <= 0) c.mesh.visible = false;
      }
      for (const t of this.tracers) {
        if (t.life <= 0) continue;
        t.life -= dt;
        t.mesh.material.opacity = Math.max(0, t.life / 0.06) * 0.8;
        if (t.life <= 0) t.mesh.visible = false;
      }
    }
  }

  DS.Effects = Effects;
})();
