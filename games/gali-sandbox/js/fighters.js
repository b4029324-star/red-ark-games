// Human characters: procedural models, animation, player controller, street NPCs.
var GRAVITY = 22;

var SKIN_TONES = [0xd9a97e, 0xc08457, 0xa96b42, 0x8a5636, 0xe3b894, 0xb87a4e];
var SHIRT_COLORS = [0xb8442f, 0x2f5d8c, 0x3f7a52, 0x8a6a2a, 0xa8455f, 0x4a4a52, 0x2f7a72, 0xc97b2a];

// ---- shared unit geometry: many people share one copy of every shape
var HG = {};
function hgeo(key, make) {
  var g = HG[key];
  if (!g) g = HG[key] = make();
  return g;
}

// Concatenate geometries (optionally transformed) into one buffer geometry, so a
// whole hand or a whole face is a single draw call.
function mergeGeos(list) {
  var pos = [], nor = [], uv = [], i, k;
  for (i = 0; i < list.length; i++) {
    var src = list[i][0];
    var geo = src.clone();
    if (list[i][1]) geo.applyMatrix4(list[i][1]);
    if (geo.index) { var flat = geo.toNonIndexed(); geo.dispose(); geo = flat; }
    var p = geo.attributes.position.array;
    var n = geo.attributes.normal.array;
    for (k = 0; k < p.length; k++) pos.push(p[k]);
    for (k = 0; k < n.length; k++) nor.push(n[k]);
    var u = geo.attributes.uv;
    if (u) for (k = 0; k < u.array.length; k++) uv.push(u.array[k]);
    geo.dispose();
  }
  var out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  if (uv.length) out.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return out;
}

function T(x, y, z) {
  return new THREE.Matrix4().makeTranslation(x || 0, y || 0, z || 0);
}

// Tapered limb with rounded ends: cylinder plus a hemisphere at each end.
function limbGeo(key, rTop, rBot, len, seg) {
  return hgeo(key, function () {
    var h = Math.max(6, Math.floor(seg / 2));
    var top = new THREE.SphereGeometry(rTop, seg, h, 0, Math.PI * 2, 0, Math.PI / 2);
    var bot = new THREE.SphereGeometry(rBot, seg, h, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2);
    var mid = new THREE.CylinderGeometry(rTop, rBot, len, seg, 1, true);
    return mergeGeos([[top, T(0, len / 2, 0)], [mid, null], [bot, T(0, -len / 2, 0)]]);
  });
}

// A hand: palm block, four rounded fingers and a thumb, mirrored for the left.
function handGeo(right) {
  return hgeo(right ? 'handR' : 'handL', function () {
    var sx = right ? 1 : -1;
    var list = [];
    list.push([new THREE.BoxGeometry(0.074, 0.078, 0.034), T(0, -0.005, 0)]);
    // knuckle pad, so the palm is not a hard slab
    list.push([new THREE.SphereGeometry(0.03, 10, 8), new THREE.Matrix4().makeTranslation(0, -0.036, 0.002).multiply(new THREE.Matrix4().makeScale(1.15, 0.7, 0.55))]);
    var lens = [0.046, 0.052, 0.048, 0.038];
    var xs = [-0.026, -0.0088, 0.0088, 0.026];
    for (var i = 0; i < 4; i++) {
      var g = limbGeo('finger' + i, 0.0092, 0.0080, lens[i], 6);
      var m = T(xs[i] * sx, -0.038 - lens[i] / 2, 0.003);
      m.multiply(new THREE.Matrix4().makeRotationX(0.12 + i * 0.03));
      list.push([g, m]);
    }
    var thumb = limbGeo('thumb', 0.0115, 0.0098, 0.030, 6);
    var tm = T(0.044 * sx, -0.014, 0.010);
    tm.multiply(new THREE.Matrix4().makeRotationZ(-0.85 * sx));
    list.push([thumb, tm]);
    return mergeGeos(list);
  });
}

// The head parts below are modelled on a round reference skull; this squashes
// them to human proportions (about 15.5 cm across, 20 cm front to back) so the
// face is not a ball.
var HEAD_SQUASH = new THREE.Matrix4().makeScale(0.78, 1, 0.86);
function headScale(g) { g.applyMatrix4(HEAD_SQUASH); return g; }

// Cheeks, jaw, chin, brow ridge, nose and ears: one skin mesh.
function faceGeo() {
  return hgeo('face', function () {
    var list = [];
    list.push([new THREE.SphereGeometry(0.094, 14, 10), new THREE.Matrix4().makeTranslation(0, 1.737, 0.012).multiply(new THREE.Matrix4().makeScale(0.88, 0.72, 0.92))]);
    list.push([new THREE.SphereGeometry(0.034, 10, 8), new THREE.Matrix4().makeTranslation(0, 1.704, 0.070).multiply(new THREE.Matrix4().makeScale(1.25, 0.85, 0.9))]);
    // brow ridge and cheekbones
    list.push([new THREE.SphereGeometry(0.03, 10, 8), T(0, 1.827, 0.096).multiply(new THREE.Matrix4().makeScale(1.45, 0.42, 0.62))]);
    list.push([new THREE.SphereGeometry(0.028, 10, 8), T(0.056, 1.775, 0.082).multiply(new THREE.Matrix4().makeScale(1, 0.8, 0.8))]);
    list.push([new THREE.SphereGeometry(0.028, 10, 8), T(-0.056, 1.775, 0.082).multiply(new THREE.Matrix4().makeScale(1, 0.8, 0.8))]);
    // nose: a smooth bridge sloping down from the brow to the tip
    list.push([limbGeo('nosebridge', 0.0135, 0.0105, 0.056, 8),
      T(0, 1.789, 0.110).multiply(new THREE.Matrix4().makeRotationX(2.72))]);
    list.push([new THREE.SphereGeometry(0.022, 10, 8), T(0, 1.762, 0.124).multiply(new THREE.Matrix4().makeScale(1.0, 0.85, 1.05))]);
    list.push([new THREE.SphereGeometry(0.017, 8, 6), T(0.017, 1.756, 0.122)]);
    list.push([new THREE.SphereGeometry(0.017, 8, 6), T(-0.017, 1.756, 0.122)]);
    // ears
    list.push([new THREE.SphereGeometry(0.031, 10, 8), T(0.112, 1.789, 0.002).multiply(new THREE.Matrix4().makeScale(0.36, 1.0, 0.74))]);
    list.push([new THREE.SphereGeometry(0.031, 10, 8), T(-0.112, 1.789, 0.002).multiply(new THREE.Matrix4().makeScale(0.36, 1.0, 0.74))]);
    return headScale(mergeGeos(list));
  });
}

