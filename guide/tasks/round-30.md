# Round 30: what happens after the 1949 results

Needs Round 29. Two steps; stop after each. Open only this file, `js/game.js`, `js/state.js`, `js/parties.js`, `js/glossary.js`, the Debug part of `js/panel.js`, and the party-name and game-box rules in `css/game.css`. Based on base game: `source/scenes/events/election_1928.scene.dry` (`@post_election_1928`: coalition choices with a title and a subtitle).

The owner has had the guaranteed 126 seats removed: **the PFJP now gets 125** (no Bludish choice), 126 (one) or 127 (both). Don't put a minimum back.

## Step 1: "Independents" and a new pop-up word

- **The plural word "Independents"** (any capitals) is coloured IND's grey wherever party names are coloured, and in this round's choice. Add `{ id: 'independents', words: ['Independents'] }` to `window.PARTIES`. Use this separate id so the results table's `IND:` label stays as it is.

```css
/* The owner, Round 30. The dark outline lets the grey read on parchment. */
.party-name.independents {
  color: var(--party-ind);
  text-shadow: -1px 0 #4a4a4a, 1px 0 #4a4a4a, 0 -1px #4a4a4a, 0 1px #4a4a4a;   /* PLACEHOLDER */
}
#side-panel .party-name.independents { --party-outline-colour: var(--party-outline-ind); }
```

- In the Debug tab's `Bludish voters from Independents`, colour `Independents` the same way.
- Add to `js/glossary.js`: `{ words: ['Grand National Assembly', 'GNA'], summary: 'The Legislative branch of the Sordish Government.' }` (the owner's words).

**Check:** on the election event, `Grand National Assembly` has a pop-up box. The Debug tab's `Independents` is grey. The results table looks as before.

## Step 2: the choice and the pages

**State.** `js/state.js`: `toleration_partner: null,   // 'ind' or 'wpb' after the 1949 minority (Round 30)`. In `holdElection()`, after `runElection1949()`:
`Q.pfjp_position = Q.pfjp_seats >= Q.seats_for_majority ? 'majority_government' : 'minority_government';`
Add a Debug line `Toleration agreement`: `None`, `Independents` or `WPB` (coloured; let `debugLine` take a node as well as words).

**One choice under the results table**, a `ul.choices` button with a title and small print (`div.subtitle`: italic, `0.85em`, the box's black text, centred). `xx.x` is the PFJP's share of the 250 seats to one decimal (50.0, 50.4 or 50.8).

| PFJP seats | Title | Small print | Goes to (`Q.game_screen`) |
|---|---|---|---|
| under 126 | `PFJP Minority (xx.x%)` | `Despite our best efforts, we came short by one seat.` | `minority` |
| 126 or more | `PFJP Majority alone (xx.x%)` | `We have been given the mandate to reform Sordland.` | `majority_alone` |

**The pages.** Each keeps the box and its heading `The 1949 Election`, with no results table and not the event's first paragraph. Paragraphs are `p.text-area`. Keys `1` and `2` pick the first and second choice on whichever screen shows (a double press must not skip a page). Hide any pop-up box on picking, redraw, and scroll to the top.

| Screen | Text | Choices → screen |
|---|---|---|
| `minority` | `PLACEHOLDER TEXT` | `Secure a toleration agreement with the various Independents.` → sets `toleration_partner = 'ind'`, `toleration_ind`. `Secure a toleration agreement with the Worker’s Party of Bludia.` → sets `'wpb'`, `toleration_wpb` |
| `toleration_ind` | `PLACEHOLDER TEXT` | `The battle has only just begun.` → `after_election` |
| `toleration_wpb` | `PLACEHOLDER TEXT` | `The battle has only just begun.` → `after_election` |
| `majority_alone` | below | `The battle has only just begun.` → `after_election` |
| `after_election` | `PLACEHOLDER TEXT` | none (there are no turns yet) |

**Colours in the choices.** Choices aren't text areas, so build these spans yourself: `PFJP` in both titles, `Independents` and `Worker’s Party of Bludia` (WPB's colour) in the two toleration choices.

**The majority text**, the owner's, five paragraphs. `{margin}` is `1 seat` at 126 seats and `2 seats` at 127. `{leader}` is `Frens Richter` (`spirit_richter`) or `Manoly Suheil` (`spirit_suheil`). The part in `[ ]` shows only if `Q.faction_cooperated`; don't show the brackets.

1. The people of Sordland have finally voiced their desire for a new start within this glorious nation. Thanks to them, we have secured a majority in the Grand National Assembly, albeit by a narrow margin of {margin}. However, this should not deter the reformist spirit that our party has united under going into this election. It will, however, without a doubt, raise significant concerns about party discipline[, particularly about the communist faction within the party. As a part of our negotiations with Stahler to secure their support in the leadership election, he was granted top priority in the candidate list for the GNA and elected as a Member of Parliament alongside PLACEHOLDER TEXT. It would be wise of us to ensure we are able to keep him satisfied with our policy decisions; it seems there have been some talks about the potential of a split from the PFJP].
2. While it is certainly good news for us that the tyranny of the USP has finally come crashing down, we still have a tremendous amount of work to do. It is unfortunate that Tarquin Soll’s 16 years in power have allowed a significant consolidation of power among a few elite individuals who we believe will try to pull the strings of their puppets to hamper our reforms.
3. While we are not entirely sure how far the deep state extends, we believe it reaches deep into the Supreme Court, the military, the economy, and the police.
4. Over the next four years, we must balance reforming Sordland with delivering a popular policy to the people to ensure we are elected once more to govern. Once the Presidency is handed over to {leader} in January, we will finally be able to begin our reforms. Over the next few years, we must remain vigilant and remember what we are fighting for.
5. Greci Sordland!

## How I read the owner (say so in your report)

- `*PFJP*` means the PFJP is coloured in the choice's title.
- The WPB's name is coloured in its choice, to match `Independents` beside it.
- Their note about "one other obscure NPC" is a note to themselves, so it shows as `PLACEHOLDER TEXT` until they name someone.
- Two typos fixed: "As apart of" → "As a part of", "amount to work" → "amount of work".

**Check** (use Skip Prologue):
- Neither Bludish choice: `PFJP Minority (50.0%)`, the Main tab says `Minority Government`, both toleration routes reach `after_election`, and the Debug tab shows the partner.
- One Bludish choice: `PFJP Majority alone (50.4%)`, "1 seat". Both: 50.8%, "2 seats".
- Cooperating with Stahler adds the communist faction part; ignoring him doesn't. Each leader gets their own name.

## Tidy up

`guide/elections.md` (these pages, and no guide may still say the PFJP is guaranteed 126), `guide/parties.md` ("Independents"), `guide/keywords.md` (the new word), `guide/side-panel.md` (position and Debug line), and any `guide/checklist.md` line that expects no way out of the results. Tick Round 30.
