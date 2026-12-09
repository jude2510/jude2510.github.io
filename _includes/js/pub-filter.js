// Publications: the segmented control filters papers by data-cat.
// A year heading hides when none of its papers are showing.
(function () {
  var buttons = document.querySelectorAll('.seg__btn');
  var list = document.getElementById('papers');
  if (!buttons.length || !list) return;

  var papers = list.querySelectorAll('.paper');
  var years = list.querySelectorAll('.papers__year');
  var empty = document.querySelector('.papers-empty');

  function show(filter) {
    var seen = {};
    papers.forEach(function (p) {
      var on = filter === 'all' || p.dataset.cat === filter;
      p.hidden = !on;
      if (on) seen[p.dataset.year] = true;
    });
    years.forEach(function (y) { y.hidden = !seen[y.dataset.year]; });
    if (empty) empty.hidden = Object.keys(seen).length > 0;
    buttons.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.filter === filter));
    });
  }

  buttons.forEach(function (b) {
    b.addEventListener('click', function () { show(b.dataset.filter); });
  });
})();
