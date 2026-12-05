// The main screen's decks and cards (Round 31, guide/main-screen.md).
// Based on base game: source/scenes/main.scene.dry (is-deck, is-hand,
// max-cards: 4).
//   id:         the deck's id
//   name:       shown under the tile (the owner's words)
//   draws:      true: clicking draws a card into the hand; false: the tile
//               opens its own page (Legislative and Executive Actions)
//   government: shown only while the PFJP is in government
// The owner listed Cabinet Cards as going to their own UIs; this round's task
// has it draw cards for now.
window.DECKS = [
  { id: 'party',       name: 'Party Cards',         draws: true },
  { id: 'cabinet',     name: 'Cabinet Cards',       draws: true,  government: true },
  { id: 'legislative', name: 'Legislative Actions', draws: false, government: true },
  { id: 'executive',   name: 'Executive Actions',   draws: false, government: true }
];

// The cards (Round 31): six each for the two decks that draw. PLACEHOLDER:
// the owner will give the real cards.
//   id:    the card's id (kept in Q.hand)
//   deck:  the deck it is drawn from
//   title: its name, under its picture and as its page's heading
window.CARDS = [];
['party', 'cabinet'].forEach(function(deck) {
  for (var i = 1; i <= 6; i++) {
    window.CARDS.push({ id: deck + '_' + i, deck: deck, title: 'PLACEHOLDER TEXT ' + i });   // PLACEHOLDER
  }
});
