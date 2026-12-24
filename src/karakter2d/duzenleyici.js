// 2D avatar düzenleyici ("Başrol kim?"): büyük önizleme her zaman görünür, kategoriler, renk seçiciler, rastgele.
import { WORLDS } from '../stories/index.js';
import { realEnds, endNode } from '../engine/progress.js';
import { S } from '../engine/state.js';
import { profil, saveProfil } from '../avatar/profil.js';
import { buildMe, oyuncuIfade, avatarYakin } from '../scene/stage.js';
import { k2Aktif } from './ayar2d.js';
import { PARCA3D, PARCA3D_AD, KIY_ESKI } from '../insan/kiyafet3d.js';
import { fotoAktif } from '../scene/fotograf/ayar.js';
import { kisiBildirim } from '../scene/fotograf/bildirim.js';
import { els, $ } from '../ui/dom.js';
import { showMenu } from '../ui/menu.js';
import { karakterSVG, VUCUTLAR, ACILAR } from './ciz.js';
import { oyuncu2d, FAR_RENK, ALT_RENK, IC_RENK, KRAVAT_RENK } from './profil2d.js';
import { YUZ_BICIM, GOZ_BICIM, BURUN_BICIM, DUDAK_BICIM, KAS_BICIM, CENE_BICIM } from './yuz.js';
import { SAC_KADIN, SAC_ERKEK } from './sac.js';
import { KIYAFETLER, DURUSLAR } from './govde.js';
import { GOZLUKLER, KUPELER, SAPKALAR } from './aksesuar.js';
import { IFADELER } from './ifade.js';
import { TENLER, SAC_RENK, GOZ_RENK, KIYAFET_RENK, RUJ_RENK } from './renk.js';
import { tohum } from './temel.js';
import { AVATARLAR } from '../insan/katalog3d.js';
import { gorunum3d } from '../insan/esle3d.js';

const pf = { o: $('profil'), tabs: $('pTabs'), body: $('pBody'), ok: $('pOk') };
const on = $('k2onizle');
let tabI = 0, ifade = 'gulumse', yakin = false;
const P = () => profil.k2;
const liste = o => Object.entries(o).map(([k, v]) => [k, typeof v === 'string' ? v : v.ad]);
// Hikâye sonlarından kazanılan şapkalar (eski aksesuarlar): yalnızca kazanılınca açılır
const KILITLI = new Set(['kaptan', 'polis', 'tac', 'fotr']);
const kazanilan = () => { const s = new Set(); for (const w of WORLDS) for (const key of realEnds(w)) { const od = endNode(w, key).odul; if (od && od.aks) s.add(od.aks); } return s; };

// Önizleme: 2D'de SVG çizimi; 3D'de sahnedeki 3D avatar (aynı parametrelerden, ekranın panelle örtülmeyen kısmında)
function ciz() {
  if (!k2Aktif()) { buildMe(); oyuncuIfade(ifade); avatarYakin(yakin); return; }
  const svg = karakterSVG(P(), { ifade, kadraj: yakin ? 'portre' : 'onizle' });
  on.innerHTML = svg;
}
// Her seçim hemen kaydedilir (düzenleyici "Sahneye çık" dışında bir yolla kapansa da görünüm kaybolmaz);
// menüdeki ve hikâyedeki avatar aynı nesneyi (profil.k2) çizer, görünür olunca değişikliği algılar.
let kayitT = null;
function kaydet() { clearTimeout(kayitT); kayitT = setTimeout(saveProfil, 250); }
function degis(k, v) { if (v === undefined) delete P()[k]; else P()[k] = v; if (k === 'cins' || k === 'yas') delete P().av3; if (k === 'cins') { delete P().kiy3; delete P().ustK; delete P().altK; } if (k === 'cins') { const l = v === 'k' ? SAC_KADIN : SAC_ERKEK; if (!l[P().sac]) P().sac = v === 'k' ? 'uzun' : 'kisa'; if (v === 'k') P().sakal = null; } ciz(); drawTab(); kaydet(); }

