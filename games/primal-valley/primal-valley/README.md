# Primal Valley — Prehistoric Survival

A playable 3D survival game set in an open valley in the Stone Age. Hunt, gather, craft
primitive weapons, tame the beasts that stalk the grass, and grow a tribal village that can
survive the night — when rival clans come raiding.

The world, animals and village are rendered in 3D with Three.js (r149, vendored in
`vendor/three.min.js`); the game simulation and the HUD stay on a 2D canvas underneath.
Plain HTML, CSS and JavaScript — no build step, no network calls.

If the frame rate is low on an older laptop or phone, add `?perf=low` to the URL to turn off
shadows and antialiasing.

## Run it

Double-click `index.html` (it works straight from disk), or serve the folder:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Click **Enter the Valley**. Progress is kept in memory for the session.

## Controls

| Key | Action |
| --- | --- |
| `WASD` / arrows | Move (`Shift` to sprint) |
| Mouse / click | Aim and attack |
| `1` `2` `3` | Bone club / flint spear / hunting bow |
| `E` | Gather, interact, revive a fallen companion |
| `Q` | Craft menu |
| `V` | Build menu |
| `B` | Drop bait at the cursor |
| `F` | Send the pack at the target under the cursor |
| `R` | Eat |
| `H` | Help |
| `Esc` | Close menus |

The valley is rendered in 3D from a fixed camera behind you; the cursor still aims, so click
where you want to strike, gather or place a building. Shadows, fog and firelight follow the
time of day and the weather.

On a phone or tablet (a coarse pointer is detected automatically) the keyboard is replaced by
touch controls: a thumb stick anywhere on the left half steers, tapping the field aims and
strikes, and the round buttons on the right stand in for `E` (Gather), `Q`, `V`, `R`, bait,
pack attack and weapon switching.

## Systems

**Hunting and gathering.** Deer, boar and rabbits are prey; wolves, cave lions and
sabretooths hunt you. Trees, boulders and bushes give wood, stone and fiber, and regrow over
time. Hitting a tree or rock with a weapon also harvests it.

**Crafting.** Spear (wood, stone, fiber), bow, arrows, bait (meat + berries), torch, poultice
and cooked meals. The bow needs arrows — animals drop them along with hide and meat.

**Building.** Campfire (light, warmth, dries meat), hut (+max health), totem (+1 companion
slot), palisade (blocks raiders) and drying rack. Buildings can be destroyed by raiders;
repair by rebuilding.

**Beast mastery.** Craft bait, press `B` to drop it, then back off but stay within about
330 px. A wolf, lion or sabretooth will sniff it out and start to feed; a ring fills above
its head while it eats. Do not attack it. When the ring completes the beast joins your pack:
it follows you, hunts prey on its own, guards the camp and fights rival warriors. `F` sends
the whole pack at whatever is under your cursor. A fallen companion can be revived with meat
(`E` while standing over it).

**Weather and the day/night cycle.** Dawn, day, dusk and night change the light and the
animals: predators are bolder at night. Clear skies, rain, storm and fog roll through on
their own timers. Rainy or stormy nights are freezing — stay near a campfire or carry a
torch, or you will lose health. Fog cuts visibility, and lightning flashes during storms.

**Rival tribes.** Three rival camps sit out in the valley. After dark they send war parties
at your village. Warriors damage buildings and fight your pack; a raid warning appears on
the HUD, and the minimap shows rival camps, your pack and your village.

## Files

```
index.html        markup, HUD, menus
css/style.css     all styling, including the small-screen layout
js/core.js        helpers, noise, input, canvas setup, audio
js/world.js       terrain generation, props, buildings, collision
js/entities.js    creatures, taming, projectiles, spawning
js/ai.js          wild/companion/tribal AI, raids, pathing
js/player.js      movement, combat, gathering, crafting, survival stats
js/game.js        main loop, day/night, weather, hotkeys
js/render.js      HUD layer rendering, lighting, weather, minimap
js/render2.js     creature and player drawing on the HUD layer
js/ui.js          HUD, menus, notifications
js/main.js        boot
js/touch.js       thumb stick and touch buttons
vendor/           three.min.js (Three.js r149, MIT)
js3d/world3d.js   terrain mesh, water, sky dome, props, lights, fog
js3d/buildings3d.js  village, campfires, rival camps, totems
js3d/actors3d.js  animal, warrior and player rigs, baits, arrows, corpses
js3d/scene3d.js   renderer, camera, sky colours, weather, picking
js3d/boot.js      assembles the scene and takes over rendering
```

The simulation is unchanged and runs on a 40 px-per-metre world space; `js3d` converts to
metres (20 px = 1 m) and renders the terrain in 80 chunks with instanced trees, rocks and
bushes. Camera movement, aiming and picking all read from the same world coordinates as the
2D build, so gameplay logic is identical.

## Notes

- Everything is procedural and deterministic from a fixed world seed, so the valley is the
  same every run, but creatures, weather and raids are not.
- Audio is generated with WebAudio and starts after the first click (browser autoplay rules).
- The renderer uses one sun/moon light with shadows (1024² shadow map), a hemisphere light and
  a fog band that thickens with rain and storms. Time of day drives sun height, colour and
  ambient level; campfires and torches are real point lights.
- Measured in a headless software rasteriser (SwiftShader, no GPU): ~200 draw calls and
  ~270k triangles per frame; software rendering is far slower than any real GPU, so treat the
  on-device frame rate as much higher. `?perf=low` drops shadows and MSAA.
