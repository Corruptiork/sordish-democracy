# For later: elections (ignore while building the Introduction UI)

When the game itself is built, port the base game's election code **closely**: keep its logic, flow and naming pattern, and swap only the Weimar-specific parts for Sordish ones.

## How the base game does it

**1. The data** (set at game start in `root.scene.dry → @start`):
- `Q.classes`: demographic groups (base: `workers, old_middle, new_middle, rural, unemployed, catholics`), each with a population size, e.g. `Q.workers = 48`.
- `Q.parties`: party IDs (base: `spd, kpd, z, ddp, dvp, dnvp, nsdap, other`).
- A **support grid** `Q[group + '_' + party]`, e.g. `Q.workers_spd = 60`. It doesn't need to total 100; it's normalised later.
- Legislature shares `Q[party + '_r']`, and the previous ones in `Q['old_' + party + '_r']`.
- Timing: `next_election_year`, `next_election_month`, `next_election_time` (months since the start), `in_election`, `n_elections`.
- History: `Q.election_records` (one per election) and `Q.party_support_records` (a monthly poll snapshot, added in `post_event.scene.dry`).

**2. The vote formula:** `source/scenes/election_algorithm.scene.dry`. **Copy this almost exactly.**
1. Negative support becomes 0.
2. Each group's support is scaled to total 100 (`group_party_normalized`, rounded `group_party_display`).
3. Each party's support is the sum over groups of (group size × normalised support).
4. That is divided by the total, giving `party_normalized` (0–1), `party_votes` (whole %) and `party_votes_disp` (1 decimal). `use_decimals` switches between them.

In the base game it's reached with `set-jump` + `go-to: election_algorithm` and returns to `jumpScene`. In ours, make it one function, `runElectionAlgorithm()`, writing the same `Q` keys (spelt `_normalised`).

**3. Campaigning changes the support grid** directly, e.g. `workers_spd += 5*(1-dissent)`. Results come from the formula and are never scripted.

**4. Polls use the same formula:** the Polls tab (`status.scene.dry → @polls`) and the Library's public opinion page. A snapshot is stored every month for the poll-history graph.

**5. The parliamentary election:** `source/scenes/events/election_1928.scene.dry`.
- It fires when the date reaches the next election (`view-if`, `priority: -1`).
- Intro → run the formula → post-election. There's an optional branch to cancel the elections.
- After the vote:
  - save the old shares;
  - seats = votes;
  - apply any threshold or bans and re-normalise;
  - work out each party's change (`str_change_party`);
  - find the largest party;
  - total each coalition;
  - reset the government state;
  - add the result to `election_records`.
- The results screen has:
  - a hemicycle (`d3-parliament.js`, 500 seats = share × 5, coloured by `.seat.<party>`);
  - a table (colour box · party · share · change);
  - a list of possible coalitions.
- Then the **coalition menu**: each coalition appears only with a majority (`view-if: coalition >= 50`), plus fallbacks.
- The next election is set 48 months later. `set_next_election_time.scene.dry` handles early elections.

**6. The presidential election:** `source/scenes/events/presidential_election_1932.scene.dry`.
- It runs the formula first.
- The player backs a candidate and campaigns for other parties' endorsements (`choose-if` + `subtitle` show the costs).
- A candidate's vote is the sum of the shares of the parties backing them (plus bonuses), to 1 decimal.
- 50% or more wins round 1; otherwise round 2 goes to the most votes.

## What changes for Sordland

- **Parties and groups:** Sordish ones. The logos suggest CPS, NFP, PFJP, USP, WPB, BFP, SLP, SWFP and ZVP, but **ask the owner** for the final list, the groups and every number.
- **Naming:** keep the base pattern (`group_party`, `party_normalised`, `party_votes`, `party_r`) with British spelling. Replace Weimar names in all text.
- **Sordland is a presidential republic**, so the presidential election matters a lot. The PDF says the *Suspense* track plays if the PFJP loses any presidential election.
- **Libraries:** copy `d3-parliament.js` (keep its MIT header) and `d3-linegraph.js`. Save d3 v7 into `js/lib/` so the game works offline.
