/* Deterministic 500-bike garage.
 *
 * Every entry is a complete spec of the same shape as the hand-built bikes in
 * specs.js, so physics, rendering and the UI need no special cases. Generation
 * is seeded, so bike #317 is the same bike on every machine and every reload.
 */

const BRANDS = [
  'Apex', 'Ridgeline', 'Vortex', 'Kestrel', 'Bronco', 'Stallion', 'Nomad', 'Ironclad',
  'Warthog', 'Cyclone', 'Tempest', 'Baja', 'Sierra', 'Maverick', 'Coyote', 'Granite',
  'Sandstorm', 'Copperhead', 'Nighthawk', 'Rampage', 'Tundra', 'Outlaw', 'Pioneer', 'Raptor',
];

const MX_MODELS = ['CR', 'RM', 'YZ', 'KX', 'SX', 'TC', 'FC', 'MC', 'RX', 'TX'];
const ENDURO_MODELS = ['WR', 'EXC', 'TE', 'FE', 'RR', 'EN', 'XC-W', 'EC'];
const EV_MODELS = ['Volt', 'Spark', 'Amp', 'Flux', 'Surge', 'Watt', 'Arc'];
const QUAD_MODELS = ['Baja', 'Raptor', 'TRX', 'YFZ', 'Kodiak', 'Grizzly', 'Scrambler', 'Renegade'];
const TRIKE_MODELS = ['ATC', 'Big Red', 'Tri-Moto', 'Bandit', 'Rampage', 'Trail Boss'];

const COLORS = [
  '#e8481f', '#f0c419', '#2a7fd4', '#3f9d4a', '#f2f2f2', '#1d1f22', '#8e44ad',
  '#ff6fae', '#00c2b8', '#ff8a1e', '#c8102e', '#1b4d3e', '#5a6270', '#d9d2c5',
];

const CLASSES = {
  t2: {
    klass: '2-Stroke Dirt Bike', style: 'mx', sound: '2t', label: 'Two-Stroke MX',
    disp: [125, 144, 150, 200, 250, 300],
    names: MX_MODELS,
    blurb: (d) => `${d}cc two-stroke: light, peaky and vicious. Nothing flicks like it in the air, but the powerband hits and the balance point is twitchy.`,
  },
  t4: {
    klass: '4-Stroke Dirt Bike', style: 'mx', sound: '4t', label: 'Motocross',
    disp: [250, 350, 390, 450, 500, 530],
    names: MX_MODELS.concat(ENDURO_MODELS),
    blurb: (d) => `${d}cc four-stroke: broad, torquey and planted. Heavy flywheel makes it the easiest thing here to hold on the balance point.`,
  },
  ev: {
    klass: 'Electric / Sur-Ron style', style: 'ebike', sound: 'ev', label: 'Electric MX',
    disp: [0],
    names: EV_MODELS,
    blurb: (d) => `Silent, instant torque with a linear throttle — the smoothest low-speed balance control in the garage.`,
  },
  quad: {
    klass: '4-Wheel ATV', style: 'quad', sound: '4t', label: 'Sport ATV',
    disp: [250, 400, 450, 700, 850],
    names: QUAD_MODELS,
    blurb: (d) => `${d}cc sport quad: wide, heavy and glued down. Huge landing stability, and it takes real body english to lift the front.`,
  },
  atc: {
    klass: '3-Wheel ATC Trike', style: 'atc', sound: '2t', label: 'Retro ATC',
    disp: [185, 200, 250, 350],
    names: TRIKE_MODELS,
    blurb: (d) => `${d}cc three-wheeler: the front pops up on command, it leans like a bike, and it will happily tip you off sideways.`,
  },
};

/* 495 generated bikes spread over the five classes, then the five hand-built
 * machines are appended so the tuned originals stay in the roster. */
const PLAN = [
  ['t4', 135], ['t2', 110], ['ev', 85], ['quad', 85], ['atc', 80],
];

