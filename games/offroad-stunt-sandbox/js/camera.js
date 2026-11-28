import * as THREE from '../vendor/three.module.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);

export const CAM_MODES = ['chase', 'low', 'trick'];

export class ChaseCamera {
  constructor(camera, terrain) {
    this.camera = camera;
    this.terrain = terrain;
    this.mode = 'chase';
    this.pos = V(0, 3, 10);
    this.look = V(0, 1, 0);
    this.vel = V(0, 0, 0);
    this.fov = 62;
    this.shake = 0;
    this.yaw = 0;
    this.roll = 0;
    this.t = 0;
    this.freeLook = 0;
  }

  setMode(m) {
    if (CAM_MODES.includes(m)) this.mode = m;
  }

  cycle() {
    const i = CAM_MODES.indexOf(this.mode);
    this.mode = CAM_MODES[(i + 1) % CAM_MODES.length];
    return this.mode;
  }

  addShake(v) { this.shake = Math.min(1.6, this.shake + v); }

  snap(vp) {
    const fwd = this._fwd(vp);
    const p = V(vp.pos.x, vp.pos.y, vp.pos.z);
    this.pos.copy(p).addScaledVector(fwd, -6.5).add(V(0, 2.2, 0));
    this.look.copy(p).add(V(0, 1.0, 0));
  }

  _fwd(vp) {
    const q = vp.quat;
    return V(0, 0, -1).applyQuaternion(q).setY(0).normalize();
  }

  update(dt, vp, input) {
    this.t += dt;
    const fwd = this._fwd(vp);
    const p = V(vp.pos.x, vp.pos.y, vp.pos.z);
    const speed = Math.abs(vp.forwardSpeed);
    const air = !vp.grounded;
    let desired;
    let lookAt;
    let fovTarget = 62;

    if (this.mode === 'chase') {
      const dist = 5.6 + Math.min(2.4, speed * 0.075);
      const height = 2.05 + Math.min(0.7, speed * 0.02) + (air ? 0.5 : 0);
      desired = p.clone().addScaledVector(fwd, -dist).add(V(0, height, 0));
      lookAt = p.clone().addScaledVector(fwd, 3.4).add(V(0, 0.85, 0));
      fovTarget = 60 + Math.min(14, speed * 0.42);
    } else if (this.mode === 'low') {
      const dist = 3.6 + Math.min(1.0, speed * 0.03);
      desired = p.clone().addScaledVector(fwd, -dist).add(V(0, 0.85, 0));
      lookAt = p.clone().addScaledVector(fwd, 2.6).add(V(0, 0.62 + Math.min(0.5, Math.max(0, vp.pitch) * 0.35), 0));
      fovTarget = 72 + Math.min(12, speed * 0.3);
    } else {
      const side = Math.sin(this.t * 0.28) * 2.6;
      const dist = 8.2 + (air ? 1.2 : 0);
      desired = p.clone().addScaledVector(fwd, -dist).add(V(side, 3.1, 0));
      lookAt = p.clone().add(V(0, 1.05, 0));
      fovTarget = 55;
    }

    // ground clearance
    const gh = this.terrain.heightAt(desired.x, desired.z) + 0.55;
    if (desired.y < gh) desired.y = gh;

    // critically damped follow with a little lag
    const k = this.mode === 'trick' ? 3.4 : this.mode === 'low' ? 7.0 : 5.2;
    this.pos.lerp(desired, 1 - Math.exp(-k * dt));
    const lk = this.mode === 'low' ? 10 : 7.5;
    this.look.lerp(lookAt, 1 - Math.exp(-lk * dt));

    // camera stays above ground
    const gh2 = this.terrain.heightAt(this.pos.x, this.pos.z) + 0.4;
    if (this.pos.y < gh2) this.pos.y = gh2;

    // shake
    this.shake = Math.max(0, this.shake - dt * 2.2);
    const sh = this.shake * this.shake * 0.16;
    const cam = this.camera;
    cam.position.copy(this.pos);
    if (sh > 0.0001) {
      cam.position.x += (Math.random() - 0.5) * sh;
      cam.position.y += (Math.random() - 0.5) * sh;
      cam.position.z += (Math.random() - 0.5) * sh;
    }
    cam.lookAt(this.look);

    // subtle roll from bike lean, and a touch of pitch in the air
    const targetRoll = -vp.roll * 0.16;
    this.roll += (targetRoll - this.roll) * Math.min(1, dt * 5);
    cam.rotateZ(this.roll);

    this.fov += (fovTarget - this.fov) * Math.min(1, dt * 3);
    if (Math.abs(cam.fov - this.fov) > 0.05) {
      cam.fov = this.fov;
      cam.updateProjectionMatrix();
    }
  }
}
