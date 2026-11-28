import * as THREE from 'three';
import { createClownModel, animateClown } from './clownModel.js';
import { worldToCell, cellToWorld } from './world.js';

export class Clown {
  constructor(scene, world, audio, ui) {
    this.scene = scene;
    this.world = world;
    this.audio = audio;
    this.ui = ui;
    this.model = createClownModel(1.04);
    this.root = this.model.root;
    this.root.position.set(4, 0, -24);
    this.root.rotation.y = 0;
    this.root.visible = false;
    scene.add(this.root);

    this.state = 'dormant'; // dormant, stalk, chase, search, peek
    this.aggro = 0;
    this.exposure = 0;
    this.speed = 0;
    this.path = [];
    this.repathTimer = 0;
    this.thinkTimer = 0;
    this.stateTimer = 0;
    this.lastSeen = new THREE.Vector3();
    this.visibleToPlayer = false;
    this.distance = 99;
    this.blinkTimer = 14;
    this.activateTimer = 0;
    this.chaseLost = 0;
    this.laughTimer = 8;
    this.onCatch = null;
    this.onAggro = null;
    this.activated = false;
    this.animTime = Math.random() * 10;
    this.recentNoise = 0;
    this.wasAggro = false;
    this.stepTimer = 0;
  }

  activate() {
    if (this.activated) return;
    this.activated = true;
    this.state = 'stalk';
    this.root.visible = true;
    // start in the north prop room, out of sight
    this.root.position.set(4, 0, -24);
    this.aggro = 0.18;
    this.audio.laugh(0.06);
    this.ui.message('Something moved in the dark.', 3.2, 'whisper');
  }

  get eyePosition() {
    return this.root.position.clone().add(new THREE.Vector3(0, 2.45, 0));
  }

  addNoise(amount) {
    if (!this.activated) return;
    this.recentNoise += amount;
    this.aggro = Math.min(1.35, this.aggro + amount * 0.12);
  }

  nearestHiddenSpot(player, minD = 6, maxD = 14) {
    const pCell = worldToCell(player.position.x, player.position.z);
    let best = null;
    for (let i = 0; i < 28; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = minD + Math.random() * (maxD - minD);
      const cx = pCell.cx + Math.round(Math.cos(a) * d / 2);
      const cz = pCell.cz + Math.round(Math.sin(a) * d / 2);
      if (!this.world.isOpen(cx, cz)) continue;
      const p = cellToWorld(cx, cz);
      if (p.distanceTo(player.position) < minD) continue;
      if (this.world.lineOfSight(p.clone().setY(1.6), player.camera.getWorldPosition(new THREE.Vector3()))) continue;
      if (!this.world.isWalkableWorld(p.x, p.z, 0.5)) continue;
      best = p;
      break;
    }
    return best;
  }

  moveToward(target, dt, speed, player) {
    const dir = new THREE.Vector3().subVectors(target, this.root.position);
    dir.y = 0;
    const dist = dir.length();
    if (dist < 0.15) return true;
    dir.normalize();
    const step = Math.min(dist, speed * dt);
    const nx = this.root.position.x + dir.x * step;
    const nz = this.root.position.z + dir.z * step;
    if (this.world.isWalkableWorld(nx, nz, 0.36)) {
      this.root.position.x = nx;
      this.root.position.z = nz;
    } else {
      // slide along walls
      if (this.world.isWalkableWorld(nx, this.root.position.z, 0.36)) this.root.position.x = nx;
      else if (this.world.isWalkableWorld(this.root.position.x, nz, 0.36)) this.root.position.z = nz;
      else return false;
    }
    const targetYaw = Math.atan2(dir.x, dir.z);
    let d = targetYaw - this.root.rotation.y;
    while (d > Math.PI) d -= Math.PI * 2;
    while (d < -Math.PI) d += Math.PI * 2;
    this.root.rotation.y += d * Math.min(1, dt * 8);
    return false;
  }

