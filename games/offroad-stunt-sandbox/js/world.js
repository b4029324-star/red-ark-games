import * as THREE from '../vendor/three.module.js';
import { MAP_HALF, JUMPS } from './terrain.js';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const rand = (a, b) => a + Math.random() * (b - a);

function seeded(n) {
  let s = n;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

/* keep props off the play lines */
function blocked(x, z) {
  if (Math.abs(x) < 30 && Math.abs(z) < 360) return true;           // drag strip + ramps
  if (x > 30 && x < 340 && z > -200 && z < 320) return true;        // MX park
  if (x < -34 && x > -340 && z > -200 && z < 240) return true;      // urban plaza
  if ((x - 240) ** 2 + (z - 310) ** 2 < 104 * 104) return true;     // dunes
  if ((x + 140) ** 2 + (z - 290) ** 2 < 62 * 62) return true;       // mud, north-west
  if ((x - 80) ** 2 + (z + 300) ** 2 < 54 * 54) return true;        // mud, south
  if ((x - 300) ** 2 + (z + 170) ** 2 < 66 * 66) return true;       // gravel, east
  if ((x + 300) ** 2 + (z + 190) ** 2 < 60 * 60) return true;       // gravel, west
  if ((x - 300) ** 2 + (z - 60) ** 2 < 64 * 64) return true;        // big bowl
  if ((x - 140) ** 2 + (z - 200) ** 2 < 52 * 52) return true;       // mx bowl
  if ((x + 260) ** 2 + (z + 270) ** 2 < 58 * 58) return true;       // south bowl
  return false;
}

export class World {
  constructor(terrain) {
    this.terrain = terrain;
    this.group = new THREE.Group();
    this.sun = null;
    this.followTarget = V(0, 0, 0);
  }

  build(scene) {
    scene.background = new THREE.Color('#9fc4e8');
    scene.fog = new THREE.Fog('#a9c8e4', 220, 620);

    this._sky(scene);
    this._lights(scene);
    this._trees();
    this._rocks();
    this._urban();
    this._trackProps();
    this._startGantry();
    scene.add(this.group);
    return this.group;
  }

  _sky(scene) {
    const geo = new THREE.SphereGeometry(850, 24, 16);
    const mat = new THREE.ShaderMaterial({
      side: THREE.BackSide,
      depthWrite: false,
      uniforms: {
        top: { value: new THREE.Color('#3f78c4') },
        mid: { value: new THREE.Color('#9ec7ec') },
        bot: { value: new THREE.Color('#e2ddcb') },
      },
      vertexShader: 'varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `
        varying vec3 vP; uniform vec3 top; uniform vec3 mid; uniform vec3 bot;
        void main(){
          float h = normalize(vP).y;
          vec3 c = mix(bot, mid, smoothstep(-0.12, 0.22, h));
          c = mix(c, top, smoothstep(0.18, 0.75, h));
          gl_FragColor = vec4(c, 1.0);
        }`,
    });
    this.sky = new THREE.Mesh(geo, mat);
    scene.add(this.sky);

    // sun disc glow
    const sunSprite = new THREE.Mesh(
      new THREE.SphereGeometry(16, 12, 8),
      new THREE.MeshBasicMaterial({ color: '#fff6d8', fog: false })
    );
    sunSprite.position.set(-380, 430, -540);
    this.sunSprite = sunSprite;
    scene.add(sunSprite);
  }

  _lights(scene) {
    const hemi = new THREE.HemisphereLight('#cfe4ff', '#6a5a44', 0.85);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight('#fff2d6', 2.1);
    sun.position.set(-120, 160, -80);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const d = 90;
    sun.shadow.camera.left = -d; sun.shadow.camera.right = d;
    sun.shadow.camera.top = d; sun.shadow.camera.bottom = -d;
    sun.shadow.camera.near = 1; sun.shadow.camera.far = 480;
    sun.shadow.bias = -0.0008;
    sun.shadow.normalBias = 0.03;
    scene.add(sun);
    scene.add(sun.target);
    this.sun = sun;

    const fill = new THREE.DirectionalLight('#8fb6e0', 0.35);
    fill.position.set(120, 60, 120);
    scene.add(fill);
  }

  _trees() {
    const r = seeded(7);
    const count = 620;
    const trunkGeo = new THREE.CylinderGeometry(0.22, 0.34, 2.4, 6);
    trunkGeo.translate(0, 1.2, 0);
    const pineGeo = new THREE.ConeGeometry(1.9, 5.2, 7);
    pineGeo.translate(0, 4.4, 0);
    const pine2 = new THREE.ConeGeometry(1.4, 3.6, 7);
    pine2.translate(0, 6.6, 0);
    const trunkMat = new THREE.MeshStandardMaterial({ color: '#4b3a29', roughness: 0.95 });
    const leafMat = new THREE.MeshStandardMaterial({ color: '#2f5b33', roughness: 0.9 });
    const leafMat2 = new THREE.MeshStandardMaterial({ color: '#3a6d3b', roughness: 0.9 });

    const trunks = new THREE.InstancedMesh(trunkGeo, trunkMat, count);
    const cones = new THREE.InstancedMesh(pineGeo, leafMat, count);
    const cones2 = new THREE.InstancedMesh(pine2, leafMat2, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    let placed = 0, guard = 0;
    while (placed < count && guard++ < count * 12) {
      const a = r() * Math.PI * 2;
      const rad = 40 + Math.pow(r(), 0.6) * (MAP_HALF - 50);
      const x = Math.cos(a) * rad;
      const z = Math.sin(a) * rad;
      if (blocked(x, z)) continue;
      if (Math.abs(x) > MAP_HALF - 12 || Math.abs(z) > MAP_HALF - 12) continue;
      const y = this.terrain.heightAt(x, z);
      const s = 0.8 + r() * 0.7;
      q.setFromAxisAngle(V(0, 1, 0), r() * Math.PI);
      m.compose(V(x, y, z), q, V(s, s, s));
      trunks.setMatrixAt(placed, m);
      cones.setMatrixAt(placed, m);
      cones2.setMatrixAt(placed, m);
      placed++;
    }
    trunks.count = cones.count = cones2.count = placed;
    for (const mesh of [trunks, cones, cones2]) {
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      mesh.instanceMatrix.needsUpdate = true;
      this.group.add(mesh);
    }
  }

  _rocks() {
    const r = seeded(31);
    const count = 300;
    const geo = new THREE.DodecahedronGeometry(1, 0);
    const mat = new THREE.MeshStandardMaterial({ color: '#8b8778', roughness: 0.95, flatShading: true });
    const rocks = new THREE.InstancedMesh(geo, mat, count);
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    let placed = 0, guard = 0;
    while (placed < count && guard++ < count * 10) {
      const x = rand(-MAP_HALF + 20, MAP_HALF - 20);
      const z = rand(-MAP_HALF + 20, MAP_HALF - 20);
      if (blocked(x, z)) continue;
      const s = 0.4 + r() * 1.6;
      q.setFromEuler(new THREE.Euler(r() * 3, r() * 3, r() * 3));
      m.compose(V(x, this.terrain.heightAt(x, z) + s * 0.25, z), q, V(s, s * 0.75, s));
      rocks.setMatrixAt(placed++, m);
    }
    rocks.count = placed;
    rocks.castShadow = true;
    rocks.receiveShadow = true;
    this.group.add(rocks);
  }

  _urban() {
    const g = this.group;
    const concrete = new THREE.MeshStandardMaterial({ color: '#a8a49b', roughness: 0.9 });
    const glass = new THREE.MeshStandardMaterial({ color: '#2b3b4a', roughness: 0.18, metalness: 0.85 });
    const metal = new THREE.MeshStandardMaterial({ color: '#7d8288', roughness: 0.55, metalness: 0.7 });
    const r = seeded(99);

    // buildings ringing the west plaza
    const spots = [
      [-165, -40, 18, 26, 14], [-150, 30, 14, 34, 12], [-168, 90, 20, 18, 16],
      [-120, -70, 16, 20, 10], [-90, 120, 22, 16, 12], [-150, -110, 24, 22, 18],
      [-60, -110, 14, 18, 9], [-40, 120, 12, 14, 8],
      // the plaza now runs out to the western edge
      [-250, -60, 22, 30, 16], [-290, 110, 18, 24, 14], [-210, 160, 16, 20, 12],
      [-300, -150, 26, 28, 20], [-120, 210, 20, 16, 12], [-330, 20, 14, 22, 12],
      [-230, 200, 18, 18, 14], [-180, -170, 20, 26, 15],
    ];
    for (const [x, z, w, h, d] of spots) {
      const y = this.terrain.heightAt(x, z);
      const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), concrete);
      b.position.set(x, y + h / 2, z);
      b.castShadow = true; b.receiveShadow = true;
      g.add(b);
      const floors = Math.floor(h / 3.2);
      for (let f = 1; f < floors; f++) {
        const win = new THREE.Mesh(new THREE.BoxGeometry(w * 0.86, 1.1, d + 0.06), glass);
        win.position.set(x, y + f * 3.2, z);
        g.add(win);
      }
      const roof = new THREE.Mesh(new THREE.BoxGeometry(w * 1.04, 0.5, d * 1.04), metal);
      roof.position.set(x, y + h + 0.2, z);
      roof.castShadow = true;
      g.add(roof);
    }

    // shipping containers as urban obstacles
    const colors = ['#b8402c', '#2f5f8a', '#c08a2a', '#3f7a4d'];
    const conts = [
      [-58, 44, 0.2, 0], [-72, 52, -0.1, 1], [-64, 8, 0.5, 2],
      [-96, 16, 0, 3], [-108, -8, 0.9, 1], [-84, 66, 0.3, 0],
      [-118, 62, -0.4, 2], [-46, -24, 0.1, 3], [-100, 74, 0.6, 0],
      [-180, -60, 0.2, 1], [-190, 100, -0.3, 0], [-230, -20, 0.4, 2],
      [-260, 90, 0.1, 3], [-140, 130, 0.5, 1], [-320, -40, -0.2, 0],
    ];
    for (let i = 0; i < conts.length; i++) {
      const [x, z, rot, ci] = conts[i];
      const y = this.terrain.heightAt(x, z);
      const c = new THREE.Mesh(new THREE.BoxGeometry(6.1, 2.6, 2.44),
        new THREE.MeshStandardMaterial({ color: colors[ci], roughness: 0.72, metalness: 0.35 }));
      c.position.set(x, y + 1.3, z);
      c.rotation.y = rot;
      c.castShadow = true; c.receiveShadow = true;
      g.add(c);
      if (i % 3 === 0) {
        const c2 = c.clone();
        c2.position.y += 2.62;
        c2.rotation.y += 0.05;
        g.add(c2);
      }
    }

    // jersey barriers along the plaza edge
    const barGeo = new THREE.BoxGeometry(2.4, 0.9, 0.5);
    for (const z of [-30, 100, -150, 190]) {
      for (let i = 0; i < 13; i++) {
        const x = -40 + i * 2.5;
        const b = new THREE.Mesh(barGeo, concrete);
        b.position.set(x, this.terrain.heightAt(x, z) + 0.45, z);
        b.castShadow = true; b.receiveShadow = true;
        g.add(b);
      }
    }

    // street lamps down the strip
    for (let i = -8; i <= 8; i++) {
      for (const side of [-1, 1]) {
        const z = i * 40;
        const x = side * 22.5;
        const y = this.terrain.heightAt(x, z);
        const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 7, 6), metal);
        pole.position.set(x, y + 3.5, z);
        pole.castShadow = true;
        g.add(pole);
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.1, 0.1), metal);
        arm.position.set(x - side * 0.8, y + 6.9, z);
        g.add(arm);
        const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.12, 0.3),
          new THREE.MeshStandardMaterial({ color: '#ffe9b0', emissive: '#ffdf9a', emissiveIntensity: 0.7 }));
        lamp.position.set(x - side * 1.55, y + 6.8, z);
        g.add(lamp);
      }
    }
  }

  _trackProps() {
    const g = this.group;
    const tyreMat = new THREE.MeshStandardMaterial({ color: '#1a1b1d', roughness: 0.95 });
    const tyreGeo = new THREE.TorusGeometry(0.42, 0.16, 6, 12);
    // tyre stacks marking berms
    const stacks = [[36, -20], [46, 10], [52, 78], [70, 96], [100, 70], [124, 40], [118, 100], [140, -30], [88, -40], [30, 120],
      [200, 60], [222, 170], [270, 20], [300, 130], [252, 250], [190, -120], [40, -180], [120, 280]];
    for (const [x, z] of stacks) {
      const y = this.terrain.heightAt(x, z);
      for (let k = 0; k < 3; k++) {
        const t = new THREE.Mesh(tyreGeo, tyreMat);
        t.position.set(x, y + 0.16 + k * 0.3, z);
        t.rotation.x = Math.PI / 2;
        t.rotation.z = Math.random();
        t.castShadow = true;
        g.add(t);
      }
    }
    // flags on the jump crests
    const flagColors = ['#e0362c', '#f0c419', '#2a7fd4', '#f2f2f2'];
    const flags = JUMPS.slice(0, 14).map((j) => [j.x, j.z]);
    for (let i = 0; i < flags.length; i++) {
      const [x, z] = flags[i];
      const y = this.terrain.heightAt(x, z);
      const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 4, 5),
        new THREE.MeshStandardMaterial({ color: '#d8d8d8', metalness: 0.6, roughness: 0.4 }));
      pole.position.set(x, y + 2, z);
      g.add(pole);
      const flag = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.9, 8, 3),
        new THREE.MeshStandardMaterial({ color: flagColors[i % 4], side: THREE.DoubleSide, roughness: 0.85 }));
      flag.position.set(x + 0.78, y + 3.4, z);
      g.add(flag);
      flag.userData.wave = Math.random() * 6;
      this.waving = this.waving || [];
      this.waving.push(flag);
    }
    // hay bales at the outside of a couple of corners
    const hayMat = new THREE.MeshStandardMaterial({ color: '#c9a54a', roughness: 0.95 });
    for (const [x, z] of [[150, 8], [152, 26], [156, 44], [146, -8], [26, 96], [24, 112],
      [250, 100], [252, 118], [254, 136], [292, 200], [30, -160], [28, -140]]) {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.8, 1.2, 10), hayMat);
      b.rotation.z = Math.PI / 2;
      b.position.set(x, this.terrain.heightAt(x, z) + 0.8, z);
      b.castShadow = true; b.receiveShadow = true;
      g.add(b);
    }
  }

  _startGantry() {
    const g = this.group;
    const metal = new THREE.MeshStandardMaterial({ color: '#c2c6ca', roughness: 0.4, metalness: 0.8 });
    const bannerMat = new THREE.MeshStandardMaterial({ color: '#14161a', roughness: 0.7 });
    for (const side of [-1, 1]) {
      const p = new THREE.Mesh(new THREE.BoxGeometry(0.5, 9, 0.5), metal);
      p.position.set(side * 23.5, 4.5, -14);
      p.castShadow = true;
      g.add(p);
    }
    const beam = new THREE.Mesh(new THREE.BoxGeometry(47.5, 1.6, 0.6), bannerMat);
    beam.position.set(0, 9.2, -14);
    beam.castShadow = true;
    g.add(beam);
    const cv = document.createElement('canvas');
    cv.width = 1024; cv.height = 128;
    const c2 = cv.getContext('2d');
    c2.fillStyle = '#14161a'; c2.fillRect(0, 0, 1024, 128);
    c2.fillStyle = '#ffcf3a';
    c2.font = 'bold 74px Arial';
    c2.textAlign = 'center'; c2.textBaseline = 'middle';
    c2.fillText('LEMON  OFF-ROAD  PARK', 512, 68);
    const tex = new THREE.CanvasTexture(cv);
    const banner = new THREE.Mesh(new THREE.PlaneGeometry(44, 1.45),
      new THREE.MeshStandardMaterial({ map: tex, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0.25, roughness: 0.8 }));
    banner.position.set(0, 9.2, -13.65);
    g.add(banner);
  }

  update(dt, playerPos) {
    // sky and sun disc ride with the player so an 800 m map never clips them
    // against the camera far plane
    if (playerPos) {
      if (this.sky) this.sky.position.set(playerPos.x, 0, playerPos.z);
      if (this.sunSprite) this.sunSprite.position.set(playerPos.x - 380, 430, playerPos.z - 540);
    }
    if (this.sun && playerPos) {
      this.sun.position.set(playerPos.x - 120, playerPos.y + 160, playerPos.z - 80);
      this.sun.target.position.copy(playerPos);
      this.sun.target.updateMatrixWorld();
    }
    if (this.waving) {
      const t = performance.now() * 0.001;
      for (const f of this.waving) {
        const p = f.geometry.attributes.position;
        for (let i = 0; i < p.count; i++) {
          const x = p.getX(i);
          p.setZ(i, Math.sin(x * 3 + t * 4 + f.userData.wave) * 0.12 * (x + 0.75));
        }
        p.needsUpdate = true;
      }
    }
  }
}
