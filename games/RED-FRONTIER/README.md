# RED FRONTIER — A Tale of the Old West

A 3D open-world western shooter that runs in the browser. Ride between five
frontier towns, buy a house, hire a dog, hunt the badlands, raise a gang and
fight your way through a five-chapter outlaw story before settling the score
with Boone Merrick at high noon.

Built with **three.js** (procedural geometry and textures, no asset downloads) and
bundled into a single IIFE file, so it also runs straight from disk.

![Gameplay](docs/screenshot.jpg)

![County map](docs/map.jpg)

## Play it right now (one file)

`RED-FRONTIER.html` is the entire game in a single self-contained file — no build, no server.
Download it and double-click it. That is the quickest way to play.

## Play it

**Fastest:** open `dist/index.html` in a desktop browser (Chrome, Edge or Firefox).

**From source:**

```bash
npm install
npm start          # builds, then serves dist/ at http://localhost:8080
```

or just `npm run build` and open `dist/index.html`.

Best with a mouse and headphones. The game captures the pointer when you click
into it; press `Esc` to release it and open the pause screen.

## Controls

| Key | Action |
| --- | --- |
| `W A S D` | Move |
| `Mouse` | Look |
| `Shift` | Sprint (drains stamina) |
| `Space` | Jump |
| `C` | Crouch |
| `LMB` | Fire |
| `RMB` | Aim (steadier, tighter spread) |
| `R` | Reload |
| `1` `2` `3` | Cattleman revolver / Winchester repeater / Coach scattergun (found in Chapter 4) |
| `Q` (while aiming) | Dead Eye — slows time and steadies your aim |
| `E` | Interact / talk / loot |
| `H` | Mount or whistle for your horse |
| `I` | Open your satchel (inventory) |
| `G` | Open your gang |
| `M` | Open the county map |
| `O` | Open your wardrobe |
| `Esc` | Pause |

## The story

1. **A Debt in Dust** — Sheriff Vance has a job, and the Merrick Gang has a price on your head.
2. **The Stagecoach** — outlaws are robbing the stage at the old water tower.
3. **Smoke at the Ranch** — raiders are burning the Ryker homestead.
4. **The Canyon Hideout** — break the fortified camp and take the strongbox.
5. **High Noon** — ride back to Dry Gulch for the last stand against Boone Merrick.

Each kill pays a bounty, and every objective is marked by a beacon and a compass
bearing. The HUD tracks health, stamina, dead-eye, ammo, money, and the current
quest.

## What's in the world

- A 900 × 900 unit county with rolling terrain, red mesas, a mountain rim,
  procedurally scattered rocks, cacti, scrub and fences.
- **Five towns** — Dry Gulch (county seat), Crow's Rest (rail stop), Copper
  Flats (mining camp), Redwater (river crossing) and Brimstone (sulfur springs)
  — each with a saloon, store, sheriff, bank, hotel and townsfolk going about
  their day.
- **Everyday life**: carpenters hammer and saw at half-built houses, porters
  carry crates along the streets, sweeps work the boardwalks, and locals rest
  on benches or sit at home.
- **Enterable interiors**: walk through the front door of the saloon, store,
  hotel and other town buildings, and into every house you can buy.
- **Private homes and trespass**: three homes have owners. Step inside and the
  owner warns you to leave; ignore them and they draw a gun and shoot. Walk
  back out and they stand down.
- **Property**: buy houses in any town, walk inside, sleep to heal and set the
  clock to dawn, and change outfits at the wardrobe.
- **Dog companion**: buy Buck (or another dog) from the dog trader and he
  follows you around the county.
- **Hunting**: deer, rabbits, boar, elk, wolves, grizzly bears and bison roam
  seven hunting grounds. Shoot them, collect meat, pelts, tusks, claws and
  hides, and sell the haul to a store clerk. Wolves and bears charge you;
  wounded boar do the same.
- **County map** (`M`): towns, hunting grounds, the player, owned houses, private homes (red), story markers and your dog on a parchment map.
- **Outfits**: six colourways — drifter, cattleman, townsman, black hat,
  hunter and duster — bought with cash and changed at any wardrobe (`O`).
- A day/night cycle with moving sun and moon light, stars, clouds, fog and lit
  windows after dark. Campfires flicker and windmill vanes turn.
- A rideable horse with gallop, whistle and follow behaviour.
- Outlaw AI with patrol, alert, pursuit, cover and shooting states; lawmen fight
  alongside you in the finale.
- **Road agents and rough towns**: ride the open county for a while and armed
  men will step into the trail ahead of you. Crow's Rest, Redwater and
  Brimstone each keep a crew of cutthroats on the street; get close and they
  will draw on you. Clear them out and the road stays quiet for a while.
- A revolver, a repeater rifle and a shotgun with raycast hits, tracers, muzzle flash, recoil, blood
  and dust particles, headshots, and a slow-motion dead-eye mode. The weapon model is visible in
  your hands and changes when you switch guns.
- A working satchel (`I`): health tonics, snake oil, ammunition, meat, pelts and valuables. Use
  items to heal or refill Dead Eye, sell loot for cash, and track satchel capacity. Kills and
  hunts drop loot.
- Three rival gangs hold territory — the Merrick Gang at the canyon, the Coyote Boys by the water
  tower and the Delaney Bunch at the old ranch. Ride into their country and they will hunt you;
  killing their riders raises their heat.
- Found your own gang (`G`): pick a name and colour, then recruit up to three riders who follow you
  and fight at your side.
- Procedural audio: wind, gunfire, hoofbeats, reloads, ricochets, UI and music
  stingers — no audio files.

## Tech notes

- `src/` is plain ES modules; `build.mjs` bundles them with esbuild into
  `dist/game.js` (IIFE, ~680 kB) and copies `index.html` / `style.css`.
- All textures are generated on a `<canvas>` at boot; all models are built from
  primitives. There are no external assets and no network requests at runtime.
- Static props are merged by material at load time, which cuts draw calls from
  roughly 980 to about 330.
- Rendering uses ACES tone mapping, soft shadows (2048 shadow map) and
  `FogExp2`. Add `?fast` to the URL to disable shadows and cap pixel ratio for
  slower machines. Town NPCs, animals and dogs are distance-culled and skip
  shadow casting to keep draw calls low in the larger world.

## Project layout

```
src/main.js            boot, game loop, state machine, respawn
src/core/              input, collision helpers, math/util
src/world/             terrain, sky/day cycle, town, locations, props, mesh merge
src/entities/          character rig, player, horse, enemy AI, weapon models, gang allies
src/systems/           HUD, story, audio, particles, items, inventory, gangs,
                       property, townsfolk, hunting, map, wardrobe
dist/                  built game (open index.html)
```

## Known limits

- Desktop keyboard + mouse, with on-screen analog stick, look drag and action
  buttons on coarse-pointer devices. No gamepad support.
- No save games: the story and your property, outfit, dog and gang last for the
  session only, and a reload starts a new game.
- The county is hand-built procedural terrain, not a streaming open world; all
  five towns load with the page.
