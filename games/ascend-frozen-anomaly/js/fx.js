/* ============================================================
   ASCEND — effects: snowfall, breath, footprints, embers,
   snowballs, ragdolls
   ============================================================ */

/* ---------- volumetric-ish snowfall ---------- */
class Snowfall {
  constructor(scene, count = 9000) {
    this.count = count;
    this.range = 130;
    const pos = new Float32Array(count * 3);
    this.vel = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = U.rand(-this.range, this.range);
      pos[i * 3 + 1] = U.rand(0, 60);
      pos[i * 3 + 2] = U.rand(-this.range, this.range);
      this.vel[i * 3] = U.rand(-0.6, 0.6);
      this.vel[i * 3 + 1] = -U.rand(1.2, 3.4);
      this.vel[i * 3 + 2] = U.rand(-0.6, 0.6);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.30, map: Tex.softCircle(), transparent: true, opacity: 0.86,
      depthWrite: false, sizeAttenuation: true, color: 0xeaf8ff, fog: false
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.geo = geo; this.mat = mat;
    this.wind = new THREE.Vector2(0.6, 0.2);
    this.intensity = 1;
    this.blizzardTarget = 0; this.blizzard = 0;
  }
  setBlizzard(v) { this.blizzardTarget = v; }
  update(dt, camPos, t, alt) {
    this.blizzard += (this.blizzardTarget - this.blizzard) * Math.min(1, dt * 1.6);
    const b = this.blizzard;
    const p = this.geo.attributes.position.array;
    const R = this.range;
    const windX = Math.sin(t * 0.13) * 1.6 + this.wind.x * (1 + b * 7);
    const windZ = Math.cos(t * 0.11) * 1.2 + this.wind.y * (1 + b * 7);
    const fall = 1 + b * 2.4;
    const visibility = this.intensity;
    const n = Math.floor(this.count * U.clamp(visibility, 0.15, 1));
    for (let i = 0; i < this.count; i++) {
      const i3 = i * 3;
      if (i > n) { p[i3 + 1] = -999; continue; }
      p[i3] += (this.vel[i3] * 1.4 + windX) * dt * fall;
      p[i3 + 1] += this.vel[i3 + 1] * dt * fall;
      p[i3 + 2] += (this.vel[i3 + 2] * 1.4 + windZ) * dt * fall;
      // wrap around camera
      if (p[i3] - camPos.x > R) p[i3] -= R * 2;
      else if (p[i3] - camPos.x < -R) p[i3] += R * 2;
      if (p[i3 + 2] - camPos.z > R) p[i3 + 2] -= R * 2;
      else if (p[i3 + 2] - camPos.z < -R) p[i3 + 2] += R * 2;
      if (p[i3 + 1] < camPos.y - 14) {
        p[i3 + 1] = camPos.y + 42 + Math.random() * 16;
        p[i3] = camPos.x + U.rand(-R, R);
        p[i3 + 2] = camPos.z + U.rand(-R, R);
      }
      if (p[i3 + 1] > camPos.y + 62) p[i3 + 1] = camPos.y - 10;
    }
    this.geo.attributes.position.needsUpdate = true;
    this.mat.size = 0.26 + b * 0.16 + alt * 0.0004;
    this.mat.opacity = 0.72 + b * 0.2;
  }
}

