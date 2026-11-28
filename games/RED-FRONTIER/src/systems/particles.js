import * as THREE from 'three';

function softTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createRadialGradient(32, 32, 0, 32, 32, 30);
  grad.addColorStop(0, inner);
  grad.addColorStop(0.45, inner.replace(/[\d.]+\)$/, '0.55)'));
  grad.addColorStop(1, outer);
  g.fillStyle = grad;
  g.fillRect(0, 0, 64, 64);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class Particles {
  constructor(scene) {
    this.scene = scene;
    this.tex = softTexture();
    this.pool = [];
    this.live = [];
    for (let i = 0; i < 220; i++) {
      const mat = new THREE.SpriteMaterial({ map: this.tex, transparent: true, depthWrite: false, opacity: 0 });
      const s = new THREE.Sprite(mat);
      s.visible = false;
      scene.add(s);
      this.pool.push({ sprite: s, life: 0, maxLife: 1, v: new THREE.Vector3(), grav: 0, spin: 0, start: 1, fade: 1 });
    }
    // tracers
    this.tracers = [];
    for (let i = 0; i < 16; i++) {
      const geo = new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(), new THREE.Vector3()]);
      const mat = new THREE.LineBasicMaterial({ color: 0xffd9a0, transparent: true, opacity: 0, depthWrite: false });
      const line = new THREE.Line(geo, mat);
      line.frustumCulled = false;
      scene.add(line);
      this.tracers.push({ line, life: 0 });
    }
    // muzzle flash light
    this.flashLight = new THREE.PointLight(0xffb057, 0, 18, 2);
    scene.add(this.flashLight);
    this.flashTimer = 0;
    this.tracerIdx = 0;
    this.tmpA = new THREE.Vector3();
    this.tmpB = new THREE.Vector3();
  }

  get(count, color, pos, spread, speed, life, size, grav = -6, rise = 1.2) {
    const p = this.pool.pop();
    if (!p) return null;
    p.life = p.maxLife = life;
    p.start = size;
    p.grav = grav;
    p.sprite.position.copy(pos);
    p.sprite.material.color.set(color);
    p.sprite.material.opacity = 0.85;
    p.sprite.visible = true;
    p.sprite.scale.setScalar(size);
    p.v.set(
      (Math.random() - 0.5) * spread,
      Math.random() * rise + speed * 0.35,
      (Math.random() - 0.5) * spread,
    );
    p.v.y += speed * (0.2 + Math.random() * 0.4);
    this.live.push(p);
    return p;
  }

  dust(pos, count = 7, { color = 0xc8b48c, spread = 1.4, size = 0.35, life = 1.1 } = {}) {
    for (let i = 0; i < count; i++) {
      const off = new THREE.Vector3(pos.x + (Math.random() - 0.5) * 0.4, pos.y + 0.06, pos.z + (Math.random() - 0.5) * 0.4);
      this.get(count, color, off, spread, 0.6, life * (0.7 + Math.random() * 0.6), size * (0.7 + Math.random() * 0.7));
    }
  }

  blood(pos, dir, count = 8) {
    for (let i = 0; i < count; i++) {
      const p = this.get(count, 0x7e1410, pos, 2.2, 2.4, 0.65, 0.14, -9, 1.6);
      if (p && dir) { p.v.x += dir.x * 2.4; p.v.z += dir.z * 2.4; }
    }
  }

  sparks(pos, count = 6) {
    for (let i = 0; i < count; i++) {
      const p = this.get(count, 0xffc070, pos, 3.5, 3.5, 0.28, 0.1, -8, 1.8);
      if (p) p.sprite.material.blending = THREE.AdditiveBlending;
    }
  }

  tracer(from, to, color = 0xffd9a0) {
    const t = this.tracers[this.tracerIdx++ % this.tracers.length];
    const posAttr = t.line.geometry.attributes.position;
    posAttr.setXYZ(0, from.x, from.y, from.z);
    posAttr.setXYZ(1, to.x, to.y, to.z);
    posAttr.needsUpdate = true;
    t.line.material.color.set(color);
    t.line.material.opacity = 0.85;
    t.life = 0.09;
    t.line.geometry.computeBoundingSphere();
  }

  flash(pos) {
    this.flashLight.position.copy(pos);
    this.flashLight.intensity = 14;
    this.flashTimer = 0.055;
  }

  update(dt) {
    for (let i = this.live.length - 1; i >= 0; i--) {
      const p = this.live[i];
      p.life -= dt;
      if (p.life <= 0) {
        p.sprite.visible = false;
        p.sprite.material.opacity = 0;
        this.live.splice(i, 1);
        this.pool.push(p);
        continue;
      }
      p.v.y += p.grav * dt;
      p.v.multiplyScalar(1 - dt * 1.4);
      p.sprite.position.addScaledVector(p.v, dt);
      const k = p.life / p.maxLife;
      p.sprite.material.opacity = k * 0.85;
      p.sprite.scale.setScalar(p.start * (1.6 - k * 0.7));
      if (p.grav > -1) p.sprite.position.y += dt * 0.15;
    }
    for (const t of this.tracers) {
      if (t.life > 0) {
        t.life -= dt;
        t.line.material.opacity = Math.max(0, t.life / 0.09) * 0.85;
      } else if (t.line.material.opacity > 0) {
        t.line.material.opacity = 0;
      }
    }
    if (this.flashTimer > 0) {
      this.flashTimer -= dt;
      this.flashLight.intensity *= Math.pow(0.0005, dt);
      if (this.flashTimer <= 0) this.flashLight.intensity = 0;
    }
  }
}
