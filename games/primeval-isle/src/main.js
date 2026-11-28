// Bootstrap: game loop, input, camera and wiring of every system.
import { createWorld, findSpawn } from './world/world.js';
import { createPlayer, updatePlayer, playerAttack, playerInteract, selectSlot, toggleAmmo, findInteract } from './entities/player.js';
import { updateCreature, cullCreatures, nearestTamed, nearestCreature, cycleMode } from './entities/creature.js';
import { updateProjectiles } from './entities/projectile.js';
import { updateEffects } from './systems/effects.js';
import { updateSurvival, respawn } from './systems/survival.js';
import { updateNodes } from './systems/gathering.js';
import { updateSpawner, seedPopulation } from './systems/spawner.js';
import { createBuildState, toggleBuild, placeStructure, updateGhost, exitBuild, selectBuild } from './systems/building.js';
import { forceFeedNarco } from './systems/taming.js';
import { createUI } from './ui/ui.js';
import { createRenderer, setWorld, screenToWorld } from './render/renderer3d.js';
import { saveGame, readSave, applySave, hasSave, clearSave } from './save.js';


const canvas = document.getElementById('canvas');
const minimap = document.getElementById('minimap');
const renderer = createRenderer(canvas, minimap);

const game = {
  world: null,
  player: null,
  creatures: [],
  projectiles: [],
  particles: [],
  floats: [],
  camera: { x: 0, y: 0 },
  input: { keys: {}, mouse: { x: 0, y: 0 }, mouseWorld: { x: 0, y: 0 }, down: false },
  time: 0,
  totalTime: 0,
  timeOfDay: 0.33,
  day: 1,
  spawnT: 0,
  build: createBuildState(),
  ui: null,
  started: false,
  paused: false,
  deathReason: '',
  spawnPoint: { x: 0, y: 0 },
  autosaveT: 60,
};

// expose for debugging in the console and for the UI layer
window.game = game;
game.selectSlot = (i) => selectSlot(game, i);
game.respawn = () => respawn(game);

function ensureUI() {
  if (!game.ui) createUI(game);
  else game.ui.refreshAll();
}

function newGame(seed = 7331) {
  clearSave();
  const world = createWorld(seed);
  setWorld(world);
  game.world = world;
  const spawn = findSpawn(world);
  game.spawnPoint = spawn;
  game.player = createPlayer(spawn.x, spawn.y);
  game.creatures = [];
  game.projectiles = [];
  game.particles = [];
  game.floats = [];
  game.time = 0;
  game.totalTime = 0;
  game.timeOfDay = 0.33;
  game.day = 1;
  game.spawnT = 0;
  game.autosaveT = 60;
  game.paused = false;
  game.started = true;
  game.camera.x = spawn.x;
  game.camera.y = spawn.y;
  game.build.active = false;
  ensureUI();
  seedPopulation(game, 26);
  game.ui.setStartVisible(false);
  game.ui.refreshAll();
  game.ui.toast('Washed ashore. Punch a tree and gather fiber.', 'good');
  startLoop();
}

function continueGame() {
  const data = readSave();
  if (!data) { newGame(); return; }
  applySave(game, data);
  setWorld(game.world);
  game.started = true;
  game.paused = false;
  ensureUI();
  seedPopulation(game, 20);
  game.ui.setStartVisible(false);
  game.ui.refreshAll();
  game.ui.toast(`Welcome back — day ${game.day}.`, 'good');
  startLoop();
}

// ------------------------------------------------------------------ loop
let lastT = performance.now();
let running = false;
let acc = 0;
const STEP = 1 / 60;

function startLoop() {
  if (running) return;
  running = true;
  lastT = performance.now();
  acc = 0;
  requestAnimationFrame(frame);
}

function frame(now) {
  const raw = Math.min(1, Math.max(0, (now - lastT) / 1000));
  lastT = now;
  if (game.started && !game.paused && game.player) {
    // Fixed-step simulation so a slow renderer (or a background tab) does not
    // slow the world down; at 60fps this is exactly one update per frame.
    acc += raw;
    let steps = 0;
    while (acc >= STEP && steps < 60) { update(STEP); acc -= STEP; steps++; }
    if (steps >= 60) acc = 0;
    game.autosaveT -= raw;
    if (game.autosaveT <= 0) {
      game.autosaveT = 60;
      saveGame(game);
    }
  }
  if (game.started && game.world) renderer.render(game);
  requestAnimationFrame(frame);
}

function syncPointerLock() {
  if (document.pointerLockElement !== canvas) return;
  const taming = document.getElementById('taming-panel');
  if (game.ui.isPanelOpen() || game.build.active || game.player.riding ||
      game.player.isDead || (taming && !taming.classList.contains('hidden'))) {
    document.exitPointerLock();
  }
}

