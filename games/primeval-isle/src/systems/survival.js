// Survival stats, day/night cycle and player death by attrition.
import { clamp } from '../core/utils.js';
import { structuresNear } from '../world/world.js';

export const DAY_LENGTH = 600; // seconds for a full cycle

export function daylight(timeOfDay) {
  const t = timeOfDay;
  if (t < 0.20) return 0.02;
  if (t < 0.30) return 0.02 + ((t - 0.20) / 0.10) * 0.98;
  if (t < 0.72) return 1;
  if (t < 0.84) return 1 - ((t - 0.72) / 0.12) * 0.98;
  return 0.02;
}

export function updateDayCycle(game, dt) {
  game.totalTime += dt;
  game.timeOfDay = (game.timeOfDay + dt / DAY_LENGTH) % 1;
  game.day = Math.floor(game.totalTime / DAY_LENGTH) + 1;
}

export function updateSurvival(game, dt) {
  updateDayCycle(game, dt);
  const p = game.player;
  if (p.isDead) return;

  const night = daylight(game.timeOfDay) < 0.35;
  const nearFire = structuresNear(game.world, p.x, p.y, 150).some((s) => s.type === 'campfire');

  // --- stamina
  if (p.riding) {
    // the mount spends its own stamina; the rider recovers
    p.stam = clamp(p.stam + 10 * dt, 0, p.stamMax);
  } else if (p.sprinting) {
    p.stam = clamp(p.stam - 20 * dt, 0, p.stamMax);
  } else {
    const regen = p.hunger > 15 ? 15 : 7;
    p.stam = clamp(p.stam + regen * dt, 0, p.stamMax);
  }

  // --- hunger / thirst
  const activity = p.sprinting ? 1.5 : 1;
  p.hunger = clamp(p.hunger - (0.20 * activity + (night ? 0.05 : 0)) * dt * (nearFire ? 0.85 : 1), 0, 100);
  p.thirst = clamp(p.thirst - (0.26 * activity) * dt, 0, 100);

  // --- health
  if (p.hunger <= 0) p.hp -= 1.1 * dt;
  if (p.thirst <= 0) p.hp -= 1.6 * dt;
  if (p.hunger > 40 && p.thirst > 40 && p.hp < p.hpMax) {
    p.hp = clamp(p.hp + (nearFire ? 1.4 : 0.5) * dt, 0, p.hpMax);
  }

  // --- torpor (dilo spit) and blackouts
  if (p.stunT > 0) {
    p.stunT = Math.max(0, p.stunT - dt);
    p.torpor = Math.max(0, p.torpor - 12 * dt);
  } else if (p.torpor > 0) {
    p.torpor = Math.max(0, p.torpor - 6 * dt);
    if (p.torpor >= 99) {
      p.torpor = 60;
      p.stunT = 5;
      game.ui.toast('You black out from torpor!', 'bad');
    }
  }

  if (p.hp <= 0) {
    p.hp = 0;
    if (!p.isDead) {
      p.isDead = true;
      game.deathReason = p.thirst <= 0 ? 'Dehydration' : p.hunger <= 0 ? 'Starvation' : 'Your wounds';
      if (p.riding) { p.riding.ridden = false; p.riding = null; }
      game.ui.showDeath(game.deathReason);
    }
  }

  if (p.hp < p.hpMax * 0.3 && Math.random() < dt * 0.6) {
    game.ui.setLowHealth(true);
  } else if (p.hp > p.hpMax * 0.45) {
    game.ui.setLowHealth(false);
  }
}

export function respawn(game) {
  const p = game.player;
  p.hp = p.hpMax;
  p.stam = p.stamMax;
  p.hunger = Math.max(p.hunger, 40);
  p.thirst = Math.max(p.thirst, 40);
  p.torpor = 0;
  p.stunT = 0;
  p.isDead = false;
  p.x = game.spawnPoint.x;
  p.y = game.spawnPoint.y;
  p.lastDrink = -99;
  game.ui.hideDeath();
  game.ui.refreshAll();
}
