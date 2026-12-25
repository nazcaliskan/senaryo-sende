// Seslendirme kapsamı (ücretsiz, API çağrısı yok): her hikâye ve bölümde kaç satır ses arşivinden çalınıyor.
//   node scripts/ses-kapsam.mjs                 hikâye başına özet (öncesi: yalnızca kendi kaydı; sonrası: arşivden)
//   node scripts/ses-kapsam.mjs --bolum         bölüm bölüm
//   node scripts/ses-kapsam.mjs maslak kurye    yalnızca bu hikâyeler
//   node scripts/ses-kapsam.mjs --eksik [--liste] [hikâye…]   hâlâ üretilmesi gereken satırlar (ElevenLabs onayı
//                                               gelince scripts/seslendir.mjs --uret yalnızca bunları üretir)
//   node scripts/ses-kapsam.mjs --oneri hikâye [--bolum N]   yazarlar için: sessiz kalan her cümleye arşivde aynı
//                                               sesle kaydı olan en yakın cümle (kelimelerin çoğu ortak). Uyuyorsa
//                                               metne aynen o cümle yazılır, satır ücretsiz seslenir.
// Sütunlar: satır (bölümdeki bütün satırlar), kendi (hikâyenin kendi kaydı, metni aynen), satır düzeyi (aynı sesle aynı
// metin, herhangi bir hikâyeden), cümle düzeyi (her cümlesi arşivde), sessiz. Telefon mesajları ve yer tutuculu
// satırlar seslendirilmez; üretilecekler listesine de girmez.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { N } from '../src/stories/_ortak.js';
import { satirAnahtari, konusanSesi, ttsTemizle } from '../src/audio/anlatici.js';
import { planBul, YER_TUTUCU, satirCumleleri, cumleAnahtari, sesAnahtari } from '../src/audio/ses_arsivi.js';

const KOK = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const SES = path.join(KOK, 'public', 'ses');
const dizinOnbellek = {};
export function dizinOku(a) {
  if (!(a in dizinOnbellek)) { const f = path.join(SES, 'dizin', a + '.json'); dizinOnbellek[a] = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : null; }
  return dizinOnbellek[a];
}
const manifest = id => { const f = path.join(SES, id, 'manifest.json'); return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {}; };
// Satır oyunda çalınırken hangi yoldan sesli olur: { plan, kendi } (plan null: sessiz).
export function satirDurumu(w, l, m = manifest(w.id)) {
  const [k, t] = l; if (typeof t !== 'string') return { plan: null, kendi: false };
  const a = konusanSesi(w, k === N ? '*' : k), d = a && dizinOku(a);
  return { plan: d ? planBul(d, t) : null, kendi: !!m[satirAnahtari(k, t)] };
}
// Üretilmesi gereken satır mı (seslendirilen türden ve arşivde karşılığı yok).
export const seslenebilir = (w, n, l) => {
  const [k, t] = l;
  if (typeof t !== 'string' || YER_TUTUCU.test(t)) return false;
  const m = ttsTemizle(t); if (!m || !/[\p{L}\p{N}]/u.test(m)) return false;
  return k === N || (!n.tel && !!konusanSesi(w, k));
};
export function bolumKapsami(w, ep, m = manifest(w.id)) {
  const r = { satir: 0, kendi: 0, satirDuzeyi: 0, cumleDuzeyi: 0, sessiz: 0, eksik: [] };
  for (const n of Object.values(ep.nodes || {})) for (const l of n.lines || []) {
    r.satir++;
    const { plan, kendi } = satirDurumu(w, l, m);
    if (kendi) r.kendi++;
    if (!plan) { r.sessiz++; if (seslenebilir(w, n, l)) r.eksik.push(l); }
    else if (plan.tur === 'satir') r.satirDuzeyi++; else r.cumleDuzeyi++;
  }
  return r;
}

