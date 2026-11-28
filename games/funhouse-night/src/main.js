import * as THREE from 'three';
import { World, worldToCell } from './world.js';
import { decorate } from './props.js';
import { Player } from './player.js';
import { Clown } from './clown.js';
import { AudioEngine } from './audio.js';
import { UI } from './ui.js';
import { animateClown } from './clownModel.js';

const params = new URLSearchParams(location.search);
const testMode = params.has('test');

const canvas = document.getElementById('scene');
const isTouch = window.matchMedia?.('(pointer: coarse)').matches && navigator.maxTouchPoints > 0;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, isTouch ? 1 : 1.75));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = !isTouch;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.45;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x020304);
scene.fog = new THREE.FogExp2(0x05080b, 0.031);

const camera = new THREE.PerspectiveCamera(76, window.innerWidth / window.innerHeight, 0.045, 140);
camera.position.set(1, 1.62, 31.5);
scene.add(camera);

const ui = new UI();
const audio = new AudioEngine();
const world = new World(scene, renderer);
const props = decorate(world, scene, audio);
const player = new Player(camera, world, audio, ui);
const clown = new Clown(scene, world, audio, ui);

const state = {
  started: false,
  running: false,
  over: false,
  ending: false,
  endingT: 0,
  keys: 0,
  batteries: 0,
  scares: 0,
  startedAt: 0,
  warn20: false,
  warn5: false,
  centralSeen: false,
  lightWarned: false,
  closeWarned: false,
};

const flags = {
  mirrorHands: false,
  mannequin: false,
  apparition: 0,
  jackBox: false,
  jackT: 0,
};

const clock = new THREE.Clock();
let elapsed = 0;
let interactTimer = 0;
let currentTarget = null;
let roomTimer = 0;

player.onNoise = (amount) => clown.addNoise(amount * 0.55);
player.keysCollected = 0;

clown.onCatch = handleCaught;
clown.onAggro = () => {
  ui.flash(0.12, 200);
};

function stats() {
  return {
    keys: state.keys,
    batteries: state.batteries,
    scares: state.scares,
    time: formatTime(state.startedAt ? (performance.now() - state.startedAt) / 1000 : elapsed),
  };
}

