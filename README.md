# Ιστοσελίδα — Βασίλειος Λυγίζος, Μαιευτήρας – Γυναικολόγος

Στατική ιστοσελίδα (HTML/CSS), χωρίς κόστος φιλοξενίας μέσω GitHub Pages.
Τα κείμενα προέρχονται από το έγγραφο «Lygizos_Keimena_Istoselidas.docx».

## Σελίδες (μενού)

| Μενού | Αρχείο |
|---|---|
| Αρχική | `index.html` |
| Ο ιατρός | `o-iatros.html` |
| Τομείς → Γυναικολογία | `gynaikologia.html` |
| Τομείς → Παθολογία Τραχήλου – HPV – Κολποσκόπηση | `trachilos-hpv-kolposkopisi.html` |
| Τομείς → Γυναικολογική Ογκολογία | `gynaikologiki-ogkologia.html` |
| Τομείς → Χειρουργική Γυναικολογία | `cheirourgiki-gynaikologia.html` |
| Τομείς → Μαιευτική | `maieftiki.html` |
| Επιστημονικό έργο | `epistimoniko-ergo.html` |
| Το ιατρείο | `to-iatreio.html` |
| Χρήσιμα → Οδηγίες χειρουργείου | `odigies-xeirourgeiou.html` |
| Χρήσιμα → Υπολογιστής κύκλου | `ypologistis-kyklou.html` (λογική: `calculator.js`) |
| Επικοινωνία | `epikoinonia.html` |

Κείμενα: «ΚΕΙΜΕΝΑ ΠΡΟΣΩΠΙΚΗΣ ΙΑΤΡΙΚΗΣ ΙΣΤΟΣΕΛΙΔΑΣ» (νέα έκδοση).

## Στοιχεία (από την επαγγελματική κάρτα)

Τηλέφωνο 697 493 0699 · vlygizos@gmail.com · Σεμιτέλου 5, Πλατεία Μαβίλη, Αθήνα · MD, MSc, PhD(c) · Μαιευτήρας – Χειρουργός Γυναικολόγος.

## Φόρμα επικοινωνίας

Στο `epikoinonia.html` (λογική: `contact.js`). Όσο το `data-key` είναι κενό, η φόρμα
ανοίγει το email της επισκέπτριας με έτοιμο μήνυμα. Για απευθείας αποστολή, βάλτε στο
`data-key` ένα δωρεάν κλειδί από το web3forms.com για το email του ιατρείου.

## Λογότυπο

- `images/logo.svg` — το λογότυπο σε διανυσματική μορφή (χρυσή διαβάθμιση),
  για χρήση και εκτός ιστοσελίδας (εκτυπώσεις, social media).
- `favicon.svg` — το εικονίδιο της καρτέλας του browser.

## Πριν από τη δημοσίευση

1. **Ωράριο** — υπάρχει έτοιμο (σε σχόλιο) σημείο στο `epikoinonia.html`.
   Συμπληρώνεται μόνο με στοιχεία που επιβεβαιώνει ο ιατρός.
2. **Φωτογραφία** — μπήκε (`images/vasileios-lygizos.jpg`, 1240×1364, αναλογία 10:11).
   Για αλλαγή, αντικαταστήστε το αρχείο με το ίδιο όνομα.

## Αλλαγή χρωμάτων

Στην κορυφή του `styles.css`, η τιμή `--brand` (#7C66A0) είναι το βασικό χρώμα.

## Δημοσίευση δωρεάν (GitHub Pages)

1. GitHub → repository → **Settings** → **Pages**
2. «Source»: **Deploy from a branch** → branch `main`, φάκελος `/ (root)` → **Save**
3. Σε 1–2 λεπτά: `https://<username>.github.io/Doc-Site/`

## Δικό σας domain (~10–15 €/χρόνο)

Αγορά `.gr` από ελληνικό καταχωρητή (π.χ. papaki.com), μετά
Settings → Pages → «Custom domain», και CNAME record προς `<username>.github.io`.
