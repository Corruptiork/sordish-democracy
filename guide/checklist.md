# Checklist before calling the Introduction UI done

- [ ] A fresh load runs black → warning (large text, ending in `PLACEHOLDER TEXT`) → logo → the logo blurs and "Click anywhere to begin" appears. **No music** until that click, and clicks before the prompt do nothing.
- [ ] The click starts the Main Theme; the logo and prompt fade together; `LOADING...` pulses slowly and gently in the bottom right; then the clear map and the menu fade in.
- [ ] With Animations Off, the opening still fades, blurs and pulses as normal; only things after the map appears lose their animations.
- [ ] With Skip intro On, a reload shows the warning, then the blurred map with "Click anywhere to begin". The click starts the Main Theme and the blur fades to the map and menu. There's no logo and no loading screen.
- [ ] The top bar has exactly Save/Load · Options · Achievements · New Game, in a tight centred box.
- [ ] New Game is greyed out and does nothing before Start Game. After Start Game, the top bar hides during the fade and the quote, then comes back with the prologue screen. New Game asks "Are you sure…?": No changes nothing, while Yes returns to the menu (without replaying the opening) and plays the Main Theme from the start.
- [ ] The title is large with no shadow, and the menu box looks like the page boxes.
- [ ] **(Round 4)** With Animations On, the background is the silent looping Merkopa animation, with no visible jump where it loops. With Animations Off, it's the still, including during the opening, and turning it back On fades the animation in. With Background Off, neither shows. The video is paused whenever it's hidden.
- [ ] **(Round 4)** With Skip intro On, the blurred map behind "Click anywhere to begin" is the same background (animation or still) and clears into it with no jump.
- [ ] **(Round 4)** The Sordland map sits between the title and the menu box, the same width as the box, whole and square, in a thin dark frame. It's only on the main menu, it fades out on Start Game and it comes back with New Game.
- [ ] Every button's text turns `#f9dd6f` on hover and a slightly darker gold when pressed, with a clearly visible highlight. Disabled buttons don't react.
- [ ] The Main Theme loops without restarting or pausing through every page and overlay (Options, Save/Load, Achievements, Library and its topics, Credits and its sub-pages, Discord).
- [ ] Only Start Game stops the Main Theme, and only New Game brings it back.
- [ ] Every button works and every Back / Exit / Close goes to the right place.
- [ ] Settings survive a reload, and the first visit is in dark mode.
- [ ] Each feature has a comment naming the base-game file it's based on.
- [ ] No American spelling in visible text or our own names. Search for `color`, `organization`, `center`, `defense`, `favorite`, and check each hit isn't a CSS/JS keyword.
- [ ] No Weimar / German leftovers. Search case-insensitively for `weimar`, `reich`, `spd`, `kpd`, `prussia`, `hindenburg`, `german`.
- [ ] The owner's real name appears nowhere, including in commit authors.
- [ ] It works when `index.html` is opened straight from disk in Chrome and Safari.

## Prologue UI (Round 5)

- [ ] Start Game: **the whole screen fades to black** (background, map, title, menu and top bar) over about 1 s. The Main Theme fades out and the prologue music starts on the same press.
- [ ] After about 3 s of black, the quote types out like the old version: italic grey sans-serif, left-aligned in a block centred on the window, the block never shifting while it types, the last line typing more slowly, then the pale yellow attribution fading in, a hold, and a 2 s fade-out. The top bar stays hidden throughout.
- [ ] The prologue screen fades in straight after, and the top bar fades back in with it.
- [ ] The prologue screen matches `Prologue format.png` side by side at a similar window size, **without the black top strip**:
  - one picture (the placeholder gradient) across the whole window, right to the top edge, showing faintly through the dark centre panel;
  - the panel's thin borders, running to the top edge;
  - the top bar floating at the top centre.
