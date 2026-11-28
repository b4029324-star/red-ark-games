// Local mile leaderboard. Every mile driven is written here so a run leaves a
// trace even when the tab closes; the list is per browser, not global.
const KEY = 'dusty.leaderboard.v1';
const MAX = 12;

export function loadBoard() {
  try {
    const raw = localStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list.filter((e) => e && typeof e.mile === 'number') : [];
  } catch {
    return [];
  }
}

export function addEntry(entry) {
  const list = loadBoard();
  list.push(entry);
  list.sort((a, b) => b.mile - a.mile || a.secs - b.secs);
  const top = list.slice(0, MAX);
  try {
    localStorage.setItem(KEY, JSON.stringify(top));
  } catch {
    /* private mode: keep the in-memory list only */
  }
  return top;
}

export function bestMile() {
  const list = loadBoard();
  return list.length ? list[0].mile : 0;
}

export function formatSecs(secs) {
  const s = Math.max(0, Math.round(secs || 0));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function renderBoard(el, list) {
  if (!el) return;
  if (!list.length) {
    el.innerHTML = '<li class="empty">No miles logged yet — drive south.</li>';
    return;
  }
  el.innerHTML = list
    .map((e, i) => `<li><span class="rank">${i + 1}</span><span class="mile">Mile ${e.mile}</span><span class="time">${formatSecs(e.secs)}</span><span class="parts">${e.parts || 0} parts</span></li>`)
    .join('');
}
