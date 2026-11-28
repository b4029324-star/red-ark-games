import * as THREE from 'three';
import { box, cyl, group, TAU } from './util.js';

function wheel(mats) {
  const g = new THREE.Group();
  const tire = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.3, 20), mats.rubber);
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true; tire.receiveShadow = true;
  g.add(tire);
  // Tread blocks give the wheel a readable silhouette while spinning.
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * TAU;
    const t = box(0.31, 0.07, 0.12, mats.rubber, 0, Math.cos(a) * 0.385, Math.sin(a) * 0.385);
    t.rotation.x = -a;
    g.add(t);
  }
  const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.315, 16), mats.metalDark);
  rim.rotation.z = Math.PI / 2; rim.castShadow = true;
  g.add(rim);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * TAU;
    const spoke = box(0.33, 0.05, 0.2, mats.metal, 0, Math.cos(a) * 0.11, Math.sin(a) * 0.11);
    spoke.rotation.x = -a;
    g.add(spoke);
  }
  const hub = cyl(0.09, 0.09, 0.34, 10, mats.chrome, 0, 0, 0);
  hub.rotation.z = Math.PI / 2;
  g.add(hub);
  return g;
}

function door(mats, side) {
  const g = new THREE.Group();
  const s = side === 'L' ? -1 : 1;
  const panel = box(0.07, 0.66, 1.06, mats.paint, 0, 0, 0);
  g.add(panel);
  // Window frame sits above the panel with a see-through glass pane.
  g.add(box(0.07, 0.06, 1.06, mats.paint, 0, 0.34, 0));
  g.add(box(0.07, 0.5, 0.06, mats.paint, 0, 0.1, -0.5));
  g.add(box(0.07, 0.5, 0.06, mats.paint, 0, 0.1, 0.5));
  const glass = box(0.02, 0.44, 0.9, mats.glass, 0, 0.1, 0);
  g.add(glass);
  const handle = box(0.06, 0.05, 0.16, mats.chrome, -s * 0.05, -0.08, 0.16);
  g.add(handle);
  g.add(box(0.09, 0.05, 0.9, mats.rustDark, 0, -0.31, 0));
  return g;
}

function hood(mats) {
  const g = new THREE.Group();
  const p = box(1.72, 0.07, 1.3, mats.paint, 0, 0, 0);
  p.rotation.x = 0.02;
  g.add(p);
  g.add(box(0.5, 0.05, 1.1, mats.rustDark, 0, 0.05, 0.02));
  g.add(box(1.6, 0.03, 0.06, mats.rustDark, 0, 0.05, -0.62));
  g.add(box(1.6, 0.03, 0.06, mats.rustDark, 0, 0.05, 0.62));
  for (let i = 0; i < 4; i++) {
    g.add(box(0.06, 0.03, 0.5, mats.rustDark, -0.42 + i * 0.28, 0.06, 0.28));
  }
  return g;
}

function trunk(mats) {
  const g = new THREE.Group();
  g.add(box(1.66, 0.07, 0.92, mats.paint, 0, 0, 0));
  g.add(box(1.5, 0.03, 0.06, mats.rustDark, 0, 0.05, -0.4));
  g.add(box(0.34, 0.04, 0.1, mats.chrome, 0, 0.05, 0.42));
  return g;
}

function engine(mats) {
  const g = new THREE.Group();
  const block = box(0.72, 0.46, 0.7, mats.metalDark, 0, 0, 0);
  g.add(block);
  g.add(box(0.5, 0.16, 0.6, mats.metal, 0, 0.3, 0));
  for (let i = 0; i < 4; i++) g.add(cyl(0.045, 0.045, 0.14, 8, mats.chrome, -0.18 + i * 0.12, 0.42, 0));
  const filter = cyl(0.16, 0.16, 0.1, 12, mats.chrome, 0.05, 0.44, 0.16);
  g.add(filter);
  for (let i = 0; i < 3; i++) {
    const pipe = cyl(0.035, 0.035, 0.55, 8, mats.metal, -0.3, 0.1, -0.3 + i * 0.12);
    pipe.rotation.z = Math.PI / 2;
    g.add(pipe);
  }
  const pulley = cyl(0.09, 0.09, 0.06, 10, mats.metal, 0, 0.02, -0.38);
  pulley.rotation.x = Math.PI / 2;
  g.add(pulley);
  g.add(box(0.2, 0.12, 0.2, mats.metalDark, 0.3, 0.2, 0.22));
  return g;
}

