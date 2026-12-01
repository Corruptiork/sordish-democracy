# Intro UI: layout, pages and buttons (`js/intro.js`, `js/settings.js`, `js/saves.js`)

## Overall flow

1. The opening sequence (`guide/opening-sequence.md`) ends with the clear map and the Intro UI fading in. The Main Theme is already looping.
2. The Intro UI shows the top bar, the title and the centre menu. Buttons open **pages** or **overlays**, and Back / Exit / Close returns to the menu.
3. **Start Game** stops the Main Theme, starts the prologue music and goes to the **Prologue UI** (`guide/prologue-ui.md`, from Round 5).

## Layout (based on Germany to Save)

GtS has a narrow centred column over the background picture: a small bar of text links at the top left, a large uppercase title, a banner image, then a framed menu box with stacked buttons, thin dividers and the first item in bold.

| Part | Ours |
|---|---|
| **Top bar** (base: `#header-links` in `out/html/index.html`) | Exactly four buttons: **Save/Load · Options · Achievements · New Game**. The box fits its buttons tightly (no empty space, small padding) and is centred above the title. |
| **Title** | `SORDISH DEMOCRACY`: large (about `3.2em`), one line on desktop and centred on the page even if wider than the column, **no drop shadow** |
| **Banner image** | The **Sordland map** (`assets/img/sordland_map.webp`) in `#intro-banner`, between the title and the menu box. It's exactly as wide as the menu box, the whole square map with nothing cropped, in a thin dark frame (about `3px solid #141414`) with about `1em` above and below. It's only on the main menu (hidden on pages), fades out on Start Game and returns with New Game. It isn't clickable, and no option hides it. |
| **Centre menu box** (base: `@start_menu_2` in `root.scene.dry`) | **Start Game** (bold) · **Library** · **Credits** · **Discord**. Styled **exactly like the page boxes**: same padding, frame and background, with the bordered list inside. No heading. |
| **Background** | The **Merkopa animation** (`assets/video/merkopa_animation.mp4`, silent, looping), unblurred. The still (`assets/img/merkopa.jpg`) shows instead with Animations Off, or whenever the video can't play. Background Off shows neither. |

- Column `max-width: 540px`, centred (except the Achievements page, below). Mobile breakpoint `max-width: 560px` (both from the base game).
- **Overlays** (Options, Save/Load) sit on top of everything: dark see-through backdrop, centred panel, a Close button, and clicking outside closes them. Base: `.overlay` / `.overlay_top`.
- **Pages** (Library, Achievements, Credits, Discord) replace the menu box's content while the top bar and title stay, and each has a Back/Exit.
- Opening or closing anything must **not** restart, pause or change the Main Theme.

## Every button

**Start Game** (centre menu)
- Fades the Main Theme out over about 1 s and stops it. This is the **only** button that stops it. Only New Game can bring it back.
- From Round 5 (Step 4), it fades **the whole screen** to black: the background, map, title, menu box **and the top bar**. The Main Theme fades out and the prologue music starts. Then comes the quote, and the prologue screen fades in with the top bar back (`guide/prologue-ui.md`).

**New Game** (top bar, `window.newGame()`)
- **Before Start Game, it does nothing.** It's greyed out like the disabled Save button: no hover colours, and clicks do nothing.
- **After Start Game**, it's clickable and:
  1. Asks first, in a small overlay in the Options/Save style: **"Are you sure you want to start a new game? Unsaved progress will be lost."** with **Yes** / **No**. No, Escape and clicking outside cancel. No browser `confirm()`.
  2. On Yes, **resets the game:** `Q` goes back to its starting state (empty for now; later the values from `root.scene.dry → @start`), with a marked hook for anything else. Save slots, achievements and settings are kept.
  3. **Returns to the Intro UI:** closes overlays, fades the game screen out and the title and main menu back in. It never replays the warning, logo, click to begin or loading screen. New Game is greyed out again.
  4. **Plays the Main Theme again from the beginning** (a new game is a fresh start).

**Options** (top bar, overlay; base: `#options` in `index.html`, option functions in `game.js`; GtS look)
On/Off radio pairs unless noted, in this order:

