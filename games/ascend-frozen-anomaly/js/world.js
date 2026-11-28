/* ============================================================
   ASCEND — world: terrain, weather light, outposts, zoo, springs
   ============================================================ */

const WORLD_SIZE = 620;
const PEAK = { x: 0, z: -40 };
const SUMMIT_Y = 150;

function mat(color, rough = 0.9, metal = 0.0, extra = {}) {
  return new THREE.MeshStandardMaterial(Object.assign({
    color, roughness: rough, metalness: metal
  }, extra));
}
function basic(color, extra = {}) {
  return new THREE.MeshBasicMaterial(Object.assign({ color }, extra));
}

class World {
  constructor(scene) {
    this.scene = scene;
    this.noise = new Noise(8541);
    this.t = 0;
    this.maxAlt = 155;
    this.timeScale = 1;
    this.isBlizzard = false;
    this.flatten = [];
    this.outposts = [];
    this.fires = [];
    this.pickups = [];
    this.interactables = [];
    this.gates = [];
    this.decor = [];
    this.animals = [];
    this.props = [];
    this._tmp = new THREE.Vector3();

    this._flattenSetup();
    this._sky();
    this._lights();
    this._terrain();
    this._trees();
    this._rocks();
    this._outposts();
    this._springs();
    this._zoo();
    this._ventGate();
    this._peakShrine();
    this._pickups();
  }

