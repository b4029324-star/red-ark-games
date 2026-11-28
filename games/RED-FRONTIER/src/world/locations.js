import * as THREE from 'three';
import { WORLD, terrainHeight } from './terrain.js';
import { box, mat, tent, campfire, wagon, barrel, crate, railFence, waterTower, windmill, hitchPost } from './build.js';
import { woodTexture, clothTexture, signTexture } from './textures.js';

function ground(world, x, z) { return terrainHeight(x, z); }

export function buildCamp(world) {
  const x0 = WORLD.camp.x, z0 = WORLD.camp.y;
  const y = ground(world, x0, z0);
  const g = new THREE.Group();
  // bedroll
  const roll = box(1.0, 0.22, 2.1, new THREE.MeshStandardMaterial({ map: clothTexture('#6c5b46'), roughness: 0.95 }), 2.4, 0.11, 1.0);
  g.add(roll);
  const pillow = box(0.8, 0.2, 0.5, new THREE.MeshStandardMaterial({ map: clothTexture('#a4967c') }), 2.4, 0.2, 0.05);
  g.add(pillow);
  g.position.set(x0, y, z0);
  world.scene.add(g);

  tent(world, x0 - 4.5, z0 + 1.5, 0.3, '#b8a887');
  tent(world, x0 + 5.5, z0 - 4.5, -0.9, '#9a8a6c');
  campfire(world, x0, z0 + 5);
  wagon(world, x0 - 9, z0 + 8, 0.7, 1.05);
  barrel(world, x0 + 3.6, z0 + 6.2);
  crate(world, x0 - 2.6, z0 + 7.6);
  crate(world, x0 - 2.0, z0 + 8.4, 0.8);
  hitchPost(world, x0 + 9, z0 + 3, Math.PI / 2);
  // a rough lean-to table with a lantern
  const table = box(2.2, 0.12, 1.1, mat(0x6b4c2e), 0, 0.9, 0);
  table.position.set(x0 + 7.2, y + 0.9, z0 + 7.2);
  world.scene.add(table);
  for (const [dx, dz] of [[-0.9, -0.4], [0.9, -0.4], [-0.9, 0.4], [0.9, 0.4]]) {
    const leg = box(0.1, 0.9, 0.1, mat(0x5a4029), x0 + 7.2 + dx, y + 0.45, z0 + 7.2 + dz);
    world.scene.add(leg);
  }
  const lant = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xffd493, emissive: 0xffa63c, emissiveIntensity: 2 }));
  lant.position.set(x0 + 7.6, y + 1.16, z0 + 7.2);
  world.scene.add(lant);
  world.windows.push(lant.material);

  // picket line for the horses
  railFence(world, x0 + 11, z0 + 14, x0 + 25, z0 + 14);

  // camp sign
  const post = box(0.2, 2.4, 0.2, mat(0x4d3823), x0 - 1.4, y + 1.2, z0 + 10.6);
  world.scene.add(post);
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(2.8, 0.9),
    new THREE.MeshStandardMaterial({ map: signTexture("RYLER'S CAMP", { bg: '#3b2a1b' }), side: THREE.DoubleSide }));
  sign.position.set(x0 - 1.4, y + 2.15, z0 + 10.72);
  world.scene.add(sign);
  world.campPos = new THREE.Vector3(x0, y, z0);
}

