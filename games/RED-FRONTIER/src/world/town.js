import * as THREE from 'three';
import { WORLD, terrainHeight } from './terrain.js';
import { woodTexture, signTexture } from './textures.js';
import {
  box, mat, mats, initMats, makeBuilding, barrel, crate, hitchPost, trough, campfire,
  railFence, wagon, waterTower, windmill,
} from './build.js';

// ---------------------------------------------------------------- town data
export const TOWN_SPECS = {
  drygulch: {
    rows: [
      { x: -16, z: -34, w: 11, d: 15, h: 4.4, facade: 2.2, sign: 'SALOON', signSub: 'whiskey · cards · trouble', wall: '#8a5c34', rot: 0, interior: 'saloon' },
      { x: -16, z: -13, w: 10, d: 12, h: 4.0, facade: 1.8, sign: 'GENERAL STORE', wall: '#7a6a4e', rot: 0, interior: 'store' },
      { x: -16, z: 8, w: 9, d: 11, h: 3.8, facade: 1.4, sign: 'SHERIFF', wall: '#6f5b42', rot: 0, interior: 'sheriff' },
      { x: -16, z: 27, w: 10, d: 12, h: 4.0, facade: 1.6, sign: 'UNDERTAKER', wall: '#5d4c3a', rot: 0, porch: false, interior: 'undertaker' },
      { x: 16, z: -34, w: 11, d: 14, h: 4.3, facade: 2.0, sign: 'HOTEL', signSub: 'beds · baths', wall: '#8d6b42', rot: Math.PI, interior: 'hotel' },
      { x: 16, z: -13, w: 10, d: 12, h: 3.9, facade: 1.5, sign: 'BANK', wall: '#7b6c58', rot: Math.PI, interior: 'bank' },
      { x: 16, z: 8, w: 9, d: 11, h: 3.7, facade: 1.2, sign: 'BARBER', wall: '#6c5a46', rot: Math.PI, interior: 'barber' },
      { x: 16, z: 27, w: 10, d: 12, h: 4.1, facade: 1.8, sign: 'GUNSMITH', wall: '#5f4a35', rot: Math.PI, interior: 'gunsmith' },
    ],
    church: true, plaza: true, water: true, signpost: 'DRY GULCH', fence: 56,
  },
  crowrest: {
    rows: [
      { x: -12, z: -20, w: 10, d: 13, h: 4.2, facade: 2.0, sign: 'SALOON', signSub: "the crow's nest", wall: '#7a5236', rot: 0, interior: 'saloon' },
      { x: -12, z: 1, w: 9, d: 11, h: 3.8, facade: 1.4, sign: 'GENERAL STORE', wall: '#6d6048', rot: 0, interior: 'store' },
      { x: 13, z: -20, w: 10, d: 12, h: 4.0, facade: 1.6, sign: 'HOTEL', wall: '#81633f', rot: Math.PI, interior: 'hotel' },
      { x: 13, z: 1, w: 9, d: 11, h: 3.7, facade: 1.3, sign: 'TAILOR', signSub: 'suits · hats · boots', wall: '#6a5847', rot: Math.PI, interior: 'tailor' },
      { x: -12, z: 22, w: 9, d: 10, h: 3.6, facade: 1.2, sign: 'SHERIFF', wall: '#5f5140', rot: 0, interior: 'sheriff' },
    ],
    plaza: true, signpost: "CROW'S REST", fence: 38,
  },
  copperflat: {
    rows: [
      { x: -13, z: -18, w: 10, d: 13, h: 4.2, facade: 1.8, sign: 'SALOON', signSub: 'ore · cards · noise', wall: '#8a5a38', rot: 0, interior: 'saloon' },
      { x: -13, z: 3, w: 9, d: 11, h: 3.8, facade: 1.4, sign: 'GENERAL STORE', wall: '#77664d', rot: 0, interior: 'store' },
      { x: 14, z: -18, w: 10, d: 12, h: 3.9, facade: 1.5, sign: 'ASSAY OFFICE', signSub: 'gold bought · sold', wall: '#6f6452', rot: Math.PI, interior: 'bank' },
      { x: 14, z: 3, w: 10, d: 12, h: 4.1, facade: 1.7, sign: 'GUNSMITH', wall: '#5d4832', rot: Math.PI, interior: 'gunsmith' },
      { x: -13, z: 24, w: 9, d: 10, h: 3.6, facade: 1.2, sign: 'HOTEL', wall: '#82653f', rot: 0, interior: 'hotel' },
    ],
    plaza: true, signpost: 'COPPER FLATS', fence: 36,
  },
  redwater: {
    rows: [
      { x: -13, z: -22, w: 11, d: 14, h: 4.3, facade: 2.0, sign: 'RIVER SALOON', signSub: 'whiskey · ferry news', wall: '#7c4f34', rot: 0, interior: 'saloon' },
      { x: -13, z: -1, w: 10, d: 12, h: 4.0, facade: 1.6, sign: 'GENERAL STORE', wall: '#71634b', rot: 0, interior: 'store' },
      { x: 13, z: -22, w: 10, d: 12, h: 3.9, facade: 1.5, sign: 'SHERIFF', wall: '#5e4d3b', rot: Math.PI, interior: 'sheriff' },
      { x: 13, z: -1, w: 10, d: 12, h: 4.1, facade: 1.7, sign: 'HOTEL', signSub: 'beds · river view', wall: '#82623e', rot: Math.PI, interior: 'hotel' },
      { x: -13, z: 21, w: 9, d: 11, h: 3.8, facade: 1.4, sign: 'GUNSMITH', wall: '#57412e', rot: 0, interior: 'gunsmith' },
      { x: 13, z: 21, w: 9, d: 10, h: 3.6, facade: 1.2, sign: 'BARBER', wall: '#685640', rot: Math.PI, interior: 'barber' },
    ],
    plaza: true, water: true, signpost: 'REDWATER', fence: 44,
  },
  brimstone: {
    rows: [
      { x: -12, z: -18, w: 10, d: 13, h: 4.2, facade: 1.9, sign: 'SULFUR SALOON', signSub: 'cheap whiskey · rough trade', wall: '#7e5234', rot: 0, interior: 'saloon' },
      { x: -12, z: 3, w: 9, d: 11, h: 3.8, facade: 1.4, sign: 'GENERAL STORE', wall: '#6d6048', rot: 0, interior: 'store' },
      { x: 13, z: -18, w: 10, d: 12, h: 3.9, facade: 1.5, sign: 'ASSAY OFFICE', signSub: 'gold bought · no questions', wall: '#706553', rot: Math.PI, interior: 'bank' },
      { x: 13, z: 3, w: 9, d: 11, h: 3.7, facade: 1.3, sign: 'BARBER', wall: '#67553f', rot: Math.PI, interior: 'barber' },
      { x: -12, z: 23, w: 9, d: 10, h: 3.6, facade: 1.2, sign: 'UNDERTAKER', wall: '#514334', rot: 0, interior: 'undertaker' },
      { x: 13, z: 23, w: 9, d: 10, h: 3.7, facade: 1.3, sign: 'TAILOR', signSub: 'suits · hats · boots', wall: '#5e4c3b', rot: Math.PI, interior: 'tailor' },
    ],
    plaza: true, signpost: 'BRIMSTONE', fence: 38,
  },
};

