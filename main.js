// Μενού για κινητά
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Αναδιπλούμενο μενού «Τομείς» (πληκτρολόγιο / αφή)
  document.querySelectorAll('.sub-toggle').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (window.matchMedia('(max-width: 1023px)').matches) return;
      btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
    });
  });
  document.addEventListener('click', function (e) {
    document.querySelectorAll('.sub-toggle[aria-expanded="true"]').forEach(function (btn) {
      if (!btn.parentNode.contains(e.target)) btn.setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.sub-toggle[aria-expanded="true"]').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false'); btn.focus();
    });
  });

  // Εκτύπωση οδηγιών χειρουργείου
  var printBtn = document.getElementById('print-guide');
  if (printBtn) printBtn.addEventListener('click', function () { window.print(); });

  // Τρέχον έτος στο υποσέλιδο
  var year = String(new Date().getFullYear());
  document.querySelectorAll('[data-year]').forEach(function (el) { el.textContent = year; });
})();
