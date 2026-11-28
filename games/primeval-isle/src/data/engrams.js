// Engram (recipe) definitions plus the XP/level curve.
import { ITEMS } from './items.js';

export const LEVEL_XP = [0, 50, 130, 260, 450, 700, 1020, 1420, 1900, 2480, 3160, 3960, 4900, 6100, 7600, 9500];

export function levelForXp(xp) {
  let lvl = 1;
  for (let i = 0; i < LEVEL_XP.length; i++) if (xp >= LEVEL_XP[i]) lvl = i + 1;
  return lvl;
}

export function xpToNext(xp) {
  const lvl = levelForXp(xp);
  const next = LEVEL_XP[lvl] ?? LEVEL_XP[LEVEL_XP.length - 1] + (lvl - LEVEL_XP.length + 1) * 2000;
  return { cur: xp, prev: LEVEL_XP[lvl - 1] ?? 0, next };
}

export const ENGRAMS = [
  { id: 'e_pickaxe', out: 'stone_pickaxe', qty: 1, level: 1, points: 1, cost: { wood: 8, stone: 6, fiber: 10 } },
  { id: 'e_hatchet', out: 'stone_hatchet', qty: 1, level: 1, points: 1, cost: { wood: 8, stone: 6, fiber: 6 } },
  { id: 'e_torch', out: 'torch', qty: 1, level: 1, points: 1, cost: { wood: 2, fiber: 8, thatch: 4 } },
  { id: 'e_campfire', out: 'campfire', qty: 1, level: 1, points: 1, cost: { stone: 16, wood: 8, thatch: 10 } },
  { id: 'e_foundation', out: 'foundation_thatch', qty: 1, level: 1, points: 1, cost: { wood: 8, fiber: 16, thatch: 24 } },
  { id: 'e_wall', out: 'wall_wood', qty: 1, level: 2, points: 1, cost: { wood: 18, thatch: 16, fiber: 10 } },
  { id: 'e_spear', out: 'spear', qty: 1, level: 2, points: 1, cost: { wood: 10, fiber: 12, flint: 4 } },
  { id: 'e_narco', out: 'narco', qty: 2, level: 2, points: 1, cost: { berry_narco: 5, meat_raw: 1 } },
  { id: 'e_bow', out: 'bow', qty: 1, level: 3, points: 2, cost: { wood: 26, fiber: 40 } },
  { id: 'e_arrow_stone', out: 'arrow_stone', qty: 5, level: 3, points: 1, cost: { wood: 4, flint: 2, fiber: 4 } },
  { id: 'e_arrow_tranq', out: 'arrow_tranq', qty: 3, level: 3, points: 1, cost: { wood: 4, flint: 2, fiber: 4, narco: 1 } },
  { id: 'e_saddle', out: 'saddle_hide', qty: 1, level: 4, points: 2, cost: { hide: 12, fiber: 30, wood: 8 } },
];

export function engramCostText(engram, inv) {
  return Object.entries(engram.cost).map(([k, v]) => {
    const have = inv[k] ?? 0;
    return { id: k, need: v, have, ok: have >= v, name: ITEMS[k]?.name ?? k };
  });
}
