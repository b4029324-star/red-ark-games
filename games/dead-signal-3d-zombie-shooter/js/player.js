/* DEAD SIGNAL — first-person player controller */
(function () {
  const DS = (window.DS = window.DS || {});
  const V3 = THREE.Vector3;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  class Player {
    constructor(opts) {
      this.camera = opts.camera;
      this.world = opts.world;
      this.game = opts.game;
      this.pos = this.world.playerStart.clone();
      this.pos.y = 0;
      this.vel = new V3();
      this.yaw = 0;
      this.pitch = 0;
      this.recoilPitch = 0;
      this.recoilYaw = 0;
      this.vy = 0;
      this.onGround = true;
      this.maxHealth = 100;
      this.health = 100;
      this.armor = 0;
      this.maxArmor = 100;
      this.infection = 0;
      this.maxInfection = 100;
      this.turned = false;
      this.turnT = 0;
      this.alive = true;
      this.godMode = false;
      this.speedMul = 1;
      this.adrenalineT = 0;
      this.inventory = new DS.Inventory(6);
      this.infectionFlashT = 0;
      this.stamina = 100;
      this.maxStamina = 100;
      this.sprinting = false;
      this.crouching = false;
      this.eyeHeight = 1.68;
      this.curEye = 1.68;
      this.radius = 0.42;
      this.walkSpeed = 5.4;
      this.sprintSpeed = 8.6;
      this.crouchSpeed = 2.7;
      this.stepT = 0;
      this.bobT = 0;
      this.bob = 0;
      this.roll = 0;
      this.hurtT = 0;
      this.healT = 0;
      this.landDip = 0;
      this.sens = 1;
      this.shakeAmount = 0;
      this.flashlightOn = false;
      this.weapons = null;
      this.lastDamageT = -99;
      this.deathT = 0;
      this.invuln = 0;
      this._buildFlashlight();
      this._buildHands();
      this.syncCamera(0);
    }

    _buildFlashlight() {
      const spot = new THREE.SpotLight(0xfff0d0, 2.2, 46, 0.5, 0.55, 1.5);
      spot.position.set(0.14, -0.08, 0);
      spot.target.position.set(0, -0.05, -1);
      spot.castShadow = false;
      this.flashlight = spot;
      this.flashTarget = spot.target;
      this.camera.add(spot);
      this.camera.add(spot.target);
      spot.visible = false;

      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(1.9, 14, 16, 1, true),
        new THREE.MeshBasicMaterial({ color: 0xffddaa, transparent: true, opacity: 0.035, side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending })
      );
      cone.rotation.x = -Math.PI / 2;
      cone.position.set(0.14, -0.08, -7);
      cone.visible = false;
      this.camera.add(cone);
      this.flashCone = cone;
    }

    _buildHands() {
      const skin = new THREE.MeshStandardMaterial({ color: 0x9a7860, roughness: 0.85 });
      const sleeve = new THREE.MeshStandardMaterial({ color: 0x2e3a33, roughness: 0.95 });
      const g = new THREE.Group();
      const armL = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.34), sleeve);
      armL.position.set(-0.22, -0.24, -0.32);
      armL.rotation.x = 0.5;
      g.add(armL);
      const handL = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.075, 0.1), skin);
      handL.position.set(-0.19, -0.155, -0.46);
      g.add(handL);
      this.handsGroup = g;
      this.camera.add(g);
    }

    toggleFlashlight() {
      this.flashlightOn = !this.flashlightOn;
      this.flashlight.visible = this.flashlightOn;
      this.flashCone.visible = this.flashlightOn;
      if (DS.audio && DS.audio.ui) DS.audio.ui();
      return this.flashlightOn;
    }

    look(dx, dy) {
      if (!this.alive) return;
      const s = 0.0022 * this.sens;
      this.yaw -= dx * s;
      this.pitch -= dy * s;
      this.pitch = clamp(this.pitch, -1.35, 1.35);
    }

    addRecoil(pitch, yaw) {
      this.recoilPitch = Math.min(this.recoilPitch + pitch, 0.35);
      this.recoilYaw += yaw || 0;
      this.shakeAmount = Math.min(0.35, this.shakeAmount + 0.06);
    }

    isMoving() {
      return Math.abs(this.vel.x) + Math.abs(this.vel.z) > 0.8;
    }

    forward(out) {
      const cp = Math.cos(this.pitch + this.recoilPitch);
      return out.set(-Math.sin(this.yaw) * cp, Math.sin(this.pitch + this.recoilPitch), -Math.cos(this.yaw) * cp);
    }

    eyePos(out) {
      return out.set(this.pos.x, this.pos.y + this.curEye, this.pos.z);
    }

    damage(amount, source) {
      if (!this.alive || this.godMode || this.invuln > 0) return;
      if (this.armor > 0) {
        const absorbed = Math.min(this.armor, amount * 0.6);
        this.armor -= absorbed;
        amount -= absorbed;
        if (this.armor < 0) this.armor = 0;
      }
      this.health -= amount;
      this.hurtT = 0.45;
      this.shakeAmount = Math.min(0.5, this.shakeAmount + 0.16);
      this.lastDamageT = 0;
      if (DS.audio) DS.audio.hurt();
      if (this.game && this.game.onPlayerHurt) this.game.onPlayerHurt(amount, source);
      if (this.health <= 0) {
        this.health = 0;
        this.die();
      }
    }

    heal(amount) {
      if (!this.alive) return;
      this.health = Math.min(this.maxHealth, this.health + amount);
      this.healT = 0.5;
      if (DS.audio) DS.audio.pickup('health');
      if (this.game && this.game.onPlayerHeal) this.game.onPlayerHeal(amount);
    }

    bite(source) {
      if (!this.alive || this.godMode) return;
      const bad = source && source.type === 'brute' ? 14 : source && source.type === 'boss' ? 18 : 9;
      this.infection = Math.min(this.maxInfection, this.infection + bad * (0.85 + Math.random() * 0.35));
      this.infectionFlashT = 0.6;
      if (DS.audio && DS.audio.heartbeat) DS.audio.heartbeat();
      if (this.infection >= this.maxInfection) this.turn();
    }

    turn() {
      if (this.turned || !this.alive) return;
      this.turned = true;
      this.alive = false;
      this.turnT = 0;
      this.deathT = 0;
      this.flashlight.visible = false;
      this.flashCone.visible = false;
      if (this.weapons) this.weapons.root.visible = false;
      if (this.handsGroup) this.handsGroup.visible = false;
      if (this.game && this.game.onPlayerTurned) this.game.onPlayerTurned();
    }

    useItem(index) {
      const inv = this.inventory;
      if (!inv) return false;
      const slot = inv.slots[index];
      if (!slot) return false;
      const def = DS.ITEMS[slot.id];
      if (!def) return false;
      let used = false;
      if (def.kind === 'heal') {
        if (this.health >= this.maxHealth) {
          if (this.game && this.game.ui) this.game.ui.toast('HEALTH IS FULL', 1100);
          return false;
        }
        this.heal(def.heal);
        used = true;
      } else if (def.kind === 'cure') {
        if (this.infection <= 0) {
          if (this.game && this.game.ui) this.game.ui.toast('NO INFECTION', 1100);
          return false;
        }
        this.infection = Math.max(0, this.infection - def.cure);
        this.infectionFlashT = 0.6;
        if (DS.audio) DS.audio.pickup('health');
        if (this.game && this.game.ui) this.game.ui.toast('INFECTION -' + def.cure + '%', 1400);
        used = true;
      } else if (def.kind === 'ammo') {
        if (!this.weapons) return false;
        for (const st of this.weapons.state) {
          st.reserve = Math.min(st.def.reserveMax, st.reserve + Math.ceil(st.def.mag * 1.5));
        }
        this.weapons.hudSync();
        if (DS.audio) DS.audio.pickup('ammo');
        if (this.game && this.game.ui) this.game.ui.toast('AMMO RESUPPLIED', 1400);
        used = true;
      } else if (def.kind === 'armor') {
        if (this.armor >= this.maxArmor) {
          if (this.game && this.game.ui) this.game.ui.toast('ARMOR IS FULL', 1100);
          return false;
        }
        this.armor = Math.min(this.maxArmor, this.armor + def.armor);
        if (DS.audio) DS.audio.pickup('health');
        if (this.game && this.game.ui) this.game.ui.toast('ARMOR +' + def.armor, 1400);
        used = true;
      } else if (def.kind === 'adrenaline') {
        this.adrenalineT = def.speed;
        if (DS.audio) DS.audio.pickup('health');
        if (this.game && this.game.ui) this.game.ui.toast('ADRENALINE RUSH', 1400);
        used = true;
      }
      if (!used) return false;
      inv.removeAt(index, 1);
      return true;
    }

    quickHeal() {
      const inv = this.inventory;
      if (!inv) return false;
      let i = inv.firstIndex('heal');
      if (i < 0) i = inv.firstIndex('cure');
      if (i < 0) return false;
      return this.useItem(i);
    }

    die() {
      if (!this.alive) return;
      this.alive = false;
      this.deathT = 0;
      this.flashlight.visible = false;
      this.flashCone.visible = false;
      if (this.weapons) this.weapons.root.visible = false;
      if (this.handsGroup) this.handsGroup.visible = false;
      if (this.game && this.game.onPlayerDeath) this.game.onPlayerDeath();
    }

    respawn() {
      this.pos.copy(this.world.playerStart);
      this.pos.y = 0;
      this.vel.set(0, 0, 0);
      this.vy = 0;
      this.health = this.maxHealth;
      this.armor = 0;
      this.infection = 0;
      this.turned = false;
      this.turnT = 0;
      this.adrenalineT = 0;
      this.speedMul = 1;
      this.stamina = this.maxStamina;
      this.alive = true;
      this.deathT = 0;
      this.pitch = 0;
      this.recoilPitch = 0;
      this.recoilYaw = 0;
      this.invuln = 1.5;
      this.flashlight.visible = this.flashlightOn;
      this.flashCone.visible = this.flashlightOn;
      if (this.weapons) this.weapons.root.visible = true;
      if (this.handsGroup) this.handsGroup.visible = true;
      this.syncCamera(0);
    }

    update(dt, input) {
      if (this.invuln > 0) this.invuln -= dt;
      this.hurtT = Math.max(0, this.hurtT - dt);
      this.healT = Math.max(0, this.healT - dt);
      this.shakeAmount = Math.max(0, this.shakeAmount - dt * 1.6);
      this.recoilPitch *= Math.pow(0.02, dt);
      this.recoilYaw *= Math.pow(0.02, dt);
      this.infectionFlashT = Math.max(0, this.infectionFlashT - dt);
      if (this.adrenalineT > 0) {
        this.adrenalineT -= dt;
        this.speedMul = 1.4;
        if (this.adrenalineT <= 0) { this.adrenalineT = 0; this.speedMul = 1; }
      }

      if (!this.alive) {
        this.deathT += dt;
        this.syncCamera(dt);
        return;
      }

      const mx = input ? (input.moveX || 0) : 0;
      const mz = input ? (input.moveZ || 0) : 0;
      const len = Math.hypot(mx, mz);
      const wantMove = len > 0.01;
      const wantSprint = !!(input && input.sprint) && wantMove && !(input && input.aim);
      this.crouching = !!(input && input.crouch);

      if (wantSprint && this.stamina > 2) {
        this.sprinting = true;
        this.stamina = Math.max(0, this.stamina - dt * 24);
      } else {
        this.sprinting = false;
        if (this.stamina < this.maxStamina) this.stamina = Math.min(this.maxStamina, this.stamina + dt * 15);
      }

      let speed = this.walkSpeed;
      if (this.crouching) speed = this.crouchSpeed;
      else if (this.sprinting) speed = this.sprintSpeed;
      if (input && input.aim) speed *= 0.55;
      speed *= this.speedMul || 1;

      let dirX = 0, dirZ = 0;
      if (wantMove) {
        const nx = mx / len, nz = mz / len;
        const sy = Math.sin(this.yaw), cy = Math.cos(this.yaw);
        dirX = nx * cy - nz * sy;
        dirZ = -nx * sy - nz * cy;
      }
      const accel = this.onGround ? 13 : 3.2;
      const tx = dirX * speed, tz = dirZ * speed;
      this.vel.x += (tx - this.vel.x) * Math.min(1, accel * dt);
      this.vel.z += (tz - this.vel.z) * Math.min(1, accel * dt);
      if (!wantMove && this.onGround) {
        const fr = Math.pow(0.0005, dt);
        this.vel.x *= fr;
        this.vel.z *= fr;
      }

      if (input && input.jump && this.onGround) {
        this.vy = 7.0;
        this.onGround = false;
        if (DS.audio) DS.audio.step(true);
      }
      this.vy -= 22 * dt;
      if (this.vy < -40) this.vy = -40;

      const prevY = this.pos.y;
      this.pos.x += this.vel.x * dt;
      this.pos.z += this.vel.z * dt;
      this.pos.y += this.vy * dt;
      this.world.resolveCollision(this.pos, this.radius);

      if (this.pos.y <= 0) {
        if (!this.onGround && this.vy < -6) {
          this.landDip = Math.min(0.22, -this.vy * 0.012);
          if (DS.audio) DS.audio.step(true);
        }
        this.pos.y = 0;
        this.vy = 0;
        this.onGround = true;
      } else {
        this.onGround = false;
      }
      if (this.pos.y - prevY < -0.001 && this.pos.y === 0) this.onGround = true;

      const moveSpeed = Math.hypot(this.vel.x, this.vel.z);
      if (this.onGround && moveSpeed > 0.5) {
        this.bobT += dt * (this.sprinting ? 12.5 : 8.4);
        this.bob = Math.sin(this.bobT) * (this.sprinting ? 0.055 : 0.035);
        this.roll += ((this.sprinting ? 0.012 : 0.006) * Math.sin(this.bobT * 0.5) - this.roll) * Math.min(1, dt * 5);
        this.stepT -= dt * (this.sprinting ? 1.6 : 1);
        if (this.stepT <= 0) {
          this.stepT = this.sprinting ? 0.3 : 0.45;
          if (DS.audio) DS.audio.step(this.sprinting);
        }
      } else {
        this.bob *= Math.pow(0.02, dt);
        this.roll *= Math.pow(0.1, dt);
      }

      this.landDip = Math.max(0, this.landDip - dt * 1.2);
      const targetEye = (this.crouching ? 1.1 : 1.68) - this.landDip;
      this.curEye += (targetEye - this.curEye) * Math.min(1, dt * 10);

      this.syncCamera(dt);
    }

    syncCamera(dt) {
      const cam = this.camera;
      const shake = this.shakeAmount * this.shakeAmount;
      const sx = (Math.random() - 0.5) * shake * 0.5;
      const sy = (Math.random() - 0.5) * shake * 0.5;
      cam.position.set(
        this.pos.x + Math.cos(this.yaw) * this.bob * 0.35 + sx,
        this.pos.y + this.curEye + this.bob * 0.5 + sy,
        this.pos.z - Math.sin(this.yaw) * this.bob * 0.35
      );
      if (!this.alive) {
        cam.position.y = this.pos.y + 0.55;
        cam.rotation.order = 'YXZ';
        cam.rotation.set(-0.35 + this.deathT * 0.1, this.yaw, 1.2, 'YXZ');
        return;
      }
      cam.rotation.order = 'YXZ';
      cam.rotation.set(this.pitch + this.recoilPitch, this.yaw + this.recoilYaw, this.roll + sx * 0.6, 'YXZ');
    }
  }

  DS.Player = Player;
})();
