// Search and filters for the Signal Path Library. Without this script every
// mock-up is listed and the search controls stay hidden.
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', function () {
    var find = document.querySelector('.lib-find');
    if (!find) return;
    var q = document.getElementById('lib-q');
    var items = [].slice.call(document.querySelectorAll('.lib-list > li'));
    var buttons = [].slice.call(document.querySelectorAll('.lib-filter'));
    var count = document.getElementById('lib-count');
    var empty = document.querySelector('.lib-empty');
    var active = '';
    var timer = null;
    find.hidden = false;

    function update(announce) {
      var words = q.value.toLowerCase().split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (li) {
        var text = li.getAttribute('data-text') || '';
        var filters = (li.getAttribute('data-filters') || '').split('|');
        var ok = (!active || filters.indexOf(active) >= 0) &&
          words.every(function (w) { return text.indexOf(w) >= 0; });
        li.hidden = !ok;
        if (ok) shown++;
      });
      empty.hidden = shown !== 0;
      var label = shown === 1 ? '1 mock-up' : shown + ' mock-ups';
      var of = items.length === 1 ? '1' : String(items.length);
      var msg = (shown === items.length ? label + ' in the Library.' : label + ' shown of ' + of + '.');
      // Typing waits for a pause before the count is announced, so a screen
      // reader isn't interrupted on every key.
      clearTimeout(timer);
      if (announce === 'now') count.textContent = msg;
      else timer = setTimeout(function () { count.textContent = msg; }, 500);
    }

    q.addEventListener('input', function () { update('later'); });
    find.querySelector('.lib-clear').addEventListener('click', function () {
      q.value = ''; setFilter(''); q.focus();
    });
    function setFilter(f) {
      active = f;
      buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === f)); });
      update('now');
    }
    buttons.forEach(function (b) {
      b.addEventListener('click', function () { setFilter(b.getAttribute('data-filter')); });
    });
  });
})();
