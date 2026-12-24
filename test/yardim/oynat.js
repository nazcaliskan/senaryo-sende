// Takılma bekçisi: bir bölümü yalnızca dokunarak (ve karar anında ilk seçeneği seçerek) baştan sona oynatır.
// Her adımda oyunun "ilerleme imzası" (düğüm, satır, karar, açık ekran) okunur; imza `sinir` ms boyunca değişmezse
// takılma sayılır ve tanı bilgisiyle (ekran görüntüsü, durum) hata fırlatılır.

// Sayfadaki durum: imza ve tanı için gerekenler.
const durumOku = () => {
  const s = window.__senaryo; if (!s) return { hazir: false };
  if (!window.__kare) { window.__kare = 1; const say = () => { window.__kare++; requestAnimationFrame(say); }; requestAnimationFrame(say); }
  const S = s.S, st = s.state(), $ = id => document.getElementById(id);
  const on = id => !!($(id) && $(id).classList.contains('on'));
  const nodeId = S.ep && S.node ? Object.keys(S.ep.nodes).find(k => S.ep.nodes[k] === S.node) : null;
  // mini oyun açıksa (src/ui/oyun.js) bekçi oyunun [data-bot] düğmelerine dokunur
  const butonlar = [...document.querySelectorAll('#choices.on button:not(#ipucu), #oyun.on [data-bot]:not(:disabled)')].map(b => { const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, w: r.width, h: r.height, gorunur: r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth }; });
  return {
    hazir: true, playing: S.playing, nodeId, lineI: st.lineI, n: st.n, busy: st.busy, typing: st.typing, waiting: st.waitingChoice,
    acilis: on('acilis') && !$('acilis').classList.contains('kapan'), bolumSonu: on('bolumSonu'), end: on('end'), fade: $('fade').classList.contains('on'),
    play: on('play'), ortu: [...document.querySelectorAll('.overlay.on, #defter.on')].map(e => e.id).join(','), kare: window.__kare, oto: s.otoDurum(), metin: ($('text') && $('text').textContent || '').slice(0, 60), butonlar, ei: S.ei, ekranW: innerWidth, ekranH: innerHeight
  };
};

const imzaOf = d => [d.nodeId, d.lineI, d.waiting, d.acilis, d.bolumSonu, d.end, d.butonlar.length].join('|');

// Bölümü başlatır (sezonlu hikâyede ei. bölüm; kısa hikâyede baştan).
export async function bolumBaslat(sayfa, wid, ei) {
  await sayfa.waitForFunction(() => !!(window.__senaryo && window.__senaryo.WORLDS), null, { timeout: 60000 });
  await sayfa.evaluate(([wid, ei]) => {
    const s = window.__senaryo, w = s.WORLDS.find(x => x.id === wid);
    if (w.sezonlar) s.startEpisode(w, ei, 'yeni'); else s.startWorld(w, true);
  }, [wid, ei]);
}

// Dokunma: telefonda gerçek dokunuş (touchscreen.tap), masaüstünde fare tıklaması.
async function dokun(sayfa, x, y, dokunmatik) {
  if (dokunmatik) await sayfa.touchscreen.tap(x, y); else await sayfa.mouse.click(x, y);
}

// mod: 'dokun' (her adımda dokun) ya da 'oto' (yalnızca karar anında seç; satırlar kendiliğinden akmalı)
export async function bolumOynat(sayfa, { dokunmatik = false, sinir = 15000, adim = 220, enCokSure = 15 * 60e3, mod = 'dokun', kayit = null, gunluk = null, yalnizcaSure = 0 } = {}) {
  const bas = Date.now(); let ei0, sonKare = 0, sonImza = '', sonDegisim = Date.now(), adimNo = 0, satir = 0, karar = 0;
  const gecmis = [];
  while (true) {
    const d = await sayfa.evaluate(durumOku);
    if (ei0 === undefined && d.hazir && d.playing) ei0 = d.ei;
    // Bölüm sonu ekranı ya da (sonu gören bir dokunuş "Sonraki bölüm"e denk geldiyse) sonraki bölüme geçildi: bölüm bitti.
    if (d.bolumSonu || d.end || (ei0 !== undefined && d.ei !== ei0)) return { sure: Date.now() - bas, satir, karar, son: d.end ? 'end' : 'bolumSonu', gecmis };
    const imza = imzaOf(d);
    if (imza !== sonImza) { if (d.lineI !== undefined) satir++; sonImza = imza; sonDegisim = Date.now(); sonKare = d.kare; gecmis.push(imza); if (gecmis.length > 12) gecmis.shift(); if (gunluk) gunluk(Math.round((Date.now() - bas) / 1000) + 's ' + imza + ' ' + d.metin.slice(0, 30)); }
    // Sayfanın kendisi çizilemiyorsa (makine aşırı yüklü: kare hızı < 2) bu bir oyun takılması değildir; en çok 4 katı
    // beklenir. Kareler akarken ilerleme yoksa takılmadır.
    else if (Date.now() - sonDegisim > sinir && ((d.kare - sonKare) / ((Date.now() - sonDegisim) / 1000) >= 2 || Date.now() - sonDegisim > sinir * 4)) {
      const hata = new Error('Takıldı: ' + Math.round((Date.now() - sonDegisim) / 1000) + ' sn ilerleme yok (bu sürede ' + (d.kare - sonKare) + ' kare çizildi). Durum: ' + JSON.stringify(d) + ' Son imzalar: ' + gecmis.join(' > '));
      hata.durum = d; if (kayit) await sayfa.screenshot({ path: kayit }).catch(() => {});
      throw hata;
    }
    // yalnizcaSure: bölümü bitirmeden yalnızca bu kadar ms oynat (otomatik akış satır başına saniyeler sürer)
    if (yalnizcaSure && Date.now() - bas > yalnizcaSure) return { sure: Date.now() - bas, satir, karar, son: 'sure', gecmis };
    if (Date.now() - bas > enCokSure) throw new Error('Bölüm ' + Math.round(enCokSure / 60000) + ' dakikada bitmedi (sonsuz döngü?). Durum: ' + JSON.stringify(d));
    adimNo++;
    if (d.waiting && d.butonlar.length) {
      const b = d.butonlar[0];
      if (!b.gorunur) throw new Error('Seçim düğmesi ekranın dışında: ' + JSON.stringify(b) + ' ekran ' + d.ekranW + 'x' + d.ekranH);
      await dokun(sayfa, b.x, b.y, dokunmatik); karar++;
      await sayfa.waitForTimeout(adim * 3);
      continue;
    }
    if (mod === 'dokun' || d.acilis) {
      // Ekranın farklı yerlerine dokun: ortaya (sahne / telefon), altyazıya, üst üçte birlik boşluğa.
      const yer = [[0.5, 0.5], [0.5, 0.88], [0.3, 0.3]][adimNo % 3];
      await dokun(sayfa, Math.round(d.ekranW * yer[0]), Math.round(d.ekranH * yer[1]), dokunmatik);
    }
    await sayfa.waitForTimeout(adim);
  }
}
