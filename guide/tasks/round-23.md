# Round 23: a lighter outline in each party's own colour

The white outline around USP, NFP, CPS and SLP in the side panel becomes **a lighter shade of each party's own colour**. CSS only. Nothing else.

**Needs Round 22** (built and ticked: don't start before). **This file is the whole spec: don't open other guide files to build it.** **Code to read:** the side-panel part of `css/game.css`.

## The owner's words

> "some party abbreviations have a white stroke surrounding them. honestly this is a bit ugly and I dont want to change the colour of the UI, is it possible for you to swap the colour for a lighter version of the party's colour as the stroke?"

## How I read the owner (say so in your report, so they can correct it)

1. **Which parties:** the four with the white outline, USP, NFP, CPS and SLP, everywhere in the side panel. No other party gets an outline.
2. **Only the outline's colour changes.** Its width, the heavier letters (Round 21), the parties' own colours and the panel's colours stay as they are.
3. **"A lighter version":** the same hue and saturation at a higher lightness (64%). The shades are PLACEHOLDER. The owner was shown three sets and can pick another:

| Party | Own colour | A, richer | **B, middle (use this)** | C, paler |
|---|---|---|---|---|
| NFP | `#73451f` | `#cb7e3e` | **`#d89e6e`** | `#e5be9f` |
| USP | `#4f2845` | `#ad5c98` | **`#c185b2`** | `#d6aecc` |
| CPS | `#a32635` | `#d1384b` | **`#dc6a78`** | `#e89ca5` |
| SLP | `#1c5772` | `#3aa0cf` | **`#6cb8db`** | `#9dd0e7` |

4. **Hover and dimmed lines:** on hover the letters still go yellow and the outline stays the party's lighter shade (as the white one does now). Lines in the "not formed" dropboxes are still dimmed, outline included.

## Step 1: the change

In `css/game.css`:

1. Add the four shades and give each party its own:

```css
#side-panel {
  /* Round 23: the outline is a lighter shade of each party's own colour. PLACEHOLDER shades. */
  --party-outline-nfp: #d89e6e;
  --party-outline-usp: #c185b2;
  --party-outline-cps: #dc6a78;
  --party-outline-slp: #6cb8db;
}
#side-panel .party-name.nfp { --party-outline-colour: var(--party-outline-nfp); }
#side-panel .party-name.usp { --party-outline-colour: var(--party-outline-usp); }
#side-panel .party-name.cps { --party-outline-colour: var(--party-outline-cps); }
#side-panel .party-name.slp { --party-outline-colour: var(--party-outline-slp); }
```

2. In the existing eight-part `text-shadow` rule for those four, replace every `#fff` with `var(--party-outline-colour)`. Change nothing else in the rule.
3. Update the comments that call it a white outline or white line.
4. If Round 21 made the four dotted underlines white (`text-decoration-color: #fff`), make them `var(--party-outline-colour)` instead. If they are `currentColor`, leave them.

**Check** (Chrome, Skip Prologue; Main and Politics tabs, every dropbox open, 100% and 200% zoom):
- No white is left around any party name. NFP's outline computes to `rgb(216, 158, 110)`, USP's `rgb(193, 133, 178)`, CPS's `rgb(220, 106, 120)`, SLP's `rgb(108, 184, 219)` (CPS and SLP are in the dropboxes).
- The four are still easy to read, and their fill colours are unchanged.
- The dotted underlines on NFP and USP can still be seen. If they can't, use `var(--party-outline-colour)` for them and say so.
- Other parties have no outline; nothing outside the panel has changed; clicking, hover and the dropboxes work; no console errors.

**Stop here** and tell the owner to look at the panel.

## Step 2: tidy up and tick

1. Tick Round 23 in `CLAUDE.md` (edit only that line).
2. In `guide/side-panel.md` ("The look of the panel") and `guide/parties.md` (the Contrast section), add one line each: from Round 23 the outline is not white but the lighter shades above (list the ones used). Where older text or checklist lines say "white outline", this replaces them.
3. **Tell the owner** (short, in plain words): what changed, the four shades used and the other two sets they can choose, how you read them (the four points), and that **no Option changes the outline**.
