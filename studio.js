/* RED ARK GAMES — studio desk.
 *
 * Everything the studio runs day to day: patch-notes ticker, RED ARK LABS
 * prototypes, the update poll, the fighter pitch box, the weekly bounty, the
 * bug desk, the wall of champions and the hero spotlight. Player submissions
 * never touch a database: they open a pre-filled Gmail compose window.
 *
 * Reads come from Supabase when cloud-config.js is filled in, and fall back to
 * this browser otherwise, so the page always has something to show.
 */
(function (window, document) {
  'use strict';

  /* ---- feature 1: the one address every submission goes to ---- */
  var STUDIO_EMAIL = 'b4029324@gmail.com'; // the studio inbox: same address as contact.html
  var PLACEHOLDER_EMAIL = 'YOUR_GMAIL@gmail.com'; // old builds saved this; warn if it ever comes back

  var CLOUD = window.RedArkCloud;
  var cloudOn = !!(CLOUD && CLOUD.configured && CLOUD.configured());
  var LOCAL_KEY = 'redark.studio.v3';
  var VOTE_KEY = 'redark.poll.vote.v1';

  var DEFAULTS = {
    settings: {
      studio_email: STUDIO_EMAIL,
      panic_key: '`',
      /* Empty on purpose: no hero has been crowned yet. The first real pick
         is set in Admin -> STUDIO and only then fills the spotlight. */
      hero_name: '',
      hero_power: '',
      hero_finisher: '',
      bounty_game: 'Red Mesa',
      bounty_target: 'Survive 8 waves with every shop still standing',
      bounty_note: 'Screenshot the results screen with the wave count visible. Fastest verified clear takes the week.',
      bounty_reward: 'Wall of Champions spot + a named shop in the next western map',
      poll_question: 'Which mode should the next update add?'
    },
    poll: {
      id: 'current',
      question: 'Which mode should the next update add?',
      options: ['Tag-team fights', 'Endless wave mode', 'Photo mode', 'A second western map']
    },
    patches: [
      { title: 'Realism pass on all ten 3D titles', body: 'Painted materials, environment light, dust and contact shadows across the 3D roster.', published_on: '2026-11-27' },
      { title: 'Wall of Champions opens', body: 'Bounty winners, hero creators and QA testers now get a permanent spot on the wall.', published_on: '2026-11-26' },
      { title: 'Studio desk goes live', body: 'Pitches, bounties and bug reports now open straight into the studio inbox.', published_on: '2026-11-25' }
    ],
    labs: [
      { id: 'lab-iron-ring', name: 'Iron Ring: Tag Team', genre: 'Fighting', percent: 62, url: 'play.html?game=iron-ring', badge: 'ALPHA',
        features: 'Two fighters, one health bar|Tag switch on Q|New corner crowd' },
      { id: 'lab-blockyard', name: 'Blockyard: Weather', genre: 'Sandbox', percent: 38, url: 'play.html?game=blockyard', badge: 'IN-DEV',
        features: 'Rain and dust storms|Wind pushes loose blocks|Night lighting pass' },
      { id: 'lab-paper-moon', name: 'Paper Moon: Second Line', genre: 'Story', percent: 74, url: 'play.html?game=paper-moon', badge: 'ALPHA',
        features: 'A fourth stranger|Two new endings|Carriage ambience' },
      { id: 'lab-breach-point', name: 'Breach Point: Co-op', genre: 'Shooter', percent: 21, url: 'play.html?game=breach-point', badge: 'IN-DEV',
        features: 'Shared breach door|Split wave budget|Downed-and-revive' }
    ],
    /* Empty on purpose: nobody has won anything yet, and the wall must not
       invent a winner. The first real claim is added in Admin -> STUDIO. */
    champions: []
  };

  var data = null;
  var listeners = [];

  /* ---------- small helpers ---------- */

  function clone(v) { return JSON.parse(JSON.stringify(v)); }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); }

  function escapeHtml(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function today() {
    var d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }

  function shortDate(value) {
    if (!value) return '';
    var parts = String(value).slice(0, 10).split('-');
    if (parts.length !== 3) return String(value);
    var months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    return months[(+parts[1] || 1) - 1] + ' ' + (+parts[2]);
  }

  function idFor(prefix) {
    return prefix + '-' + Math.random().toString(36).slice(2, 9);
  }

  function announce() {
    listeners.forEach(function (fn) {
      try { fn(data); } catch (err) { /* a listener must not break the page */ }
    });
  }

  /* ---------- storage ---------- */

  function localState() {
    try {
      var saved = JSON.parse(localStorage.getItem(LOCAL_KEY));
      if (saved && saved.settings) return saved;
    } catch (err) { /* first visit */ }
    return null;
  }

  function saveLocal() {
    try { localStorage.setItem(LOCAL_KEY, JSON.stringify(data)); } catch (err) { /* storage blocked */ }
  }

  function mergeSettings(row) {
    var out = clone(DEFAULTS.settings);
    Object.keys(row || {}).forEach(function (k) {
      if (row[k] !== null && row[k] !== undefined && row[k] !== '') out[k] = row[k];
    });
    return out;
  }

  function featuresOf(value) {
    if (Array.isArray(value)) return value.filter(Boolean);
    return String(value || '').split(/[|\n;]+/).map(function (s) { return s.trim(); }).filter(Boolean);
  }

  function normaliseLabs(rows) {
    return (rows || []).map(function (r, i) {
      return {
        id: r.id || idFor('lab'),
        name: r.name || 'Untitled build',
        genre: r.genre || '',
        percent: Math.max(0, Math.min(100, parseInt(r.percent, 10) || 0)),
        url: r.url || '',
        badge: (r.badge || 'ALPHA').toUpperCase(),
        features: featuresOf(r.features),
        sort: r.sort != null ? r.sort : i
      };
    }).sort(function (a, b) { return a.sort - b.sort; });
  }

  function loadAll() {
    if (!cloudOn) {
      var saved = localState();
      data = saved ? {
        settings: mergeSettings(saved.settings),
        poll: saved.poll || clone(DEFAULTS.poll),
        patches: saved.patches || clone(DEFAULTS.patches),
        labs: normaliseLabs(saved.labs || DEFAULTS.labs),
        champions: saved.champions || clone(DEFAULTS.champions),
        votes: saved.votes || {}
      } : {
        settings: clone(DEFAULTS.settings),
        poll: clone(DEFAULTS.poll),
        patches: clone(DEFAULTS.patches),
        labs: normaliseLabs(DEFAULTS.labs),
        champions: clone(DEFAULTS.champions),
        votes: {}
      };
      announce();
      return Promise.resolve(data);
    }

    function safe(promise) { return promise.catch(function () { return []; }); }

    return Promise.all([
      safe(CLOUD.listRows('studio_settings', '&id=eq.main')),
      safe(CLOUD.listRows('patch_notes', '&order=published_on.desc')),
      safe(CLOUD.listRows('labs', '&order=sort.asc')),
      safe(CLOUD.listRows('champions', '&order=created_at.desc')),
      safe(CLOUD.listRows('polls', '&id=eq.current')),
      safe(CLOUD.listRows('poll_votes'))
    ]).then(function (res) {
      var settings = res[0][0] || {};
      var poll = res[4][0] || {};
      var votes = {};
      res[5].forEach(function (v) {
        votes[v.option] = (votes[v.option] || 0) + 1;
      });
      data = {
        settings: mergeSettings(settings),
        poll: {
          id: poll.id || 'current',
          question: poll.question || DEFAULTS.poll.question,
          options: featuresOf(poll.options).length ? featuresOf(poll.options) : clone(DEFAULTS.poll.options)
        },
        patches: (res[1].length ? res[1] : clone(DEFAULTS.patches)),
        labs: normaliseLabs(res[2].length ? res[2] : DEFAULTS.labs),
        champions: (res[3].length ? res[3] : clone(DEFAULTS.champions)),
        votes: votes
      };
      announce();
      return data;
    });
  }

  /* ---------- gmail compose ---------- */

  function composeUrl(subject, body) {
    var to = (data && data.settings.studio_email) || STUDIO_EMAIL;
    return 'https://mail.google.com/mail/?view=cm&fs=1&tf=1' +
      '&to=' + encodeURIComponent(to) +
      '&su=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body);
  }

  function openCompose(subject, body) {
    var url = composeUrl(subject, body);
    var win = window.open(url, '_blank', 'noopener');
    if (!win) window.location.href = url;
    return url;
  }

  function footerNote() {
    return '\n\n— sent from RED ARK GAMES';
  }

  /* ---------- feature 2: patch-notes ticker ---------- */

  var tickerIndex = 0;
  var tickerTimer = null;

  function renderTicker() {
    var host = document.getElementById('studioTicker');
    if (!host) return;
    var notes = (data.patches || []).slice(0, 6);
    clear(host);
    if (!notes.length) { host.hidden = true; return; }
    host.hidden = false;

    var label = el('span', 'ticker-label', 'LATEST PATCH NOTES');
    var track = el('div', 'ticker-track');
    var dots = el('div', 'ticker-dots');
    var body = el('div', 'ticker-body');
    track.appendChild(body);
    host.appendChild(label);
    host.appendChild(track);

    function show(i) {
      tickerIndex = ((i % notes.length) + notes.length) % notes.length;
      var note = notes[tickerIndex];
      clear(body);
      body.appendChild(el('span', 'ticker-date', shortDate(note.published_on)));
      body.appendChild(el('b', 'ticker-title', note.title || 'Update'));
      body.appendChild(el('span', 'ticker-text', note.body || ''));
      var kids = dots.children;
      for (var k = 0; k < kids.length; k++) kids[k].setAttribute('aria-current', k === tickerIndex ? 'true' : 'false');
    }

    notes.forEach(function (note, i) {
      var dot = el('button', 'ticker-dot');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Patch note ' + (i + 1) + ': ' + (note.title || ''));
      dot.addEventListener('click', function () { show(i); restart(); });
      dots.appendChild(dot);
    });
    if (notes.length > 1) {
      var next = el('button', 'ticker-next', '›');
      next.type = 'button';
      next.setAttribute('aria-label', 'Next patch note');
      next.addEventListener('click', function () { show(tickerIndex + 1); restart(); });
      track.appendChild(next);
      track.appendChild(dots);
    }

    function restart() {
      if (tickerTimer) window.clearInterval(tickerTimer);
      if (notes.length < 2) return;
      tickerTimer = window.setInterval(function () { show(tickerIndex + 1); }, 7000);
    }
    host.addEventListener('mouseenter', function () { if (tickerTimer) window.clearInterval(tickerTimer); });
    host.addEventListener('mouseleave', restart);
    show(0);
    restart();
  }

  /* ---------- feature 3: RED ARK LABS ---------- */

  function renderLabs() {
    var host = document.getElementById('labsGrid');
    if (!host) return;
    clear(host);
    (data.labs || []).forEach(function (lab) {
      var card = el('article', 'lab-card');
      var top = el('div', 'lab-top');
      top.appendChild(el('span', 'lab-badge', lab.badge || 'ALPHA'));
      if (lab.genre) top.appendChild(el('span', 'lab-genre', lab.genre));
      card.appendChild(top);
      card.appendChild(el('h3', null, lab.name));

      var bar = el('div', 'lab-bar');
      var fill = el('i');
      fill.style.width = lab.percent + '%';
      bar.appendChild(fill);
      card.appendChild(bar);

      var meta = el('div', 'lab-meta');
      meta.appendChild(el('span', 'lab-percent', lab.percent + '% COMPLETE'));
      meta.appendChild(el('span', 'lab-count', (lab.features || []).length + ' features'));
      card.appendChild(meta);

      var list = el('ul', 'lab-features');
      (lab.features || []).forEach(function (f) { list.appendChild(el('li', null, f)); });
      card.appendChild(list);

      if (lab.url) {
        var test = el('a', 'lab-test', 'TEST BUILD');
        test.href = lab.url;
        card.appendChild(test);
      }
      host.appendChild(card);
    });
  }

  /* ---------- feature 4: studio poll ---------- */

  function voterKey() {
    var key = '';
    try { key = localStorage.getItem('redark.voter.v1') || ''; } catch (err) { /* blocked */ }
    if (!key) {
      key = 'v-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
      try { localStorage.setItem('redark.voter.v1', key); } catch (err) { /* blocked */ }
    }
    return key;
  }

  function myVote() {
    try {
      var saved = JSON.parse(localStorage.getItem(VOTE_KEY)) || {};
      return saved[data.poll.id] || '';
    } catch (err) { return ''; }
  }

  function rememberVote(option) {
    try {
      var saved = JSON.parse(localStorage.getItem(VOTE_KEY)) || {};
      saved[data.poll.id] = option;
      localStorage.setItem(VOTE_KEY, JSON.stringify(saved));
    } catch (err) { /* blocked */ }
  }

  function renderPoll() {
    var host = document.getElementById('pollCard');
    if (!host) return;
    clear(host);
    var poll = data.poll;
    var counts = data.votes || {};
    var total = 0;
    poll.options.forEach(function (o) { total += counts[o] || 0; });
    var mine = myVote();

    host.appendChild(el('span', 'card-kicker', 'YOU DECIDE THE NEXT UPDATE'));
    host.appendChild(el('h3', null, poll.question));

    var list = el('div', 'poll-options');
    poll.options.forEach(function (option) {
      var count = counts[option] || 0;
      var pct = total ? Math.round((count / total) * 100) : 0;
      var btn = el('button', 'poll-option');
      btn.type = 'button';
      btn.disabled = !!mine;
      if (mine === option) btn.classList.add('is-mine');
      var fill = el('span', 'poll-fill');
      fill.style.width = (total ? pct : 0) + '%';
      btn.appendChild(fill);
      var label = el('span', 'poll-label', option);
      btn.appendChild(label);
      var score = el('span', 'poll-score', total ? pct + '%' : count + ' votes');
      btn.appendChild(score);
      btn.addEventListener('click', function () { vote(option); });
      list.appendChild(btn);
    });
    host.appendChild(list);

    var foot = el('p', 'poll-foot');
    foot.textContent = mine
      ? total + (total === 1 ? ' vote · ' : ' votes · ') + 'thanks, your vote is in'
      : total + (total === 1 ? ' vote so far · one per browser' : ' votes so far · one per browser');
    host.appendChild(foot);
  }

  function vote(option) {
    if (myVote()) return;
    rememberVote(option);
    data.votes[option] = (data.votes[option] || 0) + 1;
    renderPoll();
    if (!cloudOn) { saveLocal(); return; }
    var cast = CLOUD.castVote || function (pollId, choice, key) {
      return CLOUD.insertRows('poll_votes', [{ poll_id: pollId, option: choice, voter_key: key }]);
    };
    cast(data.poll.id, option, voterKey()).catch(function () { /* already counted, or voting closed */ });
  }

  /* ---------- feature 5: hero spotlight ---------- */

  function renderSpotlight() {
    var host = document.getElementById('heroSpotlight');
    if (!host) return;
    var s = data.settings;
    clear(host);
    host.hidden = false;
    host.appendChild(el('span', 'card-kicker', 'COMMUNITY HERO OF THE WEEK'));
    if (!s.hero_name) {
      host.appendChild(el('h3', null, 'No hero crowned yet'));
      host.appendChild(el('p', null, 'Nobody has won the spotlight so far. Send a pitch with the box on the left — the studio reads every one and crowns a hero when a design is ready to build.'));
      return;
    }
    host.appendChild(el('h3', null, s.hero_name));
    if (s.hero_power) {
      var p = el('p');
      p.appendChild(el('b', null, 'POWER  '));
      p.appendChild(document.createTextNode(s.hero_power));
      host.appendChild(p);
    }
    if (s.hero_finisher) {
      var f = el('p');
      f.appendChild(el('b', null, 'FINISHER  '));
      f.appendChild(document.createTextNode(s.hero_finisher));
      host.appendChild(f);
    }
    host.appendChild(el('p', 'spot-note', 'Pitched by a player. Yours could be next — the box on the left takes it straight to the studio inbox.'));
  }

  /* ---------- feature 6: weekly bounty ---------- */

  function renderBounty() {
    var host = document.getElementById('bountyCard');
    if (!host) return;
    var s = data.settings;
    clear(host);
    host.appendChild(el('span', 'card-kicker', 'WEEKLY DEV BOUNTY'));
    host.appendChild(el('h3', null, s.bounty_game || 'This week\'s challenge'));
    if (s.bounty_target) host.appendChild(el('p', 'bounty-target', s.bounty_target));
    if (s.bounty_note) host.appendChild(el('p', null, s.bounty_note));
    if (s.bounty_reward) {
      var reward = el('p', 'bounty-reward');
      reward.appendChild(el('b', null, 'REWARD  '));
      reward.appendChild(document.createTextNode(s.bounty_reward));
      host.appendChild(reward);
    }

    var winners = (data.champions || []).filter(function (c) { return /bounty/i.test(c.badge || ''); });
    var status = el('p', 'bounty-status');
    status.id = 'bountyStatus';
    if (winners.length) {
      status.appendChild(el('b', null, 'CURRENT HOLDER  '));
      status.appendChild(document.createTextNode(winners[0].name + (winners[0].note ? ' — ' + winners[0].note : '')));
    } else {
      status.appendChild(el('b', null, 'STATUS  '));
      status.appendChild(document.createTextNode('Nobody has won it yet. The first verified clear takes the week.'));
    }
    host.appendChild(status);

    var row = el('div', 'field-row');
    var name = el('input');
    name.id = 'bountyName'; name.type = 'text'; name.maxLength = 40;
    name.placeholder = 'Player name'; name.setAttribute('autocomplete', 'nickname');
    var score = el('input');
    score.id = 'bountyScore'; score.type = 'text'; score.maxLength = 40;
    score.placeholder = 'Score or wave';
    row.appendChild(name); row.appendChild(score);
    host.appendChild(row);

    var btn = el('button', 'card-btn', 'CLAIM BOUNTY VIA GMAIL');
    btn.type = 'button'; btn.id = 'bountyClaim';
    btn.addEventListener('click', function () {
      var lines = [
        'GAME: ' + (s.bounty_game || ''),
        'TARGET: ' + (s.bounty_target || ''),
        'PLAYER NAME: ' + (name.value.trim() || '(not given)'),
        'SCORE / WAVES: ' + (score.value.trim() || '(not given)'),
        '',
        'Screenshot attached: (yes / no)',
        'Notes:'
      ];
      openCompose('[RED ARK BOUNTY CLAIM] ' + (s.bounty_game || 'Weekly bounty'), lines.join('\n') + footerNote());
    });
    host.appendChild(btn);
  }

  /* ---------- feature 8: wall of champions ---------- */

  function renderChampions() {
    var host = document.getElementById('championsGrid');
    if (!host) return;
    clear(host);
    (data.champions || []).forEach(function (champ) {
      var tile = el('article', 'champ');
      tile.appendChild(el('div', 'champ-cup', '★'));
      var body = el('div', 'champ-body');
      body.appendChild(el('h4', null, champ.name || 'Anonymous'));
      body.appendChild(el('span', 'champ-badge', champ.badge || 'Champion'));
      if (champ.note) body.appendChild(el('p', null, champ.note));
      tile.appendChild(body);
      host.appendChild(tile);
    });
    if (!(data.champions || []).length) host.appendChild(el('p', 'empty', 'Nobody has won it yet. Beat the weekly bounty below and the first spot on this wall is yours.'));
  }

  /* ---------- features 5 & 7: pitch box and bug desk ---------- */

  function val(id) {
    var node = document.getElementById(id);
    return node ? node.value.trim() : '';
  }

  function note(id, message) {
    var node = document.getElementById(id);
    if (!node) return;
    node.textContent = message || '';
    node.hidden = !message;
  }

  function wirePitch() {
    var btn = document.getElementById('pitchSend');
    if (!btn || btn.dataset.wired) return;
    btn.dataset.wired = '1';
    btn.addEventListener('click', function () {
      var hero = val('pitchHero');
      if (!hero) { note('pitchNote', 'Give your hero a name first.'); document.getElementById('pitchHero').focus(); return; }
      note('pitchNote', '');
      var body = [
        'HERO NAME: ' + hero,
        'POWER / WEAPON: ' + (val('pitchPower') || '(not given)'),
        'SIGNATURE FINISHER: ' + (val('pitchFinisher') || '(not given)'),
        '',
        'Why this hero belongs in RED ARK:'
      ].join('\n');
      openCompose('[RED ARK FIGHTER PITCH] ' + hero, body + footerNote());
    });
  }

  function wireBug() {
    var btn = document.getElementById('bugSend');
    if (!btn || btn.dataset.wired) return;
    btn.dataset.wired = '1';

    var list = document.getElementById('bugGameList');
    if (list) {
      fetch('games.json', { cache: 'no-store' })
        .then(function (res) { return res.ok ? res.json() : []; })
        .then(function (games) {
          (Array.isArray(games) ? games : []).forEach(function (g) {
            if (!g || !g.name) return;
            var opt = document.createElement('option');
            opt.value = g.name;
            list.appendChild(opt);
          });
        })
        .catch(function () { /* free text still works */ });
    }

    btn.addEventListener('click', function () {
      var game = val('bugGame');
      var what = val('bugWhat');
      if (!game || !what) { note('bugNote', 'Pick the game and describe what happened.'); return; }
      note('bugNote', '');
      var body = [
        'GAME: ' + game,
        'WHAT HAPPENED: ' + what,
        'STEPS TO REPRODUCE: ' + (val('bugSteps') || '(not given)'),
        '',
        'Browser: ' + navigator.userAgent,
        'Screen: ' + window.screen.width + 'x' + window.screen.height
      ].join('\n');
      openCompose('[RED ARK BUG REPORT] ' + game, body + footerNote());
    });
  }

  /* ---------- settings + admin saves ---------- */

  function applyPanicKey() {
    var key = (data.settings.panic_key || '`');
    if (window.RedArkCloak) window.RedArkCloak.setPanicKey(key);
    var pill = document.getElementById('panicPill');
    if (pill) pill.textContent = key;
  }

  function saveSettings(patch) {
    data.settings = Object.assign({}, data.settings, patch);
    announce();
    if (!cloudOn) { saveLocal(); return Promise.resolve(data.settings); }
    return CLOUD.patchRows('studio_settings', '?id=eq.main', patch).then(function (rows) {
      if (rows && rows.length) return data.settings;
      return CLOUD.insertRows('studio_settings', [Object.assign({ id: 'main' }, data.settings)]);
    });
  }

  function replaceRows(table, rows) {
    if (!cloudOn) return Promise.resolve();
    return CLOUD.listRows(table).then(function (old) {
      /* An empty list is a legitimate save (clearing the wall), and posting
         zero rows is not: skip the insert and just drop what is there. */
      var write = rows.length ? CLOUD.insertRows(table, rows) : Promise.resolve();
      return write.then(function () {
        var ids = old.map(function (r) { return r.id; }).filter(function (v) { return v != null; });
        if (!ids.length) return null;
        return CLOUD.deleteRows(table, '?id=in.(' + ids.join(',') + ')');
      });
    });
  }

  function replacePatches(rows) {
    data.patches = rows.slice();
    announce();
    if (!cloudOn) { saveLocal(); return Promise.resolve(); }
    return replaceRows('patch_notes', rows.map(function (r) {
      return { title: r.title, body: r.body, published_on: r.published_on || today() };
    }));
  }

  function replaceChampions(rows) {
    data.champions = rows.slice();
    announce();
    if (!cloudOn) { saveLocal(); return Promise.resolve(); }
    return replaceRows('champions', rows.map(function (r) {
      return { name: r.name, badge: r.badge, note: r.note || '' };
    }));
  }

  function replaceLabs(rows) {
    data.labs = normaliseLabs(rows);
    announce();
    if (!cloudOn) { saveLocal(); return Promise.resolve(); }
    return CLOUD.listRows('labs').then(function (old) {
      var keep = {};
      var chain = Promise.resolve();
      data.labs.forEach(function (lab) {
        keep[lab.id] = true;
        var row = {
          id: lab.id, name: lab.name, genre: lab.genre, percent: lab.percent,
          features: (lab.features || []).join('|'), url: lab.url, badge: lab.badge, sort: lab.sort
        };
        chain = chain.then(function () {
          return CLOUD.patchRows('labs', '?id=eq.' + encodeURIComponent(lab.id), row).then(function (res) {
            if (!res || !res.length) return CLOUD.insertRows('labs', [row]);
          });
        });
      });
      return chain.then(function () {
        var gone = old.map(function (r) { return r.id; }).filter(function (id) { return id && !keep[id]; });
        if (!gone.length) return null;
        return CLOUD.deleteRows('labs', '?id=in.(' + gone.map(encodeURIComponent).join(',') + ')');
      });
    });
  }

  function savePoll(question, options, resetVotes) {
    data.poll = { id: 'current', question: question, options: options.slice() };
    if (resetVotes) { data.votes = {}; try { localStorage.removeItem(VOTE_KEY); } catch (err) { /* blocked */ } }
    announce();
    if (!cloudOn) { saveLocal(); return Promise.resolve(); }
    var row = { id: 'current', question: question, options: options };
    return CLOUD.patchRows('polls', '?id=eq.current', row).then(function (res) {
      var write = (res && res.length) ? Promise.resolve() : CLOUD.insertRows('polls', [row]);
      return write.then(function () {
        if (!resetVotes) return null;
        return CLOUD.deleteRows('poll_votes', '?poll_id=eq.current');
      });
    });
  }

  /* ---------- text formats used by the admin panel ---------- */

  function parsePatches(text) {
    return String(text || '').split('\n').map(function (line) { return line.trim(); }).filter(Boolean).map(function (line) {
      var parts = line.split('|').map(function (s) { return s.trim(); });
      return { published_on: parts[0] || today(), title: parts[1] || 'Update', body: parts.slice(2).join(' | ') };
    });
  }

  function textPatches() {
    return (data.patches || []).map(function (p) {
      return [p.published_on || today(), p.title, p.body].join(' | ');
    }).join('\n');
  }

  function parseLabs(text) {
    return String(text || '').split('\n').map(function (line) { return line.trim(); }).filter(Boolean).map(function (line, i) {
      var parts = line.split('|').map(function (s) { return s.trim(); });
      return {
        id: idFor('lab'),
        name: parts[0] || 'Untitled build',
        genre: parts[1] || '',
        percent: parseInt(parts[2], 10) || 0,
        features: featuresOf(parts[3] || ''),
        url: parts[4] || '',
        badge: (parts[5] || 'ALPHA').toUpperCase(),
        sort: i
      };
    });
  }

  function textLabs() {
    return (data.labs || []).map(function (l) {
      return [l.name, l.genre, l.percent, (l.features || []).join('; '), l.url, l.badge].join(' | ');
    }).join('\n');
  }

  function parseChampions(text) {
    return String(text || '').split('\n').map(function (line) { return line.trim(); }).filter(Boolean).map(function (line) {
      var parts = line.split('|').map(function (s) { return s.trim(); });
      return { name: parts[0] || 'Anonymous', badge: parts[1] || 'Champion', note: parts.slice(2).join(' | ') };
    });
  }

  function textChampions() {
    return (data.champions || []).map(function (c) {
      return [c.name, c.badge, c.note].join(' | ');
    }).join('\n');
  }

  /* ---------- boot ---------- */

  function renderAll() {
    if (!data) return;
    renderTicker();
    renderLabs();
    renderPoll();
    renderSpotlight();
    renderBounty();
    renderChampions();
    wirePitch();
    wireBug();
    applyPanicKey();
  }

  window.RedArkStudio = {
    STUDIO_EMAIL: STUDIO_EMAIL,
    email: function () { return (data && data.settings.studio_email) || STUDIO_EMAIL; },
    settings: function () { return data ? data.settings : clone(DEFAULTS.settings); },
    data: function () { return data; },
    cloud: function () { return cloudOn; },
    composeUrl: composeUrl,
    reload: loadAll,
    renderAll: renderAll,
    saveSettings: saveSettings,
    replacePatches: replacePatches,
    replaceLabs: replaceLabs,
    replaceChampions: replaceChampions,
    savePoll: savePoll,
    parsePatches: parsePatches, textPatches: textPatches,
    parseLabs: parseLabs, textLabs: textLabs,
    parseChampions: parseChampions, textChampions: textChampions,
    onChange: function (fn) { if (typeof fn === 'function') listeners.push(fn); }
  };

  function boot() {
    loadAll().then(function () {
      renderAll();
      if (!data.settings.studio_email || data.settings.studio_email === PLACEHOLDER_EMAIL) {
        var warn = document.getElementById('studioEmailWarn');
        if (warn) warn.hidden = false;
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window, document);
