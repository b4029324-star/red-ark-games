import * as THREE from '../vendor/three.module.js';
import { SURFACES, SURFACE_ORDER } from './specs.js';
import { clamp, lerp, smoothstep } from './physics.js';

export const MAP_HALF = 400;

const smooth = (a, b, x) => smoothstep(a, b, x);

/* ---------- height features (all additive, analytic) ---------- */

// smooth hump centred at (cx,cz), rotated by rot, half-length len, half-width wid
function hump(x, z, cx, cz, rot, len, wid, h, sharp = 1.6) {
  const dx = x - cx, dz = z - cz;
  const c = Math.cos(rot), s = Math.sin(rot);
  const u = (dx * c + dz * s) / len;
  const v = (-dx * s + dz * c) / wid;
  if (Math.abs(u) >= 1 || Math.abs(v) >= 1) return 0;
  const lu = Math.pow(Math.cos(u * Math.PI * 0.5), sharp);
  const lv = Math.pow(Math.cos(v * Math.PI * 0.5), 1.4);
  return h * lu * lv;
}

// plateau with take-off and landing ramps (tabletop)
function table(x, z, cx, cz, rot, len, wid, h) {
  const dx = x - cx, dz = z - cz;
  const c = Math.cos(rot), s = Math.sin(rot);
  const u = (dx * c + dz * s) / len;
  const v = (-dx * s + dz * c) / wid;
  if (Math.abs(u) >= 1 || Math.abs(v) >= 1) return 0;
  const au = Math.abs(u);
  const ramp = au < 0.45 ? 1 : 1 - (au - 0.45) / 0.55;
  const lv = Math.pow(Math.cos(v * Math.PI * 0.5), 1.3);
  return h * Math.pow(clamp(ramp, 0, 1), 1.35) * lv;
}

// circular bowl: dip with a raised lip
function bowl(x, z, cx, cz, r, depth) {
  const d = Math.hypot(x - cx, z - cz) / r;
  if (d > 1.35) return 0;
  if (d < 1) return -depth * (1 - d * d);
  return depth * 0.35 * smooth(1.35, 1.0, d);
}

// quarter pipe: rises steeply along +local u
function quarter(x, z, cx, cz, rot, len, wid, h) {
  const dx = x - cx, dz = z - cz;
  const c = Math.cos(rot), s = Math.sin(rot);
  const u = (dx * c + dz * s) / len;
  const v = (-dx * s + dz * c) / wid;
  if (u < 0 || u > 1 || Math.abs(v) >= 1) return 0;
  const lv = Math.pow(Math.cos(v * Math.PI * 0.5), 1.5);
  return h * Math.pow(u, 2.2) * lv;
}

export const JUMPS = [
  // --- MX park, east side ---
  { k: 'table', x: 70, z: 40, rot: 0, len: 13, wid: 10, h: 2.8 },
  { k: 'table', x: 78, z: 96, rot: 0.25, len: 15, wid: 11, h: 3.6 },
  { k: 'hump', x: 96, z: -20, rot: 0.1, len: 8, wid: 9, h: 3.0, sharp: 1.2 },
  { k: 'hump', x: 112, z: -34, rot: 0.1, len: 9, wid: 9, h: 3.8, sharp: 1.1 },
  { k: 'table', x: 150, z: 60, rot: -0.4, len: 17, wid: 12, h: 4.4 },
  { k: 'hump', x: 186, z: 26, rot: 0.9, len: 7, wid: 10, h: 2.4, sharp: 1.0 },
  { k: 'hump', x: 170, z: 150, rot: 0.2, len: 11, wid: 12, h: 5.2, sharp: 1.15 },
  { k: 'table', x: 60, z: -120, rot: -0.6, len: 14, wid: 10, h: 2.6 },
  { k: 'hump', x: 120, z: 210, rot: 0.4, len: 12, wid: 14, h: 3.4, sharp: 1.3 },
  // step-up, doubles and the far table
  { k: 'table', x: 236, z: 130, rot: 0.15, len: 18, wid: 13, h: 6.4 },
  { k: 'hump', x: 250, z: -70, rot: 0, len: 10, wid: 12, h: 5.0, sharp: 1.15 },
  { k: 'hump', x: 286, z: -70, rot: 0, len: 10, wid: 12, h: 5.0, sharp: 1.15 },
  { k: 'table', x: 286, z: 246, rot: -0.3, len: 16, wid: 12, h: 5.2 },
  // rhythm lane
  { k: 'hump', x: 206, z: 232, rot: 0, len: 5, wid: 8, h: 1.5, sharp: 1.0 },
  { k: 'hump', x: 206, z: 248, rot: 0, len: 5, wid: 8, h: 1.7, sharp: 1.0 },
  { k: 'hump', x: 206, z: 264, rot: 0, len: 5, wid: 8, h: 1.9, sharp: 1.0 },
  // open dunes
  { k: 'hump', x: 230, z: 320, rot: 0.4, len: 46, wid: 34, h: 5.5, sharp: 1.5 },
  { k: 'hump', x: 282, z: 356, rot: -0.2, len: 40, wid: 30, h: 4.5, sharp: 1.5 },
];

