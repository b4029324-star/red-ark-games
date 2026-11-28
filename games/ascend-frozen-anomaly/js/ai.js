/* ============================================================
   ASCEND — AI: wildlife, poachers, companions, bear boss
   ============================================================ */

const AI_DEFAULTS = {
  wolf: { hp: 55, speed: 6.4, run: 9.2, dmg: 12, detect: 26, radius: 0.55 },
  elk: { hp: 42, speed: 2.2, run: 8.0, dmg: 0, detect: 16, radius: 0.8 },
  poacher: { hp: 48, speed: 2.6, run: 5.0, dmg: 14, detect: 36, radius: 0.45 },
  tiger: { hp: 140, speed: 4.6, run: 11, dmg: 26, detect: 22, radius: 0.9 },
  monkey: { hp: 40, speed: 5.2, run: 9, dmg: 4, detect: 20, radius: 0.35 },
  bear: { hp: 150, speed: 4.4, run: 8.4, dmg: 42, detect: 24, radius: 1.1 },
  boss: { hp: 520, speed: 4.6, run: 9.0, dmg: 34, detect: 40, radius: 1.2 }
};

class Agent {
  constructor(game, rig, kind, x, z, opts = {}) {
    this.game = game;
    this.world = game.world;
    this.rig = rig;
    this.kind = kind;
    this.cfg = Object.assign({}, AI_DEFAULTS[kind === 'boss' ? 'boss' : kind], opts);
    this.hp = this.cfg.hp; this.maxHp = this.cfg.hp;
    this.pos = new THREE.Vector3(x, this.world.heightAt(x, z), z);
    this.vel = new THREE.Vector3();
    this.facing = Math.random() * U.TAU;
    this.speedNow = 0;
    this.state = 'idle';
    this.stateT = 0;
    this._wasBlizzard = this.world.isBlizzard;
    this.attackT = 0;
    this.attackCd = 0;
    this.hurtT = 0;
    this.dead = false;
    this.deadT = 0;
    this.radius = this.cfg.radius;
    this.group = rig.group;
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.facing;
    this.rig.group.traverse(o => { if (o.isMesh) o.castShadow = true; });
    this.wander = { x, z, t: 0 };
    this.hostile = kind === 'wolf' || kind === 'poacher' || kind === 'boss';
    this.combat = 0;
    this.stunned = 0;
    this.distracted = 0;
    this.footStep = 0;
    this.yawTarget = this.facing;
    this.climbCd = 0;
    this.awake = false;
  }
  get headPos() {
    const v = new THREE.Vector3();
    this.rig.head.getWorldPosition(v);
    return v;
  }
  hurtBy(n, from) {
    if (this.dead) return;
    this.hp -= n;
    this.hurtT = 0.3;
    this.stunned = Math.max(this.stunned, this.kind === 'boss' ? 0.55 : 0.28);
    this.combat = 8;
    if (from) this.aggroSource = from;
    AUDIO.tone(180 + Math.random() * 90, 0.12, 'square', 0.07);
    this.game.fx.hitBurst(this.headPos, this.kind === 'boss' ? 1.6 : 1.0);
    if (this.hp <= 0) this.die();
    else if (this.hostile) this.state = 'chase';
    else if (this.kind === 'tiger' || this.kind === 'bear') this.state = 'fight';
  }
  die() {
    if (this.dead) return;
    this.dead = true;
    this.deadT = 0;
    this.group.visible = false;
    const pts = this.rig.ragdollPoints();
    const scale = this.kind === 'boss' ? 1.7 : this.kind === 'monkey' ? 0.6 : 1;
    const col = this.kind === 'poacher' ? 0x3a4533 : this.kind === 'bear' || this.kind === 'boss' ? 0x3b2a22 : 0x6d7378;
    this.game.fx.spawnRagdoll(pts, col, scale, 1.1);
    AUDIO.tone(90, 0.5, 'sawtooth', 0.09);
    if (this.game.onAgentDeath) this.game.onAgentDeath(this);
  }
  _move(dt, tx, tz, speed) {
    const dx = tx - this.pos.x, dz = tz - this.pos.z;
    const d = Math.hypot(dx, dz);
    if (d > 0.15) {
      const want = Math.atan2(dx, dz);
      this.yawTarget = want;
      const step = Math.min(speed * dt, d);
      this.pos.x += Math.sin(want) * step;
      this.pos.z += Math.cos(want) * step;
      this.speedNow = U.lerp(this.speedNow, speed, 1 - Math.pow(0.001, dt));
    } else {
      this.yawTarget = this.yawTarget;
      this.speedNow = U.lerp(this.speedNow, 0, 1 - Math.pow(0.001, dt));
    }
    // keep inside world bounds and out of the peak core
    const lim = 296;
    this.pos.x = U.clamp(this.pos.x, -lim, lim);
    this.pos.z = U.clamp(this.pos.z, -lim, lim);
  }
  _face(dt) {
    let d = this.yawTarget - this.facing;
    while (d > Math.PI) d -= U.TAU;
    while (d < -Math.PI) d += U.TAU;
    this.facing += d * Math.min(1, dt * 7);
    this.turnAmt = U.clamp(d * 2.5, -1, 1);
  }
  _ground(dt) {
    const gy = this.world.heightAt(this.pos.x, this.pos.z);
    this.pos.y = U.lerp(this.pos.y, gy, Math.min(1, dt * 12));
    this.group.position.copy(this.pos);
    this.group.position.y += this.bob || 0;
    // feet follow the terrain: pitch along the spine, roll across the stance
    if (this.kind !== 'monkey') {
      const ax = Math.sin(this.facing), az = Math.cos(this.facing);
      const hF = this.world.heightAt(this.pos.x + ax * 1.1, this.pos.z + az * 1.1);
      const hB = this.world.heightAt(this.pos.x - ax * 1.1, this.pos.z - az * 1.1);
      const hL = this.world.heightAt(this.pos.x + az * 0.7, this.pos.z - ax * 0.7);
      const hR = this.world.heightAt(this.pos.x - az * 0.7, this.pos.z + ax * 0.7);
      // ridden: the camera hangs off this rig, so hold the body far flatter and
      // ease the roll in slowly instead of letting every bump throw the view
      const ridden = this.game.riding === this;
      const k = Math.min(1, dt * (ridden ? 2.4 : 4));
      const pitch = U.clamp(Math.atan2(hF - hB, 2.2) * (ridden ? 0.45 : 0.75), -0.5, 0.5);
      const roll = U.clamp(Math.atan2(hR - hL, 1.4) * (ridden ? 0.22 : 0.5), -0.4, 0.4);
      this.rig.group.rotation.x = U.lerp(this.rig.group.rotation.x, -pitch, k);
      this.rig.group.rotation.z = U.lerp(this.rig.group.rotation.z, roll, k);
    }
  }
  _detect(target) {
    if (this.distracted > 0) return false;
    const vis = this.game.world.isBlizzard ? 0.55 : 1;
    return this.pos.distanceTo(target.pos) < this.cfg.detect * vis;
  }
  update(dt, game) {
    this.stateT += dt;
    this.stunned = Math.max(0, this.stunned - dt);
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.attackCd = Math.max(0, this.attackCd - dt);
    this.attackT = Math.max(0, this.attackT - dt);
    this.combat = Math.max(0, this.combat - dt);
    this.distracted = Math.max(0, this.distracted - dt);
    if (this.dead) return;
    const p = game.player;
    const dToP = this.pos.distanceTo(p.pos);
    if (this.stunned > 0) {
      this.speedNow *= 0.9;
      this._ground(dt); this._face(dt);
      this._animate(dt);
      return;
    }
    switch (this.kind) {
      case 'wolf': this._wolfAI(dt, p, dToP); break;
      case 'elk': this._elkAI(dt, p, dToP); break;
      case 'poacher': this._poacherAI(dt, p, dToP); break;
      case 'tiger': this._tigerAI(dt, p, dToP); break;
      case 'monkey': this._monkeyAI(dt, p, dToP); break;
      case 'bear': this._bearAllyAI(dt, p, dToP); break;
      case 'boss': this._bossAI(dt, p, dToP); break;
    }
    this._face(dt);
    this._ground(dt);
    this.group.rotation.y = this.facing;
    this._animate(dt);
    // footprints
    this.footStep += this.speedNow * dt;
    if (this.footStep > 1.1) {
      this.footStep = 0;
      const side = Math.random() > 0.5 ? 0.55 : -0.55;
      const fx = this.pos.x + Math.cos(this.facing) * side;
      const fz = this.pos.z - Math.sin(this.facing) * side;
      const paw = this.kind === 'bear' || this.kind === 'boss';
      game.fx.footprint(fx, this.world.heightAt(fx, fz), fz, this.facing + U.rand(-0.15, 0.15), paw && this.radius > 0.9);
    }
  }
  _animate(dt) {
    // blizzards leave snow on the coat; every animal shakes it out once clear
    if (this._wasBlizzard === undefined) this._wasBlizzard = this.world.isBlizzard;
    if (this._wasBlizzard && !this.world.isBlizzard) this.shakeT = 1.3;
    this._wasBlizzard = this.world.isBlizzard;
    this.shakeT = Math.max(0, (this.shakeT || 0) - dt);
    const st = {
      attack: this.attackT,
      stalk: this.state === 'stalk',
      crouch: this.state === 'stalk',
      dance: this.danceT > 0,
      lookY: 0,
      shake: Math.min(1, this.shakeT * 1.4),
      pant: this.kind === 'tiger' || this.kind === 'wolf' || this.kind === 'bear' || this.kind === 'boss'
        ? U.clamp((Math.abs(this.speedNow) - 3) / 6, 0, 1) : 0,
      turn: this.turnAmt || 0,
      alert: this.state === 'chase' || this.state === 'stalk' || this.state === 'attack' || this.state === 'fight'
    };
    if (this.kind === 'monkey') { st.dance = this.danceT > 0; this.danceT = Math.max(0, (this.danceT || 0) - dt); }
    this.rig.animate(dt, Math.abs(this.speedNow), st);
  }

