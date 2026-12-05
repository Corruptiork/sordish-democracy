# Round 16: the owner's tidied prologue, and the real keyword list

Do the steps in order and **stop after each one** so the owner can test.

The owner finished two documents and put them in `Claude Code/Sordish Democracy Assets/References/`: **`PROLOGUE.pdf`** (the prologue, tidied up and with some things fixed) and **`POPUP BOXES.pdf`** (the words that get a dotted underline and a pop-up box, with their summaries). They also said: *"I would also like you to remove homeland as a popup box word."*

**You don't need to read either PDF.** Everything in them is here, or in `Claude Code/Sordish Democracy Assets/References/PROLOGUE.txt`, which is **already updated** (don't edit anything in `Claude Code/`). Read `guide/prologue-scenes.md` (only its first notes) and `guide/keywords.md` (the sections "The owner's list" and "Nothing inside a summary box is a keyword") first. You don't need any other guide file. The owner **doesn't expect this to work the first time**, so build exactly what's described and add nothing extra.

Rules for every step:
- Needs **Round 15** (it has to be done first: its checks use `homeland`, which this round removes).
- Rounds 1–15 stay as they are except where a step says otherwise.
- Change **only** what is listed. Where you notice something else that looks wrong, leave it and say so in your report.
- All state in `Q`, JSON-safe. British spelling. **Don't write any words of your own** (no lore, names or summaries): everything is the owner's text below.
- Never put the owner's real name anywhere. Never edit `Claude Code/`.

---

## Step 1: the prologue's changed wording

