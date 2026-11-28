/* ============================================================
   ASCEND — characters: human, tiger, monkey, bear, wolf, elk
   (procedural rigs, forward = +Z)
   ============================================================ */

function pmesh(geo, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}
function capsule(r, len, material) {
  return new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 4, 8), material);
}
function furTex(hex, dark = 0.55) {
  const key = 'fur' + hex + dark;
  if (Tex._cache[key]) return Tex._cache[key];
  const base = new THREE.Color(hex);
  const t = Tex.canvas(512, (g, s) => {
    g.fillStyle = '#' + base.getHexString(); g.fillRect(0, 0, s, s);
    g.lineCap = 'round';
    // three coats: shadowed undercoat, mid coat, then bright guard hairs
    const pass = (n, lo, hi, alpha, wide) => {
      for (let i = 0; i < n; i++) {
        const c = base.clone().multiplyScalar(U.rand(lo, hi));
        const x = Math.random() * s, y = Math.random() * s;
        const l = U.rand(7, 24), a = Math.PI / 2 + U.rand(-0.5, 0.5);
        const grd = g.createLinearGradient(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l);
        const rgb = '#' + c.getHexString();
        grd.addColorStop(0, rgb);
        grd.addColorStop(1, 'rgba(0,0,0,0)');
        g.strokeStyle = grd;
        g.globalAlpha = alpha;
        g.lineWidth = U.rand(wide * 0.5, wide);
        g.beginPath();
        g.moveTo(x, y);
        g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
        g.stroke();
      }
    };
    pass(3600, dark * 0.7, dark * 1.15, 0.34, 2.6);
    pass(3000, 0.82, 1.14, 0.30, 1.7);
    pass(1300, 1.15, 1.5, 0.22, 1.1);
    g.globalAlpha = 1;
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  Tex._cache[key] = t;
  return t;
}
function tigerTex() {
  if (Tex._cache.tiger) return Tex._cache.tiger;
  const t = Tex.canvas(512, (g, s) => {
    g.fillStyle = '#efeade'; g.fillRect(0, 0, s, s);
    // warm cream undercoat, dense enough to read as fur at any distance
    for (let i = 0; i < 3400; i++) {
      g.fillStyle = `rgba(${200 + Math.random() * 45},${196 + Math.random() * 45},${184 + Math.random() * 40},.22)`;
      g.fillRect(Math.random() * s, Math.random() * s, U.rand(1, 3), U.rand(4, 14));
    }
    // stripes: tapered and wavering, feathered at the edges like real markings
    g.shadowColor = 'rgba(60,60,70,.7)';
    g.shadowBlur = 5;
    g.lineCap = 'round';
    for (let i = 0; i < 10; i++) {
      const y0 = U.rand(-20, s + 20);
      let py = y0;
      for (let x = 0; x <= s + 12; x += 12) {
        const y = y0 + Math.sin(x * 0.021 + i) * 15 + Math.sin(x * 0.07 + i * 2) * 4;
        g.strokeStyle = 'rgba(58,58,66,.9)';
        g.lineWidth = U.rand(5, 15) * (0.5 + Math.sin(x / s * Math.PI) * 0.7);
        g.beginPath();
        g.moveTo(x - 12, py);
        g.lineTo(x, y);
        g.stroke();
        py = y;
      }
    }
    g.shadowBlur = 0;
  });
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  Tex._cache.tiger = t;
  return t;
}

/* ============================================================
   HUMAN
   ============================================================ */
const _haft = new THREE.Vector3(), _up = new THREE.Vector3();
const _q1 = new THREE.Quaternion(), _q2 = new THREE.Quaternion(), _q3 = new THREE.Quaternion();

class HumanRig {
  constructor(opts = {}) {
    this.opts = Object.assign({ coat: 0x35566b, pants: 0x2b323a, skin: 0xc79a7a, hat: 0x1d2b36, axe: true }, opts);
    const o = this.opts;
    this.group = new THREE.Group();
    const weave = RT.noiseNormal(256, 64, 0.9, 777).clone();
    weave.needsUpdate = true;
    weave.repeat.set(6, 6);
    const coatM = new THREE.MeshPhysicalMaterial({
      color: o.coat, roughness: 0.82, metalness: 0.02,
      map: furTex(o.coat, 0.7),
      normalMap: weave, normalScale: new THREE.Vector2(0.35, 0.35),
      sheen: 0.55, sheenRoughness: 0.75, sheenColor: new THREE.Color(0x9fc6dd),
      envMapIntensity: 0.8
    });
    const darkM = mat(o.pants, 0.9, 0.02, { normalMap: weave, normalScale: new THREE.Vector2(0.7, 0.7) });
    const skinM = mat(o.skin, 0.65, 0.0);
    const bootM = mat(0x1b1f24, 0.9);
    const furM = mat(0xb9a98f, 0.95);
    this.mats = { coatM, darkM, skinM };

    this.body = new THREE.Group();
    this.group.add(this.body);

    // pelvis
    this.pelvis = new THREE.Group();
    this.pelvis.position.y = 0.94;
    this.body.add(this.pelvis);
    const hips = pmesh(new THREE.BoxGeometry(0.34, 0.24, 0.24), darkM, 0, 0, 0);
    this.pelvis.add(hips);
    const belt = pmesh(new THREE.BoxGeometry(0.36, 0.07, 0.26), mat(0x171a1d, 0.8), 0, 0.1, 0);
    this.pelvis.add(belt);

    // torso
    this.torso = new THREE.Group();
    this.torso.position.y = 0.12;
    this.pelvis.add(this.torso);
    const chest = pmesh(new THREE.CapsuleGeometry(0.21, 0.3, 4, 10), coatM, 0, 0.26, 0);
    chest.scale.set(1.15, 1, 0.82);
    this.torso.add(chest);
    // backpack
    const pack = pmesh(new THREE.BoxGeometry(0.34, 0.4, 0.2), mat(0x4a3a2a, 0.9), 0, 0.28, -0.23);
    this.torso.add(pack);
    const roll = pmesh(new THREE.CylinderGeometry(0.08, 0.08, 0.34, 8), mat(0x6b5a3e, 0.9), 0, 0.5, -0.23);
    roll.rotation.z = Math.PI / 2; this.torso.add(roll);

    // head + hood
    this.head = new THREE.Group();
    this.head.position.set(0, 0.66, 0.01);
    this.torso.add(this.head);
    const hood = pmesh(new THREE.SphereGeometry(0.185, 12, 10), coatM, 0, 0, -0.02);
    hood.scale.set(1.05, 1.1, 1.05);
    this.head.add(hood);
    const fur = pmesh(new THREE.TorusGeometry(0.155, 0.045, 6, 14), furM, 0, 0.02, 0.07);
    fur.rotation.x = 0.25; this.head.add(fur);
    const face = pmesh(new THREE.SphereGeometry(0.15, 12, 10), skinM, 0, -0.01, 0.06);
    face.scale.set(0.92, 1, 0.8);
    this.head.add(face);
    // goggles
    const gog = pmesh(new THREE.BoxGeometry(0.25, 0.085, 0.06), mat(0x1a1a1c, 0.5, 0.4), 0, 0.045, 0.12);
    this.head.add(gog);
    for (const sx of [-0.065, 0.065]) {
      const lens = pmesh(new THREE.CircleGeometry(0.042, 10),
        new THREE.MeshStandardMaterial({ color: 0xffb45c, emissive: 0x864200, emissiveIntensity: 0.45, roughness: 0.25, metalness: 0.6 }),
        sx, 0.045, 0.152);
      this.head.add(lens);
    }
    const scarf = pmesh(new THREE.TorusGeometry(0.16, 0.05, 6, 12), mat(0x8a3b33, 0.95), 0, -0.13, 0.01);
    scarf.rotation.x = Math.PI / 2; this.head.add(scarf);

    // arms
    this.armL = this._arm(-1, coatM, skinM);
    this.armR = this._arm(1, coatM, skinM);
    this.torso.add(this.armL.root, this.armR.root);

    // legs
    this.legL = this._leg(-1, darkM, bootM);
    this.legR = this._leg(1, darkM, bootM);

    // carried weapons: axe, knife and rifle, all gripped in the right hand
    if (o.axe) this._buildHeldProps(coatM, skinM);
    // rifle for poachers
    if (o.rifle) {
      const rifle = new THREE.Group();
      const barrel = pmesh(new THREE.CylinderGeometry(0.022, 0.026, 1.05, 6), mat(0x2b2f33, 0.4, 0.8));
      barrel.position.z = 0.3; barrel.rotation.x = Math.PI / 2;
      rifle.add(barrel);
      const stock = pmesh(new THREE.BoxGeometry(0.07, 0.1, 0.34), mat(0x5a3f28, 0.9), 0, -0.02, -0.2);
      rifle.add(stock);
      rifle.position.set(0.06, -0.24, 0.1);
      this.armR.hand.add(rifle);
      this.rifle = rifle;
    }
    this.phase = 0;
    this.height = 1.84;
    this.radius = 0.34;
    this.group.traverse(m => { if (m.isMesh) { m.castShadow = true; } });
  }
  /* ---------- held weapons (third person) ----------
     Each prop is parented to the right hand and passes through the fist;
     finger curls sit on the grip so the hand reads as closed around it. */
  _gripFingers(skinM, gloveM, R) {
    const g = new THREE.Group();
    const ys = [-0.030, -0.010, 0.010, 0.030];
    for (let i = 0; i < 4; i++) {
      const rr = R + 0.006;
      const arc = new THREE.Mesh(new THREE.TorusGeometry(rr, 0.0074, 5, 10, 2.45), gloveM);
      arc.rotation.x = Math.PI / 2;
      arc.rotation.z = -0.45;
      arc.position.y = ys[i];
      g.add(arc);
      const a = -0.45 + 2.45;
      const tip = new THREE.Mesh(new THREE.SphereGeometry(0.0086, 6, 5), skinM);
      tip.position.set(Math.cos(a) * rr, ys[i], -Math.sin(a) * rr);
      g.add(tip);
    }
    const th = new THREE.Mesh(new THREE.TorusGeometry(R + 0.002, 0.0082, 5, 10, 1.45), gloveM);
    th.rotation.x = Math.PI / 2;
    th.rotation.z = Math.PI * 0.62;
    th.position.y = ys[3] + 0.014;
    g.add(th);
    return g;
  }
  _buildHeldProps(coatM, skinM) {
    const gloveM = mat(0x2b2622, 0.92);
    const steel = mat(0x9aa3a8, 0.34, 0.86);
    const edge = mat(0xd6dde2, 0.24, 0.95);
    const wood = mat(0x6b4726, 0.86);
    const wrapM = mat(0x3d2c1d, 0.92);
    const gunM = mat(0x2b2f33, 0.4, 0.88);

    // glove shell over the bare hand sphere
    const glove = pmesh(new THREE.SphereGeometry(0.058, 10, 8), gloveM);
    glove.scale.set(1.05, 1.0, 1.0);
    this.armR.hand.add(glove);

    // --- axe ---
    const axe = new THREE.Group();
    axe.add(pmesh(new THREE.CylinderGeometry(0.014, 0.017, 0.64, 10), wood));
    const gripWrap = pmesh(new THREE.CylinderGeometry(0.0185, 0.0185, 0.17, 10), wrapM, 0, -0.16, 0);
    axe.add(gripWrap);
    for (let i = 0; i < 5; i++) {
      axe.add(pmesh(new THREE.CylinderGeometry(0.0192, 0.0192, 0.006, 10), mat(0x2a1d12, 0.9), 0, -0.225 + i * 0.032, 0));
    }
    const eye = pmesh(new THREE.CylinderGeometry(0.024, 0.024, 0.082, 10), steel, 0, 0.30, 0);
    eye.rotation.z = Math.PI / 2;
    axe.add(eye);
    axe.add(pmesh(new THREE.BoxGeometry(0.04, 0.068, 0.052), steel, 0.014, 0.30, 0));
    const sh = new THREE.Shape();
    sh.moveTo(0, 0.058);
    sh.lineTo(0.118, 0.092);
    sh.quadraticCurveTo(0.152, 0.034, 0.130, -0.020);
    sh.lineTo(0.090, -0.062);
    sh.lineTo(0.012, -0.050);
    sh.closePath();
    const bladeGeo = new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: true, bevelSize: 0.0018, bevelThickness: 0.0018, bevelSegments: 1, curveSegments: 8 });
    const blade = new THREE.Mesh(bladeGeo, edge);
    blade.position.set(0.032, 0.30, -0.006);
    blade.rotation.z = -0.06;
    axe.add(blade);
    axe.add(pmesh(new THREE.BoxGeometry(0.034, 0.05, 0.038), steel, -0.040, 0.30, 0));
    const axeFingers = this._gripFingers(skinM, gloveM, 0.0165);
    // move the whole head-and-haft up so the group origin sits at the grip,
    // which keeps the fist exactly where the hand is while the head rides out
    for (const ch of axe.children) ch.position.y += 0.26;
    axe.add(axeFingers);
    axe.position.set(0, 0, 0.005);
    axe.rotation.set(1.98, 0.34, 0.0);
    axe.visible = false;
    this.armR.hand.add(axe);

    // --- knife ---
    const knife = new THREE.Group();
    knife.add(pmesh(new THREE.CylinderGeometry(0.0135, 0.0155, 0.13, 10), mat(0x2c2016, 0.9)));
    blade2(knife, edge, steel);
    knife.add(this._gripFingers(skinM, gloveM, 0.0140));
    knife.position.set(0, 0.055, 0.005);
    knife.rotation.set(0.35, 0, 0.05);
    knife.visible = false;
    this.armR.hand.add(knife);

    function blade2(parent, edgeM, steelM) {
      const s2 = new THREE.Shape();
      s2.moveTo(-0.012, 0);
      s2.lineTo(0.015, 0);
      s2.lineTo(0.021, 0.155);
      s2.quadraticCurveTo(0.004, 0.190, -0.014, 0.155);
      s2.closePath();
      const g2 = new THREE.ExtrudeGeometry(s2, { depth: 0.006, bevelEnabled: true, bevelSize: 0.0012, bevelThickness: 0.0012, bevelSegments: 1, curveSegments: 6 });
      const m = new THREE.Mesh(g2, edgeM);
      m.position.set(0, 0.062, -0.003);
      parent.add(m);
      parent.add(pmesh(new THREE.BoxGeometry(0.062, 0.010, 0.024), steelM, 0, 0.062, 0));
    }

    // --- rifle (barrel runs out past the fist along +y) ---
    const rifle = new THREE.Group();
    const barrel = pmesh(new THREE.CylinderGeometry(0.013, 0.016, 0.52, 10), gunM, 0, 0.40, 0);
    rifle.add(barrel);
    rifle.add(pmesh(new THREE.BoxGeometry(0.052, 0.10, 0.075), gunM, 0, 0.235, 0));
    rifle.add(pmesh(new THREE.BoxGeometry(0.058, 0.19, 0.085), wood, 0, 0.14, 0));
    rifle.add(pmesh(new THREE.BoxGeometry(0.045, 0.09, 0.07), mat(0x17191b, 0.6, 0.15), 0, -0.045, 0.048));
    rifle.add(pmesh(new THREE.BoxGeometry(0.05, 0.24, 0.085), wood, 0, -0.15, -0.03));
    rifle.add(pmesh(new THREE.BoxGeometry(0.03, 0.07, 0.10), gunM, 0, 0.05, 0.075));
    rifle.add(this._gripFingers(skinM, gloveM, 0.0155));
    rifle.position.set(0, -0.02, 0.01);
    rifle.rotation.set(-0.08, 0, 0);
    rifle.visible = false;
    this.armR.hand.add(rifle);

    this.props = { 1: axe, 2: knife, 3: rifle };
    this.axe = axe;
    this.slot = 1;
    axe.visible = true;
  }
  setWeapon(slot) {
    if (!this.props) return;
    this.slot = slot;
    for (const k in this.props) this.props[k].visible = +k === +slot;
  }

  _arm(side, coatM, skinM) {
    const root = new THREE.Group();
    root.position.set(side * 0.27, 0.4, 0);
    const upper = pmesh(new THREE.CapsuleGeometry(0.075, 0.2, 4, 7), coatM, 0, -0.13, 0);
    root.add(upper);
    const elbow = new THREE.Group();
    elbow.position.y = -0.27;
    root.add(elbow);
    const fore = pmesh(new THREE.CapsuleGeometry(0.068, 0.18, 4, 7), coatM, 0, -0.12, 0);
    elbow.add(fore);
    const hand = new THREE.Group();
    hand.position.y = -0.26;
    elbow.add(hand);
    hand.add(pmesh(new THREE.SphereGeometry(0.062, 8, 6), skinM));
    return { root, elbow, hand };
  }
  _leg(side, darkM, bootM) {
    const root = new THREE.Group();
    root.position.set(side * 0.1, -0.08, 0);
    this.pelvis.add(root);
    const thigh = pmesh(new THREE.CapsuleGeometry(0.088, 0.24, 4, 7), darkM, 0, -0.18, 0);
    root.add(thigh);
    const knee = new THREE.Group();
    knee.position.y = -0.38;
    root.add(knee);
    const shin = pmesh(new THREE.CapsuleGeometry(0.075, 0.24, 4, 7), darkM, 0, -0.16, 0);
    knee.add(shin);
    const boot = pmesh(new THREE.BoxGeometry(0.15, 0.13, 0.26), bootM, 0, -0.35, 0.05);
    knee.add(boot);
    return { root, knee, boot };
  }
  animate(dt, speed, st = {}) {
    const spd = U.clamp(speed / 3.4, 0, 1.4);
    this.phase += dt * (2.4 + spd * 6.5);
    const s = Math.sin(this.phase), c = Math.cos(this.phase);
    const amp = U.clamp(spd, 0, 1);
    let legAmp = 0.85 * amp;
    if (st.crouch) legAmp *= 0.7;
    this.legL.root.rotation.x = s * legAmp;
    this.legR.root.rotation.x = -s * legAmp;
    this.legL.knee.rotation.x = Math.max(0, -s) * 1.1 * amp + (st.crouch ? 0.9 : 0);
    this.legR.knee.rotation.x = Math.max(0, s) * 1.1 * amp + (st.crouch ? 0.9 : 0);
    this.armL.root.rotation.x = -s * 0.6 * amp;
    this.armR.root.rotation.x = s * 0.6 * amp;
    this.armL.root.rotation.z = 0.1;
    this.armR.root.rotation.z = -0.1;
    this.armL.elbow.rotation.x = -0.25 - Math.max(0, s) * 0.4;
    this.armR.elbow.rotation.x = -0.25 - Math.max(0, -s) * 0.4;
    // attack override
    if (st.attack !== undefined && st.attack > 0) {
      const a = 1 - st.attack;
      const swing = Math.sin(Math.min(1, a * 1.4) * Math.PI);
      this.armR.root.rotation.x = -2.1 * swing;
      this.armR.root.rotation.z = -0.35 * swing;
      this.armR.elbow.rotation.x = -0.4 * swing;
      this.torso.rotation.y = -0.35 * swing;
    } else {
      this.torso.rotation.y *= 0.85;
    }
    // body bob & lean
    this.body.position.y = Math.abs(c) * 0.045 * amp;
    this.torso.rotation.x = 0.06 + spd * 0.16 + (st.crouch ? 0.35 : 0);
    this.pelvis.position.y = (st.crouch ? 0.68 : 0.94) - (st.crouch ? 0 : 0);
    // idle breathing
    if (spd < 0.1) {
      this.torso.scale.y = 1 + Math.sin(this.phase * 0.35) * 0.02;
      this.head.rotation.y = Math.sin(this.phase * 0.22) * 0.12;
    } else {
      this.torso.scale.y = 1;
      this.head.rotation.y *= 0.9;
    }
    if (st.climb) {
      this.legL.root.rotation.x = 0.9 + s * 0.5;
      this.legR.root.rotation.x = 0.9 - s * 0.5;
      this.armL.root.rotation.x = -1.7 - s * 0.5;
      this.armR.root.rotation.x = -1.7 + s * 0.5;
    }
    if (st.riding) {
      // astride the saddle: thighs forward and splayed, knees gripping the flank
      this.legL.root.rotation.x = -1.02; this.legR.root.rotation.x = -1.02;
      this.legL.root.rotation.z = -0.52; this.legR.root.rotation.z = 0.52;
      this.legL.knee.rotation.x = 1.38; this.legR.knee.rotation.x = 1.38;
      // hands forward on the scruff, elbows out
      this.armL.root.rotation.x = -0.95; this.armR.root.rotation.x = -0.95;
      this.armL.root.rotation.z = 0.30; this.armR.root.rotation.z = -0.30;
      this.armL.elbow.rotation.x = -0.60; this.armR.elbow.rotation.x = -0.60;
      this.torso.rotation.x = 0.26;
      this.head.rotation.x = -0.16;
      this.pelvis.position.y = 0.94;
    } else {
      this.legL.root.rotation.z *= 0.8;
      this.legR.root.rotation.z *= 0.8;
      this.head.rotation.x *= 0.85;
    }
    if (st.dance) {
      this.head.rotation.z = Math.sin(this.phase * 3) * 0.25;
      this.head.position.y = 0.66 + Math.abs(Math.sin(this.phase * 2)) * 0.05;
      this.armL.root.rotation.x = -2.2 + Math.sin(this.phase * 2) * 0.4;
      this.armR.root.rotation.x = -2.2 - Math.sin(this.phase * 2) * 0.4;
    }
    // weight shift when turning: the hips lead, the shoulders counter-lean
    if (st.lean) {
      this.body.rotation.z = -st.lean * 0.14;
      this.torso.rotation.z = st.lean * 0.06;
      this.pelvis.position.x = st.lean * 0.03;
    } else {
      this.body.rotation.z *= 0.85;
      this.torso.rotation.z *= 0.85;
      this.pelvis.position.x *= 0.85;
    }
    // shivering when the cold bites, arms pulled in
    if (st.shiver) {
      const q = this.phase * 17;
      this.torso.rotation.z += Math.sin(q) * 0.022 * st.shiver;
      this.head.rotation.z = Math.sin(q * 1.27) * 0.03 * st.shiver;
      this.armL.root.rotation.x = -0.25 + Math.sin(q) * 0.05;
      this.armR.root.rotation.x = -0.25 - Math.sin(q) * 0.05;
      this.torso.scale.x = 1 - 0.02 * st.shiver;
    } else {
      this.torso.scale.x += (1 - this.torso.scale.x) * 0.12;
    }
    // careful crouch-walk: weight rolls side to side
    if (st.crouch && spd > 0.05) {
      this.pelvis.position.x += Math.sin(this.phase) * 0.03;
      this.body.position.y += Math.abs(Math.sin(this.phase * 2)) * 0.01;
    }
    // weapon carry pose: the right arm stays bent around whatever is in the hand
    if (this.props) {
      const swinging = st.attack !== undefined && st.attack > 0;
      if (!swinging && !st.climb && !st.riding && !st.dance) {
        const sway = Math.sin(this.phase * 0.6) * 0.03 + (st.shiver ? Math.sin(this.phase * 17) * 0.03 : 0);
        const crouchTuck = st.crouch ? 0.15 : 0;
        if (this.slot === 3) {
          this.armR.root.rotation.x = -0.30 + sway;
          this.armR.root.rotation.z = 0.20;
          this.armR.elbow.rotation.x = -1.05 + crouchTuck;
        } else if (this.slot === 2) {
          this.armR.root.rotation.x = -0.42 + sway;
          this.armR.root.rotation.z = 0.14;
          this.armR.elbow.rotation.x = -1.15 + crouchTuck;
        } else {
          this.armR.root.rotation.x = -0.35 + sway;
          this.armR.root.rotation.z = 0.30;
          this.armR.elbow.rotation.x = -0.85 + crouchTuck;
        }
        // roll the wrist so the axe stands head-up out of the fist instead of
        // jutting forward out of sight; other slots keep the hand square
        this.armR.elbow.updateWorldMatrix(true, false);
        const k = 1 - Math.exp(-14 * Math.max(dt, 0.001));
        if (this.slot === 1) {
          _haft.set(0, 1, 0).applyQuaternion(this.axe.quaternion);
          _up.set(0.65, 0.95, 0.10).normalize().applyQuaternion(this.torso.getWorldQuaternion(_q1))
            .applyQuaternion(this.armR.elbow.getWorldQuaternion(_q2).invert());
          _q3.setFromUnitVectors(_haft, _up);
          this.armR.hand.quaternion.slerp(_q3, k);
        } else {
          this.armR.hand.quaternion.slerp(_q3.identity(), k);
        }
      }
    }
  }
  ragdollPoints() {
    const p = [];
    const v = new THREE.Vector3();
    const add = obj => { obj.getWorldPosition(v); p.push(v.clone()); };
    add(this.head);
    add(this.torso);
    add(this.pelvis);
    add(this.legL.root); add(this.legL.knee); add(this.legL.boot);
    add(this.legR.root); add(this.legR.boot);
    add(this.armL.root); add(this.armL.hand);
    add(this.armR.root); add(this.armR.hand);
    return p;
  }
}

