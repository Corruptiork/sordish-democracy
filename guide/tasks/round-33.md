# Round 33: no majority option after the 1949 election

Needs Round 32. One step. Open only this file and `js/game.js` (and `guide/elections.md` and `guide/checklist.md` for the tidy-up).

## The owner's words

- "Remove the majority option of the 1949 election"

## Step 1

All in `js/game.js`:

- `resultsChoice()`: delete the whole `if (Q.pfjp_seats >= Q.seats_for_majority) { … }` branch, so it always returns the `PFJP Minority (xx.x%)` choice. That choice's title, small print and page don't change.
- Delete `majorityText()`.
- Delete the `majority_alone` entry in `PAGES` (and the comma left before it).
- Keep `BATTLE` and `toMain()`: the toleration pages use them.

**Leave alone:** `Q.seats_for_majority`, the line in `holdElection()` that sets `Q.pfjp_position`, and `majority_government` in the side panel and main screen (they are for the game in general, not this choice). The minority choices stay as they are: the owner will fix them. The owner's majority text stays recorded in `guide/tasks/round-30.md`; don't edit that file.

**Check** (use Skip Prologue):
- The only choice under the results reads `PFJP Minority (49.6%)`, and both toleration routes still reach the main screen.
- On the results screen, `Q.pfjp_seats = 126; game.redraw()` still shows only a Minority choice. Reload afterwards.
- Searching `js/` for `majority_alone`, `majorityText` and `Majority alone` finds nothing.
- No console errors.

## Tidy up

- `guide/elections.md`, "After the 1949 results": one choice only, with no majority row and no `majority_alone` page.
- `guide/checklist.md`: remove or correct any line that expects the majority choice or its page.
- Tick Round 33.
