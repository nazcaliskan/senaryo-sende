// Sahne kurgulu ekran görüntüsü (belge ve kilometre taşı karşılaştırmaları): bir hikâyenin kadrosuyla istenen mekân,
// ruh hâli, sahnedeki karakterler ve konuşan satırı.
//   node scripts/foto/ekran2.mjs <çıkış.png> <dünya> <bölüm> <mekân> <ruh|-> <karakterler,virgüllü> [konuşan] [metin] [cihaz=telefon] [görünüm=foto]
import { tarayiciAc, sunucuAc } from '../../test/yardim/tarayici.js';

const [cikis, wid, ei, set, mood, kadro, konusan = '', metin = '', cihaz = 'telefon', gor = 'foto'] = process.argv.slice(2);
const CIHAZ = {
  telefon: { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true,
    userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1' },
  masaustu: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 2 }
}[cihaz];
const sv = await sunucuAc();
const t = await tarayiciAc(gor === 'k3d' ? ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] : []);
try {
  const ctx = await t.newContext({ ...CIHAZ, locale: 'tr-TR' });
  await ctx.addInitScript(() => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false })); });
  const s = await ctx.newPage();
  s.on('pageerror', e => console.warn('sayfa hatası:', e.message));
  await s.goto(sv.adres + '?' + gor);
  await s.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 60000 });
  await s.evaluate(([wid, ei]) => { const S = window.__senaryo, w = S.WORLDS.find(x => x.id === wid); if (w.sezonlar) S.startEpisode(w, +ei, 'yeni'); else S.startWorld(w, true); }, [wid, ei]);
  await s.waitForTimeout(2500);
  for (let i = 0; i < 3; i++) { await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(400); }
  // ilk düğümün satırı: altyazı kutusu görünür kalsın, sahne bizim kurgumuzla değişsin
  await s.evaluate(([set, mood, kadro, konusan, metin]) => {
    const S = window.__senaryo; S.loadSet(set); S.setMood(mood === '-' ? null : mood); S.stageCast(kadro.split(',').filter(Boolean));
    S.S.speaker = konusan || null; S.satirGoster(konusan || null, metin, mood === '-' ? null : mood);
    if (metin) { const w = document.getElementById('who'), x = document.getElementById('text'); if (konusan) { w.textContent = konusan[0].toLocaleUpperCase('tr-TR') + konusan.slice(1); w.className = ''; } x.textContent = metin; }
  }, [set, mood, kadro, konusan, metin]);
  await s.addStyleTag({ content: '#gorsel{display:none!important} #play.tel.telgor #tel{display:none!important}' });   // önceki satırın görsel kartı kurguya ait değil
  await s.waitForTimeout(gor === 'k3d' ? 15000 : 4500);
  await s.screenshot({ path: cikis });
  console.log(cikis);
} finally { await t.close(); await sv.kapat(); }
