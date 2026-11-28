// Creature spawning, AI and mounted control.
import { SPECIES } from '../data/creatures.js';
import { NODES, ITEMS } from '../data/items.js';
import {
  clamp, dist, dist2, angleTo, normAngle, approachAngle, rand, chance, pick, TAU,
} from '../core/utils.js';
import { moveCircle } from '../core/physics.js';
import { nodesNear, isBlocked } from '../world/world.js';
import { damageCreature, hurtPlayer } from '../systems/combat.js';
import { updateTaming, tamingStatus } from '../systems/taming.js';
import { addItem } from '../systems/inventory.js';
import { spawnProjectile } from './projectile.js';
import { addFloat, burst } from '../systems/effects.js';

let nextId = 1;
export const MODES = ['follow', 'guard', 'gather', 'idle'];

export function spawnCreature(game, speciesId, x, y, opts = {}) {
  const def = SPECIES[speciesId];
  if (!def) throw new Error('Unknown species ' + speciesId);
  const c = {
    id: nextId++,
    species: speciesId,
    def,
    x, y, vx: 0, vy: 0,
    dir: rand(-Math.PI, Math.PI),
    radius: def.radius,
    scale: def.scale,
    hp: def.hp, hpMax: def.hp,
    stam: def.runSpeed, stamMax: def.runSpeed,
    torpor: 0, torporMax: def.torporMax,
    tameState: 'wild', tamed: false, tameProgress: 0,
    ai: 'idle', aiTimer: rand(0.4, 2.4),
    wanderDir: rand(-Math.PI, Math.PI),
    atkCd: 0, spitCd: rand(2, 5), feedCd: 0, passiveCd: 0,
    flash: 0, lunge: 0, hitFlash: 0,
    dead: false, deadAt: 0,
    walkT: rand(0, 10),
    aggro: 0,
    attacker: null,
    mode: 'follow',
    home: { x, y },
    inv: {},
    saddle: false, ridden: false,
    juvenile: !!opts.juvenile,
    growT: opts.juvenile ? 200 : 0,
    name: opts.name ?? null,
    isPlayer: false,
    lastHitAt: -99,
  };
  if (c.juvenile) c.scale = def.scale * 0.55;
  game.creatures.push(c);
  return c;
}

export function updateCreature(game, c, dt) {
  if (c.dead) return;
  c.flash = Math.max(0, c.flash - dt);
  c.hitFlash = Math.max(0, c.hitFlash - dt);
  c.lunge = Math.max(0, c.lunge - dt);
  c.atkCd = Math.max(0, c.atkCd - dt);
  c.spitCd = Math.max(0, c.spitCd - dt);

  updateTaming(game, c, dt);

  if (c.ridden) { updateRidden(game, c, dt); return; }
  if (c.tameState === 'knocked') { c.vx = 0; c.vy = 0; return; }
  if (c.tamed) tamedAI(game, c, dt);
  else wildAI(game, c, dt);

  if (Math.abs(c.vx) + Math.abs(c.vy) > 20) c.walkT += dt * 2.4;
}

// ---------------------------------------------------------------- wild AI
function wildAI(game, c, dt) {
  const p = game.player;
  const temp = c.def.temperament;
  c.aiTimer -= dt;
  if (c.aggro > 0) c.aggro -= dt;

  if (temp === 'aggressive') {
    const t = nearestHostile(game, c, c.def.scale > 1.4 ? 520 : 380);
    if (t) {
      const d = dist(c.x, c.y, t.x, t.y);
      if (d > c.def.reach + (t.radius ?? 14)) {
        stepToward(game, c, t.x, t.y, c.def.runSpeed, dt);
        c.ai = 'chase';
      } else {
        faceToward(c, t.x, t.y, dt);
        c.ai = 'attack';
        attackTarget(game, c, t);
      }
      maybeSpit(game, c, t, d);
      return;
    }
  } else if (temp === 'neutral' && c.aggro > 0) {
    const t = resolveGrudge(game, c);
    if (t) {
      const d = dist(c.x, c.y, t.x, t.y);
      if (d > c.def.reach + (t.radius ?? 14)) {
        stepToward(game, c, t.x, t.y, c.def.runSpeed, dt);
        c.ai = 'chase';
      } else {
        faceToward(c, t.x, t.y, dt);
        c.ai = 'attack';
        attackTarget(game, c, t);
      }
      return;
    }
  } else if (temp === 'skittish' && !p.isDead) {
    const d = dist(c.x, c.y, p.x, p.y);
    if (d < 250) {
      const a = angleTo(p.x, p.y, c.x, c.y);
      stepToward(game, c, c.x + Math.cos(a) * 200, c.y + Math.sin(a) * 200, c.def.runSpeed, dt);
      c.ai = 'flee';
      return;
    }
  }

  // Idle / wander
  if (c.aiTimer <= 0) {
    c.aiTimer = rand(1.8, 5.5);
    c.wanderDir = rand(-Math.PI, Math.PI);
    c.wandering = chance(0.65);
  }
  if (c.wandering) {
    stepToward(game, c, c.x + Math.cos(c.wanderDir) * 120, c.y + Math.sin(c.wanderDir) * 120, c.def.speed, dt);
    c.ai = 'wander';
  } else {
    c.vx = 0; c.vy = 0;
    c.ai = 'idle';
  }
}

