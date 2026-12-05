# Round 18: the owner's changes to the side panel

The owner played Round 17 and sent a screenshot with a list of changes. **This round changes the top-left bar, the panel's look, the Main tab's GNA composition and two small things on the Politics tab.** Nothing else.

**Needs Round 17** (it is built). **Open:** `guide/side-panel.md` (the whole spec as it is after this round: read all of it) and the contrast table in `guide/parties.md`. **Code to read:** `index.html` (the `#hud` and `#side-panel` markup), `js/hud.js`, `js/panel.js`, `js/state.js`, `js/game.js` (only `showBlack()` and `begin()`), and the HUD, roots and side-panel parts of `css/game.css`. **Don't open other guide files.**

## The owner's list (their words, then what it means)

| The owner | What to do |
|---|---|
| "The economy, globe sign, money parts? Get rid of all of that. Replacing that should be Main, Politics, Defence, Polls, Situations." | The globe, the economy block and both number pills are removed. The five tab buttons sit in that dark bar instead (they used to be at the top of the panel). |
| "I want the UI colour of the roots to be the same as the prologue." | The panel is dark, like the prologue's centre panel (not parchment). |
| "If I pressed the emblem of Sordland, the root box hides behind the top buttons, and the top buttons hide behind the emblem." | The crest is a button. See "The three parts, and how they hide" in `guide/side-panel.md`. Pressing again shows them. |
| "Make it so that you can scroll when necessary in the roots box since there clearly isn't enough room." | `#side-body` scrolls (it must visibly work with the bigger text). |
| "Make the titles such as Status much bigger. Make the text bigger as well." | Headings `1.5rem`, text `1.1rem`, tabs `1rem`. |
| "For GNA composition make it go up to down. The player should be able to see how many seats each faction controls. Like NFP, NFP factions, USP, USP factions. Show the % of seats and seat numbers for both the party and the factions." | A vertical list: each party, then its Left, Centre and Right under it, each with a % of the GNA and a seat number. No clicking. |
| "The not formed or banned just looks ugly. Make it just a dropbox, and once the player clicks on it, it shows a semi-title Not formed or banned and then shows the parties." | The new dropbox: a slim bar with an arrow; open, it shows the semi-title and the parties. |
| "For the leader of each party, begin a new line." | Politics, Party leadership: the leader goes under the ideology. |
| "Make PFJP in Internal Factions of the PFJP coloured." | The one party name in a heading that is coloured. |

## Rules for this round

