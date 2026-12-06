// The main screen (Round 31, guide/main-screen.md): the date, the news, the
// decks and the hand, in the game box. js/game.js calls draw() for any screen
// this file owns and passes its own helpers (goTo, drawChoices), so the
// choices and number keys work as on every other page.
// Based on base game: source/scenes/main.scene.dry (the decks and the hand),
// return.scene.dry (going back to main), and out/html/game.css → .deck,
// .hand, a.card. The layout is DSD's main screen: date, news, decks, hand.
(function() {
  var PLACEHOLDER = 'PLACEHOLDER TEXT';
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  function el(tag, className, words) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (words !== undefined) e.textContent = words;
    return e;
  }
  function textArea(words) {
    return el('p', 'text-area', words);   // an area of text: keywords appear by themselves
  }
  function inGovernment() {
    return Q.pfjp_position === 'majority_government' || Q.pfjp_position === 'minority_government';
  }
  function visibleDecks() {
    return window.DECKS.filter(function(deck) { return !deck.government || inGovernment(); });
  }
  function deckById(id) {
    for (var i = 0; i < window.DECKS.length; i++) if (window.DECKS[i].id === id) return window.DECKS[i];
    return null;
  }

  function cardById(id) {
    for (var i = 0; i < window.CARDS.length; i++) if (window.CARDS[i].id === id) return window.CARDS[i];
    return null;
  }

  // A tile or a card: the picture's place (PLACEHOLDER TEXT until the owner
  // has the images), then its name under it.
  function tile(name, onClick) {
    var b = el('button', 'card-tile');
    b.type = 'button';
    b.appendChild(el('span', 'card-picture', PLACEHOLDER));
    b.appendChild(el('span', 'card-name', name));
    b.onclick = onClick;
    return b;
  }

  // ---- The hand (Q.hand: one entry per slot, a card id or null) ----
  // Based on base game: main.scene.dry → is-hand, max-cards: 4.
  function handSlots() {
    var slots = [];
    for (var i = 0; i < Q.hand_max; i++) slots.push(Q.hand[i] || null);
    return slots;
  }
  function handFull() {
    return handSlots().indexOf(null) === -1;
  }
  // The deck's cards not already in the hand.
  function drawable(deck) {
    return window.CARDS.filter(function(card) {
      return card.deck === deck.id && Q.hand.indexOf(card.id) === -1;
    });
  }
  function canDraw(deck) {
    return !handFull() && drawable(deck).length > 0;
  }
  // A random card of the deck into the first empty slot.
  function drawCard(deck) {
    if (!canDraw(deck)) return;
    var cards = drawable(deck);
    var card = cards[Math.floor(Math.random() * cards.length)];
    var hand = handSlots();
    hand[hand.indexOf(null)] = card.id;
    Q.hand = hand;
  }
  // Cards of a deck that is hidden (the PFJP left government) leave the hand,
  // and so does any id that is no longer a card.
  function tidyHand() {
    var shown = visibleDecks().map(function(deck) { return deck.id; });
    Q.hand = handSlots().map(function(id) {
      var card = id && cardById(id);
      return card && shown.indexOf(card.deck) !== -1 ? id : null;
    });
  }

  function drawMain(content, api) {
    content.appendChild(el('h1', '', (MONTHS[Q.month - 1] || PLACEHOLDER) + ' ' + Q.year));

    // The news, above the decks (the owner: "the same place DSD does").
    content.appendChild(el('h2', 'news-heading', 'Domestic news'));
    content.appendChild(textArea(PLACEHOLDER));
    content.appendChild(el('h2', 'news-heading', 'International news'));
    content.appendChild(textArea(PLACEHOLDER));

    content.appendChild(el('hr', 'main-rule'));
    content.appendChild(el('p', 'main-instruction', 'Decks - click a deck to draw a card.'));
    tidyHand();
    var decks = el('div', 'deck-row');
    visibleDecks().forEach(function(deck) {
      var b = tile(deck.name, function() {
        if (deck.draws) {
          var slot = handSlots().indexOf(null);
          drawCard(deck);
          api.redraw();   // the new card shows; the page stays where it is
          // Only the new card fades in (Round 35).
          var row = content.querySelector('.hand-row');
          if (row && slot !== -1) window.fadeIn(row.children[slot]);
        } else {
          api.goTo(deck.id);   // Legislative and Executive Actions: their own page
        }
      });
      // Greyed and unclickable when the hand is full or nothing is left to draw.
      if (deck.draws && !canDraw(deck)) b.disabled = true;
      decks.appendChild(b);
    });
    content.appendChild(decks);

    content.appendChild(el('hr', 'main-rule'));
    content.appendChild(el('p', 'main-instruction', 'Hand - click a card to play.'));
    var hand = el('div', 'hand-row');
    handSlots().forEach(function(id) {
      var card = id && cardById(id);
      if (!card) {
        hand.appendChild(el('div', 'card-slot'));   // an empty slot
        return;
      }
      hand.appendChild(tile(card.title, function() {
        Q.current_card = card.id;
        api.goTo('card');
      }));
    });
    content.appendChild(hand);

    api.drawChoices(content, []);   // no choices here: number keys do nothing
  }

  // A page with a heading, PLACEHOLDER TEXT and "Back to main".
  function drawActionPage(title) {
    return function(content, api) {
      content.appendChild(el('h1', '', title));
      content.appendChild(textArea(PLACEHOLDER));
      api.drawChoices(content, [{ title: ['Back to main'], pick: function() { api.goTo('main'); } }]);
    };
  }

  // A held card's page: playing it takes it out of the hand; returning it
  // leaves it there. Playing a card doesn't move time yet.
  function drawCardPage(content, api) {
    var card = cardById(Q.current_card);
    content.appendChild(el('h1', '', card ? card.title : PLACEHOLDER));
    content.appendChild(textArea(PLACEHOLDER));
    api.drawChoices(content, [
      { title: [PLACEHOLDER], pick: function() {
        Q.hand = handSlots().map(function(id) { return id === Q.current_card ? null : id; });
        Q.current_card = null;
        api.goTo('main');
      } },
      { title: ['Return card to hand.'], pick: function() {
        Q.current_card = null;
        api.goTo('main');
      } }
    ]);
  }

  var SCREENS = {
    card: drawCardPage,
    advisor: drawActionPage('Advisor Action'),   // the advisor part's button (js/hud.js)
    main: drawMain,
    legislative: drawActionPage(deckById('legislative').name),
    executive: drawActionPage(deckById('executive').name)
  };

  window.mainScreen = {
    owns: function(screen) { return Object.prototype.hasOwnProperty.call(SCREENS, screen); },
    draw: function(screen, content, api) { SCREENS[screen](content, api); }
  };
}());
