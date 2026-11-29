/* RED ARK GAMES — tab cloak.
 *
 * Keeps the browser tab, bookmark name and link preview neutral, and offers a
 * way to run the site inside an about:blank tab so the address bar shows
 * nothing at all. The choice is remembered in localStorage.
 *
 *   RedArkCloak.set('docs')       'classroom' | 'docs' | 'drive' | 'off'
 *   RedArkCloak.active()          true when a disguise is on
 *   RedArkCloak.titleFor(real)    the title to use for a page, disguised
 *   RedArkCloak.openBlank()       open the site inside an about:blank tab
 *   RedArkCloak.onChange(fn)      called after every change
 */
(function (window, document) {
  'use strict';

  var KEY = 'redark.cloak.v1';
  var PANIC_URL = 'https://google.com';
  /* The one-key exit. The studio can change it from the admin panel; both
     "`" and "~" mean the same physical key. */
  var PANIC_KEY = '`';

  var PRESETS = {
    classroom: {
      label: 'Google Classroom',
      title: 'Home - Google Classroom',
      description: 'Google Classroom helps students and teachers organize assignments, boost collaboration, and foster better communication.',
      icon: 'classroom'
    },
    docs: {
      label: 'Google Docs',
      title: 'Untitled document - Google Docs',
      description: 'Create and edit web-based documents, spreadsheets, and presentations. Store documents online and access them from any computer.',
      icon: 'docs'
    },
    drive: {
      label: 'Google Drive',
      title: 'My Drive - Google Drive',
      description: 'Google Drive is a safe place for all your files. Keep everything in one place and get to it from any device.',
      icon: 'drive'
    },
    off: {
      label: 'Off (RED ARK)',
      title: 'RED ARK GAMES',
      description: 'Thirty-five full games made here, plus official browser games from other studios, playable in this tab.',
      icon: 'ark'
    }
  };

  var ORDER = ['classroom', 'docs', 'drive', 'off'];
  var listeners = [];
  var state = { preset: 'classroom' };

  try {
    var saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && PRESETS[saved.preset]) state.preset = saved.preset;
  } catch (err) { /* first visit, or storage blocked */ }

  function svgIcon(kind) {
    var body;
    if (kind === 'classroom') {
      body = '<rect width="64" height="64" rx="14" fill="#0f9d58"/>' +
        '<rect x="13" y="17" width="38" height="26" rx="3" fill="#fff"/>' +
        '<circle cx="25" cy="28" r="5" fill="#0f9d58"/>' +
        '<path d="M18 38c0-4 14-4 14 0z" fill="#0f9d58"/>' +
        '<circle cx="40" cy="25" r="2" fill="#0f9d58"/><circle cx="45" cy="25" r="2" fill="#0f9d58"/>' +
        '<circle cx="40" cy="31" r="2" fill="#0f9d58"/><circle cx="45" cy="31" r="2" fill="#0f9d58"/>' +
        '<rect x="13" y="47" width="38" height="4" rx="2" fill="#fff" opacity=".9"/>';
    } else if (kind === 'docs') {
      body = '<rect width="64" height="64" rx="14" fill="#f1f3f4"/>' +
        '<path d="M22 12h14l10 10v30a3 3 0 0 1-3 3H22a3 3 0 0 1-3-3V15a3 3 0 0 1 3-3z" fill="#4285f4"/>' +
        '<path d="M36 12l10 10H39a3 3 0 0 1-3-3z" fill="#a1c2fa"/>' +
        '<g fill="#fff"><rect x="26" y="30" width="18" height="2.6" rx="1.3"/>' +
        '<rect x="26" y="37" width="18" height="2.6" rx="1.3"/>' +
        '<rect x="26" y="44" width="12" height="2.6" rx="1.3"/></g>';
    } else if (kind === 'drive') {
      body = '<rect width="64" height="64" rx="14" fill="#fff"/>' +
        '<path d="M24 13h16l14 24-8 14H18l-8-14z" fill="none"/>' +
        '<path d="M24 13h16l7 12H31z" fill="#0f9d58"/>' +
        '<path d="M47 25l7 12-8 14H32l8-14z" fill="#f4b400"/>' +
        '<path d="M24 13L10 37l8 14h14l-8-14z" fill="#4285f4"/>';
    } else {
      body = '<rect width="64" height="64" rx="14" fill="#090a0d"/>' +
        '<circle cx="32" cy="32" r="17" fill="#e32636"/>';
    }
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' + body + '</svg>');
  }

  function meta(attr, name, value) {
    var el = document.head.querySelector('meta[' + attr + '="' + name + '"]');
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, name);
      document.head.appendChild(el);
    }
    el.setAttribute('content', value);
  }

  function iconLink() {
    var el = document.querySelector('link[rel~="icon"]');
    if (!el) {
      el = document.createElement('link');
      el.rel = 'icon';
      document.head.appendChild(el);
    }
    return el;
  }

  function apply() {
    var p = PRESETS[state.preset] || PRESETS.classroom;
    document.title = p.title;
    iconLink().href = svgIcon(p.icon);
    meta('property', 'og:title', p.title);
    meta('property', 'og:description', p.description);
    meta('name', 'twitter:title', p.title);
    meta('name', 'twitter:description', p.description);
    meta('name', 'description', p.description);
    var sel = document.getElementById('cloakPreset');
    if (sel && sel.value !== state.preset) sel.value = state.preset;
    listeners.forEach(function (fn) {
      try { fn(state.preset); } catch (err) { /* a listener must not break the page */ }
    });
  }

  function set(preset) {
    if (!PRESETS[preset]) return;
    state.preset = preset;
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (err) { /* storage blocked */ }
    apply();
  }

  function isPanicKey(key) {
    if (key === PANIC_KEY) return true;
    if (PANIC_KEY === '`' && key === '~') return true;
    if (PANIC_KEY === '~' && key === '`') return true;
    return false;
  }

  function isTyping(e) {
    var t = e.target;
    return !!(t && t.closest && t.closest('input, textarea, select, [contenteditable="true"]'));
  }

  /* Repaint the tab as Google Classroom, then leave. Cheap enough to run on
     the way out, and it means the last thing the browser shows is the cover. */
  function panic() {
    try {
      document.title = PRESETS.classroom.title;
      var link = document.querySelector('link[rel="icon"]');
      if (link) link.href = svgIcon('classroom');
    } catch (err) { /* the page is on its way out */ }
    try { window.location.replace(PANIC_URL); } catch (err) { /* blocked */ }
  }

  function panicGuard(e) {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (isTyping(e)) return;
    if (isPanicKey(e.key)) {
      e.preventDefault();
      panic();
    }
  }

  /* about:blank has no address of its own, so the site runs inside a frame
     of a blank tab and the URL bar stays empty. The frame is built from DOM
     nodes instead of document.write(): writing would give the blank tab the
     site's address in the URL bar, which is the one thing this must avoid. */
  function fillBlank(win, src, title) {
    var doc = win.document;
    doc.title = title;
    var head = doc.head || doc.documentElement.appendChild(doc.createElement('head'));
    var icon = doc.createElement('link');
    icon.rel = 'icon';
    icon.href = svgIcon(PRESETS[state.preset].icon);
    head.appendChild(icon);
    var style = doc.createElement('style');
    style.textContent = 'html,body{margin:0;height:100%;background:#fff;overflow:hidden}' +
      'iframe{border:0;width:100%;height:100%;display:block}';
    head.appendChild(style);

    var body = doc.body || doc.documentElement.appendChild(doc.createElement('body'));
    body.textContent = '';
    var frame = doc.createElement('iframe');
    frame.src = src;
    frame.setAttribute('allow', 'fullscreen; autoplay; gamepad; pointer-lock');
    frame.setAttribute('allowfullscreen', '');
    body.appendChild(frame);

    win.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isPanicKey(e.key)) {
        e.preventDefault();
        try { win.location.replace(PANIC_URL); } catch (err) { /* blocked */ }
      }
    });
  }

  /* A window opened by script is a pop-up, and browsers block those. A link
     the person just clicked that targets about:blank is an ordinary tab, so
     the tab comes from a real anchor click and the opener only fills it in
     afterwards through the tab's name. Nothing here is a pop-up, and no
     pop-up warning is needed. */
  var BLANK_NAME = 'redark_cloak_tab';

  /* A one-line, in-page note instead of an alert: it only appears when the
     browser refuses to give the site a tab at all (a locked-down preview
     frame, or tabs disabled), so the button never fails silently. */
  function note(msg) {
    var el = document.getElementById('cloakNote');
    if (!el) return;
    el.textContent = msg || '';
    el.hidden = !msg;
  }

  function openBlank() {
    note('');
    var src = window.location.href;
    var title = PRESETS[state.preset].title;

    var painted = false;
    var tries = 0;
    /* Ask for the tab right now, while the click still counts as the person's
       own action. A look-up by name later, on a timer, is outside that grace
       period, and browsers that refuse it are why the button could look dead
       even in an ordinary tab. */
    var target = null;
    try { target = window.open('about:blank', BLANK_NAME); } catch (err) { target = null; }
    function paint() {
      var win = target && !target.closed ? target : null;
      if (!win) { try { win = window.open('', BLANK_NAME); } catch (err) { win = null; } }
      if (win) {
        try {
          // Leave a page the person opened in that tab themselves alone.
          if (win.location.href !== 'about:blank') {
            painted = true;
          } else if (win.document && win.document.body) {
            fillBlank(win, src, title);
            try { win.opener = null; } catch (err) { /* the tab keeps its opener */ }
            painted = true;
          }
        } catch (err) { /* the tab is not ready for writing yet */ }
      }
      if (!painted && ++tries < 20) { window.setTimeout(paint, 100); return; }
      if (!painted) note('This page cannot open a tab — the site is inside a preview frame or tabs are blocked. Use the site at its own address.');
    }
    paint();
    window.setTimeout(paint, 40);
    return true;
  }

  document.addEventListener('keydown', panicGuard, true);

  /* A game runs in its own frame, so its keydown never reaches this document.
     Same-origin game frames get the same guard; a cross-origin frame (an
     official title embedded from its own site) cannot be reached at all, which
     is why the header pill stays clickable as the fallback. */
  function guardFrame(frame) {
    var doc = null;
    try { doc = frame.contentDocument; } catch (err) { return; }
    if (!doc || doc.__redarkGuard) return;
    doc.__redarkGuard = true;
    doc.addEventListener('keydown', function (e) {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isTyping(e)) return;
      if (isPanicKey(e.key)) {
        e.preventDefault();
        panic();
      }
    }, true);
  }

  function guardFrames() {
    var frames = document.querySelectorAll('iframe');
    for (var i = 0; i < frames.length; i++) {
      guardFrame(frames[i]);
      if (!frames[i].__redarkLoad) {
        frames[i].__redarkLoad = true;
        frames[i].addEventListener('load', function () { guardFrame(this); });
      }
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', guardFrames);
  else guardFrames();
  if (window.MutationObserver) {
    new MutationObserver(guardFrames).observe(document.documentElement, { childList: true, subtree: true });
  }

  window.RedArkCloak = {
    presets: ORDER.map(function (k) { return { id: k, label: PRESETS[k].label }; }),
    set: set,
    current: function () { return state.preset; },
    active: function () { return state.preset !== 'off'; },
    titleFor: function (real) { return state.preset === 'off' ? real : PRESETS[state.preset].title; },
    openBlank: openBlank,
    panic: panic,
    panicKey: function () { return PANIC_KEY; },
    setPanicKey: function (key) {
      if (typeof key === 'string' && key.length === 1) PANIC_KEY = key;
      var pill = document.getElementById('panicPill');
      if (pill) pill.textContent = PANIC_KEY;
    },
    onChange: function (fn) { if (typeof fn === 'function') listeners.push(fn); },
    apply: apply
  };

  /* The static <title> in the markup already is the disguise, so there is
     nothing to repaint before scripts run; this only refreshes the meta tags. */
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', apply);
  else apply();
})(window, document);
