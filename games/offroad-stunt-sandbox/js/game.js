import * as THREE from '../vendor/three.module.js';
import { VEHICLES, VEHICLE_LIST } from './specs.js';
import { VehiclePhysics } from './physics.js';
import { Terrain } from './terrain.js';
import { World } from './world.js';
import { VehicleModel } from './vehicles.js';
import { RiderModel } from './rider.js';
import { Particles } from './particles.js';
import { GameAudio } from './audio.js';
import { ChaseCamera } from './camera.js';
import { TrickSystem, TRICKS, TRICK_ORDER } from './tricks.js';
import { loadProfile, saveProfile } from './store.js';
import { CustomizeUI } from './customize-ui.js';
import { HUD } from './hud.js';
import { TiltSteering } from './tilt.js';

const $ = (id) => document.getElementById(id);
const CAM_LABEL = { chase: 'CHASE CAM', low: 'LOW WHEELIE CAM', trick: 'TRICK CAM' };

/* ---------------- renderer / scene ---------------- */
const canvas = $('c');
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
} catch (err) {
  $('loader').innerHTML = '<div class="load-inner"><p>This browser could not start WebGL.<br>Try Chrome, Edge or Firefox with hardware acceleration on.</p></div>';
  throw err;
}
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.06;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(62, window.innerWidth / window.innerHeight, 0.08, 900);

const terrain = new Terrain();
terrain.build(scene);
const world = new World(terrain);
world.build(scene);
const particles = new Particles(scene, terrain);
const audio = new GameAudio();
const chase = new ChaseCamera(camera, terrain);
const hud = new HUD();
const tricks = new TrickSystem(audio);

const profile = loadProfile(VEHICLES, VEHICLE_LIST);
const rider = new RiderModel();
rider.setGear(profile.gear);

/* ---------------- vehicle lifecycle ---------------- */
const START = { x: 0, z: 148, yaw: 0 };
let vehicleId = VEHICLE_LIST.includes(profile.vehicle) ? profile.vehicle : VEHICLE_LIST[0];
let vp = null;
let model = null;

function spawnPoint() {
  return { x: START.x, z: START.z, yaw: START.yaw };
}

function setVehicle(id) {
  if (!VEHICLES[id]) id = VEHICLE_LIST[0];
  if (model) scene.remove(model.group);
  vehicleId = id;
  vp = new VehiclePhysics(VEHICLES[id]);
  const sp = spawnPoint();
  vp.reset(sp.x, sp.z, sp.yaw, terrain.heightAt(sp.x, sp.z) + vp.restHeight);
  model = new VehicleModel(VEHICLES[id], profile.bikes[id] || {});
  scene.add(model.group);
  rider.clearRagdoll(model.group);
  hud.setVehicle(VEHICLES[id]);
  chase.snap(vp);
  audio.startEngine(VEHICLES[id]);
  tricks.reset();
  crashState.active = false;
  crashState.t = 0;
  mud = 0;
  model.setMud(0);
}

/* ---------------- input ---------------- */
const keys = new Set();
const touchState = { throttle: false, brake: false, left: false, right: false, lean: false, trick: false };
const input = { throttle: 0, brake: 0, steer: 0, lean: 0, airPitch: 0, airYaw: 0, airRoll: 0, trick: null };
let heldTrick = null;

/* ---------------- tilt steering ---------------- */
const tilt = new TiltSteering();
const onTilt = (e) => tilt.sample(e.beta, e.gamma);
const tiltAvailable = () => typeof window.DeviceOrientationEvent === 'object' || typeof window.DeviceOrientationEvent === 'function';

function syncTiltButton() {
  const b = document.querySelector('#touch .tbtn[data-k="tilt"]');
  if (b) b.classList.toggle('on', tilt.enabled);
}

async function enableTilt() {
  if (!tiltAvailable()) { hud.toast('NO TILT SENSOR', 1.6); return false; }
  const DOE = window.DeviceOrientationEvent;
  if (typeof DOE.requestPermission === 'function') {
    try {
      if ((await DOE.requestPermission()) !== 'granted') {
        hud.toast('TILT PERMISSION DENIED', 2.0);
        return false;
      }
    } catch (err) {
      hud.toast('TILT PERMISSION DENIED', 2.0);
      return false;
    }
  }
  window.addEventListener('deviceorientation', onTilt);
  tilt.setEnabled(true);
  profile.tilt = true;
  saveProfile(profile);
  syncTiltButton();
  hud.toast('TILT STEERING · HOLD THE PHONE LEVEL', 2.6);
  // Some pages (an iframe without sensor permission) accept the listener but
  // never deliver a reading, so say so instead of leaving a dead setting on.
  const seen = tilt.samples;
  setTimeout(() => {
    if (tilt.enabled && tilt.samples === seen) disableTilt('NO TILT DATA · USE THE BUTTONS');
  }, 3000);
  return true;
}

