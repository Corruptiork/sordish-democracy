// Music manager.
// Based on base game: out/html/game.js → setVolume / togglePausePlay / updateAudio
// (dendryUI.currentAudio). Uses one <audio> element per track.
//
// The Main Theme (Intro UI) and the Prologue music (js/prologue.js). Planned later (not built yet):
//  - each UI has its own list of tracks, played in order and repeated when all have played;
//  - switching UI pauses the current track and remembers its timestamp, and coming back resumes it;
//  - "once only" tracks (like the Main Theme) and summary tracks are never resumed or repeated;
//  - a priority track (e.g. Suspense) can interrupt everything else.
(function() {
  var TRACKS = {
    main_theme: { src: 'assets/music/main_theme.mp4', loop: true, onceOnly: true },
    prologue: { src: 'assets/music/prologue.mp4', loop: true }   // starts quietly by itself, so no fade-in
  };

  var music = {
    currentId: null,
    currentAudio: null,
    finished: {},  // once-only tracks that have been stopped for good
    held: false    // paused for a video (js/prologue.js): Music On can't resume it
  };

  // Tracks fading out. Each has its own timer, so a fade never touches the
  // current track (e.g. the Main Theme fading out while the Prologue starts).
  var fading = [];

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

  // Plays a track again from the beginning, even a once-only one that has
  // finished (used by New Game, which counts as a fresh start). Whatever else
  // is playing fades out over `ms` (the same track stops at once).
  music.restart = function(id, ms) {
    music.held = false;
    music.fadeOutAndStop(music.currentId === id ? 0 : (ms || 0));
    delete music.finished[id];
    music.play(id);
  };

  // Carries on from the current point (used when Music is turned back On).
  music.resume = function() {
    if (music.held) {
      return;   // a video is playing; release() carries on when it ends
    }
    if (music.currentAudio && music.currentAudio.paused && !window.settings.disable_audio) {
      music.currentAudio.play().catch(function() {});
    }
  };

  // Pauses without losing the current point (used when Music is turned Off).
  // Tracks that were fading out just stop.
  music.pause = function() {
    if (music.currentAudio) {
      music.currentAudio.pause();
    }
    fading.slice().forEach(function(f) { f.finish(); });
  };

  // Holds the current track for a video (the Prologue music rule 5): it
  // pauses, keeping its place, and Music On can't start it until release().
  music.hold = function() {
    music.held = true;
    if (music.currentAudio) {
      music.currentAudio.pause();
    }
  };

  // The video has ended: the track carries on from where it paused (if Music is On).
  music.release = function() {
    music.held = false;
    music.resume();
  };

  // Based on base game: out/html/game.js → setVolume
  // Applies to the current track at once, even while another fades out.
  music.setVolume = function(volume) {
    if (music.currentAudio) {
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
    var f = { timer: null };
    f.finish = function() {
      clearInterval(f.timer);
      var i = fading.indexOf(f);
      if (i >= 0) fading.splice(i, 1);
      audio.pause();
      audio.src = '';
      if (callback) {
        var cb = callback;
        callback = null;
        cb();
      }
    };
    if (audio.paused || !ms) {
      f.finish();
      return;
    }
    fading.push(f);
    f.timer = setInterval(function() {
      step++;
      audio.volume = Math.max(0, startVolume * (1 - step / steps));
      if (step >= steps) {
        f.finish();
      }
    }, ms / steps);
  };

  window.music = music;
}());
