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
    // 1 when the prologue was skipped with the Skip Prologue popup (js/skip.js).
    prologue_skipped: 0,

    // The prologue's values (guide/prologue-scenes.md). Stored, not read by
    // anything yet: the owner will give them a purpose later.
    negotiation: 0,                  // "leader’s Faction and Party negotiations"
    economics: 0,                    // "leader’s economics"
    international_relations: 0,      // "leader’s international relations"
    popular_opinion: 0,              // "leader’s popular opinion"
    communist_tolerance: 0,          // "communist faction tolerance"
    cps_relations: 0,                // "CPS relations when formed" (the party doesn't exist yet). When the CPS forms, its relation is its starting number (the owner hasn't given it) plus this (Round 24)
    usp_relations: 0,                // "USP relations"
    liberal_dissent: 0,              // "Liberal faction dissent"
    social_democrat_dissent: 0,      // "Social Democrat faction dissent"
    bear_trap_tolerance: 0,          // "Operation Bear Trap tolerance"
    wpb_relations: 0,                // the owner: replaces "Bludish Opinion" (+1 is +5 WPB relations, -1 is -10)

    // The prologue's flags (1 = set by a choice, so later text can read them).
    spirit_richter: 0,               // "PFJP leader" is Richter
    spirit_suheil: 0,                // "PFJP leader" is Suheil
    spirit_stahler: 0,               // Denis Stahler was picked (the easter egg)
    degree_law: 0,                   // "If Law"
    degree_business: 0,              // "If Business"
    degree_history: 0,               // "If History"
    society_human_rights: 0,         // "If Human rights group was chosen"
    faction_cooperated: 0,           // "If option 1 was chosen in the rise of the Communist Faction"
    faction_ignored: 0,              // "If option 2 was chosen in the rise of the Communist Faction"

    // ---- The first election (Round 11, guide/elections.md) ----
    // Based on base game: source/scenes/root.scene.dry → @start (date, timing,
    // classes, parties and the support grid).

    // Date and timing: "The game starts in November 1949"; "The first election
    // is due at once". time is months since the start.
    year: 1949,
    month: 11,
    time: 0,
    next_election_year: 1949,
    next_election_month: 11,
    next_election_time: 0,
    in_election: 0,
    n_elections: 0,
    election_records: [],            // one plain { year, month, votes, seats } per election

    // The election before the game (Round 13, guide/elections.md). The vote shares (%)
    // are the owner's; the WPB didn't stand, so it has no entry and shows "New".
    old_results: { vote_pct: { nfp: 6, usp: 39, pfjp: 37, wpb: 0, ind: 19 },
                   seats:    { nfp: 0, usp: 125, pfjp: 119, wpb: 0, ind: 6 } },   // PLACEHOLDER seats: worked out with the same seat rules, because the owner gave only the votes
    last_results: null,              // the election just held; set by finishElection (js/election.js)

    // The groups ("demographics") and parties. The party order is PLACEHOLDER.
    classes: ['rural', 'blue_collar', 'white_collar', 'business_owners', 'retired', 'bluds'],
    parties: ['pfjp', 'usp', 'nfp', 'wpb', 'ind'],   // PLACEHOLDER order; ind = independents
    // The hemicycle (left to right) and the side panel's GNA list (top to bottom) (the owner's order, Round 17).
    // The owner: PFJP sits between SWFP and SLP, and SLP between PFJP and ZVP.
    parliament_order: ['nsdaaap', 'nfp', 'usp', 'zvp', 'slp', 'pfjp', 'swfp', 'cps', 'bfp', 'wpb', 'ind'],

    // Each group's size (the owner's numbers; they add up to 100, and the formula divides by the total).
    rural: 21,
    blue_collar: 34,
    white_collar: 16,
    business_owners: 6,
    retired: 14,
    bluds: 9,

    // The support grid, Q[group + '_' + party] (the owner's numbers; each group adds up to 100).
    rural_nfp: 18.3,  rural_usp: 42.1,  rural_pfjp: 15.1,  rural_wpb: 1,  rural_ind: 23.5,
    blue_collar_nfp: 7.4,  blue_collar_usp: 27.4,  blue_collar_pfjp: 42.1,  blue_collar_wpb: 0.6,  blue_collar_ind: 22.5,
    white_collar_nfp: 5,  white_collar_usp: 29.2,  white_collar_pfjp: 43.3,  white_collar_wpb: 0,  white_collar_ind: 22.5,
    business_owners_nfp: 1.1,  business_owners_usp: 18,  business_owners_pfjp: 57.5,  business_owners_wpb: 0,  business_owners_ind: 23.4,
    retired_nfp: 14.1,  retired_usp: 44.3,  retired_pfjp: 19.1,  retired_wpb: 0,  retired_ind: 22.5,
    bluds_nfp: 0,  bluds_usp: 1.1,  bluds_pfjp: 19.6,  bluds_wpb: 59.8,  bluds_ind: 19.5,

    // Seats: "250 seats", "a majority is 126 seats", a 10% threshold with D'Hondt,
    // independents bypass the threshold but count as "a tenth" in the allocation.
    seats_total: 250,
    seats_for_majority: 126,
    electoral_threshold: 10,
    ind_seat_weight: 0.1,
    use_decimals: true,    // the base game's switch: votes keep one decimal (9.6% is not 10%)
    // 1949 (Round 32): the NFP keeps the owner's two seats; the rest follow the
    // projected results by D'Hondt (no PFJP top-up, and no WPB seats since Round 32).
    fixed_seats_1949: { nfp: 2 },   // the owner's: the NFP is under the threshold

    // ---- The side panel (Round 17, changed by Round 18, guide/side-panel.md) ----
    // The panel's own state (so a save is just Q).
    panel_tab: 'main',                 // main, politics, defence, polls, situations or debug
    panel_open: { relations: false, leadership: false, gna: false },   // the "not formed" dropboxes
    panel_collapsed: false,            // the crest has hidden the tabs and the panel (Round 18)
    gna_open: [],                      // party ids whose Left / Centre / Right lines are shown in the GNA list (the player's clicks, Round 20)
    relations_open: [],                // party ids whose relation number is shown in Inter-party relations (Round 24)
    // What the panel shows.
    party_funds: 2,                    // PLACEHOLDER: the base game's starting resources (the owner: "party resources")
    pfjp_position: 'majority_government',   // or minority_government, toleration, opposition (set by the 1949 result, Round 30)
    government_talks: null,   // the 1949 talks: null, 'start', 'usp', 'nfp', 'querfront' or 'ind' (Round 34)
    usp_talks_tried: 0,       // 1 once the USP has been approached: never offered again
    // The main screen (Round 31): the hand's slots (card ids, null for an
    // empty slot), how many slots, and the card whose page is open.
    hand: [], hand_max: 4, current_card: null,
    president: null,                   // { name, party }, filled by panel.start() when the game begins
    speaker: null,                     // the same, for the leader the player didn't choose
    banned_parties: ['bfp'],           // parties that can't form (shown as "banned" in the dropboxes)
    factions_left: [],                 // ids of PFJP factions that have split off
    wpb_relation: 50,                  // PLACEHOLDER: set in game.begin() from wpb_relation_base plus the prologue's wpb_relations
    wpb_relation_base: 50,             // PLACEHOLDER: the owner's starting relations for now (Round 24)
    usp_relation: 40,                  // PLACEHOLDER: set in game.begin() from usp_relation_base plus the prologue's usp_relations
    usp_relation_base: 40,             // PLACEHOLDER
    nfp_relation: 5,                   // PLACEHOLDER
    // The Defence tab (Round 25): the owner's starting values (strength in thousands).
    // Based on base game: source/scenes/status.scene.dry (@paramilitaries).
    rep_youth_strength: 0,      rep_youth_militancy: 0,
    red_youth_strength: 10,     red_youth_militancy: 0.45,   // "whichever is the lowest for medium"
    young_sords_strength: 30,   young_sords_militancy: 0.45,
    armed_forces_strength: 200, armed_forces_loyalty: 0.2,   // loyalty copied from the owner's picture
    state_police_strength: 90,  state_police_loyalty: 0.5,
    secret_police_strength: 0,
    anticorruption_police_strength: 0,
    defence_unlocked: { rep_youth: false, secret_police: false, anticorruption_police: false },
    // The Polls tab (Round 27). The owner: "do 33% as a placeholder value for now".
    support_republic: 33,      // PLACEHOLDER
    support_reform: 33,        // PLACEHOLDER
    support_nationalism: 33    // PLACEHOLDER
  };
}
var Q = startingState();

// Used as the prefix for every localStorage key.
// Based on base game: out/html/game.js → TITLE
var GAME_TITLE = 'Sordish Democracy';
