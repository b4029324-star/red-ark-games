'use strict';
/* Character and creature rendering. */

function shade(hex, amt) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r = Math.max(0, Math.min(255, Math.round(r + amt * 255)));
  g = Math.max(0, Math.min(255, Math.round(g + amt * 255)));
  b = Math.max(0, Math.min(255, Math.round(b + amt * 255)));
  return `rgb(${r},${g},${b})`;
}

function drawCreature(ctx, c) {
  const s = G.SPECIES[c.kind];
  if (!s) return;
  const t = G.time;
  const r = c.r;
  const step = Math.sin(c.anim * 6) * (Math.abs(c.vx) + Math.abs(c.vy) > 12 ? 3 : 0.6);

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(c.x + 2, c.y + 5, r * 1.35, r * 0.6, 0, 0, G.TAU);
  ctx.fill();

  // companion ground ring
  if (c.tamed) {
    ctx.strokeStyle = c.downed ? 'rgba(255,110,90,0.7)' : 'rgba(120,210,220,0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(c.x, c.y + 4, r * 1.9, r * 0.85, 0, 0, G.TAU);
    ctx.stroke();
    if (c.downed) {
      const pulse = 0.4 + Math.sin(t * 5) * 0.3;
      ctx.strokeStyle = `rgba(255,140,110,${pulse})`;
      ctx.beginPath(); ctx.arc(c.x, c.y, r * 2.4, 0, G.TAU); ctx.stroke();
    }
  }

  ctx.save();
  ctx.translate(c.x, c.y);
  ctx.rotate(c.downed ? c.angle + 0.5 : c.angle);
  if (c.downed) ctx.globalAlpha = 0.85;

  const bodyCol = c.hurtFlash > 0 ? '#ffd0c0' : s.color;
  const dark = shade(s.color, -0.22);

  // legs
  ctx.strokeStyle = dark;
  ctx.lineWidth = Math.max(2, r * 0.22);
  ctx.lineCap = 'round';
  const legX = [-r * 0.55, -r * 0.15, r * 0.35, r * 0.75];
  for (let i = 0; i < 4; i++) {
    const off = (i % 2 === 0 ? step : -step);
    const ly = (i < 2 ? -1 : 1) * r * 0.62;
    ctx.beginPath();
    ctx.moveTo(legX[i], ly * 0.6);
    ctx.lineTo(legX[i] + off * 0.5, ly * 1.25);
    ctx.stroke();
  }

  // tail
  ctx.strokeStyle = dark;
  ctx.lineWidth = Math.max(2, r * 0.2);
  ctx.beginPath();
  ctx.moveTo(-r * 1.2, 0);
  const tailWag = Math.sin(t * 4 + c.anim) * r * 0.35;
  ctx.quadraticCurveTo(-r * 1.7, tailWag, -r * 2, tailWag * 1.5);
  ctx.stroke();

  // body
  ctx.fillStyle = bodyCol;
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 1.35, r * 0.82, 0, 0, G.TAU);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.12)';
  ctx.beginPath();
  ctx.ellipse(-r * 0.15, -r * 0.2, r * 0.9, r * 0.42, 0, 0, G.TAU);
  ctx.fill();

  // head
  ctx.fillStyle = shade(s.color, 0.06);
  ctx.beginPath();
  ctx.arc(r * 1.0, 0, r * 0.58, 0, G.TAU);
  ctx.fill();

  // ears / horns per species
  if (c.kind === 'rabbit') {
    ctx.fillStyle = shade(s.color, 0.1);
    ctx.beginPath(); ctx.ellipse(r * 0.95, -r * 0.5, r * 0.16, r * 0.6, 0.3, 0, G.TAU); ctx.fill();
    ctx.beginPath(); ctx.ellipse(r * 0.95, r * 0.5, r * 0.16, r * 0.6, -0.3, 0, G.TAU); ctx.fill();
  } else if (c.kind === 'wolf') {
    ctx.fillStyle = dark;
    ctx.beginPath();
    ctx.moveTo(r * 1.05, -r * 0.5); ctx.lineTo(r * 1.35, -r * 0.85); ctx.lineTo(r * 1.3, -r * 0.25);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(r * 1.05, r * 0.5); ctx.lineTo(r * 1.35, r * 0.85); ctx.lineTo(r * 1.3, r * 0.25);
    ctx.fill();
  } else if (c.kind === 'lion' || c.kind === 'sabre') {
    ctx.fillStyle = shade(s.color, -0.3);
    ctx.beginPath(); ctx.arc(r * 0.95, 0, r * 0.78, 0, G.TAU); ctx.fill();
    ctx.fillStyle = shade(s.color, 0.06);
    ctx.beginPath(); ctx.arc(r * 1.05, 0, r * 0.55, 0, G.TAU); ctx.fill();
    if (c.kind === 'sabre') {
      ctx.strokeStyle = '#f2ecd8'; ctx.lineWidth = Math.max(1.5, r * 0.1);
      ctx.beginPath(); ctx.moveTo(r * 1.35, -r * 0.3); ctx.lineTo(r * 1.6, -r * 0.05); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(r * 1.35, r * 0.3); ctx.lineTo(r * 1.6, r * 0.05); ctx.stroke();
    }
  } else if (c.kind === 'deer') {
    ctx.strokeStyle = '#7a5a34'; ctx.lineWidth = Math.max(1.5, r * 0.1);
    ctx.beginPath();
    ctx.moveTo(r * 1.15, -r * 0.3); ctx.lineTo(r * 1.6, -r * 0.85); ctx.moveTo(r * 1.35, -r * 0.55); ctx.lineTo(r * 1.2, -r * 0.95);
    ctx.moveTo(r * 1.15, r * 0.3); ctx.lineTo(r * 1.6, r * 0.85); ctx.moveTo(r * 1.35, r * 0.55); ctx.lineTo(r * 1.2, r * 0.95);
    ctx.stroke();
    ctx.fillStyle = '#e8dcc0';
    ctx.beginPath(); ctx.arc(r * 0.2, -r * 0.35, 1.8, 0, G.TAU); ctx.fill();
    ctx.beginPath(); ctx.arc(-r * 0.3, r * 0.2, 1.8, 0, G.TAU); ctx.fill();
  } else if (c.kind === 'boar') {
    ctx.fillStyle = shade(s.color, 0.12);
    ctx.beginPath(); ctx.ellipse(r * 1.35, 0, r * 0.3, r * 0.26, 0, 0, G.TAU); ctx.fill();
    ctx.strokeStyle = '#efe6cc'; ctx.lineWidth = Math.max(1.4, r * 0.09);
    ctx.beginPath(); ctx.moveTo(r * 1.4, -r * 0.2); ctx.lineTo(r * 1.55, -r * 0.5); ctx.stroke();
  }

  // eyes
  const agg = !c.tamed && (c.state === 'chase' || c.state === 'hunt');
  ctx.fillStyle = agg ? '#ff6b4a' : '#241a12';
  ctx.beginPath(); ctx.arc(r * 1.22, -r * 0.18, Math.max(1.4, r * 0.09), 0, G.TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(r * 1.22, r * 0.18, Math.max(1.4, r * 0.09), 0, G.TAU); ctx.fill();

  // humanoid (raider)
  if (s.human) {
    ctx.fillStyle = '#3b2a1c';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 0.9, r * 0.6, 0, 0, G.TAU); ctx.fill();
    ctx.fillStyle = s.color;
    ctx.beginPath(); ctx.ellipse(r * 0.1, 0, r * 0.75, r * 0.5, 0, 0, G.TAU); ctx.fill();
    ctx.fillStyle = '#c9a079';
    ctx.beginPath(); ctx.arc(r * 0.62, 0, r * 0.42, 0, G.TAU); ctx.fill();
    ctx.fillStyle = '#2a1c12';
    ctx.beginPath(); ctx.arc(r * 0.55, 0, r * 0.34, Math.PI * 0.9, Math.PI * 1.1); ctx.fill();
    ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(r * 0.3, -r * 0.4); ctx.lineTo(r * 1.5, -r * 0.55); ctx.stroke();
    ctx.fillStyle = '#d8cbb0';
    ctx.beginPath(); ctx.arc(r * 1.55, -r * 0.58, 3, 0, G.TAU); ctx.fill();
  }

  if (c.hurtFlash > 0) {
    ctx.globalAlpha = Math.min(0.7, c.hurtFlash * 4);
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(0, 0, r * 1.4, r * 0.9, 0, 0, G.TAU); ctx.fill();
    ctx.globalAlpha = 1;
  }
  ctx.restore();

  // ---- labels & bars (unrotated) ----
  const top = c.y - r * 2.1 - 12;
  if (c.tamed && !c.downed) {
    ctx.textAlign = 'center';
    ctx.font = '600 12px Georgia, serif';
    ctx.fillStyle = 'rgba(150,225,235,0.95)';
    ctx.fillText(c.name, c.x, top - 6);
    if (c.hp < c.maxHp) {
      const w = 40;
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(c.x - w / 2, top, w, 4);
      ctx.fillStyle = '#7ed9c8';
      ctx.fillRect(c.x - w / 2, top, w * Math.max(0, c.hp / c.maxHp), 4);
    }
  } else if (!c.tamed && c.hp < c.maxHp && !c.downed) {
    const w = 34;
    ctx.fillStyle = 'rgba(0,0,0,0.45)';
    ctx.fillRect(c.x - w / 2, top, w, 4);
    ctx.fillStyle = s.human ? '#e08a6a' : '#d9b56a';
    ctx.fillRect(c.x - w / 2, top, w * Math.max(0, c.hp / c.maxHp), 4);
  }
  if (c.downed) {
    ctx.textAlign = 'center';
    ctx.font = '600 12px Georgia, serif';
    ctx.fillStyle = '#ffb0a0';
    ctx.fillText(`${c.name} is down — E to revive (1 meat)`, c.x, top - 8);
  }
  // taming progress
  if (!c.tamed && c.tameProgress > 0.01 && c.tameProgress < 1) {
    const rr = r * 1.9;
    ctx.strokeStyle = 'rgba(0,0,0,0.4)';
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(c.x, c.y - r * 0.2, rr, 0, G.TAU); ctx.stroke();
    ctx.strokeStyle = '#8fd4a8';
    ctx.beginPath(); ctx.arc(c.x, c.y - r * 0.2, rr, -Math.PI / 2, -Math.PI / 2 + G.TAU * c.tameProgress); ctx.stroke();
    ctx.textAlign = 'center';
    ctx.font = '600 11px Georgia, serif';
    ctx.fillStyle = '#c8f0d0';
    ctx.fillText(Math.floor(c.tameProgress * 100) + '%', c.x, c.y - r * 0.2 + 4);
  } else if (!c.tamed && c.state === 'eat' && c.bait) {
    ctx.textAlign = 'center';
    ctx.font = 'italic 12px Georgia, serif';
    ctx.fillStyle = 'rgba(200,230,170,0.9)';
    ctx.fillText('eating bait…', c.x, top - 4);
  }
}

