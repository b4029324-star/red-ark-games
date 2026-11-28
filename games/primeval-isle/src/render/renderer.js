// Canvas renderer: terrain, world objects, creatures, lighting and minimap.
import {
  TILE, T, TERRAIN_COLORS, WORLD_SIZE, WORLD_TILES, tileAt, biomeOf,
} from '../world/world.js';
import { NODES } from '../data/items.js';
import { clamp, hash2, normAngle, TAU } from '../core/utils.js';
import { daylight } from '../systems/survival.js';
import { BUILD_DEFS } from '../systems/building.js';

let ctx, canvas, dpr = 1;
let lightCanvas, lightCtx;
let minimap, mctx, miniBase = null, miniBaseSeed = -1;
let view = { w: 1280, h: 720 };
let miniTick = 0;

export function createRenderer(cv, mini) {
  canvas = cv;
  ctx = canvas.getContext('2d');
  minimap = mini;
  mctx = minimap.getContext('2d');
  window.addEventListener('resize', resize);
  resize();
  return { render };
}

export function resize() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  view.w = window.innerWidth;
  view.h = window.innerHeight;
  canvas.width = Math.floor(view.w * dpr);
  canvas.height = Math.floor(view.h * dpr);
  if (!lightCanvas) { lightCanvas = document.createElement('canvas'); lightCtx = lightCanvas.getContext('2d'); }
  lightCanvas.width = canvas.width;
  lightCanvas.height = canvas.height;
}

export function viewSize() { return view; }

