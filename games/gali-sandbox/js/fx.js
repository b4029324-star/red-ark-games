// Hit sparks, dust, shockwave rings and impact light. Pooled, additive, cheap.
var FX = (function () {
  var scene = null;
  var MAX = 900;
  var pos = null;
  var col = null;
  var geo = null;
  var points = null;

  var parts = [];       // {x,y,z, vx,vy,vz, life, max, size, r,g,b, drag, grav}
  var free = [];
  var rings = [];
  var ringPool = [];
  var flash = null;
  var flashLife = 0;

  function init(sc) {
    scene = sc;
    pos = new Float32Array(MAX * 3);
    col = new Float32Array(MAX * 3);
    geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    var mat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 0.95,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      sizeAttenuation: true
    });
    points = new THREE.Points(geo, mat);
    points.frustumCulled = false;
    scene.add(points);

    flash = new THREE.PointLight(0xffc44d, 0, 9, 2);
    scene.add(flash);
  }

  function spawn(x, y, z, vx, vy, vz, life, size, hex, gravity, drag) {
    var p = free.pop() || {};
    p.x = x; p.y = y; p.z = z;
    p.vx = vx; p.vy = vy; p.vz = vz;
    p.life = life; p.max = life; p.size = size;
    var c = new THREE.Color(hex);
    p.r = c.r; p.g = c.g; p.b = c.b;
    p.grav = gravity === undefined ? 9 : gravity;
    p.drag = drag === undefined ? 1.6 : drag;
    return p;
  }

  function burst(origin, opts) {
    if (!scene) return;
    opts = opts || {};
    var count = opts.count || 18;
    var speed = opts.speed || 7;
    var hex = opts.color === undefined ? 0xffc44d : opts.color;
    var up = opts.up === undefined ? 0.5 : opts.up;
    var size = opts.size || 0.14;
    var life = opts.life || 0.55;
    for (var i = 0; i < count; i++) {
      var a = Math.random() * Math.PI * 2;
      var b = (Math.random() - 0.2) * Math.PI;
      var s = speed * (0.35 + Math.random() * 0.85);
      var vx = Math.cos(a) * Math.cos(b) * s;
      var vz = Math.sin(a) * Math.cos(b) * s;
      var vy = Math.sin(b) * s * (0.3 + up);
      parts.push(spawn(origin.x, origin.y, origin.z, vx, vy, vz,
        life * (0.6 + Math.random() * 0.7), size * (0.6 + Math.random() * 0.9),
        hex, opts.gravity, opts.drag));
    }
  }

  function dust(origin, radius) {
    if (!scene) return;
    for (var i = 0; i < 14; i++) {
      var a = Math.random() * Math.PI * 2;
      var r = radius * (0.3 + Math.random() * 0.5);
      parts.push(spawn(origin.x + Math.cos(a) * r, 0.06, origin.z + Math.sin(a) * r,
        Math.cos(a) * 2.2, 0.9 + Math.random() * 1.4, Math.sin(a) * 2.2,
        0.5 + Math.random() * 0.3, 0.2, 0xcfc6b4, 2.5, 2.4));
    }
  }

  function ring(origin, hex, scale) {
    if (!scene) return;
    var m = ringPool.pop();
    if (!m) {
      var g = new THREE.RingGeometry(0.55, 0.72, 28);
      m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({
        color: 0xffffff, transparent: true, opacity: 1,
        side: THREE.DoubleSide, depthWrite: false, blending: THREE.AdditiveBlending
      }));
      m.rotation.x = -Math.PI / 2;
    }
    m.material.color.setHex(hex === undefined ? 0xffb800 : hex);
    m.material.opacity = 0.9;
    m.position.set(origin.x, 0.05, origin.z);
    m.scale.setScalar(scale || 1);
    m.visible = true;
    scene.add(m);
    rings.push({ mesh: m, life: 0.36, max: 0.36, scale: scale || 1 });
  }

  function impact(origin) {
    if (!flash) return;
    flash.position.set(origin.x, origin.y, origin.z);
    flash.intensity = 2.4;
    flashLife = 0.12;
  }

  var tmp = new THREE.Color();
  function update(dt) {
    if (!scene) return;

    var n = 0;
    for (var i = parts.length - 1; i >= 0; i--) {
      var p = parts[i];
      p.life -= dt;
      if (p.life <= 0) { parts.splice(i, 1); continue; }
      p.vy -= p.grav * dt;
      var d = Math.max(0, 1 - p.drag * dt);
      p.vx *= d; p.vz *= d;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      if (p.y < 0.02) { p.y = 0.02; p.vy *= -0.32; p.vx *= 0.7; p.vz *= 0.7; }
    }

    for (var k = 0; k < parts.length && n < MAX; k++, n++) {
      var q = parts[k];
      var f = Math.max(0, q.life / q.max);
      pos[n * 3] = q.x; pos[n * 3 + 1] = q.y; pos[n * 3 + 2] = q.z;
      tmp.setRGB(q.r, q.g, q.b);
      col[n * 3] = tmp.r * f * f;
      col[n * 3 + 1] = tmp.g * f * f;
      col[n * 3 + 2] = tmp.b * f * f;
    }
    geo.setDrawRange(0, n);
    geo.attributes.position.needsUpdate = true;
    geo.attributes.color.needsUpdate = true;

    for (var r = rings.length - 1; r >= 0; r--) {
      var ring = rings[r];
      ring.life -= dt;
      if (ring.life <= 0) {
        scene.remove(ring.mesh);
        ring.mesh.visible = false;
        ringPool.push(ring.mesh);
        rings.splice(r, 1);
        continue;
      }
      var t = 1 - ring.life / ring.max;
      ring.mesh.scale.setScalar(ring.scale * (1 + t * 2.6));
      ring.mesh.material.opacity = 0.85 * (1 - t);
    }

    if (flashLife > 0) {
      flashLife -= dt;
      flash.intensity = Math.max(0, 2.4 * (flashLife / 0.12));
    }
  }

  function clear() {
    parts.length = 0;
    for (var i = rings.length - 1; i >= 0; i--) {
      scene.remove(rings[i].mesh);
      ringPool.push(rings[i].mesh);
    }
    rings.length = 0;
    geo.setDrawRange(0, 0);
    flash.intensity = 0;
  }

  return {
    init: init, burst: burst, dust: dust, ring: ring, impact: impact,
    update: update, clear: clear
  };
})();
