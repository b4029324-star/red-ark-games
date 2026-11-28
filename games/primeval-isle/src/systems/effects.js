// Particles and floating combat text.
import { rand, pick } from '../core/utils.js';

export function burst(game, x, y, color, count = 8, spread = 140, life = 0.6) {
  for (let i = 0; i < count; i++) {
    const a = rand(0, Math.PI * 2);
    const s = rand(spread * 0.25, spread);
    game.particles.push({
      x, y,
      vx: Math.cos(a) * s, vy: Math.sin(a) * s,
      life, maxLife: life,
      color, size: rand(1.6, 4),
    });
  }
  if (game.particles.length > 600) game.particles.splice(0, game.particles.length - 600);
}

export function addFloat(game, x, y, text, color = '#e6f2ea', life = 1.1) {
  game.floats.push({ x: x + rand(-6, 6), y, text, color, life, maxLife: life });
  if (game.floats.length > 60) game.floats.shift();
}

export function updateEffects(game, dt) {
  for (let i = game.particles.length - 1; i >= 0; i--) {
    const p = game.particles[i];
    p.life -= dt;
    if (p.life <= 0) { game.particles.splice(i, 1); continue; }
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vx *= 0.93;
    p.vy = p.vy * 0.93 + 24 * dt;
  }
  for (let i = game.floats.length - 1; i >= 0; i--) {
    const f = game.floats[i];
    f.life -= dt;
    f.y -= 34 * dt;
    if (f.life <= 0) game.floats.splice(i, 1);
  }
}

export function bloodBurst(game, x, y, n = 7) {
  burst(game, x, y, pick(['#a83b3b', '#8c2f2f', '#c25454']), n, 160, 0.5);
}
