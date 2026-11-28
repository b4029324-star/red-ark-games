import * as THREE from 'three';
import { beamTexture } from './textures.js';

export class Player {
  constructor(camera, world, audio, ui) {
    this.camera = camera;
    this.world = world;
    this.audio = audio;
    this.ui = ui;
    this.position = new THREE.Vector3(1, 0, 31.5);
    this.velocity = new THREE.Vector3();
    this.yaw = 0;
    this.pitch = 0;
    this.stamina = 100;
    this.maxStamina = 100;
    this.battery = 100;
    this.flashlightOn = true;
    this.exhausted = false;
    this.bob = 0;
    this.stepTimer = 0;
    this.noise = 0;
    this.enabled = true;
    this.sprinting = false;
    this.moving = false;
    this.eye = 1.62;
    this.dead = false;
    this.keys = { w: false, a: false, s: false, d: false, shift: false };
    this.interactTarget = null;
    this.onNoise = null;

    camera.rotation.order = 'YXZ';
    this.setupFlashlight();
  }

  setupFlashlight() {
    const spot = new THREE.SpotLight(0xd9ebff, 1100, 30, 0.3, 0.55, 1.45);
    spot.position.set(0.16, -0.08, 0);
    spot.castShadow = true;
    spot.shadow.mapSize.set(1024, 1024);
    spot.shadow.camera.near = 0.2;
    spot.shadow.camera.far = 28;
    spot.shadow.bias = -0.0035;
    const target = new THREE.Object3D();
    target.position.set(0.06, -0.34, -1);
    this.camera.add(target);
    spot.target = target;
    this.camera.add(spot);
    this.spot = spot;

    const fill = new THREE.PointLight(0x9db4c8, 6, 5, 2);
    fill.position.set(0.16, -0.1, -0.4);
    this.camera.add(fill);
    this.fill = fill;

    // visible volumetric flashlight cone
    const geo = new THREE.ConeGeometry(1.5, 7, 24, 1, true);
    geo.translate(0, -3.5, 0);
    geo.rotateX(Math.PI / 2);
    const mat = new THREE.MeshBasicMaterial({
      map: beamTexture(), color: 0xcfe3ff, transparent: true, opacity: 0.055,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, fog: false
    });
    this.beam = new THREE.Mesh(geo, mat);
    this.beam.position.set(0.1, -0.06, -0.2);
    this.camera.add(this.beam);
  }

  setEnabled(v) { this.enabled = v; }

  handleMouse(dx, dy) {
    if (!this.enabled || this.dead) return;
    this.yaw -= dx * 0.00215;
    this.pitch -= dy * 0.00215;
    this.pitch = Math.max(-1.42, Math.min(1.42, this.pitch));
  }

  toggleFlashlight() {
    if (this.battery <= 0) {
      this.audio.flashlightClick(false);
      this.ui.message('The flashlight is dead.', 1.8);
      return;
    }
    this.flashlightOn = !this.flashlightOn;
    this.audio.flashlightClick(this.flashlightOn);
    if (this.flashlightOn) this.ui.message('Flashlight on', 1.2);
  }

  addBattery(amount) {
    this.battery = Math.min(100, this.battery + amount);
  }

