import * as THREE from '../vendor/three.module.js';
import { mergeGeometries } from '../vendor/BufferGeometryUtils.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const UP = V(0, 1, 0);
const TAU = Math.PI * 2;

/* ---------- shared geometry helpers ---------- */

function mat(color, rough = 0.45, metal = 0.0) {
  return new THREE.MeshStandardMaterial({ color, roughness: rough, metalness: metal });
}

/* Geometry is accumulated per material and merged once, so a fully detailed
 * bike still costs a handful of draw calls. */
class Batch {
  constructor() { this.map = new Map(); }

  add(key, geo) {
    if (!this.map.has(key)) this.map.set(key, []);
    this.map.get(key).push(geo.index ? geo.toNonIndexed() : geo);
    return geo;
  }

  flush(materials, parent) {
    const out = [];
    for (const [key, geos] of this.map) {
      const m = materials[key];
      if (!m || !geos.length) continue;
      const merged = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
      if (!merged) continue;
      const mesh = new THREE.Mesh(merged, m);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      parent.add(mesh);
      out.push(mesh);
    }
    this.map.clear();
    return out;
  }
}

/* A bevelled slab: real rounded edges read as moulded plastic instead of a box. */
function roundedBox(w, h, d, r = 0.02) {
  const rr = Math.max(0.003, Math.min(r, Math.min(w, h) * 0.45));
  const hw = w / 2;
  const hh = h / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-hw + rr, -hh);
  shape.lineTo(hw - rr, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + rr);
  shape.lineTo(hw, hh - rr);
  shape.quadraticCurveTo(hw, hh, hw - rr, hh);
  shape.lineTo(-hw + rr, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - rr);
  shape.lineTo(-hw, -hh + rr);
  shape.quadraticCurveTo(-hw, -hh, -hw + rr, -hh);
  const depth = Math.max(0.004, d - rr * 1.4);
  const geo = new THREE.ExtrudeGeometry(shape, {
    depth, bevelEnabled: true, bevelSize: rr * 0.7,
    bevelThickness: rr * 0.7, bevelSegments: 2, curveSegments: 3,
  });
  geo.translate(0, 0, -depth / 2);
  return geo;
}

function tubeGeo(points, radius, radial = 7, closed = false) {
  const curve = new THREE.CatmullRomCurve3(points.map((p) => V(p[0], p[1], p[2])), closed);
  return new THREE.TubeGeometry(curve, Math.max(10, points.length * 6), radius, radial, closed);
}

/* cylinder between two points, baked in place */
function rodGeo(a, b, radius, seg = 8) {
  const A = V(a[0], a[1], a[2]);
  const B = V(b[0], b[1], b[2]);
  const dir = B.clone().sub(A);
  const len = dir.length();
  const geo = new THREE.CylinderGeometry(radius, radius, len, seg, 1);
  geo.translate(0, len / 2, 0);
  geo.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, dir.clone().normalize()));
  geo.translate(A.x, A.y, A.z);
  return geo;
}

function at(geo, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  if (rx) geo.rotateX(rx);
  if (ry) geo.rotateY(ry);
  if (rz) geo.rotateZ(rz);
  geo.translate(x, y, z);
  return geo;
}

/* Orient a mesh built along +Y with unit length 1 so it spans a..b. */
function alignY(mesh, a, b, unit = 1) {
  const dir = b.clone().sub(a);
  const len = dir.length();
  mesh.position.copy(a).addScaledVector(dir, 0.5);
  mesh.quaternion.setFromUnitVectors(UP, dir.clone().normalize());
  mesh.scale.set(1, len / unit, 1);
  return mesh;
}

/* ---------- wheels ---------- */

/* Tyre cross-section: a lathed rounded carcass with shoulders, so the tyre has
 * a real profile instead of being a straight drum. */
function tyreGeo(r, width) {
  const w = width / 2;
  const pts = [
    [r * 0.56, -w * 0.86], [r * 0.6, -w], [r * 0.74, -w * 0.99],
    [r * 0.87, -w * 0.93], [r * 0.95, -w * 0.73], [r * 0.99, -w * 0.34],
    [r, 0], [r * 0.99, w * 0.34], [r * 0.95, w * 0.73], [r * 0.87, w * 0.93],
    [r * 0.74, w * 0.99], [r * 0.6, w], [r * 0.56, w * 0.86],
  ].map(([rad, yy]) => new THREE.Vector2(rad, yy));
  const geo = new THREE.LatheGeometry(pts, 30);
  geo.rotateZ(Math.PI / 2);
  return geo;
}

/* Staggered knobby blocks: a centre row plus two offset shoulder rows. */
function knobGeo(r, width, rows = 16, scale = 1) {
  const geos = [];
  const w = width / 2;
  const knob = (angle, side, rad, depth) => {
    const g = new THREE.BoxGeometry(width * 0.19 * scale, 0.055 * scale, depth);
    g.translate(0, r - 0.008, side * w * rad);
    g.rotateX(angle);
    geos.push(g);
  };
  for (let i = 0; i < rows; i++) {
    knob((i / rows) * TAU, 0, 0, 0.08);
    const a2 = ((i + 0.5) / rows) * TAU;
    knob(a2, -1, 0.7, 0.065);
    knob(a2, 1, 0.7, 0.065);
  }
  return mergeGeometries(geos, false);
}

