import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import {
  wallTexture, floorTexture, ceilingTexture, bloodText, tallyTexture,
  crackTexture, mirrorDirtTexture, tentTexture, woodTexture, glowTexture,
  beamTexture, posterTexture
} from './textures.js';

export const CELL = 2;
export const COLS = 48;
export const ROWS = 40;
export const WALL_H = 4.2;

export function cellToWorld(cx, cz) {
  return new THREE.Vector3((cx + 0.5 - COLS / 2) * CELL, 0, (cz + 0.5 - ROWS / 2) * CELL);
}

export function worldToCell(x, z) {
  return {
    cx: Math.floor(x / CELL + COLS / 2),
    cz: Math.floor(z / CELL + ROWS / 2)
  };
}

export class World {
  constructor(scene, renderer) {
    this.scene = scene;
    this.renderer = renderer;
    this.grid = new Uint8Array(COLS * ROWS);
    this.items = [];
    this.colliders = [];
    this.occluders = [];
    this.flickerLights = [];
    this.scareProps = {};
    this.mirrorMeshes = [];
    this.exitGate = null;
    this.materials = this.makeMaterials();
    this.buildMap();
    this.buildShell();
    this.buildLights();
    this.buildDust();
    this.buildExitGate();
  }

  makeMaterials() {
    return {
      wall: new THREE.MeshStandardMaterial({ map: wallTexture(), color: 0x8a7c6d, roughness: 0.96, metalness: 0 }),
      floor: new THREE.MeshStandardMaterial({ map: floorTexture(), color: 0x9b9186, roughness: 0.9, metalness: 0.05 }),
      ceiling: new THREE.MeshStandardMaterial({ map: ceilingTexture(), color: 0x3b3b3d, roughness: 1 }),
      wood: new THREE.MeshStandardMaterial({ map: woodTexture(), color: 0x8b7358, roughness: 0.85 }),
      darkWood: new THREE.MeshStandardMaterial({ map: woodTexture(), color: 0x4c3b2c, roughness: 0.9 }),
      metal: new THREE.MeshStandardMaterial({ color: 0x5b5a55, roughness: 0.55, metalness: 0.85 }),
      rust: new THREE.MeshStandardMaterial({ color: 0x6e3b24, roughness: 0.92, metalness: 0.3 }),
      red: new THREE.MeshStandardMaterial({ color: 0x6e121d, roughness: 0.8 }),
      gold: new THREE.MeshStandardMaterial({ color: 0x9c7a32, roughness: 0.55, metalness: 0.5 }),
      fabric: new THREE.MeshStandardMaterial({ color: 0x34141a, roughness: 1, side: THREE.DoubleSide }),
      tent: new THREE.MeshStandardMaterial({ map: tentTexture(), color: 0x9e8a82, roughness: 1, side: THREE.DoubleSide }),
      black: new THREE.MeshStandardMaterial({ color: 0x080808, roughness: 1 }),
      bone: new THREE.MeshStandardMaterial({ color: 0xb5a992, roughness: 0.85 }),
      glass: new THREE.MeshPhysicalMaterial({ color: 0x9fb4b4, roughness: 0.08, metalness: 0.2, transparent: true, opacity: 0.24, transmission: 0.35 }),
      crack: new THREE.MeshBasicMaterial({ map: crackTexture(), transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }),
      mirrorDirt: new THREE.MeshBasicMaterial({ map: mirrorDirtTexture(), transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide }),
      bulb: new THREE.MeshStandardMaterial({ color: 0xfff0c0, emissive: 0xffdca0, emissiveIntensity: 2.2 }),
      tube: new THREE.MeshStandardMaterial({ color: 0xd7e6dd, emissive: 0xbcd8cc, emissiveIntensity: 1.6 })
    };
  }

  buildMap() {
    const open = (x, z) => {
      if (x >= 0 && x < COLS && z >= 0 && z < ROWS) this.grid[z * COLS + x] = 1;
    };
    const rect = (x0, x1, z0, z1) => { for (let z = z0; z <= z1; z++) for (let x = x0; x <= x1; x++) open(x, z); };
    rect(17, 30, 30, 38);   // main lobby
    rect(3, 15, 29, 37);    // ticket booth
    rect(17, 30, 14, 29);   // central hall
    rect(2, 15, 14, 28);    // hall of mirrors
    rect(31, 45, 14, 28);   // prize gallery
    rect(2, 15, 2, 11);     // backstage dressing room
    rect(18, 29, 2, 11);    // prop room / north maze
    rect(16, 16, 33, 35);   // ticket ↔ lobby door
    rect(16, 16, 20, 22);   // mirrors ↔ central door
    rect(30, 30, 20, 22);   // central ↔ prize door
    rect(7, 9, 12, 13);     // backstage corridor
    rect(23, 25, 12, 13);   // north corridor
    this.rooms = [
      { name: 'lobby', x0: 17, x1: 30, z0: 30, z1: 38, light: [23.5, 34] },
      { name: 'ticket', x0: 3, x1: 15, z0: 29, z1: 37, light: [9, 33] },
      { name: 'central', x0: 17, x1: 30, z0: 14, z1: 29, light: [23.5, 21] },
      { name: 'mirrors', x0: 2, x1: 15, z0: 14, z1: 28, light: [8, 21] },
      { name: 'prize', x0: 31, x1: 45, z0: 14, z1: 28, light: [38, 21] },
      { name: 'backstage', x0: 2, x1: 15, z0: 2, z1: 11, light: [8, 6] },
      { name: 'north', x0: 18, x1: 29, z0: 2, z1: 11, light: [23.5, 6] }
    ];
  }

