import * as THREE from 'three';

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
// Frame-rate independent exponential smoothing.
export const damp = (a, b, lambda, dt) => lerp(a, b, 1 - Math.exp(-lambda * dt));
export const smoothstep = (t) => t * t * (3 - 2 * t);
export const TAU = Math.PI * 2;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const rng = mulberry32(20261125);
export const rand = (a = 0, b = 1) => a + (b - a) * rng();
export const randInt = (a, b) => Math.floor(rand(a, b + 1));
export const pick = (arr) => arr[Math.floor(rng() * arr.length)];

function canvasTexture(size, draw, repeat = 1) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const ctx = c.getContext('2d');
  draw(ctx, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeat, repeat);
  tex.anisotropy = 4;
  return tex;
}

function grain(ctx, size, count, alpha, colors, r) {
  for (let i = 0; i < count; i++) {
    const x = r() * size, y = r() * size;
    const s = 0.5 + r() * 3.5;
    ctx.globalAlpha = alpha * (0.35 + r() * 0.65);
    ctx.fillStyle = colors[Math.floor(r() * colors.length)];
    ctx.fillRect(x, y, s, s * (0.5 + r()));
  }
  ctx.globalAlpha = 1;
}

export function makeRustTexture() {
  const r = mulberry32(7);
  return canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#6a4632';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 40; i++) {
      const x = r() * s, y = r() * s, rad = 6 + r() * 34;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      const c = ['#7c5334', '#4e3324', '#8a5f3c', '#3d2a20'][Math.floor(r() * 4)];
      g.addColorStop(0, c);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill();
    }
    // Vertical rust streaks.
    for (let i = 0; i < 60; i++) {
      ctx.globalAlpha = 0.05 + r() * 0.12;
      ctx.fillStyle = r() > 0.5 ? '#3a2419' : '#a5744a';
      ctx.fillRect(r() * s, r() * s, 1 + r() * 2, 8 + r() * 40);
    }
    ctx.globalAlpha = 1;
    grain(ctx, s, 2200, 0.35, ['#2e1f17', '#b07c4e', '#5a3c2a', '#8a6040'], r);
  });
}

export function makeSandTexture() {
  const r = mulberry32(19);
  return canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#c9a273';
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 26; i++) {
      const x = r() * s, y = r() * s, rad = 18 + r() * 50;
      const g = ctx.createRadialGradient(x, y, 0, x, y, rad);
      g.addColorStop(0, r() > 0.5 ? 'rgba(224,190,142,0.5)' : 'rgba(163,124,84,0.4)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, rad, 0, TAU); ctx.fill();
    }
    // Wind ripples.
    for (let i = 0; i < 90; i++) {
      ctx.globalAlpha = 0.05 + r() * 0.07;
      ctx.strokeStyle = r() > 0.5 ? '#e8cf9f' : '#a9825a';
      ctx.lineWidth = 1 + r() * 1.5;
      ctx.beginPath();
      const y0 = r() * s;
      for (let x = 0; x <= s; x += 8) ctx.lineTo(x, y0 + Math.sin(x * 0.06 + r()) * 2.5);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    grain(ctx, s, 3000, 0.25, ['#e2c493', '#a87f54', '#d3ae7c'], r);
  });
}

export function makeRoadTexture() {
  const r = mulberry32(31);
  return canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#8b8478';
    ctx.fillRect(0, 0, s, s);
    grain(ctx, s, 5200, 0.3, ['#9a9387', '#736c60', '#a49c8f', '#635d53'], r);
    for (let i = 0; i < 14; i++) {
      ctx.globalAlpha = 0.25 + r() * 0.3;
      ctx.strokeStyle = '#4a463d';
      ctx.lineWidth = 1 + r() * 2;
      ctx.beginPath();
      let x = r() * s, y = r() * s;
      ctx.moveTo(x, y);
      for (let k = 0; k < 4; k++) {
        x += (r() - 0.5) * 40; y += (r() - 0.5) * 40;
        ctx.lineTo(x, y);
      }
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }, 1);
}

