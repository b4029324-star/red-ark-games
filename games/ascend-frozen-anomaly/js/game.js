/* ============================================================
   ASCEND — The Frozen Anomaly
   game state, story episodes, sandbox, HUD, main loop
   ============================================================ */
class Game {
  constructor() {
    this.canvas = document.getElementById('scene');
    this.renderer = new THREE.WebGLRenderer({ canvas: this.canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.5));
    this.quality = 2;
    if (this._softwareGL()) { this.quality = 0; this.renderer.setPixelRatio(0.85); this.renderer.shadowMap.enabled = false; }
    this.renderer.setSize(innerWidth, innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.outputEncoding = THREE.sRGBEncoding;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 0.62;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(58, innerWidth / innerHeight, 0.1, 2400);
    this.camera.position.set(180, 120, 260);

    this.world = new World(this.scene);
    RT.env(this.renderer, this.scene, new THREE.Vector3(0.45, 0.16, -0.86));
    this.atmo = RT.atmosphere(this.scene, new THREE.Vector3(0.45, 0.16, -0.86));
    this.fx = new FX(this.scene, this.world);
    this.player = new Player(this);
    this.ai = new AIWorld(this);
    try { this.post = new RT.Post(this.renderer, this.scene, this.camera); }
    catch (e) { console.warn('post disabled:', e && e.message); this.post = null; }
    // software rasterisation cannot afford a second full-scene pass
    if (this.quality === 0) { RT.setFur(false); this.post.enabled = false; }
    this.daynight = new DayNight(this);
    this.daynight.update(0, START_MIN, this.camera.position);
    this.renderFrame();

    this.mode = 'menu';
    this.paused = false;
    this.time = 0;
    this.clockMin = START_MIN;
    this._windT = 0;
    this._howlT = 40;
    this.timeScale = 1;
    this.decayFactor = 1;
    this.sandboxTime = 1;
    this.ragdollLevel = 1;
    this.ragdollNames = ['SOFT', 'MED', 'HEAVY'];
    this.stats = this._blankStats();
    this.goalState = {};
    this.chapter = 0;
    this.respawnPoint = { x: 55, z: 206 };
    this.bossArena = this.world.zooArena || { x: this.world.zoo.x, z: this.world.zoo.z - 6, r: 15 };
    this.bossTame = { progress: 0, active: false, interact: null, meat: 0 };
    this.selectedSpawn = null;
    this.cardTimer = 0;
    this.hudTimer = 0;
    this.objSig = '';
    this.lastPrompt = '';

    this.chapters = this._chapters();
    this.input = { forward: false, back: false, left: false, right: false, sprint: false };
    this.mouse = { down: false, moved: 0, x: 0, y: 0 };
    this._ui();
    this._bind();
    this._buildMenu();

    window.addEventListener('resize', () => this._resize());
    this._resize();

    this.player.updateCamera(0, true);
    this._resetStory(0, true);
    this.last = performance.now();
    requestAnimationFrame(t => this.loop(t));
  }

  get riding() { return this.player.riding; }

  _blankStats() {
    return {
      wood: 0, meat: 0, herb: 0, cloth: 0, keys: 0,
      wolves: 0, poachers: 0, elk: 0, warmUps: 0, camps: 0,
      tigerRescue: 0, mounted: false, springs: false, ventOpen: false,
      zooOpen: false, bossKO: false, tamed: false, summit: false,
      animalTheft: false, animalsFreed: 0,
      minWarmth: 100, wolfHits: 0, deaths: 0
    };
  }

  /* ============================ UI ============================ */
  _ui() {
    const id = s => document.getElementById(s);
    this.el = {
      hud: id('hud'), menu: id('menu'), pause: id('pause'), loading: id('loading'),
      chapterLabel: id('chapterLabel'), chapterName: id('chapterName'), objList: id('objList'),
      altRead: id('altRead'), timeRead: id('timeRead'), decayRead: id('decayRead'),
      compTiger: id('compTiger'), compMonkey: id('compMonkey'), compBear: id('compBear'),
      barWarm: id('barWarm'), barHealth: id('barHealth'), barStam: id('barStam'), barFood: id('barFood'),
      prompt: id('prompt'), promptText: id('promptText'), bossBar: id('bossBar'), bossFill: id('bossFill'),
      rideBox: id('rideBox'), rideHp: id('rideHp'), rideRead: id('rideRead'),
      bossName: id('bossName'), toasts: id('toasts'), card: id('card'), cardKicker: id('cardKicker'),
      cardTitle: id('cardTitle'), cardSub: id('cardSub'), fader: id('fader'),
      sandboxPanel: id('sandboxPanel'), spSpawn: id('spSpawn'), epRow: id('episodeRow'), seasonRow: id('seasonRow'),
      pStats: id('pStats'), tgBlizzard: id('tgBlizzard'), tgTime: id('tgTime'), tgRagdoll: id('tgRagdoll'),
      invWood: id('invWood'), invCloth: id('invCloth'), invMeat: id('invMeat'), invHerb: id('invHerb'),
      axeUses: id('axeUses'), akAmmo: id('akAmmo'),
      slot1: id('slot1'), slot2: id('slot2'), slot3: id('slot3')
    };
    this.hurtEl = document.createElement('div');
    this.hurtEl.style.cssText = 'position:absolute;inset:0;pointer-events:none;opacity:0;z-index:15;' +
      'transition:opacity .28s ease;background:radial-gradient(ellipse at center,rgba(190,20,20,0) 42%,rgba(150,10,10,.72))';
    document.getElementById('app').appendChild(this.hurtEl);
  }

  _buildMenu() {
    if (!this.menuSeason) this.menuSeason = this.chapters[this.chapter].season;
    this._buildSeasons();

    const spawns = [
      ['wolf', 'Wolf', 'W'], ['elk', 'Elk', 'E'], ['bear', 'Spectacled Bear', 'B'],
      ['poacher', 'Poacher', 'P'], ['tiger', 'Snow Tiger', 'T'], ['monkey', 'Snow Monkey', 'M'],
      ['fire', 'Campfire', '*'], ['sled', 'Sled', '='], ['crate', 'Prop crate', '#'], ['rock', 'Ice rock', 'o']
    ];
    this.el.spSpawn.innerHTML = '';
    for (const [kind, label, icon] of spawns) {
      const b = document.createElement('button');
      b.innerHTML = '<i>' + icon + '</i>' + label;
      b.dataset.spawn = kind;
      b.onclick = (e) => {
        e.stopPropagation();
        this.selectedSpawn = this.selectedSpawn === kind ? null : kind;
        this._markSpawn();
      };
      this.el.spSpawn.appendChild(b);
    }
    document.querySelectorAll('#sandboxPanel [data-toggle]').forEach(b => {
      b.onclick = (e) => {
        e.stopPropagation();
        this._toggle(b.dataset.toggle);
      };
    });
    document.getElementById('btnStory').onclick = () => this.startStory(this.chapter);
    document.getElementById('btnSandbox').onclick = () => this.startSandbox();
    document.getElementById('btnResume').onclick = () => { this.setPaused(false); this._lockMouse(); };
    document.getElementById('btnQuit').onclick = () => this.toMenu();
    document.getElementById('btnMute').onclick = (e) => {
      AUDIO.setMuted(!AUDIO.muted);
      e.currentTarget.textContent = 'SOUND: ' + (AUDIO.muted ? 'OFF' : 'ON');
    };
  }

  _buildSeasons() {
    const row = this.el.seasonRow;
    if (!row) return;
    row.innerHTML = '';
    const seasons = [];
    for (const c of this.chapters) if (seasons.indexOf(c.season) < 0) seasons.push(c.season);
    for (const sn of seasons) {
      const b = document.createElement('button');
      b.className = 'snBtn' + (sn === this.menuSeason ? ' cur' : '');
      b.textContent = 'S' + sn;
      b.title = 'Season ' + sn + ' — ' + this.chapters.filter(c => c.season === sn).length + ' episodes';
      b.onclick = (e) => {
        e.stopPropagation();
        this.menuSeason = sn;
        this._buildSeasons();
        this._buildEpisodes();
      };
      row.appendChild(b);
    }
    this._buildEpisodes();
  }

  _buildEpisodes() {
    const row = this.el.epRow;
    row.innerHTML = '';
    this.chapters.forEach((c, i) => {
      if (c.season !== this.menuSeason) return;
      const b = document.createElement('button');
      b.className = 'epBtn' + (i === this.chapter ? ' cur' : '');
      b.innerHTML = '<b>EPISODE ' + c.episode + '</b>' + c.name;
      b.title = c.sub;
      b.onclick = () => this.startStory(i);
      row.appendChild(b);
    });
  }

  _markSpawn() {
    this.el.spSpawn.querySelectorAll('button').forEach(b =>
      b.classList.toggle('active', b.dataset.spawn === this.selectedSpawn));
  }

  _softwareGL() {
    try {
      const gl = this.renderer.getContext();
      const ext = gl.getExtension('WEBGL_debug_renderer_info');
      const name = ext ? gl.getParameter(ext.UNMASKED_RENDERER_WEBGL) : '';
      return /swiftshader|llvmpipe|software/i.test(String(name));
    } catch (e) { return false; }
  }

  renderFrame() {
    if (this.post && this.post.enabled) {
      try { this.post.render(this.time || 0); return; }
      catch (e) { console.warn('post failed, falling back:', e && e.message); this.post.enabled = false; }
    }
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.scene, this.camera);
  }

