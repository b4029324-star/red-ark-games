# Dirt & Tarmac — off-road stunt sandbox

A 3D third-person off-road stunt playground built with three.js: five vehicle
classes, a hand-written two-wheel/quad/trike physics core with a wheelie balance
point, special tricks, combos and a full rider/bike customiser.

## Run it

```bash
npm start        # serves the game on http://localhost:4191
```

Then open <http://localhost:4191>. ES modules need a real server, so opening
`index.html` from the file system will not work.

The static site is plain files: `index.html`, `css/`, `js/` and the vendored
`vendor/three.module.js`. Serve that folder with any static host and it runs.

## Controls

| Key | Action |
| --- | --- |
| W / S | throttle / rear brake |
| A / D | steer (in the air: whip and roll) |
| ↑ / ↓ | rider weight — pull back to wheelie, forward to stop the loop |
| 1 – 5 | Nac-Nac, Superman, Heelclicker, No-Hander, One-Hander (hold) |
| C | cycle camera (chase, low wheelie, trick) |
| R | reset rider in place |
| M | mute |
| T | tilt steering on / off (re-zeros the angle) |
| Esc | pause menu |

Touch buttons appear automatically on touch devices.

**Tilt steering** switches on with RIDE on a phone: turn the phone like a
handlebar (roll it left or right) and the bike steers with it. The pose you are
holding when it switches on becomes level, so hold the phone the way you ride;
press **TILT** to switch it off, or to re-zero after changing your grip. Turning
the screen also re-zeros it and drops any button that was held. Steering is
±22° of roll with a 3° deadzone, and the arrow buttons still work — a held
button or A/D always wins over the sensor. The browser has to expose motion
sensors for this; where it does not, the game says "NO TILT DATA" and falls
back to the buttons.

## The map

One 800 × 800 m hybrid playground, all of it drivable:

- **Drag strip** — 25 m of asphalt from z = +340 to z = −340, capped at both ends
  by 7.5 m quarter pipes. The long flat straight is where wheelie combos live.
- **MX park** (east) — table-top doubles, step-ups, a 6.4 m launch, a whoop
  section and three bowl berms.
- **Urban plaza** (west) — a concrete slab with loading docks, ledges, containers,
  jersey barriers, street lamps and buildings to launch off.
- **Dirt** — sand dunes in the north-east, mud bogs and gravel pits that each have
  their own grip in `js/specs.js`.

## Checks

```bash
npm test         # physics regression suite (headless, no browser)
```

## Layout

- `js/physics.js` — rigid body, per-wheel suspension, tyre forces, wheelie/roll
  balance assist, landing and crash evaluation
- `js/specs.js` — vehicle data (bikes, e-bike, quad, trike) and surface grip
- `js/terrain.js` — the 800 × 800 m heightfield map: drag strip, MX jumps,
  whoops, bowls, quarter pipes, urban plaza, dirt zones
- `js/vehicles.js`, `js/rider.js` — procedural meshes and the IK rider
- `js/tricks.js` — trick recognition, combos, scoring
- `js/audio.js` — synthesised engine, tyre and impact sound
- `js/game.js` — loop, camera, HUD wiring, garage and menus
- `js/store.js`, `js/customize-ui.js` — rider/bike customisation and saving
