# Round 34: two pop-up words, a UI notice and the new 1949 event

Needs Round 33. Two steps, then the tidy-up; stop after each step so the owner can test. Open only this file and the files each step names. **Don't open the owner's PDF** (`Claude Code/Sordish Democracy Assets/References/1949 event guide right now.pdf`): all its text is below, word for word.

## The owner's words

- "Orso Hawker: Chief Justice of the Supreme Court since 1937 and a prominent member of the Old Guard. Has been known to the assembly as blatantly corrupt and heavily in favour of obstructionism."
- "National Front Party OR NFP: Depending on who you ask, the Right/Far-Right of Sordish politics. Founded by Remus Holstrom." (New updates to the pop-up boxes.)
- "For now, add some text across the entire UI with all the cards, card holders and stuff after the 1949 election event. "This UI sucks; I know. I'm going to fix this after polishing and determining things.""
- "Here's an updated version of the 1949 election event after the results"
- "The option "This option will not exist in the future." ends the 1949 election event"
- About the choices after the NFP text: "It should display all three options. However if the USP option has already been chosen before this option, then the USP option is not shown. That rule overrides any attempt to show the USP option if it's already been pressed"
- About the choices after the Queerfront text: "just have option 6 appear for now then"

## Step 1: the two pop-up words and the notice

Files: `js/glossary.js`, `index.html`, `css/game.css`, `js/game.js`.

### Pop-up words

Add to the end of `GLOSSARY`, in the file's format, word for word:

| Words | Summary |
|---|---|
| `Orso Hawker` | Chief Justice of the Supreme Court since 1937 and a prominent member of the Old Guard. Has been known to the assembly as blatantly corrupt and heavily in favour of obstructionism. |
| `National Front Party`, `NFP` | Depending on who you ask, the Right/Far-Right of Sordish politics. Founded by Remus Holstrom. |

NFP's words keep the party's colour, like USP's do. No `colour` fields.

### The notice

Large text across the whole window, saying exactly:

> This UI sucks; I know. I’m going to fix this after polishing and determining things.

- A new element (`#ui-notice`) inside `#game-screen` in `index.html`, with the `hidden` attribute to start with. **Not** a `.text-area`.
- It shows on every screen the main screen owns (`window.mainScreen.owns(Q.game_screen)`: `main`, `legislative`, `executive`, `card`, `advisor`), so only after the 1949 event. Set `hidden` in `drawScreen()` before its early return, and hide it again in `showBlack()` so an earlier game's notice never shows under a new one.
- Look (all PLACEHOLDER): fixed to the window, centred, running across its width, tilted about `-12deg`; bold, about `clamp(1.8rem, 4vw, 4rem)`, dark red with a thin light outline so it reads on both the parchment and the dark panel; `opacity` about `0.7`; wraps onto more lines on narrow windows.
- Above the box, the side panel, the bar and the portrait. Under the top menu, the overlays and the pop-up boxes.
- **It never gets in the way:** `pointer-events: none` and `user-select: none`, so decks, cards, buttons and scrolling work through it.
- If you give it a `display` value, add `#ui-notice[hidden] { display: none; }`.
- Mark it with a comment as temporary: the owner will remove it.

**Check:**
- Skip Prologue, hold the election, finish the event: the notice lies across the main screen. Decks, cards, `Back to main` and `Advisor Action` all still work, including a card lying under the words.
- It isn't there on the election event, the results, the prologue or the menu, including after New Game from the main screen.
- Nothing shows the two pop-up words yet (no story text uses them until Step 2): just check the results table's `NFP:` has no box.
- No console errors.

## Step 2: the new 1949 event

Files: `js/game.js`, `js/state.js`, `js/panel.js`, `css/game.css`. This **replaces** the old minority choice and the pages `minority`, `toleration_ind` and `toleration_wpb`.

### How it works

Everything stays on the results page (`Q.game_screen = 'election_results'`): the heading, the first paragraph, the table and the hemicycle never go away, and the talks grow underneath them.