  /* ---------- behaviours ---------- */
  _wander(dt, speed) {
    this.wander.t -= dt;
    if (this.wander.t <= 0) {
      this.wander.t = U.rand(3, 7);
      const a = Math.random() * U.TAU, r = U.rand(6, 18);
      this.wander.x = U.clamp(this.pos.x + Math.cos(a) * r, -260, 260);
      this.wander.z = U.clamp(this.pos.z + Math.sin(a) * r, -260, 260);
    }
    this._move(dt, this.wander.x, this.wander.z, speed * 0.35);
  }
  _tooCloseToFire() {
    for (const f of this.world.fires) {
      if (!f.on) continue;
      if (Math.hypot(f.x - this.pos.x, f.z - this.pos.z) < 7.5) return f;
    }
    return null;
  }
  _wolfAI(dt, p, d) {
    const fire = this._tooCloseToFire();
    if (fire) {
      // wolves fear fire: back away
      this.state = 'flee';
      const a = Math.atan2(this.pos.x - fire.x, this.pos.z - fire.z);
      this._move(dt, this.pos.x + Math.sin(a) * 12, this.pos.z + Math.cos(a) * 12, this.cfg.run);
      return;
    }
    if (this.hp < this.maxHp * 0.3) {
      this.state = 'flee';
      const a = Math.atan2(this.pos.x - p.pos.x, this.pos.z - p.pos.z);
      this._move(dt, this.pos.x + Math.sin(a) * 25, this.pos.z + Math.cos(a) * 25, this.cfg.run);
      return;
    }
    if (d < this.cfg.detect && (this.combat > 0 || this._detect(p))) {
      if (d > 8) {
        this.state = 'stalk';
        // circle
        const a = Math.atan2(p.pos.x - this.pos.x, p.pos.z - this.pos.z) + Math.sin(this.stateT * 0.8) * 0.7;
        this._move(dt, p.pos.x - Math.sin(a) * 6, p.pos.z - Math.cos(a) * 6, this.cfg.speed * 0.8);
      } else if (d > 2.4) {
        this.state = 'chase';
        this._move(dt, p.pos.x, p.pos.z, this.cfg.run);
      } else {
        this.state = 'attack';
        this.speedNow *= 0.85;
        this.yawTarget = Math.atan2(p.pos.x - this.pos.x, p.pos.z - this.pos.z);
        if (this.attackCd <= 0) {
          this.attackCd = 1.5;
          this.attackT = 0.45;
          p.hurt(this.cfg.dmg, this);
          AUDIO.tone(320, 0.14, 'sawtooth', 0.09);
        }
      }
      return;
    }
    this.state = 'idle';
    if (this.combat <= 0) this.hostileStand = true;
    this._wander(dt, this.cfg.speed);
  }
  _elkAI(dt, p, d) {
    if (d < this.cfg.detect * 1.2) {
      this.state = 'flee';
      const a = Math.atan2(this.pos.x - p.pos.x, this.pos.z - p.pos.z) + Math.sin(this.stateT * 2) * 0.3;
      this._move(dt, this.pos.x + Math.sin(a) * 30, this.pos.z + Math.cos(a) * 30, this.cfg.run);
      return;
    }
    this.state = 'idle';
    this._wander(dt, this.cfg.speed * 0.5);
  }
  _poacherAI(dt, p, d) {
    if (d < this.cfg.detect && this.combat >= 0) {
      this.yawTarget = Math.atan2(p.pos.x - this.pos.x, p.pos.z - this.pos.z);
      if (d < 9) {
        this.state = 'retreat';
        const a = this.yawTarget + Math.PI;
        this._move(dt, this.pos.x + Math.sin(a) * 10, this.pos.z + Math.cos(a) * 10, this.cfg.run);
      } else {
        this.state = 'aim';
        this.speedNow *= 0.9;
        if (this.attackCd <= 0) {
          this.aimT = (this.aimT || 0) + dt;
          if (this.aimT > 0.9) {
            this.aimT = 0;
            this.attackCd = U.rand(1.6, 2.6);
            this.attackT = 0.3;
            this._shoot(p);
          }
        }
      }
      return;
    }
    this.state = 'idle';
    this._wander(dt, this.cfg.speed);
  }
  _shoot(p) {
    const from = new THREE.Vector3(); this.rig.armR.hand.getWorldPosition(from);
    const to = p.pos.clone().add(new THREE.Vector3(0, 1.2, 0));
    this.game.fx.tracer(from, to);
    AUDIO.noiseBurst(0.12, 1600, 1.2, 0.16);
    const hit = Math.random() < 0.55;
    if (hit) p.hurt(this.cfg.dmg, this);
  }
  _tigerAI(dt, p, d) {
    if (this.wounded) { this.speedNow = 0; this.state = 'downed'; return; }
    // with a rider on its back the tiger answers the reins, not the wolves
    if (this.game.riding === this) { this.state = 'ride'; return; }
    const target = this.game.nearestHostile(this.pos, 24);
    if (target && this.game.tigerFollowing) {
      this.state = 'fight';
      const td = this.pos.distanceTo(target.pos);
      if (td > 2.6) this._move(dt, target.pos.x, target.pos.z, this.cfg.run);
      else {
        this.yawTarget = Math.atan2(target.pos.x - this.pos.x, target.pos.z - this.pos.z);
        if (this.attackCd <= 0) {
          this.attackCd = 1.1; this.attackT = 0.4;
          target.hurtBy(this.cfg.dmg, this.game.player);
          AUDIO.roar(0.35);
        }
      }
      return;
    }
    // follow player
    const follow = this.game.riding === this ? false : true;
    if (follow) {
      const d2 = d;
      if (d2 > 3.4) {
        this.state = 'follow';
        this._move(dt, p.pos.x, p.pos.z, d2 > 12 ? this.cfg.run : this.cfg.speed);
      } else {
        this.state = 'idle';
        this.speedNow = U.lerp(this.speedNow, 0, Math.min(1, dt * 6));
        this.yawTarget = p.facing;
      }
    }
  }
  _monkeyAI(dt, p, d) {
    if (this.climbTask) { this._climbTask(dt); return; }
    // it pelted poachers with snow from your shoulder as readily as from the ground
    const target = this.game.nearestHostile(this.pos, 16);
    if (target && this.attackCd <= 0 && Math.random() < (this.riding ? 0.012 : 0.02)) {
      this.attackCd = 2.4;
      this.attackT = 0.3;
      this.game.fx.snowball(this.headPos, target.pos.clone().add(new THREE.Vector3(0, 1.0, 0)));
      target.distracted = 3.0;
      target.hurtBy(3, p);
      AUDIO.chitter();
    }
    if (this.riding) {
      this.state = 'ride';
      this.speedNow = 0;
      return;
    }
    if (d > 2.6) {
      this.state = 'follow';
      this._move(dt, p.pos.x, p.pos.z, d > 10 ? this.cfg.run : this.cfg.speed);
    } else {
      this.state = 'idle';
      this.speedNow = 0;
      this.danceT = this.danceT > 0 ? this.danceT : (Math.random() < 0.004 ? 2.2 : 0);
    }
  }
  startVentClimb(onDone) {
    const V = this.world.ventInfo;
    this.climbTask = { t: 0, from: this.pos.clone(), done: onDone };
    this.climbTarget = new THREE.Vector3(V.x + 3.0, V.y + 9.4, V.z + 0.3);
  }
  _climbTask(dt) {
    const c = this.climbTask;
    c.t += dt;
    const k = U.clamp(c.t / 4.2, 0, 1);
    // hop to the pipe, then climb
    const hop = Math.min(1, c.t / 0.8);
    const base = new THREE.Vector3(this.world.ventInfo.x + 3.0, this.world.ventInfo.y + 0.4, this.world.ventInfo.z + 1.2);
    const p = new THREE.Vector3().lerpVectors(c.from, base, hop);
    if (k > 0.2) {
      const up = U.clamp((c.t - 0.9) / 2.8, 0, 1);
      p.y = this.world.ventInfo.y + 0.4 + up * 9.0;
      p.x = THREE.MathUtils.lerp(base.x, base.x, up);
    }
    this.pos.copy(p);
    this.group.position.copy(p);
    this.facing = Math.atan2(-1, 0);
    this.group.rotation.y = this.facing;
    this.rig.animate(dt, 1.4, { climb: true });
    this.speedNow = 1.4;
    if (k >= 1) {
      this.climbTask = null;
      c.done && c.done();
    }
  }
  _bearAllyAI(dt, p, d) {
    const target = this.game.nearestHostile(this.pos, 26);
    if (target) {
      this.state = 'fight';
      const td = this.pos.distanceTo(target.pos);
      if (td > 3.2) this._move(dt, target.pos.x, target.pos.z, this.cfg.run);
      else {
        this.yawTarget = Math.atan2(target.pos.x - this.pos.x, target.pos.z - this.pos.z);
        if (this.attackCd <= 0) {
          this.attackCd = 1.6; this.attackT = 0.5;
          target.hurtBy(this.cfg.dmg, p);
          AUDIO.roar(0.5);
        }
      }
      return;
    }
    if (d > 4.5) { this.state = 'follow'; this._move(dt, p.pos.x, p.pos.z, d > 14 ? this.cfg.run : this.cfg.speed); }
    else { this.state = 'idle'; this.speedNow = 0; this.yawTarget = p.facing; }
  }
  /* ---------- boss: spectacled bear ---------- */
  _bossAI(dt, p, d) {
    const B = this.game.bossArena;
    if (this.taming) {
      this.state = 'tamed';
      this.speedNow = 0;
      this.yawTarget = Math.atan2(p.pos.x - this.pos.x, p.pos.z - this.pos.z);
      this.rig.animate(dt, 0, {});
      return;
    }
    if (!this.awake) {
      this.state = 'sleep';
      this.speedNow = 0;
      this.rig.animate(dt, 0, {});
      this.rig.group.position.y = this.pos.y - 0.35;
      this.rig.body.rotation.z = 0.25;
      return;
    }
    this.rig.body.rotation.z = 0;
    this.stateT = this.stateT;
    if (this.state === 'climb' || this.state === 'leap') {
      this._bossClimb(dt, p);
      return;
    }
    if (this.stunned > 0.2) { this.state = 'stagger'; this.speedNow *= 0.8; return; }
    if (d > 4.2) {
      // choose a climb ambush now and then
      if (this.attackCd <= 0 && this.climbCd <= 0 && d > 12 && Math.random() < 0.012) {
        this.state = 'climb';
        this.stateT = 0;
        this.climbTarget = new THREE.Vector3(
          U.clamp(this.pos.x + U.rand(-8, 8), B.x - B.r, B.x + B.r),
          this.world.heightAt(B.x, B.z) + 5.2,
          U.clamp(this.pos.z + U.rand(-8, 8), B.z - B.r, B.z + B.r)
        );
        AUDIO.roar(1);
        return;
      }
      this.state = 'chase';
      this._move(dt, p.pos.x, p.pos.z, this.cfg.run);
    } else {
      this.state = 'attack';
      this.yawTarget = Math.atan2(p.pos.x - this.pos.x, p.pos.z - this.pos.z);
      if (this.attackCd <= 0) {
        this.attackCd = 1.9;
        this.attackT = 0.55;
        this.rig.group.rotation.x = 0;
        this.rearT = 0.7;
        p.hurt(this.cfg.dmg, this);
        AUDIO.roar(0.9);
      }
    }
  }
  _bossClimb(dt, p) {
    this.climbCd = Math.max(0, this.climbCd - dt);
    this.attackCd = Math.max(0, this.attackCd - dt);
    if (this.state === 'climb') {
      const k = Math.min(1, this.stateT / 2.2);
      this.pos.lerp(this.climbTarget, Math.min(1, dt * 2.2));
      this.pos.y = U.lerp(this.pos.y, this.climbTarget.y, Math.min(1, dt * 3));
      this.group.position.copy(this.pos);
      this.rig.animate(dt, 1.2, { climb: true });
      if (k >= 1 && this.stateT > 2.4) {
        this.state = 'leap';
        this.stateT = 0;
        this.leapFrom = this.pos.clone();
        this.leapTo = p.pos.clone();
        AUDIO.roar(1.2);
      }
    } else {
      const k = Math.min(1, this.stateT / 0.85);
      this.pos.lerpVectors(this.leapFrom, this.leapTo, k);
      this.pos.y = THREE.MathUtils.lerp(this.leapFrom.y, this.leapTo.y + 0.2, k * k);
      this.group.position.copy(this.pos);
      this.rig.animate(dt, 2, {});
      if (k >= 1) {
        this.state = 'attack';
        this.stateT = 0;
        this.climbCd = 9;
        this.stunned = 0.9;   // landing recovery
        this.game.shake(0.7);
        AUDIO.roar(1.1);
        if (this.pos.distanceTo(p.pos) < 5.5) p.hurt(this.cfg.dmg * 1.25, this);
        this.game.fx.impact(this.pos.clone());
      }
    }
  }
  /* boss damage hook: head blows stun */
  bossHit(n, atHead) {
    this.takeBossDamage(n, atHead);
  }
  takeBossDamage(n, atHead) {
    if (!this.awake) { this.awake = true; this.state = 'chase'; AUDIO.roar(1.4); }
    this.hp -= n * (atHead ? 1.35 : 1);
    this.hurtT = 0.3;
    this.stunned = atHead ? 1.5 : 0.4;
    this.climbCd = Math.max(this.climbCd || 0, 0.6);
    this.attackT = 0;
    this.combat = 10;
    this.game.fx.hitBurst(atHead ? this.headPos : this.pos.clone().add(new THREE.Vector3(0, 1, 0)), atHead ? 2.2 : 1.2);
    AUDIO.tone(120, 0.16, 'square', 0.08);
    if (this.hp <= 0) {
      this.hp = 0;
      this.ko = true;
      this.awake = false;
      this.state = 'ko';
      this.stunned = 999;
      this.game.onBossKO();
    }
  }
}

