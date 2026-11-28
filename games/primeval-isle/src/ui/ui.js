// DOM HUD: vitals, hotbar, inventory/engrams, taming, build menu, toasts.
import { ITEMS, isFood, itemName, itemIcon } from '../data/items.js';
import { ENGRAMS, engramCostText } from '../data/engrams.js';
import { count, listItems } from '../systems/inventory.js';
import { craft, craftable } from '../systems/crafting.js';
import { isUnlocked, unlockEngram, xpProgress } from '../systems/progression.js';
import { BUILD_DEFS, selectBuild, exitBuild } from '../systems/building.js';
import { feedTame, forceFeedNarco, preferredFoodName } from '../systems/taming.js';
import { eatItem } from '../entities/player.js';
import { clamp } from '../core/utils.js';

const $ = (id) => document.getElementById(id);

export function createUI(game) {
  const els = {
    hud: $('hud'),
    clock: $('clock'),
    levelbox: $('levelbox'),
    hotbar: $('hotbar'),
    prompt: $('prompt'),
    ammo: $('ammo-hint'),
    toasts: $('toasts'),
    taming: $('taming-panel'),
    ride: $('ride-panel'),
    panel: $('panel'),
    buildMenu: $('build-menu'),
    buildList: $('build-list'),
    invGrid: $('inv-grid'),
    craftList: $('craft-list'),
    engramPoints: $('engram-points'),
    death: $('death-screen'),
    deathReason: $('death-reason'),
    invView: $('inv-view'),
    craftView: $('craft-view'),
    start: $('start-screen'),
    minimap: $('minimap'),
  };

  let panelOpen = false;
  let panelTab = 'inv';
  let tamingTarget = null;
  let tamingTick = 0;
  let clockTick = 0;
  let promptTimer = 0;
  let lastPrompt = '';

  const ui = {
    toast(text, kind = '') {
      const d = document.createElement('div');
      d.className = 'toast ' + kind;
      d.textContent = text;
      els.toasts.appendChild(d);
      while (els.toasts.children.length > 4) els.toasts.firstChild.remove();
      setTimeout(() => { d.style.opacity = '0'; d.style.transition = 'opacity .4s'; }, 2600);
      setTimeout(() => d.remove(), 3100);
    },

    pushXp(amount, reason) {
      if (amount >= 10) ui.toast(`+${Math.round(amount)} XP${reason ? ' · ' + reason : ''}`, 'good');
      ui.refreshXp();
    },

    refreshAll() {
      ui.refreshVitals();
      ui.refreshXp();
      ui.refreshHotbar();
      ui.renderBuildMenu();
      if (panelOpen) ui.renderPanel();
      ui.refreshRide();
      ui.refreshTaming();
    },

    refreshVitals() {
      const p = game.player;
      const set = (key, val, max) => {
        const el = document.querySelector(`.vital[data-vital="${key}"] i`);
        const num = document.querySelector(`.vital[data-vital="${key}"] .vnum`);
        if (el) el.style.width = `${clamp((val / Math.max(1, max)) * 100, 0, 100)}%`;
        if (num) num.textContent = `${Math.round(val)}`;
      };
      set('health', p.hp, p.hpMax);
      set('stamina', p.stam, p.stamMax);
      set('hunger', p.hunger, 100);
      set('thirst', p.thirst, 100);
    },

    refreshXp() {
      const p = game.player;
      const prog = xpProgress(p);
      els.levelbox.innerHTML = `Lv <b>${p.level}</b> · <span class="xpwrap"><i style="width:${(prog.pct * 100).toFixed(1)}%"></i></span> · <span style="color:var(--gold)">${p.engramPoints} EP</span>`;
    },

    refreshClock() {
      const tod = game.timeOfDay;
      const hrs = Math.floor(tod * 24);
      const mins = Math.floor((tod * 24 % 1) * 60);
      const day = game.day;
      const icon = hrs >= 6 && hrs < 19 ? '☀' : '🌙';
      els.clock.textContent = `${icon} Day ${day} · ${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
    },

    refreshHotbar() {
      const p = game.player;
      els.hotbar.innerHTML = '';
      p.hotbar.forEach((id, i) => {
        const d = document.createElement('div');
        d.className = 'slot' + (i === p.selected ? ' sel' : '') + (id ? '' : ' empty');
        d.innerHTML = `<span class="num">${i + 1}</span>`;
        if (id) {
          const n = count(p.inventory, id);
          d.innerHTML += `<span>${itemIcon(id)}</span><span class="cnt">${n || ''}</span>`;
          d.title = itemName(id);
        }
        d.onclick = () => { game.selectSlot(i); };
        els.hotbar.appendChild(d);
      });
      const sel = p.hotbar[p.selected];
      if (sel === 'bow') {
        const ammo = p.bowAmmo;
        els.ammo.textContent = `${ITEMS[ammo].name} ×${count(p.inventory, ammo)} — X to swap`;
      } else {
        els.ammo.textContent = '';
      }
    },

    refreshRide() {
      const c = game.player.riding;
      if (!c) { els.ride.classList.add('hidden'); return; }
      els.ride.classList.remove('hidden');
      els.ride.innerHTML = `
        <div class="rname">🦖 Riding <b>${c.name}</b> · ${c.def.name}</div>
        <div class="rbar"><i style="width:${(c.hp / c.hpMax) * 100}%"></i></div>
        <div class="rbar stam"><i style="width:${(c.stam / c.stamMax) * 100}%"></i></div>
        <div style="font-size:10.5px;color:var(--muted)">LMB bite · Shift sprint · E dismount</div>`;
    },

    setPrompt(html) {
      if (!html) { els.prompt.classList.remove('on'); lastPrompt = ''; return; }
      if (html === lastPrompt) return;
      lastPrompt = html;
      els.prompt.innerHTML = html;
      els.prompt.classList.add('on');
    },

    // ------------------------------------------------------------ taming
    openTaming(c) {
      tamingTarget = c;
      els.taming.classList.remove('hidden');
      ui.refreshTaming(true);
    },
    closeTaming() {
      tamingTarget = null;
      els.taming.classList.add('hidden');
    },
    refreshTaming(force) {
      if (!tamingTarget) return;
      const c = tamingTarget;
      if (c.dead || c.tamed || c.tameState !== 'knocked') { ui.closeTaming(); return; }
      const food = preferredFoodName(c);
      const have = count(game.player.inventory, food);
      const narc = count(game.player.inventory, 'narco');
      els.taming.innerHTML = `
        <h4><span>${c.def.name} <span style="color:var(--muted);font-size:11px">${c.tameState === 'knocked' ? 'unconscious' : 'wild'}</span></span>
        <span style="font-size:11px;color:var(--muted)">${Math.round(c.tameProgress)}% tamed</span></h4>
        <div class="sub">Prefers ${food} (${have} in bag) · Torpor ${Math.round(c.torpor)}/${Math.round(c.torporMax)}</div>
        <div class="tame-bar"><i style="width:${c.tameProgress}%"></i></div>
        <div class="tame-bar torpor-bar"><i style="width:${(c.torpor / c.torporMax) * 100}%"></i></div>
        <div class="tame-row">
          <button id="tame-feed" ${c.tameState !== 'knocked' || have <= 0 ? 'disabled' : ''}>Feed ${food} (E)</button>
          <button id="tame-narco" ${c.tameState !== 'knocked' || narc <= 0 ? 'disabled' : ''}>Narcotics ×${narc} (Q)</button>
          <button id="tame-close">Close</button>
        </div>
        <div class="tame-note">Keep torpor above zero: feed narcotics, or it wakes up (progress is kept).</div>`;
      $('tame-feed').onclick = () => { feedTame(game, c); ui.refreshTaming(); };
      $('tame-narco').onclick = () => { forceFeedNarco(game, c); ui.refreshTaming(); };
      $('tame-close').onclick = () => ui.closeTaming();
    },

    // ------------------------------------------------------------ build
    renderBuildMenu() {
      const b = game.build;
      if (!b.active) { els.buildMenu.classList.add('hidden'); return; }
      els.buildMenu.classList.remove('hidden');
      const ids = Object.keys(BUILD_DEFS);
      els.buildList.innerHTML = '';
      ids.forEach((id, i) => {
        const d = BUILD_DEFS[id];
        const n = count(game.player.inventory, id);
        const btn = document.createElement('button');
        btn.className = 'build-item' + (b.selected === id ? ' sel' : '');
        btn.innerHTML = `<span>${d.icon}</span><span style="flex:1">${d.name}<div class="bi-cost">${i + 1} · ${n} in bag</div></span>`;
        btn.onclick = () => selectBuild(game, id);
        els.buildList.appendChild(btn);
      });
      const exit = document.createElement('button');
      exit.className = 'build-item';
      exit.style.justifyContent = 'center';
      exit.textContent = 'Exit build mode (Esc)';
      exit.onclick = () => exitBuild(game);
      els.buildList.appendChild(exit);
    },

    // ------------------------------------------------------------ panels
    togglePanel(tab) {
      panelOpen = !panelOpen || (tab && panelTab !== tab);
      if (panelOpen) {
        panelTab = tab || panelTab;
        els.panel.classList.remove('hidden');
        ui.renderPanel();
      } else {
        els.panel.classList.add('hidden');
      }
    },
    closePanel() {
      panelOpen = false;
      els.panel.classList.add('hidden');
    },
    isPanelOpen() { return panelOpen; },

    renderPanel() {
      els.invView.classList.toggle('hidden', panelTab !== 'inv');
      els.craftView.classList.toggle('hidden', panelTab !== 'craft');
      document.querySelectorAll('.panel-tabs .tab').forEach((t) => {
        t.classList.toggle('active', t.dataset.tab === panelTab);
      });
      if (panelTab === 'inv') ui.renderInventory();
      else ui.renderCrafting();
    },

    renderInventory() {
      const p = game.player;
      const items = listItems(p.inventory).sort((a, b) => (ITEMS[a.id]?.name || '').localeCompare(ITEMS[b.id]?.name || ''));
      els.invGrid.innerHTML = '';
      for (const { id, n } of items) {
        const it = ITEMS[id];
        const d = document.createElement('div');
        d.className = 'inv-item';
        d.innerHTML = `<div class="ico">${it.icon}</div><div class="nm">${it.name}</div><div class="cnt">${n}</div>` +
          (it.food ? '<div class="tag">eat</div>' : it.cat === 'structure' ? '<div class="tag">build</div>' : '');
        d.title = it.desc || it.name;
        d.onclick = () => {
          if (isFood(id)) {
            eatItem(game, id);
          } else if (it.cat === 'structure') {
            selectBuild(game, id);
            ui.closePanel();
          } else {
            const p2 = game.player;
            if (!p2.hotbar.includes(id)) p2.hotbar[p2.selected] = id;
            ui.refreshAll();
            ui.toast(`${it.name} → hotbar slot ${p2.selected + 1}`, 'good');
          }
        };
        els.invGrid.appendChild(d);
      }
      if (!items.length) els.invGrid.innerHTML = '<p class="hint">Your bag is empty. Punch a tree!</p>';
    },

    renderCrafting() {
      const p = game.player;
      els.engramPoints.innerHTML = `<b style="color:var(--gold)">${p.engramPoints}</b> engram points · Level <b>${p.level}</b> — learn recipes, then craft them from gathered materials.`;
      els.craftList.innerHTML = '';
      for (const e of ENGRAMS) {
        const item = ITEMS[e.out];
        const unlocked = isUnlocked(p, e.id);
        const cost = engramCostText(e, p.inventory);
        const row = document.createElement('div');
        row.className = 'engram' + (unlocked ? '' : ' locked');
        const costHtml = cost.map((c) => `<span class="${c.ok ? '' : 'missing'}">${ITEMS[c.id]?.icon ?? ''}${c.need}</span>`).join(' ');
        row.innerHTML = `
          <div class="eico">${item?.icon ?? '❔'}</div>
          <div>
            <div class="enm">${item?.name ?? e.out} ${e.qty > 1 ? `×${e.qty}` : ''}</div>
            <div class="ecost">Lv ${e.level} · ${e.points} EP ${unlocked ? '· learned' : ''}<br>${costHtml}</div>
          </div>`;
        const btn = document.createElement('button');
        btn.className = 'craft-btn';
        if (!unlocked) {
          const canLearn = p.level >= e.level && p.engramPoints >= e.points;
          btn.textContent = 'Learn';
          btn.disabled = !canLearn;
          btn.onclick = () => { unlockEngram(game, e.id); ui.renderCrafting(); };
        } else {
          const ok = craftable(game, e);
          btn.textContent = 'Craft';
          btn.disabled = !ok;
          btn.onclick = () => { craft(game, e.id, 1); ui.renderCrafting(); };
        }
        row.appendChild(btn);
        els.craftList.appendChild(row);
      }
    },

    // ------------------------------------------------------------ death / status
    showDeath(reason) {
      els.deathReason.textContent = reason;
      els.death.classList.remove('hidden');
      ui.closeTaming();
      ui.closePanel();
    },
    hideDeath() { els.death.classList.add('hidden'); },

    setLowHealth(on) {
      document.body.classList.toggle('low-health', !!on);
    },

    setStartVisible(show) {
      els.start.classList.toggle('hidden', !show);
      els.hud.classList.toggle('hidden', show);
    },

    toggleMapMode() {
      els.minimap.classList.toggle('big');
    },

    // per-frame, throttled DOM work
    update(gameObj, dt) {
      clockTick -= dt;
      if (clockTick <= 0) { clockTick = 0.4; ui.refreshClock(); ui.refreshVitals(); }
      if (tamingTarget) {
        tamingTick -= dt;
        if (tamingTick <= 0) { tamingTick = 0.25; ui.refreshTaming(); }
      }
      if (panelOpen && panelTab === 'craft') {
        promptTimer -= dt;
        if (promptTimer <= 0) { promptTimer = 1.2; ui.renderCrafting(); }
      }
      if (gameObj.player.riding) ui.refreshRide();
    },
  };

  document.querySelectorAll('.panel-tabs .tab').forEach((t) => {
    t.onclick = () => { panelTab = t.dataset.tab; ui.renderPanel(); };
  });
  $('panel-close').onclick = () => ui.closePanel();
  $('respawn-btn').onclick = () => game.respawn();

  game.ui = ui;
  ui.refreshAll();
  return ui;
}