function setTransform() {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function render(game) {
  setTransform();
  worldRef = game.world;
  const p = game.player;
  const camTarget = p.riding ? p.riding : p;
  const cam = game.camera;
  cam.x += (camTarget.x - cam.x) * 0.16;
  cam.y += (camTarget.y - cam.y) * 0.16;

  ctx.fillStyle = '#0d2b3a';
  ctx.fillRect(0, 0, view.w, view.h);

  ctx.save();
  ctx.translate(Math.round(view.w / 2 - cam.x), Math.round(view.h / 2 - cam.y));

  const halfW = view.w / 2 + TILE * 2;
  const halfH = view.h / 2 + TILE * 2;
  const minX = cam.x - halfW, maxX = cam.x + halfW;
  const minY = cam.y - halfH, maxY = cam.y + halfH;

  drawTerrain(minX, minY, maxX, maxY, game.time);
  drawStructures(game, 'under');
  drawNodes(game, minX, minY, maxX, maxY);
  drawStructures(game, 'over');
  drawEntities(game);
  drawProjectiles(game);
  drawEffects(game);
  drawBuildGhost(game);
  ctx.restore();

  drawLighting(game, cam);
  if (miniTick++ % 3 === 0) drawMinimap(game);
  drawEdgeMarkers(game, cam);
}

// ---------------------------------------------------------------- terrain
function drawTerrain(minX, minY, maxX, maxY, time) {
  const tx0 = Math.floor(minX / TILE), tx1 = Math.ceil(maxX / TILE);
  const ty0 = Math.floor(minY / TILE), ty1 = Math.ceil(maxY / TILE);
  for (let ty = ty0; ty <= ty1; ty++) {
    for (let tx = tx0; tx <= tx1; tx++) {
      if (tx < 0 || ty < 0 || tx >= WORLD_TILES || ty >= WORLD_TILES) {
        ctx.fillStyle = '#0d2b3a';
        ctx.fillRect(tx * TILE, ty * TILE, TILE, TILE);
        continue;
      }
      const t = ctxTile(tx, ty);
      const pal = TERRAIN_COLORS[t] || TERRAIN_COLORS[T.GRASS];
      const h = hash2(tx, ty, 3);
      ctx.fillStyle = pal[h > 0.5 ? 1 : 0];
      ctx.fillRect(tx * TILE, ty * TILE, TILE, TILE);

      if (t === T.DEEP || t === T.SHALLOW) {
        const w = Math.sin(time * 0.8 + tx * 0.7 + ty * 0.45) * 0.5 + 0.5;
        ctx.fillStyle = `rgba(190,232,240,${0.03 + w * 0.05})`;
        ctx.fillRect(tx * TILE, ty * TILE, TILE, 6 + w * 4);
      } else if (h > 0.72) {
        ctx.fillStyle = 'rgba(0,0,0,0.045)';
        if (t === T.SAND) ctx.fillRect(tx * TILE + 10, ty * TILE + 14, 4, 3);
        else if (t === T.ROCK || t === T.SNOW) ctx.fillRect(tx * TILE + 8, ty * TILE + 9, 9, 5);
        else ctx.fillRect(tx * TILE + 6, ty * TILE + 20, 3, 7);
      }
    }
  }
}

// Terrain tiles live in game.world; cached reference avoids threading world everywhere.
let worldRef = null;
function ctxTile(tx, ty) {
  return worldRef.tiles[ty * WORLD_TILES + tx];
}

// ---------------------------------------------------------------- world objects
function drawNodes(game, minX, minY, maxX, maxY) {
  for (const n of game.world.nodes) {
    if (!n.active) continue;
    if (n.x < minX || n.x > maxX || n.y < minY || n.y > maxY) continue;
    drawNode(n, game.time);
  }
}

function drawNode(n, time) {
  const r = n.radius;
  ctx.save();
  ctx.translate(n.x, n.y);
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(4, r * 0.55, r * 0.95, r * 0.34, 0, 0, TAU);
  ctx.fill();

  if (n.kind === 'tree') {
    ctx.fillStyle = '#4a3524';
    ctx.fillRect(-r * 0.16, -r * 0.15, r * 0.32, r * 0.8);
    const sway = Math.sin(time * 0.6 + n.seed * 10) * 2;
    const layers = [['#2f5c31', 1], ['#3d7239', 0.74], ['#4d8a44', 0.48]];
    for (const [col, k] of layers) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(sway * k, -r * 0.35, r * k, r * k * 0.9, 0, 0, TAU);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(190,230,150,0.18)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.3 + sway * 0.4, -r * 0.55, r * 0.32, r * 0.26, -0.4, 0, TAU);
    ctx.fill();
  } else if (n.kind === 'rock') {
    const g = ctx.createLinearGradient(-r, -r, r, r);
    g.addColorStop(0, '#8d8a7f');
    g.addColorStop(1, '#5f5d55');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-r * 0.9, r * 0.3);
    ctx.lineTo(-r * 0.45, -r * 0.7);
    ctx.lineTo(r * 0.35, -r * 0.85);
    ctx.lineTo(r * 0.95, r * 0.05);
    ctx.lineTo(r * 0.5, r * 0.62);
    ctx.lineTo(-r * 0.55, r * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.16)';
    ctx.beginPath();
    ctx.moveTo(-r * 0.4, -r * 0.62);
    ctx.lineTo(r * 0.3, -r * 0.76);
    ctx.lineTo(r * 0.1, -r * 0.2);
    ctx.closePath();
    ctx.fill();
  } else if (n.kind === 'bush') {
    ctx.fillStyle = '#3d6b39';
    ctx.beginPath();
    ctx.ellipse(0, -r * 0.2, r, r * 0.85, 0, 0, TAU);
    ctx.fill();
    const berries = [['#d4567f', -0.4, -0.1], ['#7f6fd4', 0.3, -0.4], ['#d4a03f', 0.05, 0.15], ['#d4567f', 0.55, -0.05]];
    for (const [c, dx, dy] of berries) {
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.arc(dx * r, dy * r - r * 0.15, 2.6, 0, TAU);
      ctx.fill();
    }
  } else {
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i - 2) * 0.32 + Math.sin(time + n.seed * 6) * 0.05;
      ctx.strokeStyle = i % 2 ? '#7fb35a' : '#95c46c';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, r * 0.5);
      ctx.quadraticCurveTo(Math.cos(a) * r * 0.6, -r * 0.2, Math.cos(a) * r * 0.9, -r * 0.9);
      ctx.stroke();
    }
  }

  if (n.hitFlash > 0) {
    ctx.globalAlpha = n.hitFlash * 5;
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(0, -r * 0.2, r, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (n.hp < n.maxHp) {
    const w = r * 1.4;
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    ctx.fillRect(-w / 2, -r * 1.15, w, 3);
    ctx.fillStyle = '#a8d66a';
    ctx.fillRect(-w / 2, -r * 1.15, w * (n.hp / n.maxHp), 3);
  }
  ctx.restore();
}

function drawStructures(game, layer) {
  for (const s of game.world.structures) {
    ctx.save();
    ctx.translate(s.x, s.y);
    if (s.type === 'foundation_thatch') {
      if (layer !== 'under') { ctx.restore(); continue; }
      ctx.fillStyle = '#8a6b3f';
      ctx.fillRect(-TILE / 2 + 2, -TILE / 2 + 2, TILE - 4, TILE - 4);
      ctx.strokeStyle = 'rgba(60,42,22,0.65)';
      ctx.lineWidth = 2;
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(-TILE / 2 + 4, i * 14);
        ctx.lineTo(TILE / 2 - 4, i * 14);
        ctx.stroke();
      }
      ctx.fillStyle = 'rgba(255,230,180,0.08)';
      ctx.fillRect(-TILE / 2 + 2, -TILE / 2 + 2, TILE - 4, 6);
    } else if (s.type === 'wall_wood') {
      if (layer !== 'over') { ctx.restore(); continue; }
      ctx.fillStyle = 'rgba(0,0,0,0.28)';
      ctx.fillRect(-TILE / 2 + 4, -TILE / 2 + 8, TILE - 4, TILE - 6);
      const g = ctx.createLinearGradient(0, -TILE / 2, 0, TILE / 2);
      g.addColorStop(0, '#9a7445');
      g.addColorStop(1, '#6d4f2c');
      ctx.fillStyle = g;
      ctx.fillRect(-TILE / 2 + 2, -TILE / 2 + 2, TILE - 4, TILE - 4);
      ctx.strokeStyle = 'rgba(48,32,16,0.55)';
      ctx.lineWidth = 1.5;
      for (let i = 1; i < 4; i++) {
        ctx.beginPath();
        ctx.moveTo(-TILE / 2 + 2 + i * (TILE - 4) / 4, -TILE / 2 + 2);
        ctx.lineTo(-TILE / 2 + 2 + i * (TILE - 4) / 4, TILE / 2 - 2);
        ctx.stroke();
      }
      ctx.strokeStyle = 'rgba(30,20,10,0.7)';
      ctx.lineWidth = 3;
      ctx.strokeRect(-TILE / 2 + 2, -TILE / 2 + 2, TILE - 4, TILE - 4);
    } else if (s.type === 'campfire') {
      if (layer !== 'over') { ctx.restore(); continue; }
      ctx.fillStyle = '#5c4a3a';
      for (let i = 0; i < 7; i++) {
        const a = (i / 7) * TAU;
        ctx.beginPath();
        ctx.ellipse(Math.cos(a) * 13, Math.sin(a) * 13, 4.5, 3.4, a, 0, TAU);
        ctx.fill();
      }
      ctx.strokeStyle = '#6b4a2a';
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(-8, 4); ctx.lineTo(8, -4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(8, 4); ctx.stroke();
      const f = 1 + Math.sin(game.time * 12 + s.x) * 0.14;
      const fg = ctx.createRadialGradient(0, -6, 1, 0, -6, 16 * f);
      fg.addColorStop(0, '#fff2b0');
      fg.addColorStop(0.45, '#ffb44a');
      fg.addColorStop(1, 'rgba(255,90,30,0)');
      ctx.fillStyle = fg;
      ctx.beginPath();
      ctx.ellipse(0, -8, 11 * f, 16 * f, 0, 0, TAU);
      ctx.fill();
    }
    ctx.restore();
  }
}

// ---------------------------------------------------------------- entities
function drawEntities(game) {
  const list = [];
  for (const c of game.creatures) list.push(c);
  list.sort((a, b) => a.y - b.y);
  for (const c of list) {
    if (c.dead) { drawCorpse(c); continue; }
    drawCreature(game, c);
  }
  const p = game.player;
  if (!p.isDead) drawPlayer(game, p);
}

function shadow(x, y, rx, ry) {
  ctx.fillStyle = 'rgba(0,0,0,0.26)';
  ctx.beginPath();
  ctx.ellipse(x + 3, y + 4, rx, ry, 0, 0, TAU);
  ctx.fill();
}

function drawCorpse(c) {
  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = c.def.body;
  ctx.beginPath();
  ctx.ellipse(0, 0, c.radius * c.scale, c.radius * c.scale * 0.55, c.dir, 0, TAU);
  ctx.fill();
  ctx.globalAlpha = 0.75;
  ctx.fillStyle = '#3a2a22';
  ctx.beginPath();
  ctx.arc(c.radius * 0.8, 0, 3, 0, TAU);
  ctx.fill();
  ctx.restore();
}

function drawCreature(game, c) {
  const def = c.def;
  const r = c.radius * c.scale;
  const x = c.x, y = c.y;
  shadow(x, y + r * 0.42, r * 0.95, r * 0.34);

  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(c.dir + Math.PI / 2);

  const walk = c.walkT;
  const moving = Math.abs(c.vx) + Math.abs(c.vy) > 12;
  const bob = moving ? Math.sin(walk * 2) * r * 0.05 : 0;
  const legSwing = moving ? Math.sin(walk * 2.4) * r * 0.32 : 0;
  const flash = c.flash > 0 || c.hitFlash > 0;

  // legs
  ctx.fillStyle = shade(def.body, -0.28);
  if (def.biped) {
    roundRect(-r * 0.36, -r * 0.1, r * 0.28, r * 0.85 + legSwing, r * 0.14);
    roundRect(r * 0.08, -r * 0.1, r * 0.28, r * 0.85 - legSwing, r * 0.14);
  } else {
    roundRect(-r * 0.62, -r * 0.35 + legSwing, r * 0.24, r * 0.55, r * 0.12);
    roundRect(r * 0.38, -r * 0.35 - legSwing, r * 0.24, r * 0.55, r * 0.12);
    roundRect(-r * 0.62, r * 0.28 - legSwing, r * 0.24, r * 0.55, r * 0.12);
    roundRect(r * 0.38, r * 0.28 + legSwing, r * 0.24, r * 0.55, r * 0.12);
  }

  // tail
  const tailLen = r * (0.9 + (def.tail || 0) * 0.7);
  ctx.strokeStyle = def.body;
  ctx.lineWidth = r * 0.28;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, r * 0.45);
  ctx.quadraticCurveTo(Math.sin(walk) * r * 0.25, tailLen * 0.8, Math.sin(walk) * r * 0.4, tailLen);
  ctx.stroke();

  // body
  const bodyGrad = ctx.createLinearGradient(-r, 0, r, 0);
  bodyGrad.addColorStop(0, shade(def.body, -0.18));
  bodyGrad.addColorStop(0.55, def.body);
  bodyGrad.addColorStop(1, def.body);
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0, bob, r * 0.62, r * 1.02, 0, 0, TAU);
  ctx.fill();

  // belly stripe
  ctx.fillStyle = def.belly;
  ctx.beginPath();
  ctx.ellipse(0, r * 0.18 + bob, r * 0.3, r * 0.62, 0, 0, TAU);
  ctx.fill();

  // plates (stego)
  if (def.plates) {
    ctx.fillStyle = def.accent;
    for (let i = -2; i <= 2; i++) {
      const py = i * r * 0.34 + bob;
      ctx.beginPath();
      ctx.moveTo(-r * 0.5, py);
      ctx.lineTo(-r * 0.08, py - r * 0.22);
      ctx.lineTo(r * 0.12, py);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(r * 0.5, py + r * 0.08);
      ctx.lineTo(r * 0.1, py - r * 0.14);
      ctx.lineTo(-r * 0.12, py + r * 0.08);
      ctx.closePath();
      ctx.fill();
    }
  }

  // head
  const headY = -r * 0.92 - (bob * 0.5);
  const headR = r * (def.biped ? 0.42 : 0.38);
  ctx.fillStyle = shade(def.body, 0.08);
  ctx.beginPath();
  ctx.ellipse(0, headY, headR * 0.9, headR, 0, 0, TAU);
  ctx.fill();

  // snout / horns / crest
  if (def.horns) {
    ctx.fillStyle = def.accent || '#e6d3a3';
    for (let i = 0; i < def.horns; i++) {
      const off = (i - (def.horns - 1) / 2) * headR * 0.5;
      ctx.beginPath();
      ctx.moveTo(off - 2.5, headY - headR * 0.5);
      ctx.lineTo(off + 2.5, headY - headR * 0.5);
      ctx.lineTo(off, headY - headR * 1.55);
      ctx.closePath();
      ctx.fill();
    }
  } else {
    ctx.fillStyle = shade(def.body, 0.24);
    ctx.beginPath();
    ctx.ellipse(0, headY - headR * 0.65, headR * 0.42, headR * 0.4, 0, 0, TAU);
    ctx.fill();
  }

  // eye
  ctx.fillStyle = c.tameState === 'knocked' ? '#7a6a8a' : def.temperament === 'aggressive' ? '#ffdd55' : '#1c1a16';
  ctx.beginPath();
  ctx.arc(-headR * 0.36, headY - headR * 0.12, Math.max(1.4, r * 0.07), 0, TAU);
  ctx.arc(headR * 0.36, headY - headR * 0.12, Math.max(1.4, r * 0.07), 0, TAU);
  ctx.fill();

  // saddle
  if (c.saddle) {
    ctx.fillStyle = '#6a4b2a';
    roundRect(-r * 0.42, -r * 0.28, r * 0.84, r * 0.5, 4);
    ctx.fillStyle = '#8a6238';
    roundRect(-r * 0.3, -r * 0.22, r * 0.6, r * 0.16, 3);
  }

  if (flash) {
    ctx.globalAlpha = Math.min(0.75, (c.flash || c.hitFlash) * 4);
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.ellipse(0, 0, r * 0.7, r * 1.05, 0, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  ctx.restore();

  // knocked-out indicator
  if (c.tameState === 'knocked') {
    ctx.save();
    ctx.fillStyle = 'rgba(170,140,220,0.9)';
    ctx.font = 'bold 15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.globalAlpha = 0.65 + Math.sin(game.time * 3) * 0.3;
    ctx.fillText('z z', x, y - r - 22);
    ctx.restore();
  }

  drawCreatureBars(game, c, r);
}

function drawCreatureBars(game, c, r) {
  const p = game.player;
  const isKnocked = c.tameState === 'knocked';
  const showHp = c.hp < c.hpMax || c.tamed;
  const showTame = !c.tamed && c.tameProgress > 0;
  if (!showHp && !showTame && !isKnocked && !c.tamed) return;
  const top = c.y - r - 12;
  const w = Math.max(34, r * 2.1);
  const left = c.x - w / 2;

  if (showHp) {
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(left, top, w, 4);
    ctx.fillStyle = c.tamed ? '#6fdc9b' : '#e46b6b';
    ctx.fillRect(left, top, w * clamp(c.hp / c.hpMax, 0, 1), 4);
  }
  if (isKnocked || (showTame && c.def.taming === 'knockout')) {
    const y2 = top - 6;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(left, y2, w, 4);
    ctx.fillStyle = '#b48cff';
    ctx.fillRect(left, y2, w * clamp(c.torpor / c.torporMax, 0, 1), 4);
    if (showTame) {
      const y3 = y2 - 6;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(left, y3, w, 4);
      ctx.fillStyle = '#8de0a8';
      ctx.fillRect(left, y3, w * (c.tameProgress / 100), 4);
    }
  } else if (c.tameState === 'wild' && showTame) {
    const y3 = top - 6;
    ctx.fillStyle = 'rgba(0,0,0,0.55)';
    ctx.fillRect(left, y3, w, 4);
    ctx.fillStyle = '#8de0a8';
    ctx.fillRect(left, y3, w * (c.tameProgress / 100), 4);
  }

  if (c.tamed) {
    ctx.fillStyle = '#cdeedd';
    ctx.font = '10px system-ui, sans-serif';
    ctx.textAlign = 'center';
    const tag = c.name + (c.juvenile ? ' (juv.)' : '') + (c.ridden ? ' · ridden' : c.mode === 'guard' ? ' · guard' : c.mode === 'gather' ? ' · gather' : '');
    ctx.fillText(tag, c.x, top - (showTame ? 18 : 7));
  } else if (isKnocked) {
    ctx.fillStyle = '#d9c8ff';
    ctx.font = '9px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`${Math.round(c.tameProgress)}% · E to feed`, c.x, top - 18);
  }
}

function drawPlayer(game, p) {
  const r = p.radius;
  ctx.save();
  ctx.translate(p.x, p.y);
  shadow(0, r * 0.72, r * 0.85, r * 0.32);

  ctx.save();
  ctx.rotate(p.dir + Math.PI / 2);
  const bob = p.moving ? Math.sin(p.walkT * 2) * 1.6 : 0;

  // legs
  ctx.fillStyle = '#2f4256';
  roundRect(-r * 0.6, r * 0.1, r * 0.45, r * 0.62, 3);
  roundRect(r * 0.15, r * 0.1, r * 0.45, r * 0.62, 3);

  // body
  const g = ctx.createLinearGradient(-r, 0, r, 0);
  g.addColorStop(0, '#3f7f74');
  g.addColorStop(0.6, '#63ac93');
  g.addColorStop(1, '#4f9a86');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(0, bob, r * 0.78, r * 0.92, 0, 0, TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.16)';
  ctx.beginPath();
  ctx.ellipse(0, bob + r * 0.22, r * 0.44, r * 0.4, 0, 0, TAU);
  ctx.fill();

  // arms (swing when attacking)
  const swing = p.swingT > 0 ? Math.sin((1 - p.swingT / 0.22) * Math.PI) : 0;
  ctx.strokeStyle = '#e0b48a';
  ctx.lineWidth = r * 0.26;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-r * 0.66, -r * 0.05);
  ctx.lineTo(-r * 0.66, -r * 0.5 - swing * r * 0.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(r * 0.66, -r * 0.05);
  ctx.lineTo(r * 0.66, -r * 0.5 + swing * r * 0.5);
  ctx.stroke();

  // tool in hand
  const itemId = p.hotbar[p.selected];
  if (itemId && itemId !== 'torch') {
    ctx.save();
    ctx.translate(r * 0.66, -r * 0.5 + swing * r * 0.4);
    ctx.rotate(-0.5 + swing * 1.4);
    ctx.strokeStyle = '#8a6238';
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.lineTo(0, -r * 0.9); ctx.stroke();
    ctx.fillStyle = '#b8c2c8';
    ctx.beginPath();
    ctx.moveTo(- 4, -r * 0.9); ctx.lineTo(4, -r * 0.9); ctx.lineTo(2, -r * 1.2); ctx.lineTo(-2, -r * 1.2);
    ctx.fill();
    ctx.restore();
  }

  // head
  ctx.fillStyle = '#e8c39a';
  ctx.beginPath();
  ctx.arc(0, -r * 0.62 + bob * 0.4, r * 0.52, 0, TAU);
  ctx.fill();
  ctx.fillStyle = '#4a3324';
  ctx.beginPath();
  ctx.arc(0, -r * 0.78 + bob * 0.4, r * 0.5, Math.PI * 1.02, Math.PI * 1.98);
  ctx.fill();

  ctx.restore();

  // attack arc
  if (p.swingT > 0) {
    ctx.strokeStyle = 'rgba(255,255,255,0.6)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, r * 2.4, p.dir - 0.7, p.dir + 0.7);
    ctx.stroke();
  }

  if (p.hitFlash > 0) {
    ctx.globalAlpha = p.hitFlash * 3;
    ctx.fillStyle = '#ff6b6b';
    ctx.beginPath();
    ctx.arc(0, 0, r * 1.2, 0, TAU);
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  if (p.stunT > 0) {
    ctx.fillStyle = '#c9a0ff';
    ctx.font = 'bold 13px system-ui';
    ctx.textAlign = 'center';
    ctx.fillText('✶ stunned ✶', 0, -r * 2.2);
  }
  ctx.restore();
}

function drawProjectiles(game) {
  for (const pr of game.projectiles) {
    ctx.save();
    ctx.translate(pr.x, pr.y);
    const a = Math.atan2(pr.vy, pr.vx);
    ctx.rotate(a);
    if (pr.kind === 'spit') {
      ctx.fillStyle = '#a9d96a';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(200,240,140,0.4)';
      ctx.beginPath();
      ctx.arc(0, 0, 8, 0, TAU);
      ctx.fill();
    } else {
      ctx.strokeStyle = pr.kind === 'tranq' ? '#b48cff' : '#d9c48f';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(6, 0);
      ctx.stroke();
      ctx.fillStyle = pr.kind === 'tranq' ? '#d3b6ff' : '#efe2bd';
      ctx.beginPath();
      ctx.moveTo(10, 0);
      ctx.lineTo(4, -3.5);
      ctx.lineTo(4, 3.5);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawEffects(game) {
  for (const pt of game.particles) {
    ctx.globalAlpha = clamp(pt.life / pt.maxLife, 0, 1);
    ctx.fillStyle = pt.color;
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, pt.r, 0, TAU);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.textAlign = 'center';
  for (const f of game.floats) {
    const k = clamp(f.life / f.maxLife, 0, 1);
    ctx.globalAlpha = k;
    ctx.font = `bold ${f.size || 12}px system-ui, sans-serif`;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillText(f.text, f.x + 1, f.y + 1);
    ctx.fillStyle = f.color;
    ctx.fillText(f.text, f.x, f.y);
  }
  ctx.globalAlpha = 1;
}

function drawBuildGhost(game) {
  const b = game.build;
  if (!b.active || !b.selected) return;
  const g = b.ghost;
  const def = BUILD_DEFS[b.selected];
  ctx.save();
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = g.valid ? '#7be0a0' : '#e46b6b';
  ctx.fillRect(g.x - TILE / 2, g.y - TILE / 2, TILE, TILE);
  ctx.globalAlpha = 0.9;
  ctx.strokeStyle = g.valid ? '#b9f5cf' : '#ffb0b0';
  ctx.lineWidth = 2;
  ctx.strokeRect(g.x - TILE / 2, g.y - TILE / 2, TILE, TILE);
  ctx.font = '22px system-ui';
  ctx.textAlign = 'center';
  ctx.fillText(def.icon, g.x, g.y + 8);
  ctx.restore();
}

// ---------------------------------------------------------------- lighting
function drawLighting(game, cam) {
  worldRef = game.world;
  const d = daylight(game.timeOfDay);
  const dark = clamp(1 - d, 0, 1) * 0.82;
  if (dark <= 0.02) return;

  lightCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
  lightCtx.clearRect(0, 0, view.w, view.h);
  lightCtx.fillStyle = `rgba(6, 12, 28, ${dark})`;
  lightCtx.fillRect(0, 0, view.w, view.h);
  lightCtx.globalCompositeOperation = 'destination-out';

  const ox = view.w / 2 - cam.x;
  const oy = view.h / 2 - cam.y;

  const punch = (x, y, radius, strength = 1) => {
    const sx = x + ox, sy = y + oy;
    if (sx < -radius || sy < -radius || sx > view.w + radius || sy > view.h + radius) return;
    const g = lightCtx.createRadialGradient(sx, sy, 0, sx, sy, radius);
    g.addColorStop(0, `rgba(0,0,0,${0.95 * strength})`);
    g.addColorStop(0.55, `rgba(0,0,0,${0.55 * strength})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    lightCtx.fillStyle = g;
    lightCtx.beginPath();
    lightCtx.arc(sx, sy, radius, 0, TAU);
    lightCtx.fill();
  };

  const flicker = 0.9 + Math.sin(game.time * 9) * 0.06;
  for (const s of game.world.structures) {
    if (s.type === 'campfire') punch(s.x, s.y - 6, 340 * flicker, 1);
  }
  const p = game.player;
  if (p.riding) punch(p.riding.x, p.riding.y, 190, 0.85);
  else punch(p.x, p.y, 150, 0.8);
  if (p.hotbar[p.selected] === 'torch') punch(p.x, p.y, 270 * flicker, 1);

  lightCtx.globalCompositeOperation = 'source-over';
  ctx.save();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(lightCanvas, 0, 0);
  ctx.restore();
}

// ---------------------------------------------------------------- minimap
function buildMiniBase(game) {
  if (miniBaseSeed === game.world.seed && miniBase) return;
  miniBaseSeed = game.world.seed;
  miniBase = document.createElement('canvas');
  miniBase.width = 200; miniBase.height = 200;
  const g = miniBase.getContext('2d');
  const s = 200 / WORLD_TILES;
  for (let ty = 0; ty < WORLD_TILES; ty++) {
    for (let tx = 0; tx < WORLD_TILES; tx++) {
      const t = game.world.tiles[ty * WORLD_TILES + tx];
      const pal = TERRAIN_COLORS[t] || TERRAIN_COLORS[T.GRASS];
      g.fillStyle = adJust(pal[0]);
      g.fillRect(tx * s, ty * s, s + 0.6, s + 0.6);
    }
  }
  function adJust(c) { return c; }
}

function drawMinimap(game) {
  buildMiniBase(game);
  const p = game.player;
  const W = minimap.width, H = minimap.height;
  mctx.clearRect(0, 0, W, H);
  mctx.drawImage(miniBase, 0, 0, W, H);

  const sx = W / WORLD_SIZE, sy = H / WORLD_SIZE;
  const scale = W / 2000;

  mctx.fillStyle = 'rgba(255,255,255,0.05)';
  mctx.fillRect(0, 0, W, H);

  // wild dinos within 1800 units
  for (const c of game.creatures) {
    if (c.dead || c.tamed) continue;
    if (Math.abs(c.x - p.x) > 1400 || Math.abs(c.y - p.y) > 1400) continue;
    mctx.fillStyle = c.def.temperament === 'aggressive' ? 'rgba(232,100,100,0.85)' : 'rgba(230,220,150,0.7)';
    mctx.beginPath();
    mctx.arc(c.x * sx, c.y * sy, c.def.scale > 1.2 ? 3 : 2, 0, TAU);
    mctx.fill();
  }
  for (const c of game.creatures) {
    if (c.dead || !c.tamed) continue;
    mctx.fillStyle = '#7ff0b0';
    mctx.fillRect(c.x * sx - 2, c.y * sy - 2, 4, 4);
    if (c.mode === 'guard') {
      mctx.strokeStyle = 'rgba(127,240,176,0.5)';
      mctx.beginPath();
      mctx.arc(c.home.x * sx, c.home.y * sy, 70 * sx, 0, TAU);
      mctx.stroke();
    }
  }
  for (const s of game.world.structures) {
    mctx.fillStyle = s.type === 'campfire' ? '#ffb347' : 'rgba(200,170,120,0.8)';
    mctx.fillRect(s.x * sx - 1.5, s.y * sy - 1.5, 3, 3);
  }

  // player arrow
  mctx.save();
  mctx.translate(p.x * sx, p.y * sy);
  mctx.rotate(p.dir + Math.PI / 2);
  mctx.fillStyle = '#ffffff';
  mctx.beginPath();
  mctx.moveTo(0, -5);
  mctx.lineTo(3.6, 4);
  mctx.lineTo(0, 2.2);
  mctx.lineTo(-3.6, 4);
  mctx.closePath();
  mctx.fill();
  mctx.restore();

  mctx.strokeStyle = 'rgba(230,255,240,0.25)';
  mctx.lineWidth = 1;
  mctx.strokeRect(0.5, 0.5, W - 1, H - 1);
}

function drawEdgeMarkers(game, cam) {
  const p = game.player;
  const halfW = view.w / 2 - 60, halfH = view.h / 2 - 60;
  for (const c of game.creatures) {
    if (c.dead || !c.tamed) continue;
    const dx = c.x - cam.x, dy = c.y - cam.y;
    if (Math.abs(dx) < halfW && Math.abs(dy) < halfH) continue;
    const a = Math.atan2(dy, dx);
    const x = view.w / 2 + Math.cos(a) * halfW;
    const y = view.h / 2 + Math.sin(a) * halfH;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(a + Math.PI / 2);
    ctx.fillStyle = 'rgba(127,240,176,0.8)';
    ctx.beginPath();
    ctx.moveTo(0, -7); ctx.lineTo(5, 5); ctx.lineTo(-5, 5);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

// ---------------------------------------------------------------- helpers
export function setWorld(world) { worldRef = world; miniBaseSeed = -1; }

function shade(hex, amt) {
  const c = hex.replace('#', '');
  const num = parseInt(c.length === 3 ? c.split('').map((x) => x + x).join('') : c, 16);
  let r = (num >> 16) & 255, g = (num >> 8) & 255, b = num & 255;
  if (amt > 0) {
    r = Math.round(r + (255 - r) * amt);
    g = Math.round(g + (255 - g) * amt);
    b = Math.round(b + (255 - b) * amt);
  } else {
    r = Math.round(r * (1 + amt));
    g = Math.round(g * (1 + amt));
    b = Math.round(b * (1 + amt));
  }
  return `rgb(${r},${g},${b})`;
}

function roundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
  ctx.fill();
}
