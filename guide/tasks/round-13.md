# Round 13: the game screen, the party colours and the results format

> **Round 14 (`guide/tasks/round-14.md`) later changed this file's results:** the hemicycle's order (`Q.parliament_order`, not the table's list) and the player's outline; the table's numbers (one decimal instead of two, the seats as a number, and the WPB's green arrow instead of `New`); the table's layout (the Party column on the left, grid lines); and the event paragraph's size. Where this file and Round 14 disagree, Round 14 wins.

Do the steps in order and **stop after each one** so the owner can test.

Read `guide/game-screen.md`, `guide/parties.md` and `guide/elections.md` (the section "Previous results and the change columns") first. You don't need any other guide file unless a step names it. The owner **doesn't expect this to work the first time**; they'll go through it over several rounds, so build exactly what's described and add nothing extra.

Rules for every step:
- Rounds 11 and 12 are done and stay as they are. Only change what a step names.
- **No button or choice may be added** beyond the event box's one button: the owner still doesn't want any way out of the results.
- All state in `Q`, JSON-safe. British spelling. Unknown text is `PLACEHOLDER TEXT`; numbers and shades the owner hasn't given are `// PLACEHOLDER` (or `/* PLACEHOLDER */` in CSS).
- The only new assets are the six named in Step 1. Don't use any other file from `Claude Code/` in the game.

---

## Step 1: the assets and the party colours

**1. Copy these files into `assets/img/`, unchanged** (no re-encoding; `cp` them from `Claude Code/Sordish Democracy Assets/`). The owner approved them, and `CLAUDE.md` rule 6 already lists them:

| From | To |
|---|---|
| `Images/Background.png` | `assets/img/game_background.png` |
| `Images/Arrow up.png` | `assets/img/arrow_up.png` |
| `Images/Arrow down.png` | `assets/img/arrow_down.png` |
| `Images/Equals sign.png` | `assets/img/equals.png` |
| `Characters/Frens Richter.PNG.webp` | `assets/img/leader_richter.webp` |
| `Characters/Manoly Suheil.webp` | `assets/img/leader_suheil.webp` |

(The background is a 1.8 MB PNG. Leave it; the owner may convert it later.) Nothing uses them until Steps 2 and 3.

**2. The party colours** (`guide/parties.md` has the whole rule; read it now):
- `js/parties.js` (new, loaded before `js/keywords.js`) with the list `window.PARTIES`.
- `js/keywords.js` builds its matcher from the glossary **and** the party list, and a party match becomes `<span class="party-name pfjp">` (no summary box, no underline, no hover change).
- `css/game.css`: replace the borrowed `--party-*` placeholders with the owner's colours, add `--party-cps`, and add the `.party-name.<id>` rules. The hemicycle's seats and the table's boxes use the same variables, so they change colour too.

