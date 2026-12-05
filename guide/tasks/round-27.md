# Round 27: the Polls tab

Needs Round 26. Open only this file, `js/panel.js` and `js/state.js` (and `guide/side-panel.md` for the tidy-up). Based on base game: `source/scenes/status.scene.dry` (`@polls`). The layout is the owner's picture of DSD's Polls tab, in our dark panel with our colours. Everything below describes it, so you don't need to open any picture.

## The owner's words

"Based off that image order the parties as I told you except the PFJP is first, do 33% as a placeholder value for now. Have Support for the Republic, Have Support for Reform, Have Support for Nationalism. Detailed results from each Demographic: literally the same thing as the image shows, order it as I have instructed but keep the PFJP first in all of them."

## What the tab shows, top to bottom

1. Big heading: `Projected election results` (`heading()`).
2. `(if the election were to be held now):`
3. One line per party: `PFJP: 33%`, the abbreviation bold and in its colour. In 1949: **PFJP, WPB, USP, NFP, IND**.
4. `Support for the Republic: 33%`
5. `Support for Reform: 33%`, with `Reform` bold in the PFJP's colour.
6. `Support for Nationalism: 33%`, with `Nationalism` bold in the NFP's colour.
7. Smaller heading (`h4.panel-subheading`): `Detailed results for each demographic`
8. One paragraph per demographic, in `Q.classes` order (Rural, Blue Collar, White Collar, Business Owners, Retired, Bluds):
   `Rural: PFJP: 33%, WPB: 33%, USP: 33%, NFP: 33%, IND: 33%`
   The party names are coloured, not bold (they still get the panel's usual outline).

Every number is beige (rule 14).

## How I read the owner (say so in your report)

- **The order** is the one they gave for the Politics tab's lists (left of politics to the right), with the PFJP moved to the front and IND last, where the picture has "Others".
- **Only formed parties** are listed. A party that forms later appears in its place by itself.
- **All the figures** are 33, the support lines too.
- **`Reform` and `Nationalism`** are coloured because the picture colours its two like that.
- **The demographic lines' party names** are coloured (rule 12), although the picture has them plain.

## Step 1

`js/state.js`, in `startingState()`:

```js
// The Polls tab (Round 27). The owner: "do 33% as a placeholder value for now".
poll_placeholder: 33,      // PLACEHOLDER: every party and demographic figure
support_republic: 33,      // PLACEHOLDER
support_reform: 33,        // PLACEHOLDER
support_nationalism: 33,   // PLACEHOLDER
```

`js/panel.js`: add the following and set `polls: drawPolls` in `DRAW`.

```js
var DEMOGRAPHICS = { rural: 'Rural', blue_collar: 'Blue Collar', white_collar: 'White Collar',
  business_owners: 'Business Owners', retired: 'Retired', bluds: 'Bluds' };

// Left of politics to the right, with the player's party first and IND last.
function pollOrder() {
  var rest = politicsOrder().filter(function(p) {
    return isFormed(p) && p !== PLAYER_PARTY && p !== 'ind';
  });
  return [PLAYER_PARTY].concat(rest, isFormed('ind') ? ['ind'] : []);
}
```

`drawPolls(body)` uses `heading`, `line`, `partySpan` and `value` as the other tabs do. **Don't call `runElectionAlgorithm()`**: a later round makes the polls real. No pop-up words here.

## Check

- The Polls tab reads exactly as above, with five party lines and six demographic paragraphs.
- Console: `Q.poll_placeholder = 40; panel.update()` changes every party figure and no support line.
- Console: `Q.parties.push('cps'); panel.update()` puts CPS between WPB and USP in every list. Reload afterwards.
- No sideways scrolling at 1280 px and 1440 px wide; the panel scrolls down to the last paragraph.
- The 1949 results table is unchanged.

## Tidy up

Add "The Polls tab (Round 27)" to `guide/side-panel.md`, and correct any line there or in `guide/checklist.md` that says Polls is empty or has no title. Tick Round 27.
