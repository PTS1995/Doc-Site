// Φόρμα επικοινωνίας.
// Χωρίς κλειδί (data-key κενό): ανοίγει το email της επισκέπτριας με έτοιμο μήνυμα.
// Με κλειδί Web3Forms στο data-key: το μήνυμα στέλνεται απευθείας, χωρίς να φύγει από τη σελίδα.
(function () {
  var form = document.getElementById('contact-form');
  if (!form) return;
  var key = form.getAttribute('data-key');
  var status = document.getElementById('contact-status');
  var button = form.querySelector('button[type="submit"]');
  document.getElementById('contact-mail-hint').hidden = !!key;

  function value(name) { return form.elements[name].value.trim(); }
  function check(name, ok, message) {
    var input = form.elements[name], error = document.getElementById(name + '-error');
    error.textContent = ok ? '' : message;
    error.hidden = ok;
    if (ok) input.removeAttribute('aria-invalid'); else input.setAttribute('aria-invalid', 'true');
    return ok ? null : input;
  }
  function validate() {
    var bad = [
      check('fullname', value('fullname').length > 1, 'Γράψτε το ονοματεπώνυμό σας.'),
      check('phone', value('phone').replace(/\D/g, '').length >= 10, 'Γράψτε ένα τηλέφωνο με τουλάχιστον 10 ψηφία.'),
      check('email', !value('email') || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value('email')), 'Ελέγξτε τη διεύθυνση email.')
    ].filter(Boolean);
    if (bad[0]) bad[0].focus();
    return !bad.length;
  }
  function show(message, type) {
    status.textContent = message;
    status.className = 'form-status is-' + type;
    status.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    status.hidden = true;
    if (!validate()) return;
    var subject = value('topic') + ' – ' + value('fullname');

    if (!key) {
      var body = 'Ονοματεπώνυμο: ' + value('fullname') + '\nΤηλέφωνο: ' + value('phone') +
        (value('email') ? '\nEmail: ' + value('email') : '') + '\nΘέμα: ' + value('topic') +
        (value('message') ? '\n\n' + value('message') : '');
      window.location.href = 'mailto:' + form.getAttribute('data-email') +
        '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body.replace(/\n/g, '\r\n'));
      show('Πατήστε «Αποστολή» στο email που άνοιξε για να φύγει το μήνυμα. Αν δεν άνοιξε τίποτα, καλέστε μας στο 697 493 0699.', 'info');
      return;
    }

    button.disabled = true;
    fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: key, subject: subject, from_name: 'defemina.gr', botcheck: form.elements.botcheck.checked,
        name: value('fullname'), phone: value('phone'), email: value('email') || undefined,
        topic: value('topic'), message: value('message') || '-'
      })
    }).then(function (r) { return r.json().then(function (d) { if (!r.ok || !d.success) throw new Error(); }); })
      .then(function () {
        form.reset();
        show('Λάβαμε το μήνυμά σας. Θα επικοινωνήσουμε μαζί σας για να συμφωνήσουμε ημέρα και ώρα.', 'ok');
      })
      .catch(function () { show('Το μήνυμα δεν στάλθηκε. Δοκιμάστε ξανά ή καλέστε μας στο 697 493 0699.', 'error'); })
      .then(function () { button.disabled = false; });
  });
})();