function field(t) { const l = document.createElement('label'); l.textContent = t; pf.body.appendChild(l); }
function chips(label, list, key, kilit) {
  field(label); const box = document.createElement('div'); box.className = 'chips';
  for (const [v, t, img] of list) {
    const b = document.createElement('button'); b.textContent = t; if (P()[key] === v) b.className = 'sel';
    if (img) {   // küçük örnek görüntülü seçenek (kıyafet parçaları)
      b.classList.add('resimli'); b.textContent = '';
      const im = document.createElement('img'); im.src = img; im.alt = ''; im.loading = 'lazy'; im.width = 48; im.height = 60;
      const sp = document.createElement('span'); sp.textContent = t; b.append(im, sp);
    }
    if (kilit && kilit(v)) { b.disabled = true; b.textContent = t + ' (kilitli)'; }
    b.addEventListener('click', () => degis(key, v)); box.appendChild(b);
  }
  pf.body.appendChild(box);
}
// Renk örnekleri + serbest renk seçici
function renk(label, list, key, bos) {
  field(label); const box = document.createElement('div'); box.className = 'k2renk';
  for (const c of list) {
    const b = document.createElement('button'); b.setAttribute('aria-label', label + (c ? ' ' + c : ' yok'));
    b.style.background = c || 'repeating-linear-gradient(45deg,#555 0 4px,#333 4px 8px)';
    if ((P()[key] || null) === c) b.className = 'sel';
    b.addEventListener('click', () => degis(key, c)); box.appendChild(b);
  }
  if (!bos || P()[key]) {
    const i = document.createElement('input'); i.type = 'color'; i.value = P()[key] || '#888888'; i.setAttribute('aria-label', label + ' (serbest renk)');
    i.addEventListener('input', () => { P()[key] = i.value; ciz(); }); i.addEventListener('change', () => { drawTab(); kaydet(); }); box.appendChild(i);
  }
  pf.body.appendChild(box);
}
function kaydirici(label, key, min, max, step) {
  field(label); const i = document.createElement('input'); i.type = 'range'; i.min = min; i.max = max; i.step = step; i.value = P()[key] || 0; i.className = 'kaydir';
  i.addEventListener('input', () => { P()[key] = +i.value; ciz(); }); i.addEventListener('change', kaydet); pf.body.appendChild(i);
}