  update(dt, elapsed) {
    if (!this.enabled || this.dead) {
      this.spot.intensity = this.spot.intensity * 0.94;
      this.beam.material.opacity *= 0.94;
      this.camera.position.set(this.position.x, this.eye, this.position.z);
      this.camera.rotation.y = this.yaw;
      this.camera.rotation.x = this.pitch;
      return;
    }

    // battery
    if (this.flashlightOn) {
      this.battery = Math.max(0, this.battery - dt * 0.43);
      if (this.battery <= 0) {
        this.flashlightOn = false;
        this.audio.flashlightClick(false);
        this.ui.message('The flashlight dies with a click.', 2.5);
      }
    }

    const forward = new THREE.Vector3(-Math.sin(this.yaw), 0, -Math.cos(this.yaw));
    const right = new THREE.Vector3(Math.cos(this.yaw), 0, -Math.sin(this.yaw));
    let input = new THREE.Vector3();
    if (this.keys.w) input.add(forward);
    if (this.keys.s) input.sub(forward);
    if (this.keys.d) input.add(right);
    if (this.keys.a) input.sub(right);
    const hasInput = input.lengthSq() > 0;
    if (hasInput) input.normalize();
    this.moving = hasInput;

    if (this.exhausted && this.stamina > 28) this.exhausted = false;
    const wantSprint = this.keys.shift && hasInput && !this.exhausted && this.stamina > 0;
    this.sprinting = wantSprint;

    if (this.sprinting) {
      this.stamina = Math.max(0, this.stamina - dt * 23);
      if (this.stamina <= 0) { this.exhausted = true; this.sprinting = false; }
    } else {
      this.stamina = Math.min(this.maxStamina, this.stamina + dt * (hasInput ? 9 : 15));
    }

    const speed = this.sprinting ? 7.0 : 4.15;
    const target = input.multiplyScalar(hasInput ? speed : 0);
    const accel = 1 - Math.exp(-11 * dt);
    this.velocity.lerp(target, accel);

    const steps = Math.max(1, Math.ceil(this.velocity.length() * dt / 0.18));
    const sx = (this.velocity.x * dt) / steps;
    const sz = (this.velocity.z * dt) / steps;
    for (let i = 0; i < steps; i++) {
      if (this.world.isWalkableWorld(this.position.x + sx, this.position.z, 0.34)) this.position.x += sx;
      else this.velocity.x = 0;
      if (this.world.isWalkableWorld(this.position.x, this.position.z + sz, 0.34)) this.position.z += sz;
      else this.velocity.z = 0;
    }

    const horizSpeed = Math.hypot(this.velocity.x, this.velocity.z);
    this.bob += horizSpeed * dt * 2.0;
    const bobAmp = this.sprinting ? 0.055 : 0.026;
    const bobY = Math.sin(this.bob * 2.1) * bobAmp * Math.min(1, horizSpeed / 4);
    const bobX = Math.cos(this.bob * 1.05) * bobAmp * 0.45 * Math.min(1, horizSpeed / 4);

    this.camera.position.set(this.position.x + bobX * 0.3, this.eye + bobY, this.position.z);
    this.camera.rotation.order = 'YXZ';
    this.camera.rotation.y = this.yaw;
    this.camera.rotation.x = this.pitch;
    this.camera.rotation.z = this.sprinting ? Math.sin(this.bob * 2.1) * 0.004 : 0;

    const targetFov = this.sprinting ? 84 : 76;
    this.camera.fov += (targetFov - this.camera.fov) * (1 - Math.exp(-6 * dt));
    this.camera.updateProjectionMatrix();

    // footsteps and noise
    if (horizSpeed > 0.6) {
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) {
        this.stepTimer = this.sprinting ? 0.31 : 0.53;
        this.audio.footstep(this.sprinting);
        const n = this.sprinting ? 1 : 0.28;
        this.noise = Math.min(1, this.noise + n * 0.3);
        if (this.onNoise) this.onNoise(this.sprinting ? 1.0 : 0.18);
      }
    } else {
      this.stepTimer = 0;
    }
    this.noise = Math.max(0, this.noise - dt * 0.18);

    // flashlight intensity
    let flicker = 1;
    if (this.battery < 18) {
      flicker = Math.random() < 0.055 ? 0.25 : 0.85 + Math.random() * 0.15;
      if (Math.random() < 0.01) this.audio.flashlightClick(true, true);
    }
    this.spot.visible = this.flashlightOn;
    this.spot.intensity = (this.flashlightOn ? 1100 : 0) * flicker;
    this.fill.visible = this.flashlightOn;
    this.fill.intensity = (this.flashlightOn ? 6 : 0) * flicker;
    this.beam.visible = this.flashlightOn;
    this.beam.material.opacity = 0.055 * flicker;
    if (this.flashlightOn) {
      // shorten beam before nearby walls
      const origin = this.camera.getWorldPosition(new THREE.Vector3());
      const dir = new THREE.Vector3();
      this.camera.getWorldDirection(dir);
      const ray = new THREE.Raycaster(origin, dir, 0.2, 8);
      const hit = ray.intersectObjects(this.world.occluders, false)[0];
      const len = hit ? Math.max(0.8, hit.distance - 0.1) : 7;
      this.beam.scale.set(1, 1, len / 7);
    }
  }

  getLookDirection() {
    const dir = new THREE.Vector3();
    this.camera.getWorldDirection(dir);
    return dir;
  }

  teleport(x, z, yaw = this.yaw) {
    this.position.set(x, 0, z);
    this.yaw = yaw;
    this.velocity.set(0, 0, 0);
  }
}
