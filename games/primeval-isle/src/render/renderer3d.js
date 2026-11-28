// Three.js presentation layer. Gameplay state stays in the 2D simulation;
// this module maps (x, y) onto (x, z) and renders the island in 3D.
import * as THREE from '../vendor/three.module.js';
import {
  TILE, T, TERRAIN_COLORS, WORLD_SIZE, WORLD_TILES, tileAt, biomeOf,
} from '../world/world.js';
import { NODES } from '../data/items.js';
import { clamp, hash2, normAngle } from '../core/utils.js';
import { BUILD_DEFS } from '../systems/building.js';

const N = WORLD_TILES;
const TILE_H = {
  [T.DEEP]: -5, [T.SHALLOW]: -1.4, [T.SAND]: 0.5,
  [T.GRASS]: 1.2, [T.FOREST]: 2.2, [T.ROCK]: 4.5, [T.SNOW]: 8,
};

let renderer, scene, camera, canvas, minimap, mctx;
let world = null, worldGroup = null;
let terrain = null, water = null, sun = null, hemi = null, moon = null, clouds = null;
let skyDome = null, skyUniforms = null, stars = null, sunDisc = null, moonDisc = null;
let cloudPuffs = [];
let softwareRaster = false;
let focus = new THREE.Vector3(WORLD_SIZE / 2, 0, WORLD_SIZE / 2);
let camYaw = 0, camPitch = -0.12, orbitYaw = 0, camDist = 420, camStarted = false;
let fpMode = true, pointerLocked = false, activeGame = null;
let lastMount = null, orbitHold = 0;
let viewModel = null, viewHand = null, viewTool = null, viewToolId = null, vmTorchLight = null;
let lastRender = 0;
let miniBase = null, miniBaseSeed = -1, miniTick = 0;
let nodeTick = 0;
const nodeViews = new Map();
const structureViews = new Map();
const creatureViews = new Map();
const projectileViews = new Map();
const floatViews = new Map();
const floatTextures = new Map();
let particlePoints = null, particleGeo = null, particlePos = null, particleCol = null;
let playerView = null;
let ghostView = null, ghostMat = null;
const dummy = new THREE.Object3D();
const tmpColor = new THREE.Color();
const skyDay = new THREE.Color('#8fc7e8');
const skyNight = new THREE.Color('#07131f');
const waterDay = new THREE.Color('#2f7f96');
const C_DAY_TOP = new THREE.Color('#2f6fae');
const C_NIGHT_TOP = new THREE.Color('#0b1d33');
const C_DUSK_TOP = new THREE.Color('#565d8f');
const C_NIGHT_HORIZON = new THREE.Color('#1b3350');
const C_DAY_HORIZON = new THREE.Color('#cfe2ea');
const C_DUSK_HORIZON = new THREE.Color('#f2a36b');
const C_SUN = new THREE.Color('#fff6e2');
const C_SUN_DUSK = new THREE.Color('#ff9248');
const C_GROUND_NIGHT = new THREE.Color('#38495c');
const C_GROUND_DAY = new THREE.Color('#83907d');
const skyColor = new THREE.Color();
const lightTop = new THREE.Color();
const lightHorizon = new THREE.Color();
const C_CLOUD_DUSK = new THREE.Color('#ffb27a');
const waterNight = new THREE.Color('#123c52');
const raycaster = new THREE.Raycaster();
const sunDir = new THREE.Vector3(0.4, 0.8, 0.3).normalize();
const tmpVec = new THREE.Vector3();

export function createRenderer(cv, mini) {
  canvas = cv;
  minimap = mini;
  mctx = minimap.getContext('2d');
  renderer = new THREE.WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance' });
  // Software rasterisers (headless CI, very old GPUs) cannot fill 4K pixels in real time.
  const gl = renderer.getContext();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const glName = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  softwareRaster = /swiftshader|software|llvmpipe/i.test(glName);
  renderer.setPixelRatio(softwareRaster ? 0.4 : Math.min(1.5, window.devicePixelRatio || 1));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = !softwareRaster;
  renderer.shadowMap.type = softwareRaster ? THREE.BasicShadowMap : THREE.PCFSoftShadowMap;
  scene = new THREE.Scene();
  scene.background = skyDay.clone();
  scene.fog = new THREE.Fog(skyDay.clone(), 950, 3400);
  camera = new THREE.PerspectiveCamera(69, 1, 1, 14000);

  hemi = new THREE.HemisphereLight(0xcfe4ff, 0x3b3a2c, 0.55);
  scene.add(hemi);
  sun = new THREE.DirectionalLight(0xfff1d4, 2.4);
  sun.position.set(-600, 1100, 400);
  sun.castShadow = !softwareRaster;
  const sm = softwareRaster ? 1024 : 2048;
  sun.shadow.mapSize.set(sm, sm);
  sun.shadow.camera.left = -620;
  sun.shadow.camera.right = 620;
  sun.shadow.camera.top = 620;
  sun.shadow.camera.bottom = -620;
  sun.shadow.camera.near = 10;
  sun.shadow.camera.far = 2600;
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 1.4;
  scene.add(sun);
  scene.add(sun.target);
  moon = new THREE.DirectionalLight(0x9fb6e8, 0.0);
  scene.add(moon);
  scene.add(new THREE.AmbientLight(0xffffff, 0.12));

  scene.add(camera);
  buildViewModel();
  buildSky();
  buildClouds();
  setupPointerLook();
  window.addEventListener('resize', resize);
  resize();
  return { render };
}

export function resize() {
  if (!renderer) return;
  const w = window.innerWidth, h = window.innerHeight;
  renderer.setSize(w, h, false);
  if (camera) { camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix(); }
}

export function viewSize() { return { w: window.innerWidth, h: window.innerHeight }; }

export function setWorld(next) {
  world = next;
  if (!scene) return;
  rebuildWorld();
}

// ---------------------------------------------------------------- terrain
function tileHeightAt(tx, ty) {
  if (tx < 0 || ty < 0 || tx >= N || ty >= N) return TILE_H[T.DEEP];
  return TILE_H[world.tiles[ty * N + tx]] ?? 1.2;
}

export function terrainHeight(x, z) {
  if (!world) return 0;
  const fx = x / TILE - 0.5, fz = z / TILE - 0.5;
  const x0 = Math.floor(fx), z0 = Math.floor(fz);
  const u = fx - x0, v = fz - z0;
  const h00 = tileHeightAt(x0, z0), h10 = tileHeightAt(x0 + 1, z0);
  const h01 = tileHeightAt(x0, z0 + 1), h11 = tileHeightAt(x0 + 1, z0 + 1);
  const h = (h00 * (1 - u) + h10 * u) * (1 - v) + (h01 * (1 - u) + h11 * u) * v;
  const t = tileAt(world, x, z);
  if (t === T.DEEP || t === T.SHALLOW) return h;
  return h + Math.sin(x * 0.012) * 0.28 + Math.cos(z * 0.01) * 0.28;
}

function groundY(x, z) { return terrainHeight(x, z); }

// ---------------------------------------------------------------- procedural textures
function canvasTexture(size, draw) {
  const cv = document.createElement('canvas');
  cv.width = size; cv.height = size;
  draw(cv.getContext('2d'), size);
  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  tex.userData.ownMap = true;
  return tex;
}

function smoothNoise(size, seed, octaves = 4) {
  const data = new Uint8ClampedArray(size * size);
  const grids = [];
  for (let o = 0; o < octaves; o++) {
    const n = 8 << o;
    const g = new Float32Array(n * n);
    for (let i = 0; i < n * n; i++) g[i] = hash2(i % n, (i / n) | 0, seed + o * 17);
    grids.push(g);
  }
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      let v = 0, amp = 0.5, total = 0;
      for (let o = 0; o < octaves; o++) {
        const n = 8 << o;
        const g = grids[o];
        const fx = (x / size) * n, fy = (y / size) * n;
        const x0 = Math.floor(fx) % n, y0 = Math.floor(fy) % n;
        const x1 = (x0 + 1) % n, y1 = (y0 + 1) % n;
        const u = fx - Math.floor(fx), w = fy - Math.floor(fy);
        const su = u * u * (3 - 2 * u), sw = w * w * (3 - 2 * w);
        const a = g[y0 * n + x0], b = g[y0 * n + x1];
        const c = g[y1 * n + x0], d = g[y1 * n + x1];
        v += ((a * (1 - su) + b * su) * (1 - sw) + (c * (1 - su) + d * su) * sw) * amp;
        total += amp; amp *= 0.5;
      }
      data[y * size + x] = 128 + (v / total - 0.5) * 120;
    }
  }
  return data;
}

