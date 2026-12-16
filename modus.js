// Hell/Dunkel-Schalter: Wahl im Browser merken, sonst gilt die Systemeinstellung.
// Läuft ohne defer im <head>, damit das gespeicherte Thema ohne Aufblitzen greift.
const html = document.documentElement;
try { const m = localStorage.getItem('modus'); if (m === 'hell' || m === 'dunkel') html.dataset.modus = m; } catch {}
document.addEventListener('DOMContentLoaded', () => {
  const knopf = document.querySelector('.modus');
  const dunkel = () => (html.dataset.modus ||
    (matchMedia('(prefers-color-scheme: dark)').matches ? 'dunkel' : 'hell')) === 'dunkel';
  const zeigen = () => knopf.setAttribute('aria-pressed', dunkel());
  zeigen();
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', zeigen);
  knopf.hidden = false;
  knopf.addEventListener('click', () => {
    html.dataset.modus = dunkel() ? 'hell' : 'dunkel';
    try { localStorage.setItem('modus', html.dataset.modus); } catch {}
    zeigen();
  });
});
