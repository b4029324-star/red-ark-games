// XP, levels, engram points and engram unlocking.
import { ENGRAMS, levelForXp, xpToNext } from '../data/engrams.js';

export function addXp(game, amount, reason = '') {
  if (!(amount > 0)) return;
  const p = game.player;
  p.xp += amount;
  game.ui.pushXp(amount, reason);
  const newLevel = levelForXp(p.xp);
  while (p.level < newLevel) {
    p.level++;
    p.engramPoints += 1;
    p.hpMax += 5;
    p.stamMax += 5;
    p.hp = Math.min(p.hpMax, p.hp + 20);
    game.ui.toast(`Level ${p.level}! +1 engram point`, 'good');
    game.ui.refreshAll();
  }
}

export function isUnlocked(player, engramId) {
  return !!player.unlocked[engramId];
}

export function unlockEngram(game, engramId) {
  const p = game.player;
  const e = ENGRAMS.find((x) => x.id === engramId);
  if (!e || p.unlocked[e.id]) return false;
  if (p.level < e.level) {
    game.ui.toast(`Requires level ${e.level}`, 'warn');
    return false;
  }
  if (p.engramPoints < e.points) {
    game.ui.toast('Not enough engram points', 'bad');
    return false;
  }
  p.engramPoints -= e.points;
  p.unlocked[e.id] = true;
  game.ui.toast(`Engram learned: ${e.out.replace(/_/g, ' ')}`, 'good');
  game.ui.refreshAll();
  return true;
}

export function xpProgress(player) {
  const { cur, prev, next } = xpToNext(player.xp);
  return { pct: Math.max(0, Math.min(1, (cur - prev) / Math.max(1, next - prev))), cur, next };
}
