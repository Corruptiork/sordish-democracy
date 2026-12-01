# Look and feel (`css/game.css`)

## Colours (dark mode is the default)

Sampled from the Suzerain screenshots:

| Use | Colour |
|---|---|
| Page background | `#000000` |
| Panel background | `#1d2021` (about 0.92 opacity) |
| Panel hover / alternate | `#2a2f30` |
| Panel border | about `#3a3f40` |
| Body text | `#c3c0a4` |
| Muted text | `#9e9980` |
| Headings and titles | `#ddd3ab` (parchment) |
| Small dim labels | `#7f7863` |
| Choice / link text | `#62b78a` (Suzerain's green) |
| Accent for important buttons | dark maroon, about `#5a2a30` |

- CSS variables on `body.dark-mode`, as in the base game's `game.css`. **Light mode** uses the base game's light values (`#f3f3e3` background, `#431` text, `#900` links).
- The opening sequence has its own fixed colours (see `guide/opening-sequence.md`).
- Font: `"Minion Pro", Georgia, serif`. No web fonts.
- Headings and the title: uppercase, letter spacing about 0.1–0.2em.
- The game title is large (about `3.2em`) and has **no drop shadow**, in both colour schemes.
- Menu items: centred, with thin dividers. The main menu box looks the same as every page box.

## Buttons: hover and pressed (the owner's choice)

This applies to **every button**: the centre menu, the Library and Credits lists, Back / Exit, the top-bar links and the overlay buttons (Save/Load, Delete, Export, Import, Close).

| State (dark mode) | Text colour | Highlight behind it |
|---|---|---|
| Normal | as now | as now |
| **Hover** | **`#f9dd6f`** (set by the owner) | a clearly visible gold tint, about `rgba(249, 221, 111, 0.14)` (the old `#2a2f30` is barely visible) |
| **Pressed** (`:active`) | slightly darker gold, about `#d4bc5e` | stronger, about `rgba(249, 221, 111, 0.24)` |

- Use CSS variables: `--button-hover-text-colour`, `--button-pressed-text-colour`, `--button-hover-bg-colour`, `--button-pressed-bg-colour`. Mark the pressed shade and both tints `/* PLACEHOLDER */`; only the hover gold is fixed.
- **Maroon buttons** (e.g. Close) keep their maroon. On hover the text turns `#f9dd6f` and the maroon brightens to about `#7a3a43`. When pressed the text is `#d4bc5e` and the maroon is about `#8a4550`.
- **Top-bar links:** no underline on hover. Use the gold text and tint, with a little padding so it looks like a button.
- **Disabled buttons** (e.g. the greyed-out Save) don't react.
- A quick colour transition (about 0.15 s) is fine. None when Animations is Off.
- **Light mode:** gold is unreadable on light backgrounds, so keep the light text colours and only strengthen the highlight: `rgba(0, 0, 0, 0.10)` on hover and `rgba(0, 0, 0, 0.18)` when pressed.
