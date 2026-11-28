'use strict';
/* Rendering: terrain, props, buildings, lighting, weather, minimap. */

G.render = function (dt) {
  const ctx = G.ctx;
  const W = G.W, H = G.H;
  const sh = G.state.shake;
  const shx = sh ? G.rand(-sh, sh) : 0;
  const shy = sh ? G.rand(-sh, sh) : 0;

  ctx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  ctx.fillStyle = '#101a14';
  ctx.fillRect(0, 0, W, H);
  ctx.save();
  ctx.translate(-(G.cam.x - W / 2) + shx, -(G.cam.y - H / 2) + shy);

  drawTerrain(ctx);
  drawGroundMarks(ctx);

  // depth-sorted drawables
  const list = [];
  const pad = 120;
  const cx0 = G.cam.x - W / 2 - pad, cx1 = G.cam.x + W / 2 + pad;
  const cy0 = G.cam.y - H / 2 - pad, cy1 = G.cam.y + H / 2 + pad;

  for (const p of G.world.props) {
    if (p.x < cx0 || p.x > cx1 || p.y < cy0 || p.y > cy1) continue;
    list.push({ y: p.y, kind: 'prop', o: p });
  }
  for (const b of G.world.buildings) {
    if (b.x < cx0 || b.x > cx1 || b.y < cy0 || b.y > cy1) continue;
    list.push({ y: b.y, kind: 'building', o: b });
  }
  for (const c of G.corpses) {
    if (c.x < cx0 || c.x > cx1 || c.y < cy0 || c.y > cy1) continue;
    list.push({ y: c.y, kind: 'corpse', o: c });
  }
  for (const c of G.creatures) {
    if (c.x < cx0 || c.x > cx1 || c.y < cy0 || c.y > cy1) continue;
    list.push({ y: c.y, kind: 'creature', o: c });
  }
  for (const b of G.baits) {
    if (b.x < cx0 || b.x > cx1 || b.y < cy0 || b.y > cy1) continue;
    list.push({ y: b.y, kind: 'bait', o: b });
  }
  if (!G.player.dead) list.push({ y: G.player.y, kind: 'player', o: G.player });
  list.sort((a, b) => a.y - b.y);

  for (const d of list) {
    if (d.kind === 'prop') drawProp(ctx, d.o);
    else if (d.kind === 'building') drawBuilding(ctx, d.o);
    else if (d.kind === 'corpse') drawCorpse(ctx, d.o);
    else if (d.kind === 'creature') drawCreature(ctx, d.o);
    else if (d.kind === 'bait') drawBait(ctx, d.o);
    else if (d.kind === 'player') drawPlayer(ctx, d.o);
  }

  // projectiles
  for (const a of G.projectiles) {
    ctx.save();
    ctx.translate(a.x, a.y);
    ctx.rotate(Math.atan2(a.vy, a.vx));
    ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(8, 0); ctx.stroke();
    ctx.fillStyle = '#c8c0a8';
    ctx.beginPath(); ctx.moveTo(8, 0); ctx.lineTo(2, -3); ctx.lineTo(2, 3); ctx.fill();
    ctx.restore();
  }

  // particles
  for (const p of G.particles.list) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
  }
  ctx.globalAlpha = 1;

  // floating text
  ctx.textAlign = 'center';
  for (const f of G.floaters) {
    ctx.globalAlpha = Math.min(1, f.life * 1.6);
    ctx.font = '700 14px Georgia, serif';
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillText(f.text, f.x + 1, f.y + 1);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1;

  ctx.restore();

  drawDuskTint(ctx);
  drawLighting(ctx, shx, shy);
  drawWeather(ctx);
  drawVignette(ctx);
  G.ui.drawOverlays(ctx);
  drawMinimap(ctx);
};

function inView(x, y, pad) {
  pad = pad || 100;
  return x > G.cam.x - G.W / 2 - pad && x < G.cam.x + G.W / 2 + pad &&
    y > G.cam.y - G.H / 2 - pad && y < G.cam.y + G.H / 2 + pad;
}

/* ---------------- terrain ---------------- */
const TERRAIN_CHUNK = 512; // px of world space per cached chunk
const terrainChunks = new Map();

