// Ses arşivi (src/audio/ses_arsivi.js'e bakın): ElevenLabs kayıtlarının hiçbiri boşa gitmesin.
//   node scripts/ses-arsivi.mjs --kur   arşive girmemiş her kaydı ekler: metni (önce bugünkü hikâyeden, bulunamazsa git
//                                        geçmişinden), sesi (scripts/ses_uretim.json), süresi (ffprobe) ve cümle
//                                        sınırları (ffmpeg silencedetect + metne hizalama). ffmpeg gerekir.
//   node scripts/ses-arsivi.mjs         yalnızca oyunun dizinlerini (public/ses/dizin/*.json) arşivden yeniden yazar.
// Arşiv: scripts/ses_arsivi.json (kayıt başına bir satır). Kayıtlar silinmez; metni değişen satırın eski kaydı arşivde
// kalır ve aynı sesli başka satırlarda satır ya da cümle düzeyinde yeniden kullanılır.
//
// Cümle hizalama: kaydın metni satirCumleleri ile cümlelere bölünür. Metindeki her duraklama yeri (virgül, iki nokta,
// cümle sonu) hece (ünlü) sayısına göre konuşma süresinin neresine düştüğü tahmin edilir; ffmpeg'in bulduğu
// sessizlikler bu yerlere sıralı eşlenir (dinamik programlama). Her cümle sınırı bir sessizliğe 0,7 sn'den yakın
// eşlenmeli ve her cümlenin konuşma hızı kaydın genel hızına yakın olmalı; olmazsa kayıt yalnızca bütün satır olarak
// kullanılır (cumleler: null). Kesim noktası sessizliğin içindedir (kelime kesilmez); dosya yeniden kodlanmaz.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { satirAnahtari, ttsTemizle } from '../src/audio/anlatici.js';
import { satirCumleleri, cumleAnahtari, satirAnahtar, sesAnahtari, OZEL_SES } from '../src/audio/ses_arsivi.js';

const KOK = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export const ARSIV = path.join(KOK, 'scripts', 'ses_arsivi.json');
const SES = path.join(KOK, 'public', 'ses'), DIZIN = path.join(SES, 'dizin');
const oku = (f, d) => { try { return JSON.parse(fs.readFileSync(f, 'utf8')); } catch (e) { return d; } };
const yuvarla = x => Math.round(x * 1000) / 1000;

export function arsivOku() { return oku(ARSIV, { kayitlar: [] }).kayitlar; }
export function arsivYaz(kayitlar) {
  kayitlar.sort((a, b) => (a.dosya < b.dosya ? -1 : 1));
  const bas = '{"aciklama":"Ses arşivi (scripts/ses-arsivi.mjs). Her ElevenLabs kaydı: dosya, ses (voice_id), tür (a anlatıcı / k karakter), hikâye, konuşan, metin, süre, cümleler [metin, baş, son] (null: yalnızca bütün satır).","kayitlar":[\n';
  fs.writeFileSync(ARSIV, bas + kayitlar.map(k => JSON.stringify(k)).join(',\n') + '\n]}\n');
}

// ------------------------------------------------------------------ oyunun dizinleri
// Ses anahtarı başına { d: [dosya], s: { satır anahtarı: i }, c: { cümle anahtarı: [i, baş, son] } }.
// Aynı anahtar birden çok kayıtta varsa: satırda ilk kayıt; cümlede tek cümlelik (bütün satır) kayıt, sonra ilk kayıt.
export function dizinler(kayitlar) {
  const out = {};
  const sirali = [...kayitlar].sort((a, b) => (a.dosya < b.dosya ? -1 : 1));
  for (const k of sirali) {
    const a = sesAnahtari(k.tur, k.ses, k.ozel); const d = out[a] = out[a] || { d: [], s: {}, c: {}, tek: {} };
    const i = d.d.push(k.dosya) - 1;
    const sa = satirAnahtar(k.metin); if (sa && d.s[sa] === undefined) d.s[sa] = i;
    for (const [m, bas, son] of k.cumleler || []) {
      const ca = cumleAnahtari(m); if (!ca) continue;
      const tek = (k.cumleler.length === 1) ? 1 : 0;
      if (!d.c[ca] || (tek && !d.tek[ca])) { d.c[ca] = [i, bas, son]; d.tek[ca] = tek; }
    }
  }
  for (const d of Object.values(out)) delete d.tek;
  return out;
}
export function dizinleriYaz(kayitlar) {
  const dz = dizinler(kayitlar);
  fs.mkdirSync(DIZIN, { recursive: true });
  for (const f of fs.readdirSync(DIZIN)) if (f.endsWith('.json') && !dz[f.slice(0, -5)]) fs.unlinkSync(path.join(DIZIN, f));
  for (const [a, d] of Object.entries(dz)) fs.writeFileSync(path.join(DIZIN, a + '.json'), JSON.stringify(d));
  return dz;
}

