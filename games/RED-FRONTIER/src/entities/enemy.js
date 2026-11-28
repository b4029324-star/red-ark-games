import * as THREE from 'three';
import { Character } from './character.js';
import { terrainHeight } from '../world/terrain.js';
import { moveEntity, losClear } from '../core/collision.js';
import { clamp, damp, dampAngle, rand } from '../core/util.js';

const TYPES = {
  bandit: {
    health: 70, speed: 3.2, damage: 9, range: 34, accuracy: 0.62, coats: [0x5a3b24, 0x3f3226, 0x6b4226, 0x463a2c],
    hats: [0x241a12, 0x2f2418, 0x1c1410], reward: 25,
  },
  lawman: {
    health: 85, speed: 3.4, damage: 11, range: 38, accuracy: 0.7, coats: [0x2f3a4a, 0x39424f], hats: [0x1a1a1e], reward: 40,
  },
  boone: {
    health: 320, speed: 3.9, damage: 16, range: 44, accuracy: 0.78, coats: [0x1e1a17], hats: [0x0e0c0a], reward: 500, boss: true,
  },
};

const tmpV = new THREE.Vector3();

function raySphere(origin, dir, center, radius) {
  const ox = origin.x - center.x, oy = origin.y - center.y, oz = origin.z - center.z;
  const b = ox * dir.x + oy * dir.y + oz * dir.z;
  const c = ox * ox + oy * oy + oz * oz - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return null;
  const t = -b - Math.sqrt(disc);
  return t > 0 ? t : null;
}

export class Enemy {
  constructor(world, opts = {}) {
    const {
      x = 0, z = 0, type = 'bandit', name = 'OUTLAW', patrol = null, facing = 0,
      gangId = null, gangName = '', reward = null, coat = null, hat = null, bandana = null,
    } = opts;
    this.world = world;
    this.type = type;
    this.def = TYPES[type] || TYPES.bandit;
    this.name = name;
    this.health = this.def.health;
    this.maxHealth = this.def.health;
    this.alive = true;
    this.deadT = 0;
    this.state = 'idle';
    this.alertT = 0;
    this.fireCd = rand(0.6, 2.2);
    this.strafe = Math.random() < 0.5 ? 1 : -1;
    this.strafeT = rand(1, 3);
    this.pos = new THREE.Vector3(x, terrainHeight(x, z), z);
    this.yaw = facing;
    this.speed = 0;
    this.hurtT = 0;
    this.lastSeen = new THREE.Vector3(x, 0, z);
    this.patrol = patrol;
    this.patrolIdx = 0;
    this.waitT = rand(0.5, 3);
    this.aimPitch = 0;
    this.shootAnim = 0;
    this.gangId = gangId;
    this.gangName = gangName;
    this.reward = reward ?? this.def.reward;
    this.hunter = false;

    const coatPick = coat ?? this.def.coats[Math.floor(Math.random() * this.def.coats.length)];
    const hatPick = hat ?? this.def.hats[Math.floor(Math.random() * this.def.hats.length)];
    const bandanaPick = bandana ?? (type === 'boone' ? 0x1a1a1a : [0x8a2f24, 0x4a4238, 0x6b2f22][Math.floor(Math.random() * 3)]);
    this.char = new Character({
      coat: coatPick, hat: hatPick, shirt: 0x8a7a62, pants: 0x3a352d,
      skin: [0xc99a6b, 0xa9764f, 0x8a5a3b][Math.floor(Math.random() * 3)],
      bandana: bandanaPick,
      badge: type === 'lawman',
      scale: type === 'boone' ? 1.06 : 1,
      weapon: gangId || type === 'boone' ? 'rifle' : 'revolver',
    });
    if (gangName) this.char.name = gangName;
    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;
    world.scene.add(this.char.root);
    this.baseY = this.pos.y;
  }

  get position() { return this.pos; }

  rayTest(origin, dir, maxDist) {
    if (!this.alive) return null;
    const p = this.pos;
    const headY = p.y + 1.66;
    const chestY = p.y + 1.24;
    const hipY = p.y + 0.85;
    const head = raySphere(origin, dir, tmpV.set(p.x, headY, p.z), 0.23);
    const chest = raySphere(origin, dir, tmpV.set(p.x, chestY, p.z), 0.36);
    const hips = raySphere(origin, dir, tmpV.set(p.x, hipY, p.z), 0.32);
    let best = null, isHead = false;
    for (const [t, h] of [[head, true], [chest, false], [hips, false]]) {
      if (t !== null && t <= maxDist && (best === null || t < best)) { best = t; isHead = h; }
    }
    return best === null ? null : { t: best, head: isHead };
  }

