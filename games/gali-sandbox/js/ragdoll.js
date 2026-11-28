// Verlet ragdoll: 7 particles, distance constraints, drawn as capsule-ish segments.
var Ragdoll = (function () {
  var UP = new THREE.Vector3(0, 1, 0);
  var sphereGeo = new THREE.SphereGeometry(1, 12, 10);
  var cylGeo = new THREE.CylinderGeometry(1, 1, 1, 8, 1, true);
  var boxGeo = new THREE.BoxGeometry(1, 1, 1);

  function makeMat(color, rough) {
    return new THREE.MeshStandardMaterial({
      color: color, roughness: rough === undefined ? 0.75 : rough, metalness: 0.05,
      transparent: true, opacity: 1
    });
  }

  function Ragdoll(scene, opts) {
    opts = opts || {};
    var s = opts.scale || 1;
    var x = opts.x || 0;
    var y = opts.y || 0;
    var z = opts.z || 0;

    this.scene = scene;
    this.scale = s;
    this.group = new THREE.Group();
    this.group.position.set(x, y, z);
    scene.add(this.group);

    this.matSkin = makeMat(opts.skin || 0xc98f6a, 0.7);
    this.matShirt = makeMat(opts.shirt || 0xd8542f, 0.8);
    this.matPants = makeMat(opts.pants || 0x2b3340, 0.85);
    this.matBoot = makeMat(opts.boot || 0x191c22, 0.6);

    var defs = [
      ['hips', 0, 0.92, 0, 0.17, this.matPants],
      ['chest', 0, 1.38, 0, 0.21, this.matShirt],
      ['head', 0, 1.7, 0, 0.17, this.matSkin],
      ['lhand', -0.46, 1.22, 0.02, 0.1, this.matSkin],
      ['rhand', 0.46, 1.22, 0.02, 0.1, this.matSkin],
      ['lfoot', -0.17, 0.1, 0.02, 0.13, this.matBoot],
      ['rfoot', 0.17, 0.1, 0.02, 0.13, this.matBoot]
    ];

    var parts = {};
    this.list = [];
    for (var i = 0; i < defs.length; i++) {
      var d = defs[i];
      var p = {
        name: d[0],
        x: x + d[1] * s,
        y: y + d[2] * s,
        z: z + d[3] * s,
        px: x + d[1] * s,
        py: y + d[2] * s,
        pz: z + d[3] * s,
        r: d[4] * s,
        fixed: false
      };
      parts[d[0]] = p;
      this.list.push(p);
    }
    this.p = parts;

    function len(a, b) {
      var dx = parts[a].x - parts[b].x, dy = parts[a].y - parts[b].y, dz = parts[a].z - parts[b].z;
      return Math.sqrt(dx * dx + dy * dy + dz * dz);
    }

    var bones = [
      ['hips', 'chest'], ['chest', 'head'], ['chest', 'lhand'], ['chest', 'rhand'],
      ['hips', 'lfoot'], ['hips', 'rfoot'], ['lfoot', 'rfoot'], ['hips', 'lhand'],
      ['hips', 'rhand']
    ];
    this.constraints = [];
    for (var b = 0; b < bones.length; b++) {
      var a1 = parts[bones[b][0]], a2 = parts[bones[b][1]];
      this.constraints.push({
        a: a1, b: a2,
        rest: len(bones[b][0], bones[b][1]),
        stiff: (b < 6) ? 1 : 0.55
      });
    }

    // meshes
    var self = this;
    this.limbs = [];
    function addLimb(pa, pb, mat, r1, r2, name) {
      var m = new THREE.Mesh(cylGeo, mat);
      m.userData.a = pa; m.userData.b = pb;
      m.userData.r1 = r1; m.userData.r2 = r2;
      m.userData.name = name;
      self.group.add(m);
      self.limbs.push(m);
    }
    this.spheres = [];
    function addBall(part, mat, r, name) {
      var m = new THREE.Mesh(sphereGeo, mat);
      m.scale.setScalar(r);
      m.position.set(part.x - x, part.y - y, part.z - z);
      m.userData.part = part;
      m.userData.name = name;
      self.group.add(m);
      self.spheres.push(m);
    }

    addLimb(parts.hips, parts.chest, this.matShirt, 0.22, 0.24, 'torso');
    addLimb(parts.chest, parts.head, this.matSkin, 0.09, 0.09, 'head');
    addLimb(parts.chest, parts.lhand, this.matShirt, 0.08, 0.07, 'armL');
    addLimb(parts.chest, parts.rhand, this.matShirt, 0.08, 0.07, 'armR');
    addLimb(parts.hips, parts.lfoot, this.matPants, 0.11, 0.09, 'legL');
    addLimb(parts.hips, parts.rfoot, this.matPants, 0.11, 0.09, 'legR');

    addBall(parts.head, this.matSkin, 0.17 * s, 'head');
    addBall(parts.lhand, this.matSkin, 0.1 * s, 'armL');
    addBall(parts.rhand, this.matSkin, 0.1 * s, 'armR');

    if (opts.missing) {
      for (var mk in opts.missing) if (opts.missing[mk]) this.hidePart(mk);
    }

    this.age = 0;
    this.dead = false;
    this.opacity = 1;
    this.sleep = 0;
  }

  // a corpse keeps the silhouette of the body it came from
  Ragdoll.prototype.hidePart = function (name) {
    var i;
    for (i = 0; i < this.limbs.length; i++) {
      if (this.limbs[i].userData.name === name) this.limbs[i].visible = false;
    }
    for (i = 0; i < this.spheres.length; i++) {
      if (this.spheres[i].userData.name === name) this.spheres[i].visible = false;
    }
  };

  Ragdoll.prototype.addVelocity = function (vx, vy, vz) {
    for (var i = 0; i < this.list.length; i++) {
      var p = this.list[i];
      p.x += vx * 0.016;
      p.y += vy * 0.016;
      p.z += vz * 0.016;
    }
  };

  Ragdoll.prototype.impulse = function (x, y, z, vx, vy, vz, radius) {
    radius = radius || 1.1;
    for (var i = 0; i < this.list.length; i++) {
      var p = this.list[i];
      var dx = p.x - x, dy = p.y - y, dz = p.z - z;
      var d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < radius * radius) {
        var falloff = 1 - Math.sqrt(d2) / radius;
        p.px -= vx * falloff * 0.02;
        p.py -= vy * falloff * 0.02;
        p.pz -= vz * falloff * 0.02;
      }
    }
  };

  Ragdoll.prototype.step = function (dt, bounds) {
    var g = -30;
    var damp = 0.995;
    var i, p;

    for (i = 0; i < this.list.length; i++) {
      p = this.list[i];
      if (p.fixed) continue;
      var vx = (p.x - p.px) * damp;
      var vy = (p.y - p.py) * damp;
      var vz = (p.z - p.pz) * damp;
      p.px = p.x; p.py = p.y; p.pz = p.z;
      p.x += vx;
      p.y += vy + g * dt * dt;
      p.z += vz;
    }

    for (var it = 0; it < 5; it++) {
      for (i = 0; i < this.constraints.length; i++) {
        var c = this.constraints[i];
        var a = c.a, b = c.b;
        var dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
        var dist = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.0001;
        var diff = (dist - c.rest) / dist * 0.5 * c.stiff;
        dx *= diff; dy *= diff; dz *= diff;
        if (!a.fixed) { a.x += dx; a.y += dy; a.z += dz; }
        if (!b.fixed) { b.x -= dx; b.y -= dy; b.z -= dz; }
      }

      for (i = 0; i < this.list.length; i++) {
        p = this.list[i];
        if (p.y < p.r) {
          p.y = p.r;
          // ground friction via previous position
          p.px += (p.x - p.px) * 0.5;
          p.pz += (p.z - p.pz) * 0.5;
        }
        if (p.x > bounds.x - p.r) p.x = bounds.x - p.r;
        if (p.x < -bounds.x + p.r) p.x = -bounds.x + p.r;
        if (p.z > bounds.z - p.r) p.z = bounds.z - p.r;
        if (p.z < -bounds.z + p.r) p.z = -bounds.z + p.r;
      }
    }
  };

  Ragdoll.prototype.sync = function () {
    var gx = this.group.position.x, gy = this.group.position.y, gz = this.group.position.z;
    var i;
    for (i = 0; i < this.spheres.length; i++) {
      var m = this.spheres[i];
      var p = m.userData.part;
      m.position.set(p.x - gx, p.y - gy, p.z - gz);
    }
    for (i = 0; i < this.limbs.length; i++) {
      var limb = this.limbs[i];
      var a = limb.userData.a, b = limb.userData.b;
      var ax = a.x - gx, ay = a.y - gy, az = a.z - gz;
      var bx = b.x - gx, by = b.y - gy, bz = b.z - gz;
      var dx = bx - ax, dy = by - ay, dz = bz - az;
      var length = Math.sqrt(dx * dx + dy * dy + dz * dz) || 0.001;
      limb.position.set((ax + bx) / 2, (ay + by) / 2, (az + bz) / 2);
      limb.scale.set(
        0.5 * (limb.userData.r1 + limb.userData.r2) * this.scale,
        length,
        0.5 * (limb.userData.r1 + limb.userData.r2) * this.scale
      );
      limb.quaternion.setFromUnitVectors(UP, new THREE.Vector3(dx / length, dy / length, dz / length));
    }
    this.vel = this.vel || new THREE.Vector3();
  };

  Ragdoll.prototype.setOpacity = function (o) {
    var mats = [this.matSkin, this.matShirt, this.matPants, this.matBoot];
    for (var i = 0; i < mats.length; i++) {
      mats[i].opacity = o;
      mats[i].transparent = o < 1;
    }
  };

  Ragdoll.prototype.center = function (out) {
    var h = this.p.hips;
    out.set(h.x, h.y, h.z);
    return out;
  };

  Ragdoll.prototype.dispose = function () {
    this.scene.remove(this.group);
    var mats = [this.matSkin, this.matShirt, this.matPants, this.matBoot];
    for (var i = 0; i < mats.length; i++) mats[i].dispose();
    this.limbs.length = 0;
    this.spheres.length = 0;
  };

  Ragdoll.sharedGeometry = { sphere: sphereGeo, cylinder: cylGeo, box: boxGeo };
  return Ragdoll;
})();
