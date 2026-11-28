import * as THREE from 'three';
import { faceTexture } from './textures.js';

export function createClownModel(scale = 1) {
  const root = new THREE.Group();
  root.scale.setScalar(scale);
  const cloth = new THREE.MeshStandardMaterial({ color: 0x2f3a2c, roughness: 1 });
  const cloth2 = new THREE.MeshStandardMaterial({ color: 0x5b1a22, roughness: 0.95 });
  const skin = new THREE.MeshStandardMaterial({ color: 0xb9ad9b, roughness: 0.8 });
  const white = new THREE.MeshStandardMaterial({ color: 0xd6cbb8, roughness: 0.85 });
  const black = new THREE.MeshStandardMaterial({ color: 0x0a0909, roughness: 0.9 });
  const gold = new THREE.MeshStandardMaterial({ color: 0x8a6b2e, roughness: 0.55, metalness: 0.5 });

  const legs = new THREE.Group();
  const legL = new THREE.Group(), legR = new THREE.Group();
  legL.position.set(-0.15, 1.28, 0); legR.position.set(0.15, 1.28, 0);
  for (const [leg, side] of [[legL, -1], [legR, 1]]) {
    const thigh = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.7, 7), cloth2);
    thigh.position.y = -0.33;
    leg.add(thigh);
    const shin = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.11, 0.62, 7), cloth);
    shin.position.y = -0.96; shin.rotation.z = side * 0.035;
    leg.add(shin);
    const shoe = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.13, 0.45), black);
    shoe.position.set(0, -1.3, 0.08);
    leg.add(shoe);
    // tattered pant stripes / patches
    const patch = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.3, 0.16), white);
    patch.position.set(side * 0.1, -0.5, 0.08);
    leg.add(patch);
    legs.add(leg);
  }
  root.add(legs);

  const body = new THREE.Group();
  body.position.y = 1.3;
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.27, 0.98, 8), cloth);
  torso.position.y = 0.52;
  body.add(torso);
  // shirt front and buttons
  const shirt = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.72, 0.06), cloth2);
  shirt.position.set(0, 0.58, 0.27);
  body.add(shirt);
  for (let i = 0; i < 4; i++) {
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.025, 6, 6), gold);
    b.position.set(0.09, 0.25 + i * 0.18, 0.32);
    body.add(b);
  }
  // tattered coat tails
  for (let i = 0; i < 3; i++) {
    const tail = new THREE.Mesh(new THREE.ConeGeometry(0.11, 0.8, 3, 1, true), cloth);
    tail.position.set((i - 1) * 0.18, 0.1, -0.3);
    tail.rotation.x = 0.18 + Math.random() * 0.1;
    body.add(tail);
  }
  // ruff collar
  const ruff = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.11, 7, 18), white);
  ruff.rotation.x = Math.PI / 2;
  ruff.position.y = 1.02;
  body.add(ruff);
  // suspenders / straps
  for (const x of [-0.18, 0.18]) {
    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.85, 0.03), black);
    strap.position.set(x, 0.62, 0.31);
    body.add(strap);
  }
  root.add(body);

  const head = new THREE.Group();
  head.position.y = 2.48;
  const skull = new THREE.Mesh(new THREE.SphereGeometry(0.3, 18, 16), white);
  skull.scale.set(0.9, 1.12, 0.92);
  head.add(skull);
  // jaw
  const jaw = new THREE.Mesh(new THREE.SphereGeometry(0.17, 12, 10), white);
  jaw.scale.set(1.1, 0.7, 0.8);
  jaw.position.set(0, -0.2, 0.1);
  head.add(jaw);
  // face plane
  const face = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.5), new THREE.MeshBasicMaterial({ map: faceTexture(), transparent: true, side: THREE.DoubleSide, depthWrite: false }));
  face.position.set(0, -0.02, 0.275);
  head.add(face);
  // glowing eyes in world space atop paint
  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x2a0000, emissive: 0xff1a0a, emissiveIntensity: 3.5, roughness: 0.2 });
  const eyeL = new THREE.Mesh(new THREE.SphereGeometry(0.045, 10, 10), eyeMat);
  const eyeR = eyeL.clone();
  eyeL.position.set(-0.105, 0.07, 0.29); eyeR.position.set(0.105, 0.07, 0.29);
  head.add(eyeL, eyeR);
  const eyeGlow = new THREE.PointLight(0xff1c0c, 1.1, 2.4, 2);
  eyeGlow.position.set(0, 0.06, 0.34);
  head.add(eyeGlow);
  // hat
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.035, 14), black);
  brim.position.y = 0.37;
  head.add(brim);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.34, 12), black);
  top.position.y = 0.55; head.add(top);
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.195, 0.195, 0.06, 12), cloth2);
  band.position.y = 0.42; head.add(band);
  // hair tufts
  for (const x of [-0.23, 0.23]) {
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.24, 5), cloth2);
    tuft.position.set(x, 0.34, 0);
    tuft.rotation.z = x > 0 ? -0.8 : 0.8;
    head.add(tuft);
  }
  root.add(head);

  const arms = [];
  for (const [side, x] of [[-1, -0.42], [1, 0.42]]) {
    const arm = new THREE.Group();
    arm.position.set(x, 2.23, 0);
    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.1, 0.72, 7), cloth);
    upper.position.y = -0.36; arm.add(upper);
    const forearm = new THREE.Group();
    const f = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.085, 0.66, 7), cloth2);
    f.position.y = -0.33; forearm.add(f);
    forearm.position.y = -0.72;
    arm.add(forearm);
    const hand = new THREE.Group();
    hand.position.y = -0.68;
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.15, 0.08), skin);
    hand.add(palm);
    for (let i = 0; i < 4; i++) {
      const finger = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.2, 5), skin);
      finger.position.set((i - 1.5) * 0.035, -0.15, 0.01);
      finger.rotation.z = (i - 1.5) * 0.13;
      hand.add(finger);
    }
    forearm.add(hand);
    // ragged cuff
    const cuff = new THREE.Mesh(new THREE.ConeGeometry(0.13, 0.24, 5, 1, true), white);
    cuff.position.y = -0.68; cuff.rotation.z = Math.PI;
    arm.add(cuff);
    root.add(arm);
    arms.push(arm);
  }

  root.traverse(o => { if (o.isMesh) { o.castShadow = false; o.receiveShadow = false; } });
  return { root, legL, legR, armL: arms[0], armR: arms[1], head, body, eyeGlow, eyeMat, face, torso };
}

