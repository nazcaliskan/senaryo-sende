// Akış ölçümü (gerçek tarayıcı, oyuncu gibi): bölümleri baştan sona oynar, her şeyi zaman damgasıyla kaydeder ve
// "ölü zaman"ı (ekranda yeni bir şey yokken oyuncunun da yapabileceği bir şey olmayan aralıklar), uzun kalan satırları,
// boşa giden dokunuşları, bölüm başına dokunuşları ve 1000 kelime başına süreyi raporlar.
//
// Kullanım:
//   node scripts/akis/olcum.mjs [iş ...] [--esz 2] [--json çıktı.json] [--gunluk klasör] [--ses 1 (seslendirme; varsayılan açık)] [--hiz normal]
//   iş: hikâye:bölüm(1'den):cihaz:mod   cihaz: iphone | masa   mod: oto | dokun
//   ör. node scripts/akis/olcum.mjs maslak:1:iphone:oto kurye:1:masa:dokun
//   iş verilmezse: maslak, dukkan, kurye, yali 1. bölüm + maslak 5. bölüm, iPhone 13 + masaüstü, oto + dokun karışık.
// Bölüm bitince "Sonraki bölüm"e geçilir ve sonraki bölümün ilk altyazısı görünene kadar ölçülür (bölüm geçişi).
// Seçimler rastgele (tohumlu), hızlı (0,3-0,8 sn). Dokunma modunda "hızlı okur": parça yazıldıktan sonra
// 0,3 sn + kelime başına 0,2 sn bekler ve dokunur; ekranda okunacak bir şey yokken 1,2 sn'den sonra sabırsızca dokunur.
import { tarayiciAc, sunucuAc, uretimSunucuAc, playwright } from '../../test/yardim/tarayici.js';
import { bolumBaslat } from '../../test/yardim/oynat.js';
import { writeFileSync, mkdirSync } from 'node:fs';
import { execSync } from 'node:child_process';
import { join } from 'node:path';

const argv = process.argv.slice(2), bayrak = (ad, v) => { const i = argv.indexOf('--' + ad); if (i < 0) return v; const x = argv[i + 1]; argv.splice(i, 2); return x; };
const ESZ = +bayrak('esz', 2), JSON_CIKTI = bayrak('json', ''), GUNLUK = bayrak('gunluk', ''), SES = bayrak('ses', '1') === '1', HIZ = bayrak('hiz', 'normal');
const TOHUM = +bayrak('tohum', 7), ENCOK_DK = +bayrak('dk', 30);
// --sondan 1: bölümün son (son: true) düğümünden başlar: yalnızca bölüm sonu → sonraki bölüm geçişi ölçülür
const SONDAN = bayrak('sondan', '0') === '1';
// --ayrinti 1: bellek ayrıntısı (her örnekte): canlı <img>/Image ve <canvas> sayısı ve çözülmüş piksel tahmini, <audio>
// öğeleri, blob adresleri, DOM sayaçları ve chromium memory-infra dökümünden çizim sürecinin ayırıcıları (malloc, skia,
// partition_alloc, blink_gc, v8, cc, discardable ...). Tek işte (--esz 1) anlamlıdır.
const AYRINTI = bayrak('ayrinti', '0') === '1';
// --uretim 1: derlenmiş site (vite build + vite preview; yayındaki gibi) ölçülür, geliştirme sunucusu değil
const URETIM = bayrak('uretim', '0') === '1';
// --dpr 3: iPhone kimliğinin piksel oranı (varsayılan 1; gerçek iPhone 13: 3)
const DPR = +bayrak('dpr', '1');
// --muzik 1: müzik ve efektler varsayılan düzeyde (0,6 / 0,8; varsayılan ölçüm: kapalı)
const MUZIK = bayrak('muzik', '0') === '1';
// --ag 4g | 3g: ağ gecikmesi ve hızı öykünülür (CDP Network.emulateNetworkConditions; yerel sunucu gerçek telefondan
// çok hızlıdır: ses dosyasının satır başında indirilmesi gibi beklemeler ancak böyle görünür)
const AG = bayrak('ag', ''), AGLAR = { '4g': { latency: 120, downloadThroughput: 9e6 / 8, uploadThroughput: 3e6 / 8 }, '3g': { latency: 300, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 } };
const VARSAYILAN = ['maslak:1:iphone:oto', 'dukkan:1:iphone:oto', 'kurye:1:iphone:dokun', 'yali:1:iphone:dokun', 'maslak:5:iphone:oto',
  'maslak:1:masa:dokun', 'dukkan:1:masa:dokun', 'kurye:1:masa:oto', 'yali:1:masa:oto', 'maslak:5:masa:dokun'];
const isler = (argv.length ? argv : VARSAYILAN).map(s => { const [wid, b, cihaz, mod] = s.split(':'); return { wid, ei: +b - 1, cihaz: cihaz || 'iphone', mod: mod || 'oto', ad: s }; });

const IPHONE_UA = 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1';
const CIHAZ = {
  iphone: { viewport: { width: 390, height: 844 }, deviceScaleFactor: DPR, isMobile: true, hasTouch: true, userAgent: IPHONE_UA },   // iPhone 13 kadrajı (piksel oranı varsayılan 1: ölçüm makinesinin belleği kısıtlı; gerçek oran 3 için --dpr 3)
  masa: { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 }
};
const ESIK = 1.2;                         // ölü zaman eşiği (sn)
const okur = k => 0.3 + k * 0.2;          // hızlı okur (sn)
const rahat = k => 0.5 + k * 0.3;         // rahat okur: oto modda bundan 1,2 sn uzun kalan parça "uzun" sayılır
const kelime = t => (String(t || '').match(/[\p{L}\p{N}]+/gu) || []).length;

