import * as THREE from 'three';

// Hand-held weapon models. Authored with the barrel pointing along +Z and the
// grip hanging below -Y, so a character can hold them in either a low-carry
// or an aimed pose by rotating around X.

const steel = new THREE.MeshStandardMaterial({ color: 0x2f3236, roughness: 0.42, metalness: 0.85 });
const blued = new THREE.MeshStandardMaterial({ color: 0x22262b, roughness: 0.35, metalness: 0.9 });
const wood = new THREE.MeshStandardMaterial({ color: 0x5a3a20, roughness: 0.8, metalness: 0.02 });
const darkWood = new THREE.MeshStandardMaterial({ color: 0x432915, roughness: 0.72, metalness: 0.02 });
const brass = new THREE.MeshStandardMaterial({ color: 0xb08a3e, roughness: 0.35, metalness: 0.9 });

function mesh(geo, mat, x = 0, y = 0, z = 0) {
  const m = new THREE.Mesh(geo, mat);
  m.position.set(x, y, z);
  m.castShadow = true;
  return m;
}

function rod(r, len, mat, x = 0, y = 0, z = 0) {
  return mesh(new THREE.CylinderGeometry(r, r, len, 8), mat, x, y, z).rotateX(Math.PI / 2);
}

function finish(group, muzzleZ) {
  const muzzle = new THREE.Object3D();
  muzzle.position.set(0, 0.02, muzzleZ);
  group.add(muzzle);
  group.userData.muzzle = muzzle;
  return group;
}

function revolver() {
  const g = new THREE.Group();
  g.add(rod(0.02, 0.2, blued, 0, 0.03, 0.15));
  g.add(mesh(new THREE.BoxGeometry(0.045, 0.07, 0.13), blued, 0, 0.0, 0.02));
  const cyl = mesh(new THREE.CylinderGeometry(0.043, 0.043, 0.075, 8), steel, 0, 0.02, 0.035);
  cyl.rotation.x = Math.PI / 2;
  g.add(cyl);
  const grip = mesh(new THREE.BoxGeometry(0.04, 0.13, 0.05), wood, 0, -0.085, -0.055);
  grip.rotation.x = 0.34;
  g.add(grip);
  g.add(mesh(new THREE.BoxGeometry(0.012, 0.045, 0.035), blued, 0, 0.055, -0.055));
  const guard = mesh(new THREE.TorusGeometry(0.028, 0.006, 5, 8), steel, 0, -0.055, 0.005);
  guard.rotation.y = Math.PI / 2;
  g.add(guard);
  return finish(g, 0.27);
}

function rifle() {
  const g = new THREE.Group();
  g.add(rod(0.014, 0.52, blued, 0, 0.035, 0.42));
  g.add(mesh(new THREE.BoxGeometry(0.05, 0.075, 0.16), blued, 0, 0.015, 0.12));
  const stock = mesh(new THREE.BoxGeometry(0.05, 0.11, 0.34), wood, 0, -0.03, -0.2);
  stock.rotation.x = -0.1;
  g.add(stock);
  g.add(mesh(new THREE.BoxGeometry(0.042, 0.14, 0.08), darkWood, 0, -0.1, -0.36));
  const lever = mesh(new THREE.TorusGeometry(0.035, 0.007, 4, 8, Math.PI), steel, 0, -0.055, 0.06);
  lever.rotation.set(0, Math.PI / 2, Math.PI);
  g.add(lever);
  g.add(mesh(new THREE.BoxGeometry(0.026, 0.026, 0.08), steel, 0, 0.072, 0.16));
  g.add(mesh(new THREE.BoxGeometry(0.014, 0.03, 0.02), steel, 0, 0.085, 0.24));
  return finish(g, 0.7);
}

function shotgun() {
  const g = new THREE.Group();
  for (const x of [-0.022, 0.022]) g.add(rod(0.021, 0.5, blued, x, 0.035, 0.36));
  g.add(mesh(new THREE.BoxGeometry(0.065, 0.065, 0.13), steel, 0, 0.02, 0.1));
  const stock = mesh(new THREE.BoxGeometry(0.055, 0.12, 0.32), wood, 0, -0.035, -0.2);
  stock.rotation.x = -0.09;
  g.add(stock);
  g.add(mesh(new THREE.BoxGeometry(0.075, 0.026, 0.22), darkWood, 0, 0.005, 0.23));
  g.add(mesh(new THREE.BoxGeometry(0.04, 0.05, 0.05), brass, 0, 0.06, 0.04));
  return finish(g, 0.63);
}

const BUILDERS = { revolver, rifle, shotgun };

export function buildGun(kind) {
  return (BUILDERS[kind] || revolver)();
}
