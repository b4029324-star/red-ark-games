/* DEAD SIGNAL — items, backpack, ground pickups */
(function () {
  const DS = (window.DS = window.DS || {});
  const V3 = THREE.Vector3;

  const ITEMS = {
    bandage: {
      name: 'BANDAGE', short: 'BAND', color: 0xd9d3c6, stack: 4, kind: 'heal', heal: 28,
      desc: 'Gauze and tape. Stops the bleeding. +28 HP'
    },
    medkit: {
      name: 'MEDKIT', short: 'MED', color: 0xe8e2d6, stack: 2, kind: 'heal', heal: 65,
      desc: 'Field trauma kit. +65 HP'
    },
    antibiotics: {
      name: 'ANTIBIOTICS', short: 'ANT', color: 0x7ec8e3, stack: 3, kind: 'cure', cure: 45,
      desc: 'Broad spectrum. Fights the infection. -45%'
    },
    ammo: {
      name: 'AMMO BOX', short: 'AMMO', color: 0xc9a227, stack: 5, kind: 'ammo', ammo: 0.75,
      desc: 'Loose rounds. Refills every weapon reserve'
    },
    armor: {
      name: 'ARMOR PLATE', short: 'PLATE', color: 0x5f6b73, stack: 2, kind: 'armor', armor: 60,
      desc: 'Ceramic plate. Absorbs 60 damage'
    },
    adrenaline: {
      name: 'ADRENALINE', short: 'ADR', color: 0xe05a3a, stack: 2, kind: 'adrenaline', speed: 12,
      desc: 'Auto-injector. +40% speed for 12s'
    }
  };
  DS.ITEMS = ITEMS;

  const SLOT_COUNT = 6;

  class Inventory {
    constructor(count) {
      this.slots = new Array(count || SLOT_COUNT).fill(null);
      this.onChange = null;
    }

    _changed() { if (this.onChange) this.onChange(this); }

    add(id, count) {
      const def = ITEMS[id];
      if (!def) return count || 0;
      let left = count || 1;
      for (const s of this.slots) {
        if (left <= 0) break;
        if (s && s.id === id && s.count < def.stack) {
          const take = Math.min(def.stack - s.count, left);
          s.count += take;
          left -= take;
        }
      }
      for (let i = 0; i < this.slots.length && left > 0; i++) {
        if (!this.slots[i]) {
          const take = Math.min(def.stack, left);
          this.slots[i] = { id, count: take };
          left -= take;
        }
      }
      this._changed();
      return left;
    }

    removeAt(i, n) {
      const s = this.slots[i];
      if (!s) return null;
      const take = Math.min(n || 1, s.count);
      s.count -= take;
      const out = { id: s.id, count: take };
      if (s.count <= 0) this.slots[i] = null;
      this._changed();
      return out;
    }

    countOf(id) {
      let n = 0;
      for (const s of this.slots) if (s && s.id === id) n += s.count;
      return n;
    }

    firstIndex(kind) {
      for (let i = 0; i < this.slots.length; i++) {
        const s = this.slots[i];
        if (s && ITEMS[s.id].kind === kind) return i;
      }
      return -1;
    }

    isEmpty() { return this.slots.every(s => !s); }

    clear() {
      this.slots.fill(null);
      this._changed();
    }
  }

  /* ---------- ground pickups ---------- */

  const GEO = {
    crate: new THREE.BoxGeometry(0.30, 0.20, 0.22),
    lid: new THREE.BoxGeometry(0.32, 0.05, 0.24),
    ring: new THREE.TorusGeometry(0.26, 0.014, 5, 22),
    beam: new THREE.CylinderGeometry(0.20, 0.30, 1.6, 10, 1, true)
  };

  class GroundItem {
    constructor(id, count, pos) {
      this.id = id;
      this.count = count || 1;
      this.def = ITEMS[id] || ITEMS.bandage;
      this.baseY = pos.y || 0;
      this.radius = 0.55;
      const g = (this.group = new THREE.Group());
      g.position.set(pos.x, this.baseY, pos.z);
      this.pos = g.position;

      const col = this.def.color;
      const body = new THREE.Mesh(GEO.crate, new THREE.MeshStandardMaterial({
        color: col, roughness: 0.55, metalness: 0.25, emissive: col, emissiveIntensity: 0.28
      }));
      body.position.y = 0.10;
      body.castShadow = true;
      g.add(body);

      const lid = new THREE.Mesh(GEO.lid, new THREE.MeshStandardMaterial({
        color: 0x1a1c1f, roughness: 0.7, metalness: 0.4
      }));
      lid.position.y = 0.215;
      g.add(lid);

      const ring = new THREE.Mesh(GEO.ring, new THREE.MeshBasicMaterial({
        color: col, transparent: true, opacity: 0.55, depthWrite: false
      }));
      ring.rotation.x = -Math.PI / 2;
      ring.position.y = 0.012;
      g.add(ring);
      this.ring = ring;

      const beam = new THREE.Mesh(GEO.beam, new THREE.MeshBasicMaterial({
        color: col, transparent: true, opacity: 0.10, depthWrite: false,
        side: THREE.DoubleSide, blending: THREE.AdditiveBlending
      }));
      beam.position.y = 0.8;
      g.add(beam);
      this.beam = beam;

      this.t = Math.random() * 6;
    }

    update(dt) {
      this.t += dt;
      this.group.position.y = this.baseY + Math.sin(this.t * 2.2) * 0.035;
      this.ring.rotation.z += dt * 1.1;
      this.beam.material.opacity = 0.07 + Math.sin(this.t * 2.6) * 0.035;
    }

    dispose() {
      this.group.traverse(o => {
        if (o.isMesh) {
          if (o.material && o.material.dispose) o.material.dispose();
        }
      });
    }
  }

  class ItemManager {
    constructor(scene, effects, game) {
      this.scene = scene;
      this.effects = effects;
      this.game = game;
      this.items = [];
      this.near = null;
      this.onTake = null;
    }

    spawn(id, pos, count) {
      if (!ITEMS[id]) return null;
      const it = new GroundItem(id, count, pos);
      this.scene.add(it.group);
      this.items.push(it);
      return it;
    }

    /* A few caches around the map so exploring pays off. */
    seedWorld() {
      const spots = [
        [6, 22, 'bandage', 2], [-14, 12, 'ammo', 1], [18, 4, 'medkit', 1],
        [-8, -14, 'antibiotics', 1], [24, -22, 'armor', 1], [-26, -6, 'adrenaline', 1],
        [0, 38, 'ammo', 2], [30, 30, 'bandage', 3], [-30, 32, 'medkit', 1],
        [12, -34, 'antibiotics', 2], [-22, -34, 'ammo', 1], [38, -4, 'bandage', 2]
      ];
      for (const s of spots) this.spawn(s[2], new V3(s[0], 0, s[1]), s[3]);
    }

    maybeDrop(z) {
      const r = Math.random();
      const type = z.type;
      if (type === 'boss') {
        this.spawn('medkit', new V3(z.pos.x + 0.6, 0, z.pos.z), 1);
        this.spawn('ammo', new V3(z.pos.x - 0.6, 0, z.pos.z), 2);
        this.spawn('antibiotics', new V3(z.pos.x, 0, z.pos.z + 0.7), 1);
        return;
      }
      if (r < 0.16) {
        const pool = type === 'brute' ? ['ammo', 'medkit', 'armor'] : ['bandage', 'ammo', 'antibiotics', 'adrenaline'];
        const id = pool[Math.floor(Math.random() * pool.length)];
        this.spawn(id, new V3(z.pos.x + (Math.random() - 0.5) * 0.7, 0, z.pos.z + (Math.random() - 0.5) * 0.7), 1);
      }
    }

    update(dt, player) {
      for (const it of this.items) it.update(dt);
      this.near = null;
      if (!player || !player.alive) return;
      let best = 2.6;
      for (const it of this.items) {
        const d = Math.hypot(it.pos.x - player.pos.x, it.pos.z - player.pos.z);
        if (d < best) { best = d; this.near = it; }
      }
    }

    takeNearest(inventory) {
      const it = this.near;
      if (!it) return false;
      const left = inventory.add(it.id, it.count);
      const taken = it.count - left;
      if (taken <= 0) {
        if (this.game && this.game.ui) this.game.ui.toast('BACKPACK FULL', 1200);
        return false;
      }
      if (DS.audio) DS.audio.pickup(it.def.kind === 'heal' ? 'health' : 'ammo');
      if (this.game && this.game.ui) {
        this.game.ui.toast('PICKED UP ' + it.def.name + (taken > 1 ? ' ×' + taken : ''), 1400);
      }
      this._remove(it);
      this.near = null;
      return true;
    }

    _remove(it) {
      this.scene.remove(it.group);
      it.dispose();
      const i = this.items.indexOf(it);
      if (i >= 0) this.items.splice(i, 1);
    }

    clear() {
      for (const it of this.items.slice()) this._remove(it);
      this.items.length = 0;
      this.near = null;
    }
  }

  DS.Inventory = Inventory;
  DS.ItemManager = ItemManager;
  DS.GroundItem = GroundItem;
})();