function paintTerrainChunk(c2, cx, cy) {
  const T = G.T, TS = G.TILE;
  const px0 = cx * TERRAIN_CHUNK, py0 = cy * TERRAIN_CHUNK;
  c2.translate(-px0, -py0);
  const tx0 = Math.floor(px0 / TS), ty0 = Math.floor(py0 / TS);
  const tx1 = Math.ceil((px0 + TERRAIN_CHUNK) / TS) - 1;
  const ty1 = Math.ceil((py0 + TERRAIN_CHUNK) / TS) - 1;
  for (let ty = Math.max(0, ty0); ty <= Math.min(G.MAP_H - 1, ty1); ty++) {
    for (let tx = Math.max(0, tx0); tx <= Math.min(G.MAP_W - 1, tx1); tx++) {
      const t = G.world.tiles[ty * G.MAP_W + tx];
      const h = hash2(tx, ty, 9);
      let col;
      switch (t) {
        case T.WATER: col = '#2a5f77'; break;
        case T.SAND: col = h > 0.5 ? '#c8b78c' : '#bfad81'; break;
        case T.ROCK: col = h > 0.5 ? '#73767c' : '#6b6e74'; break;
        case T.FOREST: col = h > 0.5 ? '#3d6736' : '#386030'; break;
        case T.DIRT: col = h > 0.5 ? '#8a7350' : '#836c4b'; break;
        default: col = h > 0.5 ? '#5e8a46' : '#587f42';
      }
      c2.fillStyle = col;
      c2.fillRect(tx * TS, ty * TS, TS + 1, TS + 1);
      if (t === T.GRASS || t === T.FOREST) {
        if (h > 0.45) {
          c2.strokeStyle = t === T.FOREST ? 'rgba(30,55,28,0.55)' : 'rgba(52,84,40,0.5)';
          c2.lineWidth = 1.5;
          const gx = tx * TS + 10 + h * 30, gy = ty * TS + 14 + h * 26;
          c2.beginPath();
          c2.moveTo(gx, gy); c2.lineTo(gx - 3, gy - 7);
          c2.moveTo(gx + 6, gy + 4); c2.lineTo(gx + 7, gy - 4);
          c2.stroke();
        }
      } else if (t === T.ROCK && h > 0.55) {
        c2.fillStyle = 'rgba(46,48,54,0.35)';
        c2.beginPath();
        c2.moveTo(tx * TS + 8, ty * TS + 30);
        c2.lineTo(tx * TS + 24, ty * TS + 12);
        c2.lineTo(tx * TS + 40, ty * TS + 34);
        c2.closePath(); c2.fill();
      } else if (t === T.DIRT && h > 0.6) {
        c2.fillStyle = 'rgba(110,92,64,0.5)';
        c2.beginPath();
        c2.arc(tx * TS + 16 + h * 24, ty * TS + 28, 2.4, 0, G.TAU);
        c2.fill();
      }
    }
  }
}

function terrainChunk(cx, cy) {
  // cap the offscreen resolution so a 3x phone screen cannot blow up memory
  const s = Math.min(G.dpr || 1, 2);
  const key = cx + ':' + cy + ':' + s;
  let cv = terrainChunks.get(key);
  if (cv) return cv;
  cv = document.createElement('canvas');
  cv.width = cv.height = Math.round(TERRAIN_CHUNK * s);
  const c2 = cv.getContext('2d');
  c2.setTransform(s, 0, 0, s, 0, 0);
  c2.fillStyle = '#6b6e74'; // beyond the map edge
  c2.fillRect(0, 0, TERRAIN_CHUNK, TERRAIN_CHUNK);
  paintTerrainChunk(c2, cx, cy);
  if (terrainChunks.size > 14) terrainChunks.delete(terrainChunks.keys().next().value);
  terrainChunks.set(key, cv);
  return cv;
}

