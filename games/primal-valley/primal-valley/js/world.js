'use strict';
/* World: terrain generation, props, buildings, tribe camps, collision. */
G.T = { GRASS: 0, FOREST: 1, WATER: 2, ROCK: 3, SAND: 4, DIRT: 5 };
G.TILE = 64;
G.MAP_W = 100;
G.MAP_H = 78;

G.world = {
  tiles: null, props: [], grid: new Map(), buildings: [], camps: [],
  propGridSize: 192,
  campX: 0, campY: 0, villageRadius: 430,
  seed: 1337
};

G.tileAt = function (px, py) {
  const tx = Math.floor(px / G.TILE), ty = Math.floor(py / G.TILE);
  if (tx < 0 || ty < 0 || tx >= G.MAP_W || ty >= G.MAP_H) return G.T.ROCK;
  return G.world.tiles[ty * G.MAP_W + tx];
};
G.terrainSolid = function (px, py) {
  const t = G.tileAt(px, py);
  return t === G.T.WATER || t === G.T.ROCK;
};
G.isWater = function (px, py) { return G.tileAt(px, py) === G.T.WATER; };

/* ---------- prop spatial grid ---------- */
function cellKey(cx, cy) { return cy * 1000 + cx; }
G.gridInsert = function (p) {
  const g = G.world.propGridSize;
  const cx = Math.floor(p.x / g), cy = Math.floor(p.y / g);
  const k = cellKey(cx, cy);
  let arr = G.world.grid.get(k);
  if (!arr) { arr = []; G.world.grid.set(k, arr); }
  arr.push(p);
};
G.propsNear = function (x, y, r, cb) {
  const g = G.world.propGridSize;
  const x0 = Math.floor((x - r) / g), x1 = Math.floor((x + r) / g);
  const y0 = Math.floor((y - r) / g), y1 = Math.floor((y + r) / g);
  for (let cy = y0; cy <= y1; cy++) {
    for (let cx = x0; cx <= x1; cx++) {
      const arr = G.world.grid.get(cellKey(cx, cy));
      if (!arr) continue;
      for (let i = 0; i < arr.length; i++) {
        const p = arr[i];
        if (cb(p)) return true;
      }
    }
  }
  return false;
};

