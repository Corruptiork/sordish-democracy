// The leader's portrait at the bottom left of the game screen (Round 13,
// guide/game-screen.md), and the advisor part beside it (Round 31,
// guide/main-screen.md), from the owner's Suzerain picture. The top-left bar's
// old status display was replaced in Round 18 by the side panel's tabs and the
// crest button (js/panel.js), which hud.update() redraws at its end.
//
// The markup is in index.html (#hud, #leader-portrait), inside #game-screen,
// so it shows and hides with it.
(function() {
  'use strict';

  // The leaders' portraits, picked from the prologue's flags (js/prologue-scenes.js
  // and the Skip Prologue popup set the same ones).
  var LEADERS = [
    { flag: 'spirit_richter', src: 'assets/img/leader_richter.webp', name: 'Frens Richter' },
    { flag: 'spirit_suheil',  src: 'assets/img/leader_suheil.webp',  name: 'Manoly Suheil' }
  ];

  // The advisor part's values (Round 31): the symbols are made up (the owner:
  // "make the symbols up"), 24 × 24 line drawings in the text's colour.
  var SVG_NS = 'http://www.w3.org/2000/svg';
  var ADVISOR_VALUES = [
    { name: 'Popular Opinion', key: 'popular_opinion',
      symbol: '<circle cx="12" cy="7" r="3"/><path d="M6.5 20v-2a5.5 5.5 0 0 1 11 0v2"/><circle cx="4" cy="10" r="2"/><path d="M1 18v-1a3.5 3.5 0 0 1 3.5-3.5"/><circle cx="20" cy="10" r="2"/><path d="M23 18v-1a3.5 3.5 0 0 0-3.5-3.5"/>' },
    { name: 'Negotiation Skills', key: 'negotiation',
      symbol: '<path d="M2 3h13v9H8l-4 4v-4H2z"/><path d="M18 8h4v9h-2v4l-4-4h-6v-2"/>' },
    { name: 'Economic ability', key: 'economics',
      symbol: '<path d="M3 21h18M6 21v-5M12 21v-7M18 21v-9"/><path d="M3 11l6-5 4 3 7-6M15 3h5v5"/>' },
    { name: 'Diplomacy ability', key: 'international_relations',
      symbol: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3.5 3 3.5 15 0 18M12 3c-3.5 3-3.5 15 0 18"/>' }
  ];
  function symbol(markup) {
    var svg = document.createElementNS(SVG_NS, 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('fill', 'none');
    svg.setAttribute('stroke', 'currentColor');
    svg.setAttribute('stroke-width', '1.8');
    svg.setAttribute('stroke-linecap', 'round');
    svg.setAttribute('stroke-linejoin', 'round');
    svg.setAttribute('aria-hidden', 'true');
    svg.innerHTML = markup;   // our own fixed drawings, not text from anywhere else
    return svg;
  }
  function drawAdvisor() {
    var values = document.getElementById('advisor-values');
    var button = document.getElementById('advisor-action');
    if (!values || !button) return;
    values.innerHTML = '';
    ADVISOR_VALUES.forEach(function(v) {
      var row = document.createElement('div');
      row.className = 'advisor-value';
      row.title = v.name;   // the name on hover
      row.setAttribute('aria-label', v.name + ': ' + (Q[v.key] || 0));
      row.appendChild(symbol(v.symbol));
      var n = document.createElement('span');
      n.textContent = String(Q[v.key] || 0);
      row.appendChild(n);
      values.appendChild(row);
    });
    // Works only on the main screen.
    button.disabled = Q.game_screen !== 'main';
  }
  document.addEventListener('DOMContentLoaded', function() {
    var button = document.getElementById('advisor-action');
    if (button) button.onclick = function() {
      if (Q.game_screen === 'main' && window.game) window.game.goTo('advisor');
    };
  });

  function update() {
    // The portrait of the chosen leader; nothing if neither (the Denis Stahler easter egg).
    var leader = null;
    LEADERS.forEach(function(l) {
      if (!leader && Q[l.flag]) leader = l;
    });
    var box = document.getElementById('leader-portrait');
    var img = document.getElementById('leader-portrait-img');
    if (!box || !img) return;
    // The box always shows in the game (Round 31: it holds the advisor part);
    // only the picture goes when there is no leader.
    box.hidden = false;
    if (leader) {
      if (img.getAttribute('src') !== leader.src) img.src = leader.src;
      img.alt = leader.name;
      img.hidden = false;
    } else {
      img.removeAttribute('src');
      img.alt = '';
      img.hidden = true;
    }
    drawAdvisor();
    if (window.panel) window.panel.update();   // the side panel (Round 17)
  }

  window.hud = { update: update };
  window.hud.leaders = LEADERS;   // the side panel's President and Speaker (js/panel.js)
}());
