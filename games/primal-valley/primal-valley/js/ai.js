'use strict';
/* AI: wildlife, companions, rival tribe, raids. */

G.phaseAggro = function () {
  const st = G.state;
  let m = 1;
  if (st.phase === 'night') m *= 1.4;
  else if (st.phase === 'dusk' || st.phase === 'dawn') m *= 1.15;
  else m *= 0.85; // daylight: predators keep their distance from a waking camp
  if (st.weather === 'storm') m *= 1.25;
  else if (st.weather === 'fog') m *= 1.1;
  else if (st.weather === 'rain') m *= 0.85;
  return m;
};

function nudgeFree(c, base, maxStep) {
  for (let step = 30; step <= (maxStep || 150); step += 30) {
    for (let k = -3; k <= 3; k++) {
      const a = base + k * 0.35;
      const nx = c.x + Math.cos(a) * step, ny = c.y + Math.sin(a) * step;
      if (!G.blocked(nx, ny, c.r, c.swim)) { c.x = nx; c.y = ny; return true; }
    }
  }
  return false;
}

function steer(c, tx, ty, speed, dt, fixedTarget) {
  const dx = tx - c.x, dy = ty - c.y;
  const d = Math.hypot(dx, dy) || 1;
  c.vx = (dx / d) * speed;
  c.vy = (dy / d) * speed;
  c.angle = G.angleLerp(c.angle, Math.atan2(dy, dx), Math.min(1, dt * 9));
  // a fixed objective that is not getting closer means we are sliding along an obstacle
  if (fixedTarget) {
    if (c.progD == null) c.progD = d;
    c.progT = (c.progT || 0) + dt;
    if (c.progT > 2) {
      if (d > c.progD - 14) nudgeFree(c, Math.atan2(dy, dx), 120);
      c.progD = G.dist(c.x, c.y, tx, ty);
      c.progT = 0;
    }
  }
  if (G.moveEntity(c, c.vx * dt, c.vy * dt)) { c.stuck = 0; return; }
  // blocked by a tree or boulder: probe around it on a fixed side
  if (!c.side) c.side = Math.random() < 0.5 ? 1 : -1;
  const base = Math.atan2(dy, dx);
  for (const off of [0.7, -0.7, 1.2, -1.2, 1.8, -1.8, 2.4, -2.4]) {
    const a = base + off * c.side;
    if (G.moveEntity(c, Math.cos(a) * speed * dt, Math.sin(a) * speed * dt)) return;
  }
  c.stuck = (c.stuck || 0) + dt;
  if (c.stuck > 1.5) {
    // wedged in a thicket or a river bend: step to the nearest free ground ahead
    c.stuck = 0;
    c.side = -c.side;
    if (nudgeFree(c, base, 150)) return;
  }
}

function distTo(t, c) { return Math.hypot(t.x - c.x, t.y - c.y); }

function canHit(c, t, extra) {
  return distTo(t, c) < c.r + (t.r || 16) + (extra || 0);
}

G.updateCreatures = function (dt) {
  const p = G.player;
  for (const c of G.creatures) {
    if (c.dead) continue;
    c.anim += dt;
    if (c.atkCd > 0) c.atkCd -= dt;
    if (c.hurtFlash > 0) c.hurtFlash -= dt;
    if (c.enraged > 0 && !c.tamed) c.enraged -= dt;
    if (c.aggroT > 0) c.aggroT -= dt;
    if (c.downed) {
      c.downTimer -= dt;
      if (c.downTimer <= 0) { c.downed = false; c.hp = Math.round(c.maxHp * 0.35); c.state = 'follow'; }
      continue;
    }
    if (c.tamed) companionAI(c, dt);
    else if (c.human) tribeAI(c, dt);
    else wildAI(c, dt);
  }
  // reap dead wildlife
  for (let i = G.creatures.length - 1; i >= 0; i--) {
    if (G.creatures[i].dead) G.creatures.splice(i, 1);
  }
};

