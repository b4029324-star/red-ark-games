// Blood decals, blood spray and bullet tracers.
var Gore = (function () {
  var G = { scene: null, decals: [], spray: [], tracers: [] };
  var MAX_DECALS = 64;
  var MAX_SPRAY = 260;
  var decalTex = null;
  var sprayGeo = null;
  var sprayPos = null;
  var sprayCol = null;
  var sprayPoints = null;
  var sprayParts = [];
  var tmpColor = new THREE.Color();

  function makeDecalTexture() {
    var c = document.createElement('canvas');
    c.width = c.height = 256;
    var ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);
    // main pool, slightly irregular
    ctx.fillStyle = 'rgba(96,10,10,0.92)';
    ctx.beginPath();
    var n = 18;
    for (var i = 0; i <= n; i++) {
      var a = (i / n) * Math.PI * 2;
      var r = 44 + Math.sin(a * 3.1) * 9 + Math.cos(a * 5.7) * 7 + Math.random() * 8;
      var x = 128 + Math.cos(a) * r;
      var y = 128 + Math.sin(a) * r;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    // darker inner
    ctx.fillStyle = 'rgba(70,6,6,0.85)';
    ctx.beginPath();
    ctx.arc(126, 130, 26, 0, Math.PI * 2);
    ctx.fill();
    // droplets
    for (var d = 0; d < 34; d++) {
      var ang = Math.random() * Math.PI * 2;
      var dist = 42 + Math.pow(Math.random(), 0.6) * 72;
      var rad = 1.6 + Math.random() * (dist > 85 ? 4 : 8);
      ctx.fillStyle = 'rgba(' + (86 + Math.random() * 30 | 0) + ',8,8,' + (0.45 + Math.random() * 0.45) + ')';
      ctx.beginPath();
      ctx.ellipse(128 + Math.cos(ang) * dist, 128 + Math.sin(ang) * dist, rad, rad * (0.55 + Math.random() * 0.8), ang, 0, Math.PI * 2);
      ctx.fill();
    }
    var tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 2;
    return tex;
  }

  G.init = function (scene) {
    G.scene = scene;
    decalTex = makeDecalTexture();
    sprayGeo = new THREE.BufferGeometry();
    sprayPos = new Float32Array(MAX_SPRAY * 3);
    sprayCol = new Float32Array(MAX_SPRAY * 3);
    sprayGeo.setAttribute('position', new THREE.BufferAttribute(sprayPos, 3));
    sprayGeo.setAttribute('color', new THREE.BufferAttribute(sprayCol, 3));
    sprayPoints = new THREE.Points(sprayGeo, new THREE.PointsMaterial({
      size: 0.11, vertexColors: true, transparent: true, opacity: 0.95,
      depthWrite: false, sizeAttenuation: true
    }));
    sprayPoints.frustumCulled = false;
    scene.add(sprayPoints);
  };

  function decalMaterial(scale) {
    return new THREE.MeshBasicMaterial({
      map: decalTex, transparent: true, opacity: 0.9, depthWrite: false,
      polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
      color: new THREE.Color().setHSL(0, 0.1, 0.72 + Math.random() * 0.2)
    });
  }

  // splat on the ground under point (or on a wall when wallNormal given)
  G.splat = function (point, size, wallNormal) {
    if (!G.scene) return;
    var s = size || (0.7 + Math.random() * 0.8);
    var m = new THREE.Mesh(new THREE.PlaneGeometry(s, s), decalMaterial());
    if (wallNormal) {
      m.position.copy(point).addScaledVector(wallNormal, 0.03);
      m.lookAt(tmpColor.x = m.position.x + wallNormal.x, m.position.y + wallNormal.y, m.position.z + wallNormal.z);
    } else {
      m.rotation.x = -Math.PI / 2;
      m.rotation.z = Math.random() * Math.PI * 2;
      m.position.set(point.x + (Math.random() - 0.5) * 0.3, 0.018 + Math.random() * 0.006, point.z + (Math.random() - 0.5) * 0.3);
    }
    G.scene.add(m);
    G.decals.push(m);
    while (G.decals.length > MAX_DECALS) {
      var old = G.decals.shift();
      G.scene.remove(old);
      old.geometry.dispose();
      old.material.dispose();
    }
  };

  G.burst = function (point, dir, power) {
    if (!G.scene) return;
    var count = Math.min(46, 12 + Math.round((power || 6) * 2.4));
    var px = point.x, py = point.y, pz = point.z;
    var dx = dir ? dir.x : 0, dy = dir ? dir.y : 0.4, dz = dir ? dir.z : 0;
    for (var i = 0; i < count; i++) {
      if (sprayParts.length >= MAX_SPRAY) sprayParts.shift();
      var sp = (2 + Math.random() * 7) * (0.5 + (power || 6) / 14);
      sprayParts.push({
        x: px, y: py, z: pz,
        vx: dx * sp * 0.7 + (Math.random() - 0.5) * sp,
        vy: dy * sp * 0.5 + Math.random() * sp * 0.8 + 0.6,
        vz: dz * sp * 0.7 + (Math.random() - 0.5) * sp,
        life: 0.5 + Math.random() * 0.9, max: 1.4,
        r: 0.28 + Math.random() * 0.2, g: 0.02, b: 0.02
      });
    }
    // ground pool from the spatter
    if (py < 1.6 && Math.random() < 0.75) {
      G.splat(new THREE.Vector3(px + dx * 0.4, 0, pz + dz * 0.4), 0.6 + Math.random() * 0.7);
    }
  };

  G.tracer = function (from, to) {
    if (!G.scene) return;
    var geo = new THREE.CylinderGeometry(0.012, 0.012, from.distanceTo(to), 4, 1, true);
    var m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({
      color: 0xffe07a, transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false
    }));
    m.position.copy(from).add(to).multiplyScalar(0.5);
    m.lookAt(to);
    m.rotateX(Math.PI / 2);
    G.scene.add(m);
    G.tracers.push({ mesh: m, life: 0.07 });
  };

  G.update = function (dt) {
    var i;
    for (i = G.tracers.length - 1; i >= 0; i--) {
      var t = G.tracers[i];
      t.life -= dt;
      t.mesh.material.opacity = Math.max(0, t.life / 0.07) * 0.9;
      if (t.life <= 0) {
        G.scene.remove(t.mesh);
        t.mesh.geometry.dispose();
        t.mesh.material.dispose();
        G.tracers.splice(i, 1);
      }
    }

    var n = 0;
    for (i = sprayParts.length - 1; i >= 0; i--) {
      var p = sprayParts[i];
      p.life -= dt;
      if (p.life <= 0) { sprayParts.splice(i, 1); continue; }
      p.vy -= 13 * dt;
      p.vx *= 1 - 1.1 * dt;
      p.vz *= 1 - 1.1 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt;
      var splat = false;
      if (p.y < 0.02) { p.y = 0.02; p.vy *= -0.25; p.vx *= 0.6; p.vz *= 0.6; if (Math.abs(p.vy) < 0.6) splat = true; }
      if (splat) { sprayParts.splice(i, 1); continue; }
    }
    for (i = 0; i < sprayParts.length && n < MAX_SPRAY; i++, n++) {
      var q = sprayParts[i];
      sprayPos[n * 3] = q.x; sprayPos[n * 3 + 1] = q.y; sprayPos[n * 3 + 2] = q.z;
      tmpColor.setRGB(q.r, q.g, q.b);
      var f = Math.min(1, q.life / 0.6);
      sprayCol[n * 3] = tmpColor.r; sprayCol[n * 3 + 1] = tmpColor.g * f; sprayCol[n * 3 + 2] = tmpColor.b * f;
    }
    sprayGeo.setDrawRange(0, n);
    sprayGeo.attributes.position.needsUpdate = true;
    sprayGeo.attributes.color.needsUpdate = true;
  };

  G.clear = function () {
    for (var i = 0; i < G.decals.length; i++) {
      G.scene.remove(G.decals[i]);
      G.decals[i].geometry.dispose();
      G.decals[i].material.dispose();
    }
    G.decals.length = 0;
    sprayParts.length = 0;
    sprayGeo.setDrawRange(0, 0);
    for (var t = 0; t < G.tracers.length; t++) G.scene.remove(G.tracers[t].mesh);
    G.tracers.length = 0;
  };

  return G;
})();
