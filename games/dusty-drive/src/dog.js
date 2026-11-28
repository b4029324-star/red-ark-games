import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { clamp } from './util.js';

// A dusty mongrel that tags along. Kinematic-ish: a sphere body does the
// colliding, the mesh is posed from the body each frame.
const WALK = 3.4;
const RUN = 7.4;
const NEAR = 1.75;
const FOLLOW = 1.9;

export class Dog {
  constructor({ scene, world, audio, hud, mats, spawn }) {
    this.scene = scene;
    this.world = world;
    this.audio = audio;
    this.hud = hud;
    this.state = 'sit';
    this.phase = 0;
    this.wag = 0;
    this.wagBoost = 0;
    this.barkTimer = 2;
    this.petCooldown = 0;
    this.yaw = 0;
    this.speed = 0;
    this.moving = false;
    this.order = null;      // { kind: 'goto' | 'attack' | 'fetch', ... }
    this.mouth = null;      // item clamped in his jaws
    this.riding = false;
    this.hp = 100;
    this.hurtT = 0;
    this.scared = 0;
    this.biteTimer = 0;
    this.marker = null;
    this.plan0 = { tx: spawn.x, tz: spawn.z, speed: 0 };

    this.body = new CANNON.Body({
      mass: 18,
      shape: new CANNON.Sphere(0.34),
      position: new CANNON.Vec3(spawn.x, 0.5, spawn.z),
      linearDamping: 0.35,
      fixedRotation: true,
      allowSleep: false,
      material: mats.physBody,
    });
    // Never shoves loose parts around while trotting past them.
    this.body.collisionFilterGroup = 8;
    this.body.collisionFilterMask = ~6;
    world.addBody(this.body);

    this.mesh = this.build();
    this.mesh.position.copy(this.body.position);
    scene.add(this.mesh);
  }