export function makeMetalTexture() {
  const r = mulberry32(53);
  return canvasTexture(256, (ctx, s) => {
    ctx.fillStyle = '#8d8f92';
    ctx.fillRect(0, 0, s, s);
    grain(ctx, s, 3000, 0.3, ['#b6b9bc', '#6c6e71', '#9a9da1', '#55585c'], r);
    for (let i = 0; i < 50; i++) {
      ctx.globalAlpha = 0.15;
      ctx.strokeStyle = '#d7dadd';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(r() * s, r() * s);
      ctx.lineTo(r() * s, r() * s);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  });
}

export function createMaterials() {
  const rust = makeRustTexture();
  const sand = makeSandTexture();
  const road = makeRoadTexture();
  const metal = makeMetalTexture();
  rust.repeat.set(2, 2);
  sand.repeat.set(90, 90);
  road.repeat.set(3, 260);
  metal.repeat.set(2, 2);

  return {
    rust: new THREE.MeshStandardMaterial({ map: rust, color: 0xa98a72, roughness: 0.86, metalness: 0.42 }),
    rustDark: new THREE.MeshStandardMaterial({ map: rust, color: 0x6d5344, roughness: 0.9, metalness: 0.4 }),
    paint: new THREE.MeshStandardMaterial({ map: rust, color: 0x7d8f7a, roughness: 0.7, metalness: 0.5 }),
    metal: new THREE.MeshStandardMaterial({ map: metal, color: 0xb9bcc0, roughness: 0.42, metalness: 0.85 }),
    metalDark: new THREE.MeshStandardMaterial({ color: 0x4a4d52, roughness: 0.5, metalness: 0.8 }),
    chrome: new THREE.MeshStandardMaterial({ color: 0xd9dde2, roughness: 0.18, metalness: 1 }),
    rubber: new THREE.MeshStandardMaterial({ color: 0x1b1b1d, roughness: 0.95, metalness: 0.05 }),
    glass: new THREE.MeshStandardMaterial({ color: 0x9fb6bb, roughness: 0.12, metalness: 0.2, transparent: true, opacity: 0.34 }),
    seat: new THREE.MeshStandardMaterial({ color: 0x5b4032, roughness: 0.95, metalness: 0 }),
    glove: new THREE.MeshStandardMaterial({ color: 0x3f3a33, roughness: 0.95, metalness: 0 }),
    gloveLight: new THREE.MeshStandardMaterial({ color: 0x6b6053, roughness: 0.92, metalness: 0 }),
    skin: new THREE.MeshStandardMaterial({ color: 0xb27c58, roughness: 0.74, metalness: 0 }),
    skinDark: new THREE.MeshStandardMaterial({ color: 0x8d5c3f, roughness: 0.8, metalness: 0 }),
    nail: new THREE.MeshStandardMaterial({ color: 0xe0c4b0, roughness: 0.4, metalness: 0 }),
    sleeve: new THREE.MeshStandardMaterial({ color: 0x77836c, roughness: 0.96, metalness: 0 }),
    cuff: new THREE.MeshStandardMaterial({ color: 0x4f5a49, roughness: 0.95, metalness: 0 }),
    cloth: new THREE.MeshStandardMaterial({ color: 0x6b7a6a, roughness: 0.95, metalness: 0 }),
    trouser: new THREE.MeshStandardMaterial({ color: 0x3d4756, roughness: 0.97, metalness: 0 }),
    boot: new THREE.MeshStandardMaterial({ color: 0x2a2521, roughness: 0.86, metalness: 0.04 }),
    belt: new THREE.MeshStandardMaterial({ color: 0x4b3a2a, roughness: 0.9, metalness: 0.02 }),
    concrete: new THREE.MeshStandardMaterial({ color: 0x9c958a, roughness: 0.96, metalness: 0 }),
    concreteDark: new THREE.MeshStandardMaterial({ color: 0x7b746a, roughness: 0.97, metalness: 0 }),
    wall: new THREE.MeshStandardMaterial({ color: 0xc2b096, roughness: 0.94, metalness: 0 }),
    wallTrim: new THREE.MeshStandardMaterial({ color: 0x8b7b63, roughness: 0.95, metalness: 0 }),
    roofTile: new THREE.MeshStandardMaterial({ color: 0x8a5a44, roughness: 0.92, metalness: 0.05 }),
    timber: new THREE.MeshStandardMaterial({ color: 0x6d4c35, roughness: 0.95, metalness: 0 }),
    bulbGlow: new THREE.MeshBasicMaterial({ color: 0xfff2cc }),
    sand: new THREE.MeshStandardMaterial({ map: sand, color: 0xd9b98d, roughness: 1, metalness: 0 }),
    road: new THREE.MeshStandardMaterial({ map: road, color: 0xc9c3b6, roughness: 0.95, metalness: 0.05 }),
    fuelCan: new THREE.MeshStandardMaterial({ color: 0xb43a2a, roughness: 0.6, metalness: 0.4 }),
    oilCan: new THREE.MeshStandardMaterial({ color: 0x2f2f31, roughness: 0.6, metalness: 0.5 }),
    coolantCan: new THREE.MeshStandardMaterial({ color: 0x2a6ea8, roughness: 0.6, metalness: 0.4 }),
    waterBottle: new THREE.MeshStandardMaterial({ color: 0x8fd3e8, roughness: 0.2, metalness: 0.1, transparent: true, opacity: 0.75 }),
    food: new THREE.MeshStandardMaterial({ color: 0xc07a3a, roughness: 0.9, metalness: 0 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x8a6a44, roughness: 0.95, metalness: 0 }),
    rock: new THREE.MeshStandardMaterial({ color: 0x8d7357, roughness: 0.98, metalness: 0.02, flatShading: true }),
    cactus: new THREE.MeshStandardMaterial({ color: 0x4f6b45, roughness: 0.9, metalness: 0 }),
    glassDark: new THREE.MeshStandardMaterial({ color: 0x2a3438, roughness: 0.25, metalness: 0.3 }),
    seam: new THREE.MeshBasicMaterial({ color: 0xff8a3c, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false }),
    orangeGlow: new THREE.MeshBasicMaterial({ color: 0xffa23a }),
    blueGlow: new THREE.MeshBasicMaterial({ color: 0x6fd0ff }),
    redLight: new THREE.MeshStandardMaterial({ color: 0x8a1f1a, emissive: 0x66110c, emissiveIntensity: 0.6, roughness: 0.4 }),
    glassLight: new THREE.MeshStandardMaterial({ color: 0xf2e6c0, emissive: 0x3a2f18, emissiveIntensity: 0.4, roughness: 0.2, metalness: 0.4 }),
    zombieSkin: new THREE.MeshStandardMaterial({ color: 0x86937a, roughness: 0.92, metalness: 0 }),
    zombieSkinB: new THREE.MeshStandardMaterial({ color: 0x7a7f6b, roughness: 0.94, metalness: 0 }),
    zombieShirt: new THREE.MeshStandardMaterial({ color: 0x4b4438, roughness: 0.97, metalness: 0 }),
    zombieShirtB: new THREE.MeshStandardMaterial({ color: 0x584a3f, roughness: 0.97, metalness: 0 }),
    zombiePants: new THREE.MeshStandardMaterial({ color: 0x33322e, roughness: 0.98, metalness: 0 }),
    ghost: new THREE.MeshBasicMaterial({ color: 0x5ce0c0, transparent: true, opacity: 0.32, depthWrite: false, side: THREE.DoubleSide }),
    highlight: new THREE.MeshBasicMaterial({ color: 0xffc766, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide }),
  };
}

// Small helper for box meshes.
export function box(w, h, d, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function cyl(rt, rb, h, seg, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

export function group(...children) {
  const g = new THREE.Group();
  for (const c of children) g.add(c);
  return g;
}
