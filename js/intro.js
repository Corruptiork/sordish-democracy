// Introduction UI: the Intro UI menu and its pages (the opening sequence is in js/opening.js).
//
// Pages work like the base game's Dendry scenes: each has an optional heading,
// some paragraphs and a list of choices drawn as ul.choices. A choice either
// goes to another page (like Dendry's "@scene: Label") or runs an action.
(function() {
  var FADE_OUT_MS = 1200;  // Intro UI fade out after Start Game
  var leaving = false;     // Start Game has been pressed (the game has started)
  var fadeTimer = null;

  var DISCORD_LINK = 'https://discord.gg/7aR7FmXcqh';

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
    var img = document.createElement('img');
    img.className = 'discord-image';
    img.src = 'assets/img/divorce.jpg';
    img.alt = '';
    content.appendChild(img);
    var p = document.createElement('p');
    p.className = 'discord-link';
    var a = document.createElement('a');
    a.href = DISCORD_LINK;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = 'discord.gg/7aR7FmXcqh';
    p.appendChild(a);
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
      textArea: true,   // the Library's paragraphs are areas of text (keywords)
      title: 'The Library',
      paragraphs: ["Here you will find information on the government and politics of the Sordland. Given the obscurity of Sordland's lore, hypotheses have been made when relevant, with sources cited when relevant."],
      choices: LIBRARY_MENU
    },
    library_government: { textArea: true, title: 'Sordish system of government', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_timeline: { textArea: true, title: 'Timeline of canon events surrounding Sordland', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_demographics: { textArea: true, title: 'Demographics', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_parties: { textArea: true, title: 'Political Parties/Organisations', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_factions: { textArea: true, title: 'Internal Factions', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },
    library_international: { textArea: true, title: 'International Relations', paragraphs: ['PLACEHOLDER TEXT'], choices: LIBRARY_MENU },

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
    discord: { title: 'Divorce leads children to the worst places...', render: renderDiscord, choices: BACK_TO_MENU },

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
    return p;
  }

  // Draws a page into #content. The top bar and title stay as they are, and
  // the music is not touched. Based on Dendry's goToScene.
  window.goToPage = function(id) {
    if (leaving) {
      return;
    }
    var page = PAGES[id];
    window.keywords.hide();   // the page changes
    var content = document.getElementById('content');
    content.innerHTML = '';
    // classList, not className, so a fade in progress ('faded-out') is kept.
    content.classList.toggle('menu-box', id === 'menu');
    content.classList.toggle('page-box', id !== 'menu');
    content.classList.toggle('achievements-box', id === 'achievements');
    // The Sordland map shows only on the main menu, not on the pages.
    document.getElementById('intro-banner').hidden = (id !== 'menu');
    document.getElementById('mid_panel').classList.toggle('with-banner', id === 'menu');

    if (page.title) {
      var h1 = document.createElement('h1');
      h1.textContent = page.title;
      content.appendChild(h1);
    }
    (page.paragraphs || []).forEach(function(text) {
      var p = addParagraph(content, text);
      // An area of text: keywords appear here by themselves (guide/keywords.md).
      if (page.textArea) p.classList.add('text-area');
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

  // ---- Fading the title and menu box ----
  // The top bar is never faded, so its links stay during the game, as in the base game.
  var FADING_IDS = ['game-title', 'intro-banner', 'content'];

  function setIntroFaded(faded) {
    FADING_IDS.forEach(function(id) {
      document.getElementById(id).classList.toggle('faded-out', faded);
    });
  }

  // Runs `fn` once the fade has finished.
  function afterFade(fn) {
    clearTimeout(fadeTimer);
    fadeTimer = setTimeout(fn, FADE_OUT_MS);
  }

  // New Game is greyed out until the game has started.
  function updateNewGameLink() {
    var link = document.getElementById('new-game-link');
    link.classList.toggle('disabled', !leaving);
    link.setAttribute('aria-disabled', leaving ? 'false' : 'true');
  }

  function hideAllOverlays() {
    window.hideOptions();
    window.hideSaveSlots();
    window.hideNewGameConfirm();
    window.hideSkipPrologue();
  }

  // ---- Start Game ----
  // The only button that stops the Main Theme (New Game starts it again).
  window.startGame = function() {
    if (leaving) {
      return;
    }
    leaving = true;
    updateNewGameLink();
    hideAllOverlays();
    // The Main Theme fades out and the prologue music starts at the same
    // moment, at full volume (the track starts quietly by itself).
    window.music.fadeOutAndStop(1000);
    window.music.play('prologue');

    setIntroFaded(true);
    // The screen fades to black with the Intro UI, then the quote and the
    // prologue screen (js/prologue.js).
    window.prologue.start();
    afterFade(function() {
      document.getElementById('content').innerHTML = '';
    });
  };

  // ---- New Game ----
  // Based on base game: the header's "New Game" link (out/html/index.html →
  // #header-links), which restarts from the beginning. Save slots, achievements
  // and settings carry over between games.
  window.newGame = function() {
    if (!leaving) {
      return;  // Greyed out before the game has started.
    }
    hideAllOverlays();
    var confirm_element = document.getElementById('new-game-confirm');
    confirm_element.style.display = 'block';
    window.keywords.hide();   // an overlay opens
    if (window.prologue) window.prologue.hideMessage();
    if (!confirm_element.onclick) {
      // Clicking outside the panel closes it.
      confirm_element.onclick = function(evt) {
        if (evt.target === confirm_element) {
          window.hideNewGameConfirm();
        }
      };
      document.getElementById('new_game_no').onclick = window.hideNewGameConfirm;
      document.getElementById('new_game_yes').onclick = confirmNewGame;
    }
  };

  window.hideNewGameConfirm = function() {
    document.getElementById('new-game-confirm').style.display = 'none';
  };

  // New Game's "Yes". Also run straight away, without the question, by a
  // prologue choice with newGame: true (js/prologue.js).
  function confirmNewGame() {
    hideAllOverlays();

    // Reset the game. Based on base game: root.scene.dry → @start
    Q = startingState();
    // Reset anything else here when the game is built

    // Clicking Yes lets the browser play sound, so the Main Theme starts
    // again from the beginning (following the Music and volume settings),
    // while the prologue music fades out over about 1000ms (PLACEHOLDER).
    window.music.restart('main_theme', 1000);

    // Fade the game screen out, then the title and main menu back in.
    // Never replays the opening sequence.
    clearTimeout(fadeTimer);
    var backToMenu = function() {
      leaving = false;
      updateNewGameLink();
      window.goToPage('menu');
      setIntroFaded(false);
      window.scrollTo(0, 0);
    };
    if (window.prologue.isShowing()) {
      // The prologue fades out and the Merkopa background comes back. The
      // game's black screen goes too, in case the prologue was ending.
      window.game.hide();
      window.prologue.hide(backToMenu);
    } else if (window.game.isShowing()) {
      // The game screen fades out (js/game.js).
      window.game.hide(backToMenu);
    } else {
      document.getElementById('content').classList.add('faded-out');
      afterFade(backToMenu);
    }
  }

  window.confirmNewGame = confirmNewGame;

  // The opening sequence before the Intro UI is in js/opening.js.

  // Escape closes whichever overlay is open.
  function onKeyDown(evt) {
    if (evt.key === 'Escape') {
      hideAllOverlays();
    }
  }

  document.addEventListener('DOMContentLoaded', function() {
    window.applySettings();
    window.goToPage('menu');
    document.addEventListener('keydown', onKeyDown);
  });
}());