function lcg(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const pick = (r, arr) => arr[Math.floor(r() * arr.length) % arr.length];
const between = (r, a, b) => a + (b - a) * r();
const round = (v, n = 3) => Number(v.toFixed(n));

function wheelbase(r, style) {
  if (style === 'quad') return { rear: between(r, 0.56, 0.62), front: between(r, -0.72, -0.66), track: between(r, 0.54, 0.66) };
  if (style === 'atc') return { rear: between(r, 0.52, 0.58), front: between(r, -0.66, -0.6), track: between(r, 0.46, 0.56) };
  return { rear: between(r, 0.6, 0.66), front: between(r, -0.82, -0.76) };
}

function makeWheels(r, style, mass, front, rear) {
  const big = style === 'mx' || style === 'ebike';
  const rf = big ? between(r, 0.34, 0.37) : between(r, 0.3, 0.35);
  const rr = big ? between(r, 0.33, 0.36) : between(r, 0.29, 0.34);
  const kF = 13000 + mass * 26;
  const kR = 15000 + mass * 34;
  if (style === 'quad') {
    return [
      { x: -front.track, y: 0.0, z: front.rear, r: rr, steer: false, drive: true, brake: 1.0, rest: 0.25, spring: round(kR * 1.15), damp: 3400 },
      { x: front.track, y: 0.0, z: front.rear, r: rr, steer: false, drive: true, brake: 1.0, rest: 0.25, spring: round(kR * 1.15), damp: 3400 },
      { x: -front.track * 1.06, y: 0.0, z: front.front, r: rf, steer: true, drive: false, brake: 0.8, rest: 0.28, spring: round(kF), damp: 3000 },
      { x: front.track * 1.06, y: 0.0, z: front.front, r: rf, steer: true, drive: false, brake: 0.8, rest: 0.28, spring: round(kF), damp: 3000 },
    ];
  }
  if (style === 'atc') {
    return [
      { x: -front.track, y: 0.0, z: front.rear, r: rr, steer: false, drive: true, brake: 1.0, rest: 0.24, spring: round(kR), damp: 2600 },
      { x: front.track, y: 0.0, z: front.rear, r: rr, steer: false, drive: true, brake: 1.0, rest: 0.24, spring: round(kR), damp: 2600 },
      { x: 0, y: 0.0, z: front.front, r: rf, steer: true, drive: false, brake: 0.7, rest: 0.28, spring: round(kF * 0.8), damp: 2000 },
    ];
  }
  return [
    { x: 0, y: 0.0, z: front.rear, r: rr, steer: false, drive: true, brake: 1.0, rest: 0.26, spring: round(kR), damp: 2300 },
    { x: 0, y: 0.0, z: front.front, r: rf, steer: true, drive: false, brake: 0.75, rest: 0.3, spring: round(kF), damp: 1900 },
  ];
}

function buildOne(r, cls, index) {
  const C = CLASSES[cls];
  const disp = pick(r, C.disp);
  const brand = pick(r, BRANDS);
  const model = pick(r, C.names);
  const tier = r() < 0.28 ? 0 : r() < 0.8 ? 1 : 2;
  const isEV = cls === 'ev';
  const heavy = cls === 'quad';
  const trike = cls === 'atc';

  const cc = isEV ? 0 : disp;
  const volt = isEV ? pick(r, [48, 60, 72, 80]) : 0;

  let mass = isEV ? between(r, 58, 92) : between(r, 92, 118) + cc * 0.11;
  if (heavy) mass = between(r, 245, 330) + cc * 0.1;
  if (trike) mass = between(r, 170, 215) + cc * 0.1;
  mass = round(mass, 1);

  const base = isEV ? 2400 + volt * 5.2 : 1900 + cc * 3.1;
  const maxForce = round(base * (tier === 2 ? 1.1 : tier === 1 ? 1.02 : 0.94) * (heavy ? 1.12 : 1), 0);
  const topSpeed = round(isEV ? between(r, 24, 31) : Math.min(36, 24 + cc * 0.021 + between(r, -1.5, 2.2)), 1);
  const band = cls === 't2' ? between(r, 0.2, 0.34) : isEV ? 0 : between(r, 0.05, 0.14);
  const maxRpm = isEV ? round(between(r, 5000, 7000), 0) : round(7000 + cc * 9.5 + between(r, -400, 400), 0);
  const idleRpm = isEV ? 0 : round(between(r, 1250, 1600), 0);

  const power = Math.min(1, maxForce / 3900);
  const agility = Math.min(1, (isEV ? 0.9 : 0.6) + (1 - mass / 340) * 0.35);
  const balance = Math.min(1, (isEV ? 0.95 : cls === 't4' ? 0.78 : 0.62) + tier * 0.05);
  const weightStat = Math.min(1, 300 / mass);

  const wb = wheelbase(r, C.style);
  const accent = pick(r, COLORS);
  const frame = pick(r, ['#2a2f36', '#1d1f22', '#3a3f45', '#c9c9c9', '#4a5058']);

  return {
    id: `g${String(index).padStart(3, '0')}`,
    name: `${brand} ${model}${cc ? ' ' + cc : ''}`,
    className: C.label,
    drivetrain: isEV
      ? `Electric · ${volt}V · ${r() < 0.5 ? 'Belt' : 'Chain'}`
      : `${cls === 't2' ? '2-Stroke' : '4-Stroke'} · ${cc}cc · ${heavy ? '4x4' : 'Chain'}`,
    short: isEV ? `Electric ${volt}V` : `${cc} ${cls === 't2' ? 'Two-Stroke' : 'Four-Stroke'}`,
    klass: C.klass,
    blurb: C.blurb(cc),
    tier,
    stats: { power: round(power, 2), weight: round(weightStat, 2), balance: round(balance, 2), agility: round(agility, 2) },
    mass,
    dims: {
      w: round(heavy ? between(r, 1.16, 1.3) : trike ? between(r, 0.98, 1.12) : between(r, 0.64, 0.74), 2),
      h: round(between(r, 0.9, 1.06), 2),
      l: round(between(r, 1.78, 2.0), 2),
    },
    engine: {
      type: isEV ? 'ev' : cls === 't2' || trike ? '2t' : '4t',
      maxForce, topSpeed,
      curvePower: round(isEV ? between(r, 3.4, 4.4) : cls === 't2' ? between(r, 2.1, 2.6) : between(r, 1.5, 1.9), 2),
      idleRpm, maxRpm, band: round(band, 2),
    },
    lean: {
      maxShift: round(heavy ? between(r, 0.26, 0.32) : between(r, 0.32, 0.42), 2),
      rate: round(heavy ? between(r, 2.5, 3.0) : between(r, 3.8, 5.2), 2),
      air: round(heavy ? between(r, 0.5, 0.65) : trike ? between(r, 0.75, 0.9) : between(r, 0.95, 1.25), 2),
    },
    grip: {
      lat: round(heavy ? between(r, 4.6, 5.2) : between(r, 3.6, 4.6), 2),
      long: round(between(r, 0.96, 1.08), 2),
      muScale: round(between(r, 0.97, 1.06), 2),
    },
    balanceAssist: round(isEV ? between(r, 1.1, 1.35) : heavy ? between(r, 0.3, 0.45) : between(r, 0.6, 1.0), 2),
    wheelieTorque: round(heavy ? between(r, 0.45, 0.62) : trike ? between(r, 0.75, 0.95) : between(r, 0.9, 1.15), 2),
    assist: heavy || trike ? round(between(r, 0.75, 0.9), 2) : undefined,
    wheels: makeWheels(r, C.style, mass, wb),
    visual: {
      frame,
      accent,
      style: C.style,
      finish: pick(r, ['steel', 'black', 'gold', 'titanium']),
      pipe: pick(r, ['steel', 'titanium', 'carbon']),
      detail: tier,
    },
    sound: { type: C.sound, base: round(isEV ? 0 : between(r, 38, 68), 0) },
  };
}

export function buildGarage(baseVehicles, baseList, total = 500) {
  const r = lcg(0x5eed1e);
  const out = {};
  const list = [];
  for (const [id, spec] of Object.entries(baseVehicles)) {
    out[id] = spec;
    list.push(id);
  }
  let i = 0;
  for (const [cls, n] of PLAN) {
    for (let k = 0; k < n; k++) {
      const spec = buildOne(r, cls, i++);
      out[spec.id] = spec;
      list.push(spec.id);
    }
  }
  // top up / trim to the requested roster size
  while (list.length < total) {
    const spec = buildOne(r, PLAN[i % PLAN.length][0], i++);
    out[spec.id] = spec;
    list.push(spec.id);
  }
  return { vehicles: out, list: list.slice(0, total), baseCount: baseList.length };
}