// ------------------------------------------------------------------ metin kurtarma
const git = (...a) => execFileSync('git', a, { cwd: KOK, encoding: 'utf8', maxBuffer: 1 << 28 });
const GECICI = path.join(os.tmpdir(), 'ses-arsivi-git');
async function hikayeSatirlari(kaynak, id) {
  const { WORLDS } = await import(path.join(kaynak, 'src/stories/index.js'));
  const { episodesOf } = await import(path.join(kaynak, 'src/engine/episodes.js'));
  const w = WORLDS.find(x => x.id === id), m = new Map(); if (!w) return m;
  for (const ep of episodesOf(w)) for (const n of Object.values(ep.nodes || {})) for (const l of n.lines || []) if (typeof l[1] === 'string') {
    const k = satirAnahtari(l[0], l[1]); if (!m.has(k)) m.set(k, { k: l[0], t: l[1], bolum: ep.no });
  }
  return m;
}
async function commitSatirlari(c, id) {
  const dir = path.join(GECICI, c);
  if (!fs.existsSync(path.join(dir, 'src'))) {
    fs.mkdirSync(dir, { recursive: true });
    execFileSync('sh', ['-c', `git archive ${c} src | tar -x -C "${dir}"`], { cwd: KOK });
    fs.writeFileSync(path.join(dir, 'package.json'), '{"type":"module"}');
  }
  return hikayeSatirlari(dir, id);
}
// keys: Set(kimlik). Dönen: { kimlik: { k, t, bolum, commit } }
async function metinKurtar(id, keys) {
  const bulunan = {};
  const bak = (m, c) => { for (const k of keys) if (!bulunan[k] && m.has(k)) bulunan[k] = { ...m.get(k), commit: c }; };
  bak(await hikayeSatirlari(KOK, id), 'calisma');
  if (Object.keys(bulunan).length < keys.size) {
    const commits = git('log', '--format=%h', '--', `src/stories/${id}`, `public/ses/${id}/manifest.json`).trim().split('\n').filter(Boolean);
    for (const c of commits) {
      if (Object.keys(bulunan).length >= keys.size) break;
      try { bak(await commitSatirlari(c, id), c); } catch (e) { console.error(`  ${id} ${c}: içe aktarılamadı (${String(e.message).slice(0, 80)})`); }
    }
  }
  return bulunan;
}

