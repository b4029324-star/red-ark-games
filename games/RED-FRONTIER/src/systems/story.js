import * as THREE from 'three';
import { Character } from '../entities/character.js';
import { Enemy } from '../entities/enemy.js';
import { terrainHeight, WORLD } from '../world/terrain.js';

const dist2d = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

export class Story {
  constructor(game) {
    this.game = game;
    this.step = 'idle';
    this.stepT = 0;
    this.group = [];
    this.npcs = [];
    this.marker = null;
    this.prompt = null;
    this.dialogueDone = null;
    this.kills = 0;
    this.flags = {};
    this.done = false;
    this.pending = [];
    this.autoT = 0;
  }

  // ---------- helpers ----------
  hud() { return this.game.hud; }
  player() { return this.game.player; }

  say(lines, onDone = null) {
    for (const [who, text] of lines) {
      const seconds = Math.max(2.6, 1.4 + text.length * 0.045);
      this.hud().say(who, text, seconds);
    }
    this.dialogueDone = onDone;
  }

  setQuest(title, obj, target = null) {
    this.hud().setQuest(title, obj, target);
  }

  promptAt(x, z, radius, text, action) {
    this.prompt = { x, z, radius, text, action };
    this.marker = { x, z };
    this.hud().setQuest(this.hud().questTitleText, this.hud().questObjText, { x, z });
  }

  npc(x, z, yaw, opts) {
    const c = new Character(opts);
    c.root.position.set(x, terrainHeight(x, z), z);
    c.root.rotation.y = yaw;
    this.game.world.scene.add(c.root);
    const n = { char: c, pos: c.root.position, name: opts.name || 'STRANGER' };
    c.name = n.name;
    this.npcs.push(n);
    return n;
  }

  spawn(list) {
    for (const e of list) {
      const enemy = new Enemy(this.game.world, e);
      this.game.enemies.push(enemy);
      this.group.push(enemy);
    }
  }

  aliveCount() { return this.group.filter((e) => e.alive).length; }

  clearGroup() {
    for (const e of this.group) {
      if (e.alive) {
        this.game.world.scene.remove(e.char.root);
        e.alive = false;
      }
    }
    this.group.length = 0;
  }

  // ---------- flow ----------
  start() {
    this.step = 'toTown';
    this.hud().chapter('CHAPTER ONE', 'A DEBT IN DUST', 5.5);
    this.setQuest('A DEBT IN DUST', 'Ride into Dry Gulch — Sheriff Vance is waiting.', { x: -16, z: 14 });
    this.say([
      ['COLE', 'Ten years I rode with the Merrick Gang. Ten years of blood and dust.'],
      ['COLE', 'Now I aim to buy back what I sold. Starting with Dry Gulch.'],
    ]);
    this.npcSheriff = this.npc(-16, 15.5, 0, {
      name: 'SHERIFF VANCE', coat: 0x6b5a3a, hat: 0x3a3126, shirt: 0xc9c0a8,
      pants: 0x33302a, skin: 0xb9875a, badge: true, bandana: 0x2f3a4a,
    });
    this.npcSheriff.char.update(0, { speed: 0 });
  }

