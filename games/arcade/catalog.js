/* Arcade 100 catalogue: 100 original RED ARK GAMES titles, each a config for one
   of the engines in engines.js. No external assets, no network calls. */
var CATALOG=[
{
"s": "wall-breaker",
"n": "Wall Breaker",
"e": "paddle",
"c": {
"cols": 7,
"rows": 3,
"speed": 200,
"lives": 3,
"levels": 2
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Drag or use left/right to move the paddle. Clear every brick without losing three balls."
},
{
"s": "neon-bricks",
"n": "Neon Bricks",
"e": "paddle",
"c": {
"cols": 8,
"rows": 4,
"speed": 218,
"lives": 3,
"levels": 2
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Drag or use left/right to move the paddle. Clear every brick without losing three balls."
},
{
"s": "ice-blocks",
"n": "Ice Blocks",
"e": "paddle",
"c": {
"cols": 9,
"rows": 3,
"speed": 236,
"lives": 3,
"levels": 2
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Drag or use left/right to move the paddle. Clear every brick without losing three balls."
},
{
"s": "sunset-smash",
"n": "Sunset Smash",
"e": "paddle",
"c": {
"cols": 7,
"rows": 4,
"speed": 254,
"lives": 3,
"levels": 3
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Drag or use left/right to move the paddle. Clear every brick without losing three balls."
},
{
"s": "pixel-wall",
"n": "Pixel Wall",
"e": "paddle",
"c": {
"cols": 8,
"rows": 3,
"speed": 272,
"lives": 3,
"levels": 3
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Drag or use left/right to move the paddle. Clear every brick without losing three balls."
},
{
"s": "comet-bricks",
"n": "Comet Bricks",
"e": "paddle",
"c": {
"cols": 9,
"rows": 4,
"speed": 290,
"lives": 3,
"levels": 3
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Drag or use left/right to move the paddle. Clear every brick without losing three balls."
},
{
"s": "neon-serpent",
"n": "Neon Serpent",
"e": "snake",
"c": {
"speed": 5.6,
"ramp": true
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Steer with the arrow keys or WASD. Eat the dots, avoid your own tail and the walls."
},
{
"s": "garden-worm",
"n": "Garden Worm",
"e": "snake",
"c": {
"speed": 6.1499999999999995,
"ramp": true
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Steer with the arrow keys or WASD. Eat the dots, avoid your own tail and the walls."
},
{
"s": "grid-snake",
"n": "Grid Snake",
"e": "snake",
"c": {
"speed": 6.699999999999999,
"ramp": true
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Steer with the arrow keys or WASD. Eat the dots, avoid your own tail and the walls."
},
{
"s": "tail-chase",
"n": "Tail Chase",
"e": "snake",
"c": {
"speed": 7.25,
"ramp": true
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Steer with the arrow keys or WASD. Eat the dots, avoid your own tail and the walls."
},
{
"s": "byte-snake",
"n": "Byte Snake",
"e": "snake",
"c": {
"speed": 7.8,
"ramp": true
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Steer with the arrow keys or WASD. Eat the dots, avoid your own tail and the walls."
},
{
"s": "sky-flap",
"n": "Sky Flap",
"e": "flap",
"c": {
"gravity": 820,
"impulse": -300,
"speed": 150,
"gap": 112,
"spacing": 210
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Tap, click or press space to flap. Thread every gap in the pipe wall."
},
{
"s": "cave-glide",
"n": "Cave Glide",
"e": "flap",
"c": {
"gravity": 860,
"impulse": -306,
"speed": 158,
"gap": 108,
"spacing": 210
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Tap, click or press space to flap. Thread every gap in the pipe wall."
},
{
"s": "jet-hop",
"n": "Jet Hop",
"e": "flap",
"c": {
"gravity": 900,
"impulse": -312,
"speed": 166,
"gap": 104,
"spacing": 210
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Tap, click or press space to flap. Thread every gap in the pipe wall."
},
{
"s": "feather-fall",
"n": "Feather Fall",
"e": "flap",
"c": {
"gravity": 940,
"impulse": -318,
"speed": 174,
"gap": 100,
"spacing": 210
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Tap, click or press space to flap. Thread every gap in the pipe wall."
},
{
"s": "pipe-dash",
"n": "Pipe Dash",
"e": "flap",
"c": {
"gravity": 980,
"impulse": -324,
"speed": 182,
"gap": 96,
"spacing": 210
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Tap, click or press space to flap. Thread every gap in the pipe wall."
},
{
"s": "wing-it",
"n": "Wing It",
"e": "flap",
"c": {
"gravity": 1020,
"impulse": -330,
"speed": 190,
"gap": 92,
"spacing": 210
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Tap, click or press space to flap. Thread every gap in the pipe wall."
},
{
"s": "rooftop-run",
"n": "Rooftop Run",
"e": "runner",
"c": {
"speed": 215,
"gravity": 1650
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Press space or up to jump. Clear the obstacles and grab the coins."
},
{
"s": "desert-dash",
"n": "Desert Dash",
"e": "runner",
"c": {
"speed": 231,
"gravity": 1650
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Press space or up to jump. Clear the obstacles and grab the coins."
},
{
"s": "lava-leap",
"n": "Lava Leap",
"e": "runner",
"c": {
"speed": 247,
"gravity": 1650
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Press space or up to jump. Clear the obstacles and grab the coins."
},
{
"s": "metro-sprint",
"n": "Metro Sprint",
"e": "runner",
"c": {
"speed": 263,
"gravity": 1650
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Press space or up to jump. Clear the obstacles and grab the coins."
},
{
"s": "cliff-runner",
"n": "Cliff Runner",
"e": "runner",
"c": {
"speed": 279,
"gravity": 1650
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Press space or up to jump. Clear the obstacles and grab the coins."
},
{
"s": "night-run",
"n": "Night Run",
"e": "runner",
"c": {
"speed": 295,
"gravity": 1650
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Press space or up to jump. Clear the obstacles and grab the coins."
},
{
"s": "star-patrol",
"n": "Star Patrol",
"e": "shooter",
"c": {
"lives": 3,
"rate": 0.2,
"spawn": 0.9,
"foeSpeed": 64,
"tank": false
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Slide left and right, fire automatically. Do not let three ships past you."
},
{
"s": "void-gunner",
"n": "Void Gunner",
"e": "shooter",
"c": {
"lives": 3,
"rate": 0.188,
"spawn": 0.85,
"foeSpeed": 72,
"tank": false
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Slide left and right, fire automatically. Do not let three ships past you."
},
{
"s": "asteroid-ace",
"n": "Asteroid Ace",
"e": "shooter",
"c": {
"lives": 3,
"rate": 0.17600000000000002,
"spawn": 0.8,
"foeSpeed": 80,
"tank": false
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Slide left and right, fire automatically. Do not let three ships past you."
},
{
"s": "deep-space",
"n": "Deep Space",
"e": "shooter",
"c": {
"lives": 3,
"rate": 0.164,
"spawn": 0.75,
"foeSpeed": 88,
"tank": true
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Slide left and right, fire automatically. Do not let three ships past you."
},
{
"s": "laser-line",
"n": "Laser Line",
"e": "shooter",
"c": {
"lives": 3,
"rate": 0.15200000000000002,
"spawn": 0.7,
"foeSpeed": 96,
"tank": true
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Slide left and right, fire automatically. Do not let three ships past you."
},
{
"s": "orbital",
"n": "Orbital",
"e": "shooter",
"c": {
"lives": 3,
"rate": 0.14,
"spawn": 0.65,
"foeSpeed": 104,
"tank": true
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Slide left and right, fire automatically. Do not let three ships past you."
},
{
"s": "rock-drift",
"n": "Rock Drift",
"e": "rocks",
"c": {
"count": 3,
"lives": 3,
"endless": false
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Left/right turns the ship, up or space thrusts and fires. Clear the field."
},
{
"s": "belt-blaster",
"n": "Belt Blaster",
"e": "rocks",
"c": {
"count": 3,
"lives": 3,
"endless": false
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Left/right turns the ship, up or space thrusts and fires. Clear the field."
},
{
"s": "meteor-run",
"n": "Meteor Run",
"e": "rocks",
"c": {
"count": 4,
"lives": 3,
"endless": false
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Left/right turns the ship, up or space thrusts and fires. Clear the field."
},
{
"s": "space-junk",
"n": "Space Junk",
"e": "rocks",
"c": {
"count": 4,
"lives": 3,
"endless": false
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Left/right turns the ship, up or space thrusts and fires. Clear the field."
},
{
"s": "comet-hunter",
"n": "Comet Hunter",
"e": "rocks",
"c": {
"count": 5,
"lives": 3,
"endless": true
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Left/right turns the ship, up or space thrusts and fires. Clear the field."
},
{
"s": "debris-field",
"n": "Debris Field",
"e": "rocks",
"c": {
"count": 5,
"lives": 3,
"endless": true
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Left/right turns the ship, up or space thrusts and fires. Clear the field."
},
{
"s": "paddle-duel",
"n": "Paddle Duel",
"e": "pong",
"c": {
"ph": 78,
"speed": 190,
"target": 5,
"ai": 1.5
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Move with up/down, the mouse or your finger. First to the target score takes the set."
},
{
"s": "wall-ball",
"n": "Wall Ball",
"e": "pong",
"c": {
"ph": 73,
"speed": 212,
"target": 6,
"ai": 1.95
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Move with up/down, the mouse or your finger. First to the target score takes the set."
},
{
"s": "court-clash",
"n": "Court Clash",
"e": "pong",
"c": {
"ph": 68,
"speed": 234,
"target": 7,
"ai": 2.4
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Move with up/down, the mouse or your finger. First to the target score takes the set."
},
{
"s": "bounce-rally",
"n": "Bounce Rally",
"e": "pong",
"c": {
"ph": 63,
"speed": 256,
"target": 5,
"ai": 2.85
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Move with up/down, the mouse or your finger. First to the target score takes the set."
},
{
"s": "net-runner",
"n": "Net Runner",
"e": "pong",
"c": {
"ph": 58,
"speed": 278,
"target": 6,
"ai": 3.3
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Move with up/down, the mouse or your finger. First to the target score takes the set."
},
{
"s": "falling-blocks",
"n": "Falling Blocks",
"e": "blocks",
"c": {
"cols": 10,
"speed": 0.9,
"lines": 6
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Left/right moves, up or tap rotates, down drops faster. Clear lines before the stack tops out."
},
{
"s": "block-rain",
"n": "Block Rain",
"e": "blocks",
"c": {
"cols": 10,
"speed": 1.08,
"lines": 8
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Left/right moves, up or tap rotates, down drops faster. Clear lines before the stack tops out."
},
{
"s": "quad-blocks",
"n": "Quad Blocks",
"e": "blocks",
"c": {
"cols": 10,
"speed": 1.26,
"lines": 10
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Left/right moves, up or tap rotates, down drops faster. Clear lines before the stack tops out."
},
{
"s": "line-clear",
"n": "Line Clear",
"e": "blocks",
"c": {
"cols": 10,
"speed": 1.44,
"lines": 12
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Left/right moves, up or tap rotates, down drops faster. Clear lines before the stack tops out."
},
{
"s": "gravity-blocks",
"n": "Gravity Blocks",
"e": "blocks",
"c": {
"cols": 10,
"speed": 1.62,
"lines": 14
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Left/right moves, up or tap rotates, down drops faster. Clear lines before the stack tops out."
},
{
"s": "block-well",
"n": "Block Well",
"e": "blocks",
"c": {
"cols": 10,
"speed": 1.7999999999999998,
"lines": 16
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Left/right moves, up or tap rotates, down drops faster. Clear lines before the stack tops out."
},
{
"s": "number-merge",
"n": "Number Merge",
"e": "merge",
"c": {
"size": 4,
"target": 128
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Swipe or use the arrow keys to slide the tiles. Join matching numbers to reach the target tile."
},
{
"s": "double-up",
"n": "Double Up",
"e": "merge",
"c": {
"size": 4,
"target": 256
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Swipe or use the arrow keys to slide the tiles. Join matching numbers to reach the target tile."
},
{
"s": "tile-fusion",
"n": "Tile Fusion",
"e": "merge",
"c": {
"size": 4,
"target": 512
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Swipe or use the arrow keys to slide the tiles. Join matching numbers to reach the target tile."
},
{
"s": "power-of-two",
"n": "Power of Two",
"e": "merge",
"c": {
"size": 5,
"target": 1024
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Swipe or use the arrow keys to slide the tiles. Join matching numbers to reach the target tile."
},
{
"s": "merge-grid",
"n": "Merge Grid",
"e": "merge",
"c": {
"size": 5,
"target": 128
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Swipe or use the arrow keys to slide the tiles. Join matching numbers to reach the target tile."
},
{
"s": "combine",
"n": "Combine",
"e": "merge",
"c": {
"size": 5,
"target": 256
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Swipe or use the arrow keys to slide the tiles. Join matching numbers to reach the target tile."
},
{
"s": "mine-grid",
"n": "Mine Grid",
"e": "mines",
"c": {
"w": 8,
"h": 8,
"mines": 8
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Tap to open a square, hold shift (or the B pad) to flag. Clear every safe square."
},
{
"s": "field-sweep",
"n": "Field Sweep",
"e": "mines",
"c": {
"w": 9,
"h": 9,
"mines": 10
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Tap to open a square, hold shift (or the B pad) to flag. Clear every safe square."
},
{
"s": "bomb-map",
"n": "Bomb Map",
"e": "mines",
"c": {
"w": 10,
"h": 10,
"mines": 12
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Tap to open a square, hold shift (or the B pad) to flag. Clear every safe square."
},
{
"s": "safe-path",
"n": "Safe Path",
"e": "mines",
"c": {
"w": 8,
"h": 8,
"mines": 14
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Tap to open a square, hold shift (or the B pad) to flag. Clear every safe square."
},
{
"s": "minefield",
"n": "Minefield",
"e": "mines",
"c": {
"w": 9,
"h": 9,
"mines": 16
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Tap to open a square, hold shift (or the B pad) to flag. Clear every safe square."
},
{
"s": "flag-finder",
"n": "Flag Finder",
"e": "mines",
"c": {
"w": 10,
"h": 10,
"mines": 18
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Tap to open a square, hold shift (or the B pad) to flag. Clear every safe square."
},
{
"s": "memory-pairs",
"n": "Memory Pairs",
"e": "memory",
"c": {
"pairs": 6
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Tap two cards to find a matching pair. Clear the board in as few moves as you can."
},
{
"s": "match-cards",
"n": "Match Cards",
"e": "memory",
"c": {
"pairs": 7
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Tap two cards to find a matching pair. Clear the board in as few moves as you can."
},
{
"s": "twin-flip",
"n": "Twin Flip",
"e": "memory",
"c": {
"pairs": 8
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Tap two cards to find a matching pair. Clear the board in as few moves as you can."
},
{
"s": "pair-hunt",
"n": "Pair Hunt",
"e": "memory",
"c": {
"pairs": 9
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Tap two cards to find a matching pair. Clear the board in as few moves as you can."
},
{
"s": "card-match",
"n": "Card Match",
"e": "memory",
"c": {
"pairs": 10
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Tap two cards to find a matching pair. Clear the board in as few moves as you can."
},
{
"s": "recall",
"n": "Recall",
"e": "memory",
"c": {
"pairs": 11
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Tap two cards to find a matching pair. Clear the board in as few moves as you can."
},
{
"s": "sequence-pads",
"n": "Sequence Pads",
"e": "simon",
"c": {
"goal": 4
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Watch the pads light up, then tap them back in the same order. The sequence grows each round."
},
{
"s": "echo-pads",
"n": "Echo Pads",
"e": "simon",
"c": {
"goal": 5
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Watch the pads light up, then tap them back in the same order. The sequence grows each round."
},
{
"s": "repeat-me",
"n": "Repeat Me",
"e": "simon",
"c": {
"goal": 6
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Watch the pads light up, then tap them back in the same order. The sequence grows each round."
},
{
"s": "color-echo",
"n": "Color Echo",
"e": "simon",
"c": {
"goal": 7
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Watch the pads light up, then tap them back in the same order. The sequence grows each round."
},
{
"s": "pad-memory",
"n": "Pad Memory",
"e": "simon",
"c": {
"goal": 8
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Watch the pads light up, then tap them back in the same order. The sequence grows each round."
},
{
"s": "mole-tap",
"n": "Mole Tap",
"e": "whack",
"c": {
"time": 24,
"up": 1.15,
"rate": 0.85
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Tap the mole before it ducks away. Misses cost you time."
},
{
"s": "whack-grid",
"n": "Whack Grid",
"e": "whack",
"c": {
"time": 27,
"up": 1.0699999999999998,
"rate": 0.7999999999999999
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Tap the mole before it ducks away. Misses cost you time."
},
{
"s": "pop-pests",
"n": "Pop Pests",
"e": "whack",
"c": {
"time": 30,
"up": 0.9899999999999999,
"rate": 0.75
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Tap the mole before it ducks away. Misses cost you time."
},
{
"s": "bug-bash",
"n": "Bug Bash",
"e": "whack",
"c": {
"time": 33,
"up": 0.9099999999999999,
"rate": 0.7
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Tap the mole before it ducks away. Misses cost you time."
},
{
"s": "quick-tap",
"n": "Quick Tap",
"e": "whack",
"c": {
"time": 36,
"up": 0.8299999999999998,
"rate": 0.6499999999999999
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Tap the mole before it ducks away. Misses cost you time."
},
{
"s": "maze-runner",
"n": "Maze Runner",
"e": "maze",
"c": {
"size": 7,
"keys": 2,
"time": 50
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Arrow keys or WASD move you. Collect every key, then reach the exit before the clock runs out."
},
{
"s": "labyrinth",
"n": "Labyrinth",
"e": "maze",
"c": {
"size": 8,
"keys": 3,
"time": 47
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Arrow keys or WASD move you. Collect every key, then reach the exit before the clock runs out."
},
{
"s": "key-maze",
"n": "Key Maze",
"e": "maze",
"c": {
"size": 9,
"keys": 4,
"time": 44
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Arrow keys or WASD move you. Collect every key, then reach the exit before the clock runs out."
},
{
"s": "wall-walker",
"n": "Wall Walker",
"e": "maze",
"c": {
"size": 10,
"keys": 2,
"time": 41
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Arrow keys or WASD move you. Collect every key, then reach the exit before the clock runs out."
},
{
"s": "lost-halls",
"n": "Lost Halls",
"e": "maze",
"c": {
"size": 11,
"keys": 3,
"time": 38
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Arrow keys or WASD move you. Collect every key, then reach the exit before the clock runs out."
},
{
"s": "maze-dash",
"n": "Maze Dash",
"e": "maze",
"c": {
"size": 12,
"keys": 4,
"time": 35
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Arrow keys or WASD move you. Collect every key, then reach the exit before the clock runs out."
},
{
"s": "tower-stack",
"n": "Tower Stack",
"e": "stack",
"c": {
"speed": 190,
"target": 10
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Tap or press space to drop the sliding block. Line it up to keep the tower alive."
},
{
"s": "sky-stacker",
"n": "Sky Stacker",
"e": "stack",
"c": {
"speed": 216,
"target": 13
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Tap or press space to drop the sliding block. Line it up to keep the tower alive."
},
{
"s": "block-tower",
"n": "Block Tower",
"e": "stack",
"c": {
"speed": 242,
"target": 16
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Tap or press space to drop the sliding block. Line it up to keep the tower alive."
},
{
"s": "stack-up",
"n": "Stack Up",
"e": "stack",
"c": {
"speed": 268,
"target": 19
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Tap or press space to drop the sliding block. Line it up to keep the tower alive."
},
{
"s": "tower-build",
"n": "Tower Build",
"e": "stack",
"c": {
"speed": 294,
"target": 22
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Tap or press space to drop the sliding block. Line it up to keep the tower alive."
},
{
"s": "dodge-rain",
"n": "Dodge Rain",
"e": "dodge",
"c": {
"time": 20,
"speed": 105,
"rate": 0.46
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Slide left and right, or drag. Stay alive until the timer runs out."
},
{
"s": "meteor-dodge",
"n": "Meteor Dodge",
"e": "dodge",
"c": {
"time": 23,
"speed": 119,
"rate": 0.43000000000000005
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Slide left and right, or drag. Stay alive until the timer runs out."
},
{
"s": "falling-sky",
"n": "Falling Sky",
"e": "dodge",
"c": {
"time": 26,
"speed": 133,
"rate": 0.4
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Slide left and right, or drag. Stay alive until the timer runs out."
},
{
"s": "hazard-hop",
"n": "Hazard Hop",
"e": "dodge",
"c": {
"time": 29,
"speed": 147,
"rate": 0.37
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Slide left and right, or drag. Stay alive until the timer runs out."
},
{
"s": "drop-zone",
"n": "Drop Zone",
"e": "dodge",
"c": {
"time": 32,
"speed": 161,
"rate": 0.34
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Slide left and right, or drag. Stay alive until the timer runs out."
},
{
"s": "catch-basket",
"n": "Catch Basket",
"e": "catch",
"c": {
"time": 26,
"speed": 135,
"rate": 0.6,
"lives": 3
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Slide the basket under the falling fruit. Dodge the red bombs and keep three drops."
},
{
"s": "fruit-fall",
"n": "Fruit Fall",
"e": "catch",
"c": {
"time": 29,
"speed": 149,
"rate": 0.5599999999999999,
"lives": 3
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Slide the basket under the falling fruit. Dodge the red bombs and keep three drops."
},
{
"s": "egg-catch",
"n": "Egg Catch",
"e": "catch",
"c": {
"time": 32,
"speed": 163,
"rate": 0.52,
"lives": 3
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Slide the basket under the falling fruit. Dodge the red bombs and keep three drops."
},
{
"s": "basket-rush",
"n": "Basket Rush",
"e": "catch",
"c": {
"time": 35,
"speed": 177,
"rate": 0.48,
"lives": 3
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Slide the basket under the falling fruit. Dodge the red bombs and keep three drops."
},
{
"s": "harvest",
"n": "Harvest",
"e": "catch",
"c": {
"time": 38,
"speed": 191,
"rate": 0.43999999999999995,
"lives": 3
},
"p": {
"a": "#facc15",
"b": "#4ade80",
"c": "#f472b6",
"d": "#60a5fa"
},
"h": "Slide the basket under the falling fruit. Dodge the red bombs and keep three drops."
},
{
"s": "lights-out",
"n": "Lights Out",
"e": "lights",
"c": {
"size": 3
},
"p": {
"a": "#ffb02e",
"b": "#5ad1ff",
"c": "#ff4d5e",
"d": "#8bff9c"
},
"h": "Tap a square to flip it and its four neighbours. Switch every light off."
},
{
"s": "switch-grid",
"n": "Switch Grid",
"e": "lights",
"c": {
"size": 4
},
"p": {
"a": "#ff7ab6",
"b": "#7c9cff",
"c": "#ffd166",
"d": "#5ce1e6"
},
"h": "Tap a square to flip it and its four neighbours. Switch every light off."
},
{
"s": "dark-room",
"n": "Dark Room",
"e": "lights",
"c": {
"size": 5
},
"p": {
"a": "#9dff5a",
"b": "#ffd166",
"c": "#ff6b6b",
"d": "#6bcbff"
},
"h": "Tap a square to flip it and its four neighbours. Switch every light off."
},
{
"s": "lamp-logic",
"n": "Lamp Logic",
"e": "lights",
"c": {
"size": 3
},
"p": {
"a": "#c084fc",
"b": "#38bdf8",
"c": "#fb7185",
"d": "#facc15"
},
"h": "Tap a square to flip it and its four neighbours. Switch every light off."
},
{
"s": "blackout",
"n": "Blackout",
"e": "lights",
"c": {
"size": 4
},
"p": {
"a": "#f97316",
"b": "#22d3ee",
"c": "#e879f9",
"d": "#a3e635"
},
"h": "Tap a square to flip it and its four neighbours. Switch every light off."
}
];
var ENGINE_LABELS={"paddle": "Brick breaker", "snake": "Snake", "flap": "Flap", "runner": "Runner", "shooter": "Shooter", "rocks": "Asteroids", "pong": "Paddle duel", "blocks": "Falling blocks", "merge": "Merge tiles", "mines": "Mine grid", "memory": "Memory pairs", "simon": "Sequence pads", "whack": "Tap the mole", "maze": "Maze", "stack": "Tower stack", "dodge": "Dodge rain", "catch": "Catch basket", "lights": "Lights out"};