function drawTerrain(ctx) {
  const TS = G.TILE;
  const x0 = Math.floor((G.cam.x - G.W / 2) / TS) - 1;
  const x1 = Math.ceil((G.cam.x + G.W / 2) / TS) + 1;
  const y0 = Math.floor((G.cam.y - G.H / 2) / TS) - 1;
  const y1 = Math.ceil((G.cam.y + G.H / 2) / TS) + 1;
  const cx0 = Math.floor(x0 * TS / TERRAIN_CHUNK), cx1 = Math.floor(x1 * TS / TERRAIN_CHUNK);
  const cy0 = Math.floor(y0 * TS / TERRAIN_CHUNK), cy1 = Math.floor(y1 * TS / TERRAIN_CHUNK);
  for (let cy = cy0; cy <= cy1; cy++) {
    for (let cx = cx0; cx <= cx1; cx++) {
      ctx.drawImage(terrainChunk(cx, cy), cx * TERRAIN_CHUNK, cy * TERRAIN_CHUNK, TERRAIN_CHUNK, TERRAIN_CHUNK);
    }
  }
  // water ripples keep moving, so they are drawn over the static chunk cache
  ctx.strokeStyle = 'rgba(180,220,230,0.16)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  for (let ty = y0; ty <= y1; ty++) {
    for (let tx = x0; tx <= x1; tx++) {
      if (tx < 0 || ty < 0 || tx >= G.MAP_W || ty >= G.MAP_H) continue;
      if (G.world.tiles[ty * G.MAP_W + tx] !== G.T.WATER) continue;
      const off = Math.sin(G.time * 1.4 + tx * 0.9 + ty * 0.6) * 5;
      const wx = tx * TS + 12, wy = ty * TS + 22 + off;
      ctx.moveTo(wx, wy);
      ctx.lineTo(wx + 32, wy);
    }
  }
  ctx.stroke();
}

function drawGroundMarks(ctx) {
  // camp boundary ring, subtle
  const w = G.world;
  ctx.save();
  ctx.strokeStyle = 'rgba(196,170,120,0.10)';
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 14]);
  ctx.beginPath();
  ctx.arc(w.campX, w.campY, 260, 0, G.TAU);
  ctx.stroke();
  ctx.restore();
}

