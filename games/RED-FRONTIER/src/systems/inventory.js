import { ITEM_DEFS } from './items.js';

export class Inventory {
  constructor(player) {
    this.player = player;
    this.items = new Map();
    this.capacity = 12;
    this.add('tonic', 2, true);
    this.add('snakeoil', 1, true);
    this.add('ammo_revolver', 1, true);
  }

  count(id) { return this.items.get(id) || 0; }

  get usedSlots() { return this.items.size; }

  /** Returns how many units were actually stowed. */
  add(id, amount = 1, silent = false) {
    const def = ITEM_DEFS[id];
    if (!def || amount <= 0) return 0;
    const have = this.count(id);
    if (have === 0 && this.items.size >= this.capacity) {
      if (!silent) this.player.game?.hud.message('Satchel is full', 'inv-full', 'danger');
      return 0;
    }
    const room = Math.max(0, def.stack - have);
    const take = Math.min(room, amount);
    if (take > 0) this.items.set(id, have + take);
    return take;
  }

  remove(id, amount = 1) {
    const have = this.count(id);
    if (have < amount) return false;
    if (have === amount) this.items.delete(id);
    else this.items.set(id, have - amount);
    return true;
  }

  list() {
    return [...this.items.entries()]
      .map(([id, count]) => ({ id, count, def: ITEM_DEFS[id] }))
      .filter((e) => e.def);
  }

  use(id) {
    const def = ITEM_DEFS[id];
    const p = this.player;
    if (!def || !def.use || this.count(id) <= 0) return false;
    const msg = def.use(p);
    if (msg === false) return false;
    this.remove(id, 1);
    if (typeof msg === 'string') p.game?.hud.message(msg, `use-${id}`, 'good');
    return true;
  }

  sell(id) {
    const def = ITEM_DEFS[id];
    const p = this.player;
    if (!def || !def.price || this.count(id) <= 0) return false;
    this.remove(id, 1);
    p.addMoney(def.price);
    p.game?.hud.message(`Sold ${def.name} · +$${def.price.toFixed(2)}`, `sell-${id}`, 'good');
    return true;
  }
}

/**
 * Roll loot for a downed enemy. Gangs drop a little more than lone outlaws.
 */
export function rollLoot(inv, enemy, gang) {
  const rich = !!gang;
  const roll = Math.random();
  const pick = roll < 0.16 ? (rich ? 'nugget' : 'pelt')
    : roll < 0.34 ? 'ammo_revolver'
    : roll < 0.48 ? (rich ? 'ammo_rifle' : 'ammo_revolver')
    : roll < 0.6 ? 'tonic'
    : roll < 0.68 ? 'snakeoil'
    : roll < 0.78 ? 'pocketwatch'
    : null;
  if (!pick) return null;
  const n = inv.add(pick, 1);
  return n > 0 ? { id: pick, amount: n } : null;
}
