// Dark is the default; the button flips to light and remembers the choice.
// The pre-paint check lives inline in <head> so there is no flash.
(function () {
  var btn = document.getElementById('theme-toggle');
  if (!btn) return;
  var root = document.documentElement;
  btn.addEventListener('click', function () {
    var light = root.getAttribute('data-theme') !== 'light';
    if (light) root.setAttribute('data-theme', 'light');
    else root.removeAttribute('data-theme');
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch (e) {}
  });
})();

// Add a copy button to each Rouge code block.
(function () {
  var blocks = document.querySelectorAll('div.highlight, figure.highlight');
  blocks.forEach(function (block) {
    var pre = block.querySelector('pre');
    if (!pre) return;
    var btn = document.createElement('button');
    btn.className = 'copy-btn';
    btn.type = 'button';
    btn.textContent = 'copy';
    btn.addEventListener('click', function () {
      var code = block.querySelector('code') || pre;
      navigator.clipboard.writeText(code.innerText.replace(/\n$/, '')).then(function () {
        btn.textContent = 'copied';
        setTimeout(function () { btn.textContent = 'copy'; }, 1500);
      });
    });
    block.appendChild(btn);
  });
})();

// Publications: the BibTeX chip opens the entry below the paper, with a copy button.
(function () {
  document.querySelectorAll('.bib-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var paper = btn.closest('.paper');
      var pre = paper && paper.querySelector('.paper__bib');
      if (!pre) return;
      var open = pre.hidden;
      pre.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
    });
  });

  document.querySelectorAll('.paper__bib').forEach(function (pre) {
    var b = document.createElement('button');
    b.className = 'copy-btn';
    b.type = 'button';
    b.textContent = 'copy';
    b.addEventListener('click', function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(pre.querySelector('code').textContent).then(function () {
        b.textContent = 'copied';
        setTimeout(function () { b.textContent = 'copy'; }, 1200);
      }, function () {});
    });
    pre.appendChild(b);
  });
})();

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

// Near-instant navigation: prefetch same-origin pages on hover / touch. No deps.
(function () {
  var done = Object.create(null);

  function prefetch(href) {
    if (done[href]) return;
    done[href] = true;
    var l = document.createElement('link');
    l.rel = 'prefetch';
    l.href = href;
    document.head.appendChild(l);
  }

  function eligible(a) {
    return a && a.href &&
      a.origin === location.origin &&
      a.pathname !== location.pathname &&
      !a.hasAttribute('download') &&
      a.getAttribute('href').charAt(0) !== '#';
  }

  function onIntent(e) {
    var a = e.target.closest && e.target.closest('a');
    if (eligible(a)) prefetch(a.href);
  }

  document.addEventListener('mouseover', onIntent, { passive: true });
  document.addEventListener('touchstart', onIntent, { passive: true });
})();