1. **Change only what's listed.** The event box, the results table, the hemicycle and the portrait stay as they are.
2. **Don't write words of your own.** Every word is the owner's or `PLACEHOLDER TEXT`. The only words of ours are the crest's `aria-label` and `title`s for screen readers.
3. **The panel is not an area of text:** no `text-area` class, no keywords. Draw with `textContent`, never `innerHTML`.
4. **Party colours stay exactly as given** (`guide/parties.md`): never lighten or change a colour. The panel is dark, so **USP, NFP, CPS and SLP get a thin white outline, in the panel only** (the owner's answer: one CSS rule, in "The look of the panel" in `guide/side-panel.md`).
5. **British spelling** everywhere (colour, centre).
6. **Stop after each step** so the owner can test. Never touch `Claude Code/`. Don't commit: the owner does.

## Step 1: the top-left bar and the crest button

1. **`index.html`:** replace the contents of `#hud` and the panel's markup with the markup in "The markup" of `guide/side-panel.md`: the crest inside a `<button id="hud-crest-button">`, `#hud-bar-clip` > `#hud-bar` > `#side-tabs`, and `#side-panel-clip` > `#side-panel` > `#side-body`. **Delete the globe, the economy block and the two number pills** (their markup, with their placeholder SVG icons).
2. **`css/game.css`:** delete the rules for the removed parts (`.hud-globe`, `.hud-economy`, `.hud-label`, `.hud-state`, `.hud-number`, `.hud-pill`). Add the geometry variables and the rules in the table in "The geometry" of `guide/side-panel.md`: the crest button, the two clips, the bar, the hidden state (`body.roots-collapsed`), the order of the slides (each transition on the state it goes **to**) and `panel-hidden` for both `#hud-bar` and `#side-panel`. Remove the panel's box-shadow.
3. **Tabs in the bar:** restyle `.panel-tab` as in "The tabs": cream text on the dark bar, `#282828` and bold when active, the prologue's gold on hover. **For now leave the panel's body as it is**, but it is now inside `#side-panel-clip`, with no tab row above it.
4. **`js/hud.js`:** remove `setText` and the four `setText` lines for the status bar; keep the portrait and the `panel.update()` call at the end. Update the file's header comment (it no longer draws a status bar).
5. **`js/state.js`:** remove `hud_label`, `hud_state`, `hud_number_1`, `hud_number_2` and their comment; add `panel_collapsed: false` to the side panel block.
6. **`js/panel.js`:**
   - `update()` toggles `panel-hidden` on **both** `#side-panel` and `#hud-bar` (hidden while `Q.last_results` is `null`), toggles `body.roots-collapsed` from `Q.panel_collapsed`, sets the crest button's `disabled` (no results yet) and `aria-expanded`, and draws the tab buttons into `#side-tabs` as it does now.
   - A click on `#hud-crest-button` flips `Q.panel_collapsed` and calls `update()`. Add the listener once (in `start()` or at load), not on every redraw.
   - `#side-body` keeps its scroll position across redraws, as now.
7. **`js/game.js`:** `showBlack()` adds `panel-hidden` to `#hud-bar` too, without a fade, in the same place it does for `#side-panel`. Neither is in `begin()`'s fade-in list. `'hud'` still fades in as a whole (so the crest fades in with the box).

**Check before you stop:**
- After the results show: the crest, then the tab bar (`Main`, `Politics`, `Defence`, `Polls`, `Situations`, no economy, globe or numbers anywhere) and the panel fade in. **Before the vote** only the crest shows, and clicking it does nothing.
- Click the crest: the panel slides **up behind the bar**, then the bar slides **left behind the crest**, and only the crest is left. Click again: the bar slides out, then the panel slides down. A click halfway reverses with no jump. `Q.panel_collapsed` flips. While collapsed, Tab doesn't land on a hidden tab, and the top menu (Save/Load and the rest) and the event box still work.
- The panel never shows beside or above the bar while it slides (no edge peeking out). If it does, the bar is too narrow: check its `min-width`.
- At **1100, 1280, 1440 and 1920 px** wide the bar never touches the top menu. If it can't fit at some width, follow the rule in `guide/side-panel.md` (hide the whole bar and panel at and below that width; never a single tab); if that width is above 1280 px, stop and tell the owner. Under 900 px the bar and panel are hidden and the crest does nothing.
- Tab switching, the portrait and the event box work as before. No console errors.

**Stop here** and tell the owner to test the crest and the bar.

## Step 2: the dark look, bigger text, scrolling and the dropbox

1. **`css/game.css`:** restyle `#side-panel` and `#side-body` as in "The look of the panel": the prologue panel's gradient and `#706a56` edge, `--text-colour` and `--heading-colour` (set on `#side-panel`), `--panel-text-size: 1.1rem`, `--panel-heading-size: 1.5rem`, headings with `letter-spacing: 0.08em`, line paragraphs `0.6em` apart. Remove the old parchment variables the panel used (`--panel-bg-colour` from the event box, the black text, the teal hover rules, `--panel-dropbox-edge`, `--panel-gna-*`, `--panel-tab-inactive`).
2. **Scrolling:** `#side-body` is `flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain`, with a thin `#706a56` scrollbar. The panel is `overflow: hidden`.
3. **The dropbox:** replace `dropbox()` in `js/panel.js` and its CSS as in "The 'not formed' dropbox": a `<details class="panel-dropbox">` whose `<summary>` is a slim bar with only a CSS arrow (flipping when open, with `title` and `aria-label` `Not formed or banned`), and a `div.panel-dropbox-body` holding the semi-title `Not formed or banned` and the party lines, fading in. Its state is still `Q.panel_open[key]`, and a redraw must not close it. Drop the old summary text, border box and `▸ ▾` characters.
4. **The outline:** add the white-outline rule for `.party-name.usp`, `.nfp`, `.cps` and `.slp` inside `#side-panel`, the CSS block in "The look of the panel" in `guide/side-panel.md`. CSS only; don't touch any colour or anything outside `#side-panel`.
5. Keep every other line of the tabs as it is for now (the GNA row and the leader lines change in Step 3).

**Check before you stop:**
- The panel is dark like the prologue's panel and the text is clearly bigger; `Status` and `Government` are much bigger than the lines under them. Long headings wrap onto two centred lines, not off the edge.
- **Scrolling:** make the window short (about 600 px high) or open the Politics tab: the panel's body scrolls with the mouse wheel and a thin scrollbar, the tabs stay put, and the page behind doesn't scroll with it.
- The dropbox: closed it is a slim bar with an arrow in the middle and no words; click it and the semi-title `Not formed or banned` and the parties appear under it (the arrow turns up); click again and it closes. Opening it on the Politics tab, switching to Main and back keeps each dropbox's state. A redraw (`hud.update()` in the console) doesn't close it.
- Party colours are the owner's, unchanged (`getComputedStyle(span).color` is the same as before the outline). **USP, NFP, CPS and SLP have a thin white outline and can be read; PFJP, WPB, BFP, SWFP, ZVP, NSDAAAP and IND have none.** Open the dropboxes and check CPS and SLP there. Party names outside the panel (the prologue, the results) are as before.
- No console errors.

**Stop here** and tell the owner to look at the outlines, the sizes and the dropbox.

## Step 3: the GNA composition list and the Politics tab

1. **`js/panel.js` (Main tab):** replace the row of cells and the click with the vertical list in "GNA composition: a vertical list with seats". Delete `GNA_ROW_MIRRORED`, the `.panel-gna-*` code and `Q.panel_gna_party` (also from `js/state.js`). Add a small helper for the seat split and the `x.x% (n seats)` text (`1 seat`, `2 seats`). The dropbox under the list stays (new look from Step 2). The list follows `Q.parliament_order`, so IND ends up last, under WPB: no special case, no switch.
2. **Politics, Party leadership:** each entry becomes two lines, `ABBR: ideology` and, after a line break, `(leader)`, as in "Party leadership". The dropbox entries too.
3. **Politics, Internal factions:** the heading's `PFJP` is a coloured `party-name pfjp` span. `heading()` has to take pieces of text and spans, not just a string. No other heading changes.

**Check before you stop:**
- 1949 reads, top to bottom: **NFP 1.2% (3 seats), USP 44.4% (111 seats), PFJP 50.4% (126 seats), WPB 1.6% (4 seats), IND 2.4% (6 seats)**, with Left, Centre and Right under each except IND: NFP 0.4% (1 seat) each; USP 14.8% (37 seats) each; PFJP 16.8% (42 seats) each; WPB 0.8% (2 seats), 0.4% (1 seat), 0.4% (1 seat). Party seats add to 250 and each party's three factions add to its line.
- Console tests: `Q.parties.push('zvp'); Q.zvp_seats = 10; Q.zvp_r = 4; panel.update()` adds `ZVP: 4.0% (10 seats)` with `Left: 1.6% (4 seats)`, `Centre: 1.2% (3 seats)`, `Right: 1.2% (3 seats)`, and ZVP leaves the dropboxes (reload afterwards). `Q.gna_factions = { usp: { left: 50, centre: 30, right: 31 } }; panel.update()` makes USP's factions `20.0% (50 seats)`, `12.0% (30 seats)` and `12.4% (31 seats)` (`delete Q.gna_factions` afterwards).
- **Nothing in the list is clickable:** click `IND`, a party line and a faction line: nothing changes, no pointer cursor, no console message. Nothing is dotted. `IND` is plain; the other abbreviations are bold and coloured (USP, NFP and the other two with the white outline from Step 2); the faction lines have no colour.
- Politics: under each party the leader is on its own line (`(PLACEHOLDER TEXT)`; `(No Leader)` for IND), in the main list and in the dropbox. The heading `Internal factions of the PFJP` has `PFJP` in light blue and nothing else in it is coloured. The other headings are plain.
- The Main tab (President, Speaker, Party funds, the date, the next election) is as before. No console errors.

**Stop here** and tell the owner to test the Main and Politics tabs.

## Step 4: the checklist and the tick

1. Run `guide/checklist.md`'s "The side panel, after Round 18" section. (The Round 13 and Round 17 lines about the old status bar and the clickable GNA row are marked as replaced: skip those.) Fix what fails, and stop and tell the owner if something needs their decision.
2. Tick Round 18 in `CLAUDE.md` (edit only that line).
3. **Tell the owner** (short, in plain words):
   - What they can see now: the tabs in the bar, the crest that hides and shows the tabs and the panel, the dark panel with bigger text and scrolling, the new dropbox, the vertical GNA list with seats, the leaders on their own line and the coloured `PFJP` in that heading.
   - **Contrast:** USP, NFP, CPS and SLP are hard to read on the dark panel, so, as the owner asked, they have a thin white outline (in the panel only; the colours themselves are untouched). The other six parties have none. USP in the prologue and elsewhere is not outlined (not asked).
   - **The wallet number is gone:** **Party funds** on the Main tab (`Q.party_funds`, still the base game's 2 as a `// PLACEHOLDER`) is the only money display now.
   - **The GNA list order and IND:** top to bottom NFP, USP, PFJP, WPB, then IND under WPB, as the owner asked. **IND has no Left, Centre or Right, and pressing it does nothing** (nothing in the list is clickable).
   - **The faction seats are a placeholder** (each party's seats split into three, the biggest group first; the numbers always add up). `Q.gna_factions` takes the real ones later.
   - **The closed dropbox has only an arrow** (the label appears when it opens); it is easy to put a word on it.
   - **Headings:** `PFJP` in `Internal factions of the PFJP` is coloured now; no other heading has a party name.
   - **Options:** none of them changes the panel, the bar or the crest.
   - Under 900 px wide the bar and the panel are hidden (and from a wider width, if the tab bar had to give way to the top menu: say which).
   - Anything odd you found and left alone.
