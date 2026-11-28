import * as THREE from 'three';
import { clamp, lerp, smoothstep, canvasTexture, mulberry32 } from '../core/util.js';

const SKY_VERT = /* glsl */`
  varying vec3 vDir;
  void main() {
    vDir = normalize(position);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`;
const SKY_FRAG = /* glsl */`
  uniform vec3 uZenith, uHorizon, uHaze, uSunColor, uSunDir;
  uniform float uNight;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize(vDir);
    float up = clamp(d.y, -1.0, 1.0);
    vec3 col = mix(uHorizon, uZenith, pow(clamp(up, 0.0, 1.0), 0.55));
    col = mix(col, uHaze, smoothstep(0.22, -0.12, up));
    float sd = max(dot(d, uSunDir), 0.0);
    col += uSunColor * pow(sd, 900.0) * 30.0;
    col += uSunColor * pow(sd, 12.0) * 0.32;
    col += uSunColor * pow(sd, 3.0) * 0.08;
    // warm band right at the horizon when the sun is low
    float lowSun = smoothstep(0.35, -0.05, uSunDir.y);
    col += uSunColor * lowSun * pow(max(1.0 - abs(up) * 3.0, 0.0), 3.0) * 0.22;
    gl_FragColor = vec4(col, 1.0);
  }
`;

function cloudTexture(seed) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 256;
  const g = c.getContext('2d');
  const rng = mulberry32(seed);
  g.clearRect(0, 0, 512, 256);
  for (let i = 0; i < 46; i++) {
    const x = 40 + rng() * 432;
    const y = 70 + rng() * 120;
    const r = 22 + rng() * 58;
    const grd = g.createRadialGradient(x, y, 0, x, y, r);
    const a = 0.1 + rng() * 0.22;
    grd.addColorStop(0, `rgba(255,250,240,${a})`);
    grd.addColorStop(0.55, `rgba(250,240,225,${a * 0.5})`);
    grd.addColorStop(1, 'rgba(250,240,225,0)');
    g.fillStyle = grd;
    g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
  }
  // stretch into wisps
  g.globalAlpha = 0.35;
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

export class SkySystem {
  constructor(scene, renderer) {
    this.scene = scene;
    this.hour = 12.8;           // 0..24, starts in the warm afternoon
    this.dayLength = 7200;      // real seconds per full day (stays daylight for a session)
    this.autoAdvance = true;

    this.uniforms = {
      uZenith: { value: new THREE.Color('#3f6ea8') },
      uHorizon: { value: new THREE.Color('#d9a679') },
      uHaze: { value: new THREE.Color('#e8c39a') },
      uSunColor: { value: new THREE.Color('#ffd9a0') },
      uSunDir: { value: new THREE.Vector3(0.3, 0.4, 0.85) },
      uNight: { value: 0 },
    };
    const skyGeo = new THREE.SphereGeometry(900, 32, 20);
    const skyMat = new THREE.ShaderMaterial({
      uniforms: this.uniforms, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG,
      side: THREE.BackSide, depthWrite: false, fog: false,
    });
    this.sky = new THREE.Mesh(skyGeo, skyMat);
    this.sky.renderOrder = -10;
    this.sky.frustumCulled = false;
    scene.add(this.sky);

    // stars
    const starGeo = new THREE.BufferGeometry();
    const starPos = new Float32Array(1400 * 3);
    const rng = mulberry32(99);
    for (let i = 0; i < 1400; i++) {
      const u = rng() * 2 - 1, th = rng() * Math.PI * 2;
      const r = Math.sqrt(1 - u * u);
      starPos[i * 3] = Math.cos(th) * r * 850;
      starPos[i * 3 + 1] = Math.abs(u) * 850;
      starPos[i * 3 + 2] = Math.sin(th) * r * 850;
    }
    starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
    this.starMat = new THREE.PointsMaterial({ color: 0xf0f4ff, size: 2.2, sizeAttenuation: false, transparent: true, opacity: 0, depthWrite: false, fog: false });
    this.stars = new THREE.Points(starGeo, this.starMat);
    this.stars.frustumCulled = false;
    scene.add(this.stars);

    // clouds
    this.clouds = new THREE.Group();
    const tex = cloudTexture(7);
    for (let i = 0; i < 4; i++) {
      const mat = new THREE.MeshBasicMaterial({
        map: tex, transparent: true, opacity: 0.5, depthWrite: false, fog: false,
        color: 0xffffff, blending: THREE.NormalBlending,
      });
      const geo = new THREE.PlaneGeometry(900 + i * 260, 300 + i * 90);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.rotation.x = -Math.PI / 2;
      mesh.position.set((i - 1.5) * 260, 330 + i * 40, -260 + i * 140);
      mesh.renderOrder = -5;
      this.clouds.add(mesh);
    }
    scene.add(this.clouds);

    // lights
    this.sun = new THREE.DirectionalLight(0xffd7a8, 2.4);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    const sc = this.sun.shadow.camera;
    sc.near = 1; sc.far = 320; sc.left = -85; sc.right = 85; sc.top = 85; sc.bottom = -85;
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.035;
    scene.add(this.sun);
    scene.add(this.sun.target);

    this.hemi = new THREE.HemisphereLight(0x9dc0e8, 0x6b4b2d, 0.55);
    scene.add(this.hemi);
    this.ambient = new THREE.AmbientLight(0x40342a, 0.35);
    scene.add(this.ambient);

    scene.fog = new THREE.FogExp2(0xd9b48c, 0.0032);
    this.fog = scene.fog;
    this._c = new THREE.Color();
    this.update(0);
  }

