/* ============================================================
   ASCEND — day / night cycle
   Drives sun and moon position, sky colours, stars, aurora, fog, light
   colour and intensity, IBL strength and eye adaptation from the game
   clock, so the HUD time actually means something.
   ============================================================ */
const START_MIN = 7 * 60 + 20;

class DayNight {
  constructor(game) {
    this.game = game;
    this.world = game.world;
    this.scene = game.scene;
    this.storm = 0;
    this.sunDir = new THREE.Vector3(0.45, 0.16, -0.86).normalize();
    this.elev = 0.17;
    this.dayK = 1;       // 0 night .. 1 full day
    this.night = 0;      // 1 - dayK
    this._envApplied = -1;
    this._envT = 0;
    this._tmp = new THREE.Color();

    const C = h => new THREE.Color(h);
    // e = sun elevation (sin of the angle above the horizon)
    this.stops = [
      { e: -0.32, top: C(0x02050c), mid: C(0x08131f), bot: C(0x142032), fog: C(0x0c1621),
        sun: C(0xff9a5a), sunI: 0, hemiI: 0.13, hemiSky: C(0x5f7cb0), hemiGnd: C(0x0d1218), env: 0.12, exp: 0.84 },
      { e: -0.07, top: C(0x0d1836), mid: C(0x353a63), bot: C(0x9c6468), fog: C(0x786470),
        sun: C(0xff8a4a), sunI: 0, hemiI: 0.2, hemiSky: C(0x7f8fbb), hemiGnd: C(0x241f2a), env: 0.3, exp: 0.78 },
      { e: 0.04, top: C(0x142a4c), mid: C(0x5c7092), bot: C(0xf0a878), fog: C(0xc29c8c),
        sun: C(0xffa660), sunI: 0.85, hemiI: 0.27, hemiSky: C(0xa5b9d8), hemiGnd: C(0x3a3644), env: 0.7, exp: 0.66 },
      { e: 0.17, top: C(0x0a1b2e), mid: C(0x3d6a84), bot: C(0xd9c4ae), fog: C(0xa9bdca),
        sun: C(0xffedd6), sunI: 1.3, hemiI: 0.34, hemiSky: C(0xbcd9ec), hemiGnd: C(0x2e3a44), env: 1.0, exp: 0.62 },
      { e: 0.58, top: C(0x1a4c7c), mid: C(0x5b92b8), bot: C(0xcfdfe8), fog: C(0xb6ccd8),
        sun: C(0xfff4e6), sunI: 1.55, hemiI: 0.38, hemiSky: C(0xc9e2f3), hemiGnd: C(0x34424e), env: 1.1, exp: 0.6 }
    ];
    this.cur = {
      top: new THREE.Color(), mid: new THREE.Color(), bot: new THREE.Color(), fog: new THREE.Color(),
      sun: new THREE.Color(), hemiSky: new THREE.Color(), hemiGnd: new THREE.Color(),
      sunI: 1, hemiI: 0.3, env: 1, exp: 0.62
    };
    this._patchSky();
  }

