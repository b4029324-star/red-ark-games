// Node harvesting and respawns.
import { NODES, ITEMS } from '../data/items.js';
import { addItem } from './inventory.js';
import { addXp } from './progression.js';
import { burst, addFloat } from './effects.js';
import { chance, rand } from '../core/utils.js';

const MULT_KEY = {
  wood: 'wood', thatch: 'thatch', stone: 'stone', flint: 'flint',
  fiber: 'fiber', berry_mejo: 'berry', berry_azul: 'berry', berry_narco: 'berry',
};

export function harvestNode(game, node, tool) {
  if (!node || !node.active) return false;
  const def = NODES[node.kind];
  const hasTool = !!(tool && tool.damage && tool.name !== 'Hands');
  const power = hasTool ? 26 + tool.damage * 1.2 : 16;
  node.hp -= power;
  node.hitFlash = 0.16;
  node.hits = (node.hits || 0) + 1;

  const gains = {};
  for (const [res, base] of Object.entries(def.yields)) {
    const m = tool?.mine?.[MULT_KEY[res]] ?? 1;
    let amount = base * (0.55 + m * 0.55);
    let qty = Math.floor(amount) + (Math.random() < amount % 1 ? 1 : 0);
    if (qty <= 0 && chance(0.35)) qty = 1;
    if (qty > 0) {
      addItem(game.player.inventory, res, qty);
      gains[res] = (gains[res] || 0) + qty;
    }
  }

  const parts = Object.entries(gains).map(([id, n]) => `${ITEMS[id].icon}${n}`).join(' ');
  if (parts) addFloat(game, node.x, node.y - node.radius - 8, parts, '#dfeedd', 0.9);
  burst(game, node.x, node.y - node.radius * 0.4,
    node.kind === 'rock' ? '#c9c1b0' : node.kind === 'bush' ? '#d4668c' : '#7fbf5a',
    hasTool ? 8 : 5, 120, 0.5);

  if (node.hp <= 0) {
    node.active = false;
    node.respawnAt = game.time + def.respawn;
    burst(game, node.x, node.y, '#8b7a5a', 14, 160, 0.8);
    addXp(game, 1);
    game.ui.refreshAll();
  }
  return true;
}

export function updateNodes(game, dt) {
  for (const n of game.world.nodes) {
    n.hitFlash = Math.max(0, (n.hitFlash || 0) - dt);
    if (!n.active && game.time >= n.respawnAt) {
      n.active = true;
      n.hp = n.maxHp;
      n.hits = 0;
    }
  }
}
