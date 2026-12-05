# Round 29: real polls, and the 1949 election follows them

Needs Round 28. Two steps; stop after each. Open only this file, `js/panel.js`, `js/election.js`, `js/state.js` and the side panel's rules in `css/game.css` (and `guide/side-panel.md` and `guide/elections.md` for the tidy-up).

## The owner's words

- "For the state strength make the outline a darker gray"
- "(if the election were to be held now): Centre that text. All values in polling are XX.X%. Edit the text so it says "If the election were to be held now without bias:""
- "those values are based on the ones I gave you (the election results event)"
- "Detailed results for each demographic: that's what Support grid is. You dont need support grid, it's the what Detailed results for each demographic should be."
- "I now want you to base the 1949 election off of the projected results right now. However the PFJP is still scripted to win atleast 126 seats incase the extra 10% of the bludish vote doesnt get them across the finish line. This is the same for all elections, it's based off the projected results plus bias. The only difference is that the first election doesnt account for bias"
- "give the word Republic [in Support for the Republic] the USP colour"

## Step 1: the polls and the Defence outline

1. `css/game.css`: `--party-outline-forces: #535353;   /* the owner: a darker gray (halfway to black, as for the PFJP) */`
2. `drawPolls()`:
   - Its first line is now `runElectionAlgorithm();`: the polls use the elections' formula, as the base game's `@polls` does. Correct the section comment.
   - The line under the heading reads exactly `If the election were to be held now without bias:` (no brackets) and is centred: give it the class `panel-centred`, with `#side-body .panel-line.panel-centred { text-align: center; }`.
   - **Every figure has one decimal place** (`oneDecimal(x || 0) + '%'`):

| Lines | Number |
|---|---|
| Party lines | `Q[p + '_vote_pct']` |
| Demographic paragraphs | `Q[group + '_' + party + '_normalised']` |
| The three support lines | `Q.support_republic`, `support_reform`, `support_nationalism` (still 33, so `33.0%`) |

   - In `Support for the Republic:`, `Republic` is `partySpan('usp', 'Republic', true)`.
   - Delete `poll_placeholder` from `js/state.js`.
3. `drawDebug()`: delete the `Support grid` heading and its paragraphs. The Polls tab shows those numbers now.

**Check** (on the results screen, with no Bludish choice): the party lines read PFJP 34.0%, WPB 6.0%, USP 30.0%, NFP 9.0%, IND 21.0%; Rural reads `PFJP: 17.0%, WPB: 1.0%, USP: 42.0%, NFP: 18.0%, IND: 22.0%`. With both Bludish choices: PFJP 34.9%, IND 20.1%, and Bluds has PFJP 31.0%, IND 8.0%. The Debug tab has no support grid. The grey names have the darker outline.

## Step 2: the 1949 election

In `js/state.js`, replace `scripted_seats_1949` with `fixed_seats_1949: { nfp: 3, wpb: 4 },   // the owner's: both are under the threshold`. In `js/election.js`, replace `runElection1949()`:

```js
// 1949 (the owner, Round 29): the votes are the projected results, with the
// prologue's Bludish voters counted and no bias. NFP and WPB keep the owner's
// 3 and 4 seats, the other 243 follow the seat rules, and the PFJP is scripted
// to get at least 126, any shortfall coming from the independents.
function runElection1949() {
  applyBludishVoters();   // before the vote now, so 1949 counts them
  runElectionAlgorithm();
  finishElection(seats1949());
}
function seats1949() {
  var fixed = Q.fixed_seats_1949;
  var rest = Q.seats_total;
  Object.keys(fixed).forEach(function(p) { rest -= fixed[p]; });
  var seats = allocateSeats(rest);   // NFP and WPB are under the threshold: none of these go to them
  Object.keys(fixed).forEach(function(p) { seats[p] = fixed[p]; });
  var short = Math.max(0, Q.seats_for_majority - seats.pfjp);
  seats.pfjp += short;
  seats.ind -= short;
  return seats;
}
```

**Later elections** will be the projected results **plus bias**. The owner: bias is popular opinion (`Q.popular_opinion`), Bludish opinion (`Q.bludish_opinion`) and, eventually, paramilitaries and other interferences from the Situations tab. How strongly each one moves the vote isn't decided, so **write no code for bias yet**.

**Check** (the results table, then the same figures on the Polls tab and the seats in the GNA composition). Try one case with Skip Prologue too.

| Bludish choices | Vote share: PFJP, USP, NFP, WPB, IND | Seats: PFJP, USP, NFP, WPB, IND |
|---|---|---|
| Neither | 34.0, 30.0, 9.0, 6.0, 21.0 | 126, 111, 3, 4, 6 |
| One | 34.5, 30.0, 9.0, 6.0, 20.5 | 126, 110, 3, 4, 7 |
| Both | 34.9, 30.0, 9.0, 6.0, 20.1 | 127, 109, 3, 4, 7 |

## Tidy up

- `guide/elections.md`: 1949 is no longer entirely scripted. Rewrite the two bullets about the script, the `runElection1949()` section and "What the 1949 table must show" (use the table above), and add that every election is the projected results plus bias (what bias is made of: above), except 1949, which has no bias.
- `guide/side-panel.md`: the Polls, Debug and Defence sections.
- `guide/checklist.md`: correct any line that expects the old fixed 1949 results, 33% polls or the Debug tab's support grid.
- Tick Round 29.
