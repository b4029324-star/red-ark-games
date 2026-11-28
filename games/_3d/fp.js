/* RED ARK GAMES — first-person walker shared by the story and horror titles.
   Mouse drag (or arrow keys) turns, WASD walks, colliders are boxes in XZ. */
(function () {
  'use strict';
  var FP = {};

  FP.rig = function (o) {
    o = o || {};
    var K = window.RedArk3D;
    var camera = o.camera;
    var eye = o.eye === undefined ? 1.62 : o.eye;
    var speed = o.speed === undefined ? 3.1 : o.speed;
    var rig = {
      pos: new THREE.Vector3(o.x || 0, 0, o.z || 0),
      yaw: o.yaw || 0,
      pitch: 0,
      radius: o.radius === undefined ? 0.45 : o.radius,
      colliders: o.colliders || [],
      bounds: o.bounds || 40,
      enabled: false,
      eye: eye,
      bob: 0
    };

    var drag = false, lx = 0, ly = 0;
    function canvas() { return document.querySelector('#stage canvas') || document.body; }
    canvas().addEventListener('pointerdown', function (e) {
      if (!rig.enabled) return;
      drag = true; lx = e.clientX; ly = e.clientY;
    });
    window.addEventListener('pointerup', function () { drag = false; });
    window.addEventListener('pointermove', function (e) {
      if (!drag || !rig.enabled) return;
      rig.yaw -= (e.clientX - lx) * 0.0032;
      rig.pitch = Math.max(-0.85, Math.min(0.65, rig.pitch - (e.clientY - ly) * 0.0024));
      lx = e.clientX; ly = e.clientY;
    });

    function blocked(x, z) {
      for (var i = 0; i < rig.colliders.length; i++) {
        var c = rig.colliders[i];
        if (Math.abs(x - c.x) < c.hw + rig.radius && Math.abs(z - c.z) < c.hd + rig.radius) return true;
      }
      return Math.abs(x) > rig.bounds || Math.abs(z) > rig.bounds;
    }

    /* world-space forward on the ground plane */
    rig.forward = function () { return new THREE.Vector3(-Math.sin(rig.yaw), 0, -Math.cos(rig.yaw)); };
    rig.right = function () { return new THREE.Vector3(Math.cos(rig.yaw), 0, -Math.sin(rig.yaw)); };

    rig.update = function (dt) {
      var f = 0, s = 0;
      if (rig.enabled) {
        f = (K.keys.down('KeyW') || K.keys.down('ArrowUp') ? 1 : 0) - (K.keys.down('KeyS') || K.keys.down('ArrowDown') ? 1 : 0);
        s = (K.keys.down('KeyD') ? 1 : 0) - (K.keys.down('KeyA') ? 1 : 0);
        var turn = (K.keys.down('ArrowRight') ? 1 : 0) - (K.keys.down('ArrowLeft') ? 1 : 0);
        if (turn) rig.yaw -= turn * 1.9 * dt;
      }
      var len = Math.hypot(f, s) || 1;
      var step = speed * dt / len;
      var fx = rig.forward(), rx = rig.right();
      var dx = (fx.x * f + rx.x * s) * step;
      var dz = (fx.z * f + rx.z * s) * step;
      if (dx && !blocked(rig.pos.x + dx, rig.pos.z)) rig.pos.x += dx;
      if (dz && !blocked(rig.pos.x, rig.pos.z + dz)) rig.pos.z += dz;
      if (f || s) rig.bob += dt * 9; else rig.bob += dt * 2;
      camera.position.set(rig.pos.x, eye + Math.sin(rig.bob) * 0.035, rig.pos.z);
      camera.rotation.set(rig.pitch, rig.yaw, 0, 'YXZ');
    };

    rig.at = function (x, z, yaw) {
      rig.pos.set(x, 0, z);
      if (yaw !== undefined) rig.yaw = yaw;
    };
    rig.look = function (x, y, z) {
      var dx = x - camera.position.x, dy = y - camera.position.y, dz = z - camera.position.z;
      rig.yaw = Math.atan2(-dx, -dz);
      rig.pitch = Math.atan2(dy, Math.hypot(dx, dz));
    };
    return rig;
  };

  /* Forward ray from the camera, used for "am I aiming at it" checks. */
  FP.aim = function (camera, objects) {
    var ray = new THREE.Raycaster();
    var dir = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
    ray.set(camera.position, dir);
    var hits = ray.intersectObjects(objects, true);
    return hits.length ? hits[0] : null;
  };

  window.RedArkFP = FP;
})();
