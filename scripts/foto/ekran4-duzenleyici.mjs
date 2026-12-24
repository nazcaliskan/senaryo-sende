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
  ['k12_kendi', 'k', 'k12', null, null, null], ['k12_tisort_kot', 'k', 'k12', 'tisort', 'kot', null], ['k12_blazer_etek', 'k', 'k12', 'blazer', 'etek', null],
  ['k12_mont_haki_kizil', 'k', 'k12', 'mont', 'haki', '#b4472a'], ['k18_elbise', 'k', 'k18', 'elbise', null, null], ['k15_kazak_sort_sari', 'k', 'k15', 'kazak', 'sort', '#dcb77a'],
  ['e01_kendi', 'e', 'e01', null, null, null], ['e01_gomlek_kumas', 'e', 'e01', 'gomlek', 'kumas', null], ['e01_kapusonlu_esofman', 'e', 'e01', 'kapusonlu', 'esofman', null],
  ['e06_ceket_chino', 'e', 'e06', 'ceket', 'chino', null], ['e29_mont_kot_gri', 'e', 'e29', 'mont', 'kot', '#a8a4a0'], ['e04_atlet_sort', 'e', 'e04', 'atlet', 'sort', null]
];
const pw = await playwright();
const sv = await preview({ root: KOK, configFile: join(KOK, 'vite.config.js'), logLevel: 'silent', preview: { port: 0, host: '127.0.0.1' } });
const adres = sv.resolvedUrls.local[0];
const t = await pw.chromium.launch({ args: ['--mute-audio'] });
const hatalar = [];
try {
  for (const [ad, cins, av3, ustK, altK, sac3] of CEKIM) {
    const ctx = await t.newContext({ ...pw.devices['iPhone 15'], locale: 'tr-TR' });
    await ctx.addInitScript(([cins, av3, ustK, altK, sac3]) => {
      const k2 = { _v: 1, cins, av3, ...(ustK ? { ustK } : {}), ...(altK ? { altK } : {}), ...(sac3 ? { sac3 } : {}) };
      localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: cins === 'e' ? 'b' : 'h', k2 }));
      localStorage.setItem('senaryo_ayar', JSON.stringify({ muzik: 0, efekt: 0, anlatici: 0, oto: false, seslendirme: false }));
    }, [cins, av3, ustK, altK, sac3]);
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
    if (ad === 'k12_blazer_etek') await s.screenshot({ path: join(cikis, ad + '_sekme.png'), fullPage: true });
    await ctx.close();
  }
} finally { await t.close(); sv.httpServer.close(); }
console.log('HATALAR', JSON.stringify(hatalar));
