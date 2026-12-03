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