  damage(amount, head, dir, player) {
    if (!this.alive) return;
    this.health -= head ? amount * 2.6 : amount;
    this.hurtT = 0.35;
    this.state = 'combat';
    this.alertT = 12;
    this.lastSeen.copy(player.pos);
    this.fireCd = Math.max(this.fireCd, 0.35);
    if (this.health <= 0) this.die(dir);
  }

  die(dir) {
    this.alive = false;
    this.state = 'dead';
    this.deadT = 0;
    this.speed = 0;
    this.char.deadT = 0;
    if (dir) {
      this.pos.x += dir.x * 0.35;
      this.pos.z += dir.z * 0.35;
    }
  }

  alert(player) {
    if (!this.alive) return;
    if (this.state !== 'combat') {
      this.state = 'alert';
      this.alertT = 1.0;
      this.lastSeen.copy(player.pos);
    }
  }

  update(dt, game) {
    const player = game.player;
    if (!this.alive) {
      this.deadT += dt;
      this.char.update(dt, { dead: true });
      this.char.root.position.copy(this.pos);
      return;
    }
    this.hurtT = Math.max(0, this.hurtT - dt);
    const p = this.pos;
    const eyeY = p.y + 1.55;
    const dx = player.pos.x - p.x;
    const dz = player.pos.z - p.z;
    const dist = Math.hypot(dx, dz);
    const canSee = dist < this.def.range + 14 && losClear(p.x, eyeY, p.z, player.pos.x, player.pos.y + 1.5, player.pos.z, this.world) && !player.dead;

    if (canSee && dist < this.def.range) this.lastSeen.copy(player.pos);

    switch (this.state) {
      case 'idle':
        this.speed = damp(this.speed, 0, 8, dt);
        if (canSee && dist < this.def.range) { this.state = 'alert'; this.alertT = 0.7; }
        else if (this.patrol) this.state = 'patrol';
        break;
      case 'patrol': {
        if (canSee && dist < this.def.range) { this.state = 'alert'; this.alertT = 0.65; break; }
        if (!this.patrol) { this.state = 'idle'; break; }
        const wp = this.patrol[this.patrolIdx];
        const wdx = wp.x - p.x, wdz = wp.z - p.z;
        const wd = Math.hypot(wdx, wdz);
        if (wd < 2) {
          this.waitT -= dt;
          this.speed = damp(this.speed, 0, 6, dt);
          if (this.waitT <= 0) {
            this.patrolIdx = (this.patrolIdx + 1) % this.patrol.length;
            this.waitT = rand(1.5, 4.5);
          }
        } else {
          const ty = Math.atan2(wdx, wdz);
          this.yaw = dampAngle(this.yaw, ty, 4, dt);
          this.speed = damp(this.speed, 1.6, 4, dt);
          moveEntity(p, Math.sin(this.yaw) * this.speed * dt, Math.cos(this.yaw) * this.speed * dt, 0.45, this.world);
        }
        break;
      }
      case 'alert': {
        this.alertT -= dt;
        this.speed = damp(this.speed, 0, 8, dt);
        const ty = Math.atan2(dx, dz);
        this.yaw = dampAngle(this.yaw, ty, 8, dt);
        if (this.alertT <= 0) { this.state = 'combat'; this.fireCd = rand(0.4, 1.0); }
        break;
      }
      case 'combat': {
        this.speed = damp(this.speed, 0, 10, dt);
        const face = Math.atan2(dx, dz);
        this.yaw = dampAngle(this.yaw, face, 7, dt);
        if (dist > 2.5) {
          this.strafeT -= dt;
          if (this.strafeT <= 0) { this.strafe *= -1; this.strafeT = rand(1.2, 2.8); }
          // close in if too far, back off if too close
          const radial = dist > 16 ? 1 : dist < 7 ? -0.7 : 0;
          const mx = Math.sin(this.yaw) * radial + Math.cos(this.yaw) * this.strafe * 0.55;
          const mz = Math.cos(this.yaw) * radial - Math.sin(this.yaw) * this.strafe * 0.55;
          const ml = Math.hypot(mx, mz) || 1;
          const step = this.def.speed * (this.def.boss ? 0.7 : 0.5) * dt;
          moveEntity(p, (mx / ml) * step, (mz / ml) * step, 0.45, this.world);
        }
        if (!canSee) {
          this.alertT -= dt;
          if (this.alertT <= 0) {
            // search toward last known position
            const ldx = this.lastSeen.x - p.x, ldz = this.lastSeen.z - p.z;
            const ld = Math.hypot(ldx, ldz);
            if (ld > 2) {
              const ty = Math.atan2(ldx, ldz);
              this.yaw = dampAngle(this.yaw, ty, 4, dt);
              moveEntity(p, Math.sin(this.yaw) * 2.6 * dt, Math.cos(this.yaw) * 2.6 * dt, 0.45, this.world);
              this.speed = 2.6;
            } else if (this.alertT < -6) {
              this.state = this.patrol ? 'patrol' : 'idle';
            }
          }
        } else {
          this.alertT = 6;
          this.fireCd -= dt;
          if (this.fireCd <= 0 && dist < this.def.range) {
            this.shoot(game);
            this.fireCd = rand(1.1, 2.4) * (this.def.boss ? 0.7 : 1);
          }
        }
        if (player.dead) this.state = 'idle';
        break;
      }
    }

    // gravity to terrain
    p.y = terrainHeight(p.x, p.z);
    this.char.root.position.copy(p);
    this.char.root.rotation.y = this.yaw;
    const aimAt = this.state === 'combat' || this.state === 'alert';
    this.aimPitch = aimAt ? clamp(-Math.atan2((player.pos.y + 1.3) - (p.y + 1.55), Math.max(1, dist)), -0.6, 0.5) : 0;
    this.char.update(dt, {
      speed: this.speed,
      aiming: aimAt,
      aimPitch: this.aimPitch,
      dead: false,
      hurt: this.hurtT,
    });
    if (this.shootAnim > 0) this.shootAnim -= dt;
    this.char.recoil = Math.max(0, this.shootAnim);
  }

