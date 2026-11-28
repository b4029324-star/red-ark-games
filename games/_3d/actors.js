/* RED ARK GAMES — one low-poly humanoid builder shared by the fighting,
   western and story titles. Everything is boxes and a sphere: no assets. */
(function () {
  'use strict';
  var A = {};

  function mat(color, rough) {
    return new THREE.MeshStandardMaterial({
      color: color, roughness: rough === undefined ? 0.75 : rough, metalness: 0.06
    });
  }

  A.figure = function (o) {
    o = o || {};
    var g = new THREE.Group();
    var scale = o.scale || 1;
    var cloth = mat(o.cloth === undefined ? 0x2e3440 : o.cloth);
    var skin = mat(o.skin === undefined ? 0xc9926e : o.skin, 0.82);
    var accent = mat(o.accent === undefined ? 0xc81f36 : o.accent, 0.55);
    var dark = mat(0x14181f, 0.9);

    var hips = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.22, 0.28), dark);
    hips.position.y = 0.86;
    var torso = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.72, 0.32), cloth);
    torso.position.y = 1.28;
    var chest = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.34), accent);
    chest.position.y = 1.52;
    var neck = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.1, 0.14), skin);
    neck.position.y = 1.68;
    var head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 14, 12), skin);
    head.position.y = 1.85;
    if (o.visor) {
      var visor = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.04), mat(o.visor, 0.35));
      visor.position.set(0, 1.86, -0.17);
      g.add(visor);
    }
    var hat = null;
    if (o.hat === 'cowboy') {
      hat = new THREE.Group();
      var brim = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 16), mat(0x3b2a1c, 0.95));
      var crown = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.16, 12), mat(0x4a3423, 0.95));
      crown.position.y = 0.09;
      hat.add(brim); hat.add(crown);
      hat.position.y = 1.98;
    } else if (o.hat === 'hood') {
      hat = new THREE.Mesh(new THREE.SphereGeometry(0.24, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.62), mat(o.clothHood === undefined ? 0x1b1d24 : o.clothHood, 0.95));
      hat.position.y = 1.9;
    } else if (o.hat === 'helmet') {
      hat = new THREE.Mesh(new THREE.SphereGeometry(0.21, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat(o.helmet === undefined ? 0x555f6e : o.helmet, 0.4));
      hat.position.y = 1.88;
    }

    function limb(x, y, len, w, m) {
      var pivot = new THREE.Group();
      pivot.position.set(x, y, 0);
      var seg = new THREE.Mesh(new THREE.BoxGeometry(w, len, w), m);
      seg.position.y = -len / 2;
      pivot.add(seg);
      return pivot;
    }

    var armL = limb(-0.36, 1.55, 0.62, 0.15, cloth);
    var armR = limb(0.36, 1.55, 0.62, 0.15, cloth);
    var handL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.14, 0.14), skin);
    handL.position.y = -0.68;
    armL.add(handL);
    var handR = handL.clone();
    handR.position.y = -0.68;
    armR.add(handR);

    var legL = limb(-0.15, 0.86, 0.8, 0.18, dark);
    var legR = limb(0.15, 0.86, 0.8, 0.18, dark);
    var footL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.1, 0.3), mat(0x0d0f13, 0.95));
    footL.position.set(0, -0.82, -0.06);
    legL.add(footL);
    var footR = footL.clone();
    legR.add(footR);

    g.add(hips); g.add(torso); g.add(chest); g.add(neck); g.add(head);
    g.add(armL); g.add(armR); g.add(legL); g.add(legR);
    if (hat) g.add(hat);

    g.traverse(function (m) { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    g.scale.setScalar(scale);
    g.userData = {
      head: head, hat: hat, armL: armL, armR: armR, legL: legL, legR: legR,
      mats: [cloth, skin, accent, dark], flash: 0, phase: Math.random() * 6.28
    };
    return g;
  };

  /* Walk cycle; pass moving=false for an idle sway. */
  A.anim = function (g, t, moving, swing) {
    var u = g.userData;
    if (!u || !u.legL) return;
    var amp = (moving ? 0.62 : 0.1) * (swing === undefined ? 1 : swing);
    var s = Math.sin(t * 8.5 + u.phase) * amp;
    u.legL.rotation.x = s;
    u.legR.rotation.x = -s;
    u.armL.rotation.x = -s * 0.85;
    u.armR.rotation.x = s * 0.85;
    g.rotation.z = Math.sin(t * 4.2 + u.phase) * (moving ? 0.03 : 0.01);
  };

  A.hit = function (g, colour) {
    var u = g.userData;
    if (!u) return;
    u.flash = 0.22;
    u.hitColour = colour === undefined ? 0xff4a5a : colour;
  };

  A.tick = function (g, dt) {
    var u = g.userData;
    if (!u) return;
    if (u.flash > 0) {
      u.flash = Math.max(0, u.flash - dt);
      var k = u.flash / 0.22;
      for (var i = 0; i < u.mats.length; i++) {
        u.mats[i].emissive = u.mats[i].emissive || new THREE.Color(0x000000);
        u.mats[i].emissive.setHex(u.hitColour || 0xff4a5a).multiplyScalar(k * 1.4);
      }
    }
  };

  A.punchPose = function (g, phase) {
    var u = g.userData;
    if (!u) return;
    u.armR.rotation.x = -1.9 * phase;
    u.armL.rotation.x = 0.5 * phase;
    u.armR.rotation.z = -0.4 * phase;
  };

  window.RedArkActors = A;
})();
