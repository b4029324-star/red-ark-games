import * as THREE from 'three';
import { box, cyl } from './util.js';
import { PART_DEFS } from './parts.js';

// Small abandoned houses along the shoulder. Each one has an open doorway on
// the road side, a dark interior, loot on the floor and a couple of zombies
// asleep inside. Returns one record per house for the zombie manager.

const W = 8;
const D = 7;
const H = 3.0;
const T = 0.22;

function houseAt({ scene, mats, addBoxCollider, addItem, x, z, rotY, index }) {
  const g = new THREE.Group();
  g.position.set(x, 0, z);
  g.rotation.y = rotY;
  const c = Math.cos(rotY);
  const s = Math.sin(rotY);
  const local = (lx, lz) => ({ x: x + lx * c + lz * s, z: z - lx * s + lz * c });
  const wall = (w, h, d, lx, ly, lz) => {
    const m = box(w, h, d, mats.wall, lx, ly, lz);
    m.material = index % 2 ? mats.wall : mats.concrete;
    g.add(m);
    const p = local(lx, lz);
    addBoxCollider(w, h, d, p.x, ly, p.z, rotY);
    return m;
  };

  // Slab and a cracked concrete porch.
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(W - 0.3, D - 0.3), mats.concreteDark);
  floor.rotation.x = -Math.PI / 2;
  floor.position.y = 0.022;
  floor.receiveShadow = true;
  g.add(floor);
  g.add(box(W + 1.2, 0.12, 1.6, mats.concrete, 0, 0.06, D / 2 + 0.7));
  const porch = local(0, D / 2 + 0.7);
  addBoxCollider(W + 1.2, 0.2, 1.6, porch.x, 0.1, porch.z, rotY);

  // Walls: back, two sides, front split around the doorway.
  wall(W, H, T, 0, H / 2, -D / 2);
  wall(T, H, D, -W / 2, H / 2, 0);
  wall(T, H, D, W / 2, H / 2, 0);
  const doorX = 1.3;
  const doorW = 1.6;
  const leftLen = doorX - doorW / 2 + W / 2;
  const rightLen = W / 2 - (doorX + doorW / 2);
  wall(leftLen, H, T, -W / 2 + leftLen / 2, H / 2, D / 2);
  wall(rightLen, H, T, W / 2 - rightLen / 2, H / 2, D / 2);
  wall(doorW, H - 2.15, T, doorX, (H + 2.15) / 2, D / 2);
  // Door frame and a door hanging off one hinge.
  g.add(box(0.1, 2.15, 0.1, mats.timber, doorX - doorW / 2, 1.07, D / 2 + 0.02));
  g.add(box(0.1, 2.15, 0.1, mats.timber, doorX + doorW / 2, 1.07, D / 2 + 0.02));
  const door = box(doorW * 0.92, 2.0, 0.06, mats.timber, doorX - doorW / 2 + 0.2, 1.0, D / 2 + 0.45);
  door.rotation.y = 1.15;
  g.add(door);

  // Windows: dark panes in wooden frames, one boarded over.
  const pane = (lx, lz, rot, board) => {
    const f = new THREE.Group();
    f.position.set(lx, 1.65, lz);
    f.rotation.y = rot;
    f.add(box(1.3, 0.1, 0.08, mats.timber, 0, 0.6, 0));
    f.add(box(1.3, 0.1, 0.08, mats.timber, 0, -0.6, 0));
    f.add(box(0.1, 1.3, 0.08, mats.timber, -0.6, 0, 0));
    f.add(box(0.1, 1.3, 0.08, mats.timber, 0.6, 0, 0));
    f.add(box(1.1, 1.1, 0.03, mats.glassDark, 0, 0, 0));
    if (board) {
      for (let i = 0; i < 3; i++) {
        const b = box(1.4, 0.16, 0.05, mats.wood, 0, -0.35 + i * 0.35, 0.05);
        b.rotation.z = (i - 1) * 0.12;
        f.add(b);
      }
    }
    g.add(f);
  };
  pane(-W / 2 + 0.06, -0.6, Math.PI / 2, true);
  pane(W / 2 - 0.06, 0.8, Math.PI / 2, false);
  pane(-2.2, D / 2 + 0.02, 0, false);

  // Roof with a slight overhang, water tank and a lean-to on the back.
  g.add(box(W + 0.8, 0.22, D + 0.8, mats.roofTile, 0, H + 0.11, 0));
  g.add(box(W + 0.9, 0.1, 0.1, mats.wallTrim, 0, H + 0.26, D / 2 + 0.4));
  g.add(cyl(0.42, 0.42, 1.0, 12, mats.metalDark, -2.4, H + 0.72, -1.4));
  g.add(box(W + 0.4, 0.14, 1.4, mats.roofTile, 0, H - 0.5, -D / 2 - 0.55));
  // Porch posts.
  for (const sx of [-1, 1]) {
    const p = local(doorX + sx * 1.5, D / 2 + 1.1);
    g.add(box(0.14, 2.5, 0.14, mats.timber, doorX + sx * 1.5, 1.25, D / 2 + 1.1));
    addBoxCollider(0.2, 2.5, 0.2, p.x, 1.25, p.z, rotY);
  }
  g.add(box(3.6, 0.16, 1.5, mats.roofTile, doorX, 2.5, D / 2 + 0.7));

  // Interior: bed, table, cupboard, rug, bulb.
  g.add(box(1.2, 0.14, 2.0, mats.wood, -W / 2 + 1.0, 0.42, -1.6));
  for (const lx of [-0.45, 0.45]) for (const lz of [-0.8, 0.8]) {
    g.add(box(0.1, 0.4, 0.1, mats.timber, -W / 2 + 1.0 + lx, 0.2, -1.6 + lz));
  }
  g.add(box(1.5, 0.08, 0.9, mats.wood, 0.4, 0.76, -0.9));
  for (const lx of [-0.6, 0.6]) for (const lz of [-0.35, 0.35]) {
    g.add(box(0.08, 0.76, 0.08, mats.timber, 0.4 + lx, 0.38, -0.9 + lz));
  }
  g.add(box(1.1, 1.7, 0.5, mats.timber, W / 2 - 0.8, 0.85, -2.2));
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), mats.seat);
  rug.rotation.x = -Math.PI / 2;
  rug.position.set(0.2, 0.03, 0.6);
  rug.receiveShadow = true;
  g.add(rug);
  g.add(cyl(0.02, 0.02, 0.7, 6, mats.metalDark, 0.4, H - 0.35, -0.9));
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), mats.bulbGlow);
  bulb.position.set(0.4, H - 0.72, -0.9);
  g.add(bulb);
  const glow = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.6), mats.highlight);
  glow.rotation.x = -Math.PI / 2;
  glow.position.set(0.4, 0.04, -0.6);
  g.add(glow);

  // Colliders for the furniture so you cannot walk through it.
  const bed = local(-W / 2 + 1.0, -1.6);
  addBoxCollider(1.3, 0.9, 2.1, bed.x, 0.45, bed.z, rotY);
  const table = local(0.4, -0.9);
  addBoxCollider(1.5, 1.0, 0.9, table.x, 0.5, table.z, rotY);
  const cup = local(W / 2 - 0.8, -2.2);
  addBoxCollider(1.1, 1.7, 0.6, cup.x, 0.85, cup.z, rotY);

  scene.add(g);

  // Loot: scrap is the currency for upgrades, plus supplies and odd parts.
  const loot = [
    ['scrap', -2.6, 0.9], ['scrap', 2.4, 2.0], ['scrap', 0.2, 2.4],
    [index % 2 ? 'water' : 'food', 0.9, -1.5],
    [index % 3 === 0 ? 'fuelCan' : index % 3 === 1 ? 'oilCan' : 'coolantCan', -1.6, 2.2],
  ];
  if (index % 2 === 0) loot.push(['wheel', 2.9, -0.4]);
  if (index % 3 === 1) loot.push(['battery', -2.9, -2.4]);
  if (index % 4 === 2) loot.push(['headlightL', 1.9, -2.4]);
  for (const [type, lx, lz] of loot) {
    const def = PART_DEFS[type];
    const p = local(lx, lz);
    const y = def.shape === 'cyl' ? def.size[1] + 0.03 : def.size[1] + 0.03;
    addItem(type, p.x, y, p.z);
  }

  return {
    index,
    x,
    z,
    rotY,
    door: local(doorX, D / 2 + 1.2),
    inside: local(0.4, -0.4),
    spawns: [
      { x: local(-2.2, -0.4).x, z: local(-2.2, -0.4).z, yaw: rotY + Math.PI },
      { x: local(2.0, -2.0).x, z: local(2.0, -2.0).z, yaw: rotY + Math.PI },
    ],
    outside: { x: local(2.2, D / 2 + 2.4).x, z: local(2.2, D / 2 + 2.4).z },
    z0: Math.min(z - 6, z + 6),
    z1: Math.max(z - 6, z + 6),
  };
}

// The road runs along -Z; houses sit on alternating shoulders with the door
// facing the asphalt. Kept clear of the garages, stations and wrecks.
const SITES = [
  [-21, -120, 1], [-22, -350, -1], [21, -520, 1], [-20, -700, -1],
  [22, -880, 1], [-21, -1050, -1], [20, -1230, 1], [-22, -1420, -1],
  [21, -1620, 1], [-20, -1900, -1], [22, -2200, 1],
];

export function buildRoadHouses(opts) {
  const houses = [];
  SITES.forEach(([x, z, side], i) => {
    // A house on the left of the road (negative x) faces +X, on the right -X.
    const rotY = side > 0 ? -Math.PI / 2 : Math.PI / 2;
    houses.push(houseAt({ ...opts, x, z, rotY, index: i }));
  });
  return houses;
}