function disableTilt(msg = 'TILT STEERING OFF') {
  window.removeEventListener('deviceorientation', onTilt);
  tilt.setEnabled(false);
  profile.tilt = false;
  saveProfile(profile);
  syncTiltButton();
  hud.toast(msg, 2.0);
}

function toggleTilt() {
  if (tilt.enabled) disableTilt();
  else enableTilt();
}

function pollInput() {
  const k = keys;
  let throttle = k.has('KeyW') ? 1 : 0;
  let brake = k.has('KeyS') ? 1 : 0;
  let steer = (k.has('KeyD') ? 1 : 0) - (k.has('KeyA') ? 1 : 0);
  let lean = (k.has('ArrowUp') ? 1 : 0) - (k.has('ArrowDown') ? 1 : 0);

  if (touchState.throttle) throttle = 1;
  if (touchState.brake) brake = 1;
  if (touchState.left) steer = -1;
  if (touchState.right) steer = 1;
  if (touchState.lean) lean = 1;
  if (steer === 0 && !touchState.left && !touchState.right && tilt.enabled) steer = tilt.value();

  input.throttle = throttle;
  input.brake = brake;
  input.steer = steer;
  input.lean = lean;
  input.trick = heldTrick || (touchState.trick ? 'nac' : null);

  if (!vp.grounded) {
    input.airPitch = lean;
    input.airYaw = steer * 0.75;
    input.airRoll = steer * 0.55;
  } else {
    input.airPitch = 0;
    input.airYaw = 0;
    input.airRoll = 0;
  }
}

const TRICK_KEYS = { Digit1: 0, Digit2: 1, Digit3: 2, Digit4: 3, Digit5: 4 };

window.addEventListener('keydown', (e) => {
  if (e.repeat) return;
  if (e.code === 'Space') e.preventDefault();
  keys.add(e.code);
  if (TRICK_KEYS[e.code] != null) heldTrick = TRICK_ORDER[TRICK_KEYS[e.code]];
  if (e.code === 'KeyR') resetRider(false);
  if (e.code === 'KeyC') cycleCam();
  if (e.code === 'KeyT') toggleTilt();
  if (e.code === 'Escape') togglePause();
  if (e.code === 'KeyM') { profile.muted = !profile.muted; audio.setMuted(profile.muted); saveProfile(profile); hud.toast(profile.muted ? 'SOUND OFF' : 'SOUND ON', 1.2); }
  if (e.code === 'Enter' && state.inMenu) startRide();
});
window.addEventListener('keyup', (e) => {
  keys.delete(e.code);
  if (TRICK_KEYS[e.code] != null) heldTrick = null;
});
window.addEventListener('blur', () => { keys.clear(); heldTrick = null; });

