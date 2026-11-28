'use strict';
/* Game state, day/night, weather, camera, main loop. */

G.state = {
  started: false, paused: false, running: false,
  time: 0, dayT: 0.3, day: 1, phase: 'day', darkness: 0,
  weather: 'clear', nextWeather: 'clear', weatherT: 80, weatherIntensity: 0,
  shake: 0, flash: 0, lightning: 0, raidAlert: 0,
  rain: [], wind: 0.3, showHelp: false, firstNight: true
};

G.cam = { x: 0, y: 0, tx: 0, ty: 0 };
G.screenToWorld = function (sx, sy) {
  return { x: sx + G.cam.x - G.W / 2, y: sy + G.cam.y - G.H / 2 };
};
G.worldToScreen = function (wx, wy) {
  return { x: wx - G.cam.x + G.W / 2, y: wy - G.cam.y + G.H / 2 };
};

const PHASES = [
  { p: 'day', label: 'Day' },
  { p: 'dusk', label: 'Dusk' },
  { p: 'night', label: 'Night' },
  { p: 'dawn', label: 'Dawn' }
];

G.phaseOf = function (t) {
  if (t < 0.58) return 'day';
  if (t < 0.70) return 'dusk';
  if (t < 0.92) return 'night';
  return 'dawn';
};

G.updateSky = function (dt) {
  const st = G.state;
  st.time += dt;
  const prevPhase = st.phase;
  st.dayT += dt / 240;
  if (st.dayT >= 1) { st.dayT -= 1; st.day++; }
  st.phase = G.phaseOf(st.dayT);

  // darkness curve
  const t = st.dayT;
  let d = 0;
  if (t < 0.56) d = 0;
  else if (t < 0.70) d = G.smooth((t - 0.56) / 0.14) * 0.80;
  else if (t < 0.90) d = 0.80;
  else if (t < 0.98) d = (1 - G.smooth((t - 0.90) / 0.08)) * 0.80;
  else d = 0;
  // weather dims the day
  let wd = 0;
  if (st.weather === 'storm') wd = 0.22;
  else if (st.weather === 'rain') wd = 0.14;
  else if (st.weather === 'fog') wd = 0.10;
  else if (st.weather === 'snow') wd = 0.08;
  st.darkness = Math.min(1, d + wd * (1 - d));
  st.weatherIntensity = Math.min(1, (st.weather === 'clear' ? 0 : 1));

  if (prevPhase !== st.phase) {
    if (st.phase === 'night') {
      G.notify('Night falls. Predators grow bold.', '#9fb8e0');
      if (st.firstNight) { st.firstNight = false; }
    } else if (st.phase === 'day') {
      G.notify('A new day. The valley wakes.', '#e8d9a0');
    } else if (st.phase === 'dusk') {
      G.notify('Dusk — light the fires.', '#e0a86a');
    } else if (st.phase === 'dawn') {
      G.notify('Dawn breaks over the valley.', '#e8c9a0');
      // raiders withdraw at first light
      for (const c of G.creatures) {
        if (c.raiding) { c.raiding = false; c.goal = c.camp ? { x: c.camp.x, y: c.camp.y } : null; }
      }
      for (const camp of G.world.camps) if (camp.raiding) { camp.raiding = false; camp.raidTimer = G.rand(100, 160); }
    }
  }

  // weather cycling
  st.weatherT -= dt;
  if (st.weatherT <= 0) {
    const opts = ['clear', 'clear', 'rain', 'fog', 'storm'];
    let w = G.pick(opts);
    if (w !== st.weather) {
      st.weather = w;
      const msg = {
        clear: 'The sky clears.', rain: 'Rain sweeps the valley.', fog: 'A cold fog rolls in.',
        storm: 'A storm breaks overhead!', snow: 'Snow begins to fall.'
      }[w] || '';
      if (msg) G.notify(msg, w === 'storm' ? '#9fb8e0' : '#a8c8c0');
      if (w === 'storm') { st.flash = 0.35; G.audio.thunder(); }
    }
    st.weatherT = G.rand(55, 105);
  }
  // lightning
  if (st.weather === 'storm') {
    st.lightning -= dt;
    if (st.lightning <= 0) {
      st.lightning = G.rand(4, 9);
      st.flash = 0.5;
      setTimeout(() => G.audio.thunder(), 260);
    }
  }
  if (st.flash > 0) st.flash -= dt * 2.2;
  if (st.shake > 0) st.shake = Math.max(0, st.shake - dt * 22);
  if (st.raidAlert > 0) st.raidAlert -= dt;

  // rain particles (screen space)
  const n = st.weather === 'rain' ? 280 : st.weather === 'storm' ? 480 : 0;
  const rain = st.rain;
  while (rain.length < n) rain.push({ x: Math.random() * G.W, y: Math.random() * G.H, sp: G.rand(700, 1100), l: G.rand(8, 20) });
  if (rain.length > n) rain.length = n;
  for (const r of rain) {
    r.y += r.sp * dt;
    r.x += 120 * dt;
    if (r.y > G.H) { r.y = -20; r.x = Math.random() * (G.W + 120) - 60; }
    if (r.x > G.W) r.x -= G.W;
  }
  if (G.player.inv.torch > 0) G.player.torchLit = st.darkness > 0.2;
};

