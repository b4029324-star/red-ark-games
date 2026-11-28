import * as THREE from '../vendor/three.module.js';

function dotTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  grd.addColorStop(0, 'rgba(255,255,255,1)');
  grd.addColorStop(0.45, 'rgba(255,255,255,0.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd;
  g.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(cv);
}

const MAX = 900;
const MAX_MARKS = 260;

export class Particles {
  constructor(scene, terrain) {
    this.terrain = terrain;
    this.scene = scene;

    const geo = new THREE.BufferGeometry();
    this.pos = new Float32Array(MAX * 3);
    this.col = new Float32Array(MAX * 3);
    this.size = new Float32Array(MAX);
    this.alpha = new Float32Array(MAX);
    geo.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    geo.setAttribute('aColor', new THREE.BufferAttribute(this.col, 3));
    geo.setAttribute('aSize', new THREE.BufferAttribute(this.size, 1));
    geo.setAttribute('aAlpha', new THREE.BufferAttribute(this.alpha, 1));
    geo.setDrawRange(0, MAX);

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
      uniforms: { map: { value: dotTexture() }, scale: { value: window.innerHeight * 0.5 } },
      vertexShader: `
        attribute vec3 aColor; attribute float aSize; attribute float aAlpha;
        varying vec3 vC; varying float vA; uniform float scale;
        void main(){
          vC = aColor; vA = aAlpha;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = aSize * scale / max(1.0, -mv.z);
          gl_Position = projectionMatrix * mv;
        }`,
      fragmentShader: `
        uniform sampler2D map; varying vec3 vC; varying float vA;
        void main(){
          vec4 t = texture2D(map, gl_PointCoord);
          gl_FragColor = vec4(vC, t.a * vA);
          if (gl_FragColor.a < 0.01) discard;
        }`,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    scene.add(this.points);
    this.geo = geo;

    this.p = [];
    for (let i = 0; i < MAX; i++) this.p.push({ life: 0, max: 1, vx: 0, vy: 0, vz: 0, s: 1, grow: 0, r: 1, g: 1, b: 1, a: 1, drag: 1 });
    this.cursor = 0;

    // skid mark pool
    const mGeo = new THREE.PlaneGeometry(1, 1);
    const mMat = new THREE.MeshBasicMaterial({
      color: '#2a2118', transparent: true, opacity: 0.5, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -4,
    });
    this.marks = new THREE.InstancedMesh(mGeo, mMat, MAX_MARKS);
    this.marks.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.marks.frustumCulled = false;
    this.markData = [];
    const m4 = new THREE.Matrix4();
    m4.makeScale(0, 0, 0);
    for (let i = 0; i < MAX_MARKS; i++) {
      this.marks.setMatrixAt(i, m4);
      this.markData.push({ life: 0, x: 0, y: 0, z: 0, ang: 0, w: 0.2, l: 0.5 });
    }
    scene.add(this.marks);
    this.markCursor = 0;
    this._m4 = new THREE.Matrix4();
    this._q = new THREE.Quaternion();
    this._up = new THREE.Vector3(0, 1, 0);
    this._v = new THREE.Vector3();
  }

  emit(x, y, z, vx, vy, vz, opt = {}) {
    const p = this.p[this.cursor];
    this.cursor = (this.cursor + 1) % MAX;
    p.life = p.max = opt.life || 1.1;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.s = opt.size || 0.5;
    p.grow = opt.grow || 0.9;
    const c = opt.color || '#b9a17c';
    const col = new THREE.Color(c);
    p.r = col.r; p.g = col.g; p.b = col.b;
    p.a = opt.alpha ?? 0.7;
    p.drag = opt.drag ?? 1.6;
    p.x = x; p.y = y; p.z = z;
  }

  burst(pos, n, opt = {}) {
    for (let i = 0; i < n; i++) {
      const a = Math.random() * Math.PI * 2;
      const sp = (opt.speed || 2.5) * (0.4 + Math.random());
      this.emit(pos.x, pos.y, pos.z,
        Math.cos(a) * sp, (opt.up || 1.6) * (0.3 + Math.random()),
        Math.sin(a) * sp, opt);
    }
  }

