import { NPC, TOWN_NAMES, FOLK_CLOTHES } from '../entities/npc.js';
import { Dog } from '../entities/dog.js';
import { WORLD, terrainHeight } from '../world/terrain.js';
import { ITEM_DEFS } from './items.js';
import { rand } from '../core/util.js';

const SHOP_TITLES = {
  saloon: 'SALOON KEEPER', store: 'STORE CLERK', sheriff: 'SHERIFF', bank: 'BANKER',
  hotel: 'HOTEL CLERK', barber: 'BARBER', gunsmith: 'GUNSMITH', tailor: 'TAILOR',
  undertaker: 'UNDERTAKER',
};

const WORKER_NAMES = ['JED', 'OTIS', 'CAL', 'EARL', 'MOSE', 'LEVI', 'ABNER', 'HIRAM', 'DOCK', 'CYRUS', 'ELI', 'TITUS'];

const SHOP_LINES = {
  saloon: 'Whiskey is a dollar. Trouble is free.',
  store: 'Pelts, meat and trinkets. I buy what you haul in.',
  sheriff: "Keep your iron holstered in town and we'll get along.",
  bank: 'Money in the safe. Yours stays yours.',
  hotel: 'Beds upstairs. A roof and a locked door.',
  barber: 'Shave and a bath, two bits.',
  gunsmith: 'Ammunition by the box. No credit.',
  tailor: 'Suits, hats and boots. You can change in the back.',
  undertaker: 'Somebody has to dig. Might as well be me.',
};

function blocked(world, x, z, pad = 3) {
  for (const b of world.buildings) {
    const c = Math.cos(b.rot || 0), s = Math.sin(b.rot || 0);
    const dx = x - b.x, dz = z - b.z;
    const lx = dx * c - dz * s, lz = dx * s + dz * c;
    if (Math.abs(lx) < b.w / 2 + 1 && Math.abs(lz) < b.d / 2 + 1) return true;
  }
  for (const c of world.colliders) {
    if (Math.hypot(x - c.x, z - c.z) < (c.r || 0.4) + pad) return true;
  }
  return false;
}

