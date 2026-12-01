# Round 5: the Prologue UI (quote, layout, timeline, party leader choice)

Do the steps in order and **stop after each one** so the owner can test. Spec: `guide/prologue-ui.md`. It has changed since Step 1, so **read it again once now** (Step 2), then not again unless a step says so.

**Steps 1–4 are done.** Step 5's code is in (set/change/goTo, the choices fading away, the reset): let the owner test it, then Step 6.

Two looks, two references:
- **The prologue screen** follows the Suzerain screenshot `References/Prologue format.png` (already looked at in Step 1; no need to again), except that the owner has removed its black top strip.
- **The quote screen** copies the owner's old Godot version (`SD 2.mov`) exactly. The spec has all of it measured, so you don't need the video.

Files: `js/prologue.js` (the screens and how they work) and `js/prologue-scenes.js` (the quote and scene data), loaded with plain `<script>` tags; no `fetch()`.

---

## Step 1: the prologue screen, showing the leader scene ✅ done

The layout, the static leader scene, Start Game fading it in, New Game taking it away, the Options rules and the narrow layout.

## Step 2: the owner's fixes to the prologue screen

Read `guide/prologue-ui.md` again first (Layout and Choices have changed).

- **Remove the black top strip.** The prologue picture and all three columns now run right up to the top edge of the window. The top bar floats at the top centre over the prologue, in its usual tight box.
- **The top bar never overlaps any text.** Keep the clear space from the spec at the top of the centre panel and the timeline column (the top bar's measured height plus about `16px`). The panel's fill and borders still reach the top edge, but its scrolling area starts below the clear space, so scrolled text is cut off before it reaches the buttons. The same applies in the narrow layout.
- **The choices are green `#62b78a` when not hovered,** like the top bar and every other button. On hover they turn gold `#f9dd6f` with the gold tint; pressed is `#d4bc5e`. Remove the gold `#f8dc6e` they use now.
- Test with a short window (about `600px` tall), scrolling the panel to the bottom, and under `900px` wide.

Stop and let the owner test.

## Step 3: the timeline

- The right column as in the spec: line, boxes, rings, the gold current entry, and scrolling that keeps the current entry in view. It keeps the top bar's clear space too. The leader scene gives one entry: **1900 / Birth of the reformist spirit**.
- To test the look with many entries, add **five temporary entries** above it (`0000` / `PLACEHOLDER TEXT`; give one a long title so it wraps). They check the scrolling, that the line stops at the current ring, and that nothing scrolls under the top bar. Show them to the owner, then **remove them** before stopping.

Stop and let the owner test.

## Step 4: Start Game, the prologue music and the quote screen

Follow the spec's Flow, Music and quote sections closely; the quote's look and timings are measured from the owner's old version, so keep the numbers.

- **The prologue music.** The owner has approved it. It's already at `assets/music/prologue.mp4` and listed in `CLAUDE.md` rule 6, so don't copy or re-encode anything. Add it to `TRACKS` in `js/music.js` as `prologue`, on loop.
- **Start Game** now:
  1. fades **the whole screen** to black over about `1000ms`, including the Merkopa background and **the top bar**;
  2. fades the Main Theme out and **starts the prologue music at the same moment** (no fade-in; the track starts quietly by itself);
  3. stays black for about `3000ms`;
  4. types out the quote, with the attribution, hold and fade-out, exactly as the spec's quote section says;
  5. fades the prologue screen in over about `2000ms` as soon as the quote has gone, **with the top bar fading back in** at the same time.
- Add `PROLOGUE_QUOTE` to `js/prologue-scenes.js` exactly as in the spec, with three `PLACEHOLDER TEXT` lines and the attribution `Nâzim Hikmet Ran`.
- **Don't write the quote's words yourself, even if asked to copy them from somewhere** (including the video). The owner pastes them in.
- The music plays on loop through the quote and the prologue. Leave the marked hook where it will stop when the prologue chain ends. New Game fades it out and brings the Main Theme back from the start.
- Watch the music manager's shared fade timer: the Main Theme's fade-out mustn't stop or mute the prologue music, and volume changes during the fade must still reach it.
- With Animations Off (the owner's rule): a cut to black, then after the black **the whole quote and attribution appear at once**, hold about `3000ms`, and **still fade out to black** over `2000ms`. Then it cuts to the prologue with the top bar.
- The quote types out whatever lines are in `PROLOGUE_QUOTE.lines`, so when the owner pastes the real lines in, they animate with no code change. Check it with the placeholders.
- Music Off silences the prologue music; turning it On carries on from the same point. Volume applies live.

Stop and let the owner test.

## Step 5: choosing a leader

- Picking a choice, by click or number key:
  1. applies its `set` (`Q.spirit_richter`, `Q.spirit_suheil` or `Q.spirit_stahler` becomes `1`);
  2. fades the choices away;
  3. leaves the scene with **no buttons**, with the marked `// Next: the chosen leader's first scene…` hook.
- Support `set`, `change` and `goTo` as the spec describes, so later scenes can just be added to the data file.
- `Q.prologue_scene` and `Q.prologue_timeline` hold the position. New Game resets them, so the next Start Game plays the quote and shows the leader scene fresh.

Stop and let the owner test.

## Step 6: checks

Go through the **Prologue UI (Round 5)** lines in `guide/checklist.md`, then tick Round 5 in `CLAUDE.md` and stop.