function eyeWhiteGeo() {
  return hgeo('eyes', function () {
    var e = new THREE.SphereGeometry(0.019, 12, 10);
    return headScale(mergeGeos([
      [e, T(0.0425, 1.803, 0.106).multiply(new THREE.Matrix4().makeScale(1, 0.92, 0.62))],
      [e, T(-0.0425, 1.803, 0.106).multiply(new THREE.Matrix4().makeScale(1, 0.92, 0.62))]
    ]));
  });
}

function irisGeo() {
  return hgeo('iris', function () {
    var e = new THREE.SphereGeometry(0.0105, 10, 8);
    return headScale(mergeGeos([
      [e, T(0.0425, 1.802, 0.1205).multiply(new THREE.Matrix4().makeScale(1, 1, 0.42))],
      [e, T(-0.0425, 1.802, 0.1205).multiply(new THREE.Matrix4().makeScale(1, 1, 0.42))]
    ]));
  });
}

function browGeo() {
  return hgeo('brows', function () {
    var b = new THREE.SphereGeometry(0.0085, 10, 8);
    var shape = new THREE.Matrix4().makeScale(2.8, 0.5, 0.66);
    return headScale(mergeGeos([
      [b, T(0.0455, 1.836, 0.100).multiply(shape).multiply(new THREE.Matrix4().makeRotationZ(0.1))],
      [b, T(-0.0455, 1.836, 0.100).multiply(shape).multiply(new THREE.Matrix4().makeRotationZ(-0.1))]
    ]));
  });
}

function lipGeo() {
  return hgeo('lips', function () {
    var lip = new THREE.SphereGeometry(0.026, 10, 8);
    return headScale(mergeGeos([
      [lip, T(0, 1.7335, 0.101).multiply(new THREE.Matrix4().makeScale(1, 0.34, 0.42))],
      [lip, T(0, 1.7225, 0.100).multiply(new THREE.Matrix4().makeScale(0.86, 0.3, 0.4))]
    ]));
  });
}

function hairGeo(style) {
  return hgeo('hair_' + style, function () {
    if (style === 'long') {
      return headScale(mergeGeos([
        [new THREE.SphereGeometry(0.123, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.62), T(0, 1.792, -0.004).multiply(new THREE.Matrix4().makeScale(1.04, 1.08, 1.06))],
        [new THREE.SphereGeometry(0.098, 14, 10), T(0, 1.742, -0.052).multiply(new THREE.Matrix4().makeScale(1.05, 1.3, 0.72))]
      ]));
    }
    if (style === 'bun') {
      return headScale(mergeGeos([
        [new THREE.SphereGeometry(0.122, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.58), T(0, 1.795, -0.004).multiply(new THREE.Matrix4().makeScale(1.03, 1.05, 1.05))],
        [new THREE.SphereGeometry(0.05, 12, 10), T(0, 1.872, -0.086)]
      ]));
    }
    return headScale(new THREE.SphereGeometry(0.1215, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.56).applyMatrix4(T(0, 1.795, -0.003).multiply(new THREE.Matrix4().makeScale(1.03, 1.05, 1.05))));
  });
}

