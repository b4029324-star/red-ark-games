// Player state, movement, attacking, and the E-interaction fan-out.
import { ITEMS, toolStats, isFood } from '../data/items.js';
import { clamp, angleTo, dist, dist2, normAngle } from '../core/utils.js';
import { moveCircle } from '../core/physics.js';
import { nodesNear, tileAt, isWaterTile, structuresNear, TILE } from '../world/world.js';
import { addItem, removeItem, count } from '../systems/inventory.js';
import { addXp } from '../systems/progression.js';
import { harvestNode } from '../systems/gathering.js';
import { spawnProjectile } from '../entities/projectile.js';
import {
  dinoBite, mountCreature, dismountCreature, trySaddle, transferDinoInventory,
  nearestTamed, nearestCreature,
} from '../entities/creature.js';
import { feedTame, passiveFeed, claimJuvenile, bestFoodFor, preferredFoodName } from '../systems/taming.js';
import { addFloat, burst } from '../systems/effects.js';
import { healPlayer, damageCreature } from '../systems/combat.js';

export const HAND_REACH = 52;

export function createPlayer(x, y) {
  const p = {
    x, y, vx: 0, vy: 0,
    dir: -Math.PI / 2,
    moving: false, walkT: 0,
    radius: 14,
    hp: 100, hpMax: 100,
    stam: 100, stamMax: 100,
    hunger: 100, thirst: 100,
    torpor: 0, stunT: 0,
    xp: 0, level: 1, engramPoints: 3,
    unlocked: { e_pickaxe: true, e_hatchet: true, e_campfire: true, e_foundation: true },
    inventory: { berry_mejo: 5 },
    hotbar: [null, null, null, null, null, null, null, null],
    selected: 0,
    atkCd: 0, swingT: 0, gatherT: 0,
    bowAmmo: 'arrow_tranq',
    riding: null,
    isDead: false,
    hitFlash: 0,
    sprinting: false,
    lastDrink: -99,
  };
  return p;
}

export function selectedItem(p) {
  return p.hotbar[p.selected] || null;
}

export function updatePlayer(game, dt) {
  const p = game.player;
  p.hitFlash = Math.max(0, p.hitFlash - dt);
  p.swingT = Math.max(0, p.swingT - dt);
  p.atkCd = Math.max(0, p.atkCd - dt);
  p.gatherT = Math.max(0, p.gatherT - dt);

  if (p.isDead) return;

  if (p.stunT > 0) {
    p.stunT -= dt;
    p.moving = false;
    return;
  }
  if (p.riding) { p.moving = true; return; }

  const keys = game.input.keys;
  let ax = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
  let ay = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
  const mag = Math.hypot(ax, ay);
  const canSprint = !!keys.shift && p.stam > 1 && mag > 0;
  p.sprinting = canSprint;

  if (mag > 0) {
    ax /= mag; ay /= mag;
    const viewYaw = game.input.viewYaw;
    if (typeof viewYaw === 'number') {
      const ca = Math.cos(viewYaw), sa = Math.sin(viewYaw);
      const wx = -ax * sa - ay * ca;
      const wy = ax * ca - ay * sa;
      ax = wx; ay = wy;
    }
    const water = isWaterTile(tileAt(game.world, p.x, p.y));
    const speed = 176 * (canSprint ? 1.55 : 1) * (water ? 0.55 : 1);
    moveCircle(game.world, p, ax * speed * dt, ay * speed * dt, p.radius);
    p.vx = ax * speed; p.vy = ay * speed;
    p.moving = true;
    p.walkT += dt * (canSprint ? 12 : 8);
  } else {
    p.vx = 0; p.vy = 0;
    p.moving = false;
  }

  const m = game.input.mouseWorld;
  p.dir = angleTo(p.x, p.y, m.x, m.y);
}

