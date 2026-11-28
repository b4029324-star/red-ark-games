/* Rider + bike customization data, palettes and persistence. */

export const PALETTE = {
  plastics: ['#e8481f', '#f0c419', '#2a7fd4', '#3f9d4a', '#f2f2f2', '#1d1f22', '#8e44ad', '#ff6fae', '#00c2b8', '#ff8a1e'],
  rims: ['#1a1a1a', '#c9ced4', '#e8481f', '#f0c419', '#2a7fd4', '#3f9d4a', '#b08d57', '#ffffff'],
  exhaust: ['#c9ced4', '#1a1a1a', '#b08d57', '#2a7fd4', '#e8481f', '#6b7075'],
  seat: ['#17181a', '#2c2f36', '#8a3b2a', '#d8d2c4', '#2a7fd4'],
  skin: ['#f1c9a5', '#e0ac7e', '#c68b63', '#a96b45', '#8a5433', '#6b3f27', '#4a2c1c'],
  helmet: ['#f2f2f2', '#1d1f22', '#e8481f', '#f0c419', '#2a7fd4', '#3f9d4a', '#ff6fae', '#00c2b8'],
  jersey: ['#2a4bd8', '#e8481f', '#f0c419', '#1d1f22', '#f2f2f2', '#3f9d4a', '#8e44ad', '#ff8a1e'],
  pants: ['#20242c', '#1d1f22', '#4a4f5a', '#e8481f', '#f2f2f2', '#2a7fd4', '#b08d57'],
  boots: ['#141518', '#f2f2f2', '#e8481f', '#2a7fd4', '#b08d57'],
  gloves: ['#1b1d22', '#f2f2f2', '#e8481f', '#f0c419', '#2a7fd4'],
};

export const HELMETS = [['mx', 'MX Helmet'], ['open', 'Open Face'], ['visor', 'Visor Peak']];
export const GOGGLES = [['none', 'None'], ['clear', 'Clear'], ['tinted', 'Tinted']];
export const GOGGLE_TINTS = ['#ff8a1e', '#f0c419', '#2a7fd4', '#3f9d4a', '#8e44ad', '#1d1f22', '#ff3b30'];
export const JERSEYS = [['long', 'Long Sleeve'], ['short', 'Short Sleeve'], ['tank', 'Tank Top'], ['hoodie', 'Hoodie']];
export const PANTS = [['gear', 'Riding Pants'], ['shorts', 'Shorts'], ['jeans', 'Jeans']];
export const HAIR = [['short', 'Short'], ['buzz', 'Buzz'], ['long', 'Long'], ['mohawk', 'Mohawk'], ['bald', 'Bald']];
export const FACIAL = [['none', 'Clean'], ['stubble', 'Stubble'], ['beard', 'Beard'], ['goatee', 'Goatee']];
export const TATTOOS = [['none', 'None'], ['sleeve', 'Sleeve'], ['tribal', 'Tribal'], ['traditional', 'Traditional'], ['geometric', 'Geometric']];
export const TATTOO_COVERAGE = [['full', 'Full Arm'], ['half', 'Half Sleeve'], ['band', 'Band']];

export const DEFAULT_GEAR = {
  helmet: 'mx', helmetColor: '#f2f2f2',
  goggles: 'tinted', goggleTint: '#ff8a1e',
  jersey: 'long', jerseyColor: '#2a4bd8',
  pants: 'gear', pantsColor: '#20242c',
  gloves: true, gloveColor: '#1b1d22',
  boots: true, bootColor: '#141518',
  skin: '#c68b63', hair: 'short', facial: 'stubble',
  tattoo: 'sleeve', tattooCoverage: 'full',
};

export function defaultBikeStyle(i = 0) {
  return {
    plastic: PALETTE.plastics[i % PALETTE.plastics.length],
    accent: i % 2 ? '#f2f2f2' : '#1d1f22',
    rim: i % 3 === 1 ? '#c9ced4' : '#1a1a1a',
    exhaust: '#c9ced4',
    seat: '#17181a',
    number: 7 + i * 11,
    plateBg: '#f4f4f0',
    plateFg: '#181a1c',
  };
}

/* A generated bike's stock livery comes from its own spec, so the garage grid
 * shows the machines in their factory colours instead of a rotating palette. */
export function specStyle(spec, i = 0) {
  const v = (spec && spec.visual) || {};
  const base = defaultBikeStyle(i);
  return {
    ...base,
    plastic: v.accent || base.plastic,
    accent: v.frame && i % 3 === 0 ? '#f2f2f2' : base.accent,
    number: 1 + ((i * 37) % 99),
  };
}

const KEY = 'lemon.offroad.profile.v1';

export function loadProfile(vehicles, list) {
  const ids = list || (Array.isArray(vehicles) ? vehicles : Object.keys(vehicles || {}));
  const base = { gear: { ...DEFAULT_GEAR }, bikes: {}, volume: 0.75, muted: false, cam: 'chase', riderName: 'RIDER' };
  ids.forEach((id, i) => { base.bikes[id] = specStyle(vehicles && vehicles[id], i); });
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return base;
    const p = JSON.parse(raw);
    return {
      ...base,
      ...p,
      gear: { ...base.gear, ...(p.gear || {}) },
      bikes: { ...base.bikes, ...(p.bikes || {}) },
    };
  } catch (_) {
    return base;
  }
}

export function saveProfile(profile) {
  try {
    localStorage.setItem(KEY, JSON.stringify(profile));
    return true;
  } catch (_) {
    return false;
  }
}

export function resetProfile(vehicles, list) {
  const fresh = loadProfile(vehicles, list);
  saveProfile(fresh);
  return fresh;
}
