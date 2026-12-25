// Mini oyun ekranları (kurallar: src/engine/oyun.js). Hepsi dokunmatik ve klavyeyle oynanır, her birinde "Geç" vardır;
// oyun bitince kısa bir sonuç kartı çıkar ve kendiliğinden (ya da "Devam"la) hikâyeye dönülür.
// Ekrandaki dokunuşlar hikâyeyi ilerletmez (olaylar #play'e ulaşmaz).
// Takılma bekçisi (test/yardim/oynat.js) `[data-bot]` düğmelerinden görünen ilkine dokunur.
import './oyun.css';
import { azHareket } from '../engine/state.js';
import { noktaYeri, noktaEkranYuzde, plakadanEkrana } from '../engine/plaka_yerleri.js';
import { TUR_ADI, VARSAYILAN_METIN, araBaslat, araDokun, araGerek, sohbetSonucu, yaziyorSure, sonucSuresi, kanitEsyalari, siraKaristir, siraBaslat, siraDokun, siraTamam } from '../engine/oyun.js';

let kok = null, aktif = null, araSayac = 0, sonucGit = null;
const zamanlar = new Set();
const sonra = (ms, f) => { const t = setTimeout(() => { zamanlar.delete(t); f(); }, ms); zamanlar.add(t); return t; };
const temizle = () => { for (const t of zamanlar) clearTimeout(t); zamanlar.clear(); };
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
const dugme = (cls, txt, bot) => { const b = el('button', cls, txt); b.type = 'button'; if (bot) b.dataset.bot = '1'; return b; };
const hx = c => '#' + (typeof c === 'number' ? c.toString(16).padStart(6, '0') : String(c || '888').replace('#', ''));

function kur() {
  if (kok || typeof document === 'undefined') return kok;
  kok = el('div'); kok.id = 'oyun'; kok.setAttribute('role', 'dialog'); kok.setAttribute('aria-modal', 'false');
  for (const ev of ['click', 'pointerdown', 'touchend', 'touchstart']) kok.addEventListener(ev, e => e.stopPropagation());
  // sonuç kartı açıkken ekranın herhangi bir yerine dokunmak hikâyeye döner (dokunuş boşa gitmez)
  kok.addEventListener('click', () => { if (sonucGit) sonucGit(); });
  document.body.appendChild(kok);
  window.addEventListener('keydown', e => {
    if (!aktif) return;
    if (e.code === 'Escape') { e.preventDefault(); aktif.gec(); }
    // boşluk/Enter: hikâyeyi ilerletmesin (odaktaki düğme kendi tıklamasını alır)
    if ((e.code === 'Space' || e.code === 'Enter') && !(document.activeElement && kok.contains(document.activeElement))) e.stopImmediatePropagation();
  }, true);
  return kok;
}

export const oyunAcik = () => !!aktif;
export function oyunKapat() {
  temizle(); aktif = null; sonucGit = null;
  if (typeof document !== 'undefined') document.body.classList.remove('ara-acik');
  if (kok) { kok.className = ''; kok.textContent = ''; }
}

