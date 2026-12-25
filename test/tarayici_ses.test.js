// Seslendirme (tarayıcı testi): 1. bölümlerde satırlar gerçekten ElevenLabs dosyalarından (public/ses/<id>/*.mp3) çalar;
// iOS kimliğinde <audio> yolu, masaüstünde Web Audio (AudioBufferSource) yolu kullanılır; tarayıcının robotik konuşma
// sentezi (speechSynthesis) hiçbir koşulda çağrılmaz, seslendirilmemiş bölümde de. Playwright/chromium yoksa atlanır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tarayiciAc, sunucuAc, sayfaAc } from './yardim/tarayici.js';
import { bolumBaslat } from './yardim/oynat.js';

// speechSynthesis.speak çağrılarını sayan init betiği
const tts = () => { window.__tts = 0; try { const s = window.speechSynthesis; if (s) { const o = s.speak.bind(s); s.speak = u => { window.__tts++; return o(u); }; } } catch (e) { /* yok */ } };

// yeter(): beklenen çalma görüldü mü (sayfada çalışır). Sabit bekleme yerine buna bakılır: yüklü makinede sayfa
// yavaşlar, satırlar geç akar; gerçek cihazda koşul birkaç saniyede sağlanır. En çok BEKLE_SINIR ms beklenir.
const BEKLE_SINIR = 40000;
async function oyna(tarayici, sv, cihaz, wid, ei, yeter) {
  const sayfa = await sayfaAc(tarayici, cihaz, { ayar: { muzik: 0, efekt: 0 }, initScript: tts });
  const mp3 = [];
  sayfa.on('response', r => { if (/\/ses\/[^/]+\/[0-9a-f]{8}\.mp3$/.test(r.url())) mp3.push([r.url(), r.status()]); });
  await sayfa.goto(sv.adres + '?k2d');
  await bolumBaslat(sayfa, wid, ei);
  const dokun = () => (cihaz === 'masaustu' ? sayfa.mouse.click(200, 300) : sayfa.touchscreen.tap(120, 300));
  await dokun();                                                  // ilk kullanıcı hareketi: ses kilidi açılır
  // Birkaç satır kendiliğinden aksın, sonra birkaç satır dokunarak geçilsin (bölüm başındaki seslendirilmemiş
  // soğuk açılış satırları da geçilip seslendirilmiş satırlara ulaşılır).
  await sayfa.waitForTimeout(9000);
  for (let i = 0; i < 14; i++) { await dokun(); await sayfa.waitForTimeout(700); }
  // Seslendirilmiş satırlar kendiliğinden aksın: en az 9 sn, beklenen çalma görülene dek (en çok BEKLE_SINIR).
  await sayfa.waitForTimeout(9000);
  await sayfa.waitForFunction(yeter, null, { timeout: BEKLE_SINIR, polling: 250 }).catch(() => { /* iddialar raporlar */ });
  const ist = await sayfa.evaluate(() => Object.assign({ tts: window.__tts }, window.__senaryo.sesIstatistik));
  await sayfa.context().close();
  return { ist, mp3 };
}

test('seslendirme: mp3 dosyaları çalar (iOS: <audio>, masaüstü: Web Audio), robotik TTS hiç çağrılmaz', async t => {
  const tarayici = await tarayiciAc();
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    const ios = await oyna(tarayici, sv, 'telefon', 'yali', 0, () => window.__senaryo.sesIstatistik.html >= 2);
    t.diagnostic('iOS: ' + JSON.stringify(ios.ist) + ' istek ' + ios.mp3.length);
    assert.ok(ios.mp3.length >= 2 && ios.mp3.every(([, s]) => s === 200 || s === 206), 'ElevenLabs dosyaları indi: ' + JSON.stringify(ios.mp3.slice(0, 3)));
    assert.ok(ios.ist.html >= 2, 'iOS kimliğinde <audio> ile çaldı');
    assert.equal(ios.ist.tts, 0, 'speechSynthesis çağrılmadı');
    assert.match(ios.ist.son, /\/ses\/yali\/[0-9a-f]{8}\.mp3$/);

    const ms = await oyna(tarayici, sv, 'masaustu', 'masa', 0, () => window.__senaryo.sesIstatistik.webaudio >= 2);
    t.diagnostic('masaüstü: ' + JSON.stringify(ms.ist) + ' istek ' + ms.mp3.length);
    assert.ok(ms.ist.webaudio >= 2, 'masaüstünde AudioBufferSource ile çaldı');
    assert.equal(ms.ist.tts, 0);

    // Seslendirilmemiş bölüm (yali 2): satırlar sessiz akar, robotik ses yok.
    const sessiz = await oyna(tarayici, sv, 'telefon', 'yali', 1, () => window.__senaryo.sesIstatistik.sessiz >= 3);
    t.diagnostic('seslendirilmemiş: ' + JSON.stringify(sessiz.ist));
    assert.equal(sessiz.ist.tts, 0, 'seslendirilmemiş bölümde de TTS yok');
    assert.ok(sessiz.ist.sessiz >= 3, 'satırlar sessiz aktı');
  } finally { await tarayici.close(); await sv.kapat(); }
});

