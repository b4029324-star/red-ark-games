// Taming: torpor, knockout, feeding, passive taming, claiming juveniles.
import { ITEMS, preferredFood } from '../data/items.js';
import { SPECIES } from '../data/creatures.js';
import { clamp, pick } from '../core/utils.js';
import { addItem, removeItem, count } from './inventory.js';
import { addXp } from './progression.js';
import { addFloat, burst } from './effects.js';

const NAMES = ['Ash', 'Bramble', 'Cinder', 'Dune', 'Ember', 'Fern', 'Gale', 'Hazel', 'Ivy', 'Juniper',
  'Koa', 'Lark', 'Moss', 'Nova', 'Oak', 'Pebble', 'Quill', 'Ridge', 'Sage', 'Thorn', 'Vale', 'Wren'];

export function randomName() {
  return pick(NAMES);
}

export function preferredFoodName(c) {
  const id = preferredFood(c.def);
  return ITEMS[id]?.name ?? id;
}

// frac is a fraction of the creature's max torpor (0.12 = 12%).
export function applyTorpor(game, c, frac) {
  if (!c || c.dead || c.tamed) return;
  if (c.tameState === 'knocked') return;
  c.torpor = Math.min(c.torporMax, c.torpor + frac * c.torporMax);
  addFloat(game, c.x, c.y - c.radius - 18, `+${Math.round(frac * 100)}% torpor`, '#c9a0ff', 0.8);
  if (c.torpor >= c.torporMax - 0.01) knockOut(game, c);
}

export function knockOut(game, c) {
  c.tameState = 'knocked';
  c.torpor = c.torporMax;
  c.vx = 0; c.vy = 0;
  c.ai = 'ko';
  c.atkCd = 0;
  burst(game, c.x, c.y, '#c9a0ff', 12, 110, 0.7);
  addFloat(game, c.x, c.y - c.radius - 24, 'KNOCKED OUT', '#dcc4ff', 1.6);
  game.ui.toast(`${c.def.name} is unconscious. Feed it ${preferredFoodName(c)}.`, 'good');
  game.ui.openTaming(c);
}

export function wakeUp(game, c) {
  c.tameState = 'wild';
  c.torpor = 0;
  c.ai = 'wander';
  c.aiTimer = 1.5;
  c.aggro = 0;
  addFloat(game, c.x, c.y - c.radius - 20, 'Woke up!', '#ffd08a', 1.4);
  game.ui.toast(`${c.def.name} woke up — taming progress was kept.`, 'warn');
}

export function updateTaming(game, c, dt) {
  if (c.dead) return;
  c.feedCd = Math.max(0, (c.feedCd || 0) - dt);
  c.passiveCd = Math.max(0, (c.passiveCd || 0) - dt);

  if (c.tameState === 'knocked') {
    // Torpor bleeds away about 0.6% of max per second.
    c.torpor -= c.torporMax * 0.006 * dt;
    if (c.torpor <= 0) {
      c.torpor = 0;
      if (c.tameProgress >= 100) finishTame(game, c);
      else wakeUp(game, c);
    }
    return;
  }
  if (c.torpor > 0 && c.tameState !== 'knocked') {
    c.torpor = Math.max(0, c.torpor - c.torporMax * 0.02 * dt);
  }
  if (c.tamed && c.juvenile) {
    c.growT -= dt;
    if (c.growT <= 0) {
      c.juvenile = false;
      c.scale = c.def.scale;
      c.hpMax = c.def.hp;
      c.hp = c.hpMax;
      c.radius = c.def.radius;
      game.ui.toast(`${c.name} has grown into an adult!`, 'good');
    }
  }
}

// Best food available in the player's inventory for this creature.
export function bestFoodFor(player, c) {
  const pref = preferredFood(c.def);
  if (count(player.inventory, pref) > 0) return pref;
  const alt = c.def.diet === 'carnivore' ? ['meat_cooked'] : ['berry_azul', 'berry_narco'];
  for (const id of alt) if (count(player.inventory, id) > 0) return id;
  return null;
}

