// iPhone 15 (Playwright devices['iPhone 15'], dikey ve yatay) konuşma sahnesi ekran görüntüleri — 3. tur önce/sonra.
// Derlenmiş oyunu (dist) vite preview ile açar; her çekimde mekân, ruh hâli, kadro ve konuşan satırı kurgulanır.
//   node scripts/foto/ekran3.mjs <çıkış klasörü> [önek] [yön: d|y|dy]
// Ayrıca her çekimden konuşanın yüzü çevresinde cihaz pikseliyle bir yakın kesit (<ad>_yuz.png) çıkarılır.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { preview } from 'vite';
import { playwright, KOK } from '../../test/yardim/tarayici.js';

const [cikis = 'ekran3', onek = '', yonler = 'dy'] = process.argv.slice(2);
mkdirSync(cikis, { recursive: true });
const CEKIM = [
  // ad, dünya, bölüm, mekân, ruh, kadro, konuşan, metin
  ['maslak_ofis', 'maslak', 0, 'ofis', '-', 'deniz,eda', 'eda', 'Sunum on dakika sonra. Slaytlar hâlâ bende değil.'],
  ['kurye_kafe', 'kurye', 0, 'kafe', 'gece', 'nazmi,tuba', 'nazmi', 'Kız, kuryeye tekerlek falı bakılır mı? Her şeyi tekerlekli çocuğun.'],
  ['yali_salon', 'yali', 0, 'yali', 'gergin', 'kenan,hatice', 'hatice', 'Bu evde herkes bir şey saklıyor Kenan. Sen de.'],
  ['ekip_sokak', 'ekip', 0, 'sokak', 'yagmur', 'cemil,zeynep', 'zeynep', 'Bu yağmurda kimse dışarı çıkmaz. Biri bir şey gördüyse, pencereden gördü.']
];
const pw = await playwright();
const sv = await preview({ root: KOK, configFile: join(KOK, 'vite.config.js'), logLevel: 'silent', preview: { port: 0, host: '127.0.0.1' } });
const adres = sv.resolvedUrls.local[0];
const t = await pw.chromium.launch({ args: ['--mute-audio'] });
try {
  for (const yon of yonler) {
    const cihaz = { ...pw.devices[yon === 'y' ? 'iPhone 15 landscape' : 'iPhone 15'] };
    const ctx = await t.newContext({ ...cihaz, locale: 'tr-TR' });
    await ctx.addInitScript(() => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false })); });
    for (const [ad, wid, ei, set, mood, kadro, konusan, metin] of CEKIM) {
      const s = await ctx.newPage();
      s.on('pageerror', e => console.warn('sayfa hatası:', e.message));
      await s.goto(adres + '?foto');
      await s.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 60000 });
      await s.evaluate(([wid, ei]) => { const S = window.__senaryo, w = S.WORLDS.find(x => x.id === wid); if (w.sezonlar) S.startEpisode(w, +ei, 'yeni'); else S.startWorld(w, true); }, [wid, ei]);
      await s.waitForTimeout(2500);
      for (let i = 0; i < 3; i++) { await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(400); }
      await s.evaluate(([set, mood, kadro, konusan, metin]) => {
        const S = window.__senaryo; S.loadSet(set); S.setMood(mood === '-' ? null : mood); S.stageCast(kadro.split(',').filter(Boolean));
        S.S.speaker = konusan || null; S.satirGoster(konusan || null, metin, mood === '-' ? null : mood);
        const w = document.getElementById('who'), x = document.getElementById('text');
        if (konusan) { w.textContent = konusan[0].toLocaleUpperCase('tr-TR') + konusan.slice(1); w.className = ''; } x.textContent = metin;
      }, [set, mood, kadro, konusan, metin]);
      await s.addStyleTag({ content: '#gorsel{display:none!important} #play.tel.telgor #tel{display:none!important}' });
      await s.waitForTimeout(5000);
      const dosya = join(cikis, `${onek}${ad}_${yon}.png`);
      await s.screenshot({ path: dosya });
      // konuşanın yüzü: kutunun tuvalinden göz konumu (bildirimdeki 'goz') ekrana çevrilir
      const r = await s.evaluate(k => {
        const el = document.querySelector(`.fk[data-k="${k}"] .fcv`); if (!el) return null;
        const b = el.getBoundingClientRect(); return { x: b.left, y: b.top, w: b.width, h: b.height, cw: el.width, ch: el.height, dpr: devicePixelRatio };
      }, konusan);
      if (r) {
        const B = await s.evaluate(() => fetch('./foto/kisi.json').then(x => x.json()));
        const kim = Object.keys(B).find(k => k.endsWith('.' + konusan) && k.startsWith(wid + '.'));
        const g = kim && B[kim].goz, gx = g ? r.x + r.w * (g[0] / B[kim].w) : r.x + r.w / 2, gy = g ? r.y + r.h * (g[1] / B[kim].h) : r.y + r.h * 0.2;
        const yw = r.w * 0.42, yh = yw * 1.15;
        await s.screenshot({ path: join(cikis, `${onek}${ad}_${yon}_yuz.png`), clip: { x: Math.max(0, gx - yw / 2), y: Math.max(0, gy - yh * 0.4), width: yw, height: yh } });
        console.log(dosya, 'tuval', r.cw + 'x' + r.ch, 'ekranda', Math.round(r.w) + 'x' + Math.round(r.h), 'css px; cihaz px/tuval px =', (r.h * r.dpr / r.ch).toFixed(2));
      }
      await s.close();
    }
    await ctx.close();
  }
} finally { await t.close(); await new Promise(ok => sv.httpServer.close(ok)); }
