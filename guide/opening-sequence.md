# Opening sequence (`js/opening.js`)

> **Round 15 removed the Animations, Background and Colour scheme options** (`guide/tasks/round-15.md`). The game is now always dark, always animated and always shows its backgrounds. Wherever this file talks about those settings being Off, or about Light mode, ignore it. (The Merkopa still stays only as the fallback while the video loads or if it can't play.) Event images, Skip intro, Music and Sound effects are unchanged.

Suzerain-style warning and logo, then a Germany to Save–style "click anywhere to begin", then a loading screen, then the Intro UI. It runs **once per page load**.

## Stages

**Stage 1: black screen.** The page opens on plain black (`#000000`, as Suzerain does). Nothing else shows.

**Stage 2: warning.** The text fades in on the black, stays long enough to read, then fades out. It copies Suzerain's warning screen (`References/Warning.png`) as **text**, word for word, with `PLACEHOLDER TEXT` as an extra paragraph at the end (the owner will rewrite it later):

> **Warning**
>
> "Suzerain" is a work of fiction and any resemblance to actual persons, living or dead, or actual events is purely coincidental. While the game may illustrate various perspectives on political subjects, these depictions are purely for artistic exploration and do not indicate an endorsement or promotion of these viewpoints by the creators.
>
> This game employs mature themes including instances of violence, death and suicide as part of its narrative.
>
> PLACEHOLDER TEXT

Look:
- Centred horizontally and vertically.
- Heading "Warning": pale gold `#eedda1`, not bold, `1.4em`.
- Body: light grey `#acaaaa`, centred, line spacing about 1.7.
- **Size: large, as in the screenshot.** `font-size: clamp(1.15rem, 1.6vw, 1.9rem)` (PLACEHOLDER), `width: 56vw`, `max-width: 1100px`.
- On mobile: `font-size: 1.05rem`, `width: 90vw`.

**Stage 3: Sordland logo.** `assets/img/sordland_logo.webp` fades in, centred on the black.
- Width about 14% of the screen: `clamp(140px, 14vw, 260px)`.
- Only the logo: no "LAUNCHING" text and no progress bar (those are in Suzerain's launch screen, `References/Main loading screen.png`).

**Stage 4: blur and "Click anywhere to begin" (based on GtS).**
- After a short hold, the logo blurs (`blur(10px)`) and darkens a little.
- At the same time the prompt fades in on top of it, centred. It's a GtS-style box (thin border, dark see-through fill, parchment text) at about `2em` (`1.3em` on mobile).
- **Only now do clicks and key presses count.** Before this point they do nothing (clicking never skips anything).
- **The Main Theme starts on this click or key press**, not before, and loops from then on (`guide/music.md`).

**Stage 5: both fade.** Right after the click, the blurred logo and the prompt fade out together to black.

**Stage 6: loading screen** (copies `References/Loading screen.png`).
- Black, with `LOADING...` in the bottom-right corner: uppercase, bold serif, letter spacing `0.3em`, parchment `#ddd3ab`, `1.8em` (`1.3em` on mobile), about 2.5% in from the right and bottom edges.
- Its opacity **slowly and gently** rises and falls 3 times: `1 → 0.55 → 1`, 2.4 s per pulse.
- It also really waits. It moves on only when the pulses are done **and** every loading task has finished:
  - the background still `merkopa.jpg` (preloaded with `new Image()`, not `fetch()`);
  - the background video, only if Animations is On (`canplaythrough`, and an error counts as done);
  - the Sordland map for the menu. It gives up waiting after 10 s. Later code can add tasks with `window.addLoadingTask(promise)`.

**Stage 7: into the Intro UI.** `LOADING...` fades out, the **unblurred** background (the Merkopa animation, or the still) fades in from black, and the Intro UI fades in over it. The Intro UI isn't clickable until it has been revealed.

## Timings (constants at the top of `opening.js`, all marked PLACEHOLDER)

| What | Value |
|---|---|
| Black screen before the warning | 1000 ms |
| Warning fade in / hold / fade out | 1500 / 6000 / 1500 ms |
| Black gap before the logo | 500 ms |
| Logo fade in / hold before blurring | 1500 / 1500 ms |
| Blur + prompt fade in | 1200 ms |
| Logo + prompt fade out after the click | 1000 ms |
| Loading: fade in / each pulse / number of pulses / fade out | 600 / **2400** ms / 3 / 600 ms |
| Loading: dimmest opacity of a pulse (in `@keyframes loading-pulse`) | **0.55** |
| Loading: longest wait for loading tasks | 10000 ms |
| Map + Intro UI fade in | 1200 ms |

## Skip intro (Options setting, Off by default)

It only cuts the parts that make the intro longer: the **logo** and the **loading screen**. When it's On:
1. Black → **warning**, as usual.
2. The **blurred map** fades in with **"Click anywhere to begin"** on top. It uses the same blur and prompt box as Stage 4, with the map in place of the logo. The blurred map is the real background (`.background`, showing the animation or the still), not a separate copy of a picture.
3. The click **starts the Main Theme**, the same rule as Stage 4.
4. The prompt fades out, the blur fades away to the clear map, and the Intro UI fades in. There's no loading screen and no black in between.

Before showing the blurred map, it waits quietly for the loading tasks (the map), with the same 10 s limit.

## Other rules

- The opening sequence is **always black and dark**, even in Light mode. The colour scheme applies from Stage 7.
- **The Animations setting doesn't affect the opening.** Stages 1–7, including the Stage 7 fade-in, always animate. Animations Off only applies after Stage 7 has finished (so `body.no-animations` isn't applied until then).
- **The exception is which picture the background shows.** With Animations Off, the map is the **still** (`merkopa.jpg`) from the moment it first appears, even during the opening. With Animations On, it's the animation, or the still if the video can't play.
- **Background Off:** Stage 7 shows the plain background colour instead of the map.
- **New Game** (top bar) never replays the opening; it goes straight back to the Intro UI.

## Assumptions (change if the owner says otherwise)

- Clicks don't skip the warning or the logo. The only way to shorten the intro is the Skip intro setting, which drops the logo and loading screen but keeps the warning and the click to begin.
- With Skip intro, what's blurred behind "Click anywhere to begin" is the map.
- The logo sits on plain black, not Suzerain's dark warm gradient.
- The Stage 7 fade-in counts as part of the opening, so it animates even with Animations Off.
- With Animations Off, the opening uses the still rather than the animation. The still shows all of Merkopa and the animation is zoomed in on Sordland, so switching after the opening would make the map jump.
