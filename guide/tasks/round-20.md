# Round 20: the owner's second round of changes to the side panel

The owner played Round 18 and sent a picture and a list. **This round changes the tab bar (two lines, with the date and Party funds in its spare room), where the panel sits (centred, joined to the bar), the panel's colours, the GNA composition (click a party to see its factions) and the "not formed" lines.** Nothing else.

**Needs Round 18** (it is built). **Open:** `guide/side-panel.md` (the whole spec as it is after this round: read all of it) and the colour table in `guide/parties.md`. **Code to read:** `index.html` (`#hud` and `#side-panel-clip`), `js/panel.js`, `js/state.js`, and the HUD and side-panel parts of `css/game.css`. **Don't open other guide files.**

## The owner's list (their words, then what it means)

| The owner | What to do |
|---|---|
| "make the white outline much smaller" | The outline on USP, NFP, CPS and SLP in the panel goes from 1 px to **0.5 px** (one variable). |
| "Use the green colour for the text instead of the current one for the roots box. Use the yellow colour for any terms hovered over" | The panel's text is Suzerain's green (`#62b78a`, `--link-colour`). Anything the player can click in the panel goes the hover yellow (`#f9dd6f`) when hovered. |
| "colour for IND is d4d4d4" | `--party-ind` becomes `#d4d4d4`; `IND` is coloured in the panel. |
| "For the topbar for the roots: give it a second line" | The tab bar has two lines of tabs: **Main, Politics, Defence** over **Polls, Situations**. |
| "Have the roots box itself extend from the topbar of the roots" | The panel hangs straight under the bar: no gap, the same right edge, one shape. |
| "I do believe you'll have space there, if there is space replace the location of the date in the spare area. Just shorten the month to 3-4 letters depending on how good it looks (like doing june instead of jun, or nov instead of nove)" | The date moves from the Main tab into the spare room on the bar's second line, with a short month (`Nov 1949`, `June 1950`). |
| "If there is still space then also do party funds. Legit use the same symbol and give it the green colour for the text" | Party funds moves there too, as the banknote symbol and the number in green. |
| "For the GNA composition: it should be if the player clicks the party abbreviation it reveals its factions composition, the composition of factions shouldn't be shown by default, plus there is no dropbox for that" | The factions are hidden. Clicking a party's abbreviation shows or hides its Left, Centre and Right. No dropbox, no arrow. |
| (picture) "Top bar: Shouldn't overlap" and "Root box" | The bar must not run into the election box. |
| "can you try to centre the roots box a bit, so there's roughly the same space between the end of the screen and the election results UI?" | The panel is centred in the left column: the same space on its left and on its right. |
| "if the party is not formed, in the dropbox make the text opacity less than 100%" | Party lines inside the "not formed" dropboxes are dimmed. |

## What the owner's picture shows

A window about 1700 px wide. The bar's right end reaches **over the left edge of the election box** (it ends at about 29% of the window's width, and the box starts at 26%). The panel sits against the left edge (a few px away) and leaves a wide gap on its right. The owner wrote "Top bar: Shouldn't overlap" by the bar's end and "Root box" by the panel. (If the owner has saved the picture in `Claude Code/Sordish Democracy Assets/References/Game screen/`, look at it; the numbers here are enough.)

**Why a second line:** five tabs in one row need about 330 px, so the bar can't fit in the column beside the box. Three tabs per row do fit, and the second row has room left over (the owner's "spare area").

## How I read the owner (say so in your report, so they can correct it)

1. **"Second line" means the tabs go on two rows** (not a separate strip). Row 1: Main, Politics, Defence. Row 2: Polls, Situations, then the date and Party funds on the right.
2. **"The same symbol" is the banknote** from the owner's Suzerain picture (`References/Game screen/Suzerain box and HUD (owner's circles).png`: the money icon beside the green 9). The number is green, there is no cream pill (green on cream would be hard to read; on the dark bar it's fine).
3. **"Any terms hovered over" means the things that can be clicked** in the panel: the party abbreviations in the GNA list. Text that can't be clicked doesn't react. (The tabs and the dropbox bar already go gold on hover.)
4. **"The text" is the body text** (lines and labels). The headings (`STATUS`, `GOVERNMENT`...) keep their parchment colour, and party names keep their party colours.
5. **Banned parties are dimmed too** (BFP is in the same dropbox as the not formed ones).
6. **Several parties can be open at once** in the GNA list; clicking again closes it.
7. **IND's colour** (`#d4d4d4`) is used for the seats, the table's colour box and the `IND` abbreviation in the side panel. It is **not** used for the `IND` label in the results table: that sits on parchment, where `#d4d4d4` is nearly invisible (about 1.2 : 1), so it stays plain.