// ---------------------------------------------------------------- sayfa içi kayıtçı (her 50 ms bir örnek; değişince olay)
function kayitci() {
  const L = window.__akisLog = [], $ = id => document.getElementById(id);
  let son = '', uzun = 0;
  try { new PerformanceObserver(l => { for (const e of l.getEntries()) { uzun++; L.push({ t: performance.now(), uzunGorev: Math.round(e.duration) }); } }).observe({ type: 'longtask', buffered: true }); } catch (e) { /* yok */ }
  const on = id => !!($(id) && $(id).classList.contains('on'));
  const ornek = () => {
    const s = window.__senaryo; if (!s || !s.S) return;
    const S = s.S, st = s.state(), f = s.fotoDurum ? s.fotoDurum() : {};
    const kut = f.kutular || {}, gorunen = (f.sahnede || []).filter(k => kut[k]);
    const oy = $('oyun'), oyun = oy && oy.classList.contains('on') ? (oy.classList.contains('bitti') ? 'sonuc' : 'oyna') : '';
    const bs = on('bolumSonu') ? ($('bolumSonu').classList.contains('ozetli') ? 'ozet' : 'cliff') : '';
    const ac = on('acilis') ? ($('acilis').classList.contains('kapan') ? 'kapan' : $('acilis').classList.contains('ozetli') ? 'ozet' : 'kart') : '';
    const fade = $('fade').classList.contains('on') ? ($('fade').classList.contains('yukle') ? 'yukle' : 'on') : '';
    const v = {
      ep: S.ei, node: st.node ? Object.keys(S.ep.nodes).find(k => S.ep.nodes[k] === st.node) : null, playing: !!S.playing,
      txt: ($('text') && $('text').textContent) || '', who: ($('who') && $('who').textContent) || '', typing: !!st.typing, lineI: st.lineI, pI: st.pI,
      sec: on('choices') ? $('choices').querySelectorAll('button:not(#ipucu)').length : 0, secildi: !!document.querySelector('#choices .secildi'), oyun,
      oyunAdim: oy ? oy.querySelectorAll('button:disabled, .oy-kart, .oy-balon').length : 0, bs, ac, fade, kur: !!st.kurulus, busy: !!st.busy,
      gezi: (f.gezi && f.gezi.tur) || '', cekim: (f.cekim && f.cekim.tur) || '', plaka: (f.plaka && f.plaka.anahtar) || '',
      yuk: gorunen.filter(k => !kut[k].hazir).join(','), tepki: !!document.querySelector('#tepki.on'),
      ins: [...document.querySelectorAll('#gorsel .gv')].map(e => e.dataset.tur).join(','), end: on('end'), play: on('play'),
      tel: !!($('play') && $('play').classList.contains('telgor')), telk: !!($('dlg') && $('dlg').classList.contains('telk')),
      tm: document.querySelectorAll('#telAkis .tel-mb:not(.tel-yaziyor)').length, tmt: ((document.querySelector('#telAkis .tel-mb:not(.tel-yaziyor):last-of-type') || {}).textContent || '').slice(0, 200)
    };
    const imza = JSON.stringify(v);
    if (imza !== son) { son = imza; v.t = performance.now(); L.push(v); }
  };
  setInterval(ornek, 50);
  window.__akisCek = () => L.splice(0, L.length);
  // Ses başlama gecikmesi: satırın ekrana geldiği an (altyazı/konuşan değişimi, MutationObserver: değişikliği yapan
  // betikle aynı görevde) ile sesin gerçekten başladığı an ('playing' olayı: <audio>; AudioBufferSourceNode.start'ın
  // zamanı: Web Audio) arası. Sessiz (muted) kilit açma çalmaları ve kısa tamponlar sayılmaz.
  const G = window.__sesOlc = { satir: [], ses: [], cagri: [] }; let sonSatir = '';
  const satirBak = () => {
    const s = window.__senaryo; if (!s || !s.S || !s.S.playing) return;
    const st = s.state(), n = st.node ? Object.keys(s.S.ep.nodes).find(k => s.S.ep.nodes[k] === st.node) : '', k = s.S.ei + '|' + n + '|' + st.lineI;
    if (k !== sonSatir) { sonSatir = k; G.satir.push({ t: performance.now(), k }); }
  };
  const izle = () => { const a = document.getElementById('text'), b = document.getElementById('who'); if (!a || !b) { setTimeout(izle, 200); return; } const mo = new MutationObserver(satirBak); for (const e of [a, b]) mo.observe(e, { childList: true, characterData: true, subtree: true }); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', izle); else izle();
  try {
    const P = HTMLMediaElement.prototype, oPlay = P.play;
    P.play = function () { const el = this; try { const u = el.currentSrc || el.src || ''; if (!el.muted && /\.mp3/.test(u)) G.cagri.push({ t: performance.now(), rs: el.readyState }); } catch (e) { /* yok */ } if (!el.__olc) { el.__olc = 1; el.addEventListener('playing', () => { const u = el.currentSrc || el.src || ''; if (!el.muted && /\.mp3/.test(u)) G.ses.push({ t: performance.now(), yol: 'html', u: u.split('/').pop() }); }); } return oPlay.apply(this, arguments); };
    const B = window.AudioBufferSourceNode && AudioBufferSourceNode.prototype, oStart = B && B.start;
    if (B) B.start = function (when = 0) { try { if (this.buffer && this.buffer.duration > 0.4) { const c = this.context; G.ses.push({ t: performance.now() + Math.max(0, when - c.currentTime) * 1000, yol: 'webaudio' }); } } catch (e) { /* yok */ } return oStart.apply(this, arguments); };
  } catch (e) { /* yok */ }
  window.__sesCek = () => ({ satir: G.satir.splice(0), ses: G.ses.splice(0), cagri: G.cagri.splice(0) });
}
// Bellek izci (sayfa içi): oluşturulan görüntü, tuval ve ses öğelerini WeakRef ile izler.
function bellekIzci() {
  const im = [], cv = [], au = [], blob = new Set();
  const OImage = window.Image;
  window.Image = function (...a) { const x = new OImage(...a); im.push(new WeakRef(x)); return x; };
  window.Image.prototype = OImage.prototype;
  const ce = Document.prototype.createElement;
  Document.prototype.createElement = function (t, ...a) { const x = ce.call(this, t, ...a); const k = String(t).toLowerCase(); if (k === 'img') im.push(new WeakRef(x)); else if (k === 'canvas') cv.push(new WeakRef(x)); else if (k === 'audio') au.push(new WeakRef(x)); return x; };
  // createImageBitmap ile çözülen görüntüler (kapatılan ImageBitmap'in boyu 0'dır)
  const bm = []; const ocib = window.createImageBitmap;
  if (ocib) window.createImageBitmap = function (...a) { return ocib.apply(this, a).then(x => { bm.push(new WeakRef(x)); return x; }); };
  window.__bitmaplar = () => bm.map(r => r.deref()).filter(x => x && x.width);
  const OAudio = window.Audio; window.Audio = function (...a) { const x = new OAudio(...a); au.push(new WeakRef(x)); return x; }; window.Audio.prototype = OAudio.prototype;
  const cou = URL.createObjectURL, rou = URL.revokeObjectURL;
  URL.createObjectURL = function (o) { const u = cou.call(URL, o); blob.add(u); return u; };
  URL.revokeObjectURL = function (u) { blob.delete(u); return rou.call(URL, u); };
  window.__bellekSay = () => {
    const canli = L => L.map(r => r.deref()).filter(Boolean);
    const I = canli(im), C = canli(cv), A = canli(au);
    const mb = n => Math.round(n / 1048576);
    return { img: I.length, imgDom: I.filter(x => x.isConnected).length, imgMB: mb(I.reduce((a, x) => a + (x.complete ? x.naturalWidth * x.naturalHeight * 4 : 0), 0)),
      imgDomMB: mb(I.filter(x => x.isConnected).reduce((a, x) => a + (x.complete ? x.naturalWidth * x.naturalHeight * 4 : 0), 0)),
      canvas: C.length, canvasDom: C.filter(x => x.isConnected).length, canvasMB: mb(C.reduce((a, x) => a + x.width * x.height * 4, 0)),
      bitmap: window.__bitmaplar().length, bitmapMB: mb(window.__bitmaplar().reduce((a, x) => a + x.width * x.height * 4, 0)),
      audio: A.length, blob: blob.size };
  };
}
// chromium memory-infra dökümü: çizim (renderer) süreçlerinin üst düzey ayırıcıları (MB)
let tarayiciCdp = null;
async function ayiriciDokum() {
  try {
    if (!tarayiciCdp) return null;
    const olaylar = []; const al = e => olaylar.push(...e.value);
    tarayiciCdp.on('Tracing.dataCollected', al);
    const bitti = new Promise(r => tarayiciCdp.once('Tracing.tracingComplete', r));
    await tarayiciCdp.send('Tracing.start', { traceConfig: { includedCategories: ['disabled-by-default-memory-infra'], memoryDumpConfig: { triggers: [] } }, transferMode: 'ReportEvents' });
    await tarayiciCdp.send('Tracing.requestMemoryDump', { deterministic: false, levelOfDetail: 'detailed' });
    await tarayiciCdp.send('Tracing.end'); await bitti; tarayiciCdp.off('Tracing.dataCollected', al);
    const sonuc = {};
    for (const e of olaylar) {
      const d = e.ph === 'v' && e.args && e.args.dumps; if (!d || !d.allocators || !d.allocators.blink_gc) continue;   // yalnızca çizim süreçleri (blink var)
      const A = d.allocators, mb = n => Math.round(parseInt(n, 16) / 1048576), top = {};
      for (const ad in A) { if (ad.includes('/')) continue; const sz = A[ad].attrs && A[ad].attrs.size; if (sz) top[ad] = mb(sz.value); }
      // ayrıntı: skia ve cc altındaki görüntü önbellekleri, malloc içinde görüntü çözümleri
      for (const ad of ['skia/sk_glyph_cache', 'skia/sk_resource_cache', 'cc/image_memory', 'cc/tile_memory', 'blink_objects', 'malloc/allocated_objects', 'partition_alloc/partitions/buffer', 'partition_alloc/partitions/array_buffer']) if (A[ad] && A[ad].attrs && A[ad].attrs.size) top[ad] = mb(A[ad].attrs.size.value);
      if (d.process_totals && d.process_totals.resident_set_bytes) top.rss = mb(d.process_totals.resident_set_bytes);
      sonuc[e.pid] = top;
    }
    return sonuc;
  } catch (e) { return { hata: String(e.message || e).slice(0, 80) }; }
}
// Satır başı -> ilk ses (bir sonraki satır başından önce) gecikmeleri (ms)
// yol: iPhone'da seslendirme <audio> ('html'), masaüstünde Web Audio ('webaudio') ile çalar; öbür yoldaki çalmalar
// (efekt, müzik) sayılmaz. cagriMs: satır başından play() çağrısına; rs: çağrı anında öğenin readyState'i (>= 3: tamponda).
function sesGecikmeleri(G, yol) {
  const S = G.satir.slice().sort((a, b) => a.t - b.t), A = G.ses.filter(x => !yol || x.yol === yol).sort((a, b) => a.t - b.t), C = (G.cagri || []).slice().sort((a, b) => a.t - b.t), out = [];
  for (let i = 0; i < S.length; i++) {
    const bas = S[i].t, son = S[i + 1] ? S[i + 1].t : Infinity, s = A.find(x => x.t >= bas - 30 && x.t < son);
    if (!s) continue;
    const c = yol === 'html' ? C.find(x => x.t >= bas - 30 && x.t <= s.t + 1) : null;
    out.push({ k: S[i].k, ms: Math.max(0, Math.round(s.t - bas)), yol: s.yol, cagriMs: c ? Math.max(0, Math.round(c.t - bas)) : null, rs: c ? c.rs : null });
  }
  return out;
}
const yuzde = (L, q) => { if (!L.length) return null; const s = L.slice().sort((a, b) => a - b); return s[Math.min(s.length - 1, Math.floor(q * (s.length - 1) + 0.5))]; };

// Bu sürecin altındaki chromium çizim (renderer) süreçlerinin bellek toplamı (MB). Tek iş çalışırken (--esz 1) sayfanın belleğidir.
function rendererMB() {
  try {
    const L = execSync('ps -eo pid=,ppid=,rss=,args=', { maxBuffer: 1 << 24 }).toString().trim().split('\n').map(x => x.trim().split(/\s+/)).map(a => ({ pid: +a[0], ppid: +a[1], rss: +a[2], args: a.slice(3).join(' ') }));
    const alt = new Set([process.pid]); let degisti = true;
    while (degisti) { degisti = false; for (const x of L) if (alt.has(x.ppid) && !alt.has(x.pid)) { alt.add(x.pid); degisti = true; } }
    return Math.round(L.filter(x => alt.has(x.pid) && /--type=renderer/.test(x.args)).reduce((a, x) => a + x.rss, 0) / 1024);
  } catch (e) { return 0; }
}
const rastgele = (() => { let s = TOHUM; return () => ((s = Math.imul(s ^ (s >>> 15), 2246822519) + 0x9e3779b9 | 0) >>> 0) / 4294967296; })();

async function calistir(tarayici, sv, is) {
  const ctx = await tarayici.newContext({ ...CIHAZ[is.cihaz], locale: 'tr-TR' });
  await ctx.addInitScript(([a]) => { try { localStorage.setItem('senaryo_profil', JSON.stringify({ ad: 'Deniz', hitap: 'h' })); localStorage.setItem('senaryo_ayar', JSON.stringify(a)); } catch (e) { /* yok */ } },
    [{ muzik: MUZIK ? 0.6 : 0, efekt: MUZIK ? 0.8 : 0, seslendirme: SES, oto: is.mod === 'oto', hiz: HIZ }]);
  await ctx.addInitScript(kayitci);
  if (AYRINTI) await ctx.addInitScript(bellekIzci);
  const p = await ctx.newPage(); const hatalar = []; p.on('pageerror', e => hatalar.push(e.message));
  const olay = [], log = [], dokunuslar = [], bellek = [];
  let cdp = null; try { cdp = await ctx.newCDPSession(p); await cdp.send('Performance.enable'); } catch (e) { cdp = null; }
  let bellekT = 0, sesT = 0;
  const dokun = async (x, y, neden) => {
    const t = await p.evaluate(() => performance.now());
    if (is.cihaz === 'iphone') await p.touchscreen.tap(x, y); else await p.mouse.click(x, y);
    dokunuslar.push({ t, neden });
  };
  const sesG = { satir: [], ses: [], cagri: [] };
  const sesTopla = async () => { try { const x = await p.evaluate(() => window.__sesCek ? window.__sesCek() : { satir: [], ses: [] }); sesG.satir.push(...x.satir); sesG.ses.push(...x.ses); sesG.cagri.push(...(x.cagri || [])); } catch (e) { /* kapandı */ } };
  const sonucla = cokme => { const r = cozumle(is, log, olay, dokunuslar); if (r) { const g = sesGecikmeleri(sesG, is.cihaz === 'iphone' ? 'html' : 'webaudio'), ms = g.map(x => x.ms); r.sesSatir = g.length; r.sesMedyan = yuzde(ms, 0.5); r.sesP90 = yuzde(ms, 0.9); r.sesEnCok = ms.length ? Math.max(...ms) : null; r.ses500 = ms.filter(x => x > 500).length; r.sesGecikme = g; const rs = g.filter(x => x.rs !== null); r.sesHazir = rs.length ? +(rs.filter(x => x.rs >= 3).length / rs.length * 100).toFixed(0) : null; } if (r) { r.cokme = !!cokme; r.bellek = bellek; r.bellekEnCok = bellek.reduce((a, b) => Math.max(a, b.renderer), 0); r.jsEnCok = bellek.reduce((a, b) => Math.max(a, b.js), 0); } return { is, sonuc: r, hatalar, log, olay, dokunuslar }; };
  try {
    await p.goto(sv.adres);
    await bolumBaslat(p, is.wid, is.ei);
    // ağ öykünmesi bölüm açıldıktan sonra (geliştirme sunucusunun yüzlerce modülü yayındaki sitede birkaç dosyadır)
    if (AG && cdp && AGLAR[AG]) { try { await cdp.send('Network.enable'); await cdp.send('Network.emulateNetworkConditions', { offline: false, ...AGLAR[AG] }); } catch (e) { /* yok */ } }
    p.on('crash', () => olay.push({ t: (log[log.length - 1] || { t: 0 }).t, tip: 'COKME' }));
    if (SONDAN) { await p.waitForFunction(() => window.__senaryo.S.playing, null, { timeout: 60000 }); await p.evaluate(() => { const s = window.__senaryo, n = s.S.ep.nodes; const id = Object.keys(n).find(k => n[k].son); s.goNode(id); }); }
    const W = CIHAZ[is.cihaz].viewport.width, H = CIHAZ[is.cihaz].viewport.height;
    const bas = Date.now(); let son = null, okunanBas = 0, okunan = '', bosBas = 0, sonrakiyeGecti = false, ei0 = is.ei, bitti = false, secBekle = 0;
    while (!bitti && Date.now() - bas < ENCOK_DK * 60e3) {
      if (Date.now() - bellekT > 10000) {
        bellekT = Date.now(); let js = 0;
        try { const m = await cdp.send('Performance.getMetrics'); js = Math.round((m.metrics.find(x => x.name === 'JSHeapUsedSize') || { value: 0 }).value / 1048576); } catch (e) { /* yok */ }
        const ornek = { sn: Math.round((Date.now() - bas) / 1000), js, renderer: ESZ === 1 ? rendererMB() : 0 };
        if (AYRINTI) { try { ornek.sayfa = await p.evaluate(() => window.__bellekSay && window.__bellekSay()); ornek.dom = await cdp.send('Memory.getDOMCounters'); } catch (e) { /* yok */ } ornek.ayirici = await ayiriciDokum(); }
        bellek.push(ornek);
        if (AYRINTI) console.error('  bellek ' + JSON.stringify(ornek));
      }
      const yeni = await p.evaluate(() => window.__akisCek ? window.__akisCek() : []);
      if (Date.now() - sesT > 3000) { sesT = Date.now(); await sesTopla(); }
      for (const v of yeni) { log.push(v); if (!v.uzunGorev) son = v; }
      const now = await p.evaluate(() => performance.now());
      if (!son) { await p.waitForTimeout(80); continue; }
      // sonraki bölümün ilk altyazısı göründü: ölçüm biter
      if (sonrakiyeGecti && son.ep !== ei0 && son.txt && !son.fade && !son.ac) { olay.push({ t: now, tip: 'sonraki-ilk-satir' }); bitti = true; break; }
      if (son.end) { olay.push({ t: now, tip: 'son-ekrani' }); bitti = true; break; }
      if (son.sec) {
        if (!secBekle) secBekle = now + 300 + rastgele() * 500;
        if (now >= secBekle) {
          const r = await p.evaluate(i => { const L = [...document.querySelectorAll('#choices.on button:not(#ipucu)')]; const b = L[Math.floor(i * L.length)]; if (!b) return null; const q = b.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, t: b.textContent.slice(0, 50), n: L.length }; }, rastgele());
          if (r) { await dokun(r.x, r.y, 'secim'); olay.push({ t: now, tip: 'secim', metin: r.t, n: r.n }); }
          secBekle = 0; await p.waitForTimeout(250);
        }
        await p.waitForTimeout(60); continue;
      }
      secBekle = 0;
      if (son.oyun === 'oyna') {
        const r = await p.evaluate(() => { const L = [...document.querySelectorAll('#oyun.on [data-bot]:not(:disabled)')].filter(b => { const q = b.getBoundingClientRect(); return q.width && q.top >= 0 && q.bottom <= innerHeight; }); const b = L[0]; if (!b) return null; const q = b.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, t: (b.textContent || b.getAttribute('aria-label') || '').slice(0, 40) }; });
        await p.waitForTimeout(450);
        if (r) { await dokun(r.x, r.y, 'oyun'); olay.push({ t: now, tip: 'oyun-dokunus', metin: r.t }); }
        await p.waitForTimeout(150); continue;
      }
      if (son.oyun === 'sonuc' && is.mod === 'dokun') {
        await p.waitForTimeout(500);
        const r = await p.evaluate(() => { const b = document.querySelector('#oyun.on .oy-devam'); if (!b) return null; const q = b.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; });
        if (r) await dokun(r.x, r.y, 'oyun-devam');
        await p.waitForTimeout(200); continue;
      }
      if (son.bs === 'cliff') {
        // oyuncu "gelecek bölümde" metnini okur, sonra dokunur
        const g = await p.evaluate(() => document.getElementById('bsGelecek').getAttribute('aria-label') || '');
        if (!okunanBas || okunan !== 'cliff') { okunanBas = now; okunan = 'cliff'; }
        // "Sonraki bölüm" düğmesi cliffhanger ekranındaysa: otomatik akışta geri sayım beklenir, dokunma modunda okuyunca ona dokunulur
        const ileri = await p.evaluate(() => { const b = document.getElementById('bsIleri'); if (!b || getComputedStyle(b).display === 'none') return null; const q = b.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, sayiyor: b.classList.contains('sayiyor') }; });
        if (ileri && is.mod === 'oto') { if (!sonrakiyeGecti) { sonrakiyeGecti = true; olay.push({ t: now, tip: 'geri-sayim' }); } }
        else if (now - okunanBas > (okur(kelime(g)) + 1.0) * 1000) {
          if (ileri) { await dokun(ileri.x, ileri.y, 'sonraki-bolum'); sonrakiyeGecti = true; olay.push({ t: now, tip: 'sonraki-bolum' }); }
          else await dokun(W / 2, H / 2, 'cliff');
          okunanBas = 0; okunan = '';
        }
        await p.waitForTimeout(80); continue;
      }
      if (son.bs === 'ozet') {
        if (okunan !== 'ozet') { okunanBas = now; okunan = 'ozet'; olay.push({ t: now, tip: 'ozet' }); }
        if (now - okunanBas > 1200) {
          const r = await p.evaluate(() => { const b = document.getElementById('bsSonraki'); if (!b || b.disabled) return null; b.scrollIntoView({ block: 'center' }); const q = b.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2, t: b.textContent }; });
          if (!r) { olay.push({ t: now, tip: 'sonraki-yok' }); bitti = true; break; }
          await dokun(r.x, r.y, 'sonraki-bolum'); olay.push({ t: now, tip: 'sonraki-bolum' }); sonrakiyeGecti = true; okunan = '';
          await p.waitForTimeout(300);
        }
        await p.waitForTimeout(80); continue;
      }
      if (is.mod === 'dokun') {
        const okunacak = son.txt && !son.typing && !son.fade;
        if (okunacak) {
          bosBas = 0;
          const anahtar = son.node + '|' + son.lineI + '|' + son.pI + '|' + son.txt.length;
          if (okunan !== anahtar) { okunan = anahtar; okunanBas = now; }
          if (now - okunanBas > okur(kelime(son.txt)) * 1000) { await dokun(Math.round(W * 0.5), Math.round(H * 0.6), 'satir'); okunan = ''; }
        } else if (son.ac === 'kart' || son.ac === 'ozet') {
          // açılış kartı: başlığı okuyunca dokunur (özetli kartta özeti okur)
          const t = await p.evaluate(() => document.getElementById('acilis').innerText || '');
          if (okunan !== 'ac') { okunan = 'ac'; okunanBas = now; }
          if (now - okunanBas > Math.min(6, okur(kelime(t)) * (son.ac === 'ozet' ? 1 : 0.5)) * 1000) { await dokun(W / 2, H / 2, 'acilis'); okunan = ''; }
        } else {
          // okunacak bir şey yok: sabırsız oyuncu 1,2 sn sonra dokunur
          if (!bosBas) bosBas = now;
          if (now - bosBas > ESIK * 1000) { await dokun(Math.round(W * 0.5), Math.round(H * 0.45), 'bos'); bosBas = now; }
        }
      }
      await p.waitForTimeout(70);
    }
    log.push(...(await p.evaluate(() => window.__akisCek ? window.__akisCek() : [])));
    await sesTopla();
    return sonucla();
  } catch (e) {
    // sayfa çöktüyse (bellek) o ana kadarki kayıt yine çözümlenir
    hatalar.push('ÇALIŞTIRMA: ' + e.message.slice(0, 200));
    return sonucla(true);
  } finally { await ctx.close().catch(() => {}); }
}