// ------------------------------------------------------------------ ses çözümleme
export function sureOlc(f) {
  return +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], { encoding: 'utf8' }).trim();
}
// ffmpeg silencedetect: [[baş, son]] (son Infinity: dosya sessizlikle bitiyor).
export function sessizlikOku(f, esik = -40, enAz = 0.07) {
  const r = spawnSync('ffmpeg', ['-hide_banner', '-nostats', '-i', f, '-af', `silencedetect=noise=${esik}dB:d=${enAz}`, '-f', 'null', '-'], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error('ffmpeg: ' + f);
  const log = r.stderr;
  const out = []; let s = null;
  for (const l of log.split('\n')) {
    let m = l.match(/silence_start: ([\d.]+)/); if (m) { s = +m[1]; continue; }
    m = l.match(/silence_end: ([\d.]+)/); if (m && s !== null) { out.push([s, +m[1]]); s = null; }
  }
  if (s !== null) out.push([s, Infinity]);
  return out;
}

// Hece ağırlığı: Türkçede hece sayısı ünlü sayısıdır; rakam ~1,5 hece.
const hece = s => (s.match(/[aeıioöuüâîûAEIİOÖUÜÂÎÛ]/g) || []).length + (s.match(/\d/g) || []).length * 1.5;

// metin: satırın ham metni; sure: dosya süresi; ss: sessizlikler [[baş, son]]. Dönen: { cumleler: [[m, bas, son]] | null, neden }
export function hizala(metin, sure, ss) {
  const cs = satirCumleleri(metin); if (!cs.length) return { cumleler: null, neden: 'metin yok' };
  let lead = 0, tail = sure;
  const ic = [];
  for (const [a, b] of ss) {
    if (a <= 0.03) { lead = Math.min(b, sure); continue; }
    if (b === Infinity || b >= sure - 0.03) { tail = a; continue; }
    ic.push([a, b]);
  }
  const ic2 = ic.filter(([a, b]) => a > lead && b < tail);
  const ilk = Math.max(0, lead - 0.04), sonK = Math.min(sure, tail + 0.08);
  if (cs.length === 1) return { cumleler: [[cs[0], yuvarla(ilk), yuvarla(sonK)]], neden: 'tek' };
  // Konuşma zamanı (sessizlikler çıkarılmış) içinde sessizliklerin oranı.
  const toplamKonusma = (tail - lead) - ic2.reduce((t, [a, b]) => t + (b - a), 0);
  if (toplamKonusma <= 0.3) return { cumleler: null, neden: 'kısa' };
  let gecen = 0, onceki = lead; const S = [];
  for (const [a, b] of ic2) { gecen += a - onceki; S.push({ f: gecen / toplamKonusma, a, b, d: b - a }); onceki = b; }
  // Metindeki duraklama yerleri (hece oranı): virgül vb. ve cümle sonları.
  const P = []; let toplamHece = 0;
  const parcalar = cs.map(c => { const h = []; let i0 = 0; const re = /[,;:]+|[.!?…]+/g; let m;
    while ((m = re.exec(c))) { if (m.index + m[0].length >= c.length) break; h.push([hece(c.slice(i0, m.index + m[0].length)), m[0]]); i0 = m.index + m[0].length; }
    h.push([hece(c.slice(i0)), 'son']); return h; });
  const heceTop = parcalar.flat().reduce((t, [h]) => t + h, 0); if (!heceTop) return { cumleler: null, neden: 'hece yok' };
  parcalar.forEach((h, ci) => h.forEach(([n, tur], j) => {
    toplamHece += n;
    const sinir = tur === 'son'; if (sinir && ci === cs.length - 1) return;
    P.push({ f: toplamHece / heceTop, sinir, ci, kuvvet: sinir ? 2 : /[.!?…]/.test(tur) ? 1.5 : 1 });
  }));
  // DP: P ve S sıralı eşleme. maliyet saniye cinsinden.
  const T = toplamKonusma, nP = P.length, nS = S.length, INF = 1e9;
  const dp = Array.from({ length: nP + 1 }, () => new Float64Array(nS + 1).fill(INF)), yol = Array.from({ length: nP + 1 }, () => new Int8Array(nS + 1));
  dp[0][0] = 0;
  const atlaP = p => (p.sinir ? 1.5 : 0.3), atlaS = s => 0.15 + 1.5 * s.d;
  for (let i = 0; i <= nP; i++) for (let j = 0; j <= nS; j++) {
    const v = dp[i][j]; if (v >= INF) continue;
    if (i < nP && j < nS) { const c = v + Math.abs(P[i].f - S[j].f) * T; if (c < dp[i + 1][j + 1]) { dp[i + 1][j + 1] = c; yol[i + 1][j + 1] = 1; } }
    if (i < nP) { const c = v + atlaP(P[i]); if (c < dp[i + 1][j]) { dp[i + 1][j] = c; yol[i + 1][j] = 2; } }
    if (j < nS) { const c = v + atlaS(S[j]); if (c < dp[i][j + 1]) { dp[i][j + 1] = c; yol[i][j + 1] = 3; } }
  }
  const es = new Map(); let i = nP, j = nS;
  while (i > 0 || j > 0) { const y = yol[i][j]; if (y === 1) { es.set(i - 1, j - 1); i--; j--; } else if (y === 2) i--; else j--; }
  const sinirlar = [];
  for (let k = 0; k < nP; k++) if (P[k].sinir) {
    if (!es.has(k)) return { cumleler: null, neden: 'cümle sonunda sessizlik yok' };
    const s = S[es.get(k)];
    if (Math.abs(P[k].f - s.f) * T > Math.max(0.7, 0.08 * T)) return { cumleler: null, neden: 'sessizlik tahmine uzak' };
    sinirlar.push(s);
  }
  if (sinirlar.length !== cs.length - 1) return { cumleler: null, neden: 'sınır sayısı' };
  // kesimler ve hız denetimi
  const out = []; let bas = ilk;
  const genelHiz = heceTop / T;
  for (let k = 0; k < cs.length; k++) {
    const s = sinirlar[k], son = s ? Math.min(s.a + 0.08, (s.a + s.b) / 2) : sonK;
    // cümlenin konuşma süresi (içindeki sessizlikler çıkarılmış)
    const konusma = (son - bas) - ic2.filter(([a, b]) => a >= bas && b <= son).reduce((t, [a, b]) => t + (b - a), 0);
    const h = hece(cs[k]), hiz = h / Math.max(0.05, konusma);
    if (h >= 3 && (hiz < genelHiz * 0.55 || hiz > genelHiz * 1.8)) return { cumleler: null, neden: 'cümle hızı tutarsız' };
    out.push([cs[k], yuvarla(bas), yuvarla(son)]);
    if (s) bas = Math.max(s.b - 0.05, (s.a + s.b) / 2);
  }
  return { cumleler: out, neden: 'sessizlik' };
}

// Önce -40 dB / 70 ms sessizliklerle; cümle arasında duraklama bulunamazsa daha duyarlı (-35 dB / 50 ms) ikinci deneme
// (ElevenLabs kısa cümleleri bazen çok kısa bir duraklamayla okuyor). İkisi de tutmazsa kayıt yalnızca bütün satırdır.
export function hizalaDosya(metin, sure, dosya) {
  let r = hizala(metin, sure, sessizlikOku(dosya, -40, 0.07));
  if (r.cumleler || r.neden === 'tek') return { ...r, esik: -40 };
  const r2 = hizala(metin, sure, sessizlikOku(dosya, -35, 0.05));
  return r2.cumleler ? { ...r2, esik: -35 } : { ...r, esik: null };
}
// Cümleleri bulunamamış kayıtları (--hepsi: bütün kayıtları) yeniden hizalar; metin ve süre arşivdeki gibi kalır.
export function yenidenHizala(kayitlar, hepsi) {
  let n = 0;
  for (const k of kayitlar) {
    if (k.cumleler && !hepsi) continue;
    const { cumleler, neden, esik } = hizalaDosya(k.metin, k.sure, path.join(SES, k.dosya));
    delete k.hizalama; delete k.esik; k.cumleler = cumleler;
    if (!cumleler) k.hizalama = neden; else { n++; if (esik !== -40) k.esik = esik; }
  }
  arsivYaz(kayitlar);
  return n;
}

// ------------------------------------------------------------------ kurulum
export async function kur() {
  const uretim = oku(path.join(KOK, 'scripts', 'ses_uretim.json'), {});
  const kayitlar = arsivOku(), var_ = new Set(kayitlar.map(k => k.dosya));
  const istatistik = {};
  for (const id of fs.readdirSync(SES).sort()) {
    const mf = path.join(SES, id, 'manifest.json'); if (!fs.existsSync(mf)) continue;
    const m = oku(mf, {}), yeni = Object.entries(m).filter(([, f]) => !var_.has(id + '/' + f));
    if (!yeni.length) continue;
    const metinler = await metinKurtar(id, new Set(yeni.map(([k]) => k)));
    const st = istatistik[id] = { kayit: 0, cumleli: 0, cumle: 0, metinsiz: 0, nedenler: {} };
    for (const [k, f] of yeni) {
      const x = metinler[k], dosya = path.join(SES, id, f), ses = uretim[id] && uretim[id][k];
      if (!x || !ses) { st.metinsiz++; console.error(`  ${id}/${f}: ${!x ? 'metni bulunamadı' : 'sesi bilinmiyor'}`); continue; }
      const sure = sureOlc(dosya);
      const { cumleler, neden, esik } = hizalaDosya(x.t, sure, dosya);
      const tur = x.k === '*' ? 'a' : 'k', ozel = tur === 'k' ? OZEL_SES[id + '.' + x.k] : undefined;
      const kayit = { dosya: id + '/' + f, ses, tur, hikaye: id, konusan: x.k, bolum: x.bolum, metin: x.t, sure: yuvarla(sure), kaynak: x.commit, cumleler };
      if (ozel) kayit.ozel = ozel;
      if (!cumleler) kayit.hizalama = neden; else if (esik !== -40) kayit.esik = esik;
      kayitlar.push(kayit); st.kayit++; if (cumleler) { st.cumleli++; st.cumle += cumleler.length; } else st.nedenler[neden] = (st.nedenler[neden] || 0) + 1;
    }
    console.log(id.padEnd(11), JSON.stringify(st));
  }
  arsivYaz(kayitlar);
  return kayitlar;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  let kayitlar = process.argv.includes('--kur') ? await kur() : arsivOku();
  if (process.argv.includes('--hizala')) console.log('cümlelerine bölünen kayıt: ' + yenidenHizala(kayitlar, process.argv.includes('--hepsi')));
  const dz = dizinleriYaz(kayitlar);
  const cumle = kayitlar.reduce((t, k) => t + (k.cumleler ? k.cumleler.length : 0), 0);
  console.log(`arşiv: ${kayitlar.length} kayıt, ${cumle} cümle (${kayitlar.filter(k => k.cumleler && k.cumleler.length > 1).length} kayıt cümlelerine bölündü); ${Object.keys(dz).length} ses dizini`);
}
