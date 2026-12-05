# Round 14: the owner's follow-ups to the game screen (the parliament, the results table, the paragraph's size)

Do the steps in order and **stop after each one** so the owner can test. They are small. This round needs Round 13 (the game screen, the party colours and the results table).

Read `guide/elections.md` (the Parties paragraph, and "Previous results and the change columns") and `guide/game-screen.md` (the "Text" row and "The results table's layout") first. You don't need any other guide file. **Look at the owner's picture** `Claude Code/Sordish Democracy Assets/References/Game screen/Base game results (owner's picture).png`: it is the base game's own results page, which the owner is pointing at for the outline, the one decimal and the parties lining up on the left.

Rules for every step:
- Round 13 and everything before it stays as it is. Only change what a step names.
- **No button or choice may be added**: the owner still doesn't want any way out of the results.
- All state in `Q`, JSON-safe. British spelling. Numbers and shades the owner hasn't given are `// PLACEHOLDER` (or `/* PLACEHOLDER */` in CSS).
- Don't use or change anything in `Claude Code/`.

---

## Step 1: the parliament (its order and the player's outline)

**1. The order.** The owner wants the hemicycle's parties **from left to right: NFP, USP, PFJP, CPS, WPB, IND.**
- `js/state.js`: add `parliament_order: ['nfp', 'usp', 'pfjp', 'cps', 'wpb', 'ind'],` next to `parties`, with the comment `// the hemicycle, left to right (the owner's order)`. CPS is in the list so it slots in by itself when it forms; it isn't in `Q.parties` yet, so it isn't drawn in 1949.
- `js/game.js` → `drawHemicycle`: build the data from `Q.parliament_order` instead of `Q.parties`, **keeping only the parties that are in `Q.parties`**, and then adding at the end any party of `Q.parties` that isn't in `Q.parliament_order` (so a future party can't vanish). The data items stay `{ id, legend, name, seats }`.
- **Don't change the table's rows**: they stay in `Q.parties` order (PFJP first). Don't change `Q.parties`. Fix the comment `// PLACEHOLDER order: the hemicycle uses the same list` in `drawResults`: the table uses `Q.parties`, the hemicycle uses `Q.parliament_order`.