/* ============================================================
   QUADRUPED base
   ============================================================ */
class Quadruped {
  constructor(cfg) {
    this.cfg = cfg;
    this.group = new THREE.Group();
    const furM = new THREE.MeshStandardMaterial({
      color: cfg.color, roughness: 0.92, map: cfg.tex || furTex(cfg.color, 0.6)
    });
    this.furM = furM;
    this.darkM = mat(cfg.dark || 0x2b2b2b, 0.9);
    const S = cfg.scale || 1;
    this.S = S;
    this.body = new THREE.Group();
    this.body.position.y = cfg.bodyY * S;
    this.group.add(this.body);
    // torso
    const torso = capsule(cfg.r * S, cfg.len * S, furM);
    torso.rotation.x = Math.PI / 2;
    this.body.add(torso);
    this.torso = torso;
    const chest = new THREE.Mesh(new THREE.SphereGeometry(cfg.r * 1.06 * S, 10, 8), furM);
    chest.position.set(0, 0.02 * S, cfg.len * 0.42 * S);
    chest.scale.set(1, 1.02, 1.15);
    chest.castShadow = true;
    this.body.add(chest);
    this.chest = chest;
    // neck + head
    this.headGroup = new THREE.Group();
    this.headGroup.position.set(0, cfg.r * 0.8 * S, cfg.len * 0.62 * S);
    this.body.add(this.headGroup);
    const neck = capsule(cfg.r * 0.55 * S, cfg.neck * S, furM);
    neck.rotation.x = Math.PI / 2 - 0.35;
    neck.position.set(0, -cfg.r * 0.2 * S, -cfg.neck * 0.3 * S);
    this.headGroup.add(neck);
    this.neck = neck;
    const head = new THREE.Mesh(new THREE.SphereGeometry(cfg.headR * S, 12, 10), furM);
    head.scale.set(1, 0.92, 1.08);
    head.position.set(0, 0, cfg.headR * 0.55 * S);
    head.castShadow = true;
    this.headGroup.add(head);
    this.head = head;
    // muzzle
    const muzzle = new THREE.Mesh(new THREE.BoxGeometry(cfg.headR * 0.85 * S, cfg.headR * 0.62 * S, cfg.headR * 1.0 * S), mat(cfg.muzzle || 0xd9cbb8, 0.85));
    muzzle.position.set(0, -cfg.headR * 0.25 * S, cfg.headR * 1.36 * S);
    this.headGroup.add(muzzle);
    // nose
    const nose = new THREE.Mesh(new THREE.SphereGeometry(cfg.headR * 0.16 * S, 6, 5), mat(0x14161a, 0.5));
    nose.position.set(0, -cfg.headR * 0.16 * S, cfg.headR * 1.86 * S);
    this.headGroup.add(nose);
    // ears (live objects: they twitch and fold back when alarmed)
    this.ears = [];
    for (const sx of [-1, 1]) {
      const pivot = new THREE.Group();
      pivot.position.set(sx * cfg.headR * 0.62 * S, cfg.headR * 0.76 * S, -cfg.headR * 0.15 * S);
      pivot.rotation.z = -sx * 0.3;
      this.headGroup.add(pivot);
      const ear = new THREE.Mesh(new THREE.ConeGeometry(cfg.headR * 0.34 * S, cfg.headR * 0.52 * S, 6), furM);
      ear.position.y = cfg.headR * 0.2 * S;
      pivot.add(ear);
      this.ears.push({ pivot, side: sx, base: -sx * 0.3, twitch: 0 });
    }
    // eyes
    this.eyes = [];
    for (const sx of [-1, 1]) {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(cfg.headR * 0.13 * S, 7, 6),
        new THREE.MeshStandardMaterial({ color: cfg.eye || 0x9ad8ff, emissive: cfg.eye || 0x3a7a9a, emissiveIntensity: 0.7, roughness: 0.25 }));
      eye.position.set(sx * cfg.headR * 0.42 * S, cfg.headR * 0.18 * S, cfg.headR * 1.02 * S);
      this.headGroup.add(eye);
      this.eyes.push(eye);
    }
    // legs
    this.legs = [];
    const zs = [cfg.len * 0.38, -cfg.len * 0.36];
    for (const z of zs) for (const sx of [-1, 1]) {
      const root = new THREE.Group();
      root.position.set(sx * cfg.r * 0.72 * S, -cfg.r * 0.45 * S, z * S);
      this.body.add(root);
      const upper = capsule(cfg.r * 0.34 * S, cfg.legLen * 0.42 * S, furM);
      upper.position.y = -cfg.legLen * 0.24 * S;
      root.add(upper);
      const knee = new THREE.Group();
      knee.position.y = -cfg.legLen * 0.46 * S;
      root.add(knee);
      const lower = capsule(cfg.r * 0.27 * S, cfg.legLen * 0.38 * S, this.darkM);
      lower.position.y = -cfg.legLen * 0.22 * S;
      knee.add(lower);
      const paw = new THREE.Mesh(new THREE.SphereGeometry(cfg.r * 0.34 * S, 7, 5), this.darkM);
      paw.scale.set(1, 0.7, 1.3);
      paw.position.set(0, -cfg.legLen * 0.44 * S, 0.04 * S);
      paw.castShadow = true;
      knee.add(paw);
      this.legs.push({ root, knee, paw, side: sx, front: z > 0 });
    }
    // tail
    this.tail = [];
    let prev = this.body;
    const tSeg = 3;
    for (let i = 0; i < tSeg; i++) {
      const seg = new THREE.Group();
      seg.position.set(0, cfg.r * 0.4 * S, i === 0 ? -cfg.len * 0.55 * S : -cfg.tailSeg * S);
      prev.add(seg);
      const m = capsule(cfg.r * (0.2 - i * 0.04) * S, cfg.tailSeg * 0.8 * S, furM);
      m.rotation.x = Math.PI / 2;
      m.position.z = -cfg.tailSeg * 0.4 * S;
      seg.add(m);
      this.tail.push(seg);
      prev = seg;
    }
    this.phase = Math.random() * 10;
    this.t = Math.random() * 10;
    this.height = (cfg.bodyY + cfg.r) * S * 1.4;
    this.radius = cfg.r * S * 1.6;
    this.group.traverse(m => { if (m.isMesh) { m.castShadow = true; } });
    // dense coat: staggered alpha-masked shells over the main body masses
    if (cfg.fur) {
      for (const m of [this.torso, this.chest, this.head, this.neck]) {
        RT.furCoat(m, Object.assign({ length: 0.05 * S }, cfg.fur));
      }
    }
  }
  animate(dt, speed, st = {}) {
    const spd = U.clamp(speed / (this.cfg.runSpeed || 6), 0, 1.4);
    this.phase += dt * (3 + spd * 9);
    this.t += dt;
    const s = Math.sin(this.phase), c = Math.cos(this.phase);
    const amp = U.clamp(spd, 0, 1);
    // heavy pawfalls sink slightly further into packed snow
    const sink = amp * 0.02 * this.S;
    const offs = [0, Math.PI, Math.PI, 0];
    this.legs.forEach((l, i) => {
      const ph = this.phase + (l.front ? 0 : Math.PI) + (l.side > 0 ? Math.PI : 0);
      const sw = Math.sin(ph);
      l.root.rotation.x = sw * 0.75 * amp;
      l.knee.rotation.x = Math.max(0, -sw) * 0.9 * amp;
    });
    this.body.position.y = this.cfg.bodyY * this.S + Math.abs(c) * 0.05 * amp;
    this.body.rotation.x = Math.sin(this.phase * 2) * 0.03 * amp;
    // tail sway
    this.tail.forEach((seg, i) => {
      seg.rotation.y = Math.sin(this.phase * 0.9 - i * 0.5) * (0.16 + spd * 0.15);
      seg.rotation.x = Math.sin(this.phase * 1.3 - i) * 0.08;
    });
    // head bob, look
    this.headGroup.rotation.x = -0.1 + Math.sin(this.phase * 2) * 0.04 * amp + (st.stalk ? 0.25 : 0);
    this.headGroup.rotation.y = st.lookY || 0;
    this.headGroup.position.y = this.cfg.r * 0.8 * this.S + (st.rear ? 0.5 : 0);
    if (st.rear) {
      this.group.rotation.x = -0.7;
    } else if (st.climb) {
      this.group.rotation.x = -0.9;
    } else {
      this.group.rotation.x = 0;
    }
    if (st.attack > 0) {
      const a = 1 - st.attack;
      const sw = Math.sin(Math.min(1, a * 1.3) * Math.PI);
      this.headGroup.rotation.x = 0.6 * sw;
      this.body.position.z = sw * 0.35;
    } else this.body.position.z = 0;
    if (st.dance) {
      this.head.position.y = Math.sin(this.phase * 4) * 0.09;
      this.head.rotation.z = Math.sin(this.phase * 3) * 0.2;
      this.body.rotation.z = Math.sin(this.phase * 2) * 0.12;
    }
    // low stalking posture: belly drops, head levels with the spine
    if (st.stalk) {
      this.body.position.y -= 0.12 * this.S;
      this.body.rotation.x = 0.05;
    }
    // shake the coat out after a blizzard
    if (st.shake > 0) {
      const q = this.t * 26;
      this.body.rotation.z = Math.sin(q) * 0.22 * st.shake;
      this.headGroup.rotation.z = Math.sin(q * 1.4) * 0.16 * st.shake;
      this.tail.forEach((seg, i) => { seg.rotation.y += Math.sin(q * 0.9 + i) * 0.2 * st.shake; });
    } else {
      this.body.rotation.z *= 0.9;
    }
    // panting heat dump
    if (st.pant > 0) {
      const q = this.t * 7;
      this.body.scale.y = 1 + Math.sin(q) * 0.022 * st.pant;
      this.headGroup.rotation.x += Math.sin(q) * 0.035 * st.pant;
    } else {
      this.body.scale.y += (1 - this.body.scale.y) * 0.15;
    }
    // ear physics: idle twitches, flattened when hostile
    for (const e of this.ears || []) {
      e.twitch = Math.max(0, e.twitch - dt);
      if (e.twitch <= 0 && Math.random() < dt * 0.35) e.twitch = 0.35;
      const tw = e.twitch > 0 ? Math.sin(e.twitch * 30) * 0.18 : 0;
      const alert = st.alert ? -e.side * 0.0 : 0;
      e.pivot.rotation.z = e.base + tw + (st.alert ? e.side * 0.22 : 0);
      e.pivot.rotation.x = (st.alert ? -0.25 : 0) + Math.sin(this.t * 1.3 + e.side) * 0.03;
    }
    // tail counterweights turns
    if (st.turn) {
      this.tail.forEach((seg, i) => { seg.rotation.y -= st.turn * 0.35 * (1 / (i + 1)); });
    }
    this.body.position.y -= sink;
  }
  ragdollPoints() {
    const p = []; const v = new THREE.Vector3();
    const add = o => { o.getWorldPosition(v); p.push(v.clone()); };
    add(this.headGroup); add(this.chest); add(this.body);
    add(this.legs[0].root); add(this.legs[0].knee); add(this.legs[0].paw);
    add(this.legs[1].root); add(this.legs[1].paw);
    add(this.legs[2].root); add(this.legs[2].paw);
    add(this.legs[3].root); add(this.legs[3].paw);
    return p;
  }
}

