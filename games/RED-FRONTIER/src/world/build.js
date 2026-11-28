import * as THREE from 'three';
import { woodTexture, signTexture, stoneTexture, clothTexture } from './textures.js';
import { terrainHeight } from './terrain.js';

const geoCache = new Map();
function boxGeo(w, h, d) {
  const k = `${w}|${h}|${d}`;
  if (!geoCache.has(k)) geoCache.set(k, new THREE.BoxGeometry(w, h, d));
  return geoCache.get(k);
}
export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(boxGeo(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

const matCache = new Map();
export function mat(color, opts = {}) {
  const k = color + JSON.stringify(opts);
  if (!matCache.has(k)) {
    matCache.set(k, new THREE.MeshStandardMaterial({ color, roughness: 0.9, metalness: 0, ...opts }));
  }
  return matCache.get(k);
}

export let WOOD, WOOD_DARK, WOOD_GREY, STONE, GLASS, METAL, ROOF;
let matsReady = false;
export function initMats() {
  if (matsReady) return;
  matsReady = true;
  WOOD = new THREE.MeshStandardMaterial({ map: woodTexture('#96693c', 3, 2), roughness: 0.92 });
  WOOD_DARK = new THREE.MeshStandardMaterial({ map: woodTexture('#5c3d25', 7, 2), roughness: 0.94 });
  WOOD_GREY = new THREE.MeshStandardMaterial({ map: woodTexture('#7c6f5c', 11, 2), roughness: 0.95 });
  STONE = new THREE.MeshStandardMaterial({ map: stoneTexture(4), roughness: 0.96 });
  GLASS = new THREE.MeshStandardMaterial({ color: 0x161c22, roughness: 0.25, metalness: 0.35, emissive: 0xffb457, emissiveIntensity: 0 });
  METAL = new THREE.MeshStandardMaterial({ color: 0x4a4740, roughness: 0.6, metalness: 0.7 });
  ROOF = new THREE.MeshStandardMaterial({ map: woodTexture('#4a3524', 5, 3), roughness: 0.95, color: 0x8a7a68 });
}
export function mats() { initMats(); return { WOOD, WOOD_DARK, WOOD_GREY, STONE, GLASS, METAL, ROOF }; }

// ------------------------------------------------------------------ building
export function makeBuilding(world, {
  w = 9, d = 12, h = 4.2, facade = 5.6, sign = '', signSub = '',
  wallMat = null, roofColor = null, windows = true, porch = true,
} = {}) {
  initMats();
  const { WOOD, WOOD_DARK, STONE, GLASS } = mats();
  const g = new THREE.Group();
  const wm = wallMat || WOOD;
  const t = 0.3;
  const doorW = 2.1, doorH = 2.5;
  const segW = (w - doorW) / 2;

  g.add(box(w + 0.6, 0.35, d + 0.6, STONE, 0, 0.1, 0));
  g.add(box(t, h, d, wm, -w / 2, h / 2 + 0.25, 0));
  g.add(box(t, h, d, wm, w / 2, h / 2 + 0.25, 0));
  g.add(box(w, h, t, wm, 0, h / 2 + 0.25, -d / 2));
  g.add(box(segW, h, t, wm, -(doorW / 2 + segW / 2), h / 2 + 0.25, d / 2));
  g.add(box(segW, h, t, wm, doorW / 2 + segW / 2, h / 2 + 0.25, d / 2));
  g.add(box(doorW, h - doorH, t, wm, 0, doorH + (h - doorH) / 2 + 0.25, d / 2));
  g.add(box(w * 0.7, 1.05, 0.7, WOOD_DARK, 0, 0.75, -d / 2 + 1.6));

  // false-front facade
  g.add(box(w + 0.7, facade, 0.35, wm, 0, h + facade / 2 + 0.2, d / 2 + 0.05));
  g.add(box(w + 0.9, 0.22, 0.55, WOOD_DARK, 0, h + facade + 0.3, d / 2 + 0.05));

  // gable roof, ridge along x
  const rise = Math.min(2.1, d * 0.16);
  const halfD = d / 2 + 0.55;
  const slopeLen = Math.sqrt(halfD * halfD + rise * rise);
  const roofMat = roofColor ? mat(roofColor, { roughness: 0.92 }) : mats().ROOF;
  for (const s of [-1, 1]) {
    const slab = box(w + 0.7, 0.16, slopeLen, roofMat, 0, h + 0.28 + rise / 2, s * halfD / 2);
    slab.rotation.x = s * Math.atan2(rise, halfD);
    g.add(slab);
  }
  g.add(box(w + 0.8, 0.18, 0.3, WOOD_DARK, 0, h + 0.3 + rise, 0));

  if (windows) {
    const wy = 2.35;
    for (const sx of [-1, 1]) {
      const wx = sx * (segW * 0.35 + doorW / 2 + 0.2);
      g.add(box(1.55, 1.35, 0.14, WOOD_DARK, wx, wy, d / 2 + 0.1));
      const glass = box(1.22, 1.03, 0.08, GLASS.clone(), wx, wy, d / 2 + 0.17);
      g.add(glass);
      world.windows.push(glass.material);
      g.add(box(0.06, 1.05, 0.05, WOOD_DARK, wx, wy, d / 2 + 0.2));
      g.add(box(1.24, 0.06, 0.05, WOOD_DARK, wx, wy, d / 2 + 0.2));
    }
    g.add(box(0.12, doorH - 0.1, doorW - 0.15, WOOD_DARK, -doorW / 2 + 0.06, doorH / 2 + 0.25, d / 2));
  }

  if (porch) {
    const pd = 2.7;
    g.add(box(w + 0.9, 0.16, pd, WOOD, 0, 0.32, d / 2 + pd / 2));
    g.add(box(w + 0.9, 0.16, pd, WOOD_DARK, 0, 3.05, d / 2 + pd / 2));
    g.add(box(w + 0.9, 0.3, 0.14, WOOD_DARK, 0, 3.2, d / 2 + pd));
    for (const sx of [-1, 1]) {
      for (const sz of [0.35, 0.78]) {
        g.add(box(0.16, 3.0, 0.16, WOOD_DARK, sx * (w / 2 + 0.25), 1.55, d / 2 + pd * sz));
      }
      g.add(box(0.1, 0.1, pd * 0.42, WOOD_DARK, sx * (w / 2 + 0.25), 1.1, d / 2 + pd * 0.56));
    }
    g.add(box(2.4, 0.18, 0.6, WOOD, 0, 0.18, d / 2 + pd + 0.3));
  }

  if (sign) {
    const tex = signTexture(sign, { sub: signSub });
    const sMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.85 });
    const board = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 1.62), sMat);
    board.position.set(0, h + 1.5, d / 2 + 0.28);
    g.add(board);
    g.add(box(5.4, 1.8, 0.1, WOOD_DARK, 0, h + 1.5, d / 2 + 0.2));
  }

  for (const sx of [-1, 1]) {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.34, 0.24),
      new THREE.MeshStandardMaterial({ color: 0xffcf7a, emissive: 0xffa63c, emissiveIntensity: 2.2, roughness: 0.6 }));
    lamp.position.set(sx * 1.5, 2.9, d / 2 + 0.3);
    g.add(lamp);
    world.windows.push(lamp.material);
  }

  g.userData.box = { minX: -w / 2 - 0.15, maxX: w / 2 + 0.15, minZ: -d / 2 - 0.15, maxZ: d / 2 + 0.15, maxY: h + facade };
  return g;
}

