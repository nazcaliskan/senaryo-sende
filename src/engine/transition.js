import { els } from '../ui/dom.js';

// Ekran geçişi: kısa bir kararma (isteğe bağlı sahne kartıyla), ortada `mid` çalışır, bekler, açılır.
// mid() false döndürürse geçiş iptal edilir ve ekran hemen açılır; null döndürürse sessizce bırakılır.
// bekle: verilirse (ör. yeni mekânın yüklenmesi) ekran karanlıkken onun bitmesi de beklenir.
// Süreler kısa tutulur (altyazı akışı): kararma ~180 ms, açılma ~220 ms (style.css #fade).
const KARAR = 180;
// Karartma açık beklerken (ör. bölüm kartı) bir dokunuş beklemeyi kısaltır: fadeAtla() bekleyen açılışı hemen yapar.
// Karartmanın ilk yarısında (mekân hazırlanırken) gelen dokunuş da boşa gitmez: bekleme hiç yapılmadan açılır.
let bekleyenAcilis = null, atlaIste = false;
export function fadeAtla() {
  if (bekleyenAcilis) { bekleyenAcilis(); return true; }
  if (els.fade.classList.contains('on')) { atlaIste = true; return true; }
  return false;
}
export function fadeThrough(card, mid, hold, done, bekle) {
  els.card.textContent = card || ''; els.fade.classList.add('on'); atlaIste = false; bekleyenAcilis = null;
  // mekân yarım saniyede hazır olmazsa karartmada "Yükleniyor…" yazsın
  let bitti = false; const yaz = setTimeout(() => { if (!bitti) els.fade.classList.add('yukle'); }, 600);
  Promise.resolve(bekle).finally(() => { bitti = true; clearTimeout(yaz); els.fade.classList.remove('yukle'); }).catch(() => {});
  Promise.all([new Promise(r => setTimeout(r, card ? 260 : KARAR)), Promise.resolve(bekle).catch(() => {})]).then(() => {
    // mid() hata verirse (ör. mekân kurulamadı) karartma yine kalkar: ekran siyah örtü altında kalmaz.
    let r; try { r = mid(); } catch (e) { console.warn('Geçiş:', e); r = undefined; }
    if (r === null) return;                                    // yerini daha yeni bir geçiş aldı: karartmaya dokunma
    if (r === false) { els.fade.classList.remove('on'); done(false); return; }
    let acildi = false;
    const ac = () => { if (acildi) return; acildi = true; clearTimeout(zt); if (bekleyenAcilis === ac) bekleyenAcilis = null;
      els.fade.classList.remove('on'); try { done(true); } catch (e) { console.warn('Geçiş:', e); } };
    const zt = setTimeout(ac, atlaIste ? 0 : hold); bekleyenAcilis = ac; atlaIste = false;
  });
}
export function clearFade() { bekleyenAcilis = null; els.fade.classList.remove('on'); }
