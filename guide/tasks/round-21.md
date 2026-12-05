# Round 21: the owner's third round of changes to the side panel

The owner played Round 20 and sent a list. **This round gives the GNA composition its own small title, makes the four outlined parties heavier, gives the clickable parties dotted underlines, lengthens the tab bar so the crest sits inside it, takes the date and Party funds out of the bar, and makes the bar tuck away behind the crest, ending at the panel's left edge, when the crest is pressed.** Nothing else.

**Needs Round 20** (it is built). **Open:** `guide/side-panel.md` (the whole spec as it is after this round: read all of it). **Code to read:** `index.html` (`#hud`), `js/panel.js` and the HUD and side-panel parts of `css/game.css`. **Don't open other guide files.**

## The owner's list (their words, then what it means)

| The owner | What to do |
|---|---|
| "make GNA composition its own title but not like GOVERNMENT and STATUS, a smaller one but with their colour? Also centre it and remove the :" | `GNA composition` becomes a small centred title (no colon), smaller than `GOVERNMENT` and `STATUS`, in the headings' colour. |
| "Bold the parties with the white outline so it's easier to see the letters" | USP, NFP, CPS and SLP in the panel get a heavier letter weight. (They are already bold, so this is a step further: see reading 2.) |
| "also give every party where faction seats are displayed their own dotted lines to indicate to players it can be interacted with" | Each clickable GNA abbreviation (every party but IND) gets a dotted underline in its own colour, like a keyword word. |
| "for the topbar of buttons, can you extend that way it doesnt get cut off half way through the emblem, shift the emblem more towards the right so it fits in" | The bar's left end moves out to the panel's left edge. The crest moves right, **inside** the bar's left end, so the bar is no longer cut off at the crest's middle. |
| "Remove the date and funds" | The date and Party funds leave the bar. |
| "when the emblem is pressed, when the topbar is vanishing just make it go all the way to the end" (and, after I read it as "off the screen": "No it stops at the end of the emblem. If however the topbar because of the roots box extends slightly further, then just end it where the root box ends vertically.") | The bar slides left, **behind the crest, and stops there**: it is cut off at a vertical line, **the roots box's (the panel's) left edge**, and goes no further. It does **not** go off the screen. The crest stays. |

## How I read the owner (say so in your report, so they can correct it)

1. **"Its own title ... with their colour":** a sub-title above the GNA list, in the colour of the big headings (`--heading-colour`, `#ddd3ab`). "Smaller" is `1.2rem` against the headings' `1.5rem`; it is **not** in capitals and has no wide letter spacing (that is the "not like GOVERNMENT and STATUS"). Centred, no colon.
2. **"Bold the parties with the white outline":** every use of USP, NFP, CPS and SLP in the panel is **already bold** (the weight is 700 wherever they appear). So this is a **heavier** look than ordinary bold: a thin stroke in the party's own colour (a variable, `--panel-bold-stroke`). The white outline stays at `0.5px`. If the owner meant a thicker white outline, that is one number (`--panel-outline-width`).
3. **"Their own dotted lines":** each abbreviation's dotted line is in **that party's own colour** (the same dotted underline the keyword words have), only on the abbreviations that can be clicked. **IND has none** (it does nothing when pressed).
4. **"Extend / shift the emblem right so it fits in":** the bar now runs from the panel's left edge to its right edge, the same width as the panel, so the bar and the panel are one aligned shape. The crest sits **inside** the bar's left end with a margin all round, so the bar is a little taller than the crest (about `0.6rem` more), and the tabs start to the right of the crest.
5. **"Remove the date and funds":** removed **from the bar** (all of it: the markup, the code and the CSS). They go back to the **Main tab** as the two plain lines they were before Round 20 (`November 1949` and `Party funds: 2`, the long month). They are not deleted from the game. If the owner wants them gone from the panel too, it is deleting two lines.
6. **"Go all the way to the end":** my first reading was "off the screen", and the owner corrected it: **"No it stops at the end of the emblem. If however the topbar because of the roots box extends slightly further, then just end it where the root box ends vertically."** So when the crest is pressed the bar slides **left, behind the crest, and is cut off at a vertical line: the roots box's (the panel's) left edge**. That edge is a little to the left of the crest's circle (about `0.6rem`), which is the "extends slightly further" bit, so the bar is clipped there and **never goes further left or off the screen**. The crest stays where it is; the bar passes behind it and is gone when its right end reaches that line. (The panel still slides up into the bar first, as now.)

