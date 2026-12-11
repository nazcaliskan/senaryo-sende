// Mekânların ortam kapatma atlaslarını fırınlar: tarayıcıda mekân kurulur ve dışa aktarılır (sayfa.js), Blender 4.5 Cycles
// ile fırınlanır (firinla.py), WebP'ye çevrilir. Çıktı: public/sahne/firin/<mekân>.webp (1024, gri) + <mekân>.json (yerleşim).
// Kullanım: node scripts/firin/firinla.mjs [mekân ...]   (BLENDER=blender yolu; FIRIN_ORNEK=örnek sayısı)
import sharp from 'sharp';
import { mkdirSync, writeFileSync, statSync, mkdtempSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { tarayiciAc, sunucuAc, KOK } from '../../test/yardim/tarayici.js';
import { SET_ADLARI } from '../../src/scene/sets/index.js';

const CIKTI = join(KOK, 'public', 'sahne', 'firin'), GECICI = process.env.FIRIN_GECICI || mkdtempSync(join(tmpdir(), 'firin-'));
const BLENDER = process.env.BLENDER || 'blender', ORNEK = Number(process.env.FIRIN_ORNEK || 64), S = Number(process.env.FIRIN_BOYUT || 1024), CIKIS_S = 1024;
const setler = process.argv.slice(2).filter(a => SET_ADLARI.includes(a));
mkdirSync(CIKTI, { recursive: true });

const sv = await sunucuAc();
const tarayici = await tarayiciAc(['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']);
if (!tarayici) { console.error('Chromium başlatılamadı.'); process.exit(1); }
try {
  for (const ad of setler.length ? setler : SET_ADLARI) {
    const t0 = Date.now();
    const ctx = await tarayici.newContext({ viewport: { width: 800, height: 600 } });
    let r;
    try {
      const p = await ctx.newPage();
      p.on('pageerror', e => console.warn('sayfa hatası:', e.message));
      await ctx.addInitScript(() => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz' })); localStorage.setItem('senaryo_ayar', JSON.stringify({ karakter: '2d', muzik: 0, efekt: 0, anlatici: 0 })); });
      await p.goto(sv.adres);
      await p.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 120000 });
      r = await p.evaluate(async ([ad, S]) => (await import('/scripts/firin/sayfa.js')).hazirla(ad, S), [ad, S]);
    } finally { await ctx.close().catch(() => {}); }
    const glb = join(GECICI, ad + '.glb'), png = join(GECICI, ad + '.png');
    writeFileSync(glb, Buffer.from(r.glb, 'base64')); writeFileSync(join(GECICI, ad + '.isik.json'), JSON.stringify(r.isik));
    execFileSync(BLENDER, ['-b', '--factory-startup', '-P', join(KOK, 'scripts', 'firin', 'firinla.py'), '--', glb, png, String(S), String(ORNEK), join(GECICI, ad + '.isik.json')], { stdio: ['ignore', 'inherit', 'inherit'] });
    const dosya = join(CIKTI, ad + '.webp');
    // 1024 (ya da 2048'de fırınlanıp 1024'e inilir); hafif bulanıklık kalan örnekleme gürültüsünü alır.
    await sharp(png).greyscale().resize(CIKIS_S, CIKIS_S, { kernel: 'lanczos3' }).blur(S > CIKIS_S ? 0.8 : 1.0).webp({ quality: 82, effort: 6 }).toFile(dosya);
    const man = { ...r.man, yuz: Object.fromEntries(Object.entries(r.man.yuz).map(([k, v]) => [k, v])) };
    writeFileSync(join(CIKTI, ad + '.json'), JSON.stringify(man));
    console.log(ad, r.aday + ' ağ,', r.engel + ' engel, yoğunluk ' + r.man.yogunluk + ' tx/m,',
      Math.round(statSync(dosya).size / 1024) + ' KB + ' + Math.round(statSync(join(CIKTI, ad + '.json')).size / 1024) + ' KB json,', ((Date.now() - t0) / 1000).toFixed(0) + ' sn');
  }
} finally { await tarayici.close(); await sv.kapat(); }
