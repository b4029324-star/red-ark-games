import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { box, cyl, clamp, damp, TAU } from './util.js';
import { CAR_START, CHASSIS_HALF, CHASSIS_MASS, WHEEL_MOUNTS, createChassisBody, createVehicle, applyDrive, stabilizeVehicle } from './vehicle.js';
import { createPartMesh, PART_DEFS } from './parts.js';

const _v = new THREE.Vector3();
const _v2 = new THREE.Vector3();
const _q = new THREE.Quaternion();
const _q2 = new THREE.Quaternion();
const _cq = new CANNON.Quaternion();
const _cv = new CANNON.Vec3();
const _cv2 = new CANNON.Vec3();
const AXIS_X = new THREE.Vector3(1, 0, 0);

// Every bolt-on point, in chassis space (car faces -Z). `hinge` is where a
// door/hood/trunk pivots, relative to the mount centre.
export const MOUNTS = [
  { key: 'wheelFL', accepts: 'wheel', pos: [-0.86, -0.28, -1.32], wheel: true, label: 'front left wheel' },
  { key: 'wheelFR', accepts: 'wheel', pos: [0.86, -0.28, -1.32], wheel: true, label: 'front right wheel' },
  { key: 'wheelRL', accepts: 'wheel', pos: [-0.86, -0.28, 1.34], wheel: true, label: 'rear left wheel' },
  { key: 'wheelRR', accepts: 'wheel', pos: [0.86, -0.28, 1.34], wheel: true, label: 'rear right wheel' },
  { key: 'doorL', accepts: 'doorL', pos: [-0.93, 0.3, 0.16], hinge: [0, 0, -0.56], axis: 'y', dir: -1, label: 'left door' },
  { key: 'doorR', accepts: 'doorR', pos: [0.93, 0.3, 0.16], hinge: [0, 0, -0.56], axis: 'y', dir: 1, label: 'right door' },
  { key: 'hood', accepts: 'hood', pos: [0, 0.5, -1.45], hinge: [0, 0, 0.64], axis: 'x', dir: 1, label: 'hood' },
  { key: 'trunk', accepts: 'trunk', pos: [0, 0.5, 1.56], hinge: [0, 0, -0.45], axis: 'x', dir: 1, label: 'trunk lid' },
  { key: 'engine', accepts: 'engine', pos: [0, 0.12, -1.42], label: 'engine' },
  { key: 'radiator', accepts: 'radiator', pos: [0, 0.16, -1.92], label: 'radiator' },
  { key: 'battery', accepts: 'battery', pos: [0.5, 0.02, -1.16], label: 'battery' },
  { key: 'seat', accepts: 'seat', pos: [-0.42, 0.02, 0.3], label: 'driver seat' },
  { key: 'steering', accepts: 'steering', pos: [-0.42, 0.36, -0.42], label: 'steering wheel' },
  { key: 'headlightL', accepts: 'headlightL', pos: [-0.62, 0.2, -1.98], label: 'left headlight' },
  { key: 'headlightR', accepts: 'headlightR', pos: [0.62, 0.2, -1.98], label: 'right headlight' },
];

export const TOTAL_MOUNTS = MOUNTS.length;

export class Car {
  constructor({ scene, world, mats, audio, items = [] }) {
    this.scene = scene;
    this.world = world;
    this.mats = mats;
    this.audio = audio;
    this.items = items;

    this.chassisBody = createChassisBody(new CANNON.Vec3(CAR_START.x, CAR_START.y, CAR_START.z), null, CHASSIS_MASS);
    this.chassisBody.material = mats.physCar;
    world.addBody(this.chassisBody);
    this.vehicle = createVehicle(world, this.chassisBody);
    this.vehicle.addToWorld(world);
    this.vehicle.wheelInfos.forEach((w) => {
      w.suspensionStiffness = 0;
      w.frictionSlip = 0.02;
    });

    this.group = new THREE.Group();
    scene.add(this.group);
    this.buildChassis();

    this.slots = new Map();       // mountKey -> { type, item, welded, progress, pivot, wheelIndex }
    this.mounts = MOUNTS;
    world.addEventListener('preStep', () => this.pushOutItems());
    world.addEventListener('postStep', () => this.clampSpeed());
    this.mountMeshes = new Map(); // mountKey -> small marker
    this.buildMountMarkers();

    // Salvaged upgrades: each level costs scrap at the chassis and lifts one
    // number you can feel. Levels cap at 2.
    this.upg = { engine: 0, tyres: 0, tank: 0, cooling: 0 };
    this.fluids = { fuel: 0, oil: 0, coolant: 0 };
    this.heat = 0;
    this.running = false;
    this.stalled = false;
    this.wheelSpin = [0, 0, 0, 0];
    this.driveSpeed = 0;
    this.throttle = 0;
    this.steer = 0;
    this.brake = 0;
    this.panels = {};
    this.seams = [];
    this.ghost = null;
    this.ghostType = null;
    this.ghostMount = null;
    this.time = 0;
    this.headlightsOn = false;
    this.buildHeadlightGlow();
  }

