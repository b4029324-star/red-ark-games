import * as THREE from 'three';
import { box, cyl } from './util.js';
import { PART_DEFS } from './parts.js';

// The homestead that opens the game: a small house whose garage holds every
// part you need, with the rusted shell parked on the street out front.
export const HOUSE = {
  back: -15.3,
  front: -6.0,
  z0: 4.4,
  z1: 13.6,
  height: 3.1,
  doorZ: 9.0,
  doorW: 4.6,
  spawn: { x: -9.4, y: 0.45, z: 9.0, yaw: -Math.PI / 2, pitch: -0.06 },
};

export function buildHouse({ scene, mats, addBoxCollider, addItem }) {
  const { back: X0, front: X1, z0: Z0, z1: Z1, height: H } = HOUSE;
  const T = 0.24;
  const cx = (X0 + X1) / 2;
  const cz = (Z0 + Z1) / 2;
  const W = X1 - X0;
  const D = Z1 - Z0;
  const doorHalf = HOUSE.doorW / 2;
  const doorL = HOUSE.doorZ - doorHalf;
  const doorR = HOUSE.doorZ + doorHalf;

  const g = new THREE.Group();

  // Concrete slab, driveway and the apron that meets the asphalt.
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W, D), mats.concrete);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(cx, 0.022, cz);
  floor.receiveShadow = true;
  g.add(floor);
  const drive = new THREE.Mesh(new THREE.PlaneGeometry(1.6, HOUSE.doorW + 1.4), mats.concreteDark);
  drive.rotation.x = -Math.PI / 2;
  drive.position.set(X1 + 0.78, 0.018, HOUSE.doorZ);
  drive.receiveShadow = true;
  g.add(drive);

  // Walls. The street-facing wall is split so the garage bay stays open.
  const wall = (w, h, d, x, y, z) => {
    const m = box(w, h, d, mats.wall, x, y, z);
    g.add(m);
    addBoxCollider(w, h, d, x, y, z);
    return m;
  };
  wall(T, H, D, X0, H / 2, cz);
  wall(W, H, T, cx, H / 2, Z1);

  // South wall, built around the window opening.
  const winX = cx + 2.2, winW = 1.7, winY0 = 1.05, winY1 = 2.25;
  const southL = winX - winW / 2 - X0;
  const southR = X1 - (winX + winW / 2);
  wall(southL, H, T, X0 + southL / 2, H / 2, Z0);
  wall(southR, H, T, X1 - southR / 2, H / 2, Z0);
  wall(winW, winY0, T, winX, winY0 / 2, Z0);
  wall(winW, H - winY1, T, winX, (H + winY1) / 2, Z0);
  addBoxCollider(W, H, T, cx, H / 2, Z0);

  const frontLen = doorL - Z0;
  wall(T, H, frontLen, X1, H / 2, (Z0 + doorL) / 2);
  wall(T, H, frontLen, X1, H / 2, (doorR + Z1) / 2);
  // Lintel over the bay opening.
  const lintelY = (2.45 + H) / 2;
  wall(T, H - 2.45, HOUSE.doorW, X1, lintelY, HOUSE.doorZ);

  // Skirting along the inside of the walls.
  g.add(box(0.05, 0.5, D - 0.1, mats.wallTrim, X0 + 0.16, 0.25, cz));
  g.add(box(W - 0.1, 0.5, 0.05, mats.wallTrim, cx, 0.25, Z1 - 0.16));

  // Roof slab with a lip, and a gutter over the bay.
  g.add(box(W + 0.9, 0.24, D + 0.9, mats.roofTile, cx, H + 0.12, cz));
  for (const s of [-1, 1]) {
    g.add(box(W + 1.0, 0.14, 0.12, mats.wallTrim, cx, H + 0.28, cz + s * (D / 2 + 0.44)));
  }
  g.add(cyl(0.09, 0.09, HOUSE.doorW + 0.9, 8, mats.metalDark, X1 + 0.34, H - 0.02, HOUSE.doorZ).rotateX(Math.PI / 2));

  // Rolled-up bay door: drum, slats and the rails it rides in.
  const drum = cyl(0.3, 0.3, HOUSE.doorW - 0.1, 14, mats.metalDark, X1 + 0.05, 2.62, HOUSE.doorZ);
  drum.rotation.x = Math.PI / 2;
  g.add(drum);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.15;
    g.add(box(0.1, 0.07, HOUSE.doorW - 0.2, mats.metal, X1 + 0.05 + Math.cos(a) * 0.31, 2.62 + Math.sin(a) * 0.31, HOUSE.doorZ));
  }
  for (const s of [-1, 1]) {
    g.add(box(0.1, 2.4, 0.1, mats.metalDark, X1 - 0.12, 1.25, HOUSE.doorZ + s * doorHalf));
  }

  // Glazing and frame in the opening.
  const winZ = Z0;
  const glass = box(winW - 0.12, winY1 - winY0, 0.04, mats.glass, winX, (winY0 + winY1) / 2, winZ);
  glass.castShadow = false;
  g.add(glass);
  g.add(box(winW + 0.1, 0.08, 0.1, mats.wallTrim, winX, winY1 + 0.04, Z0 - 0.05));
  g.add(box(winW + 0.1, 0.08, 0.1, mats.wallTrim, winX, winY0 - 0.04, Z0 - 0.05));
  g.add(box(0.06, winY1 - winY0, 0.09, mats.wallTrim, winX, (winY0 + winY1) / 2, Z0 - 0.05));

  // Hanging bulb: the only light in the bay.
  const shade = cyl(0.02, 0.2, 0.12, 12, mats.metalDark, cx - 0.6, 2.72, cz);
  g.add(shade);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.06, 10, 8), mats.bulbGlow);
  bulb.position.set(cx - 0.6, 2.62, cz);
  g.add(bulb);
  g.add(cyl(0.012, 0.012, 0.35, 5, mats.metalDark, cx - 0.6, 2.92, cz));
  const lamp = new THREE.PointLight(0xffd7a0, 22, 16, 2);
  lamp.position.set(cx - 0.6, 2.5, cz);
  scene.add(lamp);

  // Workbench along the back wall, with a pegboard of tools above it.
  const benchX = X0 + 0.62;
  const benchTop = 0.95;
  g.add(box(1.0, 0.1, 5.6, mats.timber, benchX, benchTop, 8.0));
  g.add(box(1.0, 0.08, 5.6, mats.timber, benchX, 0.32, 8.0));
  for (const zz of [5.4, 10.6]) for (const xx of [-0.42, 0.42]) {
    g.add(box(0.08, 0.9, 0.08, mats.timber, benchX + xx, 0.45, zz));
  }
  addBoxCollider(1.0, benchTop, 5.6, benchX, benchTop / 2, 8.0);
  g.add(box(0.06, 1.1, 4.4, mats.wood, X0 + 0.16, 1.95, 8.0));
  for (let i = 0; i < 7; i++) {
    const zz = 6.2 + i * 0.6;
    g.add(box(0.05, 0.34, 0.07, i % 2 ? mats.metal : mats.metalDark, X0 + 0.2, 2.1, zz));
  }

  // Steel shelf on the north wall.
  const shelfY = 1.58;
  g.add(box(5.9, 0.08, 0.45, mats.metal, -10.95, shelfY, Z1 - 0.34));
  g.add(box(5.9, 0.06, 0.45, mats.metal, -10.95, 2.2, Z1 - 0.34));
  for (const xx of [-13.7, -10.95, -8.2]) {
    g.add(box(0.07, 0.66, 0.07, mats.metalDark, xx, shelfY - 0.33, Z1 - 0.4));
  }
  addBoxCollider(5.9, 0.08, 0.45, -10.95, shelfY, Z1 - 0.34);

  // Oil drum, tyre stack and a toolbox for the room to read as a workshop.
  g.add(cyl(0.32, 0.32, 0.9, 14, mats.rustDark, -13.3, 0.45, 12.5));
  addBoxCollider(0.66, 0.9, 0.66, -13.3, 0.45, 12.5);
  for (let i = 0; i < 3; i++) {
    g.add(cyl(0.42, 0.42, 0.16, 14, mats.rubber, -7.35, 0.09 + i * 0.17, 5.2));
  }
  g.add(box(0.5, 0.24, 0.3, mats.rust, benchX, benchTop + 0.17, 10.3));

  // Porch light over the bay, and a mailbox by the drive.
  const porch = new THREE.PointLight(0xffc98a, 8, 10, 2);
  porch.position.set(X1 + 0.3, 2.3, HOUSE.doorZ);
  scene.add(porch);
  g.add(box(0.16, 0.1, 0.24, mats.bulbGlow, X1 + 0.14, 2.3, HOUSE.doorZ));
  g.add(cyl(0.06, 0.07, 1.1, 8, mats.timber, -5.5, 0.55, 12.4));
  g.add(box(0.26, 0.22, 0.4, mats.rust, -5.5, 1.2, 12.4));

  // Street furniture across the asphalt.
  g.add(cyl(0.09, 0.11, 5.4, 8, mats.metalDark, 5.4, 2.7, 4.0));
  g.add(box(0.9, 0.12, 0.3, mats.metalDark, 5.0, 5.3, 4.0));
  g.add(box(0.5, 0.16, 0.24, mats.glassLight, 4.9, 5.15, 4.0));
  addBoxCollider(0.3, 5.4, 0.3, 5.4, 2.7, 4.0);

  scene.add(g);

  // Every part the car needs, laid out inside the bay.
  const put = (type, x, z, surface = 0) => addItem(type, x, surface + PART_DEFS[type].size[1] + 0.04, z);
  put('wheel', -7.5, 11.7);
  put('wheel', -8.8, 11.5);
  put('wheel', -7.4, 6.4);
  put('wheel', -8.9, 5.5);
  put('engine', -11.7, 12.3);
  put('doorL', -10.2, 12.7);
  put('doorR', -12.5, 12.6);
  put('hood', -9.9, 10.9);
  put('trunk', -9.9, 9.9);
  put('seat', -12.4, 10.6);
  put('radiator', benchX, 6.4, benchTop + 0.05);
  put('battery', benchX, 7.5, benchTop + 0.05);
  put('steering', benchX, 8.7, benchTop + 0.05);
  put('headlightL', -12.2, Z1 - 0.34, shelfY + 0.04);
  put('headlightR', -11.4, Z1 - 0.34, shelfY + 0.04);
  put('fuelCan', -13.7, 5.1);
  put('oilCan', -13.1, 5.0);
  put('coolantCan', -12.5, 5.05);
  put('water', -14.3, 4.95);
  put('food', benchX, 9.9, benchTop + 0.05);
  put('scrap', -9.2, 8.3);
  put('scrap', -9.5, 7.5);
}
