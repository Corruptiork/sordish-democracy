# Round 28: the Bludish voters, then the Debug tab

Needs Round 27. Two steps; stop after each. Open only this file, `js/state.js`, `js/election.js`, `js/panel.js` and the tab bar's rules in `css/game.css` (and `guide/side-panel.md` and `guide/elections.md` for the tidy-up).

## The owner's words

- "there are I believe two options that the prologue gives you to increase bludish votes from the independents, please code that in, though this will not affect the 1949 election since it's scripted"
- "add one more tab for the roots box called debug, this is basically where I will keep all of the information I can readily see (such as bludish opinion). Feel free to add literally any value I've missed so far. Which I believe is just communist tolerance/opinion (same thing) and bludish opinion"

## Step 1: the Bludish voters

The prologue already stores `Q.bludish_voters_independents`: +5 for the human rights group (`bludish_problem`) and +5 for "Explode at the Government’s act of tyranny." (`izzam`). Nothing reads it yet. It now moves that many points of the **Bluds'** support from IND to the PFJP.

- `js/state.js`: add `bludish_voters_applied: 0,   // 1 once the prologue's Bludish voters have moved (Round 28)`.
- `js/election.js`: add the function below, and call it as the **last line** of `runElection1949()`, after `finishElection`, so the 1949 results don't change.

```js
// The prologue's "Bludish Voters from Independents" (percentage points) move
// Bluds from the independents to the PFJP. Once only.
function applyBludishVoters() {
  if (Q.bludish_voters_applied) return;
  var shift = Math.min(Math.max(Q.bludish_voters_independents || 0, 0), Q.bluds_ind);
  Q.bluds_pfjp += shift;
  Q.bluds_ind -= shift;
  Q.bludish_voters_applied = 1;
}
```

**Check** (console, on the results screen): `[Q.bluds_pfjp, Q.bluds_ind]` is `[21, 18]` with neither choice, `[26, 13]` with one and `[31, 8]` with both. Try one run with Skip Prologue too. The 1949 table is the same every time (PFJP 34.0%, IND 21.0%).

## Step 2: the Debug tab

- Add `{ id: 'debug', label: 'Debug' }` at the end of `TABS` (row 2 is then Polls, Situations, Debug), `debug: drawDebug` in `DRAW`, and `debug` to the comment on `panel_tab`.
- Both tab rows must still fit wherever the bar shows. If row 2 doesn't, raise the width at which the bar and panel hide (now `max-width: 1236px`), but never above 1280 px: stop and tell the owner instead.
- Drawn like the other tabs: `heading()`, `Label: value` lines with the value beige, party names coloured. No pop-up words. Keep the lines in lists in the code, so a new value is one more entry.

**Heading `Hidden values`**

| Label | Shows |
|---|---|
| `Bludish opinion` | `Q.bludish_opinion` |
| `Bludish voters from Independents` | `Q.bludish_voters_independents`, as `+10%` (`0%` when 0) |
| `Communist faction tolerance` | `Q.communist_tolerance` |
| `CPS relations when formed` | `Q.cps_relations` (`CPS` coloured) |
| `USP relations from the prologue` | `Q.usp_relations` (`USP` coloured) |
| `Leader’s popular opinion` | `Q.popular_opinion` |
| `Leader’s faction and party negotiations` | `Q.negotiation` |
| `Leader’s economics` | `Q.economics` |
| `Leader’s international relations` | `Q.international_relations` |
| `Liberal faction dissent` | `Q.liberal_dissent` |
| `Social Democrat faction dissent` | `Q.social_democrat_dissent` |
| `Operation Bear Trap tolerance` | `Q.bear_trap_tolerance` |

**Heading `Prologue picks`**

| Label | Shows |
|---|---|
| `Leader` | `Richter` (`spirit_richter`), `Suheil` (`spirit_suheil`) or `None` |
| `Degree` | `Law`, `Business`, `History` (`degree_*`) or `None` |
| `Human rights group` | `Yes` / `No` (`society_human_rights`) |
| `Communist Faction` | `Cooperated` (`faction_cooperated`), `Ignored` (`faction_ignored`) or `None` |
| `Denis Stahler picks` | `Q.communist_counter` |
| `Prologue skipped` | `Yes` / `No` (`prologue_skipped`) |

**Heading `Game`:** `Months since the start` (`Q.time`), `Elections held` (`Q.n_elections`).

**Heading `Support grid`:** one paragraph per demographic, laid out like the Polls tab's (reuse `DEMOGRAPHICS` and `pollOrder()`) but with the real numbers, `Q[group + '_' + party]` (0 if there is none), and the group's size:
`Bluds (size 9): PFJP: 31%, WPB: 60%, USP: 1%, NFP: 0%, IND: 8%`

**Check:** after a run with both Bludish choices, the tab shows `Bludish voters from Independents: +10%` and the Bluds line above; the two tab rows fit at 1280 px; the other tabs are unchanged.

## Tidy up

- `guide/side-panel.md`: six tabs; add "The Debug tab (Round 28)".
- `guide/elections.md`: one line saying `applyBludishVoters()` runs after the 1949 election.
- Correct any line in `guide/checklist.md` that says there are five tabs.
- Tick Round 28.

In your report, remind the owner that the Debug tab is visible to anyone who plays the published game.
