# Round 32: no more Bludish voters in the prologue, the owner's new 1949 figures, and the former chairman's new name

Needs Round 31. Three steps; stop after each. Open only this file, `js/state.js`, `js/election.js`, `js/prologue-scenes.js`, `js/panel.js` (only the Debug tab), `js/game.js` (only `drawHemicycle`) and `js/glossary.js` (and `guide/elections.md`, `guide/side-panel.md`, `guide/prologue-scenes.md` and `guide/checklist.md` for the tidy-up).

## The owner's words

- "you can go to one decimal place."
- "The NFP in 1949 are scripted to gain two seats"
- "The WPB no longer gain their scripted seats"
- "The following parties need roughly (you can fiddle with the decimal place) NFP: 9% USP: 30% PFJP: 32% WPB: 6% IND: the rest"
- "The independent vote bypasses the 10% threshold but it only has a 10% effectiveness when it comes to gaining seats"
- "remove the +5% bludish votes from independents in the prologue choices, the PFJP will go into minority government, I will fix the choices for that."
- "Can I also confirm that the results arent rounded to the nearest interger? have a bit in the tenths if you didn do that, so long as the PFJP remain in minority"
- "Change the name of the former PFJP leader (plus the popup box) to “Edmund Kasar”"

## Step 1: remove the prologue's Bludish voters