/* ---------------- wild animals ---------------- */
function wildAI(c, dt) {
  const s = G.SPECIES[c.kind];
  const p = G.player;
  if (c.lureCool > 0) c.lureCool -= dt;
  c.anim += dt * (Math.abs(c.vx) + Math.abs(c.vy)) * 0.004;

  // lured / eating at bait
  if (c.state === 'lured' && c.bait) {
    const b = c.bait;
    if (G.dist(b.x, b.y, c.x, c.y) < 36) {
      c.state = 'eat';
      c.vx = c.vy = 0;
    } else {
      // walk to the bait; slide around props instead of getting stuck
      const sp = s.speed * 0.8;
      const dx = b.x - c.x, dy = b.y - c.y, dd = Math.hypot(dx, dy) || 1;
      // a beast that cannot close the distance (cliff, river bank) gives up for a while
      if (c.lureBest === undefined || dd < c.lureBest - 12) { c.lureBest = dd; c.lureStall = 0; }
      else if ((c.lureStall = (c.lureStall || 0) + dt) > 16) {
        // unreachable bait (cliff, river bank): stop trying from this spot for a while
        b.claim = null;
        c.bait = null; c.state = 'wander'; c.lureBest = undefined; c.lureStall = 0; c.lureCool = 25;
        return;
      }
      c.angle = G.angleLerp(c.angle, Math.atan2(dy, dx), Math.min(1, dt * 9));
      c.vx = (dx / dd) * sp; c.vy = (dy / dd) * sp;
      const sx = c.vx * dt, sy = c.vy * dt;
      if (!G.blocked(c.x + sx, c.y + sy, c.r, c.swim)) {
        c.x += sx; c.y += sy;
      } else {
        // pick the open direction (45° steps) that closes the most ground
        const base = Math.atan2(dy, dx);
        let pick = null, pickD = dd;
        for (let i = 1; i < 8; i++) {
          const a2 = base + (i % 2 ? 1 : -1) * Math.ceil(i / 2) * (Math.PI / 4);
          const nx = c.x + Math.cos(a2) * sp * dt, ny = c.y + Math.sin(a2) * sp * dt;
          if (G.blocked(nx, ny, c.r, c.swim)) continue;
          const nd = Math.hypot(b.x - nx, b.y - ny);
          if (nd < pickD) { pickD = nd; pick = a2; }
        }
        if (pick !== null) { c.x += Math.cos(pick) * sp * dt; c.y += Math.sin(pick) * sp * dt; }
      }
      return;
    }
  }
  if (c.state === 'eat') {
    c.vx *= 0.8; c.vy *= 0.8;
    if (c.bait) c.angle = G.angleLerp(c.angle, Math.atan2(c.bait.y - c.y, c.bait.x - c.x), dt * 4);
    return;
  }
  // an animal working on a bait stays focused on it instead of hunting the player
  if (c.tameProgress > 0 && c.bait) {
    c.vx *= 0.9; c.vy *= 0.9;
    c.state = 'eat';
    return;
  }

  // threat detection
  const aggroR = (s.aggro || 0) * G.phaseAggro();
  let threat = null, td = 1e9;
  if (s.predator) {
    if (!p.dead && p.hp > 0) {
      const d = G.dist(c.x, c.y, p.x, p.y);
      if (d < aggroR) { threat = p; td = d; }
    }
    if (!threat) {
      for (const o of G.creatures) {
        if (o === c || o.dead || o.downed) continue;
        if (o.tamed) {
          const d = G.dist(c.x, c.y, o.x, o.y);
          if (d < aggroR * 0.8 && d < td) { threat = o; td = d; }
        }
      }
    }
  } else if (s.prey) {
    if (c.enraged > 0 && s.retaliate && c.attacker) { threat = c.attacker; td = 0; }
    else {
      const fleeFrom = [p];
      for (const o of G.creatures) {
        if (o.dead || o.downed) continue;
        if (o.tamed || (G.SPECIES[o.kind] && G.SPECIES[o.kind].predator)) fleeFrom.push(o);
      }
      for (const f of fleeFrom) {
        if (!f || f.hp <= 0) continue;
        const d = G.dist(c.x, c.y, f.x, f.y);
        const r = s.retaliate ? 90 : (c.kind === 'rabbit' ? 190 : 300);
        if (d < r && d < td) { threat = f; td = d; }
      }
    }
  }

  if (threat) {
    const isAttacker = threat === c.attacker && s.retaliate && c.enraged > 0;
    if (isAttacker || s.predator) {
      if (threat === p && !c.stalkWarn) {
        c.stalkWarn = 1;
        G.notify((s.name || 'A beast') + ' is stalking you — fight or run!', '#e07060');
        G.audio.tone(150, 0.35, 'sawtooth', 0.05, -80);
      }
      c.state = 'chase';
      c.target = threat;
      const hitRange = c.r + (threat.r || 14) + 6;
      if (td < hitRange && c.atkCd <= 0) {
        c.atkCd = 1.05;
        c.lunge = 1;
        if (threat === p) G.hurtPlayer(s.dmg, c);
        else G.hurtCreature(threat, s.dmg, c);
        G.audio.tone(120, 0.12, 'sawtooth', 0.03, -40);
      } else if (td >= hitRange * 0.85) {
        steer(c, threat.x, threat.y, s.speed * 1.03, dt);
        // pack morale: nearby wolves join a hunt
        if (s.pack && Math.random() < dt * 0.4) {
          for (const o of G.creatures) {
            if (o !== c && !o.dead && !o.tamed && o.kind === c.kind && G.dist(o.x, o.y, c.x, c.y) < 260 && !o.target) {
              o.target = threat; o.state = 'chase';
            }
          }
        }
      }
      return;
    } else {
      // flee
      c.state = 'flee';
      const ang = Math.atan2(c.y - threat.y, c.x - threat.x);
      const sp = s.speed * 1.18;
      c.vx = Math.cos(ang) * sp; c.vy = Math.sin(ang) * sp;
      c.angle = G.angleLerp(c.angle, ang, dt * 8);
      if (!G.moveEntity(c, c.vx * dt, c.vy * dt)) {
        const side = (Math.random() < 0.5 ? 1 : -1) * 1.2;
        G.moveEntity(c, Math.cos(ang + side) * sp * dt, Math.sin(ang + side) * sp * dt);
      }
      return;
    }
  }

  // relax / wander
  c.state = 'wander';
  c.stalkWarn = 0;
  c.target = null;
  c.wanderT -= dt;
  if (c.wanderT <= 0) {
    c.wanderT = G.rand(1.6, 4.5);
    const a = G.rand(0, G.TAU), d = G.rand(20, 170);
    c.wx = c.x + Math.cos(a) * d;
    c.wy = c.y + Math.sin(a) * d;
    if (G.blocked(c.wx, c.wy, c.r)) { c.wx = c.x; c.wy = c.y; }
  }
  const d = G.dist(c.x, c.y, c.wx, c.wy);
  if (d > 12) {
    steer(c, c.wx, c.wy, s.speed * 0.32, dt);
  } else {
    c.vx *= 0.75; c.vy *= 0.75;
  }
}