/* ---------- breath condensation ---------- */
class Breath {
  constructor(scene) {
    this.scene = scene;
    this.pool = [];
    this.timer = 0;
    this.group = new THREE.Group();
    scene.add(this.group);
    for (let i = 0; i < 26; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: Tex.blob(), transparent: true, opacity: 0, depthWrite: false,
        color: 0xdff2ff, blending: THREE.NormalBlending
      }));
      s.visible = false;
      this.group.add(s);
      this.pool.push({ s, life: 0, max: 1, vel: new THREE.Vector3() });
    }
    this.idx = 0;
  }
  emit(pos, dir, strength = 1) {
    const p = this.pool[this.idx = (this.idx + 1) % this.pool.length];
    p.s.visible = true;
    p.s.position.copy(pos);
    p.s.scale.setScalar(0.11);
    p.life = 0; p.max = U.rand(1.0, 1.7);
    p.vel.set(dir.x * 1.4 + U.rand(-0.3, 0.3), U.rand(0.5, 1.1), dir.z * 1.4 + U.rand(-0.3, 0.3));
    p.s.material.opacity = 0.34 * strength;
  }
  update(dt) {
    for (const p of this.pool) {
      if (!p.s.visible) continue;
      p.life += dt;
      const k = p.life / p.max;
      if (k >= 1) { p.s.visible = false; continue; }
      p.s.position.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(1 - dt * 1.8);
      p.s.scale.setScalar(0.11 + k * 0.5);
      p.s.material.opacity = 0.34 * (1 - k) * (1 - k);
    }
  }
}

/* ---------- footprints & paw prints ---------- */
class Footprints {
  constructor(scene, max = 320) {
    this.max = max;
    const geo = new THREE.PlaneGeometry(0.42, 0.62);
    geo.rotateX(-Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      map: Tex.footprint(), transparent: true, opacity: 0.62,
      depthWrite: false, color: 0xffffff,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2
    });
    this.mesh = new THREE.InstancedMesh(geo, mat, max);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion();
    this._v = new THREE.Vector3(); this._s = new THREE.Vector3();
    this._col = new THREE.Color();
    const c = new THREE.Color(0x1d3a4c);
    for (let i = 0; i < max; i++) {
      this.mesh.setColorAt(i, c);
      this._hide(i);
    }
    scene.add(this.mesh);
    this.data = new Array(max).fill(null).map(() => ({ life: 0, max: 1 }));
    this.idx = 0; this.acc = 0;
  }
  _hide(i) {
    this._m.makeScale(0, 0, 0);
    this.mesh.setMatrixAt(i, this._m);
    this.mesh.instanceMatrix.needsUpdate = true;
  }
  add(x, y, z, angle, big = false) {
    const i = this.idx = (this.idx + 1) % this.max;
    const scale = big ? U.rand(1.7, 2.1) : U.rand(0.85, 1.12);
    this._q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), angle);
    this._v.set(x, y + 0.035, z);
    this._s.set(scale, 1, scale);
    this._m.compose(this._v, this._q, this._s);
    this.mesh.setMatrixAt(i, this._m);
    this.mesh.instanceMatrix.needsUpdate = true;
    this.data[i].life = 0;
    this.data[i].max = big ? 40 : 32;
    this.mesh.setColorAt(i, this._col.setHex(big ? 0x21404f : 0x2a4a5c));
    this.mesh.instanceColor.needsUpdate = true;
  }
  update(dt) {
    let dirty = false;
    for (let i = 0; i < this.max; i++) {
      const d = this.data[i];
      if (!d || d.life >= d.max) continue;
      d.life += dt; dirty = true;
      const k = d.life / d.max;
      if (k >= 1) this._hide(i);
      else if (k > 0.55) {
        // fade by shrinking toward snow colour
        const c = this._col.setRGB(0.09 + k * 0.55, 0.18 + k * 0.45, 0.24 + k * 0.42);
        this.mesh.setColorAt(i, c);
        this.mesh.instanceColor.needsUpdate = true;
      }
    }
    if (dirty) this.mesh.instanceMatrix.needsUpdate = true;
  }
}

