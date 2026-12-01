# Music (`js/music.js`)

## The Main Theme rules (from the owner, follow exactly)

1. It does **not** play until the player clicks or presses a key on the "Click anywhere to begin" screen. No music during the warning or the logo.
2. From that moment it plays **on loop** through the loading screen, the whole Introduction UI and **all its sub-UIs**: the menu, Options, Save/Load, Achievements, Library and its topics, Credits and its sub-pages, and Discord. Moving between them never restarts or pauses it.
3. It stops **only** when **Start Game** is pressed (fade out about 1 s). After that, the only thing that plays it again is **New Game** (after the player confirms "Yes"). That starts it from the beginning, because a new game is a fresh start.
4. Music On/Off and Music volume apply live. Off then On carries on from the same point.
5. **Skip intro** keeps "Click anywhere to begin", over the blurred map, so the Main Theme still starts on that click.

## The Prologue music rules (from the owner)

`assets/music/prologue.mp4`, set up in Round 5 (Step 4). The full detail is in `guide/prologue-ui.md` → Music.

1. It starts **the moment Start Game is pressed**, while the Main Theme fades out. No fade-in: the track starts quietly by itself.
2. It plays **on loop** through the quote screen and every prologue scene, until the prologue chain ends (not built yet; there's a marked hook).
3. **New Game** fades it out and the Main Theme starts again from the beginning.
4. Music On/Off and Music volume apply live, as for the Main Theme.
5. **It pauses while the Denis Stahler video plays** and carries on from the same point when the video ends (Round 6; see `guide/prologue-ui.md` → The Denis Stahler video).

## The music manager

Based on the base game's `setVolume`, `togglePausePlay` and `updateAudio` in `game.js`.
- One `<audio>` element with `loop`. mp4 audio plays in Chrome, Safari, Firefox and Edge.
- Two tracks exist: the Main Theme and the Prologue music. Don't add any others.
- It's built so later screens can follow the PDF's music rules without a rewrite. **Don't build these yet:**
  - each UI has its own track list, played in order and repeated;
  - switching UI pauses the track and remembers its timestamp, and coming back resumes it;
  - "once only" tracks (like the Main Theme) and summary tracks are never resumed or repeated;
  - a priority track (e.g. *Suspense*) can interrupt everything.
