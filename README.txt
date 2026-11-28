RED ARK GAMES - GAME HUB

Open index.html (or games.html) to view the RED ARK GAMES library.
Fourteen games are included and open in the built-in player, no new tabs:

  Ascend             games/ascend-frozen-anomaly/index.html
  Lemon Off-Road     games/offroad-stunt-sandbox/index.html
  Gali Sandbox       games/gali-sandbox/index.html
  Dusty Drive        games/dusty-drive/index.html
  The Laughing House games/funhouse-night/dist/index.html
  Burger Rush        games/burger-rush/index.html
  Hog Jog            games/hogjog/index.html
  Back Alley Brawl   games/back-alley-brawl/index.html
  Dead Signal        games/dead-signal-3d-zombie-shooter/index.html
  Red Frontier       games/RED-FRONTIER/dist/index.html
  Skyline Slam       games/skyline-slam-play/skyline-slam/index.html
  Neon Vice          games/neon-vice/index.html
  Primal Valley      games/primal-valley/primal-valley/index.html
  Primeval Isle      games/primeval-isle/index.html

play.html?game=<id> is the player page: preview card, Play Game, in-page
iframe, Pause/Resume, Fullscreen, and Exit Game. Whole library cards are
clickable too. With no ?game= it opens Back Alley Brawl.

Fork Knife (NEON ARENA) is in games/FORK KNIFE but is not in the player:
it is a multiplayer game that needs its own Node server (server/index.js
and WebSocket), so it does not run as a static page. To host it, run
`npm install` then `npm start` inside games/FORK KNIFE and serve it there.

About, Privacy, and Contact pages are in the project root.

Admin access password: 39
Game/ad additions are stored in this browser's localStorage. They are not
automatically shared across devices or visitors without a server/database.
