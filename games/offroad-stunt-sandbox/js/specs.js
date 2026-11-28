import { buildGarage } from './garage.js';

// Vehicle definitions shared by physics, rendering and UI.
// Local axes: +X right, +Y up, -Z forward (three.js convention).
// Wheel local z: negative = front, positive = rear.

const bikeSusp = (rearK, frontK) => [
  { x: 0, y: 0.0, z: 0.62, r: 0.335, steer: false, drive: true, brake: 1.0, rest: 0.26, spring: rearK, damp: 2300 },
  { x: 0, y: 0.0, z: -0.80, r: 0.36, steer: true, drive: false, brake: 0.75, rest: 0.30, spring: frontK, damp: 1900 },
];

export const BASE_VEHICLES = {
  fs450: {
    id: 'fs450',
    name: 'CR 450F', className: 'Motocross', drivetrain: '4-Stroke · 450cc · Chain',
    short: '450 Four-Stroke',
    klass: '4-Stroke Dirt Bike',
    blurb: 'Broad, torquey four-stroke. Heavy flywheel, planted front end, the easiest bike to hold a long balance-point wheelie on.',
    stats: { power: 0.82, weight: 0.62, balance: 0.78, agility: 0.66 },
    mass: 172,
    dims: { w: 0.72, h: 1.02, l: 1.95 },
    engine: { type: '4t', maxForce: 3050, topSpeed: 33, curvePower: 1.7, idleRpm: 1500, maxRpm: 11500, band: 0.1 },
    lean: { maxShift: 0.36, rate: 4.2, air: 1.0 },
    grip: { lat: 4.2, long: 1.0, muScale: 1.0 },
    balanceAssist: 0.9,
    wheelieTorque: 1.0,
    wheels: bikeSusp(28000, 16000),
    visual: { frame: '#2a2f36', accent: '#d8451f', style: 'mx' },
    sound: { type: '4t', base: 52 },
  },
  ts250: {
    id: 'ts250',
    name: 'Rip 250 2T', className: 'Two-Stroke MX', drivetrain: '2-Stroke · 250cc · Chain',
    short: '250 Two-Stroke',
    klass: '2-Stroke Dirt Bike',
    blurb: 'Light, peaky and vicious. Nothing in the air flicks like it — but the powerband hits hard and the balance point is twitchy.',
    stats: { power: 0.9, weight: 0.42, balance: 0.55, agility: 0.95 },
    mass: 154,
    dims: { w: 0.68, h: 0.98, l: 1.9 },
    engine: { type: '2t', maxForce: 3200, topSpeed: 31, curvePower: 2.4, idleRpm: 1400, maxRpm: 12500, band: 0.28 },
    lean: { maxShift: 0.4, rate: 5.0, air: 1.25 },
    grip: { lat: 3.8, long: 0.98, muScale: 0.98 },
    balanceAssist: 0.7,
    wheelieTorque: 1.05,
    wheels: bikeSusp(25000, 14000),
    visual: { frame: '#1e2b3a', accent: '#f2c31a', style: 'mx' },
    sound: { type: '2t', base: 62 },
  },
  volt: {
    id: 'volt',
    name: 'Volt EX', className: 'Electric MX', drivetrain: 'Electric · 60V · Belt',
    short: 'Electric Dirt Bike',
    klass: 'Electric / Sur-Ron style',
    blurb: 'Silent, instant torque with a linear throttle. The smoothest low-speed balance control of anything in the garage.',
    stats: { power: 0.74, weight: 0.38, balance: 0.95, agility: 0.88 },
    mass: 142,
    dims: { w: 0.66, h: 0.96, l: 1.86 },
    engine: { type: 'ev', maxForce: 2750, topSpeed: 28, curvePower: 4.0, idleRpm: 0, maxRpm: 6000, band: 0.0 },
    lean: { maxShift: 0.34, rate: 4.6, air: 1.05 },
    grip: { lat: 4.6, long: 1.06, muScale: 1.02 },
    balanceAssist: 1.25,
    wheelieTorque: 1.0,
    wheels: bikeSusp(24000, 15000),
    visual: { frame: '#20262b', accent: '#38e08a', style: 'ev' },
    sound: { type: 'ev', base: 0 },
  },
  quad450: {
    id: 'quad450',
    name: 'Baja 4x4', className: 'Sport ATV', drivetrain: '4-Stroke · 450cc · 4x4',
    short: 'ATV Quad',
    klass: '4-Wheel ATV',
    blurb: 'Wide, heavy and glued down. Huge stability on landings, momentum for days, and it takes real body english to get the front up.',
    stats: { power: 0.8, weight: 0.95, balance: 0.32, agility: 0.45 },
    mass: 318,
    dims: { w: 1.24, h: 0.98, l: 1.9 },
    engine: { type: '4t', maxForce: 3800, topSpeed: 30, curvePower: 1.8, idleRpm: 1300, maxRpm: 9000, band: 0.08 },
    lean: { maxShift: 0.3, rate: 2.8, air: 0.6 },
    grip: { lat: 5.0, long: 1.05, muScale: 1.05 },
    balanceAssist: 0.35,
    wheelieTorque: 0.55,
    assist: 0.8,
    wheels: [
      { x: -0.58, y: 0.0, z: 0.58, r: 0.33, steer: false, drive: true, brake: 1.0, rest: 0.25, spring: 32000, damp: 3400 },
      { x: 0.58, y: 0.0, z: 0.58, r: 0.33, steer: false, drive: true, brake: 1.0, rest: 0.25, spring: 32000, damp: 3400 },
      { x: -0.62, y: 0.0, z: -0.74, r: 0.33, steer: true, drive: false, brake: 0.8, rest: 0.28, spring: 26000, damp: 3000 },
      { x: 0.62, y: 0.0, z: -0.74, r: 0.33, steer: true, drive: false, brake: 0.8, rest: 0.28, spring: 26000, damp: 3000 },
    ],
    visual: { frame: '#3a3f45', accent: '#e8481f', style: 'quad' },
    sound: { type: '4t', base: 42 },
  },
  atc250: {
    id: 'atc250',
    name: 'ATC 250R', className: 'Retro ATC', drivetrain: '2-Stroke · 250cc · 3-Wheel',
    short: 'Three-Wheeler',
    klass: '3-Wheel ATC Trike',
    blurb: 'Retro three-wheel physics: the front pops up on command, it leans like a bike, and it will happily tip you off sideways.',
    stats: { power: 0.78, weight: 0.7, balance: 0.7, agility: 0.7 },
    mass: 226,
    dims: { w: 1.06, h: 0.92, l: 1.78 },
    engine: { type: '2t', maxForce: 3500, topSpeed: 30, curvePower: 2.0, idleRpm: 1400, maxRpm: 9000, band: 0.2 },
    lean: { maxShift: 0.4, rate: 4.0, air: 0.85 },
    grip: { lat: 4.0, long: 1.02, muScale: 1.0 },
    balanceAssist: 0.8,
    wheelieTorque: 0.85,
    assist: 0.85,
    wheels: [
      { x: -0.5, y: 0.0, z: 0.56, r: 0.34, steer: false, drive: true, brake: 1.0, rest: 0.24, spring: 24000, damp: 2600 },
      { x: 0.5, y: 0.0, z: 0.56, r: 0.34, steer: false, drive: true, brake: 1.0, rest: 0.24, spring: 24000, damp: 2600 },
      { x: 0, y: 0.0, z: -0.66, r: 0.34, steer: true, drive: false, brake: 0.7, rest: 0.28, spring: 18000, damp: 2000 },
    ],
    visual: { frame: '#c9c9c9', accent: '#d8261c', style: 'atc' },
    sound: { type: '2t', base: 56 },
  },
};

