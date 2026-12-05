// Elections: the vote formula, seat allocation and the scripted 1949 election.
// guide/elections.md has the owner's setup. Everything read and written here
// lives in Q and is JSON-safe.

// The vote formula.
// Based on base game: source/scenes/election_algorithm.scene.dry
// (the Q.old_demographics branch is left out: it isn't used).
function runElectionAlgorithm() {
  var c, party;

  // Normalised group voting amounts (0 to 100).
  for (var i = 0; i < Q.classes.length; i++) {
    c = Q.classes[i];
    var class_votes = 0;
    for (var j = 0; j < Q.parties.length; j++) {
      party = Q.parties[j];
      if (Q[c + '_' + party] < 0) {
        Q[c + '_' + party] = 0;
      }
      class_votes += Q[c + '_' + party];
    }
    for (j = 0; j < Q.parties.length; j++) {
      party = Q.parties[j];
      Q[c + '_' + party + '_normalised'] = 100 * Q[c + '_' + party] / class_votes;
      Q[c + '_' + party + '_display'] = Math.round(100 * Q[c + '_' + party] / class_votes);
    }
  }

  // 1. Support for each party: group size × normalised support.
  var total_support = 0;
  for (j = 0; j < Q.parties.length; j++) {
    party = Q.parties[j];
    var party_support = 0;
    for (i = 0; i < Q.classes.length; i++) {
      c = Q.classes[i];
      party_support += Q[c] * Q[c + '_' + party + '_normalised'];
    }
    Q[party + '_support'] = party_support;
    total_support += party_support;
  }

  // 2. Normalise support (a fraction), 3. round.
  for (j = 0; j < Q.parties.length; j++) {
    party = Q.parties[j];
    Q[party + '_normalised'] = Q[party + '_support'] / total_support;
    // The exact share in %, for the results table (Round 13; DSD's XX.XX%).
    Q[party + '_vote_pct'] = Q[party + '_normalised'] * 100;
    Q[party + '_votes_dec'] = Math.round(Q[party + '_normalised'] * 1000) / 10;
    if (Q.use_decimals) {
      Q[party + '_votes'] = Q[party + '_votes_dec'];
      Q[party + '_votes_disp'] = Q[party + '_votes'];
    } else {
      Q[party + '_votes'] = Math.round(Q[party + '_normalised'] * 100);
      Q[party + '_votes_disp'] = Q[party + '_votes_dec'].toFixed(1);
    }
  }
}

// Seats from votes (ours: the base game's seats are just the vote share).
// Threshold, independents at a tenth, D'Hondt. Pure: returns { party: seats }
// and changes nothing in Q.
function allocateSeats(seats) {
  var result = {};
  var eligible = [];
  for (var i = 0; i < Q.parties.length; i++) {
    var p = Q.parties[i];
    result[p] = 0;
    // Based on base game: @post_election_1928 → excluded if _votes < electoral_threshold.
    if (p === 'ind' || Q[p + '_votes'] >= Q.electoral_threshold) {
      var weight = Q[p + '_normalised'] * 100;
      if (p === 'ind') weight *= Q.ind_seat_weight;
      eligible.push({ party: p, weight: weight, order: i });
    }
  }
  if (eligible.length === 0) return result;

  for (var s = 0; s < seats; s++) {
    var best = null, bestQuotient = -1;
    for (var k = 0; k < eligible.length; k++) {
      var e = eligible[k];
      var quotient = e.weight / (result[e.party] + 1);
      // A tie goes to the larger weight, then to the party earlier in Q.parties
      // (eligible is already in Q.parties order, so a full tie keeps the first).
      if (quotient > bestQuotient ||
          (quotient === bestQuotient && e.weight > best.weight)) {
        best = e;
        bestQuotient = quotient;
      }
    }
    result[best.party] += 1;
  }
  return result;
}

