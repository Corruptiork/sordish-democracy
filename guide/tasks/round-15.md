# Round 15: dark only, no Animations or Background options, coloured keywords, endings with `*`, no keywords inside the summary box, and a Hover words option

Do the steps in order and **stop after each one** so the owner can test.

Read `guide/keywords.md` (the sections "Keywords that are already coloured", "Beginnings and endings", "Nothing inside a summary box is a keyword", "Turning keywords off" and "Options") and `guide/parties.md` first. For Steps 1, 2 and 4 you'll also need the Options table in `guide/intro-ui.md`. You don't need any other guide file unless a step names it. The owner **doesn't expect this to work the first time**, so build exactly what's described and add nothing extra.

Rules for every step:
- Rounds 1–14 stay as they are except where a step says otherwise.
- **No real glossary words in this round.** The owner's real list of words and their tidied prologue are Round 16 (`guide/tasks/round-16.md`), which also removes `homeland` (the owner's request). During Round 15 the only entry in `js/glossary.js` is still `homeland`, because the checks below use it. Any test entry you add is removed again.
- All state in `Q`, JSON-safe (settings are not state: they stay in `localStorage` via `js/settings.js`). British spelling. Unknown text is `PLACEHOLDER TEXT`; numbers and shades the owner hasn't given are `// PLACEHOLDER` (or `/* PLACEHOLDER */` in CSS).
- Where an older guide file still talks about Light mode, or about Animations or Background being Off, **this round wins**. (Those files have a banner saying so.)

---

## Step 1: dark mode only

The owner's words: *"I want to remove the ability to switch between light and dark mode, it will only be dark mode from now on."*

- **`index.html`:** remove the Colour scheme row from Options (the `dark_mode` / `light_mode` radios). Put `class="dark-mode"` on `<body>` itself, so there is no flash of anything else.
- **`js/settings.js`:** remove `dark_mode` from `DEFAULT_SETTINGS`, remove `enableLightMode` / `enableDarkMode`, remove the colour-scheme line from `populateOptions`, and stop `applySettings` toggling `dark-mode` (the class stays on the body for good; the `inPrologue` test there only existed for this, so remove it if nothing else uses it). `loadSettings` only copies keys it knows, so an old saved `dark_mode` is ignored.
- **Don't refactor the CSS.** Every `body.dark-mode …` selector keeps working as it is. Rules that can only apply without `dark-mode` (the light values) may stay for now; just list what's left in your report so the owner can ask for a clean-up later.
- Nothing else changes.

**Check:** Options has no Colour scheme row. Every page (menu, Library, Credits, Discord, Achievements, Options, the prologue and the game screen) looks exactly as it did in dark mode. In the console, `localStorage.setItem(<the settings key>, JSON.stringify({dark_mode:false}))` and a reload is still dark with no errors.

Stop and let the owner test.

---

## Step 2: remove the Animations and Background options (always on)

The owner's words: *"Same with the ability to turn off animations and backgrounds."* So: no **Animations** option and no **Background** option. Everything behaves as if both were **On**. **Keep** Event images, Skip intro, Music, Music volume, Sound effects and Effects volume; the owner didn't mention Event images, so it stays (say so in your report).

