'use strict';
/* Entities: species, spawning, damage, corpses, bait, projectiles, particles. */
G.creatures = [];
G.projectiles = [];
G.corpses = [];
G.baits = [];
G.floaters = [];
G.spawnTimer = 0;

G.SPECIES = {
  rabbit: { name: 'Rabbit', r: 9, hp: 14, speed: 92, dmg: 0, prey: true, meat: 1, hide: 0, color: '#cfc3a8', aggro: 0, scale: 0.6 },
  deer: { name: 'Deer', r: 14, hp: 42, speed: 120, dmg: 0, prey: true, meat: 3, hide: 2, color: '#b07a48', aggro: 0, scale: 1 },
  boar: { name: 'Boar', r: 15, hp: 62, speed: 98, dmg: 14, prey: true, meat: 4, hide: 2, color: '#6b4a37', aggro: 120, retaliate: true, scale: 0.95 },
  wolf: { name: 'Wolf', r: 13, hp: 55, speed: 145, dmg: 10, predator: true, tameable: true, meat: 2, hide: 2, color: '#8e9099', aggro: 340, scale: 0.95, pack: true },
  lion: { name: 'Cave Lion', r: 18, hp: 120, speed: 130, dmg: 18, predator: true, tameable: true, meat: 4, hide: 3, color: '#c9a05c', aggro: 390, scale: 1.25 },
  sabre: { name: 'Sabretooth', r: 21, hp: 170, speed: 136, dmg: 24, predator: true, tameable: true, meat: 5, hide: 4, color: '#dcc48e', aggro: 440, scale: 1.35 },
  warrior: { name: 'Raider', r: 13, hp: 78, speed: 116, dmg: 12, human: true, hostile: true, meat: 0, hide: 1, color: '#a8443a', aggro: 440, scale: 1 }
};
G.BEAST_NAMES = ['Fang', 'Ash', 'Ember', 'Shadow', 'Storm', 'Bramble', 'Ghost', 'Talon', 'Runt', 'Flint', 'Dusk', 'Pebble'];

G.spawnCreature = function (kind, x, y, opts) {
  const s = G.SPECIES[kind];
  if (!s) return null;
  const c = {
    kind, x, y, r: s.r, hp: s.hp, maxHp: s.hp, scale: s.scale || 1,
    angle: G.rand(0, G.TAU), vx: 0, vy: 0,
    state: 'wander', target: null, atkCd: 0, wanderT: G.rand(0.5, 3), human: !!s.human, swim: !!s.human,
    wx: x, wy: y, enraged: 0, hurtFlash: 0, tamed: false, tameProgress: 0,
    owner: null, bait: null, name: null, dead: false, downed: false,
    downTimer: 0, raiding: false, goal: null, anim: G.rand(0, 10), aggroT: 0,
    airborne: 0
  };
  Object.assign(c, opts || {});
  if (c.tamed) { c.tameProgress = 1; if (!c.name) c.name = G.pick(G.BEAST_NAMES); }
  G.creatures.push(c);
  return c;
};

G.spawnInitialCreatures = function () {
  G.creatures.length = 0;
  const p = G.player;
  const kinds = ['deer', 'deer', 'deer', 'boar', 'boar', 'rabbit', 'rabbit', 'wolf', 'wolf', 'lion', 'sabre'];
  // big predators start beyond the village so the first morning is survivable
  const far = { wolf: 620, lion: 780, sabre: 780 };
  for (const k of kinds) {
    const pos = G.findSpawnPos(p.x, p.y, far[k] || 420, 1400);
    if (pos) G.spawnCreature(k, pos.x, pos.y);
    if (k === 'wolf' && pos && Math.random() < 0.6) G.spawnCreature('wolf', pos.x + 40, pos.y + 30);
  }
  // one lone tameable cub nearby to teach taming
  const pos = G.findSpawnPos(p.x, p.y, 300, 520);
  if (pos) {
    const w = G.spawnCreature('wolf', pos.x, pos.y);
    if (w) { w.tameProgress = 0; w.tutorial = true; }
  }
  // tribal warriors at each camp
  for (const camp of G.world.camps) {
    for (let i = 0; i < 3; i++) {
      const a = G.rand(0, G.TAU), d = G.rand(30, 110);
      G.spawnCreature('warrior', camp.x + Math.cos(a) * d, camp.y + Math.sin(a) * d, { home: camp, camp });
    }
  }
};

