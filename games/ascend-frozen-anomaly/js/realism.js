/* ============================================================
   ASCEND — realism: PBR texture generation, image based lighting,
   fur shells, atmospheric light shafts and ground mist.
   All textures are synthesised at load time so the game stays
   a single self-contained folder.
   ============================================================ */

const RT = {
  _fur: [],
  _furOn: true,

  /* ---------- generated textures ---------- */

  // Value-noise fBm height field (tileable): sample the lattice wrapped so the
  // texture repeats without a seam.
  _tileFbm(size, freq, seed, oct = 4) {
    const n = new Noise(seed);
    const H = new Float32Array(size * size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const fx = x / size, fy = y / size;
        let h = 0, amp = 1, f = freq;
        for (let o = 0; o < oct; o++) {
          const a = fx * f, b = fy * f;
          const x0 = Math.floor(a), y0 = Math.floor(b);
          const tx = a - x0, ty = b - y0;
          const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
          const w = (i, j) => n.noise2((x0 + i) % f, (y0 + j) % f);
          const top = U.lerp(w(0, 0), w(1, 0), sx);
          const bot = U.lerp(w(0, 1), w(1, 1), sx);
          h += U.lerp(top, bot, sy) * amp;
          amp *= 0.5; f *= 2;
        }
        H[y * size + x] = h;
      }
    }
    return H;
  },

  // Height field -> tangent space normal map (repeating).
  _heightToNormal(H, size, strength, key) {
    if (Tex._cache[key]) return Tex._cache[key];
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const img = g.createImageData(size, size);
    const at = (x, y) => H[((y + size) % size) * size + ((x + size) % size)];
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const dx = (at(x + 1, y) - at(x - 1, y)) * strength;
        const dy = (at(x, y + 1) - at(x, y - 1)) * strength;
        const l = Math.hypot(dx, dy, 1);
        const i = (y * size + x) * 4;
        img.data[i] = (-dx / l * 0.5 + 0.5) * 255;
        img.data[i + 1] = (-dy / l * 0.5 + 0.5) * 255;
        img.data[i + 2] = (1 / l * 0.5 + 0.5) * 255;
        img.data[i + 3] = 255;
      }
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    Tex._cache[key] = t;
    return t;
  },

  noiseNormal(size = 256, freq = 6, strength = 2.4, seed = 1337) {
    const key = 'nn' + size + '_' + freq + '_' + strength + '_' + seed;
    if (Tex._cache[key]) return Tex._cache[key];
    return this._heightToNormal(this._tileFbm(size, freq, seed, 4), size, strength, key);
  },

  // Wind-carved snow: long sastrugi ridges wobbling across fine granular grain.
  snowSurface(size = 512) {
    if (Tex._cache.snowSurf) return Tex._cache.snowSurf;
    const fine = this._tileFbm(size, 110, 71, 3);
    const warp = this._tileFbm(size, 5, 913, 3);
    const H = new Float32Array(size * size);
    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const i = y * size + x;
        const ridge = Math.sin((v * 34 + warp[i] * 0.8 + Math.sin(x / size * Math.PI * 2) * 0.05) * Math.PI * 2) * 0.5 + 0.5;
        H[i] = ridge * 0.55 + fine[i] * 0.45;
      }
    }
    const t = this._heightToNormal(H, size, 1.7, 'snowSurf');
    Tex._cache.snowSurf = t;
    return t;
  },

  // Grey roughness map baked from tileable noise (snow drifts, worn rock, bark).
  roughTex(size = 512, lo = 0.55, hi = 0.95, seed = 41, freq = 12) {
    const key = 'rough' + size + '_' + lo + '_' + hi + '_' + seed + '_' + freq;
    if (Tex._cache[key]) return Tex._cache[key];
    const H = this._tileFbm(size, freq, seed, 4);
    let mn = 1e9, mx = -1e9;
    for (let i = 0; i < H.length; i++) { if (H[i] < mn) mn = H[i]; if (H[i] > mx) mx = H[i]; }
    const k = 1 / Math.max(1e-6, mx - mn);
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const img = g.createImageData(size, size);
    for (let i = 0; i < H.length; i++) {
      const v = Math.round((lo + (hi - lo) * (H[i] - mn) * k) * 255);
      img.data[i * 4] = img.data[i * 4 + 1] = img.data[i * 4 + 2] = v;
      img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    Tex._cache[key] = t;
    return t;
  },

  // Snow albedo: faint blue shading in the hollows, wind-packed shine on crests.
  snowAlbedo(size = 512) {
    if (Tex._cache.snowAlb) return Tex._cache.snowAlb;
    // wind-drift shading (broad) blended with sastrugi ripples (fine): the two
    // fields give the snow real shape instead of an even white wash
    const A = this._tileFbm(size, 5, 404, 3);
    const B = this._tileFbm(size, 27, 911, 4);
    let mn = 1e9, mx = -1e9;
    for (let i = 0; i < A.length; i++) {
      const v = A[i] * 0.66 + B[i] * 0.34;
      A[i] = v;
      if (v < mn) mn = v; if (v > mx) mx = v;
    }
    const k = 1 / Math.max(1e-6, mx - mn);
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    const img = g.createImageData(size, size);
    for (let i = 0; i < A.length; i++) {
      const v = (A[i] - mn) * k;
      // hollows fall into cool shadow, crests hold the light
      img.data[i * 4] = Math.round(206 + v * 48);
      img.data[i * 4 + 1] = Math.round(217 + v * 36);
      img.data[i * 4 + 2] = Math.round(232 + v * 23);
      img.data[i * 4 + 3] = 255;
    }
    g.putImageData(img, 0, 0);
    // ice crystals catching the light
    for (let i = 0; i < 1400; i++) {
      g.fillStyle = 'rgba(255,255,255,' + U.rand(0.15, 0.5).toFixed(2) + ')';
      g.fillRect(Math.random() * size, Math.random() * size, U.rand(1, 2), U.rand(1, 2));
    }
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    Tex._cache.snowAlb = t;
    return t;
  },

  // Rock: chipped facets cut by hairline fractures.
  rockSurface(size = 512) {
    if (Tex._cache.rockSurf) return Tex._cache.rockSurf;
    const facets = this._tileFbm(size, 26, 311, 4);
    const crack = this._tileFbm(size, 7, 77, 4);
    const H = new Float32Array(size * size);
    for (let i = 0; i < H.length; i++) {
      const c = Math.abs(crack[i] - 0.86);
      H[i] = facets[i] * 0.85 - Math.max(0, 0.11 - c) * 2.2;
    }
    const t = this._heightToNormal(H, size, 2.2, 'rockSurf');
    Tex._cache.rockSurf = t;
    return t;
  },

  rockAlbedo(size = 512) {
    if (Tex._cache.rockAlb) return Tex._cache.rockAlb;
    const t = Tex.canvas(size, (g, s) => {
      g.fillStyle = '#6e7881'; g.fillRect(0, 0, s, s);
      for (let i = 0; i < 2600; i++) {
        const c = new THREE.Color().setHSL(0.58, 0.05, U.rand(0.24, 0.46));
        g.fillStyle = '#' + c.getHexString();
        g.globalAlpha = U.rand(0.05, 0.3);
        const x = Math.random() * s, y = Math.random() * s, r = U.rand(3, 22);
        g.beginPath();
        for (let k = 0; k < 5; k++) {
          const a = k / 5 * Math.PI * 2;
          const px = x + Math.cos(a) * r * U.rand(0.6, 1.1), py = y + Math.sin(a) * r * U.rand(0.6, 1.1);
          if (k === 0) g.moveTo(px, py); else g.lineTo(px, py);
        }
        g.closePath(); g.fill();
      }
      // wind-blown snow caught in the hollows and ledges
      for (let i = 0; i < 520; i++) {
        g.fillStyle = 'rgba(232,242,252,' + U.rand(0.05, 0.22).toFixed(2) + ')';
        const x = Math.random() * s, y = Math.random() * s, r = U.rand(2, 9);
        g.beginPath(); g.ellipse(x, y, r, r * 0.55, U.rand(0, 3), 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    Tex._cache.rockAlb = t;
    return t;
  },

  // Bark: deep vertical grooves between plates of frozen pine bark.
  barkSurface(size = 256) {
    if (Tex._cache.barkSurf) return Tex._cache.barkSurf;
    const base = this._tileFbm(size, 12, 19, 4);
    const H = new Float32Array(size * size);
    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const i = y * size + x;
        const groove = Math.sin((x / size * 18 + base[i] * 1.6) * Math.PI * 2) * 0.5 + 0.5;
        H[i] = groove * 0.6 + base[i] * 0.4;
      }
    }
    const t = this._heightToNormal(H, size, 2.6, 'barkSurf');
    Tex._cache.barkSurf = t;
    return t;
  },

  barkAlbedo(size = 256) {
    if (Tex._cache.barkAlb) return Tex._cache.barkAlb;
    const t = Tex.canvas(size, (g, s) => {
      g.fillStyle = '#33251c'; g.fillRect(0, 0, s, s);
      for (let i = 0; i < 1500; i++) {
        const c = new THREE.Color().setHSL(0.07, U.rand(0.15, 0.35), U.rand(0.1, 0.28));
        g.fillStyle = '#' + c.getHexString();
        g.globalAlpha = U.rand(0.12, 0.5);
        g.fillRect(Math.random() * s, Math.random() * s, U.rand(1, 4), U.rand(16, 110));
      }
      // grey-green lichen and frost on the sunlit side
      for (let i = 0; i < 90; i++) {
        g.fillStyle = 'rgba(' + 150 + ',' + 165 + ',' + 140 + ',' + U.rand(0.04, 0.14).toFixed(2) + ')';
        const x = Math.random() * s, y = Math.random() * s, r = U.rand(4, 18);
        g.beginPath(); g.ellipse(x, y, r, r * U.rand(0.5, 1.2), U.rand(0, 3), 0, Math.PI * 2); g.fill();
      }
      g.globalAlpha = 1;
    });
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    Tex._cache.barkAlb = t;
    return t;
  },

  // Strand mask for fur shells: white hairs on black (green channel = alpha).
  furStrand(size = 256, density = 900, len = 26) {
    if (Tex._cache.furStrand) return Tex._cache.furStrand;
    const c = document.createElement('canvas');
    c.width = c.height = size;
    const g = c.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, size, size);
    for (let i = 0; i < density; i++) {
      const x = Math.random() * size, y = Math.random() * size;
      const l = U.rand(len * 0.5, len * 1.5);
      const a = Math.PI / 2 + U.rand(-0.35, 0.35);
      const grd = g.createLinearGradient(x, y, x + Math.cos(a) * l, y + Math.sin(a) * l);
      grd.addColorStop(0, 'rgba(255,255,255,.95)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.strokeStyle = grd;
      g.lineWidth = U.rand(0.7, 1.9);
      g.beginPath(); g.moveTo(x, y);
      g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l);
      g.stroke();
    }
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(3, 3);
    Tex._cache.furStrand = t;
    return t;
  },

  // Soft vertical light shaft (additive sprite).
  shaftTex() {
    if (Tex._cache.shaft) return Tex._cache.shaft;
    const c = document.createElement('canvas');
    c.width = 256; c.height = 256;
    const g = c.getContext('2d');
    const grd = g.createLinearGradient(0, 0, 0, 256);
    grd.addColorStop(0, 'rgba(255,225,190,.85)');
    grd.addColorStop(0.45, 'rgba(255,214,170,.28)');
    grd.addColorStop(1, 'rgba(255,205,160,0)');
    g.fillStyle = grd;
    g.beginPath();
    g.moveTo(118, 0); g.lineTo(138, 0); g.lineTo(214, 256); g.lineTo(42, 256);
    g.closePath(); g.fill();
    // soften edges
    const blur = g.getImageData(0, 0, 256, 256);
    g.putImageData(blur, 0, 0);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    Tex._cache.shaft = t;
    return t;
  },

  groundMistTex() {
    if (Tex._cache.mist) return Tex._cache.mist;
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    for (let i = 0; i < 26; i++) {
      const x = U.rand(40, 216), y = U.rand(120, 210), r = U.rand(30, 78);
      const grd = g.createRadialGradient(x, y, 0, x, y, r);
      grd.addColorStop(0, 'rgba(226,240,250,.20)');
      grd.addColorStop(1, 'rgba(226,240,250,0)');
      g.fillStyle = grd;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }
    const t = new THREE.CanvasTexture(c);
    Tex._cache.mist = t;
    return t;
  },

  /* ---------- image based lighting ---------- */

  env(renderer, scene, sunDir) {
    const W = 1024, H = 512;
    const c = document.createElement('canvas');
    c.width = W; c.height = H;
    const g = c.getContext('2d');
    const sky = g.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0.00, '#0b1a2a');
    sky.addColorStop(0.38, '#2f5876');
    sky.addColorStop(0.52, '#93aabd');
    sky.addColorStop(0.56, '#e2cbb2');
    sky.addColorStop(0.62, '#c3ccd1');
    sky.addColorStop(1.00, '#e9f1f6');
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    const d = (sunDir || new THREE.Vector3(0.45, 0.16, -0.86)).clone().normalize();
    const u = (Math.atan2(d.x, -d.z) / (Math.PI * 2) + 0.5) * W;
    const v = Math.acos(U.clamp(d.y, -1, 1)) / Math.PI * H;
    for (const [r, a] of [[210, 0.16], [110, 0.3], [46, 0.85]]) {
      const grd = g.createRadialGradient(u, v, 0, u, v, r);
      grd.addColorStop(0, 'rgba(255,236,206,' + a + ')');
      grd.addColorStop(1, 'rgba(255,226,190,0)');
      g.fillStyle = grd;
      g.beginPath(); g.arc(u, v, r, 0, Math.PI * 2); g.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.mapping = THREE.EquirectangularReflectionMapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const rt = pmrem.fromEquirectangular(tex);
    scene.environment = rt.texture;
    this.envRT = rt;
    tex.dispose();
    pmrem.dispose();
  },

  /* ---------- fur shells ---------- */

  // Builds a few alpha-masked, normal-offset copies of a mesh to read as fur.
  furCoat(mesh, o = {}) {
    if (!mesh.geometry || !mesh.geometry.attributes.normal) return;
    const layers = o.layers || 4;
    const len = o.length || 0.045;
    const base = mesh.material;
    const strand = this.furStrand();
    const shells = [];
    for (let i = 1; i <= layers; i++) {
      const geo = mesh.geometry.clone();
      const p = geo.attributes.position, n = geo.attributes.normal;
      const off = (i / layers) * len;
      for (let k = 0; k < p.count; k++) {
        p.setXYZ(k,
          p.getX(k) + n.getX(k) * off,
          p.getY(k) + n.getY(k) * off,
          p.getZ(k) + n.getZ(k) * off);
      }
      p.needsUpdate = true;
      geo.computeVertexNormals();
      const m = new THREE.MeshStandardMaterial({
        color: base.color ? base.color.clone() : new THREE.Color(0xffffff),
        map: base.map || null,
        alphaMap: strand,
        alphaTest: 0.42,
        roughness: U.clamp((base.roughness || 0.9) + 0.05, 0.3, 1),
        metalness: 0,
        envMapIntensity: 0.45,
        depthWrite: true,
        side: THREE.FrontSide
      });
      // tips catch more light than roots
      m.color.lerp(new THREE.Color(0xffffff), 0.05 + (i / layers) * 0.12);
      const shell = new THREE.Mesh(geo, m);
      shell.castShadow = false;
      shell.receiveShadow = true;
      shell.renderOrder = -1;
      shell.userData.isFur = true;
      mesh.add(shell);
      shells.push(shell);
    }
    mesh.userData.furShells = shells;
    this._fur.push(mesh);
  },

  setFur(on) {
    this._furOn = on;
    for (const mesh of this._fur) {
      const shells = mesh.userData.furShells || [];
      for (const s of shells) s.visible = on;
    }
  },

  /* ---------- atmosphere ---------- */

  // Sun shafts + drifting ground mist. Returns an object with update(t).
  atmosphere(scene, sunDir, count = 7) {
    const d = sunDir.clone().normalize();
    const g = new THREE.Group();
    g.name = 'atmo';
    scene.add(g);
    const warm = new THREE.Color(0xffe0b8);
    const shafts = [];
    for (let i = 0; i < count; i++) {
      const m = new THREE.SpriteMaterial({
        map: this.shaftTex(), color: warm, transparent: true,
        opacity: 0.055 + Math.random() * 0.05,
        blending: THREE.AdditiveBlending, depthWrite: false, fog: false
      });
      const s = new THREE.Sprite(m);
      const side = (i - (count - 1) / 2);
      s.position.copy(d.clone().multiplyScalar(420))
        .add(new THREE.Vector3(side * 46, -60 - Math.abs(side) * 10, side * 22));
      s.scale.set(U.rand(90, 150), U.rand(320, 520), 1);
      m.rotation = d.x * 0.4;
      g.add(s);
      shafts.push({ s, ph: Math.random() * U.TAU, base: m.opacity });
    }
    const mist = [];
    for (let i = 0; i < 14; i++) {
      const m = new THREE.MeshBasicMaterial({
        map: this.groundMistTex(), transparent: true, opacity: 0.14,
        depthWrite: false, blending: THREE.NormalBlending, fog: true
      });
      const p = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), m);
      p.rotation.x = -Math.PI / 2;
      p.position.set(U.rand(-220, 220), U.rand(8, 26), U.rand(-200, 220));
      p.renderOrder = 2;
      g.add(p);
      mist.push({ p, ph: Math.random() * U.TAU, y: p.position.y });
    }
    const api = {
      group: g,
      k: 1,        // day/night sets these: shafts die with the sun, mist follows the light
      mistK: 1,
      update(t, cam) {
        for (const o of shafts) {
          o.s.material.opacity = o.base * api.k * (0.65 + 0.35 * Math.sin(t * 0.35 + o.ph));
        }
        for (const o of mist) {
          o.p.position.y = o.y + Math.sin(t * 0.16 + o.ph) * 1.6;
          o.p.position.x += Math.sin(t * 0.12 + o.ph) * 0.01;
          if (cam && Math.hypot(o.p.position.x - cam.x, o.p.position.z - cam.z) < 26) {
            o.p.material.opacity = 0.045 * api.mistK;
          } else {
            o.p.material.opacity = 0.14 * api.mistK;
          }
        }
      }
    };
    return api;
  }
};