/* ---------- generation ---------- */
G.generateWorld = function (seed) {
  const W = G.MAP_W, H = G.MAP_H, T = G.T;
  const w = G.world;
  w.seed = seed || w.seed;
  w.tiles = new Uint8Array(W * H);
  w.campX = Math.floor(W / 2) * G.TILE + G.TILE / 2;
  w.campY = Math.floor(H / 2) * G.TILE + G.TILE / 2;
  const cx = W / 2, cy = H / 2;

  for (let ty = 0; ty < H; ty++) {
    for (let tx = 0; tx < W; tx++) {
      const e = G.fbm(tx * 0.035, ty * 0.035, 4, w.seed);
      const m = G.fbm(tx * 0.062 + 37, ty * 0.062 + 91, 3, w.seed + 5);
      const dx = tx - cx, dy = ty - cy;
      const d = Math.hypot(dx, dy);
      let t;
      if (e < 0.325) t = T.WATER;
      else if (e < 0.372) t = T.SAND;
      else if (e > 0.715) t = T.ROCK;
      else t = m > 0.575 ? T.FOREST : T.GRASS;
      if (d < 7) t = d < 3.4 ? T.DIRT : T.GRASS;
      w.tiles[ty * W + tx] = t;
    }
  }
  // guarantee a dry ring road around camp
  for (let ty = 0; ty < H; ty++) {
    for (let tx = 0; tx < W; tx++) {
      const d = Math.hypot(tx - cx, ty - cy);
      if (d > 6.5 && d < 8.5) {
        const i = ty * W + tx;
        if (w.tiles[i] === T.WATER) w.tiles[i] = T.SAND;
        if (w.tiles[i] === T.ROCK) w.tiles[i] = T.GRASS;
      }
    }
  }

  // props
  w.props.length = 0; w.grid.clear();
  for (let ty = 1; ty < H - 1; ty++) {
    for (let tx = 1; tx < W - 1; tx++) {
      const t = w.tiles[ty * W + tx];
      const px = tx * G.TILE + G.rand(6, G.TILE - 6);
      const py = ty * G.TILE + G.rand(6, G.TILE - 6);
      if (G.dist(px, py, w.campX, w.campY) < G.world.villageRadius) continue;
      if (t === T.WATER || t === T.DIRT) continue;
      let r = Math.random(), type = null;
      if (t === T.FOREST) { if (r < 0.48) type = 'tree'; else if (r < 0.55) type = 'bush'; else if (r < 0.565) type = 'rock'; }
      else if (t === T.GRASS) { if (r < 0.055) type = 'tree'; else if (r < 0.115) type = 'bush'; else if (r < 0.135) type = 'rock'; }
      else if (t === T.ROCK) { if (r < 0.4) type = 'rock'; }
      else if (t === T.SAND) { if (r < 0.035) type = 'rock'; }
      if (type) G.addProp(type, px, py, true);
    }
  }
  // decorative boulders / logs sprinkled in the clearing
  for (let i = 0; i < 14; i++) {
    const a = G.rand(0, G.TAU), d = G.rand(180, 420);
    G.addProp(Math.random() < 0.5 ? 'rock' : 'bush', w.campX + Math.cos(a) * d, w.campY + Math.sin(a) * d, true);
  }

  // starter resources close to camp so the first gathering trips stay near safety
  const starter = [['tree', 10], ['bush', 6], ['rock', 5]];
  for (const [kind, n] of starter) {
    for (let i = 0; i < n; i++) {
      for (let tries = 0; tries < 24; tries++) {
        const a = G.rand(0, G.TAU), d = G.rand(250, 425);
        const px = w.campX + Math.cos(a) * d, py = w.campY + Math.sin(a) * d;
        const tx = Math.floor(px / G.TILE), ty = Math.floor(py / G.TILE);
        if (tx < 1 || ty < 1 || tx >= W - 1 || ty >= H - 1) continue;
        const t = w.tiles[ty * W + tx];
        if (t === T.WATER || t === T.ROCK || t === T.DIRT) continue;
        if (G.blocked(px, py, 30)) continue;
        G.addProp(kind, px, py, true);
        break;
      }
    }
  }

  // tribe camps
  w.camps.length = 0;
  const names = ['Ashfang Clan', 'Bone Hollow', 'Red Water Kin'];
  const cols = ['#b4483c', '#8a6ad0', '#d08a33'];
  for (let i = 0; i < 3; i++) {
    let ang = (i / 3) * G.TAU + G.rand(-0.4, 0.4);
    let px = 0, py = 0, ok = false;
    for (let tries = 0; tries < 60 && !ok; tries++) {
      const d = G.rand(1500, 2050);
      px = w.campX + Math.cos(ang) * d;
      py = w.campY + Math.sin(ang) * d;
      const tx = Math.floor(px / G.TILE), ty = Math.floor(py / G.TILE);
      if (tx > 4 && ty > 4 && tx < G.MAP_W - 4 && ty < G.MAP_H - 4) {
        let dry = true;
        for (let oy = -2; oy <= 2 && dry; oy++) for (let ox = -2; ox <= 2 && dry; ox++) {
          const tt = w.tiles[(ty + oy) * G.MAP_W + (tx + ox)];
          if (tt === T.WATER || tt === T.ROCK) dry = false;
        }
        if (dry) ok = true;
      }
      ang += 0.7;
    }
    const tx = Math.floor(px / G.TILE), ty = Math.floor(py / G.TILE);
    // clear a patch for the camp
    for (let oy = -2; oy <= 2; oy++) for (let ox = -2; ox <= 2; ox++) {
      const i = (ty + oy) * G.MAP_W + (tx + ox);
      if (i >= 0 && i < w.tiles.length) w.tiles[i] = T.DIRT;
    }
    w.camps.push({ x: px, y: py, name: names[i], color: cols[i], warriors: [], raidTimer: G.rand(30, 80), heat: 0 });
  }

  // clear props around tribe camps too
  w.props = w.props.filter(p => {
    for (const c of w.camps) if (G.dist2(p.x, p.y, c.x, c.y) < 210 * 210) return false;
    return true;
  });
  w.grid.clear();
  w.props.forEach(G.gridInsert);

  // minimap thumbnail
  const mm = document.createElement('canvas');
  mm.width = G.MAP_W * 2; mm.height = G.MAP_H * 2;
  const mc = mm.getContext('2d');
  for (let ty = 0; ty < H; ty++) for (let tx = 0; tx < W; tx++) {
    mc.fillStyle = G.tileColor(w.tiles[ty * W + tx]);
    mc.fillRect(tx * 2, ty * 2, 2, 2);
  }
  w.minimap = mm;
  w.buildings = [];
  w.villageTotems = 0;
  w.villageHuts = 0;
  return w;
};

