// Speech bubbles: talking to people, zombies, dogs and cats.
var Talk = (function () {
  var T = { bubbles: [], layer: null, serial: 0 };
  var v = new THREE.Vector3();

  var LINES = {
    calm: [
      'Chai is better than coffee, boss.',
      'You looking for the paan shop?',
      'The bus is late. Again.',
      'Nice weather for the gali.',
      'Careful swinging that pipe around.',
      'Two rupees for a samosa.',
      'Dogs around here think they own the street.'
    ],
    angry: [
      'Do not touch me.',
      'You want trouble?',
      'Get out of my shop!',
      'I am calling the police.'
    ],
    scared: [
      'Help! Somebody!',
      'Leave me alone!',
      'My arm... it hurts.',
      'Call an ambulance, please.',
      'I just want to go home.'
    ],
    hurt: [
      'Ow... that really hurt.',
      'I am bleeding, boss.',
      'A band-aid would be nice.',
      'Do you have a bandage?'
    ],
    friendly: [
      'You are alright, yaar.',
      'Thanks for checking on me.',
      'Come by the shop anytime.',
      'Nobody talks to me anymore.'
    ],
    zombie: [
      'Braaains...',
      'Uhhh... chai...',
      'Join us...',
      'Hnnngg... so hungry.',
      'It hurts... everything hurts.'
    ],
    dummy: ['...', '(test dummy) hit me again.', 'I feel nothing.'],
    cat: ['Meow.', 'Mrrrp.', 'Mrrow!', 'Purrrr.'],
    dog: ['Woof.', 'Grrr...', 'Arf!', 'Woof woof.']
  };

  function pick(arr) {
    return arr[(Math.random() * arr.length) | 0];
  }

  function ensureLayer() {
    if (T.layer) return T.layer;
    T.layer = document.createElement('div');
    T.layer.id = 'talk-layer';
    var app = document.getElementById('app') || document.body;
    app.appendChild(T.layer);
    return T.layer;
  }

  function bubbleFor(entity) {
    for (var i = 0; i < T.bubbles.length; i++) if (T.bubbles[i].entity === entity) return T.bubbles[i];
    return null;
  }

  T.say = function (entity, text, ms) {
    if (!entity) return null;
    ensureLayer();
    var b = bubbleFor(entity);
    if (!b) {
      var el = document.createElement('div');
      el.className = 'talk-bubble';
      el.textContent = text;
      T.layer.appendChild(el);
      b = { entity: entity, el: el, life: 0, ttl: 1, id: ++T.serial };
      T.bubbles.push(b);
    } else {
      b.el.textContent = text;
    }
    b.ttl = ms || 3.2;
    b.life = 0;
    b.el.classList.add('show');
    return b;
  };

  // Pick a line for an entity based on what happened to it lately.
  T.lineFor = function (entity) {
    if (!entity) return '...';
    var k = entity.kind;
    if (k === 'zombie') return pick(LINES.zombie);
    if (k === 'dummy') return pick(LINES.dummy);
    if (k === 'cat') return pick(LINES.cat);
    if (k === 'dog') return pick(LINES.dog);
    if (entity.friend >= 2) return pick(LINES.friendly);
    if (entity.hp < entity.maxHp * 0.75 && Math.random() < 0.7) return pick(LINES.hurt);
    if (entity.fear > 0.5) return pick(LINES.scared);
    if (entity.mood === 'angry') return pick(LINES.angry);
    return pick(LINES.calm);
  };

  // Talking calms an upset person and makes them friendlier.
  T.talkTo = function (entity) {
    if (!entity) return null;
    var text = T.lineFor(entity);
    if (entity.kind !== 'zombie' && entity.kind !== 'dummy' && entity.kind !== 'cat' && entity.kind !== 'dog') {
      entity.friend = Math.min(4, (entity.friend || 0) + 1);
      entity.fear = Math.max(0, (entity.fear || 0) - 2);
      if (entity.mood === 'angry' && entity.friend >= 1) entity.mood = 'calm';
    }
    T.say(entity, text, 3.4);
    return { text: text, kind: entity.kind };
  };

  T.update = function (dt) {
    if (!T.bubbles.length || !World.camera) return;
    var w = window.innerWidth, h = window.innerHeight;
    for (var i = T.bubbles.length - 1; i >= 0; i--) {
      var b = T.bubbles[i];
      var e = b.entity;
      b.life += dt;
      var gone = !e || e.removed || (!e.alive && e.kind !== 'player');
      var headY = e && e.kind === 'cat' ? 0.75 : (e && (e.kind === 'dog' ? 1.1 : 2.0));
      if (e) {
        v.set(e.pos.x, e.pos.y + headY, e.pos.z);
        v.project(World.camera);
        var onScreen = v.z > -1 && v.z < 1 && Math.abs(v.x) < 1.6 && Math.abs(v.y) < 1.6;
        if (!onScreen) gone = true;
        b.el.style.transform = 'translate(' + Math.round((v.x * 0.5 + 0.5) * w) + 'px,' +
          Math.round((-v.y * 0.5 + 0.5) * h) + 'px) translate(-50%,-100%)';
      }
      if (b.life > b.ttl) gone = true;
      if (gone) {
        if (b.el.parentNode) b.el.parentNode.removeChild(b.el);
        T.bubbles.splice(i, 1);
      }
    }
  };

  T.clear = function () {
    for (var i = T.bubbles.length - 1; i >= 0; i--) {
      var b = T.bubbles[i];
      if (b.el.parentNode) b.el.parentNode.removeChild(b.el);
    }
    T.bubbles.length = 0;
  };

  T.count = function () { return T.bubbles.length; };
  return T;
})();