function buildHuman(opts) {
  var s = opts.scale || 1;
  var g = new THREE.Group();

  var skinHex = opts.skin === undefined ? 0xc08457 : opts.skin;
  var shirtHex = opts.shirt === undefined ? 0xb8442f : opts.shirt;
  var pantsHex = opts.pants === undefined ? 0x2b3340 : opts.pants;
  var hairHex = opts.hair === undefined ? 0x1a1410 : opts.hair;

  // mats[0..2] are shirt, skin and trousers: the ragdoll colours and the zombie
  // recolour read them by index, so their order must not change.
  var shirt = new THREE.MeshStandardMaterial({ color: shirtHex, roughness: 0.84, metalness: 0.02 });
  var skin = new THREE.MeshStandardMaterial({ color: skinHex, roughness: 0.56, metalness: 0.0 });
  var pants = new THREE.MeshStandardMaterial({ color: pantsHex, roughness: 0.9, metalness: 0.0 });
  var boot = new THREE.MeshStandardMaterial({ color: 0x241f1b, roughness: 0.5, metalness: 0.06 });
  var sole = new THREE.MeshStandardMaterial({ color: 0x14110f, roughness: 0.85 });
  var hair = new THREE.MeshStandardMaterial({ color: hairHex, roughness: 0.76 });
  var eyeWhite = new THREE.MeshStandardMaterial({ color: 0xe9e2d5, roughness: 0.24 });
  var iris = new THREE.MeshStandardMaterial({ color: 0x2a1c11, roughness: 0.18 });
  var lips = new THREE.MeshStandardMaterial({ color: new THREE.Color(skinHex).multiplyScalar(0.72).getHex(), roughness: 0.42 });
  var leather = new THREE.MeshStandardMaterial({ color: 0x2b221b, roughness: 0.62 });
  var brass = new THREE.MeshStandardMaterial({ color: 0xa98d4e, roughness: 0.32, metalness: 0.7 });
  var mats = [shirt, skin, pants, boot, sole, hair, eyeWhite, iris, lips, leather, brass];

  function add(geo, mat, parent, sx, sy, sz, x, y, z) {
    var m = new THREE.Mesh(geo, mat);
    m.scale.set(sx * s, sy * s, sz * s);
    m.position.set((x || 0) * s, (y || 0) * s, (z || 0) * s);
    m.castShadow = true;
    m.receiveShadow = true;
    (parent || g).add(m);
    return m;
  }

  var sphere = hgeo('sphere', function () { return new THREE.SphereGeometry(1, 24, 18); });
  // softer, cheaper ball for the body's round forms: the head keeps the fine one
  var bump = hgeo('bump', function () { return new THREE.SphereGeometry(1, 16, 12); });
  var build = 0.97 + Math.random() * 0.1;       // slim .. stocky

  // A lathe turns a height/radius profile into one smooth surface, so the trunk
  // has a real silhouette (seat, waist, ribcage, sloping shoulders) instead of
  // stacked cylinders. Cross-sections are squashed front-to-back by the mesh
  // scale, the way a body is deeper than it is wide.
  function lathe(key, pts, seg) {
    return hgeo(key, function () {
      var v = [];
      for (var i = 0; i < pts.length; i++) v.push(new THREE.Vector2(pts[i][0], pts[i][1]));
      return new THREE.LatheGeometry(v, seg || 28);
    });
  }

  // seat and hips (trousers)
  add(lathe('pelvis', [
    [0.002, 0.872], [0.075, 0.876], [0.118, 0.884], [0.142, 0.900],
    [0.157, 0.930], [0.163, 0.962], [0.159, 0.998], [0.152, 1.030], [0.147, 1.056]
  ]), pants, g, 1, 1, 0.72 * build, 0, 0, 0);
  // at rest the seat sits low: two soft forms on the back half
  add(bump, pants, g, 0.078, 0.072, 0.062, 0.066, 0.945, -0.038);
  add(bump, pants, g, 0.078, 0.072, 0.062, -0.066, 0.945, -0.038);

  // trunk: waist in, ribcage out, shoulders sloping away from the neck
  // profiles are measured from the ground (1.04 .. 1.65) but updateAnim drives the
  // torso pivot at 1.33 every frame, so the geometry is stored around that pivot
  var torso = add(lathe('trunk', [
    [0.150, -0.290], [0.146, -0.240], [0.141, -0.190], [0.140, -0.150],
    [0.147, -0.095], [0.160, -0.040], [0.175, 0.020], [0.187, 0.075],
    [0.194, 0.125], [0.196, 0.170], [0.190, 0.202], [0.176, 0.230],
    [0.146, 0.256], [0.108, 0.280], [0.082, 0.302], [0.074, 0.320]
  ]), shirt, g, 1, 1, 0.66 * build, 0, 1.33, 0);
  var chest = add(bump, shirt, g, 0.072, 0.055, 0.052, 0.062, 1.452, 0.042);
  add(bump, shirt, g, 0.072, 0.055, 0.052, -0.062, 1.452, 0.042);
  var shoulders = add(bump, shirt, g, 0.20, 0.062, 0.088, 0, 1.545, 0);
  // deltoid caps, so the arm joint is round rather than a cut tube
  add(bump, shirt, g, 0.072, 0.068, 0.070, 0.168, 1.548, 0);
  add(bump, shirt, g, 0.072, 0.068, 0.070, -0.168, 1.548, 0);

  // collar opening at the neckline and the shirt hem tucked over the belt
  add(hgeo('collar', function () { return new THREE.CylinderGeometry(0.084, 0.078, 0.042, 24, 1, true); }), shirt, g, 1, 1, 0.86, 0, 1.632, 0.004);
  add(lathe('hem', [[0.156, 1.030], [0.160, 1.046], [0.155, 1.058]], 28), shirt, g, 1, 1, 0.67 * build, 0, 0, 0);
  // belt with a buckle
  add(hgeo('belt', function () { return new THREE.CylinderGeometry(0.158, 0.158, 0.044, 28, 1, true); }), leather, g, 1, 1, 0.72 * build, 0, 1.036, 0);
  add(hgeo('buckle', function () { return new THREE.BoxGeometry(0.05, 0.032, 0.013); }), brass, g, 1, 1, 1, 0, 1.036, 0.117);

  var neck = add(hgeo('neck', function () { return new THREE.CylinderGeometry(0.058, 0.076, 0.09, 20, 1, true); }), skin, g, 1, 1, 0.92, 0, 1.663, 0.004);

  // ---------------- head: one group, so it can bob and turn as a unit
  var headRoot = new THREE.Group();
  g.add(headRoot);
  headRoot.userData.part = 'head';

  var head = add(sphere, skin, headRoot, 0.078, 0.118, 0.102, 0, 1.79, 0);
  add(faceGeo(), skin, headRoot, 1, 1, 1, 0, 0, 0);
  add(eyeWhiteGeo(), eyeWhite, headRoot, 1, 1, 1, 0, 0, 0);
  add(irisGeo(), iris, headRoot, 1, 1, 1, 0, 0, 0);
  add(browGeo(), hair, headRoot, 1, 1, 1, 0, 0, 0);
  add(lipGeo(), lips, headRoot, 1, 1, 1, 0, 0, 0);

  var styles = ['short', 'short', 'short', 'long', 'bun'];
  var style = opts.hairStyle || styles[(Math.random() * styles.length) | 0];
  var hairM = add(hairGeo(style), hair, headRoot, 1, 1, 1, 0, 0, 0);
  if (opts.bald) hairM.visible = false;
  // stubble / beard on some of the men
  var beard = null;
  if (Math.random() < 0.42) {
    beard = add(hgeo('beard', function () {
      return headScale(new THREE.SphereGeometry(0.096, 14, 10, 0, Math.PI * 2, Math.PI * 0.42, Math.PI * 0.3)
        .applyMatrix4(T(0, 1.737, 0.012).multiply(new THREE.Matrix4().makeScale(0.9, 0.78, 0.94))));
    }), hair, headRoot, 1, 1, 1, 0, 0, 0);
    beard.material = new THREE.MeshStandardMaterial({ color: new THREE.Color(hairHex).lerp(new THREE.Color(skinHex), 0.25).getHex(), roughness: 0.9 });
    mats.push(beard.material);
  }

  // ---------------- arms: upper, elbow, forearm, hand with fingers
  function limb(x, y, len, r1, r2, mat, parent, key) {
    var pivot = new THREE.Group();
    pivot.position.set(x * s, y * s, 0);
    add(limbGeo(key, r1, r2, len, 12), mat, pivot, 1, 1, 1, 0, -len / 2, 0);
    (parent || g).add(pivot);
    return pivot;
  }

  var armL = limb(-0.188, 1.548, 0.30, 0.056, 0.045, skin, g, 'uarm');
  var armR = limb(0.188, 1.548, 0.30, 0.056, 0.045, skin, g, 'uarm');
  // short sleeves, so the shirt reads as clothing rather than paint
  add(hgeo('sleeve', function () { return new THREE.CylinderGeometry(0.058, 0.066, 0.155, 20, 1, true); }), shirt, armL, 1, 1, 1, 0, -0.06, 0);
  add(hgeo('sleeve', function () { return new THREE.CylinderGeometry(0.058, 0.066, 0.155, 20, 1, true); }), shirt, armR, 1, 1, 1, 0, -0.06, 0);

  var elbowL = limb(0, -0.30, 0.27, 0.046, 0.036, skin, armL, 'farm');
  var elbowR = limb(0, -0.30, 0.27, 0.046, 0.036, skin, armR, 'farm');

  var handL = new THREE.Group();
  handL.position.set(0, -0.275 * s, 0);
  elbowL.add(handL);
  add(handGeo(false), skin, handL, 1, 1, 1, 0, 0, 0);

  var handR = new THREE.Group();
  handR.position.set(0, -0.275 * s, 0);
  elbowR.add(handR);
  add(handGeo(true), skin, handR, 1, 1, 1, 0, 0, 0);

  // ---------------- legs: thigh, knee, shin, shoe with a sole
  var legL = limb(-0.089, 0.925, 0.43, 0.082, 0.062, pants, g, 'thigh');
  var legR = limb(0.089, 0.925, 0.43, 0.082, 0.062, pants, g, 'thigh');
  var kneeL = limb(0, -0.43, 0.43, 0.06, 0.042, pants, legL, 'shin');
  var kneeR = limb(0, -0.43, 0.43, 0.06, 0.042, pants, legR, 'shin');
  add(hgeo('cuff', function () { return new THREE.CylinderGeometry(1, 1, 1, 20, 1, true); }), pants, kneeL, 0.047, 0.05, 0.047, 0, -0.398, 0);
  add(hgeo('cuff', function () { return new THREE.CylinderGeometry(1, 1, 1, 20, 1, true); }), pants, kneeR, 0.047, 0.05, 0.047, 0, -0.398, 0);

  function shoeGeo() {
    return hgeo('shoe', function () {
      return mergeGeos([
        [new THREE.SphereGeometry(1, 16, 12), T(0, 0.016, 0.01).multiply(new THREE.Matrix4().makeScale(0.05, 0.03, 0.115))],
        [new THREE.SphereGeometry(1, 16, 12), T(0, 0.008, 0.10).multiply(new THREE.Matrix4().makeScale(0.046, 0.026, 0.05))],
        [new THREE.SphereGeometry(1, 16, 12), T(0, 0.028, -0.07).multiply(new THREE.Matrix4().makeScale(0.048, 0.042, 0.05))]
      ]);
    });
  }
  var shoeL = add(shoeGeo(), boot, kneeL, 1, 1, 1, 0, -0.452, 0.05);
  var footL = shoeL;
  var shoeR = add(shoeGeo(), boot, kneeR, 1, 1, 1, 0, -0.452, 0.05);
  var footR = shoeR;
  var soleGeo = hgeo('sole', function () {
    return mergeGeos([
      [new THREE.SphereGeometry(1, 16, 10), T(0, 0, 0).multiply(new THREE.Matrix4().makeScale(0.05, 0.009, 0.117))],
      [new THREE.SphereGeometry(1, 16, 10), T(0, 0, 0.098).multiply(new THREE.Matrix4().makeScale(0.046, 0.009, 0.052))]
    ]);
  });
  add(soleGeo, sole, kneeL, 1, 1, 1, 0, -0.487, 0.05);
  add(soleGeo, sole, kneeR, 1, 1, 1, 0, -0.487, 0.05);

  // the aim raycast resolves these names for limb ripping
  armL.userData.part = 'armL';
  armR.userData.part = 'armR';
  legL.userData.part = 'legL';
  legR.userData.part = 'legR';

  return {
    group: g, mats: mats, scale: s,
    parts: {
      torso: torso, chest: chest, shoulders: shoulders, neck: neck, head: head,
      headRoot: headRoot, hair: hairM,
      armL: armL, armR: armR, elbowL: elbowL, elbowR: elbowR, handL: handL, handR: handR,
      legL: legL, legR: legR, kneeL: kneeL, kneeR: kneeR, footL: footL, footR: footR
    }
  };
}

