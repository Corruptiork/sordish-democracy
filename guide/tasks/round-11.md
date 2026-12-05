# Round 11: the first election (November 1949)

> **Done.** Round 13 (`guide/tasks/round-13.md`) later changed the look of Steps 3 and 4 (the map and the parchment box, the XX.XX% table with change arrows, and the party colours). Round 14 later changed the hemicycle's left-to-right order (it has its own list now, `Q.parliament_order`). Where this file and Round 13 or 14 disagree, the later round wins.

Do the steps in order and **stop after each one** so the owner can test.

Read **all of `guide/elections.md`** first. You don't need any other guide file unless a step names it.

Rules for every step:
- **Port the base game's election code closely** (`source/scenes/election_algorithm.scene.dry`, and `source/scenes/events/election_1928.scene.dry` → `@post_election_1928`): same logic, same `Q` names with British spelling, the Weimar parts left out. Add a comment naming the base file.
- **This election is all scripted.** Nothing the prologue stored (`popular_opinion`, `usp_relations`…) and nothing else may change it.
- **All state in `Q`, JSON-safe** (no `Date`, no functions).
- Unknown text is `PLACEHOLDER TEXT`; colours the owner hasn't given are `// PLACEHOLDER`.
- Keep the prologue exactly as it is, except where Step 2 says.

---

## Step 1: the data and the three functions (no screens)

- **`js/state.js`:** add to `startingState()`, each with a comment naming the owner's words (`guide/elections.md`):
  - the date and timing: `year: 1949`, `month: 11`, `time: 0`, `next_election_year: 1949`, `next_election_month: 11`, `next_election_time: 0`, `in_election: 0`, `n_elections: 0`, `election_records: []`;
  - the setup: `classes`, `parties`, each group's size (`rural: 21`…), the 30 grid numbers (`rural_nfp: 18`…), `seats_total: 250`, `seats_for_majority: 126`, `electoral_threshold: 10`, `ind_seat_weight: 0.1`, `use_decimals: false`, `scripted_seats_1949: { nfp: 3, wpb: 4, ind: 6, usp: 111, pfjp: 126 }`.
- **`js/election.js`** (new, with its `<script>` tag in `index.html` after `state.js`): `runElectionAlgorithm()`, `allocateSeats(seats)`, `finishElection(seats)` and `runElection1949()`, exactly as `guide/elections.md` describes.
- **Check in the browser console** (type `Q` to look):
  - `runElection1949()` gives `Q.nfp_votes 9`, `usp_votes 30`, `pfjp_votes 34`, `wpb_votes 6`, `ind_votes 21` (adding to 100), and seats `nfp 3`, `usp 111`, `pfjp 126`, `wpb 4`, `ind 6` (adding to 250). Seat shares `_r`: `1.2`, `44.4`, `50.4`, `1.6`, `2.4`. `Q.largest_party` is `pfjp`, `Q.pfjp_seats >= Q.seats_for_majority` is true, and `Q.election_records` has one entry.
  - `JSON.stringify(Q)` works, and `JSON.parse` of it gives the same numbers.
  - The unscripted rules, `allocateSeats(250)`, give `pfjp 129`, `usp 114`, `ind 7`, `nfp 0`, `wpb 0`; and `allocateSeats(243)` gives `pfjp 125`, `usp 111`, `ind 7` (so the PFJP would be one seat short of 126, which is why 1949 is scripted).
  - Changing a grid number (for example `Q.rural_nfp = 40`) and running `runElectionAlgorithm()` again changes the votes; set it back afterwards.
  - Nothing in the prologue's values (`Q.popular_opinion = 50`, say) changes the votes.

Stop and let the owner test.

## Step 2: the end of the prologue (the last button starts the game)

**The last prologue button, "The moment of truth…", is the way from the prologue into the game.** Picking it ends the prologue and the game begins. That is its whole purpose, so it must never be a button that does nothing.

**Where it stands:** an earlier build added the choice and the `endPrologue: true` field, but made picking it do nothing ("for now the owner wants it to do nothing"). That was a misunderstanding. **The owner has now asked for the button to do its job.** Finish the step:

