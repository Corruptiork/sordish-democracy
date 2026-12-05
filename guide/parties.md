# Parties: names and colours (the owner's rule, Round 13)

The owner gave each party a colour and a full name, and made one rule **"super important"**:

> Whenever the abbreviation of a party, or its full name, is mentioned in any text except for titles and options, it is coloured in that party's colour.

## The parties

| `Q.parties` id | Abbreviation | Full name (the owner's spelling) | Colour |
|---|---|---|---|
| `nfp` | NFP | National Front Party | `#73451f` |
| `usp` | USP | United Sordland Party | `#4f2845` |
| `pfjp` | PFJP | People's Freedom and Justice Party | `#3db8f0` |
| `cps` | CPS | Communist Party of Sordland | `#a32635` |
| `wpb` | WPB | Worker's Party of Bludia | `#bf9200` |
| `bfp` | BFP | Bludish Freedom Party (the owner's pop-up word) | `#e5b023` |
| `swfp` | SWFP | **not given** | `#eb7e35` |
| `slp` | SLP | **not given** | `#1c5772` |
| `zvp` | ZVP | **not given** | `#e471c6` |
| `nsdaaap` | NSDAAAP | **not given** | `#7d7d7d` |
| `ind` | IND | Independents | **`#d4d4d4`** (the owner, Round 20: "colour for IND is d4d4d4"): used for the seats, the table's colour boxes and the `IND` abbreviation **in the side panel only**. **Don't colour the `IND:` label in the results table** (`#d4d4d4` is nearly invisible on parchment). **Since Round 30 the plural word "Independents" (any capitals) is coloured**: its own entry `{ id: 'independents', words: ['Independents'] }` in `js/parties.js`, IND's grey with a dark `#4a4a4a` outline (PLACEHOLDER) so it reads on parchment; in the side panel it takes IND's panel outline |

- **CPS doesn't exist yet** (it forms later in the game). Give it its colour and its names now, so it is coloured the moment it is mentioned. Nothing uses it in Round 13.
- **Round 17 adds five more parties that don't exist yet** (the owner, for the side panel, `guide/side-panel.md`): **BFP** (banned), **SWFP**, **SLP**, **ZVP** and **NSDAAAP**, with the colours above (the owner wrote them without the `#`). Like CPS they aren't in `Q.parties`; they are coloured the moment they are mentioned. **The owner gave only the abbreviations** for SWFP, SLP, ZVP and NSDAAAP, so the only word in `js/parties.js` for those is the abbreviation (`// PLACEHOLDER: the full name hasn't been given`); don't invent full names. BFP's full name is the owner's pop-up word `Bludish Freedom Party`, which is also a keyword: as with the other party names in the glossary, it **keeps the party's colour** (`#e5b023`, a little lighter on hover).
- Use the colours **exactly as given**. Don't lighten, darken or "fix" them (see "Contrast" below: that's the owner's call).
- **The owner's spelling is kept as written**, including "Worker's" (with the apostrophe before the s). Don't "correct" it. If the owner changes a name, only the list below changes.

## Where the rule applies

**"Text" means the same places as keywords** (`guide/keywords.md`): every area of text (`.text-area`: the prologue's paragraphs, the Library's paragraphs, the game's event and results paragraphs), **plus the party names in the results table**, which the code writes itself.

**"Titles and options" means the same places keywords never go:** headings and titles, dates and date descriptions, the timeline, and every button and choice (the prologue's choices, the menu, the top bar, the Skip Prologue popup's options, the event box's button). A party name in any of those stays in the normal colour.

**One more place with plain text: the keyword summary box** (`guide/keywords.md`, "Nothing inside a summary box is a keyword"). Text in the box is plain, so a party name in a summary is **not** coloured. The owner hasn't asked for colour there; tell them, and let them decide.

**The side panel (Round 17, `guide/side-panel.md`)** is one more place with text: its party names are coloured by its own code (`<span class="party-name pfjp">`), **except in its headings**, which are titles. `IND` is coloured `#d4d4d4` there (Round 20). **One exception, the owner's (Round 18): the `PFJP` in the heading `Internal factions of the PFJP` is coloured** (no other panel heading has a party name).

So: the prologue's paragraphs that say "USP", "PFJP", "United Sordland Party" or "People’s Freedom and Justice Party" now show them in colour; the same words in a choice's text or in a title don't.

## How to build it (reuse the keyword code, don't write a second finder)

1. **`js/parties.js`** (new, with its `<script>` tag before `js/keywords.js`): one list, written once, like `js/glossary.js`:

   ```js
   // Parties: the names that are coloured wherever they appear in text.
   // guide/parties.md has the owner's rule. The colours are in css/game.css (--party-*).
   //   id:    the id in Q.parties
   //   words: the abbreviation and the full name (any capitals match)
   window.PARTIES = [
     { id: 'nfp',  words: ['NFP',  'National Front Party'] },
     { id: 'usp',  words: ['USP',  'United Sordland Party'] },
     { id: 'pfjp', words: ['PFJP', "People's Freedom and Justice Party"] },
     { id: 'cps',  words: ['CPS',  'Communist Party of Sordland'] },
     { id: 'wpb',  words: ['WPB',  "Worker's Party of Bludia"] },
     // Round 17 (the side panel): parties that don't exist yet.
     { id: 'bfp',     words: ['BFP', 'Bludish Freedom Party'] },
     { id: 'swfp',    words: ['SWFP'] },      // PLACEHOLDER: the full name hasn't been given
     { id: 'slp',     words: ['SLP'] },       // PLACEHOLDER: the full name hasn't been given
     { id: 'zvp',     words: ['ZVP'] },       // PLACEHOLDER: the full name hasn't been given
     { id: 'nsdaaap', words: ['NSDAAAP'] }    // PLACEHOLDER: the full name hasn't been given
   ];
   ```
   The apostrophe in a name matches **either** `'` or `’` (the prologue uses the curly one). `ind` isn't in the list.

2. **`js/keywords.js`** builds its one matcher from the glossary **and** this list, so the rules are the same ones: any capitals match and the text is shown as written, whole words only (`PFJP’s` colours `PFJP`, not the `’s`), longer matches first, every mention, no `innerHTML`, only inside `.text-area` and never inside links, buttons, headings or `data-no-keywords`. A party match becomes `<span class="party-name pfjp">` (the id as a class). If a keyword and a party name could match the same text, the longer match wins; if they match **exactly the same text**, the glossary's keyword wins and keeps the party's colour (see 3).
3. **A party name is not a keyword.** It has **no summary box, no dotted underline and no hover change**: it is just the party's colour. The keyword code's hover and tap handling must ignore `.party-name`. **The exception (the owner's, Round 15):** a party name the owner puts in `js/glossary.js` *is* a keyword (dotted underline and summary box) but **keeps the party's colour**, and goes a slightly lighter version of it on hover. See `guide/keywords.md`, "Keywords that are already coloured".
4. **The results table** (Round 13 Step 3) writes the party's abbreviation as `<span class="party-name pfjp">` itself, as the table is built (the table isn't an area of text).

## The colours live in one place (`css/game.css`)

Replace the borrowed placeholders from Round 11 and add CPS (and, in Round 17, the five new parties):

```css
:root {
  --party-nfp:  #73451f;
  --party-usp:  #4f2845;
  --party-pfjp: #3db8f0;
  --party-cps:  #a32635;
  --party-wpb:  #bf9200;
  --party-bfp:     #e5b023;   /* Round 17 */
  --party-swfp:    #eb7e35;
  --party-slp:     #1c5772;
  --party-zvp:     #e471c6;
  --party-nsdaaap: #7d7d7d;
  --party-ind:  #d4d4d4;   /* the owner, Round 20 */
}
.party-name.nfp  { color: var(--party-nfp); }
/* …and the same for usp, pfjp, cps, wpb, bfp, swfp, slp, zvp and nsdaaap. Nothing else about the text changes: same weight, size, no underline. */
```

The same variables colour the hemicycle's seats (`.seat.pfjp { fill: var(--party-pfjp); }` and so on) and the table's colour boxes (`.box.pfjp`), so a party looks the same everywhere. Round 17 adds a `.seat.<id>` and a `.box.<id>` rule for each of the five new parties too (nothing draws them yet).

## Contrast (tell the owner; don't change the colours yourself)

Measured as contrast ratios (1 is invisible, about 4.5 is comfortable to read):

| Party | on the dark prologue panel (`#1d2021`) | on the game box's parchment (`#d1c5a8`) |
|---|---|---|
| NFP `#73451f` | 2.0: hard to read | 4.7: fine |
| USP `#4f2845` | **1.3: nearly invisible** | 7.0: fine |
| PFJP `#3db8f0` | 7.3: fine | **1.3: nearly invisible** |
| CPS `#a32635` | 2.2: hard to read | 4.2: fine |
| WPB `#bf9200` | 5.7: fine | 1.7: hard to read |
| BFP `#e5b023` (Round 17) | 8.2: fine | **1.2: nearly invisible** |
| SWFP `#eb7e35` | 5.9: fine | 1.6: hard to read |
| SLP `#1c5772` | 2.1: hard to read | 4.6: fine |
| ZVP `#e471c6` | 5.8: fine | 1.6: hard to read |
| NSDAAAP `#7d7d7d` | 4.0: fine | 2.4: hard to read |
| IND `#d4d4d4` (Round 20) | 11: fine | **1.2: nearly invisible** |

The prologue's paragraphs mention USP a lot and the prologue is dark, so USP will be hard to read there; PFJP and WPB will be hard to read in the parchment box (the Round 17 side panel was parchment too; **Round 18 made it dark like the prologue's panel**, where the background is even darker than `#1d2021`, so USP is about 1.6 (nearly invisible), NFP about 2.5, CPS about 2.8 and SLP about 2.5 (hard to read), and the other six are fine). The owner's rule comes first, so the colours are as given. **Round 18: the owner's answer for the side panel is a white outline** around USP, NFP, CPS and SLP (`guide/side-panel.md`, "The look of the panel"), in the panel only; USP in the prologue and the other places is unchanged until the owner asks. A different shade for dark or light backgrounds is still one CSS rule per background if they ever want that.

**Round 20:** the owner asked for the white outline in the panel to be "much smaller", so it is `0.5px` now (it was `1px`; one variable, `--panel-outline-width`). IND's colour is the owner's (`#d4d4d4`): fine on the dark panel and the hemicycle, so it is used there, and left off the `IND:` label on parchment.

**Round 21:** the owner asked for the parties with the white outline (USP, NFP, CPS, SLP) to be bolder so the letters are easier to see. They were already bold, so in the panel only they also get a same-colour stroke (`--panel-bold-stroke`, `0.5px`, never above `0.7px`); the white line stays `0.5px`. No colour changes. See `guide/side-panel.md`, "The GNA composition's title, the heavier parties and the dotted lines".

**Round 23:** the outline is **no longer white** but a lighter shade of each party's own colour (the owner: "a lighter version of the party's colour as the stroke"), PLACEHOLDER shades: NFP `#d89e6e`, USP `#c185b2`, CPS `#dc6a78`, SLP `#6cb8db` (`--party-outline-*` on `#side-panel`). Where older text or checklist lines say "white outline", this replaces them.

**After Round 25 (the owner: "Do the outline for all parties honestly, include IND"):** every party name in the side panel now has the outline and the heavier letters, not just USP, NFP, CPS and SLP. The new shades (PLACEHOLDER: halfway between the party's colour and white) are PFJP `#9edbf8`, WPB `#ffd960`, BFP `#f2d891`, SWFP `#f5be9a`, ZVP `#f2b8e2`, NSDAAAP `#bebebe`, IND `#eaeaea`; the four from Round 23 are unchanged. One rule, `#side-panel .party-name`. Still panel only.

**Then (the owner: "For PFJP, IND, and ZVP make the outline darker than lighter so its easier to see"):** those three outlines are a darker shade instead (PLACEHOLDER: halfway between the party's colour and black): PFJP `#1f5c78`, ZVP `#723963`, IND `#6a6a6a`. The others keep their lighter shades.

## Options

No setting changes the party colours (the game is always dark since Round 15, and the colours are the same everywhere). **Hover words** (Options, Round 15) doesn't hide a plain party name either: only a party name the owner puts in the glossary is affected, and with Hover words Off it shows just the party's colour, like any other party name.