// ------------------------------------------------------------------ props
export function barrel(world, x, z, s = 1) {
  const { WOOD_DARK, METAL } = mats();
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.CylinderGeometry(0.34 * s, 0.3 * s, 0.95 * s, 10), WOOD_DARK);
  body.position.y = 0.48 * s; body.castShadow = true; body.receiveShadow = true;
  g.add(body);
  for (const y of [0.2, 0.75]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.335 * s, 0.026, 4, 12), METAL);
    ring.rotation.x = Math.PI / 2; ring.position.y = y * s + 0.03;
    g.add(ring);
  }
  g.position.set(x, terrainHeight(x, z), z);
  world.scene.add(g);
  world.colliders.push({ x, z, r: 0.4 * s, h: 1 });
  return g;
}

export function crate(world, x, z, s = 1) {
  const { WOOD } = mats();
  const m = box(0.85 * s, 0.85 * s, 0.85 * s, WOOD);
  m.position.set(x, terrainHeight(x, z) + 0.42 * s, z);
  m.rotation.y = Math.random() * 0.8;
  world.scene.add(m);
  world.colliders.push({ x, z, r: 0.5 * s, h: 0.9 });
}

export function hitchPost(world, x, z, rotY = 0) {
  const { WOOD_DARK } = mats();
  const g = new THREE.Group();
  for (const sx of [-1.1, 1.1]) g.add(box(0.16, 1.25, 0.16, WOOD_DARK, sx, 0.62, 0));
  g.add(box(2.4, 0.14, 0.14, WOOD_DARK, 0, 1.15, 0));
  g.add(box(2.6, 0.1, 0.1, WOOD_DARK, 0, 0.55, 0));
  g.position.set(x, terrainHeight(x, z), z);
  g.rotation.y = rotY;
  world.scene.add(g);
  world.colliders.push({ x, z, r: 0.55, h: 1.2 });
}