function formatTime(seconds) {
  const s = Math.max(0, Math.floor(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function startGame() {
  if (state.started) return;
  state.started = true;
  state.running = true;
  state.startedAt = performance.now();
  audio.init();
  ui.hideStart();
  ui.setKeys(0);
  ui.setBars(player.stamina, player.battery, player.flashlightOn);
  ui.hideEnd();
  if (isTouch) document.getElementById('touch-controls').classList.remove('hidden');
  clock.getDelta();
  if (!testMode && !isTouch) canvas.requestPointerLock?.();
  setTimeout(() => {
    if (state.started && !state.over) ui.message('The door locks behind you. Find five keys.', 4.4, 'whisper');
  }, 1000);
  setTimeout(() => {
    if (state.started && !state.over && state.keys === 0) ui.message('Check the ticket booth. Follow the blood.', 4.2);
  }, 9000);
}

document.getElementById('start-button').addEventListener('click', startGame);
document.getElementById('resume-button').addEventListener('click', () => {
  audio.init();
  ui.hidePause();
  state.running = true;
  if (!testMode && !isTouch) {
    canvas.requestPointerLock?.();
    setTimeout(() => {
      if (state.running && document.pointerLockElement !== canvas) {
        ui.message('Click the screen to capture the mouse.', 3.5);
      }
    }, 500);
  }
});
document.getElementById('restart-button').addEventListener('click', () => location.reload());

canvas.addEventListener('click', () => {
  if (state.started && !state.over && !testMode && !isTouch && document.pointerLockElement !== canvas) canvas.requestPointerLock?.();
});

document.addEventListener('pointerlockchange', () => {
  if (testMode) return;
  const locked = document.pointerLockElement === canvas;
  if (locked) {
    ui.hidePause();
    state.running = !state.over && !state.ending;
  } else if (state.started && !state.over && !state.ending) {
    state.running = false;
    clearKeys();
    ui.showPause();
  }
});

document.addEventListener('pointerlockerror', () => {
  if (!state.started || state.over || state.ending) return;
  ui.hidePause();
  state.running = true;
  ui.message('Click the screen to capture the mouse.', 3.5);
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

window.addEventListener('blur', clearKeys);

function clearKeys() {
  player.keys.w = player.keys.a = player.keys.s = player.keys.d = player.keys.shift = false;
}

let dragLook = false;
canvas.addEventListener('mousedown', () => {
  if (state.running && !testMode && document.pointerLockElement !== canvas) dragLook = true;
});
window.addEventListener('mouseup', () => { dragLook = false; });

document.addEventListener('mousemove', (e) => {
  if ((document.pointerLockElement === canvas || dragLook) && state.running) {
    player.handleMouse(e.movementX || 0, e.movementY || 0);
  }
});

document.addEventListener('keydown', (e) => {
  if (!state.started || state.over || state.ending || !state.running) return;
  if (e.code === 'KeyW') player.keys.w = true;
  if (e.code === 'KeyA') player.keys.a = true;
  if (e.code === 'KeyS') player.keys.s = true;
  if (e.code === 'KeyD') player.keys.d = true;
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') player.keys.shift = true;
  if (e.code === 'KeyF' && !e.repeat) player.toggleFlashlight();
  if (e.code === 'KeyE' && !e.repeat) interact();
});

document.addEventListener('keyup', (e) => {
  if (e.code === 'KeyW') player.keys.w = false;
  if (e.code === 'KeyA') player.keys.a = false;
  if (e.code === 'KeyS') player.keys.s = false;
  if (e.code === 'KeyD') player.keys.d = false;
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') player.keys.shift = false;
});

if (isTouch) {
  const touchControls = document.getElementById('touch-controls');
  for (const btn of touchControls.querySelectorAll('[data-move]')) {
    const key = btn.dataset.move;
    const release = () => { player.keys[key] = false; btn.classList.remove('held'); };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (!state.running) return;
      try { btn.setPointerCapture(e.pointerId); } catch { /* synthetic or already released */ }
      player.keys[key] = true;
      btn.classList.add('held');
    });
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
  }
  for (const btn of touchControls.querySelectorAll('[data-act]')) {
    const act = btn.dataset.act;
    const release = () => { if (act === 'sprint') player.keys.shift = false; btn.classList.remove('held'); };
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (!state.running) return;
      if (act === 'sprint') { player.keys.shift = true; btn.classList.add('held'); }
      if (act === 'flash') player.toggleFlashlight();
      if (act === 'interact') interact();
    });
    btn.addEventListener('pointerup', release);
    btn.addEventListener('pointercancel', release);
  }

  let lookId = null, lookX = 0, lookY = 0;
  canvas.addEventListener('touchstart', (e) => {
    if (!state.running || lookId !== null) return;
    const t = e.changedTouches[0];
    lookId = t.identifier; lookX = t.clientX; lookY = t.clientY;
  }, { passive: true });
  canvas.addEventListener('touchmove', (e) => {
    if (!state.running || lookId === null) return;
    const t = Array.from(e.changedTouches).find((x) => x.identifier === lookId);
    if (!t) return;
    player.handleMouse((t.clientX - lookX) * 1.7, (t.clientY - lookY) * 1.7);
    lookX = t.clientX; lookY = t.clientY;
    e.preventDefault();
  }, { passive: false });
  const endLook = (e) => {
    if (Array.from(e.changedTouches).some((x) => x.identifier === lookId)) lookId = null;
  };
  canvas.addEventListener('touchend', endLook);
  canvas.addEventListener('touchcancel', endLook);
}

function updateInteraction() {
  currentTarget = world.raycastInteract(camera, 3.25);
  if (!currentTarget) { ui.prompt(null); return; }
  if (currentTarget.kind === 'item') {
    const it = currentTarget.item;
    ui.prompt(it.kind === 'key' ? 'TAKE RUSTY KEY' : 'TAKE BATTERY  +40%');
  } else if (currentTarget.kind === 'exit') {
    ui.prompt(state.keys >= 5 ? 'UNLOCK THE EXIT GATE' : `CHAINED GATE — ${5 - state.keys} KEYS MISSING`);
  }
}

function interact() {
  if (!currentTarget) return;
  if (currentTarget.kind === 'item') {
    const it = currentTarget.item;
    if (it.collected) return;
    it.collected = true;
    it.mesh.visible = false;
    if (it.kind === 'key') {
      state.keys += 1;
      player.keysCollected = state.keys;
      ui.setKeys(state.keys);
      audio.pickupKey();
      state.scares += 0;
      const lines = [
        'One key. It is warm, and wet.',
        'Two keys. The laughter is closer now.',
        'Three. Something just moved behind the mirrors.',
        'Four. Do not shine the light on him.',
        'Five. The gate. Run.',
      ];
      ui.message(lines[Math.min(4, state.keys - 1)], 3.6, state.keys >= 4 ? 'whisper' : '');
      if (state.keys === 1) clown.activate();
      if (state.keys === 5) {
        setTimeout(() => { if (!state.over) ui.message('The exit. South end of the lobby.', 3.5, 'whisper'); }, 3800);
      }
    } else {
      state.batteries += 1;
      player.addBattery(40);
      audio.pickupBattery();
      ui.message(state.batteries === 1 ? 'Battery. The beam steadies.' : 'Another battery. +40%', 2.4);
    }
    currentTarget = null;
    ui.prompt(null);
  } else if (currentTarget.kind === 'exit') {
    if (state.keys >= 5) startEnding();
    else {
      audio.gateRattle();
      ui.message(`The chain holds. ${5 - state.keys} key${5 - state.keys === 1 ? '' : 's'} still missing.`, 3);
      world.blackout(0.35);
      clown.addNoise(0.4);
    }
  }
}

function startEnding() {
  if (state.ending || state.over) return;
  state.ending = true;
  state.endingT = 0;
  player.setEnabled(false);
  clearKeys();
  audio.gateUnlock();
  ui.gateFlash();
  ui.setGateOpen();
  ui.prompt(null);
  if (document.pointerLockElement === canvas) document.exitPointerLock();
}

function handleCaught() {
  if (state.over || state.ending) return;
  state.over = true;
  state.running = false;
  state.scares += 1;
  player.setEnabled(false);
  player.dead = true;
  clearKeys();
  const fwd = player.getLookDirection();
  fwd.y = 0; fwd.normalize();
  const p = player.position.clone().addScaledVector(fwd, 1.2);
  clown.root.visible = true;
  clown.root.position.set(p.x, 0, p.z);
  clown.root.rotation.y = Math.atan2(player.position.x - p.x, player.position.z - p.z);
  animateClown(clown.model, 0.016, 6, 'chase', elapsed);
  audio.lethalScare();
  ui.showScare("DON'T SCREAM");
  ui.prompt(null);
  if (document.pointerLockElement === canvas) document.exitPointerLock();
  setTimeout(() => {
    ui.hideScare();
    ui.showEnd('lose', stats());
  }, 3300);
}

function roomName() {
  const c = worldToCell(player.position.x, player.position.z);
  const room = world.nearestRoomPoint(c.cx, c.cz);
  if (!room) return 'PASSAGEWAY';
  return {
    lobby: 'MAIN LOBBY',
    ticket: 'TICKET BOOTH',
    central: 'THE RING',
    mirrors: 'HALL OF MIRRORS',
    prize: 'PRIZE GALLERY',
    backstage: 'BACKSTAGE DRESSING ROOM',
    north: 'PROP ROOM',
  }[room.name] || 'THE LAUGHING HOUSE';
}

function updateItems(dt) {
  for (const it of world.items) {
    if (it.collected) continue;
    const s = it.kind === 'key' ? 1.15 : 0.35;
    it.mesh.rotation.y += dt * s;
    const bob = Math.sin(elapsed * 2.1 + it.phase) * (it.kind === 'key' ? 0.045 : 0.02);
    it.mesh.position.y = it.baseY + bob;
  }
}

function updateScares(dt) {
  const camPos = camera.getWorldPosition(new THREE.Vector3());
  const camDir = player.getLookDirection();

  // first entry into the central ring: blackout + laugh
  if (!state.centralSeen && player.position.z < 18.2 && Math.abs(player.position.x) < 13.5) {
    state.centralSeen = true;
    world.blackout(1.15);
    audio.stinger();
    audio.laugh(0.07);
    ui.message('The lights die. Something laughs.', 3.4, 'whisper');
    clown.addNoise(0.35);
  }

  // mirror hands slam
  const mh = props.mirrorHands;
  if (!flags.mirrorHands && !mh.triggered) {
    const mp = new THREE.Vector3(mh.mirror.x, 1.7, mh.mirror.z);
    const to = mp.clone().sub(camPos);
    const dist = to.length();
    to.normalize();
    if (dist < 7 && camDir.dot(to) > 0.5) {
      flags.mirrorHands = true;
      mh.triggered = true;
      mh.t = 0;
      mh.group.visible = true;
      mh.mirror.crack.material.opacity = 1;
      mh.mirror.crack.material.needsUpdate = true;
      state.scares += 1;
      audio.mirrorSlam();
      clown.addNoise(0.55);
      ui.flash(0.16, 180);
      ui.message('Something is behind the glass.', 2.6, 'whisper');
    }
  }
  if (mh.triggered && mh.group.visible) {
    mh.t += dt;
    mh.group.position.z = 0.055 + 0.35 * Math.min(1, mh.t / 0.13) - 0.16 * Math.max(0, Math.min(1, (mh.t - 1.1) / 0.8));
    mh.group.rotation.z = Math.sin(mh.t * 22) * 0.012;
    if (mh.t > 2.2) mh.group.visible = false;
  }

  // mannequin turns into the clown
  if (!flags.mannequin) {
    const m = props.mannequin;
    const mp = new THREE.Vector3(m.x, 1.5, m.z);
    const to = mp.clone().sub(camPos);
    const dist = to.length();
    to.normalize();
    if (dist < 8.5 && camDir.dot(to) > 0.55 && world.lineOfSight(camPos, mp)) {
      flags.mannequin = true;
      flags.apparition = 1.65;
      m.group.visible = false;
      const app = props.apparition;
      app.active = true;
      app.model.root.visible = true;
      app.model.root.position.set(m.x, 0, m.z);
      app.model.root.rotation.y = Math.atan2(player.position.x - m.x, player.position.z - m.z);
      state.scares += 1;
      audio.stinger();
      audio.laugh(0.06);
      clown.addNoise(0.9);
      ui.flash(0.22, 140);
      ui.message('It was never a mannequin.', 2.4, 'whisper');
    }
  }
  if (flags.apparition > 0) {
    flags.apparition -= dt;
    const app = props.apparition;
    app.model.root.rotation.y = Math.atan2(player.position.x - app.model.root.position.x, player.position.z - app.model.root.position.z);
    animateClown(app.model, dt, 0, 'stalk', elapsed);
    if (flags.apparition <= 0) {
      app.active = false;
      app.model.root.visible = false;
    }
  }

  // jack-in-the-box trap
  const jb = props.jackBox;
  if (!flags.jackBox && !jb.triggered) {
    const d = player.position.distanceTo(jb.group.position);
    if (d < 6.4) {
      flags.jackBox = true;
      jb.triggered = true;
      jb.open = true;
      jb.t = 0;
      flags.jackT = 0;
      jb.spring.visible = true;
      jb.head.visible = true;
      state.scares += 1;
      audio.honk();
      audio.laugh(0.06);
      clown.addNoise(0.6);
      ui.flash(0.18, 120);
      ui.message('A jack-in-the-box. Still wound up.', 2.4, 'whisper');
    }
  }
  if (jb.triggered) {
    jb.t += dt;
    const k = Math.min(1, jb.t / 0.22);
    jb.lid.rotation.x = -2.25 * k;
    jb.spring.scale.y = 0.35 + 1.35 * Math.min(1, jb.t / 0.5);
    jb.head.position.y = 0.92 + 1.32 * Math.min(1, jb.t / 0.34);
    jb.head.rotation.z = Math.sin(jb.t * 9) * 0.1;
    jb.head.rotation.y = Math.atan2(player.position.x - jb.group.position.x, player.position.z - jb.group.position.z);
    if (jb.t > 0.4 && jb.t - dt <= 0.4) audio.laugh(0.08);
  }

  // first time the clown is caught in the beam
  if (!state.lightWarned && clown.activated && clown.exposure > 0.45 && clown.distance < 20) {
    state.lightWarned = true;
    ui.message("Don't hold the light on him.", 2.6, 'whisper');
  }
  // close proximity warning
  if (!state.closeWarned && clown.activated && clown.distance < 7) {
    state.closeWarned = true;
    audio.whisper();
    ui.message('He is right there.', 2.2, 'whisper');
  }
}

function updateHud() {
  ui.setBars(player.stamina, player.battery, player.flashlightOn);
  ui.setHeart(clown.proximity, clown.aggro);
  if (player.battery < 20 && !state.warn20) {
    state.warn20 = true;
    audio.flashlightClick(true, true);
    ui.message('The battery is dying.', 2.8);
  }
  if (player.battery < 5 && !state.warn5) {
    state.warn5 = true;
    ui.message('Almost dark.', 2.4, 'whisper');
  }
}

function tick(dt) {
  player.update(dt, elapsed);
  clown.update(dt, elapsed, player);
  world.update(dt, elapsed);
  updateItems(dt);
  updateScares(dt);
  updateHud();

  interactTimer -= dt;
  if (interactTimer <= 0) {
    interactTimer = 0.07;
    updateInteraction();
  }

  roomTimer -= dt;
  if (roomTimer <= 0) {
    roomTimer = 0.6;
    ui.room(roomName());
  }

  audio.update(dt, {
    proximity: clown.proximity,
    sprinting: player.sprinting,
    stamina: player.stamina,
    aggro: clown.aggro,
  });
}

function tickEnding(dt) {
  if (state.over) return;
  state.endingT += dt;
  world.exitGate.position.y = Math.min(3.9, state.endingT * 2.1);
  if (state.endingT > 0.3) world.update(dt, elapsed);
  if (state.endingT > 3.1) {
    state.ending = false;
    state.over = true;
    state.running = false;
    audio.win();
    ui.showEnd('win', stats());
  }
}

function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), 0.05);
  elapsed += dt;

  if (state.running && state.started && !state.over && !state.ending) {
    tick(dt);
  } else if (state.ending) {
    tickEnding(dt);
  } else if (state.started && !state.over) {
    // paused: keep the dark room alive, but frozen
    renderer.render(scene, camera);
    return;
  }

  renderer.render(scene, camera);
}

