// Arrows and dilo spit.
import { dist2, rand } from '../core/utils.js';
import { isBlocked } from '../world/world.js';
import { damageCreature, hurtPlayer } from '../systems/combat.js';
import { burst } from '../systems/effects.js';

export function spawnProjectile(game, opts) {
  game.projectiles.push({
    x: opts.x, y: opts.y,
    vx: opts.vx, vy: opts.vy,
    life: opts.life ?? 1.4,
    damage: opts.damage ?? 0,
    torporFrac: opts.torporFrac ?? 0,
    owner: opts.owner ?? 'player',
    kind: opts.kind ?? 'arrow',
    radius: opts.radius ?? 5,
  });
}

export function updateProjectiles(game, dt) {
  const p = game.player;
  for (let i = game.projectiles.length - 1; i >= 0; i--) {
    const pr = game.projectiles[i];
    pr.life -= dt;
    if (pr.life <= 0) { game.projectiles.splice(i, 1); continue; }

    // Substep so fast arrows cannot tunnel through a creature.
    const steps = Math.max(1, Math.ceil((Math.hypot(pr.vx, pr.vy) * dt) / 18));
    let hit = false;
    for (let s = 0; s < steps && !hit; s++) {
      pr.x += (pr.vx * dt) / steps;
      pr.y += (pr.vy * dt) / steps;

      if (isBlocked(game.world, pr.x, pr.y, 2)) {
        if (pr.kind === 'spit') burst(game, pr.x, pr.y, '#a9d96a', 6, 90, 0.4);
        else burst(game, pr.x, pr.y, '#c9b78a', 4, 70, 0.3);
        hit = true;
        break;
      }

      if (pr.owner === 'player') {
        for (const c of game.creatures) {
          if (c.dead || c.tamed || c.tameState === 'knocked') continue;
          const r = c.radius * c.scale + pr.radius;
          if (dist2(pr.x, pr.y, c.x, c.y) < r * r) {
            damageCreature(game, c, pr.damage, { byPlayer: true, torporFrac: pr.torporFrac });
            burst(game, pr.x, pr.y, pr.kind === 'arrow' ? '#d9c48f' : '#b9e07a', 5, 80, 0.3);
            hit = true;
            break;
          }
        }
      } else {
        if (!p.isDead) {
          const r = 15 + pr.radius;
          if (dist2(pr.x, pr.y, p.x, p.y) < r * r) {
            hurtPlayer(game, pr.damage, 'a Dilophosaurus');
            if (pr.torporFrac) p.torpor = Math.min(100, p.torpor + pr.torporFrac * 100);
            burst(game, pr.x, pr.y, '#a9d96a', 7, 90, 0.4);
            hit = true;
            break;
          }
        }
        // Spit also clips tamed dinos in the way.
        for (const c of game.creatures) {
          if (c.dead || !c.tamed) continue;
          const r = c.radius * c.scale + pr.radius;
          if (dist2(pr.x, pr.y, c.x, c.y) < r * r) {
            damageCreature(game, c, pr.damage, { attacker: null });
            hit = true;
            break;
          }
        }
      }
    }
    if (hit) game.projectiles.splice(i, 1);
  }
}
