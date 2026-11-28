import * as THREE from 'three';
import { terrainHeight } from '../world/terrain.js';
import { dampAngle, rand } from '../core/util.js';

function box(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

export class Dog {
  constructor(world, x, z, opts = {}) {
    const { name = 'BUCK', color = 0x8a6238, owned = false, rot = 0 } = opts;
    this.world = world;
    this.name = name;
    this.owned = owned;
    this.pos = new THREE.Vector3(x, terrainHeight(x, z), z);
    this.yaw = rot;
    this.speed = 0;
    this.phase = Math.random() * 6;
    this.follow = true;

    const fur = new THREE.MeshStandardMaterial({ color, roughness: 0.95, flatShading: true });
    const dark = new THREE.MeshStandardMaterial({ color: 0x4a3420, roughness: 0.95, flatShading: true });
    const root = new THREE.Group();
    const body = new THREE.Group();
    root.add(body);
    body.add(box(0.5, 0.4, 1.0, fur, 0, 0.6, 0));
    body.add(box(0.42, 0.2, 0.6, fur, 0, 0.82, -0.1));
    const head = box(0.34, 0.32, 0.4, fur, 0, 0.84, 0.62);
    body.add(head);
    body.add(box(0.18, 0.16, 0.24, dark, 0, 0.78, 0.88));
    for (const s of [-1, 1]) {
      const ear = box(0.1, 0.2, 0.06, dark, s * 0.14, 1.03, 0.56);
      ear.rotation.z = s * 0.18;
      body.add(ear);
    }
    const collar = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.035, 5, 10), new THREE.MeshStandardMaterial({ color: 0x8a2f24, roughness: 0.7 }));
    collar.rotation.x = Math.PI / 2;
    collar.position.set(0, 0.82, 0.38);
    body.add(collar);

    this.legs = [];
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * 0.17, 0.48, sz * 0.34);
      const leg = box(0.1, 0.45, 0.11, fur, 0, -0.22, 0);
      pivot.add(leg);
      const paw = box(0.12, 0.08, 0.16, dark, 0, -0.44, 0.02);
      pivot.add(paw);
      body.add(pivot);
      this.legs.push({ pivot, phase: sx * sz > 0 ? 0 : Math.PI });
    }
    const tail = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.07, 0.42, 6), fur);
    tail.position.set(0, 0.78, -0.56);
    tail.rotation.x = -0.7;
    body.add(tail);
    this.tail = tail;

    root.position.copy(this.pos);
    root.rotation.y = this.yaw;
    this.root = root;
    this.body = body;
    root.traverse((o) => { if (o.isMesh) o.castShadow = false; });
    world.scene.add(root);
  }

  update(dt, game) {
    const p = game.player;
    this.phase += dt * (2 + this.speed * 2.2);
    if (this.owned && this.follow) {
      const dx = p.pos.x - this.pos.x, dz = p.pos.z - this.pos.z;
      const d = Math.hypot(dx, dz);
      if (d > 78) {
        this.pos.set(p.pos.x + rand(-3, 3), 0, p.pos.z + rand(3, 6));
        this.pos.y = terrainHeight(this.pos.x, this.pos.z);
      } else if (d > (p.mounted ? 6.5 : 3.6)) {
        const target = Math.atan2(dx, dz);
        this.yaw = dampAngle(this.yaw, target, 5, dt);
        this.speed = Math.min(9.5, 2.6 + d * 0.6);
        const step = this.speed * dt;
        this.pos.x += Math.sin(this.yaw) * step;
        this.pos.z += Math.cos(this.yaw) * step;
        this.pos.y = terrainHeight(this.pos.x, this.pos.z);
      } else {
        this.speed = 0;
        this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 3, dt);
      }
    } else {
      this.speed = 0;
      if (Math.random() < dt * 0.4) this.yaw += (Math.random() - 0.5) * 0.7;
    }
    // legs
    for (const l of this.legs) {
      const sw = Math.sin(this.phase + l.phase) * 0.55 * Math.min(1, this.speed / 3);
      l.pivot.rotation.x = sw;
    }
    this.tail.rotation.y = Math.sin(this.phase * 1.4) * 0.35;
    this.body.position.y = Math.abs(Math.sin(this.phase)) * 0.035 * Math.min(1, this.speed / 4);
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
  }
}
