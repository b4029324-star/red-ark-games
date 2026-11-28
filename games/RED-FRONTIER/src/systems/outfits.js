export const OUTFITS = [
  {
    id: 'drifter', name: 'DRIFTER', price: 0,
    coat: 0x5a3b24, shirt: 0xb9a583, hat: 0x241a12, pants: 0x3a352d, bandana: 0x8c2c22,
    desc: 'Trail-worn brown coat, dust-coloured shirt. What you rode in on.',
  },
  {
    id: 'cattleman', name: 'CATTLEMAN', price: 45,
    coat: 0x6d4a2c, shirt: 0xd8c9a8, hat: 0x3b2c1d, pants: 0x4a4034, bandana: 0x2f5a4a,
    desc: 'Good felt hat and a clean shirt. Looks like money, rides like work.',
  },
  {
    id: 'townsman', name: 'TOWNSMAN', price: 70,
    coat: 0x2f3a4a, shirt: 0xe4ddcc, hat: 0x1e2228, pants: 0x2c3038, bandana: 0x6a2f3a,
    desc: 'A dark city coat for poker tables and bank business.',
  },
  {
    id: 'blackhat', name: 'BLACKHAT', price: 95,
    coat: 0x1e1a17, shirt: 0x4a3a30, hat: 0x0e0c0a, pants: 0x1c1a18, bandana: 0x7a1f1c,
    desc: 'All black and no questions. Folks cross the street.',
  },
  {
    id: 'hunter', name: 'HUNTER', price: 80,
    coat: 0x4a5a3a, shirt: 0x8a8060, hat: 0x2a3020, pants: 0x3a3a2a, bandana: 0x6b5a2a,
    desc: 'Green canvas and a wide brim. Made for the woods, not the saloon.',
  },
  {
    id: 'duster', name: 'DUSTER', price: 110,
    coat: 0x8a7a5e, shirt: 0x5a4a38, hat: 0x4a3a28, pants: 0x4a4232, bandana: 0xa8763a,
    desc: 'Long trail duster with a tan bandana. Weather-proof and mean.',
  },
];

export function outfitById(id) {
  return OUTFITS.find((o) => o.id === id) || OUTFITS[0];
}
