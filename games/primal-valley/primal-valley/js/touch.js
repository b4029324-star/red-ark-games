'use strict';
/* Touch controls: left thumb stick for movement, tap the field to strike,
   round buttons for the keyboard actions. Only active on coarse pointers. */
(function () {
  const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (!coarse && !('ontouchstart' in window)) return;
  document.body.classList.add('touch');
  G.touchMode = true;

  const root = document.getElementById('touch');
  const base = document.getElementById('stickBase');
  const knob = document.getElementById('stickKnob');
  const MOVE = { up: 'KeyW', down: 'KeyS', left: 'KeyA', right: 'KeyD' };
  const stick = { id: null, ox: 0, oy: 0 };
  const RADIUS = 54;

  function press(code) { G.pressed[code] = true; }
  function clearMoves() { for (const k in MOVE) G.keys[MOVE[k]] = false; G.keys.ShiftLeft = false; }

  function steer(dx, dy) {
    const d = Math.hypot(dx, dy);
    const dead = 10;
    clearMoves();
    if (d < dead) return;
    const nx = dx / d, ny = dy / d;
    if (nx > 0.38) G.keys.KeyD = true; else if (nx < -0.38) G.keys.KeyA = true;
    if (ny > 0.38) G.keys.KeyS = true; else if (ny < -0.38) G.keys.KeyW = true;
    if (d > RADIUS * 0.92) G.keys.ShiftLeft = true;
  }

  function placeBase(x, y) {
    base.style.left = x + 'px';
    base.style.top = y + 'px';
    base.classList.add('on');
    knob.style.transform = 'translate(0px, 0px)';
  }

  // The field itself sits under #touch (which ignores pointer events), so listen on the window.
  window.addEventListener('pointerdown', e => {
    if (e.pointerType === 'mouse') return;
    const t = e.target;
    if (t.closest && (t.closest('#touchBtns') || t.closest('.overlay'))) return;
    e.preventDefault();
    if (e.clientX < window.innerWidth * 0.45 && stick.id === null) {
      stick.id = e.pointerId; stick.ox = e.clientX; stick.oy = e.clientY;
      placeBase(e.clientX, e.clientY);
      return;
    }
    // tap the field: aim there and swing
    G.mouse.sx = e.clientX; G.mouse.sy = e.clientY;
    G.mouse.pressed = true;
    G.audio.start();
  }, { passive: false, capture: true });

  window.addEventListener('pointermove', e => {
    if (e.pointerId !== stick.id) return;
    e.preventDefault();
    const dx = e.clientX - stick.ox, dy = e.clientY - stick.oy;
    const d = Math.hypot(dx, dy) || 1;
    const k = Math.min(d, RADIUS) / d;
    knob.style.transform = `translate(${(dx * k).toFixed(0)}px, ${(dy * k).toFixed(0)}px)`;
    steer(dx, dy);
  }, { passive: false, capture: true });

  function endStick(e) {
    if (e.pointerId !== stick.id) return;
    stick.id = null;
    base.classList.remove('on');
    clearMoves();
  }
  window.addEventListener('pointerup', endStick);
  window.addEventListener('pointercancel', endStick);

  for (const btn of document.querySelectorAll('#touchBtns button[data-k]')) {
    btn.addEventListener('pointerdown', e => { e.preventDefault(); press(btn.dataset.k); G.audio.start(); });
  }

  const weaponOrder = ['club', 'spear', 'bow'];
  const weaponKeys = { club: 'Digit1', spear: 'Digit2', bow: 'Digit3' };
  document.getElementById('btnWeapon').addEventListener('pointerdown', e => {
    e.preventDefault();
    const p = G.player;
    let i = weaponOrder.indexOf(p.equip);
    for (let n = 1; n <= weaponOrder.length; n++) {
      const next = weaponOrder[(i + n) % weaponOrder.length];
      if (p.weapons[next]) { press(weaponKeys[next]); break; }
    }
  });

  document.getElementById('btnBait').addEventListener('pointerdown', e => {
    e.preventDefault();
    const p = G.player;
    G.dropBait(p.x + Math.cos(p.angle) * 110, p.y + Math.sin(p.angle) * 110);
  });

  document.getElementById('btnPack').addEventListener('pointerdown', e => {
    e.preventDefault();
    const p = G.player;
    let best = null, bd = 520 * 520;
    for (const c of G.creatures) {
      if (c.dead || c.downed || c.tamed) continue;
      const d = G.dist2(c.x, c.y, p.x, p.y);
      if (d < bd) { bd = d; best = c; }
    }
    if (best) G.partyAttack(best);
    else G.notify('No beast close enough for the pack.', '#e0a060');
  });
})();