// Ses arşivi (cümle düzeyi): satırın iki cümlesi iki ayrı kayıttan, sırayla çalar. iOS kimliğinde <audio> (parçanın
// başına sarar, sonunda durur, sonraki dosyaya geçer), masaüstünde Web Audio (AudioBufferSource.start(t, baş, süre)).
async function cumleDuzeyi(tarayici, sv, cihaz, metin) {
  const sayfa = await sayfaAc(tarayici, cihaz, { ayar: { muzik: 0, efekt: 0 }, initScript: tts });
  const mp3 = [];
  sayfa.on('response', r => { if (/\/ses\/[^/]+\/[0-9a-f]{8}\.mp3/.test(r.url())) mp3.push([r.url(), r.status()]); });
  // Oyun yüklenmeden, yalnızca ses modülüyle boş bir sayfa: oyunun yükleme işi zamanlayıcıları geciktirmesin.
  await sayfa.goto(sv.adres + 'sw.js');
  await sayfa.evaluate(async () => { window.__m = await import('/src/audio/anlatici.js'); });
  await (cihaz === 'masaustu' ? sayfa.mouse.click(5, 5) : sayfa.touchscreen.tap(5, 5));   // ses kilidi
  const r = await sayfa.evaluate(async metin => {
    const m = window.__m;
    await m.anlaticiHazirla('yali');
    const plan = m.satirPlani('yali', '*', metin), once = Object.assign({}, m.sesIstatistik), t0 = performance.now();
    const caldi = m.anlaticiOku('yali', metin, metin);
    let konusma = 0, orangor = 0;
    while (performance.now() - t0 < 25000) {
      await new Promise(r => setTimeout(r, 50));
      const k = m.okumaKonumu(); if (k && k.oran > 0 && k.oran < 1) orangor++;
      if (m.anlaticiKonusuyor()) konusma = performance.now() - t0; else if (performance.now() - t0 > 600) break;
    }
    return { plan, caldi, konusma, orangor, once, sonra: Object.assign({}, m.sesIstatistik), tts: window.__tts };
  }, metin);
  await sayfa.context().close();
  return { ...r, mp3 };
}

test('ses arşivi: kaydı olmayan satır, cümleleri başka kayıtlarda varsa cümle cümle çalar (iOS ve masaüstü)', async t => {
  const tarayici = await tarayiciAc();
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const { readFileSync } = await import('node:fs');
  const { satirAnahtar, cumleAnahtari } = await import('../src/audio/ses_arsivi.js');
  const { konusanSesi } = await import('../src/audio/anlatici.js');
  // yali anlatıcısının arşivinden, iki farklı kayıttan, cümle bölmeli iki cümle: birlikte hiçbir kayıtta yok
  const d = JSON.parse(readFileSync(new URL('../public/ses/dizin/' + konusanSesi('yali', '*') + '.json', import.meta.url), 'utf8'));
  const kayitlar = JSON.parse(readFileSync(new URL('../scripts/ses_arsivi.json', import.meta.url), 'utf8')).kayitlar;
  const adaylar = kayitlar.filter(k => k.tur === 'a' && k.hikaye === 'yali' && k.cumleler && k.cumleler.length > 1)
    .map(k => [k.cumleler[1][0], k.dosya]).filter(([c]) => { const x = d.c[cumleAnahtari(c)]; return x && x[1] > 0.3 && c.length > 25; });
  const [a, b] = [adaylar[0], adaylar.find(x => x[1] !== adaylar[0][1])];
  const metin = a[0] + ' ' + b[0];
  assert.equal(d.s[satirAnahtar(metin)], undefined);
  const sv = await sunucuAc();
  try {
    for (const cihaz of ['telefon', 'masaustu']) {
      const r = await cumleDuzeyi(tarayici, sv, cihaz, metin);
      t.diagnostic(cihaz + ': ' + JSON.stringify({ plan: r.plan, konusma: Math.round(r.konusma), orangor: r.orangor, ist: r.sonra, mp3: r.mp3.length }));
      assert.equal(r.plan && r.plan.tur, 'cumle');
      assert.equal(r.plan.parcalar.length, 2);
      assert.equal(r.caldi, true);
      assert.equal(r.sonra.cumle - r.once.cumle, 1, 'cümle düzeyinde çalındı');
      const beklenen = r.plan.parcalar.reduce((t, p) => t + p.son - p.bas, 0.3) / (cihaz === 'telefon' ? 1.25 : 1) * 1000;
      assert.ok(r.konusma > beklenen * 0.7 && r.konusma < beklenen + 1500, `iki parça da çaldı (${Math.round(r.konusma)} ms, beklenen ~${Math.round(beklenen)})`);
      assert.equal(r.sonra.zamanAsimi, r.once.zamanAsimi, 'güvenlik zaman aşımına düşmedi (parçalar kendiliğinden bitti)');
      assert.equal(r.sonra.hata, r.once.hata);
      assert.ok(r.orangor > 3, 'ağız için okuma konumu ilerledi');
      if (cihaz === 'telefon') assert.equal(r.sonra.html - r.once.html, 1); else assert.equal(r.sonra.webaudio - r.once.webaudio, 1);
      assert.ok(new Set(r.mp3.map(([u]) => u.split('/').pop())).size >= 2 && r.mp3.every(([, s]) => s === 200 || s === 206), JSON.stringify(r.mp3));
      assert.equal(r.tts, 0);
    }
  } finally { await tarayici.close(); await sv.kapat(); }
});

test('kaynak: tarayıcı konuşma sentezi kodda kullanılmıyor', async () => {
  const { readFileSync } = await import('node:fs');
  for (const f of ['../src/audio/anlatici.js', '../src/engine/dialog.js', '../src/audio/ses.js']) {
    const s = readFileSync(new URL(f, import.meta.url), 'utf8');
    assert.doesNotMatch(s, /window\.speechSynthesis|new SpeechSynthesisUtterance|\.speak\(/, f);
  }
});
