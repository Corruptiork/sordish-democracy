# Keywords with hover summaries (`js/glossary.js`, `js/keywords.js`)

Some words in the game's text are **keywords**: they're coloured, and hovering over one shows a short summary box, as in **Germany to Save (GtS)**. Each keyword is written **once**, in one list, and every area of text finds it automatically. Nothing in the scene text is marked by hand.

- Based on: GtS's hover summaries (`Germany to Save.mov`, about 2:14–2:24, the DNVP status panel), and the base game's `.tooltip-text` (`out/html/game.css`, used in `source/scenes/status.scene.dry`). The base game writes every tooltip by hand with a `title`; **don't copy that part**. We use one list and one shared box.
- GtS also has a taller box with a picture for ideologies. **Don't build that yet**; only the plain text box.

> **Round 16:** the test keyword `homeland` is gone (the owner's request) and the owner's real list is in `js/glossary.js` (`guide/tasks/round-16.md` has all of it). Wherever this file or an older round names `homeland` for a test, use a word from the real list instead, or a temporary test entry.

## The list (`js/glossary.js`, the owner edits this file)

```js
// Keywords: coloured words that show a summary box on hover.
// Based on GtS's hover summaries and base game: .tooltip-text (out/html/game.css).
// Write each keyword once here; every text that uses keywords finds it.
//   words:   the word or words to find (any capitals match). A * at the end means
//            "and any letters after it" ('Arcasia*' also finds Arcasian, Arcasians);
//            a * at the start means any letters before it ('*phobia')
//   summary: the text in the box (plain text; words inside it are never keywords)
//   colour / hoverColour: only for keywords the owner gives their own colour
window.GLOSSARY = [
  { words: ['Sordland', 'Kingdom of Sordland', 'Republic of Sordland'], summary: 'The nation you call home and destined to govern.' },
  { words: ['Lachaven'], summary: 'A Megalopolis Tradeport, and financial centre of Sordland.' }
  // …the owner's other words (Round 16: the whole list is in guide/tasks/round-16.md)
];
```

- **Generic keywords** have no `colour`: they use **the game's green and gold** (the owner's rule), the same as the choices and buttons.
- **A keyword with its own colour** gets `colour` (and `hoverColour` if the owner gives one; if not, the hover is a slightly lighter version of its colour, see "Keywords that are already coloured" below). Only the owner decides these; never invent one.
- **A keyword that is also a party name** (`USP`, `PFJP` and so on, see `guide/parties.md`) needs nothing extra in the list: it keeps the party's colour automatically (see "Keywords that are already coloured" below).
- `words` can hold several forms or names for one keyword (for example a plural, or a multi-word name). Each listed form is matched on its own.
- The summary is plain text, set with `textContent`. Unknown summaries are `PLACEHOLDER TEXT`. **Words inside a summary are never keywords**, even if they are in this list (see "Nothing inside a summary box is a keyword" below).

## The owner's list and its brackets (Round 16)

The owner's real list is in `js/glossary.js`: **29 entries**, from their document `POPUP BOXES.pdf` (the whole list is in `guide/tasks/round-16.md`). The document uses two conventions, which Round 16 wrote out as ordinary forms in `words`, so the code needs nothing new:
- **Brackets `( )`** are words that are **also dotted when they sit right next to the main word**. `(Kingdom of) (Republic of) Sordland` means `Sordland`, `Kingdom of Sordland` and `Republic of Sordland`. With two brackets it is **either one, not both**. A bracket after the word works the same way: `Valgos (Empire)` means `Valgos` and `Valgos Empire`.
- **`OR`** separates two names for one keyword: `United Sordland Party OR USP` is one entry with both forms and one summary.
- In the list, **every form is written out in `words`.** The longest match wins, so `Tarquin Soll` beats `Soll`, `Soll Dam` beats `Soll`, and `Bludish Freedom Party` beats `Bludish`.
- `Arcasia*` and `Merkopa*` use the `*` (next section), because the text says `Arcasian` and `Merkopan`.
- A summary is the owner's text and is plain: words in it are never keywords.
- **Adding a keyword later:** add an entry and write out every form it should dot. A summary the owner hasn't given is `PLACEHOLDER TEXT`. Never write one yourself.