// ------------------------------------------------------------- collisions
// A building is hollow: four walls with a gap for the door, so the player can
// walk straight inside. `rot` is only ever 0 or PI in the town data.
function localRect(x, z, lx0, lx1, lz0, lz1, rot) {
  const c = Math.cos(rot), s = Math.sin(rot);
  const pts = [
    [lx0, lz0], [lx1, lz0], [lx0, lz1], [lx1, lz1],
  ].map(([lx, lz]) => [x + lx * c + lz * s, z - lx * s + lz * c]);
  const xs = pts.map((p) => p[0]), zs = pts.map((p) => p[1]);
  return { minX: Math.min(...xs), maxX: Math.max(...xs), minZ: Math.min(...zs), maxZ: Math.max(...zs) };
}

export function pushBuildingWalls(world, g, w, d, h, rot) {
  const x = g.position.x, z = g.position.z, y = g.position.y;
  const t = 0.34, doorW = 2.1;
  const maxY = y + h + 0.35;
  const add = (r) => world.boxes.push({ ...r, minY: y, maxY, building: true });
  add(localRect(x, z, -w / 2 - t / 2, -w / 2 + t / 2, -d / 2, d / 2, rot));
  add(localRect(x, z, w / 2 - t / 2, w / 2 + t / 2, -d / 2, d / 2, rot));
  add(localRect(x, z, -w / 2, w / 2, -d / 2 - t / 2, -d / 2 + t / 2, rot));
  add(localRect(x, z, -w / 2, -doorW / 2, d / 2 - t / 2, d / 2 + t / 2, rot));
  add(localRect(x, z, doorW / 2, w / 2, d / 2 - t / 2, d / 2 + t / 2, rot));
}