  _resize() {
    this.camera.aspect = innerWidth / innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(innerWidth, innerHeight);
    if (this.post) this.post.setSize();
  }

  /* ========================== INPUT ========================== */
  _bind() {
    addEventListener('keydown', e => {
      if (e.repeat) return;
      AUDIO.init(); AUDIO.resume();
      const k = e.code;
      if (k === 'Tab') { e.preventDefault(); this._togglePanel(); return; }
      if (k === 'Escape') {
        if (this._locked()) { document.exitPointerLock(); return; }
        this.setPaused(!this.paused); return;
      }
      if (this.mode === 'menu' || this.paused) return;
      if (k === 'KeyW' || k === 'ArrowUp') this.input.forward = true;
      if (k === 'KeyS' || k === 'ArrowDown') this.input.back = true;
      if (k === 'KeyA' || k === 'ArrowLeft') this.input.left = true;
      if (k === 'KeyD' || k === 'ArrowRight') this.input.right = true;
      if (k === 'ShiftLeft' || k === 'ShiftRight') this.input.sprint = true;
      if (k === 'KeyB') this._toggle('blizzard');
      if (k === 'KeyT') this._toggle('time');
      if (k === 'KeyY') this._toggle('ragdoll');
      if (k === 'KeyM') AUDIO.setMuted(!AUDIO.muted);
      this.player.onKey(k, true, this.input);
    });
    addEventListener('keyup', e => {
      const k = e.code;
      if (k === 'KeyW' || k === 'ArrowUp') this.input.forward = false;
      if (k === 'KeyS' || k === 'ArrowDown') this.input.back = false;
      if (k === 'KeyA' || k === 'ArrowLeft') this.input.left = false;
      if (k === 'KeyD' || k === 'ArrowRight') this.input.right = false;
      if (k === 'ShiftLeft' || k === 'ShiftRight') this.input.sprint = false;
      this.player.onKey(k, false, this.input);
    });
    this.canvas.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      if (this.mode === 'menu' || this.paused) return;
      AUDIO.init(); AUDIO.resume();
      if (this._locked()) {
        this.mouse.down = true;
        if (this.player.slot !== 3) this.player.primary();
        return;
      }
      this.mouse.down = true; this.mouse.moved = 0;
      this.mouse.x = e.clientX; this.mouse.y = e.clientY;
      if (this.selectedSpawn) this._spawnAtPointer(e);
      else this._lockMouse();
    });
    addEventListener('mousemove', e => {
      if (this._locked()) {
        this.player.camYaw -= e.movementX * 0.0024;
        this.player.camPitch = U.clamp(this.player.camPitch + e.movementY * 0.002, -0.5, 0.95);
        return;
      }
      if (!this.mouse.down) return;
      const dx = e.clientX - this.mouse.x, dy = e.clientY - this.mouse.y;
      this.mouse.x = e.clientX; this.mouse.y = e.clientY;
      this.mouse.moved += Math.abs(dx) + Math.abs(dy);
      this.player.camYaw -= dx * 0.0042;
      this.player.camPitch = U.clamp(this.player.camPitch + dy * 0.0032, -0.5, 0.95);
    });
    addEventListener('mouseup', () => {
      if (!this.mouse.down) return;
      this.mouse.down = false;
      if (this._locked()) return;
      if (this.mouse.moved < 6 && this.mode !== 'menu' && !this.paused && !this.selectedSpawn) {
        // the rifle already fired from the held-button loop
        if (this.player.slot !== 3) this.player.primary();
      }
    });
    this.canvas.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('wheel', e => {
      if (this.mode === 'menu') return;
      this.player.camDist = U.clamp(this.player.camDist + Math.sign(e.deltaY) * 0.5, 2.6, 12);
    }, { passive: true });
    this.canvas.addEventListener('touchstart', e => {
      if (e.touches.length === 1) {
        this.mouse.down = true; this.mouse.moved = 0;
        this.mouse.x = e.touches[0].clientX; this.mouse.y = e.touches[0].clientY;
      }
    }, { passive: true });
    this.canvas.addEventListener('touchmove', e => {
      if (!this.mouse.down || e.touches.length !== 1) return;
      const t = e.touches[0];
      const dx = t.clientX - this.mouse.x, dy = t.clientY - this.mouse.y;
      this.mouse.x = t.clientX; this.mouse.y = t.clientY;
      this.mouse.moved += Math.abs(dx) + Math.abs(dy);
      this.player.camYaw -= dx * 0.005;
      this.player.camPitch = U.clamp(this.player.camPitch + dy * 0.004, -0.5, 0.95);
    }, { passive: true });
    this.canvas.addEventListener('touchend', () => {
      if (this.mouse.down && this.mouse.moved < 10) this.player.primary();
      this.mouse.down = false;
    });
    document.addEventListener('pointerlockchange', () => {
      if (this._locked()) { this.canvas.style.cursor = 'none'; return; }
      this.canvas.style.cursor = '';
      this.mouse.down = false;
      this.input.forward = this.input.back = this.input.left = this.input.right = this.input.sprint = false;
      const free = this.mode === 'sandbox' && !this.el.sandboxPanel.classList.contains('hidden');
      // Esc drops the lock: treat that as pause, without stepping on the key handler
      if (this.mode !== 'menu' && !this.paused && !free && !this.player.dead) this.setPaused(true);
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && this.mode !== 'menu') this.setPaused(true);
    });
  }

  _locked() { return document.pointerLockElement === this.canvas; }
  _lockMouse() {
    if (this._locked() || !this.canvas.requestPointerLock) return;
    try { const r = this.canvas.requestPointerLock(); if (r && r.catch) r.catch(() => {}); } catch (e) {}
  }

  _togglePanel() {
    if (this.mode !== 'sandbox') return;
    this.el.sandboxPanel.classList.toggle('hidden');
    if (!this.el.sandboxPanel.classList.contains('hidden') && this._locked()) document.exitPointerLock();
  }

  _toggle(what) {
    if (what === 'blizzard') {
      const on = !this.world.isBlizzard;
      this.world.setBlizzard(on);
      this.fx.snow.setBlizzard(on);
      this.el.tgBlizzard.textContent = on ? 'ON' : 'OFF';
      this.toast(on ? 'Blizzard closing in — visibility down' : 'The blizzard eases');
    } else if (what === 'time') {
      this.sandboxTime = this.sandboxTime >= 8 ? 0.5 : this.sandboxTime * 2;
      this.el.tgTime.textContent = 'x' + this.sandboxTime;
      this.toast('Time relativity x' + this.sandboxTime);
    } else if (what === 'ragdoll') {
      const order = [0.6, 1, 1.8];
      this.ragdollLevel = (this.ragdollLevel + 1) % 3;
      this.player.ragdollScale = order[this.ragdollLevel];
      this.el.tgRagdoll.textContent = this.ragdollNames[this.ragdollLevel];
      this.toast('Ragdoll intensity: ' + this.ragdollNames[this.ragdollLevel]);
    }
  }

  /* ========================= MODES ========================= */
  startStory(chapterIndex = 0) {
    this.mode = 'story';
    if (chapterIndex === 0) this.storyFlags = { animalTheft: false, animalsFreed: 0 };
    this._fullReset();
    this.player.ragdollScale = 1;
    this.el.menu.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
    this.el.sandboxPanel.classList.add('hidden');
    this._resetStory(chapterIndex, false);
    this.faderOut();
    this.world.setBlizzard(false);
    this.fx.snow.setBlizzard(false);
    this.el.tgBlizzard.textContent = 'OFF';
    this.el.tgTime.textContent = 'x1';
    this.el.tgRagdoll.textContent = 'MED';
    this.toast('Story mode — the valley is listening');
  }

  startSandbox() {
    this.mode = 'sandbox';
    this._fullReset();
    this.el.menu.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
    this.el.sandboxPanel.classList.remove('hidden');
    this.el.chapterLabel.textContent = 'SANDBOX';
    this.el.chapterName.textContent = 'Frozen Valley';
    this.el.objList.innerHTML = '<li>Tab — spawn &amp; world controls</li><li>All companions unlocked</li>';
    const t = this.ai.giveTiger();
    t.wounded = false; t.group.rotation.z = 0;
    const m = this.ai.giveMonkey();
    m.riding = true;
    this.ai.giveBear();
    this.el.compTiger.classList.add('on');
    this.el.compTiger.querySelector('span').textContent = 'with you';
    this.el.compMonkey.classList.add('on');
    this.el.compMonkey.querySelector('span').textContent = 'with you';
    this.el.compBear.classList.add('on');
    this.el.compBear.querySelector('span').textContent = 'with you';
    this.world.setBlizzard(false);
    this.fx.snow.setBlizzard(false);
    this.el.tgBlizzard.textContent = 'OFF';
    this.el.tgTime.textContent = 'x1';
    this.el.tgRagdoll.textContent = 'MED';
    this.player.pos.set(55, this.world.heightAt(55, 206), 206);
    this.player.warmth = 100;
    this.clockMin = START_MIN;
    this.faderOut();
    this.card('SANDBOX', 'Frozen Valley', 'Spawn wildlife, break the weather, bend time.');
    this.toast('Press Tab for the spawn toolkit');
  }

  toMenu() {
    this.mode = 'menu';
    this.setPaused(false);
    this.el.menu.classList.remove('hidden');
    this.el.hud.classList.add('hidden');
    this.el.sandboxPanel.classList.add('hidden');
    this.el.bossBar.classList.add('hidden');
    this._buildMenu();
  }

  setPaused(p) {
    if (this.mode === 'menu') return;
    this.paused = p;
    this.el.pause.classList.toggle('hidden', !p);
    if (p) {
      const s = this.stats;
      this.el.pStats.innerHTML = [
        ['ALTITUDE', Math.round(this.player.altitude) + ' m'],
        ['WARMTH', Math.round(this.player.warmth) + '%'],
        ['MASTER KEYS', this.player.inv.keys + '/5'],
        ['WOLVES DRIVEN OFF', s.wolves],
        ['COMPANIONS', [this.ai.tiger ? 'tiger' : '', this.ai.monkey ? 'monkey' : '', this.ai.bear ? 'bear' : ''].filter(Boolean).join(' / ') || 'none'],
        ['EPISODE', this.mode === 'story' ? (this.chapter + 1) + ' / ' + this.chapters.length : 'sandbox']
      ].map(([a, b]) => '<div>' + a + '</div><div><b>' + b + '</b></div>').join('');
    }
  }

  /* ====================== STORY SETUP ====================== */
  _showChapter() {
    const c = this.chapters[this.chapter];
    this.el.chapterLabel.textContent = c.tag;
    this.el.chapterName.textContent = c.name;
    this.card(c.tag, c.name, c.sub);
  }

  _setupStory(index) {
    const w = this.world, p = this.player, ai = this.ai;
    const c = this.chapters[index] || this.chapters[0];
    const s = c.season, e = c.episode, sx = c.start[0], sz = c.start[1];
    const gone = this.stats.animalTheft && this.stats.animalsFreed < 3;

    if (!gone) {
      // the wounded tiger lives on the ledge through the first season
      const t = ai.giveTiger();
      if (s === 1 && e <= 5) {
        t.wounded = true;
        t.pos.set(-38, w.heightAt(-38, 66), 66);
        t.group.rotation.z = -1.35;
        t.group.position.copy(t.pos);
        w.interactables.push({
          kind: 'tiger', x: -38, z: 66, y: t.pos.y, radius: 4.2, active: true,
          prompt: 'Offer raw meat to the wounded tiger'
        });
        if (!this._tigerFire) this._tigerFire = w.makeFire(-34, 62, null, 0.9);
      } else {
        t.wounded = false;
        t.group.rotation.z = 0;
        this.stats.tigerRescue = 3;
        t.pos.set(sx + 2.6, w.heightAt(sx + 2.6, sz + 1.6), sz + 1.6);
        t.group.position.copy(t.pos);
      }

      // the monkey den is always at the springs
      w.interactables.push({
        kind: 'monkey', x: w.springs.x, z: w.springs.z, y: w.springs.y, radius: 6, active: true,
        prompt: 'Call the snow monkey down from the vents'
      });
      if (s > 5 || (s === 5 && e > 1)) {
        const m = ai.giveMonkey();
        m.riding = true;
        this.stats.springs = true;
      }

      // the bear only joins you after the zoo in season 15
      if (s >= 10 && s < 15) {
        const b = ai.giveBear();
        b.tamed = true;
      }
    }

    if (s === 15) {
      p.inv.keys = 5;
      p.inv.herb = Math.max(p.inv.herb, 2);
      p.inv.cloth = Math.max(p.inv.cloth, 2);
      ai.spawnElk(-84, 46);
      ai.spawnElk(-124, 18);
      ai.spawnElk(-108, 60);
    }

    // wildlife scatters around this episode's start
    for (let i = 0; i < (s >= 3 ? 3 : 2); i++) {
      const a = Math.random() * U.TAU;
      ai.spawnWolf(sx + Math.cos(a) * U.rand(24, 38), sz + Math.sin(a) * U.rand(24, 38));
    }
    for (let i = 0; i < 4; i++) {
      const a = Math.random() * U.TAU;
      ai.spawnElk(sx + Math.cos(a) * U.rand(28, 56), sz + Math.sin(a) * U.rand(28, 56));
    }
    if (s >= 2) ai.spawnPoacher(sx - 12, sz + 16);

    const gateIt = w.interactables.find(i => i.kind === 'zoogate');
    if (gateIt) gateIt.active = true;

    if (c.theft) this._setupTheft(sx, sz);
    if (s === 11 && e === 7) this._spawnPens(sx, sz);
  }

  /* Season 10 · Episode 5 — the raiders take the animals */
  _setupTheft(sx, sz) {
    const w = this.world;
    this._theftAt = { x: sx - 34, z: sz - 44 };
    this._theftTimer = 45;
    this._theftPending = true;
    if (!this._theftFire) this._theftFire = w.makeFire(this._theftAt.x, this._theftAt.z, null, 0.9);
    for (let i = 0; i < 3; i++) {
      this.ai.spawnPoacher(this._theftAt.x + U.rand(-3, 3), this._theftAt.z + U.rand(-3, 3));
    }
    this.toast('Poachers are moving around your fire out there');
  }

  _theftTick(dt) {
    const p = this.player, a = this._theftAt;
    this._theftTimer -= dt;
    const d = Math.hypot(p.pos.x - a.x, p.pos.z - a.z);
    if (d < 24 || this._theftTimer <= 0) this._stealAnimals();
  }

  _stealAnimals() {
    this._theftPending = false;
    const taken = [];
    for (const k of ['tiger', 'monkey', 'bear']) {
      const ag = this.ai[k];
      if (!ag) continue;
      taken.push(k === 'tiger' ? 'the tiger' : k === 'monkey' ? 'the monkey' : 'the bear');
      if (ag.group && ag.group.parent) ag.group.parent.remove(ag.group);
      this.ai[k] = null;
      if (k === 'tiger') this.player.riding = false;
    }
    this.stats.animalTheft = true;
    this.stats.animalsFreed = 0;
    this.storyFlags = { animalTheft: true, animalsFreed: 0 };
    this.el.objSig = '';
    AUDIO.hit();
    this.card('SEASON 10 · EPISODE 5', 'They Took Them', 'Poachers dragged ' + (taken.join(', ') || 'your companions') + ' off toward the zoo road. Season 11 brings them back.');
    this.toast('Your companions are gone — clamber up to the pens to get them back');
  }

  /* Season 11 · Episode 7 — free them from the holding pens */
  _spawnPens(sx, sz) {
    const spots = [['tiger', sx + 6, sz + 7], ['monkey', sx - 5, sz + 9], ['bear', sx + 1, sz + 12]];
    for (const [kind, x, z] of spots) {
      const mesh = this._penMesh(x, z);
      this.scene.add(mesh);
      this.world.interactables.push({
        kind: 'pen', animal: kind, x, z, y: this.world.heightAt(x, z), radius: 3.6,
        active: true, mesh, prompt: 'Free ' + (kind === 'tiger' ? 'the snow tiger' : kind === 'monkey' ? 'the snow monkey' : 'the Spectacled Bear')
      });
      this.ai.spawnPoacher(x + U.rand(8, 14), z + U.rand(-4, 4));
    }
  }

  _penMesh(x, z) {
    const y = this.world.heightAt(x, z);
    const g = new THREE.Group();
    g.position.set(x, y, z);
    const wood = new THREE.MeshStandardMaterial({ color: 0x4a3423, roughness: 0.92, metalness: 0.02 });
    const metal = new THREE.MeshStandardMaterial({ color: 0x6b7076, roughness: 0.45, metalness: 0.85 });
    const tarp = new THREE.MeshStandardMaterial({ color: 0x2a2f33, roughness: 0.95 });
    for (const [dx, dz] of [[-1.15, -1.15], [1.15, -1.15], [-1.15, 1.15], [1.15, 1.15]]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.35, 0.14), wood);
      post.position.set(dx, 1.17, dz);
      post.castShadow = true;
      g.add(post);
    }
    for (let h = 0.5; h <= 1.9; h += 0.45) {
      for (const side of [-1, 1]) {
        const rx = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.07, 0.07), metal);
        rx.position.set(0, h, side * 1.15);
        g.add(rx);
        const rz = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.07, 0.07), metal);
        rz.position.set(side * 1.15, h, 0);
        rz.rotation.y = Math.PI / 2;
        g.add(rz);
      }
    }
    const roof = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.06, 2.6), tarp);
    roof.position.y = 2.4;
    g.add(roof);
    return g;
  }

  _freeCompanion(it) {
    it.active = false;
    if (it.mesh && it.mesh.parent) it.mesh.parent.remove(it.mesh);
    it.mesh = null;
    const k = it.animal;
    const p = this.player;
    if (k === 'tiger') { const a = this.ai.giveTiger(); a.wounded = false; a.pos.set(p.pos.x + 2.4, this.world.heightAt(p.pos.x + 2.4, p.pos.z - 1.5), p.pos.z - 1.5); }
    else if (k === 'monkey') { const a = this.ai.giveMonkey(); a.riding = true; }
    else if (k === 'bear') { const a = this.ai.giveBear(); a.tamed = true; }
    this.stats.animalsFreed = (this.stats.animalsFreed || 0) + 1;
    this.storyFlags.animalsFreed = this.stats.animalsFreed;
    this.el.objSig = '';
    AUDIO.chitter();
    this.toast('Freed — ' + (k === 'tiger' ? 'the snow tiger' : k === 'monkey' ? 'the snow monkey' : 'the bear') + ' (' + this.stats.animalsFreed + '/3)');
    if (this.stats.animalsFreed >= 3) {
      AUDIO.roar();
      this.card('SEASON 11 · EPISODE 7', 'All Three, Again', 'They are thin, they are angry, and they are yours.');
    }
  }

  /* ====================== STORY EVENTS ====================== */
  onPickup(type) {
    if (this.mode !== 'story') return;
    if (type === 'wood') this.stats.wood++;
    if (type === 'meat') this.stats.meat++;
    if (type === 'cloth') this.stats.cloth++;
    if (type === 'herb') this.stats.herb++;
  }

  onKey(op) {
    if (!op) return;
    this.toast('Master key recovered from ' + op.name);
    AUDIO.craft();
  }

  onPen(it) {
    if (this.mode !== 'story') return;
    if (this.stats.animalsFreed >= 3) { this.toast('The pens are empty'); return; }
    this._freeCompanion(it);
  }

  onFireInteract(fire) {
    if (this.mode !== 'story') return;
    this.stats.warmUps++;
    const p = this.player;
    if (p.weapons.axe.uses <= 0 && p.inv.wood >= 2 && p.inv.cloth >= 1) {
      p.inv.wood -= 2;
      p.inv.cloth -= 1;
      p.weapons.axe.uses = p.weapons.axe.max;
      AUDIO.craft();
      this.toast('Crude axe lashed together — ' + p.weapons.axe.max + ' trees');
      return;
    }
    if (p.inv.wood >= 3 && p.inv.cloth >= 2 && p.gear < 3) {
      p.inv.wood -= 3;
      p.inv.cloth -= 2;
      p.gear++;
      p.maxWarmth += 20;
      p.warmth = Math.min(p.maxWarmth, p.warmth + 22);
      AUDIO.craft();
      this.toast('Warmth gear ' + ['I', 'II', 'III'][p.gear - 1] + ' crafted — max warmth ' + p.maxWarmth);
    } else if (p.gear === 0) {
      this.toast('Need 3 firewood + 2 cloth to craft warmth gear');
    }
  }

  onAgentDeath(a) {
    const x = a.pos.x, z = a.pos.z;
    if (a.kind === 'wolf') {
      this.stats.wolves++;
      this.world.addCorpse(x, z, 'wolf', 2, 0);
      this.toast('Wolf down — butcher it for meat ([E])');
    } else if (a.kind === 'poacher') {
      this.stats.poachers++;
      this.world.addCorpse(x, z, 'poacher', 1, 2);
      this.toast('Poacher down — search the body for mags ([E])');
    } else if (a.kind === 'elk') {
      this.stats.elk++;
      this.world.addCorpse(x, z, 'elk', 4, 0);
      this.toast('Elk down — butcher it for 4 meat ([E])');
    }
  }

  onTigerRescue(it) {
    const t = this.ai.tiger;
    if (!t) return;
    if (t.wounded === false) { this.el.compTiger.classList.contains('on') || this.toast('The tiger is already with you'); return; }
    if (this.player.inv.meat <= 0) { this.toast('You need raw meat to feed it'); return; }
    this.player.inv.meat--;
    this.stats.tigerRescue++;
    t.wounded = this.stats.tigerRescue < 3;
    if (t.wounded) {
      this.toast('It takes the meat (' + this.stats.tigerRescue + '/3) — keep going');
      AUDIO.tone(240, 0.3, 'sine', 0.1, 40);
    } else {
      t.group.rotation.z = 0;
      t.pos.y = this.world.heightAt(t.pos.x, t.pos.z);
      t.friendly = true; t.hostile = false;
      this.el.compTiger.classList.add('on');
      this.el.compTiger.querySelector('span').textContent = 'with you';
      AUDIO.roar();
      this.card('SEASON 1 · EPISODE 5', 'The Snow Tiger', 'It follows you now. Press F to ride. Heavy, silent, lethal.');
      this.toast('Snow tiger unlocked — press F to mount');
    }
  }

  onMonkeyRecruit(it) {
    if (this.ai.monkey) return;
    const m = this.ai.giveMonkey();
    m.riding = true;
    m.pos.set(this.world.springs.x + 1.5, this.world.springs.y, this.world.springs.z + 1);
    this.stats.springs = true;
    if (it) it.active = false;
    this.el.compMonkey.classList.add('on');
    this.el.compMonkey.querySelector('span').textContent = 'with you';
    AUDIO.chitter();
    this.card('SEASON 5 · EPISODE 1', 'The Snow Monkey', 'It rides your shoulder, climbs what you cannot, and throws things.');
    this.toast('Snow monkey joined you — press F to toggle it');
  }

  onVent(it) {
    if (this.stats.ventOpen) { this.toast('The vent gate is already open'); return; }
    if (!this.ai.monkey) { this.toast('Something small and clever could climb that vent'); return; }
    const m = this.ai.monkey;
    m.riding = false;
    m.startVentClimb(() => this._openVent());
    this.toast('The monkey scrambles up the vent...');
    AUDIO.chitter();
  }

  _openVent() {
    const v = this.world.ventInfo;
    if (v && v.gate) v.gate.visible = false;
    this.stats.ventOpen = true;
    this.player.inv.keys += 1; // the high pass key
    this.el.compMonkey.classList.add('on');
    this.el.compMonkey.querySelector('span').textContent = 'with you';
    if (this.ai.monkey) { this.ai.monkey.riding = true; this.ai.monkey.climbTask = null; }
    this.card('SEASON 5 · EPISODE 1', 'The Hot Springs Monkey', 'Chaos on your shoulder. The vent is open.');
    this.toast('Vent gate open — the high pass is clear');
  }

  onZooGate(it) {
    if (this.stats.zooOpen) return;
    const keys = this.player.inv.keys;
    if (keys < 5) { this.toast('The lock is reinforced — ' + (5 - keys) + ' more master key(s)'); return; }
    this.stats.zooOpen = true;
    if (this.world.zooGate) this.world.zooGate.visible = false;
    it.active = false;
    const b = this.ai.spawnBoss();
    this.el.bossBar.classList.remove('hidden');
    this.el.bossName.textContent = 'SPECTACLED BEAR';
    AUDIO.roar();
    this.shake(0.8);
    this.card('SEASON 15 · EPISODE 15', 'The Abandoned Zoo', 'It was waiting on the rafters. Keep moving.');
    this.toast('Something drops from the rafters...');
    b.awake = true;
    b.state = 'climb';
    b.stateT = 0;
    b.climbTarget = new THREE.Vector3(this.bossArena.x + 6, this.bossArena.z, this.bossArena.z + 2);
    b.climbTarget.y = this.world.heightAt(b.pos.x, b.pos.z) + 6;
  }

  onBossKO() {
    this.stats.bossKO = true;
    const b = this.ai.boss;
    if (b) {
      b.group.rotation.z = -1.15;
      b.group.position.y = b.pos.y - 0.3;
    }
    this.el.bossBar.classList.add('hidden');
    this.toast('The bear is down — and breathing');
    const at = b ? b.pos.clone() : new THREE.Vector3(this.bossArena.x, 0, this.bossArena.z);
    // fresh prey wanders in: meat still has to be hunted, never found lying about
    for (let i = 0; i < 2; i++) this.ai.spawnElk(at.x + U.rand(-14, 14), at.z + U.rand(-12, 12));
    this._bossTameInteract = {
      kind: 'bossTame', x: at.x, z: at.z, y: this.world.heightAt(at.x, at.z),
      radius: 5.5, active: true, prompt: 'Feed and warm the downed bear'
    };
    this.world.interactables.push(this._bossTameInteract);
    if (!this._arenaFire) this._arenaFire = this.world.makeFire(at.x + 3.5, at.z + 2.5, null, 1);
    this.card('SEASON 15 · EPISODE 15', 'The Bear Falls', 'Warm it. Feed it. Earn it.');
  }

  onBossTame(it) {
    const p = this.player;
    if (this.bossTame.progress <= 0) this.bossTame.progress = 0;
    if (p.inv.meat <= 0) { this.toast('It needs raw meat — and warmth from the fire'); return; }
    p.inv.meat--;
    this.bossTame.progress = Math.min(1, this.bossTame.progress + 0.34);
    AUDIO.tone(150, 0.35, 'sine', 0.12, 30);
    const b = this.ai.boss;
    if (this.bossTame.progress < 1) {
      this.toast('It accepts the meat (' + Math.round(this.bossTame.progress * 100) + '%) — keep going');
      if (b) b.taming = true;
      return;
    }
    // tamed
    if (b) { b.group.visible = false; b.pos.set(0, -500, 0); }
    const bear = this.ai.giveBear();
    bear.pos.set(p.pos.x + 3, this.world.heightAt(p.pos.x + 3, p.pos.z + 1), p.pos.z + 1);
    bear.group.rotation.z = 0;
    this.stats.tamed = true;
    this.bossTame.active = false;
    if (this._bossTameInteract) this._bossTameInteract.active = false;
    this.el.compBear.classList.add('on');
    this.el.compBear.querySelector('span').textContent = 'with you';
    AUDIO.roar();
    this.card('SEASON 15 · EPISODE 15', 'The Spectacled Bear', 'An unstoppable climbing tank walks beside you.');
    this.toast('Spectacled Bear tamed');
  }

  onSummit() {
    if (this.stats.summit) return;
    this.stats.summit = true;
    this.card('SEASON 15 · EPISODE 15', 'The Anomaly', 'Time pools here. Everything below ages for it.');
    this.toast('You touched the anomaly — the valley below is decades older');
  }

  /* ====================== SANDBOX SPAWN ====================== */
  _spawnAtPointer(e) {
    const r = new THREE.Raycaster();
    const v = new THREE.Vector2((e.clientX / innerWidth) * 2 - 1, -(e.clientY / innerHeight) * 2 + 1);
    r.setFromCamera(v, this.camera);
    const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const hit = new THREE.Vector3();
    if (!r.ray.intersectPlane(plane, hit)) return;
    const x = U.clamp(hit.x, -280, 280), z = U.clamp(hit.z, -280, 280);
    this._spawnKind(this.selectedSpawn, x, z);
  }

  _spawnKind(kind, x, z) {
    const y = this.world.heightAt(x, z);
    const ai = this.ai;
    if (kind === 'wolf') ai.spawnWolf(x, z);
    else if (kind === 'elk') ai.spawnElk(x, z);
    else if (kind === 'poacher') ai.spawnPoacher(x, z);
    else if (kind === 'bear') {
      const b = ai.add(new Agent(this, makeBear(), 'boss', x, z));
      b.cfg = Object.assign({}, AI_DEFAULTS.boss);
      b.hp = b.maxHp = 260;
      b.awake = true; b.hostile = true;
      b.group.scale.setScalar(1.2);
      b.taming = false;
    } else if (kind === 'tiger') {
      const t = ai.giveTiger(); t.pos.set(x, y, z); t.wounded = false; t.group.rotation.z = 0;
    } else if (kind === 'monkey') {
      const m = ai.giveMonkey(); m.pos.set(x, y, z);
    } else if (kind === 'fire') {
      this.world.makeFire(x, z, null, 1);
    } else {
      const g = new THREE.Group();
      g.position.set(x, y, z);
      const m = (c, rough) => new THREE.MeshStandardMaterial({ color: c, roughness: rough, metalness: 0.05 });
      if (kind === 'sled') {
        const seat = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.16, 2.2), m(0x6b4a2a, 0.9));
        seat.position.y = 0.55; g.add(seat);
        for (const s of [-0.5, 0.5]) {
          const rail = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.18, 2.6), m(0x3a2a1e, 0.9));
          rail.position.set(s, 0.16, 0.1); g.add(rail);
        }
      } else if (kind === 'rock') {
        const r = new THREE.Mesh(new THREE.DodecahedronGeometry(U.rand(0.8, 1.8), 0), m(0x9fb8c6, 0.5));
        r.position.y = 0.6; r.rotation.set(Math.random(), Math.random(), Math.random()); g.add(r);
      } else {
        const c = new THREE.Mesh(new THREE.BoxGeometry(1.0, 1.0, 1.0), m(0x7a5a34, 0.95));
        c.position.y = 0.5; c.rotation.y = Math.random() * 3; g.add(c);
      }
      g.traverse(o => { if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; } });
      this.scene.add(g);
      this.world.props.push(g);
    }
    AUDIO.pickup();
    this.toast('Spawned ' + kind);
  }

  /* ====================== CHAPTERS ====================== */
  _chapters() {
    const D = [
      [1, 1, 'Frozen Foothills', 'Survive alone. The cold is the first thing that tries to kill you.', 55, 200,
        [['wood', 6], ['warm', 1], ['gear'], ['wolves', 2]]],
      [1, 2, 'Pine Hollow', 'Poachers are working the ridge below the pines.', 40, 196,
        [['camp', 1], ['poachers', 2], ['cloth', 4]]],
      [1, 3, 'Windward Ledge', 'The wind strips the ridge bare. Climb anyway.', 20, 168,
        [['camp', 2], ['keys', 1], ['elk', 1]]],
      [1, 4, 'Whiteout Shelter', 'Time is bending. The camps below you are already older.', -10, 130,
        [['camp', 3], ['alt', 90], ['keys', 2]]],
      [1, 5, 'The Wounded Tiger', 'Something heavy is bleeding on the ledge above camp.', -46, 78,
        [['feed', 3], ['mount']]],

      [2, 1, 'Broken Timberline', 'The trees thin out and the wind never stops talking.', -62, 162,
        [['camp', 1], ['wood', 6], ['wolves', 3]]],
      [2, 2, 'The Fell Line', 'Fresh stumps. Someone is stripping the ridge for cash.', -70, 150,
        [['wood', 12], ['poachers', 1], ['cloth', 4]]],
      [2, 3, 'Frostbite Mile', 'Every step down costs you a decade of the valley.', -84, 138,
        [['alt', 70], ['elk', 1], ['meat', 4]]],
      [2, 4, 'Timberline Cache', 'A poacher cache under the snow. One of the master keys is in it.', -96, 150,
        [['keys', 1], ['cloth', 5], ['poachers', 2]]],

      [3, 1, 'River Ice', 'The river froze mid-run. Elk come here to drink nothing at all.', 110, 140,
        [['elk', 2], ['meat', 6], ['wolves', 2]]],
      [3, 2, 'Under the Ice Shelf', 'Blue light from below. Something moves when you do not.', 120, 126,
        [['cloth', 6], ['keys', 1], ['alt', 60]]],
      [3, 3, 'Poacher Ferry', 'They pole a flat sled across the ice, hauling pelts.', 128, 110,
        [['poachers', 3], ['cloth', 6]]],
      [3, 4, 'Thaw at Dusk', 'The ice groans and remembers being water. Warm up or lose fingers.', 112, 96,
        [['alt', 75], ['meat', 8], ['wolves', 3]]],

      [4, 1, 'Gulch Trailhead', 'Boot prints and blood, both frozen solid.', -140, 120,
        [['poachers', 2], ['wolves', 2], ['wood', 6]]],
      [4, 2, 'The Snare Line', 'Wire loops in the snow, some of them still full.', -150, 104,
        [['poachers', 3], ['cloth', 8]]],
      [4, 3, 'Gulch Hideout', 'A stove, a radio, and a rack of stolen pelts.', -140, 86,
        [['keys', 1], ['poachers', 4]]],
      [4, 4, 'Smoke on the Ridge', 'They ran up-slope. Above this line the air starts to lie about time.', -126, 74,
        [['poachers', 2], ['meat', 6], ['alt', 80]]],

      [5, 1, 'Hot Springs Monkey', 'Steam climbs through the ice. Something is watching from the vents.', 78, 70,
        [['springs'], ['monkey'], ['vent']]],
      [5, 2, 'Steam Vents', 'The vents breathe warm and rotten. The monkey will not go near the low one.', 96, 50,
        [['springs'], ['vent'], ['keys', 1]]],
      [5, 3, 'Monkey Business', 'He steals your glove, returns it, then steals it again.', 86, 44,
        [['monkey'], ['springs'], ['elk', 1]]],
      [5, 4, 'The Vent Door', 'A hatch grown over with mineral crust. Only nimble hands get it open.', 78, 52,
        [['vent'], ['keys', 2], ['cloth', 4]]],

      [6, 1, 'First Dark', 'The sun does not come back. Below, outposts shed years in hours.', 150, 90,
        [['wolves', 3], ['wood', 9], ['warm', 2]], { clock: 20 * 60 }],
      [6, 2, 'Lantern Trail', 'Someone left lanterns strung along the ridge. Do not ask who.', 150, 70,
        [['wolves', 4], ['elk', 2]], { clock: 21 * 60 }],
      [6, 3, 'Cold Count', 'You count the poachers by their lanterns. There are more of them each pass.', 136, 58,
        [['poachers', 3], ['keys', 1]], { clock: 22 * 60 }],
      [6, 4, 'Dawn That Never Came', 'You wait for light. The mountain keeps it.', 150, 44,
        [['wolves', 4], ['meat', 10], ['alt', 85]], { clock: 4 * 60 }],

      [7, 1, 'Shelf Approach', 'Old avalanche debris, soft as a trap.', -60, -120,
        [['alt', 88], ['wolves', 2], ['wood', 6]]],
      [7, 2, 'White Thunder', 'The shelf lets go somewhere above. The sound arrives after the snow.', -72, -132,
        [['wolves', 3], ['poachers', 2]]],
      [7, 3, 'Under the Slide', 'A stove pipe pokes out of the drift. Someone is living under here.', -84, -120,
        [['cloth', 8], ['keys', 1]]],
      [7, 4, 'Shelf Crossing', 'A wind-scoured bridge of ice. Cross before the fog drops.', -96, -136,
        [['alt', 95], ['elk', 2]]],

      [8, 1, 'Blue Ice Mouth', 'A cave that breathes. Your torch flame leans toward it.', 60, -100,
        [['keys', 1], ['wolves', 2]]],
      [8, 2, 'The Glowing Gallery', 'Ice here is old enough to hold light in it.', 72, -112,
        [['keys', 2], ['cloth', 6]]],
      [8, 3, 'Cave Bear Sign', 'Claw marks taller than you, and a faded zoo tag on the wall.', 84, -100,
        [['wolves', 3], ['meat', 8]]],
      [8, 4, 'Deep Freeze', 'No wind this deep. Just cold with nothing to carry it.', 72, -84,
        [['keys', 1], ['alt', 90]]],

      [9, 1, 'Survey Camp', 'Instruments under canvas, still ticking after forty years below.', -150, -10,
        [['keys', 1], ['cloth', 6]]],
      [9, 2, 'Instrument Ridge', 'A brass theodolite aims at the peak and never blinks.', -140, 4,
        [['alt', 95], ['keys', 2]]],
      [9, 3, 'Field Notes', 'The last entry reads: "time above us is not the same time".', -126, -4,
        [['poachers', 3], ['cloth', 8]]],
      [9, 4, 'The Last Measurement', 'The needle swings. Down-slope, the outposts have turned to stains of timber.', -140, -24,
        [['alt', 105], ['keys', 2], ['wolves', 3]]],

      [10, 1, 'Thin Air', 'You breathe twice for every step and the summit ignores you.', 20, 60,
        [['alt', 100], ['keys', 2]]],
      [10, 2, 'Slow Years', 'A rope you fixed this morning is already sun-bleached and rotten.', 40, 48,
        [['alt', 110], ['elk', 2]]],
      [10, 3, 'Camp Shadows', 'Poachers are circling your fire, counting your animals out loud.', 60, 60,
        [['poachers', 3], ['cloth', 6]]],
      [10, 4, 'The Watchtower', 'They built a tower to watch the cages from above.', 40, 76,
        [['keys', 3], ['poachers', 2]]],
      [10, 5, 'Taken', 'Boots in the dark, rope in their hands, and three sets of eyes you trusted.', 20, 90,
        [['theft'], ['poachers', 2]], { theft: true, clock: 22 * 60 }],

      [11, 1, 'Winter Convoy', 'Their sled track runs east, heavy at first, then light.', -105, 74,
        [['poachers', 2], ['keys', 1]]],
      [11, 2, 'Tracks in the Snow', 'Paw prints, a monkey foot, and one huge planted pad.', -118, 66,
        [['poachers', 2], ['keys', 1]]],
      [11, 3, 'The Holding Pens', 'Wire and canvas cages behind a busted zoo wall.', -130, 54,
        [['keys', 2], ['cloth', 6]]],
      [11, 4, 'Pen Watchers', 'Two men, one stove, no intention of leaving.', -130, 40,
        [['poachers', 3]]],
      [11, 5, 'The Long Way Around', 'A ledge above the pens. The snow is too deep for them to watch it.', -118, 30,
        [['alt', 70], ['wolves', 3]]],
      [11, 6, 'Counting Shadows', 'Three cages. Three shapes inside that know your smell.', -105, 40,
        [['wolves', 4], ['meat', 8]]],
      [11, 7, 'Get Them Back', 'Bolts, hinges, and a tiger who has been waiting for you.', -105, 30,
        [['rescue', 3]]],

      [12, 1, 'Echo Pass', 'Every sound returns twice. The second one is always a little late.', 120, -10,
        [['alt', 100], ['keys', 2]]],
      [12, 2, 'The Amplifier', 'A dish of old steel turns in the wind and howls.', 134, -20,
        [['alt', 110], ['wolves', 3]]],
      [12, 3, 'Return to Sender', 'Poachers rigged the pass with wire and speakers.', 120, -30,
        [['poachers', 3], ['keys', 1]]],
      [12, 4, 'Still Ridge', 'From here the whole basin is silent, and the outposts rot in fast-forward.', 106, -24,
        [['alt', 118], ['elk', 2]]],

      [13, 1, 'Silence Line', 'Above this line even the wind gives up its voice.', -20, -60,
        [['alt', 115], ['wolves', 3]]],
      [13, 2, 'The Quiet Cull', 'They work without talking. That is worse.', -34, -70,
        [['poachers', 4]]],
      [13, 3, 'Breath Only', 'You hear your own lungs and nothing else.', -20, -84,
        [['alt', 125], ['meat', 8]]],
      [13, 4, 'One Sound Left', 'A single bell, and the tiger hears it before you do.', -8, -72,
        [['keys', 2], ['wolves', 4]]],

      [14, 1, 'Edge Approach', 'The snow stops falling and simply hangs.', 40, -10,
        [['alt', 130], ['keys', 2]]],
      [14, 2, 'Light Bending', 'Your shadow walks a step behind you and does not catch up.', 28, 0,
        [['alt', 138], ['cloth', 8]]],
      [14, 3, 'The Last Outpost', 'A camp built for a rescue that came decades too late.', 10, -10,
        [['alt', 142], ['poachers', 3]]],
      [14, 4, 'Above Time', 'Climb. The valley is a rumour now.', 0, -24,
        [['alt', 148], ['wolves', 3]]],

      [15, 15, 'The Abandoned Zoo', 'All keys. One reinforced cage. Something scarred is inside.', -105, 74,
        [['keys', 5], ['zoo'], ['boss'], ['tame'], ['summit']]]
    ];
    return D.map(d => ({
      tag: 'SEASON ' + d[0] + ' · EPISODE ' + d[1],
      season: d[0], episode: d[1], name: d[2], sub: d[3],
      start: [d[4], d[5]],
      goals: d[6].map(g => this._goal(g)),
      clock: d[7] && d[7].clock, theft: !!(d[7] && d[7].theft)
    }));
  }

  _goal(d) {
    const k = d[0], n = d[1], g = this, p = this.player, ai = this.ai, w = this.world;
    const id = k + (n != null ? n : '');
    switch (k) {
      case 'wood': return { id, text: 'Fell pines for ' + n + ' firewood', done: () => g.stats.wood >= n };
      case 'meat': return { id, text: 'Butcher ' + n + ' raw meat', done: () => g.stats.meat >= n };
      case 'elk': return { id, text: 'Hunt ' + n + ' elk', done: () => g.stats.elk >= n };
      case 'wolves': return { id, text: 'Drive off ' + n + ' wolves', done: () => g.stats.wolves >= n };
      case 'poachers': return { id, text: 'Put down ' + n + ' poacher' + (n > 1 ? 's' : ''), done: () => g.stats.poachers >= n };
      case 'keys': return { id, text: 'Hold ' + n + ' master key' + (n > 1 ? 's' : ''), done: () => p.inv.keys >= n };
      case 'cloth': return { id, text: 'Hold ' + n + ' cloth', done: () => p.inv.cloth >= n };
      case 'warm': return { id, text: 'Warm yourself at a campfire' + (n > 1 ? ' ×' + n : ''), done: () => g.stats.warmUps >= n };
      case 'gear': return { id, text: 'Craft warmth gear (3 wood + 2 cloth)', done: () => p.gear >= 1 };
      case 'alt': return { id, text: 'Climb above ' + n + ' m', done: () => p.altitude > n };
      case 'camp': return { id, text: 'Reach ' + (w.outposts[n] ? w.outposts[n].name : 'the outpost'), done: () => this._campVisited(n) };
      case 'feed': return { id, text: 'Feed the snow tiger ' + n + ' times', done: () => g.stats.tigerRescue >= n };
      case 'mount': return { id, text: 'Mount the tiger (F)', done: () => g.stats.mounted };
      case 'springs': return { id, text: 'Reach the volcanic hot springs', done: () => g.stats.springs };
      case 'monkey': return { id, text: 'Recruit the snow monkey', done: () => !!ai.monkey };
      case 'vent': return { id, text: 'Send the monkey up the vent', done: () => g.stats.ventOpen };
      case 'zoo': return { id, text: 'Breach the containment cage', done: () => g.stats.zooOpen };
      case 'boss': return { id, text: 'Knock out the Spectacled Bear', done: () => g.stats.bossKO };
      case 'tame': return { id, text: 'Tame the bear', done: () => g.stats.tamed };
      case 'summit': return { id, text: 'Reach the peak anomaly', done: () => g.stats.summit };
      case 'theft': return { id, text: 'Get close to the raiders at your fire', done: () => g.stats.animalTheft };
      case 'rescue': return { id, text: 'Free your companions (' + n + ' pens)', done: () => g.stats.animalsFreed >= n };
      default: return { id, text: k, done: () => false };
    }
  }

  _campVisited(i) { const op = this.world.outposts[i]; return !!(op && op.visited); }

  _fullReset() {
    const p = this.player;
    this.stats = this._blankStats();
    p.inv = { wood: 0, meat: 0, herb: 0, cloth: 0, keys: 0, mags: 10, rounds: 30 };
    p.weapons = { axe: { uses: 5, max: 5 }, knife: true, ak: true };
    p.slot = 1; p.reloadT = 0;
    this.world.resetTrees();
    p.gear = 0; p.maxWarmth = 100; p.warmth = 100;
    p.health = p.maxHealth; p.stamina = 100;
    p.dead = false; p.deadT = 0; p.riding = false;
    p.rig.group.visible = true;
    p.ragdollScale = 1;
    this.bossTame = { progress: 0, active: false, interact: null, meat: 0 };
    this.goalState = {};
    this.pendingAdvance = 0;
    this._theftPending = false;
    this._theftTimer = 0;
    this._theftAt = null;
    this.storyFlags = this.storyFlags || { animalTheft: false, animalsFreed: 0 };
    this.stats.animalTheft = this.storyFlags.animalTheft;
    this.stats.animalsFreed = this.storyFlags.animalsFreed;
    this.clockMin = START_MIN;
    for (const op of this.world.outposts) op.age = 0;
    if (this.world.zooGate) this.world.zooGate.visible = true;
    if (this.world.ventInfo) { this.world.ventInfo.open = false; if (this.world.ventInfo.gate) this.world.ventInfo.gate.visible = true; }
    for (const it of this.world.interactables) {
      if (it.kind === 'key') {
        it.active = true;
        if (it.obj) it.obj.visible = true;
        const op = this.world.outposts[it.outpost];
        if (op) op.keyTaken = false;
      }
      if (it.kind === 'zoogate' || it.kind === 'vent') it.active = true;
    }
    this.el.compTiger.classList.remove('on');
    this.el.compMonkey.classList.remove('on');
    this.el.compBear.classList.remove('on');
    this.el.compTiger.querySelector('span').textContent = 'not found';
    this.el.compMonkey.querySelector('span').textContent = 'not found';
    this.el.compBear.querySelector('span').textContent = 'not found';
  }

  _clearStoryActors() {
    for (const it of this.world.interactables) {
      if (it.kind === 'pen' && it.mesh && it.mesh.parent) it.mesh.parent.remove(it.mesh);
    }
    this._theftPending = false;
    const keep = new Set(['pickup', 'key', 'vent', 'summit', 'zoogate', 'poacherCache']);
    this.world.interactables = this.world.interactables.filter(it => keep.has(it.kind));
    for (const a of this.ai.agents) if (a.group && a.group.parent) a.group.parent.remove(a.group);
    this.ai.agents.length = 0;
    this.ai.wolves.length = 0;
    this.ai.elks.length = 0;
    this.ai.poachers.length = 0;
    this.ai.tiger = this.ai.monkey = this.ai.bear = this.ai.boss = null;
  }

  _resetStory(index, silent) {
    const c = this.chapters[U.clamp(index, 0, this.chapters.length - 1)];
    this.chapter = this.chapters.indexOf(c);
    this._clearStoryActors();
    this.chapterStart = c.start;
    const p = this.player;
    p.pos.set(c.start[0], this.world.heightAt(c.start[0], c.start[1]) + 0.6, c.start[1]);
    p.vel && p.vel.set(0, 0, 0);
    p.riding = false;
    p.dead = false;
    p.rig.group.visible = true;
    p.health = Math.max(p.health, p.maxHealth * 0.8);
    p.camYaw = Math.PI;
    this.respawnPoint = { x: c.start[0], z: c.start[1] };
    this.el.objList.innerHTML = '';
    this.objSig = '';
    this.goalState = {};
    this.pendingAdvance = 0;
    if (c.clock != null) this.clockMin = c.clock;
    this.menuSeason = c.season;
    this.el.chapterLabel.textContent = c.tag;
    this.el.chapterName.textContent = c.name;
    this._setupStory(this.chapter);
    if (!silent) this._showChapter();
    this.player.updateCamera(0, true);
  }

  _currentGoals() {
    const c = this.chapters[this.chapter];
    return c ? c.goals : [];
  }

  /* ====================== HUD ====================== */
  card(kicker, title, sub) {
    this.el.cardKicker.textContent = kicker;
    this.el.cardTitle.textContent = title;
    this.el.cardSub.textContent = sub || '';
    this.el.card.classList.remove('hidden');
    this.el.card.classList.add('show');
    this.cardTimer = 4.6;
  }

  toast(msg) {
    const d = document.createElement('div');
    d.className = 'toast';
    d.textContent = msg;
    this.el.toasts.appendChild(d);
    setTimeout(() => { d.style.opacity = '0'; d.style.transform = 'translateY(-6px)'; }, 2600);
    setTimeout(() => d.remove(), 3200);
    while (this.el.toasts.children.length > 4) this.el.toasts.firstChild.remove();
  }

  hitFlash(n) { this._flash = Math.min(1, (this._flash || 0) + 0.28 + n * 0.03); }

  fadeIn() {
    const f = this.el.fader;
    f.style.transition = 'none';
    f.style.opacity = '1';
    requestAnimationFrame(() => {
      f.style.transition = 'opacity 1.1s ease';
      f.style.opacity = '0';
    });
  }

  faderOut() { this.fadeIn(); }

  shake(a) { this.player.shake = Math.min(1.2, this.player.shake + a); }

  nearestHostile(pos, r) { return this.ai.nearestHostile(pos, r); }

  get tigerFollowing() { return !!(this.ai.tiger && !this.ai.tiger.wounded); }

  _updateHUD(force) {
    if (this.mode === 'menu') return;
    const p = this.player, s = this.stats;
    const now = performance.now();
    if (!force && now - this.hudTimer < 110) return;
    this.hudTimer = now;

    this.el.altRead.textContent = 'ALT ' + Math.round(p.altitude) + ' m';
    const dn = this.daynight, hh = Math.floor((this.clockMin / 60) % 24);
    const period = dn.night > 0.7 ? 'NIGHT' : dn.elev < 0.2 ? (hh < 12 ? 'DAWN' : 'DUSK') : 'DAY';
    this.el.timeRead.textContent = 'LOCAL TIME ' + dn.clockString(this.clockMin) + ' · ' + period;
    this.el.decayRead.textContent = 'OUTPOST DECAY ×' + this.decayFactor.toFixed(1);

    this.el.barWarm.style.width = (p.warmth / p.maxWarmth * 100).toFixed(1) + '%';
    this.el.barHealth.style.width = (p.health / p.maxHealth * 100).toFixed(1) + '%';
    this.el.barStam.style.width = U.clamp(p.stamina, 0, 100).toFixed(1) + '%';
    this.el.barFood.style.width = U.clamp(p.food, 0, 100).toFixed(1) + '%';

    // inventory + loadout
    this.el.invWood.textContent = p.inv.wood;
    this.el.invCloth.textContent = p.inv.cloth;
    this.el.invMeat.textContent = p.inv.meat;
    this.el.invHerb.textContent = p.inv.herb;
    const axeDead = p.weapons.axe.uses <= 0;
    this.el.axeUses.textContent = axeDead ? 'BROKEN' : p.weapons.axe.uses + '/' + p.weapons.axe.max;
    this.el.slot1.classList.toggle('empty', axeDead);
    this.el.akAmmo.textContent = p.reloadT > 0
      ? 'reloading…'
      : p.inv.rounds + ' · ' + p.inv.mags + ' mags';
    this.el.slot3.classList.toggle('empty', p.inv.rounds <= 0 && p.inv.mags <= 0);
    this.el.slot1.classList.toggle('active', p.slot === 1);
    this.el.slot2.classList.toggle('active', p.slot === 2);
    this.el.slot3.classList.toggle('active', p.slot === 3);

    // companions
    if (this.mode === 'story') {
      const t = this.ai.tiger;
      this.el.compTiger.classList.toggle('on', !!(t && !t.wounded));
      const stolen = s.animalTheft && s.animalsFreed < 3;
      this.el.compTiger.querySelector('span').textContent = !t
        ? (stolen ? 'stolen' : 'not found')
        : t.wounded ? 'wounded (' + Math.min(3, s.tigerRescue) + '/3)' : 'with you';
      this.el.compMonkey.classList.toggle('on', !!this.ai.monkey);
      if (!this.ai.monkey) this.el.compMonkey.querySelector('span').textContent = stolen ? 'stolen' : 'not found';
      this.el.compBear.classList.toggle('on', !!this.ai.bear);
      if (!this.ai.bear) this.el.compBear.querySelector('span').textContent = stolen ? 'stolen' : 'not found';
    }

    // objectives
    const goals = this._currentGoals();
    const sig = goals.map(g => g.id + ':' + (this.goalState[g.id] ? 1 : 0)).join('|');
    if (this.mode === 'story' && sig !== this.objSig) {
      this.objSig = sig;
      this.el.objList.innerHTML = goals.map(g =>
        '<li class="' + (this.goalState[g.id] ? 'done' : '') + '">' + g.text + '</li>').join('');
    }

    // boss bar
    const b = this.ai.boss;
    const showBoss = !!(b && b.awake && !b.ko && this.stats.zooOpen);
    // mounted: the tiger's own condition rides along with yours
    const ride = p.riding;
    this.el.rideBox.classList.toggle('hidden', !ride);
    if (ride) {
      const t2 = this.ai.tiger;
      this.el.rideHp.style.width = U.clamp(t2.hp / t2.maxHp * 100, 0, 100).toFixed(1) + '%';
      this.el.rideRead.textContent = (p.mountSpeed || 0).toFixed(1) + ' m/s';
    }

    this.el.bossBar.classList.toggle('hidden', !showBoss);
    if (showBoss) this.el.bossFill.style.width = U.clamp(b.hp / b.maxHp * 100, 0, 100) + '%';

    // interaction prompt
    let txt = '';
    let fire = null, fd = 5.0;
    for (const f of this.world.fires) {
      if (!f.on) continue;
      const d = Math.hypot(f.x - p.pos.x, f.z - p.pos.z);
      if (d < fd) { fd = d; fire = f; }
    }
    if (p.dead) txt = 'You are down... the cold is patient';
    else if (fire) {
      txt = '[E] Warm up';
      if (p.weapons.axe.uses <= 0 && p.inv.wood >= 2 && p.inv.cloth >= 1) txt += ' · craft a new axe';
      else if (p.inv.wood >= 3 && p.inv.cloth >= 2 && p.gear < 3) txt += ' · craft warmth gear';
    }
    else {
      const it = p._findTarget();
      if (it) {
        if (it.kind === 'zoogate' && p.inv.keys < 5) txt = 'Reinforced cage · ' + (5 - p.inv.keys) + ' master key(s) missing';
        else if (it.kind === 'key') txt = '[E] Take master key';
        else txt = '[E] ' + it.prompt;
      }
    }
    if (txt !== this.lastPrompt) {
      this.lastPrompt = txt;
      if (txt) { this.el.promptText.textContent = txt; this.el.prompt.classList.remove('hidden'); }
      else this.el.prompt.classList.add('hidden');
    }
  }

  /* ====================== FRAME ====================== */
  _storyTick(dt) {
    const p = this.player, s = this.stats, w = this.world;

    // outpost discovery
    for (let i = 0; i < w.outposts.length; i++) {
      const op = w.outposts[i];
      if (op.visited) continue;
      if (Math.hypot(op.x - p.pos.x, op.z - p.pos.z) < op.r + 4 && Math.abs(op.y - p.pos.y) < 14) {
        op.visited = true;
        this.toast('Discovered ' + op.name);
        if (this.mode === 'sandbox') continue;
        if (i > 0) this.respawnPoint = { x: op.x, z: op.z + 4 };
      }
    }
    if (Math.hypot(w.springs.x - p.pos.x, w.springs.z - p.pos.z) < 18) s.springs = true;
    if (p.riding) s.mounted = true;
    if (p.altitude > 125 && !this._nearPeakToast) { this._nearPeakToast = true; this.toast('Time pools at the summit — the valley is already older'); }

    // time relativity: higher = slower you, faster decay below
    const k = U.clamp((p.altitude - 30) / 110, 0, 1);
    const relativity = 1 + Math.pow(k, 1.5) * 7.5;
    this.decayFactor = relativity * (this.mode === 'sandbox' ? this.sandboxTime : 1);
    w.timeScale = this.decayFactor;
    this.clockMin += dt * (0.5 + this.decayFactor * 0.55);

    if (this.mode !== 'story' || p.dead) return;

    if (this._theftPending) this._theftTick(dt);

    // goal evaluation
    const goals = this._currentGoals();
    let doneCount = 0;
    for (const g of goals) {
      if (this.goalState[g.id]) { doneCount++; continue; }
      let ok = false;
      try { ok = !!g.done(); } catch (e) { ok = false; }
      if (ok) {
        this.goalState[g.id] = true;
        doneCount++;
        AUDIO.pickup();
        this.toast('Objective: ' + g.text);
        this.objSig = '';
      }
    }
    if (this.pendingAdvance > 0) {
      this.pendingAdvance -= dt;
      if (this.pendingAdvance <= 0) {
        if (this.chapter + 1 < this.chapters.length) {
          this._resetStory(this.chapter + 1, false);
        } else {
          this.card('ASCENT COMPLETE', 'The Frozen Anomaly', 'You climbed into stopped time. Press Tab in the menu for Sandbox.');
        }
      }
      return;
    }
    if (goals.length && doneCount === goals.length) {
      this.pendingAdvance = 3.4;
      const c = this.chapters[this.chapter];
      this.card('EPISODE COMPLETE', c.name, this.chapter + 1 < this.chapters.length ? 'The mountain above is already waiting.' : 'You stood at the anomaly.');
      AUDIO.craft();
    }
  }

  // wind that follows altitude and storms, wolves calling across the valley after dark
  _ambientAudio(dt) {
    this._windT -= dt;
    if (this._windT <= 0) {
      this._windT = 0.35;
      const dn = this.daynight, alt = this.player.altitude;
      AUDIO.setWind(U.clamp(dn.storm * 0.95 + U.clamp(alt / 170, 0, 1) * 0.45, 0, 1), alt);
    }
    if (this.daynight.night > 0.4 && !this.player.dead && !this.paused) {
      this._howlT -= dt;
      if (this._howlT <= 0) {
        this._howlT = U.rand(24, 58);
        AUDIO.howl(U.rand(-0.9, 0.9), U.rand(0.7, 1.7));
      }
    }
  }

  loop(now) {
    requestAnimationFrame(t => this.loop(t));
    let dt = (now - this.last) / 1000;
    this.last = now;
    if (!isFinite(dt) || dt < 0) dt = 0;
    const raw = dt;
    dt = Math.min(dt, 0.05);
    this.time += dt;

    // adaptive quality: software renderers and old laptops shed resolution, then shadows
    this._ft = (this._ft === undefined ? raw : this._ft * 0.9 + raw * 0.1);
    this._qT = (this._qT || 0) + Math.min(raw, 1);
    if (this._qT > 2.5 && this.quality > 0 && this._ft > 0.042) {
      this._qT = 0;
      this.quality--;
      if (this.quality === 1) { this.renderer.setPixelRatio(1); this._resize(); }
      if (this.post) this.post.enabled = false;
      else {
        this.renderer.shadowMap.enabled = false;
        this.scene.traverse(o => { if (o.isMesh) o.castShadow = false; });
        RT.setFur(false);
      }
    }

    if (this.mode === 'menu') {
      const a = this.time * 0.085;
      this.camera.position.set(Math.sin(a) * 190, 96 + Math.sin(this.time * 0.21) * 12, Math.cos(a) * 190);
      this.camera.lookAt(0, 46, 0);
      this.clockMin += dt * 0.6;
      this.daynight.update(dt, this.clockMin, this.camera.position);
      this.world.sun.target.position.set(0, 40, 0);
      this.world.sun.position.copy(this.world.sun.target.position).add(this.world.sunOffset);
      this.world.sun.target.updateMatrixWorld();
      this.world.update(dt, this.time, null);
      this.fx.update(dt, this.camera.position, 40);
      this.atmo.update(this.time, this.camera.position);
      this.renderFrame();
      return;
    }

    if (this.paused) { this.renderFrame(); return; }

    const ts = this.mode === 'sandbox' ? this.sandboxTime : 1;
    // the AK-47 is the only automatic weapon: hold the button to keep firing
    if (this.mouse.down && this.player.slot === 3 && !this.player.riding && this.mode !== 'menu') {
      this.player.shoot();
    }
    this.player.update(dt, this.input);
    this.ai.update(Math.min(dt * Math.max(0.5, ts), 0.06));
    // the tiger's transform is final only after the AI pass, so the rider (and
    // the camera that follows him) is placed last to avoid a jittering mount
    if (this.player.riding) this.player.seatRider(this.player.riding);
    this.player.updateCamera(dt);
    this.world.update(Math.min(dt * ts, 0.06), this.time, this.player);
    this.fx.update(Math.min(dt * ts, 0.06), this.camera.position, this.player.altitude);
    this.atmo.update(this.time, this.camera.position);
    this.daynight.update(dt, this.clockMin, this.camera.position);
    this._ambientAudio(dt);
    this._storyTick(dt);
    this._updateHUD(false);

    if (this.cardTimer > 0) {
      this.cardTimer -= dt;
      if (this.cardTimer <= 0) { this.el.card.classList.add('hidden'); this.el.card.classList.remove('show'); }
    }
    this._flash = (this._flash || 0) * Math.pow(0.015, dt);
    this.hurtEl.style.opacity = (this._flash * 0.85).toFixed(3);

    // low warmth / low health vignette hint
    if (this.player.warmth < this.player.maxWarmth * 0.22 && !this._coldWarned) {
      this._coldWarned = true;
      this.toast('Your warmth is failing — find fire');
    } else if (this.player.warmth > this.player.maxWarmth * 0.5) this._coldWarned = false;

    this.renderFrame();
  }
}

window.addEventListener('load', () => {
  const game = new Game();
  window.game = game;
  const loading = document.getElementById('loading');
  if (loading) { loading.style.opacity = '0'; setTimeout(() => loading.remove(), 700); }
});
