# The side panel (Round 17, changed by Rounds 18, 20, 21 and 22)

The owner's "roots" column (`guide/game-screen.md` reserved it in Round 13) holds **a status panel on the left of the game screen, with tabs.** It is based on the base game's status sidebar (`#stats_sidebar` in `out/html/index.html`, `source/scenes/status.scene.dry`) as Dynamic Social Democracy (DSD) shows it.

> **Round 18 changed this panel** (`guide/tasks/round-18.md`). This file describes it **as it was after Round 18** (Round 20, below, changes it again): the tab buttons live in the top-left bar (they replaced the old economy, globe and number display), the crest is a button that hides and shows everything, the panel is dark like the prologue with bigger text, the GNA composition is a vertical list with seat numbers, and the "not formed" dropbox has a new look.
>
> **Round 20 changed it again** (`guide/tasks/round-20.md`): the tab bar has **two lines** of tabs and holds the date and Party funds in its spare room, the panel is **centred and joined to the bar**, the panel's text is **green** with a **yellow hover**, the white outline is **0.5 px**, `IND` has a colour (`#d4d4d4`), the lines in the "not formed" dropboxes are **dimmed**, and the GNA composition **opens when you click a party**. (Round 21, below, changed the bar again.)
>
> **Round 21 changed it a third time** (`guide/tasks/round-21.md`): the bar is **longer** (it runs from the panel's left edge to its right edge) with the crest **inside** its left end, the **date and Party funds are out of the bar** (back on the Main tab), the bar **tucks away behind the crest** when the crest is pressed (it stops at the panel's left edge), `GNA composition` is a **small centred title**, USP, NFP, CPS and SLP are **heavier**, and the clickable GNA abbreviations have **dotted underlines**. The sections below are as they are after Round 21; if a line disagrees with the code, the code is from before Round 21.
>
> **Round 22 added a format change** (`guide/tasks/round-22.md`): a **faint horizontal line under every title** in the panel (a long one under the big headings, a shorter one under the small titles). CSS only; see "The lines under the titles (Round 22)". The top bar is not touched.

The owner's pictures of DSD's panel are in `Claude Code/Sordish Democracy Assets/References/Side panel (DSD)/` (you can view images). **They show DSD's German parties and names: copy the layout and the colouring idea only, none of the words.** The owner's sketch of where the column sits is `References/Game screen/Layout sketch (roots box).png`.

**The owner is giving this in steps.** The **Main**, **Politics**, **Defence** (Round 25) and **Polls** (Round 27) tabs are built. The **Situations** tab exists but stays empty (just `PLACEHOLDER TEXT`) until the owner describes it. **Don't copy anything else from DSD's pictures** (industrial backing, economics) unless the owner asks: the paramilitaries and the polls are in only because the owner asked for those tabs.

## The rules for this panel

