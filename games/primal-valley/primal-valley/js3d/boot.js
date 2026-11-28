'use strict';
/* Boot: wire the Three.js scene into the existing simulation, draw the overlay. */

(function () {
  const G3 = window.G3;
  const S = G3.S;

  G3.buildWorld = function () {
    if (G3.ready) return;
    if (!window.THREE) throw new Error('Three.js did not load (vendor/three.min.js)');
    G3.initMaterials();
    G3.initRenderer();
    G3.initWeather();
    G3.buildSky(G3.scene);
    G3.buildHeightGrid();
    G3.buildTerrain(G3.scene);
    G3.buildProps(G3.scene);
    G3.buildBuildings(G3.scene);
    G3.buildCamps(G3.scene);
    G3.initActors(G3.scene);
    G3.initPlayer(G3.scene);
    G3.buildMinimap();
    G3.ready = true;
  };

  /* ---------- minimap ---------- */
  G3.buildMinimap = function () {
    const c = document.createElement('canvas');
    c.width = G.MAP_W; c.height = G.MAP_H;
    const x = c.getContext('2d');
    const cols = { 0: '#4c6b32', 1: '#2c4526', 2: '#2c5a6e', 3: '#5f6265', 4: '#a89a72', 5: '#6d5a3c' };
    for (let ty = 0; ty < G.MAP_H; ty++) {
      for (let tx = 0; tx < G.MAP_W; tx++) {
        x.fillStyle = cols[G.tileAt(tx * G.TILE + 32, ty * G.TILE + 32)] || cols[0];
        x.fillRect(tx, ty, 1, 1);
      }
    }
    G3.miniBase = c;
  };

  /* ---------- overlay ---------- */
  G3.drawOverlay = function (dt) {
    const ctx = G.ctx;
    if (!ctx) return;
    const W = G.W, H = G.H;
    ctx.clearRect(0, 0, W, H);
    const p = G.player;
    const cam = G3.camera;

    // world particles as soft dots
    for (const pt of G.particles.list) {
      const s = G3.project3(pt.x, pt.y, 0.8);
      if (s.z > 1 || s.z < -1) continue;
      const a = G.clamp(pt.life / pt.maxLife, 0, 1);
      ctx.globalAlpha = a;
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(s.x, s.y, Math.max(1.2, pt.size * a), 0, G.TAU);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // damage / pickup numbers
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (const f of G.floaters) {
      const s = G3.project3(f.x, f.y, 1.4);
      if (s.z > 1) continue;
      const a = G.clamp(f.life * 1.6, 0, 1);
      ctx.globalAlpha = a;
      ctx.font = '600 15px "Segoe UI", Arial, sans-serif';
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(0,0,0,0.65)';
      ctx.strokeText(f.text, s.x, s.y);
      ctx.fillStyle = f.color;
      ctx.fillText(f.text, s.x, s.y);
    }
    ctx.globalAlpha = 1;

    // target marker: highlight the creature or prop under the cursor
    const tgt = G3.pickAt(G.mouse.sx, G.mouse.sy);
    const mx = G.mouse.sx, my = G.mouse.sy;
    ctx.strokeStyle = tgt ? 'rgba(255,120,90,0.95)' : 'rgba(240,230,207,0.55)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(mx, my, tgt ? 13 : 8, 0, G.TAU);
    ctx.stroke();
    if (tgt) {
      ctx.beginPath();
      ctx.arc(mx, my, 2, 0, G.TAU);
      ctx.fillStyle = 'rgba(255,120,90,0.95)';
      ctx.fill();
      if (tgt.hp !== undefined && tgt.maxHp > 1) {
        const k = G.clamp(tgt.hp / tgt.maxHp, 0, 1);
        ctx.fillStyle = 'rgba(0,0,0,0.55)';
        ctx.fillRect(mx - 26, my + 18, 52, 5);
        ctx.fillStyle = k > 0.5 ? '#9fce6a' : k > 0.22 ? '#e0b356' : '#c4553f';
        ctx.fillRect(mx - 25, my + 19, 50 * k, 3);
      }
    }

    // camp direction hints when raiders are close
    if (G.state.raidAlert > 0) {
      for (const c of G.creatures) {
        if (!c.raiding || c.dead) continue;
        const dx = c.x - p.x, dy = c.y - p.y;
        if (Math.hypot(dx, dy) > 1000) continue;
        const a = Math.atan2(dy, dx);
        const rx = W / 2 + Math.cos(a) * (Math.min(W, H) * 0.34);
        const ry = H / 2 + Math.sin(a) * (Math.min(W, H) * 0.34);
        ctx.save();
        ctx.translate(rx, ry);
        ctx.rotate(a);
        ctx.fillStyle = 'rgba(196,85,63,0.9)';
        ctx.beginPath();
        ctx.moveTo(12, 0); ctx.lineTo(-8, 7); ctx.lineTo(-8, -7);
        ctx.closePath(); ctx.fill();
        ctx.restore();
        break;
      }
    }

    // minimap
    const mw = 148, mh = Math.round(mw * (G.MAP_H / G.MAP_W));
    const ox = W - mw - 16, oy = H - mh - 16;
    ctx.save();
    ctx.globalAlpha = 0.92;
    ctx.fillStyle = 'rgba(10,16,12,0.72)';
    ctx.fillRect(ox - 5, oy - 5, mw + 10, mh + 10);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(G3.miniBase, ox, oy, mw, mh);
    const sx = mw / (G.MAP_W * G.TILE), sy = mh / (G.MAP_H * G.TILE);
    for (const camp of G.world.camps) {
      ctx.fillStyle = camp.color;
      ctx.beginPath();
      ctx.arc(ox + camp.x * sx, oy + camp.y * sy, 4, 0, G.TAU);
      ctx.fill();
    }
    for (const b of G.world.buildings) {
      ctx.fillStyle = 'rgba(240,220,170,0.9)';
      ctx.fillRect(ox + b.x * sx - 1.5, oy + b.y * sy - 1.5, 3, 3);
    }
    for (const c of G.creatures) {
      if (c.dead) continue;
      if (c.tamed) ctx.fillStyle = '#8fdc9a';
      else if (c.kind === 'warrior') ctx.fillStyle = '#e06a52';
      else if (c.predator) ctx.fillStyle = '#d9a557';
      else continue;
      ctx.fillRect(ox + c.x * sx - 1.5, oy + c.y * sy - 1.5, 3, 3);
    }
    ctx.fillStyle = '#f0e6cf';
    ctx.beginPath();
    ctx.arc(ox + p.x * sx, oy + p.y * sy, 3.5, 0, G.TAU);
    ctx.fill();
    ctx.restore();

    // hurt and cold tints
    if (p.hurtFlash > 0) {
      ctx.fillStyle = 'rgba(150,20,15,' + Math.min(0.4, p.hurtFlash * 0.7) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    if (p.cold > 0.55) {
      ctx.fillStyle = 'rgba(110,160,200,' + Math.min(0.16, (p.cold - 0.55) * 0.3) + ')';
      ctx.fillRect(0, 0, W, H);
    }
    if (G.state.darkness > 0.7 && p.torchLit) {
      const g = ctx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.12, W / 2, H / 2, Math.min(W, H) * 0.62);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(1, 'rgba(0,0,0,0.25)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
    }
  };

  /* what the cursor is over, in world space (creature, prop or nothing) */
  G3.pickAt = function (sx, sy) {
    const w = G3.screenToWorld3(sx, sy);
    let best = null, bestD = 60 * 60;
    const p = G.player;
    for (const c of G.creatures) {
      if (c.dead) continue;
      const d = G.dist2(w.x, w.y, c.x, c.y);
      const rr = (c.r + 24);
      if (d < rr * rr && d < bestD) { best = c; bestD = d; }
    }
    if (best) return best;
    for (const pr of G.world.props) {
      if (!pr.alive) continue;
      const d = G.dist2(w.x, w.y, pr.x, pr.y);
      const rr = pr.r + 18;
      if (d < rr * rr && d < bestD) { best = pr; bestD = d; }
    }
    return best;
  };

  /* ---------- frame ---------- */
  G3.renderFrame = function (dt) {
    if (!G3.ready) return;
    G3.syncProps();
    G3.syncBuildings();
    G3.syncActors(dt);
    G3.updateSky3(dt);
    G3.updateCamera3(dt);
    G3.updateWeather(dt);
    G3.renderer.render(G3.scene, G3.camera);
    G3.drawOverlay(dt);
  };

  /* ---------- overrides ---------- */
  const origGenerate = G.generateWorld;
  G.generateWorld = function (seed) {
    origGenerate(seed);
    G3.buildWorld();
  };
  G.screenToWorld = function (sx, sy) { return G3.screenToWorld3(sx, sy); };
  G.worldToScreen = function (wx, wy) { return G3.project3(wx, wy, 0.5); };
  G.render = function (dt) { G3.renderFrame(dt); };
  G.updateCamera = function (dt) { G3.updateCamera3(dt); };

  // reveal the 3D canvas once the world is built
  document.addEventListener('DOMContentLoaded', () => {
    const c3 = document.getElementById('cv3');
    if (c3) c3.classList.add('on');
  });
})();
