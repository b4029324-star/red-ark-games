// Rigid-body props: crates, barrels, pottery, weapons, debris.
var Props = (function () {
  var P = { list: [], debris: [], scene: null, serial: 0, bounds: { x: 20, z: 30 } };
  var GRAVITY = 22;
  var MAX_SPEED = 26;          // nothing in this street moves faster than a hard throw
  var MAX_SPIN = 14;
  var MAX_CONTACT_DV = 5.5;    // per-contact vertical impulse cap, keeps stacks from exploding
  var MAX_PAIR_CORRECT = 0.1;  // metres of overlap resolved per pair per frame
  var UP = new THREE.Vector3(0, 1, 0);
  var tmpV = new THREE.Vector3();
  var tmpQ = new THREE.Quaternion();

  function mat(color, rough, metal) {
    return new THREE.MeshStandardMaterial({ color: color, roughness: rough === undefined ? 0.85 : rough, metalness: metal || 0 });
  }

  var MODELS = {
    crate: function () {
      var g = new THREE.Group();
      var wood = mat(0x9b6b3c, 0.88);
      var dark = mat(0x6f4a26, 0.92);
      var box = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.86, 0.86), wood);
      box.castShadow = box.receiveShadow = true;
      g.add(box);
      for (var i = 0; i < 4; i++) {
        var edge = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.08, 0.06), dark);
        edge.position.set(0, 0.38, i < 2 ? 0.44 : -0.44);
        g.add(edge);
        var edge2 = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.9, 0.06), dark);
        edge2.position.set(i < 2 ? 0.44 : -0.44, 0, 0.44);
        g.add(edge2);
      }
      return { group: g, shape: 'box', he: new THREE.Vector3(0.45, 0.45, 0.45), mass: 14,
        restitution: 0.16, friction: 0.55, hp: 90, breakable: true,
        frag: { color: 0x9b6b3c, size: 0.16, n: 9 } };
    },
    barrel: function () {
      var g = new THREE.Group();
      var steel = mat(0x3f6d7a, 0.52, 0.65);
      var ring = mat(0x24383f, 0.4, 0.8);
      var body = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 1.05, 16), steel);
      body.castShadow = body.receiveShadow = true;
      g.add(body);
      for (var i = -1; i <= 1; i += 2) {
        var r = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.07, 16), ring);
        r.position.y = i * 0.33;
        g.add(r);
      }
      var top = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.04, 16), ring);
      top.position.y = 0.53;
      g.add(top);
      return { group: g, shape: 'cylinder', radius: 0.41, halfH: 0.53, mass: 26,
        restitution: 0.2, friction: 0.4, hp: 130, breakable: true,
        frag: { color: 0x4a7683, size: 0.14, n: 7 } };
    },
    ball: function () {
      var m = new THREE.Mesh(new THREE.SphereGeometry(0.26, 18, 14), mat(0xc4452f, 0.55));
      m.castShadow = m.receiveShadow = true;
      return { group: m, shape: 'sphere', radius: 0.26, mass: 1.2, restitution: 0.72,
        friction: 0.5, hp: 999, breakable: false };
    },
    rock: function () {
      var m = new THREE.Mesh(new THREE.IcosahedronGeometry(0.36, 0), mat(0x6e6a63, 0.98));
      m.castShadow = m.receiveShadow = true;
      return { group: m, shape: 'sphere', radius: 0.35, mass: 45, restitution: 0.12,
        friction: 0.7, hp: 999, breakable: false };
    },
    plank: function () {
      var m = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 0.32), mat(0xa9825a, 0.9));
      m.castShadow = m.receiveShadow = true;
      return { group: m, shape: 'box', he: new THREE.Vector3(0.95, 0.05, 0.16), mass: 5,
        restitution: 0.15, friction: 0.6, hp: 60, breakable: true,
        frag: { color: 0xa9825a, size: 0.12, n: 6 } };
    },
    cone: function () {
      var g = new THREE.Group();
      var orange = mat(0xd2551f, 0.8);
      var white = mat(0xe8e2d4, 0.75);
      var c = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.62, 12), orange);
      c.position.y = 0.1;
      c.castShadow = true;
      g.add(c);
      var band = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.16, 0.1, 12), white);
      band.position.y = 0.06;
      g.add(band);
      var base = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.06, 0.42), orange);
      base.position.y = -0.2;
      g.add(base);
      return { group: g, shape: 'cone', radius: 0.26, halfH: 0.31, mass: 2,
        restitution: 0.35, friction: 0.5, hp: 40, breakable: false };
    },
    pot: function () {
      var g = new THREE.Group();
      var clay = mat(0xa8592f, 0.92);
      var pts = [];
      for (var i = 0; i <= 8; i++) {
        var t = i / 8;
        pts.push(new THREE.Vector2(0.1 + Math.sin(t * Math.PI) * 0.3, t * 0.52));
      }
      var body = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), clay);
      body.castShadow = body.receiveShadow = true;
      g.add(body);
      return { group: g, shape: 'cylinder', radius: 0.3, halfH: 0.26, mass: 4,
        restitution: 0.12, friction: 0.6, hp: 22, breakable: true,
        frag: { color: 0xa8592f, size: 0.09, n: 10 } };
    },
    chair: function () {
      var g = new THREE.Group();
      var plastic = mat(0xb9c7cf, 0.7);
      var seat = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.07, 0.48), plastic);
      seat.position.y = 0.02;
      seat.castShadow = true;
      g.add(seat);
      var back = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.5, 0.06), plastic);
      back.position.set(0, 0.28, -0.21);
      back.castShadow = true;
      g.add(back);
      for (var sx = -1; sx <= 1; sx += 2) {
        for (var sz = -1; sz <= 1; sz += 2) {
          var leg = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.42, 0.05), plastic);
          leg.position.set(sx * 0.2, -0.21, sz * 0.19);
          g.add(leg);
        }
      }
      return { group: g, shape: 'box', he: new THREE.Vector3(0.25, 0.42, 0.25), mass: 3.2,
        restitution: 0.3, friction: 0.5, hp: 45, breakable: true,
        frag: { color: 0xb9c7cf, size: 0.1, n: 8 } };
    },
    pillar: function () {
      var g = new THREE.Group();
      var stone = mat(0xb3ab97, 0.95);
      var body = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.34, 2.2, 14), stone);
      body.castShadow = body.receiveShadow = true;
      g.add(body);
      var cap = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.12, 0.8), stone);
      cap.position.y = 1.12;
      g.add(cap);
      return { group: g, shape: 'cylinder', radius: 0.34, halfH: 1.1, mass: 220,
        restitution: 0.05, friction: 0.8, hp: 160, breakable: true,
        frag: { color: 0xb3ab97, size: 0.22, n: 10 } };
    },
    cart: function () {
      var g = new THREE.Group();
      var wood = mat(0x8b5f36, 0.9);
      var cloth = mat(0xc9b98d, 0.95);
      var bed = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.16, 0.95), wood);
      bed.position.y = 0.02;
      bed.castShadow = bed.receiveShadow = true;
      g.add(bed);
      for (var s2 = -1; s2 <= 1; s2 += 2) {
        var rail = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.22, 0.06), wood);
        rail.position.set(0, 0.2, s2 * 0.46);
        g.add(rail);
      }
      var fruitCols = [0xd8641f, 0xb5281f, 0x7a9a2a, 0xd9a72a];
      for (var i = 0; i < 6; i++) {
        var fruit = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mat(fruitCols[i % 4], 0.6));
        fruit.position.set(-0.6 + (i % 3) * 0.6, 0.15, i < 3 ? -0.18 : 0.2);
        g.add(fruit);
      }
      var canopy = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.06, 1.3), cloth);
      canopy.position.y = 0.95;
      canopy.castShadow = true;
      g.add(canopy);
      for (var px = -1; px <= 1; px += 2) {
        for (var pz = -1; pz <= 1; pz += 2) {
          var post = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.95, 6), wood);
          post.position.set(px * 0.8, 0.5, pz * 0.55);
          g.add(post);
        }
      }
      for (var wx = -1; wx <= 1; wx += 2) {
        var wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.08, 14), mat(0x2b2b2b, 0.85));
        wheel.rotation.z = Math.PI / 2;
        wheel.position.set(wx * 0.95, -0.3, 0);
        g.add(wheel);
      }
      return { group: g, shape: 'box', he: new THREE.Vector3(0.9, 0.45, 0.5), mass: 55,
        restitution: 0.1, friction: 0.6, hp: 90, breakable: true,
        frag: { color: 0x8b5f36, size: 0.18, n: 10 } };
    },
    pipe: function () {
      var g = new THREE.Group();
      var steel = mat(0x9aa0a6, 0.35, 0.9);
      var shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.95, 10), steel);
      shaft.rotation.z = Math.PI / 2;
      shaft.castShadow = true;
      g.add(shaft);
      var collar = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.09, 10), mat(0x6b7075, 0.4, 0.9));
      collar.rotation.z = Math.PI / 2;
      collar.position.x = 0.4;
      g.add(collar);
      return { group: g, shape: 'box', he: new THREE.Vector3(0.48, 0.06, 0.06), mass: 4,
        restitution: 0.2, friction: 0.5, hp: 999, breakable: false,
        weapon: { dmg: 24, type: 'blunt', reach: 2.1, knock: 16 } };
    },
    bat: function () {
      var g = new THREE.Group();
      var wood = mat(0xc49a63, 0.72);
      var grip = mat(0x2c2620, 0.85);
      var blade = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.12, 0.05), wood);
      blade.position.x = 0.3;
      blade.castShadow = true;
      g.add(blade);
      var handle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, 8), grip);
      handle.rotation.z = Math.PI / 2;
      handle.position.x = -0.18;
      g.add(handle);
      return { group: g, shape: 'box', he: new THREE.Vector3(0.6, 0.07, 0.07), mass: 1.6,
        restitution: 0.3, friction: 0.5, hp: 999, breakable: false,
        weapon: { dmg: 30, type: 'blunt', reach: 2.3, knock: 22 } };
    },
    machete: function () {
      var g = new THREE.Group();
      var blade = new THREE.Mesh(new THREE.BoxGeometry(0.72, 0.09, 0.02), mat(0xc8cdd2, 0.22, 0.95));
      blade.position.x = 0.34;
      blade.castShadow = true;
      g.add(blade);
      var handle = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.05, 0.04), mat(0x3a2a1c, 0.8));
      handle.position.x = -0.16;
      g.add(handle);
      return { group: g, shape: 'box', he: new THREE.Vector3(0.55, 0.06, 0.06), mass: 1.2,
        restitution: 0.25, friction: 0.5, hp: 999, breakable: false,
        weapon: { dmg: 46, type: 'sharp', reach: 2.2, knock: 12 } };
    },
    pistol: function () {
      var g = new THREE.Group();
      var metal = mat(0x22262a, 0.4, 0.85);
      var gripM = mat(0x3b2b1f, 0.85);
      var slide = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.075, 0.05), metal);
      slide.position.set(0.02, 0.06, 0);
      slide.castShadow = true;
      g.add(slide);
      var barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.017, 0.13, 8), metal);
      barrel.rotation.z = Math.PI / 2;
      barrel.position.set(0.2, 0.055, 0);
      g.add(barrel);
      var handle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.17, 0.05), gripM);
      handle.position.set(-0.06, -0.04, 0);
      handle.rotation.z = 0.28;
      g.add(handle);
      return { group: g, shape: 'box', he: new THREE.Vector3(0.16, 0.1, 0.06), mass: 1.1,
        restitution: 0.2, friction: 0.5, hp: 999, breakable: false,
        firearm: { dmg: 34, cd: 0.55 } };
    },
    bandage: function () {
      var g = new THREE.Group();
      var gauze = mat(0xf2ece0, 0.95);
      var roll = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.14, 14), gauze);
      roll.rotation.z = Math.PI / 2;
      roll.castShadow = true;
      g.add(roll);
      var wrap = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.03, 14), mat(0xd8cbb5, 0.9));
      wrap.rotation.z = Math.PI / 2;
      wrap.position.x = 0.02;
      g.add(wrap);
      var crossA = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.055, 0.02), mat(0xc0392b, 0.7));
      crossA.position.set(0, 0.078, 0);
      g.add(crossA);
      var crossB = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.02, 0.02), mat(0xc0392b, 0.7));
      crossB.position.set(0, 0.078, 0);
      g.add(crossB);
      return { group: g, shape: 'box', he: new THREE.Vector3(0.09, 0.06, 0.06), mass: 0.25,
        restitution: 0.1, friction: 0.7, hp: 999, breakable: false,
        bandage: { heals: 35, uses: 3 } };
    },
    bottle: function () {
      var g = new THREE.Group();
      var glass = mat(0x2f6b3d, 0.18, 0.05);
      glass.transparent = true;
      glass.opacity = 0.85;
      var body = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.28, 12), glass);
      body.position.y = 0.02;
      body.castShadow = true;
      g.add(body);
      var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.05, 0.16, 10), glass);
      neck.position.y = 0.23;
      g.add(neck);
      var cap = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.04, 10), mat(0xb8b0a0, 0.6, 0.4));
      cap.position.y = 0.32;
      g.add(cap);
      return { group: g, shape: 'cylinder', radius: 0.085, halfH: 0.18, mass: 0.6,
        restitution: 0.15, friction: 0.4, hp: 16, breakable: true,
        frag: { color: 0x4f8a5e, size: 0.06, n: 7 } };
    },
    brick: function () {
      var m = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.13), mat(0xa4543a, 0.95));
      m.castShadow = m.receiveShadow = true;
      return { group: m, shape: 'box', he: new THREE.Vector3(0.12, 0.055, 0.065), mass: 3.2,
        restitution: 0.1, friction: 0.65, hp: 55, breakable: true,
        frag: { color: 0xa4543a, size: 0.07, n: 5 },
        weapon: { dmg: 22, type: 'blunt', reach: 1.9, knock: 13 } };
    }
  };

  P.kinds = Object.keys(MODELS);

  // ---------------------------------------------------------------- physics
  var pts = [];

  function supportPoints(p, out) {
    out.length = 0;
    var d = p.def;
    var i;
    if (d.shape === 'sphere' || d.shape === 'cone') {
      out.push(new THREE.Vector3(0, -(d.halfH || d.radius), 0));
      if (d.shape === 'sphere') return out;
    }
    if (d.shape === 'box') {
      for (i = 0; i < 8; i++) {
        out.push(new THREE.Vector3((i & 1 ? 1 : -1) * d.he.x, (i & 2 ? 1 : -1) * d.he.y, (i & 4 ? 1 : -1) * d.he.z));
      }
      return out;
    }
    var r = d.radius, hh = d.halfH;
    for (i = 0; i < 8; i++) {
      var a = (i / 8) * Math.PI * 2;
      out.push(new THREE.Vector3(Math.cos(a) * r, -hh, Math.sin(a) * r));
      out.push(new THREE.Vector3(Math.cos(a) * r, hh, Math.sin(a) * r));
    }
    return out;
  }

  function groundContact(p, excited) {
    supportPoints(p, pts);
    var invMass = 1 / p.def.mass;
    var invI = 1 / Math.max(0.02, 0.4 * p.def.mass * p.radius * p.radius);
    var deepest = 0;
    var i, it;
    if (!excited) {
      // resting: only find how far it has sunk, the caller seats it on the ground
      for (i = 0; i < pts.length; i++) {
        tmpV.copy(pts[i]).applyQuaternion(p.quat);
        var ry0 = p.pos.y + tmpV.y;
        if (ry0 < deepest) deepest = ry0;
      }
      return deepest;
    }
    // Resolve the contact points several times: one sequential pass over a box
    // landing on eight corners spins it up instead of letting it rest.
    for (it = 0; it < 3; it++) {
      for (i = 0; i < pts.length; i++) {
        tmpV.copy(pts[i]).applyQuaternion(p.quat);
        var wy = p.pos.y + tmpV.y;
        if (it === 0 && wy < deepest) deepest = wy;
        if (wy > 0.001) continue;

        var rx = tmpV.x, ry = tmpV.y, rz = tmpV.z;
        var vpx = p.vel.x + (p.ang.y * rz - p.ang.z * ry);
        var vpy = p.vel.y + (p.ang.z * rx - p.ang.x * rz);
        var vpz = p.vel.z + (p.ang.x * ry - p.ang.y * rx);
        if (vpy > 0.3) continue;

        var e = p.def.restitution;
        if (Math.abs(vpy) < 1.1) e = 0;
        var jn = -(1 + e) * vpy / (invMass + invI * (rx * rx + rz * rz));
        if (jn <= 0) continue;
        if (jn * invMass > MAX_CONTACT_DV) jn = MAX_CONTACT_DV / invMass;

        p.vel.y += jn * invMass;
        var vt = Math.sqrt(vpx * vpx + vpz * vpz);
        if (vt > 0.0001) {
          var jt = Math.min(vt * invMass, p.def.friction * jn);
          var tx = -vpx / vt, tz = -vpz / vt;
          p.vel.x += tx * jt * invMass;
          p.vel.z += tz * jt * invMass;
          p.ang.y += invI * (rz * tx - rx * tz) * jt * 0.4;
        }
        // torque from the normal impulse: r x (0, jn, 0) = (-rz*jn, 0, rx*jn)
        p.ang.x -= invI * rz * jn;
        p.ang.z += invI * rx * jn;
      }
    }
    if (deepest < 0) p.pos.y = Math.min(p.pos.y - deepest * 0.9, p.pos.y + 0.12);
    var w = p.ang.length();
    if (w > MAX_SPIN) p.ang.multiplyScalar(MAX_SPIN / w);
    return deepest;
  }

  function stepProp(p, dt) {
    if (p.held) return;
    // asleep on the ground: stay put until something pushes it
    if (p.sleep > 0.32 && p.vel.lengthSq() < 1e-4 && p.ang.lengthSq() < 1e-4) return;
    if (dt > 1 / 45) dt = 1 / 45;
    p.vel.y -= GRAVITY * dt;
    p.pos.addScaledVector(p.vel, dt);

    if (p.ang.lengthSq() > 1e-6) {
      var w = p.ang.length();
      tmpQ.setFromAxisAngle(tmpV.copy(p.ang).normalize(), w * dt);
      p.quat.premultiply(tmpQ).normalize();
    }

    var excited = p.vel.lengthSq() > 0.9 || p.ang.lengthSq() > 3;
    var deepest = groundContact(p, excited);
    if (deepest < 0) {
      p.grounded = true;
      if (excited) {
        if (p.vel.y < -0.5) p.vel.y *= 0.4;
        p.ang.multiplyScalar(Math.pow(0.22, dt));
        p.vel.x *= Math.pow(0.5, dt);
        p.vel.z *= Math.pow(0.5, dt);
      } else {
        // at rest: seat it exactly on the ground and stop it, so it does not
        // hover and vibrate on the contact points
        p.pos.y -= deepest;
        if (p.vel.y < 0) p.vel.y = 0;
        p.vel.x *= Math.pow(0.02, dt);
        p.vel.z *= Math.pow(0.02, dt);
        p.ang.multiplyScalar(Math.pow(0.001, dt));
        if (p.vel.lengthSq() < 0.04 && p.ang.lengthSq() < 0.3) {
          p.vel.set(0, 0, 0);
          p.ang.set(0, 0, 0);
          p.sleep = 1;
        }
      }
    } else {
      p.grounded = false;
      p.ang.multiplyScalar(Math.pow(0.9, dt));
      // wedged on another prop: no contact, but it should still stop turning
      if (p.vel.lengthSq() < 0.08) p.ang.multiplyScalar(Math.pow(0.05, dt));
    }

    if (p.pos.y < p.radius * 0.3) {
      p.pos.y = p.radius * 0.3;
      if (p.vel.y < 0) p.vel.y = 0;
    }
    // slow and barely moving: settle instead of creeping round forever
    if (p.vel.lengthSq() < 0.06 && p.ang.length() < 1.2) p.ang.multiplyScalar(Math.pow(0.005, dt));
    var sp = p.vel.length();
    if (sp > MAX_SPEED) p.vel.multiplyScalar(MAX_SPEED / sp);
    var spin = p.ang.length();
    if (spin > MAX_SPIN) p.ang.multiplyScalar(MAX_SPIN / spin);

    var BX = P.bounds.x, BZ = P.bounds.z;
    if (p.pos.x > BX) { p.pos.x = BX; p.vel.x *= -0.35; }
    if (p.pos.x < -BX) { p.pos.x = -BX; p.vel.x *= -0.35; }
    if (p.pos.z > BZ) { p.pos.z = BZ; p.vel.z *= -0.35; }
    if (p.pos.z < -BZ) { p.pos.z = -BZ; p.vel.z *= -0.35; }
    if (p.pos.y < -4) p.pos.y = -4;

    // Rest detection by how far it actually moved: contact jitter keeps a prop's
    // instantaneous speed above zero forever, so speed alone never settles it.
    if (p.grounded && p.lastPos) {
      var movedSq = p.pos.distanceToSquared(p.lastPos);
      var turned = Math.abs(1 - Math.abs(p.quat.dot(p.lastQuat)));
      if (movedSq < 4e-6 && turned < 2e-4) {
        p.sleep += dt;
        if (p.sleep > 0.25) { p.vel.set(0, 0, 0); p.ang.set(0, 0, 0); p.sleep = 1; }
      } else p.sleep = 0;
      p.lastPos.copy(p.pos);
      p.lastQuat.copy(p.quat);
    } else p.sleep = 0;

    p.mesh.position.copy(p.pos);
    p.mesh.quaternion.copy(p.quat);
  }

  function pairCollisions() {
    var list = P.list;
    for (var i = 0; i < list.length; i++) {
      var a = list[i];
      if (a.held) continue;
      for (var j = i + 1; j < list.length; j++) {
        var b = list[j];
        if (b.held) continue;
        var dx = b.pos.x - a.pos.x, dy = b.pos.y - a.pos.y, dz = b.pos.z - a.pos.z;
        var rs = a.radius + b.radius;
        var d2 = dx * dx + dy * dy + dz * dz;
        if (d2 > rs * rs || d2 < 1e-6) continue;
        var d = Math.sqrt(d2);
        var nx = dx / d, ny = dy / d, nz = dz / d;
        var overlap = Math.min(rs - d, MAX_PAIR_CORRECT);
        var ma = a.def.mass, mb = b.def.mass;
        var total = ma + mb;
        a.pos.x -= nx * overlap * (mb / total);
        a.pos.y -= ny * overlap * (mb / total);
        a.pos.z -= nz * overlap * (mb / total);
        b.pos.x += nx * overlap * (ma / total);
        b.pos.y += ny * overlap * (ma / total);
        b.pos.z += nz * overlap * (ma / total);

        var vn = (b.vel.x - a.vel.x) * nx + (b.vel.y - a.vel.y) * ny + (b.vel.z - a.vel.z) * nz;
        if (vn > 0) continue;
        var e = Math.min(a.def.restitution, b.def.restitution);
        if (vn > -1.2) e = 0;
        var jn = -(1 + e) * vn / (1 / ma + 1 / mb);
        var jmax = 8 * Math.min(ma, mb);
        if (jn > jmax) jn = jmax;
        a.vel.x -= nx * jn / ma; a.vel.y -= ny * jn / ma; a.vel.z -= nz * jn / ma;
        b.vel.x += nx * jn / mb; b.vel.y += ny * jn / mb; b.vel.z += nz * jn / mb;
        if (a.sleep) a.sleep = 0;
        if (b.sleep) b.sleep = 0;
        var impact = Math.abs(vn) * Math.min(ma, mb) * 0.9;
        if (impact > 26) {
          if (a.def.breakable) Props.hurt(a, impact, a.pos);
          if (b.def.breakable) Props.hurt(b, impact, b.pos);
        }
      }
    }
  }

  function spawnDebris(p, point, count) {
    var frag = p.def.frag;
    var geo = new THREE.BoxGeometry(frag.size, frag.size * 0.6, frag.size);
    for (var i = 0; i < count; i++) {
      var m = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({
        color: frag.color, roughness: 0.92, transparent: true, opacity: 1
      }));
      m.position.set(point.x + (Math.random() - 0.5) * 0.3, Math.max(0.1, point.y + Math.random() * 0.5),
        point.z + (Math.random() - 0.5) * 0.3);
      m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      m.scale.setScalar(0.6 + Math.random() * 0.9);
      P.scene.add(m);
      P.debris.push({
        mesh: m,
        vel: new THREE.Vector3((Math.random() - 0.5) * 7, 2 + Math.random() * 5, (Math.random() - 0.5) * 7),
        ang: new THREE.Vector3(Math.random() * 8, Math.random() * 8, Math.random() * 8),
        life: 9 + Math.random() * 3
      });
    }
  }

  function stepDebris(dt) {
    for (var i = P.debris.length - 1; i >= 0; i--) {
      var d = P.debris[i];
      d.vel.y -= GRAVITY * dt;
      d.mesh.position.addScaledVector(d.vel, dt);
      d.mesh.rotation.x += d.ang.x * dt;
      d.mesh.rotation.y += d.ang.y * dt;
      d.mesh.rotation.z += d.ang.z * dt;
      if (d.mesh.position.y < 0.03) {
        d.mesh.position.y = 0.03;
        d.vel.y *= -0.32;
        d.vel.x *= 0.7;
        d.vel.z *= 0.7;
        d.ang.multiplyScalar(0.7);
      }
      d.life -= dt;
      if (d.life < 2) d.mesh.material.opacity = Math.max(0, d.life / 2);
      if (d.life <= 0) {
        P.scene.remove(d.mesh);
        d.mesh.material.dispose();
        P.debris.splice(i, 1);
      }
    }
  }

  P.init = function (scene, bounds) {
    P.scene = scene;
    if (bounds) P.bounds = bounds;
  };

  P.spawn = function (kind, x, y, z, opts) {
    var build = MODELS[kind];
    if (!build) return null;
    var built = build();
    var g = built.group;
    var restY = built.shape === 'sphere' ? built.radius :
      (built.shape === 'box' ? built.he.y : built.halfH);
    var prop = {
      id: ++P.serial,
      kind: kind,
      def: built,
      mesh: g,
      radius: built.radius !== undefined ? built.radius :
        Math.max(built.he.x, built.he.y, built.he.z) * 1.02,
      pos: new THREE.Vector3(x, y === undefined ? restY + 0.02 : y, z || 0),
      vel: new THREE.Vector3(),
      ang: new THREE.Vector3(),
      quat: new THREE.Quaternion(),
      lastPos: new THREE.Vector3(x, y === undefined ? restY + 0.02 : y, z || 0),
      lastQuat: new THREE.Quaternion(),
      hp: built.hp,
      maxHp: built.hp,
      held: false,
      grounded: false,
      sleep: 0,
      alive: true,
      weapon: built.weapon || null,
      firearm: built.firearm || null
    };
    if (opts && opts.rotY !== undefined) {
      prop.quat.setFromAxisAngle(UP, opts.rotY);
      prop.yaw = opts.rotY;
    }
    g.userData.prop = prop;
    g.traverse(function (c) { c.userData.prop = prop; });
    g.position.copy(prop.pos);
    g.quaternion.copy(prop.quat);
    P.scene.add(g);
    P.list.push(prop);
    return prop;
  };

  // Register a prop built by hand (e.g. a torn-off limb) so it gets the same
  // gravity, ground contact, pair collisions and throwing as everything else.
  P.addCustom = function (kind, def, mesh) {
    var prop = {
      id: ++P.serial,
      kind: kind,
      def: def,
      mesh: mesh,
      radius: def.radius,
      pos: new THREE.Vector3(),
      vel: new THREE.Vector3(),
      ang: new THREE.Vector3(),
      quat: new THREE.Quaternion(),
      lastPos: new THREE.Vector3(),
      lastQuat: new THREE.Quaternion(),
      hp: def.hp,
      maxHp: def.hp,
      held: false,
      grounded: false,
      sleep: 0,
      alive: true,
      weapon: def.weapon || null,
      firearm: def.firearm || null
    };
    mesh.userData.prop = prop;
    mesh.traverse(function (c) { c.userData.prop = prop; });
    P.scene.add(mesh);
    P.list.push(prop);
    return prop;
  };

  // Take a prop out of the world without destroying it (it goes in the bag).
  P.park = function (prop) {
    prop.held = false;
    prop.vel.set(0, 0, 0);
    prop.ang.set(0, 0, 0);
    if (prop.mesh.parent) prop.mesh.parent.remove(prop.mesh);
    var i = P.list.indexOf(prop);
    if (i >= 0) P.list.splice(i, 1);
  };

  P.unpark = function (prop, pos, quat) {
    if (pos) prop.pos.copy(pos);
    if (quat) prop.quat.copy(quat);
    prop.vel.set(0, 0, 0);
    prop.ang.set(0, 0, 0);
    prop.sleep = 0;
    prop.grounded = false;
    prop.alive = true;
    prop.mesh.position.copy(prop.pos);
    prop.mesh.quaternion.copy(prop.quat);
    P.scene.add(prop.mesh);
    if (P.list.indexOf(prop) < 0) P.list.push(prop);
    return prop;
  };

  P.hurt = function (prop, dmg, point) {
    if (!prop.alive || !prop.def.breakable) return false;
    prop.hp -= dmg;
    if (prop.hp > 0 && prop.kind === 'barrel') {
      prop.mesh.scale.setScalar(0.96 + 0.04 * (prop.hp / prop.maxHp));
    }
    if (prop.hp <= 0) {
      var pt = point || prop.pos;
      spawnDebris(prop, pt, prop.def.frag.n);
      if (typeof FX !== 'undefined') {
        FX.ring(new THREE.Vector3(pt.x, Math.max(0.05, pt.y), pt.z), 0xd8d2c2, 0.7);
        FX.dust(new THREE.Vector3(pt.x, Math.max(0, pt.y), pt.z), 0.5);
      }
      if (typeof Sfx !== 'undefined' && Sfx.crate) Sfx.crate();
      P.remove(prop);
      return true;
    }
    return false;
  };

  P.remove = function (prop) {
    prop.alive = false;
    if (prop.mesh.parent) prop.mesh.parent.remove(prop.mesh);
    var i = P.list.indexOf(prop);
    if (i >= 0) P.list.splice(i, 1);
  };

  P.clear = function () {
    for (var i = P.list.length - 1; i >= 0; i--) P.remove(P.list[i]);
    for (var j = P.debris.length - 1; j >= 0; j--) {
      P.scene.remove(P.debris[j].mesh);
      P.debris[j].mesh.material.dispose();
    }
    P.debris.length = 0;
  };

  P.pickables = function () {
    var out = [];
    for (var i = 0; i < P.list.length; i++) out.push(P.list[i].mesh);
    return out;
  };

  P.step = function (dt, ctx) {
    var i;
    for (i = 0; i < P.list.length; i++) stepProp(P.list[i], dt);
    pairCollisions();
    stepDebris(dt);
    if (ctx && ctx.hitChar) {
      for (i = 0; i < P.list.length; i++) {
        var p = P.list[i];
        if (p.held) continue;
        var speed = p.vel.length();
        if (speed > 5) ctx.hitChar(p, speed);
      }
    }
  };

  return P;
})();
