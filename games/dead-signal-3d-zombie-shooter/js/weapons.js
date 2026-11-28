/* DEAD SIGNAL — weapons, hitscan, viewmodels */
(function () {
  const DS = (window.DS = window.DS || {});
  const V3 = THREE.Vector3;
  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  const WEAPONS = [
    {
      id: 'pistol', name: 'M1911', slot: 1, auto: false,
      mag: 12, reserveMax: 96, damage: 36, rate: 0.24, reload: 1.45,
      spread: 0.006, moveSpread: 0.03, pellets: 1, range: 95,
      recoil: 0.022, kick: 0.55, sound: 'pistol', headMul: 1
    },
    {
      id: 'smg', name: 'MP-9', slot: 2, auto: true,
      mag: 32, reserveMax: 256, damage: 20, rate: 0.078, reload: 1.9,
      spread: 0.016, moveSpread: 0.045, pellets: 1, range: 80,
      recoil: 0.011, kick: 0.32, sound: 'smg', headMul: 1
    },
    {
      id: 'shotgun', name: 'SAWED-OFF', slot: 3, auto: false,
      mag: 6, reserveMax: 48, damage: 15, rate: 0.78, reload: 2.4,
      spread: 0.062, moveSpread: 0.05, pellets: 9, range: 34,
      recoil: 0.055, kick: 1.35, sound: 'shotgun', headMul: 1
    },
    {
      id: 'rifle', name: 'AR-15', slot: 4, auto: true,
      mag: 30, reserveMax: 210, damage: 31, rate: 0.108, reload: 2.1,
      spread: 0.009, moveSpread: 0.035, pellets: 1, range: 120,
      recoil: 0.016, kick: 0.5, sound: 'rifle', headMul: 1
    }
  ];

  let _flashTex = null;
  function flashTexture() {
    if (_flashTex) return _flashTex;
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const ctx = c.getContext('2d');
    const grd = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
    grd.addColorStop(0, 'rgba(255,255,235,1)');
    grd.addColorStop(0.25, 'rgba(255,205,120,0.9)');
    grd.addColorStop(0.62, 'rgba(255,140,40,0.32)');
    grd.addColorStop(1, 'rgba(255,90,10,0)');
    ctx.fillStyle = grd;
    ctx.fillRect(0, 0, 64, 64);
    _flashTex = new THREE.CanvasTexture(c);
    return _flashTex;
  }

  const MAT = {
    steel: new THREE.MeshStandardMaterial({ color: 0x33373c, roughness: 0.32, metalness: 0.9 }),
    gun: new THREE.MeshStandardMaterial({ color: 0x1c1f23, roughness: 0.46, metalness: 0.82 }),
    poly: new THREE.MeshStandardMaterial({ color: 0x15171a, roughness: 0.88, metalness: 0.08 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x0d0f12, roughness: 0.6, metalness: 0.5 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x6b4526, roughness: 0.62, metalness: 0.05 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xb08833, roughness: 0.35, metalness: 0.95 }),
    glove: new THREE.MeshStandardMaterial({ color: 0x232528, roughness: 0.92 }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x2f3a32, roughness: 0.96 }),
    skin: new THREE.MeshStandardMaterial({ color: 0x9c7a62, roughness: 0.85 }),
    accent: new THREE.MeshStandardMaterial({ color: 0xff7a18, roughness: 0.4, metalness: 0.5, emissive: 0x552200, emissiveIntensity: 0.6 }),
    dot: new THREE.MeshBasicMaterial({ color: 0xff4422 })
  };

  function box(w, h, d, mat, x, y, z, rx, ry, rz) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (rx) m.rotation.x = rx;
    if (ry) m.rotation.y = ry;
    if (rz) m.rotation.z = rz;
    return m;
  }

  function cyl(rTop, rBot, h, seg, mat, x, y, z, rx, rz) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rTop, rBot, h, seg), mat);
    m.position.set(x || 0, y || 0, z || 0);
    if (rx) m.rotation.x = rx;
    if (rz) m.rotation.z = rz;
    return m;
  }

  /* right hand wrapped around a grip at (x,y,z) */
  function rightHand(x, y, z, tilt) {
    const g = new THREE.Group();
    const palm = box(0.058, 0.085, 0.072, MAT.glove, 0, 0, 0);
    palm.rotation.x = tilt || 0;
    g.add(palm);
    for (let i = 0; i < 3; i++) {
      const f = box(0.026, 0.022, 0.055, MAT.glove, -0.020 + i * 0.022, -0.030, -0.038, 0.3);
      g.add(f);
    }
    const thumb = box(0.024, 0.062, 0.024, MAT.glove, 0.028, 0.012, -0.020, 0, 0, -0.35);
    g.add(thumb);
    const forearm = box(0.082, 0.082, 0.30, MAT.sleeve, 0.012, -0.075, 0.16, 0.32);
    g.add(forearm);
    g.position.set(x, y, z);
    return g;
  }

  /* support hand under the fore-end */
  function leftHand(x, y, z) {
    const g = new THREE.Group();
    g.add(box(0.075, 0.062, 0.10, MAT.glove, 0, 0, 0));
    for (let i = 0; i < 3; i++) {
      g.add(box(0.022, 0.02, 0.062, MAT.glove, -0.026 + i * 0.023, 0.030, 0.008, -0.4));
    }
    g.add(box(0.075, 0.075, 0.26, MAT.sleeve, -0.02, -0.02, 0.19, 0.5));
    g.position.set(x, y, z);
    return g;
  }

  function buildPistol() {
    const g = new THREE.Group();
    g.add(box(0.048, 0.052, 0.19, MAT.steel, 0, -0.002, -0.02));      // frame
    g.add(box(0.052, 0.05, 0.255, MAT.gun, 0, 0.038, -0.045));        // slide
    g.add(box(0.044, 0.012, 0.04, MAT.dark, 0, 0.038, 0.055));        // rear serrations
    g.add(box(0.056, 0.010, 0.012, MAT.dark, 0, 0.038, 0.072));
    g.add(cyl(0.016, 0.016, 0.022, 10, MAT.dark, 0, 0.038, -0.175, Math.PI / 2)); // bore
    g.add(box(0.008, 0.014, 0.012, MAT.steel, 0, 0.066, -0.145));     // front sight
    g.add(box(0.008, 0.012, 0.010, MAT.steel, -0.018, 0.066, 0.060)); // rear sights
    g.add(box(0.008, 0.012, 0.010, MAT.steel, 0.018, 0.066, 0.060));
    g.add(box(0.012, 0.018, 0.03, MAT.steel, 0.030, 0.046, -0.005));  // ejection port lip
    // grip + trigger
    const grip = box(0.05, 0.155, 0.078, MAT.poly, 0, -0.098, 0.062, 0.28);
    g.add(grip);
    for (let i = 0; i < 4; i++) g.add(box(0.052, 0.008, 0.062, MAT.dark, 0, -0.055 - i * 0.028, 0.072 + i * 0.008, 0.28));
    g.add(box(0.045, 0.016, 0.05, MAT.steel, 0, -0.176, 0.082, 0.28)); // mag base
    g.add(box(0.010, 0.035, 0.012, MAT.steel, 0, -0.030, 0.028));       // trigger
    g.add(box(0.040, 0.010, 0.055, MAT.steel, 0, -0.050, 0.012));       // guard front
    g.add(box(0.030, 0.022, 0.012, MAT.steel, 0, 0.008, 0.092));        // hammer
    // hands
    g.add(rightHand(0.004, -0.118, 0.070, 0.26));
    const lh = leftHand(-0.048, -0.072, 0.012);
    lh.rotation.y = 0.6;
    g.add(lh);
    return { group: g, muzzle: new V3(0, 0.038, -0.33) };
  }

  function buildSmg() {
    const g = new THREE.Group();
    g.add(box(0.062, 0.078, 0.30, MAT.gun, 0, 0, -0.04));               // receiver
    g.add(box(0.058, 0.070, 0.10, MAT.poly, 0, -0.006, 0.10));          // grip housing
    g.add(cyl(0.026, 0.026, 0.19, 10, MAT.steel, 0, 0.004, -0.27, Math.PI / 2)); // shroud
    for (let i = 0; i < 4; i++) {
      const v = cyl(0.009, 0.009, 0.03, 6, MAT.dark, 0.026, 0.004, -0.21 - i * 0.038, 0, Math.PI / 2);
      if (i % 2) v.position.x = -0.026;
      g.add(v);
    }
    g.add(cyl(0.011, 0.011, 0.10, 8, MAT.dark, 0, 0.004, -0.38, Math.PI / 2));   // barrel
    g.add(box(0.02, 0.016, 0.16, MAT.steel, 0, 0.047, -0.10));          // top rail
    g.add(box(0.034, 0.030, 0.06, MAT.poly, 0, 0.070, -0.02));
    const dot = box(0.012, 0.012, 0.004, MAT.dot, 0, 0.078, -0.049);
    g.add(dot);
    g.add(box(0.036, 0.19, 0.058, MAT.poly, 0, -0.115, 0.015, 0.10));   // magazine
    g.add(box(0.042, 0.014, 0.066, MAT.dark, 0, -0.208, 0.026, 0.10));
    const grip = box(0.044, 0.115, 0.056, MAT.poly, 0, -0.090, 0.135, 0.22);
    g.add(grip);
    g.add(box(0.008, 0.03, 0.012, MAT.steel, 0, -0.070, 0.105));        // trigger
    g.add(box(0.030, 0.010, 0.05, MAT.steel, 0, -0.090, 0.095));        // guard
    g.add(box(0.028, 0.032, 0.17, MAT.steel, 0, 0.012, 0.215));         // stock tube
    g.add(box(0.04, 0.10, 0.03, MAT.poly, 0, -0.005, 0.30));            // butt plate
    g.add(box(0.016, 0.030, 0.05, MAT.steel, 0.034, 0.020, -0.02));     // charging handle
    g.add(box(0.048, 0.075, 0.055, MAT.poly, 0, -0.075, -0.245, 0.12)); // foregrip
    g.add(rightHand(0.003, -0.105, 0.150, 0.22));
    const lh = leftHand(-0.002, -0.085, -0.245);
    lh.rotation.x = -0.15;
    g.add(lh);
    return { group: g, muzzle: new V3(0, 0.004, -0.44) };
  }

  function buildShotgun() {
    const g = new THREE.Group();
    g.add(box(0.082, 0.072, 0.15, MAT.steel, 0, 0.006, -0.03));         // receiver
    g.add(cyl(0.019, 0.019, 0.30, 12, MAT.steel, -0.021, 0.020, -0.26, Math.PI / 2));
    g.add(cyl(0.019, 0.019, 0.30, 12, MAT.steel, 0.021, 0.020, -0.26, Math.PI / 2));
    g.add(cyl(0.022, 0.022, 0.014, 12, MAT.dark, -0.021, 0.020, -0.407, Math.PI / 2));
    g.add(cyl(0.022, 0.022, 0.014, 12, MAT.dark, 0.021, 0.020, -0.407, Math.PI / 2));
    g.add(box(0.086, 0.014, 0.03, MAT.dark, 0, 0.006, -0.105));         // break hinge
    g.add(box(0.010, 0.035, 0.012, MAT.steel, 0, -0.030, 0.020));       // trigger
    g.add(box(0.046, 0.010, 0.06, MAT.steel, 0, -0.050, 0.012));        // guard
    const grip = box(0.05, 0.15, 0.075, MAT.wood, 0, -0.095, 0.10, 0.34);
    g.add(grip);
    g.add(box(0.056, 0.02, 0.085, MAT.wood, 0, -0.168, 0.128, 0.34));   // butt cap
    g.add(box(0.078, 0.048, 0.11, MAT.wood, 0, -0.022, -0.20));         // fore-end
    for (let i = 0; i < 3; i++) {
      g.add(cyl(0.010, 0.010, 0.055, 8, MAT.brass, 0.048, -0.020 + i * 0.002, 0.01 + i * 0.02, Math.PI / 2, 0.2));
    }
    g.add(rightHand(0.004, -0.112, 0.112, 0.32));
    const lh = leftHand(0.004, -0.052, -0.205);
    lh.rotation.x = -0.2;
    g.add(lh);
    return { group: g, muzzle: new V3(0, 0.020, -0.43) };
  }

  function buildRifle() {
    const g = new THREE.Group();
    g.add(box(0.052, 0.062, 0.30, MAT.steel, 0, 0.020, -0.05));         // upper
    g.add(box(0.046, 0.050, 0.17, MAT.gun, 0, -0.020, 0.02));           // lower
    g.add(box(0.056, 0.060, 0.24, MAT.poly, 0, 0.016, -0.27));          // handguard
    for (let i = 0; i < 5; i++) {
      g.add(box(0.058, 0.008, 0.014, MAT.dark, 0, 0.046, -0.19 - i * 0.038));
    }
    g.add(box(0.02, 0.016, 0.22, MAT.steel, 0, 0.050, -0.05));          // top rail
    g.add(cyl(0.011, 0.011, 0.20, 8, MAT.dark, 0, 0.018, -0.48, Math.PI / 2));  // barrel
    g.add(cyl(0.017, 0.017, 0.045, 8, MAT.steel, 0, 0.018, -0.585, Math.PI / 2)); // brake
    g.add(box(0.028, 0.036, 0.05, MAT.steel, 0, 0.020, -0.375));        // gas block
    g.add(box(0.034, 0.030, 0.09, MAT.poly, 0, 0.082, -0.03));          // optic body
    g.add(box(0.038, 0.034, 0.012, MAT.dark, 0, 0.082, -0.076));        // lens
    g.add(box(0.010, 0.010, 0.004, MAT.dot, 0, 0.082, -0.083));
    g.add(box(0.008, 0.026, 0.010, MAT.steel, 0, 0.070, -0.35));        // front post
    g.add(box(0.036, 0.165, 0.062, MAT.poly, 0, -0.105, -0.015, 0.10)); // magazine
    g.add(box(0.042, 0.012, 0.07, MAT.dark, 0, -0.19, -0.005, 0.10));
    const grip = box(0.044, 0.115, 0.058, MAT.poly, 0, -0.088, 0.10, 0.28);
    g.add(grip);
    g.add(box(0.008, 0.03, 0.012, MAT.steel, 0, -0.062, 0.072));
    g.add(box(0.030, 0.010, 0.05, MAT.steel, 0, -0.082, 0.062));
    g.add(cyl(0.024, 0.024, 0.13, 8, MAT.steel, 0, 0.016, 0.235, Math.PI / 2)); // buffer tube
    g.add(box(0.052, 0.095, 0.16, MAT.poly, 0, -0.005, 0.335));         // stock
    g.add(box(0.058, 0.012, 0.16, MAT.dark, 0, 0.038, 0.335));          // cheek rest
    g.add(box(0.012, 0.026, 0.055, MAT.steel, 0.030, 0.038, 0.02));     // charging handle
    g.add(box(0.006, 0.030, 0.030, MAT.dark, -0.030, 0.012, -0.08));    // mag release
    g.add(rightHand(0.003, -0.100, 0.115, 0.28));
    const lh = leftHand(0.002, -0.062, -0.255);
    lh.rotation.x = -0.18;
    g.add(lh);
    return { group: g, muzzle: new V3(0, 0.018, -0.61) };
  }

  const BUILDERS = { pistol: buildPistol, smg: buildSmg, shotgun: buildShotgun, rifle: buildRifle };

  class WeaponSystem {
    constructor(opts) {
      this.camera = opts.camera;
      this.scene = opts.scene;
      this.world = opts.world;
      this.zombies = opts.zombies;
      this.effects = opts.effects;
      this.player = opts.player;
      this.hud = opts.hud || {};
      this.state = WEAPONS.map(def => ({ def, mag: def.mag, reserve: def.mag * 2, model: null, muzzle: null }));
      this.index = 0;
      this.cooldown = 0;
      this.reloading = 0;
      this.reloadTotal = 0;
      this.bloom = 0;
      this.recoilYaw = 0;
      this.switchT = 0;
      this.pendingSwitch = -1;
      this.shotsFired = 0;
      this.muzzleT = 0;
      this.aimT = 0;
      this.bobT = 0;
      this.lastShotT = 0;
      this.onShot = null;
      this.root = new THREE.Group();
      this.root.position.set(0.19, -0.18, -0.34);
      this.camera.add(this.root);
      for (let i = 0; i < this.state.length; i++) {
        const built = BUILDERS[this.state[i].def.id]();
        built.group.visible = false;
        built.group.traverse(o => { if (o.isMesh) { o.castShadow = false; o.frustumCulled = false; } });
        const flash = new THREE.Sprite(new THREE.SpriteMaterial({
          map: flashTexture(), color: 0xffd27a, transparent: true,
          opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, depthTest: false
        }));
        flash.scale.set(0.45, 0.45, 1);
        flash.position.copy(built.muzzle);
        built.group.add(flash);
        this.root.add(built.group);
        this.state[i].model = built.group;
        this.state[i].flash = flash;
        this.state[i].muzzleLocal = built.muzzle;
      }
      this.select(0, true);
    }

    get current() { return this.state[this.index]; }
    get def() { return this.current.def; }

    select(i, instant) {
      if (i < 0 || i >= this.state.length) return;
      if (i === this.index && !instant) return;
      if (instant) {
        this.index = i;
        this.state.forEach((s, k) => { s.model.visible = k === i; });
        this.switchT = 0;
        this.pendingSwitch = -1;
        this.reloading = 0;
        return;
      }
      if (i === this.pendingSwitch) return;
      this.pendingSwitch = i;
      this.switchT = 0.34;
      this.reloading = 0;
    }

    startReload() {
      const st = this.current, def = this.def;
      if (this.reloading > 0 || st.mag >= def.mag || st.reserve <= 0) return;
      this.reloading = def.reload;
      this.reloadTotal = def.reload;
      if (DS.audio) DS.audio.reload(def.reload);
      this.onReload && this.onReload(def.reload);
    }

    addAmmo(amount) {
      for (const st of this.state) {
        st.reserve = Math.min(st.def.reserveMax, st.reserve + Math.round(amount * st.def.mag * 0.9));
      }
      this.hudSync();
    }

    refill() {
      for (const st of this.state) {
        st.mag = st.def.mag;
        st.reserve = st.def.reserveMax;
      }
      this.hudSync();
    }

    hudSync() {
      if (this.onAmmo) this.onAmmo(this.current, this.index);
    }

    _muzzleWorld(out) {
      const st = this.current;
      out.copy(st.muzzleLocal).add(this.root.position);
      this.camera.localToWorld(out);
      return out;
    }

    fire() {
      const st = this.current, def = this.def;
      if (st.mag <= 0) {
        if (DS.audio) DS.audio.dryFire();
        this.startReload();
        return false;
      }
      st.mag--;
      this.cooldown = def.rate;
      this.kick = (this.kick || 0) + def.kick * 0.05;
      this.bloom = Math.min(0.06, this.bloom + def.spread * 1.5);

      const moving = this.player && this.player.isMoving ? this.player.isMoving() : false;
      const baseSpread = def.spread + this.bloom + (moving ? def.moveSpread : 0);
      const origin = new V3();
      this.camera.getWorldPosition(origin);
      const camDir = new V3();
      this.camera.getWorldDirection(camDir);
      const right = new V3(1, 0, 0).applyQuaternion(this.camera.quaternion);
      const up = new V3(0, 1, 0).applyQuaternion(this.camera.quaternion);
      const muzzle = this._muzzleWorld(new V3());

      const zOut = { zombie: null, part: null, point: null, dist: 0 };
      let anyHit = false, headHit = false;

      for (let p = 0; p < def.pellets; p++) {
        const dir = camDir.clone();
        if (baseSpread > 0) {
          const a = Math.random() * Math.PI * 2;
          const r = Math.sqrt(Math.random()) * baseSpread;
          dir.addScaledVector(right, Math.cos(a) * r);
          dir.addScaledVector(up, Math.sin(a) * r);
        }
        dir.normalize();

        const zHit = this.zombies.raycast(origin, dir, def.range, zOut);
        const tHit = this.extraTarget ? this.extraTarget.raycast(origin, dir, def.range) : null;
        const best = zHit && (!tHit || zHit.dist <= tHit.dist) ? zHit : tHit;
        const wHit = this.world.raycast(origin, dir, def.range);
        let end, target = null;
        if (best && (!wHit || best.dist < wHit.dist)) {
          end = best.point;
          target = best;
        } else if (wHit) {
          end = wHit.point;
        } else {
          end = origin.clone().addScaledVector(dir, def.range);
        }

        if (target) {
          anyHit = true;
          const falloff = clamp(1 - (target.dist / def.range) * 0.5, 0.4, 1);
          const dmg = def.damage * falloff * (this.damageMul || 1);
          if (this.extraTarget && target.zombie === this.extraTarget) {
            target.zombie.takeDamage(dmg, target.part);
            if (this.onExtraHit) this.onExtraHit(target.part === 'head');
          } else {
            target.zombie.takeDamage(dmg, target.part, end, dir);
          }
          this.effects.bloodBurst(end, dir, 1.1);
          if (target.part === 'head') { headHit = true; }
          if (this.effects.tracer) this.effects.tracer(muzzle, end);
        } else if (wHit) {
          this.effects.bulletHole(wHit.point, wHit.normal);
          this.effects.sparks(wHit.point, wHit.normal);
          if (this.effects.tracer && p === 0) this.effects.tracer(muzzle, end);
        } else if (p === 0) {
          this.effects.tracer(muzzle, end);
        }
      }

      this.shotsFired++;
      if (DS.audio) DS.audio.shoot(def.sound);
      this.effects.flash(muzzle);
      this.effects.casing(muzzle);
      if (anyHit && this.onHit) this.onHit(headHit);
      if (this.onShot) this.onShot(def);
      this.hudSync();
      return true;
    }

    update(dt, input, player) {
      const def = this.def;
      if (this.cooldown > 0) this.cooldown -= dt;
      this.bloom = Math.max(0, this.bloom - dt * 0.05);
      this.lastShotT += dt;

      if (input) {
        if (input.reloadPressed) this.startReload();
        for (let i = 0; i < 4; i++) {
          if (input.slotPressed && input.slotPressed[i]) this.select(i);
        }
      }

      if (this.switchT > 0) {
        this.switchT -= dt;
        if (this.switchT <= 0 && this.pendingSwitch >= 0) {
          const i = this.pendingSwitch;
          this.index = i;
          this.state.forEach((s, k) => { s.model.visible = k === i; });
          this.pendingSwitch = -1;
          this.hudSync();
        }
      } else {
        this.state.forEach((s, k) => { s.model.visible = k === this.index; });
      }

      if (this.reloading > 0) {
        this.reloading -= dt;
        if (this.reloading <= 0) {
          this.reloading = 0;
          const st = this.current;
          const need = st.def.mag - st.mag;
          const take = Math.min(need, st.reserve);
          st.mag += take;
          st.reserve -= take;
          this.hudSync();
        }
      }

      if (input && input.fire && (def.auto || input.firePressed) && this.cooldown <= 0 && this.reloading <= 0 && this.switchT <= 0) {
        this.fire();
      }

      // viewmodel sway, aim and recoil recovery
      const aiming = !!(input && input.aim);
      this.aimT += ((aiming ? 1 : 0) - this.aimT) * Math.min(1, dt * 12);
      this.kick = (this.kick || 0) * Math.pow(0.0008, dt);
      this.bobT += dt * (player && player.isMoving && player.isMoving() ? 9 : 2);
      const bobAmt = player && player.isMoving && player.isMoving() ? 0.012 : 0.003;
      const bx = Math.sin(this.bobT) * bobAmt;
      const by = Math.abs(Math.cos(this.bobT)) * bobAmt * 0.7;
      const targetX = 0.19 - this.aimT * 0.1 + bx;
      const targetY = -0.18 + this.aimT * 0.075 - by - this.reloadingProgress() * 0.12;
      this.root.position.x += (targetX - this.root.position.x) * Math.min(1, dt * 9);
      this.root.position.y += (targetY - this.root.position.y) * Math.min(1, dt * 9);
      this.root.position.z = -0.34 + this.kick * 0.5;
      this.root.rotation.z = -this.aimT * 0.05 + Math.sin(this.bobT * 0.5) * 0.006;
      this.root.rotation.x = this.kick * 0.9;

      const st = this.current;
      if (st.flash.material.opacity > 0) {
        st.flash.material.opacity = Math.max(0, st.flash.material.opacity - dt * 18);
      }
      if (input && input.fire && this.cooldown > def.rate * 0.6) {
        st.flash.material.opacity = 0.95;
        st.flash.material.rotation = Math.random() * 6.28;
      }
      if (input) input.firePressed = false;
    }

    reloadingProgress() {
      if (this.reloading <= 0 || this.reloadTotal <= 0) return 0;
      return Math.sin((1 - this.reloading / this.reloadTotal) * Math.PI);
    }
  }

  DS.WEAPONS = WEAPONS;
  DS.WeaponSystem = WeaponSystem;
})();
