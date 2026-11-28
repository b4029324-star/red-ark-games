// Street dogs: procedural model, trot animation, chase-and-bite behaviour.
var Dogs = (function () {
  var D = { list: [], scene: null, serial: 0 };
  var COATS = [
    { fur: 0xb98a52, belly: 0xd8bf96, name: 'tan' },
    { fur: 0x8a6a45, belly: 0xc0a684, name: 'brown' },
    { fur: 0x35322f, belly: 0x6b645c, name: 'black' },
    { fur: 0xd6c9a8, belly: 0xefe6cf, name: 'cream' }
  ];

  // shared unit shapes: every dog reuses these, only the scale differs
  var DG = {};
  function dgeo(key, make) {
    var g = DG[key];
    if (!g) g = DG[key] = make();
    return g;
  }
  function dT(x, y, z) {
    return new THREE.Matrix4().makeTranslation(x || 0, y || 0, z || 0);
  }
  // coat texture: fine noise so the fur is not a flat plastic surface
  var coatTex = null;
  function furTexture(hex) {
    if (!coatTex) {
      var c = document.createElement('canvas');
      c.width = c.height = 64;
      var x = c.getContext('2d');
      x.fillStyle = '#ffffff';
      x.fillRect(0, 0, 64, 64);
      for (var i = 0; i < 2600; i++) {
        var v = 205 + ((Math.random() * 50) | 0);
        x.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',0.5)';
        x.fillRect((Math.random() * 64) | 0, (Math.random() * 64) | 0, 1, 2);
      }
      coatTex = new THREE.CanvasTexture(c);
      coatTex.wrapS = coatTex.wrapT = THREE.RepeatWrapping;
      coatTex.repeat.set(3, 2);
    }
    var m = new THREE.MeshStandardMaterial({ color: hex, roughness: 0.95, metalness: 0.0, map: coatTex });
    return m;
  }

  function makeDog() {
    var coat = COATS[(Math.random() * COATS.length) | 0];
    var fur = furTexture(coat.fur);
    var belly = furTexture(coat.belly);
    var dark = new THREE.MeshStandardMaterial({ color: 0x211d1a, roughness: 0.55 });
    var eyeW = new THREE.MeshStandardMaterial({ color: 0xe8dfd0, roughness: 0.3 });
    var iris = new THREE.MeshStandardMaterial({ color: 0x53341b, roughness: 0.24 });
    var collarMat = new THREE.MeshStandardMaterial({ color: 0xb03a2a, roughness: 0.72 });
    var tagMat = new THREE.MeshStandardMaterial({ color: 0xc9ab5e, roughness: 0.35, metalness: 0.7 });
    var tongueMat = new THREE.MeshStandardMaterial({ color: 0xb05a5f, roughness: 0.5 });
    var clawMat = new THREE.MeshStandardMaterial({ color: 0xd8cfb8, roughness: 0.6 });

    var g = new THREE.Group();
    g.scale.setScalar(0.86);          // shoulder height ~0.72 m, nose to tail ~1.5 m
    var body = new THREE.Group();
    body.position.y = -0.083;         // puts the paws on the ground once scaled
    g.add(body);

    var SPH = dgeo('sph', function () { return new THREE.SphereGeometry(1, 12, 9); });
    var BOX = dgeo('box', function () { return new THREE.BoxGeometry(1, 1, 1); });
    var CONE = dgeo('cone', function () { return new THREE.ConeGeometry(1, 1, 8); });
    // a capsule-ish limb: rounded cap, tapered shaft, rounded cap
    function taper(key, rTop, rBot, len, seg) {
      return dgeo(key, function () {
        var cap = Math.max(6, seg >> 1);
        var top = new THREE.SphereGeometry(rTop, seg, cap, 0, Math.PI * 2, 0, Math.PI / 2);
        var bot = new THREE.SphereGeometry(rBot, seg, cap, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
        var mid = new THREE.CylinderGeometry(rTop, rBot, len, seg, 1, true);
        return mergeGeos([[top, dT(0, len / 2, 0)], [mid, null], [bot, dT(0, -len / 2, 0)]]);
      });
    }

    function dM(x, y, z, sx, sy, sz) {
      return new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion(),
        new THREE.Vector3(sx === undefined ? 1 : sx, sy === undefined ? 1 : sy, sz === undefined ? 1 : sz));
    }
    // one draw call per (parent, material): pieces are welded into a single geometry
    function piece(list, mat, parent) {
      var single = list.length === 1 && !list[0][1];
      var m = new THREE.Mesh(single ? list[0][0] : mergeGeos(list), mat);
      m.castShadow = true;
      m.receiveShadow = true;
      (parent || body).add(m);
      return m;
    }

    // ---- torso: chest, shoulder blades, ribcage, haunches, all in one skin
    piece([
      [SPH, dM(0, 0.63, 0.24, 0.255, 0.275, 0.33)],
      [SPH, dM(-0.12, 0.72, 0.29, 0.1, 0.1, 0.13)],
      [SPH, dM(0.12, 0.72, 0.29, 0.1, 0.1, 0.13)],
      [SPH, dM(0, 0.6, 0.0, 0.185, 0.2, 0.26)],
      [SPH, dM(0, 0.6, -0.3, 0.215, 0.235, 0.245)],
      [SPH, dM(0, 0.6, 0.12, 0.2, 0.21, 0.22)]
    ], fur, body);
    piece([
      [SPH, dM(0, 0.46, -0.03, 0.17, 0.11, 0.36)],
      [SPH, dM(0, 0.56, 0.46, 0.105, 0.13, 0.09)]
    ], belly, body);

    var neck = piece([[taper('neck', 0.115, 0.14, 0.24, 12), null]], fur, body);
    neck.position.set(0, 0.72, 0.44);
    neck.rotation.x = 0.62;

    // ---- head
    var head = new THREE.Group();
    head.position.set(0, 0.9, 0.62);
    body.add(head);
    var floppy = Math.random() < 0.45;
    var headFur = [
      [SPH, dM(0, 0.02, 0.0, 0.135, 0.135, 0.145)],
      [SPH, dM(0, 0.075, 0.075, 0.095, 0.06, 0.075)],
      [SPH, dM(-0.072, -0.02, 0.055, 0.07, 0.08, 0.08)],
      [SPH, dM(0.072, -0.02, 0.055, 0.07, 0.08, 0.08)],
      [SPH, dM(-0.062, 0.056, 0.112, 0.036, 0.022, 0.028)],
      [SPH, dM(0.062, 0.056, 0.112, 0.036, 0.022, 0.028)]
    ];
    var headInner = [];
    if (floppy) {
      headFur.push([SPH, dM(-0.1, 0.06, -0.005, 0.045, 0.105, 0.055)]);
      headFur.push([SPH, dM(0.1, 0.06, -0.005, 0.045, 0.105, 0.055)]);
      headInner.push([SPH, dM(-0.115, 0.04, -0.005, 0.028, 0.07, 0.035)]);
      headInner.push([SPH, dM(0.115, 0.04, -0.005, 0.028, 0.07, 0.035)]);
    } else {
      headFur.push([CONE, dM(-0.083, 0.115, -0.012, 0.052, 0.16, 0.045)]);
      headFur.push([CONE, dM(0.083, 0.115, -0.012, 0.052, 0.16, 0.045)]);
    }
    var headMesh = piece(headFur, fur, head);
    if (headInner.length) piece(headInner, belly, head);
    if (floppy) {
      // floppy ears hang: rotate the whole head-ear mass is not possible once welded,
      // so the welded ears get their droop from the shape itself (oval, low, wide)
      headMesh.position.z = 0;
    }

    var muzzle = piece([[taper('muzzle', 0.052, 0.078, 0.15, 12), null]], belly, head);
    muzzle.position.set(0, -0.022, 0.17);
    muzzle.rotation.x = Math.PI / 2;

    var jaw = new THREE.Group();
    jaw.position.set(0, -0.03, 0.06);
    head.add(jaw);
    var jawMesh = piece([[BOX, dM(0, -0.045, 0.10, 0.085, 0.032, 0.19)]], fur, jaw);

    piece([
      [SPH, dM(0, -0.005, 0.255, 0.034, 0.028, 0.026)],
      [SPH, dM(-0.014, 0.0, 0.268, 0.011, 0.009, 0.008)],
      [SPH, dM(0.014, 0.0, 0.268, 0.011, 0.009, 0.008)],
      [BOX, dM(0, -0.052, 0.2, 0.055, 0.008, 0.11)]
    ], dark, head);

    var tongue = piece([[BOX, dM(0, -0.055, 0.16, 0.035, 0.008, 0.07)]], tongueMat, jaw);
    tongue.visible = false;

    piece([[SPH, dM(-0.062, 0.038, 0.108, 0.028, 0.026, 0.024)],
      [SPH, dM(0.062, 0.038, 0.108, 0.028, 0.026, 0.024)]], eyeW, head);
    piece([[SPH, dM(-0.062, 0.038, 0.128, 0.015, 0.015, 0.009)],
      [SPH, dM(0.062, 0.038, 0.128, 0.015, 0.015, 0.009)]], iris, head);

    // collar sits around the base of the neck, tag hanging at the throat
    var collar = piece([[dgeo('collar', function () { return new THREE.CylinderGeometry(1, 1, 1, 16, 1, true); }), null]], collarMat, body);
    collar.position.set(0, 0.78, 0.5);
    collar.scale.set(0.125, 0.045, 0.125);
    collar.rotation.x = 0.62;
    piece([[SPH, dM(0, 0.745, 0.585, 0.022, 0.026, 0.008)]], tagMat, body);

    // ---- legs: hip joint -> upper -> knee -> lower -> paw cluster
    var legs = [];
    var defs = [
      [-0.155, 0.56, 0.25], [0.155, 0.56, 0.25],
      [-0.16, 0.55, -0.31], [0.16, 0.55, -0.31]
    ];
    for (var i = 0; i < 4; i++) {
      var back = i > 1;
      var hip = new THREE.Group();
      hip.position.set(defs[i][0], defs[i][1], defs[i][2]);
      body.add(hip);
      var upper = piece([[taper('upperLeg', 0.062, 0.045, 0.23, 8), null]], fur, hip);
      upper.position.y = -0.115;

      var knee = new THREE.Group();
      knee.position.y = -0.23;
      hip.add(knee);
      piece([[SPH, dM(0, 0, 0, 0.05, 0.05, 0.05)],
        [BOX, dM(0, -0.205, 0.028, 0.088, 0.05, 0.11)],
        [SPH, dM(-0.028, -0.209, 0.082, 0.024, 0.024, 0.03)],
        [SPH, dM(0, -0.209, 0.084, 0.026, 0.026, 0.032)],
        [SPH, dM(0.028, -0.209, 0.082, 0.024, 0.024, 0.03)]], fur, knee);
      piece([[SPH, dM(0, -0.217, 0.085, 0.036, 0.02, 0.032)]], belly, knee);
      piece([[SPH, dM(-0.028, -0.211, 0.104, 0.012, 0.011, 0.014)],
        [SPH, dM(0, -0.211, 0.106, 0.013, 0.012, 0.015)],
        [SPH, dM(0.028, -0.211, 0.104, 0.012, 0.011, 0.014)]], clawMat, knee);
      var lower = piece([[taper('lowerLeg', 0.043, 0.033, 0.2, 8), null]], fur, knee);
      lower.position.y = -0.1;

      legs.push({ hip: hip, knee: knee, upper: upper, lower: lower, back: back,
        baseHip: back ? 0.32 : 0.0, baseKnee: back ? -0.5 : -0.06 });
    }

    // ---- tail: three tapering segments so it curves instead of being a stick
    var tail = new THREE.Group();
    tail.position.set(0, 0.7, -0.55);
    body.add(tail);
    var tailSeg = piece([[taper('tail1', 0.042, 0.032, 0.15, 8), null]], fur, tail);
    tailSeg.position.z = -0.07;
    tailSeg.rotation.x = -0.85;
    var tail2 = new THREE.Group();
    tail2.position.set(0, 0.11, -0.09);
    tail.add(tail2);
    var t2 = piece([[taper('tail2', 0.032, 0.022, 0.13, 8), null]], fur, tail2);
    t2.position.z = -0.06;
    t2.rotation.x = -0.55;
    var tail3 = new THREE.Group();
    tail3.position.set(0, 0.05, -0.13);
    tail2.add(tail3);
    var t3 = piece([[taper('tail3', 0.023, 0.012, 0.11, 8), null]], fur, tail3);
    t3.position.z = -0.05;
    t3.rotation.x = 0.35;

    return { group: g, body: body, bodyBaseY: -0.083, head: head, jaw: jaw, tongue: tongue,
      ears: [], legs: legs, tail: tail, tail2: tail2, tail3: tail3, tailSeg: tailSeg };
  }

  function Dog(scene, x, z) {
    this.scene = scene;
    this.parts = makeDog();
    this.group = this.parts.group;
    scene.add(this.group);
    this.id = ++D.serial;
    this.pos = new THREE.Vector3(x || 0, 0, z || 0);
    this.vel = new THREE.Vector3();
    this.yaw = Math.random() * Math.PI * 2;
    this.radius = 0.5;
    this.state = 'follow';
    this.target = null;
    this.biteCd = 0.6 + Math.random() * 0.6;
    this.animT = Math.random() * 6;
    this.hp = 42;
    this.alive = true;
    this.kind = 'dog';
    this.maxHp = this.hp;
    this.fleeT = 0;
    this.stagger = 0;
    this.lunge = 0;
    this.barkT = 2 + Math.random() * 4;
    this.group.position.copy(this.pos);
  }

  Dog.prototype.center = function (out) {
    out.set(this.pos.x, this.pos.y + 0.6, this.pos.z);
    return out;
  };

  Dog.prototype.hit = function (fromPos, force) {
    var dx = this.pos.x - fromPos.x, dz = this.pos.z - fromPos.z;
    var d = Math.hypot(dx, dz) || 1;
    this.vel.x += (dx / d) * (force || 6) * 0.6;
    this.vel.z += (dz / d) * (force || 6) * 0.6;
    this.hp -= 12;
    this.stagger = 0.4;
    this.fleeT = 4.5;
    this.state = 'flee';
    if (typeof Sfx !== 'undefined' && Sfx.hurt) Sfx.hurt();
    if (this.hp <= 0) {
      this.alive = false;
      this.group.visible = false;
    }
  };

  Dog.prototype.setTarget = function (person) {
    this.target = person;
    this.state = person ? 'seek' : 'follow';
  };

  Dog.prototype.update = function (dt, ctx) {
    if (!this.alive) return;
    var p = this.parts;
    var player = ctx.player;
    var dir = new THREE.Vector3();
    var speed = 0;
    this.biteCd = Math.max(0, this.biteCd - dt);
    this.stagger = Math.max(0, this.stagger - dt);
    this.fleeT = Math.max(0, this.fleeT - dt);

    if (this.target && (!this.target.alive || this.target.held)) this.target = null;

    if (this.fleeT > 0) {
      this.state = 'flee';
      dir.set(this.pos.x - player.pos.x, 0, this.pos.z - player.pos.z);
      if (dir.lengthSq() < 0.01) dir.set(1, 0, 0);
      dir.normalize();
      speed = 7.2;
    } else if (this.target) {
      var tx = this.target.pos.x - this.pos.x;
      var tz = this.target.pos.z - this.pos.z;
      var dist = Math.hypot(tx, tz);
      dir.set(tx, 0, tz).normalize();
      if (dist > 1.65) {
        this.state = 'seek';
        speed = 8.4;
        if (dist > 12) speed = 9.6;
      } else {
        this.state = 'attack';
        speed = dist > 1.25 ? 3.2 : 0;
        // face the target and bite
        this.yaw += (((Math.atan2(tx, tz) - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * Math.min(1, 12 * dt);
        if (this.biteCd <= 0 && this.stagger <= 0) {
          this.biteCd = 1.05;
          this.lunge = 0.18;
          if (ctx.bite) ctx.bite(this, this.target);
        }
      }
    } else {
      var px = player.pos.x + Math.sin(player.yaw - 1.2) * 1.6;
      var pz = player.pos.z + Math.cos(player.yaw - 1.2) * 1.6;
      var dx2 = px - this.pos.x, dz2 = pz - this.pos.z;
      var dp = Math.hypot(dx2, dz2);
      dir.set(dx2, 0, dz2).normalize();
      if (dp > 2.2) {
        this.state = 'follow';
        speed = dp > 8 ? 10 : 5.6;
      } else {
        this.state = 'idle';
        speed = 0;
      }
    }

    // barking while idle or chasing
    this.barkT -= dt;
    if (this.barkT <= 0) {
      this.barkT = 3 + Math.random() * 5;
      if (this.state === 'attack' || this.state === 'seek') {
        if (typeof Sfx !== 'undefined' && Sfx.punch) Sfx.punch(false);
      }
    }

    var acc = this.state === 'attack' ? 14 : 9;
    this.vel.x += (dir.x * speed - this.vel.x) * Math.min(1, acc * dt);
    this.vel.z += (dir.z * speed - this.vel.z) * Math.min(1, acc * dt);

    if (dir.lengthSq() > 0.01 && this.state !== 'attack' && this.state !== 'idle') {
      var want = Math.atan2(dir.x, dir.z);
      this.yaw += (((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI) * Math.min(1, 9 * dt);
    }

    this.pos.x += this.vel.x * dt;
    this.pos.z += this.vel.z * dt;
    var B = 33;
    this.pos.x = Math.max(-B, Math.min(B, this.pos.x));
    this.pos.z = Math.max(-B, Math.min(B, this.pos.z));

    // keep dogs from standing inside the player or each other
    var npr = 0.85 + this.radius;
    var pdx = this.pos.x - ctx.player.pos.x, pdz = this.pos.z - ctx.player.pos.z;
    var pd = Math.hypot(pdx, pdz);
    if (pd < npr && pd > 0.001) {
      this.pos.x += (pdx / pd) * (npr - pd);
      this.pos.z += (pdz / pd) * (npr - pd);
    }

    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;

    // ---------------- animation
    var hs = Math.hypot(this.vel.x, this.vel.z);
    this.animT += dt * (3.5 + hs * 0.9);
    var amp = Math.min(1, hs / 4);
    var phase = this.animT * 3.4;
    // diagonal pairs move together, the way a trotting dog does
    for (var i = 0; i < 4; i++) {
      var leg = p.legs[i];
      var off = (i === 0 || i === 3) ? 0 : Math.PI;
      var sw = Math.sin(phase + off) * 0.6 * amp;
      leg.hip.rotation.x = leg.baseHip + sw;
      leg.knee.rotation.x = leg.baseKnee + Math.max(0, -sw) * 0.55;
      if (!amp) leg.hip.rotation.x = leg.baseHip + Math.sin(this.animT * 1.4 + i) * 0.035;
    }
    p.body.position.y = p.bodyBaseY + Math.abs(Math.sin(phase * 2)) * 0.028 * amp;
    p.body.rotation.z = Math.sin(phase) * 0.03 * amp;
    p.tail.rotation.y = Math.sin(this.animT * 9) * (this.state === 'attack' ? 0.5 : 0.38);
    p.tail.rotation.x = this.state === 'attack' ? 0.35 : Math.sin(this.animT * 4) * 0.12;
    p.tail3.rotation.y = Math.sin(this.animT * 9 - 1.1) * 0.3;
    p.head.rotation.x = this.state === 'attack' ? -0.2 : 0.06 + Math.sin(this.animT * 2) * 0.04;
    p.head.rotation.z = Math.sin(this.animT * 1.7) * 0.03 * (1 - amp);
    p.tongue.visible = this.state === 'attack' && this.lunge > 0;
    if (this.lunge > 0) {
      this.lunge -= dt;
      p.head.rotation.x -= 0.5;
      p.jaw.rotation.x = 0.42;
      p.body.position.z = 0.08;
    } else {
      p.jaw.rotation.x = 0.04 + Math.max(0, Math.sin(this.animT * 7)) * 0.05;
      p.body.position.z = 0;
    }
    if (this.stagger > 0) p.body.rotation.z = Math.sin(this.stagger * 40) * 0.16;
  };

  Dog.prototype.remove = function () {
    if (this.group.parent) this.group.parent.remove(this.group);
  };

  D.init = function (scene) {
    D.scene = scene;
  };

  D.spawn = function (x, z) {
    var d = new Dog(D.scene, x, z);
    D.list.push(d);
    return d;
  };

  D.update = function (dt, ctx) {
    for (var i = D.list.length - 1; i >= 0; i--) {
      var d = D.list[i];
      if (!d.alive) {
        if (d.removeT === undefined) d.removeT = 6;
        d.removeT -= dt;
        d.group.visible = false;
        if (d.removeT <= 0) { d.remove(); D.list.splice(i, 1); }
        continue;
      }
      if (d.held) continue;
      d.update(dt, ctx);
    }
  };

  D.setTarget = function (person) {
    for (var i = 0; i < D.list.length; i++) {
      var d = D.list[i];
      if (d.alive && !d.fleeT) d.setTarget(person);
    }
  };

  D.activeCount = function () {
    var c = 0;
    for (var i = 0; i < D.list.length; i++) if (D.list[i].alive) c++;
    return c;
  };

  D.clear = function () {
    for (var i = D.list.length - 1; i >= 0; i--) D.list[i].remove();
    D.list.length = 0;
  };

  D.pickables = function () {
    var out = [];
    for (var i = 0; i < D.list.length; i++) if (D.list[i].alive) out.push(D.list[i].group);
    return out;
  };

  return D;
})();
