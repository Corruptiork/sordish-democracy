// Skip Prologue: the owner's TEMPORARY feature (Round 12, guide/skip-prologue.md).
// A top-bar button and a popup where the player picks the prologue's
// meaningful options in one go, then the prologue ends as with its last button.
// To remove it later: delete this file, the Skip Prologue link and the
// #skip-prologue overlay in index.html.
//
// The popup keeps no list of its own: it walks the real scenes
// (window.PROLOGUE_SCENES in js/prologue-scenes.js) the way a player would.

// The owner's temporary button. false = the link never shows.
var SKIP_PROLOGUE_ENABLED = true;

(function() {
  var MAX_STEPS = 60;   // so a loop in the scene data can never hang the walk

  // Does picking this choice change anything (set, clear, change or counter)?
  function changesSomething(choice) {
    return (choice.set && choice.set.length > 0) ||
           (choice.clear && choice.clear.length > 0) ||
           (choice.change && Object.keys(choice.change).length > 0) ||
           !!choice.counter;
  }

  // The scene a choice leads to, or null when the prologue ends there.
  function nextScene(choice) {
    if (choice.endPrologue || !choice.goTo) return null;
    return choice.goTo;
  }

  // Walks the prologue from its start with the player's picks so far.
  //   picks: { sceneId: index in that scene's choices array }
  // Returns { steps: [{ scene, kind: 'ask' | 'forced', index, number }],
  //           pending: sceneId or null, complete: true or false,
  //           groups: the asked scenes for the popup, in story order:
  //             [{ scene, picked: index or null,
  //                options: [{ index, text, blocked, message }] }] }.
  // Never throws on bad picks: a pick that doesn't fit leaves the scene pending.
  function walk(picks) {
    picks = (picks && typeof picks === 'object') ? picks : {};
    var draft = {};   // the flags and numbers set so far on this path (not Q)
    var steps = [];
    var groups = [];
    var sceneId = window.PROLOGUE_START;

    for (var n = 0; n < MAX_STEPS; n++) {
      var scene = window.PROLOGUE_SCENES[sceneId];
      if (!scene) break;

      // The drawn choices, each with its index in scene.choices and its
      // number among the drawn (what the player would see: 1, 2, 3…).
      var drawn = [];
      (scene.choices || []).forEach(function(choice, index) {
        if (window.prologue.conditionHolds(choice, draft)) {
          drawn.push({ choice: choice, index: index, number: drawn.length + 1 });
        }
      });
      // Denis Stahler's easter egg (stay: true) is never offered.
      var options = drawn.filter(function(o) { return !o.choice.stay; });
      if (options.length === 0) return { steps: steps, pending: null, complete: true, groups: groups };

      var firstGoTo = nextScene(options[0].choice);
      var isPass = options.every(function(o) {
        return nextScene(o.choice) === firstGoTo && !changesSomething(o.choice);
      });

      var taken;
      if (isPass) {
        // Only a "Continue": not asked, not applied, not recorded.
        if (firstGoTo === null) return { steps: steps, pending: null, complete: true, groups: groups };
        sceneId = firstGoTo;
        continue;
      } else if (options.length === 1) {
        taken = options[0];
        steps.push({ scene: sceneId, kind: 'forced', index: taken.index, number: taken.number });
      } else {
        var pick = picks[sceneId];
        taken = null;
        if (typeof pick === 'number') {
          for (var i = 0; i < options.length; i++) {
            if (options[i].index === pick) taken = options[i];
          }
        }
        var group = { scene: sceneId, picked: null, options: options.map(function(o) {
          var isBlocked = !!o.choice.blocked && window.prologue.conditionHolds(o.choice.blocked, draft);
          return { index: o.index, text: o.choice.text, blocked: isBlocked,
                   message: isBlocked ? o.choice.blocked.message : null };
        }) };
        groups.push(group);
        var blocked = taken && taken.choice.blocked &&
                      window.prologue.conditionHolds(taken.choice.blocked, draft);
        if (!taken || blocked) {
          return { steps: steps, pending: sceneId, complete: false, groups: groups };
        }
        group.picked = taken.index;
        steps.push({ scene: sceneId, kind: 'ask', index: taken.index, number: taken.number });
      }

      window.prologue.applyChoice(taken.choice, draft);
      var next = nextScene(taken.choice);
      if (next === null) return { steps: steps, pending: null, complete: true, groups: groups };
      sceneId = next;
    }
    // Ran out of steps (a loop in the data): never complete.
    return { steps: steps, pending: sceneId, complete: false, groups: groups };
  }

  // Every name the prologue's choices can change.
  function prologueValueNames() {
    var names = {};
    Object.keys(window.PROLOGUE_SCENES).forEach(function(id) {
      (window.PROLOGUE_SCENES[id].choices || []).forEach(function(choice) {
        (choice.set || []).forEach(function(name) { names[name] = true; });
        (choice.clear || []).forEach(function(name) { names[name] = true; });
        Object.keys(choice.change || {}).forEach(function(name) { names[name] = true; });
        if (choice.counter) names[choice.counter] = true;
      });
    });
    return Object.keys(names);
  }

  // The skip itself, all or nothing. Returns false (and changes nothing) if
  // the picks don't make a complete prologue.
  function apply(picks) {
    var result = walk(picks);
    if (!result.complete) return false;

    // Reset what the prologue had changed so far (the player may have played
    // part of it). The timeline is left alone.
    var fresh = startingState();
    prologueValueNames().forEach(function(name) {
      Q[name] = (fresh[name] !== undefined) ? fresh[name] : 0;
    });
    Q.prologue_choices = {};

    result.steps.forEach(function(step) {
      var choice = window.PROLOGUE_SCENES[step.scene].choices[step.index];
      window.prologue.applyChoice(choice);
      Q.prologue_choices[step.scene] = step.number;
    });

    Q.prologue_skipped = 1;
    Q.prologue_scene = 'election_final';
    return true;
  }

  window.skipPrologue = { walk: walk, apply: apply };

  // ---- The popup ----
  // Its picks are temporary screen state: not in Q, not saved. Close throws
  // them away, so opening it again starts blank.
  var picks = {};
  var noteScene = null;   // the scene whose blocked option was just clicked

  function overlay() {
    return document.getElementById('skip-prologue');
  }

  // The owner's message: plain text, and { bold: 'words' } in bold
  // (the same parts as js/prologue.js → showMessage).
  function fillMessage(el, parts) {
    (Array.isArray(parts) ? parts : [parts]).forEach(function(part) {
      if (part && typeof part === 'object' && part.bold !== undefined) {
        var b = document.createElement('b');
        b.textContent = part.bold;
        el.appendChild(b);
      } else {
        el.appendChild(document.createTextNode(part));
      }
    });
  }

  // Draws the asked scenes so far, then the pending one. Re-run after every
  // pick, so the next group appears and groups that no longer apply go.
  function draw() {
    var result = walk(picks);
    var box = document.getElementById('skip-groups');
    box.innerHTML = '';
    result.groups.forEach(function(group) {
      var scene = window.PROLOGUE_SCENES[group.scene];
      var div = document.createElement('div');
      div.className = 'skip-group';
      div.setAttribute('data-scene', group.scene);
      var h4 = document.createElement('h4');
      h4.textContent = scene.year + ' · ' + scene.title;
      div.appendChild(h4);
      var note = null;
      group.options.forEach(function(option) {
        var row = document.createElement('label');
        row.className = 'skip-option';
        var input = document.createElement('input');
        input.type = 'radio';
        input.name = 'skip-' + group.scene;   // one option per scene
        input.value = option.index;
        var span = document.createElement('span');
        span.textContent = option.text;
        row.appendChild(input);
        row.appendChild(span);
        if (option.blocked) {
          // Greyed and un-pickable; clicking it shows the owner's message.
          row.classList.add('blocked');
          input.disabled = true;
          row.addEventListener('click', function(evt) {
            evt.preventDefault();
            evt.stopPropagation();
            noteScene = group.scene;
            draw();
          });
          if (noteScene === group.scene) {
            note = document.createElement('p');
            note.className = 'skip-note';
            fillMessage(note, option.message);
          }
        } else {
          if (group.picked === option.index) {
            input.checked = true;
            row.classList.add('selected');
          }
          input.addEventListener('change', function() {
            picks[group.scene] = option.index;
            draw();
          });
        }
        div.appendChild(row);
      });
      if (note) div.appendChild(note);
      box.appendChild(div);
    });
    document.getElementById('skip-confirm').disabled = !result.complete;
  }

  function videoPlaying() {
    var video = document.getElementById('prologue-video');
    return !!video && video.style.display !== 'none';
  }

  window.showSkipPrologue = function() {
    if (!SKIP_PROLOGUE_ENABLED) return;
    if (!document.body.classList.contains('prologue-skippable')) return;
    // It does nothing while the Denis Stahler video plays (nor do the choices).
    if (videoPlaying()) return;
    window.hideOptions();
    window.hideSaveSlots();
    window.hideNewGameConfirm();
    window.keywords.hide();   // an overlay opens
    window.prologue.hideMessage();
    picks = {};
    noteScene = null;
    var el = overlay();
    if (!el.onclick) {
      el.onclick = function(evt) {
        // Clicking outside the box closes it.
        if (evt.target === el) {
          window.hideSkipPrologue();
          return;
        }
        // Any other click takes the message note away (a blocked row's own
        // click puts it back, and doesn't reach here).
        // Removed in place (no redraw), so the click still picks its option.
        if (noteScene !== null) {
          noteScene = null;
          var notes = el.querySelectorAll('.skip-note');
          for (var i = 0; i < notes.length; i++) notes[i].parentNode.removeChild(notes[i]);
        }
      };
      document.getElementById('skip-close').onclick = function(evt) {
        evt.stopPropagation();
        window.hideSkipPrologue();
      };
      document.getElementById('skip-confirm').onclick = function(evt) {
        evt.stopPropagation();
        if (!apply(picks)) return;   // incomplete: nothing happens, it stays open
        window.hideSkipPrologue();
        window.prologue.end();
      };
    }
    draw();
    el.style.display = 'block';
    el.scrollTop = 0;
  };

  window.hideSkipPrologue = function() {
    var el = overlay();
    if (el) el.style.display = 'none';
    picks = {};
    noteScene = null;
  };
}());
