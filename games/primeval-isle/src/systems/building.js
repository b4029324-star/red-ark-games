// Foundation / wall / campfire placement on the tile grid.
import { TILE, tileAt, isWaterTile, addStructure, removeStructure, structureAtPoint } from '../world/world.js';
import { ITEMS } from '../data/items.js';
import { count, removeItem } from './inventory.js';
import { addXp } from './progression.js';
import { addFloat, burst } from './effects.js';
import { dist } from '../core/utils.js';

export const BUILD_DEFS = {
  foundation_thatch: { name: 'Thatch Foundation', icon: '🟫', blocks: false, hp: 200 },
  wall_wood: { name: 'Wood Wall', icon: '🧱', blocks: true, blocksRadius: 22, hp: 320 },
  campfire: { name: 'Campfire', icon: '🏕️', blocks: true, blocksRadius: 15, hp: 150, light: 360 },
};

export function createBuildState() {
  return { active: false, selected: null, ghost: { x: 0, y: 0, valid: false } };
}

export function toggleBuild(game) {
  game.build.active = !game.build.active;
  if (game.build.active) {
    const firstOwned = Object.keys(BUILD_DEFS).find((id) => count(game.player.inventory, id) > 0);
    game.build.selected = game.build.selected || firstOwned || 'foundation_thatch';
  }
  game.ui.renderBuildMenu();
}

export function selectBuild(game, itemId) {
  if (!BUILD_DEFS[itemId]) return;
  game.build.active = true;
  game.build.selected = itemId;
  game.ui.renderBuildMenu();
}

export function exitBuild(game) {
  game.build.active = false;
  game.ui.renderBuildMenu();
}

export function updateGhost(game) {
  if (!game.build.active) return;
  const m = game.input.mouseWorld;
  const x = Math.floor(m.x / TILE) * TILE + TILE / 2;
  const y = Math.floor(m.y / TILE) * TILE + TILE / 2;
  const g = game.build.ghost;
  g.x = x; g.y = y;
  g.valid = validatePlacement(game, game.build.selected, x, y).ok;
}

export function validatePlacement(game, itemId, x, y) {
  const p = game.player;
  const def = BUILD_DEFS[itemId];
  if (!def) return { ok: false, why: 'Unknown structure' };
  if (dist(p.x, p.y, x, y) > 320) return { ok: false, why: 'Too far away' };
  const t = tileAt(game.world, x, y);
  if (isWaterTile(t)) return { ok: false, why: 'Cannot build in water' };
  if (structureAtPoint(game.world, x, y)) return { ok: false, why: 'Something is already here' };
  if (count(p.inventory, itemId) <= 0) return { ok: false, why: `No ${ITEMS[itemId].name} in inventory` };
  return { ok: true };
}

export function placeStructure(game) {
  const b = game.build;
  if (!b.active || !b.selected) return false;
  const g = b.ghost;
  const check = validatePlacement(game, b.selected, g.x, g.y);
  if (!check.ok) {
    game.ui.toast(check.why, 'warn');
    return false;
  }
  removeItem(game.player.inventory, b.selected, 1);
  const def = BUILD_DEFS[b.selected];
  addStructure(game.world, def === BUILD_DEFS.campfire ? 'campfire' : b.selected, g.x, g.y, {
    item: b.selected,
    blocks: def.blocks,
    blocksRadius: def.blocksRadius ?? 18,
  });
  burst(game, g.x, g.y, '#d9c48f', 10, 90, 0.5);
  addFloat(game, g.x, g.y - 20, `${def.name} placed`, '#cfe9d8');
  addXp(game, 2);
  if (count(game.player.inventory, b.selected) <= 0) b.active = false;
  game.ui.renderBuildMenu();
  game.ui.refreshAll();
  return true;
}

export function demolishNearest(game) {
  const p = game.player;
  let best = null, bd = 130 * 130;
  for (const s of game.world.structures) {
    const d = (s.x - p.x) ** 2 + (s.y - p.y) ** 2;
    if (d < bd) { bd = d; best = s; }
  }
  if (!best) return false;
  removeStructure(game.world, best);
  game.ui.toast('Structure demolished', 'warn');
  return true;
}