  isOpen(cx, cz) {
    if (cx < 0 || cx >= COLS || cz < 0 || cz >= ROWS) return false;
    return this.grid[cz * COLS + cx] === 1;
  }

  buildShell() {
    const w = COLS * CELL, d = ROWS * CELL;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(w, d), this.materials.floor);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    this.scene.add(floor);

    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(w, d), this.materials.ceiling);
    ceil.rotation.x = Math.PI / 2;
    ceil.position.y = WALL_H;
    this.scene.add(ceil);

    const geoms = [];
    for (let z = 1; z < ROWS - 1; z++) {
      for (let x = 1; x < COLS - 1; x++) {
        if (this.isOpen(x, z)) continue;
        const touches = this.isOpen(x - 1, z) || this.isOpen(x + 1, z) || this.isOpen(x, z - 1) || this.isOpen(x, z + 1);
        if (!touches) continue;
        const g = new THREE.BoxGeometry(CELL, WALL_H, CELL);
        const p = cellToWorld(x, z);
        g.translate(p.x, WALL_H / 2, p.z);
        geoms.push(g);
      }
    }
    const walls = new THREE.Mesh(mergeGeometries(geoms), this.materials.wall);
    walls.castShadow = true;
    walls.receiveShadow = true;
    this.scene.add(walls);
    this.wallMesh = walls;
    this.occluders.push(walls);

    // a darker wainscot strip along room perimeters
    const stripGeoms = [];
    for (let z = 1; z < ROWS - 1; z++) for (let x = 1; x < COLS - 1; x++) {
      if (this.isOpen(x, z)) continue;
      const touches = this.isOpen(x - 1, z) || this.isOpen(x + 1, z) || this.isOpen(x, z - 1) || this.isOpen(x, z + 1);
      if (!touches) continue;
      const g = new THREE.BoxGeometry(CELL + 0.04, 0.55, CELL + 0.04);
      const p = cellToWorld(x, z);
      g.translate(p.x, 0.275, p.z);
      stripGeoms.push(g);
    }
    const strips = new THREE.Mesh(mergeGeometries(stripGeoms), this.materials.darkWood);
    strips.receiveShadow = true;
    this.scene.add(strips);
  }

  buildLights() {
    this.scene.add(new THREE.AmbientLight(0x1c2833, 1.15));
    const hemi = new THREE.HemisphereLight(0x1a2633, 0x090604, 0.82);
    this.scene.add(hemi);

    const configs = [
      { cell: [23, 34], color: 0xbfe0d2, intensity: 160, dist: 11, flicker: 0.9 },
      { cell: [8, 33], color: 0xffd6a0, intensity: 100, dist: 9, flicker: 0.35 },
      { cell: [23, 21], color: 0xa9c9ce, intensity: 140, dist: 12, flicker: 0.7 },
      { cell: [7, 20], color: 0x8fb9bb, intensity: 110, dist: 10, flicker: 0.55 },
      { cell: [39, 21], color: 0xffc890, intensity: 120, dist: 11, flicker: 0.25 },
      { cell: [7, 5], color: 0xd9a9a0, intensity: 90, dist: 9, flicker: 0.45 },
      { cell: [23, 5], color: 0xb7d0d8, intensity: 100, dist: 10, flicker: 0.8 },
      { cell: [24, 37], color: 0xffb070, intensity: 64, dist: 6, flicker: 0.1 }
    ];
    for (const cfg of configs) {
      const p = cellToWorld(cfg.cell[0], cfg.cell[1]);
      const light = new THREE.PointLight(cfg.color, cfg.intensity, cfg.dist, 2);
      light.position.set(p.x, WALL_H - 0.45, p.z);
      this.scene.add(light);
      const fixture = new THREE.Group();
      const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.55, 5), this.materials.black);
      wire.position.y = 0.25;
      fixture.add(wire);
      const tube = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.25, 8), this.materials.tube);
      tube.rotation.z = Math.PI / 2;
      fixture.add(tube);
      fixture.position.set(p.x, WALL_H - 0.1, p.z);
      this.scene.add(fixture);
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(2.1, WALL_H - 0.5, 20, 1, true),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.028, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false })
      );
      cone.position.set(p.x, (WALL_H - 0.5) / 2 + 0.1, p.z);
      this.scene.add(cone);
      this.flickerLights.push({ light, tube, cone, base: cfg.intensity, flicker: cfg.flicker, t: Math.random() * 100, dead: 0 });
    }
  }

  buildDust() {
    const count = 1600;
    const pos = new Float32Array(count * 3);
    const size = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * COLS * CELL;
      pos[i * 3 + 1] = 0.2 + Math.random() * (WALL_H - 0.5);
      pos[i * 3 + 2] = (Math.random() - 0.5) * ROWS * CELL;
      size[i] = 0.012 + Math.random() * 0.03;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('size', new THREE.BufferAttribute(size, 1));
    const m = new THREE.PointsMaterial({ color: 0xb9c4c4, size: 0.035, map: glowTexture(), transparent: true, opacity: 0.25, depthWrite: false, blending: THREE.AdditiveBlending });
    this.dust = new THREE.Points(g, m);
    this.scene.add(this.dust);
  }

  buildExitGate() {
    const p = cellToWorld(24, 38.72);
    const group = new THREE.Group();
    group.position.copy(p);
    const posts = [];
    for (let i = -3; i <= 3; i++) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 3.5, 0.06), this.materials.rust);
      bar.position.set(i * 0.42, 1.75, 0);
      group.add(bar);
      posts.push(bar);
    }
    for (const y of [0.4, 1.6, 2.9]) {
      const bar = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 0.08), this.materials.rust);
      bar.position.set(0, y, 0);
      group.add(bar);
    }
    const lock = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.55, 0.22), this.materials.gold);
    lock.position.set(0, 1.75, 0.18);
    group.add(lock);
    const chain = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.04, 6, 20), this.materials.rust);
    chain.position.set(0, 1.75, 0.12);
    chain.rotation.z = 0.5;
    group.add(chain);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 1.2), new THREE.MeshBasicMaterial({ map: bloodText(['NO EXIT'], { size: 150, color: '#6e0505' }), transparent: true, side: THREE.DoubleSide }));
    sign.position.set(0, 3.55, 0.06);
    sign.rotation.y = Math.PI;
    group.add(sign);
    this.scene.add(group);
    this.exitGate = group;
    this.exitSign = sign;
    this.exitPos = p.clone();
    this.addCollider(p.x, p.z, 1.8, 0.35);
  }

  addCollider(x, z, hw, hd) {
    this.colliders.push({ x, z, hw, hd });
  }

  addItem(item) {
    this.items.push(item);
    this.scene.add(item.mesh);
  }

  addTextPlane(texture, x, y, z, rotY, w, h, rotX = 0) {
    const mat = new THREE.MeshBasicMaterial({ map: texture, transparent: true, depthWrite: false, side: THREE.DoubleSide, opacity: 0.92, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    mesh.position.set(x, y, z);
    mesh.rotation.set(rotX, rotY, 0);
    mesh.renderOrder = 2;
    this.scene.add(mesh);
    return mesh;
  }

  isWalkableWorld(x, z, r = 0.36) {
    const samples = [[0, 0], [r, 0], [-r, 0], [0, r], [0, -r], [r * 0.7, r * 0.7], [-r * 0.7, r * 0.7], [r * 0.7, -r * 0.7], [-r * 0.7, -r * 0.7]];
    for (const [dx, dz] of samples) {
      const c = worldToCell(x + dx, z + dz);
      if (!this.isOpen(c.cx, c.cz)) return false;
    }
    for (const c of this.colliders) {
      const nx = Math.max(c.x - c.hw, Math.min(x, c.x + c.hw));
      const nz = Math.max(c.z - c.hd, Math.min(z, c.z + c.hd));
      if ((x - nx) ** 2 + (z - nz) ** 2 < r * r) return false;
    }
    return true;
  }

  lineOfSight(a, b) {
    const dir = new THREE.Vector3().subVectors(b, a);
    const dist = dir.length();
    if (dist < 0.001) return true;
    dir.normalize();
    const ray = new THREE.Raycaster(a, dir, 0, dist - 0.15);
    const hits = ray.intersectObjects(this.occluders, false);
    return hits.length === 0;
  }

  raycastInteract(camera, maxDist = 3.2) {
    const dir = new THREE.Vector3();
    camera.getWorldDirection(dir);
    const origin = camera.getWorldPosition(new THREE.Vector3());
    const ray = new THREE.Raycaster(origin, dir, 0, maxDist);
    ray.camera = camera;
    const objects = this.items.filter(i => !i.collected).map(i => i.mesh);
    const hits = ray.intersectObjects(objects, true);
    if (hits.length) {
      let obj = hits[0].object;
      while (obj && !obj.userData.item) obj = obj.parent;
      if (obj && obj.userData.item) return { kind: 'item', item: obj.userData.item };
    }
    if (this.exitGate) {
      const d = camera.getWorldPosition(new THREE.Vector3()).distanceTo(this.exitPos);
      if (d < 3.6) return { kind: 'exit' };
    }
    return null;
  }

  findPath(start, goal) {
    const startC = this.nearestWalkableCell(start.cx, start.cz);
    const goalC = this.nearestWalkableCell(goal.cx, goal.cz);
    if (!startC || !goalC) return [];
    const W = COLS, H = ROWS;
    const key = (x, z) => z * W + x;
    const open = new Map();
    const closed = new Set();
    const h = (x, z) => Math.abs(x - goalC.cx) + Math.abs(z - goalC.cz);
    open.set(key(startC.cx, startC.cz), { x: startC.cx, z: startC.cz, g: 0, f: h(startC.cx, startC.cz), parent: null });
    let guard = 0;
    while (open.size && guard++ < 4000) {
      let cur = null;
      for (const n of open.values()) if (!cur || n.f < cur.f) cur = n;
      if (!cur) break;
      if (cur.x === goalC.cx && cur.z === goalC.cz) {
        const path = [];
        let n = cur;
        while (n) { path.push(cellToWorld(n.x, n.z)); n = n.parent; }
        return path.reverse();
      }
      open.delete(key(cur.x, cur.z));
      closed.add(key(cur.x, cur.z));
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nx = cur.x + dx, nz = cur.z + dz;
        if (!this.isOpen(nx, nz) || closed.has(key(nx, nz))) continue;
        const np = cellToWorld(nx, nz);
        if (!this.isWalkableWorld(np.x, np.z, 0.38)) continue;
        const g = cur.g + 1;
        const id = key(nx, nz);
        const prev = open.get(id);
        if (!prev || g < prev.g) {
          open.set(id, { x: nx, z: nz, g, f: g + h(nx, nz), parent: cur });
        }
      }
    }
    return [];
  }

  nearestOpen(cx, cz) {
    if (this.isOpen(cx, cz)) return { cx, cz };
    for (let r = 1; r < 6; r++) {
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.abs(dx) + Math.abs(dz) !== r) continue;
        if (this.isOpen(cx + dx, cz + dz)) return { cx: cx + dx, cz: cz + dz };
      }
    }
    return null;
  }

  nearestWalkableCell(cx, cz, radius = 0.38, maxR = 4) {
    for (let r = 0; r <= maxR; r++) {
      for (let dz = -r; dz <= r; dz++) for (let dx = -r; dx <= r; dx++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue;
        if (!this.isOpen(cx + dx, cz + dz)) continue;
        const p = cellToWorld(cx + dx, cz + dz);
        if (this.isWalkableWorld(p.x, p.z, radius)) return { cx: cx + dx, cz: cz + dz };
      }
    }
    return this.nearestOpen(cx, cz);
  }

  nearestRoomPoint(cx, cz) {
    for (const room of this.rooms) {
      if (cx >= room.x0 && cx <= room.x1 && cz >= room.z0 && cz <= room.z1) return room;
    }
    return null;
  }

  update(dt, elapsed) {
    for (const f of this.flickerLights) {
      f.t += dt;
      let v = 1;
      if (f.dead > 0) {
        f.dead -= dt;
        v = 0.03;
      } else {
        const n = Math.sin(f.t * 13.1) * Math.sin(f.t * 7.7) * Math.sin(f.t * 2.3);
        if (n > 0.72 && f.flicker > 0.4) v = 0.15 + Math.random() * 0.5;
        else if (Math.random() < 0.002 * f.flicker) v = 0.2;
        else v = 0.82 + 0.18 * Math.sin(f.t * 3.2);
        if (Math.random() < 0.0007 * f.flicker) f.dead = 0.15 + Math.random() * 0.5;
      }
      f.light.intensity = f.base * v;
      f.tube.material.emissiveIntensity = 0.6 + 2.1 * v;
      f.cone.material.opacity = 0.028 * v;
    }
    const pos = this.dust.geometry.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      let y = pos.getY(i) + dt * 0.045 * (0.3 + (i % 7) / 10);
      if (y > WALL_H - 0.3) y = 0.15;
      pos.setY(i, y);
    }
    pos.needsUpdate = true;
    this.dust.rotation.y += dt * 0.002;
  }

  blackout(duration = 0.5) {
    for (const f of this.flickerLights) f.dead = duration + Math.random() * 0.4;
  }
}
