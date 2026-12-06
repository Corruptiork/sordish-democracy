# The game screen (Round 13)

> **Round 15 removed the Animations, Background and Colour scheme options** (`guide/tasks/round-15.md`). The game is now always dark, always animated and always shows its backgrounds. Wherever this file talks about those settings being Off, or about Light mode, ignore it. (The Merkopa still stays only as the fallback while the video loads or if it can't play.) Event images, Skip intro, Music and Sound effects are unchanged.

> **Round 18 replaced the status bar** (the economy block, the globe and the two number pills are gone): the top-left bar now holds the side panel's five tabs, and the Sordland crest is a button that slides the panel and the tabs away and back (`guide/side-panel.md`, `guide/tasks/round-18.md`). **Skip the "status bar" section below** (`hud_label`, `hud_state`, `hud_number_1`, `hud_number_2` no longer exist); the leader's portrait section still holds.

> **Round 17 fills the "roots" column with the side panel** (`guide/side-panel.md`): a tabbed status panel on the left, which appears once the election results are on screen. Where this file says that column is empty and nothing is drawn there, that is how Round 13 reserved it. Its size and place (`--roots-width`) still decide where the event box goes.

The screen the game shows after the prologue: **the Sordland map as the background, a parchment box in Suzerain's format in the middle, a small status bar at the top left and the leader's portrait at the bottom left.** The election event and the results (`guide/elections.md`) are drawn inside the box.

The owner's pictures are in `Claude Code/Sordish Democracy Assets/References/Game screen/` (you can view images):
- **`Suzerain box and HUD (owner's circles).png`**: Suzerain's "Logistical Issues" box. This is the box's format. The two red circles are the **top-left status bar** and the **bottom-left portrait** the owner wants.
- **`Layout sketch (roots box).png`**: the owner's sketch over the game as built so far: a tall box on the left labelled "Roots", a wide rectangle near the top, and an arrow moving the event box **up** into that rectangle.
- **The background** is `Claude Code/Sordish Democracy Assets/Images/Background.png` (a political map of Sordland, 1600 × 1000).

**The owner doesn't expect this to be right first time.** Build what's below, keep every size and shade in one place (CSS variables, marked `/* PLACEHOLDER */`) and let them adjust over the next rounds. Everything not described here stays as it is.

## What's on screen

```
+----------------------------------------------------------------------+
| HUD (crest, globe,        [ top bar: Save/Load Options Ach. New Game ] |
|  economy, 2 numbers)                                                  |
|  +--------+            +-----------------------------+                |
|  | roots  |            |  parchment box (centred,    |                |
|  | (empty,|            |  just under the top bar)    |                |
|  | nothing|            |                             |                |
|  | drawn) |            +-----------------------------+                |
|  +--------+                                                           |
|  [portrait]                                                           |
+----------------------------------------------------------------------+
```

- **The map** fills the whole screen behind everything.
- **The "roots" column on the left** (empty in Round 13; Round 17 puts the side panel in it). The owner calls it the roots box (`root.scene.dry`); it doesn't exist yet and they asked you to **pretend it does so everything is placed around it**. Their sketch puts it at the left, about 6% to 25% of the screen's width, from just under the status bar to just above the portrait (that is where Dynamic Social Democracy's status sidebar sits). **In Round 13 nothing was drawn there**; **Round 17 now draws the side panel there** (`guide/side-panel.md`). Either way the box never reaches into it. The column is reserved with one CSS variable, `--roots-width: 26vw` (`/* PLACEHOLDER */`), used by the box's width rule below. Under 900 px wide it becomes `0px`.
- **The box stays centred on the screen**, as in the sketch (and as in DSD, where the sidebar sits to its left). It is **no longer vertically centred**: it starts just under the top bar (the sketch's arrow) and grows downwards.
- **Only the box scrolls** (the whole `#game-screen` scrolls under the fixed status bar and portrait, which stay put).

## The map

`#game-screen` gets the map as its background: `url(assets/img/game_background.png)`, `center / cover no-repeat`, on black. No dimming: the owner gave it to be used as it is. The box and the status bar are opaque enough to read over it.

## The box (Suzerain's format, more or less)

The box is still the Introduction UI's `#content` moved into the game screen (that's how Round 11 did it); while it's there it has the extra class `game-box`, which you remove when New Game moves it back under the menu's title. **Never change the menu's own box.** Everything below is `body.in-game #content.game-box`.

| Part | What it looks like (from the Suzerain picture) |
|---|---|
| Panel | Parchment `#d1c5a8` (sampled from the picture); square-ish corners with a small radius (about `0.4em`); a soft shadow (`0 0.5em 2em rgba(0,0,0,0.5)`) and a thin darker edge. **Always this colour, in both colour schemes.** |
| Width | **Wider than the old box** (the menu's was about 590 px). `width: calc(100vw - 2 * var(--roots-width))` (48vw with the 26vw column), **at least `36em`, at most `62em`**, never wider than `100vw - 2rem`. Centred horizontally. |
| Padding | Roomy sides, as in the picture: about `2.2em 3em 2.6em`. |
| Position | Top edge just under the top bar: `padding-top: 4.5rem` on `#game-centre` (replacing the vertical centring), and `justify-content: flex-start`. Under 1100 px wide, `7.5rem` so the status bar never covers the box. |
| Small label | Optional line above the title (Suzerain's "HOLSORD"): small capitals, a little letter spacing, about `0.85em`. **Hidden when empty, and empty for the election** (the owner gave no words for it). Build the slot so a later event can set `label`. |
| Title (`h1`) | **Bold serif, large (about `2.1em`), in normal capitals as written** ("The 1949 Election"), **centred**, in black, with a **full-width 2 px black rule under it** (about `0.35em` below the text) and space under the rule. Not letter-spaced, unlike the menu's headings. |
| Text | Black, line height about `1.6`, **centred** (the owner's request). **Round 14: smaller, `--game-box-text-size: 0.95em`** (`/* PLACEHOLDER */`, one variable; it was `1.15em`) because the owner found "The Grand National Assembly elections are to be held now." too big. Keywords and party names appear here as usual (see below). |
| Choice button | **Based on DSD's** (`DSD election video sheet 2.jpg`, frame 8): a full-width box with a thin 1 px border, text centred, that tints when hovered. On parchment: border `#000`, text the Suzerain link teal **`#3a7585`** (sampled from the picture), hover tint `rgba(58, 117, 133, 0.14)` with the text darker (`#1f4a57`), pressed `rgba(58, 117, 133, 0.24)` (`/* PLACEHOLDER */` for the tints and the dark teal). Click and key `1` work as before. Padding about `0.6em`. |
| Not copied | The ✕ button, the ◀ ▶ page arrows, the page counter ("4/10"), the red stamp and the ministry crest at the bottom. **The owner doesn't want any way out yet.** |

**Keywords on the parchment:** the generic keyword green (`#62b78a`) and gold can't be read on parchment, so inside `.game-box` a keyword is the same teal `#3a7585` with its dotted underline, and `#1f4a57` on hover. The summary box (dark) stays as it is. **Party names** keep their own colours (`guide/parties.md`).

## The results table's layout (Round 14)

The owner asked for two things about the election results table: **the rows and columns should look more distinct ("not a different colour, just make them look different")**, and **all the parties and their colour boxes should start on the same line**. The base game's own table (the owner's picture, `Base game results (owner's picture).png`) has its Party column at the left, boxes in a straight line with the names right after them, and the other columns beside it. All of it is `body.in-game #content.game-box table.results-table` (the base game's `border-spacing: 0.5em` is replaced, which is what made the rows and columns blur together):

| Part | Look |
|---|---|
| Party column (`td:first-child`) | **`text-align: left`**, including its header cell, so every colour box starts on one vertical line and every name starts on one vertical line (the box, a small gap, the name; the boxes are all the same size). **Every other column stays centred.** It also has a `2px solid #000` line on its right. |
| Table | `border-collapse: collapse; border-spacing: 0;` a `2px solid #000` outer border; centred in the box as before. |
| Every cell | `border: 1px solid rgba(0, 0, 0, 0.45);` and `padding: 0.45em 0.9em;` (`/* PLACEHOLDER */`), so there is a thin line between every row and between every column, and room inside each cell. |
| Header row (`tr:first-child`) | A `2px solid #000` line under it; the text in small, spaced capitals (`text-transform: uppercase; letter-spacing: 0.08em; font-size: 0.85em; font-weight: normal;`) so it doesn't look like the bold PFJP row. |
| Vote change column (`td:nth-child(3)`) | A `2px solid #000` line on its right, so the table reads as **Party | Votes (share and change) | Seats (count and change)**. |
| Not changed | **No background fills, no zebra stripes and no colour changes** (the owner doesn't want a different colour). The PFJP row stays bold; the colour boxes, the party colours and the arrows stay as they are. If the owner later wants stripes, it is one rule (`tr:nth-child(even)` with a faint `rgba(0, 0, 0, 0.06)`). |

**The player's outline** (Round 14, also from that picture): the PFJP's seats in the hemicycle have a black ring (`stroke: #000; stroke-width: 2px`) and its colour box has `outline: 2px solid #000`. No other party is outlined. (Before Round 14 the ring used the dark grey `--border-colour`, which barely shows on parchment.)

## The status bar at the top left (the "HUD"): REPLACED in Round 18, kept here as history

> **Don't build any of this.** The economy block, the globe and the two number pills were removed in Round 18; the crest stays, as a button. See `guide/side-panel.md` ("The three parts, and how they hide").

Copy the circled top-left of the Suzerain picture. It is **built from `Q`, so the owner can repurpose every number and word later** ("use the code to make the number display whatever"). Put it in a new `js/hud.js`; `window.hud.update()` redraws it from `Q` and **every later round that changes these values calls it**.

- **The values** (in `startingState()`, `// PLACEHOLDER`: the picture's values; the owner will repurpose them):

  ```js
  hud_label: 'Economy',   // the small word in the dark block (shown in capitals)
  hud_state: 'Stable',    // the bold word under it (shown in capitals)
  hud_number_1: 9,        // the first number
  hud_number_2: 4,        // the second number
  ```
  The code shows whatever those hold (text through `textContent`, never `innerHTML`). Nothing else decides them yet.
- **Parts, left to right** (sizes in `rem`, all `/* PLACEHOLDER */`; the Suzerain picture was a very large window, so don't copy its pixel sizes):
  1. **The crest:** `assets/img/sordland_logo.webp` (the coat of arms; it is the same crest as in the picture, with its own gold ring), about `5.5rem` wide, at the top left (`top: 0.5rem; left: 0.5rem`). A picture only: no hover, no pointer.
  2. **A dark bar** (`#0a0a0a`, rounded on its right-hand corners, about `0.9rem`) that starts behind the crest's right half, so the crest sits over its left end. In it:
     - **A round globe button** (about `2.6rem`, fill `#282828`) with a simple cream globe icon drawn as an inline SVG (`// PLACEHOLDER`). **It isn't a button yet**: no hover, no pointer, `aria-hidden`, so it never looks broken. The owner will give it a job later.
     - **The economy block:** the small word `hud_label` in cream (`#e8e0d0`), capitals, widely letter-spaced, on the dark; under it a **cream box** (`#e8e0d0`) with `hud_state` in **bold dark capitals**.
     - **Two number pills:** a small icon (inline SVG in cream, `// PLACEHOLDER`: a banknote for the first, a wallet for the second) and a **cream pill** (`#e8e0d0`, rounded) with the number inside, bold: the first number in green (`#388020`), the second in black.
- Total width about `22rem`, so on a normal window it ends well before the box starts.
- It is `position: fixed` (it doesn't scroll), above the map, below the top bar and the overlays.

## The leader's portrait (bottom left)

The second circle in the picture: the player's leader. The owner named the picture files after the leaders: **use the one of the leader the player chose.**

- `Q.spirit_richter === 1` → `assets/img/leader_richter.webp` (Frens Richter); `Q.spirit_suheil === 1` → `assets/img/leader_suheil.webp` (Manoly Suheil). Neither (for example the Denis Stahler easter egg) → show nothing. Both are 500 × 580.
- `hud.update()` picks it from `Q`, so it is right after a normal run **and** after the Skip Prologue popup, which sets the same flags.
- Fixed to the bottom-left corner, hugging the corner like the picture: a near-black panel (`#080808`) with a little padding (about `0.7rem`) holding the portrait with a thin grey (`#707070`) 2 px border. Height about `min(22vh, 15rem)`, width by the picture's proportions. `alt` is the leader's name.
- **Under 900 px wide it is hidden** (the box needs the room).
- **Round 31 (`guide/main-screen.md`):** the box is now twice as wide, with the advisor part (Advisor Action and the leader's four values) to the right of the picture. The picture's height is `--portrait-height` (`min(22vh, 15rem, …)`, shrinking to fit the left column); from 901 to 1254 px only the advisor part shows. With no leader only the picture goes, not the box.

## Fading and New Game

- The box fades in as it did (about 1 s, instant with Animations Off); **the status bar, the portrait and the map come in with it** (the map can simply be there). **The side panel (Round 17) is the exception:** it fades in when the election results appear, not with the box.
- `window.game.hide(done)` (New Game) hides all of it, and `window.game.begin()` shows it. `hud.update()` runs every time the screen is drawn.
- Save stays greyed. Nothing here is saved except what's in `Q`.

## Spacing, dividers and the fade-in (Round 35)

- **Spacing:** the box's paragraphs have `margin-bottom: 1.8em` (`p.main-instruction` keeps its own); the prologue's `.prologue-text p` have `2.2em` (the last none). The side panel's spacing is unchanged. All PLACEHOLDER.
- **Dividers:** a `1px` line, `color-mix(in srgb, var(--game-box-text-colour) 50%, transparent)`. `.government-talks` has it as its `border-top` with `margin-top: 2em` and `padding-top: 2em` (under the 1949 results, before and after the first pick). `drawTalks()` adds `hr.talk-rule` (`margin: 2em 0`) just before a negotiation response; no response, no line.
- **New text fades in** (rule 17, `js/fade.js`): `window.fadeIn(elements)` adds `.fade-in` (`new-text-fade var(--new-text-fade)`, `--new-text-fade: 1.5s`, the owner's since Round 36, opacity only, ending at the element's own opacity) and removes it when its animation ends. What fades: after `May we do our best...`, the results heading, table and talks (not the hemicycle or the text above); after `PFJP Minority Government`, everything in the talks; after a later talks pick, the divider before the response and everything after it; a new main-screen page (`card`, `advisor`, `legislative`, `executive`, `main`), everything inside the box; a drawn card, only that card; a new prologue scene from a choice (`enterScene(id, true)`), the paragraphs and choices, plus the header if its year, date or title changed. Never on the first appearance of the prologue or the election event, `game.redraw()`, loading, Options, tab switches, pop-up boxes or the notice. No glow, no new Option.

## Options (tell the owner: they asked to be reminded)

| Setting | Effect on the game screen |
|---|---|
| Backgrounds | **No setting any more (Round 15):** the map is always shown. |
| Event images | **Off: the leader's picture isn't shown** (since Round 31 only the picture: the advisor part beside it stays) (the base game calls event pictures "portraits"). The crest, the tab bar and the arrows are interface, not pictures, and always show. |
| Animations | **No setting any more (Round 15):** the box, bar and portrait always fade in. |
| Colour scheme | **No setting any more (Round 15):** the game is always dark. |
| Music | No effect (the prologue track keeps playing). |
| Side panel (Round 17) | None. Event images Off hides only the portrait's picture, and Hover words has no keywords to turn off in the panel. |