/* ---------------- props ---------------- */
function drawProp(ctx, p) {
  const t = G.time;
  const cx = p.x, cy = p.y;
  ctx.save();
  if (p.type === 'tree') {
    const sway = Math.sin(t * 0.9 + p.sway) * 2;
    ctx.fillStyle = 'rgba(20,30,18,0.28)';
    ctx.beginPath(); ctx.ellipse(cx + 6, cy + 6, 26, 10, 0, 0, G.TAU); ctx.fill();
    if (!p.alive) {
      ctx.fillStyle = '#5a4630';
      ctx.beginPath(); ctx.ellipse(cx, cy, 11, 6, 0, 0, G.TAU); ctx.fill();
      ctx.fillStyle = '#7a6038';
      ctx.beginPath(); ctx.ellipse(cx, cy - 2, 8, 4, 0, 0, G.TAU); ctx.fill();
      ctx.restore(); return;
    }
    ctx.fillStyle = '#5b4127';
    ctx.fillRect(cx - 5, cy - 34, 10, 36);
    ctx.fillStyle = '#6d4f30';
    ctx.fillRect(cx - 5, cy - 34, 3, 36);
    const v = p.variant;
    const greens = ['#2f5a2c', '#3b6b33', '#356030', '#2b5329'];
    const r1 = 26 + v * 8;
    ctx.fillStyle = greens[Math.floor(v * 4) % 4];
    ctx.beginPath(); ctx.arc(cx + sway, cy - 48, r1, 0, G.TAU); ctx.fill();
    ctx.fillStyle = greens[(Math.floor(v * 4) + 1) % 4];
    ctx.beginPath(); ctx.arc(cx - 16 + sway * 0.7, cy - 40, r1 * 0.72, 0, G.TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 17 + sway * 0.8, cy - 38, r1 * 0.68, 0, G.TAU); ctx.fill();
    ctx.fillStyle = 'rgba(150,200,110,0.22)';
    ctx.beginPath(); ctx.arc(cx - 6 + sway, cy - 56, r1 * 0.5, 0, G.TAU); ctx.fill();
  } else if (p.type === 'rock') {
    ctx.fillStyle = 'rgba(20,20,20,0.25)';
    ctx.beginPath(); ctx.ellipse(cx + 4, cy + 4, p.r + 8, (p.r + 8) * 0.45, 0, 0, G.TAU); ctx.fill();
    if (!p.alive) {
      ctx.fillStyle = '#6f7278';
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.arc(cx - 8 + i * 8, cy - 2 + (i % 2) * 4, 4, 0, G.TAU); ctx.fill();
      }
      ctx.restore(); return;
    }
    const g = 0.75 + p.variant * 0.35;
    ctx.fillStyle = `rgb(${Math.floor(118 * g)},${Math.floor(121 * g)},${Math.floor(128 * g)})`;
    ctx.beginPath();
    ctx.moveTo(cx - p.r, cy + 2);
    ctx.lineTo(cx - p.r * 0.7, cy - p.r * 0.75);
    ctx.lineTo(cx - p.r * 0.1, cy - p.r);
    ctx.lineTo(cx + p.r * 0.75, cy - p.r * 0.6);
    ctx.lineTo(cx + p.r, cy + 2);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(220,225,235,0.18)';
    ctx.beginPath();
    ctx.moveTo(cx - p.r * 0.6, cy - p.r * 0.5);
    ctx.lineTo(cx - p.r * 0.1, cy - p.r * 0.9);
    ctx.lineTo(cx + p.r * 0.1, cy - p.r * 0.4);
    ctx.closePath(); ctx.fill();
  } else {
    // bush
    ctx.fillStyle = 'rgba(20,30,18,0.22)';
    ctx.beginPath(); ctx.ellipse(cx + 3, cy + 4, 16, 6, 0, 0, G.TAU); ctx.fill();
    if (!p.alive) {
      ctx.strokeStyle = '#6b5b3a'; ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath(); ctx.moveTo(cx - 6 + i * 6, cy); ctx.lineTo(cx - 9 + i * 6, cy - 8); ctx.stroke();
      }
      ctx.restore(); return;
    }
    const v = p.variant;
    ctx.fillStyle = '#436f34';
    ctx.beginPath(); ctx.arc(cx - 6, cy - 6, 9, 0, G.TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(cx + 7, cy - 5, 8, 0, G.TAU); ctx.fill();
    ctx.fillStyle = '#4f8038';
    ctx.beginPath(); ctx.arc(cx + 1, cy - 12, 9, 0, G.TAU); ctx.fill();
    if (v > 0.4) {
      ctx.fillStyle = '#c9403f';
      ctx.beginPath(); ctx.arc(cx - 7, cy - 12, 2.2, 0, G.TAU); ctx.fill();
      ctx.beginPath(); ctx.arc(cx + 6, cy - 10, 2, 0, G.TAU); ctx.fill();
    }
  }
  // damage hint
  if (p.alive && p.hp < p.maxHp) {
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(cx - 14, cy - (p.type === 'tree' ? 78 : 34), 28, 3);
    ctx.fillStyle = '#c8b078';
    ctx.fillRect(cx - 14, cy - (p.type === 'tree' ? 78 : 34), 28 * (p.hp / p.maxHp), 3);
  }
  ctx.restore();
}

