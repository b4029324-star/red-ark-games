import * as THREE from 'three';
import { terrainHeight } from '../world/terrain.js';
import { moveEntity } from '../core/collision.js';
import { dampAngle, rand } from '../core/util.js';

const tmpV = new THREE.Vector3();

const DEFS = {
  deer: {
    name: 'DEER', health: 55, speed: 7.4, body: [0.62, 0.72, 1.5], y: 1.02, flee: 30,
    fur: 0xa87c4e, dark: 0x6b4a2c, loot: ['venison', 'pelt'],
  },
  rabbit: {
    name: 'RABBIT', health: 20, speed: 6.8, body: [0.3, 0.3, 0.44], y: 0.24, flee: 24,
    fur: 0x9a8a70, dark: 0x6a5a44, loot: ['rabbit_meat', 'rabbit_meat'],
  },
  boar: {
    name: 'BOAR', health: 95, speed: 6.2, body: [0.72, 0.72, 1.35], y: 0.82, flee: 0, charge: 18,
    fur: 0x4a3a2c, dark: 0x2a2018, loot: ['boar_tusk', 'pelt'],
  },
  elk: {
    name: 'ELK', health: 125, speed: 8.1, body: [0.78, 0.9, 1.95], y: 1.27, flee: 34,
    fur: 0x8a6844, dark: 0x4a3522, loot: ['elk_meat', 'pelt'], scale: 1.25, hitScale: 1.35,
  },
  wolf: {
    name: 'WOLF', health: 62, speed: 9.4, body: [0.42, 0.5, 1.15], y: 0.82, flee: 0,
    charge: 22, predator: true, aggro: 30, damage: 8, attackCd: 1.05,
    fur: 0x6c665c, dark: 0x2e2b28, loot: ['wolf_pelt'], hitScale: 1,
  },
  bear: {
    name: 'GRIZZLY BEAR', health: 235, speed: 6.6, body: [0.9, 1.0, 1.55], y: 1.25, flee: 0,
    charge: 26, predator: true, aggro: 22, damage: 24, attackCd: 1.7,
    fur: 0x4d3a2a, dark: 0x241a12, loot: ['bear_claw', 'pelt'], hitScale: 1.55,
  },
  bison: {
    name: 'BISON', health: 195, speed: 7.2, body: [1.05, 1.0, 1.9], y: 1.35, flee: 26,
    fur: 0x4f3b2c, dark: 0x2a1e16, loot: ['bison_hide', 'bison_meat'], scale: 1.08, hitScale: 1.6,
  },
};

function furMat(color) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.95, flatShading: true });
}

function part(w, h, d, material, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
  m.position.set(x, y, z);
  m.castShadow = true; m.receiveShadow = true;
  return m;
}

function buildDeer(fur, dark) {
  const g = new THREE.Group();
  const body = part(0.62, 0.72, 1.5, fur, 0, 1.02, 0);
  g.add(body);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.62, 0.34), fur);
  neck.position.set(0, 1.55, 0.55);
  neck.rotation.x = -0.32;
  g.add(neck);
  const head = part(0.3, 0.28, 0.52, fur, 0, 1.82, 0.78);
  head.rotation.x = -0.12;
  g.add(head);
  g.add(part(0.2, 0.14, 0.22, dark, 0, 1.76, 1.02));
  for (const s of [-1, 1]) {
    const ear = part(0.1, 0.22, 0.08, dark, s * 0.14, 1.98, 0.66);
    ear.rotation.z = s * 0.5;
    g.add(ear);
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.05, 0.42, 4), new THREE.MeshStandardMaterial({ color: 0xd8c8a8, roughness: 0.9 }));
    horn.position.set(s * 0.15, 2.15, 0.66);
    horn.rotation.z = s * 0.35;
    g.add(horn);
  }
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.2, 0.82, sz * 0.5);
    pivot.add(part(0.11, 0.82, 0.12, fur, 0, -0.41, 0));
    pivot.add(part(0.12, 0.12, 0.16, dark, 0, -0.82, 0.02));
    g.add(pivot);
    legs.push({ pivot, phase: sx * sz > 0 ? 0 : Math.PI });
  }
  return { g, legs, tail: null, body };
}

