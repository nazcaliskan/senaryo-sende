// Bölüm akışının yardımcıları (DOM'dan bağımsız; testler de kullanır):
// kararların önemi, "Önceki bölümde" özeti, bölümün ilk anlatı cümlesi, bölüm sonundaki değişimler.
import { normChoice } from './graph.js';
import { episodesOf } from './episodes.js';
import { evalCond, GUVEN_VARSAYILAN } from './rules.js';
import { N } from '../stories/_ortak.js';

// Hikâyenin yönlendirmelerinde (route) koşul olarak geçen bayraklar: bunları koyan kararlar yolu değiştirir.
const yolCache = new WeakMap();
export function yolBayraklari(w) {
  if (yolCache.has(w)) return yolCache.get(w);
  const out = new Set();
  for (const ep of episodesOf(w)) if (ep.nodes) for (const id in ep.nodes) {
    const n = ep.nodes[id];
    if (n.route) for (const r of n.route) if (typeof r[0] === 'string' && r[0]) for (const p of r[0].split('&')) out.add(p.replace(/^!/, '').trim());
  }
  yolCache.set(w, out); return out;
}

// Kararın ağırlığı: güven değişimlerinin toplamı, fazladan bayraklar, deliller; yolu değiştiren bayrak +2, büyük karar (buyuk) +2.
export function kararAgirligi(w, c) {
  c = normChoice(c);
  const sets = [].concat(c.set || []), g = Object.values(c.guven || {}).reduce((a, b) => a + Math.abs(b), 0);
  let a = g + Math.max(0, sets.length - 1) + [].concat(c.delil || []).length * 0.5;
  if (w && sets.some(f => yolBayraklari(w).has(f))) a += 2;
  if (typeof c.buyuk === 'string' && c.buyuk.trim()) a += 2;   // büyük karar (engine/karar.js)
  return a;
}
// "Bu seçim hikâyeyi değiştirecek" işareti.
export const ONEM_ESIK = 2;
export const onemliKarar = (w, c) => kararAgirligi(w, c) >= ONEM_ESIK;

// Karar listesinden en ağır n tanesi, oynandığı sırayla (eşitlikte sonrakiler öne geçer).
export function enOnemliler(kararlar, n = 3) {
  return (kararlar || []).map((k, i) => ({ k, i, o: +k.o || 0 }))
    .sort((a, b) => b.o - a.o || b.i - a.i).slice(0, n)
    .sort((a, b) => a.i - b.i).map(x => x.k);
}

// Bölümün ilk anlatı satırından kısa bir giriş (ilk bir iki cümle, en çok ~170 harf).
export function ilkAnlati(ep, flags = new Set(), guven = {}) {
  const nodes = ep && ep.nodes; if (!nodes) return '';
  let n = nodes[ep.start], adim = 0;
  while (n && n.route && !n.lines && adim++ < 20) { const r = n.route.find(r => evalCond(r[0], flags, guven)); n = r && nodes[r[1]]; }
  const l = n && n.lines && n.lines.find(l => l[0] === N && evalCond(l[2], flags, guven));
  if (!l) return '';
  const cumle = l[1].split(/(?<=[.!?…])\s+/); let t = '';
  for (const c of cumle) { if (t && (t + ' ' + c).length > 170) break; t = t ? t + ' ' + c : c; if (t.length >= 70) break; }
  return t.length > 190 ? t.slice(0, 186).replace(/\s+\S*$/, '') + '…' : t;
}

// Bölüm başındaki durumla şimdiki durum arasındaki fark: değişen güven/ilişki göstergeleri ve yeni deliller.
// basla: { f: [...], g: {} }. Dönen: { iliski: [{ k, ad, tur, once, simdi }], deliller: [{ k, ad }] }
export function bolumFarki(w, basla, flags, guven) {
  const f0 = new Set((basla && basla.f) || []), g0 = (basla && basla.g) || {};
  const iliski = [], deliller = [];
  const adOf = k => (w.iliskiler && w.iliskiler[k] && w.iliskiler[k].ad) || (w.cast && w.cast[k] && w.cast[k].ad) || null;
  const keys = new Set([...Object.keys(w.iliskiler || {}), ...Object.keys(g0), ...Object.keys(guven)]);
  for (const k of keys) {
    const ad = adOf(k); if (!ad) continue;
    const once = g0[k] !== undefined ? g0[k] : GUVEN_VARSAYILAN, simdi = guven[k] !== undefined ? guven[k] : GUVEN_VARSAYILAN;
    if (once !== simdi) iliski.push({ k, ad, tur: (w.iliskiler && w.iliskiler[k] && w.iliskiler[k].tur) || (w.iliskiler && w.iliskiler[k] ? 'kalp' : 'guven'), once, simdi });
  }
  if (w.deliller) for (const k in w.deliller) if (flags.has('delil_' + k) && !f0.has('delil_' + k)) deliller.push({ k, ad: w.deliller[k].ad });
  return { iliski, deliller };
}
