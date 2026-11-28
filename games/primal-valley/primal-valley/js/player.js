'use strict';
/* Player: movement, combat, gathering, crafting, building. */

G.WEAPONS = {
  club: { name: 'Bone Club', dmg: 24, range: 58, arc: 1.3, cd: 0.44, key: 'Digit1', melee: true },
  spear: { name: 'Flint Spear', dmg: 40, range: 92, arc: 0.8, cd: 0.62, key: 'Digit2', melee: true },
  bow: { name: 'Hunting Bow', dmg: 36, range: 900, arc: 0, cd: 0.8, key: 'Digit3', melee: false, ammo: 'arrows' }
};

G.RECIPES = [
  { id: 'spear', name: 'Flint Spear', cost: { wood: 4, stone: 3, fiber: 2 }, desc: 'Long reach, heavy damage. Equip with 2.', once: 'spear', icon: '🗡' },
  { id: 'bow', name: 'Hunting Bow', cost: { wood: 6, fiber: 4 }, desc: 'Ranged hunting weapon. Needs arrows. Equip with 3.', once: 'bow', icon: '🏹' },
  { id: 'arrows', name: 'Arrows ×5', cost: { wood: 2, stone: 1, fiber: 1 }, desc: 'Ammunition for the hunting bow.', give: { arrows: 5 }, icon: '➶' },
  { id: 'bait', name: 'Bait', cost: { meat: 1, berries: 1 }, desc: 'Drop with B to lure a wolf, lion or sabretooth — then tame it.', give: { bait: 1 }, icon: '🥩' },
  { id: 'torch', name: 'Torch', cost: { wood: 2, fiber: 2 }, desc: 'Carried light. Burns out at dawn.', give: { torch: 1 }, icon: '🔥' },
  { id: 'poultice', name: 'Healing Poultice', cost: { fiber: 3, berries: 2 }, desc: 'Restore 45 health immediately.', heal: 45, icon: '🌿' },
  { id: 'meal', name: 'Cooked Meal', cost: { meat: 2, fiber: 1 }, desc: 'Restore 55 hunger immediately.', hunger: 55, icon: '🍖' }
];

G.player = null;

G.createPlayer = function () {
  const p = {
    x: G.world.campX + 40, y: G.world.campY + 30, r: 11, angle: 0,
    hp: 100, maxHp: 100, hunger: 100, stamina: 100,
    speed: 178, vx: 0, vy: 0, moving: false, walkPhase: 0,
    inv: { wood: 0, stone: 0, fiber: 0, hide: 0, meat: 0, berries: 0, arrows: 0, bait: 0, torch: 0 },
    weapons: { club: true, spear: false, bow: false },
    equip: 'club', atkCd: 0, swing: 0, swingDir: 0, invuln: 0,
    hurtFlash: 0, dead: false, respawn: 0, kills: 0, tamed: 0,
    gatherCd: 0, cold: 0, attackTarget: null, lastAttacker: null, block: 0
  };
  G.player = p;
  return p;
};

G.haveCost = function (cost) {
  const inv = G.player.inv;
  for (const k in cost) if ((inv[k] || 0) < cost[k]) return false;
  return true;
};
G.payCost = function (cost) {
  for (const k in cost) G.player.inv[k] -= cost[k];
};

G.craft = function (recipe) {
  const p = G.player;
  if (recipe.once && p.weapons[recipe.once]) { G.notify('You already own that.', '#e0a060'); return false; }
  if (!G.haveCost(recipe.cost)) { G.notify('Not enough materials.', '#e0a060'); return false; }
  G.payCost(recipe.cost);
  if (recipe.give) for (const k in recipe.give) p.inv[k] = (p.inv[k] || 0) + recipe.give[k];
  if (recipe.once) { p.weapons[recipe.once] = true; p.equip = recipe.once; }
  if (recipe.heal) p.hp = Math.min(p.maxHp, p.hp + recipe.heal);
  if (recipe.hunger) p.hunger = Math.min(100, p.hunger + recipe.hunger);
  G.audio.craft();
  G.notify('Crafted: ' + recipe.name, '#d8e6b0');
  return true;
};