  update(dt) {
    const g = this.game;
    const p = g.player;
    this.stepT += dt;

    if (this.dialogueDone && !this.hud().subtitleActive) {
      const f = this.dialogueDone;
      this.dialogueDone = null;
      f();
    }

    // talk prompt + interact
    if (this.prompt && !this.hud().subtitleActive && dist2d(p.pos, this.prompt) < this.prompt.radius && !p.dead) {
      this.hud().hint(this.prompt.text);
      if (g.input.hit('interact')) {
        const act = this.prompt.action;
        this.prompt = null;
        this.hud().hint(null);
        act();
      }
    } else if (!this.hud().subtitleActive) {
      this.hud().hint(null);
    }

    // NPC idle animation + facing the player
    for (const n of this.npcs) {
      const d = dist2d(n.pos, p.pos);
      if (d < 14) {
        const ty = Math.atan2(p.pos.x - n.pos.x, p.pos.z - n.pos.z);
        let cur = n.char.root.rotation.y;
        cur += Math.atan2(Math.sin(ty - cur), Math.cos(ty - cur)) * Math.min(1, dt * 2.2);
        n.char.root.rotation.y = cur;
      }
      n.char.update(dt, { speed: 0 });
    }

    // marker position for the beacon
    if (this.marker) this.marker.y = terrainHeight(this.marker.x, this.marker.z);

    switch (this.step) {
      case 'toTown': {
        const d = dist2d(p.pos, { x: -16, z: 15.5 });
        if (d < 8 && !this.prompt && !this.hud().subtitleActive) this.offerSheriff();
        break;
      }
      case 'toCoach': {
        const d = dist2d(p.pos, { x: WORLD.waterTower.x, z: WORLD.waterTower.y });
        if (d < 55 && !this.flags.coachSpawned) this.spawnCoach();
        if (this.flags.coachSpawned && this.aliveCount() === 0 && !this.flags.coachCleared) this.coachCleared();
        break;
      }
      case 'toRanch': {
        const d = dist2d(p.pos, { x: WORLD.ranch.x, z: WORLD.ranch.y });
        if (d < 58 && !this.flags.ranchSpawned) this.spawnRanch();
        if (this.flags.ranchSpawned && this.aliveCount() === 0 && !this.flags.ranchCleared) this.ranchCleared();
        break;
      }
      case 'toHideout': {
        const d = dist2d(p.pos, { x: WORLD.canyon.x, z: WORLD.canyon.y });
        if (d < 62 && !this.flags.hideoutSpawned) this.spawnHideout();
        if (this.flags.hideoutSpawned && this.aliveCount() === 0 && !this.flags.hideoutCleared) this.hideoutCleared();
        break;
      }
      case 'toDuel': {
        const d = dist2d(p.pos, { x: 0, z: 10 });
        if (d < 46 && !this.flags.duelSpawned) this.spawnDuel();
        if (this.flags.duelSpawned && this.aliveCount() === 0 && !this.flags.duelCleared) this.duelCleared();
        break;
      }
    }
  }

  // ---------- chapter one ----------
  offerSheriff() {
    this.promptAt(-16, 15.5, 5.2, 'Talk to Sheriff Vance', () => {
      this.hud().chapter('CHAPTER ONE', 'A DEBT IN DUST', 4);
      this.say([
        ['SHERIFF VANCE', 'Cole Ryker. The whole county reckons you are dead.'],
        ['COLE', 'Not yet. I hear Merrick is still breathing.'],
        ['SHERIFF VANCE', 'His boys hit the stage at the old water tower this morning. Mrs. Hale is still out there, and the strongbox is gone.'],
        ['COLE', 'I will bring her in.'],
      ], () => this.beginCoach());
    });
  }

  beginCoach() {
    this.step = 'toCoach';
    this.flags.coachSpawned = false;
    this.setQuest('THE STAGECOACH', 'Ride to the old water-tower stage stop.', { x: WORLD.waterTower.x, z: WORLD.waterTower.y });
    this.hud().message('New objective: The Stagecoach', 'q2', 'quest');
  }

  spawnCoach() {
    this.flags.coachSpawned = true;
    const x = WORLD.waterTower.x, z = WORLD.waterTower.y;
    this.spawn([
      { x: x + 6, z: z - 6, type: 'bandit', name: 'HANK DREW', facing: 2.4, patrol: [{ x: x + 8, z: z + 4 }, { x: x + 2, z: z - 8 }] },
      { x: x + 12, z: z - 2, type: 'bandit', name: 'MOLLY FLINT', facing: 3.1 },
      { x: x - 4, z: z - 8, type: 'bandit', name: 'CUTTER', facing: 1.5 },
      { x: x + 16, z: z + 3, type: 'bandit', name: 'JED', facing: 2.9 },
    ]);
    this.npcHale = this.npc(x + 11, z - 7, -1.2, {
      name: 'MRS. HALE', coat: 0x4a3f52, hat: 0x3c3340, shirt: 0xd6cbb4,
      pants: 0x39333a, skin: 0xd0a077, bandana: 0x6b2f4a,
    });
    this.hud().chapter('CHAPTER TWO', 'THE STAGECOACH', 4.5);
    this.hud().message('Gunfire at the stage stop!', 'coach', 'danger');
    this.hud().setQuest('THE STAGECOACH', 'Kill the outlaws robbing the coach.', { x, z });
    this.prompt = null;
  }

