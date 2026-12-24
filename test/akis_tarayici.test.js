// "Dizi gibi" akış, tarayıcıda (iPhone kadrajı, WebGL kapalı, fotogerçekçi biçim): mekâna girişte kuruluş planı
// (geniş plaka kayarak gezilir, alt yazıda zaman), ilk altyazı plan bitmeden gelir, dokunuş planı geçer; uzun satır
// parça parça akar; konuşan değişince kamera keser; araya girme çipleri belirir, seçilince "Sen" balonu ve sayaç,
// dokunulmazsa kendiliğinden kaybolur ve akış hiç durmaz. Playwright/chromium yoksa atlanır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tarayiciAc, sunucuAc, sayfaAc } from './yardim/tarayici.js';
import { bolumBaslat } from './yardim/oynat.js';

const durum = s => s.evaluate(() => { const x = window.__senaryo, st = x.state(), f = x.fotoDurum();
  return { gezi: f.gezi && f.gezi.tur, baslik: f.baslik, kurulus: st.kurulus, lineI: st.lineI, pI: st.pI, parcaN: st.parcaN, node: st.node && Object.keys(x.S.ep.nodes).find(k => x.S.ep.nodes[k] === st.node),
    metin: document.getElementById('text').textContent, tepki: !!document.querySelector('#tepki.on'), secildi: !!document.querySelector('#tepki.secildi'), tepkiler: st.tepkiler, aci: f.cekim.aci, waiting: st.waitingChoice }; });

test('iPhone: kuruluş planı, altyazı parçaları, kesme ve araya girme çipleri; akış durmaz', async t => {
  const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    const s = await sayfaAc(tarayici, 'telefon', { ayar: { muzik: 0, efekt: 0, seslendirme: false, hiz: 'hizli' } });
    await s.goto(sv.adres); await bolumBaslat(s, 'kurye', 1);
    // 2. bölüm soğuk açılışla (g2soguk) ve "Önceki bölümde" kartıyla başlar; kuruluş planı asıl ilk düğümde (b0) sınanır
    await s.waitForFunction(() => window.__senaryo.S.playing, null, { timeout: 30000 });
    await s.evaluate(() => window.__senaryo.goNode('b0'));
    // 1) kuruluş planı: geniş plaka gezilir, alt yazı "Saat dört yirmi", ilk altyazı biraz bekler
    let d, t0 = Date.now(), kurulusGoruldu = false;
    while (Date.now() - t0 < 20000) { d = await durum(s); if (d.gezi === 'kurulus' && d.node === 'b0') { kurulusGoruldu = true; break; } await s.waitForTimeout(100); }
    assert.ok(kurulusGoruldu, 'kuruluş planı görünmedi: ' + JSON.stringify(d));
    assert.equal(d.baslik, 'Saat dört yirmi');
    assert.equal(d.metin, '', 'kuruluş planında altyazı henüz yok');
    // 2) ilk altyazı plan sürerken gelir (bindirme), ilk satır iki parça
    t0 = Date.now(); while (Date.now() - t0 < 6000) { d = await durum(s); if (d.metin.length >= 20) break; await s.waitForTimeout(100); }
    assert.ok(d.metin.startsWith('Saat dört yirmi.') && d.parcaN === 2 && d.pI === 0, JSON.stringify(d));
    // parça kendiliğinden ilerler (dokunmadan)
    t0 = Date.now(); while (Date.now() - t0 < 8000) { d = await durum(s); if (d.pI === 1 || d.lineI > 0) break; await s.waitForTimeout(150); }
    assert.ok(d.pI === 1 || d.lineI > 0, 'ikinci parça kendiliğinden gelmedi');
    // 3) dokunmadan akış: çip görünür, kendiliğinden kaybolur; sonra bir çip seçilir
    let goruldu = 0, secilen = false, kayboldu = false, oncekiTepki = false, adim = new Set();
    t0 = Date.now();
    while (Date.now() - t0 < 120000 && !(secilen && kayboldu)) {
      d = await durum(s); adim.add(d.node + ':' + d.lineI);
      if (d.waiting) { await s.evaluate(() => { const b = document.querySelector('#choices button') || document.querySelector('#oyun.on .oy-gec, #oyun.on .oy-devam'); if (b) b.click(); }); await s.waitForTimeout(500); continue; }   // mini oyun: Geç
      if (d.tepki && !oncekiTepki) goruldu++;
      if (!d.tepki && oncekiTepki && !secilen) kayboldu = true;           // ilki dokunulmadan söndü
      if (d.tepki && kayboldu && !secilen && !d.secildi) {
        const once = d.tepkiler;
        await s.evaluate(() => document.querySelector('#tepki .tp').click()); await s.waitForTimeout(200);
        d = await durum(s); assert.ok(d.secildi && d.tepkiler === once + 1, 'seçim: ' + JSON.stringify(d));
        assert.ok(await s.evaluate(() => /^Sen /.test(document.querySelector('#tepki .tp-sen').textContent)));
        secilen = true;
      }
      oncekiTepki = d.tepki; await s.waitForTimeout(150);
    }
    assert.ok(goruldu >= 2 && kayboldu && secilen, `çipler: görüldü ${goruldu}, söndü ${kayboldu}, seçildi ${secilen}`);
    assert.ok(adim.size > 8, 'akış durmadan ilerledi: ' + adim.size);
    // 4) bir sonraki mekâna geçişte dokunuş kuruluş planını geçer
    await s.evaluate(() => { const x = window.__senaryo; x.goNode('b1'); });
    t0 = Date.now(); while (Date.now() - t0 < 8000) { d = await durum(s); if (d.kurulus) break; await s.waitForTimeout(80); }
    if (d.kurulus) { await s.evaluate(() => window.__senaryo.advance()); await s.waitForTimeout(150); d = await durum(s); assert.ok(!d.kurulus && d.metin.length > 0 || d.lineI === 0, 'dokunuş planı geçmedi: ' + JSON.stringify(d)); }
    assert.deepEqual(s.hatalar, []);
  } finally { await tarayici.close(); await sv.kapat(); }
});

test('masaüstü: konuşan değişince kamera keser (açı değişir), ara planda geniş plaka gezilir', async t => {
  const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    const s = await sayfaAc(tarayici, 'masaustu', { ayar: { muzik: 0, efekt: 0, seslendirme: false, hiz: 'hizli', tepki: false } });
    await s.goto(sv.adres); await bolumBaslat(s, 'yali', 0);
    let kesme = 0, ara = 0, son = 0, d, t0 = Date.now(), tepki = false;
    while (Date.now() - t0 < 90000 && (kesme < 1 || ara < 1)) {
      d = await durum(s);
      if (d.aci > son + 0.02) kesme++; son = d.aci;
      if (d.gezi === 'ara') ara++;
      if (d.tepki) tepki = true;
      if (d.waiting) await s.evaluate(() => document.querySelector('#choices button').click());
      await s.waitForTimeout(120);
    }
    assert.ok(kesme >= 1, 'kesme yok'); assert.ok(ara >= 1, 'ara plan yok');
    assert.equal(tepki, false, 'Ayarlar > Araya girme kapalıyken çip çıkmaz');
    assert.deepEqual(s.hatalar, []);
  } finally { await tarayici.close(); await sv.kapat(); }
});
