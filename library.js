/* RED ARK GAMES — shared game library.
 *
 * games.json holds the base games that every visitor gets; the Admin panel
 * adds to them from Supabase (or from this browser, when no database is
 * configured). This file loads and normalises both.
 *
 *   RedArkLibrary.load()            Promise<game[]>   base games from games.json
 *   RedArkLibrary.merge(base, more) game[]            both lists, no duplicates
 *   RedArkLibrary.byId(list, id)    game|null
 *   RedArkLibrary.genreColor(name)  css colour for a genre badge
 *   RedArkLibrary.genres(list)      the genre pills to show, in a stable order
 *   RedArkLibrary.initials(name)    two-letter mark for a cover fallback
 */
(function (window) {
  'use strict';

  var GENRE_ORDER = ['Racing', 'Sandbox', 'Horror', 'Arcade', 'Action', 'Survival', 'Fighting', 'Shooter', 'Western', 'Story'];
  var COLORS = {
    Racing: '#ffb020', Sandbox: '#4fd1c5', Horror: '#ff4d6d', Arcade: '#a78bfa',
    Action: '#e32636', Survival: '#7fc86b', Fighting: '#ff8a65', Shooter: '#64a8ff',
    Western: '#e0a04a', Story: '#b7a6ff', Puzzle: '#f0c987', Party: '#ff7ab6'
  };
  var cache = null;
  var pending = null;

  function text(v, max) {
    return String(v == null ? '' : v).trim().slice(0, max || 400);
  }

  function initials(name) {
    return text(name).replace(/[^A-Za-z0-9 ]/g, '').split(/\s+/).filter(Boolean)
      .slice(0, 2).map(function (w) { return w[0]; }).join('').toUpperCase() || 'RA';
  }

  function normalise(g) {
    var name = text(g.name, 80);
    return {
      id: text(g.id, 120) || name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      name: name,
      sub: text(g.sub, 80),
      url: text(g.url, 500),
      description: text(g.description, 300) || 'Ready to play.',
      mark: (text(g.mark, 4) || initials(name)).toUpperCase(),
      genre: text(g.genre, 24),
      controls: text(g.controls, 160),
      cover: text(g.cover, 500),
      builtIn: true
    };
  }

  function load() {
    if (cache) return Promise.resolve(cache);
    if (pending) return pending;
    if (typeof fetch !== 'function') { cache = []; return Promise.resolve(cache); }
    pending = fetch('games.json', { cache: 'no-cache' })
      .then(function (res) {
        if (!res.ok) throw new Error('games.json ' + res.status);
        return res.json();
      })
      .then(function (list) {
        cache = (Array.isArray(list) ? list : []).map(normalise).filter(function (g) { return g.name && g.url; });
        return cache;
      })
      .catch(function () {
        // Opened from disk, or the file is missing: the page falls back to its
        // own built-in copy of the base games.
        cache = cache || [];
        return cache;
      });
    return pending;
  }

  function merge(base, extra) {
    var seen = {};
    var out = [];
    (base || []).concat(extra || []).forEach(function (g) {
      if (!g || !g.name) return;
      var key = g.id || g.name;
      if (seen[key]) return;
      seen[key] = 1;
      out.push(g);
    });
    return out;
  }

  function byId(list, id) {
    for (var i = 0; i < (list || []).length; i++) {
      if (String(list[i].id) === String(id)) return list[i];
    }
    return null;
  }

  function genreColor(name) {
    return COLORS[name] || '#e32636';
  }

  function genres(list) {
    var found = {};
    (list || []).forEach(function (g) { if (g.genre) found[g.genre] = 1; });
    var ordered = GENRE_ORDER.filter(function (g) { return found[g]; });
    Object.keys(found).sort().forEach(function (g) {
      if (ordered.indexOf(g) === -1) ordered.push(g);
    });
    return ordered;
  }

  window.RedArkLibrary = {
    load: load,
    merge: merge,
    byId: byId,
    genreColor: genreColor,
    genres: genres,
    initials: initials,
    normalise: normalise
  };
})(window);