// ---------------------------------------------------------------- attacking
export function playerAttack(game) {
  const p = game.player;
  if (p.isDead || p.stunT > 0) return;
  if (p.riding) {
    dinoBite(game, p.riding);
    return;
  }
  if (p.atkCd > 0) return;

  const itemId = selectedItem(p);
  const item = ITEMS[itemId];
  const stats = toolStats(itemId);

  if (item?.ranged) {
    shootBow(game, stats);
    return;
  }

  p.atkCd = stats.cooldown ?? 0.45;
  p.swingT = 0.22;
  p.stam = Math.max(0, p.stam - 4);

  const reach = stats.reach ?? HAND_REACH;
  const ax = p.x + Math.cos(p.dir) * reach * 0.55;
  const ay = p.y + Math.sin(p.dir) * reach * 0.55;

  let hit = false;
  for (const c of game.creatures) {
    if (c.dead || c.tamed || c.tameState === 'knocked' || c.ridden) continue;
    if (dist2(ax, ay, c.x, c.y) > (reach * 0.62 + c.radius * c.scale) ** 2) continue;
    const a = angleTo(p.x, p.y, c.x, c.y);
    if (Math.abs(normAngle(a - p.dir)) > 1.15) continue;
    hit = true;
    const dmg = stats.damage ?? 7;
    damageCreature(game, c, dmg, { byPlayer: true });
    if (item?.cat === 'tool') c.aggro = Math.max(c.aggro, 6);
  }

  const nodes = nodesNear(game.world, ax, ay, reach * 0.75);
  let bestNode = null, bestD = Infinity;
  for (const n of nodes) {
    if (!n.active) continue;
    if (dist2(p.x, p.y, n.x, n.y) > (reach + n.radius) ** 2) continue;
    const a = angleTo(p.x, p.y, n.x, n.y);
    if (Math.abs(normAngle(a - p.dir)) > 1.3) continue;
    const d = dist2(ax, ay, n.x, n.y);
    if (d < bestD) { bestD = d; bestNode = n; }
  }
  if (bestNode) {
    harvestNode(game, bestNode, stats);
    hit = true;
  }

  if (!hit) burst(game, ax, ay, 'rgba(255,255,255,0.35)', 2, 40, 0.2);
  game.ui.refreshAll();
}

function shootBow(game, stats) {
  const p = game.player;
  const hasTranq = count(p.inventory, 'arrow_tranq') > 0;
  const hasStone = count(p.inventory, 'arrow_stone') > 0;
  let ammoId = p.bowAmmo;
  if (!count(p.inventory, ammoId)) ammoId = hasTranq ? 'arrow_tranq' : hasStone ? 'arrow_stone' : null;
  if (!ammoId) {
    game.ui.toast('No arrows! Craft stone or tranq arrows.', 'warn');
    return;
  }
  removeItem(p.inventory, ammoId, 1);
  const ammo = ITEMS[ammoId];
  p.atkCd = stats.cooldown;
  p.swingT = 0.26;
  p.stam = Math.max(0, p.stam - 6);
  const spread = (Math.random() - 0.5) * 0.05;
  const a = p.dir + spread;
  spawnProjectile(game, {
    x: p.x + Math.cos(a) * 22, y: p.y + Math.sin(a) * 22 - 4,
    vx: Math.cos(a) * 720, vy: Math.sin(a) * 720,
    damage: ammo.damage, torporFrac: (ammo.torpor ?? 0) / 100,
    owner: 'player', kind: ammoId === 'arrow_tranq' ? 'tranq' : 'arrow', life: 1.2,
  });
  game.ui.refreshAll();
}

export function toggleAmmo(game) {
  const p = game.player;
  p.bowAmmo = p.bowAmmo === 'arrow_tranq' ? 'arrow_stone' : 'arrow_tranq';
  game.ui.toast(`Ammo: ${ITEMS[p.bowAmmo].name} (${count(p.inventory, p.bowAmmo)})`, 'good');
  game.ui.refreshAll();
}

