# Sordish Democracy: guide for Claude Code

## How this guide works (it saves tokens)

- This file loads by itself at the start of every session. **Don't open it again with Read.**
- The detail lives in small files in `guide/`. **Only open the files your current task names**, and don't open the others "for context".
- **Don't re-read a file you've already read in this session** unless it has changed.
- Your work is in the **task list** at the bottom. Do the next unticked task, one step at a time, and stop after each step so the owner can test.

---

## What this project is

- A browser game (plain HTML/CSS/JS) that works like a **mod** of *Social Democracy: An Alternate History* by Autumn Chen (MIT licence), called **"the base game"** in this guide.
- It's set in **Sordland**, the country from *Suzerain*, instead of Weimar Germany. It borrows from two other mods of the base game: **Dynamic Social Democracy (DSD)** and **Germany to Save (GtS)**.
- Done so far: the **Introduction UI** (the opening sequence, the main menu and its buttons). The **Prologue UI** is built up to choosing the party leader. The owner's easter egg (the Denis Stahler video and the Communist Larper scene) is done, and so are keywords with hover summaries (GtS style). The keyword rule (keywords only in areas of text) is done too. The owner's whole prologue (Round 10) is done too. The first election (Round 11) and the temporary Skip Prologue button (Round 12) are built too. The game screen, the party colours and the results format are built too (Rounds 13 and 14). Dark mode only, the Animations and Background options removed, coloured keywords with `*` endings, no keywords inside the summary box and a Hover words option are built too (Round 15). The owner's tidied prologue wording and their real list of pop-up words with `homeland` removed are built too (Round 16). The side panel in the left "roots" column is built too (Round 17: Main and Politics tabs; the owner will describe Defence, Polls and Situations later). The owner's Round 18 changes to that panel (the tabs in the top-left bar, the crest as a hide-and-show button, the dark look and bigger text, the vertical GNA list, the new dropbox) and Round 19 (the new look of the keyword pop-up box and the Richter pop-up) are built too. Round 20 (the owner's second round on the side panel: a two-line tab bar, the panel centred and joined to it, green text with a yellow hover, a thinner outline, IND's colour, dimmed "not formed" lines, and the GNA list that opens when you click a party) is built too. Rounds 21 to 29 (more side panel changes; the Defence, Polls and Debug tabs; the Bludish voters; real polls and a 1949 result that follows them) are built too. Round 30 ("Independents" coloured, the GNA pop-up word, and the choice and pages after the 1949 results) is built too. Round 31 (the main screen: news, decks, a four-card hand, and the advisor box beside the leader's portrait) is built too. No turns yet: playing a card doesn't move time.
- The owner's design notes: `Claude Code/Sordish Democracy Assets/Prompts/design-notes.txt`, a plain-text copy of the PDF next to it. Only read it if a task says to. The finished prologue is in `Claude Code/Sordish Democracy Assets/References/PROLOGUE.txt` (a plain-text copy of `PROLOGUE.pdf`); Round 10 uses it, and where it differs from the design notes, the prologue copy wins.

## Ground rules (always apply)

1. **British / NZ spelling only** in player-facing text, comments and our own IDs, classes and variables (colour, organisation, centre, defence, licence, normalise…). Don't change language keywords such as CSS `color` or JS `style.color`.
2. **Keep the code similar to the base game.** For the Introduction UI, use it as inspiration and a guide. For the game itself later, follow it much more closely, especially the elections. Add a short comment naming the base file a feature is based on. The reference copy is at `Claude Code/Sordish Democracy Assets/References/social_democracy_alternate_history-main/`. It can't run (no engine, jQuery or d3), so read it but don't try to build it. `guide/references.md` says where things are.
3. **Build from scratch, part by part.** Write clean new files that copy the base game's patterns; don't paste in the whole codebase. Never edit anything in `Claude Code/`. No build step. It must work by double-clicking `index.html` and on GitHub Pages, so never `fetch()` local files.
4. **Remove Weimar / German content** when you copy code (German parties and names, Reichstag, Prussia, Hindenburg, `.seat.kpd`-style colours, the German translation system). Use a Sordish equivalent or `PLACEHOLDER TEXT`.
5. **Unknown text is `PLACEHOLDER TEXT`.** Don't write lore or names yourself. Numbers you'd have to invent are marked `// PLACEHOLDER`, and you ask the owner for the real ones.
6. **Only these assets are allowed in the game:**
   - `assets/video/merkopa_animation.mp4` (the animated background);
   - `assets/video/my_sons_a_communist.mp4` (the Denis Stahler video);
   - `assets/img/merkopa.jpg` (its still version);
   - `assets/img/sordland_map.webp` (the Sordland map on the menu);
   - `assets/img/sordland_logo.webp` (coat of arms);
   - `assets/img/divorce.jpg` (the Discord page);
   - `assets/music/main_theme.mp4`;
   - `assets/music/prologue.mp4` (the prologue music);
   - `assets/img/game_background.png` (the game screen's map background, Round 13);
   - `assets/img/arrow_up.png`, `assets/img/arrow_down.png` and `assets/img/equals.png` (the results table's change arrows and equals sign, Round 13);
   - `assets/img/leader_richter.webp` and `assets/img/leader_suheil.webp` (the leaders' portraits on the game screen, Round 13).

   Everything else in `Claude Code/` is reference only. Don't re-encode the assets; they're already sized for the web.
7. **Small steps.** Stop after each step so the owner can test in a browser.
8. **Licence.** Keep `LICENSE-social-democracy.txt` (the base game's MIT notice). Credits must mention *Social Democracy: An Alternate History* by Autumn Chen.
9. **Git and privacy.** Never put the owner's real name anywhere. The public name is **Corruptiork**. Commits must be authored as `Corruptiork` with the GitHub noreply email; check `git config` first and stop and ask if it's wrong. Never commit `Claude Code/` or `Claude outputs/` (both are in `.gitignore`). **Before each push of game changes**, change the version on every local CSS and JS link in `index.html` (`?v=YYYYMMDD-N`, e.g. `js/game.js?v=20261205-1`; bump `N` for a second push on the same day) so browsers don't keep old files. **After pushing**, check that https://corruptiork.github.io/sordish-democracy/ serves the new version (its `index.html` shows the new `?v=`), and tell the owner when it does.
10. **Keywords only go in areas of text** (the owner's rule). Paragraphs of story and information text can have keywords; buttons and choices, titles and headers, and dates and date descriptions (which count as titles) never do. When you add a new area of text, give it the class `text-area` and keywords appear there by themselves; never call the keyword code on anything else. **Nothing inside a summary box is ever a keyword** (the owner's rule, Round 15): the box is plain text, with no dotted words and no second box. Details: `guide/keywords.md`. (One exception from Round 25, copied from the owner's picture: the Republican Youth Federation's name on the side panel's Defence tab is a hand-made pop-up word; the owner removed the Red Youth's and Young Sords'.)
11. **All game state lives in `Q`** (`js/state.js`), so a save is just `Q` plus the screen. Values, flags, the prologue's position and the player's picks are all JSON-safe things inside `Q`, never other variables. Details: `guide/save-format.md`.
12. **Party names are coloured** (the owner's rule, "super important"). Whenever a party's abbreviation or full name appears in text, it is coloured in that party's colour, except in titles and options (headings, dates, the timeline, buttons and choices). **One exception the other way:** the `PFJP` in the side panel's heading `Internal factions of the PFJP` is coloured (the owner, Round 18), and USP, NFP, CPS and SLP get a thin white outline in the side panel only (hard to read on the dark panel; the colours themselves never change; the outline is 0.5 px since Round 20, and the four are heavier since Round 21; from Round 23 the outline is not white but a lighter shade of each party's own colour; **since the owner's change after Round 25, every party in the side panel has this outline and the heavier letters, IND included**; PFJP, ZVP and IND use a darker shade (the owner); from Round 26 the state's forces on the Defence tab are grey with the same kind of outline). **`IND` has a colour since Round 20, `#d4d4d4`**: it is used for the seats, the table's colour boxes and `IND` in the side panel only (on parchment it is nearly invisible, so the table's `IND:` label and the word "independents" stay plain). The same code that finds keywords does it, and the colours live once in CSS. From Round 30 the plural word "Independents" is coloured too (IND’s grey with a dark outline), and the 1949 outcome choices colour their party names (the owner). Details and the colours: `guide/parties.md`.
13. **The game is always dark, always animated and always shows its backgrounds** (the owner's rule, Round 15). There are no Colour scheme, Animations or Background options, so never write an "Off" or "Light mode" version of anything. The Options that exist are Event images, Hover words (turns keywords off), Skip intro, Music, Music volume, Sound effects and Effects volume. Details: `guide/tasks/round-15.md`.
14. **In the roots box, what comes after a label's colon is beige** (the owner's rule, from Round 24: `var(--heading-colour)`, through the `value()` helper that round adds to `js/panel.js`). Labels and their colons stay green; party names keep their colours. It holds for **every tab and every line added in later rounds**, Defence, Polls and Situations included.
15. **The Debug tab holds the hidden values** (the owner's rule, from Round 28): any value the game stores that the player can't read anywhere else gets a line on the side panel's Debug tab.
16. **Chains end back at the main screen** (the owner's rule, from Round 31): when an action or event chain ends, or a choice says to go back, the player returns to the main screen.
17. **New text fades in** (the owner's rule, from Round 35): whenever text appears because of something the player did, call `window.fadeIn()` on what's new, and only that (`js/fade.js`, added in that round). Not on redraws, loads or tab switches. No glow. Details: `guide/tasks/round-35.md`.

## Project layout

```
index.html, css/game.css
js/state.js     ← global game state Q (the prologue's values and flags)
js/settings.js  ← Options, saved to localStorage
js/music.js     ← music manager
js/saves.js     ← Save/Load slots
js/opening.js   ← opening sequence (warning, logo, click to begin, loading)
js/intro.js     ← Intro UI menu and its pages
js/prologue.js  ← Prologue UI (Round 5)
js/prologue-scenes.js ← prologue scene data (Rounds 5 and 10)
js/election.js  ← the vote formula, seat allocation and the scripted 1949 election (Round 11)
js/game.js      ← the start of the game itself, after the prologue (Round 11)
js/cards.js     ← the main screen's decks and cards (Round 31)
js/main-screen.js ← the main screen: news, decks, hand and their pages (Round 31)
js/skip.js      ← the temporary Skip Prologue button's popup (Round 12)
js/parties.js   ← the party names that get coloured in text (Round 13)
js/hud.js       ← the leader's portrait on the game screen (Round 13) and the advisor part beside it (Round 31); the top-left bar is now the crest button and the side panel's tabs (Rounds 17 and 18)
js/panel.js     ← the side panel's tabs, lists and GNA composition (Round 17)
js/glossary.js  ← the keyword list: words and their summaries (Round 8)
js/keywords.js  ← finds keywords in areas of text (.text-area) and shows the summary box (Rounds 8 and 9)
js/fade.js     ← fades newly appeared text in (Round 35)
assets/         ← the assets in rule 6
guide/          ← the detailed specs (see the index below)
```

## Guide index (open only what your task names)

| File | What's in it |
|---|---|
| `guide/opening-sequence.md` | Black screen → warning → logo → click to begin → loading screen → menu |
| `guide/intro-ui.md` | Menu layout, pages and overlays, what every button does |
| `guide/prologue-ui.md` | The Prologue UI: quote screen, layout, timeline, scene format, the leader choice |
| `guide/prologue-scenes.md` | The whole prologue (Round 10): the source text, the scene-by-scene list, the values every choice stores, conditional text, the Richter pop-up |
| `guide/save-format.md` | For later: what a save holds, and the rule that all game state lives in `Q` |
| `guide/keywords.md` | Keywords: coloured words with a hover summary box (GtS style; its look changed in Round 19), and the keyword list |
| `guide/music.md` | The Main Theme and Prologue music rules, and the music manager |
| `guide/look.md` | Colours, fonts, button hover and pressed styles |
| `guide/checklist.md` | Final checks for the Introduction UI and the Prologue UI |
| `guide/references.md` | Where things are in the base game, plus notes on the reference videos and screenshots |
| `guide/skip-prologue.md` | The temporary Skip Prologue button and its popup (Round 12): walking the scenes, what is asked, the rejected combinations, the skip itself |
| `guide/elections.md` | The first election (Round 11): the owner's setup (groups, the support grid, 250 seats, the scripted 1949 result), the code to write, and how the base game's elections work |
| `guide/game-screen.md` | The game screen (Round 13): the map background, the wide parchment box in Suzerain's format, the leader's portrait, and what Options change (its status bar was replaced in Round 18: see `guide/side-panel.md`) |
| `guide/parties.md` | The parties' full names and colours (Round 13), and the rule that party names in text are coloured |
| `guide/side-panel.md` | The side panel (Round 17, changed by Rounds 18, 20, 21 and 22): the crest button and the two-line tab bar (the crest inside its left end; the date and Party funds are back on the Main tab), the panel centred and joined to it, the dark look and green text, a faint line under every title (Round 22), the Main and Politics tabs line by line, the GNA list (click a party to see its factions), the "not formed" dropboxes, the `Q` values and the party list |
| `guide/main-screen.md` | The main screen (Round 31): date, news, decks and the four-card hand, drawing and playing cards, the action pages, and the advisor box beside the leader's portrait |

## Task list

When you finish a task, tick its box here (edit only that line) and stop.

- [x] Original build of the Introduction UI (set-up, opening sequence, layout, Options, Library, Credits, Discord, Save/Load, Achievements, Start Game)
- [x] **Round 2:** `guide/tasks/round-2.md`: bigger warning, gentler loading pulse, then the button colours, then the checklist
- [x] **Round 3:** `guide/tasks/round-3.md`: Skip intro option and the opening always animates, bigger title and matching menu box, New Game in a tight top bar, bigger achievements
- [x] **Round 4:** `guide/tasks/round-4.md`: animated Merkopa background with a still fallback, then the Sordland map on the menu (GtS style), then checks
- [x] **Round 5:** `guide/tasks/round-5.md`: the Prologue UI (Suzerain layout with one placeholder picture and no top strip, the timeline, the fade to black with the prologue music and the quote screen copied from the old version, then choosing the party leader, after which there are no buttons).
- [x] **Round 6:** `guide/tasks/round-6.md`: the Denis Stahler video (the choices stay, a counter, the video plays five times, each louder, then the Communist Larper scene)
- [x] **Round 7:** `guide/tasks/round-7.md`: the video gets 40% louder each time, Communist Larper gets the owner's text and stays off the timeline, and its two choices (one is New Game without the warning)
- [x] **Round 8:** `guide/tasks/round-8.md`: keywords with hover summaries in the GtS style (one list in `js/glossary.js`, the test word "homeland", green and gold, the summary box)
- [x] **Round 9:** `guide/tasks/round-9.md`: the owner's keyword rule: keywords only in areas of text (the `text-area` class), never in choices, buttons, titles or dates, and found by themselves in any new area of text
- [x] **Round 10:** `guide/tasks/round-10.md`: the owner's whole prologue (every scene from 1900 to the 1949 election, with the owner's text word for word, conditional text for Richter and Suheil, and every choice's values stored in `Q` but not used yet)
- [x] **Round 11:** `guide/tasks/round-11.md`: the first election (November 1949): the owner's groups, support grid and seat rules, the scripted GNA result, and the prologue's last choice "The moment of truth…" that starts the game. Then the game's opening event box ("The 1949 Election") and the results screen, in Dynamic Social Democracy's format, with no way out of the results yet
- [x] **Round 12:** `guide/tasks/round-12.md`: the owner's temporary **Skip Prologue** button in the top bar (shown only during the prologue) and its popup, where the player picks the prologue's meaningful options in one go. Needs Round 11 Step 2 first
- [x] **Round 13:** `guide/tasks/round-13.md`: the owner's party colours (party names coloured in text), then the real game screen (the map background, a wider parchment event box in Suzerain's format, the top-left status bar, the leader's portrait), then the results in Dynamic Social Democracy's format (XX.XX% with green and red arrows, an equals sign and "New", against the previous election's results). Needs Rounds 11 and 12
- [x] **Round 14:** `guide/tasks/round-14.md`: the owner's follow-ups to the game screen: the hemicycle's parties from left to right (NFP, USP, PFJP, CPS, WPB, IND) and the player's outline; the results table to one decimal place with the seats as a number and the WPB's green arrow (no more "New"); the Party column lined up on the left with grid lines (no colour changes); a smaller event paragraph. Needs Round 13
- [x] **Round 15:** `guide/tasks/round-15.md`: the owner's changes: dark mode only (no switch); the Animations and Background options removed (always on); coloured keywords keep their colour and go lighter on hover (USP and the other party names); a `*` in the keyword list for endings and beginnings (`Arcasia*` also dots Arcasian); no keywords inside the summary box; and a **Hover words** option that turns keywords off. Needs Round 14
- [x] **Round 16:** `guide/tasks/round-16.md`: the owner's tidied prologue (wording changes in `js/prologue-scenes.js`, listed row by row), then their real pop-up box words (29 keywords with summaries; `Arcasia*` and `Merkopa*`; the test word `homeland` removed). Needs Round 15
- [x] **Round 17:** `guide/tasks/round-17.md`: the side panel in the left "roots" column, in three steps: the five new parties, the data and the panel with its tabs and the Main tab (date, party funds, PFJP position, President, Speaker, the GNA composition in one or two rows, next election); then the Politics tab (inter-party relations, party leadership and the PFJP's three factions, each with a "not formed" dropbox where it applies); then the checklist. Defence, Polls and Situations stay empty. Needs Rounds 13 and 14; do it after Round 16
- [x] **Round 18:** `guide/tasks/round-18.md`: the owner's changes to the side panel, in four steps: the top-left bar (the economy, globe and number display removed; the Main, Politics, Defence, Polls and Situations tabs in their place; the Sordland crest becomes a button that slides the panel and the tabs away and back); the panel's dark look (the prologue's colours), bigger headings and text, scrolling and the new "not formed or banned" dropbox; the GNA composition as a vertical list with seats and faction seats, the leaders on their own line and the coloured PFJP in the factions heading, and a white outline on the four hard-to-read party names in the panel (USP, NFP, CPS, SLP); then the checklist. Needs Round 17
- [x] **Round 19:** `guide/tasks/round-19.md`: the owner's picture of the pop-up boxes: the keyword summary box gets a dark body, a 2px pale gold border with a thin line inside it and centred grey text, and a smaller gap to the word; the Richter pop-up gets the same look. Needs Round 15; do it after Round 18
- [x] **Round 20:** `guide/tasks/round-20.md`: the owner's second round on the side panel, in four steps: the bar (two lines of tabs, Main, Politics, Defence over Polls, Situations; the date with a short month and Party funds with the banknote in the spare room; the panel centred in its column and joined to the bar; the bar never reaching the election box), then the colours (green panel text, yellow hover, the outline at 0.5 px, IND `#d4d4d4`, dimmed party lines in the "not formed" dropboxes), then the GNA composition (the factions hidden until you click the party's abbreviation, no dropbox), then the checklist. Needs Round 18; do it after Round 19
- [x] **Round 21:** `guide/tasks/round-21.md`: the owner's third round on the side panel, in three steps: the bar (it runs from the panel's left edge to its right edge with the crest inside its left end, the date and Party funds out of it and back on the Main tab, and it tucks away behind the crest, ending at the panel's left edge, when the crest is pressed), then the GNA composition (a small centred title without the colon, USP, NFP, CPS and SLP heavier, dotted underlines on the clickable party abbreviations), then the checklist. Needs Round 20
- [x] **Round 22:** `guide/tasks/round-22.md`: the owner's format change to the roots box (the side panel, not the top bar): a faint horizontal line, in each title's own colour at half opacity, under every title, long under the big headings and short under the small ones (`GNA composition` and `Not formed or banned`). CSS only, in one step and then the checklist. Needs Round 21
- [x] **Round 23:** `guide/tasks/round-23.md`: the white outline around USP, NFP, CPS and SLP in the side panel becomes a lighter shade of each party's own colour. CSS only, in one step and then the tidy-up. Needs Round 22
- [x] **Round 24:** `guide/tasks/round-24.md`: in the side panel, what comes after each colon (and the year in the date) turns the titles' beige; and each inter-party relations abbreviation can be clicked to show its number, as in the GNA composition, with the owner's placeholder starting numbers (USP's changed by the prologue's choices). Two steps, then the tidy-up. Needs Round 23
- [x] **Round 25:** `guide/tasks/round-25.md`: the side panel's Defence tab, laid out like the owner's picture: three paramilitaries and the state's forces, pop-up words on the group names, and "not unlocked" covers over the Republican Youth Federation and the two new police. Two steps, then the tidy-up. Needs Round 24
- [x] **Round 26:** `guide/tasks/round-26.md`: the owner's Defence tab changes: the "Military" note removed, and the Sordish Armed Forces and police names in grey with an outline. One step. Needs Round 25
- [x] **Round 27:** `guide/tasks/round-27.md`: the Polls tab, laid out like the owner's picture: party figures, three support lines and the demographics, all 33 for now. One step. Needs Round 26
- [x] **Round 28:** `guide/tasks/round-28.md`: the prologue's "Bludish Voters from Independents" take effect after the 1949 election, then a Debug tab for the hidden values. Two steps. Needs Round 27
- [x] **Round 29:** `guide/tasks/round-29.md`: the owner's polling corrections (real figures with one decimal place, no Debug support grid, a darker grey outline), then the 1949 election from the projected results, with the PFJP at 126 seats or more. Two steps. Needs Round 28
- [x] **Round 30:** `guide/tasks/round-30.md`: "Independents" coloured and a GNA pop-up word, then the owner's choices and pages after the 1949 results (minority with a toleration agreement, or majority alone). Two steps. Needs Round 29
- [x] **Round 31:** `guide/tasks/round-31.md`: the main screen (the date, domestic and international news, four decks and a four-card hand, all placeholders), then the leader portrait box doubled in width with an Advisor Action button and four values with symbols. Three steps. Needs Round 30
- [x] **Round 32:** `guide/tasks/round-32.md`: the prologue's +5% Bludish voters removed; the owner's new 1949 figures (PFJP 32.3%, two scripted seats for the NFP and none for the WPB, Blue Collar 34, a new support grid with one decimal place), so 1949 always ends in a minority; and the former PFJP chairman renamed Edmund Kasar. Three steps. Needs Round 31
- [x] **Round 33:** `guide/tasks/round-33.md`: the owner removes the majority option (and its page) after the 1949 results. One step. Needs Round 32
- [x] **Round 34:** `guide/tasks/round-34.md`: two pop-up words (Orso Hawker; National Front Party or NFP), a temporary notice across the main screen, then the owner's new 1949 event after the results (a minority government, talks with the USP, the NFP or the independents, and a closing choice back to the main screen). Two steps, then the tidy-up. Needs Round 33
- [x] **Round 35:** `guide/tasks/round-35.md`: quality of life: more space between paragraphs, dividers under the 1949 results and before each negotiation response, a full-length line under the Polls demographic heading, then newly appeared text fades in from 0% to 100%. Two steps, then the tidy-up. Needs Round 34
- [x] **Round 36:** `guide/tasks/round-36.md`: the owner's change: the new-text fade takes 1.5 seconds instead of 1.2. One step, then the tidy-up. Needs Round 35
