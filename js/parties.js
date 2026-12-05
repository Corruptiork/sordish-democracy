// Parties: the names that are coloured wherever they appear in text.
// guide/parties.md has the owner's rule. The colours are in css/game.css (--party-*).
// js/keywords.js finds them with the same matcher as the keywords.
//   id:    the id in Q.parties
//   words: the abbreviation and the full name (any capitals match; an
//          apostrophe matches either ' or ’)
window.PARTIES = [
  { id: 'nfp',  words: ['NFP',  'National Front Party'] },
  { id: 'usp',  words: ['USP',  'United Sordland Party'] },
  { id: 'pfjp', words: ['PFJP', "People's Freedom and Justice Party"] },
  { id: 'cps',  words: ['CPS',  'Communist Party of Sordland'] },
  { id: 'wpb',  words: ['WPB',  "Worker's Party of Bludia"] },
  // Round 30 (the owner): the plural word, in IND's grey. Its own id, so the
  // results table's IND: label stays plain.
  { id: 'independents', words: ['Independents'] },
  // Round 17 (the side panel): parties that don't exist yet.
  { id: 'bfp',     words: ['BFP', 'Bludish Freedom Party'] },
  { id: 'swfp',    words: ['SWFP'] },      // PLACEHOLDER: the full name hasn't been given
  { id: 'slp',     words: ['SLP'] },       // PLACEHOLDER: the full name hasn't been given
  { id: 'zvp',     words: ['ZVP'] },       // PLACEHOLDER: the full name hasn't been given
  { id: 'nsdaaap', words: ['NSDAAAP'] }    // PLACEHOLDER: the full name hasn't been given
];