function Fighter(scene, opts) {
  opts = opts || {};
  this.scene = scene;
  this.scale = opts.scale || 1;
  this.body = buildHuman({
    scale: this.scale,
    shirt: opts.shirt === undefined ? 0xb8442f : opts.shirt,
    skin: opts.skin === undefined ? 0xc08457 : opts.skin,
    pants: opts.pants === undefined ? 0x2b3340 : opts.pants,
    hair: opts.hair
  });
  this.group = this.body.group;
  this.parts = this.body.parts;
  scene.add(this.group);

  this.pos = new THREE.Vector3(opts.x || 0, 0, opts.z || 0);
  this.vel = new THREE.Vector3();
  this.yaw = 0;
  this.spin = 0;
  this.radius = 0.42 * this.scale;
  this.maxHp = opts.hp || 100;
  this.hp = this.maxHp;
  this.alive = true;
  this.grounded = true;
  this.animT = Math.random() * 10;
  this.flash = 0;
  this.stagger = 0;
  this.ragdoll = null;
  this.attackAnim = 0;
  this.attackKind = null;
  this.airTime = 0;
  this.held = false;
  this.heldAnim = false;
  this.thrown = 0;
  this.kind = opts.kind || 'person';
  this.name = opts.name || '';
  this.mood = 'calm';
  this.friend = 0;
  this.downed = 0;
  this.removed = false;
  this.shadow = (typeof World !== 'undefined' && World.shadow) ? World.shadow(0.6 * this.scale) : null;
  if (this.shadow) {
    this.shadow.position.set(this.pos.x, 0.04, this.pos.z);
    scene.add(this.shadow);
  }
  this.group.position.copy(this.pos);
}

Fighter.prototype.forward = function (out) {
  out.set(Math.sin(this.yaw), 0, Math.cos(this.yaw));
  return out;
};

Fighter.prototype.center = function (out) {
  out.set(this.pos.x, this.pos.y + 1.2 * this.scale, this.pos.z);
  return out;
};

Fighter.prototype.applyKnockback = function (vx, vy, vz) {
  this.vel.x += vx;
  this.vel.y += vy;
  this.vel.z += vz;
  if (vy > 1.2) this.grounded = false;
};

