/* DEAD SIGNAL — engine bootstrap, input and game loop */
(function () {
  const DS = (window.DS = window.DS || {});
  const V3 = THREE.Vector3;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  class Game {
    constructor() {
      this.state = 'boot';
      this.paused = true;
      this.score = 0;
      this.kills = 0;
      this.damageMul = 1;
      this.timeScale = 1;
      this.modeName = null;
      this.chapterProgress = 0;
      try { this.chapterProgress = parseInt(localStorage.getItem('deadsignal.chapters') || '0', 10) || 0; } catch (e) {}
      this.best = 0;
      try { this.best = parseInt(localStorage.getItem('deadsignal.best') || '0', 10) || 0; } catch (e) {}

      this.keys = {};
      this.input = {
        moveX: 0, moveZ: 0, sprint: false, jump: false, crouch: false,
        fire: false, firePressed: false, reloadPressed: false, aim: false,
        slotPressed: [false, false, false, false]
      };
      this.deathTimer = 0;
      this.hudT = 0;
      this.inventoryOpen = false;
      this.teammate = null;
      this.items = null;
      this._hint = null;
      this.fpsAcc = 0;
      this.fpsFrames = 0;
      this.heartT = 0;
      this.clock = new THREE.Clock();
      this.isLocked = false;
      this.dragLook = false;
      this.lockFailed = false;

      this.ui = new DS.UI({
        onMenu: k => this.handleMenu(k),
        onResume: () => this.setPaused(false),
        onRestart: () => this.retry(),
        onQuit: () => this.toMenu(),
        onSetting: (k, v) => {
          if (k === 'sens' && this.player) this.player.sens = v;
        },
        onShadow: v => this.setShadows(v),
        onShake: v => { this.screenShake = v; if (this.player) this.player.shakeEnabled = v; },
        onRain: v => { if (this.world && this.world.rain) this.world.rain.visible = v; },
        onInventoryClose: () => this.toggleInventory(false)
      });
      this.ui.bestScore(this.best);
      this.ui.setLoading(0.12, 'Booting field terminal…');
    }

    boot() {
      const stage = document.getElementById('stage');
      try {
        this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      } catch (err) {
        this.ui.setLoading(1, 'WebGL is not available in this browser.');
        return;
      }
      this.touchMode = !!(DS.TouchControls && DS.TouchControls.supported());
      this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.touchMode ? 1.5 : 2));
      this.renderer.setSize(window.innerWidth, window.innerHeight);
      this.renderer.shadowMap.enabled = true;
      this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      if (THREE.sRGBEncoding) this.renderer.outputEncoding = THREE.sRGBEncoding;
      if (THREE.ACESFilmicToneMapping) {
        this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
        this.renderer.toneMappingExposure = 1.1;
      }
      stage.appendChild(this.renderer.domElement);

      this.scene = new THREE.Scene();
      if (THREE.FogExp2) this.scene.fog = new THREE.FogExp2(0x0a0d12, 0.016);
      this.camera = new THREE.PerspectiveCamera(78, window.innerWidth / window.innerHeight, 0.05, 300);
      this.scene.add(this.camera);

      this.ui.setLoading(0.35, 'Building Redwater…');
      this.world = new DS.World(this.scene);
      this.world.build();
      this.ui.setLoading(0.6, 'Loading the horde…');
      this.effects = new DS.Effects(this.scene);
      this.zombies = new DS.ZombieManager(this.scene, this.world, this.effects, this);
      this.player = new DS.Player({ camera: this.camera, world: this.world, game: this });
      this.weapons = new DS.WeaponSystem({
        camera: this.camera, scene: this.scene, world: this.world,
        zombies: this.zombies, effects: this.effects, player: this.player
      });
      this.player.weapons = this.weapons;
      this.items = new DS.ItemManager(this.scene, this.effects, this);
      this.weapons.extraTarget = null;
      this.weapons.onExtraHit = head => this.ui.hitmarker(head);
      this.player.sens = this.ui.settings.sens;
      this.player.shakeEnabled = this.ui.settings.shake;

      this.weapons.onAmmo = (st, i) => {
        this.ui.setAmmo(st.mag, st.reserve, this.weapons.reloading > 0);
        this.ui.setWeaponByName(st.def.name, i);
      };
      this.weapons.onReload = () => {
        const st = this.weapons.current;
        this.ui.setAmmo(st.mag, st.reserve, true);
      };
      this.weapons.onHit = head => this.ui.hitmarker(false);
      this.weapons.onShot = () => {
        if (this.player) this.player.addRecoil(this.weapons.def.recoil, (Math.random() - 0.5) * this.weapons.def.recoil * 0.6);
        if (this.screenShake !== false) this.cameraShake = 1;
      };
      this.zombies.onKill = (z, info) => this.onZombieKilled(z, info);

      this.ui.buildSlots(DS.WEAPONS.map(w => w.name));
      this.weapons.select(0, true);
      this.weapons.hudSync();

      this.modes = new DS.ModeManager(this);
      this.bindInput();
      this.bindSandbox();
      window.addEventListener('resize', () => this.onResize());

      this.ui.setLoading(0.85, 'Arming the dead…');
      this.animate = this.animate.bind(this);
      this.state = 'menu';
      this.clock.start();
      requestAnimationFrame(this.animate);
      setTimeout(() => {
        this.ui.setLoading(1, 'Ready');
        this.ui.hideLoading();
        this.ui.show('screen-menu');
        this.ui.hud(false);
      }, 500);
    }

    onResize() {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    }

    setShadows(on) {
      this.renderer.shadowMap.enabled = !!on;
      this.scene.traverse(o => {
        if (o.isMesh && o.material) {
          if (Array.isArray(o.material)) o.material.forEach(m => { m.needsUpdate = true; });
          else o.material.needsUpdate = true;
        }
      });
    }

    /* ---------------- input ---------------- */

    bindInput() {
      const canvas = this.renderer.domElement;

      const keyMap = {
        KeyW: 'f', ArrowUp: 'f', KeyS: 'b', ArrowDown: 'b',
        KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r'
      };
      window.addEventListener('keydown', e => {
        this.ensureAudio();
        if (e.code === 'Tab') e.preventDefault();
        if (this.state !== 'playing') {
          if (e.code === 'Escape' && this.paused) this.ui.show('screen-menu');
          return;
        }
        if (e.code === 'Escape') {
          this.setPaused(!this.paused);
          return;
        }
        this.keys[e.code] = true;
        if (this.inventoryOpen) {
          if (e.code === 'Escape' || e.code === 'Tab') { this.toggleInventory(false); return; }
          if (/^Digit[1-6]$/.test(e.code)) { this.useItem(parseInt(e.code.slice(5), 10) - 1); return; }
          return;
        }
        if (e.code === 'Tab') {
          this.toggleInventory(true);
          return;
        }
        if (e.code === 'KeyE' && this.items) {
          if (!this.items.takeNearest(this.player.inventory)) this.ui.toast('NOTHING TO PICK UP', 900);
          return;
        }
        if (e.code === 'KeyQ' && this.player) {
          if (!this.player.quickHeal()) this.ui.toast('NO SUPPLIES', 1000);
          return;
        }
        if (e.code === 'KeyR') this.input.reloadPressed = true;
        if (e.code === 'KeyF' && this.player) {
          const on = this.player.toggleFlashlight();
          this.ui.toast(on ? 'FLASHLIGHT ON' : 'FLASHLIGHT OFF', 900);
        }
        if (e.code === 'KeyB' && this.modes && this.modes.mode === 'sandbox') {
          const bar = this.ui.el.sandboxBar;
          if (bar) bar.classList.toggle('hidden');
        }
        if (/^Digit[1-4]$/.test(e.code)) {
          const i = parseInt(e.code.slice(5), 10) - 1;
          if (this.player.weapons) {
            this.player.weapons.select(i);
            this.ui.setWeaponSlot(i);
          }
        }
      });
      window.addEventListener('keyup', e => { this.keys[e.code] = false; });

      if (DS.TouchControls && DS.TouchControls.supported()) {
        this.touch = new DS.TouchControls(this);
        this.touch.mount();
      }

      document.addEventListener('pointerlockerror', () => {
        this.lockFailed = true;
        if (this.ui) this.ui.toast('DRAG TO LOOK', 2600);
      });

      canvas.addEventListener('mousedown', e => {
        this.ensureAudio();
        if (this.touch) return; // touch devices aim with the on-screen stick
        if (this.state !== 'playing') return;
        if (this.paused) { this.setPaused(false); return; }
        if (!this.isLocked) {
          if (!this.lockFailed) this.requestLock();
          // Browsers that refuse pointer lock (embedded previews, some iframes)
          // get drag-to-look instead, so the game stays playable there.
          this.dragLook = true;
          if (e.button === 0) { this.input.fire = true; this.input.firePressed = true; }
          return;
        }
        if (e.button === 0) { this.input.fire = true; this.input.firePressed = true; }
        if (e.button === 2) this.input.aim = true;
      });
      window.addEventListener('mouseup', e => {
        this.dragLook = false;
        if (e.button === 0) this.input.fire = false;
        if (e.button === 2) this.input.aim = false;
      });
      canvas.addEventListener('contextmenu', e => e.preventDefault());

      document.addEventListener('mousemove', e => {
        if (this.paused || this.state !== 'playing') return;
        if (!this.isLocked && !this.dragLook) return;
        this.player.look(e.movementX || 0, e.movementY || 0);
      });

      canvas.addEventListener('wheel', e => {
        if (this.state !== 'playing' || this.paused) return;
        e.preventDefault();
        const n = DS.WEAPONS.length;
        const next = (this.player.weapons.index + (e.deltaY > 0 ? 1 : n - 1)) % n;
        this.player.weapons.select(next);
        this.ui.setWeaponSlot(next);
      }, { passive: false });

      document.addEventListener('pointerlockchange', () => {
        const locked = document.pointerLockElement === this.renderer.domElement;
        this.isLocked = locked;
        if (this.touch) return;
        if (!locked && this.state === 'playing' && !this.paused && !this.inventoryOpen && !(this.modes && this.modes.shopOpen)) {
          this.setPaused(true);
        }
      });
      const gesture = () => this.ensureAudio();
      window.addEventListener('pointerdown', gesture, { once: true });
      window.addEventListener('keydown', gesture, { once: true });
    }

    bindSandbox() {
      document.querySelectorAll('[data-sb]').forEach(btn => {
        btn.addEventListener('click', () => {
          if (this.modes) this.modes.sandboxAction(btn.getAttribute('data-sb'));
        });
      });
    }

    requestLock() {
      if (this.touch) return; // no pointer lock on touch screens
      const canvas = this.renderer.domElement;
      if (!canvas.requestPointerLock) return;
      try {
        const p = canvas.requestPointerLock();
        if (p && p.catch) p.catch(() => {});
      } catch (e) {}
    }

    ensureAudio() {
      if (this._audioReady) return;
      this._audioReady = true;
      try {
        DS.audio.init();
        DS.audio.setVolume(this.ui.settings.volume);
      } catch (e) {}
    }

    refreshMoveInput() {
      const f = (this.keys.KeyW || this.keys.ArrowUp ? 1 : 0) - (this.keys.KeyS || this.keys.ArrowDown ? 1 : 0);
      const r = (this.keys.KeyD || this.keys.ArrowRight ? 1 : 0) - (this.keys.KeyA || this.keys.ArrowLeft ? 1 : 0);
      this.input.moveZ = f;
      this.input.moveX = r;
      this.input.sprint = !!(this.keys.ShiftLeft || this.keys.ShiftRight);
      this.input.jump = !!this.keys.Space;
      this.input.crouch = !!(this.keys.ControlLeft || this.keys.KeyC);
    }

    /* ---------------- session flow ---------------- */

    handleMenu(kind) {
      this.ensureAudio();
      if (kind === 'story') {
        this.ui.chapters(DS.CHAPTERS, this.chapterProgress, i => this.startMode('story', i));
        this.ui.show('screen-storyselect');
      } else if (kind === 'waves') {
        this.startMode('waves');
      } else if (kind === 'sandbox') {
        this.startMode('sandbox');
      }
    }

    resetRun() {
      this.zombies.clear();
      this.world.clearBeacon();
      this.inventoryOpen = false;
      if (this.items) { this.items.clear(); this.items.seedWorld(); }
      if (this.teammate) { this.scene.remove(this.teammate.group); this.teammate = null; }
      if (this.modes) {
        this.modes.clearCaches();
        this.modes.clearT = 0;
      }
      this.score = 0;
      this.kills = 0;
      this.damageMul = 1;
      this.timeScale = 1;
      this.deathTimer = 0;
      this.heartT = 0;
      const p = this.player;
      p.maxHealth = 100;
      p.maxStamina = 100;
      p.speedMul = 1;
      p.godMode = false;
      p.respawn();
      p.yaw = 0;
      p.pitch = 0;
      p.roll = 0;
      p.bob = 0;
      p.shakeAmount = 0;
      p.health = p.maxHealth;
      p.stamina = p.maxStamina;
      p.syncCamera(0);
      this.weapons.refill();
      this.weapons.select(0, true);
      this.weapons.damageMul = 1;
      this.ui.sandbox(false);
      this.ui.marker(null, false);
      this.ui.interact(null);
      this.ui.pauseHint(false);
      this.ui.setStats({ wave: 1, kills: 0, score: 0 });
      this.ui.setHealth(p.health, p.maxHealth);
      this.ui.setStamina(p.stamina, p.maxStamina);
      this.ui.setObjective('OBJECTIVE', 'Awaiting orders.', '');
      this.ui.setAmmo(this.weapons.current.mag, this.weapons.current.reserve, false);
      this.ui.setWeaponByName(this.weapons.def.name, 0);

      p.inventory.clear();
      p.inventory.add('bandage', 2);
      p.inventory.add('ammo', 1);
      this.ui.setVitals(p);

      const tm = new DS.Teammate(this, new V3(p.pos.x + 1.3, 0, p.pos.z + 1.4));
      this.scene.add(tm.group);
      tm.group.visible = true;
      this.teammate = tm;
      this.weapons.extraTarget = tm;
      this.ui.setTeammate(tm);
    }

    startMode(mode, chapter) {
      this.ensureAudio();
      this.resetRun();
      this.modeName = mode;
      this.chapterIndex = chapter || 0;
      this.state = 'playing';
      this.paused = false;
      this.ui.hideOverlay();
      this.ui.hud(true);
      if (mode === 'story') this.modes.startStory(this.chapterIndex);
      else if (mode === 'waves') this.modes.startWaves();
      else this.modes.startSandbox();
      this.requestLock();
    }

    retry() {
      if (this.modeName === 'story') this.startMode('story', this.chapterIndex || 0);
      else if (this.modeName === 'waves') this.startMode('waves');
      else this.startMode('sandbox');
    }

    toMenu() {
      this.state = 'menu';
      this.paused = true;
      if (this.isLocked) document.exitPointerLock();
      this.zombies.clear();
      this.world.clearBeacon();
      if (this.modes) this.modes.clearCaches();
      this.player.respawn();
      this.player.health = this.player.maxHealth;
      this.inventoryOpen = false;
      if (this.items) this.items.clear();
      if (this.teammate) { this.scene.remove(this.teammate.group); this.teammate = null; }
      this.weapons.extraTarget = null;
      this.ui.setTeammate(null);
      this.ui.hud(false);
      this.ui.sandbox(false);
      this.ui.marker(null, false);
      this.ui.interact(null);
      this.ui.pauseHint(false);
      this.ui.bestScore(this.best);
      this.ui.show('screen-menu');
    }

    setPaused(v) {
      if (this.state !== 'playing') return;
      if (v && (this.inventoryOpen || (this.modes && this.modes.shopOpen))) return;
      this.paused = !!v;
      if (v) {
        this.input.fire = false;
        this.input.firePressed = false;
        this.ui.show('screen-pause');
        this.ui.pauseHint(true);
        if (this.isLocked) document.exitPointerLock();
      } else {
        this.ui.hideOverlay();
        this.ui.hud(true);
        this.ui.pauseHint(false);
        this.requestLock();
      }
    }

    bindScreens() {
      const intNext = document.getElementById('intNext');
      if (intNext) intNext.addEventListener('click', () => this.afterIntermission());
      const goRetry = document.getElementById('goRetry');
      if (goRetry) goRetry.addEventListener('click', () => this.retry());
      const goMenu = document.getElementById('goMenu');
      if (goMenu) goMenu.addEventListener('click', () => this.toMenu());
      const vicWaves = document.getElementById('vicWaves');
      if (vicWaves) vicWaves.addEventListener('click', () => this.startMode('waves'));
    }

    afterIntermission() {
      if (this.chapterIndex + 1 < DS.CHAPTERS.length) this.startMode('story', this.chapterIndex + 1);
      else this.showVictory();
    }

    showIntermission(idx) {
      const ch = DS.CHAPTERS[idx];
      if (!ch) return;
      const last = idx >= DS.CHAPTERS.length - 1;
      this.ui.el.intTag.textContent = 'SEASON ' + (idx + 1) + ' COMPLETE';
      this.ui.el.intTitle.textContent = last ? 'SIGNAL RESTORED' : 'SAFE FOR NOW';
      this.ui.el.intText.textContent = ch.outro;
      this.ui.statStrip('intStats', [
        { label: 'KILLS', value: this.kills },
        { label: 'SCORE', value: Math.round(this.score).toLocaleString('en-US') },
        { label: 'NEXT', value: last ? 'EVAC' : 'SEASON ' + (idx + 2) }
      ]);
      this.ui.show('screen-intermission');
    }

    showVictory() {
      this.state = 'victory';
      this.paused = true;
      if (this.isLocked) document.exitPointerLock();
      this.ui.el.vicText.textContent = 'The rotors drown out the county. Redwater shrinks below you. Mara is in the seat beside you, and the radio is finally quiet.';
      this.ui.statStrip('vicStats', [
        { label: 'KILLS', value: this.kills },
        { label: 'SCORE', value: Math.round(this.score).toLocaleString('en-US') },
        { label: 'SEASONS', value: DS.CHAPTERS.length + ' / ' + DS.CHAPTERS.length }
      ]);
      this.ui.show('screen-victory');
    }

    showGameOver() {
      this.state = 'gameover';
      this.paused = true;
      this.ui.hud(false);
      this.ui.marker(null, false);
      this.ui.interact(null);
      const sub = document.getElementById('goSub');
      if (sub) sub.textContent = this.modeName === 'story'
        ? 'The signal fades. Redwater keeps its dead.'
        : this.modeName === 'waves'
          ? 'Wave ' + (this.modes ? this.modes.wave : 1) + ' took you. The horde does not stop.'
          : 'Even sandbox rules can be broken.';
      this.ui.statStrip('goStats', [
        { label: 'KILLS', value: this.kills },
        { label: 'SCORE', value: Math.round(this.score).toLocaleString('en-US') },
        { label: this.modeName === 'waves' ? 'WAVE' : 'MODE', value: this.modeName === 'waves' ? (this.modes ? this.modes.wave : 1) : (this.modeName || '—').toUpperCase() }
      ]);
      if (this.score > this.best) {
        this.best = Math.round(this.score);
        try { localStorage.setItem('deadsignal.best', String(this.best)); } catch (e) {}
        this.ui.bestScore(this.best);
      }
      if (this.isLocked) document.exitPointerLock();
      this.ui.show('screen-gameover');
    }

    /* ---------------- combat callbacks ---------------- */

    onZombieKilled(z, info) {
      const head = !!(info && info.headshot);
      const type = info && info.type ? info.type : (z && z.type);
      const def = DS.ZOMBIE_TYPES[type] || { score: 100 };
      const pts = def.score * (head ? 2 : 1);
      this.kills++;
      this.score += pts;
      this.ui.hitmarker(head);
      this.ui.setStats({ kills: this.kills, score: Math.round(this.score) });
      if (this.modes) this.modes.onKill(z, info || {});
      if (DS.audio && z && z.group) {
        DS.audio.zombieDie(z.group.position.distanceTo(this.player.pos));
      }
    }

    onPlayerHurt() {
      this.ui.damageFlash();
    }

    onPlayerHeal() {
      this.ui.healFlash();
    }

    onPlayerTurned() {
      if (this.state !== 'playing') return;
      this.state = 'turned';
      this.paused = true;
      this.input.fire = false;
      this.input.firePressed = false;
      this.input.aim = false;
      this.ui.hud(false);
      this.ui.marker(null, false);
      this.ui.interact(null);
      this._hint = null;
      if (this.isLocked) document.exitPointerLock();
      this.ui.statStrip('turnStats', [
        { label: 'KILLS', value: this.kills },
        { label: 'SCORE', value: Math.round(this.score).toLocaleString('en-US') },
        { label: 'LASTED', value: (this.modes && this.modes.wave ? 'WAVE ' + this.modes.wave : (this.modeName || '').toUpperCase()) }
      ]);
      this.ui.show('screen-turned');
    }

    toggleInventory(force) {
      if (this.state !== 'playing') return;
      const open = force === undefined ? !this.inventoryOpen : !!force;
      if (open === this.inventoryOpen) return;
      this.inventoryOpen = open;
      if (open) {
        this.input.fire = false;
        this.input.firePressed = false;
        this.input.aim = false;
        if (this.isLocked) document.exitPointerLock();
        this.ui.showInventory(this.player.inventory, i => this.useItem(i));
      } else {
        this.ui.hideOverlay();
        this.ui.hud(true);
        if (!this.paused) this.requestLock();
      }
    }

    useItem(i) {
      const p = this.player;
      if (!p || !p.inventory) return;
      if (p.useItem(i)) {
        this.ui.showInventory(p.inventory, j => this.useItem(j));
        this.ui.setVitals(p);
      }
    }

    /* ---------------- frame ---------------- */

    update(dt) {
      const p = this.player;
      this.refreshMoveInput();
      if (this.touch) this.touch.update();
      this.weapons.damageMul = this.damageMul;

      if (this.state === 'menu') {
        this.menuT = (this.menuT || 0) + dt;
        const a = this.menuT * 0.055;
        this.camera.position.set(Math.sin(a) * 24, 7.2 + Math.sin(a * 0.7) * 1.2, 30 + Math.cos(a) * 24);
        this.camera.lookAt(0, 2.4, 26);
        this.world.update(dt, this.camera, { rain: this.ui.settings.rain });
        this.effects.update(dt);
        return;
      }

      if (this.state === 'playing' && !this.paused) {
        const sdt = dt * this.timeScale;
        p.update(sdt, this.input);
        this.weapons.update(sdt, this.input, p);
        if (this.teammate) this.teammate.update(sdt, p);
        const extras = this.teammate && this.teammate.alive && !this.teammate.turned ? [this.teammate] : [];
        this.zombies.update(sdt, p, extras);
        if (this.items) this.items.update(sdt, p);
        if (this.modes) this.modes.update(sdt);
        this.world.update(sdt, this.camera, { rain: this.ui.settings.rain });
        this.effects.update(sdt);

        this.hudT += dt;
        if (this.hudT > 0.08) {
          this.hudT = 0;
          this.ui.setHealth(p.health, p.maxHealth);
          this.ui.setStamina(p.stamina, p.maxStamina);
          this.ui.setVitals(p);
          this.ui.setTeammate(this.teammate);
          this.ui.setStats({ kills: this.kills, score: Math.round(this.score) });
          const st = this.weapons.current;
          this.ui.setAmmo(st.mag, st.reserve, this.weapons.reloading > 0);

          let hint = null;
          if (this.items && this.items.near) {
            const n = this.items.near;
            hint = 'PICK UP ' + n.def.name + (n.count > 1 ? ' ×' + n.count : '');
          }
          if (hint !== this._hint) {
            this._hint = hint;
            this.ui.interact(hint);
          }
        }

        if (p.alive && p.health < 35) {
          this.heartT -= dt;
          if (this.heartT <= 0) {
            this.heartT = 1.05;
            if (DS.audio) DS.audio.heartbeat();
          }
        }

        if (!p.alive) {
          this.deathTimer += dt;
          if (this.deathTimer > 2.4) {
            if (this.modeName === 'sandbox') {
              this.deathTimer = 0;
              p.respawn();
              this.ui.toast('RESPAWNED', 1200);
            } else {
              this.showGameOver();
            }
          }
        }
      } else {
        this.world.update(dt, this.camera, { rain: this.ui.settings.rain });
        this.effects.update(dt);
        if (this.player.alive) this.player.syncCamera(dt);
      }

      this.fpsAcc += dt;
      this.fpsFrames++;
      if (this.fpsAcc >= 0.5) {
        this.ui.setFps(Math.round(this.fpsFrames / this.fpsAcc));
        this.fpsAcc = 0;
        this.fpsFrames = 0;
      }
    }

    animate() {
      requestAnimationFrame(this.animate);
      let dt = this.clock.getDelta();
      if (dt > 0.1) dt = 0.1;
      try {
        this.update(dt);
      } catch (err) {
        console.error('Frame error:', err);
      }
      this.renderer.render(this.scene, this.camera);
    }
  }

  DS.Game = Game;

  window.addEventListener('DOMContentLoaded', () => {
    const game = new Game();
    window.game = game;
    game.onPlayerHurt = () => game.ui.damageFlash();
    game.onPlayerHeal = () => game.ui.healFlash();
    game.boot();
    game.bindScreens();
  });
})();
