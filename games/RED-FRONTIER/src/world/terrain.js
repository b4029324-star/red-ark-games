import * as THREE from 'three';
import { fbm, noise2, smoothstep, clamp } from '../core/util.js';

export const WORLD = {
  size: 900,
  radius: 430,          // walkable radius before the mountains close in
  town: new THREE.Vector2(0, 10),
  townRadius: 54,
  towns: [
    { id: 'drygulch', name: 'DRY GULCH', x: 0, z: 10, radius: 54, pad: 1.6, blurb: 'County seat. Saloon, bank and a short rope.' },
    { id: 'crowrest', name: "CROW'S REST", x: -250, z: -120, radius: 46, pad: 2.4, blurb: 'A rail stop gone quiet, hunched under the northern ridge.' },
    { id: 'copperflat', name: 'COPPER FLATS', x: 205, z: 190, radius: 44, pad: 3.2, blurb: 'Mining camp on the red mesa road. Dust, ore and hard cases.' },
    { id: 'redwater', name: 'REDWATER', x: -300, z: 250, radius: 44, pad: 2.2, blurb: 'A river crossing of rusted roofs and borrowed horses.' },
    { id: 'brimstone', name: 'BRIMSTONE', x: 285, z: -70, radius: 40, pad: 4.2, blurb: 'Sulfur springs, crooked scales and a sheriff who looks away.' },
  ],
  hunting: [
    { id: 'whitetail', name: 'WHITETAIL WOODS', x: -120, z: 240, radius: 86, game: 'deer' },
    { id: 'rabbitbrush', name: 'RABBIT BRUSH', x: 118, z: -214, radius: 74, game: 'rabbit' },
    { id: 'boargulch', name: 'BOAR GULCH', x: -232, z: -34, radius: 70, game: 'boar' },
    { id: 'wolfrun', name: 'WOLF RUN', x: 330, z: 110, radius: 68, game: 'wolf' },
    { id: 'bearclaw', name: 'BEAR CLAW RIDGE', x: -328, z: 24, radius: 64, game: 'bear' },
    { id: 'elkmeadow', name: 'ELK MEADOW', x: -42, z: 342, radius: 82, game: 'elk' },
    { id: 'bisonplain', name: 'BISON PLAIN', x: 58, z: -330, radius: 88, game: 'bison' },
  ],
  camp: new THREE.Vector2(74, 128),
  ranch: new THREE.Vector2(-148, 96),
  canyon: new THREE.Vector2(176, -158),
  waterTower: new THREE.Vector2(-62, -96),
  playerStart: new THREE.Vector2(26, 196),
};

// ---------------------------------------------------------------- height
export function terrainHeight(x, z) {
  let h = fbm(x * 0.0032, z * 0.0032, 4) * 21;
  h += fbm(x * 0.011 + 40, z * 0.011 - 12, 3) * 5.2;
  h += noise2(x * 0.05, z * 0.05) * 0.55;

  // eastern badlands: terraced mesa shelves
  const mesaMask = smoothstep(96, 190, x) * smoothstep(-260, -40, z) * smoothstep(120, -60, z);
  if (mesaMask > 0.001) {
    const shelf = Math.floor((1 - Math.abs(noise2(x * 0.006 + 9, z * 0.006 - 4))) * 4) / 4;
    h += mesaMask * (shelf * 34 + 4);
  }
  // northern ridge
  const ridge = smoothstep(60, 240, -z) * 0.7;
  h += ridge * (fbm(x * 0.008, z * 0.008, 3) + 0.5) * 20;

  // dry creek winding north-south through the basin
  const creekX = Math.sin(z * 0.014) * 34 + Math.sin(z * 0.052) * 7 + 12;
  const dx = x - creekX;
  h -= Math.exp(-(dx * dx) / (2 * 9 * 9)) * 4.2;

  // ring of mountains that frame the valley
  const d = Math.hypot(x, z);
  const ring = smoothstep(WORLD.radius - 60, WORLD.radius + 50, d);
  h += ring * (46 + fbm(x * 0.01, z * 0.01, 3) * 34);

  // flatten every town pad and the camp
  for (const tw of WORLD.towns) {
    const d = Math.hypot(x - tw.x, z - tw.z);
    const t = 1 - smoothstep(tw.radius, tw.radius + 42, d);
    if (t > 0) h = h * (1 - t) + tw.pad * t;
  }
  const c = 1 - smoothstep(26, 60, Math.hypot(x - WORLD.camp.x, z - WORLD.camp.y));
  h = h * (1 - c) + 6.5 * c;
  return h;
}

