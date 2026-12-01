# Keywords with hover summaries (`js/glossary.js`, `js/keywords.js`)

Some words in the game's text are **keywords**: they're coloured, and hovering over one shows a short summary box, as in **Germany to Save (GtS)**. Each keyword is written **once**, in one list, and every area of text finds it automatically. Nothing in the scene text is marked by hand.

- Based on: GtS's hover summaries (`Germany to Save.mov`, about 2:14–2:24, the DNVP status panel), and the base game's `.tooltip-text` (`out/html/game.css`, used in `source/scenes/status.scene.dry`). The base game writes every tooltip by hand with a `title`; **don't copy that part**. We use one list and one shared box.
- GtS also has a taller box with a picture for ideologies. **Don't build that yet**; only the plain text box.

## The list (`js/glossary.js`, the owner edits this file)

```js
// Keywords: coloured words that show a summary box on hover.
// Based on GtS's hover summaries and base game: .tooltip-text (out/html/game.css).
// Write each keyword once here; every text that uses keywords finds it.
//   words:   the word or words to find (any capitals match)
//   summary: the text in the box
//   colour / hoverColour: only for keywords the owner gives their own colour
window.GLOSSARY = [
  { words: ['homeland'], summary: 'PLACEHOLDER TEXT' }   // the owner's test keyword (generic colours)
];
```

- **Generic keywords** have no `colour`: they use **the game's green and gold** (the owner's rule), the same as the choices and buttons.
- **A keyword with its own colour** gets `colour` (and `hoverColour` if the owner gives one). Only the owner decides these; never invent one.
- `words` can hold several forms or names for one keyword (for example a plural, or a multi-word name). Each listed form is matched on its own.
- The summary is plain text, set with `textContent`. Unknown summaries are `PLACEHOLDER TEXT`.

## Finding the words (`js/keywords.js`)

**One piece of code does all of it** (`js/keywords.js`). It finds keywords by itself in every area of text the game puts on screen (see "Where keywords go" below). No other file calls it.

