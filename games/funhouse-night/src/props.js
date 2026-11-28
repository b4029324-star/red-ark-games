import * as THREE from 'three';
import { Reflector } from 'three/addons/objects/Reflector.js';
import { cellToWorld } from './world.js';
import {
  bloodText, tallyTexture, crackTexture, posterTexture, glowTexture, arrowTexture
} from './textures.js';
import { createClownModel } from './clownModel.js';

export function decorate(world, scene, audio) {
  const M = world.materials;
  const P = {};

  const addBox = (parent, w, h, d, x, y, z, mat = M.wood, ry = 0, shadow = true) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z); m.rotation.y = ry;
    m.castShadow = shadow; m.receiveShadow = true;
    parent.add(m);
    return m;
  };
  const addCyl = (parent, rt, rb, h, x, y, z, mat = M.darkWood, seg = 10) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
    parent.add(m); return m;
  };

  // ---------- LOBBY ----------
  const lobby = new THREE.Group(); scene.add(lobby);
  // grand entrance drape between lobby and central
  const drape = new THREE.Mesh(new THREE.PlaneGeometry(12.8, 1.8), M.tent);
  drape.position.set(0, 3.15, 20.1);
  lobby.add(drape);
  for (const x of [-6.7, 6.7]) {
    const side = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.6), M.fabric);
    side.position.set(x, 2.1, 20.4); side.rotation.y = Math.PI / 2;
    lobby.add(side);
  }
  // entry sign
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(6.2, 1.1), new THREE.MeshBasicMaterial({ map: bloodText(['THE LAUGHING HOUSE'], { size: 92, color: '#6a0808' }), transparent: true, side: THREE.DoubleSide }));
  sign.position.set(0, 3.45, 20.65); sign.rotation.y = Math.PI;
  lobby.add(sign);
  // benches
  for (const [x, z, ry] of [[-9, 32, 0], [9, 30, Math.PI], [-8, 24, 0.4]]) {
    const bench = new THREE.Group();
    addBox(bench, 3.1, 0.16, 0.62, 0, 0.55, 0, M.wood);
    addBox(bench, 3.1, 0.8, 0.12, 0, 0.92, -0.27, M.wood);
    for (const lx of [-1.3, 1.3]) addBox(bench, 0.12, 0.55, 0.55, lx, 0.27, 0, M.metal);
    bench.position.set(x, 0, z); bench.rotation.y = ry;
    lobby.add(bench); world.addCollider(x, z, 1.5, 0.45);
  }
  // dead balloons
  for (let i = 0; i < 6; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 9, 9), new THREE.MeshStandardMaterial({ color: [0x4a0d15, 0x2a2a36, 0x5a4a20][i % 3], roughness: 0.6 }));
    b.scale.y = 1.25; b.position.set(-2 + (i % 3) * 0.7, 0.18, 36.5 - Math.floor(i / 3) * 0.6);
    lobby.add(b);
  }
  // ticket arch / turnstile
  for (const x of [-4.2, 4.2]) {
    addBox(lobby, 0.35, 3.3, 0.35, x, 1.65, 20.8, M.metal);
    addBox(lobby, 0.5, 0.25, 0.5, x, 3.35, 20.8, M.gold);
  }
  addBox(lobby, 9, 0.35, 0.35, 0, 3.45, 20.8, M.metal);
  addCyl(lobby, 0.18, 0.18, 0.9, 0, 0.45, 20.8, M.rust, 8);
  const turnstile = new THREE.Group();
  for (let i = 0; i < 4; i++) {
    const bar = addBox(turnstile, 0.85, 0.05, 0.05, 0.42, 0, 0, M.metal);
    bar.rotation.y = (i * Math.PI) / 2;
  }
  turnstile.position.set(0, 1.0, 20.8); lobby.add(turnstile);
  P.turnstile = turnstile;

  // ---------- TICKET BOOTH ----------
  const ticket = new THREE.Group(); scene.add(ticket);
  const tPos = cellToWorld(9, 30);
  // counter
  addBox(ticket, 5.6, 1.1, 1.0, tPos.x - 3, 0.55, tPos.z + 1, M.darkWood);
  addBox(ticket, 5.9, 0.12, 1.15, tPos.x - 3, 1.16, tPos.z + 1, M.wood);
  // booth back and window
  addBox(ticket, 5.6, 3.0, 0.2, tPos.x - 3, 1.5, tPos.z - 0.7, M.wood);
  addBox(ticket, 5.2, 2.2, 0.08, tPos.x - 3, 1.9, tPos.z - 0.58, M.glass);
  for (let i = -2; i <= 2; i++) addBox(ticket, 0.06, 2.2, 0.06, tPos.x - 3 + i * 1.0, 1.9, tPos.z - 0.52, M.metal);
  // ticket rolls
  for (const [x, y, z] of [[tPos.x - 4.6, 1.32, tPos.z + 1], [tPos.x - 3.8, 1.32, tPos.z + 0.9]]) {
    addCyl(ticket, 0.16, 0.16, 0.32, x, y, z, new THREE.MeshStandardMaterial({ color: 0xb8a67c, roughness: 0.9 }), 10).rotation.z = Math.PI / 2;
  }
  // cash register
  addBox(ticket, 0.6, 0.42, 0.45, tPos.x - 1.5, 1.43, tPos.z + 0.8, M.metal);
  // stool
  addCyl(ticket, 0.3, 0.34, 0.12, tPos.x - 3, 0.8, tPos.z - 2.2, M.fabric, 10);
  addCyl(ticket, 0.06, 0.06, 0.8, tPos.x - 3, 0.4, tPos.z - 2.2, M.metal, 8);
  // poster
  const poster = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 3.3), new THREE.MeshBasicMaterial({ map: posterTexture('CARNIVAL', 'OF THE LOST'), color: 0xbbb0a0 }));
  poster.position.set(-41.9, 2.1, 27); poster.rotation.y = Math.PI / 2;
  ticket.add(poster);
  world.addCollider(tPos.x - 3, tPos.z + 1, 3.1, 0.65);
  world.addCollider(tPos.x - 3, tPos.z - 0.7, 3.0, 0.4);

  // ---------- HALL OF MIRRORS ----------
  const hall = new THREE.Group(); scene.add(hall);
  P.mirrors = [];
  const makeMirror = (x, z, ry, w, h, real = true) => {
    const g = new THREE.Group();
    g.position.set(x, 0, z); g.rotation.y = ry;
    const frameMat = M.darkWood;
    addBox(g, w + 0.3, 0.22, 0.22, 0, 0.18, 0, frameMat);
    addBox(g, w + 0.3, 0.22, 0.22, 0, h + 0.12, 0, frameMat);
    addBox(g, 0.22, h + 0.15, 0.22, -w / 2 - 0.08, h / 2 + 0.15, 0, frameMat);
    addBox(g, 0.22, h + 0.15, 0.22, w / 2 + 0.08, h / 2 + 0.15, 0, frameMat);
    let surface;
    if (real) {
      surface = new Reflector(new THREE.PlaneGeometry(w, h), {
        clipBias: 0.003, textureWidth: 512, textureHeight: 512, color: 0x7d8b8c
      });
      surface.position.set(0, h / 2 + 0.16, 0.01);
      g.add(surface);
      world.mirrorMeshes.push(surface);
    } else {
      const mat = new THREE.MeshPhysicalMaterial({ color: 0x263133, metalness: 0.95, roughness: 0.08, envMapIntensity: 0.4 });
      surface = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
      surface.position.set(0, h / 2 + 0.16, 0.01);
      g.add(surface);
    }
    const crack = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M.crack.clone());
    crack.material.map = crackTexture();
    crack.position.set(0, h / 2 + 0.16, 0.025);
    crack.rotation.y = 0;
    g.add(crack);
    const dirt = new THREE.Mesh(new THREE.PlaneGeometry(w, h), M.mirrorDirt);
    dirt.position.set(0, h / 2 + 0.16, 0.035);
    g.add(dirt);
    hall.add(g);
    const alongX = Math.abs(Math.sin(ry)) < 0.5;
    world.addCollider(x, z, alongX ? w / 2 + 0.1 : 0.25, alongX ? 0.25 : w / 2 + 0.1);
    return { group: g, crack, surface, x, z, ry, w, h };
  };
  P.mirrors.push(makeMirror(-26, -9.5, 0, 4.2, 3.1, true));
  const m2 = makeMirror(-18.5, 4, -Math.PI / 2, 3.6, 3.2, true);
  P.mirrors.push(m2);
  P.mirrors.push(makeMirror(-35, 10, Math.PI / 2, 3.4, 3.0, true));
  P.mirrors.push(makeMirror(-27, 13, Math.PI, 3.0, 2.8, false));
  P.mirrors.push(makeMirror(-40, -2, 0, 2.8, 3.0, false));
  // mirror key pedestal
  addCyl(hall, 0.4, 0.55, 0.85, -30, 0.42, 3, M.darkWood, 10);
  addCyl(hall, 0.55, 0.55, 0.08, -30, 0.88, 3, M.gold, 12);
  // mannequin in mirrors
  const mani = makeMannequin(world, hall, -21, -5, -0.6);
  P.mannequin = mani;
  // blood writing
  world.addTextPlane(bloodText(["DON'T", 'LOOK BACK'], { size: 120 }), -16.03, 2.4, 1.5, -Math.PI / 2, 5.2, 2.6);
  world.addTextPlane(tallyTexture(), -43.96, 2.2, 12.5, Math.PI / 2, 2.4, 2.4);
  world.addTextPlane(bloodText(['HE IS', 'BEHIND YOU'], { size: 94 }), -30, 2.3, -11.96, 0, 4.4, 2.2);

  // mirror hands scare (on m2, local coords)
  const hands = new THREE.Group();
  const handMat = new THREE.MeshStandardMaterial({ color: 0xb7aa96, roughness: 0.8 });
  const bloodMat = new THREE.MeshStandardMaterial({ color: 0x5a0808, roughness: 0.9 });
  for (const side of [-1, 1]) {
    const hand = new THREE.Group();
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.34, 0.08), handMat);
    hand.add(palm);
    for (let i = 0; i < 5; i++) {
      const f = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.035, 0.3 + Math.random() * 0.1, 5), handMat);
      f.position.set((i - 2) * 0.065, 0.25, 0);
      f.rotation.z = (i - 2) * 0.12;
      hand.add(f);
    }
    const smear = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4), new THREE.MeshBasicMaterial({ color: 0x6a0606, transparent: true, opacity: 0.6 }));
    smear.position.z = 0.05; hand.add(smear);
    hand.position.set(side * 0.45, 0.1, -0.4);
    hand.rotation.x = Math.PI / 2;
    hand.rotation.z = side * 0.15;
    hands.add(hand);
  }
  hands.position.set(0, 1.5, 0.05);
  hands.visible = false;
  m2.group.add(hands);
  P.mirrorHands = { group: hands, mirror: m2, triggered: false, t: 0 };

  // ---------- BACKSTAGE DRESSING ROOM ----------
  const back = new THREE.Group(); scene.add(back);
  // vanity
  const vx = -38, vz = -34.2;
  addBox(back, 3.8, 0.12, 0.9, vx, 0.95, vz, M.wood);
  addBox(back, 0.15, 0.95, 0.85, vx - 1.75, 0.47, vz, M.darkWood);
  addBox(back, 0.15, 0.95, 0.85, vx + 1.75, 0.47, vz, M.darkWood);
  addBox(back, 3.5, 1.8, 0.1, vx, 1.95, vz - 0.55, M.darkWood);
  const vanityMirror = new THREE.Mesh(new THREE.CircleGeometry(0.75, 24), new THREE.MeshPhysicalMaterial({ color: 0x394446, metalness: 0.9, roughness: 0.15 }));
  vanityMirror.scale.y = 1.25; vanityMirror.position.set(vx, 2.0, vz - 0.49);
  back.add(vanityMirror);
  for (let i = 0; i < 7; i++) {
    const a = (i / 6) * Math.PI - Math.PI / 2;
    const bx = vx + Math.cos(a) * 1.25, by = 2.0 + Math.sin(a) * 1.05;
    const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.075, 8, 8), M.bulb);
    bulb.position.set(bx, by, vz - 0.42); back.add(bulb);
  }
  const vanityLight = new THREE.PointLight(0xffc89a, 2.2, 4.5, 2);
  vanityLight.position.set(vx, 2.2, vz - 0.2); back.add(vanityLight);
  // makeup pots
  for (let i = 0; i < 5; i++) {
    addCyl(back, 0.055, 0.045, 0.1, vx - 1.2 + i * 0.22, 1.06, vz + 0.1, new THREE.MeshStandardMaterial({ color: [0xa01a1a, 0xd9c9a0, 0x20140f, 0x7c1a24][i % 4], roughness: 0.7 }), 8);
  }
  // hanging clothes rack
  addBox(back, 0.09, 2.2, 0.09, -23, 1.1, -31, M.metal);
  addBox(back, 0.09, 2.2, 0.09, -18.5, 1.1, -31, M.metal);
  addBox(back, 4.7, 0.07, 0.07, -20.75, 2.16, -31, M.metal);
  for (let i = 0; i < 8; i++) {
    const dress = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.5, 5, 1, true), i % 3 === 0 ? M.fabric : (i % 3 === 1 ? M.tent : new THREE.MeshStandardMaterial({ color: 0x2b2f3a, roughness: 1, side: THREE.DoubleSide })));
    dress.position.set(-22.6 + i * 0.54, 1.35, -31);
    dress.rotation.y = Math.random();
    back.add(dress);
  }
  // lockers
  for (let i = 0; i < 4; i++) addBox(back, 0.95, 2.6, 0.5, -42.5, 1.3, -22 + i * 1.0, M.metal);
  // mannequins
  makeMannequin(world, back, -33, -26, 2.3);
  makeMannequin(world, back, -27, -20, -0.8);
  makeMannequin(world, back, -20, -25, 0.3);
  world.addCollider(vx, vz, 2.0, 0.6);
  world.addTextPlane(tallyTexture(), -43.96, 1.9, -30, Math.PI / 2, 2.4, 2.4);
  world.addTextPlane(bloodText(['SMILE'], { size: 150 }), -23, 2.8, -31.2, 0, 2.8, 1.4);

  // ---------- PRIZE GALLERY ----------
  const prize = new THREE.Group(); scene.add(prize);
  // shelves on north wall
  for (const z of [-9.5, -5.5, -1.5]) {
    addBox(prize, 7.4, 0.12, 0.65, 31.5, 1.4, z, M.wood);
    addBox(prize, 7.4, 0.12, 0.65, 31.5, 2.5, z, M.wood);
    for (let i = 0; i < 8; i++) {
      const colors = [0x7a1a24, 0x2f4a32, 0x5a3a12, 0x243e4a, 0x6a4a5a];
      const toy = new THREE.Mesh(new THREE.SphereGeometry(0.16 + Math.random() * 0.08, 8, 8), new THREE.MeshStandardMaterial({ color: colors[i % colors.length], roughness: 0.95 }));
      toy.position.set(28.3 + i * 0.84, (i % 2 ? 2.5 : 1.4) + 0.16, z + 0.02);
      prize.add(toy);
    }
  }
  // prize counter with cage
  addBox(prize, 4.8, 1.05, 1.2, 34, 0.52, 7, M.darkWood);
  addBox(prize, 5.1, 0.12, 1.4, 34, 1.12, 7, M.wood);
  world.addCollider(34, 7, 2.6, 0.8);
  // birdcage with key inside
  const cage = new THREE.Group();
  cage.position.set(34, 0, 7);
  for (let i = 0; i < 10; i++) {
    const a = (i / 10) * Math.PI * 2;
    const bar = addBox(cage, 0.025, 1.2, 0.025, Math.cos(a) * 0.42, 1.8, Math.sin(a) * 0.42, M.rust, 0, false);
    bar.position.y = 1.8;
  }
  for (const y of [1.2, 2.35]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.028, 5, 20), M.rust);
    ring.rotation.x = Math.PI / 2; ring.position.y = y; cage.add(ring);
  }
  const cageDome = new THREE.Mesh(new THREE.SphereGeometry(0.45, 10, 8, 0, Math.PI * 2, 0, Math.PI / 2), M.rust);
  cageDome.position.y = 2.35; cage.add(cageDome);
  prize.add(cage);
  world.addTextPlane(bloodText(['PRIZE', 'FOR ME'], { size: 110 }), 15.03, 2.3, 2.2, Math.PI / 2, 3.4, 1.8);
  // giant teddy
  const teddy = new THREE.Group();
  const fur = new THREE.MeshStandardMaterial({ color: 0x4a3628, roughness: 1 });
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.9, 10, 10), fur); belly.scale.set(1, 1.15, 0.8); belly.position.y = 1.0; teddy.add(belly);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.58, 10, 10), fur); head.position.y = 2.0; teddy.add(head);
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), fur); ear.position.set(s * 0.42, 2.42, 0); teddy.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 6), M.black); eye.position.set(s * 0.21, 2.1, 0.53); teddy.add(eye);
  }
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.2, 8, 8), new THREE.MeshStandardMaterial({ color: 0x8a6d55, roughness: 1 })); muzzle.position.set(0, 1.86, 0.5); teddy.add(muzzle);
  teddy.position.set(41, 0, -8); prize.add(teddy);
  world.addCollider(41, -8, 1.0, 0.8);

  // ---------- NORTH PROP ROOM ----------
  const north = new THREE.Group(); scene.add(north);
  // jack in the box
  const jb = new THREE.Group();
  jb.position.set(0, 0, -30);
  addBox(jb, 0.95, 0.9, 0.95, 0, 0.45, 0, M.wood);
  addBox(jb, 1.0, 0.08, 1.0, 0, 0.91, 0, M.red);
  const lid = new THREE.Group();
  lid.position.set(0, 0.94, -0.48);
  const lidMesh = addBox(lid, 1.0, 0.08, 1.0, 0, 0, 0.48, M.red);
  jb.add(lid);
  const spring = addCyl(jb, 0.05, 0.05, 0.9, 0, 1.0, 0, M.metal, 6);
  spring.visible = false;
  const jackHead = createClownModel(0.28);
  jackHead.root.position.set(0, 0.9, 0);
  jackHead.root.visible = false;
  jb.add(jackHead.root);
  // crank
  addCyl(jb, 0.03, 0.03, 0.45, 0.62, 0.5, 0, M.metal, 6).rotation.z = Math.PI / 2;
  north.add(jb);
  world.addCollider(0, -30, 0.7, 0.7);
  P.jackBox = { group: jb, lid, spring, head: jackHead.root, open: false, t: 0, triggered: false };
  // crates
  for (let i = 0; i < 8; i++) {
    const cx = -8 + (i % 4) * 2.2, cz = -33 + Math.floor(i / 4) * 2.0;
    addBox(north, 1.4, 1.2, 1.4, cx, 0.6, cz, M.wood).rotation.y = Math.random();
    world.addCollider(cx, cz, 0.75, 0.75);
  }
  // hanging cage
  const hc = new THREE.Group(); hc.position.set(7, 3.4, -25);
  for (let i = 0; i < 8; i++) {
    const a = i / 8 * Math.PI * 2;
    addBox(hc, 0.025, 1.6, 0.025, Math.cos(a) * 0.4, 0, Math.sin(a) * 0.4, M.rust, 0, false);
  }
  const hcTop = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.03, 4, 14), M.rust); hcTop.rotation.x = Math.PI / 2; hc.add(hcTop);
  addCyl(hc, 0.02, 0.02, 1.8, 0, 1.7, 0, M.rust, 4);
  north.add(hc);
  world.addTextPlane(bloodText(['HE HEARS', 'YOU'], { size: 110 }), -11.96, 2.2, -27, Math.PI / 2, 4.4, 2.2);
  // carousel horse left in the dark
  makeHorse(north, -7, -20, 0.4);

  // ---------- CENTRAL HALL ----------
  const central = new THREE.Group(); scene.add(central);
  // circus ring painted on floor
  const ring = new THREE.Mesh(new THREE.RingGeometry(3.2, 3.35, 48), new THREE.MeshStandardMaterial({ color: 0x6f1420, roughness: 0.8 }));
  ring.rotation.x = -Math.PI / 2; ring.position.set(0, 0.012, 5); central.add(ring);
  const ring2 = new THREE.Mesh(new THREE.RingGeometry(1.8, 1.9, 40), new THREE.MeshStandardMaterial({ color: 0x7f6a3a, roughness: 0.8 }));
  ring2.rotation.x = -Math.PI / 2; ring2.position.set(0, 0.013, 5); central.add(ring2);
  makeHorse(central, 3.6, 4, -0.6);
  // popcorn cart
  const cart = new THREE.Group(); cart.position.set(-8.5, 0, 14);
  addBox(cart, 1.4, 0.8, 0.9, 0, 0.55, 0, M.red);
  addBox(cart, 1.2, 0.55, 0.7, 0, 1.2, 0, M.gold);
  for (const s of [-1, 1]) { const wheel = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 12), M.rust); wheel.rotation.z = Math.PI / 2; wheel.position.set(s * 0.8, 0.3, 0); cart.add(wheel); }
  central.add(cart); world.addCollider(-8.5, 14, 0.9, 0.7);
  // hanging banners
  for (const [x, z, ry] of [[-10, 2, Math.PI / 2], [10, 8, -Math.PI / 2]]) {
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 4.5), M.tent);
    banner.position.set(x, 2.1, z); banner.rotation.y = ry; central.add(banner);
  }
  world.addTextPlane(bloodText(['HE HEARS YOU'], { size: 110 }), 13.96, 2.4, 6, -Math.PI / 2, 5.6, 1.8);
  world.addTextPlane(bloodText(['RUN'], { size: 170 }), -13.96, 2.7, 13, Math.PI / 2, 2.5, 1.4);
  world.addTextPlane(bloodText(['5 KEYS'], { size: 120 }), 7, 2.8, 20.7, Math.PI, 3.0, 1.6);

  // ---------- ITEMS ----------
  const keyMat = new THREE.MeshStandardMaterial({ color: 0x9a6428, metalness: 0.8, roughness: 0.48, emissive: 0x2b1403, emissiveIntensity: 1 });
  const makeKey = (id, label, x, y, z) => {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.026, 6, 14), keyMat);
    ring.rotation.x = Math.PI / 2; g.add(ring);
    const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.035, 0.34), keyMat);
    shaft.position.z = 0.2; g.add(shaft);
    for (const [ox, oz] of [[0.06, 0.33], [0.06, 0.27]]) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.035, 0.045), keyMat);
      tooth.position.set(ox, 0, oz); g.add(tooth);
    }
    const glow = new THREE.PointLight(0xffa64a, 1.5, 2.6, 2); glow.position.y = 0.25; g.add(glow);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({ map: glowTexture(), color: 0xffa64a, transparent: true, opacity: 0.42, blending: THREE.AdditiveBlending, depthWrite: false }));
    halo.scale.set(0.9, 0.9, 1); halo.position.y = 0.15; g.add(halo);
    const item = { kind: 'key', id, label, mesh: g, collected: false, baseY: y, phase: Math.random() * 6, position: new THREE.Vector3(x, y, z) };
    g.userData.item = item;
    world.addItem(item);
    return item;
  };
  makeKey('key-ticket', 'RUSTY KEY', -32.4, 1.34, 22.2);
  makeKey('key-mirrors', 'RUSTY KEY', -30, 1.12, 3);
  makeKey('key-backstage', 'RUSTY KEY', -38.6, 1.18, -33.8);
  makeKey('key-prize', 'RUSTY KEY', 34, 1.28, 7);
  makeKey('key-north', 'RUSTY KEY', 6.2, 1.36, -28);
  // crate under the north key
  addBox(north, 1.4, 1.2, 1.4, 6.2, 0.6, -28, M.wood);
  world.addCollider(6.2, -28, 0.75, 0.75);

  const makeBattery = (id, x, z, y = 0.16) => {
    const g = new THREE.Group(); g.position.set(x, y, z);
    const body = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.22, 10), new THREE.MeshStandardMaterial({ color: 0x1d2a1d, metalness: 0.4, roughness: 0.5 }));
    g.add(body);
    const top = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.035, 8), new THREE.MeshStandardMaterial({ color: 0xb07836, metalness: 0.9, roughness: 0.3, emissive: 0x3a1c04 }));
    top.position.y = 0.12; g.add(top);
    const stripe = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.04, 10), new THREE.MeshStandardMaterial({ color: 0xc9a23a, emissive: 0x6a4a08, emissiveIntensity: 0.7 }));
    g.add(stripe);
    const glow = new THREE.PointLight(0xd6b45a, 0.7, 1.6, 2); glow.position.y = 0.2; g.add(glow);
    const item = { kind: 'battery', id, label: 'BATTERY', mesh: g, collected: false, baseY: y, phase: Math.random() * 6, position: new THREE.Vector3(x, y, z) };
    g.userData.item = item;
    world.addItem(item);
  };
  makeBattery('bat-lobby', -10, 34);
  makeBattery('bat-ticket', -20, 34);
  makeBattery('bat-mirrors', -39, 8);
  makeBattery('bat-prize', 39, 11);
  makeBattery('bat-north', -9, -34);
  makeBattery('bat-central', 10, 16);

  // ---------- MANNEQUIN APPARITION ----------
  const app = createClownModel(1.02);
  app.root.visible = false;
  app.root.position.set(-21, 0, -5);
  app.root.rotation.y = 0.2;
  scene.add(app.root);
  P.apparition = { model: app, active: false, t: 0, position: new THREE.Vector3(-21, 0, -5) };

  P.ticketCounter = { x: -33.2, z: 25.2 };
  P.vanity = { x: -38, z: -34 };
  P.prizeCage = { x: 34, z: 7 };
  // blood arrows painted on the floor, pointing deeper in
  for (const [ax, az] of [[2.2, 27], [-26, 12], [30, 12]]) {
    world.addTextPlane(arrowTexture(), ax, 0.06, az, 0, 1.4, 1.7, -Math.PI / 2);
  }

  return P;
}