## Rules for this round

1. **Change only what's listed.** The event box, the results table, the hemicycle, the portrait and the pop-up boxes (Round 19) stay as they are.
2. **Don't write words of your own.** The date and funds have no label (the symbol and the number only). The funds get `title="Party funds"` (the owner's term) and an `aria-label` for screen readers.
3. **Colours:** the only colour the owner gave is IND's. The panel's text colour is the green already in the game. Don't change any other party colour.
4. Draw with `textContent`, never `innerHTML` (the banknote is static SVG markup in `index.html`).
5. **Options:** none of them changes any of this. Tell the owner (they asked to be reminded).

## Step 1: the bar, the date and funds, and where the panel sits

1. **`index.html`:** the bar's contents become two tab rows and a status area (the markup is in `guide/side-panel.md`, "The markup"). The banknote is a small inline SVG in cream (`--hud-cream`), about `1.1em` tall, `aria-hidden`, drawn like the owner's picture's icon (a stack of notes; `<!-- PLACEHOLDER -->`).
2. **`css/game.css`:** the geometry in `guide/side-panel.md` ("The geometry"): `--roots-gap`, `--bar-height` (as tall as the crest), `--panel-top` (where the bar ends). Then:
   - **The bar:** exactly `--bar-height` tall, from the crest's top edge down. Its right edge is the panel's right edge. It has the panel's edge colour on its top and right (`1px solid #706a56`), its top-right corner rounded (`0.9rem`), its **bottom-right corner square**, and the panel's top colour as its background (`rgba(2, 2, 2, 0.97)`) so there is no seam where they join.
   - **The panel:** the clip starts at `--panel-top` (the bar's bottom edge) and at `left: var(--roots-gap)`; the panel inside it has **no top border and a square top-right corner** (it is the bar's continuation); its other edges and corners are as they are. The crest-button slide still works: the panel slides **up into the bar's bottom edge**, then the bar slides behind the crest.
   - **The tabs:** two rows (`.tab-row`), the first three tabs in row 1 and the last two in row 2, each row `display: flex`, left-aligned. The tabs look as they do now.
   - **The status area** (`#hud-status`) is in the bar's second row, right-aligned (`position: absolute; right: 0.9rem` in the row's height, or a grid: the way you prefer). Date in cream, the same size as the tabs. Funds: the banknote then the number, **bold, `var(--link-colour)`**, a gap of about `0.3rem`.
