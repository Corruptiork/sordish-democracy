// Opening sequence: black screen → warning → Sordland logo → the logo blurs and
// "Click anywhere to begin" appears (based on Germany to Save) → the click starts
// the Main Theme → loading screen → the map and the Intro UI fade in.
// Runs once per page load. Always black and dark, whatever the colour scheme.
(function() {
  // ---- Timings (all in milliseconds) ----
  var BLACK_BEFORE_WARNING_MS = 1000;  // PLACEHOLDER
  var WARNING_FADE_IN_MS = 1500;       // PLACEHOLDER
  var WARNING_HOLD_MS = 6000;          // PLACEHOLDER
  var WARNING_FADE_OUT_MS = 1500;      // PLACEHOLDER
  var BLACK_BEFORE_LOGO_MS = 500;      // PLACEHOLDER
  var LOGO_FADE_IN_MS = 1500;          // PLACEHOLDER
  var LOGO_HOLD_MS = 1500;             // PLACEHOLDER
  var BLUR_AND_PROMPT_MS = 1200;       // PLACEHOLDER
  var CLICK_FADE_OUT_MS = 1000;        // PLACEHOLDER
  var LOADING_FADE_IN_MS = 600;        // PLACEHOLDER
  var LOADING_PULSE_MS = 1400;         // PLACEHOLDER
  var LOADING_PULSES = 3;              // PLACEHOLDER
  var LOADING_FADE_OUT_MS = 600;       // PLACEHOLDER
  var LOADING_MAX_WAIT_MS = 10000;     // PLACEHOLDER
  var INTRO_FADE_IN_MS = 1200;         // PLACEHOLDER

  var BACKGROUND_SRC = 'assets/img/background.png';

  // ---- Loading tasks ----
  // Later code can make the loading screen wait for something with
  // window.addLoadingTask(promise). The map is the first task.
  var loadingTasks = [];

  window.addLoadingTask = function(promise) {
    // A failed task must not block the game, so failures count as done.
    loadingTasks.push(Promise.resolve(promise).catch(function() {}));
  };

  function preloadImage(src) {
    return new Promise(function(resolve) {
      var img = new Image();
      img.onload = function() {
        if (img.decode) {
          img.decode().then(resolve, resolve);
        } else {
          resolve();
        }
      };
      img.onerror = resolve;
      img.src = src;
    });
  }

  // Start loading the map straight away, so it is usually ready by Stage 6.
  window.addLoadingTask(preloadImage(BACKGROUND_SRC));

  // ---- Helpers ----
  function wait(ms) {
    return new Promise(function(resolve) { setTimeout(resolve, ms); });
  }

  function animationsOn() {
    return window.settings.animate;
  }

  // Fades an element's opacity to `opacity` over `ms` (instantly if Animations is Off).
  function fadeTo(el, opacity, ms) {
    var duration = animationsOn() ? ms : 0;
    el.style.transition = 'opacity ' + duration + 'ms ease, filter ' + duration + 'ms ease';
    // Force the browser to apply the transition before the change.
    void el.offsetWidth;
    el.style.opacity = opacity;
    return wait(duration);
  }

  function show(el) {
    el.style.display = 'block';
  }

  function hide(el) {
    el.style.display = 'none';
  }

  // Resolves on the first click or key press anywhere. `onInput` runs inside
  // the click/key handler itself, because browsers (Safari especially) only
  // allow audio to start there.
  function waitForClickOrKey(onInput) {
    return new Promise(function(resolve) {
      var handler = function(evt) {
        // Capture phase, so this click only starts the game and never also
        // presses something underneath.
        evt.preventDefault();
        evt.stopPropagation();
        document.removeEventListener('click', handler, true);
        document.removeEventListener('keydown', handler, true);
        onInput();
        resolve();
      };
      document.addEventListener('click', handler, true);
      document.addEventListener('keydown', handler, true);
    });
  }

  // ---- Stages ----
  function runOpening() {
    var opening = document.getElementById('opening');
    var warning = document.getElementById('opening-warning');
    var logo = document.getElementById('opening-logo');
    var prompt = document.getElementById('start-prompt');
    var loading = document.getElementById('opening-loading');
    var page = document.getElementById('page');

    // Stage 1: black screen.
    return wait(BLACK_BEFORE_WARNING_MS)
      // Stage 2: warning fades in, holds, fades out.
      .then(function() {
        show(warning);
        return fadeTo(warning, 1, WARNING_FADE_IN_MS);
      })
      .then(function() { return wait(WARNING_HOLD_MS); })
      .then(function() { return fadeTo(warning, 0, WARNING_FADE_OUT_MS); })
      .then(function() {
        hide(warning);
        return wait(BLACK_BEFORE_LOGO_MS);
      })
      // Stage 3: Sordland logo fades in and holds.
      .then(function() {
        show(logo);
        return fadeTo(logo, 1, LOGO_FADE_IN_MS);
      })
      .then(function() { return wait(LOGO_HOLD_MS); })
      // Stage 4: the logo blurs and the prompt fades in. Only now do clicks count.
      .then(function() {
        show(prompt);
        var blur = fadeTo(prompt, 1, BLUR_AND_PROMPT_MS);
        logo.style.transition = 'filter ' + (animationsOn() ? BLUR_AND_PROMPT_MS : 0) + 'ms ease';
        logo.classList.add('blurred');
        return Promise.all([blur, waitForClickOrKey(function() {
          // The owner's music rule: the Main Theme starts on this click, not before.
          window.music.play('main_theme');
        })]);
      })
      .then(function() {
        // Stage 5: the blurred logo and the prompt fade out together.
        return Promise.all([
          fadeTo(logo, 0, CLICK_FADE_OUT_MS),
          fadeTo(prompt, 0, CLICK_FADE_OUT_MS)
        ]);
      })
      .then(function() {
        hide(logo);
        hide(prompt);
        // Stage 6: loading screen.
        show(loading);
        return fadeTo(loading, 1, LOADING_FADE_IN_MS);
      })
      .then(function() { return runLoading(loading); })
      .then(function() { return fadeTo(loading, 0, LOADING_FADE_OUT_MS); })
      .then(function() {
        hide(loading);
        // Stage 7: the black fades away to show the map (or the plain background
        // colour if Background is Off), and the Intro UI fades in over it.
        page.style.transition = animationsOn()
          ? 'opacity ' + INTRO_FADE_IN_MS + 'ms ease, visibility 0s'
          : 'none';
        page.classList.add('revealed');
        return fadeTo(opening, 0, INTRO_FADE_IN_MS);
      })
      .then(function() {
        hide(opening);
        page.style.transition = '';
      });
  }

  // Pulses "LOADING..." until the pulses are done and every loading task has
  // finished (or the longest wait has passed), always ending on a whole pulse.
  function runLoading(loading) {
    var started = Date.now();
    var minimum = LOADING_PULSES * LOADING_PULSE_MS;
    var tasksDone = Promise.race([
      Promise.all(loadingTasks),
      wait(LOADING_MAX_WAIT_MS)
    ]);

    if (animationsOn()) {
      loading.style.animation = 'loading-pulse ' + LOADING_PULSE_MS + 'ms ease-in-out infinite';
    }

    return Promise.all([wait(minimum), tasksDone]).then(function() {
      if (!animationsOn()) {
        return;
      }
      // Let the current pulse finish so the opacity is back at 1.
      var elapsed = Date.now() - started;
      var pulsesSoFar = Math.ceil(elapsed / LOADING_PULSE_MS);
      return wait(pulsesSoFar * LOADING_PULSE_MS - elapsed).then(function() {
        loading.style.animation = 'none';
        loading.style.opacity = 1;
      });
    });
  }

  document.addEventListener('DOMContentLoaded', runOpening);
}());