function maybeSpit(game, c, target, d) {
  if (!c.def.spit || c.spitCd > 0 || d > 340 || d < 70) return;
  c.spitCd = rand(3.5, 5.5);
  const a = angleTo(c.x, c.y, target.x, target.y);
  spawnProjectile(game, {
    x: c.x + Math.cos(a) * c.radius,
    y: c.y + Math.sin(a) * c.radius - 8,
    vx: Math.cos(a) * 300, vy: Math.sin(a) * 300,
    damage: 6, torporFrac: 0.18, owner: 'creature', kind: 'spit', life: 1.6, radius: 6,
  });
  addFloat(game, c.x, c.y - c.radius - 16, 'spit!', '#c7e88a', 0.7);
}

function resolveGrudge(game, c) {
  if (c.attacker === 'player') {
    const p = game.player;
    return p.isDead ? null : { isPlayer: true, ref: p, x: p.x, y: p.y, radius: 14 };
  }
  if (c.attacker && !c.attacker.dead) {
    return { ref: c.attacker, x: c.attacker.x, y: c.attacker.y, radius: c.attacker.radius };
  }
  return null;
}

export function nearestHostile(game, c, range) {
  const p = game.player;
  let best = null, bestD = range * range;
  if (!p.isDead) {
    const d = dist2(c.x, c.y, p.x, p.y);
    if (d < bestD) { bestD = d; best = { isPlayer: true, ref: p, x: p.x, y: p.y, radius: 14 }; }
  }
  for (const o of game.creatures) {
    if (o.dead || !o.tamed) continue;
    const d = dist2(c.x, c.y, o.x, o.y);
    if (d < bestD) { bestD = d; best = { ref: o, x: o.x, y: o.y, radius: o.radius }; }
  }
  return best;
}

function nearestWildFoe(game, c, range) {
  let best = null, bestD = range * range;
  for (const o of game.creatures) {
    if (o.dead || o.tamed || o.tameState === 'knocked') continue;
    if (o.def.temperament !== 'aggressive' && o.aggro <= 0) continue;
    const d = dist2(c.x, c.y, o.x, o.y);
    if (d < bestD) { bestD = d; best = o; }
  }
  return best;
}

function attackTarget(game, c, target) {
  if (c.atkCd > 0) return;
  c.atkCd = c.tamed ? 1.35 : rand(1.3, 1.9);
  c.lunge = 0.18;
  const dmg = c.def.damage * (c.tamed ? 1.25 : 1) * (c.juvenile ? 0.5 : 1);
  burst(game, target.x, target.y, '#ff9a9a', 5, 90, 0.35);
  if (target.isPlayer) hurtPlayer(game, dmg, c.def.name);
  else damageCreature(game, target.ref, dmg, { attacker: c });
}

// --------------------------------------------------------------- tamed AI
function tamedAI(game, c, dt) {
  const p = game.player;
  const foe = nearestWildFoe(game, c, c.mode === 'guard' ? 540 : 330);
  if (foe && !p.isDead) {
    const d = dist(c.x, c.y, foe.x, foe.y);
    if (d > c.def.reach + foe.radius) {
      stepToward(game, c, foe.x, foe.y, c.def.runSpeed * 0.9, dt);
      c.ai = 'chase';
    } else {
      faceToward(c, foe.x, foe.y, dt);
      c.ai = 'attack';
      attackTarget(game, c, { ref: foe, x: foe.x, y: foe.y, radius: foe.radius });
    }
    return;
  }

  if (c.mode === 'follow') {
    const d = dist(c.x, c.y, p.x, p.y);
    if (d > 1800) {
      c.x = p.x + rand(-60, 60);
      c.y = p.y + rand(-60, 60);
    } else if (d > 200) {
      stepToward(game, c, p.x, p.y, c.def.runSpeed * 0.85, dt);
      c.ai = 'follow';
    } else { c.vx = 0; c.vy = 0; c.ai = 'idle'; }
  } else if (c.mode === 'guard') {
    const d = dist(c.x, c.y, c.home.x, c.home.y);
    if (d > 140) stepToward(game, c, c.home.x, c.home.y, c.def.speed * 1.3, dt);
    else { c.vx = 0; c.vy = 0; c.ai = 'guard'; }
  } else if (c.mode === 'gather') {
    gatherAI(game, c, dt);
  } else {
    c.vx = 0; c.vy = 0; c.ai = 'idle';
  }
}