/* ---------- embers / spark particles (additive points) ---------- */
class Embers {
  constructor(scene, max = 260) {
    this.max = max;
    this.pos = new Float32Array(max * 3);
    this.col = new Float32Array(max * 3);
    this.vel = new Float32Array(max * 3);
    this.life = new Float32Array(max);
    this.maxLife = new Float32Array(max);
    for (let i = 0; i < max; i++) this.pos[i * 3 + 1] = -9999;
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(this.col, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.17, map: Tex.softCircle(), vertexColors: true, transparent: true,
      depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.geo = geo; this.idx = 0;
  }
  emit(x, y, z, n = 1, spread = 0.25) {
    for (let k = 0; k < n; k++) {
      const i = this.idx = (this.idx + 1) % this.max;
      this.pos[i * 3] = x + U.rand(-spread, spread);
      this.pos[i * 3 + 1] = y + U.rand(-0.1, 0.4);
      this.pos[i * 3 + 2] = z + U.rand(-spread, spread);
      this.vel[i * 3] = U.rand(-0.35, 0.35);
      this.vel[i * 3 + 1] = U.rand(0.7, 2.1);
      this.vel[i * 3 + 2] = U.rand(-0.35, 0.35);
      this.life[i] = 0; this.maxLife[i] = U.rand(0.7, 1.8);
    }
  }
  burst(x, y, z, n, color, speed = 3) {
    for (let k = 0; k < n; k++) {
      const i = this.idx = (this.idx + 1) % this.max;
      this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
      const a = Math.random() * U.TAU, e = Math.random() * Math.PI * 0.5;
      this.vel[i * 3] = Math.cos(a) * Math.cos(e) * speed * Math.random();
      this.vel[i * 3 + 1] = Math.sin(e) * speed * Math.random() + 1;
      this.vel[i * 3 + 2] = Math.sin(a) * Math.cos(e) * speed * Math.random();
      this.life[i] = 0; this.maxLife[i] = U.rand(0.4, 1.0);
      this.burstColor = color;
    }
  }
  update(dt) {
    const p = this.pos, v = this.vel, c = this.col;
    const bc = this.burstColor;
    for (let i = 0; i < this.max; i++) {
      if (this.life[i] <= 0) continue;
      this.life[i] += dt;
      const k = this.life[i] / this.maxLife[i];
      if (k >= 1) { this.life[i] = 0; p[i * 3 + 1] = -9999; }
      else {
        p[i * 3] += v[i * 3] * dt; p[i * 3 + 1] += v[i * 3 + 1] * dt; p[i * 3 + 2] += v[i * 3 + 2] * dt;
        v[i * 3 + 1] -= dt * 1.4;
        const fade = (1 - k) * (1 - k);
        c[i * 3] = (bc ? bc[0] : 1.0) * fade;
        c[i * 3 + 1] = (bc ? bc[1] : 0.55) * fade;
        c[i * 3 + 2] = (bc ? bc[2] : 0.16) * fade;
      }
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.color.needsUpdate = true;
  }
}

/* ---------- verlet ragdoll ---------- */
const RAGDOLL_LINKS = [
  [0, 1], [1, 2], [2, 3], [1, 4], [4, 5], [1, 6], [6, 7], [2, 8], [8, 9], [2, 10], [10, 11], [3, 4], [3, 6]
];
class Ragdoll {
  constructor(world, points, color, intensity = 1, scale = 1) {
    this.world = world;
    this.points = points.map(p => ({
      p: p.clone(), prev: p.clone().add(new THREE.Vector3(U.rand(-1, 1), U.rand(-1, 1), U.rand(-1, 1)).multiplyScalar(0.1 * intensity)),
      r: 0.09, pinned: false
    }));
    this.radii = [0.16, 0.13, 0.15, 0.24, 0.06, 0.07, 0.06, 0.07, 0.06, 0.08, 0.06, 0.08].map(r => r * scale);
    this.points.forEach((p, i) => p.r = this.radii[i] || 0.08);
    this.constraints = [];
    for (const [a, b] of RAGDOLL_LINKS) {
      this.constraints.push({ a, b, len: this.points[a].p.distanceTo(this.points[b].p) });
    }
    this.group = new THREE.Group();
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.85, metalness: 0.0 });
    this.mat = mat;
    this.spheres = this.points.map(p => {
      const m = new THREE.Mesh(new THREE.SphereGeometry(p.r, 6, 5), mat);
      this.group.add(m); return m;
    });
    const geo = new THREE.CylinderGeometry(1, 1, 1, 5);
    this.bones = this.constraints.map(() => {
      const m = new THREE.Mesh(geo, mat);
      this.group.add(m); return m;
    });
    this.world.scene.add(this.group);
    this.life = 0;
    this.tmp = new THREE.Vector3(); this.tmp2 = new THREE.Vector3(); this.q = new THREE.Quaternion();
    this.up = new THREE.Vector3(0, 1, 0);
    this.age = 0;
  }
  update(dt) {
    this.age += dt;
    const g = -20 * dt * dt;
    for (const p of this.points) {
      const vx = (p.p.x - p.prev.x) * 0.985;
      const vy = (p.p.y - p.prev.y) * 0.985;
      const vz = (p.p.z - p.prev.z) * 0.985;
      p.prev.copy(p.p);
      p.p.x += vx; p.p.y += vy + g; p.p.z += vz;
    }
    for (let it = 0; it < 3; it++) {
      for (const c of this.constraints) {
        const A = this.points[c.a], B = this.points[c.b];
        this.tmp.subVectors(B.p, A.p);
        const d = this.tmp.length() || 0.0001;
        const diff = (d - c.len) / d * 0.5;
        this.tmp.multiplyScalar(diff);
        if (!A.pinned) A.p.add(this.tmp);
        if (!B.pinned) B.p.sub(this.tmp);
      }
      // ground
      for (const p of this.points) {
        const gy = this.world.heightAt(p.p.x, p.p.z) + p.r * 0.7;
        if (p.p.y < gy) {
          p.p.y = gy;
          p.prev.x = U.lerp(p.prev.x, p.p.x, 0.55);
          p.prev.z = U.lerp(p.prev.z, p.p.z, 0.55);
        }
      }
    }
    for (let i = 0; i < this.points.length; i++) {
      const p = this.points[i];
      this.spheres[i].position.copy(p.p);
      this.spheres[i].scale.setScalar(U.clamp(1 - Math.max(0, this.age - 9) * 0.08, 0.001, 1));
    }
    for (let i = 0; i < this.constraints.length; i++) {
      const c = this.constraints[i];
      const A = this.points[c.a].p, B = this.points[c.b].p;
      const b = this.bones[i];
      b.position.copy(A).add(B).multiplyScalar(0.5);
      this.tmp.subVectors(B, A);
      const len = this.tmp.length() || 0.001;
      this.q.setFromUnitVectors(this.up, this.tmp.normalize());
      b.quaternion.copy(this.q);
      b.scale.set(0.75, len, 0.75);
      b.visible = this.age < 11;
    }
    this.group.visible = this.age < 12;
    return this.age < 12;
  }
  dispose() {
    this.world.scene.remove(this.group);
    this.group.traverse(o => { if (o.geometry) o.geometry.dispose(); });
    this.mat.dispose();
  }
}

