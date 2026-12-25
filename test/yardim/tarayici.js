// Tarayıcı testleri için ortak yardımcılar (Playwright + headless chromium).
// Playwright projenin bağımlılığı değildir: önce yerel paket, sonra PLAYWRIGHT_YOLU, sonra global kurulum denenir.
// Bulunamazsa (ya da chromium çalışmazsa) testler atlanır; `playwright install` çağrılmaz.
import { execSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const KOK = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

let pw = undefined;
export async function playwright() {
  if (pw !== undefined) return pw;
  const adaylar = ['playwright'];
  if (process.env.PLAYWRIGHT_YOLU) adaylar.push(pathToFileURL(process.env.PLAYWRIGHT_YOLU).href);
  try { const g = execSync('npm root -g', { stdio: ['ignore', 'pipe', 'ignore'] }).toString().trim(); const y = join(g, 'playwright', 'index.mjs'); if (existsSync(y)) adaylar.push(pathToFileURL(y).href); } catch (e) { /* npm yok */ }
  for (const a of adaylar) { try { const m = await import(a); pw = m.chromium ? m : m.default; if (pw && pw.chromium) return pw; } catch (e) { /* sıradaki */ } }
  return (pw = null);
}

// Chromium başlatılabiliyor mu (tarayıcı indirilmemişse null).
export async function tarayiciAc(args = []) {
  const p = await playwright(); if (!p) return null;
  try { return await p.chromium.launch({ args: ['--autoplay-policy=no-user-gesture-required', '--mute-audio', ...args] }); } catch (e) { return null; }
}

// Vite geliştirme sunucusu (kaynaktan; derleme gerekmez).
export async function sunucuAc() {
  const { createServer } = await import('vite');
  const s = await createServer({ root: KOK, configFile: join(KOK, 'vite.config.js'), logLevel: 'silent', server: { port: 0, host: '127.0.0.1', hmr: false, watch: null } });
  await s.listen();
  const adres = s.resolvedUrls.local[0];
  return { adres, kapat: () => s.close() };
}

// Yayındaki gibi derlenmiş site (vite build + vite preview). public/ kopyalanmaz (700 MB): içindekiler derleme
// klasörüne bağlantı olarak konur. Bellek ölçümü için: geliştirme sunucusunun yüzlerce kaynak modülü ve kaynak
// metinleri sayfanın belleğine eklenmez.
export async function uretimSunucuAc(cikti) {
  const { build, preview } = await import('vite');
  const { mkdtempSync, readdirSync, symlinkSync, rmSync } = await import('node:fs');
  const { tmpdir } = await import('node:os');
  const dir = cikti || mkdtempSync(join(tmpdir(), 'senaryo-uretim-'));
  await build({ root: KOK, configFile: join(KOK, 'vite.config.js'), logLevel: 'warn', build: { outDir: dir, emptyOutDir: true, copyPublicDir: false } });
  for (const ad of readdirSync(join(KOK, 'public'))) { try { symlinkSync(join(KOK, 'public', ad), join(dir, ad)); } catch (e) { /* var */ } }
  const s = await preview({ root: KOK, configFile: join(KOK, 'vite.config.js'), logLevel: 'silent', build: { outDir: dir }, preview: { port: 0, host: '127.0.0.1' } });
  const adres = s.resolvedUrls.local[0];
  return { adres, kapat: async () => { await new Promise(r => s.httpServer.close(r)); if (!cikti) rmSync(dir, { recursive: true, force: true }); } };
}

export const CIHAZLAR = {
  masaustu: { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 },
  telefon: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  // küçük telefon (iPhone SE) ve yatay telefon (iPhone 13 yan çevrilmiş)
  telefon_se: { viewport: { width: 375, height: 667 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  telefon_yatay: { viewport: { width: 844, height: 390 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  android: { viewport: { width: 412, height: 915 }, deviceScaleFactor: 2.625, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36' }
};

// Profil ve ayarlarla hazır bir sayfa (avatar ekranı atlanır).
export async function sayfaAc(tarayici, cihaz = 'masaustu', { ayar = {}, initScript = null } = {}) {
  const ctx = await tarayici.newContext({ ...CIHAZLAR[cihaz], locale: 'tr-TR' });
  // Geliştirme sunucusu ~400 ayrı modül sunar (yayındaki derlenmiş site birkaç dosya): sayfa normalde ~5 sn'de yüklenir,
  // makine yüklüyken 'load' olayı 30 sn'lik varsayılanı aşabiliyor. Asıl hazır olma sinyali bolumBaslat'taki
  // window.__senaryo beklemesidir; sayfa açılışı için 90 sn tanınır.
  ctx.setDefaultNavigationTimeout(90000);
  await ctx.addInitScript(([a]) => {
    try { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify(a)); } catch (e) { /* yok say */ }
  }, [ayar]);
  if (initScript) await ctx.addInitScript(initScript);
  const sayfa = await ctx.newPage();
  sayfa.hatalar = [];
  sayfa.on('pageerror', e => sayfa.hatalar.push(e.message));
  return sayfa;
}