// Gerçekçi 3D avatarlar (WebGL): hazır, gerçek insan modellerinden biri seçilir; ten, saç ve giysi rengi, boy, kilo ve
// duruş ayarlanır. Seçim profil.k2.av3'te (renkler ten3/sac3/ust3/alt3; null = özgün renk) saklanır. Önizleme sahnedeki
// 3D avatardır: oyundaki avatarla aynı fonksiyondan (insan/esle3d.js gorunum3d) gelir.
function avatarGalerisi() {
  const p = P(), secili = gorunum3d(p, 'oyuncu').avatar;
  field('Kişi (' + (p.cins === 'k' ? 'kadın' : 'erkek') + ', ' + { genc: 'genç', orta: 'orta yaş', yasli: 'yaşlı' }[p.yas || 'genc'] + ')');
  const box = document.createElement('div'); box.className = 'avgaleri';
  const yas = p.yas || 'genc';
  const ids = Object.keys(AVATARLAR).filter(id => AVATARLAR[id].cins === p.cins).sort((a, b) => (AVATARLAR[a].yaslar.includes(yas) ? 0 : 1) - (AVATARLAR[b].yaslar.includes(yas) ? 0 : 1));
  for (const id of ids) {
    const A = AVATARLAR[id], b = document.createElement('button');
    b.dataset.av = id; b.title = A.etiket; b.setAttribute('aria-label', A.etiket);
    if (id === secili) b.className = 'sel';
    if (!A.yaslar.includes(yas)) b.classList.add('soluk');
    if (fotoAktif()) {
      // fotogerçekçi biçimde galeri, oyundaki görüntünün kendisinden (baş ve omuzlar)
      const r = document.createElement('i'); r.className = 'avfoto'; r.style.backgroundImage = 'url("./foto/kisi/oyuncu.' + id + '/kart.webp")'; b.appendChild(r);
    } else {
      const img = document.createElement('img'); img.src = './insan/' + id + '/onizleme.webp'; img.alt = ''; img.loading = 'lazy'; img.width = 72; img.height = 96;
      b.appendChild(img);
    }
    b.addEventListener('click', () => { P().av3 = id; ciz(); drawTab(); kaydet(); }); box.appendChild(b);
  }
  pf.body.appendChild(box);
}
// Renk değiştirme: "Doğal" (özgün renk) + örnekler + serbest renk
function renk3(label, list, key) {
  field(label); const box = document.createElement('div'); box.className = 'k2renk';
  const d = document.createElement('button'); d.textContent = 'Doğal'; d.className = 'dogal' + (P()[key] ? '' : ' sel'); d.setAttribute('aria-label', label + ' doğal');
  d.addEventListener('click', () => degis(key, null)); box.appendChild(d);
  for (const c of list) {
    const b = document.createElement('button'); b.setAttribute('aria-label', label + ' ' + c); b.style.background = c;
    if (P()[key] === c) b.className = 'sel';
    b.addEventListener('click', () => degis(key, c)); box.appendChild(b);
  }
  const i = document.createElement('input'); i.type = 'color'; i.value = P()[key] || '#888888'; i.setAttribute('aria-label', label + ' (serbest renk)');
  i.addEventListener('input', () => { P()[key] = i.value; ciz(); }); i.addEventListener('change', () => { drawTab(); kaydet(); }); box.appendChild(i);
  pf.body.appendChild(box);
}
const TABS3D = [
  ['Ad', null],
  ['Kişi', () => {
    chips('Görünüm', [['k', 'Kadın'], ['e', 'Erkek']], 'cins');
    chips('Yaş', [['genc', 'Genç'], ['orta', 'Orta yaş'], ['yasli', 'Yaşlı']], 'yas');
    avatarGalerisi();
  }],
  ['Ten ve saç', () => { renk3('Ten tonu', TENLER, 'ten3'); renk3('Saç rengi', SAC_RENK.slice(0, 14), 'sac3'); if (!fotoAktif()) renk('Göz rengi', GOZ_RENK, 'gozRenk'); }],
  ['Kıyafet', () => {
    // fotogerçekçi biçimde kıyafet: başka bir avatarın gövdesi (önceden çizilmiş; src/insan/kiyafet3d.js)
    if (fotoAktif() && PARCA3D[P().cins]) {
      // üst ve alt ayrı (önceden çizilmiş giysi parçaları; src/insan/kiyafet3d.js PARCA3D). Kendi: avatarın kendi kıyafeti
      const PP = PARCA3D[P().cins];
      if (P().kiy3 && !P().ustK && KIY_ESKI[P().cins][P().kiy3]) { [P().ustK, P().altK] = KIY_ESKI[P().cins][P().kiy3]; delete P().kiy3; }
      const PB = (kisiBildirim() || {})._parca || {};
      const orn = (yer, k) => { const pid = P().cins + '_' + yer + '_' + k; return PB[pid] ? './foto/kisi/_parca/' + pid + '/k.webp?v=' + PB[pid].v : null; };
      chips('Üst', [[undefined, 'Kendi'], ...Object.keys(PP.ust).map(k => [k, PARCA3D_AD[k], orn('ust', k)])], 'ustK');
      const u = P().ustK && PP.ust[P().ustK];
      if (u && !u.tam) { if (!P().altK) P().altK = 'kot'; chips('Alt', Object.keys(PP.alt).map(k => [k, PARCA3D_AD[k], orn('alt', k)]), 'altK'); }
    }
    renk3('Üst giysi rengi', KIYAFET_RENK, 'ust3'); renk3('Alt giysi rengi', ALT_RENK, 'alt3');
  }],
  // fotogerçekçi görüntüler önceden çizildiği için duruş seçilemez (boy ve kilo görüntüye ölçekle uygulanır)
  ['Vücut', () => { chips('Vücut tipi', liste(VUCUTLAR), 'vucut'); kaydirici('Boy', 'boy', -1, 1, 0.1); if (!fotoAktif()) chips('Duruş', liste(DURUSLAR), 'poz'); }]
];
const TABS = [
  ['Ad', () => {
    field('Adın'); const i = document.createElement('input'); i.id = 'pAd'; i.type = 'text'; i.maxLength = 14; i.autocomplete = 'off'; i.placeholder = 'Adını yaz'; i.value = profil.ad;
    i.addEventListener('input', () => { profil.ad = i.value; }); i.addEventListener('change', kaydet); i.addEventListener('keydown', e => e.stopPropagation()); pf.body.appendChild(i);
    field('Sana nasıl hitap edilsin?'); const box = document.createElement('div'); box.className = 'chips';
    for (const [v, t] of [['h', 'Hanım'], ['b', 'Bey']]) { const b = document.createElement('button'); b.textContent = t; if (profil.hitap === v) b.className = 'sel';
      b.addEventListener('click', () => { const eskiUyum = (profil.hitap === 'b') === (P().cins === 'e'); profil.hitap = v; if (eskiUyum) degis('cins', v === 'b' ? 'e' : 'k'); else { drawTab(); kaydet(); } }); box.appendChild(b); }
    pf.body.appendChild(box);
    chips('Görünüm', [['k', 'Kadın'], ['e', 'Erkek']], 'cins');
  }],
  ['Yüz', () => {
    chips('Yüz şekli', liste(YUZ_BICIM), 'yuz'); chips('Çene', liste(CENE_BICIM), 'ceneTip'); chips('Göz şekli', liste(GOZ_BICIM), 'gozTip'); renk('Göz rengi', GOZ_RENK, 'gozRenk');
    chips('Kaş', liste(KAS_BICIM), 'kasTip'); chips('Burun', liste(BURUN_BICIM), 'burunTip'); chips('Dudak', liste(DUDAK_BICIM), 'dudakTip');
  }],
  ['Ten', () => { renk('Ten tonu', TENLER, 'ten'); chips('Yaş', [['genc', 'Genç'], ['orta', 'Orta yaş'], ['yasli', 'Yaşlı']], 'yas'); }],
  ['Saç', () => {
    chips('Saç modeli', liste(P().cins === 'k' ? SAC_KADIN : SAC_ERKEK), 'sac'); renk('Saç rengi', SAC_RENK, 'sacRenk');
    if (P().cins === 'e') chips('Sakal ve bıyık', [[null, 'Yok'], ['kirli', 'Kirli sakal'], ['biyik', 'Bıyık'], ['keci', 'Keçi sakalı'], ['sakal', 'Sakal']], 'sakal');
  }],
  ['Vücut', () => { chips('Görünüm', [['k', 'Kadın'], ['e', 'Erkek']], 'cins'); chips('Vücut tipi', liste(VUCUTLAR), 'vucut'); chips('Duruş', liste(DURUSLAR), 'poz'); chips('Baş açısı', [[0, ACILAR[0]], [1, ACILAR[1]], [-1, ACILAR[-1]]], 'aci'); kaydirici('Boy', 'boy', -1, 1, 0.1); }],
  ['Kıyafet', () => {
    chips('Kıyafet', liste(KIYAFETLER).filter(([k]) => P().cins === 'k' || !KIYAFETLER[k].kadin), 'kiyafet');
    const t = KIYAFETLER[P().kiyafet];
    if (!t.sabitRenk) renk(t.dis ? 'Dış giysi rengi' : 'Rengi', KIYAFET_RENK, 'ustRenk');
    if (t.ic && t.ic.icRenk === 1) renk('Gömlek rengi', IC_RENK, 'icRenk');
    if (t.kravat && !t.kravatRenk) renk('Kravat', KRAVAT_RENK, 'vurgu');
    if (P().cins === 'k' && !t.alt) chips('Alt', [['pantolon', 'Pantolon'], ['etek', 'Etek']], 'alt');
    if (!t.altAyni && t.alt !== 'elbise') renk(P().alt === 'etek' && P().cins === 'k' ? 'Etek rengi' : 'Pantolon rengi', ALT_RENK, 'altRenk');
  }],
  ['Aksesuar', () => {
    chips('Gözlük', [[null, 'Yok'], ...liste(GOZLUKLER)], 'gozluk');
    chips('Küpe', [[null, 'Yok'], ...liste(KUPELER)], 'kupe');
    const e = kazanilan(); chips('Şapka (bazıları hikâye sonlarından kazanılır)', [[null, 'Yok'], ...liste(SAPKALAR)], 'sapka', v => KILITLI.has(v) && !e.has(v));
    renk('Ruj', RUJ_RENK, 'ruj', true); renk('Far', FAR_RENK, 'far', true);
    chips('Eyeliner', [[false, 'Yok'], [true, 'Var']], 'liner'); chips('Kirpik', [[0, 'Doğal'], [1, 'Belirgin'], [2, 'Dolgun']], 'kirpik');
  }]
];