  // ---------------------------------------------------------------- visuals
  buildChassis() {
    const m = this.mats;
    const g = this.group;
    const part = (mesh) => { mesh.castShadow = true; mesh.receiveShadow = true; g.add(mesh); return mesh; };

    part(box(1.74, 0.1, 3.92, m.rustDark, 0, -0.28, 0));           // floor pan
    for (const s of [-1, 1]) {
      part(box(0.11, 0.18, 3.96, m.rust, s * 0.74, -0.35, 0));     // frame rails
      part(box(0.1, 0.36, 2.86, m.rust, s * 0.9, 0.03, 0.18));     // sills
      const fender = part(box(0.32, 0.44, 1.16, m.rust, s * 0.72, 0.06, -1.5));
      fender.rotation.z = s * 0.05;
      part(box(0.3, 0.4, 1.05, m.rust, s * 0.78, 0.08, 1.5));      // rear quarters
      part(box(0.07, 0.56, 0.08, m.rust, s * 0.8, 0.44, -0.6));    // A pillars
      part(box(0.07, 0.56, 0.08, m.rust, s * 0.8, 0.44, 1.0));     // C pillars
      part(box(0.09, 0.09, 1.5, m.rust, s * 0.8, 0.71, 0.2));      // roof rails
      // Bare door frames read as "missing door" from a distance.
      part(box(0.06, 0.07, 1.1, m.rust, s * 0.9, -0.14, 0.16));
    }
    part(box(1.7, 0.08, 1.62, m.rust, 0, 0.72, 0.2));              // roof
    part(box(1.82, 0.52, 0.1, m.rust, 0, 0.1, 2.0));               // tail panel
    part(box(1.82, 0.34, 0.1, m.rustDark, 0, -0.08, -2.0));        // front cross member
    part(box(1.66, 0.14, 0.34, m.rustDark, 0, 0.3, -0.66));        // dash
    part(box(0.34, 0.34, 0.1, m.rustDark, -0.42, 0.3, -0.86));     // gauge pod
    // Bare seat pan and steering column stub.
    part(box(0.5, 0.08, 0.5, m.metalDark, -0.42, -0.2, 0.3));
    part(cyl(0.045, 0.045, 0.5, 8, m.metalDark, -0.42, 0.06, -0.62));
    // Exhaust and fuel tank, so the shell has some silhouette underneath.
    part(cyl(0.06, 0.06, 2.4, 8, m.metalDark, 0.6, -0.4, 0.6));
    part(box(0.8, 0.22, 0.6, m.rustDark, 0, -0.34, 1.55));
    for (const s of [-1, 1]) {
      for (const z of [-1.32, 1.34]) {
        const axle = cyl(0.05, 0.05, 1.6, 6, m.metalDark, 0, -0.28, z);
        axle.rotation.z = Math.PI / 2;
        part(axle);
      }
    }
    g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  }

  buildMountMarkers() {
    const geo = new THREE.TorusGeometry(0.13, 0.012, 6, 16);
    const mat = new THREE.MeshBasicMaterial({ color: 0x8fe3c0, transparent: true, opacity: 0.0, depthWrite: false });
    for (const mnt of MOUNTS) {
      const ring = new THREE.Mesh(geo, mat.clone());
      ring.position.set(...mnt.pos);
      ring.rotation.x = Math.PI / 2;
      ring.visible = false;
      ring.renderOrder = 4;
      this.group.add(ring);
      this.mountMeshes.set(mnt.key, ring);
    }
  }

