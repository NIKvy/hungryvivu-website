/* hungryvivu.com: the few lines every page with the game shares.
   The grown-up settings live in this browser only (localStorage, key "hungry-vivu-site"); the game keeps its
   own progress under "hungry-vivu-2". Nothing is sent anywhere. */
(function () {
  'use strict';
  var KEY = 'hungry-vivu-site';
  var SKILLS = ['count', 'number', 'sum', 'take', 'letter', 'sound', 'word'];

  function read() {
    try { return JSON.parse(window.localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function write(change) {
    try {
      var now = read();
      for (var k in change) if (Object.prototype.hasOwnProperty.call(change, k)) now[k] = change[k];
      window.localStorage.setItem(KEY, JSON.stringify(now));
      return true;
    } catch (e) { return false; }
  }
  function say(host, text) {
    var note = host && host.querySelector('.game-note, .play-note');
    if (note) note.textContent = text;
  }

  // Mount the game in an element, with the grown-up's bedtime timer. Resolves to the game's handle.
  function mount(selector, options) {
    var host = document.querySelector(selector);
    if (!host) return null;
    if (!window.HungryVivuGame) {
      say(host, 'The game didn’t load. Check the connection and reload the page.');
      return null;
    }
    var settings = read();
    var opts = {
      timeLimitMinutes: Math.max(0, Number(settings.limit) || 0),
      onGrownUps: function () { window.location.href = '/grown-ups/#bedtime'; }
    };
    if (options) for (var k in options) if (Object.prototype.hasOwnProperty.call(options, k)) opts[k] = options[k];
    return window.HungryVivuGame.mount(host, opts).then(function (game) {
      window.vivuGame = game;
      return game;
    }, function () {
      say(host, 'The game couldn’t start in this browser. Try a recent Safari, Chrome, Edge or Firefox.');
    });
  }

  // ?skill=sum on the play page starts that skill; anything else opens the game's own menu.
  function skillFromURL() {
    try {
      var s = new URLSearchParams(window.location.search).get('skill');
      return SKILLS.indexOf(s) >= 0 ? s : null;
    } catch (e) { return null; }
  }

  window.HVSite = { read: read, write: write, mount: mount, skillFromURL: skillFromURL, SKILLS: SKILLS };
})();
