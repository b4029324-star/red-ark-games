// Dismemberment: tears arms, legs and heads off people and drops the pieces as
// tumbling chunks. A decapitated corpse gets its spine pulled out of the neck.
var Dismember = (function () {
  var D = { chunks: [], spines: [], scene: null, blood: null, max: 40 };
  var GRAVITY = 22;
  var UP = new THREE.Vector3(0, 1, 0);
  var boneGeo = new THREE.SphereGeometry(1, 10, 8);
  var discGeo = new THREE.CylinderGeometry(1, 1, 1, 8);
  var boneMat = new THREE.MeshStandardMaterial({ color: 0xe4dcc8, roughness: 0.66, metalness: 0.02 });
  var gristleMat = new THREE.MeshStandardMaterial({ color: 0x7d2320, roughness: 0.5, metalness: 0.02 });
  var tmpV = new THREE.Vector3();
  var tmpQ = new THREE.Quaternion();

  D.init = function (scene, opts) {
    opts = opts || {};
    D.scene = scene;
    D.blood = opts.blood || null;
  };

  function cloneMats(obj) {
    obj.traverse(function (o) {
      if (!o.material) return;
      // the person's own materials are disposed when the body is removed
      o.material = Array.isArray(o.material)
        ? o.material.map(function (m) { return m.clone(); })
        : o.material.clone();
      o.castShadow = true;
    });
  }

  // skull, hair, nose and both eyes are separate children of the body group
  function headGroup(person) {
    var g = new THREE.Group();
    g.position.copy(person.parts.head.getWorldPosition(tmpV));
    D.scene.add(g);
    g.updateMatrixWorld(true);
    person.group.children.slice().forEach(function (m) {
      if (m.userData.part === 'head') g.attach(m);
    });
    return g;
  }

  // A hand-held piece is gripped where a hand would hold it: neck for a head,
  // shoulder for an arm, hip for a leg. Its origin sits at that grip.
  function gripWrap(obj, part, preBox) {
    var box = preBox || new THREE.Box3().setFromObject(obj);
    var c = box.getCenter(new THREE.Vector3());
    var origin = part === 'head'
      ? new THREE.Vector3(c.x, box.min.y + 0.02, c.z)
      : new THREE.Vector3(c.x, box.max.y - 0.02, c.z);
    var g = new THREE.Group();
    g.position.copy(origin);
    D.scene.add(g);
    g.updateMatrixWorld(true);
    g.attach(obj);
    return g;
  }

  // Spine dangling from the neck of a torn-off head.
  function spineUnder(head, count) {
    var sp = makeSpine(count || 9, 0.92);
    sp.rotation.x = Math.PI;
    sp.position.y = -0.03;
    sp.rotation.z = (Math.random() - 0.5) * 0.25;
    head.add(sp);
    head.userData.spine = sp;
    return sp;
  }

  function addChunk(obj, dir) {
    var box = new THREE.Box3().setFromObject(obj);
    var centre = box.getCenter(new THREE.Vector3());
    var hx = (box.max.x - box.min.x) * 0.5;
    var hy = (box.max.y - box.min.y) * 0.5;
    var hz = (box.max.z - box.min.z) * 0.5;
    // tumbling chunks come to rest on their thinnest side, roughly
    var floor = Math.min(0.3, Math.max(0.05, Math.min(hx, hy, hz) * 0.9));
    var g = new THREE.Group();
    g.position.copy(centre);
    D.scene.add(g);
    g.updateMatrixWorld(true);
    g.attach(obj);
    g.rotation.set(Math.random() * 0.6 - 0.3, Math.random() * Math.PI, Math.random() * 0.6 - 0.3);
    var c = {
      group: g,
      vel: new THREE.Vector3(dir.x * 5.5 + (Math.random() - 0.5), 3.4, dir.z * 5.5 + (Math.random() - 0.5)),
      ang: new THREE.Vector3((Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12, (Math.random() - 0.5) * 12),
      floor: floor,
      rest: 0
    };
    D.chunks.push(c);
    while (D.chunks.length > D.max) {
      var old = D.chunks.shift();
      if (old.group.parent) old.group.parent.remove(old.group);
    }
    return c;
  }

  // part: 'armL' | 'armR' | 'legL' | 'legR' | 'head'
  D.rip = function (person, part, dir, opts) {
    if (!person || !person.alive || !person.parts) return null;
    if (person.lost && person.lost[part]) return null;
    dir = dir || { x: 0, z: 1 };
    opts = opts || {};

    var obj = part === 'head' ? headGroup(person) : person.parts[part];
    if (!obj) return null;
    var point = obj.getWorldPosition(new THREE.Vector3());
    var holdBox = null;

    if (part !== 'head') {
      D.scene.attach(obj);
      // the animation still writes to this slot, so leave it a harmless stub
      person.parts[part] = new THREE.Object3D();
    } else {
      point = person.parts.neck.getWorldPosition(new THREE.Vector3());
      // grip the head at the chin, not at the tip of the spine that follows it
      holdBox = new THREE.Box3().setFromObject(obj);
      spineUnder(obj, 9);
    }
    cloneMats(obj);

    var piece;
    if (opts.hand) {
      piece = gripWrap(obj, part, holdBox);
    } else {
      piece = addChunk(obj, dir);
    }

    person.lost = person.lost || {};
    person.lost[part] = true;
    person.noArms = !!(person.lost.armL && person.lost.armR);

    if (part === 'head') {
      person.hp = 0;
    } else {
      // a whole body can be stripped without the victim dying of blood loss first
      var dmg = part.indexOf('arm') === 0 ? 12 : 14;
      // the ripper stands where the tear came from, so the body is thrown away from them
      var from = { x: person.pos.x - dir.x * 0.8, z: person.pos.z - dir.z * 0.8 };
      person.takeHit(dmg, from, 9, 2.6);
      person.angerT = 22;
      person.fear = 3;
    }
    if (D.blood) D.blood(point, part === 'head' ? 2.4 : 1.6);
    return { part: part, point: point, piece: piece && piece.group ? piece.group : piece };
  };

  function makeSpine(count, scale) {
    var g = new THREE.Group();
    var y = 0;
    var i;
    count = count || 9;
    for (i = 0; i < count; i++) {
      var r = (0.062 - i * 0.0035) * (scale || 1);
      var v = new THREE.Mesh(boneGeo, boneMat);
      v.scale.set(r * 1.6, r * 0.8, r * 1.25);
      v.position.set(Math.sin(i * 0.55) * 0.016, y, Math.cos(i * 0.45) * 0.012);
      g.add(v);
      if (i < count - 1) {
        var d = new THREE.Mesh(discGeo, gristleMat);
        d.scale.set(r * 1.15, 0.012, r * 1.0);
        d.position.set(v.position.x, y + 0.026 * (scale || 1), v.position.z);
        g.add(d);
      }
      y += 0.056 * (scale || 1);
    }
    return g;
  }

  // The spine comes out of the neck stump and stays with the corpse.
  D.attachSpine = function (ragdoll, count) {
    if (!ragdoll || !ragdoll.group) return null;
    var g = makeSpine(count || 9, 1);
    g.userData.tilt = (Math.random() - 0.5) * 0.5;
    ragdoll.group.add(g);
    var s = { group: g, ragdoll: ragdoll, t: 0, blood: true };
    D.spines.push(s);
    return s;
  };

  D.update = function (dt, bounds) {
    var i, c;
    bounds = bounds || { x: 30, z: 30 };
    for (i = D.chunks.length - 1; i >= 0; i--) {
      c = D.chunks[i];
      if (c.rest > 1.2) continue;
      c.vel.y -= GRAVITY * dt;
      c.group.position.addScaledVector(c.vel, dt);
      c.group.rotation.x += c.ang.x * dt;
      c.group.rotation.y += c.ang.y * dt;
      c.group.rotation.z += c.ang.z * dt;
      if (c.group.position.y < c.floor) {
        c.group.position.y = c.floor;
        if (c.vel.y < 0) c.vel.y *= -0.22;
        if (Math.abs(c.vel.y) < 0.8) c.vel.y = 0;
        c.vel.x *= 0.72;
        c.vel.z *= 0.72;
        c.ang.multiplyScalar(0.55);
        c.rest += dt;
      }
      var BX = bounds.x - 0.2, BZ = bounds.z - 0.2;
      if (c.group.position.x > BX) { c.group.position.x = BX; c.vel.x *= -0.3; }
      if (c.group.position.x < -BX) { c.group.position.x = -BX; c.vel.x *= -0.3; }
      if (c.group.position.z > BZ) { c.group.position.z = BZ; c.vel.z *= -0.3; }
      if (c.group.position.z < -BZ) { c.group.position.z = -BZ; c.vel.z *= -0.3; }
    }

    for (i = D.spines.length - 1; i >= 0; i--) {
      var s = D.spines[i];
      if (!s.ragdoll.group.parent) { D.spines.splice(i, 1); continue; }
      var rp = s.ragdoll.p;
      s.t += dt;
      var ax = rp.chest.x - rp.hips.x;
      var ay = rp.chest.y - rp.hips.y;
      var az = rp.chest.z - rp.hips.z;
      var len = Math.sqrt(ax * ax + ay * ay + az * az) || 1;
      ax /= len; ay /= len; az /= len;
      var gp = s.ragdoll.group.position;
      s.group.position.set(
        rp.chest.x + ax * 0.1 - gp.x,
        rp.chest.y + ay * 0.1 - gp.y,
        rp.chest.z + az * 0.1 - gp.z
      );
      tmpV.set(ax, ay, az);
      s.group.quaternion.setFromUnitVectors(UP, tmpV);
      s.group.rotateZ(s.group.userData.tilt + Math.sin(s.t * 9) * 0.12 * Math.max(0, 1 - s.t / 2));
      var k = Math.min(1, s.t / 0.45);
      var e = 1 - Math.pow(1 - k, 3);
      s.group.scale.set(0.7 + 0.3 * e, 0.12 + 0.88 * e, 0.7 + 0.3 * e);
    }
  };

  D.clear = function () {
    for (var i = 0; i < D.chunks.length; i++) {
      if (D.chunks[i].group.parent) D.chunks[i].group.parent.remove(D.chunks[i].group);
    }
    D.chunks.length = 0;
    D.spines.length = 0;
  };

  D.count = function () { return D.chunks.length; };
  return D;
})();
