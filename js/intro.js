// Introduction UI: the Intro UI menu and its pages (the opening sequence is in js/opening.js).
//
// Pages work like the base game's Dendry scenes: each has an optional heading,
// some paragraphs and a list of choices drawn as ul.choices. A choice either
// goes to another page (like Dendry's "@scene: Label") or runs an action.
(function() {
  var FADE_OUT_MS = 1200;  // Intro UI fade out after Start Game
  var leaving = false;     // Start Game has been pressed

  // When the owner adds the real link, put it here (e.g. 'https://discord.gg/...').
  var DISCORD_LINK = ''; // PLACEHOLDER

  // ---- Achievements ----
  // Based on base game: source/scenes/game_over.scene.dry → @achievements.
  // Earned achievements are kept in localStorage so they carry over between
  // playthroughs, as in the base game.
  var ACHIEVEMENTS_KEY = GAME_TITLE + '_achievements';
  var ACHIEVEMENTS = [
    { id: 'placeholder_1', title: 'PLACEHOLDER TEXT', description: 'PLACEHOLDER TEXT' },
    { id: 'placeholder_2', title: 'PLACEHOLDER TEXT', description: 'PLACEHOLDER TEXT' },
    { id: 'placeholder_3', title: 'PLACEHOLDER TEXT', description: 'PLACEHOLDER TEXT' },
    { id: 'placeholder_4', title: 'PLACEHOLDER TEXT', description: 'PLACEHOLDER TEXT' }
  ];

  function loadEarnedAchievements() {
    try {
      return JSON.parse(localStorage.getItem(ACHIEVEMENTS_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  // For the game to call later, e.g. window.unlockAchievement('placeholder_1').
  window.unlockAchievement = function(id) {
    var earned = loadEarnedAchievements();
    earned[id] = true;
    try {
      localStorage.setItem(ACHIEVEMENTS_KEY, JSON.stringify(earned));
    } catch (e) {}
  };

  function renderAchievements(content) {
    var earned = loadEarnedAchievements();
    var count = ACHIEVEMENTS.filter(function(a) { return earned[a.id]; }).length;
    addParagraph(content, 'Completed: ' + count + '/' + ACHIEVEMENTS.length, 'achievement-count');

    var grid = document.createElement('div');
    grid.className = 'achievement-grid';
    ACHIEVEMENTS.forEach(function(a) {
      var card = document.createElement('div');
      card.className = 'achievement-card' + (earned[a.id] ? '' : ' not-earned');
      var image = document.createElement('div');
      image.className = 'achievement-image';
      var text = document.createElement('div');
      text.className = 'achievement-text';
      var title = document.createElement('b');
      title.textContent = a.title;
      var description = document.createElement('div');
      description.className = 'achievement-description';
      description.textContent = a.description;
      text.appendChild(title);
      text.appendChild(description);
      card.appendChild(image);
      card.appendChild(text);
      grid.appendChild(card);
    });
    content.appendChild(grid);
  }

  // ---- Discord ----
  function renderDiscord(content) {
    addParagraph(content, 'PLACEHOLDER TEXT');
    var p = document.createElement('p');
    p.appendChild(document.createTextNode('Discord link: '));
    if (DISCORD_LINK) {
      var a = document.createElement('a');
      a.href = DISCORD_LINK;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.textContent = DISCORD_LINK;
      p.appendChild(a);
    } else {
      p.appendChild(document.createTextNode('PLACEHOLDER TEXT'));
    }
    content.appendChild(p);
  }

  // ---- Pages ----
  // Library menu. Based on base game: source/scenes/library.scene.dry → @menu.
  // Each topic page shows its text and then this same list (go-to: menu).
  var LIBRARY_MENU = [
    { label: 'Sordish system of government', goTo: 'library_government' },
    { label: 'Timeline of canon events surrounding Sordland', goTo: 'library_timeline' },
    { label: 'Demographics', goTo: 'library_demographics' },
    { label: 'Political Parties/Organisations', goTo: 'library_parties' },
    { label: 'Internal Factions', goTo: 'library_factions' },
    { label: 'International Relations', goTo: 'library_international' },
    { label: 'Exit Library', goTo: 'menu' }
  ];

  // Credits sub-pages. Based on base game: source/scenes/credits.scene.dry
  var BACK_TO_CREDITS = [{ label: 'Back', goTo: 'credits' }];
  var BACK_TO_MENU = [{ label: 'Back', goTo: 'menu' }];

  var PAGES = {
    // Centre menu box. Based on base game: source/scenes/root.scene.dry → @start_menu_2
    menu: {
      choices: [
        { label: 'Start Game', bold: true, action: function() { window.startGame(); } },
        { label: 'Library', goTo: 'library' },
        { label: 'Credits', goTo: 'credits' },
        { label: 'Discord', goTo: 'discord' }
      ]
    },

    library: {
      title: 'The Library',
      paragraphs: ["Here you will find information on the government and politics of the Sordland. Given the obscurity of Sordland's lore, hypotheses have been made when relevant, with sources cited when relevant."],
      choices: LIBRARY_MENU
    },
    library_government: { title: 'Sordish system of government', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_timeline: { title: 'Timeline of canon events surrounding Sordland', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_demographics: { title: 'Demographics', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_parties: { title: 'Political Parties/Organisations', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_factions: { title: 'Internal Factions', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_international: { title: 'International Relations', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },

    credits: {
      title: 'Credits',
      paragraphs: ['PLACEHOLDER TEXT'],
      choices: [
        { label: 'Music Sources', goTo: 'credits_music' },
        { label: 'Image Sources', goTo: 'credits_images' },
        { label: 'Other Sources', goTo: 'credits_other' },
        { label: 'Back', goTo: 'menu' }
      ]
    },
    credits_music: { title: 'Music Sources', paragraphs: ['PLACEHOLDER TEXT'], choices: BACK_TO_CREDITS },
    credits_images: { title: 'Image Sources', paragraphs: ['PLACEHOLDER TEXT'], choices: BACK_TO_CREDITS },
    credits_other: {
      title: 'Other Sources',
      paragraphs: [
        'PLACEHOLDER TEXT',
        'Based on "Social Democracy: An Alternate History" by Autumn Chen (MIT licence).'
      ],
      choices: BACK_TO_CREDITS
    },

    // Discord page (Germany to Save style)
    discord: { title: 'Discord', render: renderDiscord, choices: BACK_TO_MENU },

    // Achievements page (Germany to Save format)
    achievements: { title: 'Achievements', render: renderAchievements, choices: BACK_TO_MENU }
  };

  function addParagraph(parent, text, className) {
    var p = document.createElement('p');
    p.textContent = text;
    if (className) {
      p.className = className;
    }
    parent.appendChild(p);
  }

  // Draws a page into #content. The top bar and title stay as they are, and
  // the music is not touched. Based on Dendry's goToScene.
  window.goToPage = function(id) {
    if (leaving) {
      return;
    }
    var page = PAGES[id];
    var content = document.getElementById('content');
    content.innerHTML = '';
    content.className = (id === 'menu') ? 'menu-box' : 'page-box';

    if (page.title) {
      var h1 = document.createElement('h1');
      h1.textContent = page.title;
      content.appendChild(h1);
    }
    (page.paragraphs || []).forEach(function(text) {
      addParagraph(content, text);
    });
    if (page.render) {
      page.render(content);
    }

    // Based on base game: ul.choices
    var ul = document.createElement('ul');
    ul.className = 'choices';
    page.choices.forEach(function(choice) {
      var li = document.createElement('li');
      var a = document.createElement('a');
      a.href = '#';
      a.textContent = choice.label;
      if (choice.bold) {
        a.style.fontWeight = 'bold';
      }
      li.appendChild(a);
      li.onclick = function(evt) {
        evt.preventDefault();
        if (choice.action) {
          choice.action();
        } else {
          window.goToPage(choice.goTo);
        }
      };
      ul.appendChild(li);
    });
    content.appendChild(ul);
    window.scrollTo(0, 0);
  };

  // ---- Start Game ----
  // The only button that stops the Main Theme. After this it never plays again.
  window.startGame = function() {
    if (leaving) {
      return;
    }
    leaving = true;
    window.hideOptions();
    window.hideSaveSlots();
    window.music.fadeOutAndStop(1000);

    var page = document.getElementById('page');
    page.classList.remove('revealed');
    var afterFade = function() {
      document.getElementById('content').innerHTML = '';
      // Prologue UI goes here: waiting for the owner's prompts
    };
    if (window.settings.animate) {
      setTimeout(afterFade, FADE_OUT_MS);
    } else {
      afterFade();
    }
  };

  // The opening sequence before the Intro UI is in js/opening.js.

  // Escape closes whichever overlay is open.
  function onKeyDown(evt) {
    if (evt.key === 'Escape') {
      window.hideOptions();
      window.hideSaveSlots();
    }
  }

  document.addEventListener('DOMContentLoaded', function() {
    window.applySettings();
    window.goToPage('menu');
    document.addEventListener('keydown', onKeyDown);
  });
}());
