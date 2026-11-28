export const ITEM_DEFS = {
  tonic: {
    name: 'Health Tonic', glyph: '✚', kind: 'Tonic', stack: 5, price: 0,
    desc: 'Bitter herbs and whiskey. Restores 45 health.',
    use(p) {
      if (p.health >= p.maxHealth) { p.game?.hud.message('You are not wounded', 'tonic-full'); return false; }
      p.heal(45);
      return 'Health tonic · +45';
    },
  },
  snakeoil: {
    name: 'Snake Oil', glyph: '✦', kind: 'Tonic', stack: 5, price: 0,
    desc: 'Clears the head. Restores 55 Dead Eye.',
    use(p) {
      if (p.deadEye >= 99.5) { p.game?.hud.message('Your eye is already steady', 'oil-full'); return false; }
      p.deadEye = Math.min(100, p.deadEye + 55);
      return 'Snake oil · Dead Eye restored';
    },
  },
  ammo_revolver: {
    name: 'Revolver Rounds', glyph: '•', kind: 'Ammo', stack: 6, price: 3,
    desc: 'Twelve .45 cartridges for the Cattleman.',
    use(p) { p.addAmmo('revolver', 12); return '+12 revolver rounds'; },
  },
  ammo_rifle: {
    name: 'Repeater Rounds', glyph: '•', kind: 'Ammo', stack: 6, price: 4,
    desc: 'Ten rounds for the Winchester repeater.',
    use(p) { p.addAmmo('rifle', 10); return '+10 repeater rounds'; },
  },
  ammo_shotgun: {
    name: 'Scattergun Shells', glyph: '•', kind: 'Ammo', stack: 6, price: 5,
    desc: 'Six shells for the coach scattergun.',
    use(p) { p.addAmmo('shotgun', 6); return '+6 scattergun shells'; },
  },
  pelt: {
    name: 'Animal Pelt', glyph: '◈', kind: 'Valuable', stack: 5, price: 9,
    desc: 'Cured hide. A trader will pay for it.',
  },
  venison: {
    name: 'Venison', glyph: '❖', kind: 'Provision', stack: 5, price: 7,
    desc: 'Fresh deer meat, wrapped in cloth. Sell it in town.',
  },
  rabbit_meat: {
    name: 'Rabbit Meat', glyph: '❖', kind: 'Provision', stack: 5, price: 4,
    desc: 'Small, but it will buy a drink.',
  },
  boar_tusk: {
    name: 'Boar Tusk', glyph: '◈', kind: 'Valuable', stack: 5, price: 14,
    desc: 'A curved ivory tusk. Somebody will want it.',
  },
  elk_meat: {
    name: 'Elk Meat', glyph: '❖', kind: 'Provision', stack: 5, price: 11,
    desc: 'Heavy, dark meat from a big woodland elk.',
  },
  wolf_pelt: {
    name: 'Wolf Pelt', glyph: '◈', kind: 'Valuable', stack: 5, price: 18,
    desc: 'Thick grey hide with the ears still on.',
  },
  bear_claw: {
    name: 'Bear Claw', glyph: '◆', kind: 'Valuable', stack: 5, price: 40,
    desc: 'A grizzly claw as long as a pocket knife. Proof of a hard fight.',
  },
  bison_hide: {
    name: 'Bison Hide', glyph: '◈', kind: 'Valuable', stack: 5, price: 24,
    desc: 'A huge shaggy robe. Too heavy to carry two.',
  },
  bison_meat: {
    name: 'Bison Meat', glyph: '❖', kind: 'Provision', stack: 5, price: 13,
    desc: 'Enough meat to feed a trail crew.',
  },
  pocketwatch: {
    name: 'Pocket Watch', glyph: '◷', kind: 'Valuable', stack: 5, price: 22,
    desc: 'Gold plate, still ticking. Somebody misses this.',
  },
  nugget: {
    name: 'Gold Nugget', glyph: '◆', kind: 'Valuable', stack: 5, price: 45,
    desc: 'Heavy as a bullet and twice as pretty.',
  },
};
