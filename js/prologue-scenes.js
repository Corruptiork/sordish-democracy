// Prologue scene data, shown by js/prologue.js.
// The owner's scenes, word for word. Don't write or change the text here.
//
// Each scene has a year, date and title (the header and the timeline entry),
// paragraphs of text, an optional picture and a list of choices. A choice can:
//   set: ['x']        → Q.x = 1          (the owner's "Value")
//   clear: ['x']      → Q.x = 0
//   change: { x: 5 }  → Q.x += 5
//   goTo: 'scene_id'  → moves to that scene (the owner's "Go to")
// A choice with no goTo ends the scene: the choices fade away and no buttons appear.
// A scene can also have:
//   timeline: false   → entering it adds no timeline entry; the current one stays
// Extra choice fields (used by the Denis Stahler easter egg, js/prologue.js):
//   stay: true        → the choices stay, so the player can pick again
//   counter: 'x'      → Q.x += 1 each pick
//   video: 'path'     → plays this video, popping up in the centre of the window
//   videoPlays: 5     → with a counter: only picks 1–5 play the video
//   afterPlays: 'id'  → with a counter: the pick after the last play moves to this scene
//   fade: true        → with goTo: the scene fades out and the new one fades in
//   newGame: true     → does what New Game's "Yes" does, without the question

// The quote typed out on black after Start Game. The owner pastes in the
// quote's three lines; never write or change them here.
window.PROLOGUE_QUOTE = {
  lines: ['You are my enslavement and my freedom,', 'You are my flesh burning like a raw summer night,', 'You are my country.'], // the owner pastes the quote's three lines here
  attribution: 'Nâzim Hikmet Ran'
};

// Based on base game: source/scenes/*.scene.dry (title, content, options, on-arrival)
window.PROLOGUE_START = 'leader_choice';
window.PROLOGUE_SCENES = {
  leader_choice: {
    year: '1900',
    date: 'June 28th',
    title: 'Birth of the reformist spirit',
    text: [
      'The eyes of your vessel in this world',
      'Your vessel opened its eyes to the world for the first time. Destined to reshape the homeland.',
      'In your awakening, you were destined to inherit the body of...'
    ],
    image: null,   // the prologue picture for this scene; null = the placeholder gradient
    choices: [
      { text: 'Frens Richter; The liberals.',         set: ['spirit_richter'], clear: ['spirit_suheil', 'spirit_stahler'] },
      { text: 'Manoly Suheil; The Social Democrats', set: ['spirit_suheil'],  clear: ['spirit_richter', 'spirit_stahler'] },
      { text: 'Denis Stahler, The Communists',       set: ['spirit_stahler'], clear: ['spirit_richter', 'spirit_suheil'],
        // The owner's easter egg (Round 6): see "The Denis Stahler video" below.
        stay: true,                                    // the choices don't fade away
        video: 'assets/video/my_sons_a_communist.mp4',
        counter: 'communist_counter',                  // Q.communist_counter goes up by 1 each pick
        videoPlays: 5,                                 // picks 1–5 play the video
        afterPlays: 'communist_larper' }               // pick 6 (and any later pick) goes to this scene instead
    ]   // what each spirit_ flag does later: waiting for the owner
  },

  // The owner's easter egg: reached by picking Denis Stahler a sixth time.
  communist_larper: {
    year: '2026',
    date: '2nd December',
    title: 'Communist Larper',
    timeline: false,   // the owner's rule: not part of the timeline
    text: [
      "Okay mate, I get it, you’re either a communist or wannabe communist larper; but get this! Sordland is NOT a communist nation. General Luderin EXECUTED hundreds of Communists before the Sordish Civil War. Furthermore, President Soll both discriminated and persecuted Communists, and importantly for your information, he's a statist, NOT a socialist.",
      "Do you REALLY think as a person who has put significant effort in understanding politics and the abomination of factionalism within a party would just “let” you larp as a communist? Particularly when for almost two decades, it’s been ideologically engrained to be loathed by ~90% of the population and the fact that the 1949 presidential election was extremely tight canonically?"
    ],
    image: null,
    choices: [
      { text: 'Fine... I’ll choose between a wet liberal or a woman', goTo: 'leader_choice', fade: true },
      { text: 'Yes! This is a game about a fictional country, not real life!', newGame: true }
    ]
  }
};