// 2D çizimde bütün seçenekler; gerçekçi 3D avatarlarda kişi galerisi ve renk/ölçek ayarları
const sekmeler = () => (k2Aktif() ? TABS : TABS3D.map(([t, f]) => [t, f || TABS[0][1]]));
function drawTab() {
  pf.tabs.textContent = '';
  const TABS_ = sekmeler(); if (tabI >= TABS_.length) tabI = 0;
  TABS_.forEach(([t], i) => { const b = document.createElement('button'); b.textContent = t; if (i === tabI) b.className = 'sel'; b.addEventListener('click', () => { tabI = i; drawTab(); }); pf.tabs.appendChild(b); });
  pf.body.textContent = ''; TABS_[tabI][1](); yerlestir();
}

// Önizleme alanı: dikey ekranda panelin üstü, yatayda solu
function yerlestir() {
  if (!S.creating) return;
  const r = document.querySelector('#profil .pcard').getBoundingClientRect(), W = innerWidth, H = innerHeight;
  if (W / H < 0.9 || W <= 820) { const ust = 54; Object.assign(on.style, { left: '0', right: '0', top: ust + 'px', width: 'auto', height: Math.max(H * 0.28, r.top - 4 - ust) + 'px' }); }
  else Object.assign(on.style, { left: '0', right: 'auto', top: '56px', width: Math.max(W * 0.4, r.left - 10) + 'px', height: (H - 60) + 'px' });
}
window.addEventListener('resize', yerlestir);