1. Under the results: one choice, **PFJP Minority Government**.
2. Picking it removes the choice and puts the **opening text** in its place, then three choices.
3. Picking one of those shows its **response** after the opening text, then that response's choices. Picking again **replaces** the response (only one response shows at a time); the opening text stays.
4. **This option will not exist in the future.** ends the event: `goTo('main')`.

### State (`js/state.js`)

Replace `toleration_partner` with:

```js
government_talks: null,   // the 1949 talks: null, 'start', 'usp', 'nfp', 'querfront' or 'ind' (Round 34)
usp_talks_tried: 0,       // 1 once the USP has been approached: never offered again
```

### Drawing

- Under the results, draw into their own container (say `div.government-talks`) from `Q`. `drawScreen()` fills it, so `game.redraw()` shows the same thing.
- A pick changes `Q` and redraws **only that container**. Don't go through `goTo` (it would replay the hemicycle and jump to the top). Do hide the pop-up box (`window.keywords.hide()`).
- Draw the choices with `drawChoices(container, …)`, so small print, party colours, the 400 ms pause and the number keys work as now.
- The number keys must now pick up to **three** choices: let the `keydown` handler take `3` as well, and fix its comment.
- **Scrolling:** don't move the page on a pick, so the new text starts where the choices were and the player scrolls down to read it. The one exception: if a replaced response now starts above the visible area (or under the top menu), scroll its first line to just below the top menu.
- Every paragraph is a `p.text-area`.
- Remove `BATTLE`, `toMain()`, `placeholderText()`, `PAGES` and its branch in `drawScreen()`, if nothing else uses them.

### The first choice

| Title | Small print |
|---|---|
| **PFJP** Minority Government (`PFJP` coloured; no percentage) | Despite our best efforts, we fell short of a majority. |

Picking it: `government_talks = 'start'`.

### The opening text

