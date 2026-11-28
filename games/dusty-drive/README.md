# Dusty Drive

A first-person desert survival driving game about building a car by hand: grab parts off the sand, weld them onto a rusted chassis, pour the fluids, then drive the long road until something breaks.

Everything is generated in code — the terrain, the textures, the car, the audio. No asset files.

## Run it

```bash
npm install
npm run dev        # esbuild dev server on http://localhost:8080
```

Or build once and serve the folder with any static server:

```bash
npm run build      # writes dist/game.js
python3 -m http.server 8000
# open http://localhost:8000
```

`index.html` loads `dist/game.js`, so the page needs to be served over http (opening the file directly blocks nothing, but a local server is the supported path).

## Controls

| Key / input | Action |
| --- | --- |
| `W A S D` | Walk / drive (steer) |
| `Shift` | Sprint |
| Mouse | Look, and aim the grab |
| Left click (hold) | Weld a placed part / drink / eat / pour |
| Right click (hold) | Cut a weld, freeing the part into your hands |
| `E` | Grab, place, drop, enter/exit the car, interact |
| `T` | Point the dog: send him to the sand, to fetch a part, or at a walker |
| `C` | Dog in / out of the car |
| `R` | Rotate the held part (45°) |
| Wheel | Tilt the held part |
| `Q` | Toggle the welding torch |
| `F` | Open/close the nearest welded door, hood or trunk |
| `U` | Unstuck (teleport beside the car) |
| `K` | Restart the run |
| `M` | Mute |
| `Esc` | Pause |

## The dog

A dusty dog follows you out of the yard. Aim at him and press `E` to pet him, or hand him food. He barks at walkers, rides beside you once you weld a seat (he hops in when you get in, and out when you get out), and takes orders from the crosshair:

- `T` at sand or road — he lopes to a marker ring and waits there.
- `T` at a loose part — he fetches it in his jaws and drops it at your feet (light parts only; a wheel is fine, an engine is not).
- `T` at a walker — he runs it down, bites it and shakes it until it drops, then comes back.
- `T` at the dog himself — he heels.

While he is riding, press `C` (or get out) to let him down.

## The loop

1. **Scavenge.** Parts are scattered around the chassis, the camp and the wrecks down the road: 4 wheels, both doors, hood, trunk, engine, radiator, battery, seat, steering wheel, two headlights, plus fuel/oil/coolant cans, water and food.
2. **Assemble.** Carry a part near the chassis — a translucent ghost shows the mount it will snap to — press `E` to seat it, then hold left click with the torch out to weld it. Sparks, a flickering light, glowing seams and a progress ring run until the part fuses to the chassis.
3. **Weld for real.** An unwelded part adds no mass, no wheel grip and no function. Welding a wheel raises suspension stiffness and friction, welding the engine and battery makes the engine startable, welding both headlights gives you lights.
4. **Fill it.** Fuel, oil and coolant each have their own tank and gauge. Pour by holding a can and aiming at the car.
5. **Drive.** No wheels → no drive. No radiator or coolant → the block climbs past 112 °C and stalls. No fuel → the engine dies. No steering wheel → you go straight. Welded doors, hood and trunk open and close with `F`.
6. **Survive.** Hunger and thirst drain, distance is tracked from the start line, and the road runs 2.4 km into the dunes past wrecks, garages and a gas station where you can scavenge more.

## Physics notes

- Grabbing is a force-based spring toward a hold point in front of the camera, so heavy parts sag and swing; the held body ignores the player capsule to avoid jitter.
- The chassis is a dynamic body driven by a cannon-es `RaycastVehicle`. Braking is applied at the centre of mass (with a light wheel brake) because full wheel braking flips the truck.
- Loose parts that end up inside the chassis box are pushed out on `preStep`, and every free body's speed is capped on `postStep`; without those guards a deep penetration could launch the car into orbit.

## Layout

```
index.html        HUD, title/pause cards, styling
src/main.js       game loop, input, prompts, welding/pouring, survival
src/car.js        chassis, mount points, welding, panels, fluids, heat
src/vehicle.js    cannon-es vehicle setup and drive forces
src/world.js      desert, road, props, scavenge spots
src/player.js     first-person controller, camera feel, arms and torch
src/grab.js       spring grab/carry
src/parts.js      part definitions and meshes
src/hud.js        HUD updates
src/audio.js      synthesized engine, weld, liquid and metal SFX
tools/            headless Chromium test harnesses (dev only)
```

## Tests

The `tools/` folder holds puppeteer scripts that drive the real game in headless Chromium and assert on physics and HUD state, for example:

```bash
node tools/browsertest.mjs http://localhost:8080/index.html /tmp/shot.png "@tools/inpage-assemble.js"
```

`inpage-assemble.js` grabs, places and welds all 15 parts, pours fuel, drives, steers and brakes; `inpage-fails.js` checks overheating and fuel stalls; `inpage-functional.js` covers grab, toss, pour, cut, survival and pause.