export function feedTame(game, c, itemId = null) {
  if (c.dead || c.tamed) return false;
  if (c.tameState !== 'knocked') {
    game.ui.toast('It must be knocked out first — use tranq arrows.', 'warn');
    return false;
  }
  if (c.feedCd > 0) return false;
  const food = itemId || bestFoodFor(game.player, c);
  if (!food) {
    game.ui.toast(`You have no ${preferredFoodName(c)}.`, 'warn');
    return false;
  }
  if (!removeItem(game.player.inventory, food, 1)) {
    game.ui.toast(`You have no ${ITEMS[food].name}.`, 'warn');
    return false;
  }
  const isPref = preferredFood(c.def) === food;
  const gain = (ITEMS[food].tame ?? 1) * c.def.tameRate * (isPref ? 1.6 : 1);
  c.tameProgress = clamp(c.tameProgress + gain, 0, 100);
  c.torpor = Math.max(1, c.torpor - c.torporMax * 0.02);
  c.feedCd = 0.9;
  c.lastFood = food;
  addFloat(game, c.x, c.y - c.radius - 20, `+${Math.round(gain)}% tame`, '#9ff0b8');
  burst(game, c.x, c.y - 8, '#9ff0b8', 5, 50, 0.6);
  if (c.tameProgress >= 100) finishTame(game, c);
  game.ui.refreshTaming();
  return true;
}

export function passiveFeed(game, c, itemId = null) {
  if (c.dead || c.tamed) return false;
  if (c.def.taming !== 'passive') {
    game.ui.toast(`${c.def.name} must be knocked out and fed.`, 'warn');
    return false;
  }
  if (c.juvenile) return false;
  if (c.passiveCd > 0) return false;
  const food = itemId || bestFoodFor(game.player, c);
  if (!food) {
    game.ui.toast(`It wants ${preferredFoodName(c)}.`, 'warn');
    return false;
  }
  if (!removeItem(game.player.inventory, food, 1)) return false;
  const isPref = preferredFood(c.def) === food;
  const gain = (ITEMS[food].tame ?? 1) * c.def.tameRate * (isPref ? 1.0 : 0.5);
  c.tameProgress = clamp(c.tameProgress + gain, 0, 100);
  c.passiveCd = 7;
  c.tameState = c.tameState === 'wild' ? 'wild' : c.tameState;
  addFloat(game, c.x, c.y - c.radius - 18, `+${Math.round(gain)}% tame`, '#9ff0b8');
  if (c.tameProgress >= 100) finishTame(game, c);
  game.ui.refreshTaming();
  return true;
}

export function claimJuvenile(game, c) {
  if (!c.juvenile || c.tamed || c.dead) return false;
  finishTame(game, c);
  game.ui.toast(`You claimed ${c.name} — it will follow you and grow up.`, 'good');
  return true;
}

export function finishTame(game, c) {
  if (c.tamed) return;
  c.tamed = true;
  c.tameState = 'tamed';
  c.tameProgress = 100;
  c.torpor = 0;
  c.aggro = 0;
  c.name = c.name || randomName();
  c.mode = 'follow';
  c.home = { x: c.x, y: c.y };
  c.hp = Math.max(c.hp, c.hpMax * 0.4);
  c.inv = c.inv || {};
  burst(game, c.x, c.y, '#6fdc9b', 20, 140, 0.9);
  addFloat(game, c.x, c.y - c.radius - 26, 'TAMED!', '#9ff0b8', 1.8);
  addXp(game, Math.round(c.def.xp * (c.juvenile ? 0.6 : 2.5)), 'tame');
  game.ui.toast(`${c.name} the ${c.def.name} is now yours!`, 'good');
  game.ui.refreshAll();
}

// Keeps a knocked creature asleep by force-feeding narcotics.
export function forceFeedNarco(game, c) {
  const p = game.player;
  if (!c || c.tameState !== 'knocked') return false;
  let doses = 0;
  while (doses < 5 && count(p.inventory, 'narco') > 0) {
    removeItem(p.inventory, 'narco', 1);
    doses++;
  }
  if (doses === 0 && count(p.inventory, 'berry_narco') > 0) {
    while (doses < 5 && count(p.inventory, 'berry_narco') > 0) {
      removeItem(p.inventory, 'berry_narco', 1);
      doses += 0.4;
    }
  }
  if (doses === 0) {
    game.ui.toast('No narcotics — craft them from narcoberries and raw meat.', 'warn');
    return false;
  }
  c.torpor = Math.min(c.torporMax, c.torpor + c.torporMax * 0.25 * doses);
  addFloat(game, c.x, c.y - c.radius - 20, `+${Math.round(25 * doses)}% torpor`, '#c9a0ff');
  game.ui.refreshTaming();
  game.ui.refreshAll();
  return true;
}

export function tamingStatus(c) {
  if (c.dead) return 'dead';
  if (c.tamed) return 'tamed';
  if (c.tameState === 'knocked') return 'knocked';
  return 'wild';
}