// whoops section
function whoops(x, z) {
  if (x < 150 || x > 168 || z < -150 || z > -40) return 0;
  const t = (z + 150) / 110;
  const edge = smooth(0, 0.06, t) * smooth(1, 0.94, t);
  return 0.95 * edge * Math.pow(Math.abs(Math.sin(t * Math.PI * 13)), 1.6);
}

// urban ledges (west plaza): height steps with short ramps
const LEDGES = [
  { x: -70, z: 20, w: 20, d: 10, h: 1.0, rot: 0 },
  { x: -110, z: -40, w: 16, d: 14, h: 1.8, rot: 0.3 },
  { x: -170, z: 70, w: 24, d: 12, h: 1.2, rot: -0.2 },
  { x: -62, z: 120, w: 12, d: 22, h: 2.4, rot: 0 },
  { x: -210, z: -110, w: 26, d: 16, h: 2.8, rot: 0.2 },
  { x: -262, z: 40, w: 20, d: 20, h: 3.4, rot: -0.15 },
  { x: -150, z: 180, w: 18, d: 14, h: 1.6, rot: 0.1 },
];

function ledges(x, z) {
  let h = 0;
  for (const L of LEDGES) {
    const dx = x - L.x, dz = z - L.z;
    const c = Math.cos(L.rot), s = Math.sin(L.rot);
    const u = Math.abs(dx * c + dz * s) - L.w / 2;
    const v = Math.abs(-dx * s + dz * c) - L.d / 2;
    const inside = 1 - smooth(0, 0.8, Math.max(u, v));
    h = Math.max(h, L.h * inside);
  }
  return h;
}

/* ---------- surfaces ---------- */

const PATCHES = [
  { x: 240, z: 310, r: 100, s: 'sand' },
  { x: -140, z: 290, r: 58, s: 'mud' },
  { x: 80, z: -300, r: 50, s: 'mud' },
  { x: 300, z: -170, r: 62, s: 'gravel' },
  { x: -300, z: -190, r: 55, s: 'gravel' },
  { x: 40, z: 262, r: 34, s: 'mud' },
];

export class Terrain {
  constructor() {
    this.group = new THREE.Group();
    this.mesh = null;
    this._n = new THREE.Vector3();
  }