G.build = function (type) {
  const cfg = G.BUILDINGS[type];
  if (!G.haveCost(cfg.cost)) { G.notify('Not enough materials.', '#e0a060'); return false; }
  const a = G.player.angle;
  let x = G.player.x + Math.cos(a) * (70 + cfg.r);
  let y = G.player.y + Math.sin(a) * (70 + cfg.r);
  if (!G.canPlaceBuilding(x, y, type)) {
    G.notify('No room to build there — face open ground.', '#e0a060');
    return false;
  }
  G.payCost(cfg.cost);
  G.placeBuilding(type, x, y);
  G.notify(cfg.name + ' built.', '#d8e6b0');
  return true;
};

/* ---------- combat ---------- */
G.meleeSwing = function (x, y, angle, range, arc, dmg) {
  let hits = 0;
  for (const c of G.creatures) {
    if (c.dead || c.downed || c.tamed) continue;
    const d = G.dist(x, y, c.x, c.y);
    if (d > range + c.r) continue;
    let da = Math.atan2(c.y - y, c.x - x) - angle;
    da = ((da + Math.PI) % G.TAU + G.TAU) % G.TAU - Math.PI;
    if (Math.abs(da) <= arc / 2) {
      G.hurtCreature(c, dmg, G.player);
      G.partyAttack(c);
      hits++;
    }
  }
  // chop props with the weapon too
  G.propsNear(x, y, range + 20, p => {
    if (!p.alive || !p.solid) return false;
    const d = G.dist(x, y, p.x, p.y);
    if (d > range + p.r) return false;
    let da = Math.atan2(p.y - y, p.x - x) - angle;
    da = ((da + Math.PI) % G.TAU + G.TAU) % G.TAU - Math.PI;
    if (Math.abs(da) <= arc / 2) { G.harvestProp(p, G.player); hits++; }
    return false;
  });
  return hits;
};

G.partyAttack = function (target) {
  for (const c of G.creatures) {
    if (c.tamed && !c.downed && !c.dead && G.dist(c.x, c.y, G.player.x, G.player.y) < 700) {
      c.target = target; c.aggroT = 5;
    }
  }
};

G.playerAttack = function () {
  const p = G.player;
  if (p.dead) return;
  const w = G.WEAPONS[p.equip];
  if (p.atkCd > 0) return;
  p.angle = Math.atan2(G.mouse.y - p.y, G.mouse.x - p.x);
  if (!w.melee) {
    if ((p.inv[w.ammo] || 0) <= 0) { G.notify('No arrows — craft more (Q).', '#e0a060'); p.atkCd = 0.4; return; }
    p.inv[w.ammo]--;
    G.fireArrow(p.x + Math.cos(p.angle) * 16, p.y + Math.sin(p.angle) * 16, p.angle, w.dmg, p);
    p.atkCd = w.cd;
    p.swing = 0.16; p.swingDir = p.angle;
    return;
  }
  p.atkCd = w.cd;
  p.swing = 0.22; p.swingDir = p.angle;
  const dmg = w.dmg + (p.hunger < 20 ? -6 : 0);
  const hits = G.meleeSwing(p.x, p.y, p.angle, w.range, w.arc, dmg);
  G.audio.swing();
  if (hits) { G.state.shake = Math.max(G.state.shake, 3); }
};

G.hurtPlayer = function (dmg, src) {
  const p = G.player;
  if (p.dead || p.invuln > 0) return;
  p.hp -= dmg;
  p.invuln = 0.4;
  p.hurtFlash = 0.25;
  p.lastAttacker = src;
  G.state.shake = Math.max(G.state.shake, 6);
  G.audio.hurt();
  G.particles.burst(p.x, p.y, '#b03a2e', 6, 100);
  if (p.hp <= 0) {
    p.hp = 0; p.dead = true; p.respawn = 4.5;
    G.notify('You have fallen…', '#ff8f70');
    G.audio.tone(110, 0.8, 'sawtooth', 0.05, -60);
    for (const c of G.creatures) if (c.tamed) { c.target = null; }
  }
};