export function animateClown(model, dt, speed, mode, t) {
  const m = model;
  const swing = Math.min(1, speed / 2.4);
  const freq = mode === 'chase' ? 8.5 : 3.2;
  const amp = 0.28 + swing * 0.55;
  m.legL.rotation.x = Math.sin(t * freq) * amp * (0.4 + swing);
  m.legR.rotation.x = -Math.sin(t * freq) * amp * (0.4 + swing);
  m.armL.rotation.x = -Math.sin(t * freq) * amp * 0.9;
  m.armR.rotation.x = Math.sin(t * freq) * amp * 0.9;
  m.armL.rotation.z = -0.06 - (mode === 'chase' ? 0.18 : 0);
  m.armR.rotation.z = 0.06 + (mode === 'chase' ? 0.18 : 0);
  m.body.rotation.x = mode === 'chase' ? 0.12 : 0.02;
  m.head.rotation.z = mode === 'chase' ? Math.sin(t * 2.1) * 0.16 : Math.sin(t * 0.7) * 0.09;
  m.head.rotation.x = mode === 'chase' ? -0.1 : Math.sin(t * 0.5) * 0.04;
  m.eyeMat.emissiveIntensity = mode === 'chase' ? 5 + Math.sin(t * 18) * 1.5 : 2 + Math.sin(t * 2) * 0.7;
  m.eyeGlow.intensity = mode === 'chase' ? 2.2 : 0.9;
  m.root.position.y = Math.abs(Math.sin(t * freq)) * 0.035 * (0.4 + swing);
}