// Arşivdeki en yakın cümle (aynı ses): kelime örtüşmesi (Jaccard) en yüksek olan; eşik altında null.
const kelimeler = a => new Set(a.slice(0, -1).split(' ').filter(Boolean));
const yakinOnbellek = {};
export function yakinCumle(sesA, cumle, esik = 0.5) {
  const d = dizinOku(sesA), a = cumleAnahtari(cumle); if (!d || !a || d.c[a]) return null;
  let ix = yakinOnbellek[sesA];
  if (!ix) {
    ix = yakinOnbellek[sesA] = { anahtar: Object.keys(d.c), ters: new Map() };
    ix.kume = ix.anahtar.map(kelimeler);
    ix.kume.forEach((k, i) => { for (const w of k) { if (!ix.ters.has(w)) ix.ters.set(w, []); ix.ters.get(w).push(i); } });
  }
  const k = kelimeler(a), say = new Map();
  for (const w of k) for (const i of ix.ters.get(w) || []) say.set(i, (say.get(i) || 0) + 1);
  let en = null, enP = esik;
  for (const [i, n] of say) { const p = n / (k.size + ix.kume[i].size - n); if (p > enP) { enP = p; en = i; } }
  return en === null ? null : { anahtar: ix.anahtar[en], metin: ozgunCumle(sesA, ix.anahtar[en]), benzerlik: Math.round(enP * 100) / 100 };
}
// Normalleştirilmiş anahtarın arşivdeki yazılışı (yazara gösterilir).
let ozgun = null;
function ozgunCumle(sesA, anahtar) {
  if (!ozgun) {
    ozgun = new Map();
    const f = path.join(KOK, 'scripts', 'ses_arsivi.json');
    for (const k of fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')).kayitlar : []) for (const [m] of k.cumleler || []) {
      const a = sesAnahtari(k.tur, k.ses, k.ozel) + '|' + cumleAnahtari(m); if (!ozgun.has(a)) ozgun.set(a, m);
    }
  }
  return ozgun.get(sesA + '|' + anahtar) || anahtar;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const arg = process.argv.slice(2), secili = arg.filter((a, i) => !a.startsWith('--') && arg[i - 1] !== '--bolum');
  const dunyalar = secili.length ? secili.map(id => WORLDS.find(w => w.id === id) || (console.error('hikâye yok: ' + id), process.exit(1))) : WORLDS;
  const yuzde = (a, b) => (b ? Math.round(a / b * 1000) / 10 : 0) + '%';
  if (arg.includes('--oneri')) {
    const bi = arg.indexOf('--bolum'), bno = bi >= 0 ? +arg[bi + 1] : null;
    let n = 0;
    for (const w of dunyalar.filter(w => secili.includes(w.id))) for (const ep of episodesOf(w)) {
      if (!ep.nodes || (bno && ep.no !== bno)) continue;
      for (const nd of Object.values(ep.nodes)) for (const l of nd.lines || []) {
        if (!seslenebilir(w, nd, l) || satirDurumu(w, l).plan) continue;
        const a = konusanSesi(w, l[0] === N ? '*' : l[0]);
        for (const c of satirCumleleri(l[1])) {
          const y = yakinCumle(a, c); if (!y) continue;
          n++; console.log(`b${ep.no} ${l[0] === N ? 'anlatıcı' : l[0]} (${y.benzerlik})\n    metin: ${c}\n    arşiv: ${y.metin}`);
        }
      }
    }
    console.log(n + ' öneri. Arşiv cümlesi büyük/küçük harf ve noktalama dışında aynen yazılmalı (soru/ünlem/düz cümle sonu da aynı).');
  } else if (arg.includes('--eksik')) {
    let topSatir = 0, topHarf = 0;
    for (const w of dunyalar) {
      const tekil = new Map();
      for (const ep of episodesOf(w)) for (const l of bolumKapsami(w, ep).eksik) { const a = satirAnahtari(l[0], l[1]); if (!tekil.has(a)) tekil.set(a, [ep.no, l]); }
      if (!tekil.size) continue;
      const harf = [...tekil.values()].reduce((t, [, l]) => t + ttsTemizle(l[1]).length, 0);
      topSatir += tekil.size; topHarf += harf;
      console.log(`${w.id.padEnd(11)} ${String(tekil.size).padStart(5)} satır  ${String(harf).padStart(7)} harf (~${Math.round(harf * 0.2)} kredi)`);
      if (arg.includes('--liste')) for (const [no, [k, t]] of tekil.values()) console.log(`    b${no} ${k === N ? 'anlatıcı' : k}: ${t}`);
    }
    console.log(`toplam üretilecek: ${topSatir} satır, ${topHarf} harf (~${Math.round(topHarf * 0.2)} kredi). Üretim yalnızca kullanıcı onayıyla: node scripts/seslendir.mjs <hikâye> --uret`);
  } else {
    const bolum = arg.includes('--bolum');
    console.log('hikâye      bölüm   satır   kendi   satır düzeyi   cümle düzeyi   sesli (öncesi → sonrası)');
    for (const w of dunyalar) {
      const m = manifest(w.id), top = { satir: 0, kendi: 0, satirDuzeyi: 0, cumleDuzeyi: 0 };
      for (const ep of episodesOf(w)) {
        if (!ep.nodes) continue;
        const r = bolumKapsami(w, ep, m);
        for (const k in top) top[k] += r[k];
        if (bolum && (r.kendi || r.satirDuzeyi || r.cumleDuzeyi)) console.log(`${w.id.padEnd(11)} ${String(ep.no).padStart(5)} ${String(r.satir).padStart(7)} ${String(r.kendi).padStart(7)} ${String(r.satirDuzeyi).padStart(14)} ${String(r.cumleDuzeyi).padStart(14)}   ${yuzde(r.kendi, r.satir)} → ${yuzde(r.satirDuzeyi + r.cumleDuzeyi, r.satir)}`);
      }
      if (!bolum || top.satirDuzeyi + top.cumleDuzeyi) console.log(`${w.id.padEnd(11)} ${'hepsi'.padStart(5)} ${String(top.satir).padStart(7)} ${String(top.kendi).padStart(7)} ${String(top.satirDuzeyi).padStart(14)} ${String(top.cumleDuzeyi).padStart(14)}   ${yuzde(top.kendi, top.satir)} → ${yuzde(top.satirDuzeyi + top.cumleDuzeyi, top.satir)}`);
    }
  }
}
