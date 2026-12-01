# Round 3 (1 December 2026)

Do these steps in order and **stop after each one** so the owner can test it. Everything you need is in this file; the guide files already match it, so you don't need to open them.

## Step 1: "Skip intro" option, and the Animations setting stops affecting the opening

**A. New Options setting: Skip intro.**
- Add an On/Off radio pair **"Skip intro:"** to the Options overlay, right after Animations. **Off by default.** Save and restore it with the other settings in `localStorage`. It takes effect from the next page load.
- **It only cuts the parts that make the intro longer:** the **logo** and the **loading screen**. The warning and "Click anywhere to begin" stay. When it's On:
  1. Black screen → **warning** (fade in, hold, fade out as usual). Clicks during it still do nothing.
  2. The **blurred map** fades in with the **"Click anywhere to begin"** prompt on top. Use the same blur (`blur(10px)`, slightly darkened) and the same big prompt box as Stage 4, but the map takes the logo's place.
  3. The click or key press **starts the Main Theme**, the same rule as Stage 4. That click is what lets the browser play sound, so no other workaround is needed.
  4. The prompt fades out, the **blur fades away to the clear map**, and the Intro UI fades in. This is the same as the end of Stage 7, with no loading screen and no black in between.
- Before showing the blurred map, wait quietly for the loading tasks (the map), with the same 10 s limit. The warning usually covers it.

**B. The Animations setting no longer touches the opening sequence.**
- The whole opening (Stages 1–7, including the map and Intro UI fading in at Stage 7) **always** animates: fades, blur and the loading pulse, whatever the Animations setting.
- Animations Off only applies **after Stage 7 has finished**.
- In `js/opening.js`, remove the `animationsOn()` checks so the opening always animates.
- The CSS rule `body.no-animations * { transition: none !important; }` would still kill the opening's fades. Suggested fix: don't put `no-animations` on `<body>` until the opening has finished, then apply it from the setting. Changing the setting in Options later must still apply straight away, as it does now.

Then stop.

## Step 2: bigger title, and the menu box matches the other pages

**A. Title "SORDISH DEMOCRACY":**
- About 1.5× bigger: `font-size` from `2.1em` to about `3.2em` (mark `/* PLACEHOLDER */`).
- **No drop shadow:** remove `text-shadow` in both dark and light mode.
- Keep it on one line on desktop. It may be wider than the 540px column, but it must stay centred on the page. On mobile (the 560px breakpoint) it may wrap to two lines at about `2em`.

**B. The main menu box looks the same as every page box (Library, Credits and so on).**
- Right now `#content.menu-box` has `padding: 0`, and its list has no border or margin, so it looks different from the pages.
- Remove those two `menu-box` exceptions. The menu box should then have the same padding, frame, background and shadow, with the bordered `ul.choices` list inside it, just like the pages.
- No heading inside the menu box, because the big title is right above it. Start Game stays bold.

Then stop.

## Step 3: top bar with New Game

**A. The top bar has exactly four buttons, in this order:** **Save/Load · Options · Achievements · New Game**. Nothing else goes up there.

**B. No spare space in the top box.**
- The box shrinks to fit its four buttons, with no empty stretch to the right. Use something like `width: fit-content`, and **centre it** above the title (the owner confirmed this).
- Use small padding (about `0.15em 0.3em`) and no margin after the last button.
- Keep its border, background and shadow. The gold hover and pressed styles apply to New Game too.

**C. The top bar stays after Start Game.** Right now Start Game fades out the whole page, top bar included. Change it so Start Game fades out only the **title and the menu box**, and the top bar stays. It works the same way as the base game, where the header links are there during the game. That way New Game can be pressed once the game has started.

**D. New Game: add `window.newGame()` in `js/intro.js`.**
- **Before the game has started** (on the Intro UI, before Start Game): New Game **does nothing**. Show it greyed out, the same way as the greyed-out Save button: no hover or pressed colours, and clicking does nothing.
- **After Start Game has been pressed**, New Game is clickable. Pressing it:
  1. **Asks first.** Open a small overlay in the same style as Options and Save/Load (dark panel, centred). It reads: **"Are you sure you want to start a new game? Unsaved progress will be lost."** It has two buttons, **Yes** and **No**. No, Escape and clicking outside all close it and change nothing. Don't use the browser's built-in `confirm()` box.
  2. On **Yes**, **resets the game.** Put `Q` back to its starting state (empty for now; later the starting values from the base game's `root.scene.dry → @start`). Leave the marked hook `// Reset anything else here when the game is built`. Save slots, achievements and settings are **not** touched; they carry over between games, as in the base game.
  3. **Goes back to the Intro UI.** Close any overlay, fade the game screen out, and fade the title and main menu back in, scrolled to the top. Reset the `leaving` flag, and New Game goes back to greyed out. It **never** replays the warning, logo, "Click anywhere to begin" or loading screen.
  4. **Starts the Main Theme again.** Start Game stopped it, so a new game counts as a fresh start. Clear its "finished" mark in `music.js` and play it **from the beginning**, following the Music On/Off and volume settings. (Clicking Yes is what lets the browser play sound.)

Then stop.

## Step 4: bigger, more spaced-out achievements (same colours)

- **Keep:** two cards per row, the same colours, border and background, the dimming of unearned cards, and the image on the left.
- **Image:** from `56px` to about `88px`.
- **Text:**
  - card `font-size` from `0.9em` to `1em`;
  - title about `1.1em`;
  - `line-height` about `1.45`;
  - about `0.3em` between the title and the description.
- **Spacing:**
  - padding inside each card from `0.5em` to about `1em`;
  - gap between cards from `0.6em` to about `1.25em`;
  - about `1em` of space under "Completed: X/Y".
- **Room for it:** on the **Achievements page only**, widen the content box to about `760px` so two bigger cards fit side by side. Every other page stays at 540px.
- **Mobile:** one card per row, with the image about `64px`.
- Mark every new size `/* PLACEHOLDER */`.

Then stop. When all four steps are done, tick Round 3 in the task list in `CLAUDE.md`.
