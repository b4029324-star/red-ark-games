import * as THREE from 'three';
import { WORLD, terrainHeight } from '../world/terrain.js';
import { spawnEnemy } from '../entities/enemy.js';
import { box, mat } from '../world/build.js';
import { signTexture } from '../world/textures.js';

// Odd jobs for coin. Boards stand in every town; each board offers three
// contracts drawn from the same small pool, so there is always work nearby.
export const JOB_BOARDS = [
  { town: 'drygulch', o: [10, 27] },
  { town: 'crowrest', o: [10, 27] },
  { town: 'copperflat', o: [10, 27] },
  { town: 'redwater', o: [-11, 36] },
  { town: 'brimstone', o: [11, 34] },
];

const LABOR_SPOT = [0, 33];
const TYPES = ['bounty', 'delivery', 'labor', 'gather', 'salvage'];

const OUTLAW_NAMES = ['CUTTER JONES', 'ROAN MERCER', 'DUTCH ELAM', 'SILAS PIKE', 'GRACE TULL', 'BERRY MOSS'];

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function townOf(id) { return WORLD.towns.find((t) => t.id === id); }
function dist2(ax, az, bx, bz) { return Math.hypot(ax - bx, az - bz); }

export class JobSystem {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.boards = [];
    this.active = null;
    this.board = null;
    this.seq = 0;
    this.hudCache = '';
    this.offerCache = new Map();
    this.dom = this.makeHud();
    this.marker = this.makeMarker();
    this.buildBoards();
    this.buildLaborYard();
    this.renderHud(true);
  }

  makeHud() {
    const root = document.createElement('div');
    root.id = 'job-hud';
    root.className = 'hidden';
    root.innerHTML = `<div class="job-kicker">CONTRACT</div><div id="job-title"></div><div id="job-objective"></div><div class="job-pay" id="job-pay"></div>`;
    const hud = document.getElementById('hud') || document.body;
    hud.appendChild(root);
    return root;
  }

  makeMarker() {
    const group = new THREE.Group();
    const beamMat = new THREE.MeshBasicMaterial({ color: 0xffd38a, transparent: true, opacity: 0.34, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending });
    const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.9, 26, 10, 1, true), beamMat);
    beam.position.y = 13;
    group.add(beam);
    const diamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.55), new THREE.MeshBasicMaterial({ color: 0xffdf9e }));
    diamond.position.y = 2.2;
    group.add(diamond);
    group.visible = false;
    this.world.scene.add(group);
    return group;
  }

  buildBoards() {
    const wood = mat(0x4c3722);
    const paper = mat(0xcbb68a);
    for (const spec of JOB_BOARDS) {
      const tw = townOf(spec.town);
      if (!tw) continue;
      const x = tw.x + spec.o[0];
      const z = tw.z + spec.o[1];
      const y = terrainHeight(x, z);
      const rot = Math.atan2(-spec.o[0], -spec.o[1]);
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.rotation.y = rot;
      g.add(box(0.16, 2.5, 0.16, wood, -1.25, 1.25, 0));
      g.add(box(0.16, 2.5, 0.16, wood, 1.25, 1.25, 0));
      g.add(box(3.2, 1.5, 0.14, wood, 0, 1.85, 0));
      const face = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 1.32), new THREE.MeshStandardMaterial({
        map: signTexture('HELP WANTED', { bg: '#d6c49c', fg: '#38220f', sub: 'JOBS · PAY ON COMPLETION' }),
        roughness: 0.92, side: THREE.DoubleSide,
      }));
      face.position.set(0, 1.85, 0.081);
      g.add(face);
      for (let i = 0; i < 4; i++) {
        const sheet = box(0.5, 0.62, 0.02, paper, -0.95 + i * 0.64, 1.5, 0.09);
        sheet.rotation.z = (i % 2 ? 1 : -1) * 0.04;
        g.add(sheet);
      }
      this.world.scene.add(g);
      this.world.colliders.push({ x, z, r: 1.35, h: 1.4 });
      this.boards.push({ id: `jobs-${spec.town}`, town: tw, x, z, rot, group: g, offers: null });
    }
  }

  buildLaborYard() {
    const wood = mat(0x6b4d2e);
    this.yard = [];
    for (const spec of JOB_BOARDS) {
      const tw = townOf(spec.town);
      if (!tw) continue;
      const x = tw.x + LABOR_SPOT[0];
      const z = tw.z + LABOR_SPOT[1];
      const y = terrainHeight(x, z);
      const g = new THREE.Group();
      g.position.set(x, y, z);
      g.add(box(1.3, 0.7, 0.9, wood, -1.5, 0.35, 0));
      g.add(box(1.0, 0.55, 0.8, wood, 0.9, 0.28, -0.5));
      g.add(box(0.7, 0.7, 0.7, wood, 1.7, 0.35, 0.8));
      const stake = box(0.12, 1.9, 0.12, wood, 0, 0.95, 1.5);
      g.add(stake);
      this.world.scene.add(g);
      this.yard.push({ town: tw, x, z, group: g });
    }
  }

  boardForTown(id) { return this.boards.find((b) => b.town.id === id) || null; }

  offersFor(board) {
    if (!this.offerCache.has(board.id)) this.offerCache.set(board.id, this.makeOffers(board));
    return this.offerCache.get(board.id);
  }

  makeOffers(board) {
    const tw = board.town;
    const pool = [...TYPES].sort(() => Math.random() - 0.5).slice(0, 3);
    return pool.map((type) => {
      const pay = {
        bounty: 70 + Math.round(Math.random() * 30),
        delivery: 35 + Math.round(Math.random() * 15),
        labor: 28 + Math.round(Math.random() * 16),
        gather: 55 + Math.round(Math.random() * 15),
        salvage: 50 + Math.round(Math.random() * 20),
      }[type];
      const base = { id: `offer-${tw.id}-${type}-${++this.seq}`, type, pay, boardId: board.id, boardTown: tw.id };
      if (type === 'bounty') {
        const spot = this.outdoorSpot(tw);
        return { ...base, name: OUTLAW_NAMES[Math.floor(Math.random() * OUTLAW_NAMES.length)], x: spot.x, z: spot.z, title: `BOUNTY · ${OUTLAW_NAMES[Math.floor(Math.random() * OUTLAW_NAMES.length)]}`, desc: 'A wanted rider was seen at a camp outside town. Put him down.' };
      }
      if (type === 'delivery') {
        const others = this.boards.filter((b) => b.town.id !== tw.id);
        const dest = others[Math.floor(Math.random() * others.length)];
        return { ...base, destId: dest.town.id, title: 'DELIVERY · SEALED VALISE', desc: `Carry a sealed valise to the job board in ${dest.town.name}.` };
      }
      if (type === 'labor') {
        return { ...base, work: 12, title: 'DAY LABOR · SOUTH YARD', desc: 'Load freight in the south yard. Hold E beside the crates until the work is done.' };
      }
      if (type === 'gather') {
        return { ...base, need: 2, title: 'SUPPLY · TWO PELTS', desc: 'Bring two pelts from any animal to the board. The store pays on delivery.' };
      }
      const spot = this.outdoorSpot(tw);
      return { ...base, x: spot.x, z: spot.z, need: 3, title: 'FREIGHT · LOST WAGON', desc: 'Three crates fell off a freight wagon. Load them before the scavengers do.' };
    });
  }

  outdoorSpot(tw) {
    let best = null;
    for (let i = 0; i < 40; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 70 + Math.random() * 55;
      const x = tw.x + Math.cos(a) * r;
      const z = tw.z + Math.sin(a) * r;
      if (Math.hypot(x, z) > WORLD.radius - 20) continue;
      const clearTowns = WORLD.towns.every((t) => dist2(x, z, t.x, t.z) > t.r + 18);
      if (!clearTowns) continue;
      const h = terrainHeight(x, z);
      if (!best || h > best.h) best = { x, z, h };
    }
    return best || { x: tw.x + 90, z: tw.z + 60, h: terrainHeight(tw.x + 90, tw.z + 60) };
  }

  open(game, board) {
    this.board = board || this.boardForTown(game.townSystem.currentTownId?.()) || this.boards[0];
    game.openSheet('jobs');
  }

  renderSheet() {
    const body = document.getElementById('jobs-body');
    const title = document.getElementById('jobs-title');
    const cash = document.getElementById('jobs-cash');
    if (!body) return;
    const game = this.game;
    if (cash) cash.textContent = `$${game.player.money.toFixed(2)}`;
    if (title) title.textContent = this.board ? `${this.board.town.name} · JOB BOARD` : 'JOB BOARD';
    body.innerHTML = '';
    if (this.active) {
      const a = this.active;
      const card = document.createElement('div');
      card.className = 'job-card active';
      card.innerHTML = `<div class="job-card-top"><span class="job-type">IN PROGRESS</span><span class="job-pay">$${a.pay}</span></div>
        <h3>${esc(a.title)}</h3><p>${esc(a.desc)}</p><p class="job-note">${esc(this.objectiveText())}</p>
        <button class="btn ghost" data-abandon>ABANDON CONTRACT</button>`;
      card.querySelector('[data-abandon]').onclick = () => { this.abandon(); this.renderSheet(); };
      body.appendChild(card);
      return;
    }
    if (!this.board) {
      body.innerHTML = '<p class="job-empty">Find a HELP WANTED board in town to take work.</p>';
      return;
    }
    for (const offer of this.offersFor(this.board)) {
      const card = document.createElement('div');
      card.className = 'job-card';
      card.innerHTML = `<div class="job-card-top"><span class="job-type">${offer.type.toUpperCase()}</span><span class="job-pay">$${offer.pay}</span></div>
        <h3>${esc(offer.title)}</h3><p>${esc(offer.desc)}</p>
        <button class="btn" data-accept="${offer.id}">TAKE WORK</button>`;
      card.querySelector('[data-accept]').onclick = () => { this.accept(offer.id, this.board); this.renderSheet(); };
      body.appendChild(card);
    }
  }

  accept(offerId, board) {
    if (this.active || !board) return false;
    const offer = this.offersFor(board).find((o) => o.id === offerId);
    if (!offer) return false;
    const job = { ...offer, started: this.game.time, progress: 0, got: 0, crates: [] };
    if (job.type === 'gather') job.got = Math.min(job.need, this.game.inventory.count('pelt'));
    this.active = job;
    if (job.type === 'bounty') {
      const patrol = [];
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        patrol.push({ x: job.x + Math.cos(a) * 3.5, z: job.z + Math.sin(a) * 3.5 });
      }
      const enemy = spawnEnemy(this.world, {
        x: job.x, z: job.z, type: 'bandit', name: job.name, patrol, reward: 0,
        gangName: 'WANTED RIDER', bandana: 0x2d2d2d,
      });
      enemy.state = 'patrol';
      this.game.enemies.push(enemy);
      job.enemy = enemy;
    } else if (job.type === 'salvage') {
      this.spawnCrates(job);
    }
    this.game.audio?.ui?.('good');
    this.game.hud.message(`Contract taken · ${job.title}`, `job-${job.id}`, 'good');
    this.markDirty();
    this.renderSheet();
    this.game.closeSheet?.();
    return true;
  }

  spawnCrates(job) {
    const spots = [];
    for (let i = 0; i < job.need; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 3 + Math.random() * 7;
      let x = job.x + Math.cos(a) * r;
      let z = job.z + Math.sin(a) * r;
      if (Math.hypot(x, z) > WORLD.radius - 10) { x = job.x; z = job.z + i * 3; }
      spots.push({ x, z });
    }
    const wood = mat(0x7a5a36);
    for (const s of spots) {
      const g = new THREE.Group();
      g.position.set(s.x, terrainHeight(s.x, s.z), s.z);
      g.rotation.y = Math.random() * Math.PI;
      g.add(box(0.9, 0.75, 0.9, wood, 0, 0.38, 0));
      g.add(box(0.98, 0.08, 0.98, mat(0x3e2a18), 0, 0.79, 0));
      this.world.scene.add(g);
      job.crates.push({ x: s.x, z: s.z, group: g, got: false });
    }
  }

  nearestCrate(job, pos) {
    let best = null, bd = 2.6;
    for (const c of job.crates) {
      if (c.got) continue;
      const d = Math.hypot(pos.x - c.x, pos.z - c.z);
      if (d < bd) { bd = d; best = c; }
    }
    return best;
  }

  nearLabor(pos, job) {
    const yard = this.yard.find((y) => y.town.id === job.boardTown);
    if (!yard) return null;
    return Math.hypot(pos.x - yard.x, pos.z - yard.z) < 3.2 ? yard : null;
  }

  interaction(player) {
    const job = this.active;
    const pos = player.pos;
    if (job) {
      if (job.type === 'delivery') {
        const dest = this.boardForTown(job.destId);
        if (dest && Math.hypot(pos.x - dest.x, pos.z - dest.z) < 3.6) {
          return { text: 'Deliver the valise', action: () => this.finish(true) };
        }
      }
      if (job.type === 'gather') {
        const board = this.boardForTown(job.boardTown);
        if (board && Math.hypot(pos.x - board.x, pos.z - board.z) < 3.6) {
          return {
            text: job.got >= job.need ? `Turn in ${job.got} pelts · $${job.pay}` : `Need ${job.need - job.got} more pelt${job.need - job.got === 1 ? '' : 's'} · ${job.got}/${job.need}`,
            action: () => { if (job.got >= job.need) this.finish(true); },
          };
        }
      }
      if (job.type === 'salvage') {
        const crate = this.nearestCrate(job, pos);
        if (crate) return { text: `Load freight · ${job.got}/${job.need}`, action: () => this.collectCrate(crate, job) };
      }
      if (job.type === 'labor' && this.nearLabor(pos, job)) {
        return { text: `Hold E to work the yard · ${Math.round((job.progress / job.work) * 100)}%`, action: () => {} };
      }
    }
    for (const board of this.boards) {
      if (Math.hypot(pos.x - board.x, pos.z - board.z) < 3.6) {
        if (!job) this.offersFor(board);
        return { text: job ? 'Check active contract' : 'Read the job board', action: () => this.open(this.game, board) };
      }
    }
    return null;
  }

  collectCrate(crate, job) {
    if (crate.got || job !== this.active) return;
    crate.got = true;
    job.got++;
    this.world.scene.remove(crate.group);
    this.game.audio?.ui?.('good');
    if (job.got >= job.need) this.finish(true);
    else this.game.hud.message(`Freight loaded · ${job.got}/${job.need}`, `job-load-${job.id}`, 'good');
    this.markDirty();
  }

  update(dt) {
    const job = this.active;
    const t = this.game.time || 0;
    this.marker.rotation.y = t * 0.8;
    if (!job) {
      this.marker.visible = false;
      this.renderHud();
      return;
    }
    const player = this.game.player;
    let target = null;
    if (job.type === 'bounty') {
      if (!job.enemy || !job.enemy.alive) { this.finish(false); return; }
      target = job.enemy.pos;
    } else if (job.type === 'delivery') {
      const dest = this.boardForTown(job.destId);
      if (dest) target = dest;
    } else if (job.type === 'gather') {
      job.got = Math.min(job.need, this.game.inventory.count('pelt'));
      target = this.boardForTown(job.boardTown);
    } else if (job.type === 'salvage') {
      const next = job.crates.find((c) => !c.got);
      target = next || null;
      if (!next) { this.finish(false); return; }
    } else if (job.type === 'labor') {
      target = this.yard.find((y) => y.town.id === job.boardTown);
      if (this.nearLabor(player.pos, job) && !player.dead && !player.mounted && this.game.input.down('interact') && !this.game.sheet) {
        job.progress = Math.min(job.work, job.progress + dt);
        if (job.progress >= job.work) this.finish(true);
      }
    }
    if (target) {
      this.marker.visible = true;
      this.marker.position.set(target.x, terrainHeight(target.x, target.z) + 0.1, target.z);
    } else {
      this.marker.visible = false;
    }
    this.renderHud();
  }

  finish(auto) {
    const job = this.active;
    if (!job) return;
    if (job.type === 'gather') {
      if (!auto || this.game.inventory.count('pelt') < job.need) return;
      this.game.inventory.remove('pelt', job.need);
    }
    if (job.type === 'delivery' && auto) {
      if (!this.game.inventory.add('pocketwatch', 1, true)) this.game.inventory.add('nugget', 1, true);
    }
    if (job.type === 'bounty' && job.enemy) {
      this.game.enemies = this.game.enemies.filter((e) => e !== job.enemy);
      this.world.scene.remove(job.enemy.char.root);
    }
    for (const c of job.crates) this.world.scene.remove(c.group);
    if (this.game.player.addMoney) this.game.player.addMoney(job.pay);
    else this.game.player.money += job.pay;
    this.game.story?.onJobDone?.(job);
    this.game.hud.message(`Contract complete · ${job.title} · +$${job.pay}`, `job-done-${job.id}`, 'good');
    this.game.audio?.ui?.('good');
    this.active = null;
    this.marker.visible = false;
    this.markDirty();
    if (this.game.sheet === 'jobs') this.renderSheet();
  }

  abandon() {
    const job = this.active;
    if (!job) return;
    if (job.enemy) {
      this.game.enemies = this.game.enemies.filter((e) => e !== job.enemy);
      this.world.scene.remove(job.enemy.char.root);
    }
    for (const c of job.crates) this.world.scene.remove(c.group);
    this.game.hud.message('Contract abandoned', `job-abandon-${job.id}`, 'danger');
    this.active = null;
    this.marker.visible = false;
    this.markDirty();
  }

  markDirty() { this.hudCache = ''; }

  objectiveText() {
    const job = this.active;
    if (!job) return '';
    if (job.type === 'bounty') return 'Ride to the marked camp and kill the wanted rider.';
    if (job.type === 'delivery') return `Deliver the valise to the job board in ${townOf(job.destId)?.name || job.destId}.`;
    if (job.type === 'labor') return `Hold E by the crates in the south yard · ${Math.round((job.progress / job.work) * 100)}%`;
    if (job.type === 'gather') return `Bring ${job.need} pelts to the ${townOf(job.boardTown)?.name || job.boardTown} board · ${job.got}/${job.need}`;
    return `Load the lost freight · ${job.got}/${job.need}`;
  }

  renderHud(force) {
    const job = this.active;
    if (!job) {
      if (this.hudCache !== 'none') {
        this.hudCache = 'none';
        this.dom.classList.add('hidden');
      }
      return;
    }
    const key = `${job.id}|${job.got}|${Math.round((job.progress / (job.work || 1)) * 100)}|${job.enemy ? job.enemy.health : 0}`;
    if (!force && key === this.hudCache) return;
    this.hudCache = key;
    this.dom.classList.remove('hidden');
    const title = document.getElementById('job-title');
    const objective = document.getElementById('job-objective');
    const pay = document.getElementById('job-pay');
    if (title) title.textContent = job.title;
    if (objective) objective.textContent = this.objectiveText();
    if (pay) pay.textContent = `PAY $${job.pay}`;
  }

  hasActive() { return !!this.active; }
}
