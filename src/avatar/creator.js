import { WORLDS } from '../stories/index.js';
import { realEnds, endNode } from '../engine/progress.js';
import { S } from '../engine/state.js';
import { profil, saveProfil, SACLAR, KIYAFET, TENLER, GOZLER, SACMODEL, AKSLAR, YUZ, VUCUT_AYAR, YUZ_TIPI, VUCUT_TIPI } from './profil.js';
import { hex } from './faceTex.js';
import { buildMe, avatarYakin } from '../scene/stage.js';
import { modelHazir } from './model.js';
import { els, $ } from '../ui/dom.js';
import { showMenu } from '../ui/menu.js';
import { k2Aktif } from '../karakter2d/ayar2d.js';
import { ac as ac2d, kur as kur2d } from '../karakter2d/duzenleyici.js';

// Avatar yaratma ekranı ("Başrol kim?").
const pf = { o: $('profil'), tabs: $('pTabs'), body: $('pBody'), ok: $('pOk') };
// Hikâye sonlarından kazanılan aksesuarlar.
const earnedAks = () => { const s = new Set([null]); for (const w of WORLDS) for (const key of realEnds(w)) { const od = endNode(w, key).odul; if (od && od.aks) s.add(od.aks); } return s; };
const TABS = [
  ['Ad', () => { field('Adın'); const i = document.createElement('input'); i.id = 'pAd'; i.type = 'text'; i.maxLength = 14; i.autocomplete = 'off'; i.placeholder = 'Adını yaz'; i.value = profil.ad;
      i.addEventListener('input', () => { profil.ad = i.value; }); i.addEventListener('keydown', e => e.stopPropagation()); pf.body.appendChild(i);
      chips('Sana nasıl hitap edilsin?', [['h', 'Hanım'], ['b', 'Bey']], 'hitap'); }],
  ['Yüz', () => { sw('Ten', TENLER, 'ten'); sw('Göz rengi', GOZLER, 'goz'); if (!modelHazir()) return yukleniyorNotu();
      tipler('Yüz tipi', YUZ_TIPI, 'yuz', YUZ); for (const [k, t] of YUZ) slider(t, 'yuz', k);
      field('Yaş görünümü'); aralik(profil.yas, 0, 1, v => { profil.yas = v; }); }],
  ['Vücut', () => { if (!modelHazir()) return yukleniyorNotu(); tipler('Vücut tipi', VUCUT_TIPI, 'vucut', VUCUT_AYAR); for (const [k, t] of VUCUT_AYAR) slider(t, 'vucut', k); }],
  ['Saç', () => { chips('Saç modeli', SACMODEL, 'sacModel'); sw('Saç rengi', SACLAR, 'sac'); if (profil.hitap === 'b') chips('Sakal', [[false, 'Yok'], [true, 'Var']], 'sakal'); }],
  ['Kaş ve kirpik', () => { chips('Kaş', [[0, 'İnce'], [1, 'Orta'], [2, 'Kalın']], 'kas'); chips('Kirpik', [[0, 'Yok'], [1, 'Doğal'], [2, 'Dolgun']], 'kirpik'); chips('Eyeliner', [[false, 'Yok'], [true, 'Var']], 'liner'); }],
  ['Makyaj', () => { chips('Ruj', [[0, 'Doğal'], [1, 'Pembe'], [2, 'Kırmızı'], [3, 'Bordo'], [4, 'Şeftali']], 'ruj'); chips('Far', [[0, 'Yok'], [1, 'Kahve'], [2, 'Mor'], [3, 'Mavi'], [4, 'Altın']], 'far'); chips('Allık', [[0, 'Yok'], [1, 'Hafif'], [2, 'Belirgin']], 'allik'); }],
  ['Kıyafet', () => { sw('Kıyafet rengi', KIYAFET, 'renk'); const e = earnedAks(); chips('Aksesuar (hikâye sonlarından kazanılır)', AKSLAR, 'aks', v => !e.has(v)); }]
];
let tabI = 0;
function field(t) { const l = document.createElement('label'); l.textContent = t; pf.body.appendChild(l); }
function sw(label, list, keyName) { field(label); const box = document.createElement('div'); box.className = 'sw';
  for (const c of list) { const b = document.createElement('button'); b.style.background = hex(c); b.setAttribute('aria-label', label); if (profil[keyName] === c) b.className = 'sel';
    b.addEventListener('click', () => { profil[keyName] = c; drawTab(); buildMe(); }); box.appendChild(b); } pf.body.appendChild(box); }
