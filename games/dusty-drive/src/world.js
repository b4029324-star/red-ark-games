import * as THREE from 'three';
import * as CANNON from 'cannon-es';
import { box, cyl, group, rand, randInt, pick, TAU } from './util.js';
import { PART_DEFS, createPartMesh } from './parts.js';
import { buildHouse, HOUSE } from './house.js';
import { buildRoadHouses } from './roadhouses.js';

export const ROAD_HALF = 4.6;
export const ROAD_START = 40;
export const ROAD_END = -2400;

// A part lying in the sand: three mesh + cannon body, ready for the grab system.
export function makeItem(type, position, mats, world, scene, quaternion = null) {
  const def = PART_DEFS[type];
  const mesh = createPartMesh(type, mats);
  mesh.position.copy(position);
  if (quaternion) mesh.quaternion.copy(quaternion);
  scene.add(mesh);

  const [hx, hy, hz] = def.shape === 'cyl'
    ? [def.size[0], def.size[1], def.size[0]]
    : def.size;
  const body = new CANNON.Body({
    mass: def.mass,
    shape: new CANNON.Box(new CANNON.Vec3(hx, hy, hz)),
    position: new CANNON.Vec3(position.x, position.y, position.z),
    linearDamping: 0.12,
    angularDamping: 0.35,
    material: mats.physPart,
  });
  if (quaternion) body.quaternion.set(quaternion.x, quaternion.y, quaternion.z, quaternion.w);
  // Group 4 = loose parts, so the dog can walk past a wheel without shoving it.
  body.collisionFilterGroup = 4;
  body.allowSleep = true;
  body.sleepSpeedLimit = 0.12;
  body.sleepTimeLimit = 0.7;
  world.addBody(body);
  const item = { type, def, mesh, body, welded: false, mount: null, home: position.clone(), contents: 0 };
  mesh.userData.item = item;
  return item;
}

function duneMesh(mats, x, z, w, h, d) {
  const geo = new THREE.SphereGeometry(1, 14, 8, 0, TAU, 0, Math.PI / 2);
  const m = new THREE.Mesh(geo, mats.sand);
  m.scale.set(w, h, d);
  m.position.set(x, 0, z);
  m.receiveShadow = true;
  return m;
}

function cactus(mats) {
  const g = new THREE.Group();
  const trunk = cyl(0.19, 0.24, 2.6, 8, mats.cactus, 0, 1.3, 0);
  g.add(trunk);
  for (let i = 0; i < 2; i++) {
    const s = i === 0 ? -1 : 1;
    const y = 1.1 + i * 0.5;
    const arm = cyl(0.12, 0.13, 0.7, 7, mats.cactus, s * 0.32, y, 0);
    arm.rotation.z = s * Math.PI / 2.2;
    g.add(arm);
    g.add(cyl(0.11, 0.12, 0.55, 7, mats.cactus, s * 0.55, y + 0.3, 0));
  }
  return g;
}

function pole(mats) {
  const g = new THREE.Group();
  g.add(cyl(0.13, 0.16, 7.2, 7, mats.wood, 0, 3.6, 0));
  g.add(box(2.2, 0.12, 0.12, mats.wood, 0, 6.6, 0));
  for (let i = -1; i <= 1; i += 2) {
    g.add(cyl(0.05, 0.05, 0.24, 6, mats.glassDark, i * 0.85, 6.78, 0));
  }
  return g;
}

export class DesertWorld {
  constructor(scene, world, mats) {
    this.scene = scene;
    this.world = world;
    this.mats = mats;
    this.items = [];
    this.colliders = [];
    this.build();
  }

  addStatic(shape, pos, quat = null) {
    const body = new CANNON.Body({ mass: 0, shape, position: new CANNON.Vec3(pos.x, pos.y, pos.z) });
    // Without an explicit material the contact falls back to the default 0.4
    // friction, which stops the player dead and breaks the physBody pair below.
    body.material = this.world.defaultMaterial;
    if (quat) body.quaternion.copy(quat);
    this.world.addBody(body);
    this.colliders.push(body);
    return body;
  }

  addBoxCollider(w, h, d, x, y, z, rotY = 0) {
    const q = new CANNON.Quaternion();
    q.setFromEuler(0, rotY, 0);
    return this.addStatic(new CANNON.Box(new CANNON.Vec3(w / 2, h / 2, d / 2)), { x, y, z }, q);
  }

