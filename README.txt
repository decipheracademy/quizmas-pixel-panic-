PIXEL PANIC (LEVELS)
Quizmas Season 3 · Game Hub · Graphic Design Track, Game 2

WHAT IS IN THIS FOLDER
  index.html        The game (open this page to play)
  dashboard/        Staff scores dashboard (password protected; shows every Quizmas game)
  js/config.js      Settings: score sheet link, Pixel the elf on/off
  js/bands.js       Difficulty and times for each level
  css/, js/, fonts/, vendor/   Game files (do not rename)

PUT IT ONLINE (GITHUB + NETLIFY)
  1. Create an empty GitHub repository named quizmas-pixel-panic-levels.
  2. Upload everything INSIDE this folder (not the folder itself).
  3. In Netlify: Add new site > Import an existing project > GitHub > pick the repository.
     Leave the build command and publish directory empty, then Deploy.
  The original game keeps its own link; this levels edition gets a new one.

LEVELS (the student picks their class on the entry screen)
  Starter   Basic 1-3   simplest words, fewest choices, most time, gentle marking
  Explorer  Basic 4-6   a little more to do, some hints, guided controls
  Designer  JSS 1-3     the original game
  Pro       SS 1-3      subtle problems, more choices, less time, no hints or meters, strict marking
  Within a band, the older class gets slightly less time (100%, 92%, 85%).
  All the difficulty settings are in js/bands.js.
  Every level is still marked out of 100. The class and level are saved with each score.

WHAT CHANGES BY LEVEL
  Fonts:     Starter chooses from 3 heading and 2 body fonts; Pro from all, with stricter marking text.
  Hierarchy: Starter uses Small / Medium / Big buttons; Pro must hit a strict type scale.
  Colours:   Starter 2 palettes, Explorer 3, Designer 4, Pro 6 (two extra, one looks nice but fails)
             with no readability meter and stricter contrast marking (7:1 for full points).
  Poster:    younger classes get a shorter tray with fewer wrong pictures; Pro is marked strictly.

CONNECT THE SCORE SHEET
  Already done: js/config.js contains the same score-sheet link as the other Quizmas games.
  Scores land in the "Scores" tab with the class and level in the Breakdown and Details columns.

GAME RULES
  A random design brief (School Science Fair, Christmas Bake Sale or Coding Club Showcase), then:
    1. Choose Your Fonts     20 pts  heading font suits the brief (12) + readable body font (8)
    2. Text Hierarchy        20 pts  order (8) + heading clearly biggest (4) + subheading > body (4) + body readable (4)
    3. Colour Match          20 pts  measured readability (12) + suits the mood (8)
    4. Complete the Poster   40 pts  relevant images and icons (20) + arrangement and readability (20)
  Times depend on the level: Starter 70/100/60/180 s, Explorer 55/90/55/150 s,
  Designer 45/75/45/120 s, Pro 35/60/35/100 s.
  Total 100. Every round counts (latest score on the scoreboard).

TESTING SWITCHES (for staff only)
  index.html?b=0, ?b=1, ?b=2   force a brief (Science Fair, Bake Sale, Coding Club)
  index.html?fast=1            4-second challenges, for quickly checking the flow

CREDITS
  Three.js (MIT), GSAP (GreenSock standard no-charge licence), SheetJS (Apache 2.0).
  Fonts (SIL Open Font Licence): Baloo 2, Nunito, Press Start 2P, Playfair Display, Poppins, Bungee,
  Pacifico, Creepster, Merriweather. Mountains of Christmas (Apache 2.0).
  Pixel the elf, the snow globe, illustrations, icons, sounds and music are original to this game.

SCOREBOARD AND CLASS (version 3)
- Students type their name and pick their class. There is no Quizmas ID.
- A student is "name + class", and the scoreboard shows each student's latest score.
- The results screen has a 🏆 Scoreboard button. It shows every position, with medals and badges.
- Projector view: open <your game link>/scoreboard/ on the big screen.
  It goes full screen, shows the top 3 on a podium and refreshes every 30 seconds.
- Staff dashboard (<your game link>/dashboard/, password from Code.gs) has switches:
  - hide or show each scoreboard;
  - reveal each Total (starts on "Results coming soon…").
- Needs Code.gs version 3 in the score sheet. See the setup guide.
