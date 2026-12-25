// Sık kullanılan DOM öğeleri.
export const $ = id => document.getElementById(id);
export const els = { menu: $('menu'), play: $('play'), end: $('end'), who: $('who'), text: $('text'), hint: $('hint'), choices: $('choices'), worlds: $('worlds'), topAd: $('topAd'), topTur: $('topTur'), toMenu: $('toMenu'),
  endTip: $('endTip'), endAd: $('endAd'), endText: $('endText'), endCount: $('endCount'), again: $('again'), endMenu: $('endMenu'), dlg: $('dlg'), fade: $('fade'), card: $('card'), toast: $('toast') };

let toastT = null;
export function toast(t) { els.toast.textContent = t; els.toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => els.toast.classList.remove('on'), 3000); }

// Büyük karar bildirimi ("Deniz bunu unutmayacak."): üstte ince, ikonlu bir şerit; akışı durdurmaz, dokunuşları geçirir.
// Küçük bildirimden (toast) ayrı durur; ikisi aynı anda çıkarsa toast şeridin altına kayar (style.css: body.buyukta).
let buyukT = null;
const IKON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3v7.5a4.5 4.5 0 0 0 4.5 4.5H14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M6 10.5V21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><circle cx="6" cy="3.6" r="1.9" fill="currentColor"/><circle cx="17" cy="15" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="6" cy="20.4" r="1.9" fill="currentColor" opacity=".45"/></svg>';
export function buyukBildir(t, sure = 4600) {
  let e = $('buyukNot');
  if (!e) { e = document.createElement('div'); e.id = 'buyukNot'; e.setAttribute('role', 'status'); e.setAttribute('aria-live', 'polite'); document.body.appendChild(e); }
  e.innerHTML = '<i class="bn-ikon">' + IKON + '</i><span class="bn-ic"><small>Hikâyen değişti</small><b></b></span>';
  e.querySelector('b').textContent = t;
  e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); document.body.classList.add('buyukta');
  clearTimeout(buyukT); buyukT = setTimeout(() => { e.classList.remove('on'); document.body.classList.remove('buyukta'); }, sure);
}
export function buyukKapat() { clearTimeout(buyukT); const e = $('buyukNot'); if (e) e.classList.remove('on'); document.body.classList.remove('buyukta'); }

// Yüklenme göstergesi: birden çok iş aynı anda yükleniyorsa hepsi bitene kadar görünür.
let yukSayac = 0;
export function yukleme(basla) {
  yukSayac = Math.max(0, yukSayac + (basla ? 1 : -1));
  const e = document.getElementById('yukleniyor'); if (e) e.classList.toggle('on', yukSayac > 0);
}
export function yukleniyorken(p) { yukleme(true); return Promise.resolve(p).finally(() => yukleme(false)); }