/* ---------- species ---------- */
function makeTiger() {
  const q = new Quadruped({
    color: 0xe9e4d8, dark: 0x9d9384, scale: 1.0, r: 0.36, len: 1.55, bodyY: 1.02,
    legLen: 0.86, neck: 0.36, headR: 0.3, muzzle: 0xf2ece0, eye: 0x9fe6ff,
    tailSeg: 0.34, runSpeed: 9.5, tex: tigerTex(),
    fur: { layers: 4, length: 0.05, rough: 0.95 }
  });
  // stripe planes on shoulders for extra definition
  const stripeM = mat(0x4b4b52, 0.9);
  for (let i = 0; i < 5; i++) {
    const s = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.18, 0.05), stripeM);
    s.position.set(0.34, 0.05, 0.6 - i * 0.3);
    q.body.add(s);
    const s2 = s.clone(); s2.position.x = -0.34; q.body.add(s2);
  }
  // pale chest ruff
  const ruff = new THREE.Mesh(new THREE.SphereGeometry(0.3, 9, 7), mat(0xf6f2e8, 0.95));
  ruff.position.set(0, -0.12, 0.72); ruff.scale.set(1.05, 0.7, 0.7);
  q.body.add(ruff);
  q.kind = 'tiger';
  q.name = 'Snow Tiger';
  return q;
}

