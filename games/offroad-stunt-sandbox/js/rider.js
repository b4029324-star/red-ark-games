import * as THREE from '../vendor/three.module.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);

function orient(mesh, a, b) {
  const d = b.clone().sub(a);
  const len = Math.max(0.001, d.length());
  mesh.position.copy(a).addScaledVector(d, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, d.normalize());
  // geometries are built at their real length, so only stretch along Y
  mesh.scale.set(1, len / (mesh.userData.baseLen || 1), 1);
}

/* A limb built at its real size: a lathe profile with rounded ends and a
   slight muscle bulge, so arms and legs read as organic rather than tubes. */
function limbGeometry(rTop, rBot, len, radial = 18) {
  const half = len * 0.5;
  const capT = Math.min(rTop, len * 0.4);
  const capB = Math.min(rBot, len * 0.4);
  const pts = [];
  const S = 7;
  for (let i = 0; i <= S; i++) {
    const a = (i / S) * Math.PI * 0.5;
    pts.push(new THREE.Vector2(Math.sin(a) * rBot, -half + capB * (1 - Math.cos(a))));
  }
  const B = 6;
  const shaft = len - capT - capB;
  for (let i = 1; i < B; i++) {
    const t = i / B;
    const bulge = 1 + Math.sin(t * Math.PI) * 0.07;
    pts.push(new THREE.Vector2((rBot + (rTop - rBot) * t) * bulge, -half + capB + shaft * t));
  }
  for (let i = 0; i <= S; i++) {
    const a = (i / S) * Math.PI * 0.5;
    pts.push(new THREE.Vector2(Math.cos(a) * rTop, half - capT + capT * Math.sin(a)));
  }
  return new THREE.LatheGeometry(pts, radial);
}


/* ---------- arms -------------------------------------------------------
   Not tubes: the upper arm carries a deltoid cap and a biceps belly, the
   forearm flares just below the elbow and tapers hard into the wrist, and
   every cross-section is an oval (rx > rz) like a real limb. Each end closes
   in a rounded cap that meets the shoulder and elbow joint balls. */
const ARM_PROFILE = {
  // [t, rx, rz, oz] with t = 0 at the shoulder / elbow end
  upper: [
    [0.00, 0.0500, 0.0480, 0.0000],
    [0.10, 0.0522, 0.0500, 0.0010],
    [0.30, 0.0505, 0.0472, 0.0030],
    [0.48, 0.0468, 0.0438, 0.0035],
    [0.68, 0.0418, 0.0392, 0.0020],
    [0.86, 0.0368, 0.0348, 0.0006],
    [1.00, 0.0338, 0.0322, 0.0000],
  ],
  fore: [
    [0.00, 0.0332, 0.0316, 0.0000],
    [0.12, 0.0378, 0.0312, 0.0010],
    [0.32, 0.0400, 0.0300, 0.0010],
    [0.55, 0.0372, 0.0272, 0.0006],
    [0.78, 0.0310, 0.0234, 0.0002],
    [0.92, 0.0268, 0.0206, 0.0000],
    [1.00, 0.0252, 0.0196, 0.0000],
  ],
};

function armProfileAt(prof, t) {
  let a = prof[0], b = prof[prof.length - 1];
  for (let i = 0; i < prof.length - 1; i++) {
    if (t >= prof[i][0] && t <= prof[i + 1][0]) { a = prof[i]; b = prof[i + 1]; break; }
  }
  const k = Math.min(1, Math.max(0, (t - a[0]) / ((b[0] - a[0]) || 1)));
  const e = k * k * (3 - 2 * k);
  return [a[1] + (b[1] - a[1]) * e, a[2] + (b[2] - a[2]) * e, a[3] + (b[3] - a[3]) * e];
}

