// The game itself, after the prologue (Round 11; the game screen, Round 13).
// The game screen is the Sordland map with the top bar still on top, the
// status bar and the leader's portrait (js/hud.js) on the left, and the event
// box in Suzerain's parchment format (guide/game-screen.md). The first thing
// in the box is the 1949 election event, then its results.
//
// The box is the Introduction UI's own #content (the menu and Library box,
// with its h1, p and ul.choices styling): while the game shows it is moved
// onto the game screen, and New Game moves it back under the menu's title.
// js/intro.js → goToPage does nothing once the game has started, so the top
// bar's links can't draw over it.
//
// Everything a screen needs is in Q (Q.game_screen), so a later Save can
// redraw it from Q alone.
//
// Based on base game: out/html/game.js → dendryUI.displayContent /
// displayChoices, and source/scenes/events/election_1928.scene.dry (the event
// box, lines 1–18, and @post_election_1928's results).
(function() {
  var FADE_IN_MS = 1000;    // the box fades in like the other pages (PLACEHOLDER)
  var FADE_OUT_MS = 1200;   // New Game: the same as the Intro UI's fade (PLACEHOLDER)

  var showing = false;
  var fadeTimer = null;

  function screenElement() {
    return document.getElementById('game-screen');
  }
  function contentElement() {
    return document.getElementById('content');
  }

  // ---- The election event box ----
  // Based on base game: election_1928.scene.dry → "= Elections, [month] [year]",
  // its "... elections are to be held now." (with its own legislature) and
  // "- @election_algorithm: May we do our best...".
  // No small print: the base game's box has no subtitle. To add the owner's
  // "The moment of truth is here" later, give the choice a subtitle
  // (subtitle: 'The moment of truth is here') and draw it as the base game's
  // ul.choices li div.subtitle (out/html/game.css).
  // No picture: the base game's face-image here is marked TODO.
  var ELECTION_EVENT = {
    label: '',   // the small line above the title (Suzerain's "HOLSORD"): none given, so hidden
    title: 'The 1949 Election',   // the owner's words
    text: 'The Grand National Assembly elections are to be held now.',   // PLACEHOLDER: the base game's line with the institution swapped
    choice: 'May we do our best...'   // PLACEHOLDER: the base game's button text
  };

  // Draws the screen Q.game_screen names into the box. Drawn from Q only, so
  // drawing it again never runs the election again.
  function drawScreen() {
    var content = contentElement();
    content.innerHTML = '';
    window.hud.update();   // the status bar and portrait, from Q

    // The small label above the title (hidden by CSS when empty).
    var label = document.createElement('div');
    label.className = 'event-label';
    label.textContent = ELECTION_EVENT.label || '';
    content.appendChild(label);

    // TEMPORARY (Round 34): the owner's notice, only on the main screen's screens.
    document.getElementById('ui-notice').hidden = !window.mainScreen.owns(Q.game_screen);

    // The main screen and its pages (Round 31, js/main-screen.js) have their own heading.
    if (window.mainScreen.owns(Q.game_screen)) {
      window.mainScreen.draw(Q.game_screen, content, { goTo: goTo, drawChoices: drawChoices, redraw: drawScreen });
      return;
    }

    var h1 = document.createElement('h1');
    h1.textContent = ELECTION_EVENT.title;
    content.appendChild(h1);

    if (Q.game_screen === 'election_event' || Q.game_screen === 'election_results') {
      var p = document.createElement('p');
      p.className = 'text-area';   // an area of text: keywords appear here by themselves
      p.textContent = ELECTION_EVENT.text;
      content.appendChild(p);
    }

    if (Q.game_screen === 'election_event') {
      drawChoices(content, [{ title: [ELECTION_EVENT.choice], pick: holdElection }]);
    } else if (Q.game_screen === 'election_results') {
      drawResults(content);
      // The talks grow under the results (Round 34).
      var talks = document.createElement('div');
      talks.className = 'government-talks';
      content.appendChild(talks);
      drawTalks(talks);
    }
  }

  // Based on base game: ul.choices, each li with its title and, when given,
  // div.subtitle (the small print). A title is a list of pieces: words, or
  // [party id, words] for a coloured party name (choices aren't text areas,
  // so the colours are built here; Round 30). currentChoices is what keys 1,
  // 2 and 3 pick.
  var currentChoices = [];
  function partyPiece(id, words) {
    var span = document.createElement('span');
    span.className = 'party-name ' + id;
    span.textContent = words;
    return span;
  }
  function drawChoices(content, choices) {
    currentChoices = choices;
    if (!choices.length) return;
    var screen = Q.game_screen;
    var ul = document.createElement('ul');
    ul.className = 'choices';
    choices.forEach(function(choice) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#';
      choice.title.forEach(function(piece) {
        a.appendChild(typeof piece === 'string' ? document.createTextNode(piece)
          : partyPiece(piece[0], piece[1]));
      });
      li.appendChild(a);
      if (choice.subtitle) {
        var sub = document.createElement('div');
        sub.className = 'subtitle';
        sub.textContent = choice.subtitle;
        li.appendChild(sub);
      }
      li.onclick = function(evt) {
        evt.preventDefault();
        pickChoice(screen, choice);
      };
      ul.appendChild(li);
    });
    content.appendChild(ul);
  }

  // A pick only counts on the screen it was drawn for, and not within a
  // moment of the last pick, so a double press (or a click and a key
  // together) can't skip a page.
  var PICK_PAUSE_MS = 400;   // PLACEHOLDER
  var lastPick = 0;
  function pickChoice(screen, choice) {
    if (!showing || Q.game_screen !== screen) return;
    var now = Date.now();
    if (now - lastPick < PICK_PAUSE_MS) return;
    lastPick = now;
    choice.pick();
  }

  // Moves to another page: the pop-up box goes, the box is redrawn and
  // scrolled to the top.
  function goTo(screen) {
    window.keywords.hide();
    Q.game_screen = screen;
    drawScreen();
    contentElement().scrollTop = 0;
    screenElement().scrollTop = 0;
    fadeInScreen(screen);
  }
  // What a new page fades in (Round 35): everything inside the box on the
  // main screen's pages; after the election, only the results heading, the
  // table and the talks (with their divider and choice). Not the hemicycle,
  // which has its own entrance.
  function fadeInScreen(screen) {
    var content = contentElement();
    if (window.mainScreen.owns(screen)) {
      window.fadeIn(content.children);
    } else if (screen === 'election_results') {
      window.fadeIn(content.querySelectorAll('h2.results-heading, table.results-table, .government-talks'));
    }
  }

  // ---- After the results: the 1949 talks (Round 34) ----
  // Based on base game: election_1928.scene.dry → @post_election_1928 (the
  // coalition choices, each with a title and a subtitle). Everything stays on
  // the results page: Q.government_talks says how far the talks have gone,
  // and the talks are drawn under the results from Q alone (guide/tasks/round-34.md).
  // "Queerfront" (the choice) and "Querfront" (its response) are both the
  // owner's spellings.
  function leaderName() {
    return Q.spirit_suheil ? 'Manoly Suheil' : 'Frens Richter';
  }
  function openingText() {
    var paras = [
      'Thanks to our campaigning efforts and the stagnation of the nation following 16 years of USP dominance in all aspects of government and life, the people of Sordland have finally spoken and delivered us a mandate to govern. However, not all is well, as we have fallen just two seats from a majority.',
      'With President-elect ' + leaderName() + ' to be sworn in by Chief Justice Orso Hawker of the Supreme Court, we have secured the executive branch of government. Over the coming months, we will need to reach a coalition or toleration agreement with other MPs or Parties.'
    ];
    if (Q.faction_cooperated) {
      paras.push('However, we also must be careful about our own situation within the party. To cooperate with Stahler and the communist faction, as negotiated for the election of Manoly Suheil to the chairmanship, they received two seats for their most influential members within the PFJP. Over the coming months, we will most likely have to appease the communists, as any majority in the GNA would be extremely small. Additionally, there have been whispers within the communist faction itself about splitting completely from the PFJP. We need to remain vigilant and strategic if we want a stable majority.');
    }
    paras.push(
      'As the largest party, and having secured the Presidency, the mandate to form government rests on our shoulders. While it is natural for us to choose various independents to support us, we can also seek an agreement with the USP or NFP independents if necessary.',
      'Who should we start negotiations with to form government?'
    );
    return paras;
  }
  var TALK_RESPONSES = {
    usp: [
      'We have arrived at the negotiation table with representatives of the reformist faction in the United Sordland Party to reach an agreement they can take to the other factions in their party. Except\u2026 No representatives have shown up. Ever since our electoral victory, the USP has fallen into disarray, with Vice President Alphonso himself having remained out of the public eye since the election.',
      'It does not seem the USP is ready to reach any agreement with us until it resolves its own internal problems. It is also unlikely we could convince the party as a whole to reach any agreement with us, as the Sollist faction is believed to still maintain considerable influence, and they clearly hate us for simply existing.',
      'We must seek an agreement with someone else.'
    ],
    nfp: [
      'Excuse me? What? You aren\u2019t seriously considering trying to form an agreement with the NFP, are you? You know, the ultranationalist party that cares more about ethnicity, authority and obedience than anything else, right? The party that is the polar opposite of the PFJP? Are you telling me you want to form an agreement with THAT party?',
      'What are you? Some kind of \u201cSocial Fascist\u201d?'
    ],
    querfront: [
      'PLACEHOLDER TEXT (stop trying to be a social fascist. I know you\u2019re thirsty for Querfront yuri. But COME ON)'
    ],
    ind: [
      'PLACEHOLDER, Ima take a break right now from WRITING guh.'
    ]
  };
  function talkTo(stage) {
    return function() {
      if (stage === 'usp') Q.usp_talks_tried = 1;
      Q.government_talks = stage;
      redrawTalks(stage !== 'start');
    };
  }
  var TALK_CHOICES = {
    usp: { title: ['Reach out to the ', ['usp', 'United Sordland Party'], '.'],
           subtitle: 'We will attempt to form a Grand Coalition.', pick: talkTo('usp') },
    nfp: { title: ['Reach out to the ', ['nfp', 'National Front Party'], ' ', ['independents', 'independents'], '.'],
           subtitle: 'What?', pick: talkTo('nfp') },
    ind: { title: ['Reach out to the various ', ['independents', 'independents'], ' that won seats.'],
           subtitle: 'We will attempt to form a confidence and supply agreement.', pick: talkTo('ind') },
    querfront: { title: ['Yes! I want my glorious Queerfront to happen!'],
                 subtitle: 'intentionally misspelled. You Social Fascist\u2026', pick: talkTo('querfront') },
    end: { title: ['This option will not exist in the future.'],
           subtitle: 'because you\u2019re supposed to do negotiations.',
           pick: function() { goTo('main'); } }   // ends the event (rule 16)
  };
  // Which choices each stage offers, in order.
  var TALK_LISTS = {
    start: ['usp', 'nfp', 'ind'],
    usp: ['nfp', 'ind'],
    nfp: ['querfront', 'usp', 'ind'],
    querfront: ['end'],
    ind: ['end']
  };
  function talkChoices() {
    return TALK_LISTS[Q.government_talks].filter(function(id) {
      // The owner's overriding rule: once approached, the USP is never offered again.
      return !(id === 'usp' && Q.usp_talks_tried);
    }).map(function(id) { return TALK_CHOICES[id]; });
  }
  function addParagraphs(box, paras) {
    var first = null;
    paras.forEach(function(words) {
      var p = document.createElement('p');
      p.className = 'text-area';   // an area of text: keywords appear here by themselves
      p.textContent = words;
      box.appendChild(p);
      if (!first) first = p;
    });
    return first;
  }
  // Draws the talks into their container from Q. Gives back the response's
  // first paragraph (or null).
  function drawTalks(box) {
    box.innerHTML = '';
    if (!Q.government_talks) {
      drawChoices(box, [{ title: [['pfjp', 'PFJP'], ' Minority Government'],
                          subtitle: 'Despite our best efforts, we fell short of a majority.',
                          pick: talkTo('start') }]);
      return null;
    }
    addParagraphs(box, openingText());
    var first = null;
    if (TALK_RESPONSES[Q.government_talks]) {
      // The divider before the response (Round 35). No response, no line.
      var rule = document.createElement('hr');
      rule.className = 'talk-rule';
      box.appendChild(rule);
      first = addParagraphs(box, TALK_RESPONSES[Q.government_talks]);
    }
    drawChoices(box, talkChoices());
    return first;
  }
  // A pick redraws only the talks: no hemicycle replay, no jump to the top.
  // The page doesn't move, except when a replaced response now starts above
  // the visible area (or under the top menu): then its first line goes to
  // just below the top menu.
  function redrawTalks(hasResponse) {
    window.keywords.hide();
    var box = contentElement().querySelector('.government-talks');
    if (!box) return;
    var first = drawTalks(box);
    // What's new fades in (Round 35): after the first pick, everything in the
    // talks (the divider above them is already there); after a later pick, the
    // divider before the response and all that follows it, not the opening text.
    var rule = box.querySelector('hr.talk-rule');
    if (!rule) {
      window.fadeIn(box.children);
    } else {
      var fresh = [];
      for (var node = rule; node; node = node.nextElementSibling) fresh.push(node);
      window.fadeIn(fresh);
    }
    window.hud.update();   // the side panel's Debug tab (USP talks tried)
    if (hasResponse && first) {
      var menu = document.getElementById('header-links');
      var limit = Math.max(0, menu ? menu.getBoundingClientRect().bottom : 0);
      var gap = 8;   // PLACEHOLDER: room above the first line, in pixels
      var top = first.getBoundingClientRect().top;
      if (top < limit) {
        // The box scrolls first if it can, then the game screen.
        [contentElement(), screenElement()].forEach(function(scroller) {
          var shift = first.getBoundingClientRect().top - limit - gap;
          if (shift < 0 && scroller.scrollTop > 0) scroller.scrollTop += shift;
        });
      }
    }
  }

  // ---- The results ----
  // Based on base game: election_1928.scene.dry → @post_election_1928, its
  // on-display (the hemicycle) and "= Election results" down to the table.
  // The coalitions and the small graph buttons are left out; the one choice
  // under the table is Round 34's talks (drawTalks).
  var PARTY_NAMES = { pfjp: 'PFJP', usp: 'USP', nfp: 'NFP', wpb: 'WPB', ind: 'IND' };
  var PLAYER_PARTY = 'pfjp';   // bold row, as the base game does for the player's party

  // DSD's change cell (Rounds 13 and 14, guide/elections.md): `now` and
  // `before` are percentages; a party with no previous result counts as 0.
  // The change in points, rounded to one decimal first: 1 or more up, the
  // green arrow; 1 or more down, the red arrow; less than 1, the equals sign.
  // No % sign and no minus sign (the arrow says which way), as in DSD.
  var CHANGE_ICONS = {
    up:   { src: 'assets/img/arrow_up.png',   alt: 'Increase' },
    down: { src: 'assets/img/arrow_down.png', alt: 'Decrease' },
    same: { src: 'assets/img/equals.png',     alt: 'No change' }
  };
  function changeCell(now, before) {
    var td = document.createElement('td');
    if (before === undefined || before === null) before = 0;
    var change = Math.round((now - before) * 10) / 10;
    var icon = change >= 1 ? CHANGE_ICONS.up : (change <= -1 ? CHANGE_ICONS.down : CHANGE_ICONS.same);
    var img = document.createElement('img');
    img.className = 'change-icon';
    img.src = icon.src;
    img.alt = icon.alt;
    td.appendChild(img);
    td.appendChild(document.createTextNode(' ' + oneDecimal(Math.abs(change))));
    return td;
  }
  // Always one decimal place (the owner's rule): 34 shows as "34.0",
  // 27.94 as "27.9".
  function oneDecimal(x) {
    return (Math.round(x * 10) / 10).toFixed(1);
  }
  function seatShare(seats) {
    return seats / Q.seats_total * 100;
  }

  function drawResults(content) {
    var h2 = document.createElement('h2');
    h2.className = 'results-heading';
    h2.textContent = 'Election results';
    content.appendChild(h2);

    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('id', 'gna');   // the base game's hemicycle svg
    svg.style.width = '500px';
    svg.style.height = '250px';
    content.appendChild(svg);

    // Based on base game: the results <table> (Party, Vote share, % Change),
    // in DSD's format: shares as XX.XX%, the seats as a share of the 250,
    // and each change against the previous election (Q.old_results).
    var now = Q.last_results;
    var before = Q.old_results || { vote_pct: {}, seats: {} };
    var table = document.createElement('table');
    table.className = 'results-table';
    var head = document.createElement('tr');
    ['Party', 'Vote share', '% Change', 'GNA Seats', '% Change'].forEach(function(label) {
      var td = document.createElement('td');
      td.textContent = label;
      head.appendChild(td);
    });
    table.appendChild(head);
    Q.parties.forEach(function(p) {   // the table uses Q.parties; the hemicycle uses Q.parliament_order
      var tr = document.createElement('tr');
      if (p === PLAYER_PARTY) tr.className = 'player-party';
      var name = document.createElement('td');
      var box = document.createElement('div');
      box.className = 'box ' + p;   // the same colour as the party's seats
      name.appendChild(box);
      // The abbreviation in the party's colour (guide/parties.md).
      name.appendChild(document.createTextNode(' '));
      var abbr = document.createElement('span');
      abbr.className = 'party-name ' + p;
      abbr.textContent = PARTY_NAMES[p] || p.toUpperCase();
      name.appendChild(abbr);
      name.appendChild(document.createTextNode(':'));
      tr.appendChild(name);

      var vote = document.createElement('td');
      vote.textContent = oneDecimal(now.vote_pct[p]) + '%';
      tr.appendChild(vote);
      tr.appendChild(changeCell(now.vote_pct[p], before.vote_pct[p]));
      var seats = document.createElement('td');
      seats.textContent = String(now.seats[p]);   // the seat count itself
      tr.appendChild(seats);
      var oldSeats = before.seats[p];
      tr.appendChild(changeCell(seatShare(now.seats[p]),
        (oldSeats === undefined || oldSeats === null) ? undefined : seatShare(oldSeats)));
      table.appendChild(tr);
    });
    content.appendChild(table);

    drawHemicycle(svg);
  }

  // Based on base game: @post_election_1928 → on-display. The real seats
  // (Q[p + '_seats'], 250 in all), not the base game's vote share × 5.
  function drawHemicycle(svg) {
    if (!window.d3 || !d3.parliament) return;
    // The owner's left-to-right order (Q.parliament_order), keeping only the
    // parties that exist (Q.parties); any party missing from the order goes
    // at the end, so a future party can't vanish.
    var order = (Q.parliament_order || []).filter(function(p) {
      return Q.parties.indexOf(p) !== -1;
    });
    Q.parties.forEach(function(p) {
      if (order.indexOf(p) === -1) order.push(p);
    });
    var data = order.map(function(p) {
      var name = PARTY_NAMES[p] || p.toUpperCase();
      return { id: p, legend: name, name: name, seats: Q[p + '_seats'] };
    }).filter(function(d) { return d.seats > 0; });   // the library would give a party with 0 seats one seat
    var width = 500;
    var height = 500;
    // The base game's narrow-screen rule: if the box is narrower than the
    // drawing, shrink it. The base game compares the box's outer width
    // (offsetWidth) with width - 50; ours measures the room inside the box's
    // padding, so the drawing is never cut off.
    var content = contentElement();
    var style = getComputedStyle(content);
    var room = content.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    if (room < width) {
      width = Math.floor(room);
      height = width;
      svg.style.width = width + 'px';
      svg.style.height = width / 2 + 'px';
    }
    var parliament = d3.parliament();
    parliament.width(width).height(height).innerRadiusCoef(0.4);
    // The base game's entrance: the seats grow out from the centre.
    parliament.enter.fromCenter(true).smallToBig(true);
    parliament.exit.toCenter(false).bigToSmall(true);
    d3.select(svg).datum(data).call(parliament);
  }

  // "May we do our best...": the scripted 1949 election (js/election.js), then
  // the results. A second press (a click and key 1 together) does nothing.
  function holdElection() {
    if (!showing || Q.game_screen !== 'election_event') return;
    runElection1949();
    // Round 30: 126 seats or more is a majority.
    Q.pfjp_position = Q.pfjp_seats >= Q.seats_for_majority ? 'majority_government' : 'minority_government';
    goTo('election_results');
  }

  // An overlay (Options, Save/Load, the New Game question) is open.
  function overlayOpen() {
    var overlays = document.querySelectorAll('.overlay');
    for (var i = 0; i < overlays.length; i++) {
      if (getComputedStyle(overlays[i]).display !== 'none') return true;
    }
    return false;
  }

  // Keys 1, 2 and 3 pick the first, second and third choice on whichever
  // screen shows, like the prologue's choices (3 since Round 34's talks).
  document.addEventListener('keydown', function(evt) {
    if (!showing || evt.ctrlKey || evt.metaKey || evt.altKey || evt.repeat) return;
    if ((evt.key !== '1' && evt.key !== '2' && evt.key !== '3') || overlayOpen()) return;
    var choice = currentChoices[Number(evt.key) - 1];
    if (!choice) return;
    evt.preventDefault();
    pickChoice(Q.game_screen, choice);
  });

  // Moves the box onto the game screen, centred, or back under the menu's title.
  function moveBoxToGame() {
    var content = contentElement();
    content.classList.remove('faded-out', 'menu-box', 'achievements-box');
    content.classList.add('page-box', 'game-box');   // game-box: the parchment look
    document.getElementById('game-centre').appendChild(content);
  }
  function moveBoxToMenu() {
    var content = contentElement();
    content.classList.remove('game-box');   // back to the menu's own look
    content.innerHTML = '';
    content.style.transition = '';
    content.style.opacity = '';
    // Hidden like the rest of the Intro UI; New Game's menu fades it back in.
    content.classList.add('faded-out');
    document.getElementById('intro-banner').insertAdjacentElement('afterend', content);
  }

  window.game = {
    isShowing: function() { return showing; },
    // Draws the current screen again from Q (Round 31: for console checks
    // such as Q.pfjp_position = 'opposition'; game.redraw()).
    redraw: function() { if (showing) drawScreen(); },
    // Opens a screen from outside the box (the Advisor Action button, Round 31).
    goTo: function(screen) { if (showing) goTo(screen); },

    // The game screen (the map), shown empty under the prologue while it
    // fades out (js/prologue.js → end), so nothing else shows through. The
    // status bar and portrait wait to fade in with the box (begin).
    showBlack: function() {
      clearTimeout(fadeTimer);
      document.getElementById('ui-notice').hidden = true;   // TEMPORARY (Round 34)
      ['hud', 'leader-portrait'].forEach(function(id) {
        var part = document.getElementById(id);
        part.style.transition = 'none';
        part.style.opacity = 0;
      });
      // The side panel (Round 17) and the tab bar (Round 18) wait for the results:
      // they fade in then (js/panel.js). Hidden at once, with no fade out.
      ['side-panel', 'hud-bar'].forEach(function(id) {
        var part = document.getElementById(id);
        part.style.transition = 'none';
        part.classList.add('panel-hidden');
        void part.offsetWidth;
        part.style.transition = '';
      });
      var el = screenElement();
      el.style.transition = 'none';
      el.style.opacity = 1;
      el.style.display = 'block';
      showing = true;
    },

    // The game begins (called by js/prologue.js once the prologue is black).
    // Not "startGame": window.startGame is the menu's Start Game button.
    begin: function() {
      window.game.showBlack();
      Q.game_started = 1;
      // The screen name the save code uses (js/saves.js). Saving stays off.
      window.currentScreenName = 'game';
      // The base game's in_election: set while the election event shows;
      // finishElection (js/election.js) sets it back to 0.
      Q.game_screen = 'election_event';
      Q.in_election = 1;

      moveBoxToGame();
      // USP's and WPB's relations are the owner's starting numbers plus the
      // prologue's choices (Round 24; WPB's replaced Bludish Opinion). From the
      // base, not +=, so they can't be added twice.
      Q.usp_relation = Q.usp_relation_base + (Q.usp_relations || 0);
      Q.wpb_relation = Q.wpb_relation_base + (Q.wpb_relations || 0);
      window.panel.start();   // the President and Speaker (Round 17), before the first draw
      drawScreen();
      // The box, the status bar and the portrait fade in together over about
      // 1 s. The map is simply there.
      [contentElement(), document.getElementById('hud'),
       document.getElementById('leader-portrait')].forEach(function(el) {
        el.style.transition = 'none';
        el.style.opacity = 0;
        void el.offsetWidth;
        el.style.transition = 'opacity ' + FADE_IN_MS + 'ms ease';
        el.style.opacity = 1;
      });
      screenElement().scrollTop = 0;
    },

    // New Game: fades the game screen out, then runs `done`.
    hide: function(done) {
      clearTimeout(fadeTimer);
      var el = screenElement();
      var finish = function() {
        el.style.display = 'none';
        el.style.transition = '';
        if (document.getElementById('game-centre').contains(contentElement())) {
          moveBoxToMenu();
        }
        showing = false;
        document.body.classList.remove('in-game');
        window.currentScreenName = 'Introduction';
        // The Merkopa video comes back.
        window.applySettings();
        if (done) done();
      };
      if (el.style.display !== 'none') {
        el.style.transition = 'opacity ' + FADE_OUT_MS + 'ms ease';
        void el.offsetWidth;
        el.style.opacity = 0;
        fadeTimer = setTimeout(finish, FADE_OUT_MS);
      } else {
        finish();
      }
    }
  };
}());