- [ ] The top bar never covers any text: not in a short window (about 600px tall), not with the panel or the timeline scrolled, and not under 900px wide.
- [ ] ~~The header reads 1900 / JUNE 28TH / BIRTH OF THE REFORMIST SPIRIT, then the rule, the owner's text word for word, and the three numbered leader choices in **green**, turning gold only on hover. Nothing looks like the old Godot version's centred prologue header.~~ Replaced in Round 10 (the owner's PDF changed the first scene's text, date and choices).
- [ ] The timeline shows one gold entry, 1900 / Birth of the reformist spirit, with the bigger ring, and the line stops at it. The temporary test entries are gone.
- [ ] ~~Picking a leader by click or by number key sets `Q.spirit_richter`, `Q.spirit_suheil` or `Q.spirit_stahler`. The choices fade away and no buttons are left.~~ Replaced in Round 10: Richter and Suheil now fade to the next scene.
- [ ] The prologue music loops through the quote and the prologue. Music Off silences it and On carries on from the same point; the volume slider works on it, even during the Main Theme's fade.
- [ ] With Animations Off, the screen cuts to black, the whole quote and attribution appear at once after the black, they fade out to black, and it cuts to the prologue. With Background Off or Event images Off, the picture is replaced by the plain colour. Light mode leaves the prologue dark.
- [ ] New Game ("Yes") fades the prologue music out, returns to the menu with the Main Theme from the start, and the next Start Game plays the whole sequence again and shows the leader choice fresh.
- [ ] The Merkopa video is paused while the prologue covers it and plays again after New Game.
- [ ] Under 900px wide, the left column is hidden and the timeline sits under the choices.
- [ ] The quote's lines are the owner's own, pasted in by them: never changed or put back to `PLACEHOLDER TEXT`. Every new file has comments naming what it's based on, and there's no American spelling.

## Denis Stahler video (Round 6)

- [x] Picking Denis Stahler (click or key 3) keeps all three choices on screen, adds 1 to `Q.communist_counter` and sets `Q.spirit_stahler` (clearing the other two leader flags).
- [x] Picks 1 to 5: the prologue music pauses, the video pops up in the middle of the window and plays once, then disappears at once, and the music carries on from where it paused.
- [x] The video isn't in the prologue's format: no backdrop, border, shadow or fades, no header or text, no timeline entry, and the prologue behind it doesn't change.
- [x] The video is about 55% of the window's width, never wider than 960px or taller than about 65% of the window, 16:9, with no controls.
- [x] Each play is louder than the last: 0.683, 0.751, 0.826, 0.909, then 1.0 times the Effects volume. Sound effects Off plays it silently.
- [x] During the video, the choices, number keys and clicks on the video do nothing. Turning Music On doesn't start the music early. New Game stops the video and resets the counter.
- [x] Pick 6: no video, the music keeps playing, and the screen shows 2026 / 2ND DECEMBER / COMMUNIST LARPER with `PLACEHOLDER TEXT` and no buttons. The timeline's current entry is 2026 / Communist Larper.
- [x] Picking Richter or Suheil, even after Denis, still fades the choices away and leaves no buttons.
- [x] With Animations Off, all of the above behaves exactly the same.
- [x] If the video file is missing, picking Denis doesn't get stuck: the music carries on and the choices still work.

## Denis Stahler video (Round 7)

These replace the Round 6 lines on loudness and on the Communist Larper scene.

- [x] Each play is 40% louder than the last: 0.260, 0.364, 0.510, 0.714, then 1.0 times the Effects volume. Sound effects Off still plays it silently.
- [x] Pick 6 shows 2026 / 2ND DECEMBER / COMMUNIST LARPER (from Round 10: 2ND OF DECEMBER), then the owner's two paragraphs word for word (capitals, curly quotes and apostrophes, `~90%`), then two green choices. A short window scrolls the panel without the text going under the top bar. **The timeline doesn't change**: no Communist Larper entry, and the current entry is still 1900 / Birth of the reformist spirit.
- [x] Choice 1, `PLACEHOLDER TEXT` (click or key 1): the choices fade away and no buttons are left.
- [x] Choice 2, "Yes! This is a game about a fictional country, not real life!" (click or key 2), word for word: **no "Are you sure…?" question**. Otherwise it's exactly New Game's "Yes": the prologue music fades out, the menu and the Main Theme come back from the start, and the next Start Game plays the whole sequence again with the video playing five times.
- [x] With Animations Off, the video and the move to Communist Larper behave exactly the same, and the "Yes!" choice behaves exactly like New Game's "Yes".
- [x] New Game from the top bar still asks "Are you sure…?" as before, and still resets the counter.

## Keywords (Round 8)

The owner tested Round 8 and confirmed it works.

