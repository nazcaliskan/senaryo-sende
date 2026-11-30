import { els } from '../ui/dom.js';

// Ekran geçişi: kararır (isteğe bağlı bölüm kartıyla), ortada `mid` çalışır, bekler, açılır.
// mid() false döndürürse geçiş iptal edilir ve ekran hemen açılır.
export function fadeThrough(card, mid, hold, done) {
  els.card.textContent = card || ''; els.fade.classList.add('on');
  setTimeout(() => {
    if (mid() === false) { els.fade.classList.remove('on'); done(false); return; }
    setTimeout(() => { els.fade.classList.remove('on'); done(true); }, hold);
  }, 430);
}
export function clearFade() { els.fade.classList.remove('on'); }
