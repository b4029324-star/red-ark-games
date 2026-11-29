/* RED ARK GAMES — cloud data layer.
 *
 * Talks to Supabase over plain fetch (no SDK, a few KB instead of ~120 KB),
 * so public visitors pay almost nothing to read the game list.
 *
 * Public reads use the anon key. Writes need a signed-in account, and the
 * database's Row Level Security policies are what actually enforce that:
 * the anon key alone can never insert, update or delete a row.
 *
 *   RedArkCloud.configured()        true when cloud-config.js has a URL + key
 *   RedArkCloud.listGames()         Promise<game[]>
 *   RedArkCloud.listAds()           Promise<ad[]>
 *   RedArkCloud.getGame(id)         Promise<game|null>
 *   RedArkCloud.signIn(email, pass) Promise<user>
 *   RedArkCloud.signOut()
 *   RedArkCloud.user()              the signed-in user, or null
 *   RedArkCloud.restore()           Promise<user|null>, refreshes a stale token
 *   RedArkCloud.addGame/updateGame/deleteGame(...)
 *   RedArkCloud.addAd/updateAd/deleteAd(...)
 */
(function (window) {
  'use strict';

  var CFG = window.REDARK_CLOUD || {};
  var SESSION_KEY = 'redark.session.v1';
  var url = String(CFG.url || '').replace(/\/+$/, '');
  var key = String(CFG.anonKey || '');
  var gamesTable = CFG.gamesTable || 'games';
  var adsTable = CFG.adsTable || 'ads';
  var session = null;

  function configured() { return !!(url && key); }

  function readSession() {
    try {
      var raw = JSON.parse(localStorage.getItem(SESSION_KEY));
      if (raw && raw.access_token) session = raw;
    } catch (err) { session = null; }
    return session;
  }

  function saveSession(next) {
    session = next;
    try {
      if (next) localStorage.setItem(SESSION_KEY, JSON.stringify(next));
      else localStorage.removeItem(SESSION_KEY);
    } catch (err) { /* private mode: keep it in memory only */ }
  }

  function fromAuth(payload) {
    var expiresIn = Number(payload.expires_in || 3600);
    return {
      access_token: payload.access_token,
      refresh_token: payload.refresh_token || '',
      expires_at: Date.now() + expiresIn * 1000,
      email: (payload.user && payload.user.email) || '',
      user_id: (payload.user && payload.user.id) || ''
    };
  }

  function apiError(res, body) {
    var msg = (body && (body.message || body.error_description || body.msg || body.hint)) || ('HTTP ' + res.status);
    if (res.status === 401 || res.status === 403) msg = 'Not allowed: ' + msg;
    var err = new Error(msg);
    err.status = res.status;
    err.body = body;
    return err;
  }

  function request(path, opts) {
    opts = opts || {};
    var headers = { apikey: key, 'Content-Type': 'application/json' };
    var token = opts.token || (session && session.access_token);
    headers.Authorization = 'Bearer ' + (token || key);
    if (opts.prefer) headers.Prefer = opts.prefer;
    return fetch(url + path, {
      method: opts.method || 'GET',
      headers: headers,
      body: opts.body === undefined ? undefined : JSON.stringify(opts.body),
      cache: 'no-store'
    }).then(function (res) {
      return res.text().then(function (text) {
        var body = null;
        if (text) { try { body = JSON.parse(text); } catch (err) { body = text; } }
        if (!res.ok) throw apiError(res, body);
        return body;
      });
    });
  }

  /* ---------- public reads ---------- */

  function listGames() {
    return request('/rest/v1/' + gamesTable + '?select=*&order=created_at.asc')
      .then(function (rows) { return Array.isArray(rows) ? rows : []; });
  }

  function listAds() {
    return request('/rest/v1/' + adsTable + '?select=*&order=created_at.asc')
      .then(function (rows) { return Array.isArray(rows) ? rows : []; });
  }

  function getGame(id) {
    if (!id) return Promise.resolve(null);
    return request('/rest/v1/' + gamesTable + '?select=*&id=eq.' + encodeURIComponent(id) + '&limit=1')
      .then(function (rows) { return (Array.isArray(rows) && rows[0]) || null; });
  }

  /* ---------- auth ---------- */

  function signIn(email, password) {
    return request('/auth/v1/token?grant_type=password', {
      method: 'POST',
      token: key,
      body: { email: email, password: password }
    }).then(function (payload) {
      var next = fromAuth(payload || {});
      saveSession(next);
      return next;
    });
  }

  function refresh() {
    if (!session || !session.refresh_token) return Promise.reject(new Error('Not signed in.'));
    return request('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      token: key,
      body: { refresh_token: session.refresh_token }
    }).then(function (payload) {
      var next = fromAuth(payload || {});
      if (!next.refresh_token && session) next.refresh_token = session.refresh_token;
      saveSession(next);
      return next;
    });
  }

  function restore() {
    readSession();
    if (!session) return Promise.resolve(null);
    if (session.expires_at - 60000 > Date.now()) return Promise.resolve(session);
    return refresh().catch(function () { saveSession(null); return null; });
  }

  function signOut() {
    var token = session && session.access_token;
    saveSession(null);
    if (!token) return Promise.resolve();
    return request('/auth/v1/logout', { method: 'POST', token: token })
      .catch(function () { /* the local session is already gone */ });
  }

  function user() {
    if (!session) readSession();
    if (!session) return null;
    return { email: session.email, id: session.user_id };
  }

  /* ---------- writes (RLS rejects these unless the account is an admin) ---------- */

  function write(table, method, path, body) {
    if (!user()) return Promise.reject(new Error('Sign in first.'));
    return request('/rest/v1/' + table + path, {
      method: method,
      body: body,
      prefer: 'return=representation'
    }).then(function (rows) { return (Array.isArray(rows) && rows[0]) || null; });
  }

  function addGame(game) {
    return write(gamesTable, 'POST', '', {
      name: game.name,
      url: game.url,
      description: game.description || '',
      mark: game.mark || '',
      genre: game.genre || '',
      controls: game.controls || '',
      cover: game.cover || ''
    });
  }

  function updateGame(id, patch) {
    return write(gamesTable, 'PATCH', '?id=eq.' + encodeURIComponent(id), patch);
  }

  function deleteGame(id) {
    return write(gamesTable, 'DELETE', '?id=eq.' + encodeURIComponent(id));
  }

  function addAd(ad) {
    return write(adsTable, 'POST', '', {
      title: ad.title,
      message: ad.message || '',
      url: ad.url || ''
    });
  }

  function updateAd(id, patch) {
    return write(adsTable, 'PATCH', '?id=eq.' + encodeURIComponent(id), patch);
  }

  function deleteAd(id) {
    return write(adsTable, 'DELETE', '?id=eq.' + encodeURIComponent(id));
  }

  /* ---------- generic table access (studio features) ----------
     reads are public, writes need the signed-in admin because RLS decides. */

  function listRows(table, query) {
    return request('/rest/v1/' + table + '?select=*' + (query || ''))
      .then(function (rows) { return Array.isArray(rows) ? rows : []; });
  }

  function insertRows(table, rows) {
    if (!user()) return Promise.reject(new Error('Sign in first.'));
    return request('/rest/v1/' + table, {
      method: 'POST',
      body: rows,
      prefer: 'return=representation'
    });
  }

  function patchRows(table, query, patch) {
    if (!user()) return Promise.reject(new Error('Sign in first.'));
    return request('/rest/v1/' + table + (query || ''), {
      method: 'PATCH',
      body: patch,
      prefer: 'return=representation'
    });
  }

  /* Poll votes are the one public write: the database policy allows an
     anonymous insert, and a unique index stops a second vote per browser. */
  function castVote(pollId, option, voterKey) {
    return request('/rest/v1/poll_votes', {
      method: 'POST',
      body: [{ poll_id: pollId, option: option, voter_key: voterKey }],
      prefer: 'return=minimal'
    });
  }

  function deleteRows(table, query) {
    if (!user()) return Promise.reject(new Error('Sign in first.'));
    return request('/rest/v1/' + table + (query || ''), { method: 'DELETE' });
  }

  window.RedArkCloud = {
    configured: configured,
    listGames: listGames,
    listAds: listAds,
    getGame: getGame,
    signIn: signIn,
    signOut: signOut,
    restore: restore,
    user: user,
    listRows: listRows,
    insertRows: insertRows,
    patchRows: patchRows,
    deleteRows: deleteRows,
    castVote: castVote,
    addGame: addGame,
    updateGame: updateGame,
    deleteGame: deleteGame,
    addAd: addAd,
    updateAd: updateAd,
    deleteAd: deleteAd
  };
})(window);
