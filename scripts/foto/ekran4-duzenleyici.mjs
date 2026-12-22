// 4. tur: fotogerçekçi düzenleyicide saç rengi ve kıyafet seçimi ekran görüntüleri (iPhone 15 dikey).
//   node scripts/foto/ekran4-duzenleyici.mjs <çıkış klasörü>   (önce npm run build)
// Her çekimde profil (avatar av3, kıyafet kiy3, saç rengi sac3) yerel depoya yazılır, düzenleyici açılır.
import { mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { preview } from 'vite';
import { playwright, KOK } from '../../test/yardim/tarayici.js';

const [cikis = 'ekran4'] = process.argv.slice(2);
mkdirSync(cikis, { recursive: true });
const CEKIM = [
  ['k12_kendi', 'k', 'k12', null, null], ['k12_sari', 'k', 'k12', null, '#dcb77a'], ['k12_kizil', 'k', 'k12', null, '#b4472a'], ['k12_siyah', 'k', 'k12', null, '#141010'],
  ['k12_ofis', 'k', 'k12', 'ofis', null], ['k12_mont', 'k', 'k12', 'mont', '#7a4a2a'], ['k18_gunluk_siyah', 'k', 'k18', 'gunluk', '#141010'], ['k15_sik_gri', 'k', 'k15', 'sik', '#a8a4a0'],
  ['e01_ofis', 'e', 'e01', 'ofis', null], ['e01_spor_sari', 'e', 'e01', 'spor', '#c08a4e'], ['e06_sik', 'e', 'e06', 'sik', null], ['e29_mont_gri', 'e', 'e29', 'mont', '#a8a4a0']
];
const pw = await playwright();
const sv = await preview({ root: KOK, configFile: join(KOK, 'vite.config.js'), logLevel: 'silent', preview: { port: 0, host: '127.0.0.1' } });
const adres = sv.resolvedUrls.local[0];
const t = await pw.chromium.launch({ args: ['--mute-audio'] });
const hatalar = [];
try {
  for (const [ad, cins, av3, kiy3, sac3] of CEKIM) {
    const ctx = await t.newContext({ ...pw.devices['iPhone 15'], locale: 'tr-TR' });
    await ctx.addInitScript(([cins, av3, kiy3, sac3]) => {
      const k2 = { _v: 1, cins, av3, ...(kiy3 ? { kiy3 } : {}), ...(sac3 ? { sac3 } : {}) };
      localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: cins === 'e' ? 'b' : 'h', k2 }));
      localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false }));
    }, [cins, av3, kiy3, sac3]);
    const s = await ctx.newPage();
    s.on('pageerror', e => hatalar.push(ad + ': ' + e.message));
    await s.goto(adres + '?foto');
    await s.waitForFunction(() => window.__senaryo, null, { timeout: 60000 });
    await s.evaluate(() => window.__senaryo.openProfil()); await s.waitForTimeout(4500);
    await s.screenshot({ path: join(cikis, ad + '.png') });
    // yüze yakın (saç rengi) ve kıyafet sekmesi
    await s.getByRole('button', { name: 'Yüze yaklaş' }).click().catch(() => {}); await s.waitForTimeout(2500);
    await s.screenshot({ path: join(cikis, ad + '_yuz.png') });
    await s.getByRole('button', { name: 'Kıyafet', exact: true }).first().click().catch(() => {}); await s.waitForTimeout(800);
    if (ad === 'k12_ofis') await s.screenshot({ path: join(cikis, ad + '_sekme.png'), fullPage: true });
    await ctx.close();
  }
} finally { await t.close(); sv.httpServer.close(); }
console.log('HATALAR', JSON.stringify(hatalar));
