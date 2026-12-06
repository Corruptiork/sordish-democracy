# Round 35: more space and dividers, the Polls line, and new text fades in

Needs Round 34. Two steps, then the tidy-up; stop after each step so the owner can test. Open only this file and the files each step names.

## The owner's words

- "some quality of life change. whenever new text appears, give it a glow effect or something of your choice that makes it easy to see what appeared."
- "give more space inbetween texts, and for the 1949 election, inbetween the election results and the first text"
- "fix the horizontal line under "Detailed results for each demographic""
- "additionally with the spacing, do the horizontal line again". Asked which line, the owner chose **dividers in the 1949 gaps**: under the election results and before each negotiation response.
- On a mock-up of a glow: "That looks too ugly. How about setting the whole text (including the previous and future options) to 0% opacity and then increasing it to 100%?" Asked what should fade, the owner chose **only what's new**: new text and choices fade in, and text already there stays.

So there is **no glow**: new text fades in. Numbers below are PLACEHOLDER.

## Step 1: more space, dividers, and the Polls line

Files: `css/game.css`, `js/game.js`, `js/panel.js`.

- **The game box's paragraphs:** `margin-bottom: 1.8em` (`body.in-game #content.game-box p`). `p.main-instruction` keeps its own margin.
- **The divider's look:** a `1px` line across the box's text column, `color-mix(in srgb, var(--game-box-text-colour) 50%, transparent)`.
- **Under the election results:** `.government-talks` gets `margin-top: 2em`, `padding-top: 2em` and the divider as its `border-top`. It is there before and after the first pick.
- **Before each response:** `drawTalks()` adds `<hr class="talk-rule">` just before the response's paragraphs (no other border, `margin: 2em 0`). No response, no line.
- **The prologue:** `.prologue-text p` goes from `margin-bottom: 1.65em` to `2.2em` (the last paragraph still has none).
- **Not the side panel:** its line spacing stays.
- **The Polls line:** the line under `Detailed results for each demographic` is only 40% wide under a long title. Give that heading the `panel-rule-full` class in `drawPolls()`, as `GNA composition` has. The `Not formed or banned` line stays short.

**Check:**
- The 1949 results: a clear gap with one line under the table, before the choice and, once picked, before the first paragraph. Picking the USP, NFP or independents adds one line before the response; picking again leaves one, not two.
- Prologue paragraphs are further apart and long scenes still scroll. The main screen and card pages still look right at 1440 × 900 and 1280 × 800.
- Polls tab: the line spans the panel, like `GNA composition`'s.
- No console errors.

## Step 2: new text fades in

Files: new `js/fade.js`, `index.html` (load it before the scripts that call it, with the same `?v=` as the others), `css/game.css`, `js/game.js`, `js/prologue.js`, `js/main-screen.js`.

### The effect

New things start at 0% opacity and rise to 100% over about 1.2 s.

```css
:root { --new-text-fade: 1.2s; }
@keyframes new-text-fade { from { opacity: 0; } }   /* no "to": ends at the element's own opacity */
.fade-in { animation: new-text-fade var(--new-text-fade) ease; }
```

- `window.fadeIn(elements)` takes one element or a list (skip any that are missing), adds `fade-in`, and removes it when that element's own animation ends.
- It changes no sizes or positions, so the scrolling after a pick works as now.
- Clicks and the number keys work during a fade (the 400 ms pause already stops double picks).
- No new Option.

### What fades in

**Only when something appears because of what the player just did**, and only what's new:

| What happens | What fades in |
|---|---|
| `May we do our best...` | the `Election results` heading, the table, the divider and the choice (not the hemicycle, which has its own entrance, nor the heading and paragraph already there) |
| `PFJP Minority Government` | the opening paragraphs and the three choices (the divider under the results is already there) |
| Any later talks choice | the divider before the response, the response and the new choices; **not** the opening text |
| The box shows a different page (`card`, `advisor`, `legislative`, `executive`, and `main`, coming back included) | everything inside the box (not the box itself) |
| Drawing a card | only the new card in the hand |
| A prologue choice leads to a new scene (also after the Denis Stahler video) | the paragraphs and choices, plus the header only if its year, date or title changed |
| A prologue choice with `fade: true` | nothing extra: it already fades the whole panel |

**No fade-in:** the first appearance of the prologue or the election event (they already fade), `game.redraw()`, loading, Options changes, side panel tab switches, pop-up boxes, the temporary notice.

**The side panel** already fades in what a click opens (GNA factions, relation numbers, `Not formed or banned`), in 0.2 s. Point those two CSS rules at `new-text-fade var(--new-text-fade)` instead, and delete the `panel-dropbox-in` keyframes if nothing else uses them.

**Check** (Skip Prologue for the election; play a few prologue choices separately):
- Each row of the table above fades in once. After USP then NFP, only the line, the NFP response and its choices fade; the opening text never flickers.
- Keys 1, 2 and 3 do the same as clicks; picking again mid-fade works.
- Nothing in the "No fade-in" list fades.
- A greyed deck stays greyed, pop-up words work, and no text is left see-through.
- No console errors.

## Tidy up

- `CLAUDE.md`: add `js/fade.js     ← fades newly appeared text in (Round 35)` to the project layout.
- `guide/side-panel.md`: the Polls heading's full-length line, and the slower fade on opened lines.
- `guide/game-screen.md`: the new spacing, the dividers and the fade-in.
- `guide/checklist.md`: add this round's checks.
- Tick Round 35.
