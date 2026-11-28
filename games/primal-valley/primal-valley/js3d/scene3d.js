'use strict';
/* Renderer, camera, sky/time of day, weather and firelight. */

(function () {
  const G3 = window.G3;
  const S = G3.S;
  const DAY_TOP = new THREE.Color(0x2f6ea8), DAY_BOT = new THREE.Color(0xc9d8dd);
  const DUSK_TOP = new THREE.Color(0x2a3a63), DUSK_BOT = new THREE.Color(0xd98a52);
  const NIGHT_TOP = new THREE.Color(0x050912), NIGHT_BOT = new THREE.Color(0x141d33);
  const RAIN_BOT = new THREE.Color(0x7e8b90), STORM_BOT = new THREE.Color(0x4a5257);

  G3.initRenderer = function () {
    const canvas = document.getElementById('cv3');
    G3.renderer = new THREE.WebGLRenderer({
      canvas, antialias: !QUERY.low, powerPreference: 'high-performance', alpha: false, stencil: false
    });
    const r = G3.renderer;
    r.setPixelRatio(Math.min(window.devicePixelRatio || 1, QUERY.low ? 1 : 1.25));
    r.setSize(window.innerWidth, window.innerHeight, false);
    r.shadowMap.enabled = !QUERY.low;
    r.shadowMap.type = THREE.PCFSoftShadowMap;
    r.outputEncoding = THREE.sRGBEncoding;
    r.toneMapping = THREE.ACESFilmicToneMapping;
    r.toneMappingExposure = 1.02;

    G3.scene = new THREE.Scene();
    G3.camera = new THREE.PerspectiveCamera(52, window.innerWidth / window.innerHeight, 0.25, 3000);
    G3.camera.position.set(0, 12, 12);
    G3.camTarget = new THREE.Vector3();
    G3.camPos = new THREE.Vector3(0, 12, 12);
    G3.yaw = -Math.PI / 2;
    G3.camDist = 12.5;
    G3.camHeight = 9.4;

    window.addEventListener('resize', () => {
      const w = window.innerWidth, h = window.innerHeight;
      G3.camera.aspect = w / h;
      G3.camera.updateProjectionMatrix();
      r.setSize(w, h, false);
    });
  };

  const QUERY = (function () {
    const q = new URLSearchParams(location.search);
    return { low: q.get('perf') === 'low' };
  })();
  G3.QUERY = QUERY;

  /* ---------------- weather ---------------- */
  G3.initWeather = function () {
    const N = 5000;
    const geo = new THREE.BufferGeometry();
    const pos = new Float32Array(N * 3);
    const vel = new Float32Array(N);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 90;
      pos[i * 3 + 1] = Math.random() * 40;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 90;
      vel[i] = 26 + Math.random() * 22;
    }
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const m = new THREE.PointsMaterial({ color: 0xbcd2e0, size: 0.14, transparent: true, opacity: 0.55, depthWrite: false, sizeAttenuation: true });
    G3.rain = new THREE.Points(geo, m);
    G3.rain.frustumCulled = false;
    G3.rainVel = vel;
    G3.rain.visible = false;
    G3.scene.add(G3.rain);
  };

  G3.updateWeather = function (dt) {
    const st = G.state;
    const rainOn = st.weather === 'rain' || st.weather === 'storm';
    G3.rain.visible = rainOn;
    if (rainOn) {
      const pos = G3.rain.geometry.attributes.position;
      const arr = pos.array;
      const speedK = st.weather === 'storm' ? 1.7 : 1;
      const cx = G3.camera.position.x, cy = G3.camera.position.y, cz = G3.camera.position.z;
      for (let i = 0; i < G3.rainVel.length; i++) {
        arr[i * 3 + 1] -= G3.rainVel[i] * speedK * dt;
        arr[i * 3] += 3.2 * dt * speedK;
        if (arr[i * 3 + 1] < -6) {
          arr[i * 3 + 1] = 34 + Math.random() * 8;
          arr[i * 3] = (Math.random() - 0.5) * 90;
          arr[i * 3 + 2] = (Math.random() - 0.5) * 90;
        }
      }
      pos.needsUpdate = true;
      G3.rain.position.set(cx, cy - 8, cz);
      G3.rain.material.opacity = st.weather === 'storm' ? 0.7 : 0.45;
    }
    // lightning flash
    const flash = Math.max(0, st.flash);
    if (flash > 0) G3.sunLight.intensity += flash * 6;
    // fire flicker
    for (const f of G3.fires) {
      if (!f.visible) continue;
      const u = f.userData;
      if (!u || !u.light) continue;
      const k = 0.82 + Math.sin(G.time * 9 + f.position.x) * 0.12 + Math.sin(G.time * 21 + f.position.z) * 0.06;
      u.light.intensity = 2.4 * k;
      if (u.flame) {
        u.flame.scale.set(1 + Math.sin(G.time * 11) * 0.08, 0.9 + Math.sin(G.time * 17 + 1) * 0.16, 1);
        u.flame.rotation.y += dt * 1.6;
      }
      if (u.ember) u.ember.rotation.y -= dt * 2.2;
    }
  };

  /* ---------------- sky / sun ---------------- */
  G3.updateSky3 = function (dt) {
    const st = G.state;
    const theta = (st.dayT - 0.25) * Math.PI * 2;
    const sy = Math.sin(theta), sx = Math.cos(theta) * 0.75, sz = 0.36;
    const sunDir = new THREE.Vector3(sx, sy, sz).normalize();
    const p = G.player;
    const px = p.x * S, pz = p.y * S;

    // sun / moon positions relative to the player keep shadows tight
    G3.sunLight.position.set(px + sunDir.x * 120, Math.max(sunDir.y, 0.04) * 120 + 8, pz + sunDir.z * 120);
    G3.sunLight.target.position.set(px, 0, pz);
    G3.sunLight.target.updateMatrixWorld();

    const day = G.clamp(sy * 1.5 + 0.12, 0, 1);
    const dusk = G.clamp(1 - Math.abs(sy) * 4.5, 0, 1);       // strongest near the horizon
    const night = G.clamp(-sy * 2.2 + 0.15, 0, 1);

    G3.sunLight.intensity = day * (st.weather === 'storm' ? 0.55 : st.weather === 'rain' ? 0.75 : 2.5) + 0.06;
    G3.sunLight.color.setRGB(1, G.lerp(0.72, 0.96, day), G.lerp(0.45, 0.86, day));
    G3.hemi.intensity = 0.22 + day * 0.72;
    G3.hemi.color.copy(new THREE.Color(0xa8c6e0)).lerp(new THREE.Color(0x24324a), night);
    G3.hemi.groundColor.setRGB(0.18 + day * 0.08, 0.2 + day * 0.07, 0.12 + day * 0.04);
    G3.ambient.intensity = 0.16 + night * 0.36;

    let top = new THREE.Color().copy(DAY_TOP).lerp(NIGHT_TOP, night);
    let bot = new THREE.Color().copy(DAY_BOT).lerp(NIGHT_BOT, night);
    top.lerp(DUSK_TOP, dusk * 0.75);
    bot.lerp(DUSK_BOT, dusk * 0.9);
    const wet = st.weather === 'storm' ? 1 : st.weather === 'rain' ? 0.7 : st.weather === 'fog' ? 0.6 : 0;
    if (wet) {
      bot.lerp(st.weather === 'storm' ? STORM_BOT : RAIN_BOT, wet * 0.8);
      top.lerp(new THREE.Color(0x5a6670), wet * 0.55);
    }
    if (st.weather === 'fog') { top.lerp(new THREE.Color(0x9aa6a8), 0.5); bot.lerp(new THREE.Color(0xaab4b4), 0.8); }

    G3.skyMat.uniforms.top.value.copy(top);
    G3.skyMat.uniforms.bottom.value.copy(bot);
    G3.skyMat.uniforms.sunDir.value.copy(sunDir);
    G3.skyMat.uniforms.sunColor.value.setRGB(1.0, 0.82, 0.55).lerp(new THREE.Color(1, 0.55, 0.28), dusk * 0.6);

    G3.sky.position.copy(G3.camera.position);
    // sun and moon billboards sit on the dome
    G3.sunMesh.position.copy(G3.camera.position).addScaledVector(sunDir, 2100);
    G3.sunMesh.visible = sy > -0.15;
    G3.sunMesh.material.color.setRGB(1, 0.92, 0.72).lerp(new THREE.Color(1, 0.55, 0.3), dusk * 0.8);
    G3.moonMesh.position.copy(G3.camera.position).addScaledVector(sunDir.clone().negate(), 2000);
    G3.moonMesh.visible = sy < 0.2;
    G3.moonMesh.material.color.setRGB(0.85, 0.9, 1);

    const fogColor = bot.clone().lerp(new THREE.Color(0xffffff), 0.08);
    G3.scene.fog.color.copy(fogColor);
    let near = 90, far = 360;
    if (st.weather === 'fog') { near = 12; far = 95; }
    else if (st.weather === 'storm') { near = 35; far = 190; }
    else if (st.weather === 'rain') { near = 55; far = 250; }
    else if (night > 0.6) { near = 25; far = 120; }
    G3.scene.fog.near = G.lerp(G3.scene.fog.near, near, Math.min(1, dt * 1.5));
    G3.scene.fog.far = G.lerp(G3.scene.fog.far, far, Math.min(1, dt * 1.5));

    // stars at night: a sparse point cloud high above
    if (!G3.stars) {
      const N = 700, geo = new THREE.BufferGeometry();
      const arr = new Float32Array(N * 3);
      for (let i = 0; i < N; i++) {
        const u = Math.random() * Math.PI * 2, v = Math.random() * 0.55 + 0.05;
        arr[i * 3] = Math.cos(u) * Math.cos(v) * 1800;
        arr[i * 3 + 1] = Math.sin(v) * 1800;
        arr[i * 3 + 2] = Math.sin(u) * Math.cos(v) * 1800;
      }
      geo.setAttribute('position', new THREE.BufferAttribute(arr, 3));
      G3.stars = new THREE.Points(geo, new THREE.PointsMaterial({ color: 0xdfe8ff, size: 5, sizeAttenuation: false, transparent: true, opacity: 0 }));
      G3.stars.frustumCulled = false;
      G3.scene.add(G3.stars);
    }
    G3.stars.position.copy(G3.camera.position);
    G3.stars.material.opacity = Math.max(0, night - 0.25) * 0.9;

    // water shimmer
    if (G3.waterNormal) {
      G3.waterNormal.offset.x += dt * 0.012;
      G3.waterNormal.offset.y += dt * 0.007;
    }
  };

  /* ---------------- camera ---------------- */
  G3.updateCamera3 = function (dt) {
    const p = G.player;
    const px = p.x * S, pz = p.y * S;
    // look a little toward the cursor so aiming feels responsive
    const aimX = (G.mouse.x - p.x) * S, aimZ = (G.mouse.y - p.y) * S;
    const leadX = G.clamp(aimX, -7, 7), leadZ = G.clamp(aimZ, -6, 6);
    const gy = G3.groundY(px, pz);
    const desiredX = px + leadX * 0.35;
    const desiredZ = pz + G3.camDist + leadZ * 0.22;
    const desiredY = gy + G3.camHeight;
    if (!G3.camInit) {
      G3.camPos.set(desiredX, desiredY, desiredZ);
      G3.camInit = true;
    }
    const k = Math.min(1, dt * 4.5);
    G3.camPos.x = G.lerp(G3.camPos.x, desiredX, k);
    G3.camPos.y = G.lerp(G3.camPos.y, desiredY, k);
    G3.camPos.z = G.lerp(G3.camPos.z, desiredZ, k);
    // keep the camera above the ground it flies over
    const floor = G3.groundY(G3.camPos.x, G3.camPos.z) + 1.6;
    if (G3.camPos.y < floor) G3.camPos.y = floor;
    G3.camera.position.copy(G3.camPos);
    const shake = G.state.shake ? G.state.shake * 0.012 : 0;
    if (shake > 0) {
      G3.camera.position.x += (Math.random() - 0.5) * shake;
      G3.camera.position.y += (Math.random() - 0.5) * shake;
    }
    G3.camTarget.set(px + leadX * 0.55, gy + 1.6, pz + leadZ * 0.5 - 3.2);
    G3.camera.lookAt(G3.camTarget);
    // legacy fields used by weather text / spawn pacing
    G.cam.x = p.x; G.cam.y = p.y;
  };

  /* screen pixel -> world point on the ground, by marching the view ray */
  const _ray = new THREE.Raycaster();
  const _ndc = new THREE.Vector2();
  G3.screenToWorld3 = function (sx, sy) {
    const p = G.player;
    _ndc.set((sx / window.innerWidth) * 2 - 1, -(sy / window.innerHeight) * 2 + 1);
    _ray.setFromCamera(_ndc, G3.camera);
    const o = _ray.ray.origin, d = _ray.ray.direction;
    let prev = 0;
    for (let i = 1; i <= 90; i++) {
      const t = i * (160 / 90);
      const x = o.x + d.x * t, y = o.y + d.y * t, z = o.z + d.z * t;
      const g = G3.groundY(x, z);
      if (y <= g) {
        const t0 = prev, t1 = t;
        let lo = t0, hi = t1;
        for (let k = 0; k < 8; k++) {
          const tm = (lo + hi) * 0.5;
          const xm = o.x + d.x * tm, ym = o.y + d.y * tm, zm = o.z + d.z * tm;
          if (ym <= G3.groundY(xm, zm)) hi = tm; else lo = tm;
        }
        const tf = (lo + hi) * 0.5;
        return { x: (o.x + d.x * tf) / S, y: (o.z + d.z * tf) / S };
      }
      prev = t;
    }
    // fall back to a point far along the ray at the player's height
    const t = (G3.groundY(G3.camera.position.x, G3.camera.position.z) + 1.5 - o.y) / (d.y || -0.01);
    return { x: (o.x + d.x * t) / S, y: (o.z + d.z * t) / S };
  };

  G3.project3 = function (wx, wy, height) {
    const v = new THREE.Vector3(wx * S, G3.groundY(wx * S, wy * S) + (height || 0), wy * S);
    v.project(G3.camera);
    return { x: (v.x * 0.5 + 0.5) * window.innerWidth, y: (-v.y * 0.5 + 0.5) * window.innerHeight, z: v.z };
  };
})();
