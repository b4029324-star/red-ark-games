// Circle-vs-tile movement with simple axis sliding.
import { isBlocked } from '../world/world.js';

export function moveCircle(world, ent, dx, dy, radius) {
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return;
  if (!isBlocked(world, ent.x + dx, ent.y + dy, radius)) {
    ent.x += dx; ent.y += dy;
    return;
  }
  if (!isBlocked(world, ent.x + dx, ent.y, radius)) ent.x += dx;
  if (!isBlocked(world, ent.x, ent.y + dy, radius)) ent.y += dy;
}

export function pushOutOfWater(world, ent, radius) {
  // Nudge an entity back onto land if it somehow ends up in deep water.
  for (let a = 0; a < 8; a++) {
    const ang = (a / 8) * Math.PI * 2;
    const nx = ent.x + Math.cos(ang) * 40;
    const ny = ent.y + Math.sin(ang) * 40;
    if (!isBlocked(world, nx, ny, radius)) { ent.x = nx; ent.y = ny; return true; }
  }
  return false;
}