**2. The outline.** The owner asked for "the outline" in their picture of the base game's results. In it the **player's party** (the SPD there, the PFJP here) stands out: **every one of its seats has a clear black ring**, and **its colour box in the table has a black outline**. The game has this already, but faintly: `.seat.pfjp` uses `stroke: var(--border-colour)`, which in the game's dark scheme is the dark grey `#3a3f40`, so on the parchment the ring barely shows. In `css/game.css`:
- `.seat.pfjp`: `stroke: #000; stroke-width: 2px;` (`/* PLACEHOLDER */`; the base game's is 1.5px).
- `.box.pfjp`: `outline: 2px solid #000;` (explicit black, not the text colour).
- **No other party gets an outline.**

**Check:**
- Run the election. The hemicycle's seats, from the **left** end of the arc to the **right**, are NFP (brown, 3 seats), USP (deep purple, 111), PFJP (light blue, 126), WPB (gold, 4), IND (grey, 6). There is no CPS block.
- Every light-blue PFJP seat has a clear black ring, as in the owner's picture, and the PFJP's box in the table has a black outline. No other seat or box does.
- The seats still grow out from the centre (Animations Off draws them at once); the colours still match the table's boxes; the table's rows haven't moved.
- `Q.parliament_order` is in `JSON.stringify(Q)`. In the console, before pressing the button, `Q.parliament_order = ['ind','wpb','pfjp','usp','nfp']` turns the arc around, and `Q.parliament_order = []` still draws all five, in `Q.parties` order. New Game afterwards puts it back.

Stop and let the owner test.

## Step 2: the table's numbers (one decimal, the seats as a number, no "New")

The owner changed their mind about the format: **one decimal place, not two.** They also want the seats as a **number**, and the **WPB shown with the green arrow** because it "went from 0% of the vote to 6%". Follow `guide/elections.md` → "Previous results and the change columns" (already updated). In short:

- **`js/state.js`:** in `old_results`, give the WPB real zeros: `vote_pct: { nfp: 6, usp: 39, pfjp: 37, wpb: 0, ind: 19 }` and `seats: { nfp: 0, usp: 125, pfjp: 119, wpb: 0, ind: 6 }`. (The seats stay `// PLACEHOLDER`.)
- **`js/game.js`:**
  - A helper `oneDecimal(x)` that returns `String(Math.round(x * 10) / 10)`: one decimal place at most, **dropping a trailing `.0`** exactly as the base game's picture does (34 shows as `34`, 27.9 as `27.9`). Use it everywhere below.
  - **Vote share:** `oneDecimal(votePct)` followed by `%` (`34%`, `9%`).
  - **GNA Seats:** **the seat count itself**, a whole number, no `%` (`126`, `3`).
  - **Both `% Change` cells:** the change is now minus before, **in percentage points**, rounded to one decimal first. For the votes, now and before are the vote shares. For the seats, the change is in the party's **share of the 250 seats** (`seats / Q.seats_total * 100`), as it was; only the seats column's own figure became a number. The change is shown without a `%` or minus sign:
    - **1 or more up** → the green up arrow, then `oneDecimal(change)`;
    - **1 or more down** → the red down arrow, then `oneDecimal(Math.abs(change))`;
    - **less than 1 either way** → the equals sign, then `oneDecimal(Math.abs(change))` (the owner's rule stands, even though the base game's picture shows arrows for small changes).
  - **No more `New`.** A party with no entry in the previous results counts as **0** there, so it gets an arrow like any other. Remove the `New` branch from `changeCell`. (A party that forms later behaves the same way.)

**Check.** The 1949 table must show exactly (PFJP row bold):

| Party | Vote share | % Change | GNA Seats | % Change |
|---|---|---|---|---|
| PFJP | 34% | red ▼ 3 | 126 | green ▲ 2.8 |
| USP | 30% | red ▼ 9 | 111 | red ▼ 5.6 |
| NFP | 9% | green ▲ 3 | 3 | green ▲ 1.2 |
| WPB | 6% | green ▲ 6 | 4 | green ▲ 1.6 |
| IND | 21% | green ▲ 2 | 6 | = 0 |

Then, **while the event box is still showing and before pressing the button**, type these in the console, press the button, and look at the table:
- `Q.old_results.vote_pct.usp = 29.5`: USP's vote change is `= 0.5`.
- `delete Q.old_results.vote_pct.ind`: IND's vote change is a green arrow and `21`.
- `Q.old_results.vote_pct.pfjp = 33.04`: the change is 34 − 33.04 = 0.96, which rounds to 1 **first**, so PFJP's vote change is a green arrow and `1`, not an equals sign.
- `JSON.stringify(Q)` still works.
Use New Game afterwards to put everything back.

Stop and let the owner test.

## Step 3: the table's layout (the parties line up on the left, the lines)

Follow `guide/game-screen.md` → "The results table's layout". In short, in `css/game.css`:

- **The Party column is left-aligned**, so every colour box starts on the same vertical line and every party name starts on the same vertical line (the box, a small gap, then the name; all boxes are the same size). Its header cell `Party` is left-aligned too. **Every other column stays centred.**
- **Lines, not colours:** `border-collapse: collapse; border-spacing: 0;` (this replaces the base game's `border-spacing: 0.5em`), a `2px solid #000` outer border, `border: 1px solid rgba(0, 0, 0, 0.45);` and `padding: 0.45em 0.9em;` on every cell, a `2px solid #000` line under the header row, and a `2px solid #000` line on the right of the Party column and of the first change column (so the table reads Party | Votes | Seats). The header's text is small spaced capitals (`text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.85em; font-weight: normal;`).
- **No background fills and no colour changes** (the owner doesn't want a different colour). The PFJP row stays bold. No change to the markup or the contents; if it's easier to put the header in a `<thead>`, that's fine as long as it looks the same.

**Check:**
- After the election, the five colour boxes sit in one straight vertical line at the left of the table, and the five names start in one straight line right after them. The other columns are centred.
- There is a thin line between every row and between every column, a heavier line under the header and on the right of the Party column and of the first change column, and a heavier border round the whole table. Nothing is cut off; in a narrow window the table may scroll sideways inside the box, which must not break.
- The numbers are exactly as in Step 2 and no colour has changed.

Stop and let the owner test.

## Step 4: the event paragraph, smaller

The owner wants the box's paragraph, **"The Grand National Assembly elections are to be held now."**, smaller. In `css/game.css`: add `--game-box-text-size: 0.95em; /* PLACEHOLDER */` to the game box's variables and use it for the paragraph in `body.in-game #content.game-box p` instead of the `1.15em` (see `guide/game-screen.md`, the "Text" row). Everything else about the paragraph (centred, black, line height) stays. It affects only the box on the game screen, never the menu's box.

**Check:** on the event box, the sentence is visibly smaller than before, still centred and readable, and after the election it is still the same size. The menu's and the prologue's text haven't changed.

Stop and let the owner test.

## Step 5: the checks

Run the checklist's **"Round 14"** section, fix what's wrong, tick **Round 14** in `CLAUDE.md`, and stop. In your report, tell the owner, in plain words:
- the **table's rows stay in `Q.parties` order** (PFJP first) while the hemicycle follows their order, in case they want them the same;
- the **seats' `% Change` is still the change in the share of the seats**, now that the seats column itself is a number (it could be the change in seat numbers instead);
- **trailing zeros are dropped** like the base game's picture (`34%`, not `34.0%`); showing exactly one decimal always (`34.0%`) is a one-line change;
- the equals sign for changes under 1 stays, as they asked.
