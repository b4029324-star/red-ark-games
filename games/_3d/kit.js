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
    if (THREE.sRGBEncoding !== undefined) renderer.outputEncoding = THREE.sRGBEncoding;
    if (THREE.ACESFilmicToneMapping !== undefined) {
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = o.exposure || 1.02;
    }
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

  /* Procedural canvas textures — one 256px sheet per material, no downloads. */
  K.tex = function (w, h, draw, rx, ry) {
    var c = document.createElement('canvas');
    c.width = w; c.height = h;
    draw(c.getContext('2d'), w, h);
    var t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.repeat.set(rx || 1, ry || 1);
    if (THREE.sRGBEncoding !== undefined) t.encoding = THREE.sRGBEncoding;
    t.anisotropy = 4;
    return t;
  };

  /* Speckle pass used by every surface so nothing looks like flat plastic. */
  K.grain = function (g, w, h, count, alpha, spread) {
    for (var i = 0; i < count; i++) {
      var v = Math.floor(Math.random() * (spread || 60));
      g.fillStyle = 'rgba(' + v + ',' + v + ',' + v + ',' + (alpha || 0.08) + ')';
      g.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2);
    }
  };

  /* Soft radial sprite, used for headlights, flames, embers and pickups. */
  K.glow = function (color, size) {
    var t = K.tex(64, 64, function (g, w, h) {
      var grd = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
      grd.addColorStop(0, 'rgba(255,255,255,1)');
      grd.addColorStop(0.35, 'rgba(255,255,255,.55)');
      grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd;
      g.fillRect(0, 0, w, h);
    });
    var sp = new THREE.Sprite(new THREE.SpriteMaterial({
      map: t, color: color, blending: THREE.AdditiveBlending,
      transparent: true, depthWrite: false
    }));
    sp.scale.set(size || 3, size || 3, 1);
    return sp;
  };

  /* Key light with a shadow frustum tight enough to stay sharp on a small map. */
  K.sun = function (scene, o) {
    o = o || {};
    var light = new THREE.DirectionalLight(o.color === undefined ? 0xfff1df : o.color, o.intensity || 1.4);
    light.position.set(o.x === undefined ? 12 : o.x, o.y === undefined ? 24 : o.y, o.z === undefined ? 10 : o.z);
    if (o.shadows !== false) {
      light.castShadow = true;
      var size = o.size || 24;
      light.shadow.mapSize.set(o.map || 1024, o.map || 1024);
      light.shadow.camera.left = -size;
      light.shadow.camera.right = size;
      light.shadow.camera.top = size;
      light.shadow.camera.bottom = -size;
      light.shadow.camera.near = 1;
      light.shadow.camera.far = o.far || 90;
      light.shadow.bias = -0.0008;
      light.shadow.normalBias = 0.02;
    }
    scene.add(light);
    scene.add(light.target);
    return light;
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
