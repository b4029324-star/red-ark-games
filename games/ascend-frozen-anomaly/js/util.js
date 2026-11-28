/* ============================================================
   ASCEND — utilities: math, seeded noise, textures, audio
   ============================================================ */
const U = (() => {
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const lerp = (a, b, t) => a + (b - a) * t;
  const smoothstep = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
  const rand = (a = 0, b = 1) => a + Math.random() * (b - a);
  const randInt = (a, b) => Math.floor(rand(a, b + 1));
  const choice = arr => arr[Math.floor(Math.random() * arr.length)];
  const TAU = Math.PI * 2;
  const dist2 = (ax, az, bx, bz) => Math.hypot(ax - bx, az - bz);
  const angleLerp = (a, b, t) => {
    let d = ((b - a + Math.PI) % TAU + TAU) % TAU - Math.PI;
    return a + d * t;
  };
  return { clamp, lerp, smoothstep, rand, randInt, choice, TAU, dist2, angleLerp };
})();

/* ---------- deterministic value noise ---------- */
class Noise {
  constructor(seed = 1337) {
    this.seed = seed;
    this.p = new Uint8Array(512);
    let s = seed >>> 0;
    const perm = [...Array(256).keys()];
    for (let i = 255; i > 0; i--) {
      s = (s * 1664525 + 1013904223) >>> 0;
      const j = s % (i + 1);
      [perm[i], perm[j]] = [perm[j], perm[i]];
    }
    for (let i = 0; i < 512; i++) this.p[i] = perm[i & 255];
  }
  hash(x, y) {
    const p = this.p;
    return p[(p[x & 255] + (y & 255)) & 511] / 255;
  }
  // smooth value noise in [-1,1]
  noise2(x, y) {
    const xi = Math.floor(x), yi = Math.floor(y);
    const xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = this.hash(xi, yi), b = this.hash(xi + 1, yi);
    const c = this.hash(xi, yi + 1), d = this.hash(xi + 1, yi + 1);
    const top = a + (b - a) * u, bot = c + (d - c) * u;
    return (top + (bot - top) * v) * 2 - 1;
  }
  fbm(x, y, oct = 4, lac = 2.03, gain = 0.5) {
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let i = 0; i < oct; i++) {
      sum += this.noise2(x * freq, y * freq) * amp;
      norm += amp; amp *= gain; freq *= lac;
    }
    return sum / norm;
  }
  ridged(x, y, oct = 3) {
    let amp = 1, freq = 1, sum = 0, norm = 0;
    for (let i = 0; i < oct; i++) {
      sum += (1 - Math.abs(this.noise2(x * freq, y * freq))) * amp;
      norm += amp; amp *= 0.5; freq *= 2.1;
    }
    return sum / norm;
  }
}

/* ---------- canvas textures ---------- */
const Tex = {
  _cache: {},
  canvas(size, draw) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d'), size);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    return t;
  },
  softCircle() {
    if (this._cache.soft) return this._cache.soft;
    this._cache.soft = this.canvas(64, (g, s) => {
      const r = s / 2;
      const gr = g.createRadialGradient(r, r, 0, r, r, r);
      gr.addColorStop(0, 'rgba(255,255,255,1)');
      gr.addColorStop(0.35, 'rgba(255,255,255,.75)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
    });
    return this._cache.soft;
  },
  blob() {
    if (this._cache.blob) return this._cache.blob;
    this._cache.blob = this.canvas(64, (g, s) => {
      const r = s / 2;
      const gr = g.createRadialGradient(r, r, 0, r, r, r);
      gr.addColorStop(0, 'rgba(255,255,255,.95)');
      gr.addColorStop(0.5, 'rgba(255,255,255,.45)');
      gr.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
    });
    return this._cache.blob;
  },
  footprint() {
    if (this._cache.fp) return this._cache.fp;
    this._cache.fp = this.canvas(64, (g, s) => {
      g.clearRect(0, 0, s, s);
      g.fillStyle = 'rgba(190,220,240,1)';
      // sole
      g.beginPath(); g.ellipse(32, 40, 13, 18, 0, 0, Math.PI * 2); g.fill();
      // toes
      for (let i = 0; i < 3; i++) {
        g.beginPath(); g.ellipse(23 + i * 9, 15 + Math.abs(i - 1) * 4, 3.4, 5, 0, 0, Math.PI * 2); g.fill();
      }
      // blur edges
      g.globalCompositeOperation = 'destination-out';
      g.filter = 'blur(3px)';
      g.beginPath(); g.ellipse(32, 36, 15, 20, 0, 0, Math.PI * 2); g.fill();
    });
    return this._cache.fp;
  },
  pawPrint() {
    if (this._cache.paw) return this._cache.paw;
    this._cache.paw = this.canvas(64, (g, s) => {
      g.clearRect(0, 0, s, s);
      g.fillStyle = 'rgba(200,228,246,1)';
      g.beginPath(); g.ellipse(32, 40, 15, 13, 0, 0, Math.PI * 2); g.fill();
      for (let i = 0; i < 4; i++) {
        const a = -0.9 + i * 0.6;
        g.beginPath(); g.ellipse(32 + Math.sin(a) * 17, 26 - Math.cos(a) * 5, 5, 6.5, a, 0, Math.PI * 2); g.fill();
      }
      g.globalCompositeOperation = 'destination-out';
      g.filter = 'blur(2.5px)';
      g.beginPath(); g.ellipse(32, 34, 18, 20, 0, 0, Math.PI * 2); g.fill();
    });
    return this._cache.paw;
  },
  flare() {
    if (this._cache.flare) return this._cache.flare;
    this._cache.flare = this.canvas(128, (g, s) => {
      const r = s / 2;
      const gr = g.createRadialGradient(r, r, 0, r, r, r);
      gr.addColorStop(0, 'rgba(255,240,210,1)');
      gr.addColorStop(0.2, 'rgba(255,180,90,.85)');
      gr.addColorStop(0.5, 'rgba(255,110,40,.3)');
      gr.addColorStop(1, 'rgba(255,80,20,0)');
      g.fillStyle = gr; g.fillRect(0, 0, s, s);
    });
    return this._cache.flare;
  }
};