/* Spoked wheel: 32 laced spokes, rim with flanges, hub, axle, drilled disc. */
function wheelGeometry(r, width, opts = {}) {
  const w = width / 2;
  const rimR = r * (opts.rimRatio || 0.66);
  const hubR = r * 0.15;
  const geos = [];
  const n = 32;
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1;
    const a = (i / n) * TAU;
    const hubA = a + side * 0.4;
    const A = V(Math.cos(hubA) * hubR, Math.sin(hubA) * hubR, side * w * 0.34);
    const B = V(Math.cos(a) * rimR, Math.sin(a) * rimR, side * w * 0.16);
    geos.push(rodGeo([A.x, A.y, A.z], [B.x, B.y, B.z], 0.0042, 4));
  }
  const rimGeo = new THREE.CylinderGeometry(rimR, rimR, width * 0.3, 26, 1, true);
  rimGeo.rotateZ(Math.PI / 2);
  geos.push(rimGeo);
  for (const s of [-1, 1]) {
    const f = new THREE.TorusGeometry(rimR, 0.01, 5, 26);
    f.rotateY(Math.PI / 2);
    f.translate(s * width * 0.15, 0, 0);
    geos.push(f);
  }
  const hub = new THREE.CylinderGeometry(hubR, hubR, width * 0.46, 12);
  hub.rotateZ(Math.PI / 2);
  geos.push(hub);
  const axle = new THREE.CylinderGeometry(0.013, 0.013, width * 1.04, 8);
  axle.rotateZ(Math.PI / 2);
  geos.push(axle);

  const d = new THREE.CylinderGeometry(r * 0.4, r * 0.4, 0.006, 22);
  d.rotateZ(Math.PI / 2);
  d.translate(width * 0.4, 0, 0);
  const discParts = [d];
  for (let i = 0; i < 9; i++) {
    const a = (i / 9) * TAU;
    const s = new THREE.BoxGeometry(0.01, 0.024, 0.011);
    s.translate(width * 0.4, Math.cos(a) * r * 0.32, Math.sin(a) * r * 0.32);
    discParts.push(s);
  }
  const carrier = new THREE.CylinderGeometry(r * 0.16, r * 0.16, 0.009, 10);
  carrier.rotateZ(Math.PI / 2);
  carrier.translate(width * 0.4, 0, 0);
  discParts.push(carrier);

  return { rim: mergeGeometries(geos, false), disc: mergeGeometries(discParts, false) };
}

function makeWheel(r, width, rimColor, opts = {}) {
  const g = new THREE.Group();
  const spin = new THREE.Group();
  g.add(spin);

  const tyreMat = mat('#141517', 0.96);
  const rimMat = mat(rimColor, opts.rimRough || 0.32, opts.rimMetal == null ? 0.85 : opts.rimMetal);
  const discMat = mat('#8a9096', 0.34, 0.95);

  const rubber = new THREE.Mesh(
    mergeGeometries([tyreGeo(r, width), knobGeo(r, width, opts.knobs || 16, opts.knobScale || 1)], false),
    tyreMat,
  );
  rubber.castShadow = true;
  spin.add(rubber);

  const parts = wheelGeometry(r, width, opts);
  const rim = new THREE.Mesh(parts.rim, rimMat);
  rim.castShadow = true;
  spin.add(rim);

  const disc = new THREE.Mesh(parts.disc, discMat);
  spin.add(disc);

  g.userData.spin = spin;
  g.userData.rimMat = rimMat;
  return g;
}

function numberPlate(n, bg, fg) {
  const cv = document.createElement('canvas');
  cv.width = 128; cv.height = 128;
  const g = cv.getContext('2d');
  g.fillStyle = bg; g.fillRect(0, 0, 128, 128);
  g.fillStyle = fg;
  g.font = 'bold 92px Arial';
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(String(n), 64, 70);
  const tex = new THREE.CanvasTexture(cv);
  return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6 });
}

/* ---------- vehicle model ---------- */

export class VehicleModel {
  constructor(spec, style) {
    this.spec = spec;
    this.style = style || {};
    this.group = new THREE.Group();
    this.parts = {};
    this.wheelVisuals = [];
    this.mudTint = 0;
    this._build();
  }

