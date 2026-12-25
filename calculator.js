// Υπολογιστής κύκλου, γόνιμων ημερών και πιθανής ημερομηνίας τοκετού.
// Όλοι οι υπολογισμοί γίνονται στη συσκευή της επισκέπτριας. Τίποτα δεν αποθηκεύεται ή αποστέλλεται.
(function (root) {
  var DAY = 86400000;
  var LUTEAL = 14;      // ωορρηξία: περίπου 14 ημέρες πριν από την επόμενη περίοδο
  var FERTILE = 5;      // γόνιμες: 5 ημέρες πριν + η ημέρα της ωορρηξίας
  var PREGNANCY = 280;  // 40 εβδομάδες από την πρώτη ημέρα της τελευταίας περιόδου

  // Οι ημερομηνίες είναι ακέραιοι αριθμοί ημερών (UTC), ώστε να μην τις επηρεάζει η αλλαγή ώρας.
  function toDay(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    if (!m) return null;
    var t = Date.UTC(+m[1], +m[2] - 1, +m[3]);
    return new Date(t).toISOString().slice(0, 10) === iso ? t / DAY : null;
  }
  function toIso(day) { return new Date(day * DAY).toISOString().slice(0, 10); }

  function cycle(lmp, len, today) {
    var k = Math.max(1, Math.ceil((today - lmp) / len));   // επόμενη περίοδος: σήμερα ή αργότερα
    var next = lmp + k * len;
    var j = 1;
    while (lmp + j * len - LUTEAL < today) j++;            // επόμενη ωορρηξία: σήμερα ή αργότερα
    var ov = lmp + j * len - LUTEAL;
    return { nextPeriod: next, ovulation: ov, fertileStart: ov - FERTILE, fertileEnd: ov };
  }
  function dayType(day, lmp, len, duration) {
    var d = day - lmp;
    if (d < 0) return '';
    d = d % len;
    var ov = len - LUTEAL;
    if (d === ov) return 'ovulation';
    if (d < duration) return 'period';
    if (d >= ov - FERTILE && d < ov) return 'fertile';
    return '';
  }
  function pregnancy(lmp, len, today) {
    var start = lmp + (len - 28);                          // διόρθωση για κύκλο διαφορετικό από 28 ημέρες
    var age = today - start;
    return {
      due: start + PREGNANCY, conception: lmp + len - LUTEAL, age: age,
      weeks: Math.floor(age / 7), days: ((age % 7) + 7) % 7,
      trimester: age < 98 ? 1 : age < 196 ? 2 : 3
    };
  }
  var api = { toDay: toDay, toIso: toIso, cycle: cycle, dayType: dayType, pregnancy: pregnancy };
  if (typeof module !== 'undefined' && module.exports) { module.exports = api; return; }

  // ---------- Σελίδα ----------
  var form = document.getElementById('calc-form');
  if (!form) return;
  var $ = function (id) { return document.getElementById(id); };
  var fmtLong = new Intl.DateTimeFormat('el-GR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  var fmtShort = new Intl.DateTimeFormat('el-GR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
  var fmtMonth = new Intl.DateTimeFormat('el-GR', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  function long(d) { return fmtLong.format(new Date(d * DAY)); }
  function short(d) { return fmtShort.format(new Date(d * DAY)); }
  var n = new Date();
  var today = Date.UTC(n.getFullYear(), n.getMonth(), n.getDate()) / DAY;

  var lmpEl = $('lmp'), lenEl = $('cycle-length'), durEl = $('period-length');
  var errEl = $('lmp-error'), results = $('calc-results'), empty = $('calc-empty');
  var cycleBox = $('result-cycle'), pregBox = $('result-pregnancy');
  var state = null, month = null, calculated = false;
  lmpEl.max = toIso(today);
  lmpEl.min = toIso(today - 300);

  function mode() { return form.elements.mode.value; }
  function text(id, value) { $(id).textContent = value; }
  function setError(message) {
    errEl.textContent = message;
    errEl.hidden = !message;
    if (message) lmpEl.setAttribute('aria-invalid', 'true'); else lmpEl.removeAttribute('aria-invalid');
  }

  function drawMonth() {
    var y = month.y, m = month.m;
    var first = Date.UTC(y, m, 1) / DAY, last = Date.UTC(y, m + 1, 0) / DAY;
    var lead = (new Date(first * DAY).getUTCDay() + 6) % 7;   // Δευτέρα πρώτη
    var names = { period: 'περίοδος', fertile: 'γόνιμη ημέρα', ovulation: 'πιθανή ωορρηξία' };
    var html = '<tr>', col = 0, i;
    for (i = 0; i < lead; i++) { html += '<td></td>'; col++; }
    for (var d = first; d <= last; d++) {
      if (col === 7) { html += '</tr><tr>'; col = 0; }
      var type = dayType(d, state.lmp, state.len, state.dur);
      html += '<td><span class="cal-day' + (type ? ' is-' + type : '') + (d === today ? ' is-today' : '') + '">' +
        (d - first + 1) + (type ? '<span class="sr-only">, ' + names[type] + '</span>' : '') +
        (d === today ? '<span class="sr-only">, σήμερα</span>' : '') + '</span></td>';
      col++;
    }
    while (col++ < 7) html += '<td></td>';
    $('cal-body').innerHTML = html + '</tr>';
    text('cal-title', fmtMonth.format(new Date(first * DAY)));
    var from = new Date(state.lmp * DAY), now = new Date(today * DAY);
    $('cal-prev').disabled = y * 12 + m <= from.getUTCFullYear() * 12 + from.getUTCMonth();
    $('cal-next').disabled = y * 12 + m >= now.getUTCFullYear() * 12 + now.getUTCMonth() + 12;
  }
  function moveMonth(step) {
    var t = new Date(Date.UTC(month.y, month.m + step, 1));
    month = { y: t.getUTCFullYear(), m: t.getUTCMonth() };
    drawMonth();
  }

  function calculate() {
    var lmp = toDay(lmpEl.value), message = '';
    var preg = mode() === 'pregnancy';
    if (lmp === null) message = 'Επιλέξτε την πρώτη ημέρα της τελευταίας περιόδου σας.';
    else if (lmp > today) message = 'Η ημερομηνία δεν μπορεί να είναι στο μέλλον.';
    else if (today - lmp > 300) message = 'Η ημερομηνία είναι πολύ παλιά για να γίνει υπολογισμός.';
    setError(message);
    results.hidden = !!message;
    empty.hidden = !message;
    if (message) return false;

    state = { lmp: lmp, len: +lenEl.value, dur: +durEl.value };
    cycleBox.hidden = preg;
    pregBox.hidden = !preg;
    if (preg) {
      var p = pregnancy(lmp, state.len, today);
      text('due-date', long(p.due));
      text('conception-date', 'περίπου ' + short(p.conception));
      var known = p.age >= 0;
      $('gest-age-row').hidden = $('trimester-row').hidden = $('progress').hidden = !known;
      if (known) {
        text('gest-age', p.weeks + (p.weeks === 1 ? ' εβδομάδα' : ' εβδομάδες') + (p.days ? ' και ' + p.days + (p.days === 1 ? ' ημέρα' : ' ημέρες') : ''));
        text('trimester', p.trimester + 'ο τρίμηνο');
        $('progress-bar').style.width = Math.min(100, p.age / PREGNANCY * 100) + '%';
      }
      var left = p.due - today;
      text('days-left', left > 1 ? 'Απομένουν περίπου ' + left + ' ημέρες.' : left === 1 ? 'Απομένει περίπου 1 ημέρα.' : left === 0 ? 'Είναι σήμερα.' :
        'Η πιθανή ημερομηνία έχει περάσει. Επικοινωνήστε με τον ιατρό σας.');
    } else {
      var c = cycle(lmp, state.len, today);
      text('fertile-window', short(c.fertileStart) + ' – ' + short(c.fertileEnd));
      text('ovulation-date', long(c.ovulation));
      text('next-period', long(c.nextPeriod));
      $('late-note').hidden = today - lmp <= state.len;
      var o = new Date(Math.max(today, c.fertileStart) * DAY);
      month = { y: o.getUTCFullYear(), m: o.getUTCMonth() };
      drawMonth();
    }
    return true;
  }
  function syncMode() {
    $('period-field').hidden = mode() === 'pregnancy';
    if (calculated) calculate();
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    calculated = true;
    if (!calculate()) { lmpEl.focus(); return; }
    if (window.matchMedia('(max-width: 1023px)').matches) results.scrollIntoView({ block: 'start' });
  });
  form.addEventListener('change', function (e) {
    if (e.target.name === 'mode') syncMode(); else if (calculated) calculate();
  });
  $('cal-prev').addEventListener('click', function () { moveMonth(-1); });
  $('cal-next').addEventListener('click', function () { moveMonth(1); });
  function fromHash() {
    if (location.hash === '#toketos') form.elements.mode.value = 'pregnancy';
    syncMode();
  }
  window.addEventListener('hashchange', fromHash);
  fromHash();
})(this);
