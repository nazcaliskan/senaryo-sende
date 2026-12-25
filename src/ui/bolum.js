import { S, azHareket } from '../engine/state.js';
import { episodesOf, isSeason } from '../engine/episodes.js';
import { status, replayLosesProgress, bolumBasi } from '../engine/sezon.js';
import { flags, guven } from '../engine/progress.js';
import { enOnemliler, ilkAnlati, bolumFarki, ONEM_ESIK } from '../engine/onem.js';
import { startEpisode, otoDurum } from '../engine/dialog.js';
import { bolumOnYukle } from '../scene/stage.js';
import { seslendirmeOnYukle } from '../audio/anlatici.js';
import { fmt } from '../avatar/profil.js';
import { $ } from './dom.js';
import { showMenu } from './menu.js';
import { kapakResmi } from './kapak.js';
import { sesBolumSonu } from '../audio/ses.js';
import { sesliMi, sesliRozet } from '../audio/sesli.js';
import { gorevOzet } from './gorev.js';

// Sezonlu hikâyelerin ekranları: bölüm listesi, sinematik bölüm açılışı, cliffhanger ve bölüm sonu özeti.

const DURUM = { oynandi: 'Oynandı', devam: 'Devam et', siradaki: 'Sıradaki', kilitli: 'Kilitli', yakinda: 'Yakında' };
const saat = ts => new Date(ts).toLocaleString('tr-TR', { weekday: 'long', hour: '2-digit', minute: '2-digit' });
function kilitNotu(st, ep, eps) {
  if (st.acilir) return 'Günde bir bölüm: ' + saat(st.acilir) + ' açılır';
  const once = eps[ep.ei - 1];
  return once ? 'Önce ' + once.no + '. bölümü bitir' : '';
}

// Hikâye ayrıntısının başında geniş sinematik kapak (yüklenemezse gizlenir; dizi adı yine görünür)
function blKapak(w) {
  const kolon = $('bolumler').querySelector('.kolin'); if (!kolon) return;
  let k = kolon.querySelector('.bl-kapak');
  if (!k) { k = document.createElement('div'); k.className = 'bl-kapak'; k.appendChild(document.createElement('img')); kolon.insertBefore(k, $('blAd')); }
  const im = k.querySelector('img'), src = kapakResmi(w, 'genis');
  k.classList.remove('hazir', 'yok'); k.style.setProperty('--c', w.renk || '#f0b54a');
  im.alt = ''; im.decoding = 'async';
  im.onload = () => k.classList.add('hazir'); im.onerror = () => k.classList.add('yok');
  if (im.getAttribute('src') !== src) im.src = src; else if (im.complete && im.naturalWidth) k.classList.add('hazir');
}

export function openBolumler(w) {
  const eps = episodesOf(w), list = $('blList'); list.textContent = '';
  blKapak(w);
  $('blAd').textContent = w.ad; $('blNot').textContent = w.tur + ' · ' + eps.length + ' bölüm';
  let lastS = -1;
  for (const ep of eps) {
    if (w.sezonlar.length > 1 && ep.si !== lastS) { const h = document.createElement('div'); h.className = 'sezon'; h.textContent = ep.sezonAd; list.appendChild(h); lastS = ep.si; }
    const st = status(w, ep.ei), b = document.createElement('button'); b.className = 'bolum ' + st.tip;
    const no = document.createElement('span'); no.className = 'no'; no.textContent = st.tip === 'oynandi' ? '✓' : ep.no;
    const ad = document.createElement('span'); ad.className = 'ad'; ad.textContent = ep.no + '. Bölüm · ' + ep.ad;
    const alt = st.tip === 'oynandi' ? 'Yeniden oyna' : st.tip === 'kilitli' ? kilitNotu(st, ep, eps) : st.tip === 'yakinda' ? 'Yazılıyor' : '';
    if (alt) { const sm = document.createElement('small'); sm.textContent = alt; ad.appendChild(sm); }
    if (sesliMi(w, ep.ei)) ad.appendChild(sesliRozet());
    const dr = document.createElement('span'); dr.className = 'dr'; dr.textContent = DURUM[st.tip];
    b.append(no, ad, dr);
    if (st.tip === 'kilitli' || st.tip === 'yakinda') b.disabled = true;
    else b.addEventListener('click', () => {
      if (st.tip === 'oynandi' && replayLosesProgress(w, ep.ei) && !window.confirm('Bu bölümü yeniden oynarsan sonraki bölümlerdeki ilerlemen silinir. Devam edilsin mi?')) return;
      $('bolumler').classList.remove('on');
      startEpisode(w, ep.ei, st.tip === 'devam' ? 'devam' : 'yeni');
    });
    list.appendChild(b);
  }
  $('menu').classList.remove('on'); $('bolumler').classList.add('on');
}

