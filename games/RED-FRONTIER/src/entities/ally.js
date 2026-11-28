import * as THREE from 'three';
import { Character } from './character.js';
import { terrainHeight } from '../world/terrain.js';
import { moveEntity } from '../core/collision.js';
import { clamp, damp, dampAngle, rand } from '../core/util.js';

const NAMES = ['ELI CARTER', 'JUNO REYES', 'SILAS BOONE', 'MABEL KANE', 'OTTIS VANCE', 'RUTH DELANEY', 'WADE HOLLIS', 'CASS MORROW'];

/** A rider in the player's own gang: follows, takes cover behind the boss, shoots hostiles. */
export class Ally {
  constructor(world, opts = {}) {
    this.world = world;
    this.name = opts.name || NAMES[Math.floor(Math.random() * NAMES.length)];
    this.displayName = this.name;
    this.slot = opts.slot || 0;
    this.pos = new THREE.Vector3(opts.x || 0, 0, opts.z || 0);
    this.pos.y = terrainHeight(this.pos.x, this.pos.z);
    this.yaw = opts.facing || 0;
    this.health = 140;
    this.maxHealth = 140;
    this.alive = true;
    this.dead = false;
    this.speed = 0;
    this.fireCd = rand(0.7, 1.6);
    this.hurtT = 0;
    this.aimPitch = 0;
    this.target = null;
    this.mounted = false;
    this.crouch = 0;
    this.char = new Character({
      coat: opts.coat ?? 0x4a3a28,
      hat: opts.hat ?? 0x2f2418,
      shirt: 0xbfae8c,
      pants: 0x3a352d,
      bandana: opts.color ?? 0x9c3327,
      skin: [0xc99a6b, 0xa9764f, 0x8a5a3b][Math.floor(Math.random() * 3)],
      weapon: 'rifle',
    });
    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;
    world.scene.add(this.char.root);
  }

  hurt(amount) {
    if (!this.alive) return;
    this.health = Math.max(0, this.health - amount);
    this.hurtT = 6;
    if (this.health <= 0) {
      this.alive = false;
      this.dead = true;
      this.speed = 0;
    }
  }

  formationPoint(player) {
    const yaw = player.char.root.rotation.y;
    const side = this.slot % 2 === 0 ? 1 : -1;
    const rank = 1 + Math.floor(this.slot / 2) * 0.65;
    const fx = Math.sin(yaw), fz = Math.cos(yaw);
    const rx = Math.cos(yaw), rz = -Math.sin(yaw);
    return {
      x: player.pos.x - fx * (2.6 * rank) + rx * (1.9 * side),
      z: player.pos.z - fz * (2.6 * rank) + rz * (1.9 * side),
    };
  }

  shoot(game, target) {
    const from = this.char.muzzleWorld(new THREE.Vector3());
    const to = new THREE.Vector3(target.pos.x, target.pos.y + 1.15, target.pos.z);
    game.particles.flash(from);
    game.particles.tracer(from, to, 0xffe2b0);
    game.audio.gunshot('rifle');
    this.char.recoil = 1;
    const dir = to.clone().sub(from).normalize();
    if (Math.random() < 0.72) {
      target.damage(24 + rand(-5, 9), false, dir, game.player);
      game.particles.blood(to, dir, 5);
    }
    this.fireCd = rand(1.25, 2.2);
  }

  update(dt, game) {
    const p = game.player;
    if (!this.alive) {
      this.char.update(dt, { dead: true });
      this.char.root.position.copy(this.pos);
      this.char.root.rotation.y = this.yaw;
      return;
    }
    this.hurtT = Math.max(0, this.hurtT - dt);

    let target = null;
    let targetDist = 32;
    for (const e of game.enemies) {
      if (!e.alive) continue;
      const d = this.pos.distanceTo(e.pos);
      if (d < targetDist) { targetDist = d; target = e; }
    }
    this.target = target;
    const pd = Math.hypot(p.pos.x - this.pos.x, p.pos.z - this.pos.z);
    const engaged = target && targetDist < 28 && pd < 36;
    let speed = 0;
    let moving = false;

    if (pd > 46) {
      // Never leave the boss behind; rejoin at a canter.
      const f = this.formationPoint(p);
      const a = Math.random() * Math.PI * 2;
      this.pos.set(f.x + Math.cos(a) * 2, 0, f.z + Math.sin(a) * 2);
      this.pos.y = terrainHeight(this.pos.x, this.pos.z);
      this.speed = 0;
      speed = 0;
    } else if (engaged) {
      const dx = target.pos.x - this.pos.x, dz = target.pos.z - this.pos.z;
      const ty = Math.atan2(dx, dz);
      this.yaw = dampAngle(this.yaw, ty, 8, dt);
      if (pd > 8 && targetDist > 19) {
        const step = 2.2 * dt;
        moveEntity(this.pos, Math.sin(this.yaw) * step, Math.cos(this.yaw) * step, 0.42, this.world);
        speed = 2.2;
        moving = true;
      }
      this.fireCd -= dt;
      if (this.fireCd <= 0) this.shoot(game, target);
    } else {
      const f = this.formationPoint(p);
      const dx = f.x - this.pos.x, dz = f.z - this.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 0.9) {
        const ty = Math.atan2(dx, dz);
        this.yaw = dampAngle(this.yaw, ty, 6, dt);
        const step = Math.min(d, 3.6 * dt);
        moveEntity(this.pos, Math.sin(this.yaw) * step, Math.cos(this.yaw) * step, 0.42, this.world);
        speed = 3.6;
        moving = true;
      }
    }
    this.speed = damp(this.speed, moving ? speed : 0, 8, dt);
    this.pos.y = terrainHeight(this.pos.x, this.pos.z);
    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;
    this.aimPitch = engaged
      ? clamp(-Math.atan2((target.pos.y + 1.2) - (this.pos.y + 1.5), Math.max(1, targetDist)), -0.6, 0.4)
      : 0;
    this.char.update(dt, {
      speed: this.speed,
      aiming: engaged,
      aimPitch: this.aimPitch,
      hurt: this.hurtT,
    });
    if (this.char.recoil > 0) this.char.recoil = Math.max(0, this.char.recoil - dt * 5);
  }

  dispose(world) {
    world.scene.remove(this.char.root);
  }
}