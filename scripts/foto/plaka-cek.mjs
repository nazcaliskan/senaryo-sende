// Mekânları Blender'a aktarır: tarayıcıda (headless Chromium, vite geliştirme sunucusu) mekân kurulur, GLB + ışık
// bilgisi olarak dışa verilir (plaka-sayfa.js). Mekânda kullanılan Poly Haven dokularının 2K özgünleri indirilir
// (CC0; ASSETS.md). Çıktı: <çıkış>/sahne/<mekân>.glb, <mekân>.json; <çıkış>/ph/<doku>/<doku>_{diff,nor_gl,arm}_2k.jpg
//   node scripts/foto/plaka-cek.mjs <çıkış> [mekân ...]
import { mkdirSync, writeFileSync, existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { execFileSync } from 'node:child_process';
import { tarayiciAc, sunucuAc } from '../../test/yardim/tarayici.js';
import { SET_ADLARI } from '../../src/scene/sets/index.js';

const OUT = process.argv[2] || '/tmp/foto';
const setler = process.argv.slice(3).filter(a => SET_ADLARI.includes(a));
mkdirSync(join(OUT, 'sahne'), { recursive: true }); mkdirSync(join(OUT, 'ph'), { recursive: true });

// curl (ortamın vekil sunucu ayarlarını kullanır)
async function indir(url, yol) {
  if (existsSync(yol)) return true;
  try { execFileSync('curl', ['-sSfL', '-o', yol, url], { stdio: ['ignore', 'ignore', 'ignore'] }); return true; } catch (e) { return false; }
}
async function phDoku(id) {
  const d = join(OUT, 'ph', id); mkdirSync(d, { recursive: true });
  for (const [tur, yedek] of [['diff', null], ['nor_gl', null], ['arm', 'rough']]) {
    const ok = await indir(`https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/${id}/${id}_${tur}_2k.jpg`, join(d, `${id}_${tur}_2k.jpg`));
    if (!ok && yedek) await indir(`https://dl.polyhaven.org/file/ph-assets/Textures/jpg/2k/${id}/${id}_${yedek}_2k.jpg`, join(d, `${id}_${yedek}_2k.jpg`));
    if (!ok && !yedek) console.warn('Poly Haven dokusu yok:', id, tur);
  }
}

// Poly Haven modeli (glTF, 1K dokular): dosya listesi API'den, gltf + bin + dokular <çıkış>/phm/<kimlik>/
export async function phModel(id, cozunurluk = '1k') {
  const d = join(OUT, 'phm', id); mkdirSync(d, { recursive: true });
  const liste = join(d, 'dosyalar.json');
  if (!(await indir('https://api.polyhaven.com/files/' + id, liste))) return null;
  const g = JSON.parse(readFileSync(liste, 'utf8')).gltf[cozunurluk].gltf;
  const yol = join(d, g.url.split('/').pop());
  await indir(g.url, yol);
  for (const [ic, b] of Object.entries(g.include || {})) { mkdirSync(join(d, ic.split('/').slice(0, -1).join('/')), { recursive: true }); await indir(b.url, join(d, ic)); }
  return yol;
}
// kartlı ağaçların yerine konan gerçek ağaçlar
export const AGACLAR = ['island_tree_01', 'jacaranda_tree', 'tree_small_02', 'island_tree_02'];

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
      await p.goto(sv.adres + '?k2d');
      await p.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 120000 });
      r = await p.evaluate(async ad => (await import('/scripts/foto/plaka-sayfa.js')).hazirla(ad), ad);
    } finally { await ctx.close().catch(() => {}); }
    writeFileSync(join(OUT, 'sahne', ad + '.glb'), Buffer.from(r.glb, 'base64'));
    const { glb, ...bilgi } = r; writeFileSync(join(OUT, 'sahne', ad + '.json'), JSON.stringify(bilgi, null, 1));
    for (const id of r.dokular) await phDoku(id);
    if (r.agaclar && r.agaclar.length) for (const id of AGACLAR) await phModel(id);
    console.log(ad, Math.round(glb.length * 0.75 / 1024) + ' KB GLB,', r.isiklar.length + ' ışık,', r.dokular.length + ' doku,', r.modeller.length + ' model, ' + r.silinen + ' hile ayıklandı,', ((Date.now() - t0) / 1000).toFixed(0) + ' sn');
  }
} finally { await tarayici.close(); await sv.kapat(); }
