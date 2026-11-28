import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { clamp, damp, lerp, rand, TAU } from './util.js';
import { HOUSE } from './house.js';

const UP = new THREE.Vector3(0, 1, 0);
const tmpA = new THREE.Vector3();
const tmpB = new THREE.Vector3();
const tmpC = new THREE.Vector3();
const tmpD = new THREE.Vector3();
const tmpDir = new THREE.Vector3();

// Orients a Y-aligned segment mesh so it spans from `from` to `to`.
function spanSegment(mesh, from, to, baseLen) {
  tmpA.subVectors(to, from);
  const len = tmpA.length();
  if (len < 1e-4) return;
  mesh.position.copy(from).addScaledVector(tmpA, 0.5);
  tmpB.copy(from).add(tmpA);
  mesh.quaternion.setFromUnitVectors(UP, tmpA.normalize());
  mesh.scale.set(1, len / baseLen, 1);
}

// Two-bone IK in camera space. Returns the elbow position.
// Uses its own scratch vector: `shoulder` may alias one of the shared temporaries.
function solveElbow(shoulder, hand, upper, fore, bendDir, out) {
  const d = Math.min(shoulder.distanceTo(hand), upper + fore - 0.002);
  const dir = tmpDir.subVectors(hand, shoulder);
  if (dir.lengthSq() < 1e-6) dir.set(0, 0, -1);
  dir.normalize();
  const cosA = clamp((upper * upper + d * d - fore * fore) / (2 * upper * d), -1, 1);
  const sinA = Math.sqrt(1 - cosA * cosA);
  out.copy(shoulder).addScaledVector(dir, upper * cosA).addScaledVector(bendDir, upper * sinA);
  return out;
}

export class Sparks {
  constructor(scene) {
    this.count = 80;
    this.mesh = new THREE.InstancedMesh(
      new THREE.BoxGeometry(0.012, 0.012, 0.05),
      new THREE.MeshBasicMaterial({ color: 0xffc070, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }),
      this.count,
    );
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.mesh.frustumCulled = false;
    this.parts = [];
    for (let i = 0; i < this.count; i++) {
      this.parts.push({ life: 0, pos: new THREE.Vector3(), vel: new THREE.Vector3(), spin: rand(0, TAU) });
    }
    this.cursor = 0;
    this.m4 = new THREE.Matrix4();
    this.q = new THREE.Quaternion();
    this.scale = new THREE.Vector3();
    this.light = new THREE.PointLight(0xffa050, 0, 9, 2);
    scene.add(this.light);
    scene.add(this.mesh);
    this.flicker = 0;
  }

  emit(pos, n = 3, speed = 2.6, dir = null) {
    for (let i = 0; i < n; i++) {
      const p = this.parts[this.cursor];
      this.cursor = (this.cursor + 1) % this.count;
      p.life = rand(0.18, 0.55);
      p.maxLife = p.life;
      p.pos.copy(pos).add(new THREE.Vector3(rand(-0.02, 0.02), rand(-0.02, 0.02), rand(-0.02, 0.02)));
      p.vel.set(rand(-1, 1), rand(-0.4, 1.2), rand(-1, 1)).normalize().multiplyScalar(speed * rand(0.4, 1.2));
      if (dir) p.vel.addScaledVector(dir, speed * 0.7);
    }
    this.flicker = 1;
    this.light.position.copy(pos);
  }

  update(dt) {
    this.flicker = Math.max(0, this.flicker - dt * 6);
    this.light.intensity = this.flicker * (2.6 + Math.sin(performance.now() * 0.05) * 1.6);
    let any = false;
    for (let i = 0; i < this.count; i++) {
      const p = this.parts[i];
      if (p.life <= 0) { this.m4.makeScale(0, 0, 0); this.mesh.setMatrixAt(i, this.m4); continue; }
      any = true;
      p.life -= dt;
      p.vel.y -= 11 * dt;
      p.vel.multiplyScalar(1 - 1.6 * dt);
      p.pos.addScaledVector(p.vel, dt);
      if (p.pos.y < 0.02) { p.pos.y = 0.02; p.vel.y *= -0.32; p.vel.x *= 0.6; p.vel.z *= 0.6; }
      p.spin += dt * 12;
      const s = clamp(p.life / p.maxLife, 0, 1);
      this.q.setFromAxisAngle(UP, p.spin);
      this.scale.set(s, s, s * (0.5 + s));
      this.m4.compose(p.pos, this.q, this.scale);
      this.mesh.setMatrixAt(i, this.m4);
    }
    this.mesh.instanceMatrix.needsUpdate = true;
    if (any) this.mesh.visible = true;
  }
}