function radiator(mats) {
  const g = new THREE.Group();
  g.add(box(0.95, 0.48, 0.06, mats.metalDark, 0, 0, 0));
  for (let i = 0; i < 11; i++) g.add(box(0.8, 0.02, 0.09, mats.metal, 0, -0.2 + i * 0.04, 0));
  g.add(cyl(0.04, 0.04, 0.22, 8, mats.metal, 0.34, 0.28, 0));
  const cap = cyl(0.06, 0.06, 0.06, 8, mats.chrome, 0.34, 0.4, 0);
  g.add(cap);
  g.add(box(0.9, 0.04, 0.06, mats.chrome, 0, 0.25, 0.02));
  return g;
}

function battery(mats) {
  const g = new THREE.Group();
  g.add(box(0.32, 0.22, 0.2, new THREE.MeshStandardMaterial({ color: 0x2b2f36, roughness: 0.7 }), 0, 0, 0));
  g.add(box(0.28, 0.02, 0.16, mats.rustDark, 0, 0.12, 0));
  g.add(cyl(0.025, 0.025, 0.06, 8, mats.chrome, -0.09, 0.16, 0.04));
  g.add(cyl(0.025, 0.025, 0.06, 8, mats.redLight, 0.09, 0.16, 0.04));
  g.add(box(0.12, 0.06, 0.01, mats.chrome, 0, 0.01, 0.101));
  return g;
}

function seat(mats) {
  const g = new THREE.Group();
  g.add(box(0.56, 0.14, 0.52, mats.seat, 0, 0, 0));
  const back = box(0.56, 0.62, 0.12, mats.seat, 0, 0.36, 0.22);
  back.rotation.x = -0.14;
  g.add(back);
  g.add(box(0.5, 0.08, 0.1, mats.seat, 0, 0.62, 0.25));
  g.add(box(0.3, 0.1, 0.3, mats.metalDark, 0, -0.14, 0));
  return g;
}

function steering(mats) {
  const g = new THREE.Group();
  const rim = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.024, 8, 20), mats.rubber);
  rim.castShadow = true;
  g.add(rim);
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + Math.PI / 2;
    const spoke = box(0.03, 0.03, 0.17, mats.metal, Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0);
    spoke.rotation.z = a - Math.PI / 2;
    g.add(spoke);
  }
  const col = cyl(0.04, 0.04, 0.3, 8, mats.metalDark, 0, 0, 0.2);
  col.rotation.x = Math.PI / 2;
  g.add(col);
  g.add(cyl(0.06, 0.06, 0.05, 10, mats.chrome, 0, 0, 0.02));
  return g;
}

function headlight(mats) {
  const g = new THREE.Group();
  const housing = cyl(0.12, 0.13, 0.1, 14, mats.metalDark, 0, 0, 0);
  housing.rotation.x = Math.PI / 2;
  g.add(housing);
  const lens = cyl(0.1, 0.1, 0.03, 14, mats.glassLight, 0, 0, -0.06);
  lens.rotation.x = Math.PI / 2;
  g.add(lens);
  g.add(box(0.24, 0.05, 0.04, mats.metal, 0, -0.13, 0.02));
  return g;
}

function can(mats, mat, label) {
  const g = new THREE.Group();
  const body = cyl(0.14, 0.14, 0.34, 14, mat, 0, 0, 0);
  g.add(body);
  g.add(cyl(0.145, 0.145, 0.03, 14, mats.metal, 0, 0.17, 0));
  g.add(cyl(0.145, 0.145, 0.03, 14, mats.metal, 0, -0.17, 0));
  g.add(cyl(0.04, 0.04, 0.07, 8, mats.metal, 0.06, 0.2, 0));
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.014, 6, 12, Math.PI), mats.metal);
  handle.position.set(0, 0.19, 0);
  handle.rotation.y = Math.PI / 2;
  g.add(handle);
  g.userData.canLabel = label;
  return g;
}

function bottle(mats) {
  const g = new THREE.Group();
  g.add(cyl(0.055, 0.06, 0.24, 12, mats.waterBottle, 0, 0, 0));
  g.add(cyl(0.025, 0.025, 0.05, 8, mats.metal, 0, 0.14, 0));
  g.add(cyl(0.058, 0.058, 0.06, 12, mats.chrome, 0, -0.06, 0));
  return g;
}