export function trough(world, x, z, rotY = 0) {
  const { WOOD_DARK } = mats();
  const g = new THREE.Group();
  g.add(box(2.6, 0.5, 0.8, WOOD_DARK, 0, 0.35, 0));
  const waterMat = new THREE.MeshStandardMaterial({ color: 0x2f4a52, roughness: 0.12, metalness: 0.4 });
  g.add(box(2.3, 0.06, 0.55, waterMat, 0, 0.58, 0));
  g.position.set(x, terrainHeight(x, z), z);
  g.rotation.y = rotY;
  world.scene.add(g);
  world.colliders.push({ x, z, r: 1.0, h: 0.6 });
}

let SMOKE_TEX = null;
function smokeTexture() {
  if (SMOKE_TEX) return SMOKE_TEX;
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d');
  const grd = g.createRadialGradient(32, 32, 2, 32, 32, 30);
  grd.addColorStop(0, 'rgba(255,255,255,.55)');
  grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, 64, 64);
  SMOKE_TEX = new THREE.CanvasTexture(c);
  return SMOKE_TEX;
}

export function campfire(world, x, z) {
  const { STONE, WOOD_DARK } = mats();
  const g = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * Math.PI * 2;
    const r = box(0.3, 0.18, 0.26, STONE, Math.cos(a) * 0.85, 0.09, Math.sin(a) * 0.85);
    r.rotation.y = a;
    g.add(r);
  }
  for (let i = 0; i < 5; i++) {
    const l = box(0.11, 1.0, 0.11, WOOD_DARK, 0, 0.16, 0);
    l.rotation.z = Math.PI / 2 - 0.5 + i * 0.25;
    l.rotation.y = i * 1.25;
    g.add(l);
  }
  const flames = [];
  for (let i = 0; i < 5; i++) {
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.18 + i * 0.03, 0.55 + i * 0.12, 5),
      new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffca5a : 0xff7a22, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending }));
    f.position.set((i - 2) * 0.1, 0.3, (i % 2 ? 0.1 : -0.1));
    flames.push(f); g.add(f);
  }
  const light = new THREE.PointLight(0xff9a3c, 6, 20, 2);
  light.position.set(0, 1.0, 0);
  g.add(light);
  const smoke = [];
  for (let i = 0; i < 6; i++) {
    const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeTexture(), transparent: true, opacity: 0.1, depthWrite: false, color: 0x9a9a94 }));
    s.position.set(0, 1.2 + i * 0.8, 0);
    s.scale.setScalar(1.2 + i * 0.5);
    g.add(s); smoke.push(s);
  }
  const y = terrainHeight(x, z);
  g.position.set(x, y, z);
  world.scene.add(g);
  world.fires.push({ group: g, light, flames, smoke, pos: new THREE.Vector3(x, y + 1, z) });
  world.colliders.push({ x, z, r: 0.85, h: 0.8 });
  return g;
}