/* ---------------- buildings ---------------- */
function drawBuilding(ctx, b) {
  const t = G.time;
  ctx.save();
  if (b.type === 'campfire') {
    ctx.fillStyle = 'rgba(20,20,20,0.28)';
    ctx.beginPath(); ctx.ellipse(b.x + 3, b.y + 6, 34, 14, 0, 0, G.TAU); ctx.fill();
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * G.TAU;
      ctx.fillStyle = i % 2 ? '#8b8d92' : '#767880';
      ctx.beginPath(); ctx.ellipse(b.x + Math.cos(a) * 24, b.y + Math.sin(a) * 13, 6, 4.5, a, 0, G.TAU); ctx.fill();
    }
    ctx.strokeStyle = '#5a4128'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(b.x - 11, b.y + 4); ctx.lineTo(b.x + 11, b.y - 4); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(b.x - 10, b.y - 4); ctx.lineTo(b.x + 12, b.y + 4); ctx.stroke();
    const fl = 0.85 + Math.sin(t * 11 + b.born) * 0.15;
    const h = 34 * fl + 8;
    const grad = ctx.createLinearGradient(b.x, b.y, b.x, b.y - h);
    grad.addColorStop(0, 'rgba(255,214,120,0.95)');
    grad.addColorStop(0.45, 'rgba(250,150,50,0.9)');
    grad.addColorStop(1, 'rgba(210,60,20,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(b.x - 12, b.y);
    ctx.quadraticCurveTo(b.x - 4, b.y - h * 0.6, b.x + Math.sin(t * 7) * 3, b.y - h);
    ctx.quadraticCurveTo(b.x + 5, b.y - h * 0.55, b.x + 12, b.y);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,180,0.9)';
    ctx.beginPath();
    ctx.moveTo(b.x - 5, b.y);
    ctx.quadraticCurveTo(b.x, b.y - h * 0.5, b.x + Math.sin(t * 9) * 2, b.y - h * 0.65);
    ctx.quadraticCurveTo(b.x + 3, b.y - h * 0.3, b.x + 5, b.y);
    ctx.closePath(); ctx.fill();
  } else if (b.type === 'hut') {
    ctx.fillStyle = 'rgba(20,20,20,0.3)';
    ctx.beginPath(); ctx.ellipse(b.x + 5, b.y + 10, 42, 16, 0, 0, G.TAU); ctx.fill();
    ctx.fillStyle = '#8a6c42';
    ctx.beginPath(); ctx.ellipse(b.x, b.y, 34, 26, 0, 0, G.TAU); ctx.fill();
    ctx.fillStyle = '#a8845a';
    ctx.beginPath(); ctx.ellipse(b.x - 4, b.y - 8, 30, 22, 0, 0, G.TAU); ctx.fill();
    ctx.fillStyle = '#6b4f2e';
    ctx.beginPath();
    ctx.moveTo(b.x - 12, b.y + 20); ctx.lineTo(b.x - 12, b.y + 6);
    ctx.quadraticCurveTo(b.x, b.y - 4, b.x + 12, b.y + 6);
    ctx.lineTo(b.x + 12, b.y + 20); ctx.closePath(); ctx.fill();
    // thatch lines
    ctx.strokeStyle = 'rgba(90,66,38,0.5)'; ctx.lineWidth = 1.5;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(b.x - 4, b.y - 8, 26 - i * 6, 18 - i * 4, 0, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
  } else if (b.type === 'totem') {
    ctx.fillStyle = 'rgba(20,20,20,0.3)';
    ctx.beginPath(); ctx.ellipse(b.x + 3, b.y + 4, 16, 7, 0, 0, G.TAU); ctx.fill();
    ctx.fillStyle = '#6d5230';
    ctx.fillRect(b.x - 6, b.y - 74, 12, 78);
    ctx.fillStyle = '#8a6a3c';
    ctx.fillRect(b.x - 6, b.y - 74, 4, 78);
    const faces = ['#d8cbb0', '#c8b48a', '#b89a6a'];
    for (let i = 0; i < 3; i++) {
      const fy = b.y - 20 - i * 20;
      ctx.fillStyle = faces[i];
      ctx.beginPath(); ctx.arc(b.x, fy, 10, 0, G.TAU); ctx.fill();
      ctx.fillStyle = '#3a2a18';
      ctx.fillRect(b.x - 5, fy - 3, 3, 3);
      ctx.fillRect(b.x + 2, fy - 3, 3, 3);
      ctx.fillRect(b.x - 3, fy + 3, 6, 2);
    }
    ctx.strokeStyle = '#b0483c'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(b.x - 10, b.y - 76); ctx.lineTo(b.x + 14, b.y - 88); ctx.stroke();
    ctx.fillStyle = '#d8cbb0';
    ctx.beginPath(); ctx.arc(b.x + 15, b.y - 89, 4, 0, G.TAU); ctx.fill();
  } else if (b.type === 'wall') {
    ctx.fillStyle = 'rgba(20,20,20,0.25)';
    ctx.beginPath(); ctx.ellipse(b.x + 3, b.y + 8, 32, 10, 0, 0, G.TAU); ctx.fill();
    for (let i = -2; i <= 2; i++) {
      ctx.fillStyle = i % 2 ? '#6d4f2e' : '#7d5c37';
      ctx.fillRect(b.x + i * 11 - 5, b.y - 44 + Math.abs(i) * 4, 9, 50);
      ctx.fillStyle = '#9a7448';
      ctx.fillRect(b.x + i * 11 - 5, b.y - 44 + Math.abs(i) * 4, 3, 50);
      ctx.fillStyle = '#b89a6a';
      ctx.beginPath();
      ctx.moveTo(b.x + i * 11 - 5, b.y - 44 + Math.abs(i) * 4);
      ctx.lineTo(b.x + i * 11, b.y - 54 + Math.abs(i) * 4);
      ctx.lineTo(b.x + i * 11 + 4, b.y - 44 + Math.abs(i) * 4);
      ctx.fill();
    }
  } else if (b.type === 'drying') {
    ctx.fillStyle = 'rgba(20,20,20,0.22)';
    ctx.beginPath(); ctx.ellipse(b.x, b.y + 4, 24, 8, 0, 0, G.TAU); ctx.fill();
    ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = 4; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(b.x - 20, b.y + 2); ctx.lineTo(b.x - 14, b.y - 40); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(b.x + 20, b.y + 2); ctx.lineTo(b.x + 14, b.y - 40); ctx.stroke();
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(b.x - 15, b.y - 38); ctx.lineTo(b.x + 15, b.y - 38); ctx.stroke();
    ctx.fillStyle = '#a33f33';
    for (let i = 0; i < 3; i++) {
      const sx = b.x - 10 + i * 10;
      const sw = Math.sin(t * 1.4 + i) * 1.5;
      ctx.beginPath();
      ctx.moveTo(sx, b.y - 38);
      ctx.lineTo(sx + 6 + sw, b.y - 24);
      ctx.lineTo(sx + 1 + sw, b.y - 22);
      ctx.closePath(); ctx.fill();
    }
  }
  if (b.hitFlash > 0) {
    b.hitFlash -= G.dt;
    ctx.globalAlpha = Math.min(0.6, b.hitFlash * 3);
    ctx.fillStyle = '#fff'; ctx.fillRect(b.x - b.r, b.y - b.r, b.r * 2, b.r * 2);
    ctx.globalAlpha = 1;
  }
  if (b.hp < b.maxHp) {
    ctx.fillStyle = 'rgba(0,0,0,0.4)';
    ctx.fillRect(b.x - 22, b.y - (b.type === 'totem' ? 92 : 60), 44, 4);
    ctx.fillStyle = '#8fc46a';
    ctx.fillRect(b.x - 22, b.y - (b.type === 'totem' ? 92 : 60), 44 * Math.max(0, b.hp / b.maxHp), 4);
  }
  ctx.restore();
}

