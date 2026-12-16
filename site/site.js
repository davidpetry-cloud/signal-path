// Theme choice for the Signal Path site: remembered on this device only,
// and it starts from what the person's system already asks for.
(function () {
  'use strict';
  var KEY = 'sp-theme', THEMES = ['studio', 'daylight', 'high-contrast'];
  var root = document.documentElement;

  function saved() {
    try { var v = window.localStorage.getItem(KEY); return THEMES.indexOf(v) >= 0 ? v : null; } catch (e) { return null; }
  }
  function fromSystem() {
    var mm = window.matchMedia ? window.matchMedia.bind(window) : null;
    if (mm && mm('(prefers-contrast: more)').matches) return 'high-contrast';
    if (mm && mm('(prefers-color-scheme: light)').matches) return 'daylight';
    return 'studio';
  }
  function apply(theme) {
    root.setAttribute('data-theme', theme);
    var btns = document.querySelectorAll('.theme-switch button');
    for (var i = 0; i < btns.length; i++) btns[i].setAttribute('aria-pressed', String(btns[i].getAttribute('data-choose') === theme));
  }

  apply(saved() || fromSystem());           // before first paint when loaded in <head>

  document.addEventListener('DOMContentLoaded', function () {
    apply(root.getAttribute('data-theme') || 'studio');
    var group = document.querySelector('.theme-switch');
    if (!group) return;
    group.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-choose]');
      if (!b) return;
      var t = b.getAttribute('data-choose');
      apply(t);
      try { window.localStorage.setItem(KEY, t); } catch (err) { /* private mode: the choice just isn't remembered */ }
      var live = document.getElementById('theme-status');
      if (live) live.textContent = b.textContent + ' theme on.';
    });
  });
})();
