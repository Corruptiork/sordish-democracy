# Skip the prologue (Round 12)

> **Round 15 removed the Animations, Background and Colour scheme options** (`guide/tasks/round-15.md`). The game is now always dark, always animated and always shows its backgrounds. Wherever this file talks about those settings being Off, or about Light mode, ignore it. (The Merkopa still stays only as the fallback while the video loads or if it can't play.) Event images, Skip intro, Music and Sound effects are unchanged.

The owner wants a **temporary** button that lets the player set the prologue's outcome in one popup instead of playing all of it. It's a fast way to a finished prologue (and so to the game).

## What the owner asked for

- A new top-bar button, **Skip Prologue**. It's there only while the prologue is on screen. When the prologue ends and fades away, **the button goes with it**, and the top bar is just what it already is when the game starts.
- Pressing it opens **its own popup box**, where the player chooses the prologue's options for a faster start.
- The box uses **the titles and the options of the prologue's scenes**, and mentions **only the options that bring a meaningful change**, not the ones you press just because the code needs a button.
- **Only one option per scene**, and **no combination the prologue itself wouldn't allow**. The main case is **Frens Richter and the Communist Faction**: Richter can never take "Reach out to him and cooperate on some manners" (the blocked choice in `communist_faction`, whose message says NOT HAPPENING). If the player picks Suheil, picks that option, and then switches the leader to Richter, it must be rejected. How to reject it is left to us (below).

## The idea: walk the real scenes (don't write a second list)

The popup doesn't keep its own list of scenes, options or values. It **walks `window.PROLOGUE_SCENES` from `window.PROLOGUE_START`**, the way a player would, using the choices' own `if`, `unless`, `blocked`, `set`, `clear`, `change` and `goTo`. So it stays right if the owner changes the prologue later, and the values are always the owner's.

`walk(picks)` takes the player's picks so far and returns where the walk got to. **Picks** are an object `{ sceneId: n }` where `n` is the choice's index in that scene's `choices` array in `js/prologue-scenes.js` (not its position on screen; the same index means the same choice whoever the leader is).

```
draft = {}                          // the flags and numbers set so far on this path (not Q)
sceneId = PROLOGUE_START
at most 60 times (so a loop can never hang):
  scene   = PROLOGUE_SCENES[sceneId]
  drawn   = the scene's choices whose if / unless hold against `draft`
            (keep each one's index in scene.choices, and its number among the drawn: 1, 2, 3…)
  options = drawn, without any choice that has stay: true (Denis Stahler's easter egg)
  none left → the walk is complete
  PASS   : every option has the same goTo and none sets, clears or changes anything.
           It's only a "Continue": not asked, not applied, not recorded. Follow the goTo
           (no goTo, or endPrologue, means the walk is complete).
  FORCED : exactly one option and it changes something. Apply it to `draft`, remember it,
           follow its goTo.
  ASK    : anything else. Look at picks[sceneId]:
           - missing, or not one of `options`, or the option is blocked (it has `blocked`
             and the blocked condition holds against `draft`) → the pick isn't valid: stop,
             this scene is `pending`, the walk is not complete.
           - valid → apply it to `draft`, remember it, follow its goTo
             (no goTo, or endPrologue, means complete).
returns { steps: [{ scene, kind: 'ask' | 'forced', index, number }], pending: sceneId or null, complete: true or false }
```

"Apply to `draft`" means the same as `applyChoice` does to `Q` (`set` → 1, `clear` → 0, `change` adds), done on `draft`. Share the code: give `applyChoice` an optional second argument, the object to change (default `Q`).

Because the walk stops at the first scene that has no valid pick, **a pick that no longer fits is simply ignored**: that is how the sneaky switch is rejected (see below).

### What it comes to with the prologue as it is now

| Scene | What the popup does |
|---|---|
| `leader_choice` | **Asks:** Frens Richter / Manoly Suheil. Denis Stahler isn't offered. |
| `degree` | **Asks:** the three degrees for the chosen leader. |
| `societies` | **Asks:** debate group / student council / human rights group (they lead to different scenes). |
| `great_debate` | **Asks** (debate group only): Freedom of Speech / Freedom of Expression. |
| `economic_question` | **Asks** (student council only): the two options, with the chosen leader's values. |
| `bludish_problem` | **Forced** (human rights group only): applied, not shown. |
| `internship` | **Forced** (one option per leader): applied, not shown. |
| `republic`, `coup` | **Pass:** their options change nothing and go to the same place. Not shown. |
| `purge` | **Asks:** Sheltered persecuted communists / Turned a blind eye. |
| `purge_sheltered` | **Forced** (only after sheltering): applied, not shown. |
| `civil_war`, `civil_war_1929`, `lachaven_congress`, `election_1945`, `usp_congress`, `election_1949`, `election_final` | **Pass:** one option that changes nothing. Not shown. |
| `second_republic` | **Asks:** Vote for the United Sordland Party. / Not vote. |
| `izzam` | **Asks:** Explode at the Government's act of tyranny. / Remain silent. |
| `communist_faction` | **Asks:** cooperate / ignore. **Cooperate is blocked when the leader is Richter.** |

Forced scenes are applied (and recorded) so a skipped prologue gives exactly the values a played one would. Scenes that only say "Continue" are left out of the popup.

## The popup

- **Its own overlay box**, built like the Options box (`.overlay` with `.overlay_top`, drawn over a dark backdrop; its frame in `index.html` as `#skip-prologue`, the groups drawn by `js/skip.js`). A heading, the groups, and two buttons: **Skip prologue** (confirm) and **Close** (the maroon one every overlay has). Clicking outside the box closes it, like New Game's box. Heading and button labels are `// PLACEHOLDER`: **Skip the prologue**, **Skip prologue**, **Close**. No other words of our own: everything else is the scenes' own titles and options.
- **A group per asked scene**, in story order: a small heading with the scene's year and title (for example `1919 · Degree Specialisation at University`), then its options as radio buttons (`<input type="radio">` with a label, one name per scene), text exactly as in the scene. The player **never sees a number**.
- **Questions appear one after another.** Draw the groups of the `steps` that are asked, then the `pending` scene's group. Picking an option (or changing one) re-walks and redraws, so the next group appears and any group that no longer applies disappears. At the start only the leader group shows.
- **One option per scene** is built in: one radio group per scene, and `picks` holds one value per scene.
- **The sneaky switch:** change the leader and every group after it is rebuilt from scratch with that leader's choices. A pick that isn't one of the new leader's choices (Suheil's degree, say) is ignored, so those groups come back unanswered. **Cooperating with the Communist Faction under Richter is rejected twice:** in the popup its radio button is greyed and can't be picked (and clicking it shows the owner's own message from `blocked.message`, NOT HAPPENING in bold, in a small note under the group, until the next click), and in `walk` a blocked pick counts as invalid, so even a hand-made `picks` object can't get it through.
- **Skip prologue (confirm)** is greyed out until the walk is complete. Pressing it calls `apply(picks)` (below); if that says `false`, nothing happens and the popup stays open.
- **Close** throws the picks away. Opening it again starts blank. The picks are temporary screen state, not game state (not in `Q`, not saved).
- **Opening it** hides the keyword box and the pop-up message (`window.keywords.hide()`, `window.prologue.hideMessage()`). It's one of the overlays: opening Options, Save/Load or New Game's question closes it, and it's closed by `hideAllOverlays()` in `js/intro.js` (add `window.hideSkipPrologue()` there). The number keys do nothing while it's open (the prologue already ignores them while any `.overlay` shows).
- **It does nothing while the Denis Stahler video is playing** (the prologue's choices don't either).

