import * as THREE from 'three';
import { Character } from './character.js';
import { terrainHeight } from '../world/terrain.js';
import { moveEntity, losClear } from '../core/collision.js';
import { dampAngle, rand } from '../core/util.js';

const SKIN = [0xc99a6b, 0xa9764f, 0x8a5a3b, 0xd8ab84, 0x6f4630];

export const TOWN_NAMES = [
  'ABE', 'CORA', 'HANK', 'MABEL', 'SILAS', 'EDITH', 'JONAH', 'RUTH', 'CLAY', 'DOLLY',
  'EZRA', 'HATTIE', 'MILO', 'NORA', 'OSCAR', 'PEARL', 'RUFUS', 'SADIE', 'WALT', 'WINNIE',
];

export const FOLK_CLOTHES = [
  { coat: 0x6b5a42, shirt: 0xcfc0a2, hat: 0x3a2c1e, pants: 0x46403a },
  { coat: 0x4a5a4a, shirt: 0xb8b096, hat: 0x2c2a24, pants: 0x3a3a34 },
  { coat: 0x7a4a34, shirt: 0xd8c8aa, hat: 0x4a3828, pants: 0x4a3a2c },
  { coat: 0x3a4a5a, shirt: 0xc0c4b8, hat: 0x24282e, pants: 0x30343a },
  { coat: 0x8a7454, shirt: 0xe0d6be, hat: 0x5a4a34, pants: 0x50483a },
  { coat: 0x5a3a3a, shirt: 0xcabca4, hat: 0x2a1e1a, pants: 0x3c3430 },
];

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

export class NPC {
  constructor(world, opts = {}) {
    const {
      x = 0, z = 0, rot = 0, name = 'TOWNSFOLK', town = null, shop = null, homeRadius = 7,
      clothes = FOLK_CLOTHES[0], stationary = false, badge = false, title = '',
      job = null, jobYaw = rot, route = null, guardProp = null, armed = false,
    } = opts;
    this.world = world;
    this.name = name;
    this.town = town;
    this.shop = shop;
    this.title = title;
    this.stationary = stationary || !!shop;
    this.homeRadius = homeRadius;
    this.isNPC = true;
    this.civilian = true;
    this.pos = new THREE.Vector3(x, terrainHeight(x, z), z);
    this.home = new THREE.Vector2(x, z);
    this.yaw = rot;
    this.speed = 0;
    this.health = 45;
    this.maxHealth = 45;
    this.alive = true;
    this.deadT = 0;
    this.hurtT = 0;
    this.fleeT = 0;
    this.wanderT = rand(1.5, 5);
    this.target = null;
    this.state = 'idle';
    this.talkT = 0;
    this.job = job;
    this.homeJob = job;
    this.jobYaw = jobYaw;
    this.route = route ? route.map(([rx, rz]) => new THREE.Vector2(rx, rz)) : null;
    this.routeIdx = 0;
    this.routePause = 0;
    this.actionT = rand(0, 8);
    this.guardProp = guardProp;
    this.homeowner = !!guardProp;
    this.warning = false;
    this.hostile = false;
    this.warnT = 0;
    this.outT = 0;
    this.fireCd = 0;

    this.char = new Character({
      coat: clothes.coat, shirt: clothes.shirt, hat: clothes.hat, pants: clothes.pants,
      bandana: clothes.bandana ?? 0x7a5a3a,
      skin: SKIN[Math.floor(Math.random() * SKIN.length)],
      gun: armed || !!guardProp, badge, coatTail: true,
    });
    this.armed = !!(armed || guardProp);
    if (this.char.gun) this.char.gun.visible = false;
    this.tool = this.makeTool(job);
    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;
    // Townsfolk are many; keep their shadows off so draw calls stay sane.
    this.char.root.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    world.scene.add(this.char.root);
  }

