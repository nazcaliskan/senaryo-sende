// Sık kullanılan DOM öğeleri.
export const $ = id => document.getElementById(id);
export const els = { menu: $('menu'), play: $('play'), end: $('end'), who: $('who'), text: $('text'), hint: $('hint'), choices: $('choices'), worlds: $('worlds'), topAd: $('topAd'), topTur: $('topTur'), toMenu: $('toMenu'),
  endTip: $('endTip'), endAd: $('endAd'), endText: $('endText'), endCount: $('endCount'), again: $('again'), endMenu: $('endMenu'), dlg: $('dlg'), fade: $('fade'), card: $('card'), toast: $('toast') };

let toastT = null;
export function toast(t) { els.toast.textContent = t; els.toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => els.toast.classList.remove('on'), 3000); }
