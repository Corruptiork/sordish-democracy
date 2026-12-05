// The side panel in the left "roots" column (Round 17, changed by Round 18,
// guide/side-panel.md): five tabs (Main, Politics, Defence, Polls, Situations)
// in the top-left bar, the crest that hides and shows them, and the panel,
// all drawn from Q.
// Based on base game: source/scenes/status.scene.dry and #stats_sidebar
// (out/html/index.html), as Dynamic Social Democracy shows them.
//
// Not an area of text: no keywords here (never the class text-area). Text is
// set with textContent, never innerHTML. Party names are coloured by this
// file's own code (<span class="party-name pfjp">), except in headings (one
// exception: the PFJP in "Internal factions of the PFJP"). Everything the
// panel remembers (the tab, the open dropboxes, whether the crest hid it) is
// in Q, so a save is still just Q.
(function() {
  'use strict';

  // The parties the panel lists (guide/side-panel.md). ideology and leader are the owner's words;
  // a missing leader shows PLACEHOLDER TEXT.
  var PANEL_PARTIES = {
    ind:     { abbr: 'IND',     ideology: 'Centre-left to centre-right', leader: 'No Leader' },
    wpb:     { abbr: 'WPB',     ideology: 'Regional, Left' },
    bfp:     { abbr: 'BFP',     ideology: 'Regional, Left' },
    cps:     { abbr: 'CPS',     ideology: 'Communism with Sordish characteristics' },
    swfp:    { abbr: 'SWFP',    ideology: 'Syndicalism' },
    slp:     { abbr: 'SLP',     ideology: 'Left Libertarian' },
    pfjp:    { abbr: 'PFJP' },   // the player's party: not in the relations or leadership lists
    zvp:     { abbr: 'ZVP',     ideology: 'Centre-right' },
    usp:     { abbr: 'USP',     ideology: 'Alphonso Reformism' },
    nfp:     { abbr: 'NFP',     ideology: 'Ultranationalism' },
    nsdaaap: { abbr: 'NSDAAAP', ideology: 'National Sollism' }
  };

  var TABS = [
    { id: 'main',       label: 'Main' },
    { id: 'politics',   label: 'Politics' },
    { id: 'defence',    label: 'Defence' },
    { id: 'polls',      label: 'Polls' },
    { id: 'situations', label: 'Situations' },
    { id: 'debug',      label: 'Debug' }      // Round 28: the owner's hidden values
  ];
  var TABS_IN_ROW_1 = 3;   // the owner (Round 20): Main, Politics, Defence over Polls, Situations (and Debug, Round 28)

  // Q.pfjp_position → the words shown (the owner's).
  var POSITIONS = {
    majority_government: 'Majority Government',
    minority_government: 'Minority Government',
    toleration: 'Toleration',
    opposition: 'Opposition'
  };

  // Based on base game: the month qdisplay.
  var MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
    'August', 'September', 'October', 'November', 'December'];

  var PLACEHOLDER = 'PLACEHOLDER TEXT';
  var PLAYER_PARTY = 'pfjp';

  // ---- Small drawing helpers ----
  function el(tag, className, text) {
    var e = document.createElement(tag);
    if (className) e.className = className;
    if (text !== undefined && text !== null) e.textContent = text;
    return e;
  }
  function text(s) {
    return document.createTextNode(s);
  }
  function abbr(p) {
    return PANEL_PARTIES[p] ? PANEL_PARTIES[p].abbr : p.toUpperCase();
  }
  // A party's abbreviation (or any words) in its colour (IND too, Round 20:
  // its colour is set in the panel only).
  function partySpan(p, words, bold) {
    var span = el(bold ? 'b' : 'span', 'party-name ' + p,
      words === undefined ? abbr(p) : words);
    return span;
  }
  // The state's forces' names in grey, bold and outlined like a party (Round 26).
  function forceName(words) { return el('b', 'party-name forces', words); }
  function line(parts) {
    var p = el('p', 'panel-line');
    parts.forEach(function(part) {
      p.appendChild(typeof part === 'string' ? text(part) : part);
    });
    return p;
  }
  // What comes after a label's colon, in the titles' beige (the owner, Round 24:
  // "do this for everything past an :"). A party span inside keeps its colour.
  function value(parts) {
    var span = el('span', 'panel-value');
    [].concat(parts).forEach(function(part) {
      span.appendChild(typeof part === 'string' ? text(part) : part);
    });
    return span;
  }
  // Headings are titles, so plain; a heading may take pieces (text and spans)
  // for the one coloured party name the owner asked for (Round 18).
  function heading(parts) {
    if (typeof parts === 'string') return el('h3', 'panel-heading', parts);
    var h = el('h3', 'panel-heading');
    parts.forEach(function(part) {
      h.appendChild(typeof part === 'string' ? text(part) : part);
    });
    return h;
  }
  function oneDecimal(x) {
    return (Math.round(x * 10) / 10).toFixed(1);
  }
  function monthYear(month, year) {
    return (MONTHS[month - 1] || PLACEHOLDER) + ' ' + year;
  }
  // The relationship scale. Based on base game: source/qdisplays/relationships.qdisplay.dry.
  // The base engine counts a boundary number as the lower band (Round 24): 5 is
  // hostile, 6 frigid, 75 very friendly.
  function relationWord(x) {
    if (x === null || x === undefined) return PLACEHOLDER;
    if (x <= 5) return 'hostile';
    if (x <= 14.9) return 'frigid';
    if (x <= 29.9) return 'cold';
    if (x <= 39.9) return 'cool';
    if (x <= 54.9) return 'neutral';
    if (x <= 64.9) return 'warm';
    if (x <= 74.9) return 'friendly';
    return 'very friendly';
  }

  // Based on base game: source/qdisplays/militancy.qdisplay.dry and
  // loyalty.qdisplay.dry. A boundary number is the lower band (Round 25).
  function militancyWord(x) {
    if (x <= 0.05) return 'Nonexistent';
    if (x <= 0.14) return 'Very low';
    if (x <= 0.24) return 'Low';
    if (x <= 0.44) return 'Medium-low';
    if (x <= 0.69) return 'Medium';
    if (x <= 1) return 'High';
    return 'Very high';
  }
  function loyaltyWord(x) {
    if (x <= 0.06) return 'completely disloyal';
    if (x <= 0.19) return 'very disloyal';
    if (x <= 0.31) return 'generally disloyal';
    if (x <= 0.41) return 'mostly disloyal';
    if (x <= 0.54) return 'divided';
    if (x <= 0.71) return 'mostly loyal';
    if (x <= 0.95) return 'generally loyal';
    return 'completely loyal';
  }
  function thousands(x) {
    return (Number(x) || 0).toFixed(1) + ' thousand';
  }

  // ---- Orders ----
  // The parties in the owner's order, left to right on the screen, with any
  // party missing from the order added at the end (so one can't vanish).
  function screenOrder() {
    var order = (Q.parliament_order || []).slice();
    Object.keys(PANEL_PARTIES).forEach(function(p) {
      if (order.indexOf(p) === -1) order.push(p);
    });
    Q.parties.forEach(function(p) {
      if (order.indexOf(p) === -1) order.push(p);
    });
    return order;
  }
  // The left of politics to the right (the Politics tab's lists and the dropboxes).
  function politicsOrder() {
    return screenOrder().reverse();
  }
  function isFormed(p) {
    return Q.parties.indexOf(p) !== -1;
  }
  function formedWord(p) {
    return (Q.banned_parties || []).indexOf(p) !== -1 ? 'banned' : 'not formed';
  }

  // The "not formed" dropbox (the owner's; new look in Round 18). Closed, it is
  // a slim bar with only an arrow (drawn in CSS); open, the semi-title
  // "Not formed or banned" and the parties. Its open state is in
  // Q.panel_open[key], so a redraw never closes it. Not drawn when empty.
  function dropbox(key, lines) {
    if (!lines.length) return null;
    var details = el('details', 'panel-dropbox');
    details.open = !!(Q.panel_open && Q.panel_open[key]);
    var summary = el('summary');
    summary.title = 'Not formed or banned';
    summary.setAttribute('aria-label', 'Not formed or banned');
    details.appendChild(summary);
    var inner = el('div', 'panel-dropbox-body');
    inner.appendChild(el('p', 'panel-dropbox-title', 'Not formed or banned'));
    lines.forEach(function(l) { inner.appendChild(l); });
    details.appendChild(inner);
    details.addEventListener('toggle', function() {
      if (!Q.panel_open) Q.panel_open = {};
      // Only the player's click fades the parties in, not a redraw of an open one.
      if (details.open && !Q.panel_open[key]) details.classList.add('opening');
      Q.panel_open[key] = details.open;
    });
    return details;
  }

  // ---- The Main tab ----
  function personLine(label, person) {
    if (!person) return line([label + ': ', value(PLACEHOLDER)]);
    return line([label + ': ', value([partySpan(person.party, person.name), ' (',
      partySpan(person.party, abbr(person.party), true), ')'])]);
  }

  // "x.x% (n seats)": a share of the whole GNA, one decimal, and the seats.
  function seatText(seats) {
    var pct = Q.seats_total ? seats / Q.seats_total * 100 : 0;
    return oneDecimal(pct) + '% (' + seats + (seats === 1 ? ' seat' : ' seats') + ')';
  }
  // A party's Left / Centre / Right seats. Q.gna_factions[party] (in seats)
  // when it exists (later); until then the seats split into three, the
  // biggest group first (PLACEHOLDER: the owner hasn't given the factions).
  function factionSeats(p, seats) {
    var given = Q.gna_factions && Q.gna_factions[p];
    if (given) return given;
    var base = Math.floor(seats / 3);
    var extra = seats % 3;
    return { left: base + (extra > 0 ? 1 : 0), centre: base + (extra > 1 ? 1 : 0), right: base };
  }

  // What the player has just opened ('gna:usp', 'relation:wpb'): only that
  // click fades it in, not a later redraw (Round 20).
  var justOpened = null;

  // A party abbreviation that shows or hides a line or lines under it. The GNA
  // composition (the owner, Round 20: "if the player clicks the party
  // abbreviation it reveals its factions composition") and inter-party
  // relations (Round 24: "the same thing ... Instead this time it shows the
  // number"). The open parties are in Q[listKey] (Q.gna_open,
  // Q.relations_open), so a redraw or a save keeps them; several can be open.
  function partyToggle(kind, listKey, p) {
    var list = Array.isArray(Q[listKey]) ? Q[listKey] : [];
    var open = list.indexOf(p) !== -1;
    var button = el('button', 'party-name ' + p + ' panel-' + kind + '-toggle', abbr(p));
    button.type = 'button';
    button.id = kind + '-toggle-' + p;
    button.setAttribute('aria-expanded', open ? 'true' : 'false');
    button.setAttribute('aria-controls', kind + '-' + (kind === 'gna' ? 'factions' : 'number') + '-' + p);
    button.addEventListener('click', function() {
      var now = Array.isArray(Q[listKey]) ? Q[listKey].slice() : [];
      var i = now.indexOf(p);
      if (i === -1) {
        now.push(p);
        justOpened = kind + ':' + p;
      } else {
        now.splice(i, 1);
      }
      Q[listKey] = now;
      update();   // keeps the scroll position
      justOpened = null;
      var again = document.getElementById(kind + '-toggle-' + p);
      if (again) again.focus();
    });
    return button;
  }
  // The block under a toggle (the GNA's classes, so spacing, indent and fade match).
  function openBlock(id, open, justKey) {
    var block = el('div', 'panel-seats-factions' + (justOpened === justKey ? ' opening' : ''));
    block.id = id;
    block.hidden = !open;
    return block;
  }

  // The GNA composition (the owner's, Rounds 18 and 20): a list from top to
  // bottom in the hemicycle's order (the right of politics at the top, IND
  // last, under WPB). A party's Left, Centre and Right show only after the
  // player clicks its abbreviation. IND has no factions and is not a button.
  function drawGna(body) {
    body.appendChild(el('h4', 'panel-subheading panel-rule-full', 'GNA composition'));   // the owner's small title (Round 21), with a full-length line (the owner, after Round 29)
    var openList = Array.isArray(Q.gna_open) ? Q.gna_open : [];
    screenOrder().filter(isFormed).forEach(function(p) {
      var seats = Q[p + '_seats'] || 0;
      var block = el('div', 'panel-seats');
      if (p === 'ind') {   // an independent has no factions (the owner): nothing to click
        block.appendChild(line([partySpan(p, abbr(p), true), ': ', value(seatText(seats))]));
        body.appendChild(block);
        return;
      }
      var open = openList.indexOf(p) !== -1;
      block.appendChild(line([partyToggle('gna', 'gna_open', p), ': ', value(seatText(seats))]));
      var factions = openBlock('gna-factions-' + p, open, 'gna:' + p);
      if (open) {
        var f = factionSeats(p, seats);
        [['Left', f.left], ['Centre', f.centre], ['Right', f.right]].forEach(function(pair) {
          var fl = line([pair[0] + ': ', value(seatText(pair[1] || 0))]);
          fl.classList.add('panel-seats-faction');
          factions.appendChild(fl);
        });
      }
      block.appendChild(factions);
      body.appendChild(block);
    });

    var lines = politicsOrder().filter(function(p) {
      return !isFormed(p) && PANEL_PARTIES[p];
    }).map(function(p) {
      return line([partySpan(p, abbr(p), true), ': ', value(formedWord(p))]);
    });
    var drop = dropbox('gna', lines);
    if (drop) body.appendChild(drop);
  }

  function drawMain(body) {
    body.appendChild(heading('Status'));
    // The date has no colon: the month stays green, the year is beige (the owner, Round 24).
    body.appendChild(line([(MONTHS[Q.month - 1] || PLACEHOLDER) + ' ', value(String(Q.year))]));
    body.appendChild(line(['Party funds: ', value(String(Q.party_funds))]));
    body.appendChild(line([partySpan(PLAYER_PARTY), ' position: ', value(POSITIONS[Q.pfjp_position] || PLACEHOLDER)]));
    body.appendChild(line(['Internal dissent: ', value(PLACEHOLDER)]));   // PLACEHOLDER: the owner will say how

    body.appendChild(heading('Government'));
    body.appendChild(personLine('President', Q.president));
    body.appendChild(personLine('Speaker', Q.speaker));
    drawGna(body);
    body.appendChild(line(['Next election: ', value(monthYear(Q.next_election_month, Q.next_election_year))]));
  }

  // ---- The Politics tab ----
  // The lists run from the left of politics to the right (Q.parliament_order
  // reversed). Formed parties are in the main list; the rest go in the dropbox.
  function drawList(body, key, include, drawLine, drawDropLine) {
    var parties = politicsOrder().filter(function(p) {
      return PANEL_PARTIES[p] && include(p);
    });
    parties.filter(isFormed).forEach(function(p) {
      body.appendChild(drawLine(p));
    });
    var drop = dropbox(key, parties.filter(function(p) {
      return !isFormed(p);
    }).map(drawDropLine));
    if (drop) body.appendChild(drop);
  }

  // Inter-party relations: every party but IND (no relationships) and PFJP (the player).
  // Round 24: the abbreviation shows the number one line below, as in the GNA composition.
  function relationLine(p) {
    var x = Q[p + '_relation'];
    var open = (Array.isArray(Q.relations_open) ? Q.relations_open : []).indexOf(p) !== -1;
    var block = el('div', 'panel-seats');
    block.appendChild(line([partyToggle('relation', 'relations_open', p), ': ', value(relationWord(x))]));
    var number = openBlock('relation-number-' + p, open, 'relation:' + p);
    if (open) {
      var shown = (x === null || x === undefined) ? PLACEHOLDER : String(Math.round(x * 10) / 10);
      var nl = line([value(shown)]);
      nl.classList.add('panel-seats-faction');
      number.appendChild(nl);
    }
    block.appendChild(number);
    return block;
  }
  function relationDropLine(p) {
    return line([partySpan(p, abbr(p), true), ': ', value(formedWord(p))]);
  }

  // Party leadership: every party but PFJP, as "ABBR: ideology (leader)".
  // Two lines in one paragraph: "ABBR: ideology", then the leader under it (Round 18).
  function leadershipLine(p) {
    var info = PANEL_PARTIES[p];
    return line([partySpan(p, abbr(p), true), ': ', value([info.ideology || PLACEHOLDER,
      el('br'), '(' + (info.leader || PLACEHOLDER) + ')'])]);
  }

  // The PFJP's factions (the owner's three, in this order).
  var FACTIONS = [
    { id: 'liberals',         name: 'Liberals' },
    { id: 'social_democrats', name: 'Social Democrats' },
    { id: 'communists',       name: 'Communists' }
  ];

  function drawPolitics(body) {
    body.appendChild(heading('Inter-party relations'));
    drawList(body, 'relations', function(p) {
      return p !== 'ind' && p !== PLAYER_PARTY;
    }, relationLine, relationDropLine);

    body.appendChild(heading('Party leadership'));
    drawList(body, 'leadership', function(p) {
      return p !== PLAYER_PARTY;
    }, leadershipLine, leadershipLine);

    // The one coloured party name in a heading (the owner, Round 18).
    body.appendChild(heading(['Internal factions of the ', partySpan(PLAYER_PARTY)]));
    FACTIONS.forEach(function(f) {
      if ((Q.factions_left || []).indexOf(f.id) !== -1) {
        body.appendChild(line([f.name + ': ', value('This faction has left the party')]));
      } else {
        // PLACEHOLDER: the owner will give each faction's strength and dissent.
        body.appendChild(line([f.name + ' strength: ', value(PLACEHOLDER), ', dissent: ', value(PLACEHOLDER)]));
      }
    });
  }

  // ---- The Defence tab (the owner's, Round 25) ----
  // The layout of DSD's Defence tab with the owner's Sordish names, in our dark
  // panel. Based on base game: source/scenes/status.scene.dry (@paramilitaries).
  var PARAMILITARIES = [
    { id: 'rep_youth',   name: 'Republican Youth Federation', party: 'pfjp', popup: true },
    { id: 'red_youth',   name: 'Red Youth',                   party: 'cps' },
    { id: 'young_sords', name: 'Young Sords',                 party: 'nfp' }
  ];

  // The hand-made pop-up word (the one exception to "no keywords in the
  // panel", copied from the owner's picture): the Republican Youth
  // Federation's name on its Strength line. Red Youth and Young Sords have
  // none (the owner: "do not need the dotted lines and popup box"). The keyword code's hover and CSS do the rest; Hover words Off turns
  // them off like any keyword. The panel is still not a text-area.
  function popupName(g) {
    var name = partySpan(g.party, g.name, true);
    name.classList.add('keyword');
    name.setAttribute('data-coloured', '');
    name.setAttribute('data-party', g.party);
    name.style.setProperty('--keyword-colour', 'var(--party-' + g.party + ')');
    name.keywordEntry = { summary: PLACEHOLDER };   // PLACEHOLDER: the owner will write each one
    return name;
  }

  // Not unlocked yet (the owner: "have [something] with low opacity cover the
  // entire thing with it saying 'This has not been unlocked'"): the lines
  // underneath show faintly and can't be hovered, tapped or tabbed to.
  function isUnlocked(id) {
    return !!(Q.defence_unlocked && Q.defence_unlocked[id] === true);
  }
  function lockable(id, lines) {
    if (isUnlocked(id)) return lines;
    var wrap = el('div', 'panel-locked');
    var content = el('div', 'panel-locked-content');
    content.setAttribute('inert', '');
    content.setAttribute('aria-hidden', 'true');
    lines.forEach(function(l) { content.appendChild(l); });
    wrap.appendChild(content);
    wrap.appendChild(el('div', 'panel-locked-cover', 'This has not been unlocked'));
    return [wrap];
  }
  function add(body, nodes) {
    nodes.forEach(function(n) { body.appendChild(n); });
  }

  function drawDefence(body) {
    body.appendChild(heading('Paramilitaries'));
    PARAMILITARIES.forEach(function(g) {
      var lines = [
        line([g.popup ? popupName(g) : partySpan(g.party, g.name, true), ' Strength: ',
          value(thousands(Q[g.id + '_strength']))]),
        line([partySpan(g.party, g.name, true), ' Militarisation: ',
          value(militancyWord(Q[g.id + '_militancy']))])
      ];
      add(body, g.id === 'rep_youth' ? lockable('rep_youth', lines) : lines);
    });

    body.appendChild(heading("The State's Strength"));
    body.appendChild(line([forceName('Sordish Armed Forces'), ': ', value(thousands(Q.armed_forces_strength) + ' troops.')]));
    body.appendChild(line([forceName('Sordish Armed Forces'), ' Loyalty: ', value(loyaltyWord(Q.armed_forces_loyalty))]));
    body.appendChild(line([forceName('State Police'), ': ', value(thousands(Q.state_police_strength) + ' members.')]));
    body.appendChild(line([forceName('State Police'), ' loyalty: ', value(loyaltyWord(Q.state_police_loyalty))]));
    add(body, lockable('secret_police',
      [line([forceName('Secret State Police'), ': ', value(thousands(Q.secret_police_strength) + ' members.')])]));
    add(body, lockable('anticorruption_police',
      [line([forceName('Anti-Corruption Police'), ': ', value(thousands(Q.anticorruption_police_strength) + ' members.')])]));
  }

  // ---- The Polls tab (Round 27) ----
  // Based on base game: source/scenes/status.scene.dry (@polls), laid out like
  // the owner's picture of DSD's Polls tab. The figures come from the
  // elections' formula, as the base game's @polls does (Round 29); the three
  // support lines are still placeholders.
  var DEMOGRAPHICS = { rural: 'Rural', blue_collar: 'Blue Collar', white_collar: 'White Collar',
    business_owners: 'Business Owners', retired: 'Retired', bluds: 'Bluds' };

  // Left of politics to the right, with the player's party first and IND last.
  function pollOrder() {
    var rest = politicsOrder().filter(function(p) {
      return isFormed(p) && p !== PLAYER_PARTY && p !== 'ind';
    });
    return [PLAYER_PARTY].concat(rest, isFormed('ind') ? ['ind'] : []);
  }
  function percent(x) {   // one decimal place (the owner, Round 29: "XX.X%")
    return oneDecimal(x || 0) + '%';
  }
  function drawPolls(body) {
    runElectionAlgorithm();
    body.appendChild(heading('Projected election results'));
    var note = line(['If the election were to be held now without bias:']);
    note.classList.add('panel-centred');
    body.appendChild(note);
    pollOrder().forEach(function(p) {
      body.appendChild(line([partySpan(p, abbr(p), true), ': ', value(percent(Q[p + '_vote_pct']))]));
    });
    body.appendChild(line(['Support for the ', partySpan('usp', 'Republic', true), ': ',
      value(percent(Q.support_republic))]));
    body.appendChild(line(['Support for ', partySpan(PLAYER_PARTY, 'Reform', true), ': ',
      value(percent(Q.support_reform))]));
    body.appendChild(line(['Support for ', partySpan('nfp', 'Nationalism', true), ': ',
      value(percent(Q.support_nationalism))]));

    body.appendChild(el('h4', 'panel-subheading', 'Detailed results for each demographic'));
    Q.classes.forEach(function(c) {
      var parts = [(DEMOGRAPHICS[c] || PLACEHOLDER) + ': '];
      pollOrder().forEach(function(p, i) {
        if (i > 0) parts.push(', ');
        parts.push(partySpan(p), ': ', value(percent(Q[c + '_' + p + '_normalised'])));
      });
      body.appendChild(line(parts));
    });
  }

  // ---- The Debug tab (Round 28) ----
  // The owner: "where I will keep all of the information I can readily see".
  // Each list holds one line per value, so a new value is one more entry.
  function signedPercent(x) {
    x = x || 0;
    return (x > 0 ? '+' : '') + x + '%';
  }
  function yesNo(x) {
    return x ? 'Yes' : 'No';
  }
  function pick(options) {   // [[flag, words], …] → the words of the first flag set, or None
    for (var i = 0; i < options.length; i++) {
      if (Q[options[i][0]]) return options[i][1];
    }
    return 'None';
  }
  var DEBUG_HIDDEN = [
    { label: ['Bludish voters from ', ['independents', 'Independents']], show: function() { return signedPercent(Q.bludish_voters_independents); } },
    { label: 'Communist faction tolerance', show: function() { return Q.communist_tolerance; } },
    { label: ['cps', ' relations when formed'], show: function() { return Q.cps_relations; } },
    { label: ['usp', ' relations from the prologue'], show: function() { return Q.usp_relations; } },
    { label: ['wpb', ' relations from the prologue'], show: function() { return Q.wpb_relations; } },
    { label: 'Leader\u2019s popular opinion', show: function() { return Q.popular_opinion; } },
    { label: 'Leader\u2019s faction and party negotiations', show: function() { return Q.negotiation; } },
    { label: 'Leader\u2019s economics', show: function() { return Q.economics; } },
    { label: 'Leader\u2019s international relations', show: function() { return Q.international_relations; } },
    { label: 'Liberal faction dissent', show: function() { return Q.liberal_dissent; } },
    { label: 'Social Democrat faction dissent', show: function() { return Q.social_democrat_dissent; } },
    { label: 'Operation Bear Trap tolerance', show: function() { return Q.bear_trap_tolerance; } }
  ];
  var DEBUG_PROLOGUE = [
    { label: 'Leader', show: function() { return pick([['spirit_richter', 'Richter'], ['spirit_suheil', 'Suheil']]); } },
    { label: 'Degree', show: function() {
      return pick([['degree_law', 'Law'], ['degree_business', 'Business'], ['degree_history', 'History']]); } },
    { label: 'Human rights group', show: function() { return yesNo(Q.society_human_rights); } },
    { label: 'Communist Faction', show: function() {
      return pick([['faction_cooperated', 'Cooperated'], ['faction_ignored', 'Ignored']]); } },
    { label: 'Denis Stahler picks', show: function() { return Q.communist_counter; } },
    { label: 'Prologue skipped', show: function() { return yesNo(Q.prologue_skipped); } }
  ];
  var DEBUG_GAME = [
    { label: 'Months since the start', show: function() { return Q.time; } },
    { label: 'Elections held', show: function() { return Q.n_elections; } },
    // Round 30: the 1949 minority's partner, coloured.
    { label: 'Toleration agreement', show: function() {
      if (Q.toleration_partner === 'ind') return partySpan('independents', 'Independents');
      if (Q.toleration_partner === 'wpb') return partySpan('wpb', 'WPB');
      return 'None';
    } }
  ];
  // A label is words, or [party id, words after it] with the party coloured,
  // or a list of pieces where [party id, words] is coloured (Round 30).
  function debugLine(item) {
    var label;
    if (typeof item.label === 'string') label = [item.label];
    else if (Array.isArray(item.label[1])) label = item.label.map(function(piece) {
      return typeof piece === 'string' ? piece : partySpan(piece[0], piece[1]);
    });
    else label = [partySpan(item.label[0]), item.label[1]];
    // What show() gives: words, or a node (a coloured party name, Round 30).
    var shown = item.show();
    return line(label.concat([': ', value(typeof shown === 'object' ? shown : String(shown))]));
  }
  function drawDebug(body) {
    [['Hidden values', DEBUG_HIDDEN], ['Prologue picks', DEBUG_PROLOGUE], ['Game', DEBUG_GAME]]
      .forEach(function(section) {
        body.appendChild(heading(section[0]));
        section[1].forEach(function(item) { body.appendChild(debugLine(item)); });
      });
  }

  // ---- The other tabs ----
  function drawPlaceholder(body) {
    body.appendChild(line([PLACEHOLDER]));
  }
  var DRAW = {
    main: drawMain,
    politics: drawPolitics,
    defence: drawDefence,
    polls: drawPolls,
    situations: drawPlaceholder,
    debug: drawDebug
  };

  // ---- Drawing ----
  function update() {
    var panel = document.getElementById('side-panel');
    var bar = document.getElementById('hud-bar');
    var tabs = document.getElementById('side-tabs');
    var body = document.getElementById('side-body');
    var crest = document.getElementById('hud-crest-button');
    if (!panel || !bar || !tabs || !body || !crest) return;

    // The tab bar and the panel only show once an election has been held
    // (they fade in with the results). Before that the crest does nothing.
    var held = !(Q.last_results === null || Q.last_results === undefined);
    panel.classList.toggle('panel-hidden', !held);
    bar.classList.toggle('panel-hidden', !held);
    crest.disabled = !held;
    // The crest hides and shows both (Round 18); the slides are in CSS.
    document.body.classList.toggle('roots-collapsed', !!Q.panel_collapsed);
    crest.setAttribute('aria-expanded', Q.panel_collapsed ? 'false' : 'true');

    // The tabs, on two rows (Round 20): Main, Politics, Defence / Polls, Situations.
    var rows = tabs.querySelectorAll('.tab-row');
    var active = DRAW[Q.panel_tab] ? Q.panel_tab : 'main';
    rows[0].textContent = '';
    rows[1].textContent = '';
    TABS.forEach(function(tab, i) {
      var button = el('button', 'panel-tab' + (tab.id === active ? ' active' : ''), tab.label);
      button.type = 'button';
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', tab.id === active ? 'true' : 'false');
      button.addEventListener('click', function() {
        Q.panel_tab = tab.id;
        update();
        body.scrollTop = 0;
      });
      rows[i < TABS_IN_ROW_1 ? 0 : 1].appendChild(button);
    });

    // No pop-up box is left behind when the panel redraws (Round 25).
    if (window.keywords) window.keywords.hide();
    var scroll = body.scrollTop;   // any other redraw keeps the scroll position
    body.textContent = '';
    DRAW[active](body);
    body.scrollTop = scroll;
  }

  // The President is the leader the player chose and the Speaker the other one,
  // both PFJP (the owner confirmed the Speaker is PFJP). Only
  // filled while still null, so a later round's change isn't undone.
  function start() {
    var leaders = (window.hud && window.hud.leaders) || [];
    var chosen = null;
    var other = null;
    leaders.forEach(function(l) {
      if (!chosen && Q[l.flag]) chosen = l;
    });
    if (!chosen) return;   // neither leader: both lines show PLACEHOLDER TEXT
    leaders.forEach(function(l) {
      if (!other && l !== chosen) other = l;
    });
    if (Q.president === null || Q.president === undefined) {
      Q.president = { name: chosen.name, party: PLAYER_PARTY };
    }
    if ((Q.speaker === null || Q.speaker === undefined) && other) {
      Q.speaker = { name: other.name, party: PLAYER_PARTY };
    }
  }

  // The crest button (Round 18): one listener, added once the page is there.
  document.addEventListener('DOMContentLoaded', function() {
    var crest = document.getElementById('hud-crest-button');
    if (!crest) return;
    crest.addEventListener('click', function() {
      Q.panel_collapsed = !Q.panel_collapsed;
      update();
    });
  });

  window.panel = { start: start, update: update, relationWord: relationWord };
}());
