// All damage routing: creatures, the player, death and loot.
import { randInt, dist2, clamp } from '../core/utils.js';
import { addItem } from './inventory.js';
import { addXp } from './progression.js';
import { addFloat, bloodBurst, burst } from './effects.js';
import { applyTorpor } from './taming.js';
import { isBlocked } from '../world/world.js';

export function damageCreature(game, c, amount, opts = {}) {
  if (!c || c.dead) return 0;
  const mult = opts.mult ?? 1;
  const dmg = clamp(Math.round(amount * mult), 1, 100000);
  c.hp -= dmg;
  c.flash = 0.16;
  c.lastHitAt = game.time;
  addFloat(game, c.x, c.y - c.radius * c.scale - 14, `-${dmg}`, '#ffc0c0');
  bloodBurst(game, c.x, c.y, 6);

  if (!c.tamed && !opts.noAggro) {
    c.aggro = 8;          // seconds of grudge
    c.attacker = opts.byPlayer ? 'player' : opts.attacker ?? null;
  }

  if (opts.torporFrac) applyTorpor(game, c, opts.torporFrac);

  if (c.hp <= 0) killCreature(game, c, !!opts.byPlayer);
  return dmg;
}

export function killCreature(game, c, byPlayer) {
  if (c.dead) return;
  c.dead = true;
  c.deadAt = game.time;
  c.ridden = false;
  c.tameState = 'dead';
  bloodBurst(game, c.x, c.y, 18);

  const player = game.player;
  const xp = c.def.xp * (c.juvenile ? 0.4 : 1);
  if (byPlayer && !c.tamed) {
    addItem(player.inventory, 'hide', randInt(1, Math.max(2, Math.round(c.scale * 3))));
    if (c.def.diet === 'carnivore') addItem(player.inventory, 'meat_raw', randInt(1, Math.max(2, Math.round(c.scale * 3))));
    else addItem(player.inventory, 'meat_raw', randInt(1, 2));
    addXp(game, Math.round(xp), 'kill');
    game.ui.toast(`${c.def.name} killed · +${Math.round(xp)} XP`, 'good');
    game.ui.refreshAll();
  } else if (c.tamed) {
    game.ui.toast(`${c.name || c.def.name} has died.`, 'bad');
    if (game.player.riding === c) dismountForced(game);
  }
  game.ui.refreshRide?.();
}

function dismountForced(game) {
  const p = game.player;
  const mount = p.riding;
  p.riding = null;
  if (!mount) return;
  mount.ridden = false;
  mount.mode = 'idle';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    const nx = mount.x + Math.cos(a) * (mount.radius + 24);
    const ny = mount.y + Math.sin(a) * (mount.radius + 24);
    if (!isBlocked(game.world, nx, ny, 14)) { p.x = nx; p.y = ny; break; }
  }
}

export function hurtPlayer(game, amount, reason = 'a predator') {
  const p = game.player;
  if (p.isDead || p.stunT > 0) return;
  const dmg = Math.max(1, Math.round(amount));
  p.hp -= dmg;
  p.hitFlash = 0.25;
  addFloat(game, p.x, p.y - 26, `-${dmg}`, '#ff9a9a');
  bloodBurst(game, p.x, p.y, 5);
  if (p.hp <= 0) {
    p.hp = 0;
    p.isDead = true;
    game.deathReason = `Killed by ${reason}`;
    if (p.riding) { p.riding.ridden = false; p.riding.mode = 'follow'; p.riding = null; }
    game.ui.showDeath(game.deathReason);
  }
}

export function healCreature(game, c, amount) {
  if (!c || c.dead) return;
  c.hp = Math.min(c.hpMax, c.hp + amount);
  addFloat(game, c.x, c.y - c.radius - 12, `+${Math.round(amount)}`, '#9ff0b8');
}

export function healPlayer(game, amount) {
  const p = game.player;
  p.hp = Math.min(p.hpMax, p.hp + amount);
  addFloat(game, p.x, p.y - 30, `+${Math.round(amount)}`, '#9ff0b8');
}
