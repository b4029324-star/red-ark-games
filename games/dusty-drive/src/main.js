import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { createMaterials, clamp, damp, lerp } from './util.js';
import { AudioEngine } from './audio.js';
import { DesertWorld, makeItem } from './world.js';
import { Player } from './player.js';
import { GrabSystem } from './grab.js';
import { Car, MOUNTS, TOTAL_MOUNTS } from './car.js';
import { PART_DEFS } from './parts.js';
import { HUD } from './hud.js';
import { ZombieManager } from './zombies.js';
import { Dog } from './dog.js';
import { loadBoard, addEntry, bestMile, formatSecs, renderBoard } from './leaderboard.js';

const MILE = 1609.34;
const UPGRADES = [
  { key: 'engine', label: 'Engine tune', cost: 3 },
  { key: 'tyres', label: 'Off-road tyres', cost: 3 },
  { key: 'cooling', label: 'Cooling fan', cost: 4 },
  { key: 'tank', label: 'Lean-burn carb', cost: 4 },
];
const ROMAN = ['I', 'II'];

const canvas = document.getElementById('view');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(72, window.innerWidth / window.innerHeight, 0.03, 1200);
scene.add(camera);

const hemi = new THREE.HemisphereLight(0xffe2b8, 0x7d6440, 0.95);
scene.add(hemi);
const sun = new THREE.DirectionalLight(0xfff1d2, 2.6);
sun.position.set(48, 74, 26);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.near = 1;
sun.shadow.camera.far = 220;
sun.shadow.camera.left = -48;
sun.shadow.camera.right = 48;
sun.shadow.camera.top = 48;
sun.shadow.camera.bottom = -48;
sun.shadow.bias = -0.0006;
sun.shadow.normalBias = 0.02;
sun.shadow.radius = 1.5;
scene.add(sun);
scene.add(sun.target);
const fill = new THREE.DirectionalLight(0xa8c4e0, 0.32);
fill.position.set(-40, 30, -50);
scene.add(fill);

const hud = new HUD();
const audio = new AudioEngine();

class Game {
  constructor() {
    this.mats = createMaterials();
    this.world = new CANNON.World({ gravity: new CANNON.Vec3(0, -9.82, 0) });
    this.world.broadphase = new CANNON.SAPBroadphase(this.world);
    this.world.allowSleep = true;
    this.world.solver.iterations = 10;
    this.world.defaultContactMaterial.friction = 0.4;
    this.world.defaultContactMaterial.restitution = 0.05;

    const m = this.mats;
    m.physBody = new CANNON.Material('body');
    m.physPart = new CANNON.Material('part');
    m.physCar = new CANNON.Material('car');
    this.world.addContactMaterial(new CANNON.ContactMaterial(m.physBody, this.world.defaultMaterial, { friction: 0, restitution: 0 }));
    this.world.addContactMaterial(new CANNON.ContactMaterial(m.physPart, this.world.defaultMaterial, { friction: 0.55, restitution: 0.08 }));
    this.world.addContactMaterial(new CANNON.ContactMaterial(m.physPart, m.physCar, { friction: 0.5, restitution: 0.05 }));

    this.scene = scene;
    this.camera = camera;
    this.renderer = renderer;
    this.desert = new DesertWorld(scene, this.world, m);
    this.items = this.desert.items;
    for (const it of this.items) if (it.type.endsWith('Can')) it.contents = 42;
    this.itemMeshes = this.items.map((i) => i.mesh);

    this.car = new Car({ scene, world: this.world, mats: m, audio, items: this.items });
    this.player = new Player({ camera, scene, world: this.world, mats: m, audio });
    this.player.body.collisionFilterGroup = 2;
    this.grab = new GrabSystem({ camera, scene, world: this.world, audio, player: this.player });
    this.zombies = new ZombieManager({
      scene,
      world: this.world,
      mats: m,
      houses: this.desert.houses || [],
      audio,
      onBite: (z, dmg) => this.takeBite(z, dmg),
      onDogBite: (dmg) => this.dog.hurt(dmg),
      onDeath: (z) => this.dropScrapFrom(z),
    });

    this.dog = new Dog({
      scene,
      world: this.world,
      audio,
      hud,
      mats: m,
      spawn: { x: this.car.group.position.x + 2.8, z: this.car.group.position.z + 2.4 },
    });

    this.mode = 'title';
    this.torch = false;
    this.driving = false;
    this.welding = false;
    this.pouring = false;
    this.hudAcc = 0;
    this.showRingsFor = false;
    this.health = 100;
    this.hunger = 100;
    this.thirst = 100;
    this.distance = 0;
    this.scrap = 0;
    this.miles = 0;
    this.board = loadBoard();
    this.best = bestMile();
    this.hurtT = 0;
    this.startZ = this.car.chassisBody.position.z;
    this.lookYaw = 0;
    this.lookPitch = 0;
    this.target = null;
    this.mountTarget = null;
    this.weldKey = null;
    this.weldTime = 0;
    this.unweldKey = null;
    this.unweldTime = 0;
    this.pourKind = null;
    this.pourTime = 0;
    this.time = 0;
    this.acc = 0;
    this.lastT = performance.now();
    this.muted = false;
    this.shakeT = 0;
    this.hintTimer = 0;
    this.hint = 'The bay has every part — the shell is out on the street';
    this.ray = new THREE.Raycaster();
    this.ray.far = 3.6;
    this.center = new THREE.Vector2(0, 0);
    this._v = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._fwd = new THREE.Vector3();
    this.keys = new Set();
    this.mouseL = false;
    this.mouseR = false;
    this.pointerLocked = false;
    this.hadLock = false;
    this.lockBlocked = false;
    this.input = { keys: this.keys };

    this.wireUI();
    this.loop = this.loop.bind(this);
    requestAnimationFrame(this.loop);
    hud.hideLoading();
  }

