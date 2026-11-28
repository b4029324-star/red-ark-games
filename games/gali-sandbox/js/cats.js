// Street cats: smaller, faster critters that scatter when you get close.
var Cats = (function () {
  var C = { list: [], scene: null, serial: 0 };
  var COATS = [
    { fur: 0xc8783a, belly: 0xeadcc2, name: 'ginger' },
    { fur: 0x6f6a63, belly: 0xd6d0c4, name: 'grey' },
    { fur: 0x2c2a28, belly: 0x8f887e, name: 'black' },
    { fur: 0xe4ddcc, belly: 0xfff8ec, name: 'white' },
    { fur: 0x9a7a5a, belly: 0xdfd2bb, name: 'tabby' }
  ];

  function makeCat() {
    var coat = COATS[(Math.random() * COATS.length) | 0];
    var fur = new THREE.MeshStandardMaterial({ color: coat.fur, roughness: 0.95 });
    var belly = new THREE.MeshStandardMaterial({ color: coat.belly, roughness: 0.95 });
    var dark = new THREE.MeshStandardMaterial({ color: 0x171614, roughness: 0.55 });
    var pink = new THREE.MeshStandardMaterial({ color: 0xd98a86, roughness: 0.8 });

    var g = new THREE.Group();
    var body = new THREE.Group();
    g.add(body);

    function add(geo, m, parent, x, y, z) {
      var mesh = new THREE.Mesh(geo, m);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.position.set(x || 0, y || 0, z || 0);
      (parent || body).add(mesh);
      return mesh;
    }

    var chest = add(new THREE.SphereGeometry(0.17, 14, 10), fur, body, 0, 0.4, 0.12);
    chest.scale.set(0.86, 0.9, 1.3);
    var hind = add(new THREE.SphereGeometry(0.16, 14, 10), fur, body, 0, 0.4, -0.18);
    hind.scale.set(0.92, 0.94, 1.25);
    add(new THREE.SphereGeometry(0.12, 12, 8), belly, body, 0, 0.32, -0.02).scale.set(0.9, 0.55, 1.7);

    var head = new THREE.Group();
    head.position.set(0, 0.56, 0.33);
    body.add(head);
    add(new THREE.SphereGeometry(0.115, 14, 10), fur, head, 0, 0, 0).scale.set(1.05, 0.95, 1.0);
    add(new THREE.SphereGeometry(0.055, 10, 8), belly, head, 0, -0.035, 0.09).scale.set(1.2, 0.8, 0.9);
    add(new THREE.SphereGeometry(0.018, 6, 5), pink, head, 0, -0.01, 0.145);
    add(new THREE.SphereGeometry(0.019, 8, 6), dark, head, -0.045, 0.03, 0.095);
    add(new THREE.SphereGeometry(0.019, 8, 6), dark, head, 0.045, 0.03, 0.095);
    var earL = add(new THREE.ConeGeometry(0.045, 0.1, 4), fur, head, -0.065, 0.1, -0.01);
    earL.rotation.z = 0.18;
    var earR = add(new THREE.ConeGeometry(0.045, 0.1, 4), fur, head, 0.065, 0.1, -0.01);
    earR.rotation.z = -0.18;
    add(new THREE.CylinderGeometry(0.006, 0.004, 0.16, 4), dark, head, -0.08, 0.0, 0.11).rotation.z = 1.2;
    add(new THREE.CylinderGeometry(0.006, 0.004, 0.16, 4), dark, head, 0.08, 0.0, 0.11).rotation.z = -1.2;

    var tail = new THREE.Group();
    tail.position.set(0, 0.46, -0.4);
    body.add(tail);
    var tailSeg = add(new THREE.CylinderGeometry(0.026, 0.018, 0.34, 6), fur, tail, 0, 0.1, -0.04);
    tailSeg.rotation.x = -0.45;

    var legs = [];
    var defs = [[-0.1, 0.34, 0.12], [0.1, 0.34, 0.12], [-0.1, 0.34, -0.16], [0.1, 0.34, -0.16]];
    for (var i = 0; i < 4; i++) {
      var hip = new THREE.Group();
      hip.position.set(defs[i][0], defs[i][1], defs[i][2]);
      body.add(hip);
      add(new THREE.CylinderGeometry(0.032, 0.025, 0.3, 6), fur, hip, 0, -0.15, 0);
      add(new THREE.SphereGeometry(0.036, 8, 6), belly, hip, 0, -0.3, 0.015).scale.set(1, 0.55, 1.2);
      legs.push({ hip: hip, back: i > 1 });
    }
    return { group: g, body: body, head: head, legs: legs, tail: tail };
  }

  function Cat(scene, x, z) {
    this.scene = scene;
    this.parts = makeCat();
    this.group = this.parts.group;
    this.group.scale.setScalar(0.85);
    scene.add(this.group);
    this.id = ++C.serial;
    this.pos = new THREE.Vector3(x || 0, 0, z || 0);
    this.vel = new THREE.Vector3();
    this.yaw = Math.random() * Math.PI * 2;
    this.radius = 0.28;
    this.kind = 'cat';
    this.maxHp = 18;
    this.hp = 18;
    this.alive = true;
    this.held = false;
    this.state = 'idle';
    this.stateT = 1 + Math.random() * 3;
    this.wander = new THREE.Vector3(this.pos.x, 0, this.pos.z);
    this.animT = Math.random() * 5;
    this.fleeT = 0;
    this.meowT = 3 + Math.random() * 6;
    this.stagger = 0;
    if (typeof World !== 'undefined' && World.shadow) {
      this.shadow = World.shadow(0.3);
      this.shadow.position.set(this.pos.x, 0.045, this.pos.z);
      scene.add(this.shadow);
    }
    this.group.position.copy(this.pos);
  }

  Cat.prototype.center = function (out) {
    out.set(this.pos.x, this.pos.y + 0.35, this.pos.z);
    return out;
  };

  Cat.prototype.pickWander = function (bounds) {
    var b = bounds || { x: 8, z: 26 };
    this.wander.set((Math.random() * 2 - 1) * b.x * 0.85, 0, (Math.random() * 2 - 1) * b.z * 0.85);
    this.stateT = 1.5 + Math.random() * 4;
  };

  Cat.prototype.hit = function (fromPos, force) {
    var dx = this.pos.x - fromPos.x, dz = this.pos.z - fromPos.z;
    var d = Math.hypot(dx, dz) || 1;
    this.vel.x += (dx / d) * (force || 6) * 0.9;
    this.vel.z += (dz / d) * (force || 6) * 0.9;
    this.vel.y += 3;
    this.hp -= 8;
    this.stagger = 0.5;
    this.fleeT = 6;
    if (typeof Sfx !== 'undefined' && Sfx.hurt) Sfx.hurt();
    if (this.hp <= 0) {
      this.alive = false;
      this.group.visible = false;
      if (this.shadow) this.shadow.visible = false;
    }
    return !this.alive;
  };

  Cat.prototype.update = function (dt, ctx) {
    if (!this.alive) return;
    var p = this.parts;
    var player = ctx.player;
    var bounds = ctx.bounds || { x: 30, z: 30 };
    var dir = new THREE.Vector3();
    var speed = 0;
    this.stateT -= dt;
    this.fleeT = Math.max(0, this.fleeT - dt);
    this.stagger = Math.max(0, this.stagger - dt);
    this.meowT -= dt;

    var pdx = this.pos.x - player.pos.x, pdz = this.pos.z - player.pos.z;
    var pd = Math.hypot(pdx, pdz);
    if (pd < 2.6 && player.pos.y < 1.4) this.fleeT = Math.max(this.fleeT, 1.4);

    if (this.fleeT > 0) {
      this.state = 'flee';
      dir.set(pdx, 0, pdz);
      if (dir.lengthSq() < 0.01) dir.set(1, 0, 0);
      dir.normalize();
      dir.x += -this.pos.x * 0.02;
      dir.z += -this.pos.z * 0.02;
      dir.normalize();
      speed = 6.8;
      if (this.meowT <= 0) {
        this.meowT = 2.5 + Math.random() * 3;
        if (typeof Sfx !== 'undefined' && Sfx.ui) Sfx.ui();
      }
    } else {
      this.state = 'wander';
      dir.set(this.wander.x - this.pos.x, 0, this.wander.z - this.pos.z);
      if (this.stateT <= 0 || dir.lengthSq() < 0.5) {
        this.pickWander(bounds);
        this.state = 'idle';
        dir.set(0, 0, 0);
      } else {
        dir.normalize();
        speed = 1.5;
      }
    }

    var acc = this.state === 'flee' ? 16 : 6;
    this.vel.x += (dir.x * speed - this.vel.x) * Math.min(1, acc * dt);
    this.vel.z += (dir.z * speed - this.vel.z) * Math.min(1, acc * dt);
    if (dir.lengthSq() > 0.01) {
      var want = Math.atan2(dir.x, dir.z);
      var diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      this.yaw += diff * Math.min(1, 12 * dt);
    }

    this.vel.y -= 22 * dt;
    this.pos.x += this.vel.x * dt;
    this.pos.y += this.vel.y * dt;
    this.pos.z += this.vel.z * dt;
    if (this.pos.y <= 0) {
      this.pos.y = 0;
      this.vel.y = 0;
      this.vel.x *= Math.pow(0.02, dt);
      this.vel.z *= Math.pow(0.02, dt);
    }
    var half = bounds.x - this.radius, halfZ = bounds.z - this.radius;
    this.pos.x = Math.max(-half, Math.min(half, this.pos.x));
    this.pos.z = Math.max(-halfZ, Math.min(halfZ, this.pos.z));

    if (this.held) {
      this.group.position.copy(this.pos);
      this.group.rotation.set(0.4, this.yaw, 1.2);
      return;
    }
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.yaw;
    this.group.rotation.x = 0;
    this.group.rotation.z = 0;
    if (this.shadow) this.shadow.position.set(this.pos.x, 0.045, this.pos.z);

    var hs = Math.hypot(this.vel.x, this.vel.z);
    this.animT += dt * (7 + hs * 1.4);
    var amp = Math.min(1, hs / 4);
    for (var i = 0; i < 4; i++) {
      var leg = p.legs[i];
      var sw = Math.sin(this.animT + (i % 2 ? Math.PI : 0)) * 0.8 * amp;
      leg.hip.rotation.x = sw;
      if (!amp) leg.hip.rotation.x = Math.sin(this.animT * 0.4 + i) * 0.03;
    }
    p.tail.rotation.y = Math.sin(this.animT * 0.9) * 0.5;
    p.tail.rotation.x = this.state === 'flee' ? 0.5 : -0.15;
    p.head.rotation.x = this.state === 'flee' ? -0.15 : 0.05;
    p.body.position.y = Math.abs(Math.sin(this.animT * 2)) * 0.02 * amp;
    if (this.stagger > 0) p.body.rotation.z = Math.sin(this.stagger * 40) * 0.2;
    else p.body.rotation.z *= 0.85;
  };

  Cat.prototype.remove = function () {
    if (this.group.parent) this.group.parent.remove(this.group);
    if (this.shadow) {
      if (this.shadow.parent) this.shadow.parent.remove(this.shadow);
      this.shadow.geometry.dispose();
    }
  };

  C.init = function (scene) { C.scene = scene; };
  C.spawn = function (x, z) {
    var c = new Cat(C.scene, x, z);
    C.list.push(c);
    return c;
  };
  C.update = function (dt, ctx) {
    for (var i = C.list.length - 1; i >= 0; i--) {
      var c = C.list[i];
      if (!c.alive) {
        if (c.removeT === undefined) c.removeT = 4;
        c.removeT -= dt;
        c.group.visible = false;
        if (c.removeT <= 0) { c.remove(); C.list.splice(i, 1); }
        continue;
      }
      if (c.held) continue;
      c.update(dt, ctx);
    }
  };
  C.activeCount = function () {
    var n = 0;
    for (var i = 0; i < C.list.length; i++) if (C.list[i].alive) n++;
    return n;
  };
  C.clear = function () {
    for (var i = C.list.length - 1; i >= 0; i--) C.list[i].remove();
    C.list.length = 0;
  };
  C.pickables = function () {
    var out = [];
    for (var i = 0; i < C.list.length; i++) if (C.list[i].alive) out.push(C.list[i].group);
    return out;
  };
  C.byId = function (id) {
    for (var i = 0; i < C.list.length; i++) if (C.list[i].id === id) return C.list[i];
    return null;
  };
  return C;
})();