G.findSpawnPos = function (cx, cy, minD, maxD) {
  for (let i = 0; i < 40; i++) {
    const a = G.rand(0, G.TAU), d = G.rand(minD, maxD);
    const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d;
    if (!G.blocked(x, y, 18)) return { x, y };
  }
  return null;
};

/* ---------- damage ---------- */
G.hurtCreature = function (c, dmg, src, silent) {
  if (!c || c.dead) return;
  if (c.downed) return;
  dmg = Math.round(dmg);
  c.hp -= dmg;
  c.hurtFlash = 0.18;
  c.enraged = 7;
  if (src) {
    c.target = src;
    if (!c.tamed) c.attacker = src;
  }
  G.floaters.push({ x: c.x + G.rand(-8, 8), y: c.y - c.r - 10, text: dmg, color: '#ffd9a8', life: 0.85 });
  G.particles.burst(c.x, c.y, '#a8241f', 6, 110);
  if (!silent) G.audio.hit();
  if (c.hp <= 0) G.killCreature(c, src);
  else if (c.tamed) G.setCompanionTargetOnAttacker(c, src);
};

G.killCreature = function (c, src) {
  if (c.dead) return;
  const s = G.SPECIES[c.kind];
  if (c.tamed) {
    c.hp = 0; c.downed = true; c.state = 'downed'; c.downTimer = 40; c.vx = c.vy = 0;
    G.floaters.push({ x: c.x, y: c.y - 30, text: c.name + ' is down!', color: '#ff9b7a', life: 2.4 });
    return;
  }
  c.dead = true;
  G.particles.burst(c.x, c.y, '#8f2a22', 14, 150);
  if (s.meat > 0 || s.hide > 0) {
    G.corpses.push({
      x: c.x, y: c.y, kind: c.kind, meat: s.meat, hide: s.hide,
      timer: 90, harvested: false, r: c.r, angle: c.angle, scale: c.scale
    });
  }
  if (c.kind === 'warrior') {
    G.player.kills = (G.player.kills || 0) + 1;
    G.player.inv.fiber += 1;
    G.notify('Raider slain', '#d8b98a');
  }
  if (src === G.player) G.player.kills = (G.player.kills || 0) + 1;
};

G.setCompanionTargetOnAttacker = function (c, src) {
  if (!src || src === c) return;
  for (const o of G.creatures) {
    if (o.tamed && !o.downed && o !== c) { o.target = src; o.aggroT = 6; }
  }
};

/* ---------- corpses ---------- */
G.harvestCorpse = function (corpse, player) {
  if (corpse.harvested) return false;
  corpse.harvested = true;
  const nearRack = G.world.buildings.some(b => b.type === 'drying' && G.dist(b.x, b.y, corpse.x, corpse.y) < 260);
  const meat = corpse.meat + (nearRack ? 1 : 0);
  player.inv.meat += meat;
  player.inv.hide += corpse.hide;
  G.floaters.push({ x: corpse.x, y: corpse.y - 16, text: `+${meat} meat` + (corpse.hide ? ` +${corpse.hide} hide` : ''), color: '#f0c98a', life: 1.6 });
  G.audio.gather();
  return true;
};

G.updateCorpses = function (dt) {
  for (let i = G.corpses.length - 1; i >= 0; i--) {
    const c = G.corpses[i];
    c.timer -= dt;
    if (c.timer <= 0) G.corpses.splice(i, 1);
  }
};

/* ---------- bait & taming ---------- */
G.dropBait = function (x, y) {
  if (G.player.inv.bait <= 0) { G.notify('No bait. Craft bait from meat + berries (Q).', '#e0a060'); return; }
  if (G.isWater(x, y)) { G.notify('Bait must be on land.', '#e0a060'); return; }
  G.player.inv.bait--;
  G.baits.push({ x, y, timer: 45, taken: false, progress: 0, claim: null, anim: 0, age: 0, warned: false });
  G.audio.tone(300, 0.1, 'triangle', 0.04, 60);
  G.notify('Bait placed — stay back and wait for a predator.', '#c8e0a8');
};