export const BASE_LIST = ['fs450', 'ts250', 'volt', 'quad450', 'atc250'];

/* The roster the game actually shows: the five hand-tuned machines plus the
 * generated garage, 500 bikes in total. */
const garage = buildGarage(BASE_VEHICLES, BASE_LIST, 500);
export const VEHICLES = garage.vehicles;
export const VEHICLE_LIST = garage.list;

export const SURFACES = {
  asphalt: { id: 0, mu: 1.18, roll: 0.012, color: '#3b3d40', rough: 0.92, dust: 'none', name: 'Asphalt' },
  concrete: { id: 1, mu: 1.12, roll: 0.014, color: '#8d8c86', rough: 0.88, dust: 'dust', name: 'Concrete' },
  dirt: { id: 2, mu: 0.98, roll: 0.03, color: '#8a6a45', rough: 0.98, dust: 'dirt', name: 'Packed Dirt' },
  gravel: { id: 3, mu: 0.82, roll: 0.038, color: '#9a9285', rough: 1.0, dust: 'gravel', name: 'Loose Gravel' },
  sand: { id: 4, mu: 0.68, roll: 0.07, color: '#c9b184', rough: 1.0, dust: 'sand', name: 'Sand' },
  mud: { id: 5, mu: 0.5, roll: 0.11, color: '#4e3a26', rough: 0.42, dust: 'mud', name: 'Deep Mud' },
  rock: { id: 6, mu: 0.92, roll: 0.02, color: '#6e6b66', rough: 0.96, dust: 'dust', name: 'Wet Rock' },
};

export const SURFACE_ORDER = ['asphalt', 'concrete', 'dirt', 'gravel', 'sand', 'mud', 'rock'];
