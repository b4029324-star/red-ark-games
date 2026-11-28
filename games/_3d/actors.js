/* RED ARK GAMES — humanoid builder shared by the fighting, western,
   horror and story titles. Tapered cloth, jointed limbs, a face and a
   contact shadow; still no assets beyond the shared 3D kit. */
(function () {
  'use strict';
  var A = {};

  function mat(color, rough, metal) {
    return new THREE.MeshStandardMaterial({
      color: color, roughness: rough === undefined ? 0.72 : rough,
      metalness: metal === undefined ? 0.04 : metal
    });
  }

  function sphere(r, seg, ring, m) {
    var s = new THREE.Mesh(new THREE.SphereGeometry(r, seg || 20, ring || 14), m);
    return s;
  }

  function joint(parent, y) {
    var p = new THREE.Group();
    p.position.y = y;
    parent.add(p);
    return p;
  }

  A.figure = function (o) {
    o = o || {};
    var g = new THREE.Group();
    var scale = o.scale || 1;

    var skin = mat(o.skin === undefined ? 0xc9926e : o.skin, 0.62);
    var cloth = mat(o.cloth === undefined ? 0x2e3440 : o.cloth, 0.86);
    var sleeve = mat(o.sleeve === undefined ? o.cloth || 0x2e3440 : o.sleeve, 0.88);
    var accent = mat(o.accent === undefined ? 0xc81f36 : o.accent, 0.5, 0.12);
    var leather = mat(o.leather === undefined ? 0x241a15 : o.leather, 0.68);
    var hairMat = mat(o.hair === undefined ? 0x1a1412 : o.hair, 0.9);
    var metal = mat(o.metal === undefined ? 0x9aa2ad : o.metal, 0.32, 0.85);
    var boot = mat(0x120f10, 0.62);
    var eye = mat(0x0d0d10, 0.25);

    /* Legs: tapered thigh and shin, knee joint, boot with a sole. */
    function leg(side) {
      var hip = joint(g, 0.86);
      hip.position.x = 0.135 * side;
      var thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.115, 0.095, 0.44, 14), cloth);
      thigh.position.y = -0.22;
      hip.add(thigh);
      var knee = joint(hip, -0.44);
      var shin = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 0.42, 14), cloth);
      shin.position.y = -0.21;
      knee.add(shin);
      var bootMesh = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.12, 0.3), boot);
      bootMesh.position.set(0, -0.425, -0.055);
      knee.add(bootMesh);
      var sole = new THREE.Mesh(new THREE.BoxGeometry(0.17, 0.03, 0.31), mat(0x080809, 0.95));
      sole.position.set(0, -0.49, -0.055);
      knee.add(sole);
      return { hip: hip, knee: knee };
    }
    var legL = leg(-1), legR = leg(1);

    /* Hips, belt, torso taper, shoulders. */
    var hips = new THREE.Mesh(new THREE.CylinderGeometry(0.235, 0.215, 0.24, 16), cloth);
    hips.position.y = 0.9;
    hips.scale.z = 0.72;
    g.add(hips);
    var belt = new THREE.Mesh(new THREE.CylinderGeometry(0.238, 0.238, 0.06, 18), leather);
    belt.position.y = 1.0;
    belt.scale.z = 0.74;
    g.add(belt);
    var buckle = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.02), metal);
    buckle.position.set(0, 1.0, -0.175);
    g.add(buckle);

    var torso = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.22, 0.5, 18), cloth);
    torso.position.y = 1.28;
    torso.scale.z = 0.68;
    g.add(torso);
    var chest = sphere(0.24, 20, 14, cloth);
    chest.scale.set(1.18, 0.62, 0.78);
    chest.position.y = 1.5;
    g.add(chest);
    var collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.2, 0.11, 16), accent);
    collar.position.y = 1.57;
    collar.scale.z = 0.8;
    g.add(collar);
    var stripe = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.34, 0.02), accent);
    stripe.position.set(0, 1.34, -0.185);
    g.add(stripe);

    var shoulderL = sphere(0.115, 16, 12, sleeve);
    shoulderL.position.set(-0.3, 1.52, 0);
    shoulderL.scale.set(1, 0.9, 0.95);
    g.add(shoulderL);
    var shoulderR = shoulderL.clone();
    shoulderR.position.x = 0.3;
    g.add(shoulderR);

    /* Arms: upper arm, elbow, forearm, hand with a thumb. */
    function arm(side) {
      var sh = joint(g, 1.52);
      sh.position.x = 0.3 * side;
      var upper = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.07, 0.32, 12), sleeve);
      upper.position.y = -0.16;
      sh.add(upper);
      var elbow = joint(sh, -0.32);
      var fore = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.055, 0.3, 12), side < 0 ? sleeve : skin);
      fore.position.y = -0.15;
      elbow.add(fore);
      var hand = sphere(0.062, 12, 10, skin);
      hand.position.y = -0.32;
      hand.scale.set(1, 1.25, 0.8);
      elbow.add(hand);
      var thumb = sphere(0.028, 8, 6, skin);
      thumb.position.set(0.05 * -side, -0.3, -0.02);
      elbow.add(thumb);
      return { shoulder: sh, elbow: elbow, hand: hand };
    }
    var armL = arm(-1), armR = arm(1);

    /* Neck, head, jaw, ears, nose, eyes, brows, hair. */
    var neck = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.075, 0.11, 12), skin);
    neck.position.y = 1.63;
    g.add(neck);
    var head = sphere(0.145, 24, 18, skin);
    head.position.y = 1.79;
    head.scale.set(0.94, 1.08, 0.98);
    g.add(head);
    var jaw = sphere(0.105, 16, 12, skin);
    jaw.position.set(0, 1.71, -0.035);
    jaw.scale.set(0.95, 0.72, 0.9);
    g.add(jaw);
    var nose = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.06, 8), skin);
    nose.rotation.x = Math.PI * 0.55;
    nose.position.set(0, 1.79, -0.145);
    g.add(nose);
    [-1, 1].forEach(function (s) {
      var ear = sphere(0.032, 10, 8, skin);
      ear.position.set(0.132 * s, 1.79, 0.005);
      ear.scale.set(0.5, 1, 0.8);
      g.add(ear);
      var eyeM = sphere(0.017, 10, 8, eye);
      eyeM.position.set(0.055 * s, 1.815, -0.128);
      eyeM.scale.set(1, 0.85, 0.6);
      g.add(eyeM);
      var brow = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.012, 0.014), hairMat);
      brow.position.set(0.055 * s, 1.848, -0.135);
      brow.rotation.z = -0.12 * s;
      g.add(brow);
    });
    var hair = sphere(0.152, 20, 14, hairMat);
    hair.position.set(0, 1.83, 0.012);
    hair.scale.set(0.96, 0.86, 1.0);
    hair.rotation.x = -0.18;
    g.add(hair);

    var hat = null;
    if (o.hat === 'cowboy') {
      hat = new THREE.Group();
      var brim = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.38, 0.025, 28), leather);
      var crown = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.17, 0.18, 18), leather);
      crown.position.y = 0.1;
      var band = new THREE.Mesh(new THREE.CylinderGeometry(0.172, 0.172, 0.035, 18), mat(0x1a1210, 0.7));
      band.position.y = 0.035;
      hat.add(brim); hat.add(crown); hat.add(band);
      hat.position.y = 1.95;
    } else if (o.hat === 'hood') {
      hat = new THREE.Mesh(new THREE.SphereGeometry(0.2, 18, 14, 0, Math.PI * 2, 0, Math.PI * 0.66),
        mat(o.clothHood === undefined ? 0x1b1d24 : o.clothHood, 0.94));
      hat.position.y = 1.85;
    } else if (o.hat === 'helmet') {
      hat = new THREE.Group();
      var dome = new THREE.Mesh(new THREE.SphereGeometry(0.175, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.58),
        mat(o.helmet === undefined ? 0x555f6e : o.helmet, 0.35, 0.4));
      dome.position.y = 1.82;
      var rim = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.02, 8, 24), metal);
      rim.rotation.x = Math.PI / 2;
      rim.position.y = 1.815;
      hat.add(dome); hat.add(rim);
    }
    if (o.visor) {
      var visor = new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.05, 20, 1, true, -1.1, 2.2),
        new THREE.MeshPhysicalMaterial({ color: o.visor, metalness: 0.5, roughness: 0.08, clearcoat: 1, side: THREE.DoubleSide }));
      visor.position.y = 1.815;
      g.add(visor);
    }

    var shadow = Kblob();
    g.add(shadow);

    if (hat) g.add(hat);
    g.traverse(function (m) { if (m.isMesh) { m.castShadow = true; m.receiveShadow = true; } });
    shadow.castShadow = false;
    shadow.receiveShadow = false;
    g.scale.setScalar(scale);
    g.userData = {
      head: head, hat: hat, armL: armL.shoulder, armR: armR.shoulder,
      elbowL: armL.elbow, elbowR: armR.elbow,
      legL: legL.hip, legR: legR.hip, kneeL: legL.knee, kneeR: legR.knee,
      mats: [cloth, skin, accent, leather, sleeve], flash: 0, phase: Math.random() * 6.28,
      shadow: shadow
    };
    return g;
  };

  /* Fallback so a figure still gets a shadow if the kit loaded late. */
  function Kblob() {
    if (window.RedArk3D && window.RedArk3D.blob) return window.RedArk3D.blob(1.15, 0.42);
    var m = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 1.15),
      new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.25, depthWrite: false }));
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.012;
    return m;
  }

  /* Walk / idle cycle with a knee bend and a little shoulder swing. */
  A.anim = function (g, t, moving, swing) {
    var u = g.userData;
    if (!u || !u.legL) return;
    var amp = (moving ? 0.6 : 0.07) * (swing === undefined ? 1 : swing);
    var s = Math.sin(t * 8.2 + u.phase) * amp;
    u.legL.rotation.x = s;
    u.legR.rotation.x = -s;
    if (u.kneeL) u.kneeL.rotation.x = Math.max(0, -s) * 1.3;
    if (u.kneeR) u.kneeR.rotation.x = Math.max(0, s) * 1.3;
    u.armL.rotation.x = -s * 0.8;
    u.armR.rotation.x = s * 0.8;
    if (u.elbowL) u.elbowL.rotation.x = -0.18 - Math.abs(s) * 0.5;
    if (u.elbowR) u.elbowR.rotation.x = -0.18 - Math.abs(s) * 0.5;
    g.rotation.z = Math.sin(t * 4.2 + u.phase) * (moving ? 0.028 : 0.008);
    if (u.head) u.head.rotation.y = Math.sin(t * 0.7 + u.phase) * 0.12;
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
    if (u.elbowR) u.elbowR.rotation.x = -0.9 * (1 - phase);
    if (u.head) u.head.rotation.x = -0.12 * phase;
  };

  window.RedArkActors = A;
})();
