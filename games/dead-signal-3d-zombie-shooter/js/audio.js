/* DEAD SIGNAL — procedural audio (no external assets) */
(function () {
  const DS = (window.DS = window.DS || {});

  class AudioSys {
    constructor() {
      this.ctx = null;
      this.master = null;
      this.noise = null;
      this.volume = 0.7;
      this.ambientOn = false;
      this.rainGain = null;
      this._lastGrowl = 0;
    }

    init() {
      if (this.ctx) {
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return;
      }
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const ctx = this.ctx;
      const comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18;
      comp.ratio.value = 6;
      this.master = ctx.createGain();
      this.master.gain.value = this.volume;
      comp.connect(this.master);
      this.master.connect(ctx.destination);

      // shared white-noise buffer (2s)
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      this.noise = buf;

      this._startAmbient();
    }

    setVolume(v) {
      this.volume = Math.max(0, Math.min(1, v));
      if (this.master) this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.05);
    }

    get t() { return this.ctx ? this.ctx.currentTime : 0; }

    _noiseSrc(dur) {
      const s = this.ctx.createBufferSource();
      s.buffer = this.noise;
      s.loop = true;
      s.playbackRate.value = 0.8 + Math.random() * 0.5;
      s.start(0, Math.random() * 1.5, dur);
      return s;
    }

    _env(dur, peak, attack) {
      const g = this.ctx.createGain();
      const t = this.t;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(Math.max(peak, 0.0002), t + (attack || 0.004));
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      return g;
    }

    shoot(kind) {
      if (!this.ctx) return;
      const ctx = this.ctx, t = this.t;
      const cfg = {
        pistol:   { dur: 0.18, gain: 0.55, lp: 2600, thump: 110, thumpGain: 0.5 },
        smg:      { dur: 0.12, gain: 0.38, lp: 3200, thump: 140, thumpGain: 0.28 },
        rifle:    { dur: 0.3,  gain: 0.7,  lp: 2000, thump: 70,  thumpGain: 0.75 },
        shotgun:  { dur: 0.42, gain: 0.85, lp: 1200, thump: 55,  thumpGain: 0.9 },
        bow:      { dur: 0.1,  gain: 0.2,  lp: 900,  thump: 200, thumpGain: 0.12 }
      }[kind] || { dur: 0.18, gain: 0.5, lp: 2500, thump: 110, thumpGain: 0.4 };

      const src = this._noiseSrc(cfg.dur + 0.1);
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(cfg.lp, t);
      lp.frequency.exponentialRampToValueAtTime(320, t + cfg.dur);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass'; hp.frequency.value = 180;
      const g = this._env(cfg.dur, cfg.gain, 0.003);
      src.connect(lp); lp.connect(hp); hp.connect(g); g.connect(this.master);
      src.stop(t + cfg.dur + 0.05);

      // body thump
      const o = ctx.createOscillator();
      o.type = 'sine';
      o.frequency.setValueAtTime(cfg.thump, t);
      o.frequency.exponentialRampToValueAtTime(38, t + cfg.dur * 0.9);
      const og = this._env(cfg.dur * 0.9, cfg.thumpGain, 0.002);
      o.connect(og); og.connect(this.master);
      o.start(t); o.stop(t + cfg.dur);

      // supersonic crack
      const c = this._noiseSrc(0.05);
      const chp = ctx.createBiquadFilter(); chp.type = 'highpass'; chp.frequency.value = 5200;
      const cg = this._env(0.05, cfg.gain * 0.32, 0.001);
      c.connect(chp); chp.connect(cg); cg.connect(this.master);
      c.stop(t + 0.06);
    }

    dryFire() {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const s = this._noiseSrc(0.05);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 2400; bp.Q.value = 2;
      const g = this._env(0.05, 0.18, 0.001);
      s.connect(bp); bp.connect(g); g.connect(this.master);
      s.stop(t + 0.06);
    }

    reload(secs) {
      if (!this.ctx) return;
      const clicks = [0.0, 0.28, Math.max(0.5, (secs || 1.4) * 0.75)];
      clicks.forEach((d, i) => {
        const t = this.t + d, ctx = this.ctx;
        const s = this._noiseSrc(0.06);
        const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 1400 + i * 500; bp.Q.value = 3;
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(0.12, t + 0.004);
        g.gain.exponentialRampToValueAtTime(0.0001, t + 0.09);
        s.connect(bp); bp.connect(g); g.connect(this.master);
        s.stop(t + 0.1);
      });
    }

    hit(head) {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const s = this._noiseSrc(0.14);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = head ? 900 : 500;
      const g = this._env(0.13, head ? 0.5 : 0.28, 0.002);
      s.connect(lp); lp.connect(g); g.connect(this.master);
      s.stop(t + 0.15);
      if (head) {
        const o = ctx.createOscillator(); o.type = 'square';
        o.frequency.setValueAtTime(180, t); o.frequency.exponentialRampToValueAtTime(45, t + 0.16);
        const og = this._env(0.16, 0.18, 0.002);
        o.connect(og); og.connect(this.master); o.start(t); o.stop(t + 0.17);
      }
    }

    growl(dist) {
      if (!this.ctx) return;
      const t = this.t;
      if (t - this._lastGrowl < 0.22) return;
      this._lastGrowl = t;
      const g0 = Math.max(0.05, Math.min(0.5, 1 - dist / 34));
      const ctx = this.ctx;
      const o = ctx.createOscillator();
      o.type = 'sawtooth';
      const base = 55 + Math.random() * 45;
      o.frequency.setValueAtTime(base, t);
      o.frequency.linearRampToValueAtTime(base * (0.6 + Math.random() * 0.5), t + 0.7);
      const lfo = ctx.createOscillator(); lfo.frequency.value = 14 + Math.random() * 12;
      const lfoG = ctx.createGain(); lfoG.gain.value = 10;
      lfo.connect(lfoG); lfoG.connect(o.frequency);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 420; lp.Q.value = 4;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(g0 * 0.35, t + 0.15);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
      o.connect(lp); lp.connect(g); g.connect(this.master);
      o.start(t); lfo.start(t); o.stop(t + 0.85); lfo.stop(t + 0.85);
      // breath noise
      const n = this._noiseSrc(0.7);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 600; bp.Q.value = 1.4;
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.0001, t);
      ng.gain.exponentialRampToValueAtTime(g0 * 0.16, t + 0.2);
      ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.75);
      n.connect(bp); bp.connect(ng); ng.connect(this.master); n.stop(t + 0.8);
    }

    attack() {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const s = this._noiseSrc(0.2);
      const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.setValueAtTime(900, t);
      bp.frequency.exponentialRampToValueAtTime(260, t + 0.2); bp.Q.value = 1.5;
      const g = this._env(0.2, 0.4, 0.004);
      s.connect(bp); bp.connect(g); g.connect(this.master); s.stop(t + 0.22);
    }

    zombieDie(dist) {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const g0 = Math.max(0.08, Math.min(0.45, 1 - dist / 30));
      const o = ctx.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(120 + Math.random() * 60, t);
      o.frequency.exponentialRampToValueAtTime(32, t + 0.9);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
      const g = this._env(0.9, g0 * 0.4, 0.01);
      o.connect(lp); lp.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.95);
      const thud = ctx.createOscillator(); thud.type = 'sine';
      thud.frequency.setValueAtTime(90, t + 0.55); thud.frequency.exponentialRampToValueAtTime(35, t + 0.8);
      const tg = ctx.createGain(); tg.gain.setValueAtTime(0.0001, t + 0.55);
      tg.gain.exponentialRampToValueAtTime(0.35 * g0, t + 0.57); tg.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
      thud.connect(tg); tg.connect(this.master); thud.start(t + 0.55); thud.stop(t + 0.95);
    }

    step(running) {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const s = this._noiseSrc(0.12);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 260 + Math.random() * 120;
      const g = this._env(0.11, running ? 0.15 : 0.09, 0.004);
      s.connect(lp); lp.connect(g); g.connect(this.master); s.stop(t + 0.13);
    }

    hurt() {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const o = ctx.createOscillator(); o.type = 'triangle';
      o.frequency.setValueAtTime(320, t); o.frequency.exponentialRampToValueAtTime(90, t + 0.28);
      const g = this._env(0.3, 0.3, 0.003);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.32);
      const n = this._noiseSrc(0.18);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
      const ng = this._env(0.18, 0.25, 0.002);
      n.connect(lp); lp.connect(ng); ng.connect(this.master); n.stop(t + 0.2);
    }

    explosion() {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const s = this._noiseSrc(1.4);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
      lp.frequency.setValueAtTime(2200, t); lp.frequency.exponentialRampToValueAtTime(70, t + 1.3);
      const g = this._env(1.4, 0.95, 0.005);
      s.connect(lp); lp.connect(g); g.connect(this.master); s.stop(t + 1.5);
      const o = ctx.createOscillator(); o.type = 'sine';
      o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(24, t + 0.9);
      const og = this._env(1, 0.8, 0.004);
      o.connect(og); og.connect(this.master); o.start(t); o.stop(t + 1.1);
    }

    pickup(kind) {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const freqs = kind === 'bad' ? [220, 160] : [520, 780];
      freqs.forEach((f, i) => {
        const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
        const g = ctx.createGain();
        const st = t + i * 0.09;
        g.gain.setValueAtTime(0.0001, st);
        g.gain.exponentialRampToValueAtTime(0.18, st + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 0.16);
        o.connect(g); g.connect(this.master); o.start(st); o.stop(st + 0.18);
      });
    }

    waveHorn(big) {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const notes = big ? [73, 87, 98] : [98, 123];
      notes.forEach((f, i) => {
        const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f;
        o.detune.value = (Math.random() - 0.5) * 14;
        const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 900;
        const g = ctx.createGain();
        const st = t + i * 0.04;
        g.gain.setValueAtTime(0.0001, st);
        g.gain.exponentialRampToValueAtTime(0.14, st + 0.25);
        g.gain.setValueAtTime(0.14, st + 1.1);
        g.gain.exponentialRampToValueAtTime(0.0001, st + 2.2);
        o.connect(lp); lp.connect(g); g.connect(this.master);
        o.start(st); o.stop(st + 2.3);
      });
    }

    thunder(delay) {
      if (!this.ctx) return;
      const t = this.t + (delay || 0), ctx = this.ctx;
      const s = this._noiseSrc(2.4);
      const lp = ctx.createBiquadFilter(); lp.type = 'lowpass';
      lp.frequency.setValueAtTime(900, t); lp.frequency.exponentialRampToValueAtTime(90, t + 2.2);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.5, t + 0.12);
      g.gain.exponentialRampToValueAtTime(0.001, t + 2.3);
      s.connect(lp); lp.connect(g); g.connect(this.master); s.stop(t + 2.4);
    }

    ui() {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      const o = ctx.createOscillator(); o.type = 'square'; o.frequency.value = 640;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.05, t + 0.004);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 0.07);
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 0.08);
    }

    heartbeat() {
      if (!this.ctx) return;
      const t = this.t, ctx = this.ctx;
      [0, 0.24].forEach((d) => {
        const o = ctx.createOscillator(); o.type = 'sine'; o.frequency.setValueAtTime(58, t + d);
        o.frequency.exponentialRampToValueAtTime(36, t + d + 0.14);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t + d);
        g.gain.exponentialRampToValueAtTime(0.3, t + d + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + d + 0.18);
        o.connect(g); g.connect(this.master); o.start(t + d); o.stop(t + d + 0.2);
      });
    }

    _startAmbient() {
      if (this.ambientOn || !this.ctx) return;
      this.ambientOn = true;
      const ctx = this.ctx, t = this.t;

      // low drone
      const droneGain = ctx.createGain(); droneGain.gain.value = 0.045;
      const dlp = ctx.createBiquadFilter(); dlp.type = 'lowpass'; dlp.frequency.value = 240;
      droneGain.connect(dlp); dlp.connect(this.master);
      [41.2, 55, 82.4].forEach((f, i) => {
        const o = ctx.createOscillator(); o.type = i === 2 ? 'triangle' : 'sine';
        o.frequency.value = f; o.detune.value = (i - 1) * 7;
        const g = ctx.createGain(); g.gain.value = 0.35 / (i + 1);
        o.connect(g); g.connect(droneGain); o.start(t);
      });
      const lfo = ctx.createOscillator(); lfo.frequency.value = 0.06;
      const lg = ctx.createGain(); lg.gain.value = 0.018;
      lfo.connect(lg); lg.connect(droneGain.gain); lfo.start(t);

      // wind
      const wind = ctx.createBufferSource(); wind.buffer = this.noise; wind.loop = true;
      const wbp = ctx.createBiquadFilter(); wbp.type = 'bandpass'; wbp.frequency.value = 420; wbp.Q.value = 0.6;
      const wg = ctx.createGain(); wg.gain.value = 0.035;
      wind.connect(wbp); wbp.connect(wg); wg.connect(this.master); wind.start(t);
      const wlfo = ctx.createOscillator(); wlfo.frequency.value = 0.09;
      const wlg = ctx.createGain(); wlg.gain.value = 260;
      wlfo.connect(wlg); wlg.connect(wbp.frequency); wlfo.start(t);

      // rain (toggleable)
      const rain = ctx.createBufferSource(); rain.buffer = this.noise; rain.loop = true;
      const rhp = ctx.createBiquadFilter(); rhp.type = 'highpass'; rhp.frequency.value = 1400;
      const rlp = ctx.createBiquadFilter(); rlp.type = 'lowpass'; rlp.frequency.value = 7000;
      this.rainGain = ctx.createGain(); this.rainGain.gain.value = 0;
      rain.connect(rhp); rhp.connect(rlp); rlp.connect(this.rainGain); this.rainGain.connect(this.master); rain.start(t);
    }

    setRain(on) {
      if (this.rainGain && this.ctx) {
        this.rainGain.gain.setTargetAtTime(on ? 0.045 : 0, this.ctx.currentTime, 0.8);
      }
    }
  }

  DS.audio = new AudioSys();
})();
