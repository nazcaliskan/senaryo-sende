// Mekân başına indirme boyutu: her mekân boş bir sayfada (iPhone hattı) yüklenir, /sahne/ altından gelen dosyalar toplanır.
// Kullanım: node scripts/mekan-boyut.mjs [mekân ...]
import { statSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { tarayiciAc, sunucuAc, KOK, CIHAZLAR } from '../test/yardim/tarayici.js';
import { SET_ADLARI } from '../src/scene/sets/index.js';

const setler = process.argv.slice(2).filter(a => SET_ADLARI.includes(a));
const sv = await sunucuAc();
const tarayici = await tarayiciAc(['--use-angle=swiftshader', '--enable-unsafe-swiftshader']);
const kb = b => (b / 1024).toFixed(0);
try {
  // Her mekân iki kez yüklenir: iPhone hattı (512 px dokular, 8 bit küp ortam haritası) ve masaüstü yüksek kalite (1K dokular, HDRI).
  // Menünün arkasındaki ilk mekân (ilkMekan) ölçümü karıştırmasın diye başka mekân modülleri engellenir.
  const olc = async (set, cihaz) => {
    const ctx = await tarayici.newContext(cihaz === 'telefon' ? { ...CIHAZLAR.telefon, deviceScaleFactor: 1 } : { viewport: { width: 1280, height: 800 } });
    await ctx.route(/\/src\/scene\/sets\/[a-z][a-z_]*\.js/, r => { const y = new URL(r.request().url()).pathname; return y.endsWith('/' + set + '.js') || y.endsWith('/index.js') ? r.continue() : r.fulfill({ contentType: 'text/javascript', body: 'export default { async kur() {} };' }); });
    const p = await ctx.newPage(), dosyalar = new Set();
    p.on('request', r => { const u = new URL(r.url()); if (u.pathname.startsWith('/sahne/')) dosyalar.add(u.pathname); });
    await ctx.addInitScript(k => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz' })); localStorage.setItem('senaryo_ayar', JSON.stringify(Object.assign({ karakter: '2d', muzik: 0, efekt: 0, anlatici: 0 }, k ? { kalite: k } : {}))); }, cihaz === 'telefon' ? null : 'yuksek');
    await p.goto(sv.adres + '?k2d', { timeout: 180000 });
    await p.waitForFunction(() => window.__senaryo && window.__senaryo.WORLDS, null, { timeout: 120000 });
    await p.evaluate(set => { const s = window.__senaryo; s.S.yedekYok = true; s.loadSet(set); }, set);
    await p.waitForTimeout(10000);
    await ctx.close();
    let top = 0; const tur = {};
    for (const d of dosyalar) { const f = join(KOK, 'public', d); if (!existsSync(f)) continue; const b = statSync(f).size; top += b; const t = d.split('/')[2]; tur[t] = (tur[t] || 0) + b; }
    if (process.env.LISTE) console.log([...dosyalar].join('\n'));
    return { top, tur };
  };
  for (const set of setler.length ? setler : SET_ADLARI) {
    const t = await olc(set, 'telefon'), m = await olc(set, 'masaustu');
    console.log(set.padEnd(16), 'telefon', kb(t.top).padStart(5), 'KB  masaüstü', kb(m.top).padStart(5), 'KB  (telefon: ' + Object.entries(t.tur).map(([k, v]) => k + ' ' + kb(v)).join(', ') + ')');
  }
} finally { await tarayici.close(); await sv.kapat(); }