// Returns true when this hit was lethal.
Fighter.prototype.takeHit = function (dmg, fromPos, force, power) {
  if (!this.alive) return false;
  this.hp -= dmg;
  this.flash = 0.2;
  this.stagger = 0.24 + (power || 0) * 0.1;
  var dx = this.pos.x - fromPos.x;
  var dz = this.pos.z - fromPos.z;
  var d = Math.sqrt(dx * dx + dz * dz) || 1;
  var k = (force || 8) / Math.max(0.35, d);
  this.applyKnockback(dx * k, (force || 8) * 0.3, dz * k);
  this.spin += (Math.random() - 0.5) * (power || 1) * 2.4;
  if (this.hp <= 0) {
    this.hp = 0;
    this.alive = false;
    this.stagger = 0;
    return true;
  }
  return false;
};

Fighter.prototype.updatePhysics = function (dt, bounds) {
  if (!this.alive) return;
  var b = bounds || { x: 60, z: 60 };
  if (this.thrown > 0) this.thrown -= dt;
  this.vel.y -= GRAVITY * dt;
  this.pos.x += this.vel.x * dt;
  this.pos.y += this.vel.y * dt;
  this.pos.z += this.vel.z * dt;

  if (this.pos.y <= 0) {
    if (this.thrown > 0 && this.vel.y < -7) {
      this.die();
      return;
    }
    if (!this.grounded && this.vel.y < -10 && typeof FX !== 'undefined') FX.dust(this.pos, 0.5 * this.scale);
    this.pos.y = 0;
    if (this.vel.y < -6) this.stagger = Math.max(this.stagger, 0.25);
    this.vel.y = 0;
    this.grounded = true;
    this.airTime = 0;
    var fr = Math.pow(0.0013, dt);
    this.vel.x *= fr;
    this.vel.z *= fr;
    this.spin *= Math.pow(0.08, dt);
  } else {
    this.grounded = false;
    this.airTime += dt;
  }

  var half = b.x - this.radius;
  var halfZ = b.z - this.radius;
  if (this.pos.x > half) { this.pos.x = half; this.vel.x *= -0.28; }
  if (this.pos.x < -half) { this.pos.x = -half; this.vel.x *= -0.28; }
  if (this.pos.z > halfZ) { this.pos.z = halfZ; this.vel.z *= -0.28; }
  if (this.pos.z < -halfZ) { this.pos.z = -halfZ; this.vel.z *= -0.28; }

  this.group.position.copy(this.pos);
  this.group.rotation.y = this.yaw;
  if (this.shadow) this.shadow.position.set(this.pos.x, 0.04, this.pos.z);
  this.group.rotation.x = Math.max(-1.2, Math.min(1.2, this.spin * 0.4));
  this.group.rotation.z = Math.max(-1.2, Math.min(1.2, -this.spin * 0.25));
};

Fighter.prototype.updateAnim = function (dt, moving, speed) {
  var p = this.parts;
  var rate = 2.4 + (moving ? speed * 1.5 : 0);
  this.animT += dt * rate;
  var amp = moving ? Math.min(1, speed / 8) : 0;
  var phase = this.animT * 1.6;
  var swing = Math.sin(phase) * 0.55 * amp;

  p.legL.rotation.x = swing;
  p.legR.rotation.x = -swing;
  p.kneeL.rotation.x = Math.max(0, -swing) * 1.1;
  p.kneeR.rotation.x = Math.max(0, swing) * 1.1;
  // arms counter-swing the legs on the same side, as in a real gait
  p.armL.rotation.x = swing * 0.85;
  p.armR.rotation.x = -swing * 0.85;
  p.elbowL.rotation.x = -0.25 - Math.max(0, -swing) * 0.5;
  p.elbowR.rotation.x = -0.25 - Math.max(0, swing) * 0.5;
  p.torso.position.y = (1.33 + Math.abs(Math.sin(phase)) * 0.012 * amp) * this.scale;
  p.torso.rotation.z = Math.sin(phase) * 0.02 * amp;

  // the head rides on the body: a little bob, and it looks about when standing
  if (p.headRoot) {
    p.headRoot.position.y = Math.sin(phase * 0.5) * 0.008 * (0.4 + amp) * this.scale;
    var look = Math.sin(this.animT * 0.42) * 0.16 * (1 - amp);
    p.headRoot.rotation.y = look;
  }

  if (this.stagger > 0) {
    this.stagger -= dt;
    p.torso.rotation.x = -0.28 * Math.min(1, this.stagger * 4);
    p.torso.rotation.z = Math.sin(this.stagger * 34) * 0.05;
  } else {
    p.torso.rotation.x *= 0.86;
    p.torso.rotation.z *= 0.9;
  }

  // hands move for real: reach out to grab, hold the load, then whip it away
  if (this.carry > 0.001 || this.reachT > 0 || this.throwT > 0) {
    var cw = Math.max(0, Math.min(1, this.carry));
    var reachOut = this.reachT > 0 ? Math.min(1, this.reachT / 0.18) : 0;
    cw = Math.max(cw, 0.6 * reachOut);
    var heavy = Math.max(0, Math.min(1, this.carryHeavy || 0));
    var holdX = -1.18 + heavy * 0.4;        // heavy loads hang lower
    var holdZ = -0.16 + heavy * 0.08;
    var targetX = holdX - reachOut * 0.3;   // arm straight out while reaching
    if (this.throwT > 0) targetX = -2.3 * Math.min(1, this.throwT / 0.12);
    p.armR.rotation.x = p.armR.rotation.x * (1 - cw) + targetX * cw;
    p.armR.rotation.z = p.armR.rotation.z * (1 - cw) + holdZ * cw;
    var elbow = (-0.2 - (1 - heavy) * 0.6) * (1 - reachOut);
    p.elbowR.rotation.x = p.elbowR.rotation.x * (1 - cw) + elbow * cw;
    var sup = cw * (0.3 + 0.45 * heavy);    // off hand steadies a heavy load
    p.armL.rotation.x = p.armL.rotation.x * (1 - sup) + (-1.0) * sup;
    p.elbowL.rotation.x = p.elbowL.rotation.x * (1 - sup) + (-0.55) * sup;
  }

  if (this.attackAnim > 0) {
    this.attackAnim -= dt;
    var t = Math.max(0, this.attackAnim);
    var fa = 1 - Math.min(1, t / 0.09);
    var out = Math.sin(Math.min(1, fa * 1.5) * Math.PI);
    if (this.attackKind === 'kick') {
      p.legR.rotation.x = -1.9 * out;
      p.kneeR.rotation.x = 0.2 * out;
      p.torso.rotation.x = 0.22 * out;
    } else if (this.attackKind === 'swing') {
      var s2 = Math.sin(Math.min(1, fa * 1.4) * Math.PI);
      p.armR.rotation.x = -2.1 * s2;
      p.armR.rotation.z = -0.7 * s2;
      p.elbowR.rotation.x = -0.3 - 0.9 * s2;
      p.torso.rotation.y = -0.5 * s2;
    } else {
      p.armR.rotation.x = -Math.PI * 0.62 * out;
      p.elbowR.rotation.x = -0.12 * out;
      p.armL.rotation.x = 0.3 * out;
      p.torso.rotation.y = -0.32 * out;
      p.torso.rotation.x = -0.1 * out;
    }
  } else {
    p.torso.rotation.y *= 0.82;
    p.armR.rotation.z *= 0.85;
  }

  if (this.heldAnim) {
    p.armR.rotation.x = -1.9;
    p.armL.rotation.x = -1.9;
    p.elbowR.rotation.x = -0.2;
    p.elbowL.rotation.x = -0.2;
  }

  var f = this.flash > 0 ? this.flash / 0.2 : 0;
  for (var i = 0; i < 2; i++) {
    var m = this.body.mats[i];
    if (!m.emissive) continue;
    m.emissive.setRGB(f * 0.5, f * 0.06, f * 0.02);
  }
  if (this.flash > 0) this.flash -= dt;
};