function gatherAI(game, c, dt) {
  if (c.gatherTarget && (!c.gatherTarget.active || dist2(c.x, c.y, c.gatherTarget.x, c.gatherTarget.y) > 900 * 900)) {
    c.gatherTarget = null;
  }
  if (!c.gatherTarget) {
    const nodes = nodesNear(game.world, c.x, c.y, 700);
    if (nodes.length) c.gatherTarget = pick(nodes);
  }
  if (!c.gatherTarget) {
    const p = game.player;
    if (dist(c.x, c.y, p.x, p.y) > 240) stepToward(game, c, p.x, p.y, c.def.speed, dt);
    c.ai = 'gather';
    return;
  }
  const n = c.gatherTarget;
  const d = dist(c.x, c.y, n.x, n.y);
  if (d > c.def.reach + n.radius * 0.6) {
    stepToward(game, c, n.x, n.y, c.def.runSpeed * 0.7, dt);
    c.ai = 'gather';
    return;
  }
  c.vx = 0; c.vy = 0;
  c.ai = 'gather';
  faceToward(c, n.x, n.y, dt);
  c.gatherCd = Math.max(0, (c.gatherCd || 0) - dt);
  if (c.gatherCd > 0) return;
  c.gatherCd = 2.2;
  const def = NODES[n.kind];
  n.hp -= 40;
  n.hitFlash = 0.15;
  burst(game, n.x, n.y - 10, n.kind === 'rock' ? '#c9c1b0' : '#8fd06a', 5, 80, 0.5);
  for (const [res, base] of Object.entries(def.yields)) {
    const amt = Math.max(0, Math.round(base * (0.6 + Math.random() * 0.5)));
    if (amt > 0) addItem(c.inv, res, amt);
  }
  if (n.hp <= 0) {
    n.active = false;
    n.respawnAt = game.time + def.respawn;
    c.gatherTarget = null;
  }
}

// ------------------------------------------------------------ movement
function stepToward(game, c, tx, ty, speed, dt) {
  const a = angleTo(c.x, c.y, tx, ty);
  c.dir = approachAngle(c.dir, a, 7 * dt);
  const vx = Math.cos(a) * speed;
  const vy = Math.sin(a) * speed;
  moveCircle(game.world, c, vx * dt, vy * dt, c.radius * 0.75);
  c.vx = vx; c.vy = vy;
}

function faceToward(c, tx, ty, dt) {
  c.dir = approachAngle(c.dir, angleTo(c.x, c.y, tx, ty), 9 * dt);
}

// --------------------------------------------------------------- riding
export function mountCreature(game, c) {
  const p = game.player;
  if (!c || !c.tamed || c.dead) return false;
  if (!c.def.rideable) { game.ui.toast(`${c.def.name} cannot be ridden.`, 'warn'); return false; }
  if (!c.saddle) { game.ui.toast(`${c.name} needs a Hide Saddle — craft one, then press E.`, 'warn'); return false; }
  p.riding = c;
  c.ridden = true;
  c.mode = 'ridden';
  c.ai = 'ridden';
  game.ui.toast(`Riding ${c.name}. LMB to bite, E to dismount.`, 'good');
  game.ui.refreshAll();
  return true;
}

export function trySaddle(game, c) {
  const p = game.player;
  if (!c || !c.tamed || c.dead || c.saddle) return false;
  if (!c.def.rideable) return false;
  if (!p.inventory.saddle_hide) {
    game.ui.toast('You need a Hide Saddle in your inventory.', 'warn');
    return false;
  }
  p.inventory.saddle_hide--;
  if (p.inventory.saddle_hide <= 0) delete p.inventory.saddle_hide;
  c.saddle = true;
  game.ui.toast(`Saddled ${c.name || c.def.name}. Press E to ride.`, 'good');
  game.ui.refreshAll();
  return true;
}

