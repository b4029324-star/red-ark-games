import * as THREE from 'three';

function canvas(w = 512, h = 512) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return [c, c.getContext('2d')];
}

function tex(c, repeatX = 1, repeatY = 1) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeatX, repeatY);
  t.anisotropy = 4;
  return t;
}

function splatter(ctx, x, y, r, color, alpha = 0.6) {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.fillStyle = color;
  for (let i = 0; i < 18; i++) {
    const a = Math.random() * Math.PI * 2;
    const d = Math.random() * r;
    ctx.beginPath();
    ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d * 0.7, 1 + Math.random() * r * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

function grime(ctx, w, h, n = 180, alpha = 0.14) {
  for (let i = 0; i < n; i++) {
    ctx.fillStyle = `rgba(${20 + Math.random() * 35},${18 + Math.random() * 25},${14 + Math.random() * 20},${alpha * Math.random()})`;
    const x = Math.random() * w, y = Math.random() * h;
    ctx.beginPath();
    ctx.ellipse(x, y, 2 + Math.random() * 40, 1 + Math.random() * 16, Math.random() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function wallTexture() {
  const [c, ctx] = canvas(512, 512);
  ctx.fillStyle = '#5c4b3c';
  ctx.fillRect(0, 0, 512, 512);
  // faded candy stripes
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i % 2 ? 'rgba(78,22,28,.55)' : 'rgba(132,103,70,.28)';
    ctx.fillRect(i * 64, 0, 64, 512);
  }
  // peel / water damage
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = `rgba(${20 + Math.random() * 40},${15 + Math.random() * 20},10,${0.15 + Math.random() * 0.3})`;
    ctx.beginPath();
    ctx.ellipse(Math.random() * 512, Math.random() * 512, 12 + Math.random() * 70, 4 + Math.random() * 30, Math.random() * 3, 0, 7);
    ctx.fill();
  }
  grime(ctx, 512, 512, 260, 0.3);
  // cracks
  ctx.strokeStyle = 'rgba(20,14,10,.5)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    let x = Math.random() * 512, y = Math.random() * 512;
    ctx.beginPath(); ctx.moveTo(x, y);
    for (let j = 0; j < 8; j++) { x += (Math.random() - 0.5) * 28; y += Math.random() * 22; ctx.lineTo(x, y); }
    ctx.stroke();
  }
  return tex(c, 2, 2);
}

export function floorTexture() {
  const [c, ctx] = canvas(512, 512);
  const s = 128;
  for (let y = 0; y < 4; y++) for (let x = 0; x < 4; x++) {
    ctx.fillStyle = (x + y) % 2 ? '#151311' : '#514437';
    ctx.fillRect(x * s, y * s, s, s);
  }
  // grout
  ctx.strokeStyle = 'rgba(0,0,0,.8)'; ctx.lineWidth = 3;
  for (let i = 0; i <= 4; i++) {
    ctx.beginPath(); ctx.moveTo(i * s, 0); ctx.lineTo(i * s, 512); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, i * s); ctx.lineTo(512, i * s); ctx.stroke();
  }
  grime(ctx, 512, 512, 380, 0.42);
  splatter(ctx, 90, 360, 34, '#3b0808', 0.45);
  splatter(ctx, 420, 90, 18, '#2e0606', 0.4);
  return tex(c, 12, 12);
}

export function ceilingTexture() {
  const [c, ctx] = canvas(256, 256);
  ctx.fillStyle = '#0b0b0c';
  ctx.fillRect(0, 0, 256, 256);
  grime(ctx, 256, 256, 100, 0.4);
  return tex(c, 10, 10);
}

export function bloodText(lines, opts = {}) {
  const [c, ctx] = canvas(1024, 512);
  ctx.clearRect(0, 0, 1024, 512);
  const size = opts.size || 92;
  ctx.font = `900 ${size}px Impact, "Arial Black", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = opts.color || '#5a0505';
  ctx.shadowColor = 'rgba(20,0,0,.9)';
  ctx.shadowBlur = 6;
  const arr = Array.isArray(lines) ? lines : [lines];
  const lineH = size * 1.05;
  const startY = 256 - (arr.length - 1) * lineH / 2;
  arr.forEach((line, i) => {
    ctx.save();
    ctx.translate(512 + (Math.random() - 0.5) * 18, startY + i * lineH);
    ctx.rotate((Math.random() - 0.5) * 0.06);
    ctx.fillText(line, 0, 0);
    // drips
    for (let d = 0; d < 14; d++) {
      const x = (Math.random() - 0.5) * ctx.measureText(line).width;
      const y = size * 0.35;
      const len = 12 + Math.random() * 95;
      ctx.strokeStyle = `rgba(70,3,3,${0.35 + Math.random() * 0.5})`;
      ctx.lineWidth = 1 + Math.random() * 4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + (Math.random() - 0.5) * 8, y + len * 0.6, x, y + len);
      ctx.stroke();
    }
    ctx.restore();
  });
  return tex(c, 1, 1);
}
export function arrowTexture() {
  const [c, ctx] = canvas(256, 256);
  ctx.clearRect(0, 0, 256, 256);
  ctx.strokeStyle = 'rgba(92,5,5,.9)';
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(128, 218);
  ctx.lineTo(128, 78);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(58, 112);
  ctx.lineTo(128, 38);
  ctx.lineTo(198, 112);
  ctx.stroke();
  for (let i = 0; i < 9; i++) {
    const x = 90 + Math.random() * 76;
    const y = 70 + Math.random() * 150;
    ctx.strokeStyle = `rgba(80,3,3,${0.3 + Math.random() * 0.4})`;
    ctx.lineWidth = 1 + Math.random() * 3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 6, y + 6 + Math.random() * 26);
    ctx.stroke();
  }
  return tex(c, 1, 1);
}

export function tallyTexture() {
  const [c, ctx] = canvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);
  ctx.strokeStyle = 'rgba(92,4,4,.8)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  for (let i = 0; i < 38; i++) {
    const col = i % 5, row = Math.floor(i / 5);
    const x = 70 + col * 42 + row * 45, y = 80 + row * 72;
    ctx.beginPath();
    ctx.moveTo(x + (Math.random() - 0.5) * 10, y);
    ctx.lineTo(x + (Math.random() - 0.5) * 12, y + 46);
    ctx.stroke();
  }
  for (let i = 0; i < 7; i++) {
    const row = Math.floor(i);
    ctx.beginPath();
    ctx.moveTo(45 + row * 45, 130 + row * 72);
    ctx.lineTo(240 + row * 45, 86 + row * 72);
    ctx.stroke();
  }
  return tex(c, 1, 1);
}

export function crackTexture() {
  const [c, ctx] = canvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);
  const cx = 250 + Math.random() * 20, cy = 250 + Math.random() * 20;
  ctx.strokeStyle = 'rgba(220,230,235,.55)';
  ctx.shadowColor = 'rgba(255,255,255,.6)';
  ctx.shadowBlur = 2;
  const arms = 15;
  for (let i = 0; i < arms; i++) {
    let a = (i / arms) * Math.PI * 2 + Math.random() * 0.2;
    let x = cx, y = cy;
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(x, y);
    const seg = 5 + Math.random() * 5;
    for (let s = 0; s < seg; s++) {
      a += (Math.random() - 0.5) * 0.3;
      const len = 12 + Math.random() * 34;
      x += Math.cos(a) * len; y += Math.sin(a) * len;
      ctx.lineTo(x, y);
      if (Math.random() < 0.25) {
        ctx.moveTo(x, y);
        const bx = x + Math.cos(a + 0.8) * 20, by = y + Math.sin(a + 0.8) * 20;
        ctx.lineTo(bx, by); ctx.moveTo(x, y);
      }
    }
    ctx.lineWidth = 1.2 + Math.random() * 1.5;
    ctx.stroke();
  }
  // bullet-ish impact
  ctx.fillStyle = 'rgba(235,240,240,.35)';
  ctx.beginPath(); ctx.arc(cx, cy, 5, 0, 7); ctx.fill();
  const t = tex(c, 1, 1);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function mirrorDirtTexture() {
  const [c, ctx] = canvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);
  // corner patina
  const g = ctx.createRadialGradient(256, 256, 90, 256, 256, 300);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(14,16,14,.55)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 512, 512);
  grime(ctx, 512, 512, 100, 0.3);
  ctx.strokeStyle = 'rgba(200,210,205,.12)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.moveTo(Math.random() * 512, Math.random() * 512);
    ctx.lineTo(Math.random() * 512, Math.random() * 512);
    ctx.stroke();
  }
  const t = tex(c, 1, 1);
  return t;
}

export function tentTexture() {
  const [c, ctx] = canvas(512, 512);
  ctx.fillStyle = '#241016';
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 10; i++) {
    ctx.fillStyle = i % 2 ? '#3a0d14' : '#7a1724';
    ctx.fillRect(i * 52, 0, 52, 512);
  }
  grime(ctx, 512, 512, 180, 0.35);
  return tex(c, 2, 2);
}

export function woodTexture() {
  const [c, ctx] = canvas(256, 256);
  ctx.fillStyle = '#3b2a1c'; ctx.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 60; i++) {
    ctx.strokeStyle = `rgba(${20 + Math.random() * 30},${12 + Math.random() * 20},8,${0.2 + Math.random() * 0.3})`;
    ctx.lineWidth = 1 + Math.random() * 3;
    ctx.beginPath();
    const y = Math.random() * 256;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(80, y + 8, 150, y - 8, 256, y + 2);
    ctx.stroke();
  }
  grime(ctx, 256, 256, 80, 0.3);
  return tex(c, 2, 2);
}

export function posterTexture(text = 'CARNIVAL', sub = 'OF THE LOST') {
  const [c, ctx] = canvas(512, 768);
  ctx.fillStyle = '#b39a6b'; ctx.fillRect(0, 0, 512, 768);
  ctx.fillStyle = '#561016';
  ctx.fillRect(20, 20, 472, 728);
  ctx.strokeStyle = '#d3b46f'; ctx.lineWidth = 6; ctx.strokeRect(35, 35, 442, 698);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e7d3a0';
  ctx.font = '900 72px Georgia, serif';
  ctx.fillText(text, 256, 190);
  ctx.font = '700 38px Georgia, serif';
  ctx.fillText(sub, 256, 250);
  // clown silhouette face
  ctx.fillStyle = '#d9c7ac';
  ctx.beginPath(); ctx.ellipse(256, 440, 112, 140, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#171313';
  ctx.beginPath(); ctx.ellipse(208, 415, 26, 36, -0.2, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(304, 415, 26, 36, 0.2, 0, 7); ctx.fill();
  ctx.fillStyle = '#a51f2a';
  ctx.beginPath(); ctx.arc(256, 460, 25, 0, 7); ctx.fill();
  ctx.strokeStyle = '#7c0c14'; ctx.lineWidth = 12; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(256, 480, 74, 0.25, Math.PI - 0.25); ctx.stroke();
  ctx.font = '700 28px Georgia, serif';
  ctx.fillStyle = '#e7d3a0';
  ctx.fillText('ONE NIGHT ONLY', 256, 655);
  grime(ctx, 512, 768, 160, 0.35);
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = `rgba(80,60,30,${Math.random() * 0.25})`;
    ctx.beginPath(); ctx.ellipse(Math.random() * 512, Math.random() * 768, 20 + Math.random() * 50, 10 + Math.random() * 20, 0, 0, 7); ctx.fill();
  }
  return tex(c, 1, 1);
}

export function faceTexture() {
  const [c, ctx] = canvas(512, 512);
  ctx.clearRect(0, 0, 512, 512);
  // smeared white face paint
  ctx.fillStyle = 'rgba(225,218,202,.94)';
  ctx.beginPath(); ctx.ellipse(256, 250, 178, 210, 0, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(35,12,15,.9)';
  ctx.beginPath(); ctx.ellipse(185, 205, 43, 58, -0.18, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(327, 205, 43, 58, 0.18, 0, 7); ctx.fill();
  // blood tears
  ctx.strokeStyle = 'rgba(120,4,8,.9)'; ctx.lineWidth = 12;
  for (const x of [185, 327]) {
    ctx.beginPath(); ctx.moveTo(x, 240); ctx.bezierCurveTo(x - 8, 310, x + 14, 350, x, 412); ctx.stroke();
  }
  // red nose
  ctx.fillStyle = '#a30f18';
  ctx.beginPath(); ctx.arc(256, 292, 34, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,.55)';
  ctx.beginPath(); ctx.arc(246, 280, 8, 0, 7); ctx.fill();
  // jagged grin
  ctx.fillStyle = '#140609';
  ctx.beginPath();
  ctx.moveTo(100, 342);
  for (let i = 0; i <= 12; i++) {
    const x = 100 + i * 26;
    ctx.lineTo(x + 13, 342 + (i % 2 ? 0 : 22));
  }
  ctx.lineTo(412, 400);
  for (let i = 12; i >= 0; i--) {
    const x = 100 + i * 26;
    ctx.lineTo(x + 13, 400 - (i % 2 ? 0 : 26));
  }
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#d8c9a8';
  for (let i = 0; i < 9; i++) {
    const x = 116 + i * 34;
    ctx.beginPath();
    ctx.moveTo(x, 352); ctx.lineTo(x + 12, 378); ctx.lineTo(x + 24, 352);
    ctx.fill();
  }
  // cracks in paint
  ctx.strokeStyle = 'rgba(50,35,28,.5)'; ctx.lineWidth = 2;
  for (let i = 0; i < 20; i++) {
    ctx.beginPath(); ctx.moveTo(80 + Math.random() * 360, 60 + Math.random() * 400); ctx.lineTo(80 + Math.random() * 360, 60 + Math.random() * 400); ctx.stroke();
  }
  return tex(c, 1, 1);
}

export function glowTexture() {
  const [c, ctx] = canvas(128, 128);
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(255,255,255,.5)');
  g.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
  return tex(c, 1, 1);
}

export function beamTexture() {
  const [c, ctx] = canvas(128, 256);
  const g = ctx.createLinearGradient(0, 0, 0, 256);
  g.addColorStop(0, 'rgba(210,230,255,0)');
  g.addColorStop(0.15, 'rgba(210,230,255,.24)');
  g.addColorStop(0.6, 'rgba(190,215,255,.09)');
  g.addColorStop(1, 'rgba(180,200,255,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 256);
  const t = tex(c, 1, 1);
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  return t;
}

export function staticTexture() {
  const [c, ctx] = canvas(256, 256);
  const d = ctx.createImageData(256, 256);
  for (let i = 0; i < d.data.length; i += 4) {
    const v = Math.random() * 255;
    d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
    d.data[i + 3] = 255;
  }
  ctx.putImageData(d, 0, 0);
  return tex(c, 1, 1);
}
