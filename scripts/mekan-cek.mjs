// Mekân karşılaştırma görüntüleri (önce/sonra): karakter ve arayüz olmadan, oyun içi kadrajda.
// Kullanım: node scripts/mekan-cek.mjs <etiket> [--cihaz telefon|masaustu|ikisi] [--dsf 1|2] [--mood ad] [mekân ...]
// Çıktı: docs/ekran/mekan/<etiket>/<mekân>_<cihaz>.jpg
//   telefon : 390x844, iPhone kimliği (oyunun iOS hattı: post-processing yok, HDRI yok, hafif kalite)
//   masaustu: 1600x900, otomatik kalite yerine 'yuksek' (gerçek masaüstü GPU'sundaki görünüm)
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { tarayiciAc, sunucuAc, KOK, CIHAZLAR } from '../test/yardim/tarayici.js';
import { SET_ADLARI } from '../src/scene/sets/index.js';

const arg = process.argv.slice(2);
const etiket = arg[0] && !arg[0].startsWith('--') && !SET_ADLARI.includes(arg[0]) ? arg.shift() : 'deneme';
const al = (ad, vars) => { const i = arg.indexOf('--' + ad); if (i < 0) return vars; const v = arg[i + 1]; arg.splice(i, 2); return v; };
const firinD = al('firin', null), cihazSec = al('cihaz', 'ikisi'), dsf = Number(al('dsf', 1)), mood = al('mood', null);
const setler = arg.filter(a => SET_ADLARI.includes(a));
const CIKTI = join(KOK, 'docs', 'ekran', 'mekan', etiket);
mkdirSync(CIKTI, { recursive: true });

const KADRAJ = {
  telefon: { ...CIHAZLAR.telefon, deviceScaleFactor: dsf, kalite: null },
  masaustu: { viewport: { width: 1600, height: 900 }, deviceScaleFactor: dsf, kalite: 'yuksek' }
};
const cihazlar = cihazSec === 'ikisi' ? ['telefon', 'masaustu'] : [cihazSec];

async function cek(set, ad) {
  const { kalite, ...k } = KADRAJ[ad], t0 = Date.now();
  const ctx = await tarayici.newContext({ ...k, locale: 'tr-TR' });
  try {
    await ctx.addInitScript(q => {
      localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz' }));
      localStorage.setItem('senaryo_ayar', JSON.stringify(Object.assign({ karakter: '3d', muzik: 0, efekt: 0, anlatici: 0 }, q ? { kalite: q } : {})));
    }, kalite);
    const p = await ctx.newPage();
    p.on('pageerror', e => console.warn('sayfa hatası:', e.message));
    p.on('console', m => { if (m.type() === 'warning' || m.type() === 'error') console.warn('  [' + set + '] ' + m.text().slice(0, 200)); });
    await p.goto(sv.adres + '?k3d');
    await p.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 120000 });
    await p.addStyleTag({ content: 'body > *:not(#stage) { display: none !important; }' });
    await p.evaluate(([set, mood]) => { const s = window.__senaryo; s.S.yedekYok = true; s.S.playing = true; s.S.speaker = null; s.loadSet(set); s.setMood(mood || undefined); }, [set, mood]);
    await p.waitForFunction(() => !document.getElementById('gl').classList.contains('bekliyor'), null, { timeout: 180000 });
    if (firinD !== null) await p.evaluate(async v => { const f = await import('/src/scene/firin.js'); if (Number(v) > 1) f.FIRIN.goster.value = 1; else f.FIRIN.direkt.value = f.FIRIN.dolayli.value = Number(v); window.__senaryo.setMood(); }, firinD);
    await p.waitForTimeout(7000);
    const y = await p.evaluate(() => ({ y: window.__senaryo.yedekDurum(), k: window.__senaryo.kaliteAdi(), h: window.__senaryo.hatDurumu().hat }));
    if (y.y.yedek) throw new Error(set + ': güvence katmanına geçti (' + y.y.neden + ')');
    const png = await p.screenshot({ timeout: 120000, animations: 'disabled' });
    const dosya = join(CIKTI, set + '_' + ad + '.jpg');
    await sharp(png).jpeg({ quality: 86, mozjpeg: true }).toFile(dosya);
    console.log(dosya.replace(KOK + '/', ''), y.k, y.h, ((Date.now() - t0) / 1000).toFixed(1) + ' sn');
  } finally { await ctx.close().catch(() => {}); }
}

const sv = await sunucuAc();
const tarayici = await tarayiciAc(['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']);
if (!tarayici) { console.error('Chromium başlatılamadı.'); process.exit(1); }
try {
  for (const set of setler.length ? setler : SET_ADLARI) for (const ad of cihazlar) {
    for (let deneme = 1; ; deneme++) {
      try { await cek(set, ad); break; } catch (e) { if (deneme >= 2) { console.warn('ATLANDI', set, ad, e.message.split('\n')[0]); break; } }
    }
  }
} finally { await tarayici.close(); await sv.kapat(); }