export class Player {
  constructor({ camera, scene, world, mats, audio }) {
    this.camera = camera;
    this.scene = scene;
    this.world = world;
    this.mats = mats;
    this.audio = audio;

    this.body = new CANNON.Body({
      mass: 78,
      shape: new CANNON.Sphere(0.34),
      position: new CANNON.Vec3(HOUSE.spawn.x, HOUSE.spawn.y, HOUSE.spawn.z),
      linearDamping: 0,
      fixedRotation: true,
      material: mats.physBody,
    });
    this.body.updateMassProperties();
    // A sleeping body ignores the velocities the walk code writes, which would
    // freeze the player after a second of standing still.
    this.body.allowSleep = false;
    world.addBody(this.body);

    this.yaw = HOUSE.spawn.yaw;
    this.pitch = HOUSE.spawn.pitch;
    this.roll = 0;
    this.bobPhase = 0;
    this.bobAmt = 0;
    this.camSpring = 0;
    this.camSpringVel = 0;
    this.speed = 0;
    this.grounded = true;
    this.stepTimer = 0;
    this.state = 'idle';
    this.lean = 0;
    this.breath = 0;

    this.armRoot = new THREE.Group();
    camera.add(this.armRoot);
    this.buildArms();
    this.buildBody();
    this.sparks = new Sparks(scene);
    this.torchOn = false;
    this.heldType = null;
    this.heldMass = 0;
    this.reachWeight = 0;
    this.weldWeight = 0;
    this.pourWeight = 0;
    this.driveWeight = 0;
    this.gripWeight = 0;
  }

