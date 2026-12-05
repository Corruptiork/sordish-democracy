# References: where to look

## Base game code map

All paths are inside `Claude Code/Sordish Democracy Assets/References/social_democracy_alternate_history-main/`.

### For the Introduction UI

| Our feature | Base game file(s) | What to take from it |
|---|---|---|
| Page shell, header links, overlays | `out/html/index.html`, `out/html/game.css` | Layout, IDs, `.overlay` / `.overlay_top`, light/dark CSS variables, `ul.choices` |
| Start menu | `source/scenes/root.scene.dry` → `@start_menu_2` | The menu list |
| Options and settings | `out/html/game.js` | `showOptions`, `populateOptions`, `enable…/disable…`, `setVolume`, `saveSettings` |
| Library | `source/scenes/library.scene.dry` | Menu plus topic pages |
| Credits | `source/scenes/credits.scene.dry` | Sub-pages with Back buttons |
| Achievements | `source/scenes/game_over.scene.dry` → `@achievements` | Storage and listing |
| Save/Load | `#save` in `index.html`; engine at `github.com/aucchen/dendrynexus` | Slots, Export/Import |

### For the Prologue UI

| Our feature | Base game file(s) | What to take from it |
|---|---|---|
| Scene data and choices | `source/scenes/*.scene.dry` (e.g. `root.scene.dry` → `@start`, `@1928_easy`) | A title, the content, options linking to scenes, and `on-arrival` changes to `Q` |
| Prologue picture (background and event picture in one) | `out/html/game.js` → `show_portraits` (`enableImages` / `disableImages`) and `enableBg` / `disableBg` | Either setting Off hides it |
| Keywords (Round 8) | `out/html/game.css` → `.tooltip-text`; used in `source/scenes/status.scene.dry` | Only the dotted underline. The base game writes each tooltip by hand; we use one list (`guide/keywords.md`) |

### For later: the game itself (don't build yet)

| Feature | Base game file(s) |
|---|---|
| Starting values of `Q` | `source/scenes/root.scene.dry` → `@start` |
| Scenes, choices and flow | All `.dry` files. Dendry ideas to support: `on-arrival`, `view-if`, `choose-if`, `subtitle`, `go-to`, `set-jump` / `jumpScene`, `max-visits`, `tags: event`, `priority` |
| Monthly turn loop | `source/scenes/post_event.scene.dry`, `main.scene.dry` |
| Status sidebar (Main / Politics / Defence / Polls) | `#stats_sidebar` in `index.html`, `source/scenes/status.scene.dry` |
| Difficulty | `root.scene.dry` → `@start`, `custom_difficulty.scene.dry` |
| Elections | `guide/elections.md` (follow closely) |
| Charts | `out/html/d3-parliament.js`, `out/html/d3-linegraph.js` (+ d3 v7) |

## The owner's design notes

`Claude Code/Sordish Democracy Assets/Prompts/design-notes.txt` is a plain-text copy of the PDF next to it. The Introduction UI section is near the end (it starts at "Note: The UI should be based on…"). The prologue pages at the start begin with "Ignore this tab": don't use that story until the owner says so. The one scene Round 5 needs (choosing the leader) is already copied into `guide/prologue-ui.md`. If the owner says the PDF has changed, tell them the text copy needs remaking.

The finished prologue is `Claude Code/Sordish Democracy Assets/References/PROLOGUE.pdf`, with a plain-text copy `PROLOGUE.txt` next to it (read the text copy, not the PDF). Where it differs from the design notes' prologue, the new one wins: `guide/prologue-scenes.md`. `GUH!.txt` in the same folder is a base-game save file, kept only to show the shape of a save: its value names are the base game's, so never copy them (`guide/save-format.md`).

## The reference videos and screenshots (you can't watch videos)