G.tamedCount = function () {
  return G.creatures.filter(c => c.tamed && !c.dead).length;
};
G.companionSlots = function () {
  return 2 + (G.world.villageTotems || 0);
};

G.updateBaits = function (dt) {
  const p = G.player;
  for (let i = G.baits.length - 1; i >= 0; i--) {
    const b = G.baits[i];
    b.timer -= dt;
    b.anim += dt;
    b.age = (b.age || 0) + dt;
    if (b.timer <= 0) {
      G.baits.splice(i, 1);
      for (const c of G.creatures) {
        if (c.bait !== b) continue;
        c.bait = null;
        c.tameProgress = c.tamed ? 1 : 0;
        if (c.state === 'eat') c.state = 'wander';
      }
      continue;
    }
    // lure nearest untamed predator
    if (!b.claim) {
      let best = null, bd = 700 * 700;
      for (const c of G.creatures) {
        if (c.dead || c.tamed || !G.SPECIES[c.kind].tameable || c.state === 'eat' || c.lureCool > 0) continue;
        if (c.enraged > 0) continue;
        const d = G.dist2(c.x, c.y, b.x, b.y);
        if (d < bd) { bd = d; best = c; }
      }
      if (best) {
        b.claim = best;
        best.bait = b;
        best.state = 'lured';
        best.lureBest = undefined;
        best.lureStall = 0;
        G.floaters.push({ x: best.x, y: best.y - 34, text: 'Sniffs the bait…', color: '#c8e0a8', life: 1.8 });
      } else if (!b.warned && b.age > 8) {
        b.warned = true;
        G.notify('Nothing smells the bait — find a wolf, lion or sabretooth first.', '#e0a060');
      }
    }
    const c = b.claim;
    if (c && !c.dead && !c.tamed) {
      if (c.state === 'eat') {
        b.taken = true;
        b.timer = Math.max(b.timer, 10); // the meal keeps the bait on the ground
        const near = G.dist(c.x, c.y, p.x, p.y) < 330;
        if (near && c.enraged <= 0 && G.tamedCount() < G.companionSlots() + 1) {
          c.tameProgress = Math.min(1, c.tameProgress + dt * 0.26);
          if (c.tameProgress >= 1) G.tameCreature(c, b);
        }
        if (c.tameProgress > 0 && c.tameProgress < 1 && Math.random() < dt * 2) {
          G.particles.burst(c.x + G.rand(-10, 10), c.y - 20, '#f0d59a', 2, 30);
        }
      }
    } else if (c && c.tamed) {
      b.timer = Math.min(b.timer, 0.1);
    }
  }
};

G.tameCreature = function (c, bait) {
  c.tamed = true;
  c.swim = true;
  c.tameProgress = 1;
  c.state = 'follow';
  c.name = c.name || G.pick(G.BEAST_NAMES);
  c.enraged = 0;
  c.hp = c.maxHp;
  c.owner = 'player';
  if (c.bait) { c.bait = null; }
  if (bait) { bait.claim = null; bait.timer = Math.min(bait.timer, 0.05); }
  G.player.tamed = (G.player.tamed || 0) + 1;
  G.audio.tame();
  G.notify(`${G.SPECIES[c.kind].name} tamed — ${c.name} joins your pack!`, '#9fe0a0');
  G.particles.burst(c.x, c.y - 18, '#ffe9a8', 22, 160);
  G.floaters.push({ x: c.x, y: c.y - 40, text: `${c.name} is yours`, color: '#ffe9a8', life: 2.6 });
};

G.reviveCompanion = function (c, player) {
  if (!c.downed) return false;
  if (player.inv.meat < 1) { G.notify('You need 1 meat to revive ' + c.name, '#e0a060'); return false; }
  player.inv.meat--;
  c.downed = false;
  c.dead = false;
  c.hp = Math.round(c.maxHp * 0.5);
  c.state = 'follow';
  c.downTimer = 0;
  G.audio.tame();
  G.notify(`${c.name} is back on their feet.`, '#9fe0a0');
  return true;
};

