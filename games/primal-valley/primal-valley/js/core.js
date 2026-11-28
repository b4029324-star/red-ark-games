'use strict';
/* Core: namespace, math, noise, input, audio. */
var G = window.G = {
  W: 0, H: 0, dpr: 1,
  cv: null, ctx: null,
  keys: Object.create(null),
  pressed: Object.create(null),
  mouse: { sx: 0, sy: 0, x: 0, y: 0, down: false },
  time: 0, dt: 0,
  TAU: Math.PI * 2
};

G.clamp = (v, a, b) => v < a ? a : (v > b ? b : v);
G.lerp = (a, b, t) => a + (b - a) * t;
G.dist = (ax, ay, bx, by) => Math.hypot(ax - bx, ay - by);
G.dist2 = (ax, ay, bx, by) => { const dx = ax - bx, dy = ay - by; return dx * dx + dy * dy; };
G.rand = (a = 0, b = 1) => a + Math.random() * (b - a);
G.randInt = (a, b) => Math.floor(a + Math.random() * (b - a + 1));
G.pick = arr => arr[Math.floor(Math.random() * arr.length)];
G.chance = p => Math.random() < p;
G.smooth = t => t * t * (3 - 2 * t);
G.approach = (v, target, step) => v < target ? Math.min(v + step, target) : Math.max(v - step, target);
G.angleLerp = (a, b, t) => {
  let d = ((b - a + Math.PI) % G.TAU + G.TAU) % G.TAU - Math.PI;
  return a + d * t;
};
G.fmt = n => Math.round(n);

/* Deterministic hash noise */
function hash2(x, y, seed) {
  let n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
  return n - Math.floor(n);
}
function vnoise(x, y, seed) {
  const xi = Math.floor(x), yi = Math.floor(y);
  const xf = x - xi, yf = y - yi;
  const u = G.smooth(xf), v = G.smooth(yf);
  const a = hash2(xi, yi, seed), b = hash2(xi + 1, yi, seed);
  const c = hash2(xi, yi + 1, seed), d = hash2(xi + 1, yi + 1, seed);
  return G.lerp(G.lerp(a, b, u), G.lerp(c, d, u), v);
}
G.vnoise = vnoise;
G.fbm = function (x, y, oct, seed) {
  let amp = 0.5, freq = 1, sum = 0, norm = 0;
  for (let i = 0; i < oct; i++) {
    sum += amp * vnoise(x * freq, y * freq, seed + i * 17);
    norm += amp; amp *= 0.5; freq *= 2;
  }
  return sum / norm;
};

/* ---------- Canvas ---------- */
G.initCanvas = function () {
  G.cv = document.getElementById('cv');
  G.ctx = G.cv.getContext('2d');
  G.resize();
  window.addEventListener('resize', G.resize);
  G.lightCv = document.createElement('canvas');
  G.lightCtx = G.lightCv.getContext('2d');
};
G.resize = function () {
  G.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  G.W = window.innerWidth;
  G.H = window.innerHeight;
  G.cv.width = Math.floor(G.W * G.dpr);
  G.cv.height = Math.floor(G.H * G.dpr);
  G.cv.style.width = G.W + 'px';
  G.cv.style.height = G.H + 'px';
  G.ctx.setTransform(G.dpr, 0, 0, G.dpr, 0, 0);
  if (G.lightCv) {
    G.lightCv.width = Math.floor(G.W * G.dpr);
    G.lightCv.height = Math.floor(G.H * G.dpr);
  }
};

/* ---------- Input ---------- */
G.initInput = function () {
  const block = new Set(['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab']);
  window.addEventListener('keydown', e => {
    if (block.has(e.code)) e.preventDefault();
    if (!G.keys[e.code]) G.pressed[e.code] = true;
    G.keys[e.code] = true;
  });
  window.addEventListener('keyup', e => { G.keys[e.code] = false; });
  window.addEventListener('blur', () => {
    for (const k in G.keys) G.keys[k] = false;
    G.mouse.down = false;
  });
  const c = G.cv;
  c.addEventListener('mousemove', e => {
    const r = c.getBoundingClientRect();
    G.mouse.sx = e.clientX - r.left;
    G.mouse.sy = e.clientY - r.top;
  });
  c.addEventListener('mousedown', e => {
    if (e.button === 0) {
      G.mouse.down = true;
      G.mouse.pressed = true;
      G.audio.start();
    }
    if (e.button === 2) { G.pressed['RightClick'] = true; }
  });
  window.addEventListener('mouseup', e => { if (e.button === 0) G.mouse.down = false; });
  c.addEventListener('contextmenu', e => e.preventDefault());
  window.addEventListener('blur', () => { G.mouse.down = false; });
  window.addEventListener('pointerdown', () => G.audio.start(), { once: true });
};
G.key = code => !!G.keys[code];
G.just = code => !!G.pressed[code];
G.endFrame = function () {
  for (const k in G.pressed) G.pressed[k] = false;
  G.mouse.pressed = false;
};

/* ---------- Audio (tiny synth, no assets) ---------- */
G.audio = {
  ctx: null, enabled: true,
  start() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) this.ctx = new AC();
    } catch (e) { this.ctx = null; }
  },
  tone(freq, dur, type = 'sine', vol = 0.06, slide = 0) {
    if (!this.ctx || !this.enabled) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(this.ctx.destination);
    o.start(t); o.stop(t + dur + 0.02);
  },
  noise(dur, vol = 0.05) {
    if (!this.ctx || !this.enabled) return;
    const n = Math.floor(this.ctx.sampleRate * dur);
    const buf = this.ctx.createBuffer(1, n, this.ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const s = this.ctx.createBufferSource(); s.buffer = buf;
    const g = this.ctx.createGain(); g.gain.value = vol;
    s.connect(g); g.connect(this.ctx.destination); s.start();
  },
  hit() { this.tone(140, 0.09, 'square', 0.04, -60); this.noise(0.06, 0.03); },
  swing() { this.noise(0.09, 0.025); },
  gather() { this.tone(320, 0.07, 'triangle', 0.035, 40); },
  craft() { this.tone(440, 0.1, 'triangle', 0.05, 120); setTimeout(() => this.tone(660, 0.12, 'triangle', 0.04), 90); },
  hurt() { this.tone(190, 0.18, 'sawtooth', 0.05, -90); },
  tame() { [392, 523, 659].forEach((f, i) => setTimeout(() => this.tone(f, 0.22, 'sine', 0.05), i * 110)); },
  eat() { this.tone(220, 0.08, 'triangle', 0.035); setTimeout(() => this.tone(180, 0.08, 'triangle', 0.03), 70); },
  roar() { this.tone(90, 0.5, 'sawtooth', 0.05, -30); },
  thunder() { this.noise(0.9, 0.09); this.tone(55, 0.7, 'sine', 0.06, -20); }
};