  // make the sky shader night-aware: stars, moon, stronger aurora, sun fade
  _patchSky() {
    const w = this.world;
    const m = w.sky.material;
    m.uniforms.moonDir = { value: new THREE.Vector3(0, 1, 0) };
    m.uniforms.night = { value: 0 };
    m.uniforms.sunVis = { value: 1 };
    m.uniforms.time = { value: 0 };
    m.fragmentShader = `
      uniform vec3 top, mid, bot, sunDir, moonDir; uniform float night, sunVis, time; varying vec3 vP;
      float hash3(vec3 p){ p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      void main(){
        vec3 d = normalize(vP);
        float h = clamp(d.y*0.5+0.5, 0.0, 1.0);
        vec3 col = mix(bot, mid, smoothstep(0.35,0.56,h));
        col = mix(col, top, smoothstep(0.52,0.95,h));
        float sd = max(dot(d, normalize(sunDir)), 0.0);
        col += vec3(1.0,0.62,0.28) * pow(sd, 24.0) * 0.55 * sunVis;
        col += vec3(0.85,0.55,0.32) * pow(sd, 4.0) * 0.22 * sunVis;
        // stars
        float up = smoothstep(0.50, 0.62, h);
        vec3 cell = floor(d * 240.0);
        float r = hash3(cell);
        float star = step(0.9965, r) * (0.55 + 0.45 * sin(time * (1.5 + r * 6.0) + r * 90.0));
        col += vec3(0.85, 0.92, 1.0) * star * up * night;
        // moon
        float md = max(dot(d, normalize(moonDir)), 0.0);
        col += vec3(0.78, 0.86, 1.0) * smoothstep(0.99935, 0.9997, md) * night * 1.4;
        col += vec3(0.30, 0.42, 0.62) * pow(md, 60.0) * night * 0.35;
        // aurora curtains, bright on dark nights
        float band = sin(d.x * 6.0 + d.z * 3.5 + sin(d.z * 5.0 + time * 0.07) * 1.6 + time * 0.05) * 0.5 + 0.5;
        float curtain = band * smoothstep(0.55, 0.78, h) * (1.0 - smoothstep(0.84, 0.99, h));
        vec3 aurCol = mix(vec3(0.10, 0.85, 0.50), vec3(0.45, 0.30, 0.90), smoothstep(0.65, 0.95, h));
        col += aurCol * curtain * (0.05 + night * 0.40);
        gl_FragColor = vec4(col, 1.0);
      }`;
    m.needsUpdate = true;
    // sun sprite is created as a local in World._sky; find it again
    this.sunSprite = w.sunSprite;
  }

  // sun direction for a clock in minutes (arcs east -> south -> west, low in winter)
  dirFor(min, out) {
    const th = ((min / 60) - 6) / 24 * Math.PI * 2;
    out.set(Math.cos(th), Math.sin(th) * 0.62 - 0.04, -0.6 * Math.sin(th));
    return out.normalize();
  }

  _sample(e) {
    const S = this.stops, c = this.cur;
    let a = S[0], b = S[S.length - 1], t = 0;
    if (e <= S[0].e) { b = a; }
    else if (e >= b.e) { a = b; }
    else {
      for (let i = 0; i < S.length - 1; i++) {
        if (e >= S[i].e && e <= S[i + 1].e) { a = S[i]; b = S[i + 1]; t = (e - a.e) / (b.e - a.e); break; }
      }
    }
    for (const k of ['top', 'mid', 'bot', 'fog', 'sun', 'hemiSky', 'hemiGnd']) c[k].copy(a[k]).lerp(b[k], t);
    for (const k of ['sunI', 'hemiI', 'env', 'exp']) c[k] = a[k] + (b[k] - a[k]) * t;
  }

