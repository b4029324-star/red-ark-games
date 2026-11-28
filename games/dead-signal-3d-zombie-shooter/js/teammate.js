/* DEAD SIGNAL — ROOK, the survivor who follows you */
(function () {
  const DS = (window.DS = window.DS || {});
  const V3 = THREE.Vector3;
  const rand = (a, b) => a + Math.random() * (b - a);

  const M = {
    jacket: new THREE.MeshStandardMaterial({ color: 0x4a5240, roughness: 0.92, metalness: 0.05 }),
    pants: new THREE.MeshStandardMaterial({ color: 0x6b6047, roughness: 0.95, metalness: 0.02 }),
    vest: new THREE.MeshStandardMaterial({ color: 0x24282a, roughness: 0.6, metalness: 0.25 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xb08a6e, roughness: 0.75 }),
    helmet: new THREE.MeshStandardMaterial({ color: 0x2f3630, roughness: 0.55, metalness: 0.35 }),
    boot: new THREE.MeshStandardMaterial({ color: 0x191a1c, roughness: 0.8 }),
    scarf: new THREE.MeshStandardMaterial({ color: 0x8a2f26, roughness: 0.95 }),
    gun: new THREE.MeshStandardMaterial({ color: 0x1c1e20, roughness: 0.42, metalness: 0.75 }),
    strap: new THREE.MeshStandardMaterial({ color: 0x3a3327, roughness: 0.95 }),
    pack: new THREE.MeshStandardMaterial({ color: 0x3c4234, roughness: 0.95 }),
    eye: new THREE.MeshBasicMaterial({ color: 0x120e0c })
  };
  const G = {
    chest: new THREE.BoxGeometry(0.40, 0.42, 0.23),
    vest: new THREE.BoxGeometry(0.42, 0.34, 0.27),
    abdomen: new THREE.BoxGeometry(0.33, 0.22, 0.20),
    hips: new THREE.BoxGeometry(0.35, 0.18, 0.22),
    shoulder: new THREE.SphereGeometry(0.10, 8, 6),
    upperArm: new THREE.CylinderGeometry(0.058, 0.050, 0.28, 7),
    foreArm: new THREE.CylinderGeometry(0.048, 0.040, 0.26, 7),
    hand: new THREE.BoxGeometry(0.08, 0.11, 0.06),
    thigh: new THREE.CylinderGeometry(0.082, 0.064, 0.40, 7),
    shin: new THREE.CylinderGeometry(0.060, 0.044, 0.40, 7),
    boot: new THREE.BoxGeometry(0.12, 0.12, 0.28),
    neck: new THREE.CylinderGeometry(0.045, 0.052, 0.08, 7),
    skull: new THREE.SphereGeometry(0.105, 12, 10),
    helmet: new THREE.SphereGeometry(0.132, 12, 9, 0, Math.PI * 2, 0, Math.PI * 0.62),
    jaw: new THREE.BoxGeometry(0.12, 0.09, 0.12),
    eye: new THREE.SphereGeometry(0.014, 6, 5),
    pack: new THREE.BoxGeometry(0.30, 0.34, 0.16),
    rifle: new THREE.BoxGeometry(0.055, 0.075, 0.72),
    mag: new THREE.BoxGeometry(0.04, 0.16, 0.07),
    stock: new THREE.BoxGeometry(0.05, 0.09, 0.20),
    rail: new THREE.BoxGeometry(0.03, 0.02, 0.30),
    scarf: new THREE.BoxGeometry(0.20, 0.10, 0.16)
  };

  function flashTexture() {
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const x = c.getContext('2d');
    const gr = x.createRadialGradient(32, 32, 1, 32, 32, 31);
    gr.addColorStop(0, 'rgba(255,255,235,1)');
    gr.addColorStop(0.35, 'rgba(255,196,90,.85)');
    gr.addColorStop(1, 'rgba(255,120,20,0)');
    x.fillStyle = gr;
    x.fillRect(0, 0, 64, 64);
    const t = new THREE.CanvasTexture(c);
    t.needsUpdate = true;
    return t;
  }
  const FLASH_TEX = flashTexture();

  class Teammate {
    constructor(game, pos) {
      this.game = game;
      this.name = 'ROOK';
      this.maxHealth = 150;
      this.health = this.maxHealth;
      this.maxInfection = 100;
      this.infection = 0;
      this.alive = true;
      this.turned = false;
      this.dead = false;
      this.radius = 0.40;
      this.pos = (pos || new V3(1.6, 0, 32)).clone();
      this.pos.y = 0;
      this.vel = new V3();
      this.yaw = Math.PI;
      this.state = 'follow';
      this.speed = 4.8;
      this.burst = 0;
      this.fireCd = 0;
      this.reloadT = 0;
      this.ammo = 30;
      this.phase = 0;
      this.bob = 0;
      this.deathT = 0;
      this.hitFlash = 0;
      this.attackCd = 0;
      this.groanT = rand(2, 5);
      this.build();
      this.sync();
    }

    build() {
      const g = (this.group = new THREE.Group());
      g.rotation.order = 'YXZ';
      const P = (this.parts = {});
      const add = (geo, mat, x, y, z, rx, ry, rz) => {
        const m = new THREE.Mesh(geo, mat);
        m.position.set(x, y, z);
        if (rx) m.rotation.x = rx;
        if (ry) m.rotation.y = ry;
        if (rz) m.rotation.z = rz;
        m.castShadow = true;
        g.add(m);
        return m;
      };

      add(G.hips, M.pants, 0, 0.94, 0);
      add(G.abdomen, M.jacket, 0, 1.12, 0);
      P.chest = add(G.chest, M.jacket, 0, 1.36, 0);
      P.vest = add(G.vest, M.vest, 0, 1.35, 0.02);
      add(new THREE.BoxGeometry(0.30, 0.10, 0.02), M.strap, 0, 1.27, 0.155);
      P.pack = add(G.pack, M.pack, 0, 1.32, -0.20);
      add(new THREE.BoxGeometry(0.07, 0.10, 0.16), M.strap, -0.19, 1.32, -0.04);
      add(new THREE.BoxGeometry(0.07, 0.10, 0.16), M.strap, 0.19, 1.32, -0.04);

      add(G.neck, M.skin, 0, 1.60, 0);
      P.head = add(G.skull, M.skin, 0, 1.71, 0);
      P.jaw = add(G.jaw, M.skin, 0, 1.645, 0.02);
      add(G.helmet, M.helmet, 0, 1.745, -0.005);
      add(new THREE.BoxGeometry(0.22, 0.035, 0.02), M.helmet, 0, 1.665, 0.108);
      add(G.eye, M.eye, -0.045, 1.705, 0.098);
      add(G.eye, M.eye, 0.045, 1.705, 0.098);
      add(G.scarf, M.scarf, 0, 1.585, 0.03);

      this.arms = [];
      this.elbows = [];
      for (const side of [-1, 1]) {
        const sx = side * 0.255;
        const sh = add(G.shoulder, M.jacket, sx, 1.50, 0);
        sh.scale.set(1.05, 1.0, 1.05);
        const arm = new THREE.Group();
        arm.position.set(sx, 1.48, 0);
        const upper = new THREE.Mesh(G.upperArm, M.jacket);
        upper.position.y = -0.14;
        upper.castShadow = true;
        arm.add(upper);
        const elbow = new THREE.Group();
        elbow.position.y = -0.28;
        const fore = new THREE.Mesh(G.foreArm, M.jacket);
        fore.position.y = -0.12;
        fore.castShadow = true;
        elbow.add(fore);
        const hand = new THREE.Mesh(G.hand, M.skin);
        hand.position.y = -0.27;
        hand.castShadow = true;
        elbow.add(hand);
        arm.add(elbow);
        g.add(arm);
        this.arms.push(arm);
        this.elbows.push(elbow);
      }

      this.legs = [];
      this.knees = [];
      for (const side of [-1, 1]) {
        const hip = new THREE.Group();
        hip.position.set(side * 0.105, 0.94, 0);
        const thigh = new THREE.Mesh(G.thigh, M.pants);
        thigh.position.y = -0.20;
        thigh.castShadow = true;
        hip.add(thigh);
        const knee = new THREE.Group();
        knee.position.y = -0.40;
        const shin = new THREE.Mesh(G.shin, M.pants);
        shin.position.y = -0.20;
        shin.castShadow = true;
        knee.add(shin);
        const boot = new THREE.Mesh(G.boot, M.boot);
        boot.position.set(0, -0.42, 0.04);
        boot.castShadow = true;
        knee.add(boot);
        hip.add(knee);
        g.add(hip);
        this.legs.push(hip);
        this.knees.push(knee);
      }

      const rifle = (this.rifle = new THREE.Group());
      rifle.position.set(0.06, 1.30, 0.30);
      rifle.rotation.set(0.06, 0.16, 0);
      const body = new THREE.Mesh(G.rifle, M.gun);
      body.position.z = -0.16;
      body.castShadow = true;
      rifle.add(body);
      const mag = new THREE.Mesh(G.mag, M.gun);
      mag.position.set(0, -0.10, -0.02);
      mag.rotation.x = 0.18;
      rifle.add(mag);
      const stock = new THREE.Mesh(G.stock, M.gun);
      stock.position.set(0, 0.005, 0.26);
      rifle.add(stock);
      const rail = new THREE.Mesh(G.rail, M.gun);
      rail.position.set(0, 0.052, -0.08);
      rifle.add(rail);
      const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.10, 8), M.gun);
      muzzle.rotation.x = Math.PI / 2;
      muzzle.position.set(0, 0.005, -0.56);
      rifle.add(muzzle);
      this.muzzleLocal = new V3(0, 0.005, -0.62);
      g.add(rifle);

      const flash = new THREE.Sprite(new THREE.SpriteMaterial({
        map: FLASH_TEX, color: 0xffd27a, transparent: true, opacity: 0,
        depthWrite: false, blending: THREE.AdditiveBlending, depthTest: false
      }));
      flash.scale.set(0.5, 0.5, 1);
      flash.position.copy(this.muzzleLocal);
      rifle.add(flash);
      this.flash = flash;

      this.eyeMat = new THREE.MeshBasicMaterial({ color: 0x9dff6a });
      this.eyeGlow = new THREE.Mesh(G.eye, this.eyeMat);
      this.eyeGlow.position.set(0, 1.705, 0.10);
      this.eyeGlow.scale.set(2.2, 2.2, 2.2);
      this.eyeGlow.visible = false;
      g.add(this.eyeGlow);

      g.position.copy(this.pos);
      g.rotation.y = this.yaw;
      this.game.scene.add(g);
    }

    sync() {
      this.group.position.copy(this.pos);
      this.group.rotation.y = this.yaw;
    }

    get eyePos() { return new V3(this.pos.x, this.pos.y + 1.62, this.pos.z); }

    muzzleWorld(out) {
      const p = out || new V3();
      p.copy(this.muzzleLocal);
      this.rifle.localToWorld(p);
      return p;
    }

    damage(amount, source) {
      if (this.dead || !this.alive) return;
      this.health -= amount;
      this.hitFlash = 0.18;
      if (this.health <= 0) { this.health = 0; this.die(); }
    }

    bite(z) {
      if (this.dead || this.turned) return;
      const add = z && z.type === 'brute' ? rand(16, 26) : rand(9, 16);
      this.infection = Math.min(this.maxInfection, this.infection + add);
      if (this.game.ui) this.game.ui.toast('ROOK IS BITTEN', 1200);
      if (this.infection >= this.maxInfection) this.turn();
    }

    turn() {
      if (this.turned || this.dead) return;
      this.turned = true;
      this.state = 'turned';
      this.health = 240;
      this.maxHealth = 240;
      this.speed = 3.7;
      this.eyeGlow.visible = true;
      this.rifle.visible = false;
      if (this.game.ui) {
        this.game.ui.toast('ROOK TURNED', 2600);
        this.game.ui.killfeed('ROOK HAS TURNED', 'turn');
      }
      if (DS.audio) DS.audio.growl(3);
    }

    die() {
      if (this.dead) return;
      this.dead = true;
      this.alive = false;
      this.deathT = 0;
      if (this.game.ui) {
        this.game.ui.toast('ROOK IS DOWN', 2200);
        this.game.ui.killfeed('ROOK DOWN', 'turn');
      }
      if (DS.audio) DS.audio.zombieDie(3);
      if (this.game.effects) {
        this.game.effects.bloodBurst(new V3(this.pos.x, 1.2, this.pos.z), new V3(0, 0, 1), 1.2);
      }
    }

    hitSpheres(out) {
      const p = this.pos;
      out = out || [];
      out.length = 0;
      out.push({ part: 'head', x: p.x, y: p.y + 1.70, z: p.z, r: 0.20 });
      out.push({ part: 'body', x: p.x, y: p.y + 1.32, z: p.z, r: 0.30 });
      out.push({ part: 'legs', x: p.x, y: p.y + 0.55, z: p.z, r: 0.27 });
      return out;
    }

    raycast(origin, dir, maxDist) {
      if (!this.turned || this.dead) return null;
      const spheres = this.hitSpheres();
      const oc = new V3();
      let best = null, bestT = maxDist || 200;
      for (const s of spheres) {
        oc.set(s.x - origin.x, s.y - origin.y, s.z - origin.z);
        const tca = oc.dot(dir);
        if (tca < 0) continue;
        const d2 = oc.lengthSq() - tca * tca;
        const r2 = s.r * s.r;
        if (d2 > r2) continue;
        const t = tca - Math.sqrt(r2 - d2);
        if (t > 0 && t < bestT) { bestT = t; best = { part: s.part }; }
      }
      if (!best) return null;
      best.dist = bestT;
      best.point = new V3().copy(origin).addScaledVector(dir, bestT);
      best.zombie = this;
      return best;
    }

    takeDamage(dmg, part) {
      if (!this.turned || this.dead) return;
      const mult = part === 'head' ? 2.4 : part === 'legs' ? 0.7 : 1;
      this.health -= dmg * mult;
      if (this.health <= 0) this.die();
    }

    _nearestZombie(maxDist) {
      const list = this.game.zombies.zombies;
      let best = null, bd = maxDist;
      for (const z of list) {
        if (z.dead || z.removed) continue;
        const d = Math.hypot(z.pos.x - this.pos.x, z.pos.z - this.pos.z);
        if (d < bd) { bd = d; best = z; }
      }
      return best;
    }

    _losClear(z) {
      const from = this.eyePos;
      const to = new V3(z.pos.x, z.pos.y + 1.2, z.pos.z);
      const dir = to.clone().sub(from);
      const dist = dir.length();
      if (dist < 0.1) return true;
      dir.divideScalar(dist);
      const hit = this.game.world.raycast(from, dir, dist - 0.4);
      return !hit;
    }

    _shoot(target) {
      const from = this.muzzleWorld(new V3());
      const to = new V3(target.pos.x, target.pos.y + 1.15 * target.scale, target.pos.z);
      const dir = to.clone().sub(from);
      const dist = dir.length();
      dir.divideScalar(dist || 1);
      dir.x += rand(-0.02, 0.02);
      dir.y += rand(-0.02, 0.02);
      dir.z += rand(-0.02, 0.02);
      dir.normalize();
      const hit = this.game.zombies.raycast(from, dir, dist + 2);
      const end = hit ? hit.point : to;
      if (hit) {
        hit.zombie.takeDamage(19, hit.part, hit.point, dir);
        this.game.effects.bloodBurst(hit.point, dir, 0.9);
      }
      this.game.effects.tracer(from, end);
      this.game.effects.flash(from);
      if (DS.audio) DS.audio.shoot('rifle');
      this.flash.material.opacity = 1;
      this.flash.scale.setScalar(rand(0.32, 0.55));
      this.ammo--;
      this.fireCd = 0.115;
      if (this.ammo <= 0) { this.reloadT = 2.1; this.ammo = 30; }
      this.burst--;
      if (this.burst <= 0) this.fireCd = rand(0.55, 1.15);
    }

    update(dt, player) {
      if (this.dead) {
        this.deathT += dt;
        const k = Math.min(1, this.deathT / 0.5);
        this.group.rotation.x = k * Math.PI * 0.48;
        return;
      }

      this.flash.material.opacity = Math.max(0, this.flash.material.opacity - dt * 12);
      if (this.reloadT > 0) this.reloadT -= dt;
      if (this.fireCd > 0) this.fireCd -= dt;
      if (this.attackCd > 0) this.attackCd -= dt;

      let moveX = 0, moveZ = 0, wantMove = false, face = this.yaw;
      let speed = this.speed;

      if (this.turned) {
        const dx = player.pos.x - this.pos.x, dz = player.pos.z - this.pos.z;
        const d = Math.hypot(dx, dz);
        face = Math.atan2(dx, dz);
        speed = this.speed;
        if (d > 1.6) {
          moveX = dx / d; moveZ = dz / d; wantMove = true;
        } else if (this.attackCd <= 0 && player.alive) {
          this.attackCd = 1.2;
          player.damage(14, this);
          if (typeof player.bite === 'function') player.bite(this);
          DS.audio.attack();
        }
        this.groanT -= dt;
        if (this.groanT <= 0) { this.groanT = rand(2.5, 6); DS.audio.growl(4); }
      } else {
        /* she will not chase the horde away from you: past 14 m she falls back in */
        const leash = Math.hypot(player.pos.x - this.pos.x, player.pos.z - this.pos.z);
        const target = leash > 14 ? null : this._nearestZombie(30);
        const dz = target ? Math.hypot(target.pos.x - this.pos.x, target.pos.z - this.pos.z) : 999;
        const shootable = target && dz < 26 && this._losClear(target);

        if (shootable) {
          this.state = 'engage';
          face = Math.atan2(target.pos.x - this.pos.x, target.pos.z - this.pos.z);
          speed = 2.6;
          if (this.burst > 0 && this.fireCd <= 0 && this.reloadT <= 0) {
            this._shoot(target);
          } else if (this.burst <= 0 && this.fireCd <= 0 && this.reloadT <= 0) {
            this.burst = 3 + Math.floor(Math.random() * 3);
          }
          if (dz > 18) { moveX = Math.sin(face); moveZ = Math.cos(face); wantMove = true; }
        } else {
          this.state = 'follow';
          this.burst = 0;
          const behind = 2.4;
          const tx = player.pos.x + Math.sin(player.yaw) * behind + Math.cos(player.yaw) * 0.9;
          const tz = player.pos.z + Math.cos(player.yaw) * behind - Math.sin(player.yaw) * 0.9;
          const dx = tx - this.pos.x, dz2 = tz - this.pos.z;
          const d = Math.hypot(dx, dz2);
          if (leash > 42) {
            this.pos.set(tx, 0, tz);
            this.vel.set(0, 0, 0);
          } else if (d > 1.2) {
            moveX = dx / d; moveZ = dz2 / d; wantMove = true;
            face = Math.atan2(dx, dz2);
          } else {
            face = player.yaw;
          }
        }
      }

      const txv = moveX * speed, tzv = moveZ * speed;
      this.vel.x += (txv - this.vel.x) * Math.min(1, 10 * dt);
      this.vel.z += (tzv - this.vel.z) * Math.min(1, 10 * dt);
      if (!wantMove) {
        this.vel.x *= Math.pow(0.0008, dt);
        this.vel.z *= Math.pow(0.0008, dt);
      }
      this.pos.x += this.vel.x * dt;
      this.pos.z += this.vel.z * dt;
      this.game.world.resolveCollision(this.pos, this.radius);

      const pdx = this.pos.x - player.pos.x, pdz = this.pos.z - player.pos.z;
      const pd = Math.hypot(pdx, pdz);
      if (pd < 1.0 && pd > 0.001) {
        this.pos.x = player.pos.x + (pdx / pd) * 1.0;
        this.pos.z = player.pos.z + (pdz / pd) * 1.0;
      }

      let dy = face - this.yaw;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      this.yaw += dy * Math.min(1, dt * 9);

      const sp = Math.hypot(this.vel.x, this.vel.z);
      if (sp > 0.4) {
        this.phase += dt * (4.2 + sp * 0.7);
        const amp = Math.min(0.7, 0.22 + sp * 0.07);
        this.legs[0].rotation.x = Math.sin(this.phase) * amp;
        this.legs[1].rotation.x = -Math.sin(this.phase) * amp;
        this.knees[0].rotation.x = Math.max(0, -Math.sin(this.phase + 0.5)) * 0.7;
        this.knees[1].rotation.x = Math.max(0, Math.sin(this.phase + 0.5)) * 0.7;
        this.bob = Math.abs(Math.sin(this.phase)) * 0.03;
      } else {
        this.legs[0].rotation.x *= 0.9;
        this.legs[1].rotation.x *= 0.9;
        this.bob *= 0.9;
        this.phase += dt * 1.2;
      }
      this.group.position.set(this.pos.x, this.pos.y + this.bob, this.pos.z);
      this.group.rotation.y = this.yaw;
      this.group.rotation.x = this.turned ? 0.16 : 0;

      if (this.turned) {
        this.arms[0].rotation.x = -0.9 + Math.sin(this.phase) * 0.2;
        this.arms[1].rotation.x = -0.9 - Math.sin(this.phase) * 0.2;
        this.parts.head.rotation.z = Math.sin(this.phase * 0.5) * 0.12;
      } else {
        this.arms[0].rotation.x = -0.55;
        this.arms[1].rotation.x = -0.75;
        this.elbows[0].rotation.x = -0.65;
        this.elbows[1].rotation.x = -0.55;
        this.parts.head.rotation.y = Math.sin(this.phase * 0.35) * 0.12;
      }

      this.hitFlash = Math.max(0, (this.hitFlash || 0) - dt);
      this.sync();
      this.flash.position.copy(this.muzzleLocal);
    }
  }

  DS.Teammate = Teammate;
})();