function makeMannequin(world, parent, x, z, ry) {
  const g = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: 0xa99e8b, roughness: 0.92 });
  const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.26, 0.32, 0.08, 10), new THREE.MeshStandardMaterial({ color: 0x2a2520, roughness: 0.8 }));
  stand.position.y = 0.04; g.add(stand);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.035, 1.0, 6), new THREE.MeshStandardMaterial({ color: 0x3d3730, metalness: 0.5, roughness: 0.6 }));
  pole.position.y = 0.55; g.add(pole);
  const torso = new THREE.Mesh(new THREE.CapsuleGeometry(0.23, 0.55, 4, 8), skin); torso.position.y = 1.25; g.add(torso);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 10), skin); head.position.y = 1.79; g.add(head);
  head.scale.set(0.86, 1.14, 0.86);
  for (const s of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.55, 3, 6), skin);
    arm.position.set(s * 0.27, 1.26, 0); arm.rotation.z = s * 0.13; g.add(arm);
  }
  // cracked face
  const crack = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.28), new THREE.MeshBasicMaterial({ map: crackTexture(), transparent: true, opacity: 0.5, depthWrite: false }));
  crack.position.set(0, 1.79, 0.16); g.add(crack);
  g.position.set(x, 0, z); g.rotation.y = ry;
  parent.add(g);
  world.addCollider(x, z, 0.32, 0.32);
  return { group: g, head, triggered: false, t: 0, x, z };
}

