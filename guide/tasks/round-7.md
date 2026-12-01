# Round 7: the Denis Stahler video, louder each time, and the Communist Larper choices

Do the steps in order and **stop after each one** so the owner can test.

Spec: in `guide/prologue-ui.md`, read **only** the section **"The Denis Stahler video"** (Loudness and "The Communist Larper scene" have changed) and the **Scenes** code block (the `communist_larper` scene has changed, and there are new lines under the block for `timeline: false`, `newGame: true` and the owner's text). Nothing else in that file has changed since Round 6.

**Never touch the owner's quote lines in `PROLOGUE_QUOTE`** (`js/prologue-scenes.js`): don't change them, don't reformat them and never put the placeholders back.

---

## Step 1: 40% louder each time, and Communist Larper off the timeline

- **Loudness** (`js/prologue.js`): each play is now **40% louder** than the last, not 10%. Change the two constants so the volumes match the spec's table (`0.260`, `0.364`, `0.510`, `0.714`, `1.0`): first play `1 / 1.4⁴` (about `0.2603`), then `× 1.4`, capped at `1`. Still **no Web Audio**, still × Effects volume, still silent with Sound effects Off. Update the comment that says "10% louder".
- **`timeline: false`**: support it generally. A scene with it adds no timeline entry when entered, and the current entry stays as it was. Add it to the list of fields in the comment at the top of `js/prologue-scenes.js`, and add `timeline: false` to the `communist_larper` scene, copied from the spec's Scenes block.

Stop and let the owner test.

## Step 2: the Communist Larper text and its two choices

- **The text:** replace the scene's `PLACEHOLDER TEXT` with the owner's two paragraphs from the spec's Scenes block, **copied character for character**: the capitals, the curly quotes around “let”, the curly apostrophes in “you’re” and “it’s” (and the straight one in “he's”), `~90%`. Don't correct, reword or re-spell anything, and use double-quoted JS strings so nothing needs escaping.
- **The choices**, copied word for word from the Scenes block:
  1. `PLACEHOLDER TEXT`, with no `goTo`, so it ends the scene like any choice with no `goTo` (the choices fade away, no buttons). Keep the hook comment `// What this choice does: waiting for the owner`.
  2. "Yes! This is a game about a fictional country, not real life!", with `newGame: true`.
- **`newGame: true`**: support it generally. It runs exactly what New Game's "Yes" runs (`confirmNewGame` in `js/intro.js`), **skipping the "Are you sure…?" question**. Make that function callable from `js/prologue.js` rather than copying it, so the two can never drift apart. Everything New Game does happens: the prologue music fades out, the prologue fades out, the menu and the Main Theme come back from the start, and `Q` is reset (so the counter goes back to 0).
- The video, the counter and the move to Communist Larper don't change with Animations Off (the owner's rule for the easter egg). The "Yes!" choice behaves exactly like New Game's "Yes" in every setting.

Stop and let the owner test.

## Step 3: checks

Go through the **Denis Stahler video (Round 7)** lines in `guide/checklist.md`, then tick Round 7 in `CLAUDE.md` and stop.