G.addProp = function (type, x, y, noCheck) {
  if (!noCheck) {
    let bad = false;
    G.propsNear(x, y, 46, p => {
      if (G.dist2(p.x, p.y, x, y) < 32 * 32) { bad = true; return true; }
      return false;
    });
    if (bad) return null;
  }
  const cfg = {
    tree: { r: 15, hp: 4, cy: 26 },
    rock: { r: 16, hp: 4, cy: 8 },
    bush: { r: 9, hp: 2, cy: 4 }
  }[type];
  const p = {
    type, x, y, r: cfg.r, hp: cfg.hp, maxHp: cfg.hp, alive: true,
    regrow: 0, variant: Math.random(), sway: G.rand(0, G.TAU),
    solid: true, carcass: 0
  };
  G.world.props.push(p);
  G.gridInsert(p);
  return p;
};

G.tileColor = function (t) {
  switch (t) {
    case G.T.WATER: return '#2b6279';
    case G.T.SAND: return '#c3b184';
    case G.T.ROCK: return '#76797f';
    case G.T.FOREST: return '#3f6b38';
    case G.T.DIRT: return '#8a7350';
    default: return '#5f8c47';
  }
};

/* ---------- collision ---------- */
G.blocked = function (x, y, r, allowWater) {
  if (x - r < 0 || y - r < 0 || x + r > G.MAP_W * G.TILE || y + r > G.MAP_H * G.TILE) return true;
  // sample the four cardinal points for terrain; swimmers may cross water, never cliffs
  const bad = (px, py) => {
    const t = G.tileAt(px, py);
    return t === G.T.ROCK || (t === G.T.WATER && !allowWater);
  };
  if (bad(x, y) || bad(x - r, y) || bad(x + r, y) || bad(x, y - r) || bad(x, y + r)) return true;
  let hit = false;
  G.propsNear(x, y, r + 24, p => {
    if (!p.alive || !p.solid) return false;
    if (G.dist2(p.x, p.y, x, y) < (r + p.r) * (r + p.r)) { hit = true; return true; }
    return false;
  });
  if (hit) return true;
  for (const b of G.world.buildings) {
    if (b.solid && G.dist2(b.x, b.y, x, y) < (r + b.r) * (r + b.r)) return true;
  }
  return false;
};

G.moveEntity = function (e, dx, dy) {
  let moved = false;
  if (dx !== 0 && !G.blocked(e.x + dx, e.y, e.r, e.swim)) { e.x += dx; moved = true; }
  if (dy !== 0 && !G.blocked(e.x, e.y + dy, e.r, e.swim)) { e.y += dy; moved = true; }
  return moved;
};

