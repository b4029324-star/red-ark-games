import { Ally } from '../entities/ally.js';
import { terrainHeight } from '../world/terrain.js';

const SWATCHES = [0x9c3327, 0xb6893a, 0x4a6486, 0x557a3e, 0x7a4a86];

export class PlayerGang {
  constructor(game) {
    this.game = game;
    this.founded = false;
    this.name = 'THE DUST RIDERS';
    this.swatch = 0;
    this.foundCost = 25;
    this.recruitCost = 40;
    this.maxMembers = 3;
    this.members = [];
    this.deadT = new Map();
    this.swatches = SWATCHES;
  }

  get color() { return SWATCHES[this.swatch]; }

  setSwatch(i) {
    if (i >= 0 && i < SWATCHES.length) this.swatch = i;
  }

  found(name) {
    const game = this.game;
    if (this.founded) return false;
    if (game.player.money < this.foundCost) {
      game.hud.message(`You need $${this.foundCost.toFixed(2)} to found a gang`, 'gang-poor', 'danger');
      return false;
    }
    const clean = (name || '').trim().replace(/\s+/g, ' ').slice(0, 18);
    this.name = clean || this.name;
    this.founded = true;
    game.player.addMoney(-this.foundCost);
    game.hud.message(`${this.name} rides`, 'gang-founded', 'good');
    return true;
  }

  recruit() {
    const game = this.game;
    if (!this.founded) return false;
    if (this.members.filter((m) => m.alive).length >= this.maxMembers) {
      game.hud.message('Your gang is full', 'gang-full', 'danger');
      return false;
    }
    if (game.player.money < this.recruitCost) {
      game.hud.message(`A rider costs $${this.recruitCost.toFixed(2)}`, 'gang-broke', 'danger');
      return false;
    }
    const p = game.player;
    const side = Math.random() < 0.5 ? -1 : 1;
    const x = p.pos.x + side * (2 + Math.random() * 1.5);
    const z = p.pos.z + (Math.random() - 0.5) * 2.5;
    const ally = new Ally(game.world, {
      x, z,
      name: undefined,
      color: this.color,
      coat: 0x4a3a28,
      facing: p.char.root.rotation.y,
      slot: this.members.length,
    });
    ally.pos.y = terrainHeight(ally.pos.x, ally.pos.z);
    ally.char.root.position.copy(ally.pos);
    this.members.push(ally);
    p.addMoney(-this.recruitCost);
    game.hud.message(`${ally.displayName} rides with you`, 'gang-recruit', 'good');
    return true;
  }

  dismiss(ally) {
    if (!ally) return;
    ally.dispose(this.game.world);
    this.members = this.members.filter((m) => m !== ally);
  }

  disband() {
    for (const m of this.members) m.dispose(this.game.world);
    this.members = [];
    this.deadT.clear();
    this.founded = false;
    this.name = 'THE DUST RIDERS';
    this.game.hud.message('Your gang has scattered', 'gang-disband', '');
  }

  update(dt, game) {
    for (const m of this.members) {
      m.update(dt, game);
      if (!m.alive) {
        const t = (this.deadT.get(m) || 0) + dt;
        this.deadT.set(m, t);
      }
    }
    // Riders who stay down are carried off after a spell.
    for (const m of [...this.members]) {
      if (!m.alive && (this.deadT.get(m) || 0) > 18) {
        this.game.hud.message(`${m.displayName} is gone`, `gang-lost-${m.displayName}`, 'danger');
        this.dismiss(m);
        this.deadT.delete(m);
      }
    }
  }
}