function makeWolf() {
  const q = new Quadruped({
    color: 0x6d7378, dark: 0x3f4448, scale: 0.86, r: 0.28, len: 1.15, bodyY: 0.78,
    legLen: 0.66, neck: 0.3, headR: 0.235, muzzle: 0x8d9296, eye: 0xffd166,
    tailSeg: 0.28, runSpeed: 8.5
  });
  q.kind = 'wolf'; q.name = 'Wolf';
  return q;
}

function makeElk() {
  const q = new Quadruped({
    color: 0x6b4a30, dark: 0x4a3220, scale: 1.05, r: 0.34, len: 1.35, bodyY: 1.15,
    legLen: 1.0, neck: 0.55, headR: 0.25, muzzle: 0x3a2a1c, eye: 0x2b1c10,
    tailSeg: 0.22, runSpeed: 7.5
  });
  const antlerM = mat(0x9b8a6a, 0.9);
  for (const sx of [-1, 1]) {
    const ant = new THREE.Group();
    ant.position.set(sx * 0.12, 0.2, 0.05);
    q.headGroup.add(ant);
    const main = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.045, 0.85, 5), antlerM);
    main.position.y = 0.42; main.rotation.z = -sx * 0.5; main.rotation.x = -0.3;
    ant.add(main);
    for (let i = 0; i < 3; i++) {
      const tine = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.03, 0.42, 4), antlerM);
      tine.position.set(sx * (0.18 + i * 0.1), 0.55 + i * 0.14, 0.06 + i * 0.02);
      tine.rotation.z = -sx * (0.9 + i * 0.15);
      tine.rotation.x = -0.2;
      ant.add(tine);
    }
  }
  q.kind = 'elk'; q.name = 'Elk';
  return q;
}

