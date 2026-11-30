// Global game state.
// Based on base game: Dendry "qualities" (dendryUI.dendryEngine.state.qualities),
// which the .dry scenes call Q. Every game value lives in this one object and
// save files store it. It stays empty until the game itself is built
// (starting values will come from the equivalent of root.scene.dry → @start).
var Q = {};

// Used as the prefix for every localStorage key.
// Based on base game: out/html/game.js → TITLE
var GAME_TITLE = 'Sordish Democracy';