// Rastgele avatar (cinsiyet korunur)
function rastgele() {
  const R = tohum(Date.now() + ':' + Math.random()), s = l => l[Math.floor(R() * l.length)], p = P(), k = p.cins === 'k';
  Object.assign(p, {
    ten: s(TENLER), yuz: s(Object.keys(YUZ_BICIM)), gozTip: s(Object.keys(GOZ_BICIM)), gozRenk: s(GOZ_RENK), kasTip: s(Object.keys(KAS_BICIM)), burunTip: s(Object.keys(BURUN_BICIM)), ceneTip: s(k ? ['zarif', 'zarif', 'sivri', 'yuvarlak'] : ['duz', 'kare', 'sivri', 'yuvarlak', 'yarik']),
    dudakTip: s(Object.keys(DUDAK_BICIM)), sac: s(Object.keys(k ? SAC_KADIN : SAC_ERKEK)), sacRenk: s(SAC_RENK.slice(0, 10)), vucut: s(Object.keys(VUCUTLAR)), boy: Math.round((R() - 0.5) * 12) / 10,
    kiyafet: s(Object.keys(KIYAFETLER).filter(x => !['polis', 'kaptan', 'hasta', 'doktor'].includes(x) && (k || !KIYAFETLER[x].kadin))), ustRenk: s(KIYAFET_RENK), altRenk: s(ALT_RENK.slice(0, 7)),
    gozluk: R() < 0.25 ? s(Object.keys(GOZLUKLER)) : null, kupe: k && R() < 0.6 ? s(Object.keys(KUPELER)) : null, sakal: !k && R() < 0.45 ? s(['kirli', 'biyik', 'keci', 'sakal']) : null,
    ruj: k && R() < 0.5 ? s(RUJ_RENK.slice(1)) : null, liner: k && R() < 0.4, alt: k ? s(['pantolon', 'etek']) : 'pantolon', yas: R() < 0.8 ? 'genc' : 'orta', sapka: null,
    poz: s(Object.keys(DURUSLAR)), aci: s([0, 1, -1])
  });
  // gerçekçi 3D: rastgele bir kişi (seçilen yaşa uygun), özgün renkleriyle
  const adaylar = Object.keys(AVATARLAR).filter(id => AVATARLAR[id].cins === p.cins && AVATARLAR[id].yaslar.includes(p.yas));
  Object.assign(p, { av3: s(adaylar.length ? adaylar : Object.keys(AVATARLAR).filter(id => AVATARLAR[id].cins === p.cins)), ten3: null, sac3: null, ust3: null, alt3: null });
  ciz(); drawTab(); kaydet();
}

