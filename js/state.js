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
    communist_counter: 0,

    // Every prologue pick: { scene_id: the number the player saw (1, 2, 3…) }.
    prologue_choices: {},

    // The prologue's values (guide/prologue-scenes.md). Stored, not read by
    // anything yet: the owner will give them a purpose later.
    negotiation: 0,                  // "leader’s Faction and Party negotiations"
    economics: 0,                    // "leader’s economics"
    international_relations: 0,      // "leader’s international relations"
    popular_opinion: 0,              // "leader’s popular opinion"
    communist_tolerance: 0,          // "communist faction tolerance"
    cps_relations: 0,                // "CPS relations when formed" (the party doesn't exist yet)
    usp_relations: 0,                // "USP relations"
    liberal_dissent: 0,              // "Liberal faction dissent"
    social_democrat_dissent: 0,      // "Social Democrat faction dissent"
    bear_trap_tolerance: 0,          // "Operation Bear Trap tolerance"
    bludish_opinion: 0,              // "Bludish Opinion"
    bludish_voters_independents: 0,  // "Bludish Voters from Independents" (+5% is stored as 5)

    // The prologue's flags (1 = set by a choice, so later text can read them).
    spirit_richter: 0,               // "PFJP leader" is Richter
    spirit_suheil: 0,                // "PFJP leader" is Suheil
    spirit_stahler: 0,               // Denis Stahler was picked (the easter egg)
    degree_law: 0,                   // "If Law"
    degree_business: 0,              // "If Business"
    degree_history: 0,               // "If History"
    society_human_rights: 0,         // "If Human rights group was chosen"
    faction_cooperated: 0,           // "If option 1 was chosen in the rise of the Communist Faction"
    faction_ignored: 0               // "If option 2 was chosen in the rise of the Communist Faction"
  };
}
var Q = startingState();

// Used as the prefix for every localStorage key.
// Based on base game: out/html/game.js → TITLE
var GAME_TITLE = 'Sordish Democracy';
