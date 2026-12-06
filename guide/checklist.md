# Checklist before calling the Introduction UI done

> **Round 15 removed the Animations, Background and Colour scheme options** (`guide/tasks/round-15.md`). The game is now always dark, always animated and always shows its backgrounds. Wherever this file talks about those settings being Off, or about Light mode, ignore it. (The Merkopa still stays only as the fallback while the video loads or if it can't play.) Event images, Skip intro, Music and Sound effects are unchanged.

- [ ] A fresh load runs black → warning (large text, ending in `PLACEHOLDER TEXT`) → logo → the logo blurs and "Click anywhere to begin" appears. **No music** until that click, and clicks before the prompt do nothing.
- [ ] The click starts the Main Theme; the logo and prompt fade together; `LOADING...` pulses slowly and gently in the bottom right; then the clear map and the menu fade in.
- [ ] With Animations Off, the opening still fades, blurs and pulses as normal; only things after the map appears lose their animations.
- [ ] With Skip intro On, a reload shows the warning, then the blurred map with "Click anywhere to begin". The click starts the Main Theme and the blur fades to the map and menu. There's no logo and no loading screen.
- [ ] The top bar has exactly Save/Load · Options · Achievements · New Game, in a tight centred box. (Round 12 adds a temporary **Skip Prologue** link at the end, shown only while the prologue is on screen.)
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
- [ ] The rise of the Communist Faction shows 1949 / 7TH OF JULY (the owner's date; the PDF has it from Round 16), and its timeline entry reads 1949 / The rise of the Communist Faction.
- [ ] The last scene is 1949 / 6TH NOVEMBER / THE ELECTION: its paragraph, its own timeline entry, and the prologue music still playing. (Round 11 adds one choice to it, "The moment of truth…": see the Round 11 section.) A full run has **17 timeline entries** (only one of The Great Debate, The Economic Question and The Bludish Problem).
- [ ] **Worked path A** (Richter; degree 2 A honours in Business; society 1 debate; Great Debate 1; internship 1; Republic 1; coup 1; purge 1 shelter then 1; Civil War 1 then 1; Second Republic 1; Lachaven 1; Izzam 1; 1945 1; congress 1; rise: try 1 (the pop-up) then 2; 1949 1). In `Q`: `economics 2`, `negotiation 0`, `international_relations 1`, `popular_opinion -1`, `communist_tolerance 0`, `cps_relations 5`, `usp_relations -13`, `liberal_dissent 0`, `social_democrat_dissent 0`, `bear_trap_tolerance 1`, `wpb_relations 5`; flags `spirit_richter 1`, `degree_business 1`, `faction_ignored 1`; and `prologue_choices` has an entry for every scene visited (for example `degree: 2`, `societies: 1`, `communist_faction: 2`).
- [ ] **Worked path B** (Suheil; degree 1 Law; society 3 human rights; Bludish Problem 1; internship 1; Republic 1; coup 1; purge 2 blind eye; Civil War 1 then 1; Second Republic 1; Lachaven 1; Izzam 1; 1945 1; congress 1; rise 1; 1949 1). In `Q`: `negotiation 1`, `economics 0`, `international_relations 1`, `popular_opinion 1`, `communist_tolerance 1`, `cps_relations 0`, `usp_relations -8`, `liberal_dissent 0`, `social_democrat_dissent 0`, `bear_trap_tolerance 1`, `wpb_relations 10`; flags `spirit_suheil 1`, `degree_law 1`, `society_human_rights 1`, `faction_cooperated 1`. In 1949, Suheil's paragraph reads the "option 1" version; path A's Richter paragraph is the Richter one.
- [ ] The Economic Question: Richter's first choice adds 1 to `economics`, his second subtracts 10 from `social_democrat_dissent`; Suheil's first subtracts 10 from `liberal_dissent`, her second adds 1 to `economics`.
- [ ] New Game ("Yes") resets every value, flag, `prologue_choices` and the timeline; the next Start Game begins at the first scene again.
- [ ] Keywords still work in the new text (with a temporary keyword), and don't appear in the pop-up, the choices, the titles or the dates.
- [ ] No errors in the console on either path.

## The first election (Round 11)

Steps 1 to 4. Look at `Q` by typing `Q` in the browser console.

- [ ] **The data:** `Q` starts with the date 1949 / 11, the six group sizes (21, 34, 16, 6, 14, 9, adding to 100), the 30 grid numbers from `guide/elections.md` (one decimal place, Round 32), `seats_total 250`, `seats_for_majority 126`, `electoral_threshold 10`, `ind_seat_weight 0.1`, `use_decimals true` and `fixed_seats_1949` (`{ nfp: 2 }`, Round 32).
- [ ] **The 1949 election:** whatever the prologue picks (Round 32), `runElection1949()` gives votes NFP 9.2, USP 30.2, PFJP 32.3, WPB 5.8, IND 22.5 (adding to 100) and seats NFP 2, USP 116, PFJP 124, WPB 0, IND 8 (adding to 250). Seat shares (`_r`) are 0.8, 46.4, 49.6, 0 and 3.2. `Q.largest_party` is `pfjp`. The PFJP never reaches `seats_for_majority` (126) in 1949: always a minority.
- [ ] **JSON-safe:** `JSON.stringify(Q)` works and parsing it back gives the same numbers. `Q.election_records` holds plain numbers (`year`, `month`, `votes`, `seats`), no `Date`.
- [ ] **The unscripted rules** (1949 uses `allocateSeats(248)` for the seats after the NFP's two, Round 32): `allocateSeats(250)` gives PFJP 125, USP 117, IND 8, NFP 0, WPB 0. `allocateSeats(248)` gives PFJP 124, USP 116, IND 8.
- [ ] **Nothing else interferes:** changing a grid number (and running `runElectionAlgorithm()`) changes the votes; changing a prologue value (for example `Q.popular_opinion`) doesn't. Put them back afterwards.
- [ ] **The last prologue choice:** the final scene ("The election") has one choice, "The moment of truth…" (click or key 1). Picking it fades the screen to black (with Animations Off it cuts) and shows the election event box (until Step 3, the black stub). **It must do this: a last button that does nothing when pressed is a failure.** The prologue music keeps playing, and Save is still greyed.
- [ ] **The event box:** a box in the same style as the menu's, with the heading THE 1949 ELECTION, one paragraph, and one button, `May we do our best...` (click or key 1; pressing twice does nothing). **No small print, no picture, no side panel.** `Q.game_screen` is `'election_event'` and `Q.in_election` is `1` while it shows. *(Round 13 changes the box's look: see its section at the end.)*
- [ ] **The results:** pressing the button removes it, and the heading THE 1949 ELECTION and its paragraph stay at the top. Under them: the sub-heading ELECTION RESULTS, a hemicycle of **250 seats** (124 / 116 / 2 / 0 / 8 for PFJP / USP / NFP / WPB / IND since Round 32; no WPB seat is drawn) and a table `Party | Vote share | % Change | GNA Seats | % Change` with the rows PFJP · 124, USP · 116, NFP · 2, WPB · 0, IND · 8 (the vote shares are in Round 14's section). The PFJP row is bold. Both change columns show `–`. Each seat colour matches its party's box. **The hemicycle's entrance animation plays** (the seats grow out from the centre); with Animations Off it appears at once. `Q.game_screen` is `'election_results'` and `Q.election_records.length` is `1`. *(Round 13 changes the table's format and the box's look: see its section at the end.)*
- [ ] ~~**No way out of the results:**~~ **Replaced in Round 30:** one choice now sits under the table (see `guide/elections.md` → After the 1949 results). The old line was: no button, no choice list, no coalitions, nothing about the Prussian Landtag. Only the top bar's links work (New Game and so on).
- [ ] **New Game from the event box and from the results screen** asks "Are you sure…?"; "Yes" resets everything (the election values too) and returns to the menu with the Main Theme from the start. The next Start Game plays the whole sequence again.
- [ ] The rest of the prologue is unchanged (same text, same 17 timeline entries on a full run).
- [ ] No Weimar names (`reichstag`, `spd`, `kpd`…) and no American spelling in the new files.

## Skip the prologue (Round 12)

The owner's temporary button. Look at `Q` by typing `Q` in the browser console.

- [ ] **The button:** a link `Skip Prologue` is the last one in the top bar, **only** while the prologue screen is showing. It isn't there in the opening, on the menu, during the quote or after the game has begun. It looks like the other links (gold on hover) and the others don't move or change.
- [ ] **It goes with the prologue:** when the last prologue button (or a skip) ends the prologue, the link fades out with the fade to black (with Animations Off it's gone at once), and the top bar then has just Save/Load · Options · Achievements · New Game, as it does at the start of the game. New Game from the prologue also removes it.
- [ ] **The popup** opens over the prologue in its own box, in the Options box's style. At first it shows only the leader group: **Frens Richter; The Liberals** and **Manoly Suheil; The Social Democrats** (no Denis Stahler). The confirm button is greyed out. Picking a leader shows the next group (Degree Specialisation at University) with that leader's three degrees. Each group has a year and title and its options as radio buttons. **No numbers anywhere.**
- [ ] **Only meaningful scenes are shown:** with Richter or Suheil the groups, in order, are Degree Specialisation, University Societies, then (depending on the society) The Great Debate, or The Economic Question, or nothing (human rights group), then The Communist Purge, The Second Republic, The Izzam incident and The rise of the Communist Faction. **Not shown:** Post-University Internship, Birth of the Republic, Luderin's Coup, The Civil War, The Lachaven Congress, the 1945 election, the USP Congress, the 1949 election, The election, the Bludish Problem and the "You had decided to shelter…" page.
- [ ] **One option per scene:** picking another option in a group replaces the first; you can't have two.
- [ ] **The sneaky switch is rejected:** pick Suheil, her degree, and so on down to "Reach out to him and cooperate on some manners", then change the leader to Richter. Every group after the leader is rebuilt with Richter's choices and comes back unanswered (Suheil's picks don't carry over), and the confirm button is greyed again.
- [ ] **Richter can't cooperate:** with Richter chosen, "Reach out to him and cooperate on some manners" in the Communist Faction group is greyed and can't be picked. Clicking it shows the owner's message (NOT HAPPENING in bold) in a small note under the group, and picking it never changes `Q`.
- [ ] **Confirm:** greyed until every shown group is answered. Pressing it ends the prologue exactly like the last prologue button: the fade to black, then the game begins (the stub, or the election event box once Step 3 of Round 11 is in). The prologue music keeps playing.
- [ ] **Same values as playing it:** skip with path A (Richter; A honours in Business; a political debate group; Freedom of speech; Sheltered persecuted communists; Vote for the United Sordland Party.; Explode at the Government's act of tyranny.; Completely ignore his futile attempts) and `Q` matches the Round 10 worked path A's values. Skip with path B (Suheil; Law at Holsord State University; a human rights group; Turned a blind eye; Vote for…; Explode…; Reach out to him and cooperate on some manners) and it matches worked path B. `Q.prologue_skipped` is `1`.
- [ ] **Skipping part-way** (play to the middle, pick some options, then skip) doesn't double anything: the values are exactly those of the skip's own picks.
- [ ] **Close** and clicking outside the box close it and throw the picks away; opening it again starts blank. Opening Options, Save/Load or New Game's question closes it. The number keys do nothing while it's open. It does nothing while the Denis Stahler video is playing.
- [ ] **Nothing else changed:** played normally, the prologue behaves exactly as before. New Game still works, and the next Start Game shows the link again once the prologue screen is up.
- [ ] No American spelling or Weimar names in the new files, and no errors in the console.

## The game screen and the results (Round 13)

Steps 1 to 3. Look at `Q` by typing `Q` in the browser console.

- [ ] **Assets:** `assets/img/` has `game_background.png`, `arrow_up.png`, `arrow_down.png`, `equals.png`, `leader_richter.webp` and `leader_suheil.webp`, copied unchanged. No other file from `Claude Code/` is used.
- [ ] **Party names are coloured in text:** in the prologue's paragraphs, `USP`, `PFJP`, `United Sordland Party` and `People’s Freedom and Justice Party` show in their colours (NFP `#73451f`, USP `#4f2845`, PFJP `#3db8f0`, CPS `#a32635`, WPB `#bf9200`). `PFJP’s` colours only `PFJP`. Hovering a party name shows **no** box, no underline and no change; hovering `homeland` still does.
- [ ] **Not in titles or options:** the same names inside a choice, a heading, a date, the timeline or the Skip Prologue popup's options are **not** coloured. IND and the word "independents" are not coloured.
- [ ] **The map:** after "The moment of truth…" the screen fades to the Sordland map (not black), filling the window. With Backgrounds Off it's plain black.
- [ ] **The box** *(Round 14 makes its paragraph smaller: see its section at the end)*: parchment (`#d1c5a8`), **centred on the screen, just under the top bar, clearly wider than the old box**, with a bold title and a full-width black rule under it, and the paragraph and the button text **centred**. The button is a full-width bordered box with teal text that tints on hover; click and key `1` work. **No ✕, no ◀ ▶ arrows, no page counter, no stamp, no crest at the bottom.**
- [ ] **The roots column** *(Round 17 fills it with the side panel: see its section at the end)*: the box never reaches into it. Before Round 17, nothing is drawn at the left of the screen between the status bar and the portrait.
- [ ] ~~**The status bar** (top left): the crest, a round globe, a dark `ECONOMY` block over a cream `STABLE`, and two cream pills with `9` (green) and `4`.~~ **Replaced in Round 18: skip this line** (the crest is a button and the bar holds the tabs; see the Round 18 section).
- [ ] ~~**Repurposable:** `Q.hud_state = 'Tense'; Q.hud_number_1 = 42; hud.update()`~~ **Replaced in Round 18: skip this line** (the `hud_*` values are gone).
- [ ] **The portrait** (bottom left): Richter's picture after a Richter run, Suheil's after a Suheil run (also after Skip Prologue). With Event images Off, or a window under 900 px wide, it isn't shown. *(Round 31: Event images Off now hides only the picture; the advisor part stays. See its section at the end.)*
- [ ] **The results** appear inside the same box, everything centred: the heading and paragraph, `Election results`, the 250-seat hemicycle with its entrance animation, then the table. Seats and boxes use the party colours. ~~There's still no button, no coalitions and no way out.~~ (Round 30 adds one choice under the table.)
- [ ] **The table** *(Round 14 changed these numbers to one decimal, the seats to a number and the WPB to a green arrow: see its section at the end)* is `Party | Vote share | % Change | GNA Seats | % Change`, with the PFJP row bold and **exactly**:
  *(Round 13's figures, superseded by Rounds 14 and 32; see Round 14's section for today's.)*
  PFJP 34.00% · red ▼ 3.00 · 50.40% · green ▲ 2.80;
  USP 30.00% · red ▼ 9.00 · 44.40% · red ▼ 5.60;
  NFP 9.00% · green ▲ 3.00 · 1.20% · green ▲ 1.20;
  WPB 6.00% · `New` · 1.60% · `New`;
  IND 21.00% · green ▲ 2.00 · 2.40% · `=` 0.00.
- [ ] **The rules work:** before pressing the button, `Q.old_results.vote_pct.usp = 29.5` makes USP's vote change `=` 0.50, and `delete Q.old_results.vote_pct.ind` makes IND's vote change `New` (its seat change still shows).
- [ ] **JSON-safe:** `JSON.stringify(Q)` works, `Q.old_results` is the owner's previous election and `Q.last_results` holds the 1949 numbers after the vote. `Q.election_records.length` is still `1`.
- [ ] **Options:** Backgrounds Off → no map; Event images Off → no portrait picture (Round 31: the advisor part stays); Animations Off → box, bar and portrait appear at once and the hemicycle is drawn at once. The menu, the prologue and the Skip Prologue popup look as before.
- [ ] **New Game** from the event box and from the results works, and the next game's menu box is back in its old style (not parchment).
- [ ] No American spelling or Weimar names in the new files, and no errors in the console.

## The owner's follow-ups (Round 14)

Steps 1 to 4. Look at `Q` by typing `Q` in the browser console. Round 14 replaces the Round 13 lines about the table's numbers, the Party column and the paragraph's size.

- [ ] **The parliament's order:** after the election, the hemicycle's seats run from the left end of the arc to the right as **NFP** (brown, 2), **USP** (deep purple, 116), **PFJP** (light blue, 124), **IND** (grey, 8); since Round 32 the WPB has no seats, so **no gold seat** is drawn. No CPS block. The seats still grow out from the centre (Animations Off draws them at once) and each colour matches its box in the table.
- [ ] **`Q.parliament_order`** is `['nfp','usp','pfjp','cps','wpb','ind']` *(Round 17 makes it the eleven-party list in `guide/elections.md`; the checks below still work)* and survives `JSON.stringify(Q)`. Before pressing the button, `Q.parliament_order = ['ind','wpb','pfjp','usp','nfp']` turns the arc around, and `Q.parliament_order = []` still draws all five in `Q.parties` order. New Game puts it back.
- [ ] **The player's outline:** every PFJP seat in the hemicycle has a clear black ring, and the PFJP's colour box in the table has a black outline, as in the owner's picture of the base game's results. No other seat or box is outlined.
- [ ] **One decimal, the seats a number, no `New`:** the table is exactly (PFJP row bold; green and red arrows as shown):
  PFJP 32.3% · ▼ 4.7 · 124 · ▲ 2.0;
  USP 30.2% · ▼ 8.8 · 116 · ▼ 3.6;
  NFP 9.2% · ▲ 3.2 · 2 · `=` 0.8;
  WPB 5.8% · ▲ 5.8 · 0 · `=` 0.0;
  IND 22.5% · ▲ 3.5 · 8 · `=` 0.8 (Round 32's figures).
  There is no `New` anywhere, no `%` in the seats column and no two-decimal number.
- [ ] **The rules work:** before pressing the button, `Q.old_results.vote_pct.usp = 29.5` makes USP's vote change `= 0.5`; `delete Q.old_results.vote_pct.ind` makes IND's vote change a green arrow and `21`; `Q.old_results.vote_pct.pfjp = 33.04` makes PFJP's vote change a green arrow and `1` (0.96 rounds to 1 before the comparison). `Q.old_results` has `wpb: 0` in both `vote_pct` and `seats`.
- [ ] **The Party column:** the five colour boxes sit in one straight vertical line at the left of the table and the names start in one straight line right after them; the header `Party` is at the left too. Every other column is centred.
- [ ] **The table's lines:** a thin line between every row and every column, a heavier line under the header row and on the right of the Party column and of the first change column, and a heavier border round the whole table. The header is small, spaced capitals; the PFJP row is still bold. **No fills and no colour has changed.**
- [ ] **The paragraph:** "The Grand National Assembly elections are to be held now." is visibly smaller than before (about `0.95em`), still centred, and the same size after the election. The menu's and the prologue's text haven't changed.
- [ ] **Narrow window:** the table still fits (it may scroll sideways inside the box) and the box doesn't break.
- [ ] Nothing here is affected by Backgrounds, Event images, Animations, the colour scheme or the music. No errors in the console.

## The owner's changes (Round 15)

- [x] **Options:** the rows are Event images, Hover words, Skip intro, Music, Music volume, Sound effects, Effects volume, in that order. There is **no** Colour scheme, Background or Animations row.
- [ ] **Always dark:** the menu, Library, Credits, Discord, Achievements and Options are dark. With an old `dark_mode: false` set by hand in the saved settings (`localStorage`), the game is still dark and nothing errors.
- [ ] **Always animated:** the menu background is the Merkopa animation (the still only while it loads). The prologue's typing, slides and fades all happen, and the quote types out as before. The Sordland map always shows after the prologue. Old saved `animate: false` or `disable_bg: true` settings are ignored.
- [ ] **Coloured keywords:** with `{ words: ['USP'], summary: 'PLACEHOLDER TEXT' }` in the glossary (a test entry, removed afterwards), `USP` in a prologue paragraph is deep purple with a dotted purple underline and a summary box, a lighter purple on hover (underline too), and is never green or gold. In the game box's parchment it is not teal either. `homeland` is unchanged (green, gold). Party names not in the glossary still have no box, underline or hover change. `PFJP’s` colours only `PFJP`.
- [ ] **Endings:** with `{ words: ['Arcasia*'], summary: 'PLACEHOLDER TEXT' }` (a test entry, removed afterwards) and a test paragraph with the class `text-area`: `Arcasia`, `Arcasian` and `Arcasians` are each dotted **as a whole word**; `Arcasia’s` dots only `Arcasia`; `pro-Arcasian` dots only `Arcasian`; `Arcasiaxyz` dots all of it. With `*phobia` the front works too. A form without a `*` still matches only the exact whole word.
- [ ] **No keywords inside the summary box:** with a test summary that mentions other keywords (`homeland`, `USP`, `Arcasian`), hovering a keyword shows the box as plain text: no dotted underline, no colour or hover change on those words, no second box, and no `.keyword` or `.party-name` element inside `#keyword-box`. Party names in the box are the box's own colour.
- [ ] **Hover words Off:** keywords look like plain text (no colour, underline, hover change or box, and tapping does nothing) in the prologue, the Library and the game box. A keyword that is a party name shows only its party colour. Plain party names are unchanged. It takes effect at once, survives a reload, and switching it On brings everything back.
- [ ] No errors in the console. Nothing else has changed.

## The prologue and the real keywords (Round 16)

- [ ] **The new wording:** Richter's degree choices read "A minor in Law", "A honours in Business" and "A minor in History"; Suheil's three are as before. The Great Debate says "Valgos Empire", "monarchies" and "freedom of speech and freedom of expression". The Communist Purge and the Civil War say "Luderin" and "Rikard" without "General" (General Kruger keeps it). The Second Republic and the Lachaven Congress say "USP". There is a "Young Sords", a "Maroon Palace", "in the hundreds", and the internship's "twenty-six countries", "you promised yourself" and "the rights of everyone". Every row of the table in `guide/tasks/round-16.md` is done.
- [ ] **Only wording changed:** `Q` after the Round 10 worked paths A and B, and after a Skip Prologue run of each, is exactly what it was before. The timeline, titles, dates and choices' effects are the same.
- [ ] **Scene by scene against `PROLOGUE.txt`:** no difference apart from the table's rows. `Bludish` and "People’s Freedom and Justice Party" keep their capitals.
- [ ] **The real keyword list:** `js/glossary.js` has the owner's 29 entries and no `homeland`. Each word shows the owner's summary as plain text on hover, and its whole matched text is dotted (`Soll Dam`, `Bludish Freedom Party`, `Artor S. Wisci`, `Valgos Empire`, `Merkopan`, `Arcasian`, `General Luderin` where the text has it). `General Kruger` isn't dotted.
- [ ] **Party colours:** `USP`, `United Sordland Party`, `PFJP` and `People’s Freedom and Justice Party` are dotted in their party's colour, lighter on hover, never green or gold. Every other keyword is green with a gold hover.
- [ ] **Nothing inside a box is a keyword:** hovering `Century of Revolutions` and `Izzam` shows plain text, with no dotted words and no second box.
- [ ] **Never in titles, dates, choices or the timeline.**
- [ ] **Hover words Off:** all of them look like plain text (party-coloured ones keep only their colour), and tapping does nothing.
- [ ] No console errors. Nothing else has changed.

## The side panel (Round 17)

> **Round 18 replaced parts of this panel.** Skip the lines below that talk about the old status bar, the panel being parchment, the tabs being at the top of the panel, the one-row GNA with clickable abbreviations, the old dropbox, the one-line leader format, or no party name in a heading being coloured: the Round 18 section at the end replaces them. The rest still holds.

- [ ] **When it shows:** no panel on the "The 1949 Election" box (before the vote); after "May we do our best…" the results show and the panel fades in on the left (about 1 s). It never touches the status bar, the portrait or the event box at 1100, 1440 and 1920 px wide, and it is hidden under 900 px. It scrolls inside itself when it is taller than its space.
- [ ] **The tabs:** Main, Politics, Defence, Polls, Situations, Debug (Round 28). The clicked tab is active. Situations shows only `PLACEHOLDER TEXT` (Defence is built in Round 25, Polls in Round 27). Switching tabs keeps the open or closed state of each "Not formed or banned" dropbox.
- [ ] **Main tab:** `Status`; `November 1949`; `Party funds: 2`; `PFJP position: Minority Government` (Round 32); `Internal dissent: PLACEHOLDER TEXT`; `Government`; the President (the leader the player chose) and the Speaker (the other one) as `Name (PFJP)`, the name in blue and the abbreviation bold blue; `GNA composition:`; `Next election: November 1953`. With the other leader chosen, they swap.
- [ ] **GNA composition:** one row, left to right **NFP 1.2%, USP 44.4%, PFJP 50.4%, WPB 1.6%, IND 2.4%** (percentages of the GNA, one decimal, adding up to 100). Clicking a party shows `Left`, `Centre` and `Right` as thirds of its share (`USP` 14.8% each, `PFJP` 16.8%, `WPB` 0.5%, 0.5%, 0.6%); another party switches it, the same one hides it. With eight parties (`Q.parties` set in the console) there are two rows of four and nothing is cut off. The dropbox holds BFP (`banned`) and CPS, SWFP, SLP, ZVP and NSDAAAP (`not formed`).
- [ ] **Inter-party relations:** `WPB`, `USP` and `NFP` each `PLACEHOLDER TEXT`; no IND and no PFJP; the dropbox holds BFP (`banned`), then CPS, SWFP, SLP, ZVP, NSDAAAP (`not formed`). `Q.usp_relation = 45` shows `neutral`.
- [ ] **Party leadership:** `IND: Centre-left to centre-right (No Leader)`, `WPB: Regional, Left (PLACEHOLDER TEXT)`, `USP: Alphonso Reformism (PLACEHOLDER TEXT)`, `NFP: Ultranationalism (PLACEHOLDER TEXT)`; the dropbox holds BFP, CPS, SWFP, SLP, ZVP and NSDAAAP in the same format.
- [ ] **Internal factions of the PFJP:** the heading (PFJP **not** coloured), then Liberals, Social Democrats and Communists, each with `strength: PLACEHOLDER TEXT, dissent: PLACEHOLDER TEXT`. `Q.factions_left = ['communists']` makes that line `Communists: This faction has left the party`.
- [ ] **Colours:** party names in the panel use the owner's colours (NFP brown, USP purple, PFJP blue, WPB gold, and the five new ones when they appear); IND is plain; bold abbreviations in the lists; no party name in a heading is coloured. `Bludish Freedom Party` in the prologue is now gold, dotted, and lighter on hover.
- [ ] **No keywords in the panel:** the only dotted words are the clickable GNA abbreviations; hovering panel text shows no summary box; the panel has no `text-area` class.
- [ ] **Options:** Event images Off hides only the portrait; Hover words changes nothing in the panel.
- [ ] **Nothing else changed:** the election box, the results table, the hemicycle (same order, same look), the status bar and the portrait are as before; `JSON.stringify(Q)` works; no console errors.

## The side panel, after Round 18

*(Round 20 changed the bar, where the panel sits, the panel's colours and the GNA list: **skip the lines below about the bar's one row, the bar and the top menu, the GNA list always showing its factions, nothing being clickable, `IND` being plain, and the 1 px outline.** Use "after Round 20". Round 21 then changed the bar again: use "after Round 21" for the bar, the date and funds, the crest's slide, the GNA title and the dotted abbreviations.)*

- [ ] **The bar:** after "May we do our best…" the results show and the crest, the tab bar (`Main`, `Politics`, `Defence`, `Polls`, `Situations`) and the panel come in (the bar and panel fade in about 1 s). **Before the vote only the crest shows**, and clicking it does nothing. No economy block, globe or number pills anywhere: searching the page and the code for `hud-globe`, `hud-economy`, `hud-pill`, `hud_label`, `hud_state` and `hud_number` finds nothing.
- [ ] **The crest button:** click it and the panel slides **up behind the bar**, then the bar slides **left behind the crest**, leaving only the crest. Click again and the bar slides out, then the panel slides down. A click halfway reverses with no jump. `Q.panel_collapsed` flips. While collapsed, Tab doesn't land on a hidden tab; the top menu and the event box still work. No edge of the panel peeks out beside or above the bar while it slides.
- [ ] **The bar and the top menu:** at 1100, 1280, 1440 and 1920 px wide the bar never touches the top menu. If it can't fit at some width, the whole bar and panel are hidden at and below it (never a single tab; and if that width would be above 1280 px, Claude Code stopped and told the owner). Under 900 px the bar and the panel are hidden and the crest does nothing.
- [ ] **The look:** the panel has the prologue's dark gradient and `#706a56` edge; the text is clearly bigger (`1.1rem`) and `Status`, `Government`, `Inter-party relations`, `Party leadership` and `Internal factions of the PFJP` are much bigger (`1.5rem`), centred, wrapping onto two lines when they must. The tabs are cream on the dark bar, the active one bold on `#282828`, gold on hover.
- [ ] **Scrolling:** with a short window (about 600 px high), or on the Politics tab, the panel's body scrolls with the wheel and a thin scrollbar; the bar stays put; the page behind doesn't scroll with it.
- [ ] **The dropbox:** closed, a slim bar with only an arrow (the tooltip says `Not formed or banned`); click it and the semi-title `Not formed or banned` and the parties appear under it, the arrow turns up; click again and it closes. Switching tabs, and `hud.update()` in the console, keep each dropbox's state.
- [ ] **GNA composition:** top to bottom **NFP 0.8% (2 seats), USP 46.4% (116 seats), PFJP 49.6% (124 seats), WPB 0.0% (0 seats), IND 3.2% (8 seats)** (Round 32), with Left, Centre and Right under each except IND: NFP 0.4%, 0.4%, 0.0%; USP 15.6% (39), 15.6% (39), 15.2% (38); PFJP 16.8% (42), 16.4% (41), 16.4% (41); WPB 0.0% each. The party seats add to 250. Nothing is clickable (clicking `IND`, a party line or a faction line does nothing: no pointer cursor, no console message) or dotted; IND is plain, the other abbreviations are bold and coloured.
- [ ] **GNA console tests:** `Q.parties.push('zvp'); Q.zvp_seats = 10; Q.zvp_r = 4; panel.update()` adds `ZVP: 4.0% (10 seats)` with 4, 3 and 3 seats (1.6%, 1.2%, 1.2%) (reload afterwards). `Q.gna_factions = { usp: { left: 50, centre: 30, right: 31 } }; panel.update()` makes USP's factions 20.0%, 12.0% and 12.4% (`delete Q.gna_factions` afterwards).
- [ ] **Politics:** under each party's ideology the leader is on its own line (`(PLACEHOLDER TEXT)`; `(No Leader)` for IND), in the main list and in the dropbox. In `Internal factions of the PFJP` the `PFJP` is in light blue and nothing else in any heading is coloured.
- [ ] **Colours and outlines:** the party colours are the owner's, unchanged (the computed text colour is the same with and without the outline). USP, NFP, CPS and SLP have a thin white outline wherever they appear in the panel (Main, relations, leadership, the dropboxes); PFJP, WPB, BFP, SWFP, ZVP, NSDAAAP and IND have none; party names outside the panel have none.
- [ ] **Options:** Event images Off hides only the portrait; Hover words changes nothing in the panel, the bar or the crest.
- [ ] **Nothing else changed:** the event box, the results table, the hemicycle and the portrait are as before; the Main tab's date, Party funds, position, President, Speaker and Next election are as before; `JSON.stringify(Q)` works; no console errors.

## The side panel, after Round 20

- [ ] **The bar:** two rows, **Main, Politics, Defence** over **Polls, Situations** (and **Debug**, Round 28), with the crest at the left, and the bar as tall as the crest. On Polls / Situations' row, at the right, the date (`Nov 1949`) and the banknote with the funds number in green, where they fit.
- [ ] **One shape, centred:** the panel hangs straight under the bar (no gap, the same right edge within 1 px); the space on the panel's left equals the space on its right (within a few px); the bar never reaches the election box or the top menu. Check at about 1730, 1440, 1280 and 1100 px wide (or the bar and panel are hidden at and below the width Claude Code reported, never above 1280 px without the owner agreeing).
- [ ] **Date and funds:** each is on screen exactly once: in the bar where it fits, otherwise on the Main tab (`November 1949`, `Party funds: 2`). `Q.month = 6; Q.year = 1950; hud.update()` shows `June 1950` in the bar; `Q.party_funds = 12; hud.update()` shows `12` (reset afterwards). The `Next election` line still has the long month.
- [ ] **The crest button:** the panel slides up into the bar, then the bar slides behind the crest, and back; `Q.panel_collapsed` flips; nothing hidden can be reached with Tab.
- [ ] **Colours:** the panel's body text is `rgb(98, 183, 138)`; headings are still parchment; party names keep their colours; **`IND` is `#d4d4d4`** in the panel, on the hemicycle's seats and in the table's colour box, and the table's `IND:` label is plain. The white outline on USP, NFP, CPS and SLP is `0.5px` and they are still readable; nothing outside the panel has it.
- [ ] **Hover:** the GNA abbreviations (not IND) show the pointer and go `#f9dd6f`; nothing else in the panel changes on hover (the tabs and the dropbox bar still go gold).
- [ ] **The dimmed lines:** the party lines inside every dropbox have computed `opacity` `0.6` (abbreviation and outline too, BFP included); the semi-title and the arrow bar are at full strength; a formed party (`Q.parties.push('zvp'); panel.update()`, reload afterwards) is at full strength in the main list.
- [ ] **GNA composition:** by default only **NFP 0.8% (2 seats), USP 46.4% (116 seats), PFJP 49.6% (124 seats), WPB 0.0% (0 seats), IND 3.2% (8 seats)** (Round 32), no Left / Centre / Right lines. Click `USP`: Left 15.6% (39 seats), Centre 15.6% (39 seats), Right 15.2% (38 seats) appear under it and `Q.gna_open` is `['usp']`; click `PFJP` too (both open); click `USP` again (it closes). No dropbox, no arrow. `IND`, a faction line and a percentage do nothing (no pointer, no console message). The open parties stay open across tab switches, `hud.update()`, the crest and a save/load. Tab to an abbreviation and press Enter: it toggles and the focus stays on it.
- [ ] **GNA console tests:** `Q.parties.push('zvp'); Q.zvp_seats = 10; Q.zvp_r = 4; panel.update()` adds `ZVP: 4.0% (10 seats)`; opened, it has 4, 3 and 3 seats (1.6%, 1.2%, 1.2%) (reload afterwards). `Q.gna_factions = { usp: { left: 50, centre: 30, right: 31 } }; panel.update()` and open USP: 20.0%, 12.0%, 12.4% (`delete Q.gna_factions` afterwards).
- [ ] **Options:** Event images Off hides only the portrait; Hover words changes nothing in the panel, the bar or the crest.
- [ ] **Nothing else changed:** the event box, the results table (apart from IND's colour box), the hemicycle (apart from IND's seats), the portrait and the pop-up boxes are as before; `JSON.stringify(Q)` works; no console errors.

## The side panel, after Round 21

*(Skip the lines in "after Round 20" about the date and funds being in the bar, the bar's second row holding anything but `Polls` and `Situations`, the crest sliding behind the bar's middle, and `GNA composition:` being a plain line.)*

- [ ] **The bar is longer and the crest is inside it:** the bar's left edge and the panel's left edge are the same x (within 1 px), and so are their right edges; no gap between them. The crest sits **inside** the bar's left end with a margin all round the circle (about the same above, below and at the left); the bar is **not cut off** at the crest. Check at about 1730, 1440 and 1280 px wide.
- [ ] **Two rows, nothing else:** **Main, Politics, Defence** over **Polls, Situations, Debug** (Debug from Round 28; the bar hides at 1254 px and below since then). No date, no banknote and no funds number in the bar; searching `index.html`, `js/` and `css/` for `hud-status`, `hud-date`, `hud-funds` and `SHORT_MONTHS` finds nothing. The tabs start to the right of the crest and row 1 keeps at least `0.4rem` to spare.
- [ ] **Date and funds on the Main tab:** `November 1949` and `Party funds: 2` under `Status` at **every** width where the panel shows. `Q.month = 6; Q.year = 1950; Q.party_funds = 12; hud.update()` shows `June 1950` and `Party funds: 12` (reset afterwards).
- [ ] **The crest and the slide:** press the crest: the panel slides up into the bar, then the bar slides left **behind the crest and is cut off at the panel's left edge** until none of it is left (no sliver of the bar or its border stays, and **no part of the bar is ever drawn to the left of the panel's left edge**, at 1730 px and at 1440 px). The crest stays in place and is never covered. Press again: the bar slides out from behind the crest, then the panel slides down. Pressing halfway reverses with no jump. Hidden tabs can't be reached with Tab. `Q.panel_collapsed` flips.
- [ ] **The panel is `0.6rem` lower** than in Round 20 (the bar is taller), with no gap under the bar, and the bar never touches the election box or the top menu. The bar and panel hide at and below the width Claude Code reported (about 1240 px; never above 1280 px without the owner agreeing).
- [ ] **The GNA title:** `GNA composition` is a centred title with no colon, about `1.2rem`, in the headings' colour (`#ddd3ab`), clearly smaller than `GOVERNMENT`, not in capitals; the list starts under it.
- [ ] **The heavier parties:** USP, NFP, CPS and SLP look clearly heavier than the other abbreviations everywhere in the panel (Main, relations, leadership, the dropboxes), the white outline is still visible, the letters don't clog; PFJP, WPB, BFP, SWFP, ZVP, NSDAAAP and IND are unchanged; no colour changed; nothing outside the panel has it.
- [ ] **The dotted lines:** the abbreviations NFP, USP, PFJP and WPB each have a dotted underline in their own colour (or white for USP, NFP, CPS and SLP if Claude Code reported it had to); `IND` has none; the faction lines, the percentages and the "not formed" dropbox lines have none. Hover goes `#f9dd6f`, pressed `#d4bc5e`; clicking and the faction lines work as in Round 20. **Hover words Off** leaves the dotted lines.
- [ ] **Nothing else changed:** the colours, the outline width (`0.5px` white line), IND's `#d4d4d4`, the dimmed "not formed" lines, the results table, the hemicycle, the portrait and the pop-up boxes are as before; `JSON.stringify(Q)` works; no console errors.

## The side panel, after Round 22

- [ ] **A line under every big heading:** `Status`, `Government`, `Inter-party relations`, `Party leadership` and `Internal factions of the PFJP` each have a thin horizontal line under them, the full width of the panel's text area, in the headings' colour (`#ddd3ab`) but faint (the computed `opacity` of the line is about `0.5`; the words are still full strength). A heading that wraps onto two lines has one line under both. In `Internal factions of the PFJP` the line is the heading's colour, not the PFJP's.
- [ ] **A shorter line under the small titles:** `GNA composition` and the `Not formed or banned` semi-title (open all three dropboxes) each have a shorter, centred line (about `40%` of the width), the same thickness. The semi-title's line is its own `#9e9980`, and its old full-width `#706a56` line is gone (one line, not two).
- [ ] **Only the roots box:** the tabs, the crest and the bar, the party lines, the dropbox's arrow bar and everything outside the panel have no new line. Situations shows only `PLACEHOLDER TEXT` (Defence and Polls, Rounds 25 and 27, have their own titles and lines).
- [ ] **Nothing else changed:** the titles' size, colour, case and centring are as before (the things under them have only moved down by the line); the panel still scrolls and nothing overflows sideways; tab switching, the dropboxes, the GNA clicks and the crest's slide work; `JSON.stringify(Q)` works; no console errors.

## Round 30: after the 1949 results

- [ ] **Independents:** the word is IND's grey with a dark outline in text and in the 1949 talks' choices; the results table's `IND:` label is unchanged.
- [ ] **GNA pop-up word:** `Grand National Assembly` on the election event has a pop-up box.
- [ ] **Every prologue path (Round 32):** the Main tab says `Minority Government`. (The choices and pages after the results are Round 34's: see below.)
- [ ] **No majority choice (Round 33):** on the results screen `Q.pfjp_seats = 126; game.redraw()` still shows only the `PFJP Minority Government` choice (reload afterwards); `js/` has no `majority_alone`, `majorityText` or `Majority alone`.
- [ ] **Keys 1 and 2** (and 3, Round 34) pick the choices; a quick double press doesn't skip a page; the pop-up box closes (and a new page scrolls to the top; the 1949 talks don't, Round 34).

## Round 31: the main screen and the advisor box

- [ ] **The chain ends on the main screen:** "The battle has only just begun." shows `November 1949`, the two news headings, the decks and four empty slots.
- [ ] **Action pages:** Legislative Actions and Executive Actions open their pages; `Back to main` returns.
- [ ] **Opposition:** `Q.pfjp_position = 'opposition'; game.redraw()` → only Party Cards shows, and Cabinet cards leave the hand.
- [ ] **Cards:** draw four from mixed decks → both decks grey; play one → its slot empties and the decks work again; return one → it stays. Keys 1 and 2 pick the card page's choices.
- [ ] **Advisor box** at 1280 × 800 and 1440 × 900: the picture and the advisor part both show, and they cover neither the game box nor the side panel; the four values match the Debug tab; `Advisor Action` opens its page on the main screen and is disabled elsewhere.
- [ ] **901 to 1254 px:** only the advisor part, values 2 × 2. **900 px and below:** no box. **Event images Off:** the picture goes, the button stays.

## Round 34: two pop-up words, the notice and the new 1949 event

- [ ] **The notice:** after the 1949 event it lies across the main screen and its pages; decks, cards (one under the words too), `Back to main` and `Advisor Action` all work through it. Not on the election event, the results, the prologue or the menu, including after New Game from the main screen.
- [ ] **The first choice:** the only choice under the results is `PFJP Minority Government`. Picking it keeps the results above, doesn't replay the hemicycle or jump to the top, and shows the opening text and three choices.
- [ ] **Path A:** USP → NFP → Queerfront → End; USP is gone after the first pick, including on the NFP's list.
- [ ] **Path B:** NFP (Queerfront, USP, IND) → USP (NFP, IND) → IND → End.
- [ ] **Path C:** IND → End; End reaches the main screen, with the notice.
- [ ] **Leaders:** Suheil with cooperation: his name and the Stahler paragraph. Suheil without: no Stahler paragraph. Richter: his name, no Stahler paragraph.
- [ ] **Keys 1, 2 and 3** pick the matching choices; a quick double press doesn't skip.
- [ ] **Pop-up words:** `Orso Hawker` and `NFP` have boxes in the new text, never in a choice, and the results table's `NFP:` has none. With **Hover words** off they look like ordinary words (NFP keeps its colour).
- [ ] **Debug tab:** `USP talks tried` turns to `Yes`, and is `No` again after New Game.
- [ ] `JSON.stringify(Q)` works; `js/` has no `toleration_partner`, `toleration_ind`, `toleration_wpb` or `battle has only`; no console errors.

## Round 35: spacing, dividers, the Polls line and the fade-in

- [ ] **1949 results:** one faint line under the table, a clear gap before the choice and, once picked, before the first paragraph. USP, NFP or independents adds one line before the response; picking again leaves one, not two.
- [ ] **Prologue:** paragraphs further apart; long scenes still scroll. Main screen and card pages look right at 1440 × 900 and 1280 × 800.
- [ ] **Polls tab:** the line under `Detailed results for each demographic` spans the panel; `Not formed or banned`'s stays short.
- [ ] **Fade-in:** each new thing fades in once (results rows, talks, responses, new pages, a drawn card, new prologue scenes); after USP then NFP only the line, the NFP response and its choices fade; the opening text never flickers.
- [ ] Keys 1, 2 and 3 work like clicks, also mid-fade. Nothing in the "No fade-in" list fades. Greyed decks stay greyed, pop-up words work, no text is left see-through. The side panel's opened lines fade over about 1.5 s (Round 36).
- [ ] No console errors.