## Rules for this round

1. **Change only what's listed.** The event box, the results table, the hemicycle, the portrait, the pop-up boxes and every colour stay as they are.
2. **Don't write words of your own.** `GNA composition` is the owner's term (just without the colon).
3. Draw with `textContent`, never `innerHTML`.
4. **Options:** none of them changes any of this (the dotted lines are on controls, not keywords, so **Hover words Off leaves them**). Tell the owner (they asked to be reminded).

## Step 1: the bar, the crest, the date and funds

The numbers are in `guide/side-panel.md` ("The markup" and "The geometry"). In short:

1. **`index.html`:** `#hud` holds the crest button, then `#hud-bar-clip`, which holds `#hud-bar` (no `#hud-status`, no banknote). The bar holds only `#side-tabs` with its two `.tab-row` divs. (`#hud-bar-clip` stays, but with new rules: it starts at the panel's left edge, see below.)
2. **`css/game.css`:**
   - New variables: `--crest-size: 5.5rem` (the crest's width as it is now), `--crest-pad: 0.3rem`, `--crest-left: 0.4rem`; `--bar-height: calc(var(--crest-size) + 2 * var(--crest-pad))` (`6.1rem`; it was `5.5rem`). Delete `--bar-left`. `--panel-top` is still `calc(var(--bar-top) + var(--bar-height))`, so the panel starts `0.6rem` lower.
   - `#hud`: `position: fixed; top: var(--bar-top); left: var(--roots-gap)` (it was `left: 0.5rem`). So the bar's left edge is the panel's left edge.
   - **`#hud-bar-clip`** (it used to be offset to the crest's middle: **replace its rules**): `position: absolute; left: 0; top: 0; width: var(--panel-width); height: var(--bar-height); overflow: hidden; pointer-events: none`. Its left edge is the panel's left edge: **the vertical line where the roots box ends**, where the sliding bar is cut off. Its box is exactly the bar's box, so nothing of the bar shows outside it. The crest is **not** inside it.
   - `#hud-bar` (inside the clip): `position: absolute; left: 0; top: 0; width: var(--panel-width); height: var(--bar-height)`, `box-sizing: border-box`, border `1px solid #706a56` on the **top, left and right** (no bottom), corners `0.9rem 0.9rem 0 0`, the panel's top colour as background (`rgba(2, 2, 2, 0.97)`, no seam), left padding `calc(var(--crest-left) + var(--crest-size) + 0.4rem)` (about `6.3rem`: room for the crest) and right padding `0.9rem`, the two tab rows centred vertically.
   - The crest button: `position: absolute; left: var(--crest-left); top: var(--crest-pad); z-index: 1` (over the clip and the bar; it is **not** inside the clip). Its look, hover and focus ring are as now. It stays put when the bar slides away.
   - **The panel** still has no top border and a **square top-left and top-right corner** (it continues the bar); its left and right edges line up with the bar's (the same `--roots-gap` and `--panel-width`).
   - **The slide away:** `body.roots-collapsed #hud-bar { transform: translateX(calc(-100% - 2px)); visibility: hidden; }`: the bar's own width plus a little, so it ends **entirely outside the clip** (nothing of it, not even its border, is left: check for a sliver). Because the clip's left edge is the panel's left edge, the bar passes behind the crest and is **cut off there, at the roots box's left edge**: it never goes past it and never goes off the screen. The order, the delays and the durations are as now (panel first, then the bar). Showing is the reverse: the bar slides out from behind the crest, from the panel's left edge. The tabs' focus rings must not be cut by the clip (the tabs sit well inside the bar).
   - **Delete** `#hud-status`, `#hud-date`, `#hud-funds`, `#hud-funds svg`, `#hud-funds-number`, the `.panel-status-copy` rules and the two `@media` blocks that moved the date and funds (1659 px and 1248 px).
3. **`js/panel.js`:** delete `SHORT_MONTHS` and the code in `update()` that sets `#hud-date`, `#hud-funds` and `#hud-funds-number`. In `drawMain()` the two lines under `Status` are ordinary lines again: `monthYear(Q.month, Q.year)` (long month, no label, as it is now) and `'Party funds: ' + Q.party_funds`; drop the `panel-status-copy` classes and the comment about copies.
4. **Narrow windows:** the tab text size and the hide rule are re-measured (the bar's inner width changed a little). Keep `font-size: clamp(0.8rem, ..., 1rem)` and the padding rule so **row 1 (Main, Politics, Defence) keeps at least `0.4rem` to spare** at every visible width, never below `0.8rem`. The bar and the panel hide (`display: none` on `#hud-bar-clip` and `#side-panel-clip`; the crest button gets `pointer-events: none`) at and below the first width where row 1 doesn't fit at `0.8rem`. It was 1226 px; **expect about 1240 px**. **If it comes out above 1280 px, don't hide: stop and tell the owner the number.** Under 900 px `--roots-width` is `0px` and `--roots-gap` comes out as `0.5rem`: check that the crest is still fully on screen there.
5. **Check** (play to the results, or use Skip Prologue; test at about 1730, 1440, 1280 and 1100 px wide, and say the width you set):
   - The bar's left edge and the panel's left edge are the same x (within 1 px), and so are their right edges; no gap between the bar and the panel.
   - The crest is **inside** the bar: the bar's left end is clearly to the left of the crest, with a margin all round the circle (about the same above, below and at the left), and the bar's left end is **not cut off**.
   - The bar holds only the two rows of tabs: **Main, Politics, Defence** over **Polls, Situations**. No date, no banknote, no funds number anywhere in the bar. Searching `index.html`, `js/` and `css/` for `hud-status`, `hud-date`, `hud-funds` and `SHORT_MONTHS` finds nothing.
   - The Main tab shows `November 1949` and `Party funds: 2` under `Status`, at **every** width where the panel shows. `Q.month = 6; Q.year = 1950; Q.party_funds = 12; hud.update()` shows `June 1950` and `Party funds: 12` (reset afterwards with `Q.month = 11; Q.year = 1949; Q.party_funds = 2; hud.update()`).
   - **Press the crest:** the panel slides up into the bar, then the bar slides left **behind the crest and is cut off at the panel's left edge** (the vertical line the roots box sits on) until none of it is left. Check that no sliver of the bar or its border stays, and that **no part of the bar is ever drawn to the left of the panel's left edge**, at 1730 px and at 1440 px. The crest stays in place and is never covered. Press it again: the bar slides out from behind the crest, then the panel slides down. Pressing halfway reverses with no jump. While hidden, Tab never lands on a hidden tab.
   - The bar never touches the election box or the top menu; the space on the panel's left equals the space on its right (within a few px).
   - Clicking a tab still works and the active tab is still bold on `#282828`.

**Stop here** and tell the owner to look at the bar, the crest, and the slide.

## Step 2: the GNA title, the heavier parties and the dotted lines

1. **The title** (`js/panel.js`, `drawGna()`): replace `body.appendChild(line(['GNA composition:']))` with `<h4 class="panel-subheading">GNA composition</h4>` (`el('h4', 'panel-subheading', 'GNA composition')`). CSS in `guide/side-panel.md` ("The GNA composition's title"): `--panel-subheading-size: 1.2rem`, normal weight, centred, `var(--heading-colour)`, no capitals and no wide letter spacing, about `0.9em` above and `0.4em` below. It sits where the old line was: under `Speaker`, above the first party.
2. **The heavier parties:** `#side-panel .party-name.usp, .nfp, .cps, .slp` get `-webkit-text-stroke: var(--panel-bold-stroke) currentColor` (`--panel-bold-stroke: 0.5px; /* PLACEHOLDER */`). Because the stroke grows each letter by half its width on every side and the white outline is a shadow drawn from the glyph, **add half the stroke to the outline width** so the white line still reads as `0.5px`: `--panel-outline-width: calc(0.5px + var(--panel-bold-stroke) / 2)`. **Don't** change any colour. Look at it in Chrome at 100% and at 200% zoom: the four must look clearly heavier than the other parties' abbreviations, the letters must not clog, and the white outline must still be visible. If `0.5px` clogs the letters, lower it; **never above `0.7px`**. Tell the owner the value you used.
3. **The dotted lines:** `#side-body .panel-gna-toggle { text-decoration: underline dotted; text-decoration-color: currentColor; text-underline-offset: 0.15em; }` (the keywords' dotted underline). It follows the colour, so on hover the line goes yellow with the word. **IND has none** (it is a plain span). **Check USP, NFP, CPS and SLP:** their colours are hard to read on the dark panel, so if the dots can't be seen clearly, make just those four lines white (`text-decoration-color: #fff`) and say so. These lines are **not keywords**: they must not depend on the Hover words option.
4. **Check:**
   - `GNA composition` is a centred title, no colon, `1.2rem`, in `#ddd3ab`, clearly smaller than `GOVERNMENT`, not in capitals; the list starts under it.
   - The abbreviations NFP, USP, PFJP and WPB each have a dotted underline in their own colour; `IND` has none. The dotted lines don't appear on the faction lines, the percentages or the lines in the "not formed" dropbox.
   - USP, NFP, CPS and SLP look heavier than the other abbreviations **everywhere in the panel** (Main, relations, leadership, the dropboxes); their white outline is still there; PFJP, WPB, BFP, SWFP, ZVP, NSDAAAP and IND are unchanged; nothing outside the panel has it.
   - Hover on a party goes `#f9dd6f`, pressed `#d4bc5e`; clicking and the faction lines work exactly as in Round 20. With **Hover words Off**, the dotted lines are still there.

**Stop here** and tell the owner to look at the GNA list.

## Step 3: the checklist and the tick

1. Run `guide/checklist.md`'s "The side panel, after Round 21" section. (The lines in "after Round 20" about the date and funds being in the bar, the bar's second row, the crest sliding behind the bar's middle and the GNA title being a plain line are replaced by it: skip them.) Fix what fails, and stop and tell the owner if something needs their decision.
2. Tick Round 21 in `CLAUDE.md` (edit only that line).
3. **Fill in "As built (Round 21)" in `guide/side-panel.md`** (under "Narrow windows"): the width below which the bar and panel hide, the tab text clamp, the bar's height and the stroke value you used.
4. **Tell the owner** (short, in plain words):
   - What they can see now: the longer bar with the crest inside it, no date or funds in the bar, the bar tucking away behind the crest, the small `GNA composition` title, the heavier USP, NFP, CPS and SLP, and the dotted party abbreviations.
   - **How you read them** (the six points above), so they can correct any. Say plainly that the four parties **were already bold** and what you did instead, and that the date and funds are back on the Main tab.
   - **The width** below which the bar and panel hide, and the stroke value.
   - **The panel is `0.6rem` lower** than in Round 20 (the bar is taller so the crest has room).
   - **Options:** none of them changes the panel, the bar, the crest or the dotted lines.
   - Anything odd you found and left alone.