  wireUI() {
    document.getElementById('startBtn').addEventListener('click', () => this.begin());
    document.getElementById('resumeBtn').addEventListener('click', () => this.resume());
    document.getElementById('restartBtn').addEventListener('click', () => this.restart());
    canvas.addEventListener('click', () => {
      if (this.mode === 'play' || this.mode === 'drive') this.lockPointer();
    });
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.keys.delete(e.code));
    window.addEventListener('mousemove', (e) => {
      if (this.mode !== 'play' && this.mode !== 'drive') return;
      // Without pointer lock (sandboxed iframe, unsupported browser) the raw
      // movement deltas still work, so keep looking around instead of freezing.
      if (!this.pointerLocked && this.hadLock) return;
      if (this.mode === 'drive') {
        this.lookYaw = clamp(this.lookYaw - e.movementX * 0.0022, -1.45, 1.45);
        this.lookPitch = clamp(this.lookPitch - e.movementY * 0.0022, -0.9, 0.8);
      } else {
        this.player.addLook(e.movementX, e.movementY);
      }
    });
    window.addEventListener('mousedown', (e) => {
      if (this.mode !== 'play' && this.mode !== 'drive') return;
      if (e.button === 0) { this.mouseL = true; this.onPrimary(); }
      if (e.button === 2) { this.mouseR = true; this.onSecondary(); }
    });
    window.addEventListener('mouseup', (e) => {
      if (e.button === 0) { this.mouseL = false; this.endPrimary(); }
      if (e.button === 2) { this.mouseR = false; this.endSecondary(); }
    });
    window.addEventListener('contextmenu', (e) => e.preventDefault());
    window.addEventListener('wheel', (e) => {
      if (this.mode === 'play' && this.grab.held) this.grab.tilt(e.deltaY > 0 ? 0.12 : -0.12);
    }, { passive: true });
    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === canvas;
      if (this.pointerLocked) this.hadLock = true;
      else if (this.hadLock && (this.mode === 'play' || this.mode === 'drive')) this.pause();
    });
    document.addEventListener('pointerlockerror', () => this.onLockBlocked());
    window.addEventListener('resize', () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  lockPointer() {
    if (document.pointerLockElement === canvas) return;
    try {
      const p = canvas.requestPointerLock();
      if (p && p.catch) p.catch(() => this.onLockBlocked());
    } catch (e) {
      this.onLockBlocked();
    }
  }

  onLockBlocked() {
    if (this.lockBlocked) return;
    this.lockBlocked = true;
    hud.toast('Mouse look is free — move to aim, Esc to pause', 'warn');
  }

  begin() {
    audio.init();
    audio.resume();
    hud.screen('none');
    hud.show();
    this.mode = 'play';
    this.lockPointer();
    this.hint = 'Grab a part, take it out to the shell on the street';
    hud.toast('Every part is in the garage. The shell waits on the street.', 'good');
    this.renderBoards();
  }

  pause() {
    if (this.mode === 'title') return;
    this.mode = 'pause';
    this.keys.clear();
    this.mouseL = false;
    this.mouseR = false;
    hud.screen('pause');
    this.renderBoards();
  }

  resume() {
    hud.screen('none');
    this.mode = this.driving ? 'drive' : 'play';
    this.lockPointer();
    audio.resume();
  }

  restart() {
    location.reload();
  }

  onKeyDown(e) {
    if (e.code === 'KeyK' && this.mode === 'pause') { this.restart(); return; }
    if (e.code === 'Escape') {
      if (this.mode === 'pause') this.resume();
      else if (this.mode === 'play' || this.mode === 'drive') this.pause();
      return;
    }
    if (e.code === 'KeyM') {
      this.muted = !this.muted;
      audio.setMuted(this.muted);
      hud.toast(this.muted ? 'Sound muted' : 'Sound on');
      return;
    }
    if (this.mode !== 'play' && this.mode !== 'drive') return;
    this.keys.add(e.code);
    if (e.repeat) return;
    if (e.code === 'KeyE') this.interact();
    if (e.code === 'KeyQ') this.toggleTorch();
    if (e.code === 'KeyR' && this.mode === 'play') this.grab.rotate(Math.PI / 4);
    if (e.code === 'KeyF') this.toggleNearestPanel();
    if (e.code === 'KeyU') this.unstuck();
    if (e.code === 'KeyG') this.upgrade();
    if (e.code === 'KeyK') this.restart();
    if (e.code === 'KeyT') this.dogOrder();
    if (e.code === 'KeyC') this.toggleDogRide();
  }

  toggleTorch() {
    if (this.driving) return;
    this.torch = !this.torch;
    this.player.torchOn = this.torch;
    audio.sfx('ui');
    hud.toast(this.torch ? 'Welding torch lit' : 'Torch stowed');
  }

  loop(now) {
    requestAnimationFrame(this.loop);
    const raw = Math.min(0.06, (now - this.lastT) / 1000);
    this.lastT = now;
    if (this.mode === 'play' || this.mode === 'drive') {
      this.acc += raw;
      const step = 1 / 60;
      let n = 0;
      while (this.acc >= step && n < 4) {
        this.tick(step);
        this.acc -= step;
        n++;
      }
      if (n === 4) this.acc = 0;
      this.frame(raw);
    } else {
      this.time += raw;
      this.car.update(raw, camera);
      this.player.updateCamera(raw, 0);
    }
    this.updateSun();
    renderer.render(scene, camera);
  }

  updateHouseLight(dt) {
    const l = this.desert.houseLight;
    if (!l) return;
    const eye = this.driving ? this.car.group.position : this.player.eye;
    const near = this.desert.nearestHouse(eye.x, eye.z);
    const lit = near && near.dist < 7.5;
    if (lit) l.position.set(near.house.inside.x, 2.3, near.house.inside.z);
    l.intensity = damp(l.intensity, lit ? 26 : 0, 6, dt);
  }

  updateSun() {
    const t = this.driving ? this.car.group.position : this.player.eye;
    sun.target.position.set(t.x, 0, t.z);
    sun.position.set(t.x + 48, 74, t.z + 26);
    sun.target.updateMatrixWorld();
  }

  // ------------------------------------------------------------ simulation
  tick(dt) {
    this.time += dt;
    const p = this.player;
    if (this.driving) {
      this.driveTick(dt);
    } else {
      p.update(dt, this.input, !this.pouring);
      this.grab.update(dt, this.hoverItem);
      this.car.updateDriving(dt, { throttle: 0, brake: 0, steer: 0 });
    }
    this.world.step(dt);
    this.updateZombies(dt);
    this.updateDog(dt);
    this.syncItems();
  }

  syncItems() {
    for (const it of this.items) {
      if (it.placed || !it.body) continue;
      const b = it.body;
      it.mesh.position.set(b.position.x, b.position.y, b.position.z);
      it.mesh.quaternion.set(b.quaternion.x, b.quaternion.y, b.quaternion.z, b.quaternion.w);
    }
  }

  frame(dt) {
    this.player.sparks.update(dt);
    this.car.update(dt, camera);
    if (this.driving) this.driveCamera(dt);
    this.findTarget();
    this.updateHeld(dt);
    this.updateWeld(dt);
    this.updatePour(dt);
    this.updatePrompts();
    this.updateSurvival(dt);
    this.updateHouseLight(dt);
    if (this.hurtT > 0) {
      const k = this.hurtT * 0.05;
      camera.position.x += (Math.random() - 0.5) * k;
      camera.position.y += (Math.random() - 0.5) * k;
      camera.rotation.z += (Math.random() - 0.5) * k * 0.5;
    }
    this.hudTick(dt);
  }

  findTarget() {
    scene.updateMatrixWorld();
    this.ray.setFromCamera(this.center, camera);

    // A longer look first: you can point the dog at a zombie or at sand
    // further than you can reach.
    this.ray.far = 30;
    this.orderTarget = null;
    this.orderItem = null;
    this.groundAim = null;
    if (!this.driving) {
      for (const z of this.zombies.list) {
        if (z.state === 'dead' || z.removed || !z.mesh.parent) continue;
        const h = this.ray.intersectObject(z.mesh, true)[0];
        if (h && h.distance > 2.0) { this.orderTarget = { zombie: z, dist: h.distance }; break; }
      }
      // A part you can see but not reach: point him at it from here.
      if (!this.orderTarget) {
        for (const h of this.ray.intersectObjects(this.itemMeshes, true)) {
          let node = h.object;
          while (node && !node.userData.item) node = node.parent;
          if (!node) continue;
          const it = node.userData.item;
          if (it.placed || it.carried || it === this.grab.held) continue;
          this.orderItem = it;
          break;
        }
      }
      if (!this.orderTarget && !this.orderItem) this.groundAim = this.groundPoint(26);
    }

    this.ray.setFromCamera(this.center, camera);
    this.ray.far = 3.6;
    this.target = null;
    this.hoverItem = null;
    let bestDist = Infinity;

    const meshes = [];
    const keyByMesh = new Map();
    for (const [key, slot] of this.car.slots) {
      meshes.push(slot.item.mesh);
      keyByMesh.set(slot.item.mesh, key);
    }
    if (meshes.length) {
      const hits = this.ray.intersectObjects(meshes, true);
      if (hits.length) {
        let node = hits[0].object;
        while (node && !keyByMesh.has(node)) node = node.parent;
        if (node) {
          const key = keyByMesh.get(node);
          this.target = { kind: 'carPart', key, dist: hits[0].distance };
          bestDist = hits[0].distance;
        }
      }
    }

    // He is short: only pick him up in the crosshair when you actually look
    // down at him, otherwise he steals the reach while you are welding.
    const dogHit = this.player.pitch < -0.3 ? this.ray.intersectObject(this.dog.mesh, true)[0] : null;

    const itemHits = this.ray.intersectObjects(this.itemMeshes, true);
    for (const h of itemHits) {
      let node = h.object;
      while (node && !node.userData.item) node = node.parent;
      if (!node) continue;
      const item = node.userData.item;
      if (item.placed || item.carried || item === this.grab.held) continue;
      if (h.distance > 3.4) break;
      if (h.distance < bestDist) {
        bestDist = h.distance;
        this.target = { kind: 'item', item, dist: h.distance };
        this.hoverItem = item;
      }
      break;
    }

    // The dog never blocks the reach: a part behind him still wins, so he can
    // stand in the sand next to the chassis without stealing the crosshair.
    if (dogHit && dogHit.distance < 3.4 && dogHit.distance < bestDist - 0.05) {
      this.target = { kind: 'dog', dist: dogHit.distance };
      this.hoverItem = null;
    }
  }

  // A patch of sand the crosshair is pointing at, for "go there" orders.
  groundPoint(maxDist) {
    const o = this.ray.ray.origin;
    const d = this.ray.ray.direction;
    if (d.y > -0.15) return null;
    const t = -o.y / d.y;
    if (t < 1.2 || t > maxDist) return null;
    return { x: o.x + d.x * t, z: o.z + d.z * t };
  }

  // T: point the dog at whatever the crosshair is on.
  dogOrder() {
    if (this.driving) {
      hud.toast('Let him out of the car first', 'warn');
      return;
    }
    if (this.dog.riding) {
      hud.toast('He is riding beside you', 'warn');
      return;
    }
    if (this.orderTarget) {
      this.dog.command('attack', { target: this.orderTarget.zombie });
      hud.toast('Dog — get him!', 'warn');
      return;
    }
    const item = this.target && this.target.kind === 'item' ? this.target.item : this.orderItem;
    if (item) {
      const it = item;
      if (it.def.mass > 24) {
        hud.toast('Too heavy for his jaws', 'warn');
        audio.sfx('error');
        return;
      }
      this.dog.command('fetch', { target: it });
      hud.toast(`Dog — fetch the ${it.def.label.toLowerCase()}`, 'good');
      return;
    }
    if (this.target && this.target.kind === 'dog') {
      this.dog.command('heel');
      hud.toast('He trots back to you', 'good');
      return;
    }
    if (this.groundAim) {
      this.dog.command('goto', this.groundAim);
      hud.toast('He lopes off to the marker', 'good');
      return;
    }
    hud.toast('Point at the sand, a part, or a zombie', 'warn');
  }

  // C: in and out of the car.
  toggleDogRide() {
    const dog = this.dog;
    if (dog.riding) {
      dog.hopOut(this.car.group);
      hud.toast('He hops out and shakes himself', 'good');
      return;
    }
    if (dog.mouth) {
      hud.toast('He has his mouth full — take it from him first', 'warn');
      audio.sfx('error');
      return;
    }
    if (!this.driving) {
      const d = Math.hypot(
        dog.body.position.x - this.car.group.position.x,
        dog.body.position.z - this.car.group.position.z,
      );
      if (d > 7) {
        hud.toast('Call him closer to the car', 'warn');
        audio.sfx('error');
        return;
      }
    }
    dog.ride(this.car.group);
    hud.toast('He hops in beside you', 'good');
  }

  dropScrapFrom(z) {
    const p = z.body.position;
    const it = makeItem('scrap', new THREE.Vector3(p.x + 0.5, 0.45, p.z + 0.4), this.mats, this.world, scene);
    this.items.push(it);
    this.itemMeshes.push(it.mesh);
    hud.toast('Scrap fell out of its coat', 'good');
  }

  updateHeld(dt) {
    const held = this.grab.held;
    this.car.showRingsFor = !!held;
    if (!held) {
      this.mountTarget = null;
      this.car.clearGhost();
      return;
    }
    if (this.canKind(held)) {
      this.mountTarget = null;
      this.car.clearGhost();
      return;
    }
    if (held.def.mount) {
      camera.getWorldDirection(this._fwd);
      const mnt = this.car.bestMount(held.type, camera.position, this._fwd);
      this.mountTarget = mnt;
      if (mnt) this.car.showGhost(held.type, mnt);
      else this.car.clearGhost();
    } else {
      this.mountTarget = null;
      this.car.clearGhost();
    }
    if (!this.welding) this.player.setState(this.mountTarget ? 'reach' : 'carry');
  }

  updatePrompts() {
    const t = this.target;
    const held = this.grab.held;
    let html = '';
    let cross = '';

    if (this.driving) {
      const dogKey = this.dog.riding ? '<kbd>C</kbd> Dog out' : '<kbd>C</kbd> Dog in';
      html = this.car.running ? `<kbd>E</kbd> Exit · ${dogKey}` : `<kbd>E</kbd> Exit · engine off · ${dogKey}`;
      cross = 'active';
    } else if (this.pouring) {
      html = '<kbd>Release</kbd> Stop pouring';
      cross = 'hot';
    } else if (held) {
      const can = this.canKind(held);
      if (can && this.pourAim()) {
        const label = can === 'fuel' ? 'fuel' : can === 'oil' ? 'oil' : 'coolant';
        html = `<kbd>Hold LMB</kbd> Pour ${label} · ${Math.round(held.contents || 0)}% left`;
        cross = 'hot';
      } else if (this.mountTarget) {
        html = `<kbd>E</kbd> Place ${held.def.label} · <kbd>R</kbd> Rotate`;
        cross = 'active';
      } else if (held.type === 'scrap' && this.nearCar(4.4)) {
        html = `<kbd>E</kbd> Salvage scrap · ${this.scrap} in the pile`;
        cross = 'active';
      } else if (held.type === 'water' || held.type === 'food') {
        html = `<kbd>LMB</kbd> Consume ${held.def.label} · <kbd>E</kbd> Drop`;
      } else {
        html = `<kbd>E</kbd> Drop · <kbd>R</kbd> Rotate · <kbd>Wheel</kbd> Tilt`;
      }
    } else if (this.orderTarget) {
      html = '<kbd>T</kbd> Send the dog after it';
      cross = 'hot';
    } else if (this.orderItem && !this.dog.riding) {
      html = '<kbd>T</kbd> Send the dog to fetch it';
      cross = 'hot';
    } else if (t && t.kind === 'carPart') {
      const slot = this.car.slots.get(t.key);
      const mnt = MOUNTS.find((m) => m.key === t.key);
      cross = 'active';
      if (!slot.welded) {
        html = this.torch
          ? `<kbd>Hold LMB</kbd> Weld ${mnt.label} · <kbd>E</kbd> Take off`
          : `<kbd>Q</kbd> Light the torch to weld ${mnt.label}`;
        if (this.torch) cross = 'hot';
      } else if (slot.pivot) {
        const open = this.car.panels[t.key] && this.car.panels[t.key].open;
        html = `<kbd>F</kbd> ${open ? 'Close' : 'Open'} ${mnt.label} · <kbd>Hold RMB</kbd> Cut weld`;
      } else {
        html = `<kbd>Hold RMB</kbd> Cut weld · <kbd>F</kbd> Open panel`;
      }
    } else if (t && t.kind === 'dog') {
      const food = held && (held.type === 'food' || held.type === 'water');
      const mouth = this.dog.mouth;
      if (mouth) html = `<kbd>E</kbd> Take the ${mouth.def.label.toLowerCase()} · <kbd>T</kbd> Recall`;
      else if (food) html = `<kbd>E</kbd> Give ${held.def.label} to the dog · <kbd>T</kbd> Recall`;
      else html = '<kbd>E</kbd> Pet the dog · <kbd>T</kbd> Recall';
      cross = 'active';
    } else if (t && t.kind === 'item') {
      const canFetch = !this.dog.riding && !this.dog.mouth && t.item.def.mass <= 24;
      html = canFetch
        ? `<kbd>E</kbd> Grab ${t.item.def.label} · <kbd>T</kbd> Dog fetch`
        : `<kbd>E</kbd> Grab ${t.item.def.label}`;
      cross = 'active';
    } else if (!this.driving && this.nearCar(3.4) && this.car.hasSeat) {
      html = '<kbd>E</kbd> Get in the car';
      cross = 'active';
    } else if (this.groundAim && !this.dog.riding) {
      html = '<kbd>T</kbd> Send the dog there';
    }

    hud.setPrompt(html);
    hud.setCrosshair(cross);
  }

  nearCar(dist) {
    this.car.group.getWorldPosition(this._v);
    return camera.position.distanceTo(this._v) < dist + 1.4;
  }

  // ------------------------------------------------------------ actions
  interact() {
    if (this.driving) { this.exitCar(); return; }
    const held = this.grab.held;
    if (this.target && this.target.kind === 'dog') {
      if (this.dog.mouth) {
        const label = this.dog.mouth.def.label;
        this.dog.dropForPlayer({ player: { x: this.player.eye.x, z: this.player.eye.z } });
        hud.toast(`You take the ${label.toLowerCase()}`, 'good');
        return;
      }
      if (held && (held.type === 'food' || held.type === 'water')) {
        this.dog.feed();
        this.removeItem(held);
        this.health = clamp(this.health + 2, 0, 100);
        hud.toast('The dog wolfs it down — good company', 'good');
      } else if (this.dog.pet()) {
        this.health = clamp(this.health + 2, 0, 100);
        hud.toast('Good dog', 'good');
      }
      return;
    }
    if (held) {
      if (this.mountTarget) {
        const mnt = this.mountTarget;
        const item = this.grab.release(false);
        this.car.place(item, mnt);
        this.car.clearGhost();
        this.mountTarget = null;
        hud.toast(`${item.def.label} fitted — weld it to lock it in`, 'good');
      } else if (held.type === 'scrap' && this.nearCar(4.4)) {
        this.scrap += 1;
        this.removeItem(held);
        audio.sfx('clank', 0.8);
        hud.toast(`Scrap salvaged — ${this.scrap} in the pile`, 'good');
      } else {
        this.grab.release(true);
      }
      return;
    }
    const t = this.target;
    if (t && t.kind === 'item') {
      if (this.grab.grab(t.item)) this.player.setState('carry');
      return;
    }
    if (t && t.kind === 'carPart') {
      const slot = this.car.slots.get(t.key);
      if (!slot.welded) {
        const item = this.car.detach(t.key);
        if (item) this.grab.grab(item);
      } else if (slot.pivot) {
        this.car.togglePanel(t.key);
      } else {
        hud.toast('Hold RMB to cut this weld', 'warn');
      }
      return;
    }
    if (this.nearCar(3.2)) {
      if (this.car.hasSeat) this.enterCar();
      else { hud.toast('Weld a seat in before you can drive', 'warn'); audio.sfx('error'); }
    }
  }

  onPrimary() {
    if (this.driving) return;
    const held = this.grab.held;
    if (!held) return; // welding is driven per frame in updateWeld
    if (held.type === 'water' || held.type === 'food') { this.consume(held); return; }
    if (this.canKind(held) && this.pourAim()) this.beginPour();
  }

  endPrimary() {
    if (this.pouring) this.stopPour();
  }

  onSecondary() { /* cutting is driven per frame in updateWeld */ }
  endSecondary() {}

  warnTorch() {
    if (this.hintTimer > 0) return;
    this.hintTimer = 2.2;
    hud.toast('Light the torch first (Q)', 'warn');
    audio.sfx('error', 0.7);
  }

  consume(item) {
    if (item.type === 'water') {
      this.thirst = clamp(this.thirst + 34, 0, 100);
      audio.sfx('slosh', 1);
      hud.toast('Water — thirst restored', 'good');
    } else {
      this.hunger = clamp(this.hunger + 38, 0, 100);
      audio.sfx('pickup', 1);
      hud.toast('Food — hunger restored', 'good');
    }
    this.removeItem(item);
  }

  removeItem(item) {
    if (this.grab.held === item) this.grab.release(false);
    if (item.body) this.world.removeBody(item.body);
    if (item.mesh.parent) item.mesh.parent.remove(item.mesh);
    item.body = null;
    item.placed = true;
    item.dead = true;
    const i = this.items.indexOf(item);
    if (i >= 0) this.items.splice(i, 1);
    const j = this.itemMeshes.indexOf(item.mesh);
    if (j >= 0) this.itemMeshes.splice(j, 1);
  }

  // ------------------------------------------------------------ welding
  updateWeld(dt) {
    let key = null;
    let mode = null;
    if (!this.grab.held && !this.driving) {
      const t = this.target;
      if (t && t.kind === 'carPart') {
        const slot = this.car.slots.get(t.key);
        if (!slot) return;
        if (this.mouseL && !slot.welded) {
          if (this.torch) { key = t.key; mode = 'weld'; }
          else this.warnTorch();
        } else if (this.mouseR && slot.welded) {
          key = t.key; mode = 'cut';
        }
      }
    }

    if (!key) {
      if (this.weldKey) this.stopWeldFx();
      return;
    }
    if (key !== this.weldKey || mode !== this.weldMode) {
      this.weldKey = key;
      this.weldMode = mode;
      this.weldTime = 0;
      audio.startWeld();
    }
    this.welding = true;
    this.weldTime += dt;
    this.player.setState('weld');
    camera.getWorldDirection(this._fwd);
    const tip = this.player.torchTipWorld(this._v);
    if (Math.random() < 0.9) this.player.sparks.emit(tip, 1, mode === 'weld' ? 3.8 : 2.6, this._fwd);
    audio.updateWeld(dt, 1);

    if (mode === 'weld') {
      const done = this.car.weld(key, dt, 0.55);
      const slot = this.car.slots.get(key);
      hud.showWeld(slot ? slot.progress : 0, 'Welding');
      if (done) {
        const mnt = MOUNTS.find((m) => m.key === key);
        this.player.sparks.emit(tip, 10, 5.5, this._fwd);
        this.stopWeldFx();
        hud.toast(`${mnt.label} welded in place`, 'good');
      }
    } else {
      const p = clamp(this.weldTime / 1.7, 0, 1);
      hud.showWeld(p, 'Cutting weld');
      if (p >= 1) {
        const item = this.car.unweld(key);
        this.stopWeldFx();
        if (item) this.grab.grab(item);
        hud.toast('Weld cut — part in hand', 'good');
      }
    }
  }

  stopWeldFx() {
    audio.stopWeld();
    this.weldKey = null;
    this.weldMode = null;
    this.weldTime = 0;
    this.welding = false;
    hud.showWeld(null);
  }

  // ------------------------------------------------------------ fluids
  canKind(item) {
    if (!item) return null;
    if (item.type === 'fuelCan') return 'fuel';
    if (item.type === 'oilCan') return 'oil';
    if (item.type === 'coolantCan') return 'coolant';
    return null;
  }

  pourAim() {
    this.car.group.getWorldPosition(this._v);
    if (camera.position.distanceTo(this._v) > 5.4) return false;
    camera.getWorldDirection(this._fwd);
    this._v2.copy(this._v).sub(camera.position).normalize();
    return this._fwd.dot(this._v2) > 0.3;
  }

  beginPour() {
    if (this.pouring) return;
    this.pouring = true;
    this.pourKind = this.canKind(this.grab.held);
    this.player.setState('pour');
    audio.startPour();
  }

  stopPour() {
    if (!this.pouring) return;
    this.pouring = false;
    this.pourKind = null;
    audio.stopPour();
  }

  updatePour(dt) {
    if (!this.pouring) return;
    const held = this.grab.held;
    if (!held || !this.canKind(held) || !this.pourAim() || (held.contents || 0) <= 0) {
      this.stopPour();
      return;
    }
    const kind = this.canKind(held);
    if (!this.car.pour(kind, 26 * dt)) {
      this.stopPour();
      hud.toast('That tank is already full', 'warn');
      return;
    }
    held.contents = Math.max(0, held.contents - 22 * dt);
    this.player.setState('pour');
    audio.updatePour(dt);
    if (held.contents <= 0) {
      this.stopPour();
      hud.toast('The can runs dry', 'warn');
    }
  }

  // ------------------------------------------------------------ driving
  enterCar() {
    if (!this.car.hasSeat) {
      hud.toast('Weld a seat in first', 'warn');
      audio.sfx('error');
      return;
    }
    if (this.grab.held) this.grab.release(false);
    this.car.clearGhost();
    this.car.showRingsFor = false;
    this.driving = true;
    this.mode = 'drive';
    this.world.removeBody(this.player.body);
    this.lookYaw = 0;
    this.lookPitch = 0;
    this.player.setState('drive');
    this.player.setHeld(null, 0);
    const dogD = Math.hypot(
      this.dog.body.position.x - this.car.group.position.x,
      this.dog.body.position.z - this.car.group.position.z,
    );
    if (!this.dog.riding && !this.dog.mouth && dogD < 9) {
      this.dog.ride(this.car.group);
      hud.toast('The dog hops in beside you', 'good');
    }
    audio.startEngine();
    if (this.car.canStart) {
      this.car.startEngine();
    } else if (!this.car.hasEngine) {
      hud.toast('Nothing to start — weld an engine in', 'warn');
    } else if (!this.car.hasBattery) {
      hud.toast('No battery — the engine will not turn over', 'warn');
    } else {
      hud.toast('Out of fuel — pour some from a red can', 'warn');
    }
    audio.setWind(0.12);
  }

  exitCar() {
    this.driving = false;
    this.mode = 'play';
    if (this.dog.riding) this.dog.hopOut(this.car.group);
    this.car.stopEngine();
    this.car.running = false;
    audio.stopEngineSound();
    const car = this.car;
    car.group.updateMatrixWorld();
    const spot = this._v.set(-2.5, 0, 0.3).applyMatrix4(car.group.matrixWorld);
    const b = this.player.body;
    b.position.set(spot.x, Math.max(0.9, spot.y + 0.9), spot.z);
    b.velocity.setZero();
    b.angularVelocity.setZero();
    if (!this.world.bodies.includes(b)) this.world.addBody(b);
    const dx = car.group.position.x - b.position.x;
    const dz = car.group.position.z - b.position.z;
    this.player.yaw = Math.atan2(-dx, -dz);
    this.player.pitch = -0.06;
    this.player.setState('idle');
    audio.setWind(0.35);
    hud.toast('Out of the car');
  }

  driveTick(dt) {
    const k = this.keys;
    const car = this.car;
    let throttle = 0;
    let brake = 0;
    let steer = 0;
    if (k.has('KeyW')) throttle += 1;
    if (k.has('KeyA')) steer += 1;
    if (k.has('KeyD')) steer -= 1;
    if (k.has('Space')) brake = 1;
    if (k.has('KeyS')) {
      if (car.driveSpeed > 1.4) brake = Math.max(brake, 1);
      else throttle -= 1;
    }
    if (!car.hasSteering) steer = 0;
    car.updateDriving(dt, { throttle, steer, brake });
    this.player.setState('drive');
    this.player.updateArms(dt, 0);
  }

  driveCamera(dt) {
    const car = this.car;
    car.group.updateMatrixWorld();
    const eye = this._v.set(-0.42, 0.58, 0.34).applyMatrix4(car.group.matrixWorld);
    camera.position.copy(eye);
    const q = car.group.quaternion;
    this._fwd.set(0, 0, -1).applyQuaternion(q);
    const yaw = Math.atan2(-this._fwd.x, -this._fwd.z);
    this._v2.set(1, 0, 0).applyQuaternion(q);
    const roll = Math.asin(clamp(this._v2.y, -1, 1)) * 0.55;
    const pitch = Math.asin(clamp(this._fwd.y, -1, 1)) * 0.4;
    camera.rotation.set(0, 0, 0);
    camera.rotateY(yaw + this.lookYaw);
    camera.rotateX(pitch + this.lookPitch);
    camera.rotateZ(roll);
    camera.fov = damp(camera.fov, 74 + clamp(car.driveSpeed - 8, 0, 20) * 0.35, 3, dt);
    camera.updateProjectionMatrix();
  }

  // ------------------------------------------------------------ dog
  updateDog(dt) {
    const eye = this.player.eye;
    const pos = this.driving ? this.car.group.position : eye;
    const dogP = this.dog.body.position;
    let near = 0;
    for (const z of this.zombies.list) {
      if (z.state !== 'chase') continue;
      if (Math.hypot(z.body.position.x - dogP.x, z.body.position.z - dogP.z) < 16) near++;
    }
    this.dog.update(dt, {
      player: { x: pos.x, z: pos.z },
      eye: { x: eye.x, y: eye.y, z: eye.z },
      driving: this.driving,
      car: { x: this.car.group.position.x, z: this.car.group.position.z },
      zombiesNear: this.driving ? 0 : near,
    });
  }

  // ------------------------------------------------------------ zombies
  updateZombies(dt) {
    const pos = this.driving ? this.car.group.position : this.player.eye;
    const o = this.dog.order;
    const dogPos = o && o.kind === 'attack' && !this.dog.riding ? this.dog.body.position : null;
    this.zombies.update(dt, pos, this.driving, dogPos);
    if (this.hurtT > 0) {
      this.hurtT = Math.max(0, this.hurtT - dt);
      if (this.hurtT === 0) hud.hurt(0);
    }
  }

  takeBite(zombie, dmg) {
    if (this.mode !== 'play') return;
    this.health = clamp(this.health - dmg, 0, 100);
    this.hurtT = 0.5;
    this.shakeT = 0.3;
    hud.hurt(1);
    audio.sfx('bite', 1);
    if (this.health <= 0) this.blackout();
  }

  // ------------------------------------------------------------ upgrades
  nextUpgrade() {
    for (const u of UPGRADES) {
      const level = this.car.upg[u.key] || 0;
      if (level < 2) return { ...u, level, cost: u.cost + level * 2 };
    }
    return null;
  }

  upgrade() {
    if (this.driving) return;
    if (!this.nearCar(4.6)) {
      hud.toast('Bring the scrap to the car', 'warn');
      return;
    }
    const next = this.nextUpgrade();
    if (!next) {
      hud.toast('The car is fully kitted', 'good');
      return;
    }
    if (this.scrap < next.cost) {
      hud.toast(`${next.label} needs ${next.cost} scrap — you have ${this.scrap}`, 'warn');
      audio.sfx('error', 0.6);
      return;
    }
    this.scrap -= next.cost;
    this.car.upg[next.key] = next.level + 1;
    this.car.applyGrip();
    audio.sfx('upgrade', 1);
    hud.toast(`${next.label} ${ROMAN[next.level]} fitted`, 'good');
  }

  // ------------------------------------------------------------ leaderboard
  logMile(mile) {
    this.board = addEntry({ mile, secs: this.time, parts: this.car.weldedCount, at: Date.now() });
    this.best = this.board.length ? this.board[0].mile : mile;
    hud.toast(`Mile ${mile} logged to the leaderboard — ${formatSecs(this.time)}`, 'good');
    audio.sfx('ui');
    this.renderBoards();
  }

  renderBoards() {
    renderBoard(document.getElementById('boardTitle'), this.board);
    renderBoard(document.getElementById('boardPause'), this.board);
    for (const id of ['bestVal', 'bestValPause']) {
      const best = document.getElementById(id);
      if (best) best.textContent = this.best ? `Mile ${this.best}` : '—';
    }
  }

  // ------------------------------------------------------------ survival
  updateSurvival(dt) {
    this.hintTimer = Math.max(0, this.hintTimer - dt);
    this.hunger = clamp(this.hunger - dt * 0.11, 0, 100);
    this.thirst = clamp(this.thirst - dt * 0.17, 0, 100);
    let dmg = 0;
    if (this.hunger <= 0) dmg += 0.8;
    if (this.thirst <= 0) dmg += 1.4;
    if (this.driving && this.car.heat > 112) dmg += 0.8;
    if (dmg > 0) this.health = clamp(this.health - dmg * dt, 0, 100);
    else this.health = clamp(this.health + dt * 0.12, 0, 100);
    this.distance = Math.max(this.distance, this.startZ - this.car.chassisBody.position.z);
    const mile = Math.floor(this.distance / MILE);
    if (mile > this.miles) {
      this.miles = mile;
      this.logMile(mile);
    }
    if (this.health <= 0) this.blackout();
  }

  blackout() {
    this.health = 45;
    this.hunger = Math.max(this.hunger, 30);
    this.thirst = Math.max(this.thirst, 30);
    if (this.driving) this.exitCar();
    const p = this.car.group.position;
    const b = this.player.body;
    if (!this.world.bodies.includes(b)) this.world.addBody(b);
    b.position.set(p.x - 2.6, 1.0, p.z + 0.4);
    b.velocity.setZero();
    hud.toast('You blacked out. Someone dragged you back to the car.', 'warn');
    audio.sfx('thud', 1);
  }

  unstuck() {
    if (this.driving) this.exitCar();
    const p = this.car.group.position;
    const b = this.player.body;
    if (!this.world.bodies.includes(b)) this.world.addBody(b);
    b.position.set(p.x - 3.0, 1.1, p.z + 0.6);
    b.velocity.setZero();
    b.angularVelocity.setZero();
    hud.toast('Unstuck — back beside the car', 'good');
  }

  toggleNearestPanel() {
    if (this.driving) {
      this.car.togglePanel('doorL');
      return;
    }
    let best = null;
    let bestD = 4.2;
    for (const key of ['doorL', 'doorR', 'hood', 'trunk']) {
      const slot = this.car.slots.get(key);
      if (!slot || !slot.welded || !slot.pivot) continue;
      slot.item.mesh.getWorldPosition(this._v);
      const d = camera.position.distanceTo(this._v);
      if (d < bestD) { bestD = d; best = key; }
    }
    if (best) this.car.togglePanel(best);
    else hud.toast('No panel within reach', 'warn');
  }

  // ------------------------------------------------------------ HUD
  hudTick(dt) {
    this.hudAcc = (this.hudAcc || 0) + dt;
    if (this.hudAcc < 0.1) return;
    this.hudAcc = 0;
    const car = this.car;
    let hint = 'Weld the parts onto the chassis';
    if (this.driving) {
      hint = car.running ? 'W/S drive · A/D steer · Space brake' : 'Engine off — E to get out';
    } else if (car.weldedCount === 0) {
      hint = 'Parts are scattered in the sand around the shell';
    } else if (car.wheelCount < 4) {
      hint = `Wheels welded: ${car.wheelCount}/4`;
    } else if (!car.hasEngine) {
      hint = 'Weld the engine into the bay';
    } else if (car.fluids.fuel < 5) {
      hint = 'Pour fuel from a red can';
    } else if (!car.hasSeat) {
      hint = 'Weld a seat in to drive';
    } else {
      hint = 'E to get in · follow the road south';
    }
    if (!this.driving && this.nearCar(4.6)) {
      const next = this.nextUpgrade();
      if (next && this.scrap >= next.cost) hint = `G fit ${next.label} (${next.cost} scrap)`;
    }
    if (this.driving) {
      const h = this.desert.nearestHouse(car.group.position.x, car.group.position.z);
      if (h && h.dist < 34) hint = 'House ahead — stop for scrap';
    }
    if (this.zombies.awakeCount > 0 && !this.driving) hint = 'They are awake — get clear';
    const order = this.dog.order;
    if (order && !this.driving) {
      hint = order.kind === 'attack' ? 'Dog is on him' : order.kind === 'fetch' ? 'Dog is fetching' : 'Dog is off to the marker';
    }
    let state = 'Bare shell';
    if (car.wheelCount === 4 && car.hasEngine) state = car.running ? 'Running' : 'Ready';
    else if (car.wheelCount > 0 || car.weldedCount > 0) state = 'In progress';
    if (car.stalled) state = 'Stalled';
    if (car.heat > 100) state = 'Overheating';
    hud.update({
      distance: this.distance,
      weldedCount: car.weldedCount,
      totalMounts: TOTAL_MOUNTS,
      hint,
      health: this.health,
      hunger: this.hunger,
      thirst: this.thirst,
      fuel: car.fluids.fuel,
      oil: car.fluids.oil,
      coolant: car.fluids.coolant,
      heat: car.heat,
      carState: state,
      driving: this.driving,
      speedKmh: car.driveSpeed * 3.6,
      gear: this.keys.has('KeyS') && car.driveSpeed < 1.4 ? 'R' : car.driveSpeed < 0.4 ? 'N' : 'D',
      scrap: this.scrap,
      miles: this.miles,
      best: this.best,
      upg: car.upg,
      zombies: this.zombies.awakeCount,
    });
  }
}

const game = new Game();
window.game = game;