Fighter.prototype.die = function (extraVel) {
  this.alive = false;
  this.held = false;
  this.heldAnim = false;
  this.downed = 0;
  this.group.visible = false;
  if (this.shadow) this.shadow.visible = false;
  var r = new Ragdoll(this.scene, {
    x: this.pos.x, y: this.pos.y, z: this.pos.z, scale: this.scale,
    shirt: this.body.mats[0].color.getHex(),
    skin: this.body.mats[1].color.getHex(),
    pants: this.body.mats[2].color.getHex(),
    missing: this.lost
  });
  this.ragdoll = r;
  var v = extraVel || this.vel;
  r.addVelocity(v.x * 0.55, v.y * 0.35 + 1.2, v.z * 0.55);
  r.sync();
  return r;
};

Fighter.prototype.remove = function () {
  this.removed = true;
  if (this.group.parent) this.group.parent.remove(this.group);
  if (this.shadow) {
    if (this.shadow.parent) this.shadow.parent.remove(this.shadow);
    this.shadow.geometry.dispose();
    this.shadow = null;
  }
  for (var i = 0; i < this.body.mats.length; i++) this.body.mats[i].dispose();
};

// ---------------------------------------------------------------- player
function Player(scene, opts) {
  opts = opts || {};
  Fighter.call(this, scene, {
    x: 0, z: 8, shirt: 0x2b3a55, skin: 0xc08457, pants: 0x1e2228, scale: 1.02
  });
  this.kind = 'player';
  this.maxHp = 100;
  this.hp = 100;
  this.speed = 0;
  this.stamina = 1;
  this.sprinting = false;
  this.punchCd = 0;
  this.kickCd = 0;
  this.attackDur = 0;
  this.attackKind = null;
  this.hitResolved = true;
  this.jumpWanted = false;
  this.aimYaw = 0;
  this.flipT = 0;
  this.flipDur = 0.62;
  this.flipCd = 0;
  this.invuln = 0;
  this.hurtAt = -99;
  // hand animation state: 0 = swinging free, 1 = carrying
  this.carry = 0;
  this.carryTarget = 0;
  this.carryHeavy = 0;
  this.reachT = 0;
  this.throwT = 0;
}
Player.prototype = Object.create(Fighter.prototype);
Player.prototype.constructor = Player;

Player.prototype.tryAttack = function (kind) {
  if (this.attackDur > 0 || this.heldAnim) return false;
  if (kind === 'swing') {
    if (this.punchCd > 0) return false;
    this.punchCd = 0.44;
    this.attackDur = 0.34;
    this.attackKind = 'swing';
    this.attackAnim = this.attackDur;
    this.hitResolved = false;
    return true;
  }
  if (kind === 'kick') {
    if (this.kickCd > 0) return false;
    this.kickCd = 0.62;
    this.attackDur = 0.46;
    this.attackKind = 'kick';
  } else {
    if (this.punchCd > 0) return false;
    this.punchCd = 0.28;
    this.attackDur = 0.26;
    this.attackKind = 'punch';
  }
  this.attackAnim = this.attackDur;
  this.hitResolved = false;
  if (typeof Sfx !== 'undefined' && Sfx.whiff) Sfx.whiff();
  return true;
};

// Backflip: a backwards leap with a full rotation, costs stamina.
Player.prototype.tryBackflip = function () {
  if (this.flipT > 0 || this.flipCd > 0) return false;
  if (!this.grounded || this.stamina < 0.25) return false;
  this.flipT = this.flipDur;
  this.flipCd = 1.05;
  this.stamina -= 0.25;
  this.vel.y = 6.6;
  this.vel.x -= Math.sin(this.yaw) * 4.4;
  this.vel.z -= Math.cos(this.yaw) * 4.4;
  this.grounded = false;
  if (typeof Sfx !== 'undefined' && Sfx.jump) Sfx.jump();
  return true;
};

