'use strict';
/* UI: HUD, menus, overlays, notifications. */

G.notify = function (text, color) {
  const box = document.getElementById('toasts');
  if (!box) return;
  const el = document.createElement('div');
  el.className = 'toast' + (color === '#ff8f70' || color === '#ffcdbf' ? ' warn' : (color === '#9fe0a0' ? ' good' : ''));
  el.textContent = text;
  box.appendChild(el);
  while (box.children.length > 5) box.removeChild(box.firstChild);
  setTimeout(() => {
    el.style.transition = 'opacity .4s';
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 420);
  }, 3600);
};

G.ui = {
  el: {},
  menu: null,
  cardsSig: '',
  compSig: '',
  refreshT: 0,
  resKeys: ['wood', 'stone', 'fiber', 'hide', 'meat', 'berries', 'arrows', 'bait'],
  resLabels: { wood: 'Wood', stone: 'Stone', fiber: 'Fiber', hide: 'Hide', meat: 'Meat', berries: 'Berries', arrows: 'Arrows', bait: 'Bait' },
  resColors: { wood: '#8a6a3a', stone: '#8c8f96', fiber: '#7ca85a', hide: '#b08a5c', meat: '#b04a3c', berries: '#8a58a8', arrows: '#c8c0a8', bait: '#c0645a' },
  buildOrder: ['campfire', 'hut', 'totem', 'wall', 'drying'],

  init() {
    const ids = ['hud', 'hpFill', 'hpNum', 'hungerFill', 'hungerNum', 'stamFill', 'stamNum', 'objective',
      'dayNum', 'phase', 'weatherChip', 'statusIcons', 'companionPanel', 'companionList', 'raidwarn',
      'resbar', 'weapons', 'prompt', 'hintline', 'menu', 'menuTitle', 'menuGrid', 'menuFoot',
      'startScreen', 'startBtn', 'death', 'deathCount', 'helpPanel', 'helpClose', 'menuClose'];
    for (const id of ids) this.el[id] = document.getElementById(id);

    // resource chips
    const rb = this.el.resbar;
    rb.innerHTML = '';
    this.resSpans = {};
    for (const k of this.resKeys) {
      const s = document.createElement('span');
      s.className = 'res zero';
      s.innerHTML = `<i style="background:${this.resColors[k]}"></i>${this.resLabels[k]} <b>0</b>`;
      rb.appendChild(s);
      this.resSpans[k] = s;
    }

    this.el.startBtn.addEventListener('click', () => {
      G.audio.start();
      G.state.started = true;
      this.el.startScreen.classList.add('hidden');
      this.el.hud.classList.remove('hidden');
      this.refreshPause();
      G.notify('You wake at the hearth. Gather wood and stone, then craft a spear (Q).', '#e8d9a0');
    });
    this.el.menuClose.addEventListener('click', () => this.toggleMenu(null));
    this.el.helpClose.addEventListener('click', () => { G.state.showHelp = false; this.refreshPause(); });

    G.state.paused = true;
    this.buildWeaponSlots();
  },

  refreshPause() {
    G.state.paused = !G.state.started || !!this.menu || !!G.state.showHelp;
  },

  buildWeaponSlots() {
    for (const el of this.el.weapons.querySelectorAll('.wslot')) {
      el.addEventListener('click', () => {
        const w = el.dataset.w;
        if (G.player.weapons[w]) G.player.equip = w;
      });
    }
  },

  toggleMenu(kind) {
    if (this.menu === kind) kind = null;
    this.menu = kind;
    if (!kind) {
      this.el.menu.classList.add('hidden');
      this.refreshPause();
      return;
    }
    G.mouse.down = false;
    this.el.menu.classList.remove('hidden');
    if (kind === 'craft') {
      this.el.menuTitle.textContent = 'Crafting';
      this.el.menuFoot.textContent = 'Click an item to craft it. Materials come from the valley — trees, boulders, bushes and kills.';
    } else {
      this.el.menuTitle.textContent = 'Build';
      this.el.menuFoot.textContent = 'Click to build in front of you. Open ground only — walls, huts and totems block movement.';
    }
    this.populateMenu();
    this.refreshPause();
  },

  populateMenu() {
    const grid = this.el.menuGrid;
    grid.innerHTML = '';
    if (this.menu === 'craft') {
      for (const r of G.RECIPES) {
        const owned = r.once && G.player.weapons[r.once];
        const ok = !owned && G.haveCost(r.cost);
        const b = document.createElement('button');
        b.className = 'card' + (ok ? '' : ' off');
        b.innerHTML = `<div class="cname">${r.name}</div><div class="cdesc">${r.desc}</div>
          <div class="ccost">${this.costText(r.cost)}</div>
          ${owned ? '<div class="cnote">Already crafted</div>' : ''}`;
        b.addEventListener('click', () => {
          if (G.craft(r)) this.populateMenu();
        });
        grid.appendChild(b);
      }
    } else {
      for (const k of this.buildOrder) {
        const cfg = G.BUILDINGS[k];
        const ok = G.haveCost(cfg.cost);
        const b = document.createElement('button');
        b.className = 'card' + (ok ? '' : ' off');
        b.innerHTML = `<div class="cname">${cfg.name}</div><div class="cdesc">${cfg.desc}</div>
          <div class="ccost">${this.costText(cfg.cost)}</div>`;
        b.addEventListener('click', () => {
          if (!G.haveCost(cfg.cost)) { G.notify('Not enough materials.', '#e0a060'); return; }
          if (G.build(k)) { this.toggleMenu(null); }
        });
        grid.appendChild(b);
      }
    }
  },

  costText(cost) {
    return Object.keys(cost).map(k => `${cost[k]} ${this.resLabels[k] || k}`).join(' · ');
  },

  updateHUD(dt) {
    const p = G.player, st = G.state;
    const set = (el, w) => { if (el) el.style.width = w + '%'; };
    set(this.el.hpFill, Math.max(0, p.hp / p.maxHp * 100));
    set(this.el.hungerFill, Math.max(0, p.hunger));
    set(this.el.stamFill, Math.max(0, p.stamina));
    this.el.hpNum.textContent = Math.max(0, Math.round(p.hp));
    this.el.hungerNum.textContent = Math.round(p.hunger);
    this.el.stamNum.textContent = Math.round(p.stamina);
    this.el.hpFill.style.background = p.hp < p.maxHp * 0.3
      ? 'linear-gradient(90deg,#7a1f16,#e04a34)' : '';

    this.el.dayNum.textContent = 'Day ' + st.day;
    const phaseNames = { day: 'Day', dusk: 'Dusk', night: 'Night', dawn: 'Dawn' };
    this.el.phase.textContent = phaseNames[st.phase] || '';
    const weatherNames = { clear: 'Clear', rain: 'Rain', storm: 'Storm', fog: 'Fog', snow: 'Snow' };
    this.el.weatherChip.textContent = weatherNames[st.weather] || '';

    // status pills
    const pills = [];
    if (p.cold > 0) pills.push(['FREEZING', 'cold']);
    if (p.hunger <= 0) pills.push(['STARVING', '']);
    else if (p.hunger < 20) pills.push(['HUNGRY', '']);
    if (p.inv.torch > 0) pills.push(['TORCH LIT', 'night']);
    if (G.creatures.some(c => c.raiding)) pills.push(['UNDER ATTACK', '']);
    const sig = pills.map(x => x[0]).join('|');
    if (sig !== this.pillsSig) {
      this.pillsSig = sig;
      this.el.statusIcons.innerHTML = pills.map(x => `<span class="status-pill ${x[1]}">${x[0]}</span>`).join('');
    }

    // resources
    for (const k of this.resKeys) {
      const v = p.inv[k] || 0;
      const sp = this.resSpans[k];
      sp.classList.toggle('zero', v === 0);
      const b = sp.querySelector('b');
      if (b.textContent !== String(v)) b.textContent = v;
    }

    // weapons
    for (const el of this.el.weapons.querySelectorAll('.wslot')) {
      const w = el.dataset.w;
      el.classList.toggle('locked', !p.weapons[w]);
      el.classList.toggle('active', p.equip === w);
    }

    // companions
    const pack = G.creatures.filter(c => c.tamed);
    const packSig = pack.map(c => c.name + Math.round(c.hp) + (c.downed ? 'd' : '')).join(',') + '|' + G.companionSlots();
    if (packSig !== this.compSig) {
      this.compSig = packSig;
      this.el.companionPanel.classList.toggle('hidden', pack.length === 0);
      let html = '';
      for (const c of pack) {
        const pct = Math.max(0, c.hp / c.maxHp * 100);
        html += `<div class="comp-row${c.downed ? ' down' : ''}"><span class="dot"></span>
          <span class="cname">${c.name}</span><span class="chp"><i style="width:${pct}%"></i></span></div>`;
      }
      if (pack.length) {
        html += `<div class="panel-title" style="margin:8px 0 0">PACK ${pack.length}/${G.companionSlots()}</div>`;
      }
      this.el.companionList.innerHTML = html;
    }

    // objective
    const obj = this.objectiveText();
    if (obj !== this.objSig) { this.objSig = obj; this.el.objective.textContent = obj; }

    // prompt
    let prompt = '';
    if (!this.menu && !G.state.showHelp) {
      const it = G.nearestInteractable(86);
      if (it) {
        if (it.kind === 'prop') {
          const P = { tree: 'Chop tree', rock: 'Mine boulder', bush: 'Gather bush' };
          prompt = P[it.obj.type] || 'Gather';
        } else if (it.kind === 'corpse') prompt = 'Harvest carcass';
        else if (it.kind === 'downed') prompt = `Revive ${it.obj.name} (needs 1 meat)`;
      }
      if (!prompt && G.state.phase !== 'day' && p.inv.torch === 0) prompt = 'Craft a torch (Q) to see in the dark';
    }
    if (prompt) {
      if (prompt !== this.promptSig) {
        this.promptSig = prompt;
        this.el.prompt.classList.remove('hidden');
        this.el.prompt.innerHTML = `<kbd>E</kbd>${prompt}`;
      }
    } else if (this.promptSig) {
      this.promptSig = '';
      this.el.prompt.classList.add('hidden');
    }

    // raid banner
    this.el.raidwarn.classList.toggle('hidden', !G.creatures.some(c => c.raiding));

    // death overlay
    const dead = p.dead;
    this.el.death.classList.toggle('hidden', !dead);
    if (dead) this.el.deathCount.textContent = Math.max(0, Math.ceil(p.respawn));

    // help
    this.el.helpPanel.classList.toggle('hidden', !G.state.showHelp);

    // refresh open menu affordability
    this.refreshT -= dt;
    if (this.menu && this.refreshT <= 0) {
      this.refreshT = 0.4;
      const sig = this.menu + Object.values(p.inv).join(',') + Object.values(p.weapons).join(',');
      if (sig !== this.cardsSig) { this.cardsSig = sig; this.populateMenu(); }
    }
  },

  objectiveText() {
    const p = G.player;
    if (!p.weapons.spear) return 'Craft a flint spear — gather wood, stone & fiber, then press Q.';
    if (!G.creatures.some(c => c.tamed)) return 'Craft bait (1 meat + 1 berry), drop it with B, and tame a predator.';
    if (G.world.buildings.filter(b => b.type === 'hut').length === 0) return 'Build a hut (V) to grow the village and raise your health.';
    if (G.creatures.filter(c => c.tamed).length >= G.companionSlots()) return 'Raise a totem (V) to expand your pack.';
    if (!G.creatures.some(c => c.tamed && c.downed) && G.world.buildings.filter(b => b.type === 'drying').length === 0) return 'Build a drying rack (V) — every carcass yields more meat.';
    return 'Defend the village. Night raids come — keep the fire fed and the pack close.';
  },

  drawOverlays(ctx) {
    const p = G.player;
    if (this.menu || G.state.showHelp) return;
    // crosshair
    const mx = G.mouse.sx, my = G.mouse.sy;
    ctx.save();
    ctx.strokeStyle = 'rgba(240,230,207,0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(mx, my, 8, 0, G.TAU); ctx.stroke();
    ctx.fillStyle = 'rgba(240,230,207,0.8)';
    ctx.beginPath(); ctx.arc(mx, my, 1.6, 0, G.TAU); ctx.fill();

    // target highlight under cursor
    const wm = G.screenToWorld(mx, my);
    let best = null, bd = 44 * 44;
    for (const c of G.creatures) {
      if (c.dead) continue;
      const d = G.dist2(c.x, c.y, wm.x, wm.y);
      if (d < bd) { bd = d; best = c; }
    }
    if (best) {
      ctx.strokeStyle = best.tamed ? 'rgba(130,220,230,0.8)' : 'rgba(255,150,110,0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(best.x - (G.cam.x - G.W / 2), best.y - (G.cam.y - G.H / 2), best.r * 1.5, 0, G.TAU);
      ctx.stroke();
    }
    ctx.restore();

    // low health vignette
    if (!p.dead && p.hp < p.maxHp * 0.32) {
      const a = (0.18 + Math.sin(G.time * 5) * 0.07) * (1 - p.hp / (p.maxHp * 0.32));
      const g = ctx.createRadialGradient(G.W / 2, G.H / 2, Math.min(G.W, G.H) * 0.3, G.W / 2, G.H / 2, Math.max(G.W, G.H) * 0.7);
      g.addColorStop(0, 'rgba(120,10,10,0)');
      g.addColorStop(1, `rgba(120,10,10,${Math.max(0.1, a)})`);
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, G.W, G.H);
    }
  }
};
