import { terrainHeight } from '../world/terrain.js';

export function groundAt(x, z) { return terrainHeight(x, z); }

// Push a circle out of the world's axis-aligned boxes and cylinder props.
export function resolveCircle(pos, radius, world) {
  if (world.boxes) {
    for (const b of world.boxes) {
      if (pos.y > b.maxY) continue;
      const cx = Math.max(b.minX, Math.min(pos.x, b.maxX));
      const cz = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
      const dx = pos.x - cx, dz = pos.z - cz;
      const d2 = dx * dx + dz * dz;
      if (d2 < radius * radius) {
        if (d2 > 1e-6) {
          const d = Math.sqrt(d2);
          pos.x = cx + (dx / d) * radius;
          pos.z = cz + (dz / d) * radius;
        } else {
          // centre inside the box: push out on the shallowest axis
          const left = pos.x - b.minX, right = b.maxX - pos.x;
          const back = pos.z - b.minZ, front = b.maxZ - pos.z;
          const m = Math.min(left, right, back, front);
          if (m === left) pos.x = b.minX - radius;
          else if (m === right) pos.x = b.maxX + radius;
          else if (m === back) pos.z = b.minZ - radius;
          else pos.z = b.maxZ + radius;
        }
      }
    }
  }
  if (world.colliders) {
    for (const c of world.colliders) {
      if (pos.y > (c.h || 2) + 0.4) continue;
      const dx = pos.x - c.x, dz = pos.z - c.z;
      const rr = c.r + radius;
      const d2 = dx * dx + dz * dz;
      if (d2 < rr * rr && d2 > 1e-6) {
        const d = Math.sqrt(d2);
        pos.x = c.x + (dx / d) * rr;
        pos.z = c.z + (dz / d) * rr;
      }
    }
  }
  return pos;
}

export function moveEntity(pos, dx, dz, radius, world) {
  pos.x += dx;
  pos.z += dz;
  resolveCircle(pos, radius, world);
  const lim = 424;
  pos.x = Math.max(-lim, Math.min(lim, pos.x));
  pos.z = Math.max(-lim, Math.min(lim, pos.z));
  return pos;
}

// nearest axis-aligned box hit along a segment (slab test). Returns t in [0,1] or null.
function segBox(ax, ay, az, bx, by, bz, b) {
  let tmin = 0, tmax = 1;
  const d = [bx - ax, by - ay, bz - az];
  const o = [ax, ay, az];
  const mn = [b.minX, b.minY ?? 0, b.minZ];
  const mx = [b.maxX, b.maxY ?? 10, b.maxZ];
  for (let i = 0; i < 3; i++) {
    if (Math.abs(d[i]) < 1e-8) {
      if (o[i] < mn[i] || o[i] > mx[i]) return null;
    } else {
      let t1 = (mn[i] - o[i]) / d[i];
      let t2 = (mx[i] - o[i]) / d[i];
      if (t1 > t2) { const tmp = t1; t1 = t2; t2 = tmp; }
      tmin = Math.max(tmin, t1);
      tmax = Math.min(tmax, t2);
      if (tmin > tmax) return null;
    }
  }
  return tmin;
}

export function worldRayHit(ax, ay, az, bx, by, bz, world) {
  let best = null;
  if (world.boxes) {
    for (const b of world.boxes) {
      if (!b.building) continue;
      const t = segBox(ax, ay, az, bx, by, bz, b);
      if (t !== null && (best === null || t < best)) best = t;
    }
  }
  return best;
}

export function losClear(ax, ay, az, bx, by, bz, world) {
  return worldRayHit(ax, ay, az, bx, by, bz, world) === null;
}

export function dist2(a, b) {
  const dx = a.x - b.x, dz = a.z - b.z;
  return dx * dx + dz * dz;
}