  addMark(x, z, ang, width, len, strength = 1) {
    const i = this.markCursor;
    this.markCursor = (this.markCursor + 1) % MAX_MARKS;
    const m = this.markData[i];
    m.life = 14;
    m.x = x; m.z = z; m.ang = ang; m.w = width; m.l = len; m.y = this.terrain.heightAt(x, z) + 0.03;
    m.strength = strength;
  }

  update(dt) {
    const pos = this.pos, col = this.col, size = this.size, alpha = this.alpha;
    for (let i = 0; i < MAX; i++) {
      const p = this.p[i];
      if (p.life <= 0) { alpha[i] = 0; size[i] = 0; continue; }
      p.life -= dt;
      const k = 1 - p.drag * dt;
      p.vx *= k; p.vz *= k;
      p.vy = p.vy * k + 0.4 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      p.s += p.grow * dt;
      const t = Math.max(0, p.life / p.max);
      pos[i * 3] = p.x; pos[i * 3 + 1] = p.y; pos[i * 3 + 2] = p.z;
      col[i * 3] = p.r; col[i * 3 + 1] = p.g; col[i * 3 + 2] = p.b;
      size[i] = p.s;
      alpha[i] = p.a * Math.min(1, t * 2.2);
    }
    this.geo.attributes.position.needsUpdate = true;
    this.geo.attributes.aColor.needsUpdate = true;
    this.geo.attributes.aSize.needsUpdate = true;
    this.geo.attributes.aAlpha.needsUpdate = true;

    for (let i = 0; i < MAX_MARKS; i++) {
      const m = this.markData[i];
      if (m.life <= 0) continue;
      m.life -= dt;
      if (m.life <= 0) {
        this._m4.makeScale(0, 0, 0);
        this.marks.setMatrixAt(i, this._m4);
        continue;
      }
      const fade = Math.min(1, m.life / 4);
      this._q.setFromAxisAngle(this._up, m.ang);
      this._m4.compose(
        this._v.set(m.x, m.y, m.z),
        this._q,
        new THREE.Vector3(m.w * fade, 1, m.l * fade)
      );
      this._m4.multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2));
      this.marks.setMatrixAt(i, this._m4);
    }
    this.marks.instanceMatrix.needsUpdate = true;
  }

  /* per-frame wheel effects */
  wheelEffects(vp, dt, speed) {
    if (vp.crashed) return;
    for (const w of vp.wheels) {
      if (!w.contact) continue;
      const surf = this.terrain.surfaceAt(w.point.x, w.point.z);
      const slip = Math.abs(w.slip || 0);
      const spinSlip = Math.abs(w.spinVel - (vp.forwardSpeed / Math.max(0.1, w.r)));
      const intensity = Math.max(slip * 0.5, Math.min(1.4, spinSlip * 0.09));
      if (w.drive && intensity > 0.18) {
        const n = Math.min(4, 1 + Math.floor(intensity * 2));
        for (let i = 0; i < n; i++) {
          this.emit(
            w.point.x + (Math.random() - 0.5) * 0.3,
            w.point.y + 0.06,
            w.point.z + (Math.random() - 0.5) * 0.3,
            -vp.vel.x * 0.16 + (Math.random() - 0.5) * 2.2,
            0.9 + Math.random() * 1.9,
            -vp.vel.z * 0.16 + (Math.random() - 0.5) * 2.2,
            {
              life: 0.75 + Math.random() * 0.7,
              size: 0.28 + Math.random() * 0.34,
              grow: 1.5,
              color: surf.dust === 'gravel' ? '#9a9285' : surf.dust === 'dust' ? '#cfc7b8' : surf.dust === 'sand' ? '#d9c69b' : '#8a6a45',
              alpha: 0.55,
              drag: 2.4,
            }
          );
        }
        if (surf.id === 0 || surf.id === 1) {
          this.addMark(w.point.x, w.point.z, vp.heading, 0.24, 0.5, 1);
        } else {
          this.addMark(w.point.x, w.point.z, vp.heading, 0.34, 0.6, 0.7);
        }
      }
      // brake skid on asphalt
      if (w.brake > 0.5 && Math.abs(vp.forwardSpeed) > 4 && (surf.id === 0 || surf.id === 1)) {
        this.addMark(w.point.x, w.point.z, vp.heading, 0.26, 0.55, 1);
      }
    }
  }
}
