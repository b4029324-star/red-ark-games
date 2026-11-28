'use strict';
/* Animal and human rigs, animated from the existing simulation state. */

(function () {
  const G3 = window.G3;
  const S = G3.S;
  const V = new THREE.Vector3();

  function mat(color, rough) {
    return new THREE.MeshStandardMaterial({ color, roughness: rough === undefined ? 0.9 : rough, flatShading: false });
  }
  function box(w, h, d, color) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat(color));
    m.castShadow = true; m.receiveShadow = true;
    return m;
  }
  function legMesh(w, h, color) {
    const geo = new THREE.CylinderGeometry(w * 0.8, w, h, 6);
    geo.translate(0, -h / 2, 0);
    const m = new THREE.Mesh(geo, mat(color));
    m.castShadow = true;
    return m;
  }

  /* Build a four-legged animal. Origin sits on the ground. */
  function quadruped(o) {
    const g = new THREE.Group();
    const L = o.len, H = o.height, W = o.width;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(H * 0.34, L * 0.62, 6, 10), mat(o.color));
    body.rotation.z = Math.PI / 2;
    body.position.y = H * 0.62;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    // chest and haunches
    const chest = new THREE.Mesh(new THREE.SphereGeometry(H * 0.36, 10, 8), mat(o.color));
    chest.scale.set(1, 0.95, 1.05);
    chest.position.set(0, H * 0.62, L * 0.3);
    chest.castShadow = true; g.add(chest);

    const neck = new THREE.Mesh(new THREE.CylinderGeometry(H * 0.15, H * 0.19, H * 0.42, 7), mat(o.color));
    neck.position.set(0, H * 0.86, L * 0.42);
    neck.rotation.x = -0.55; neck.castShadow = true;
    g.add(neck);

    const head = new THREE.Group();
    const skull = new THREE.Mesh(new THREE.BoxGeometry(H * 0.28, H * 0.28, H * 0.42), mat(o.color));
    skull.castShadow = true; head.add(skull);
    const snout = new THREE.Mesh(new THREE.BoxGeometry(H * 0.17, H * 0.15, H * 0.2), mat(o.dark || o.color));
    snout.position.set(0, -H * 0.05, H * 0.3);
    head.add(snout);
    for (const sx of [-1, 1]) {
      const ear = new THREE.Mesh(new THREE.ConeGeometry(H * 0.07, H * 0.16, 5), mat(o.dark || o.color));
      ear.position.set(sx * H * 0.1, H * 0.17, -H * 0.04);
      head.add(ear);
      const eye = new THREE.Mesh(new THREE.SphereGeometry(H * 0.028, 6, 5),
        new THREE.MeshStandardMaterial({ color: 0x120d08, roughness: 0.3 }));
      eye.position.set(sx * H * 0.1, H * 0.05, H * 0.17);
      head.add(eye);
    }
    head.position.set(0, H * 1.05, L * 0.55);
    g.add(head);

    const legs = [];
    const lw = H * 0.1, lh = H * 0.55;
    const spots = [[-W * 0.3, L * 0.27], [W * 0.3, L * 0.27], [-W * 0.3, -L * 0.27], [W * 0.3, -L * 0.27]];
    for (const [lx, lz] of spots) {
      const leg = legMesh(lw, lh, o.leg || o.color);
      leg.position.set(lx, H * 0.55, lz);
      g.add(leg); legs.push(leg);
    }

    const tail = new THREE.Mesh(new THREE.CylinderGeometry(H * 0.045, H * 0.06, L * 0.5, 5), mat(o.dark || o.color));
    tail.position.set(0, H * 0.72, -L * 0.48);
    tail.rotation.x = 0.7;
    tail.castShadow = true;
    g.add(tail);

    // species extras
    if (o.kind === 'deer') {
      for (const sx of [-1, 1]) {
        const antler = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 0.55, 4), mat(0x6b5236));
        antler.position.set(sx * H * 0.11, H * 0.28, 0);
        antler.rotation.z = sx * 0.5; antler.rotation.x = -0.3;
        head.add(antler);
      }
    }
    if (o.kind === 'boar') {
      for (const sx of [-1, 1]) {
        const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.03, 0.2, 4), mat(0xe8e0c8, 0.4));
        tusk.position.set(sx * H * 0.06, -H * 0.11, H * 0.39);
        tusk.rotation.set(-1.1, 0, sx * 0.2);
        head.add(tusk);
      }
      const mane = new THREE.Mesh(new THREE.BoxGeometry(W * 0.6, H * 0.16, L * 0.5), mat(0x3b2a20));
      mane.position.set(0, H * 0.95, L * 0.1); g.add(mane);
    }
    if (o.kind === 'rabbit') {
      for (const sx of [-1, 1]) {
        const ear = new THREE.Mesh(new THREE.CapsuleGeometry(H * 0.05, H * 0.3, 3, 6), mat(o.color));
        ear.position.set(sx * H * 0.09, H * 0.28, 0);
        ear.rotation.x = -0.2; head.add(ear);
      }
    }
    if (o.kind === 'lion' || o.kind === 'sabre') {
      const mane = new THREE.Mesh(new THREE.IcosahedronGeometry(H * 0.3, 1), mat(o.mane || 0x8a6335));
      mane.position.set(0, H * 1.02, L * 0.5);
      mane.scale.set(1.15, 1.1, 0.7);
      mane.castShadow = true;
      if (o.kind === 'lion') g.add(mane);
      for (const sx of [-1, 1]) {
        const fang = new THREE.Mesh(new THREE.ConeGeometry(0.035, o.kind === 'sabre' ? 0.34 : 0.12, 4), mat(0xf0ead2, 0.35));
        fang.position.set(sx * H * 0.07, -H * 0.12, H * 0.4);
        fang.rotation.x = Math.PI;
        head.add(fang);
      }
      const tuft = new THREE.Mesh(new THREE.SphereGeometry(H * 0.07, 6, 5), mat(o.dark || 0x6b4a2a));
      tuft.position.set(0, H * 0.55, -L * 0.72);
      g.add(tuft);
    }
    // tameable beasts get a small prey marker ring reference
    g.userData = { legs, head, body, tail, kind: o.kind };
    return g;
  }

  /* A standing raider with a spear. */
  function humanRig(color, accent) {
    const g = new THREE.Group();
    const skin = mat(0x8d6247), cloth = mat(color);
    const torso = box(0.42, 0.62, 0.26, color);
    torso.position.y = 1.02; torso.material = cloth; g.add(torso);
    const hips = box(0.34, 0.22, 0.24, accent); hips.position.y = 0.66; g.add(hips);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.15, 10, 8), skin);
    head.position.y = 1.46; head.castShadow = true; g.add(head);
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.155, 10, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), mat(0x241812));
    hair.position.y = 1.48; g.add(hair);
    const legs = [];
    for (const sx of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.07, 0.66, 6), skin);
      l.geometry.translate(0, -0.33, 0);
      l.position.set(sx * 0.12, 0.66, 0);
      l.castShadow = true; g.add(l); legs.push(l);
    }
    const arms = [];
    for (const sx of [-1, 1]) {
      const a = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.05, 0.56, 6), skin);
      a.geometry.translate(0, -0.28, 0);
      a.position.set(sx * 0.26, 1.28, 0);
      a.rotation.z = sx * -0.12;
      a.castShadow = true; g.add(a); arms.push(a);
    }
    const spear = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 2.1, 5), mat(0x7a5a34));
    spear.position.set(0.3, 1.0, 0.1); spear.rotation.x = 0.12; g.add(spear);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.3, 5), mat(0x9a9a94, 0.5));
    tip.position.set(0.3, 2.12, 0.1); g.add(tip);
    g.userData = { legs, arms, kind: 'warrior' };
    return g;
  }

  const SPECIES_RIG = {
    rabbit: { len: 0.55, height: 0.32, width: 0.3, color: 0xcfc3a8, dark: 0xb0a288 },
    deer: { len: 1.75, height: 1.25, width: 0.5, color: 0xa87a4c, dark: 0x7d5734, leg: 0x8d6238 },
    boar: { len: 1.5, height: 0.92, width: 0.62, color: 0x5c4232, dark: 0x3d2b21 },
    wolf: { len: 1.55, height: 0.86, width: 0.45, color: 0x8e9099, dark: 0x5d6068 },
    lion: { len: 1.85, height: 1.02, width: 0.55, color: 0xc9a05c, dark: 0x9c7639, mane: 0x7d5a2f },
    sabre: { len: 2.0, height: 1.12, width: 0.6, color: 0xd9c393, dark: 0xa8915f, mane: 0xb8a273 }
  };

  function rigFor(c) {
    if (c.kind === 'warrior') {
      const camp = c.camp;
      return humanRig(camp ? camp.color : 0xa8443a, 0x6f4a2a);
    }
    const cfg = SPECIES_RIG[c.kind] || SPECIES_RIG.deer;
    const o = Object.assign({ kind: c.kind }, cfg);
    const g = quadruped(o);
    g.scale.setScalar((c.scale || 1) * 1.0);
    return g;
  }

  G3.initActors = function (scene) {
    G3.actorGroup = new THREE.Group();
    scene.add(G3.actorGroup);
    G3.creatureMeshes = new Map();

    // taming cue: a flat ring on the ground that fills as a beast trusts you
    const ringGeo = new THREE.RingGeometry(0.55, 0.72, 24, 1, 0, Math.PI * 2);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x8fe0e8, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    G3.tameRing = new THREE.Mesh(ringGeo, ringMat);
    G3.tameRing.rotation.x = -Math.PI / 2;
    G3.tameRing.visible = false;
    scene.add(G3.tameRing);

    G3.baitGroup = new THREE.Group();
    scene.add(G3.baitGroup);
    G3.baitMeshes = [];
    G3.corpseGroup = new THREE.Group();
    scene.add(G3.corpseGroup);
    G3.corpseMeshes = [];
    G3.arrowGroup = new THREE.Group();
    scene.add(G3.arrowGroup);
  };

  function makeBait() {
    const g = new THREE.Group();
    const meat = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28, 0), mat(0x8c3f34, 0.7));
    meat.castShadow = true; g.add(meat);
    const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 5), mat(0xd8cfb4, 0.6));
    bone.rotation.z = Math.PI / 2; bone.position.y = -0.1; g.add(bone);
    const glow = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.62, 20), new THREE.MeshBasicMaterial({ color: 0xe8b070, transparent: true, opacity: 0.4, side: THREE.DoubleSide }));
    glow.rotation.x = -Math.PI / 2; glow.position.y = -0.22; g.add(glow);
    return g;
  }
  function makeArrow() {
    const g = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.8, 4), mat(0xb08a55));
    shaft.rotation.x = Math.PI / 2; g.add(shaft);
    const head = new THREE.Mesh(new THREE.ConeGeometry(0.04, 0.14, 4), mat(0x9aa0a4, 0.4));
    head.rotation.x = -Math.PI / 2; head.position.z = 0.45; g.add(head);
    return g;
  }
  function makeCorpse(c) {
    const g = new THREE.Group();
    const cfg = SPECIES_RIG[c.kind];
    const color = cfg ? cfg.color : 0x8a3a2a;
    const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.42, 0.7, 5, 8), mat(color, 0.95));
    body.rotation.z = Math.PI / 2; body.position.y = 0.42; body.castShadow = true;
    g.add(body);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 8, 6), mat(color, 0.95));
    head.position.set(0, 0.3, 0.85); g.add(head);
    return g;
  }

  /* ---------- player rig ---------- */
  G3.initPlayer = function (scene) {
    const g = new THREE.Group();
    const skin = mat(0x9a6c4c), hide = mat(0x6f553a), hair = mat(0x241a12);
    const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.26, 0.5, 5, 10), hide);
    torso.position.y = 1.12; torso.castShadow = true; g.add(torso);
    const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.29, 0.29, 0.14, 10), mat(0x4a3423));
    belt.position.y = 0.86; g.add(belt);
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.19, 12, 10), skin);
    head.position.y = 1.62; head.castShadow = true; g.add(head);
    const hairMesh = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 10, 0, Math.PI * 2, 0, Math.PI * 0.6), hair);
    hairMesh.position.y = 1.64; g.add(hairMesh);
    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.12, 5), skin);
    nose.position.set(0, 1.6, 0.19); nose.rotation.x = Math.PI / 2; g.add(nose);
    const legs = [], arms = [];
    for (const sx of [-1, 1]) {
      const l = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.085, 0.82, 7), skin);
      l.geometry.translate(0, -0.41, 0);
      l.position.set(sx * 0.13, 0.84, 0);
      l.castShadow = true; g.add(l); legs.push(l);
      const a = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.065, 0.62, 7), skin);
      a.geometry.translate(0, -0.31, 0);
      a.position.set(sx * 0.3, 1.38, 0);
      a.castShadow = true; g.add(a); arms.push(a);
    }
    // weapons in the right hand
    const weapons = {};
    const club = new THREE.Group();
    const clubStick = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, 0.95, 6), mat(0x6f4f30));
    clubStick.position.y = 0.45; club.add(clubStick);
    const clubHead = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), mat(0x5c4630));
    clubHead.position.y = 0.98; clubHead.castShadow = true; club.add(clubHead);
    const spear = new THREE.Group();
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.9, 6), mat(0x8a6338));
    shaft.position.y = 0.55; spear.add(shaft);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(0.075, 0.34, 5), mat(0xa8a49a, 0.45));
    tip.position.y = 1.55; spear.add(tip);
    const bow = new THREE.Group();
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.028, 6, 14, Math.PI * 1.15), mat(0x7a5a34));
    arc.rotation.z = Math.PI * 0.42; bow.add(arc);
    const string = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 1.05, 3), mat(0xd8d0bc));
    string.position.x = 0.12; bow.add(string);
    weapons.club = club; weapons.spear = spear; weapons.bow = bow;
    for (const k in weapons) { weapons[k].position.set(0, -0.06, 0); weapons[k].rotation.x = 0.35; arms[1].add(weapons[k]); weapons[k].visible = false; }
    g.userData = { legs, arms, weapons, head };
    g.position.y = 0;
    scene.add(g);
    G3.playerMesh = g;
  };

  /* ---------- per-frame sync ---------- */
  G3.syncActors = function (dt) {
    const now = G.time;
    // creatures
    for (const c of G.creatures) {
      let m = G3.creatureMeshes.get(c);
      if (!m) {
        m = rigFor(c);
        G3.actorGroup.add(m);
        G3.creatureMeshes.set(c, m);
      }
      const x = G3.toX(c.x), z = G3.toZ(c.y);
      const visible = !c.dead;
      m.visible = visible;
      if (c.dead) continue;
      m.position.set(x, G3.groundY(x, z) + (c.downed ? -0.35 : 0), z);
      m.rotation.y = -c.angle + Math.PI / 2;
      if (c.downed) { m.rotation.z = Math.PI / 2; m.position.y += 0.25; }
      else m.rotation.z = 0;

      const speed = Math.hypot(c.vx || 0, c.vy || 0);
      const ud = m.userData;
      if (ud.legs) {
        const gait = Math.sin(c.anim * 8);
        const amp = G.clamp(speed / 90, 0.08, 0.85);
        ud.legs.forEach((l, i) => {
          l.rotation.x = (i % 2 === 0 ? gait : -gait) * amp + (c.downed ? 0.6 : 0);
        });
        if (ud.head) {
          ud.head.rotation.x = Math.sin(c.anim * 2.2) * 0.05 + (c.state === 'eat' ? 0.7 : 0);
          ud.head.position.y = (ud.head.userData.baseY || (ud.head.position.y));
        }
        if (ud.body) ud.body.position.y = ud.body.userData.baseY || ud.body.position.y;
      }
      if (ud.arms) {
        const gait = Math.sin(c.anim * 6);
        ud.arms[0].rotation.x = gait * 0.5;
        ud.arms[1].rotation.x = -gait * 0.5;
        if (ud.legs) {
          ud.legs[0].rotation.x = -gait * 0.6;
          ud.legs[1].rotation.x = gait * 0.6;
        }
      }
      // hurt flash
      m.traverse(o => {
        if (o.isMesh && o.material && o.material.emissive) {
          if (c.hurtFlash > 0) { o.material.emissive.setRGB(0.5, 0.05, 0.03); }
          else if (o.material.emissive.r !== 0) o.material.emissive.setRGB(0, 0, 0);
        }
      });
    }

    // companions idle glow ring and downed marker
    const lured = G.creatures.find(c => !c.dead && (c.state === 'eat' || c.state === 'lured') && c.tameProgress > 0);
    if (lured) {
      const x = G3.toX(lured.x), z = G3.toZ(lured.y);
      G3.tameRing.visible = true;
      G3.tameRing.position.set(x, G3.groundY(x, z) + 0.06, z);
      G3.tameRing.rotation.z = now * 0.4;
      const s = 0.7 + lured.tameProgress * 0.6;
      G3.tameRing.scale.set(s, s, s);
      G3.tameRing.material.opacity = 0.35 + Math.sin(now * 4) * 0.15;
    } else G3.tameRing.visible = false;

    // player
    const p = G.player;
    const pm = G3.playerMesh;
    if (pm) {
      const px = G3.toX(p.x), pz = G3.toZ(p.y);
      pm.position.set(px, G3.groundY(px, pz), pz);
      pm.rotation.y = -p.angle + Math.PI / 2;
      if (p.dead) pm.rotation.z = Math.PI / 2;
      else pm.rotation.z = 0;
      const ud = pm.userData;
      const stride = Math.sin(p.walkPhase) * (p.moving ? (p.sprintF ? 0.85 : 0.55) : 0.02);
      if (ud.legs) { ud.legs[0].rotation.x = stride; ud.legs[1].rotation.x = -stride; }
      if (ud.arms) {
        const swing = p.swing > 0 ? Math.sin((1 - p.swing / 0.22) * Math.PI) * 1.7 : 0;
        ud.arms[0].rotation.x = -stride * 0.8;
        ud.arms[1].rotation.x = stride * 0.8 - swing;
        for (const k in ud.weapons) ud.weapons[k].visible = (k === p.equip);
      }
      // torch light
      if (p.torchLit) {
        if (!G3.torchLight) {
          G3.torchLight = new THREE.PointLight(0xffb066, 3.2, 18, 2);
          pm.add(G3.torchLight);
          G3.torchLight.position.set(0.35, 1.6, 0.2);
        }
        G3.torchLight.visible = true;
        G3.torchLight.intensity = 2.6 + Math.sin(now * 13) * 0.5;
      } else if (G3.torchLight) G3.torchLight.visible = false;
    }

    // baits
    while (G3.baitMeshes.length < G.baits.length) {
      const b = makeBait();
      G3.baitGroup.add(b);
      G3.baitMeshes.push(b);
    }
    G.baits.forEach((b, i) => {
      const m = G3.baitMeshes[i];
      if (!m) return;
      m.visible = true;
      const x = G3.toX(b.x), z = G3.toZ(b.y);
      m.position.set(x, G3.groundY(x, z) + 0.28 + Math.sin(now * 2 + i) * 0.04, z);
    });
    for (let i = G.baits.length; i < G3.baitMeshes.length; i++) G3.baitMeshes[i].visible = false;

    // arrows
    while (G3.arrowGroup.children.length < G.projectiles.length) G3.arrowGroup.add(makeArrow());
    G3.arrowGroup.children.forEach((m, i) => {
      const pr = G.projectiles[i];
      if (!pr) { m.visible = false; return; }
      const x = G3.toX(pr.x), z = G3.toZ(pr.y);
      m.visible = true;
      m.position.set(x, G3.groundY(x, z) + 1.0, z);
      m.rotation.y = -Math.atan2(pr.vy, pr.vx) - Math.PI / 2;
      m.rotation.z = 0;
    });

    // corpses
    while (G3.corpseMeshes.length < G.corpses.length) {
      const m = makeCorpse(G.corpses[G3.corpseMeshes.length] || { kind: 'deer' });
      G3.corpseGroup.add(m);
      G3.corpseMeshes.push(m);
    }
    G.corpses.forEach((cp, i) => {
      const m = G3.corpseMeshes[i];
      if (!m) return;
      m.visible = !cp.harvested;
      const x = G3.toX(cp.x), z = G3.toZ(cp.y);
      m.position.set(x, G3.groundY(x, z) + 0.1, z);
      m.rotation.y = -cp.angle;
    });
    for (let i = G.corpses.length; i < G3.corpseMeshes.length; i++) G3.corpseMeshes[i].visible = false;
  };
})();
