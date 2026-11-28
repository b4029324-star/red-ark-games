import * as THREE from 'three';
import { WORLD, buildTerrain, scatterDetail } from './world/terrain.js';
import { SkySystem } from './world/sky.js';
import { mergeStatic } from './world/merge.js';
import { buildTowns } from './world/town.js';
import { buildConstructionSites } from './world/construction.js';
import { buildCamp, buildRanch, buildHideout, buildStagecoachStop } from './world/locations.js';
import { Player } from './entities/player.js';
import { Input } from './core/input.js';
import { Particles } from './systems/particles.js';
import { Audio } from './systems/audio.js';
import { Hud } from './systems/hud.js';
import { Story } from './systems/story.js';
import { Inventory, rollLoot } from './systems/inventory.js';
import { ITEM_DEFS } from './systems/items.js';
import { GangSystem } from './systems/gangs.js';
import { PlayerGang } from './systems/gang.js';
import { PropertySystem } from './systems/property.js';
import { TownSystem } from './systems/npcs.js';
import { HuntingSystem } from './systems/hunting.js';
import { EncounterSystem } from './systems/encounters.js';
import { JobSystem } from './systems/jobs.js';
import { drawMap } from './systems/map.js';
import { renderWardrobe } from './systems/wardrobe.js';
import { mulberry32 } from './core/util.js';
import { terrainHeight } from './world/terrain.js';

const canvas = document.getElementById('viewport');
const FAST = new URLSearchParams(location.search).has('fast');

window.addEventListener('error', (e) => {
  const el = document.getElementById('boot-error');
  if (el) { el.classList.remove('hidden'); el.textContent = `JS error: ${e.message} @ ${e.filename}:${e.lineno}`; }
  document.title = 'ERR ' + e.message;
});
window.addEventListener('unhandledrejection', (e) => {
  const el = document.getElementById('boot-error');
  if (el) { el.classList.remove('hidden'); el.textContent = `Unhandled: ${e.reason}`; }
  document.title = 'ERR ' + e.reason;
});

