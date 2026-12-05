# Round 31: the main screen (news, decks, hand) and the advisor box

Needs Round 30. Three steps; stop after each. Open only this file, `js/game.js`, `js/state.js`, `js/hud.js`, `index.html`, and the game-box and leader-portrait rules in `css/game.css`. Based on base game: `source/scenes/main.scene.dry` (`is-hand`, `max-cards: 4`, `is-deck`), `return.scene.dry`, and the `.deck` / `.hand` / `a.card` rules in `out/html/game.css`. The layout is DSD's main screen: date, news, decks, hand (`References/DSD frames/DSD frames 1.jpg`; you may look).

## The owner's words

- "I would like to make the main UI itself for all of the cards, decks and whatever other things honestly. You can see it in DSD and GtS for references. While I dont have the images right now just change it for some placeholder text"
- "I would like to keep the news (international/domestic) the same place there DSD does which is above the card decks"
- "Party Cards (only appears if the PFJP is in government for these next ones) Cabinet Cards (These go to their own UIs, they dont draw cards) Legislative Actions, Executive Actions. Under that there should be four areas for cards to drop to"
- "For advisors/party leaders... an extension of the box contain the leader portrait... double its size horizontally. In that additional space. Add this button Advisor Action. Additionally (make the symbols up) show these symbols and the values as well: Popular Opinion, Negotiation Skills, Economic ability (economics), Diplomacy ability (International Relations)"
- "Once the option The battle has only just begun. the UI should return to this main UI. This is virtually the same for all actions that have their chain end or options asking to go back"

## Step 1: the main screen

New files `js/cards.js` (deck and card data) and `js/main-screen.js` (draws these screens into the game box; `game.js` calls it). `The battle has only just begun.` now goes to `Q.game_screen = 'main'`, which replaces Round 30's `after_election`.

Top to bottom, in the same parchment box:

1. `h1`: the month and year, `November 1949`.
2. News: a small heading `Domestic news` and a `p.text-area` `PLACEHOLDER TEXT`, then `International news` the same.
3. A rule, the line `Decks - click a deck to draw a card.`, then the deck tiles in a row.
4. A rule, the line `Hand - click a card to play.`, then **four** empty card slots (2 × 2 if too narrow).

```js
window.DECKS = [
  { id: 'party',       name: 'Party Cards',         draws: true },
  { id: 'cabinet',     name: 'Cabinet Cards',       draws: true,  government: true },
  { id: 'legislative', name: 'Legislative Actions', draws: false, government: true },
  { id: 'executive',   name: 'Executive Actions',   draws: false, government: true }
];
```

`government: true` tiles show only if `Q.pfjp_position` is `majority_government` or `minority_government`.

A tile or card is a button about `7em × 9em` with a thin dark border; **where the picture will go it says `PLACEHOLDER TEXT`**, and its name sits under it. Empty slots are faint dashed boxes.

Clicking `Legislative Actions` or `Executive Actions` opens its own page (`legislative` / `executive`): `h1` the name, a `p.text-area` `PLACEHOLDER TEXT`, one choice `Back to main`.

**Check:** the election chain ends on the main screen. Both action pages open and return. `Q.pfjp_position = 'opposition'` in the console, then redraw: only Party Cards shows.

## Step 2: drawing and playing cards

- `js/state.js`: `hand: [], hand_max: 4, current_card: null,   // the main screen (Round 31)`.
- `js/cards.js`: six cards each for `party` and `cabinet`: `{ id: 'party_1', deck: 'party', title: 'PLACEHOLDER TEXT 1' }` and so on. `// PLACEHOLDER`
- Clicking a drawing deck puts a random card of that deck, not already held, into the first empty slot. The two decks share the four slots.
- A deck is greyed and unclickable when the hand is full or it has no card left to draw.
- Clicking a held card opens `card`: `h1` its title, a `p.text-area` `PLACEHOLDER TEXT`, choices `PLACEHOLDER TEXT` (plays it: the card leaves the hand) and `Return card to hand.` (it stays). Both go to `main`.
- Cards of a deck that is hidden leave the hand.
- **Playing a card does not move time yet.**
- Number keys pick choices on these pages as in Round 30. All of this lives in `Q`.

**Check:** draw four (mixed decks), both decks grey; play one, its slot empties and the decks work again; return one, it stays.

## Step 3: the advisor box

`#leader-portrait` becomes **twice as wide**: the picture on the left as now, and a new part of the same height and width on the right, `0.7rem` between them.

At the usual window sizes two full-size parts are slightly wider than the left column, so **shrink them together; don't hide the picture**:

- 1255 px wide and up: picture height `min(22vh, 15rem, calc((var(--roots-width) - 2.6rem) * 0.58))`. The box then never covers the game box.
- 901 to 1254 px (the side panel is already hidden there): no picture, only the new part, no wider than `--roots-width`. Values in a 2 × 2 grid.
- 900 px and below: the whole box stays hidden, as now.

The new part, dark like the side panel: a button `Advisor Action` (green text, yellow hover), then four rows of **symbol + value** in beige, with the name as a hover `title` and `aria-label`. It needs `pointer-events: auto`.

| Name | Value | Symbol (`viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `stroke-width="1.8"`, round caps and joins) |
|---|---|---|
| Popular Opinion | `Q.popular_opinion` | `<circle cx="12" cy="7" r="3"/><path d="M6.5 20v-2a5.5 5.5 0 0 1 11 0v2"/><circle cx="4" cy="10" r="2"/><path d="M1 18v-1a3.5 3.5 0 0 1 3.5-3.5"/><circle cx="20" cy="10" r="2"/><path d="M23 18v-1a3.5 3.5 0 0 0-3.5-3.5"/>` |
| Negotiation Skills | `Q.negotiation` | `<path d="M2 3h13v9H8l-4 4v-4H2z"/><path d="M18 8h4v9h-2v4l-4-4h-6v-2"/>` |
| Economic ability | `Q.economics` | `<path d="M3 21h18M6 21v-5M12 21v-7M18 21v-9"/><path d="M3 11l6-5 4 3 7-6M15 3h5v5"/>` |
| Diplomacy ability | `Q.international_relations` | `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18"/>` |

- `Advisor Action` works only on the main screen (disabled elsewhere). It opens `advisor`: `h1` `Advisor Action`, `PLACEHOLDER TEXT`, `Back to main`.
- **Event images Off** now hides only the picture, not the box (change `body.no-event-images #leader-portrait`).

**Check** at 1280 × 800 and 1440 × 900: the picture and the new part both show; the box doesn't cover the cards or the side panel; the values match the Debug tab; Event images Off keeps the button.

## Tidy up

Write a short `guide/main-screen.md`, and add it and the two new files to CLAUDE.md's guide index and project layout. Correct `guide/game-screen.md` (the portrait box, Event images) and any `guide/checklist.md` line that is now wrong. Tick Round 31.

## In your report

Say that `PLACEHOLDER TEXT` stands for the card pictures, names and text, and that playing a card doesn't move time yet.
