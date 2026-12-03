// Player settings, saved to localStorage.
// Based on base game: out/html/game.js → loadSettings / saveSettings and the
// dendryUI setting fields (disable_bg, show_portraits, animate, disable_audio,
// volume, dark_mode), plus the Options overlay that edits them.
(function() {
  var SETTINGS_KEY = GAME_TITLE + '_settings';

  var DEFAULT_SETTINGS = {
    disable_bg: false,
    show_portraits: true,   // "Event images"
    animate: true,
    skip_intro: false,      // "Skip intro": cuts the logo and loading screen (next page load)
    disable_audio: false,   // "Music"
    volume: 100,            // Music volume, 0–100
    disable_sfx: false,     // "Sound effects" (the Denis Stahler video)
    sfx_volume: 100,        // Effects volume, 0–100
    dark_mode: true         // Dark mode is the default
  };

  window.settings = {};

  // The opening sequence always animates, so the Animations setting only
  // applies once it has finished (js/opening.js sets this to true).
  window.openingFinished = false;

  window.loadSettings = function() {
    var saved = {};
    try {
      saved = JSON.parse(localStorage.getItem(SETTINGS_KEY)) || {};
    } catch (e) {
      saved = {};
    }
    for (var key in DEFAULT_SETTINGS) {
      window.settings[key] = (key in saved) ? saved[key] : DEFAULT_SETTINGS[key];
    }
  };

  window.saveSettings = function() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(window.settings));
    } catch (e) {
      // localStorage can be blocked (e.g. private windows); the game still runs.
    }
  };

  // Applies the settings that change how the page looks.
  // Based on base game: out/html/game.js → window.onload
  window.applySettings = function() {
    // The prologue is always dark, whatever the Colour scheme (js/prologue.js).
    var inPrologue = document.body.classList.contains('in-prologue');
    document.body.classList.toggle('dark-mode', window.settings.dark_mode || inPrologue);
    document.body.classList.toggle('no-background', window.settings.disable_bg);
    document.body.classList.toggle('no-event-images', !window.settings.show_portraits);
    document.body.classList.toggle('no-animations', window.openingFinished && !window.settings.animate);
    // Play, pause, show or hide the animated background (js/background.js).
    if (window.background) window.background.update();
  };

  // ---- Options overlay ----
  // Based on base game: out/html/game.js → showOptions / hideOptions
  window.showOptions = function() {
    var options_element = document.getElementById('options');
    window.populateOptions();
    options_element.style.display = 'block';
    window.keywords.hide();   // an overlay opens
    if (window.prologue) window.prologue.hideMessage();
    if (!options_element.onclick) {
      // Clicking outside the panel closes it.
      options_element.onclick = function(evt) {
        if (evt.target === options_element) {
          window.hideOptions();
        }
      };
    }
  };

  window.hideOptions = function() {
    document.getElementById('options').style.display = 'none';
  };

  // Ticks the radio buttons and sets the sliders to match the saved settings.
  // Based on base game: out/html/game.js → populateOptions
  window.populateOptions = function() {
    var s = window.settings;
    document.getElementById(s.disable_bg ? 'backgrounds_no' : 'backgrounds_yes').checked = true;
    document.getElementById(s.show_portraits ? 'images_yes' : 'images_no').checked = true;
    document.getElementById(s.animate ? 'animate_yes' : 'animate_no').checked = true;
    document.getElementById(s.skip_intro ? 'skip_intro_yes' : 'skip_intro_no').checked = true;
    document.getElementById(s.disable_audio ? 'audio_no' : 'audio_yes').checked = true;
    document.getElementById(s.disable_sfx ? 'sfx_no' : 'sfx_yes').checked = true;
    document.getElementById(s.dark_mode ? 'dark_mode' : 'light_mode').checked = true;
    document.getElementById('volume').value = s.volume;
    document.getElementById('volume_value').textContent = s.volume + '%';
    document.getElementById('sfx_volume').value = s.sfx_volume;
    document.getElementById('sfx_volume_value').textContent = s.sfx_volume + '%';
  };

  // Based on base game: out/html/game.js → enableBg / disableBg
  window.enableBg = function() {
    window.settings.disable_bg = false;
    window.applySettings();
    window.saveSettings();
  };
  window.disableBg = function() {
    window.settings.disable_bg = true;
    window.applySettings();
    window.saveSettings();
  };

  // Based on base game: out/html/game.js → enableImages / disableImages
  // (saved only: there are no events yet)
  window.enableImages = function() {
    window.settings.show_portraits = true;
    window.saveSettings();
  };
  window.disableImages = function() {
    window.settings.show_portraits = false;
    window.saveSettings();
  };

  // Based on base game: out/html/game.js → enableAnimate / disableAnimate
  window.enableAnimate = function() {
    window.settings.animate = true;
    window.applySettings();
    window.saveSettings();
  };
  window.disableAnimate = function() {
    window.settings.animate = false;
    window.applySettings();
    window.saveSettings();
  };

  // Skip intro (new, not in the base game). Takes effect from the next page load.
  window.enableSkipIntro = function() {
    window.settings.skip_intro = true;
    window.saveSettings();
  };
  window.disableSkipIntro = function() {
    window.settings.skip_intro = false;
    window.saveSettings();
  };

  // Based on base game: out/html/game.js → enableAudio / disableAudio.
  // Off pauses the music; On carries on from the same point.
  window.enableAudio = function() {
    window.settings.disable_audio = false;
    window.music.resume();
    window.saveSettings();
  };
  window.disableAudio = function() {
    window.settings.disable_audio = true;
    window.music.pause();
    window.saveSettings();
  };

  // Based on base game: out/html/game.js → setVolume
  window.setVolume = function(volume) {
    window.settings.volume = parseInt(volume, 10);
    document.getElementById('volume_value').textContent = window.settings.volume + '%';
    window.music.setVolume(window.settings.volume);
    window.saveSettings();
  };

  // Sound effects: so far only the Denis Stahler video (js/prologue.js)
  // uses them, and changes apply to it live.
  function updateSfx() {
    if (window.prologue) window.prologue.updateVideoVolume();
  }
  window.enableSfx = function() {
    window.settings.disable_sfx = false;
    updateSfx();
    window.saveSettings();
  };
  window.disableSfx = function() {
    window.settings.disable_sfx = true;
    updateSfx();
    window.saveSettings();
  };
  window.setSfxVolume = function(volume) {
    window.settings.sfx_volume = parseInt(volume, 10);
    document.getElementById('sfx_volume_value').textContent = window.settings.sfx_volume + '%';
    updateSfx();
    window.saveSettings();
  };

  // Based on base game: out/html/game.js → enableLightMode / enableDarkMode
  window.enableLightMode = function() {
    window.settings.dark_mode = false;
    window.applySettings();
    window.saveSettings();
  };
  window.enableDarkMode = function() {
    window.settings.dark_mode = true;
    window.applySettings();
    window.saveSettings();
  };

  window.loadSettings();
}());
