import { Animal } from '../entities/animal.js';
import { WORLD, terrainHeight } from '../world/terrain.js';
import { ITEM_DEFS } from './items.js';
import { rand } from '../core/util.js';

// What each animal yields when it goes down.
const LOOT = {
  deer: ['venison', 'pelt'],
  rabbit: ['rabbit_meat'],
  boar: ['boar_tusk', 'pelt'],
  elk: ['elk_meat', 'pelt'],
  wolf: ['wolf_pelt'],
  bear: ['bear_claw', 'pelt'],
  bison: ['bison_hide', 'bison_meat'],
};

const SPAWN = { deer: 5, rabbit: 7, boar: 4, elk: 5, wolf: 4, bear: 2, bison: 5 };

export class HuntingSystem {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.animals = [];
    this.zones = WORLD.hunting.map((z) => ({ ...z, animals: [], respawnT: 0 }));
    for (const z of this.zones) {
      for (let i = 0; i < (SPAWN[z.game] || 4); i++) this.spawn(z);
    }
    // a few deer also roam the timber north of town
    for (let i = 0; i < 4; i++) {
      const x = -40 + rand(-60, 60), z = 300 + rand(-40, 60);
      this.addAnimal('deer', x, z, null);
    }
  }

  addAnimal(kind, x, z, zone) {
    const a = new Animal(this.world, { kind, x, z, zone });
    this.animals.push(a);
    this.game.extraTargets.push(a);
    if (zone) zone.animals.push(a);
    return a;
  }

  spawn(zone) {
    const a = Math.random() * Math.PI * 2;
    const r = Math.sqrt(Math.random()) * (zone.radius - 10);
    const x = zone.x + Math.sin(a) * r;
    const z = zone.z + Math.cos(a) * r;
    return this.addAnimal(zone.game, x, z, zone);
  }

  zoneAt(x, z) {
    let best = null, bd = Infinity;
    for (const zone of this.zones) {
      const d = Math.hypot(x - zone.x, z - zone.z);
      if (d < zone.radius && d < bd) { bd = d; best = zone; }
    }
    return best;
  }

  update(dt, game) {
    const p = game.player;
    for (const a of this.animals) {
      const d = Math.hypot(p.pos.x - a.pos.x, p.pos.z - a.pos.z);
      a.root.visible = d < 160 || a.deadT > 0;
      if (d > 105 && a.alive) continue;
      a.update(dt, game);
      if (!a.alive && !a.looted) {
        a.looted = true;
        this.collect(a, game);
      }
      if (!a.alive && a.deadT > 60) a.removeMe = true;
    }
    if (this.animals.some((a) => a.removeMe)) {
      for (const a of this.animals) {
        if (!a.removeMe) continue;
        this.world.scene.remove(a.root);
        if (a.zone) a.zone.animals = a.zone.animals.filter((x) => x !== a);
        const i = game.extraTargets.indexOf(a);
        if (i >= 0) game.extraTargets.splice(i, 1);
      }
      this.animals = this.animals.filter((a) => !a.removeMe);
    }
    for (const zone of this.zones) {
      if (zone.animals.some((a) => a.alive)) { zone.respawnT = 0; continue; }
      zone.respawnT += dt;
      if (zone.respawnT > 50) {
        zone.respawnT = 0;
        this.spawn(zone);
      }
    }
  }

  collect(animal, game) {
    const inv = game.inventory;
    const drops = LOOT[animal.kind] || [];
    const got = [];
    for (const id of drops) {
      if (id === 'pelt' && Math.random() < 0.45) continue;
      if (inv.add(id, 1) > 0) got.push(ITEM_DEFS[id].name);
    }
    if (got.length) game.hud.message(`Hunted ${animal.name} · ${got.join(', ')}`, `hunt-${animal.kind}-${game.time}`, 'good');
    else game.hud.message(`${animal.name} down · satchel is full`, `hunt-full-${game.time}`, 'danger');
  }

  nearestHostile(pos, radius = 60) {
    let best = null, bd = radius;
    for (const a of this.animals) {
      if (!a.alive || !a.def.charge) continue;
      const d = a.pos.distanceTo(pos);
      if (d < bd) { bd = d; best = a; }
    }
    return best;
  }
}