// ---------------------------------------------------------------- bölüm açılışı

// Kısa açılış kartı: siyah ekranda dizi adı, "Bölüm N", bölüm adı (en çok ~1,2 sn; dokununca geçer).
// Özet alanı (önceki bölümün kararları) doldurulur ama kısa kartta gösterilmez (style.css: .ac-ozet).
// Dönen söz, oyuncu başlatınca (ya da kart iptal edilince) çözülür.
let acilisBitir = null, acilisT = null;
export const ACILIS_SURE = 1000;
// secenek: { sadeceOzet: başlığı gösterme (soğuk açılıştan sonra gelir), onceki: yazarın "Önceki bölümde" satırları }
// Yazarın özeti varsa kart özeti satır satır gösterir ve okunacak kadar kalır (dokununca geçer).
export function showAcilis(w, ep, oncekiKararlar, secenek = {}) {
  acilisKapat();
  const box = $('acilis'), sezonlu = isSeason(w), eps = episodesOf(w), yazar = (secenek.onceki || []).filter(Boolean);
  $('acDizi').textContent = sezonlu ? w.ad : 'Kısa hikâye';
  $('acNo').textContent = sezonlu ? (w.sezonlar.length > 1 ? ep.sezonAd + ' · ' : '') + 'Bölüm ' + ep.no : w.tur;
  $('acAd').textContent = sezonlu ? ep.ad : w.ad;
  $('acSayac').textContent = sezonlu ? ep.no + ' / ' + eps.length : '';
  const sec = enOnemliler(oncekiKararlar || [], 3), list = $('acList'); list.textContent = '';
  box.classList.toggle('ozetli', yazar.length > 0); box.classList.toggle('sadeceOzet', !!secenek.sadeceOzet && yazar.length > 0);
  if (yazar.length) {
    $('acEt').textContent = 'Önceki bölümde…'; $('acEt').style.display = '';
    yazar.slice(0, 4).forEach((t, i) => { const d = document.createElement('div'); d.className = 'k'; d.textContent = t; d.style.setProperty('--d', (0.35 + i * 1.1).toFixed(2) + 's'); list.appendChild(d); });
  } else if (sec.length) {
    $('acEt').textContent = 'Önceki bölümde…'; $('acEt').style.display = '';
    for (const k of sec) { const d = document.createElement('div'); d.className = 'k'; d.textContent = k.t; if (k.not) { const i = document.createElement('i'); i.textContent = k.not; d.appendChild(i); } list.appendChild(d); }
  } else {
    const t = ilkAnlati(ep, flags, guven);
    $('acEt').style.display = 'none';
    if (t) { const q = document.createElement('p'); q.className = 'alinti'; q.textContent = fmt(t); list.appendChild(q); }
  }
  $('acBasla').textContent = sezonlu ? 'Bölümü başlat' : 'Hikâyeyi başlat';
  box.classList.remove('kapan'); box.classList.add('on');
  return new Promise(r => {
    let bitti = false;
    // Kart en çok ACILIS_SURE kadar kalır; dokunmak, Enter ya da boşluk hemen geçer.
    // özetli kart okuma hızıyla kalır (satır başına ~0,5 sn + kelime başına 0,26 sn; en çok 7 sn)
    const sure = yazar.length ? Math.min(7000, ACILIS_SURE + yazar.slice(0, 4).reduce((a, t) => a + 500 + (String(t).match(/[\p{L}\p{N}]+/gu) || []).length * 260, 0)) : ACILIS_SURE;
    const kendiliginden = setTimeout(() => acilisBaslat(), sure);
    acilisBitir = (iptal) => {
      if (bitti) return; bitti = true; acilisBitir = null; clearTimeout(kendiliginden);
      if (iptal) { box.classList.remove('on', 'kapan'); r(); return; }
      box.classList.add('kapan'); r();
      acilisT = setTimeout(() => { box.classList.remove('on', 'kapan'); acilisT = null; }, azHareket() ? 200 : 380);
    };
  });
}
// Kart kapanışı: oyuncu başlatınca yavaşça açılır.
function acilisBaslat() { if (acilisBitir) acilisBitir(false); }
// İptal (menüye dönüş, baştan başlama): kart hemen kalkar, bekleyen geçiş kendini bırakır.
export function acilisKapat() {
  if (acilisBitir) acilisBitir(true);
  clearTimeout(acilisT); acilisT = null; $('acilis').classList.remove('on', 'kapan');
}