// n: düğüm; ctx: { cast, world, cond, fmt, bitti(sonuc) }
export function oyunGoster(n, ctx) {
  if (!kur()) { ctx.bitti('gec'); return; }
  oyunKapat();
  const o = n.oyun, fmt = ctx.fmt || (t => t);
  let bitti = false;
  const kapan = sonuc => {
    if (bitti) return; bitti = true;
    const metin = (o.sonucMetni && o.sonucMetni[sonuc]) || VARSAYILAN_METIN[sonuc] || '';
    temizle(); kok.classList.add('bitti');
    const kart = el('div', 'oy-sonuc ' + sonuc); kart.setAttribute('role', 'status');
    kart.append(el('b', '', sonuc === 'gec' ? 'Geçildi' : sonuc === 'tamam' || sonuc === 'dogru' || sonuc === 'iyi' ? 'Tamam!' : sonuc === 'kotu' || sonuc === 'yanlis' || sonuc === 'eksik' ? 'Hmm…' : 'Peki'), el('span', '', fmt(metin)));
    const d = dugme('oy-devam', 'Devam', true); kart.appendChild(d);
    kok.appendChild(kart);
    let gitti = false; const git = () => { if (gitti) return; gitti = true; const no = aktif; oyunKapat(); if (no) ctx.bitti(sonuc); };
    d.addEventListener('click', git); try { d.focus({ preventScroll: true }); } catch (e) { /* yok */ }
    // kart okunacak kadar kalır (kısa metin kısa sürer), dokununca hemen geçer; kartı açan dokunuş onu kapatmasın
    sonra(250, () => { sonucGit = git; });
    sonra(sonuc === 'gec' ? 600 : sonucSuresi(fmt(metin)), git);
  };
  aktif = { gec: () => kapan('gec'), n };
  kok.className = 'on tur-' + o.tur;
  kok.setAttribute('aria-label', TUR_ADI[o.tur] + ': ' + fmt(o.soru || ''));
  // Üst şerit: tür etiketi, soru, ilerleme; sağda İpucu ve Geç
  const ust = el('div', 'oy-ust'), sol = el('div', 'oy-baslik');
  const et = el('span', 'oy-et', TUR_ADI[o.tur]), ilerle = el('span', 'oy-ilerle', '');
  et.appendChild(ilerle);
  sol.append(et, el('b', '', fmt(o.soru || varsayilanSoru(o, ctx))));
  const sag = el('div', 'oy-sag');
  if (n.ipucu) { const ib = dugme('oy-ipucu', 'İpucu'); ib.addEventListener('click', () => { ib.replaceWith(el('span', 'oy-ipucuT', fmt(n.ipucu))); }); sag.appendChild(ib); }
  const gb = dugme('oy-gec', 'Geç'); gb.setAttribute('aria-label', 'Bu oyunu geç'); gb.addEventListener('click', () => kapan('gec')); sag.appendChild(gb);
  ust.append(sol, sag); kok.appendChild(ust);
  const govde = el('div', 'oy-govde'); kok.appendChild(govde);
  const T = { ara: araKur, sohbet: sohbetKur, kanit: kanitKur, sira: siraKur }[o.tur];
  try { T(o, govde, ilerle, kapan, ctx, n); } catch (e) { console.warn('Mini oyun:', e); kapan('gec'); }
}

function varsayilanSoru(o, ctx) {
  if (o.tur === 'ara') return 'Etrafa bak. Bir şeyler olmalı.';
  if (o.tur === 'sohbet') return 'Telefon titriyor.';
  if (o.tur === 'kanit') return o.kim && ctx.cast[o.kim] ? ctx.cast[o.kim].ad + '’a ne gösteriyorsun?' : 'Ne gösteriyorsun?';
  return 'Hangi sırayla oldu?';
}