export function terrainNormal(x, z, out = new THREE.Vector3()) {
  const e = 0.7;
  const hL = terrainHeight(x - e, z), hR = terrainHeight(x + e, z);
  const hD = terrainHeight(x, z - e), hU = terrainHeight(x, z + e);
  return out.set(hL - hR, 2 * e, hD - hU).normalize();
}

// ------------------------------------------------------------ materials
function sandTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const g = c.getContext('2d');
  g.fillStyle = '#b9a582';
  g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 14000; i++) {
    const x = Math.random() * 256, y = Math.random() * 256;
    const v = 120 + Math.random() * 90;
    g.fillStyle = `rgba(${v},${v * 0.92},${v * 0.74},${0.1 + Math.random() * 0.3})`;
    g.fillRect(x, y, 1 + Math.random() * 1.6, 1 + Math.random() * 1.6);
  }
  // faint wind ripples
  g.globalAlpha = 0.09;
  for (let i = 0; i < 26; i++) {
    g.strokeStyle = i % 2 ? '#efe2c4' : '#7d6a4c';
    g.lineWidth = 1.4;
    g.beginPath();
    const y0 = i * 10;
    for (let x = 0; x <= 256; x += 16) g.lineTo(x, y0 + Math.sin(x * 0.06 + i) * 3.2);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(90, 90);
  t.anisotropy = 8;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const C_SAND = new THREE.Color('#c2a983');
const C_DIRT = new THREE.Color('#a2814f');
const C_DRY = new THREE.Color('#9d9059');
const C_ROCK = new THREE.Color('#8f7c66');
const C_RED = new THREE.Color('#a76a45');
const C_PEAK = new THREE.Color('#b3a793');

export function buildTerrain() {
  const seg = 256;
  const geo = new THREE.PlaneGeometry(WORLD.size, WORLD.size, seg, seg);
  geo.rotateX(-Math.PI / 2);
  const pos = geo.attributes.position;
  const colors = new Float32Array(pos.count * 3);
  const c = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), z = pos.getZ(i);
    const y = terrainHeight(x, z);
    pos.setY(i, y);
    const n = terrainNormal(x, z, _tmpN);
    const slope = 1 - n.y;
    const patch = fbm(x * 0.02, z * 0.02, 3) * 0.5 + 0.5;
    c.copy(C_SAND).lerp(C_DIRT, clamp(patch * 1.2 - 0.1, 0, 1));
    c.lerp(C_DRY, clamp((patch - 0.55) * 2.2, 0, 1) * 0.7);
    c.lerp(C_ROCK, clamp(slope * 2.6, 0, 1));
    c.lerp(C_RED, clamp((y - 26) / 34, 0, 1) * 0.65);
    c.lerp(C_PEAK, clamp((y - 58) / 40, 0, 1) * 0.5);
    // gravel darkening in the creek bed
    c.multiplyScalar(0.94 + patch * 0.12);
    colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const mat = new THREE.MeshStandardMaterial({
    vertexColors: true, map: sandTexture(), roughness: 0.96, metalness: 0,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.receiveShadow = true;
  mesh.name = 'terrain';
  return mesh;
}
const _tmpN = new THREE.Vector3();

// ------------------------------------------------------------- scatter
export function scatterDetail(scene, colliders, rng) {
  const group = new THREE.Group();
  group.name = 'scatter';
  const samples = [];
  const ok = (x, z, r) => {
    for (const tw of WORLD.towns) if (Math.hypot(x - tw.x, z - tw.z) < tw.radius + 8) return false;
    for (const s of samples) if ((s.x - x) ** 2 + (s.z - z) ** 2 < (s.r + r) ** 2) return false;
    samples.push({ x, z, r });
    return true;
  };
  const inWorld = (x, z) => Math.hypot(x, z) < WORLD.radius + 20;

  // --- boulders
  const rockGeo = new THREE.DodecahedronGeometry(1, 0);
  const rockMat = new THREE.MeshStandardMaterial({ color: 0x9a8a76, roughness: 0.95, flatShading: true });
  const rocks = new THREE.InstancedMesh(rockGeo, rockMat, 800);
  rocks.castShadow = true; rocks.receiveShadow = true;
  const m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), s = new THREE.Vector3(), p = new THREE.Vector3();
  let rc = 0;
  for (let i = 0; i < 4400 && rc < 800; i++) {
    const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * (WORLD.radius + 10);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!inWorld(x, z) || !ok(x, z, 2.4)) continue;
    const y = terrainHeight(x, z);
    const sc = 0.5 + rng() * 2.6;
    p.set(x, y + sc * 0.35, z);
    e.set(rng() * 3, rng() * 3, rng() * 3);
    q.setFromEuler(e);
    s.set(sc * (0.8 + rng() * 0.7), sc * (0.55 + rng() * 0.5), sc * (0.8 + rng() * 0.7));
    m.compose(p, q, s);
    rocks.setMatrixAt(rc, m);
    rocks.setColorAt(rc, new THREE.Color().setHSL(0.09, 0.12 + rng() * 0.1, 0.36 + rng() * 0.16));
    if (sc > 1.6) colliders.push({ x, z, r: sc * 0.85 });
    rc++;
  }
  rocks.count = rc;
  rocks.instanceMatrix.needsUpdate = true;
  group.add(rocks);

  // --- sagebrush (crossed alpha cards)
  const bushTex = bushTexture();
  const bushGeo = new THREE.PlaneGeometry(1, 1);
  const bushMat = new THREE.MeshLambertMaterial({
    map: bushTex, transparent: true, alphaTest: 0.4, side: THREE.DoubleSide, depthWrite: true,
  });
  const bushCount = 2700;
  const bush = new THREE.InstancedMesh(bushGeo, bushMat, bushCount * 2);
  let bc = 0;
  for (let i = 0; i < 11000 && bc < bushCount; i++) {
    const a = rng() * Math.PI * 2, r = Math.sqrt(rng()) * (WORLD.radius + 6);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    let inTown = false;
    for (const tw of WORLD.towns) if (Math.hypot(x - tw.x, z - tw.z) < tw.radius - 4) inTown = true;
    if (inTown) continue;
    if (!inWorld(x, z)) continue;
    const y = terrainHeight(x, z);
    const sc = 0.7 + rng() * 1.5;
    for (let k = 0; k < 2; k++) {
      p.set(x, y + sc * 0.36, z);
      e.set(0, (k * Math.PI) / 2 + rng() * 0.7, 0);
      q.setFromEuler(e);
      s.set(sc, sc * (0.7 + rng() * 0.5), sc);
      m.compose(p, q, s);
      bush.setMatrixAt(bc, m);
      bush.setColorAt(bc, new THREE.Color().setHSL(0.16 + rng() * 0.06, 0.16 + rng() * 0.12, 0.36 + rng() * 0.14));
      bc++;
    }
  }
  bush.count = bc;
  bush.instanceMatrix.needsUpdate = true;
  group.add(bush);

  // --- saguaro cacti (merged geometry -> instanced)
  const cactusGeo = buildCactusGeometry();
  const cactusMat = new THREE.MeshStandardMaterial({ color: 0x5d7a48, roughness: 0.85, flatShading: true });
  const cacti = new THREE.InstancedMesh(cactusGeo, cactusMat, 240);
  cacti.castShadow = true;
  let cc = 0;
  for (let i = 0; i < 2400 && cc < 240; i++) {
    const a = rng() * Math.PI * 2, r = 40 + Math.sqrt(rng()) * (WORLD.radius - 30);
    const x = Math.cos(a) * r, z = Math.sin(a) * r;
    if (!inWorld(x, z) || !ok(x, z, 3)) continue;
    if (fbm(x * 0.012, z * 0.012, 2) < -0.05) continue;
    const y = terrainHeight(x, z);
    const sc = 1.1 + rng() * 1.5;
    p.set(x, y, z);
    e.set(0, rng() * Math.PI * 2, 0);
    q.setFromEuler(e);
    s.set(sc, sc * (0.85 + rng() * 0.5), sc);
    m.compose(p, q, s);
    cacti.setMatrixAt(cc, m);
    if (sc > 1.3) colliders.push({ x, z, r: 0.5 });
    cc++;
  }
  cacti.count = cc;
  cacti.instanceMatrix.needsUpdate = true;
  group.add(cacti);

  // --- dead cottonwoods near the creek
  const treeGeo = buildTreeGeometry(rng);
  const treeMat = new THREE.MeshStandardMaterial({ color: 0x6b5a44, roughness: 0.95, flatShading: true });
  const trees = new THREE.InstancedMesh(treeGeo, treeMat, 70);
  trees.castShadow = true;
  let tc = 0;
  for (let i = 0; i < 800 && tc < 70; i++) {
    const z = -240 + rng() * 480;
    const creekX = Math.sin(z * 0.014) * 34 + Math.sin(z * 0.052) * 7 + 12;
    const x = creekX + (rng() - 0.5) * 16;
    if (!inWorld(x, z) || !ok(x, z, 3.5)) continue;
    const y = terrainHeight(x, z);
    const sc = 1.1 + rng() * 0.8;
    p.set(x, y, z);
    e.set(0, rng() * 6.28, 0);
    q.setFromEuler(e);
    s.set(sc, sc * (0.9 + rng() * 0.4), sc);
    m.compose(p, q, s);
    trees.setMatrixAt(tc, m);
    colliders.push({ x, z, r: 0.8 });
    tc++;
  }
  trees.count = tc;
  trees.instanceMatrix.needsUpdate = true;
  group.add(trees);

  scene.add(group);
  return group;
}

function bushTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const g = c.getContext('2d');
  g.clearRect(0, 0, 128, 128);
  for (let i = 0; i < 46; i++) {
    const x = 64 + (Math.random() - 0.5) * 100;
    const y = 122 - Math.random() * 100;
    const len = 18 + Math.random() * 44;
    g.strokeStyle = `hsl(${58 + Math.random() * 26},${18 + Math.random() * 22}%,${26 + Math.random() * 22}%)`;
    g.lineWidth = 1.6 + Math.random() * 2.4;
    g.beginPath();
    g.moveTo(64 + (Math.random() - 0.5) * 18, 126);
    g.quadraticCurveTo(x, y + len * 0.5, x, y);
    g.stroke();
  }
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function buildCactusGeometry() {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.34, 0.42, 4.4, 7);
  trunk.translate(0, 2.2, 0);
  parts.push(trunk);
  const armA = new THREE.CylinderGeometry(0.2, 0.24, 1.5, 6);
  armA.rotateZ(Math.PI / 2.1); armA.translate(-0.75, 2.5, 0);
  const armB = new THREE.CylinderGeometry(0.2, 0.24, 1.9, 6);
  armB.translate(-1.15, 3.35, 0);
  parts.push(armA, armB);
  const armC = new THREE.CylinderGeometry(0.18, 0.22, 1.4, 6);
  armC.rotateZ(-Math.PI / 2.2); armC.translate(0.7, 3.05, 0);
  const armD = new THREE.CylinderGeometry(0.18, 0.22, 1.7, 6);
  armD.translate(1.05, 3.85, 0);
  parts.push(armC, armD);
  return mergeGeos(parts);
}

function buildTreeGeometry(rng) {
  const parts = [];
  const trunk = new THREE.CylinderGeometry(0.18, 0.42, 5.2, 6);
  trunk.translate(0, 2.6, 0);
  parts.push(trunk);
  for (let i = 0; i < 3; i++) {
    const b = new THREE.CylinderGeometry(0.06, 0.16, 2.4, 5);
    b.translate(0, 1.2, 0);
    b.rotateZ((i % 2 ? 1 : -1) * (0.5 + rng() * 0.5));
    b.rotateY(rng() * 6.28);
    b.translate(0, 3.2 + i * 0.55, 0);
    parts.push(b);
  }
  return mergeGeos(parts);
}

import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
function mergeGeos(geos) {
  return mergeGeometries(geos.map((g) => (g.index ? g.toNonIndexed() : g)), false);
}