1. **Every word is the owner's.** Where they gave none, it says `PLACEHOLDER TEXT`; an invented number is marked `// PLACEHOLDER`.
2. **It is not an area of text.** Never give it the class `text-area`, so no keywords, keyword dotted words or summary boxes appear in it (the owner didn't ask for them here). **The dotted underlines on the clickable GNA and relations abbreviations (Rounds 21 and 24) are controls, not keywords. The one exception (Round 25): the Republican Youth Federation's name on the Defence tab's Strength line is a hand-made pop-up word** (the owner then removed the Red Youth's and Young Sords') (see "The Defence tab (Round 25)"). Draw everything with `textContent`, never `innerHTML`.
3. **Party names are coloured** (rule 12, `guide/parties.md`) by the panel's own code, as the results table does: `<span class="party-name pfjp">`. **Headings are titles, so a party name in a heading stays plain, with one exception the owner asked for (Round 18): the `PFJP` in `Internal factions of the PFJP` is coloured.** `IND` is coloured `#d4d4d4` in the panel like the others (the owner, Round 20).
4. **Everything is drawn from `Q`** by `window.panel.update()` (`js/panel.js`). `hud.update()` calls it at its end (`if (window.panel) window.panel.update();`), so every later round that already calls `hud.update()` redraws the panel too.
5. **The panel's own state is in `Q`** (below), so a save is still just `Q`.

## The three parts, and how they hide

The owner's idea (Round 18): **the crest (the emblem of Sordland) is a button.** The panel is the "roots box"; above it is the **tab bar**. **Round 20:** the bar has **two lines** of tabs, and the panel **hangs straight under it** (one shape, no gap) and is **centred in the left column**. **Round 21 (the owner: "extend that way it doesn't get cut off half way through the emblem, shift the emblem more towards the right so it fits in"):** the bar now runs **from the panel's left edge to its right edge** (the same width as the panel), and the crest sits **inside** the bar's left end, so the bar is never cut off at the crest's middle.

```
   +-----------------------------------------+
   | (crest)  [ Main  Politics  Defence ]    |
   |          [ Polls  Situations  Debug ]   |
   +-----------------------------------------+
   |  the roots box (the panel)              |
   |                                         |
   +-----------------------------------------+
```

- **Pressing the crest hides everything, in this order:** the roots box slides **up into the bar's bottom edge**, then the tab bar slides **left, behind the crest, and is cut off at the roots box's left edge** (the owner, Round 21: "No it stops at the end of the emblem. If however the topbar because of the roots box extends slightly further, then just end it where the root box ends vertically."). It never goes past that vertical line and never goes off the screen. Only the crest is left, where it was.
- **Pressing it again shows everything, in the reverse order:** the tab bar slides out from behind the crest (from the roots box's left edge), then the roots box slides down out of the bar.
- Each slide takes about `0.45s`; one after the other, so about `0.9s` in all (`--roots-slide-ms: 450`, `/* PLACEHOLDER */`). Pressing it again halfway just reverses, with no jump.
- `Q.panel_collapsed` (`false` at the start) remembers it. The game starts with everything shown (once the results are in).
- **The crest does nothing before the first election results are on screen** (there is nothing to hide yet): no pointer, no hover.
- **No words anywhere on it.** Give the button an `aria-label` (`Show or hide the side panel`, the one word of ours, for screen readers only) and `aria-expanded`.

## Where it is and what it looks like

- **When it shows:** the tab bar and the panel appear only **once an election has been held** (`Q.last_results` is not `null`). On the 1949 election event, before the vote, only the crest is there; the bar and the panel **fade in (about 1 s) when the results appear**. Reason: before the vote the GNA is the old one (the USP is biggest), which would clash with the owner's "at the start of the game the PFJP is a majority government". A game that is drawn again after the election (a load, or `hud.update()`) shows them at once (or collapsed, if `Q.panel_collapsed` is `true`).
- **Narrow windows:** the bar and the panel are hidden at and below the width in "Narrow windows" (the box needs the room), like the portrait. The crest stays as a picture and does nothing.
- **Event images Off does not hide it** (it is interface, not a picture).
- **The panel is centred in the left column** (the owner, Round 20: "roughly the same space between the end of the screen and the election results UI"): the election box starts at `--roots-width`, so the panel has `--roots-gap` of space on its left and the same on its right.

### The markup (`index.html`, inside `#game-screen`)

```html
<!-- The top-left bar (js/hud.js, js/panel.js): the crest is the button that hides the tabs and the panel. -->
<div id="hud">
  <button type="button" id="hud-crest-button" aria-label="Show or hide the side panel" aria-expanded="true">
    <img id="hud-crest" src="assets/img/sordland_logo.webp" alt="" aria-hidden="true">
  </button>
  <!-- The clip (Round 21): it starts at the roots box's left edge, so the bar is cut off there when it slides away. -->
  <div id="hud-bar-clip">
    <div id="hud-bar" class="panel-hidden">
      <!-- Two rows of tabs (Round 20): Main, Politics, Defence / Polls, Situations, Debug (Round 28). -->
      <div id="side-tabs" role="tablist">
        <div class="tab-row" role="presentation"></div>
        <div class="tab-row" role="presentation"></div>
      </div>
    </div>
  </div>
</div>
<!-- The leader's portrait: unchanged. -->
<div id="leader-portrait" hidden>...</div>
<!-- The side panel (js/panel.js, guide/side-panel.md): drawn from Q by panel.update(). -->
<div id="side-panel-clip">
  <div id="side-panel" class="panel-hidden">
    <div id="side-body"></div>
  </div>
</div>
```

The old economy block, globe and number pills are **gone** (Round 18). **`#hud-bar-clip` stays in Round 21, with new rules** (it now starts at the panel's left edge and cuts the bar off there when it slides away: see the table below). **Round 21 also removed the bar's `#hud-status` (the date, the banknote and Party funds): the date and Party funds are lines on the Main tab again** (see "The date and Party funds").

### The geometry (CSS variables, all `/* PLACEHOLDER */`)

```css
:root {
  --roots-width:  min(26vw, calc((100vw - 39.6rem) / 2));        /* the column the election box never enters (Round 20, as built) */
  --panel-width:  min(calc(var(--roots-width) - 1rem), 24rem);   /* unchanged */
  --roots-gap:    calc((var(--roots-width) - var(--panel-width)) / 2);   /* the same space on each side of the panel */
  --crest-size:   5.5rem;                                        /* the crest's width, unchanged */
  --crest-pad:    0.3rem;                                        /* Round 21: room above and below the crest, inside the bar */
  --crest-left:   0.4rem;                                        /* Round 21: room to the left of the crest, inside the bar */
  --bar-height:   calc(var(--crest-size) + 2 * var(--crest-pad));   /* Round 21: 6.1rem (it was 5.5rem) */
  --bar-top:      0.5rem;                                        /* level with the crest's old top edge */
  --panel-top:    calc(var(--bar-top) + var(--bar-height));      /* the panel starts where the bar ends: no gap */
  --panel-bottom: calc(min(22vh, 15rem) + 3rem);                 /* clear of the leader's portrait: its height, padding and a gap */
  --roots-slide-ms: 450ms;
}
```

(`--bar-left` is gone (Round 21): the bar's left edge is the panel's left edge. At 1440 px wide `--roots-gap` is `0.5rem`; at 1730 px it is about `2rem`, because the panel stops growing at `24rem`. Under 900 px `--roots-width` is `0px` and `--roots-gap` comes out as `0.5rem`; check the crest is still on screen there.)

| Part | Value |
|---|---|
| `#hud` | `position: fixed; top: var(--bar-top); left: var(--roots-gap); z-index: 2` (above the panel). **No size of its own** (Round 21: its left is the panel's left edge, so the crest sits over the panel's column, not at the screen's corner). `pointer-events: none` on `#hud` itself; `pointer-events: auto` on the crest button and on `#hud-bar` |
| `#hud-crest-button` | `position: absolute; left: var(--crest-left); top: var(--crest-pad); z-index: 1` (over the bar: it is **inside** the bar's left end, Round 21). No border, no background, `padding: 0`, `display: block`, `border-radius: 50%`. `cursor: pointer`; hover `filter: brightness(1.15)`; a visible focus ring in `--hud-cream`. Once no results are on screen: `disabled`, no pointer, no hover. **It never moves**, whether the bar is shown or hidden |
| `#hud-bar-clip` | `position: absolute; left: 0; top: 0; width: var(--panel-width); height: var(--bar-height); overflow: hidden; pointer-events: none` (Round 21; it used to be offset by `-2.75rem` and start at the crest's middle). Its left edge is the panel's left edge, **the vertical line where the roots box ends**: the sliding bar is cut off there (the owner, Round 21). Its box is exactly the bar's box, so nothing of the bar shows outside it. The crest is **not** inside it |
| `#hud-bar` | `position: absolute; left: 0; top: 0; box-sizing: border-box; width: var(--panel-width); height: var(--bar-height)`, so **its left edge is the panel's left edge and its right edge is the panel's right edge** (it can never reach the election box). Background `rgba(2, 2, 2, 0.97)` (the panel's top colour: no seam). `border: 1px solid #706a56` on the **top, left and right** only. Top corners rounded `0.9rem`, **bottom corners square**. Padding `0 0.9rem 0 calc(var(--crest-left) + var(--crest-size) + 0.4rem)` (about `6.3rem` on the left: room for the crest). The two tab rows are centred vertically in it. It sits inside `#hud-bar-clip`, which cuts it off at the panel's left edge when it slides away |
| `#side-panel-clip` | `position: fixed; left: var(--roots-gap); width: var(--panel-width); top: var(--panel-top); bottom: var(--panel-bottom); overflow: hidden; z-index: 1; pointer-events: none`. Its top edge is the bar's bottom edge, so the panel slides up **into the bar** |
| `#side-panel` | `position: absolute; left: 0; right: 0; bottom: 0; top: 0; pointer-events: auto`, a flex column. **No top border and square top corners** (it continues the bar, which has the same left and right edges); the other edges and corners keep the `#706a56` border and `0.4rem` radius. **No box-shadow** (the clip would cut it off) |
| Hidden by the crest | `body.roots-collapsed #side-panel { transform: translateY(calc(-100% - 4rem)); visibility: hidden }` and `body.roots-collapsed #hud-bar { transform: translateX(calc(-100% - 2px)); visibility: hidden }`: the bar's own width plus a little, so it ends **completely outside `#hud-bar-clip`**, which cuts it off at the panel's left edge (the owner, Round 21: "No it stops at the end of the emblem. If however the topbar because of the roots box extends slightly further, then just end it where the root box ends vertically."). It passes behind the crest on its way and never goes off the screen. `panel.update()` sets the body class from `Q.panel_collapsed` |
| The order | Hiding: the panel moves first (`transition: transform var(--roots-slide-ms) ease, visibility 0s linear var(--roots-slide-ms)`, no delay), then the bar (the same, with `transition-delay: var(--roots-slide-ms)`). Showing: the bar first (no delay, `visibility` visible at once), then the panel (`transition-delay: var(--roots-slide-ms)`). Put each transition on the state it goes **to**, so the delays come out right. Hidden parts must not be reachable with Tab (that is what `visibility: hidden` is for) |
| Before the results | `panel.update()` adds the class `panel-hidden` (`opacity: 0; pointer-events: none; transition: opacity 1s ease`) to **both** `#side-panel` and `#hud-bar`, and removes it when `Q.last_results` is not `null`. `window.game.showBlack()` adds it to both without a fade (as it does now for the panel), and neither is in the fade-in list in `begin()` |

### Narrow windows (Round 20, re-measured in Round 21)

The bar's right edge is the panel's right edge, so **it can never touch the election box or the top menu** (the menu starts well to the right of the column). What can run out of room is the tabs. Measure in Chrome:

- **Tab text:** `font-size: clamp(0.8rem, ..., 1rem)` and padding to match, so **row 1 (Main, Politics, Defence) fits the bar's inner width with at least `0.4rem` to spare at every visible width.** Never below `0.8rem`; never hide a single tab.
- **Hide the bar and the panel** (`display: none` on `#hud-bar-clip` and `#side-panel-clip`, `pointer-events: none` on the crest button) at and below the first width where row 1 doesn't fit at `0.8rem`. In Round 20 it was 1226 px; Round 21's bar has a little less room for the tabs (the crest is now inside it), so **expect about 1240 px**. **If that width is above 1280 px, don't hide: stop and tell the owner the number.**
- **The date and funds are not in the bar any more** (Round 21), so there is no width at which they move: they are on the Main tab at every width where the panel shows.

**As built (Round 20, measured in Chrome; kept for the numbers):** tab text `clamp(0.8rem, 5.3vw - 54px, 1rem)`; tab padding `0.4rem 0.7rem`, or `0.4rem 0.4rem` at 1400 px and below; the bar and panel hid at 1226 px and below. **`--roots-width` is `min(26vw, calc((100vw - 39.6rem) / 2))`**: below about 1320 px the election box's 36em minimum width (`39.6rem`) would push it into the 26vw column, so the column narrows instead; the panel keeps equal space on its left and right (8 px each at 1440 px and below).

**Round 28:** row 2 (Polls, Situations, Debug) is about 6 px wider than row 1, so the bar and panel now hide at **1254 px and below** (`@media (max-width: 1254px)`); at 1255 px a bold `Situations` on row 2 keeps about `0.4rem` to spare (measured in headless Chrome). **As built (Round 21, measured in headless Chrome):** the bar and panel hide at **1236 px and below** (`@media (max-width: 1236px)`); at 1237 px row 1 still has `0.41rem` to spare, and its tightest elsewhere is `0.67rem` at 1401 px. Tab text `clamp(0.8rem, 5.3vw - 54px, 1rem)`, tab padding `0.4rem 0.7rem`, or `0.4rem 0.4rem` at 1400 px and below (both unchanged). The bar is `6.1rem` tall (`97.6px`); the crest has `0.4rem` on its left and `0.3rem` above and below. The stroke (`--panel-bold-stroke`) is `0.5px`. Collapsed, the bar's right edge ends 2 px left of the clip (nothing left). The dotted lines use `currentColor`; on USP, NFP, CPS and SLP the white outline (a text-shadow) is also drawn around the dots, so they read clearly without a separate white rule.

## The tabs (in the bar)

Six buttons on **two rows** (the owner, Round 20: "give it a second line"), in this order, the owner's words: **row 1: Main, Politics, Defence; row 2: Polls, Situations, Debug** (Debug added in Round 28). (Ids: `main`, `politics`, `defence`, `polls`, `situations`, `debug`.)

- `<button type="button" role="tab">` each, drawn by `js/panel.js` into the two `.tab-row` divs inside `#side-tabs` (`role="tablist"`); each row is `display: flex; flex-wrap: nowrap; gap: 0.15rem`, left-aligned.
- **Look (on the dark bar):** the HUD's font (`"Open Sans", "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif`), `1rem` (`--panel-tab-size`, smaller on narrow windows as above), cream text (`--hud-cream`, `#e8e0d0`), no border, no background, padding about `0.4rem 0.7rem`, small rounded corners (`0.4rem`). **Active:** a `#282828` background and bold text. **Hover:** the gold the prologue's buttons use (`--button-hover-text-colour` `#f9dd6f` text on `--button-hover-bg-colour`); **pressed:** `--button-pressed-text-colour` on `--button-pressed-bg-colour`.
- Clicking a tab sets `Q.panel_tab`, redraws and scrolls `#side-body` to the top. Any other redraw keeps the scroll position.
- **Situations** shows one line, `PLACEHOLDER TEXT`, and nothing else (no heading). **Defence** (Round 25) and **Polls** (Round 27) are built (below).

## The date and Party funds (on the Main tab)

Round 20 moved them into the bar's second row; **the owner then said "Remove the date and funds" (Round 21)**, so they are **out of the bar** (no `#hud-status`, no banknote, no short months) and are **ordinary lines under `Status` on the Main tab again**, as they were before Round 20:

- **The date:** `monthYear(Q.month, Q.year)`: the long month and the year, no label: `November 1949`.
- **Party funds:** `Party funds: 2`, from `Q.party_funds`.

They are not deleted from the game, only from the bar. (If the owner wants them gone from the panel too, it is deleting these two lines.)

## The look of the panel (the owner, Round 18: "the same as the prologue")

The panel uses the colours of the prologue's centre panel (`#prologue-panel`), not the event box's parchment. Set them on `#side-panel` (not on `:root`: the dark text variables belong to `body`).

| Property | Value |
|---|---|
| Background | the prologue panel's gradient, copied: `linear-gradient(to bottom, rgba(2, 2, 2, 0.97) 0%, rgba(8, 7, 5, 0.85) 50%, rgba(8, 7, 5, 0.9) 100%)` (`--panel-bg-image`) |
| Edge | `1px solid #706a56` (the prologue panel's), small corner radius `0.4rem` |
| Text | **Suzerain's green:** `color: var(--panel-text-colour)` = `var(--link-colour)` (`#62b78a`; the owner, Round 20: "use the green colour for the text instead of the current one"; it was `var(--text-colour)`, `#c3c0a4`), `--panel-text-size: 1.1rem` (was `0.85rem`), line height about `1.35`; each line is its own paragraph with about `0.6em` below it |
| Headings | `color: var(--heading-colour)` (`#ddd3ab`), **`--panel-heading-size: 1.5rem`** (was about `0.85rem`: the owner: "much bigger"), centred, capitals, letter spacing `0.08em`, normal weight, about `1em` above and `0.6em` below. A long heading (`Internal factions of the PFJP`, `Inter-party relations`) may wrap onto two centred lines. **A faint line under each (Round 22)** |
| Scrolling | **`#side-body` scrolls when the content is taller than the panel** (`flex: 1 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: contain`, a thin scrollbar in `#706a56` on transparent, like `#prologue-panel-scroll`). The panel itself is `overflow: hidden`. The mouse wheel over the panel scrolls the panel, never the screen behind it |
| Padding | `#side-body`: `0.6rem 0.9rem 0.8rem 0.9rem` |

The party colours are the owner's, **unchanged**: the letters keep their exact colour. **On this dark background USP (about 1.6 : 1), NFP (about 2.5), CPS (about 2.8) and SLP (about 2.5) are hard to read**; PFJP, WPB, BFP, SWFP, ZVP and NSDAAAP are fine (the contrast table is in `guide/parties.md`). **The owner's answer: "give the USP or any other colour a white outline."** So, **in the side panel only**, every party name in those four colours gets a thin white outline drawn around the letters (it never replaces the fill). It is one CSS rule and no JavaScript:

```css
#side-panel {
  --panel-bold-stroke: 0.5px;     /* PLACEHOLDER: the owner, Round 21: "bold the parties with the white outline" (see below) */
  --panel-outline-width: calc(0.5px + var(--panel-bold-stroke) / 2);   /* the white line stays 0.5px wide (the owner, Round 20: "much smaller") */
}
#side-panel .party-name.usp,
#side-panel .party-name.nfp,
#side-panel .party-name.cps,
#side-panel .party-name.slp {
  -webkit-text-stroke: var(--panel-bold-stroke) currentColor;   /* Round 21: heavier letters, in the party's own colour */
  text-shadow:
    calc(-1 * var(--panel-outline-width)) 0 #fff,
    var(--panel-outline-width) 0 #fff,
    0 calc(-1 * var(--panel-outline-width)) #fff,
    0 var(--panel-outline-width) #fff,
    calc(-1 * var(--panel-outline-width)) calc(-1 * var(--panel-outline-width)) #fff,
    var(--panel-outline-width) calc(-1 * var(--panel-outline-width)) #fff,
    calc(-1 * var(--panel-outline-width)) var(--panel-outline-width) #fff,
    var(--panel-outline-width) var(--panel-outline-width) #fff;
}
```

**Round 23: the outline is not white any more** but a lighter shade of each party's own colour (the owner: "a lighter version of the party's colour as the stroke"): NFP `#d89e6e`, USP `#c185b2`, CPS `#dc6a78`, SLP `#6cb8db` (PLACEHOLDER; `--party-outline-nfp` etc. on `#side-panel`, given to each party as `--party-outline-colour`, which replaces `#fff` in the eight shadows). Where older text or checklist lines say "white outline", this replaces them.

**After Round 25 (the owner: "Do the outline for all parties honestly, include IND"):** every party name in the side panel now has the outline and the heavier letters, not just USP, NFP, CPS and SLP. The new shades (PLACEHOLDER: halfway between the party's colour and white) are PFJP `#9edbf8`, WPB `#ffd960`, BFP `#f2d891`, SWFP `#f5be9a`, ZVP `#f2b8e2`, NSDAAAP `#bebebe`, IND `#eaeaea`; the four from Round 23 are unchanged. One rule, `#side-panel .party-name`. Still panel only.

**Then (the owner: "For PFJP, IND, and ZVP make the outline darker than lighter so its easier to see"):** those three outlines are a darker shade instead (PLACEHOLDER: halfway between the party's colour and black): PFJP `#1f5c78`, ZVP `#723963`, IND `#6a6a6a`. The others keep their lighter shades.

The eight shadows make a solid outline around the letters in every browser (a white `-webkit-text-stroke` is **not** used for the outline: it eats into small bold letters; the stroke in Round 21 is in the party's own colour and only makes the letters heavier). **Round 20: the owner asked for it "much smaller", so it is `0.5px` (it was `1px`), in one variable.** (On a screen that isn't high-resolution a half-pixel outline can look faint; if the owner says so, `0.6px` or `0.7px` is the next step.) It applies everywhere inside the panel: the Main tab, the relations and leadership lists, the GNA list (the clickable abbreviations too) and inside the dropboxes. The other six parties get no outline, and neither does IND. **Don't** change any colour, and don't add the outline anywhere outside `#side-panel` (the owner asked about the panel: USP in the prologue and elsewhere is as before). If the owner later changes a colour, or adds a party that is hard to read on dark, its id goes in the same selector list.

**Round 24 (beige values):** what comes after a label's colon is the titles' beige (`var(--heading-colour)`, `#ddd3ab`), through `value()` in `js/panel.js` and `#side-body .panel-value`. Labels and colons stay green; party names keep their colours; the date has no colon, so only its year is beige. This holds for every tab and every later line (ground rule 14 in `CLAUDE.md`).

## Headings and lines

- **Section headings** (DSD's): in normal case in the code: `Status`, `Government`, `Inter-party relations`, `Party leadership`, `Internal factions of the PFJP` (with the `PFJP` as a coloured `party-name` span: `heading()` takes pieces, not just a string). **Each has a faint line under it** (Round 22, below).
- **Lines** are `Label: value` like DSD's. The label is plain; party abbreviations are coloured as the rule says.

## The Main tab

| Line (in this order) | What it shows | Where it comes from |
|---|---|---|
| Heading `Status` | | |
| The date | `November 1949` | `Q.month` and `Q.year`: the month's English name, then the year (the base game's `month` qdisplay) |
| Party funds | `Party funds: 2` | `Q.party_funds` (the owner: "basically party resources"; the base game's `resources`). **It is the only money display** (the status bar's wallet number is gone) |
| `PFJP position:` | `PFJP position: Minority Government` | `Q.pfjp_position` through the table below. `PFJP` coloured |
| Internal dissent | `Internal dissent: PLACEHOLDER TEXT` | A constant for now (DSD shows a coloured word such as "low"; the owner will say how) |
| Heading `Government` | | |
| President | `President: Frens Richter (PFJP)` | `Q.president`. **The name in the party's colour, the brackets plain and the abbreviation bold and coloured** (the owner: "do the colour thing DSD does") |
| Speaker | `Speaker: Manoly Suheil (PFJP)` | `Q.speaker`, drawn the same way |
| The title `GNA composition` | a small centred title (Round 21: no colon), then the vertical list, see below | `Q[party + '_seats']`, `Q.seats_total` |
| `Next election:` | `Next election: November 1953` | `Q.next_election_month` and `Q.next_election_year` (four years from the first election: the owner confirmed it) |

**`Q.pfjp_position`** (the owner: "majority government, minority government, toleration and opposition"). Since Round 30 the 1949 result sets it: `majority_government` at 126 seats or more, else `minority_government`:

| Stored | Shown |
|---|---|
| `'majority_government'` | Majority Government |
| `'minority_government'` | Minority Government |
| `'toleration'` | Toleration |
| `'opposition'` | Opposition |

(One table in `js/panel.js`, so it is one edit to change.) An unknown value shows `PLACEHOLDER TEXT`.

**President and Speaker:** at the start of the game the **President is the leader the player chose** and the **Speaker is the leader they didn't**, both PFJP (the owner confirmed it). `window.panel.start()` (called from `window.game.begin()`, before the first draw) fills them **only if they are still `null`**, from the prologue's flags and the leaders' names `js/hud.js` already has (`window.hud.leaders = LEADERS;`):

```js
Q.president = { name: 'Frens Richter', party: 'pfjp' };   // spirit_richter was chosen
Q.speaker   = { name: 'Manoly Suheil', party: 'pfjp' };   // the other one
```
With `spirit_suheil` it is the other way round. If neither flag is set, both stay `null` and the lines show `PLACEHOLDER TEXT`. The Skip Prologue popup sets the same flags, so it works too.

### GNA composition: click a party to see its factions (Round 20)

The owner (Round 17): "I do not want this to be how DSD does it", "% of the GNA, not number of seats", **"I want to reverse how we view politics: the left is sat on the right and the right is sat on the left."** The owner (Round 18): **"make it go up to down. The player should be able to see how many seats each faction controls. Like NFP, NFP factions, USP, USP factions. Show the % of seats and seat numbers for both the party and the factions."** The owner (Round 20): **"it should be if the player clicks the party abbreviation it reveals its factions composition, the composition of factions shouldn't be shown by default, plus there is no dropbox for that."**

So it is **a list from top to bottom, one line per party, and a party's three factions are hidden until the player clicks that party's abbreviation.** By default:

```
        GNA composition        (a small centred title, Round 21)
NFP: 0.8% (2 seats)
USP: 46.4% (116 seats)
PFJP: 49.6% (124 seats)
WPB: 0.0% (0 seats)
IND: 3.2% (8 seats)
```

After clicking `USP` (the other parties stay as they were):

```
NFP: 0.8% (2 seats)
USP: 46.4% (116 seats)
    Left: 15.6% (39 seats)
    Centre: 15.6% (39 seats)
    Right: 15.2% (38 seats)
PFJP: 49.6% (124 seats)
WPB: 0.0% (0 seats)
IND: 3.2% (8 seats)
```

- **Which parties:** those in `Q.parties` (the formed ones). At the start: NFP, USP, PFJP, WPB, IND. Every other party is in the "not formed" dropbox (below).
- **The order, top to bottom:** the hemicycle's order (`Q.parliament_order`, the screen's left to right, so the right of politics is at the top: the owner's "reverse"). **IND goes last, directly under WPB** (the owner, Round 18). That is where `parliament_order` already puts it, so there is **no special case**: filter `Q.parliament_order` to the parties in `Q.parties`. So 1949 reads **NFP, USP, PFJP, WPB, IND**.
- **A party's line:** `ABBR: x.x% (n seats)`. The abbreviation is **bold and in the party's colour** (`IND` in `#d4d4d4`), the rest plain. Seats are `Q[party + '_seats']` (the real seats from the election; a party with no value counts as `0`) and the % is `seats / Q.seats_total * 100` to **one decimal** (the results table's `oneDecimal`), so it matches `Q[party + '_r']`. Say `1 seat`, not `1 seats`.
- **The abbreviation is the control.** For every party except IND it is a `<button type="button" class="party-name usp panel-gna-toggle">` made to look like plain bold text (no border, no background, no padding, `font: inherit`, `cursor: pointer`; the party's colour and, for USP, NFP, CPS and SLP, the white outline and the heavier stroke, as everywhere else in the panel), **with a dotted underline in its own colour** (Round 21, below), with `aria-expanded` (`true` while its factions show) and `aria-controls` pointing at that party's factions block. **Hover:** the abbreviation goes the hover yellow (`#f9dd6f`); **pressed:** `#d4bc5e`. A visible focus ring (`outline: 2px solid var(--hud-cream); outline-offset: 2px`).
- **Clicking** adds the party's id to **`Q.gna_open`** (an array; `[]` at the start) or removes it, redraws, keeps `#side-body`'s scroll position and puts the keyboard focus back on the same button. **Several parties can be open at once.** `Q.gna_open` is in `Q`, so a save keeps it, and switching tabs, `hud.update()` and the crest's hide-and-show leave it alone. An id in it that isn't in `Q.parties` is ignored.
- **No dropbox for this** (the owner): not a `<details>`, no arrow and no label. The abbreviation is the only control. The "not formed" dropbox at the end of the GNA list is a different thing and stays.
- **The three faction lines under an open party** (indented about `1.2rem`, no bold, no party colour; the panel's green): `Left`, `Centre`, `Right`, **always in that order, top to bottom** (it is a vertical list, so nothing is mirrored), each `Label: x.x% (n seats)` with the % again **of the whole GNA** (not of the party), so the three always add up to the party's line. When they open from a click they fade in as the dropbox's parties do (Round 35: `new-text-fade var(--new-text-fade)`, about 1.5 s, opacity only; the old `0.2s` `panel-dropbox-in` slide is gone), only on the click and not on a redraw.
  - **IND has no factions** (an independent has no faction: the owner confirmed "no factions at all"). **IND is not a button, and pressing it does nothing:** no click handler, no pointer cursor, no hover effect, no change to `Q` and nothing in the console (the owner, Round 18: "pressing IND when it comes to seat composition should do a whole load of nothing"). The same goes for a faction line and for a party's percentage: only the abbreviation is a control.
  - **The split is a placeholder** (the owner: "for now it is a placeholder, so just make it left, centre, right"): the party's seats split into three, **the biggest group first**: `base = Math.floor(seats / 3)`, `extra = seats % 3`; `left = base + (extra > 0 ? 1 : 0)`, `centre = base + (extra > 1 ? 1 : 0)`, `right = base` (`// PLACEHOLDER`). So 126 → 42 / 42 / 42, 124 → 42 / 41 / 41, 116 → 39 / 39 / 38, 4 → 2 / 1 / 1, 2 → 1 / 1 / 0.
  - If `Q.gna_factions[party]` exists (`{ left, centre, right }`, **in seats**, later) use that instead; it doesn't exist yet.
- Spacing: a little room above each party (about `0.45em`) and the faction lines close together, so a party and its open factions read as one block.
- **`GNA composition` is a small centred title** above the list (Round 21, below); it isn't a plain `Label:` line any more and it has no colon.

### Text colour, hover, IND and the dimmed lines (Round 20)

- **Text colour:** the panel's body text (every plain line, label and faction line) is **Suzerain's green**, `var(--link-colour)` (`#62b78a`), through `#side-panel { --panel-text-colour: var(--link-colour); color: var(--panel-text-colour); }` (the owner: "use the green colour for the text instead of the current one for the roots box"). **Headings keep `var(--heading-colour)`**, the dropbox's semi-title keeps `var(--muted-text-colour)`, and party names keep their party colours.
- **Hover:** the owner: "use the yellow colour for any terms hovered over". Anything the player can click in the panel goes `var(--button-hover-text-colour)` (`#f9dd6f`) on hover and `var(--button-pressed-text-colour)` (`#d4bc5e`) when pressed: **the GNA abbreviations** (above). The tabs and the dropbox bar already go gold. Text that can't be clicked doesn't react.
- **IND:** `--party-ind: #d4d4d4` (the owner, Round 20: "colour for IND is d4d4d4"). In the panel `IND` is drawn like the other parties, `<span class="party-name ind">` (`partySpan()` no longer skips it), with `#side-panel .party-name.ind { color: var(--party-ind); }` and **no outline** (it reads well on dark). The hemicycle's seats and the results table's colour boxes use the variable. **There is no global `.party-name.ind` rule:** the results table's `IND:` label sits on parchment, where `#d4d4d4` would be nearly invisible (about 1.2 : 1), so it stays plain.
- **Dimmed lines:** every party line inside a "not formed or banned" dropbox (all three sections) is drawn at `opacity: var(--panel-unformed-opacity)` (`0.6`, `/* PLACEHOLDER */`; the owner: "if the party is not formed, in the dropbox make the text opacity less than 100%"), **abbreviation and outline included**: `#side-body .panel-dropbox-body .panel-line { opacity: var(--panel-unformed-opacity); }`. The semi-title and the arrow bar stay at full strength. A banned party (BFP) is dimmed too. When a party is formed it moves to the main list at full strength.

### The GNA composition's title, the heavier parties and the dotted lines (Round 21)

- **The title.** The owner: **"make GNA composition its own title but not like GOVERNMENT and STATUS, a smaller one but with their colour? Also centre it and remove the :"**. It is an `<h4 class="panel-subheading">GNA composition</h4>` (`el('h4', 'panel-subheading', 'GNA composition')` in `drawGna()`): not one of the big headings. "Their colour" is the headings' colour (`--heading-colour`, `#ddd3ab`). It has **no `text-transform` and no wide letter spacing** (those are what make `GOVERNMENT` and `STATUS` look the way they do). It sits under `Speaker`, where the old `GNA composition:` line was.

```css
#side-panel { --panel-subheading-size: 1.2rem; }   /* PLACEHOLDER: smaller than the headings' 1.5rem */
#side-body .panel-subheading {
  margin: 0.9em 0 0.4em 0;
  font-size: var(--panel-subheading-size);
  font-weight: normal;
  line-height: 1.2;
  text-align: center;
  color: var(--heading-colour);
}
```

- **The heavier parties.** The owner: **"Bold the parties with the white outline so it's easier to see the letters."** USP, NFP, CPS and SLP are **already bold** (weight 700) wherever they appear in the panel, so the owner means heavier than that. The rule in "The look of the panel" adds a same-colour stroke (`-webkit-text-stroke: var(--panel-bold-stroke) currentColor`, `0.5px`, `/* PLACEHOLDER */`) and keeps the white line `0.5px` wide by adding half the stroke to `--panel-outline-width`. Check in Chrome at 100% and 200% zoom: the four look clearly heavier than the other abbreviations, the letters don't clog, the white outline is still visible. If `0.5px` clogs, lower it; **never above `0.7px`**. Colours never change. Panel only. (If the owner meant a thicker white outline, that is `--panel-outline-width`.)
- **The dotted lines.** The owner: **"give every party where faction seats are displayed their own dotted lines to indicate to players it can be interacted with."** Every clickable GNA abbreviation (every party in the list **except IND**) gets the keywords' dotted underline **in its own colour** (`currentColor`), so it goes yellow with the word on hover:

```css
#side-body .panel-gna-toggle {
  text-decoration: underline dotted;
  text-decoration-color: currentColor;
  text-underline-offset: 0.15em;
}
```

  Only the abbreviations: not the percentages, not the faction lines, not the lines in the "not formed" dropbox, not `IND` (it does nothing). **Check USP, NFP, CPS and SLP:** their colours are hard to read on the dark panel, so if their dots can't be seen clearly, make just those four lines white (`text-decoration-color: #fff`) and say so. **These lines are controls, not keywords:** they don't depend on the Hover words option, and the panel is still not a `text-area`.

### The lines under the titles (Round 22)

The owner: **"I'd like a horizontal line added under every title (even the minor ones), not at 100% opacity, using the same colour as the titles. For minor titles, a smaller horizontal line is used. This is for the roots box, not the topbar."**

Every title in the panel gets a thin horizontal line under it, **faint** (not 100% opaque) and **in the title's own colour**:

| Title | Class | The line |
|---|---|---|
| The five section headings (`Status`, `Government`, `Inter-party relations`, `Party leadership`, `Internal factions of the PFJP`) | `h3.panel-heading` | **Long:** the full width of the panel's text area, in the heading's colour (`#ddd3ab`) |
| `GNA composition` | `h4.panel-subheading.panel-rule-full` | **Full width** like the big headings (the owner, after Round 29; it was short before), `#ddd3ab` |
| `Not formed or banned` (in each dropbox) | `p.panel-dropbox-title` | **Short:** centred, `40%` of the width, in its own `#9e9980`. It **replaces** the old full-width `#706a56` border (one line, not two) |

```css
#side-panel {
  --panel-rule-opacity: 0.5;          /* PLACEHOLDER: the owner: "not at 100% opacity" */
  --panel-rule-minor-width: 40%;      /* PLACEHOLDER: the shorter line under the small titles */
}
#side-body .panel-heading::after,
#side-body .panel-subheading::after,
#side-body .panel-dropbox-title::after {
  content: '';
  display: block;
  width: 100%;
  height: 1px;
  margin: 0.4em auto 0;               /* centred, a little under the words */
  background: currentColor;           /* the title's own colour */
  opacity: var(--panel-rule-opacity); /* only the line fades; the words stay at full strength */
}
#side-body .panel-subheading::after,
#side-body .panel-dropbox-title::after {
  width: var(--panel-rule-minor-width);
}
```

In `#side-body .panel-dropbox-title`, **delete** `padding-bottom` and `border-bottom: 1px solid #706a56` (the new line replaces them).

- **A pseudo-element, not a border,** so the opacity fades only the line (opacity on the title would fade its words), and `currentColor` so the line follows the title's colour. The `PFJP` in `Internal factions of the PFJP` is a span, so that line is the heading's colour, not the PFJP's.
- **"Smaller" means shorter.** All the lines are `1px` thick (a thinner line blurs on ordinary screens). A heading that wraps onto two lines has one line under both.
- The titles themselves (size, colour, case, centring, margins) don't change; whatever is under a title moves down by the line's height and gap. If a line sits too close to or too far from its words, change the one `margin` above.
- **Nothing else has a line:** not the tabs, the crest or the bar (the owner: "not the topbar"), not the party lines, not the dropbox's arrow bar. The Situations tab has no title, so it gets none (Defence's two headings, Round 25, and Polls' heading and small title, Round 27, get their lines like the others).
- No Option changes it.

**As built (Round 22):** opacity `0.5` (`--panel-rule-opacity`), the minor line `40%` (`--panel-rule-minor-width`), the gap `0.4em` above each line, all lines `1px`. Checked in headless Chrome at 1440 px (2× zoom): the long line is the text area's full width (`327.6px`), the short ones `131px`; the semi-title's old border is `0px`; no sideways overflow.

### The "not formed" dropbox (the owner's; new look, Round 18)

The owner (Round 17): "a dropbox for the parties not currently formed", "not formed parties are displayed in the dropbox, including if they're banned", and the same on **Inter-party relations, Party leadership and GNA composition**. The owner (Round 18): the old one "just looks ugly"; **"just make it a dropbox, and once the player clicks on it, it shows a semi-title `Not formed or banned` and then shows the parties."**

- **Closed:** a slim bar the width of the panel's text area with **only an arrow in the middle** (no words: a chevron drawn with two CSS borders, `0.55rem`, cream, pointing down). A thin `#706a56` edge, rounded `0.35rem`, a very faint light fill (`rgba(232, 224, 208, 0.07)`), about `1.7rem` tall, `cursor: pointer`. **Hover:** the same gold tint the tabs use. Add `title="Not formed or banned"` and an `aria-label` so it is still readable on hover and to screen readers.
- **Open:** the arrow turns to point up, and **under the bar** comes the **semi-title `Not formed or banned`** (centred, about `1.05rem`, italic, `--muted-text-colour` `#9e9980`, the short faint line of Round 22 under it, which replaced a full-width `#706a56` line: smaller than a heading, bigger than a line), and then the party lines. The lines fade in from `opacity: 0` (Round 35: the same `new-text-fade` as new text, about 1.5 s, no slide).
- Built as a `<details class="panel-dropbox">` with a `<summary>` (the bar) and a `div.panel-dropbox-body`. Its open/closed state is kept in `Q.panel_open` (`relations`, `leadership`, `gna`), written in its `toggle` event and read when the panel is redrawn, so a redraw never closes it.
- **It holds every party that isn't in `Q.parties`**, in the same order as that section's main list. A party leaves the dropbox and joins the main list the moment the game adds it to `Q.parties` (a later round does that; **don't add any to `Q.parties` now**).
- **Banned** is `Q.banned_parties` (`['bfp']` at the start). A party in it shows `banned`; any other party in the dropbox shows `not formed`. In the relations and GNA dropboxes the line is `BFP: banned` / `CPS: not formed`; in the leadership dropbox it is the same two-line format as the main list (see below).
- If the dropbox would be empty, don't draw it.
- **Dimmed (Round 20):** the party lines inside it are drawn at reduced opacity; see "Text colour, hover, IND and the dimmed lines".

## The Politics tab

**Order of the lists.** The owner: the lists run from the left of politics to the right, so they follow **`Q.parliament_order` reversed** (WPB first … NSDAAAP last). Each list skips the parties it doesn't include. The owner's relations list is: **WPB, BFP, CPS, SWFP, SLP, ZVP, USP, NFP, NSDAAAP.**

### Inter-party relations

One line per party **except `ind` and `pfjp`** (the owner: independents "do not have party relationships"; PFJP is the player): `WPB: PLACEHOLDER TEXT`. The abbreviation is **bold and in the party's colour**, the colon and the word plain.

- A formed party's word comes from `Q[party + '_relation']` (`Q.wpb_relation`, `Q.usp_relation`, `Q.nfp_relation`). **These are `null` for now** (`// PLACEHOLDER: the owner hasn't given the starting relations`), and `null` shows `PLACEHOLDER TEXT`. Don't use the prologue's `usp_relations` or `cps_relations` tallies yet.
- A number becomes a word with the base game's scale (`source/qdisplays/relationships.qdisplay.dry`, copied as it is): below 5 `hostile`, below 14.9 `frigid`, below 29.9 `cold`, below 39.9 `cool`, below 54.9 `neutral`, below 64.9 `warm`, below 74.9 `friendly`, otherwise `very friendly`. One small function (`relationWord`).
- **Round 24 (this replaces the `null` line and the "below" boundaries above):** the starting relations are the owner's placeholders, `wpb_relation: 50`, `usp_relation: 40`, `nfp_relation: 5`. USP's is set in `window.game.begin()` as `Q.usp_relation_base` (40) plus the prologue's `Q.usp_relations` (from the base, never `+=`). A boundary number belongs to the lower band (`<=`: 5 is `hostile`, 6 `frigid`, 75 `very friendly`). The CPS will start at its own number (not given yet) plus `cps_relations` when it forms.
- **After Round 29 (the owner: Bludish Opinion becomes WPB relations):** like USP's, `Q.wpb_relation` is set in `game.begin()` from `wpb_relation_base` (50, PLACEHOLDER) plus the prologue's `wpb_relations` (the old Bludish Opinion: +1 is +5, -1 is -10).
- **Round 24 (clickable):** each abbreviation in the main list is a button (`panel-relation-toggle`, the GNA buttons' look and dotted underline) that shows **only the number** (beige, rounded to one decimal; `PLACEHOLDER TEXT` when `null`) on an indented line below. Several can be open; the open ids are in **`Q.relations_open`** (`[]` at the start). Dropbox lines aren't buttons. Hover words doesn't affect them.
- At the start the main list is **WPB, USP, NFP**, and the dropbox holds **BFP: banned, CPS: not formed, SWFP: not formed, SLP: not formed, ZVP: not formed, NSDAAAP: not formed.**

### Party leadership

One entry per party **except `pfjp`**, IND included, in the same order. **Each entry is two lines (the owner, Round 18: "for the leader of each party, begin a new line"):** the first line is `ABBR: ideology`, and **the leader is on the line under it**, in brackets as before:

```
USP: Alphonso Reformism
(PLACEHOLDER TEXT)
IND: Centre-left to centre-right
(No Leader)
```

One paragraph per party with a line break (`<br>`) before the leader, so the leader sits close under its party and the entries are still spaced apart. The leader line is plain text.

| Party | Ideology (the owner's words) | Leader |
|---|---|---|
| IND | Centre-left to centre-right | `No Leader` |
| WPB | Regional, Left | `PLACEHOLDER TEXT` |
| BFP | Regional, Left | `PLACEHOLDER TEXT` |
| CPS | Communism with Sordish characteristics | `PLACEHOLDER TEXT` |
| SWFP | Syndicalism | `PLACEHOLDER TEXT` |
| SLP | Left Libertarian | `PLACEHOLDER TEXT` |
| ZVP | Centre-right | `PLACEHOLDER TEXT` |
| USP | Alphonso Reformism | `PLACEHOLDER TEXT` |
| NFP | Ultranationalism | `PLACEHOLDER TEXT` |
| NSDAAAP | National Sollism | `PLACEHOLDER TEXT` |

The owner typed "centre-left to centre-right" and "centre-right" in lower case; each starts with a capital as the others have. At the start the main list is **IND, WPB, USP, NFP** and the dropbox holds **BFP, CPS, SWFP, SLP, ZVP, NSDAAAP**, each drawn in this same two-line format (so `BFP: Regional, Left` and, under it, `(PLACEHOLDER TEXT)`).

### Internal factions of the PFJP

Heading `Internal factions of the PFJP`, **with `PFJP` in the party's colour** (the owner, Round 18; the other headings have no party name). **Three factions only,** the owner's words, in this order: **Liberals, Social Democrats, Communists.**

- Each is `Liberals strength: PLACEHOLDER TEXT, dissent: PLACEHOLDER TEXT` (DSD's format, "Left strength: moderate, dissent: medium"). **Everything is placeholder for now.** Don't use the prologue's `liberal_dissent` or `social_democrat_dissent`.
- **If a faction splits:** its id (`'liberals'`, `'social_democrats'`, `'communists'`) is in `Q.factions_left`, and its line becomes the faction's name with **`This faction has left the party`** next to it: `Communists: This faction has left the party`. No strength or dissent then. (Nothing puts an id there yet; the console test does.)

## `Q` additions (`js/state.js`, `startingState()`)

```js
// ---- The side panel (Round 17, changed by Round 18, guide/side-panel.md) ----
// The panel's own state (so a save is just Q).
panel_tab: 'main',                 // main, politics, defence, polls or situations
panel_open: { relations: false, leadership: false, gna: false },   // the "not formed" dropboxes
panel_collapsed: false,            // the crest has hidden the tabs and the panel (Round 18)
gna_open: [],                     // party ids whose Left / Centre / Right lines are shown in the GNA list (the player's clicks, Round 20)
// What the panel shows.
party_funds: 2,                    // PLACEHOLDER: the base game's starting resources (the owner: "party resources")
pfjp_position: 'majority_government',   // or minority_government, toleration, opposition (set by the 1949 result, Round 30)
government_talks: null,   // the 1949 talks: null, 'start', 'usp', 'nfp', 'querfront' or 'ind' (Round 34; replaced toleration_partner)
usp_talks_tried: 0,       // 1 once the USP has been approached: never offered again
president: null,                   // { name, party }, filled by panel.start() when the game begins
speaker: null,                     // the same, for the leader the player didn't choose
banned_parties: ['bfp'],           // parties that can't form (shown as "banned" in the dropboxes)
factions_left: [],                 // ids of PFJP factions that have split off
wpb_relation: null,                // PLACEHOLDER: the owner hasn't given the starting relations (null shows PLACEHOLDER TEXT)
usp_relation: null,
nfp_relation: null,
```

**Removed in Round 18:** `panel_gna_party` (the click is gone) and `hud_label`, `hud_state`, `hud_number_1`, `hud_number_2` (the economy display is gone). Nothing else read them (check with a search).

`Q.parliament_order` is the owner's full order, **left to right on the screen** (the hemicycle keeps only the parties in `Q.parties`):

```js
parliament_order: ['nsdaaap', 'nfp', 'usp', 'zvp', 'slp', 'pfjp', 'swfp', 'cps', 'bfp', 'wpb', 'ind'],
```

## The Defence tab (Round 25)

The owner: "Legit just copy this but keep the colour and UI that we have right now" (DSD's Defence tab, `References/Side panel (DSD)/4 Defence tab.png`, with the owner's Sordish names). `drawDefence()` in `js/panel.js`; based on base game `source/scenes/status.scene.dry` (`@paramilitaries`), `militancy.qdisplay.dry` and `loyalty.qdisplay.dry`.

- **`Paramilitaries`:** Republican Youth Federation (PFJP colour), Red Youth (CPS colour), Young Sords (NFP colour), each `Name Strength: x.x thousand` then `Name Militarisation: word`. All three get their party's outline and heavier letters.
- **`The State's Strength`:** `Sordish Armed Forces: 200.0 thousand troops.`; `Sordish Armed Forces Loyalty: generally disloyal`; `State Police: 90.0 thousand members.`; `State Police loyalty: divided`; `Secret State Police: 0.0 thousand members.`; `Anti-Corruption Police: 0.0 thousand members.`
- **Round 26:** the note under the Armed Forces is gone, and the names `Sordish Armed Forces`, `State Police`, `Secret State Police` and `Anti-Corruption Police` at the start of those six lines are grey (`#a6a6a6`, PLACEHOLDER), bold, heavier and outlined in a darker grey (`#535353`, the owner, Round 29: "a darker gray"; it was a lighter `#d3d3d3`) like the party names (`forceName()` in `js/panel.js`, class `party-name forces`); the rest of each line stays green with a beige value.
- **`Q`:** `rep_youth_strength` 0 / `rep_youth_militancy` 0; `red_youth_*` 10 / 0.45; `young_sords_*` 30 / 0.45; `armed_forces_strength` 200, `armed_forces_loyalty` 0.2; `state_police_strength` 90, `state_police_loyalty` 0.5; `secret_police_strength` 0; `anticorruption_police_strength` 0; `defence_unlocked: { rep_youth, secret_police, anticorruption_police }` (all `false`). Strength is in thousands. 0.45 is "the lowest for medium"; the loyalties are copied from the picture (the owner gave none).
- **Words:** `militancyWord()` and `loyaltyWord()`, the base game's bands with a boundary number in the lower band (`<=`).
- **Pop-up word:** only the Republican Youth Federation's name on its Strength line (the owner: Red Youth and Young Sords "do not need the dotted lines and popup box"; `popup: true` in `PARAMILITARIES`) (`keyword`, `data-coloured`, `data-party`, `--keyword-colour`, `keywordEntry = { summary: 'PLACEHOLDER TEXT' }`); the keyword code does the hover. Hover words Off turns them off. `panel.update()` calls `keywords.hide()` so no box is left behind.
- **Locked covers:** while a `defence_unlocked` flag isn't `true`, its lines sit in `div.panel-locked` (`.panel-locked-content` is `inert`) under `.panel-locked-cover` ("This has not been unlocked", beige, on `--panel-lock-colour: rgba(8, 7, 5, 0.75)`, PLACEHOLDER). One cover over both Republican Youth Federation lines, one over each new police. Nothing unlocks them yet.


## The Polls tab (Round 27)

Based on base game: `source/scenes/status.scene.dry` (`@polls`), laid out like the owner's picture of DSD's Polls tab. `drawPolls()` in `js/panel.js`, top to bottom:

1. Big heading `Projected election results`, then `If the election were to be held now without bias:`, centred (`.panel-centred`, Round 29).
2. One line per **formed** party, `PFJP: 32.3%` (abbreviation bold, in its colour; the number is `Q[p + '_vote_pct']`), in `pollOrder()`: the left of politics to the right with the PFJP first and IND last. In 1949: PFJP, WPB, USP, NFP, IND. A party that forms later takes its place by itself (CPS between WPB and USP).
3. `Support for the Republic: 33.0%` (`Republic` bold in the USP's colour, Round 29), `Support for Reform: 33.0%` (`Reform` bold in the PFJP's colour), `Support for Nationalism: 33.0%` (`Nationalism` bold in the NFP's colour), as the picture colours them.
4. Small title (`h4.panel-subheading panel-rule-full`) `Detailed results for each demographic`, with a full-length line under it like `GNA composition`'s (Round 35; the `Not formed or banned` line stays short), then one paragraph per demographic in `Q.classes` order (Rural, Blue Collar, White Collar, Business Owners, Retired, Bluds): `Rural: PFJP: 15.1%, WPB: 1.0%, USP: 42.1%, NFP: 18.3%, IND: 23.5%` (Round 32's grid) (the real support grid, `Q[group + '_' + party + '_normalised']`), party names coloured but not bold (rule 12, though the picture has them plain).

Every number is beige (rule 14) with one decimal place (the owner, Round 29: "XX.X%"). **Round 29:** `drawPolls()` starts with `runElectionAlgorithm()`, as the base game's `@polls` does, so the party and demographic figures are the elections' own (projected results without bias). Only the three support lines are still PLACEHOLDERS: `support_republic`, `support_reform`, `support_nationalism`, all 33. No pop-up words.

## The Debug tab (Round 28)

The owner: "this is basically where I will keep all of the information I can readily see". `drawDebug()` in `js/panel.js`; the lines live in lists (`DEBUG_HIDDEN`, `DEBUG_PROLOGUE`, `DEBUG_GAME`), so a new value is one more entry. `Label: value` lines, value beige, party names coloured, no pop-up words.

- **`Hidden values`:** (Round 32 removed the Bludish voters from Independents line) Communist faction tolerance; `CPS` relations when formed; `USP` relations from the prologue; `WPB` relations from the prologue (it replaced Bludish opinion); Leader’s popular opinion; Leader’s faction and party negotiations; Leader’s economics; Leader’s international relations; Liberal faction dissent; Social Democrat faction dissent; Operation Bear Trap tolerance.
- **`Prologue picks`:** Leader (Richter / Suheil / None); Degree (Law / Business / History / None); Human rights group (Yes / No); Communist Faction (Cooperated / Ignored / None); Denis Stahler picks; Prologue skipped (Yes / No).
- **`Game`:** Months since the start (`Q.time`); Elections held (`Q.n_elections`); USP talks tried (Round 34, replacing Round 30's Toleration agreement: `Yes` or `No` from `Q.usp_talks_tried`, `USP` coloured). A line's label may be a list of pieces with `[party id, words]` coloured, and `show()` may return a node.
- Round 29 removed the `Support grid` heading: the Polls tab's demographics show those numbers now.

**Anyone who plays the published game can see this tab.**
## The party list in `js/panel.js`

One table, written once. `abbr` must match `words[0]` in `js/parties.js`.

```js
// The parties the panel lists (guide/side-panel.md). ideology and leader are the owner's words;
// a missing leader shows PLACEHOLDER TEXT.
var PANEL_PARTIES = {
  ind:     { abbr: 'IND',     ideology: 'Centre-left to centre-right', leader: 'No Leader' },
  wpb:     { abbr: 'WPB',     ideology: 'Regional, Left' },
  bfp:     { abbr: 'BFP',     ideology: 'Regional, Left' },
  cps:     { abbr: 'CPS',     ideology: 'Communism with Sordish characteristics' },
  swfp:    { abbr: 'SWFP',    ideology: 'Syndicalism' },
  slp:     { abbr: 'SLP',     ideology: 'Left Libertarian' },
  pfjp:    { abbr: 'PFJP' },   // the player's party: not in the relations or leadership lists
  zvp:     { abbr: 'ZVP',     ideology: 'Centre-right' },
  usp:     { abbr: 'USP',     ideology: 'Alphonso Reformism' },
  nfp:     { abbr: 'NFP',     ideology: 'Ultranationalism' },
  nsdaaap: { abbr: 'NSDAAAP', ideology: 'National Sollism' }
};
```

The new parties' colours and names (`js/parties.js`, `css/game.css`) are in `guide/parties.md`.

## What it must not do

- No keywords, no keyword dotted words, no summary box, and no `text-area` class anywhere in it (the dotted underlines on the clickable GNA and relations abbreviations are controls'), **except the one hand-made pop-up name on the Defence tab (Round 25)**.
- **Only these are clickable:** the tabs, the crest, the dropbox bars and the GNA abbreviations (never `IND`). Nothing else in the panel has a click handler, a pointer cursor or a hover effect.
- Nothing in the event box, the election results or the portrait changes.
- No lines under anything but the titles (Round 22: the big headings, `GNA composition` and the dropbox's semi-title), and none in the top bar.
- It never adds a party to `Q.parties` or changes any vote, seat or election value.
- No `innerHTML`, no `fetch()`, no new assets.

## Options (tell the owner: they asked to be reminded)

| Setting | Effect on the side panel |
|---|---|
| Event images | None: the panel, the bar and the crest stay (only the leader's portrait hides). |
| Hover words | Off turns off the Defence tab's pop-up name (no underline, no box; the colours stay, Round 25). The dotted GNA and relations abbreviations are controls, so they stay dotted. |
| Everything else | None. (There is no Animations option any more, so the slides are always animated.) |

## Not done yet (the owner will describe them in later steps)

The **Situations** tab; the real poll figures (Round 27's are all 33); the Republican Youth Federation's pop-up text and what unlocks the covered groups; real relation numbers; real party leaders; real faction strength and dissent; the real faction seat numbers behind the left / centre / right split (`Q.gna_factions`); the real money behind **Party funds**; and whatever the owner wants from DSD's other parts. Don't guess them.