function groundTexture(seed) {
  const size = 256;
  const data = smoothNoise(size, seed + 41, 4);
  return canvasTexture(size, (g) => {
    const img = g.createImageData(size, size);
    for (let i = 0; i < size * size; i++) {
      const v = 224 + (data[i] - 128) * 0.32;
      img.data[i * 4] = v; img.data[i * 4 + 1] = v; img.data[i * 4 + 2] = v * 0.98; img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
  });
}

function waterNormalTexture() {
  const size = 128;
  return canvasTexture(size, (g) => {
    const img = g.createImageData(size, size);
    const h = (x, y) => (
      Math.sin((x / size) * Math.PI * 6 + Math.cos((y / size) * Math.PI * 4) * 1.5) +
      Math.sin((y / size) * Math.PI * 10 + (x / size) * Math.PI * 2) * 0.6 +
      Math.cos(((x + y) / size) * Math.PI * 14) * 0.35
    );
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = h(x + 1, y) - h(x - 1, y);
        const dy = h(x, y + 1) - h(x, y - 1);
        const nx = -dx * 2.2, ny = -dy * 2.2, nz = 1;
        const l = Math.hypot(nx, ny, nz);
        const i = (y * size + x) * 4;
        img.data[i] = (nx / l * 0.5 + 0.5) * 255;
        img.data[i + 1] = (ny / l * 0.5 + 0.5) * 255;
        img.data[i + 2] = (nz / l * 0.5 + 0.5) * 255;
        img.data[i + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
  });
}

function softPuffTexture() {
  return canvasTexture(256, (g, s) => {
    g.clearRect(0, 0, s, s);
    const blobs = [[0.5, 0.55, 0.30], [0.36, 0.50, 0.22], [0.65, 0.48, 0.24], [0.47, 0.38, 0.20], [0.58, 0.66, 0.18]];
    for (const [cx, cy, r] of blobs) {
      const grad = g.createRadialGradient(cx * s, cy * s, 0, cx * s, cy * s, r * s);
      grad.addColorStop(0, 'rgba(255,255,255,0.95)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0.55)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grad;
      g.fillRect(0, 0, s, s);
    }
  });
}

function sparkTexture() {
  return canvasTexture(64, (g, s) => {
    g.clearRect(0, 0, s, s);
    const grad = g.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    grad.addColorStop(0, 'rgba(255,255,255,1)');
    grad.addColorStop(0.4, 'rgba(255,255,255,0.7)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = grad;
    g.fillRect(0, 0, s, s);
  });
}

// ---------------------------------------------------------------- sky and atmosphere
function buildSky() {
  skyUniforms = {
    uTop: { value: new THREE.Color('#2f6fae') },
    uHorizon: { value: new THREE.Color('#c8dde6') },
    uGround: { value: new THREE.Color('#52606a') },
    uSunDir: { value: sunDir.clone() },
    uSunColor: { value: new THREE.Color('#fff4dc') },
    uDusk: { value: 0 },
  };
  const mat = new THREE.ShaderMaterial({
    uniforms: skyUniforms,
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    toneMapped: false,
    vertexShader: `
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: `
      uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uGround;
      uniform vec3 uSunDir; uniform vec3 uSunColor; uniform float uDusk;
      varying vec3 vDir;
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 col = mix(uHorizon, uTop, pow(h, 0.48));
        col = mix(col, uGround, clamp(-d.y * 4.0, 0.0, 1.0));
        float sd = max(dot(d, normalize(uSunDir)), 0.0);
        col += uSunColor * (pow(sd, 1400.0) * 4.0 + pow(sd, 32.0) * 0.22);
        col += uSunColor * uDusk * pow(sd, 4.0) * 0.35;
        gl_FragColor = vec4(col, 1.0);
      }`,
  });
  skyDome = new THREE.Mesh(new THREE.SphereGeometry(7000, 32, 20), mat);
  skyDome.frustumCulled = false;
  skyDome.renderOrder = -20;
  scene.add(skyDome);

  const starCount = 900;
  const sp = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const a = Math.random() * Math.PI * 2;
    const e = Math.acos(1 - Math.random() * 0.98);
    const r = 6200;
    sp[i * 3] = Math.cos(a) * Math.sin(e) * r;
    sp[i * 3 + 1] = Math.cos(e) * r;
    sp[i * 3 + 2] = Math.sin(a) * Math.sin(e) * r;
  }
  const sg = new THREE.BufferGeometry();
  sg.setAttribute('position', new THREE.BufferAttribute(sp, 3));
  const starTex = sparkTexture();
  const sm = new THREE.PointsMaterial({
    color: 0xdfe9ff, size: 26, map: starTex, transparent: true, opacity: 0,
    depthWrite: false, sizeAttenuation: true, fog: false, toneMapped: false,
  });
  stars = new THREE.Points(sg, sm);
  stars.frustumCulled = false;
  scene.add(stars);

  sunDisc = new THREE.Mesh(
    new THREE.SphereGeometry(95, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xfff2cf, fog: false, toneMapped: false }),
  );
  sunDisc.frustumCulled = false;
  scene.add(sunDisc);
  moonDisc = new THREE.Mesh(
    new THREE.SphereGeometry(62, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xdfe8ff, fog: false, toneMapped: false, transparent: true, opacity: 0 }),
  );
  moonDisc.frustumCulled = false;
  scene.add(moonDisc);
}

function buildClouds() {
  if (clouds) scene.remove(clouds);
  cloudPuffs = [];
  clouds = new THREE.Group();
  const tex = softPuffTexture();
  for (let i = 0; i < (softwareRaster ? 10 : 34); i++) {
    const mat = new THREE.SpriteMaterial({
      map: tex, transparent: true, depthWrite: false, opacity: 0.55,
      color: 0xffffff, fog: false, toneMapped: false,
    });
    const sp = new THREE.Sprite(mat);
    const w = 700 + Math.random() * 1200;
    sp.scale.set(w, w * (0.28 + Math.random() * 0.16), 1);
    sp.position.set(Math.random() * WORLD_SIZE, 480 + Math.random() * 480, Math.random() * WORLD_SIZE);
    sp.userData.speed = 2 + Math.random() * 4;
    clouds.add(sp);
    cloudPuffs.push(sp);
  }
  scene.add(clouds);
}

function disposeGroup(group) {
  group.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) {
      const mats = Array.isArray(o.material) ? o.material : [o.material];
      for (const m of mats) {
        for (const key of ['map', 'bumpMap', 'normalMap', 'alphaMap']) {
          if (m[key] && m[key].userData.ownMap) m[key].dispose();
        }
        m.dispose();
      }
    }
  });
}

function rebuildWorld() {
  if (worldGroup) { scene.remove(worldGroup); disposeGroup(worldGroup); }
  for (const v of creatureViews.values()) {
    scene.remove(v.bars.root);
    disposeGroup(v.bars.root);
    scene.remove(v.label);
    if (v.label.material.map) v.label.material.map.dispose();
    v.label.material.dispose();
  }
  for (const v of floatViews.values()) {
    scene.remove(v.sp);
    if (v.sp.material.map) v.sp.material.map.dispose();
    v.sp.material.dispose();
  }
  nodeViews.clear();
  structureViews.clear();
  creatureViews.clear();
  projectileViews.clear();
  floatViews.clear();
  playerView = null;
  ghostView = null;
  miniBase = null;
  miniBaseSeed = -1;

  worldGroup = new THREE.Group();
  scene.add(worldGroup);
  buildTerrain();
  buildNodes();
  buildScatter();
  buildParticles();
  buildGhost();
  buildPlayer();
  focus.set(world.size / 2, 0, world.size / 2);
  camStarted = false;
}

function tileColorAt(tx, ty) {
  if (tx < 0 || ty < 0 || tx >= N || ty >= N) return tmpColor.set(TERRAIN_COLORS[T.DEEP][0]);
  const t = world.tiles[ty * N + tx];
  return tmpColor.set((TERRAIN_COLORS[t] || TERRAIN_COLORS[T.GRASS])[0]);
}

function buildTerrain() {
  const V = (N + 1) * (N + 1);
  const pos = new Float32Array(V * 3);
  const col = new Float32Array(V * 3);
  const uv = new Float32Array(V * 2);
  const c = new THREE.Color();
  const n = new THREE.Color();
  const rock = new THREE.Color('#6f6b60');
  const wet = new THREE.Color('#9c8358');
  for (let iz = 0; iz <= N; iz++) {
    for (let ix = 0; ix <= N; ix++) {
      const i = iz * (N + 1) + ix;
      const x = ix * TILE, z = iz * TILE;
      const h = terrainHeight(x, z);
      pos[i * 3] = x;
      pos[i * 3 + 1] = h;
      pos[i * 3 + 2] = z;
      uv[i * 2] = x / (TILE * 4);
      uv[i * 2 + 1] = z / (TILE * 4);

      c.copy(tileColorAt(ix, iz));
      // Soften tile borders by pulling in the four neighbours.
      c.multiplyScalar(0.62);
      for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const nb = tileColorAt(ix + dx, iz + dz);
        n.copy(nb);
        c.r += n.r * 0.095; c.g += n.g * 0.095; c.b += n.b * 0.095;
      }
      // Slope exposes rock; low sand turns damp.
      const hx = terrainHeight(x + 10, z) - terrainHeight(x - 10, z);
      const hz = terrainHeight(x, z + 10) - terrainHeight(x, z - 10);
      const slope = clamp(Math.hypot(hx, hz) / 14, 0, 1);
      c.lerp(rock, slope * 0.55);
      const t = tileAt(world, Math.min(world.size - 1, x), Math.min(world.size - 1, z));
      if (t === T.SAND) c.lerp(wet, clamp((1.1 - h) * 0.55, 0, 0.55));
      if (t === T.SHALLOW || t === T.DEEP) c.multiplyScalar(0.75);

      const f = 0.9 + hash2(ix, iz, world.seed + 3) * 0.2;
      const patch = 0.94 + Math.sin(x * 0.014 + Math.cos(z * 0.009) * 2.2) * 0.06;
      c.multiplyScalar(f * patch);
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
  }
  const idx = new Uint32Array(N * N * 6);
  let k = 0;
  for (let iz = 0; iz < N; iz++) {
    for (let ix = 0; ix < N; ix++) {
      const a = iz * (N + 1) + ix, b = a + 1, d = a + N + 1, e = d + 1;
      idx[k++] = a; idx[k++] = d; idx[k++] = b;
      idx[k++] = b; idx[k++] = d; idx[k++] = e;
    }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  geo.computeVertexNormals();
  const gtex = groundTexture(world.seed);
  gtex.repeat.set(1, 1);
  const bump = gtex.clone();
  bump.colorSpace = THREE.NoColorSpace;
  bump.needsUpdate = true;
  const gmat = new THREE.MeshStandardMaterial({
    vertexColors: true, map: gtex, bumpMap: softwareRaster ? null : bump, bumpScale: 1.1,
    roughness: 0.96, metalness: 0,
  });
  gmat.userData.ownMap = true;
  const mesh = new THREE.Mesh(geo, gmat);
  mesh.name = 'terrain';
  mesh.receiveShadow = true;
  worldGroup.add(mesh);
  terrain = mesh;

  const wgeo = new THREE.PlaneGeometry(30000, 30000);
  const wNormal = waterNormalTexture();
  wNormal.repeat.set(26, 26);
  const wmat = new THREE.MeshStandardMaterial({
    color: waterDay.clone(), transparent: true, opacity: 0.86,
    roughness: 0.16, metalness: 0.05, normalMap: wNormal,
    normalScale: new THREE.Vector2(0.55, 0.55),
    depthWrite: false, side: THREE.DoubleSide,
  });
  wmat.userData.ownMap = true;
  water = new THREE.Mesh(wgeo, wmat);
  water.rotation.x = -Math.PI / 2;
  water.position.y = 0.12;
  worldGroup.add(water);
}

// ---------------------------------------------------------------- camera
// On foot the camera sits at eye height and mouse movement looks around.
// Third person is used only while riding a mount.
function setupPointerLook() {
  let dragging = false, lx = 0;
  canvas.addEventListener('mousedown', (e) => {
    if (e.button !== 2 || !activeGame || !activeGame.player.riding) return;
    dragging = true; lx = e.clientX; orbitHold = 3;
  });
  window.addEventListener('mouseup', (e) => { if (e.button === 2) dragging = false; });
  window.addEventListener('mousemove', (e) => {
    if (pointerLocked) {
      if (!activeGame || !activeGame.player.riding) {
        camYaw -= (e.movementX || 0) * 0.0022;
        camPitch = clamp(camPitch - (e.movementY || 0) * 0.002, -0.9, 0.62);
      }
      return;
    }
    if (!dragging) return;
    orbitYaw += (e.clientX - lx) * 0.006;
    lx = e.clientX; orbitHold = 3;
  });
  canvas.addEventListener('wheel', (e) => {
    if (!activeGame || !activeGame.player.riding) return;
    e.preventDefault();
    camDist = clamp(camDist * (1 + Math.sign(e.deltaY) * 0.12), 240, 760);
    orbitHold = 2;
  }, { passive: false });
  document.addEventListener('pointerlockchange', () => {
    pointerLocked = document.pointerLockElement === canvas;
  });
}

function updateCamera(game, dt) {
  const p = game.player;
  const riding = p.riding;
  const first = !camStarted;
  const now = performance.now();
  if (!camStarted) {
    camYaw = p.dir;
    orbitYaw = -p.dir - Math.PI / 2;
    camStarted = true;
  }
  if ((riding || null) !== lastMount) {
    if (riding) {
      const R = (riding.def.radius || 24) * riding.scale;
      orbitYaw = -riding.dir - Math.PI / 2;
      camDist = clamp(340 + R * 2.4, 360, 660);
      orbitHold = 0;
    } else {
      camYaw = p.dir;
      camPitch = -0.12;
    }
    lastMount = riding || null;
  }
  fpMode = !riding;
  if (fpMode) {
    game.input.viewYaw = camYaw;
    if (pointerLocked) p.dir = camYaw;
    const bob = p.moving ? Math.sin(p.walkT * 2) * (p.sprinting ? 1.7 : 1.1) : 0;
    const sway = p.moving ? Math.cos(p.walkT) * 0.9 : 0;
    const hit = Math.max(0, p.hitFlash || 0) * 4;
    const eyeX = p.x + Math.cos(camYaw + Math.PI / 2) * sway + Math.sin(now * 0.045) * hit;
    const eyeY = groundY(p.x, p.y) + 40 + bob + Math.cos(now * 0.06) * hit;
    const eyeZ = p.y + Math.sin(camYaw + Math.PI / 2) * sway;
    camera.position.set(eyeX, eyeY, eyeZ);
    const cp = Math.cos(camPitch);
    camera.lookAt(
      eyeX + Math.cos(camYaw) * cp * 100,
      eyeY + Math.sin(camPitch) * 100,
      eyeZ + Math.sin(camYaw) * cp * 100,
    );
    if (p.moving) camera.rotateZ(Math.sin(p.walkT) * 0.004);
    const targetFov = p.sprinting ? 73 : 69;
    if (Math.abs(camera.fov - targetFov) > 0.05) {
      camera.fov += (targetFov - camera.fov) * 0.12;
      camera.updateProjectionMatrix();
    }
    // Locked: the centre of the screen is the aim point. Unlocked (panels,
    // building) the mouse cursor aims again, so UI work still targets ground.
    const aimX = pointerLocked ? window.innerWidth / 2 : game.input.mouse.x;
    const aimY = pointerLocked ? window.innerHeight / 2 : game.input.mouse.y;
    const aim = screenToWorld(aimX, aimY);
    if (aim) {
      game.input.mouseWorld.x = aim.x;
      game.input.mouseWorld.y = aim.y;
    } else {
      const d = 1600;
      game.input.mouseWorld.x = eyeX + Math.cos(camYaw) * d;
      game.input.mouseWorld.y = eyeZ + Math.sin(camYaw) * d;
    }
  } else {
    game.input.viewYaw = null;
    const c = riding;
    const R = (c.def.radius || 24) * c.scale;
    // Chase camera: settle in behind the mount unless the player is orbiting.
    orbitHold = Math.max(0, orbitHold - dt);
    if (orbitHold <= 0) {
      const want = -c.dir - Math.PI / 2;
      orbitYaw += normAngle(want - orbitYaw) * (1 - Math.exp(-2.2 * Math.min(dt, 0.05)));
    }
    const tx = c.x, tz = c.y;
    focus.x += (tx - focus.x) * (1 - Math.exp(-9 * Math.min(dt, 0.05)));
    focus.z += (tz - focus.z) * (1 - Math.exp(-9 * Math.min(dt, 0.05)));
    focus.y += (groundY(tx, tz) + R * 1.75 - focus.y) * (1 - Math.exp(-9 * Math.min(dt, 0.05)));
    const horiz = camDist * 0.95;
    const desired = new THREE.Vector3(
      focus.x + Math.sin(orbitYaw) * horiz,
      focus.y + camDist * 0.46,
      focus.z + Math.cos(orbitYaw) * horiz,
    );
    const floor = groundY(desired.x, desired.z) + 55;
    if (desired.y < floor) desired.y = floor;
    camera.position.lerp(desired, first ? 1 : 0.22);
    camera.lookAt(focus.x, focus.y + R * 0.35, focus.z);
    if (Math.abs(camera.fov - 60) > 0.05) {
      camera.fov += (60 - camera.fov) * 0.12;
      camera.updateProjectionMatrix();
    }
    const aim = screenToWorld(game.input.mouse.x, game.input.mouse.y);
    if (aim) {
      game.input.mouseWorld.x = aim.x;
      game.input.mouseWorld.y = aim.y;
    }
  }
  const gameEl = document.getElementById('game');
  if (gameEl) {
    gameEl.classList.toggle('fp', fpMode && !p.isDead);
    gameEl.classList.toggle('locked', pointerLocked);
    gameEl.classList.toggle('riding', !!riding);
  }
  updateViewModel(game, now);
}

// ---------------------------------------------------------------- world props
function instanced(geo, mat, count) {
  const m = new THREE.InstancedMesh(geo, mat, Math.max(1, count));
  m.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  m.frustumCulled = false;
  return m;
}

function buildNodes() {
  const parts = {
    tree: [
      { geo: new THREE.CylinderGeometry(1.9, 3.4, 32, 7).translate(0, 16, 0), color: '#5d4026', rough: 0.95 },
      { geo: new THREE.ConeGeometry(14.5, 30, 7).translate(0, 38, 0), color: '#2b5c34' },
      { geo: new THREE.ConeGeometry(11, 27, 7).translate(0, 55, 0), color: '#337041' },
      { geo: new THREE.ConeGeometry(7, 22, 7).translate(0, 70, 0), color: '#3d7c48' },
    ],
    rock: [
      { geo: new THREE.DodecahedronGeometry(13, 1).translate(0, 8, 0), color: '#7a786e', flat: true },
      { geo: new THREE.DodecahedronGeometry(6, 0).translate(9, 3.4, 5), color: '#6f6d63', flat: true },
      { geo: new THREE.DodecahedronGeometry(4.5, 0).translate(-8, 2.6, -4), color: '#838075', flat: true },
    ],
    bush: [
      { geo: new THREE.IcosahedronGeometry(11, 1).translate(0, 9, 0), color: '#2e6236' },
      { geo: new THREE.IcosahedronGeometry(7, 1).translate(7, 7, 4), color: '#397743' },
      { geo: new THREE.SphereGeometry(1.5, 6, 5).translate(6, 13, 5), color: '#a5383f' },
      { geo: new THREE.SphereGeometry(1.4, 6, 5).translate(-6, 11, 6), color: '#a5383f' },
    ],
    fiber: [
      { geo: new THREE.ConeGeometry(2.4, 22, 4).translate(0, 11, 0), color: '#7fa34f' },
      { geo: new THREE.ConeGeometry(2.1, 18, 4).translate(5, 9, 2), color: '#8cb35a' },
      { geo: new THREE.ConeGeometry(2.0, 16, 4).translate(-4, 8, -3), color: '#6f9444' },
    ],
  };
  for (const [kind, defs] of Object.entries(parts)) {
    const list = world.nodes.filter((n) => n.kind === kind);
    if (!list.length) continue;
    const meshes = defs.map((p) => {
      const mat = new THREE.MeshStandardMaterial({
        color: p.color, roughness: p.rough ?? 0.88, metalness: 0,
        flatShading: !!p.flat,
      });
      const mesh = instanced(p.geo, mat, list.length);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      worldGroup.add(mesh);
      return { mesh };
    });
    list.forEach((n, i) => {
      nodeViews.set(n.id, { n, kind, index: i, meshes, active: undefined, seed: n.seed });
    });
  }
  nodeTick = 0;
  for (const view of nodeViews.values()) writeNode(view, true);
}

function writeNode(view, active) {
  const n = view.n;
  const s = (0.78 + hash2(n.tx, n.ty, n.seed ? 3 : 4) * 0.5) * (active ? 1 : 0.001);
  const y = groundY(n.x, n.y);
  const rot = n.seed * Math.PI * 2;
  dummy.position.set(n.x, y, n.y);
  dummy.rotation.set(0, rot, 0);
  dummy.scale.set(s, s * (view.kind === 'rock' ? 0.8 : 1), s);
  dummy.updateMatrix();
  for (const m of view.meshes) {
    m.mesh.setMatrixAt(view.index, dummy.matrix);
    m.mesh.instanceMatrix.needsUpdate = true;
  }
  view.active = active;
}

function updateNodes(game) {
  nodeTick -= 1;
  if (nodeTick > 0) return;
  nodeTick = 30;
  for (const view of nodeViews.values()) {
    if (view.n.active !== view.active) writeNode(view, view.n.active);
  }
}

// ---------------------------------------------------------------- ground cover
function tuftGeometry(angle, offX, offZ, h) {
  const g = new THREE.ConeGeometry(1.5, h, 3, 1);
  g.translate(0, h / 2, 0);
  g.rotateZ(angle);
  g.translate(offX, 0, offZ);
  return g;
}

function buildScatter() {
  const rnd = (i, s) => hash2(i, s, world.seed + 91);
  const spots = [];
  const grassTarget = softwareRaster ? 650 : 1800;
  for (let i = 0; i < 5200 && spots.length < grassTarget; i++) {
    const x = rnd(i, 1) * world.size;
    const z = rnd(i, 2) * world.size;
    const t = tileAt(world, x, z);
    if (t !== T.GRASS && t !== T.FOREST) continue;
    const y = groundY(x, z);
    if (y < 1.1) continue;
    spots.push({ x, y, z, s: 0.6 + rnd(i, 3) * 1.1, r: rnd(i, 4) * Math.PI * 2 });
  }
  const bladeGeo = [
    tuftGeometry(0.18, 3, 0, 15),
    tuftGeometry(-0.15, -2.5, 2.5, 13),
    tuftGeometry(0.3, -1, -3, 11),
  ];
  const grassMats = ['#6f9a4a', '#7fa852', '#5f8a42'].map((c) =>
    new THREE.MeshStandardMaterial({ color: c, roughness: 0.95, side: THREE.DoubleSide }));
  const meshes = bladeGeo.map((geo, bi) => {
    const m = new THREE.InstancedMesh(geo, grassMats[bi], spots.length);
    m.frustumCulled = false;
    m.receiveShadow = true;
    worldGroup.add(m);
    return m;
  });
  spots.forEach((p, i) => {
    dummy.position.set(p.x, p.y, p.z);
    dummy.rotation.set(0, p.r, 0);
    dummy.scale.setScalar(p.s);
    dummy.updateMatrix();
    meshes.forEach((m) => m.setMatrixAt(i, dummy.matrix));
  });
  meshes.forEach((m) => { m.instanceMatrix.needsUpdate = true; });

  // Loose stones and tiny flowers break up the flat colour patches.
  const stoneGeo = new THREE.DodecahedronGeometry(2.2, 0);
  const stoneMat = new THREE.MeshStandardMaterial({ color: '#7d7a70', roughness: 0.95, flatShading: true });
  const stones = new THREE.InstancedMesh(stoneGeo, stoneMat, 260);
  stones.frustumCulled = false;
  stones.castShadow = true;
  stones.receiveShadow = true;
  worldGroup.add(stones);
  for (let i = 0; i < 260; i++) {
    const x = rnd(i + 9000, 5) * world.size;
    const z = rnd(i + 9000, 6) * world.size;
    const t = tileAt(world, x, z);
    if (t === T.DEEP || t === T.SHALLOW) { dummy.position.set(0, -500, 0); }
    else dummy.position.set(x, groundY(x, z) + 0.5, z);
    dummy.rotation.set(rnd(i, 7) * 3, rnd(i, 8) * 3, rnd(i, 9) * 3);
    dummy.scale.setScalar(0.35 + rnd(i, 10) * 0.7);
    dummy.updateMatrix();
    stones.setMatrixAt(i, dummy.matrix);
  }
  stones.instanceMatrix.needsUpdate = true;

  const flowerGeo = new THREE.SphereGeometry(1.4, 6, 5);
  const flowerMat = new THREE.MeshStandardMaterial({ color: '#e8d36a', roughness: 0.8 });
  const flowers = new THREE.InstancedMesh(flowerGeo, flowerMat, 220);
  flowers.frustumCulled = false;
  worldGroup.add(flowers);
  for (let i = 0; i < 220; i++) {
    const x = rnd(i + 14000, 11) * world.size;
    const z = rnd(i + 14000, 12) * world.size;
    const t = tileAt(world, x, z);
    if (t === T.GRASS || t === T.FOREST) dummy.position.set(x, groundY(x, z) + 6, z);
    else dummy.position.set(0, -500, 0);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(0.7 + rnd(i, 13) * 0.6);
    dummy.updateMatrix();
    flowers.setMatrixAt(i, dummy.matrix);
  }
  flowers.instanceMatrix.needsUpdate = true;
}

// ---------------------------------------------------------------- structures
function buildGhost() {
  const geo = new THREE.BoxGeometry(1, 1, 1);
  ghostMat = new THREE.MeshBasicMaterial({
    color: 0x7ff0b0, transparent: true, opacity: 0.35, depthWrite: false,
  });
  ghostView = new THREE.Mesh(geo, ghostMat);
  ghostView.visible = false;
  worldGroup.add(ghostView);
}

function makeStructureView(s) {
  const g = new THREE.Group();
  let light = null, flame = null;
  if (s.type === 'campfire') {
    const stoneGeo = new THREE.DodecahedronGeometry(4.5, 0);
    const stoneMat = new THREE.MeshStandardMaterial({ color: '#76736a', roughness: 0.95, flatShading: true });
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2;
      const st = new THREE.Mesh(stoneGeo, stoneMat);
      st.position.set(Math.cos(a) * 13, 3, Math.sin(a) * 13);
      st.scale.set(1, 0.8, 1);
      g.add(st);
    }
    const logGeo = new THREE.CylinderGeometry(2.4, 2.4, 22, 5);
    const logMat = new THREE.MeshStandardMaterial({ color: '#4d301c', roughness: 0.9 });
    for (let i = 0; i < 3; i++) {
      const log = new THREE.Mesh(logGeo, logMat);
      log.rotation.z = Math.PI / 2;
      log.rotation.y = (i / 3) * Math.PI;
      log.position.y = 3;
      g.add(log);
    }
    flame = new THREE.Mesh(
      new THREE.ConeGeometry(6, 22, 7),
      new THREE.MeshBasicMaterial({ color: '#ffa53d', transparent: true, opacity: 0.85, depthWrite: false }),
    );
    flame.position.y = 14;
    g.add(flame);
    const core = new THREE.Mesh(
      new THREE.ConeGeometry(3, 15, 6),
      new THREE.MeshBasicMaterial({ color: '#fff0b0', transparent: true, opacity: 0.95, depthWrite: false }),
    );
    core.position.y = 11;
    flame.userData.core = core;
    g.add(core);
    const glow = new THREE.Sprite(new THREE.SpriteMaterial({
      map: sparkTexture(), color: '#ffb066', transparent: true, opacity: 0.5,
      depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false,
    }));
    glow.scale.set(70, 70, 1);
    glow.position.y = 16;
    g.add(glow);
    light = new THREE.PointLight(0xffa24a, 1.8, 460, 2);
    light.position.y = 26;
    g.add(light);
  } else if (s.type === 'wall_wood') {
    const mat = new THREE.MeshStandardMaterial({ color: '#8a6038', roughness: 0.85 });
    const wall = new THREE.Mesh(new THREE.BoxGeometry(44, 56, 9), mat);
    wall.position.y = 28;
    g.add(wall);
    const postMat = new THREE.MeshStandardMaterial({ color: '#63401f', roughness: 0.9 });
    for (const x of [-19, 19]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(6, 62, 12), postMat);
      post.position.set(x, 31, 0);
      g.add(post);
    }
  } else {
    const mat = new THREE.MeshStandardMaterial({ color: '#b69361', roughness: 0.9 });
    const base = new THREE.Mesh(new THREE.BoxGeometry(46, 6, 46), mat);
    base.position.y = 3;
    g.add(base);
    const edge = new THREE.MeshStandardMaterial({ color: '#7d5c35', roughness: 0.92 });
    for (const [x, z] of [[-20, -20], [20, -20], [-20, 20], [20, 20]]) {
      const post = new THREE.Mesh(new THREE.BoxGeometry(6, 9, 6), edge);
      post.position.set(x, 7.5, z);
      g.add(post);
    }
  }
  g.traverse((o) => {
    if (o.isMesh) { o.castShadow = true; o.receiveShadow = true; }
  });
  g.position.set(s.x, groundY(s.x, s.y), s.y);
  worldGroup.add(g);
  return { s, g, light, flame, seed: Math.random() * 10 };
}

function updateStructures(game) {
  const seen = new Set();
  for (const s of game.world.structures) {
    seen.add(s);
    if (!structureViews.has(s)) structureViews.set(s, makeStructureView(s));
  }
  for (const [s, v] of structureViews) {
    if (seen.has(s)) continue;
    worldGroup.remove(v.g);
    disposeGroup(v.g);
    structureViews.delete(s);
  }
  const time = game.totalTime || 0;
  for (const v of structureViews.values()) {
    if (v.flame) {
      v.flame.scale.y = 0.8 + Math.sin(time * 13 + v.seed) * 0.22;
      v.flame.scale.x = 0.9 + Math.sin(time * 9 + v.seed) * 0.12;
      const core = v.flame.userData.core;
      if (core) {
        core.scale.y = 0.85 + Math.sin(time * 17 + v.seed * 2) * 0.25;
        core.scale.x = 0.9 + Math.sin(time * 11 + v.seed) * 0.15;
      }
    }
    if (v.light) v.light.intensity *= 0.94 + Math.sin(time * 17 + v.seed) * 0.06;
  }
}

function updateGhost(game) {
  const b = game.build;
  if (!b || !b.active || !ghostView) { if (ghostView) ghostView.visible = false; return; }
  const g = b.ghost;
  ghostView.visible = true;
  ghostView.position.set(g.x, groundY(g.x, g.y) + 3, g.y);
  const tall = b.selected === 'wall_wood';
  ghostView.scale.set(tall ? 44 : 46, tall ? 56 : 8, tall ? 9 : 46);
  ghostView.position.y = groundY(g.x, g.y) + (tall ? 28 : 4);
  ghostMat.color.set(g.valid ? 0x7ff0b0 : 0xe46b6b);
  ghostMat.opacity = 0.28 + Math.sin((game.totalTime || 0) * 6) * 0.07;
}

// ---------------------------------------------------------------- creatures
function barMesh(color, opacity = 1) {
  return new THREE.Mesh(
    new THREE.PlaneGeometry(1, 1),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthTest: false, depthWrite: false }),
  );
}

function createBars(R) {
  const root = new THREE.Group();
  const W = Math.max(38, R * 2.2);
  const rows = {};
  const defs = [['hp', '#e46b6b'], ['torpor', '#b48cff'], ['tame', '#8de0a8']];
  defs.forEach(([key, color], i) => {
    const bg = barMesh('#000000', 0.55);
    bg.scale.set(W, 4.2, 1);
    bg.position.set(0, -i * 5.2, 0);
    const fill = barMesh(color, 1);
    fill.scale.set(W, 4.2, 1);
    fill.position.set(0, -i * 5.2, 0.4);
    fill.renderOrder = 2;
    bg.renderOrder = 1;
    root.add(bg, fill);
    rows[key] = { bg, fill, W };
  });
  root.visible = false;
  scene.add(root);
  return { root, rows };
}

function setBar(row, frac, visible) {
  row.bg.visible = visible;
  row.fill.visible = visible;
  if (!visible) return;
  const f = clamp(frac, 0, 1);
  row.fill.scale.x = Math.max(0.001, row.W * f);
  row.fill.position.x = -row.W / 2 + (row.W * f) / 2;
}

function textTexture(text, color = '#e6f2ea') {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 96;
  const g = cv.getContext('2d');
  g.font = 'bold 40px system-ui, sans-serif';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.lineWidth = 9;
  g.strokeStyle = 'rgba(0,0,0,0.8)';
  g.strokeText(text, 256, 50);
  g.fillStyle = color;
  g.fillText(text, 256, 50);
  const tex = new THREE.CanvasTexture(cv);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.userData.ownMap = true;
  return tex;
}

function makeLabel(text, color) {
  const mat = new THREE.SpriteMaterial({ map: textTexture(text, color), transparent: true, depthTest: false });
  const sp = new THREE.Sprite(mat);
  sp.scale.set(150, 28, 1);
  sp.renderOrder = 5;
  scene.add(sp);
  return sp;
}

function limb(len, r, mat) {
  const pivot = new THREE.Group();
  const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.12, len, 5), mat);
  m.position.y = -len / 2;
  pivot.add(m);
  return pivot;
}

function mergeMeshes(meshes, material) {
  const chunks = [];
  let total = 0;
  for (const m of meshes) {
    m.updateMatrix();
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    g.applyMatrix4(m.matrix);
    chunks.push(g);
    total += g.attributes.position.count;
  }
  const pos = new Float32Array(total * 3);
  const nor = new Float32Array(total * 3);
  let o = 0;
  for (const g of chunks) {
    pos.set(g.attributes.position.array, o * 3);
    nor.set(g.attributes.normal.array, o * 3);
    o += g.attributes.position.count;
    g.dispose();
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  geo.computeBoundingSphere();
  for (const m of meshes) {
    m.removeFromParent();
    m.geometry.dispose();
  }
  return new THREE.Mesh(geo, material);
}

function legChain(len, r, mat, footMat, footLen, back = false) {
  const pivot = new THREE.Group();
  const upper = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.25, r * 0.85, len * 0.56, 7), mat);
  upper.position.y = -len * 0.28;
  pivot.add(upper);
  const knee = new THREE.Group();
  knee.position.y = -len * 0.56;
  pivot.add(knee);
  const lower = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.78, r * 0.95, len * 0.44, 6), mat);
  lower.position.y = -len * 0.22;
  knee.add(lower);
  const footParts = [];
  const foot = new THREE.Mesh(new THREE.BoxGeometry(footLen, r * 0.7, r * 1.5), footMat);
  foot.position.set(back ? -footLen * 0.15 : footLen * 0.22, -len * 0.46, 0);
  footParts.push(foot);
  for (let i = 0; i < 3; i++) {
    const claw = new THREE.Mesh(new THREE.ConeGeometry(r * 0.22, r * 0.7, 4), footMat);
    claw.rotation.z = -Math.PI / 2;
    claw.position.set(footLen * 0.6, -len * 0.47, (i - 1) * r * 0.45);
    footParts.push(claw);
  }
  knee.add(mergeMeshes(footParts, footMat));
  pivot.userData.knee = knee;
  return pivot;
}

function buildCreatureModel(def) {
  const R = def.radius;
  const root = new THREE.Group();
  const bodyMat = new THREE.MeshStandardMaterial({ color: def.body, roughness: 0.82, metalness: 0, flatShading: false });
  const bellyMat = new THREE.MeshStandardMaterial({ color: def.belly, roughness: 0.9 });
  const accentMat = new THREE.MeshStandardMaterial({ color: def.accent, roughness: 0.7 });
  const darkMat = new THREE.MeshStandardMaterial({ color: '#171512', roughness: 0.35 });
  const clawMat = new THREE.MeshStandardMaterial({ color: '#2b251d', roughness: 0.55 });
  const glintMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const biped = !!def.biped;
  const bodyY = biped ? R * 2.0 : R * 1.5;
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), bodyMat);
  body.position.y = bodyY;
  body.scale.set(biped ? R * 1.18 : R * 1.8, biped ? R * 0.9 : R * 0.88, biped ? R * 1.0 : R * 1.06);
  if (biped) body.rotation.z = -0.14;
  root.add(body);

  // Chest / hip masses break the single-ellipsoid look.
  const chest = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), bodyMat);
  chest.position.set(biped ? R * 0.55 : R * 0.95, bodyY + R * 0.04, 0);
  chest.scale.set(R * 0.78, R * 0.8, R * 0.9);
  root.add(chest);
  const hips = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 10), bodyMat);
  hips.position.set(biped ? -R * 0.45 : -R * 0.85, bodyY - R * 0.02, 0);
  hips.scale.set(R * 0.82, R * 0.78, R * 0.92);
  root.add(hips);

  const belly = new THREE.Mesh(new THREE.SphereGeometry(1, 14, 9), bellyMat);
  belly.position.set(R * 0.05, bodyY - R * 0.34, 0);
  belly.scale.set(biped ? R * 0.95 : R * 1.5, R * 0.55, biped ? R * 0.88 : R * 0.94);
  root.add(belly);

  const headX = biped ? R * 1.3 : R * 1.72;
  const headY = bodyY + (biped ? R * 0.62 : R * 0.18);
  if (!biped) {
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.34, R * 0.5, R * 0.9, 9), bodyMat);
    neck.position.set(R * 1.18, bodyY + R * 0.16, 0);
    neck.rotation.z = Math.PI / 2 - 0.35;
    root.add(neck);
  }
  const head = new THREE.Mesh(new THREE.SphereGeometry(R * 0.5, 14, 10), bodyMat);
  head.position.set(headX, headY, 0);
  head.scale.set(1.3, 0.95, 0.9);
  root.add(head);
  const snout = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.24, R * 0.34, R * 0.62, 6), bodyMat);
  snout.rotation.z = -Math.PI / 2;
  snout.position.set(headX + R * 0.52, headY - R * 0.1, 0);
  root.add(snout);
  const jaw = new THREE.Mesh(new THREE.BoxGeometry(R * 0.6, R * 0.14, R * 0.38), darkMat);
  jaw.position.set(headX + R * 0.42, headY - R * 0.28, 0);
  root.add(jaw);
  const brow = new THREE.Mesh(new THREE.BoxGeometry(R * 0.3, R * 0.1, R * 0.55), accentMat);
  brow.position.set(headX + R * 0.1, headY + R * 0.33, 0);
  root.add(brow);
  for (const z of [-1, 1]) {
    const socket = new THREE.Mesh(new THREE.SphereGeometry(R * 0.13, 8, 6), accentMat);
    socket.position.set(headX + R * 0.12, headY + R * 0.18, z * R * 0.3);
    root.add(socket);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(R * 0.085, 8, 6), darkMat);
    eye.position.set(headX + R * 0.2, headY + R * 0.2, z * R * 0.33);
    root.add(eye);
    const glint = new THREE.Mesh(new THREE.SphereGeometry(R * 0.026, 5, 4), glintMat);
    glint.position.set(headX + R * 0.26, headY + R * 0.24, z * R * 0.36);
    root.add(glint);
  }

  if (def.horns) {
    for (let i = 0; i < def.horns; i++) {
      const side = i === 0 ? 0 : (i % 2 ? 1 : -1);
      const horn = new THREE.Mesh(new THREE.ConeGeometry(R * 0.11, R * (side ? 0.85 : 0.5), 6), accentMat);
      horn.rotation.z = -Math.PI / 2.6;
      horn.position.set(headX + R * (side ? 0.45 : 0.55), headY + R * (side ? 0.15 : 0.42), side * R * 0.3);
      root.add(horn);
    }
  }
  if (def.plates) {
    for (let i = 0; i < 7; i++) {
      const s = Math.sin((i / 6) * Math.PI);
      const plate = new THREE.Mesh(new THREE.ConeGeometry(R * 0.16, R * (0.26 + s * 0.55), 4), accentMat);
      plate.position.set((i - 3) * R * 0.4, bodyY + R * 0.78, (i % 2 ? 1 : -1) * R * 0.12);
      plate.rotation.z = (i % 2 ? 1 : -1) * 0.14;
      root.add(plate);
    }
  }

  const tailPivot = new THREE.Group();
  tailPivot.position.set(-R * 1.15, bodyY - R * 0.06, 0);
  const tailLen = R * 1.35 * (def.tail || 0.8);
  const tail = new THREE.Mesh(new THREE.CylinderGeometry(R * 0.06, R * 0.3, tailLen * 0.7, 7), bodyMat);
  tail.rotation.z = Math.PI / 2;
  tail.position.x = -tailLen * 0.35;
  const tail2 = new THREE.Mesh(new THREE.ConeGeometry(R * 0.12, tailLen * 0.5, 6), bodyMat);
  tail2.rotation.z = Math.PI / 2;
  tail2.position.x = -tailLen * 0.82;
  tailPivot.add(mergeMeshes([tail2, tail], bodyMat));
  root.add(tailPivot);

  const legs = [];
  const legR = R * 0.15;
  const hipY = biped ? R * 1.72 : R * 1.32;
  const legLen = hipY;
  if (biped) {
    for (const z of [-R * 0.42, R * 0.42]) {
      const p = legChain(legLen, legR * 1.15, bodyMat, clawMat, R * 0.5, z < 0);
      p.position.set(-R * 0.1, hipY, z);
      root.add(p);
      legs.push(p);
    }
    for (const z of [-1, 1]) {
      const arm = legChain(R * 0.72, R * 0.09, bodyMat, clawMat, R * 0.3);
      arm.position.set(R * 0.6, bodyY - R * 0.1, z * R * 0.58);
      arm.rotation.z = -0.55;
      root.add(arm);
      legs.push(arm);
    }
  } else {
    for (const x of [-R * 0.78, R * 0.82]) {
      for (const z of [-R * 0.5, R * 0.5]) {
        const p = legChain(legLen, legR, bodyMat, clawMat, R * 0.42, x < 0);
        p.position.set(x, hipY, z);
        root.add(p);
        legs.push(p);
      }
    }
  }

  // Subtle coat markings.
  for (let i = 0; i < 3; i++) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(R * 0.12, R * 0.62, R * 0.12), accentMat);
    band.position.set((i - 1) * R * 0.5, bodyY + R * 0.52, R * (i % 2 ? 0.28 : -0.28));
    band.rotation.x = 0.18;
    root.add(band);
  }

  // Bake the static body into one mesh per material; only limbs and tail move.
  const animated = new Set([tailPivot, ...legs]);
  const buckets = new Map();
  for (const child of [...root.children]) {
    if (!child.isMesh || animated.has(child)) continue;
    if (!buckets.has(child.material)) buckets.set(child.material, []);
    buckets.get(child.material).push(child);
  }
  for (const [mat, list] of buckets) {
    if (list.length > 1) root.add(mergeMeshes(list, mat));
  }

  const ring = new THREE.Mesh(
    new THREE.RingGeometry(R * 1.15, R * 1.5, 22),
    new THREE.MeshBasicMaterial({ color: 0x7ff0b0, transparent: true, opacity: 0.55, side: THREE.DoubleSide }),
  );
  ring.rotation.x = -Math.PI / 2;
  ring.position.y = 0.25;
  ring.visible = false;
  root.add(ring);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(R * 1.35, 16),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.18, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.06;
  root.add(shadow);

  root.traverse((o) => { if (o.isMesh && o !== ring && o !== shadow) { o.castShadow = true; o.receiveShadow = true; } });
  root.userData = { legs, tailPivot, body, head, ring, R, shadow, bodyY, headY };
  return root;
}

function makeCreatureView(c) {
  const root = buildCreatureModel(c.def);
  root.scale.setScalar(c.scale);
  worldGroup.add(root);
  const bars = createBars(c.def.radius);
  const label = makeLabel(c.name || c.def.name, '#dff7e8');
  label.visible = false;
  return { root, bars, label, labelText: '', baseScale: c.def.scale };
}

function updateCreatureView(c, v, dt, time) {
  const u = v.root.userData;
  const knocked = c.tameState === 'knocked' || c.dead;
  v.root.position.set(c.x, groundY(c.x, c.y) + (knocked ? u.R * c.scale * 0.55 : 0), c.y);
  v.root.rotation.y = -c.dir;
  v.root.rotation.z = knocked ? Math.PI / 2 : 0;
  if (Math.abs(v.root.scale.x - c.scale) > 0.001) v.root.scale.setScalar(c.scale);

  const moving = Math.abs(c.vx) + Math.abs(c.vy) > 25 && !knocked;
  const phase = c.walkT * 2.4;
  u.legs.forEach((leg, i) => {
    const swing = moving ? Math.sin(phase + i * Math.PI * 0.5) * 0.55 : 0;
    leg.rotation.x = swing;
    if (leg.userData.knee) leg.userData.knee.rotation.x = Math.max(0, -swing) * 0.7;
  });
  u.tailPivot.rotation.y = Math.sin(time * 1.6 + c.id) * (moving ? 0.28 : 0.12);
  u.ring.visible = !!c.tamed && !c.dead;

  // Status bars, drawn as billboards above the model.
  const R = u.R * c.scale;
  const showHp = c.hp < c.hpMax || c.tamed;
  const showTame = !c.tamed && c.tameProgress > 0;
  v.bars.root.visible = !c.dead && (showHp || showTame || knocked);
  if (v.bars.root.visible) {
    v.bars.root.position.set(c.x, groundY(c.x, c.y) + R * 3.25 + 12, c.y);
    v.bars.root.quaternion.copy(camera.quaternion);
    v.bars.root.scale.setScalar(c.scale);
    setBar(v.bars.rows.hp, c.hp / c.hpMax, showHp);
    const showTorpor = knocked || (showTame && c.def.taming === 'knockout');
    setBar(v.bars.rows.torpor, c.torpor / c.torporMax, showTorpor);
    setBar(v.bars.rows.tame, c.tameProgress / 100, showTame);
    v.bars.rows.hp.fill.material.color.set(c.tamed ? 0x6fdc9b : 0xe46b6b);
  }

  if (c.tamed && !c.dead) {
    const tag = (c.name || c.def.name) + (c.juvenile ? ' (juv.)' : '') +
      (c.ridden ? ' · ridden' : c.mode === 'guard' ? ' · guard' : c.mode === 'gather' ? ' · gather' : '');
    if (tag !== v.labelText) {
      v.labelText = tag;
      const old = v.label.material.map;
      v.label.material.map = textTexture(tag, '#cdeedd');
      v.label.material.needsUpdate = true;
      if (old) old.dispose();
    }
    v.label.visible = true;
    v.label.position.set(c.x, groundY(c.x, c.y) + R * 3.25 + 34, c.y);
    v.label.scale.set(Math.min(210, 26 + tag.length * 7), 30, 1);
  } else {
    v.label.visible = false;
  }
}

function updateCreatures(game, dt) {
  const seen = new Set();
  const time = game.totalTime || 0;
  for (const c of game.creatures) {
    seen.add(c);
    let v = creatureViews.get(c);
    if (!v) { v = makeCreatureView(c); creatureViews.set(c, v); }
    updateCreatureView(c, v, dt, time);
  }
  for (const [c, v] of creatureViews) {
    if (seen.has(c)) continue;
    worldGroup.remove(v.root);
    disposeGroup(v.root);
    scene.remove(v.bars.root);
    disposeGroup(v.bars.root);
    scene.remove(v.label);
    if (v.label.material.map) v.label.material.map.dispose();
    v.label.material.dispose();
    creatureViews.delete(c);
  }
}

// ---------------------------------------------------------------- player
function buildPlayer() {
  const root = new THREE.Group();
  const skin = new THREE.MeshStandardMaterial({ color: '#d9a06a', roughness: 0.72 });
  const shirt = new THREE.MeshStandardMaterial({ color: '#2f6f62', roughness: 0.88 });
  const vest = new THREE.MeshStandardMaterial({ color: '#27483f', roughness: 0.92 });
  const pants = new THREE.MeshStandardMaterial({ color: '#384a5a', roughness: 0.9 });
  const hair = new THREE.MeshStandardMaterial({ color: '#3a2a20', roughness: 0.95 });
  const boot = new THREE.MeshStandardMaterial({ color: '#3a2a1c', roughness: 0.8 });
  const leather = new THREE.MeshStandardMaterial({ color: '#6b4a2c', roughness: 0.85 });
  const dark = new THREE.MeshStandardMaterial({ color: '#1d1814', roughness: 0.4 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(6.4, 8.2, 18, 9), shirt);
  torso.position.y = 22;
  root.add(torso);
  const chest = new THREE.Mesh(new THREE.BoxGeometry(7, 11, 13), vest);
  chest.position.set(0.6, 24.5, 0);
  root.add(chest);
  const belt = new THREE.Mesh(new THREE.CylinderGeometry(8.3, 8.3, 3, 9), leather);
  belt.position.y = 15;
  root.add(belt);
  const pack = new THREE.Mesh(new THREE.BoxGeometry(7, 12, 10), leather);
  pack.position.set(-6.6, 25, 0);
  root.add(pack);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(2.2, 2.6, 3, 7), skin);
  neck.position.y = 33;
  root.add(neck);
  const head = new THREE.Mesh(new THREE.SphereGeometry(6.1, 14, 10), skin);
  head.position.y = 38;
  head.scale.set(0.95, 1.05, 0.92);
  root.add(head);
  const nose = new THREE.Mesh(new THREE.ConeGeometry(1.1, 2.6, 5), skin);
  nose.rotation.z = -Math.PI / 2;
  nose.position.set(5.6, 38, 0);
  root.add(nose);
  for (const z of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(1.3, 6, 5), skin);
    ear.position.set(-0.4, 38.4, z * 5.2);
    ear.scale.set(0.6, 1, 0.5);
    root.add(ear);
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.62, 6, 5), dark);
    eye.position.set(5.15, 39.2, z * 2.15);
    root.add(eye);
  }
  const cap = new THREE.Mesh(new THREE.SphereGeometry(6.25, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), hair);
  cap.position.y = 38.5;
  root.add(cap);
  const fringe = new THREE.Mesh(new THREE.BoxGeometry(5.6, 1.6, 7.5), hair);
  fringe.position.set(2.7, 41.8, 0);
  root.add(fringe);

  const legs = [];
  for (const z of [-4, 4]) {
    const p = legChain(14, 2.9, pants, boot, 4);
    p.position.set(0, 14, z);
    root.add(p);
    legs.push(p);
  }
  const arms = [];
  for (const z of [-8.4, 8.4]) {
    const p = legChain(13, 2.3, shirt, skin, 2.6);
    p.position.set(0, 29, z);
    p.rotation.z = z < 0 ? 0.1 : -0.1;
    root.add(p);
    arms.push(p);
  }
  const hand = new THREE.Mesh(new THREE.SphereGeometry(2.4, 7, 5), skin);
  hand.position.y = -13;
  arms[0].add(hand);

  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(12, 18),
    new THREE.MeshBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.22, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.06;
  root.add(shadow);

  root.traverse((o) => { if (o.isMesh && o !== shadow) { o.castShadow = true; o.receiveShadow = true; } });
  worldGroup.add(root);
  playerView = { root, legs, arms, torso, head, shadow };
}

// ------------------------------------------------------------ view model
// First-person hands and held tool, drawn on top of the world so the camera
// never clips through them.
function vmMaterial(color, extra = {}) {
  return new THREE.MeshStandardMaterial({
    color, roughness: 0.78, metalness: 0.06,
    depthTest: false, depthWrite: false, ...extra,
  });
}

function buildViewTool(id) {
  const g = new THREE.Group();
  const wood = vmMaterial('#8a6136');
  const stone = vmMaterial('#8d9390', { roughness: 0.95 });
  const metal = vmMaterial('#b9c2c8', { roughness: 0.35, metalness: 0.7 });
  const flint = vmMaterial('#6f6a5b', { roughness: 0.9 });
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => {
    const m = new THREE.Mesh(geo, mat);
    m.position.set(x, y, z);
    m.rotation.set(rx, ry, rz);
    m.frustumCulled = false;
    g.add(m);
    return m;
  };
  const handle = (len, r) => add(new THREE.CylinderGeometry(r * 0.82, r, len, 7), wood, 0, 0, -len / 2, Math.PI / 2);
  if (/pickaxe/.test(id)) {
    handle(30, 0.85);
    const head = add(new THREE.BoxGeometry(2.4, 15, 2.4), stone, 0, 0.25, -29);
    head.rotation.x = Math.PI / 2;
    head.rotation.z = 0.16;
    add(new THREE.ConeGeometry(1.1, 6, 5), stone, 0, 0, -35, Math.PI / 2);
  } else if (/hatchet/.test(id)) {
    handle(27, 0.85);
    const head = add(new THREE.BoxGeometry(2.8, 11, 8), stone, 0, 0.6, -26);
    head.rotation.y = 0.12;
    add(new THREE.BoxGeometry(1, 10, 1.4), stone, 0, 0.2, -31);
  } else if (id === 'spear') {
    handle(38, 0.65);
    add(new THREE.ConeGeometry(1.3, 7, 5), flint, 0, 0, -40, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.9, 0.9, 1.4, 6), wood, 0, 0, -35, Math.PI / 2);
  } else if (id === 'bow') {
    const bow = add(new THREE.TorusGeometry(13, 0.95, 5, 18, Math.PI * 1.12), wood, 0, 0, -27);
    bow.rotation.set(0, 0, Math.PI * 0.44);
    add(new THREE.CylinderGeometry(0.35, 0.35, 50, 4), vmMaterial('#d9d4c0'), 0, 0, -28, 0, 0, Math.PI / 2);
    add(new THREE.CylinderGeometry(0.28, 0.3, 22, 4), metal, 0, 0, -33, Math.PI / 2);
  } else if (id === 'torch') {
    handle(18, 0.9);
    const flame = add(new THREE.ConeGeometry(2.4, 8, 7), new THREE.MeshBasicMaterial({
      color: '#ffb347', depthTest: false, depthWrite: false, transparent: true, opacity: 0.95,
    }), 0, 0, -20, Math.PI / 2);
    flame.frustumCulled = false;
    add(new THREE.SphereGeometry(2.2, 7, 5), new THREE.MeshBasicMaterial({
      color: '#ffe6a0', depthTest: false, depthWrite: false,
    }), 0, 0, -20);
  } else if (id === 'stone_club' || id === 'wooden_club') {
    handle(26, 1.1);
    add(new THREE.SphereGeometry(3, 7, 5), stone, 0, 0, -27);
  }
  return g;
}

function buildViewModel() {
  viewModel = new THREE.Group();
  viewModel.name = 'viewmodel';
  viewModel.renderOrder = 900;
  viewModel.frustumCulled = false;
  const skin = vmMaterial('#c58f63');
  const shirt = vmMaterial('#6c7f58');
  const arm = new THREE.Mesh(new THREE.BoxGeometry(4.4, 17, 4.4), shirt);
  arm.position.set(11, -14, -11);
  arm.rotation.set(-0.95, 0, -0.2);
  arm.renderOrder = 900;
  arm.frustumCulled = false;
  viewModel.add(arm);
  const fore = new THREE.Mesh(new THREE.BoxGeometry(3.8, 10, 3.8), skin);
  fore.position.set(10.6, -9.4, -20);
  fore.rotation.set(-0.25, 0, -0.08);
  fore.renderOrder = 901;
  fore.frustumCulled = false;
  viewModel.add(fore);
  const left = new THREE.Mesh(new THREE.BoxGeometry(4.0, 15, 4.0), shirt);
  left.position.set(-10.8, -15, -14);
  left.rotation.set(-0.9, 0, 0.18);
  left.renderOrder = 900;
  left.frustumCulled = false;
  viewModel.add(left);
  const fist = new THREE.Mesh(new THREE.SphereGeometry(2.6, 8, 6), skin);
  fist.position.set(-9.4, -9.6, -20.6);
  fist.renderOrder = 901;
  fist.frustumCulled = false;
  viewModel.add(fist);
  viewHand = new THREE.Group();
  viewHand.position.set(9.2, -7.2, -22.5);
  viewHand.renderOrder = 902;
  viewHand.frustumCulled = false;
  // The gripping hand is always there, even with an empty hotbar slot.
  const grip = new THREE.Mesh(new THREE.SphereGeometry(2.7, 8, 6), skin);
  grip.position.set(0.2, -0.4, -0.6);
  grip.renderOrder = 902;
  grip.frustumCulled = false;
  viewHand.add(grip);
  viewModel.add(viewHand);
  camera.add(viewModel);
  vmTorchLight = new THREE.PointLight('#ffb066', 0, 240, 2);
  vmTorchLight.position.set(9, -8, -26);
  camera.add(vmTorchLight);
  viewModel.visible = false;
}

function updateViewModel(game, now) {
  if (!viewModel) return;
  const p = game.player;
  const id = (p.hotbar && p.hotbar[p.selected]) || '';
  if (id !== viewToolId) {
    if (viewTool) { viewHand.remove(viewTool); disposeGroup(viewTool); }
    viewTool = buildViewTool(id);
    viewToolId = id;
    viewHand.add(viewTool);
  }
  const show = fpMode && !p.isDead;
  viewModel.visible = show;
  if (!show) return;
  const swing = p.swingT > 0 ? Math.sin((1 - p.swingT / 0.22) * Math.PI) : 0;
  const walk = p.moving ? Math.sin(p.walkT * 2) : 0;
  viewModel.position.set(walk * 0.45 + Math.sin(now * 0.0016) * 0.16, -0.5 + Math.abs(walk) * 0.35 + Math.cos(now * 0.0012) * 0.1, 0);
  viewHand.rotation.set(-0.12 - swing * 1.05, -0.08 + swing * 0.18, -swing * 0.35);
  viewHand.position.set(9.2 - swing * 2, -7.2 + swing * 2.5, -22.5 + swing * 3);
  const torchGlow = id === 'torch' ? 0.85 + Math.sin(now * 0.012) * 0.1 : 0;
  if (vmTorchLight) vmTorchLight.intensity = torchGlow;
}
function updatePlayerMesh(game) {
  if (!playerView) return;
  const p = game.player;
  const root = playerView.root;
  if (p.riding) {
    const c = p.riding;
    const R = (c.def.radius || 24) * c.scale;
    const seat = R * (c.def.biped ? 2.3 : 1.92);
    root.visible = !p.isDead;
    root.position.set(c.x, groundY(c.x, c.y) + seat, c.y);
    root.rotation.y = -c.dir;
    playerView.shadow.visible = false;
    playerView.legs[0].rotation.x = 1.32;
    playerView.legs[1].rotation.x = 1.32;
    playerView.legs[0].rotation.z = 0.24;
    playerView.legs[1].rotation.z = -0.24;
    playerView.arms[0].rotation.x = -0.62;
    playerView.arms[1].rotation.x = -0.62;
    playerView.torso.position.y = 22;
    playerView.head.position.y = 38;
    return;
  }
  root.visible = !fpMode && !p.isDead;
  root.position.set(p.x, groundY(p.x, p.y), p.y);
  root.rotation.y = -p.dir;
  playerView.shadow.visible = true;
  playerView.legs[0].rotation.z = 0;
  playerView.legs[1].rotation.z = 0;
  const sw = p.moving ? Math.sin(p.walkT * 2) * 0.55 : 0;
  playerView.legs[0].rotation.x = sw;
  playerView.legs[1].rotation.x = -sw;
  playerView.arms[1].rotation.x = sw * 0.8;
  playerView.arms[0].rotation.x = -sw * 0.8;
  if (p.swingT > 0) playerView.arms[0].rotation.x = -1.9 * (p.swingT / 0.22);
  playerView.torso.position.y = 22 + (p.moving ? Math.abs(Math.sin(p.walkT * 2)) * 1.2 : 0);
  playerView.head.position.y = 38 + (p.moving ? Math.abs(Math.sin(p.walkT * 2)) * 1.2 : 0);
}


export function screenToWorld(clientX, clientY) {
  if (!camera || !world) return null;
  const w = window.innerWidth, h = window.innerHeight;
  const ndc = new THREE.Vector2((clientX / w) * 2 - 1, -(clientY / h) * 2 + 1);
  camera.updateMatrixWorld();
  raycaster.setFromCamera(ndc, camera);
  const o = raycaster.ray.origin, d = raycaster.ray.direction;
  // March the screen ray until it dips under the island surface.
  let prev = 20;
  for (let dist = 40; dist < 4000; dist += 30) {
    const x = o.x + d.x * dist, y = o.y + d.y * dist, z = o.z + d.z * dist;
    if (y <= groundY(x, z)) {
      let lo = prev, hi = dist;
      for (let i = 0; i < 7; i++) {
        const mid = (lo + hi) / 2;
        const mx = o.x + d.x * mid, my = o.y + d.y * mid, mz = o.z + d.z * mid;
        if (my <= groundY(mx, mz)) hi = mid; else lo = mid;
      }
      return { x: o.x + d.x * hi, y: o.z + d.z * hi };
    }
    prev = dist;
  }
  return null;
}
export function cameraInfo() {
  if (!camera) return null;
  return {
    pos: camera.position.toArray().map((v) => Math.round(v)),
    focus: focus.toArray().map((v) => Math.round(v)),
    yaw: Math.round((fpMode ? camYaw : orbitYaw) * 100) / 100,
    pitch: Math.round(camPitch * 100) / 100,
    dist: Math.round(camera.position.distanceTo(focus)),
    zoom: Math.round(camDist),
    fov: Math.round(camera.fov * 10) / 10,
    mode: fpMode ? 'first' : 'riding',
    locked: pointerLocked,
    viewmodel: !!(viewModel && viewModel.visible),
  };
}


// ---------------------------------------------------------------- lighting
// Presentation-only daylight curve: a gentler sunset and a moonlit night floor,
// kept separate from the gameplay curve in systems/survival.js.
function visualDaylight(t) {
  if (t < 0.20) return 0.12;
  if (t < 0.30) return 0.12 + ((t - 0.20) / 0.10) * 0.88;
  if (t < 0.74) return 1;
  if (t < 0.90) return 1 - ((t - 0.74) / 0.16) * 0.86;
  return 0.14;
}

function updateLighting(game) {
  const dl = clamp(visualDaylight(game.timeOfDay), 0, 1);
  const night = 1 - dl;
  const tod = ((game.timeOfDay % 1) + 1) % 1;
  const elev = Math.sin((tod - 0.25) * Math.PI * 2);
  const az = (tod - 0.25) * Math.PI * 2;
  sunDir.set(Math.cos(az) * 0.9, elev, Math.sin(az) * 0.9).normalize();
  const dusk = clamp(1 - Math.abs(elev) * 1.7, 0, 1);

  sun.position.set(
    focus.x + sunDir.x * 1400,
    focus.y + sunDir.y * 1400,
    focus.z + sunDir.z * 1400,
  );
  sun.target.position.set(focus.x, focus.y, focus.z);
  sun.target.updateMatrixWorld();
  sun.intensity = Math.max(0, elev) * 3.3 + dl * 0.35;
  sun.color.set('#fff4df').lerp(tmpColor.set('#ff9a4d'), dusk * 0.75);
  hemi.intensity = 0.2 + dl * 0.6;
  hemi.color.set('#cfe2ff').lerp(tmpColor.set('#ffb98a'), dusk * 0.45);
  moon.intensity = night * 0.55;
  moon.position.set(focus.x - sunDir.x * 1200, focus.y + 1400, focus.z - sunDir.z * 1200);
  moon.target.position.copy(focus);
  moon.target.updateMatrixWorld();

  const dayTop = lightTop.copy(C_NIGHT_TOP).lerp(C_DAY_TOP, dl).lerp(C_DUSK_TOP, dusk * 0.5);
  const horizon = lightHorizon.copy(C_NIGHT_HORIZON).lerp(C_DAY_HORIZON, dl)
    .lerp(C_DUSK_HORIZON, dusk * 0.75);
  const sunCol = tmpColor.copy(C_SUN).lerp(C_SUN_DUSK, dusk);
  skyUniforms.uTop.value.copy(dayTop);
  skyUniforms.uHorizon.value.copy(horizon);
  skyUniforms.uGround.value.copy(C_GROUND_NIGHT).lerp(C_GROUND_DAY, dl * 0.55);
  skyUniforms.uSunDir.value.copy(sunDir);
  skyUniforms.uSunColor.value.copy(sunCol);
  skyUniforms.uDusk.value = dusk;

  skyColor.copy(horizon).lerp(dayTop, 0.35);
  scene.background.copy(skyColor);
  scene.fog.color.copy(skyColor);
  scene.fog.near = 620 + dl * 420;
  scene.fog.far = 2200 + dl * 1700;

  if (water) {
    water.material.color.copy(waterNight).lerp(waterDay, 0.2 + dl * 0.8);
    water.material.emissive.copy(horizon).multiplyScalar(0.14 + dl * 0.06);
    water.material.normalMap.offset.x = (performance.now() * 0.00006) % 1;
    water.material.normalMap.offset.y = (performance.now() * 0.00004) % 1;
  }
  if (clouds) {
    clouds.visible = true;
    for (const sp of cloudPuffs) {
      sp.position.x += sp.userData.speed * 0.016;
      if (sp.position.x > WORLD_SIZE) sp.position.x -= WORLD_SIZE;
      sp.material.opacity = 0.08 + dl * 0.42;
      sp.material.color.set('#ffffff').lerp(C_CLOUD_DUSK, dusk * 0.7)
        .multiplyScalar(0.35 + dl * 0.65);
    }
  }
  if (skyDome) skyDome.position.copy(camera.position);
  if (stars) {
    stars.position.copy(camera.position);
    stars.material.opacity = Math.pow(night, 2.4) * 0.9;
    stars.rotation.y += 0.00004;
  }
  if (sunDisc) {
    sunDisc.position.copy(camera.position).addScaledVector(sunDir, 6200);
    sunDisc.material.color.copy(sunCol);
    sunDisc.visible = elev > -0.12;
  }
  if (moonDisc) {
    moonDisc.position.copy(camera.position).addScaledVector(sunDir, -6200);
    moonDisc.position.y = camera.position.y + Math.max(300, -sunDir.y * 4000);
    moonDisc.material.opacity = night * 0.9;
  }
  for (const v of structureViews.values()) {
    if (v.light) v.light.intensity = 0.25 + night * 2.6;
  }
}

// ---------------------------------------------------------------- projectiles
function makeProjectileView(pr) {
  const g = new THREE.Group();
  if (pr.kind === 'spit') {
    const m = new THREE.Mesh(
      new THREE.SphereGeometry(pr.radius * 1.1, 6, 5),
      new THREE.MeshBasicMaterial({ color: '#a9d96a' }),
    );
    g.add(m);
  } else {
    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.8, 0.8, 18, 6),
      new THREE.MeshStandardMaterial({ color: '#c9b78a', roughness: 0.8 }),
    );
    shaft.rotation.z = -Math.PI / 2;
    g.add(shaft);
    const tip = new THREE.Mesh(
      new THREE.ConeGeometry(1.7, 5, 5),
      new THREE.MeshStandardMaterial({ color: '#59636b', roughness: 0.4, metalness: 0.4 }),
    );
    tip.rotation.z = -Math.PI / 2;
    tip.position.x = 10;
    g.add(tip);
    const fletch = new THREE.Mesh(
      new THREE.BoxGeometry(4, 0.4, 3.4),
      new THREE.MeshStandardMaterial({ color: '#b8543e', roughness: 0.85 }),
    );
    fletch.position.x = -7;
    g.add(fletch);
  }
  worldGroup.add(g);
  return { g };
}

function updateProjectiles(game) {
  const seen = new Set();
  for (const pr of game.projectiles) {
    seen.add(pr);
    let v = projectileViews.get(pr);
    if (!v) { v = makeProjectileView(pr); projectileViews.set(pr, v); }
    const h = pr.kind === 'spit' ? 18 : 26;
    v.g.position.set(pr.x, groundY(pr.x, pr.y) + h, pr.y);
    v.g.rotation.y = -Math.atan2(pr.vy, pr.vx);
  }
  for (const [pr, v] of projectileViews) {
    if (seen.has(pr)) continue;
    worldGroup.remove(v.g);
    disposeGroup(v.g);
    projectileViews.delete(pr);
  }
}

// ---------------------------------------------------------------- effects
function buildParticles() {
  const cap = 600;
  particleGeo = new THREE.BufferGeometry();
  particlePos = new Float32Array(cap * 3);
  particleCol = new Float32Array(cap * 3);
  particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3).setUsage(THREE.DynamicDrawUsage));
  particleGeo.setAttribute('color', new THREE.BufferAttribute(particleCol, 3).setUsage(THREE.DynamicDrawUsage));
  particleGeo.setDrawRange(0, 0);
  const mat = new THREE.PointsMaterial({
    size: 11, vertexColors: true, map: sparkTexture(), transparent: true, opacity: 0.95,
    depthWrite: false, sizeAttenuation: true, alphaTest: 0.02,
  });
  particlePoints = new THREE.Points(particleGeo, mat);
  particlePoints.frustumCulled = false;
  worldGroup.add(particlePoints);
}

function updateParticles(game) {
  if (!particlePoints) return;
  const list = game.particles;
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const frac = clamp(p.life / p.maxLife, 0, 1);
    particlePos[i * 3] = p.x;
    particlePos[i * 3 + 1] = groundY(p.x, p.y) + 16 + (1 - frac) * 26;
    particlePos[i * 3 + 2] = p.y;
    tmpColor.set(p.color).multiplyScalar(0.45 + 0.55 * frac);
    particleCol[i * 3] = tmpColor.r;
    particleCol[i * 3 + 1] = tmpColor.g;
    particleCol[i * 3 + 2] = tmpColor.b;
  }
  particleGeo.setDrawRange(0, list.length);
  particleGeo.attributes.position.needsUpdate = true;
  particleGeo.attributes.color.needsUpdate = true;
}

function updateFloats(game) {
  const seen = new Set();
  for (const f of game.floats) {
    seen.add(f);
    let view = floatViews.get(f);
    if (!view) {
      const tex = textTexture(f.text, f.color);
      const mat = new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
      const sp = new THREE.Sprite(mat);
      sp.renderOrder = 6;
      scene.add(sp);
      view = { sp, z: f.y, w: Math.min(260, 34 + f.text.length * 13) };
      floatViews.set(f, view);
    }
    const rise = (1 - f.life / f.maxLife) * 46;
    view.sp.position.set(f.x, groundY(f.x, view.z) + 70 + rise, view.z);
    view.sp.scale.set(view.w, 30, 1);
    view.sp.material.opacity = clamp(f.life / f.maxLife * 2, 0, 1);
  }
  for (const [f, view] of floatViews) {
    if (seen.has(f)) continue;
    scene.remove(view.sp);
    if (view.sp.material.map) view.sp.material.map.dispose();
    view.sp.material.dispose();
    floatViews.delete(f);
  }
}

// ---------------------------------------------------------------- minimap
function buildMiniBase(game) {
  if (miniBaseSeed === game.world.seed && miniBase) return;
  miniBaseSeed = game.world.seed;
  miniBase = document.createElement('canvas');
  miniBase.width = 200; miniBase.height = 200;
  const g = miniBase.getContext('2d');
  const s = 200 / WORLD_TILES;
  for (let ty = 0; ty < WORLD_TILES; ty++) {
    for (let tx = 0; tx < WORLD_TILES; tx++) {
      const t = game.world.tiles[ty * WORLD_TILES + tx];
      const pal = TERRAIN_COLORS[t] || TERRAIN_COLORS[T.GRASS];
      g.fillStyle = pal[0];
      g.fillRect(tx * s, ty * s, s + 0.6, s + 0.6);
    }
  }
}

function drawMinimap(game) {
  buildMiniBase(game);
  const TAU = Math.PI * 2;
  const p = game.player;
  const W = minimap.width, H = minimap.height;
  mctx.clearRect(0, 0, W, H);
  mctx.drawImage(miniBase, 0, 0, W, H);
  const sx = W / WORLD_SIZE, sy = H / WORLD_SIZE;

  mctx.fillStyle = 'rgba(255,255,255,0.05)';
  mctx.fillRect(0, 0, W, H);

  for (const c of game.creatures) {
    if (c.dead || c.tamed) continue;
    if (Math.abs(c.x - p.x) > 1400 || Math.abs(c.y - p.y) > 1400) continue;
    mctx.fillStyle = c.def.temperament === 'aggressive' ? 'rgba(232,100,100,0.85)' : 'rgba(230,220,150,0.7)';
    mctx.beginPath();
    mctx.arc(c.x * sx, c.y * sy, c.def.scale > 1.2 ? 3 : 2, 0, TAU);
    mctx.fill();
  }
  for (const c of game.creatures) {
    if (c.dead || !c.tamed) continue;
    mctx.fillStyle = '#7ff0b0';
    mctx.fillRect(c.x * sx - 2, c.y * sy - 2, 4, 4);
    if (c.mode === 'guard') {
      mctx.strokeStyle = 'rgba(127,240,176,0.5)';
      mctx.beginPath();
      mctx.arc(c.home.x * sx, c.home.y * sy, 70 * sx, 0, TAU);
      mctx.stroke();
    }
  }
  for (const s of game.world.structures) {
    mctx.fillStyle = s.type === 'campfire' ? '#ffb347' : 'rgba(200,170,120,0.8)';
    mctx.fillRect(s.x * sx - 1.5, s.y * sy - 1.5, 3, 3);
  }

  mctx.save();
  mctx.translate(p.x * sx, p.y * sy);
  mctx.rotate(p.dir + Math.PI / 2);
  mctx.fillStyle = '#ffffff';
  mctx.beginPath();
  mctx.moveTo(0, -5);
  mctx.lineTo(3.6, 4);
  mctx.lineTo(0, 2.2);
  mctx.lineTo(-3.6, 4);
  mctx.closePath();
  mctx.fill();
  mctx.restore();

  mctx.strokeStyle = 'rgba(230,255,240,0.25)';
  mctx.lineWidth = 1;
  mctx.strokeRect(0.5, 0.5, W - 1, H - 1);
}

// ---------------------------------------------------------------- frame
export function render(game) {
  if (!renderer || !scene || !camera) return;
  activeGame = game;
  const now = performance.now();
  let dt = lastRender ? (now - lastRender) / 1000 : 0.016;
  lastRender = now;
  dt = clamp(dt, 0.001, 0.05);
  if (!game || !game.player || !world) { renderer.render(scene, camera); return; }

  updateCamera(game, dt);
  updateLighting(game);
  updateNodes(game);
  updateStructures(game);
  updateCreatures(game, dt);
  updatePlayerMesh(game);
  updateProjectiles(game);
  updateParticles(game);
  updateFloats(game);
  updateGhost(game);
  if (water) water.position.y = 0.12 + Math.sin(now * 0.0008) * 0.05;
  if (miniTick++ % 3 === 0) drawMinimap(game);
  renderer.render(scene, camera);
}

