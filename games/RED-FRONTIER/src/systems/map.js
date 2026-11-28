import { WORLD } from '../world/terrain.js';

// Hand-drawn county map. Everything is projected straight from world space,
// so the towns, hunting grounds and the player always agree with the terrain.
export function drawMap(canvas, game) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const size = canvas.width;
  const pad = 26;
  const inner = size - pad * 2;
  const S = inner / WORLD.size;
  const px = (x) => pad + (x + WORLD.size / 2) * S;
  const pz = (z) => pad + (z + WORLD.size / 2) * S;

  ctx.clearRect(0, 0, size, size);
  ctx.fillStyle = '#d9c9a4';
  ctx.fillRect(0, 0, size, size);

  // paper grain
  ctx.save();
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = `rgba(90,64,38,${0.02 + Math.random() * 0.035})`;
    ctx.fillRect(Math.random() * size, Math.random() * size, 1 + Math.random() * 2, 1);
  }
  ctx.restore();

  // mountain ring
  const cx = px(0), cz = pz(0), rr = WORLD.radius * S;
  ctx.save();
  ctx.strokeStyle = 'rgba(90,64,38,.55)';
  ctx.lineWidth = 1.4;
  for (let i = 0; i < 46; i++) {
    const a = (i / 46) * Math.PI * 2;
    const mx = cx + Math.cos(a) * (rr + 6);
    const mz = cz + Math.sin(a) * (rr + 6);
    ctx.beginPath();
    ctx.moveTo(mx - 7, mz + 5);
    ctx.lineTo(mx, mz - 9 - (i % 3) * 3);
    ctx.lineTo(mx + 7, mz + 5);
    ctx.closePath();
    ctx.stroke();
  }
  ctx.restore();

  // creek
  ctx.beginPath();
  ctx.strokeStyle = 'rgba(58,86,104,.6)';
  ctx.lineWidth = 2;
  for (let z = -WORLD.radius; z <= WORLD.radius; z += 6) {
    const x = Math.sin(z * 0.014) * 34 + Math.sin(z * 0.052) * 7 + 12;
    if (z === -WORLD.radius) ctx.moveTo(px(x), pz(z));
    else ctx.lineTo(px(x), pz(z));
  }
  ctx.stroke();

  // roads between towns
  ctx.strokeStyle = 'rgba(74,52,32,.45)';
  ctx.setLineDash([7, 6]);
  ctx.lineWidth = 1.6;
  for (let i = 0; i < WORLD.towns.length; i++) {
    for (let j = i + 1; j < WORLD.towns.length; j++) {
      const a = WORLD.towns[i], b = WORLD.towns[j];
      ctx.beginPath();
      ctx.moveTo(px(a.x), pz(a.z));
      ctx.lineTo(px(b.x), pz(b.z));
      ctx.stroke();
    }
  }
  ctx.setLineDash([]);

  // hunting grounds
  for (const h of WORLD.hunting) {
    ctx.beginPath();
    ctx.fillStyle = 'rgba(88,112,64,.18)';
    ctx.strokeStyle = 'rgba(58,78,42,.55)';
    ctx.lineWidth = 1.2;
    ctx.ellipse(px(h.x), pz(h.z), h.radius * S, h.radius * S, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = 'rgba(48,62,34,.9)';
    ctx.font = '600 9px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(h.name, px(h.x), pz(h.z) + 3);
  }

  // towns
  for (const tw of WORLD.towns) {
    const x = px(tw.x), z = pz(tw.z);
    ctx.beginPath();
    ctx.fillStyle = 'rgba(196,150,74,.32)';
    ctx.strokeStyle = 'rgba(60,38,20,.8)';
    ctx.lineWidth = 1.6;
    ctx.arc(x, z, Math.max(9, tw.radius * S * 0.5), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#3a2414';
    ctx.font = '700 10px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText(tw.name, x, z - 13);
    const visited = game.townSystem?.visited?.has(tw.id);
    ctx.font = 'italic 8px Georgia, serif';
    ctx.fillStyle = 'rgba(58,36,20,.7)';
    ctx.fillText(visited ? 'known' : 'unvisited', x, z + 19);
  }

  // job boards
  for (const b of game.jobs?.boards || []) {
    const x = px(b.x), z = pz(b.z);
    ctx.fillStyle = '#d8b26a';
    ctx.strokeStyle = '#3a2414';
    ctx.lineWidth = 1;
    ctx.fillRect(x - 3.5, z - 3.5, 7, 7);
    ctx.strokeRect(x - 3.5, z - 3.5, 7, 7);
    ctx.fillStyle = '#2a1a0c';
    ctx.font = '700 6px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('J', x, z + 2.2);
  }

  // houses: for sale, then owned
  for (const h of game.properties?.list || []) {
    const x = px(h.x), z = pz(h.z);
    ctx.save();
    ctx.translate(x, z);
    ctx.rotate(Math.PI / 4);
    ctx.fillStyle = h.owned ? '#c8963c' : h.occupied ? '#8a3524' : 'rgba(60,38,20,.15)';
    ctx.strokeStyle = '#3a2414';
    ctx.lineWidth = 1.3;
    ctx.fillRect(-4, -4, 8, 8);
    ctx.strokeRect(-4, -4, 8, 8);
    if (h.occupied) {
      ctx.fillStyle = '#f0d8b0';
      ctx.fillRect(-1.4, -1.4, 2.8, 2.8);
    }
    ctx.restore();
  }

  // camp and story marker
  const camp = WORLD.camp;
  ctx.fillStyle = '#7a2f1e';
  ctx.beginPath();
  ctx.moveTo(px(camp.x), pz(camp.y) - 5);
  ctx.lineTo(px(camp.x) + 5, pz(camp.y) + 4);
  ctx.lineTo(px(camp.x) - 5, pz(camp.y) + 4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#3a2414';
  ctx.font = 'italic 8px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('CAMP', px(camp.x), pz(camp.y) + 15);

  const jobTarget = game.jobs?.active ? game.jobs.marker.position : null;
  if (jobTarget) {
    ctx.strokeStyle = '#7a5a1e';
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 3]);
    ctx.beginPath();
    ctx.arc(px(jobTarget.x), pz(jobTarget.z), 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
  }

  const marker = game.story?.marker;
  if (marker) {
    ctx.strokeStyle = '#a8341e';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(px(marker.x), pz(marker.z), 7, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(px(marker.x) - 11, pz(marker.z));
    ctx.lineTo(px(marker.x) + 11, pz(marker.z));
    ctx.moveTo(px(marker.x), pz(marker.z) - 11);
    ctx.lineTo(px(marker.x), pz(marker.z) + 11);
    ctx.stroke();
  }

  // horse and dog
  const p = game.player;
  const hx = p.horseCalled ? p.horse.root.position : p.horse.root.position;
  ctx.fillStyle = 'rgba(58,36,20,.75)';
  ctx.beginPath();
  ctx.arc(px(hx.x), pz(hx.z), 3, 0, Math.PI * 2);
  ctx.fill();
  if (game.dog) {
    ctx.fillStyle = 'rgba(120,70,32,.9)';
    ctx.beginPath();
    ctx.arc(px(game.dog.pos.x), pz(game.dog.pos.z), 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // player arrow
  const a = p.camYaw;
  ctx.save();
  ctx.translate(px(p.pos.x), pz(p.pos.z));
  ctx.rotate(-a);
  ctx.fillStyle = '#1e140c';
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(5.5, 6);
  ctx.lineTo(0, 3);
  ctx.lineTo(-5.5, 6);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = '#1e140c';
  ctx.font = '700 9px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('YOU', px(p.pos.x), pz(p.pos.z) + 18);

  // border
  ctx.strokeStyle = 'rgba(58,36,20,.65)';
  ctx.lineWidth = 2;
  ctx.strokeRect(pad * 0.5, pad * 0.5, size - pad, size - pad);
}