  heightAt(x, z) {
    // rolling base: a slow swell for the wide map plus the old fine rolls
    let h = 2.2 * Math.sin(x * 0.011) * Math.cos(z * 0.013)
      + 1.15 * Math.sin(x * 0.043) * Math.cos(z * 0.037)
      + 0.75 * Math.sin((x + z) * 0.019 + 1.3)
      + 0.35 * Math.sin(x * 0.11 + z * 0.07);

    const east = smooth(18, 34, x);
    if (east > 0) {
      h += east * (0.9 * Math.sin(z * 0.06 + x * 0.02) + 0.5 * Math.sin(z * 0.15));
    }
    for (const J of JUMPS) {
      if (J.k === 'table') h += table(x, z, J.x, J.z, J.rot, J.len, J.wid, J.h);
      else h += hump(x, z, J.x, J.z, J.rot, J.len, J.wid, J.h, J.sharp);
    }
    h += whoops(x, z);
    h += bowl(x, z, 140, 200, 46, 6.5);
    h += bowl(x, z, 300, 60, 58, 7.5);
    h += bowl(x, z, -260, -270, 52, 6.0);
    // urban plaza sits on a low concrete slab
    h = lerp(h, h + ledges(x, z) + 0.35, smooth(-24, -40, x) * smooth(-380, -350, x));
    // west plaza is flatter
    const west = smooth(-30, -55, x) * smooth(-390, -360, x);
    h = lerp(h, h * 0.35, west);

    // drag strip: flat asphalt, long enough for a full wheelie run
    const stripX = 1 - smooth(20, 27, Math.abs(x));
    const stripZ = 1 - smooth(340, 362, Math.abs(z));
    const strip = stripX * stripZ;
    h = lerp(h, 0, strip);

    // quarter pipes capping both ends of the strip: they rise away from the
    // centre (rot +-90deg turns the local u axis along z) and are not faded
    // with the strip, or the ramp would vanish where it should be tallest
    h += quarter(x, z, 0, -300, -Math.PI / 2, 20, 13, 7.5);
    h += quarter(x, z, 0, 300, Math.PI / 2, 20, 13, 7.5);

    // map edge berms
    const edge = Math.max(Math.abs(x), Math.abs(z));
    if (edge > 372) h += Math.pow(smooth(372, 400, edge), 2) * 12;
    return h;
  }

  normalAt(x, z, out = this._n) {
    const e = 0.6;
    const hx = this.heightAt(x + e, z) - this.heightAt(x - e, z);
    const hz = this.heightAt(x, z + e) - this.heightAt(x, z - e);
    return out.set(-hx, 2 * e, -hz).normalize();
  }

  slopePitch(x, z, heading = 0) {
    const e = 0.8;
    const fx = -Math.sin(heading), fz = -Math.cos(heading);
    const h1 = this.heightAt(x + fx * e, z + fz * e);
    const h0 = this.heightAt(x - fx * e, z - fz * e);
    return Math.atan2(h1 - h0, 2 * e);
  }

  surfaceAt(x, z) {
    for (const p of PATCHES) {
      if ((x - p.x) ** 2 + (z - p.z) ** 2 < p.r * p.r) return SURFACES[p.s];
    }
    const ax = Math.abs(x);
    if (ax < 20.2 && Math.abs(z) < 342) return SURFACES.asphalt;
    if (x < -26 && x > -372) return SURFACES.concrete;
    if (ax < 22) return SURFACES.dirt;
    if (x > 26) return SURFACES.dirt;
    return SURFACES.dirt;
  }

  surfaceId(x, z) {
    return this.surfaceAt(x, z).id;
  }

  collide(vehicle) {
    const lim = MAP_HALF - 6;
    const p = vehicle.pos;
    if (Math.abs(p.x) > lim) {
      p.x = Math.sign(p.x) * lim;
      vehicle.vel.x *= -0.25;
    }
    if (Math.abs(p.z) > lim) {
      p.z = Math.sign(p.z) * lim;
      vehicle.vel.z *= -0.25;
    }
  }

  /* ---------- visuals ---------- */

