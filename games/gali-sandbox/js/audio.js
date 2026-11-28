// Tiny synthesised sound kit — no audio files, works offline.
var Sfx = (function () {
  var ctx = null;
  var master = null;
  var noise = null;
  var muted = false;

  function init() {
    if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return; }
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.55;
    master.connect(ctx.destination);

    var len = Math.floor(ctx.sampleRate * 1.0);
    noise = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = noise.getChannelData(0);
    for (var i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  }

  function now() { return ctx ? ctx.currentTime : 0; }

  function tone(freq, endFreq, dur, type, gain, delay) {
    if (!ctx || muted) return;
    var t = now() + (delay || 0);
    var o = ctx.createOscillator();
    var g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, t);
    o.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function burst(dur, freq, q, gain, delay) {
    if (!ctx || muted) return;
    var t = now() + (delay || 0);
    var src = ctx.createBufferSource();
    src.buffer = noise;
    var filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = freq;
    filter.Q.value = q;
    var g = ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(filter); filter.connect(g); g.connect(master);
    src.start(t); src.stop(t + dur + 0.02);
  }

  return {
    init: init,
    toggle: function () { muted = !muted; return muted; },
    punch: function (heavy) {
      burst(heavy ? 0.16 : 0.09, heavy ? 900 : 1500, 0.9, heavy ? 0.5 : 0.32);
      tone(heavy ? 120 : 180, 45, heavy ? 0.22 : 0.13, 'sine', heavy ? 0.55 : 0.4);
    },
    whiff: function () { burst(0.14, 600, 1.4, 0.12); },
    hit: function (power) {
      burst(0.06, 2400, 0.7, 0.18);
      tone(90, 40, 0.1, 'square', 0.12 * (power || 1));
    },
    hurt: function () {
      tone(220, 80, 0.24, 'sawtooth', 0.22);
      burst(0.12, 500, 0.8, 0.2);
    },
    ko: function () {
      tone(140, 40, 0.5, 'triangle', 0.3);
      burst(0.3, 320, 0.6, 0.25);
    },
    jump: function () { tone(300, 520, 0.12, 'sine', 0.12); },
    land: function () { burst(0.1, 220, 1.2, 0.2); },
    wave: function () {
      tone(392, 392, 0.16, 'triangle', 0.22);
      tone(587, 587, 0.22, 'triangle', 0.2, 0.12);
    },
    ui: function () { tone(660, 880, 0.09, 'square', 0.1); },
    grab: function () { tone(160, 240, 0.12, 'sine', 0.14); },
    throw: function () { burst(0.18, 700, 0.9, 0.14); tone(200, 90, 0.16, 'sine', 0.12); },
    crate: function () { burst(0.16, 380, 0.7, 0.26); tone(110, 60, 0.16, 'square', 0.16); },
    slam: function () { burst(0.24, 180, 0.6, 0.4); tone(70, 32, 0.4, 'square', 0.28); },
    gun: function () {
      burst(0.14, 900, 0.5, 0.5);
      tone(150, 40, 0.18, 'square', 0.3);
    },
    over: function () {
      tone(300, 300, 0.2, 'triangle', 0.25);
      tone(220, 220, 0.25, 'triangle', 0.24, 0.18);
      tone(150, 120, 0.6, 'triangle', 0.26, 0.36);
    }
  };
})();
