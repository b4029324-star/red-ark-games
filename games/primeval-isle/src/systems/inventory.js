// Flat id -> count inventories used by the player and tamed dinos.

export function createInv(init = {}) {
  return { ...init };
}

export function addItem(inv, id, qty = 1) {
  if (!id || qty <= 0) return 0;
  inv[id] = (inv[id] || 0) + qty;
  return inv[id];
}

export function count(inv, id) {
  return inv[id] || 0;
}

export function has(inv, id, qty = 1) {
  return (inv[id] || 0) >= qty;
}

export function removeItem(inv, id, qty = 1) {
  if (!inv[id] || inv[id] <= 0) return false;
  if (inv[id] < qty) return false;
  inv[id] -= qty;
  if (inv[id] <= 0) delete inv[id];
  return true;
}

export function canAfford(inv, cost) {
  return Object.entries(cost).every(([id, qty]) => (inv[id] || 0) >= qty);
}

export function pay(inv, cost) {
  if (!canAfford(inv, cost)) return false;
  for (const [id, qty] of Object.entries(cost)) removeItem(inv, id, qty);
  return true;
}

export function listItems(inv) {
  return Object.entries(inv)
    .filter(([, n]) => n > 0)
    .map(([id, n]) => ({ id, n }));
}

export function totalItems(inv) {
  return Object.values(inv).reduce((a, b) => a + b, 0);
}

export function mergeInto(dst, src) {
  let moved = 0;
  for (const [id, n] of Object.entries(src)) {
    if (n > 0) { addItem(dst, id, n); moved += n; }
  }
  for (const id of Object.keys(src)) delete src[id];
  return moved;
}
