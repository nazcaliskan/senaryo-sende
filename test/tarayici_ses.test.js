// Seslendirme (tarayıcı testi): 1. bölümlerde satırlar gerçekten ElevenLabs dosyalarından (public/ses/<id>/*.mp3) çalar;
// iOS kimliğinde <audio> yolu, masaüstünde Web Audio (AudioBufferSource) yolu kullanılır; tarayıcının robotik konuşma
// sentezi (speechSynthesis) hiçbir koşulda çağrılmaz, seslendirilmemiş bölümde de. Playwright/chromium yoksa atlanır.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tarayiciAc, sunucuAc, sayfaAc } from './yardim/tarayici.js';
import { bolumBaslat } from './yardim/oynat.js';

// speechSynthesis.speak çağrılarını sayan init betiği
const tts = () => { window.__tts = 0; try { const s = window.speechSynthesis; if (s) { const o = s.speak.bind(s); s.speak = u => { window.__tts++; return o(u); }; } } catch (e) { /* yok */ } };

async function oyna(tarayici, sv, cihaz, wid, ei) {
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
  await sayfa.waitForTimeout(9000);                             // seslendirilmiş satırlar kendiliğinden aksın
  const ist = await sayfa.evaluate(() => Object.assign({ tts: window.__tts }, window.__senaryo.sesIstatistik));
  await sayfa.context().close();
  return { ist, mp3 };
}

test('seslendirme: mp3 dosyaları çalar (iOS: <audio>, masaüstü: Web Audio), robotik TTS hiç çağrılmaz', async t => {
  const tarayici = await tarayiciAc();
  if (!tarayici) { t.skip('Playwright/chromium yok'); return; }
  const sv = await sunucuAc();
  try {
    const ios = await oyna(tarayici, sv, 'telefon', 'yali', 0);
    t.diagnostic('iOS: ' + JSON.stringify(ios.ist) + ' istek ' + ios.mp3.length);
    assert.ok(ios.mp3.length >= 2 && ios.mp3.every(([, s]) => s === 200 || s === 206), 'ElevenLabs dosyaları indi: ' + JSON.stringify(ios.mp3.slice(0, 3)));
    assert.ok(ios.ist.html >= 2, 'iOS kimliğinde <audio> ile çaldı');
    assert.equal(ios.ist.tts, 0, 'speechSynthesis çağrılmadı');
    assert.match(ios.ist.son, /\/ses\/yali\/[0-9a-f]{8}\.mp3$/);

    const ms = await oyna(tarayici, sv, 'masaustu', 'masa', 0);
    t.diagnostic('masaüstü: ' + JSON.stringify(ms.ist) + ' istek ' + ms.mp3.length);
    assert.ok(ms.ist.webaudio >= 2, 'masaüstünde AudioBufferSource ile çaldı');
    assert.equal(ms.ist.tts, 0);

    // Seslendirilmemiş bölüm (yali 2): satırlar sessiz akar, robotik ses yok.
    const sessiz = await oyna(tarayici, sv, 'telefon', 'yali', 1);
    t.diagnostic('seslendirilmemiş: ' + JSON.stringify(sessiz.ist));
    assert.equal(sessiz.ist.tts, 0, 'seslendirilmemiş bölümde de TTS yok');
    assert.ok(sessiz.ist.sessiz >= 3, 'satırlar sessiz aktı');
  } finally { await tarayici.close(); await sv.kapat(); }
});

test('kaynak: tarayıcı konuşma sentezi kodda kullanılmıyor', async () => {
  const { readFileSync } = await import('node:fs');
  for (const f of ['../src/audio/anlatici.js', '../src/engine/dialog.js', '../src/audio/ses.js']) {
    const s = readFileSync(new URL(f, import.meta.url), 'utf8');
    assert.doesNotMatch(s, /window\.speechSynthesis|new SpeechSynthesisUtterance|\.speak\(/, f);
  }
});