Player.prototype.update = function (dt, moveDir, wantJump, sprint, bounds) {
  var speed = 5.4;
  this.sprinting = !!sprint && this.stamina > 0.02 && moveDir.lengthSq() > 0.01;
  if (this.sprinting) speed = 10.2;

  if (this.sprinting) this.stamina = Math.max(0, this.stamina - dt * 0.22);
  else this.stamina = Math.min(1, this.stamina + dt * 0.16);

  var tx = moveDir.x * speed;
  var tz = moveDir.z * speed;
  var accel = this.grounded ? 16 : 4.5;
  if (this.flipT > 0) accel = 0.4; // keep the flip's momentum
  this.vel.x += (tx - this.vel.x) * Math.min(1, accel * dt);
  this.vel.z += (tz - this.vel.z) * Math.min(1, accel * dt);

  if (wantJump && this.grounded) {
    this.vel.y = 8.6;
    this.grounded = false;
    if (typeof Sfx !== 'undefined' && Sfx.jump) Sfx.jump();
  }

  if (moveDir.lengthSq() > 0.02) {
    var want = Math.atan2(moveDir.x, moveDir.z);
    var d = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    this.yaw += d * Math.min(1, 14 * dt);
  }

  this.updatePhysics(dt, bounds);
  this.flipCd = Math.max(0, this.flipCd - dt);
  if (this.flipT > 0) {
    this.flipT = Math.max(0, this.flipT - dt);
    var prog = 1 - this.flipT / this.flipDur;
    var ang = -prog * Math.PI * 2;
    var pivot = 0.95 * this.scale;
    this.group.rotation.set(ang, this.yaw, 0);
    this.group.position.y = this.pos.y + pivot * (1 - Math.cos(ang));
    this.group.position.z = this.pos.z - pivot * Math.sin(ang);
  } else if (this.group.rotation.x !== 0 || this.group.rotation.z !== 0) {
    this.group.rotation.x = 0;
    this.group.rotation.z = 0;
  }
  var hspeed = Math.sqrt(this.vel.x * this.vel.x + this.vel.z * this.vel.z);
  this.speed = hspeed;
  this.updateAnim(dt, hspeed > 0.4, hspeed);

  this.punchCd = Math.max(0, this.punchCd - dt);
  this.kickCd = Math.max(0, this.kickCd - dt);
  if (this.attackDur > 0) this.attackDur -= dt;

  this.carry += (this.carryTarget - this.carry) * Math.min(1, 14 * dt);
  if (Math.abs(this.carryTarget - this.carry) < 0.01) this.carry = this.carryTarget;
  this.reachT = Math.max(0, this.reachT - dt);
  this.throwT = Math.max(0, this.throwT - dt);
};

// Real hand position, used to carry props where the hand actually is.
Player.prototype.handWorld = function (out) {
  this.group.updateMatrixWorld(true);
  return this.parts.handR.getWorldPosition(out);
};

// ---------------------------------------------------------------- street NPC
function Person(scene, opts) {
  opts = opts || {};
  Fighter.call(this, scene, {
    x: opts.x || 0, z: opts.z || 0,
    shirt: opts.shirt === undefined ? SHIRT_COLORS[(Math.random() * SHIRT_COLORS.length) | 0] : opts.shirt,
    skin: opts.skin === undefined ? SKIN_TONES[(Math.random() * SKIN_TONES.length) | 0] : opts.skin,
    pants: opts.pants === undefined ? 0x3a3730 : opts.pants,
    scale: opts.scale || (0.94 + Math.random() * 0.12),
    hp: opts.hp
  });
  this.kind = opts.kind || 'person';
  this.dummy = this.kind === 'dummy';
  this.zombie = this.kind === 'zombie';
  this.maxHp = this.dummy ? 500 : (this.zombie ? 70 : (opts.hp || 100));
  this.hp = this.maxHp;
  this.attackT = 0;
  this.talkT = 0;
  if (this.zombie) {
    this.body.mats[1].color.setHex(0x86a165);
    this.body.mats[0].color.setHex(0x3d4436);
    this.body.mats[2].color.setHex(0x2b2b26);
    this.body.parts.hair.material.color.setHex(0x1d1a17);
    this.mood = 'angry';
  }
  this.state = 'idle';
  this.stateT = 1 + Math.random() * 3;
  this.wander = new THREE.Vector3(this.pos.x, 0, this.pos.z);
  this.fear = 0;
  this.speed = 0;
  this.panicSnd = 0;
  this.angerT = 0;
  this.punchT = 0;
}
Person.prototype = Object.create(Fighter.prototype);
Person.prototype.constructor = Person;

Person.prototype.pickWander = function (bounds) {
  var b = bounds || { x: 34, z: 34 };
  this.wander.set((Math.random() * 2 - 1) * b.x * 0.8, 0, (Math.random() * 2 - 1) * b.z * 0.8);
  this.stateT = 2 + Math.random() * 4;
};

Person.prototype.update = function (dt, ctx) {
  if (this.held) { this.group.position.copy(this.pos); return; }
  if (this.downed > 0) { this.updateDowned(dt, ctx.bounds); return; }
  if (this.zombie) { this.updateZombie(dt, ctx); return; }
  var bounds = ctx.bounds;
  var dir = new THREE.Vector3();
  this.stateT -= dt;
  this.fear = Math.max(0, this.fear - dt);
  this.angerT = Math.max(0, this.angerT - dt);
  this.punchT = Math.max(0, this.punchT - dt);

  if (this.dummy) {
    this.vel.x *= Math.pow(0.02, dt);
    this.vel.z *= Math.pow(0.02, dt);
  } else if (this.angerT > 0 && ctx.settings && ctx.settings.fightBack && ctx.player && ctx.player.alive) {
    // hit hard enough and they come back at you
    this.state = 'fight';
    dir.set(ctx.player.pos.x - this.pos.x, 0, ctx.player.pos.z - this.pos.z);
    var reach = dir.length();
    if (reach < 1.55 && this.punchT <= 0 && !this.noArms) {
      this.punchT = 1.15;
      this.attackAnim = 0.32;
      this.attackKind = 'punch';
      if (ctx.npcHit) ctx.npcHit(this);
    }
    if (reach < 0.9) dir.set(0, 0, 0);
    else dir.normalize();
  } else {
    // nearest threatening dog
    var threat = null, td = 1e9;
    for (var i = 0; i < ctx.dogs.length; i++) {
      var d = ctx.dogs[i];
      var dd = Math.hypot(d.pos.x - this.pos.x, d.pos.z - this.pos.z);
      if (dd < td) { td = dd; threat = d; }
    }
    if (threat && td < 7) this.fear = Math.max(this.fear, 1.6 + Math.random() * 0.6);

    if (this.fear > 0 && threat) {
      this.state = 'flee';
      dir.set(this.pos.x - threat.pos.x, 0, this.pos.z - threat.pos.z);
      if (dir.lengthSq() < 0.01) dir.set(1, 0, 0);
      dir.normalize();
      // keep away from walls: bias toward centre
      dir.x += -this.pos.x * 0.01;
      dir.z += -this.pos.z * 0.01;
      dir.normalize();
      if (!this.panicSnd) {
        this.panicSnd = 1.2;
        if (typeof Sfx !== 'undefined' && Sfx.hurt) Sfx.hurt();
      }
    } else {
      if (this.stateT <= 0 || this.state !== 'wander') this.pickWander(bounds);
      this.state = 'wander';
      dir.set(this.wander.x - this.pos.x, 0, this.wander.z - this.pos.z);
      if (dir.lengthSq() < 0.6) {
        this.state = 'idle';
        dir.set(0, 0, 0);
      } else dir.normalize();
    }
  }
  this.panicSnd = Math.max(0, (this.panicSnd || 0) - dt);

  var sp = this.state === 'flee' ? 6.4 : (this.state === 'fight' ? 4.6 : (this.state === 'wander' ? 1.5 : 0));
  // every missing leg takes most of their speed with it
  if (this.lost) {
    if (this.lost.legL && this.lost.legR) sp *= 0.16;
    else if (this.lost.legL || this.lost.legR) sp *= 0.55;
  }
  this.vel.x += (dir.x * sp - this.vel.x) * Math.min(1, 9 * dt);
  this.vel.z += (dir.z * sp - this.vel.z) * Math.min(1, 9 * dt);

  if (dir.lengthSq() > 0.01) {
    var want = Math.atan2(dir.x, dir.z);
    var diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
    this.yaw += diff * Math.min(1, 10 * dt);
  }

  this.updatePhysics(dt, bounds);
  var hs = Math.sqrt(this.vel.x * this.vel.x + this.vel.z * this.vel.z);
  this.speed = hs;
  this.updateAnim(dt, hs > 0.3, hs);
};