function buildRabbit(fur, dark) {
  const g = new THREE.Group();
  const body = part(0.3, 0.3, 0.46, fur, 0, 0.25, 0);
  g.add(body);
  const head = part(0.24, 0.24, 0.26, fur, 0, 0.42, 0.3);
  g.add(head);
  for (const s of [-1, 1]) {
    const ear = part(0.09, 0.34, 0.05, fur, s * 0.08, 0.66, 0.24);
    ear.rotation.x = -0.15;
    g.add(ear);
  }
  g.add(part(0.08, 0.06, 0.04, dark, 0, 0.4, 0.44));
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.11, 0.18, sz * 0.16);
    pivot.add(part(0.07, 0.2, 0.08, fur, 0, -0.1, 0));
    g.add(pivot);
    legs.push({ pivot, phase: sx * sz > 0 ? 0 : Math.PI });
  }
  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.07, 5, 4), furMat(0xe8e0d0));
  tail.position.set(0, 0.32, -0.25);
  g.add(tail);
  return { g, legs, tail, body };
}

function buildBoar(fur, dark) {
  const g = new THREE.Group();
  const body = part(0.72, 0.72, 1.35, fur, 0, 0.82, 0);
  g.add(body);
  const head = part(0.5, 0.48, 0.5, fur, 0, 0.86, 0.76);
  g.add(head);
  g.add(part(0.26, 0.24, 0.2, dark, 0, 0.8, 1.02));
  for (const s of [-1, 1]) {
    const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.22, 4), new THREE.MeshStandardMaterial({ color: 0xe0d6bc, roughness: 0.8 }));
    tusk.position.set(s * 0.16, 0.74, 1.05);
    tusk.rotation.x = -0.5;
    g.add(tusk);
    const ear = part(0.12, 0.16, 0.06, dark, s * 0.24, 1.06, 0.62);
    ear.rotation.z = s * 0.3;
    g.add(ear);
  }
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.25, 0.62, sz * 0.46);
    pivot.add(part(0.15, 0.62, 0.16, dark, 0, -0.31, 0));
    pivot.add(part(0.17, 0.1, 0.2, dark, 0, -0.6, 0.02));
    g.add(pivot);
    legs.push({ pivot, phase: sx * sz > 0 ? 0 : Math.PI });
  }
  return { g, legs, tail: null, body };
}

function buildWolf(fur, dark) {
  const g = new THREE.Group();
  const body = part(0.42, 0.5, 1.15, fur, 0, 0.82, 0);
  g.add(body);
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.4, 0.34), fur);
  neck.position.set(0, 1.02, 0.52);
  neck.rotation.x = -0.35;
  g.add(neck);
  g.add(part(0.32, 0.3, 0.42, fur, 0, 1.15, 0.76));
  g.add(part(0.17, 0.15, 0.28, dark, 0, 1.09, 1.0));
  for (const s of [-1, 1]) {
    const ear = part(0.1, 0.18, 0.06, dark, s * 0.13, 1.36, 0.68);
    ear.rotation.z = s * 0.22;
    g.add(ear);
  }
  const tail = part(0.12, 0.12, 0.6, fur, 0, 0.86, -0.82);
  tail.rotation.x = 0.45;
  g.add(tail);
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.17, 0.66, sz * 0.4);
    pivot.add(part(0.1, 0.66, 0.11, fur, 0, -0.33, 0));
    pivot.add(part(0.11, 0.08, 0.17, dark, 0, -0.65, 0.03));
    g.add(pivot);
    legs.push({ pivot, phase: sx * sz > 0 ? 0 : Math.PI });
  }
  return { g, legs, tail, body };
}

function buildBear(fur, dark) {
  const g = new THREE.Group();
  const body = part(0.9, 1.0, 1.55, fur, 0, 1.25, 0);
  g.add(body);
  g.add(part(0.68, 0.42, 0.62, fur, 0, 1.78, 0.3));
  g.add(part(0.62, 0.55, 0.62, fur, 0, 1.5, 0.95));
  g.add(part(0.3, 0.28, 0.34, dark, 0, 1.42, 1.32));
  for (const s of [-1, 1]) {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.14, 6, 5), dark);
    ear.position.set(s * 0.23, 1.84, 0.82);
    g.add(ear);
  }
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.3, 0.98, sz * 0.5);
    pivot.add(part(0.25, 0.98, 0.28, fur, 0, -0.49, 0));
    pivot.add(part(0.28, 0.12, 0.34, dark, 0, -0.96, 0.05));
    g.add(pivot);
    legs.push({ pivot, phase: sx * sz > 0 ? 0 : Math.PI });
  }
  return { g, legs, tail: null, body };
}