/* ---------------- companions ---------------- */
G.findEnemyFor = function (c, range) {
  const p = G.player;
  let best = null, bd = range * range;
  for (const o of G.creatures) {
    if (o === c || o.dead || o.downed || o.tamed) continue;
    const s = G.SPECIES[o.kind];
    if (!s) continue;
    const hostile = s.human || (s.predator && (o.target === p || o.enraged > 0 || o.state === 'chase'));
    if (!hostile) continue;
    // stay on a leash around the player instead of chasing across the valley
    if (G.dist(o.x, o.y, p.x, p.y) > 620) continue;
    const d = G.dist2(o.x, o.y, c.x, c.y);
    if (d < bd) { bd = d; best = o; }
  }
  return best;
};

function companionAI(c, dt) {
  const p = G.player;
  const s = G.SPECIES[c.kind];
  // heal near a campfire
  if (c.hp < c.maxHp) {
    const nearFire = G.world.buildings.some(b => b.type === 'campfire' && G.dist(b.x, b.y, c.x, c.y) < 190);
    if (nearFire) c.hp = Math.min(c.maxHp, c.hp + dt * 3.5);
  }
  if (c.target && (c.target.dead || c.target.downed)) c.target = null;
  if (!c.target && c.aggroT > 0) c.aggroT = 0;
  if (!c.target) c.target = G.findEnemyFor(c, c.aggroT > 0 ? 620 : 420);
  const t = c.target;
  if (t) {
    const d = G.dist(c.x, c.y, t.x, t.y);
    const reach = c.r + (t.r || 16) + 10;
    if (d > 1500) { c.target = null; }
    else if (d > reach) {
      c.state = 'hunt';
      steer(c, t.x, t.y, s.speed * 1.22, dt);
    } else if (c.atkCd <= 0) {
      c.atkCd = 0.85;
      c.lunge = 1;
      G.hurtCreature(t, s.dmg * 1.5 + 4, c);
      G.audio.tone(150, 0.1, 'sawtooth', 0.025, -40);
    }
    if (Math.abs(c.vx) + Math.abs(c.vy) > 10) c.anim += dt * 2;
    return;
  }
  // guard the camp / follow the player
  const followDist = 92;
  const d = G.dist(c.x, c.y, p.x, p.y);
  if (d > 1500) {
    const pos = G.findSpawnPos(p.x, p.y, 60, 120);
    if (pos) { c.x = pos.x; c.y = pos.y; }
  } else if (d > followDist) {
    c.state = 'follow';
    steer(c, p.x, p.y, Math.min(s.speed * 1.15, d * 2.2 + 40), dt);
    c.anim += dt * 3;
  } else {
    c.state = 'idle';
    // face same way as player when idle
    if (d < 40) c.angle = G.angleLerp(c.angle, p.angle, dt * 3);
    c.vx *= 0.8; c.vy *= 0.8;
  }
}