  coachCleared() {
    this.flags.coachCleared = true;
    this.hud().message('The road is clear.', 'cleared', 'good');
    this.promptAt(this.npcHale.pos.x, this.npcHale.pos.z, 4.5, 'Talk to Mrs. Hale', () => {
      this.say([
        ['MRS. HALE', 'They took the strongbox — and my husband\u2019s watch. They rode for the old Ryker ranch.'],
        ['COLE', 'My ranch. Of course it is.'],
        ['MRS. HALE', 'They said they would burn it to the ground, Mr. Ryker.'],
        ['COLE', 'Then I had best get there first.'],
      ], () => this.beginRanch());
    });
  }

  // ---------- chapter three ----------
  beginRanch() {
    this.step = 'toRanch';
    this.flags.ranchSpawned = false;
    this.setQuest('SMOKE AT THE RANCH', 'Ride to the Ryker ranch, west of town.', { x: WORLD.ranch.x, z: WORLD.ranch.y });
    this.hud().message('New objective: Smoke at the Ranch', 'q3', 'quest');
  }

  spawnRanch() {
    this.flags.ranchSpawned = true;
    const x = WORLD.ranch.x, z = WORLD.ranch.y;
    const list = [];
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2 + 0.4;
      list.push({
        x: x + Math.cos(a) * (10 + i), z: z + Math.sin(a) * (9 + i),
        type: i === 0 ? 'lawman' : 'bandit',
        name: i === 0 ? 'ELI MERRICK' : `RAIDER ${i}`,
        facing: a, patrol: [{ x: x + Math.cos(a) * 13, z: z + Math.sin(a) * 12 }, { x: x + Math.cos(a + 1) * 8, z: z + Math.sin(a + 1) * 8 }],
      });
    }
    this.spawn(list);
    this.hud().chapter('CHAPTER THREE', 'SMOKE AT THE RANCH', 4.5);
    this.hud().setQuest('SMOKE AT THE RANCH', 'Drive the raiders off your land.', { x, z });
    this.npcAbel = this.npc(x + 4, z + 6, 0, {
      name: 'ABEL', coat: 0x5c4a30, hat: 0x2e261c, shirt: 0xb9ae94, pants: 0x35302a,
      skin: 0x8a5f3f, bandana: 0x5a4a36,
    });
    this.hud().message('Raiders at the ranch!', 'ranch', 'danger');
  }

  ranchCleared() {
    this.flags.ranchCleared = true;
    this.promptAt(this.npcAbel.pos.x, this.npcAbel.pos.z, 4.5, 'Talk to Abel', () => {
      this.say([
        ['ABEL', 'Cole. You old ghost. They wanted the deed to this land.'],
        ['COLE', 'Merrick sent them. Where is he holed up?'],
        ['ABEL', 'The canyon camp, south-east. Silas Kane runs it for him. Watch yourself — they have got rifles on the ridge.'],
        ['COLE', 'Keep the coffee hot, Abel.'],
      ], () => this.beginHideout());
    });
  }

  // ---------- chapter four ----------
  beginHideout() {
    this.step = 'toHideout';
    this.flags.hideoutSpawned = false;
    this.setQuest('THE CANYON HIDEOUT', 'Ride south-east to the Merrick hideout.', { x: WORLD.canyon.x, z: WORLD.canyon.y });
    this.hud().message('New objective: The Canyon Hideout', 'q4', 'quest');
  }

  spawnHideout() {
    this.flags.hideoutSpawned = true;
    const x = WORLD.canyon.x, z = WORLD.canyon.y;
    const list = [];
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.2;
      list.push({
        x: x + Math.cos(a) * (8 + (i % 3) * 4), z: z + Math.sin(a) * (8 + (i % 2) * 5),
        type: i === 0 ? 'lawman' : 'bandit',
        name: i === 0 ? 'SILAS KANE' : `MERRICK BOY ${i}`,
        facing: a, patrol: [{ x: x + Math.cos(a) * 14, z: z + Math.sin(a) * 13 }, { x: x + Math.cos(a + 2) * 9, z: z + Math.sin(a + 2) * 9 }],
      });
    }
    this.spawn(list);
    this.hud().chapter('CHAPTER FOUR', 'THE CANYON HIDEOUT', 4.5);
    this.hud().setQuest('THE CANYON HIDEOUT', 'Break the Merrick Gang at the canyon camp.', { x, z });
    this.hud().message('The hideout is fortified. Use cover.', 'hideout', 'danger');
  }

  hideoutCleared() {
    this.flags.hideoutCleared = true;
    const x = WORLD.canyon.x, z = WORLD.canyon.y;
    this.promptAt(x + 5, z - 4, 4.5, 'Search the strongbox', () => {
      this.say([
        ['COLE', 'The strongbox. And a ledger, in Merrick\u2019s hand.'],
        ['COLE', '"Dry Gulch bank. First light. Bring every gun."'],
        ['COLE', 'No more running. High noon, Merrick.'],
      ], () => this.beginDuel());
      this.game.player.addMoney(120);
      this.game.player.addAmmo('rifle', 24);
      this.game.player.addAmmo('shotgun', 12);
      this.hud().message('+$120.00  ·  Rifle ammo  ·  Coach Scattergun (press 3)', 'loot', 'good');
    });
  }

  // ---------- finale ----------
  beginDuel() {
    this.step = 'toDuel';
    this.flags.duelSpawned = false;
    this.setQuest('HIGH NOON', 'Ride back to Dry Gulch. End this.', { x: 0, z: 10 });
    this.hud().chapter('CHAPTER FIVE', 'HIGH NOON', 5);
    this.hud().message('Return to Dry Gulch.', 'q5', 'quest');
  }

  spawnDuel() {
    this.flags.duelSpawned = true;
    this.hud().letterbox(true);
    this.hud().chapter('CHAPTER FIVE', 'HIGH NOON', 4);
    this.say([
      ['BOONE MERRICK', 'Cole Ryker. You look like a man who buried his own grave.'],
      ['COLE', 'You burned my ranch, Boone. You robbed a widow.'],
      ['BOONE MERRICK', 'I made you rich, boy. This town is mine now.'],
      ['COLE', 'Not for long.'],
    ], () => {});
    const list = [
      { x: 2, z: -8, type: 'boone', name: 'BOONE MERRICK', facing: 0 },
      { x: -8, z: -12, type: 'bandit', name: 'GUNHAND', facing: 0 },
      { x: 9, z: -13, type: 'bandit', name: 'GUNHAND', facing: 0 },
    ];
    this.spawn(list);
    this.hud().setQuest('HIGH NOON', 'Kill Boone Merrick.', { x: 0, z: 0 });
  }

  duelCleared() {
    this.flags.duelCleared = true;
    this.step = 'done';
    this.done = true;
    this.prompt = null;
    this.marker = null;
    this.hud().letterbox(false);
    this.hud().setQuest('RED FRONTIER', 'The Merrick Gang is finished. The frontier is yours.', null);
    this.game.player.addMoney(500);
    this.game.audio.sting('good');
    setTimeout(() => {
      this.game.state = 'ending';
      const p = this.game.player;
      const stats = `
        <div class="stat"><span>KILLS</span><b>${this.kills}</b></div>
        <div class="stat"><span>BOUNTY EARNED</span><b>$${p.money.toFixed(2)}</b></div>
        <div class="stat"><span>GANG BROKEN</span><b>MERRICK</b></div>`;
      this.hud().showEnding('The Merrick Gang is dust. Dry Gulch sleeps easy tonight.', stats);
    }, 2600);
  }

  onKill(enemy) {
    this.kills++;
    const p = this.game.player;
    const reward = enemy.reward ?? enemy.def?.reward ?? 20;
    p.addMoney(reward);
    p.heal(4);
    this.hud().message(`+$${reward.toFixed(2)}`, `kill-${this.kills}`, 'good');
    if (this.game.particles) {
      this.game.particles.blood(new THREE.Vector3(enemy.pos.x, enemy.pos.y + 1.2, enemy.pos.z), new THREE.Vector3(0, 1, 0), 10);
    }
  }
}
