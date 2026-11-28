/* ============================================================
   ASCEND — player: movement, camera, survival, combat, mount
   ============================================================ */

class Player {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.scene = game.scene;
    this.rig = new HumanRig({ coat: 0x35566b });
    this.scene.add(this.rig.group);
    this.pos = new THREE.Vector3(55, 0, 214);
    this.pos.y = this.world.heightAt(this.pos.x, this.pos.z);
    this.vel = new THREE.Vector3();
    this.facing = Math.PI;
    this.altitude = this.pos.y;
    this.speedNow = 0;
    this.stepAcc = 0;
    this.attackT = 0;
    this.attackHit = false;
    this.cooldown = 0;
    this.dead = false;
    this.deadT = 0;
    this.hurtT = 0;
    this.inv = { wood: 0, meat: 0, herb: 0, cloth: 0, keys: 0, mags: 10, rounds: 30 };
    this.weapons = { axe: { uses: 5, max: 5 }, knife: true, ak: true };
    this.slot = 1;
    this.reloadT = 0;
    this.gear = 0;
    this.maxWarmth = 100;
    this.warmth = 100;
    this.health = 100;
    this.maxHealth = 100;
    this.stamina = 100;
    this.food = 100;
    this._hbT = 0;
    this._hungerWarned = false;
    this.breathT = 0;
    this.target = null;
    this.footLat = 0.11;
    this.crouch = false;
    this.riding = null;
    this.mountSpeed = 0;
    this.camYaw = Math.PI;
    this.camPitch = 0.16;
    this.camDist = 4.6;
    this.camPos = new THREE.Vector3();
    this.shake = 0;
    this.ragdollScale = 1;
    this.title = 'WANDERER';
    this.updateCamera(0, true);
  }

  /* ---------- input ---------- */
  onKey(code, down, input) {
    if (this.dead) return;
    if (down) {
      if (code === 'KeyJ') this.primary();
      if (code === 'Digit1') this.selectSlot(1);
      if (code === 'Digit2') this.selectSlot(2);
      if (code === 'Digit3') this.selectSlot(3);
      if (code === 'KeyR') this.reload();
      if (code === 'KeyE') this.interact();
      if (code === 'KeyG') this.eat();
      if (code === 'KeyF') this.toggleMount();
      if (code === 'KeyC') this.crouch = true;
      if (code === 'Space' && !this.crouch) this.jump();
    } else {
      if (code === 'KeyC') this.crouch = false;
    }
  }
  jump() {
    if (this.dead || this.riding) return;
    if (this.onGround) {
      this.vy = 5.2;
      this.onGround = false;
      AUDIO.step();
    }
  }
  toggleMount() {
    const t = this.game.ai.tiger;
    if (!t || t.dead) { this.game.toast('The snow tiger is not with you yet.'); return; }
    if (this.riding) {
      this.riding = false;
      t.ridden = false;
      this.rig.group.rotation.set(0, this.facing, 0);
      this.rig.group.quaternion.setFromEuler(this.rig.group.rotation);
      this.scene.add(this.rig.group);
      this.pos.set(t.pos.x + 1.5, t.pos.y, t.pos.z);
      this.rig.group.position.copy(this.pos);
      this.game.toast('Dismounted');
    } else {
      if (t.pos.distanceTo(this.pos) > 6) { this.game.toast('Call the tiger closer (it follows you)'); return; }
      this.riding = t;
      t.ridden = true;
      this.rig.group.visible = true;
      // parent to the tiger's body: the saddle ride then follows every bob,
      // pitch and roll of the animal instead of chasing it a frame behind
      const base = (t.rig.cfg && t.rig.cfg.bodyY ? t.rig.cfg.bodyY : 0) * (t.rig.S || 1);
      t.rig.body.add(this.rig.group);
      this.rig.group.position.set(0, 1.40 - 0.94 - base, -0.16);
      this.rig.group.quaternion.identity();
      this.rig.group.rotation.set(0, 0, 0);
      this.game.toast('Mounted the snow tiger — W to run');
      AUDIO.roar();
    }
  }

  /* ---------- combat ---------- */
  primary() {
    if (this.slot === 3) this.shoot();
    else this.strike();
  }
  selectSlot(n) {
    if (this.dead) return;
    this.slot = n;
    if (this.rig.setWeapon) this.rig.setWeapon(n);
    if (n === 1) this.game.toast(this.weapons.axe.uses > 0
      ? 'Old axe equipped (' + this.weapons.axe.uses + '/' + this.weapons.axe.max + ')'
      : 'Old axe is broken — craft one at a campfire (2 wood + 1 cloth)');
    else if (n === 2) this.game.toast('Knife equipped — fast, close range');
    else this.game.toast('AK-47 equipped — ' + this.inv.rounds + '/' + this.inv.mags + ' mags');
  }
  eat() {
    if (this.dead) return;
    const g = this.game, inv = this.inv;
    if (this.food > 92 && this.health > this.maxHealth - 8) { g.toast('You are not hungry'); return; }
    let nearFire = false;
    for (const f of this.world.fires) {
      if (f.on && Math.hypot(f.x - this.pos.x, f.z - this.pos.z) < 5) { nearFire = true; break; }
    }
    if (this.health < this.maxHealth * 0.6 && inv.herb > 0) {
      inv.herb--;
      this.health = Math.min(this.maxHealth, this.health + 22);
      this.food = Math.min(100, this.food + 8);
      AUDIO.eat(); g.toast('You chew the bitter herb — health restored');
    } else if (inv.meat > 0 && this.food <= 92) {
      inv.meat--;
      if (nearFire) {
        this.food = Math.min(100, this.food + 48);
        this.warmth = Math.min(this.maxWarmth, this.warmth + 7);
        g.toast('Seared elk — hot and filling');
      } else {
        this.food = Math.min(100, this.food + 24);
        this.warmth = Math.max(0, this.warmth - 4);
        g.toast('Raw meat is cold and chewy — cook it at a fire for more');
      }
      AUDIO.eat();
    } else if (inv.herb > 0) {
      inv.herb--; this.food = Math.min(100, this.food + 10); this.health = Math.min(this.maxHealth, this.health + 12);
      AUDIO.eat(); g.toast('You eat the herb');
    } else {
      g.toast('Nothing to eat — hunt an elk');
    }
  }

  strike() {
    if (this.cooldown > 0 || this.dead || this.riding) return;
    this.cooldown = this.slot === 2 ? 0.34 : 0.52;
    this.attackT = 0.4;
    this.attackHit = false;
    this.stamina = Math.max(0, this.stamina - 6);
    AUDIO.chop();
  }
  reload() {
    if (this.dead || this.reloadT > 0) return;
    if (!this.weapons.ak) { this.game.toast('You have no rifle'); return; }
    if (this.inv.mags <= 0) { this.game.toast('No spare magazines'); return; }
    if (this.inv.rounds >= 30) { this.game.toast('Magazine already full'); return; }
    this.reloadT = 1.15;
    AUDIO.reload();
    this.game.toast('Reloading…');
  }
  shoot() {
    if (this.dead || this.riding || this.reloadT > 0 || this.cooldown > 0) return;
    if (this.inv.rounds <= 0) {
      if (this.inv.mags > 0) this.reload();
      else this.game.toast('Out of ammo — search poachers for magazines');
      return;
    }
    this.cooldown = 0.105;
    this.inv.rounds--;
    AUDIO.shot();
    this.shake = Math.min(1, this.shake + 0.1);
    this.camPitch = U.clamp(this.camPitch - 0.008, -0.5, 0.95);
    const cam = this.game.camera;
    const dir = new THREE.Vector3();
    cam.getWorldDirection(dir);
    const origin = cam.position.clone();
    const muzzle = this.pos.clone().add(new THREE.Vector3(Math.sin(this.facing) * 0.5, 1.32, Math.cos(this.facing) * 0.5));
    let hit = null, hitD = 160;
    for (const a of this.game.ai.agents) {
      if (a.dead || a.ko) continue;
      const c = a.pos.clone().add(new THREE.Vector3(0, a.radius, 0));
      const d = this._raySphere(origin, dir, c, Math.max(0.6, a.radius * 0.9));
      if (d !== null && d < hitD) { hitD = d; hit = a; }
    }
    const end = origin.clone().add(dir.clone().multiplyScalar(hit ? hitD : 160));
    this.game.fx.tracer(muzzle, end);
    this.game.fx.hitBurst(hit ? hit.pos.clone().add(new THREE.Vector3(0, hit.radius, 0)) : end, 0.7);
    if (hit) {
      const headshot = !!(hit.headPos && hit.headPos.distanceTo(end) < 0.55);
      if (hit.kind === 'boss') hit.takeBossDamage(headshot ? 60 : 38, headshot);
      else hit.hurtBy(headshot ? 95 : 45, this);
      AUDIO.hit();
    }
  }
  _raySphere(o, d, c, r) {
    const t = c.clone().sub(o).dot(d);
    if (t < 0) return null;
    return o.clone().add(d.clone().multiplyScalar(t)).distanceTo(c) <= r ? t : null;
  }
  _chopTree(t) {
    if (this.weapons.axe.uses <= 0) {
      this.game.toast('Your axe is broken — craft a new one at a campfire (2 wood + 1 cloth)');
      return;
    }
    AUDIO.chop();
    const felled = this.world.chopTree(t);
    this.game.fx.impact(new THREE.Vector3(t.x, t.y + 0.9, t.z));
    this.game.shake(0.08);
    if (!felled) { this.game.toast('Chopping the pine (' + t.hits + '/3)'); return; }
    this.inv.wood += 3;
    if (this.game.stats) this.game.stats.wood += 3;
    this.weapons.axe.uses--;
    if (this.weapons.axe.uses === 0) {
      AUDIO.breakTool();
      this.game.toast('+3 firewood · the old axe splintered — craft one at a campfire');
    } else {
      this.game.toast('+3 firewood · axe ' + this.weapons.axe.uses + '/' + this.weapons.axe.max);
    }
  }
  _applyStrike() {
    const bodyDmg = this.slot === 2 ? 26 : this.weapons.axe.uses > 0 ? 30 : 12;
    const headDmg = this.slot === 2 ? 44 : this.weapons.axe.uses > 0 ? 48 : 16;
    const ai = this.game.ai;
    const origin = this.pos.clone().add(new THREE.Vector3(0, 1.1, 0));
    const fwd = new THREE.Vector3(Math.sin(this.facing), 0, Math.cos(this.facing));
    let hitAny = false;
    for (const a of ai.agents) {
      if (a.dead) continue;
      const to = a.pos.clone().add(new THREE.Vector3(0, a.radius, 0)).sub(origin);
      const flat = new THREE.Vector3(to.x, 0, to.z);
      const d = flat.length();
      if (d > 3.1 + a.radius) continue;
      if (flat.normalize().dot(fwd) < 0.35) continue;
      hitAny = true;
      const head = a.headPos;
      const headBlow = head.distanceTo(origin) < 2.6 || (head.y - this.pos.y) < 2.4;
      if (a.kind === 'boss') {
        a.takeBossDamage(headBlow ? headDmg : bodyDmg, headBlow);
        this.game.shake(headBlow ? 0.5 : 0.25);
      } else {
        a.hurtBy(headBlow ? headDmg : bodyDmg, this);
      }
      this.game.fx.impact(a.pos.clone());
    }
    if (hitAny) { AUDIO.hit(); this.game.shake(0.16); }
    else if (this.slot === 1) {
      // nothing hostile in reach: the axe goes into the nearest pine
      const tree = this.world.treeNear(this.pos.x, this.pos.z, this.facing);
      if (tree) this._chopTree(tree);
    }
  }

  hurtBy(n, src) { this.hurt(n, src); }
  hurt(n, src) {
    if (this.dead) return;
    this.health -= n;
    this.hurtT = 0.35;
    this.game.hitFlash(n);
    AUDIO.hurt();
    this.shake = Math.min(1, this.shake + 0.35);
    if (this.health <= 0) this.die();
    if (src && src.kind === 'wolf' && this.game.stats) this.game.stats.wolfHits++;
  }
  die() {
    if (this.dead) return;
    this.dead = true;
    this.deadT = 0;
    this.rig.group.visible = false;
    const pts = this.rig.ragdollPoints();
    this.game.fx.spawnRagdoll(pts, 0x35566b, 1, this.ragdollScale);
    AUDIO.tone(120, 0.9, 'sine', 0.12, -60);
    this.game.toast('You collapsed... the cold takes what it can.');
  }
  respawn() {
    this.dead = false;
    this.health = this.maxHealth * 0.6;
    this.warmth = this.maxWarmth * 0.5;
    this.stamina = 60;
    this.food = Math.max(this.food, 55);
    const c = this.game.respawnPoint;
    this.pos.set(c.x, this.world.heightAt(c.x, c.z) + 0.6, c.z);
    this.rig.group.visible = true;
    this.riding = false;
    if (this.game.ai.tiger) { this.game.ai.tiger.ridden = false; this.game.ai.tiger.pos.set(c.x + 3, this.pos.y, c.z); }
    this.game.fadeIn();
  }

  /* ---------- interaction ---------- */
  _findTarget() {
    const w = this.world;
    let best = null, bd = 3.6;
    for (const it of w.interactables) {
      if (!it.active) continue;
      const dy = Math.abs((it.y || 0) - this.pos.y);
      if (dy > 3.2) continue;
      const d = Math.hypot(it.x - this.pos.x, it.z - this.pos.z);
      if (d < Math.min(bd, it.radius)) { bd = d; best = it; }
    }
    return best;
  }
  interact() {
    if (this.dead) return;
    // the closest thing wins: a fire within reach, or the story object you are standing at
    const it = this._findTarget();
    const td = it ? Math.hypot(it.x - this.pos.x, it.z - this.pos.z) : Infinity;
    let fire = null, fd = 5.0;
    for (const f of this.world.fires) {
      if (!f.on) continue;
      const d = Math.hypot(f.x - this.pos.x, f.z - this.pos.z);
      if (d < fd) { fd = d; fire = f; }
    }
    if (fire && fd <= td) {
      this.warmth = Math.min(this.maxWarmth, this.warmth + 26);
      this.health = Math.min(this.maxHealth, this.health + 12);
      AUDIO.crackle();
      this.game.toast('Warmth restored');
      if (this.game.onFireInteract) this.game.onFireInteract(fire);
      return;
    }
    if (!it) return;
    if (it.kind === 'pickup') {
      const p = it.pickup;
      this.world.removePickup(p);
      this.inv[p.type] = (this.inv[p.type] || 0) + 1;
      AUDIO.pickup();
      this.game.toast('+1 ' + p.type);
      if (this.game.onPickup) this.game.onPickup(p.type);
    } else if (it.kind === 'corpse') {
      const c = it.corpse;
      it.active = false;
      this.world.removePickup(c);
      AUDIO.pickup();
      const bits = [];
      if (c.meat) { this.inv.meat += c.meat; bits.push(c.meat + ' raw meat'); }
      if (c.mags) { this.inv.mags += c.mags; bits.push(c.mags + ' AK mag' + (c.mags > 1 ? 's' : '')); }
      if (this.game.onPickup) { if (c.meat) this.game.onPickup('meat'); }
      this.game.toast('+' + bits.join(' · '));
    } else if (it.kind === 'key') {
      it.active = false;
      if (it.obj) it.obj.visible = false;
      const op = this.world.outposts[it.outpost];
      if (op) op.keyTaken = true;
      this.inv.keys++;
      AUDIO.pickup();
      this.game.toast(`Master key ${this.inv.keys}/5 — ${op ? op.name : ''}`);
      if (this.game.onKey) this.game.onKey(op);
    } else if (it.kind === 'vent') {
      if (this.game.onVent) this.game.onVent(it);
    } else if (it.kind === 'summit') {
      if (this.game.onSummit) this.game.onSummit(it);
    } else if (it.kind === 'zoogate') {
      if (this.game.onZooGate) this.game.onZooGate(it);
    } else if (it.kind === 'monkey') {
      if (this.game.onMonkeyRecruit) this.game.onMonkeyRecruit(it);
    } else if (it.kind === 'tiger') {
      if (this.game.onTigerRescue) this.game.onTigerRescue(it);
    } else if (it.kind === 'bossTame') {
      if (this.game.onBossTame) this.game.onBossTame(it);
    } else if (it.kind === 'pen') {
      if (this.game.onPen) this.game.onPen(it);
    } else if (it.kind === 'poacherCache') {
      it.active = false;
      this.inv.cloth += 2; this.inv.mags += 1;
      AUDIO.pickup();
      this.game.toast('Poacher cache: 2 cloth, 1 AK mag');
    }
  }

  /* ---------- per frame ---------- */
  update(dt, input) {
    if (this.dead) {
      this.deadT += dt;
      if (this.deadT > 3.6) this.respawn();
      this.updateCamera(dt);
      return;
    }
    this.cooldown = Math.max(0, this.cooldown - dt);
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) {
        this.reloadT = 0;
        this.inv.mags--;
        this.inv.rounds = 30;
        this.game.toast('AK-47 reloaded — ' + this.inv.mags + ' spare mag(s)');
      }
    }
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.shake *= Math.pow(0.02, dt);
    // warmth
    const alt = this.pos.y;
    this.altitude = alt;
    const w = this.world;
    let nearFire = 0;
    for (const f of w.fires) {
      if (!f.on) continue;
      const d = Math.hypot(f.x - this.pos.x, f.z - this.pos.z);
      if (d < f.radius) nearFire = Math.max(nearFire, 1 - d / f.radius);
    }
    const dn = this.game.daynight;
    const night = dn ? dn.night : 0;
    // moving hard keeps you a little warmer; the dark takes the rest
    const exert = this.speedNow > 4 ? 0.82 : 1;
    const drain = (1.25 + alt * 0.011 + (dn ? dn.storm : (w.isBlizzard ? 1 : 0)) * 2.2) * (1 - this.gear * 0.22)
      * (1 + night * 0.45) * exert * (this.food <= 0 ? 1.25 : 1);
    this.warmth = U.clamp(this.warmth - drain * dt + nearFire * 9 * dt, 0, this.maxWarmth);
    // hunger: burns faster when exerting, stops healing when empty
    this.food = U.clamp(this.food - (0.085 + (this.speedNow > 4 ? 0.05 : 0)) * dt, 0, 100);
    if (this.food <= 0) this.health -= 0.9 * dt;
    if (this.food < 22 && !this._hungerWarned) { this._hungerWarned = true; this.game.toast('You are starving — press G to eat'); }
    else if (this.food > 45) this._hungerWarned = false;
    if (this.health < this.maxHealth * 0.45 && !this.riding) {
      this._hbT -= dt;
      if (this._hbT <= 0) { this._hbT = 0.55 + this.health / 60; AUDIO.heartbeat(1 - this.health / 40); }
    }
    if (this.warmth <= 0.5) this.health -= 3.2 * dt;
    else if (nearFire > 0.2 && this.food > 12) this.health = Math.min(this.maxHealth, this.health + 1.6 * dt);
    this.game.stats.minWarmth = Math.min(this.game.stats.minWarmth, this.warmth);
    if (this.health <= 0) { this.health = 0; this.die(); return; }

    // movement
    const sprintKey = input.sprint && this.stamina > 4 && !this.crouch;
    this.sprinting = !!sprintKey;
    let speed = this.crouch ? 1.7 : sprintKey ? 6.1 : 3.4;
    if (this.riding) speed = 9.4;
    const mx = (input.right ? 1 : 0) - (input.left ? 1 : 0);
    const mz = (input.forward ? 1 : 0) - (input.back ? 1 : 0);
    const mag = Math.hypot(mx, mz);
    if (mag > 0) {
      const yaw = this.camYaw;
      const dirX = Math.sin(yaw) * mz + Math.cos(yaw) * mx;
      const dirZ = Math.cos(yaw) * mz - Math.sin(yaw) * mx;
      const len = Math.hypot(dirX, dirZ);
      const nx = dirX / len, nz = dirZ / len;
      const targetFacing = Math.atan2(nx, nz);
      let turn = targetFacing - this.facing;
      while (turn > Math.PI) turn -= U.TAU;
      while (turn < -Math.PI) turn += U.TAU;
      this.lean = U.lerp(this.lean || 0, U.clamp(turn * 2.2, -1, 1), Math.min(1, dt * 7));
      this.facing = U.angleLerp(this.facing, targetFacing, Math.min(1, dt * 10));
      const moveSpeed = speed * (this.crouch ? 0.62 : 1) * (this.riding ? 1 : 1);
      this.speedNow = U.lerp(this.speedNow, moveSpeed, Math.min(1, dt * 8));
      const slope = w.slopeAt(this.pos.x + nx * 1.4, this.pos.z + nz * 1.4);
      if (slope > 1.75 && !this.riding) this.speedNow *= 0.35;
      if (sprintKey && !this.riding) this.stamina = Math.max(0, this.stamina - 9 * dt);
      const step = this.speedNow * dt;
      this.pos.x += nx * step;
      this.pos.z += nz * step;
      // world bounds
      const lim = 292;
      this.pos.x = U.clamp(this.pos.x, -lim, lim);
      this.pos.z = U.clamp(this.pos.z, -lim, lim);
      // footsteps
      this.stepAcc += step;
      if (this.stepAcc > (this.crouch ? 1.3 : 1.05)) {
        this.stepAcc = 0;
        AUDIO.step(true, this.crouch ? 0.45 : this.speedNow > 4.5 ? 1.35 : 1);
        const side = Math.random() > 0.5 ? this.footLat : -this.footLat;
        const fx = this.pos.x + Math.cos(this.facing) * side;
        const fz = this.pos.z - Math.sin(this.facing) * side;
        this.game.fx.footprint(fx, w.heightAt(fx, fz), fz, this.facing);
      }
    } else {
      this.speedNow = U.lerp(this.speedNow, 0, Math.min(1, dt * 9));
    }
    if (!this.riding) {
      if (sprintKey === false || mag === 0) this.stamina = Math.min(100, this.stamina + 12 * dt);
      // vertical
      const gy = w.heightAt(this.pos.x, this.pos.z);
      if (this.vy !== undefined && this.vy > 0) {
        this.vy -= 13 * dt;
        this.pos.y += this.vy * dt;
        if (this.pos.y <= gy) {
          const impact = -this.vy;
          this.pos.y = gy; this.vy = 0; this.onGround = true;
          if (impact > 2.5) AUDIO.land(U.clamp(impact / 10, 0.3, 1.4));
        }
      } else {
        this.pos.y = U.lerp(this.pos.y, gy, Math.min(1, dt * 14));
        this.onGround = true;
      }
    } else {
      this._ride(dt);
    }
    // rig pose (while mounted the tiger's body owns the rig's transform)
    if (!this.riding) {
      this.rig.group.position.copy(this.pos);
      this.rig.group.rotation.y = this.facing;
    }
    this.lean = U.lerp(this.lean || 0, 0, Math.min(1, dt * 3.5));
    const freezing = this.warmth < this.maxWarmth * 0.32 && this.speedNow < 0.5 && !this.riding;
    this.rig.animate(dt, this.speedNow, {
      crouch: this.crouch,
      attack: this.attackT > 0 ? 1 - this.attackT / 0.4 : 0,
      riding: !!this.riding,
      lean: this.lean,
      shiver: freezing ? 1 : 0
    });
    // IK-ish foot planting
    this._footPlant(dt);
    // attack timing
    if (this.attackT > 0) {
      this.attackT = Math.max(0, this.attackT - dt);
      if (!this.attackHit && this.attackT < 0.24) { this.attackHit = true; this._applyStrike(); }
    }
    // breath vapour
    this.breathT += dt;
    if (this.breathT > (this.crouch ? 3.4 : 2.3)) {
      this.breathT = 0;
      const head = new THREE.Vector3();
      this.rig.head.getWorldPosition(head);
      const dir = new THREE.Vector3(Math.sin(this.facing), 0.05, Math.cos(this.facing));
      this.game.fx.breathe(head.clone().add(new THREE.Vector3(0, -0.05, 0)), dir, 1);
    }
    this.target = this._findTarget();
    if (!this.riding) this.updateCamera(dt);
  }

  // The rider sits on the tiger's back and inherits its yaw, slope pitch and
  // roll, so the two bodies move as one instead of drifting apart.
  seatRider(t) {
    // the rig hangs off the tiger's body, so its world matrix is already final;
    // publish that seat point as the player position for the camera to follow
    this.rig.group.updateWorldMatrix(true, false);
    this.pos.setFromMatrixPosition(this.rig.group.matrixWorld);
    this.rig.group.visible = true;
  }

  _ride(dt) {
    const t = this.riding;
    this.mountSpeed = this.speedNow;
    t.mountSpeed = this.speedNow;
    t.facing = this.facing;
    const step = this.speedNow * dt;
    t.pos.x += Math.sin(this.facing) * step;
    t.pos.z += Math.cos(this.facing) * step;
    t.pos.x = U.clamp(t.pos.x, -292, 292);
    t.pos.z = U.clamp(t.pos.z, -292, 292);
    t.pos.y = this.world.heightAt(t.pos.x, t.pos.z);
    this.pos.copy(t.pos).add(new THREE.Vector3(0, 1.28, 0));
    if (this.mountSpeed > 4 && Math.random() < dt * 8) {
      this.game.fx.footprint(t.pos.x + U.rand(-.6, .6), t.pos.y, t.pos.z + 0.4, this.facing, true);
    }
  }
  _footPlant(dt) {
    if (this.riding) {
      // astride the tiger: no ground contact, so let the seated pose settle
      this.rig.body.rotation.z *= 0.85;
      return;
    }
    // two-bone solve per leg: bend the knee until the sole reaches the snow,
    // and pitch the boot to the slope it stands on
    const w = this.world;
    const L = new THREE.Vector3(), R = new THREE.Vector3();
    const pairs = [[this.rig.legL, L], [this.rig.legR, R]];
    for (let i = 0; i < pairs.length; i++) {
      const leg = pairs[i][0], p = pairs[i][1];
      leg.boot.getWorldPosition(p);
      const sink = w.heightAt(p.x, p.z) + 0.055 - p.y;
      // only the planted leg is solved; the swinging foot is allowed to clear
      if (sink > 0 && !this.riding && Math.abs(leg.root.rotation.x) < 0.2) {
        leg.knee.rotation.x = Math.min(2.2, leg.knee.rotation.x + Math.min(0.3, sink * 1.6));
      }
      const fx = Math.sin(this.facing), fz = Math.cos(this.facing);
      const pitch = Math.atan2(w.heightAt(p.x + fx * 0.22, p.z + fz * 0.22)
        - w.heightAt(p.x - fx * 0.22, p.z - fz * 0.22), 0.44);
      leg.boot.rotation.x = U.clamp(pitch, -0.6, 0.6) * 0.7;
    }
    const gl = w.heightAt(L.x, L.z), gr = w.heightAt(R.x, R.z);
    const diff = U.clamp((gl - gr) * 0.5, -0.22, 0.22);
    this.rig.body.rotation.z = U.lerp(
      this.rig.body.rotation.z, -(this.lean || 0) * 0.14 - diff, Math.min(1, dt * 8));
  }
  updateCamera(dt, snap = false) {
    const targetY = this.pos.y + (this.riding ? 1.45 : 1.55);
    const focus = new THREE.Vector3(this.pos.x, targetY, this.pos.z);
    const cp = Math.cos(this.camPitch);
    const dist = this.riding ? this.camDist + 2.2 : this.camDist;
    const off = new THREE.Vector3(
      -Math.sin(this.camYaw) * cp * dist,
      Math.sin(this.camPitch) * dist + 0.6,
      -Math.cos(this.camYaw) * cp * dist
    );
    const want = focus.clone().add(off);
    const gy = this.world.heightAt(want.x, want.z) + 0.9;
    if (want.y < gy) want.y = gy;
    if (snap) this.camPos.copy(want);
    else this.camPos.lerp(want, Math.min(1, dt * 9));
    const cam = this.game.camera;
    cam.position.copy(this.camPos);
    if (this.shake > 0.001) {
      cam.position.x += U.rand(-1, 1) * this.shake * 0.22;
      cam.position.y += U.rand(-1, 1) * this.shake * 0.22;
    }
    const look = focus.clone();
    look.y += 0.15;
    cam.lookAt(look);
  }
}
