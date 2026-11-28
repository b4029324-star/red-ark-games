const BIND = {
  forward: ['KeyW', 'ArrowUp'],
  back: ['KeyS', 'ArrowDown'],
  left: ['KeyA', 'ArrowLeft'],
  right: ['KeyD', 'ArrowRight'],
  sprint: ['ShiftLeft', 'ShiftRight'],
  crouch: ['ControlLeft', 'ControlRight', 'KeyC'],
  jump: ['Space'],
  aim: ['Mouse2'],
  fire: ['Mouse0'],
  reload: ['KeyR'],
  interact: ['KeyE'],
  deadEye: ['KeyQ'],
  horse: ['KeyH'],
  weapon1: ['Digit1'],
  weapon2: ['Digit2'],
  weapon3: ['Digit3'],
  map: ['KeyM'],
  pause: ['Escape'],
  help: ['KeyF1'],
  inventory: ['KeyI'],
  gang: ['KeyG'],
  wardrobe: ['KeyO'],
  job: ['KeyJ'],
};

export class Input {
  constructor(canvas) {
    this.canvas = canvas;
    this.keys = new Set();
    this.pressed = new Set();
    this.released = new Set();
    this.mouse = { dx: 0, dy: 0, buttons: new Set(), clicked: false, wheel: 0 };
    this.locked = false;
    this.enabled = true;
    this.onLockChange = null;
    this.sensitivity = 0.0022;
    this.isTouch = matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;
    this.lookId = null;
    this.lookTouch = false;
    this.lastLook = { x: 0, y: 0 };
    this.move = { x: 0, y: 0 };

    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (['Tab', 'Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) e.preventDefault();
      this.keys.add(e.code);
      this.pressed.add(e.code);
      if (e.code === 'Escape' && this.locked) document.exitPointerLock();
    });
    window.addEventListener('keyup', (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      this.keys.delete(e.code);
      this.released.add(e.code);
    });
    window.addEventListener('blur', () => { this.keys.clear(); this.mouse.buttons.clear(); this.move.x = 0; this.move.y = 0; });

    canvas.addEventListener('mousedown', (e) => {
      if (this.isTouch) return;
      this.mouse.buttons.add(e.button);
      if (e.button === 0) this.mouse.clicked = true;
      if (e.button === 2) e.preventDefault();
      if (!this.locked && this.enabled) this.lock();
    });
    window.addEventListener('mouseup', (e) => this.mouse.buttons.delete(e.button));
    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('mousemove', (e) => {
      // Right-drag also turns the view, so the game stays playable where
      // pointer lock is blocked (embedded or sandboxed iframes).
      if (!this.locked && !this.mouse.buttons.has(2)) return;
      this.mouse.dx += e.movementX || 0;
      this.mouse.dy += e.movementY || 0;
    });
    window.addEventListener('wheel', (e) => { this.mouse.wheel += Math.sign(e.deltaY); }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      this.locked = document.pointerLockElement === this.canvas;
      if (this.onLockChange) this.onLockChange(this.locked);
    });
    if (this.isTouch) this.setupTouch();
  }

  setupTouch() {
    // Drag anywhere on the canvas to look around. A second finger on the
    // on-screen pad walks and the buttons handle the rest.
    this.canvas.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'touch') return;
      this.lookId = e.pointerId;
      this.lookTouch = true;
      this.lastLook.x = e.clientX;
      this.lastLook.y = e.clientY;
    });
    window.addEventListener('pointermove', (e) => {
      if (e.pointerId !== this.lookId) return;
      this.mouse.dx += (e.clientX - this.lastLook.x) * 2.2;
      this.mouse.dy += (e.clientY - this.lastLook.y) * 2.2;
      this.lastLook.x = e.clientX;
      this.lastLook.y = e.clientY;
    }, { passive: true });
    const endLook = (e) => { if (e.pointerId === this.lookId) { this.lookId = null; this.lookTouch = false; } };
    window.addEventListener('pointerup', endLook);
    window.addEventListener('pointercancel', endLook);

    const root = document.createElement('div');
    root.className = 'touch-controls';
    root.innerHTML = `
      <div class="touch-stick" aria-label="Movement joystick">
        <div class="touch-stick-knob"></div>
      </div>
      <div class="touch-actions">
        <button class="round" data-hold="Mouse2" aria-label="Aim">AIM</button>
        <button class="fire" data-hold="Mouse0" aria-label="Fire">FIRE</button>
        <div class="touch-mini">
          <button data-tap="KeyE" aria-label="Interact">E</button>
          <button data-tap="KeyM" aria-label="Map">MAP</button>
          <button data-tap="KeyH" aria-label="Horse">HORSE</button>
          <button data-tap="KeyJ" aria-label="Jobs">JOB</button>
          <button data-tap="KeyQ" aria-label="Dead eye">Q</button>
        </div>
      </div>`;
    document.body.appendChild(root);

    const stick = root.querySelector('.touch-stick');
    const knob = root.querySelector('.touch-stick-knob');
    let stickId = null;
    const moveStick = (e) => {
      if (e.pointerId !== stickId) return;
      e.preventDefault();
      const r = stick.getBoundingClientRect();
      const max = r.width * 0.32;
      let dx = e.clientX - (r.left + r.width / 2);
      let dy = e.clientY - (r.top + r.height / 2);
      const len = Math.hypot(dx, dy);
      if (len > max) { dx *= max / len; dy *= max / len; }
      knob.style.transform = `translate(${dx}px, ${dy}px)`;
      this.move.x = Math.abs(dx) < max * 0.12 ? 0 : Math.max(-1, Math.min(1, dx / max));
      this.move.y = Math.abs(dy) < max * 0.12 ? 0 : Math.max(-1, Math.min(1, -dy / max));
    };
    const releaseStick = (e) => {
      if (e && e.pointerId !== stickId) return;
      stickId = null;
      this.move.x = 0;
      this.move.y = 0;
      knob.style.transform = 'translate(0px, 0px)';
      stick.classList.remove('on');
    };
    stick.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      e.stopPropagation();
      stickId = e.pointerId;
      try { stick.setPointerCapture?.(e.pointerId); } catch {}
      stick.classList.add('on');
      moveStick(e);
    });
    stick.addEventListener('pointermove', moveStick);
    stick.addEventListener('pointerup', releaseStick);
    stick.addEventListener('pointercancel', releaseStick);
    stick.addEventListener('lostpointercapture', releaseStick);
    stick.addEventListener('contextmenu', (e) => e.preventDefault());

    const down = (el, e) => {
      e.preventDefault();
      e.stopPropagation();
      try { el.setPointerCapture?.(e.pointerId); } catch {}
      el.classList.add('on');
      const code = el.dataset.hold || el.dataset.tap;
      if (code === 'Mouse0') { this.mouse.buttons.add(0); this.mouse.clicked = true; }
      else if (code === 'Mouse2') this.mouse.buttons.add(2);
      else if (code) { this.keys.add(code); this.pressed.add(code); }
    };
    const up = (el, e) => {
      e.preventDefault();
      e.stopPropagation();
      el.classList.remove('on');
      const code = el.dataset.hold || el.dataset.tap;
      if (code === 'Mouse0') this.mouse.buttons.delete(0);
      else if (code === 'Mouse2') this.mouse.buttons.delete(2);
      else if (code) this.keys.delete(code);
    };
    for (const el of root.querySelectorAll('[data-hold]')) {
      el.addEventListener('pointerdown', (e) => down(el, e));
      el.addEventListener('pointerup', (e) => up(el, e));
      el.addEventListener('pointercancel', (e) => up(el, e));
      el.addEventListener('contextmenu', (e) => e.preventDefault());
    }
    for (const el of root.querySelectorAll('[data-tap]')) {
      el.addEventListener('pointerdown', (e) => down(el, e));
      el.addEventListener('pointerup', (e) => up(el, e));
      el.addEventListener('pointercancel', (e) => up(el, e));
    }
  }

  lock() {
    const p = this.canvas.requestPointerLock?.();
    if (p && p.catch) p.catch(() => {});
  }
  unlock() { if (document.pointerLockElement) document.exitPointerLock(); }

  down(action) {
    const codes = BIND[action];
    if (!codes) return false;
    for (const c of codes) {
      if (c.startsWith('Mouse')) { if (this.mouse.buttons.has(Number(c.slice(5)))) return true; }
      else if (this.keys.has(c)) return true;
    }
    return false;
  }
  hit(action) {
    const codes = BIND[action];
    if (!codes) return false;
    for (const c of codes) {
      if (c.startsWith('Mouse')) { if (c === 'Mouse0' && this.mouse.clicked) return true; }
      else if (this.pressed.has(c)) return true;
    }
    return false;
  }
  held(code) { return this.keys.has(code); }
  tapped(code) { return this.pressed.has(code); }

  endFrame() {
    this.pressed.clear();
    this.released.clear();
    this.mouse.dx = 0;
    this.mouse.dy = 0;
    this.mouse.clicked = false;
    this.mouse.wheel = 0;
  }
}

export const keys = BIND;
