import * as THREE from 'three';
import { buildGun } from './weaponry.js';

const SKINS = [0xc99a6b, 0xa9764f, 0x8a5a3b, 0xd8ab84, 0x6f4630];

function std(color, rough = 0.92, flat = true) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: 0, flatShading: flat });
}

function limb(w, h, d, material) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

export class Character {
  constructor(opts = {}) {
    const {
      coat = 0x6b4226, shirt = 0xbfae8c, hat = 0x2f2418, pants = 0x3f3a30,
      skin = SKINS[Math.floor(Math.random() * SKINS.length)], bandana = 0x8a2f24,
      scale = 1, gun = true, badge = false, coatTail = true,
    } = opts;

    this.root = new THREE.Group();
    this.root.scale.setScalar(scale);
    this.body = new THREE.Group();
    this.root.add(this.body);

    const coatMat = std(coat);
    const shirtMat = std(shirt);
    const hatMat = std(hat);
    const pantsMat = std(pants);
    const skinMat = std(skin, 0.85, false);
    const bootMat = std(0x2b2118, 0.8);
    const bandanaMat = std(bandana);
    const metal = new THREE.MeshStandardMaterial({ color: 0x3a3a3a, roughness: 0.45, metalness: 0.8 });
    this.materials = { coatMat, shirtMat, hatMat, pantsMat, skinMat, bandanaMat };

    // ---- legs
    this.hipY = 0.92;
    this.legs = [];
    for (const s of [-1, 1]) {
      const hip = new THREE.Group();
      hip.position.set(s * 0.13, this.hipY, 0);
      const thigh = limb(0.19, 0.46, 0.21, pantsMat);
      thigh.position.y = -0.23;
      hip.add(thigh);
      const knee = new THREE.Group();
      knee.position.y = -0.46;
      const shin = limb(0.17, 0.44, 0.18, pantsMat);
      shin.position.y = -0.22;
      knee.add(shin);
      const boot = limb(0.2, 0.22, 0.32, bootMat);
      boot.position.set(0, -0.5, 0.05);
      knee.add(boot);
      hip.add(knee);
      this.body.add(hip);
      this.legs.push({ hip, knee, side: s });
    }

    // ---- torso
    const torso = new THREE.Group();
    torso.position.y = 0.94;
    this.body.add(torso);
    this.torso = torso;
    const chest = limb(0.44, 0.5, 0.26, shirtMat);
    chest.position.y = 0.24;
    torso.add(chest);
    const vest = limb(0.46, 0.42, 0.29, coatMat);
    vest.position.y = 0.22;
    torso.add(vest);
    // belt
    const belt = limb(0.47, 0.08, 0.3, std(0x241a12, 0.7));
    belt.position.y = 0.02;
    torso.add(belt);
    const buckle = limb(0.1, 0.1, 0.03, metal);
    buckle.position.set(0, 0.02, 0.16);
    torso.add(buckle);
    if (badge) {
      const b = limb(0.09, 0.09, 0.02, new THREE.MeshStandardMaterial({ color: 0xd9b45a, metalness: 0.9, roughness: 0.3 }));
      b.position.set(-0.12, 0.33, 0.15);
      torso.add(b);
    }
    // bandana
    const band = limb(0.3, 0.14, 0.29, bandanaMat);
    band.position.y = 0.5;
    torso.add(band);
    const knot = limb(0.12, 0.16, 0.06, bandanaMat);
    knot.position.set(0, 0.44, 0.17);
    torso.add(knot);

    // coat tails
    if (coatTail) {
      this.tails = [];
      for (const s of [-1, 1]) {
        const tail = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.62), coatMat);
        tail.castShadow = true;
        tail.position.set(s * 0.14, -0.12, -0.14);
        tail.rotation.y = Math.PI;
        const pivot = new THREE.Group();
        pivot.position.set(s * 0.13, 0.06, -0.15);
        tail.position.set(0, -0.3, 0);
        pivot.add(tail);
        torso.add(pivot);
        this.tails.push(pivot);
      }
      const back = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.55), coatMat);
      back.position.set(0, 0.2, -0.155);
      back.rotation.y = Math.PI;
      torso.add(back);
    }

    // ---- head
    this.head = new THREE.Group();
    this.head.position.y = 0.62;
    torso.add(this.head);
    const neck = limb(0.14, 0.12, 0.14, skinMat);
    neck.position.y = -0.02;
    this.head.add(neck);
    const skull = limb(0.26, 0.3, 0.27, skinMat);
    skull.position.y = 0.16;
    this.head.add(skull);
    // moustache / stubble
    const stache = limb(0.16, 0.03, 0.06, std(0x33241a, 0.9));
    stache.position.set(0, 0.09, 0.145);
    this.head.add(stache);
    // eyes
    for (const s of [-1, 1]) {
      const eye = limb(0.045, 0.045, 0.02, std(0x1a1410, 0.5));
      eye.position.set(s * 0.07, 0.18, 0.14);
      this.head.add(eye);
    }
    // hat
    const hatGroup = new THREE.Group();
    hatGroup.position.y = 0.32;
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.31, 0.035, 12), hatMat);
    brim.castShadow = true;
    hatGroup.add(brim);
    const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.22, 10), hatMat);
    crown.position.y = 0.12;
    crown.castShadow = true;
    hatGroup.add(crown);
    const crease = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.06, 0.3), hatMat);
    crease.position.y = 0.23;
    hatGroup.add(crease);
    const hatBand = new THREE.Mesh(new THREE.CylinderGeometry(0.185, 0.185, 0.05, 10), std(0x1a1310));
    hatBand.position.y = 0.04;
    hatGroup.add(hatBand);
    hatGroup.rotation.x = 0.03;
    this.head.add(hatGroup);
    this.hat = hatGroup;

    // ---- arms
    this.arms = [];
    for (const s of [-1, 1]) {
      const shoulder = new THREE.Group();
      shoulder.position.set(s * 0.27, 0.42, 0);
      const upper = limb(0.14, 0.34, 0.15, coatMat);
      upper.position.y = -0.17;
      shoulder.add(upper);
      const elbow = new THREE.Group();
      elbow.position.y = -0.34;
      const fore = limb(0.12, 0.3, 0.13, shirtMat);
      fore.position.y = -0.15;
      elbow.add(fore);
      const hand = limb(0.11, 0.12, 0.12, skinMat);
      hand.position.y = -0.33;
      elbow.add(hand);
      shoulder.add(elbow);
      torso.add(shoulder);
      this.arms.push({ shoulder, elbow, side: s, hand });
    }

    // ---- weapons, carried in the right hand
    this.hasGun = gun;
    this.weapons = {};
    if (gun) {
      for (const kind of ['revolver', 'rifle', 'shotgun']) {
        const model = buildGun(kind);
        model.position.set(0, -0.4, 0.03);
        model.rotation.x = 1.42;
        model.visible = false;
        this.arms[1].elbow.add(model);
        this.weapons[kind] = model;
      }
      this.setWeapon(opts.weapon || 'revolver');
    }

    // holster on right hip
    this.holster = limb(0.07, 0.22, 0.1, std(0x3a2416, 0.8));
    this.holster.position.set(0.26, -0.06, 0.02);
    this.holster.rotation.x = 0.25;
    torso.add(this.holster);

    this.phase = Math.random() * 10;
    this.aimBlend = 0;
    this.deadT = 0;
    this.aimPitch = 0;
    this.recoil = 0;
    this.sitting = false;
  }

  get position() { return this.root.position; }

  setAim(on) { this.aiming = on; }

  setWeapon(kind) {
    if (!this.weapons[kind]) return;
    this.weaponKind = kind;
    for (const k in this.weapons) this.weapons[k].visible = k === kind;
    this.gun = this.weapons[kind];
  }

  muzzleWorld(out = new THREE.Vector3()) {
    if (this.gun?.userData.muzzle) return this.gun.userData.muzzle.getWorldPosition(out);
    return this.arms[1].hand.getWorldPosition(out);
  }

  update(dt, { speed = 0, aiming = false, aimPitch = 0, dead = false, mounted = false, hurt = 0 } = {}) {
    if (dead) {
      this.deadT = Math.min(1, this.deadT + dt * 2.2);
      const t = this.deadT;
      const e = 1 - Math.pow(1 - t, 3);
      this.root.rotation.x = -e * Math.PI * 0.48;
      this.body.position.y = -e * 0.12;
      for (const l of this.legs) { l.hip.rotation.x = -e * 0.3; l.knee.rotation.x = e * 0.9; }
      for (const a of this.arms) { a.shoulder.rotation.x = -e * 0.6; a.shoulder.rotation.z = a.side * e * 0.5; }
      return;
    }
    this.root.rotation.x = 0;
    this.body.position.y = 0;

    this.aimBlend += ((aiming ? 1 : 0) - this.aimBlend) * Math.min(1, dt * 12);
    this.aimPitch += (aimPitch - this.aimPitch) * Math.min(1, dt * 10);
    this.recoil *= Math.pow(0.0015, dt);

    const runF = Math.min(1, speed / 4.2);
    this.phase += dt * (2.2 + speed * 1.15);
    const sw = Math.sin(this.phase) * (0.35 + runF * 0.75);
    const sw2 = Math.cos(this.phase) * (0.3 + runF * 0.5);
    const bob = Math.abs(Math.sin(this.phase)) * 0.05 * (0.3 + runF);
    this.body.position.y = bob + (mounted ? 0.06 : 0) + Math.sin(this.phase * 2) * 0.006;
    this.torso.rotation.z = Math.sin(this.phase) * 0.02 * (0.3 + runF);
    this.torso.rotation.y = -this.aimBlend * 0.18;

    if (mounted) {
      for (const l of this.legs) {
        l.hip.rotation.x = -0.85;
        l.hip.rotation.z = l.side * 0.75;
        l.knee.rotation.x = 1.05;
      }
    } else {
      for (const l of this.legs) {
        const dir = l.side;
        l.hip.rotation.x = sw * dir;
        l.knee.rotation.x = Math.max(0, -Math.sin(this.phase + (dir > 0 ? 0 : Math.PI)) * (0.4 + runF * 0.8));
        l.hip.rotation.z = 0;
      }
    }

    // arms: swing, blended toward aim pose
    for (const a of this.arms) {
      const isGun = a.side === 1;
      const swing = -sw * 0.7 * (a.side > 0 ? 1 : -1);
      const idleX = mounted ? -0.5 : swing;
      const idleZ = a.side * (0.06 + runF * 0.1);
      if (isGun && this.aimBlend > 0.01) {
        const b = this.aimBlend;
        a.shoulder.rotation.x = THREE.MathUtils.lerp(idleX, -Math.PI / 2 - this.aimPitch, b);
        a.shoulder.rotation.z = THREE.MathUtils.lerp(idleZ, 0.12, b);
        a.shoulder.rotation.y = THREE.MathUtils.lerp(0, -0.06, b);
        a.elbow.rotation.x = THREE.MathUtils.lerp(-0.15, -0.06, b) - this.recoil * 0.4;
      } else {
        // The gun hand carries the weapon at a low ready so it stays in view.
        a.shoulder.rotation.x = (isGun ? idleX * 0.55 - 0.3 : idleX) + (mounted ? -0.35 : 0);
        a.shoulder.rotation.z = idleZ;
        a.shoulder.rotation.y = 0;
        a.elbow.rotation.x = (isGun ? -0.78 : -0.15 - runF * 0.5) + (mounted ? -0.4 : 0);
      }
      if (!isGun && this.aimBlend > 0.01) {
        const b = this.aimBlend;
        a.shoulder.rotation.x = THREE.MathUtils.lerp(idleX, -1.15 - this.aimPitch * 0.6, b);
        a.shoulder.rotation.z = THREE.MathUtils.lerp(idleZ, -0.55, b);
        a.elbow.rotation.x = -0.9 * b;
      }
    }
    if (this.gun) {
      // Low carry when relaxed, level along the arm when aiming.
      this.gun.rotation.x = THREE.MathUtils.lerp(1.42, Math.PI / 2, this.aimBlend);
      this.holster.visible = this.aimBlend < 0.5;
    }

    // head follows aim pitch a little
    this.head.rotation.x = -this.aimPitch * 0.4 * this.aimBlend;
    this.head.rotation.y = this.aimBlend * 0.06;

    // coat tails trail
    if (this.tails) {
      for (const t of this.tails) {
        t.rotation.x = 0.15 + runF * 0.7 + Math.sin(this.phase * 1.4) * 0.08 * runF;
      }
    }
    if (hurt > 0) {
      this.body.position.x = (Math.random() - 0.5) * hurt * 0.06;
    }
  }

  applyOutfit(o) {
    const m = this.materials;
    m.coatMat.color.setHex(o.coat);
    m.shirtMat.color.setHex(o.shirt);
    m.hatMat.color.setHex(o.hat);
    m.pantsMat.color.setHex(o.pants);
    m.bandanaMat.color.setHex(o.bandana);
  }
}
