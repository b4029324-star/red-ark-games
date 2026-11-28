// Crafting recipes out of unlocked engrams.
import { ENGRAMS } from '../data/engrams.js';
import { ITEMS } from '../data/items.js';
import { canAfford, pay, addItem } from './inventory.js';
import { isUnlocked, addXp } from './progression.js';

export function getEngram(id) {
  return ENGRAMS.find((e) => e.id === id);
}

export function craftable(game, engram) {
  return isUnlocked(game.player, engram.id) && canAfford(game.player.inventory, engram.cost);
}

export function craft(game, engramId, times = 1) {
  const p = game.player;
  const e = getEngram(engramId);
  if (!e) return false;
  if (!isUnlocked(p, e.id)) {
    game.ui.toast('Learn that engram first', 'warn');
    return false;
  }
  let made = 0;
  for (let i = 0; i < times; i++) {
    if (!canAfford(p.inventory, e.cost)) break;
    pay(p.inventory, e.cost);
    addItem(p.inventory, e.out, e.qty);
    made++;
    // Auto-place the first tool/weapon into an empty hotbar slot.
    const item = ITEMS[e.out];
    if (item && (item.cat === 'tool' || item.cat === 'weapon') && !p.hotbar.includes(e.out)) {
      const slot = p.hotbar.findIndex((h) => !h);
      if (slot >= 0) p.hotbar[slot] = e.out;
    }
  }
  if (!made) {
    game.ui.toast(`Missing materials for ${ITEMS[e.out]?.name ?? e.out}`, 'warn');
    return false;
  }
  addXp(game, 2 * made);
  game.ui.toast(`Crafted ${ITEMS[e.out]?.name ?? e.out} ×${e.qty * made}`, 'good');
  game.ui.refreshAll();
  return true;
}