function drawCorpse(ctx, c) {
  const s = G.SPECIES[c.kind];
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.rotate(c.angle);
  ctx.globalAlpha = c.timer < 8 ? Math.max(0.25, c.timer / 8) : 1;
  ctx.fillStyle = 'rgba(70,20,18,0.35)';
  ctx.beginPath(); ctx.ellipse(0, 3, c.r * 1.5, c.r * 0.7, 0, 0, G.TAU); ctx.fill();
  ctx.fillStyle = '#6b5240';
  ctx.beginPath(); ctx.ellipse(0, 0, c.r * 1.3, c.r * 0.7, 0, 0, G.TAU); ctx.fill();
  ctx.fillStyle = '#54402f';
  ctx.beginPath(); ctx.arc(c.r * 0.9, 0, c.r * 0.5, 0, G.TAU); ctx.fill();
  ctx.restore();
  if (!c.harvested && inView(c.x, c.y, 40)) {
    ctx.font = '13px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = 'rgba(240,225,190,0.9)';
    ctx.fillText('E', c.x, c.y - 18);
  }
}

function drawBait(ctx, b) {
  const t = G.time;
  ctx.save();
  ctx.translate(b.x, b.y);
  ctx.fillStyle = 'rgba(20,20,20,0.25)';
  ctx.beginPath(); ctx.ellipse(0, 4, 13, 5, 0, 0, G.TAU); ctx.fill();
  ctx.fillStyle = '#a8443a';
  ctx.beginPath(); ctx.ellipse(0, 0, 9, 6, Math.sin(t * 2) * 0.2, 0, G.TAU); ctx.fill();
  ctx.fillStyle = '#c4584a';
  ctx.beginPath(); ctx.ellipse(-2, -2, 4, 2.5, 0, 0, G.TAU); ctx.fill();
  const pulse = 0.5 + Math.sin(t * 3) * 0.5;
  ctx.strokeStyle = `rgba(200,230,160,${0.18 + pulse * 0.16})`;
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, 0, 20 + pulse * 6, 0, G.TAU); ctx.stroke();
  ctx.restore();
}

