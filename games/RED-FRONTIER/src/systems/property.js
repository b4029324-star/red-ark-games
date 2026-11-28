import * as THREE from 'three';
import { WORLD, terrainHeight } from '../world/terrain.js';
import { makeBuilding, box, mats } from '../world/build.js';
import { pushBuildingWalls, buildInterior } from '../world/town.js';
import { woodTexture, signTexture } from '../world/textures.js';

// Houses sit off the main street inside each town's flattened pad.
// `o` is the offset from the town centre, `rot` the direction the door faces.
// Every door faces back toward the town centre so the front of the house,
// its sign and its boardwalk are the side you see from the street.
export const HOUSE_SPECS = [
  { id: 'rattlers', name: "RATTLER'S ROOST", town: 'drygulch', o: [-36, -26], rot: Math.PI / 2, price: 150, wall: '#8a6a46', occupied: true, owner: 'SILAS RATTLER' },
  { id: 'yellow', name: 'THE YELLOW HOUSE', town: 'drygulch', o: [36, -26], rot: -Math.PI / 2, price: 190, wall: '#b09a64' },
  { id: 'cowman', name: "COWMAN'S COTTAGE", town: 'drygulch', o: [-30, 38], rot: Math.PI, price: 170, wall: '#7a6244' },
  { id: 'highstreet', name: 'HIGH STREET HOME', town: 'drygulch', o: [30, 38], rot: Math.PI, price: 210, wall: '#93744e' },
  { id: 'lineshack', name: 'LINE SHACK', town: 'crowrest', o: [-36, -14], rot: Math.PI / 2, price: 75, wall: '#6e5a42', occupied: true, owner: 'WALT KRUGER' },
  { id: 'railhouse', name: 'RAIL HOUSE', town: 'crowrest', o: [36, 14], rot: -Math.PI / 2, price: 130, wall: '#87704c' },
  { id: 'ridgecabin', name: 'RIDGE CABIN', town: 'crowrest', o: [-36, 14], rot: Math.PI / 2, price: 145, wall: '#7b6246' },
  { id: 'minersrest', name: "MINER'S REST", town: 'copperflat', o: [-34, -12], rot: Math.PI / 2, price: 95, wall: '#7f5f40', occupied: true, owner: 'EZRA COLE' },
  { id: 'assayhouse', name: 'ASSAY HOUSE', town: 'copperflat', o: [34, 12], rot: -Math.PI / 2, price: 125, wall: '#9a7a52' },
  { id: 'mesahome', name: 'MESA HOME', town: 'copperflat', o: [-34, 12], rot: Math.PI / 2, price: 140, wall: '#8c6a48' },
  { id: 'riverhouse', name: 'RIVER HOUSE', town: 'redwater', o: [-34, -12], rot: Math.PI / 2, price: 120, wall: '#7d6a4c' },
  { id: 'ferryman', name: "FERRYMAN'S COTTAGE", town: 'redwater', o: [34, -12], rot: -Math.PI / 2, price: 145, wall: '#8a7250', occupied: true, owner: 'MARTIN VOSS' },
  { id: 'willow', name: 'WILLOW HOUSE', town: 'redwater', o: [-34, 12], rot: Math.PI / 2, price: 165, wall: '#96784e' },
  { id: 'drydock', name: 'DRY DOCK HOUSE', town: 'redwater', o: [34, 12], rot: -Math.PI / 2, price: 185, wall: '#86704a' },
  { id: 'sulfur', name: 'SULFUR SHACK', town: 'brimstone', o: [-33, -10], rot: Math.PI / 2, price: 80, wall: '#6f5b40', occupied: true, owner: 'AGGIE DUNN' },
  { id: 'assayersrow', name: "ASSAYER'S ROW", town: 'brimstone', o: [33, -10], rot: -Math.PI / 2, price: 135, wall: '#8f744a' },
  { id: 'cinder', name: 'CINDER HOUSE', town: 'brimstone', o: [-33, 10], rot: Math.PI / 2, price: 155, wall: '#7c6646' },
  { id: 'homestead', name: 'BRIMSTONE HOMESTEAD', town: 'brimstone', o: [33, 10], rot: -Math.PI / 2, price: 175, wall: '#9a7d52' },
];

const W = 9, D = 10, H = 3.5;

function toWorld(prop, lx, lz) {
  const c = Math.cos(prop.rot), s = Math.sin(prop.rot);
  return { x: prop.x + lx * c + lz * s, z: prop.z - lx * s + lz * c };
}

export class PropertySystem {
  constructor(world) {
    this.world = world;
    this.list = [];
    this.build();
  }

