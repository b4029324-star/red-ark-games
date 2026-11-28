import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { clamp, damp, TAU } from './util.js';

const v = new THREE.Vector3();
const v2 = new THREE.Vector3();
const q = new THREE.Quaternion();
const q2 = new THREE.Quaternion();

// Spring-held carry: force-based, collision-preserving, weight aware.
export class GrabSystem {
  constructor({ camera, scene, world, audio, player }) {
    this.camera = camera;
    this.scene = scene;
    this.world = world;
    this.audio = audio;
    this.player = player;
    this.held = null;
    this.holdDist = 1.25;
    this.rotOffset = 0;
    this.tiltOffset = 0;
    this.time = 0;
    this.maxDist = 3.2;
    this.outline = new THREE.Box3Helper(new THREE.Box3(), 0xffc766);
    this.outline.material.depthTest = false;
    this.outline.material.transparent = true;
    this.outline.material.opacity = 0.85;
    this.outline.visible = false;
    this.outline.renderOrder = 5;
    scene.add(this.outline);
    this._box = new THREE.Box3();
  }

  grab(item) {
    if (this.held || !item) return false;
    this.held = item;
    item.body.wakeUp();
    item.body.allowSleep = false;
    // Keep the player from kicking their own held object around.
    item.body.collisionFilterMask = ~2;
    this.holdDist = clamp(1.25 + item.def.mass * 0.005, 1.25, 1.9);
    this.rotOffset = 0;
    this.tiltOffset = 0;
    // Start from the item's current orientation, relative to the view.
    this.baseQuat = item.mesh.quaternion.clone();
    this.audio.sfx(item.def.mass > 40 ? 'thud' : 'pickup', item.def.mass > 40 ? 0.7 : 1);
    this.player.setHeld(item.type, item.def.mass);
    return true;
  }

  release(toss = false) {
    const item = this.held;
    if (!item) return null;
    item.body.allowSleep = true;
    item.body.collisionFilterMask = -1;
    if (toss) {
      this.camera.getWorldDirection(v);
      const m = item.def.mass;
      const impulse = Math.min(9, 5.5 / Math.sqrt(m / 10));
      item.body.applyImpulse(
        new CANNON.Vec3(v.x * m * impulse, (v.y + 0.25) * m * impulse * 0.6, v.z * m * impulse),
        new CANNON.Vec3(0, 0, 0),
      );
      this.audio.sfx('thud', 0.4);
    }
    this.held = null;
    this.player.setHeld(null, 0);
    this.outline.visible = false;
    return item;
  }

  rotate(step) {
    if (!this.held) return;
    this.rotOffset += step;
    this.audio.sfx('ui', 0.5);
  }

  tilt(step) {
    if (!this.held) return;
    this.tiltOffset = clamp(this.tiltOffset + step, -0.9, 0.9);
  }

  // Where the held part is being pulled to, in world space.
  holdPoint(out = new THREE.Vector3()) {
    this.camera.getWorldDirection(v);
    const p = this.player.eye;
    out.set(p.x, p.y, p.z).addScaledVector(v, this.holdDist);
    // Carry at waist height even when looking at the ground, so the part is
    // lifted clear of it instead of being dragged along.
    const mass = this.held?.def.mass || 0;
    out.y = clamp(out.y, p.y - 0.62 + Math.min(mass, 90) * 0.0015, p.y + 0.05);
    return out;
  }

  update(dt, highlightItem = null) {
    this.time += dt;
    if (this.held) {
      const item = this.held;
      const b = item.body;
      b.wakeUp();
      const target = this.holdPoint(v2);
      const dx = target.x - b.position.x;
      const dy = target.y - b.position.y;
      const dz = target.z - b.position.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > this.maxDist * 1.6) {
        // Snagged on geometry and yanked out of reach: let go.
        this.release(false);
      } else {
        const m = b.mass;
        const k = m * 78;
        const c = m * 13.5;
        // Damp against the player's own motion, otherwise a part dragged while
        // walking trails a steady c/k * speed behind the hold point.
        const pv = this.player.body.velocity;
        // Spring force, capped so a held part can never tunnel through a wall.
        let fx = dx * k - (b.velocity.x - pv.x) * c;
        // Cancel gravity so the part hangs where it is held instead of sagging.
        let fy = dy * k - (b.velocity.y - pv.y) * c + m * 9.82;
        let fz = dz * k - (b.velocity.z - pv.z) * c;
        const fmag = Math.hypot(fx, fy, fz);
        const maxF = m * 260;
        if (fmag > maxF) { const s = maxF / fmag; fx *= s; fy *= s; fz *= s; }
        b.force.x += fx;
        b.force.y += fy;
        b.force.z += fz;

        // Angular alignment toward the view direction plus the manual offsets.
        this.camera.getWorldQuaternion(q);
        q2.setFromAxisAngle(new THREE.Vector3(0, 1, 0), this.rotOffset);
        q.multiply(q2);
        q2.setFromAxisAngle(new THREE.Vector3(1, 0, 0), this.tiltOffset);
        q.multiply(q2);
        // Keep wheels upright-ish: blend toward identity roll.
        const cur = b.quaternion;
        const err = new THREE.Quaternion(q.x, q.y, q.z, q.w).multiply(
          new THREE.Quaternion(-cur.x, -cur.y, -cur.z, cur.w),
        );
        if (err.w < 0) { err.x *= -1; err.y *= -1; err.z *= -1; err.w *= -1; }
        const ang = 2 * Math.acos(clamp(err.w, -1, 1));
        if (ang > 1e-3) {
          const ax = err.x, ay = err.y, az = err.z;
          const alen = Math.hypot(ax, ay, az) || 1;
          const strength = m * (14 + Math.min(ang, 2) * 8);
          b.torque.x += (ax / alen) * strength - b.angularVelocity.x * m * 3.4;
          b.torque.y += (ay / alen) * strength - b.angularVelocity.y * m * 3.4;
          b.torque.z += (az / alen) * strength - b.angularVelocity.z * m * 3.4;
        }
        // Hard speed cap keeps heavy parts from flying.
        const sp = Math.hypot(b.velocity.x, b.velocity.y, b.velocity.z);
        if (sp > 11) {
          const s = 11 / sp;
          b.velocity.x *= s; b.velocity.y *= s; b.velocity.z *= s;
        }
      }
    }

    if (highlightItem && highlightItem !== this.held && highlightItem.mesh.visible) {
      this._box.setFromObject(highlightItem.mesh);
      this.outline.box.copy(this._box);
      this.outline.visible = true;
    } else {
      this.outline.visible = false;
    }
  }
}