- **`index.html`:** remove the **Background** (`backgrounds_yes` / `backgrounds_no`) and **Animations** (`animate_yes` / `animate_no`) rows from Options.
- **`js/settings.js`:** remove `disable_bg` and `animate` from `DEFAULT_SETTINGS`; remove `enableBg`, `disableBg`, `enableAnimate`, `disableAnimate` and their lines in `populateOptions`; remove the `no-background` and `no-animations` class toggles in `applySettings`; remove `window.openingFinished` if nothing else uses it once the rest is done.
- **Every other use:** search the whole project for `settings.animate`, `settings.disable_bg`, `no-animations`, `no-background` and `openingFinished` (in `js/background.js`, `js/opening.js`, `js/prologue.js`, `js/game.js`, `js/skip.js`, `js/keywords.js`, `js/hud.js`, `js/intro.js` and `css/game.css`) and **keep the On behaviour, deleting the Off branches**:
  - **The menu background** is always the Merkopa animation (`assets/video/merkopa_animation.mp4`). The still (`assets/img/merkopa.jpg`) stays only as Round 4's fallback while the video loads or if it can't play. It isn't a setting.
  - **The opening sequence** always preloads the video (an error still counts as done).
  - **The prologue:** the quote's typing, the slides, the ring changes and the fades are always on, and the prologue picture shows whenever **Event images** is On.
  - **The game screen:** the map always shows, and the box, bar and portrait always fade in.
  - **Everything else with a fade or a transition** (the keyword colour change, the Skip Prologue link's fade-out and so on) is always on.
  - Delete the CSS for `body.no-animations` and `body.no-background`.
- **Don't add** a `prefers-reduced-motion` rule or anything else in its place: the owner didn't ask for one.
- Old saved settings (`animate`, `disable_bg`) are ignored, because `loadSettings` only copies known keys.

**Check:** Options has Event images, Skip intro, Music, Music volume, Sound effects and Effects volume only (Hover words comes in Step 4). The menu's background is the animation, the prologue types and fades as before, and the map shows after the prologue. Setting `animate:false` or `disable_bg:true` by hand in the saved settings changes nothing. No console errors. (The `ERR_FILE_NOT_FOUND` for a missing resource that was in the console earlier is a separate thing: mention it in your report if you can tell which file it is.)

Stop and let the owner test.

---

## Step 3: coloured keywords, `*` for endings and beginnings, and no keywords inside the summary box

Build both things in `guide/keywords.md`:

**A. Keywords that are already coloured** (the owner's words: *"if the text is already coloured, like the USP, do not change the colour. When hovered over, use a slightly lighter version of that colour"*). In short:
- A word in the glossary that is also a party name (`USP`, `United Sordland Party`…) becomes a **keyword** (dotted underline, summary box) that **keeps the party's colour** instead of turning green. A keyword with its own `colour` keeps that too. Everywhere: the prologue, the Library and the game box's parchment.
- On hover, a **slightly lighter version of the same colour** (`color-mix(in srgb, var(--keyword-colour) 80%, white)`, with the `80%` marked `/* PLACEHOLDER */` and kept in one place), underline included. Never gold, and no new hex.
- `js/keywords.js`: when a glossary form is also one of a party's forms, the keyword entry wins and remembers the party id. The keyword `<span>` gets `--keyword-colour`, `data-coloured`, and `data-party="<id>"` when the colour came from a party. Delete the line that sets the hover colour equal to the colour.
- `css/game.css`: the `[data-coloured]` rules, written so they win in **all** the places that recolour keywords now (the default, the gold hover, and the game box's teal; the game box's selectors start with an `id`).
- Party names **not** in the glossary stay exactly as they are: plain colour, no underline, no box, no hover.

**B. `*` in `words`** (the owner's question: *"if I said Arcasian, I want that whole word dotted, not just Arcasia"*). `'Arcasia*'` finds `Arcasia`, `Arcasian` and `Arcasians`, and the **whole word** is the keyword; a `*` at the start (`'*phobia'`) means letters before. Letters only (so `Arcasia’s` dots `Arcasia`, and `pro-Arcasian` dots `Arcasian`). A `*` only counts at the very start or end of a form. Forms without a `*` match the exact whole word, as before. The how is in the guide: strip the `*`s, put `\p{L}*` in the pattern, sort by literal length (ties go to the glossary over a party), and find a match's entry with a capture group per wildcard form rather than by the matched text alone.

**C. Nothing inside a summary box is a keyword** (the owner's words: *"words inside a pop up box cannot themselves be dotted and have their own pop up box"*). The box is plain text. A word in a summary that is also in the glossary (or is a party name) is **not** dotted, not coloured, doesn't change on hover and can't open a second box.

Today the box is safe only by luck: its text is set with `textContent`, `#keyword-box` sits on `<body>` outside every `.text-area`, and it ignores the pointer. The owner's real summaries will soon mention other keywords (a summary for one word that says `homeland`, say), so make it a rule in the code that a later change can't quietly break:
- `js/keywords.js`, `NO_KEYWORDS`: add `#keyword-box` to the selector, so `allowed()` refuses any text inside the box even if the box ever ends up inside a `.text-area`. In `buildBox()` also give the box `data-no-keywords` (it's already in the selector, so this just makes the intent visible in the page).
- `keywordFrom(target)`: return `null` when `target.closest('#keyword-box')` is set, so even a `.keyword` that somehow got inside the box can never show a box.
- Keep `box.textContent = …` (never `innerHTML`) and keep `pointer-events: none`.
- The `MutationObserver` must not react to the box showing and hiding. It already shouldn't (the box is outside every `.text-area`); only confirm it, and change nothing if it's fine.
- Add a short comment above these lines saying why (the owner's rule, Round 15).
- **Party names inside the box stay plain** too (the box's own text colour). That is how the box works today. Don't add party colouring to it; the owner hasn't asked for it (see `guide/parties.md`).

Also update the comment at the top of `js/glossary.js` to explain the `*` and to say that words inside a summary are never keywords (the wording is in `guide/keywords.md`).

**Check** (add the two test entries to `js/glossary.js`, test, then **remove them**):
- `{ words: ['USP'], summary: 'PLACEHOLDER TEXT' }`: `USP` in a prologue paragraph is deep purple with a dotted purple underline, shows the box on hover and goes a lighter purple (underline too). It is never green or gold. The same in the game box (not teal). `homeland` is unchanged. `PFJP` (not in the glossary) still has no underline, box or hover change. `PFJP’s` colours only `PFJP`.
- `{ words: ['Arcasia*'], summary: 'PLACEHOLDER TEXT' }`, tested in a temporary paragraph with the class `text-area` (add one from the console, don't edit any scene): `Arcasia`, `Arcasian`, `Arcasians` each dotted as a whole word; `Arcasia’s` only `Arcasia`; `pro-Arcasian` only `Arcasian`; `Arcasiaxyz` all of it. Add `'*phobia'` too and check `Arcasiaphobia`.
- A form without a `*` (`homeland`) still doesn't match `homelands`.
- **No keywords inside the box:** give the `USP` test entry the summary `homeland, USP and Arcasian PLACEHOLDER TEXT` (it uses the other test entries and its own word). Hover `USP` in the prologue: the box shows that sentence as **plain text**, with no dotted underline, no colour and no hover change on `homeland`, `USP` or `Arcasian`, no second box, and no `.keyword` or `.party-name` element inside `#keyword-box` (check in the page inspector). Then, in the console, move the box into a text area with `document.querySelector('.text-area').appendChild(document.getElementById('keyword-box'))`, hover `USP` again: still no keywords inside the box. Reload afterwards.
- Titles, dates and choices still never get keywords.

Stop and let the owner test. **Tell the owner:** the lighter hover shade (`80%`) is a placeholder they can change in one place, and USP is hard to read on the dark prologue, as `guide/parties.md` says. Also tell them that party names inside a summary box are plain (not coloured), and ask whether they want them coloured there.

---

## Step 4: the Hover words option

The owner's words: *"do add an option in options to turn off the hover words."*

- **`index.html`:** a **Hover words** On / Off pair in Options, in this order: Event images, **Hover words**, Skip intro, Music… Use the same markup as the other pairs, with the ids `hover_words_yes` / `hover_words_no`.
- **`js/settings.js`:** `hover_words: true` in `DEFAULT_SETTINGS` (**On by default**), `enableHoverWords` / `disableHoverWords` (save at once, apply at once, no reload), its line in `populateOptions`, and `applySettings` toggles the class **`no-hover-words`** on `<body>` (`!settings.hover_words`).
- **What Off does** (details in `guide/keywords.md`, "Turning keywords off"):
  - The keyword `<span>`s stay in the text. Only their look and behaviour change.
  - A generic keyword, or one with its own `colour` (no `data-party`): colour inherited from the text, no underline, no change on hover.
  - A keyword with `data-party`: just the party's colour (`var(--keyword-colour)`), no underline, no hover change, like a plain party name.
  - No summary box and nothing on a tap: `js/keywords.js`'s hover and tap handlers return at once if `document.body.classList.contains('no-hover-words')`.
  - Write the CSS so it beats the game box's `id`-based keyword rules and the `:hover` rules too.
- It is a player setting (`localStorage`), not part of `Q` or a save.

**Check:** with the temporary `USP` test entry again (then remove it): Options shows Hover words (On). Off: in the prologue, the Library and the game box, `homeland` looks like ordinary text (no colour, underline, hover or box, and nothing on a tap), `USP` shows only its purple, and plain party names are unchanged. Switching it On brings everything back at once. A reload keeps the choice. No console errors.

Stop and let the owner test.

---

## Step 5: check the work

Run the checklist's "The owner's changes (Round 15)" section in `guide/checklist.md`, then tick Round 15 in `CLAUDE.md`.

**Tell the owner in your report:**
- Which Options remain, and that **Event images was kept** (they only mentioned Animations and Background).
- What light-mode CSS you left in `css/game.css` (they can ask for a clean-up).
- That the lighter hover is `80%` mixed with white and marked as a placeholder.
- That **Hover words** switches off every keyword effect (and tapping) but never plain party names.
- Anything that looked wrong that you left alone.
