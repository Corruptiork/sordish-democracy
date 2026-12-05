# Round 25: the Defence tab

The roots box's **Defence** tab gets its content: the layout of the owner's picture with Sordish names, drawn in **our** dark panel. Nothing else.

**Needs Round 24** (built and ticked: don't start before). **This file is the whole spec: don't open other guide files to build it.** **Code to read:** `js/panel.js`, the side-panel values in `startingState()` (`js/state.js`), the side-panel and `.keyword` parts of `css/game.css`, and `show()` / `keywordFrom()` in `js/keywords.js`. **Base:** `source/scenes/status.scene.dry` (`@paramilitaries`), `source/qdisplays/militancy.qdisplay.dry` and `loyalty.qdisplay.dry`. **Picture:** `Claude Code/Sordish Democracy Assets/References/Side panel (DSD)/4 Defence tab.png` (copy the layout; none of its German words, light colours or tab bar).

## The owner's words

> "this is for the defence part of the roots. Legit just copy this but keep the colour and UI that we have right now"
> "Reichbanner: Change to Republican Youth Federation, also use the PFJP colour for it; strength is 0; militarisation is 0"
> "RFB, change to Red Youth, use the CPS colour for it; Strength: 10.0 thousand; Militarisation, whichever is the lowest for medium"
> "Get rid of the SA"
> "Stahlhelm: rename to Young Sords, use the NFP colour; Strength: 30.0 thousand; Militarisation, whichever is the lowest for medium"
> "Keep the paramilitaries title By the way. The next title, change it to The State's Strength"
> "rename the Reichswehr to Sordish Armed Forces. Add on the next line this text. Additional information is located in the "Military" part of the Situations tab. Change to 200.0 thousand"
> "Prussian Police, rename to State Police; keep as 90.0 thousand"
> "Add: Secret State Police, It starts with 0; Anti-Corruption Police, It starts with 0"
> "Over the Republican Youth Federation, have [something] with low opacity cover the entire thing with it saying "This has not been unlocked". This is the same for the secret police and anti corruption police"

## What the tab shows, top to bottom

Both titles are ordinary panel headings (`heading()`), so they get capitals and the Round 22 line. Each numbered row is its own paragraph. After a colon is beige (`value()`, ground rule 14).

**`Paramilitaries`**

| # | Line | Name colour | Locked |
|---|---|---|---|
| 1 | `Republican Youth Federation Strength: 0.0 thousand` | PFJP | yes, with row 2 |
| 2 | `Republican Youth Federation Militarisation: Nonexistent` | PFJP | yes |
| 3 | `Red Youth Strength: 10.0 thousand` | CPS | |
| 4 | `Red Youth Militarisation: Medium` | CPS | |
| 5 | `Young Sords Strength: 30.0 thousand` | NFP | |
| 6 | `Young Sords Militarisation: Medium` | NFP | |

**`The State's Strength`**

| # | Line | Locked |
|---|---|---|
| 7 | `Sordish Armed Forces: 200.0 thousand troops.` and on the next line, in the same paragraph, in green: `Additional information is located in the "Military" part of the Situations tab` | |
| 8 | `Sordish Armed Forces Loyalty: generally disloyal` | |
| 9 | `State Police: 90.0 thousand members.` | |
| 10 | `State Police loyalty: divided` | |
| 11 | `Secret State Police: 0.0 thousand members.` | yes, its own cover |
| 12 | `Anti-Corruption Police: 0.0 thousand members.` | yes, its own cover |

## How I read the owner (say so in your report, so they can correct it)

1. **Strength** is shown with one decimal and `thousand`, so 0 is `0.0 thousand`.
2. **Militarisation** is a number shown as a word. 0 reads `Nonexistent`. "Lowest for medium" is `0.45` (0.44 still reads `Medium-low`).
3. **Loyalty** wasn't mentioned, so it is copied from the picture: `generally disloyal` (0.2) and `divided` (0.5). The two new police have no loyalty line.
4. **The extra text** sits directly under the Armed Forces troops line.
5. **Pop-up words:** as in the picture, each group's name on its `Strength` line has a dotted underline and a pop-up box; the `Militarisation` line's doesn't. The box says `PLACEHOLDER TEXT` until the owner writes it.
6. **Red Youth and Young Sords** get the same lighter outline and heavier letters as CPS and NFP in the panel.
7. **Locked:** three see-through covers (the Youth Federation's two lines under one, and one over each of the two police). Nothing unlocks them yet.

## Step 1: the tab

1. `startingState()` (`js/state.js`), the owner's starting values (strength in thousands):

```js
// The Defence tab (Round 25). Based on base game: source/scenes/status.scene.dry (@paramilitaries).
rep_youth_strength: 0,      rep_youth_militancy: 0,
red_youth_strength: 10,     red_youth_militancy: 0.45,
young_sords_strength: 30,   young_sords_militancy: 0.45,
armed_forces_strength: 200, armed_forces_loyalty: 0.2,
state_police_strength: 90,  state_police_loyalty: 0.5,
secret_police_strength: 0,
anticorruption_police_strength: 0,
defence_unlocked: { rep_youth: false, secret_police: false, anticorruption_police: false },
```

2. Two word functions in `js/panel.js`. The base engine counts a boundary number as the **lower** band, so use `<=`:

| `militancyWord(x)` | `loyaltyWord(x)` |
|---|---|
| `<= 0.05` Nonexistent | `<= 0.06` completely disloyal |
| `<= 0.14` Very low | `<= 0.19` very disloyal |
| `<= 0.24` Low | `<= 0.31` generally disloyal |
| `<= 0.44` Medium-low | `<= 0.41` mostly disloyal |
| `<= 0.69` Medium | `<= 0.54` divided |
| `<= 1` High | `<= 0.71` mostly loyal |
| above: Very high | `<= 0.95` generally loyal |
| | above: completely loyal |

3. A `drawDefence()` replaces the placeholder for `defence` in `DRAW`. Everything is drawn from `Q` with text nodes. Strength: `x.toFixed(1) + ' thousand'`. A group's name is `partySpan('pfjp' | 'cps' | 'nfp', name, true)`; the existing party rules give the colour and outline. Polls and Situations stay as they are.

**Check:** the 12 rows read exactly as above; names compute to the PFJP, CPS and NFP colours; values are beige, labels green; `Q.red_youth_militancy = 0.44; hud.update()` reads `Medium-low`, `0.45` reads `Medium` (reload after); the long heading wraps without overflowing; no console errors.

**Stop here** and tell the owner to look at the tab.

## Step 2: the pop-up words and the locked covers

1. **Pop-up words** (rows 1, 3 and 5 only): add to the name element the class `keyword`, `data-coloured`, `data-party="<id>"`, `style.setProperty('--keyword-colour', 'var(--party-<id>)')` and `keywordEntry = { summary: 'PLACEHOLDER TEXT' }`. The existing hover code and CSS do the rest. **Don't** give the panel the class `text-area`: only these three names are pop-up words. Call `window.keywords.hide()` when the panel redraws so no box is left behind.
2. **Locked covers**, for each of the three whose `Q.defence_unlocked` flag is not true (treat a missing object as all locked):

```html
<div class="panel-locked">
  <div class="panel-locked-content" inert> …the usual lines… </div>
  <div class="panel-locked-cover">This has not been unlocked</div>
</div>
```

```css
#side-panel { --panel-lock-colour: rgba(8, 7, 5, 0.75); }   /* PLACEHOLDER: the owner: "low opacity" */
#side-body .panel-locked { position: relative; margin: 0 0 0.6em 0; }
#side-body .panel-locked-content .panel-line:last-child { margin-bottom: 0; }
#side-body .panel-locked-cover {
  position: absolute; inset: 0;
  display: flex; align-items: center; justify-content: center;
  padding: 0 0.5em; text-align: center;
  color: var(--heading-colour);
  background: var(--panel-lock-colour);
  border: 1px solid #706a56; border-radius: 0.35rem;
}
```

The cover lies over the whole block: the text underneath shows faintly, and it can't be hovered, tapped or tabbed to.

**Check:** three covers, each with the words readable and centred, at 100% and 200% zoom; hovering `Red Youth` or `Young Sords` on the Strength line shows the box, the Militarisation lines have no underline; with **Hover words Off** there is no underline or box and the colours stay; `Q.defence_unlocked.rep_youth = true; hud.update()` removes that cover and its pop-up then works (reload after); switching tabs leaves no box behind.

**Stop here** and tell the owner to look at the covers and pop-ups.

## Step 3: tidy up and tick

1. Tick Round 25 in `CLAUDE.md` (edit only that line).
2. In `guide/side-panel.md`: add a short "The Defence tab (Round 25)" section, and correct the lines that say Defence stays empty, that paramilitaries are left out, and that the panel never has pop-up words.
3. **Tell the owner** (short, in plain words): what changed; how you read them (the seven points); that the three pop-up texts are still needed; and that **Hover words Off** turns off the new pop-ups (no other Option changes the tab).
