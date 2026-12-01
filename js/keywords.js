// Keywords (guide/keywords.md): finds the glossary's words in text on screen
// and wraps each mention in a keyword <span>.
// Based on GtS's hover summaries and base game: .tooltip-text (out/html/game.css).
(function() {
  'use strict';

  // Built once from the whole list: lower-case form → its glossary entry, and
  // one pattern with the longer forms first, so the longer match wins.
  var byForm = {};
  var matcher = null;

  function escapeRegExp(text) {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  function buildMatcher() {
    var forms = [];
    (window.GLOSSARY || []).forEach(function(entry) {
      (entry.words || []).forEach(function(word) {
        var key = word.toLowerCase();
        if (!word || byForm[key]) return;
        byForm[key] = entry;
        forms.push(word);
      });
    });
    if (!forms.length) return null;
    forms.sort(function(a, b) { return b.length - a.length; });
    // Whole words only, with Unicode letters so accents (é, ö, â) work.
    return new RegExp('(?<![\\p{L}\\p{N}])(?:' + forms.map(escapeRegExp).join('|') +
      ')(?![\\p{L}\\p{N}])', 'giu');
  }

  // Splits one text node into plain text and keyword spans (no innerHTML,
  // so the text stays exactly as written).
  function splitTextNode(node) {
    var text = node.nodeValue;
    matcher.lastIndex = 0;
    var match;
    var last = 0;
    var pieces = [];
    while ((match = matcher.exec(text)) !== null) {
      if (match.index > last) pieces.push(document.createTextNode(text.slice(last, match.index)));
      var entry = byForm[match[0].toLowerCase()];
      var span = document.createElement('span');
      span.className = 'keyword';
      span.textContent = match[0];       // shown as written in the text
      span.keywordEntry = entry;
      if (entry.colour) span.style.setProperty('--keyword-colour', entry.colour);
      if (entry.hoverColour) span.style.setProperty('--keyword-hover-colour', entry.hoverColour);
      else if (entry.colour) span.style.setProperty('--keyword-hover-colour', entry.colour);
      pieces.push(span);
      last = match.index + match[0].length;
    }
    if (!pieces.length) return;
    if (last < text.length) pieces.push(document.createTextNode(text.slice(last)));
    var parent = node.parentNode;
    pieces.forEach(function(piece) { parent.insertBefore(piece, node); });
    parent.removeChild(node);
  }

  // The owner's rule (guide/keywords.md, CLAUDE.md rule 10): keywords only go
  // in areas of text (.text-area), and never inside these, even within one:
  // links, buttons, form controls, headings, or anything marked data-no-keywords.
  var NO_KEYWORDS = 'a, button, input, select, textarea, h1, h2, h3, h4, h5, h6, ' +
    '[role="button"], [data-no-keywords]';

  // Whether a text node may get keywords.
  function allowed(node) {
    var parent = node.parentElement;
    if (!parent || !parent.closest('.text-area')) return false;
    return !parent.closest(NO_KEYWORDS + ', .keyword');
  }

  // Finds every keyword in `element`'s text that the rule allows, skipping
  // text already inside a keyword.
  function applyNow(element) {
    if (matcher === null) matcher = buildMatcher();
    if (!matcher || !element) return;
    var nodes = [];
    var walker = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode: function(node) {
        return allowed(node) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(splitTextNode);
  }

  // ---- Automatic: every .text-area gets keywords as soon as its text appears ----
  // One MutationObserver on the whole page, paused while it adds its own spans
  // so it doesn't react to its own changes.
  var OBSERVE = { childList: true, subtree: true, characterData: true };
  var observer = new MutationObserver(function(records) {
    var areas = [];
    function add(el) {
      if (el && areas.indexOf(el) < 0) areas.push(el);
    }
    records.forEach(function(record) {
      var target = record.target.nodeType === 1 ? record.target : record.target.parentElement;
      if (target && target.closest) add(target.closest('.text-area'));
      Array.prototype.forEach.call(record.addedNodes, function(node) {
        if (node.nodeType !== 1) return;
        if (node.matches('.text-area')) add(node);
        Array.prototype.forEach.call(node.querySelectorAll('.text-area'), add);
      });
    });
    if (areas.length) apply(areas);
  });

  function startObserving() {
    observer.observe(document.documentElement, OBSERVE);
  }

  // Runs on one element or a list of them, with the observer paused.
  function apply(elements) {
    observer.disconnect();
    try {
      [].concat(elements).forEach(applyNow);
    } finally {
      observer.takeRecords();
      startObserving();
    }
  }

  startObserving();

  // ---- The summary box (copies GtS; guide/keywords.md) ----
  // One shared box, built once. It appears and disappears at once (no fade or
  // delay), ignores the pointer, and sits above everything, the top bar too.
  var GAP_EM = 0.75;      // PLACEHOLDER: about 15px in the recording
  var EDGE_PX = 8;        // PLACEHOLDER: never closer than this to the window's sides
  var box = null;
  var current = null;     // the keyword whose box is showing

  function buildBox() {
    box = document.createElement('div');
    box.id = 'keyword-box';
    box.setAttribute('role', 'tooltip');
    box.hidden = true;
    document.body.appendChild(box);
  }

  function hide() {
    current = null;
    if (box) box.hidden = true;
  }

  function show(keyword) {
    if (!box) buildBox();
    current = keyword;
    var fontSize = parseFloat(getComputedStyle(keyword).fontSize) || 16;
    box.style.fontSize = fontSize + 'px';
    box.textContent = keyword.keywordEntry.summary;   // plain text, never innerHTML
    box.hidden = false;
    // Measured at the top-left first so its width is only what its text needs.
    box.style.left = '0px';
    box.style.top = '0px';

    var word = keyword.getBoundingClientRect();
    var size = box.getBoundingClientRect();
    var gap = GAP_EM * fontSize;

    // Centred across the word, slid sideways to stay inside the window.
    var left = word.left + word.width / 2 - size.width / 2;
    left = Math.min(left, window.innerWidth - EDGE_PX - size.width);
    left = Math.max(EDGE_PX, left);

    // Above the word, or below if it would go off the top or under the top bar.
    var minTop = 0;
    var bar = document.getElementById('header-links');
    if (bar && document.body.classList.contains('in-prologue')) {
      minTop = bar.getBoundingClientRect().bottom;
    }
    var top = word.top - gap - size.height;
    if (top < minTop) top = word.bottom + gap;

    box.style.left = Math.round(left) + 'px';
    box.style.top = Math.round(top) + 'px';
  }

  function keywordFrom(target) {
    return target && target.closest ? target.closest('.keyword') : null;
  }

  // A mouse or pen: the box follows the hover.
  document.addEventListener('pointerover', function(evt) {
    if (evt.pointerType === 'touch') return;
    var keyword = keywordFrom(evt.target);
    if (keyword && keyword !== current) show(keyword);
  });
  document.addEventListener('pointerout', function(evt) {
    if (evt.pointerType === 'touch' || !current) return;
    if (keywordFrom(evt.target) === current && keywordFrom(evt.relatedTarget) !== current) hide();
  });

  // A touch screen: tapping a keyword shows its box, and tapping anywhere
  // else, or the same word again, hides it. Any other click hides it too.
  var lastPointer = 'mouse';
  document.addEventListener('pointerdown', function(evt) {
    lastPointer = evt.pointerType;
  }, true);
  document.addEventListener('click', function(evt) {
    var keyword = keywordFrom(evt.target);
    if (lastPointer === 'touch' && keyword && keyword !== current) {
      show(keyword);
    } else if (lastPointer === 'touch' || !keyword) {
      hide();
    }
  }, true);

  // It also hides when the page scrolls, the window is resized or a key is
  // pressed (a number key picking a choice). Scene changes, choices, overlays
  // and New Game call keywords.hide() (js/prologue.js, js/intro.js).
  document.addEventListener('scroll', hide, true);
  window.addEventListener('resize', hide);
  document.addEventListener('keydown', hide, true);

  window.keywords = { apply: apply, hide: hide };
}());
