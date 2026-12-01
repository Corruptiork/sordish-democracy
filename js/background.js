// Background: the animated Merkopa map, with the still (merkopa.jpg, the CSS
// background-image of .background) always underneath it.
// Based on base game: .background #bg1 (the base game only has a still image).
//
//   Background On,  Animations On,  video can play → the animation, looping, silent
//   Background On,  Animations Off                 → the still
//   Background On,  Animations On,  video can't play (fails, no MP4,
//                   play() refused, not ready yet) → the still
//   Background Off                                 → neither: plain background colour
//
// Whenever the video isn't showing it's paused. With Animations Off at page
// load the video isn't downloaded at all; it only loads once Animations is On.
(function() {
  var VIDEO_FADE_IN_MS = 600;  // PLACEHOLDER

  var video = null;
  var source = null;
  var loadStarted = false;
  var failed = false;       // failed to load, or the browser can't play MP4
  // False until the opening starts showing the map. Before that the video
  // stays paused behind the black.
  var revealed = false;
  // True if the video was already ready when the map was revealed: then it
  // appears at once, so the map never jumps from the still to the animation.
  var showInstantly = false;

  var readyResolve;
  var ready = new Promise(function(resolve) { readyResolve = resolve; });

  function wantVideo() {
    var s = window.settings;
    // The prologue picture covers the background, so the video pauses under it.
    var inPrologue = document.body.classList.contains('in-prologue');
    return revealed && !failed && s.animate && !s.disable_bg && !inPrologue;
  }

  function ensureLoaded() {
    if (loadStarted || !video) return;
    loadStarted = true;
    if (!video.canPlayType || video.canPlayType('video/mp4') === '') {
      onFailed();
      return;
    }
    video.preload = 'auto';
    video.load();
  }

  function onFailed() {
    failed = true;
    readyResolve();
    setShown(false, true);
    if (video) video.pause();
  }

  // Shows or hides the video over the still.
  function setShown(shown, instant) {
    if (!video) return;
    if (instant) {
      video.style.transition = 'none';
      video.classList.toggle('shown', shown);
      void video.offsetWidth;
      video.style.transition = '';
    } else {
      video.style.transition = 'opacity ' + VIDEO_FADE_IN_MS + 'ms ease';
      video.classList.toggle('shown', shown);
    }
  }

  // Plays or pauses the video to match the settings. Called by
  // window.applySettings, so changing Options applies straight away.
  function update() {
    if (!video) return;
    if (window.settings.animate) ensureLoaded();
    if (wantVideo()) {
      if (video.paused) {
        var promise = video.play();
        if (promise && promise.catch) {
          // play() refused (e.g. iPhone Low Power Mode): the still stays.
          // It's tried again the next time the settings change.
          promise.catch(function() { setShown(false, true); });
        }
      }
    } else {
      video.pause();
      setShown(false, true);
    }
  }

  window.background = {
    update: update,
    // The opening is about to show the map (js/opening.js).
    reveal: function() {
      revealed = true;
      showInstantly = !!video && video.readyState >= 3;  // HAVE_FUTURE_DATA
      update();
    },
    // Resolves once the video can play through, or has failed. Used as a
    // loading task when Animations is On.
    videoReady: function() {
      ensureLoaded();
      return ready;
    }
  };

  document.addEventListener('DOMContentLoaded', function() {
    video = document.getElementById('background-video');
    source = video.querySelector('source');

    video.addEventListener('canplaythrough', function() { readyResolve(); });
    // A failed <source> fires its error on the source, not on the video.
    source.addEventListener('error', onFailed);
    video.addEventListener('error', onFailed);

    // The first frame is on screen: fade the video in over the still.
    video.addEventListener('playing', function() {
      if (!wantVideo()) {
        video.pause();
        return;
      }
      setShown(true, showInstantly);
      showInstantly = false;
    });
    // Paused by the browser or the system: show the still instead.
    video.addEventListener('pause', function() { setShown(false, true); });

    update();
  });
}());