| Setting | Behaviour |
|---|---|
| Background | On = the Merkopa background (the animation, or the still); Off = plain colour (base `enableBg` / `disableBg`) |
| Event images | Save the choice only (base `enableImages` / `disableImages`). It doesn't hide the Sordland map on the menu. |
| Animations | Off = no fades or transitions **after** the opening sequence, and the background is the **still** instead of the animation (from the moment the map first appears, even in the opening). The opening's own fades, blur and pulse always animate. (base `enableAnimate` / `disableAnimate`) |
| Skip intro | On = from the next load, the logo and loading screen are dropped: warning → blurred map with "Click anywhere to begin" → Intro UI (see `guide/opening-sequence.md`). **Off by default.** |
| Music | Off = mute; On = carry on from the same point (base `enableAudio` / `disableAudio`) |
| Music volume | Slider 0–100 with a `%` beside it, live (base `setVolume`) |
| Sound effects | Save only |
| Effects volume | Slider 0–100 with a `%`, save only |
| Colour scheme | Light / Dark. **Dark is the default.** (base `enableLightMode` / `enableDarkMode`) |

- Close button, and clicking outside also closes it. Everything is saved to `localStorage` and restored on load.
- Left out on purpose: Language, Mods, Font size and the music player. Only add them if the owner asks.

**Library** (centre menu, page; base: `library.scene.dry`)
- Heading **The Library**. Intro text, exactly as the owner wrote it:
  > Here you will find information on the government and politics of the Sordland. Given the obscurity of Sordland's lore, hypotheses have been made when relevant, with sources cited when relevant.
- Links (as `ul.choices`):
  1. Sordish system of government
  2. Timeline of canon events surrounding Sordland
  3. Demographics
  4. Political Parties/Organisations
  5. Internal Factions
  6. International Relations
  7. **Exit Library**
- Each topic page has its heading, `PLACEHOLDER TEXT`, then the same list again.

**Save/Load** (top bar, overlay; copy the base game's `#save` table **exactly**)
- Rows `Auto-0`, `Auto-1`, `0`–`7`. Each row has Save/Load, Delete, an info cell (where and when, or `Empty`) and Export. Under the rows: **Import save file:** with a file picker, then **Close**.
- Saves are JSON in `localStorage`: `{ version, savedAt, screen, Q }`.
- On the Intro UI, Save is greyed out. Load is a marked hook; when it's built, loading also stops the Main Theme. There's a marked autosave hook too (base: `window.onNewPage`). Engine reference: `github.com/aucchen/dendrynexus`.

**Achievements** (top bar, page; GtS format; base: `@achievements` in `game_over.scene.dry`)
- `Completed: X/Y`, then two-column cards: a grey square image, a bold title and a description. Unearned cards are dimmed.
- **Big and roomy, with the same colours:**
  - image about `88px`;
  - card text `1em`, title about `1.1em`;
  - about `1em` padding inside each card;
  - about `1.25em` between cards.
- The content box is widened to about `760px` on this page only, so two cards fit side by side. One per row on mobile.
- No difficulty types and no medals. 4 placeholder achievements. Saved in `localStorage` across playthroughs. **Back**.

**Credits** (centre menu, page; base: `credits.scene.dry`)
- `PLACEHOLDER TEXT`, then **Music Sources**, **Image Sources**, **Other Sources** and **Back**.
- Each sub-page has `PLACEHOLDER TEXT` and **Back**. Other Sources includes: *Based on "Social Democracy: An Alternate History" by Autumn Chen (MIT licence).*

**Discord** (centre menu, page; GtS style)
- The owner's image `assets/img/divorce.jpg` across the box, then the link `discord.gg/7aR7FmXcqh`, which opens in a new tab. **Back**.

## Assumptions

- Library is in the centre menu, not the top bar. The top bar has exactly Save/Load, Options, Achievements and New Game, and is centred above the title (confirmed by the owner).
- Before Start Game, New Game is shown greyed out rather than hidden.
- Only the Achievements page box is widened (to about 760px).
- The Sordland map is shown whole (square), so it's taller than GtS's banner, and on a laptop the player may scroll a little to reach Start Game. The owner may later want it cropped to a wide strip or made smaller.
- No option hides the Sordland map. The owner may later tie it to Event images.