  buildArms() {
    const m = this.mats;
    this.arms = {};
    for (const side of ['L', 'R']) {
      const s = side === 'L' ? -1 : 1;

      const shoulder = new THREE.Group();
      shoulder.position.set(0.26 * s, -0.24, -0.06);
      this.armRoot.add(shoulder);

      // Sleeved upper arm; the forearm runs bare out of a rolled cuff.
      const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.056, 0.32, 12), m.sleeve);
      this.armRoot.add(upper);
      const fore = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.038, 0.32, 12), m.skin);
      this.armRoot.add(fore);
      const foreSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.063, 0.058, 0.15, 12), m.sleeve);
      this.armRoot.add(foreSleeve);
      const cuffRing = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 0.036, 12), m.cuff);
      this.armRoot.add(cuffRing);

      const hand = new THREE.Group();
      this.armRoot.add(hand);

      // Wrist, palm and the back of the hand, as smooth tapered volumes.
      const wrist = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.038, 0.075, 12), m.skin);
      wrist.rotation.x = Math.PI / 2;
      wrist.position.z = -0.012;
      hand.add(wrist);
      const palm = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), m.skin);
      palm.scale.set(0.042, 0.019, 0.05);
      palm.position.set(0, -0.001, -0.064);
      hand.add(palm);
      const back = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), m.skin);
      back.scale.set(0.038, 0.013, 0.028);
      back.position.set(0, 0.012, -0.052);
      hand.add(back);

      // Four fingers, three tapered segments each, curling at the knuckles.
      const fingers = [];
      const lens = [0.040, 0.044, 0.041, 0.033];
      const rads = [0.0092, 0.0098, 0.0094, 0.0084];
      for (let i = 0; i < 4; i++) {
        const root = new THREE.Group();
        root.position.set(-0.0305 + i * 0.0205, 0.0, -0.108);
        hand.add(root);

        const knuckle = new THREE.Mesh(new THREE.SphereGeometry(rads[i] * 1.15, 8, 6), m.skin);
        knuckle.position.y = 0.008;
        root.add(knuckle);

        const joints = [];
        let parent = root;
        let z = 0;
        for (let j = 0; j < 3; j++) {
          const segLen = lens[i] * [0.44, 0.34, 0.22][j];
          const r = rads[i] * (1 - j * 0.1);
          const joint = new THREE.Group();
          joint.position.z = z;
          parent.add(joint);
          const seg = new THREE.Mesh(new THREE.CapsuleGeometry(r, segLen, 3, 8), m.skin);
          seg.rotation.x = Math.PI / 2;
          seg.position.z = -segLen / 2;
          joint.add(seg);
          if (j === 2) {
            const nail = new THREE.Mesh(new THREE.SphereGeometry(1, 8, 6), m.nail);
            nail.scale.set(r * 0.85, 0.0035, r * 1.0);
            nail.position.set(0, r * 0.8, -segLen * 0.92);
            joint.add(nail);
          }
          joints.push(joint);
          parent = joint;
          z = -segLen;
        }
        fingers.push({ root, joints });
      }

      // Thumb: opposed to the fingers, two segments.
      const thumbRoot = new THREE.Group();
      thumbRoot.position.set(-0.044 * s, -0.006, -0.036);
      thumbRoot.rotation.set(0.1, -0.85 * s, 0.5 * s);
      hand.add(thumbRoot);
      const thumbJoints = [];
      let tp = thumbRoot;
      let tz = 0;
      for (let j = 0; j < 2; j++) {
        const segLen = j === 0 ? 0.034 : 0.028;
        const joint = new THREE.Group();
        joint.position.z = tz;
        tp.add(joint);
        const seg = new THREE.Mesh(new THREE.CapsuleGeometry(0.0105 - j * 0.0012, segLen, 3, 8), m.skin);
        seg.rotation.x = Math.PI / 2;
        seg.position.z = -segLen / 2;
        joint.add(seg);
        thumbJoints.push(joint);
        tp = joint;
        tz = -segLen;
      }

      this.arms[side] = {
        s, shoulder, upper, fore, foreSleeve, cuffRing, hand, palm, wrist,
        fingers, thumbRoot, thumbJoints,
        handTarget: new THREE.Vector3(),
        elbow: new THREE.Vector3(),
        curHand: new THREE.Vector3(0.24 * s, -0.3, -0.52),
        curWeight: 0,
      };
    }

    // Welding torch: lives in the right hand, shown when equipped.
    const torch = new THREE.Group();
    const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.03, 0.18, 10), this.mats.metalDark);
    grip.rotation.x = Math.PI / 2;
    torch.add(grip);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.02, 0.14, 8), this.mats.metal);
    neck.rotation.x = Math.PI / 2;
    neck.position.z = -0.15;
    torch.add(neck);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.018, 0.05, 8), this.mats.chrome);
    tip.rotation.x = -Math.PI / 2;
    tip.position.z = -0.235;
    torch.add(tip);
    const hose = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 10, Math.PI), this.mats.rubber);
    hose.position.set(0, 0.03, 0.02);
    torch.add(hose);
    torch.position.set(0, -0.012, -0.06);
    torch.visible = false;
    this.arms.R.hand.add(torch);
    this.torch = torch;
    this.torchTip = new THREE.Object3D();
    this.torchTip.position.set(0, 0, -0.26);
    torch.add(this.torchTip);

    this.armRoot.traverse((o) => { o.frustumCulled = false; });
  }

  // First-person body: the chest and legs you see when you look down.
  buildBody() {
    const m = this.mats;
    const rig = new THREE.Group();
    rig.name = 'playerBody';
    this.scene.add(rig);
    this.bodyRig = rig;

    const torso = new THREE.Group();
    torso.position.y = 0.9;
    rig.add(torso);
    this.torso = torso;

    const hips = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.20, 0.21), m.trouser);
    hips.position.y = 0.02;
    torso.add(hips);
    const belt = new THREE.Mesh(new THREE.BoxGeometry(0.305, 0.045, 0.215), m.belt);
    belt.position.y = 0.115;
    torso.add(belt);

    // Chest tapers to the waist and is flattened front to back.
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.152, 0.46, 14), m.sleeve);
    chest.position.y = 0.34;
    chest.scale.z = 0.72;
    torso.add(chest);
    const hem = new THREE.Mesh(new THREE.CylinderGeometry(0.157, 0.157, 0.05, 14), m.cuff);
    hem.position.y = 0.135;
    hem.scale.z = 0.74;
    torso.add(hem);
    const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.078, 0.06, 10), m.cuff);
    collar.position.y = 0.59;
    torso.add(collar);
    for (const s of [-1, 1]) {
      const shoulder = new THREE.Mesh(new THREE.SphereGeometry(0.082, 12, 10), m.sleeve);
      shoulder.position.set(0.183 * s, 0.545, 0);
      shoulder.scale.set(1, 0.9, 0.85);
      torso.add(shoulder);
    }

    this.legs = [];
    for (const s of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(0.085 * s, 0.9, 0);
      rig.add(hip);
      const thigh = new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.26, 4, 10), m.trouser);
      thigh.position.y = -0.2;
      hip.add(thigh);
      const knee = new THREE.Group();
      knee.position.y = -0.42;
      hip.add(knee);
      const shin = new THREE.Mesh(new THREE.CapsuleGeometry(0.058, 0.24, 4, 10), m.trouser);
      shin.position.y = -0.19;
      knee.add(shin);
      const boot = new THREE.Mesh(new THREE.BoxGeometry(0.112, 0.1, 0.245), m.boot);
      boot.position.set(0, -0.435, -0.035);
      knee.add(boot);
      this.legs.push({ s, hip, knee });
    }

    rig.traverse((o) => { if (o.isMesh) o.castShadow = true; });
    this.updateBody(0, 0);
  }

  updateBody(dt, hs) {
    const rig = this.bodyRig;
    const seated = this.state === 'drive';
    rig.visible = !seated;
    if (seated) return;
    rig.position.set(this.body.position.x, this.body.position.y - 0.32, this.body.position.z);
    rig.rotation.y = this.yaw;
    const amt = this.bobAmt;
    const phase = this.bobPhase;
    const swing = Math.sin(phase) * 0.5 * amt;
    this.torso.rotation.x = -0.04 - clamp(hs / 6, 0, 1) * 0.07;
    this.torso.rotation.z = -this.lean * 0.05;
    for (const leg of this.legs) {
      const dir = leg.s > 0 ? 1 : -1;
      leg.hip.rotation.x = swing * dir;
      // The trailing leg bends at the knee.
      leg.knee.rotation.x = Math.max(0, -Math.sin(phase) * dir) * 0.85 * amt;
    }
  }

  get eye() {
    return tmpB.set(this.body.position.x, this.body.position.y + 1.32, this.body.position.z);
  }

  forward(out = new THREE.Vector3()) {
    return out.set(0, 0, -1).applyQuaternion(this.camera.quaternion).normalize();
  }

  addLook(dx, dy) {
    this.yaw -= dx * 0.0022;
    this.pitch = clamp(this.pitch - dy * 0.0022, -1.45, 1.35);
  }

  bump(strength) {
    this.camSpringVel -= strength;
  }

  update(dt, input, allowed = true) {
    const body = this.body;
    // Horizontal intent in yaw space.
    let ix = 0, iz = 0;
    if (allowed) {
      if (input.keys.has('KeyW')) iz -= 1;
      if (input.keys.has('KeyS')) iz += 1;
      if (input.keys.has('KeyA')) ix -= 1;
      if (input.keys.has('KeyD')) ix += 1;
    }
    const len = Math.hypot(ix, iz);
    const sprint = input.keys.has('ShiftLeft') || input.keys.has('ShiftRight');
    const targetSpeed = (sprint ? 5.9 : 3.5) * (this.heldMass > 45 ? 0.72 : this.heldMass > 20 ? 0.88 : 1);
    let wx = 0, wz = 0;
    if (len > 0) {
      ix /= len; iz /= len;
      // Camera forward is (-sin yaw, -cos yaw) and right is (cos yaw, -sin yaw).
      const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
      wx = (ix * cy + iz * sy) * targetSpeed;
      wz = (iz * cy - ix * sy) * targetSpeed;
    }
    // Ground check via a short downward ray that ignores the player itself.
    const from = new CANNON.Vec3(body.position.x, body.position.y, body.position.z);
    const to = new CANNON.Vec3(body.position.x, body.position.y - 0.46, body.position.z);
    const ray = new CANNON.RaycastResult();
    this.world.raycastClosest(from, to, { skipBackfaces: true, collisionFilterMask: -1, checkCollisionResponse: true }, ray);
    this.grounded = ray.hasHit && ray.body !== body && body.velocity.y < 2.4;

    if (this.grounded) {
      body.velocity.x = damp(body.velocity.x, wx, 13, dt);
      body.velocity.z = damp(body.velocity.z, wz, 13, dt);
      if (allowed && input.keys.has('Space') && !this.jumped) {
        body.velocity.y = 4.5;
        this.jumped = true;
        this.audio.sfx('step', 0.8);
      }
    } else {
      body.velocity.x = damp(body.velocity.x, wx, 2.2, dt);
      body.velocity.z = damp(body.velocity.z, wz, 2.2, dt);
    }
    if (!input.keys.has('Space')) this.jumped = false;

    const hs = Math.hypot(body.velocity.x, body.velocity.z);
    this.speed = hs;

    // Head bob + footstep audio.
    this.bobAmt = damp(this.bobAmt, this.grounded ? clamp(hs / 4, 0, 1) : 0, 8, dt);
    this.bobPhase += dt * (5.2 + hs * 0.7);
    if (this.grounded && hs > 0.6) {
      this.stepTimer -= dt * hs;
      if (this.stepTimer <= 0) {
        this.stepTimer = 1.35;
        this.audio.sfx('step', 0.55 + hs * 0.08);
      }
    }

    // Camera spring for bumps.
    this.camSpringVel += -this.camSpring * 90 * dt;
    this.camSpringVel *= Math.exp(-9 * dt);
    this.camSpring += this.camSpringVel * dt;
    this.camSpring = clamp(this.camSpring, -0.16, 0.12);

    this.updateCamera(dt, hs);
    this.updateArms(dt, hs);
    this.updateBody(dt, hs);
  }

  updateCamera(dt, hs) {
    const cam = this.camera;
    const bobY = Math.sin(this.bobPhase * 2) * 0.026 * this.bobAmt;
    const bobX = Math.cos(this.bobPhase) * 0.02 * this.bobAmt;
    const eye = this.eye;
    cam.position.set(
      eye.x + bobX * 0.6,
      eye.y + bobY + this.camSpring,
      eye.z,
    );
    // Lean into strafes and turns.
    const targetRoll = clamp(this.lean * 0.05, -0.09, 0.09);
    this.roll = damp(this.roll, targetRoll, 7, dt);
    cam.rotation.set(0, 0, 0);
    cam.rotateY(this.yaw);
    cam.rotateX(this.pitch);
    cam.rotateZ(this.roll);
    // Subtle FOV punch while sprinting.
    const targetFov = 72 + clamp(hs - 3, 0, 3) * 1.6;
    if (Math.abs(cam.fov - targetFov) > 0.05) {
      cam.fov = damp(cam.fov, targetFov, 5, dt);
      cam.updateProjectionMatrix();
    }
  }

  setHeld(type, mass) {
    this.heldType = type;
    this.heldMass = mass || 0;
  }

  setState(state) {
    this.state = state;
  }

  // Idle / walk / reach / grip / weld / pour / drive poses blended by weights.
  updateArms(dt, hs) {
    const R = this.arms.R, L = this.arms.L;
    const target = {
      reach: this.state === 'reach' ? 1 : 0,
      grip: this.heldType ? (this.heldMass > 40 ? 2 : 1) : 0,
      weld: this.torchOn && this.state === 'weld' ? 1 : 0,
      pour: this.state === 'pour' ? 1 : 0,
      drive: this.state === 'drive' ? 1 : 0,
    };
    this.reachWeight = damp(this.reachWeight, target.reach, 10, dt);
    this.gripWeight = damp(this.gripWeight, target.grip ? 1 : 0, 9, dt);
    this.weldWeight = damp(this.weldWeight, target.weld, 11, dt);
    this.pourWeight = damp(this.pourWeight, target.pour, 10, dt);
    this.driveWeight = damp(this.driveWeight, target.drive, 9, dt);

    const sway = Math.sin(this.bobPhase) * 0.035 * this.bobAmt;
    const swayY = Math.sin(this.bobPhase * 2 + 1) * 0.022 * this.bobAmt;
    this.breath += dt * 1.4;
    const breath = Math.sin(this.breath) * 0.008;

    const heavy = this.heldMass > 40 ? 1 : this.heldMass > 20 ? 0.55 : 0;
    const holdDist = 0.52 + heavy * 0.1;

    for (const arm of [L, R]) {
      const s = arm.s;
      const isRight = s > 0;
      // Base (idle / walk) hand position in camera space.
      let hx = 0.26 * s + sway * s * 0.4;
      let hy = -0.27 + swayY + breath;
      let hz = -0.52;

      // Reach: right hand forward.
      if (isRight) {
        hx = lerp(hx, 0.1, this.reachWeight);
        hy = lerp(hy, -0.16, this.reachWeight);
        hz = lerp(hz, -0.66, this.reachWeight);
      }

      // Grip: both hands around the hold point, heavier parts lower and wider.
      if (this.gripWeight > 0.001) {
        const gx = (0.15 + heavy * 0.07) * s;
        const gy = -0.2 - heavy * 0.09;
        const gz = -holdDist - 0.08;
        hx = lerp(hx, gx, this.gripWeight);
        hy = lerp(hy, gy, this.gripWeight);
        hz = lerp(hz, gz, this.gripWeight);
      }

      // Welding: right hand aims the torch at the seam, left hand steadies.
      if (this.weldWeight > 0.001) {
        if (isRight) {
          hx = lerp(hx, 0.13, this.weldWeight);
          hy = lerp(hy, -0.13, this.weldWeight);
          hz = lerp(hz, -0.62, this.weldWeight);
        } else {
          hx = lerp(hx, -0.19, this.weldWeight);
          hy = lerp(hy, -0.24, this.weldWeight);
          hz = lerp(hz, -0.5, this.weldWeight);
        }
      }

      // Pouring: right hand tips a can over, left hand supports.
      if (this.pourWeight > 0.001) {
        if (isRight) {
          hx = lerp(hx, 0.16, this.pourWeight);
          hy = lerp(hy, -0.1, this.pourWeight);
          hz = lerp(hz, -0.5, this.pourWeight);
        } else {
          hx = lerp(hx, -0.12, this.pourWeight);
          hy = lerp(hy, -0.26, this.pourWeight);
          hz = lerp(hz, -0.42, this.pourWeight);
        }
      }

      // Driving: hands on the rim, at 9 and 3 o'clock.
      if (this.driveWeight > 0.001) {
        hx = lerp(hx, 0.22 * s, this.driveWeight);
        hy = lerp(hy, -0.19, this.driveWeight);
        hz = lerp(hz, -0.46, this.driveWeight);
      }

      arm.handTarget.set(hx, hy, hz);
      // Heavy parts add a little lag to the arms.
      const lambda = 16 - heavy * 6;
      arm.curHand.lerp(arm.handTarget, 1 - Math.exp(-lambda * dt));

      const shoulder = tmpA.set(0.26 * s, -0.26, -0.02);
      const bend = new THREE.Vector3(0.55 * s, -0.75, 0.25).normalize();
      solveElbow(shoulder, arm.curHand, 0.34, 0.33, bend, arm.elbow);

      const upperFrom = shoulder.clone();
      spanSegment(arm.upper, upperFrom, arm.elbow, 0.32);
      spanSegment(arm.fore, arm.elbow, arm.curHand, 0.32);
      // Sleeve covers the upper forearm and stops in a rolled cuff.
      tmpC.copy(arm.elbow).lerp(arm.curHand, 0.42);
      tmpD.copy(tmpC).lerp(arm.curHand, 0.1);
      spanSegment(arm.foreSleeve, arm.elbow, tmpC, 0.15);
      spanSegment(arm.cuffRing, tmpC, tmpD, 0.036);

      // Hand orientation: palm faces the held object, fingers curl when gripping.
      const hand = arm.hand;
      hand.position.copy(arm.curHand);
      const toTarget = tmpB.copy(arm.curHand).sub(arm.elbow).normalize();
      const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, -1), toTarget);
      hand.quaternion.copy(q);
      hand.rotateZ(0.2 * s);
      hand.rotateX(-0.25 + this.gripWeight * 0.55 + this.pourWeight * 0.9);

      const curl = 0.3 + this.gripWeight * 0.95 + this.driveWeight * 0.78 + this.weldWeight * 0.55 + this.pourWeight * 0.45;
      const biasArr = [0.72, 1.06, 0.8];
      for (let i = 0; i < arm.fingers.length; i++) {
        const f = arm.fingers[i];
        const bias = 1 - Math.abs(i - 1.1) * 0.09;
        const wobble = Math.sin(this.bobPhase * 1.3 + i * 0.9) * 0.02;
        for (let j = 0; j < f.joints.length; j++) {
          const t = -curl * bias * biasArr[j] + wobble;
          f.joints[j].rotation.x = damp(f.joints[j].rotation.x, t, 18, dt);
        }
      }
      for (let j = 0; j < arm.thumbJoints.length; j++) {
        const t = -curl * (j ? 0.5 : 0.35);
        arm.thumbJoints[j].rotation.x = damp(arm.thumbJoints[j].rotation.x, t, 16, dt);
      }
      arm.thumbRoot.rotation.z = (-0.5 - curl * 0.25) * s;
    }

    // Torch: visible when equipped; tucked away while driving.
    this.torch.visible = this.torchOn && this.driveWeight < 0.4;
    if (this.torch.visible) {
      this.torch.rotation.set(0.1 + this.weldWeight * 0.15, 0.05, 0);
    }
  }

  torchTipWorld(out = new THREE.Vector3()) {
    this.torchTip.getWorldPosition(out);
    return out;
  }
}