3. **`js/panel.js`:** draw the tabs into the two rows (`tabs.textContent = ''` becomes both rows); `var SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'June', 'July', 'Aug', 'Sept', 'Oct', 'Nov', 'Dec'];` (`// PLACEHOLDER: the owner: "3-4 letters depending on how good it looks"`); `update()` sets `#hud-date` to `SHORT_MONTHS[Q.month - 1] + ' ' + Q.year` and `#hud-funds-number` to `Q.party_funds` (the funds' `aria-label` is `Party funds: ` and the number). The long month in the `Next election` line is **unchanged**.
4. **The Main tab keeps a copy of both** for narrow windows: under `Status`, `<p class="panel-line panel-status-copy date">November 1949</p>` (the long month, as now) and `<p class="panel-line panel-status-copy funds">Party funds: 2</p>`. **CSS decides which copy shows** (no JavaScript measuring, so nothing flashes): `.panel-status-copy { display: none; }`, and two media queries at the widths you measure (below) that hide `#hud-date` / `#hud-funds` and show the matching copy. The date and the funds are therefore **always on screen exactly once**: in the bar if they fit, otherwise on the Main tab.
5. **Narrow windows (replaces Round 18's rule).** The bar's right edge is the panel's right edge, so it can never touch the election box or the top menu. Measure in Chrome and set:
   - **The tab text** `font-size: clamp(0.8rem, ..., 1rem)` (and the padding) so **row 1 fits the bar's inner width with at least `0.4rem` to spare at every visible width.** Never below `0.8rem`; never hide a single tab.
   - **The bar and panel hide** (`display: none` on `#hud-bar-clip` and `#side-panel-clip`, `pointer-events: none` on the crest button) at and below the first width where row 1 doesn't fit at `0.8rem` (expected about 1200 px; it replaces the 1229 px query). **If that width is above 1280 px, stop and tell the owner the number** instead of hiding.
   - **The date's width:** the first width where `#hud-date` fits in row 2's spare room with at least `0.5rem` to spare; below it the bar's date hides and the Main tab's copy shows. **The funds' width** is the first width where the date **and** the funds both fit (it is the larger of the two); below it the funds hide in the bar and show on the Main tab. So between the two widths the date is in the bar and the funds are on the Main tab.
6. **Check** (play to the results, or use Skip Prologue; test at about 1730, 1440, 1280 and 1100 px wide, and say the widths you set):
   - The bar and the panel are one shape: no gap between them, the same right edge (within 1 px), the bar's right end **clear of the election box**; no overlap with the top menu.
   - The space on the panel's left equals the space on its right (within a few px), at every width where it shows.
   - Row 1 `Main`, `Politics`, `Defence`; row 2 `Polls`, `Situations` and, on the right, `Nov 1949` and the banknote with `2` in green, where they fit. Where they don't, `November 1949` and `Party funds: 2` are on the Main tab instead. Never both, never neither.
   - `Q.month = 6; Q.year = 1950; hud.update()` shows `June 1950` in the bar; `Q.party_funds = 12; hud.update()` shows `12` (reset afterwards with `Q.month = 11; Q.year = 1949; Q.party_funds = 2; hud.update()`).
   - The crest still hides and shows everything: the panel slides up into the bar, then the bar slides behind the crest.
   - Clicking a tab still works and the active tab is still bold on `#282828`.

**Stop here** and tell the owner to look at the bar, its second row, the date and funds, and where the panel sits.

## Step 2: the colours and the dimmed lines

1. **The outline:** put the width in a variable on `#side-panel` (`--panel-outline-width: 0.5px;  /* PLACEHOLDER: the owner: "much smaller" */`) and build the eight `text-shadow` offsets from it with `calc()` (the rule is in `guide/side-panel.md`). Same four parties, same panel-only scope.
2. **The text colour:** `#side-panel { --panel-text-colour: var(--link-colour); }` and the panel's `color` uses it (it was `var(--text-colour)`). **Headings keep `var(--heading-colour)`** and the semi-title keeps `var(--muted-text-colour)`. Party names keep their party colours.
3. **Hover:** inside the panel, anything clickable goes `var(--button-hover-text-colour)` (`#f9dd6f`) on hover and `var(--button-pressed-text-colour)` when pressed: the GNA abbreviations (Step 3). Nothing else in the panel reacts to hover.
4. **IND:** in `css/game.css` set `--party-ind: #d4d4d4;` (delete the "PLACEHOLDER: the owner hasn't given one" comment). The seats and the table's colour boxes already use the variable. In `js/panel.js` `partySpan()` gives IND the class `party-name ind` like the others (it used to leave it plain), and add `#side-panel .party-name.ind { color: var(--party-ind); }`. **Do not add a global `.party-name.ind` rule** (the results table's `IND:` label would turn nearly invisible on parchment). IND gets no white outline.
5. **The dimmed lines:** `--panel-unformed-opacity: 0.6;  /* PLACEHOLDER: the owner: "less than 100%" */` and `#side-body .panel-dropbox-body .panel-line { opacity: var(--panel-unformed-opacity); }`: every party line inside a "not formed or banned" dropbox (Inter-party relations, Party leadership and GNA composition), **including its coloured abbreviation and its white outline**. The semi-title and the arrow bar stay at full strength.
6. **Check:**
   - Panel body text is `rgb(98, 183, 138)` (computed); the headings are still parchment; party names are their own colours; the abbreviations' outline is visibly thinner (0.5 px) and USP, NFP, CPS and SLP are still readable.
   - `IND` is `#d4d4d4` in the panel's lists; the hemicycle's IND seats and the table's IND colour box are `#d4d4d4`; the table's `IND:` label is as before (plain).
   - Open each dropbox: its party lines are dimmed (computed `opacity` `0.6`), the semi-title isn't. `Q.parties.push('zvp'); panel.update()` moves ZVP out of the dropboxes and into the main list at full strength (reload afterwards).
   - No other colour changed: the results table, the event box and the prologue look exactly as before.

**Stop here** and tell the owner to look at the colours.

## Step 3: the GNA composition: click a party to see its factions

The spec is "GNA composition: click to reveal" in `guide/side-panel.md`. In short:

1. **By default only the party lines show** (`ABBR: x.x% (n seats)`); the Left, Centre and Right lines are not there.
2. **The abbreviation is the control.** For every party except IND it is a `<button type="button" class="party-name usp panel-gna-toggle">` styled as plain bold text (no border, no background, no padding, `font: inherit`, `cursor: pointer`, the party's colour and the outline as now), with `aria-expanded` and `aria-controls` pointing at that party's factions block. **IND is not a button**: a plain bold `<span class="party-name ind">`, no pointer, no hover, **pressing it does nothing** (the owner, Round 18, still holds: no factions, so nothing to show).
3. **Clicking** adds or removes the party's id in **`Q.gna_open`** (an array; `[]` at the start), redraws, keeps the panel's scroll position and puts the keyboard focus back on the same button. The factions block is the same three lines as before (same numbers, same placeholder split, the same `Q.gna_factions` override). Several parties can be open at once.
4. **No dropbox, no arrow and no label** for this: not a `<details>`, nothing but the abbreviation. The "not formed" dropbox at the end of the GNA list is unchanged (apart from the dimming).
5. **Hover:** the abbreviation goes the hover yellow (`#f9dd6f`); pressed, `#d4bc5e`. A visible focus ring in `--hud-cream` (`outline: 2px solid`, `outline-offset: 2px`).
6. When a party's factions open from a click, they fade and slide in as the dropbox's parties do (`0.2s`, the same `panel-dropbox-in` keyframes, only on the click, not on a redraw).

**Remove** the old code that always drew the factions and the CSS that only fitted it, if any is left. Add `gna_open: []` to `startingState()` (`js/state.js`, with the other panel values).

**Check:**
- The Main tab shows `NFP`, `USP`, `PFJP`, `WPB`, `IND` with their % and seats and **no** Left / Centre / Right lines.
- Click `USP`: Left 14.8% (37 seats), Centre 14.8% (37 seats), Right 14.8% (37 seats) appear under it, in order, and `Q.gna_open` is `['usp']`. Click `PFJP` too: both are open. Click `USP` again: it closes.
- Click `IND`, a faction line, a party's percentage: nothing happens (no pointer cursor, no console message). The abbreviations of USP, NFP, PFJP and WPB show the pointer and go yellow on hover; IND doesn't.
- Switch to Politics and back, run `hud.update()`, collapse and show with the crest: the open parties stay open. `JSON.stringify(Q)` works and a save/load keeps them.
- Tab to a party's abbreviation, press Enter: it opens and focus stays on it.
- `Q.gna_factions = { usp: { left: 50, centre: 30, right: 31 } }; panel.update()` then open USP: 20.0%, 12.0%, 12.4% (`delete Q.gna_factions` afterwards).
- Keyboard-only and screen-reader: the button's name is the abbreviation.

**Stop here** and tell the owner to test the GNA list.

## Step 4: the checklist and the tick

1. Run `guide/checklist.md`'s "The side panel, after Round 20" section. (The lines in "after Round 18" that say the GNA list is always open, nothing is clickable, the bar is in one row, IND is plain or the outline is 1 px are replaced by it: skip them.) Fix what fails, and stop and tell the owner if something needs their decision.
2. Tick Round 20 in `CLAUDE.md` (edit only that line).
3. **Tell the owner** (short, in plain words):
   - What they can see now: the two-row bar with the date and Party funds, the panel joined to it and centred, the green text and yellow hover, the thinner outline, IND's colour, the dimmed not-formed lines, and the GNA list that opens when you click a party.
   - **How you read them** (the seven points above), so they can correct any.
   - **The widths:** the width below which the bar and panel hide, the width below which the funds move to the Main tab and the width below which the date does.
   - **Party funds is the banknote** and the number is green with no pill; the banknote is drawn as a placeholder.
   - **The outline is 0.5 px**; on a screen that isn't high-resolution it may look faint. It is one number (`--panel-outline-width`).
   - **IND's `IND:` label in the results table is still plain** (nearly invisible on parchment); the seats and box use `#d4d4d4`.
   - **Options:** none of them changes the panel, the bar or the crest.
   - Anything odd you found and left alone.