function buildBison(fur, dark) {
  const g = new THREE.Group();
  const body = part(1.05, 1.0, 1.9, fur, 0, 1.35, 0);
  g.add(body);
  g.add(part(1.0, 0.55, 0.95, dark, 0, 1.95, 0.35));
  g.add(part(0.65, 0.6, 0.7, dark, 0, 1.38, 1.15));
  g.add(part(0.3, 0.4, 0.28, dark, 0, 1.08, 1.38));
  for (const s of [-1, 1]) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.42, 5), new THREE.MeshStandardMaterial({ color: 0xd8ccb2, roughness: 0.85 }));
    horn.position.set(s * 0.36, 1.62, 1.12);
    horn.rotation.z = s * 1.2;
    g.add(horn);
  }
  const legs = [];
  for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
    const pivot = new THREE.Group();
    pivot.position.set(sx * 0.32, 0.85, sz * 0.62);
    pivot.add(part(0.21, 0.86, 0.23, dark, 0, -0.43, 0));
    pivot.add(part(0.23, 0.1, 0.28, dark, 0, -0.83, 0.02));
    g.add(pivot);
    legs.push({ pivot, phase: sx * sz > 0 ? 0 : Math.PI });
  }
  return { g, legs, tail: null, body };
}

function raySphere(origin, dir, center, radius) {
  const ox = origin.x - center.x, oy = origin.y - center.y, oz = origin.z - center.z;
  const b = ox * dir.x + oy * dir.y + oz * dir.z;
  const c = ox * ox + oy * oy + oz * oz - radius * radius;
  const disc = b * b - c;
  if (disc < 0) return null;
  const t = -b - Math.sqrt(disc);
  return t > 0 ? t : null;
}

export class Animal {
  constructor(world, opts = {}) {
    const { kind = 'deer', x = 0, z = 0, zone = null } = opts;
    this.world = world;
    this.kind = kind;
    this.def = DEFS[kind] || DEFS.deer;
    this.name = this.def.name;
    this.zone = zone;
    this.isAnimal = true;
    this.health = this.def.health;
    this.maxHealth = this.def.health;
    this.alive = true;
    this.deadT = 0;
    this.looted = false;
    this.hurtT = 0;
    this.pos = new THREE.Vector3(x, terrainHeight(x, z), z);
    this.home = new THREE.Vector2(x, z);
    this.yaw = rand(0, Math.PI * 2);
    this.speed = 0;
    this.state = this.def.charge ? 'graze' : 'graze';
    this.wanderT = rand(1, 5);
    this.attackCd = 0;
    this.phase = Math.random() * 6;
    this.target = null;

    const fur = furMat(this.def.fur), dark = furMat(this.def.dark);
    const built = kind === 'rabbit' ? buildRabbit(fur, dark)
      : kind === 'boar' ? buildBoar(fur, dark)
      : kind === 'wolf' ? buildWolf(fur, dark)
      : kind === 'bear' ? buildBear(fur, dark)
      : kind === 'bison' ? buildBison(fur, dark)
      : buildDeer(fur, dark);
    if (this.def.scale) built.g.scale.setScalar(this.def.scale);
    this.char = built;
    this.root = built.g;
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
    world.scene.add(this.root);
  }

