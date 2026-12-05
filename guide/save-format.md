# What a save holds (for later; don't build yet)

The owner's `Claude Code/Sordish Democracy Assets/References/GUH!.txt` is a real save file from the base game, kept to show **what a save needs so a game can be resumed**. It's the base game's, so its value names (the thousand-odd `qualities`) are the base game's: **use it for the shape only, and never copy a name from it.**

## What the base game's save contains

One JSON object. Its parts, in plain words:

| Part | What it is | Do we need it? |
|---|---|---|
| `sceneId`, `prevSceneId`, `prevTopSceneId`, `prevSpecialSceneId`, `jumpSceneId`, `sceneIdsSinceGoTo`, `rootSceneId` | Where the player is, and the scenes just before | Yes: our `Q.prologue_scene` is the equivalent. Later the main game needs its own. |
| `qualities` | **Every game value** (all of `Q`) | **Yes: this is `Q`.** |
| `visits` | How many times each scene has been seen | Later, when scenes limit their visits |
| `currentRandomState` | The dice's state, so a loaded game repeats the same rolls | Later, once anything is random |
| `currentContent`, `tempCurrentContent` | The text on screen | **No.** Our scenes' text depends only on `Q`, so a load redraws the scene from `Q`. |
| `achievements` | Unlocked achievements | Later, with the Achievements page |
| `bg` | The current background picture | Later, with the main game's map and backgrounds |
| `sceneStack`, `justReturned*` | A way back from sub-scenes | Later, if sub-scenes need it |
| `currentHands`, `lastDrawnCard`, `lastPlayedCard` | The base game's card draws | Later, if we use cards |
| `gameOver`, `enableTranscript`, `disableSaves`, `sprites` | Small flags | `gameOver` later |

## What ours holds now

`js/saves.js` already stores each save as `{ version, savedAt, screen, Q }`. For the prologue that is **enough**: where the player is (`Q.prologue_scene`), the timeline so far (`Q.prologue_timeline`), every value and flag, and every pick (`Q.prologue_choices`) all live in `Q`.

## The rule that keeps saving easy (applies from now on)

- **Everything the game remembers lives in `Q`** (numbers, text, flags, and small lists or objects of those). Never keep game state in other variables. A save is then just `Q`, plus the extras in the table when they're needed.
- Settings (Options) stay in `localStorage` and aren't part of a save.
- When something needs more than `Q` (dice, achievements, backgrounds…), add it to the save then, using the table above as the checklist.

Saving stays switched off during the prologue for now (the Save button stays greyed); loading a save into the prologue isn't built yet.

## The owner's answer: use Dynamic Social Democracy's format

Asked what "the same format between Dynamic Social Democracy and Germany to Save" meant for saving, the owner said: "Save and load format just do DSD". DSD uses the base game's Save/Load overlay and save file, which is what the `#save` overlay in `index.html` and `js/saves.js` already follow, so **nothing changes now**. Save stays greyed during Round 11, because the game screens can't be reloaded yet. When saving is switched on later, each game screen is redrawn from `Q` alone (`Q.game_screen` says which one it is).

Round 13 adds `hud_label`, `hud_state`, `hud_number_1` and `hud_number_2` (the status bar's words and numbers; **Round 18 removed these four with the economy display**), and `old_results` and `last_results` (the results table's two elections). Round 14 adds `parliament_order` (the hemicycle's left-to-right order of the parties). Round 17 adds the side panel's values (`panel_tab`, `panel_open`, `panel_gna_party`, `party_funds`, `pfjp_position`, `president`, `speaker`, `banned_parties`, `factions_left` and the relation values); Round 18 adds `panel_collapsed` and removes `panel_gna_party`. All are plain JSON, like the rest of `Q`.
