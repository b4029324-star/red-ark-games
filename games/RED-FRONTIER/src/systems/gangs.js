import { spawnEnemy } from '../entities/enemy.js';

// Three outfits hold the badlands. Their colours, ground and tempers differ.
export const GANGS = [
  {
    id: 'merrick', name: 'THE MERRICK GANG', short: 'MERRICK GANG', member: 'MERRICK RIDER',
    color: 0x9c3327, coat: 0x4a2a1e, hat: 0x1c1410, bandana: 0x9c3327,
    home: { x: 176, z: -158 }, radius: 56, size: 3, reward: 38,
    blurb: 'Cattle thieves and worse, camped down in the red canyon.',
  },
  {
    id: 'coyote', name: 'THE COYOTE BOYS', short: 'COYOTE BOYS', member: 'COYOTE BOY',
    color: 0xb6893a, coat: 0x6a5a3a, hat: 0x2a2214, bandana: 0xb6893a,
    home: { x: -62, z: -96 }, radius: 50, size: 3, reward: 32,
    blurb: 'Road agents working the water-tower trail. Fast horses, short fuses.',
  },
  {
    id: 'delaney', name: 'THE DELANEY BUNCH', short: 'DELANEY BUNCH', member: 'DELANEY HAND',
    color: 0x4a6486, coat: 0x35404e, hat: 0x1a1a1e, bandana: 0x4a6486,
    home: { x: -148, z: 96 }, radius: 52, size: 3, reward: 35,
    blurb: 'Rustlers squatting on the old Delaney ranch. They do not take visitors.',
  },
];

export class GangSystem {
  constructor(game) {
    this.game = game;
    this.gangs = GANGS.map((g) => ({ ...g, heat: 0, respawnT: 0, posseCd: 20, inside: false }));
    this.territoryId = null;
  }

  list() { return this.gangs; }
  get(id) { return this.gangs.find((g) => g.id === id) || null; }

  heatOf(id) {
    const g = this.get(id);
    return g ? g.heat : 0;
  }

  setup() {
    for (const g of this.gangs) {
      for (let i = 0; i < g.size; i++) this.spawnMember(g, 0.55 + i * 4);
    }
  }

  spawnMember(g, minDist = 0) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.max(minDist, 7 + Math.random() * g.radius * 0.55);
    const x = g.home.x + Math.cos(a) * r;
    const z = g.home.z + Math.sin(a) * r;
    const patrol = [];
    for (let i = 0; i < 4; i++) {
      const pa = a + (i * Math.PI) / 2 + (Math.random() - 0.5) * 0.5;
      const pr = 10 + Math.random() * 16;
      patrol.push({ x: g.home.x + Math.cos(pa) * pr, z: g.home.z + Math.sin(pa) * pr });
    }
    const enemy = spawnEnemy(this.game.world, {
      x, z, patrol, facing: a + Math.PI,
      type: 'bandit', name: g.member,
      gangId: g.id, gangName: g.short, reward: g.reward,
      coat: g.coat, hat: g.hat, bandana: g.bandana,
    });
    enemy.gang = g;
    enemy.home = g.home;
    enemy.startState = 'patrol';
    this.game.enemies.push(enemy);
    return enemy;
  }

  aliveOf(g) {
    return this.game.enemies.filter((e) => e.alive && e.gangId === g.id);
  }

  onKill(enemy) {
    if (!enemy?.gangId) return;
    const g = this.get(enemy.gangId);
    if (!g) return;
    g.heat = Math.min(10, g.heat + 1.5);
    if (g.heat >= 4 && !g.hunting) {
      g.hunting = true;
      this.game.hud.message(`${g.short} will be hunting you now`, `hunt-${g.id}`, 'danger');
    }
  }

  spawnPosse(g) {
    const p = this.game.player;
    const hunters = this.game.enemies.filter((e) => e.alive && e.gangId === g.id && e.hunter).length;
    if (hunters >= 3) return;
    for (let i = 0; i < 2 && hunters + i < 3; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 42 + Math.random() * 16;
      let x = p.pos.x + Math.cos(a) * r;
      let z = p.pos.z + Math.sin(a) * r;
      x = Math.max(-280, Math.min(280, x));
      z = Math.max(-280, Math.min(280, z));
      const e = spawnEnemy(this.game.world, {
        x, z, type: 'bandit', name: `${g.member} · POSSE`,
        gangId: g.id, gangName: g.short, reward: Math.round(g.reward * 1.5),
        coat: g.coat, hat: g.hat, bandana: g.bandana,
      });
      e.gang = g;
      e.home = g.home;
      e.hunter = true;
      e.state = 'patrol';
      e.patrol = [{ x: p.pos.x, z: p.pos.z }];
      this.game.enemies.push(e);
    }
    this.game.hud.message(`${g.short} posse is on your trail`, `posse-${g.id}`, 'danger');
  }

  update(dt) {
    const p = this.game.player;
    let nearest = null;
    let nearestD = 1e9;

    for (const g of this.gangs) {
      g.heat = Math.max(0, g.heat - dt * 0.055);
      if (g.heat < 3.5) g.hunting = false;

      const alive = this.aliveOf(g);
      if (alive.length < g.size) {
        g.respawnT -= dt;
        if (g.respawnT <= 0) {
          this.spawnMember(g);
          g.respawnT = 32;
        }
      } else {
        g.respawnT = Math.max(g.respawnT, 10);
      }

      if (g.heat >= 4 && !p.dead) {
        g.posseCd -= dt;
        if (g.posseCd <= 0) {
          this.spawnPosse(g);
          g.posseCd = 48;
        }
      }

      const d = Math.hypot(p.pos.x - g.home.x, p.pos.z - g.home.z);
      if (d < g.radius + 30 && d < nearestD) { nearest = g; nearestD = d; }
      if (d < g.radius + 30 && !g.inside) {
        g.inside = true;
        this.game.hud.message(`You are in ${g.short} country`, `enter-${g.id}`, 'danger');
      } else if (d > g.radius + 40 && g.inside) {
        g.inside = false;
      }
    }

    const terr = nearest && nearestD < nearest.radius + 26 ? nearest : null;
    this.game.hud.setTerritory(terr, terr ? terr.heat : 0);
    this.territoryId = terr ? terr.id : null;
  }
}