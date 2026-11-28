// Island generation, terrain queries, harvest nodes and placed structures.
import { fbm, hash2, clamp, dist2 } from '../core/utils.js';
import { NODES } from '../data/items.js';

export const TILE = 48;
export const WORLD_TILES = 160;
export const WORLD_SIZE = TILE * WORLD_TILES;

export const T = { DEEP: 0, SHALLOW: 1, SAND: 2, GRASS: 3, FOREST: 4, ROCK: 5, SNOW: 6 };

export const TERRAIN_COLORS = {
  [T.DEEP]: ['#123c52', '#0f3347'],
  [T.SHALLOW]: ['#2f7f96', '#3590a8'],
  [T.SAND]: ['#d9c48f', '#cdb87f'],
  [T.GRASS]: ['#6f9a4e', '#638d45'],
  [T.FOREST]: ['#3c6b3c', '#356135'],
  [T.ROCK]: ['#77756c', '#6c6a62'],
  [T.SNOW]: ['#dfe7e6', '#d2dcdb'],
};

const BIOME_NAME = {
  [T.DEEP]: 'water', [T.SHALLOW]: 'water', [T.SAND]: 'beach',
  [T.GRASS]: 'grass', [T.FOREST]: 'forest', [T.ROCK]: 'mountain', [T.SNOW]: 'mountain',
};

export function biomeOf(tile) {
  return BIOME_NAME[tile] ?? 'grass';
}

export function createWorld(seed = 1337) {
  const tiles = new Uint8Array(WORLD_TILES * WORLD_TILES);
  const cx = (WORLD_TILES - 1) / 2;

  for (let ty = 0; ty < WORLD_TILES; ty++) {
    for (let tx = 0; tx < WORLD_TILES; tx++) {
      const nx = (tx - cx) / cx;
      const ny = (ty - cx) / cx;
      const d = Math.min(1.15, Math.hypot(nx, ny));
      const base = Math.pow(1 - d, 1.55);
      const n = fbm(tx * 0.028, ty * 0.028, seed, 4);
      const ridge = fbm(tx * 0.011, ty * 0.011, seed + 91, 3);
      let h = base * 1.35 + (n - 0.5) * 0.5 + (ridge - 0.5) * 0.3 - 0.06;

      let t;
      if (h < 0.15) t = T.DEEP;
      else if (h < 0.22) t = T.SHALLOW;
      else if (h < 0.285) t = T.SAND;
      else if (h < 0.44) t = T.GRASS;
      else if (h < 0.66) t = T.FOREST;
      else if (h < 0.88) t = T.ROCK;
      else t = T.SNOW;

      // moisture breaks up grass/forest so the island is not banded.
      if (t === T.GRASS && fbm(tx * 0.05, ty * 0.05, seed + 7, 3) > 0.56) t = T.FOREST;
      if (t === T.FOREST && fbm(tx * 0.05, ty * 0.05, seed + 7, 3) < 0.36) t = T.GRASS;

      tiles[ty * WORLD_TILES + tx] = t;
    }
  }

  const world = {
    seed, tiles, nodes: [], nodeGrid: new Map(), structures: [], structGrid: new Map(),
    nextNodeId: 1, nextStructId: 1, tile: TILE, size: WORLD_SIZE, tilesN: WORLD_TILES,
  };

  scatterNodes(world);
  return world;
}

function nodeDensity(t, roll) {
  switch (t) {
    case T.FOREST:
      if (roll < 0.070) return 'tree';
      if (roll < 0.088) return 'fiber';
      if (roll < 0.096) return 'bush';
      if (roll < 0.100) return 'rock';
      return null;
    case T.GRASS:
      if (roll < 0.014) return 'tree';
      if (roll < 0.026) return 'fiber';
      if (roll < 0.032) return 'bush';
      if (roll < 0.036) return 'rock';
      return null;
    case T.SAND:
      if (roll < 0.004) return 'bush';
      if (roll < 0.008) return 'rock';
      return null;
    case T.ROCK:
      if (roll < 0.050) return 'rock';
      if (roll < 0.054) return 'fiber';
      return null;
    case T.SNOW:
      if (roll < 0.012) return 'rock';
      return null;
    default:
      return null;
  }
}

function scatterNodes(world) {
  for (let ty = 0; ty < WORLD_TILES; ty++) {
    for (let tx = 0; tx < WORLD_TILES; tx++) {
      const t = world.tiles[ty * WORLD_TILES + tx];
      const roll = hash2(tx, ty, world.seed + 555);
      const kind = nodeDensity(t, roll);
      if (!kind) continue;
      const def = NODES[kind];
      const jx = (hash2(tx, ty, 11) - 0.5) * TILE * 0.55;
      const jy = (hash2(tx, ty, 12) - 0.5) * TILE * 0.55;
      const node = {
        id: world.nextNodeId++,
        kind, tx, ty,
        x: tx * TILE + TILE / 2 + jx,
        y: ty * TILE + TILE / 2 + jy,
        radius: def.radius,
        hp: def.hp, maxHp: def.hp,
        active: true, respawnAt: 0,
        seed: hash2(tx, ty, 77),
      };
      world.nodes.push(node);
      const key = tx + ',' + ty;
      if (!world.nodeGrid.has(key)) world.nodeGrid.set(key, []);
      world.nodeGrid.get(key).push(node);
    }
  }
}

