# Round 6: the Denis Stahler video (the owner's easter egg)

Do the steps in order and **stop after each one** so the owner can test.

Spec: in `guide/prologue-ui.md`, read **only** the section **"The Denis Stahler video"** and the **Scenes** code block. The rest of that file hasn't changed since Round 5.

**The owner has pasted the real quote lines into `PROLOGUE_QUOTE` in `js/prologue-scenes.js`. Don't touch them, don't reformat them and never put the placeholders back.**

---

## Step 1: build it

- **The asset** is already at `assets/video/my_sons_a_communist.mp4` and listed in `CLAUDE.md` rule 6. Don't copy or re-encode anything.
- **Data** (`js/prologue-scenes.js`):
  - give the three leader choices their `clear` lists;
  - give Denis Stahler's choice `stay`, `video`, `counter`, `videoPlays` and `afterPlays`;
  - add the `communist_larper` scene.

  Copy all of it from the spec's Scenes block, word for word. Leave the other text exactly as it is.
- **Code** (`js/prologue.js`, `css/game.css`, `index.html`): support `clear` and the five new choice fields generally, so later scenes can use them too. Then build what the spec describes:
  - the counter `Q.communist_counter`;
  - picks 1 to 5 play the video, with the prologue music paused and then carried on. **The video isn't in the prologue's format (the owner's rule):** it just pops up on its own in the centre of the window and disappears when it's done. No backdrop, no border, no fades, no header or timeline entry;
  - the louder-each-time volumes from the table (**no Web Audio**), following Sound effects and Effects volume;
  - pick 6 goes to `communist_larper` with no video;
  - the choices and keys do nothing during the video; New Game stops it; a failed video never gets stuck.
- **Animations Off changes nothing here.** The video pops up and disappears the same way either way.
- `js/music.js`: the prologue music needs to pause for the video and carry on after, without Music On/Off fighting it. Follow `guide/music.md` rule 5 for the Prologue music.
- Testing all six picks takes about two minutes because the video is about 23 s. That's fine. Don't shorten the video or add a skip.

Stop and let the owner test.

## Step 2: checks

Go through the **Denis Stahler video (Round 6)** lines in `guide/checklist.md`, then tick Round 6 in `CLAUDE.md` and stop.