function foodPack(mats) {
  const g = new THREE.Group();
  g.add(box(0.14, 0.05, 0.2, mats.food, 0, 0, 0));
  g.add(box(0.1, 0.02, 0.14, mats.wood, 0, 0.03, 0));
  return g;
}

function scrap(mats) {
  const g = new THREE.Group();
  g.add(box(0.3, 0.05, 0.2, mats.metal, 0, 0, 0));
  const p = box(0.12, 0.14, 0.06, mats.rustDark, 0.05, 0.08, 0.03);
  p.rotation.z = 0.5;
  g.add(p);
  const q = box(0.08, 0.18, 0.05, mats.metalDark, -0.1, 0.06, -0.04);
  q.rotation.x = 0.7;
  g.add(q);
  return g;
}

// type -> definition. `mount` is the car mount key this part belongs to ("wheel" for all four).
export const PART_DEFS = {
  wheel: { label: 'Wheel', mass: 17, shape: 'cyl', size: [0.4, 0.15], mount: 'wheel', build: wheel, slot: 'wheel' },
  doorL: { label: 'Left Door', mass: 20, shape: 'box', size: [0.06, 0.36, 0.55], mount: 'doorL', build: (m) => door(m, 'L'), slot: 'doorL' },
  doorR: { label: 'Right Door', mass: 20, shape: 'box', size: [0.06, 0.36, 0.55], mount: 'doorR', build: (m) => door(m, 'R'), slot: 'doorR' },
  hood: { label: 'Hood', mass: 16, shape: 'box', size: [0.88, 0.06, 0.66], mount: 'hood', build: hood, slot: 'hood' },
  trunk: { label: 'Trunk Lid', mass: 14, shape: 'box', size: [0.85, 0.06, 0.48], mount: 'trunk', build: trunk, slot: 'trunk' },
  engine: { label: 'Engine', mass: 88, shape: 'box', size: [0.38, 0.3, 0.36], mount: 'engine', build: engine, slot: 'engine' },
  radiator: { label: 'Radiator', mass: 12, shape: 'box', size: [0.48, 0.25, 0.06], mount: 'radiator', build: radiator, slot: 'radiator' },
  battery: { label: 'Battery', mass: 15, shape: 'box', size: [0.17, 0.13, 0.11], mount: 'battery', build: battery, slot: 'battery' },
  seat: { label: 'Seat', mass: 12, shape: 'box', size: [0.29, 0.34, 0.3], mount: 'seat', build: seat, slot: 'seat' },
  steering: { label: 'Steering Wheel', mass: 6, shape: 'box', size: [0.21, 0.21, 0.12], mount: 'steering', build: steering, slot: 'steering' },
  headlightL: { label: 'Headlight', mass: 4, shape: 'box', size: [0.13, 0.13, 0.08], mount: 'headlightL', build: headlight, slot: 'headlightL' },
  headlightR: { label: 'Headlight', mass: 4, shape: 'box', size: [0.13, 0.13, 0.08], mount: 'headlightR', build: headlight, slot: 'headlightR' },
  fuelCan: { label: 'Fuel Can', mass: 18, shape: 'cyl', size: [0.15, 0.19], mount: null, build: (m) => can(m, m.fuelCan, 'fuel'), slot: null },
  oilCan: { label: 'Oil Can', mass: 12, shape: 'cyl', size: [0.15, 0.19], mount: null, build: (m) => can(m, m.oilCan, 'oil'), slot: null },
  coolantCan: { label: 'Coolant Can', mass: 14, shape: 'cyl', size: [0.15, 0.19], mount: null, build: (m) => can(m, m.coolantCan, 'coolant'), slot: null },
  water: { label: 'Water Bottle', mass: 1.4, shape: 'cyl', size: [0.07, 0.14], mount: null, build: bottle, slot: null },
  food: { label: 'Food Pack', mass: 0.5, shape: 'box', size: [0.08, 0.04, 0.11], mount: null, build: foodPack, slot: null },
  scrap: { label: 'Scrap Metal', mass: 8, shape: 'box', size: [0.16, 0.1, 0.12], mount: null, build: scrap, slot: null },
};

export function createPartMesh(type, mats) {
  const def = PART_DEFS[type];
  const g = def.build(mats);
  g.userData.partType = type;
  g.traverse((o) => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
  return g;
}

export function makeGhost(type, mats) {
  const g = createPartMesh(type, mats);
  g.traverse((o) => {
    if (o.isMesh) {
      o.material = mats.ghost;
      o.castShadow = false;
      o.receiveShadow = false;
    }
  });
  return g;
}