export function tileAt(world, x, y) {
  const tx = Math.floor(x / TILE), ty = Math.floor(y / TILE);
  if (tx < 0 || ty < 0 || tx >= WORLD_TILES || ty >= WORLD_TILES) return T.DEEP;
  return world.tiles[ty * WORLD_TILES + tx];
}

export function biomeAt(world, x, y) {
  return biomeOf(tileAt(world, x, y));
}

export function isWaterTile(t) {
  return t === T.DEEP || t === T.SHALLOW;
}

export function nodesNear(world, x, y, radius) {
  const out = [];
  const key = (a, b) => a + ',' + b;
  const r = Math.ceil(radius / TILE) + 1;
  const ctx = Math.floor(x / TILE), cty = Math.floor(y / TILE);
  const r2 = radius * radius;
  for (let ty = cty - r; ty <= cty + r; ty++) {
    for (let tx = ctx - r; tx <= ctx + r; tx++) {
      const arr = world.nodeGrid.get(key(tx, ty));
      if (!arr) continue;
      for (const n of arr) {
        if (!n.active) continue;
        if (dist2(x, y, n.x, n.y) <= (r2 + n.radius * n.radius)) out.push(n);
      }
    }
  }
  return out;
}

export function structureAtPoint(world, x, y, pad = 0) {
  for (const s of world.structures) {
    if (Math.abs(s.x - x) < TILE / 2 + pad && Math.abs(s.y - y) < TILE / 2 + pad) return s;
  }
  return null;
}

export function structuresNear(world, x, y, radius) {
  const out = [];
  for (const s of world.structures) {
    if (dist2(x, y, s.x, s.y) <= (radius + TILE * 0.5) ** 2) out.push(s);
  }
  return out;
}

// Player/creature movement collision: deep water, trees, rocks and solid structures.
export function isBlocked(world, x, y, radius = 12) {
  const t = tileAt(world, x, y);
  if (t === T.DEEP) return true;
  if (t === T.SNOW) return true; // sheer frozen peaks are not traversable here

  const probes = [
    [x, y], [x - radius, y], [x + radius, y], [x, y - radius], [x, y + radius],
  ];
  for (const [px, py] of probes) if (tileAt(world, px, py) === T.DEEP) return true;

  for (const n of nodesNear(world, x, y, radius + 30)) {
    if (!NODES[n.kind].blocked) continue;
    const r = n.radius * 0.75 + radius;
    if (dist2(x, y, n.x, n.y) < r * r) return true;
  }
  for (const s of world.structures) {
    if (!s.blocks) continue;
    const r = (s.blocksRadius ?? 20) + radius;
    if (dist2(x, y, s.x, s.y) < r * r) return true;
  }
  return false;
}

export function addStructure(world, type, x, y, extra = {}) {
  const s = {
    id: world.nextStructId++,
    type, x, y,
    tx: Math.floor(x / TILE), ty: Math.floor(y / TILE),
    ...extra,
  };
  world.structures.push(s);
  world.structGrid.set(s.tx + ',' + s.ty, s);
  return s;
}

export function removeStructure(world, s) {
  const i = world.structures.indexOf(s);
  if (i >= 0) world.structures.splice(i, 1);
  const key = s.tx + ',' + s.ty;
  if (world.structGrid.get(key) === s) world.structGrid.delete(key);
}

export function findSpawn(world) {
  const cx = WORLD_SIZE / 2;
  // Walk south from the island centre until we hit open beach with water nearby.
  for (let r = 20 * TILE; r < WORLD_SIZE * 0.75; r += TILE * 0.5) {
    for (const ang of [Math.PI / 2, Math.PI / 2 + 0.3, Math.PI / 2 - 0.3, 0, Math.PI]) {
      const x = cx + Math.cos(ang) * r;
      const y = cx + Math.sin(ang) * r;
      const t = tileAt(world, x, y);
      if (t !== T.SAND) continue;
      let waterNear = false;
      for (let a = 0; a < 8; a++) {
        const wx = x + Math.cos(a) * TILE * 2.2;
        const wy = y + Math.sin(a) * TILE * 2.2;
        if (isWaterTile(tileAt(world, wx, wy))) { waterNear = true; break; }
      }
      if (waterNear && !isBlocked(world, x, y, 16)) return { x, y };
    }
  }
  return { x: cx, y: cx };
}

export function findOpenSpot(world, x, y, radius = 18, tries = 24) {
  for (let i = 0; i < tries; i++) {
    const a = Math.random() * Math.PI * 2;
    const r = i === 0 ? 0 : Math.random() * 140;
    const nx = clamp(x + Math.cos(a) * r, TILE, WORLD_SIZE - TILE);
    const ny = clamp(y + Math.sin(a) * r, TILE, WORLD_SIZE - TILE);
    if (!isBlocked(world, nx, ny, radius) && !isWaterTile(tileAt(world, nx, ny))) return { x: nx, y: ny };
  }
  return { x, y };
}

// Reset harvesting state, used when loading a save.
export function applyNodeSave(world, list) {
  const byId = new Map(list.map((n) => [n.id, n]));
  for (const node of world.nodes) {
    const s = byId.get(node.id);
    if (!s) continue;
    node.hp = s.hp;
    node.active = s.active;
    node.respawnAt = s.respawnAt ?? 0;
  }
}