  update(dt, game) {
    if (!this.alive) {
      this.deadT += dt;
      this.root.rotation.z = Math.min(1.35, this.deadT * 3.2);
      this.root.position.copy(this.pos);
      return;
    }
    this.hurtT = Math.max(0, this.hurtT - dt);
    this.attackCd = Math.max(0, this.attackCd - dt);
    const p = game.player;
    const dx = p.pos.x - this.pos.x, dz = p.pos.z - this.pos.z;
    const pd = Math.hypot(dx, dz);
    let speed = 0;
    const provoked = this.state === 'charge' || this.hurtT > 0;
    const stalking = this.def.predator && !p.dead && pd < (this.def.aggro || 24);
    const charging = this.def.charge && (provoked || stalking) && pd < 44;

    if (this.def.charge && charging) {
      this.state = 'charge';
      this.yaw = dampAngle(this.yaw, Math.atan2(dx, dz), 4.5, dt);
      speed = this.def.speed;
      moveEntity(this.pos, Math.sin(this.yaw) * speed * dt, Math.cos(this.yaw) * speed * dt, 0.45, this.world);
      if (pd < 2.2 && this.attackCd <= 0 && !p.dead) {
        this.attackCd = this.def.attackCd || 1.3;
        p.hurt(this.def.damage || 12, this.pos);
        game.particles.dust(new THREE.Vector3(p.pos.x, p.pos.y + 0.8, p.pos.z), 5, { size: 0.3, life: 0.5 });
      }
    } else if (pd < this.def.flee && this.def.flee > 0) {
      this.state = 'flee';
      this.yaw = dampAngle(this.yaw, Math.atan2(-dx, -dz), 6, dt);
      speed = this.def.speed;
      moveEntity(this.pos, Math.sin(this.yaw) * speed * dt, Math.cos(this.yaw) * speed * dt, 0.35, this.world);
    } else {
      this.state = 'graze';
      this.wanderT -= dt;
      if (this.wanderT <= 0) {
        this.wanderT = rand(2, 7);
        this.target = Math.random() < 0.6
          ? new THREE.Vector2(this.home.x + rand(-16, 16), this.home.y + rand(-16, 16))
          : null;
      }
      if (this.target) {
        const tx = this.target.x - this.pos.x, tz = this.target.y - this.pos.z;
        const td = Math.hypot(tx, tz);
        if (td > 0.8 && Math.hypot(this.pos.x - this.home.x, this.pos.z - this.home.y) < 26) {
          this.yaw = dampAngle(this.yaw, Math.atan2(tx, tz), 2.5, dt);
          speed = 1.1;
          moveEntity(this.pos, Math.sin(this.yaw) * speed * dt, Math.cos(this.yaw) * speed * dt, 0.35, this.world);
        } else {
          this.target = null;
        }
      }
    }
    this.pos.y = terrainHeight(this.pos.x, this.pos.z);
    this.speed = speed;
    this.phase += dt * (2 + speed * 2.4);
    const amp = this.kind === 'rabbit' ? 0.5 : 0.7;
    for (const l of this.char.legs) l.pivot.rotation.x = Math.sin(this.phase + l.phase) * amp * Math.min(1, speed / 3);
    if (this.kind === 'rabbit') {
      this.char.body.position.y = Math.max(0, Math.sin(this.phase * 1.6)) * 0.18 * Math.min(1, speed / 3);
    }
    this.root.position.copy(this.pos);
    this.root.rotation.y = this.yaw;
  }

  rayTest(origin, dir, maxDist) {
    if (!this.alive) return null;
    const p = this.pos;
    const scale = this.def.hitScale || (this.kind === 'rabbit' ? 0.3 : this.kind === 'boar' ? 1.0 : 1.15);
    const body = raySphere(origin, dir, tmpV.set(p.x, p.y + this.def.y + 0.1, p.z), 0.55 * scale);
    const head = raySphere(origin, dir, tmpV.set(p.x, p.y + this.def.y + 0.55 * scale, p.z + Math.sin(this.yaw) * 0.5), 0.26 * scale);
    let best = null, isHead = false;
    for (const [t, h] of [[head, true], [body, false]]) {
      if (t !== null && t <= maxDist && (best === null || t < best)) { best = t; isHead = h; }
    }
    return best === null ? null : { t: best, head: isHead };
  }

  damage(amount, head, dir, player) {
    if (!this.alive) return;
    this.health -= head ? amount * 2.2 : amount;
    this.hurtT = 0.5;
    if (this.def.charge) this.state = 'charge';
    if (this.health <= 0) {
      this.alive = false;
      this.deadT = 0;
      this.root.rotation.z = 0;
    }
  }
}