  buildHeadlightGlow() {
    this.headlightLight = new THREE.PointLight(0xffe0a0, 0, 22, 2);
    this.headlightLight.position.set(0, 0.2, -3.2);
    this.group.add(this.headlightLight);
  }

  // ---------------------------------------------------------------- slots
  slot(key) { return this.slots.get(key); }
  isWelded(key) { const s = this.slots.get(key); return !!(s && s.welded); }
  isPlaced(key) { return this.slots.has(key); }

  get weldedCount() {
    let n = 0;
    for (const s of this.slots.values()) if (s.welded) n++;
    return n;
  }

  get wheelCount() {
    let n = 0;
    for (const k of ['wheelFL', 'wheelFR', 'wheelRL', 'wheelRR']) if (this.isWelded(k)) n++;
    return n;
  }

  get hasEngine() { return this.isWelded('engine'); }
  get hasBattery() { return this.isWelded('battery'); }
  get hasSteering() { return this.isWelded('steering'); }
  get hasSeat() { return this.isWelded('seat'); }
  get hasRadiator() { return this.isWelded('radiator'); }
  get canStart() { return this.hasEngine && this.hasBattery && this.fluids.fuel > 2; }
  get canDrive() { return this.wheelCount === 4 && this.hasEngine; }

  get powerMul() { return 1 + this.upg.engine * 0.18; }
  get topSpeed() { return 27 * (1 + this.upg.engine * 0.1); }
  get gripMul() { return 1 + this.upg.tyres * 0.28; }
  get burnMul() { return 1 - this.upg.tank * 0.2; }
  get heatMul() { return 1 - this.upg.cooling * 0.16; }

  // Tyres are tuned after welding too, so an upgrade lifts every fitted wheel.
  applyGrip() {
    for (const [key, slot] of this.slots) {
      if (!slot.welded || !key.startsWith('wheel')) continue;
      this.vehicle.wheelInfos[slot.wheelIndex].frictionSlip = 3.4 * this.gripMul;
    }
  }

  // Finds the mount a held part would snap to, judged against the view ray.
  bestMount(type, origin, dir, maxDist = 5.2) {
    let best = null, bestScore = Infinity;
    for (const mnt of MOUNTS) {
      if (this.slots.has(mnt.key)) continue;
      if (mnt.accepts !== type) continue;
      this.group.localToWorld(_v.set(...mnt.pos));
      _v2.subVectors(_v, origin);
      const t = _v2.dot(dir);
      if (t < 0.2 || t > maxDist) continue;
      const perp = Math.sqrt(Math.max(0, _v2.lengthSq() - t * t));
      if (perp > 0.85) continue;
      const score = perp + t * 0.12;
      if (score < bestScore) { bestScore = score; best = mnt; }
    }
    return best;
  }

  showGhost(type, mount) {
    if (this.ghostType === type && this.ghostMount === mount.key) return;
    this.clearGhost();
    if (!mount) return;
    this.ghost = createPartMesh(type, this.mats);
    this.ghost.traverse((o) => { if (o.isMesh) { o.material = this.mats.ghost; o.castShadow = false; } });
    this.ghost.position.set(...mount.pos);
    this.ghost.rotation.y = 0;
    this.ghost.renderOrder = 3;
    this.group.add(this.ghost);
    this.ghostType = type;
    this.ghostMount = mount.key;
  }

  clearGhost() {
    if (this.ghost) {
      this.group.remove(this.ghost);
      this.ghost = null;
    }
    this.ghostType = null;
    this.ghostMount = null;
  }