function makeHorse(parent, x, z, ry) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry;
  const bodyMat = new THREE.MeshStandardMaterial({ color: 0xd0c3ad, roughness: 0.8 });
  const trim = new THREE.MeshStandardMaterial({ color: 0x7a1a24, roughness: 0.7 });
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.34, 0.9, 4, 8), bodyMat); body.rotation.z = Math.PI / 2; body.position.y = 1.1; g.add(body);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.24, 0.8, 8), bodyMat); neck.position.set(0.5, 1.56, 0); neck.rotation.z = -0.45; g.add(neck);
  const head = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.26, 0.24), bodyMat); head.position.set(0.83, 1.86, 0); head.rotation.z = -0.15; g.add(head);
  for (const s of [-1, 1]) {
    for (const zz of [-0.3, 0.3]) {
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.045, 0.95, 6), bodyMat);
      leg.position.set(-0.2 + (zz > 0 ? 0.6 : 0), 0.5, zz * 0.5); g.add(leg);
    }
    const ear = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.2, 5), bodyMat); ear.position.set(0.84, 2.04, s * 0.08); g.add(ear);
  }
  const eye = new THREE.Mesh(new THREE.SphereGeometry(0.04, 6, 6), new THREE.MeshStandardMaterial({ color: 0x0b0808 })); eye.position.set(0.94, 1.9, 0.12); g.add(eye);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 3.8, 6), new THREE.MeshStandardMaterial({ color: 0x8a6b2e, metalness: 0.8, roughness: 0.4 })); pole.position.y = 1.9; g.add(pole);
  parent.add(g);
  return g;
}
