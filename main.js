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

/* Εισαγωγικό βίντεο: άλλο αρχείο σε κινητό, κουμπί παύσης, χωρίς αυτόματη
   αναπαραγωγή όταν ο επισκέπτης έχει ζητήσει λιγότερη κίνηση. */
(function () {
  var video = document.querySelector('.intro video');
  if (!video) return;
  var button = document.querySelector('.intro-toggle');
  var narrow = window.matchMedia('(max-width: 767px)');
  var saver = navigator.connection && navigator.connection.saveData;
  var wants = !saver && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function show() {
    button.classList.toggle('is-paused', video.paused);
    button.setAttribute('aria-label', video.paused ? 'Αναπαραγωγή βίντεο' : 'Παύση βίντεο');
  }
  function start() {
    if (!video.getAttribute('src')) video.src = narrow.matches ? video.dataset.narrow : video.dataset.wide;
    var p = video.play();
    if (p) p.catch(show);
  }
  video.muted = true;
  video.addEventListener('play', show);
  video.addEventListener('pause', show);
  button.addEventListener('click', function () {
    wants = video.paused;
    if (wants) start(); else video.pause();
  });
  if (narrow.addEventListener) narrow.addEventListener('change', function () {
    video.removeAttribute('src');
    video.load();
    if (wants) start(); else show();
  });
  button.hidden = false;
  show();
  if (wants) start();
})();