/* ---------------- rival tribe ---------------- */
function tribeAI(c, dt) {
  const p = G.player;
  const s = G.SPECIES.warrior;
  c.anim += dt * 2;

  if (c.raiding) {
    // pick closest target: player, companion, or village building
    let target = null, bd = 1e9;
    if (!p.dead && p.hp > 0) {
      const d = G.dist(c.x, c.y, p.x, p.y);
      if (d < 520 && d < bd) { bd = d; target = p; }
    }
    for (const o of G.creatures) {
      if (o.dead || o.downed || !o.tamed) continue;
      const d = G.dist(c.x, c.y, o.x, o.y);
      if (d < 400 && d < bd) { bd = d; target = o; }
    }
    if (!target) {
      for (const b of G.world.buildings) {
        const d = G.dist(c.x, c.y, b.x, b.y);
        if (d < 460 && d < bd) { bd = d; target = b; }
      }
    }
    if (target) {
      const reach = c.r + (target.r || 18) + 12;
      if (bd > reach) steer(c, target.x, target.y, s.speed, dt);
      else if (c.atkCd <= 0) {
        c.atkCd = 1.1;
        c.lunge = 1;
        if (target === p) G.hurtPlayer(s.dmg, c);
        else if (target.kind && G.SPECIES[target.kind]) G.hurtCreature(target, s.dmg, c);
        else G.hurtBuilding(target, 16);
        G.audio.tone(160, 0.1, 'square', 0.025, -50);
      }
      return;
    }
    const goal = c.goal || { x: G.world.campX, y: G.world.campY };
    if (G.dist(c.x, c.y, goal.x, goal.y) > 60) steer(c, goal.x, goal.y, s.speed, dt, true);
    else { c.vx *= 0.8; c.vy *= 0.8; }
    return;
  }

  // camp guard / patrol
  const home = c.camp;
  if (!home) { wildWanderHuman(c, dt, s); return; }
  const dHome = G.dist(c.x, c.y, home.x, home.y);
  let target = null, bd = 1e9;
  if (!p.dead && p.hp > 0) {
    const d = G.dist(c.x, c.y, p.x, p.y);
    if (d < 300) { target = p; bd = d; }
  }
  for (const o of G.creatures) {
    if (!o.tamed || o.dead || o.downed) continue;
    const d = G.dist(c.x, c.y, o.x, o.y);
    if (d < 260 && d < bd) { target = o; bd = d; }
  }
  if (target) {
    const reach = c.r + (target.r || 16) + 12;
    if (bd > reach) steer(c, target.x, target.y, s.speed, dt);
    else if (c.atkCd <= 0) {
      c.atkCd = 1.1; c.lunge = 1;
      if (target === p) G.hurtPlayer(s.dmg, c);
      else G.hurtCreature(target, s.dmg, c);
    }
    return;
  }
  if (dHome > 150) steer(c, home.x + Math.cos(c.wanderT) * 60, home.y + Math.sin(c.wanderT) * 60, s.speed * 0.6, dt);
  else wildWanderHuman(c, dt, s);
}

