// Save/Load slots.
// Based on base game: the #save table in out/html/index.html, and the dendrynexus
// engine's save code (github.com/aucchen/dendrynexus, lib/ui/browser.js →
// showSaveSlots / hideSaveSlots / populateSaveSlots / saveSlot / deleteSlot /
// exportSave / importSave / autosave).
//
// Each save is stored in localStorage as JSON: { version, savedAt, screen, Q }.
(function() {
  var SAVE_VERSION = 1;
  var AUTO_SLOTS = ['a0', 'a1'];
  var MANUAL_SLOTS = ['0', '1', '2', '3', '4', '5', '6', '7'];
  var ALL_SLOTS = AUTO_SLOTS.concat(MANUAL_SLOTS);

  var DateOptions = {
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  };

  // Where the player is, shown in the save info cell. Updated by later screens.
  window.currentScreenName = 'Introduction';

  // Saving is switched off on the Intro UI because there is nothing to save yet.
  // Set this to true once the game itself has started.
  window.savingEnabled = false;

  function slotKey(id) {
    return GAME_TITLE + '_save_' + id;
  }

  function readSlot(id) {
    try {
      var raw = localStorage.getItem(slotKey(id));
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function makeSave() {
    return {
      version: SAVE_VERSION,
      savedAt: Date.now(),
      screen: window.currentScreenName,
      Q: JSON.parse(JSON.stringify(Q))
    };
  }

  function isValidSave(data) {
    return data && typeof data === 'object' && data.Q && typeof data.Q === 'object';
  }

  window.saveSlot = function(id) {
    if (!window.savingEnabled) {
      return;
    }
    localStorage.setItem(slotKey(id), JSON.stringify(makeSave()));
    window.populateSaveSlots();
  };

  // Load hook: nothing to load into yet.
  window.loadSlot = function(id) {
    var data = readSlot(id);
    if (!isValidSave(data)) {
      return;
    }
    // Loading a save goes here: waiting for the game to be built.
    // When built, it should: hide the Save/Load overlay, stop the Main Theme
    // (window.music.fadeOutAndStop(1000)) as Start Game does, copy data.Q into Q,
    // then go to the screen the save was made on.
  };

  window.deleteSlot = function(id) {
    localStorage.removeItem(slotKey(id));
    window.populateSaveSlots();
  };

  // Downloads the save as a .json file.
  window.exportSave = function(id) {
    var raw = localStorage.getItem(slotKey(id));
    if (!raw) {
      return;
    }
    var blob = new Blob([raw], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = GAME_TITLE.replace(/ /g, '_') + '_save_' + id + '.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function() { URL.revokeObjectURL(a.href); }, 1000);
  };

  // Reads a save file and puts it in the first empty numbered slot.
  // (The base game loads an imported save straight away; there is no game to
  // load into yet, so it is stored in a slot instead.)
  window.importSave = function(elementId) {
    var input = document.getElementById(elementId);
    var file = input.files[0];
    if (!file) {
      return;
    }
    var reader = new FileReader();
    reader.onload = function() {
      input.value = '';
      var data;
      try {
        data = JSON.parse(reader.result);
      } catch (e) {
        data = null;
      }
      if (!isValidSave(data)) {
        window.alert('That file is not a Sordish Democracy save.');
        return;
      }
      for (var i = 0; i < MANUAL_SLOTS.length; i++) {
        if (!localStorage.getItem(slotKey(MANUAL_SLOTS[i]))) {
          localStorage.setItem(slotKey(MANUAL_SLOTS[i]), JSON.stringify(data));
          window.populateSaveSlots();
          return;
        }
      }
      window.alert('All save slots are full. Delete a save first.');
    };
    reader.readAsText(file);
  };

  // Autosave hook. Auto-0 is the newest; the previous Auto-0 moves to Auto-1.
  // Based on base game: out/html/game.js → window.onNewPage, which autosaves on
  // every new page. Not called yet: call it from the game's new-page handler.
  window.autosave = function() {
    if (!window.savingEnabled) {
      return;
    }
    var previous = localStorage.getItem(slotKey('a0'));
    if (previous) {
      localStorage.setItem(slotKey('a1'), previous);
    }
    localStorage.setItem(slotKey('a0'), JSON.stringify(makeSave()));
  };

  // Fills in each row's buttons and info cell.
  window.populateSaveSlots = function() {
    ALL_SLOTS.forEach(function(id) {
      var data = readSlot(id);
      var saveButton = document.getElementById('save_button_' + id);
      var deleteButton = document.getElementById('delete_button_' + id);
      var exportButton = document.getElementById('export_button_' + id);
      var info = document.getElementById('save_info_' + id);

      if (data) {
        saveButton.textContent = 'Load';
        saveButton.disabled = false;
        saveButton.onclick = function() { window.loadSlot(id); };
        var when = new Date(data.savedAt).toLocaleString(undefined, DateOptions);
        info.textContent = (data.screen || '') + ' (' + when + ')';
        deleteButton.disabled = false;
        exportButton.disabled = false;
      } else {
        saveButton.textContent = 'Save';
        // Greyed out on the Intro UI, where there is nothing to save yet.
        saveButton.disabled = !window.savingEnabled;
        saveButton.onclick = function() { window.saveSlot(id); };
        info.textContent = 'Empty';
        deleteButton.disabled = true;
        exportButton.disabled = true;
      }
      deleteButton.onclick = function() { window.deleteSlot(id); };
      exportButton.onclick = function() { window.exportSave(id); };
    });
  };

  window.showSaveSlots = function() {
    var save_element = document.getElementById('save');
    if (window.hideSkipPrologue) window.hideSkipPrologue();   // one overlay at a time
    window.populateSaveSlots();
    save_element.style.display = 'block';
    window.keywords.hide();   // an overlay opens
    if (window.prologue) window.prologue.hideMessage();
    if (!save_element.onclick) {
      // Clicking outside the panel closes it.
      save_element.onclick = function(evt) {
        if (evt.target === save_element) {
          window.hideSaveSlots();
        }
      };
    }
  };

  window.hideSaveSlots = function() {
    document.getElementById('save').style.display = 'none';
  };
}());