/* ---------- impact ring / snow puff ---------- */
class Puff {
  constructor(scene, max = 40) {
    this.scene = scene;
    this.pool = [];
    for (let i = 0; i < max; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({
        map: Tex.blob(), transparent: true, opacity: 0, depthWrite: false, color: 0xffffff
      }));
      s.visible = false; scene.add(s);
      this.pool.push({ s, life: 0, max: 1, vel: new THREE.Vector3() });
    }
    this.i = 0;
  }
  add(x, y, z, n = 5, scale = 1) {
    for (let k = 0; k < n; k++) {
      const p = this.pool[this.i = (this.i + 1) % this.pool.length];
      p.s.visible = true;
      p.s.position.set(x + U.rand(-.25, .25), y + U.rand(0, .3), z + U.rand(-.25, .25));
      p.s.scale.setScalar(0.25 * scale);
      p.life = 0; p.max = U.rand(0.4, 0.9);
      p.vel.set(U.rand(-1.2, 1.2), U.rand(0.2, 1.4), U.rand(-1.2, 1.2));
      p.s.material.opacity = 0.5;
    }
  }
  update(dt) {
    for (const p of this.pool) {
      if (!p.s.visible) continue;
      p.life += dt;
      const k = p.life / p.max;
      if (k >= 1) { p.s.visible = false; continue; }
      p.s.position.addScaledVector(p.vel, dt);
      p.vel.multiplyScalar(1 - dt * 2.5);
      p.s.scale.setScalar(0.25 + k * 1.1);
      p.s.material.opacity = 0.5 * (1 - k);
    }
  }
}

