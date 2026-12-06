// New text fades in (Round 35, the owner's rule 17): whenever text appears
// because of something the player did, what's new rises from 0% to 100%
// opacity (css/game.css → .fade-in). Never on redraws, loads or tab switches.
// It changes no sizes or positions, and clicks work during it.
(function() {
  // `elements`: one element, or a list (an array, NodeList or HTMLCollection).
  // Missing ones are skipped.
  window.fadeIn = function(elements) {
    if (!elements) return;
    var list = elements.nodeType ? [elements] : Array.prototype.slice.call(elements);
    list.forEach(function(el) {
      if (!el || !el.classList) return;
      el.classList.remove('fade-in');
      void el.offsetWidth;   // restarts the fade if it was already fading
      el.classList.add('fade-in');
      el.addEventListener('animationend', function done(evt) {
        if (evt.target !== el) return;   // a child's own animation
        el.classList.remove('fade-in');
        el.removeEventListener('animationend', done);
      });
    });
  };
}());
