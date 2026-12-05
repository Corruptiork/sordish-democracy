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
// Every pick is recorded in Q.prologue_choices[scene id] as the number the player saw.
// Conditions (Round 10), on a choice or a piece of text:
//   if: 'x' or ['x', 'y']      → all must be non-zero
//   unless: 'x' or ['x', 'y']  → none may be non-zero
// A choice whose condition fails isn't drawn; the numbers and number keys
// count only the drawn choices.
// A scene's text is a list of paragraphs. Each one is:
//   "words"                         → a plain paragraph
//   ["words ", { if: 'x', text: "more words " }, "the rest"]
//                                   → a paragraph in parts, joined together
//   { if: 'x', text: … }            → a whole paragraph only shown if x
// They can nest. A paragraph that comes out empty isn't drawn. Spaces go
// inside the pieces.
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
//   endPrologue: true → the prologue's last choice: it ends the prologue and
//                       the game begins (js/prologue.js → end, js/game.js)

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
    date: "28th of June",
    title: "Birth of the Reformist Spirit",
    text: [
      "The eyes of your vessel opened their eyes for the first time. Destined to reshape the political landscape of Sordland.",
      "In your awakening, you were destined to inherit the life of…"
    ],
    image: null,   // the prologue picture for this scene; null = the placeholder gradient
    choices: [
      // The owner's "set PFJP leader to Richter / Suheil".
      { text: "Frens Richter; The Liberals",        set: ['spirit_richter'], clear: ['spirit_suheil', 'spirit_stahler'], goTo: 'degree', fade: true },
      { text: "Manoly Suheil; The Social Democrats", set: ['spirit_suheil'],  clear: ['spirit_richter', 'spirit_stahler'], goTo: 'degree', fade: true },
      { text: "Denis Stahler; The Communists",       set: ['spirit_stahler'], clear: ['spirit_richter', 'spirit_suheil'],
        // The owner's easter egg (Round 6): see "The Denis Stahler video" below.
        stay: true,                                    // the choices don't fade away
        video: 'assets/video/my_sons_a_communist.mp4',
        counter: 'communist_counter',                  // Q.communist_counter goes up by 1 each pick
        videoPlays: 5,                                 // picks 1–5 play the video
        afterPlays: 'communist_larper' }               // pick 6 (and any later pick) goes to this scene instead
    ]
  },

  // The owner's easter egg: reached by picking Denis Stahler a sixth time.
  communist_larper: {
    year: '2026',
    date: "2nd of December",
    title: 'Communist Larper',
    timeline: false,   // the owner's rule: not part of the timeline
    text: [
      "Okay mate, I get it, you’re either a communist or wannabe communist larper; but get this! Sordland is NOT a communist nation. General Luderin EXECUTED hundreds of Communists before the Sordish Civil War. Furthermore, President Soll both discriminated and persecuted communists, and importantly for your information, he's a statist, NOT a socialist.",
      "Do you REALLY think as a person who has put significant effort in understanding politics and the abomination of factionalism within a party would just “let” you larp as a communist? Particularly when for almost two decades, it’s been ideologically engrained to be loathed by ~90% of the population and the fact that the 1949 presidential election was extremely tight canonically?"
    ],
    image: null,
    choices: [
      { text: 'Fine... I’ll choose between a wet liberal or a woman', goTo: 'leader_choice', fade: true },
      { text: 'Yes! This is a game about a fictional country, not real life!', newGame: true }
    ]
  },

  // ---- The university years (Round 10, Step 1) ----

  degree: {
    year: "1919",
    date: "1st of October",
    title: "Degree Specialisation at University",
    text: [
      // "If Richter is Leader:"
      { if: 'spirit_richter', text: "You grew up in a family of wealth and success in Lachaven. Your parents named you Frens, an only child. Your childhood was filled with the many wonders and luxuries life had to offer. It couldn’t have been better." },
      { if: 'spirit_richter', text: "Your father’s business allowed him to afford you the best education the country had to offer; and as expected, you passed your entrance exams with flying colours." },
      { if: 'spirit_richter', text: "Like your father before you, you too specialised in business at the Lachaven Business School, however you could also minor in another subject of your choosing…" },
      // "If Suheil is Leader:"
      { if: 'spirit_suheil', text: "You grew up in an impoverished family on the outskirts of Manoly. Due to the poor quality of infrastructure, you were born in a barn house, your mother did not make it… Your father named you Manoly, an only child. Growing up saw you faced with the many challenges of reality. Nothing was easy and you took none of it for granted." },
      { if: 'spirit_suheil', text: "Despite the financial situation, your father scraped the bare minimum to give you the education you needed to pass your entrance exams." },
      { if: 'spirit_suheil', text: "University in a large urban city would be your one way ticket to open yourself to more opportunities, lifting your family out of poverty. With this in mind you decided to study…" }
    ],
    image: null,
    choices: [
      // Richter: each pick also has the owner's "Additionally: +1 to leader’s economics".
      { if: 'spirit_richter', text: "A minor in Law",        change: { negotiation: 1, economics: 1 },             set: ['degree_law'],      goTo: 'societies', fade: true },
      { if: 'spirit_richter', text: "A honours in Business", change: { economics: 2 },                             set: ['degree_business'], goTo: 'societies', fade: true },
      { if: 'spirit_richter', text: "A minor in History",    change: { international_relations: 1, economics: 1 }, set: ['degree_history'],  goTo: 'societies', fade: true },
      // Suheil: each pick also has the owner's "Additionally: +1 to leader’s popular opinion".
      { if: 'spirit_suheil', text: "Law at Holsord State University",            change: { negotiation: 1, popular_opinion: 1 },             set: ['degree_law'],      goTo: 'societies', fade: true },
      { if: 'spirit_suheil', text: "Business at the Lachaven Business School",   change: { economics: 1, popular_opinion: 1 },               set: ['degree_business'], goTo: 'societies', fade: true },
      { if: 'spirit_suheil', text: "History at the Deyr University of Culture", change: { international_relations: 1, popular_opinion: 1 }, set: ['degree_history'],  goTo: 'societies', fade: true }
    ]
  },

  societies: {
    year: "1920",
    date: "12th of May",
    title: "University Societies",
    text: [
      ["University was a once in a lifetime opportunity to experience the beauty of life and connect with an abundance of people. ",
        { if: 'spirit_richter', text: "Though to you, this all felt the same. " },
        { if: 'spirit_suheil', text: "It was truly something you could never forget. " }],
      "Many students in your year and above were joining all sorts of societies. Some piqued your interest while others did not. Eventually you decided to join…"
    ],
    image: null,
    choices: [
      { text: "A political debate group", goTo: 'great_debate', fade: true },
      { text: "A student council",        goTo: 'economic_question', fade: true },
      { text: "A human rights group",     set: ['society_human_rights'], goTo: 'bludish_problem', fade: true }
    ]
  },

  great_debate: {
    year: "1921",
    date: "3rd of November",
    title: "The Great Debate",
    text: [
      "The halls were filled with bickering students, slamming the affirmative or negative depending on their position. Many great debates had occurred over the years but none quite like this.",
      "The Century of Revolutions was spreading rapidly across the Merkopan continent, from Arcasia almost a century ago to the Valgos Empire and whispers in Sordland. These movements had spread with it the ideas of a liberalising society, one where the rights of man were uplifted from the oppressive resistance of reforms by the monarchies of the continent.",
      "The argument had centred around the idea between the freedom of speech and freedom of expression. To what extent should the liberalisation of man go, no one quite agreed.",
      "Determining this was your chance to stand out among the crowd and expose yourself to a wider audience, you boldly declared that the winning argument was..."
    ],
    image: null,
    choices: [
      { text: "Freedom of speech",      change: { communist_tolerance: 1, cps_relations: 5, usp_relations: -5 }, goTo: 'internship', fade: true },
      { text: "Freedom of expression", change: { communist_tolerance: -1, usp_relations: 3 },                   goTo: 'internship', fade: true }
    ]
  },

  economic_question: {
    year: "1921",
    date: "3rd of November",
    title: "The Economic Question",
    text: [
      "You had successfully been elected to your university's student council, managing the budget to ensure university programmes and assistance was managed and funded.",
      "You meet many people who are studying business and want to be financial experts or economists in the future. And surprisingly enough, most of them seem to be people who share similar opinions to your own.",
      "In no time, you saw yourself rise to the top position in the council, allowing you to make the final decisions yourself. You decided the best course of economic management would be…"
    ],
    image: null,
    choices: [
      // Same wording for both leaders, different values.
      { if: 'spirit_richter', text: "Economic liberalism and the freedom of independent spending", change: { economics: 1 },                goTo: 'internship', fade: true },
      { if: 'spirit_suheil',  text: "Economic liberalism and the freedom of independent spending", change: { liberal_dissent: -10 },        goTo: 'internship', fade: true },
      { if: 'spirit_richter', text: "Economic expansion and the increase of provided services.",   change: { social_democrat_dissent: -10 }, goTo: 'internship', fade: true },
      { if: 'spirit_suheil',  text: "Economic expansion and the increase of provided services.",   change: { economics: 1 },                goTo: 'internship', fade: true }
    ]
  },

  bludish_problem: {
    year: "1921",
    date: "3rd of November",
    title: "The Bludish Problem",
    text: [
      "You spent hours on end writing articles and spreading awareness of the Sordish Aristocracy’s treatment of the Bludish people as sub-human. Many people on campus were exposed to their struggles thanks to your effort.",
      "However, it wasn’t nearly enough to overcome the centuries of displacement and struggle the Bludish people have faced between the four countries that assert authority over their ethnic boundaries.",
      ["Nonetheless, they were grateful for your actions. ",
        { if: 'spirit_richter', text: "Additionally, your efforts eventually caught the eyes of volunteers associated with the Watchtower of Human Rights, you quickly managed to secure an internship thanks to your previous work." }]
    ],
    image: null,
    choices: [
      { text: "The Bludish people must be uplifted.", change: { bear_trap_tolerance: 1, wpb_relations: 5, bludish_voters_independents: 5, international_relations: 1 }, goTo: 'internship', fade: true }
    ]
  },

  internship: {
    year: "1923",
    date: "12th of July",
    title: "Post-University Internship",
    text: [
      // "If Richter:"
      { if: 'spirit_richter', text: [
        { if: 'society_human_rights', text: "Thanks to your previous efforts you were able to secure an internship with the Watchtower of Human Rights with extreme ease. " },
        { unless: 'society_human_rights', text: "After finishing your degree, your interest in Arcasia’s liberal democracy piqued your interest. With your father’s blessing and funding you decided to work with the Watchtower of Human Rights as a way to explore Arcasian Society. " },
        "During your internship, you participated in fact-finding and impartial reporting in Arcasia. The briefing you helped with on human rights conditions in some twenty-six countries exposed yourself to the world of misery that people face. You would not forget their struggles and you promised yourself you would fight for the rights of everyone."] },
      { if: 'spirit_richter', text: "Additionally, during your stay in Arcasia, the capitalist and liberal society had an immense impact on your own personal ideology, driving you from any impulsive thoughts into one clear ideology you believed was the best in the world." },
      // "If Suheil:"
      { if: 'spirit_suheil', text: [
        "Despite your degree in ",
        { if: 'degree_law', text: "Law" },
        { if: 'degree_business', text: "Business" },
        { if: 'degree_history', text: "History" },
        ", finding a job or any internship proved to be impossible. The misogyny in Sordland, and the world had against the capabilities of women was a tradition a millennium in the making."] },
      { if: 'spirit_suheil', text: "However, tradition only goes so far, positions were opening up at the Sordish State Corporation given a recent labour shortage in the market, despite their hesitation, you were accepted." },
      { if: 'spirit_suheil', text: "Life was beyond harsh at the corporation, your co-workers and managers treated you with indifference and alienated you whenever possible. It was a miserable few years. However you proved your capabilities and despite the prejudice, you were able to climb the state corporate ladder to an executive position." },
      { if: 'spirit_suheil', text: "You were quick to introduce sweeping reforms whenever possible to improve the lives of the workers and the projection of women in the workforce." }
    ],
    image: null,
    choices: [
      { if: 'spirit_richter', text: "In Arcasia: I pay for tap water at restaurants like Europeans!", change: { bear_trap_tolerance: 1, international_relations: 1 }, goTo: 'republic', fade: true },
      { if: 'spirit_suheil',  text: "The workers can no longer be neglected by the corporate executives.", change: { popular_opinion: 1 }, goTo: 'republic', fade: true }
    ]
  },

  // ---- The Republic to the Second Republic (Round 10, Step 2) ----

  republic: {
    year: "1923",
    date: "9th of September",
    title: "Birth of the Republic",
    text: [
      ["Despite the Century of Revolutions beginning in Arcasia, in West Merkopa, the ideas brought with it had managed to spread across the continent, and finally to the Kingdom of Sordland. ",
        { if: 'spirit_richter', text: "Despite your absence from Sordland, your fellow peers would break the news to you. Shouting your name, instructing you to come down to the radio in the break room." }],
      "The constant suppression of the Republicans in parliament and in the nation by King Egmund had reached a boiling point. The following years before the impending confrontation, the de facto head of the Republican faction, Artor S. Wisci, had travelled from town to town, gathering public support for a full on revolution.",
      "In 1923, he marched with one-hundred-thousand demonstrators in Holsord and was greeted with the 1st Army. Unfortunately for King Egmund, soldiers don't exactly like having to fire on their own citizens, they mutinied, with some joining the demonstrations themselves.",
      "Within a matter of hours, both the populace and military were against King Egmund, eventually he abdicated the throne and Wisci declared the end of the monarchy. Together with the members of the Republican faction, he wrote a new constitution and proclaimed the Republic of Sordland."
    ],
    image: null,
    choices: [
      { text: "Down with the King",         goTo: 'coup', fade: true },
      { text: "Down with the Monarchy",     goTo: 'coup', fade: true },
      { text: "Wait, what kind of cake?",   goTo: 'coup', fade: true }
    ]
  },

  coup: {
    year: "1927",
    date: "22nd of May",
    title: "Luderin's Coup",
    text: [
      [{ if: 'spirit_richter', text: "Having arrived back in Sordland, " },
        "You had decided to join the Republican party of Sordland as a way to engage with the people who would reshape the nation for decades to come. You meet many new faces with all sorts of ideas for the new Republic. Additionally you met ",
        { if: 'spirit_richter', text: "Manoly Suheil, a woman from a humble beginning trying to shatter the prejudice against women in society. " },
        { if: 'spirit_suheil', text: "Frens Richter, a man from luxurious beginnings who was able to experience the world and what life had to offer. " },
        "Despite your ideological differences, you both kept on meeting each other at Republican events and eventually became quite acquainted with one another."],
      "Everything had proceeded accordingly, with the first Sordish elections scheduled at the end of May this year, with President Wisci as the only real candidate, you knew that he would bring Sordland into a vibrant future.",
      "A few days before the election, while you were one of many members of the party helping to organise the election, soldiers of the 3rd and 4th armies barged into the Maroon Palace and placed everyone they could find under immediate arrest. You barely managed to escape the chaos.",
      "Later on at the radio station. General Luderin announced the suspension of the constitution and declaration of martial law. Blaming former President Wisci and the revolution for making Sordland a puppet of foreign powers."
    ],
    image: null,
    choices: [
      { text: "Long live the King",         goTo: 'purge', fade: true },
      { text: "Long live the Monarchy",     goTo: 'purge', fade: true },
      { text: "Wait, what kind of bread?",  goTo: 'purge', fade: true }
    ]
  },

  purge: {
    year: "1928",
    date: "29th of May",
    title: "The Communist Purge",
    text: [
      "Luderin was swift to promote nationalist organisations and values amongst the Sordish youth, having founded the Young Sords to ensure a nationalist ethic. Additionally, Luderin had founded the Black Battalion, a secret police force tasked with silencing dissidents and maintaining order.",
      "However, public outcry against the coup convinced Luderin to take drastic actions to secure his power on Sordland. On the 29th of May 1928, he had communist and left-wing activists rounded up and executed in the hundreds at Holsord Square, the brutality of the executions were to be a reminder to dissidents of their fate should they try to rebel.",
      "During the purges, many left-wing sympathisers were desperate to escape the Black Battalion’s persecution. However you yourself, were at risk of detainment yourself. In this moment of struggle you…"
    ],
    image: null,
    choices: [
      { text: "Sheltered persecuted communists", change: { communist_tolerance: 1, cps_relations: 5 },   goTo: 'purge_sheltered', fade: true },
      { text: "Turned a blind eye",              change: { communist_tolerance: -1, cps_relations: -5 }, goTo: 'civil_war', fade: true }
    ]
  },

  // The owner's "If option 1 was chosen, proceed with this dialogue and option":
  // an extra page of The Communist Purge.
  purge_sheltered: {
    year: "1928",
    date: "29th of May",
    title: "The Communist Purge",
    timeline: false,
    text: [
      "You had decided to shelter the communists at your home, they were forever grateful to you for saving them. One young girl expressed her gratitude by giving you her doll she had carried around since childhood. However, whispers among the streets of your safehouse reached the ears of the Black Battalion.",
      "While you were grabbing your morning coffee to start the day a loud bang was heard from your front door. Immediately after many masked silhouettes entered your home and dragged everyone to the front. You were detained and beaten relentlessly while the communists you were hiding were transported to Lachaven Square to await execution."
    ],
    image: null,
    choices: [
      { text: "You never saw them again…", change: { popular_opinion: -1 }, goTo: 'civil_war', fade: true }
    ]
  },

  civil_war: {
    year: "1928",
    date: "2nd of June",
    title: "The Civil War",
    text: [
      "The ongoing executions against dissidents resulted in many civilians taking up arms against the military junta; eventually, General Rikard, who had stayed out of conflict until the executions, sent an ultimatum to Luderin to stop the violence and restore the Wisci Administration. When Luderin rejected it, Rikard launched an attack on Luderin's forces in Holsord on June 2, 1928. Beginning the Sordish Civil War.",
      "Rikard’s 7th army had successfully driven out the 3rd and 4th armies out of the capital, supplying the Red Youth militia with supplies and manpower to ensure control over the Holsord’s Streets."
    ],
    image: null,
    choices: [
      { text: "The Republic has lost all hope…", goTo: 'civil_war_1929', fade: true }
    ]
  },

  // The owner's "Change the date to 14th of March 1929": the same chapter, so
  // the timeline entry stays 1928 / The Civil War.
  civil_war_1929: {
    year: "1929",
    date: "14th of March",
    title: "The Civil War",
    timeline: false,
    text: [
      "After nearly two years of brutal civil war, the previously neutral 6th Army, led by Colonel Tarquin Soll, entered the war and attacked Rikard with Luderin’s forces in a surprise attack. Their combined success allowed the 6th army to capture the western districts of Holsord. However disagreements between the two leaders eventually led to infighting amongst themselves.",
      "Eventually General Kruger, who had initially supported Luderin but later turned against him after Luderin’s mass executions in 1928, with his 4th army, defected to the Sollist faction. Meanwhile Rikard launched an attack against Luderin, destroying his 3rd army and forcing him to seek refuge with Tarquin Soll’s 6th army.",
      "Soll then launched his own counteroffensive against the 7th Army which resulted in Rikard's death, bringing an end to the civil war on March 14, 1929."
    ],
    image: null,
    choices: [
      { text: "An interesting turn of events…", goTo: 'second_republic', fade: true }
    ]
  },

  second_republic: {
    year: "1929",
    date: "9th of April",
    title: "The Second Republic",
    text: [
      "Soon after the death of General Rikard, General Luderin was placed on trial, accused of obstructing democracy, deposing democratically elected President Artor S. Wisci, and abolishing the Constitution. He was sentenced to death by the Supreme Court and executed shortly thereafter. However, commanders of the 4th army were spared any form of legal action due to their defection.",
      "Eventually, Soll announced the restoration of the Republic and founded the United Sordland Party. After establishing a temporary military government, one of Soll's first acts was the writing of a new constitution. Eventually, in the first democratic elections in Sordish history, the USP was elected in a landslide victory, elevating the colonel into the Presidency.",
      "During the Election, you decided to…"
    ],
    image: null,
    choices: [
      { text: "Vote for the United Sordland Party.", change: { usp_relations: 2 }, goTo: 'lachaven_congress', fade: true },
      { text: "Not vote.", goTo: 'lachaven_congress', fade: true }
    ]
  },

  // ---- The PFJP years (Round 10, Step 3) ----

  lachaven_congress: {
    year: "1932",
    date: "19th of March",
    title: "The Lachaven Congress",
    text: [
      "Despite the restoration of the Republic, many liberals and reformists were deeply unhappy with both the Soll Presidency and constitution; compared to the previous one, the state and particularly the presidency had an increasingly totalist reach in authority.",
      "Additionally, with the lack of a clear opposition to the USP, the stagnation of politics risked stagnating the nation itself. Many former Republicans, despite their differences, all united under one common goal: the reformation of Sordland. This would see you climb up the ladder significantly in your faction thanks to the many connections you had established up to this point.",
      "With the goal of reform being the unifying priority of a room of squabbling economic differences, The People’s Freedom and Justice Party was born."
    ],
    image: null,
    choices: [
      { text: "Sordland will one day be free of Soll’s statism.", goTo: 'izzam', fade: true }
    ]
  },

  izzam: {
    year: "1933",
    date: "12th of June",
    title: "The Izzam incident",
    text: [
      "In 1933, the Soll Dam project was envisioned as a long-term solution to Bergia and Sordland's energy problems. The site chosen was directly in the vicinity of a Bludish village known as Izzam. For 10 days, the locals and Bludish sympathisers protested this decision, and on the tenth day military forces attempted to forcibly expel the protestors.",
      "This led to the murder of a man named Watani Aschraf. In its aftermath, riots and protests broke out in Bergia. In response, Soll made the controversial decision to persecute thousands of Bludish people and ban the Bludish Freedom Party.",
      "The Bludish Freedom Front began its war against the government, leading various terrorist acts against the Sordish government. In 1935, the Special Zone of Bergia was formed as a result of the ongoing unrest.",
      "Being the only party opposing President Soll’s government, many members saw this as a golden opportunity to increase the PFJP’s voter share among the Bludish population. However, many were sceptical about the returns given the implications that might occur.",
      "Given your indisputable influence within the party, you pressured party executives to…"
    ],
    image: null,
    choices: [
      { text: "Explode at the Government’s act of tyranny.", change: { wpb_relations: 5, bludish_voters_independents: 5, usp_relations: -10 }, goTo: 'election_1945', fade: true },
      { text: "Remain silent", change: { wpb_relations: -10 }, goTo: 'election_1945', fade: true }
    ]
  },

  election_1945: {
    year: "1945",
    date: "4th of November",
    title: "The 1945 election",
    text: [
      "Soll would go on to win the 1937 and 1941 elections. At that point, a cult of personality had formed around Soll, bolstered by a Sordish deep state which supported his presidency by any means necessary. Later, his government focused on further economic development, riding on an economic boom that began in the 1930s.",
      "Around this time, political and racial tensions in Sordland also increased. The political opposition against Soll's government grew larger, culminating in the 1945 election with Soll barely securing a victory against the PFJP.",
      "Satisfaction with the Colonel had dropped to an all time low, and the reformist faction within his party saw an opportunity in this discontent…"
    ],
    image: null,
    choices: [
      { text: "The Colonel is in fact, not eternal.", goTo: 'usp_congress', fade: true }
    ]
  },

  usp_congress: {
    year: "1946",
    date: "7th of June",
    title: "An extraordinary USP Congress",
    text: [
      "Over the next year, discontent amongst the Sordish people began to grow, due to the decreasing living standards and the blatant corruption. Protests within the USP, headed by an increasingly influential reformist wing, also occurred.",
      "Calls for a party congress grew louder as a struggle for USP leadership formed between Tarquin Soll and Ewald Alphonso, a business magnate who had rapidly become the leader of the reformist wing.",
      "In the summer of 1946, the congress resulted in an upset victory in Ewald Alphonso's favour. Following this, Soll announced that he would retire from politics after his presidential term was over. He appointed Alphonso as his vice-president for his final term and began implementing a few reforms within the USP, courtesy of Alphonso's influence."
    ],
    image: null,
    choices: [
      { text: "The USP is threatening the very uniting promise of our party…", goTo: 'communist_faction', fade: true }
    ]
  },

  communist_faction: {
    // 1949 / 7th of July is the owner's date, from their PDF (Round 16).
    year: "1949",
    date: "7th of July",
    title: "The rise of the Communist Faction",
    text: [
      ["Over the years, the PFJP had undergone its own transition. Since 1932 the deepening divide between the economically liberal and pro business Liberals ",
        { if: 'spirit_richter', text: "headed by you" },
        { if: 'spirit_suheil', text: "headed by Frens Richter" },
        " and the Social Democrats who advocated for an expansion of economic benefits and freedoms to all citizens ",
        { if: 'spirit_richter', text: "headed by Manoly Suheil" },
        { if: 'spirit_suheil', text: "headed by you" },
        ". These bickering disagreements between the two factions only grew stronger and stronger, ",
        { if: 'spirit_suheil', text: "eventually leading you to be blackmailed for a time in an attempt to disgrace you and remove your influence, " },
        "however both factions remained united under the promise of reform."],
      "Additionally, during this period also saw the rise of a very small but notable Communist faction within the party, spearheaded by Denis Stahler. Despite his rejection of some Malenyevist principles, he had found himself increasingly sidelined by the party executives and denied top candidate positions for his ideology.",
      "Given his circumstances and his voting potential in a party congress, you decided to…"
    ],
    image: null,
    choices: [
      // The owner's rule: Richter can never take this one. Picking it only
      // shows the message (js/prologue.js → showMessage).
      { text: "Reach out to him and cooperate on some manners",
        blocked: { if: 'spirit_richter', message: [
          "Excuse me? A pro business libertarian supporting a communist? The only possible way you’d ever have cooperation like that is if both the liberals and communists are misogynists, and Stahler himself is an ideological sellout. ",
          { bold: "NOT HAPPENING" }, "." ] },
        change: { communist_tolerance: 2, cps_relations: 5, popular_opinion: -1 }, set: ['faction_cooperated'], goTo: 'election_1949', fade: true },
      { text: "Completely ignore his futile attempts",
        change: { communist_tolerance: -2, cps_relations: -5 }, set: ['faction_ignored'], goTo: 'election_1949', fade: true }
    ]
  },

  election_1949: {
    year: "1949",
    date: "6th November",
    title: "The 1949 election",
    text: [
      "With the upcoming 1949 elections, the PFJP would be required to unite behind a single candidate to ensure victory against Vice President Alphonso and the USP. Despite having their own scandals, Alphonso’s fresh face and liberal promises have attracted many from our voter base towards the USP. We cannot allow the USP to scrape another term from a last minute direction.",
      "Despite the universal agreement to run Ludwig van Kroos from the Liberal faction as the Presidential candidate, word of his affair with his secretary had been revealed to the rest of the party. Given the potential of winning the presidency, it was decided any sex scandal in the news was simply not worth it, and during the PFJP congress, he was removed as the chairman effective immediately.",
      // "(If Richter)"
      { if: 'spirit_richter', text: "Despite this setback for the Liberal faction, it was still by far the largest faction in the party. With the obscureness of the communists, having been neglected by all other factions, it was unlikely both the Social Democrats and Communists would unite under a single candidate. This would be proven correct as you submitted your bid for the party leadership. Despite the resulting deadlock in the first round of voting, the inability of the opposing factions to unite behind Manoly Suheil allowed for your ascension to the Chairmanship of the PFJP." },
      // "(If Suheil)"
      { if: 'spirit_suheil', text: [
        "Despite the setback for the Liberal faction, it was still by far the largest faction in the party. However, both the Social Democrats and Communist factions held a majority of votes within the party. ",
        { if: ['spirit_suheil', 'faction_cooperated'], text: "With this in mind and previous agreements, you were able to easily secure the necessary votes to ascend to the chairmanship of the PFJP against Frens Richter." },
        { if: ['spirit_suheil', 'faction_ignored'], text: "However, the inability to reach any agreement with Stahler beforehand has jeopardised any attempt at cooperation during the leadership elections. With the first round of voting placing Richter in the lead, but lacking the necessary absolute majority to become leader. Surprisingly, Stahler has managed to convince the communist faction to at the very least “tolerate” us, seeing us as the lesser of two evils. Thanks to the tolerations of the communists, you were able to secure the necessary votes to ascend to the chairmanship of the PFJP against Frens Richter in the second round." }] }
    ],
    image: null,
    choices: [
      { text: "We have finally united behind a single unifying candidate to dismantle the USP’s control.", goTo: 'election_final', fade: true }
    ]
  },

  // The owner's "proceed with this title and dialogue". The PDF gives no new
  // date, so it keeps the 1949 election's (the owner is happy with that).
  // The end of the prologue: one choice, and the prologue music keeps playing.
  election_final: {
    year: "1949",
    date: "6th November",
    title: "The election",
    text: [
      "Now it was time to face the truth. With the PFJP united behind you, and the USP united behind Alphonso, it was ultimately up to the voter to decide who would govern Sordland for the next four years…"
    ],
    image: null,
    choices: [
      // The owner's last prologue choice: it ends the prologue and the game
      // begins (js/game.js).
      { text: "The moment of truth…", endPrologue: true }
    ]
  }
};