  // Attaches a held item to the chassis, not yet welded.
  place(item, mount) {
    this.world.removeBody(item.body);
    item.placed = true;
    item.mount = mount.key;
    item.welded = false;
    const mesh = item.mesh;
    const slot = { type: item.type, item, welded: false, progress: 0, pivot: null, wheelIndex: -1 };

    if (mount.wheel) {
      const idx = MOUNTS.indexOf(mount);
      slot.wheelIndex = idx;
      this.scene.add(mesh);
      mesh.visible = true;
      this.wheelSpin[idx] = 0;
    } else if (mount.hinge) {
      const pivot = new THREE.Group();
      pivot.position.set(mount.pos[0] + mount.hinge[0], mount.pos[1] + mount.hinge[1], mount.pos[2] + mount.hinge[2]);
      this.group.add(pivot);
      mesh.position.set(-mount.hinge[0], -mount.hinge[1], -mount.hinge[2]);
      mesh.quaternion.identity();
      pivot.add(mesh);
      slot.pivot = pivot;
      this.panels[mount.key] = { open: false, angle: 0, target: 0 };
    } else {
      this.group.add(mesh);
      mesh.position.set(...mount.pos);
      mesh.quaternion.identity();
    }
    mesh.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
    this.slots.set(mount.key, slot);
    this.audio.sfx('clank', 0.8);
    return slot;
  }

  // Progress the weld on a placed part. Returns true on completion.
  weld(key, dt, rate = 0.52) {
    const slot = this.slots.get(key);
    if (!slot || slot.welded) return false;
    slot.progress = clamp(slot.progress + dt * rate, 0, 1);
    if (slot.progress >= 1) {
      this.finishWeld(key, slot);
      return true;
    }
    return false;
  }

  finishWeld(key, slot) {
    slot.welded = true;
    slot.progress = 1;
    slot.item.welded = true;
    this.chassisBody.mass += slot.item.def.mass;
    this.chassisBody.updateMassProperties();
    this.addSeam(slot);
    this.audio.sfx('weldDone', 1);
    if (key.startsWith('wheel')) {
      const w = this.vehicle.wheelInfos[slot.wheelIndex];
      w.suspensionStiffness = 34;
      w.frictionSlip = 3.4 * this.gripMul;
    }
  }

  addSeam(slot) {
    const mnt = MOUNTS.find((m) => m.key === slot.item.mount);
    if (!mnt) return;
    const geo = new THREE.BoxGeometry(0.5, 0.02, 0.5);
    const mesh = new THREE.Mesh(geo, this.mats.seam.clone());
    mesh.position.set(...mnt.pos);
    this.group.add(mesh);
    this.seams.push({ mesh, life: 1.6 });
  }

  // Detach a placed (not yet welded) part, back into the world.
  detach(key) {
    const slot = this.slots.get(key);
    if (!slot || slot.welded) return null;
    return this.removePart(key);
  }

  // Detach a welded part back into the sand. Returns the item.
  unweld(key) {
    const slot = this.slots.get(key);
    if (!slot || !slot.welded) return null;
    return this.removePart(key);
  }

