import * as THREE from 'three';
import { mulberry32 } from '../core/util.js';

const cache = new Map();
function cached(key, make) {
  if (!cache.has(key)) cache.set(key, make());
  return cache.get(key);
}

export function woodTexture(tint = '#8b6239', seed = 1, repeat = 1) {
  return cached('wood' + tint + seed + repeat, () => {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    const rng = mulberry32(seed);
    g.fillStyle = tint; g.fillRect(0, 0, 256, 256);
    const planks = 8;
    const ph = 256 / planks;
    for (let p = 0; p < planks; p++) {
      const l = 0.82 + rng() * 0.3;
      g.fillStyle = shade(tint, l);
      g.fillRect(0, p * ph, 256, ph - 1);
      // grain
      for (let i = 0; i < 26; i++) {
        g.strokeStyle = `rgba(0,0,0,${0.03 + rng() * 0.07})`;
        g.lineWidth = 0.7 + rng();
        g.beginPath();
        const y = p * ph + 3 + rng() * (ph - 6);
        g.moveTo(0, y);
        g.bezierCurveTo(64, y + (rng() - 0.5) * 6, 160, y + (rng() - 0.5) * 6, 256, y + (rng() - 0.5) * 4);
        g.stroke();
      }
      // nail heads
      g.fillStyle = 'rgba(30,22,16,.5)';
      g.beginPath(); g.arc(10, p * ph + ph / 2, 1.6, 0, 7); g.fill();
      g.beginPath(); g.arc(246, p * ph + ph / 2, 1.6, 0, 7); g.fill();
    }
    g.fillStyle = 'rgba(0,0,0,.28)';
    for (let p = 1; p < planks; p++) g.fillRect(0, p * ph - 1, 256, 1.6);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(repeat, repeat);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  });
}

function shade(hex, mul) {
  const c = new THREE.Color(hex);
  c.multiplyScalar(mul);
  return '#' + c.getHexString();
}

export function signTexture(text, { bg = '#3b2a1b', fg = '#e8dcc0', sub = '' } = {}) {
  return cached('sign' + text + bg + fg + sub, () => {
    const c = document.createElement('canvas');
    c.width = 512; c.height = 160;
    const g = c.getContext('2d');
    g.fillStyle = bg; g.fillRect(0, 0, 512, 160);
    g.strokeStyle = 'rgba(0,0,0,.45)'; g.lineWidth = 8; g.strokeRect(4, 4, 504, 152);
    g.fillStyle = fg;
    g.textAlign = 'center';
    g.textBaseline = 'middle';
    g.font = `700 ${text.length > 12 ? 48 : 62}px Georgia, serif`;
    g.fillText(text, 256, sub ? 68 : 82);
    if (sub) {
      g.font = 'italic 26px Georgia, serif';
      g.fillStyle = 'rgba(232,220,192,.72)';
      g.fillText(sub, 256, 118);
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  });
}

export function stoneTexture(seed = 5) {
  return cached('stone' + seed, () => {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const rng = mulberry32(seed);
    g.fillStyle = '#8a7f6c'; g.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 90; i++) {
      const x = rng() * 256, y = rng() * 256, w = 18 + rng() * 46, h = 12 + rng() * 26;
      g.fillStyle = `rgba(${90 + rng() * 60 | 0},${84 + rng() * 55 | 0},${72 + rng() * 48 | 0},.85)`;
      g.beginPath(); g.ellipse(x, y, w / 2, h / 2, rng() * 3, 0, 7); g.fill();
      g.strokeStyle = 'rgba(40,34,26,.35)'; g.lineWidth = 1.4; g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(2, 2);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
}

export function clothTexture(color = '#7a3b2e') {
  return cached('cloth' + color, () => {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const g = c.getContext('2d');
    g.fillStyle = color; g.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 2600; i++) {
      g.fillStyle = `rgba(${Math.random() > 0.5 ? 255 : 0},${Math.random() > 0.5 ? 255 : 0},0,.03)`;
      g.fillRect(Math.random() * 128, Math.random() * 128, 2, 1);
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  });
}