  shoot(game) {
    const player = game.player;
    // Pick the closest target: the player or one of their gang riders.
    let victim = player;
    let victimDist = this.pos.distanceTo(player.pos);
    for (const ally of game.playerGang?.members || []) {
      if (!ally.alive) continue;
      const d = this.pos.distanceTo(ally.pos);
      if (d < victimDist && d < this.def.range + 6) { victim = ally; victimDist = d; }
    }
    const from = this.char.muzzleWorld(new THREE.Vector3());
    if (from.y < this.pos.y + 0.7) from.set(this.pos.x, this.pos.y + 1.42, this.pos.z);
    const to = new THREE.Vector3(victim.pos.x, victim.pos.y + (victim.mounted ? 1.7 : 1.15) - (victim.crouch || 0) * 0.3, victim.pos.z);
    const dir = to.clone().sub(from).normalize();
    const dist = to.distanceTo(from);
    const moving = (victim.speed || 0) > 3 ? 0.05 : 0.018;
    const crouch = (victim.crouch || 0) * 0.02;
    const spread = (1 - this.def.accuracy) * 0.12 + dist * 0.0018 + moving + crouch;
    dir.x += (Math.random() - 0.5) * spread;
    dir.y += (Math.random() - 0.5) * spread * 0.7;
    dir.z += (Math.random() - 0.5) * spread;
    unitize(dir);

    game.particles.flash(from);
    game.particles.tracer(from, to, 0xffbe72);
    game.audio.gunshot('revolver');
    this.shootAnim = 1;

    // did it connect?
    const end = from.clone().addScaledVector(dir, Math.min(dist, this.def.range) + 4);
    const clear = losClear(from.x, from.y, from.z, end.x, end.y, end.z, this.world);
    const aimDot = dir.dot(to.clone().sub(from).normalize());
    if (clear && aimDot > 1 - spread * 1.4 - 0.02) {
      const dmg = this.def.damage * (0.75 + Math.random() * 0.5) * (dist > 26 ? 0.8 : 1);
      victim.hurt(dmg, this.pos);
    }
    game.onEnemyShot?.(this);
  }
}

function unitize(v) { const l = v.length() || 1; v.x /= l; v.y /= l; v.z /= l; return v; }

export function spawnEnemy(world, opts) {
  return new Enemy(world, opts);
}