function drawPlayer(ctx, p) {
  const t = G.time;
  if (p.dead) return;
  const r = p.r;
  const moving = p.moving;
  const bob = moving ? Math.abs(Math.sin(p.walkPhase)) * 1.6 : Math.sin(t * 1.8) * 0.7;

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath(); ctx.ellipse(p.x + 2, p.y + 6, 15, 7, 0, 0, G.TAU); ctx.fill();

  ctx.save();
  ctx.translate(p.x, p.y - bob);
  if (p.invuln > 0 && Math.floor(t * 14) % 2 === 0) ctx.globalAlpha = 0.55;
  ctx.rotate(p.angle);

  // legs
  const step = moving ? Math.sin(p.walkPhase) * 4 : 0.5;
  ctx.strokeStyle = '#4a3524';
  ctx.lineWidth = 4;
  ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-2, -5); ctx.lineTo(-2 - step, -8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-2, 5); ctx.lineTo(-2 + step, 8); ctx.stroke();

  // body (fur cloak)
  ctx.fillStyle = p.hurtFlash > 0 ? '#e8b0a0' : '#7a5a38';
  ctx.beginPath(); ctx.ellipse(0, 0, r * 1.0, r * 0.85, 0, 0, G.TAU); ctx.fill();
  ctx.fillStyle = '#8f6a44';
  ctx.beginPath(); ctx.ellipse(1, -2, r * 0.75, r * 0.55, 0, 0, G.TAU); ctx.fill();
  // fur shoulders
  ctx.fillStyle = '#5c4329';
  ctx.beginPath(); ctx.arc(-1, -6, 4.2, 0, G.TAU); ctx.fill();
  ctx.beginPath(); ctx.arc(-1, 6, 4.2, 0, G.TAU); ctx.fill();

  // arms + weapon
  const swingT = p.swing > 0 ? 1 - p.swing / 0.22 : 0;
  const w = G.WEAPONS[p.equip];
  const armAng = (p.swing > 0 ? (0.9 - swingT * 1.8) : 0.15) * (p.equip === 'spear' ? 0.7 : 1);
  ctx.save();
  ctx.rotate(armAng);
  ctx.strokeStyle = '#c9a079'; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(2, -3); ctx.lineTo(11, -2); ctx.stroke();
  if (p.equip === 'spear') {
    ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(6, -2); ctx.lineTo(38, -2); ctx.stroke();
    ctx.fillStyle = '#cfc6b0';
    ctx.beginPath(); ctx.moveTo(38, -5); ctx.lineTo(48, -2); ctx.lineTo(38, 1); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6b5230'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(30, -5); ctx.lineTo(32, 1); ctx.stroke();
  } else if (p.equip === 'bow') {
    ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(20, 0, 12, -1.1, 1.1); ctx.stroke();
    ctx.strokeStyle = 'rgba(235,225,200,0.8)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(25, -11); ctx.lineTo(25, 11); ctx.stroke();
  } else {
    ctx.strokeStyle = '#8a6a3a'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(6, -2); ctx.lineTo(26, -2); ctx.stroke();
    ctx.fillStyle = '#d8cbb0';
    ctx.beginPath(); ctx.arc(28, -2, 5, 0, G.TAU); ctx.fill();
  }
  ctx.restore();

  // head
  ctx.fillStyle = '#c9a079';
  ctx.beginPath(); ctx.arc(3, 0, 7.2, 0, G.TAU); ctx.fill();
  ctx.fillStyle = '#3a2a1a';
  ctx.beginPath(); ctx.arc(1.5, 0, 6.4, Math.PI * 0.55, Math.PI * 1.45); ctx.fill();
  // headband
  ctx.strokeStyle = '#b0483c'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(3, 0, 7, -0.9, 0.9); ctx.stroke();
  // eye dot
  ctx.fillStyle = '#241a12';
  ctx.beginPath(); ctx.arc(8.5, -2.2, 1.3, 0, G.TAU); ctx.fill();

  // torch in off hand
  if (p.inv.torch > 0) {
    ctx.strokeStyle = '#6b5230'; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(2, 8); ctx.lineTo(14, 13); ctx.stroke();
    const fl = 3 + Math.sin(t * 14) * 1.2;
    ctx.fillStyle = 'rgba(255,190,90,0.95)';
    ctx.beginPath(); ctx.arc(15, 14, fl, 0, G.TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,240,190,0.95)';
    ctx.beginPath(); ctx.arc(15, 14, fl * 0.5, 0, G.TAU); ctx.fill();
  }

  if (p.hurtFlash > 0) {
    ctx.globalAlpha = Math.min(0.6, p.hurtFlash * 3);
    ctx.fillStyle = '#ff7060';
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, G.TAU); ctx.fill();
  }
  ctx.restore();

  // melee swing arc
  if (p.swing > 0 && w.melee) {
    const prog = 1 - p.swing / 0.22;
    const a = p.swingDir - w.arc / 2 + w.arc * prog;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(a);
    ctx.strokeStyle = `rgba(255,245,220,${0.55 * (1 - prog)})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, w.range * 0.85, -0.35, 0.35);
    ctx.stroke();
    ctx.strokeStyle = `rgba(255,245,220,${0.22 * (1 - prog)})`;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.arc(0, 0, w.range * 0.8, -0.28, 0.28);
    ctx.stroke();
    ctx.restore();
  }
}
