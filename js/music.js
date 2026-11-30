// Music manager.
// Based on base game: out/html/game.js → setVolume / togglePausePlay / updateAudio
// (dendryUI.currentAudio). Uses one <audio> element per track.
//
// Only the Main Theme is used for now. Planned later (not built yet):
//  - each UI has its own list of tracks, played in order and repeated when all have played;
//  - switching UI pauses the current track and remembers its timestamp, and coming back resumes it;
//  - "once only" tracks (like the Main Theme) and summary tracks are never resumed or repeated;
//  - a priority track (e.g. Suspense) can interrupt everything else.
(function() {
  var TRACKS = {
    main_theme: { src: 'assets/music/main_theme.mp4', loop: true, onceOnly: true }
  };

  var music = {
    currentId: null,
    currentAudio: null,
    finished: {},   // once-only tracks that have been stopped for good
    fadeTimer: null
  };

  function targetVolume() {
    return window.settings.volume / 100;
  }

  // Starts a track. A once-only track that has already been stopped never plays again.
  music.play = function(id) {
    var track = TRACKS[id];
    if (!track || music.finished[id]) {
      return;
    }
    if (music.currentId === id && music.currentAudio) {
      music.resume();
      return;
    }
    var audio = new Audio(track.src);
    audio.loop = track.loop;
    audio.volume = targetVolume();
    music.currentId = id;
    music.currentAudio = audio;
    if (!window.settings.disable_audio) {
      audio.play().catch(function() {
        // The browser refused to play (no user interaction yet); ignore.
      });
    }
  };

  // Carries on from the current point (used when Music is turned back On).
  music.resume = function() {
    if (music.currentAudio && music.currentAudio.paused && !window.settings.disable_audio) {
      music.currentAudio.play().catch(function() {});
    }
  };

  // Pauses without losing the current point (used when Music is turned Off).
  music.pause = function() {
    if (music.currentAudio) {
      music.currentAudio.pause();
    }
  };

  // Based on base game: out/html/game.js → setVolume
  music.setVolume = function(volume) {
    if (music.currentAudio && !music.fadeTimer) {
      music.currentAudio.volume = volume / 100;
    }
  };

  // Fades the current track out over `ms` milliseconds and stops it.
  // Once-only tracks are marked as finished so they never play again.
  music.fadeOutAndStop = function(ms, callback) {
    var audio = music.currentAudio;
    var id = music.currentId;
    if (id && TRACKS[id].onceOnly) {
      music.finished[id] = true;
    }
    music.currentAudio = null;
    music.currentId = null;
    if (!audio) {
      if (callback) callback();
      return;
    }
    var steps = 20;
    var startVolume = audio.volume;
    var step = 0;
    var finish = function() {
      clearInterval(music.fadeTimer);
      music.fadeTimer = null;
      audio.pause();
      audio.src = '';
      if (callback) callback();
    };
    if (audio.paused || !ms) {
      finish();
      return;
    }
    music.fadeTimer = setInterval(function() {
      step++;
      audio.volume = Math.max(0, startVolume * (1 - step / steps));
      if (step >= steps) {
        finish();
      }
    }, ms / steps);
  };

  window.music = music;
}());