  removePart(key) {
    const slot = this.slots.get(key);
    const mnt = MOUNTS.find((m) => m.key === key);
    const mesh = slot.item.mesh;
    // World transform before detaching.
    mesh.updateWorldMatrix(true, false);
    const worldPos = new THREE.Vector3();
    const worldQuat = new THREE.Quaternion();
    mesh.getWorldPosition(worldPos);
    mesh.getWorldQuaternion(worldQuat);
    if (mesh.parent) mesh.parent.remove(mesh);

    // Nudge the freed part out of the chassis: a body spawned overlapping it
    // gets ejected by the solver and can launch the whole car.
    const local = this.group.worldToLocal(worldPos.clone());
    const pad = 0.18;
    const cx = CHASSIS_HALF[0] + pad, cy = CHASSIS_HALF[1] + pad + 0.3, cz = CHASSIS_HALF[2] + pad;
    if (Math.abs(local.x) < cx && Math.abs(local.y) < cy && Math.abs(local.z) < cz) {
      const dx = cx - Math.abs(local.x), dz = cz - Math.abs(local.z);
      if (dx < dz) local.x = Math.sign(local.x || 1) * cx;
      else local.z = Math.sign(local.z || 1) * cz;
      this.group.localToWorld(local);
      worldPos.copy(local);
      worldPos.y = Math.max(worldPos.y, 0.5);
    }

    if (slot.welded) {
      this.chassisBody.mass = Math.max(300, this.chassisBody.mass - slot.item.def.mass);
      this.chassisBody.updateMassProperties();
      this.audio.sfx('unweld', 1);
    } else {
      this.audio.sfx('clank', 0.6);
    }

    if (mnt.wheel) {
      this.vehicle.wheelInfos[slot.wheelIndex].suspensionStiffness = 0;
      this.vehicle.wheelInfos[slot.wheelIndex].frictionSlip = 0.02;
      this.wheelSpin[slot.wheelIndex] = 0;
    }
    if (slot.pivot) {
      this.group.remove(slot.pivot);
      this.panels[key] = { open: false, angle: 0, target: 0 };
    }
    this.slots.delete(key);

    // Drop it into the world as a free body again.
    this.scene.add(mesh);
    mesh.position.copy(worldPos);
    mesh.quaternion.copy(worldQuat);
    const def = slot.item.def;
    const [hx, hy, hz] = def.shape === 'cyl' ? [def.size[0], def.size[1], def.size[0]] : def.size;
    const body = new CANNON.Body({
      mass: def.mass,
      shape: new CANNON.Box(new CANNON.Vec3(hx, hy, hz)),
      position: new CANNON.Vec3(worldPos.x, worldPos.y, worldPos.z),
      linearDamping: 0.12,
      angularDamping: 0.35,
      material: this.mats.physPart,
    });
    body.quaternion.set(worldQuat.x, worldQuat.y, worldQuat.z, worldQuat.w);
    body.velocity.set(0, 1.4, 0);
    body.collisionFilterGroup = 4;
    body.allowSleep = true;
    this.world.addBody(body);
    slot.item.body = body;
    slot.item.placed = false;
    slot.item.welded = false;
    slot.item.mount = null;
    return slot.item;
  }

  togglePanel(key) {
    const p = this.panels[key];
    if (!p) return false;
    p.target = p.target > 0.5 ? 0 : 1;
    p.open = p.target > 0.5;
    this.audio.sfx(p.open ? 'clank' : 'thud', 0.7);
    return true;
  }

  // ---------------------------------------------------------------- fluids
  pour(kind, amount) {
    if (!(kind in this.fluids)) return false;
    if (this.fluids[kind] >= 100) return false;
    this.fluids[kind] = clamp(this.fluids[kind] + amount, 0, 100);
    return true;
  }

  // ---------------------------------------------------------------- driving
  enterDrive() {
    if (!this.canDrive) return false;
    return true;
  }

  startEngine() {
    if (!this.canStart || this.heat > 100) return false;
    this.running = true;
    this.stalled = false;
    this.audio.sfx('start', 1);
    return true;
  }

  stopEngine() {
    this.running = false;
    this.audio.stopEngineSound();
  }

