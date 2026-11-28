// All audio is synthesized with WebAudio so the game ships without asset files.
export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.enabled = true;
    this.master = null;
    this.noiseBuffer = null;
    this.engine = null;
    this.weld = null;
    this.pour = null;
    this.wind = null;
    this.lastCrackle = 0;
  }

  init() {
    if (this.ctx) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { this.enabled = false; return; }
    const ctx = (this.ctx = new AC());
    this.master = ctx.createGain();
    this.master.gain.value = 0.55;
    this.master.connect(ctx.destination);

    // One second of white noise reused by every noise-based sound.
    const len = ctx.sampleRate;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    this.noiseBuffer = buf;
    this.buildWind();
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume();
  }

  setMuted(m) {
    this.enabled = !m;
    if (this.master) this.master.gain.value = m ? 0 : 0.55;
  }

  noiseSource() {
    const s = this.ctx.createBufferSource();
    s.buffer = this.noiseBuffer;
    s.loop = true;
    return s;
  }

  buildWind() {
    const ctx = this.ctx;
    const src = this.noiseSource();
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 0.6;
    const g = ctx.createGain(); g.gain.value = 0.035;
    src.connect(lp).connect(g).connect(this.master);
    src.start();
    this.wind = { src, lp, g };
  }

  burst({ dur = 0.12, freq = 800, q = 1, gain = 0.4, type = 'bandpass', sweepTo = null, attack = 0.005 }) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    src.playbackRate.value = 0.8 + Math.random() * 0.6;
    const f = ctx.createBiquadFilter();
    f.type = type; f.frequency.value = freq; f.Q.value = q;
    if (sweepTo) f.frequency.exponentialRampToValueAtTime(Math.max(40, sweepTo), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t); src.stop(t + dur + 0.02);
  }

  tone({ freq = 220, dur = 0.2, gain = 0.2, type = 'sine', slideTo = null, attack = 0.005 }) {
    if (!this.ctx || !this.enabled) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = type; o.frequency.value = freq;
    if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(gain, t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  sfx(name, volume = 1) {
    if (!this.ctx || !this.enabled) return;
    switch (name) {
      case 'clank':
        this.burst({ dur: 0.22, freq: 1700, q: 3, gain: 0.5 * volume, sweepTo: 500 });
        this.tone({ freq: 420, dur: 0.18, gain: 0.16 * volume, type: 'triangle', slideTo: 190 });
        break;
      case 'thud':
        this.burst({ dur: 0.18, freq: 200, q: 0.9, gain: 0.45 * volume, type: 'lowpass' });
        this.tone({ freq: 90, dur: 0.16, gain: 0.3 * volume, slideTo: 45 });
        break;
      case 'pickup':
        this.burst({ dur: 0.09, freq: 900, q: 1.4, gain: 0.22 * volume });
        this.tone({ freq: 660, dur: 0.08, gain: 0.08 * volume, type: 'triangle', slideTo: 880 });
        break;
      case 'step':
        this.burst({ dur: 0.11, freq: 500 + Math.random() * 200, q: 1.2, gain: 0.12 * volume, type: 'lowpass' });
        break;
      case 'ui':
        this.tone({ freq: 880, dur: 0.06, gain: 0.08 * volume, type: 'square' });
        break;
      case 'weldDone':
        this.burst({ dur: 0.3, freq: 2400, q: 2, gain: 0.4 * volume, sweepTo: 700 });
        this.tone({ freq: 330, dur: 0.25, gain: 0.18 * volume, type: 'triangle', slideTo: 660 });
        break;
      case 'spark':
        this.burst({ dur: 0.06, freq: 3200 + Math.random() * 2000, q: 4, gain: 0.16 * volume });
        break;
      case 'unweld':
        this.burst({ dur: 0.25, freq: 1200, q: 2.5, gain: 0.35 * volume, sweepTo: 300 });
        this.tone({ freq: 220, dur: 0.2, gain: 0.12, type: 'sawtooth', slideTo: 110 });
        break;
      case 'pour':
        this.glug();
        break;
      case 'slosh':
        this.burst({ dur: 0.25, freq: 420, q: 1.5, gain: 0.16 * volume, type: 'lowpass', sweepTo: 700 });
        break;
      case 'error':
        this.tone({ freq: 180, dur: 0.18, gain: 0.16 * volume, type: 'square', slideTo: 120 });
        break;
      case 'start':
        this.burst({ dur: 0.7, freq: 160, q: 0.7, gain: 0.35, type: 'lowpass' });
        this.tone({ freq: 60, dur: 0.6, gain: 0.25, type: 'sawtooth', slideTo: 140 });
        break;
      case 'stall':
        this.tone({ freq: 140, dur: 0.5, gain: 0.2, type: 'sawtooth', slideTo: 40 });
        break;
      case 'growl':
        this.tone({ freq: 92, dur: 0.85, gain: 0.16 * volume, type: 'sawtooth', slideTo: 54, attack: 0.12 });
        this.burst({ dur: 0.8, freq: 260, q: 1.1, gain: 0.14 * volume, type: 'lowpass', sweepTo: 150, attack: 0.15 });
        break;
      case 'bite':
        this.burst({ dur: 0.13, freq: 1100, q: 1.6, gain: 0.4 * volume, sweepTo: 300 });
        this.tone({ freq: 130, dur: 0.2, gain: 0.22 * volume, type: 'sawtooth', slideTo: 55 });
        break;
      case 'bark':
        this.tone({ freq: 300, dur: 0.1, gain: 0.3 * volume, type: 'sawtooth', slideTo: 190 });
        this.burst({ dur: 0.12, freq: 900, q: 1.2, gain: 0.16 * volume, sweepTo: 420 });
        setTimeout(() => {
          this.tone({ freq: 340, dur: 0.09, gain: 0.24 * volume, type: 'sawtooth', slideTo: 210 });
        }, 130);
        break;
      case 'whine':
        this.tone({ freq: 620, dur: 0.34, gain: 0.1 * volume, type: 'sine', slideTo: 880, attack: 0.06 });
        break;
      case 'upgrade':
        [523, 659, 784].forEach((f, i) => setTimeout(() => this.tone({ freq: f, dur: 0.12, gain: 0.1 * volume, type: 'triangle' }), i * 90));
        break;
      default:
        break;
    }
  }

  glug() {
    const t = this.ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      const start = t + i * 0.09;
      o.frequency.setValueAtTime(150 + Math.random() * 90, start);
      o.frequency.exponentialRampToValueAtTime(70, start + 0.12);
      g.gain.setValueAtTime(0.0001, start);
      g.gain.linearRampToValueAtTime(0.14, start + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
      o.connect(g).connect(this.master);
      o.start(start); o.stop(start + 0.16);
    }
  }

  startEngine() {
    if (!this.ctx || this.engine) return;
    const ctx = this.ctx;
    const out = ctx.createGain(); out.gain.value = 0;
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700; lp.Q.value = 2;
    const o1 = ctx.createOscillator(); o1.type = 'sawtooth'; o1.frequency.value = 50;
    const o2 = ctx.createOscillator(); o2.type = 'square'; o2.frequency.value = 25;
    const g2 = ctx.createGain(); g2.gain.value = 0.35;
    const rumble = this.noiseSource();
    const rg = ctx.createGain(); rg.gain.value = 0.25;
    const rl = ctx.createBiquadFilter(); rl.type = 'lowpass'; rl.frequency.value = 180;
    rumble.connect(rl).connect(rg).connect(lp);
    o1.connect(lp); o2.connect(g2).connect(lp);
    lp.connect(out).connect(this.master);
    o1.start(); o2.start(); rumble.start();
    this.engine = { out, lp, o1, o2, rg, rumble };
  }

  setEngine(rpm01, load, running) {
    if (!this.engine) return;
    const t = this.ctx.currentTime;
    const e = this.engine;
    const target = running ? 0.10 + load * 0.16 : 0;
    e.out.gain.setTargetAtTime(target, t, 0.12);
    const f = 42 + rpm01 * 118;
    e.o1.frequency.setTargetAtTime(f, t, 0.08);
    e.o2.frequency.setTargetAtTime(f * 0.5, t, 0.08);
    e.lp.frequency.setTargetAtTime(500 + rpm01 * 1900, t, 0.1);
    e.rg.gain.setTargetAtTime(0.12 + load * 0.3, t, 0.15);
  }

  stopEngineSound() {
    if (!this.engine) return;
    this.engine.out.gain.setTargetAtTime(0, this.ctx.currentTime, 0.2);
  }

  startWeld() {
    if (!this.ctx || this.weld) return;
    const ctx = this.ctx;
    const src = this.noiseSource();
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2600; bp.Q.value = 1.1;
    const g = ctx.createGain(); g.gain.value = 0.0001;
    src.connect(bp).connect(g).connect(this.master);
    src.start();
    const buzz = ctx.createOscillator(); buzz.type = 'sawtooth'; buzz.frequency.value = 120;
    const bg = ctx.createGain(); bg.gain.value = 0.02;
    buzz.connect(bg).connect(this.master); buzz.start();
    g.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 0.15);
    this.weld = { src, bp, g, buzz, bg };
    this.lastCrackle = 0;
  }

  updateWeld(dt, intensity) {
    if (!this.weld) return;
    this.lastCrackle -= dt;
    if (this.lastCrackle <= 0) {
      this.lastCrackle = 0.03 + Math.random() * 0.16;
      this.burst({ dur: 0.05, freq: 2400 + Math.random() * 3200, q: 5, gain: 0.1 + Math.random() * 0.12 });
    }
    this.weld.bp.frequency.setTargetAtTime(2200 + intensity * 1800, this.ctx.currentTime, 0.05);
  }

  stopWeld() {
    if (!this.weld) return;
    const { g, buzz, bg, src } = this.weld;
    const t = this.ctx.currentTime;
    g.gain.setTargetAtTime(0.0001, t, 0.05);
    bg.gain.setTargetAtTime(0.0001, t, 0.05);
    setTimeout(() => { try { src.stop(); buzz.stop(); } catch (e) { /* already stopped */ } }, 260);
    this.weld = null;
  }

  startPour() {
    if (!this.ctx || this.pour) return;
    const src = this.noiseSource();
    const lp = this.ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
    const g = this.ctx.createGain(); g.gain.value = 0.0001;
    src.connect(lp).connect(g).connect(this.master);
    src.start();
    g.gain.linearRampToValueAtTime(0.09, this.ctx.currentTime + 0.12);
    this.pour = { src, g, lp, nextGlug: 0 };
  }

  updatePour(dt) {
    if (!this.pour) return;
    this.pour.nextGlug -= dt;
    if (this.pour.nextGlug <= 0) {
      this.pour.nextGlug = 0.22 + Math.random() * 0.2;
      this.glug();
    }
  }

  stopPour() {
    if (!this.pour) return;
    const { g, src } = this.pour;
    g.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.06);
    setTimeout(() => { try { src.stop(); } catch (e) { /* already stopped */ } }, 250);
    this.pour = null;
  }

  setWind(strength) {
    if (!this.wind) return;
    this.wind.g.gain.setTargetAtTime(0.02 + strength * 0.05, this.ctx.currentTime, 0.5);
    this.wind.lp.frequency.setTargetAtTime(320 + strength * 500, this.ctx.currentTime, 0.5);
  }
}