/* Sweeps oval rings along +Y and closes both ends with a rounded cap. */
function tubeGeometry(rings, radial, uvScale) {
  const pos = [], uv = [], idx = [];
  const y0 = rings[0][0], y1 = rings[rings.length - 1][0];
  for (let r = 0; r < rings.length; r++) {
    const [y, rx, rz, oz] = rings[r];
    for (let j = 0; j < radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      pos.push(Math.cos(a) * rx, y, Math.sin(a) * rz + (oz || 0));
      uv.push(j / radial, ((y - y0) / (y1 - y0 || 1)) * (uvScale || 1));
    }
  }
  for (let r = 0; r < rings.length - 1; r++) {
    for (let j = 0; j < radial; j++) {
      const j2 = (j + 1) % radial;
      const a = r * radial + j, b = r * radial + j2;
      const c = (r + 1) * radial + j, d = (r + 1) * radial + j2;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

function armGeometry(kind, len, radial = 22) {
  const prof = ARM_PROFILE[kind];
  const half = len * 0.5;
  const [r0x, r0z, o0] = armProfileAt(prof, 0);
  const [r1x, r1z, o1] = armProfileAt(prof, 1);
  const capA = Math.min(r0z * 0.85, len * 0.15);
  const capB = Math.min(r1z * 0.85, len * 0.15);
  const rings = [];
  for (let i = 4; i >= 1; i--) {
    const a = (i / 4) * Math.PI * 0.5;
    const s = Math.cos(a);
    rings.push([-half + capA * (1 - Math.sin(a)), r0x * s, r0z * s, o0]);
  }
  const yA = -half + capA, yB = half - capB;
  const N = 24;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const [rx, rz, oz] = armProfileAt(prof, t);
    rings.push([yA + (yB - yA) * t, rx, rz, oz]);
  }
  for (let i = 1; i <= 4; i++) {
    const a = (i / 4) * Math.PI * 0.5;
    const s = Math.cos(a);
    rings.push([yB + capB * Math.sin(a), r1x * s, r1z * s, o1]);
  }
  return tubeGeometry(rings, radial, 1);
}

/* ---------- hands ------------------------------------------------------
   A palm that is a rounded slab rather than a squashed ball, a thenar and a
   heel pad, four three-joint fingers and a two-joint thumb, all posed in the
   grip and merged into one geometry so the detail costs a single draw call. */
const PALM_ROWS = [
  // [y, half-width, half-thickness]
  [0.000, 0.0232, 0.0132],
  [0.010, 0.0288, 0.0158],
  [0.024, 0.0338, 0.0170],
  [0.038, 0.0360, 0.0158],
  [0.050, 0.0326, 0.0136],
];

function palmGeometry() {
  const radial = 22, p = 0.68;
  const pos = [], uv = [], idx = [];
  const ring = (y, w, d, cup) => {
    for (let j = 0; j < radial; j++) {
      const a = (j / radial) * Math.PI * 2;
      const cx = Math.cos(a), sz = Math.sin(a);
      pos.push(Math.sign(cx) * Math.pow(Math.abs(cx), p) * w, y,
        Math.sign(sz) * Math.pow(Math.abs(sz), p) * d + cup);
      uv.push(j / radial, y / 0.05);
    }
  };
  ring(-0.006, 0.0165, 0.0092, 0);
  for (const [y, w, d] of PALM_ROWS) ring(y, w, d, 0.0016 * Math.sin((y / 0.05) * Math.PI));
  ring(0.055, 0.0185, 0.0096, 0);
  for (let r = 0; r < 6; r++) {
    for (let j = 0; j < radial; j++) {
      const j2 = (j + 1) % radial;
      const a = r * radial + j, b = r * radial + j2;
      const c = (r + 1) * radial + j, d = (r + 1) * radial + j2;
      idx.push(a, c, b, b, c, d);
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  return geo;
}

/* finger proportions: index, middle, ring, little (thumb-side first) */
const DIGITS = [
  { x: 0.0248, len: 0.0430, r: 0.0081 },
  { x: 0.0082, len: 0.0462, r: 0.0084 },
  { x: -0.0084, len: 0.0434, r: 0.0080 },
  { x: -0.0242, len: 0.0362, r: 0.0072 },
];
const PHALANX = [0.44, 0.32, 0.24];
const CURL = [0.62, 1.02, 0.88];
const JOINT_BALL = new THREE.SphereGeometry(1, 8, 6);

function mat4(x, y, z, rx, ry, rz) {
  return new THREE.Matrix4().compose(
    new THREE.Vector3(x, y, z),
    new THREE.Quaternion().setFromEuler(new THREE.Euler(rx || 0, ry || 0, rz || 0)),
    new THREE.Vector3(1, 1, 1));
}

/* one digit: three tapered phalanges with a knuckle at each joint */
function addDigit(parts, m, base, len, r, curl) {
  let M = base;
  for (let k = 0; k < 3; k++) {
    const L = len * PHALANX[k];
    const r0 = r * (1 - k * 0.1), r1 = r * (1 - (k + 1) * 0.1);
    parts.push(limbGeometry(r0, r1, L, 8).applyMatrix4(
      M.clone().multiply(mat4(0, L * 0.5, 0))));
    const ball = JOINT_BALL.clone()
      .scale(r1 * 1.14, r1 * 1.02, r1 * 1.14)
      .applyMatrix4(M.clone().multiply(mat4(0, L, 0)));
    parts.push(ball);
    M = M.clone().multiply(mat4(0, L, 0, curl[k]));
  }
}

function handGeometry(mirror) {
  const m = mirror ? -1 : 1;
  const parts = [];
  parts.push(palmGeometry());
  // thenar (thumb) pad and the heel of the hand, so the palm is not a slab
  parts.push(new THREE.SphereGeometry(1, 12, 10).scale(0.0125, 0.019, 0.0105)
    .translate(0.0225 * m, 0.014, 0.0035));
  parts.push(new THREE.SphereGeometry(1, 12, 10).scale(0.0135, 0.017, 0.0095)
    .translate(-0.0205 * m, 0.010, 0.002));
  // wrist cuff under the glove
  parts.push(new THREE.CylinderGeometry(0.0242, 0.0262, 0.020, 18).scale(1, 1, 0.78).translate(0, -0.003, 0));

  for (let f = 0; f < 4; f++) {
    const d = DIGITS[f];
    const spread = (f - 1.5) * 0.055 * m;
    const base = mat4(d.x * m, 0.0495 - Math.abs(f - 1.4) * 0.0016, 0.0035, CURL[0], 0, spread);
    addDigit(parts, m, base, d.len, d.r, CURL);
  }
  // thumb: metacarpal out of the palm, then two phalanges across the grip
  let T = mat4(0.0248 * m, 0.0185, 0.0075, 0.72, 0.42 * m, -0.52 * m);
  const tSeg = [[0.0265, 0.0092, 0.0079], [0.0205, 0.0079, 0.0070]];
  for (let k = 0; k < 2; k++) {
    const [L, r0, r1] = tSeg[k];
    parts.push(limbGeometry(r0, r1, L, 8).applyMatrix4(T.clone().multiply(mat4(0, L * 0.5, 0))));
    parts.push(JOINT_BALL.clone().scale(r1 * 1.16, r1 * 1.04, r1 * 1.16)
      .applyMatrix4(T.clone().multiply(mat4(0, L, 0))));
    T = T.clone().multiply(mat4(0, L, 0, 0.55));
  }

  const geo = mergeGeometries(parts.map((g) => g.index ? g.toNonIndexed() : g), false);
  geo.translate(0, -0.026, 0);
  return geo;
}

/* knuckle guard + wrist strap, in the trim colour */
function handTrimGeometry(mirror) {
  const m = mirror ? -1 : 1;
  const parts = [];
  for (let k = 0; k < 4; k++) {
    const d = DIGITS[k];
    parts.push(new THREE.BoxGeometry(0.0125, 0.0135, 0.0075)
      .translate(d.x * m, 0.0455, -0.0125));
  }
  parts.push(new THREE.BoxGeometry(0.032, 0.012, 0.030).translate(0, 0.0495, -0.0075));
  parts.push(new THREE.CylinderGeometry(0.0268, 0.0268, 0.0085, 18).scale(1, 1, 0.8).translate(0, 0.001, 0));
  const geo = mergeGeometries(parts.map((g) => g.toNonIndexed()), false);
  geo.translate(0, -0.026, 0);
  return geo;
}

/* Torso: waist, chest and shoulder taper, height 0.6 (see TORSO_BASE).
   Squashed in Z afterwards - real chests are wider than they are deep. */
function torsoGeometry() {
  const prof = [
    [0.0, -0.30], [0.088, -0.292], [0.122, -0.252], [0.134, -0.165],
    [0.127, -0.06], [0.138, 0.04], [0.158, 0.125], [0.166, 0.18],
    [0.147, 0.232], [0.108, 0.268], [0.058, 0.29], [0.0, 0.30],
  ];
  const geo = new THREE.LatheGeometry(prof.map(([x, y]) => new THREE.Vector2(x, y)), 24);
  geo.scale(1, 1, 0.72);
  return geo;
}

/* Fine procedural grain: multiplied over the material colour, so the garment
   colour still comes from the gear but reads as cloth/leather, not plastic. */
function grainTexture(kind) {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  g.fillStyle = '#f4f4f4';
  g.fillRect(0, 0, 128, 128);
  if (kind === 'leather') {
    for (let i = 0; i < 2400; i++) {
      const a = 0.06 + Math.random() * 0.12;
      g.fillStyle = Math.random() > 0.5 ? `rgba(0,0,0,${a})` : `rgba(255,255,255,${a})`;
      g.fillRect(Math.random() * 128, Math.random() * 128, 2.4, 1.5);
    }
  } else {
    for (let y = 0; y < 128; y += 2) {
      for (let x = 0; x < 128; x += 2) {
        const v = 232 + Math.floor(Math.random() * 23);
        g.fillStyle = `rgb(${v},${v},${v})`;
        g.fillRect(x, y, 2, 2);
      }
    }
    g.strokeStyle = 'rgba(0,0,0,0.06)';
    g.lineWidth = 1;
    for (let x = 0; x < 128; x += 4) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, 128); g.stroke(); }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

/* Soft creases for cloth: a mid-grey bump map, so the jersey and pants catch
   the light along folds instead of reading as a smooth painted tube. */
function foldTexture() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 256;
  const g = cv.getContext('2d');
  g.fillStyle = '#808080';
  g.fillRect(0, 0, 256, 256);
  // vertical creases where the cloth gathers
  for (let i = 0; i < 26; i++) {
    const x = Math.random() * 256;
    const w = 3 + Math.random() * 9;
    const grad = g.createLinearGradient(x - w, 0, x + w, 0);
    grad.addColorStop(0, 'rgba(128,128,128,0)');
    grad.addColorStop(0.5, Math.random() > 0.5 ? 'rgba(196,196,196,0.55)' : 'rgba(58,58,58,0.55)');
    grad.addColorStop(1, 'rgba(128,128,128,0)');
    g.fillStyle = grad;
    g.beginPath();
    g.moveTo(x - w, 0);
    for (let y = 0; y <= 256; y += 16) g.lineTo(x - w + Math.sin(y * 0.05 + i) * 6, y);
    for (let y = 256; y >= 0; y -= 16) g.lineTo(x + w + Math.sin(y * 0.05 + i) * 6, y);
    g.closePath();
    g.fill();
  }
  // diagonal tension wrinkles
  g.strokeStyle = 'rgba(70,70,70,0.3)';
  g.lineWidth = 1.4;
  for (let i = 0; i < 14; i++) {
    g.beginPath();
    const y0 = Math.random() * 256;
    g.moveTo(0, y0);
    g.bezierCurveTo(80, y0 + 18, 170, y0 - 22, 256, y0 + 6);
    g.stroke();
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/* Helmet shell: a sphere pushed into a real lid profile — the sides tuck in
   under the ears, the occiput swells at the back, the crown flattens and the
   brow juts slightly over the eye port. Front is -Z. */
function helmetShellGeometry() {
  const geo = new THREE.SphereGeometry(0.125, 34, 24);
  const p = geo.attributes.position;
  const v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    const t = v.y / 0.125; // -1 base .. +1 crown
    // taper: the shell narrows towards the jaw and closes in at the crown
    const taper = t < 0 ? 1 - 0.11 * Math.pow(-t, 1.4) : 1 - 0.05 * t * t;
    v.x *= taper;
    v.z *= taper;
    if (v.z > 0) v.z *= 1 + 0.09 * Math.max(0, 1 - Math.abs(t) * 1.2); // occiput
    if (v.z < 0 && t > 0.05 && t < 0.5) v.z -= 0.006; // brow
    if (t > 0.7) v.y *= 1 - (t - 0.7) * 0.22; // flattened crown
    p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
}

/* Motocross boot, in two hinged pieces the way a real boot works: the foot
   shell (sole, toe, ankle collar) built in its own frame with +Y running
   ankle -> toe, and the cuff that wraps the lower shin, built ankle -> knee.
   Body and dark plastic trim are merged separately, one draw call each. */
function placeGeo(list, geo, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0) {
  const g2 = geo.clone();
  if (sx !== 1 || sy !== 1 || sz !== 1) g2.scale(sx, sy, sz);
  if (rx) g2.rotateX(rx);
  g2.translate(x, y, z);
  list.push(g2);
}

function bootGeometry() {
  const body = [], trim = [];
  // ankle collar: a short flare the shaft hinges out of
  const collar = new THREE.LatheGeometry([
    new THREE.Vector2(0.001, -0.062),
    new THREE.Vector2(0.06, -0.06),
    new THREE.Vector2(0.063, -0.04),
    new THREE.Vector2(0.058, -0.01),
    new THREE.Vector2(0.001, -0.008),
  ], 18);
  placeGeo(body, collar, 0, 0, 0);
  placeGeo(body, new THREE.SphereGeometry(1, 16, 12), 0, 0.004, 0, 0.052, 0.056, 0.058);
  placeGeo(body, new THREE.SphereGeometry(1, 20, 14), 0, 0.03, 0.004, 0.0475, 0.0725, 0.043);
  placeGeo(body, new THREE.SphereGeometry(1, 16, 12), 0, 0.078, -0.002, 0.037, 0.027, 0.032);
  // sole plate, heel block and toe lip
  placeGeo(trim, new THREE.BoxGeometry(0.096, 0.185, 0.02), 0, 0.015, -0.044);
  placeGeo(trim, new THREE.BoxGeometry(0.08, 0.05, 0.03), 0, -0.05, -0.042);
  placeGeo(trim, new THREE.BoxGeometry(0.09, 0.028, 0.016), 0, 0.098, -0.042);
  // ankle strap
  placeGeo(trim, new THREE.TorusGeometry(0.06, 0.008, 6, 20), 0, -0.028, 0.002, 1, 1, 0.94, Math.PI / 2);
  return { body: mergeGeometries(body), trim: mergeGeometries(trim) };
}

/* Boot cuff, local +Y = ankle -> knee, front of the shin at -Z. The shell is
   centred on the origin like every other oriented part, so `orient` can place
   its middle at the ankle-to-cuff midpoint. */
function bootShaftGeometry() {
  const body = [], trim = [];
  const shaft = new THREE.LatheGeometry([
    new THREE.Vector2(0.001, -0.101),
    new THREE.Vector2(0.062, -0.099),
    new THREE.Vector2(0.068, -0.071),
    new THREE.Vector2(0.072, -0.021),
    new THREE.Vector2(0.075, 0.049),
    new THREE.Vector2(0.077, 0.095),
    new THREE.Vector2(0.07, 0.101),
    new THREE.Vector2(0.001, 0.101),
  ], 18);
  placeGeo(body, shaft, 0, 0, 0);
  // three buckle straps with their buckles, and the shin plate
  const ys = [-0.061, -0.001, 0.059];
  for (let i = 0; i < 3; i++) {
    const y = ys[i];
    const r = 0.069 + i * 0.0022;
    placeGeo(trim, new THREE.TorusGeometry(r, 0.008, 6, 20), 0, y, 0, 1, 1, 0.95, Math.PI / 2);
    placeGeo(trim, new THREE.BoxGeometry(0.03, 0.022, 0.014), 0.045, y, -0.055);
  }
  placeGeo(trim, new THREE.CylinderGeometry(0.074, 0.078, 0.16, 14, 1, true, Math.PI - 0.8, 1.6), 0, -0.001, 0);
  return { body: mergeGeometries(body), trim: mergeGeometries(trim) };
}

function buildBoot() {
  const grp = new THREE.Group();
  const geo = bootGeometry();
  const body = new THREE.Mesh(geo.body, null);
  const trim = new THREE.Mesh(geo.trim, null);
  for (const m of [body, trim]) { m.castShadow = true; grp.add(m); }
  grp.userData.body = body;
  grp.userData.trim = trim;
  grp.userData.baseLen = 0.112;
  return grp;
}

function buildBootShaft() {
  const grp = new THREE.Group();
  const geo = bootShaftGeometry();
  const body = new THREE.Mesh(geo.body, null);
  const trim = new THREE.Mesh(geo.trim, null);
  for (const m of [body, trim]) { m.castShadow = true; grp.add(m); }
  grp.userData.body = body;
  grp.userData.trim = trim;
  grp.userData.baseLen = 0.2;
  return grp;
}


/* Hair sits a shade or two off the skin tone, the way a real scalp does. */
function hairColor(skin) {
  const hsl = {};
  new THREE.Color(skin).getHSL(hsl);
  const l = Math.max(0.05, Math.min(0.26, hsl.l * 0.3));
  return new THREE.Color().setHSL(0.075, 0.42, l).getStyle();
}

/* The shell is 0.6 tall but is fitted to the hip->chest span (0.42) so it
   still reaches the shoulders, as the capsule it replaces did. */
const TORSO_BASE = 0.42;

/* head shell ellipsoid: every head attachment is offset along this shape */
const SHELL = [0.92, 1.02, 1.1];

/* Hand: one merged glove mesh (palm, pads, four three-joint fingers and a
   thumb curled into the grip) plus a merged trim mesh for the knuckle guard
   and wrist strap. Local +Y runs wrist -> knuckles, +Z is the palm side. */
function buildHand(mirror) {
  const grp = new THREE.Group();
  const glove = new THREE.Mesh(handGeometry(mirror), null);
  glove.castShadow = true;
  grp.add(glove);
  const trim = new THREE.Mesh(handTrimGeometry(mirror), null);
  trim.castShadow = true;
  grp.add(trim);
  grp.userData.glove = glove;
  grp.userData.trim = trim;
  grp.userData.baseLen = 0.092;
  return grp;
}

/* two-bone IK: returns the middle joint position */
function solveIK(root, target, l1, l2, pole) {
  const dir = target.clone().sub(root);
  let dist = dir.length();
  const maxReach = (l1 + l2) * 0.999;
  if (dist > maxReach) {
    dir.multiplyScalar(maxReach / dist);
    dist = maxReach;
  }
  if (dist < 1e-4) dist = 1e-4;
  dir.normalize();
  const a = (l1 * l1 - l2 * l2 + dist * dist) / (2 * dist);
  const h = Math.sqrt(Math.max(0, l1 * l1 - a * a));
  const p = pole.clone().sub(dir.clone().multiplyScalar(pole.dot(dir))).normalize();
  return root.clone().addScaledVector(dir, a).addScaledVector(p, h);
}

/* ---------- skin + tattoo texture ---------- */

export function makeSkinTexture(skin, tattoo, coverage) {
  const cv = document.createElement('canvas');
  cv.width = 256; cv.height = 256;
  const g = cv.getContext('2d');
  g.fillStyle = skin;
  g.fillRect(0, 0, 256, 256);
  // subtle skin shading
  for (let i = 0; i < 400; i++) {
    g.globalAlpha = 0.05;
    g.fillStyle = Math.random() > 0.5 ? '#000' : '#fff';
    g.beginPath();
    g.arc(Math.random() * 256, Math.random() * 256, Math.random() * 6 + 1, 0, 7);
    g.fill();
  }
  g.globalAlpha = 1;
  if (!tattoo || tattoo === 'none') return new THREE.CanvasTexture(cv);

  g.strokeStyle = 'rgba(24,22,30,0.86)';
  g.fillStyle = 'rgba(24,22,30,0.86)';
  const rows = coverage === 'full' ? 256 : coverage === 'half' ? 128 : 56;
  const y0 = coverage === 'band' ? 180 : 0;

  if (tattoo === 'tribal') {
    g.lineWidth = 7;
    for (let y = y0; y < rows; y += 34) {
      g.beginPath();
      for (let x = 0; x <= 256; x += 8) {
        const yy = y + Math.sin((x / 256) * Math.PI * 3 + y) * 13;
        x === 0 ? g.moveTo(x, yy) : g.lineTo(x, yy);
      }
      g.stroke();
    }
  } else if (tattoo === 'geometric') {
    g.lineWidth = 3;
    for (let y = y0; y < rows; y += 32) {
      for (let x = 0; x < 256; x += 32) {
        g.beginPath();
        g.moveTo(x + 16, y + 3); g.lineTo(x + 29, y + 29); g.lineTo(x + 3, y + 29); g.closePath();
        g.stroke();
        g.beginPath(); g.arc(x + 16, y + 20, 3.4, 0, 7); g.fill();
      }
    }
  } else if (tattoo === 'traditional') {
    for (let y = y0 + 20; y < rows; y += 52) {
      for (let x = 22; x < 256; x += 62) {
        g.lineWidth = 3;
        g.beginPath(); g.arc(x, y, 15, 0, 7); g.stroke();
        for (let k = 0; k < 8; k++) {
          const a = (k / 8) * Math.PI * 2;
          g.beginPath();
          g.moveTo(x + Math.cos(a) * 15, y + Math.sin(a) * 15);
          g.lineTo(x + Math.cos(a) * 26, y + Math.sin(a) * 26);
          g.stroke();
        }
        g.beginPath(); g.arc(x, y, 4, 0, 7); g.fill();
      }
    }
  } else {
    // sleeve: dense swirls
    g.lineWidth = 4;
    for (let y = y0; y < rows; y += 20) {
      for (let x = 0; x < 256; x += 40) {
        g.beginPath();
        g.arc(x + 20, y, 13, 0.3, Math.PI * 1.7);
        g.stroke();
        g.beginPath();
        g.arc(x, y + 10, 7, 0, Math.PI * 1.4);
        g.stroke();
      }
    }
  }
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  return tex;
}

/* ---------- rider ---------- */

export class RiderModel {
  constructor() {
    this.group = new THREE.Group();
    this.pose = { name: null, t: 0 };
    this.ragdoll = null;
    this.gear = null;
    this._build();
  }

  _build() {
    const g = this.group;
    const cloth = grainTexture('fabric');
    const leather = grainTexture('leather');
    const folds = foldTexture();
    // physical materials: a thin clearcoat for skin, sheen for the woven
    // jersey and pants so cloth does not read as painted plastic
    this.skinMat = new THREE.MeshPhysicalMaterial({
      color: '#c68b63', roughness: 0.55, metalness: 0,
      clearcoat: 0.12, clearcoatRoughness: 0.62,
    });
    this.jerseyMat = new THREE.MeshPhysicalMaterial({
      color: '#2a4bd8', roughness: 0.88, map: cloth,
      bumpMap: folds, bumpScale: 0.007,
      sheen: 0.5, sheenRoughness: 0.75, sheenColor: new THREE.Color('#93a6c8'),
    });
    this.pantsMat = new THREE.MeshPhysicalMaterial({
      color: '#20242c', roughness: 0.86, map: cloth,
      bumpMap: folds, bumpScale: 0.009,
      sheen: 0.35, sheenRoughness: 0.8, sheenColor: new THREE.Color('#5d6675'),
    });
    this.cuffMat = new THREE.MeshPhysicalMaterial({
      color: '#1d3494', roughness: 0.9, map: cloth,
      bumpMap: folds, bumpScale: 0.006,
      sheen: 0.5, sheenRoughness: 0.75, sheenColor: new THREE.Color('#93a6c8'),
    });
    this.bootMat = new THREE.MeshStandardMaterial({ color: '#141518', roughness: 0.52, map: leather });
    this.gloveMat = new THREE.MeshPhysicalMaterial({
      color: '#1b1d22', roughness: 0.5, map: leather,
      sheen: 0.25, sheenRoughness: 0.6, sheenColor: new THREE.Color('#3a3f47'),
    });
    this.helmetMat = new THREE.MeshStandardMaterial({ color: '#f2f2f2', roughness: 0.3, metalness: 0.08, side: THREE.DoubleSide });
    this.visorMat = new THREE.MeshStandardMaterial({ color: '#0b0c10', roughness: 0.15, metalness: 0.6 });
    this.lensMat = new THREE.MeshStandardMaterial({ color: '#ff8a1e', roughness: 0.1, metalness: 0.5, transparent: true, opacity: 0.85 });
    this.trimMat = new THREE.MeshStandardMaterial({ color: '#23262b', roughness: 0.72 });
    this.mouthMat = new THREE.MeshStandardMaterial({ color: '#6d3a33', roughness: 0.8 });
    this.hairMat = new THREE.MeshStandardMaterial({ color: '#2a1c14', roughness: 0.95 });
    this.eyeMat = new THREE.MeshStandardMaterial({ color: '#1c1310', roughness: 0.22, metalness: 0.05 });
    this.eyeWhiteMat = new THREE.MeshStandardMaterial({ color: '#e9e4dc', roughness: 0.16, metalness: 0 });
    this.irisMat = new THREE.MeshStandardMaterial({ color: '#3a2418', roughness: 0.18 });
    this.pupilMat = new THREE.MeshStandardMaterial({ color: '#08090b', roughness: 0.08 });
    this.lipMat = new THREE.MeshStandardMaterial({ color: '#9a5b4c', roughness: 0.5 });
    this.gloveTrimMat = new THREE.MeshStandardMaterial({ color: '#0c0d10', roughness: 0.42 });
    this.beardMat = new THREE.MeshStandardMaterial({ color: '#2a1c14', roughness: 0.95, transparent: true, opacity: 0.9 });

    const limb = (mat, rTop, rBot, len, radial) => {
      const m = new THREE.Mesh(limbGeometry(rTop, rBot, len, radial), mat);
      m.userData.baseLen = len;
      m.castShadow = true;
      return m;
    };

    this.torso = new THREE.Mesh(torsoGeometry(), this.jerseyMat);
    this.torso.userData.baseLen = TORSO_BASE;
    this.torso.castShadow = true;
    g.add(this.torso);

    const pelvisGeo = new THREE.CapsuleGeometry(0.132, 0.09, 8, 20);
    pelvisGeo.scale(1, 1, 0.8);
    this.pelvis = new THREE.Mesh(pelvisGeo, this.pantsMat);
    this.pelvis.castShadow = true;
    g.add(this.pelvis);

    this.neck = new THREE.Mesh(limbGeometry(0.054, 0.07, 0.27, 16), this.skinMat);
    this.neck.userData.baseLen = 0.27;
    this.neck.castShadow = true;
    g.add(this.neck);

    // trapezius: fills the neck-to-shoulder slope so the head is not a ball
    // dropped on a barrel
    this.trap = [new THREE.Mesh(limbGeometry(0.052, 0.04, 0.24, 14), this.jerseyMat),
      new THREE.Mesh(limbGeometry(0.052, 0.04, 0.24, 14), this.jerseyMat)];
    for (const t of this.trap) { t.userData.baseLen = 0.24; t.castShadow = true; g.add(t); }

    this.deltoid = [new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 10), this.jerseyMat),
      new THREE.Mesh(new THREE.SphereGeometry(0.058, 14, 10), this.jerseyMat)];
    for (const d of this.deltoid) { d.castShadow = true; g.add(d); }

    this.head = new THREE.Group();
    // shell ellipsoid: every head attachment is offset along this shape
    const ball = (r, ws, hs, ps, pl, ts, tl) => new THREE.SphereGeometry(
      r, ws, hs, ps || 0, pl === undefined ? Math.PI * 2 : pl, ts || 0, tl === undefined ? Math.PI : tl);
    const skull = new THREE.Mesh(helmetShellGeometry(), this.helmetMat);
    skull.scale.set(SHELL[0], SHELL[1], SHELL[2]);
    skull.castShadow = true;
    this.skull = skull;
    this.head.add(skull);
    // chin bar: forward mass at the jaw so the helmet profile is ovoid, not a ball
    this.chin = new THREE.Mesh(ball(0.1, 22, 14), this.helmetMat);
    this.chin.scale.set(0.68, 0.64, 0.8);
    this.chin.position.set(0, -0.052, -0.056);
    this.chin.castShadow = true;
    this.head.add(this.chin);
    this.chinVent = new THREE.Mesh(ball(0.03, 12, 8), this.trimMat);
    this.chinVent.scale.set(1.6, 0.85, 0.7);
    this.chinVent.position.set(0, -0.046, -0.125);
    this.head.add(this.chinVent);
    // crown scoop and side vents: the dark openings every real lid has
    this.crownVent = new THREE.Mesh(ball(0.026, 12, 8), this.trimMat);
    this.crownVent.scale.set(0.9, 0.34, 1.9);
    this.crownVent.position.set(0, 0.118, -0.006);
    this.head.add(this.crownVent);
    this.sideVents = [new THREE.Mesh(ball(0.02, 10, 8), this.trimMat), new THREE.Mesh(ball(0.02, 10, 8), this.trimMat)];
    for (let i = 0; i < 2; i++) {
      const sv = this.sideVents[i];
      sv.scale.set(0.4, 0.55, 1.5);
      sv.position.set(i === 0 ? -0.111 : 0.111, 0.006, 0.012);
      this.head.add(sv);
    }
    // eye port: a sphere sector sitting a few mm proud of the shell
    this.visor = new THREE.Mesh(ball(0.131, 26, 8, Math.PI * 1.5 - 1.02, 2.04, 1.02, 0.6), this.visorMat);
    this.visor.scale.set(SHELL[0], SHELL[1], SHELL[2]);
    this.head.add(this.visor);
    // peak: a flat sector plate at the brow, sized just wider than the shell
    const peakGeo = new THREE.CircleGeometry(0.16, 18, Math.PI * 1.5 - 0.75, 1.5);
    peakGeo.rotateX(Math.PI / 2);
    this.peak = new THREE.Mesh(peakGeo, this.helmetMat);
    this.peak.position.set(0, 0.072, 0);
    this.peak.rotation.x = -0.16;
    this.peak.castShadow = true;
    this.head.add(this.peak);
    // padded rim under the jaw, the way a real helmet closes around the head
    this.roll = new THREE.Mesh(new THREE.TorusGeometry(0.098, 0.027, 8, 22), this.trimMat);
    this.roll.rotation.x = Math.PI / 2;
    this.roll.scale.set(1, 1.1, 1);
    this.roll.position.set(0, -0.082, 0.008);
    this.head.add(this.roll);
    this.goggles = new THREE.Group();
    const strap = new THREE.Mesh(new THREE.CylinderGeometry(0.134, 0.134, 0.045, 24, 1, true), this.gloveMat);
    strap.scale.set(1, 1, 1.02);
    this.goggles.add(strap);
    const lens = new THREE.Mesh(ball(0.134, 24, 8, Math.PI * 1.5 - 0.8, 1.6, 1.12, 0.4), this.lensMat);
    lens.scale.set(SHELL[0], SHELL[1], SHELL[2]);
    lens.position.set(0, 0.002, 0.002);
    this.goggles.add(lens);
    this.head.add(this.goggles);
    // face shell: every feature below is placed on this ellipsoid, so nothing
    // floats off the cheek or sinks under the skin
    const FACE = { cy: -0.032, cz: -0.022, a: 0.105 * 0.84, b: 0.105 * 0.96, c: 0.105 * 0.98 };
    const faceZ = (x, y) => {
      const nx = x / FACE.a;
      const ny = (y - FACE.cy) / FACE.b;
      const k = 1 - nx * nx - ny * ny;
      return k > 0 ? FACE.cz - FACE.c * Math.sqrt(k) : FACE.cz;
    };
    const faceN = (x, y, out) => {
      const nz = (faceZ(x, y) - FACE.cz) / (FACE.c * FACE.c);
      return out.set(x / (FACE.a * FACE.a), (y - FACE.cy) / (FACE.b * FACE.b), nz).normalize();
    };
    this.face = new THREE.Mesh(ball(0.105, 20, 16), this.skinMat);
    this.face.scale.set(0.84, 0.96, 0.98);
    this.face.position.set(0, FACE.cy, FACE.cz);
    this.head.add(this.face);
    this.nose = new THREE.Mesh(ball(0.021, 12, 10), this.skinMat);
    this.nose.scale.set(0.8, 0.95, 1.4);
    this.nose.position.set(0, -0.048, faceZ(0, -0.048) + 0.0174);
    this.head.add(this.nose);
    this.ears = [new THREE.Mesh(ball(0.031, 12, 10), this.skinMat),
      new THREE.Mesh(ball(0.031, 12, 10), this.skinMat)];
    for (let i = 0; i < 2; i++) {
      const e = this.ears[i];
      e.scale.set(0.36, 1, 0.8);
      e.position.set(i === 0 ? -0.096 : 0.096, -0.008, -0.004);
      this.head.add(e);
    }
    // mouth: two lips with a shadow line between them
    this.mouth = new THREE.Mesh(ball(0.02, 12, 8), this.mouthMat);
    this.mouth.scale.set(1.3, 0.1, 0.35);
    this.mouth.position.set(0, -0.082, faceZ(0, -0.082) + 0.0025);
    this.head.add(this.mouth);
    this.lips = [new THREE.Mesh(ball(0.017, 12, 8), this.lipMat), new THREE.Mesh(ball(0.016, 12, 8), this.lipMat)];
    for (let i = 0; i < 2; i++) {
      const l = this.lips[i];
      l.scale.set(1.32, 0.4, 0.5);
      // the lower lip sits proud of the chin sphere, or the jaw swallows it
      l.position.set(0, i === 0 ? -0.075 : -0.09, faceZ(0, i === 0 ? -0.075 : -0.09) + (i === 0 ? 0.0045 : 0));
      this.head.add(l);
    }
    // cheekbones and jaw: the structure that keeps a face from reading as an egg
    this.cheeks = [new THREE.Mesh(ball(0.032, 12, 10), this.skinMat), new THREE.Mesh(ball(0.032, 12, 10), this.skinMat)];
    for (let i = 0; i < 2; i++) {
      const cx = i === 0 ? -0.049 : 0.049;
      const c = this.cheeks[i];
      c.scale.set(1, 0.78, 0.6);
      c.position.set(cx, -0.05, faceZ(cx, -0.05) + 0.0152);
      this.head.add(c);
    }
    this.jaw = new THREE.Mesh(ball(0.045, 14, 10), this.skinMat);
    this.jaw.scale.set(1.1, 0.66, 0.8);
    this.jaw.position.set(0, -0.088, faceZ(0, -0.088) + 0.032);
    this.head.add(this.jaw);
    // eyes: flat layered decals lying on the skin, so they stay readable from
    // the front without a bulging eyeball poking through the cheek
    this.eyes = [];
    this.eyeGroups = [];
    this.brows = [new THREE.Mesh(ball(0.016, 10, 8), this.hairMat), new THREE.Mesh(ball(0.016, 10, 8), this.hairMat)];
    const eyeN = new THREE.Vector3();
    for (let i = 0; i < 2; i++) {
      const sx = i === 0 ? -1 : 1;
      const ex = sx * 0.036;
      const ey = 0.002;
      const grp = new THREE.Group();
      faceN(ex, ey, eyeN);
      grp.position.set(ex + eyeN.x * 0.0005, ey + eyeN.y * 0.0005, faceZ(ex, ey) + eyeN.z * 0.0005);
      grp.lookAt(grp.position.x + eyeN.x, grp.position.y + eyeN.y, grp.position.z + eyeN.z);
      const lash = new THREE.Mesh(new THREE.CircleGeometry(0.0148, 18), this.pupilMat);
      lash.scale.set(1, 0.62, 1);
      lash.position.z = 0.0001;
      grp.add(lash);
      const sclera = new THREE.Mesh(new THREE.CircleGeometry(0.0135, 18), this.eyeWhiteMat);
      sclera.scale.set(1, 0.6, 1);
      sclera.position.z = 0.00025;
      grp.add(sclera);
      const iris = new THREE.Mesh(new THREE.CircleGeometry(0.0062, 16), this.irisMat);
      iris.position.z = 0.0004;
      grp.add(iris);
      const pupil = new THREE.Mesh(new THREE.CircleGeometry(0.0028, 12), this.pupilMat);
      pupil.position.z = 0.00055;
      grp.add(pupil);
      const glint = new THREE.Mesh(new THREE.CircleGeometry(0.0011, 8), this.eyeWhiteMat);
      glint.position.set(-0.002, 0.002, 0.0007);
      grp.add(glint);
      // eyelids: shallow skin hoods that close over the top and bottom of the
      // eyeball, so the eye sits in a socket instead of being a pasted disc
      const lidGeo = ball(0.0139, 16, 6, 0, Math.PI * 2, 0, 0.9);
      const upper = new THREE.Mesh(lidGeo, this.skinMat);
      upper.scale.set(1.06, 0.6, 0.2);
      upper.position.set(0, 0.0046, 0.0004);
      upper.rotation.x = 0.24;
      grp.add(upper);
      const lower = new THREE.Mesh(lidGeo, this.skinMat);
      lower.scale.set(0.98, 0.46, 0.18);
      lower.position.set(0, -0.0048, 0.0004);
      lower.rotation.x = Math.PI - 0.22;
      grp.add(lower);
      this.head.add(grp);
      this.eyeGroups.push(grp);
      this.eyes.push(sclera);
      const br = this.brows[i];
      br.scale.set(1.5, 0.3, 0.45);
      br.position.set(ex, 0.028, faceZ(ex, 0.028) + 0.0042);
      this.head.add(br);
    }
    // brow ridge: a shallow bony bar that joins the two brows into one mass
    this.browRidge = new THREE.Mesh(ball(0.032, 16, 10), this.skinMat);
    this.browRidge.scale.set(2.5, 0.4, 0.26);
    this.browRidge.position.set(0, 0.036, faceZ(0, 0.036) + 0.0022);
    this.head.add(this.browRidge);
    // nose: alar wings either side of the base, dark slits under them
    this.noseWings = [new THREE.Mesh(ball(0.01, 10, 8), this.skinMat), new THREE.Mesh(ball(0.01, 10, 8), this.skinMat)];
    this.nostrils = [new THREE.Mesh(ball(0.0042, 8, 6), this.pupilMat), new THREE.Mesh(ball(0.0042, 8, 6), this.pupilMat)];
    for (let i = 0; i < 2; i++) {
      const sx = i === 0 ? -1 : 1;
      const w = this.noseWings[i];
      w.scale.set(0.9, 0.72, 0.85);
      w.position.set(sx * 0.0125, -0.0615, -0.1165);
      this.head.add(w);
      const n = this.nostrils[i];
      n.scale.set(0.85, 0.5, 0.55);
      n.position.set(sx * 0.0078, -0.0665, -0.1205);
      this.head.add(n);
    }
    // sideburns tie the hairline into the jaw when the helmet is open
    this.sideburns = [new THREE.Mesh(ball(0.014, 8, 8), this.hairMat), new THREE.Mesh(ball(0.014, 8, 8), this.hairMat)];
    for (let i = 0; i < 2; i++) {
      const bx = i === 0 ? -0.084 : 0.084;
      const sb = this.sideburns[i];
      sb.scale.set(0.5, 1.5, 0.7);
      sb.position.set(bx, -0.026, faceZ(bx, -0.026) + 0.0078);
      this.head.add(sb);
    }
    // hair: back and sides show under the helmet rim, the crest on a mohawk
    this.hairBack = new THREE.Mesh(ball(0.133, 18, 12, Math.PI * 0.5 - 0.95, 1.9, 1.02, 1.05), this.hairMat);
    this.hairBack.scale.set(SHELL[0], SHELL[1], SHELL[2]);
    this.head.add(this.hairBack);
    // buzz cut: a tight shell just proud of the skull
    this.hairBuzz = new THREE.Mesh(ball(0.1285, 18, 12, Math.PI * 0.5 - 0.95, 1.9, 1.02, 1.05), this.hairMat);
    this.hairBuzz.scale.set(SHELL[0], SHELL[1], SHELL[2]);
    this.head.add(this.hairBuzz);
    this.hairLong = new THREE.Mesh(ball(0.131, 16, 10, Math.PI * 0.5 - 0.8, 1.6, 1.75, 0.85), this.hairMat);
    this.hairLong.scale.set(SHELL[0], SHELL[1], SHELL[2]);
    this.head.add(this.hairLong);
    this.hairCrest = new THREE.Mesh(ball(0.136, 12, 12, 0, Math.PI * 2, 0, 1.45), this.hairMat);
    this.hairCrest.scale.set(SHELL[0] * 0.22, SHELL[1], SHELL[2]);
    this.head.add(this.hairCrest);
    // facial hair, geometry swapped per style
    this.facial = new THREE.Mesh(this._facialGeo('stubble'), this.beardMat);
    this.facial.scale.set(0.9, 1.0, 1.0);
    this.facial.position.set(0, -0.03, -0.02);
    this.head.add(this.facial);
    this.faceParts = [this.face, this.nose, this.ears[0], this.ears[1], this.mouth, this.facial,
      this.lips[0], this.lips[1], this.cheeks[0], this.cheeks[1], this.jaw,
      this.eyeGroups[0], this.eyeGroups[1], this.brows[0], this.brows[1],
      this.browRidge, this.noseWings[0], this.noseWings[1], this.nostrils[0], this.nostrils[1]];
    // head-to-body ratio: the raw skull is 0.39 m tall, which on a 1.8 m
    // standing rider is a 4.6-head toy figure; 0.68 puts it at ~7 heads
    this.head.scale.setScalar(0.68);
    // chin strap closing under the jaw
    this.strap = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.013, 0.016), this.trimMat);
    this.strap.position.set(0, -0.128, -0.012);
    this.head.add(this.strap);
    this.strapSide = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.07, 0.016), this.trimMat);
    this.strapSide.position.set(0.078, -0.09, -0.012);
    this.head.add(this.strapSide);
    this.strapSide2 = this.strapSide.clone();
    this.strapSide2.position.x = -0.078;
    this.head.add(this.strapSide2);
    g.add(this.head);

    const arm = (kind, mat, len) => {
      const m = new THREE.Mesh(armGeometry(kind, len), mat);
      m.userData.baseLen = len;
      m.castShadow = true;
      return m;
    };
    this.upperArm = [arm('upper', this.jerseyMat, 0.33), arm('upper', this.jerseyMat, 0.33)];
    this.foreArm = [arm('fore', this.skinMat, 0.31), arm('fore', this.skinMat, 0.31)];
    // sleeve cuffs: the jersey hem that closes the short sleeve above the elbow
    this.cuff = [];
    for (let i = 0; i < 2; i++) {
      const c = new THREE.Mesh(new THREE.TorusGeometry(0.044, 0.009, 8, 20), this.cuffMat);
      c.rotation.x = Math.PI / 2;
      c.position.y = -0.158;
      c.castShadow = true;
      this.upperArm[i].add(c);
      this.cuff.push(c);
    }
    this.hand = [buildHand(false), buildHand(true)];
    for (const h of this.hand) {
      h.userData.glove.material = this.gloveMat;
      h.userData.trim.material = this.gloveTrimMat;
    }
    this.thigh = [limb(this.pantsMat, 0.088, 0.062, 0.36), limb(this.pantsMat, 0.088, 0.062, 0.36)];
    this.shin = [limb(this.pantsMat, 0.063, 0.047, 0.37), limb(this.pantsMat, 0.063, 0.047, 0.37)];
    this.boot = [buildBoot(), buildBoot()];
    for (const b of this.boot) {
      b.userData.body.material = this.bootMat;
      b.userData.trim.material = this.trimMat;
    }
    this.bootShaft = [buildBootShaft(), buildBootShaft()];
    for (const b of this.bootShaft) {
      b.userData.body.material = this.bootMat;
      b.userData.trim.material = this.trimMat;
    }
    for (const arr of [this.upperArm, this.foreArm, this.hand, this.thigh, this.shin, this.boot, this.bootShaft]) {
      for (const m of arr) g.add(m);
    }
    // joint fillers: an elbow and a knee ball close the gap between two
    // limb shells so the arm reads as one limb, not two sticks
    // elbow: an olecranon bump that fills the pinch between the two shells
    this.elbow = [new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), this.foreArm[0].material),
      new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), this.foreArm[0].material)];
    for (const e of this.elbow) e.scale.set(0.033, 0.034, 0.036);
    this.knee = [new THREE.Mesh(new THREE.SphereGeometry(0.063, 16, 12), this.pantsMat),
      new THREE.Mesh(new THREE.SphereGeometry(0.063, 16, 12), this.pantsMat)];
    // knee pads: the moulded panel on the front of the riding pant leg
    this.kneePad = [new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), this.trimMat),
      new THREE.Mesh(new THREE.SphereGeometry(0.05, 14, 10), this.trimMat)];
    for (const k of this.kneePad) { k.scale.set(1.02, 1.15, 0.62); k.castShadow = true; g.add(k); }
    for (const m of [...this.elbow, ...this.knee]) { m.castShadow = true; g.add(m); }
    this.joints = {
      hip: [V(-0.1, 0.4, 0.2), V(0.1, 0.4, 0.2)],
      shoulder: [V(-0.19, 0.86, -0.04), V(0.19, 0.86, -0.04)],
      hand: [V(-0.3, 0.5, -0.58), V(0.3, 0.5, -0.58)],
      foot: [V(-0.24, -0.22, 0.1), V(0.24, -0.22, 0.1)],
      chest: V(0, 0.74, -0.05),
      head: V(0, 1.05, -0.1),
    };
  }

  /* facial hair: a shell over the jaw, shaped per style */
  _facialGeo(style) {
    if (!this._facialCache) this._facialCache = {};
    if (this._facialCache[style]) return this._facialCache[style];
    const front = Math.PI * 1.5;
    let geo;
    if (style === 'beard') geo = new THREE.SphereGeometry(0.108, 20, 10, front - 1.15, 2.3, 1.55, 1.05);
    else if (style === 'goatee') geo = new THREE.SphereGeometry(0.108, 14, 8, front - 0.5, 1.0, 2.02, 0.62);
    else geo = new THREE.SphereGeometry(0.107, 20, 10, front - 1.2, 2.4, 1.7, 1.0);
    this._facialCache[style] = geo;
    return geo;
  }

  setGear(gear) {
    this.gear = gear;
    this.jerseyMat.color.set(gear.jerseyColor || '#2a4bd8');
    this.cuffMat.color.copy(this.jerseyMat.color).multiplyScalar(0.8);
    this.pantsMat.color.set(gear.pantsColor || '#20242c');
    this.bootMat.color.set(gear.bootColor || '#141518');
    this.gloveMat.color.set(gear.gloveColor || '#1b1d22');
    this.helmetMat.color.set(gear.helmetColor || '#f2f2f2');
    this.lensMat.color.set(gear.goggleTint || '#ff8a1e');
    this.skinMat.map = makeSkinTexture(gear.skin || '#c68b63', gear.tattoo, gear.tattooCoverage);
    this.skinMat.color.set('#ffffff');
    this.skinMat.needsUpdate = true;
    // open-face: the shell shrinks to a half helmet so the face, ears and hair
    // show around it instead of the head being a covered ball
    // 'open' and 'visor' are open-face shells (face and hair show); 'visor' keeps
    // the peak, which is what separates the two styles
    const open = gear.helmet !== 'mx';
    if (open) {
      this.skull.scale.set(SHELL[0] * 0.9, SHELL[1] * 0.82, SHELL[2] * 0.84);
      this.skull.position.y = 0.028;
    } else {
      this.skull.scale.set(SHELL[0], SHELL[1], SHELL[2]);
      this.skull.position.y = 0;
    }
    this.visor.visible = !open;
    this.chin.visible = !open;
    this.chinVent.visible = !open;
    this.roll.visible = !open;
    this.peak.visible = gear.helmet === 'mx' || gear.helmet === 'visor';
    // shell vents belong to the full-face shell only
    this.crownVent.visible = !open;
    this.sideVents[0].visible = this.sideVents[1].visible = !open;
    this.goggles.visible = gear.goggles !== 'none';
    for (const p of this.faceParts) p.visible = open;
    const hair = open ? (gear.hair || 'short') : 'none';
    this.hairBuzz.visible = hair === 'buzz';
    this.hairBack.visible = hair === 'short' || hair === 'long' || hair === 'mohawk';
    this.hairLong.visible = hair === 'long';
    this.hairCrest.visible = hair === 'mohawk';
    this.sideburns[0].visible = this.sideburns[1].visible = hair !== 'none';
    const facial = open ? (gear.facial || 'none') : 'none';
    this.facial.visible = facial !== 'none';
    if (facial !== 'none') this.facial.geometry = this._facialGeo(facial);
    this.beardMat.opacity = facial === 'stubble' ? 0.42 : 0.92;
    const hc = hairColor(gear.skin || '#c68b63');
    this.hairMat.color.set(hc);
    this.beardMat.color.set(hc);
    // sleeve length: short sleeve shows tattooed arms
    const sleeveless = gear.jersey === 'tank';
    const shortSleeve = sleeveless || gear.jersey === 'short';
    this.upperArm[0].material = sleeveless ? this.skinMat : this.jerseyMat;
    this.upperArm[1].material = this.upperArm[0].material;
    this.deltoid[0].material = this.upperArm[0].material;
    this.deltoid[1].material = this.upperArm[0].material;
    this.foreArm[0].material = shortSleeve ? this.skinMat : this.jerseyMat;
    this.foreArm[1].material = this.foreArm[0].material;
    this.elbow[0].material = this.foreArm[0].material;
    this.elbow[1].material = this.foreArm[0].material;
    // shorts leave the knees bare
    const shorts = gear.pants === 'shorts';
    const legMat = shorts ? this.skinMat : this.pantsMat;
    this.shin[0].material = this.shin[1].material = legMat;
    this.knee[0].material = this.knee[1].material = legMat;
    this.hand[0].visible = this.hand[1].visible = gear.gloves !== false;
    // the sleeve hem only exists where a short sleeve ends, above the elbow
    this.cuff[0].visible = this.cuff[1].visible = gear.jersey === 'short';
    this.boot[0].visible = this.boot[1].visible = gear.boots !== false;
    this.bootShaft[0].visible = this.bootShaft[1].visible = gear.boots !== false;
    this.neck.material = gear.jersey === 'hoodie' ? this.jerseyMat : this.skinMat;
  }

  /* pose targets in bike-local space; base is the neutral attack stance */
  _targets(vp, input, poseName, dt) {
    const j = this.joints;
    const lean = vp.leanShift || 0;
    const leanBack = lean * 0.16;
    const hip = [j.hip[0].clone(), j.hip[1].clone()];
    hip[0].z += leanBack; hip[1].z += leanBack;
    hip[0].y += lean * 0.03; hip[1].y += lean * 0.03;

    const chest = j.chest.clone();
    chest.z += leanBack * 1.5;
    chest.y += lean * 0.05;

    const shoulder = [j.shoulder[0].clone(), j.shoulder[1].clone()];
    shoulder[0].z += leanBack * 1.4; shoulder[1].z += leanBack * 1.4;
    shoulder[0].y += lean * 0.05; shoulder[1].y += lean * 0.05;

    const hand = [j.hand[0].clone(), j.hand[1].clone()];
    const foot = [j.foot[0].clone(), j.foot[1].clone()];
    const head = j.head.clone();
    head.z += leanBack * 1.2;

    const t = this.pose.t;
    switch (poseName) {
      case 'nac-nac': {
        hand[0].set(-0.05, 0.62, 0.1); // left hand to seat
        foot[0].set(0.42, 0.5, -0.1);  // left leg over the bars
        break;
      }
      case 'superman': {
        chest.z += 0.28; head.z += 0.34;
        shoulder[0].z += 0.2; shoulder[1].z += 0.2;
        foot[0].set(-0.2, 0.42, 0.92);
        foot[1].set(0.2, 0.42, 0.92);
        hand[0].set(-0.28, 0.46, -0.5);
        hand[1].set(0.28, 0.46, -0.5);
        break;
      }
      case 'heelclicker': {
        hand[0].set(-0.1, 0.18, -0.18);
        hand[1].set(0.1, 0.18, -0.18);
        foot[0].set(-0.08, 0.24, -0.3);
        foot[1].set(0.08, 0.24, -0.3);
        break;
      }
      case 'no-hander': {
        hand[0].set(-0.62, 0.78, -0.32);
        hand[1].set(0.62, 0.78, -0.32);
        chest.z -= 0.1;
        break;
      }
      case 'one-hander': {
        hand[0].set(-0.6, 0.72, -0.3);
        break;
      }
      case 'whip': {
        hip[0].x -= 0.05; hip[1].x -= 0.05;
        break;
      }
      case 'wheelie': {
        chest.z += 0.06;
        break;
      }
      default: break;
    }
    // smooth the targets so pose changes ease in
    if (!this._sm) {
      this._sm = { hip: [hip[0].clone(), hip[1].clone()], shoulder: [shoulder[0].clone(), shoulder[1].clone()],
        hand: [hand[0].clone(), hand[1].clone()], foot: [foot[0].clone(), foot[1].clone()],
        chest: chest.clone(), head: head.clone() };
    }
    const k = 1 - Math.exp(-dt * 14);
    for (const key of ['hip', 'shoulder', 'hand', 'foot']) {
      for (let i = 0; i < 2; i++) this._sm[key][i].lerp(key === 'hip' ? hip[i] : key === 'shoulder' ? shoulder[i] : key === 'hand' ? hand[i] : foot[i], k);
    }
    this._sm.chest.lerp(chest, k);
    this._sm.head.lerp(head, k);
    return this._sm;
  }

  update(vp, input, poseName, dt) {
    const t = this._targets(vp, input, poseName, dt);
    const j = this.joints;
    const g = this.group;

    // pelvis + torso
    const hipMid = t.hip[0].clone().lerp(t.hip[1], 0.5);
    const torsoDir = t.chest.clone().sub(hipMid);
    const up = torsoDir.clone().normalize();
    this.pelvis.position.copy(hipMid);
    this.pelvis.quaternion.setFromUnitVectors(UP, up);

    const chestPos = t.chest;
    this.torso.position.copy(hipMid).addScaledVector(torsoDir, 0.5);
    this.torso.quaternion.setFromUnitVectors(UP, up);
    this.torso.scale.set(1, torsoDir.length() / TORSO_BASE, 1);

    // neck + traps: the neck runs from inside the chest to inside the head, and
    // the traps slope from it out to each shoulder
    const neckBase = this.torso.position.clone().addScaledVector(up, 0.12);
    orient(this.neck, neckBase, t.head.clone().addScaledVector(up, -0.09));
    for (let i = 0; i < 2; i++) {
      orient(this.trap[i], neckBase, t.shoulder[i].clone().addScaledVector(up, -0.015));
    }
    this.head.position.copy(t.head);
    this.head.quaternion.setFromUnitVectors(UP, up);
    this.head.rotateX(-0.18);

    const L1 = 0.33, L2 = 0.31;
    for (let i = 0; i < 2; i++) {
      const sh = t.shoulder[i];
      const pole = V(i === 0 ? -0.6 : 0.6, -0.3, 0.3);
      const elbow = solveIK(sh, t.hand[i], L1, L2, pole);
      this.deltoid[i].position.copy(sh);
      this.elbow[i].position.copy(elbow);
      orient(this.upperArm[i], sh, elbow);
      orient(this.foreArm[i], elbow, t.hand[i]);
      orient(this.hand[i], t.hand[i], t.hand[i].clone().add(V(0, -0.02, 0.09)));
    }
    const TL = 0.36, SL = 0.37;
    for (let i = 0; i < 2; i++) {
      const hp = t.hip[i];
      const pole = V(i === 0 ? -0.7 : 0.7, 0.2, -0.7);
      const knee = solveIK(hp, t.foot[i], TL, SL, pole);
      this.knee[i].position.copy(knee);
      this.kneePad[i].position.set(knee.x, knee.y, knee.z - 0.036);
      orient(this.thigh[i], hp, knee);
      orient(this.shin[i], knee, t.foot[i]);
      orient(this.boot[i], t.foot[i], t.foot[i].clone().add(V(0, 0.02, -0.11)));
      // the cuff follows the shin, so it hinges at the ankle like a real boot
      const shinLen = Math.max(0.08, t.foot[i].distanceTo(knee));
      orient(this.bootShaft[i], t.foot[i], t.foot[i].clone().lerp(knee, Math.min(1, 0.2 / shinLen)));
    }
  }

  detach(scene, worldPos, worldQuat, vel) {
    if (this.ragdoll) return;
    scene.add(this.group);
    this.group.position.copy(worldPos);
    this.group.quaternion.copy(worldQuat);
    this.ragdoll = {
      vel: vel.clone().add(V((Math.random() - 0.5) * 3, 2.4, (Math.random() - 0.5) * 3)),
      spin: V((Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7, (Math.random() - 0.5) * 7),
      t: 0,
      ground: 0,
    };
  }

  updateRagdoll(dt, terrain) {
    const r = this.ragdoll;
    if (!r) return;
    r.t += dt;
    r.vel.y -= 9.81 * dt;
    this.group.position.addScaledVector(r.vel, dt);
    const gy = terrain.heightAt(this.group.position.x, this.group.position.z);
    r.ground = gy;
    if (this.group.position.y < gy + 0.25) {
      this.group.position.y = gy + 0.25;
      if (r.vel.y < 0) r.vel.y *= -0.28;
      r.vel.x *= 0.72; r.vel.z *= 0.72;
      r.spin.multiplyScalar(0.7);
      if (r.t > 2.5) r.settled = true;
    }
    this.group.rotation.x += r.spin.x * dt;
    this.group.rotation.y += r.spin.y * dt;
    this.group.rotation.z += r.spin.z * dt;
    // flailing limbs
    const f = Math.sin(r.t * 11) * 0.2;
    for (const m of this.upperArm) m.rotation.z = f;
    for (const m of this.thigh) m.rotation.x = -f;
  }

  clearRagdoll(parent) {
    this.ragdoll = null;
    parent.add(this.group);
    this.group.position.set(0, 0, 0);
    this.group.rotation.set(0, 0, 0);
    this.group.quaternion.identity();
  }
}
