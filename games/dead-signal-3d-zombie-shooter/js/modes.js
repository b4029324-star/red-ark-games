/* DEAD SIGNAL — story seasons, horde waves and sandbox */
(function () {
  const DS = (window.DS = window.DS || {});
  const V3 = THREE.Vector3;
  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];

  const CHAPTERS = [
    {
      title: 'THE MOTEL',
      desc: 'Clear the parking lot and reach the gas station.',
      where: 'Redwater Motor Inn — 03:12',
      intro: ['MARA', 'You are awake. Good. The motel is swarming — grab the pistol and push north to the gas station. I will keep the line open.'],
      steps: [
        { label: 'CLEAR THE PARKING LOT', kill: 10, spawn: { walker: 10 }, maxAlive: 6, hint: '10 walkers' },
        { label: 'REACH THE GAS STATION', beacon: [0, 38], radius: 3.4, hint: 'Follow the marker' }
      ],
      outro: 'MARA: That is the last of them. Get inside and lock the door. The pharmacy still has the antibiotics.'
    },
    {
      title: 'PHARMACY RUN',
      desc: 'Loot the pharmacy, then get back to the street.',
      where: 'Redwater Pharmacy — 03:40',
      intro: ['MARA', 'Third and Main. The pharmacy is on the north-east corner. Find the supply caches and get out before the runners smell you.'],
      steps: [
        { label: 'REACH THE PHARMACY', beacon: [28, 20], radius: 3.6, hint: 'North-east corner' },
        { label: 'SEARCH THE PHARMACY', caches: 3, continuous: { walker: 0.6, runner: 0.4 }, maxAlive: 8, hint: '3 caches' },
        { label: 'RETURN TO THE STREET', beacon: [0, 24], radius: 3.2, hint: 'Back to the road' }
      ],
      outro: 'MARA: Antibiotics, morphine, and a working radio battery. Good work. Now the highway — there is a truck at the north barricade.'
    },
    {
      title: 'THE HIGHWAY',
      desc: 'Hold the street, then reach the truck.',
      where: 'Route 9 Barricade — 04:25',
      intro: ['MARA', 'They are coming down Route 9 in numbers. Hold the street for ninety seconds. Then run for the truck at the north barricade.'],
      steps: [
        { label: 'HOLD THE STREET', survive: 90, continuous: { walker: 0.55, runner: 0.3, brute: 0.15 }, maxAlive: 12, hint: '90 seconds' },
        { label: 'REACH THE TRUCK', beacon: [0, -42], radius: 3.6, hint: 'North barricade' }
      ],
      outro: 'MARA: You are at the truck. Empty tank, dead battery. The relay tower is still broadcasting — get up there and I will talk you through a jump start.'
    },
    {
      title: 'LAST TRANSMISSION',
      desc: 'Destroy what is nesting in the relay tower.',
      where: 'Redwater Relay Tower — 05:10',
      intro: ['MARA', 'The signal is coming from the relay tower. Something big is nesting in it. Put it down so I can hear myself think.'],
      steps: [
        { label: 'KILL THE MUTANT', boss: true, continuous: { walker: 0.7, runner: 0.3 }, maxAlive: 10, hint: 'Destroy the mutant' }
      ],
      outro: 'MARA: That signal was not an evac call. It was a loop, playing for three days. Nobody is coming for Redwater. We get out on our own — starting at the fuel station.'
    },
    {
      title: 'DRY PUMPS',
      desc: 'Reach the fuel station and hold the forecourt.',
      where: 'Redwater Fuel & Go — 06:02',
      intro: ['MARA', 'The truck is dry. There is fuel at the station on the north side of town. Fill every can you can carry, and do not let them box you in.'],
      steps: [
        { label: 'REACH THE FUEL STATION', beacon: [-12, 32], radius: 3.4, hint: 'North side of town' },
        { label: 'SEARCH THE STATION', caches: 3, continuous: { walker: 0.6, runner: 0.4 }, maxAlive: 9, hint: '3 caches' },
        { label: 'HOLD THE FORECOURT', survive: 70, continuous: { walker: 0.5, runner: 0.35, brute: 0.15 }, maxAlive: 12, hint: '70 seconds' }
      ],
      outro: 'MARA: Jerry cans are full. That buys us a day of driving. Get to the diner on the east side and find the radio in the back office.'
    },
    {
      title: 'COLD COFFEE',
      desc: 'Clear the diner and search the office for the radio.',
      where: 'Rosies Diner — 06:40',
      intro: ['MARA', 'The diner on the east corner. Clear it, then search the back office — there was a radio in there the night this started.'],
      steps: [
        { label: 'CLEAR THE DINER', kill: 12, spawn: { walker: 8, runner: 4 }, maxAlive: 8, hint: '12 infected' },
        { label: 'HOLD THE BOOTHS', survive: 65, continuous: { walker: 0.5, runner: 0.4, brute: 0.1 }, maxAlive: 11, hint: '65 seconds' },
        { label: 'SEARCH THE OFFICE', caches: 3, continuous: { walker: 0.6, runner: 0.4 }, maxAlive: 9, hint: '3 caches' }
      ],
      outro: 'MARA: That thing is not a radio. It is a recorder, and it is still running. Somebody was documenting all of this. Take it and move — the sheriff station is next.'
    },
    {
      title: 'PRECINCT',
      desc: 'Reach the sheriff station and crack the armory.',
      where: 'Redwater Sheriff Station — 07:15',
      intro: ['MARA', 'Sheriff Calder locked the armory and never came back for it. The keys are in the front desk drawer. Take the rifles.'],
      steps: [
        { label: 'REACH THE PRECINCT', beacon: [-24, -17], radius: 3.4, hint: 'South-west corner' },
        { label: 'HOLD THE LOBBY', survive: 80, continuous: { walker: 0.45, runner: 0.4, brute: 0.15 }, maxAlive: 13, hint: '80 seconds' },
        { label: 'CRACK THE ARMORY', caches: 4, continuous: { walker: 0.5, runner: 0.35, brute: 0.15 }, maxAlive: 12, hint: '4 caches' }
      ],
      outro: 'MARA: Rifles, vests, and a county map. There was an evacuation point at the school. Go and see if anyone made it.'
    },
    {
      title: 'THE SCHOOL',
      desc: 'Search the evacuation point, then get out before the halls fill.',
      where: 'Redwater High — 07:55',
      intro: ['MARA', 'The high school was the evacuation point. If there are lists in that office, we find out who got out and who did not.'],
      steps: [
        { label: 'CLEAR THE HALLS', kill: 18, spawn: { walker: 12, runner: 6 }, maxAlive: 10, hint: '18 infected' },
        { label: 'HOLD THE GYM', survive: 75, continuous: { walker: 0.45, runner: 0.45, brute: 0.1 }, maxAlive: 13, hint: '75 seconds' },
        { label: 'SEARCH THE OFFICE', caches: 3, continuous: { walker: 0.55, runner: 0.45 }, maxAlive: 10, hint: '3 caches' }
      ],
      outro: 'MARA: No buses. No children. Just names on a wall. The church is two blocks west — the bell still rings at night, and bells do not ring themselves.'
    },
    {
      title: 'BELL TOWER',
      desc: 'Find out what is ringing the church bell.',
      where: 'St Bernards Church — 08:30',
      intro: ['MARA', 'That bell has been ringing every hour since midnight. Get into the nave, clear it, and look at the rope.'],
      steps: [
        { label: 'REACH THE CHURCH', beacon: [44, -8], radius: 3.6, hint: 'West end of Main' },
        { label: 'CLEAR THE NAVE', kill: 16, spawn: { walker: 10, runner: 4, brute: 2 }, maxAlive: 10, hint: '16 infected' },
        { label: 'HOLD THE BELL TOWER', survive: 85, continuous: { walker: 0.4, runner: 0.45, brute: 0.15 }, maxAlive: 14, hint: '85 seconds' }
      ],
      outro: 'MARA: A rope tied to a fan motor. Someone wanted to draw them here, on purpose. Do not ask why yet — the hospital still has power, and that is not normal.'
    },
    {
      title: 'WARD C',
      desc: 'The hospital has power. It also has patients that never left.',
      where: 'Mercy General — 09:10',
      intro: ['MARA', 'Mercy General is running on backup power. Somebody kept that generator fed. Find the ward, hold it, and look for a name badge.'],
      steps: [
        { label: 'REACH THE HOSPITAL', beacon: [26, -40], radius: 3.6, hint: 'South-east corner' },
        { label: 'HOLD THE WARD', survive: 100, continuous: { walker: 0.4, runner: 0.45, brute: 0.15 }, maxAlive: 14, hint: '100 seconds' },
        { label: 'CLEAR THE FLOORS', kill: 20, spawn: { walker: 12, runner: 6, brute: 2 }, maxAlive: 12, hint: '20 infected' }
      ],
      outro: 'MARA: Doctor Voss. She signed for the generator fuel three days after the outbreak. She is alive, or she was. The substation will tell us who kept the lights on.'
    },
    {
      title: 'POWER GRID',
      desc: 'Restore the grid, then survive what it wakes.',
      where: 'County Substation — 09:45',
      intro: ['MARA', 'The county substation is west of Main. Clear the yard and get the grid back up — I need the street cameras to find Voss.'],
      steps: [
        { label: 'REACH THE SUBSTATION', beacon: [-40, 0], radius: 3.4, hint: 'West end of Main' },
        { label: 'CLEAR THE YARD', kill: 22, spawn: { walker: 14, runner: 6, brute: 2 }, maxAlive: 12, hint: '22 infected' },
        { label: 'HOLD THE GRID', survive: 90, continuous: { walker: 0.4, runner: 0.4, brute: 0.2 }, maxAlive: 15, hint: '90 seconds' }
      ],
      outro: 'MARA: Power is on and every street light in Redwater just lit up at once. That is a beacon for every dead thing in the county. Stock up before they arrive.'
    },
    {
      title: 'AISLE NINE',
      desc: 'Stock up. The whole town is coming to the lights.',
      where: 'SaveMore Market — 10:20',
      intro: ['MARA', 'SaveMore is still standing and half full. Empty the shelves, then hold the checkout while the street fills up.'],
      steps: [
        { label: 'EMPTY THE SHELVES', caches: 5, continuous: { walker: 0.6, runner: 0.4 }, maxAlive: 10, hint: '5 caches' },
        { label: 'HOLD THE CHECKOUT', survive: 90, continuous: { walker: 0.45, runner: 0.4, brute: 0.15 }, maxAlive: 15, hint: '90 seconds' },
        { label: 'CLEAR THE LOT', kill: 24, spawn: { walker: 14, runner: 8, brute: 2 }, maxAlive: 13, hint: '24 infected' }
      ],
      outro: 'MARA: You are not the only one who saw those lights. There is a convoy heading for the bridge — military markings. Get there before the dead do.'
    },
    {
      title: 'THE BLOCKADE',
      desc: 'The bridge is the only way out. The convoy had the same idea.',
      where: 'Route 9 Bridge — 11:00',
      intro: ['MARA', 'The bridge is the only crossing that is not flooded. The convoy stalled on it. Hold the span, clear it, and get across.'],
      steps: [
        { label: 'HOLD THE BRIDGE', survive: 110, continuous: { walker: 0.35, runner: 0.45, brute: 0.2 }, maxAlive: 16, hint: '110 seconds' },
        { label: 'CLEAR THE SPAN', kill: 26, spawn: { walker: 14, runner: 9, brute: 3 }, maxAlive: 13, hint: '26 infected' },
        { label: 'REACH THE FAR SIDE', beacon: [0, -44], radius: 3.6, hint: 'Across the span' }
      ],
      outro: 'MARA: The convoy is gone. Wrecked, not eaten — somebody turned on them before the dead did. Get to the water tower and look at the county line.'
    },
    {
      title: 'HIGH GROUND',
      desc: 'Get above the street and see how far this goes.',
      where: 'Redwater Water Tower — 11:40',
      intro: ['MARA', 'The water tower is the tallest thing in town. Clear the yard, climb, and tell me what you see between here and the county line.'],
      steps: [
        { label: 'REACH THE TOWER', beacon: [24, 46], radius: 3.6, hint: 'North-east corner' },
        { label: 'CLEAR THE YARD', kill: 26, spawn: { walker: 12, runner: 12, brute: 2 }, maxAlive: 13, hint: '26 infected' },
        { label: 'HOLD THE PLATFORM', survive: 95, continuous: { walker: 0.35, runner: 0.5, brute: 0.15 }, maxAlive: 15, hint: '95 seconds' }
      ],
      outro: 'MARA: Twelve miles of dead between you and the county line. The rail yard is the only clean route — flat ground, no choke points. Go.'
    },
    {
      title: 'FLATBED',
      desc: 'Something is living in the rail yard.',
      where: 'Redwater Rail Yard — 12:20',
      intro: ['MARA', 'The rail yard is quiet. Too quiet for a place with forty freight cars. Whatever is in there, it is big, and it is not dead yet.'],
      steps: [
        { label: 'KILL THE THING IN THE YARD', boss: true, continuous: { walker: 0.6, runner: 0.4 }, maxAlive: 12, hint: 'Kill the mutant' },
        { label: 'SEARCH THE CARS', caches: 3, continuous: { walker: 0.6, runner: 0.4 }, maxAlive: 10, hint: '3 caches' },
        { label: 'HOLD THE DEPOT', survive: 100, continuous: { walker: 0.4, runner: 0.4, brute: 0.2 }, maxAlive: 16, hint: '100 seconds' }
      ],
      outro: 'MARA: That was not a mutant. That was a person once, and it was wearing a county uniform. The convoy was military, and it was running from something.'
    },
    {
      title: 'CONVOY',
      desc: 'The military left something behind. Take it before the horde does.',
      where: 'County Line Convoy — 13:00',
      intro: ['MARA', 'Three trucks, county plates, all of them abandoned in a line. Clear them and search the crates — there will be fuel and flares.'],
      steps: [
        { label: 'CLEAR THE TRUCKS', kill: 24, spawn: { walker: 14, runner: 8, brute: 2 }, maxAlive: 13, hint: '24 infected' },
        { label: 'SEARCH THE CRATES', caches: 4, continuous: { walker: 0.55, runner: 0.45 }, maxAlive: 11, hint: '4 caches' },
        { label: 'HOLD THE PERIMETER', survive: 100, continuous: { walker: 0.4, runner: 0.4, brute: 0.2 }, maxAlive: 16, hint: '100 seconds' }
      ],
      outro: 'MARA: Fuel, flares, and a working handset. I am not a recording. I am six miles out, and I am coming to get you. Hold the checkpoint.'
    },
    {
      title: 'CITY LIMITS',
      desc: 'The checkpoint is the last gate before open county.',
      where: 'City Limits Checkpoint — 13:45',
      intro: ['MARA', 'The checkpoint is where the county put its fence. It is also where everything they pushed out of town ended up. Hold it and clear the gate.'],
      steps: [
        { label: 'HOLD THE CHECKPOINT', survive: 120, continuous: { walker: 0.35, runner: 0.45, brute: 0.2 }, maxAlive: 17, hint: '120 seconds' },
        { label: 'CLEAR THE GATE', kill: 28, spawn: { walker: 16, runner: 9, brute: 3 }, maxAlive: 14, hint: '28 infected' },
        { label: 'REACH THE COUNTY ROAD', beacon: [20, 46], radius: 3.6, hint: 'North-east road' }
      ],
      outro: 'MARA: You are outside the town line. Every light behind you is going out, one at a time. Keep coming — the interchange is the last funnel.'
    },
    {
      title: 'THE INTERCHANGE',
      desc: 'The interchange is a funnel. They know it.',
      where: 'I-9 Interchange — 14:30',
      intro: ['MARA', 'The interchange is four lanes of dead traffic and one ramp that still works. They will come down that ramp in a wave. Make it cost them.'],
      steps: [
        { label: 'KILL THE MUTANT ON THE RAMP', boss: true, continuous: { walker: 0.5, runner: 0.5 }, maxAlive: 15, hint: 'Kill the mutant' },
        { label: 'CLEAR THE RAMP', kill: 24, spawn: { walker: 12, runner: 8, brute: 4 }, maxAlive: 14, hint: '24 infected' },
        { label: 'HOLD THE OVERPASS', survive: 100, continuous: { walker: 0.35, runner: 0.45, brute: 0.2 }, maxAlive: 17, hint: '100 seconds' }
      ],
      outro: 'MARA: I can see your flares from here. One more push. The landing zone is past the last overpass, on the county line.'
    },
    {
      title: 'FIRST LIGHT',
      desc: 'Reach the landing zone and hold it until the rotors come.',
      where: 'Evac LZ, County Line — 15:10',
      intro: ['MARA', 'This is it. Get to the landing zone, pop smoke, and hold until I touch down. I am not leaving without you.'],
      steps: [
        { label: 'REACH THE LANDING ZONE', beacon: [0, 46], radius: 4, hint: 'County line, north road' },
        { label: 'KILL THE GUARDIAN', boss: true, continuous: { walker: 0.6, runner: 0.4 }, maxAlive: 14, hint: 'Kill the mutant' },
        { label: 'HOLD THE LZ', survive: 120, continuous: { walker: 0.35, runner: 0.45, brute: 0.2 }, maxAlive: 18, hint: '120 seconds' }
      ],
      outro: 'MARA: Rotors inbound. Whatever Redwater was, it stays behind you now.'
    }
  ];

  const SHOP_ITEMS = [
    { id: 'medkit', name: 'FIELD MEDKIT', cost: 150, desc: 'Patch up: restore all health.' },
    { id: 'ammo', name: 'AMMO CRATE', cost: 200, desc: 'Refill reserve ammunition for every weapon.' },
    { id: 'damage', name: 'HOT LOADS', cost: 400, desc: '+15% weapon damage. Stacks 4 times.', max: 4 },
    { id: 'health', name: 'PLATE CARRIER', cost: 350, desc: '+25 max health and heal 25. Stacks 4 times.', max: 4 },
    { id: 'speed', name: 'LIGHT BOOTS', cost: 300, desc: '+7% movement speed. Stacks 3 times.', max: 3 },
    { id: 'stamina', name: 'ADRENAL GLAND', cost: 300, desc: '+25 max stamina. Stacks 3 times.', max: 3 }
  ];

  class ModeManager {
    constructor(game) {
      this.game = game;
      this.mode = null;
      this.reset();
    }

    reset() {
      this.chapter = null;
      this.chapterIndex = 0;
      this.step = 0;
      this.stepKills = 0;
      this.stepSpawned = 0;
      this.stepQueue = [];
      this.stepTimer = 0;
      this.stepDone = false;
      this.caches = [];
      this.cacheTotal = 0;
      this.bossRef = null;
      this.spawnT = 0;
      this.pending = 0;
      this.waveQueue = [];
      this.wave = 0;
      this.credits = 0;
      this.state = 'idle';
      this.aliveCap = 10;
      this.upgrades = { damage: 0, health: 0, speed: 0, stamina: 0 };
      this.shopOpen = false;
      this.sandbox = { god: false, infinite: false, slow: false };
      this.endlessKills = 0;
    }

    /* ---------------- shared helpers ---------------- */

    spawnOne(type, opts) {
      const g = this.game;
      if (!g.player.alive) return false;
      const pos = g.world.randomSpawnPoint(g.player.pos, 17, 34);
      g.zombies.spawn(type, pos, opts);
      return true;
    }

    /* Later seasons hit harder: same models, scaled stats. */
    storyDiff() {
      const i = this.chapterIndex || 0;
      return { hpMult: 1 + i * 0.07, speedMult: 1 + i * 0.015, dmgMult: 1 + i * 0.04 };
    }

    aliveCount() {
      return this.game.zombies.alive().length;
    }

    clearCaches() {
      for (const c of this.caches) {
        if (c.group && c.group.parent) c.group.parent.remove(c.group);
      }
      this.caches.length = 0;
    }

    onKill(z, info) {
      const g = this.game;
      this.endlessKills++;
      const head = !!(info && info.headshot);
      g.ui.killfeed((z.type === 'boss' ? 'MUTANT' : z.type.toUpperCase()) + (head ? ' · HEADSHOT' : ''), head ? 'head' : '');
      if (this.mode === 'waves') {
        this.credits += Math.round((DS.ZOMBIE_TYPES[z.type] ? DS.ZOMBIE_TYPES[z.type].score : 100) / 12);
        if (this.wave % 5 === 0 && z.type === 'boss') g.ui.toast('MUTANT DOWN');
      } else if (this.mode === 'story') {
        if (this.stepDone) return;
        const s = this.currentStep();
        if (!s) return;
        this.stepKills++;
        if (s.kill) {
          this.updateObjective();
          if (this.stepKills >= s.kill) this.completeStep();
        } else if (s.boss && z.type === 'boss') {
          this.completeStep();
        }
      }
    }

    /* ---------------- horde ---------------- */

    startWaves() {
      this.reset();
      this.mode = 'waves';
      this.game.ui.banner('THE HORDE', 'ENDLESS WAVES — HOLD THE STREET', 3000);
      this.game.ui.setObjective('SURVIVE', 'Prepare yourself. The first wave is coming.', '');
      this.nextWave();
    }

    buildWaveQueue(n) {
      const q = [];
      const walkers = 5 + Math.floor(n * 2.1);
      const runners = n >= 2 ? Math.floor(n * 1.3) : 0;
      const brutes = n >= 4 ? Math.floor((n - 2) / 2) : 0;
      for (let i = 0; i < walkers; i++) q.push('walker');
      for (let i = 0; i < runners; i++) q.push('runner');
      for (let i = 0; i < brutes; i++) q.push('brute');
      if (n % 5 === 0) q.push('boss');
      for (let i = q.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const t = q[i]; q[i] = q[j]; q[j] = t;
      }
      return q;
    }

    nextWave() {
      this.wave++;
      this.waveQueue = this.buildWaveQueue(this.wave);
      this.pending = this.waveQueue.length;
      this.aliveCap = Math.min(26, 7 + this.wave * 2);
      this.spawnT = 0.8;
      this.state = 'active';
      this.shopOpen = false;
      this.game.paused = false;
      this.game.ui.hideOverlay();
      this.game.ui.hud(true);
      this.game.ui.setStats({ wave: this.wave });
      this.updateObjective();
      this.game.ui.banner('WAVE ' + this.wave, this.wave % 5 === 0 ? 'MUTANT SIGNATURE DETECTED' : 'INCOMING', 2600);
      if (DS.audio) DS.audio.waveHorn(this.wave % 5 === 0);
    }

    updateObjective() {
      const ui = this.game.ui;
      if (this.mode === 'waves') {
        const left = this.pending + this.aliveCount();
        ui.setObjective('WAVE ' + this.wave, 'Eliminate the horde.', left > 0 ? left + ' hostiles remaining · ' + this.credits + ' credits' : 'Clear');
      } else if (this.mode === 'story') {
        const s = this.currentStep();
        if (!s) return;
        let prog = '';
        if (s.kill) prog = Math.min(this.stepKills, s.kill) + ' / ' + s.kill;
        else if (s.survive) prog = Math.max(0, Math.ceil(s.survive - this.stepTimer)) + 's';
        else if (s.caches) prog = (this.cacheTotal - this.cachesRemaining()) + ' / ' + this.cacheTotal + ' caches';
        else if (s.beacon) prog = 'Follow the marker';
        ui.setObjective('SEASON ' + (this.chapterIndex + 1) + ' · ' + this.chapter.title, s.label, prog);
      }
    }

    waveCleared() {
      this.state = 'shop';
      const bonus = 100 + this.wave * 40;
      this.credits += bonus;
      this.game.score += bonus * 2;
      this.game.ui.banner('WAVE ' + this.wave + ' CLEARED', '+' + bonus + ' CREDITS', 2200);
      if (DS.audio) DS.audio.pickup('credit');
      this.openShop();
    }

    openShop() {
      this.shopOpen = true;
      this.game.paused = true;
      const g = this.game;
      const items = SHOP_ITEMS.map(it => ({
        name: it.name,
        cost: it.cost,
        desc: it.desc,
        owned: it.max ? this.upgrades[it.id] >= it.max : false
      }));
      g.ui.shop(items, this.credits, 'NEXT WAVE <b>' + (this.wave + 1) + '</b>', i => this.buy(i), () => this.leaveShop());
      g.ui.show('screen-shop');
    }

    buy(i) {
      const it = SHOP_ITEMS[i];
      if (!it) return;
      if (it.max && this.upgrades[it.id] >= it.max) return;
      if (this.credits < it.cost) {
        this.game.ui.toast('NOT ENOUGH CREDITS');
        return;
      }
      const p = this.game.player;
      this.credits -= it.cost;
      if (DS.audio) DS.audio.pickup('credit');
      switch (it.id) {
        case 'medkit': p.heal(200); this.game.ui.toast('HEALTH RESTORED'); break;
        case 'ammo': p.weapons.refill(); this.game.ui.toast('AMMUNITION RESTOCKED'); break;
        case 'damage': this.upgrades.damage++; this.game.damageMul = 1 + this.upgrades.damage * 0.15; this.game.ui.toast('DAMAGE +15%'); break;
        case 'health':
          this.upgrades.health++;
          p.maxHealth += 25;
          p.health = Math.min(p.maxHealth, p.health + 25);
          this.game.ui.toast('MAX HEALTH +25');
          break;
        case 'speed': this.upgrades.speed++; p.speedMul = 1 + this.upgrades.speed * 0.07; this.game.ui.toast('SPEED +7%'); break;
        case 'stamina':
          this.upgrades.stamina++;
          p.maxStamina += 25;
          p.stamina = p.maxStamina;
          this.game.ui.toast('MAX STAMINA +25');
          break;
      }
      this.openShop();
    }

    leaveShop() {
      this.shopOpen = false;
      this.game.paused = false;
      this.game.ui.hideOverlay();
      this.game.ui.hud(true);
      this.nextWave();
    }

    /* ---------------- story ---------------- */

    startStory(idx) {
      this.reset();
      this.mode = 'story';
      this.chapterIndex = idx;
      this.chapter = CHAPTERS[idx];
      this.game.ui.sandbox(false);
      this.game.ui.hud(true);
      this.game.ui.hideOverlay();
      this.game.ui.banner('SEASON ' + (idx + 1), this.chapter.title, 3000);
      if (DS.audio) DS.audio.waveHorn(false);
      this.game.ui.subtitle(this.chapter.intro[0], this.chapter.intro[1], 7000);
      this.game.ui.toast(this.chapter.where, 4000);
      this.beginStep(0);
    }

    currentStep() {
      if (!this.chapter) return null;
      return this.chapter.steps[this.step] || null;
    }

    beginStep(i) {
      this.step = i;
      this.stepKills = 0;
      this.stepSpawned = 0;
      this.stepTimer = 0;
      this.stepDone = false;
      this.advanceT = 0;
      this.spawnT = 0.7;
      this.clearT = 0;
      this.stepQueue = [];
      this.clearCaches();
      this.cachesRemainingCount = 0;
      this.game.world.clearBeacon();
      const s = this.currentStep();
      if (!s) return;
      this.aliveCap = s.maxAlive || 10;
      if (s.beacon) {
        this.beaconPos = new V3(s.beacon[0], 0, s.beacon[1]);
        this.beaconRadius = s.radius || 3.4;
        this.game.world.setBeacon(this.beaconPos, s.label);
      } else {
        this.beaconPos = null;
      }
      if (s.caches) {
        this.cacheTotal = s.caches;
        this.cachesRemainingCount = s.caches;
        this.spawnCaches(s.caches);
      }
      if (s.spawn) {
        for (const k in s.spawn) for (let n = 0; n < s.spawn[k]; n++) this.stepQueue.push(k);
      }
      if (s.boss) {
        const bp = this.game.world.randomSpawnPoint(this.game.player.pos, 22);
        this.bossRef = this.game.zombies.spawn('boss', bp, this.storyDiff());
        this.game.ui.toast('MUTANT INBOUND');
      }
      this.updateObjective();
      this.game.ui.center(s.label, 1600);
    }

    completeStep() {
      if (this.stepDone) return;
      this.stepDone = true;
      this.game.world.clearBeacon();
      this.clearCaches();
      if (this.step < this.chapter.steps.length - 1) {
        this.advanceT = 1.6;
        this.game.ui.toast('OBJECTIVE COMPLETE');
        if (DS.audio) DS.audio.pickup('credit');
      } else {
        this.chapterComplete();
      }
    }

    chapterComplete() {
      const g = this.game;
      this.state = 'done';
      g.paused = true;
      g.chapterProgress = Math.max(g.chapterProgress || 0, this.chapterIndex + 1);
      try { localStorage.setItem('deadsignal.chapters', String(g.chapterProgress)); } catch (e) {}
      g.ui.hud(false);
      g.ui.marker(null, false);
      g.ui.interact(null);
      g.showIntermission(this.chapterIndex);
    }

    spawnCaches(count) {
      const g = this.game;
      const base = this.beaconPos ? this.beaconPos.clone() : new V3(this.game.player.pos.x, 0, this.game.player.pos.z - 6);
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2 + 0.6;
        const pos = new V3(base.x + Math.cos(a) * (4 + i % 2), 0.35, base.z + Math.sin(a) * (4 + i % 2));
        g.world.resolveCollision(pos, 0.5);
        const grp = new THREE.Group();
        const crate = new THREE.Mesh(
          new THREE.BoxGeometry(0.7, 0.7, 0.7),
          new THREE.MeshStandardMaterial({ color: 0x3e4a33, roughness: 0.8, metalness: 0.2 })
        );
        crate.castShadow = true;
        grp.add(crate);
        const band = new THREE.Mesh(
          new THREE.BoxGeometry(0.74, 0.16, 0.74),
          new THREE.MeshBasicMaterial({ color: 0xff7a18 })
        );
        grp.add(band);
        const glow = new THREE.PointLight(0xff7a18, 1.1, 6, 2);
        glow.position.y = 0.6;
        grp.add(glow);
        grp.position.copy(pos);
        g.scene.add(grp);
        this.caches.push({ group: grp, pos: pos.clone(), t: Math.random() * 6 });
      }
    }

    cachesRemaining() {
      return this.caches.length;
    }

    /* ---------------- sandbox ---------------- */

    startSandbox() {
      this.reset();
      this.mode = 'sandbox';
      const g = this.game;
      g.ui.sandbox(true);
      g.ui.hud(true);
      g.ui.hideOverlay();
      g.ui.banner('SANDBOX', 'NO RULES — NO FAILURE', 2600);
      g.ui.setObjective('SANDBOX', 'Spawn anything. Break everything.', 'Press B to hide the console');
      g.ui.setStats({ wave: '∞', kills: 0, score: 0 });
      g.ui.sandboxActive('god', false);
      g.ui.sandboxActive('slow', false);
      g.ui.sandboxActive('ammo', false);
    }

    sandboxSpawn(type) {
      const g = this.game;
      const a = Math.random() * Math.PI * 2;
      const d = rand(7, 13);
      const pos = new V3(g.player.pos.x + Math.cos(a) * d, 0, g.player.pos.z + Math.sin(a) * d);
      g.world.resolveCollision(pos, 0.5);
      g.zombies.spawn(type, pos);
      g.ui.toast((DS.ZOMBIE_TYPES[type] ? DS.ZOMBIE_TYPES[type].label || type.toUpperCase() : type.toUpperCase()) + ' SPAWNED', 1300);
    }

    sandboxAction(name) {
      const g = this.game, sb = this.sandbox, p = g.player;
      if (name === 'spawn-walker') return this.sandboxSpawn('walker');
      if (name === 'spawn-runner') return this.sandboxSpawn('runner');
      if (name === 'spawn-brute') return this.sandboxSpawn('brute');
      if (name === 'spawn-boss') return this.sandboxSpawn('boss');
      if (name === 'god') {
        sb.god = !sb.god;
        p.godMode = sb.god;
        g.ui.sandboxActive('god', sb.god);
        g.ui.toast(sb.god ? 'GOD MODE ON' : 'GOD MODE OFF', 1400);
      } else if (name === 'ammo') {
        sb.infinite = !sb.infinite;
        g.ui.sandboxActive('ammo', sb.infinite);
        g.ui.toast(sb.infinite ? '∞ AMMO ON' : '∞ AMMO OFF', 1400);
      } else if (name === 'slow') {
        sb.slow = !sb.slow;
        g.timeScale = sb.slow ? 0.35 : 1;
        g.ui.sandboxActive('slow', sb.slow);
        g.ui.toast(sb.slow ? 'SLOW MOTION' : 'NORMAL SPEED', 1400);
      } else if (name === 'heal') {
        p.heal(999);
        p.infection = 0;
        p.armor = 0;
        g.ui.toast('HEALED', 1200);
      } else if (name === 'clear') {
        g.zombies.clear();
        g.ui.toast('HORDE CLEARED', 1400);
      } else if (name === 'nuke') {
        const list = g.zombies.alive();
        for (const z of list) {
          if (g.effects) g.effects.explosion(z.group.position.clone().setY(1));
          z.takeDamage(99999, 'body', z.group.position.clone(), new V3(0, 1, 0));
        }
        g.ui.toast('NUKE DEPLOYED · ' + list.length + ' KILLED', 1800);
        if (DS.audio) DS.audio.explosion();
      }
    }

    /* ---------------- per-frame ---------------- */

    update(dt) {
      const g = this.game, p = g.player;
      if (this.mode === 'waves') this.updateWaves(dt);
      else if (this.mode === 'story') this.updateStory(dt);
      else if (this.mode === 'sandbox') this.updateSandbox(dt);

      for (let i = this.caches.length - 1; i >= 0; i--) {
        const c = this.caches[i];
        c.t += dt;
        c.group.position.y = 0.35 + Math.sin(c.t * 2) * 0.08;
        c.group.rotation.y += dt * 0.9;
        if (p.alive && Math.hypot(p.pos.x - c.pos.x, p.pos.z - c.pos.z) < 2.4) {
          g.scene.remove(c.group);
          this.caches.splice(i, 1);
          g.score += 75;
          if (DS.audio) DS.audio.pickup('health');
          g.ui.toast('SUPPLY CACHE ' + (this.cacheTotal - this.caches.length) + ' / ' + this.cacheTotal, 1600);
          this.updateObjective();
          if (this.caches.length === 0 && this.currentStep() && this.currentStep().caches) this.completeStep();
        }
      }
    }

    updateWaves(dt) {
      if (this.state !== 'active') return;
      if (this.waveQueue.length > 0 && this.aliveCount() < this.aliveCap) {
        this.spawnT -= dt;
        if (this.spawnT <= 0) {
          const t = this.waveQueue.pop();
          this.pending = this.waveQueue.length;
          this.spawnOne(t);
          this.spawnT = Math.max(0.22, 0.95 - this.wave * 0.045) * rand(0.7, 1.3);
          this.updateObjective();
        }
      }
      if (this.waveQueue.length === 0 && this.aliveCount() === 0) {
        this.clearT += dt;
        if (this.clearT > 1.1) this.waveCleared();
      } else {
        this.clearT = 0;
      }
    }

    updateStory(dt) {
      const g = this.game, p = g.player, s = this.currentStep();
      if (!s || this.state === 'done') return;
      if (this.advanceT > 0) {
        this.advanceT -= dt;
        if (this.advanceT <= 0) this.beginStep(this.step + 1);
        return;
      }
      this.stepTimer += dt;

      if (s.beacon && this.beaconPos) {
        const d = Math.hypot(p.pos.x - this.beaconPos.x, p.pos.z - this.beaconPos.z);
        const bearing = Math.PI + p.yaw - Math.atan2(this.beaconPos.x - p.pos.x, this.beaconPos.z - p.pos.z);
        g.ui.marker(d, true, bearing * 180 / Math.PI);
        g.ui.interact(null);
        if (d < this.beaconRadius) this.completeStep();
      } else {
        g.ui.marker(null, false);
      }

      if (s.survive && this.stepTimer >= s.survive) {
        this.completeStep();
        return;
      }

      const wantSpawn = s.kill || s.continuous || s.survive;
      if (wantSpawn && p.alive && this.aliveCount() < this.aliveCap) {
        this.spawnT -= dt;
        if (this.spawnT <= 0) {
          let type = null;
          if (this.stepQueue.length > 0 && this.stepSpawned < (s.kill || 0)) {
            type = this.stepQueue.pop();
            this.stepSpawned++;
          } else if (s.continuous) {
            let r = Math.random();
            for (const k in s.continuous) {
              if (r < s.continuous[k]) { type = k; break; }
              r -= s.continuous[k];
            }
            if (!type) type = 'walker';
          }
          if (type) this.spawnOne(type, this.storyDiff());
          this.spawnT = s.continuous ? rand(0.9, 1.8) : rand(0.5, 1.1);
        }
      }
      this.updateObjective();
    }

    updateSandbox(dt) {
      const g = this.game, p = g.player;
      if (this.sandbox.infinite && p.weapons) {
        let changed = false;
        for (const st of p.weapons.state) {
          if (st.mag !== st.def.mag || st.reserve !== st.def.reserveMax) changed = true;
          st.mag = st.def.mag;
          st.reserve = st.def.reserveMax;
        }
        if (changed) p.weapons.hudSync();
      }
      g.ui.setStats({ wave: '∞', kills: g.kills, score: g.score });
      g.ui.setStamina(p.stamina, p.maxStamina);
    }
  }

  DS.ModeManager = ModeManager;
  DS.CHAPTERS = CHAPTERS;
  DS.SHOP_ITEMS = SHOP_ITEMS;
})();
