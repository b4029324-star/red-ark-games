/* Procedural spatial-ish audio: synthesized engines, surface noise, one-shots. */

export class GameAudio {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.muted = false;
    this.volume = 0.75;
    this.engine = null;
  }

  init() {
    if (this.ctx) { this.resume(); return; }
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = new AC();
    this.ctx = ctx;

    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : this.volume;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18;
    comp.knee.value = 22;
    comp.ratio.value = 4;
    comp.attack.value = 0.004;
    comp.release.value = 0.18;
    master.connect(comp);
    comp.connect(ctx.destination);
    this.master = master;

    // noise buffer (2s)
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2 + w * 0.4;
    }
    this.noiseBuf = buf;
    this.ready = true;
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.setTargetAtTime(m ? 0 : this.volume, this.ctx.currentTime, 0.05);
  }

  setVolume(v) {
    this.volume = v;
    if (this.master && !this.muted) this.master.gain.setTargetAtTime(v, this.ctx.currentTime, 0.05);
  }

  /* ---------- engine ---------- */

  startEngine(spec) {
    if (!this.ready) return;
    this.stopEngine();
    const ctx = this.ctx;
    const s = spec.sound;
    const g = ctx.createGain();
    g.gain.value = 0;
    g.connect(this.master);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 900;
    lp.Q.value = 3.2;
    lp.connect(g);

    const nodes = [];
    const mk = (type, mul, gain, detune = 0) => {
      const o = ctx.createOscillator();
      o.type = type;
      o.frequency.value = 40 * mul;
      o.detune.value = detune;
      const og = ctx.createGain();
      og.gain.value = gain;
      o.connect(og); og.connect(lp);
      o.start();
      nodes.push(o);
      return o;
    };

    const engine = { spec, g, lp, oscs: [], extra: [], nodes };
    if (s.base === '2t') {
      engine.oscs.push({ o: mk('sawtooth', 1, 0.5), mul: 1 });
      engine.oscs.push({ o: mk('square', 2.01, 0.18), mul: 2.01 });
      engine.oscs.push({ o: mk('sawtooth', 3.02, 0.12, 8), mul: 3.02 });
      lp.frequency.value = 1400;
    } else if (s.base === '4t') {
      engine.oscs.push({ o: mk('sawtooth', 0.5, 0.4), mul: 0.5 });
      engine.oscs.push({ o: mk('triangle', 1, 0.34), mul: 1 });
      engine.oscs.push({ o: mk('sawtooth', 2, 0.14), mul: 2 });
      lp.frequency.value = 900;
    } else {
      // electric: motor whine, no combustion harmonics
      engine.oscs.push({ o: mk('sine', 6, 0.28), mul: 6 });
      engine.oscs.push({ o: mk('sine', 12.5, 0.12), mul: 12.5 });
      engine.oscs.push({ o: mk('triangle', 3, 0.16), mul: 3 });
      lp.frequency.value = 5200;
    }

    // intake / surface noise bed
    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    n.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 700;
    bp.Q.value = 0.9;
    const ng = ctx.createGain();
    ng.gain.value = 0;
    n.connect(bp); bp.connect(ng); ng.connect(this.master);
    n.start();
    engine.noise = { src: n, bp, gain: ng };

    this.engine = engine;
  }

  stopEngine() {
    if (!this.engine) return;
    const e = this.engine;
    try {
      e.nodes.forEach((n) => { try { n.stop(); } catch (_) {} });
      e.noise.src.stop();
    } catch (_) {}
    e.g.disconnect();
    e.noise.gain.disconnect();
    this.engine = null;
  }

  updateEngine(rpm, throttle, speed, slip, surfaceId, airborne) {
    const e = this.engine;
    if (!e) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const spec = e.spec;
    const maxR = spec.maxRpm || 9000;
    const f0 = Math.max(8, (rpm / 60) * (spec.base === '4t' ? 1.0 : 1.15));
    for (const { o, mul } of e.oscs) {
      const target = f0 * mul;
      o.frequency.setTargetAtTime(target, t, 0.045);
    }
    const load = 0.28 + throttle * 0.62;
    const rev = Math.min(1, rpm / maxR);
    e.g.gain.setTargetAtTime(0.16 + rev * 0.13, t, 0.08);
    e.lp.frequency.setTargetAtTime(
      (spec.base === 'ev' ? 2200 + rev * 4200 : 420 + rev * 2100) * (0.7 + throttle * 0.6),
      t, 0.06
    );
    e.noise.gain.gain.setTargetAtTime(
      (airborne ? 0.012 : 0.028) + Math.min(0.22, Math.abs(speed) * 0.004 + slip * 0.05),
      t, 0.08
    );
    const surfF = surfaceId === 0 || surfaceId === 1 ? 2600 : surfaceId === 3 ? 1500 : 780;
    e.noise.bp.frequency.setTargetAtTime(surfF * (0.6 + Math.min(1.6, Math.abs(speed) * 0.05)), t, 0.1);
    e.noise.bp.Q.setTargetAtTime(0.7 + slip * 0.25, t, 0.1);
    void load;
  }

  /* ---------- one shots ---------- */

  _env(dur, peak = 0.4) {
    const ctx = this.ctx;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
    g.connect(this.master);
    return { g, t };
  }

  thud(strength = 1) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const { g, t } = this._env(0.34, Math.min(0.9, 0.22 * strength));
    const o = ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(120, t);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.22);
    o.connect(g);
    o.start(t); o.stop(t + 0.36);

    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass'; f.frequency.value = 900;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.16 * Math.min(1.6, strength), t);
    ng.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
    n.connect(f); f.connect(ng); ng.connect(this.master);
    n.start(t); n.stop(t + 0.24);
  }

  whoosh(power = 1) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    n.playbackRate.value = 1.4;
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass';
    f.Q.value = 2.2;
    f.frequency.setValueAtTime(380, t);
    f.frequency.exponentialRampToValueAtTime(2400 * power, t + 0.3);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.08);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    n.connect(f); f.connect(g); g.connect(this.master);
    n.start(t); n.stop(t + 0.45);
  }

  blip(freq = 880, dur = 0.12, type = 'triangle', vol = 0.16) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0005, t + dur);
    o.connect(g); g.connect(this.master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  score(n) {
    const base = 520 + Math.min(8, n) * 70;
    this.blip(base, 0.1, 'triangle', 0.13);
    setTimeout(() => this.blip(base * 1.5, 0.14, 'triangle', 0.11), 70);
  }

  crash() {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = ctx.currentTime;
    const n = ctx.createBufferSource();
    n.buffer = this.noiseBuf;
    n.playbackRate.value = 0.7;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(2600, t);
    f.frequency.exponentialRampToValueAtTime(240, t + 0.7);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.4, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.75);
    n.connect(f); f.connect(g); g.connect(this.master);
    n.start(t); n.stop(t + 0.8);
    this.thud(2.2);
  }

  rev() {
    if (!this.engine) return;
    const e = this.engine;
    const t = this.ctx.currentTime;
    e.g.gain.setTargetAtTime(0.34, t, 0.05);
    e.g.gain.setTargetAtTime(0.2, t + 0.35, 0.2);
    this.blip(180, 0.3, 'sawtooth', 0.06);
  }
}