Person.prototype.takeHit = function (dmg, fromPos, force, power) {
  if (!this.zombie) this.fear = Math.max(this.fear, 4 + Math.random() * 2);
  if (!this.zombie && !this.dummy) {
    this.angerT = 10 + Math.random() * 5;
    this.mood = 'angry';
  }
  var lethal = Fighter.prototype.takeHit.call(this, dmg, fromPos, force, power);
  if (!lethal && this.alive && (power || 0) >= 2.4 && !this.held) {
    this.downed = 2.4 + Math.random() * 1.8;
    this.state = 'down';
  }
  return lethal;
};

// Lying on the floor after a heavy hit; R straightens them up.
Person.prototype.updateDowned = function (dt, bounds) {
  this.downed -= dt;
  this.vel.x *= Math.pow(0.06, dt);
  this.vel.z *= Math.pow(0.06, dt);
  this.updatePhysics(dt, bounds);
  if (this.pos.y < 0.5) {
    this.pos.y = 0.16;
    this.vel.y = 0;
    this.group.rotation.z = 1.42;
    this.group.rotation.x = 0.08;
  }
  this.speed = 0;
  if (this.downed <= 0) this.standUp();
};

Person.prototype.standUp = function () {
  this.downed = 0;
  this.spin = 0;
  this.vel.set(0, 0, 0);
  this.pos.y = 0;
  this.group.rotation.set(0, this.yaw, 0);
  this.state = 'idle';
  this.stateT = 0.8;
  if (this.shadow) this.shadow.visible = true;
  return true;
};

Person.prototype.heal = function (amount) {
  if (!this.alive) return 0;
  var before = this.hp;
  this.hp = Math.min(this.maxHp, this.hp + amount);
  if (this.downed > 0) this.standUp();
  this.friend = Math.min(4, (this.friend || 0) + 1);
  this.mood = 'calm';
  return this.hp - before;
};

// A bitten person gets back up as one of the horde.
Person.prototype.infect = function () {
  if (this.dummy || this.zombie) return false;
  this.kind = 'zombie';
  this.zombie = true;
  this.alive = true;
  this.removed = false;
  this.maxHp = 70;
  this.hp = 70;
  this.downed = 0;
  this.spin = 0;
  this.thrown = 0;
  this.friend = 0;
  this.fear = 0;
  this.angerT = 0;
  this.punchT = 0;
  this.attackT = 0.6;
  this.mood = 'angry';
  this.state = 'idle';
  this.stateT = 0.5;
  this.pos.y = 0;
  this.vel.set(0, 0, 0);
  this.group.rotation.set(0, this.yaw, 0);
  this.group.position.copy(this.pos);
  this.group.visible = true;
  this.body.mats[1].color.setHex(0x86a165);
  this.body.mats[0].color.setHex(0x3d4436);
  this.body.mats[2].color.setHex(0x2b2b26);
  this.body.parts.hair.material.color.setHex(0x1d1a17);
  if (this.shadow) this.shadow.visible = true;
  return true;
};

// Shambling horde AI: closes on the nearest living non-zombie and swipes.
Person.prototype.updateZombie = function (dt, ctx) {
  var bounds = ctx.bounds || { x: 30, z: 30 };
  var cands = ctx.targets || [];
  var best = null, bd = 1e9, i;
  for (i = 0; i < cands.length; i++) {
    var c = cands[i];
    if (!c || c === this || !c.alive || c.zombie || c.held) continue;
    if (c.kind === 'dog' || c.kind === 'cat') continue;   // the horde wants people
    var d = Math.hypot(c.pos.x - this.pos.x, c.pos.z - this.pos.z);
    if (d < bd) { bd = d; best = c; }
  }
  this.attackT = Math.max(0, this.attackT - dt);
  var dir = new THREE.Vector3();
  if (best && bd < 24) {
    dir.set(best.pos.x - this.pos.x, 0, best.pos.z - this.pos.z);
    if (dir.lengthSq() < 0.001) dir.set(1, 0, 0);
    dir.normalize();
    var sp = 2.3;
    if (bd < 1.35) {
      sp = 0;
      if (this.attackT <= 0 && !this.noArms) {
        this.attackT = 1.15;
        this.attackAnim = 0.4;
        this.attackKind = 'punch';
        if (ctx.zombieHit) ctx.zombieHit(this, best);
      }
    }
    this.vel.x += (dir.x * sp - this.vel.x) * Math.min(1, 8 * dt);
    this.vel.z += (dir.z * sp - this.vel.z) * Math.min(1, 8 * dt);
    if (sp > 0) {
      var want = Math.atan2(dir.x, dir.z);
      var diff = ((want - this.yaw + Math.PI * 3) % (Math.PI * 2)) - Math.PI;
      this.yaw += diff * Math.min(1, 6 * dt);
    }
  } else {
    this.vel.x *= Math.pow(0.12, dt);
    this.vel.z *= Math.pow(0.12, dt);
  }
  this.updatePhysics(dt, bounds);
  var hs = Math.sqrt(this.vel.x * this.vel.x + this.vel.z * this.vel.z);
  this.speed = hs;
  this.updateAnim(dt, hs > 0.3, hs);
  this.group.rotation.x = 0.12 + Math.sin(this.animT * 2) * 0.05;
  this.group.rotation.z = 0;
};