- **Germany to Save.mov**:
  - Start screen: "Press any key to begin" over a blurred painting, then the menu column.
  - Library: heading THE LIBRARY, intro text and a bordered topic list ending in "Exit library".
  - Options: a dark overlay with On/Off pairs, `100%` sliders and Close.
  - Achievements: a two-column grid of cards with a picture, bold title, description and medal (we drop the medal).
  - Discord: a "Discord link: …" line and Back.
  - Credits: thanks text and music links.
  - Keywords (about 2:14–2:24, the DNVP status panel): coloured words with a dotted underline; hovering over one shows a summary box above it at once. Round 8 copies the plain text box (measured in `guide/keywords.md`, so you don't need the video). The taller box with a picture, for ideologies, isn't used yet.
- **Dynamic Social Democracy** (the video was deleted by the owner; everything the guide took from it is already built): a start menu inside the content box (Start game, Mod Info, Credits, Achievements), and the base game's Save/Load overlay (rows Auto-0, Auto-1, 0–7 with Save/Load, Delete, info, Export, then Import and Close).
  - Two contact sheets of frames from the video are in `Claude Code/Sordish Democracy Assets/References/DSD frames/` (you can view images).
  - `DSD election video sheet 1.jpg` and `…sheet 2.jpg` are 12-frame sheets (left to right, top to bottom) from the owner's recording of 3 December 2026, `2026-12-03 18-14-34.mov` in the same folder. Sheet 2 shows DSD's election pages: frames 4 to 7 are the Prussian Landtag election (**ignore it**, the owner said so); frame 8 is the Reichstag election box ("ELECTIONS, MAY 1928" with the button "May we do our best..."), frame 9 is the results appearing under it (sub-heading, animated hemicycle, five-column table); frames 10 and 11 are the end of the table and the coalition list (**ignore them for now**); frame 12 is a screen recorder. Round 11 copies the Reichstag box and results (`guide/tasks/round-11.md`). Sheet 1 is DSD's early-1928 events and sidebar, for later.
  - The mod is playable online at `https://originn0.github.io/dynamic_social_democracy/`. It's built on the base game's code, so the base game code map above covers the same screens.
- **SD 1.mov / SD 2.mov**: the owner's earlier Godot version. It has a title, a framed map, a blue PFJP-themed menu, "Completed: 0/4" achievements, and a prologue. In `SD 2.mov`, Start Game fades the whole screen to black, then a quote is typed out letter by letter on black, then the prologue screen appears. Round 5 copies that order, and **the quote screen copies it exactly** (look and timings, all measured in `guide/prologue-ui.md`, so you don't need the video). Its prologue screen was a rough attempt and isn't used; the prologue's look is the Suzerain screenshot `Prologue format.png`, without its black top strip. Otherwise, use these videos only as background on the owner's taste.
- **Warning.png**: Suzerain's opening warning (rebuilt as text in the opening sequence).
- **Sordland Logo.webp**: the coat of arms (in the game as `assets/img/sordland_logo.webp`).
- **Main loading screen.png**: Suzerain's launch screen: the logo centred on near-black, with "LAUNCHING" and a gold progress bar. Only the logo's placement is used.
- **Loading screen.png**: black with "LOADING..." in the bottom right.
- **Prologue format.png**: the owner's mock-up for the Prologue UI, a Suzerain screenshot (see `guide/prologue-ui.md`). The owner has since removed its black top strip.
- **Suzerain screenshots**: black screens for story text, a large year with small letter-spaced caps ("1908 KINGDOM OF SORDLAND"), numbered green choices, charcoal panels with maroon details and parchment headings.
- **Game screen pictures (Round 13)**, in `Claude Code/Sordish Democracy Assets/References/Game screen/` (you can view images): `Suzerain box and HUD (owner's circles).png` is Suzerain's "Logistical Issues" box, the owner's model for the event box; its red circles mark the top-left status bar and the bottom-left portrait they want. `Layout sketch (roots box).png` is the owner's sketch of the game screen: a tall "Roots" box on the left (not built yet), and an arrow moving the event box up under the top bar. The map background is `Images/Background.png`; the arrows are `Images/Arrow up.png`, `Arrow down.png` and `Equals sign.png`; the leaders are `Characters/Frens Richter.PNG.webp` and `Characters/Manoly Suheil.webp`. `guide/game-screen.md` says how each is used.
- **Base game results (owner's picture) (Round 14)**, `Claude Code/Sordish Democracy Assets/References/Game screen/Base game results (owner's picture).png` (you can view images): the base game's own election results page (the SPD, KPD… of the Weimar game, so ignore the names). The owner points at it for: the player's party **outlined** (a black ring on each of its seats and an outline on its colour box), numbers to **one decimal** with trailing zeros dropped (`27.9%`, `12%`), and the **Party column at the left**, with every colour box and name starting on the same line. They did not want its seats shown as a percentage: the seats column is a number.
