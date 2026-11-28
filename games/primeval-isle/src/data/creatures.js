// Wild species: stats, behaviour, taming rules and palette.
//
// temperament: 'docile' (never fights, passive-tameable), 'skittish' (flees),
//              'neutral' (fights back when hurt), 'aggressive' (hunts the player).
// taming:      'knockout' | 'passive'

export const SPECIES = {
  dodo: {
    name: 'Dodo', temperament: 'docile', diet: 'herbivore', taming: 'passive',
    hp: 45, speed: 46, runSpeed: 70, damage: 3, reach: 30, radius: 13,
    torporMax: 40, tameRate: 3.2, xp: 4, rideable: false, scale: 0.55,
    body: '#b9a998', belly: '#e8ddcd', accent: '#e0b34a', biped: true, tail: 0.6,
    biomes: ['beach', 'grass'], weight: 3, juveniles: true,
  },
  phiomia: {
    name: 'Phiomia', temperament: 'docile', diet: 'herbivore', taming: 'passive',
    hp: 150, speed: 62, runSpeed: 95, damage: 5, reach: 38, radius: 20,
    torporMax: 120, tameRate: 1.6, xp: 8, rideable: false, scale: 0.85,
    body: '#8d7a6b', belly: '#c4b29f', accent: '#f0e2cc', biped: false, tail: 0.5,
    biomes: ['grass', 'forest'], weight: 2, juveniles: true,
  },
  parasaur: {
    name: 'Parasaur', temperament: 'skittish', diet: 'herbivore', taming: 'knockout',
    hp: 240, speed: 78, runSpeed: 195, damage: 9, reach: 48, radius: 22,
    torporMax: 180, tameRate: 1.25, xp: 14, rideable: true, scale: 1,
    body: '#5f8f6b', belly: '#c9d8a8', accent: '#e8a94a', biped: true, tail: 1,
    biomes: ['beach', 'grass', 'forest'], weight: 3, juveniles: true,
  },
  trike: {
    name: 'Triceratops', temperament: 'neutral', diet: 'herbivore', taming: 'knockout',
    hp: 420, speed: 66, runSpeed: 150, damage: 20, reach: 62, radius: 30,
    torporMax: 300, tameRate: 0.85, xp: 24, rideable: true, scale: 1.15,
    body: '#7a6c52', belly: '#b8a98a', accent: '#e6d3a3', biped: false, tail: 0.7, horns: 3,
    biomes: ['grass', 'forest'], weight: 2.4, juveniles: true,
  },
  stego: {
    name: 'Stegosaurus', temperament: 'neutral', diet: 'herbivore', taming: 'knockout',
    hp: 620, speed: 52, runSpeed: 118, damage: 24, reach: 70, radius: 36,
    torporMax: 420, tameRate: 0.65, xp: 34, rideable: true, scale: 1.3,
    body: '#6b7d5a', belly: '#c0c79a', accent: '#d94f4f', biped: false, tail: 0.9, plates: true,
    biomes: ['forest'], weight: 1.6, juveniles: true,
  },
  dilo: {
    name: 'Dilophosaurus', temperament: 'aggressive', diet: 'carnivore', taming: 'knockout',
    hp: 130, speed: 88, runSpeed: 168, damage: 9, reach: 44, radius: 17,
    torporMax: 130, tameRate: 1.15, xp: 16, rideable: false, scale: 0.85,
    body: '#4f7a52', belly: '#d8c66a', accent: '#c94a4a', biped: true, tail: 1, spit: true,
    biomes: ['beach', 'grass', 'forest'], weight: 2.2, juveniles: false,
  },
  raptor: {
    name: 'Raptor', temperament: 'aggressive', diet: 'carnivore', taming: 'knockout',
    hp: 240, speed: 118, runSpeed: 232, damage: 18, reach: 46, radius: 18,
    torporMax: 200, tameRate: 0.8, xp: 26, rideable: true, scale: 0.95,
    body: '#8a5a3c', belly: '#e0c08a', accent: '#3c2a1e', biped: true, tail: 1.1,
    biomes: ['forest', 'grass'], weight: 2.2, juveniles: false,
  },
  carno: {
    name: 'Carnotaurus', temperament: 'aggressive', diet: 'carnivore', taming: 'knockout',
    hp: 420, speed: 100, runSpeed: 210, damage: 27, reach: 54, radius: 24,
    torporMax: 340, tameRate: 0.6, xp: 40, rideable: true, scale: 1.1,
    body: '#7a4436', belly: '#d9a06a', accent: '#2c1c16', biped: true, tail: 1.1, horns: 2,
    biomes: ['forest', 'mountain'], weight: 1.3, juveniles: false,
  },
  rex: {
    name: 'Rex', temperament: 'aggressive', diet: 'carnivore', taming: 'knockout',
    hp: 1500, speed: 92, runSpeed: 205, damage: 52, reach: 78, radius: 40,
    torporMax: 1000, tameRate: 0.3, xp: 120, rideable: true, scale: 1.7,
    body: '#5d5a46', belly: '#a9a184', accent: '#2a2620', biped: true, tail: 1.2,
    biomes: ['mountain', 'forest'], weight: 0.55, juveniles: false,
  },
};

export const CREATURE_IDS = Object.keys(SPECIES);

export function creatureDef(id) {
  return SPECIES[id];
}

export function spawnTableFor(biome) {
  const out = [];
  for (const [id, s] of Object.entries(SPECIES)) {
    if (s.biomes.includes(biome)) out.push({ id, weight: s.weight });
  }
  return out;
}