function update(dt) {
  game.time += dt;
  updatePlayer(game, dt);
  updateSurvival(game, dt);

  for (let i = game.creatures.length - 1; i >= 0; i--) {
    updateCreature(game, game.creatures[i], dt);
  }
  cullCreatures(game);
  updateProjectiles(game, dt);
  updateEffects(game, dt);
  updateNodes(game, dt);
  updateSpawner(game, dt);
  updateGhost(game);

  if (game.input.down && !game.ui.isPanelOpen() && !game.build.active && game.player.riding) {
    playerAttack(game);
  }

  // proximity prompt
  const t = findInteract(game);
  if (game.build.active) {
    game.ui.setPrompt(`${game.build.selected ? 'Place with LMB · ' : ''}1-3 choose · Esc exit build mode`);
  } else if (t) {
    game.ui.setPrompt(`<kbd>E</kbd> ${t.label}`);
  } else if (game.player.riding) {
    game.ui.setPrompt('<kbd>E</kbd> dismount');
  } else {
    game.ui.setPrompt('');
  }
  game.ui.update(game, dt);
  syncPointerLock();
}

// ------------------------------------------------------------------ input
const keys = game.input.keys;
const BLOCK = new Set(['Tab', 'Space']);

window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (BLOCK.has(e.key) || ['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(k)) {
    e.preventDefault();
  }
  keys[k] = true;
  if (!game.started) return;

  if (k === 'escape') {
    if (game.ui.isPanelOpen()) game.ui.closePanel();
    else if (game.build.active) exitBuild(game);
    else if (game.player.riding) { /* handled by E */ }
    game.ui.closeTaming();
    return;
  }
  if (game.player.isDead) return;

  if (k === 'i' || e.key === 'Tab') { game.ui.togglePanel('inv'); return; }
  if (k === 'b') { toggleBuild(game); return; }
  if (k === 'm') { game.ui.toggleMapMode(); return; }
  if (k === 'f') { saveGame(game); return; }
  if (k === 'x') { toggleAmmo(game); return; }
  if (k === 'e') { playerInteract(game); return; }
  if (k === 't') {
    const c = nearestTamed(game, game.player.x, game.player.y, 700);
    if (c) cycleMode(game, c);
    else game.ui.toast('No tamed dino nearby (within 700m).', 'warn');
    return;
  }
  if (k === 'q') {
    const c = nearestCreature(game, game.player.x, game.player.y, 220, (x) => x.tameState === 'knocked' && !x.tamed);
    if (c) { forceFeedNarco(game, c); game.ui.openTaming(c); }
    else game.ui.toast('No unconscious creature nearby.', 'warn');
    return;
  }
  if (/^[1-8]$/.test(k)) {
    if (game.build.active) {
      const ids = ['foundation_thatch', 'wall_wood', 'campfire'];
      const id = ids[parseInt(k, 10) - 1];
      if (id) selectBuild(game, id);
    } else {
      selectSlot(game, parseInt(k, 10) - 1);
    }
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.key.toLowerCase()] = false;
});

canvas.addEventListener('mousemove', (e) => {
  game.input.mouse.x = e.clientX;
  game.input.mouse.y = e.clientY;
  updateMouseWorld();
});

function updateMouseWorld() {
  if (!game.player) return;
  const hit = screenToWorld(game.input.mouse.x, game.input.mouse.y);
  if (hit) {
    game.input.mouseWorld.x = hit.x;
    game.input.mouseWorld.y = hit.y;
  }
}

canvas.addEventListener('mousedown', (e) => {
  if (e.button !== 0 || !game.started || !game.player) return;
  updateMouseWorld();
  if (game.ui.isPanelOpen()) return;
  if (game.player.isDead) return;

  if (game.build.active) { placeStructure(game); return; }
  if (!game.player.riding && document.pointerLockElement !== canvas) {
    const req = canvas.requestPointerLock && canvas.requestPointerLock();
    if (req && req.catch) req.catch(() => {});
  }

  // Clicking an unconscious dino opens the taming panel.
  const mw = game.input.mouseWorld;
  const ko = nearestCreature(game, mw.x, mw.y, 46, (c) => c.tameState === 'knocked' && !c.tamed);
  if (ko) { game.ui.openTaming(ko); return; }

  const juv = nearestCreature(game, mw.x, mw.y, 40, (c) => c.juvenile && !c.tamed && c.tameState !== 'knocked');
  if (juv) { game.ui.toast('Press E next to the juvenile to claim it.', 'warn'); return; }

  game.input.down = true;
  playerAttack(game);
});

window.addEventListener('mouseup', (e) => {
  if (e.button === 0) game.input.down = false;
});
window.addEventListener('blur', () => { game.input.down = false; for (const k in keys) keys[k] = false; });
canvas.addEventListener('contextmenu', (e) => e.preventDefault());

// Continuous attack while holding the button.
setInterval(() => {
  if (game.input.down && game.started && !game.paused && !game.ui.isPanelOpen() && !game.build.active) {
    playerAttack(game);
  }
}, 90);

window.addEventListener('beforeunload', () => {
  if (game.started) saveGame(game);
});

// ------------------------------------------------------------------ start screen
const continueBtn = document.getElementById('continue-game');
if (hasSave()) {
  continueBtn.disabled = false;
  continueBtn.textContent = 'Continue';
} else {
  continueBtn.disabled = true;
  continueBtn.textContent = 'Continue (no save)';
}

document.getElementById('new-game').onclick = () => newGame();
continueBtn.onclick = () => continueGame();