  build() {
    const coat = new THREE.MeshStandardMaterial({ color: 0xa9793f, roughness: 0.94, metalness: 0 });
    const coatDark = new THREE.MeshStandardMaterial({ color: 0x7d552b, roughness: 0.95, metalness: 0 });
    const muzzle = new THREE.MeshStandardMaterial({ color: 0xc39a63, roughness: 0.92, metalness: 0 });
    const dark = new THREE.MeshStandardMaterial({ color: 0x241a12, roughness: 0.7, metalness: 0.1 });
    const collar = new THREE.MeshStandardMaterial({ color: 0x8c2f22, roughness: 0.8, metalness: 0 });

    const g = new THREE.Group();
    const box = (w, h, d, mat, x, y, z) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y, z);
      m.castShadow = true;
      m.receiveShadow = true;
      g.add(m);
      return m;
    };

    // Torso sits low and long, the way a half-starved desert dog carries itself.
    box(0.58, 0.26, 0.24, coat, -0.04, 0.5, 0);
    box(0.3, 0.24, 0.22, coat, 0.24, 0.53, 0);
    box(0.24, 0.2, 0.2, coatDark, -0.3, 0.47, 0);

    const neck = box(0.16, 0.2, 0.16, coat, 0.34, 0.64, 0);
    neck.rotation.z = -0.5;

    this.head = new THREE.Group();
    this.head.position.set(0.44, 0.72, 0);
    g.add(this.head);
    this.jaws = new THREE.Group();
    this.jaws.position.set(0.3, -0.04, 0);
    this.head.add(this.jaws);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.18, 0.18), coat);
    head.castShadow = true;
    this.head.add(head);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.11, 0.12), muzzle);
    snout.position.set(0.16, -0.03, 0);
    snout.castShadow = true;
    this.head.add(snout);
    const nose = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 6), dark);
    nose.position.set(0.25, -0.01, 0);
    this.head.add(nose);
    for (const s of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), dark);
      eye.position.set(0.08, 0.03, s * 0.085);
      this.head.add(eye);
      const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.13, 4), coatDark);
      ear.position.set(-0.02, 0.13, s * 0.07);
      ear.rotation.z = s * 0.2;
      ear.castShadow = true;
      this.head.add(ear);
    }
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 10), collar);
    band.rotation.z = Math.PI / 2;
    band.position.set(-0.12, 0.02, 0);
    this.head.add(band);

    // Legs hang from hip pivots so the gait can swing them.
    this.legs = [];
    const hips = [[0.22, 0.11], [0.22, -0.11], [-0.24, 0.11], [-0.24, -0.11]];
    for (const [hx, hz] of hips) {
      const hip = new THREE.Group();
      hip.position.set(hx, 0.42, hz);
      g.add(hip);
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.4, 0.075), coatDark);
      leg.position.y = -0.2;
      leg.castShadow = true;
      hip.add(leg);
      const paw = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.06, 0.09), muzzle);
      paw.position.set(0.02, -0.4, 0);
      paw.castShadow = true;
      hip.add(paw);
      this.legs.push(hip);
    }

    this.tail = new THREE.Group();
    this.tail.position.set(-0.38, 0.56, 0);
    g.add(this.tail);
    const t1 = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.28, 0.06), coat);
    t1.position.y = 0.14;
    this.tail.add(t1);
    this.tail.rotation.z = -0.7;

    g.userData.dog = this;
    return g;
  }

  get position() { return this.mesh.position; }

  // Player-relative behaviour. `ctx` = { player, eye, driving, car, zombiesNear }
  update(dt, ctx) {
    this.petCooldown = Math.max(0, this.petCooldown - dt);
    this.wagBoost = Math.max(0, this.wagBoost - dt);
    this.barkTimer -= dt;
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.scared = Math.max(0, this.scared - dt);
    this.biteTimer = Math.max(0, this.biteTimer - dt);
    this.attackT = Math.max(0, (this.attackT || 0) - dt);
    if (this.hurtT <= 0 && this.hp < 100) this.hp = Math.min(100, this.hp + dt * 1.6);
    if (this.marker) {
      this.marker.rotation.z += dt * 1.4;
      this.marker.material.opacity = 0.34 + Math.sin(this.phase * 2) * 0.16;
    }

    if (this.riding) {
      this.phase += dt * 2.2;
      this.pose(dt, ctx, 0);
      return;
    }

    const b = this.body;
    const plan = this.plan(ctx);
    const dx = plan.tx - b.position.x;
    const dz = plan.tz - b.position.z;
    const dist = Math.hypot(dx, dz);

    if (plan.speed > 0.05 && dist > 0.08) {
      b.wakeUp();
      b.velocity.x = (dx / dist) * plan.speed;
      b.velocity.z = (dz / dist) * plan.speed;
      this.yaw = Math.atan2(-dz / dist, dx / dist);
      this.state = plan.speed > WALK ? 'run' : 'walk';
    } else {
      b.velocity.x *= 0.82;
      b.velocity.z *= 0.82;
      this.state = ctx.driving && !this.order ? 'wait' : 'sit';
    }
    if (this.attackT > 0) this.state = 'bite';
    this.speed = plan.speed;

    // Bark at the dead when they are up and near.
    if (ctx.zombiesNear > 0 && this.barkTimer <= 0) {
      this.barkTimer = 2.6 + Math.random() * 1.8;
      this.audio.sfx('bark', 0.9);
      this.wagBoost = Math.max(this.wagBoost, 0.8);
    }

    this.phase += dt * (2.4 + (plan.speed > 0.05 ? plan.speed : 0) * 2.4);
    this.pose(dt, ctx, plan.speed > 0.05 ? plan.speed : 0);
  }

  // Where he wants to be this frame: an order wins, otherwise his heel.
  plan(ctx) {
    const b = this.body;
    const o = this.order;
    if (o) {
      if (o.kind === 'attack') {
        const z = o.target;
        if (!z || z.state === 'dead' || z.removed) return this.endOrder(ctx, 'He shakes the last of it off');
        const d = Math.hypot(z.body.position.x - b.position.x, z.body.position.z - b.position.z);
        if (d < 1.45) {
          if (this.biteTimer <= 0) {
            this.biteTimer = 0.85;
            this.attackT = 0.3;
            z.hit(9 + Math.random() * 4, b.position);
            this.audio.sfx('bite', 0.95);
            this.wagBoost = 1.4;
          }
          return { tx: z.body.position.x, tz: z.body.position.z, speed: 0 };
        }
        return { tx: z.body.position.x, tz: z.body.position.z, speed: d > 8 ? RUN : 5.8 };
      }

      if (o.kind === 'fetch') {
        const it = o.target;
        if (!it || it.placed || it.dead) return this.endOrder(ctx, 'Nothing left to fetch');
        if (this.mouth === it) {
          const d = Math.hypot(ctx.player.x - b.position.x, ctx.player.z - b.position.z);
          if (d < 2.4) { this.dropForPlayer(ctx); return this.endOrder(ctx, 'He drops it at your feet'); }
          return { tx: ctx.player.x, tz: ctx.player.z, speed: d > 7 ? RUN : WALK };
        }
        if (this.mouth) return { tx: ctx.player.x, tz: ctx.player.z, speed: WALK };
        const p = it.body ? it.body.position : it.mesh.position;
        const d = Math.hypot(p.x - b.position.x, p.z - b.position.z);
        if (d < 1.05) { this.biteItem(it); return { tx: p.x, tz: p.z, speed: 0 }; }
        return { tx: p.x, tz: p.z, speed: d > 7 ? RUN : WALK };
      }

      if (o.kind === 'goto') {
        const d = Math.hypot(o.x - b.position.x, o.z - b.position.z);
        if (d < 1.1) return this.endOrder(ctx, null, true);
        return { tx: o.x, tz: o.z, speed: d > 8 ? RUN : WALK };
      }
    }
    return this.heelPlan(ctx);
  }

  heelPlan(ctx) {
    const b = this.body;
    const px = ctx.player.x;
    const pz = ctx.player.z;

    if (ctx.driving) {
      // Wait by the driver's door; teleport if the car has long gone.
      const c = ctx.car;
      const tx = c.x + 2.1;
      const tz = c.z + 0.6;
      if (Math.hypot(tx - b.position.x, tz - b.position.z) > 70) {
        b.position.set(tx, 0.6, tz);
        b.velocity.setZero();
      }
      return { tx, tz, speed: 0 };
    }

    // Around the car he keeps to the far side of the player, out of the
    // welding line: a dog standing in front of the chassis blocks the reach.
    let tx;
    let tz;
    const ax = px - ctx.car.x;
    const az = pz - ctx.car.z;
    const ad = Math.hypot(ax, az);
    if (ad < 7 && ad > 0.3 && this.scared <= 0) {
      tx = px + (ax / ad) * 2.3;
      tz = pz + (az / ad) * 2.3;
    } else {
      const dx = b.position.x - px;
      const dz = b.position.z - pz;
      const d = Math.hypot(dx, dz) || 1;
      tx = px + (dx / d) * FOLLOW;
      tz = pz + (dz / d) * FOLLOW;
    }

    // Stop distance is measured to the player, not to the heel point, or he
    // parks a body-length short of it and never closes the gap.
    const toPlayer = Math.hypot(b.position.x - px, b.position.z - pz);
    // Hysteresis so he settles instead of shuffling on the spot.
    if (toPlayer > 2.7) this.moving = true;
    else if (toPlayer < 2.0) this.moving = false;
    let speed = 0;
    if (this.moving && toPlayer > NEAR) {
      speed = toPlayer > 9 ? RUN : toPlayer > 4.5 ? WALK : 1.6;
    }
    return { tx, tz, speed };
  }

  pose(dt, ctx, gait) {
    const b = this.body;
    const m = this.mesh;
    if (!this.riding) {
      m.position.set(b.position.x, b.position.y - 0.34, b.position.z);
      let turn = this.yaw - m.rotation.y;
      while (turn > Math.PI) turn -= Math.PI * 2;
      while (turn < -Math.PI) turn += Math.PI * 2;
      m.rotation.y += turn * clamp(dt * 9, 0, 1);
    }

    const swing = gait > 0.05 ? Math.min(0.85, 0.16 + gait * 0.12) : 0;
    this.legs.forEach((leg, i) => {
      const s = Math.sin(this.phase + (i === 1 || i === 2 ? Math.PI : 0));
      leg.rotation.z = s * swing;
      leg.rotation.x = (i === 0 || i === 3 ? 1 : -1) * 0.04;
    });

    const sitting = this.state === 'sit';
    if (!this.riding) {
      m.position.y += sitting ? -0.03 : Math.abs(Math.sin(this.phase)) * 0.02 * (gait > 0.05 ? 1 : 0);
    }

    // Tail: a lazy sweep, a frantic wag when petted.
    const wagRate = this.wagBoost > 0 ? 16 : 5;
    this.wag = Math.sin(this.phase * wagRate * 0.35);
    this.tail.rotation.z = -0.7 + (this.wagBoost > 0 ? this.wag * 0.5 : this.wag * 0.22);
    this.tail.rotation.y = this.wag * 0.25;

    // Head looks at the player when close, otherwise straight ahead. A bite
    // jabs the whole head forward on the jaw.
    if (this.head) {
      const hx = ctx.eye.x - m.position.x;
      const hz = ctx.eye.z - m.position.z;
      const local = Math.atan2(-hz, hx) - m.rotation.y;
      const near = Math.hypot(hx, hz) < 6;
      const look = near && this.state !== 'bite' ? clamp(local, -0.7, 0.7) : 0;
      this.head.rotation.y += (look - this.head.rotation.y) * clamp(dt * 5, 0, 1);
      const pitch = near ? clamp((ctx.eye.y - 0.8) * -0.25, -0.35, 0.35) : 0;
      this.head.rotation.z += (pitch - this.head.rotation.z) * clamp(dt * 5, 0, 1);
      this.head.position.x = 0.44 + (this.state === 'bite' ? 0.09 * Math.abs(Math.sin(this.phase * 9)) : 0);
    }
  }

  endOrder(ctx, msg, arrived) {
    this.order = null;
    this.clearMarker();
    if (arrived) {
      this.audio.sfx('bark', 0.5);
      this.wagBoost = 1.2;
    }
    if (msg && this.hud) this.hud.toast(msg, 'good');
    return this.heelPlan(ctx);
  }
  // ------------------------------------------------------------- orders
  command(kind, opts = {}) {
    if (this.riding && kind !== 'heel') return null;
    if (kind === 'heel') {
      this.order = null;
      this.clearMarker();
      this.audio.sfx('bark', 0.6);
      return 'heel';
    }
    if (kind === 'goto') {
      this.order = { kind: 'goto', x: opts.x, z: opts.z };
      this.placeMarker(opts.x, opts.z);
      this.audio.sfx('bark', 0.7);
      this.wagBoost = 1.5;
      return 'goto';
    }
    if (kind === 'attack') {
      this.order = { kind: 'attack', target: opts.target };
      this.clearMarker();
      this.audio.sfx('growl', 0.9);
      return 'attack';
    }
    if (kind === 'fetch') {
      this.order = { kind: 'fetch', target: opts.target };
      this.clearMarker();
      this.audio.sfx('bark', 0.8);
      return 'fetch';
    }
    return null;
  }

  placeMarker(x, z) {
    if (!this.marker) {
      const geo = new THREE.RingGeometry(0.42, 0.58, 20);
      const mat = new THREE.MeshBasicMaterial({
        color: 0xffc27a, transparent: true, opacity: 0.5, depthWrite: false, side: THREE.DoubleSide,
      });
      this.marker = new THREE.Mesh(geo, mat);
      this.marker.rotation.x = -Math.PI / 2;
    }
    this.marker.position.set(x, 0.06, z);
    if (!this.marker.parent) this.scene.add(this.marker);
  }

  clearMarker() {
    if (this.marker && this.marker.parent) this.marker.parent.remove(this.marker);
  }

  // Clamp a part in his jaws: the physics body leaves the world, the mesh
  // rides the jaw so it swings with his head.
  biteItem(it) {
    if (!it || this.mouth) return false;
    this.audio.sfx('bite', 0.9);
    this.wagBoost = 1.2;
    if (it.body) {
      if (this.world.bodies.includes(it.body)) this.world.removeBody(it.body);
      it.carriedBody = it.body;
      it.body = null;
    }
    if (it.mesh.parent) it.mesh.parent.remove(it.mesh);
    it.carried = 'dog';
    const maxDim = Math.max(...it.def.size) * 2;
    const k = Math.min(1, 0.46 / Math.max(0.1, maxDim));
    it.mesh.scale.setScalar(k);
    it.mesh.position.set(0.14, 0, 0);
    it.mesh.quaternion.set(0, 0, 0, 1);
    this.jaws.add(it.mesh);
    this.mouth = it;
    if (this.hud) this.hud.toast(`${it.def.label} in his mouth`, 'good');
    return true;
  }

  dropForPlayer(ctx) {
    const it = this.mouth;
    if (!it) return;
    const m = this.mesh.position;
    const px = ctx.player.x;
    const pz = ctx.player.z;
    const dx = m.x - px;
    const dz = m.z - pz;
    const d = Math.hypot(dx, dz) || 1;
    const x = m.x - (dx / d) * 0.4;
    const z = m.z - (dz / d) * 0.4;
    if (it.mesh.parent) it.mesh.parent.remove(it.mesh);
    this.scene.add(it.mesh);
    it.mesh.scale.setScalar(1);
    it.mesh.position.set(x, 0.5, z);
    it.mesh.quaternion.set(0, 0, 0, 1);
    const b = it.carriedBody;
    if (b) {
      b.position.set(x, 0.5, z);
      b.velocity.setZero();
      b.angularVelocity.setZero();
      b.quaternion.set(0, 0, 0, 1);
      b.wakeUp();
      if (!this.world.bodies.includes(b)) this.world.addBody(b);
      it.body = b;
      it.carriedBody = null;
    }
    it.carried = null;
    this.mouth = null;
    this.audio.sfx('thud', 0.55);
  }

  // -------------------------------------------------------------- riding
  ride(carGroup) {
    if (this.riding) return false;
    this.order = null;
    this.clearMarker();
    this.riding = true;
    if (this.world.bodies.includes(this.body)) this.world.removeBody(this.body);
    if (this.mesh.parent) this.mesh.parent.remove(this.mesh);
    carGroup.add(this.mesh);
    this.mesh.position.set(0.42, 0.34, 0.62);
    this.mesh.rotation.set(0, Math.PI / 2, 0);
    this.state = 'sit';
    this.audio.sfx('bark', 0.65);
    return true;
  }

  hopOut(carGroup) {
    if (!this.riding) return;
    this.riding = false;
    if (this.mesh.parent) this.mesh.parent.remove(this.mesh);
    this.scene.add(this.mesh);
    carGroup.updateMatrixWorld();
    const p = this._p || (this._p = new THREE.Vector3());
    p.set(-1.7, 0.6, 0.8).applyMatrix4(carGroup.matrixWorld);
    this.body.position.set(p.x, Math.max(0.6, p.y), p.z);
    this.body.velocity.setZero();
    if (!this.world.bodies.includes(this.body)) this.world.addBody(this.body);
    this.mesh.position.copy(this.body.position);
    this.mesh.rotation.set(0, this.yaw, 0);
    this.state = 'sit';
  }

  hurt(dmg) {
    this.hp = Math.max(0, this.hp - dmg);
    this.hurtT = 0.45;
    this.audio.sfx('whine', 0.9);
    // He stays on the target while he has anything left; only a badly hurt
    // dog breaks off and comes back to you.
    if (this.hp < 25 && this.order && this.order.kind === 'attack') {
      this.order = null;
      this.scared = 6;
    }
  }

  pet() {
    if (this.petCooldown > 0) return false;
    this.petCooldown = 5;
    this.wagBoost = 3;
    this.audio.sfx('bark', 0.55);
    return true;
  }

  feed() {
    this.wagBoost = 5;
    this.audio.sfx('bark', 0.8);
    this.audio.sfx('pickup', 0.7);
  }
}
