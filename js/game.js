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
      drawChoices(content, [resultsChoice()]);
    } else if (PAGES[Q.game_screen]) {
      // The pages after the results (Round 30): the heading, the text, the choices.
      var page = PAGES[Q.game_screen];
      page.text().forEach(function(words) {
        var para = document.createElement('p');
        para.className = 'text-area';
        para.textContent = words;
        content.appendChild(para);
      });
      drawChoices(content, page.choices());
    }
  }

  // Based on base game: ul.choices, each li with its title and, when given,
  // div.subtitle (the small print). A title is a list of pieces: words, or
  // [party id, words] for a coloured party name (choices aren't text areas,
  // so the colours are built here; Round 30). currentChoices is what keys 1
  // and 2 pick.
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
  }

  // ---- After the results (Round 30) ----
  // Based on base game: election_1928.scene.dry → @post_election_1928 (the
  // coalition choices, each with a title and a subtitle).
  function resultsChoice() {
    var share = oneDecimal(seatShare(Q.pfjp_seats));
    if (Q.pfjp_seats >= Q.seats_for_majority) {
      return { title: [['pfjp', 'PFJP'], ' Majority alone (' + share + '%)'],
               subtitle: 'We have been given the mandate to reform Sordland.',
               pick: function() { goTo('majority_alone'); } };
    }
    return { title: [['pfjp', 'PFJP'], ' Minority (' + share + '%)'],
             subtitle: 'Despite our best efforts, we came short by one seat.',
             pick: function() { goTo('minority'); } };
  }
  var BATTLE = 'The battle has only just begun.';   // the owner's words
  function toMain() {
    // Round 31: back to the main screen (it replaced Round 30's after_election).
    return [{ title: [BATTLE], pick: function() { goTo('main'); } }];
  }
  // The majority's text (the owner's, five paragraphs).
  function majorityText() {
    var margin = (Q.pfjp_seats - Q.seats_for_majority + 1) === 1 ? '1 seat'
      : (Q.pfjp_seats - Q.seats_for_majority + 1) + ' seats';
    var leader = Q.spirit_suheil ? 'Manoly Suheil' : 'Frens Richter';
    var communist = Q.faction_cooperated
      ? ', particularly about the communist faction within the party. As a part of our negotiations with Stahler to secure their support in the leadership election, he was granted top priority in the candidate list for the GNA and elected as a Member of Parliament alongside PLACEHOLDER TEXT. It would be wise of us to ensure we are able to keep him satisfied with our policy decisions; it seems there have been some talks about the potential of a split from the PFJP'
      : '';
    return [
      'The people of Sordland have finally voiced their desire for a new start within this glorious nation. Thanks to them, we have secured a majority in the Grand National Assembly, albeit by a narrow margin of ' + margin + '. However, this should not deter the reformist spirit that our party has united under going into this election. It will, however, without a doubt, raise significant concerns about party discipline' + communist + '.',
      'While it is certainly good news for us that the tyranny of the USP has finally come crashing down, we still have a tremendous amount of work to do. It is unfortunate that Tarquin Soll\u2019s 16 years in power have allowed a significant consolidation of power among a few elite individuals who we believe will try to pull the strings of their puppets to hamper our reforms.',
      'While we are not entirely sure how far the deep state extends, we believe it reaches deep into the Supreme Court, the military, the economy, and the police.',
      'Over the next four years, we must balance reforming Sordland with delivering a popular policy to the people to ensure we are elected once more to govern. Once the Presidency is handed over to ' + leader + ' in January, we will finally be able to begin our reforms. Over the next few years, we must remain vigilant and remember what we are fighting for.',
      'Greci Sordland!'
    ];
  }
  function placeholderText() { return ['PLACEHOLDER TEXT']; }
  // Each page: its paragraphs and its choices (Q.game_screen → page).
  var PAGES = {
    minority: {
      text: placeholderText,
      choices: function() {
        return [
          { title: ['Secure a toleration agreement with the various ', ['independents', 'Independents'], '.'],
            pick: function() { Q.toleration_partner = 'ind'; goTo('toleration_ind'); } },
          { title: ['Secure a toleration agreement with the ', ['wpb', 'Worker\u2019s Party of Bludia'], '.'],
            pick: function() { Q.toleration_partner = 'wpb'; goTo('toleration_wpb'); } }
        ];
      }
    },
    toleration_ind: { text: placeholderText, choices: toMain },
    toleration_wpb: { text: placeholderText, choices: toMain },
    majority_alone: { text: majorityText, choices: toMain }
  };

  // ---- The results ----
  // Based on base game: election_1928.scene.dry → @post_election_1928, its
  // on-display (the hemicycle) and "= Election results" down to the table.
  // The coalitions and the small graph buttons are left out; the one choice
  // under the table is Round 30's (resultsChoice).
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
    });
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

  // Keys 1 and 2 pick the first and second choice on whichever screen shows,
  // like the prologue's choices.
  document.addEventListener('keydown', function(evt) {
    if (!showing || evt.ctrlKey || evt.metaKey || evt.altKey || evt.repeat) return;
    if ((evt.key !== '1' && evt.key !== '2') || overlayOpen()) return;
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