- **Any capitals match (the owner's rule):** `homeland`, `Homeland` and `HOMELAND` all count. The word is **shown as it's written** in the text; only its colour changes.
- **Whole words only:** `homeland` matches in "the homeland." or "Homeland," but not inside a longer word such as "homelands". A form that should match has to be in `words`.
  - Work out word edges with Unicode letters, so words with accents (é, ö, â) work: `\b` doesn't, so use lookarounds such as `(?<![\p{L}\p{N}])` and `(?![\p{L}\p{N}])` with the `u` flag, or an equivalent check.
- **Longer matches first:** if one keyword's words contain another's, the longer one wins.
- **Every mention** is a keyword, not just the first one in a scene (as in GtS).
- **Never use `innerHTML` with the game's text.** Walk the text nodes and split them into plain text and keyword `<span>`s, so the owner's text, quotes and apostrophes stay exactly as written. Skip text that's already inside a keyword.
- Build the matcher once from the whole list, not once per word per paragraph.

## Where keywords go (the owner's rule, from Round 9)

**Keywords only go in areas of text**: the paragraphs of story and information text. They **never** go in:
- a button or choice, of any kind (the prologue choices, the menu and page buttons, the top bar);
- a title or header, including **the date and the date description** (the prologue's "June 28th" and "Birth of the reformist spirit"), which count as titles;
- the timeline, which is made of dates and titles.

**How the code keeps to it:**
- Every area of text has the class **`text-area`** on its container (or on each paragraph). `js/keywords.js` watches the page and colours keywords in every `.text-area` as soon as its text appears or changes, using a `MutationObserver`. Nothing else ever gets keywords.
- As a safety net, it never colours text inside a link, button, form control or heading (`h1`–`h6`), or inside anything marked `data-no-keywords`, even within an area of text. That's one selector near the top of the file, so it's in one place.
- Titles, dates and choices never get the `text-area` class. If a title ever has to sit inside an area of text, it gets `data-no-keywords`.

**Areas of text now:**
- the prologue scene text (`.prologue-text`);
- the Library's paragraphs: its opening page and every topic page.

**Not areas of text for keywords** (they have text, but no keywords, as before): the quote screen (the owner's poem), Credits, the Discord page, Achievements, Options, the New Game question, the opening sequence, and the summary box itself (no box inside a box).

**Later:** every new place with story text (events, newspapers and so on) only needs the `text-area` class, and keywords work there. Never call the keyword code on anything else.

## How a keyword looks

| | Dark mode, and always in the prologue | Light mode (the Library only, for now) |
|---|---|---|
| Normal | green `#62b78a` (`var(--link-colour)`) | the light link colour (`var(--link-colour)`) |
| Hover | gold `#f9dd6f` (`var(--button-hover-text-colour)`) | stays the same colour (gold can't be read on light backgrounds, as with the buttons) |

- A **dotted underline** in the same colour as the word, like GtS and the base game's `.tooltip-text` (`text-decoration: underline dotted`). It turns gold with the word on hover.
- The same font, size and weight as the text around it (not bold, not italic unless the text is).
- No background tint on hover, unlike the buttons (GtS has none).
- The normal arrow pointer, since a keyword isn't a link.
- A keyword with its own `colour` uses that colour, and its `hoverColour` on hover (or stays the same colour if there's no `hoverColour`).
- The colour change follows the buttons' rule: a quick transition (about `0.15s`), none with Animations Off.

## The summary box (copies GtS)

Measured from a 1920 × 1080 recording; the `em` sizes follow the text the keyword is in.

**When:**
- It appears **at once** when the pointer goes over the keyword, and disappears **at once** when the pointer leaves. GtS has no fade and no delay (it measured as one frame at 60 fps).
- Only one box at a time.
- It also hides when a choice is picked, the scene changes, the page scrolls, the window is resized, an overlay opens, or New Game is pressed.
- The box ignores the pointer (`pointer-events: none`), so it never blocks the text under it or keeps itself open.

**Where:**
- **Centred across the keyword**, with its bottom edge about `0.75em` above the top of the word (about `15px` in the recording).
- If there isn't room above (it would go off the top of the window or under the top bar), it goes **below** the word instead, with the same gap.
- It never goes off the left or right of the window: slide it sideways to stay about `8px` inside.
- It sits above everything, including the top bar.

**Size and text:**
- As wide as its text needs, but **at most about `23em`** (`452px` in the recording); longer text wraps.
- Padding about `0.6em` (about `12px`) on every side.
- The game's serif, the same size as the text the keyword is in, normal weight, **left-aligned**, line height about `1.45`.
- Square corners.

**Colours:** GtS's box is white with a grey border, because it was in light mode. In our dark game it uses the dark equivalents.

| | Dark mode, and always in the prologue | Light mode |
|---|---|---|
| Background | `#1d2021`, solid | `#ffffff` (as GtS) |
| Border | 1px `#706a56` (the prologue panel's) | 1px about `#999999` (as GtS) |
| Text | `#c3c0a4` (body text) | the light body text, `#431` |
| Shadow | soft, below and to the right, about `2px 3px 12px rgba(0, 0, 0, 0.6)` | about `2px 3px 10px rgba(0, 0, 0, 0.25)` (as GtS) |

Use CSS variables for these (for example `--keyword-box-bg-colour`), set for both colour schemes, with the prologue always using the dark values. All the sizes and shades except the colours named by the owner are PLACEHOLDER.

## Phones and touch screens

There's no hover on a touch screen, so:
- **tapping a keyword** shows its box, and tapping anywhere else (or the same word again) hides it.

## Options

| Setting | Effect |
|---|---|
| Animations | Off: no colour transition on hover. The box always appears at once anyway. |
| Colour scheme | Light mode changes the colours (see the tables). The prologue is always dark. |
| Others | No effect. There's no setting to turn keywords off (ask the owner before adding one). |

## Assumptions (change if the owner says otherwise)

- Every mention of a keyword is coloured, not just the first in each scene.
- Whole words only; other forms (plurals and so on) have to be listed.
- The plain text box only, for now; no pictures in it.
- Light mode keywords use the light link colour, since gold can't be read on light backgrounds.
- The quote screen, Credits, the Discord page and Achievements have text but no keywords, as before Round 9.
- The Library's opening paragraph counts as Library text, so it has keywords too (from Round 9).
