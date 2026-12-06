# Round 36: the new-text fade takes 1.5 seconds

Needs Round 35. One step, then the tidy-up. Only open the files named here.

## What the owner asked for

"change the fade to 1.5 seconds"

This is the fade Round 35 added for new text (1.2 s until now).

## Step 1: one number

In `css/game.css`:

```css
:root { --new-text-fade: 1.5s; }   /* the owner, Round 36 */
```

It replaces `--new-text-fade: 1.2s; /* PLACEHOLDER */`. The number is the owner's now, so the `PLACEHOLDER` comment goes.

- That one variable also times the side panel's opened lines (GNA factions, relation numbers, `Not formed or banned`), so they take 1.5 s too.
- No JavaScript changes: `js/fade.js` waits for the animation to end, whatever its length.
- **Leave the other fades alone** (New Game's fade-out, the prologue's pause between lines and its scene fade, the opening sequence), even where they also use 1200 ms.

**Check:** after `May we do our best...`, the results take about 1.5 s to reach full strength; so does a line opened in the side panel. Clicks and the number keys still work during a fade.

Stop here for the owner to test.

## Tidy up

Change `1.2` to `1.5` where the docs describe this fade:

- `guide/game-screen.md`: the `--new-text-fade` value in the "New text fades in" line.
- `guide/side-panel.md`: both mentions of "about 1.2 s" (the faction lines, and `Not formed or banned`).
- `guide/checklist.md`: the line about the side panel's opened lines.

Leave `guide/tasks/round-35.md` as it is. Tick Round 36 in `CLAUDE.md`. This changes a CSS file, so rule 9's new `?v=` applies before any push.
