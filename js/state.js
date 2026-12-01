// Global game state.
// Based on base game: Dendry "qualities" (dendryUI.dendryEngine.state.qualities),
// which the .dry scenes call Q. Every game value lives in this one object and
// save files store it. For now it only holds the prologue's position; the
// game's starting values will come from the equivalent of root.scene.dry → @start.
function startingState() {
  return {
    // Where the player is in the prologue (js/prologue.js): the current scene's
    // id, and the timeline so far as a list of { year, title }.
    prologue_scene: null,
    prologue_timeline: [],
    // How many times Denis Stahler has been picked (the owner's easter egg).
    communist_counter: 0
  };
}
var Q = startingState();

// Used as the prefix for every localStorage key.
// Based on base game: out/html/game.js → TITLE
var GAME_TITLE = 'Sordish Democracy';