// ---------------------------------------------------------------- ara
// Noktalar mekân plakasındaki gerçek eşyalara oturur (src/engine/plaka_yerleri.js): plakanın ekrandaki o anki
// dikdörtgeni (Ken Burns kaymasıyla, telefonda dikey, masaüstünde yatay plaka) her karede okunur. Noktalar küçük,
// sessiz parıltılardır; parmak ya da fare yaklaşınca büyür, adı yalnızca bakıldıktan sonra görünür. Karakterler
// arama boyunca sahneden çekilir (oyun.css: body.ara-acik).
function plakaDikdortgeni() {
  const L = document.querySelectorAll('#foto .fplaka:not(.giden) img');
  const im = L[L.length - 1]; if (!im || !im.naturalWidth) return null;
  const r = im.getBoundingClientRect(); if (r.width < 50 || r.height < 50) return null;
  return { r, yon: im.naturalWidth >= im.naturalHeight ? 'y' : 'd' };
}
function araKur(o, govde, ilerle, kapan, ctx, n) {
  const st = araBaslat(o), gerek = araGerek(o), fmt = ctx.fmt || (t => t), set = (n && n.set) || ctx.set || '';
  const alan = el('div', 'oy-alan'), bilgi = el('div', 'oy-bilgi'); bilgi.setAttribute('aria-live', 'polite');
  const yaz = () => { ilerle.textContent = ' · ' + st.bulunan.size + '/' + gerek + ' bulundu · ' + 'bakış hakkı ' + st.hak; };
  yaz();
  const no = ++araSayac; document.body.classList.add('ara-acik');
  let kartT = null;
  const noktalar = (o.noktalar || []).map((p, i) => {
    const b = dugme('oy-nokta', '', true); b.style.setProperty('--i', i);
    const halka = el('i', 'oy-halka'); halka.setAttribute('aria-hidden', 'true');
    const etiket = el('span', 'oy-ad', fmt(p.ad));
    b.append(halka, etiket); b.setAttribute('aria-label', 'Bak: ' + fmt(p.ad));
    b.addEventListener('click', () => {
      const r = araDokun(st, o, i); if (r.tip === 'zaten' || r.tip === 'bitti') return;
      b.disabled = true; delete b.dataset.bot; b.classList.add(r.tip === 'bulundu' ? 'buldu' : 'bos');
      bilgi.textContent = ''; const k = el('div', 'oy-kart ' + r.tip);
      k.append(el('b', '', (r.tip === 'bulundu' ? 'Buldun: ' : '') + fmt(p.ad)), el('span', '', fmt(p.t))); bilgi.appendChild(k);
      // kart bir süre sonra (ya da dokununca) söner: altındaki noktalar yerine döner
      clearTimeout(kartT); kartT = sonra(Math.max(4500, String(p.t || '').length * 70), () => { if (k.isConnected) k.remove(); });
      k.addEventListener('click', () => k.remove());
      yaz();
      if (r.bitti) { for (const x of alan.querySelectorAll('.oy-nokta')) { x.disabled = true; delete x.dataset.bot; } sonra(azHareket() ? 700 : 1000, () => kapan(r.bitti)); }
    });
    alan.appendChild(b);
    return { b, p, yer: noktaYeri(set, p), yuzde: noktaEkranYuzde(set, p), x: -1, y: -1 };
  });
  govde.append(alan, bilgi);
  // Yerleşim: plaka varsa eşyanın plakadaki yeri, yoksa ekran yüzdesi. Kenar payı: dokunma hedefi (64px) ekranda kalsın;
  // üstte soru şeridi, altta bulunan eşyanın kartı (açıkken) noktaları örtmesin.
  const yerlestir = () => {
    if (!alan.isConnected) return false;
    const a = alan.getBoundingClientRect(); if (!a.width) return true;
    const pl = plakaDikdortgeni(), pay = 34, kart = bilgi.getBoundingClientRect(), ust = kok.querySelector('.oy-ust');
    const ustSinir = Math.max(a.top, 0, ust ? ust.getBoundingClientRect().bottom : 0) + 18;
    const altSinir = Math.min(innerHeight, a.bottom, bilgi.childElementCount && kart.height ? kart.top - 8 : a.bottom) - pay;
    const sinir = { sol: Math.max(a.left, 0) + pay + 6, sag: Math.min(a.right, innerWidth) - pay - 6, ust: ustSinir, alt: Math.max(ustSinir, altSinir) };
    for (const q of noktalar) {
      let x, y;
      if (pl && q.yer) ({ x, y } = plakadanEkrana(q.yer, pl.yon, pl.r, sinir));
      else { x = Math.max(sinir.sol, Math.min(sinir.sag, a.left + q.yuzde[0] / 100 * a.width)); y = Math.max(sinir.ust, Math.min(sinir.alt, a.top + q.yuzde[1] / 100 * a.height)); }
      x -= a.left; y -= a.top;
      if (Math.abs(x - q.x) > 0.4 || Math.abs(y - q.y) > 0.4) {
        q.x = x; q.y = y; q.b.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`;
        q.b.classList.toggle('k-sol', x + a.left < 96); q.b.classList.toggle('k-sag', x + a.left > innerWidth - 96);
      }
    }
    return true;
  };
  // Yaklaşma: parmak/fare noktaya yaklaştıkça parıltı büyür (--yak 0..1)
  let imlec = null;
  const yakinlik = () => {
    for (const q of noktalar) {
      let v = 0;
      if (imlec) { const r = q.b.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - imlec[0], r.top + r.height / 2 - imlec[1]); v = Math.max(0, Math.min(1, 1 - (d - 24) / 110)); }
      q.b.style.setProperty('--yak', v.toFixed(2));
    }
  };
  const hareket = e => { const t = e.touches ? e.touches[0] : e; if (t) { imlec = [t.clientX, t.clientY]; yakinlik(); } };
  const birak = () => { imlec = null; yakinlik(); };
  window.addEventListener('pointermove', hareket, { passive: true }); window.addEventListener('touchmove', hareket, { passive: true });
  window.addEventListener('pointerleave', birak); window.addEventListener('touchend', birak);
  let kare = 0;
  const dongu = () => {
    if (!yerlestir() || !kok.classList.contains('tur-ara')) {
      if (no === araSayac) document.body.classList.remove('ara-acik');
      window.removeEventListener('pointermove', hareket); window.removeEventListener('touchmove', hareket);
      window.removeEventListener('pointerleave', birak); window.removeEventListener('touchend', birak);
      return;
    }
    kare = requestAnimationFrame(dongu);
  };
  // Kısa ekranda (yatay telefon) soru şeridi birkaç saniye sonra tek satıra iner: plakanın üst yarısı açılsın.
  // Şeride dokununca soru yeniden görünür.
  const ustEl = kok.querySelector('.oy-ust');
  const kucult = () => { if (innerHeight < 560 && kok.classList.contains('tur-ara')) kok.classList.add('kucuk'); };
  if (ustEl) ustEl.addEventListener('click', e => { if (e.target.closest('button')) return; kok.classList.remove('kucuk'); sonra(4000, kucult); });
  sonra(3200, kucult);
  yerlestir(); kare = requestAnimationFrame(dongu); void kare;
}

// ---------------------------------------------------------------- sohbet
function sohbetKur(o, govde, ilerle, kapan, ctx) {
  const fmt = ctx.fmt || (t => t), cast = ctx.cast || {}, kim = cast[o.kim] || { ad: o.baslik || o.kim, renk: 0x888888 };
  const tel = el('div', 'oy-tel'), bas = el('div', 'oy-tel-ust'), av = el('span', 'oy-av', (o.baslik || kim.ad || '?').slice(0, 1));
  av.style.background = hx(kim.renk);
  const ad = el('span', 'oy-tel-ad'); ad.append(el('b', '', o.baslik || kim.ad), el('small', '', 'çevrimiçi'));
  bas.append(av, ad);
  const akis = el('div', 'oy-akis'); akis.setAttribute('aria-live', 'polite');
  const alt = el('div', 'oy-cevaplar'); alt.setAttribute('role', 'group'); alt.setAttribute('aria-label', 'Cevap seç');
  tel.append(bas, akis, alt); govde.appendChild(tel);
  const durum = ad.querySelector('small');
  const kuyruk = (o.akis || []).slice(), secilen = [];
  let tur = 0; const turSayi = kuyruk.filter(x => x && x.secenek).length;   // cevap turu sayısı
  const yaz = () => { ilerle.textContent = turSayi > 1 ? ' · ' + Math.min(tur + 1, turSayi) + '/' + turSayi : ''; };
  yaz();
  const asagi = () => { akis.scrollTop = akis.scrollHeight; };
  const balon = (k, t) => {
    const ben = k === 'ben', b = el('div', 'oy-balon' + (ben ? ' ben' : ''));
    if (!ben && o.grup && cast[k]) { const n = el('b', '', cast[k].ad); n.style.color = hx(cast[k].renk); b.appendChild(n); }
    b.appendChild(el('span', '', fmt(t)));
    const s = el('small', '', ben ? 'görüldü' : ''); if (ben) b.appendChild(s);
    akis.appendChild(b); asagi();
  };
  let hizli = false, bekleyen = null;
  // Dokunmak yazmayı hızlandırır (bekleyen mesaj hemen düşer)
  akis.addEventListener('click', () => { hizli = true; if (bekleyen) { const f = bekleyen; bekleyen = null; f(); } });
  const sirada = () => {
    if (!kok || !aktif) return;
    const x = kuyruk.shift();
    if (x === undefined) { durum.textContent = 'çevrimiçi'; sonra(700, () => kapan(sohbetSonucu(secilen))); return; }
    if (Array.isArray(x)) {
      if (x[2] && ctx.cond && !ctx.cond(x[2])) { sirada(); return; }   // koşullu mesaj (3. öğe)
      if (x[0] === 'ben') { balon('ben', x[1]); sonra(260, sirada); return; }
      const nokta = el('div', 'oy-yaziyor'); nokta.innerHTML = '<i></i><i></i><i></i>'; nokta.setAttribute('aria-label', 'yazıyor');
      akis.appendChild(nokta); asagi(); durum.textContent = (o.grup && cast[x[0]] ? cast[x[0]].ad + ' ' : '') + 'yazıyor…';
      const dus = () => { nokta.remove(); balon(x[0], x[1]); durum.textContent = 'çevrimiçi'; sonra(hizli ? 120 : 380, sirada); };
      bekleyen = dus; sonra(hizli || azHareket() ? 240 : yaziyorSure(x[1]), () => { if (bekleyen === dus) { bekleyen = null; dus(); } });
      return;
    }
    // cevap turu
    alt.textContent = ''; alt.classList.add('on');
    let secenek = x.secenek.filter(s => !s.if || !ctx.cond || ctx.cond(s.if)); if (!secenek.length) secenek = x.secenek.slice(0, 1);
    secenek.forEach((s, i) => {
      const b = dugme('oy-cevap', fmt(s.t), true); b.style.setProperty('--i', i);
      b.addEventListener('click', () => {
        if (!alt.classList.contains('on')) return; alt.classList.remove('on'); alt.textContent = '';
        secilen.push(s); tur++; yaz(); hizli = false;
        balon('ben', s.t); if (s.cevap) kuyruk.unshift(...s.cevap);
        sonra(420, sirada);
      });
      alt.appendChild(b);
    });
    sonra(50, asagi);
  };
  sonra(320, sirada);
}

// ---------------------------------------------------------------- kanıt
function kanitKur(o, govde, ilerle, kapan, ctx) {
  const fmt = ctx.fmt || (t => t), E = kanitEsyalari(o, ctx.world, ctx.cond);
  if (!E.length) { sonra(10, () => kapan('gec')); return; }
  ilerle.textContent = ' · ' + E.length + ' eşya';
  const izgara = el('div', 'oy-esyalar'), alt = el('div', 'oy-bilgi');
  let secili = null;
  const goster = dugme('oy-goster', 'Göster', true); goster.disabled = true;
  E.forEach((e, i) => {
    const b = dugme('oy-esya', '', true); b.style.setProperty('--i', i);
    b.append(el('b', '', fmt(e.ad)), el('span', '', fmt(e.t)));
    b.addEventListener('click', () => {
      // seçimden sonra bekçinin sıradaki hedefi Göster olsun (eşyalar yine seçilebilir)
      for (const x of izgara.children) { x.classList.remove('secili'); delete x.dataset.bot; }
      b.classList.add('secili'); secili = e; goster.disabled = false; goster.textContent = 'Göster: ' + fmt(e.ad);
      try { goster.focus({ preventScroll: true }); } catch (x) { /* yok */ }
    });
    izgara.appendChild(b);
  });
  goster.addEventListener('click', () => {
    if (!secili) return; goster.disabled = true; for (const x of izgara.children) { x.disabled = true; delete x.dataset.bot; } delete goster.dataset.bot;
    if (secili.tepki) { alt.textContent = ''; const k = el('div', 'oy-kart ' + (secili.sonuc === 'dogru' ? 'bulundu' : 'bos')); k.append(el('span', '', fmt(secili.tepki))); alt.appendChild(k); }
    sonra(secili.tepki ? (azHareket() ? 1100 : 1500) : 250, () => kapan(secili.sonuc));
  });
  // bekçi önce eşyaya, sonra Göster'e dokunur: Göster listede eşyalardan sonra
  govde.append(izgara, goster, alt);
}

// ---------------------------------------------------------------- sıra
function siraKur(o, govde, ilerle, kapan, ctx, n) {
  const fmt = ctx.fmt || (t => t), K = o.kartlar || [], st = siraBaslat(o), dizi = siraKaristir(K, n && n.oyun ? o.soru || '' : '');
  const yaz = () => { ilerle.textContent = ' · ' + st.dizilen.length + '/' + K.length + (st.hata ? ' · ' + st.hata + '/' + st.sinir + ' hata' : ''); };
  yaz();
  const liste = el('div', 'oy-kartlar'), bilgi = el('div', 'oy-bilgi'); bilgi.setAttribute('aria-live', 'polite');
  bilgi.textContent = 'İlk olandan başlayarak dokun.';
  dizi.forEach((k, i) => {
    const b = dugme('oy-sira', '', true); b.style.setProperty('--i', i);
    const no = el('i', 'oy-no', ''); b.append(no, el('span', '', fmt(K[k])));
    b.addEventListener('click', () => {
      const r = siraDokun(st, k); if (r.zaten) return;
      if (r.dogru) { b.classList.add('dizildi'); b.disabled = true; delete b.dataset.bot; no.textContent = st.dizilen.length; bilgi.textContent = st.dizilen.length < K.length ? 'Güzel. Sonra ne oldu?' : 'Hepsi yerinde.'; }
      else { b.classList.remove('salla'); void b.offsetWidth; b.classList.add('salla'); bilgi.textContent = r.bitti ? 'Karıştı. Kafan bugün başka yerde.' : 'Bu daha sonra oldu. Bir daha düşün.'; }
      yaz();
      if (siraTamam(st, K.length) || r.bitti) {
        for (const x of liste.children) { x.disabled = true; delete x.dataset.bot; }
        // yanlış bitince doğru sıra bir an gösterilir
        if (r.bitti) [...liste.children].forEach((x, j) => { x.querySelector('.oy-no').textContent = dizi[j] + 1; x.classList.add('goster'); });
        sonra(azHareket() ? 700 : 1000, () => kapan(r.bitti ? 'yanlis' : 'dogru'));
      }
    });
    liste.appendChild(b);
  });
  govde.append(liste, bilgi);
}