  update(dt, min, focus) {
    const w = this.world, g = this.game, c = this.cur;
    this.dirFor(min, this.sunDir);
    const e = this.elev = this.sunDir.y;
    this._sample(e);

    // weather: smooth the storm in and out instead of snapping
    const target = w.isBlizzard ? 1 : 0;
    this.storm += (target - this.storm) * Math.min(1, dt * 0.7);
    const st = this.storm;
    this.dayK = U.smoothstep(-0.10, 0.10, e);
    this.night = 1 - this.dayK;

    const fogCol = this._tmp.copy(c.fog).lerp(new THREE.Color(0xb3c4cf).multiplyScalar(0.25 + 0.75 * this.dayK), st * 0.7);
    this.scene.fog.color.copy(fogCol);
    this.scene.fog.density = U.lerp(0.0086, 0.028, st) * (1 + this.night * 0.12);
    this.scene.background.copy(fogCol);

    // lights: sun by day, moon by night (both ~0 around the swap, so no pop)
    const sunI = c.sunI * U.lerp(1, 0.48, st);
    const moonI = 0.26 * U.smoothstep(-0.03, -0.22, e) * U.lerp(1, 0.5, st);
    const sun = w.sun;
    if (sunI >= moonI) {
      sun.color.copy(c.sun); sun.intensity = sunI;
      w.sunOffset.copy(this.sunDir).multiplyScalar(190);
    } else {
      sun.color.setHex(0x9db8ff); sun.intensity = moonI;
      w.sunOffset.copy(this.sunDir).multiplyScalar(-190);
    }
    if (w.sunOffset.y < 25) w.sunOffset.y = 25; // keep shadows from raking sideways forever
    w.hemi.color.copy(c.hemiSky); w.hemi.groundColor.copy(c.hemiGnd);
    w.hemi.intensity = c.hemiI * U.lerp(1, 0.76, st);
    w.fill.intensity = 0.18 * (0.3 + 0.7 * this.dayK);
    w.amb.intensity = 0.07 * (0.6 + 0.4 * this.dayK);

    // sky
    const u = w.sky.material.uniforms;
    u.top.value.copy(c.top); u.mid.value.copy(c.mid); u.bot.value.copy(c.bot);
    u.top.value.lerp(fogCol, st * 0.6); u.mid.value.lerp(fogCol, st * 0.8); u.bot.value.lerp(fogCol, st);
    u.sunDir.value.copy(this.sunDir);
    u.moonDir.value.copy(this.sunDir).multiplyScalar(-1);
    u.night.value = this.night * (1 - st * 0.85);
    u.sunVis.value = this.dayK * (1 - st);
    u.time.value = g.time || 0;
    if (focus) {
      this.sunSprite.position.copy(focus).addScaledVector(this.sunDir, 1050);
      this.sunSprite.material.opacity = 0.85 * this.dayK * (1 - st);
      this.sunSprite.material.color.copy(c.sun);
      const a = g.atmo;
      if (a) {
        if (a.shaftGroup) {
          a.shaftGroup.position.set(focus.x, 0, focus.z);
          a.shaftGroup.rotation.y = Math.atan2(this.sunDir.x, this.sunDir.z) - Math.atan2(0.45, -0.86);
        }
        a.k = this.dayK * (1 - st) * U.clamp(1.25 - e * 1.8, 0.15, 1);
        a.mistK = U.clamp(0.2 + 0.8 * this.dayK, 0, 1);
      }
    }

    // unlit particle sprites must follow the light level or they glow at night
    const lum = U.clamp(0.08 + 0.92 * this.dayK, 0, 1) * U.lerp(1, 0.85, st);
    g.fx.snow.mat.color.setRGB(0.92 * lum, 0.97 * lum, 1.0 * lum);
    for (const p of g.fx.puffs.pool) p.s.material.color.setScalar(lum);
    this._lum = lum;

    // eye adaptation: brighter exposure in the dark, throttled IBL rescale
    const expo = c.exp * (1 + st * 0.08);
    g.renderer.toneMappingExposure = expo;
    if (g.post) g.post.comp.uniforms.uExposure.value = expo;
    this._envT -= dt;
    if (this._envT <= 0 && Math.abs(c.env - this._envApplied) > 0.015) {
      this._envT = 1.5;
      this._envApplied = c.env;
      this._applyEnv(c.env);
    }
  }

  _applyEnv(v) {
    this.scene.traverse(o => {
      const mats = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : null;
      if (!mats) return;
      for (const m of mats) {
        if (!m.isMeshStandardMaterial) continue;
        if (m.userData.envBase === undefined) m.userData.envBase = m.envMapIntensity;
        m.envMapIntensity = m.userData.envBase * v;
      }
    });
  }

  clockString(min) {
    const hh = Math.floor((min / 60) % 24), mm = Math.floor(min % 60);
    return String(hh).padStart(2, '0') + ':' + String(mm).padStart(2, '0');
  }
}
