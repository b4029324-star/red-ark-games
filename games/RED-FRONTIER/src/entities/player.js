import * as THREE from 'three';
import { Character } from './character.js';
import { Horse, horseColors } from './horse.js';
import { terrainHeight } from '../world/terrain.js';
import { moveEntity, worldRayHit, losClear } from '../core/collision.js';
import { clamp, lerp, damp, dampAngle } from '../core/util.js';
import { OUTFITS, outfitById } from '../systems/outfits.js';

export const WEAPONS = {
  revolver: {
    key: 'revolver', name: 'CATTLEMAN REVOLVER', short: 'REVOLVER', mag: 6, damage: 46,
    rate: 0.42, reload: 1.55, spreadHip: 0.030, spreadAim: 0.0065, range: 130,
    reserve: 48, sound: 'revolver', recoil: 0.05, pellets: 1,
  },
  rifle: {
    key: 'rifle', name: 'WINCHESTER REPEATER', short: 'REPEATER', mag: 8, damage: 62,
    rate: 0.78, reload: 2.3, spreadHip: 0.018, spreadAim: 0.0028, range: 240,
    reserve: 40, sound: 'rifle', recoil: 0.075, pellets: 1,
  },
  shotgun: {
    key: 'shotgun', name: 'COACH SCATTERGUN', short: 'SCATTERGUN', mag: 2, damage: 17,
    rate: 0.95, reload: 2.6, spreadHip: 0.075, spreadAim: 0.045, range: 42,
    reserve: 20, sound: 'rifle', recoil: 0.11, pellets: 8,
  },
};

const UP = new THREE.Vector3(0, 1, 0);

export class Player {
  constructor(world, camera, input, audio, particles) {
    this.world = world;
    this.camera = camera;
    this.input = input;
    this.audio = audio;
    this.particles = particles;

    this.char = new Character({
      coat: 0x5a3b24, shirt: 0xb9a583, hat: 0x241a12, pants: 0x3a352d,
      bandana: 0x8c2c22, badge: false, coatTail: true,
    });
    world.scene.add(this.char.root);
    this.pos = new THREE.Vector3(26, terrainHeight(26, 196), 196);
    this.vel = new THREE.Vector3();
    this.vy = 0;
    this.grounded = true;
    this.yaw = Math.PI;         // character facing
    this.camYaw = 0.0;
    this.camPitch = -0.12;
    this.speed = 0;
    this.crouch = 0;
    this.mounted = false;
    this.aiming = false;
    this.sprinting = false;
    this.dead = false;
    this.deadT = 0;
    this.health = 100;
    this.maxHealth = 100;
    this.stamina = 100;
    this.deadEye = 100;
    this.deadEyeOn = false;
    this.money = 30;
    this.hurtTimer = 0;
    this.shake = 0;
    this.freeLookT = 0;
    this.footTimer = 0;
    this.horseTimer = 0;
    this.lastDamage = -99;
    this.weapon = 'revolver';
    this.owned = new Set(['revolver', 'rifle']);
    this.ammo = {
      revolver: { mag: 6, reserve: 48 },
      rifle: { mag: 8, reserve: 40 },
      shotgun: { mag: 2, reserve: 0 },
    };
    this.fireCd = 0;
    this.reloadT = 0;
    this.recoilKick = 0;
    this.hitMarker = 0;
    this.kills = 0;
    this.outfit = 'drifter';
    this.ownedOutfits = new Set(['drifter']);
    this.inside = null;      // building name while indoors

    // horse
    const hc = horseColors();
    this.horse = new Horse(hc);
    this.horse.root.position.set(30, terrainHeight(30, 191), 191);
    this.horse.root.rotation.y = Math.PI * 0.8;
    world.scene.add(this.horse.root);
    this.horseCalled = false;
    this.mountOnArrival = false;
    this.horseWhistleCd = 0;

    this.applyPosition();
    this.updateCamera(0, true);
  }

  get alive() { return !this.dead; }
  get weaponDef() { return WEAPONS[this.weapon]; }

  applyOutfit(id) {
    const o = outfitById(id);
    this.outfit = o.id;
    this.char.applyOutfit(o);
    return o;
  }

  buyOutfit(id) {
    const o = OUTFITS.find((x) => x.id === id);
    if (!o) return false;
    if (!this.ownedOutfits.has(id)) {
      if (this.money < o.price) return false;
      this.money -= o.price;
      this.ownedOutfits.add(id);
    }
    this.applyOutfit(id);
    return true;
  }

