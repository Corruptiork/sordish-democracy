# The whole prologue (Round 10)

> **Round 16:** the owner tidied the prologue's wording (`guide/tasks/round-16.md` lists every change). `PROLOGUE.txt` is up to date. Where an example in this file (a degree's name, `General Luderin`, `United Sordland Party`…) differs from `PROLOGUE.txt`, **`PROLOGUE.txt` wins**.

The owner's finished prologue, from 1900 to the 1949 election. Round 10 puts all of it into the code. **The choices store their values, but nothing reads them yet**: the owner will give them a purpose later. That's why every value is kept in `Q` exactly as listed here.

## The source and the rules

- The text is in `Claude Code/Sordish Democracy Assets/References/PROLOGUE.txt`, a plain-text copy of the owner's PDF. Read **that file** (all of it, once), not the PDF. In it:
  - a block of `=====` lines marks the start of each scene;
  - a blank line separates paragraphs, and **a line break inside a paragraph is only the PDF's wrapping**, so join those lines with a single space;
  - **the owner's text wins** over anything older in `js/prologue-scenes.js` or the design notes (the first scene's wording, choices and date have changed).
- **Copy the text exactly as it is in `PROLOGUE.txt`**: the capitals, curly quotes and apostrophes, `…` and the owner's wording. **The owner asked for the typos to be fixed, and that's already done in `PROLOGUE.txt`** (its header lists what changed), so don't put the PDF's old ones back (`Luderain`, `22st of May`, `Bluidsh`, `Dyer`…), and don't correct or reword anything else: grammar and punctuation stay as written. The word is always `Bludish` (since Round 16 the owner's PDF has a lower-case `bludish` in two places; keep `Bludish`). Use double-quoted JS strings.
- **Brackets that aren't text.** A bracket at the end of a choice, like `(+1 to leader’s economics)`, `(Go to …)` or `(set PFJP leader to Richter)`, is the owner's note for the code. **Never show it, and the player never sees a number.** The same goes for lines starting `Note:`, `Additionally:` or `If option 1 was chosen…`, and the old final "Make sure…" paragraph (it's gone from the PDF and `PROLOGUE.txt` since Round 16; the last choice "The moment of truth…" is there instead).
- **Brackets that are conditions.** A bracket *inside a paragraph* that starts `If Richter`, `If Suheil`, `If Human rights group…`, `If Law` or `If option…` is a condition on that piece of text (see Conditional text). The owner's "If Richter" and "If Suheil" mean the flags `spirit_richter` and `spirit_suheil`, which the leader choice already sets (they are the owner's "PFJP leader").
- **Unknown is `PLACEHOLDER TEXT`.** Nothing in the prologue needs it now: the owner has given "The rise of the Communist Faction" its date (see its scene).
- **Never touch `PROLOGUE_QUOTE`.**
- Dates are copied as in `PROLOGUE.txt` (`28th of June`, `22nd of May`, `6th November`). In the PDF some scenes list the date before the year; the year is the four-digit number.
- **Every `goTo` in the prologue has `fade: true`** (the panel fades out, the next scene fades in; the owner asked for this between all prologue scenes). With Animations Off it cuts, as `fade` already does.

## What the code needs (Round 10, Step 1 and Step 3)

### Conditional text (Step 1)

A scene's `text` list can hold:

```js
text: [
  "A plain paragraph.",
  ["A paragraph in parts. ", { if: "spirit_richter", text: "Only Richter reads this. " }, { if: "spirit_suheil", text: "Only Suheil reads this. " }, "Everyone reads the rest."],
  { if: "spirit_suheil", text: "A whole paragraph only Suheil sees." },
  { if: "spirit_suheil", text: ["A whole paragraph ", { if: ["spirit_suheil", "faction_cooperated"], text: "with a part inside it." }] }
]
```