No choice moves voters any more, so take the whole mechanism out (it replaces Round 28's Step 1).

- `js/prologue-scenes.js`: delete only `bludish_voters_independents: 5` from the `change` of **The Bludish people must be uplifted.** and of **Explode at the Government’s act of tyranny.** The choices' text and their other values stay.
- `js/state.js`: delete `bludish_voters_independents` and `bludish_voters_applied`.
- `js/election.js`: delete `applyBludishVoters()`, its call in `runElection1949()`, and the words about Bludish voters in the comments.
- `js/panel.js`: delete the Debug tab's `Bludish voters from Independents` line, and `signedPercent()` if nothing else uses it.
- `Claude Code/Sordish Democracy Assets/References/PROLOGUE.txt` is **already updated** (don't edit anything in `Claude Code/`). The owner's PDF there still shows the +5%: ignore it.

**Check:** play (or Skip Prologue) with the human rights group and both of those choices: `Q.wpb_relations`, `Q.usp_relations`, `Q.bear_trap_tolerance` and `Q.international_relations` change as before; the 1949 result is the same as with neither choice (PFJP 34.0%, 125 seats, a minority, until Step 2); the Debug tab has no Bludish voters line; searching `js/` for `bludish_voters` and `applyBludishVoters` finds nothing; no console errors.

Stop and let the owner test.

## Step 2: the 1949 figures

### `js/state.js`

1. `blue_collar: 34` (was 33; it is 34 in the owner's table). The six sizes now add up to **100**: correct the comment that says 99.
2. Replace the support grid with this one. Each group still adds up to 100, and weighted by the sizes it gives NFP 9.2, USP 30.2, PFJP 32.3, WPB 5.8 and IND 22.5.

```js
    rural_nfp: 18.3,  rural_usp: 42.1,  rural_pfjp: 15.1,  rural_wpb: 1,  rural_ind: 23.5,
    blue_collar_nfp: 7.4,  blue_collar_usp: 27.4,  blue_collar_pfjp: 42.1,  blue_collar_wpb: 0.6,  blue_collar_ind: 22.5,
    white_collar_nfp: 5,  white_collar_usp: 29.2,  white_collar_pfjp: 43.3,  white_collar_wpb: 0,  white_collar_ind: 22.5,
    business_owners_nfp: 1.1,  business_owners_usp: 18,  business_owners_pfjp: 57.5,  business_owners_wpb: 0,  business_owners_ind: 23.4,
    retired_nfp: 14.1,  retired_usp: 44.3,  retired_pfjp: 19.1,  retired_wpb: 0,  retired_ind: 22.5,
    bluds_nfp: 0,  bluds_usp: 1.1,  bluds_pfjp: 19.6,  bluds_wpb: 59.8,  bluds_ind: 19.5,
```

3. `fixed_seats_1949: { nfp: 2 },` (was `{ nfp: 3, wpb: 4 }`: the NFP gets two, and the WPB has no scripted seats any more). Correct the comments on and above that line.
4. `use_decimals: true` (was `false`). This is the base game's own switch: `Q[party + '_votes']`, which the 10% threshold test and `election_records` read, keeps one decimal instead of rounding to a whole number (so 9.6% no longer counts as 10%).

### `js/election.js`

Change **only the comment** above `runElection1949()`: the NFP keeps 2 seats and the other 248 follow the seat rules, so the WPB (under 10%) gets none. `seats1949()` already reads whatever is in `fixed_seats_1949`. The independents already bypass the 10% threshold and count as a tenth for seats (`ind_seat_weight: 0.1`). No code change.

### `js/game.js`: a party with no seats in the hemicycle

`js/lib/d3-parliament.js` gives a party with 0 seats **one seat anyway** (it moves on with an `if`, not a loop), taking it from the next party: there would be a gold WPB seat and IND would show 7. **Don't edit the library.** In `drawHemicycle`, leave parties without seats out of `data`:

```js
    var data = order.map(function(p) {
      var name = PARTY_NAMES[p] || p.toUpperCase();
      return { id: p, legend: name, name: name, seats: Q[p + '_seats'] };
    }).filter(function(d) { return d.seats > 0; });   // the library would give a party with 0 seats one seat
```

The results table still has the WPB's row.

### Check

The 1949 result is now **the same whatever the prologue picks were**:

| Party | Vote share | % Change | GNA Seats | % Change |
|---|---|---|---|---|
| PFJP | 32.3% | ▼ 4.7 | 124 | ▲ 2.0 |
| USP | 30.2% | ▼ 8.8 | 116 | ▼ 3.6 |
| NFP | 9.2% | ▲ 3.2 | 2 | = 0.8 |
| WPB | 5.8% | ▲ 5.8 | 0 | = 0.0 |
| IND | 22.5% | ▲ 3.5 | 8 | = 0.8 |

- The choice under the table reads `PFJP Minority (49.6%)`, and the Main tab says `Minority Government`.
- The hemicycle has 250 seats, **none of them gold**, and 8 of them are IND's.
- The Polls tab's Rural line reads `PFJP: 15.1%, WPB: 1.0%, USP: 42.1%, NFP: 18.3%, IND: 23.5%`, and the GNA composition reads NFP 0.8% (2 seats), USP 46.4% (116), PFJP 49.6% (124), WPB 0.0% (0 seats), IND 3.2% (8).
- In the console: `[Q.pfjp_votes, Q.nfp_votes]` is `[32.3, 9.2]`.
- No console errors.

## Leave alone

- **The minority choices** (the small print, and both toleration options, though the WPB now has no seats): the owner will fix them themselves. Don't change them.
- **The majority choice and page** can no longer be reached in 1949. Keep the code. To check it still works, on the results screen type `Q.pfjp_seats = 126; game.redraw()`, then reload.

Stop and let the owner test.

## Step 3: Edmund Kasar

The former PFJP chairman is now **Edmund Kasar**.

- `js/prologue-scenes.js`, scene `election_1949`, the second paragraph (it starts `Despite the universal agreement to run`): his full name there becomes `Edmund Kasar`. Change nothing else.
- `js/glossary.js`: in the entry whose summary starts `The former chairman of the PFJP`, `words` becomes `['Edmund Kasar']`. The summary stays as it is.
- `PROLOGUE.txt` already has the new name. The owner's PDFs still have the old one: use the new one.

**Check:** the 1949 election scene reads `run Edmund Kasar from the Liberal faction`; `Edmund Kasar` is one dotted word with the same summary box as before; searching `js/`, `css/` and `index.html` finds neither his old first name nor his old surname; no console errors.

## Tidy up

- `guide/elections.md`: the group sizes (Blue Collar 34, adding up to 100), the support grid and its totals, `use_decimals: true` and the figures `runElectionAlgorithm()` must give, the fixed seats (NFP 2 only, leaving 248; the WPB gets none), the hemicycle leaving out parties with no seats, no more `applyBludishVoters()`, the one table under "What the 1949 table must show" (delete the by-Bludish-choice one), and "After the 1949 results" (always 124, a minority).
- `guide/side-panel.md`: the figures in the GNA composition and Polls examples, and the Debug tab's list.
- `guide/prologue-scenes.md`: remove `bludish_voters_independents` from the values table and from the two choices.
- `guide/checklist.md`: correct any line that expects Bludish voters, the old grid, sizes, results or WPB seats, or a majority in 1949.
- Tick Round 32.
