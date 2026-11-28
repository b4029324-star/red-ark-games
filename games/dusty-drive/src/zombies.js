import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { box } from './util.js';

const WAKE_DIST = 15;
const LOSE_DIST = 28;
const BITE_DIST = 1.35;
const SPEED = 1.55;

// One shambling body: boxes for limbs so it reads at a distance, a sphere
// body with fixed rotation so it never tips over and never rolls away.
function buildMesh(mats, variant) {
  const g = new THREE.Group();
  const shirt = variant ? mats.zombieShirtB : mats.zombieShirt;
  const skin = variant ? mats.zombieSkinB : mats.zombieSkin;
  const torso = box(0.5, 0.62, 0.28, shirt, 0, 1.16, 0);
  torso.rotation.x = 0.12;
  g.add(torso);
  g.add(box(0.18, 0.1, 0.02, mats.rustDark, 0.05, 1.1, 0.145));
  const head = new THREE.Group();
  head.position.set(0, 1.55, 0.02);
  head.add(box(0.26, 0.28, 0.26, skin, 0, 0.12, 0));
  head.add(box(0.2, 0.07, 0.06, mats.rustDark, 0, 0.02, 0.14));
  head.add(box(0.06, 0.05, 0.02, mats.orangeGlow, -0.06, 0.15, 0.135));
  head.add(box(0.06, 0.05, 0.02, mats.orangeGlow, 0.06, 0.15, 0.135));
  g.add(head);

  const arms = [];
  for (const s of [-1, 1]) {
    const shoulder = new THREE.Group();
    shoulder.position.set(s * 0.31, 1.4, 0);
    shoulder.add(box(0.13, 0.4, 0.13, shirt, 0, -0.2, 0));
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.4, 0);
    elbow.add(box(0.11, 0.4, 0.11, skin, 0, -0.2, 0));
    elbow.add(box(0.12, 0.12, 0.1, skin, 0, -0.44, 0));
    shoulder.add(elbow);
    shoulder.rotation.x = -1.25;
    g.add(shoulder);
    arms.push({ shoulder, elbow });
  }

  const legs = [];
  for (const s of [-1, 1]) {
    const hip = new THREE.Group();
    hip.position.set(s * 0.15, 0.85, 0);
    hip.add(box(0.17, 0.44, 0.18, mats.zombiePants, 0, -0.22, 0));
    const knee = new THREE.Group();
    knee.position.set(0, -0.44, 0);
    knee.add(box(0.15, 0.4, 0.16, mats.zombiePants, 0, -0.2, 0));
    knee.add(box(0.16, 0.09, 0.26, mats.boot, 0, -0.42, 0.04));
    hip.add(knee);
    g.add(hip);
    legs.push({ hip, knee });
  }

  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return { group: g, arms, legs, head, torso };
}

class Zombie {
  constructor(scene, world, mats, home, pos, yaw, variant) {
    this.home = new THREE.Vector3(home.x, 0, home.z);
    this.rig = buildMesh(mats, variant);
    this.mesh = this.rig.group;
    this.mesh.position.set(pos.x, 0, pos.z);
    this.mesh.rotation.y = yaw;
    scene.add(this.mesh);

    this.body = new CANNON.Body({
      mass: 70,
      shape: new CANNON.Sphere(0.4),
      position: new CANNON.Vec3(pos.x, 0.45, pos.z),
      linearDamping: 0.55,
      fixedRotation: true,
      material: mats.physBody,
    });
    this.body.allowSleep = true;
    this.body.sleepSpeedLimit = 0.1;
    this.body.sleepTimeLimit = 0.4;
    world.addBody(this.body);

    this.state = 'sleep';
    this.biteTimer = 0;
    this.attack = 0;
    this.hp = 26;
    this.hitT = 0;
    this.deadT = 0;
    this.phase = Math.random() * 6.28;
    this.yaw = yaw;
    this.body.sleep();
  }

  wake() {
    if (this.state !== 'sleep') return false;
    this.state = 'chase';
    this.body.wakeUp();
    return true;
  }

  sleep() {
    this.state = 'sleep';
    this.body.velocity.setZero();
    this.body.sleep();
  }

  // The dog's teeth: knockback, a flinch, and enough hits put it down.
  hit(dmg, from) {
    if (this.state === 'dead' || this.state === 'sleep') return false;
    this.hp -= dmg;
    this.hitT = 0.35;
    this.wake();
    const dx = this.body.position.x - from.x;
    const dz = this.body.position.z - from.z;
    const d = Math.hypot(dx, dz) || 1;
    this.body.velocity.x += (dx / d) * 2.6;
    this.body.velocity.z += (dz / d) * 2.6;
    if (this.hp <= 0) this.die();
    return true;
  }

  die() {
    this.state = 'dead';
    this.deadT = 0;
    this.body.velocity.setZero();
    this.body.sleep();
    this.mesh.userData.zombie = null;
  }

