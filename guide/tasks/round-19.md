# Round 19: the pop-up boxes' new look

The owner sent a picture of the pop-up box they want: the box that shows a keyword's summary when the player hovers over the word. **Then they asked for the other pop-up, the Richter message ("NOT HAPPENING"), to have the same look.** This round changes only how those **two boxes** look. Nothing else.

**Needs Round 15** (the keyword box exists, and nothing inside it is a keyword). **Do it after Round 18** (it doesn't depend on it). **Open:** `guide/keywords.md` ("The summary box", whose values are already updated). **Code to read:** `css/game.css` (the `#keyword-box` rule and the `--keyword-box-*` variables, under the comment "The summary box", and the `#prologue-message` rule with its comment) and `js/keywords.js` (only the function that builds the box and the one that places it). **Don't open other guide files.**

If the owner has put their picture in `Claude Code/Sordish Democracy Assets/References/` (a folder or file named for the pop-up box; you can view images), look at it. **The numbers below were measured from it, so you don't need it.**

## What the picture shows

```
+-----------------------------------+   outer border: 2px, pale gold
| +-------------------------------+ |   6px of dark background
| |                               | |   inner line: 1px, thin grey-brown
| |   centred grey text, wrapped  | |   room between that line and the text
| |   onto a few short lines      | |
| +-------------------------------+ |
+-----------------------------------+
```

| | Now | The picture (use these) |
|---|---|---|
| Background | `#1d2021` | **`#080706`**, solid (nearly black, a little warm) |
| Outer border | 1px `#706a56` | **2px solid `#f3e0a4`** (pale gold) |
| Inner line | none | **1px solid `#706a56`**, **6px inside** the outer border |
| Text colour | `#c3c0a4` | **`#afadad`** (a neutral light grey) |
| Text alignment | left (the Richter message is already centred) | **centred** |
| Line height | 1.45 | **1.3** |

**Only for the keyword box** (the Richter message keeps its own size and place):

| | Now | The picture |
|---|---|---|
| Room between the inner line and the text | 0.6em (and no line) | **0.6em** on all four sides |
| Widest the box gets | 23em | **17em** (a long summary wraps onto several centred lines) |
| Gap between the box and the word | 0.75em | **0.35em** (about 7px) |

**Unchanged for both:** the font, the text size (the keyword box's text is the same size as the text the keyword is in; the Richter message keeps its `1.4em`), the square corners and the soft shadow (the picture's shadow is invisible on its dark background). **The Richter message also keeps** its width (`30em`), its place in the middle of the window, its 7-second fade and its bold **NOT HAPPENING**; the room between its inner line and its text stays `1em` above and below and `1.3em` at the sides, as its padding is now.

## The change

1. **`css/game.css`:** add the variables below (in the same place as the box's old variables) and the shared frame rule. Then **edit the two existing rules** (don't add second ones): `#keyword-box` and `#prologue-message`. Keep each one's existing `position`, `top`, `left`, `transform`, `z-index`, `font-size`, `width`, `max-height`, `overflow-y`, `font-family`, `font-weight`, `font-style` and `pointer-events: none`.

```css
/* The pop-up boxes, Round 19 (the owner's picture; guide/tasks/round-19.md): the keyword summary box
   and the Richter message share this look. Sizes are PLACEHOLDER. */
:root {
  --popup-box-edge-colour: #f3e0a4;   /* the pale gold outer border */
  --popup-box-line-colour: #706a56;   /* the thin inner line (the prologue panel's colour) */
  --popup-box-bg-colour:   #080706;
  --popup-box-text-colour: #afadad;
  --popup-box-shadow:      2px 3px 12px rgba(0, 0, 0, 0.6);
  --popup-box-gap:         6px;       /* between the outer border and the inner line */
}
#keyword-box,
#prologue-message {
  background-color: var(--popup-box-bg-colour);
  border: 2px solid var(--popup-box-edge-colour);
  border-radius: 0;
  /* the thin inner line: an outline pulled inside the border (2px border + the gap + its own 1px),
     so it never scrolls with the text and needs no extra element */
  outline: 1px solid var(--popup-box-line-colour);
  outline-offset: calc(-2px - var(--popup-box-gap) - 1px);
  box-shadow: var(--popup-box-shadow);
  color: var(--popup-box-text-colour);
  text-align: center;
  line-height: 1.3;
}
#keyword-box {
  box-sizing: border-box;
  width: max-content;
  max-width: min(17em, calc(100vw - 16px));
  padding: calc(var(--popup-box-gap) + 1px + 0.6em);   /* the gap, the inner line, then the room inside it */
}
#prologue-message {
  /* the same room inside the line as before (1em above and below, 1.3em at the sides) */
  padding: calc(var(--popup-box-gap) + 1px + 1em) calc(var(--popup-box-gap) + 1px + 1.3em);
}
```

   - Remove the old `border`, `background-color`, `box-shadow`, `color`, `text-align`, `line-height` and `padding` lines from the two rules (the shared rule now sets them), and update the comment above `#prologue-message` (it says it "looks like the keyword summary box"; say it now **shares the pop-up look**).
   - **The old `--keyword-box-*` variables:** search `css/game.css`, `js/` and `index.html` for them. When nothing uses them any more, **delete those variable lines** (the default set and the `body.dark-mode` set).
   - There is no new element in either box, so "nothing inside a summary box is a keyword" still holds.
2. **`js/keywords.js`:** the gap between the keyword box and the word goes from `0.75em` to `0.35em` (find the one constant or expression). The box is already measured when it is placed, so its new frame needs no other change: check that the "below the word instead" fallback and the sideways slide still use the measured size.
3. **Nothing else.** The text, the summaries, the keyword and party colours, when the boxes show and hide, the Skip Prologue popup (including its small note) and every other box are unchanged.

## Check before you stop

- Hover a keyword in the prologue, in a Library topic and in the game box: the box has **a dark body, a pale gold 2px border and a thin grey-brown line inside it, with the text centred in light grey.** The line sits evenly inside the border on all four sides, with no overlap with the text.
- In the console, for the showing box: `getComputedStyle(document.getElementById('keyword-box'))` gives `borderTopWidth` `2px`, `borderTopColor` `rgb(243, 224, 164)`, `backgroundColor` `rgb(8, 7, 6)`, `color` `rgb(175, 173, 173)`, `textAlign` `center`, `outlineWidth` `1px`, `outlineColor` `rgb(112, 106, 86)` and `outlineOffset` `-9px`.
- A short summary (`PLACEHOLDER TEXT`) gives a small box with the full double frame. A long one wraps at about `17em`, every line centred, and the frame still fits it.
- The placement is as before apart from the smaller gap: centred above the word, below it when there is no room above, slid sideways to stay inside the window, over the top bar, and gone at once when the pointer leaves. It never covers the word it is about. In a narrow window (about 400px) it stays inside the window.
- Nothing inside the keyword box is a keyword: no dotted word, no `.keyword` or `.party-name` element in `#keyword-box`.
- **The Richter pop-up:** play to the rise of the Communist Faction as Richter and pick option 1. The message box has **the same look** (dark body, pale gold border, thin line inside, centred light grey text, **NOT HAPPENING** still bold), at the same size, in the same place, and it still fades out after about 7 seconds. Its computed values match the ones above (and `padding` is bigger than before by the frame). With a short window (about 600px high) it scrolls inside if it must, and the thin line stays put instead of scrolling with the text.
- Hover words Off still shows no keyword box. No console errors.

**Then:** tick Round 19 in `CLAUDE.md` (edit only that line) and **tell the owner, in plain words:**
- Both pop-up boxes (the hover summary and the Richter message) now have the dark body, the pale gold border with the thin line inside it, and centred grey text, as in their picture. The text size and font are unchanged.
- The gap between the hover box and the word is smaller (about 7px, as in the picture); it is one constant if they want it bigger.
- **Options:** Hover words Off hides the hover box completely. The Richter message is not affected by it (no other Option changes either box).