  updateDriving(dt, { throttle, steer, brake }) {
    this.throttle = throttle;
    this.steer = steer;
    this.brake = brake;
    const v = this.chassisBody.velocity;
    const speed = Math.hypot(v.x, v.z);
    this.driveSpeed = speed;

    const alive = this.running && !this.stalled && this.fluids.fuel > 0 && this.wheelCount > 0 && this.hasEngine;
    if (alive) {
      applyDrive(this.vehicle, { throttle, brake, steer, speed, dt, maxForce: 2400 * this.powerMul, topSpeed: this.topSpeed });
      stabilizeVehicle(this.chassisBody);
      // Fuel burn scales with load; oil and coolant seep slowly.
      this.fluids.fuel = Math.max(0, this.fluids.fuel - (0.16 + Math.abs(throttle) * 0.5) * this.burnMul * dt);
      this.fluids.oil = Math.max(0, this.fluids.oil - 0.03 * dt);
      this.fluids.coolant = Math.max(0, this.fluids.coolant - 0.035 * dt);
      const cooling = this.hasRadiator && this.fluids.coolant > 1 ? 1 : 0.06;
      // Load heats the block; cooling scales with how hot it already is, so a
      // working radiator settles near 75C while a missing one climbs past 112C.
      this.heat += (Math.abs(throttle) * 2.4 + speed * 0.06) * dt * (1.25 - cooling * 0.55) * this.heatMul - cooling * (0.9 + this.heat * 0.025) * dt;
      this.heat = clamp(this.heat, 0, 130);
      if (this.fluids.fuel <= 0) {
        this.stalled = true;
        this.audio.sfx('stall', 1);
      } else if (this.heat > 112) {
        this.stalled = true;
        this.audio.sfx('stall', 1);
      }
    } else {
      applyDrive(this.vehicle, { throttle: 0, brake: brake > 0 ? brake : 0, steer: 0, speed, dt });
      stabilizeVehicle(this.chassisBody);
      this.heat = Math.max(0, this.heat - dt * 3.2);
      if (this.fluids.fuel <= 0 && !this.stalled) {
        this.stalled = true;
        this.running = false;
        this.audio.sfx('stall', 1);
        this.audio.stopEngineSound();
      }
      if (this.fluids.fuel > 0 && this.heat < 96) this.stalled = false;
    }

    // Engine audio follows RPM, which follows throttle and speed.
    const rpm01 = clamp(Math.abs(throttle) * 0.75 + speed / 30 * 0.6 + (alive ? 0.18 : 0), 0, 1);
    if (this.running) this.audio.setEngine(rpm01, Math.abs(throttle), true);
    this.headlightsOn = this.running && this.isWelded('headlightL') && this.isWelded('headlightR');
  }


  // Free items must never sit inside the chassis: a deep overlap makes the
  // solver eject them and can launch the car.
  pushOutItems() {
    const b = this.chassisBody;
    const q = b.quaternion;
    q.conjugate(_cq);
    for (const it of this.items) {
      const body = it.body;
      if (!body || !body.world || it.placed || it.welded) continue;
      _cv.set(body.position.x - b.position.x, body.position.y - b.position.y, body.position.z - b.position.z);
      _cq.vmult(_cv, _cv2);
      const ox = 1.02 - Math.abs(_cv2.x), oy = 0.5 - Math.abs(_cv2.y), oz = 2.1 - Math.abs(_cv2.z);
      if (ox <= 0 || oy <= 0 || oz <= 0) continue;
      if (ox <= oy && ox <= oz) _cv2.x = Math.sign(_cv2.x || 1) * 1.14;
      else if (oy <= oz) _cv2.y = Math.sign(_cv2.y || 1) * 0.62;
      else _cv2.z = Math.sign(_cv2.z || 1) * 2.22;
      q.vmult(_cv2, _cv);
      body.position.set(b.position.x + _cv.x, b.position.y + _cv.y, b.position.z + _cv.z);
      body.velocity.set(0, Math.max(0, body.velocity.y), 0);
      body.angularVelocity.set(0, 0, 0);
    }
  }

  // Safety net against solver explosions: a deep penetration must never turn a
  // loose part into a missile, nor launch the car.
  clampSpeed() {
    const v = this.chassisBody.velocity;
    const sp = v.length();
    if (sp > 34) v.scale(34 / sp, v);
    if (Math.abs(v.y) > 12) v.y = Math.sign(v.y) * 12;
    for (const it of this.items) {
      const b = it.body;
      if (!b || !b.world || it.welded) continue;
      const s = b.velocity.length();
      if (s > 26) b.velocity.scale(26 / s, b.velocity);
      const a = b.angularVelocity.length();
      if (a > 30) b.angularVelocity.scale(30 / a, b.angularVelocity);
    }
  }

  // ---------------------------------------------------------------- per frame
  update(dt, camera) {
    this.time += dt;
    const b = this.chassisBody;
    this.group.position.set(b.position.x, b.position.y, b.position.z);
    this.group.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w);