function boot() {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(FAST ? 1 : Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = !FAST;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.18;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(68, window.innerWidth / window.innerHeight, 0.08, 1400);

  const sky = new SkySystem(scene, renderer);

  const world = {
    scene,
    colliders: [],
    windows: [],
    buildings: [],
    boxes: [],
    spinners: [],
    fires: [],
    campPos: null,
    shopSpots: [],
    interiors: [],
    houses: [],
  };

  const terrain = buildTerrain();
  scene.add(terrain);
  const rng = mulberry32(20260822);
  scatterDetail(scene, world.colliders, rng);
  buildTowns(world);
  buildCamp(world);
  buildRanch(world);
  buildHideout(world);
  buildStagecoachStop(world);
  buildConstructionSites(world);
  const properties = new PropertySystem(world);
  mergeStatic(scene, world);

  const input = new Input(canvas);
  const audio = new Audio();
  const particles = new Particles(scene);
  const hud = new Hud();
  const player = new Player(world, camera, input, audio, particles);

  // objective beacon
  const beamMat = new THREE.MeshBasicMaterial({
    color: 0xffcf80, transparent: true, opacity: 0.22, depthWrite: false,
    blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 1.4, 26, 12, 1, true), beamMat);
  beam.visible = false;
  scene.add(beam);
  const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshBasicMaterial({ color: 0xffdf9f }));
  diamond.visible = false;
  scene.add(diamond);

  const game = {
    scene, camera, renderer, world, sky, player, input, audio, particles, hud,
    enemies: [],
    extraTargets: [],
    sheet: null,
    dog: null,
    properties,
    state: 'menu',
    paused: false,
    time: 0,
    deathT: 0,
    deathShown: false,
    transition: 0,
    onEnemyShot() {},
  };
  game.story = new Story(game);
  player.game = game;
  game.inventory = new Inventory(player);
  game.gangs = new GangSystem(game);
  game.playerGang = new PlayerGang(game);
  game.townSystem = new TownSystem(game);
  game.hunting = new HuntingSystem(game);
  game.encounters = new EncounterSystem(game);
  game.jobs = new JobSystem(game);

  const clock = new THREE.Clock();

  function startGame() {
    if (game.state === 'play') return;
    audio.unlock();
    hud.showScreen(null);
    game.state = 'play';
    game.paused = false;
    hud.letterbox(false);
    if (!game.started) {
      game.started = true;
      game.story.start();
      game.gangs.setup();
      hud.message('Click to capture the mouse', 'lockhint', '');
    }
    requestLock();
  }

  function requestLock() {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    input.lock();
  }

  function openSheet(name) {
    if (game.state !== 'play' || game.paused || game.player.dead) return;
    game.sheet = name;
    input.unlock();
    if (name === 'inventory') hud.renderInventory(game);
    else if (name === 'gang') hud.renderGang(game);
    else if (name === 'wardrobe') renderWardrobe(game);
    else if (name === 'jobs') game.jobs.renderSheet();
    else if (name === 'map-sheet') {
      drawMap(document.getElementById('map-canvas'), game);
      const where = document.getElementById('map-where');
      if (where) where.textContent = game.townSystem?.town?.name || 'THE COUNTY';
    }
    document.getElementById(name)?.classList.remove('hidden');
    hud.hint(false);
  }

  function openWardrobe() {
    openSheet('wardrobe');
  }
  game.openWardrobe = openWardrobe;
  game.openSheet = openSheet;
  game.closeSheet = closeSheet;

  function closeSheet() {
    if (!game.sheet) return;
    document.getElementById(game.sheet)?.classList.add('hidden');
    game.sheet = null;
    if (game.state === 'play' && !game.paused) requestLock();
  }

  function togglePause(force) {
    if (game.state !== 'play') return;
    const next = force !== undefined ? force : !game.paused;
    game.paused = next;
    if (next) {
      hud.showScreen('pause');
      input.unlock();
    } else {
      hud.showScreen(null);
      requestLock();
    }
  }

  document.getElementById('btn-start')?.addEventListener('click', startGame);
  document.getElementById('btn-controls')?.addEventListener('click', () => {
    document.getElementById('controls-panel')?.classList.toggle('hidden');
  });
  document.getElementById('btn-resume')?.addEventListener('click', () => togglePause(false));
  document.getElementById('btn-restart')?.addEventListener('click', () => window.location.reload());
  document.getElementById('btn-again')?.addEventListener('click', () => window.location.reload());
  document.getElementById('btn-respawn')?.addEventListener('click', () => respawn());
  canvas.addEventListener('click', () => {
    if (game.state === 'play' && !game.paused && !game.sheet) requestLock();
  });

  document.getElementById('inventory')?.addEventListener('click', (e) => {
    const use = e.target.closest('[data-use]');
    if (use) {
      game.inventory.use(use.dataset.use);
      hud.renderInventory(game);
      return;
    }
    const sell = e.target.closest('[data-sell]');
    if (sell) {
      game.inventory.sell(sell.dataset.sell);
      hud.renderInventory(game);
      return;
    }
    if (e.target.closest('#btn-inv-close')) closeSheet();
  });

  document.getElementById('jobs')?.addEventListener('click', (e) => {
    if (e.target.closest('#btn-jobs-close')) closeSheet();
  });

  document.getElementById('wardrobe')?.addEventListener('click', (e) => {
    const wear = e.target.closest('[data-outfit]');
    if (wear) {
      game.player.applyOutfit(wear.dataset.outfit);
      renderWardrobe(game);
      hud.message(`Dressed as ${wear.textContent.trim().toLowerCase()}`, `outfit-${wear.dataset.outfit}`, 'good');
      return;
    }
    const buy = e.target.closest('[data-buy-outfit]');
    if (buy) {
      const id = buy.dataset.buyOutfit;
      if (game.player.buyOutfit(id)) {
        hud.message('New outfit bought and worn', `outfit-buy-${id}`, 'good');
      } else {
        hud.message('Not enough money for that outfit', 'outfit-poor', 'danger');
      }
      renderWardrobe(game);
      return;
    }
    if (e.target.closest('#btn-wardrobe-close')) closeSheet();
  });

  document.getElementById('map-sheet')?.addEventListener('click', (e) => {
    if (e.target.closest('#btn-map-close')) closeSheet();
  });

  document.getElementById('gang')?.addEventListener('click', (e) => {
    const sw = e.target.closest('[data-color]');
    if (sw) {
      game.playerGang.setSwatch(Number(sw.dataset.color));
      hud.renderGang(game);
      return;
    }
    if (e.target.closest('#btn-found-gang')) {
      const name = document.getElementById('gang-name-input')?.value || '';
      if (game.playerGang.found(name)) {
        hud.renderGang(game);
        hud.setQuest(hud.questTitleText, hud.questObjText);
      }
      return;
    }
    if (e.target.closest('#btn-recruit')) {
      if (game.playerGang.recruit()) hud.renderGang(game);
      return;
    }
    if (e.target.closest('#btn-dismiss-gang')) {
      game.playerGang.disband();
      hud.renderGang(game);
      return;
    }
    if (e.target.closest('#btn-gang-close')) closeSheet();
  });
  document.addEventListener('pointerlockchange', () => {
    if (!input.locked && game.state === 'play' && !game.paused && !game.sheet && !window.matchMedia('(pointer: coarse)').matches) {
      // Escape released the mouse: pause unless the player is mid-dialogue
      togglePause(true);
    }
  });

  function respawn() {
    const p = game.player;
    p.dead = false;
    p.health = p.maxHealth;
    p.stamina = 100;
    p.deadEye = 100;
    p.hurtTimer = 0;
    p.mounted = false;
    p.pos.set(WORLD.camp.x - 4, terrainHeight(WORLD.camp.x - 4, WORLD.camp.y + 6), WORLD.camp.y + 6);
    p.horse.root.position.set(WORLD.camp.x + 2, terrainHeight(WORLD.camp.x + 2, WORLD.camp.y + 8), WORLD.camp.y + 8);
    p.horseSpeed = 0;
    p.horseCalled = false;
    p.applyPosition();
    p.updateCamera(0, true);
    game.deathShown = false;
    game.deathT = 0;
    game.paused = false;
    hud.showScreen(null);
    hud.clearSubtitles();
    requestLock();
  }

  function buildingAt(pos) {
    for (const b of game.world.buildings) {
      const c = Math.cos(b.rot || 0), sn = Math.sin(b.rot || 0);
      const dx = pos.x - b.x, dz = pos.z - b.z;
      const lx = dx * c - dz * sn, lz = dx * sn + dz * c;
      if (Math.abs(lx) < b.w / 2 - 0.35 && Math.abs(lz) < b.d / 2 - 0.35) return b;
    }
    return null;
  }

  function findInteraction() {
    const p = game.player;
    if (p.dead) return null;
    const propHere = game.properties.inside(p.pos);
    const nearProp = game.properties.nearDoor(p.pos, 3.4);
    if (nearProp && !nearProp.owned && !propHere) {
      return {
        text: `Buy ${nearProp.name} · $${nearProp.price}`,
        action: () => game.properties.buy(nearProp, p, hud),
      };
    }
    if (propHere?.owned) {
      if (game.properties.nearBed(p.pos, propHere)) {
        return { text: `Sleep in ${propHere.name}`, action: () => game.properties.sleep(propHere, game) };
      }
      if (game.properties.nearWardrobe(p.pos, propHere)) {
        return { text: 'Open wardrobe', action: () => openSheet('wardrobe') };
      }
    }
    const job = game.jobs?.interaction(p);
    if (job) return job;
    const trader = game.townSystem?.trader;
    if (trader && !game.dog && Math.hypot(p.pos.x - trader.pos.x, p.pos.z - trader.pos.z) < 3.6) {
      return { text: 'Buy BUCK the dog · $35', action: () => game.townSystem.buyDog(game) };
    }
    const npc = game.townSystem?.nearest(p.pos, 3.4);
    if (npc) {
      return {
        text: `Talk to ${npc.title || npc.name}`,
        action: () => game.townSystem.talk(npc, game),
      };
    }
    return null;
  }

  function updateInteract() {
    const p = game.player;
    const act = findInteraction();
    game.interaction = act;
    p.inside = game.properties.inside(p.pos)?.name
      || buildingAt(p.pos)?.name
      || null;
    const el = document.getElementById('interact-hint');
    const txt = document.getElementById('interact-text');
    if (!el) return;
    if (act && !game.paused && game.state === 'play') {
      if (txt && txt.textContent !== act.text) txt.textContent = act.text;
      el.classList.remove('hidden');
    } else if (!el.classList.contains('hidden')) {
      el.classList.add('hidden');
    }
  }

  function update(dt) {
    game.time += dt;
    const p = game.player;

    if (game.state === 'menu') {
      // slow cinematic orbit around town while the menu is up
      const t = game.time * 0.06;
      camera.position.set(Math.sin(t) * 46, 26 + Math.sin(t * 0.7) * 4, Math.cos(t) * 46 + 10);
      camera.lookAt(0, 4, 8);
      sky.update(dt, new THREE.Vector3(0, 0, 10));
      particles.update(dt);
      audio.update(dt, { wind: 1, intensity: 0, night: sky.isNight });
      hud.hideLoading();
      return;
    }

    if (game.paused) {
      sky.update(0, p.pos);
      return;
    }

    if (game.sheet) {
      if (game.input.hit('inventory') || game.input.hit('gang') || game.input.hit('map')
        || game.input.hit('wardrobe') || game.input.hit('job') || game.input.hit('pause')) {
        closeSheet();
      } else {
        sky.update(0, p.pos);
      }
      return;
    }
    if (!p.dead) {
      if (game.input.hit('inventory')) { openSheet('inventory'); return; }
      if (game.input.hit('gang')) { openSheet('gang'); return; }
      if (game.input.hit('map')) { openSheet('map-sheet'); return; }
      if (game.input.hit('wardrobe')) { openSheet('wardrobe'); return; }
      if (game.input.hit('job')) { game.jobs.open(game); return; }
    }

    if (game.state === 'ending') {
      camera.lookAt(p.pos.x, p.pos.y + 1.4, p.pos.z);
      particles.update(dt);
      return;
    }

    // dead eye slows the world
    const slow = p.deadEyeOn ? 0.32 : 1;
    const sdt = dt * slow;

    // interact: ride / mount / be seated
    if (!p.dead) {
      if (game.input.hit('interact')) {
        if (game.hud.subtitleActive) {
          game.hud.advanceSubtitle();
        } else if (game.interaction) {
          game.interaction.action();
        }
      }
      if (game.input.hit('horse')) p.toggleHorse(game);
      if (game.input.hit('reload')) p.startReload();
      if (game.input.hit('pause')) togglePause();
      if (game.input.down('fire') && p.aiming) p.tryFire();
      if (game.input.hit('fire') && !p.aiming) p.tryFire();
    }

    p.update(sdt, game);
    game.story.update(dt);
    game.gangs.update(dt);
    game.playerGang.update(sdt, game);
    game.townSystem.update(dt, game);
    game.hunting.update(dt, game);
    game.encounters.update(dt, game);
    updateInteract();
    game.hud.update(dt, game);

    for (const e of game.enemies) {
      e.update(sdt, game);
      if (!e.alive && !e._reported) {
        e._reported = true;
        game.story.onKill(e);
        game.gangs.onKill(e);
        const loot = rollLoot(game.inventory, e, e.gang);
        if (loot) hud.message(`Looted ${ITEM_DEFS[loot.id].name}`, `loot-${e.name}-${game.time}`, 'good');
      }
      if (!e.alive && e.deadT > 45) {
        game.world.scene.remove(e.char.root);
        e.removeMe = true;
      }
    }
    if (game.enemies.some((e) => e.removeMe)) game.enemies = game.enemies.filter((e) => !e.removeMe);
    game.jobs.update(dt);

    // gunsmoke / reload timers
    if (p.reloadT > 0) {
      p.reloadT -= sdt;
      if (p.reloadT <= 0) p.finishReload();
    }
    p.fireCd = Math.max(0, p.fireCd - sdt);
    p.recoilKick = Math.max(0, p.recoilKick - sdt * 6);
    p.hitMarker = Math.max(0, p.hitMarker - dt);
    p.shake = Math.max(0, p.shake - dt * 2.6);
    if (p.hurtTimer > 0) p.hurtTimer -= dt;
    if (!p.dead && p.health < p.maxHealth && p.hurtTimer <= 0) {
      p.health = Math.min(p.maxHealth, p.health + dt * 2.6);
    }
    if (p.dead) {
      game.deathT += dt;
      if (game.deathT > 1.8 && !game.deathShown) {
        game.deathShown = true;
        hud.showDeath('The frontier takes another. Wake at camp and ride again.');
      }
    }

    // beacon
    const m = game.story.marker;
    if (m) {
      const y = terrainHeight(m.x, m.z);
      beam.visible = true;
      diamond.visible = true;
      beam.position.set(m.x, y + 13, m.z);
      diamond.position.set(m.x, y + 3.4 + Math.sin(game.time * 2) * 0.25, m.z);
      diamond.rotation.y += dt * 1.6;
      beamMat.opacity = 0.16 + Math.sin(game.time * 2.2) * 0.05;
    } else {
      beam.visible = false;
      diamond.visible = false;
    }

    // ambient life: windmill vanes, fire flicker, lit windows after dark
    const wt = game.time;
    for (const sp of game.world.spinners) sp.rotation.z += dt * 0.55;
    for (const f of game.world.fires) {
      const fl = 0.82 + Math.sin(wt * 13 + f.pos.x) * 0.1 + Math.sin(wt * 27 + f.pos.z) * 0.08;
      f.light.intensity = 6 * (0.70 + fl * 0.35);
      for (let i = 0; i < f.flames.length; i++) {
        const fm = f.flames[i];
        fm.scale.y = 0.85 + fl * 0.4 + Math.sin(wt * 9 + i * 2.1) * 0.1;
        fm.scale.x = fm.scale.z = 0.9 + Math.sin(wt * 7 + i) * 0.1;
      }
      for (let i = 0; i < f.smoke.length; i++) {
        const s = f.smoke[i];
        s.position.y = 1.2 + i * 0.8 + ((wt * 0.35 + i * 0.5) % 1.2);
        s.material.opacity = 0.11 * (1 - i / f.smoke.length) * (0.8 + fl * 0.25);
      }
    }
    const glow = sky.uniforms.uNight.value;
    for (const wm of game.world.windows) {
      if (wm && 'emissiveIntensity' in wm) wm.emissiveIntensity = glow * 1.9;
    }

    sky.update(dt, p.pos);
    particles.update(dt);
    audio.update(dt, {
      wind: 1,
      intensity: Math.min(1, game.enemies.filter((e) => e.alive && e.state === 'combat').length * 0.3),
      night: sky.isNight,
    });
  }

  function frame() {
    requestAnimationFrame(frame);
    const dt = Math.min(clock.getDelta(), 0.05);
    sky.follow(camera);
    try {
      update(dt);
      renderer.render(scene, camera);
    } catch (err) {
      showError(err);
    }
    input.endFrame();
  }

  function showError(err) {
    console.error(err);
    const el = document.getElementById('boot-error');
    if (el) {
      el.classList.remove('hidden');
      el.textContent = `Something broke on the frontier: ${err && err.message ? err.message : err}`;
    }
  }

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  document.addEventListener('mousedown', (e) => {
    if (e.button === 2) e.preventDefault();
  });
  document.addEventListener('contextmenu', (e) => e.preventDefault());

  // expose for debugging / tests
  window.RED_FRONTIER = {
    game, scene, renderer, camera, inventory: game.inventory, gangs: game.gangs,
    playerGang: game.playerGang, properties: game.properties, townSystem: game.townSystem,
    hunting: game.hunting, encounters: game.encounters, jobs: game.jobs, drawMap,
  };

  hud.showScreen('menu');
  hud.hideLoading();
  frame();
}

try {
  boot();
} catch (err) {
  console.error(err);
  const el = document.getElementById('boot-error');
  if (el) {
    el.classList.remove('hidden');
    el.textContent = `Could not start the game: ${err && err.stack ? err.stack : err}`;
  }
}
