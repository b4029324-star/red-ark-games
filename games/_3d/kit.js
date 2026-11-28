/* RED ARK GAMES — shared 3D kit for the small in-house games.
   Keeps every title to one scene, one renderer and no external assets. */
(function () {
  'use strict';

  var K = {};

  K.stage = function (o) {
    o = o || {};
    var host = document.getElementById('stage');
    var renderer = new THREE.WebGLRenderer({ antialias: o.aa !== false, powerPreference: 'high-performance' });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.shadowMap.enabled = !!o.shadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    host.appendChild(renderer.domElement);

    var scene = new THREE.Scene();
    scene.background = new THREE.Color(o.bg === undefined ? 0x05060a : o.bg);
    if (o.fog) scene.fog = new THREE.Fog(o.fog, o.fogNear || 20, o.fogFar || 180);

    var camera = new THREE.PerspectiveCamera(o.fov || 62, window.innerWidth / window.innerHeight, 0.1, o.far || 600);

    window.addEventListener('resize', function () {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    });

    return { renderer: renderer, scene: scene, camera: camera };
  };

  /* Fixed-ish timestep loop with a dt clamp so a background tab never flings the player away. */
  K.loop = function (fn) {
    var last = performance.now(), running = true;
    function tick(t) {
      if (!running) return;
      var dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      fn(dt);
      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    return { pause: function () { running = false; } };
  };

  K.keys = (function () {
    var map = {}, blocked = { ArrowUp: 1, ArrowDown: 1, ArrowLeft: 1, ArrowRight: 1, Space: 1 };
    window.addEventListener('keydown', function (e) {
      map[e.code] = true;
      if (blocked[e.code] && e.target === document.body) e.preventDefault();
    }, { passive: false });
    window.addEventListener('keyup', function (e) { map[e.code] = false; });
    window.addEventListener('blur', function () { map = {}; });
    return {
      down: function (c) { return !!map[c]; },
      any: function () { for (var k in map) if (map[k]) return true; return false; },
      clear: function () { map = {}; }
    };
  })();

  K.hud = function () {
    var el = document.getElementById('hud');
    return {
      set: function (html) { if (el) el.innerHTML = html; },
      show: function (on) { if (el) el.style.display = on === false ? 'none' : 'flex'; }
    };
  };

  /* One overlay used for "press to start" and for game over. */
  K.overlay = function (onAction) {
    var el = document.getElementById('scrim');
    var title = el.querySelector('h1');
    var sub = el.querySelector('p');
    var btn = el.querySelector('button');
    var handler = null;
    function fire() {
      el.classList.remove('on');
      if (handler) handler();
    }
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      fire();
    });
    el.addEventListener('click', fire);
    if (onAction) onAction(fire);
    return {
      show: function (t, s, label, cb) {
        title.textContent = t;
        sub.textContent = s || '';
        btn.textContent = label || 'START';
        handler = cb || null;
        el.classList.add('on');
      },
      hide: function () { el.classList.remove('on'); }
    };
  };

  /* Deterministic little PRNG so layouts look hand-placed but stay cheap. */
  K.rng = function (seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  };

  K.best = function (key) {
    var store = null;
    try { store = window.localStorage; store.getItem(key); } catch (e) { store = null; }
    return {
      get: function () { try { return parseInt(store && store.getItem(key), 10) || 0; } catch (e) { return 0; } },
      set: function (v) { try { if (store) store.setItem(key, String(v)); } catch (e) {} }
    };
  };

  K.fmt = function (n) { return String(Math.floor(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ','); };

  window.RedArk3D = K;
})();