export function buildRanch(world) {
  const x0 = WORLD.ranch.x, z0 = WORLD.ranch.y;
  const y = ground(world, x0, z0);
  const g = new THREE.Group();
  // barn
  const bw = 12, bd = 18, bh = 5.2;
  const barnMat = mat(0xffffff, { map: woodTexture('#7a4030', 33, 3), roughness: 0.94 });
  g.add(box(bw, bh, bd, barnMat, 0, bh / 2, 0));
  const roofL = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.24, bd + 1.4), mat(0x4b3a2c));
  roofL.position.set(-3.6, bh + 1.5, 0); roofL.rotation.z = 0.6;
  const roofR = roofL.clone(); roofR.position.x = 3.6; roofR.rotation.z = -0.6;
  g.add(roofL, roofR);
  // big barn doors
  const doorMat = mat(0xffffff, { map: woodTexture('#5a3325', 12, 1), roughness: 0.95 });
  g.add(box(4.6, 3.6, 0.2, doorMat, 0, 1.9, bd / 2 + 0.1));
  g.add(box(0.24, 3.8, 0.24, mat(0x2f2018), 0, 1.9, bd / 2 + 0.24));
  // hayloft opening
  g.add(box(2.2, 1.8, 0.2, mat(0x1a120c), 0, 4.3, bd / 2 + 0.11));
  g.position.set(x0, y - 0.1, z0);
  world.scene.add(g);
  world.boxes.push({ minX: x0 - bw / 2, maxX: x0 + bw / 2, minZ: z0 - bd / 2, maxZ: z0 + bd / 2, minY: 0, maxY: y + bh });

  // farmhouse shell (burnt out)
  const hx = x0 + 26, hz = z0 + 6;
  const hy = ground(world, hx, hz);
  const hMat = mat(0xffffff, { map: woodTexture('#6a5a48', 19, 2), roughness: 0.95 });
  const hg = new THREE.Group();
  hg.add(box(9, 3.6, 10, hMat, 0, 1.8, 0));
  hg.add(box(9.4, 0.2, 10.4, mat(0x3c3026), 0, 3.7, 0));
  hg.add(box(2.0, 2.4, 0.2, mat(0x15100a), 0, 1.2, 5.05));
  hg.position.set(hx, hy - 0.05, hz);
  hg.rotation.y = -0.15;
  world.scene.add(hg);
  world.boxes.push({ minX: hx - 4.8, maxX: hx + 4.8, minZ: hz - 5.2, maxZ: hz + 5.2, minY: 0, maxY: hy + 4 });

  // corral
  railFence(world, x0 - 24, z0 + 24, x0 + 18, z0 + 24, 0.62);
  railFence(world, x0 - 24, z0 + 24, x0 - 24, z0 + 52);
  railFence(world, x0 + 18, z0 + 24, x0 + 18, z0 + 52);
  railFence(world, x0 - 24, z0 + 52, x0 + 18, z0 + 52, 0.4);

  campfire(world, x0 + 6, z0 + 14);
  wagon(world, x0 - 14, z0 - 8, 1.2, 1);
  barrel(world, x0 - 8, z0 + 10);
  barrel(world, x0 - 8.9, z0 + 10.6);
  crate(world, x0 + 9, z0 + 10);
  crate(world, x0 + 9.8, z0 + 9.2, 0.85);
  crate(world, x0 + 9.2, z0 + 9.6, 1.15);

  // dead trees
  world.colliders.push({ x: x0 - 30, z: z0 + 20, r: 0.9 });
}

export function buildHideout(world) {
  const x0 = WORLD.canyon.x, z0 = WORLD.canyon.y;
  const y = ground(world, x0, z0);
  const g = new THREE.Group();
  const plankMat = mat(0xffffff, { map: woodTexture('#6f5138', 41, 2), roughness: 0.96 });
  // half-collapsed shack
  g.add(box(8, 3.2, 9, plankMat, 0, 1.6, 0));
  g.add(box(8.4, 0.2, 9.4, mat(0x3b2e22), 0, 3.3, 0));
  g.add(box(2.2, 2.2, 0.2, mat(0x140f0a), 0, 1.1, 4.55));
  g.position.set(x0, y, z0);
  g.rotation.y = 0.35;
  world.scene.add(g);
  world.boxes.push({ minX: x0 - 4.6, maxX: x0 + 4.6, minZ: z0 - 4.8, maxZ: z0 + 4.8, minY: 0, maxY: y + 3.4 });

  campfire(world, x0 + 8, z0 + 8);
  crate(world, x0 - 6, z0 + 7);
  crate(world, x0 - 6.9, z0 + 7.6, 0.9);
  barrel(world, x0 + 5.4, z0 - 6.4);
  barrel(world, x0 + 4.6, z0 - 7.0);
  barrel(world, x0 + 5.1, z0 - 7.2, 0.9);
  wagon(world, x0 - 12, z0 - 9, 2.2, 0.95);

  // barricade of rocks
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2;
    const bx = x0 + Math.cos(a) * 17, bz = z0 + Math.sin(a) * 17;
    const by = ground(world, bx, bz);
    const r = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1 + Math.random() * 0.8, 0),
      mat(0x8b7a64, { roughness: 0.95, flatShading: true }));
    r.position.set(bx, by + 0.4, bz);
    r.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
    r.castShadow = true; r.receiveShadow = true;
    world.scene.add(r);
    world.colliders.push({ x: bx, z: bz, r: 1.3 });
  }
}

export function buildStagecoachStop(world) {
  const x0 = WORLD.waterTower.x, z0 = WORLD.waterTower.y;
  const y = ground(world, x0, z0);
  waterTower(world, x0, z0);
  windmill(world, x0 + 18, z0 + 12, 1.15);
  // platform
  const plat = box(10, 0.4, 6, mat(0xffffff, { map: woodTexture('#7a6244', 55, 2) }), x0 + 10, y + 0.2, z0 - 4);
  world.scene.add(plat);
  crate(world, x0 + 8, z0 - 6);
  crate(world, x0 + 8.8, z0 - 6.4, 0.8);
  barrel(world, x0 + 13, z0 - 3);
  wagon(world, x0 + 4, z0 + 10, 0.9, 1);
  railFence(world, x0 - 18, z0 - 12, x0 + 18, z0 - 12, 0.5);
  campfire(world, x0 + 16, z0 + 2);
}