  applyPosition() {
    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;
  }

  eyes(out = new THREE.Vector3()) {
    return out.set(this.pos.x, this.pos.y + (this.mounted ? 2.55 : 1.62 - this.crouch * 0.35), this.pos.z);
  }

  forward(out = new THREE.Vector3()) {
    const cp = Math.cos(this.camPitch);
    return out.set(-Math.sin(this.camYaw) * cp, Math.sin(this.camPitch), -Math.cos(this.camYaw) * cp);
  }

  right(out = new THREE.Vector3()) {
    return out.set(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw));
  }

  update(dt, game) {
    this.game = game;
    if (this.dead) {
      this.deadT += dt;
      this.char.update(dt, { dead: true });
      this.char.root.position.copy(this.pos);
      this.camPitch = lerp(this.camPitch, -0.35, dt * 2);
      this.updateCamera(dt);
      return;
    }
    const input = this.input;
    // look (right-drag is the fallback when pointer lock is unavailable)
    if (input.locked || input.mouse.buttons.has(2) || input.lookTouch) {
      const dx = input.mouse.dx, dy = input.mouse.dy;
      if (dx || dy) {
        const sens = input.sensitivity * (this.aiming ? 0.62 : 1);
        this.camYaw -= dx * sens;
        this.camPitch -= dy * sens;
        this.camPitch = clamp(this.camPitch, -1.05, 0.75);
        this.freeLookT = 1.4;
      }
    }
    this.freeLookT = Math.max(0, this.freeLookT - dt);
    this.aiming = input.down('aim') && !this.sprinting;
    this.crouch = damp(this.crouch, input.down('crouch') && !this.mounted ? 1 : 0, 10, dt);

    // weapons switch
    if (input.hit('weapon1')) this.switchWeapon('revolver');
    if (input.hit('weapon2')) this.switchWeapon('rifle');
    if (input.hit('weapon3') && this.owned.has('shotgun')) this.switchWeapon('shotgun');
    if (input.mouse.wheel !== 0) {
      const order = [...this.owned];
      let i = order.indexOf(this.weapon) - input.mouse.wheel;
      i = ((i % order.length) + order.length) % order.length;
      this.switchWeapon(order[i]);
    }

    // dead eye
    if (input.down('deadEye') && this.deadEye > 2 && (this.aiming)) {
      if (!this.deadEyeOn) this.audio.deadEye(true);
      this.deadEyeOn = true;
      this.deadEye = Math.max(0, this.deadEye - dt * 22);
    } else {
      this.deadEyeOn = false;
      this.deadEye = Math.min(100, this.deadEye + dt * 2.2);
    }

    if (this.mounted) this.updateMounted(dt);
    else this.updateOnFoot(dt);

    // weapons
    this.fireCd = Math.max(0, this.fireCd - dt);
    if (this.reloadT > 0) {
      this.reloadT -= dt;
      if (this.reloadT <= 0) this.finishReload();
    }
    if (input.hit('reload')) this.startReload();

    // health regen after 7s out of combat
    this.hurtTimer = Math.max(0, this.hurtTimer - dt);
    if (this.hurtTimer <= 0 && this.health > 0) this.health = Math.min(this.maxHealth, this.health + dt * 3.2);
    this.shake = Math.max(0, this.shake - dt * 3.5);
    this.hitMarker = Math.max(0, this.hitMarker - dt);
    this.recoilKick = damp(this.recoilKick, 0, 12, dt);

    this.updateHorse(dt, game);

    // character animation
    const moving = this.speed > 0.2;
    this.char.root.rotation.y = this.yaw;
    this.char.update(dt, {
      speed: this.mounted ? 0 : this.speed,
      aiming: this.aiming && !this.mounted,
      aimPitch: this.aiming ? -this.camPitch : 0,
      mounted: this.mounted,
      dead: false,
    });
    this.char.recoil = this.recoilKick;

    this.updateCamera(dt);
  }

  updateOnFoot(dt) {
    const input = this.input;
    const wish = new THREE.Vector3();
    const f = this.forward(new THREE.Vector3()); f.y = 0;
    if (f.lengthSq() < 0.001) f.set(0, 0, -1);
    f.normalize();
    const r = this.right(new THREE.Vector3());
    const moveF = clamp((input.down('forward') ? 1 : 0) - (input.down('back') ? 1 : 0) + input.move.y, -1, 1);
    const moveR = clamp((input.down('right') ? 1 : 0) - (input.down('left') ? 1 : 0) + input.move.x, -1, 1);
    wish.addScaledVector(f, moveF);
    wish.addScaledVector(r, moveR);
    const moveMag = Math.min(1, wish.length());
    const wishing = moveMag > 0.02;
    if (wishing) wish.normalize();

    const canSprint = this.stamina > 3 && wishing && !this.aiming && this.crouch < 0.5;
    this.sprinting = input.down('sprint') && canSprint;
    let target = this.aiming ? 2.1 : (this.sprinting ? 7.2 : 4.1);
    if (this.crouch > 0.5) target = 1.7;
    this.speed = damp(this.speed, wishing ? target * moveMag : 0, 9, dt);

    if (this.sprinting) this.stamina = Math.max(0, this.stamina - dt * 17);
    else this.stamina = Math.min(100, this.stamina + dt * (this.aiming ? 6 : 13));

    if (wishing && this.speed > 0.05) {
      moveEntity(this.pos, wish.x * this.speed * dt, wish.z * this.speed * dt, 0.4, this.world);
    }

    // vertical
    if (input.hit('jump') && this.grounded && !this.aiming) { this.vy = 6.6; this.grounded = false; }
    this.vy -= 24 * dt;
    this.pos.y += this.vy * dt;
    const g = terrainHeight(this.pos.x, this.pos.z);
    if (this.pos.y <= g) { this.pos.y = g; this.vy = 0; this.grounded = true; }

    // facing
    if (this.aiming) {
      const targetYaw = Math.atan2(-Math.sin(this.camYaw), -Math.cos(this.camYaw));
      this.yaw = dampAngle(this.yaw, targetYaw, 16, dt);
    } else if (wishing) {
      const targetYaw = Math.atan2(wish.x, wish.z);
      this.yaw = dampAngle(this.yaw, targetYaw, 11, dt);
    }

    this.char.root.position.copy(this.pos);
    this.char.root.rotation.y = this.yaw;

    // footsteps
    if (this.speed > 0.4 && this.grounded) {
      this.footTimer -= this.speed * dt;
      if (this.footTimer <= 0) {
        this.footTimer = 1.55;
        this.audio.step();
        if (this.speed > 5) this.particles.dust(new THREE.Vector3(this.pos.x, this.pos.y, this.pos.z), 2, { size: 0.2, life: 0.5 });
      }
    }
  }

  updateMounted(dt) {
    const input = this.input;
    const horse = this.horse;
    const thrust = clamp((input.down('forward') ? 1 : 0) - (input.down('back') ? 1 : 0) + input.move.y, -1, 1);
    this.sprinting = input.down('sprint') && this.stamina > 3 && thrust > 0.5;
    const maxSpd = this.sprinting ? 14.5 : 6.2;
    const wants = thrust > 0 ? thrust : thrust * 0.55;
    const target = wants * maxSpd;
    this.horseSpeed = damp(this.horseSpeed || 0, target, this.sprinting ? 3.2 : 4.5, dt);
    if (this.horseSpeed < 0.05) this.horseSpeed = 0;

    if (this.sprinting) this.stamina = Math.max(0, this.stamina - dt * 11);
    else this.stamina = Math.min(100, this.stamina + dt * 9);

    // steering
    const turnInput = clamp((input.down('left') ? 1 : 0) - (input.down('right') ? 1 : 0) - input.move.x, -1, 1);
    const turnRate = 1.9 - Math.min(1.1, Math.abs(this.horseSpeed) * 0.07);
    if (!this.aiming) horse.root.rotation.y += turnInput * turnRate * dt * (this.horseSpeed > 0.4 ? 1 : 0.55);
    else horse.root.rotation.y += turnInput * turnRate * dt * 0.35;

    const hy = horse.root.rotation.y;
    const dirx = Math.sin(hy), dirz = Math.cos(hy);
    if (Math.abs(this.horseSpeed) > 0.02) {
      moveEntity(horse.root.position, dirx * this.horseSpeed * dt, dirz * this.horseSpeed * dt, 1.05, this.world);
    }
    horse.root.position.y = terrainHeight(horse.root.position.x, horse.root.position.z);

    // Re-centre behind the horse while riding, but leave the view alone when
    // stopped or just after a look drag so phone players can turn the camera.
    if (!this.aiming && this.freeLookT <= 0 && Math.abs(this.horseSpeed) > 0.5) {
      const camTarget = hy + Math.PI;
      this.camYaw = dampAngle(this.camYaw, camTarget, Math.min(4.5, 1.2 + Math.abs(this.horseSpeed) * 0.22), dt);
    }
    this.camPitch = clamp(this.camPitch, -0.8, 0.55);

    // rider seat
    const seat = horse.seat;
    const sx = horse.root.position.x + Math.sin(hy) * seat.z;
    const sz = horse.root.position.z + Math.cos(hy) * seat.z;
    this.pos.set(sx, horse.root.position.y, sz);
    // The character origin is at the feet, so lift the model by the hip height
    // to put the rider's hips on the saddle instead of on the ground.
    this.char.root.position.set(sx, horse.root.position.y + seat.y - this.char.hipY + 0.02, sz);
    this.char.root.rotation.y = hy;
    this.yaw = hy;

    // hoofbeats
    if (Math.abs(this.horseSpeed) > 0.5) {
      this.footTimer -= Math.abs(this.horseSpeed) * dt;
      if (this.footTimer <= 0) {
        this.footTimer = 1.35;
        this.audio.hoof(Math.min(0.2, 0.07 + Math.abs(this.horseSpeed) * 0.008));
        this.particles.dust(horse.root.position, 2, { size: 0.26, life: 0.6, spread: 0.9 });
      }
    }
    this.horse.update(dt, { speed: this.horseSpeed, turn: turnInput, ridden: true });
  }

  updateHorse(dt, game) {
    const horse = this.horse;
    if (this.mounted) return;
    const p = horse.root.position;
    const fwd = new THREE.Vector3();
    if (this.horseCalled) {
      const dx = this.pos.x - p.x, dz = this.pos.z - p.z;
      const d = Math.hypot(dx, dz);
      if (d < 3.2) {
        this.horseCalled = false;
        this.horseSpeed = 0;
        horse.update(dt, { speed: 0 });
        if (this.mountOnArrival) {
          this.mountOnArrival = false;
          this.mounted = true;
          this.aiming = false;
          this.audio.whinny();
          game?.hud?.message('Mounted — SHIFT to gallop', 'mount');
        }
      } else {
        const speed = Math.min(11, 3 + d * 0.25);
        const targetYaw = Math.atan2(dx, dz);
        horse.root.rotation.y = dampAngle(horse.root.rotation.y, targetYaw, 5, dt);
        const hy = horse.root.rotation.y;
        moveEntity(p, Math.sin(hy) * speed * dt, Math.cos(hy) * speed * dt, 1.0, this.world);
        p.y = terrainHeight(p.x, p.z);
        horse.update(dt, { speed });
        if (Math.random() < dt * 2.5) this.particles.dust(p, 1, { size: 0.2, life: 0.5 });
      }
    } else {
      horse.update(dt, { speed: 0 });
      p.y = terrainHeight(p.x, p.z);
    }
  }

  toggleHorse(game) {
    if (this.mounted) {
      this.mounted = false;
      const hy = this.horse.root.rotation.y;
      const side = new THREE.Vector3(Math.cos(hy), 0, -Math.sin(hy));
      this.pos.set(
        this.horse.root.position.x + side.x * 1.4,
        0,
        this.horse.root.position.z + side.z * 1.4,
      );
      this.pos.y = terrainHeight(this.pos.x, this.pos.z);
      this.horseSpeed = 0;
      this.mountOnArrival = false;
      this.yaw = hy;
      this.char.root.position.copy(this.pos);
      this.audio.hoof(0.1);
      game.hud.message('Dismounted', 'dismount');
      return;
    }
    const d = Math.hypot(this.pos.x - this.horse.root.position.x, this.pos.z - this.horse.root.position.z);
    if (d < 4.2) {
      this.mounted = true;
      this.horseCalled = false;
      this.mountOnArrival = false;
      this.horseSpeed = 0;
      this.audio.whinny();
      game.hud.message('Mounted — SHIFT to gallop', 'mount');
    } else {
      this.horseCalled = true;
      this.mountOnArrival = true;
      this.audio.whinny();
      game.hud.message('You whistle — your horse is coming. Hold on.', 'whistle');
    }
  }

  switchWeapon(w) {
    if (!w || !this.owned.has(w) || this.weapon === w) return;
    this.weapon = w;
    this.char.setWeapon(w);
    this.reloadT = 0;
    this.fireCd = 0.25;
    this.audio.ui();
  }

  startReload() {
    const a = this.ammo[this.weapon];
    const def = this.weaponDef;
    if (this.reloadT > 0 || a.mag >= def.mag || a.reserve <= 0) return;
    this.reloadT = def.reload;
    this.audio.reload();
  }

  finishReload() {
    const a = this.ammo[this.weapon];
    const def = this.weaponDef;
    const need = def.mag - a.mag;
    const take = Math.min(need, a.reserve);
    a.mag += take;
    a.reserve -= take;
    this.reloadT = 0;
  }

  addAmmo(kind, amount) {
    if (kind === 'shotgun' && !this.owned.has('shotgun')) this.owned.add('shotgun');
    this.ammo[kind].reserve += amount;
  }

  tryFire() {
    if (this.fireCd > 0 || this.reloadT > 0 || this.dead) return;
    const def = this.weaponDef;
    const a = this.ammo[this.weapon];
    if (a.mag <= 0) {
      this.audio.dryFire();
      this.fireCd = 0.3;
      if (a.reserve > 0) this.startReload();
      return;
    }
    a.mag--;
    this.fireCd = def.rate;
    this.audio.gunshot(def.sound);
    this.shake = Math.max(this.shake, def.recoil * 5);
    this.camPitch += def.recoil * (0.5 + Math.random() * 0.5);
    this.recoilKick = 1;
    this.hurtTimer = Math.max(this.hurtTimer, 0);

    const muzzle = this.char.muzzleWorld(new THREE.Vector3());
    this.particles.flash(muzzle);
    this.particles.dust(muzzle, 2, { size: 0.16, life: 0.22, color: 0xd9c7a0 });

    // Raycast from the camera through the crosshair so the shoulder offset
    // does not make every shot miss to one side.
    const origin = this.camera.position.clone();
    const eye = this.eyes(new THREE.Vector3());
    const aimPoint = eye.addScaledVector(this.forward(new THREE.Vector3()), def.range);
    const baseDir = aimPoint.sub(origin).normalize();
    const aimingBonus = this.aiming ? 1 : 0;
    let spread = lerp(def.spreadHip, def.spreadAim, aimingBonus);
    if (this.deadEyeOn) spread *= 0.35;
    if (this.mounted) spread *= 1.35;
    if (this.speed > 4) spread *= 1.4;

    let anyHit = false, anyHead = false;
    for (let p = 0; p < def.pellets; p++) {
      const dir = baseDir.clone();
      if (spread > 0) {
        dir.x += (Math.random() - 0.5) * spread * 2;
        dir.y += (Math.random() - 0.5) * spread * 2;
        dir.z += (Math.random() - 0.5) * spread * 2;
        dir.normalize();
      }
      const hit = this.traceShot(origin, dir, def);
      this.particles.tracer(muzzle, hit.point, this.weapon === 'shotgun' ? 0xffc98a : 0xffe2b0);
      if (hit.enemy) {
        anyHit = true;
        anyHead = anyHead || hit.head;
        hit.enemy.damage(hit.damage, hit.head, dir, this);
        this.particles.blood(hit.point, dir, hit.head ? 12 : 6);
      } else if (hit.world) {
        this.particles.dust(hit.point, 4, { size: 0.22, life: 0.6 });
        this.particles.sparks(hit.point, 3);
      } else if (hit.ground) {
        this.particles.dust(hit.point, 5, { size: 0.3, life: 0.8 });
      }
    }
    if (anyHit) {
      this.hitMarker = 0.28;
      if (anyHead) this.audio.headshot(); else this.audio.hit();
    }
  }

  traceShot(origin, dir, def) {
    const range = def.range;
    let wallT = worldRayHit(origin.x, origin.y, origin.z, origin.x + dir.x * range, origin.y + dir.y * range, origin.z + dir.z * range, this.world);
    let maxDist = range;
    if (wallT !== null) maxDist = Math.max(2, wallT * range - 0.05);

    let best = null;
    const enemies = this.game?.enemies || [];
    const extra = this.game?.extraTargets || [];
    for (const e of enemies.concat(extra)) {
      if (!e.alive) continue;
      const h = e.rayTest(origin, dir, maxDist);
      if (h && (!best || h.t < best.t)) best = { t: h.t, enemy: e, head: h.head };
    }

    // terrain / ground hit along the ray
    let groundT = maxDist;
    const step = 1.2;
    for (let t = 0; t < maxDist; t += step) {
      const px = origin.x + dir.x * t, py = origin.y + dir.y * t, pz = origin.z + dir.z * t;
      if (py <= terrainHeight(px, pz)) { groundT = t; break; }
    }

    if (best && best.t <= groundT) {
      const point = origin.clone().addScaledVector(dir, best.t);
      return { enemy: best.enemy, head: best.head, point, damage: def.damage, world: false, ground: false };
    }
    const tEnd = Math.min(groundT, maxDist);
    const point = origin.clone().addScaledVector(dir, tEnd);
    return { point, world: wallT !== null && tEnd >= maxDist - 0.1, ground: groundT < maxDist };
  }

  hurt(amount, fromPos) {
    if (this.dead) return;
    this.health -= amount;
    this.hurtTimer = 7;
    this.shake = Math.min(1.2, this.shake + 0.5);
    this.audio.hurt();
    if (fromPos) {
      const dx = this.pos.x - fromPos.x, dz = this.pos.z - fromPos.z;
      const d = Math.hypot(dx, dz) || 1;
      this.pos.x += (dx / d) * 0.12;
      this.pos.z += (dz / d) * 0.12;
    }
    if (this.health <= 0) {
      this.health = 0;
      this.dead = true;
      this.deadT = 0;
      this.audio.sting('bad');
      if (this.mounted) {
        this.mounted = false;
        this.horseSpeed = 0;
      }
    }
  }

  heal(amount) { this.health = Math.min(this.maxHealth, this.health + amount); }
  addMoney(n) { this.money += n; }

  updateCamera(dt, snap = false) {
    const cam = this.camera;
    const aiming = this.aiming && !this.dead;
    const mounted = this.mounted;
    const dist = mounted ? (aiming ? 3.0 : 5.8) : (aiming ? 1.9 : 4.3 + this.crouch * 0.25);
    const shoulder = aiming ? 0.62 : 0.32;
    const headY = this.pos.y + (mounted ? 3.0 : 1.62 - this.crouch * 0.35) + (aiming ? 0.06 : 0.12);
    const head = new THREE.Vector3(this.pos.x, headY, this.pos.z);

    const dirH = new THREE.Vector3(-Math.sin(this.camYaw), 0, -Math.cos(this.camYaw));
    const right = new THREE.Vector3(Math.cos(this.camYaw), 0, -Math.sin(this.camYaw));
    const pitchLift = Math.sin(this.camPitch) * dist * 0.75;
    let desired = head.clone()
      .addScaledVector(dirH, -dist)
      .addScaledVector(right, shoulder)
      .add(new THREE.Vector3(0, 0.34 + pitchLift, 0));

    // keep the camera out of buildings
    const hit = worldRayHit(head.x, head.y, head.z, desired.x, desired.y, desired.z, this.world);
    if (hit !== null && hit < 1) {
      const t = Math.max(0.15, hit - 0.06);
      desired = head.clone().lerp(desired, t);
    }
    const minY = terrainHeight(desired.x, desired.z) + 0.45;
    if (desired.y < minY) desired.y = minY;

    if (snap) cam.position.copy(desired);
    else cam.position.lerp(desired, 1 - Math.exp(-dt * (aiming ? 20 : 11)));

    const lookTarget = head.clone().addScaledVector(this.forward(new THREE.Vector3()), 12);
    if (this.shake > 0.001) {
      const s = this.shake * 0.12;
      cam.position.x += (Math.random() - 0.5) * s;
      cam.position.y += (Math.random() - 0.5) * s;
      lookTarget.x += (Math.random() - 0.5) * s * 0.6;
      lookTarget.y += (Math.random() - 0.5) * s * 0.6;
    }
    cam.lookAt(lookTarget);

    const targetFov = aiming ? (this.deadEyeOn ? 40 : 48) : (mounted && this.sprinting ? 78 : 68);
    cam.fov = lerp(cam.fov, targetFov, 1 - Math.exp(-dt * 8));
    cam.updateProjectionMatrix();
  }
}
