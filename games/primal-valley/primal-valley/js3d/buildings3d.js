'use strict';
/* Village buildings, fires and rival tribe camps in 3D. */

(function () {
  const G3 = window.G3;
  const S = G3.S;

  const stoneMat = () => new THREE.MeshStandardMaterial({ color: 0x6f6c66, roughness: 1, flatShading: true });
  const logGeo = new THREE.CylinderGeometry(0.14, 0.16, 0.9, 6);
  const stoneGeo = new THREE.DodecahedronGeometry(0.3, 0);

  function campfireMesh() {
    const g = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2;
      const s = new THREE.Mesh(stoneGeo, stoneMat());
      s.position.set(Math.cos(a) * 0.85, 0.12, Math.sin(a) * 0.85);
      s.rotation.set(Math.random(), Math.random(), Math.random());
      s.castShadow = true;
      g.add(s);
    }
    for (let i = 0; i < 4; i++) {
      const l = new THREE.Mesh(logGeo, G3.mats.wood);
      l.position.y = 0.24;
      l.rotation.z = Math.PI / 2.6;
      l.rotation.y = (i / 4) * Math.PI;
      l.castShadow = true;
      g.add(l);
    }
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.5, 7), G3.mats.flame);
    flame.position.y = 0.95;
    g.add(flame);
    const ember = new THREE.Mesh(new THREE.ConeGeometry(0.3, 0.9, 6), G3.mats.ember);
    ember.position.y = 0.62;
    g.add(ember);
    const light = new THREE.PointLight(0xffa347, 2.6, 26, 2);
    light.position.y = 1.2;
    g.add(light);
    g.userData = { flame, ember, light };
    return g;
  }

  function hutMesh() {
    const g = new THREE.Group();
    const wall = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.3, 2.1, 10, 1, true), G3.mats.hide);
    wall.position.y = 1.05; wall.castShadow = true; wall.receiveShadow = true;
    wall.material = wall.material.clone();
    wall.material.side = THREE.DoubleSide;
    g.add(wall);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(2.9, 2.0, 10), G3.mats.thatch);
    roof.position.y = 3.0; roof.castShadow = true;
    g.add(roof);
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 2.4, 5), G3.mats.wood);
    post.position.set(1.5, 1.2, 0.9); g.add(post);
    return g;
  }

  function totemMesh() {
    const g = new THREE.Group();
    const cols = [0x8a3b2e, 0x2f4a5a, 0x8a6a2e];
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.42 - i * 0.05, 0.46 - i * 0.05, 0.9, 8),
        new THREE.MeshStandardMaterial({ color: cols[i], roughness: 0.9 }));
      m.position.y = 0.45 + i * 0.9; m.castShadow = true;
      g.add(m);
    }
    const head = new THREE.Mesh(new THREE.SphereGeometry(0.45, 8, 6), G3.mats.wood);
    head.position.y = 3.0; head.scale.set(1, 1.15, 0.9); head.castShadow = true;
    g.add(head);
    const beak = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.6, 5), G3.mats.wood);
    beak.rotation.x = Math.PI / 2; beak.position.set(0, 3.0, 0.5);
    g.add(beak);
    const wings = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.1, 0.3), G3.mats.wood);
    wings.position.y = 2.2; g.add(wings);
    return g;
  }

  function wallMesh() {
    const g = new THREE.Group();
    for (let i = 0; i < 5; i++) {
      const h = 1.7 + Math.random() * 0.5;
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, h, 6), G3.mats.wood);
      p.position.set(-1.4 + i * 0.7, h / 2, 0);
      p.rotation.z = (Math.random() - 0.5) * 0.08;
      p.castShadow = true;
      g.add(p);
    }
    return g;
  }

  function dryingMesh() {
    const g = new THREE.Group();
    for (const x of [-0.9, 0.9]) {
      const p = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 2.0, 5), G3.mats.wood);
      p.position.set(x, 1.0, 0); p.castShadow = true; g.add(p);
    }
    const bar = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.1, 5), G3.mats.wood);
    bar.rotation.z = Math.PI / 2; bar.position.y = 1.85; g.add(bar);
    for (let i = 0; i < 4; i++) {
      const strip = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.6), G3.mats.hide);
      strip.position.set(-0.75 + i * 0.5, 1.5, 0);
      strip.material = strip.material.clone();
      strip.material.side = THREE.DoubleSide;
      g.add(strip);
    }
    return g;
  }

  const FACTORY = { campfire: campfireMesh, hut: hutMesh, totem: totemMesh, wall: wallMesh, drying: dryingMesh };

  G3.buildBuildings = function (scene) {
    const group = new THREE.Group();
    group.name = 'village';
    scene.add(group);
    G3.villageGroup = group;
    G3.fires = [];
    G3.syncBuildings = function () {
      for (const b of G.world.buildings) {
        if (b._m3) continue;
        const maker = FACTORY[b.type];
        if (!maker) continue;
        const m = maker();
        const x = G3.toX(b.x), z = G3.toZ(b.y);
        m.position.set(x, G3.groundY(x, z), z);
        m.rotation.y = Math.random() * Math.PI * 2;
        group.add(m);
        b._m3 = m;
        if (b.type === 'campfire') G3.fires.push(m);
      }
    };
    G3.syncBuildings();
  };

  /* rival tribe camps: huts, fires, banners */
  G3.buildCamps = function (scene) {
    const group = new THREE.Group();
    scene.add(group);
    for (const camp of G.world.camps) {
      const cx = G3.toX(camp.x), cz = G3.toZ(camp.y), cy = G3.groundY(cx, cz);
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2 + 0.4;
        const h = hutMesh();
        const x = cx + Math.cos(a) * 7, z = cz + Math.sin(a) * 7;
        h.position.set(x, G3.groundY(x, z), z);
        h.rotation.y = -a;
        h.scale.setScalar(0.85);
        group.add(h);
      }
      const fire = campfireMesh();
      fire.position.set(cx, cy, cz);
      group.add(fire);
      G3.fires.push(fire);
      // banner
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.1, 4.2, 6), G3.mats.wood);
      pole.position.set(cx + 3, cy + 2.1, cz - 3.2);
      group.add(pole);
      const cloth = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9),
        new THREE.MeshStandardMaterial({ color: new THREE.Color(camp.color), side: THREE.DoubleSide, roughness: 1 }));
      cloth.position.set(cx + 3.8, cy + 3.4, cz - 3.2);
      cloth.userData.sway = true;
      group.add(cloth);
      // skulls on stakes
      for (let i = 0; i < 2; i++) {
        const stake = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.6, 5), G3.mats.wood);
        stake.position.set(cx - 4 + i * 1.2, cy + 0.8, cz + 4);
        group.add(stake);
        const skull = new THREE.Mesh(new THREE.SphereGeometry(0.22, 7, 6),
          new THREE.MeshStandardMaterial({ color: 0xd9cfb4, roughness: 0.9 }));
        skull.position.set(cx - 4 + i * 1.2, cy + 1.7, cz + 4);
        skull.scale.set(1, 0.9, 1.1);
        group.add(skull);
      }
    }
    G3.campGroup = group;
  };
})();
