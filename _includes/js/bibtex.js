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