window.addEventListener('error', (e) => {
  console.error('RUNTIME ERROR', e.message, e.filename, e.lineno);
});

// test / debug hooks
window.__funhouse = {
  state, player, clown, world, props, ui, audio, camera, renderer,
  start: startGame,
  teleport(x, z, yaw = 0) {
    player.teleport(x, z, yaw);
    camera.position.set(x, player.eye, z);
    camera.rotation.set(player.pitch, yaw, 0);
    camera.updateMatrixWorld(true);
  },
  look(yaw, pitch = 0) {
    player.yaw = yaw;
    player.pitch = pitch;
    camera.rotation.set(pitch, yaw, 0);
    camera.updateMatrixWorld(true);
  },
  collectAllKeys() {
    for (const item of world.items) {
      if (item.kind !== 'key' || item.collected) continue;
      item.collected = true;
      item.mesh.visible = false;
      state.keys += 1;
    }
    player.keysCollected = state.keys;
    ui.setKeys(state.keys);
  },
  setBattery(v) { player.battery = v; },
  activateClown() { clown.activate(); },
  giveKeys(n) {
    state.keys = n; player.keysCollected = n; ui.setKeys(n);
  },
  step(n = 1, dt = 1 / 60) {
    for (let i = 0; i < n; i++) {
      elapsed += dt;
      if (state.ending) tickEnding(dt);
      else tick(dt);
    }
  },
};

ui.hideLoading();
if (testMode) {
  startGame();
}
loop();
