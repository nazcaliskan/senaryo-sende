// Sezonlu hikâyelerin ilerleyişi: hangi bölüm oynandı, hangisi sırada, hangisi kilitli.
//
// Kayıt (senaryo_kayit içinde hikâyenin anahtarı altında):
//   b: oynanan / sıradaki bölüm (ei)      n: bölümde kalınan düğüm (null: bölüm başlamadı)
//   f: bayraklar   g: güven değerleri     k: bu bölümde verilen kararlar [{ t, not }]
//   tamam: bitirilen bölümler             kararlar: { ei: [{ t, not }] }  (bölüm sonu özetleri)
//   basla: { ei: { f, g } }  (bölüm başındaki durum; bölümü yeniden oynamak için)
//   acilir: { ei: zaman }    ("günde bir bölüm" açıkken bölümün açılacağı an)
import { saves, putSaves, ayar } from './progress.js';
import { episodesOf, playable } from './episodes.js';

export function sezonKaydi(w) {
  const s = saves[w.id] || (saves[w.id] = {});
  if (typeof s.b !== 'number') s.b = 0;
  if (s.n === undefined) s.n = null;
  s.f = s.f || []; s.g = s.g || {}; s.k = s.k || [];
  s.tamam = s.tamam || []; s.kararlar = s.kararlar || {}; s.basla = s.basla || {}; s.acilir = s.acilir || {};
  return s;
}
// Kayıt yoksa oluşturmadan okur (menü rozetleri için).
const peek = w => (saves[w.id] ? sezonKaydi(w) : null);

export function nextMidnight(now) { const d = new Date(now); d.setHours(24, 0, 0, 0); return d.getTime(); }

// Bölümün durumu: { tip: 'oynandi' | 'devam' | 'siradaki' | 'kilitli' | 'yakinda', acilir? }
export function status(w, ei, now = Date.now()) {
  const ep = episodesOf(w)[ei];
  if (!playable(ep)) return { tip: 'yakinda' };
  const s = peek(w) || { b: 0, n: null, tamam: [], acilir: {} };
  if (ei === s.b && s.n) return { tip: 'devam' };
  if (s.tamam.includes(ei)) return { tip: 'oynandi' };
  if (ei !== s.b) return { tip: 'kilitli' };
  if (ei > 0 && !s.tamam.includes(ei - 1)) return { tip: 'kilitli' };
  if (ayar.gunluk && s.acilir[ei] && s.acilir[ei] > now) return { tip: 'kilitli', acilir: s.acilir[ei] };
  return { tip: 'siradaki' };
}

// Bölümü yeniden oynamak sonraki bölümlerdeki ilerlemeyi siler mi?
export const replayLosesProgress = (w, ei) => { const s = peek(w); return !!s && (s.tamam.some(x => x > ei) || (s.b > ei && !!s.n)); };

// Bölümü başlatır. mode: 'devam' (kayıttan) ya da 'yeni' (bölüm başından).
// Dönen: { n (devam edilecek düğüm ya da null), f, g, k, onceki (önceki bölümün son 3 kararı), oncekiTum (bütün kararları) }
export function beginEpisode(w, ei, mode) {
  const s = sezonKaydi(w);
  if (mode === 'devam' && s.b === ei && s.n) return { n: s.n, f: s.f, g: s.g, k: s.k, onceki: null, oncekiTum: null };
  const snap = ei === 0 ? { f: [], g: Object.assign({}, w.guven) } : (s.basla[ei] || { f: s.f, g: s.g });
  s.tamam = s.tamam.filter(x => x < ei);
  for (const key of ['kararlar']) for (const x in s[key]) if (+x >= ei) delete s[key][x];
  for (const key of ['basla', 'acilir']) for (const x in s[key]) if (+x > ei) delete s[key][x];
  s.basla[ei] = snap; s.b = ei; s.n = null; s.f = [...snap.f]; s.g = Object.assign({}, snap.g); s.k = [];
  putSaves();
  const once = ei > 0 ? (s.kararlar[ei - 1] || []) : null;
  return { n: null, f: s.f, g: s.g, k: s.k, onceki: once && once.slice(-3), oncekiTum: once && once.slice() };
}

export function saveAt(w, ei, n, f, g, k) {
  const s = sezonKaydi(w); s.b = ei; s.n = n; s.f = [...f]; s.g = Object.assign({}, g); s.k = k.slice(); putSaves();
}

// `son: true` düğümüne gelindi: bölüm bitti, sonraki bölüm sıraya girer.
export function completeEpisode(w, ei, f, g, k, now = Date.now()) {
  const s = sezonKaydi(w);
  if (!s.tamam.includes(ei)) s.tamam.push(ei);
  s.kararlar[ei] = k.slice();
  const st = { f: [...f], g: Object.assign({}, g) };
  if (ei + 1 < episodesOf(w).length) { s.b = ei + 1; s.basla[ei + 1] = st; s.acilir[ei + 1] = nextMidnight(now); }
  s.n = null; s.f = st.f; s.g = st.g; s.k = [];
  putSaves();
}

// Sezonun gerçek sonlarından birine (`end`) gelindi.
// Bölüm başındaki durum (bölüm sonu özetindeki değişimler için).
export const bolumBasi = (w, ei) => (saves[w.id] && saves[w.id].basla && saves[w.id].basla[ei]) || null;

export function finishSeason(w, ei, k) {
  const s = sezonKaydi(w);
  if (!s.tamam.includes(ei)) s.tamam.push(ei);
  s.kararlar[ei] = k.slice(); s.b = ei; s.n = null; s.k = [];
  putSaves();
}

// Menü rozeti için kısa durum yazısı.
export function badge(w) {
  const s = peek(w); if (!s) return null;
  const ep = episodesOf(w)[s.b];
  if (s.n) return 'Kaldığın yerden devam';
  const st = status(w, s.b);
  if (s.b > 0 && st.tip === 'siradaki') return 'Bölüm ' + ep.no + ' seni bekliyor';
  if (st.tip === 'kilitli' && st.acilir) return 'Bölüm ' + ep.no + ' yarın açılıyor';
  return null;
}