/* ============================================================
   FX manager
   ============================================================ */
class FX {
  constructor(scene, world) {
    this.scene = scene;
    this.world = world;
    this.snow = new Snowfall(scene, 9000);
    this.breath = new Breath(scene);
    this.footprints = new Footprints(scene, 340);
    this.embers = new Embers(scene, 300);
    this.puffs = new Puff(scene, 60);
    world._embers = this.embers;
    this.rags = [];
    this.balls = [];
    this.tracers = [];
    this.flashes = [];
    this.ballGeo = new THREE.SphereGeometry(0.12, 7, 5);
    this.ballMat = new THREE.MeshStandardMaterial({ color: 0xf2f8ff, roughness: 0.9 });
    this.tracerMat = new THREE.LineBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0.9 });
  }
  footprint(x, y, z, angle, big) { this.footprints.add(x, y, z, angle, big); }
  breathe(pos, dir, strength) { this.breath.emit(pos, dir, strength); }
  spawnRagdoll(points, color, scale = 1, intensity = 1) {
    const r = new Ragdoll(this.world, points, color, intensity, scale);
    this.rags.push(r);
    if (this.rags.length > 6) this.rags.shift().dispose();
  }
  snowball(from, to) {
    const m = new THREE.Mesh(this.ballGeo, this.ballMat);
    m.position.copy(from);
    this.scene.add(m);
    const dir = to.clone().sub(from).normalize();
    this.balls.push({ m, v: dir.multiplyScalar(22).add(new THREE.Vector3(0, 3, 0)), life: 2 });
  }
  tracer(from, to) {
    const geo = new THREE.BufferGeometry().setFromPoints([from, to]);
    const line = new THREE.Line(geo, this.tracerMat.clone());
    this.scene.add(line);
    this.tracers.push({ line, life: 0.18 });
    this.hitBurst(to, 0.5);
  }
  hitBurst(pos, scale = 1) {
    this.puffs.add(pos.x, pos.y, pos.z, 6, scale);
    this.embers.burst(pos.x, pos.y, pos.z, 8, 0xffd7a0, 4);
  }
  impact(pos) {
    this.puffs.add(pos.x, pos.y + 0.2, pos.z, 14, 2.2);
    this.footprints.add(pos.x, this.world.heightAt(pos.x, pos.z) + 0.02, pos.z, 0, true);
  }
  update(dt, camPos, alt) {
    this.snow.update(dt, camPos, performance.now() / 1000, alt);
    this.breath.update(dt);
    this.footprints.update(dt);
    this.embers.update(dt);
    this.puffs.update(dt);
    for (let i = this.rags.length - 1; i >= 0; i--) {
      const r = this.rags[i];
      r.update(dt);
      if (r.age > 26) { r.dispose(); this.rags.splice(i, 1); }
    }
    for (let i = this.balls.length - 1; i >= 0; i--) {
      const b = this.balls[i];
      b.life -= dt;
      b.v.y -= 16 * dt;
      b.m.position.addScaledVector(b.v, dt);
      const gy = this.world.heightAt(b.m.position.x, b.m.position.z);
      if (b.m.position.y < gy || b.life <= 0) {
        this.puffs.add(b.m.position.x, Math.max(gy, b.m.position.y), b.m.position.z, 4, 0.8);
        this.scene.remove(b.m);
        this.balls.splice(i, 1);
      }
    }
    for (let i = this.tracers.length - 1; i >= 0; i--) {
      const t = this.tracers[i];
      t.life -= dt;
      t.line.material.opacity = Math.max(0, t.life / 0.18) * 0.9;
      if (t.life <= 0) {
        this.scene.remove(t.line);
        t.line.geometry.dispose();
        this.tracers.splice(i, 1);
      }
    }
  }
}