function wildWanderHuman(c, dt, s) {
  c.wanderT -= dt;
  if (c.wanderT <= 0) {
    c.wanderT = G.rand(2, 5);
    c.wx = c.x + G.rand(-90, 90);
    c.wy = c.y + G.rand(-90, 90);
  }
  const d = G.dist(c.x, c.y, c.wx, c.wy);
  if (d > 12) steer(c, c.wx, c.wy, s.speed * 0.35, dt);
  else { c.vx *= 0.8; c.vy *= 0.8; }
}

/* ---------------- raids ---------------- */
G.updateRaids = function (dt) {
  const night = G.state.phase === 'night';
  for (const camp of G.world.camps) {
    if (camp.raidTimer > 0) camp.raidTimer -= dt;
    if (camp.raiding) {
      const alive = G.creatures.filter(c => c.raiding && c.camp === camp && !c.dead);
      if (alive.length === 0) {
        camp.raiding = false;
        camp.raidTimer = G.rand(90, 140);
      }
      continue;
    }
    if (night && camp.raidTimer <= 0) G.startRaid(camp);
  }
};

G.startRaid = function (camp) {
  camp.raiding = true;
  const n = 3 + Math.min(2, Math.floor(G.state.day / 2));
  for (let i = 0; i < n; i++) {
    const a = G.rand(0, G.TAU);
    const x = camp.x + Math.cos(a) * G.rand(40, 90);
    const y = camp.y + Math.sin(a) * G.rand(40, 90);
    G.spawnCreature('warrior', x, y, { raiding: true, camp, goal: { x: G.world.campX, y: G.world.campY } });
  }
  G.notify(`${camp.name} raiders are coming for the village!`, '#ff8f70');
  G.audio.roar();
  G.state.raidAlert = 8;
};

G.hurtBuilding = function (b, dmg) {
  if (!b || b.hp <= 0) return;
  b.hp -= dmg;
  b.hitFlash = 0.15;
  G.particles.burst(b.x, b.y, '#8a6a3a', 5, 70);
  if (b.hp <= 0) {
    const idx = G.world.buildings.indexOf(b);
    if (idx >= 0) G.world.buildings.splice(idx, 1);
    if (b.type === 'totem') G.world.villageTotems = Math.max(0, G.world.villageTotems - 1);
    if (b.type === 'hut') G.world.villageHuts = Math.max(0, G.world.villageHuts - 1);
    G.particles.burst(b.x, b.y, '#c8b48a', 18, 160);
    G.notify(`${G.BUILDINGS[b.type].name} destroyed!`, '#ff8f70');
  }
};