function makeMonkey() {
  const q = new Quadruped({
    color: 0x8f8175, dark: 0x5c5148, scale: 0.5, r: 0.22, len: 0.6, bodyY: 0.42,
    legLen: 0.4, neck: 0.12, headR: 0.22, muzzle: 0xe8d6c2, eye: 0x7a3f1a,
    tailSeg: 0.2, runSpeed: 7,
    fur: { layers: 3, length: 0.028 }
  });
  // face mask
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), mat(0xf0dcc6, 0.85));
  face.position.set(0, 0.01, 0.12); face.scale.set(1, 0.95, 0.7);
  q.headGroup.add(face);
  // big anime eyes
  for (const sx of [-1, 1]) {
    const white = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), mat(0xffffff, 0.4));
    white.position.set(sx * 0.075, 0.06, 0.24);
    q.headGroup.add(white);
    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.032, 7, 6), mat(0x1a120c, 0.35));
    pupil.position.set(sx * 0.075, 0.06, 0.29);
    q.headGroup.add(pupil);
  }
  // long arms & legs (override visual by scaling)
  q.legs.forEach(l => { l.root.scale.set(1, 1.25, 1); });
  // fluffy cheeks
  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.1, 7, 6), mat(0xd8c6b0, 0.9));
    cheek.position.set(sx * 0.16, -0.02, 0.14); q.headGroup.add(cheek);
  }
  // prehensile tail curl
  q.tail.forEach((t, i) => { t.rotation.x = -0.35 - i * 0.4; });
  q.kind = 'monkey'; q.name = 'Snow Monkey';
  q.height = 0.95; q.radius = 0.26;
  return q;
}