  /* ---------- monkey vent gate (blocks the high pass) ---------- */
  _ventGate() {
    const V = this.ventGate;
    const g = new THREE.Group();
    g.position.set(V.x, V.y, V.z);
    this.scene.add(g);
    const ice = mat(0xa9cfe0, 0.35, 0.05, { transparent: true, opacity: 0.92 });
    // flanking ice cliffs
    for (const sx of [-4.2, 4.2]) {
      const cliff = new THREE.Mesh(new THREE.BoxGeometry(5.4, 11, 3.4), ice);
      cliff.position.set(sx, 5.0, 0);
      cliff.rotation.z = sx < 0 ? 0.05 : -0.05;
      cliff.castShadow = true; cliff.receiveShadow = true;
      g.add(cliff);
    }
    // gate
    const gate = new THREE.Group();
    gate.position.set(0, 0, 0);
    const barMat = mat(0x4d4a44, 0.8, 0.5);
    for (let i = 0; i < 10; i++) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 5.4, 5), barMat);
      b.position.set(-1.9 + i * 0.42, 2.7, 0);
      gate.add(b);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.22, 0.22), barMat);
    beam.position.y = 5.2; gate.add(beam);
    const board = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 0.8), new THREE.MeshStandardMaterial({
      map: Tex.canvas(256, (c, s) => {
        c.fillStyle = '#4a3524'; c.fillRect(0, 0, s, s);
        c.fillStyle = '#d9c9a8'; c.font = 'bold 40px monospace'; c.textAlign = 'center';
        c.fillText('VENT 04', s / 2, 70);
        c.font = '24px monospace'; c.fillStyle = '#a89474';
        c.fillText('MONKEY ONLY', s / 2, 120);
        c.fillText('↟ CLIMB', s / 2, 160);
      }), roughness: 0.9
    }));
    board.position.set(0, 4.2, 0.14); gate.add(board);
    g.add(gate);
    this.ventG = gate;
    // climbable vent pipe with a valve wheel at the top
    const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 9.4, 10), mat(0x6d6154, 0.75, 0.45));
    pipe.position.set(3.0, 4.7, 0.3);
    pipe.castShadow = true;
    g.add(pipe);
    for (let i = 0; i < 7; i++) {
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.45, 0.05, 5, 10), mat(0x8a7a68, 0.8, 0.4));
      ring.rotation.x = Math.PI / 2;
      ring.position.set(3.0, 1.2 + i * 1.25, 0.3);
      g.add(ring);
    }
    const valve = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.08, 6, 12), mat(0xb0552f, 0.7, 0.4));
    valve.position.set(3.0, 9.3, 0.3);
    g.add(valve);
    this.ventValve = valve;
    // small platform on top of the cliff
    const plat = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 3.0), mat(0x5b5a56, 0.9));
    plat.position.set(3.4, 9.6, 0.2); g.add(plat);
    // warning lamp
    const lamp = new THREE.PointLight(0xff5a3c, 0.8, 9, 2);
    lamp.position.set(0, 5.6, 0.6); g.add(lamp);
    this.ventLamp = lamp;
    this.interactables.push({
      kind: 'vent', x: V.x, z: V.z - 1.5, y: V.y, radius: 4.5,
      prompt: 'Send Snow Monkey up the vent', active: true
    });
    this.ventInfo = { x: V.x, z: V.z, y: V.y, open: false, gate, valve, openedAt: -1 };
  }

  /* ---------- collectible pickups ---------- */
  _pickups() {
    const spot = (x, z, y) => ({ x, z, y: y === undefined ? this.heightAt(x, z) : y });
    // no loose firewood or meat: wood comes from felling trees, meat from butchering kills
    // herbs for nursing the bear
    for (const [x, z] of [[-118, 26], [-92, 20], [-108, 12], [-96, 40], [-115, 42], [40, 190], [-70, 150]]) {
      this.addPickup('herb', x, z);
    }
    // tinder / cloth
    for (const [x, z] of [[60, 206], [48, 190], [-58, 156], [52, 102], [-42, 64], [20, 24], [92, 48], [-102, 34]]) {
      this.addPickup('cloth', x, z);
    }
  }
  addPickup(type, x, z, y) {
    const yy = y === undefined ? this.heightAt(x, z) : y;
    const g = new THREE.Group();
    g.position.set(x, yy, z);
    let mesh, prompt, color;
    if (type === 'wood') {
      mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 1.0, 6), mat(0x51381f, 0.95));
      mesh.rotation.z = Math.PI / 2;
      mesh.rotation.y = Math.random() * 3;
      mesh.position.y = 0.16;
      prompt = 'Pick up firewood';
    } else if (type === 'meat') {
      mesh = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 6), mat(0x8f3d3d, 0.8));
      mesh.scale.set(1.3, 0.7, 1);
      mesh.position.y = 0.2;
      prompt = 'Take raw meat';
    } else if (type === 'herb') {
      mesh = new THREE.Group();
      for (let i = 0; i < 5; i++) {
        const leaf = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.5, 4), mat(0x4c6f4a, 0.9));
        leaf.position.set(U.rand(-0.14, 0.14), 0.24, U.rand(-0.14, 0.14));
        leaf.rotation.z = U.rand(-0.4, 0.4);
        mesh.add(leaf);
      }
      prompt = 'Gather frost herb';
    } else {
      mesh = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.12, 0.4), mat(0x8a7f6a, 0.95));
      mesh.rotation.y = Math.random() * 3;
      mesh.position.y = 0.08;
      prompt = 'Take cloth scrap';
    }
    if (mesh.isMesh) { mesh.castShadow = true; }
    g.add(mesh);
    // subtle glow so items are findable in snow
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: Tex.blob(), color: type === 'herb' ? 0x9fe6a8 : type === 'meat' ? 0xff9a8a : 0xffd9a0,
      transparent: true, opacity: 0.28, depthWrite: false, blending: THREE.AdditiveBlending
    }));
    glow.scale.setScalar(0.9); glow.position.y = 0.3; g.add(glow);
    this.scene.add(g);
    const p = {
      type, group: g, x, z, y: yy, taken: false,
      interact: {
        kind: 'pickup', x, z, y: yy, radius: 2.2, prompt, pickup: null, active: true
      }
    };
    p.interact.pickup = p;
    this.pickups.push(p);
    this.interactables.push(p.interact);
    return p;
  }
  removePickup(p) {
    p.taken = true;
    p.group.visible = false;
    p.interact.active = false;
  }

  /* ---------- height field ---------- */
  _flattenSetup() {
    this.camps = [
      { id: 0, name: 'FOOTHILL CAMP', x: 55, z: 200, r: 11 },
      { id: 1, name: 'PINE HOLLOW', x: -62, z: 162, r: 11 },
      { id: 2, name: 'WINDWARD LEDGE', x: 58, z: 108, r: 11 },
      { id: 3, name: 'WHITEOUT SHELTER', x: -46, z: 68, r: 11 },
      { id: 4, name: 'THE HIGH CAMP', x: 24, z: 18, r: 11 }
    ];
    // flatten list is filled after base heights are known
    const flats = this.camps.map(c => ({ x: c.x, z: c.z, r: c.r, y: null }));
    flats.push({ x: -105, z: 30, r: 46, inner: 24, y: null });   // zoo basin
    flats.push({ x: 96, z: 56, r: 20, inner: 12, y: null });     // hot springs
    flats.push({ x: PEAK.x, z: PEAK.z, r: 26, inner: 13, y: SUMMIT_Y }); // summit
    flats.push({ x: 26, z: 94, r: 12, y: null });                // vent gate shelf
    for (const f of flats) if (f.y === null) f.y = this._baseHeight(f.x, f.z);
    this.flatten = flats;
    this.zoo = { x: -105, z: 30, y: flats[5].y };
    this.springs = { x: 96, z: 56, y: flats[6].y };
    this.ventGate = { x: 26, z: 94, y: flats[8].y };
  }
  _baseHeight(x, z) {
    const n = this.noise;
    const d = Math.hypot(x - PEAK.x, z - PEAK.z);
    const mountain = 150 * Math.pow(U.clamp(1 - d / 400, 0, 1), 1.6);
    const ridge = 24 * Math.pow(U.clamp((d - 130) / 190, 0, 1), 2) *
      (0.45 + 0.55 * n.ridged(x * 0.011 + 3, z * 0.011 - 2, 2));
    const rolling = 8 * n.fbm(x * 0.0075, z * 0.0075, 4);
    const detail = 1.5 * n.fbm(x * 0.05, z * 0.05, 2);
    let h = 5 + mountain + ridge + rolling + detail;
    // outer rim walls so the valley is enclosed
    const edge = Math.max(Math.abs(x), Math.abs(z));
    h += U.smoothstep(240, 310, edge) * (40 + 30 * n.fbm(x * 0.02, z * 0.02, 2));
    return h;
  }
  heightAt(x, z) {
    let h = this._baseHeight(x, z);
    for (const f of this.flatten) {
      const d = Math.hypot(x - f.x, z - f.z);
      const inner = f.inner || f.r * 0.55;
      if (d > f.r) continue;
      const k = 1 - U.smoothstep(inner, f.r, d);
      h = U.lerp(h, f.y, k);
    }
    return h;
  }
  slopeAt(x, z) {
    const e = 1.4;
    const hx = this.heightAt(x + e, z) - this.heightAt(x - e, z);
    const hz = this.heightAt(x, z + e) - this.heightAt(x, z - e);
    return Math.hypot(hx, hz) / (2 * e);
  }
  normalAt(x, z) {
    const e = 1.2;
    const hx = this.heightAt(x + e, z) - this.heightAt(x - e, z);
    const hz = this.heightAt(x, z + e) - this.heightAt(x, z - e);
    return new THREE.Vector3(-hx, 2 * e, -hz).normalize();
  }
  isWalkable(x, z) { return Math.hypot(x, z) < 300; }

  /* ---------- sky & atmosphere ---------- */
  _sky() {
    const geo = new THREE.SphereGeometry(1400, 32, 20);
    const m = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        top: { value: new THREE.Color(0x0a1b2e) },
        mid: { value: new THREE.Color(0x3d6a84) },
        bot: { value: new THREE.Color(0xd9c4ae) },
        sunDir: { value: new THREE.Vector3(0.45, 0.16, -0.86).normalize() }
      },
      vertexShader: `varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,
      fragmentShader: `
        uniform vec3 top, mid, bot, sunDir; varying vec3 vP;
        void main(){
          vec3 d = normalize(vP);
          float h = clamp(d.y*0.5+0.5, 0.0, 1.0);
          vec3 col = mix(bot, mid, smoothstep(0.35,0.56,h));
          col = mix(col, top, smoothstep(0.52,0.95,h));
          float s = pow(max(dot(d, normalize(sunDir)),0.0), 24.0);
          col += vec3(1.0,0.62,0.28) * s * 0.55;
          float band = pow(max(dot(d, normalize(sunDir)),0.0), 4.0);
          col += vec3(0.85,0.55,0.32) * band * 0.22;
          // aurora shimmer high up
          float aur = sin(d.x*7.0 + d.z*4.0) * 0.5 + 0.5;
          col += vec3(0.15,0.55,0.5) * aur * smoothstep(0.4,0.9,h) * 0.08;
          gl_FragColor = vec4(col,1.0);
        }`
    });
    this.sky = new THREE.Mesh(geo, m);
    this.sky.frustumCulled = false;
    this.scene.add(this.sky);

    // sun glow sprite
    const sun = new THREE.Sprite(new THREE.SpriteMaterial({
      map: Tex.blob(), color: 0xffd6a0, transparent: true, opacity: 0.85,
      depthWrite: false, blending: THREE.AdditiveBlending, fog: false
    }));
    sun.position.copy(new THREE.Vector3(0.45, 0.16, -0.86).normalize().multiplyScalar(1050));
    sun.scale.setScalar(260);
    this.scene.add(sun);
    this.sunSprite = sun;

    this.scene.fog = new THREE.FogExp2(0xa9bdca, 0.0086);
    this.scene.background = new THREE.Color(0x9db2c1);
  }
  _lights() {
    const hemi = new THREE.HemisphereLight(0xbcd9ec, 0x2e3a44, 0.34);
    this.scene.add(hemi);
    this.hemi = hemi;
    const sun = new THREE.DirectionalLight(0xffedd6, 1.30);
    sun.position.set(90, 120, -150);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const S = 78;
    sun.shadow.camera.left = -S; sun.shadow.camera.right = S;
    sun.shadow.camera.top = S; sun.shadow.camera.bottom = -S;
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 500;
    sun.shadow.bias = -0.0006;
    sun.shadow.normalBias = 0.05;
    this.scene.add(sun);
    this.scene.add(sun.target);
    this.sun = sun;
    // where the sun sits relative to whatever it is lighting; the day/night cycle moves this
    this.sunOffset = new THREE.Vector3(90, 120, -150);
    // cold bounce from the snowfield, no shadows
    const fill = new THREE.DirectionalLight(0x9dc3df, 0.18);
    fill.position.set(-120, 70, 130);
    this.scene.add(fill);
    this.fill = fill;
    const amb = new THREE.AmbientLight(0x44586a, 0.07);
    this.scene.add(amb);
    this.amb = amb;
  }

  /* ---------- terrain mesh ---------- */
  _terrain() {
    const SEG = 300;
    const geo = new THREE.PlaneGeometry(WORLD_SIZE, WORLD_SIZE, SEG, SEG);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const colors = new Float32Array(pos.count * 3);
    const cSnow = new THREE.Color(0xe8f3fa);
    const cSnow2 = new THREE.Color(0xc9dfec);
    const cRock = new THREE.Color(0x4c5864);
    const cRock2 = new THREE.Color(0x333d47);
    const cIce = new THREE.Color(0x8fb7cd);
    const c = new THREE.Color();
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), z = pos.getZ(i);
      const y = this.heightAt(x, z);
      pos.setY(i, y);
      const slope = this.slopeAt(x, z);
      const n = this.noise.fbm(x * 0.05, z * 0.05, 3) * 0.5 + 0.5;
      const rock = U.smoothstep(0.5, 1.0, slope + n * 0.16);
      c.copy(cSnow).lerp(cSnow2, n * 0.55);
      c.lerp(cRock, rock * 0.9);
      c.lerp(cRock2, U.smoothstep(0.9, 1.5, slope) * 0.55);
      // icy patches in hollows
      const ice = U.smoothstep(0.62, 0.82, this.noise.fbm(x * 0.02 + 9, z * 0.02 - 4, 3) * 0.5 + 0.5) * (1 - rock);
      c.lerp(cIce, ice * 0.55);
      // darken valley floor
      c.multiplyScalar(0.93 + 0.07 * U.smoothstep(20, 120, y));
      colors[i * 3] = c.r; colors[i * 3 + 1] = c.g; colors[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();
    const snowN = RT.snowSurface(512).clone();
    snowN.needsUpdate = true;
    snowN.repeat.set(72, 72);
    const snowR = RT.roughTex(512, 0.62, 0.96, 41, 10).clone();
    snowR.needsUpdate = true;
    snowR.repeat.set(11, 11);
    const snowA = RT.snowAlbedo(512).clone();
    snowA.needsUpdate = true;
    snowA.repeat.set(20, 20);
    const m = new THREE.MeshStandardMaterial({
      color: 0xdae4ee, vertexColors: true, roughness: 0.95, metalness: 0.02,
      map: snowA,
      normalMap: snowN, normalScale: new THREE.Vector2(1.25, 1.25),
      roughnessMap: snowR, envMapIntensity: 0.55,
      flatShading: false
    });
    this.terrain = new THREE.Mesh(geo, m);
    this.terrain.receiveShadow = true;
    this.scene.add(this.terrain);
  }

  /* ---------- trees ---------- */
  _trees() {
    const n = this.noise;
    const spots = [];
    let guard = 0;
    while (spots.length < 340 && guard++ < 6000) {
      const a = Math.random() * U.TAU;
      const r = Math.sqrt(Math.random()) * 255;
      const x = Math.cos(a) * r, z = Math.sin(a) * r + 40;
      const y = this.heightAt(x, z);
      if (y > 108) continue;
      if (this.slopeAt(x, z) > 0.62) continue;
      const density = n.fbm(x * 0.02, z * 0.02, 2) * 0.5 + 0.5;
      if (density < 0.35) continue;
      // keep camps / zoo / springs clear
      let ok = true;
      for (const f of this.flatten) if (Math.hypot(x - f.x, z - f.z) < f.r + 3) { ok = false; break; }
      if (!ok) continue;
      spots.push({ x, y, z, s: U.rand(0.7, 1.55) });
    }
    this.treeSpots = spots;
    const N = spots.length;
    const trunkGeo = new THREE.CylinderGeometry(0.16, 0.28, 1, 6);
    trunkGeo.translate(0, 0.5, 0);
    const coneGeo = new THREE.ConeGeometry(1, 1, 7);
    coneGeo.translate(0, 0.5, 0);
    const barkN = RT.barkSurface(256).clone();
    barkN.needsUpdate = true;
    barkN.repeat.set(2, 3);
    const barkA = RT.barkAlbedo(256).clone();
    barkA.needsUpdate = true;
    barkA.repeat.set(2, 3);
    const barkR = RT.roughTex(256, 0.72, 1.0, 63, 16);
    const barkM = mat(0xffffff, 0.94, 0.0, {
      map: barkA, normalMap: barkN, normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: barkR, envMapIntensity: 0.35
    });
    const trunk = new THREE.InstancedMesh(trunkGeo, barkM, N);
    const needleN = RT.noiseNormal(256, 18, 1.4, 515).clone();
    needleN.needsUpdate = true;
    needleN.repeat.set(6, 6);
    const leafMat = mat(0x223f36, 0.94, 0.0, { normalMap: needleN, normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: 0.5 });
    const leafMat2 = mat(0x2a5044, 0.94, 0.0, { normalMap: needleN, normalScale: new THREE.Vector2(0.8, 0.8), envMapIntensity: 0.5 });
    const snowMat = mat(0xe4f1fa, 0.8, 0.0, { normalMap: needleN, normalScale: new THREE.Vector2(0.5, 0.5), envMapIntensity: 1.0 });
    const lay1 = new THREE.InstancedMesh(coneGeo, leafMat, N);
    const lay2 = new THREE.InstancedMesh(coneGeo, leafMat2, N);
    const cap = new THREE.InstancedMesh(coneGeo, snowMat, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
    const yAxis = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < N; i++) {
      const t = spots[i];
      const rot = Math.random() * U.TAU;
      t.rot = rot;
      q.setFromAxisAngle(yAxis, rot);
      v.set(t.x, t.y - 0.2, t.z); s.set(t.s, 3.4 * t.s, t.s);
      m4.compose(v, q, s); trunk.setMatrixAt(i, m4);
      const base = 3.4 * t.s;
      v.set(t.x, t.y - 0.2 + base * 0.42, t.z); s.set(2.35 * t.s, base * 0.72, 2.35 * t.s);
      m4.compose(v, q, s); lay1.setMatrixAt(i, m4);
      v.set(t.x, t.y - 0.2 + base * 0.92, t.z); s.set(1.72 * t.s, base * 0.62, 1.72 * t.s);
      m4.compose(v, q, s); lay2.setMatrixAt(i, m4);
      v.set(t.x, t.y - 0.2 + base * 1.30, t.z); s.set(1.15 * t.s, base * 0.42, 1.15 * t.s);
      m4.compose(v, q, s); cap.setMatrixAt(i, m4);
    }
    for (const im of [trunk, lay1, lay2, cap]) {
      im.castShadow = true; im.receiveShadow = true;
      im.instanceMatrix.needsUpdate = true;
      this.scene.add(im);
    }
    this.trees = [trunk, lay1, lay2, cap];
  }

  /* ---------- harvestable trees ---------- */
  treeNear(x, z, facing, reach = 3.3) {
    let best = null, bd = reach;
    for (const t of this.treeSpots) {
      if (t.dead) continue;
      const d = Math.hypot(t.x - x, t.z - z);
      if (d > bd) continue;
      let df = Math.atan2(t.x - x, t.z - z) - facing;
      while (df > Math.PI) df -= U.TAU;
      while (df < -Math.PI) df += U.TAU;
      if (Math.abs(df) > 1.25) continue;
      bd = d; best = t;
    }
    return best;
  }
  chopTree(t) {
    t.hits = (t.hits || 0) + 1;
    if (t.hits < 3) return false;
    this.fellTree(t);
    return true;
  }
  fellTree(t) {
    t.dead = true;
    const i = this.treeSpots.indexOf(t);
    if (i < 0 || !this.trees) return;
    const [trunk, lay1, lay2, cap] = this.trees;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), t.rot || 0);
    // leave a stump, drop the canopy
    v.set(t.x, t.y - 0.2, t.z); s.set(t.s, 0.55 * t.s, t.s);
    m4.compose(v, q, s); trunk.setMatrixAt(i, m4);
    trunk.instanceMatrix.needsUpdate = true;
    s.set(0, 0, 0); m4.compose(v, q, s);
    for (const im of [lay1, lay2, cap]) { im.setMatrixAt(i, m4); im.instanceMatrix.needsUpdate = true; }
  }
  resetTrees() {
    if (!this.trees) return;
    const [trunk, lay1, lay2, cap] = this.trees;
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), s = new THREE.Vector3();
    const yAxis = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < this.treeSpots.length; i++) {
      const t = this.treeSpots[i];
      t.dead = false; t.hits = 0;
      q.setFromAxisAngle(yAxis, t.rot || 0);
      v.set(t.x, t.y - 0.2, t.z); s.set(t.s, 3.4 * t.s, t.s);
      m4.compose(v, q, s); trunk.setMatrixAt(i, m4);
      const base = 3.4 * t.s;
      v.set(t.x, t.y - 0.2 + base * 0.42, t.z); s.set(2.35 * t.s, base * 0.72, 2.35 * t.s);
      m4.compose(v, q, s); lay1.setMatrixAt(i, m4);
      v.set(t.x, t.y - 0.2 + base * 0.92, t.z); s.set(1.72 * t.s, base * 0.62, 1.72 * t.s);
      m4.compose(v, q, s); lay2.setMatrixAt(i, m4);
      v.set(t.x, t.y - 0.2 + base * 1.30, t.z); s.set(1.15 * t.s, base * 0.42, 1.15 * t.s);
      m4.compose(v, q, s); cap.setMatrixAt(i, m4);
    }
    for (const im of this.trees) im.instanceMatrix.needsUpdate = true;
  }

  /* ---------- corpses: the only source of meat ---------- */
  addCorpse(x, z, kind, meat, mags) {
    const yy = this.heightAt(x, z);
    const g = new THREE.Group();
    g.position.set(x, yy, z);
    const hide = kind === 'poacher' ? 0x4a4038 : kind === 'wolf' ? 0x8d8a86 : 0x7a5a40;
    const body = new THREE.Mesh(new THREE.SphereGeometry(0.62, 10, 8), mat(hide, 0.88));
    body.scale.set(1.45, 0.46, 0.9);
    body.position.y = 0.24;
    body.rotation.y = Math.random() * U.TAU;
    body.castShadow = true; body.receiveShadow = true;
    g.add(body);
    const stain = new THREE.Mesh(new THREE.CircleGeometry(0.7, 10), mat(0x6a2028, 0.9, 0, { transparent: true, opacity: 0.55 }));
    stain.rotation.x = -Math.PI / 2; stain.position.y = 0.03;
    g.add(stain);
    this.scene.add(g);
    const prompt = kind === 'poacher' ? 'Search the poacher' : 'Butcher the ' + kind;
    const p = {
      type: 'corpse', kind, meat: meat || 0, mags: mags || 0, group: g, x, z, y: yy, taken: false,
      interact: { kind: 'corpse', x, z, y: yy, radius: 2.7, prompt, corpse: null, active: true }
    };
    p.interact.corpse = p;
    this.pickups.push(p);
    this.interactables.push(p.interact);
    return p;
  }

  _rocks() {
    const geo = new THREE.IcosahedronGeometry(1, 1);
    // fracture the silhouette so boulders read as craggy rock, not low-poly blocks
    {
      const rn = new Noise(4242);
      const pos = geo.attributes.position;
      const v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) {
        v.fromBufferAttribute(pos, i);
        const k = 0.72 + (rn.fbm(v.x * 1.9, v.z * 1.9 + v.y * 1.4, 3) * 0.5 + 0.5) * 0.55;
        v.multiplyScalar(k);
        pos.setXYZ(i, v.x, v.y, v.z);
      }
      pos.needsUpdate = true;
      geo.computeVertexNormals();
    }
    const rockN = RT.rockSurface(512).clone();
    rockN.needsUpdate = true;
    rockN.repeat.set(2, 2);
    const rockA = RT.rockAlbedo(512).clone();
    rockA.needsUpdate = true;
    const rockR = RT.roughTex(256, 0.7, 1.0, 87, 7);
    const m = mat(0xffffff, 0.95, 0.03, {
      map: rockA, normalMap: rockN, normalScale: new THREE.Vector2(1.1, 1.1),
      roughnessMap: rockR, envMapIntensity: 0.7
    });
    const N = 190;
    const im = new THREE.InstancedMesh(geo, m, N);
    const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
    for (let i = 0; i < N; i++) {
      const a = Math.random() * U.TAU, r = Math.sqrt(Math.random()) * 270;
      const x = Math.cos(a) * r, z = Math.sin(a) * r + 40;
      const y = this.heightAt(x, z);
      const sc = U.rand(0.4, 2.2);
      e.set(U.rand(0, 3), U.rand(0, 3), U.rand(0, 3));
      q.setFromEuler(e);
      m4.compose(new THREE.Vector3(x, y + sc * 0.25, z), q,
        new THREE.Vector3(sc, sc * U.rand(0.5, 0.9), sc));
      im.setMatrixAt(i, m4);
    }
    im.castShadow = true; im.receiveShadow = true;
    this.scene.add(im);
  }

  /* ---------- campfire ---------- */
  makeFire(x, z, y = null, scale = 1) {
    const g = new THREE.Group();
    const yy = y === null ? this.heightAt(x, z) : y;
    g.position.set(x, yy, z);
    // stone ring
    for (let i = 0; i < 8; i++) {
      const a = i / 8 * U.TAU;
      const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(0.24, 0), mat(0x4b5058, 0.95));
      rock.position.set(Math.cos(a) * 0.72, 0.09, Math.sin(a) * 0.72);
      rock.scale.setScalar(U.rand(0.8, 1.3));
      g.add(rock);
    }
    // logs
    for (let i = 0; i < 4; i++) {
      const a = i / 4 * U.TAU + 0.4;
      const log = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 1.15, 5), mat(0x3a2a1f, 0.95));
      log.rotation.z = Math.PI / 2 - 0.25;
      log.rotation.y = a;
      log.position.set(Math.cos(a) * 0.16, 0.16, Math.sin(a) * 0.16);
      g.add(log);
    }
    const flameMat = new THREE.MeshBasicMaterial({
      color: 0xff8a2b, transparent: true, opacity: 0.9,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const flame = new THREE.Mesh(new THREE.ConeGeometry(0.34, 1.15, 7, 1, true), flameMat);
    flame.position.y = 0.62;
    g.add(flame);
    const inner = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.66, 6, 1, true),
      new THREE.MeshBasicMaterial({ color: 0xffe9a8, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false }));
    inner.position.y = 0.42;
    g.add(inner);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: Tex.flare(), color: 0xff9a3c, transparent: true, opacity: 0.5,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    glow.scale.setScalar(3.6);
    glow.position.y = 0.7;
    g.add(glow);
    const light = new THREE.PointLight(0xff9646, 2.6, 16, 2);
    light.position.y = 1.1;
    g.add(light);
    g.scale.setScalar(scale);
    this.scene.add(g);
    const fire = {
      group: g, light, flame, inner, glow, x, y: yy, z, radius: 5.5 * scale,
      fuel: 1, on: true, emberTimer: 0, scale
    };
    this.fires.push(fire);
    return fire;
  }

  /* ---------- outposts ---------- */
  _outposts() {
    const styles = [
      { tent: 0x6c5b4a, flag: 0xd9b25a, name: 'I' },
      { tent: 0x4e5a63, flag: 0x9fc0d2, name: 'II' },
      { tent: 0x5c4a3e, flag: 0xd9b25a, name: 'III' },
      { tent: 0x455a55, flag: 0x9fc0d2, name: 'IV' },
      { tent: 0x63524a, flag: 0xd9b25a, name: 'V' }
    ];
    for (let i = 0; i < 5; i++) {
      const c = this.camps[i];
      const st = styles[i];
      const y = this.heightAt(c.x, c.z);
      const g = new THREE.Group();
      g.position.set(c.x, y, c.z);
      g.rotation.y = i * 1.3 + 0.4;
      this.scene.add(g);

      // tent (triangular prism)
      const tentGroup = new THREE.Group();
      const shape = new THREE.Shape();
      shape.moveTo(-1.7, 0); shape.lineTo(1.7, 0); shape.lineTo(0, 1.95); shape.lineTo(-1.7, 0);
      const tentGeo = new THREE.ExtrudeGeometry(shape, { depth: 2.6, bevelEnabled: false });
      tentGeo.translate(0, 0, -1.3);
      const tent = new THREE.Mesh(tentGeo, mat(st.tent, 0.92));
      tent.castShadow = true; tent.receiveShadow = true;
      tentGroup.add(tent);
      const door = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.35),
        new THREE.MeshBasicMaterial({ color: 0x0b0f14 }));
      door.position.set(0, 0.68, 1.312);
      tentGroup.add(door);
      tentGroup.position.set(0, 0, 0);
      g.add(tentGroup);

      // crates and barrel
      const crate = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.85, 0.85), mat(0x5b4632, 0.9));
      crate.position.set(2.4, 0.42, 0.6); crate.rotation.y = 0.3;
      crate.castShadow = true; g.add(crate);
      const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.36, 0.92, 10), mat(0x4a3a2c, 0.85));
      barrel.position.set(2.6, 0.46, -1.1); g.add(barrel);

      // flagpole
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 3.6, 5), mat(0x6b5c4a, 0.9));
      pole.position.set(-2.8, 1.8, -0.4); g.add(pole);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.62, 4, 1), mat(st.flag, 0.85, 0, { side: THREE.DoubleSide }));
      flag.position.set(-2.22, 3.15, -0.4); flag.rotation.y = 0.15;
      g.add(flag);
      const flagPts = [];
      for (let k = 0; k <= 4; k++) flagPts.push(flag.geometry.attributes.position.getX(k) * 1);
      const flagBase = flag.geometry.attributes.position.array.slice();

      // campfire
      const fire = this.makeFire(c.x + 1.4, c.z + 2.6, y + 0.02, 1);
      fire.group.position.set(c.x + 1.4, y, c.z + 2.6);
      fire.group.rotation.y = 0.2;
      fire.outpost = i;
      fire.x = c.x + 1.4; fire.z = c.z + 2.6; fire.y = y;
      fire.radius = 6;

      // wood pile next to fire
      for (let k = 0; k < 3; k++) {
        const log = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 1.1, 6), mat(0x4a3524, 0.9));
        log.rotation.z = Math.PI / 2;
        log.rotation.y = k * 0.4;
        log.position.set(2.0 + k * 0.12, 0.16 + k * 0.26, 2.6);
        log.castShadow = true;
        g.add(log);
      }

      // master key
      const key = new THREE.Group();
      const keyMat = new THREE.MeshStandardMaterial({
        color: 0xd9b25a, roughness: 0.35, metalness: 0.85,
        emissive: 0xffa62b, emissiveIntensity: 0.35
      });
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.045, 6, 12), keyMat);
      key.add(ring);
      const shaft = new THREE.Mesh(new THREE.BoxGeometry(0.055, 0.5, 0.055), keyMat);
      shaft.position.y = -0.32; key.add(shaft);
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.07, 0.055), keyMat);
      tooth.position.set(0.08, -0.5, 0); key.add(tooth);
      key.position.set(-1.0, 1.25, 1.5);
      const keyGlow = new THREE.Sprite(new THREE.SpriteMaterial({
        map: Tex.blob(), color: 0xffc861, transparent: true, opacity: 0.5,
        blending: THREE.AdditiveBlending, depthWrite: false
      }));
      keyGlow.scale.setScalar(1.4);
      key.add(keyGlow);
      g.add(key);

      const op = {
        id: i, name: c.name, x: c.x, z: c.z, y, group: g, tentGroup, tent, crate, barrel, flag,
        flagBase, flagGeo: flag.geometry, fire, key, keyGlow, keyTaken: false,
        decay: 0, age: 0, visited: false, snowCaps: []
      };
      // snow cap on tent for decay
      const cap = new THREE.Mesh(new THREE.ConeGeometry(1.9, 0.55, 4), mat(0xe6f2fa, 0.9));
      cap.position.set(0, 1.75, 0); cap.rotation.y = Math.PI / 4; cap.visible = false;
      g.add(cap);
      op.snowCaps.push(cap);

      this.outposts.push(op);
      this.interactables.push({
        kind: 'key', obj: key, x: c.x - 1.0, z: c.z + 1.5, y: y + 1.25, radius: 2.4,
        prompt: 'Take master key', outpost: i, once: true, active: true
      });
      // campfire interactable for warmth / crafting
      this.interactables.push({
        kind: 'fire', x: fire.x, z: fire.z, y: y, radius: 3.4,
        prompt: 'Warm up & craft', fire, active: true
      });
    }
  }

  setOutpostDecay(op, d) {
    if (Math.abs(op.decay - d) < 0.01 && d !== 0) return;
    op.decay = d;
    const lean = d * 0.28;
    op.tentGroup.rotation.z = -lean * 0.9;
    op.tentGroup.rotation.x = lean * 0.25;
    op.tentGroup.position.y = -0.15 * d;
    op.tent.scale.y = 1 - d * 0.28;
    op.crate.rotation.z = d * 0.9;
    op.crate.position.y = 0.42 - d * 0.12;
    op.barrel.rotation.z = -d * 0.6;
    op.flag.rotation.z = -0.4 - d * 0.35;
    op.snowCaps[0].visible = d > 0.42;
    op.snowCaps[0].scale.set(1, 0.4 + d * 0.7, 1);
    op.snowCaps[0].position.y = 1.75 - d * 0.55;
    op.key.visible = !op.keyTaken;
    if (op.fire) op.fire.group.visible = true;
  }

  /* ---------- hot springs ---------- */
  _springs() {
    const S = this.springs;
    const g = new THREE.Group();
    g.position.set(S.x, S.y, S.z);
    this.scene.add(g);
    this.springGroup = g;
    const pools = [
      { x: 0, z: 0, r: 4.4 },
      { x: 7.5, z: 4, r: 2.6 },
      { x: -6, z: 6.5, r: 2.0 }
    ];
    const waterMat = new THREE.MeshStandardMaterial({
      color: 0x1f6f74, roughness: 0.12, metalness: 0.35,
      transparent: true, opacity: 0.92, emissive: 0x0e3a3e, emissiveIntensity: 0.5
    });
    for (const p of pools) {
      const water = new THREE.Mesh(new THREE.CircleGeometry(p.r, 26), waterMat);
      water.rotation.x = -Math.PI / 2;
      water.position.set(p.x, 0.12, p.z);
      g.add(water);
      // rim stones
      const n = Math.floor(p.r * 5);
      for (let i = 0; i < n; i++) {
        const a = i / n * U.TAU + Math.random() * 0.1;
        const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(U.rand(0.35, 0.7), 0), mat(0x51585e, 0.95));
        rock.position.set(p.x + Math.cos(a) * (p.r + 0.35), 0.1, p.z + Math.sin(a) * (p.r + 0.35));
        rock.scale.y = 0.6;
        g.add(rock);
      }
      // steam
      const steam = new THREE.Group();
      for (let i = 0; i < 7; i++) {
        const s = new THREE.Sprite(new THREE.SpriteMaterial({
          map: Tex.blob(), color: 0xdff7ff, transparent: true, opacity: 0.12,
          depthWrite: false
        }));
        s.position.set(p.x + U.rand(-p.r, p.r) * 0.6, U.rand(0.3, 2.2), p.z + U.rand(-p.r, p.r) * 0.6);
        s.scale.setScalar(U.rand(1.4, 3.0));
        s.userData.ph = Math.random() * 10;
        s.userData.baseY = s.position.y;
        s.userData.vy = U.rand(0.18, 0.45);
        steam.add(s);
      }
      g.add(steam);
      this.steam = this.steam || [];
      this.steam.push(steam);
    }
    // Japanese torii-ish marker & shrine stones
    const postMat = mat(0x8a3a2c, 0.85);
    for (const sx of [-1.6, 1.6]) {
      const post = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.16, 3.2, 6), postMat);
      post.position.set(sx, 1.6, -5.5); g.add(post);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(4.2, 0.22, 0.32), postMat);
    beam.position.set(0, 3.0, -5.5); g.add(beam);
    const beam2 = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.16, 0.26), postMat);
    beam2.position.set(0, 2.45, -5.5); g.add(beam2);
    // monkey perch rocks
    for (let i = 0; i < 5; i++) {
      const r = new THREE.Mesh(new THREE.IcosahedronGeometry(U.rand(0.8, 1.6), 0), mat(0x5a626a, 0.95));
      r.position.set(U.rand(-9, 9), U.rand(0, 0.4), U.rand(-8, 8));
      r.scale.y = 0.7;
      g.add(r);
    }
  }

  /* ---------- abandoned zoo ---------- */
  _zoo() {
    const Z = this.zoo;
    const g = new THREE.Group();
    g.position.set(Z.x, Z.y, Z.z);
    this.scene.add(g);
    this.zooGroup = g;

    const concrete = mat(0x53585c, 0.95);
    const rust = mat(0x5b3f2f, 0.9, 0.35);
    const iceMat = mat(0x9fc4d6, 0.4, 0.1, { transparent: true, opacity: 0.9 });

    // ground slab
    const slab = new THREE.Mesh(new THREE.BoxGeometry(52, 0.5, 40), mat(0x3c4348, 0.98));
    slab.position.y = -0.24; slab.receiveShadow = true;
    g.add(slab);

    // perimeter fence (posts + rails)
    const postGeo = new THREE.BoxGeometry(0.16, 2.6, 0.16);
    const railGeo = new THREE.BoxGeometry(2.4, 0.09, 0.09);
    for (let side = 0; side < 4; side++) {
      const len = side < 2 ? 52 : 40;
      const dir = side % 2 === 0 ? 1 : -1;
      const count = Math.floor(len / 2.4);
      for (let i = 0; i <= count; i++) {
        const t = i / count - 0.5;
        const x = side < 2 ? t * len : dir * 26;
        const z = side < 2 ? dir * 20 : t * 40;
        const p = new THREE.Mesh(postGeo, rust);
        p.position.set(x, 1.2, z);
        p.rotation.z = U.rand(-0.06, 0.06);
        g.add(p);
        if (i < count) {
          for (let h = 0; h < 3; h++) {
            const r = new THREE.Mesh(railGeo, rust);
            r.position.set(side < 2 ? x + 1.2 : x, 0.6 + h * 0.75, side < 2 ? z : z + 1.2);
            r.rotation.y = side < 2 ? 0 : Math.PI / 2;
            r.rotation.x = U.rand(-0.04, 0.04);
            g.add(r);
          }
        }
      }
    }

    // entrance arch + gate
    const archMat = mat(0x4a4f53, 0.95);
    for (const sx of [-2.6, 2.6]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.6, 5.2, 0.6), archMat);
      p.position.set(sx, 2.6, 20); g.add(p);
    }
    const top = new THREE.Mesh(new THREE.BoxGeometry(6.2, 0.7, 0.7), archMat);
    top.position.set(0, 5.0, 20); g.add(top);
    const sign = new THREE.Mesh(new THREE.PlaneGeometry(5.4, 1.4), new THREE.MeshStandardMaterial({
      map: this._zooSignTex(), roughness: 0.9
    }));
    sign.position.set(0, 5.9, 20.01); g.add(sign);

    // gate bars
    const gate = new THREE.Group();
    gate.position.set(0, 0, 20);
    const barGeo = new THREE.CylinderGeometry(0.07, 0.07, 4.4, 5);
    for (let i = 0; i < 12; i++) {
      const b = new THREE.Mesh(barGeo, rust);
      b.position.set(-2.4 + i * 0.44, 2.2, 0);
      gate.add(b);
    }
    const cross = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.14, 0.14), rust);
    cross.position.y = 2.2; gate.add(cross);
    // padlock
    const lock = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.4, 0.18),
      new THREE.MeshStandardMaterial({ color: 0xb08d43, roughness: 0.4, metalness: 0.8, emissive: 0x3a2a08 }));
    lock.position.set(0, 2.1, 0.16); gate.add(lock);
    g.add(gate);
    this.zooGate = gate;

    // containment cage (reinforced)
    const cage = new THREE.Group();
    cage.position.set(0, 0, -6);
    const cageW = 18, cageD = 13, cageH = 6.2;
    const cageMat = mat(0x4b4f52, 0.7, 0.6);
    const thickBar = new THREE.CylinderGeometry(0.11, 0.11, cageH, 5);
    const NX = Math.floor(cageW / 0.8), NZ = Math.floor(cageD / 0.8);
    for (let i = 0; i <= NX; i++) {
      const x = -cageW / 2 + i * (cageW / NX);
      for (const z of [-cageD / 2, cageD / 2]) {
        const b = new THREE.Mesh(thickBar, cageMat);
        b.position.set(x, cageH / 2, z); cage.add(b);
      }
    }
    for (let i = 0; i <= NZ; i++) {
      const z = -cageD / 2 + i * (cageD / NZ);
      for (const x of [-cageW / 2, cageW / 2]) {
        const b = new THREE.Mesh(thickBar, cageMat);
        b.position.set(x, cageH / 2, z); cage.add(b);
      }
    }
    // horizontal reinforcement
    for (let h = 1; h <= 3; h++) {
      const ring = new THREE.Mesh(new THREE.BoxGeometry(cageW + 0.2, 0.12, 0.12), cageMat);
      ring.position.set(0, h * 1.9, cageD / 2); cage.add(ring);
      const ring2 = ring.clone(); ring2.position.z = -cageD / 2; cage.add(ring2);
    }
    // roof beams / rafters (bear climbs these)
    for (let i = 0; i < 7; i++) {
      const beam = new THREE.Mesh(new THREE.BoxGeometry(cageW + 2, 0.3, 0.35), rust);
      beam.position.set(0, cageH - 0.5, -cageD / 2 + i * (cageD / 6));
      beam.castShadow = true;
      cage.add(beam);
    }
    // interior: frozen ground, straw, bones
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(cageW - 0.5, cageD - 0.5), mat(0xbfd6e4, 0.9));
    floor.rotation.x = -Math.PI / 2; floor.position.y = 0.02; cage.add(floor);
    for (let i = 0; i < 22; i++) {
      const straw = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, U.rand(0.4, 0.9), 3),
        mat(0x8d7a4a, 0.95));
      straw.position.set(U.rand(-cageW / 2 + 1, cageW / 2 - 1), 0.06, U.rand(-cageD / 2 + 1, cageD / 2 - 1));
      straw.rotation.z = Math.PI / 2; straw.rotation.y = Math.random();
      cage.add(straw);
    }
    for (let i = 0; i < 6; i++) {
      const bone = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.06, U.rand(0.4, 0.9), 4), mat(0xcfc9b4, 0.9));
      bone.position.set(U.rand(-6, 6), 0.08, U.rand(-4, 4));
      bone.rotation.z = Math.PI / 2; bone.rotation.y = Math.random() * 3;
      cage.add(bone);
    }
    // claw marks on floor
    for (let i = 0; i < 5; i++) {
      const mark = new THREE.Mesh(new THREE.PlaneGeometry(0.06, U.rand(0.8, 1.6)),
        new THREE.MeshBasicMaterial({ color: 0x7e93a1, transparent: true, opacity: 0.5 }));
      mark.rotation.x = -Math.PI / 2;
      mark.rotation.z = U.rand(-0.3, 0.3);
      mark.position.set(U.rand(-5, 5), 0.04, U.rand(-4, 3));
      cage.add(mark);
    }
    g.add(cage);
    this.zooCage = cage;
    this.zooCageInfo = { w: cageW, d: cageD, h: cageH };

    // keeper hut, broken
    const hut = new THREE.Group();
    hut.position.set(-16, 0, 10);
    const hutBody = new THREE.Mesh(new THREE.BoxGeometry(6, 3.2, 5), mat(0x4a443c, 0.95));
    hutBody.position.y = 1.6; hutBody.rotation.z = 0.06; hut.add(hutBody);
    const roof = new THREE.Mesh(new THREE.BoxGeometry(7, 0.28, 5.8), mat(0x2f2b26, 0.95));
    roof.position.set(0.2, 3.35, 0); roof.rotation.z = 0.13; hut.add(roof);
    g.add(hut);

    // snowdrifts in corners
    for (let i = 0; i < 10; i++) {
      const d = new THREE.Mesh(new THREE.SphereGeometry(U.rand(1.2, 2.6), 8, 5), mat(0xe4f0f8, 0.92));
      d.scale.y = 0.35;
      d.position.set(U.rand(-24, 24), 0.05, U.rand(-18, 18));
      g.add(d);
    }

    // gate interactable
    this.interactables.push({
      kind: 'zoogate', x: Z.x, z: Z.z + 20, y: Z.y + 2, radius: 4.2,
      prompt: 'Breach containment gate (needs 5 master keys)', active: true, zoo: true
    });
    // boss arena bounds
    this.zooArena = { x: Z.x, z: Z.z - 6, r: 15 };
  }

  _zooSignTex() {
    return Tex.canvas(512, (g, s) => {
      g.fillStyle = '#2b2f31'; g.fillRect(0, 0, s, s);
      g.strokeStyle = '#5a6166'; g.lineWidth = 10; g.strokeRect(12, 12, s - 24, s - 24);
      g.fillStyle = '#c9d6dd';
      g.textAlign = 'center';
      g.font = 'bold 76px Georgia, serif';
      g.fillText('FROZEN ZOO', s / 2, 120);
      g.font = 'italic 30px Georgia, serif';
      g.fillStyle = '#8b9aa2';
      g.fillText('EST. 1962   ·   CLOSED 1979', s / 2, 180);
      g.strokeStyle = '#7a3b32'; g.lineWidth = 8;
      g.beginPath(); g.moveTo(70, 260); g.lineTo(440, 400); g.stroke();
      g.beginPath(); g.moveTo(440, 260); g.lineTo(70, 400); g.stroke();
      g.fillStyle = '#c9d6dd';
      g.font = 'bold 46px Georgia, serif';
      g.fillText('KEEP OUT', s / 2, 350);
      // icicles
      g.fillStyle = 'rgba(220,240,250,.55)';
      for (let i = 0; i < 16; i++) {
        const x = Math.random() * s;
        g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 7, 0); g.lineTo(x + 3, 20 + Math.random() * 30); g.fill();
      }
    });
  }

  /* ---------- summit anomaly shrine ---------- */
  _peakShrine() {
    const y = this.heightAt(PEAK.x, PEAK.z);
    const g = new THREE.Group();
    g.position.set(PEAK.x, y, PEAK.z);
    this.scene.add(g);
    // floating obsidian shards orbiting the anomaly
    const shardMat = new THREE.MeshStandardMaterial({
      color: 0x1b2a38, roughness: 0.25, metalness: 0.6,
      emissive: 0x2a8fbf, emissiveIntensity: 0.7
    });
    const shards = new THREE.Group();
    for (let i = 0; i < 9; i++) {
      const s = new THREE.Mesh(new THREE.OctahedronGeometry(U.rand(0.5, 1.3), 0), shardMat);
      const a = i / 9 * U.TAU;
      s.position.set(Math.cos(a) * U.rand(2.6, 4.6), U.rand(1.2, 6.4), Math.sin(a) * U.rand(2.6, 4.6));
      s.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      shards.add(s);
    }
    g.add(shards);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 1),
      new THREE.MeshBasicMaterial({ color: 0x8fe3ff, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false }));
    core.position.y = 3.6;
    g.add(core);
    const halo = new THREE.Sprite(new THREE.SpriteMaterial({
      map: Tex.blob(), color: 0x9fe7ff, transparent: true, opacity: 0.55,
      blending: THREE.AdditiveBlending, depthWrite: false
    }));
    halo.position.y = 3.6; halo.scale.setScalar(9); g.add(halo);
    const light = new THREE.PointLight(0x7bdcff, 1.8, 26, 2);
    light.position.y = 3.6; g.add(light);
    this.peakShrine = { group: g, shards, core, halo, light };
    // summit marker interactable
    this.interactables.push({
      kind: 'summit', x: PEAK.x, z: PEAK.z, y: y, radius: 5,
      prompt: 'Touch the anomaly', active: true
    });
  }

  /* ---------- per-frame ---------- */
  update(dt, t, player) {
    this.t = t;
    // fire flicker + embers
    for (const f of this.fires) {
      if (!f.group.visible) continue;
      const fl = 0.82 + Math.sin(t * 11 + f.x) * 0.09 + Math.sin(t * 23.7 + f.z) * 0.07;
      f.light.intensity = 2.4 * fl;
      f.scale ? f.flame.scale.set(1, fl, 1) : f.flame.scale.set(1, fl, 1);
      f.inner.scale.set(1, 1 + (fl - 0.85) * 1.4, 1);
      f.glow.material.opacity = 0.35 + fl * 0.18;
      f.emberTimer += dt;
      const rate = 0.09;
      if (f.emberTimer > rate) {
        f.emberTimer = 0;
        if (this._embers) this._embers.emit(f.x, f.y + 0.5, f.z, 1, 0.22);
        if (Math.random() < 0.06) AUDIO.crackle();
      }
    }
    // outpost decay from time relativity
    const pAlt = player ? player.altitude : 0;
    for (const op of this.outposts) {
      const altFactor = U.clamp(1 - op.y / this.maxAlt, 0.05, 1);
      // lower camps age faster while you are above them
      const away = player ? U.clamp((pAlt - op.y) / 40, 0, 1) : 0.4;
      op.age += dt * (0.18 + altFactor * 1.9 * away) * this.timeScale;
      const d = U.clamp(op.age / 26, 0, 1);
      this.setOutpostDecay(op, d);
      op.key.position.y = 1.25 + Math.sin(t * 1.6 + op.id) * 0.07;
      op.key.rotation.y += dt * 0.8;
      op.keyGlow.material.opacity = 0.32 + Math.sin(t * 2 + op.id) * 0.12;
    }
    // flag ripple
    for (const op of this.outposts) {
      const geo = op.flagGeo;
      const arr = geo.attributes.position.array;
      for (let i = 0; i < arr.length; i += 3) {
        const x0 = arr[i];
        arr[i + 2] = Math.sin(x0 * 3 + t * 2.4) * 0.06 * (x0 + 0.575);
      }
      geo.attributes.position.needsUpdate = true;
      geo.computeVertexNormals();
    }
    // steam drift
    if (this.steam) for (const grp of this.steam) {
      for (const s of grp.children) {
        s.userData.ph += dt * 0.5;
        s.position.y = s.userData.baseY + Math.sin(s.userData.ph) * 0.4 + (s.userData.vy * (s.userData.ph % 3));
        const k = (s.userData.ph % 3) / 3;
        s.material.opacity = 0.16 * (1 - k);
        s.scale.setScalar(1.6 + k * 1.6);
      }
    }
    if (this.peakShrine) {
      this.peakShrine.shards.rotation.y += dt * 0.28;
      this.peakShrine.core.rotation.y += dt * 0.7;
      this.peakShrine.core.material.opacity = 0.45 + Math.sin(t * 2.2) * 0.12;
      this.peakShrine.halo.scale.setScalar(8 + Math.sin(t * 1.7) * 1.2);
      for (const s of this.peakShrine.shards.children) {
        s.position.y += Math.sin(t * 0.9 + s.position.x) * dt * 0.2;
        s.rotation.x += dt * 0.3;
      }
    }
    // sun / fog follows player for shadow camera
    if (player) {
      this.sun.position.set(player.pos.x + this.sunOffset.x, player.pos.y + this.sunOffset.y, player.pos.z + this.sunOffset.z);
      this.sun.target.position.set(player.pos.x, player.pos.y, player.pos.z);
      this.sun.target.updateMatrixWorld();
      this.sky.position.set(player.pos.x, player.pos.y * 0.2, player.pos.z);
    }
  }

  setBlizzard(on) {
    this.isBlizzard = !!on;
    const dens = on ? 0.028 : 0.0086;
    this.scene.fog.density = dens;
    this.scene.fog.color.setHex(on ? 0xb3c4cf : 0x9fb4c2);
    this.hemi.intensity = on ? 0.26 : 0.34;
    this.sun.intensity = on ? 0.62 : 1.30;
  }
}
