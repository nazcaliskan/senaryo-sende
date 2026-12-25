// Kamera denetimi: iPhone 13 dikey, gerçek akışta anlatıcı anları (yönetmenin seçtiği çekimle). ANLAR=ad1,ad2 ile süzülür.
//   node scripts/foto/ekran_kamera.mjs <çıkış klasörü> [önek] [kök klasör (öncesi için temiz bir çalışma ağacı)]
// Her an: dünya, bölüm, düğüm, satır sırası. Önce düğüme gidilir, satıra kadar ilerlenir; kare oturunca çekilir.
import { mkdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { createServer } from 'vite';
import { playwright, KOK } from '../../test/yardim/tarayici.js';

const [cikis = 'docs/ekran/kamera', onek = '', kok = KOK] = process.argv.slice(2);
mkdirSync(cikis, { recursive: true });
const SADECE = process.env.ANLAR ? process.env.ANLAR.split(',') : null;
const ANLAR = [
  ['yali_b1_koku', 'yali', 0, 'b1', 3],
  ['yali_b1_sandalye', 'yali', 0, 'b1', 11],
  ['maslak_a3_saat', 'maslak', 0, 'a3', 5],
  ['ekip_a2_saffet', 'ekip', 0, 'a2', 17],
  ['yali_b1k_ikili', 'yali', 0, 'b1k', 1]
];
const pw = await playwright();
const sv = await createServer({ root: resolve(kok), configFile: join(resolve(kok), 'vite.config.js'), logLevel: 'silent', server: { port: 0, host: '127.0.0.1', hmr: false, watch: null } });
await sv.listen();
const adres = sv.resolvedUrls.local[0];
const t = await pw.chromium.launch({ args: ['--mute-audio'] });
try {
  const ctx = await t.newContext({ ...pw.devices['iPhone 13'], locale: 'tr-TR' });
  await ctx.addInitScript(() => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false, tepki: false })); });
  for (const [ad, wid, ei, dugum, satir] of ANLAR) {
    if (SADECE && !SADECE.includes(ad)) continue;
    const s = await ctx.newPage();
    s.on('pageerror', e => console.warn('sayfa hatası:', e.message));
    await s.goto(adres + '?foto');
    await s.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 90000 });
    await s.evaluate(([wid, ei]) => { const S = window.__senaryo, w = S.WORLDS.find(x => x.id === wid); if (w.sezonlar) S.startEpisode(w, +ei, 'yeni'); else S.startWorld(w, true); }, [wid, ei]);
    // açılış (soğuk açılış, bölüm kartı) oturduktan sonra düğüme atlanır
    await s.waitForFunction(() => !!window.__senaryo.state().node, null, { timeout: 30000 });
    await s.waitForTimeout(6000);   // "Yeni görev" kartı kapansın
    await s.evaluate(d => window.__senaryo.goNode(d), dugum);
    await s.waitForTimeout(600);
    // kuruluş planı ve satırlar: hedef satıra gelinceye kadar dokun
    for (let i = 0; i < 120; i++) {
      const yer = await s.evaluate(() => { const x = window.__senaryo, st = x.state(); return { k: st.kurulus, i: st.lineI, n: st.node && Object.keys(x.S.ep.nodes).find(k => x.S.ep.nodes[k] === st.node) }; });
      if (yer.n === dugum && !yer.k && yer.i === satir) break;
      if (yer.n !== dugum) { if (i < 3) { await s.evaluate(d => window.__senaryo.goNode(d), dugum); await s.waitForTimeout(600); continue; } console.warn(ad, 'düğüm değişti:', yer.n); break; }
      await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(yer.k ? 300 : 160);
    }
    await s.addStyleTag({ content: '#gorsel{display:none!important}' });
    await s.waitForFunction(() => { const f = window.__senaryo.fotoDurum(); return Object.values(f.kutular).every(k => !k.gor || k.hazir); }, null, { timeout: 40000, polling: 500 }).catch(() => console.warn('bekleme doldu'));
    await s.waitForTimeout(3500);
    await s.screenshot({ path: join(cikis, `${onek}${ad}.png`) });
    const f = await s.evaluate(() => { const f = window.__senaryo.fotoDurum(), st = window.__senaryo.state(); return { lineI: st.lineI, metin: document.getElementById('text').textContent.slice(0, 60), cekim: f.cekim, gezi: f.gezi, gorunen: Object.entries(f.kutular).filter(([, v]) => v.gor).map(([k]) => k) }; });
    console.log(ad, JSON.stringify(f));
    await s.close();
  }
  await ctx.close();
} finally { await t.close(); await sv.close(); }