## `apply(picks)`: the skip itself (all or nothing)

1. `walk(picks)`. If it isn't complete, return `false` and **change nothing** (not `Q`, not the screen).
2. **Reset what the prologue had changed so far**, because the player may have played part of it: every name used by `set`, `clear`, `change` or `counter` in any scene goes back to the value `startingState()` gives it (0 if it has none), and `Q.prologue_choices = {}`. Don't touch the timeline.
3. In order, for each `ask` and `forced` step: apply that choice to `Q` with the prologue's `applyChoice`, and record `Q.prologue_choices[scene] = number` (the number the player would have seen). Scenes that were passed are not recorded.
4. `Q.prologue_skipped = 1` and `Q.prologue_scene = 'election_final'`.
5. Return `true`.

The popup then closes and calls **`window.prologue.end()`** (Round 11 Step 2), so a skip finishes exactly like the last prologue button: the fade to black, then the game begins.

**The check that matters:** skipping with the picks of the Round 10 checklist's worked paths A and B gives exactly the same `Q` values as playing those paths (`guide/checklist.md`).

## The button

- A new link, `<a id="skip-prologue-link" href="#">Skip Prologue</a>`, **last** in `#header-links` (`index.html`), looking like the other top-bar links (the same gold hover and pressed colours). Label `// PLACEHOLDER`. It's hidden by default.
- It's shown while `body` has the class `prologue-skippable`: add the class when the prologue screen appears (`showPrologueScreen`, so it comes with the top bar after the quote) and remove it **when the prologue's ending fade begins** (`end()`) and in `hide()` (New Game). So it is never there during the opening, the menu, the quote or the game.
- When it goes, it **fades out with the prologue's ending fade** (same length). With Animations Off it just disappears. The other links don't change at all.
- Clicking it opens the popup. During the quote there's no prologue screen yet, so it isn't there.
- **Temporary:** `js/skip.js` has one constant at the top, `SKIP_PROLOGUE_ENABLED = true`, with a comment saying it's the owner's temporary button. When it's `false` the link never shows. (Removing the feature later is then: delete `js/skip.js`, the link and the overlay.)

## State and the Options

- `js/state.js`: `prologue_skipped: 0`, with a comment (set to 1 when the prologue was skipped with the popup), so later code can tell.
- **Options:** only Animations matters here: the link's fade-out follows it (Off means it disappears at once). The popup itself just appears. Nothing here uses Backgrounds, Event images or Music.