export function dismountCreature(game) {
  const p = game.player;
  const c = p.riding;
  if (!c) return;
  c.ridden = false;
  c.mode = 'follow';
  c.ai = 'idle';
  p.riding = null;
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * TAU;
    const nx = c.x + Math.cos(a) * (c.radius + 22);
    const ny = c.y + Math.sin(a) * (c.radius + 22);
    if (!isBlocked(game.world, nx, ny, 14)) { p.x = nx; p.y = ny; break; }
  }
  game.ui.refreshAll();
}

function updateRidden(game, c, dt) {
  const p = game.player;
  const keys = game.input.keys;
  let ax = (keys.d || keys.arrowright ? 1 : 0) - (keys.a || keys.arrowleft ? 1 : 0);
  let ay = (keys.s || keys.arrowdown ? 1 : 0) - (keys.w || keys.arrowup ? 1 : 0);
  const mag = Math.hypot(ax, ay);
  const wantSprint = !!keys.shift && c.stam > 1 && mag > 0;
  const speed = c.def.runSpeed * (wantSprint ? 1.12 : 0.8) * (c.juvenile ? 0.6 : 1);

  if (mag > 0) {
    ax /= mag; ay /= mag;
    moveCircle(game.world, c, ax * speed * dt, ay * speed * dt, c.radius * 0.8);
    c.vx = ax * speed; c.vy = ay * speed;
  } else {
    c.vx = 0; c.vy = 0;
  }
  c.stam = clamp(c.stam + (wantSprint ? -22 : 16) * dt, 0, c.stamMax);

  const m = game.input.mouseWorld;
  c.dir = approachAngle(c.dir, angleTo(c.x, c.y, m.x, m.y), 10 * dt);
  p.x = c.x - Math.cos(c.dir) * c.radius * 0.15;
  p.y = c.y - Math.sin(c.dir) * c.radius * 0.15 - c.radius * 0.55;
  p.dir = c.dir;
  c.walkT += mag > 0 ? dt * 3 : 0;
}

export function dinoBite(game, c) {
  if (!c || c.dead || c.atkCd > 0.35) return;
  c.atkCd = Math.max(c.atkCd, 0.9);
  c.lunge = 0.18;
  const reach = c.def.reach * 1.1;
  const ax = c.x + Math.cos(c.dir) * reach * 0.6;
  const ay = c.y + Math.sin(c.dir) * reach * 0.6;
  let hitAny = false;
  for (const o of game.creatures) {
    if (o.dead || o.tamed || o === c) continue;
    if (dist2(ax, ay, o.x, o.y) > (reach * 0.7 + o.radius) ** 2) continue;
    damageCreature(game, o, c.def.damage * 1.4, { byPlayer: true });
    hitAny = true;
  }
  burst(game, ax, ay, '#ffdca8', hitAny ? 8 : 4, 110, 0.35);
}

// -------------------------------------------------------------- helpers
export function nearestTamed(game, x, y, range = 200) {
  let best = null, bestD = range * range;
  for (const c of game.creatures) {
    if (!c.tamed || c.dead) continue;
    const d = dist2(x, y, c.x, c.y);
    if (d < bestD) { bestD = d; best = c; }
  }
  return best;
}

export function nearestCreature(game, x, y, range = 160, filter = null) {
  let best = null, bestD = range * range;
  for (const c of game.creatures) {
    if (c.dead) continue;
    if (filter && !filter(c)) continue;
    const d = dist2(x, y, c.x, c.y);
    if (d < bestD) { bestD = d; best = c; }
  }
  return best;
}

export function cycleMode(game, c) {
  if (!c || !c.tamed || c.dead) return;
  const i = MODES.indexOf(c.mode);
  c.mode = MODES[(i + 1) % MODES.length];
  if (c.mode === 'guard') c.home = { x: c.x, y: c.y };
  const labels = { follow: 'Following you', guard: 'Guarding here', gather: 'Gathering resources', idle: 'Standing by' };
  game.ui.toast(`${c.name}: ${labels[c.mode]}`, 'good');
  game.ui.refreshAll();
}

export function transferDinoInventory(game, c) {
  const ids = Object.keys(c.inv).filter((k) => c.inv[k] > 0);
  if (!ids.length) { game.ui.toast(`${c.name} is empty.`, 'warn'); return; }
  for (const id of ids) {
    addItem(game.player.inventory, id, c.inv[id]);
    delete c.inv[id];
  }
  game.ui.toast(`Took ${ids.length} stacks from ${c.name}.`, 'good');
  game.ui.refreshAll();
}

export function cullCreatures(game) {
  for (let i = game.creatures.length - 1; i >= 0; i--) {
    const c = game.creatures[i];
    if (c.dead && game.time - c.deadAt > 25) game.creatures.splice(i, 1);
  }
}