I compared the owner's new PDF with the old text, word by word. **Only wording changed.** Every scene, title, date, choice, value (`(+1 …)`), flag, condition and the order of scenes is the same, so nothing in `Q` changes. The owner's date for *The rise of the Communist Faction* (1949 / 7th of July) is now in the PDF itself; the game already uses it (its comment saying "the owner chose this one" can now say the date is the owner's, from the PDF, from Round 16).

The same rules as Round 10 still apply: copy the text exactly as it is in `PROLOGUE.txt` (curly quotes and apostrophes, `…`), the typo fixes in its header stay, and grammar and punctuation stay as written. The owner now writes many common nouns in lower case (`monarchies`, `continent`, `constitution`, `presidency`…): that is their choice, so copy it. Two exceptions, kept in capitals as before: **`Bludish`** (the PDF now has a lower-case `bludish` in two places) and **`Party`** in the People’s Freedom and Justice Party (it's a name).

**What to do:** in `js/prologue-scenes.js`, find each "before" phrase below (in the scene named) and make it the "after" phrase. Everything else stays as it is. **About a quarter of the phrases won't be found as one piece in the code**, because the code keeps paragraphs, choices and conditional parts in separate strings (and leaves out the `(+1 …)` brackets). Search for the changed words instead (for example `Minor in Law`, `Monarchies of the continent`, `bro business`), and change them in place. For example, the coup scene's Suheil-only part, `a man from luxurious beginnings…`, now starts `Frens Richter, a man from luxurious beginnings…`, matching Richter's part, which starts with `Manoly Suheil,`. Keep the structure; change only the words. The Skip Prologue popup (`js/skip.js`) reads its option labels from the scenes, so it needs no change of its own.

The things the owner changed, in plain words: Richter's three degree choices now start with "A"; `Vaglos` is now `Valgos`; the word `General` is dropped before `Luderin` and `Rikard` (the owner's keyword list adds it back as part of the dotted word); `United Sordland Party` is now `USP` in two places; `Young Sord` is now `Young Sords`; `maroon palace` is now `Maroon Palace`; and a few sentences are reworded (the internship, General Kruger's sentence, "in the hundreds", Suheil's version of the coup scene now names Frens Richter, "Despite", "pro business", "have"). The rest is lower-casing.

**Communist Larper**
- `both discriminated and persecuted Communists, and importantly for your` → `both discriminated and persecuted communists, and importantly for your`

**Degree Specialisation at University**
- `of your choosing… 1. Minor in Law (+1 to` → `of your choosing… 1. A minor in Law (+1 to`
- `and Party negotiations) 2. Honours in Business (+1 to` → `and Party negotiations) 2. A honours in Business (+1 to`
- `to leader’s economics) 3. Minor in History (+1 to` → `to leader’s economics) 3. A minor in History (+1 to`

**The Great Debate**
- `rapidly across the Merkopan Continent, from Arcasia almost a` → `rapidly across the Merkopan continent, from Arcasia almost a`
- `century ago to the Vaglos Empire and whispers in` → `century ago to the Valgos Empire and whispers in`
- `of reforms by the Monarchies of the continent. The` → `of reforms by the monarchies of the continent. The`
- `the idea between the Freedom of Speech and Freedom of Expression. To what extent should` → `the idea between the freedom of speech and freedom of expression. To what extent should`
- `was... 1. Freedom of Speech (+1 communist faction tolerance,` → `was... 1. Freedom of speech (+1 communist faction tolerance,`
- `relations) 2. Freedom of Expression (-1 communist faction tolerance,` → `relations) 2. Freedom of expression (-1 communist faction tolerance,`

**Post-University Internship**
- `your interest in Arcasia’s Liberal democracy piqued your interest.` → `your interest in Arcasia’s liberal democracy piqued your interest.`
- `rights conditions in some 26 countries exposed yourself to` → `rights conditions in some twenty-six countries exposed yourself to`
- `forget their struggles and promised yourself you would` → `forget their struggles and you promised yourself you would`
- `would fight for the liberalisation of everyone’s rights. Additionally, during your stay` → `would fight for the rights of everyone. Additionally, during your stay`
- `stay in Arcasia, the Capitalist and Liberal society had an immense` → `stay in Arcasia, the capitalist and liberal society had an immense`

**Birth of the Republic**
- `of the Republicans in Parliament and in the Nation by King Egmund had` → `of the Republicans in parliament and in the nation by King Egmund had`
- `the impending confrontation, the de-facto head of the Republican Faction, Artor S. Wisci, had` → `the impending confrontation, the de facto head of the Republican faction, Artor S. Wisci, had`
- `the end of the Monarchy. Together with the members` → `the end of the monarchy. Together with the members`

**Luderin's Coup**
- `in society.) (If Suheil, a man from luxurious` → `in society.) (If Suheil, Frens Richter, a man from luxurious`
- `proceeded accordingly, with the First Sordish elections scheduled at` → `proceeded accordingly, with the first Sordish elections scheduled at`
- `armies barged into the maroon palace and placed everyone they` → `armies barged into the Maroon Palace and placed everyone they`
- `the suspension of the Constitution and declaration of martial` → `the suspension of the constitution and declaration of martial`

**The Communist Purge**
- `General Luderin was swift to` → `Luderin was swift to`
- `values amongst the Sordish Youth, having founded the Young Sord to ensure a nationalist` → `values amongst the Sordish youth, having founded the Young Sords to ensure a nationalist`
- `a nationalist ethic. Additionally, General Luderin had founded the` → `a nationalist ethic. Additionally, Luderin had founded the`
- `against the coup convinced General Luderin to take drastic` → `against the coup convinced Luderin to take drastic`
- `rounded up and executed one hundred at Holsord Square, the` → `rounded up and executed in the hundreds at Holsord Square, the`

**The Civil War**
- `the Wisci Administration. When General Luderin rejected, Rikard launched an attack` → `the Wisci Administration. When Luderin rejected it, Rikard launched an attack`
- `launched an attack on General Luderin's forces in Holsord` → `launched an attack on Luderin's forces in Holsord`
- `the Sordish Civil War. General Rikard’s 7th army had` → `the Sordish Civil War. Rikard’s 7th army had`
- `armies out of the Capital, supplying the Red Youth` → `armies out of the capital, supplying the Red Youth`
- `the war and attacked General Rikard alongside General Luderin’s forces in a` → `the war and attacked Rikard with Luderin’s forces in a`
- `who had initially supported Luderin, but later turned against` → `who had initially supported Luderin but later turned against`
- `Luderin’s mass executions in 1928. Eventually with his 4th army,` → `Luderin’s mass executions in 1928, with his 4th army,`
- `defected to the Sollist Faction. Meanwhile General Rikard launched an attack` → `defected to the Sollist faction. Meanwhile Rikard launched an attack`
- `launched an attack against General Luderin, destroying his 3rd` → `launched an attack against Luderin, destroying his 3rd`
- `Army which resulted in General Rikard's death, bringing an` → `Army which resulted in Rikard's death, bringing an`

**The Second Republic**
- `in Sordish history, the United Sordland Party was elected in a` → `in Sordish history, the USP was elected in a`
- `landslide victory, elevating the Colonel into the Presidency. During` → `landslide victory, elevating the colonel into the Presidency. During`

**The Lachaven Congress**
- `the Soll Presidency and Constitution; compared to the previous` → `the Soll Presidency and constitution; compared to the previous`
- `state and particularly the Presidency had an increasingly totalist` → `state and particularly the presidency had an increasingly totalist`
- `clear opposition to the United Sordland Party, the stagnation of politics` → `clear opposition to the USP, the stagnation of politics`
- `former Republicans, despite their differences all united under one` → `former Republicans, despite their differences, all united under one`
- `under one common goal: The reformation of Sordland. This` → `under one common goal: the reformation of Sordland. This`

**The rise of the Communist Faction**
- `liberal and pro business Liberal faction (if Richter: headed by` → `liberal and pro business Liberals (if Richter: headed by`
- `Frens Richter) and the social democrats who advocated for an` → `Frens Richter) and the Social Democrats who advocated for an`
- `spearheaded by Denis Stahler. However his rejection of some` → `spearheaded by Denis Stahler. Despite his rejection of some`
- `leader. Excuse me? A bro business libertarian supporting a` → `leader. Excuse me? A pro business libertarian supporting a`

**The 1949 election**
- `face and liberal promises has attracted many from our` → `face and liberal promises have attracted many from our`
- `potential of winning the Presidency, it was decided any` → `potential of winning the presidency, it was decided any`
- `was removed as the Chairman effective immediately. (If Richter)` → `was removed as the chairman effective immediately. (If Richter)`
- `setback for the Liberal Faction, it was still by` → `setback for the Liberal faction, it was still by`
- `to ascend to the Chairmanship of the PFJP against` → `to ascend to the chairmanship of the PFJP against` (this appears twice)

**Not in the list on purpose:**
- `General Kruger` and `General Luderin EXECUTED` (in Communist Larper) keep the word `General`: the owner left it there.
- The PDF's bullet marks and numbering (`●`, `1.`) are only how the PDF lays out choices.
- The last choice "The moment of truth…" is in the PDF now; the game has had it since Round 11.

**Check:**
- Compare **every scene's text, choices and conditional text** with `PROLOGUE.txt`, scene by scene, joining its wrapped lines with a single space. Report any difference you find that isn't a row above. Don't fix such differences silently.
- Play a Richter run and a Suheil run to the end. The degree choices read `A minor in Law`, `A honours in Business`, `A minor in History` for Richter, and Suheil's three are unchanged. Skip Prologue's degree group shows the same new labels.
- `Q` after the Round 10 **worked path A** and **worked path B** (see `guide/checklist.md`) is **exactly** what it was before this step, and so is `Q` after a Skip Prologue run of each.
- Party names are still coloured (`USP`, `PFJP`), and nothing else about the screen has changed.
- No console errors.

Stop and let the owner test.

---

## Step 2: the real keyword list (and `homeland` removed)

The owner's words: *"remove homeland as a popup box word."* `homeland` was only a test word (Rounds 8 to 15). It goes. **Don't leave it in `js/glossary.js`, and don't add it anywhere else.** (The prologue text no longer needs it either; if the word `homeland` is still in a scene's text it stays as ordinary text.)

