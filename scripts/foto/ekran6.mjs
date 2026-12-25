// 6. tur denetimi: iPhone 13 dikey, gerçek oyunda konuşma sahneleri (2 ve 3 kişilik, yakın plan, oyuncu seçimde).
//   node scripts/foto/ekran6.mjs <çıkış klasörü> [önek] [çekim adları, virgüllü]
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { preview } from 'vite';
import { playwright, KOK } from '../../test/yardim/tarayici.js';

const [cikis = 'ekran6', onek = '', secili = ''] = process.argv.slice(2);
mkdirSync(cikis, { recursive: true });
const CEKIM = [
  // ad, dünya, bölüm, mekân, ruh, kadro, konuşan, metin
  ['maslak_ofis', 'maslak', 0, 'ofis', '-', 'deniz,eda', 'eda', 'Sunum on dakika sonra. Slaytlar hâlâ bende değil.'],
  ['kurye_kafe', 'kurye', 0, 'kafe', '-', 'nazmi,tuba', 'nazmi', 'Kuryeye tekerlek falı bakılır mı?'],
  ['yali_gece', 'yali', 0, 'yali', 'gece', 'kenan,hatice', 'hatice', 'Bu evde herkes bir şey saklıyor Kenan.'],
  ['ekip_sokak3', 'ekip', 0, 'sokak', 'gece', 'cemil,zeynep', 'zeynep', 'Biri bir şey gördüyse, pencereden gördü.'],
  ['aidat_apartman3', 'aidat', 0, 'apartman', 'gece', 'ferruh,gulseren,burak', 'ferruh', 'Bu ay da aidat toplanmazsa asansör durur.'],
  ['kombi_ev', 'kombi', 0, 'ev', 'gece', 'selin,kaan', 'selin', 'Kombi yine sustu. Bu sefer ben aramıyorum.'],
  ['ekmek_iskele', 'ekmek', 0, 'iskele', '-', 'doruk,gamze', 'gamze', 'İlk vapur kaçtı, ikinciye ekmek yetişmez.'],
  ['firar_bahce', 'firar', 0, 'bahce', '-', 'haluk,nebahat', 'nebahat', 'Kapı açık kalmış. Kimse bir şey duymamış.'],
  ['dukkan_sokak3', 'dukkan', 0, 'sokak', '-', 'hikmet,riza,melis', 'hikmet', 'Dükkânı kapatırsak mahalle ne der?'],
  ['ailegrubu_ev', 'ailegrubu', 0, 'ev', '-', 'anneanne,alaz', 'anneanne', 'Gel otur şöyle, bir çay koyayım.']
];
const pw = await playwright();
const sv = await preview({ root: KOK, configFile: join(KOK, 'vite.config.js'), logLevel: 'silent', preview: { port: 0, host: '127.0.0.1' } });
const adres = sv.resolvedUrls.local[0];
const t = await pw.chromium.launch({ args: ['--mute-audio'] });
try {
  const ctx = await t.newContext({ ...pw.devices['iPhone 13'], locale: 'tr-TR' });
  await ctx.addInitScript(() => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false })); });
  for (const [ad, wid, ei, set, mood, kadro, konusan, metin] of CEKIM) {
    if (secili && !secili.split(',').includes(ad)) continue;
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
    await s.addStyleTag({ content: '#gorsel{display:none!important} #play.tel.telgor #tel{display:none!important} .fgezi{display:none!important}' });
    await s.waitForFunction(() => { const f = window.__senaryo.fotoDurum && window.__senaryo.fotoDurum(); return !f || f.hazir !== false; }, null, { timeout: 20000 }).catch(() => {});
    await s.waitForTimeout(3000);
    // ara çekim (mekân gezisi) bitene ve kutular hazır olana kadar
    await s.waitForFunction(() => { const f = window.__senaryo.fotoDurum(); return Object.values(f.kutular).every(k => !k.gor || k.hazir); }, null, { timeout: 40000, polling: 500 }).catch(() => console.warn('bekleme doldu'));
    await s.waitForTimeout(2500);
    await s.screenshot({ path: join(cikis, `${onek}${ad}.png`) });
    console.log(ad, JSON.stringify(await s.evaluate(() => { try { return window.__senaryo.fotoDurum(); } catch (e) { return String(e); } })).slice(0, 400));
    await s.close();
  }
  // oyuncu seçimde: ilk seçime kadar ilerlenir
  if (!secili || secili.split(',').includes('secim')) {
    const s = await ctx.newPage();
    await s.goto(adres + '?foto');
    await s.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 60000 });
    await s.evaluate(() => { const S = window.__senaryo, w = S.WORLDS.find(x => x.id === 'maslak'); if (w.sezonlar) S.startEpisode(w, 0, 'yeni'); else S.startWorld(w, true); });
    await s.waitForTimeout(2500);
    for (let i = 0; i < 80; i++) {
      if (await s.evaluate(() => !!document.querySelector('#choices button'))) break;
      await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(250);
    }
    await s.addStyleTag({ content: '#gorsel{display:none!important}' });
    await s.waitForTimeout(6000);
    await s.screenshot({ path: join(cikis, `${onek}secim.png`) });
    console.log('secim'); await s.close();
  }
  await ctx.close();
} finally { await t.close(); await new Promise(ok => sv.httpServer.close(ok)); }
