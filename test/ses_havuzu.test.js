// <audio> havuzu ve önden yükleme (iPhone yolu): sonraki satırın dosyası boştaki öğeye önceden yüklenir ve parçanın
// başına sarılır; satır gelince o öğe src değişmeden hemen çalar. Sahte <audio> öğeleriyle (tarayıcısız).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { havuzKur, BOYUT, KORU } from '../src/audio/ses_havuzu.js';

const bekle = ms => new Promise(r => setTimeout(r, ms));
// Sahte <audio>: src atanınca 5 ms sonra meta veri gelir (#t= medya parçası başlangıcı uygulanır)
class SahteSes {
  constructor() { this._src = ''; this.currentTime = 0; this.readyState = 0; this.paused = true; this.volume = 1; this.muted = false; this.duration = NaN; this.calma = 0; this.preload = ''; SahteSes.hepsi.push(this); }
  setAttribute() {}
  addEventListener() {}
  get src() { return this._src; }
  set src(v) {
    this._src = v; this.readyState = 0; this.paused = true; this.currentTime = 0; if (/\.mp3/.test(v)) SahteSes.yuklenen.push(v);
    setTimeout(() => { if (this._src !== v) return; this.readyState = 4; this.duration = 5; const m = /#t=([\d.]+)/.exec(v); if (m) this.currentTime = +m[1]; if (this.onloadedmetadata) this.onloadedmetadata(); }, 5);
  }
  load() {}
  play() { this.calma++; this.paused = false; return Promise.resolve(); }
  pause() { this.paused = true; }
}
SahteSes.hepsi = []; SahteSes.yuklenen = [];
const sifirla = () => { SahteSes.hepsi = []; SahteSes.yuklenen = []; };

test('havuz: önden yüklenen dosya boştaki öğeye gider, parçanın başına sarılır; çalarken src değişmez', async () => {
  sifirla();
  const h = havuzKur(() => new SahteSes());
  const o = h.hazirla('http://x/ses/a.mp3', 1.25);
  assert.ok(o && o.el.preload === 'auto');
  assert.equal(o.el.src, 'http://x/ses/a.mp3#t=1.25');
  await bekle(15);
  assert.equal(o.el.currentTime, 1.25);
  const yuk = SahteSes.yuklenen.length;
  const a = h.al('http://x/ses/a.mp3', 1.25);
  assert.equal(a.el, o.el); assert.equal(a.hazir, true);
  assert.equal(SahteSes.yuklenen.length, yuk, 'çalarken yeniden yüklenmedi');
  // aynı dosya ikinci kez istenirse (çalan öğe dışında) başka öğeye yüklenir
  const b = h.hazirla('http://x/ses/a.mp3', 3);
  assert.notEqual(b.el, a.el);
  assert.ok(SahteSes.hepsi.length <= BOYUT);
});

test('havuz: en çok BOYUT öğe; çalan öğe önden yüklemeye verilmez; son KORU güçlü istek korunur, zayıf istek onları almaz', async () => {
  sifirla();
  const h = havuzKur(() => new SahteSes());
  const calan = h.al('http://x/0.mp3', 0);
  for (let i = 1; i <= KORU; i++) h.hazirla('http://x/' + i + '.mp3', 0);
  await bekle(15);
  assert.equal(SahteSes.hepsi.length, BOYUT);
  assert.equal(calan.el.src, 'http://x/0.mp3', 'çalan öğenin dosyası değişmedi');
  // bütün boş öğeler korunuyor: zayıf istek vazgeçer
  assert.equal(h.hazirla('http://x/z.mp3', 0, true), null);
  for (let i = 1; i <= KORU; i++) assert.ok(h.ogeler.some(o => o.url === 'http://x/' + i + '.mp3'), i + ' hâlâ hazır');
  // çalan bırakılınca zayıf istek onun öğesini alabilir
  h.birak(calan.o);
  const z = h.hazirla('http://x/z.mp3', 0, true);
  assert.equal(z && z.el, calan.el);
  // yeni güçlü istek: korunan son KORU istekten düşen en eski (1) yer açar; korunanlar (2, 3) ve zayıf istek yerinde kalır
  const bir = h.ogeler.find(o => o.url === 'http://x/1.mp3').el;
  const g = h.hazirla('http://x/4.mp3', 0);
  assert.equal(g.el, bir);
  for (const u of ['2', '3', 'z']) assert.ok(h.ogeler.some(o => o.url === 'http://x/' + u + '.mp3'), u + ' yerinde');
  // ardından gelen güçlü istekler hiçbir zaman korunan (son KORU) isteklerin öğesini almaz
  for (let i = 5; i < 12; i++) {
    h.hazirla('http://x/' + i + '.mp3', 0);
    for (let j = i - KORU + 1; j <= i; j++) assert.ok(h.ogeler.some(o => o.url === 'http://x/' + j + '.mp3'), j + ' korundu');
  }
  assert.ok(SahteSes.hepsi.length <= BOYUT, 'yeni öğe yaratılmadı');
});

test('havuz: durdurulan öğe kısa sürede susar, havuza döner; yeniden alınınca solma iptal edilir', async () => {
  sifirla();
  const h = havuzKur(() => new SahteSes());
  const a = h.al('http://x/a.mp3', 0.5); await bekle(15); a.el.play();
  h.sol(a.o, 5, 5);
  assert.equal(a.o.calan, false);
  await bekle(60);
  assert.equal(a.el.paused, true, 'durdu');
  assert.equal(a.el.currentTime, 0.5, 'parçanın başına döndü (yeniden çalınırsa hazır)');
  const b = h.al('http://x/b.mp3', 0); b.el.play();
  h.sol(b.o, 50, 20);
  const c = h.al('http://x/b.mp3', 0);
  assert.equal(c.el, b.el); assert.equal(c.o.solmaT, 0, 'solma iptal');
  c.el.play(); await bekle(80); assert.equal(c.el.paused, false, 'iptal edilen solma öğeyi durdurmadı');
});

// ---------------------------------------------------------------- anlatici.js <audio> yolu (sahte iPhone ortamı)
test('anlatıcı (iPhone yolu): önden yüklenen satır src değişmeden hemen çalar; cümle parçaları önceden hazır; kilit, gizlenme, ağız', async () => {
  sifirla();
  const pencere = {}, belge = { hidden: false, l: {} };
  const dinle = o => (t, f) => { (o.l[t] = o.l[t] || []).push(f); };
  Object.assign(pencere, { l: {}, addEventListener: dinle(pencere), removeEventListener() {} });
  belge.addEventListener = dinle(belge);
  const { satirAnahtar, cumleAnahtari } = await import('../src/audio/ses_arsivi.js');
  const A = 'Kapı ağır ağır açıldı.', B = 'Yağmur hiç durmadı.', C = 'Birinci cümle burada. İkinci cümle şurada.', D = 'Sonraki bölüm başlıyor.';
  const dizin = { d: ['yali/aaaa0001.mp3', 'yali/aaaa0002.mp3', 'yali/aaaa0003.mp3', 'yali/aaaa0004.mp3', 'yali/aaaa0005.mp3'],
    s: { [satirAnahtar(A)]: 0, [satirAnahtar(B)]: 1, [satirAnahtar(D)]: 4 }, c: { [cumleAnahtari('Birinci cümle burada.')]: [2, 1.2, 2.5], [cumleAnahtari('İkinci cümle şurada.')]: [3, 0.4, 1.0] } };
  const eski = { window: globalThis.window, document: globalThis.document, Audio: globalThis.Audio, fetch: globalThis.fetch, location: globalThis.location };
  const nav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.assign(globalThis, { window: pencere, document: belge, Audio: SahteSes, location: { href: 'http://x/' },
    fetch: async u => ({ ok: true, json: async () => (/\.json$/.test(u) ? dizin : null), arrayBuffer: async () => new ArrayBuffer(8) }) });
  Object.defineProperty(globalThis, 'navigator', { value: { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)', maxTouchPoints: 5 }, configurable: true, writable: true });
  try {
    const m = await import('../src/audio/anlatici.js?ios');
    await m.anlaticiHazirla('yali');
    // ilk dokunuş: bütün havuz öğeleri sessizce ısıtılır
    for (const f of pencere.l.pointerdown || []) f();
    await bekle(10);
    assert.equal(m.havuz.ogeler.length, BOYUT);
    assert.ok(m.havuz.ogeler.every(o => o.isindi && o.el.calma >= 1 && !o.el.muted), 'öğeler kilit için çalındı, sesleri açık');

    // satır A önceden yüklenir, sonra çalınır: yeni src yok, play eşzamanlı
    m.seslendirmeOnYukle('yali', ['*', A]); await bekle(330);
    const yuk = SahteSes.yuklenen.length, hazir0 = m.sesIstatistik.hazir;
    const el = m.havuz.ogeler.find(o => o.url === 'http://x/ses/yali/aaaa0001.mp3').el, c0 = el.calma;
    assert.equal(m.anlaticiOku('yali', A, A), true);
    assert.equal(el.calma, c0 + 1, 'hazır öğe hemen (aynı görevde) çaldı');
    assert.equal(el.paused, false);
    assert.equal(SahteSes.yuklenen.length, yuk, 'dosya yeniden yüklenmedi');
    await bekle(1);
    assert.equal(m.sesIstatistik.hazir, hazir0 + 1);
    // ağız: okuma konumu süreyle ilerler
    el.currentTime = 2; const k = m.okumaKonumu(); assert.ok(k.oran > 0.3 && k.oran < 0.5, JSON.stringify(k));
    assert.equal(m.seslendirenKim(), '*'); assert.equal(m.anlaticiKonusuyor(), true);

    // sekme gizlenince durur, dönünce sürer
    belge.hidden = true; for (const f of belge.l.visibilitychange) f(); assert.equal(el.paused, true);
    belge.hidden = false; for (const f of belge.l.visibilitychange) f(); assert.equal(el.paused, false);

    // cümle planı (iki dosya): ilk parça önceden sarılı, ikinci parça çalarken başka öğeye yüklenir
    m.seslendirmeOnYukle('yali', ['*', C]); await bekle(330);
    const o1 = m.havuz.ogeler.find(o => o.url === 'http://x/ses/yali/aaaa0003.mp3');
    assert.ok(o1, 'ilk parçanın dosyası hazır'); assert.equal(o1.el.currentTime, 1.2, 'parçanın başına önceden sarıldı');
    const yuk2 = SahteSes.yuklenen.length;
    m.anlaticiOku('yali', C, C);
    assert.equal(o1.el.paused, false); assert.equal(o1.el.currentTime, 1.2);
    assert.equal(el.paused, false, 'önceki satır hemen kesilmez, kısa sürede susar'); await bekle(200); assert.equal(el.paused, true, 'önceki satır sustu');
    await bekle(150);
    const o2 = m.havuz.ogeler.find(o => o.url === 'http://x/ses/yali/aaaa0004.mp3');
    assert.ok(o2 && o2 !== o1, 'ikinci parçanın dosyası şimdiden başka öğede');
    assert.equal(SahteSes.yuklenen.length, yuk2 + 1, 'yalnızca ikinci parça yüklendi');
    assert.equal(o2.el.currentTime, 0.4);
    o1.el.currentTime = 2.5; await bekle(40);   // ilk parçanın sonu
    assert.equal(o1.el.paused, true);
    await bekle(300);                             // cümle arası
    assert.equal(o2.el.paused, false, 'ikinci parça çalıyor');
    assert.equal(SahteSes.yuklenen.length, yuk2 + 1, 'parça geçişinde yükleme yok');
    o2.el.currentTime = 1.0; await bekle(40);
    assert.equal(m.anlaticiKonusuyor(), false, 'satır bitti');

    // zayıf istek (sonraki düğüm) bu düğümün sonraki satırlarının öğelerini almaz; havuz büyümez
    m.seslendirmeOnYukle('yali', ['*', A]); m.seslendirmeOnYukle('yali', ['*', B]); m.seslendirmeOnYukle('yali', ['*', C]);
    m.seslendirmeOnYukle('yali', ['*', D], true);
    await bekle(330);
    for (const u of ['aaaa0001', 'aaaa0002', 'aaaa0003']) assert.ok(m.havuz.ogeler.some(o => o.url.includes(u)), u + ' korundu');
    for (let i = 0; i < 20; i++) { m.seslendirmeOnYukle('yali', ['*', [A, B, C, D][i % 4]]); m.anlaticiOku('yali', [A, B][i % 2], [A, B][i % 2]); await bekle(i % 5 ? 5 : 320); }
    assert.equal(SahteSes.hepsi.length, BOYUT, 'öğeler yeniden kullanıldı (yeni <audio> yaratılmadı)');
    m.anlaticiDur(); await bekle(200);
    assert.ok(m.havuz.ogeler.every(o => o.el.paused), 'hepsi sustu');
  } finally {
    Object.assign(globalThis, eski);
    if (nav) Object.defineProperty(globalThis, 'navigator', nav);
  }
});

// ---------------------------------------------------------------- anlatici.js Web Audio yolu (sahte masaüstü ortamı)
test('anlatıcı (masaüstü, Web Audio): sonraki satırın tamponu ilk dokunuştan önce de indirilip çözülür; satır gelince yeniden indirilmez', async () => {
  const pencere = { l: {} }, belge = { hidden: false, l: {} };
  const dinle = o => (t, f) => { (o.l[t] = o.l[t] || []).push(f); };
  pencere.addEventListener = dinle(pencere); pencere.removeEventListener = () => {}; belge.addEventListener = dinle(belge);
  const cozulen = [], indirilen = [], baslayan = [];
  class SahteBaglam {
    constructor() { this.state = 'suspended'; this.currentTime = 0; this.destination = {}; }
    resume() { this.state = 'running'; return Promise.resolve(); }
    suspend() { return Promise.resolve(); }
    createGain() { return { gain: { value: 1, setTargetAtTime() {} }, connect() {} }; }
    createAnalyser() { return { fftSize: 512, connect() {}, getByteTimeDomainData(a) { a.fill(128); } }; }
    createBuffer() { return { duration: 0.0001 }; }
    createBufferSource() { const s = { connect() {}, start(t, bas, sure) { if (s.buffer && s.buffer.duration > 1) baslayan.push([t, bas, sure]); }, stop() {} }; return s; }
    decodeAudioData(ab) { cozulen.push(ab); return Promise.resolve({ duration: 3 }); }
  }
  pencere.AudioContext = SahteBaglam;
  const { satirAnahtar } = await import('../src/audio/ses_arsivi.js');
  const A = 'Masada kimse yoktu.', B = 'Telefon çaldı.';
  const dizin = { d: ['masa/bbbb0001.mp3', 'masa/bbbb0002.mp3'], s: { [satirAnahtar(A)]: 0, [satirAnahtar(B)]: 1 }, c: {} };
  const eski = { window: globalThis.window, document: globalThis.document, Audio: globalThis.Audio, fetch: globalThis.fetch, location: globalThis.location };
  const nav = Object.getOwnPropertyDescriptor(globalThis, 'navigator');
  Object.assign(globalThis, { window: pencere, document: belge, Audio: SahteSes, location: { href: 'http://x/' },
    fetch: async u => { if (/\.mp3/.test(u)) indirilen.push(u); return { ok: true, json: async () => dizin, arrayBuffer: async () => new ArrayBuffer(8) }; } });
  Object.defineProperty(globalThis, 'navigator', { value: { userAgent: 'Mozilla/5.0 (X11; Linux x86_64) Chrome/131', maxTouchPoints: 0 }, configurable: true, writable: true });
  try {
    const m = await import('../src/audio/anlatici.js?masa');
    await m.anlaticiHazirla('masa');
    m.seslendirmeOnYukle('masa', ['*', A]); await bekle(10);
    assert.deepEqual(indirilen, ['./ses/masa/bbbb0001.mp3'], 'dokunuştan önce indirildi');
    assert.equal(cozulen.length, 1, 've çözüldü');
    for (const f of pencere.l.pointerdown || []) f();   // ilk dokunuş: bağlam açılır
    const once = m.sesIstatistik.webaudio;
    assert.equal(m.anlaticiOku('masa', A, A), true);
    await bekle(10);
    assert.equal(m.sesIstatistik.webaudio, once + 1, 'Web Audio ile çaldı');
    assert.equal(indirilen.length, 1, 'satır gelince yeniden indirilmedi');
    assert.equal(cozulen.length, 1, 'yeniden çözülmedi');
    assert.equal(baslayan.length, 1);
    assert.equal(m.havuz.ogeler.filter(o => o.url).length, 0, 'masaüstünde <audio> havuzuna dosya yüklenmedi');
    m.anlaticiDur();
  } finally {
    Object.assign(globalThis, eski);
    if (nav) Object.defineProperty(globalThis, 'navigator', nav);
  }
});