// ---------------------------------------------------------------- çözümleme
// Her örnek, bir sonraki örneğe kadar sürer. "İçerik": okunabilir altyazı (yazılıyor ya da yazıldı), seçim düğmeleri,
// oynanan mini oyun, okunacak özetli açılış kartı, cliffhanger metni, bölüm sonu özeti (düğmeli). Gerisi boş ekran.
function cozumle(is, log, olay, dokunuslar) {
  const L = log.filter(v => !v.uzunGorev), uzunlar = log.filter(v => v.uzunGorev).map(v => v.uzunGorev);
  if (!L.length) return null;
  // Ana iş parçacığının uzun görevleri (longtask; > 200 ms): ölçüm makinesi aşırı yüklüyken sayfa saniyelerce donabilir.
  // Bir aralığın bu donmalarla örtüşen kısmı "takılma" olarak ayrı sayılır; ölü zaman ve uzun satır ondan arındırılır.
  const donmalar = log.filter(v => v.uzunGorev > 200).map(v => [v.t - v.uzunGorev, v.t]);
  const donma = (a, b) => donmalar.reduce((x, [c, d]) => x + Math.max(0, Math.min(b, d) - Math.max(a, c)), 0) / 1000;
  // ölçüm, bölüm başladığı (oyun durumuna geçildiği) andan başlar: sayfanın yüklenmesi sayılmaz
  const i0 = Math.max(0, L.findIndex(v => v.playing)); L.splice(0, i0);
  const t0 = L[0].t, tSon = L[L.length - 1].t;
  // telefon ekranındaki mesajlar da içeriktir (karakter satırı mesaj balonu olur, altyazı boş kalır)
  const icerik = v => ((v.txt || (v.tel && v.telk)) && v.fade !== 'on' && v.fade !== 'yukle') || v.sec || v.oyun === 'oyna' || v.ac === 'ozet' || v.bs;
  const neden = v => v.fade === 'yukle' ? 'yükleniyor (karartma)' : v.fade ? 'karartma' : v.ac === 'kart' ? 'açılış kartı' : v.ac === 'kapan' ? 'açılış kartı kapanıyor'
    : v.oyun === 'sonuc' ? 'mini oyun sonuç kartı' : v.kur || v.gezi === 'kurulus' ? 'kuruluş planı' : v.gezi === 'ara' ? 'ara plan' : v.yuk ? 'karakter yükleniyor' : !v.playing ? 'oyun dışı' : v.busy ? 'meşgul' : 'boş';
  const bosluklar = []; let bos = null;
  for (let i = 0; i < L.length; i++) {
    const v = L[i], b = !icerik(v);
    if (b && !bos) bos = { bas: v.t, nedenler: {} };
    if (bos && b) { const s = ((L[i + 1] || v).t - v.t); const n = neden(v); bos.nedenler[n] = (bos.nedenler[n] || 0) + s; }
    if (bos && (!b || i === L.length - 1)) { bos.son = v.t; bos.donma = donma(bos.bas, bos.son); bos.sure = (bos.son - bos.bas) / 1000 - bos.donma; if (bos.sure > ESIK) bosluklar.push({ t: +((bos.bas - t0) / 1000).toFixed(1), sure: +bos.sure.toFixed(2), donma: +bos.donma.toFixed(1), neden: Object.entries(bos.nedenler).sort((a, b) => b[1] - a[1]).map(([k, s]) => k + ' ' + (s / 1000).toFixed(1)).join(', '), sonra: (v.txt || (v.sec ? 'SEÇİM' : v.oyun ? 'OYUN' : v.bs || '')).slice(0, 40) }); bos = null; }
  }
  // parça gösterimleri: aynı (düğüm, satır, parça) boyunca yazı ekranda
  const parcalar = []; let cur = null;
  for (let i = 0; i < L.length; i++) {
    // parça, ekranda okunan şey olduğu sürece sürer: seçim, mini oyun, karartma ya da bölüm sonu ekranı gelince biter
    const v = L[i], ust = v.sec || v.oyun || v.bs || v.ac || v.fade;
    const telM = !v.txt && v.tel && v.telk;
    const k = ust ? null : v.txt ? v.ep + '|' + v.node + '|' + v.lineI + '|' + v.pI : telM ? v.ep + '|' + v.node + '|' + v.lineI + '|tel' : null;
    if (cur && k !== cur.k) { cur.son = v.t; parcalar.push(cur); cur = null; }
    if (k && !cur) cur = { k, bas: v.t, yazildi: null, txt: v.txt || v.tmt || '', who: telM ? 'telefon' : v.who };
    if (cur) { if (!v.typing && cur.yazildi === null) cur.yazildi = v.t; const tt = telM ? (v.tmt || '') : v.txt; if (tt.length > cur.txt.length) cur.txt = tt; }
  }
  if (cur) { cur.son = tSon; parcalar.push(cur); }
  let kelimeTop = 0; const uzun = [];
  for (const p of parcalar) {
    const k = kelime(p.txt); kelimeTop += k; p.donma = donma(p.bas, p.son); p.sure = (p.son - p.bas) / 1000 - p.donma;
    if (is.mod === 'oto' && p.sure - rahat(k) > ESIK) uzun.push({ t: +((p.bas - t0) / 1000).toFixed(1), sure: +p.sure.toFixed(1), donma: +p.donma.toFixed(1), kelime: k, beklenen: +rahat(k).toFixed(1), who: p.who, txt: p.txt.slice(0, 50) });
  }
  // boşa giden dokunuş: 1,5 sn içinde ekranda hiçbir şey değişmedi (örnek imzası aynı kaldı)
  const bosDokunus = [];
  for (const d of dokunuslar) {
    // (yüklü makinede dokunuşun işlenmesi gecikebilir: 1,5 sn beklenir)
    const once = [...L].reverse().find(v => v.t <= d.t), sonra = L.find(v => v.t > d.t && v.t <= d.t + 1500);
    if (once && !sonra && donma(d.t, d.t + 1500) < 0.3) bosDokunus.push({ t: +((d.t - t0) / 1000).toFixed(1), neden: d.neden, durum: neden(once) + (once.txt ? ' · "' + once.txt.slice(0, 30) + '"' : '') });
  }
  // bölüm sınırı: ilk bölümün sonu (cliff/özet ilk görünüşü) ve sonraki bölümün ilk satırı
  const ilkBs = L.find(v => v.bs), sonrakiIlk = L.find(v => v.ep !== is.ei && v.txt && !v.fade);
  const bolumSure = ((ilkBs ? ilkBs.t : tSon) - t0) / 1000, gecis = ilkBs && sonrakiIlk ? (sonrakiIlk.t - ilkBs.t) / 1000 : null;
  const ilkSatir = L.find(v => v.txt && !v.fade);
  const bolumKelime = parcalar.filter(p => ilkBs ? p.bas < ilkBs.t : true).reduce((a, p) => a + kelime(p.txt), 0);
  const olu = bosluklar.filter(b => !ilkBs || b.t * 1000 + t0 < ilkBs.t).reduce((a, b) => a + b.sure, 0);
  const dokBolum = dokunuslar.filter(d => !ilkBs || d.t < ilkBs.t);
  return {
    ad: is.ad, bolumSn: +bolumSure.toFixed(0), ilkSatirSn: ilkSatir ? +((ilkSatir.t - t0) / 1000).toFixed(1) : null,
    kelime: bolumKelime, sn1000: bolumKelime ? +(bolumSure / bolumKelime * 1000).toFixed(0) : null,
    oluSn: +olu.toFixed(1), oluSayi: bosluklar.length, oluOran: +(olu / Math.max(1, bolumSure) * 100).toFixed(1),
    uzunSatir: uzun.length, dokunus: dokBolum.length, dokunusSatir: dokBolum.filter(d => d.neden === 'satir').length, bosDokunus: bosDokunus.length,
    secim: olay.filter(o => o.tip === 'secim').length, oyun: L.filter((v, i) => v.oyun === 'oyna' && !(L[i - 1] && L[i - 1].oyun === 'oyna')).length,
    gecisSn: gecis === null ? null : +gecis.toFixed(1), gecisDokunus: ilkBs ? dokunuslar.filter(d => d.t >= ilkBs.t).length : null,
    uzunGorev: uzunlar.length, uzunGorevEnCok: uzunlar.length ? Math.max(...uzunlar) : 0, donmaSn: +donma(t0, ilkBs ? ilkBs.t : tSon).toFixed(0),
    bosluklar, uzun: uzun.slice(0, 40), bosDokunuslar: bosDokunus.slice(0, 40)
  };
}