**Round 30:** the owner added `{ words: ['Grand National Assembly', 'GNA'], summary: 'The Legislative branch of the Sordish Government.' }` at the end of the list.

**Round 34:** the owner added `Orso Hawker` and `National Front Party` / `NFP` (their summaries word for word in `guide/tasks/round-34.md`) at the end of the list. NFP's words keep the party's colour, like USP's; no `colour` fields.

## Finding the words (`js/keywords.js`)

**One piece of code does all of it** (`js/keywords.js`). It finds keywords by itself in every area of text the game puts on screen (see "Where keywords go" below). No other file calls it.

- **Any capitals match (the owner's rule):** `Lachaven`, `lachaven` and `LACHAVEN` all count. The word is **shown as it's written** in the text; only its colour changes.
- **Whole words only:** `Soll` matches in "Soll." or "Soll," but not inside a longer word such as "Sollist". A form that should match has to be in `words`.
  - Work out word edges with Unicode letters, so words with accents (é, ö, â) work: `\b` doesn't, so use lookarounds such as `(?<![\p{L}\p{N}])` and `(?![\p{L}\p{N}])` with the `u` flag, or an equivalent check.
- **Longer matches first:** if one keyword's words contain another's, the longer one wins.
- **Every mention** is a keyword, not just the first one in a scene (as in GtS).
- **Never use `innerHTML` with the game's text.** Walk the text nodes and split them into plain text and keyword `<span>`s, so the owner's text, quotes and apostrophes stay exactly as written. Skip text that's already inside a keyword.
- Build the matcher once from the whole list, not once per word per paragraph.

## Beginnings and endings: `*` (the owner's, Round 15)

The owner asked: if `Arcasia` is a keyword, can `Arcasian` be dotted as a **whole word**, not just `Arcasia`? Yes, with a `*` in the list. It is opt-in, one word at a time (see "Why not automatic" below).

- A `*` **at the end** of a form means "and any letters after it": `'Arcasia*'` finds `Arcasia`, `Arcasian`, `Arcasians`. A `*` **at the start** means "any letters before it": `'*phobia'`. Both is allowed: `'*arcasia*'`.
- The `*` stands for **letters only** (Unicode letters, so accents work), never spaces, digits, hyphens or apostrophes.
- The **whole word** is the keyword: `Arcasian` is dotted and coloured all of it, not `Arcasia` plus a plain `n`.
- An apostrophe or hyphen ends the word, the same as for party names: `Arcasia’s` dots `Arcasia` only (`’s` stays plain), and `pro-Arcasian` dots `Arcasian` only.
- A `*` only counts at the very start or very end of a form. A `*` in the middle isn't supported (treat it as a normal character and ask the owner). A form that is only `*` is ignored.
- Forms without a `*` work exactly as before (the exact whole word only).

**Why not automatic for every word:** an ending added to every keyword would dot `reduce` for a keyword `red`, or `Sordlander` for any keyword that happens to start the same. Opt-in keeps it predictable. Words that change shape, such as `Sordland` and `Sordish`, aren't a prefix or suffix of each other, so list both: `words: ['Sordland', 'Sordish']`.

**How (`js/keywords.js`):**
1. In `buildMatcher()`, strip a leading and a trailing `*` from each form and remember which it had. Escape the rest as now (apostrophes match either kind).
2. In the pattern, a trailing `*` becomes `\p{L}*` after the literal, and a leading `*` becomes `\p{L}*` before it. The whole-word lookarounds stay outside, so the match still starts and ends at a word edge. Keep the `giu` flags.
3. Sort the forms by their **literal** length (without the `*`), longest first, as now. If a glossary form and a party form tie, the glossary's wins.
4. A match's text no longer equals a stored key, so find its entry with one capture group per wildcard form (or by testing the matched text against each wildcard form, longest literal first). Exact forms stay in `byForm` as now. Build all of it once.
5. The keyword `<span>` holds the whole matched word, shown as written.

## Where keywords go (the owner's rule, from Round 9)

**Keywords only go in areas of text**: the paragraphs of story and information text. They **never** go in:
- a button or choice, of any kind (the prologue choices, the menu and page buttons, the top bar);
- a title or header, including **the date and the date description** (the prologue's "June 28th" and "Birth of the reformist spirit"), which count as titles;
- the timeline, which is made of dates and titles.

**How the code keeps to it:**
- Every area of text has the class **`text-area`** on its container (or on each paragraph). `js/keywords.js` watches the page and colours keywords in every `.text-area` as soon as its text appears or changes, using a `MutationObserver`. Nothing else ever gets keywords.
- As a safety net, it never colours text inside a link, button, form control or heading (`h1`–`h6`), or inside anything marked `data-no-keywords`, even within an area of text. That's one selector near the top of the file, so it's in one place.
- Titles, dates and choices never get the `text-area` class. If a title ever has to sit inside an area of text, it gets `data-no-keywords`.

**Areas of text now:**
- the prologue scene text (`.prologue-text`);
- the Library's paragraphs: its opening page and every topic page.

**Not areas of text for keywords** (they have text, but no keywords, as before): the quote screen (the owner's poem), Credits, the Discord page, Achievements, Options, the New Game question, the opening sequence, and the summary box itself (no keywords inside it; see "Nothing inside a summary box is a keyword" below).

**Later:** every new place with story text (events, newspapers and so on) only needs the `text-area` class, and keywords work there. Never call the keyword code on anything else.

## How a keyword looks

The game is always dark (Round 15), so there is one set of colours.

| | |
|---|---|
| Normal | green `#62b78a` (`var(--link-colour)`) |
| Hover | gold `#f9dd6f` (`var(--button-hover-text-colour)`) |

- A **dotted underline** in the same colour as the word, like GtS and the base game's `.tooltip-text` (`text-decoration: underline dotted`). It turns gold with the word on hover.
- The same font, size and weight as the text around it (not bold, not italic unless the text is).
- No background tint on hover, unlike the buttons (GtS has none).
- The normal arrow pointer, since a keyword isn't a link.
- A keyword with its own `colour`, or one that is a party name, **keeps that colour** and goes a **slightly lighter** version of it on hover (the owner's rule; its `hoverColour` replaces the lighter version if the owner ever gives one). Details in the next section.
- The colour change is a quick transition (about `0.15s`), always on (there is no Animations setting any more).

## Keywords that are already coloured (the owner's rule, to be built in Round 15)

The owner's words: *"if the text is already coloured, like the USP, do not change the colour. When hovered over, use a slightly lighter version of that colour."*

So a keyword **never recolours text that already has a colour**. That covers:
- **a keyword that is also a party name.** The party colours are `--party-*` in `css/game.css` (`guide/parties.md`). If a word in the glossary is one of a party's names (`USP`, `United Sordland Party`, and so on; any capitals, either apostrophe), it is a **keyword** (dotted underline and summary box) but **keeps the party's colour**, not the generic green. The glossary entry is written like any other (`{ words: ['USP'], summary: '…' }`); nothing marks it as a party. `IND` has no colour, so a keyword like "independents" stays generic.
- **a keyword with its own `colour`** in the glossary (it already worked this way).

**What it looks like:**
- Normal: the colour it already has. The dotted underline is the same colour (`currentColor`, as now).
- Hover: **a slightly lighter version of that same colour**, underline included. Don't use gold, and don't invent a hex: mix the colour with white in CSS, `color-mix(in srgb, var(--keyword-colour) 80%, white)` (the `80%` is `/* PLACEHOLDER */`, kept in one place, so the owner can change how light it gets). If an entry gives its own `hoverColour`, that is used instead.
- The same rule **everywhere keywords appear**: the prologue, the Library, **and the game box's parchment** (where ordinary keywords are teal). In the parchment box a coloured keyword keeps its own colour too, not the teal.
- The summary box, the whole-word rule and everything else about a keyword are unchanged. It is the **colour** that stays.

**How the code does it (`js/keywords.js`, `css/game.css`):**
1. `buildMatcher()` currently skips a form it has already seen (`if (byForm[key]) return;`), and the glossary is added before the parties, so a glossary word that is also a party name becomes a plain green keyword and loses the party colour. Change it so that when a glossary form is also one of a party's forms, the **keyword entry wins** (it has the summary) and **remembers the party id**. Party names that are *not* in the glossary stay exactly as Round 13 made them: plain colour, no underline, no box, no hover.
2. When it builds a keyword's `<span>`: if the entry has its own `colour`, use that; otherwise, if it remembers a party, the colour is `var(--party-<id>)`. Either way set `--keyword-colour` with `style.setProperty` and give the span `data-coloured`; when the colour comes from a party, also give it `data-party="<id>"` (Round 15's Hover words option needs it). **Delete** the line that makes the hover colour equal to the colour (`else if (entry.colour) … --keyword-hover-colour … entry.colour`); only set `--keyword-hover-colour` when the entry gives a `hoverColour`.
3. CSS: `.keyword[data-coloured] { --keyword-hover-colour: color-mix(in srgb, var(--keyword-colour) 80%, white); }` (an inline `hoverColour` still wins, as it's set on the span). Then make sure the colour rules reach a coloured keyword **in all three places** that currently recolour keywords: the default `.keyword` and `.keyword:hover`, the `body.dark-mode .keyword:hover` gold, and `body.in-game #content.game-box .keyword` and its `:hover` (teal). Write the `[data-coloured]` rules so each of those uses `--keyword-colour` and `--keyword-hover-colour`. Check specificity: the game box's selectors start with an `id`.
4. The colour transition is always on, as for every keyword.

**Check:** with `{ words: ['USP'], summary: 'PLACEHOLDER TEXT' }` in the glossary, `USP` in a prologue paragraph is deep purple with a dotted purple underline and a summary box, goes a lighter purple on hover, and is **not** green or gold. The same in the parchment box (not teal). A keyword in no party list (`homeland`) is unchanged. `PFJP’s` colours only `PFJP`. Party names that aren't in the glossary still have no box, underline or hover change. (USP is hard to read on the dark prologue, as `guide/parties.md` already says; hovering lightens it, which helps. That is the owner's call, not a bug.)

## The summary box (copies GtS)

Measured from a 1920 × 1080 recording; **the look was changed in Round 19 to the owner's picture** (`guide/tasks/round-19.md`), and the values below are the current ones (the Richter pop-up got the same look). The `em` sizes follow the text the keyword is in.

**When:**
- It appears **at once** when the pointer goes over the keyword, and disappears **at once** when the pointer leaves. GtS has no fade and no delay (it measured as one frame at 60 fps).
- Only one box at a time.
- It also hides when a choice is picked, the scene changes, the page scrolls, the window is resized, an overlay opens, or New Game is pressed.
- The box ignores the pointer (`pointer-events: none`), so it never blocks the text under it or keeps itself open.

**Where:**
- **Centred across the keyword**, with its bottom edge about `0.35em` above the top of the word (about `7px`: the owner's picture, Round 19; GtS's recording had `0.75em`).
- If there isn't room above (it would go off the top of the window or under the top bar), it goes **below** the word instead, with the same gap.
- It never goes off the left or right of the window: slide it sideways to stay about `8px` inside.
- It sits above everything, including the top bar.

**Size and text:**
- As wide as its text needs, but **at most about `17em`** (Round 19; GtS's was `23em`); longer text wraps onto centred lines.
- **A double frame (Round 19):** a 2px pale gold outer border, then 6px of the dark body, then a 1px thin inner line, then about `0.6em` of room to the text on every side. Details and the CSS: `guide/tasks/round-19.md`.
- The game's serif, the same size as the text the keyword is in, normal weight, **centred**, line height about `1.3`.
- Square corners.

**Colours (Round 19, from the owner's picture):** GtS's box is white with a grey border, because it was in light mode. Our game is always dark, and the owner chose this look.

| | |
|---|---|
| Background | `#080706`, solid |
| Outer border | 2px `#f3e0a4` (pale gold) |
| Inner line | 1px `#706a56` (the prologue panel's), 6px inside the outer border |
| Text | `#afadad` (a neutral light grey) |
| Shadow | soft, below and to the right, about `2px 3px 12px rgba(0, 0, 0, 0.6)` |

Use CSS variables for these (`--popup-box-*`, Round 19). **The Richter message box (`#prologue-message`) shares this look** and these variables; it keeps its own size and place. All the sizes and shades except the colours named by the owner are PLACEHOLDER.

## Nothing inside a summary box is a keyword (the owner's, Round 15)

The owner's words: *"words inside a pop up box cannot themselves be dotted and have their own pop up box."* The summary box is **plain text**, whatever it says:

- A word in a summary that is also in the glossary (`homeland`, `Arcasia*`…) is **not** dotted, not coloured, does nothing on hover and can't open a second box. The same goes for a party name that is a keyword (`USP`).
- Party names inside the box are plain too, in the box's own text colour. (Colouring them there has **not** been asked for or built. It is the owner's call; USP's dark purple would also be hard to read on the box's dark background.)
- Nothing is marked by hand: the summaries in `js/glossary.js` are just text.

**How (`js/keywords.js`):** before Round 15 this was true only by luck (the box's text is set with `textContent`, the box is on `<body>` outside every `.text-area`, and it ignores the pointer). Make it a rule:
1. Add `#keyword-box` to `NO_KEYWORDS`, so `allowed()` refuses text inside the box even if it ever sits inside a `.text-area`. `buildBox()` also gives the box `data-no-keywords`.
2. `keywordFrom(target)` returns `null` for anything inside `#keyword-box`, so a stray `.keyword` in the box can never show a box.
3. Keep `textContent` (never `innerHTML`) and `pointer-events: none`.
4. The `MutationObserver` must not react to the box showing or hiding (confirm it; the box is outside every `.text-area`, so it shouldn't).

**Check:** with a test summary such as `homeland, USP and Arcasian PLACEHOLDER TEXT` (all three being test keywords), the box shows it as plain text: no dotted underline, colour or hover change, no second box, and no `.keyword` or `.party-name` element inside `#keyword-box`. Moving the box into a `.text-area` from the console doesn't change that.

## Phones and touch screens

There's no hover on a touch screen, so:
- **tapping a keyword** shows its box, and tapping anywhere else (or the same word again) hides it.

## Options

| Setting | Effect |
|---|---|
| **Hover words** (the owner's, Round 15) | **On (default):** everything on this page. **Off:** keywords look like ordinary text. No colour, no dotted underline, no hover change, no summary box and nothing on a tap. A party name on the glossary list looks like a plain party name (the party's colour only, nothing else). Party names that aren't keywords never change. It works at once, with no reload. Details: "Turning keywords off" below. |
| Others | No effect. (Animations and Colour scheme no longer exist; the game is always animated and always dark.) |

## Turning keywords off (the owner's, Round 15)

Options has a **Hover words** On / Off pair, **On by default**, saved like the other settings (`settings.hover_words`). Off puts the class `no-hover-words` on `<body>`; On takes it off.

- The keyword `<span>`s stay in the text (so switching back On works at once, with nothing to rebuild). Only how they look and act changes.
- Off, a generic keyword or one with its own `colour` inherits the text's colour and has no underline, on hover too.
- Off, a keyword with `data-party` shows only its party colour, with no underline and no hover change (as a plain party name does).
- Off, `js/keywords.js` shows no summary box on hover and does nothing on a tap. Any box already showing hides (the Options overlay already hides it).
- The setting isn't part of the game's saves; it is a player setting.

## Assumptions (change if the owner says otherwise)

- Every mention of a keyword is coloured, not just the first in each scene.
- Whole words only; other forms (plurals and so on) have to be listed.
- The plain text box only, for now; no pictures in it.
- The quote screen, Credits, the Discord page and Achievements have text but no keywords, as before Round 9.
- The Library's opening paragraph counts as Library text, so it has keywords too (from Round 9).
