import * as THREE from 'three';
import { box, mats } from './build.js';
import { signTexture } from './textures.js';
import { terrainHeight } from './terrain.js';

// Half-raised homes on the edge of every town. The crews are added as NPCs by
// the town system; this module only builds the timber frame they work on.
export const CONSTRUCTION_SITES = [
  { town: 'drygulch', x: -10, z: 57, rot: 0, name: 'THE MILLER HOUSE' },
  { town: 'crowrest', x: -250, z: -155, rot: 0, name: 'THE HALLORAN HOUSE' },
  { town: 'copperflat', x: 205, z: 224, rot: 0, name: 'THE NEW ASSAY OFFICE' },
];

export const BENCHES = [
  { town: 'drygulch', x: 8.5, z: 17, rot: -Math.PI / 2 },
  { town: 'crowrest', x: -244, z: -110, rot: -2.6 },
  { town: 'copperflat', x: 211, z: 199, rot: -2.55 },
];

function local(x, z, rot, ox, oz) {
  const c = Math.cos(rot), s = Math.sin(rot);
  return { x: ox + x * c + z * s, z: oz - x * s + z * c };
}

function buildSite(world, spec) {
  const { WOOD, WOOD_DARK, WOOD_GREY, STONE, METAL } = mats();
  const g = new THREE.Group();
  const y = terrainHeight(spec.x, spec.z);
  g.position.set(spec.x, y, spec.z);
  g.rotation.y = spec.rot;
  world.scene.add(g);

  // stone footing and floor joists
  g.add(box(9.4, 0.35, 10.2, STONE, 0, 0.17, 0));
  for (let i = -1; i <= 1; i++) g.add(box(8.8, 0.16, 0.18, WOOD_DARK, 0, 0.42, i * 3.1));

  // corner posts and frame
  for (const sx of [-4.3, 4.3]) {
    for (const sz of [-4.8, 4.8]) g.add(box(0.26, 3.5, 0.26, WOOD_DARK, sx, 1.95, sz));
  }
  for (const sz of [-4.8, 4.8]) {
    g.add(box(8.9, 0.22, 0.22, WOOD_DARK, 0, 3.55, sz));
    g.add(box(8.9, 0.18, 0.18, WOOD, 0, 2.35, sz));
  }
  for (const sx of [-4.3, 4.3]) {
    g.add(box(0.22, 0.22, 9.8, WOOD_DARK, sx, 3.55, 0));
    g.add(box(0.18, 0.18, 9.8, WOOD, sx, 2.35, 0));
  }

  // stud walls at the back and halfway up the sides
  for (let i = -3; i <= 3; i++) {
    if (i === 0) continue;
    g.add(box(0.14, 2.3, 0.14, WOOD, i * 1.15, 1.55, -4.8));
    g.add(box(7.9, 0.12, 0.1, WOOD_GREY, 0, 1.15 + (i % 2) * 0.5, -4.72));
  }
  for (const sx of [-4.3, 4.3]) {
    for (let i = -3; i <= 3; i++) g.add(box(0.13, 2.2, 0.13, WOOD, sx, 1.5, i * 1.35));
  }

  // rafters and loose roof boards
  for (let i = -2; i <= 2; i++) {
    const rafter = box(0.18, 0.18, 6.2, WOOD_DARK, 0, 4.15, i * 1.75);
    rafter.rotation.x = i % 2 ? 0.12 : -0.12;
    g.add(rafter);
  }
  for (let i = 0; i < 3; i++) {
    const board = box(1.0, 0.1, 3.0, WOOD_GREY, -3.0 + i * 2.6, 4.45, -1.4);
    board.rotation.z = 0.06 * (i - 1);
    g.add(board);
  }

  // scaffold on the street side
  for (const sx of [-5.6, 5.6]) {
    for (const sz of [4.0, 5.7]) g.add(box(0.18, 3.7, 0.18, WOOD, sx, 1.85, sz));
    g.add(box(0.16, 0.16, 1.9, WOOD, sx, 2.6, 4.85));
  }
  g.add(box(11.3, 0.14, 0.7, WOOD_GREY, 0, 2.68, 4.85));
  g.add(box(11.3, 0.14, 0.7, WOOD_GREY, 0, 3.55, 4.85));

  // lumber pile and sawhorse
  for (let i = 0; i < 7; i++) {
    const p = box(0.22, 0.12, 2.6, WOOD, 6.4 + (i % 2) * 0.25, 0.18 + i * 0.11, 0.7 + Math.floor(i / 2) * 0.12);
    p.rotation.y = 0.03 * i;
    g.add(p);
  }
  for (const sx of [3.0, 3.9]) {
    const legA = box(0.12, 1.0, 0.12, WOOD_DARK, sx - 0.28, 0.5, 6.2);
    const legB = box(0.12, 1.0, 0.12, WOOD_DARK, sx + 0.28, 0.5, 6.2);
    legA.rotation.z = 0.28; legB.rotation.z = -0.28;
    g.add(legA, legB);
  }
  g.add(box(1.3, 0.12, 0.2, WOOD, 3.45, 0.95, 6.2));
  g.add(box(0.9, 0.05, 0.05, METAL, 3.45, 1.02, 6.2));

  // painted board so the town can see what is going up
  const board = new THREE.Mesh(new THREE.PlaneGeometry(3.8, 1.05),
    new THREE.MeshStandardMaterial({ map: signTexture(`${spec.name} · UNDER CONSTRUCTION`, { bg: '#4a3623' }), roughness: 0.9, side: THREE.DoubleSide }));
  board.position.set(0, 1.65, 6.05);
  g.add(board);
  g.add(box(0.18, 2.2, 0.18, WOOD_DARK, -1.9, 1.1, 6.1));
  g.add(box(0.18, 2.2, 0.18, WOOD_DARK, 1.9, 1.1, 6.1));

  // two sawdust piles at the cutting bench
  for (const [sx, sz] of [[3.3, 5.3], [5.2, 5.4]]) {
    const dust = new THREE.Mesh(new THREE.ConeGeometry(0.55, 0.3, 8), WOOD_GREY);
    dust.position.set(sx, 0.15, sz);
    dust.castShadow = true;
    g.add(dust);
  }

  // loose colliders for the heavy posts
  for (const [lx, lz] of [[-4.3, -4.8], [4.3, -4.8], [-5.6, 5.7], [5.6, 5.7], [6.4, 0.7]]) {
    const p = local(lx, lz, spec.rot, spec.x, spec.z);
    world.colliders.push({ x: p.x, z: p.z, r: 0.42, h: 3.6 });
  }

  const wa = local(-1.3, 5.0, spec.rot, spec.x, spec.z);
  const wb = local(3.7, 5.5, spec.rot, spec.x, spec.z);
  return {
    ...spec, y,
    workerA: { x: wa.x, z: wa.z, yaw: spec.rot + Math.PI },
    workerB: { x: wb.x, z: wb.z, yaw: spec.rot + Math.PI },
  };
}

function buildBench(world, spec) {
  const { WOOD, WOOD_DARK, METAL } = mats();
  const g = new THREE.Group();
  g.position.set(spec.x, terrainHeight(spec.x, spec.z), spec.z);
  g.rotation.y = spec.rot;
  g.add(box(2.2, 0.12, 0.55, WOOD, 0, 0.55, 0));
  g.add(box(2.2, 0.5, 0.1, WOOD, 0, 0.92, -0.27));
  for (const sx of [-0.85, 0.85]) {
    g.add(box(0.12, 0.55, 0.12, METAL, sx, 0.27, 0.15));
    g.add(box(0.12, 0.95, 0.12, METAL, sx, 0.47, -0.24));
  }
  g.add(box(2.0, 0.07, 0.07, WOOD_DARK, 0, 0.32, 0.2));
  world.scene.add(g);
  world.colliders.push({ x: spec.x, z: spec.z, r: 1.0, h: 1.0 });
  const seat = local(0, 0, spec.rot, spec.x, spec.z);
  return { ...spec, seat };
}

export function buildConstructionSites(world) {
  world.constructionSites = CONSTRUCTION_SITES.map((s) => buildSite(world, s));
  world.benches = BENCHES.map((b) => buildBench(world, b));
}