/* ---------- gathering / interact ---------- */
G.nearestInteractable = function (range) {
  const p = G.player;
  let best = null, bd = range * range, kind = null;
  G.propsNear(p.x, p.y, range + 30, prop => {
    if (!prop.alive) return false;
    const d = G.dist2(prop.x, prop.y, p.x, p.y);
    if (d < bd) { bd = d; best = prop; kind = 'prop'; }
    return false;
  });
  for (const c of G.corpses) {
    if (c.harvested) continue;
    const d = G.dist2(c.x, c.y, p.x, p.y);
    if (d < bd) { bd = d; best = c; kind = 'corpse'; }
  }
  for (const c of G.creatures) {
    if (!c.downed) continue;
    const d = G.dist2(c.x, c.y, p.x, p.y);
    if (d < bd * 1.1) { bd = d; best = c; kind = 'downed'; }
  }
  return best ? { obj: best, kind } : null;
};

G.doInteract = function () {
  const p = G.player;
  if (p.dead || p.gatherCd > 0) return;
  const it = G.nearestInteractable(86);
  if (!it) return;
  p.gatherCd = 0.34;
  p.angle = Math.atan2(it.obj.y - p.y, it.obj.x - p.x);
  if (it.kind === 'prop') {
    const out = G.harvestProp(it.obj, p);
    if (out) {
      G.audio.gather();
      G.floaters.push({
        x: it.obj.x, y: it.obj.y - 26,
        text: `+${out.n} ${out.res}` + (out.extra ? ` +${out.extra.n} ${out.extra.res}` : ''),
        color: '#e8dcc0', life: 1.1
      });
    }
  } else if (it.kind === 'corpse') {
    G.harvestCorpse(it.obj, p);
  } else if (it.kind === 'downed') {
    G.reviveCompanion(it.obj, p);
  }
};

G.eatFood = function () {
  const p = G.player;
  if (p.hunger > 96) { G.notify('Not hungry.', '#e0a060'); return; }
  if (p.inv.meat > 0) {
    p.inv.meat--; p.hunger = Math.min(100, p.hunger + 26); p.hp = Math.min(p.maxHp, p.hp + 4);
    G.notify('Ate raw meat (+26 food)', '#d8e6b0'); G.audio.eat();
  } else if (p.inv.berries > 0) {
    p.inv.berries--; p.hunger = Math.min(100, p.hunger + 11);
    G.notify('Ate berries (+11 food)', '#d8e6b0'); G.audio.eat();
  } else {
    G.notify('No food. Hunt animals or gather berries.', '#e0a060');
  }
};

G.commandCompanion = function () {
  const p = G.player;
  const tamed = G.creatures.filter(c => c.tamed && !c.downed);
  if (!tamed.length) { G.notify('No companions tamed yet.', '#e0a060'); return; }
  // nearest hostile to the cursor
  let best = null, bd = 700 * 700;
  for (const c of G.creatures) {
    if (c.dead || c.downed || c.tamed) continue;
    const d = G.dist2(c.x, c.y, G.mouse.x, G.mouse.y);
    if (d < bd) { bd = d; best = c; }
  }
  if (!best) { G.notify('Aim at a target, then press F.', '#e0a060'); return; }
  for (const c of tamed) { c.target = best; c.aggroT = 10; }
  G.notify('Pack attacks ' + (G.SPECIES[best.kind] ? G.SPECIES[best.kind].name : 'the enemy'), '#c8e0a8');
};

