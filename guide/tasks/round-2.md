# Round 2 (1 December 2026)

Do these steps in order. **Stop after each step** so the owner can test it. Each step names the only guide file you need; most don't need one.

## Step 1: bigger warning, gentler loading pulse

Both changes are in the opening sequence. No guide file needed; the exact values are below. (`guide/opening-sequence.md` already has them, so you don't need to open it.)

**A. The warning text is too small.** Right now `#opening-warning` has no font size, so it's the browser's default 16px. In Suzerain's screenshot the text is much larger. Change `#opening-warning` in `css/game.css` to:
- `font-size: clamp(1.15rem, 1.6vw, 1.9rem);`, about 23px on a 1440px-wide window and 28px on a big screen. Mark it `/* PLACEHOLDER */`.
- `width: 56vw;` and `max-width: 1100px;`, so the bigger text still wraps into about the same shape as the screenshot.
- Keep the heading at `1.4em`, so it grows with the text.
- On mobile (the 560px breakpoint): `font-size: 1.05rem;` and keep `width: 90vw;`.
- Check that it still fits on a 1280×720 window without being cut off.

**B. The loading pulse is too fast and too strong.** In `js/opening.js` and `css/game.css`:
- `LOADING_PULSE_MS`: change `1400` to `2400` (slower).
- In `@keyframes loading-pulse`, change the dimmest opacity at 50% from `0.25` to `0.55` (gentler).
- Keep `LOADING_PULSES = 3`. Mark both changed values `PLACEHOLDER`.

Then stop.

## Step 2: button hover and pressed colours (left over from Round 1)

This wasn't done in Round 1: `css/game.css` has no `#f9dd6f` and no `:active` styles yet. Open **`guide/look.md`** and follow its section "Buttons: hover and pressed". In short:
- hover text `#f9dd6f` with a stronger gold tint behind it;
- pressed text a slightly darker gold with a stronger tint;
- applies to every button;
- disabled buttons don't react;
- Light mode keeps its own text colours.

If it turns out this is already done, skip it. Then stop.

## Step 3: final check

Open **`guide/checklist.md`** and go through it. Fix anything that fails, one fix at a time. Then give the owner a short list of what you couldn't check yourself (for example, whether the music plays in Safari), so they can test those.

When all three steps are done, tick Round 2 in the task list in `CLAUDE.md` and stop.
