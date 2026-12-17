// Avatar düzenleyicisinin ekran görüntüsü (fotogerçekçi biçim): node scripts/foto/ekran-duzen.mjs <çıkış.png> [avatar] [ten3] [ust3]
import { tarayiciAc, sunucuAc } from '../../test/yardim/tarayici.js';
const [cikis, av = 'k12', ten = '', ust = ''] = process.argv.slice(2);
const sv = await sunucuAc(); const t = await tarayiciAc([]);
try {
  const ctx = await t.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'tr-TR' });
  await ctx.addInitScript(([av, ten, ust]) => {
    localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h', cins: av[0] === 'k' ? 'k' : 'e', k2: { cins: av[0] === 'k' ? 'k' : 'e', av3: av, ten3: ten || null, ust3: ust || null } }));
    localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false }));
  }, [av, ten, ust]);
  const s = await ctx.newPage(); s.on('pageerror', e => console.warn('sayfa hatası:', e.message));
  await s.goto(sv.adres + '?foto');
  await s.waitForFunction(() => window.__senaryo && window.__senaryo.openProfil, null, { timeout: 60000 });
  await s.waitForTimeout(1500);
  await s.evaluate(() => window.__senaryo.openProfil());
  await s.waitForTimeout(6000);
  if (process.env.YAKIN) { await s.click('#pYakin'); await s.waitForTimeout(2500); }
  await s.screenshot({ path: cikis }); console.log(cikis);
} finally { await t.close(); await sv.kapat(); }