/* ---------------- touch ---------------- */
if (('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0) {
  $('touch').classList.remove('hidden');
}
$('touch').addEventListener('pointerdown', (e) => {
  const b = e.target.closest('.tbtn');
  if (!b) return;
  e.preventDefault();
  const k = b.dataset.k;
  if (k === 'cam') { cycleCam(); return; }
  if (k === 'reset') { resetRider(false); return; }
  if (k === 'tilt') { toggleTilt(); return; }
  touchState[k] = true;
  b.classList.add('active');
});
const clearTouch = (e) => {
  const b = e.target.closest && e.target.closest('.tbtn');
  if (!b) return;
  const k = b.dataset.k;
  if (k in touchState) touchState[k] = false;
  b.classList.remove('active');
};
$('touch').addEventListener('pointerup', clearTouch);
$('touch').addEventListener('pointercancel', clearTouch);
$('touch').addEventListener('pointerleave', clearTouch);

/* ---------------- state ---------------- */
const state = { inMenu: true, paused: false, started: false };
const crashState = { active: false, t: 0 };
let mud = 0;

function startRide() {
  state.inMenu = false;
  state.paused = false;
  $('menu').classList.add('hidden');
  $('pause').classList.add('hidden');
  audio.init();
  audio.resume();
  audio.setMuted(profile.muted);
  audio.setVolume(profile.volume);
  chase.snap(vp);
  if (!state.started) {
    state.started = true;
    hud.toast('HOLD ↑ TO WHEELIE · 1–5 FOR TRICKS', 3.4);
  }
  // RIDE is a user gesture, which is the only moment iOS allows the sensor prompt.
  if (!tilt.enabled && profile.tilt !== false && (('ontouchstart' in window) || (navigator.maxTouchPoints || 0) > 0)) {
    enableTilt();
  }
}

function togglePause() {
  if (state.inMenu || cust.visible) return;
  state.paused = !state.paused;
  $('pause').classList.toggle('hidden', !state.paused);
  if (state.paused) { keys.clear(); heldTrick = null; }
}

function cycleCam() {
  const m = chase.cycle();
  hud.setCam(CAM_LABEL[m] || m.toUpperCase());
  profile.cam = m;
  saveProfile(profile);
}

function resetRider(crash) {
  if (!vp) return;
  const x = vp.pos.x;
  const z = vp.pos.z;
  vp.respawn(terrain, x, z);
  if (crashState.active) rider.clearRagdoll(model.group);
  crashState.active = false;
  crashState.t = 0;
  tricks.combo = 1;
  tricks.comboTimer = 0;
  chase.snap(vp);
  if (!crash) hud.toast('RESET', 1.0);
}

function respawnAtStart() {
  vp.reset(START.x, START.z, START.yaw, terrain.heightAt(START.x, START.z) + vp.restHeight);
  if (crashState.active) rider.clearRagdoll(model.group);
  crashState.active = false;
  crashState.t = 0;
  chase.snap(vp);
}

/* ---------------- customization ---------------- */
const cust = new CustomizeUI({
  root: $('cust'),
  vehicles: VEHICLES,
  vehicleIds: VEHICLE_LIST,
  profile,
  selected: vehicleId,
  onGear: (gear) => {
    profile.gear = gear;
    rider.setGear(gear);
    saveProfile(profile);
  },
  onBike: (id, style) => {
    profile.bikes[id] = style;
    if (id === vehicleId && model) model.setStyle(style);
    saveProfile(profile);
  },
  onSelect: (id) => {
    profile.vehicle = id;
    saveProfile(profile);
    setVehicle(id);
    respawnAtStart();
  },
  onClose: () => {
    cust.close();
    startRide();
  },
});

function openGarage() {
  keys.clear();
  heldTrick = null;
  cust.open(profile, vehicleId);
  $('menu').classList.add('hidden');
  $('pause').classList.add('hidden');
  state.paused = true;
  state.inMenu = false;
}

$('playBtn').onclick = startRide;
$('garageBtn').onclick = openGarage;
$('garageBtn2').onclick = openGarage;
$('resumeBtn').onclick = () => togglePause();
$('restartBtn').onclick = () => {
  tricks.reset();
  respawnAtStart();
  togglePause();
};
$('camBtn').onclick = cycleCam;

/* ---------------- boot ---------------- */
setVehicle(vehicleId);
if (profile.cam && profile.cam !== 'chase') { chase.setMode(profile.cam); }
hud.setCam(CAM_LABEL[chase.mode] || 'CHASE CAM');
$('loader').classList.add('hidden');

window.addEventListener('resize', fitViewport);

function fitViewport() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
}

// Turning the phone changes the held pose, so re-zero the tilt and drop any
// button that was held while the layout moved under the thumb.
function onScreenTurn() {
  keys.clear();
  heldTrick = null;
  for (const k in touchState) touchState[k] = false;
  document.querySelectorAll('#touch .tbtn.active').forEach((b) => b.classList.remove('active'));
  if (tilt.enabled) tilt.calibrate();
  fitViewport();
}
window.addEventListener('orientationchange', onScreenTurn);
if (window.screen && screen.orientation && screen.orientation.addEventListener) {
  screen.orientation.addEventListener('change', onScreenTurn);
}

/* ---------------- main loop ---------------- */
const STEP = 1 / 120;
let acc = 0;
let last = performance.now();
let lastLandingRef = null;
const events = [];

function handleEvents() {
  for (const ev of events) {
    if (ev.type === 'trick') hud.popup(ev.name, '', ev.points);
    else if (ev.type === 'score' && ev.points >= 100) hud.popup(ev.label, 'small', ev.points);
    else if (ev.type === 'bail') hud.popup('BAILED · COMBO LOST', 'bail');
    else if (ev.type === 'landing') {
      if (ev.quality === 'sketchy') hud.toast('SKETCHY LANDING', 1.1);
      else if (ev.quality === 'clean' && ev.airTime > 1.1) hud.toast('CLEAN LANDING', 0.9);
    }
  }
  events.length = 0;
}