function doorPoint(x, z, d, rot) {
  const c = Math.cos(rot), s = Math.sin(rot);
  const lz = d / 2 + 1.4;
  return { x: x + lz * s, z: z + lz * c };
}

// ---------------------------------------------------------------- interiors
export function buildInterior(world, g, b) {
  const { WOOD, WOOD_DARK, STONE, METAL } = mats();
  const w = b.w, d = b.d, h = b.h;
  const add = (mesh) => g.add(mesh);
  const wallL = -w / 2 + 0.55, wallR = w / 2 - 0.55;
  const back = -d / 2 + 0.55;
  const kind = b.interior;

  const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.18, 0.32),
    new THREE.MeshStandardMaterial({ color: 0xffd9a0, emissive: 0xffaa44, emissiveIntensity: 3.2, roughness: 0.5 }));
  lamp.position.set(0, h - 0.55, 0);
  add(lamp);

  if (kind === 'saloon') {
    add(box(0.9, 1.1, d * 0.55, WOOD_DARK, wallL + 0.45, 0.55, -0.8));
    add(box(0.5, 2.3, d * 0.6, WOOD_DARK, wallL - 0.25, 1.15, -0.8));
    for (let i = 0; i < 7; i++) {
      const bottle = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.3, 6), mat(i % 3 ? 0x4a6b3a : 0x6b4a2a, { roughness: 0.35 }));
      bottle.position.set(wallL - 0.24, 1.55 + (i % 2) * 0.34, -2.6 + i * 0.62);
      add(bottle);
    }
    for (const [tx, tz] of [[1.6, 2.2], [2.4, -2.4], [-0.4, 3.6]]) {
      add(box(1.35, 0.12, 1.35, WOOD, tx, 0.78, tz));
      add(box(0.16, 0.78, 0.16, WOOD_DARK, tx, 0.39, tz));
      for (const [cx, cz] of [[-1.0, 0], [1.0, 0], [0, -1.0], [0, 1.0]]) {
        add(box(0.42, 0.09, 0.42, WOOD_DARK, tx + cx, 0.5, tz + cz));
        add(box(0.42, 0.55, 0.08, WOOD_DARK, tx + cx, 0.72, tz + cz + (cz === 0 ? Math.sign(cx) * 0.18 : Math.sign(cz) * 0.18)));
      }
    }
    add(box(1.7, 1.15, 1.0, mat(0x2a1a12), wallR - 1.2, 0.58, back + 1.0));
    add(box(0.22, 0.1, 0.9, mat(0xd8d2c3), wallR - 1.2, 1.0, back + 1.4));
  } else if (kind === 'store') {
    add(box(w - 2.2, 2.4, 0.55, WOOD_DARK, 0, 1.2, back));
    for (let i = 0; i < 3; i++) {
      add(box(w - 2.4, 0.12, 0.62, WOOD, 0, 0.65 + i * 0.72, back + 0.18));
      for (let k = 0; k < 6; k++) {
        add(box(0.34, 0.34, 0.34, mat([0x8a6a42, 0x9b8a62, 0x6b5a3a][k % 3]), -w / 2 + 1.5 + k * 1.05, 0.9 + i * 0.72, back + 0.2));
      }
    }
    add(box(2.4, 1.05, 0.8, WOOD_DARK, 1.4, 0.53, 0.3));
    add(box(1.0, 0.5, 1.2, mat(0x8a7a5a), -w / 2 + 1.2, 0.25, 1.0));
    add(box(0.8, 0.8, 0.8, mat(0x7a5a3a), -w / 2 + 1.0, 0.4, 2.4));
  } else if (kind === 'sheriff') {
    add(box(2.1, 0.1, 1.0, WOOD, 0.4, 0.8, 0.8));
    add(box(0.16, 0.8, 0.16, WOOD_DARK, -0.4, 0.4, 0.8));
    add(box(0.16, 0.8, 0.16, WOOD_DARK, 1.2, 0.4, 0.8));
    add(box(0.9, 0.5, 0.5, WOOD_DARK, 2.0, 0.3, 0.8));
    add(box(0.42, 0.05, 1.2, WOOD_DARK, wallL + 0.4, 2.2, back + 1.4));
    for (const sx of [-0.3, 0.3]) {
      add(box(0.07, 1.1, 0.09, METAL, wallL + 0.4 + sx, 1.6, back + 1.4));
    }
    for (const cz of [-2.6, -0.6]) {
      add(box(0.1, 2.4, 0.1, METAL, wallR - 1.6, 1.2, cz));
      add(box(0.1, 2.4, 0.1, METAL, wallR - 0.4, 1.2, cz));
      for (let i = 0; i < 5; i++) add(box(0.06, 2.2, 0.06, METAL, wallR - 1.55 + i * 0.26, 1.2, cz));
    }
  } else if (kind === 'undertaker') {
    for (const [cx, cz] of [[-1.8, -d / 2 + 2.2], [1.2, -d / 2 + 2.2]]) {
      add(box(0.9, 0.45, 2.1, mat(0x5a4228), cx, 0.5, cz));
      add(box(0.78, 0.1, 1.95, mat(0x7a5c3a), cx, 0.76, cz));
    }
    add(box(2.0, 0.9, 0.9, WOOD_DARK, 2.0, 0.45, 1.8));
    add(box(0.6, 0.5, 0.6, mat(0x3a2a1a), 2.0, 0.28, 1.8));
  } else if (kind === 'hotel') {
    add(box(2.2, 1.05, 0.8, WOOD_DARK, 0, 0.53, 1.6));
    add(box(0.6, 0.75, 0.6, WOOD, -0.8, 1.5, 1.6));
    for (let i = 0; i < 2; i++) {
      const cz = -d / 2 + 3.0 - i * 3.8;
      add(box(1.35, 0.5, 2.2, WOOD_DARK, wallL + 1.0, 0.55, cz));
      add(box(1.2, 0.22, 2.0, mat(0xd8cbb2, { roughness: 0.95 }), wallL + 1.0, 0.8, cz));
      add(box(1.0, 0.3, 0.5, mat(0xe6ddca), wallL + 1.0, 1.0, cz - 0.7));
      add(box(1.35, 0.5, 2.2, WOOD_DARK, wallR - 1.0, 0.55, cz + 1.4));
      add(box(1.2, 0.22, 2.0, mat(0xd8cbb2, { roughness: 0.95 }), wallR - 1.0, 0.8, cz + 1.4));
    }
  } else if (kind === 'bank') {
    add(box(w - 2.0, 1.1, 0.8, WOOD_DARK, 0, 0.55, back + 0.5));
    for (let i = 0; i < 5; i++) add(box(0.07, 1.4, 0.08, METAL, -w / 2 + 1.4 + i * 0.9, 2.0, back + 0.45));
    add(box(1.2, 1.8, 1.0, METAL, wallR - 1.1, 0.9, back + 0.8));
    add(box(0.9, 0.9, 0.5, mat(0x2a2a2a, { metalness: 0.6 }), wallR - 1.1, 0.95, back + 1.32));
    add(box(2.0, 0.1, 0.8, WOOD, 1.0, 0.8, 0.8));
  } else if (kind === 'barber') {
    add(box(0.9, 0.55, 0.9, mat(0x5a2f26), 0, 0.32, 0.6));
    add(box(0.9, 1.5, 0.2, mat(0x5a2f26), 0, 1.1, 0.18));
    add(box(1.0, 0.16, 0.7, WOOD_DARK, 0, 0.04, 0.6));
    add(box(1.6, 0.1, 0.7, WOOD, wallL + 1.2, 1.0, 0.2));
    add(box(0.5, 0.8, 0.5, mat(0x8a8a8a, { metalness: 0.4 }), wallL + 1.2, 1.4, 0.2));
    add(box(0.9, 1.6, 0.08, mat(0x8a8a8a, { metalness: 0.6 }), 0, 1.9, back));
    add(box(1.5, 0.75, 0.7, WOOD_DARK, wallR - 1.0, 0.37, 1.4));
  } else if (kind === 'gunsmith') {
    add(box(2.4, 1.05, 0.8, WOOD_DARK, 0, 0.53, 0.9));
    add(box(w - 2.0, 2.2, 0.5, WOOD_DARK, 0, 1.1, back));
    for (let i = 0; i < 4; i++) {
      add(box(0.09, 0.09, 1.1, METAL, -w / 2 + 1.5 + i * 1.0, 1.3, back + 0.32));
    }
    add(box(1.1, 0.8, 0.8, mat(0x5a4a36), -1.8, 0.4, -1.4));
    add(box(1.0, 0.7, 1.0, mat(0x6b5a42), 1.8, 0.35, -1.8));
  } else if (kind === 'tailor') {
    add(box(2.2, 1.05, 0.8, WOOD_DARK, 0, 0.53, 0.9));
    for (let i = 0; i < 4; i++) {
      add(box(0.34, 0.8, 0.34, mat([0x7a3a32, 0x3a4a6a, 0x6b5a3a, 0x2f3a2f][i]), -w / 2 + 1.3 + i * 0.8, 1.0, back + 0.4));
    }
    add(box(0.9, 1.8, 0.08, mat(0x8a8a8a, { metalness: 0.6 }), 0, 1.8, back));
    add(box(1.0, 1.7, 0.35, mat(0x3a2a1e), wallR - 0.8, 0.85, -1.0));
  } else if (kind === 'home') {
    add(box(1.4, 0.45, 2.2, WOOD_DARK, wallL + 0.9, 0.5, -d / 2 + 2.2));
    add(box(1.25, 0.24, 2.0, mat(0xd8cbb2, { roughness: 0.95 }), wallL + 0.9, 0.78, -d / 2 + 2.2));
    add(box(1.0, 0.32, 0.55, mat(0xe6ddca), wallL + 0.9, 1.0, -d / 2 + 1.6));
    add(box(1.6, 0.12, 1.6, WOOD, 0.8, 0.78, 0.8));
    add(box(0.2, 0.78, 0.2, WOOD_DARK, 0.8, 0.39, 0.8));
    for (const [cx, cz] of [[-0.2, 0.8], [1.8, 0.8], [0.8, -0.1], [0.8, 1.7]]) {
      add(box(0.42, 0.09, 0.42, WOOD_DARK, cx, 0.5, cz));
    }
    add(box(0.9, 1.9, 0.6, mat(0x4a3324), wallR - 0.8, 0.95, 0.4));
    add(box(1.6, 2.2, 0.7, STONE, 0, 1.1, back - 0.1));
    add(box(1.0, 0.7, 0.2, new THREE.MeshStandardMaterial({ color: 0xff7a30, emissive: 0xff5a1e, emissiveIntensity: 1.6 }), 0, 0.5, back + 0.28));
  }

  const inner = localRect(g.position.x, g.position.z, -w / 2 + 0.5, w / 2 - 0.5, -d / 2 + 0.5, d / 2 - 0.5, b.rot || 0);
  world.interiors.push({ ...inner, minY: g.position.y, maxY: g.position.y + h, name: b.sign, kind, town: b.townId });
}