**3. Check** (play the prologue, or use Skip Prologue):
- In the prologue's paragraphs, `USP`, `PFJP`, `United Sordland Party` and `People’s Freedom and Justice Party` are coloured (USP deep purple, PFJP light blue). Hovering one shows **no** box and no underline; hovering `homeland` still does.
- The same words inside a **choice**, a **title**, a **date** or the **timeline** are **not** coloured.
- `PFJP’s` colours only `PFJP`.
- On the results screen the seats and boxes use the new colours: PFJP light blue, USP deep purple, NFP brown, WPB gold, IND grey. Nothing else has changed.
- (As `guide/parties.md` explains, USP will be hard to read on the dark prologue. That's expected; the owner will decide.)

Stop and let the owner test.

## Step 2: the game screen (map, box, status bar, portrait)

Build everything in `guide/game-screen.md`. In short:

- **`index.html` / `css/game.css`:** the map as `#game-screen`'s background (following Backgrounds); the roots column reserved with `--roots-width` and left empty; the box centred on the screen, top-aligned under the top bar, wider, in Suzerain's parchment format with a centred bold title and rule, centred text, and DSD's button recoloured for parchment; keywords inside it in teal. The title, text and button text are the same as before (`The 1949 Election`, `The Grand National Assembly elections are to be held now.`, `May we do our best...`).
- **`js/state.js`:** `hud_label`, `hud_state`, `hud_number_1`, `hud_number_2` (the placeholders in `guide/game-screen.md`).
- **`js/hud.js`** (new, loaded before `js/game.js`): `window.hud` with `update()` (and whatever else it needs to show and hide). It draws the crest, the globe, the economy block and the two number pills from `Q`, and the portrait of the chosen leader (`spirit_richter` or `spirit_suheil`). The globe and the crest are pictures, not buttons.
- **`js/game.js`:** give the box the class `game-box` on the game screen and take it off when New Game puts it back under the menu; call `hud.update()` whenever the screen is drawn; show and hide the bar and portrait with the box (`begin()` and `hide()`).
- **The results stay as Round 11 built them** in this step (the old table, `–` in the change columns); only the box around them changes. Step 3 changes the table.

**Check:**
- Prologue → "The moment of truth…" → the screen fades to the **map** (not black), with the parchment box **just under the top bar, centred and wider than before**, the title bold with a rule under it, and the paragraph and the button text **centred**. No ✕, no arrows, no page counter.
- **Top left:** the crest, the globe, a dark block `ECONOMY` over a cream `STABLE`, and two cream pills holding `9` (green) and `4`. Type `Q.hud_state = 'Tense'; Q.hud_number_1 = 42; hud.update()` in the console: the screen shows `TENSE` and `42`. Put them back with New Game.
- **Bottom left:** the portrait of the leader chosen in the prologue (Richter → the man, Suheil → the woman). Do a Richter run **and** a Suheil run (Skip Prologue is quickest).
- The left of the screen under the status bar is empty, and the box doesn't touch it.
- Pressing the button still runs the election and shows the results **inside the same parchment box**, everything centred (heading, hemicycle, table). The page scrolls if it's taller than the window; the status bar and portrait stay put.
- Options: Backgrounds Off → black instead of the map; Event images Off → no portrait; Animations Off → everything appears at once. The menu, the prologue and the Skip Prologue popup look exactly as before.
- New Game from here works as before (and the next game's box is back in the menu style).

Stop and let the owner test.

## Step 3: the results in Dynamic Social Democracy's format

Follow `guide/elections.md` → "Previous results and the change columns", and look again at `DSD election video sheet 2.jpg` (frames 6, 7 and 9: the table with green and red arrows).

**1. The data.**
- `js/state.js`: add `old_results` (the owner's previous election; the seats are worked out, `// PLACEHOLDER`) and `last_results: null`, exactly as `guide/elections.md` gives them.
- `js/election.js`: `runElectionAlgorithm()` also stores each party's exact share, `Q[party + '_vote_pct'] = Q[party + '_normalised'] * 100`; `finishElection(seats)` moves `last_results` into `old_results` (when there is one) and stores the new `last_results` (`vote_pct` and `seats` per party). Nothing else in the election code changes.

**2. The table** (replace Round 11's; `Party | Vote share | % Change | GNA Seats | % Change`, rows in `Q.parties` order, the PFJP row bold, **everything centred**, the table centred in the box):
- Party cell: the colour box, then the abbreviation as `<span class="party-name …">` followed by a colon (`PFJP:`).
- **Vote share:** `XX.XX%` (two decimals), from `Q.last_results.vote_pct`.
- **GNA Seats:** the party's **share of the 250 seats** as `XX.XX%`, as DSD does (`seats / Q.seats_total * 100`). (The seat count stays in `Q` and in the hemicycle.)
- **Both `% Change` cells** compare with `Q.old_results`, the same way for votes and for seats:
  - the party isn't in the previous results (it didn't stand): the word **`New`**, nothing else;
  - otherwise work out the change (now minus before, in percentage points, **rounded to 2 decimals first**), then:
    - **1 or more up** → the **green up arrow** (`assets/img/arrow_up.png`) then the size of the change to 2 decimals;
    - **1 or more down** → the **red down arrow** (`arrow_down.png`) then the size to 2 decimals (no minus sign: the arrow says which way);
    - **less than 1 either way** → the **equals sign** (`equals.png`) then the size to 2 decimals.
  - Arrows are `<img>` elements about `1em` square, placed on the text's line, with an `alt` (`Increase`, `Decrease`, `No change`). No `%` sign in the change cells, as in DSD.
- Keep the hemicycle, the sub-heading and everything else from Round 11 (centred, entrance animation included). **Still no button and no coalitions.**

**3. Check.** `runElection1949()` and the table must give exactly:

| Party | Vote share | % Change | GNA Seats | % Change |
|---|---|---|---|---|
| PFJP | 34.00% | red ▼ 3.00 | 50.40% | green ▲ 2.80 |
| USP | 30.00% | red ▼ 9.00 | 44.40% | red ▼ 5.60 |
| NFP | 9.00% | green ▲ 3.00 | 1.20% | green ▲ 1.20 |
| WPB | 6.00% | New | 1.60% | New |
| IND | 21.00% | green ▲ 2.00 | 2.40% | = 0.00 |

(PFJP row bold.) Then, **while the event box is still showing and before pressing the button**, type these in the console, press the button, and look at the table:
- `Q.old_results.vote_pct.usp = 29.5`: USP's vote change is `= 0.50`.
- `delete Q.old_results.vote_pct.ind`: IND's vote change is `New` (its seat change still shows).
- `JSON.stringify(Q)` still works.
Use New Game afterwards to put everything back.

Stop and let the owner test.

## Step 4: the checks

Run the checklist's **"The game screen and the results (Round 13)"** section, fix what's wrong, tick **Round 13** in `CLAUDE.md`, and stop. In your report, **tell the owner about the party-colour contrast** (`guide/parties.md`) and the Options assumptions (Backgrounds hides the map, Event images hides the portrait).