/* ---------------- lighting & weather ---------------- */
function drawDuskTint(ctx) {
  const t = G.state.dayT;
  let warm = 0;
  if (t > 0.5 && t < 0.72) warm = Math.sin(((t - 0.5) / 0.22) * Math.PI) * 0.5;
  else if (t > 0.88) warm = Math.sin(((t - 0.88) / 0.12) * Math.PI) * 0.35;
  if (warm > 0.01) {
    ctx.fillStyle = `rgba(255,140,60,${warm * 0.32})`;
    ctx.fillRect(0, 0, G.W, G.H);
  }
}

function drawLighting(ctx) {
  const d = G.state.darkness;
  const st = G.state;
  const lctx = G.lightCtx, lcv = G.lightCv;
  if (d > 0.02) {
    lctx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
    lctx.globalCompositeOperation = 'source-over';
    lctx.clearRect(0, 0, G.W, G.H);
    lctx.fillStyle = `rgba(8,12,30,${d * 0.93})`;
    lctx.fillRect(0, 0, G.W, G.H);
    lctx.globalCompositeOperation = 'destination-out';

    const addLight = (wx, wy, r, power) => {
      const s = G.worldToScreen(wx, wy);
      if (s.x < -r || s.x > G.W + r || s.y < -r || s.y > G.H + r) return;
      const g = lctx.createRadialGradient(s.x, s.y, r * 0.1, s.x, s.y, r);
      g.addColorStop(0, `rgba(0,0,0,${power})`);
      g.addColorStop(0.55, `rgba(0,0,0,${power * 0.7})`);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      lctx.fillStyle = g;
      lctx.beginPath(); lctx.arc(s.x, s.y, r, 0, G.TAU); lctx.fill();
    };

    for (const b of G.world.buildings) {
      if (b.type === 'campfire') {
        const flick = 1 + Math.sin(G.time * 9 + b.born) * 0.06;
        addLight(b.x, b.y - 6, 300 * flick, 0.95);
      } else if (b.type === 'hut') addLight(b.x, b.y - 4, 90, 0.5);
      else if (b.type === 'totem') addLight(b.x, b.y - 40, 70, 0.45);
    }
    if (G.player.inv.torch > 0) addLight(G.player.x, G.player.y, 185 + Math.sin(G.time * 12) * 8, 0.92);
    lctx.globalCompositeOperation = 'source-over';
    ctx.drawImage(lcv, 0, 0, G.W, G.H);

    // warm glow around fires
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (const b of G.world.buildings) {
      if (b.type !== 'campfire') continue;
      const s = G.worldToScreen(b.x, b.y - 6);
      const r = 150 * (1 + Math.sin(G.time * 8 + b.born) * 0.05);
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, r);
      g.addColorStop(0, `rgba(255,170,80,${0.16 * d})`);
      g.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, G.TAU); ctx.fill();
    }
    if (G.player.inv.torch > 0) {
      const s = G.worldToScreen(G.player.x, G.player.y);
      const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, 120);
      g.addColorStop(0, `rgba(255,190,110,${0.18 * d})`);
      g.addColorStop(1, 'rgba(255,150,60,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(s.x, s.y, 120, 0, G.TAU); ctx.fill();
    }
    ctx.restore();
  }
  // lightning flash
  if (st.flash > 0) {
    ctx.fillStyle = `rgba(200,220,255,${Math.max(0, st.flash) * 0.55})`;
    ctx.fillRect(0, 0, G.W, G.H);
  }
}