  _build() {
    const spec = this.spec;
    const st = this.style;
    const detail = (spec.visual && spec.visual.detail) || 1;
    const plastic = mat(st.plastic || (spec.visual && spec.visual.accent) || '#e8481f', 0.36, 0.04);
    const plastic2 = mat(st.accent || '#f2f2f2', 0.4, 0.05);
    const dark = mat((spec.visual && spec.visual.frame) || '#1d1f22', 0.62, 0.15);
    const seatMat = mat(st.seat || '#17181a', 0.88);
    const metal = mat('#b9bec4', 0.26, 0.94);
    const pipeMat = mat(st.exhaust || '#c9ced4', 0.2, 1.0);
    const engineMat = mat('#3c4147', 0.5, 0.55);
    const rubber = mat('#191a1c', 0.95);
    this.materials = { plastic, plastic2, dark, seatMat, metal, pipeMat, engineMat, rubber };

    const g = this.group;
    const kind = spec.visual.style;
    const isQuad = kind === 'quad';
    const isTrike = kind === 'atc';

    // wheels first (positions come from the physics spec)
    const rimColor = st.rim || '#1a1a1a';
    const wheelW = isQuad ? 0.26 : 0.13;
    this.wheels = spec.wheels.map((w, i) => {
      const m = makeWheel(w.r, wheelW, rimColor, {
        knobs: isQuad ? 14 : 16,
        knobScale: isQuad ? 1.25 : 1,
        rimRatio: isQuad ? 0.58 : 0.66,
        rimMetal: (spec.visual.finish === 'gold' ? 0.9 : 0.85),
      });
      m.position.set(w.x, w.y - w.rest, w.z);
      g.add(m);
      this.wheelVisuals.push({ model: m, spec: w });
      return m;
    });

    if (isQuad) this._buildQuad({ plastic, plastic2, dark, seatMat, metal, pipeMat, engineMat, rubber }, detail);
    else if (isTrike) this._buildTrike({ plastic, plastic2, dark, seatMat, metal, pipeMat, engineMat, rubber }, detail);
    else this._buildBike(kind, { plastic, plastic2, dark, seatMat, metal, pipeMat, engineMat, rubber }, detail);

    // number plates
    const plateMat = numberPlate(st.number || 7, st.plateBg || '#f4f4f0', st.plateFg || '#181a1c');
    for (const side of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.28), plateMat);
      p.position.set(side * 0.145, 0.2, 0.66);
      p.rotation.y = side > 0 ? Math.PI / 2 : -Math.PI / 2;
      p.rotation.z = 0.15;
      if (isQuad) { p.position.set(side * 0.32, 0.16, 0.46); p.scale.setScalar(1.4); }
      if (isTrike) { p.position.set(side * 0.2, 0.16, 0.52); }
      g.add(p);
    }
  }

  /* A motocross bike in its own local frame: wheels at y = -rest, ground near
   * y = -0.6, bars at y = 0.5. Every static part is batched by material. */
  _buildBike(kind, M, detail) {
    const g = this.group;
    const electric = kind === 'ebike';
    const B = new Batch();
    const add = (k, geo) => B.add(k, geo);

    // --- frame: twin aluminium spars + headstock + subframe
    for (const s of [-1, 1]) {
      add('metal', tubeGeo([
        [s * 0.055, 0.4, -0.53], [s * 0.085, 0.34, -0.4], [s * 0.095, 0.2, -0.18],
        [s * 0.085, 0.02, 0.02], [s * 0.075, -0.16, 0.16],
      ], 0.019, 6));
      add('dark', tubeGeo([
        [s * 0.07, 0.24, 0.02], [s * 0.085, 0.3, 0.26], [s * 0.1, 0.35, 0.5],
      ], 0.013, 5));
    }
    add('metal', rodGeo([0, 0.43, -0.575], [0, 0.2, -0.5], 0.036, 10));
    add('metal', rodGeo([0, 0.36, -0.5], [0, -0.14, -0.24], 0.028, 8));
    add('metal', rodGeo([0, 0.34, -0.5], [0, -0.2, 0.1], 0.024, 8));

    // --- engine / battery
    if (electric) {
      add('engineMat', roundedBox(0.24, 0.34, 0.4, 0.035));        // battery pack
      add('dark', at(roundedBox(0.2, 0.1, 0.16, 0.02), 0, 0.2, 0.02)); // controller
      const motor = new THREE.CylinderGeometry(0.1, 0.1, 0.13, 16);
      motor.rotateZ(Math.PI / 2);
      add('metal', at(motor, 0, -0.16, 0.16));
      add('dark', at(roundedBox(0.2, 0.06, 0.26, 0.02), 0, -0.28, 0.1)); // skid plate
    } else {
      add('engineMat', at(roundedBox(0.25, 0.3, 0.34, 0.04), 0, -0.11, 0.02));
      add('engineMat', at(roundedBox(0.2, 0.22, 0.19, 0.03), 0, 0.09, -0.11, -0.32));
      // cooling fins on the cylinder
      for (let i = 0; i < 5; i++) {
        add('metal', at(roundedBox(0.23, 0.012, 0.2, 0.004), 0, 0.02 + i * 0.035, -0.09 - i * 0.012, -0.32));
      }
      for (const s of [-1, 1]) {
        const cover = new THREE.CylinderGeometry(0.1, 0.1, 0.035, 14);
        cover.rotateZ(Math.PI / 2);
        add(s < 0 ? 'metal' : 'dark', at(cover, s * 0.13, -0.11, 0.06));
      }
      add('dark', at(roundedBox(0.18, 0.05, 0.24, 0.02), 0, -0.29, 0.06)); // skid plate
    }

    // --- exhaust: fat expansion chamber on a two-stroke, header + can otherwise
    const twoT = this.spec.engine.type === '2t';
    if (twoT) {
      add('pipeMat', tubeGeo([
        [0.06, 0.06, -0.16], [0.14, 0.02, -0.12], [0.16, -0.04, 0.06],
        [0.14, -0.02, 0.26], [0.15, 0.06, 0.4],
      ], 0.062, 9));
      add('pipeMat', tubeGeo([
        [0.15, 0.06, 0.4], [0.17, 0.14, 0.46], [0.18, 0.2, 0.56],
      ], 0.042, 8));
      add('pipeMat', tubeGeo([
        [0.18, 0.2, 0.56], [0.18, 0.23, 0.66], [0.18, 0.24, 0.76],
      ], 0.052, 10));
    } else {
      add('pipeMat', tubeGeo([
        [0.02, 0.12, -0.16], [0.11, 0.06, -0.2], [0.15, -0.02, -0.02],
        [0.15, 0.0, 0.22], [0.17, 0.12, 0.42], [0.18, 0.2, 0.56],
      ], 0.026, 7));
      const can = new THREE.CylinderGeometry(0.052, 0.07, 0.4, 14);
      add('pipeMat', at(can, 0.18, 0.23, 0.62, Math.PI / 2 - 0.18));
      add('dark', at(new THREE.CylinderGeometry(0.055, 0.055, 0.05, 12), 0.18, 0.27, 0.82, Math.PI / 2 - 0.18));
    }
    if (detail > 0) add('dark', at(roundedBox(0.09, 0.1, 0.18, 0.02), 0.19, 0.3, 0.52, 0, 0, 0.1)); // heat shield

    // --- radiators + hoses
    for (const s of [-1, 1]) {
      add('metal', at(roundedBox(0.035, 0.2, 0.22, 0.012), s * 0.14, 0.13, -0.3, -0.12, 0, s * 0.1));
      add('dark', tubeGeo([[s * 0.13, 0.02, -0.24], [s * 0.1, -0.02, -0.16], [s * 0.06, 0.0, -0.1]], 0.011, 5));
    }

    // --- tank, shrouds, graphics
    add('plastic', at(roundedBox(0.3, 0.2, 0.44, 0.05), 0, 0.29, -0.1, -0.06));
    add('dark', at(new THREE.CylinderGeometry(0.035, 0.035, 0.02, 10), 0, 0.39, -0.16));
    for (const s of [-1, 1]) {
      add('plastic', at(roundedBox(0.045, 0.28, 0.4, 0.03), s * 0.16, 0.2, -0.16, -0.1, 0, s * 0.18));
      add('plastic2', at(roundedBox(0.008, 0.19, 0.3, 0.02), s * 0.183, 0.19, -0.17, -0.1, 0, s * 0.18));
    }

    // --- seat: stepped, with a cover seam
    add('seatMat', at(roundedBox(0.25, 0.085, 0.5, 0.03), 0, 0.35, 0.22, 0.04));
    add('seatMat', at(roundedBox(0.22, 0.075, 0.24, 0.03), 0, 0.4, 0.6, 0.14));
    add('dark', at(roundedBox(0.252, 0.012, 0.06, 0.006), 0, 0.393, 0.44, 0.06));

    // --- fenders + plates
    add('plastic', at(roundedBox(0.2, 0.035, 0.46, 0.02), 0, -0.05, -0.87, -0.14));
    add('plastic', at(roundedBox(0.21, 0.035, 0.44, 0.02), 0, 0.44, 0.72, 0.3));
    add('plastic2', at(roundedBox(0.2, 0.2, 0.03, 0.02), 0, 0.16, -0.74, 0.32));
    if (detail > 1) {
      for (const s of [-1, 1]) {
        add('dark', at(roundedBox(0.012, 0.12, 0.26, 0.02), s * 0.2, -0.02, -0.84, -0.14));
      }
    }

    // --- triple clamps, bars, controls
    add('metal', at(roundedBox(0.24, 0.045, 0.1, 0.012), 0, 0.455, -0.575, -0.26));
    add('metal', at(roundedBox(0.24, 0.04, 0.09, 0.012), 0, 0.37, -0.545, -0.26));
    add('metal', tubeGeo([
      [-0.3, 0.5, -0.585], [-0.19, 0.525, -0.565], [0, 0.545, -0.55],
      [0.19, 0.525, -0.565], [0.3, 0.5, -0.585],
    ], 0.013, 8));
    add('dark', at(roundedBox(0.1, 0.035, 0.05, 0.012), 0, 0.545, -0.55));
    for (const s of [-1, 1]) {
      add('rubber', at(new THREE.CylinderGeometry(0.023, 0.023, 0.12, 10), s * 0.3, 0.5, -0.585, 0, 0, Math.PI / 2));
      add('metal', at(roundedBox(0.1, 0.01, 0.016, 0.004), s * 0.24, 0.487, -0.6, 0, 0, s * -0.06));
      add('dark', at(roundedBox(0.035, 0.03, 0.05, 0.008), s * 0.2, 0.5, -0.575)); // perch
    }
    add('dark', at(roundedBox(0.035, 0.05, 0.06, 0.01), 0.21, 0.47, -0.56)); // master cylinder
    add('dark', tubeGeo([[0.2, 0.45, -0.57], [0.16, 0.32, -0.6], [0.11, 0.06, -0.68], [0.09, -0.2, -0.76]], 0.005, 4)); // brake line

    // --- foot controls
    for (const s of [-1, 1]) {
      add('metal', at(roundedBox(0.05, 0.09, 0.05, 0.01), s * 0.15, -0.2, 0.1));
      add('metal', at(roundedBox(0.1, 0.028, 0.045, 0.008), s * 0.22, -0.235, 0.1));
      add('metal', at(roundedBox(0.13, 0.022, 0.03, 0.008), s * 0.2, -0.26, 0.02, 0, s * 0.2));
    }
    add('dark', at(roundedBox(0.03, 0.02, 0.1, 0.006), 0.2, -0.27, 0.06)); // brake pedal pad

    // --- swingarm (animated), chain guide, sprockets
    this.parts.swingarm = new THREE.Group();
    const sw = new Batch();
    for (const s of [-1, 1]) {
      sw.add('metal', at(roundedBox(0.035, 1, 0.075, 0.012), s * 0.07, 0, 0));
    }
    sw.add('metal', at(roundedBox(0.16, 0.05, 0.05, 0.012), 0, 0.42, 0));
    sw.flush(M, this.parts.swingarm);
    g.add(this.parts.swingarm);

    const spr = new THREE.CylinderGeometry(0.1, 0.1, 0.01, 16);
    add('metal', at(spr, -0.115, -0.22, 0.62, 0, 0, Math.PI / 2));
    add('dark', at(new THREE.CylinderGeometry(0.045, 0.045, 0.014, 10), -0.115, -0.2, 0.16, 0, 0, Math.PI / 2));
    add('dark', at(roundedBox(0.02, 0.06, 0.3, 0.01), -0.13, -0.24, 0.44));

    // chain: two straight runs between the sprockets, rebuilt each frame
    const chain = new THREE.Group();
    const ch = new Batch();
    ch.add('dark', at(roundedBox(0.018, 1, 0.018, 0.004), 0, 0, 0));
    ch.flush(M, chain);
    this.parts.chain = chain.children[0];
    g.add(chain);
    this.parts.chainRun = chain;

    // --- forks (animated): chrome stanchions + sliders + guards
    this.parts.forkU = [];
    this.parts.forkL = [];
    this.parts.forkGuards = [];
    for (const s of [-1, 1]) {
      const up = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 1, 10), M.metal);
      const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 10), M.dark);
      up.castShadow = true; lo.castShadow = true;
      g.add(up); g.add(lo);
      this.parts.forkU.push(up);
      this.parts.forkL.push(lo);
      const guard = new THREE.Mesh(roundedBox(0.05, 1, 0.03, 0.01), M.plastic);
      guard.castShadow = true;
      g.add(guard);
      this.parts.forkGuards.push(guard);
    }

    // rear shock with a coil spring
    const shock = new THREE.Group();
    const sh = new Batch();
    sh.add('metal', rodGeo([0, 0, 0], [0, 1, 0], 0.018, 8));
    for (let i = 0; i < 9; i++) {
      const coil = new THREE.TorusGeometry(0.042, 0.007, 4, 12);
      coil.rotateX(Math.PI / 2);
      coil.translate(0, 0.18 + i * 0.045, 0);
      sh.add('metal', coil);
    }
    sh.flush(M, shock);
    shock.position.set(0, 0.02, 0.24);
    shock.rotation.x = 0.42;
    g.add(shock);

    this.attach = {
      grips: [V(-0.3, 0.5, -0.585), V(0.3, 0.5, -0.585)],
      pegs: [V(-0.24, -0.235, 0.1), V(0.24, -0.235, 0.1)],
      seat: V(0, 0.37, 0.24),
      barCenter: V(0, 0.545, -0.55),
    };
    this.mudParts = B.flush(M, g).concat([this.wheels[0], this.wheels[1]]);
  }

  /* Four-wheeler: wide fenders, rack, A-arms and four coilovers. */
  _buildQuad(M, detail) {
    const g = this.group;
    const B = new Batch();
    const add = (k, geo) => B.add(k, geo);
    const axles = this.spec.wheels;
    const front = axles.filter((w) => w.z < 0);
    const rear = axles.filter((w) => w.z > 0);
    const fx = front.length ? Math.abs(front[0].x) : 0.42;
    const fz = front.length ? front[0].z : -0.6;
    const rz = rear.length ? rear[0].z : 0.6;

    // chassis + A-arms
    for (const s of [-1, 1]) {
      add('dark', tubeGeo([[s * 0.16, 0.16, -0.5], [s * 0.2, 0.02, -0.2], [s * 0.2, -0.02, 0.3], [s * 0.18, 0.2, 0.62]], 0.024, 6));
      for (const [wz, wz2] of [[fz, fz + 0.12], [rz, rz - 0.12]]) {
        add('metal', rodGeo([s * 0.14, 0.02, wz + (wz < 0 ? 0.08 : -0.08)], [s * fx, -0.2, wz], 0.016, 6));
        add('metal', rodGeo([s * 0.14, -0.12, wz + (wz < 0 ? 0.06 : -0.06)], [s * fx, -0.2, wz], 0.014, 6));
        const shock = new THREE.CylinderGeometry(0.03, 0.03, 0.3, 8);
        add('metal', at(shock, s * (fx - 0.1), -0.02, wz + (wz < 0 ? 0.1 : -0.1), 0.3));
        for (let i = 0; i < 5; i++) {
          const coil = new THREE.TorusGeometry(0.042, 0.007, 4, 10);
          coil.rotateX(Math.PI / 2 + 0.3);
          coil.translate(s * (fx - 0.1), -0.14 + i * 0.05, wz + (wz < 0 ? 0.1 : -0.1));
          add('metal', coil);
        }
        void wz2;
      }
    }

    // engine, CVT cover, exhaust
    add('engineMat', at(roundedBox(0.32, 0.26, 0.34, 0.04), 0, 0.0, 0.02));
    add('engineMat', at(roundedBox(0.24, 0.16, 0.2, 0.03), 0, 0.16, 0.0));
    const cvt = new THREE.CylinderGeometry(0.1, 0.1, 0.06, 14);
    cvt.rotateZ(Math.PI / 2);
    add('metal', at(cvt, 0.19, -0.02, 0.12));
    add('pipeMat', tubeGeo([[0.14, 0.1, -0.06], [0.24, 0.06, 0.2], [0.26, 0.1, 0.5]], 0.024, 7));
    add('pipeMat', at(new THREE.CylinderGeometry(0.055, 0.07, 0.36, 12), 0.26, 0.14, 0.62, Math.PI / 2 - 0.15));
    add('dark', at(roundedBox(0.36, 0.05, 0.4, 0.02), 0, -0.16, 0.04)); // skid plate

    // bodywork
    add('plastic', at(roundedBox(0.42, 0.2, 0.4, 0.05), 0, 0.2, -0.36, -0.06));
    add('plastic', at(roundedBox(0.5, 0.16, 0.26, 0.05), 0, 0.24, -0.58, -0.1));
    for (const s of [-1, 1]) {
      add('plastic', at(roundedBox(0.36, 0.06, 0.46, 0.03), s * 0.24, 0.2, fz - 0.02, -0.06, 0, s * 0.12));
      add('plastic', at(roundedBox(0.34, 0.06, 0.44, 0.03), s * 0.26, 0.34, rz - 0.04, 0.06, 0, s * -0.1));
      add('plastic', at(roundedBox(0.05, 0.22, 0.4, 0.03), s * 0.28, 0.16, 0.16, 0, 0, s * 0.12));
      add('plastic2', at(roundedBox(0.01, 0.14, 0.3, 0.02), s * 0.306, 0.16, 0.16, 0, 0, s * 0.12));
    }
    add('plastic', at(roundedBox(0.46, 0.18, 0.36, 0.05), 0, 0.3, 0.0));   // tank
    add('seatMat', at(roundedBox(0.34, 0.12, 0.58, 0.04), 0, 0.32, 0.34, 0.04));
    add('metal', at(roundedBox(0.42, 0.03, 0.3, 0.01), 0, 0.34, 0.74));    // rear rack
    add('metal', at(roundedBox(0.4, 0.03, 0.22, 0.01), 0, 0.34, -0.74));   // front rack
    add('dark', at(roundedBox(0.34, 0.06, 0.1, 0.02), 0, 0.2, -0.72));     // bumper

    // bars + controls
    add('metal', at(roundedBox(0.1, 0.12, 0.08, 0.015), 0, 0.42, -0.4));
    add('metal', tubeGeo([[-0.33, 0.46, -0.44], [-0.2, 0.5, -0.42], [0, 0.52, -0.41], [0.2, 0.5, -0.42], [0.33, 0.46, -0.44]], 0.014, 8));
    for (const s of [-1, 1]) {
      add('rubber', at(new THREE.CylinderGeometry(0.024, 0.024, 0.13, 10), s * 0.33, 0.46, -0.44, 0, 0, Math.PI / 2));
      add('dark', at(roundedBox(0.04, 0.035, 0.06, 0.01), s * 0.24, 0.5, -0.43));
      add('metal', at(roundedBox(0.11, 0.03, 0.05, 0.008), s * 0.34, -0.2, 0.22));  // footrest
    }
    add('dark', at(new THREE.CylinderGeometry(0.05, 0.05, 0.03, 10), 0, 0.22, -0.6, Math.PI / 2)); // headlight

    this.attach = {
      grips: [V(-0.33, 0.46, -0.44), V(0.33, 0.46, -0.44)],
      pegs: [V(-0.34, -0.2, 0.22), V(0.34, -0.2, 0.22)],
      seat: V(0, 0.38, 0.3),
      barCenter: V(0, 0.52, -0.41),
    };
    this.mudParts = B.flush(M, g).concat(this.wheels);
  }

  /* Retro three-wheeler: single front fork, fat live rear axle, one-piece rear
   * body that tips with the machine. */
  _buildTrike(M, detail) {
    const g = this.group;
    const B = new Batch();
    const add = (k, geo) => B.add(k, geo);
    const rear = this.spec.wheels.filter((w) => w.z > 0);
    const rz = rear.length ? rear[0].z : 0.66;
    const rx = rear.length ? Math.abs(rear[0].x) : 0.4;

    // frame
    add('dark', tubeGeo([[0, 0.42, -0.5], [0, 0.28, -0.2], [0, 0.1, 0.14], [0, -0.16, 0.4], [0, -0.22, rz]], 0.032, 7));
    for (const s of [-1, 1]) {
      add('dark', tubeGeo([[s * 0.09, 0.34, -0.3], [s * 0.12, 0.2, 0.0], [s * 0.14, -0.1, 0.34], [s * rx * 0.6, -0.24, rz]], 0.022, 6));
    }
    // live rear axle + housing
    const axle = new THREE.CylinderGeometry(0.05, 0.05, rx * 2, 12);
    axle.rotateZ(Math.PI / 2);
    add('dark', at(axle, 0, -0.26, rz));
    const hub = new THREE.CylinderGeometry(0.12, 0.12, 0.16, 14);
    hub.rotateZ(Math.PI / 2);
    add('metal', at(hub, 0, -0.26, rz));
    add('dark', at(roundedBox(0.2, 0.12, 0.14, 0.02), 0, -0.14, rz - 0.04));

    // engine
    add('engineMat', at(roundedBox(0.24, 0.24, 0.28, 0.035), 0, -0.06, 0.02));
    for (let i = 0; i < 5; i++) {
      add('metal', at(roundedBox(0.22, 0.012, 0.18, 0.004), 0, 0.06 + i * 0.032, -0.02, -0.2));
    }
    add('pipeMat', tubeGeo([[0.08, 0.02, 0.06], [0.16, -0.02, 0.24], [0.18, 0.04, 0.46]], 0.03, 7));
    add('pipeMat', at(new THREE.CylinderGeometry(0.045, 0.055, 0.34, 10), 0.19, 0.1, 0.58, Math.PI / 2 - 0.2));

    // tank, seat, rear body
    add('plastic', at(roundedBox(0.3, 0.2, 0.4, 0.06), 0, 0.3, -0.04, -0.05));
    add('seatMat', at(roundedBox(0.28, 0.11, 0.52, 0.05), 0, 0.37, 0.3, 0.03));
    add('plastic', at(roundedBox(0.8, 0.08, 0.5, 0.04), 0, 0.4, rz - 0.02, 0.08));
    for (const s of [-1, 1]) {
      add('plastic', at(roundedBox(0.3, 0.05, 0.42, 0.03), s * (rx - 0.1), 0.36, rz + 0.02, 0.12, 0, s * -0.18));
      add('plastic2', at(roundedBox(0.24, 0.03, 0.2, 0.02), s * (rx - 0.1), 0.4, rz + 0.02, 0.12, 0, s * -0.18));
      add('metal', at(roundedBox(0.06, 0.06, 0.2, 0.01), s * 0.14, -0.22, 0.14));
    }
    add('plastic', at(roundedBox(0.2, 0.035, 0.4, 0.02), 0, -0.02, -0.82, -0.12));

    // bars, riser, headlight
    add('metal', at(roundedBox(0.1, 0.14, 0.1, 0.02), 0, 0.44, -0.48));
    add('metal', tubeGeo([[-0.3, 0.48, -0.5], [-0.18, 0.51, -0.48], [0, 0.53, -0.47], [0.18, 0.51, -0.48], [0.3, 0.48, -0.5]], 0.014, 8));
    for (const s of [-1, 1]) {
      add('rubber', at(new THREE.CylinderGeometry(0.024, 0.024, 0.13, 10), s * 0.3, 0.48, -0.5, 0, 0, Math.PI / 2));
      add('dark', at(roundedBox(0.04, 0.035, 0.06, 0.01), s * 0.22, 0.51, -0.48));
    }
    add('metal', at(new THREE.CylinderGeometry(0.07, 0.08, 0.1, 12), 0, 0.3, -0.62, Math.PI / 2 - 0.2));
    add('dark', at(new THREE.CylinderGeometry(0.055, 0.055, 0.02, 12), 0, 0.3, -0.68, Math.PI / 2 - 0.2));

    // front fork (animated)
    this.parts.forkU = [];
    this.parts.forkL = [];
    this.parts.forkGuards = [];
    for (const s of [-1, 1]) {
      const up = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 1, 10), M.metal);
      const lo = new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.031, 1, 10), M.dark);
      up.castShadow = true; lo.castShadow = true;
      g.add(up); g.add(lo);
      this.parts.forkU.push(up);
      this.parts.forkL.push(lo);
      const guard = new THREE.Mesh(roundedBox(0.05, 1, 0.03, 0.01), M.plastic);
      g.add(guard);
      this.parts.forkGuards.push(guard);
    }

    this.attach = {
      grips: [V(-0.3, 0.48, -0.5), V(0.3, 0.48, -0.5)],
      pegs: [V(-0.24, -0.22, 0.14), V(0.24, -0.22, 0.14)],
      seat: V(0, 0.4, 0.32),
      barCenter: V(0, 0.53, -0.47),
    };
    this.mudParts = B.flush(M, g).concat(this.wheels);
  }

  setStyle(st) {
    this.style = { ...this.style, ...st };
    const M = this.materials;
    if (st.plastic) M.plastic.color.set(st.plastic);
    if (st.accent) M.plastic2.color.set(st.accent);
    if (st.seat) M.seatMat.color.set(st.seat);
    if (st.exhaust) { M.pipeMat.color.set(st.exhaust); M.metal.color.set(st.exhaust); }
    if (st.rim) for (const w of this.wheelVisuals) w.model.userData.rimMat.color.set(st.rim);
    for (const k of ['plastic', 'plastic2']) M[k].userData.base = M[k].color.clone();
    this.mudTint = -1;
  }

  /* Mud settles on the plastics and tyres; the base colour is kept so it can
   * wash off again when the machine is reset. */
  setMud(v) {
    if (Math.abs(v - this.mudTint) < 0.02) return;
    this.mudTint = v;
    const dirt = new THREE.Color('#6b5236');
    const M = this.materials;
    for (const k of ['plastic', 'plastic2', 'seatMat']) {
      const m = M[k];
      if (!m.userData.base) m.userData.base = m.color.clone();
      m.color.copy(m.userData.base).lerp(dirt, v * 0.55);
    }
    for (const w of this.wheelVisuals) {
      const t = w.model.children[0].children[0];
      if (!t.userData.base) t.userData.base = t.material.color.clone();
      t.material.color.copy(t.userData.base).lerp(dirt, v * 0.4);
    }
  }

  update(vp, dt) {
    this.group.position.copy(vp.pos);
    this.group.quaternion.copy(vp.quat);

    for (let i = 0; i < this.wheelVisuals.length; i++) {
      const wv = this.wheelVisuals[i];
      const pw = vp.wheels[i];
      if (!pw) continue;
      wv.model.position.y = pw.local.y - pw.rest + pw.comp;
      const steer = pw.steer && vp.steerSmooth ? vp.steerSmooth : 0;
      wv.model.rotation.y = -steer * 0.42;
      wv.model.userData.spin.rotation.x = pw.spin;
    }

    const front = vp.wheels.find((w) => w.local.z < 0);
    const rear = vp.wheels.find((w) => w.local.z > 0);
    if (this.parts.forkU && front) {
      const axle = V(front.local.x, front.local.y - front.rest + front.comp, front.local.z);
      const top = V(0, 0.42, -0.6);
      const mid = top.clone().lerp(axle, 0.45);
      for (let s = 0; s < this.parts.forkU.length; s++) {
        const side = s === 0 ? -1 : 1;
        const a = V(top.x + side * 0.085, top.y, top.z);
        const b = V(axle.x + side * 0.085, axle.y, axle.z);
        const m2 = a.clone().lerp(b, 0.45);
        alignY(this.parts.forkU[s], a, m2, 1);
        alignY(this.parts.forkL[s], m2, b, 1);
        if (this.parts.forkGuards[s]) {
          alignY(this.parts.forkGuards[s], m2, b, 1);
          this.parts.forkGuards[s].scale.y *= 0.72;
          this.parts.forkGuards[s].translateZ(side * 0.045);
        }
      }
    }
    if (this.parts.swingarm && rear) {
      const a = V(0, -0.2, 0.16);
      const b = V(rear.local.x - 0.1, rear.local.y - rear.rest + rear.comp, rear.local.z);
      alignY(this.parts.swingarm, a, b, 1);
      if (this.parts.chain) {
        const c0 = V(-0.115, -0.2, 0.16);
        const c1 = V(rear.local.x - 0.115, b.y, rear.local.z);
        alignY(this.parts.chain, c0, c1, 1);
        this.parts.chain.scale.x = 2.2;
      }
    }
  }
}