    // Wheels follow suspension, steering and spin.
    for (let i = 0; i < 4; i++) {
      const key = MOUNTS[i].key;
      const slot = this.slots.get(key);
      if (!slot) continue;
      this.vehicle.updateWheelTransform(i);
      const wt = this.vehicle.wheelInfos[i].worldTransform;
      const mesh = slot.item.mesh;
      mesh.position.set(wt.position.x, wt.position.y, wt.position.z);
      const fwd = this.chassisBody.velocity;
      const localV = this.chassisBody.quaternion.inverse().vmult(fwd);
      this.wheelSpin[i] += (localV.z / 0.4) * dt;
      _q.set(wt.quaternion.x, wt.quaternion.y, wt.quaternion.z, wt.quaternion.w);
      _q2.setFromAxisAngle(AXIS_X, this.wheelSpin[i]);
      mesh.quaternion.copy(_q).multiply(_q2);
    }

    // Doors, hood, trunk easing open and shut.
    for (const [key, p] of Object.entries(this.panels)) {
      const slot = this.slots.get(key);
      if (!slot || !slot.pivot) continue;
      p.angle = damp(p.angle, p.target, 7, dt);
      const mnt = MOUNTS.find((m) => m.key === key);
      const amt = p.angle * (mnt.axis === 'y' ? 1.15 : 1.25) * (mnt.dir || 1);
      if (mnt.axis === 'y') slot.pivot.rotation.y = amt;
      else slot.pivot.rotation.x = amt;
    }

    // Steering wheel turns with the front wheels.
    const sw = this.slots.get('steering');
    if (sw && !sw.pivot) sw.item.mesh.rotation.z = -this.steer * 2.6;

    // Weld seams fade out.
    for (let i = this.seams.length - 1; i >= 0; i--) {
      const s = this.seams[i];
      s.life -= dt;
      s.mesh.material.opacity = Math.max(0, s.life / 1.6) * 0.9;
      s.mesh.scale.setScalar(1 + (1 - s.life / 1.6) * 0.5);
      if (s.life <= 0) {
        this.group.remove(s.mesh);
        s.mesh.material.dispose();
        this.seams.splice(i, 1);
      }
    }

    // Mount rings only show while carrying something.
    const showRings = !!(camera && this.showRingsFor);
    for (const [key, ring] of this.mountMeshes) {
      const free = !this.slots.has(key);
      const isTarget = this.ghostMount === key;
      ring.visible = showRings && free;
      if (ring.visible) {
        ring.material.opacity = isTarget ? 0.9 : 0.22;
        ring.rotation.z += dt * 0.7;
      }
    }
    if (this.ghost) {
      this.ghost.rotation.y += dt * 0.6;
      const t = 0.28 + Math.sin(this.time * 5) * 0.06;
      this.ghost.traverse((o) => { if (o.isMesh) o.material.opacity = t; });
    }

    // Headlight glow.
    this.headlightLight.intensity = damp(this.headlightLight.intensity, this.headlightsOn ? 1.6 : 0, 4, dt);
  }

  get driverEye() {
    return _v.set(-0.42, 0.6, 0.32).applyMatrix4(this.group.matrixWorld);
  }

  get driverEyeLocal() {
    return new THREE.Vector3(-0.42, 0.6, 0.32);
  }

  // Distance from a world point to a welded/placed part, for aiming.
  partDistance(key, point) {
    const slot = this.slots.get(key);
    if (!slot) return Infinity;
    slot.item.mesh.getWorldPosition(_v);
    return _v.distanceTo(point);
  }

  reset() {
    // Put the chassis back at the start line and clear every mount.
    for (const key of [...this.slots.keys()]) {
      const slot = this.slots.get(key);
      const mesh = slot.item.mesh;
      if (mesh.parent) mesh.parent.remove(mesh);
      this.scene.remove(mesh);
      this.slots.delete(key);
    }
    this.panels = {};
    this.fluids = { fuel: 0, oil: 0, coolant: 0 };
    this.heat = 0;
    this.running = false;
    this.stalled = false;
    this.chassisBody.mass = CHASSIS_MASS;
    this.applyGrip();
    this.chassisBody.updateMassProperties();
    this.chassisBody.position.set(CAR_START.x, CAR_START.y, CAR_START.z);
    this.chassisBody.quaternion.set(0, 0, 0, 1);
    this.chassisBody.velocity.setZero();
    this.chassisBody.angularVelocity.setZero();
    this.vehicle.wheelInfos.forEach((w) => { w.suspensionStiffness = 0; w.frictionSlip = 0.02; });
  }
}