/* ============================================================
   Post: tone-mapped scene target, soft bloom, vignette, fine grain.
   Kept deliberately cheap: one half-res bright pass and one
   separable blur at half resolution.
   ============================================================ */
RT.Post = class Post {
  constructor(renderer, scene, camera) {
    this.r = renderer;
    this.scene = scene;
    this.camera = camera;
    this.enabled = true;
    const size = new THREE.Vector2();
    renderer.getDrawingBufferSize(size);
    this.w = Math.max(2, Math.floor(size.x * 0.5));
    this.h = Math.max(2, Math.floor(size.y * 0.5));
    // HDR intermediates: snow in direct sun is well above 1.0, and clipping it
    // before tone mapping is what flattens a snow scene
    const opt = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, depthBuffer: false, type: THREE.HalfFloatType };
    this.rtScene = new THREE.WebGLRenderTarget(size.x, size.y, {
      minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
      depthBuffer: true, stencilBuffer: false, type: THREE.HalfFloatType
    });
    this.rtA = new THREE.WebGLRenderTarget(this.w, this.h, opt);
    this.rtB = new THREE.WebGLRenderTarget(this.w, this.h, opt);
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null);
    this.quadScene = new THREE.Scene();
    this.quadScene.add(this.quad);
    this.quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    this.bright = new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: null }, uThresh: { value: 2.2 }, uKnee: { value: 1.6 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `
        uniform sampler2D tDiffuse; uniform float uThresh, uKnee; varying vec2 vUv;
        void main(){
          vec3 c = texture2D(tDiffuse, vUv).rgb;
          float l = max(c.r, max(c.g, c.b));
          float k = smoothstep(uThresh, uThresh + uKnee, l);
          gl_FragColor = vec4(c * k, 1.0);
        }`,
      depthTest: false, depthWrite: false
    });

    this.blur = new THREE.ShaderMaterial({
      uniforms: { tDiffuse: { value: null }, uDir: { value: new THREE.Vector2(1, 0) }, uTexel: { value: new THREE.Vector2(1 / this.w, 1 / this.h) } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `
        uniform sampler2D tDiffuse; uniform vec2 uDir, uTexel; varying vec2 vUv;
        void main(){
          vec2 o = uDir * uTexel;
          vec3 s = texture2D(tDiffuse, vUv).rgb * 0.227;
          s += texture2D(tDiffuse, vUv + o * 1.3846).rgb * 0.316;
          s += texture2D(tDiffuse, vUv - o * 1.3846).rgb * 0.316;
          s += texture2D(tDiffuse, vUv + o * 3.2308).rgb * 0.070;
          s += texture2D(tDiffuse, vUv - o * 3.2308).rgb * 0.070;
          gl_FragColor = vec4(s, 1.0);
        }`,
      depthTest: false, depthWrite: false
    });

    this.comp = new THREE.ShaderMaterial({
      uniforms: {
        tScene: { value: null }, tBloom: { value: null },
        uBloom: { value: 0.22 }, uVig: { value: 0.20 }, uGrain: { value: 0.008 },
        uExposure: { value: 0.62 }, uContrast: { value: 1.06 }, uTime: { value: 0 }
      },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `
        uniform sampler2D tScene, tBloom; uniform float uBloom, uVig, uGrain, uExposure, uContrast, uTime;
        varying vec2 vUv;
        // ACES filmic: three.js' own fit, so the post path matches the direct one
        const mat3 ACESIn = mat3(vec3(0.59719, 0.07600, 0.02840),
                                 vec3(0.35458, 0.90834, 0.13383),
                                 vec3(0.04823, 0.01566, 0.83777));
        const mat3 ACESOut = mat3(vec3(1.60475, -0.10208, -0.00327),
                                  vec3(-0.53108, 1.10813, -0.07276),
                                  vec3(-0.07367, -0.00605, 1.07602));
        vec3 aces(vec3 v){
          v = ACESIn * (v * uExposure / 0.6);
          vec3 a = v * (v + 0.0245786) - 0.000090537;
          vec3 b = v * (0.983729 * v + 0.4329510) + 0.238081;
          return clamp(ACESOut * (a / b), 0.0, 1.0);
        }
        vec3 toSRGB(vec3 c){
          return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
        }
        void main(){
          vec3 raw = texture2D(tScene, vUv).rgb;
          vec3 c = aces(raw);
          vec3 bl = aces(texture2D(tBloom, vUv).rgb);
          c += bl * uBloom;
          // contrast restore: the scene pass sees raw radiance, so the display
          // curve needs the shadow toe that the direct path got from encoding
          c = clamp((c - 0.5) * uContrast + 0.5, 0.0, 1.0);
          c = mix(c, c * c * (3.0 - 2.0 * c), 0.1);
          vec2 d = vUv - 0.5;
          float vig = smoothstep(0.85, 0.20, length(d) * 1.25);
          c *= mix(1.0, vig, uVig);
          float n = fract(sin(dot(vUv * 1024.0 + uTime, vec2(12.9898, 78.233))) * 43758.5453);
          c += (n - 0.5) * uGrain;
          gl_FragColor = vec4(toSRGB(clamp(c, 0.0, 1.0)), 1.0);
        }`,
      depthTest: false, depthWrite: false
    });
  }

  setSize() {
    const s = new THREE.Vector2();
    this.r.getDrawingBufferSize(s);
    this.rtScene.setSize(s.x, s.y);
    this.w = Math.max(2, Math.floor(s.x * 0.5));
    this.h = Math.max(2, Math.floor(s.y * 0.5));
    this.rtA.setSize(this.w, this.h);
    this.rtB.setSize(this.w, this.h);
    this.blur.uniforms.uTexel.value.set(1 / this.w, 1 / this.h);
  }

  pass(mat, target) {
    this.quad.material = mat;
    this.r.setRenderTarget(target);
    this.r.render(this.quadScene, this.quadCam);
  }

  render(time) {
    if (!this.enabled) { this.r.setRenderTarget(null); this.r.render(this.scene, this.camera); return; }
    const prevTone = this.r.toneMapping;
    // the scene pass stays scene-referred: tone mapping happens in the composite
    this.r.toneMapping = THREE.NoToneMapping;
    this.r.setRenderTarget(this.rtScene);
    this.r.render(this.scene, this.camera);

    this.bright.uniforms.tDiffuse.value = this.rtScene.texture;
    this.pass(this.bright, this.rtA);

    this.blur.uniforms.tDiffuse.value = this.rtA.texture;
    this.blur.uniforms.uDir.value.set(1, 0);
    this.pass(this.blur, this.rtB);

    this.blur.uniforms.tDiffuse.value = this.rtB.texture;
    this.blur.uniforms.uDir.value.set(0, 1);
    this.pass(this.blur, this.rtA);

    this.comp.uniforms.tScene.value = this.rtScene.texture;
    this.comp.uniforms.tBloom.value = this.rtA.texture;
    this.comp.uniforms.uTime.value = time || 0;
    this.pass(this.comp, null);
    this.r.toneMapping = prevTone;
  }
};