  build() {
    const { scene, mats } = this;
    scene.background = new THREE.Color(0xcfae82);
    scene.fog = new THREE.Fog(0xd8b98f, 90, 520);

    // Ground: one large sand plane, one large physics box under it. It is
    // centred on the road so loot spawned near the far end still lands on it.
    const groundMidZ = (ROAD_START + ROAD_END) / 2;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(4000, 5600), mats.sand);
    ground.rotation.x = -Math.PI / 2;
    ground.position.z = groundMidZ;
    ground.receiveShadow = true;
    scene.add(ground);
    this.addStatic(new CANNON.Box(new CANNON.Vec3(2000, 0.5, 2800)), { x: 0, y: -0.5, z: groundMidZ });

    // Road strip with markings.
    const roadLen = ROAD_START - ROAD_END;
    const road = new THREE.Mesh(new THREE.PlaneGeometry(ROAD_HALF * 2, roadLen), mats.road);
    road.rotation.x = -Math.PI / 2;
    road.position.set(0, 0.012, (ROAD_START + ROAD_END) / 2);
    road.receiveShadow = true;
    scene.add(road);

    const edgeMat = new THREE.MeshStandardMaterial({ color: 0xbdb6a6, roughness: 0.9 });
    for (const s of [-1, 1]) {
      const edge = new THREE.Mesh(new THREE.PlaneGeometry(0.16, roadLen), edgeMat);
      edge.rotation.x = -Math.PI / 2;
      edge.position.set(s * (ROAD_HALF - 0.35), 0.02, (ROAD_START + ROAD_END) / 2);
      scene.add(edge);
    }
    const dashMat = new THREE.MeshStandardMaterial({ color: 0xd8c98e, roughness: 0.85 });
    const dashGeo = new THREE.PlaneGeometry(0.16, 3.2);
    const dashes = new THREE.InstancedMesh(dashGeo, dashMat, Math.floor(roadLen / 11));
    const m4 = new THREE.Matrix4();
    const q = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));
    for (let i = 0; i < dashes.count; i++) {
      m4.compose(new THREE.Vector3(0, 0.02, ROAD_START - i * 11 - 4), q, new THREE.Vector3(1, 1, 1));
      dashes.setMatrixAt(i, m4);
    }
    dashes.instanceMatrix.needsUpdate = true;
    scene.add(dashes);

    // Dunes: visual only, kept clear of the road corridor.
    for (let i = 0; i < 46; i++) {
      const side = i % 2 ? 1 : -1;
      const w = rand(16, 60), h = rand(2.2, 9), d = rand(14, 50);
      const x = side * (w + rand(10, 220));
      const z = rand(ROAD_END, ROAD_START + 60);
      scene.add(duneMesh(mats, x, z, w, h, d));
    }

    // Rocks and cacti.
    const rockGeo = new THREE.DodecahedronGeometry(1, 0);
    for (let i = 0; i < 78; i++) {
      const side = Math.random() > 0.5 ? 1 : -1;
      const x = side * rand(8, 120);
      const z = rand(ROAD_END, ROAD_START);
      const s = rand(0.4, 2.1);
      const rock = new THREE.Mesh(rockGeo, i % 3 ? mats.rock : mats.rustDark);
      rock.scale.set(s * rand(0.8, 1.6), s * rand(0.5, 1.1), s * rand(0.8, 1.6));
      rock.position.set(x, s * 0.35, z);
      rock.rotation.set(rand(0, 1), rand(0, TAU), rand(0, 1));
      rock.castShadow = true; rock.receiveShadow = true;
      scene.add(rock);
      if (s > 0.7) this.addBoxCollider(s * 1.7, s * 1.2, s * 1.7, x, s * 0.4, z);
    }
    for (let i = 0; i < 52; i++) {
      const side = Math.random() > 0.5 ? 1 : -1;
      const x = side * rand(11, 150);
      const z = rand(ROAD_END, ROAD_START);
      const c = cactus(mats);
      const s = rand(0.75, 1.35);
      c.scale.setScalar(s);
      c.position.set(x, 0, z);
      c.rotation.y = rand(0, TAU);
      scene.add(c);
      this.addBoxCollider(0.5 * s, 2.6 * s, 0.5 * s, x, 1.3 * s, z);
    }

    // Telephone poles with sagging wires along the right shoulder.
    const wireMat = new THREE.LineBasicMaterial({ color: 0x2b2620, transparent: true, opacity: 0.55 });
    let prev = null;
    for (let z = ROAD_START; z > ROAD_END; z -= 46) {
      const p = pole(mats);
      p.position.set(ROAD_HALF + 3.4, 0, z);
      p.rotation.y = rand(-0.06, 0.06);
      scene.add(p);
      this.addBoxCollider(0.34, 7.2, 0.34, ROAD_HALF + 3.4, 3.6, z);
      const top = new THREE.Vector3(ROAD_HALF + 3.4, 6.6, z);
      if (prev) {
        const mid = prev.clone().lerp(top, 0.5);
        mid.y -= 1.1;
        const curve = new THREE.QuadraticBezierCurve3(prev, mid, top);
        const geo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(10));
        scene.add(new THREE.Line(geo, wireMat));
      }
      prev = top;
    }

    this.buildStartArea();
    this.buildPOIs();
    this.buildRoadHouses();
  }

  // Abandoned houses on the shoulders: loot inside, and somewhere for the
  // zombies to wait.
  buildRoadHouses() {
    this.houses = buildRoadHouses({
      scene: this.scene,
      mats: this.mats,
      addBoxCollider: (w, h, d, x, y, z, rotY) => this.addBoxCollider(w, h, d, x, y, z, rotY),
      addItem: (type, x, y, z) => {
        this.items.push(makeItem(type, new THREE.Vector3(x, y, z), this.mats, this.world, this.scene));
      },
    });
    // One travelling bulb: the interior you are standing in gets lit, and no
    // other house pays for a light.
    this.houseLight = new THREE.PointLight(0xffc27a, 0, 16, 2);
    this.houseLight.position.set(0, 2.2, 0);
    this.scene.add(this.houseLight);
  }

  nearestHouse(x, z) {
    let best = null;
    let bestD = Infinity;
    for (const h of this.houses) {
      const d = Math.hypot(h.inside.x - x, h.inside.z - z);
      if (d < bestD) { bestD = d; best = h; }
    }
    return best ? { house: best, dist: bestD } : null;
  }

  buildStartArea() {
    // The homestead: house and garage holding every part, shell out on the street.
    buildHouse({
      scene: this.scene,
      mats: this.mats,
      addBoxCollider: (w, h, d, x, y, z) => this.addBoxCollider(w, h, d, x, y, z),
      addItem: (type, x, y, z) => {
        this.items.push(makeItem(type, new THREE.Vector3(x, y, z), this.mats, this.world, this.scene));
      },
    });
    this.house = HOUSE;
  }

  garage(x, z, rotY) {
    const { scene, mats } = this;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    const W = 7, D = 6, H = 3.4;
    g.add(box(W, 0.12, D, mats.rustDark, 0, 0.06, 0));           // slab
    g.add(box(W, H, 0.2, mats.rust, 0, H / 2, -D / 2));          // back wall
    g.add(box(0.2, H, D, mats.rust, -W / 2, H / 2, 0));          // left wall
    g.add(box(0.2, H, D, mats.rust, W / 2, H / 2, 0));           // right wall
    const roof = box(W + 0.6, 0.16, D + 0.6, mats.metalDark, 0, H, 0);
    roof.rotation.z = 0.02;
    g.add(roof);
    // Roll-up door frame at the front.
    g.add(box(0.18, H, 0.18, mats.rust, -W / 2 + 0.4, H / 2, D / 2));
    g.add(box(0.18, H, 0.18, mats.rust, W / 2 - 0.4, H / 2, D / 2));
    // Workbench and shelves.
    g.add(box(2.6, 0.12, 0.8, mats.wood, -1.8, 1.0, -2.2));
    for (const sx of [-1, 1]) g.add(box(0.1, 1.0, 0.1, mats.metalDark, -1.8 + sx * 1.2, 0.5, -2.2));
    g.add(box(1.9, 0.1, 0.5, mats.metal, 2.1, 1.7, -2.4));
    g.add(box(1.9, 0.1, 0.5, mats.metal, 2.1, 1.0, -2.4));
    // Oil drum.
    g.add(cyl(0.32, 0.32, 0.9, 12, mats.rustDark, 2.4, 0.45, 1.4));
    scene.add(g);
    this.addBoxCollider(W, 0.2, D, x, 0.1, z, rotY);
    const c = Math.cos(rotY), s = Math.sin(rotY);
    const local = (lx, lz) => ({ x: x + lx * c + lz * s, z: z - lx * s + lz * c });
    let p = local(0, -D / 2); this.addBoxCollider(W, H, 0.3, p.x, H / 2, p.z, rotY);
    p = local(-W / 2, 0); this.addBoxCollider(0.3, H, D, p.x, H / 2, p.z, rotY);
    p = local(W / 2, 0); this.addBoxCollider(0.3, H, D, p.x, H / 2, p.z, rotY);
    p = local(-1.8, -2.2); this.addBoxCollider(2.6, 1.1, 0.8, p.x, 0.55, p.z, rotY);
    p = local(2.4, 1.4); this.addBoxCollider(0.7, 0.9, 0.7, p.x, 0.45, p.z, rotY);

    const loot = [
      ['wheel', -2.2, 1.6], ['wheel', 1.4, 2.0], ['engine', 0.6, -1.4],
      ['battery', -2.6, -1.9], ['radiator', 1.9, -1.8], ['scrap', 0.2, 0.6],
      ['oilCan', 2.8, -1.4], ['fuelCan', -2.9, 1.0], ['water', -2.2, -2.0],
    ];
    for (const [type, lx, lz] of loot) {
      const def = PART_DEFS[type];
      const p2 = local(lx, lz);
      const y = def.shape === 'cyl' ? def.size[1] + 0.03 : def.size[1] + 0.03;
      this.items.push(makeItem(type, new THREE.Vector3(p2.x, y, p2.z), mats, this.world, scene));
    }
  }

  gasStation(x, z, rotY) {
    const { scene, mats } = this;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    // Canopy on four columns.
    g.add(box(10, 0.4, 7, mats.metalDark, 0, 4.6, 0));
    g.add(box(10.2, 0.18, 7.2, mats.rust, 0, 4.9, 0));
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      g.add(cyl(0.16, 0.16, 4.6, 8, mats.metal, sx * 4.2, 2.3, sz * 2.8));
    }
    // Pumps.
    for (const sx of [-1, 1]) {
      g.add(box(0.8, 1.7, 0.55, mats.rust, sx * 2.2, 0.85, 0));
      g.add(box(0.62, 0.36, 0.06, mats.glassLight, sx * 2.2, 1.35, 0.29));
      g.add(box(0.08, 0.5, 0.08, mats.metalDark, sx * 2.2 + 0.55, 1.1, 0.1));
    }
    // Shop.
    g.add(box(5, 3, 4, mats.rust, 8.4, 1.5, -1.5));
    g.add(box(2.2, 2.2, 0.12, mats.metalDark, 7.0, 1.1, 0.55));
    g.add(box(5.6, 0.2, 4.6, mats.metalDark, 8.4, 3.1, -1.5));
    // Sign pole.
    g.add(cyl(0.16, 0.2, 5.6, 8, mats.metal, -5.6, 2.8, -3.4));
    g.add(box(2.4, 1.1, 0.16, mats.rust, -5.6, 5.4, -3.4));
    scene.add(g);

    const c = Math.cos(rotY), s = Math.sin(rotY);
    const local = (lx, lz) => ({ x: x + lx * c + lz * s, z: z - lx * s + lz * c });
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const p = local(sx * 4.2, sz * 2.8);
      this.addBoxCollider(0.4, 4.6, 0.4, p.x, 2.3, p.z, rotY);
    }
    for (const sx of [-1, 1]) {
      const p = local(sx * 2.2, 0);
      this.addBoxCollider(0.9, 1.7, 0.7, p.x, 0.85, p.z, rotY);
    }
    let p = local(8.4, -1.5); this.addBoxCollider(5, 3, 4, p.x, 1.5, p.z, rotY);

    const loot = [
      ['fuelCan', -3.6, 1.2], ['fuelCan', -3.9, 1.9], ['oilCan', 0.2, -1.6],
      ['coolantCan', 3.9, -1.8], ['wheel', 5.4, 2.4], ['battery', -1.2, 2.6],
      ['scrap', 6.0, 1.0], ['water', 7.6, 1.2], ['food', 8.2, 1.6], ['trunk', 4.0, 3.2],
    ];
    for (const [type, lx, lz] of loot) {
      const def = PART_DEFS[type];
      const p2 = local(lx, lz);
      const y = def.shape === 'cyl' ? def.size[1] + 0.03 : def.size[1] + 0.03;
      this.items.push(makeItem(type, new THREE.Vector3(p2.x, y, p2.z), mats, this.world, scene));
    }
  }

  wreck(x, z, rotY, lootList) {
    const { scene, mats } = this;
    const g = new THREE.Group();
    g.position.set(x, 0, z);
    g.rotation.y = rotY;
    g.add(box(1.8, 0.7, 4.2, mats.rust, 0, 0.55, 0));
    g.add(box(1.6, 0.55, 1.9, mats.rustDark, 0, 1.1, 0.2));
    const hood = box(1.7, 0.1, 1.3, mats.rust, 0, 0.95, -1.4);
    hood.rotation.x = -0.35;
    g.add(hood);
    for (let i = 0; i < 3; i++) g.add(box(1.86, 0.12, 0.5, mats.rustDark, 0, 0.3 + i * 0.18, 1.2));
    scene.add(g);
    this.addBoxCollider(1.9, 1.3, 4.3, x, 0.65, z, rotY);
    const c = Math.cos(rotY), s = Math.sin(rotY);
    for (const [type, lx, lz] of lootList) {
      const def = PART_DEFS[type];
      const p = { x: x + lx * c + lz * s, z: z - lx * s + lz * c };
      const y = def.shape === 'cyl' ? def.size[1] + 0.03 : def.size[1] + 0.03;
      this.items.push(makeItem(type, new THREE.Vector3(p.x, y, p.z), mats, this.world, scene));
    }
  }

  buildPOIs() {
    this.garage(-26, -180, 0.2);
    this.garage(30, -760, -2.9);
    this.garage(-34, -1480, 0.5);
    this.gasStation(24, -430, -0.15);
    this.gasStation(-27, -1120, 3.0);
    this.wreck(9.5, -260, 0.5, [['doorL', -2.2, 0], ['wheel', 2.4, -1.2], ['hood', -2.6, 1.8], ['fuelCan', 2.2, 2.0]]);
    this.wreck(-11, -610, -0.8, [['engine', -2.4, 0.6], ['scrap', 2.2, -1.4], ['radiator', 2.6, 1.0], ['water', -2.0, -1.8]]);
    this.wreck(12, -980, 1.1, [['trunk', -2.4, 0.4], ['seat', 2.4, 0.8], ['oilCan', 2.0, -1.6], ['wheel', -2.2, 1.8]]);
    this.wreck(-13, -1310, 0.3, [['steering', 2.2, 0.6], ['headlightL', -2.2, -1.2], ['headlightR', -2.6, 0.8], ['coolantCan', 2.4, 1.9]]);
    this.wreck(8, -1740, -0.6, [['battery', -2.4, 1.0], ['wheel', 2.6, 1.2], ['doorR', -2.4, -1.4], ['food', 2.2, -1.9]]);
    this.wreck(-9, -2080, 0.9, [['fuelCan', 2.4, 1.2], ['fuelCan', -2.4, 1.4], ['scrap', 2.2, -1.6], ['water', -2.0, -1.2]]);

    // Roadside scrap piles: little clusters of salvage between the landmarks.
    for (let i = 0; i < 14; i++) {
      const z = -80 - i * 150 + rand(-30, 30);
      const side = Math.random() > 0.5 ? 1 : -1;
      const x = side * rand(9, 22);
      const types = [pick(['scrap', 'scrap', 'wheel', 'water', 'fuelCan', 'oilCan', 'battery', 'radiator'])];
      if (Math.random() > 0.55) types.push(pick(['scrap', 'water', 'food', 'hood', 'trunk', 'headlightL']));
      const def0 = PART_DEFS[types[0]];
      this.items.push(makeItem(types[0], new THREE.Vector3(x, def0.size[1] + 0.03, z), this.mats, this.world, this.scene));
      if (types[1]) {
        const d1 = PART_DEFS[types[1]];
        this.items.push(makeItem(types[1], new THREE.Vector3(x + 0.9, d1.size[1] + 0.03, z + 0.7), this.mats, this.world, this.scene));
      }
    }
  }
}