// What happens after the vote: shares, changes, records and the next election.
// Based on base game: source/scenes/events/election_1928.scene.dry → @post_election_1928
// (the parts about the base game's own setting — coalitions, ministers,
// goals — are left out).
function finishElection(seats) {
  var p, i;
  for (i = 0; i < Q.parties.length; i++) {
    p = Q.parties[i];
    var old = Q[p + '_r'];
    Q['old_' + p + '_r'] = (old === undefined) ? null : old;
    Q[p + '_seats'] = seats[p];
    // _r is "share of the legislature", as in the base game, to 1 decimal.
    Q[p + '_r'] = Math.round(seats[p] / Q.seats_total * 1000) / 10;
    if (Q['old_' + p + '_r'] === null) {
      Q['change_' + p + '_r'] = null;
      Q['str_change_' + p] = null;
    } else {
      Q['change_' + p + '_r'] = Math.round((Q[p + '_r'] - Q['old_' + p + '_r']) * 10) / 10;
      var sign = Q['change_' + p + '_r'] > 0 ? '+' : '';
      Q['str_change_' + p] = sign + Q['change_' + p + '_r'];
    }
  }

  // The largest party (the base game hard-codes three of its own parties).
  Q.largest_party = Q.parties[0];
  for (i = 1; i < Q.parties.length; i++) {
    p = Q.parties[i];
    if (Q[p + '_seats'] > Q[Q.largest_party + '_seats']) Q.largest_party = p;
  }

  // The base game pushes { date: new Date(...) }; ours is plain numbers only.
  var record = { year: Q.year, month: Q.month, votes: {}, seats: {} };
  for (i = 0; i < Q.parties.length; i++) {
    p = Q.parties[i];
    record.votes[p] = Q[p + '_votes'];
    record.seats[p] = seats[p];
  }
  Q.election_records.push(record);

  // The results table's comparison (Round 13, guide/elections.md): the
  // election just held becomes the previous one, and this one is stored.
  // Plain numbers only.
  if (Q.last_results !== null) Q.old_results = Q.last_results;
  Q.last_results = { vote_pct: {}, seats: {} };
  for (i = 0; i < Q.parties.length; i++) {
    p = Q.parties[i];
    Q.last_results.vote_pct[p] = Q[p + '_vote_pct'];
    Q.last_results.seats[p] = seats[p];
  }

  Q.n_elections += 1;
  Q.in_election = 0;

  // The next election. Based on base game: set_next_election_time.scene.dry.
  var months_to_election = 48;   // the owner: four years from the first election
  Q.next_election_time = Q.time + months_to_election;
  var m = Q.month + months_to_election;
  Q.next_election_year = Q.year + Math.floor((m - 1) / 12);
  Q.next_election_month = ((m - 1) % 12) + 1;
}

// 1949 (the owner, Round 29): the votes are the projected results, with the
// prologue's Bludish voters counted and no bias. NFP and WPB keep the owner's
// 3 and 4 seats, and the other 243 follow the seat rules (D'Hondt), with no
// scripted top-up for the PFJP (removed by the owner after Round 29).
// Later elections will be the projected results plus bias (not given yet).
function runElection1949() {
  applyBludishVoters();   // before the vote now, so 1949 counts them
  runElectionAlgorithm();
  finishElection(seats1949());
}
function seats1949() {
  var fixed = Q.fixed_seats_1949;
  var rest = Q.seats_total;
  Object.keys(fixed).forEach(function(p) { rest -= fixed[p]; });
  var seats = allocateSeats(rest);   // NFP and WPB are under the threshold: none of these go to them
  Object.keys(fixed).forEach(function(p) { seats[p] = fixed[p]; });
  return seats;
}

// The prologue's "Bludish Voters from Independents" (percentage points) move
// Bluds from the independents to the PFJP. Once only (Round 28).
function applyBludishVoters() {
  if (Q.bludish_voters_applied) return;
  var shift = Math.min(Math.max(Q.bludish_voters_independents || 0, 0), Q.bluds_ind);
  Q.bluds_pfjp += shift;
  Q.bluds_ind -= shift;
  Q.bludish_voters_applied = 1;
}
