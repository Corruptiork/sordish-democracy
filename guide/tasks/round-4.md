# Round 4: animated background and the Sordland map on the menu

Do the steps in order and **stop after each one** so the owner can test. Only open the guide files a step names.

The owner's new assets are already converted and in place (don't re-encode them):

| File | What it is |
|---|---|
| `assets/video/merkopa_animation.mp4` | The new background: a silent, seamless 8 s loop of the Merkopa map (1920 × 1176, H.264, about 4.6 MB) |
| `assets/img/merkopa.jpg` | The still version of the background (2560 × 1568), shown whenever the animation can't play |
| `assets/img/sordland_map.webp` | The Sordland map for the menu (1600 × 1600, square) |

---

## Step 1: the animated background

Open: `guide/opening-sequence.md` (Skip intro, Other rules).

**A. Replace the old background.**
- Delete `assets/img/background.png` from the game with `git rm`. The owner's original stays in `Claude Code/`, so nothing is lost.
- Change every use of it (`css/game.css` `.background` and `#opening-map`, `BACKGROUND_SRC` in `js/opening.js`) as below.

**B. Add the video** inside `.background` (`#bg1`), with a comment that it's based on the base game's `.background`:
- `<video id="background-video" muted loop playsinline preload="none" disablepictureinpicture aria-hidden="true" tabindex="-1">` with one `<source>` for the MP4 (`type="video/mp4"`).
- It fills the background like the image did: `position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; pointer-events: none`.
- `.background`'s `background-image` becomes `assets/img/merkopa.jpg`, so the still is always underneath the video.

**C. What shows:**

| Situation | What the player sees |
|---|---|
| Background **On**, Animations **On**, and the video can play | The animation, looping, silent |
| Background **On**, Animations **Off** | The still |
| Background **On**, Animations **On**, but the video **can't** play (it fails to load, the browser can't play MP4, `play()` is refused, e.g. iPhone Low Power Mode, or it isn't ready yet) | The still |
| Background **Off** | Neither: the plain background colour, as now |

- Whenever the video isn't showing, it's **paused**, so it doesn't use battery.
- If Animations is Off when the page loads, **don't download the video at all**. Only load it if Animations is turned On.
- **Changing Options applies straight away.**
  - Animations On: load the video if needed, play it, and fade it in over the still (about `600ms`, PLACEHOLDER) once its first frame is ready.
  - Animations Off: pause and hide it at once.
  - Background Off: hide both. Background On: bring back whichever one applies.
- The Animations setting decides **which picture** shows, **even during the opening.** With Animations Off, the map that fades in at Stage 7, and the blurred map with Skip intro, is the still from the moment it first appears. The opening's fades, blur and pulse still animate as before. The still shows all of Merkopa and the animation is zoomed in on Sordland, so swapping them after the opening would make the map jump.
- New Game and Start Game don't touch the background; it keeps playing.

**D. Loading.** Replace the `preloadImage(BACKGROUND_SRC)` loading task with:
- the still (`preloadImage`);
- if Animations is On, the video being ready to play (`canplaythrough`; an `error` counts as done).

The same 10 s limit applies. If the video still isn't ready by then, the still shows, and the video fades in when it's ready.

**E. Skip intro uses the real background.**
- The blurred map behind "Click anywhere to begin" must be the same thing as the background (the animation, or the still), not a separate copy of a picture.
- `#opening-map` loses its own `background-image`. Instead, blur and darken `.background` itself (`filter: blur(10px) brightness(0.7)`, as now) and fade the opening's black away to show it.
- Removing the blur then fades it to the clear map with the same timings as now, and Stage 7 carries on as before.

Stop and let the owner test: animation with Animations On; the still with Animations Off; nothing with Background Off; Skip intro on and off.

---

## Step 2: the Sordland map on the menu (like Germany to Save)

Open: `guide/intro-ui.md` (Layout).

GtS puts a large picture **between the title and the menu box**: as wide as the menu box, in a thin dark frame, with a gap above and below. Do the same with the Sordland map in the existing hidden `<div id="intro-banner">` (comment: based on GtS's start-screen banner).

- `<img src="assets/img/sordland_map.webp" alt="Map of Sordland">`: `display: block; width: 100%; height: auto`. The whole map shows, square, with **nothing cropped**.
- It's exactly as wide as the menu box (the 540px column), and that includes on mobile.
- Frame: a thin dark border like GtS's, about `3px solid #141414` (PLACEHOLDER), the same in both colour schemes.
- Gaps: about `1em` between the title and the map, and between the map and the menu box (PLACEHOLDER).
- **Only on the main menu.**
  - It's hidden on the pages (Library, Credits, Discord, Achievements) and comes back with the menu.
  - Overlays (Options, Save/Load) just sit on top of it.
- Start Game fades it out with the title and the menu box (`intro-banner` is already in `FADING_IDS`). New Game brings it back.
- Preload it as a loading task (`preloadImage`), so it doesn't pop in after the menu appears.
- It isn't clickable, and no option turns it off.

Stop and let the owner test.

---

## Step 3: checks

Open: `guide/checklist.md`. Go through the lines marked **(Round 4)**, then search the code for `background.png`; there should be no hits outside `Claude Code/`.

Then tick Round 4 in `CLAUDE.md` and stop.
