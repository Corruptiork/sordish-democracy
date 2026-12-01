# Round 9: the owner's keyword rule (keywords only in areas of text)

Do the steps in order and **stop after each one** so the owner can test.

Spec: `guide/keywords.md`, the section "Where keywords go (the owner's rule, from Round 9)", plus ground rule 10 in `CLAUDE.md`.

The owner's rule: **keywords only go in areas of text.** Never in a button or choice, and never in a title. The date and the date description (the prologue's "June 28th" and "Birth of the reformist spirit") count as titles.

**Never touch the owner's quote lines in `PROLOGUE_QUOTE`** (`js/prologue-scenes.js`), and don't change any scene text.

---

## Step 1: the rule in the code

**`js/keywords.js`:**
- Near the top, one selector for what never gets keywords, with a comment naming the owner's rule: links, buttons, form controls, headings `h1`–`h6`, `[role="button"]` and `[data-no-keywords]`.
- `apply` only colours text that is **inside a `.text-area`** and **not inside anything that matches that selector**. It still skips text already inside a keyword.
- Make it automatic: one `MutationObserver` on the whole page, started once when the file loads. It runs `apply` on every `.text-area` whose content is added or changed (the element itself, any `.text-area` inside added nodes, or the `.text-area` around a changed node). Pause it while `apply` adds its spans (disconnect, apply, `takeRecords()`, reconnect), so it doesn't react to its own changes.
- Keep `window.keywords.apply` and `window.keywords.hide` as they are, for the console and later use.
- Touch screens: remove the special case for a keyword inside a choice, since keywords can't be there now. Tapping a keyword shows its box; tapping elsewhere or the same word again hides it.

**`js/prologue.js`:**
- Remove both `window.keywords.apply(...)` calls (the scene text and the choices).
- Give the scene text's container both classes: `prologue-text text-area`. The header (year, date, title), the timeline and the choices get nothing.
- Keep every `window.keywords.hide()` call.

**`js/intro.js`:**
- Remove the `window.keywords.apply(p)` call.
- Add `textArea: true` to the Library's pages in `PAGES`: `library` and every `library_…` page. In `goToPage`, the paragraphs of a page with `textArea: true` get the class `text-area` (use `classList.add`, so other classes stay). No other page gets it.
- Keep every `window.keywords.hide()` call.

**`css/game.css`:** remove the `.prologue-choices a .keyword` rules, since keywords can't be in choices now. Nothing else changes.

To test: `homeland` in the leader scene works exactly as before. A temporary keyword `liberals` in `js/glossary.js` doesn't colour the choice "Frens Richter; The liberals." Remove it afterwards.

Stop and let the owner test.

## Step 2: checks

Go through the **The keyword rule (Round 9)** lines in `guide/checklist.md`, then tick Round 9 in `CLAUDE.md` and stop.