  update(dt, elapsed, player) {
    if (this.state === 'dormant') {
      this.activateTimer += dt;
      if (this.activateTimer > 42 || player.keysCollected > 0) this.activate();
      return;
    }
    this.animTime += dt;
    const playerPos = player.position;
    this.distance = this.root.position.distanceTo(playerPos);
    const playerEye = player.camera.getWorldPosition(new THREE.Vector3());
    this.visibleToPlayer = this.world.lineOfSight(this.eyePosition, playerEye);
    const dirToClown = this.eyePosition.clone().sub(playerEye);
    const distToClown = dirToClown.length();
    dirToClown.normalize();
    const lookDot = player.getLookDirection().dot(dirToClown);
    const inBeam = player.flashlightOn && lookDot > 0.88 && distToClown < 23 && this.visibleToPlayer;
    const lookingAt = lookDot > 0.82 && distToClown < 26 && this.visibleToPlayer;

    // flashlight exposure builds rage
    if (inBeam) {
      this.exposure += dt;
      this.aggro = Math.min(1.4, this.aggro + dt * 0.52);
      if (this.exposure > 0.7 && Math.random() < dt * 8) this.audio.noise({ dur: 0.12, vol: 0.012, type: 'bandpass', freq: 1800, q: 4 });
    } else {
      this.exposure = Math.max(0, this.exposure - dt * 0.8);
      this.aggro = Math.max(0, this.aggro - dt * 0.045);
    }
    if (lookingAt && !inBeam) this.aggro = Math.min(1.4, this.aggro + dt * 0.035);

    // proximity noise
    if (this.distance < 18) this.aggro = Math.min(1.4, this.aggro + this.recentNoise * 0.015 + (player.sprinting ? dt * 0.035 : 0));
    this.recentNoise = 0;

    if (this.aggro >= 1 && this.state !== 'chase') {
      this.state = 'chase';
      this.stateTimer = 0;
      this.chaseLost = 0;
      this.repathTimer = 0;
      this.audio.stinger();
      this.audio.laugh(0.12);
      this.ui.message('HE SEES YOU', 2.0, 'danger');
      if (this.onAggro) this.onAggro();
    }

    if (this.state === 'chase') {
      this.stateTimer += dt;
      if (this.visibleToPlayer) { this.chaseLost = 0; this.lastSeen.copy(playerPos); }
      else this.chaseLost += dt;
      this.repathTimer -= dt;
      if (this.repathTimer <= 0) {
        this.repathTimer = 0.33;
        this.path = this.world.findPath(worldToCell(this.root.position.x, this.root.position.z), worldToCell(playerPos.x, playerPos.z));
      }
      const target = this.path.length > 1 ? this.path[1] : playerPos;
      this.speed = 5.15;
      if (this.moveToward(target, dt, this.speed, player) && this.path.length > 1) this.path.shift();
      if (this.distance < 1.28) {
        if (this.onCatch) this.onCatch();
        return;
      }
      if (this.chaseLost > 7.5 && this.stateTimer > 3) {
        this.state = 'search';
        this.stateTimer = 0;
        this.aggro = 0.55;
        this.ui.message('Silence.', 1.6, 'whisper');
      }
      if (this.stateTimer > 26) {
        this.state = 'stalk';
        this.stateTimer = 0;
        this.aggro = 0.45;
      }
    } else if (this.state === 'search') {
      this.stateTimer += dt;
      this.speed = 2.8;
      this.repathTimer -= dt;
      if (this.repathTimer <= 0) {
        this.repathTimer = 1.2;
        this.path = this.world.findPath(worldToCell(this.root.position.x, this.root.position.z), worldToCell(this.lastSeen.x, this.lastSeen.z));
      }
      if (this.path.length > 1 && this.moveToward(this.path[1], dt, this.speed, player)) this.path.shift();
      if (this.stateTimer > 9) {
        this.state = 'stalk';
        this.stateTimer = 0;
        this.aggro = 0.3;
      }
      if (this.visibleToPlayer && this.distance < 12) {
        this.state = 'chase';
        this.stateTimer = 0;
        this.chaseLost = 0;
        this.repathTimer = 0;
        this.aggro = 1.1;
        this.audio.stinger();
      }
    } else {
      // STALK / PEEK
      this.stateTimer += dt;
      this.repathTimer -= dt;
      this.thinkTimer += dt;
      if (this.repathTimer <= 0) {
        this.repathTimer = 2.4 + Math.random() * 2.2;
        const hidden = this.nearestHiddenSpot(player, 7, 15);
        const goal = hidden || playerPos;
        this.path = this.world.findPath(worldToCell(this.root.position.x, this.root.position.z), worldToCell(goal.x, goal.z));
      }
      // stay at a distance, stop and stare if player looks at him
      if (this.visibleToPlayer) {
        this.speed = 0;
        this.root.rotation.y = Math.atan2(playerPos.x - this.root.position.x, playerPos.z - this.root.position.z);
      } else {
        this.speed = 1.45;
        if (this.path.length > 1) {
          if (this.moveToward(this.path[1], dt, this.speed, player)) this.path.shift();
        }
      }
      // reposition behind corners while out of sight
      this.blinkTimer -= dt;
      if (this.blinkTimer <= 0 && !this.visibleToPlayer && this.distance > 8) {
        this.blinkTimer = 13 + Math.random() * 9;
        const spot = this.nearestHiddenSpot(player, 7, 13);
        if (spot) {
          this.root.position.copy(spot);
          this.path = [];
          this.audio.whisper();
        }
      }
      if (this.distance < 4.2 && this.visibleToPlayer) {
        this.state = 'chase';
        this.stateTimer = 0;
        this.chaseLost = 0;
        this.repathTimer = 0;
        this.aggro = 1.15;
        this.audio.stinger();
      }
    }

    // footsteps while moving
    this.stepTimer -= dt;
    if (this.speed > 0.1 && this.stepTimer <= 0) {
      this.stepTimer = this.state === 'chase' ? 0.26 : 0.5;
      this.audio.noise({ dur: 0.09, vol: 0.012, type: 'lowpass', freq: 220 });
    } else if (this.speed <= 0.1) {
      this.stepTimer = Math.min(this.stepTimer, 0.1);
    }

    // random laughter, closer and more frequent when enraged
    this.laughTimer -= dt;
    if (this.laughTimer <= 0) {
      this.laughTimer = this.state === 'chase' ? 3 + Math.random() * 3 : 9 + Math.random() * 12;
      if (this.distance < 28) this.audio.laugh(0.04 + (1 - this.distance / 30) * 0.07);
    }

    if (this.aggro > 1 && !this.wasAggro) {
      this.wasAggro = true;
      this.audio.laugh(0.13);
    }
    if (this.aggro < 0.7) this.wasAggro = false;

    this.root.position.y = 0;
    animateClown(this.model, dt, this.speed, this.state === 'chase' ? 'chase' : 'stalk', this.animTime);
  }

  get proximity() {
    return Math.max(0, Math.min(1, 1 - this.distance / 26));
  }
}