function drawWeather(ctx) {
  const st = G.state;
  if (st.weather === 'rain' || st.weather === 'storm') {
    ctx.strokeStyle = st.weather === 'storm' ? 'rgba(180,200,220,0.45)' : 'rgba(170,195,215,0.32)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (const r of st.rain) {
      ctx.moveTo(r.x, r.y);
      ctx.lineTo(r.x - 3, r.y + r.l);
    }
    ctx.stroke();
    ctx.fillStyle = 'rgba(30,50,70,0.12)';
    ctx.fillRect(0, 0, G.W, G.H);
  } else if (st.weather === 'fog') {
    ctx.fillStyle = 'rgba(178,190,196,0.16)';
    ctx.fillRect(0, 0, G.W, G.H);
    for (let i = 0; i < 6; i++) {
      const x = ((G.time * (9 + i * 3) + i * 300) % (G.W + 600)) - 300;
      const y = G.H * (0.18 + i * 0.14) + Math.sin(G.time * 0.3 + i) * 20;
      const g = ctx.createRadialGradient(x, y, 0, x, y, 240);
      g.addColorStop(0, 'rgba(220,228,230,0.10)');
      g.addColorStop(1, 'rgba(220,228,230,0)');
      ctx.fillStyle = g;
      ctx.beginPath(); ctx.arc(x, y, 240, 0, G.TAU); ctx.fill();
    }
  }
}

function drawVignette(ctx) {
  const g = ctx.createRadialGradient(G.W / 2, G.H / 2, Math.min(G.W, G.H) * 0.42, G.W / 2, G.H / 2, Math.max(G.W, G.H) * 0.78);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, G.W, G.H);
}

/* ---------------- minimap ---------------- */
function drawMinimap(ctx) {
  const w = G.world;
  if (!w.minimap) return;
  const mw = 188, mh = Math.round(mw * (G.MAP_H / G.MAP_W));
  const x = G.W - mw - 18, y = G.H - mh - 18;
  ctx.save();
  ctx.globalAlpha = 0.9;
  ctx.fillStyle = 'rgba(18,22,18,0.75)';
  ctx.fillRect(x - 5, y - 5, mw + 10, mh + 10);
  ctx.drawImage(w.minimap, x, y, mw, mh);
  ctx.strokeStyle = 'rgba(210,190,150,0.35)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(x - 5, y - 5, mw + 10, mh + 10);

  const sx = mw / (G.MAP_W * G.TILE), sy = mh / (G.MAP_H * G.TILE);
  const toMap = (wx, wy) => ({ x: x + wx * sx, y: y + wy * sy });

  for (const b of w.buildings) {
    const m = toMap(b.x, b.y);
    ctx.fillStyle = b.type === 'campfire' ? '#ffb35c' : b.type === 'totem' ? '#e8d59a' : '#c9a06a';
    ctx.fillRect(m.x - 1.5, m.y - 1.5, 3, 3);
  }
  for (const c of w.camps) {
    const m = toMap(c.x, c.y);
    ctx.fillStyle = c.color;
    ctx.beginPath(); ctx.arc(m.x, m.y, 4, 0, G.TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.5)'; ctx.lineWidth = 1; ctx.stroke();
  }
  for (const c of G.creatures) {
    if (!c.tamed || c.dead) continue;
    const m = toMap(c.x, c.y);
    ctx.fillStyle = c.downed ? '#ff7a5c' : '#8fd4ff';
    ctx.fillRect(m.x - 1.5, m.y - 1.5, 3, 3);
  }
  const pm = toMap(G.player.x, G.player.y);
  ctx.fillStyle = '#fff3c9';
  ctx.beginPath(); ctx.arc(pm.x, pm.y, 3.4, 0, G.TAU); ctx.fill();
  ctx.strokeStyle = 'rgba(255,243,201,0.5)'; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(pm.x, pm.y);
  ctx.lineTo(pm.x + Math.cos(G.player.angle) * 9, pm.y + Math.sin(G.player.angle) * 9);
  ctx.stroke();

  // view rect
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.strokeRect(x + (G.cam.x - G.W / 2) * sx, y + (G.cam.y - G.H / 2) * sy, G.W * sx, G.H * sy);
  ctx.restore();
}
