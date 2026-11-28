// Gali Sandbox — physics playground wiring.
(function () {
  var canvas = document.getElementById('scene');
  var menubar = document.getElementById('menubar');
  var hud = document.getElementById('hud');
  var startPanel = document.getElementById('start');
  var playBtn = document.getElementById('play-btn');
  var touchUI = document.getElementById('touch');
  var crosshair = document.getElementById('crosshair');
  var heldLabel = document.getElementById('held-label');
  var hpFill = document.getElementById('hp-fill');
  var healthFill = document.getElementById('health-fill');
  var statInfected = document.getElementById('stat-infected');
  var statRipped = document.getElementById('stat-ripped');
  var statKo = document.getElementById('stat-ko');
  var statBroken = document.getElementById('stat-broken');
  var statDogs = document.getElementById('stat-dogs');
  var statCats = document.getElementById('stat-cats');
  var statZombies = document.getElementById('stat-zombies');
  var bagItems = document.getElementById('bag-items');
  var bagN = document.getElementById('bag-n');
  var banner = document.getElementById('banner');
  var hint = document.getElementById('hint');
  var errlog = document.getElementById('errlog');
  var isCoarse = window.matchMedia('(pointer: coarse)').matches;

  var game = { started: false, time: 0, ko: 0, broken: 0, fps: 60, lowQuality: false, detailForced: false, infected: 0, ripped: 0 };
  var people = [];
  var ragdolls = [];
  var aimX = 0, aimY = 0;   // last cursor spot, used to aim a rip
  var player = null;
  var held = null;
  var heldType = null;
  var heldPrev = new THREE.Vector3();
  var heldTime = 0;
  var manualCamT = 0;
  var bannerT = 0;
  var keys = {};
  var lastErr = '';

  function showError(msg) {
    lastErr = String(msg);
    window.__lastErr = lastErr;
    errlog.textContent = lastErr;
    errlog.classList.add('show');
  }

  window.addEventListener('error', function (e) {
    showError((e && e.message ? e.message : 'script error') + (e && e.lineno ? ' @' + e.lineno : ''));
  });

  var tmpV = new THREE.Vector3();
  var tmpV2 = new THREE.Vector3();
  var tmpV3 = new THREE.Vector3();
  var tmpE = new THREE.Euler();

  function say(text) {
    banner.textContent = text;
    banner.classList.add('show');
    bannerT = 1.6;
  }

  function updateHud() {
    if (!player) return;
    var st = Math.max(0, Math.min(1, player.stamina));
    hpFill.style.width = (st * 100).toFixed(0) + '%';
    hpFill.classList.toggle('low', st < 0.25);
    if (healthFill) {
      var hf = Math.max(0, Math.min(1, player.hp / player.maxHp));
      healthFill.style.width = (hf * 100).toFixed(0) + '%';
      healthFill.classList.toggle('low', hf < 0.3);
    }
    if (statInfected) statInfected.textContent = game.infected;
    if (statRipped) statRipped.textContent = game.ripped || 0;
    statKo.textContent = game.ko;
    statBroken.textContent = game.broken;
    statDogs.textContent = typeof Dogs !== 'undefined' ? Dogs.activeCount() : 0;
    statCats.textContent = typeof Cats !== 'undefined' ? Cats.activeCount() : 0;
    var zc = 0;
    for (var zi = 0; zi < people.length; zi++) if (people[zi].zombie && people[zi].alive) zc++;
    statZombies.textContent = zc;
    if (heldType === 'prop' && held) {
      heldLabel.textContent = held.part
        ? 'Holding: ' + (held.partLabel || held.kind) + ' — swing it · G drop · H stow'
        : 'Holding: ' + held.kind + (held.weapon ? ' (swing to hit)' : '');
      heldLabel.classList.add('on');
    } else if (heldType === 'person' && held) {
      heldLabel.textContent = 'Holding a person — F to slam, release to throw';
      heldLabel.classList.add('on');
    } else if (heldType === 'cat' && held) {
      heldLabel.textContent = 'Holding a cat — release to throw';
      heldLabel.classList.add('on');
    } else if (heldType === 'dog' && held) {
      heldLabel.textContent = 'Holding a dog';
      heldLabel.classList.add('on');
    } else {
      heldLabel.textContent = 'Empty-handed';
      heldLabel.classList.remove('on');
    }
    if (bagItems) {
      var sum = Inventory.summary();
      var rows = [];
      for (var bi = 0; bi < sum.length; bi++) {
        rows.push('<span class="bag-chip">' + sum[bi].label + ' <b>' + sum[bi].n + '</b></span>');
      }
      bagItems.innerHTML = rows.length ? rows.join('') : '<span class="bag-empty">nothing yet</span>';
      if (bagN) bagN.textContent = Inventory.count();
    }
  }

  // ---------------------------------------------------------------- spawning
  function spotFree(x, z, pad) {
    var i, o;
    if (Math.hypot(x - player.pos.x, z - player.pos.z) < 0.95) return false;
    for (i = 0; i < Props.list.length; i++) {
      o = Props.list[i];
      if (Math.hypot(x - o.pos.x, z - o.pos.z) < o.radius + pad) return false;
    }
    for (i = 0; i < people.length; i++) {
      o = people[i];
      if (Math.hypot(x - o.pos.x, z - o.pos.z) < 0.85) return false;
    }
    for (i = 0; i < Dogs.list.length; i++) {
      o = Dogs.list[i];
      if (Math.hypot(x - o.pos.x, z - o.pos.z) < 0.85) return false;
    }
    return true;
  }

  // fan spawns out around the player so stacked buttons never drop objects inside each other
  function spawnPoint(dist) {
    var d = dist || 2.6;
    var base = World.cam.yaw + Math.PI;
    for (var i = 0; i < 14; i++) {
      var step = Math.ceil(i / 2) * (i % 2 ? 0.42 : -0.42);
      var a = base + step;
      var x = player.pos.x + Math.sin(a) * d;
      var z = player.pos.z + Math.cos(a) * d;
      if (spotFree(x, z, 0.5)) return { x: x, z: z };
    }
    return { x: player.pos.x + Math.sin(base) * d, z: player.pos.z + Math.cos(base) * d };
  }

  // ---- player damage: angry people and the horde can knock you out
  function hurtPlayer(dmg, fromPos) {
    if (!game.started || !player || !player.alive) return;
    if (player.invuln > 0) return;
    player.invuln = 0.4;
    player.hurtAt = game.time;
    player.hp = Math.max(0, player.hp - dmg);
    var dx = player.pos.x - fromPos.x, dz = player.pos.z - fromPos.z;
    var d = Math.hypot(dx, dz) || 1;
    player.applyKnockback((dx / d) * 3.2, 1.5, (dz / d) * 3.2);
    World.shake(0.3);
    if (typeof Sfx !== 'undefined' && Sfx.hurt) Sfx.hurt();
    if (player.hp <= 0) knockOut();
  }

  function knockOut() {
    player.hp = player.maxHp;
    player.stamina = 1;
    player.flipT = 0;
    player.pos.set(World.spawn.x, 0, World.spawn.z);
    player.vel.set(0, 0, 0);
    for (var i = 0; i < people.length; i++) people[i].angerT = 0;
    say('YOU WENT DOWN — BACK UP');
  }

  function npcHit(person) {
    hurtPlayer(5 + Math.random() * 4, person.pos);
  }

  function spawnPerson(kind, x, z) {
    var p = (x === undefined) ? spawnPoint(2.8) : { x: x, z: z };
    var k = kind === 'dummy' ? 'dummy' : (kind === 'zombie' ? 'zombie' : 'person');
    var person = new Person(World.scene, {
      x: p.x, z: p.z, kind: k,
      hp: k === 'dummy' ? 500 : (k === 'zombie' ? 70 : 100)
    });
    person.group.userData.owner = person;
    person.name = k;
    people.push(person);
    return person;
  }

  function spawnProp(kind, x, z) {
    var p = x === undefined ? spawnPoint(2.4) : { x: x, z: z };
    return Props.spawn(kind, p.x, undefined, p.z);
  }

  function spawnDog(x, z) {
    if (x === undefined) {
      var p = spawnPoint(3.2);
      x = p.x; z = p.z;
    }
    var d = Dogs.spawn(x, z);
    d.group.userData.owner = d;
    return d;
  }

  function spawnKind(kind) {
    if (!player) return;
    if (kind === 'person' || kind === 'dummy' || kind === 'zombie') {
      spawnPerson(kind);
      say(kind === 'dummy' ? 'TEST DUMMY SPAWNED' : (kind === 'zombie' ? 'ZOMBIE SPAWNED' : 'PERSON SPAWNED'));
      return;
    }
    if (kind === 'civilian') {
      for (var ci = 0; ci < 3; ci++) spawnPerson('person');
      say('3 PEOPLE SPAWNED');
      return;
    }
    if (kind === 'zombiepack') {
      for (var zi = 0; zi < 4; zi++) {
        var zang = (zi / 4) * Math.PI * 2;
        spawnPerson('zombie', player.pos.x + Math.sin(player.yaw + zang) * 3.2,
          player.pos.z + Math.cos(player.yaw + zang) * 3.2);
      }
      say('HORDE SPAWNED');
      return;
    }
    if (kind === 'cat') {
      var cc = spawnPoint(2.2);
      var cat = Cats.spawn(cc.x, cc.z);
      cat.group.userData.owner = cat;
      say('CAT SPAWNED');
      return;
    }
    if (kind === 'catpack') {
      for (var cj = 0; cj < 3; cj++) {
        var cang = (cj / 3) * Math.PI * 2;
        var c2 = Cats.spawn(player.pos.x + Math.sin(player.yaw + cang) * 2.6,
          player.pos.z + Math.cos(player.yaw + cang) * 2.6);
        c2.group.userData.owner = c2;
      }
      say('3 CATS SPAWNED');
      return;
    }
    if (kind === 'dog') {
      var d = spawnDog();
      say('DOG SPAWNED');
      d.barkT = 0;
      return;
    }
    if (kind === 'dogpack') {
      for (var i = 0; i < 3; i++) {
        var ang = (i / 3) * Math.PI * 2;
        spawnDog(player.pos.x + Math.sin(player.yaw + ang) * 3.4,
          player.pos.z + Math.cos(player.yaw + ang) * 3.4);
      }
      say('PACK SPAWNED');
      return;
    }
    if (Props.kinds.indexOf(kind) >= 0) {
      var prop = spawnProp(kind);
      if (prop) say(kind.toUpperCase() + ' SPAWNED');
      return;
    }
  }

  // ---------------------------------------------------------------- helpers
  function fwd(out) {
    out.set(Math.sin(player.yaw), 0, Math.cos(player.yaw));
    return out;
  }

  // Where the load actually rides: the right hand bone while carrying, otherwise
  // the spot the hand reaches for when grabbing.
  function handPoint(out) {
    if (held && heldType === 'prop') {
      player.handWorld(out);
      return out;
    }
    var f = fwd(tmpV3);
    var reach = held ? 0.9 : 1.0;
    var up = heldType === 'person' || heldType === 'dog' ? 1.0 : 1.2;
    out.set(player.pos.x + f.x * reach, up, player.pos.z + f.z * reach);
    return out;
  }

  // Torn-off pieces kept as real props: mass matters when you swing or throw them.
  var PART_DEF = {
    arm: { mass: 6, radius: 0.3, label: 'Arm' },
    leg: { mass: 9, radius: 0.34, label: 'Leg' },
    head: { mass: 7, radius: 0.32, label: 'Head with spine' }
  };

  function partKind(part) {
    if (part === 'head') return 'head';
    return part.indexOf('arm') === 0 ? 'arm' : 'leg';
  }

  function partDefFor(kind) {
    var d = PART_DEF[kind];
    return {
      shape: 'box',
      he: new THREE.Vector3(d.radius * 0.55, d.radius, d.radius * 0.55),
      radius: d.radius,
      mass: d.mass,
      restitution: 0.1,
      friction: 0.85,
      breakable: false,
      hp: 99999,
      frag: null,
      weapon: null,
      firearm: null
    };
  }

  // Let go of whatever is in the hand so the torn piece can be picked up.
  function freeHand() {
    if (!held) { heldType = null; return; }
    if (heldType === 'person') {
      var p = held;
      p.held = false;
      p.heldAnim = false;
      p.thrown = 0.5;
    } else if (heldType === 'dog' || heldType === 'cat') {
      held.held = false;
      held.stagger = 0.4;
      if (held.shadow) held.shadow.visible = true;
    } else if (heldType === 'prop') {
      held.held = false;
      held.vel.set(0, 0, 0);
    }
    held = null;
    heldType = null;
    carryEnd(false);
  }

  // The torn piece goes straight into the hand, then into the bag list.
  function equipPart(res) {
    if (!res || !res.piece || typeof Props === 'undefined') return null;
    var kind = partKind(res.part);
    var mesh = res.piece;
    freeHand();
    var prop = Props.addCustom(kind, partDefFor(kind), mesh);
    prop.pos.copy(mesh.position);
    prop.quat.copy(mesh.quaternion);
    prop.part = true;
    prop.partLabel = PART_DEF[kind].label;
    prop.gory = true;
    prop.drip = 0.25;
    held = prop;
    heldType = 'prop';
    prop.held = true;
    heldTime = 0;
    carryStart('prop');
    var entry = Inventory.add(kind, PART_DEF[kind].label, prop);
    updateHud();
    return entry;
  }

  function handPos() {
    return player.handWorld(tmpV3);
  }

  // H: stow the piece in the bag, or take the next one out.
  function bagCycle() {
    if (!game.started) return;
    if (held && !(heldType === 'prop' && held.part)) freeHand();
    var inHand = heldType === 'prop' && held && held.part ? held : null;
    var curEntry = inHand ? Inventory.entryFor(inHand) : null;
    if (inHand) {
      inHand.held = false;
      Props.park(inHand);
      held = null;
      heldType = null;
      carryEnd(false);
    }
    var rest = [];
    for (var i = 0; i < Inventory.items.length; i++) {
      if (Inventory.items[i] !== curEntry) rest.push(Inventory.items[i]);
    }
    if (!rest.length) {
      say(curEntry ? 'STOWED — NOTHING ELSE IN THE BAG' : 'BAG EMPTY — RIP SOMETHING OFF');
      updateHud();
      return;
    }
    // oldest first, so the bag cycles in the order you collected
    var entry = rest[0];
    var prop = entry.prop;
    if (!prop || !prop.alive) { Inventory.drop(entry); updateHud(); return; }
    Props.unpark(prop, handPos(), prop.quat);
    prop.part = true;
    prop.gory = true;
    prop.held = true;
    held = prop;
    heldType = 'prop';
    heldTime = 0.2;
    carryStart('prop');
    say('OUT OF THE BAG: ' + entry.label.toUpperCase());
    updateHud();
  }

  function carryStart(kind) {
    player.carryTarget = 1;
    player.reachT = 0.18;
    if (kind === 'prop' && held && held.def) {
      player.carryHeavy = Math.max(0, Math.min(1, (held.def.mass || 1) / 30));
    } else if (kind === 'person') {
      player.carryHeavy = 0.85;
    } else if (kind === 'dog') {
      player.carryHeavy = 0.5;
    } else if (kind === 'cat') {
      player.carryHeavy = 0.15;
    } else {
      player.carryHeavy = 0;
    }
  }

  function carryEnd(threw) {
    player.carryTarget = 0;
    if (threw) player.throwT = 0.2;
  }

  function isDog(o) {
    return typeof Dogs !== 'undefined' && Dogs.list.indexOf(o) >= 0;
  }

  function isCat(o) {
    return typeof Cats !== 'undefined' && Cats.list.indexOf(o) >= 0;
  }

  function pickWorld(cx, cy) {
    var objs = Props.pickables().concat(typeof Dogs !== 'undefined' ? Dogs.pickables() : [])
      .concat(typeof Cats !== 'undefined' ? Cats.pickables() : []);
    for (var i = 0; i < people.length; i++) objs.push(people[i].group);
    var hit = World.pick(cx, cy, objs);
    if (!hit) return null;
    var o = hit.object, prop = null, owner = null;
    while (o) {
      if (o.userData && o.userData.prop) { prop = o.userData.prop; break; }
      if (o.userData && o.userData.owner) { owner = o.userData.owner; break; }
      o = o.parent;
    }
    if (prop) return { type: 'prop', prop: prop, point: hit.point, distance: hit.distance };
    if (owner) {
      if (isDog(owner)) return { type: 'dog', dog: owner, point: hit.point, distance: hit.distance };
      if (isCat(owner)) return { type: 'cat', cat: owner, point: hit.point, distance: hit.distance };
      return { type: 'person', person: owner, point: hit.point, distance: hit.distance };
    }
    return null;
  }

  // ---------------------------------------------------------------- grabbing
  function grabProp(prop) {
    held = prop;
    heldType = 'prop';
    heldTime = 0;
    prop.held = true;
    prop.vel.set(0, 0, 0);
    prop.ang.set(0, 0, 0);
    heldPrev.copy(prop.pos);
    if (prop.part && typeof Inventory !== 'undefined' && !Inventory.entryFor(prop)) {
      prop.gory = true;
      Inventory.add(partKind(prop.kind), PART_DEF[prop.kind] ? PART_DEF[prop.kind].label : prop.kind, prop);
    }
    carryStart('prop');
    if (typeof Sfx !== 'undefined' && Sfx.grab) Sfx.grab();
    if (prop.def && prop.def.mass > 20) say('HEAVY — YOU SLOW DOWN');
  }

  function grabPerson(person) {
    if (!person || !person.alive) return;
    held = person;
    heldType = 'person';
    heldTime = 0;
    person.held = true;
    person.vel.set(0, 0, 0);
    person.stagger = 1;
    carryStart('person');
    if (isDog(person)) return;
    Dogs.setTarget(null);
    if (typeof Sfx !== 'undefined' && Sfx.grab) Sfx.grab();
  }

  function grabDog(dog) {
    if (!dog || !dog.alive) return;
    held = dog;
    heldType = 'dog';
    heldTime = 0;
    dog.held = true;
    dog.vel.set(0, 0, 0);
    carryStart('dog');
    if (typeof Sfx !== 'undefined' && Sfx.grab) Sfx.grab();
  }

  function grabCat(cat) {
    if (!cat || !cat.alive) return;
    held = cat;
    heldType = 'cat';
    heldTime = 0;
    cat.held = true;
    cat.vel.set(0, 0, 0);
    carryStart('cat');
    if (cat.shadow) cat.shadow.visible = false;
    if (typeof Sfx !== 'undefined' && Sfx.grab) Sfx.grab();
  }

  function beginGrab(cx, cy) {
    if (!game.started || held) return;
    var hit = pickWorld(cx, cy);
    if (hit && hit.point.distanceTo(player.pos) > 6) hit = null;
    if (!hit) {
      // nothing under the cursor: take whatever is close in front of the camera
      var f = World.forward(tmpV);
      var best = null, bestD = 3.2;
      for (var i = 0; i < people.length; i++) {
        var pp = people[i];
        if (!pp.alive) continue;
        var dx = pp.pos.x - player.pos.x, dz = pp.pos.z - player.pos.z;
        var d = Math.hypot(dx, dz);
        if (d < bestD && (dx * f.x + dz * f.z) / (d || 1) > 0.4) { best = { type: 'person', person: pp }; bestD = d; }
      }
      if (!best) {
        var props = Props.pickables();
        for (var j = 0; j < props.length; j++) {
          var pr = props[j].userData.prop;
          if (!pr || !pr.alive) continue;
          var adx = pr.pos.x - player.pos.x, adz = pr.pos.z - player.pos.z;
          var ad = Math.hypot(adx, adz);
          if (ad < bestD && (adx * f.x + adz * f.z) / (ad || 1) > 0.4) { best = { type: 'prop', prop: pr }; bestD = ad; }
        }
      }
      hit = best;
    }
    if (!hit) return;
    if (hit.type === 'prop') grabProp(hit.prop);
    else if (hit.type === 'person') grabPerson(hit.person);
    else if (hit.type === 'dog') grabDog(hit.dog);
    else if (hit.type === 'cat') grabCat(hit.cat);
    updateHud();
  }

  function throwPower() {
    return 6 + Math.min(1, heldTime / 0.9) * 10;
  }

  function releaseThrow() {
    if (!held) return;
    var f = fwd(tmpV);
    if (heldType === 'prop') {
      var p = held;
      p.held = false;
      p.vel.set(p.vel.x * 0.5 + f.x * throwPower(), 2.2 + p.vel.y * 0.2, p.vel.z * 0.5 + f.z * throwPower());
      if (p.part) Inventory.forget(p);
      p.ang.set((Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6, (Math.random() - 0.5) * 6);
    } else if (heldType === 'person') {
      var per = held;
      per.held = false;
      per.heldAnim = false;
      per.thrown = 1.4;
      per.vel.set(f.x * throwPower() * 0.7, 3.4, f.z * throwPower() * 0.7);
      per.spin += (Math.random() - 0.5) * 6;
      per.stagger = 0.6;
    } else if (heldType === 'cat') {
      var ct = held;
      ct.held = false;
      if (ct.shadow) ct.shadow.visible = true;
      ct.vel.set(f.x * throwPower() * 0.9, 3.4, f.z * throwPower() * 0.9);
      ct.fleeT = 6;
    } else if (heldType === 'dog') {
      var d = held;
      d.held = false;
      d.vel.set(f.x * throwPower() * 0.8, 3, f.z * throwPower() * 0.8);
      d.stagger = 0.8;
      d.barkT = 1;
    }
    if (typeof Sfx !== 'undefined' && Sfx.throw) Sfx.throw();
    carryEnd(true);
    held = null;
    heldType = null;
    updateHud();
  }

  function dropHeld() {
    if (!held) return;
    if (heldType === 'prop') {
      held.held = false;
      held.vel.set(0, 0, 0);
      if (held.part) Inventory.forget(held);
    }
    else if (heldType === 'person') { held.held = false; held.heldAnim = false; held.thrown = 0.6; }
    else if (heldType === 'dog') { held.held = false; }
    else if (heldType === 'cat') { held.held = false; if (held.shadow) held.shadow.visible = true; }
    carryEnd(false);
    held = null;
    heldType = null;
    updateHud();
  }

  // ---------------------------------------------------------------- damage
  function bloodAt(point, amount) {
    if (typeof Gore === 'undefined') return;
    Gore.splat(point, amount || 1);
    Gore.burst(point, tmpV2.set(0, 1, 0), 8 + amount * 6);
    if (typeof FX !== 'undefined') FX.burst(point, { count: 14, speed: 6, color: 0x9c1414, size: 0.1 });
  }

  function killPerson(person) {
    person.remove();
    var idx = people.indexOf(person);
    if (idx >= 0) people.splice(idx, 1);
    var r = person.ragdoll || (person.die && person.die());
    if (r) ragdolls.push({ ragdoll: r, age: 0 });
    person.counted = true;
    game.ko++;
    if (held === person) { held = null; heldType = null; carryEnd(false); }
    if (typeof Sfx !== 'undefined' && Sfx.ko) Sfx.ko();
    World.shake(0.35);
    updateHud();
  }

  function hurtPerson(person, dmg, force, point, sharp) {
    if (!person || !person.alive) return;
    var lethal = person.takeHit(dmg, player.pos, force, dmg / 10);
    bloodAt(point || person.center(tmpV2).clone(), sharp ? 1.4 : 0.9);
    if (typeof Sfx !== 'undefined') Sfx.hit(Math.min(2, dmg / 12));
    World.shake(Math.min(0.5, dmg / 60));
    if (lethal) killPerson(person);
  }

  function personOf(obj) {
    var o = obj;
    while (o) {
      if (o.userData && o.userData.owner && o.userData.owner.parts) return o.userData.owner;
      o = o.parent;
    }
    return null;
  }

  function partOf(obj) {
    var o = obj;
    while (o) {
      if (o.userData && o.userData.part) return o.userData.part;
      o = o.parent;
    }
    return null;
  }

  // Point at a limb (or use the screen centre on touch) and tear it off with X.
  function ripAt(clientX, clientY, force) {
    if (!game.started || typeof Dismember === 'undefined') return false;
    if (!clientX && !clientY) {
      var r0 = canvas.getBoundingClientRect();
      clientX = r0.left + r0.width / 2;
      clientY = r0.top + r0.height / 2;
    }
    if (heldType === 'person' && held && held.alive) {
      // aim at the head, an arm or a leg; fall back to the part nearest the cursor
      var hg = held.group;
      var hHit = hg ? World.pick(clientX, clientY, [hg]) : null;
      var aimed = force || (hHit ? partOf(hHit.object) : null);
      if (!aimed || (held.lost && held.lost[aimed])) aimed = nearestPartToCursor(held, clientX, clientY);
      if (!aimed) { say('NOTHING LEFT TO RIP'); return false; }
      return ripPart(held, aimed);
    }
    var groups = [];
    for (var i = 0; i < people.length; i++) if (people[i].alive) groups.push(people[i].group);
    var hit = groups.length ? World.pick(clientX, clientY, groups) : null;
    if (!hit) { say('NOTHING TO RIP'); return false; }
    var person = personOf(hit.object);
    var dist = person ? Math.hypot(person.pos.x - player.pos.x, person.pos.z - player.pos.z) : 99;
    if (!person || dist > 3.4) { say('TOO FAR TO RIP'); return false; }
    var part = partOf(hit.object);
    if (!part) { say('AIM AT A HEAD, ARM OR LEG'); return false; }
    if (person.lost && person.lost[part]) { say('ALREADY TORN OFF'); return false; }
    return ripPart(person, part);
  }

  // When the ray slips between a held arm and the head, take the part whose
  // middle is nearest to the cursor on screen.
  function nearestPartToCursor(person, cx, cy) {
    var order = ['head', 'armL', 'armR', 'legL', 'legR'];
    var rect = canvas.getBoundingClientRect();
    var best = null, bestD = 260;
    var v = new THREE.Vector3();
    for (var i = 0; i < order.length; i++) {
      var name = order[i];
      if (person.lost && person.lost[name]) continue;
      var part = name === 'head' ? person.parts.head : person.parts[name];
      if (!part) continue;
      part.getWorldPosition(v);
      v.project(World.camera);
      if (v.z > 1) continue;
      var sx = rect.left + (v.x * 0.5 + 0.5) * rect.width;
      var sy = rect.top + (-v.y * 0.5 + 0.5) * rect.height;
      var d = Math.hypot(sx - cx, sy - cy);
      if (d < bestD) { bestD = d; best = name; }
    }
    if (!best) best = nextMissingPart(person);
    return best;
  }

  function nextMissingPart(person) {
    var order = ['armL', 'armR', 'legL', 'legR', 'head'];
    for (var i = 0; i < order.length; i++) {
      if (!person.lost || !person.lost[order[i]]) return order[i];
    }
    return null;
  }

  function ripPart(person, part) {
    var f = fwd(tmpV);
    // let go first, so the body drops to the ground instead of hanging mid-air
    if (heldType === 'person' && held === person) freeHand();
    var res = Dismember.rip(person, part, { x: f.x, z: f.z }, { hand: true });
    if (!res) { say('NOTHING LEFT TO RIP'); return false; }
    game.ripped = (game.ripped || 0) + 1;
    if (typeof Sfx !== 'undefined' && Sfx.hit) Sfx.hit(2);
    World.shake(0.42);
    if (part === 'head') {
      killPerson(person);
      // the corpse keeps a short stump; the rest of the spine hangs from the head
      if (person.ragdoll) Dismember.attachSpine(person.ragdoll, 4);
    } else if (person.hp <= 0) {
      killPerson(person);
    }
    var entry = equipPart(res);
    if (part === 'head') {
      say(entry ? 'HEAD AND SPINE TORN OFF — IN YOUR HAND' : 'HEAD TORN OFF');
    } else if (entry) {
      say((part.indexOf('arm') === 0 ? 'ARM' : 'LEG') + ' TORN OFF — IN YOUR HAND · H TO STOW');
    } else {
      say(part.indexOf('arm') === 0 ? 'ARM TORN OFF' : 'LEG TORN OFF');
    }
    updateHud();
    return true;
  }

  function meleeSweep(reach, dmg, knock, sharp) {
    var f = fwd(tmpV);
    var hit = false;
    var i;
    for (i = people.length - 1; i >= 0; i--) {
      var person = people[i];
      if (!person.alive || person === held) continue;
      var c = person.center(tmpV2);
      var dx = c.x - player.pos.x, dz = c.z - player.pos.z;
      var d = Math.hypot(dx, dz);
      if (d > reach + person.radius || Math.abs(c.y - 1.0) > 1.9) continue;
      if ((dx * f.x + dz * f.z) / (d || 1) < 0.25) continue;
      hurtPerson(person, dmg, knock, c.clone(), sharp);
      hit = true;
    }
    if (typeof Dogs !== 'undefined') {
      for (i = Dogs.list.length - 1; i >= 0; i--) {
        var dog = Dogs.list[i];
        if (!dog.alive || dog === held) continue;
        var ddx = dog.pos.x - player.pos.x, ddz = dog.pos.z - player.pos.z;
        var dd = Math.hypot(ddx, ddz);
        if (dd > reach + 0.6) continue;
        if ((ddx * f.x + ddz * f.z) / (dd || 1) < 0.2) continue;
        dog.hit(player.pos, knock);
        bloodAt(dog.center(tmpV2).clone(), 0.5);
        hit = true;
      }
    }
    var props = Props.pickables();
    for (i = 0; i < props.length; i++) {
      var prop = props[i].userData.prop;
      if (!prop || !prop.alive || prop === held) continue;
      var px = prop.pos.x - player.pos.x, pz = prop.pos.z - player.pos.z;
      var pd = Math.hypot(px, pz);
      if (pd > reach + prop.radius) continue;
      if ((px * f.x + pz * f.z) / (pd || 1) < 0.1) continue;
      prop.vel.x += f.x * knock * 0.6;
      prop.vel.z += f.z * knock * 0.6;
      prop.vel.y += 1.5;
      prop.sleep = 0;
      if (Props.hurt(prop, dmg * (sharp ? 1.8 : 1.2), prop.pos)) {
        game.broken++;
        updateHud();
        say('SMASHED');
      }
      hit = true;
    }
    return hit;
  }

  // ---------------------------------------------------------------- attacks
  function aimFromCamera() {
    var dir = new THREE.Vector3();
    World.camera.getWorldDirection(dir);
    if (Math.hypot(dir.x, dir.z) > 0.1) player.yaw = Math.atan2(dir.x, dir.z);
  }

  function fireGun(prop) {
    prop.cd = prop.cd || 0;
    if (prop.cd > 0) return;
    prop.cd = prop.firearm.cd || 0.55;
    var dir = new THREE.Vector3();
    World.camera.getWorldDirection(dir);
    dir.y = 0;
    if (dir.lengthSq() < 1e-4) fwd(dir);
    dir.normalize();
    var from = player.pos.clone();
    from.y = 1.35;
    var target = null, bestT = 45, bestPoint = null;
    var i;
    var cands = people.slice();
    if (typeof Dogs !== 'undefined') cands = cands.concat(Dogs.list);
    for (i = 0; i < cands.length; i++) {
      var c = cands[i];
      if (!c.alive || c === held) continue;
      var cp = c.center ? c.center(new THREE.Vector3()) : c.pos.clone();
      var v = cp.clone().sub(from);
      var t = v.dot(dir);
      if (t < 0.5 || t > bestT) continue;
      var perp = v.clone().addScaledVector(dir, -t).length();
      if (perp > 0.85) continue;
      target = c; bestT = t; bestPoint = cp;
    }
    var muzzle = handPoint(new THREE.Vector3());
    muzzle.y += 0.16;
    var end = bestPoint ? bestPoint.clone() : from.clone().addScaledVector(dir, 40);
    if (typeof Gore !== 'undefined') Gore.tracer(muzzle, end);
    if (typeof Sfx !== 'undefined' && Sfx.gun) Sfx.gun();
    World.shake(0.32);
    if (target) {
      if (isDog(target)) {
        target.hit(player.pos, 24);
        bloodAt(end, 0.6);
      } else {
        hurtPerson(target, prop.firearm.dmg, 18, end, true);
      }
    }
    var k = PropKickNear(end);
    if (k) { game.broken++; updateHud(); }
  }

  // bullets knocking loose props about
  function PropKickNear(point) {
    var props = Props.pickables();
    for (var i = 0; i < props.length; i++) {
      var p = props[i].userData.prop;
      if (!p || !p.alive || p === held) continue;
      if (p.pos.distanceTo(point) > 0.7) continue;
      p.vel.y += 4; p.vel.x += 2; p.sleep = 0;
      return Props.hurt(p, 30, p.pos);
    }
    return false;
  }

  function swingHeld() {
    if (!held) return;
    if (!player.tryAttack('swing')) return;
    var def = held.weapon || null;
    var reach = def ? def.reach : 1.8 + held.radius * 1.4;
    var dmg = def ? def.dmg : Math.min(46, 8 + (held.def ? held.def.mass : 6) * 1.1);
    var knock = def ? def.knock : 10 + (held.def ? held.def.mass : 6);
    var sharp = !!(def && def.type === 'sharp');
    if (typeof Sfx !== 'undefined' && Sfx.whiff) Sfx.whiff();
    held.swingT = 0.3;
    heldTime = Math.max(heldTime, 0.2);
    var hit = meleeSweep(reach, dmg, knock, sharp);
    if (hit && typeof Sfx !== 'undefined' && Sfx.punch) Sfx.punch(dmg > 25);
    if (heldType === 'person' && held.spin !== undefined) held.spin += 2.4;
  }

  function actionAttack() {
    if (!game.started) return;
    aimFromCamera();
    if (heldType === 'prop' && held) {
      if (held.firearm) fireGun(held);
      else swingHeld();
      return;
    }
    if (heldType === 'person' || heldType === 'dog') {
      swingHeld();
      return;
    }
    if (player.tryAttack('punch')) {
      if (typeof Sfx !== 'undefined' && Sfx.whiff) Sfx.whiff();
      var hit = meleeSweep(1.95, 16, 15, false);
      if (hit && typeof Sfx !== 'undefined' && Sfx.punch) Sfx.punch(false);
    }
  }

  function actionKick() {
    if (!game.started) return;
    aimFromCamera();
    if (player.tryAttack('kick')) {
      if (typeof Sfx !== 'undefined' && Sfx.whiff) Sfx.whiff();
      var hit = meleeSweep(2.3, 27, 27, false);
      if (hit && typeof Sfx !== 'undefined' && Sfx.punch) Sfx.punch(true);
    }
  }

  function slamHeld() {
    if (!game.started) return;
    if (!held) { say('NOTHING TO SLAM'); return; }
    var type = heldType;
    var victim = held;
    var f = fwd(tmpV);
    held = null;
    heldType = null;
    carryEnd(true);
    if (type === 'person') {
      victim.held = false;
      victim.heldAnim = false;
      victim.thrown = 1.8;
      victim.pos.set(player.pos.x + f.x * 1.15, 0.7, player.pos.z + f.z * 1.15);
      victim.vel.set(f.x * 5, -18, f.z * 5);
      victim.spin += 3;
      var lethal = victim.takeHit(48, player.pos, 28, 3.5);
      bloodAt(victim.center(tmpV2).clone(), 1.6);
      if (lethal) killPerson(victim);
    } else if (type === 'prop') {
      victim.held = false;
      victim.pos.set(player.pos.x + f.x * 1.3, 0.55, player.pos.z + f.z * 1.3);
      victim.vel.set(f.x * 2, -16, f.z * 2);
      victim.ang.set(4, 2, 3);
      victim.sleep = 0;
      if (Props.hurt(victim, 55, victim.pos)) { game.broken++; updateHud(); }
    } else if (type === 'dog') {
      victim.held = false;
      victim.pos.set(player.pos.x + f.x * 1.2, 0.5, player.pos.z + f.z * 1.2);
      victim.vel.set(f.x * 3, -12, f.z * 3);
      victim.hit(player.pos, 26);
    } else if (type === 'cat') {
      victim.held = false;
      if (victim.shadow) victim.shadow.visible = true;
      victim.pos.set(player.pos.x + f.x * 1.1, 0.4, player.pos.z + f.z * 1.1);
      victim.vel.set(f.x * 3, -10, f.z * 3);
      victim.hit(player.pos, 20);
    }
    if (typeof Sfx !== 'undefined' && Sfx.slam) Sfx.slam();
    World.shake(0.55);
    if (typeof FX !== 'undefined') FX.dust(tmpV2.copy(victim.pos).setY(0.15), 0.9);
    updateHud();
  }

  function commandDogs(cx, cy) {
    var hit = pickWorld(cx, cy);
    if (!hit) return false;
    if (hit.type === 'person') {
      Dogs.setTarget(hit.person);
      say('DOGS · TARGET LOCKED');
      if (typeof Sfx !== 'undefined' && Sfx.ui) Sfx.ui();
      return true;
    }
    if (hit.type === 'dog') {
      Dogs.setTarget(null);
      say('DOGS · CALLED OFF');
      return true;
    }
    return false;
  }

  // ---------------------------------------------------------------- social
  function nearestEntity(maxDist, filter) {
    var best = null, bd = maxDist;
    var list = people.slice();
    if (typeof Dogs !== 'undefined') list = list.concat(Dogs.list);
    if (typeof Cats !== 'undefined') list = list.concat(Cats.list);
    for (var i = 0; i < list.length; i++) {
      var e = list[i];
      if (!e || !e.alive || e.held) continue;
      if (filter && !filter(e)) continue;
      var d = Math.hypot(e.pos.x - player.pos.x, e.pos.z - player.pos.z);
      if (d < bd) { bd = d; best = e; }
    }
    return best;
  }

  function talkNearest() {
    if (!game.started || typeof Talk === 'undefined') return null;
    var e = nearestEntity(3.6);
    if (!e) { say('NOBODY CLOSE ENOUGH'); return null; }
    if (e.kind !== 'cat' && e.kind !== 'dog' && !e.zombie) {
      e.yaw = Math.atan2(player.pos.x - e.pos.x, player.pos.z - e.pos.z);
    }
    var r = Talk.talkTo(e);
    if (typeof Sfx !== 'undefined' && Sfx.ui) Sfx.ui();
    updateHud();
    return r;
  }

  function standUpNearest() {
    if (!game.started) return null;
    var e = nearestEntity(3.4, function (x) { return x.downed > 0; });
    if (!e) { say('NOBODY IS DOWN'); return null; }
    e.standUp();
    if (typeof Talk !== 'undefined') Talk.say(e, 'Thanks, boss. I can stand.', 2.6);
    if (typeof Sfx !== 'undefined' && Sfx.ui) Sfx.ui();
    say('HELPED THEM UP');
    updateHud();
    return e;
  }

  function bandageNearest() {
    if (!game.started) return null;
    var prop = (heldType === 'prop' && held && held.def && held.def.bandage) ? held : null;
    if (!prop) {
      for (var i = 0; i < Props.list.length; i++) {
        var pr = Props.list[i];
        if (pr.def && pr.def.bandage && !pr.held &&
          Math.hypot(pr.pos.x - player.pos.x, pr.pos.z - player.pos.z) < 2.8) { prop = pr; break; }
      }
    }
    if (!prop) { say('NO BAND-AID — SPAWN ONE'); return null; }
    var target = nearestEntity(3.2, function (x) {
      return x.alive && !x.zombie && x.kind !== 'dummy' && x.kind !== 'cat' && x.kind !== 'dog' &&
        (x.hp < x.maxHp - 0.5 || x.downed > 0);
    });
    if (!target) { say('NOBODY HURT NEARBY'); return null; }
    var healed = target.heal(prop.def.bandage.heals);
    target.fear = 0;
    prop.def.bandage.uses = (prop.def.bandage.uses || 1) - 1;
    if (typeof Talk !== 'undefined') {
      Talk.say(target, healed > 0.5 ? 'Ahh... better already.' : 'I am fine, boss.', 2.8);
    }
    if (typeof FX !== 'undefined') FX.ring(target.center ? target.center(new THREE.Vector3()) : target.pos.clone(), 0x6dff9a, 0.9);
    if (prop.def.bandage.uses <= 0) {
      if (held === prop) { held = null; heldType = null; carryEnd(false); }
      Props.remove(prop);
    }
    say('BAND-AID · +' + Math.round(healed) + ' HP');
    if (typeof Sfx !== 'undefined' && Sfx.ui) Sfx.ui();
    updateHud();
    return target;
  }

  function setMap(id) {
    if (!game.started || !World.setMap) return null;
    if (World.mapId === id) { say('ALREADY ON THIS MAP'); return null; }
    dropHeld();
    var info = World.setMap(id);
    Props.bounds = World.bounds;
    Props.clear();
    if (typeof Inventory !== 'undefined') Inventory.clear();
    if (typeof Dogs !== 'undefined') Dogs.clear();
    if (typeof Cats !== 'undefined') Cats.clear();
    if (typeof Talk !== 'undefined') Talk.clear();
    seedProps();
    var sd = spawnPoint(3.0);
    spawnDog(sd.x, sd.z);
    if (typeof Cats !== 'undefined') {
      Cats.spawn(sd.x + 1.1, sd.z + 0.7);
      Cats.spawn(sd.x - 1.0, sd.z + 1.2);
    }
    for (var i = 0; i < people.length; i++) {
      var p = people[i];
      p.pos.x = Math.max(-World.bounds.x + 1.2, Math.min(World.bounds.x - 1.2, p.pos.x));
      p.pos.z = Math.max(-World.bounds.z + 1.2, Math.min(World.bounds.z - 1.2, p.pos.z));
      if (p.downed > 0) p.standUp();
    }
    player.pos.set(World.spawn.x, 0, World.spawn.z + 2);
    player.vel.set(0, 0, 0);
    player.yaw = Math.PI;
    World.cam.yaw = player.yaw + Math.PI;
    World.updateCamera(0.016, player.pos, true);
    var btns = menubar.querySelectorAll('[data-map]');
    for (var b = 0; b < btns.length; b++) {
      btns[b].classList.toggle('active', btns[b].getAttribute('data-map') === id);
    }
    say('MAP · ' + (info && info.name ? info.name.toUpperCase() : String(id).toUpperCase()));
    if (typeof Sfx !== 'undefined' && Sfx.ui) Sfx.ui();
    updateHud();
    return info;
  }

  // ---------------------------------------------------------------- per-frame
  var moveV = new THREE.Vector3();
  var handV = new THREE.Vector3();
  var stick = { active: false, dx: 0, dz: 0 };
  var attackT = 0;

  function angleLerp(a, b, t) {
    var d = ((b - a + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    return a + d * Math.min(1, t);
  }

  function updateHeld(dt) {
    if (!held) return;
    heldTime += dt;
    handPoint(handV);
    if (heldType === 'prop') {
      var p = held;
      var prevX = p.pos.x, prevY = p.pos.y, prevZ = p.pos.z;
      var k = Math.min(1, 18 * dt);
      p.pos.x += (handV.x - p.pos.x) * k;
      p.pos.y += (handV.y - p.pos.y) * k;
      p.pos.z += (handV.z - p.pos.z) * k;
      if (dt > 0) p.vel.set((p.pos.x - prevX) / dt, (p.pos.y - prevY) / dt, (p.pos.z - prevZ) / dt);
      var swingA = 0;
      if (p.swingT > 0) {
        p.swingT -= dt;
        var s = 1 - Math.max(0, p.swingT) / 0.3;
        swingA = -1.5 * Math.sin(s * Math.PI);
      }
      tmpE.set(swingA * 0.5, player.yaw - Math.PI / 2, swingA);
      p.quat.setFromEuler(tmpE);
      p.mesh.position.copy(p.pos);
      p.mesh.quaternion.copy(p.quat);
      if (p.gory) {
        p.drip = (p.drip === undefined ? 0.2 : p.drip) - dt;
        if (p.drip <= 0) {
          p.drip = 0.32 + Math.random() * 0.5;
          if (typeof Gore !== 'undefined') {
            Gore.splat(tmpV3.set(p.pos.x + (Math.random() - 0.5) * 0.6, 0.03,
              p.pos.z + (Math.random() - 0.5) * 0.6), 0.28 + Math.random() * 0.18);
          }
        }
      }
      if (p.cd > 0) p.cd = Math.max(0, p.cd - dt);
    } else {
      var v = held;
      v.pos.x += (handV.x - v.pos.x) * Math.min(1, 12 * dt);
      v.pos.z += (handV.z - v.pos.z) * Math.min(1, 12 * dt);
      v.pos.y += (0.95 + Math.sin(game.time * 5) * 0.06 - v.pos.y) * Math.min(1, 12 * dt);
      v.vel.set(0, 0, 0);
      v.group.position.copy(v.pos);
      v.group.rotation.set(0.3, player.yaw, heldType === 'dog' ? 0 : 0.25);
    }
  }

  function propHitChar(prop, speed) {
    var dmg = Math.min(70, speed * (prop.def ? prop.def.mass : 5) * 0.16);
    if (dmg < 6) return;
    var i;
    for (i = people.length - 1; i >= 0; i--) {
      var person = people[i];
      if (!person.alive) continue;
      var dx = person.pos.x - prop.pos.x, dz = person.pos.z - prop.pos.z;
      if (Math.hypot(dx, dz) > 0.6 + person.radius) continue;
      if (prop.pos.y > 2.1) continue;
      var pt = person.center(new THREE.Vector3());
      hurtPerson(person, dmg, Math.min(30, speed * 1.2), pt, !!prop.weapon);
      prop.vel.multiplyScalar(0.35);
      if (Props.hurt(prop, dmg * 0.6, prop.pos)) { game.broken++; updateHud(); }
      break;
    }
    if (typeof Dogs !== 'undefined') {
      for (i = 0; i < Dogs.list.length; i++) {
        var dog = Dogs.list[i];
        if (!dog.alive) continue;
        if (Math.hypot(dog.pos.x - prop.pos.x, dog.pos.z - prop.pos.z) > 0.9) continue;
        if (prop.pos.y > 1.4) continue;
        dog.hit(prop.pos, 10);
        prop.vel.multiplyScalar(0.4);
        break;
      }
    }
  }

  function separateFromProps() {
    for (var i = 0; i < Props.list.length; i++) {
      var p = Props.list[i];
      if (!p.alive || p.held || p.pos.y > 1.9) continue;
      var dx = player.pos.x - p.pos.x, dz = player.pos.z - p.pos.z;
      var min = 0.42 + p.radius * 0.75;
      var d = Math.hypot(dx, dz);
      if (d > min || d < 0.0001) continue;
      var push = (min - d) * 0.6;
      player.pos.x += (dx / d) * push;
      player.pos.z += (dz / d) * push;
      if (p.def.mass < 30) {
        p.pos.x -= (dx / d) * push * 0.25;
        p.pos.z -= (dz / d) * push * 0.25;
        // nudge, never launch: a light prop only ever gains up to 1.2 m/s from a body
        var slow = 1.2 - Math.min(1.2, Math.hypot(p.vel.x, p.vel.z));
        if (slow > 0) {
          p.vel.x -= (dx / d) * slow;
          p.vel.z -= (dz / d) * slow;
        }
        p.sleep = 0;
      }
    }
  }

  function update(dt) {
    game.time += dt;
    if (!player) return;
    if (!game.started) {
      World.updateCamera(dt, player.pos);
      return;
    }
    var ix = 0, iz = 0;
    if (keys['KeyW'] || keys['ArrowUp']) iz += 1;
    if (keys['KeyS'] || keys['ArrowDown']) iz -= 1;
    if (keys['KeyA'] || keys['ArrowLeft']) ix -= 1;
    if (keys['KeyD'] || keys['ArrowRight']) ix += 1;
    if (stick.active) { ix += stick.dx; iz += stick.dz; }

    var cy = World.cam.yaw;
    moveV.set(-Math.sin(cy) * iz + Math.cos(cy) * ix, 0, -Math.cos(cy) * iz - Math.sin(cy) * ix);
    if (moveV.lengthSq() > 1) moveV.normalize();
    var heft = (held && heldType === 'prop' && held.def && held.def.mass > 20) ? 0.5 : 1;
    moveV.multiplyScalar(heft);
    var sprint = (keys['ShiftLeft'] || keys['ShiftRight']) && heft === 1;
    var wantJump = !!keys['Space'] || !!player.jumpWanted;
    player.jumpWanted = false;
    player.invuln = Math.max(0, (player.invuln || 0) - dt);
    // slow recovery once the fight has moved on
    if (player.hp < player.maxHp && game.time - (player.hurtAt === undefined ? -99 : player.hurtAt) > 4) {
      player.hp = Math.min(player.maxHp, player.hp + dt * 1.8);
    }
    player.update(dt, moveV, wantJump, sprint, World.bounds);
    separateFromProps();

    updateHeld(dt);

    attackT = Math.max(0, attackT - dt);
    manualCamT = Math.max(0, manualCamT - dt);
    if (manualCamT <= 0 && attackT <= 0 && (ix !== 0 || iz !== 0)) {
      World.cam.yaw = angleLerp(World.cam.yaw, player.yaw + Math.PI, 1.8 * dt);
    }
    World.updateCamera(dt, player.pos);

    var actors = people.concat([player]);
    if (typeof Dogs !== 'undefined') actors = actors.concat(Dogs.list);
    var ctx = {
      bounds: World.bounds,
      player: player,
      dogs: typeof Dogs !== 'undefined' ? Dogs.list : [],
      targets: actors,
      settings: typeof Settings !== 'undefined' ? Settings : { fightBack: false, infect: false },
      npcHit: npcHit,
      zombieHit: function (zombie, target) {
        if (!target || !target.alive) return;
        if (target === player) {
          player.stamina = Math.max(0, player.stamina - 0.16);
          World.shake(0.26);
          if (typeof Sfx !== 'undefined' && Sfx.hurt) Sfx.hurt();
          say('A ZOMBIE GOT YOU');
          return;
        }
        if (typeof target.takeHit !== 'function') return;
        var pt = target.center ? target.center(new THREE.Vector3()) : target.pos.clone();
        bloodAt(pt, 0.5);
        var infectOn = !!(ctx.settings && ctx.settings.infect);
        var biting = infectOn && target.kind !== 'dog' && target.kind !== 'cat';
        var lethal = target.takeHit(9, zombie.pos, 6, 0.7);
        if (biting && (lethal || (target.hp < 34 && Math.random() < 0.3))) {
          if (target.infect && target.infect()) {
            game.infected++;
            var bp = target.center ? target.center(new THREE.Vector3()) : target.pos.clone();
            bloodAt(bp, 1.1);
            if (typeof Sfx !== 'undefined' && Sfx.hurt) Sfx.hurt();
            say('INFECTED — THE HORDE GROWS');
            updateHud();
          }
          return;
        }
        if (lethal) {
          if (isDog(target) || isCat(target)) {
            target.alive = false;
            target.group.visible = false;
            if (target.shadow) target.shadow.visible = false;
          } else killPerson(target);
        }
      }
    };
    var i;
    for (i = people.length - 1; i >= 0; i--) {
      var person = people[i];
      if (!person.alive) {
        // deaths from thrown/ground impact happen inside updatePhysics, not killPerson
        if (!person.counted) {
          person.counted = true;
          game.ko++;
          if (person.ragdoll) ragdolls.push({ ragdoll: person.ragdoll, age: 0 });
          if (held === person) { held = null; heldType = null; carryEnd(false); }
          if (typeof Sfx !== 'undefined' && Sfx.ko) Sfx.ko();
          updateHud();
        }
        if (person.group.parent) person.remove();
        people.splice(i, 1);
        continue;
      }
      person.update(dt, ctx);
    }

    if (typeof Dogs !== 'undefined') {
      Dogs.update(dt, {
        player: player,
        bounds: World.bounds,
        bite: function (dog, target) {
          if (!target || !target.alive) return;
          var pt = target.center ? target.center(new THREE.Vector3()) : target.pos.clone();
          bloodAt(pt, 0.6);
          if (typeof Sfx !== 'undefined' && Sfx.hurt) Sfx.hurt();
          var lethal = target.takeHit(7, dog.pos, 7, 0.8);
          target.fear = 6;
          if (lethal) {
            if (isDog(target)) { target.alive = false; target.group.visible = false; }
            else killPerson(target);
          }
        }
      });
    }

    if (typeof Cats !== 'undefined') {
      Cats.update(dt, { player: player, bounds: World.bounds });
    }

    if (typeof Talk !== 'undefined') Talk.update(dt);

    Props.step(dt, { hitChar: propHitChar });

    for (i = ragdolls.length - 1; i >= 0; i--) {
      var entry = ragdolls[i];
      entry.age += dt;
      entry.ragdoll.step(dt, World.bounds);
      entry.ragdoll.sync();
      if (entry.age > 11) {
        var fade = 1 - (entry.age - 11) / 3;
        entry.ragdoll.setOpacity(Math.max(0, fade));
        if (entry.age > 14) {
          entry.ragdoll.dispose();
          ragdolls.splice(i, 1);
        }
      }
    }

    if (typeof Dismember !== 'undefined') Dismember.update(dt, World.bounds);
    if (typeof Gore !== 'undefined') Gore.update(dt);
    if (typeof FX !== 'undefined') FX.update(dt);
    if (bannerT > 0) {
      bannerT -= dt;
      if (bannerT <= 0) banner.classList.remove('show');
    }
    updateHud();
  }

  // ---------------------------------------------------------------- input
  function onKey(e, down) {
    if (!e.code) return;
    if (e.code === 'Space' || e.code.indexOf('Arrow') === 0) e.preventDefault();
    keys[e.code] = down;
    if (!down) return;
    if (!game.started) return;
    if (e.code === 'KeyF') slamHeld();
    else if (e.code === 'KeyT') talkNearest();
    else if (e.code === 'KeyR') standUpNearest();
    else if (e.code === 'KeyB') bandageNearest();
    else if (e.code === 'KeyG') dropHeld();
    else if (e.code === 'KeyK') actionKick();
    else if (e.code === 'KeyV') doBackflip();
    else if (e.code === 'KeyX') ripAt(aimX, aimY);
    else if (e.code === 'KeyH') bagCycle();
    else if (e.code === 'KeyQ') { World.orbit(-0.16, 0); manualCamT = 1.2; }
    else if (e.code === 'KeyE') { World.orbit(0.16, 0); manualCamT = 1.2; }
    else if (e.code === 'KeyM') { if (typeof Sfx !== 'undefined') Sfx.toggle(); }
  }

  window.addEventListener('keydown', function (e) { onKey(e, true); });
  window.addEventListener('keyup', function (e) { onKey(e, false); });
  window.addEventListener('blur', function () { keys = {}; stick.active = false; });

  canvas.addEventListener('contextmenu', function (e) { e.preventDefault(); });

  canvas.addEventListener('pointermove', function (e) {
    aimX = e.clientX;
    aimY = e.clientY;
  });

  canvas.addEventListener('pointerdown', function (e) {
    if (!game.started) return;
    if (e.button === 2) {
      beginGrab(e.clientX, e.clientY);
      e.preventDefault();
      return;
    }
    if (e.button === 1) { e.preventDefault(); return; }
    if (e.button === 0) {
      if (e.pointerType !== 'touch') {
        commandDogs(e.clientX, e.clientY);
      }
      actionAttack();
      attackT = 1.2;
    }
  });

  window.addEventListener('pointerup', function (e) {
    if (e.button === 2) releaseThrow();
  });

  // drag with the left button while the pointer is over empty space still aims;
  // the wheel and Q/E orbit the camera.
  canvas.addEventListener('wheel', function (e) {
    if (!game.started) return;
    World.zoom(e.deltaY > 0 ? 0.6 : -0.6);
    e.preventDefault();
  }, { passive: false });

  // ---------------------------------------------------------------- touch
  function bindTouch() {
    if (!isCoarse) return;
    touchUI.classList.remove('hidden');
    var zone = document.getElementById('stick-zone');
    var knob = document.getElementById('stick-knob');
    var touchId = null;
    var cx = 0, cy = 0;
    function setStick(ev) {
      var dx = ev.clientX - cx, dz = ev.clientY - cy;
      var r = 52;
      var m = Math.hypot(dx, dz);
      if (m > r) { dx = (dx / m) * r; dz = (dz / m) * r; m = r; }
      knob.style.transform = 'translate(' + dx + 'px,' + dz + 'px)';
      stick.active = true;
      stick.dx = dx / r;
      stick.dz = -dz / r;
    }
    zone.addEventListener('pointerdown', function (ev) {
      touchId = ev.pointerId;
      var rect = zone.getBoundingClientRect();
      cx = rect.left + rect.width / 2;
      cy = rect.top + rect.height / 2;
      zone.setPointerCapture(ev.pointerId);
      setStick(ev);
      ev.preventDefault();
    });
    zone.addEventListener('pointermove', function (ev) {
      if (touchId !== ev.pointerId) return;
      setStick(ev);
    });
    function endStick(ev) {
      if (touchId !== ev.pointerId) return;
      touchId = null;
      stick.active = false;
      stick.dx = 0; stick.dz = 0;
      knob.style.transform = '';
    }
    zone.addEventListener('pointerup', endStick);
    zone.addEventListener('pointercancel', endStick);

    var sceneRect = function () { return canvas.getBoundingClientRect(); };
    var grabBtn = document.getElementById('btn-grab');
    document.getElementById('btn-punch').addEventListener('pointerdown', function (e) {
      e.preventDefault(); actionAttack(); attackT = 1.2;
    });
    grabBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      var r = sceneRect();
      beginGrab(r.left + r.width / 2, r.top + r.height / 2);
    });
    grabBtn.addEventListener('pointerup', function (e) { e.preventDefault(); releaseThrow(); });
    document.getElementById('btn-slam').addEventListener('pointerdown', function (e) {
      e.preventDefault(); slamHeld();
    });
    document.getElementById('btn-jump').addEventListener('pointerdown', function (e) {
      e.preventDefault(); player.jumpWanted = true;
    });
    var ripBtn = document.getElementById('btn-rip');
    if (ripBtn) ripBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault(); ripAt(0, 0, 'head');
    });
    var bagBtn = document.getElementById('btn-bag');
    if (bagBtn) bagBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault(); bagCycle();
    });
    var flipBtn = document.getElementById('btn-flip');
    if (flipBtn) flipBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault(); doBackflip();
    });
    var talkBtn = document.getElementById('btn-talk');
    if (talkBtn) talkBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault(); talkNearest();
    });
    var helpBtn = document.getElementById('btn-help');
    if (helpBtn) helpBtn.addEventListener('pointerdown', function (e) {
      e.preventDefault(); standUpNearest();
    });
  }

  // ---------------------------------------------------------------- scene seed
  function makePersonAt(x, z, kind) {
    var person = new Person(World.scene, { x: x, z: z, kind: kind || 'person', hp: kind === 'dummy' ? 500 : 100 });
    person.group.userData.owner = person;
    person.name = kind || 'person';
    people.push(person);
    return person;
  }

  function seedProps() {
    spawnProp('cart', -3.2, 1.2);
    spawnProp('pot', 1.7, 3.1);
    spawnProp('pot', 2.4, 3.5);
    spawnProp('pot', -1.4, 4.3);
    spawnProp('pot', 4.6, -0.8);
    spawnProp('chair', 3.5, 0.6);
    spawnProp('crate', 3.2, 3.7);
    spawnProp('crate', 4.0, 2.9);
    spawnProp('barrel', -4.4, 2.6);
    spawnProp('pillar', -4.4, -1.8);
    spawnProp('pillar', 4.4, -1.8);
    spawnProp('pipe', 0.9, 4.9);
    spawnProp('bat', -0.8, 4.9);
    spawnProp('machete', 1.9, 5.3);
    spawnProp('pistol', 2.5, 5.5);
    spawnProp('ball', -0.2, 3.4);
    spawnProp('brick', 1.2, 3.6);
    spawnProp('bottle', -1.9, 3.9);
    spawnProp('bandage', 0.6, 3.2);
  }

  function seedScene() {
    seedProps();
    makePersonAt(0.4, 1.4, 'person');
    makePersonAt(-2.2, -0.4, 'person');
    makePersonAt(2.6, -1.6, 'dummy');
    spawnDog(3.6, 3.0);
    if (typeof Cats !== 'undefined') {
      Cats.spawn(2.6, 4.4).group.userData.owner = Cats.list[Cats.list.length - 1];
      Cats.spawn(-2.9, 2.1).group.userData.owner = Cats.list[Cats.list.length - 1];
    }
  }

  // ---------------------------------------------------------------- boot
  function doBackflip() {
    if (!player || !game.started) return false;
    var ok = player.tryBackflip();
    if (!ok) say('BACKFLIP NEEDS OPEN GROUND');
    return ok;
  }

  function bindSettings() {
    var panel = document.getElementById('settings');
    var gear = document.getElementById('mb-settings');
    var fight = document.getElementById('set-fightback');
    var infect = document.getElementById('set-infect');
    var detail = document.getElementById('set-detail');
    var close = document.getElementById('set-close');
    if (!panel || !gear) return;
    if (typeof Settings !== 'undefined') {
      fight.checked = !!Settings.fightBack;
      infect.checked = !!Settings.infect;
      if (detail) detail.checked = Settings.detail !== false;
    }
    function toggle(show) {
      panel.classList.toggle('hidden', !show);
      gear.classList.toggle('active', show);
      gear.setAttribute('aria-expanded', show ? 'true' : 'false');
    }
    gear.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      toggle(panel.classList.contains('hidden'));
      if (typeof Sfx !== 'undefined' && Sfx.ui) Sfx.ui();
    });
    close.addEventListener('click', function (e) {
      e.preventDefault();
      toggle(false);
    });
    panel.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
    fight.addEventListener('change', function () {
      if (typeof Settings === 'undefined') return;
      Settings.set('fightBack', this.checked);
      if (!this.checked) for (var i = 0; i < people.length; i++) people[i].angerT = 0;
      say(this.checked ? 'NPCs WILL FIGHT BACK' : 'NPCs WILL NOT FIGHT BACK');
    });
    infect.addEventListener('change', function () {
      if (typeof Settings === 'undefined') return;
      Settings.set('infect', this.checked);
      say(this.checked ? 'ZOMBIES CAN INFECT' : 'ZOMBIES CANNOT INFECT');
    });
    if (detail) {
      detail.addEventListener('change', function () {
        var on = this.checked;
        if (typeof Settings !== 'undefined') Settings.set('detail', on);
        game.detailForced = !on;
        game.lowQuality = !on;
        World.setQuality(on ? 'high' : 'low');
        say(on ? 'DETAILED GRAPHICS ON' : 'DETAILED GRAPHICS OFF');
      });
    }
  }

  var menuToggle = document.getElementById('mb-toggle');

  function setMenuOpen(open) {
    if (!menubar) return;
    menubar.classList.toggle('collapsed', !open);
    if (menuToggle) menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    layoutMenu();
  }

  function menuIsNarrow() {
    return window.matchMedia('(max-width: 720px), (max-height: 560px)').matches;
  }

  function closeMenuOnNarrow() {
    if (menuIsNarrow()) setMenuOpen(false);
  }

  function bindMenu() {
    if (menuToggle) {
      menuToggle.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        setMenuOpen(menubar.classList.contains('collapsed'));
      });
    }
    var buttons = menubar.querySelectorAll('[data-kind]');
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        spawnKind(this.getAttribute('data-kind'));
        if (typeof Sfx !== 'undefined' && Sfx.ui) Sfx.ui();
        // on a phone the spawn list would cover the thing you just spawned
        closeMenuOnNarrow();
      });
    }
    var mapBtns = menubar.querySelectorAll('[data-map]');
    for (var m = 0; m < mapBtns.length; m++) {
      mapBtns[m].addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        setMap(this.getAttribute('data-map'));
        closeMenuOnNarrow();
      });
    }
    var first = menubar.querySelector('[data-map="' + World.mapId + '"]');
    if (first) first.classList.add('active');
    document.getElementById('mb-clear').addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      clearScene();
      closeMenuOnNarrow();
    });
    bindSettings();
    menubar.addEventListener('pointerdown', function (e) { e.stopPropagation(); });
  }

  function clearScene() {
    dropHeld();
    for (var i = people.length - 1; i >= 0; i--) { people[i].remove(); }
    people.length = 0;
    for (var j = 0; j < ragdolls.length; j++) ragdolls[j].ragdoll.dispose();
    ragdolls.length = 0;
    Props.clear();
    if (typeof Dogs !== 'undefined') Dogs.clear();
    if (typeof Cats !== 'undefined') Cats.clear();
    if (typeof Talk !== 'undefined') Talk.clear();
    if (typeof Gore !== 'undefined') Gore.clear();
    if (typeof Dismember !== 'undefined') Dismember.clear();
    if (typeof Inventory !== 'undefined') Inventory.clear();
    game.ko = 0; game.broken = 0; game.infected = 0; game.ripped = 0;
    say('CLEARED');
    updateHud();
  }

  playBtn.addEventListener('click', function () {
    if (typeof Sfx !== 'undefined') Sfx.init();
    game.started = true;
    startPanel.classList.add('hidden');
    hud.classList.remove('hidden');
    menubar.classList.remove('hidden');
    if (menuIsNarrow()) setMenuOpen(false); else layoutMenu();
    updateHud();
    say('WELCOME TO THE GALI');
    setTimeout(function () { hint.style.opacity = '0'; }, 10000);
  });

  document.addEventListener('pointerdown', function () {
    if (typeof Sfx !== 'undefined' && game.started) Sfx.init();
  }, { once: true });

  var clock = new THREE.Clock();
  var fpsFrames = 0;
  var fpsMark = 0;   // wall clock, so a slow first frames still gets a real measurement
  var playMark = 0;

  function frame() {
    requestAnimationFrame(frame);
    var dt = Math.min(0.05, clock.getDelta());
    try {
      update(dt);
      World.renderer.render(World.scene, World.camera);
    } catch (err) {
      showError(err && err.message ? err.message : err);
    }
    var nowMs = performance.now();
    if (!fpsMark) fpsMark = nowMs;
    if (game.started && !playMark) playMark = nowMs;
    fpsFrames++;
    var span = (nowMs - fpsMark) / 1000;
    if (span >= 1) {
      game.fps = fpsFrames / span;
      fpsFrames = 0;
      fpsMark = nowMs;
      // judge only real play, and give the first three seconds a pass so warm-up is not punished
      if (!game.lowQuality && !game.detailForced && playMark && nowMs - playMark > 3000 && game.fps < 24) {
        game.lowQuality = true;
        World.setQuality('low');
        say('LOW-QUALITY MODE — TURN DETAIL BACK ON IN SETTINGS');
      }
    }
  }

  // the spawn menu wraps onto several rows; keep panels below its real height
  function layoutMenu() {
    if (!menubar) return;
    var h = menubar.offsetHeight || 0;
    document.documentElement.style.setProperty('--mb-h', h + 'px');
  }

  function resize() {
    World.resize();
    layoutMenu();
  }
  window.addEventListener('resize', resize);

  try {
    World.init(canvas);
    if (typeof Settings !== 'undefined' && Settings.detail === false) {
      game.detailForced = true;
      game.lowQuality = true;
      World.setQuality('low');
    }
    if (typeof FX !== 'undefined') FX.init(World.scene);
    if (typeof Props !== 'undefined') Props.init(World.scene, World.bounds);
    if (typeof Dogs !== 'undefined') Dogs.init(World.scene);
    if (typeof Cats !== 'undefined') Cats.init(World.scene);
    if (typeof Gore !== 'undefined') Gore.init(World.scene);
    if (typeof Dismember !== 'undefined') Dismember.init(World.scene, { blood: bloodAt });
    player = new Player(World.scene);
    player.pos.set(0, 0, 8);
    player.yaw = Math.PI;
    World.cam.yaw = player.yaw + Math.PI;
    World.updateCamera(0.016, player.pos, true);
    seedScene();
    bindMenu();
    bindTouch();
    updateHud();
    frame();
  } catch (err) {
    showError(err && err.message ? err.message : err);
  }

  window.__sandbox = {
    game: game,
    people: people,
    ragdolls: ragdolls,
    get player() { return player; },
    get held() { return held; },
    get heldType() { return heldType; },
    spawn: spawnKind,
    grab: beginGrab,
    throwHeld: releaseThrow,
    grabProp: grabProp,
    grabPerson: grabPerson,
    slam: slamHeld,
    attack: actionAttack,
    kick: actionKick,
    clear: clearScene,
    step: update,
    Props: typeof Props !== 'undefined' ? Props : null,
    Dogs: typeof Dogs !== 'undefined' ? Dogs : null,
    Cats: typeof Cats !== 'undefined' ? Cats : null,
    Talk: typeof Talk !== 'undefined' ? Talk : null,
    setMap: setMap,
    talk: talkNearest,
    standUp: standUpNearest,
    bandage: bandageNearest,
    heal: function (target, amount) { return target && target.heal ? target.heal(amount === undefined ? 35 : amount) : 0; },
    nearest: nearestEntity,
    Settings: typeof Settings !== 'undefined' ? Settings : null,
    backflip: doBackflip,
    rip: ripAt,
    ripPart: ripPart,
    Inventory: typeof Inventory !== 'undefined' ? Inventory : null,
    bagCycle: bagCycle,
    equipPart: equipPart,
    Dismember: typeof Dismember !== 'undefined' ? Dismember : null,
    hurtPlayer: hurtPlayer,
    infect: function (target) {
      if (!target || !target.infect || !target.infect()) return false;
      game.infected++;
      updateHud();
      return true;
    }
  };
})();
