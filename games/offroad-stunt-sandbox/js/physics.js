// Dependency-free vehicle physics: raycast suspension, tire friction,
// rigid-body pitch/roll/yaw, rider weight-shift and wheelie balance.
// Runs in Node for tests and in the browser for the game.

export const GRAVITY = 9.81;

export class Vec3 {
  constructor(x = 0, y = 0, z = 0) { this.x = x; this.y = y; this.z = z; }
  set(x, y, z) { this.x = x; this.y = y; this.z = z; return this; }
  copy(v) { this.x = v.x; this.y = v.y; this.z = v.z; return this; }
  clone() { return new Vec3(this.x, this.y, this.z); }
  add(v) { this.x += v.x; this.y += v.y; this.z += v.z; return this; }
  sub(v) { this.x -= v.x; this.y -= v.y; this.z -= v.z; return this; }
  addScaled(v, s) { this.x += v.x * s; this.y += v.y * s; this.z += v.z * s; return this; }
  scale(s) { this.x *= s; this.y *= s; this.z *= s; return this; }
  dot(v) { return this.x * v.x + this.y * v.y + this.z * v.z; }
  cross(v) {
    const { x, y, z } = this;
    this.x = y * v.z - z * v.y;
    this.y = z * v.x - x * v.z;
    this.z = x * v.y - y * v.x;
    return this;
  }
  length() { return Math.hypot(this.x, this.y, this.z); }
  lengthSq() { return this.x * this.x + this.y * this.y + this.z * this.z; }
  normalize() { const l = this.length() || 1; this.x /= l; this.y /= l; this.z /= l; return this; }
  lerp(v, t) { this.x += (v.x - this.x) * t; this.y += (v.y - this.y) * t; this.z += (v.z - this.z) * t; return this; }
  applyAxisAngle(axis, angle) {
    const c = Math.cos(angle), s = Math.sin(angle);
    const { x, y, z } = this;
    const dot = axis.x * x + axis.y * y + axis.z * z;
    const cx = axis.y * z - axis.z * y;
    const cy = axis.z * x - axis.x * z;
    const cz = axis.x * y - axis.y * x;
    this.x = x * c + cx * s + axis.x * dot * (1 - c);
    this.y = y * c + cy * s + axis.y * dot * (1 - c);
    this.z = z * c + cz * s + axis.z * dot * (1 - c);
    return this;
  }
  applyQuat(q) {
    const { x, y, z } = this;
    const ix = q.w * x + q.y * z - q.z * y;
    const iy = q.w * y + q.z * x - q.x * z;
    const iz = q.w * z + q.x * y - q.y * x;
    const iw = -q.x * x - q.y * y - q.z * z;
    this.x = ix * q.w + iw * -q.x + iy * -q.z - iz * -q.y;
    this.y = iy * q.w + iw * -q.y + iz * -q.x - ix * -q.z;
    this.z = iz * q.w + iw * -q.z + ix * -q.y - iy * -q.x;
    return this;
  }
}