function ozet(box, kararlar) {
  box.textContent = '';
  if (!kararlar.length) { const d = document.createElement('div'); d.className = 'k'; d.textContent = 'Bu bölümde karar vermedin.'; box.appendChild(d); return; }
  for (const k of kararlar) { const d = document.createElement('div'); d.className = 'k' + ((+k.o || 0) >= ONEM_ESIK ? ' agir' : ''); d.textContent = k.t; if (k.not) { const i = document.createElement('i'); i.textContent = k.not; d.appendChild(i); } box.appendChild(d); }
}

// ---------------------------------------------------------------- bölüm sonu

// Bölüm sonu özetinde "Büyük kararlar": seçilen seçenek ve "bunu hatırlayacak" cümlesi (son ekranındaki listeyle aynı görünüm).
function buyukOzet(box, list) {
  box.textContent = ''; box.style.display = list.length ? '' : 'none'; if (!list.length) return;
  const sec = document.createElement('section'); sec.className = 'sh';
  const h = document.createElement('h3'); h.textContent = 'Büyük kararlar';
  const p = document.createElement('p'); p.className = 'sh-alt'; p.textContent = 'Bunlar hikâyenin sonunu değiştirecek';
  const ol = document.createElement('ol'); ol.className = 'sh-list';
  list.forEach((k, i) => { const li = document.createElement('li'); li.style.setProperty('--i', i);
    if (k.soru) { const q = document.createElement('span'); q.className = 'sh-soru'; q.textContent = k.soru; li.appendChild(q); }
    const b = document.createElement('b'); b.textContent = k.t; const c = document.createElement('i'); c.textContent = k.buyuk; li.append(b, c); ol.appendChild(li); });
  sec.append(h, p, ol); box.appendChild(sec);
}

// Güven/ilişki göstergesi: ●●●○○ ya da ♥♥♥♡♡
const olcek = (v, tur) => tur === 'guven' ? '●'.repeat(v) + '○'.repeat(5 - v) : '♥'.repeat(v) + '♡'.repeat(5 - v);
const KARAR_EN_COK = 6;

// ---------------------------------------------------------------- sonraki bölüme geçiş (dizi platformu gibi)
// Bölüm sonu ekranında hemen "Sonraki bölüm" düğmesi çıkar (cliffhanger ekranında da): bölüm sonundan sonraki bölüme
// en çok bir dokunuş (özete bakan oyuncu için iki). Otomatik akış açıksa düğmede geri sayım işler (SAYAC_SN) ve süre
// dolunca sonraki bölüm kendiliğinden başlar; ekrana dokunmak, kaydırmak ya da bir tuş sayacı durdurur.
export const SAYAC_SN = 10;
let sayacT = null, sayacBitis = 0, sayacDugme = null;
function sayacDur() {
  clearInterval(sayacT); sayacT = null;
  if (sayacDugme) { sayacDugme.classList.remove('sayiyor'); sayacDugme.style.removeProperty('--k'); const s = sayacDugme.querySelector('.bs-sayac'); if (s) s.textContent = ''; }
  sayacDugme = null;
}
function sayacBaslat(btn, gecikme, git) {
  sayacDur(); if (!btn || btn.disabled) return;
  sayacDugme = btn; const bas = performance.now() + gecikme; sayacBitis = bas + SAYAC_SN * 1000;
  let sp = btn.querySelector('.bs-sayac'); if (!sp) { sp = document.createElement('i'); sp.className = 'bs-sayac'; sp.setAttribute('aria-hidden', 'true'); btn.appendChild(sp); }
  const tik = () => {
    const t = performance.now(); if (t < bas) return;
    if (!$('bolumSonu').classList.contains('on') || document.hidden) { if (document.hidden) sayacBitis += 250; else { sayacDur(); return; } }
    btn.classList.add('sayiyor');
    const kalan = Math.max(0, sayacBitis - t);
    btn.style.setProperty('--k', (1 - kalan / (SAYAC_SN * 1000)).toFixed(3)); sp.textContent = Math.ceil(kalan / 1000);
    if (kalan <= 0) { sayacDur(); git(); }
  };
  sayacT = setInterval(tik, 250);
}
export const sayacDurumu = () => ({ acik: !!sayacT, kalan: sayacT ? Math.max(0, (sayacBitis - performance.now()) / 1000) : 0 });