G.updateCamera = function (dt) {
  const p = G.player;
  let tx = p.x, ty = p.y;
  // lean slightly toward the cursor for look-ahead
  const wm = G.screenToWorld(G.mouse.sx, G.mouse.sy);
  tx += G.clamp((wm.x - p.x) * 0.12, -90, 90);
  ty += G.clamp((wm.y - p.y) * 0.12, -70, 70);
  const k = Math.min(1, dt * 5);
  G.cam.x = G.lerp(G.cam.x, tx, k);
  G.cam.y = G.lerp(G.cam.y, ty, k);
  G.cam.x = G.clamp(G.cam.x, G.W / 2 - 60, G.MAP_W * G.TILE - G.W / 2 + 60);
  G.cam.y = G.clamp(G.cam.y, G.H / 2 - 60, G.MAP_H * G.TILE - G.H / 2 + 60);
};

/* ---------- boot ---------- */
G.initGame = function () {
  G.initCanvas();
  G.initInput();
  G.generateWorld(20261123);
  G.createPlayer();
  G.player.inv.meat = 2;
  G.player.inv.berries = 3;
  G.player.inv.fiber = 2;
  G.state.started = true;
  G.cam.x = G.player.x; G.cam.y = G.player.y;
  // village hearth
  G.placeBuilding('campfire', G.world.campX - 10, G.world.campY - 30);
  G.world.buildings[0].hp = 400; G.world.buildings[0].maxHp = 400;
  G.spawnInitialCreatures();
  G.ui.init();
  G.state.running = true;
  G.last = performance.now();
  requestAnimationFrame(G.loop);
};

G.loop = function (ts) {
  requestAnimationFrame(G.loop);
  let dt = (ts - G.last) / 1000;
  G.last = ts;
  if (!isFinite(dt) || dt < 0) dt = 0;
  dt = Math.min(dt, 0.05);
  G.dt = dt;
  G.time += dt;
  // Menu/help toggles must work while paused, so hotkeys run first.
  if (G.state.started) G.handleHotkeys();
  if (G.state.started && !G.state.paused) {
    G.updateSky(dt);
    G.updatePlayer(dt);
    G.updateCreatures(dt);
    G.updateProjectiles(dt);
    G.updateBaits(dt);
    G.updateProps(dt);
    G.updateCorpses(dt);
    G.updateRaids(dt);
    G.updateSpawns(dt);
    G.particles.update(dt);
    G.updateFloaters(dt);
  }
  G.updateCamera(dt);
  G.render(dt);
  G.ui.updateHUD(dt);
  G.endFrame();
};

G.handleHotkeys = function () {
  const st = G.state;
  if (G.just('KeyQ')) { G.ui.toggleMenu('craft'); }
  if (G.just('KeyV')) { G.ui.toggleMenu('build'); }
  if (G.just('Escape')) { G.ui.toggleMenu(null); }
  if (G.just('KeyH')) { st.showHelp = !st.showHelp; G.ui.refreshPause(); }
  if (st.paused) return;
  if (G.just('Digit1') && G.player.weapons.club) G.player.equip = 'club';
  if (G.just('Digit2') && G.player.weapons.spear) G.player.equip = 'spear';
  if (G.just('Digit3') && G.player.weapons.bow) G.player.equip = 'bow';
  if (G.key('KeyE') || G.just('KeyE')) G.doInteract();
  if (G.just('KeyB')) {
    const wm = G.screenToWorld(G.mouse.sx, G.mouse.sy);
    const d = G.dist(wm.x, wm.y, G.player.x, G.player.y);
    let bx = wm.x, by = wm.y;
    if (d > 240) {
      const a = Math.atan2(by - G.player.y, bx - G.player.x);
      bx = G.player.x + Math.cos(a) * 240; by = G.player.y + Math.sin(a) * 240;
    }
    G.dropBait(bx, by);
  }
  if (G.just('KeyF')) G.commandCompanion();
  if (G.just('KeyR')) G.eatFood();
};