export class Quat {
  constructor(x = 0, y = 0, z = 0, w = 1) { this.x = x; this.y = y; this.z = z; this.w = w; }
  copy(q) { this.x = q.x; this.y = q.y; this.z = q.z; this.w = q.w; return this; }
  setFromAxisAngle(axis, angle) {
    const h = angle * 0.5, s = Math.sin(h);
    this.x = axis.x * s; this.y = axis.y * s; this.z = axis.z * s; this.w = Math.cos(h);
    return this;
  }
  setFromEuler(pitch, yaw, roll) {
    const cp = Math.cos(pitch / 2), sp = Math.sin(pitch / 2);
    const cy = Math.cos(yaw / 2), sy = Math.sin(yaw / 2);
    const cr = Math.cos(roll / 2), sr = Math.sin(roll / 2);
    // q = qY * qX * qZ
    const qx = { x: sp, y: 0, z: 0, w: cp };
    const qy = { x: 0, y: sy, z: 0, w: cy };
    const qz = { x: 0, y: 0, z: sr, w: cr };
    const m = (a, b) => ({
      x: a.w * b.x + a.x * b.w + a.y * b.z - a.z * b.y,
      y: a.w * b.y - a.x * b.z + a.y * b.w + a.z * b.x,
      z: a.w * b.z + a.x * b.y - a.y * b.x + a.z * b.w,
      w: a.w * b.w - a.x * b.x - a.y * b.y - a.z * b.z,
    });
    const q = m(m(qy, qx), qz);
    this.x = q.x; this.y = q.y; this.z = q.z; this.w = q.w;
    return this.normalize();
  }
  normalize() {
    const l = Math.hypot(this.x, this.y, this.z, this.w) || 1;
    this.x /= l; this.y /= l; this.z /= l; this.w /= l; return this;
  }
  conjugate() { return new Quat(-this.x, -this.y, -this.z, this.w); }
  multiply(q) {
    const { x, y, z, w } = this;
    this.x = w * q.x + x * q.w + y * q.z - z * q.y;
    this.y = w * q.y - x * q.z + y * q.w + z * q.x;
    this.z = w * q.z + x * q.y - y * q.x + z * q.w;
    this.w = w * q.w - x * q.x - y * q.y - z * q.z;
    return this;
  }
  rotateVec(v) { return v.clone().applyQuat(this); }
  slerp(q, t) {
    let cos = this.x * q.x + this.y * q.y + this.z * q.z + this.w * q.w;
    let qx = q.x, qy = q.y, qz = q.z, qw = q.w;
    if (cos < 0) { cos = -cos; qx = -qx; qy = -qy; qz = -qz; qw = -qw; }
    if (cos > 0.9995) {
      this.x += (qx - this.x) * t; this.y += (qy - this.y) * t;
      this.z += (qz - this.z) * t; this.w += (qw - this.w) * t;
      return this.normalize();
    }
    const th = Math.acos(cos), s = Math.sin(th);
    const a = Math.sin((1 - t) * th) / s, b = Math.sin(t * th) / s;
    this.x = this.x * a + qx * b; this.y = this.y * a + qy * b;
    this.z = this.z * a + qz * b; this.w = this.w * a + qw * b;
    return this;
  }
}

const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

const TMP_HUB = new Vec3();
const TMP_Q = new Quat();
const V_UP = new Vec3(0, 1, 0);
const V_FWD = new Vec3(0, 0, -1);
const V_RIGHT = new Vec3(1, 0, 0);

export class VehiclePhysics {
  constructor(spec) {
    this.spec = spec;
    this.mass = spec.mass;
    this.invMass = 1 / spec.mass;
    const d = spec.dims;
    const s = 0.72; // real vehicles carry less pitch/roll inertia than a solid box
    this.inertia = new Vec3(
      (this.mass / 12) * (d.h * d.h + d.l * d.l) * s,
      (this.mass / 12) * (d.w * d.w + d.l * d.l) * s,
      (this.mass / 12) * (d.h * d.h + d.w * d.w) * s * 0.85
    );
    this.invInertia = new Vec3(1 / this.inertia.x, 1 / this.inertia.y, 1 / this.inertia.z);
    this.wheels = spec.wheels.map((w) => ({
      local: new Vec3(w.x, w.y, w.z),
      r: w.r, steer: w.steer, drive: w.drive, brake: w.brake,
      rest: w.rest, spring: w.spring, damp: w.damp,
      comp: 0, prevComp: 0, contact: false, normal: new Vec3(0, 1, 0),
      point: new Vec3(), center: new Vec3(), surface: 2, load: 0,
      spin: 0, spinVel: 0, slip: 0, steerAngle: 0, lift: 0,
    }));
    this.pos = new Vec3();
    this.vel = new Vec3();
    this.quat = new Quat();
    this.angVel = new Vec3(); // body-local
    this.input = { throttle: 0, brake: 0, steer: 0, lean: 0, airPitch: 0, airYaw: 0, airRoll: 0 };
    this.assist = spec.assist ?? 0.7;
    // rider roll servo: how fast the rider can pull the chassis back to the
    // target lean (1/s)
    this.rollBlend = 13;
    this.leanTarget = 0;
    this.reset(0, 0, 0);
  }

  // chassis height that puts every wheel just touching flat ground; spawning
  // higher makes the suspension bottom out and punt the vehicle on frame one
  get restHeight() {
    let lo = Infinity;
    for (const w of this.spec.wheels) lo = Math.min(lo, w.y - w.rest - w.r);
    return -lo + 0.03;
  }

