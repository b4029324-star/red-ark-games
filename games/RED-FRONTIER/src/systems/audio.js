const PENTA = [0, 3, 5, 7, 10, 12, 15, 17, 19, 22];

export class Audio {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.musicTimer = 2.5;
    this.musicOn = true;
    this.intensity = 0;
    this.muted = false;
    this.windLevel = 1;
  }

  unlock() {
    if (this.ready) {
      if (this.ctx.state === 'suspended') this.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    const ctx = this.ctx = new AC();
    this.master = ctx.createGain();
    this.master.gain.value = 0.7;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16;
    this.comp.ratio.value = 4;
    this.master.connect(this.comp).connect(ctx.destination);

    // reusable noise
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      data[i] = last * 3.5;
    }
    this.noiseBuf = buf;

    // wind bed
    const wind = ctx.createBufferSource();
    wind.buffer = buf;
    wind.loop = true;
    const wf = ctx.createBiquadFilter();
    wf.type = 'bandpass';
    wf.frequency.value = 420;
    wf.Q.value = 0.6;
    const wg = ctx.createGain();
    wg.gain.value = 0.05;
    wind.connect(wf).connect(wg).connect(this.master);
    wind.start();
    this.windGain = wg;
    this.windFilter = wf;
    // slow gust LFO
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.07;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.022;
    lfo.connect(lfoGain).connect(wg.gain);
    lfo.start();

    // low drone for the score
    this.droneGain = ctx.createGain();
    this.droneGain.gain.value = 0.0;
    this.droneGain.connect(this.master);
    for (const [f, d] of [[55, 0], [82.4, 4], [110, -3]]) {
      const o = ctx.createOscillator();
      o.type = 'triangle';
      o.frequency.value = f;
      o.detune.value = d;
      const g = ctx.createGain();
      g.gain.value = 0.3;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 300;
      o.connect(g).connect(lp).connect(this.droneGain);
      o.start();
    }
    this.ready = true;
  }

  setMuted(m) {
    this.muted = m;
    if (this.master) this.master.gain.value = m ? 0 : 0.7;
  }

  noise(dur, type, f0, f1, gain, when = 0, q = 1) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + when;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    src.playbackRate.value = 0.8 + Math.random() * 0.4;
    const f = ctx.createBiquadFilter();
    f.type = type;
    f.frequency.setValueAtTime(f0, t);
    f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), t + dur);
    f.Q.value = q;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g).connect(this.master);
    src.start(t, Math.random() * 1.2);
    src.stop(t + dur + 0.05);
  }

  tone(freq, dur, gain = 0.2, type = 'sine', when = 0, slideTo = null) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + when;
    const o = ctx.createOscillator();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.master);
    o.start(t);
    o.stop(t + dur + 0.05);
  }

  gunshot(kind = 'revolver') {
    if (!this.ready) return;
    if (kind === 'rifle') {
      this.noise(0.34, 'lowpass', 4200, 180, 0.95, 0, 0.7);
      this.tone(150, 0.18, 0.32, 'triangle', 0, 52);
      this.noise(0.6, 'highpass', 1400, 300, 0.12, 0.02, 0.5); // tail
    } else {
      this.noise(0.24, 'bandpass', 2600, 260, 0.9, 0, 0.8);
      this.tone(210, 0.12, 0.3, 'triangle', 0, 70);
      this.noise(0.42, 'highpass', 1800, 400, 0.09, 0.015, 0.5);
    }
  }

  dryFire() { this.tone(1800, 0.03, 0.12, 'square'); }
  reload() {
    this.tone(900, 0.035, 0.1, 'square');
    this.tone(600, 0.04, 0.09, 'square', 0.16);
    this.noise(0.06, 'highpass', 3000, 1600, 0.14, 0.34);
    this.tone(1200, 0.03, 0.08, 'square', 0.36);
  }
  hit() { this.tone(120, 0.09, 0.22, 'triangle', 0, 60); this.noise(0.08, 'lowpass', 900, 200, 0.2); }
  headshot() { this.tone(2200, 0.1, 0.12, 'sine'); this.noise(0.2, 'bandpass', 900, 300, 0.25, 0, 2); }
  hurt() { this.tone(90, 0.24, 0.28, 'sawtooth', 0, 45); this.noise(0.16, 'lowpass', 600, 120, 0.3); }
  hoof(vol = 0.14) { this.tone(72, 0.07, vol, 'sine', 0, 46); this.noise(0.06, 'lowpass', 700, 200, vol * 0.6); }
  step() { this.noise(0.09, 'lowpass', 500, 160, 0.06); }
  whinny() {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(420, t);
    o.frequency.linearRampToValueAtTime(680, t + 0.08);
    o.frequency.linearRampToValueAtTime(380, t + 0.4);
    o.frequency.linearRampToValueAtTime(500, t + 0.62);
    const vib = ctx.createOscillator();
    vib.frequency.value = 18;
    const vg = ctx.createGain();
    vg.gain.value = 40;
    vib.connect(vg).connect(o.frequency);
    const f = ctx.createBiquadFilter();
    f.type = 'bandpass'; f.frequency.value = 1100; f.Q.value = 2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.16, t + 0.05);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.7);
    o.connect(f).connect(g).connect(this.master);
    o.start(t); vib.start(t); o.stop(t + 0.75); vib.stop(t + 0.75);
  }
  ui() { this.tone(660, 0.06, 0.08, 'triangle'); }
  coin() { this.tone(880, 0.07, 0.1, 'triangle'); this.tone(1320, 0.12, 0.09, 'triangle', 0.07); }
  sting(kind = 'good') {
    if (!this.ready) return;
    if (kind === 'bad') {
      this.tone(110, 0.9, 0.22, 'sawtooth', 0, 62);
      this.tone(116, 0.9, 0.16, 'sawtooth');
    } else if (kind === 'mission') {
      [220, 330, 440].forEach((f, i) => this.tone(f, 1.4, 0.1, 'triangle', i * 0.12));
    } else {
      [440, 554, 659, 880].forEach((f, i) => this.tone(f, 0.5, 0.1, 'triangle', i * 0.09));
    }
  }
  deadEye(on) { if (on) this.tone(55, 0.6, 0.14, 'sine', 0, 42); }

  update(dt, { wind = 1, intensity = 0, night = 0 } = {}) {
    if (!this.ready) return;
    this.intensity += (intensity - this.intensity) * Math.min(1, dt * 0.7);
    const target = 0.035 + this.intensity * 0.03 + night * 0.01;
    this.windGain.gain.value += (target * wind - this.windGain.gain.value) * Math.min(1, dt);
    this.droneGain.gain.value += ((0.05 + this.intensity * 0.1) - this.droneGain.gain.value) * Math.min(1, dt * 0.5);
    if (!this.musicOn) return;
    this.musicTimer -= dt;
    if (this.musicTimer <= 0) {
      this.musicTimer = 3.2 + Math.random() * 5 - this.intensity * 1.4;
      const octave = Math.random() < 0.35 ? 110 : 220;
      const note = PENTA[Math.floor(Math.random() * PENTA.length)];
      const f = octave * Math.pow(2, note / 12);
      this.pluck(f, 0.055 + this.intensity * 0.03);
      if (Math.random() < 0.4) this.pluck(f * 1.5, 0.03);
    }
  }

  pluck(freq, gain) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime;
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = 'sine';
    o2.frequency.value = freq * 2.01;
    const f = ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(2400, t);
    f.frequency.exponentialRampToValueAtTime(400, t + 0.9);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 1.1);
    o.connect(f); o2.connect(f);
    f.connect(g).connect(this.master);
    o.start(t); o2.start(t);
    o.stop(t + 1.2); o2.stop(t + 1.2);
  }
}