let kirpT = null;
export function ac() {
  els.menu.classList.remove('on'); S.creating = true; tabI = 0; oyuncu2d(); ifade = 'gulumse'; yakin = false;
  pf.o.classList.add('on', 'k2'); pf.o.classList.remove('kucuk'); if (k2Aktif()) on.classList.add('on');
  $('pYakin').textContent = 'Yüze yaklaş'; $('pOnizle').textContent = 'Önizle';
  drawTab(); ciz(); yerlestir();
  clearInterval(kirpT); if (k2Aktif()) kirpT = setInterval(() => { on.classList.add('kirp'); setTimeout(() => on.classList.remove('kirp'), 130); }, 3200);
}
function kapat() { clearTimeout(kayitT); saveProfil(); S.creating = false; clearInterval(kirpT); pf.o.classList.remove('on', 'k2'); on.classList.remove('on'); if (!k2Aktif()) { oyuncuIfade('gulumse'); avatarYakin(false); } buildMe(); showMenu(); }

export function kur() {
  pf.ok.addEventListener('click', kapat);
  $('pYakin').addEventListener('click', () => { yakin = !yakin; $('pYakin').textContent = yakin ? 'Tüm boy' : 'Yüze yaklaş'; ciz(); });
  $('pOnizle').addEventListener('click', () => { const k = pf.o.classList.toggle('kucuk'); $('pOnizle').textContent = k ? 'Düzenle' : 'Önizle'; requestAnimationFrame(yerlestir); });
  $('editProfil').addEventListener('click', ac);
  // ek düğmeler: rastgele, ifade dene
  const ust = document.querySelector('#profil .pust');
  const r = document.createElement('button'); r.className = 'yakinb k2yalniz'; r.id = 'pRastgele'; r.textContent = 'Rastgele'; r.addEventListener('click', rastgele); ust.appendChild(r);
  const ad = Object.keys(IFADELER), f = document.createElement('button'); f.className = 'yakinb k2yalniz'; f.id = 'pIfade'; f.textContent = 'İfade: ' + IFADELER[ifade].ad;
  f.addEventListener('click', () => { ifade = ad[(ad.indexOf(ifade) + 1) % ad.length]; f.textContent = 'İfade: ' + IFADELER[ifade].ad; ciz(); }); ust.appendChild(f);
  const p = document.querySelector('#profil .pcard > p'); if (p) p.textContent = 'Kendini yarat. Hikâyelerde karakterler sana bu adla seslenecek.';
}