  build() {
    const world = this.world;
    for (const spec of HOUSE_SPECS) {
      const tw = WORLD.towns.find((t) => t.id === spec.town);
      if (!tw) continue;
      const x = tw.x + spec.o[0];
      const z = tw.z + spec.o[1];
      const y = terrainHeight(x, z) - 0.05;
      const g = makeBuilding(world, {
        w: W, d: D, h: H, facade: 1.0, sign: spec.name,
        wallMat: new THREE.MeshStandardMaterial({ map: woodTexture(spec.wall, 9, 2), roughness: 0.94 }),
        porch: false,
      });
      g.position.set(x, y, z);
      g.rotation.y = spec.rot;
      world.scene.add(g);
      pushBuildingWalls(world, g, W, D, H, spec.rot);
      buildInterior(world, g, { w: W, d: D, h: H, interior: 'home', rot: spec.rot, townId: spec.town, sign: spec.name });

      // A framed doorway and a step so the street side reads as the front.
      const M = mats();
      g.add(box(3.3, 0.18, 0.95, M.WOOD_DARK, 0, 0.09, D / 2 + 0.48));
      g.add(box(0.16, 2.95, 0.16, M.WOOD_DARK, -1.65, 1.56, D / 2 + 0.42));
      g.add(box(0.16, 2.95, 0.16, M.WOOD_DARK, 1.65, 1.56, D / 2 + 0.42));
      g.add(box(3.46, 0.2, 0.2, M.WOOD_DARK, 0, 3.08, D / 2 + 0.42));

      const board = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 1.05),
        new THREE.MeshStandardMaterial({
          map: spec.occupied
            ? signTexture('PRIVATE', { bg: '#d8c7a2', fg: '#5a2416', sub: 'NO TRESPASSING' })
            : signTexture('FOR SALE', { bg: '#d8c7a2', fg: '#3a2416', sub: `$${spec.price}` }),
          roughness: 0.9, side: THREE.DoubleSide,
        }));
      board.position.set(0, 3.72, D / 2 + 0.24);
      g.add(board);

      const door = toWorld({ x, z, rot: spec.rot }, 0, D / 2 + 1.5);
      const bed = toWorld({ x, z, rot: spec.rot }, -W / 2 + 0.55 + 0.9, -D / 2 + 2.2);
      const wardrobe = toWorld({ x, z, rot: spec.rot }, W / 2 - 1.35, 0.4);
      const prop = {
        ...spec, x, z, y, rot: spec.rot, w: W, d: D, h: H,
        owned: false, occupied: !!spec.occupied, owner: spec.owner || null,
        group: g, board, doorX: door.x, doorZ: door.z,
        bed, wardrobe, townName: tw.name,
      };
      this.list.push(prop);
      world.buildings.push({
        name: spec.name, interior: 'home', town: spec.town, townName: tw.name,
        x, z, rot: spec.rot, w: W, d: D, doorX: door.x, doorZ: door.z, y, h: H, property: prop,
      });
      world.houses = this.list;
    }
  }

  nearDoor(pos, radius = 3.6) {
    let best = null, bd = radius;
    for (const p of this.list) {
      const d = Math.hypot(pos.x - p.doorX, pos.z - p.doorZ);
      if (d < bd) { bd = d; best = p; }
    }
    return best;
  }

  inside(pos, margin = 0.2) {
    for (const p of this.list) {
      const dx = pos.x - p.x, dz = pos.z - p.z;
      const c = Math.cos(p.rot), s = Math.sin(p.rot);
      const lx = dx * c - dz * s;
      const lz = dx * s + dz * c;
      if (Math.abs(lx) < p.w / 2 - margin && lz > -p.d / 2 + margin && lz < p.d / 2 - margin) return p;
    }
    return null;
  }

  nearBed(pos, prop, radius = 2.2) {
    return prop && Math.hypot(pos.x - prop.bed.x, pos.z - prop.bed.z) < radius;
  }

  nearWardrobe(pos, prop, radius = 2.2) {
    return prop && Math.hypot(pos.x - prop.wardrobe.x, pos.z - prop.wardrobe.z) < radius;
  }

  buy(prop, player, hud) {
    if (!prop || prop.owned) return false;
    if (prop.occupied) {
      hud?.message(`${prop.name} is a private home`, 'house-private', 'danger');
      return false;
    }
    if (player.money < prop.price) {
      hud?.message(`Need $${prop.price} for ${prop.name}`, 'house-poor', 'danger');
      return false;
    }
    player.money -= prop.price;
    prop.owned = true;
    if (prop.board) prop.board.visible = false;
    hud?.message(`Bought ${prop.name} · $${prop.price}`, `house-buy-${prop.id}`, 'good');
    return true;
  }

  sleep(prop, game) {
    if (!prop || !prop.owned) return false;
    const p = game.player;
    p.health = p.maxHealth;
    p.stamina = 100;
    p.deadEye = 100;
    p.hurtTimer = 0;
    game.sky.setHour(6.2);
    game.hud.message(`${prop.name} · slept until dawn`, `sleep-${prop.id}-${Math.floor(game.time)}`, 'good');
    return true;
  }

  localPoint(prop, lx, lz) {
    const dx = lx * Math.cos(prop.rot) + lz * Math.sin(prop.rot);
    const dz = -lx * Math.sin(prop.rot) + lz * Math.cos(prop.rot);
    return { x: prop.x + dx, z: prop.z + dz };
  }

  occupiedHomes() {
    return this.list.filter((p) => p.occupied);
  }

  ownedCount() {
    return this.list.filter((p) => p.owned).length;
  }
}
