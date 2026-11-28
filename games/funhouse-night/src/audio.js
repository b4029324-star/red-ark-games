export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.ready = false;
    this.time = 0;
    this.nextCreak = 6;
    this.nextLaugh = 14;
    this.nextCalliope = 2.5;
    this.heartTimer = 0;
    this.breathTimer = 0;
    this.breathIn = true;
    this.lowBatteryWarned = false;
  }

  init() {
    if (this.ready) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    const ctx = this.ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0.68;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -18; comp.knee.value = 16; comp.ratio.value = 5;
    comp.attack.value = 0.003; comp.release.value = 0.25;
    this.master.connect(comp).connect(ctx.destination);

    // shared noise buffer
    const len = ctx.sampleRate * 2;
    this.noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;

    // haunted delay bus
    this.delay = ctx.createDelay(1.0);
    this.delay.delayTime.value = 0.33;
    this.feedback = ctx.createGain(); this.feedback.gain.value = 0.34;
    const damp = ctx.createBiquadFilter(); damp.type = 'lowpass'; damp.frequency.value = 1800;
    this.delay.connect(damp).connect(this.feedback).connect(this.delay);
    this.delaySend = ctx.createGain(); this.delaySend.gain.value = 0.5;
    this.delaySend.connect(this.delay); this.delay.connect(this.master);

    this.ready = true;
    // resume may be pending; caller had a gesture
    ctx.resume();
  }

  get now() { return this.ctx ? this.ctx.currentTime : 0; }

  makeDistortion(amount = 20) {
    const n = 44100, curve = new Float32Array(n);
    for (let i = 0; i < n; i++) {
      const x = (i * 2) / n - 1;
      curve[i] = ((3 + amount) * x * 20 * Math.PI / 180) / (Math.PI + amount * Math.abs(x));
    }
    const ws = this.ctx.createWaveShaper(); ws.curve = curve; ws.oversample = '2x';
    return ws;
  }

  tone({ freq = 220, type = 'sine', dur = 0.4, vol = 0.15, attack = 0.01, decay = null, slideTo = null, filter = null, pan = 0, delay = 0, when = 0 }) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = this.now + when;
    const osc = ctx.createOscillator();
    osc.type = type; osc.frequency.setValueAtTime(freq, t);
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(1, slideTo), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
    const dec = decay ?? dur;
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(attack + 0.015, dec));
    let node = osc;
    let f = null;
    if (filter) {
      f = ctx.createBiquadFilter(); f.type = filter.type || 'lowpass'; f.frequency.value = filter.freq || 1200; f.Q.value = filter.q || 0.7;
      node.connect(f); node = f;
    }
    node.connect(g);
    const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan));
    g.connect(p).connect(this.master);
    let ds = null;
    if (delay > 0) { ds = ctx.createGain(); ds.gain.value = delay; p.connect(ds).connect(this.delaySend); }
    osc.onended = () => {
      for (const n of [osc, f, g, p, ds]) { try { n?.disconnect(); } catch { /* already released */ } }
    };
    osc.start(t); osc.stop(t + dur + 0.1);
  }

  noise({ dur = 0.3, vol = 0.1, type = 'bandpass', freq = 800, q = 0.8, attack = 0.005, pan = 0, slideTo = null, delay = 0, when = 0 }) {
    if (!this.ready) return;
    const ctx = this.ctx;
    const t = this.now + when;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(freq, t); f.Q.value = q;
    if (slideTo) f.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t + dur);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + attack);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(f).connect(g);
    const p = ctx.createStereoPanner(); p.pan.value = Math.max(-1, Math.min(1, pan));
    g.connect(p).connect(this.master);
    let ds = null;
    if (delay > 0) { ds = ctx.createGain(); ds.gain.value = delay; p.connect(ds).connect(this.delaySend); }
    src.onended = () => {
      for (const n of [src, f, g, p, ds]) { try { n?.disconnect(); } catch { /* already released */ } }
    };
    src.start(t); src.stop(t + dur + 0.05);
  }

  // ---------- AMBIENCE ----------
  calliope() {
    if (!this.ready) return;
    const melody = [392, 415.3, 466.2, 523.3, 466.2, 415.3, 349.2, 311.1, 392, 466.2, 587.3, 523.3];
    const start = 0.15;
    melody.forEach((f, i) => {
      const t = start + i * 0.46;
      this.tone({ freq: f, type: 'triangle', dur: 0.55, vol: 0.035, attack: 0.03, filter: { type: 'lowpass', freq: 1500 }, pan: -0.35, delay: 0.4, when: t });
      this.tone({ freq: f * 1.006, type: 'square', dur: 0.42, vol: 0.012, attack: 0.03, filter: { type: 'lowpass', freq: 900 }, pan: 0.2, delay: 0.3, when: t + 0.02 });
    });
    // warped bass pedal
    this.tone({ freq: 98, type: 'sawtooth', dur: 4.8, vol: 0.018, attack: 0.4, filter: { type: 'lowpass', freq: 220 }, when: 0.2, slideTo: 92 });
  }

  creak() {
    if (!this.ready) return;
    const pan = Math.random() * 1.6 - 0.8;
    const base = 180 + Math.random() * 260;
    this.noise({ dur: 0.9 + Math.random() * 0.9, vol: 0.035 + Math.random() * 0.03, type: 'bandpass', freq: base, q: 7, pan, slideTo: base * (0.55 + Math.random() * 0.5), delay: 0.5 });
    this.tone({ freq: base * 0.5, type: 'sine', dur: 0.6, vol: 0.012, pan, slideTo: base * 0.36, when: 0.1 });
  }

  laugh(volume = 0.09) {
    if (!this.ready) return;
    const pan = Math.random() * 1.4 - 0.7;
    const base = 280 + Math.random() * 120;
    const n = 5 + Math.floor(Math.random() * 4);
    for (let i = 0; i < n; i++) {
      const t = i * 0.16;
      const f = base * (1 - i * 0.045) + Math.sin(i * 2.1) * 18;
      this.tone({ freq: f, type: 'sawtooth', dur: 0.13, vol: volume * (0.7 + Math.random() * 0.4), attack: 0.01, filter: { type: 'bandpass', freq: 900, q: 4 }, pan, delay: 0.35, when: t });
      this.tone({ freq: f * 1.5, type: 'square', dur: 0.1, vol: volume * 0.25, filter: { type: 'lowpass', freq: 1800 }, pan, when: t });
    }
  }

  whisper() {
    if (!this.ready) return;
    this.noise({ dur: 1.4, vol: 0.03, type: 'bandpass', freq: 1600, q: 6, pan: Math.random() * 1.6 - 0.8, slideTo: 900, delay: 0.4 });
  }

  heartbeat(volume = 0.25) {
    if (!this.ready) return;
    const t = 0;
    this.tone({ freq: 58, type: 'sine', dur: 0.22, vol: volume, attack: 0.006, decay: 0.16, when: 0 });
    this.tone({ freq: 44, type: 'sine', dur: 0.28, vol: volume * 0.9, attack: 0.008, decay: 0.22, when: 0.15 });
    this.noise({ dur: 0.07, vol: volume * 0.15, type: 'lowpass', freq: 180, when: 0.01 });
    this.noise({ dur: 0.07, vol: volume * 0.12, type: 'lowpass', freq: 150, when: 0.16 });
  }

  breath(intense = false) {
    if (!this.ready) return;
    const vol = intense ? 0.075 : 0.035;
    const f = this.breathIn ? 620 : 360;
    this.noise({ dur: this.breathIn ? 0.5 : 0.6, vol, type: 'bandpass', freq: f, q: 1.1, attack: 0.09, slideTo: this.breathIn ? 380 : 220 });
    this.breathIn = !this.breathIn;
  }

  footstep(sprinting = false) {
    if (!this.ready) return;
    const pan = Math.random() * 0.3 - 0.15;
    this.noise({ dur: 0.11, vol: sprinting ? 0.055 : 0.032, type: 'lowpass', freq: 340, q: 0.8, pan });
    this.tone({ freq: 82 + Math.random() * 16, type: 'sine', dur: 0.09, vol: sprinting ? 0.06 : 0.035, attack: 0.003, decay: 0.07, pan });
  }

  flashlightClick(on = true, flicker = false) {
    if (!this.ready) return;
    this.noise({ dur: 0.035, vol: flicker ? 0.012 : 0.06, type: 'highpass', freq: 2400 });
    this.tone({ freq: on ? 1400 : 700, type: 'square', dur: 0.02, vol: 0.018 });
  }

  pickupKey() {
    if (!this.ready) return;
    [880, 1320, 1760].forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 0.35, vol: 0.05, when: i * 0.06, delay: 0.25 }));
    this.noise({ dur: 0.12, vol: 0.03, type: 'highpass', freq: 3200 });
  }

  pickupBattery() {
    if (!this.ready) return;
    this.tone({ freq: 180, type: 'square', dur: 0.18, vol: 0.05, slideTo: 520 });
    this.tone({ freq: 620, type: 'sine', dur: 0.3, vol: 0.04, when: 0.08 });
  }

  gateRattle() {
    if (!this.ready) return;
    for (let i = 0; i < 5; i++) this.noise({ dur: 0.1, vol: 0.05, type: 'bandpass', freq: 1700, q: 2, when: i * 0.05 + Math.random() * 0.03 });
    this.tone({ freq: 90, type: 'sine', dur: 0.4, vol: 0.05, slideTo: 60 });
  }

  gateUnlock() {
    if (!this.ready) return;
    this.noise({ dur: 0.3, vol: 0.08, type: 'bandpass', freq: 1800, q: 3 });
    this.tone({ freq: 120, type: 'sawtooth', dur: 1.2, vol: 0.06, slideTo: 55, filter: { type: 'lowpass', freq: 400 } });
    this.tone({ freq: 523, type: 'triangle', dur: 1.5, vol: 0.05, when: 0.4, delay: 0.5 });
    this.tone({ freq: 659, type: 'triangle', dur: 1.5, vol: 0.04, when: 0.65, delay: 0.5 });
  }

  honk() {
    if (!this.ready) return;
    const ws = this.makeDistortion(35);
    const ctx = this.ctx, t = this.now;
    for (const [f, d] of [[240, 0], [196, 0.015], [233, 0.01]]) {
      const osc = ctx.createOscillator(); osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, t + d); osc.frequency.exponentialRampToValueAtTime(f * 0.55, t + d + 0.65);
      const g = ctx.createGain(); g.gain.setValueAtTime(0.0001, t + d);
      g.gain.exponentialRampToValueAtTime(0.11, t + d + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.7);
      osc.connect(ws).connect(g).connect(this.master); osc.start(t + d); osc.stop(t + d + 0.8);
    }
    this.noise({ dur: 0.25, vol: 0.03, type: 'bandpass', freq: 1200, q: 2 });
  }

  mirrorSlam() {
    if (!this.ready) return;
    this.noise({ dur: 0.22, vol: 0.14, type: 'lowpass', freq: 500, q: 0.7 });
    this.noise({ dur: 0.6, vol: 0.055, type: 'highpass', freq: 2600, slideTo: 1400, delay: 0.3 });
    this.tone({ freq: 70, type: 'sine', dur: 0.4, vol: 0.12, slideTo: 38 });
    for (let i = 0; i < 8; i++) this.noise({ dur: 0.05, vol: 0.02, type: 'bandpass', freq: 3500 + Math.random() * 2200, q: 6, when: 0.08 + Math.random() * 0.5 });
  }

  stinger() {
    if (!this.ready) return;
    this.noise({ dur: 0.5, vol: 0.12, type: 'highpass', freq: 800 });
    this.tone({ freq: 1400, type: 'sawtooth', dur: 0.6, vol: 0.07, slideTo: 180, filter: { type: 'lowpass', freq: 2000 } });
    this.laugh(0.06);
  }

  lethalScare() {
    if (!this.ready) return;
    // violent screeching calliope + static
    this.noise({ dur: 2.8, vol: 0.22, type: 'bandpass', freq: 2200, q: 0.5, slideTo: 600 });
    const notes = [880, 932, 1174, 622, 740, 466, 1046, 784];
    notes.forEach((f, i) => {
      this.tone({ freq: f, type: 'sawtooth', dur: 2.6, vol: 0.065, attack: 0.005, filter: { type: 'lowpass', freq: 3000 }, slideTo: f * 0.55, pan: (i % 2 ? 0.5 : -0.5), when: i * 0.09 });
    });
    this.tone({ freq: 55, type: 'sawtooth', dur: 3, vol: 0.16, slideTo: 30, filter: { type: 'lowpass', freq: 200 } });
    this.noise({ dur: 3, vol: 0.1, type: 'lowpass', freq: 200 });
  }

  win() {
    if (!this.ready) return;
    const melody = [392, 466, 587, 784, 622, 523];
    melody.forEach((f, i) => this.tone({ freq: f, type: 'triangle', dur: 1.2, vol: 0.055, when: i * 0.28, delay: 0.6 }));
  }

  update(dt, state) {
    if (!this.ready) return;
    this.time += dt;
    const { proximity = 0, sprinting = false, stamina = 100, aggro = 0 } = state || {};

    // heartbeat
    if (proximity > 0.04 || aggro > 0.55) {
      const rate = 1.35 - proximity * 0.85 - aggro * 0.2;
      this.heartTimer -= dt;
      if (this.heartTimer <= 0) {
        this.heartTimer = Math.max(0.28, rate);
        this.heartbeat(0.12 + proximity * 0.28 + aggro * 0.08);
      }
    } else {
      this.heartTimer = 0.2;
    }

    // breathing
    if (sprinting || stamina < 30) {
      this.breathTimer -= dt;
      if (this.breathTimer <= 0) {
        this.breathTimer = sprinting ? 0.72 : 1.15;
        this.breath(sprinting || stamina < 18);
      }
    }

    if (this.time > this.nextCalliope) {
      this.calliope();
      this.nextCalliope = this.time + 13 + Math.random() * 9;
    }
    if (this.time > this.nextCreak) {
      this.creak();
      this.nextCreak = this.time + 7 + Math.random() * 14;
    }
    if (this.time > this.nextLaugh) {
      this.laugh(0.045 + proximity * 0.05);
      this.nextLaugh = this.time + 15 + Math.random() * 22 - proximity * 6;
    }
    if (proximity > 0.45 && Math.random() < dt * 0.08) this.whisper();
  }
}
