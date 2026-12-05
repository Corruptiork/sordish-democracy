# Round 24: beige values in the roots box, and clickable inter-party relations

Two changes to the side panel (the "roots box"). Nothing else.

**Needs Round 23** (built and ticked: don't start before). **This file is the whole spec: don't open other guide files to build it.** **Code to read:** `js/panel.js`, the side-panel values in `startingState()` (`js/state.js`) and the side-panel part of `css/game.css`.

## The owner's words

> "I'd also like to change the colour of some words for the roots UI. November, keep green, 1949, change to the beige colour the titles use. Basically do this for everything past an :, I doubt it'd be too hard to tell"

> "When it comes to inter-party relations, I want the same thing as what happens when the press the party abbreviation in GNA composition. Instead this time it shows the number. You'll see in the base code how relations work (I believe under 5 is hostile or something and above 75 is very friendly), the placeholder text shows the level of relations in text, while pressing the party abbreviation will also show the number relation one line below. Make it the same with GNA composition where more than one can be pressed at a time"

Added before this round was built:

> "do the beige colour for the other root box options as well for the rounds from now on"

> "These will be placeholder values for now: WPB 50, USP 40, NFP 5"

> (Should the prologue choices change USP's starting number?) "yes, same with the CPS but thats when it forms"

## How I read the owner (say so in your report, so they can correct it)

1. **Beige** is the titles' colour, `var(--heading-colour)` (`#ddd3ab`). Labels and their colons stay green; what comes after the colon is beige.
2. **The date under `Status`** has no colon: `November` stays green, `1949` is beige. **`Next election:`** is after a colon, so its month and year are both beige.
3. **Party names keep their party colours**, even after a colon.
4. **Relations:** the line shows the word; a click on the abbreviation shows **only the number** (no new words) on an indented line below, in beige. Only parties in the main list can be clicked, not those in the "not formed" dropbox.
5. **"From now on":** the beige rule covers every roots box tab (Defence, Polls and Situations too) and every line added in later rounds. It is ground rule 14 in `CLAUDE.md`.
6. **Starting relations** are placeholders: WPB 50, USP 40, NFP 5. USP's is then changed by the prologue's USP choices. In the base game's engine a boundary number belongs to the lower band, so NFP at 5 reads `hostile`.

## Step 1: the beige values

In `js/panel.js`, add a helper and wrap each value in it (strings and elements only, so use `String(...)` for numbers). Draw with text nodes, never `innerHTML`.

```js
// What comes after a label's colon, in the titles' beige (the owner, Round 24).
function value(parts) {
  var span = el('span', 'panel-value');
  [].concat(parts).forEach(function(part) {
    span.appendChild(typeof part === 'string' ? text(part) : part);
  });
  return span;
}
```

```css
#side-body .panel-value { color: var(--heading-colour); }
```

A party span inside a value keeps its own colour (its own rule beats the inherited beige).

| Line | Beige | Stays as now |
|---|---|---|
| `November 1949` | `1949` | `November` |
| `Party funds: 2` | `2` | the label |
| `PFJP position: …` | the position | `PFJP` (its colour) and `position:` |
| `Internal dissent: …` | the value | the label |
| `President: Name (ABBR)`, `Speaker: …` | the brackets (or `PLACEHOLDER TEXT`) | the label; name and abbreviation keep the party colour |
| GNA party lines, `IND`, and `Left:`, `Centre:`, `Right:` | `x% (n seats)` | the abbreviation or faction label |
| `Next election: …` | month and year | the label |
| Inter-party relations lines | the relation word | the abbreviation |
| Party leadership lines | the ideology, and the leader line under it with its brackets | the abbreviation |
| "Not formed" dropbox lines | `not formed` / `banned` (all three dropboxes; ideology and leader in the leadership one) | the abbreviation |
| `Liberals strength: …, dissent: …` (and the other two factions) | the two values | `Liberals strength:` and `, dissent:` |
| `…: This faction has left the party` | the sentence | the faction's name |

Titles, tabs and lines with no colon (a lone `PLACEHOLDER TEXT`) don't change, apart from the year in the date. Dimmed dropbox lines stay dimmed.

**Check** (Chrome, Skip Prologue, Main and Politics tabs, dropboxes and GNA parties open): values compute to `rgb(221, 211, 171)` and labels to `rgb(98, 183, 138)`; party names have the same colours as before; the text reads exactly as before (no lost or doubled spaces); no console errors.

**Stop here** and tell the owner to look at the colours.

## Step 2: clickable inter-party relations

Work like the GNA composition (`gnaToggle()` and `drawGna()`):

- In **Politics, Inter-party relations**, each abbreviation in the main list (formed parties, not `PFJP` or `IND`) is a button: `party-name <id> panel-relation-toggle`, with `id="relation-toggle-<id>"`, `aria-expanded` and `aria-controls="relation-number-<id>"`.
- **Same look as the GNA buttons:** add `.panel-relation-toggle` beside `.panel-gna-toggle` in its CSS rules (base, dotted underline, hover, active, focus).
- The line stays `ABBR: word`, from the existing `relationWord()`. **Fix its boundaries first:** the base engine, reading `source/qdisplays/relationships.qdisplay.dry`, counts a boundary number as the lower band, so change every `<` in it to `<=` (5 is `hostile`, 6 is `frigid`, 75 is `very friendly`).
- **Click:** the number shows one line below; click again to hide it. **Several can be open at once.** Keep the open ids in a new `Q.relations_open` (`[]` in `startingState()`; treat a missing one as empty, for older saves). Keep focus and scroll position, and fade in only the one just clicked, as the GNA does.
- **Markup:** reuse the GNA's block classes so spacing, indent and fade match: `div.panel-seats` holding the line, then `div.panel-seats-factions#relation-number-<id>` holding `p.panel-line.panel-seats-faction`.
- **The number line** is only the number, as a `value()`: `String(Math.round(x * 10) / 10)`. When the relation is `null`, show `PLACEHOLDER TEXT`.
- **Starting relations** (`startingState()`, replacing the `null`s): `wpb_relation: 50`, `usp_relation: 40`, `nfp_relation: 5`, and a new `usp_relation_base: 40`, all marked `// PLACEHOLDER` (the owner's numbers for now).
- **The prologue changes USP's number.** The choices already add up in `Q.usp_relations`. In `window.game.begin()` (`js/game.js`), before the panel is first drawn: `Q.usp_relation = Q.usp_relation_base + (Q.usp_relations || 0);`. Set it from the base like this (not `+=`), so it can't be added twice. Check that Skip Prologue reaches the same line.
- **CPS later:** it doesn't exist yet, so build nothing. Add a comment beside `cps_relations` in `js/state.js`: when the CPS forms, its relation is its starting number (the owner hasn't given it) plus `cps_relations`.
- Leadership and the dropboxes get no buttons. These are controls, not keywords: Hover words doesn't affect them.

**Check:** WPB, USP and NFP have dotted underlines and open and close separately, more than one at a time; they stay open after changing tab and back, and `JSON.stringify(Q)` includes `relations_open` (saving is off on the game screen). WPB reads `neutral` (50) and NFP `hostile` (5). USP is 40 plus the prologue picks: with picks of -5 and -10 it shows `cold` (25); with +3 and +2 it shows `neutral` (45); try both with Skip Prologue. Then in the console set `Q.usp_relation` to 4, 6, 74 and 75, running `hud.update()` each time: `hostile`, `frigid`, `friendly`, `very friendly`, with the matching number when open. Set it to `null` to see `PLACEHOLDER TEXT`, then reload. NFP and USP keep their Round 23 outline; the GNA clicks work as before; no console errors.

**Stop here** and tell the owner to try the relations.

## Step 3: tidy up and tick

1. Tick Round 24 in `CLAUDE.md` (edit only that line).
2. In `guide/side-panel.md`, add a short "Round 24" note under "The look of the panel" (beige values) and under "Inter-party relations" (the clickable abbreviations and `Q.relations_open`).
3. **Tell the owner** (short, in plain words): what changed; how you read them (the six points); that the relation numbers are placeholders and the CPS starting number will be needed when it forms; and that **no Option changes either**.
