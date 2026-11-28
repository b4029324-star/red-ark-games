// localStorage save/load.
import { createWorld, applyNodeSave, addStructure, findSpawn, TILE } from './world/world.js';
import { createPlayer } from './entities/player.js';
import { spawnCreature } from './entities/creature.js';

const KEY = 'primeval-isle.save.v1';

export function hasSave() {
  try {
    return !!localStorage.getItem(KEY);
  } catch { return false; }
}

export function clearSave() {
  try { localStorage.removeItem(KEY); } catch { /* ignore */ }
}

export function saveGame(game) {
  const p = game.player;
  const data = {
    v: 1,
    savedAt: Date.now(),
    seed: game.world.seed,
    time: game.time,
    totalTime: game.totalTime,
    timeOfDay: game.timeOfDay,
    day: game.day,
    spawn: game.spawnPoint,
    player: {
      x: p.x, y: p.y, dir: p.dir,
      hp: p.hp, hpMax: p.hpMax,
      stam: p.stam, stamMax: p.stamMax,
      hunger: p.hunger, thirst: p.thirst,
      xp: p.xp, level: p.level, engramPoints: p.engramPoints,
      unlocked: p.unlocked,
      inventory: p.inventory,
      hotbar: p.hotbar,
      selected: p.selected,
      bowAmmo: p.bowAmmo,
    },
    nodes: game.world.nodes.map((n) => ({ id: n.id, hp: n.hp, active: n.active, respawnAt: n.respawnAt })),
    structures: game.world.structures.map((s) => ({
      type: s.type, x: s.x, y: s.y, blocks: s.blocks, blocksRadius: s.blocksRadius,
    })),
    dinos: game.creatures.filter((c) => c.tamed && !c.dead).map((c) => ({
      species: c.species, x: c.x, y: c.y, hp: c.hp, hpMax: c.hpMax,
      name: c.name, mode: c.mode, home: c.home, saddle: c.saddle,
      juvenile: c.juvenile, growT: c.growT, scale: c.scale,
      stam: c.stam, inv: c.inv,
    })),
  };
  try {
    localStorage.setItem(KEY, JSON.stringify(data));
    game.ui.toast('Game saved.', 'good');
    return true;
  } catch (e) {
    game.ui.toast('Could not save (storage blocked).', 'bad');
    return false;
  }
}

export function readSave() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// Rebuilds game state from a save object. World and player are replaced.
export function applySave(game, data) {
  const world = createWorld(data.seed ?? 1337);
  applyNodeSave(world, data.nodes ?? []);
  for (const s of data.structures ?? []) {
    addStructure(world, s.type, s.x, s.y, { blocks: s.blocks, blocksRadius: s.blocksRadius });
  }
  game.world = world;

  const spawn = data.spawn ?? findSpawn(world);
  game.spawnPoint = spawn;
  const p = createPlayer(data.player.x ?? spawn.x, data.player.y ?? spawn.y);
  Object.assign(p, data.player);
  p.isDead = false;
  p.riding = null;
  p.hotbar = Array.from({ length: 8 }, (_, i) => (data.player.hotbar || [])[i] ?? null);
  game.player = p;

  game.creatures = [];
  game.projectiles = [];
  game.particles = [];
  game.floats = [];
  for (const d of data.dinos ?? []) {
    const c = spawnCreature(game, d.species, d.x, d.y, { name: d.name, juvenile: d.juvenile });
    c.tamed = true;
    c.tameState = 'tamed';
    c.tameProgress = 100;
    c.hp = d.hp ?? c.hp;
    c.hpMax = d.hpMax ?? c.hpMax;
    c.mode = d.mode ?? 'follow';
    c.home = d.home ?? { x: d.x, y: d.y };
    c.saddle = !!d.saddle;
    c.juvenile = !!d.juvenile;
    c.growT = d.growT ?? 0;
    c.scale = d.scale ?? c.scale;
    c.stam = d.stam ?? c.stam;
    c.inv = d.inv ?? {};
  }

  game.time = data.time ?? 0;
  game.totalTime = data.totalTime ?? 0;
  game.timeOfDay = data.timeOfDay ?? 0.33;
  game.day = data.day ?? 1;
  game.camera.x = p.x;
  game.camera.y = p.y;
  return p;
}
