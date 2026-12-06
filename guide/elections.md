# Elections (Round 11)

> **Round 15 removed the Animations, Background and Colour scheme options** (`guide/tasks/round-15.md`). The game is now always dark, always animated and always shows its backgrounds. Wherever this file talks about those settings being Off, or about Light mode, ignore it. (The Merkopa still stays only as the fallback while the video loads or if it can't play.) Event images, Skip intro, Music and Sound effects are unchanged.

The game begins with an **immediate election to the GNA in November 1949**, straight after the prologue. This file has the owner's setup first (the numbers, the rules and the scripted result), then how the base game does elections, which we port closely.

## The owner's setup

**Date and place**
- The game starts in **November 1949**: `Q.year = 1949`, `Q.month = 11`, `Q.time = 0` (months since the start). The first election is due at once.
- The legislature is the **GNA** (the owner's word; the Suzerain codex calls it the Grand National Assembly). It takes the place of the base game's Reichstag. In code and tables use the short names; any sentence the player reads is `PLACEHOLDER TEXT` until the owner writes it.
- **250 seats.** A **majority is 126 seats** (more than half). The base game's `>= 50` test on a percentage would count 125 as a majority, so always test seats: `Q.seats_for_majority = 126`.

**Parties** (`Q.parties`; `ind` is the independents). The order is `// PLACEHOLDER` (ask the owner): `['pfjp', 'usp', 'nfp', 'wpb', 'ind']`, the player's party first like the base game's SPD. The owner's notes: NFP is nationalist and right-wing, USP is conservative and centre-right, PFJP is liberal and centre-left, WPB gets almost all of its votes from Bluds, IND is everyone else. The owner has since given the full names and the colours (`guide/parties.md`, Round 13); in tables and code use the abbreviations.

**The hemicycle's order** (Round 14, the owner's): from the left end of the arc to the right, **NFP, USP, PFJP, CPS, WPB, IND**. It is its own list, `Q.parliament_order = ['nfp', 'usp', 'pfjp', 'cps', 'wpb', 'ind']`, and `drawHemicycle` uses it, keeping only the parties that are in `Q.parties` (CPS isn't yet, so 1949 draws NFP, USP, PFJP, WPB, IND) and appending any party of `Q.parties` that the list forgot. **The table's rows are not part of it**: they stay in `Q.parties` order (PFJP first), until the owner says otherwise. The player's party (PFJP) is **outlined** in the hemicycle (each of its seats has a black ring) and in the table (its colour box), as in the owner's picture of the base game's results (`guide/game-screen.md`, "The results table's layout"). **Round 17 extends the list to the owner's eleven parties**, still left to right on the screen: `['nsdaaap', 'nfp', 'usp', 'zvp', 'slp', 'pfjp', 'swfp', 'cps', 'bfp', 'wpb', 'ind']` (`guide/side-panel.md`). The hemicycle keeps only the parties in `Q.parties`, so it looks the same, and the side panel's GNA composition row uses the same list.

**Groups** (the base game's `Q.classes`; the owner calls them demographics). Each has a size stored in `Q`, as `Q.workers = 48` is in the base game. They add up to 100 (Blue Collar was 33 until Round 32); the formula divides by the total anyway.

| id (`Q.classes`) | Name | Size (`Q[id]`) |
|---|---|---|
| `rural` | Rural | 21 |
| `blue_collar` | Blue Collar | 34 |
| `white_collar` | White Collar | 16 |
| `business_owners` | Business Owners | 6 |
| `retired` | Retired | 14 |
| `bluds` | Bluds | 9 |

**The support grid**, `Q[group + '_' + party]` (so `Q.rural_nfp = 18.3`; one decimal place since Round 32, the owner: "you can go to one decimal place"). Each group adds up to 100, and weighted by the sizes above the grid gives NFP 9.2%, USP 30.2%, PFJP 32.3%, WPB 5.8% and IND 22.5%.

| Party | `rural` | `blue_collar` | `white_collar` | `business_owners` | `retired` | `bluds` |
|---|---|---|---|---|---|---|
| `nfp` | 18.3 | 7.4 | 5 | 1.1 | 14.1 | 0 |
| `usp` | 42.1 | 27.4 | 29.2 | 18 | 44.3 | 1.1 |
| `pfjp` | 15.1 | 42.1 | 43.3 | 57.5 | 19.1 | 19.6 |
| `wpb` | 1 | 0.6 | 0 | 0 | 0 | 59.8 |
| `ind` | 23.5 | 22.5 | 22.5 | 23.4 | 22.5 | 19.5 |

**Seats**
- `Q.seats_total = 250`, `Q.electoral_threshold = 10` (% of the vote) and the **D'Hondt** method.
- Independents (`ind`) **bypass the threshold**, but in the seat allocation their vote counts as **a tenth** of what they got: `Q.ind_seat_weight = 0.1` (22.5% counts as 2.25).
- **Every election is the projected results plus bias** (the owner, Round 29: "it's based off the projected results plus bias"), **except 1949, which has no bias**. The owner hasn't said what bias is yet, so there is no code for it.
- **1949 is no longer entirely scripted (Round 29).** The vote shares are the projected results (the grid, with no bias; Round 32 removed the prologue's Bludish voters, so no prologue pick changes them). The NFP is under the threshold but keeps the owner's two seats, `Q.fixed_seats_1949 = { nfp: 2 }`; **the WPB no longer gets scripted seats** (Round 32), so at 5.8% it gets none. The other 248 seats follow the rules above. **The PFJP is not topped up to 126** (the owner removed it after Round 29): its seats are whatever D'Hondt gives, 124, so 1949 always ends in a minority.

## The code to write

All of it goes in a new `js/election.js` (loaded after `js/state.js`). Everything it uses and makes lives in `Q` and is JSON-safe.

### `runElectionAlgorithm()`: the vote formula

A port of `source/scenes/election_algorithm.scene.dry`. **Copy it almost exactly:**
1. For each group, any negative support becomes 0, then the group's support is scaled to total 100 (`Q[group + '_' + party + '_normalised']`, and the rounded `..._display`).
2. Each party's support is the sum over groups of (group size × the normalised support): `Q[party + '_support']`.
3. Divide by the total: `Q[party + '_normalised']` (0 to 1), `Q[party + '_votes_dec']` (1 decimal), `Q[party + '_votes']` and `Q[party + '_votes_disp']`. **`Q.use_decimals` is `true`** (Round 32), so `_votes` keeps one decimal instead of a whole % (9.6% is not 10% for the threshold).
4. Leave out the base game's `Q.old_demographics` branch (it isn't used).

With the grid above it must give `nfp_votes 9.2`, `usp_votes 30.2`, `pfjp_votes 32.3`, `wpb_votes 5.8`, `ind_votes 22.5`.

### `allocateSeats(seats)`: seats from votes (ours; the base game's seats are just the vote share × 5)

A pure function that returns `{ party: seats }` and changes nothing in `Q`:
1. A party is **eligible** if it is `ind`, or its `Q[party + '_votes']` is at least `Q.electoral_threshold` (the base game's test is "excluded if `_votes < threshold`").
2. Each eligible party's **weight** is `Q[party + '_normalised'] * 100`, times `Q.ind_seat_weight` for `ind`.
3. **D'Hondt:** give the seats one at a time to the eligible party with the highest `weight / (seats it has so far + 1)`. A tie goes to the larger weight, then to the party earlier in `Q.parties`.
4. Ineligible parties get 0. The result is whole numbers adding up to `seats`.

### `finishElection(seats)`: what happens after the vote

A port of the bookkeeping in `@post_election_1928` (`source/scenes/events/election_1928.scene.dry`); leave out the Weimar parts (coalitions, ministers, KPD goals, Z/BVP): the PFJP has a majority alone for now.
- For each party: `Q['old_' + p + '_r'] = Q[p + '_r']` (`null` for the first election), then `Q[p + '_seats'] = seats[p]` and `Q[p + '_r'] = seats[p] / Q.seats_total * 100` rounded to 1 decimal (the base game's `_r` is "share of the legislature", so the same name keeps the same meaning), then `Q['change_' + p + '_r']` and `Q['str_change_' + p]` (sign plus number; `null` when there's no old number).
- `Q.largest_party`: the party with the most seats (the base game hard-codes SPD, KPD or NSDAP; ours is general).
- `Q.election_records.push({ year: Q.year, month: Q.month, votes: { p: Q[p + '_votes'] … }, seats: { p: seats[p] … } })`. **Plain numbers only:** the base game pushes `date: new Date(…)`, which isn't JSON-safe.
- `Q.n_elections += 1`, `Q.in_election = 0`, and the next election: `Q.next_election_time = Q.time + 48`, `Q.next_election_year` and `Q.next_election_month` worked out as in `set_next_election_time.scene.dry` (the 48 months is the base game's, and **the owner confirmed it in Round 17**: "4 years from the first election", so it is no longer a placeholder; the side panel shows "Next election: November 1953").

### `runElection1949()`

`runElectionAlgorithm()`, then `finishElection(seats1949())` (Round 32 removed `applyBludishVoters()`). `seats1949()` gives the NFP its fixed 2 seats and runs `allocateSeats(248)` for the rest, with no top-up for the PFJP; the WPB (under 10%) gets none.

**The hemicycle leaves out parties with no seats** (Round 32): `js/lib/d3-parliament.js` would give a party with 0 seats one seat anyway, so `drawHemicycle` filters them out of its data (the library is not edited). The results table still has their rows. A later election is `runElectionAlgorithm()` then `finishElection(allocateSeats(Q.seats_total))`.

## The pages around the vote (the owner chose Dynamic Social Democracy's format)

The owner's answer: the election pages follow Dynamic Social Democracy (which uses the base game's), and the game opens with an event box called "The 1949 Election". `guide/tasks/round-11.md` Steps 3 and 4 say exactly how to build both. In short:
- **The event box** (the top of `election_1928.scene.dry`): a heading, one paragraph and one button. The base game's box has no small print, so there is none.
- **The results** (`@post_election_1928`, from `on-display` down): they appear **under the event box's heading and paragraph on the same page**, as in DSD: a sub-heading, a hemicycle drawn by `d3.parliament` (**250 seats, the real seats**, not the base game's vote share × 5; **keep its entrance animation**), then a table with colour boxes, votes, seats and changes. **Ignore the Prussian Landtag election** and **ignore the coalitions**. *(Until Round 30 there were no buttons here; Round 30 adds one choice under the table and the pages after it: see "After the 1949 results" below.)*
- **Libraries:** copy `out/html/d3-parliament.js` (keep its MIT header) and save d3 v7 into `js/lib/`, so the game works offline.
- **Party colours:** the owner has now given them (`guide/parties.md`), except for `ind`.
- **Rounds 13 and 14 change the results table and the box's look** (Round 13: the XX.XX% format, change arrows, "New", the parchment box; Round 14 then changed the numbers to one decimal, the seats to a number and dropped "New"): see the next section, `guide/tasks/round-13.md` and `guide/tasks/round-14.md`. Where they differ from `guide/tasks/round-11.md` Step 4, the later round wins.

## Previous results and the change columns (Round 13)

The owner wants Dynamic Social Democracy's results table: each party's **vote share** and its **seats**, each with a change that shows whether it went up, went down or stayed about the same (DSD's own table, `DSD election video sheet 2.jpg` frames 6, 7 and 9, has green and red arrows). **Round 14 changed the numbers' format:** the owner first asked for `XX.XX%` (two decimals), then changed their mind to **one decimal place**, and the **seats column is a number, not a percentage**. Their picture of the base game's own results page, `Base game results (owner's picture).png`, shows the look they mean (`27.9%`, `12%`, `3%`).

**The previous election** (before the game begins). The owner gave only its vote shares: **NFP 6%, USP 39%, PFJP 37%, IND 19%**. They add up to 101; use them exactly as given (the seat rule divides by the total, so it still works). **The WPB did not stand in it, so it had 0% and no seats.** The owner's words (Round 14): it "went from 0% of the vote to 6%", so it gets the **green arrow**, not the word `New`.
The seats weren't given, so they are **worked out with the same seat rules** as `allocateSeats(250)` (10% threshold with IND exempt, IND's vote counting as a tenth, D'Hondt): **USP 125, PFJP 119, IND 6, NFP 0** (NFP's 6% is under the threshold). These seats are `// PLACEHOLDER` until the owner gives real ones. Seed this in `startingState()`:

```js
// The election before the game. The vote shares (%) are the owner's; the WPB didn't
// stand, so it had 0% (the owner: it went from 0% to 6%). The seats are PLACEHOLDER:
// worked out with the same seat rules, because the owner gave only the votes.
old_results: { vote_pct: { nfp: 6, usp: 39, pfjp: 37, wpb: 0, ind: 19 },
               seats:    { nfp: 0, usp: 125, pfjp: 119, wpb: 0, ind: 6 } },
last_results: null,   // the election just held; set by finishElection
```

**Code** (`js/election.js`):
- `runElectionAlgorithm()` also stores each party's exact share: `Q[party + '_vote_pct'] = Q[party + '_normalised'] * 100` (34 for the PFJP in 1949, not rounded).
- `finishElection(seats)`: if `Q.last_results` isn't `null`, it becomes `Q.old_results`; then `Q.last_results = { vote_pct: { party: Q[party + '_vote_pct'] … }, seats: { party: seats[party] … } }` (every party). Plain numbers only. So the table always compares the election just held with the one before it, and a later election works without changes. Don't touch the base game's `old_..._r` and `change_..._r` values; the table doesn't use them.

**The table's numbers** (one rule for votes and for seats):
- **Format** (Round 14): a helper `oneDecimal(x) = (Math.round(x * 10) / 10).toFixed(1)`: **always exactly one decimal place** (`34.0`, `27.9`, `12.0`), the owner's later rule, replacing the base-game picture's dropped `.0`.
- **Vote share:** `oneDecimal(Q.last_results.vote_pct[p])` and a `%` (`34.0%`).
- **GNA Seats:** **the number of seats**, `Q.last_results.seats[p]`, a whole number with no `%` (`126`).
- **Change** (both `% Change` columns) = now − before, in percentage points, **rounded to one decimal first**. For the votes the figures are the vote shares; for the seats they are the party's **share of the legislature** (`seats / Q.seats_total * 100`, the same sum on `Q.old_results.seats`), even though the seats column itself shows the count.
  - A party with **no entry** in `Q.old_results` for that figure counts as **0** there (no `New` any more, so a party that forms later gets an arrow too).
  - **1 or more up:** the green up arrow, then the size of the change (`oneDecimal`, no sign, no `%`).
  - **1 or more down:** the red down arrow, then the size.
  - **Less than 1 either way:** the equals sign, then the size (the owner's rule; the base game's picture shows arrows even for small changes, but the owner's rule stands).
- Arrow pictures: `assets/img/arrow_up.png`, `arrow_down.png`, `equals.png` (500 × 500, shown about `1em` square). Alt texts `Increase`, `Decrease`, `No change`.

**What the 1949 table must show:**

The same whatever the prologue picks were (Round 32):

| Party | Vote share | % Change | GNA Seats | % Change |
|---|---|---|---|---|
| PFJP | 32.3% | ▼ 4.7 | 124 | ▲ 2.0 |
| USP | 30.2% | ▼ 8.8 | 116 | ▼ 3.6 |
| NFP | 9.2% | ▲ 3.2 | 2 | = 0.8 |
| WPB | 5.8% | ▲ 5.8 | 0 | = 0.0 |
| IND | 22.5% | ▲ 3.5 | 8 | = 0.8 |

## After the 1949 results (Round 34)

The PFJP always gets 124 seats since Round 32, so 1949 always ends in a minority. `holdElection()` in `js/game.js` sets `Q.pfjp_position` to `'majority_government'` at 126 or more, else `'minority_government'`. Round 33 removed the majority choice; Round 34 replaced Round 30's minority choice and its pages (`minority`, `toleration_ind`, `toleration_wpb`) with the owner's talks. **All the text, the choices and which choices show when are in `guide/tasks/round-34.md`.**

- **Everything stays on the results page** (`Q.game_screen = 'election_results'`): the heading, the first paragraph, the table and the hemicycle never go away. The talks are drawn under them into `div.government-talks` by `drawTalks()`, from `Q` alone, so `game.redraw()` shows the same thing.
- **The state:** `Q.government_talks` (`null`, `'start'`, `'usp'`, `'nfp'`, `'querfront'` or `'ind'`) and `Q.usp_talks_tried` (1 once the USP has been approached).
- **The flow:** `PFJP Minority Government` (small print, `PFJP` coloured, no percentage) → the opening text (the Stahler paragraph only if `Q.faction_cooperated`; `{leader}` from `Q.spirit_suheil`) and three choices → each pick shows its response after the opening text, replacing any earlier one, then that response's choices. `This option will not exist in the future.` ends the event: `goTo('main')`.
- **The owner's overriding rule:** once the USP has been approached it is never offered again. One filter on `Q.usp_talks_tried` in `talkChoices()`.
- **A pick** changes `Q` and redraws only the talks (`redrawTalks()`): the pop-up box hides, the hemicycle doesn't replay and the page doesn't move, except that a replaced response starting above the visible area (or under the top menu) is scrolled to just below the top menu.
- Choices are drawn with `drawChoices()` (small print as `div.subtitle`, party colours, the 400 ms `PICK_PAUSE_MS` pause). Keys 1, 2 and 3 pick the first three choices on any screen. Paragraphs are `p.text-area`.
- "Queerfront" (the choice) and "Querfront" (its response) are both the owner's spellings: don't correct either.

The owner's old majority text stays recorded in `guide/tasks/round-30.md`.

## How the base game does elections (the rest, for later rounds)

**The data** (set at game start in `root.scene.dry` → `@start`): `Q.classes`, `Q.parties`, the grid `Q[group + '_' + party]` (it doesn't need to total 100; it's normalised), the legislature shares `Q[party + '_r']` and the previous ones `Q['old_' + party + '_r']`, the timing (`next_election_year`, `next_election_month`, `next_election_time`, `in_election`, `n_elections`), and the history (`Q.election_records`, plus `Q.party_support_records`, a monthly poll snapshot added in `post_event.scene.dry`).

**Campaigning changes the grid** directly, e.g. `workers_spd += 5*(1-dissent)`. Results come from the formula and are never scripted (except the owner's two 1949 seats for the NFP).

**Polls use the same formula:** the Polls tab (`status.scene.dry` → `@polls`) and the Library's public opinion page.

**The parliamentary election event:** it fires when the date reaches the next election (`view-if`, `priority: -1`), runs the formula, then the post-election page and a coalition menu (each coalition appears only with a majority). The next one is set 48 months later (`set_next_election_time.scene.dry` handles early elections).

**The presidential election** (`presidential_election_1932.scene.dry`, **later**): it runs the formula first, the player backs a candidate and campaigns for endorsements, a candidate's vote is the sum of the backing parties' shares, 50% or more wins round 1, otherwise round 2. Sordland is a presidential republic, so this matters; the design notes say the *Suspense* track plays if the PFJP loses any presidential election.

Naming: keep the base pattern (`group_party`, `party_normalised`, `party_votes`, `party_r`) with British spelling. Replace Weimar names everywhere.
