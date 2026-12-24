// Görevler (DOM'dan bağımsız; motor da benzetim de testler de kullanır).
//
// Bölüm (ya da kısa hikâye) `gorevler` listesi tanımlar:
//   gorevler: [{ id: 'kanit1', ad: 'Delilleri topla', alt?: 'kısa açıklama', yan?: true,
//                adimlar: [{ id: 'mail', ad: 'Eylül mailini bul' }, ...], gerek?: 2,
//                odul?: { guven?: { eda: +1 }, set?: 'bayrak' | [...], not?: 'Bonus sahne açıldı' } }]
// Adım ilerlemesi bir düğümün, bir kararın ya da bir mini oyun sonucunun `adim` alanıyla gelir:
//   adim: 'kanit1.mail'  ya da  ['kanit1.mail', 'kanit1.liste']
// İlerleme bayrak olarak tutulur ('gorev_kanit1_mail'); görev bitince 'gorev_kanit1' konur ve ödül bir kez uygulanır.
// Böylece görevler mevcut kayıtla (bayraklar) birlikte saklanır, eski kayıtları bozmaz; koşullarda da kullanılabilir:
//   route: [['gorev_kanit1', 'bonus_sahne'], ['', 'devam']]
import { clampGuven, guvenOf } from './rules.js';

export const adimBayragi = (gid, aid) => 'gorev_' + gid + '_' + aid;
export const tamamBayragi = gid => 'gorev_' + gid;

// 'g.a' -> ['g', 'a']
export const adimCoz = a => { const s = String(a || ''), i = s.indexOf('.'); return i > 0 ? [s.slice(0, i), s.slice(i + 1)] : [null, null]; };

// Bir düğüm/karar/sonuç nesnesinin adımlarını bayrak olarak koyar.
export function adimlariUygula(x, flags) {
  if (!x || !x.adim) return;
  for (const a of [].concat(x.adim)) { const [g, s] = adimCoz(a); if (g) flags.add(adimBayragi(g, s)); }
}

export function gerekOf(g) { const n = (g.adimlar || []).length; return Math.max(1, Math.min(n || 1, g.gerek || n || 1)); }

// Görevin anlık durumu (arayüz ve bölüm sonu özeti için).
export function gorevDurumu(g, flags) {
  const adimlar = (g.adimlar || []).map(a => ({ id: a.id, ad: a.ad, tamam: flags.has(adimBayragi(g.id, a.id)) }));
  const sayi = adimlar.filter(a => a.tamam).length, gerek = gerekOf(g);
  return { id: g.id, ad: g.ad, alt: g.alt || '', yan: !!g.yan, odul: g.odul || null, adimlar, sayi, gerek, bitti: flags.has(tamamBayragi(g.id)) };
}

// Adımları tamamlanan görevleri bitirir ve ödüllerini uygular (bir kez). Dönen: yeni biten görevler.
export function gorevleriIsle(gorevler, flags, guven) {
  const yeni = [];
  for (const g of gorevler || []) {
    if (!g || !g.id || flags.has(tamamBayragi(g.id))) continue;
    const sayi = (g.adimlar || []).filter(a => flags.has(adimBayragi(g.id, a.id))).length;
    if (sayi < gerekOf(g)) continue;
    flags.add(tamamBayragi(g.id));
    const o = g.odul || {};
    if (o.set) for (const f of [].concat(o.set)) flags.add(f);
    if (o.guven && guven) for (const k in o.guven) guven[k] = clampGuven(guvenOf(guven, k) + o.guven[k]);
    yeni.push(g);
  }
  return yeni;
}

// Görev tanımlarının doğrulaması (testler kullanır). Dönen: hata listesi.
export function gorevDogrula(gorevler, yer = '') {
  const err = [], idler = new Set();
  if (gorevler === undefined) return err;
  if (!Array.isArray(gorevler)) return [yer + ': gorevler bir liste olmalı'];
  for (const g of gorevler) {
    if (!g || typeof g.id !== 'string' || !/^[a-z0-9_]+$/.test(g.id)) { err.push(yer + ': görev kimliği küçük harf/rakam/_ olmalı: ' + (g && g.id)); continue; }
    if (idler.has(g.id)) err.push(yer + ': aynı görev kimliği iki kez: ' + g.id); idler.add(g.id);
    if (!g.ad || g.ad.length > 48) err.push(yer + ' ' + g.id + ': ad yok ya da 48 karakterden uzun');
    if (!Array.isArray(g.adimlar) || !g.adimlar.length) err.push(yer + ' ' + g.id + ': adim yok');
    const aid = new Set();
    for (const a of g.adimlar || []) { if (!a.id || !/^[a-z0-9_]+$/.test(a.id) || aid.has(a.id)) err.push(yer + ' ' + g.id + ': adım kimliği hatalı/tekrar: ' + a.id); aid.add(a.id); if (!a.ad) err.push(yer + ' ' + g.id + '.' + a.id + ': adım adı yok'); }
    if (g.gerek !== undefined && !(Number.isInteger(g.gerek) && g.gerek >= 1 && g.gerek <= (g.adimlar || []).length)) err.push(yer + ' ' + g.id + ': gerek 1..adım sayısı olmalı');
  }
  return err;
}

// Bölümdeki bütün `adim` başvuruları (düğüm, karar) — tanımlı görev ve adıma işaret etmeli.
export function adimBasvurulari(ep) {
  const out = [];
  for (const [id, n] of Object.entries(ep.nodes || {})) {
    for (const a of [].concat(n.adim || [])) out.push({ yer: id, a });
    for (const c of n.choices || []) if (!Array.isArray(c)) for (const a of [].concat(c.adim || [])) out.push({ yer: id, a });
  }
  return out;
}
