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
- Done so far: the **Introduction UI** (the opening sequence, the main menu and its buttons). The **Prologue UI** is built up to choosing the party leader. The owner's easter egg (the Denis Stahler video and the Communist Larper scene) is done, and so are keywords with hover summaries (GtS style). The keyword rule (keywords only in areas of text) is done too. The current job is the owner's whole prologue (Round 10). No turns, events or elections yet.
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
   - `assets/music/prologue.mp4` (the prologue music).

   Everything else in `Claude Code/` is reference only. Don't re-encode the assets; they're already sized for the web.
7. **Small steps.** Stop after each step so the owner can test in a browser.
8. **Licence.** Keep `LICENSE-social-democracy.txt` (the base game's MIT notice). Credits must mention *Social Democracy: An Alternate History* by Autumn Chen.
9. **Git and privacy.** Never put the owner's real name anywhere. The public name is **Corruptiork**. Commits must be authored as `Corruptiork` with the GitHub noreply email; check `git config` first and stop and ask if it's wrong. Never commit `Claude Code/` (it's in `.gitignore`).
10. **Keywords only go in areas of text** (the owner's rule). Paragraphs of story and information text can have keywords; buttons and choices, titles and headers, and dates and date descriptions (which count as titles) never do. When you add a new area of text, give it the class `text-area` and keywords appear there by themselves; never call the keyword code on anything else. Details: `guide/keywords.md`.
11. **All game state lives in `Q`** (`js/state.js`), so a save is just `Q` plus the screen. Values, flags, the prologue's position and the player's picks are all JSON-safe things inside `Q`, never other variables. Details: `guide/save-format.md`.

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
js/glossary.js  ← the keyword list: words and their summaries (Round 8)
js/keywords.js  ← finds keywords in areas of text (.text-area) and shows the summary box (Rounds 8 and 9)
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
| `guide/keywords.md` | Keywords: coloured words with a hover summary box (GtS style), and the keyword list |
| `guide/music.md` | The Main Theme and Prologue music rules, and the music manager |
| `guide/look.md` | Colours, fonts, button hover and pressed styles |
| `guide/checklist.md` | Final checks for the Introduction UI and the Prologue UI |
| `guide/references.md` | Where things are in the base game, plus notes on the reference videos and screenshots |
| `guide/elections.md` | For later: how the base game's elections work. Ignore for now. |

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
