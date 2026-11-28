import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

// Static prop meshes are cheap to draw but there are over a thousand of them,
// which swamps the renderer with draw calls. Bake every static mesh that shares
// a material into one merged geometry. Anything animated (campfire, windmill
// blades) or transparent stays untouched.
export function mergeStatic(scene, world) {
  scene.updateMatrixWorld(true);
  const skip = new Set();
  for (const f of world.fires) f.group?.traverse((o) => skip.add(o));
  for (const s of world.spinners) (s.isObject3D ? s.traverse((o) => skip.add(o)) : skip.add(s));

  const groups = new Map();
  scene.traverse((o) => {
    if (!o.isMesh || o.userData.noMerge || skip.has(o)) return;
    const m = o.material;
    if (Array.isArray(m) || m.transparent || m.depthWrite === false || m.isShaderMaterial) return;
    if (o.name === 'terrain' || !o.geometry?.attributes?.position) return;
    const key = `${m.uuid}|${Object.keys(o.geometry.attributes).sort().join(',')}|${o.geometry.index ? 'i' : 'n'}`;
    let g = groups.get(key);
    if (!g) groups.set(key, (g = { mat: m, list: [] }));
    g.list.push(o);
  });

  let removed = 0;
  for (const { mat, list } of groups.values()) {
    if (list.length < 2) continue;
    const geos = [];
    for (const o of list) {
      const g = o.geometry.clone();
      g.applyMatrix4(o.matrixWorld);
      geos.push(g);
    }
    const geo = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!geo) continue;
    geo.computeBoundingSphere();
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.matrixAutoUpdate = false;
    scene.add(mesh);
    for (const o of list) o.parent?.remove(o);
    removed += list.length - 1;
  }
  return removed;
}