function tick(dt, override) {
  tilt.update(dt);
  if (override) Object.assign(input, override); else pollInput();
  acc += dt;
  let n = 0;
  while (acc >= STEP && n < 6) {
    vp.step(STEP, terrain, input);
    acc -= STEP;
    n++;
  }
  if (n === 6) acc = 0;
  terrain.collide(vp);

  // landing feedback
  if (vp.lastLanding && vp.lastLanding !== lastLandingRef) {
    lastLandingRef = vp.lastLanding;
    const imp = vp.lastLanding.impact;
    if (imp > 3) { audio.thud(Math.min(1.4, imp / 9)); chase.addShake(Math.min(0.9, imp / 22)); }
  }

  // crash -> ragdoll
  if (vp.crashed && !crashState.active) {
    crashState.active = true;
    crashState.t = 0;
    const wp = new THREE.Vector3();
    model.group.getWorldPosition(wp);
    const wq = new THREE.Quaternion().copy(model.group.quaternion);
    const vel = new THREE.Vector3(vp.vel.x, vp.vel.y, vp.vel.z);
    rider.detach(scene, wp, wq, vel);
    audio.crash();
    chase.addShake(1.3);
    hud.toast('BAILED — ' + (vp.crashReason || 'crash').toUpperCase(), 2.2);
  }
  if (crashState.active) {
    crashState.t += dt;
    rider.updateRagdoll(dt, terrain);
    if (crashState.t > 2.9) resetRider(true);
  } else {
    const pose = input.trick ? TRICKS[input.trick].pose : null;
    rider.update(vp, input, pose, dt);
  }

  // visuals
  model.update(vp, dt);
  vp.surfaceInfo = terrain.surfaceAt(vp.pos.x, vp.pos.z);
  particles.wheelEffects(vp, dt, vp.speed);
  particles.update(dt);
  world.update(dt, vp.pos);
  chase.update(dt, vp, input);

  // mud accumulates on dirt, burns off on tarmac
  const sid = vp.surface;
  if (!vp.crashed && vp.grounded && vp.speed > 2.5 && (sid === 2 || sid === 3 || sid === 4 || sid === 5)) {
    mud = Math.min(1, mud + dt * (sid === 5 ? 0.06 : 0.022) * Math.min(1, vp.speed / 8));
  } else {
    mud = Math.max(0, mud - dt * 0.004);
  }
  model.setMud(mud);

  // audio
  audio.updateEngine(vp.rpm, vp.throttleSmooth, vp.speed, vp.rearSlip, sid, !vp.grounded);

  // scoring
  tricks.update(dt, vp, input, events);
  handleEvents();
  hud.update(dt, vp, tricks);
}

function frame(now) {
  requestAnimationFrame(frame);
  let dt = (now - last) / 1000;
  last = now;
  if (!(dt > 0)) dt = 0.016;
  dt = Math.min(dt, 0.05);

  const live = !state.paused && !state.inMenu && !cust.visible;

  if (live) {
    tick(dt);
  } else {
    particles.update(dt);
    world.update(dt, vp.pos);
    if (cust.visible) {
      // slow orbit around the parked bike in the garage
      custT += dt;
      const r = 6.2;
      camera.position.set(vp.pos.x + Math.sin(custT * 0.35) * r, vp.pos.y + 2.3, vp.pos.z + Math.cos(custT * 0.35) * r);
      camera.lookAt(vp.pos.x, vp.pos.y + 0.75, vp.pos.z);
      rider.update(vp, { throttle: 0, brake: 0, steer: 0, lean: 0 }, null, dt);
      model.update(vp, dt);
    } else {
      chase.update(dt, vp, input);
    }
  }

  renderer.render(scene, camera);
}

let custT = 0;
requestAnimationFrame(frame);

// expose a tiny debug handle for automated checks
window.__game = {
  get vp() { return vp; },
  get model() { return model; },
  get vehicleId() { return vehicleId; },
  get cust() { return cust; },
  get rider() { return rider; },
  get input() { return input; },
  tricks, hud, terrain, camera, chase, state, profile, renderer, scene, tick,
  setVehicle, resetRider, startRide, tilt, enableTilt, disableTilt,
};