/* ---------- gather ---------- */
G.harvestProp = function (p, player) {
  if (!p.alive) return null;
  p.hp -= 1;
  const out = { type: p.type, n: 0, extra: null };
  if (p.type === 'tree') { out.n = p.hp <= 0 ? 4 : 2; out.res = 'wood'; }
  else if (p.type === 'rock') { out.n = p.hp <= 0 ? 3 : 1; out.res = 'stone'; }
  else { out.n = 2; out.res = 'fiber'; if (Math.random() < 0.7) { out.extra = { res: 'berries', n: 1 }; } }
  player.inv[out.res] += out.n;
  if (out.extra) player.inv[out.extra.res] += out.extra.n;
  G.particles.burst(p.x, p.y - 13, out.res === 'wood' ? '#8a6a3a' : out.res === 'stone' ? '#9a9a9a' : '#7fae4a', 6, 90);
  if (p.hp <= 0) {
    p.alive = false; p.solid = false; p.regrow = p.type === 'bush' ? 45 : 75;
    G.particles.burst(p.x, p.y - 16, p.type === 'tree' ? '#6b8f3a' : '#8c8c8c', 10, 120);
    G.audio.tone(220, 0.12, 'square', 0.03, -80);
  }
  return out;
};

G.updateProps = function (dt) {
  for (const p of G.world.props) {
    if (!p.alive) {
      p.regrow -= dt;
      if (p.regrow <= 0) { p.alive = true; p.solid = true; p.hp = p.maxHp; }
    }
  }
};

/* ---------- buildings ---------- */
G.BUILDINGS = {
  campfire: { name: 'Campfire', r: 22, solid: false, hp: 120, light: 260, cost: { wood: 10, stone: 6 }, desc: 'Light and warmth at night. Companions rally here.' },
  hut: { name: 'Hut', r: 34, solid: true, hp: 240, light: 60, cost: { wood: 24, hide: 5, fiber: 8 }, desc: '+10 max health. Shelter for the tribe.' },
  totem: { name: 'Totem', r: 14, solid: true, hp: 180, light: 40, cost: { wood: 16, stone: 12, hide: 5 }, desc: '+1 beast companion slot. Frightens raiders.' },
  wall: { name: 'Palisade', r: 26, solid: true, hp: 300, light: 0, cost: { wood: 14 }, desc: 'A sturdy wooden wall.' },
  drying: { name: 'Drying Rack', r: 18, solid: false, hp: 80, light: 0, cost: { wood: 10, fiber: 6 }, desc: 'Preserves meat: +1 food from each carcass harvested nearby.' }
};

G.canPlaceBuilding = function (x, y, type) {
  const b = G.BUILDINGS[type];
  if (G.isWater(x, y) || G.tileAt(x, y) === G.T.ROCK) return false;
  if (G.dist(x, y, G.world.campX, G.world.campY) > 1500) return false;
  let bad = false;
  G.propsNear(x, y, b.r + 40, p => {
    if (G.dist2(p.x, p.y, x, y) < (b.r + p.r + 10) * (b.r + p.r + 10)) { bad = true; return true; }
    return false;
  });
  if (bad) return false;
  for (const o of G.world.buildings) {
    if (G.dist2(o.x, o.y, x, y) < (o.r + b.r + 8) * (o.r + b.r + 8)) return false;
  }
  if (G.dist(x, y, G.player.x, G.player.y) < 34) return false;
  return true;
};

G.placeBuilding = function (type, x, y) {
  const cfg = G.BUILDINGS[type];
  const b = {
    type, x, y, r: cfg.r, hp: cfg.hp, maxHp: cfg.hp, solid: cfg.solid,
    light: cfg.light, born: G.time, burning: 0
  };
  G.world.buildings.push(b);
  if (type === 'totem') G.world.villageTotems++;
  if (type === 'hut') { G.world.villageHuts++; G.player.maxHp += 10; G.player.hp += 10; }
  G.particles.burst(x, y, '#d8c9a0', 14, 130);
  G.audio.craft();
  return b;
};

G.buildingAt = function (x, y, pad = 0) {
  for (const b of G.world.buildings) {
    if (G.dist2(b.x, b.y, x, y) < (b.r + pad) * (b.r + pad)) return b;
  }
  return null;
};