// ---------------------------------------------------------------- build
export function buildTowns(world) {
  initMats();
  world.townSpecs = TOWN_SPECS;
  for (const tw of WORLD.towns) buildTownSpec(world, tw);
}

export function buildTownSpec(world, tw) {
  const spec = TOWN_SPECS[tw.id];
  if (!spec) return;
  const tx = tw.x, tz = tw.z;
  for (const b of spec.rows) {
    const g = makeBuilding(world, {
      w: b.w, d: b.d, h: b.h, facade: b.facade, sign: b.sign, signSub: b.signSub,
      wallMat: new THREE.MeshStandardMaterial({ map: woodTexture(b.wall, b.sign.length + 3, 2), roughness: 0.93 }),
      porch: b.porch !== false,
    });
    g.position.set(tx + b.x, terrainHeight(tx + b.x, tz + b.z) - 0.05, tz + b.z);
    g.rotation.y = b.rot || 0;
    world.scene.add(g);
    pushBuildingWalls(world, g, b.w, b.d, b.h, b.rot || 0);
    buildInterior(world, g, { ...b, townId: tw.id });
    const door = doorPoint(g.position.x, g.position.z, b.d, b.rot || 0);
    world.buildings.push({
      name: b.sign, interior: b.interior, town: tw.id, townName: tw.name,
      x: g.position.x, z: g.position.z, rot: b.rot || 0, w: b.w, d: b.d,
      doorX: door.x, doorZ: door.z, y: g.position.y, h: b.h,
    });
    if (['saloon', 'store', 'sheriff', 'undertaker', 'hotel', 'bank', 'barber', 'gunsmith', 'tailor'].includes(b.interior)) {
      const rot = b.rot || 0;
      const lz = -b.d / 2 + 2.0;
      world.shopSpots.push({
        x: g.position.x + lz * Math.sin(rot),
        z: g.position.z + lz * Math.cos(rot),
        rot, kind: b.interior, name: 'SHOPKEEPER', town: tw.id,
      });
    }
  }
  if (spec.church) buildChurch(world, tx, tz - 72);
  if (spec.plaza) buildPlaza(world, tx, tz);
  buildStreet(world, tw, spec);
}