function makeBear() {
  const q = new Quadruped({
    color: 0x3b2a22, dark: 0x251a15, scale: 1.55, r: 0.46, len: 1.75, bodyY: 1.15,
    legLen: 0.9, neck: 0.3, headR: 0.42, muzzle: 0xc9b79f, eye: 0x120d0a,
    tailSeg: 0.18, runSpeed: 7,
    fur: { layers: 5, length: 0.085 }
  });
  // pale spectacled eye-rings
  const ringM = new THREE.MeshStandardMaterial({ color: 0xe6dcc4, roughness: 0.85, emissive: 0x2a241c, emissiveIntensity: 0.3 });
  for (const sx of [-1, 1]) {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.135, 0.035, 6, 14), ringM);
    ring.position.set(sx * 0.2, 0.12, 0.36);
    q.headGroup.add(ring);
  }
  // scars
  for (let i = 0; i < 4; i++) {
    const scar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.22, 0.02), mat(0xb39a86, 0.9));
    scar.position.set(-0.16 + i * 0.06, 0.2 - i * 0.03, 0.42);
    scar.rotation.z = 0.5 + i * 0.2;
    q.headGroup.add(scar);
  }
  const scar2 = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.4, 0.02), mat(0xb39a86, 0.9));
  scar2.position.set(0.4, 0.1, 0.2); scar2.rotation.z = -0.4;
  q.body.add(scar2);
  // claws
  const clawM = mat(0x1a1512, 0.5);
  q.legs.forEach(l => {
    for (let i = 0; i < 3; i++) {
      const claw = new THREE.Mesh(new THREE.ConeGeometry(0.028, 0.13, 4), clawM);
      claw.position.set((i - 1) * 0.07, -0.55, 0.12);
      claw.rotation.x = 1.3;
      l.knee.add(claw);
    }
  });
  // shoulder hump
  const hump = new THREE.Mesh(new THREE.SphereGeometry(0.44, 9, 7), q.furM);
  hump.position.set(0, 0.26, 0.45); hump.scale.set(1.1, 0.8, 1.0);
  q.body.add(hump);
  q.kind = 'bear'; q.name = 'Spectacled Bear';
  q.height = 1.9; q.radius = 0.8; q.scale = 1.55;
  q.boss = true;
  return q;
}

function makePoacher() {
  const h = new HumanRig({ coat: 0x3a4533, pants: 0x2a2a26, skin: 0xb08a6a, hat: 0x2a2a24, rifle: true, axe: false });
  const hat = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.19, 0.14, 10), mat(0x2c2b26, 0.95));
  hat.position.y = 0.16; h.head.add(hat);
  h.kind = 'poacher';
  return h;
}