function chips(label, list, keyName, locked) { field(label); const box = document.createElement('div'); box.className = 'chips';
  for (const [v, t] of list) { const b = document.createElement('button'); b.textContent = t; if (profil[keyName] === v) b.className = 'sel'; if (locked && locked(v)) { b.disabled = true; b.textContent = t + ' (kilitli)'; }
    b.addEventListener('click', () => { profil[keyName] = v; drawTab(); buildMe(); }); box.appendChild(b); } pf.body.appendChild(box); }
// Yüz biçimi kaydırıcısı: modeli yeniden kurmadan morph değerini değiştirir, bırakınca kaydeder.
let sliderT = null;
function aralik(deger, min, max, yaz) { const i = document.createElement('input'); i.type = 'range'; i.min = min; i.max = max; i.step = 0.1; i.value = deger; i.className = 'kaydir';
  i.addEventListener('input', () => { yaz(+i.value); clearTimeout(sliderT); sliderT = setTimeout(buildMe, 80); }); pf.body.appendChild(i); return i; }
function slider(label, alan, k) { field(label); aralik(profil[alan][k], -1, 1, v => { profil[alan][k] = v; }); }
// Hazır tip düğmeleri: kaydırıcıları birlikte ayarlar.
function tipler(label, liste, alan, ayarlar) { field(label); const box = document.createElement('div'); box.className = 'chips';
  for (const [, ad, deg] of liste) { const b = document.createElement('button'); b.textContent = ad;
    b.addEventListener('click', () => { for (const [k] of ayarlar) profil[alan][k] = deg[k] || 0; drawTab(); buildMe(); }); box.appendChild(b); } pf.body.appendChild(box); }
function yukleniyorNotu() { field('Gerçekçi model yükleniyor…'); }
function drawTab() { pf.tabs.textContent = ''; TABS.forEach(([t], i) => { const b = document.createElement('button'); b.textContent = t; if (i === tabI) b.className = 'sel'; b.addEventListener('click', () => { tabI = i; drawTab(); }); pf.tabs.appendChild(b); });
  pf.body.textContent = ''; TABS[tabI][1](); }

export function openProfil() { if (k2Aktif()) return ac2d(); els.menu.classList.remove('on'); S.creating = true; tabI = 0; drawTab(); pf.o.classList.add('on'); pf.o.classList.remove('kucuk'); avatarYakin(false); $('pYakin').textContent = 'Yüze yaklaş'; $('pOnizle').textContent = 'Önizle'; }
function closeProfil() { saveProfil(); S.creating = false; pf.o.classList.remove('on'); showMenu(); }
export function initCreator() {
  if (k2Aktif()) return kur2d();   // 2D çizim karakterler: ayrı düzenleyici
  pf.ok.addEventListener('click', closeProfil);
  $('pYakin').addEventListener('click', () => { $('pYakin').textContent = avatarYakin() ? 'Tüm boy' : 'Yüze yaklaş'; });
  // Önizle: paneli küçültür, avatar ekranın tamamında görünür
  $('pOnizle').addEventListener('click', () => { const k = pf.o.classList.toggle('kucuk'); $('pOnizle').textContent = k ? 'Düzenle' : 'Önizle'; });
  $('editProfil').addEventListener('click', openProfil);
}
