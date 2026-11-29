/* RED ARK GAMES — in-player tools: speedrun timer overlay + moves/controls drawer.
   Self-contained: injects its own styles and nodes, so play.html only adds one script tag. */
(function (window, document) {
  'use strict';

  var CSS = [
    '.rkt-btn{position:fixed;z-index:60;font:inherit;font-size:10px;font-weight:900;letter-spacing:.12em;color:#e7e8eb;background:#111318f2;border:1px solid #3a3f49;border-radius:99px;padding:7px 11px;cursor:pointer;backdrop-filter:blur(6px)}',
    '.rkt-btn:hover{border-color:var(--accent,#e32636);color:#fff}',
    '.rkt-btn[hidden]{display:none}',
    '#rktToggle{top:14px;right:14px}',
    '#rktDrawerTab{top:58px;right:14px;writing-mode:horizontal-tb}',
    '.rkt-timer{position:fixed;top:50px;right:14px;z-index:61;width:198px;padding:12px;border:1px solid #3a3f49;border-radius:12px;background:#0d0f14f5;box-shadow:0 18px 40px #0009;backdrop-filter:blur(10px)}',
    '.rkt-timer[hidden]{display:none}',
    '.rkt-time{font-variant-numeric:tabular-nums;font-size:26px;font-weight:900;letter-spacing:.06em;color:#fff;text-align:center;line-height:1}',
    '.rkt-time small{display:block;margin-top:5px;font-size:9px;letter-spacing:.18em;color:#8f939c}',
    '.rkt-btns{display:flex;gap:5px;margin-top:9px}',
    '.rkt-btns button{flex:1;font:inherit;font-size:9.5px;font-weight:900;letter-spacing:.08em;padding:7px 0;border-radius:7px;border:1px solid #3a3f49;background:#171a20;color:#d7d9de;cursor:pointer}',
    '.rkt-btns button:hover{border-color:var(--accent,#e32636);color:#fff}',
    '.rkt-btns button.is-live{background:var(--accent,#e32636);border-color:transparent;color:#fff}',
    '.rkt-splits{list-style:none;margin:9px 0 0;padding:0;max-height:104px;overflow:auto;font-size:10.5px;color:#a9adb6}',
    '.rkt-splits li{display:flex;justify-content:space-between;gap:8px;padding:3px 0;border-bottom:1px solid #ffffff0d;font-variant-numeric:tabular-nums}',
    '.rkt-splits li b{color:#e7e8eb;font-weight:800}',
    '.rkt-drawer{position:fixed;top:0;right:0;bottom:0;z-index:62;width:min(320px,86vw);transform:translateX(103%);transition:transform .28s ease;background:#0c0e13f7;border-left:1px solid #343943;box-shadow:-24px 0 60px #000a;display:flex;flex-direction:column;backdrop-filter:blur(12px)}',
    '.rkt-drawer.is-open{transform:none}',
    '.rkt-drawer header{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:16px 16px 12px;border-bottom:1px solid #262a32}',
    '.rkt-drawer h2{margin:0;font-size:11.5px;letter-spacing:.16em;color:#ff8a93}',
    '.rkt-drawer header button{background:none;border:1px solid #3a3f49;color:#d7d9de;border-radius:7px;width:26px;height:26px;font-size:15px;line-height:1;cursor:pointer}',
    '.rkt-drawer-body{padding:14px 16px 22px;overflow:auto;color:#c6c9cf;font-size:13px;line-height:1.6}',
    '.rkt-drawer-body h3{margin:16px 0 6px;font-size:9.5px;letter-spacing:.16em;color:#8f939c}',
    '.rkt-drawer-body h3:first-child{margin-top:0}',
    '.rkt-drawer-body p{margin:0 0 8px}',
    '.rkt-drawer-body ul{margin:0;padding-left:16px}',
    '.rkt-drawer-body li{margin:0 0 4px}',
    '.rkt-drawer-body kbd{display:inline-block;min-width:20px;text-align:center;padding:1px 5px;border:1px solid #454b56;border-bottom-width:2px;border-radius:5px;background:#171a20;color:#f0f1f3;font:inherit;font-size:11px;font-weight:800}',
    '.rkt-drawer-body .rkt-game{font-size:16px;font-weight:900;color:#fff;letter-spacing:.02em}',
    '@media(max-width:560px){#rktDrawerTab{top:52px}.rkt-timer{width:176px}}'
  ].join('\n');

  var TIPS = [
    'Press F or the fullscreen button in the player bar to go full screen.',
    'The player pauses itself when you switch tabs, so nothing runs while you are away.',
    'The panic key in the header leaves the page instantly, even from inside a game.'
  ];

  function node(tag, cls, text) {
    var el = document.createElement(tag);
    if (cls) el.className = cls;
    if (text != null) el.textContent = text;
    return el;
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }

  function stamp(ms) {
    var total = Math.max(0, ms);
    var minutes = Math.floor(total / 60000);
    var seconds = Math.floor((total % 60000) / 1000);
    var cents = Math.floor((total % 1000) / 10);
    return pad(minutes) + ':' + pad(seconds) + '.' + pad(cents);
  }

  function build() {
    var style = node('style');
    style.textContent = CSS;
    document.head.appendChild(style);

    var toggle = node('button', 'rkt-btn', '⏱ TIMER');
    toggle.id = 'rktToggle';
    toggle.type = 'button';
    toggle.hidden = true;
    toggle.setAttribute('aria-expanded', 'false');

    var drawerTab = node('button', 'rkt-btn', 'MOVES / CONTROLS');
    drawerTab.id = 'rktDrawerTab';
    drawerTab.type = 'button';
    drawerTab.hidden = true;
    drawerTab.setAttribute('aria-expanded', 'false');
    drawerTab.setAttribute('aria-controls', 'rktDrawer');

    var timer = node('div', 'rkt-timer');
    timer.id = 'rktTimer';
    timer.hidden = true;

    var time = node('div', 'rkt-time', '00:00.00');
    time.id = 'rktTime';
    time.appendChild(node('small', null, 'SPEEDRUN'));
    timer.appendChild(time);

    var buttons = node('div', 'rkt-btns');
    var start = node('button', null, 'START');
    start.id = 'rktStart';
    start.type = 'button';
    var split = node('button', null, 'SPLIT');
    split.id = 'rktSplit';
    split.type = 'button';
    var reset = node('button', null, 'RESET');
    reset.id = 'rktReset';
    reset.type = 'button';
    buttons.append(start, split, reset);
    timer.appendChild(buttons);

    var splits = node('ol', 'rkt-splits');
    splits.id = 'rktSplits';
    timer.appendChild(splits);

    var drawer = node('aside', 'rkt-drawer');
    drawer.id = 'rktDrawer';
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('aria-label', 'Moves and controls');
    var head = node('header');
    head.appendChild(node('h2', null, 'MOVES / CONTROLS'));
    var close = node('button', null, '×');
    close.id = 'rktDrawerClose';
    close.type = 'button';
    close.setAttribute('aria-label', 'Close moves and controls');
    head.appendChild(close);
    var body = node('div', 'rkt-drawer-body');
    body.id = 'rktDrawerBody';
    drawer.append(head, body);

    document.body.append(toggle, drawerTab, timer, drawer);

    var state = { running: false, base: 0, startedAt: 0, frame: 0, splits: [] };

    function shown() { return state.base + (state.running ? performance.now() - state.startedAt : 0); }

    function paint() {
      time.firstChild.nodeValue = stamp(shown());
    }

    function loop() {
      paint();
      if (state.running) state.frame = requestAnimationFrame(loop);
    }

    function setRunning(next) {
      if (next === state.running) return;
      if (next) { state.startedAt = performance.now(); }
      else { state.base = shown(); cancelAnimationFrame(state.frame); }
      state.running = next;
      start.textContent = next ? 'PAUSE' : (state.base > 0 ? 'RESUME' : 'START');
      start.classList.toggle('is-live', next);
      if (next) loop();
    }

    start.addEventListener('click', function () { setRunning(!state.running); });

    split.addEventListener('click', function () {
      var now = shown();
      var previous = state.splits.length ? state.splits[state.splits.length - 1] : 0;
      state.splits.push(now);
      var row = node('li');
      row.appendChild(node('b', null, 'SPLIT ' + state.splits.length));
      row.appendChild(node('span', null, stamp(now - previous)));
      splits.appendChild(row);
      splits.scrollTop = splits.scrollHeight;
    });

    reset.addEventListener('click', function () {
      setRunning(false);
      state.base = 0;
      state.splits.length = 0;
      splits.textContent = '';
      start.textContent = 'START';
      paint();
    });

    function showTimer(next) {
      timer.hidden = !next;
      toggle.setAttribute('aria-expanded', String(next));
      if (!next) setRunning(false);
    }

    toggle.addEventListener('click', function () { showTimer(timer.hidden); });

    /* ---- drawer content from the active game ---- */
    function controlsList() {
      var source = document.getElementById('mgc-controls');
      var text = source && !source.hidden ? source.textContent.replace(/^CONTROLS\s*/i, '').trim() : '';
      if (!text) return [];
      return text.split(/\s*,\s*/).filter(Boolean);
    }

    function renderDrawer() {
      var title = document.getElementById('mgc-title');
      body.textContent = '';
      body.appendChild(node('p', 'rkt-game', (title && title.textContent.trim()) || 'This game'));

      var list = controlsList();
      body.appendChild(node('h3', null, 'SAVED CONTROLS'));
      if (list.length) {
        var ul = node('ul');
        list.forEach(function (entry) {
          var li = node('li');
          var cut = entry.indexOf(' to ');
          if (cut > 0) {
            li.appendChild(node('kbd', null, entry.slice(0, cut).trim()));
            li.appendChild(document.createTextNode(' ' + entry.slice(cut + 1)));
          } else {
            li.appendChild(document.createTextNode(entry));
          }
          ul.appendChild(li);
        });
        body.appendChild(ul);
      } else {
        body.appendChild(node('p', null, 'This title has no saved control list yet. Most builds use WASD or the arrow keys, the mouse to look, and Space to jump or confirm.'));
      }

      body.appendChild(node('h3', null, 'SPECIAL MOVES'));
      var moves = node('ul');
      [['Shift', 'sprint, dash or block, depending on the build'],
        ['Space', 'jump, dodge or confirm'],
        ['E', 'interact, pick up or open'],
        ['Esc', 'release the game so the page takes the keyboard back']
      ].forEach(function (pair) {
        var li = node('li');
        li.appendChild(node('kbd', null, pair[0]));
        li.appendChild(document.createTextNode(' — ' + pair[1]));
        moves.appendChild(li);
      });
      body.appendChild(moves);

      body.appendChild(node('h3', null, 'TIPS'));
      var tips = node('ul');
      TIPS.forEach(function (tip) { tips.appendChild(node('li', null, tip)); });
      body.appendChild(tips);
    }

    function openDrawer(next) {
      drawer.classList.toggle('is-open', next);
      drawer.setAttribute('aria-hidden', String(!next));
      drawerTab.setAttribute('aria-expanded', String(next));
      if (next) { renderDrawer(); close.focus({ preventScroll: true }); }
    }

    drawerTab.addEventListener('click', function () { openDrawer(!drawer.classList.contains('is-open')); });
    close.addEventListener('click', function () { openDrawer(false); drawerTab.focus({ preventScroll: true }); });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && drawer.classList.contains('is-open')) openDrawer(false);
    });

    /* ---- show the tools only while a game is open ---- */
    var player = document.getElementById('mgc-player');
    if (!player) return;

    function sync() {
      var open = !player.hidden;
      toggle.hidden = !open;
      drawerTab.hidden = !open;
      if (!open) {
        showTimer(false);
        openDrawer(false);
      }
      paint();
    }

    if (window.MutationObserver) {
      new MutationObserver(sync).observe(player, { attributes: true, attributeFilter: ['hidden'] });
      var controls = document.getElementById('mgc-controls');
      if (controls) {
        new MutationObserver(function () {
          if (drawer.classList.contains('is-open')) renderDrawer();
        }).observe(controls, { childList: true, characterData: true, subtree: true });
      }
    }

    paint();
    sync();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', build);
  else build();
})(window, document);