  reset(x, z, yaw = 0, y = null) {
    this.pos.set(x, y == null ? this.restHeight : y, z);
    this.vel.set(0, 0, 0);
    this.quat.setFromEuler(0, yaw, 0);
    this.angVel.set(0, 0, 0);
    this.pitch = 0; this.roll = 0; this.rollRate = 0; this.pitchRate = 0;
    this.leanTarget = 0;
    this.heading = yaw; this.yaw = yaw;
    this.speed = 0; this.forwardSpeed = 0; this.lateralSpeed = 0;
    this.grounded = false; this.airTime = 0; this.airStartSpeed = 0;
    this.wheelie = false; this.wheelieTime = 0; this.wheelieDist = 0; this.bestWheelie = 0;
    this.crashed = false; this.crashReason = '';
    this.lastLanding = null; this.landingTimer = 0;
    this.wheelSpin = 0; this.rearSlip = 0; this.rpm = this.spec.engine.idleRpm;
    this.pitchScale = 1.35;
    this.leanShift = 0; this.steerSmooth = 0; this.throttleSmooth = 0; this.brakeSmooth = 0;
    this.surface = 2; this.impact = 0; this.airControlLock = 0;
    this.time = 0; this.odo = 0;
    this.wheels.forEach((w) => { w.comp = 0; w.prevComp = 0; w.contact = false; w.spin = 0; w.spinVel = 0; });
    this._up = new Vec3(0, 1, 0); this._fwd = new Vec3(0, 0, -1); this._right = new Vec3(1, 0, 0);
  }

  setInput(input) {
    Object.assign(this.input, input);
  }

  get up() { return this._up; }
  get forward() { return this._fwd; }
  get right() { return this._right; }

  engineForceAtSpeed(v) {
    const e = this.spec.engine;
    const top = e.topSpeed;
    const t = clamp(Math.abs(v) / top, 0, 1);
    let f = e.maxForce * (1 - Math.pow(t, e.curvePower));
    if (e.type === '2t') {
      // narrow powerband: soft off the pipe, hard on it
      const band = smoothstep(0.06, 0.3, t) * (1 - smoothstep(0.72, 1.0, t) * 0.35);
      f *= 0.42 + 0.58 * band;
    } else if (e.type === 'ev') {
      f = e.maxForce * (t < 0.7 ? 1 : 1 - (t - 0.7) / 0.3);
    }
    return Math.max(0, f);
  }

