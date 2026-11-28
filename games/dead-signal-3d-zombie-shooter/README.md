# DEAD SIGNAL — 3D Zombie Shooter

A first-person survival shooter that runs entirely in the browser. Redwater County fell three days
ago; you are the only voice left on the radio.

Everything is procedural — the world, the models, the textures and the audio are generated at
runtime by the page. No external assets, no build step, no server required.

## Play

Open `index.html` in a desktop browser (Chrome, Edge or Firefox) — or on a phone, see
[Playing on a phone](#playing-on-a-phone). Click **HORDE MODE**,
**STORY MODE** or **SANDBOX** and then click the viewport to capture the mouse. Press `Esc` to
release the mouse and pause. If the browser refuses to capture the mouse (embedded previews
and some iframes do), the game switches to drag-to-look: hold the left button and drag to turn,
and it keeps firing while you hold.

If your browser blocks game audio on a local file, serve the folder instead:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

## Controls

| Key | Action |
| --- | --- |
| `W A S D` / arrows | Move |
| Mouse | Look |
| Left mouse | Fire |
| Right mouse | Aim down sights |
| `Shift` | Sprint |
| `Ctrl` or `C` | Crouch |
| `Space` | Jump |
| `R` | Reload |
| `1`–`4` | Pistol / SMG / Shotgun / Rifle |
| `E` | Pick up the crate you are standing on |
| `Tab` | Inventory (click an item, or press `1`–`6`, to use it) |
| `F` | Flashlight |
| `B` | Toggle the sandbox toolbar |
| `Esc` | Pause |

## Playing on a phone

Open the same page on a phone or tablet and the game lays out for touch automatically — the
on-screen controls appear only on touch devices, and the mouse-capture path is disabled there.

| Touch | Action |
| --- | --- |
| Left stick | Move (push to the rim to sprint) |
| Drag on the right half of the screen | Look / aim |
| `FIRE` | Shoot (hold for automatic weapons) |
| `R` | Reload |
| `SWAP` | Next weapon |
| `E` | Pick up |
| `Q` | Heal |
| `BAG` | Inventory |
| `JUMP` | Jump |
| `II` | Pause |

Play in landscape when you can — it gives the widest view and the most thumb room. The layout is
tested down to a 360 × 640 portrait screen; the HUD moves to the top of the screen and the stick
and buttons sit in the bottom corners so nothing overlaps. The renderer caps pixel ratio lower on
touch devices to keep the frame rate up.

## Modes

**Story — Redwater County.** Nineteen seasons, each with its own objectives, dialogue from Mara on
the radio, and a beacon to follow. Seasons unlock one after another; progress and your best horde
score are saved in `localStorage`. Later seasons are harder — the dead have more health, move
faster and hit harder.

1. *The Motel* — clear the parking lot, reach the gas station.
2. *Pharmacy Run* — loot the pharmacy before the runners find you.
3. *The Highway* — hold the road and reach the truck.
4. *Last Transmission* — the signal tower, and the thing waiting under it.
5. *Dry Pumps* · 6. *Cold Coffee* · 7. *Precinct* · 8. *The School* · 9. *Bell Tower* ·
10. *Ward C* · 11. *Power Grid* · 12. *Aisle Nine* · 13. *The Blockade* · 14. *High Ground* ·
15. *Flatbed* · 16. *Convoy* · 17. *City Limits* · 18. *The Interchange* · 19. *First Light*

**Horde.** Endless waves that grow in size and mix. Every cleared wave opens a supply shop where
credits earned from kills buy weapon damage, max health, movement speed and stamina.

**Sandbox.** Spawn walkers, runners, brutes or a mutant on demand, with god mode, infinite ammo,
slow motion, healing, horde clear and a tactical nuke. The toolbar is at the top of the screen.

## Survival systems

**Health and armor.** Health regenerates slowly only through bandages, medkits and the horde shop.
Armor plates absorb 60% of every hit until they are chewed through, so the second bar under your
health is worth keeping full.

**Infection.** Every bite adds infection — 9–16 points from a walker or runner, 16–26 from a brute.
Past 45% the infection bar pulses red and the screen starts to haze. At 100% you turn: the run
ends on a "you are one of them" screen with your kills, score and the wave you reached.

**Inventory.** Six slots, stacked per item. Crates glow on the street; stand on one and press `E`,
or open `Tab` and click the item you want to use. Antibiotics (−45% infection) are the only cure.

| Item | Effect |
| --- | --- |
| Bandage | +28 health |
| Medkit | +65 health |
| Antibiotics | −45% infection |
| Ammo box | Refills 75% of reserve ammo for every weapon |
| Armor plate | +60 armor |
| Adrenaline | +40% movement speed for 12 s |

**ROOK.** Your partner follows you everywhere, keeps a rifle on the nearest zombie and calls out
when she is hit. She has her own health and infection bars in the panel on the left; she can be
bitten, she can turn hostile, and past 14 m she stops chasing the horde and catches up with you.
If she turns, she has to be put down — she is a valid target for your guns.

## Enemies

| Enemy | Notes |
| --- | --- |
| Walker | Slow, tough, comes in numbers |
| Runner | Fast, fragile, flanks |
| Brute | Heavy hitter, soaks damage |
| Mutant | Boss — appears in later waves and later seasons |

Shots are hitscan with per-weapon spread, falloff, recoil, headshot multipliers, limb damage,
penetration on the rifle and shotgun pellets. Zombies react to hits, stagger, bleed, and leave
blood pools.

## Project layout

```
index.html          UI shell, screens and HUD
css/style.css       all styling
js/audio.js         WebAudio synth (gunshots, groans, music drones, stingers)
js/effects.js       particles, blood, muzzle flashes, decals, tracers
js/world.js         procedural town, lighting, fog, rain, beacons, collision
js/weapons.js       weapon definitions, viewmodels, hitscan, recoil, reload
js/zombies.js       zombie types, animation, AI, damage and death
js/player.js        movement, stamina, camera, flashlight, damage, armor, infection
js/inventory.js     item catalogue, six-slot inventory, ground crates, pickups
js/teammate.js      ROOK: model, follow AI, rifle, bites, turning hostile
js/ui.js            screens, HUD updates, shop, season select, settings
js/modes.js         story seasons, wave director, shop economy, sandbox tools
js/touch.js         touch layer: virtual stick, drag-look, on-screen buttons
js/game.js          engine bootstrap, input, game loop, mode transitions
vendor/three.min.js Three.js r128 (MIT)
```

Built with Three.js. All game code is original.
