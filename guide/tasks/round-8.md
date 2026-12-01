# Round 8: keywords with hover summaries (GtS style)

Do the steps in order and **stop after each one** so the owner can test.

Spec: `guide/keywords.md` (all of it). It's a new file.

**Never touch the owner's quote lines in `PROLOGUE_QUOTE`** (`js/prologue-scenes.js`), and don't change any scene text: keywords are found by code, never by editing the text.

---

## Step 1: the list and the coloured words

- **`js/glossary.js`** (new): the `window.GLOSSARY` list from the spec, word for word, with the owner's test keyword `homeland` and `PLACEHOLDER TEXT` as its summary.
- **`js/keywords.js`** (new): the one function that finds keywords in a piece of text on screen and turns them into keyword `<span>`s. Follow "Finding the words": any capitals, whole words only (with accents working), longer matches first, every mention, no `innerHTML` with the game's text.
- Load both in `index.html` before the files that use them.
- Run the function on the prologue scene text and choices (`js/prologue.js`) and on the Library topic pages' paragraphs (`js/intro.js`), and **nowhere else** (see the spec's "Where it never runs").
- **CSS** (`css/game.css`): the keyword look from "How a keyword looks": green, gold on hover, dotted underline, no tint, light-mode colours, a keyword's own `colour` / `hoverColour` when it has one, and the transition rule.
- To test: the leader scene's "Destined to reshape the **homeland**." shows `homeland` in green with a dotted underline, gold on hover. Nothing else in the prologue changes.

Stop and let the owner test.

## Step 2: the summary box

- One shared box, built once, from "The summary box (copies GtS)": when it shows and hides, where it goes (above, or below if there's no room, never off the sides), its size, padding, text and colours, with the prologue always using the dark colours.
- Then "Choices" and "Phones and touch screens".
- Hovering over `homeland` shows a box saying `PLACEHOLDER TEXT` just above the word.

Stop and let the owner test.

## Step 3: checks

Go through the **Keywords (Round 8)** lines in `guide/checklist.md`, then tick Round 8 in `CLAUDE.md` and stop.