/* ============================================================
   AI world manager
   ============================================================ */
class AIWorld {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.agents = [];
    this.wolves = [];
    this.elks = [];
    this.poachers = [];
    this.tiger = null;
    this.monkey = null;
    this.bear = null;
    this.boss = null;
    this.spawnTimer = 6;
    this.maxWolves = 6;
  }
  add(agent) {
    this.agents.push(agent);
    this.world.scene.add(agent.group);
    if (agent.kind === 'wolf') this.wolves.push(agent);
    if (agent.kind === 'elk') this.elks.push(agent);
    if (agent.kind === 'poacher') this.poachers.push(agent);
    return agent;
  }
  spawnWolf(x, z, opts) {
    const a = this.add(new Agent(this.game, makeWolf(), 'wolf', x, z, opts));
    return a;
  }
  spawnElk(x, z) {
    return this.add(new Agent(this.game, makeElk(), 'elk', x, z));
  }
  spawnPoacher(x, z) {
    return this.add(new Agent(this.game, makePoacher(), 'poacher', x, z));
  }
  giveTiger() {
    if (this.tiger) return this.tiger;
    const p = this.game.player;
    this.tiger = this.add(new Agent(this.game, makeTiger(), 'tiger',
      p.pos.x + 2.4, p.pos.z - 1.5));
    this.tiger.friendly = true;
    this.tiger.hostile = false;
    return this.tiger;
  }
  giveMonkey() {
    if (this.monkey) return this.monkey;
    const p = this.game.player;
    this.monkey = this.add(new Agent(this.game, makeMonkey(), 'monkey', p.pos.x - 1, p.pos.z - 1));
    this.monkey.friendly = true;
    this.monkey.hostile = false;
    return this.monkey;
  }
  giveBear() {
    if (this.bear) return this.bear;
    const p = this.game.player;
    this.bear = this.add(new Agent(this.game, makeBear(), 'bear', p.pos.x + 3, p.pos.z + 1));
    this.bear.friendly = true;
    this.bear.hostile = false;
    return this.bear;
  }
  spawnBoss() {
    if (this.boss) return this.boss;
    const B = this.game.bossArena;
    const b = this.add(new Agent(this.game, makeBear(), 'boss', B.x, B.z + 4));
    b.cfg = Object.assign({}, AI_DEFAULTS.boss);
    b.hp = b.maxHp = b.cfg.hp;
    b.radius = 1.6;
    b.hostile = true;
    b.awake = false;
    b.rig.scale = 1.7;
    b.group.scale.setScalar(1.35);
    b.rig.body.position.y -= 0.3;
    this.boss = b;
    return b;
  }
  nearestHostile(pos, maxD) {
    let best = null, bd = maxD;
    for (const a of this.agents) {
      if (a.dead || !a.hostile) continue;
      if (a.kind === 'boss' && !a.awake) continue;
      const d = a.pos.distanceTo(pos);
      if (d < bd) { bd = d; best = a; }
    }
    return best;
  }
  hostilesNear(pos, maxD) {
    return this.agents.filter(a => !a.dead && a.hostile && a.pos.distanceTo(pos) < maxD);
  }
  companion(kind) {
    if (kind === 'tiger') return this.tiger;
    if (kind === 'monkey') return this.monkey;
    if (kind === 'bear') return this.bear;
    return null;
  }
  update(dt) {
    for (const a of this.agents) a.update(dt, this.game);
    // riding: place monkey on shoulder / tiger back
    if (this.monkey && !this.monkey.climbTask) {
      if (this.game.riding && this.game.riding === this.tiger) {
        const v = new THREE.Vector3(0, 1.60, -0.74).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.tiger.facing);
        this.monkey.pos.copy(this.tiger.pos).add(v);
        this.monkey.group.position.copy(this.monkey.pos);
        this.monkey.group.rotation.y = this.tiger.facing;
        this.monkey.rig.animate(dt, 0, {});
      } else if (this.monkey.riding) {
        const v = new THREE.Vector3(0.34, 1.32, -0.06).applyAxisAngle(new THREE.Vector3(0, 1, 0), this.game.player.facing);
        this.monkey.pos.copy(this.game.player.pos).add(v);
        this.monkey.group.position.copy(this.monkey.pos);
        this.monkey.group.rotation.y = this.game.player.facing;
        this.monkey.rig.animate(dt, 0, { dance: this.monkey.danceT > 0 });
        this.monkey.danceT = Math.max(0, (this.monkey.danceT || 0) - dt);
      }
    }
    // respawn wildlife
    this.spawnTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnTimer = U.rand(14, 22);
      const alive = this.wolves.filter(w => !w.dead).length;
      if (alive < this.maxWolves) {
        const p = this.game.player;
        const a = Math.random() * U.TAU, r = U.rand(70, 110);
        const x = U.clamp(p.pos.x + Math.cos(a) * r, -270, 270);
        const z = U.clamp(p.pos.z + Math.sin(a) * r, -270, 270);
        if (Math.abs(x - p.pos.x) + Math.abs(z - p.pos.z) > 40) this.spawnWolf(x, z);
      }
      if (Math.random() < 0.55) {
        const p = this.game.player;
        const a = Math.random() * U.TAU, r = U.rand(60, 120);
        this.spawnElk(U.clamp(p.pos.x + Math.cos(a) * r, -270, 270), U.clamp(p.pos.z + Math.sin(a) * r, -270, 270));
      }
    }
    // clean up dead agents after a while
    for (let i = this.agents.length - 1; i >= 0; i--) {
      const a = this.agents[i];
      if (a.dead && a.kind === 'elk') {
        a.deadT += dt;
        if (a.deadT > 30) {
          this.world.scene.remove(a.group);
          this.agents.splice(i, 1);
          const k = this.elks.indexOf(a); if (k >= 0) this.elks.splice(k, 1);
        }
      }
    }
  }
}
