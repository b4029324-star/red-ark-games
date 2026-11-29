/* RED ARK GAMES — accent theme switcher.
 *
 * Injected on every page: defines the --accent custom property (mapping the
 * site's existing --red onto it) and mounts a compact pill in the footer so a
 * visitor can pick Crimson, Electric Blue, Toxic Green or Monochrome. The
 * choice is remembered in localStorage and applied before first paint.
 *
 *   RedArkTheme.set('blue')      crimson | blue | green | mono
 *   RedArkTheme.current()        the active id
 */
(function (window, document) {
  'use strict';

  var KEY = 'redark.theme.v1';
  var THEMES = [
    { id: 'crimson', label: 'Crimson', colour: '#e32636' },
    { id: 'blue', label: 'Electric', colour: '#2f7dff' },
    { id: 'green', label: 'Toxic', colour: '#49e06b' },
    { id: 'mono', label: 'Mono', colour: '#d7dbe2' }
  ];
  var IDS = THEMES.map(function (t) { return t.id; });

  function read() {
    try {
      var saved = JSON.parse(localStorage.getItem(KEY));
      if (saved && IDS.indexOf(saved.id) >= 0) return saved.id;
    } catch (err) { /* storage blocked */ }
    return 'crimson';
  }

  var state = { id: read() };

  var CSS = ':root{--accent:#e32636;--accent-soft:#e3263640;--red:var(--accent)}' +
    'html[data-theme="blue"]{--accent:#2f7dff;--accent-soft:#2f7dff40}' +
    'html[data-theme="green"]{--accent:#49e06b;--accent-soft:#49e06b40}' +
    'html[data-theme="mono"]{--accent:#d7dbe2;--accent-soft:#d7dbe240}' +
    'html[data-theme] .eyebrow,html[data-theme] .back{color:var(--accent)}' +
    'html[data-theme] .brand span{color:var(--accent)}' +
    '.theme-switch{display:flex;align-items:center;justify-content:center;gap:9px;flex-wrap:wrap;margin:14px auto 0}' +
    '.theme-switch span{font-size:10px;font-weight:900;letter-spacing:.16em;color:#8f939c}' +
    '.theme-dot{width:22px;height:22px;border-radius:50%;border:2px solid #ffffff26;background:var(--dot);cursor:pointer;padding:0;transition:transform .15s ease,border-color .15s ease}' +
    '.theme-dot:hover{transform:scale(1.08)}' +
    '.theme-dot[aria-pressed="true"]{border-color:#fff;box-shadow:0 0 0 2px #000 inset}' +
    '.theme-dot:focus-visible{outline:2px solid var(--dot);outline-offset:2px}' +
    '.theme-name{font-size:11px;font-weight:800;letter-spacing:.06em;color:#c9ccd3;min-width:64px;text-align:left}';

  function paint() {
    var root = document.documentElement;
    if (state.id === 'crimson') root.removeAttribute('data-theme');
    else root.setAttribute('data-theme', state.id);
    var name = document.getElementById('themeName');
    if (name) name.textContent = (THEMES.filter(function (t) { return t.id === state.id; })[0] || THEMES[0]).label;
    var dots = document.querySelectorAll('.theme-dot');
    for (var i = 0; i < dots.length; i++) {
      dots[i].setAttribute('aria-pressed', dots[i].getAttribute('data-dot') === state.id ? 'true' : 'false');
    }
  }

  function set(id) {
    if (IDS.indexOf(id) < 0) return;
    state.id = id;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) { /* storage blocked */ }
    paint();
  }

  function mount() {
    var host = document.querySelector('footer');
    var wrap = document.createElement('div');
    wrap.className = 'theme-switch';
    wrap.setAttribute('role', 'group');
    wrap.setAttribute('aria-label', 'Accent colour');
    var label = document.createElement('span');
    label.textContent = 'ACCENT';
    wrap.appendChild(label);
    THEMES.forEach(function (t) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'theme-dot';
      b.setAttribute('data-dot', t.id);
      b.setAttribute('aria-label', t.label);
      b.title = t.label;
      b.style.setProperty('--dot', t.colour);
      b.addEventListener('click', function () { set(t.id); });
      wrap.appendChild(b);
    });
    var nameEl = document.createElement('span');
    nameEl.className = 'theme-name';
    nameEl.id = 'themeName';
    wrap.appendChild(nameEl);
    if (host) host.appendChild(wrap);
    else { wrap.style.position = 'fixed'; wrap.style.right = '14px'; wrap.style.bottom = '14px'; document.body.appendChild(wrap); }
    paint();
  }

  // Style first so the page never flashes the wrong accent.
  var style = document.createElement('style');
  style.textContent = CSS;
  (document.head || document.documentElement).appendChild(style);
  paint();

  window.RedArkTheme = { themes: THEMES, set: set, current: function () { return state.id; } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})(window, document);