- [x] In the leader scene, `homeland` ("Destined to reshape the homeland.") is green with a dotted green underline, and turns gold (underline too) on hover. Its capitals and the full stop after it are unchanged, and there's no tint behind it.
- [x] Any capitals, and whole words only, tested **without touching the scene text**: a temporary keyword `VESSEL` in `js/glossary.js` colours both "vessel"s in the leader scene, still shown in lower case as written; a temporary keyword `eye` colours nothing, because the text only has "eyes". Remove the test keywords afterwards.
- [x] Hovering over it shows the box at once, centred above the word with a small gap, reading `PLACEHOLDER TEXT`: solid dark background, thin `#706a56` border, soft shadow, the game's serif, left-aligned. Moving off the word hides it at once. There's no fade either way.
- [x] Near the top of the panel (scroll it, or use a short window), the box goes below the word instead of under the top bar. It never goes off the left or right of the window.
- [x] The box hides when a choice is picked, the scene changes, the panel scrolls, the window is resized, an overlay opens or New Game is pressed.
- [x] Nothing else is coloured: not the quote screen, the headers, the timeline, the top bar, the menus, Options, Credits or the Discord page.
- [x] The Library uses the same list: a temporary keyword `placeholder` in `js/glossary.js` colours the "PLACEHOLDER" in the Library topics' text (and in the prologue) with no other change. In light mode it uses the light link colour and a white box. Remove the test keyword afterwards.
- ~~A keyword inside a choice: hovering over it shows its box, and clicking it picks the choice.~~ Replaced in Round 9: keywords never go in choices.
- [x] With Animations Off, the colour changes at once and the box still appears at once.
- [x] On a touch screen (or the browser's phone view), tapping `homeland` shows the box and tapping elsewhere hides it.
- [x] The scene text and the quote lines are unchanged in `js/prologue-scenes.js`; keywords come only from code.

## The keyword rule (Round 9)

Test with temporary keywords in `js/glossary.js` only (never change the scene text), and remove them afterwards.

- [x] `homeland` in the leader scene works exactly as before: green with a dotted underline, gold on hover, and the box at once.
- [x] **Only areas of text:** with the temporary keywords `vessel`, `liberals`, `June` and `spirit`, only the two "vessel"s in the leader scene's text are coloured. Not "liberals" in the choice "Frens Richter; The liberals.", not "June" in the date "June 28th", and not "spirit" in the title "Birth of the reformist spirit" or in the timeline.
- [x] **The Library:** with the temporary keyword `government`, "government" is coloured in the Library's opening paragraph, but not in the page title or the button "Sordish system of government". With `placeholder`, the Library topics' "PLACEHOLDER TEXT" is coloured, but not the Credits pages' text.
- [x] **New text gets keywords by itself:** in the browser console, add a paragraph saying "homeland test" inside `.prologue-text`. It's coloured with no other code. A `<button>` saying "homeland" added in the same place isn't coloured. Reload afterwards.
- [x] `js/prologue.js` and `js/intro.js` never call `keywords.apply` any more; they only give areas of text the `text-area` class (and still call `keywords.hide()` as before).
- [x] The scene text and the quote lines in `js/prologue-scenes.js` are unchanged.

## The whole prologue (Round 10)

The owner's prologue is in: see `guide/prologue-scenes.md`. These replace the lines above about what happens after picking Richter or Suheil. The Round 8 and 9 lines that mention `homeland` or `vessel` were true when tested, but the first scene's new text doesn't have those words, so **to test keywords now, add a temporary keyword for a word that is there (for example `Sordland`) and remove it afterwards.** Look at `Q` by typing `Q` in the browser console.

- [ ] The first scene reads 1900 / 28TH OF JUNE / BIRTH OF THE REFORMIST SPIRIT, the PDF's two paragraphs, and the choices "Frens Richter; The Liberals", "Manoly Suheil; The Social Democrats" and "Denis Stahler; The Communists". Denis still plays the video five times, and the sixth pick shows 2026 / 2ND OF DECEMBER / COMMUNIST LARPER, whose first choice ("Fine... I’ll choose…") goes back to the first scene.
- [ ] Between **every** pair of scenes the panel fades out and the next fades in, and the timeline entry changes with it. With Animations Off each is a cut. The picture, the timeline and the Options behave as before.
- [ ] **Text and choices match `PROLOGUE.txt` word for word.** Its typos are already fixed, so you should see `Luderin`, `22nd of May`, `Deyr University of Culture` and `Bludish`, never the PDF's old spellings. No bracket from the PDF is shown anywhere: no `(+1 …)`, no `(If Richter: …)`, no `(Go to …)`, no `Note:` or `Additionally:`. The player never sees a number.
- [ ] **Richter and Suheil see different things:** the degree scene has different paragraphs and different choices for each (the Richter minors; the Suheil universities), and each sees only its own sentences in the societies, Bludish, internship, Republic, coup, rise of the Communist Faction and 1949 scenes. Neither ever sees a blank gap or a double space.
- [ ] **Society branches:** debate leads to The Great Debate, student council to The Economic Question, human rights to The Bludish Problem, and all three then lead to Post-University Internship. In the internship, Richter's first paragraph differs with and without the human rights group, and Suheil's names the degree she took.
- [ ] **Extra pages:** picking "Sheltered persecuted communists" shows the extra page ("You had decided to shelter…") with the same header, then the Civil War; "Turned a blind eye" goes straight to the Civil War. The Civil War's second page shows 1929 / 14TH OF MARCH. **Neither extra page adds a timeline entry**: the Civil War's entry stays 1928.
- [ ] **The Richter pop-up:** in The rise of the Communist Faction, Richter picking option 1 shows the owner's message (with **NOT HAPPENING** in bold) in its own box in the middle, over the panel and under the top bar. Nothing else happens: the scene stays, the choices stay, `Q` doesn't change. The box fades out by itself after about 7 seconds; picking option 1 again restarts that; picking option 2 hides it at once. Suheil picking option 1 works normally (no pop-up). With Animations Off, the box appears and disappears at once.
- [ ] The rise of the Communist Faction shows 1949 / 7TH OF JULY (the owner's date; the PDF gives none), and its timeline entry reads 1949 / The rise of the Communist Faction.
- [ ] The last scene is 1949 / 6TH NOVEMBER / THE ELECTION: its paragraph, **no choices**, its own timeline entry, and the prologue music still playing. A full run has **17 timeline entries** (only one of The Great Debate, The Economic Question and The Bludish Problem).
- [ ] **Worked path A** (Richter; degree 2 Honours in Business; society 1 debate; Great Debate 1; internship 1; Republic 1; coup 1; purge 1 shelter then 1; Civil War 1 then 1; Second Republic 1; Lachaven 1; Izzam 1; 1945 1; congress 1; rise: try 1 (the pop-up) then 2; 1949 1). In `Q`: `economics 2`, `negotiation 0`, `international_relations 1`, `popular_opinion -1`, `communist_tolerance 0`, `cps_relations 5`, `usp_relations -13`, `liberal_dissent 0`, `social_democrat_dissent 0`, `bear_trap_tolerance 1`, `bludish_opinion 1`, `bludish_voters_independents 5`; flags `spirit_richter 1`, `degree_business 1`, `faction_ignored 1`; and `prologue_choices` has an entry for every scene visited (for example `degree: 2`, `societies: 1`, `communist_faction: 2`).
- [ ] **Worked path B** (Suheil; degree 1 Law; society 3 human rights; Bludish Problem 1; internship 1; Republic 1; coup 1; purge 2 blind eye; Civil War 1 then 1; Second Republic 1; Lachaven 1; Izzam 1; 1945 1; congress 1; rise 1; 1949 1). In `Q`: `negotiation 1`, `economics 0`, `international_relations 1`, `popular_opinion 1`, `communist_tolerance 1`, `cps_relations 0`, `usp_relations -8`, `liberal_dissent 0`, `social_democrat_dissent 0`, `bear_trap_tolerance 1`, `bludish_opinion 2`, `bludish_voters_independents 10`; flags `spirit_suheil 1`, `degree_law 1`, `society_human_rights 1`, `faction_cooperated 1`. In 1949, Suheil's paragraph reads the "option 1" version; path A's Richter paragraph is the Richter one.
- [ ] The Economic Question: Richter's first choice adds 1 to `economics`, his second subtracts 10 from `social_democrat_dissent`; Suheil's first subtracts 10 from `liberal_dissent`, her second adds 1 to `economics`.
- [ ] New Game ("Yes") resets every value, flag, `prologue_choices` and the timeline; the next Start Game begins at the first scene again.
- [ ] Keywords still work in the new text (with a temporary keyword), and don't appear in the pop-up, the choices, the titles or the dates.
- [ ] No errors in the console on either path.