  makeTool(job) {
    if (!job || job === 'sit') return null;
    const woodMat = new THREE.MeshStandardMaterial({ color: 0x7a5a34, roughness: 0.9 });
    const ironMat = new THREE.MeshStandardMaterial({ color: 0x3c3a34, roughness: 0.55, metalness: 0.6 });
    const clothMat = new THREE.MeshStandardMaterial({ color: 0x9a7a4a, roughness: 1 });
    const g = new THREE.Group();
    if (job === 'hammer') {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.04, 0.55, 6), woodMat);
      handle.position.y = -0.3;
      const head = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.12), ironMat);
      head.position.y = -0.57;
      g.add(handle, head);
      this.char.arms[1].hand.add(g);
    } else if (job === 'sweep') {
      const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.1, 6), woodMat);
      handle.position.y = -0.58;
      const brush = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.12, 0.18), clothMat);
      brush.position.y = -1.15;
      g.add(handle, brush);
      this.char.arms[1].hand.add(g);
    } else if (job === 'saw') {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.22, 0.08), woodMat);
      handle.position.y = -0.16;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.62, 0.16), ironMat);
      blade.position.y = -0.58;
      g.add(handle, blade);
      this.char.arms[1].hand.add(g);
    } else if (job === 'carry') {
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.45, 0.48), woodMat);
      crate.position.set(0, 0.1, 0.42);
      crate.castShadow = false;
      g.add(crate);
      this.char.torso.add(g);
    } else if (job === 'sack') {
      const sack = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.6, 0.34), clothMat);
      sack.position.set(0.14, 0.35, -0.28);
      sack.rotation.z = 0.3;
      g.add(sack);
      this.char.torso.add(g);
    }
    g.traverse((o) => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
    return g;
  }

  update(dt, game) {
    if (!this.alive) {
      this.deadT += dt;
      this.char.update(dt, { dead: true });
      this.char.root.position.copy(this.pos);
      this.char.root.rotation.y = this.yaw;
      return;
    }
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.fleeT = Math.max(0, this.fleeT - dt);
    const p = game.player;
    const dx = p.pos.x - this.pos.x, dz = p.pos.z - this.pos.z;
    const pd = Math.hypot(dx, dz);
    let speed = 0;

    if (this.hostile) {
      this.updateCombat(dt, game, dx, dz, pd);
      return;
    }
    if (this.warning) {
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 6, dt);
      this.char.update(dt, { speed: 0, hurt: this.hurtT });
      this.char.root.position.copy(this.pos);
      this.char.root.rotation.y = this.yaw;
      return;
    }
    if (this.job) {
      this.updateJob(dt, game, dx, dz, pd);
      return;
    }

    if (this.shop) {
      // shopkeepers hold their post and turn to face whoever walks in
      if (pd < 8) this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 5, dt);
    } else if ((this.fleeT > 0 || this.state === 'flee') && pd < 40) {
      this.state = 'flee';
      const away = Math.atan2(-dx, -dz);
      this.yaw = dampAngle(this.yaw, away, 7, dt);
      speed = 4.3;
      moveEntity(this.pos, Math.sin(this.yaw) * speed * dt, Math.cos(this.yaw) * speed * dt, 0.4, this.world);
      if (pd > 34) { this.state = 'idle'; }
    } else if (pd < 3.4) {
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 4, dt);
    } else {
      this.wanderT -= dt;
      if (this.wanderT <= 0) {
        this.wanderT = rand(3, 8);
        if (!this.stationary && Math.random() < 0.65) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.random() * this.homeRadius;
          this.target = new THREE.Vector2(this.home.x + Math.sin(a) * r, this.home.y + Math.cos(a) * r);
        } else {
          this.target = null;
        }
      }
      if (this.target) {
        const tx = this.target.x - this.pos.x, tz = this.target.y - this.pos.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.6) {
          this.yaw = dampAngle(this.yaw, Math.atan2(tx, tz), 4, dt);
          speed = 1.15;
          moveEntity(this.pos, Math.sin(this.yaw) * speed * dt, Math.cos(this.yaw) * speed * dt, 0.4, this.world);
        } else {
          this.target = null;
        }
      }
    }
    this.pos.y = terrainHeight(this.pos.x, this.pos.z);
    this.speed = speed;
    this.char.update(dt, { speed, hurt: this.hurtT });
    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;
  }

  updateJob(dt, game, dx, dz, pd) {
    this.actionT += dt;
    let speed = 0;
    if (this.job === 'carry' && this.route?.length) {
      if (this.routePause > 0) {
        this.routePause -= dt;
      } else {
        const target = this.route[this.routeIdx];
        const tx = target.x - this.pos.x, tz = target.y - this.pos.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.55) {
          this.yaw = dampAngle(this.yaw, Math.atan2(tx, tz), 5, dt);
          speed = 1.05;
          moveEntity(this.pos, Math.sin(this.yaw) * speed * dt, Math.cos(this.yaw) * speed * dt, 0.4, this.world);
        } else {
          this.routeIdx = (this.routeIdx + 1) % this.route.length;
          this.routePause = 2.4;
        }
      }
    } else if (this.job === 'sweep' && pd < 4) {
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 2.2, dt);
    } else {
      this.yaw = dampAngle(this.yaw, this.jobYaw, 3, dt);
    }
    this.pos.y = terrainHeight(this.pos.x, this.pos.z);
    this.speed = speed;
    this.char.update(dt, { speed, hurt: this.hurtT });
    this.applyJobPose();
    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;
  }

  applyJobPose() {
    const c = this.char;
    const t = this.actionT;
    const right = c.arms[1];
    const left = c.arms[0];
    if (this.job === 'sit') {
      c.body.position.y = -0.36;
      for (const l of c.legs) {
        l.hip.rotation.x = -1.42;
        l.hip.rotation.z = l.side * 0.08;
        l.knee.rotation.x = 1.48;
      }
      left.shoulder.rotation.x = -0.55;
      left.elbow.rotation.x = -0.9;
      right.shoulder.rotation.x = -0.5;
      right.elbow.rotation.x = -0.85;
      c.torso.rotation.x = 0.04;
      return;
    }
    c.torso.rotation.x = 0;
    if (this.job === 'hammer') {
      const s = Math.sin(t * 7.4);
      right.shoulder.rotation.x = -1.35 + s * 0.8;
      right.shoulder.rotation.z = 0.16;
      right.elbow.rotation.x = -0.95 + s * 0.28;
      left.shoulder.rotation.x = -0.58;
      left.elbow.rotation.x = -0.7;
      c.torso.rotation.x = 0.08 + s * 0.05;
    } else if (this.job === 'sweep') {
      const s = Math.sin(t * 4.2);
      right.shoulder.rotation.x = -1.05;
      right.shoulder.rotation.z = 0.3 + s * 0.32;
      right.elbow.rotation.x = -0.62;
      left.shoulder.rotation.x = -0.85;
      left.shoulder.rotation.z = -0.22;
      left.elbow.rotation.x = -0.72;
      c.torso.rotation.y = s * 0.14;
      c.torso.rotation.x = 0.1;
    } else if (this.job === 'saw') {
      const s = Math.sin(t * 6.2);
      right.shoulder.rotation.x = -1.12 + s * 0.34;
      right.elbow.rotation.x = -0.78;
      left.shoulder.rotation.x = -1.05 - s * 0.3;
      left.elbow.rotation.x = -0.8;
      c.torso.rotation.x = 0.12;
    } else if (this.job === 'carry') {
      left.shoulder.rotation.x = -1.28;
      left.shoulder.rotation.z = -0.18;
      left.elbow.rotation.x = -0.62;
      right.shoulder.rotation.x = -1.28;
      right.shoulder.rotation.z = 0.18;
      right.elbow.rotation.x = -0.62;
      c.torso.rotation.x = 0.06;
    } else if (this.job === 'sack') {
      left.shoulder.rotation.x = -0.35;
      right.shoulder.rotation.x = -1.4;
      right.elbow.rotation.x = -1.0;
    }
  }

  startWarning(game) {
    if (this.warning || this.hostile || !this.alive) return;
    this.warning = true;
    this.warnT = 5.2;
    this.outT = 0;
    this.homeJob = this.job;
    this.job = null;
    this.tool && (this.tool.visible = false);
    const line = this.guardProp?.id === 'rattlers'
      ? 'You got no business in my house, stranger. Turn around and go.'
      : this.guardProp?.id === 'lineshack'
        ? 'This here is my home. You take one more step and I will fetch my iron.'
        : 'Get out of my house. I will not ask you twice.';
    game?.hud?.clearSubtitles?.();
    game?.hud?.say(this.name, line, 5.2);
    game?.hud?.message('PRIVATE PROPERTY · leave the house', 'trespass-warn', 'danger');
  }

  goHostile(game) {
    if (this.hostile || !this.alive) return;
    this.warning = false;
    this.hostile = true;
    this.job = null;
    this.warnT = 0;
    this.outT = 0;
    this.fireCd = 0.7;
    if (this.char.gun) this.char.gun.visible = true;
    game?.hud?.message(`${this.name} drew a gun!`, `trespass-draw-${this.name}-${Math.floor(game.time)}`, 'danger');
    game?.audio?.sting?.('bad');
    game?.hud?.clearSubtitles?.();
  }

  standDown() {
    this.warning = false;
    this.hostile = false;
    this.warnT = 0;
    this.outT = 0;
    this.job = this.homeJob;
    this.tool && (this.tool.visible = true);
    this.char.setAim?.(false);
    if (this.char.gun) this.char.gun.visible = false;
    if (this.job) this.yaw = this.jobYaw;
  }

  updateCombat(dt, game, dx, dz, pd) {
    const p = game.player;
    if (p.dead) { this.standDown(); return; }
    this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 8, dt);
    this.fireCd -= dt;
    const eye = this.pos.y + 1.5;
    const clear = pd < 30 && losClear(this.pos.x, eye, this.pos.z, p.pos.x, p.pos.y + 1.2, p.pos.z, this.world);
    if (clear && this.fireCd <= 0) {
      this.shoot(game);
      this.fireCd = rand(1.25, 2.15);
    }
    const aimPitch = -Math.atan2((p.pos.y + 1.3) - eye, Math.max(1, pd));
    this.char.setAim?.(true);
    this.char.update(dt, { speed: 0, aiming: true, aimPitch, hurt: this.hurtT });
    this.char.recoil = Math.max(0, (this.fireCd > 1.9 ? 1 : 0.3));
    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;
  }

  shoot(game) {
    const p = game.player;
    const from = this.char.muzzleWorld(new THREE.Vector3());
    if (from.y < this.pos.y + 0.7) from.set(this.pos.x, this.pos.y + 1.42, this.pos.z);
    const to = new THREE.Vector3(p.pos.x, p.pos.y + (p.mounted ? 1.7 : 1.15) - (p.crouch || 0) * 0.3, p.pos.z);
    const dir = to.clone().sub(from).normalize();
    const dist = to.distanceTo(from);
    const spread = 0.08 + dist * 0.002;
    dir.x += (Math.random() - 0.5) * spread;
    dir.y += (Math.random() - 0.5) * spread * 0.7;
    dir.z += (Math.random() - 0.5) * spread;
    dir.normalize();
    game.particles?.flash(from);
    game.particles?.tracer(from, to, 0xffbe72);
    game.audio?.gunshot?.('revolver');
    const end = from.clone().addScaledVector(dir, dist + 4);
    const clear = losClear(from.x, from.y, from.z, end.x, end.y, end.z, this.world);
    if (clear && dir.dot(to.clone().sub(from).normalize()) > 1 - spread * 1.5 - 0.02) {
      p.hurt(9 + Math.random() * 5, this.pos);
    }
  }

  rayTest(origin, dir, maxDist) {
    if (!this.alive) return null;
    const p = this.pos;
    const head = raySphere(origin, dir, tmpV.set(p.x, p.y + 1.66, p.z), 0.23);
    const chest = raySphere(origin, dir, tmpV.set(p.x, p.y + 1.24, p.z), 0.36);
    const hips = raySphere(origin, dir, tmpV.set(p.x, p.y + 0.85, p.z), 0.32);
    let best = null, isHead = false;
    for (const [t, h] of [[head, true], [chest, false], [hips, false]]) {
      if (t !== null && t <= maxDist && (best === null || t < best)) { best = t; isHead = h; }
    }
    return best === null ? null : { t: best, head: isHead };
  }

  damage(amount, head, dir, player) {
    if (!this.alive) return;
    this.health -= head ? amount * 2.6 : amount;
    this.hurtT = 0.4;
    if (this.guardProp) {
      this.goHostile(player?.game);
    } else {
      this.fleeT = 12;
      this.state = 'flee';
    }
    if (this.health <= 0) {
      this.alive = false;
      this.state = 'dead';
      player?.game?.hud?.message(`${this.name} is down`, `npc-dead-${this.name}-${player.game.time}`, 'danger');
    }
  }
}
