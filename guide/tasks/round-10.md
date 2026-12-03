# Round 10: the whole prologue

Do the steps in order and **stop after each one** so the owner can test.

Read **all of `guide/prologue-scenes.md`** first (the spec), and `Claude Code/Sordish Democracy Assets/References/PROLOGUE.txt` (the owner's text: read it once, not the PDF). You don't need to open `guide/prologue-ui.md` again.

Rules for every step:
- **Copy the text from `PROLOGUE.txt` exactly.** The owner's typos are already fixed in that file (its header says which), so don't put the PDF's old ones back, and don't correct or reword anything else. It's always `Bludish`.
- **Never touch `PROLOGUE_QUOTE`** in `js/prologue-scenes.js`.
- The choices **store** their values in `Q`; nothing reads them yet.
- Every `goTo` in the prologue has `fade: true`.
- Keep the Denis Stahler easter egg exactly as it is (the video, the counter, the Larper scene).

---

## Step 1: the code that makes it possible, then the university years

- **`js/state.js`:** add the values, the flags and `prologue_choices: {}` from the spec's table, each with a comment naming the owner's words.
- **`js/prologue.js`:** conditional text (`if` / `unless`, nested), conditional choices (`if` / `unless`; the numbers and the number keys count only the drawn choices) and the `Q.prologue_choices` record. Don't build the blocked choice or the pop-up yet (Step 3).
- **`js/prologue-scenes.js`:** update the comment at the top with the new fields. Update `leader_choice` (the PDF's text, the date `28th of June`, the choice wording; Richter and Suheil get `goTo: 'degree'`, `fade: true`) and the date of `communist_larper` (`2nd of December`). Add `degree`, `societies`, `great_debate`, `economic_question`, `bludish_problem` and `internship`. **Leave the `goTo` off the two `internship` choices for now** (add a `// Step 2: goTo 'republic'` comment), since `republic` doesn't exist yet.
- Check by hand with a Richter run and a Suheil run to `internship`: different text and choices for each leader, values in `Q` (type `Q` in the browser console), a new timeline entry on every scene, and a fade between scenes.

Stop and let the owner test.

## Step 2: the Republic to the Second Republic (1923 to 1929)

- Add `republic`, `coup`, `purge`, `purge_sheltered`, `civil_war`, `civil_war_1929` and `second_republic`. Now add `goTo: 'republic'`, `fade: true` to the `internship` choices.
- `purge_sheltered` and `civil_war_1929` have `timeline: false`. **Leave the `goTo` off the two `second_republic` choices for now** (`// Step 3: goTo 'lachaven_congress'`).

Stop and let the owner test.

## Step 3: the PFJP years (1932 to the 1949 election)

- Add `lachaven_congress`, `izzam`, `election_1945`, `usp_congress`, `communist_faction`, `election_1949` and `election_final`. Now add `goTo: 'lachaven_congress'`, `fade: true` to the `second_republic` choices.
- **The blocked choice and its pop-up message** (spec: "A blocked choice and the pop-up message"), with its CSS in `css/game.css`.
- `communist_faction` is 1949 / 7th of July (the owner's choice, as the spec says), so its timeline entry reads 1949 / The rise of the Communist Faction.
- `election_final` has no choices; the prologue ends there.

Stop and let the owner test.

## Step 4: the checks

- Run the checklist's **"The whole prologue (Round 10)"** section: the two worked paths with their final values, the pop-up, the timeline, the fades. Fix what's wrong.
- In `CLAUDE.md`, change the layout line for `js/prologue-scenes.js` only if it's wrong, and tick **Round 10** in the task list.

Stop.