- **Take out the do-nothing code:** the line `if (choice.endPrologue) return;` and its comment in `pickChoice` (`js/prologue.js`), and the sentence in the comment at the top of `js/prologue-scenes.js` saying that picking it does nothing. Rewrite that comment to say: the prologue's last choice; it ends the prologue and the game begins. The choice's text (`The moment of truth…`, with the `…`), the scene's own text and its header stay as they are.
- **`js/prologue.js`:** picking a choice with `endPrologue: true` is recorded in `Q.prologue_choices` as usual (so `election_final: 1`) and then **ends the prologue**. Put the ending in its own function, `end()`, and expose it as `window.prologue.end` (a later round calls it too). It does this, in order:
  1. Locks the choices (no second pick) and hides the pop-up message and the keyword box.
  2. Fades the prologue screen to black over about 1 s, like Start Game's fade (with Animations Off it cuts). **The top bar stays exactly where it is and doesn't flicker.**
  3. Once it's black the prologue is over: `showing` goes false and `window.game.begin()` runs. The top bar must keep its place at the top centre: if the `body.in-prologue` rule is what holds it there, give the game its own body class (for example `in-game`) with the same top-bar rule and swap the classes at this moment.
  The prologue music keeps playing for now (the owner will say if that changes).
- **`js/game.js`** (new, with its `<script>` tag): `window.game.begin()` (**not** `startGame`: `window.startGame` is already the menu's Start Game button in `js/intro.js`, so reusing that name would break the menu) sets `Q.game_started = 1` and shows a **stub screen**: plain black with `PLACEHOLDER TEXT` centred and the top bar still on top. The real first screen is Step 3 (and it replaces this stub). Save stays greyed out. Set the screen name the save code uses to `'game'`.
- **New Game works from the game screen.** `confirmNewGame` in `js/intro.js` currently asks the prologue to fade out; make it ask whichever of the prologue and the game is showing (give `js/game.js` a `hide(done)` like the prologue's). It asks "Are you sure…?", and "Yes" resets everything (including the election values) and returns to the menu with the Main Theme from the start, as it does from the prologue. The next Start Game plays the whole sequence again.
- Check a full run to the last scene, then the button (click and key 1): **it fades to black and the stub appears. If nothing happens, the step isn't done.** Then New Game.

Stop and let the owner test.

## Step 3: the election event box

This is the first thing the player sees when the game begins, and it replaces the stub. **The format is Dynamic Social Democracy's, which is the base game's election event.** To see it, look at `Claude Code/Sordish Democracy Assets/References/DSD frames/DSD election video sheet 2.jpg` (the owner's own recording, 12 frames, left to right and top to bottom; the Reichstag election box is frame 8, headed "ELECTIONS, MAY 1928"; frames 4 to 7 are the Landtag one) and read `source/scenes/events/election_1928.scene.dry`, lines 1 to 18. **Ignore the Prussian Landtag election in those pictures** (the "MAY 1928" box with a Landtag button, and the one with a small map picture): the owner said to ignore it. Only the Reichstag one (the box with the button "May we do our best...") is copied.

The box holds **a heading, one short paragraph and one button, and nothing else**: no picture, no side panel, no stats. The owner doesn't want the game's whole UI yet.

- **Look:** reuse the Introduction UI's box (`#content`, with the same `h1`, `p` and `ul.choices` styling the menu and the Library use), centred on the black screen, with the top bar still on top as Step 2 left it (Save greyed, New Game on). It fades in over about 1 s like the other pages; with Animations Off it just appears. Don't invent a new box style.
- **Heading (`h1`):** `The 1949 Election` (the owner's words). The CSS already shows headings in capitals, like DSD's "ELECTIONS, MAY 1928".
- **Paragraph:** `The Grand National Assembly elections are to be held now.` This is the base game's line ("The Reichstag elections are to be held now.") with the institution swapped. It is `// PLACEHOLDER` until the owner writes the real line.
- **One button** in `ul.choices`: `May we do our best...` (the base game's button text, kept as it is, `// PLACEHOLDER`). Click or key `1` works, like the prologue's choices. It runs `runElection1949()` and then shows the next screen. Guard against pressing twice (a click and key 1 together): the second press does nothing.
- **No small print.** The owner said to add "The moment of truth is here" in small print only if the base game's box has some. It doesn't: the election box has no subtitle, and the only small print in the base game is the italic `subtitle` line under a *button* (`ul.choices li div.subtitle` in `out/html/game.css`), which this button doesn't have. So leave it out. Put a comment in the code saying so, with the one-line way to add it later (a `subtitle` on the choice), in case the owner changes their mind.
- **No picture.** The base game's `face-image` for this event is marked TODO, and DSD shows none.
- **State** (all in `Q`): `Q.game_screen = 'election_event'` and `Q.in_election = 1` while it shows (the base game's `in_election`), so a later Save can redraw the right screen from `Q` alone. `finishElection` sets `in_election` back to 0.
- **Until Step 4:** pressing the button runs the election, removes the button, and puts a paragraph reading `PLACEHOLDER TEXT` under the box's own paragraph (that is where Step 4's results go), with `Q.game_screen = 'election_results'`. In the console, `Q.pfjp_seats` is `126` and `Q.election_records.length` is `1`.
- **Options:** the fade-in follows Animations (Off means no fade). The screen is plain black, so Backgrounds makes no difference, and there is no picture, so Event images makes none either. Music: the prologue track keeps playing.
- New Game still works from here, and the next run starts again with the prologue.

Stop and let the owner test.

## Step 4: the results

**The format is Dynamic Social Democracy's (the base game's) results page for the Reichstag election.** Look at `DSD election video sheet 2.jpg` (frame 9: the results appearing, with the hemicycle and the table; frames 10 and 11: the end of the table, the buttons and the coalitions, which are left out) and read `source/scenes/events/election_1928.scene.dry` → `@post_election_1928`, from its `on-display` down to the line `**Potential coalitions:**`. The owner expects this to need several rounds of fixes, so build the plain version below and add nothing extra. Ignore the Prussian Landtag version, and **ignore the coalitions** (the list under the table and the coalition choices): the owner said to leave them for now.

**The results appear on the same page, under the event box's heading and paragraph** (as in DSD): the button disappears, the heading `The 1949 Election` and its paragraph stay at the top, and under them, top to bottom:

1. **A sub-heading**, `Election results`: centred, capitals, smaller than the page heading (the base game's `= Election results`).
2. **The hemicycle:** an `<svg id="gna">` (the base game's `#reichstag`, 500 × 250 px) drawn with `d3.parliament()`, `innerRadiusCoef(0.4)`, `enter.fromCenter(true).smallToBig(true)`: the base game's settings. **Keep the base game's entrance animation** (the seats grow out from the centre; the owner asked for it). One group of seats per party, data `{ id, legend, name, seats }` as in the base game, but **the real seats: 250 seats from `Q[p + '_seats']`**, not vote share × 5. Port its narrow-screen rule too (if the box is narrower than the drawing, shrink it). Only Animations Off skips the animation (the seats are drawn at once). Seat colours come from CSS, as in the base game's `game.css`: `.seat.pfjp { fill: … }` and so on, the same colour as the party's box in the table.
3. **The table**, five columns as in DSD: `Party`, `Vote share`, `% Change`, `GNA Seats` (DSD's says "Reichstag Seats"), `% Change`. One row per party in `Q.parties` order (`// PLACEHOLDER`; the hemicycle's left-to-right order is the same list). A row is: the colour box (`.box`, the base game's 1 em square), the party's abbreviation followed by a colon (`PFJP:`, `USP:`, `NFP:`, `WPB:`, `IND:`), its vote share (`Q[p + '_votes']` then `%`), its change, its seats (`Q[p + '_seats']`) and its change. **The player's party (PFJP) has its whole row in bold**, as the base game does for the SPD. In DSD the change cells carry a small green ▲ for a rise and a red ▼ for a fall; those come from the base game's `str_change_…` values. **This is the first election, so there's nothing to compare with: show `–` (an en dash) in both change columns**, with no arrow (`// PLACEHOLDER`).
   - Expected rows: PFJP 34% · 126, USP 30% · 111, NFP 9% · 3, WPB 6% · 4, IND 21% · 6.
   - Colours are `// PLACEHOLDER` (borrowed from the base game's palette): PFJP `#3f7bc1`, USP `#d5ac27`, NFP `#954b00`, WPB `#8b0000`, IND `#a0a0a0`. Define each colour once in CSS and use it for both the hemicycle and the box.
4. **Nothing else.** After the table the base game and DSD show small buttons (Demographic Results, Previous Election Graph, Party Support Graph), "Potential coalitions" and the coalition choices. **Leave all of that out.** The PFJP already has 126 of 250 seats, and the owner doesn't want the player to be able to leave this screen yet. **No button and no choice list anywhere on the page.** The only ways out are the top bar's links that already work (New Game and so on).

- **State:** `Q.game_screen = 'election_results'`. The page is drawn from `Q` only, so drawing it again never adds a second entry to `Q.election_records`.
- **Libraries:** `js/lib/d3.v7.min.js` (d3 v7, saved locally so the game works offline) and `js/lib/d3-parliament.js` (copy `out/html/d3-parliament.js` and keep its MIT header), both loaded in `index.html` before `js/game.js`. Keep each library's own licence header in its file.
- **Options:** the hemicycle's entrance animation and the box's fade follow Animations (Off means both are instant). Nothing here uses Backgrounds or Event images.

Stop and let the owner test.

## Step 5: the checks

Run the checklist's **"The first election (Round 11)"** section, fix what's wrong, tick **Round 11** in `CLAUDE.md`, and stop.