/* ---------- update ---------- */
G.updatePlayer = function (dt) {
  const p = G.player;
  if (p.dead) {
    p.respawn -= dt;
    if (p.respawn <= 0) G.respawnPlayer();
    return;
  }
  if (p.invuln > 0) p.invuln -= dt;
  if (p.atkCd > 0) p.atkCd -= dt;
  if (p.swing > 0) p.swing -= dt;
  if (p.gatherCd > 0) p.gatherCd -= dt;
  if (p.hurtFlash > 0) p.hurtFlash -= dt;
  if (p.block > 0) p.block -= dt;

  // hunger
  p.hunger = Math.max(0, p.hunger - dt * 0.28);
  if (p.hunger <= 0) {
    p.hp -= dt * 1.6;
    if (Math.random() < dt * 0.5) G.floaters.push({ x: p.x, y: p.y - 30, text: 'Starving!', color: '#ff9b7a', life: 1 });
    if (p.hp <= 0) { p.hp = 0; G.hurtPlayer(1, null); }
  }

  // movement
  let ax = 0, ay = 0;
  if (G.key('KeyW') || G.key('ArrowUp')) ay -= 1;
  if (G.key('KeyS') || G.key('ArrowDown')) ay += 1;
  if (G.key('KeyA') || G.key('ArrowLeft')) ax -= 1;
  if (G.key('KeyD') || G.key('ArrowRight')) ax += 1;
  const len = Math.hypot(ax, ay);
  const sprinting = (G.key('ShiftLeft') || G.key('ShiftRight')) && p.stamina > 2 && len > 0;
  if (len > 0) {
    ax /= len; ay /= len;
    p.moving = true;
    const speed = p.speed * (sprinting ? 1.5 : 1);
    const nx = p.x + ax * speed * dt, ny = p.y + ay * speed * dt;
    if (!G.blocked(nx, p.y, p.r)) p.x = nx;
    if (!G.blocked(p.x, ny, p.r)) p.y = ny;
    p.walkPhase += dt * (sprinting ? 15 : 10);
    if (!sprinting) p.angle = Math.atan2(G.mouse.y - p.y, G.mouse.x - p.x);
  } else {
    p.moving = false;
    p.angle = Math.atan2(G.mouse.y - p.y, G.mouse.x - p.x);
  }
  if (sprinting) {
    p.stamina = Math.max(0, p.stamina - dt * 20);
  } else {
    p.stamina = Math.min(100, p.stamina + dt * (p.hunger > 25 ? 14 : 6));
  }
  p.sprintF = sprinting;

  // mouse world position & attack
  const wm = G.cam ? G.screenToWorld(G.mouse.sx, G.mouse.sy) : { x: 0, y: 0 };
  G.mouse.x = wm.x; G.mouse.y = wm.y;
  if (G.mouse.down || G.mouse.pressed) G.playerAttack();

  // arctic cold: rainy nights away from fire
  const st = G.state;
  let nearFire = G.world.buildings.some(b => b.type === 'campfire' && G.dist(b.x, b.y, p.x, p.y) < 170);
  if (st.phase === 'night' && (st.weather === 'rain' || st.weather === 'storm') && !nearFire && p.inv.torch <= 0) {
    if (p.cold === 0) G.notify('You are freezing — find fire or a torch!', '#9fd0e8');
    p.cold = 1;
    p.hp -= dt * 1.1;
    if (p.hp <= 0) { p.hp = 0; G.hurtPlayer(1, null); }
  } else p.cold = 0;

  // torch burns out at dawn
  if (st.phase !== 'dawn') p.torchOut = false;
  if (p.inv.torch > 0 && st.phase === 'dawn' && !p.torchOut) {
    p.torchOut = true;
    p.inv.torch = 0;
    G.notify('Your torch burned out at sunrise.', '#e0a060');
  }
  if (st.phase !== 'dawn') p.torchOut = false;

  if (p.hp <= 0 && !p.dead) { p.hp = 0; p.dead = true; p.respawn = 4.5; }
  if (p.hp > p.maxHp) p.hp = p.maxHp;
};

G.respawnPlayer = function () {
  const p = G.player;
  p.dead = false; p.hp = 60; p.hunger = 60; p.stamina = 100;
  p.x = G.world.campX; p.y = G.world.campY + 40;
  p.invuln = 4; p.cold = 0;
  G.cam.x = p.x; G.cam.y = p.y;
  // raiders lose track for a moment
  for (const c of G.creatures) if (c.raiding) c.target = null;
  G.notify('You wake at the campfire, weaker but alive.', '#c8e0a8');
};
