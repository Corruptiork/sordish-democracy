// Prologue UI: after Start Game, black → the quote typed out → the prologue
// screen (Suzerain-style layout). The quote and scenes are data in
// js/prologue-scenes.js.
//
// Layout: one prologue picture filling the window, the top bar floating at the
// top centre, a see-through dark centre panel with the scene (header, rule,
// text, numbered choices) and the timeline in the right column.
// The prologue is always dark, whatever the Colour scheme.
//
// Based on base game: out/html/game.js → dendryUI.displayContent / displayChoices
// (a scene's content drawn as paragraphs, then its options as a choice list).
(function() {
  // ---- Timings (milliseconds) ----
  // The quote's timings are measured from the owner's old version (SD 2.mov):
  // keep these numbers.
  var TO_BLACK_MS = 1000;          // the whole screen fades to black, the top bar included
  var BLACK_MS = 3000;             // black before the first letter
  var LETTER_MS = 50;              // typing, per letter (spaces count)
  var LAST_LINE_LETTER_MS = 140;   // the last line types out more slowly
  var BETWEEN_LINES_MS = 1200;
  var BEFORE_ATTRIBUTION_MS = 1100;
  var ATTRIBUTION_FADE_MS = 1500;
  var QUOTE_HOLD_MS = 3000;
  var QUOTE_FADE_OUT_MS = 2000;    // kept even with Animations Off (the owner's rule)
  var FADE_IN_MS = 2000;           // the prologue screen and the top bar fade in
  var FADE_OUT_MS = 1200;          // New Game: the same as the Intro UI's fade (PLACEHOLDER)

  var showing = false;   // from Start Game until New Game has faded it away
  var runId = 0;         // bumped by hide(), which cancels a sequence in progress
  var fadeTimer = null;

  function animate() {
    return window.settings.animate;
  }

  // ---- Conditions (Round 10) ----
  // Based on base game: a .dry option's view-if / a [? if x : text ?] block,
  // read again each time the scene is drawn.
  //   if: 'x' or ['x', 'y']      → all must be non-zero
  //   unless: 'x' or ['x', 'y']  → none may be non-zero
  // A flag nobody has set counts as 0.
  function asList(names) {
    if (names === undefined || names === null) return [];
    return Array.isArray(names) ? names : [names];
  }

  function conditionHolds(item) {
    var all = asList(item.if).every(function(name) { return !!Q[name]; });
    var none = asList(item.unless).every(function(name) { return !Q[name]; });
    return all && none;
  }

  // Turns a text item into its words: a string, a list of parts (joined), or
  // { if, unless, text } with another text item inside. It can nest.
  function textOf(item) {
    if (typeof item === 'string') return item;
    if (Array.isArray(item)) return item.map(textOf).join('');
    if (item && typeof item === 'object') return conditionHolds(item) ? textOf(item.text) : '';
    return '';
  }

  // The scene's choices whose conditions hold, in order. Only these are drawn,
  // numbered and reachable by the number keys.
  function drawnChoices(scene) {
    return (scene.choices || []).filter(conditionHolds);
  }

  // Draws a scene in the centre panel.
  function renderScene(id) {
    var scene = window.PROLOGUE_SCENES[id];
    var panel = document.getElementById('prologue-scene');
    window.keywords.hide();   // the scene changes
    panel.innerHTML = '';

    // Picture: the scene's own, or the placeholder gradient (CSS).
    var picture = document.getElementById('prologue-picture');
    picture.style.backgroundImage = scene.image ? 'url("' + scene.image + '")' : '';

    // Header: year, with the date and title beside it.
    var header = document.createElement('div');
    header.className = 'prologue-header';
    var year = document.createElement('div');
    year.className = 'prologue-year';
    year.textContent = scene.year || '';
    var lines = document.createElement('div');
    lines.className = 'prologue-header-lines';
    var date = document.createElement('div');
    date.className = 'prologue-date';
    date.textContent = scene.date || '';
    var title = document.createElement('div');
    title.className = 'prologue-title';
    title.textContent = scene.title || '';
    lines.appendChild(date);
    lines.appendChild(title);
    header.appendChild(year);
    header.appendChild(lines);
    panel.appendChild(header);

    var rule = document.createElement('hr');
    rule.className = 'prologue-rule';
    panel.appendChild(rule);

    // Text. Based on base game: each paragraph as a <p>.
    var text = document.createElement('div');
    text.className = 'prologue-text text-area';   // keywords appear here (guide/keywords.md)
    // Conditional text is worked out here; an item that comes out empty makes
    // no paragraph.
    (scene.text || []).forEach(function(item) {
      var paragraph = textOf(item).trim();
      if (!paragraph) return;
      var p = document.createElement('p');
      p.textContent = paragraph;
      text.appendChild(p);
    });
    panel.appendChild(text);

    // Choices, numbered 1., 2., 3. (only the drawn ones count).
    // Based on base game: ul.choices.
    var choices = drawnChoices(scene);
    if (choices.length) {
      var ol = document.createElement('ol');
      ol.className = 'prologue-choices';
      choices.forEach(function(choice, i) {
        var li = document.createElement('li');
        var a = document.createElement('a');
        a.href = '#';
        a.onclick = function() {
          pickChoice(i);
          return false;
        };
        var number = document.createElement('span');
        number.className = 'prologue-choice-number';
        number.textContent = (i + 1) + '.';
        a.appendChild(number);
        a.appendChild(document.createTextNode(' ' + choice.text));
        li.appendChild(a);
        ol.appendChild(li);
      });
      panel.appendChild(ol);
    }

    document.getElementById('prologue-panel-scroll').scrollTop = 0;
  }

  // ---- Timeline (right column, based on Suzerain's prologue timeline) ----
  // The chapters so far, newest at the bottom, kept in Q.prologue_timeline as
  // a list of { year, title }. The last entry is the current one.

  // Entering a scene adds its year and title and makes it current, unless it
  // has neither, it's the same as the current entry, or it has
  // timeline: false (then the current entry stays as it was).
  function addTimelineEntry(scene) {
    if (scene.timeline === false) return;
    if (!scene.year && !scene.title) return;
    var list = Q.prologue_timeline;
    var last = list[list.length - 1];
    if (last && last.year === (scene.year || '') && last.title === (scene.title || '')) return;
    list.push({ year: scene.year || '', title: scene.title || '' });
  }

  function renderTimeline() {
    var column = document.getElementById('timeline-scroll');
    column.innerHTML = '';
    var track = document.createElement('div');
    track.className = 'timeline-track';
    var line = document.createElement('div');
    line.className = 'timeline-line';
    track.appendChild(line);

    var list = Q.prologue_timeline;
    var currentIndex = list.length - 1;
    // With Animations On, the previous current entry is drawn as current
    // first, then the ring and the gold border move to the new one.
    var startIndex = (animate() && showing && previousCurrent >= 0) ? previousCurrent : currentIndex;
    var boxes = [];
    list.forEach(function(entry, i) {
      var box = document.createElement('div');
      box.className = 'timeline-entry' + (i === startIndex ? ' current' : '');
      boxes.push(box);
      var year = document.createElement('div');
      year.className = 'timeline-year';
      year.textContent = entry.year;
      var title = document.createElement('div');
      title.className = 'timeline-title';
      title.textContent = entry.title;
      var ring = document.createElement('div');
      ring.className = 'timeline-ring';
      box.appendChild(year);
      box.appendChild(title);
      box.appendChild(ring);
      track.appendChild(box);
    });
    column.appendChild(track);
    layoutTimeline(false);

    if (startIndex !== currentIndex && boxes[currentIndex]) {
      void track.offsetWidth;
      if (boxes[startIndex]) boxes[startIndex].classList.remove('current');
      boxes[currentIndex].classList.add('current');
      layoutTimeline(true);
    }
    previousCurrent = currentIndex;
  }
  var previousCurrent = -1;  // the current entry's index when last drawn

  // The line runs from the top of the column down to the current entry's ring
  // and stops there; the column scrolls to keep the current entry in view.
  function layoutTimeline(smooth) {
    var column = document.getElementById('timeline-scroll');
    var line = column.querySelector('.timeline-line');
    var current = column.querySelector('.timeline-entry.current');
    if (!line) return;
    if (!current) {
      line.style.height = '0';
      return;
    }
    line.style.height = (current.offsetTop + current.offsetHeight / 2) + 'px';

    // On narrow screens the whole body scrolls instead, so this does nothing.
    var bottom = current.offsetTop + current.offsetHeight + TIMELINE_GAP_PX;
    var target = Math.max(0, bottom - column.clientHeight);
    if (target > column.scrollTop) {
      if (smooth && animate() && column.scrollTo) {
        column.scrollTo({ top: target, behavior: 'smooth' });
      } else {
        column.scrollTop = target;
      }
    }
  }
  var TIMELINE_GAP_PX = 72;  // PLACEHOLDER: matches .timeline-entry's margin

  // ---- The top bar's clear space ----
  // The top bar never overlaps any text (the owner's rule): the panel and the
  // timeline keep a clear space at the top, the top bar's real height plus
  // about 16px, measured rather than assumed since the font size can change it.
  var CLEAR_SPACE_EXTRA_PX = 16;  // PLACEHOLDER

  function measureClearSpace() {
    var bar = document.getElementById('header-links');
    var bottom = bar.getBoundingClientRect().bottom;
    document.getElementById('prologue').style.setProperty(
      '--prologue-clear', Math.ceil(bottom + CLEAR_SPACE_EXTRA_PX) + 'px');
  }

  // Resizing changes the clear space and the boxes' wrapping, so both are
  // measured again.
  window.addEventListener('resize', function() {
    if (document.body.classList.contains('in-prologue')) {
      measureClearSpace();
      layoutTimeline(false);
    }
  });

  // Moves to a scene: it becomes Q.prologue_scene and adds its timeline entry.
  function enterScene(id) {
    clearTimeout(choiceTimer);
    choiceLocked = false;
    hideMessage();   // the scene changes
    Q.prologue_scene = id;
    addTimelineEntry(window.PROLOGUE_SCENES[id]);
    renderScene(id);
    renderTimeline();
  }

  // ---- Choices ----
  var CHOICE_FADE_MS = 400;  // PLACEHOLDER
  var choiceLocked = false;  // a choice has been picked; the rest do nothing
  var choiceTimer = null;

  // Applies a choice's changes to Q.
  // Based on base game: a scene's on-arrival (Q.x = 1, Q.x = 0, Q.x += 5).
  //   set: ['x']        → Q.x = 1          (the owner's "Value")
  //   clear: ['x']      → Q.x = 0
  //   change: { x: 5 }  → Q.x += 5
  //   counter: 'x'      → Q.x += 1
  function applyChoice(choice) {
    (choice.set || []).forEach(function(name) {
      Q[name] = 1;
    });
    (choice.clear || []).forEach(function(name) {
      Q[name] = 0;
    });
    if (choice.counter) {
      Q[choice.counter] = (Q[choice.counter] || 0) + 1;
    }
    var change = choice.change || {};
    Object.keys(change).forEach(function(name) {
      Q[name] = (Q[name] || 0) + change[name];
    });
  }

  // Picks drawn choice number `index` (from 0) in the current scene.
  function pickChoice(index) {
    if (choiceLocked || videoPlaying || !showing) return;
    var scene = window.PROLOGUE_SCENES[Q.prologue_scene];
    var choice = scene && drawnChoices(scene)[index];
    if (!choice) return;
    window.keywords.hide();   // a choice is picked
    // blocked: if its condition holds, the choice only shows its message.
    // Nothing changes, nothing is recorded and the choices stay pickable.
    if (choice.blocked && conditionHolds(choice.blocked)) {
      showMessage(choice.blocked.message);
      return;
    }
    hideMessage();
    if (!choice.stay) choiceLocked = true;
    // Every pick is recorded as the number the player saw, even the ones that
    // change nothing (the owner will give them a purpose later).
    if (!Q.prologue_choices) Q.prologue_choices = {};
    Q.prologue_choices[Q.prologue_scene] = index + 1;
    applyChoice(choice);

    // counter + videoPlays + afterPlays: once the video has had all its plays,
    // the next pick moves to the afterPlays scene instead (no video).
    var plays = choice.counter ? Q[choice.counter] : 1;
    if (choice.counter && choice.videoPlays && plays > choice.videoPlays) {
      if (choice.afterPlays) {
        enterScene(choice.afterPlays);
        return;
      }
    } else if (choice.video) {
      playVideo(choice.video, plays);
    }

    // newGame: exactly what New Game's "Yes" does, without the question.
    if (choice.newGame) {
      window.confirmNewGame();
      return;
    }

    // goTo: move to that scene (the owner's "Go to"); with fade: true the
    // scene fades out and the new one fades in.
    if (choice.goTo) {
      if (choice.fade) {
        fadeToScene(choice.goTo);
      } else {
        enterScene(choice.goTo);
      }
      return;
    }

    // stay: the choices stay where they are, so the player can pick again.
    if (choice.stay) return;

    // No goTo ends the scene: the choices fade away and nothing replaces them.
    var ol = document.querySelector('#prologue-scene .prologue-choices');
    var remove = function() {
      if (ol && ol.parentNode) ol.parentNode.removeChild(ol);
    };
    if (ol && animate()) {
      ol.style.pointerEvents = 'none';
      ol.style.transition = 'opacity ' + CHOICE_FADE_MS + 'ms ease';
      ol.style.opacity = 0;
      choiceTimer = setTimeout(remove, CHOICE_FADE_MS);
    } else {
      remove();
    }
    // Next: the chosen leader's first scene (richter_1 / suheil_1 / stahler_1): waiting for the owner
    // Prologue music stops here when the prologue chain ends (waiting for the owner)
  }

  // ---- A blocked choice's message (Round 10) ----
  // Its own box in the middle of the window, below the top bar's clear space.
  // It fades in, stays a while, then fades out; with Animations Off it appears
  // and disappears at once. Picking the blocked choice again restarts the
  // stay. Another choice, a scene change, an overlay or New Game hide it at
  // once. Not an area of text, so no keywords.
  var MESSAGE_FADE_IN_MS = 200;    // PLACEHOLDER
  var MESSAGE_STAY_MS = 7000;      // PLACEHOLDER
  var MESSAGE_FADE_OUT_MS = 400;   // PLACEHOLDER
  var messageTimer = null;

  function messageElement() {
    return document.getElementById('prologue-message');
  }

  // `parts` is a string or a list of strings and { bold: "words" }.
  function showMessage(parts) {
    var box = messageElement();
    clearTimeout(messageTimer);
    var wasShowing = box.style.display === 'block' && box.style.opacity === '1';
    box.innerHTML = '';
    asList(parts).forEach(function(part) {
      if (part && typeof part === 'object' && part.bold !== undefined) {
        var b = document.createElement('b');
        b.textContent = part.bold;
        box.appendChild(b);
      } else {
        box.appendChild(document.createTextNode(part));
      }
    });
    box.style.display = 'block';
    if (!wasShowing) {
      box.style.transition = 'none';
      box.style.opacity = 0;
      void box.offsetWidth;
      box.style.transition = animate() ? 'opacity ' + MESSAGE_FADE_IN_MS + 'ms ease' : 'none';
      box.style.opacity = 1;
    }
    messageTimer = setTimeout(function() {
      box.style.transition = animate() ? 'opacity ' + MESSAGE_FADE_OUT_MS + 'ms ease' : 'none';
      box.style.opacity = 0;
      messageTimer = setTimeout(hideMessage, animate() ? MESSAGE_FADE_OUT_MS : 0);
    }, MESSAGE_STAY_MS + (wasShowing || !animate() ? 0 : MESSAGE_FADE_IN_MS));
  }

  // Hides the message at once.
  function hideMessage() {
    var box = messageElement();
    if (!box) return;
    clearTimeout(messageTimer);
    box.style.transition = 'none';
    box.style.opacity = 0;
    box.style.display = 'none';
  }

  // A choice with goTo and fade: true. The centre panel fades out, the new
  // scene is drawn, then it fades in; the choices do nothing until it has.
  // New Game cancels it (runId). Cuts with Animations Off.
  var SCENE_FADE_MS = 600;  // PLACEHOLDER
  function fadeToScene(target) {
    var id = runId;
    var el = document.getElementById('prologue-scene');
    fadeTo(id, el, 0, SCENE_FADE_MS)
      .then(function() {
        enterScene(target);
        choiceLocked = true;
        return fadeTo(id, el, 1, SCENE_FADE_MS);
      })
      .then(function() {
        choiceLocked = false;
      })
      .catch(function(err) {
        if (err !== CANCELLED) throw err;
      });
  }

  // ---- A choice's video (the Denis Stahler easter egg, Round 6) ----
  // Not in the prologue's format (the owner's rule): the bare video pops up in
  // the centre of the window, over the prologue and under the top bar, and
  // disappears when it ends. No backdrop, border or fades, with Animations On
  // or Off. The prologue music pauses for it and carries on afterwards. While
  // it plays the choices and number keys do nothing.
  //
  // Loudness: browsers can't go above 100% without Web Audio (which goes
  // silent from disk in Chrome), so the first play starts below full and each
  // play is 40% louder (the owner's rule), reaching full on the fifth:
  // 0.260, 0.364, 0.510, 0.714, 1.0. Then × Effects volume, and silent with
  // Sound effects Off.
  var VIDEO_FIRST_VOLUME = 1 / Math.pow(1.4, 4);   // about 0.2603
  var VIDEO_LOUDER = 1.4;
  var videoPlaying = false;
  var videoLoudness = 1;

  function videoElement() {
    return document.getElementById('prologue-video');
  }

  // Applies Sound effects and Effects volume; called live by js/settings.js.
  function updateVideoVolume() {
    var video = videoElement();
    video.muted = !!window.settings.disable_sfx;
    video.volume = Math.max(0, Math.min(1, videoLoudness * window.settings.sfx_volume / 100));
  }

  // Plays `src`; `plays` is how many times it has been asked for (1 = first).
  function playVideo(src, plays) {
    var video = videoElement();
    videoPlaying = true;
    videoLoudness = Math.min(1, VIDEO_FIRST_VOLUME * Math.pow(VIDEO_LOUDER, plays - 1));
    window.music.hold();
    video.onended = function() { stopVideo(); };
    // If it fails to load or play, it counts as finished at once.
    video.onerror = function() { stopVideo(); };
    video.src = src;
    updateVideoVolume();
    video.style.display = 'block';
    var played = video.play();
    if (played && played.catch) {
      played.catch(function() {
        if (videoPlaying && video.getAttribute('src') === src) stopVideo();
      });
    }
  }

  // Hides the video at once and lets the prologue music carry on.
  function stopVideo() {
    var video = videoElement();
    video.onended = null;
    video.onerror = null;
    video.pause();
    video.removeAttribute('src');
    video.load();
    video.style.display = 'none';
    if (videoPlaying) {
      videoPlaying = false;
      window.music.release();
    }
  }

  // An overlay (Options, Save/Load, the New Game question) is open.
  function overlayOpen() {
    var overlays = document.querySelectorAll('.overlay');
    for (var i = 0; i < overlays.length; i++) {
      if (overlays[i].style.display !== 'none' && getComputedStyle(overlays[i]).display !== 'none') {
        return true;
      }
    }
    return false;
  }

  // The number keys 1–9 pick a choice too, but not while an overlay is open
  // or during the quote.
  document.addEventListener('keydown', function(evt) {
    if (!showing || evt.ctrlKey || evt.metaKey || evt.altKey) return;
    if (!/^[1-9]$/.test(evt.key)) return;
    if (document.getElementById('prologue').style.display === 'none') return;
    if (document.getElementById('quote-screen').style.display !== 'none') return;
    if (overlayOpen()) return;
    evt.preventDefault();
    pickChoice(Number(evt.key) - 1);
  });

  // ---- Sequence helpers ----
  var CANCELLED = {};

  // Waits `ms`, then carries on only if New Game hasn't cancelled the run.
  function wait(id, ms) {
    return new Promise(function(resolve, reject) {
      setTimeout(function() {
        if (id === runId) {
          resolve();
        } else {
          reject(CANCELLED);
        }
      }, ms);
    });
  }

  // Fades an element's opacity over `ms` (at once with Animations Off).
  function fadeTo(id, el, opacity, ms) {
    el.style.transition = animate() ? 'opacity ' + ms + 'ms ease' : 'none';
    void el.offsetWidth;
    el.style.opacity = opacity;
    return wait(id, animate() ? ms : 0);
  }

  // ---- The quote screen ----
  // Full window, black, over everything including the top bar, like the
  // opening sequence. Clicks and keys do nothing here.

  // Draws the quote with every line empty. Each line holds its full text in an
  // invisible span, so the block keeps its size and place while it types.
  function buildQuote() {
    var quote = window.PROLOGUE_QUOTE;
    var block = document.getElementById('quote-block');
    block.innerHTML = '';
    var lines = quote.lines.map(function(text) {
      var line = document.createElement('div');
      line.className = 'quote-line';
      var typed = document.createElement('span');
      var rest = document.createElement('span');
      rest.className = 'quote-rest';
      rest.textContent = text;
      line.appendChild(typed);
      line.appendChild(rest);
      block.appendChild(line);
      return { text: text, typed: typed, rest: rest };
    });
    var attribution = document.createElement('div');
    attribution.id = 'quote-attribution';
    attribution.textContent = quote.attribution;
    block.appendChild(attribution);
    return { lines: lines, attribution: attribution };
  }

  function showLetters(line, count) {
    line.typed.textContent = line.text.slice(0, count);
    line.rest.textContent = line.text.slice(count);
  }

  // Types one line, a letter at a time (each appears instantly, no sound).
  function typeLine(id, line, letterMs) {
    var count = 0;
    function next() {
      if (count >= line.text.length) return Promise.resolve();
      count += 1;
      showLetters(line, count);
      return wait(id, letterMs).then(next);
    }
    return next();
  }

  // The quote's fade-out to black, which happens even with Animations Off
  // (the owner's rule). It's stepped by timers, since body.no-animations turns
  // CSS transitions off.
  function forceFadeOut(id, el, ms) {
    var STEP_MS = 20;
    var start = Date.now();
    el.style.transition = 'none';
    function step() {
      var t = Math.min(1, (Date.now() - start) / ms);
      el.style.opacity = 1 - t;
      return t < 1 ? wait(id, STEP_MS).then(step) : null;
    }
    return Promise.resolve().then(step);
  }

  // The quote typed out, the attribution, the hold, then the fade to black.
  function playQuote(id) {
    var quote = buildQuote();
    var block = document.getElementById('quote-block');
    block.style.transition = 'none';
    block.style.opacity = 1;
    quote.attribution.style.opacity = 0;

    if (!animate()) {
      // Animations Off (the owner's rule): no typing. The whole quote and
      // attribution appear at once, hold, and still fade out to black.
      quote.lines.forEach(function(line) { showLetters(line, line.text.length); });
      quote.attribution.style.opacity = 1;
      return wait(id, QUOTE_HOLD_MS)
        .then(function() { return forceFadeOut(id, block, QUOTE_FADE_OUT_MS); });
    }

    // Types whatever lines are in PROLOGUE_QUOTE.lines; the last one, whichever
    // it is, types more slowly.
    var last = quote.lines.length - 1;
    var chain = Promise.resolve();
    quote.lines.forEach(function(line, i) {
      chain = chain.then(function() {
        return i === 0 ? null : wait(id, BETWEEN_LINES_MS);
      }).then(function() {
        return typeLine(id, line, i === last ? LAST_LINE_LETTER_MS : LETTER_MS);
      });
    });
    return chain
      .then(function() { return wait(id, BEFORE_ATTRIBUTION_MS); })
      .then(function() { return fadeTo(id, quote.attribution, 1, ATTRIBUTION_FADE_MS); })
      .then(function() { return wait(id, QUOTE_HOLD_MS); })
      // The lines and the attribution fade out together.
      .then(function() { return fadeTo(id, block, 0, QUOTE_FADE_OUT_MS); });
  }

  // ---- The prologue screen ----
  // Shows it at the start scene, under the black quote screen.
  function showPrologueScreen() {
    var el = document.getElementById('prologue');
    // Always dark, and the Merkopa video pauses under the picture.
    document.body.classList.add('in-prologue');
    window.applySettings();

    // The position lives in Q, which New Game resets (js/state.js), so a new
    // game starts fresh at the leader scene.
    previousCurrent = -1;
    el.style.transition = 'none';
    el.style.opacity = 1;
    el.style.display = 'block';
    // A scene fade cut short by New Game leaves the panel see-through.
    var scenePanel = document.getElementById('prologue-scene');
    scenePanel.style.transition = 'none';
    scenePanel.style.opacity = 1;
    measureClearSpace();
    enterScene(Q.prologue_scene || window.PROLOGUE_START);
  }

  window.prologue = {
    isShowing: function() { return showing; },
    updateVideoVolume: updateVideoVolume,
    hideMessage: hideMessage,   // an overlay opens (js/intro.js, js/saves.js, js/settings.js)

    // Start Game: the whole screen (the top bar included) fades to black, then
    // black, the quote, and the prologue screen fades in with the top bar.
    // With Animations Off the fades are cuts, except the quote's fade-out.
    start: function() {
      var id = ++runId;
      clearTimeout(fadeTimer);
      showing = true;
      var cover = document.getElementById('quote-screen');
      cover.style.transition = 'none';
      cover.style.opacity = 0;
      cover.style.display = 'block';
      document.getElementById('quote-block').style.opacity = 0;

      fadeTo(id, cover, 1, TO_BLACK_MS)
        .then(function() { return wait(id, BLACK_MS); })
        .then(function() { return playQuote(id); })
        .then(function() {
          // As soon as the quote has gone, the black lifts to show the prologue
          // screen, and the top bar under it, at the same time.
          showPrologueScreen();
          return fadeTo(id, cover, 0, FADE_IN_MS);
        })
        .then(function() {
          cover.style.display = 'none';
        })
        .catch(function(err) {
          if (err !== CANCELLED) throw err;
        });
    },

    // New Game: fades the prologue out, then runs `done`.
    hide: function(done) {
      runId += 1;   // cancels the quote sequence if it's still going
      window.keywords.hide();
      hideMessage();
      clearTimeout(fadeTimer);
      // New Game stops the video at once. The music has already been
      // restarted, so releasing it only clears the hold.
      stopVideo();
      var els = [document.getElementById('prologue'), document.getElementById('quote-screen')];
      var finish = function() {
        els.forEach(function(el) {
          el.style.display = 'none';
          el.style.transition = '';
        });
        showing = false;
        document.body.classList.remove('in-prologue');
        // The colour scheme and the Merkopa video come back.
        window.applySettings();
        if (done) done();
      };
      els.forEach(function(el) {
        el.style.transition = animate() ? 'opacity ' + FADE_OUT_MS + 'ms ease' : 'none';
        el.style.opacity = 0;
      });
      if (animate()) {
        fadeTimer = setTimeout(finish, FADE_OUT_MS);
      } else {
        finish();
      }
    }
  };
}());
