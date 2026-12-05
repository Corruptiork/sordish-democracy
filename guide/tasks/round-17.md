# Round 17: the side panel (Main and Politics tabs)

> **Round 18 changed parts of this panel** (`guide/tasks/round-18.md`): the tabs moved into the top-left bar, the panel is dark, the GNA composition is a vertical list, and the dropbox has a new look. This file is history; `guide/side-panel.md` describes the panel as it is now.

The owner's empty "roots" column becomes a status panel with five tabs, like the base game's status sidebar as Dynamic Social Democracy shows it. The owner is describing it in steps. **This round is the first one: the Main and Politics tabs.** Defence, Polls and Situations are made as tabs but stay empty.

**Needs Rounds 13 and 14** (the game screen and the results). Round 15 is done; **do Round 16 first** (it's the next unticked task; it edits the prologue and the glossary, not the files this round uses).

**Open:** `guide/side-panel.md` (the whole spec: read all of it) and `guide/parties.md` (the five new parties and their colours). View the owner's pictures in `Claude Code/Sordish Democracy Assets/References/Side panel (DSD)/` (they show DSD's German parties: copy the layout, none of the words). **Code to read:** `js/state.js`, `js/parties.js`, `js/hud.js`, `js/game.js`, `js/election.js` (only `finishElection`'s next-election lines), the game-screen and party parts of `css/game.css`, and the game screen's markup in `index.html`. **Don't open other guide files.**

## Rules for this round

1. **Change only what's listed.** The event box, the results table, the hemicycle, the status bar and the portrait stay as they are (the hemicycle's order list gets longer, which changes nothing you can see).
2. **Don't write words of your own.** Every word is the owner's or `PLACEHOLDER TEXT`. Numbers you'd have to invent are marked `// PLACEHOLDER`.
3. **The panel is not an area of text:** never give it the class `text-area`; no keywords appear in it. Draw with `textContent`, never `innerHTML`.
4. **Party names are coloured** by the panel's own code (`<span class="party-name pfjp">`), except in headings. `IND` is plain.
5. **British spelling** everywhere (Defence, colour, centre).
6. **No Weimar or German content** from the owner's DSD pictures.
7. **Never add a party to `Q.parties`** and never change a vote, seat or election value (apart from the one comment in Step 1, point 9).
8. **Stop after each step** so the owner can test. Never touch `Claude Code/`.

## Step 1: the new parties, the data, and the panel with its tabs and the Main tab