  step(dt, terrain, input) {
    if (input) this.setInput(input);
    dt = Math.min(dt, 1 / 45);
    if (dt <= 0) return;
    this.time += dt;
    const inp = this.input;
    const spec = this.spec;

    // smooth controls (electric has a silkier throttle)
    const thSpeed = spec.engine.type === 'ev' ? 14 : 9;
    this.throttleSmooth = lerp(this.throttleSmooth, clamp(inp.throttle, 0, 1), clamp(dt * thSpeed, 0, 1));
    this.brakeSmooth = lerp(this.brakeSmooth, clamp(inp.brake, 0, 1), clamp(dt * 12, 0, 1));
    this.steerSmooth = lerp(this.steerSmooth, clamp(inp.steer, -1, 1), clamp(dt * 8, 0, 1));
    this.leanShift = lerp(this.leanShift, clamp(inp.lean, -1, 1), clamp(dt * spec.lean.rate, 0, 1));

    const q = this.quat;
    const up = this._up.copy(V_UP).applyQuat(q);
    const fwd = this._fwd.copy(V_FWD).applyQuat(q);
    const right = this._right.copy(V_RIGHT).applyQuat(q);

    const force = new Vec3(0, -this.mass * GRAVITY, 0);
    const torque = new Vec3();

    // ---- suspension + tire contacts ----
    let contacts = 0;
    let rearLoad = 0, frontLoad = 0;
    const frontWasDown = this.wheels.some((w) => w.local.z < 0 && w.contact);
    // Rider assist: the simulated rider feathers the clutch/throttle around the
    // balance point instead of holding full power and looping out.
    const inWheelie = !frontWasDown && this.pitch > 0.28;
    const driveScale = inWheelie
      ? clamp(1 - this.assist * (0.55 + (this.pitch - 0.5) * 2.6), 0.1, 1)
      : 1;
    const groundNormal = new Vec3(0, 1, 0);
    const down = up.clone().scale(-1);
    const vAt = new Vec3();
    const contactVel = new Vec3();
    const wheelFwd = new Vec3();
    const wheelLat = new Vec3();

    for (let i = 0; i < this.wheels.length; i++) {
      const w = this.wheels[i];
      w.prevComp = w.comp;
      const attach = w.local.clone().applyQuat(q).add(this.pos);
      // Hub at full extension: suspension travel runs along the chassis up axis.
      const hubRest = attach.clone().addScaled(up, -w.rest);
      const surf = terrain.surfaceAt(hubRest.x, hubRest.z);
      w.surface = surf.id;
      const gy = terrain.heightAt(hubRest.x, hubRest.z);
      const n = terrain.normalAt(hubRest.x, hubRest.z, groundNormal);
      const gap = hubRest.y - gy - w.r;
      w.lift = clamp(1 - gap / w.rest, 0, 1);

      if (gap > w.rest + 0.02) {
        w.contact = false;
        w.comp = 0;
        w.load = 0;
        w.center.copy(hubRest);
        w.point.copy(hubRest).addScaled(V_UP, -w.r);
        w.spinVel = lerp(w.spinVel, this.forwardSpeed / w.r, 0.05);
        w.spin += w.spinVel * dt;
        continue;
      }
      w.contact = true;
      contacts++;
      const comp = clamp((gy + w.r - hubRest.y) / Math.max(0.25, up.y), 0, w.rest);
      w.comp = comp;
      const compVel = clamp((comp - w.prevComp) / dt, -2.5, 2.5);
      const bump = comp > w.rest * 0.9 ? (comp - w.rest * 0.9) * w.spring * 1.2 : 0;
      let suspF = w.spring * comp + w.damp * compVel + bump;
      // a real damper blows off: capping the per-wheel load stops a single
      // contact spike from launching the chassis into a tumble
      suspF = clamp(suspF, 0, this.mass * GRAVITY * 2.5);
      w.load = suspF;
      w.center.copy(hubRest).addScaled(up, comp);
      w.point.set(w.center.x, gy, w.center.z);
      w.normal.copy(n);

      // suspension force
      const f = n.clone().scale(suspF);
      force.add(f);
      torque.add(w.point.clone().sub(this.pos).cross(f));
      if (w.local.z > 0) rearLoad += suspF; else frontLoad += suspF;

      // ---- tire forces ----
      w.steerAngle = w.steer ? this.steerSmooth * this.maxSteer() : 0;
      wheelFwd.copy(fwd);
      if (w.steerAngle) wheelFwd.applyAxisAngle(up, w.steerAngle).normalize();
      // project onto contact plane
      wheelFwd.addScaled(n, -wheelFwd.dot(n)).normalize();
      wheelLat.copy(n).cross(wheelFwd).normalize();

      const rel = w.point.clone().sub(this.pos);
      vAt.copy(this.angVel).applyQuat(q);
      // contact-point velocity is w x r: crossing the other way round flipped
      // the sign of the slip seen by every tyre, so spin and roll fed itself
      vAt.copy(vAt.cross(rel)).add(this.vel);
      const vLong = vAt.dot(wheelFwd);
      const vLat = vAt.dot(wheelLat);

      const mu = surf.mu * spec.grip.muScale * (w.contact ? 1 : 0);
      const maxF = mu * suspF;
      const speedFactor = clamp(Math.abs(vLong) / 2.5, 0, 1);

      let longF = 0;
      if (w.drive && this.throttleSmooth > 0.001) {
        const ef = this.engineForceAtSpeed(this.forwardSpeed) * this.throttleSmooth * driveScale;
        // traction control-ish soft limit keeps launches controllable
        longF += ef * 0.55;
        w.slip = clamp(1 - ef / Math.max(1, maxF), 0, 1);
        w.spinVel = lerp(w.spinVel, (vLong / w.r) + w.slip * 55 * this.throttleSmooth, 0.25);
      } else {
        w.slip = lerp(w.slip, 0, 0.1);
        w.spinVel = lerp(w.spinVel, vLong / w.r, 0.2);
      }
      if (this.brakeSmooth > 0.001 && Math.abs(vLong) > 0.05) {
        longF -= Math.sign(vLong) * spec.engine.maxForce * 0.55 * this.brakeSmooth * w.brake;
      }
      // rolling resistance is Crr * normal load, not speed-scaled: a speed-
      // proportional term here acted like a huge brake at the contact patch and
      // pinned the front wheel down, killing wheelies above ~15 m/s.
      const rr = surf.roll * suspF * 1.6;
      longF -= clamp(vLong * suspF * 0.6, -rr, rr);
      longF -= vLong * 0.6; // drivetrain drag

      let latF = -vLat * spec.grip.lat * suspF * 0.5;
      // reduce lateral grip while the rear is spinning up (drifts)
      latF *= 1 - 0.35 * w.slip * (w.drive ? 1 : 0);

      // combined slip clamp (traction circle)
      const mag = Math.hypot(longF, latF);
      if (mag > maxF && mag > 1e-5) {
        const k = maxF / mag;
        longF *= k; latF *= k;
      }
      // low-speed static friction so the bike does not creep
      if (Math.abs(vLong) < 0.35 && this.throttleSmooth < 0.02) longF *= 0.2;

      const tf = wheelFwd.clone().scale(longF).addScaled(wheelLat, latF);
      force.add(tf);
      // grip only yaws and pitches the chassis: letting the contact patch also
      // roll it made every steering input tip the vehicle over, so the rider
      // servo below owns the roll axis instead
      const tq = w.point.clone().sub(this.pos).cross(tf);
      tq.addScaled(fwd, -tq.dot(fwd));
      torque.add(tq);

      w.spin += w.spinVel * dt;
      if (w.drive) this.rearSlip = w.slip;
    }

    // ---- rider weight shift: pitch torque (wheelie control) ----
    const grounded = contacts > 0;
    const shift = this.leanShift;
    const pitchAuth = this.mass * GRAVITY * spec.lean.maxShift * spec.wheelieTorque;
    if (grounded) {
      // the rider can only keep pressing back until the balance point; past it
      // they are already over the rear axle and the moment fades out
      const lift = 1 - smoothstep(0.95, 1.45, this.pitch);
      torque.addScaled(right, shift * pitchAuth * this.pitchScale * lift * Math.cos(clamp(this.pitch, -0.4, 1.4)));
      // past the balance point the rider throws weight forward, which is what
      // keeps a real wheelie hanging at the balance point instead of looping out
      const over = clamp((this.pitch - 0.95) / 0.4, 0, 1);
      torque.addScaled(right, -over * this.assist * this.mass * GRAVITY * 0.85);
      // rider body english slows the rotation once the front is up
      if (!frontWasDown && this.pitch > 0.2) {
        torque.addScaled(right, -this.angVel.x * this.inertia.x * (1.5 + 5 * this.assist));
      }
    }

    // ---- rear brake = nose-down torque while up on the rear wheel ----
    if (grounded && this.brakeSmooth > 0) {
      torque.addScaled(right, -this.brakeSmooth * this.mass * GRAVITY * 0.22 * (this.pitch > 0 ? 1 : 0.3));
    }

    // ---- balance assist: keeps the bike upright when slow, allows lean when fast ----
    const v = this.vel.length();
    const spd = Math.abs(this.forwardSpeed);
    if (grounded) {
      let leanTarget = 0;
      if (spec.wheels.length === 2) {
        leanTarget = clamp(this.steerSmooth * clamp(spd * 0.075, 0, 0.6), -0.62, 0.62);
      } else if (spec.wheels.length === 3) {
        leanTarget = clamp(this.steerSmooth * clamp(spd * 0.05, 0, 0.4), -0.42, 0.42);
      } else {
        leanTarget = clamp(this.steerSmooth * clamp(spd * 0.025, 0, 0.16), -0.16, 0.16);
      }
      this.leanTarget = leanTarget;
      // yaw damping
      torque.addScaled(up, -this.angVel.y * this.inertia.y * 2.2);
      // pitch damping on the ground (suspension does most of it)
      torque.addScaled(right, -this.angVel.x * this.inertia.x * 0.6);
    }

    // ---- air control ----
    if (!grounded) {
      this.airTime += dt;
      const agility = spec.lean.air;
      const pitchIn = clamp(inp.airPitch, -1, 1);
      const yawIn = clamp(inp.airYaw, -1, 1);
      const rollIn = clamp(inp.airRoll, -1, 1);
      // flips: pitch torque about the right axis
      torque.addScaled(right, pitchIn * this.inertia.x * 4.6 * agility);
      // whips: yaw torque
      torque.addScaled(up, yawIn * this.inertia.y * 3.4 * agility);
      // body english / whip lean
      torque.addScaled(fwd, -rollIn * this.inertia.z * 3.0 * agility);
      torque.addScaled(right, shift * this.inertia.x * 1.2);
      // gentle angular damping so rotations stay controllable
      torque.addScaled(right, -this.angVel.x * this.inertia.x * 0.15);
      torque.addScaled(up, -this.angVel.y * this.inertia.y * 0.2);
      torque.addScaled(fwd, -this.angVel.z * this.inertia.z * 0.15);
    } else {
      this.airTime = 0;
    }

    // ---- drag ----
    force.addScaled(this.vel, -0.42 * v);

    // ---- integrate ----
    this.vel.addScaled(force, this.invMass * dt);
    this.pos.addScaled(this.vel, dt);

    const tLocal = q.conjugate().rotateVec(torque);
    this.angVel.x += tLocal.x * this.invInertia.x * dt;
    this.angVel.y += tLocal.y * this.invInertia.y * dt;
    this.angVel.z += tLocal.z * this.invInertia.z * dt;
    // clamp angular velocity
    const wl = this.angVel.length();
    if (wl > 12) this.angVel.scale(12 / wl);
    this.integrateQuat(dt);

    // ---- rider balance: rotate the chassis toward the target lean ----
    // A torque loop at 120 Hz oscillated and rolled the vehicle over, while
    // correcting the orientation directly is stable at any gain. Rotating about
    // the chassis forward axis changes `roll` by minus the angle, so the nudge
    // uses +rollErr, and it never touches pitch, so wheelies are unaffected.
    if (contacts > 0 && !this.crashed) {
      const rollErr = this.roll - this.leanTarget;
      const gain = clamp(dt * this.rollBlend * (0.55 + 0.45 * spec.balanceAssist), 0, 0.4);
      if (Math.abs(rollErr) > 0.002) {
        TMP_Q.setFromAxisAngle(fwd, clamp(rollErr * gain, -0.16, 0.16));
        this.quat.copy(TMP_Q.multiply(this.quat)).normalize();
      }
      // lean limit: the rider's weight will not lean past the balance point,
      // which is what keeps a steering bike from lowing out at any speed. It
      // ramps in proportionally, and waits out the first 0.2 s after
      // touchdown, so a crossed landing settles instead of snapping upright.
      const excess = this.roll - this.leanTarget;
      if (!this._wasAir && this.landingTimer < 1.0 && Math.abs(excess) > 0.22) {
        const over = Math.abs(excess) - 0.22;
        TMP_Q.setFromAxisAngle(fwd, Math.sign(excess) * Math.min(over * 0.3, 0.05));
        this.quat.copy(TMP_Q.multiply(this.quat)).normalize();
      }
      // the contact patch keeps feeding roll rate into the chassis while it is
      // leaned; without stiff damping here the servo saturates and the bike
      // keeps rolling past the target lean until it goes down
      this.angVel.z *= 1 - clamp(dt * 18, 0, 0.6);
    }

    // ---- bump stop: a hub can never sink past full compression ----
    let lift = 0;
    for (const w of this.wheels) {
      const hub = this.quat.rotateVec(TMP_HUB.set(w.local.x, w.local.y - w.rest, w.local.z)).add(this.pos);
      const g2 = terrain.heightAt(hub.x, hub.z);
      const minY = g2 + w.r - w.rest * 0.97;
      if (hub.y < minY) lift = Math.max(lift, minY - hub.y);
    }
    if (lift > 0) {
      this.pos.y += lift;
      if (this.vel.y < 0) this.vel.y = 0;
    }
    const gh = terrain.heightAt(this.pos.x, this.pos.z);
    if (this.pos.y < gh + 0.18) {
      this.pos.y = gh + 0.18;
      if (this.vel.y < 0) this.vel.y = 0;
    }
    if (terrain.collide) terrain.collide(this, dt);

    // ---- derived state ----
    this.quat.normalize();
    up.copy(V_UP).applyQuat(this.quat);
    fwd.copy(V_FWD).applyQuat(this.quat);
    right.copy(V_RIGHT).applyQuat(this.quat);
    // elevation of the forward axis: independent of which way the bike points
    this.pitch = Math.atan2(fwd.y, Math.hypot(fwd.x, fwd.z));
    const prevRoll = this.roll;
    this.roll = Math.atan2(right.y, up.y);
    let dr = this.roll - prevRoll;
    if (dr > Math.PI) dr -= Math.PI * 2;
    if (dr < -Math.PI) dr += Math.PI * 2;
    this.rollRate = dt > 0 ? dr / dt : 0;
    this.pitchRate = this.angVel.x;
    this.yaw = Math.atan2(-fwd.x, -fwd.z);
    this.heading = this.yaw;
    this.speed = this.vel.length();
    this.forwardSpeed = this.vel.dot(fwd);
    this.lateralSpeed = this.vel.dot(right);
    this.grounded = contacts > 0;
    this.surface = this.wheels.reduce((s, w) => (w.contact ? w.surface : s), 2);
    this.odo += this.speed * dt;
    this.rearSlip = lerp(this.rearSlip, this.rearSlip, 1);

    // ---- landing detection ----
    if (this.grounded && this._wasAir) {
      const impact = Math.max(0, -this.vel.y);
      this.impact = impact;
      const align = Math.acos(clamp(up.dot(terrain.normalAt(this.pos.x, this.pos.z)), -1, 1));
      const pitchErr = Math.abs(this.pitch - terrain.slopePitch(this.pos.x, this.pos.z, this.heading));
      const rollErr = Math.abs(this.roll);
      let quality = 'clean';
      if (align > 0.62 || pitchErr > 0.55 || rollErr > 0.5) quality = 'bad';
      else if (align > 0.42 || pitchErr > 0.34) quality = 'sketchy';
      this.lastLanding = { quality, impact, align, pitchErr, rollErr, airTime: this._lastAir };
      this.landingTimer = 1.2;
      if (impact > 15 || quality === 'bad') {
        this.crash(impact > 15 ? 'hard landing' : 'landed sideways');
      }
    }
    this._wasAir = !this.grounded;
    if (!this.grounded) this._lastAir = this.airTime;
    if (this.landingTimer > 0) this.landingTimer -= dt;

    // ---- wheelie state ----
    const front = this.wheels.filter((w) => w.local.z < 0);
    const rear = this.wheels.filter((w) => w.local.z > 0);
    const frontDown = front.some((w) => w.contact);
    const rearDown = rear.some((w) => w.contact);
    const wasWheelie = this.wheelie;
    this.wheelie = rearDown && !frontDown && this.pitch > 0.18 && this.forwardSpeed > 1.2;
    if (this.wheelie) {
      this.wheelieTime += dt;
      this.wheelieDist += Math.abs(this.forwardSpeed) * dt;
      this.bestWheelie = Math.max(this.bestWheelie, this.wheelieTime);
    } else if (wasWheelie) {
      this.wheelieTime = 0;
      this.wheelieDist = 0;
    }
    if (this.pitch > 1.55 && rearDown) this.crash('looped out');
    if (this.pitch < -0.7 && frontDown) this.crash('endo');

    // ---- rpm for audio/hud ----
    const e = spec.engine;
    if (e.type === 'ev') {
      this.rpm = Math.round(clamp(Math.abs(this.forwardSpeed) / e.topSpeed, 0, 1) * e.maxRpm + this.throttleSmooth * 600);
    } else {
      const ratio = clamp(Math.abs(this.forwardSpeed) / e.topSpeed, 0, 1);
      this.rpm = Math.round(e.idleRpm + ratio * (e.maxRpm - e.idleRpm) + this.throttleSmooth * 900);
    }
    this.rearWheelSpin = this.wheels.find((w) => w.drive)?.spin || 0;
  }

  maxSteer() {
    const spd = Math.abs(this.forwardSpeed);
    return lerp(0.62, 0.22, smoothstep(0, 26, spd));
  }

  integrateQuat(dt) {
    const q = this.quat, w = this.angVel;
    const dq = new Quat(w.x * 0.5, w.y * 0.5, w.z * 0.5, 0).multiply(q);
    q.x += dq.x * dt; q.y += dq.y * dt; q.z += dq.z * dt; q.w += dq.w * dt;
    q.normalize();
  }

  crash(reason) {
    if (this.crashed) return;
    this.crashed = true;
    this.crashReason = reason;
  }

  unCrash() {
    this.crashed = false;
    this.crashReason = '';
  }

  // Move COM back to a safe spot, upright, keeping heading.
  respawn(terrain, x = this.pos.x, z = this.pos.z) {
    const h = terrain.heightAt(x, z);
    const yaw = this.heading;
    this.reset(x, z, yaw, h + 0.75);
    this.quat.setFromEuler(0, yaw, 0);
    this.pos.y = h + 0.8;
    this.vel.set(0, 0, 0);
    this.angVel.set(0, 0, 0);
  }
}

export { clamp, lerp, smoothstep };