function buildChurch(world, x, z) {
  const { WOOD_DARK, GLASS, METAL } = mats();
  const g = new THREE.Group();
  const cw = 13, cd = 20, ch = 5.2;
  const churchMat = new THREE.MeshStandardMaterial({ map: woodTexture('#c9bda6', 21, 3), roughness: 0.92 });
  g.add(box(cw, ch, cd, churchMat, 0, ch / 2, 0));
  g.add(box(cw + 0.8, 0.25, cd + 0.8, WOOD_DARK, 0, ch + 0.1, 0));
  for (const s of [-1, 1]) {
    const slab = new THREE.Mesh(new THREE.BoxGeometry(8.2, 0.22, cd + 1.2), mat(0x47392b));
    slab.position.set(s * 3.1, ch + 1.95, 0);
    slab.rotation.z = s * 0.52;
    slab.castShadow = true; slab.receiveShadow = true;
    g.add(slab);
  }
  g.add(box(2.6, 5.4, 2.6, churchMat, 0, ch + 3.4, -cd / 2 + 2.4));
  const spire = new THREE.Mesh(new THREE.ConeGeometry(1.9, 3.8, 4), mat(0x3c3026));
  spire.position.set(0, ch + 8.0, -cd / 2 + 2.4);
  spire.rotation.y = Math.PI / 4;
  g.add(spire);
  g.add(box(0.12, 1.1, 0.12, METAL, 0, ch + 10.2, -cd / 2 + 2.4));
  g.add(box(0.66, 0.12, 0.12, METAL, 0, ch + 10.4, -cd / 2 + 2.4));
  g.add(box(2.8, 3.1, 0.2, WOOD_DARK, 0, 1.8, cd / 2 + 0.11));
  g.add(box(0.16, 3.3, 0.24, WOOD_DARK, 0, 1.8, cd / 2 + 0.2));
  for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) {
    const win = box(0.1, 2.0, 1.2, GLASS.clone(), sx * (cw / 2 + 0.06), 2.7, -6 + i * 6);
    g.add(win);
    world.windows.push(win.material);
  }
  const cy = terrainHeight(x, z);
  g.position.set(x, cy - 0.1, z);
  world.scene.add(g);
  world.boxes.push({ minX: x - cw / 2, maxX: x + cw / 2, minZ: z - cd / 2, maxZ: z + cd / 2, minY: cy - 0.1, maxY: cy + ch, building: true });
  world.buildings.push({ name: 'CHURCH', interior: 'church', town: 'drygulch', townName: 'DRY GULCH', x, z, rot: 0, w: cw, d: cd, doorX: x, doorZ: z + cd / 2 + 1.4, y: cy, h: ch });

  for (let i = 0; i < 12; i++) {
    const gx = x - 12 + (i % 4) * 3.2 + (i > 7 ? 0.6 : 0);
    const gz = z - 16 - Math.floor(i / 4) * 3.4;
    const gy = terrainHeight(gx, gz);
    const head = new THREE.Mesh(new THREE.BoxGeometry(0.7, 1.0, 0.14), mat(0x9b958a, { roughness: 0.9 }));
    head.position.set(gx, gy + 0.5, gz);
    head.rotation.z = (Math.random() - 0.5) * 0.1;
    head.castShadow = true;
    world.scene.add(head);
    world.colliders.push({ x: gx, z: gz, r: 0.4, h: 1 });
  }
  railFence(world, x - 16, z - 22, x - 16, z - 6);
  railFence(world, x + 16, z - 22, x + 16, z - 6);
}

