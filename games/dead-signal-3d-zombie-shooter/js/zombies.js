/* DEAD SIGNAL — zombies, AI, hit detection, ragdoll-ish death */
(function () {
  const DS = (window.DS = window.DS || {});
  const V3 = THREE.Vector3;
  const rand = (a, b) => a + Math.random() * (b - a);

  const TYPES = {
    walker: { hp: 105, speed: 1.6, dmg: 12, scale: 1.0, attackRange: 1.85, attackCd: 1.25, score: 100, mass: 1 },
    runner: { hp: 68, speed: 4.15, dmg: 8, scale: 0.92, attackRange: 1.7, attackCd: 0.85, score: 150, mass: 0.8 },
    brute: { hp: 400, speed: 1.28, dmg: 27, scale: 1.38, attackRange: 2.5, attackCd: 1.7, score: 350, mass: 2.2 },
    boss: { hp: 2300, speed: 1.75, dmg: 42, scale: 2.1, attackRange: 3.4, attackCd: 1.9, score: 2500, mass: 5 }
  };
  DS.ZOMBIE_TYPES = TYPES;

  // shared geometry (millimetres-accurate-ish humanoid proportions, ~1.75 m tall)
  const G = {
    chest: new THREE.BoxGeometry(0.44, 0.40, 0.25),
    abdomen: new THREE.BoxGeometry(0.35, 0.26, 0.21),
    hips: new THREE.BoxGeometry(0.37, 0.20, 0.23),
    shoulder: new THREE.SphereGeometry(0.10, 8, 6),
    upperArm: new THREE.CylinderGeometry(0.061, 0.053, 0.30, 7),
    foreArm: new THREE.CylinderGeometry(0.051, 0.041, 0.28, 7),
    hand: new THREE.BoxGeometry(0.085, 0.13, 0.05),
    thigh: new THREE.CylinderGeometry(0.086, 0.066, 0.42, 7),
    shin: new THREE.CylinderGeometry(0.062, 0.045, 0.40, 7),
    shoe: new THREE.BoxGeometry(0.11, 0.085, 0.26),
    neck: new THREE.CylinderGeometry(0.047, 0.055, 0.09, 7),
    skull: new THREE.BoxGeometry(0.185, 0.22, 0.21),
    cranium: new THREE.SphereGeometry(0.108, 9, 7),
    jaw: new THREE.BoxGeometry(0.145, 0.065, 0.15),
    brow: new THREE.BoxGeometry(0.18, 0.032, 0.028),
    eye: new THREE.SphereGeometry(0.020, 6, 5),
    hair: new THREE.SphereGeometry(0.112, 9, 6, 0, Math.PI * 2, 0, Math.PI * 0.55),
    blood: new THREE.PlaneGeometry(1, 1),
    tooth: new THREE.BoxGeometry(0.018, 0.02, 0.02),
    plate: new THREE.BoxGeometry(0.34, 0.22, 0.05),
    spike: new THREE.ConeGeometry(0.045, 0.24, 5),
    rib: new THREE.BoxGeometry(0.24, 0.022, 0.02)
  };
  const SKIN_COLORS = [0x8e9c74, 0x7f8d66, 0x97a27c, 0x71805e, 0x9ba084, 0x6d7a58];
  const SHIRT_COLORS = [0x39424a, 0x4b3a35, 0x3b4438, 0x2f353d, 0x554a3a, 0x40364a, 0x6a6152];
  const PANT_COLORS = [0x2e3440, 0x3a3a32, 0x252b33, 0x41392c, 0x36302c];
  const HAIR_COLORS = [0x211a15, 0x2c2118, 0x3a2d20, 0x171310];
  const BLOOD_COL = 0x4a0b08;

  const pickFrom = a => a[Math.floor(Math.random() * a.length)];

  function mk(geo, mat, x, y, z) {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x || 0, y || 0, z || 0);
    m.castShadow = true;
    return m;
  }

  class Zombie {
    constructor(manager, type, pos, opts) {
      opts = opts || {};
      this.mgr = manager;
      this.type = type;
      this.cfg = TYPES[type] || TYPES.walker;
      this.scale = this.cfg.scale;
      this.hpMax = this.cfg.hp * (opts.hpMult || 1);
      this.hp = this.hpMax;
      this.speed = this.cfg.speed * (opts.speedMult || 1) * (0.92 + Math.random() * 0.16);
      this.dmg = this.cfg.dmg * (opts.dmgMult || 1);
      this.dead = false;
      this.deathT = 0;
      this.removed = false;
      this.attackCd = rand(0.3, 1.2);
      this.windup = 0;
      this.hitFlash = 0;
      this.stun = 0;
      this.phase = Math.random() * Math.PI * 2;
      this.groanT = rand(1, 6);
      this.headless = false;
      this.lastHitDir = new V3(0, 0, 1);
      this.build(pos);
    }

    build(pos) {
      const s = this.scale;
      const grp = (this.group = new THREE.Group());
      grp.rotation.order = 'YXZ';
      const skinCol = pickFrom(SKIN_COLORS);
      const shirtCol = this.type === 'boss' ? 0x3a2622 : pickFrom(SHIRT_COLORS);
      const pantCol = pickFrom(PANT_COLORS);
      const hairCol = pickFrom(HAIR_COLORS);
      const mat = (c, rough) => new THREE.MeshStandardMaterial({
        color: c, roughness: rough === undefined ? 0.9 : rough, metalness: 0.04,
        emissive: 0x220000, emissiveIntensity: 0
      });
      this.mSkin = mat(skinCol, 0.82);
      this.mShirt = mat(shirtCol, 0.95);
      this.mPants = mat(pantCol, 0.95);
      this.mHair = mat(hairCol, 1);
      this.mShoe = mat(0x1b1c1f, 0.8);
      this.mBlood = new THREE.MeshBasicMaterial({ color: BLOOD_COL, transparent: true, opacity: 0.72, depthWrite: false });
      this.mBone = mat(0xd8d2bc, 0.7);
      this.mats = [this.mSkin, this.mShirt, this.mPants];

      const P = (this.parts = {});
      const g = grp;

      // ---- pelvis + torso ----
      const pelvis = mk(G.hips, this.mPants, 0, 0.94, 0);
      pelvis.scale.set(1, 1, 1);
      g.add(pelvis);
      const belt = mk(new THREE.BoxGeometry(0.39, 0.05, 0.25), this.mShoe, 0, 1.04, 0);
      g.add(belt);
      const abdomen = mk(G.abdomen, this.mShirt, 0, 1.10, 0);
      g.add(abdomen);
      const chest = mk(G.chest, this.mShirt, 0, 1.34, 0);
      chest.rotation.x = 0.06;
      g.add(chest);
      P.chest = chest;

      // torn hem / shirt tail hanging loose
      const hem = mk(new THREE.BoxGeometry(0.30, 0.13, 0.20), this.mShirt, 0, 1.0, -0.01);
      hem.rotation.x = 0.12;
      hem.scale.set(1, 1, 1);
      if (this.type !== 'runner') g.add(hem);

      // exposed ribs on boss / brute
      if (this.type === 'boss') {
        for (let i = 0; i < 4; i++) {
          const rib = mk(G.rib, this.mBone, 0, 1.20 + i * 0.075, 0.125);
          rib.rotation.z = (i % 2 ? 1 : -1) * 0.12;
          g.add(rib);
        }
      }

      // ---- neck + head ----
      const neck = mk(G.neck, this.mSkin, 0, 1.545, 0.005);
      neck.rotation.x = 0.16;
      g.add(neck);

      const headGrp = new THREE.Group();
      headGrp.position.set(0, 1.665, 0.02);
      headGrp.rotation.order = 'YXZ';
      const skull = mk(G.skull, this.mSkin, 0, 0, 0.005);
      headGrp.add(skull);
      const cranium = mk(G.cranium, this.mSkin, 0, 0.085, -0.01);
      cranium.scale.set(1, 0.9, 1.05);
      headGrp.add(cranium);
      const brow = mk(G.brow, this.mSkin, 0, 0.045, 0.10);
      headGrp.add(brow);
      const nose = mk(new THREE.BoxGeometry(0.03, 0.05, 0.035), this.mSkin, 0, 0.0, 0.115);
      headGrp.add(nose);
      for (const side of [-1, 1]) {
        const ear = mk(new THREE.BoxGeometry(0.02, 0.05, 0.035), this.mSkin, side * 0.098, 0.005, -0.01);
        headGrp.add(ear);
      }
      if (Math.random() < 0.75) {
        const hair = mk(G.hair, this.mHair, 0, 0.075, -0.012);
        hair.scale.set(1.02, 0.92, 1.02);
        headGrp.add(hair);
      }
      const eyeMat = new THREE.MeshBasicMaterial({ color: this.type === 'boss' ? 0xff2a12 : 0xd8b060 });
      this.mEye = eyeMat;
      for (const dx of [-0.055, 0.055]) {
        const e = new THREE.Mesh(G.eye, eyeMat);
        e.position.set(dx, 0.012, 0.10);
        e.scale.set(1, 0.75, 0.6);
        headGrp.add(e);
      }
      // hanging jaw on a pivot so it can chomp
      const jawPivot = new THREE.Group();
      jawPivot.position.set(0, -0.085, 0.02);
      const jaw = mk(G.jaw, this.mSkin, 0, -0.03, 0.045);
      jawPivot.add(jaw);
      for (let i = 0; i < 5; i++) {
        const t = new THREE.Mesh(G.tooth, this.mBone);
        t.position.set(-0.05 + i * 0.025, 0.008, 0.10);
        jawPivot.add(t);
      }
      jawPivot.rotation.x = 0.2;
      headGrp.add(jawPivot);
      P.jaw = jawPivot;
      g.add(headGrp);
      this.head = headGrp;

      // ---- arms ----
      this.arms = [];
      this.elbows = [];
      const missingArm = Math.random() < 0.07 && this.type === 'walker';
      for (const side of [-1, 1]) {
        const arm = new THREE.Group();
        arm.position.set(side * 0.245, 1.475, 0);
        const sh = mk(G.shoulder, this.mShirt, 0, 0, 0);
        sh.scale.set(1.05, 0.95, 1.05);
        arm.add(sh);
        if (missingArm && side === 1) {
          // stump: ragged sleeve only
          const stump = mk(new THREE.BoxGeometry(0.1, 0.08, 0.1), this.mBlood, 0, -0.12, 0);
          arm.add(stump);
          arm.rotation.x = -0.2;
          g.add(arm);
          this.arms.push(arm);
          this.elbows.push(null);
          continue;
        }
        const upper = mk(G.upperArm, this.mShirt, 0, -0.16, 0);
        // sleeve cuff
        const cuff = mk(new THREE.CylinderGeometry(0.058, 0.058, 0.04, 7), this.mShirt, 0, -0.295, 0);
        arm.add(upper); arm.add(cuff);
        const elbow = new THREE.Group();
        elbow.position.set(0, -0.31, 0);
        const fore = mk(G.foreArm, this.mSkin, 0, -0.145, 0);
        elbow.add(fore);
        const hand = mk(G.hand, this.mSkin, 0, -0.325, 0.005);
        hand.rotation.x = 0.2;
        elbow.add(hand);
        // splayed fingers
        for (let f = 0; f < 3; f++) {
          const fin = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.055, 0.018), this.mSkin);
          fin.position.set(-0.024 + f * 0.024, -0.40, 0.012);
          fin.rotation.x = 0.35;
          elbow.add(fin);
        }
        if (Math.random() < 0.35) elbow.rotation.x = -0.45;
        arm.add(elbow);
        arm.rotation.x = -1.25;
        arm.rotation.z = side * 0.08;
        g.add(arm);
        this.arms.push(arm);
        this.elbows.push(elbow);
      }

      // ---- legs ----
      this.legs = [];
      this.knees = [];
      for (const side of [-1, 1]) {
        const leg = new THREE.Group();
        leg.position.set(side * 0.105, 0.92, 0);
        const thigh = mk(G.thigh, this.mPants, 0, -0.21, 0);
        thigh.castShadow = true;
        leg.add(thigh);
        const knee = new THREE.Group();
        knee.position.set(0, -0.42, 0);
        const shin = mk(G.shin, this.mPants, 0, -0.20, 0);
        knee.add(shin);
        const shoe = mk(G.shoe, this.mShoe, 0, -0.415, 0.045);
        knee.add(shoe);
        leg.add(knee);
        g.add(leg);
        this.legs.push(leg);
        this.knees.push(knee);
      }

      // ---- type specific bodies ----
      if (this.type === 'boss') {
        for (let i = 0; i < 9; i++) {
          const sp = new THREE.Mesh(G.spike, this.mBone);
          const a = (i / 9) * Math.PI * 2;
          sp.position.set(Math.cos(a) * 0.24, 1.46 + Math.random() * 0.30, Math.sin(a) * 0.17 - 0.05);
          sp.rotation.set(rand(-0.5, 0.5), 0, rand(-0.7, 0.7));
          sp.castShadow = true;
          g.add(sp);
        }
        const glow = new THREE.PointLight(0xff2a12, 1.3, 5, 2);
        glow.position.set(0, 1.66, 0.16);
        g.add(glow);
      }
      if (this.type === 'brute') {
        const plate = mk(G.plate, new THREE.MeshStandardMaterial({ color: 0x2b2f2a, roughness: 0.55, metalness: 0.55 }), 0, 1.44, 0.10);
        g.add(plate);
        for (const side of [-1, 1]) {
          const pad = mk(G.shoulder, new THREE.MeshStandardMaterial({ color: 0x2b2f2a, roughness: 0.6, metalness: 0.4 }), side * 0.26, 1.50, 0);
          pad.scale.set(1.5, 1.2, 1.4);
          g.add(pad);
        }
      }

      // ---- gore ----
      this.addStains(g, 1 + Math.floor(Math.random() * 3));
      if (this.type === 'runner') this.group.rotation.x = 0;
      this.hunch = this.type === 'brute' ? 0.20 : (this.type === 'runner' ? 0.24 : 0.10 + Math.random() * 0.10);
      chest.rotation.x += this.hunch;

      grp.scale.set(s * rand(0.97, 1.03), s * rand(0.96, 1.05), s * rand(0.97, 1.03));
      grp.position.copy(pos);
      grp.rotation.y = Math.random() * Math.PI * 2;
      this.group = grp;
      this.pos = grp.position;
      this.baseY = grp.position.y;
      this.radius = 0.34 * s + 0.05;
    }

    addStains(g, count) {
      for (let i = 0; i < count; i++) {
        const w = rand(0.10, 0.24), h = rand(0.10, 0.22);
        const stain = new THREE.Mesh(G.blood, this.mBlood);
        stain.scale.set(w, h, 1);
        stain.position.set(rand(-0.13, 0.13), rand(1.16, 1.44), 0.131);
        stain.rotation.z = rand(-0.6, 0.6);
        g.add(stain);
      }
      // blood down the chest from the mouth
      if (Math.random() < 0.55) {
        const trail = new THREE.Mesh(G.blood, this.mBlood);
        trail.scale.set(rand(0.05, 0.10), rand(0.16, 0.3), 1);
        trail.position.set(rand(-0.04, 0.04), 1.47, 0.128);
        trail.material = this.mBlood;
        g.add(trail);
      }
    }

    hitSpheres(out) {
      const p = this.pos, s = this.scale;
      out = out || [];
      out.length = 0;
      out.push({ part: 'head', x: p.x, y: p.y + 1.66 * s, z: p.z, r: 0.17 * s });
      out.push({ part: 'body', x: p.x, y: p.y + 1.34 * s, z: p.z, r: 0.30 * s });
      out.push({ part: 'body', x: p.x, y: p.y + 1.10 * s, z: p.z, r: 0.26 * s });
      out.push({ part: 'legs', x: p.x, y: p.y + 0.58 * s, z: p.z, r: 0.27 * s });
      return out;
    }


    hitSpheres(out) {
      const p = this.pos, s = this.scale;
      out = out || [];
      out.length = 0;
      out.push({ part: 'head', x: p.x, y: p.y + 1.62 * s, z: p.z, r: 0.2 * s });
      out.push({ part: 'body', x: p.x, y: p.y + 1.16 * s, z: p.z, r: 0.34 * s });
      out.push({ part: 'body', x: p.x, y: p.y + 1.5 * s, z: p.z, r: 0.26 * s });
      out.push({ part: 'legs', x: p.x, y: p.y + 0.55 * s, z: p.z, r: 0.3 * s });
      return out;
    }

    takeDamage(dmg, part, point, dir) {
      if (this.dead) return;
      const cfg = this.cfg;
      let mult = 1;
      if (part === 'head') mult = 2.6;
      else if (part === 'legs') mult = 0.75;
      const total = dmg * mult;
      this.hp -= total;
      this.hitFlash = 0.08;
      this.stun = Math.max(this.stun, part === 'head' ? 0.22 : 0.06);
      if (dir) this.lastHitDir.copy(dir);

      if (this.hp <= 0) {
        if (part === 'head') {
          this.headless = true;
          if (this.head) this.head.visible = false;
        }
        this.die(part);
      }
    }

    die(part) {
      if (this.dead) return;
      this.dead = true;
      this.deathT = 0;
      this.deathSpin = rand(-0.5, 0.5);
      const d = this.mgr.game && this.mgr.game.player ? this.pos.distanceTo(this.mgr.game.player.pos) : 5;
      DS.audio.zombieDie(d);
      const head = part === 'head';
      const fx = this.mgr.effects || DS.effects;
      if (fx) {
        fx.bloodBurst(new V3(this.pos.x, this.pos.y + (head ? 1.6 : 1.1) * this.scale, this.pos.z), this.lastHitDir, 1.5);
        fx.bloodPool(this.pos, 0.8 + this.scale * 0.4);
      }
      if (this.mgr.onKill) this.mgr.onKill(this, { headshot: head, type: this.type });
    }

    /* ---- animation helpers ---- */
    idleAnim(dt) {
      const t = performance.now() * 0.001 + this.phase;
      this.parts.chest.rotation.z = Math.sin(t * 0.8) * 0.02;
      this.parts.chest.rotation.x = 0.06 + this.hunch;
      for (let i = 0; i < 2; i++) {
        const arm = this.arms[i];
        if (!arm) continue;
        arm.rotation.x = -1.25 + Math.sin(t * 0.9 + i) * 0.08;
        arm.rotation.z = (i === 0 ? -1 : 1) * 0.08 + Math.sin(t * 0.7 + i) * 0.03;
        const el = this.elbows[i];
        if (el) el.rotation.x = -0.35 + Math.sin(t * 0.6 + i * 2) * 0.06;
      }
      this.head.rotation.y = Math.sin(t * 0.45) * 0.25;
      this.head.rotation.z = Math.sin(t * 0.31) * 0.08;
      if (this.parts.jaw) this.parts.jaw.rotation.x = 0.2 + Math.sin(t * 0.5) * 0.05;
      this.legs[0].rotation.x *= 0.9;
      this.legs[1].rotation.x *= 0.9;
    }

    walkAnim(dt, speed) {
      const ph = this.phase;
      const amp = Math.min(0.85, 0.35 + speed * 0.11);
      this.legs[0].rotation.x = Math.sin(ph) * amp;
      this.legs[1].rotation.x = -Math.sin(ph) * amp;
      this.knees[0].rotation.x = Math.max(0, -Math.sin(ph + 0.6)) * 0.9;
      this.knees[1].rotation.x = Math.max(0, Math.sin(ph + 0.6)) * 0.9;
      // arms reach forward, swinging out of phase with the legs
      for (let i = 0; i < 2; i++) {
        const arm = this.arms[i];
        if (!arm) continue;
        const dir = i === 0 ? 1 : -1;
        const base = this.type === 'runner' ? -1.55 : -1.3;
        arm.rotation.x = base + Math.sin(ph + (i ? Math.PI : 0)) * 0.22 * (this.type === 'runner' ? 1.4 : 1);
        arm.rotation.z = dir * 0.10 + Math.sin(ph * 0.5) * 0.05;
        const el = this.elbows[i];
        if (el) el.rotation.x = -0.45 + Math.sin(ph * 2 + i) * 0.12;
      }
      // lurch: shoulder roll and head loll
      this.parts.chest.rotation.z = Math.sin(ph) * 0.07;
      this.parts.chest.rotation.x = 0.06 + this.hunch;
      this.head.rotation.y = Math.sin(ph * 0.5) * 0.14;
      this.head.rotation.z = Math.sin(ph * 0.5 + 1) * 0.14;
      this.head.rotation.x = Math.sin(ph * 0.5) * 0.06;
      if (this.parts.jaw) this.parts.jaw.rotation.x = 0.2 + Math.max(0, Math.sin(ph * 0.5)) * 0.22;
      this.group.position.y = this.baseY + Math.abs(Math.sin(ph)) * 0.035;
    }

    attackAnim(wind, dt) {
      const k = Math.min(1, wind / 0.42);
      for (let i = 0; i < 2; i++) {
        const arm = this.arms[i];
        if (!arm) continue;
        arm.rotation.x = -1.3 - k * 1.4;
        arm.rotation.z = (i === 0 ? -1 : 1) * (0.08 + k * 0.25);
        const el = this.elbows[i];
        if (el) el.rotation.x = -0.5 - k * 0.4;
      }
      if (this.parts.jaw) this.parts.jaw.rotation.x = 0.2 + k * 0.55;
      this.head.rotation.x = -k * 0.25;
      this.parts.chest.rotation.x = 0.06 + this.hunch + k * 0.12;
      this.legs[0].rotation.x *= 0.85;
      this.legs[1].rotation.x *= 0.85;
    }

    update(dt, targets, all) {
      if (this.removed) return;
      const s = this.scale;

      if (this.dead) {
        this.deathT += dt;
        const k = Math.min(1, this.deathT / 0.55);
        this.group.rotation.x = k * (Math.PI / 2) * 0.92;
        this.group.rotation.z = this.deathSpin * k;
        this.group.position.y = this.baseY - Math.max(0, (this.deathT - 6)) * 0.35;
        if (this.deathT > 9) this.mgr._remove(this);
        return;
      }

      if (this.hitFlash > 0) {
        this.hitFlash -= dt;
        const on = this.hitFlash > 0 ? 0.85 : 0;
        for (const m of this.mats) m.emissiveIntensity = on;
      }
      if (this.stun > 0) this.stun -= dt;

      // nearest living target (player or teammate)
      let target = null, best = 1e9;
      for (const t of targets) {
        if (!t || !t.alive || !t.pos) continue;
        const d = Math.hypot(t.pos.x - this.pos.x, t.pos.z - this.pos.z);
        if (d < best) { best = d; target = t; }
      }
      if (!target) { this.idleAnim(dt); return; }

      const dx = target.pos.x - this.pos.x;
      const dz = target.pos.z - this.pos.z;
      const dist = Math.hypot(dx, dz);
      const targetYaw = Math.atan2(dx, dz);

      let dy = targetYaw - this.group.rotation.y;
      while (dy > Math.PI) dy -= Math.PI * 2;
      while (dy < -Math.PI) dy += Math.PI * 2;
      this.group.rotation.y += dy * Math.min(1, dt * 5);

      const range = this.cfg.attackRange * s * 0.62 + 0.7;
      this.attackCd -= dt;

      if (dist > range && this.stun <= 0) {
        let mx = dx / (dist || 1), mz = dz / (dist || 1);
        for (const other of all) {
          if (other === this || other.dead) continue;
          const ox = this.pos.x - other.pos.x, oz = this.pos.z - other.pos.z;
          const od = Math.hypot(ox, oz);
          const minD = (this.radius + other.radius) * 1.35;
          if (od > 0.001 && od < minD) {
            mx += (ox / od) * (1 - od / minD) * 1.6;
            mz += (oz / od) * (1 - od / minD) * 1.6;
          }
        }
        const ml = Math.hypot(mx, mz) || 1;
        mx /= ml; mz /= ml;
        const wob = Math.sin(this.phase * 0.9 + performance.now() * 0.001) * 0.16;
        const vx = (mx * Math.cos(wob) - mz * Math.sin(wob)) * this.speed;
        const vz = (mx * Math.sin(wob) + mz * Math.cos(wob)) * this.speed;
        this.pos.x += vx * dt;
        this.pos.z += vz * dt;
        this.mgr.world.resolveCollision(this.pos, this.radius);
        this.phase += dt * this.speed * 3.4;
        this.windup = 0;
        this.walkAnim(dt, this.speed);
        if (this.type === 'runner') {
          this.group.rotation.x = 0.22;
          this.parts.chest.rotation.x = this.hunch + 0.2;
        } else {
          this.group.rotation.x = 0;
        }
      } else if (this.stun <= 0) {
        this.group.rotation.x = 0;
        this.group.position.y = this.baseY;
        this.windup += dt;
        this.attackAnim(this.windup, dt);
        if (this.attackCd <= 0) {
          this.attackCd = this.cfg.attackCd * rand(0.85, 1.2);
          this.windup = 0;
          DS.audio.attack();
          if (target.alive) {
            target.damage(this.dmg, this);
            if (typeof target.bite === 'function') target.bite(this);
          }
          this.pos.x += Math.sin(targetYaw) * 0.35 * s;
          this.pos.z += Math.cos(targetYaw) * 0.35 * s;
        }
      } else {
        // stagger from a hit
        this.group.rotation.x = 0;
        this.parts.chest.rotation.x = 0.06 + this.hunch - 0.25 * Math.min(1, this.stun / 0.2);
        this.head.rotation.x = -0.3 * Math.min(1, this.stun / 0.2);
        for (let i = 0; i < 2; i++) {
          const arm = this.arms[i];
          if (arm) arm.rotation.x = -0.7 + Math.sin(performance.now() * 0.02 + i) * 0.2;
        }
      }

      // head tracks its target, eyes glare
      const lx = dx * Math.cos(-this.group.rotation.y) - dz * Math.sin(-this.group.rotation.y);
      const lz = dx * Math.sin(-this.group.rotation.y) + dz * Math.cos(-this.group.rotation.y);
      this.head.rotation.y = THREE.MathUtils.clamp(Math.atan2(lx, lz), -0.7, 0.7);
      if (this.mEye && this.type === 'boss') {
        const pulse = 0.6 + Math.sin(performance.now() * 0.004) * 0.25;
        this.mEye.color.setRGB(1, 0.12 * pulse, 0.05 * pulse);
      }

      this.groanT -= dt;
      if (this.groanT <= 0) {
        this.groanT = rand(2.5, 7);
        if (dist < 30) DS.audio.growl(dist);
      }
    }
  }

  class ZombieManager {
    constructor(scene, world, effects, game) {
      this.scene = scene;
      this.world = world;
      this.effects = effects;
      this.game = game;
      this.zombies = [];
      this.onKill = null;
      this.maxZombies = 34;
    }

    spawn(type, pos, opts) {
      if (this.zombies.length > 60) return null;
      const z = new Zombie(this, type, pos, opts);
      this.scene.add(z.group);
      this.zombies.push(z);
      return z;
    }

    countAlive(type) {
      let n = 0;
      for (const z of this.zombies) {
        if (!z.dead && !z.removed && (!type || z.type === type)) n++;
      }
      return n;
    }

    alive() {
      return this.zombies.filter(z => !z.dead && !z.removed);
    }

    _remove(z) {
      z.removed = true;
      this.scene.remove(z.group);
      z.group.traverse(o => {
        if (o.material && o.material.dispose && o.material !== z.mSkin && o.material !== z.mShirt && o.material !== z.mPants) {
          // only shared geo materials are left alone; per-zombie mats disposed below
        }
      });
      const i = this.zombies.indexOf(z);
      if (i >= 0) this.zombies.splice(i, 1);
      for (const k of ['mSkin', 'mShirt', 'mPants', 'mHair', 'mShoe', 'mBlood', 'mBone', 'mEye']) {
        if (z[k] && z[k].dispose) z[k].dispose();
      }
    }

    clear() {
      for (const z of this.zombies.slice()) {
        this.scene.remove(z.group);
        for (const k of ['mSkin', 'mShirt', 'mPants', 'mHair', 'mShoe', 'mBlood', 'mBone', 'mEye']) {
        if (z[k] && z[k].dispose) z[k].dispose();
      }
      }
      this.zombies.length = 0;
    }

    /* Rays against all living zombies. Returns nearest {zombie, part, point, dist}. */
    raycast(origin, dir, maxDist, out) {
      let best = null;
      let bestT = maxDist || 200;
      const spheres = [];
      const oc = new V3();
      for (const z of this.zombies) {
        if (z.dead || z.removed) continue;
        // broad phase
        const bdx = z.pos.x - origin.x, bdz = z.pos.z - origin.z;
        if (bdx * bdx + bdz * bdz > (bestT + 1.2) * (bestT + 1.2)) continue;
        z.hitSpheres(spheres);
        for (const sph of spheres) {
          oc.set(sph.x - origin.x, sph.y - origin.y, sph.z - origin.z);
          const tca = oc.dot(dir);
          if (tca < 0) continue;
          const d2 = oc.lengthSq() - tca * tca;
          const r2 = sph.r * sph.r;
          if (d2 > r2) continue;
          const thc = Math.sqrt(r2 - d2);
          const t = tca - thc;
          if (t > 0 && t < bestT) {
            bestT = t;
            best = { zombie: z, part: sph.part };
          }
        }
      }
      if (best) {
        best.dist = bestT;
        best.point = new V3().copy(origin).addScaledVector(dir, bestT);
        if (out) { out.zombie = best.zombie; out.part = best.part; out.dist = bestT; out.point = best.point; return out; }
      }
      return best;
    }

    update(dt, player, extras) {
      const list = this.zombies;
      const targets = player ? [player] : [];
      if (extras) for (const t of extras) if (t) targets.push(t);
      for (let i = list.length - 1; i >= 0; i--) {
        const z = list[i];
        if (z.removed) continue;
        z.update(dt, targets, list);
      }
    }
  }

  DS.Zombie = Zombie;
  DS.ZombieManager = ZombieManager;
})();