1. Thanks to our campaigning efforts and the stagnation of the nation following 16 years of USP dominance in all aspects of government and life, the people of Sordland have finally spoken and delivered us a mandate to govern. However, not all is well, as we have fallen just two seats from a majority.
2. With President-elect {leader} to be sworn in by Chief Justice Orso Hawker of the Supreme Court, we have secured the executive branch of government. Over the coming months, we will need to reach a coalition or toleration agreement with other MPs or Parties.
3. **Only if `Q.faction_cooperated`** (the prologue's "Reach out to him and cooperate on some manners"): However, we also must be careful about our own situation within the party. To cooperate with Stahler and the communist faction, as negotiated for the election of Manoly Suheil to the chairmanship, they received two seats for their most influential members within the PFJP. Over the coming months, we will most likely have to appease the communists, as any majority in the GNA would be extremely small. Additionally, there have been whispers within the communist faction itself about splitting completely from the PFJP. We need to remain vigilant and strategic if we want a stable majority.
4. As the largest party, and having secured the Presidency, the mandate to form government rests on our shoulders. While it is natural for us to choose various independents to support us, we can also seek an agreement with the USP or NFP independents if necessary.
5. Who should we start negotiations with to form government?

`{leader}` is `Manoly Suheil` if `Q.spirit_suheil`, else `Frens Richter`.

### The choices

Titles colour the party words shown in **bold** here (`['usp', 'United Sordland Party']`, `['nfp', 'National Front Party']`, `['independents', 'independents']`, the last one lower case).

| Id | Title | Small print |
|---|---|---|
| USP | Reach out to the **United Sordland Party**. | We will attempt to form a Grand Coalition. |
| NFP | Reach out to the **National Front Party** **independents**. | What? |
| IND | Reach out to the various **independents** that won seats. | We will attempt to form a confidence and supply agreement. |
| QUEERFRONT | Yes! I want my glorious Queerfront to happen! | intentionally misspelled. You Social Fascist… |
| END | This option will not exist in the future. | because you’re supposed to do negotiations. |

"Queerfront" in the choice and "Querfront" in its response are both the owner's spellings: **don't correct either**.

### What shows when

| `government_talks` | Reached by | Response | Choices, in this order |
|---|---|---|---|
| `'start'` | the first choice | none | USP, NFP, IND |
| `'usp'` | USP (also sets `usp_talks_tried = 1`) | USP's | NFP, IND |
| `'nfp'` | NFP | NFP's | QUEERFRONT, USP, IND |
| `'querfront'` | QUEERFRONT | Querfront's | END |
| `'ind'` | IND | Independents' | END |

**The owner's overriding rule:** once the USP has been approached it is **never offered again**, whatever a list says. Apply it in one place, as a filter on `usp_talks_tried`.

### The responses

**USP's:**
1. We have arrived at the negotiation table with representatives of the reformist faction in the United Sordland Party to reach an agreement they can take to the other factions in their party. Except… No representatives have shown up. Ever since our electoral victory, the USP has fallen into disarray, with Vice President Alphonso himself having remained out of the public eye since the election.
2. It does not seem the USP is ready to reach any agreement with us until it resolves its own internal problems. It is also unlikely we could convince the party as a whole to reach any agreement with us, as the Sollist faction is believed to still maintain considerable influence, and they clearly hate us for simply existing.
3. We must seek an agreement with someone else.

**NFP's:**
1. Excuse me? What? You aren’t seriously considering trying to form an agreement with the NFP, are you? You know, the ultranationalist party that cares more about ethnicity, authority and obedience than anything else, right? The party that is the polar opposite of the PFJP? Are you telling me you want to form an agreement with THAT party?
2. What are you? Some kind of “Social Fascist”?

**Querfront's:**
1. PLACEHOLDER TEXT (stop trying to be a social fascist. I know you’re thirsty for Querfront yuri. But COME ON)

**Independents':**
1. PLACEHOLDER, Ima take a break right now from WRITING guh.

### The Debug tab (`js/panel.js`)

In `DEBUG_GAME`, replace the `Toleration agreement` line with **`USP talks tried: Yes/No`** (`USP` coloured, from `Q.usp_talks_tried`).

**Check** (Skip Prologue; New Game between paths):
- The only choice under the results reads `PFJP Minority Government`. Picking it keeps the results above, doesn't replay the hemicycle or jump to the top, and shows the opening text and three choices.
- Path A: USP → NFP → QUEERFRONT → END. USP is gone after the first pick, including on the NFP's list.
- Path B: NFP (QUEERFRONT, USP, IND) → USP (NFP, IND) → IND → END.
- Path C: IND → END. END reaches the main screen, with the notice.
- Suheil with cooperation: his name and paragraph 3. Suheil without: no paragraph 3. Richter: his name, no paragraph 3.
- Keys 1, 2 and 3 pick the matching choices; a quick double press doesn't skip.
- Pop-up boxes work on `Orso Hawker` and `NFP` in the new text, never in a choice. With **Hover words** off in Options they look like ordinary words (NFP keeps its colour).
- The Debug tab's `USP talks tried` changes to `Yes`, and is `No` again after New Game.
- `JSON.stringify(Q)` works; searching `js/` for `toleration_partner`, `toleration_ind`, `toleration_wpb` and `battle has only` finds nothing; no console errors.

## Tidy up

- `guide/elections.md`, "After the 1949 results": rewrite it for the new event (point to this file for the text).
- `guide/side-panel.md`: the Debug tab's `Game` line, and the `toleration_partner` line in the state list.
- `guide/main-screen.md`: the notice (temporary), and the event now ends with "This option will not exist in the future.", not "The battle has only just begun."
- `guide/keywords.md`: note the two new words, as it does for Round 30's.
- `guide/checklist.md`: replace the Round 30 lines about the toleration and majority choices and pages, and add this round's checks.
- Tick Round 34.
