# NEON VICE — Sunset Boulevard

A single-file open-world street-action prototype (Three.js + cannon-es), Vice City / Miami sunset flavour.

## Run it

The page uses ES modules and a CDN import map, so it needs to be served over HTTP (double-clicking the file will not work):

    python3 -m http.server 8000

Then open http://localhost:8000 in a desktop or mobile browser. Internet access is required the first time: three@0.160.0 and cannon-es@0.20.0 load from unpkg.

## Controls

Desktop
- Move: WASD / arrow keys, Shift sprint
- Space jump, Left-click or J attack
- E interact, F enter/exit car
- 1-5 weapon slots, Q / R cycle weapons
- H horn, M map, drag mouse to look

Touch
- Left thumb: virtual joystick
- Right: use, jump, hit, car, fire, swap, sprint, horn

## World

- Two drivable cars (Vice GT, Coastline Brute), AI traffic, beach pedestrians
- 3-star wanted system with pursuing police cruisers
- Destructible props: hydrants, dumpsters, cones, streetlamps, palms, umbrellas, crates
- Pickable bat / lead pipe / folding chair (durability) and a pistol
- Neptune nightclub: rhythm mini-game on the glowing dance floor, synthwave beat, cash and respect
- Vibe & Smoke atmosphere layers, Street Respect, and three NPC contacts with relationship perks

## Notes

- Audio starts after the first click (browser autoplay policy).
- If the frame rate stays low the game drops shadows and pixel ratio automatically.
- preview.png is a screenshot from a headless test run.
