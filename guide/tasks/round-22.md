# Round 22: a faint line under every title in the roots box

The owner sent one more format change while Round 21 was being built. **This round puts a thin horizontal line under every title in the side panel (the "roots box"): a long one under the big headings and a shorter one under the small titles. It is CSS only.** Nothing else.

**Needs Round 21** (built and ticked: don't start before). **Open:** `guide/side-panel.md` ("The lines under the titles (Round 22)"). **Code to read:** the side-panel part of `css/game.css`, and `js/panel.js` only to see the class names (no JavaScript change is expected). **Don't open other guide files.**

## The owner's words

> "for the format, I'd like a horizontal line added under every title (even the minor ones), not at 100% opacity, using the same colour as the titles. For minor titles, a smaller horizontal line is used. This is for the roots box, not the topbar"

## Which titles (the roots box has three kinds)

| Title | Class | The line |
|---|---|---|
| The five section headings: `Status`, `Government`, `Inter-party relations`, `Party leadership`, `Internal factions of the PFJP` | `h3.panel-heading` | **Long:** the full width of the panel's text area, in the heading's colour (`#ddd3ab`). |
| `GNA composition` (Round 21) | `h4.panel-subheading` | **Short:** centred, `40%` of the width, `#ddd3ab`. |
| `Not formed or banned` (inside each of the three dropboxes) | `p.panel-dropbox-title` | **Short:** centred, `40%` of the width, in its own colour (`#9e9980`). It **replaces** its old full-width `#706a56` border, so there is one line, not two. |

**Nothing else gets a line:** not the tabs, the crest or anything in the top bar (the owner: "not the topbar"), not the party lines, not the dropbox's arrow bar, and nothing outside the panel. The Defence, Polls and Situations tabs have no title, so they get none.

## How I read the owner (say so in your report, so they can correct it)

1. **"Every title (even the minor ones)":** the three kinds in the table: the five big headings, `GNA composition`, and the `Not formed or banned` semi-title.
2. **"The same colour as the titles":** each line is the colour of the title above it: `#ddd3ab` under the big headings and `GNA composition`, and the semi-title's own `#9e9980` under `Not formed or banned`. (If the owner meant `#ddd3ab` under every title, that is one rule.)
3. **"Not at 100% opacity":** `0.5` (`--panel-rule-opacity`, a placeholder), on the line only. The words stay at full strength.
4. **"A smaller horizontal line" for minor titles:** **shorter** (centred, `40%` of the width: `--panel-rule-minor-width`). The thickness is the same `1px` for all (a thinner line blurs on ordinary screens). If the owner meant thinner as well, that is one number.

## Rules for this round

1. **Change only what's listed.** The titles' size, colour, case, centring and margins stay as they are; what sits below a title moves down by the line's height and gap.
2. **CSS only.** Draw the line with a `::after` pseudo-element (not a border, so the opacity fades only the line, and not an extra element). No JavaScript, no `innerHTML`.
3. **Don't touch the top bar** (the tabs, the crest, the bar's lines or colours).
4. **Options:** none of them changes this. Tell the owner (they asked to be reminded).

## Step 1: the lines

The CSS is in `guide/side-panel.md` ("The lines under the titles (Round 22)"). In short:

1. In `css/game.css`, on `#side-panel` beside the other panel variables: `--panel-rule-opacity: 0.5; /* PLACEHOLDER */` and `--panel-rule-minor-width: 40%; /* PLACEHOLDER */`.
2. Add the `::after` rules for `.panel-heading`, `.panel-subheading` and `.panel-dropbox-title` (the long line, then the shorter width for the two small titles), exactly as in the guide.
3. In `#side-body .panel-dropbox-title`, **delete** `padding-bottom` and `border-bottom: 1px solid #706a56` (the new line replaces it).
4. **Check** (Chrome, play to the results or use Skip Prologue; look at the Main tab, the Politics tab and the dropboxes open, at 100% and at 200% zoom):
   - Under each big heading there is a thin line the full width of the text area, **faint** and in the headings' colour; the words above it are full strength. A heading that wraps onto two lines has one line under both. `Internal factions of the PFJP` has the heading's colour for its line, not the PFJP's.
   - Under `GNA composition` and under `Not formed or banned` (open each of the three dropboxes) there is a **shorter, centred** line of the same thickness. The semi-title has **one** line (the old full-width `#706a56` one is gone).
   - The gap between the words and the line looks even on all three kinds. If a line sits too close to or too far from its words, change the one `margin` in the rule, not the titles.
   - Nothing overflows sideways; the panel still scrolls; the first heading on a tab still starts near the top.
   - The top bar (tabs, crest) has no new line and looks exactly as it did.

**Stop here** and tell the owner to look at the panel.

## Step 2: the checklist and the tick

1. Run `guide/checklist.md`'s "The side panel, after Round 22" section. Fix what fails, and stop and tell the owner if something needs their decision.
2. Tick Round 22 in `CLAUDE.md` (edit only that line).
3. **Fill in "As built (Round 22)" in `guide/side-panel.md`** (in "The lines under the titles"): the opacity, the minor line's width and the gap you used.
4. **Tell the owner** (short, in plain words):
   - What they can see now: a faint line under every title in the roots box, long under the big headings, short under `GNA composition` and `Not formed or banned`; nothing in the top bar changed.
   - **How you read them** (the four points above), so they can correct any.
   - **The values** you used (opacity, short line's width).
   - **Options:** none of them changes the lines.
   - Anything odd you found and left alone.