function lampPost(world, x, z) {
  const { WOOD_DARK } = mats();
  const y = terrainHeight(x, z);
  const g = new THREE.Group();
  g.add(box(0.14, 3.6, 0.14, WOOD_DARK, 0, 1.8, 0));
  g.add(box(0.9, 0.1, 0.1, WOOD_DARK, 0.35, 3.5, 0));
  const lant = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.36, 0.26),
    new THREE.MeshStandardMaterial({ color: 0xffd493, emissive: 0xffa63c, emissiveIntensity: 1.8, roughness: 0.5 }));
  lant.position.set(0.72, 3.28, 0);
  g.add(lant);
  world.windows.push(lant.material);
  g.position.set(x, y, z);
  world.scene.add(g);
  world.colliders.push({ x, z, r: 0.28, h: 3.6 });
  return lant;
}

function buildPlaza(world, tx, tz) {
  const { STONE, WOOD_DARK } = mats();
  const g = new THREE.Group();
  const wall = new THREE.Mesh(new THREE.CylinderGeometry(1.5, 1.6, 1.1, 12), STONE);
  wall.position.y = 0.55; wall.castShadow = true; wall.receiveShadow = true;
  g.add(wall);
  for (const sx of [-1.5, 1.5]) g.add(box(0.18, 2.6, 0.18, WOOD_DARK, sx, 1.3, 0));
  g.add(box(3.2, 0.16, 0.16, WOOD_DARK, 0, 2.5, 0));
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 1.1, 4), mat(0x4a3a2a));
  roof.position.y = 3.2; roof.rotation.y = Math.PI / 4;
  g.add(roof);
  g.position.set(tx + 2, terrainHeight(tx + 2, tz + 6), tz + 6);
  world.scene.add(g);
  world.colliders.push({ x: tx + 2, z: tz + 6, r: 1.8, h: 3.4 });
}