// `son: true` düğümünün satırları bitince: önce "gelecek bölümde" (cliffhanger), sonra bölüm özeti.
export function showBolumSonu() {
  const w = S.world, ep = S.ep, n = S.node, box = $('bolumSonu');
  if (!w || !ep || !n || box.classList.contains('on')) return;
  const gel = n.gelecek ? fmt(n.gelecek) : '';
  box.classList.remove('ozetli'); box.classList.add('on'); sesBolumSonu();
  const git = ozetDoldur(w, ep);
  const oto = otoDurum().acik;
  box.classList.toggle('ileri', !!git);
  if (!gel) { box.classList.add('ozetli'); if (git && oto) sayacBaslat($('bsSonraki'), 1500, git); return; }
  if (git && oto) sayacBaslat($('bsIleri'), 2200, git);
  // "Gelecek bölümde: ..." öneki küçük etiket olur; metin kelime kelime belirir.
  const m = gel.match(/^\s*(Gelecek bölümde|Sonraki bölümde)\s*[:：]\s*/i);
  $('bsSon').textContent = ep.no + '. Bölümün sonu';
  $('bsGelEt').textContent = m ? m[1] : 'Gelecek bölümde';
  const metin = m ? gel.slice(m[0].length) : gel, g = $('bsGelecek'); g.textContent = '';
  metin.split(/(\s+)/).forEach((p, i) => { if (!p) return; if (/^\s+$/.test(p)) { g.appendChild(document.createTextNode(p)); return; }
    const sp = document.createElement('span'); sp.textContent = p; sp.style.setProperty('--d', (0.9 + i * 0.035).toFixed(3) + 's'); g.appendChild(sp); });
  g.setAttribute('aria-label', metin);
}

