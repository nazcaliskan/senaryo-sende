// Gerçek tarayıcıda "sabırsız izleyici" botu (iPhone 15): altyazı tamamen göründükten sonra okuma süresi
// (0,3 sn + kelime başına 0,2 sn) + 1 sn içinde ekran değişmezse dokunur. Seçimlerde ilk seçenek. Dokunuş ve süre sayılır.
// Kullanım: node scripts/akis/sabirsiz.mjs test/yardim kurye 1 240 [seslendirme 0/1]   (bölüm sırası 0'dan)
const [YARDIM, wid, ei, sn, ses] = process.argv.slice(2);
const kok = new URL('../../', import.meta.url), yol = y => (y.startsWith('/') ? 'file://' + y : new URL(y.replace(/^\.\//, ''), kok).href);
const { sunucuAc, tarayiciAc, playwright } = await import(yol(YARDIM + '/tarayici.js'));
const { bolumBaslat } = await import(yol(YARDIM + '/oynat.js'));
const pw = await playwright(); const sv = await sunucuAc(); const t = await tarayiciAc(['--disable-webgl', '--autoplay-policy=no-user-gesture-required']);
const ctx = await t.newContext({ ...pw.devices['iPhone 15'], locale: 'tr-TR' });
await ctx.addInitScript(([s]) => { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify({ seslendirme: s === '1', muzik: 0, efekt: 0 })); }, [ses || '0']);
const p = await ctx.newPage(); const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
await p.goto(sv.adres); await p.waitForTimeout(1500); await p.touchscreen.tap(195, 400).catch(() => {});
await bolumBaslat(p, wid, +ei);
const bas = Date.now(); let son = '', sayilan = '', degisti = Date.now(), dokunus = 0, karar = 0, ekran = 0, kelimeler = 0;
while (Date.now() - bas < +sn * 1000) {
  const d = await p.evaluate(() => { const s = window.__senaryo, st = s.state(); return { m: document.getElementById('text').textContent, typing: st.typing, w: st.waitingChoice, busy: st.busy, end: document.getElementById('bolumSonu').classList.contains('on') }; });
  if (d.end) break;
  if (d.w) { await p.waitForTimeout(700); const ok = await p.evaluate(() => { const b = document.querySelector('#choices.on button:not(#ipucu)'); if (b) b.click(); return !!b; }); if (ok) karar++; await p.waitForTimeout(400); continue; }
  // yeni altyazı (öncekinin devamı değil): okumaya ilk harfiyle başlanır (yazılma okumadan hızlı)
  if (d.m !== son) { if (!d.m.startsWith(son) || !son) { degisti = Date.now(); if (d.m) { ekran++; } } son = d.m; if (!d.typing && d.m) kelimeler += 0; }
  if (!d.typing && d.m && d.m !== sayilan) { sayilan = d.m; kelimeler += (d.m.match(/[\p{L}\p{N}]+/gu) || []).length; }
  const sabir = (0.3 + (d.m.match(/[\p{L}\p{N}]+/gu) || []).length * 0.2 + 1.0) * 1000;
  if (d.m && !d.typing && !d.busy && Date.now() - degisti > sabir) { await p.touchscreen.tap(195, 560); dokunus++; degisti = Date.now(); }
  await p.waitForTimeout(100);
}
const dk = (Date.now() - bas) / 60000;
console.log(JSON.stringify({ wid, ei: +ei + 1, ses: ses === '1', sure_dk: +dk.toFixed(2), dokunus, dokunus_dk: +(dokunus / dk).toFixed(1), karar, ekran, kelime_dk: Math.round(kelimeler / dk), hatalar: hatalar.length }));
await t.close(); await sv.kapat();
