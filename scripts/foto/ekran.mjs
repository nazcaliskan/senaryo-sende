// Fotogerçekçi biçimin ekran görüntüleri (geliştirme ve belge): bir hikâyenin bir düğümüne gidilir, istenen satıra kadar
// ilerlenir, ekran alınır.
//   node scripts/foto/ekran.mjs <çıkış.png> <dünya> <bölüm> <düğüm> [satır=0] [cihaz=telefon|masaustu] [görünüm=foto|k3d|k2d] [mood]
import { tarayiciAc, sunucuAc } from '../../test/yardim/tarayici.js';

const [cikis, wid, ei, dugum, satir = '0', cihaz = 'telefon', gor = 'foto', mood = ''] = process.argv.slice(2);
const CIHAZ = {
  telefon: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  masaustu: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }
}[cihaz];
const sv = await sunucuAc();
const ag = gor === 'k3d' ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : [];
const t = await tarayiciAc(ag);
try {
  const ctx = await t.newContext({ ...CIHAZ, locale: 'tr-TR' });
  await ctx.addInitScript(() => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false })); });
  const s = await ctx.newPage();
  s.on('pageerror', e => console.warn('sayfa hatası:', e.message));
  await s.goto(sv.adres + '?' + gor);
  await s.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 60000 });
  await s.evaluate(([wid, ei, dugum]) => { const S = window.__senaryo, w = S.WORLDS.find(x => x.id === wid); if (w.sezonlar) S.startEpisode(w, +ei, 'yeni'); else S.startWorld(w, true); setTimeout(() => S.goNode(dugum), 300); }, [wid, ei, dugum]);
  await s.waitForTimeout(4000);
  for (let i = 0; i < +satir; i++) { await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(250); await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(350); }
  if (mood) await s.evaluate(m => window.__senaryo.setMood(m), mood);
  await s.waitForTimeout(3500);
  await s.screenshot({ path: cikis });
  console.log(cikis, JSON.stringify(await s.evaluate(() => window.__senaryo.fotoDurum && window.__senaryo.fotoDurum())));
} finally { await t.close(); await sv.kapat(); }
