import { els } from '../ui/dom.js';

// Ekran geçişi: kararır (isteğe bağlı bölüm kartıyla), ortada `mid` çalışır, bekler, açılır.
// mid() false döndürürse geçiş iptal edilir ve ekran hemen açılır; null döndürürse sessizce bırakılır.
// bekle: verilirse (ör. yeni mekânın yüklenmesi) ekran karanlıkken onun bitmesi de beklenir.
export function fadeThrough(card, mid, hold, done, bekle) {
  els.card.textContent = card || ''; els.fade.classList.add('on');
  // mekân yarım saniyede hazır olmazsa karartmada "Yükleniyor…" yazsın
  let bitti = false; const yaz = setTimeout(() => { if (!bitti) els.fade.classList.add('yukle'); }, 600);
  Promise.resolve(bekle).finally(() => { bitti = true; clearTimeout(yaz); els.fade.classList.remove('yukle'); }).catch(() => {});
  Promise.all([new Promise(r => setTimeout(r, 430)), Promise.resolve(bekle).catch(() => {})]).then(() => {
    const r = mid();
    if (r === null) return;                                    // yerini daha yeni bir geçiş aldı: karartmaya dokunma
    if (r === false) { els.fade.classList.remove('on'); done(false); return; }
    setTimeout(() => { els.fade.classList.remove('on'); done(true); }, hold);
  });
}
export function clearFade() { els.fade.classList.remove('on'); }
