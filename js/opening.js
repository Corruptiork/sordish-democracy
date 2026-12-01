// Opening sequence: black screen → warning → Sordland logo → the logo blurs and
// "Click anywhere to begin" appears (based on Germany to Save) → the click starts
// the Main Theme → loading screen → the map and the Intro UI fade in.
// Runs once per page load. Always black and dark, whatever the colour scheme.
// With Skip intro On, the logo and loading screen are cut: warning → blurred map
// with "Click anywhere to begin" → the map clears and the Intro UI fades in.
// The opening always animates; the Animations setting only applies after it.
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
  var LOADING_PULSE_MS = 2400;         // PLACEHOLDER
  var LOADING_PULSES = 3;              // PLACEHOLDER
  var LOADING_FADE_OUT_MS = 600;       // PLACEHOLDER
  var LOADING_MAX_WAIT_MS = 10000;     // PLACEHOLDER
  var INTRO_FADE_IN_MS = 1200;         // PLACEHOLDER

  var BACKGROUND_STILL_SRC = 'assets/img/merkopa.jpg';
  var MENU_MAP_SRC = 'assets/img/sordland_map.webp';

  // ---- Loading tasks ----
  // Later code can make the loading screen wait for something with
  // window.addLoadingTask(promise). The background still is the first task;
  // runOpening adds the background video if Animations is On.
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

  // Start loading the still straight away, so it is usually ready by Stage 6.
  window.addLoadingTask(preloadImage(BACKGROUND_STILL_SRC));
  // The Sordland map on the menu, so it doesn't pop in after the menu appears.
  window.addLoadingTask(preloadImage(MENU_MAP_SRC));

  // ---- Helpers ----
  function wait(ms) {
    return new Promise(function(resolve) { setTimeout(resolve, ms); });
  }

  // Fades an element's opacity to `opacity` over `ms`.
  function fadeTo(el, opacity, ms) {
    el.style.transition = 'opacity ' + ms + 'ms ease, filter ' + ms + 'ms ease';
    // Force the browser to apply the transition before the change.
    void el.offsetWidth;
    el.style.opacity = opacity;
    return wait(ms);
  }

  // All loading tasks done, or the longest wait has passed.
  function loadingTasksDone() {
    return Promise.race([
      Promise.all(loadingTasks),
      wait(LOADING_MAX_WAIT_MS)
    ]);
  }

  // Stage 4 prompt: resolves on the click or key press, which starts the Main Theme.
  function showPromptAndWait(prompt) {
    show(prompt);
    return Promise.all([fadeTo(prompt, 1, BLUR_AND_PROMPT_MS), waitForClickOrKey(function() {
      // The owner's music rule: the Main Theme starts on this click, not before.
      window.music.play('main_theme');
    })]);
  }

  // Stage 7: the black fades away to show the map (or the plain background
  // colour if Background is Off), and the Intro UI fades in over it.
  function revealIntro(opening, page) {
    page.style.transition = 'opacity ' + INTRO_FADE_IN_MS + 'ms ease, visibility 0s';
    page.classList.add('revealed');
    return fadeTo(opening, 0, INTRO_FADE_IN_MS).then(function() {
      hide(opening);
      page.style.transition = '';
      // The opening is over: the Animations setting applies from now on.
      window.openingFinished = true;
      window.applySettings();
    });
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
    var background = document.getElementById('bg1');
    var page = document.getElementById('page');

    // The background video only loads if Animations is On (js/background.js).
    if (window.settings.animate) {
      window.addLoadingTask(window.background.videoReady());
    }

    // Stage 1: black screen.
    var warningDone = wait(BLACK_BEFORE_WARNING_MS)
      // Stage 2: warning fades in, holds, fades out.
      .then(function() {
        show(warning);
        return fadeTo(warning, 1, WARNING_FADE_IN_MS);
      })
      .then(function() { return wait(WARNING_HOLD_MS); })
      .then(function() { return fadeTo(warning, 0, WARNING_FADE_OUT_MS); })
      .then(function() { hide(warning); });

    if (window.settings.skip_intro) {
      // The real background (animation or still), blurred and darkened, with
      // black behind its blurred edges. Hidden behind the black for now.
      document.body.classList.add('opening-blur', 'opening-dark');
      return warningDone
        // Wait quietly for the loading tasks (the warning usually covers them).
        .then(loadingTasksDone)
        // Stage 4 with the blurred map in the logo's place: the opening's black
        // fades away to show it.
        .then(function() {
          window.background.reveal();
          opening.style.transition = 'background-color ' + BLUR_AND_PROMPT_MS + 'ms ease';
          void opening.offsetWidth;
          opening.style.backgroundColor = 'transparent';
          return Promise.all([wait(BLUR_AND_PROMPT_MS), showPromptAndWait(prompt)]);
        })
        // The prompt fades out and the blur fades away to the clear map.
        .then(function() {
          var clearTransition = 'filter ' + BLUR_AND_PROMPT_MS + 'ms ease, background-color ' + BLUR_AND_PROMPT_MS + 'ms ease';
          background.style.transition = clearTransition;
          document.body.style.transition = clearTransition;
          document.body.classList.remove('opening-blur', 'opening-dark');
          return fadeTo(prompt, 0, CLICK_FADE_OUT_MS).then(function() {
            hide(prompt);
            return wait(Math.max(0, BLUR_AND_PROMPT_MS - CLICK_FADE_OUT_MS));
          });
        })
        // Stage 7, with no loading screen and no black in between: the map is
        // already clear, and the Intro UI fades in over it.
        .then(function() {
          background.style.transition = '';
          document.body.style.transition = '';
          return revealIntro(opening, page);
        });
    }

    return warningDone
      .then(function() { return wait(BLACK_BEFORE_LOGO_MS); })
      // Stage 3: Sordland logo fades in and holds.
      .then(function() {
        show(logo);
        return fadeTo(logo, 1, LOGO_FADE_IN_MS);
      })
      .then(function() { return wait(LOGO_HOLD_MS); })
      // Stage 4: the logo blurs and the prompt fades in. Only now do clicks count.
      .then(function() {
        logo.style.transition = 'filter ' + BLUR_AND_PROMPT_MS + 'ms ease';
        logo.classList.add('blurred');
        return showPromptAndWait(prompt);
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
        // Stage 7: the map (the animation, or the still) fades in from black.
        window.background.reveal();
        return revealIntro(opening, page);
      });
  }

  // Pulses "LOADING..." until the pulses are done and every loading task has
  // finished (or the longest wait has passed), always ending on a whole pulse.
  function runLoading(loading) {
    var started = Date.now();
    var minimum = LOADING_PULSES * LOADING_PULSE_MS;
    loading.style.animation = 'loading-pulse ' + LOADING_PULSE_MS + 'ms ease-in-out infinite';

    return Promise.all([wait(minimum), loadingTasksDone()]).then(function() {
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
