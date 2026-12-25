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

/* Καρουζέλ στην Αρχική: αλλάζει μόνο του κάθε 5 δευτερόλεπτα, με βέλη, τελείες,
   σύρσιμο και παύση. Μένει ακίνητο αν ο επισκέπτης έχει ζητήσει λιγότερη κίνηση. */
(function () {
  var root = document.querySelector('.intro');
  if (!root) return;
  var slides = root.querySelectorAll('.slide');
  var dots = root.querySelectorAll('.intro-dots button');
  var toggle = root.querySelector('.intro-toggle');
  var current = 0, timer = null, startX = null, startY = 0;
  var playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function go(n) {
    current = (n + slides.length) % slides.length;
    slides.forEach(function (s, i) { s.classList.toggle('is-active', i === current); });
    dots.forEach(function (d, i) {
      if (i === current) d.setAttribute('aria-current', 'true'); else d.removeAttribute('aria-current');
    });
    schedule();
  }
  function schedule() {
    clearTimeout(timer);
    if (playing && !document.hidden) timer = setTimeout(function () { go(current + 1); }, 5000);
  }
  function show() {
    toggle.classList.toggle('is-paused', !playing);
    toggle.setAttribute('aria-label', playing ? 'Παύση εναλλαγής' : 'Αυτόματη εναλλαγή');
  }
  root.querySelectorAll('[data-step]').forEach(function (b) {
    b.addEventListener('click', function () { go(current + Number(b.dataset.step)); });
  });
  dots.forEach(function (d, i) { d.addEventListener('click', function () { go(i); }); });
  toggle.addEventListener('click', function () { playing = !playing; show(); schedule(); });
  root.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; startY = e.touches[0].clientY; }, { passive: true });
  root.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var x = e.changedTouches[0].clientX - startX, y = e.changedTouches[0].clientY - startY;
    startX = null;
    if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) go(current + (x < 0 ? 1 : -1));
  }, { passive: true });
  document.addEventListener('visibilitychange', schedule);
  root.querySelector('.intro-controls').hidden = false;
  show();
  schedule();
})();