// ---------------------------------------------------------------- ana
// --yeniden klasör: kaydedilmiş günlükler (--gunluk) yeniden çözümlenir, tarayıcı açılmaz
const YENIDEN = bayrak('yeniden', '');
if (YENIDEN) {
  const { readdirSync, readFileSync } = await import('node:fs');
  const R = readdirSync(YENIDEN).filter(f => f.endsWith('.json')).sort().map(f => {
    const d = JSON.parse(readFileSync(join(YENIDEN, f))), [wid, b, cihaz, mod] = f.replace('.json', '').split('_');
    const r = cozumle({ wid, ei: +b - 1, cihaz, mod, ad: [wid, b, cihaz, mod].join(':') }, d.log, d.olay || [], d.dokunuslar || []);
    if (r) { r.cokme = !!(d.sonuc && d.sonuc.cokme); r.bellekEnCok = d.sonuc && d.sonuc.bellekEnCok; }
    return r;
  }).filter(Boolean);
  yazdir(R); if (JSON_CIKTI) writeFileSync(JSON_CIKTI, JSON.stringify(R, null, 1));
  process.exit(0);
}
function yazdir(sonuclar) {
  console.table(sonuclar.map(({ bosluklar, uzun, bosDokunuslar, bellek, sesGecikme, ...r }) => r));
  for (const s of sonuclar) {
    console.log('\n## ' + s.ad);
    for (const b of s.bosluklar) console.log(`  ölü ${String(b.sure).padStart(5)} sn @${b.t}s  ${b.neden}  → ${b.sonra}`);
    for (const u of s.uzun.slice(0, 12)) console.log(`  uzun ${u.sure} sn (beklenen ${u.beklenen}, ${u.kelime} k) @${u.t}s ${u.who}: ${u.txt}`);
    for (const d of s.bosDokunuslar.slice(0, 12)) console.log(`  boşa dokunuş @${d.t}s (${d.neden}) ${d.durum}`);
  }
}
const pw = await playwright(); if (!pw) { console.error('Playwright yok'); process.exit(1); }
const sv = URETIM ? await uretimSunucuAc() : await sunucuAc(); const tarayici = await tarayiciAc(['--disable-webgl', '--disable-3d-apis']);
if (AYRINTI) { try { tarayiciCdp = await tarayici.newBrowserCDPSession(); } catch (e) { tarayiciCdp = null; } }
const sonuclar = []; let sira = 0;
if (GUNLUK) mkdirSync(GUNLUK, { recursive: true });
const isci = async () => {
  while (sira < isler.length) {
    const is = isler[sira++]; const b = Date.now();
    try {
      const r = await calistir(tarayici, sv, is);
      sonuclar.push(r.sonuc);
      if (GUNLUK) writeFileSync(join(GUNLUK, is.ad.replace(/:/g, '_') + '.json'), JSON.stringify({ sonuc: r.sonuc, olay: r.olay, dokunuslar: r.dokunuslar, hatalar: r.hatalar, log: r.log }, null, 0));
      const s = r.sonuc; if (!s) { console.error(is.ad + ': kayıt yok ' + r.hatalar.join(' | ')); continue; }
      console.error(`${is.ad}${s.cokme ? ' (ÇÖKTÜ)' : ''}: ${Math.round((Date.now() - b) / 1000)} sn · bellek ${s.bellekEnCok} MB (js ${s.jsEnCok}) · bölüm ${s.bolumSn} sn · ölü ${s.oluSn} sn (${s.oluSayi}) · uzun ${s.uzunSatir} · dokunuş ${s.dokunus} (boşa ${s.bosDokunus}) · geçiş ${s.gecisSn} sn · ${s.sn1000} sn/1000k · ses başı medyan ${s.sesMedyan} ms p90 ${s.sesP90} (${s.sesSatir} satır, >500 ms: ${s.ses500}, play() anında tamponda %${s.sesHazir}) · hata ${r.hatalar.length}`);
    } catch (e) { console.error(is.ad + ': HATA ' + e.message); }
  }
};
await Promise.all(Array.from({ length: ESZ }, isci));
await tarayici.close(); await sv.kapat();
yazdir(sonuclar.filter(Boolean));
if (JSON_CIKTI) writeFileSync(JSON_CIKTI, JSON.stringify(sonuclar, null, 1));
