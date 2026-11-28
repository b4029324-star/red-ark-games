import * as THREE from 'three';

function std(color, rough = 0.9) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, flatShading: true });
}
function block(w, h, d, m) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.castShadow = true; mesh.receiveShadow = true;
  return mesh;
}

export class Horse {
  constructor({ coat = 0x6b4226, mane = 0x2a1d14 } = {}) {
    this.root = new THREE.Group();
    this.body = new THREE.Group();
    this.root.add(this.body);

    const coatMat = std(coat);
    const darkMat = std(0x3a281c);
    const maneMat = std(mane);
    const hoofMat = std(0x221a13);
    this.coatMat = coatMat;

    // barrel
    const barrel = block(0.78, 0.78, 1.85, coatMat);
    barrel.position.set(0, 1.32, 0);
    barrel.geometry = new THREE.BoxGeometry(0.78, 0.78, 1.85);
    this.body.add(barrel);
    const rump = block(0.72, 0.68, 0.5, coatMat);
    rump.position.set(0, 1.34, -0.95);
    this.body.add(rump);
    const chest = block(0.74, 0.72, 0.5, coatMat);
    chest.position.set(0, 1.32, 0.95);
    this.body.add(chest);

    // neck
    this.neck = new THREE.Group();
    this.neck.position.set(0, 1.6, 1.05);
    this.body.add(this.neck);
    const neckMesh = block(0.38, 0.9, 0.44, coatMat);
    neckMesh.position.set(0, 0.35, 0.1);
    neckMesh.rotation.x = -0.42;
    this.neck.add(neckMesh);
    // head
    this.head = new THREE.Group();
    this.head.position.set(0, 0.82, 0.34);
    this.neck.add(this.head);
    const skull = block(0.3, 0.34, 0.62, coatMat);
    skull.position.set(0, -0.05, 0.14);
    this.head.add(skull);
    const muzzle = block(0.24, 0.24, 0.34, darkMat);
    muzzle.position.set(0, -0.14, 0.5);
    this.head.add(muzzle);
    for (const s of [-1, 1]) {
      const ear = block(0.07, 0.18, 0.07, coatMat);
      ear.position.set(s * 0.1, 0.16, 0.0);
      ear.rotation.z = s * 0.12;
      this.head.add(ear);
      const eye = block(0.05, 0.06, 0.05, std(0x14100c, 0.4));
      eye.position.set(s * 0.145, 0.03, 0.18);
      this.head.add(eye);
    }
    // mane
    const maneMesh = block(0.06, 0.16, 0.95, maneMat);
    maneMesh.position.set(0, 0.78, 0.12);
    maneMesh.rotation.x = -0.42;
    this.neck.add(maneMesh);
    const forelock = block(0.1, 0.12, 0.18, maneMat);
    forelock.position.set(0, 0.15, 0.06);
    this.head.add(forelock);

    // legs
    this.legs = [];
    const legPos = [[0.26, 0.82, 1], [-0.26, 0.82, -1], [0.26, -0.78, 1], [-0.26, -0.78, -1]];
    for (const [x, z, front] of legPos) {
      const hip = new THREE.Group();
      hip.position.set(x, 1.12, z);
      const upper = block(0.17, 0.55, 0.22, coatMat);
      upper.position.y = -0.27;
      hip.add(upper);
      const knee = new THREE.Group();
      knee.position.y = -0.55;
      const lower = block(0.13, 0.5, 0.16, coatMat);
      lower.position.y = -0.25;
      knee.add(lower);
      const hoof = block(0.16, 0.14, 0.2, hoofMat);
      hoof.position.y = -0.55;
      knee.add(hoof);
      hip.add(knee);
      this.body.add(hip);
      this.legs.push({ hip, knee, x, front, side: Math.sign(x) });
    }

    // tail
    this.tail = new THREE.Group();
    this.tail.position.set(0, 1.5, -1.16);
    const t1 = block(0.1, 0.55, 0.12, maneMat);
    t1.position.y = -0.24;
    this.tail.add(t1);
    const t2 = block(0.14, 0.45, 0.14, maneMat);
    t2.position.set(0, -0.6, 0.03);
    this.tail.add(t2);
    this.body.add(this.tail);

    // saddle & tack
    const saddleMat = std(0x4a2f1c, 0.8);
    const saddle = block(0.62, 0.22, 0.62, saddleMat);
    saddle.position.set(0, 1.76, -0.05);
    this.body.add(saddle);
    const flap = block(0.76, 0.34, 0.44, saddleMat);
    flap.position.set(0, 1.6, -0.04);
    this.body.add(flap);
    const blanket = block(0.86, 0.1, 0.78, std(0x8a2f24, 0.95));
    blanket.position.set(0, 1.68, -0.03);
    this.body.add(blanket);
    for (const s of [-1, 1]) {
      const stirrup = block(0.05, 0.36, 0.05, std(0x2a2018));
      stirrup.position.set(s * 0.46, 1.46, 0.02);
      this.body.add(stirrup);
    }
    const bag = block(0.3, 0.3, 0.22, std(0x6b5236));
    bag.position.set(0.45, 1.5, -0.62);
    this.body.add(bag);
    const bedroll = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.9, 7), std(0x9a8a6c));
    bedroll.rotation.z = Math.PI / 2;
    bedroll.position.set(0, 1.86, -0.42);
    bedroll.castShadow = true;
    this.body.add(bedroll);
    const reins = block(0.02, 0.02, 0.7, std(0x2a1d14));
    reins.position.set(0.12, 0.62, 0.42);
    reins.rotation.x = 0.5;
    this.head.add(reins);

    this.seat = new THREE.Vector3(0, 1.86, -0.05);
    this.phase = Math.random() * 10;
    this.alive = true;
    this.deadT = 0;
  }

  get position() { return this.root.position; }

  update(dt, { speed = 0, turn = 0, ridden = false, dead = false } = {}) {
    if (dead) {
      this.deadT = Math.min(1, this.deadT + dt * 1.6);
      const e = 1 - Math.pow(1 - this.deadT, 3);
      this.body.rotation.z = e * 1.35;
      this.body.position.y = -e * 0.55;
      for (const l of this.legs) { l.hip.rotation.z = e * 0.9 * l.side; l.knee.rotation.x = 0.2; }
      this.neck.rotation.x = e * 0.5;
      return;
    }
    const gait = Math.min(1, Math.abs(speed) / 9);
    this.phase += dt * (1.2 + Math.abs(speed) * 0.75);
    const p = this.phase;

    // gallop: front legs offset, hind legs offset
    for (const l of this.legs) {
      const off = l.front ? 0 : Math.PI * 0.55;
      const swing = Math.sin(p + off + (l.side > 0 ? 0 : 0.35));
      const kick = Math.max(0, Math.sin(p + off + (l.side > 0 ? 0 : 0.35) + Math.PI * 0.5));
      l.hip.rotation.x = swing * (0.25 + gait * 1.05);
      l.knee.rotation.x = kick * (0.3 + gait * 1.1);
    }
    this.body.position.y = Math.abs(Math.sin(p * 1.0)) * 0.09 * gait;
    this.body.rotation.x = Math.sin(p) * 0.035 * gait;
    this.body.rotation.z = turn * 0.12;
    this.neck.rotation.x = -Math.sin(p * 2) * 0.08 * gait + (ridden ? 0.1 : 0);
    this.head.rotation.x = Math.sin(p * 2 + 1) * 0.06 * gait;
    this.tail.rotation.x = 0.25 + Math.sin(p * 0.9) * 0.12 + gait * 0.85;
    this.tail.rotation.z = Math.sin(p * 1.7) * 0.12;
    this.maneShift = 1;
    if (this.idleHead === undefined) this.idleHead = 0;
    if (!ridden && Math.abs(speed) < 0.2) {
      this.idleHead += dt;
      this.head.rotation.x += Math.sin(this.idleHead * 1.3) * 0.05;
      this.neck.rotation.x += Math.sin(this.idleHead * 0.8) * 0.03;
    }
  }
}

export function horseColors() {
  const coats = [0x6b4226, 0x8a5a34, 0x2e2620, 0xc7b08c, 0x4a3524, 0x9c7a50];
  return { coat: coats[Math.floor(Math.random() * coats.length)], mane: Math.random() > 0.5 ? 0x2a1d14 : 0x1a1410 };
}
