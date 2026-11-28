# ASCEND — The Frozen Anomaly

**A RED ARK Games game.** A third-person survival adventure set on a frozen mountain where
time itself slows as you climb. Built as a self-contained Three.js prototype: no build step, no network,
no install.

## Run it

- **Quickest:** double-click `index.html` (works straight from the file system).
- **Recommended (needed for some browsers' file restrictions):**
  ```bash
  cd <this folder>
  python3 -m http.server 8000
  # open http://localhost:8000
  ```

## Controls

| Key | Action |
| --- | --- |
| `W A S D` | Move |
| `Shift` | Sprint |
| `Space` | Jump |
| Left mouse | Attack: chop trees, swing the knife, or fire the AK-47 |
| `1` / `2` / `3` | Equip old axe / knife / AK-47 |
| `R` | Reload the AK-47 (uses one of your magazines) |
| `C` | Crouch / sneak |
| `E` | Interact (fires, pickups, keys, taming, vents, gates) |
| `G` | Eat — cooked meat, then raw meat, then herbs |
| `F` | Mount the snow tiger / toggle the monkey |
| Mouse | Look (click the world once to capture the mouse, `Esc` to let go) |
| `Tab` | Sandbox spawn toolkit (sandbox mode only) |
| `B` / `T` / `Y` | Sandbox: blizzard, time relativity, ragdoll intensity |
| `Esc` | Pause |

## What is in the build

**Time relativity.** Altitude drives a decay factor shown in the HUD (`OUTPOST DECAY ×n`).
Climb high and the outposts below age decades in seconds; the local clock races ahead with them.

**Story mode — 62 episodes across 15 seasons**
- `S1 E1–E4` — solo survival in the frozen foothills: firewood, cloth, warmth gear (3 wood +
  2 cloth, up to tier III), meat from elk, wolves, poachers, master keys, a windward ledge and a
  whiteout shelter. Objectives and chapter cards progress you upward.
- `S1 E5` — the wounded snow tiger: feed it raw meat three times to bond, then `F` to ride
  (heavy, silent, fast; combat from the saddle).
- `S2–S9` — four episodes a season climbing out of the foothills: broken timberline, the fell
  line, frostbite mile, pinefall, the long couloir, wind-scoured shelves, glacier camps and the
  poacher road. Each season raises the start altitude, so outposts below you decay faster.
- `S10 E5 · Taken` — poachers slip into your camp at dusk and take all three companions.
  Season 11 E7 `Get Them Back` puts them in three wire pens behind the busted zoo wall; free
  each one (`E`) to get them back.
- `S11–S14` — the recovery climb: pens, pen watchers, the ledge above the pens, then echo pass,
  icefall traverse, the rafters and the antechamber below the anomaly.
- `S15 E1` — the abandoned zoo finale: five master keys breach the reinforced cage, waking the
  scarred spectacled bear. It climbs the icy rafters, leaps down to ambush, hits hard and has a
  large health pool. Stun it with head blows, then `E` to feed, warm and tame it into a climbing
  tank.
- `S5 E1` — the hot springs and the Japanese snow monkey: recruitable companion that rides your
  shoulder (or the tiger's back), climbs the vent pipe to open the high-pass gate, and hurls
  snowballs at nearby hostiles to distract them. It head-bobs when idle.
- `S15 E15` — the abandoned zoo: five master keys breach the reinforced cage, waking the scarred
  spectacled bear. It climbs the icy rafters, leaps down to ambush, hits hard and has a large
  health pool. Stun it with head blows, then `E` to feed, warm and tame it into a climbing tank.

**Survival loop — nothing comes for free.**
- *Wood:* only from felling trees. Face a pine within ~3 m and swing: three hits drop it into a
  stump and yield **3 firewood**. Felled pines stay felled until you restart the run.
- *The old axe:* starts at **5/5 trees**. Each felled pine costs one use; at 0 it splinters and
  stops cutting. Craft a replacement at any campfire with **2 wood + 1 cloth**.
- *Meat:* only from killing. Every wolf, elk and poacher you drop leaves a corpse; `E` butchers
  it (elk 4 meat, wolf 2, poacher 1 meat + 2 AK magazines). No raw meat is placed in the world.
- *Inventory:* the HUD panel above the vitals tracks wood, cloth, meat, herb and the live
  durability of each weapon. The campfire and the tiger/bear prompts read straight from it.
- *Weapons:* old axe (heavy, 30/48 head blows), knife (fast, 26/44), and the **AK-47**: 30-round
  magazine, **10 spare mags** (300 rounds) at the start, hitscan with muzzle tracer and recoil.
  Poachers drop spare magazines; headshots do double damage.

**Day / night cycle — and time is the anomaly.** The valley runs a full 24-hour clock from
07:20, roughly an hour of valley time every minute of play, and the HUD reads it out
(`LOCAL TIME 18:40 · DUSK`). Sun elevation drives everything at once: the sky gradient, the
fog colour, the sun and moon, the hemisphere fill, the IBL intensity, the light shafts and
ground mist, the snow's own bounce light and the tone-mapping exposure that lets your eyes
adapt. Stars come out at night, the campfires and the anomaly glow carry the dark, and cold
bites harder after dusk — warmth drains up to 45% faster at night, more in a blizzard.
Night also brings the wolves' howls down the valley.

**Hunger.** A second survival meter sits under your warmth. It drains with exertion and cold
and refills only by eating (`G`): seared meat by a fire is worth the most warmth and food,
raw meat fills less and chills you, and an alpine herb trades a little food for health. Below
20 food your stamina stops recovering; at zero you start losing health, and a campfire can no
longer warm you back up until you have eaten. When your stomach is empty a heartbeat rises in
the mix.

**Weapons in hand.** Everything the survivor carries is in his right fist — there is no
weapon overlay stuck on the screen. A gloved hand with four jointed fingers wraps the haft of
the axe, which rides head-up beside his hip; slot 2 swaps in the knife blade-forward at his
waist and slot 3 tucks the AK-47 across his chest. The arm bends around the grip, flexes with
the walk cycle and shivers with the cold, and each prop follows the axe swing or the rifle
shot as it fires.

**Riding the tiger.** Press <kbd>F</kbd> beside the tiger to mount. The survivor's rig is
parented to the tiger's body, so his astride pose inherits every stride bob, slope pitch and
roll instead of chasing the animal a frame behind, and the camera keeps a fixed framing rather
than snapping. While mounted a panel appears over the vitals with the tiger's condition bar and
your speed in m/s, the boot IK is switched off (his legs hang free of the snow) and the tiger's
terrain tilt is damped so the gallop stays steady under the camera.

**Sandbox.** All companions unlocked, spawn wolves / elk / bears / poachers / campfires / sleds /
crates / rocks by clicking the ground, and toggle blizzard, time speed and ragdoll intensity.

**Presentation.** Raycast terrain with slope-aware placement, instanced pines and rocks,
volumetric snowfall and light shafts, ground mist, breath condensation, instanced snow
footprints, campfire embers and warm point lights, fog and drifting cloud layers, ragdoll
deaths with variable intensity, hit flashes and screen shake. Audio is positional Web Audio
with a convolution reverb bus: the valley answers your footsteps and shots, howls and roars
pan around you, and eating, landing and a starving heartbeat each have their own voice.

**Realism pass.** Everything is generated at load time, so the build ships no image assets:
tileable albedo/normal/roughness maps for snow, rock and bark (wind-drift plus sastrugi
ripples in one height field per surface, so the shading and the colour agree); a procedural sky IBL
environment for global illumination; a half-float post chain (ACES tone map, threshold bloom,
vignette, film grain); 512px three-coat fur and soft-banded tiger-stripe textures, and alpha-masked fur shells
(4–5 staggered layers) on the tiger, bear and monkey with wind, ear and tail motion, snow-shake, panting and low stalking gaits. Quadrupeds
pitch and roll into the terrain, the survivor's boots solve per-leg knee IK and boot pitch on
slopes, and the rig leans into turns and shivers when warmth runs low and the player stands
still.

## Project layout

```
index.html          HUD, menus, sandbox panel, canvas
css/style.css       all UI styling
vendor/three.min.js Three.js r147 (vendored, offline)
js/util.js          math/noise helpers, procedural textures, audio engine
js/realism.js       procedural PBR maps, sky IBL, volumetric shafts/mist, fur shells, post FX
js/daynight.js      24-hour sun/moon clock, sky and fog grading, IBL exposure, night audio hooks
js/fx.js            snow, breath, footprints, embers, ragdolls, impact FX
js/world.js         terrain, sky, lights, trees, outposts, springs, zoo, gates, pickups
js/characters.js    procedural rigs: human, wolf, elk, tiger, monkey, bear, poacher
js/ai.js            agents and behaviours (packs, stalking, boss climb/leap/attack, companions)
js/player.js        controller, camera, survival, combat, mounting, interaction
js/game.js          game state, story chapters, sandbox, HUD, main loop
```

Rendering quality adapts automatically: software renderers start with shadows, fur and post FX
off at a lower render scale, and slow GPUs shed resolution, then shadows and post FX, after a
couple of seconds.

## Notes

- Sound starts after the first click or key press, as browsers require.
- Save data is not persisted; each episode starts fresh.

## Credits

ASCEND — The Frozen Anomaly is a RED ARK Games project. Art, animation, terrain, shaders and
audio in this build are generated procedurally at load time by the game's own code.
