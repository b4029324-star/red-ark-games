// Item and harvest-node definitions. Everything the player can hold lives here.

export const ITEMS = {
  // --- raw resources ---
  fiber: { name: 'Fiber', icon: '🌿', cat: 'resource' },
  thatch: { name: 'Thatch', icon: '🍂', cat: 'resource' },
  wood: { name: 'Wood', icon: '🪵', cat: 'resource' },
  stone: { name: 'Stone', icon: '🪨', cat: 'resource' },
  flint: { name: 'Flint', icon: '🔶', cat: 'resource' },
  hide: { name: 'Hide', icon: '🟫', cat: 'resource' },

  // --- food ---
  berry_mejo: { name: 'Mejoberry', icon: '🫐', cat: 'food', food: { hunger: 5, thirst: 1 }, tame: 6 },
  berry_azul: { name: 'Azulberry', icon: '🔵', cat: 'food', food: { hunger: 4, thirst: 2 }, tame: 4 },
  berry_narco: { name: 'Narcoberry', icon: '🟣', cat: 'food', food: { hunger: 3, thirst: 1 }, torporFeed: 10, tame: 2 },
  meat_raw: { name: 'Raw Meat', icon: '🥩', cat: 'food', food: { hunger: 10, health: -3 }, tame: 6 },
  meat_cooked: { name: 'Cooked Meat', icon: '🍖', cat: 'food', food: { hunger: 22, health: 6 }, tame: 4 },

  // --- consumables ---
  narco: { name: 'Narcotic', icon: '💉', cat: 'misc', torporFeed: 45, torporSelf: -20, desc: 'Force-feed to a knocked-out creature to keep it asleep.' },

  // --- tools & weapons ---
  stone_pickaxe: {
    name: 'Stone Pickaxe', icon: '⛏️', cat: 'tool', damage: 15, reach: 60, cooldown: 0.5,
    mine: { stone: 2.4, flint: 1.8, wood: 0.4, thatch: 0.5, fiber: 0.5, berry: 0.6 },
  },
  stone_hatchet: {
    name: 'Stone Hatchet', icon: '🪓', cat: 'tool', damage: 19, reach: 58, cooldown: 0.55,
    mine: { wood: 2.4, thatch: 2.6, stone: 0.25, fiber: 1.3, berry: 0.8 },
  },
  torch: { name: 'Torch', icon: '🔥', cat: 'tool', damage: 9, reach: 52, cooldown: 0.5, light: 260, mine: { thatch: 1, wood: 1, fiber: 1 } },
  spear: { name: 'Spear', icon: '🗡️', cat: 'weapon', damage: 34, reach: 74, cooldown: 0.7, mine: { hide: 1, fiber: 1 } },
  bow: { name: 'Bow', icon: '🏹', cat: 'weapon', ranged: true, damage: 14, cooldown: 0.65, mine: {} },
  arrow_stone: { name: 'Stone Arrow', icon: '➶', cat: 'ammo', damage: 16 },
  arrow_tranq: { name: 'Tranq Arrow', icon: '➹', cat: 'ammo', damage: 4, torpor: 55 },

  // --- structures (placed, not consumed by hand) ---
  foundation_thatch: { name: 'Thatch Foundation', icon: '🟫', cat: 'structure', structure: 'foundation' },
  wall_wood: { name: 'Wood Wall', icon: '🧱', cat: 'structure', structure: 'wall' },
  campfire: { name: 'Campfire', icon: '🏕️', cat: 'structure', structure: 'campfire' },

  // --- misc ---
  saddle_hide: { name: 'Hide Saddle', icon: '🪢', cat: 'misc', desc: 'Saddle a rideable dino, then press E to mount.' },
};

// Per-hit harvest yield of each node type, before tool multipliers.
export const NODES = {
  tree: {
    name: 'Tree', hp: 110, radius: 26, respawn: 90,
    yields: { wood: 2.2, thatch: 3.0 },
    blocked: true,
  },
  rock: {
    name: 'Rock', hp: 150, radius: 22, respawn: 120,
    yields: { stone: 3.0, flint: 0.7 },
    blocked: true,
  },
  bush: {
    name: 'Berry Bush', hp: 45, radius: 15, respawn: 70,
    yields: { berry_mejo: 1.6, berry_azul: 1.1, berry_narco: 0.9, fiber: 1.2 },
  },
  fiber: {
    name: 'Fiber Plant', hp: 30, radius: 13, respawn: 55,
    yields: { fiber: 3.0 },
  },
};

// Fists / no tool equipped.
export const HAND = { name: 'Hands', icon: '✊', damage: 7, reach: 52, cooldown: 0.45, mine: { wood: 0.5, thatch: 0.8, stone: 0.35, fiber: 1, berry: 1, flint: 0.15 } };

export const MAX_STACK = 999;

export function itemName(id) {
  return ITEMS[id]?.name ?? id;
}

export function itemIcon(id) {
  return ITEMS[id]?.icon ?? '❔';
}

export function isFood(id) {
  return !!ITEMS[id]?.food;
}

export function toolStats(id) {
  const it = ITEMS[id];
  if (!it || (!it.damage && !it.ranged)) return HAND;
  return it;
}

export function preferredFood(species) {
  return species.diet === 'carnivore' ? 'meat_raw' : 'berry_mejo';
}

export function ammoFor(bowAmmo, item) {
  return item;
}