  update(dt, playerPos, driving, onBite, dogPos, onDogBite) {
    const b = this.body;
    this.hitT = Math.max(0, this.hitT - dt);
    let tx = playerPos.x;
    let tz = playerPos.z;
    let chaseDog = false;
    if (dogPos) {
      const dp = Math.hypot(dogPos.x - b.position.x, dogPos.z - b.position.z);
      const pp = Math.hypot(playerPos.x - b.position.x, playerPos.z - b.position.z);
      if (dp < pp) { tx = dogPos.x; tz = dogPos.z; chaseDog = true; }
    }
    const dx = tx - b.position.x;
    const dz = tz - b.position.z;
    const dist = Math.hypot(dx, dz);
    this.biteTimer = Math.max(0, this.biteTimer - dt);

    if (this.state === 'sleep') {
      if (dist < WAKE_DIST) {
        this.wake();
        this.justWoke = true;
      } else {
        return;
      }
    }

    if (dist > LOSE_DIST) {
      this.sleep();
      return;
    }

    const speed = SPEED * (1 + (this.phase % 1) * 0.2);
    if (dist > BITE_DIST) {
      const nx = dx / (dist || 1);
      const nz = dz / (dist || 1);
      b.velocity.x = nx * speed;
      b.velocity.z = nz * speed;
      this.yaw = Math.atan2(nx, nz);
    } else {
      b.velocity.x *= 0.2;
      b.velocity.z *= 0.2;
      this.yaw = Math.atan2(dx, dz);
      if (this.biteTimer <= 0 && (!driving || chaseDog)) {
        this.biteTimer = 1.8;
        if (chaseDog) {
          if (onDogBite) onDogBite(2 + Math.random() * 2);
        } else {
          onBite(this, 6 + Math.random() * 3);
        }
        this.attack = 0.35;
      }
    }
    // Keep them from being flung by the car.
    b.velocity.y = Math.max(b.velocity.y, -6);
  }

  sync(dt) {
    const b = this.body;
    if (this.state === 'dead') {
      // Drop where it stood, then sink into the sand and vanish.
      const k = Math.min(1, this.deadT * 2.2);
      this.mesh.position.set(b.position.x, b.position.y - 0.42 - this.deadT * 0.02, b.position.z);
      this.mesh.rotation.z = -k * Math.PI * 0.5;
      this.mesh.rotation.x = k * 0.25;
      return;
    }
    this.mesh.position.set(b.position.x, b.position.y - 0.42, b.position.z);
    const target = this.yaw;
    const diff = ((target - this.mesh.rotation.y + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    this.mesh.rotation.y += diff * Math.min(1, dt * 8);

    const moving = this.state === 'chase' && Math.hypot(b.velocity.x, b.velocity.z) > 0.2;
    this.phase += dt * (moving ? 4.6 : 1.2);
    const sw = Math.sin(this.phase);
    for (let i = 0; i < 2; i++) {
      const l = this.rig.legs[i];
      const s = i ? -1 : 1;
      l.hip.rotation.x = sw * 0.42 * s * (moving ? 1 : 0.15);
      l.knee.rotation.x = Math.max(0, -sw * s) * 0.5 * (moving ? 1 : 0);
    }
    for (let i = 0; i < 2; i++) {
      const a = this.rig.arms[i];
      a.shoulder.rotation.x = -1.25 + Math.sin(this.phase * 0.7 + i) * 0.12;
      a.elbow.rotation.x = 0.25 + Math.sin(this.phase * 1.1 + i) * 0.15;
    }
    this.rig.torso.rotation.z = Math.sin(this.phase * 0.9) * 0.07;
    if (this.hitT > 0) this.rig.torso.rotation.x = -0.12 * (this.hitT / 0.35);
    this.rig.head.rotation.z = Math.sin(this.phase * 0.6) * 0.12;
    if (this.attack > 0) {
      this.attack -= dt;
      this.rig.head.position.z = 0.12;
    } else {
      this.rig.head.position.z = 0.02;
    }
  }
}

export class ZombieManager {
  constructor({ scene, world, mats, houses, onBite, onDogBite, onDeath, audio }) {
    this.scene = scene;
    this.world = world;
    this.mats = mats;
    this.audio = audio;
    this.onBite = onBite;
    this.onDogBite = onDogBite;
    this.onDeath = onDeath;
    this.list = [];
    for (const h of houses) {
      h.spawns.forEach((sp, i) => {
        this.list.push(new Zombie(scene, world, mats, h.inside, sp, sp.yaw, (h.index + i) % 2));
      });
    }
    this.awakeCount = 0;
    this.moanTimer = 0;
  }

  update(dt, playerPos, driving, dogPos) {
    let awake = 0;
    this.moanTimer = Math.max(0, this.moanTimer - dt);
    for (const z of this.list) {
      if (z.state === 'dead') {
        z.deadT += dt;
        if (!z.reported && this.onDeath) { z.reported = true; this.onDeath(z); }
        if (z.deadT > 9) {
          if (!z.removed) { z.removed = true; this.scene.remove(z.mesh); this.world.removeBody(z.body); }
          continue;
        }
        z.sync(dt);
        continue;
      }
      z.update(dt, playerPos, driving, this.onBite, dogPos, this.onDogBite);
      z.sync(dt);
      if (z.state !== 'sleep') awake++;
      if (z.justWoke) {
        z.justWoke = false;
        if (this.moanTimer <= 0) {
          this.moanTimer = 2.4;
          if (this.audio) this.audio.sfx('growl', 0.8);
        }
      }
    }
    this.awakeCount = awake;
  }

  nearest(pos) {
    let best = null;
    let bestD = Infinity;
    for (const z of this.list) {
      if (z.state === 'sleep' || z.state === 'dead') continue;
      const d = Math.hypot(z.body.position.x - pos.x, z.body.position.z - pos.z);
      if (d < bestD) { bestD = d; best = z; }
    }
    return best ? { zombie: best, dist: bestD } : null;
  }
}
