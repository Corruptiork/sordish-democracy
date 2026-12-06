# The main screen and the advisor box (Round 31)

What the game shows once an event chain ends (the owner: "the UI should return to this main UI. This is virtually the same for all actions that have their chain end or options asking to go back"). Based on base game: `source/scenes/main.scene.dry` (`is-hand`, `max-cards: 4`, `is-deck`), `return.scene.dry`, and `.deck` / `.hand` / `a.card` in `out/html/game.css`; laid out like DSD's main screen (date, news, decks, hand).

## Files

- `js/cards.js`: `window.DECKS` (the four decks) and `window.CARDS` (six `PLACEHOLDER TEXT` cards each for `party` and `cabinet`).
- `js/main-screen.js`: draws the screens it owns (`main`, `legislative`, `executive`, `card`, `advisor`) into the game box. `js/game.js` calls it for those screens and passes `goTo`, `drawChoices` and `redraw`, so choices and keys 1 and 2 work as on every other page.
- `js/hud.js`: the advisor part beside the leader's portrait.

## The main screen (`Q.game_screen = 'main'`)

Top to bottom in the parchment box: `h1` the month and year; `Domestic news` and `International news`, each a `p.text-area` `PLACEHOLDER TEXT`; a rule, `Decks - click a deck to draw a card.` and the deck tiles; a rule, `Hand - click a card to play.` and four slots (2 × 2 under 760 px).

| Deck | Draws | Shown |
|---|---|---|
| Party Cards | yes | always |
| Cabinet Cards | yes | in government |
| Legislative Actions | no: opens `legislative` | in government |
| Executive Actions | no: opens `executive` | in government |

"In government" is `Q.pfjp_position` `majority_government` or `minority_government`. A tile or card is a button about 7em × 9em with a thin dark border; `PLACEHOLDER TEXT` where the picture will go, its name under it. Empty slots are faint dashed boxes.

## The hand (`Q.hand`, `Q.hand_max`, `Q.current_card`)

- `Q.hand` has one entry per slot: a card id or `null`. A drawing deck puts a random card of that deck, not already held, into the first empty slot; the decks share the four slots. A deck is greyed and unclickable when the hand is full or it has nothing left to draw.
- Clicking a held card opens `card`: its title, `PLACEHOLDER TEXT`, then `PLACEHOLDER TEXT` (plays it: the slot empties) and `Return card to hand.` (it stays). Both go back to `main`.
- Cards of a deck that is hidden leave the hand.
- **Playing a card doesn't move time yet.**

## Pages

`legislative`, `executive` and `advisor`: `h1` the name, `PLACEHOLDER TEXT`, `Back to main`. The 1949 event ends with "This option will not exist in the future.", which goes to `main` (Round 34; it replaced Round 30's "The battle has only just begun."). `game.redraw()` redraws the current screen from the console; `game.goTo(screen)` opens one from outside the box.

## The notice (temporary, Round 34)

The owner's words lie across the whole window on every screen the main screen owns (`main`, `legislative`, `executive`, `card`, `advisor`): "This UI sucks; I know. I’m going to fix this after polishing and determining things." `#ui-notice` inside `#game-screen` (not a `.text-area`), starting `hidden`; `drawScreen()` sets `hidden` from `window.mainScreen.owns(Q.game_screen)` before its early return, and `showBlack()` hides it. Fixed, centred, `90vw` wide, tilted `-12deg`, bold `clamp(1.8rem, 4vw, 4rem)`, dark red with a thin light outline, `opacity: 0.7` (all PLACEHOLDER); `z-index: 3` inside `#game-screen`, so above the box, the panel, the bar and the portrait and under the top menu, the overlays and the pop-up boxes; `pointer-events: none` and `user-select: none`. Marked TEMPORARY in `index.html`, `css/game.css` and `js/game.js`: the owner will remove it.

## The advisor box (`#leader-portrait`)

Twice as wide: the picture on the left, the advisor part (`#advisor-part`, dark like the side panel) on the right, the same size, `0.7rem` apart.

- **1255 px and up:** picture height `--portrait-height: min(22vh, 15rem, calc((var(--roots-width) - 2.6rem) * 0.58))`, so both parts fit the left column and never cover the game box. The side panel's bottom (`--panel-bottom`) follows the same height.
- **901 to 1254 px:** no picture; the advisor part alone, no wider than the column, values in a 2 × 2 grid.
- **900 px and below:** the whole box is hidden.
- **Event images Off** hides only the picture.

The part: an `Advisor Action` button (green, yellow hover; works only on `main`, disabled elsewhere; opens `advisor`), then four rows of a made-up symbol and a value in beige, with the name as `title` and `aria-label`: Popular Opinion (`Q.popular_opinion`), Negotiation Skills (`Q.negotiation`), Economic ability (`Q.economics`), Diplomacy ability (`Q.international_relations`). They match the Debug tab's lines.
