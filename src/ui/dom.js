// Sık kullanılan DOM öğeleri.
export const $ = id => document.getElementById(id);
export const els = { menu: $('menu'), play: $('play'), end: $('end'), who: $('who'), text: $('text'), hint: $('hint'), choices: $('choices'), worlds: $('worlds'), topAd: $('topAd'), topTur: $('topTur'), toMenu: $('toMenu'),
  endTip: $('endTip'), endAd: $('endAd'), endText: $('endText'), endCount: $('endCount'), again: $('again'), endMenu: $('endMenu'), dlg: $('dlg'), fade: $('fade'), card: $('card'), toast: $('toast') };

let toastT = null;
export function toast(t) { els.toast.textContent = t; els.toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => els.toast.classList.remove('on'), 3000); }

// Yüklenme göstergesi: birden çok iş aynı anda yükleniyorsa hepsi bitene kadar görünür.
let yukSayac = 0;
export function yukleme(basla) {
  yukSayac = Math.max(0, yukSayac + (basla ? 1 : -1));
  const e = document.getElementById('yukleniyor'); if (e) e.classList.toggle('on', yukSayac > 0);
}
export function yukleniyorken(p) { yukleme(true); return Promise.resolve(p).finally(() => yukleme(false)); }