// --------------------------------------------------------------- interaction
export function findInteract(game) {
  const p = game.player;
  if (p.isDead) return null;
  if (p.riding) return { type: 'dismount', c: p.riding, label: 'Dismount', x: p.riding.x, y: p.riding.y };

  const ko = nearestCreature(game, p.x, p.y, 190, (c) => !c.tamed && c.tameState === 'knocked');
  if (ko) return { type: 'knockfeed', c: ko, label: `Feed ${preferredFoodName(ko)}`, x: ko.x, y: ko.y };

  const juv = nearestCreature(game, p.x, p.y, 190, (c) => !c.tamed && c.juvenile && c.tameState !== 'knocked');
  if (juv) return { type: 'claim', c: juv, label: `Claim juvenile ${juv.def.name}`, x: juv.x, y: juv.y };

  const tame = nearestTamed(game, p.x, p.y, 170);
  if (tame) {
    const canSaddle = tame.def.rideable && !tame.saddle && count(p.inventory, 'saddle_hide') > 0;
    let label = tame.def.rideable ? `Ride ${tame.name}` : `Search ${tame.name}`;
    if (canSaddle) label = `Saddle ${tame.name}`;
    return { type: 'tamed', c: tame, label, x: tame.x, y: tame.y };
  }

  const docile = nearestCreature(game, p.x, p.y, 150, (c) => !c.tamed && c.def.taming === 'passive' && !c.juvenile);
  if (docile) {
    const f = bestFoodFor(p, docile);
    return { type: 'passive', c: docile, label: f ? `Feed ${ITEMS[f].name}` : `Wants ${preferredFoodName(docile)}`, x: docile.x, y: docile.y };
  }

  const fires = structuresNear(game.world, p.x, p.y, 90).filter((s) => s.type === 'campfire');
  if (fires.length) {
    const s = fires[0];
    const raw = count(p.inventory, 'meat_raw');
    return { type: 'campfire', s, label: raw ? 'Cook raw meat' : 'Campfire (no raw meat)', x: s.x, y: s.y };
  }

  if (isWaterTile(tileAt(game.world, p.x + Math.cos(p.dir) * 40, p.y + Math.sin(p.dir) * 40)) ||
      isWaterTile(tileAt(game.world, p.x, p.y))) {
    return { type: 'drink', label: 'Drink water', x: p.x, y: p.y };
  }

  const nodes = nodesNear(game.world, p.x, p.y, 80);
  let best = null, bd = Infinity;
  for (const n of nodes) {
    if (!n.active) continue;
    const d = dist2(p.x, p.y, n.x, n.y);
    if (d < bd) { bd = d; best = n; }
  }
  if (best) return { type: 'harvest', node: best, label: `Gather ${best.kind}`, x: best.x, y: best.y };

  return null;
}

export function playerInteract(game) {
  const p = game.player;
  if (p.isDead) return;
  if (p.riding) { dismountCreature(game); return; }
  const t = findInteract(game);
  if (!t) return;

  switch (t.type) {
    case 'knockfeed': {
      if (!feedTame(game, t.c)) {
        game.ui.openTaming(t.c);
      }
      break;
    }
    case 'claim': {
      claimJuvenile(game, t.c);
      break;
    }
    case 'passive': {
      passiveFeed(game, t.c);
      break;
    }
    case 'tamed': {
      const c = t.c;
      if (c.def.rideable && !c.saddle) {
        if (count(p.inventory, 'saddle_hide') > 0) trySaddle(game, c);
        else game.ui.toast(`${c.name} needs a Hide Saddle (craft it at level 4).`, 'warn');
      } else if (c.def.rideable && c.saddle) {
        mountCreature(game, c);
      } else {
        transferDinoInventory(game, c);
      }
      break;
    }
    case 'campfire': {
      if (count(p.inventory, 'meat_raw') > 0) {
        removeItem(p.inventory, 'meat_raw', 1);
        addItem(p.inventory, 'meat_cooked', 1);
        p.hunger = clamp(p.hunger + 2, 0, 100);
        addFloat(game, t.s.x, t.s.y - 26, '🍖 cooked', '#ffd9a0');
        addXp(game, 0.4);
      } else {
        game.ui.toast('No raw meat to cook.', 'warn');
      }
      break;
    }
    case 'drink': {
      if (game.time - p.lastDrink < 0.6) break;
      p.lastDrink = game.time;
      p.thirst = clamp(p.thirst + 32, 0, 100);
      addFloat(game, p.x, p.y - 30, '+32 thirst', '#8fd4f0');
      burst(game, p.x, p.y + 10, '#7fc8e8', 6, 70, 0.4);
      break;
    }
    case 'harvest': {
      if (p.gatherT > 0) break;
      p.gatherT = 0.28;
      harvestNode(game, t.node, toolStats(selectedItem(p)));
      break;
    }
  }
  game.ui.refreshAll();
}

export function eatItem(game, id) {
  const p = game.player;
  const it = ITEMS[id];
  if (!it?.food) return false;
  if (!count(p.inventory, id)) return false;
  removeItem(p.inventory, id, 1);
  p.hunger = clamp(p.hunger + (it.food.hunger ?? 0), 0, 100);
  p.thirst = clamp(p.thirst + (it.food.thirst ?? 0), 0, 100);
  if (it.food.health) {
    if (it.food.health > 0) healPlayer(game, it.food.health);
    else p.hp = Math.max(1, p.hp + it.food.health);
  }
  addFloat(game, p.x, p.y - 32, `Ate ${it.name}`, '#c8e8b8');
  game.ui.refreshAll();
  return true;
}

export function selectSlot(game, i) {
  const p = game.player;
  p.selected = clamp(i, 0, 7);
  game.ui.refreshAll();
}
