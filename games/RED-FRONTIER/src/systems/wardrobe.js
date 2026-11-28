import { OUTFITS } from './outfits.js';

const hex = (n) => `#${n.toString(16).padStart(6, '0')}`;

export function renderWardrobe(game) {
  const grid = document.getElementById('wardrobe-grid');
  if (!grid) return;
  const p = game.player;
  const money = document.getElementById('wardrobe-money');
  if (money) money.textContent = `$${p.money.toFixed(2)}`;
  const where = p.inside || 'ON THE TRAIL';
  const k = document.getElementById('wardrobe-kicker');
  if (k) k.textContent = where;

  grid.innerHTML = OUTFITS.map((o) => {
    const owned = p.ownedOutfits.has(o.id);
    const worn = p.outfit === o.id;
    const swatches = [o.coat, o.shirt, o.hat, o.pants, o.bandana]
      .map((c) => `<i style="background:${hex(c)}"></i>`).join('');
    return `<div class="inv-item outfit-card${worn ? ' worn' : ''}">
      <div class="inv-top">
        <span class="inv-glyph outfit-swatch">${swatches}</span>
        <span class="inv-name">${o.name}<span class="inv-kind">${owned ? 'OWNED' : `$${o.price}`}</span></span>
      </div>
      <div class="inv-desc">${o.desc}</div>
      <div class="inv-actions">
        ${worn
    ? '<button class="mini-btn" disabled>WEARING</button>'
    : owned
      ? `<button class="mini-btn" data-outfit="${o.id}">WEAR</button>`
      : `<button class="mini-btn" data-buy-outfit="${o.id}">BUY $${o.price}</button>`}
      </div>
    </div>`;
  }).join('');
}
