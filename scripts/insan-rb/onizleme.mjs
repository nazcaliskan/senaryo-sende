// Düzenleyicinin kişi galerisi için avatar önizlemeleri (public/insan/<id>/onizleme.webp, 144x192): bütün avatarlar
// geliştirme galerisinde (galeri.html?ornek=avatar&yakin) oyundaki malzeme ve ışıkla çizilir, hücreler kırpılır.
// Playwright + chromium gerekir (yazılım WebGL'i yeterli). Kullanım: node scripts/insan-rb/onizleme.mjs
import sharp from 'sharp';
import { tarayiciAc, sunucuAc } from '../../test/yardim/tarayici.js';
const KOL = 10, HW = 216, HH = 288;
const t = await tarayiciAc(['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']);
if (!t) { console.error('chromium yok'); process.exit(1); }
const sv = await sunucuAc();
try {
  const ctx = await t.newContext({ viewport: { width: KOL * HW, height: 6 * HH }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  await p.goto(sv.adres + 'galeri.html?ornek=avatar&yakin&kol=' + KOL);
  await p.waitForFunction(() => window.__galeriHazir, null, { timeout: 300000 });
  await p.waitForTimeout(3000);
  const { kol, satir, adlar } = await p.evaluate(() => window.__izgara());
  await p.setViewportSize({ width: kol * HW, height: satir * HH }); await p.evaluate(() => { document.getElementById('bilgi').style.display = 'none'; }); await p.waitForTimeout(2500);
  const png = await p.screenshot();
  for (let i = 0; i < adlar.length; i++) {
    const x = (i % kol) * HW, y = Math.floor(i / kol) * HH;
    await sharp(png).extract({ left: x, top: y, width: HW, height: HH }).resize(144, 192).webp({ quality: 78 }).toFile('public/insan/' + adlar[i] + '/onizleme.webp');
  }
  console.log('önizleme', adlar.length);
} finally { await t.close(); await sv.kapat(); }
