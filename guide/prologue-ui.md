# Prologue UI (`js/prologue.js`, `js/prologue-scenes.js`)

> **Round 15 removed the Animations, Background and Colour scheme options** (`guide/tasks/round-15.md`). The game is now always dark, always animated and always shows its backgrounds. Wherever this file talks about those settings being Off, or about Light mode, ignore it. (The Merkopa still stays only as the fallback while the video loads or if it can't play.) Event images, Skip intro, Music and Sound effects are unchanged.

There are two looks here, from two different references:

- **The prologue screen's look comes only from the Suzerain screenshot:** `Claude Code/Sordish Democracy Assets/References/Prologue format.png`, the owner's mock-up. It was taken on a 1728 × 1117 window, which the sizes below assume. The story in it is Suzerain's; copy only the layout. **One change from the mock-up, by the owner: there's no black strip at the top** (see Layout).
- **The quote screen copies the owner's earlier Godot version (`SD 2.mov`) exactly:** its look, its timing and the fade to black before it. You can't watch videos, so everything needed is measured below. Don't copy anything else from that version: its centred prologue header and plain black side columns were a rough attempt.

For now the prologue is just the quote and **one scene: choosing the party leader.** After the choice there are no more buttons. (Plus the owner's easter egg: picking Denis Stahler six times, Rounds 6 and 7.) The owner's other prologue scenes in `design-notes.txt` are **not** to be used yet.

## Flow

1. **Start Game is pressed:**
   - **The whole screen fades to black** over about `1000ms`: the Merkopa background (animation or still), the Sordland map, the title, the menu box **and the top bar**. Nothing is left showing.
   - The Main Theme fades out over about `1000ms`, as before. At the same moment **the prologue music starts** (see Music).
2. **Black** for about `3000ms`.
3. **The quote screen** (below). The top bar stays hidden the whole time.
4. The quote fades out to black. **As soon as it has gone, the prologue screen fades in** at the party leader scene, over about `2000ms`. **The top bar fades back in with it**, because this is when the player can choose.
5. **The player picks a leader.** The choices fade away (about `400ms`) and **nothing replaces them**: no buttons. **Except Denis Stahler:** his choice plays a video and the choices stay (see "The Denis Stahler video"). There's a marked hook: `// Next: the chosen leader's first scene (richter_1 / suheil_1 / stahler_1): waiting for the owner`.
6. **New Game** ("Yes") works throughout, as Round 3 set up. The prologue music fades out (about `1000ms`), the prologue fades out, the Intro UI comes back with the Main Theme from the start, and `Q` is reset. The next Start Game plays the whole sequence again.
   - New Game is in the hidden top bar, so it can't be pressed during the fade, the black or the quote. That's fine.

All timings except the measured quote timings are PLACEHOLDER.

## Music

- **Track:** `assets/music/prologue.mp4` (the owner's *Prologue*), on **loop**.
- **It starts the moment Start Game is pressed**, while the Main Theme fades out. The track starts quietly by itself, so it needs no fade-in.
- **It plays on loop through the quote and every prologue scene** until the prologue chain ends. That end doesn't exist yet, so leave a marked hook where it will go: `// Prologue music stops here when the prologue chain ends (waiting for the owner)`.
- **New Game** fades it out and the Main Theme starts again from the beginning.
- **Music On/Off and Music volume** apply to it live, as for the Main Theme. Off then On carries on from the same point.
- In `js/music.js`, add it to `TRACKS` as `prologue`. Watch two things:
  - the Main Theme's fade-out must not stop, mute or slow the volume of the new track (the manager has one shared fade timer, and `setVolume` skips while a fade runs);
  - `restart('main_theme')` from New Game must also fade out whatever else is playing.

## The quote screen (copies `SD 2.mov`)

- Full window, pure black (`#000000`), with the top bar hidden. It's always dark.
- **The quote's words aren't in this guide.** It's a published poem translation, so the owner pastes the three lines in themselves, with their punctuation. Store it in `js/prologue-scenes.js` like this, and **never write or change the lines yourself**. **The owner has now pasted the real lines in: leave `PROLOGUE_QUOTE` exactly as it is, and never put the placeholders back.**

  ```js
  window.PROLOGUE_QUOTE = {
    lines: ['PLACEHOLDER TEXT', 'PLACEHOLDER TEXT', 'PLACEHOLDER TEXT'], // the owner pastes the quote's three lines here
    attribution: 'Nâzim Hikmet Ran'
  };
  ```

### Look

Measured from a 1920 × 1080 recording; the `vw` sizes scale it to any window.

- **Font: italic sans-serif, semibold.** This is the one place in the game that uses a sans-serif, because the owner's old version did. No web fonts: `"Open Sans", "Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif`, `font-style: italic`, `font-weight: 600`.
- **The lines:**
  - grey `#adadad`;
  - about `2.3vw` (`clamp(1.3rem, 2.3vw, 2.8rem)`), line height about `1.36`;
  - **left-aligned** in a block that is **centred on the window, both across and down**. The block is as wide as the longest line, and the three lines are what's centred; the attribution hangs underneath.
  - **The block never moves while typing.** Lay out the full lines first (invisible) and reveal them a letter at a time, so the block sits in its final place from the first letter.
- **The attribution:**
  - the same italic sans, **pale yellow `#e2dfb0`**, about `0.8` of the lines' size;
  - its baseline about `1.2` lines below the last line's baseline;
  - right-aligned so that it **ends about 90% of the way across the block** (about `100px` short of the longest line's end at 1920 wide);
  - as written: not uppercase, no extra letter spacing.

### Timing (measured from `SD 2.mov`; keep these numbers)

| What | Time |
|---|---|
| The whole screen fades to black after Start Game | about `1000ms` |
| Black before the first letter | about `3000ms` |
| The first and second lines type out | about `50ms` a letter |
| **The last line types out more slowly** | about `140ms` a letter |
| Pause between lines | about `1200ms` |
| Pause after the last letter, before the attribution | about `1100ms` |
| The attribution fades in | about `1500ms` |
| Everything holds | about `3000ms` |
| The lines and attribution fade out together | about `2000ms` |
| The prologue screen fades in, straight after | about `2000ms` |

- Letters appear instantly (no fade per letter) and there's no typing sound. Spaces count as letters.
- "The last line" means whichever line is last, so the timing still works if the owner changes the number of lines.
- Clicks and keys do nothing here, as in the opening sequence.
- **Animations Off (the owner's rule):** no typing. The screen cuts to black, and after the same `3000ms` **the whole quote and attribution appear at once**. They hold for about `3000ms`, then **still fade out to black** over the usual `2000ms`. This is the one fade kept with Animations Off. Then it cuts to the prologue screen, with the top bar.

## Layout of the prologue screen

| Part | What it is |
|---|---|
| **Prologue picture** | **One picture filling the whole window, right to the top edge** (`cover`). It's both the background and the event picture; in the mock-up the sky and the silhouette are a single image. A scene can name its own. **None yet**, so use a placeholder gradient: `#3e463d` at the top, `#7e8c7c` in the middle, `#fae8c1` at the bottom, marked `/* PLACEHOLDER: the owner will supply the picture */`. |
| **Top bar** | Save/Load · Options · Achievements · New Game, in its usual tight box, **floating at the top centre over the picture**: no black strip behind it (the owner removed it). Its text is the usual green, gold on hover. |
| **Left column** (about `27.4%` wide) | Just the picture |
| **Centre panel** (about `45.2%` wide) | A **see-through dark layer** over the picture, so the picture shows faintly through it, as the silhouette does in the mock-up. It runs from the very top of the window to the bottom. It holds the scene: header, rule, text and choices. |
| **Right column** (about `27.4%` wide) | The timeline, over the picture |

- The picture covers the Merkopa background. Pause the Merkopa video while the prologue is showing, and play it again when the prologue goes away.

**The top bar never overlaps any text (the owner's rule).**
- Keep a clear space at the top of the centre panel and the timeline: the top bar's height plus about `16px`. Nothing scrolls into it. The panel's scrolling area starts below that space, so text scrolled upwards is cut off before it reaches the buttons. The panel's fill and borders still run right up to the top edge.
- Measure the top bar's real height in code rather than assuming a number, since the font size can change it.
- Check it with a short window (about `600px` tall) and with the panel scrolled to the bottom.

**Centre panel:**
- Fill: a vertical gradient of near-black, about `rgba(2, 2, 2, 0.97)` at the top, `rgba(8, 7, 5, 0.85)` in the middle and `rgba(8, 7, 5, 0.9)` at the bottom (PLACEHOLDER). Over the placeholder gradient that gives about `#020202` / `#171612` / `#1b1813`, as in the mock-up.
- A 1px border `#706a56` on its left and right edges.
- Padding about `12%` on each side. The header starts about `18vh` from the top of the window (PLACEHOLDER), and always at least `2em` below the top bar's clear space.
- If a scene is long, the panel scrolls with a thin scrollbar.

**Header** (left-aligned):
- **Year:** large, bold, condensed numbers, `#7f7863`, `clamp(3rem, 4.3vw, 4.7rem)`, `line-height: 1`.
  - No web fonts. Use the stack `"DIN Condensed", "Bahnschrift Condensed", "Arial Narrow", Impact, sans-serif` (bold).
- Beside the year, on two lines with their bottoms level with the year:
  - **Date:** `#d2c9a3`;
  - **Title:** `#63604e`.
  - Both in the game's serif, uppercase, letter spacing about `0.3em`, `clamp(1rem, 1.45vw, 1.6rem)`.
- **Rule:** 1px `#7f7863`, the full width of the text, about `1em` under the header.

**Text:**
- Starts about `3em` under the rule.
- `#c2bfa3`, `clamp(1.05rem, 1.35vw, 1.45rem)`, line height about `1.65`, a blank line's gap between paragraphs.

**Choices:**
- About `4em` under the text, numbered `1.`, `2.`, `3.`, indented about `0.8em`, `clamp(1.1rem, 1.5vw, 1.6rem)`.
- **Green `#62b78a` when not hovered (the owner's rule)**, the same green as the top bar and every other button. Not gold.
- Hover and pressed follow `guide/look.md`, like every other button: gold text `#f9dd6f` with the gold tint behind on hover, and `#d4bc5e` when pressed.
- The number keys `1`–`9` pick a choice too, but not while an overlay is open.

## Timeline (right column, based on Suzerain's prologue timeline)

The chapters of the prologue so far, newest at the bottom. For now there's only one entry, but build it for many.

- **Line:** a 2px vertical line `#c9c29d`, about `77.5%` of the way across the column (about `106px` from the window's right edge at 1728 wide). It runs from the top of the column down to the current entry's ring and stops there.
- **Entries:** a box whose right edge sits on the line, with a ring on the line at the box's middle.
  - Box: about `260px` wide (PLACEHOLDER), see-through dark `rgba(20, 22, 20, 0.8)` (PLACEHOLDER), 1px border `#655e4b`.
  - Text right-aligned, with about `40px` padding on the right so it clears the ring.
  - **Year:** condensed bold, letter spacing about `0.15em`, `#ddd3ab`, `clamp(1.2rem, 1.75vw, 1.9rem)`.
  - **Title** under it: the serif, `#a2a0a0`, `clamp(0.85rem, 1.1vw, 1.2rem)`, wrapping if needed.
  - About `72px` between boxes (PLACEHOLDER).
- **Rings:** `#ddd3ab`, about `45px` across with a `4px` ring. Inside is a filled disc about `29px` across, with a dark gap between.
- **The current entry** (the last one):
  - its box border is gold `#cdb65f`;
  - its ring is bigger, about `60px`, with a bigger disc.
- **Scrolling:** with many entries, the column scrolls (thin scrollbar) and keeps the current entry in view. Older entries go off the top; like the panel, the column keeps the top bar's clear space.
- **Adding entries:** entering a scene adds its year + title and makes it current.
  - A scene with no year and no title adds nothing.
  - A scene with the same year and title as the current entry adds nothing either.
- Entries aren't clickable.

## Scenes (`js/prologue-scenes.js`)

The shape copies the base game's scene files (`source/scenes/*.scene.dry`: a title, the content, options that link to scenes, and `on-arrival` changes to `Q`). It also matches how the owner writes scenes (Year, Date, Text, Description, Choice, Go to, Value), so more can be pasted in later.

```js
// Based on base game: source/scenes/*.scene.dry (title, content, options, on-arrival)
window.PROLOGUE_START = 'leader_choice';
window.PROLOGUE_SCENES = {
  leader_choice: {
    year: '1900',
    date: 'June 28th',
    title: 'Birth of the reformist spirit',
    text: [
      'The eyes of your vessel in this world',
      'Your vessel opened its eyes to the world for the first time. Destined to reshape the homeland.',
      'In your awakening, you were destined to inherit the body of...'
    ],
    image: null,   // the prologue picture for this scene; null = the placeholder gradient
    choices: [
      { text: 'Frens Richter; The liberals.',         set: ['spirit_richter'], clear: ['spirit_suheil', 'spirit_stahler'] },
      { text: 'Manoly Suheil; The Social Democrats', set: ['spirit_suheil'],  clear: ['spirit_richter', 'spirit_stahler'] },
      { text: 'Denis Stahler, The Communists',       set: ['spirit_stahler'], clear: ['spirit_richter', 'spirit_suheil'],
        // The owner's easter egg (Round 6): see "The Denis Stahler video" below.
        stay: true,                                    // the choices don't fade away
        video: 'assets/video/my_sons_a_communist.mp4',
        counter: 'communist_counter',                  // Q.communist_counter goes up by 1 each pick
        videoPlays: 5,                                 // picks 1–5 play the video
        afterPlays: 'communist_larper' }               // pick 6 (and any later pick) goes to this scene instead
    ]   // what each spirit_ flag does later: waiting for the owner
  },

  // The owner's easter egg: reached by picking Denis Stahler a sixth time.
  communist_larper: {
    year: '2026',
    date: '2nd December',
    title: 'Communist Larper',
    timeline: false,   // the owner's rule: not part of the timeline
    text: [
      "Okay mate, I get it, you’re either a communist or wannabe communist larper; but get this! Sordland is NOT a communist nation. General Luderin EXECUTED hundreds of Communists before the Sordish Civil War. Furthermore, President Soll both discriminated and persecuted Communists, and importantly for your information, he's a statist, NOT a socialist.",
      "Do you REALLY think as a person who has put significant effort in understanding politics and the abomination of factionalism within a party would just “let” you larp as a communist? Particularly when for almost two decades, it’s been ideologically engrained to be loathed by ~90% of the population and the fact that the 1949 presidential election was extremely tight canonically?"
    ],
    image: null,
    choices: [
      { text: 'PLACEHOLDER TEXT' },   // what this choice does: waiting for the owner
      { text: 'Yes! This is a game about a fictional country, not real life!', newGame: true }
    ]
  }
};
```

- The header, text and choices are the owner's, word for word, from the leader scene (`Event_1`) in the design notes. Keep them exactly as written.
- `set: ['x']` makes `Q.x = 1` (the owner's "Value"). `clear: ['x']` makes `Q.x = 0`. `change: { x: 5 }` adds 5 to `Q.x`. `goTo: 'scene_id'` moves to another scene (the owner's "Go to").
- Only one leader flag is set at a time: each leader choice clears the other two (`clear`).
- `timeline: false` on a scene means entering it adds **no timeline entry**, and the current entry stays as it was.
- `newGame: true` on a choice does **exactly what New Game's "Yes" does, without the "Are you sure…?" question**: the prologue music fades out, the prologue fades out, the Intro UI comes back with the Main Theme from the start, and `Q` is reset.
- The scenes' text is the owner's, word for word, including its capitals, curly quotes and apostrophes. Never correct or reword it.
- **A choice with no `goTo` ends the scene:** the choices fade away and no buttons appear. That's what happened after picking a leader until Round 10: from then on Richter and Suheil lead on to the next scene (`guide/prologue-scenes.md`).
- Where the player is lives in `Q.prologue_scene`, and the timeline in `Q.prologue_timeline` (a list of `{ year, title }`), so a reset or a save later only has to deal with `Q`.

## The Denis Stahler video (the owner's easter egg, Rounds 6 and 7)

**Asset:** `assets/video/my_sons_a_communist.mp4`: 1280 × 720, about 23 s, with sound. It's already web-ready; don't re-encode it.

**Picking Denis Stahler** (the third leader choice, by click or number key):
1. sets `Q.spirit_stahler = 1` and clears the other two leader flags, as before;
2. **the choices don't fade away** (`stay`): all three stay, so the player can pick again;
3. adds 1 to **`Q.communist_counter`** (the counter: it starts at 0, and New Game resets it with the rest of `Q`);
4. then, by the counter:
   - **1 to 5: the video plays.**
     1. The prologue music pauses, keeping its place.
     2. The video appears in the middle of the window and plays once, with sound.
     3. When it ends, it disappears and the prologue music carries on from where it paused.
     4. Each play is **40% louder** than the one before (see Loudness).
   - **6 or more: no video, and the music isn't touched.** The game moves to the `communist_larper` scene instead (see below). The prologue music keeps looping.

**The Communist Larper scene:**
- Header **2026 / 2ND DECEMBER / COMMUNIST LARPER** (Communist Larper as the small title line).
- **The text is the owner's two paragraphs** in the Scenes block, word for word (the capitals such as NOT, EXECUTED and REALLY, the curly quotes around “let”, `~90%`, everything). It's long, so the panel may scroll; the top bar's clear space still applies.
- **It isn't part of the timeline (the owner's rule):** it adds no entry, and the current entry stays 1900 / Birth of the reformist spirit.
- Two choices, in the usual green, by click or number keys `1` and `2`:
  1. **`PLACEHOLDER TEXT`:** what it does is waiting for the owner. For now it works like any choice with no `goTo`: the choices fade away and no buttons are left. Leave a marked hook: `// What this choice does: waiting for the owner`.
  2. **"Yes! This is a game about a fictional country, not real life!"** (word for word) **is New Game without the warning (the owner's rule):** no "Are you sure…?" question, just what New Game's "Yes" does. The prologue music fades out, the prologue fades out, and the Intro UI comes back with the Main Theme from the start. `Q` is reset, so `Q.communist_counter` goes back to 0 and the next game plays the video five times again.

**Picking Frens Richter or Manoly Suheil** works as before (the choices fade away and nothing replaces them), even after Denis has been picked.

**While the video plays:**
- The choices and the number keys do nothing, and neither do clicks on the video. It has no controls and can't be skipped or paused. There's no backdrop to block clicks, so the choices must ignore them themselves while the video is up.
- The top bar stays usable above it. **New Game** stops the video at once and resets as usual.
- If the player turns Music On during the video, the music stays paused until the video ends.
- If the video fails to load or play, treat it as finished at once (hide it and resume the music), so the game never gets stuck. The counter still goes up.

**Look (the owner's rule: not in the prologue's format):**
- **It isn't part of the prologue.** It's not a scene and not an event picture:
  - no header, date, title or text;
  - no timeline entry;
  - it doesn't go in the panel or the picture column.
- **Just the bare video, popping up in the centre of the window**, on top of the prologue screen and under the top bar.
- **No frame of any kind:**
  - no backdrop (the prologue behind it isn't dimmed);
  - no border, shadow or rounded corners.
- **Modestly large:** about `55%` of the window's width, but never wider than `960px`, so the 720p video isn't blown up until it looks soft, and never taller than about `65%` of the window's height. Always 16:9.
- **It pops up and disappears:** it appears at once when it starts and disappears at once when it ends, with no fades. The prologue behind it doesn't change at all.

**Loudness:**
- The video's sound follows **Sound effects** (Off: it plays silently) and **Effects volume**. This is the first thing in the game to use those two settings. Changes apply live, during the video too.
- Browsers can't play a video above 100% volume on their own, and the Web Audio way round that goes silent when the game is opened straight from disk in Chrome. So **don't use Web Audio.** Instead the first play starts below full and **each play is 40% louder than the last (`× 1.4`, the owner's rule)**, so the fifth reaches full:

  | `Q.communist_counter` | Video volume (× Effects volume) |
  |---|---|
  | 1 | `0.260` |
  | 2 | `0.364` |
  | 3 | `0.510` |
  | 4 | `0.714` |
  | 5 | `1.0` |

  That's `1.4^(counter − 5)` (the first play is `1 ÷ 1.4⁴ ≈ 0.2603`), capped at `1`.

**Animations Off doesn't affect any of this (the owner's rule).** The video popping up and disappearing, the choices staying and the move to the Communist Larper scene all behave exactly the same either way. The "Yes!" choice behaves exactly like New Game's "Yes", whatever that does with Animations On or Off.

**Other Options:** Background and Event images don't hide the video, and Colour scheme doesn't change it (the prologue is always dark).

## Options that affect the prologue

| Setting | Effect |
|---|---|
| Background | **No setting any more (Round 15).** |
| Event images | Off: no prologue picture (it's the event picture). |
| Animations | **No setting any more (Round 15):** the typing, slides, ring changes and fades are always on. |
| Colour scheme | **No setting any more (Round 15):** always dark. |
| Music / volume | Off silences the prologue music, and On carries on from the same point. Volume applies live. |
| Sound effects / Effects volume | The Denis Stahler video's sound (Off: it plays silently). |

## Narrow screens (PLACEHOLDER; the owner will check on a phone)

Under `900px` wide:
- the left column is hidden and the panel is full width with less padding (about `6%`);
- the timeline moves under the choices, full width;
- the top bar's clear space still applies, so nothing scrolls under the buttons.

## Later (don't build yet)

- Saving in the prologue (Save stays greyed out for now).
- Choices that only show if a flag is set (the base game's `view-if`). (Keywords with hover summaries are in `guide/keywords.md`, Round 8.)
- ~~The leaders' own scenes, and the end of the prologue chain~~ Round 10 builds the whole prologue: `guide/prologue-scenes.md`. Where the prologue music stops is still waiting for the owner.

## Assumptions (change if the owner says otherwise)

- The top bar fades out with the screen at Start Game and comes back with the prologue screen.
- The prologue music starts at full volume on the press (it has a quiet start of its own) while the Main Theme fades out.
- The quote uses a sans-serif because the old version did; everything else stays serif.
- The prologue picture shows only when both Background and Event images are On.
- Clicks don't skip the quote.
- The prologue is always dark, whatever the Colour scheme.
- The Denis Stahler video's sound follows Sound effects and Effects volume, not Music.
- `Q.communist_counter` is per game: New Game resets it.
- On the sixth pick, the prologue music just keeps playing.
- The Communist Larper scene's `PLACEHOLDER TEXT` choice ends the scene for now, like a leader choice.
- The video sits under the top bar, so the top bar stays usable while it plays.
- Each leader choice clears the other two leader flags.