export function tent(world, x, z, rotY = 0, color = '#c9b48a') {
  const { WOOD_DARK } = mats();
  const g = new THREE.Group();
  const m = new THREE.MeshStandardMaterial({ map: clothTexture(color), roughness: 0.95, side: THREE.DoubleSide });
  const shape = new THREE.Shape();
  shape.moveTo(-1.6, 0); shape.lineTo(1.6, 0); shape.lineTo(0, 2.1); shape.lineTo(-1.6, 0);
  const geo = new THREE.ExtrudeGeometry(shape, { depth: 3.2, bevelEnabled: false });
  geo.translate(0, 0, -1.6);
  const canopy = new THREE.Mesh(geo, m);
  canopy.castShadow = true; canopy.receiveShadow = true;
  g.add(canopy);
  g.add(box(0.09, 2.3, 0.09, WOOD_DARK, 0, 1.15, -1.5));
  g.position.set(x, terrainHeight(x, z), z);
  g.rotation.y = rotY;
  world.scene.add(g);
  world.colliders.push({ x, z, r: 1.7, h: 2 });
  return g;
}

export function windmill(world, x, z, scale = 1) {
  const { WOOD_GREY, METAL } = mats();
  const g = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const leg = box(0.16, 7 * scale, 0.16, WOOD_GREY, Math.cos(a) * 0.9 * scale, 3.5 * scale, Math.sin(a) * 0.9 * scale);
    leg.rotation.x = Math.sin(a) * 0.09;
    leg.rotation.z = -Math.cos(a) * 0.09;
    g.add(leg);
  }
  g.add(box(2.6 * scale, 0.14, 2.6 * scale, WOOD_GREY, 0, 3.4 * scale, 0));
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.5, 8), METAL);
  hub.rotation.x = Math.PI / 2;
  hub.position.set(0, 7.2 * scale, 0.3);
  g.add(hub);
  const blades = new THREE.Group();
  blades.position.set(0, 7.2 * scale, 0.55);
  const bladeMat = new THREE.MeshStandardMaterial({ color: 0xa8a08e, roughness: 0.9, metalness: 0.3 });
  for (let i = 0; i < 10; i++) {
    const holder = new THREE.Group();
    holder.rotation.z = (i / 10) * Math.PI * 2;
    const bb = box(0.32, 2.0 * scale, 0.04, bladeMat, 0, 1.1 * scale, 0);
    bb.rotation.y = 0.25;
    holder.add(bb);
    blades.add(holder);
  }
  g.add(blades);
  g.add(box(0.08, 0.08, 1.6, METAL, 0, 7.2 * scale, -1.1));
  g.position.set(x, terrainHeight(x, z), z);
  g.rotation.y = (x * 0.37 + z * 0.11) % 6.28;
  world.scene.add(g);
  world.spinners.push(blades);
  world.colliders.push({ x, z, r: 1.3, h: 7 });
  return g;
}

export function waterTower(world, x, z) {
  const { WOOD_GREY, WOOD_DARK, METAL } = mats();
  const g = new THREE.Group();
  const spread = 2.6;
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const leg = box(0.22, 8.2, 0.22, WOOD_GREY, Math.cos(a) * spread * 0.55, 4.1, Math.sin(a) * spread * 0.55);
    leg.rotation.z = -Math.cos(a) * 0.07;
    leg.rotation.x = Math.sin(a) * 0.07;
    g.add(leg);
  }
  for (const y of [2.4, 5.4]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(spread * 0.66, 0.06, 4, 12), WOOD_DARK);
    ring.rotation.x = Math.PI / 2; ring.position.y = y;
    g.add(ring);
  }
  const tank = new THREE.Mesh(new THREE.CylinderGeometry(3.0, 3.0, 3.2, 16),
    new THREE.MeshStandardMaterial({ map: woodTexture('#6b5334', 9, 3), roughness: 0.95 }));
  tank.position.y = 9.4; tank.castShadow = true; tank.receiveShadow = true;
  g.add(tank);
  const roof = new THREE.Mesh(new THREE.ConeGeometry(3.4, 1.5, 16), mat(0x4a3a2a, { roughness: 0.9 }));
  roof.position.y = 11.7; roof.castShadow = true;
  g.add(roof);
  for (const y of [8.2, 9.4, 10.6]) {
    const band = new THREE.Mesh(new THREE.TorusGeometry(3.04, 0.07, 4, 20), METAL);
    band.rotation.x = Math.PI / 2; band.position.y = y;
    g.add(band);
  }
  // ladder
  for (const sx of [-0.3, 0.3]) g.add(box(0.07, 9, 0.07, WOOD_DARK, sx, 4.5, 2.55));
  for (let i = 0; i < 12; i++) g.add(box(0.7, 0.06, 0.06, WOOD_DARK, 0, 0.6 + i * 0.72, 2.55));
  g.position.set(x, terrainHeight(x, z), z);
  g.rotation.y = 0.4;
  world.scene.add(g);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    world.colliders.push({ x: x + Math.cos(a + 0.4) * spread * 0.55, z: z + Math.sin(a + 0.4) * spread * 0.55, r: 0.5, h: 8 });
  }
  return g;
}