**`js/glossary.js`:** keep its header comment (Round 15's, with the `*` explained and "words inside a summary are never keywords"), and replace `window.GLOSSARY` with the list below, **word for word**. There are **29 entries**. The owner's brackets and "OR"s are already written out as separate forms (see `guide/keywords.md`, "The owner's list"), so nothing new is needed in the code. Two of the owner's words have a `*` (`Arcasia*` and `Merkopa*`, so that `Arcasian` and `Merkopan` are dotted as whole words); that is the Round 15 feature. Four forms are also party names (`United Sordland Party`, `USP`, `People’s Freedom and Justice Party`, `PFJP`): they keep their party's colour and go lighter on hover (Round 15). Nothing in the list has its own `colour`.

```js
window.GLOSSARY = [
  { words: ['Sordland', 'Kingdom of Sordland', 'Republic of Sordland'],
    summary: 'The nation you call home and destined to govern.' },
  { words: ['Lachaven'],
    summary: 'A Megalopolis Tradeport, and financial centre of Sordland.' },
  { words: ['Century of Revolutions'],
    summary: 'A significant revolutionary movement that occurred in most of Merkopa and Contana. Toppling existing monarchies in favour representative governments with a written constitution, and the creation of nation states as well as socialist states.' },
  { words: ['Merkopa*'],
    summary: 'The continent the suzerainverse is based in.' },
  { words: ['Arcasia*'],
    summary: 'A more dystopian version of the United States with more severe privatisation and political silencing.' },
  { words: ['Valgos', 'Valgos Empire'],
    summary: 'Based on what I assume to be the British Empire.' },
  { words: ['Freedom of speech'],
    summary: 'The principle that supports an individual\'s or community\'s right to articulate opinions and ideas without fear of retaliation, censorship, or legal sanction' },
  { words: ['Freedom of expression'],
    summary: 'The right to hold opinions and to seek, receive, and share information and ideas through any medium, such as speech (Umbrella term, you’re more legally accountable for what you say.)' },
  { words: ['Bludish'],
    summary: 'a minority ethnicity in Sordland concentrated in Bergia.' },
  { words: ['Watchtower of Human Rights'],
    summary: 'An inter-governmental human rights organisation known for fact-finding, impartial reporting, use of media and targeted advocacy. Bring awareness to the human rights in countries it surveys.' },
  { words: ['Sordish State Corporation'],
    summary: 'Is the main government corporation tasked with running public construction contracts in Sordland.' },
  { words: ['King Egmund'],
    summary: 'The first and only monarch in the Kingdom of Sordland.' },
  { words: ['Wisci', 'President Wisci', 'Artor S. Wisci'],
    summary: 'The first and former President of the First Republic of Sordland. Was allegedly assassinated by the Luderin junta during a prison riot in 1928.' },
  { words: ['Maroon Palace'],
    summary: 'Formerly the palace of the King Egmund, now repurposed to be the headquarters of the Sordish Government.' },
  { words: ['Luderin', 'General Luderin'],
    summary: 'A nationalist and monarchist general who overthrew the First Republic of Sordland and established a military junta. Was one of the three main commanders during the Sordish Civil War. Tried and executed in 1929.' },
  { words: ['Young Sords'],
    summary: 'A nationalist paramilitary organisation founded by General Luderin' },
  { words: ['Black Battalion'],
    summary: 'A secret police force. Must I say more?' },
  { words: ['Rikard', 'General Rikard'],
    summary: 'A communist general who attempted to overthrow Luderin’s military junta starting the Sordish Civil War. One of the main three generals during the civil war. Would eventually be chased east of Holsord before dying in battle against Tarquin Soll.' },
  { words: ['Tarquin Soll', 'Colonel Tarquin Soll', 'Soll', 'Colonel Soll'],
    summary: 'One of the three main generals during the Sordish Civil War. Killed Rikard in battle and had Luderin executed. Would go on to found the Second Republic of Sordland, serving as its First President for 16 years before retiring after losing the 1946 USP congress.' },
  { words: ['Supreme Court'],
    summary: 'The highest court in Sordland.' },
  { words: ['United Sordland Party', 'USP'],
    summary: 'Depending on who you ask. The Centre-Right of Sordish politics. Founded by Tarquin Soll.' },
  { words: ['People’s Freedom and Justice Party', 'PFJP'],
    summary: 'Depending on who you ask. The Centre-Left of Sordish politics. Founded by many former members of the Republican Party.' },
  { words: ['Soll Dam'],
    summary: 'A dam which powers a significant amount of Bergia and the city of Deyr.' },
  { words: ['Izzam'],
    summary: 'a Bludish village that got wiped off the fucking face of the Merkopan continent for the Soll Dam project.' },
  { words: ['Watani Aschraf'],
    summary: 'A man of Bludish descent who caught in the crossfire and killed. Seen somewhat as a martyr to the beginning of Bludish resistance to the Sordish state.' },
  { words: ['Bludish Freedom Party'],
    summary: 'A regional party representing Bludish people that was banned after the Izzam Incident.' },
  { words: ['Special Zone of Bergia'],
    summary: 'Established in 1935 to address the growing unrest in Bergia following the Izzam incident. The governor, appointed by the President hold a special and more concentrated power to address Bergia’s concerns.' },
  { words: ['Alphonso', 'Ewald Alphonso'],
    summary: 'A business tycoon and CEO of GASOM. Defeated Tarquin Soll in the 1946 USP congress and assumed the position of Vice President, but was de facto President. Lost the 1949 election to the PFJP.' },
  { words: ['Ludwig van Kroos'],
    summary: 'The former chairman of the PFJP, sacked due to the potential of his affair with his secretary becoming a scandal in a highly competitive election. Without his crucial sacking in this timeline, the events of Sordish Democracy would’ve never occurred. And all roads would lead to the canon events.' }
];
```

The owner's wording is kept as written, **including the strong language in the Izzam summary**. The summaries are the owner's text with the same kind of fixes as the prologue's: I corrected `damn` to `dam`, a doubled `main`, `Luderins` to `Luderin’s`, four stray capitals (`Monarchies`, `Continent`, `Junta`, `Business`) and three lower-case `bludish`es (now `Bludish`, as in the prologue), and nothing else. Grammar and punctuation are the owner's (for example, the missing full stops on two summaries). **Don't "improve" a summary.**

**Check** (all 29 appear in the prologue's paragraphs; this is the first scene where each does):

| Keyword | First scene it's in |
|---|---|
| Sordland | Birth of the Reformist Spirit |
| Lachaven | Degree Specialisation at University |
| Century of Revolutions | The Great Debate |
| Merkopa | The Great Debate |
| Arcasia | The Great Debate |
| Valgos | The Great Debate |
| Freedom of speech | The Great Debate |
| Freedom of expression | The Great Debate |
| Bludish | The Bludish Problem |
| Watchtower of Human Rights | The Bludish Problem |
| Sordish State Corporation | Post-University Internship |
| King Egmund | Birth of the Republic |
| Wisci | Birth of the Republic |
| Maroon Palace | Luderin's Coup |
| Luderin | Communist Larper |
| Young Sords | The Communist Purge |
| Black Battalion | The Communist Purge |
| Rikard | The Civil War |
| Tarquin Soll | Communist Larper |
| Supreme Court | The Second Republic |
| United Sordland Party | The Second Republic |
| People’s Freedom and Justice Party | The Lachaven Congress |
| Soll Dam | The Izzam incident |
| Izzam | The Izzam incident |
| Watani Aschraf | The Izzam incident |
| Bludish Freedom Party | The Izzam incident |
| Special Zone of Bergia | The Izzam incident |
| Alphonso | An extraordinary USP Congress |
| Ludwig van Kroos | The 1949 election |

- Each shows its box on hover, with the owner's summary as **plain text**, and its whole matched text is dotted: **`Soll Dam`** as one word (but `Soll` alone elsewhere), **`Bludish Freedom Party`** as one (but `Bludish` alone elsewhere), **`Artor S. Wisci`** (the full stop inside it is dotted, the comma after it isn't), **`Valgos Empire`**, **`Merkopan`** (but not the word `continent` after it), **`Arcasian`**, and **`General Luderin`** and **`General Rikard`** where the text still has `General`. `General Kruger` isn't dotted.
- The four party forms (`USP`, `United Sordland Party`, `PFJP`, `People’s Freedom and Justice Party`) are dotted in the party's colour, go a lighter shade on hover, and are never green or gold. Every other keyword is green with a gold hover.
- **Nothing inside a box is a keyword:** hover `Century of Revolutions` (its summary mentions `Merkopa`) and `Izzam` (its summary mentions `Merkopan`, `Soll Dam` and `Bludish`): the box is plain text, with no dotted words and no second box.
- **Never in titles, dates, choices or the timeline:** the scene titles *The Izzam incident* and *The Lachaven Congress*, and the choices `Freedom of speech` and `Business at the Lachaven Business School`, have no dotted words.
- **Options:** with **Hover words** Off, every one of them looks like plain text (party-coloured ones keep only their colour) and tapping does nothing.
- `homeland` is gone from `js/glossary.js`, and the word `homeland` typed into a `text-area` gets no keyword.
- No console errors, and nothing else has changed.

Stop and let the owner test.

---

## Step 3: check the work

Run the checklist's "The prologue and the real keywords (Round 16)" section in `guide/checklist.md`, then tick Round 16 in `CLAUDE.md`.

**Tell the owner in your report:**
- That **Hover words** (Options) switches off every one of these pop-up words, and that the Options haven't changed otherwise.
- `A honours in Business`: the owner's wording is kept as written, but "an honours" is the usual grammar. It's theirs to change.
- That USP is hard to read on the dark prologue, as `guide/parties.md` says (the lighter hover helps), and that `Sordland` is a keyword too, so it is dotted every time it appears on its own (that's very often), as is `Soll`.
- That a combined form such as `President Artor S. Wisci` dots only `Artor S. Wisci` (the owner's brackets mean *either* word, not both). If they want the whole phrase dotted, it needs one more form in `words`.
- Anything that looked wrong that you left alone.
