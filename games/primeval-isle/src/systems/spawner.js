// Keeps a living, varied population of wild creatures around the player.
import { spawnTableFor, SPECIES } from '../data/creatures.js';
import { dist2, rand, pick, chance } from '../core/utils.js';
import { spawnCreature } from '../entities/creature.js';
import { biomeAt, tileAt, isWaterTile, isBlocked, WORLD_SIZE, TILE } from '../world/world.js';

const MAX_WILD = 44;

function weightedPick(table) {
  const total = table.reduce((a, t) => a + t.weight, 0);
  let r = Math.random() * total;
  for (const t of table) {
    r -= t.weight;
    if (r <= 0) return t.id;
  }
  return table[table.length - 1]?.id;
}

export function wildCount(game) {
  let n = 0;
  for (const c of game.creatures) if (!c.tamed && !c.dead) n++;
  return n;
}

export function spawnAround(game, opts = {}) {
  const p = game.player;
  const minR = opts.minR ?? 900;
  const maxR = opts.maxR ?? 1850;
  for (let i = 0; i < 14; i++) {
    const a = rand(0, Math.PI * 2);
    const r = rand(minR, maxR);
    const x = p.x + Math.cos(a) * r;
    const y = p.y + Math.sin(a) * r;
    if (x < TILE * 2 || y < TILE * 2 || x > WORLD_SIZE - TILE * 2 || y > WORLD_SIZE - TILE * 2) continue;
    if (isWaterTile(tileAt(game.world, x, y)) || isBlocked(game.world, x, y, 20)) continue;
    const biome = biomeAt(game.world, x, y);
    const table = spawnTableFor(biome);
    if (!table.length) continue;
    let id = weightedPick(table);
    // Keep apex predators rare: one Rex alive at a time.
    if (id === 'rex' && game.creatures.some((c) => !c.dead && c.species === 'rex')) continue;
    const def = SPECIES[id];
    const juvenile = !!def.juveniles && chance(0.09);
    const c = spawnCreature(game, id, x, y, { juvenile });
    c.aiTimer = rand(0.2, 2);
    return c;
  }
  return null;
}

export function updateSpawner(game, dt) {
  game.spawnT = (game.spawnT ?? 0) - dt;
  if (game.spawnT > 0) return;
  game.spawnT = 1.6;

  const p = game.player;
  // Cull far-away wilds to keep the sim cheap.
  for (let i = game.creatures.length - 1; i >= 0; i--) {
    const c = game.creatures[i];
    if (c.tamed) continue;
    if (dist2(p.x, p.y, c.x, c.y) > 3400 * 3400) game.creatures.splice(i, 1);
  }

  if (wildCount(game) >= MAX_WILD) return;
  spawnAround(game);
}

export function seedPopulation(game, count = 24) {
  for (let i = 0; i < count; i++) spawnAround(game, { minR: 500, maxR: 1600 });
}