export function railFence(world, x0, z0, x1, z1, gapAt = -1) {
  const { WOOD_GREY } = mats();
  const g = new THREE.Group();
  const dx = x1 - x0, dz = z1 - z0;
  const len = Math.hypot(dx, dz);
  const n = Math.max(2, Math.round(len / 3));
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    if (gapAt > 0 && Math.abs(t - gapAt) < 0.09) continue;
    const x = x0 + dx * t, z = z0 + dz * t;
    const y = terrainHeight(x, z);
    g.add(box(0.14, 1.3, 0.14, WOOD_GREY, x, y + 0.65, z));
    if (i < n) {
      const t2 = (i + 1) / n;
      if (gapAt > 0 && Math.abs((i + 0.5) / n - gapAt) < 0.12) continue;
      const nx = x0 + dx * t2, nz = z0 + dz * t2;
      const ny = terrainHeight(nx, nz);
      for (const ry of [0.55, 1.0]) {
        const rail = box(0.08, 0.1, Math.hypot(nx - x, nz - z), WOOD_GREY,
          (x + nx) / 2, (y + ny) / 2 + ry, (z + nz) / 2);
        rail.rotation.y = Math.atan2(nx - x, nz - z);
        g.add(rail);
      }
    }
  }
  world.scene.add(g);
  const segs = Math.ceil(len / 2.2);
  for (let i = 0; i <= segs; i++) {
    const t = i / segs;
    if (gapAt > 0 && Math.abs(t - gapAt) < 0.1) continue;
    world.colliders.push({ x: x0 + dx * t, z: z0 + dz * t, r: 0.45, h: 1.2 });
  }
  return g;
}

export function wagon(world, x, z, rotY = 0, scale = 1) {
  const { WOOD, WOOD_DARK } = mats();
  const g = new THREE.Group();
  g.add(box(3.4, 0.2, 1.7, WOOD, 0, 1.0, 0));
  for (const sx of [-1, 1]) g.add(box(0.16, 0.75, 1.7, WOOD_DARK, sx * 1.65, 1.35, 0));
  for (const sz of [-1, 1]) g.add(box(3.4, 0.6, 0.14, WOOD_DARK, 0, 1.3, sz * 0.82));
  const canvasMat = new THREE.MeshStandardMaterial({ map: clothTexture('#d8cdb2'), roughness: 0.95, side: THREE.DoubleSide });
  const sheet = new THREE.Mesh(new THREE.CylinderGeometry(0.88, 0.88, 3.3, 10, 1, true, 0, Math.PI), canvasMat);
  sheet.rotation.z = Math.PI / 2;
  sheet.position.y = 1.5;
  sheet.castShadow = true;
  g.add(sheet);
  const wheelGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.14, 12);
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const w = new THREE.Mesh(wheelGeo, WOOD_DARK);
    w.rotation.x = Math.PI / 2;
    w.position.set(sx * 1.2, 0.62, sz * 0.95);
    w.castShadow = true;
    g.add(w);
  }
  g.position.set(x, terrainHeight(x, z), z);
  g.rotation.y = rotY;
  g.scale.setScalar(scale);
  world.scene.add(g);
  world.colliders.push({ x, z, r: 1.7 * scale, h: 2.2 });
  return g;
}
