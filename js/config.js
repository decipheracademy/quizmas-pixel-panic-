// Pixel Panic settings. Change these without touching the game code.
window.PP_CONFIG = {
  // Paste the SAME Google Apps Script web-app URL used for Design Rescue here.
  // While empty, scores are kept safely on the device and sent later.
  SHEETS_URL: "https://script.google.com/macros/s/AKfycbzxAbynK-IJnqTZnjvMTBGATtzqUDDBsUL1kxRjUNJGn_zTyS02vBRsnm8DaHUpS7DC/exec",
  GAME_ID: "pixel-panic-levels",
  GAME_NAME: "Pixel Panic (Levels)",
  BOARD: "graphics", // which scoreboard this game belongs to
  // Challenge times and difficulty for each class are set in js/bands.js.
  // Set to false to remove Pixel the elf's lines (the game still works).
  SHOW_ELF: true,
  // Minimum time the loading screen stays up, so it never just flashes.
  LOADER_MIN_MS: 2600,
};
// Shared modules read the settings from this name.
window.DR_CONFIG = window.PP_CONFIG;
