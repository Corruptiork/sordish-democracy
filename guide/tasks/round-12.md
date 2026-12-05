# Round 12: skip the prologue (a temporary button)

**This needs Round 11 Step 2 first** (the last prologue button ending the prologue, `window.prologue.end()` and `window.game.begin()`). If `window.prologue.end` doesn't exist yet, stop and tell the owner.

Read **all of `guide/skip-prologue.md`** first. You don't need any other guide file unless a step names it.

Rules for every step:
- **Walk the real scene data** (`js/prologue-scenes.js`); never copy its text, choices or values into the new code.
- Unknown text is `PLACEHOLDER TEXT` (the popup's labels are listed in the spec). **The player never sees a number.**
- **State in `Q`, JSON-safe.** The popup's picks are temporary screen state and don't go in `Q`.
- Keep the prologue exactly as it is, except where a step says.

---

## Step 1: the walk and the skip (no screens)

- **`js/prologue.js`:** expose `window.prologue.conditionHolds(item, state)` (add an optional `state`, default `Q`, to `conditionHolds`) and `window.prologue.applyChoice(choice, target)` (an optional `target`, default `Q`). Nothing else about the prologue changes.
- **`js/state.js`:** add `prologue_skipped: 0` with a comment.
- **`js/skip.js`** (new, with its `<script>` tag after `js/prologue.js`, a header comment saying it's the owner's temporary Skip Prologue feature): `SKIP_PROLOGUE_ENABLED = true`, then `window.skipPrologue = { walk, apply }` exactly as `guide/skip-prologue.md` describes.
- **Check in the browser console.** Build picks with a small helper that finds a choice's index by its text, for example `var at = function(scene, start) { return PROLOGUE_SCENES[scene].choices.findIndex(function(c) { return c.text.indexOf(start) === 0; }); };`
  - **Path A** (the Round 10 checklist's worked path A): `leader_choice` "Frens Richter", `degree` "Honours in Business", `societies` "A political debate group", `great_debate` "Freedom of Speech", `purge` "Sheltered persecuted communists", `second_republic` "Vote for the United Sordland Party.", `izzam` "Explode", `communist_faction` "Completely ignore". `walk` is complete, and after `skipPrologue.apply(picks)` returns `true`, `Q` has `economics 2`, `negotiation 0`, `international_relations 1`, `popular_opinion -1`, `communist_tolerance 0`, `cps_relations 5`, `usp_relations -13`, `liberal_dissent 0`, `social_democrat_dissent 0`, `bear_trap_tolerance 1`, `bludish_opinion 1`, `bludish_voters_independents 5`, and flags `spirit_richter 1`, `degree_business 1`, `faction_ignored 1`, `spirit_suheil 0`, plus `prologue_skipped 1`.
  - **Path B** (worked path B): `leader_choice` "Manoly Suheil", `degree` "Law at Holsord", `societies` "A human rights group", `purge` "Turned a blind eye", `second_republic` "Vote for", `izzam` "Explode", `communist_faction` "Reach out to him". Complete (no `great_debate` or `economic_question`); `Q` has `negotiation 1`, `economics 0`, `international_relations 1`, `popular_opinion 1`, `communist_tolerance 1`, `cps_relations 0`, `usp_relations -8`, `bear_trap_tolerance 1`, `bludish_opinion 2`, `bludish_voters_independents 10`, and flags `spirit_suheil 1`, `degree_law 1`, `society_human_rights 1`, `faction_cooperated 1`. Start each path from a fresh `Q` (reload the page).
  - **Only the leader picked:** `walk({ leader_choice: <Richter> })` has `pending: 'degree'` and `complete: false`.
  - **The sneaky switch:** take path B's picks and change `leader_choice` to Richter. `walk` is not complete (the Law degree isn't one of Richter's, so `pending` is `degree`) and `apply` returns `false`.
  - **Richter and the cooperate option:** take path A's picks and set `communist_faction` to "Reach out to him". `walk` is not complete (`pending: 'communist_faction'`) and `apply` returns `false`. `JSON.stringify(Q)` before and after each `false` is the same string: **nothing changed**.
  - **Bad picks:** a pick that is a string, an array, a negative number or an index that isn't one of the scene's drawn choices makes `walk` incomplete, never an error.
  - **Skipping part-way:** set `Q.economics = 5` and `Q.communist_counter = 3` as if the player had played some, then apply path A: `economics` is 2 and `communist_counter` is 0 (the old values were reset first).
  - `JSON.stringify(Q)` works afterwards, and `Q.prologue_choices` has an entry for the asked and forced scenes only.

Stop and let the owner test.

## Step 2: the button and the popup

- **`index.html`:** the `Skip Prologue` link, last in `#header-links`, hidden by default; the `#skip-prologue` overlay frame (like `#options`).
- **`css/game.css`:** the link's show / hide rule (`body.prologue-skippable`), the popup's groups, radio rows (the selected one in the gold colour), the greyed and un-pickable blocked option, and the small message note. Reuse the existing colour variables; sizes are `// PLACEHOLDER`.
- **`js/skip.js`:** draw the popup from `walk`, as `guide/skip-prologue.md` describes (groups appear one after another, the leader switch rebuilds the rest, the blocked option is greyed with the owner's message on click, the confirm button greyed until complete, Close and clicking outside). Confirm calls `apply`, then closes the popup and calls `window.prologue.end()`.
- **`js/prologue.js`:** add the `prologue-skippable` class in `showPrologueScreen`, and remove it when the ending fade begins in `end()` and in `hide()`; make the link fade out with the ending fade (Animations Off: at once). Nothing else changes.
- **`js/intro.js`:** `hideAllOverlays()` also calls `window.hideSkipPrologue()`.
- **Don't change** the other top-bar links, the prologue's scenes or the Denis Stahler video.

Stop and let the owner test.

## Step 3: the checks

Run the checklist's **"Skip the prologue (Round 12)"** section, fix what's wrong, tick **Round 12** in `CLAUDE.md`, and stop.