function buildStreet(world, tw, spec) {
  const tx = tw.x, tz = tw.z;
  barrel(world, tx - 9.5, tz - 20);
  barrel(world, tx - 10.2, tz - 19.2);
  barrel(world, tx + 9.8, tz + 13);
  crate(world, tx + 9.4, tz + 2.4);
  crate(world, tx - 9.6, tz + 34);
  crate(world, tx - 9.2, tz + 34.7, 0.75);
  trough(world, tx - 6, tz - 4, Math.PI / 2);
  trough(world, tx + 6, tz + 20, Math.PI / 2);
  hitchPost(world, tx - 7, tz - 26);
  hitchPost(world, tx + 7, tz + 4);
  hitchPost(world, tx - 7, tz + 18);
  wagon(world, tx + 3, tz - 46, 0.2);
  wagon(world, tx - 12, tz + 40, -1.2, 0.95);

  for (let i = 0; i < 6; i++) {
    const z = tz - 40 + i * 16;
    lampPost(world, tx - 8.2, z);
    lampPost(world, tx + 8.2, z + 8);
  }
  campfire(world, tx + 24, tz - 4, 0.9);

  const { WOOD_DARK } = mats();
  const sp = new THREE.Group();
  sp.add(box(0.18, 3.4, 0.18, WOOD_DARK, 0, 1.7, 0));
  const arrow = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.0),
    new THREE.MeshStandardMaterial({ map: signTexture(spec.signpost, { bg: '#4a3623' }), roughness: 0.9, side: THREE.DoubleSide }));
  arrow.position.set(0, 2.8, 0.12);
  sp.add(arrow);
  sp.position.set(tx + 2, terrainHeight(tx + 2, tz + spec.fence), tz + spec.fence);
  world.scene.add(sp);
  world.colliders.push({ x: tx + 2, z: tz + spec.fence, r: 0.4, h: 3 });

  if (spec.water) waterTower(world, tx + 34, tz + 44);
  if (tw.id === 'drygulch') {
    windmill(world, tx - 40, tz - 52, 1.1);
    windmill(world, tx + 46, tz - 20, 0.9);
  } else {
    windmill(world, tx - 28, tz - 32, 0.9);
  }

  const f = spec.fence;
  railFence(world, tx - f, tz + f, tx + f, tz + f, 0.5);
  railFence(world, tx - f, tz + f, tx - f, tz + f + 28);
  railFence(world, tx + f, tz + f, tx + f, tz + f + 28);
}
