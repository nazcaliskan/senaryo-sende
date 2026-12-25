// 6. tur denetimi: her mekânda bir "ara" mini oyununun ekran görüntüsü (iPhone 13 dikey): noktalar fotoğraftaki eşyalara
// oturuyor mu. node scripts/foto/ekran6-ara.mjs <çıkış klasörü> [mekân,...]
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { preview } from 'vite';
import { playwright, KOK } from '../../test/yardim/tarayici.js';
import { WORLDS } from '../../src/stories/index.js';
import { episodesOf, playable } from '../../src/engine/episodes.js';

const [cikis = 'ekran6ara', secili = ''] = process.argv.slice(2);
mkdirSync(cikis, { recursive: true });
const hedef = {};
for (const w of WORLDS) episodesOf(w).forEach((ep, ei) => {
  if (!playable(ep)) return;
  for (const [id, n] of Object.entries(ep.nodes || {})) {
    if (!n.oyun || n.oyun.tur !== 'ara') continue;
    const set = n.set || ep.set;
    if (!hedef[set] && (!secili || secili.split(',').includes(set))) hedef[set] = { wid: w.id, ei, id };
  }
});
const pw = await playwright();
const sv = await preview({ root: KOK, configFile: join(KOK, 'vite.config.js'), logLevel: 'silent', preview: { port: 0, host: '127.0.0.1' } });
const adres = sv.resolvedUrls.local[0];
const t = await pw.chromium.launch({ args: ['--mute-audio'] });
try {
  const ctx = await t.newContext({ ...pw.devices['iPhone 13'], locale: 'tr-TR' });
  await ctx.addInitScript(() => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false })); });
  for (const [set, h] of Object.entries(hedef)) {
    const s = await ctx.newPage();
    await s.goto(adres + '?foto');
    await s.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 60000 });
    await s.evaluate(([wid, ei]) => { const S = window.__senaryo, w = S.WORLDS.find(x => x.id === wid); if (w.sezonlar) S.startEpisode(w, +ei, 'yeni'); else S.startWorld(w, true); }, [h.wid, h.ei]);
    await s.waitForTimeout(2500);
    await s.evaluate(id => window.__senaryo.goNode(id), h.id);
    for (let i = 0; i < 60; i++) {
      if (await s.evaluate(() => document.getElementById('play') && document.getElementById('play').classList.contains('oyunda'))) break;
      await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(300);
    }
    await s.addStyleTag({ content: '.fgezi{display:none!important}' });
    await s.waitForTimeout(4000);
    await s.screenshot({ path: join(cikis, set + '.png') });
    console.log(set, h.wid, h.ei, h.id);
    await s.close();
  }
  await ctx.close();
} finally { await t.close(); await new Promise(ok => sv.httpServer.close(ok)); }
