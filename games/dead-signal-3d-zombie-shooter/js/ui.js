/* DEAD SIGNAL — DOM HUD, menus and screens */
(function () {
  const DS = (window.DS = window.DS || {});
  const $ = id => document.getElementById(id);

  class UI {
    constructor(handlers) {
      this.h = handlers || {};
      this.el = {};
      const ids = ['stage', 'hud', 'overlay', 'loading', 'loadBar', 'loadSub', 'dmgflash', 'healflash',
        'missionPanel', 'missionLabel', 'objectiveText', 'objectiveProg', 'waveNum', 'killNum', 'scoreNum',
        'crosshair', 'hitmarker', 'marker', 'healthBar', 'healthNum', 'staminaBar', 'weaponName',
        'weaponSlotList', 'ammoMag', 'ammoRes', 'reloadHint', 'killfeed', 'centerMsg', 'subtitle',
        'subSpeaker', 'subText', 'waveBanner', 'toast', 'sandboxBar', 'interactHint', 'fps', 'pauseHint',
        'chapterList', 'shopCredits', 'shopWaveInfo', 'shopGrid', 'shopContinue', 'intTag', 'intTitle',
        'intText', 'intStats', 'intNext', 'goSub', 'goStats', 'goRetry', 'goMenu', 'vicText', 'vicStats',
        'vicWaves', 'bestScoreLabel', 'sensSlider', 'sensVal', 'volSlider', 'volVal', 'shadowToggle',
        'shakeToggle', 'rainToggle', 'btnResume', 'btnRestart', 'btnQuit', 'pauseSub',
        'armorBar', 'armorNum', 'infectionBar', 'infectionNum', 'infRow', 'teammatePanel',
        'tmState', 'tmHealthBar', 'tmInfectionBar', 'invGrid', 'invDetail', 'invClose',
        'turnStats', 'turnRetry'];
      for (const id of ids) this.el[id] = $(id);
      this.currentScreen = 'screen-menu';
      this.settings = { sens: 1, volume: 0.7, shadows: true, shake: true, rain: true };
      this._bind();
    }

    _bind() {
      document.querySelectorAll('[data-menu]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (DS.audio && DS.audio.ui) DS.audio.ui();
          const k = btn.getAttribute('data-menu');
          if (k === 'settings' || k === 'controls') this.show('screen-' + k);
          else if (this.h.onMenu) this.h.onMenu(k);
        });
      });
      document.querySelectorAll('[data-back]').forEach(btn => {
        btn.addEventListener('click', () => this.show('screen-menu'));
      });
      const sens = this.el.sensSlider;
      if (sens) sens.addEventListener('input', () => {
        this.settings.sens = parseFloat(sens.value);
        this.el.sensVal.textContent = this.settings.sens.toFixed(2);
        if (this.h.onSetting) this.h.onSetting('sens', this.settings.sens);
      });
      const vol = this.el.volSlider;
      if (vol) vol.addEventListener('input', () => {
        this.settings.volume = parseInt(vol.value, 10) / 100;
        this.el.volVal.textContent = vol.value + '%';
        if (DS.audio) DS.audio.setVolume(this.settings.volume);
      });
      const toggles = [
        ['shadowToggle', 'shadows', 'onShadow'],
        ['shakeToggle', 'shake', 'onShake'],
        ['rainToggle', 'rain', 'onRain']
      ];
      for (const [id, key, cb] of toggles) {
        const b = this.el[id];
        if (!b) continue;
        b.addEventListener('click', () => {
          this.settings[key] = !this.settings[key];
          b.classList.toggle('on', this.settings[key]);
          b.textContent = this.settings[key] ? 'ON' : 'OFF';
          if (DS.audio) DS.audio.ui();
          if (this.h[cb]) this.h[cb](this.settings[key]);
        });
      }
      if (this.el.btnResume) this.el.btnResume.addEventListener('click', () => this.h.onResume && this.h.onResume());
      if (this.el.btnRestart) this.el.btnRestart.addEventListener('click', () => this.h.onRestart && this.h.onRestart());
      if (this.el.btnQuit) this.el.btnQuit.addEventListener('click', () => this.h.onQuit && this.h.onQuit());
      if (this.el.invClose) this.el.invClose.addEventListener('click', () => this.h.onInventoryClose && this.h.onInventoryClose());
      if (this.el.turnRetry) this.el.turnRetry.addEventListener('click', () => this.h.onRestart && this.h.onRestart());
    }

    show(id) {
      document.querySelectorAll('#overlay .screen').forEach(s => s.classList.toggle('active', s.id === id));
      this.el.overlay.classList.remove('hidden');
      this.currentScreen = id;
    }

    hideOverlay() {
      this.el.overlay.classList.add('hidden');
      this.currentScreen = null;
    }

    setLoading(p, sub) {
      if (this.el.loadBar) this.el.loadBar.style.width = Math.round(p * 100) + '%';
      if (sub && this.el.loadSub) this.el.loadSub.textContent = sub;
    }

    hideLoading() {
      if (this.el.loading) this.el.loading.classList.add('gone');
      setTimeout(() => { if (this.el.loading) this.el.loading.style.display = 'none'; }, 700);
    }

    hud(on) {
      this.el.hud.classList.toggle('hidden', !on);
    }

    setHealth(hp, max) {
      const pct = Math.max(0, Math.min(1, hp / (max || 100)));
      if (this.el.healthBar) {
        this.el.healthBar.style.width = (pct * 100) + '%';
        this.el.healthBar.style.background = pct > 0.55 ? 'linear-gradient(90deg,#5f8f3a,#8fbf5a)' :
          pct > 0.25 ? 'linear-gradient(90deg,#b07a1e,#e0a83a)' : 'linear-gradient(90deg,#8d2018,#d33a2c)';
      }
      if (this.el.healthNum) this.el.healthNum.textContent = Math.ceil(Math.max(0, hp));
    }

    setStamina(v, max) {
      if (this.el.staminaBar) this.el.staminaBar.style.width = Math.max(0, Math.min(1, v / (max || 100))) * 100 + '%';
    }

    setWeaponByName(name, index) {
      if (this.el.weaponName) this.el.weaponName.textContent = name.toUpperCase();
      this.setWeaponSlot(index);
    }

    buildSlots(names) {
      if (!this.el.weaponSlotList) return;
      this.el.weaponSlotList.innerHTML = '';
      names.forEach((n, i) => {
        const d = document.createElement('div');
        d.className = 'slot';
        d.innerHTML = '<b>' + (i + 1) + '</b>' + n;
        this.el.weaponSlotList.appendChild(d);
      });
    }

    setWeaponSlot(index) {
      if (!this.el.weaponSlotList) return;
      const kids = this.el.weaponSlotList.children;
      for (let i = 0; i < kids.length; i++) kids[i].classList.toggle('active', i === index);
    }

    setAmmo(mag, reserve, reloading) {
      if (this.el.ammoMag) {
        this.el.ammoMag.textContent = mag;
        this.el.ammoMag.style.color = mag === 0 ? '#d33a2c' : mag <= 3 ? '#e0a83a' : '';
      }
      if (this.el.ammoRes) this.el.ammoRes.textContent = '/ ' + reserve;
      if (this.el.reloadHint) {
        const hint = this.el.reloadHint;
        if (reloading) {
          if (hint.textContent !== 'RELOADING') hint.textContent = 'RELOADING';
          hint.classList.remove('hidden');
        } else if (mag === 0 && reserve > 0) {
          if (hint.innerHTML.indexOf('<kbd>') < 0) hint.innerHTML = 'RELOAD <kbd>R</kbd>';
          hint.classList.remove('hidden');
        } else {
          hint.classList.add('hidden');
        }
      }
    }

    setVitals(player) {
      if (!player) return;
      if (this.el.healthBar) this.el.healthBar.style.width = Math.max(0, (player.health / player.maxHealth) * 100) + '%';
      if (this.el.healthNum) this.el.healthNum.textContent = Math.ceil(Math.max(0, player.health));
      if (this.el.staminaBar) this.el.staminaBar.style.width = Math.max(0, (player.stamina / player.maxStamina) * 100) + '%';
      const armor = player.armor || 0;
      if (this.el.armorBar) this.el.armorBar.style.width = Math.min(100, (armor / (player.maxArmor || 100)) * 100) + '%';
      if (this.el.armorNum) this.el.armorNum.textContent = Math.ceil(armor);
      const inf = player.infection || 0;
      if (this.el.infectionBar) this.el.infectionBar.style.width = Math.min(100, inf) + '%';
      if (this.el.infectionNum) this.el.infectionNum.textContent = Math.round(inf) + '%';
      if (this.el.infRow) this.el.infRow.classList.toggle('warn', inf >= 45);
    }

    setTeammate(tm) {
      const p = this.el.teammatePanel;
      if (!p) return;
      if (!tm) { p.classList.add('hidden'); return; }
      p.classList.remove('hidden');
      p.classList.toggle('turned', !!tm.turned && !tm.dead);
      p.classList.toggle('dead', !!tm.dead);
      if (this.el.tmHealthBar) this.el.tmHealthBar.style.width = Math.max(0, (tm.health / tm.maxHealth) * 100) + '%';
      if (this.el.tmInfectionBar) this.el.tmInfectionBar.style.width = Math.min(100, (tm.infection || 0)) + '%';
      if (this.el.tmState) {
        this.el.tmState.textContent = tm.dead ? 'DOWN' : tm.turned ? 'HOSTILE' : tm.state === 'engage' ? 'ENGAGING' : 'FOLLOWING';
      }
    }

    showInventory(inv, onUse) {
      if (!this.el.invGrid) return;
      this._invUse = onUse;
      this.el.invGrid.innerHTML = '';
      const slots = inv ? inv.slots : [];
      if (!slots.some(s => s)) {
        const e = document.createElement('div');
        e.className = 'inv-empty-msg';
        e.textContent = 'Your pack is empty. Search the streets — crates glow.';
        this.el.invGrid.appendChild(e);
      }
      slots.forEach((slot, i) => {
        const b = document.createElement('button');
        b.className = 'inv-slot' + (slot ? '' : ' empty');
        if (slot) {
          const def = DS.ITEMS[slot.id];
          b.innerHTML = '<div class="is-top"><span class="is-name">' + def.name +
            '</span><span class="is-count">×' + slot.count + '</span></div>' +
            '<span class="is-kind">' + def.kind + '</span><span class="is-key">' + (i + 1) + '</span>';
          b.addEventListener('click', () => {
            if (this.el.invDetail) this.el.invDetail.innerHTML = '<b>' + def.name + '</b> — ' + def.desc;
            if (this._invUse) this._invUse(i);
          });
          b.addEventListener('mouseenter', () => {
            if (this.el.invDetail) this.el.invDetail.innerHTML = '<b>' + def.name + '</b> — ' + def.desc;
          });
        } else {
          b.innerHTML = '<span class="is-kind">EMPTY</span><span class="is-key">' + (i + 1) + '</span>';
          b.disabled = true;
        }
        this.el.invGrid.appendChild(b);
      });
      if (this.el.invDetail) this.el.invDetail.textContent = 'Select an item to see what it does.';
      this.show('screen-inventory');
    }

    setObjective(label, text, prog) {
      if (label && this.el.missionLabel) this.el.missionLabel.textContent = label;
      if (text !== undefined && this.el.objectiveText) this.el.objectiveText.textContent = text;
      if (this.el.objectiveProg) this.el.objectiveProg.textContent = prog || '';
    }

    setStats(o) {
      if (o.wave !== undefined && this.el.waveNum) this.el.waveNum.textContent = o.wave;
      if (o.kills !== undefined && this.el.killNum) this.el.killNum.textContent = o.kills;
      if (o.score !== undefined) this.el.scoreNum.textContent = Math.round(o.score).toLocaleString('en-US');
    }

    hitmarker(kill) {
      const hm = this.el.hitmarker;
      if (!hm) return;
      hm.classList.remove('show');
      hm.classList.toggle('kill', !!kill);
      void hm.offsetWidth;
      hm.classList.add('show');
      if (this.el.crosshair) {
        this.el.crosshair.classList.add('hit');
        clearTimeout(this._chT);
        this._chT = setTimeout(() => this.el.crosshair.classList.remove('hit'), 90);
      }
    }

    damageFlash() {
      const d = this.el.dmgflash;
      if (!d) return;
      d.classList.add('on');
      clearTimeout(this._dmgT);
      this._dmgT = setTimeout(() => d.classList.remove('on'), 90);
    }

    healFlash() {
      const d = this.el.healflash;
      if (!d) return;
      d.classList.add('on');
      clearTimeout(this._healT);
      this._healT = setTimeout(() => d.classList.remove('on'), 120);
    }

    killfeed(text, kind) {
      const kf = this.el.killfeed;
      if (!kf) return;
      const row = document.createElement('div');
      row.className = 'kf' + (kind ? ' ' + kind : '');
      row.innerHTML = text;
      kf.appendChild(row);
      while (kf.children.length > 5) kf.removeChild(kf.firstChild);
      setTimeout(() => { row.classList.add('out'); }, 2600);
      setTimeout(() => { if (row.parentNode) row.parentNode.removeChild(row); }, 3400);
    }

    subtitle(speaker, text, dur) {
      const s = this.el.subtitle;
      if (!s) return;
      this.el.subSpeaker.textContent = (speaker || 'RADIO').toUpperCase();
      this.el.subText.textContent = text;
      s.classList.remove('hidden');
      clearTimeout(this._subT);
      this._subT = setTimeout(() => s.classList.add('hidden'), dur || 4200);
    }

    banner(title, sub, dur) {
      const b = this.el.waveBanner;
      if (!b) return;
      b.querySelector('h2').textContent = title;
      b.querySelector('p').textContent = sub || '';
      b.classList.remove('hidden');
      b.style.animation = 'none';
      void b.offsetWidth;
      b.style.animation = '';
      clearTimeout(this._bnT);
      this._bnT = setTimeout(() => b.classList.add('hidden'), dur || 2600);
    }

    toast(text, dur) {
      const t = this.el.toast;
      if (!t) return;
      t.textContent = text;
      t.classList.remove('hidden');
      clearTimeout(this._toastT);
      this._toastT = setTimeout(() => t.classList.add('hidden'), dur || 2400);
    }

    center(text, dur) {
      const c = this.el.centerMsg;
      if (!c) return;
      c.innerHTML = text;
      c.classList.remove('hidden');
      clearTimeout(this._cenT);
      this._cenT = setTimeout(() => c.classList.add('hidden'), dur || 2000);
    }

    interact(text) {
      const i = this.el.interactHint;
      if (!i) return;
      if (!text) { i.classList.add('hidden'); return; }
      i.querySelector('span').textContent = text;
      i.classList.remove('hidden');
    }

    marker(dist, on, bearing) {
      const m = this.el.marker;
      if (!m) return;
      m.classList.toggle('on', !!on);
      if (on) {
        const d = m.querySelector('.marker-dist');
        if (d) d.textContent = dist !== undefined && dist !== null ? Math.round(dist) + 'm' : '';
        const a = m.querySelector('.marker-arrow');
        if (a && bearing !== undefined && bearing !== null) a.style.transform = 'rotate(' + Math.round(bearing) + 'deg)';
      }
    }

    sandbox(on) {
      if (this.el.sandboxBar) this.el.sandboxBar.classList.toggle('hidden', !on);
    }

    sandboxActive(name, on) {
      const b = document.querySelector('[data-sb="' + name + '"]');
      if (b) b.classList.toggle('on', !!on);
    }

    chapters(list, unlocked, onPick) {
      const cl = this.el.chapterList;
      if (!cl) return;
      cl.innerHTML = '';
      list.forEach((c, i) => {
        const locked = i > unlocked;
        const b = document.createElement('button');
        b.className = 'chapter-card' + (locked ? ' locked' : '');
        b.innerHTML = '<span class="cc-num">SEASON ' + (i + 1) + '</span>' +
          '<span class="cc-name">' + c.title + '</span>' +
          '<span class="cc-desc">' + (locked ? 'LOCKED — finish the previous season.' : c.desc) + '</span>';
        if (!locked) b.addEventListener('click', () => {
          if (DS.audio) DS.audio.ui();
          onPick(i);
        });
        cl.appendChild(b);
      });
    }

    shop(items, credits, waveInfo, onBuy, onContinue) {
      if (this.el.shopCredits) this.el.shopCredits.textContent = credits;
      if (this.el.shopWaveInfo) this.el.shopWaveInfo.innerHTML = waveInfo || '';
      const grid = this.el.shopGrid;
      if (grid) {
        grid.innerHTML = '';
        items.forEach((it, i) => {
          const b = document.createElement('button');
          b.className = 'shop-item' + (it.owned ? ' owned' : '') + (credits < it.cost ? ' poor' : '');
          b.innerHTML = '<div class="si-top"><span class="si-name">' + it.name + '</span>' +
            '<span class="si-cost">' + (it.owned ? 'OWNED' : it.cost + ' CR') + '</span></div>' +
            '<div class="si-desc">' + it.desc + '</div>';
          if (!it.owned) b.addEventListener('click', () => {
            if (DS.audio) DS.audio.ui();
            onBuy(i);
          });
          grid.appendChild(b);
        });
      }
      if (this.el.shopContinue) {
        this.el.shopContinue.onclick = () => onContinue();
      }
    }

    statStrip(el, stats) {
      const box = typeof el === 'string' ? $(el) : el;
      if (!box) return;
      box.innerHTML = '';
      stats.forEach(s => {
        const d = document.createElement('div');
        d.innerHTML = '<span>' + s.label + '</span><b>' + s.value + '</b>';
        box.appendChild(d);
      });
    }

    setFps(v) {
      if (this.el.fps) this.el.fps.textContent = v + ' FPS';
    }

    pauseHint(on) {
      if (this.el.pauseHint) this.el.pauseHint.classList.toggle('hidden', !on);
    }

    bestScore(v) {
      if (this.el.bestScoreLabel) this.el.bestScoreLabel.textContent = 'BEST SCORE · ' + v.toLocaleString('en-US');
    }
  }

  DS.UI = UI;
})();