  get sunDir() { return this.uniforms.uSunDir.value; }

  setHour(h) { this.hour = ((h % 24) + 24) % 24; }

  update(dt, playerPos = null) {
    if (this.autoAdvance) this.hour = (this.hour + (dt * 24) / this.dayLength) % 24;
    const ang = ((this.hour - 6) / 24) * Math.PI * 2;   // 6:00 sunrise
    const elev = Math.sin(ang);
    const azim = Math.cos(ang);
    const dir = this.uniforms.uSunDir.value.set(azim * 0.75, elev, -0.55).normalize();
    const night = clamp(-elev * 3.2, 0, 1);
    this.uniforms.uNight.value = night;

    // palette driven by sun elevation
    const day = smoothstep(-0.12, 0.28, elev);
    const golden = smoothstep(0.34, 0.02, elev) * smoothstep(-0.22, 0.06, elev);
    const zenith = this._c.set(0x1d3f6b).lerp(new THREE.Color(0x3f74b4), day).lerp(new THREE.Color(0x22345a), night).clone();
    this.uniforms.uZenith.value.copy(zenith);
    const horizon = new THREE.Color(0x2c3446)
      .lerp(new THREE.Color(0xe8c39a), day)
      .lerp(new THREE.Color(0xff9c4d), golden * 0.85)
      .lerp(new THREE.Color(0x323a52), night).clone();
    this.uniforms.uHorizon.value.copy(horizon);
    this.uniforms.uHaze.value.copy(horizon).lerp(new THREE.Color(0xffcf9a), golden * 0.5);
    const sunCol = new THREE.Color(0xffffff).lerp(new THREE.Color(0xff9b4a), golden)
      .lerp(new THREE.Color(0x9fb4d8), night);
    this.uniforms.uSunColor.value.copy(sunCol);

    // lights — after sundown the key light becomes the moon, so keep it above the horizon
    const lightY = Math.max(elev, 0.42 * night);
    const ldir = this._ldir || (this._ldir = new THREE.Vector3());
    ldir.set(azim * 0.75, lightY, -0.55).normalize();
    this.sun.position.copy(ldir).multiplyScalar(140);
    if (playerPos) {
      this.sun.position.add(playerPos);
      this.sun.target.position.copy(playerPos);
      this.sun.target.updateMatrixWorld();
    }
    this.sun.color.copy(new THREE.Color(0xffe6c2).lerp(new THREE.Color(0xff9d52), golden).lerp(new THREE.Color(0x93a9cc), night * 0.9));
    this.sun.intensity = lerp(1.35, 3.35, day) * (1 - night * 0.14);
    this.hemi.intensity = lerp(0.58, 0.95, day);
    this.hemi.color.set(0x9dc0e8).lerp(new THREE.Color(0x33405c), night);
    this.hemi.groundColor.set(0x6b4b2d).lerp(new THREE.Color(0x1a1712), night);
    this.ambient.intensity = lerp(1.08, 0.42, day);
    this.ambient.color.set(0x40342a).lerp(new THREE.Color(0x3a4a68), night);

    this.fog.color.copy(horizon).lerp(new THREE.Color(0xd9b48c), golden * 0.35);
    this.fog.density = lerp(0.0034, 0.0021, day);

    this.starMat.opacity = smoothstep(0.15, 0.9, night);
    this.stars.position.copy(this.sky.position);
    this.clouds.position.x = Math.sin(this.hour * 0.1) * 40;
    this.clouds.children.forEach((cl, i) => {
      cl.material.color.copy(new THREE.Color(0xffffff)).lerp(new THREE.Color(0xffb877), golden * 0.8).lerp(new THREE.Color(0x2b3348), night * 0.85);
      cl.material.opacity = 0.42 * (1 - night * 0.7);
    });
    this.sky.position.copy(this.camera ? this.camera.position : new THREE.Vector3());
  }

  follow(camera) {
    this.camera = camera;
    this.sky.position.copy(camera.position);
    this.stars.position.copy(camera.position);
  }

  get isNight() { return this.uniforms.uNight.value > 0.55; }
}
