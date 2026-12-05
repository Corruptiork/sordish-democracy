# Round 26: Defence tab changes

Needs Round 25. One step. Open only this file, `js/panel.js` (the helpers and the Defence section) and the side panel's rules in `css/game.css`.

## The owner's words

"remove Additional information is located in the "Military" part of the Situations tab. Change Sordish Armed Forces, its loyalty, plus the state police, its loyalty and the secret police and anti corruption police, change it all to a shade of gray, do the same thing with the outline for everything else that was done."

## How I read it (say so in your report, so they can correct it)

- **Only the names turn grey**, as with the paramilitaries, where only the group's name is coloured. The other words stay green and the values beige.
- **"The same thing with the outline":** the grey names are bold, heavier and outlined in a lighter grey, like the party names.

## Step 1

1. In `drawDefence()`, delete the note (the `el('br')` and the `.panel-small-print` span), so the line is just `Sordish Armed Forces: 200.0 thousand troops.` Delete the `.panel-small-print` CSS rule if nothing else uses it.
2. Add a helper beside `partySpan`: `function forceName(words) { return el('b', 'party-name forces', words); }` and use it for the name at the start of these six lines (everything after the name stays as it is):

| Line starts | Grey part |
|---|---|
| `Sordish Armed Forces:` | `Sordish Armed Forces` |
| `Sordish Armed Forces Loyalty:` | `Sordish Armed Forces` |
| `State Police:` | `State Police` |
| `State Police loyalty:` | `State Police` |
| `Secret State Police:` | `Secret State Police` |
| `Anti-Corruption Police:` | `Anti-Corruption Police` |

3. CSS, beside the other outline shades. The existing `#side-panel .party-name` rule then gives the outline and the heavier letters by itself:

```css
#side-panel {
  --forces-colour: #a6a6a6;          /* PLACEHOLDER: the owner: "a shade of gray" */
  --party-outline-forces: #d3d3d3;   /* PLACEHOLDER: halfway to white, like the lighter outlines */
}
#side-body .party-name.forces { color: var(--forces-colour); }
#side-panel .party-name.forces { --party-outline-colour: var(--party-outline-forces); }
```

## Check

The Defence tab has no note; those six lines start with a grey, outlined name; the paramilitaries look as before; the "This has not been unlocked" covers still sit over the Republican Youth Federation and the two police.

## Tidy up

In `guide/side-panel.md` "The Defence tab", take the note out and add one line about the grey names. Remove any line about the note from `guide/checklist.md`. Tick Round 26.