function ozetDoldur(w, ep) {
  const eps = episodesOf(w), next = eps[ep.ei + 1];
  $('bsEtiket').textContent = ep.no + '. Bölüm bitti'; $('bsAd').textContent = ep.ad;
  // Büyük kararlar (buyuk; engine/karar.js) ayrı bir listede, cümleleriyle; ötekiler: en etkili altısı, oynandığı sırayla.
  const tum = S.k || [], buyuk = tum.filter(x => x && typeof x.buyuk === 'string' && x.buyuk);
  buyukOzet($('bsBuyuk'), buyuk);
  const k = buyuk.length ? tum.filter(x => !buyuk.includes(x)) : tum, sec = k.length > KARAR_EN_COK ? enOnemliler(k, KARAR_EN_COK) : k;
  if (buyuk.length && !k.length) { $('bsList').textContent = ''; $('bsList').previousElementSibling.style.display = 'none'; }
  else { const h = $('bsList').previousElementSibling; h.style.display = ''; h.textContent = buyuk.length ? 'Diğer kararlar' : 'Verdiğin kararlar'; ozet($('bsList'), sec); }
  if (k.length > sec.length) { const d = document.createElement('div'); d.className = 'k daha'; d.textContent = 've ' + (k.length - sec.length) + ' küçük karar daha'; $('bsList').appendChild(d); }
  // Değişen göstergeler ve yeni deliller
  const fark = bolumFarki(w, bolumBasi(w, ep.ei), flags, guven);
  const il = $('bsIliski'); il.textContent = ''; il.style.display = fark.iliski.length ? '' : 'none';
  if (fark.iliski.length) { const h = document.createElement('h3'); h.textContent = 'Değişen ilişkiler'; il.appendChild(h);
    for (const r of fark.iliski) { const row = document.createElement('div'), up = r.simdi > r.once; row.className = 'gosterge ' + (up ? 'art' : 'azal');
      const b = document.createElement('b'); b.textContent = r.ad;
      const sc = document.createElement('span'); sc.className = 'olcek ' + (r.tur === 'guven' ? 'guven' : 'kalp'); sc.textContent = olcek(r.simdi, r.tur);
      const ok = document.createElement('small'); ok.textContent = (up ? '▲ +' : '▼ −') + Math.abs(r.simdi - r.once);
      ok.setAttribute('aria-label', up ? 'arttı' : 'azaldı'); row.append(b, sc, ok); il.appendChild(row); } }
  gorevOzet($('bsGorev'), ep, flags);
  const dl = $('bsDelil'); dl.textContent = ''; dl.style.display = fark.deliller.length ? '' : 'none';
  if (fark.deliller.length) { const h = document.createElement('h3'); h.textContent = 'Bulunan deliller'; dl.appendChild(h);
    const c = document.createElement('div'); c.className = 'cipler'; for (const d of fark.deliller) { const s = document.createElement('span'); s.textContent = d.ad; c.appendChild(s); } dl.appendChild(c); }
  // Sonraki bölüm ve günlük kilit
  const btn = $('bsSonraki'), st = next ? status(w, next.ei) : { tip: 'yakinda' }, kilit = $('bsKilit');
  btn.disabled = !(st.tip === 'siradaki' || st.tip === 'devam');
  btn.textContent = btn.disabled ? (st.acilir ? 'Kilitli' : next ? 'Sonraki bölüm yakında' : 'Sezon bitti') : 'Sonraki bölüm ▸';
  kilit.textContent = st.acilir ? 'Günde bir bölüm açık: ' + next.no + '. Bölüm ' + saat(st.acilir) + ' açılır.' : '';
  kilit.style.display = st.acilir ? '' : 'none';
  if (btn.disabled) { btn.onclick = null; $('bsIleri').onclick = null; return null; }
  const git = () => { sayacDur(); startEpisode(w, next.ei, 'yeni'); };
  btn.onclick = e => { if (e) e.stopPropagation(); git(); };
  const ib = $('bsIleri'); ib.querySelector('b').textContent = next.no + '. Bölüm · ' + next.ad;
  ib.onclick = e => { e.stopPropagation(); git(); };
  // sıradaki bölümün ilk mekânı, karakterleri ve ilk satırının sesi şimdiden indirilsin (geçişte bekleme olmasın)
  try { bolumOnYukle(w, next); const st0 = next.nodes && next.nodes[next.start]; const l = st0 && (st0.lines || []).find(x => Array.isArray(x) && !x[2]); if (l) seslendirmeOnYukle(w, l, true); } catch (e) { /* yok say */ }
  return git;
}

export function initBolum() {
  $('blKapat').addEventListener('click', () => { $('bolumler').classList.remove('on'); showMenu(); });
  $('bsMenu').addEventListener('click', () => { sayacDur(); showMenu(); });
  // bölüm sonu ekranında herhangi bir etkileşim (dokunma, kaydırma, tuş) geri sayımı durdurur
  for (const ev of ['pointerdown', 'wheel', 'touchmove', 'keydown']) $('bolumSonu').addEventListener(ev, e => { if (sayacT && !(e.target && e.target.closest && e.target.closest('.sayiyor'))) sayacDur(); }, { passive: true });
  window.addEventListener('keydown', () => { if (sayacT) sayacDur(); }, true);
  for (const id of ['bolumler', 'bolumSonu', 'acilis']) $(id).addEventListener('click', e => e.stopPropagation());
  // Açılış kartı: düğmeye ya da karta dokunmak, Enter/boşluk bölümü başlatır.
  $('acilis').addEventListener('click', acilisBaslat);
  // Bölüm sonu: cliffhanger ekranına dokunmak özete geçer.
  const ozeteGec = () => { const b = $('bolumSonu'); if (b.classList.contains('on')) { sayacDur(); b.classList.add('ozetli'); } };
  $('bsCliff').addEventListener('click', ozeteGec);
  window.addEventListener('keydown', e => {
    if (e.code !== 'Space' && e.code !== 'Enter') return;
    if ($('acilis').classList.contains('on') && !$('acilis').classList.contains('kapan')) { e.preventDefault(); acilisBaslat(); }
    else if ($('bolumSonu').classList.contains('on') && !$('bolumSonu').classList.contains('ozetli')) { e.preventDefault(); ozeteGec(); }
  });
}
