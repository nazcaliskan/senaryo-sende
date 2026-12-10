// Güvence katmanı görüntüleri: her mekânın (src/scene/sets) karakter olmadan, yüksek kalitede alınmış birer görüntüsü.
// Çıktı: public/arka/<mekân>_y.webp (yatay, masaüstü kadrajı) ve <mekân>_d.webp (dikey, telefon kadrajı).
// Oyun bunları tuvalin arkasına CSS arka planı olarak koyar (src/scene/arka.js); WebGL çizemezse mekân yine görünür.
// Kullanım: node scripts/arka-cek.mjs [mekân ...]     (Playwright + headless chromium gerekir; tarayıcı indirmez)
import sharp from 'sharp';
import { mkdirSync, statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tarayiciAc, sunucuAc, KOK } from '../test/yardim/tarayici.js';
import { SET_ADLARI } from '../src/scene/sets/index.js';

const CIKTI = join(KOK, 'public', 'arka');
const KADRAJ = {
  y: { viewport: { width: 1600, height: 900 }, deviceScaleFactor: 1, kalite: 90 },
  d: { viewport: { width: 430, height: 932 }, deviceScaleFactor: 2, kalite: 88 }
};
const istenen = process.argv.slice(2).filter(a => SET_ADLARI.includes(a));
const setler = istenen.length ? istenen : SET_ADLARI;

mkdirSync(CIKTI, { recursive: true });
async function cek(set, ad, k, dosya) {
  const t0 = Date.now();
  const ctx = await tarayici.newContext({ viewport: k.viewport, deviceScaleFactor: k.deviceScaleFactor });
  try {
    await ctx.addInitScript(() => {
      localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz' }));
      localStorage.setItem('senaryo_ayar', JSON.stringify({ kalite: 'yuksek', karakter: '3d', muzik: 0, efekt: 0, anlatici: 0 }));
    });
    const p = await ctx.newPage();
    p.on('pageerror', e => console.warn('sayfa hatası:', e.message));
    await p.goto(sv.adres + '?k3d');
    await p.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 120000 });
    // Yalnızca mekân: arayüz, karakter katmanları ve oyuncunun avatarı gizli; kamera oyun içi kadrajda.
    await p.addStyleTag({ content: 'body > *:not(#stage) { display: none !important; }' });
    await p.evaluate(set => { const s = window.__senaryo; s.S.yedekYok = true; s.S.playing = true; s.S.speaker = null; s.loadSet(set); s.setMood(); }, set);
    await p.waitForFunction(() => !document.getElementById('gl').classList.contains('bekliyor'), null, { timeout: 180000 });
    await p.waitForTimeout(6000);                                   // HDRI, yansıma probu ve ruh hâli geçişi otursun
    const y = await p.evaluate(() => window.__senaryo.yedekDurum());
    if (y.yedek) throw new Error(set + ': oyun güvence katmanına geçti (' + y.neden + '), görüntü alınamaz');
    const png = await p.screenshot({ timeout: 120000, animations: 'disabled' });
    await sharp(png).webp({ quality: k.kalite, effort: 6 }).toFile(dosya);
    console.log(dosya.replace(KOK + '/', ''), Math.round(statSync(dosya).size / 1024) + ' KB', ((Date.now() - t0) / 1000).toFixed(1) + ' sn');
  } finally { await ctx.close().catch(() => {}); }
}
const sv = await sunucuAc();
const tarayici = await tarayiciAc(['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']);
if (!tarayici) { console.error('Chromium başlatılamadı (Playwright tarayıcısı yok).'); process.exit(1); }
try {
  // Her mekân yeni bir sayfada çekilir (önceki mekânların belleği birikmez; sayfa çökerse bir kez daha denenir).
  for (const [ad, k] of Object.entries(KADRAJ)) for (const set of setler) {
    const dosya = join(CIKTI, set + '_' + ad + '.webp');
    if (!istenen.length && existsSync(dosya)) continue;          // hepsi istenince var olanlar atlanır (yarıda kalırsa sürer)
    for (let deneme = 1; ; deneme++) {
      try { await cek(set, ad, k, dosya); break; }
      catch (e) { if (deneme >= 3) throw e; console.warn(set + '_' + ad + ': yeniden deneniyor (' + e.message.split('\n')[0] + ')'); }
    }
  }
} finally { await tarayici.close(); await sv.kapat(); }
