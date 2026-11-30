// Blendet Angebote aus, deren Frist (data-bis, JJJJ-MM-TT) vorbei ist
// oder die erst ab einem Datum (data-ab) gelten.
const heute = new Date().toLocaleDateString('sv');
document.querySelectorAll('[data-bis]').forEach(e => { if (e.dataset.bis < heute) e.remove(); });
document.querySelectorAll('[data-ab]').forEach(e => { if (e.dataset.ab > heute) e.remove(); });