  build(scene) {
    const size = MAP_HALF * 2;
    const seg = 424;
    const geo = new THREE.PlaneGeometry(size, size, seg, seg);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const c = new THREE.Color();
    const surfColor = {};
    for (const k of SURFACE_ORDER) surfColor[SURFACES[k].id] = new THREE.Color(SURFACES[k].color);

    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const y = this.heightAt(x, z);
      pos.setY(i, y);
      const surf = this.surfaceAt(x, z);
      c.copy(surfColor[surf.id]);
      const n = 0.9 + 0.2 * Math.sin(x * 1.7 + z * 0.9) * Math.sin(z * 1.3 - x * 0.6);
      c.multiplyScalar(n);
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    geo.computeVertexNormals();
    // slope shading: darker on steep faces (uses the normals we just computed,
    // which saves four heightAt samples per vertex on the big map)
    const nrmAttr = geo.attributes.normal;
    for (let i = 0; i < pos.count; i++) {
      const k = 0.82 + 0.18 * nrmAttr.getY(i);
      colors[i * 3] *= k; colors[i * 3 + 1] *= k; colors[i * 3 + 2] *= k;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const groundTex = makeGroundTexture();
    const mat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      map: groundTex,
      roughness: 0.96,
      metalness: 0.02,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.receiveShadow = true;
    mesh.castShadow = false;
    this.group.add(mesh);
    this.mesh = mesh;

    // painted drag strip on top of the asphalt
    const stripTex = makeStripTexture();
    stripTex.repeat.set(1, 2.15);
    // 40 m: the paint stops exactly where the graded flat does (|x| = 20),
    // so the outer edge never floats over, or sinks under, the bank
    const strip = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 690),
      new THREE.MeshStandardMaterial({ map: stripTex, roughness: 0.72, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -2 })
    );
    strip.rotation.x = -Math.PI / 2;
    strip.position.y = 0.02;
    strip.receiveShadow = true;
    this.group.add(strip);

    // start/finish line
    const lineTex = makeStartTexture();
    const line = new THREE.Mesh(
      new THREE.PlaneGeometry(40, 4),
      new THREE.MeshStandardMaterial({ map: lineTex, roughness: 0.8, polygonOffset: true, polygonOffsetFactor: -3 })
    );
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.03, 6);
    this.group.add(line);

    if (scene) scene.add(this.group);
    return this.group;
  }
}

/* ---------- procedural textures ---------- */

function canvasTex(w, h, draw, repeat = 1) {
  const cv = document.createElement('canvas');
  cv.width = w; cv.height = h;
  draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 4;
  return t;
}

function makeGroundTexture() {
  return canvasTex(256, 256, (g, w, h) => {
    g.fillStyle = '#ffffff';
    g.fillRect(0, 0, w, h);
    const img = g.getImageData(0, 0, w, h);
    for (let i = 0; i < img.data.length; i += 4) {
      const v = 205 + Math.random() * 50;
      img.data[i] = v; img.data[i + 1] = v; img.data[i + 2] = v;
    }
    g.putImageData(img, 0, 0);
    g.globalAlpha = 0.18;
    for (let i = 0; i < 900; i++) {
      g.fillStyle = Math.random() > 0.5 ? '#6b5a45' : '#e8e2d4';
      const r = Math.random() * 2.2 + 0.4;
      g.beginPath();
      g.arc(Math.random() * w, Math.random() * h, r, 0, 7);
      g.fill();
    }
  }, 180);
}

function makeStripTexture() {
  return canvasTex(256, 512, (g, w, h) => {
    g.fillStyle = '#3a3c40';
    g.fillRect(0, 0, w, h);
    for (let i = 0; i < 5000; i++) {
      const v = 45 + Math.random() * 30;
      g.fillStyle = `rgb(${v},${v},${v + 2})`;
      g.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
    g.strokeStyle = 'rgba(230,225,200,0.75)';
    g.lineWidth = 3;
    g.setLineDash([26, 30]);
    for (const u of [0.25, 0.5, 0.75]) {
      g.beginPath(); g.moveTo(w * u, 0); g.lineTo(w * u, h); g.stroke();
    }
    g.setLineDash([]);
    g.lineWidth = 5;
    g.strokeStyle = 'rgba(235,235,235,0.5)';
    g.beginPath(); g.moveTo(8, 0); g.lineTo(8, h); g.stroke();
    g.beginPath(); g.moveTo(w - 8, 0); g.lineTo(w - 8, h); g.stroke();
  });
}

function makeStartTexture() {
  return canvasTex(256, 64, (g, w, h) => {
    g.fillStyle = '#26282b';
    g.fillRect(0, 0, w, h);
    const s = 16;
    for (let y = 0; y < h; y += s) {
      for (let x = 0; x < w; x += s) {
        g.fillStyle = ((x / s + y / s) % 2) ? '#f2f2f2' : '#1b1c1e';
        g.fillRect(x, y, s, s);
      }
    }
  });
}