- A text item is a string, a list of parts (joined, so it's one paragraph), or `{ if, unless, text }` where `text` is another text item. It can nest.
- `if` is a flag name or a list of names: **all** must be non-zero. `unless` is a name or a list: **none** may be non-zero. A flag nobody has set counts as 0.
- An item that comes out empty makes no paragraph (no empty `<p>`).
- Put the spaces **inside** the pieces (as in the example) so nothing ends up double-spaced or run together; trim each finished paragraph.
- The conditions are read each time a scene is drawn. The finished paragraphs go into the same `.prologue-text text-area` as now, so keywords still work.

### Conditional choices (Step 1)

A choice can have `if` / `unless` too. A choice whose condition fails **isn't drawn**. The numbers (`1.`, `2.`…) and the number keys count only the choices that are drawn. This is how one scene shows different choices to Richter and Suheil.

### Recording every pick (Step 1)

When a choice is picked, set `Q.prologue_choices[scene_id] = n`, where `n` is the number the player saw (1, 2, 3…). That keeps even the choices that change nothing (the owner will give them a purpose later), and it's saved with `Q`. `Q.prologue_choices` starts as `{}`.

### A blocked choice and the pop-up message (Step 3)

```js
{ text: "Reach out to him and cooperate on some manners",
  blocked: { if: "spirit_richter", message: [ "Excuse me? …sellout. ", { bold: "NOT HAPPENING" }, "." ] },
  change: { communist_tolerance: 2, cps_relations: 5, popular_opinion: -1 }, set: ["faction_cooperated"], goTo: "election_1949", fade: true }
```

- If the `blocked.if` condition holds when the choice is picked, **nothing else happens**: no changes, no record in `prologue_choices`, the scene stays and the choices stay pickable. Only the message appears. (So Richter can never take it.) Otherwise it works like any choice.
- **The message** is the owner's text from `PROLOGUE.txt` (the paragraph under "Instead have this message pop up…"), word for word. `NOT HAPPENING` is **bold** (it's bold in the PDF, which the text copy can't show): that's what `{ bold: … }` is for.
- **The box:** its own box in the middle of the window, over the panel, under the top bar and never overlapping it (keep the top bar's clear space). Solid dark background, thin `#706a56` border, soft shadow and the game's serif, like the keyword summary box (reuse its CSS variables), left-aligned, about 28em wide and never wider than the window minus a margin. `// PLACEHOLDER` for the size.
- **It disappears after a while:** it fades in (200 ms), stays about 7 seconds, and fades out (400 ms). All three numbers are `// PLACEHOLDER` constants. With Animations Off it appears and disappears at once.
- Picking the blocked choice again while it's showing restarts the 7 seconds. Picking another choice, changing scene, an overlay opening or New Game hides it at once.
- It's not an area of text (no keywords inside it).

## The values (all stored in `Q`, starting at 0, in `js/state.js`)

Add these to `startingState()` with a comment each naming the owner's words. They're stored but read by nothing yet.

| Q name | The owner's words | Notes |
|---|---|---|
| `negotiation` | leader’s Faction and Party negotiations | |
| `economics` | leader’s economics | |
| `international_relations` | leader’s international relations | |
| `popular_opinion` | leader’s popular opinion | |
| `communist_tolerance` | communist faction tolerance | |
| `cps_relations` | CPS relations when formed | The party doesn't exist yet. Store the number now. |
| `usp_relations` | USP relations | |
| `liberal_dissent` | Liberal faction dissent | |
| `social_democrat_dissent` | Social Democrat faction dissent | |
| `bear_trap_tolerance` | Operation Bear Trap tolerance | |
| `wpb_relations` | WPB relations (replaced Bludish Opinion, the owner's change after Round 29) | The prologue's +1 Bludish Opinion is `+5`, its -1 is `-10`. Added to `wpb_relation_base` in `game.begin()`, like USP's |
| `bludish_voters_independents` | Bludish Voters from Independents | `+5%` is stored as `5` (percentage points) |

Flags (set to 1 by a choice, so later text can read them; start at 0): `spirit_richter`, `spirit_suheil`, `spirit_stahler` (exist already), `degree_law`, `degree_business`, `degree_history`, `society_human_rights`, `faction_cooperated`, `faction_ignored`.

Also `prologue_choices: {}` (above). The existing `prologue_scene`, `prologue_timeline` and `communist_counter` stay.

## The scenes, in order

Ids are ours. Header = year / date / title, copied from the PDF. Every choice's text is the PDF's text without its bracket. A choice with no stored value only moves on (and is recorded in `prologue_choices`).

1. **`leader_choice`** (exists): 1900 / 28th of June / Birth of the Reformist Spirit. **Update it to the PDF**: the two paragraphs, the date `28th of June` (it says `June 28th` now) and the choice wording (`Frens Richter; The Liberals`, `Manoly Suheil; The Social Democrats`, `Denis Stahler; The Communists`). Richter and Suheil keep their `set` / `clear` and get `goTo: 'degree'` with `fade: true`. **Denis is unchanged** (the video, the counter and the Larper scene).
2. **`communist_larper`** (exists): change only its date to `2nd of December`. Its two choices stay as they are now (the first goes back to `leader_choice`). No timeline entry, as now.
3. **`degree`**: 1919 / 1st of October / Degree Specialisation at University. Richter's three paragraphs `if: spirit_richter`, Suheil's three `if: spirit_suheil` (they're under "If Richter is Leader:" and "If Suheil is Leader:"). Six choices, three drawn per leader. All `goTo: 'societies'`.
   - Richter (the owner's wording since Round 16; Suheil's degrees are unchanged): **A minor in Law** → `negotiation +1`, `economics +1`, `degree_law`. **A honours in Business** → `economics +2`, `degree_business`. **A minor in History** → `international_relations +1`, `economics +1`, `degree_history`. (Richter's "Additionally +1 economics" applies to every pick, so Honours in Business gives +2 in total.)
   - Suheil: **Law at Holsord State University** → `negotiation +1`, `popular_opinion +1`, `degree_law`. **Business at the Lachaven Business School** → `economics +1`, `popular_opinion +1`, `degree_business`. **History at the Deyr University of Culture** → `international_relations +1`, `popular_opinion +1`, `degree_history`. (Suheil's "Additionally +1 popular opinion" applies to every pick.)
4. **`societies`**: 1920 / 12th of May / University Societies. The two inline `(If Richter…)` / `(If Suheil…)` sentences are conditional parts. Choices: **A political debate group** → `goTo: 'great_debate'`. **A student council** → `goTo: 'economic_question'`. **A human rights group** → `society_human_rights`, `goTo: 'bludish_problem'`.
5. **`great_debate`**: 1921 / 3rd of November / The Great Debate. **Freedom of speech** → `communist_tolerance +1`, `cps_relations +5`, `usp_relations -5`. **Freedom of expression** → `communist_tolerance -1`, `usp_relations +3`. (Lower-case `speech` and `expression` since Round 16.) Both `goTo: 'internship'`.
6. **`economic_question`**: 1921 / 3rd of November / The Economic Question. The two choices have the same wording for both leaders but different values, so give each wording **two choices with `if`**:
   - *Economic liberalism and the freedom of independent spending*: Richter → `economics +1`; Suheil → `liberal_dissent -10`.
   - *Economic expansion and the increase of provided services.*: Richter → `social_democrat_dissent -10`; Suheil → `economics +1`.
   Both `goTo: 'internship'`. (The PDF lists these with bullets, not numbers; draw them numbered like every other choice.)
7. **`bludish_problem`**: 1921 / 3rd of November / The Bludish Problem. The inline `(If Richter: Additionally…)` is a conditional part. One choice: **The Bludish people must be uplifted.** → `bear_trap_tolerance +1`, `wpb_relations +5`, `bludish_voters_independents +5`, `international_relations +1`. `goTo: 'internship'`.
8. **`internship`**: 1923 / 12th of July / Post-University Internship. Richter's two paragraphs (`if: spirit_richter`; the first has the two `Human rights group` alternatives, `if` / `unless: society_human_rights`) and Suheil's paragraphs (`if: spirit_suheil`; "Despite your degree in…" names the degree with `degree_law` / `degree_business` / `degree_history`). Choices: Richter **In Arcasia: I pay for tap water at restaurants like Europeans!** → `bear_trap_tolerance +1`, `international_relations +1`. Suheil **The workers can no longer be neglected by the corporate executives.** → `popular_opinion +1`. `goTo: 'republic'`.
9. **`republic`**: 1923 / 9th of September / Birth of the Republic. Inline Richter sentence is a conditional part. Three choices (Down with the King, Down with the Monarchy, Wait, what kind of cake?), no values. `goTo: 'coup'`.
10. **`coup`**: 1927 / 22nd of May / Luderin's Coup. Three inline conditional parts. Three choices (Long live the King, Long live the Monarchy, Wait, what kind of bread?), no values. `goTo: 'purge'`.
11. **`purge`**: 1928 / 29th of May / The Communist Purge. **Sheltered persecuted communists** → `communist_tolerance +1`, `cps_relations +5`, `goTo: 'purge_sheltered'`. **Turned a blind eye** → `communist_tolerance -1`, `cps_relations -5`, `goTo: 'civil_war'`.
12. **`purge_sheltered`**: same header as `purge`, **`timeline: false`** (an extra page of the same scene). The "You had decided to shelter…" text. One choice: **You never saw them again…** → `popular_opinion -1`, `goTo: 'civil_war'`.
13. **`civil_war`**: 1928 / 2nd of June / The Civil War. One choice: **The Republic has lost all hope…** → `goTo: 'civil_war_1929'`.
14. **`civil_war_1929`**: the owner's "Change the date to 14th of March 1929": header 1929 / 14th of March / The Civil War, **`timeline: false`** (the timeline entry stays 1928 / The Civil War, as the owner confirmed). One choice: **An interesting turn of events…** → `goTo: 'second_republic'`.
15. **`second_republic`**: 1929 / 9th of April / The Second Republic. **Vote for the United Sordland Party.** → `usp_relations +2`. **Not vote.** → no value. Both `goTo: 'lachaven_congress'`.
16. **`lachaven_congress`**: 1932 / 19th of March / The Lachaven Congress. One choice: **Sordland will one day be free of Soll’s statism.** `goTo: 'izzam'`.
17. **`izzam`**: 1933 / 12th of June / The Izzam incident. **Explode at the Government’s act of tyranny.** → `wpb_relations +5`, `bludish_voters_independents +5`, `usp_relations -10`. **Remain silent** → `wpb_relations -10`. Both `goTo: 'election_1945'`.
18. **`election_1945`**: 1945 / 4th of November / The 1945 election. One choice: **The Colonel is in fact, not eternal.** `goTo: 'usp_congress'`.
19. **`usp_congress`**: 1946 / 7th of June / An extraordinary USP Congress. One choice: **The USP is threatening the very uniting promise of our party…** `goTo: 'communist_faction'`.
20. **`communist_faction`**: **1949 / 7th of July.** The date is the owner's own (the PDF has it from Round 16; before that it gave none and the owner chose this one), so the comment says that, not `PLACEHOLDER`. Title: The rise of the Communist Faction. The inline conditions are conditional parts. Choices:
    - **Reach out to him and cooperate on some manners** → `communist_tolerance +2`, `cps_relations +5`, `popular_opinion -1`, `faction_cooperated`. **Blocked for Richter** (the pop-up above).
    - **Completely ignore his futile attempts** → `communist_tolerance -2`, `cps_relations -5`, `faction_ignored`.
    Both `goTo: 'election_1949'`.
21. **`election_1949`**: 1949 / 6th November / The 1949 election. The paragraphs starting `(If Richter)` and `(If Suheil)` are conditional paragraphs; inside Suheil's, the `If option 1 was chosen…` and `If option 2 was chosen…` sentences are conditional parts (`faction_cooperated` / `faction_ignored`, together with `spirit_suheil`). One choice: **We have finally united behind a single unifying candidate to dismantle the USP’s control.** `goTo: 'election_final'`.
22. **`election_final`**: "After option 1 was chosen, proceed with this title and dialogue": title **The election**. The PDF gives no new date, so keep 1949 / 6th November (comment it; the owner is happy with that). It **is** a timeline entry (it has its own title). The paragraph, and **no choices**: this is the end of the prologue. The prologue music keeps playing. Round 10 leaves it with no choices. **Round 11 (Step 2) adds one choice here: "The moment of truth…" (the owner's words). Its purpose is to take the player from the prologue into the game: picking it ends the prologue and the game begins. It must never be a button that does nothing** (`guide/tasks/round-11.md`).

## The timeline

Every scene above adds its entry (year + title) **except** `communist_larper`, `purge_sheltered` and `civil_war_1929` (all `timeline: false`). So a full run from Richter or Suheil has 17 entries (only one of `great_debate`, `economic_question` and `bludish_problem` is visited each time).