export class TownSystem {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.npcs = [];
    this.dogs = [];
    this.visited = new Set();
    this.town = null;
    this.guards = [];
    this.spawnShopkeepers();
    this.spawnFolk();
    this.spawnWorkers();
    this.spawnResidents();
    this.spawnDogTrader();
  }

  add(npc) {
    this.npcs.push(npc);
    this.game.extraTargets.push(npc);
    return npc;
  }

  spawnShopkeepers() {
    let i = 0;
    for (const spot of this.world.shopSpots) {
      this.add(new NPC(this.world, {
        x: spot.x, z: spot.z, rot: spot.rot, shop: spot.kind, town: spot.town,
        name: SHOP_TITLES[spot.kind] || 'SHOPKEEPER', title: SHOP_TITLES[spot.kind] || 'SHOPKEEPER',
        clothes: FOLK_CLOTHES[i++ % FOLK_CLOTHES.length],
        badge: spot.kind === 'sheriff',
      }));
    }
  }

  spawnFolk() {
    let n = 0;
    for (const tw of WORLD.towns) {
      const count = tw.id === 'drygulch' ? 7 : 5;
      for (let i = 0; i < count; i++) {
        let x = tw.x, z = tw.z, tries = 0;
        do {
          const a = Math.random() * Math.PI * 2;
          const r = 6 + Math.sqrt(Math.random()) * (tw.radius - 16);
          x = tw.x + Math.sin(a) * r;
          z = tw.z + Math.cos(a) * r;
          tries++;
        } while (blocked(this.world, x, z, 1.2) && tries < 30);
        this.add(new NPC(this.world, {
          x, z, rot: rand(0, Math.PI * 2), town: tw.id,
          name: TOWN_NAMES[n++ % TOWN_NAMES.length],
          clothes: FOLK_CLOTHES[n % FOLK_CLOTHES.length],
          homeRadius: 9,
        }));
      }
    }
  }

  spawnWorkers() {
    let wi = 0;
    const clothesFor = (i) => FOLK_CLOTHES[(i + 2) % FOLK_CLOTHES.length];
    for (const site of this.world.constructionSites || []) {
      for (const slot of [site.workerA, site.workerB]) {
        this.add(new NPC(this.world, {
          x: slot.x, z: slot.z, rot: slot.yaw, job: 'hammer', jobYaw: slot.yaw,
          stationary: true, homeRadius: 0, town: site.town,
          name: WORKER_NAMES[wi % WORKER_NAMES.length],
          clothes: clothesFor(wi++),
        }));
      }
    }
    for (const tw of WORLD.towns) {
      const rows = this.world.townSpecs?.[tw.id]?.rows || [];
      const row = rows[0] || { x: -12, z: -20, w: 10 };
      const sx = tw.x + row.x + (row.x < 0 ? row.w / 2 + 2.6 : -(row.w / 2 + 2.6));
      const sz = tw.z + row.z + 7;
      this.add(new NPC(this.world, {
        x: sx, z: sz, rot: -Math.PI / 2, job: 'sweep', jobYaw: -Math.PI / 2,
        stationary: true, homeRadius: 0, town: tw.id,
        name: WORKER_NAMES[wi % WORKER_NAMES.length], clothes: clothesFor(wi++),
      }));
      const route = [[tw.x + 7, tw.z + 30], [tw.x + 7, tw.z + 42]];
      this.add(new NPC(this.world, {
        x: route[0][0], z: route[0][1], rot: 0, job: 'carry', jobYaw: 0, route,
        town: tw.id, name: WORKER_NAMES[wi % WORKER_NAMES.length], clothes: clothesFor(wi++),
      }));
    }
    for (const bench of this.world.benches || []) {
      this.add(new NPC(this.world, {
        x: bench.seat.x, z: bench.seat.z, rot: bench.rot, job: 'sit', jobYaw: bench.rot,
        stationary: true, homeRadius: 0, town: bench.town,
        name: WORKER_NAMES[wi % WORKER_NAMES.length], clothes: clothesFor(wi++),
      }));
    }
  }

  spawnResidents() {
    const props = this.game.properties?.occupiedHomes?.() || [];
    let i = 0;
    for (const prop of props) {
      const spot = this.game.properties.localPoint(prop, 0.9, 1.6);
      const npc = new NPC(this.world, {
        x: spot.x, z: spot.z, rot: prop.rot, job: 'sit', jobYaw: prop.rot,
        stationary: true, homeRadius: 0, town: prop.town, guardProp: prop,
        name: prop.owner || 'HOMEOWNER', title: 'RESIDENT',
        clothes: FOLK_CLOTHES[(i++ + 3) % FOLK_CLOTHES.length],
      });
      npc.homeJob = 'sit';
      this.add(npc);
      this.guards.push({ npc, prop });
    }
  }

  spawnDogTrader() {
    const tw = WORLD.towns.find((t) => t.id === 'drygulch') || WORLD.towns[0];
    const x = tw.x + 9.5, z = tw.z + 18.5;
    this.trader = this.add(new NPC(this.world, {
      x, z, rot: -0.6, town: tw.id, name: 'OLD MURPHY', title: 'DOG TRADER',
      stationary: true, clothes: { coat: 0x5a4a34, shirt: 0x9a8a6a, hat: 0x2f261a, pants: 0x3a3228, bandana: 0x6a5a2a },
    }));
    this.dogPen = { x, z };
    for (let i = 0; i < 2; i++) {
      const dog = new Dog(this.world, x - 1.3 + i * 2.6, z - 1.4, {
        name: i === 0 ? 'BUCK' : 'SHEP', color: i === 0 ? 0x8a6238 : 0x4a3a2a,
      });
      this.dogs.push(dog);
    }
  }

  buyDog(game, price = 35) {
    if (game.dog) return false;
    if (game.player.money < price) {
      game.hud.message(`Old Murphy wants $${price} for a dog`, 'dog-poor', 'danger');
      return false;
    }
    game.player.money -= price;
    const dog = this.dogs[0];
    dog.owned = true;
    dog.follow = true;
    game.dog = dog;
    for (const d of this.dogs.slice(1)) {
      if (d === dog) continue;
      this.world.scene.remove(d.root);
    }
    this.dogs = [dog];
    game.hud.message('Bought BUCK the dog · he will follow you', 'dog-bought', 'good');
    return true;
  }

  nearest(pos, radius = 3.6) {
    let best = null, bd = radius;
    for (const n of this.npcs) {
      if (!n.alive) continue;
      const d = Math.hypot(pos.x - n.pos.x, pos.z - n.pos.z);
      if (d < bd) { bd = d; best = n; }
    }
    return best;
  }

  talk(npc, game) {
    const p = game.player;
    const hud = game.hud;
    const kind = npc.shop;
    if (npc.homeowner) {
      hud.say(npc.name, `${npc.guardProp?.name || 'This house'} is mine. Step outside if you want to talk.`, 4.2);
      return;
    }
    if (kind === 'tailor') {
      game.openWardrobe?.();
      return;
    }
    if (kind === 'store') {
      const sold = [];
      for (const row of game.inventory.list()) {
        if (row.def.kind !== 'Valuable' && row.def.kind !== 'Provision') continue;
        let total = 0;
        while (game.inventory.count(row.id) > 0 && row.def.price > 0) {
          total += row.def.price;
          game.inventory.remove(row.id, 1);
          p.addMoney(row.def.price);
          if (total > 4000) break;
        }
        if (total > 0) sold.push(`${row.def.name} +$${total}`);
      }
      if (sold.length) hud.message(`Sold · ${sold.join(' · ')}`, `store-sell-${Math.floor(game.time)}`, 'good');
      else hud.message(SHOP_LINES.store, `store-${Math.floor(game.time / 6)}`, '');
      return;
    }
    if (kind === 'saloon') {
      if (p.health < p.maxHealth && p.money >= 4) {
        p.money -= 4;
        p.heal(25);
        hud.message('Whiskey · +25 health · −$4', `saloon-${Math.floor(game.time)}`, 'good');
      } else {
        hud.message(SHOP_LINES.saloon, `saloon-${Math.floor(game.time / 6)}`, '');
      }
      return;
    }
    if (kind === 'gunsmith') {
      if (p.money >= 12) {
        p.money -= 12;
        for (const k of Object.keys(p.ammo)) p.addAmmo(k, k === 'revolver' ? 18 : k === 'rifle' ? 14 : 6);
        hud.message('Ammunition restocked · −$12', `gunshop-${Math.floor(game.time)}`, 'good');
      } else {
        hud.message(SHOP_LINES.gunsmith, `gunshop-${Math.floor(game.time / 6)}`, '');
      }
      return;
    }
    hud.message(SHOP_LINES[kind] || `${npc.name}: fine weather for it.`, `talk-${npc.name}-${Math.floor(game.time / 6)}`, '');
  }

  update(dt, game) {
    const p = game.player;
    this.updateGuards(dt, game);
    for (const n of this.npcs) {
      const d = Math.hypot(p.pos.x - n.pos.x, p.pos.z - n.pos.z);
      n.char.root.visible = d < 130 || !n.alive;
      if (d < 95) n.update(dt, game);
    }
    for (const d of this.dogs) {
      const dd = Math.hypot(p.pos.x - d.pos.x, p.pos.z - d.pos.z);
      d.root.visible = dd < 130;
      if (dd < 95 || d === game.dog) d.update(dt, game);
    }
    let here = null;
    for (const tw of WORLD.towns) {
      if (Math.hypot(p.pos.x - tw.x, p.pos.z - tw.z) < tw.radius + 6) { here = tw; break; }
    }
    this.town = here;
    if (here && !this.visited.has(here.id)) {
      this.visited.add(here.id);
      game.hud.message(`${here.name} · ${here.blurb}`, `town-${here.id}`, 'good');
    }
  }

  updateGuards(dt, game) {
    const p = game.player;
    const props = game.properties;
    if (!props) return;
    for (const { npc, prop } of this.guards) {
      if (!npc.alive) continue;
      const inside = props.inside(p.pos) === prop;
      if (p.dead) { npc.standDown(); continue; }
      if (inside) {
        npc.outT = 0;
        if (!npc.warning && !npc.hostile) npc.startWarning(game);
        else if (npc.warning) {
          npc.warnT -= dt;
          if (npc.warnT <= 0) npc.goHostile(game);
        }
      } else if (npc.hostile) {
        npc.outT += dt;
        if (npc.outT > 2.5) npc.standDown();
      } else if (npc.warning) {
        npc.standDown();
      }
    }
  }
}