/* ---------- projectiles ---------- */
G.fireArrow = function (x, y, angle, dmg, owner) {
  G.projectiles.push({
    x, y, vx: Math.cos(angle) * 780, vy: Math.sin(angle) * 780,
    life: 1.1, dmg, owner, angle, stuck: false
  });
  G.audio.tone(520, 0.06, 'triangle', 0.025, -160);
};

G.updateProjectiles = function (dt) {
  for (let i = G.projectiles.length - 1; i >= 0; i--) {
    const a = G.projectiles[i];
    a.life -= dt;
    a.x += a.vx * dt; a.y += a.vy * dt;
    let hit = false;
    for (const c of G.creatures) {
      if (c.dead || c.downed || c === a.owner) continue;
      if (c.tamed) continue;
      if (G.dist2(c.x, c.y, a.x, a.y) < (c.r + 6) * (c.r + 6)) {
        G.hurtCreature(c, a.dmg, a.owner);
        hit = true; break;
      }
    }
    if (!hit && G.terrainSolid(a.x, a.y)) hit = true;
    if (a.life <= 0 || hit) {
      if (hit) G.particles.burst(a.x, a.y, '#d9c79a', 5, 60);
      G.projectiles.splice(i, 1);
    }
  }
};

/* ---------- particles & floating text ---------- */
G.particles = {
  list: [],
  burst(x, y, color, n, speed) {
    for (let i = 0; i < n; i++) {
      const a = G.rand(0, G.TAU), s = G.rand(speed * 0.3, speed);
      this.list.push({
        x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 30,
        life: G.rand(0.3, 0.8), maxLife: 0.8, color, size: G.rand(1.5, 3.4)
      });
    }
  },
  update(dt) {
    const l = this.list;
    for (let i = l.length - 1; i >= 0; i--) {
      const p = l[i];
      p.life -= dt;
      if (p.life <= 0) { l.splice(i, 1); continue; }
      p.x += p.vx * dt; p.y += p.vy * dt;
      p.vy += 210 * dt; p.vx *= 0.98;
    }
  }
};

G.updateFloaters = function (dt) {
  for (let i = G.floaters.length - 1; i >= 0; i--) {
    const f = G.floaters[i];
    f.life -= dt; f.y -= 24 * dt;
    if (f.life <= 0) G.floaters.splice(i, 1);
  }
};

/* ---------- population management ---------- */
G.updateSpawns = function (dt) {
  G.spawnTimer -= dt;
  const p = G.player;
  // despawn distant wild creatures (not raiders, not companions)
  for (let i = G.creatures.length - 1; i >= 0; i--) {
    const c = G.creatures[i];
    if (c.dead || c.tamed || c.raiding) continue;
    if (G.dist(c.x, c.y, p.x, p.y) > 2800) G.creatures.splice(i, 1);
  }
  if (G.spawnTimer > 0) return;
  G.spawnTimer = 3.5;
  let prey = 0, pred = 0;
  for (const c of G.creatures) {
    if (c.dead || c.tamed) continue;
    const s = G.SPECIES[c.kind];
    if (s.prey) prey++;
    else if (s.predator) pred++;
  }
  const nightBonus = G.state.phase === 'night' ? 4 : 0;
  const preyTarget = 22, predTarget = 7 + nightBonus;
  if (prey < preyTarget) {
    const k = G.pick(['deer', 'deer', 'rabbit', 'rabbit', 'boar']);
    const pos = G.findSpawnPos(p.x, p.y, 950, 1500);
    if (pos) G.spawnCreature(k, pos.x, pos.y);
  } else if (pred < predTarget) {
    const k = G.pick(['wolf', 'wolf', 'lion', 'sabre']);
    const pos = G.findSpawnPos(p.x, p.y, 1000, 1550);
    if (pos) {
      G.spawnCreature(k, pos.x, pos.y);
      if (k === 'wolf' && Math.random() < 0.5) {
        const p2 = G.findSpawnPos(pos.x, pos.y, 30, 90);
        if (p2) G.spawnCreature('wolf', p2.x, p2.y);
      }
    }
  }
};