1. **`js/parties.js`:** add the five new parties exactly as `guide/parties.md` says (BFP, SWFP, SLP, ZVP, NSDAAAP).
2. **`css/game.css`:** the five new colour variables, and the `.party-name`, `.seat` and `.box` rules for each new party, as `guide/parties.md` says.
3. **`js/state.js`:** add the "side panel" block of `Q` values from `guide/side-panel.md`, and replace the existing `parliament_order` line with the full eleven-party order given there. (`drawHemicycle` already keeps only the parties in `Q.parties`, so the hemicycle looks the same: check it does.)
4. **`js/hud.js`:** add `window.hud.leaders = LEADERS;` and, at the end of `update()`, `if (window.panel) window.panel.update();`. Nothing else changes in this file.
5. **`index.html`:** add the panel's markup and the `<script src="js/panel.js">` tag after `js/hud.js` (both are in `guide/side-panel.md`).
6. **`js/panel.js` (new):** `window.panel = { start, update }`.
   - `start()` fills `Q.president` and `Q.speaker` if they are `null` (see "President and Speaker").
   - `update()` shows or hides the panel (it shows only when `Q.last_results` is not `null`), draws the five tab buttons with the right one active, and draws the active tab into `#side-body`. Clicking a tab sets `Q.panel_tab`, redraws and scrolls the body to the top.
   - **Main tab:** exactly the lines in "The Main tab" of `guide/side-panel.md`, including the GNA composition (cells, the reversed order, one or two rows, the click that shows a party's left / centre / right split) and its "Not formed or banned" dropbox.
   - **Politics tab:** for now draw only `PLACEHOLDER TEXT` (Step 2 does it).
   - **Defence, Polls and Situations:** only `PLACEHOLDER TEXT`.
   - Keep the base-game comment style: a short comment naming `status.scene.dry` and `#stats_sidebar` as what it's based on.
7. **`css/game.css`:** the panel's styles (position and size, parchment, tabs, headings, lines, the GNA cells, the dropbox, the fade, hidden under 900 px). Every size and shade is a CSS variable or marked `/* PLACEHOLDER */`.
8. **`js/game.js`:** call `window.panel.start()` in `window.game.begin()` before the first draw, and make `showBlack()` hide the panel (`classList.add('panel-hidden')`). The panel is **not** in `begin()`'s fade list: it appears with the results.
9. **`js/election.js`:** `finishElection` sets the next election 48 months on and marks it `// PLACEHOLDER` ("ask the owner"). **The owner has now confirmed four years**, so change only that comment to say so (`// the owner: four years from the first election`). Check the panel shows **November 1953**; if the sum gives anything else, fix it.

**Check before you stop:**
- Before the vote (the "The 1949 Election" box) there is **no panel**, and the box looks as before. After "May we do our best…" the results show **and the panel fades in** on the left (about 1 s).
- The panel doesn't touch the status bar, the portrait or the event box at window widths of 1100, 1440 and 1920 px. Under 900 px it is hidden. It scrolls inside itself when it is taller than the space.
- **Tabs:** Main, Politics, Defence, Polls, Situations; the clicked one is active; Defence, Polls and Situations (and Politics, for now) show only `PLACEHOLDER TEXT`.
- **Main tab**, in order: heading `Status`; `November 1949`; `Party funds: 2`; `PFJP position: Majority Government` (PFJP in blue); `Internal dissent: PLACEHOLDER TEXT`; heading `Government`; `President: …` with the chosen leader's full name in blue and `(PFJP)` bold in blue; `Speaker: …` the other leader; `GNA composition:` with **NFP 1.2%, USP 44.4%, PFJP 50.4%, WPB 1.6%, IND 2.4%** in one row, in that order (NFP's name brown, USP purple, PFJP blue, WPB gold, IND plain); the dropbox `Not formed or banned` (closed) holding `BFP: banned`, `CPS: not formed`, `SWFP: not formed`, `SLP: not formed`, `ZVP: not formed`, `NSDAAAP: not formed` in that order; `Next election: November 1953`.
- Both leaders: play (or Skip Prologue) once with Richter and once with Suheil; the President and Speaker swap. In the console, `Q.president = null; Q.speaker = null; Q.spirit_richter = 0; Q.spirit_suheil = 1; panel.start(); panel.update()` does the swap without replaying.
- **Click `USP`** in the row: three lines under it, `USP: 44.4% of the GNA`, `Left: 14.8%`, `Centre: 14.8%`, `Right: 14.8%`. Click `PFJP`: it switches (16.8% each). Click `PFJP` again: it hides. Open the dropbox, click a tab and come back: it is still open.
- **Two rows:** in the console, `Q.parties = ['pfjp','usp','nfp','wpb','ind','zvp','slp','cps']; panel.update()` shows two rows of four, nothing cut off; ZVP, SLP and CPS show `0.0%`. Then `Q.parties = ['pfjp','usp','nfp','wpb','ind']; panel.update()` puts it back. (Reloading also puts everything back.)
- `Q.pfjp_position = 'opposition'; panel.update()` shows `PFJP position: Opposition`.
- **No keywords:** nothing in the panel has a dotted underline except the clickable GNA abbreviations; hovering over its text shows no summary box.
- Options: **Event images Off** hides only the portrait; **Hover words** changes nothing in the panel.
- `JSON.stringify(Q)` still works (nothing in the panel's state is a function or an element). No console errors.

**Stop here** and tell the owner to test the Main tab: the date and the funds line, the President and Speaker lines, the GNA composition (one row, the order, a click on each party, the dropbox) and Next election. Tell them the three things you assumed, so they can confirm them: the GNA row is mirrored (right-wing parties on the left, like the hemicycle), PFJP sits between SLP and ZVP, and the Speaker is also PFJP.

## Step 2: the Politics tab

Draw the Politics tab exactly as "The Politics tab" in `guide/side-panel.md` says: **Inter-party relations**, **Party leadership** (each with its "Not formed or banned" dropbox) and **Internal factions of the PFJP**.

**Check before you stop:**
- **Inter-party relations:** the heading; `WPB: PLACEHOLDER TEXT`, `USP: PLACEHOLDER TEXT`, `NFP: PLACEHOLDER TEXT` (abbreviations bold and coloured); no IND and no PFJP; the dropbox holds `BFP: banned`, `CPS: not formed`, `SWFP: not formed`, `SLP: not formed`, `ZVP: not formed`, `NSDAAAP: not formed`, in the owner's order (BFP, CPS, SWFP, SLP, ZVP, NSDAAAP).
- **Party leadership:** `IND: Centre-left to centre-right (No Leader)`, `WPB: Regional, Left (PLACEHOLDER TEXT)`, `USP: Alphonso Reformism (PLACEHOLDER TEXT)`, `NFP: Ultranationalism (PLACEHOLDER TEXT)`; the dropbox holds BFP, CPS, SWFP, SLP, ZVP and NSDAAAP in the same format with their own ideology words.
- **Internal factions of the PFJP:** the heading (**PFJP not coloured**), then `Liberals`, `Social Democrats` and `Communists`, each `… strength: PLACEHOLDER TEXT, dissent: PLACEHOLDER TEXT`. In the console, `Q.factions_left = ['communists']; panel.update()` makes the last one `Communists: This faction has left the party` (nothing else on that line); `Q.factions_left = []; panel.update()` puts it back.
- Console tests: `Q.usp_relation = 45; panel.update()` shows `USP: neutral`; `Q.banned_parties = []; panel.update()` makes BFP say `not formed`; `Q.parties.push('zvp'); panel.update()` moves ZVP out of the dropboxes into the main lists: in Inter-party relations and Party leadership it now sits after WPB and before USP, and in the GNA row (Main tab) between USP and PFJP. Reload afterwards. Each list keeps the owner's order, and the three dropboxes keep their open or closed state when you switch tabs.
- The Main tab still works; the panel's tab choice and the open dropboxes survive a redraw (`hud.update()`).
- No console errors.

**Stop here** and tell the owner to test the Politics tab.

## Step 3: the checklist and the tick

1. Run `guide/checklist.md`'s "The side panel (Round 17)" section. Fix what fails, and stop and tell the owner if something needs their decision.
2. Tick Round 17 in `CLAUDE.md` (edit only that line).
3. **Tell the owner** (short, in plain words):
   - What they can see now, and that **Defence, Polls and Situations are empty tabs** waiting for their words, as are the real relation words, the leaders' names, the factions' strength and dissent, and the numbers behind **Party funds** (it shows the base game's 2 as a `// PLACEHOLDER`; the status bar's wallet number is still its own value).
   - **The panel only appears once the 1949 results show**, because before the vote the GNA is the old one and the PFJP isn't yet a majority government. It is one condition to change if they want it earlier.
   - **Contrast** (the same warning as for the party colours, `guide/parties.md`): the panel is parchment like the event box, where the PFJP, WPB, BFP, SWFP, ZVP and NSDAAAP colours are hard to read (BFP almost invisible), and USP, NFP, CPS and SLP are fine. It is one colour variable if they'd like it dark.
   - **Bludish Freedom Party** is now a party with the owner's gold, so wherever that name appears in text (it is also a pop-up word) it takes the colour, and goes a little lighter on hover (Round 16's list is in the game).
   - **Headings stay plain:** DSD colours the party name in "Internal factions of the SPD"; the owner's rule says titles aren't coloured, so "Internal factions of the PFJP" isn't. It's one rule to change.
   - **Options:** none of them changes the panel (Event images hides only the portrait; Hover words has nothing to hide here).
   - Under 900 px wide the panel is hidden, like the portrait.
   - Anything odd you found and left alone.
