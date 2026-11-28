import { WORLD } from '../world/terrain.js';
import { spawnEnemy } from '../entities/enemy.js';
import { rand } from '../core/util.js';

// Rough towns keep a crew of armed men on the street. They are not a gang:
// they have no territory or heat, they simply want what is in your pockets.
const TOWN_CREWS = [
  {
    town: 'crowrest',
    name: "CROW'S REST CUTTHROAT",
    warning: "Crow's Rest cutthroats have marked your purse",
    spots: [[1, 13], [5, 19], [-4, 21]],
    bandana: 0x7a2d22,
  },
  {
    town: 'redwater',
    name: 'REDWATER RIVER PIRATE',
    warning: 'River pirates are watching you from the Redwater street',
    spots: [[1, 12], [6, 18], [-4, 19]],
    bandana: 0x3f5a6a,
  },
  {
    town: 'brimstone',
    name: 'BRIMSTONE RUSTLER',
    warning: 'Brimstone rustlers do not like strangers',
    spots: [[1, 11], [5, 16], [-4, 18]],
    bandana: 0x6a4a22,
  },
];

const ROAD_NAMES = ['ROAD AGENT', 'COACH ROBBER', 'TRAIL CUTTHROAT', 'DUST RIDER'];

function blocked(world, x, z, pad = 0.9) {
  for (const b of world.buildings) {
    const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0);
    const dx = x - b.x, dz = z - b.z;
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 + pad && Math.abs(lz) < b.d / 2 + pad) return true;
  }
  for (const c of world.colliders) {
    if (Math.hypot(x - c.x, z - c.z) < (c.r || 0.4) + pad) return true;
  }
  return false;
}

function clearSpot(world, x, z) {
  if (!blocked(world, x, z)) return { x, z };
  for (let ring = 1; ring <= 4; ring++) {
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const tx = x + Math.cos(a) * ring * 1.7;
      const tz = z + Math.sin(a) * ring * 1.7;
      if (!blocked(world, tx, tz)) return { x: tx, z: tz };
    }
  }
  return { x, z };
}

export class EncounterSystem {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.crews = [];
    this.road = [];
    this.roadCd = 14;
    this.roadT = 0;

    for (const cfg of TOWN_CREWS) {
      const tw = WORLD.towns.find((t) => t.id === cfg.town);
      if (!tw) continue;
      const crew = { cfg, tw, members: [], respawnT: 0, noticed: false };
      this.crews.push(crew);
      this.spawnCrew(crew);
    }
  }

  makeBandit(name, x, z, opts = {}) {
    const game = this.game;
    const e = spawnEnemy(this.world, {
      x, z, type: 'bandit', name,
      patrol: opts.patrol || null,
      facing: opts.facing ?? rand(0, Math.PI * 2),
      reward: opts.reward ?? 28,
      coat: opts.coat ?? null,
      hat: opts.hat ?? null,
      bandana: opts.bandana ?? null,
    });
    game.enemies.push(e);
    return e;
  }

  spawnCrew(crew) {
    const tw = crew.tw;
    crew.members = [];
    crew.respawnT = 0;
    crew.noticed = false;
    crew.cfg.spots.forEach(([ox, oz], i) => {
      const spot = clearSpot(this.world, tw.x + ox, tw.z + oz);
      const patrol = [
        { x: spot.x, z: spot.z },
        { x: tw.x + ox + (i < 2 ? 1.4 : -1.2), z: tw.z + oz + (i < 2 ? 2.0 : -1.5) },
      ];
      const e = this.makeBandit(crew.cfg.name, spot.x, spot.z, {
        patrol,
        bandana: crew.cfg.bandana,
        reward: 30,
      });
      e.townCrew = crew;
      crew.members.push(e);
    });
  }

  startRoadAmbush(player) {
    const count = 2 + (Math.random() < 0.45 ? 1 : 0);
    const heading = player.mounted ? player.horse.root.rotation.y : player.camYaw;
    const direction = (player.mounted && player.horseSpeed < -0.5) ? -1 : 1;
    const base = heading + (direction < 0 ? Math.PI : 0);
    this.road = [];
    for (let i = 0; i < count; i++) {
      const spread = (i - (count - 1) / 2) * 3.4;
      const side = Math.cos(base) * spread;
      const forward = 24 + i * 2.5;
      const x = player.pos.x + Math.sin(base) * forward + side;
      const z = player.pos.z + Math.cos(base) * forward - Math.sin(base) * spread;
      const spot = clearSpot(this.world, x, z);
      const e = this.makeBandit(ROAD_NAMES[Math.floor(Math.random() * ROAD_NAMES.length)], spot.x, spot.z, {
        reward: 32,
        facing: Math.atan2(player.pos.x - spot.x, player.pos.z - spot.z),
      });
      e.state = 'alert';
      e.alertT = rand(0.7, 1.2);
      e.lastSeen.copy(player.pos);
      e.roadBandit = true;
      this.road.push(e);
    }
    this.roadT = 0;
    this.game.hud.message(
      `Road agents ahead · ${count} of them have seen you`,
      `road-ambush-${Math.floor(this.game.time)}`,
      'danger',
    );
  }

  update(dt, game) {
    const p = game.player;
    if (!p || p.dead) return;

    // town crews: warn once, respawn after a while, and do not chase forever
    for (const crew of this.crews) {
      const tw = crew.tw;
      const pd = Math.hypot(p.pos.x - tw.x, p.pos.z - tw.z);
      if (!crew.noticed && pd < tw.radius + 8) {
        crew.noticed = true;
        game.hud.message(crew.cfg.warning, `crew-${crew.cfg.town}`, 'danger');
      }
      let alive = 0;
      for (const e of crew.members) {
        if (!e.alive || e.removeMe) continue;
        alive++;
        if (Math.hypot(e.pos.x - tw.x, e.pos.z - tw.z) > 125) {
          this.world.scene.remove(e.char.root);
          e.removeMe = true;
        }
      }
      if (alive === 0) {
        if (!crew.respawnT) crew.respawnT = 150;
        crew.respawnT -= dt;
        if (crew.respawnT <= 0 && pd > tw.radius + 45) this.spawnCrew(crew);
      }
    }

    // road ambush while actually riding in open country
    const aliveRoad = this.road.filter((e) => e.alive && !e.removeMe).length;
    if (this.road.length && aliveRoad === 0) {
      this.road = [];
      this.roadCd = 55 + rand(0, 30);
    }
    if (this.road.length) {
      this.roadT += dt;
      for (const e of this.road) {
        if (!e.alive || e.removeMe) continue;
        if (this.roadT > 24 && e.pos.distanceTo(p.pos) > 185) {
          this.world.scene.remove(e.char.root);
          e.removeMe = true;
        }
      }
    }

    this.roadCd -= dt;
    const nearTown = WORLD.towns.some((tw) => Math.hypot(p.pos.x - tw.x, p.pos.z - tw.z) < tw.radius + 26);
    const riding = p.mounted && Math.abs(p.horseSpeed) > 2.5;
    if (!riding || nearTown) this.roadCd = Math.max(this.roadCd, 4);
    if (!nearTown && riding && aliveRoad === 0 && this.roadCd <= 0 && !game.paused && !game.sheet) {
      this.startRoadAmbush(p);
    }
  }
}

export { TOWN_CREWS };