/* ---------- tiny procedural audio ---------- */
class AudioSys {
  constructor() { this.ready = false; this.muted = false; this.master = null; }
  init() {
    if (this.ready) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(this.ctx.destination);
    // open mountain air: a long, dark, quiet tail sent from the loud one-shots
    this.rev = this.ctx.createConvolver();
    this.rev.buffer = this._impulse(2.6, 3.2);
    this.revSend = this.ctx.createGain(); this.revSend.gain.value = 0.32;
    this.revSend.connect(this.rev); this.rev.connect(this.master);
    this.ready = true;
    this._wind();
  }
  resume() { if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume(); }
  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : 0.55, this.ctx.currentTime, 0.1);
  }
  _impulse(sec, decay) {
    const n = Math.floor(this.ctx.sampleRate * sec);
    const b = this.ctx.createBuffer(2, n, this.ctx.sampleRate);
    for (let ch = 0; ch < 2; ch++) {
      const d = b.getChannelData(ch);
      let lp = 0;
      for (let i = 0; i < n; i++) {
        lp += (Math.random() * 2 - 1 - lp) * 0.35; // darken the tail
        d[i] = lp * Math.pow(1 - i / n, decay);
      }
    }
    return b;
  }
  // connect a voice to the dry bus and, optionally, the reverb send
  _route(node, wet = 0, pan = 0) {
    let out = node;
    if (pan && this.ctx.createStereoPanner) {
      const p = this.ctx.createStereoPanner(); p.pan.value = U.clamp(pan, -1, 1);
      node.connect(p); out = p;
    }
    out.connect(this.master);
    if (wet > 0) { const w = this.ctx.createGain(); w.gain.value = wet; out.connect(w); w.connect(this.revSend); }
  }
  _noiseBuffer(sec = 2) {
    const b = this.ctx.createBuffer(1, this.ctx.sampleRate * sec, this.ctx.sampleRate);
    const d = b.getChannelData(0);
    let last = 0;
    for (let i = 0; i < d.length; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2 * 0.6;
    }
    return b;
  }
  _wind() {
    const c = this.ctx;
    const src = c.createBufferSource();
    src.buffer = this._noiseBuffer(4); src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 480; bp.Q.value = 0.7;
    const lp = c.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1100;
    const g = c.createGain(); g.gain.value = 0.16;
    const lfo = c.createOscillator(); lfo.frequency.value = 0.08;
    const lfoG = c.createGain(); lfoG.gain.value = 0.09;
    lfo.connect(lfoG).connect(g.gain);
    src.connect(bp).connect(lp).connect(g).connect(this.master);
    src.start(); lfo.start();
    this.windGain = g; this.windFilter = bp;
  }
  setWind(intensity, alt) {
    if (!this.ready || !this.windGain) return;
    const t = this.ctx.currentTime;
    this.windGain.gain.setTargetAtTime(0.10 + intensity * 0.5, t, 0.4);
    this.windFilter.frequency.setTargetAtTime(360 + intensity * 700 + alt * 2, t, 0.5);
  }
  _env(g, t, a, d, peak = 1) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }
  tone(freq, dur = 0.15, type = 'sine', vol = 0.18, slide = 0) {
    if (!this.ready || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(30, freq + slide), t + dur);
    this._env(g, t, 0.008, dur, vol);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + dur + 0.05);
  }
  noiseBurst(dur = 0.12, freq = 900, q = 1.2, vol = 0.16, type = 'bandpass') {
    if (!this.ready || this.muted) return;
    const t = this.ctx.currentTime;
    const s = this.ctx.createBufferSource(); s.buffer = this._noiseBuffer(0.4);
    const f = this.ctx.createBiquadFilter(); f.type = type; f.frequency.value = freq; f.Q.value = q;
    const g = this.ctx.createGain(); this._env(g, t, 0.004, dur, vol);
    s.connect(f).connect(g).connect(this.master);
    s.start(t); s.stop(t + dur + 0.1);
  }
  step(snow = true, vol = 1) {
    if (!this.ready || this.muted) return;
    // squeak-crunch of compacted snow plus a soft low thud, pitch varied per step
    const f = 1500 + Math.random() * 1700;
    this.noiseBurst(0.07 + Math.random() * 0.05, snow ? f : 500, 1.6, 0.06 * vol);
    this.noiseBurst(0.12, 190 + Math.random() * 60, 0.7, 0.05 * vol, 'lowpass');
  }
  land(power = 1) {
    this.noiseBurst(0.2, 220, 0.6, 0.16 * power, 'lowpass');
    this.tone(70, 0.16, 'sine', 0.1 * power, -30);
  }
  eat() { for (let i = 0; i < 3; i++) setTimeout(() => this.noiseBurst(0.06, 900 + Math.random() * 500, 2, 0.07), i * 120); }
  heartbeat(v = 1) {
    this.tone(58, 0.14, 'sine', 0.2 * v, -18);
    setTimeout(() => this.tone(52, 0.18, 'sine', 0.15 * v, -16), 170);
  }
  pickup() { this.tone(660, 0.09, 'triangle', 0.1); setTimeout(() => this.tone(990, 0.14, 'triangle', 0.09), 70); }
  craft() { this.tone(320, 0.1, 'square', 0.06); setTimeout(() => this.tone(480, 0.16, 'square', 0.05), 90); }
  hit() { this.noiseBurst(0.13, 260, 0.6, 0.28, 'lowpass'); this.tone(90, 0.12, 'sine', 0.16, -40); }
  chop() { this.noiseBurst(0.12, 700, 1.4, 0.2); }
  shot() { this.noiseBurst(0.09, 1800, 0.7, 0.3); this.tone(72, 0.16, 'square', 0.2, -30); }
  reload() { this.tone(210, 0.05, 'square', 0.06); setTimeout(() => this.tone(330, 0.07, 'square', 0.05), 130); }
  breakTool() { this.noiseBurst(0.2, 320, 0.9, 0.18, 'lowpass'); this.tone(150, 0.22, 'sawtooth', 0.08, -60); }
  hurt() { this.tone(180, 0.22, 'sawtooth', 0.12, -70); this.noiseBurst(0.16, 400, 0.8, 0.1); }
  howl(pan = 0, far = 1) {
    if (!this.ready || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 1500 - far * 700;
    o.type = 'triangle'; o.frequency.setValueAtTime(360, t);
    o.frequency.linearRampToValueAtTime(640, t + 0.7);
    o.frequency.linearRampToValueAtTime(590, t + 1.7);
    o.frequency.linearRampToValueAtTime(380, t + 3.0);
    const vib = this.ctx.createOscillator(); vib.frequency.value = 5.5;
    const vg = this.ctx.createGain(); vg.gain.value = 9;
    vib.connect(vg).connect(o.frequency);
    const v = 0.1 / (0.6 + far);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(v, t + 0.6);
    g.gain.linearRampToValueAtTime(v * 0.8, t + 2.0);
    g.gain.linearRampToValueAtTime(0.0001, t + 3.1);
    o.connect(lp).connect(g);
    this._route(g, 0.9, pan);
    o.start(t); vib.start(t); o.stop(t + 3.2); vib.stop(t + 3.2);
  }
  roar() {
    if (!this.ready || this.muted) return;
    const t = this.ctx.currentTime;
    const o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.type = 'sawtooth'; o.frequency.setValueAtTime(78, t);
    o.frequency.linearRampToValueAtTime(52, t + 1.1);
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 420;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.34, t + 0.12);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.3);
    o.connect(f).connect(g);
    this._route(g, 0.55);
    o.start(t); o.stop(t + 1.4);
    this.noiseBurst(0.9, 220, 0.5, 0.13, 'lowpass');
  }
  chitter() {
    for (let i = 0; i < 4; i++) setTimeout(() => this.tone(1200 + Math.random() * 700, 0.05, 'square', 0.04), i * 55);
  }
  crackle() { this.noiseBurst(0.05, 2400, 0.7, 0.03); }
}

const AUDIO = new AudioSys();
