/* DEAD SIGNAL — touch controls for phones and tablets */
(function () {
  const DS = (window.DS = window.DS || {});

  const DEADZONE = 0.28;
  const SPRINT_AT = 0.92;

  class TouchControls {
    constructor(game) {
      this.game = game;
      this.active = false;
      this.mounted = false;
      this.movePointer = null;
      this.lookPointer = null;
      this.lookX = 0;
      this.lookY = 0;
      this.moveX = 0;
      this.moveZ = 0;
      this.keys = {};
      this.el = null;
    }

    static supported() {
      return (navigator.maxTouchPoints || 0) > 0 ||
        (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
    }

    mount() {
      if (this.mounted) return;
      this.mounted = true;
      const wrap = document.createElement('div');
      wrap.id = 'touch';
      wrap.innerHTML = ''
        + '<div id="touchLook"></div>'
        + '<div id="touchStick"><div id="touchKnob"></div></div>'
        + '<div id="touchBtns">'
        + '  <button class="tb tb-pause" data-act="pause" aria-label="Pause">II</button>'
        + '  <button class="tb tb-fire" data-act="fire" aria-label="Fire">FIRE</button>'
        + '  <button class="tb tb-reload" data-act="reload" aria-label="Reload">R</button>'
        + '  <button class="tb tb-swap" data-act="swap" aria-label="Next weapon">SWAP</button>'
        + '  <button class="tb tb-use" data-act="use" aria-label="Pick up">E</button>'
        + '  <button class="tb tb-heal" data-act="heal" aria-label="Heal">Q</button>'
        + '  <button class="tb tb-inv" data-act="inv" aria-label="Inventory">BAG</button>'
        + '  <button class="tb tb-jump" data-act="jump" aria-label="Jump">JUMP</button>'
        + '</div>';
      document.body.appendChild(wrap);
      this.el = wrap;
      this.stick = wrap.querySelector('#touchStick');
      this.knob = wrap.querySelector('#touchKnob');
      this.look = wrap.querySelector('#touchLook');
      this.bindStick();
      this.bindLook();
      this.bindButtons();
      document.body.classList.add('has-touch');
      const note = document.querySelector('.foot-note');
      if (note) note.textContent = 'Touch: left stick moves · drag right to aim';
    }

    /* ---------- left thumb: movement ---------- */
    bindStick() {
      const s = this.stick;
      const radius = 58;
      const set = (dx, dy) => {
        this.moveX = Math.max(-1, Math.min(1, dx / radius));
        this.moveZ = Math.max(-1, Math.min(1, -dy / radius));
        this.knob.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
      };
      const start = e => {
        e.preventDefault();
        this.movePointer = e.pointerId;
        s.setPointerCapture(e.pointerId);
        const r = s.getBoundingClientRect();
        this.originX = r.left + r.width / 2;
        this.originY = r.top + r.height / 2;
        set(e.clientX - this.originX, e.clientY - this.originY);
      };
      const move = e => {
        if (e.pointerId !== this.movePointer) return;
        e.preventDefault();
        const dx = e.clientX - this.originX;
        const dy = e.clientY - this.originY;
        const d = Math.hypot(dx, dy) || 1;
        const k = d > radius ? radius / d : 1;
        set(dx * k, dy * k);
      };
      const end = e => {
        if (e.pointerId !== this.movePointer) return;
        this.movePointer = null;
        this.moveX = 0;
        this.moveZ = 0;
        this.knob.style.transform = 'translate(0,0)';
      };
      s.addEventListener('pointerdown', start);
      s.addEventListener('pointermove', move);
      s.addEventListener('pointerup', end);
      s.addEventListener('pointercancel', end);
      s.addEventListener('pointerleave', end);
    }

    /* ---------- right thumb: look ---------- */
    bindLook() {
      const l = this.look;
      const start = e => {
        e.preventDefault();
        this.lookPointer = e.pointerId;
        this.lookX = e.clientX;
        this.lookY = e.clientY;
        l.setPointerCapture(e.pointerId);
      };
      const move = e => {
        if (e.pointerId !== this.lookPointer) return;
        e.preventDefault();
        const dx = e.clientX - this.lookX;
        const dy = e.clientY - this.lookY;
        this.lookX = e.clientX;
        this.lookY = e.clientY;
        if (this.game.player && this.game.state === 'playing' && !this.game.paused) {
          this.game.player.look(dx * 1.35, dy * 1.35);
        }
      };
      const end = e => {
        if (e.pointerId !== this.lookPointer) return;
        this.lookPointer = null;
      };
      l.addEventListener('pointerdown', start);
      l.addEventListener('pointermove', move);
      l.addEventListener('pointerup', end);
      l.addEventListener('pointercancel', end);
    }

    /* ---------- buttons ---------- */
    bindButtons() {
      const g = this.game;
      const press = (act, down) => {
        if (act === 'fire') {
          g.input.fire = down;
          if (down) g.input.firePressed = true;
          return;
        }
        if (!down) return;
        switch (act) {
          case 'reload': g.input.reloadPressed = true; break;
          case 'swap': {
            const next = (g.weapons.index + 1) % g.weapons.state.length;
            g.weapons.select(next);
            g.ui.setWeaponSlot(next);
            break;
          }
          case 'use':
            if (!g.items || !g.items.takeNearest(g.player.inventory)) g.ui.toast('NOTHING TO PICK UP', 900);
            break;
          case 'heal':
            if (!g.player.quickHeal()) g.ui.toast('NO SUPPLIES', 1000);
            break;
          case 'inv': g.toggleInventory(!g.inventoryOpen); break;
          case 'pause': g.setPaused(true); break;
          case 'jump': {
            g.keys.Space = true;
            setTimeout(() => { g.keys.Space = false; }, 160);
            break;
          }
        }
      };
      this.el.querySelectorAll('.tb').forEach(btn => {
        const act = btn.dataset.act;
        btn.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); press(act, true); });
        btn.addEventListener('pointerup', e => { e.preventDefault(); e.stopPropagation(); press(act, false); });
        btn.addEventListener('pointercancel', () => press(act, false));
        btn.addEventListener('pointerleave', () => press(act, false));
        btn.addEventListener('contextmenu', e => e.preventDefault());
      });
    }

    /* ---------- per-frame: joystick -> keys ---------- */
    update() {
      if (!this.mounted) return;
      const g = this.game;
      const live = g.state === 'playing' && !g.paused && !g.inventoryOpen;
      if (!live) {
        if (this.active) {
          this.active = false;
          this.el.classList.remove('on');
          document.body.classList.remove('touch-playing');
          this.moveX = this.moveZ = 0;
          this.game.input.fire = false;
          ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'ShiftLeft'].forEach(k => { delete g.keys[k]; });
        }
        return;
      }
      if (!this.active) {
        this.active = true;
        this.el.classList.add('on');
        document.body.classList.add('touch-playing');
        if (!this.hinted) {
          this.hinted = true;
          g.ui.toast('LEFT STICK MOVES · DRAG RIGHT TO AIM · TAP FIRE', 3600);
        }
      }

      const k = g.keys;
      const mz = this.moveZ, mx = this.moveX;
      const fwd = mz > DEADZONE, back = mz < -DEADZONE;
      const right = mx > DEADZONE, left = mx < -DEADZONE;
      k.KeyW = fwd; k.KeyS = back; k.KeyD = right; k.KeyA = left;
      k.ShiftLeft = Math.hypot(mx, mz) > SPRINT_AT;
    }
  }

  DS.TouchControls = TouchControls;
})();
