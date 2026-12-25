// Kayıtlı ses katmanları: müzik temaları ve bazı ortam sesleri için public/muzik/ altındaki Opus/WebM dosyalarını çalar.
// Tembel yükleme: yalnızca çalınacak parça indirilir (service worker ilk kullanımda önbelleğe alır).
// Belleği şişirmemek için en çok birkaç çözülmüş tampon tutulur. Dosya yüklenemez ya da çözülemezse katman, verilen
// sentez kurucusuna (yedek) düşer; dosya geç gelirse sentezden kayda yumuşak geçiş yapılır.
// Kurucu, ses.js'teki katmanlarla aynı biçimde: (ctx, out) => { kaynaklar, tick(t0, t1), kapat() }
import { MUZIK_KAYITLARI, ORTAM_KAYITLARI, MUZIK_KLASOR, UZANTI } from './kayitlar.js';

const BEKLE = 4;          // ilk parça bu kadar saniyede gelmezse sentez başlar (gelince kayda geçilir)
const XF = 3;             // parçalar arası çapraz geçiş (sn); dosyaların sonunda zaten fade var
const ON_YUKLE = 20;      // sıradaki parça, şimdikinin bitmesine bu kadar kala indirilmeye başlar
// Bellekte tutulan çözülmüş tampon sayısı. Çözülmüş bir müzik parçası büyüktür (2 dk, 48 kHz stereo float: ~47 MB);
// çalan parçalar katmanın kendisinde tutulur, buradaki sınır yalnızca çalmayanları (bir önceki tema) bırakır.
const EN_COK_TAMPON = 2;
export const MUZIK_KAZANC = 0.5, ORTAM_KAZANC = 0.5;   // kayıtları sentez düzeyine oturtan çarpanlar (-18 LUFS dosyalar)

export const kayitDurum = { istek: 0, cozuldu: 0, hata: 0, son: null, sonHata: null };
let destek = null;
export function kayitDestegi() {
  if (destek === null) {
    try { const a = document.createElement('audio'); destek = !!(a.canPlayType && a.canPlayType('audio/webm; codecs="opus"')) && typeof fetch === 'function'; } catch (e) { destek = false; }
  }
  return destek;
}
export const kayitUrl = dosya => new URL(MUZIK_KLASOR + dosya + UZANTI, document.baseURI).href;

// url -> { p: Promise<AudioBuffer>, t } (en son kullanılanlar tutulur)
const tamponlar = new Map();
function coz(ctx, ab) {
  return new Promise((ok, red) => { const p = ctx.decodeAudioData(ab, ok, red); if (p && p.then) p.then(ok, red); });
}
export function kayitYukle(ctx, dosya) {
  const url = kayitUrl(dosya), anahtar = url + '@' + ctx.sampleRate, v = tamponlar.get(anahtar);
  if (v) { v.t = performance.now(); return v.p; }
  kayitDurum.istek++;
  const p = fetch(url).then(r => { if (!r.ok) throw new Error(url + ': HTTP ' + r.status); return r.arrayBuffer(); })
    .then(ab => coz(ctx, ab))
    .then(b => { kayitDurum.cozuldu++; kayitDurum.son = dosya; return b; })
    .catch(e => { kayitDurum.hata++; kayitDurum.sonHata = String(e && e.message || e); tamponlar.delete(anahtar); throw e; });
  tamponlar.set(anahtar, { p, t: performance.now() });
  if (tamponlar.size > EN_COK_TAMPON) {
    const eski = [...tamponlar.entries()].sort((a, b) => a[1].t - b[1].t)[0];
    if (eski && eski[0] !== anahtar) tamponlar.delete(eski[0]);
  }
  return p;
}
// Genel kayıt katmanı. liste: [{ dosya }], ops: { dongu: { uzun } | null, kazanc, yedek(ctx, out) }
function kayitKatmani(liste, ops) {
  return (ctx, out) => {
    const k = { kaynaklar: [], kapali: false, tick: () => {}, kapat() { k.kapali = true; } };
    const ana = ctx.createGain(); ana.gain.value = ops.kazanc; ana.connect(out);
    let sentez = null, sentezG = null, sira = Math.floor(Math.random() * liste.length), simdiki = null, sonraki = null, siradaki = null;
    const ekle = s => { k.kaynaklar.push(s); s.onended = () => { const i = k.kaynaklar.indexOf(s); if (i >= 0) k.kaynaklar.splice(i, 1); }; };

    function sentezBaslat() {
      if (k.kapali || sentez || !ops.yedek) return;
      sentezG = ctx.createGain(); sentezG.connect(out);
      if (ops.yanki) { const s = ctx.createGain(); s.gain.value = ops.yanki.miktar; sentezG.connect(s); s.connect(ops.yanki.hedef); }
      sentez = ops.yedek(ctx, sentezG);
      for (const s of sentez.kaynaklar || []) k.kaynaklar.push(s);
    }
    function sentezKapat(t) {
      if (!sentez) return;
      const s = sentez, g = sentezG, ks = (s.kaynaklar || []).slice(); sentez = null;
      g.gain.setValueAtTime(1, t); g.gain.linearRampToValueAtTime(0.0001, t + XF);
      setTimeout(() => { for (const x of ks) { try { x.stop(); } catch (e) { /* durmuş */ } } g.disconnect(); }, (XF + 0.5) * 1000);
    }
    // Bir tamponu t anında başlatır; girisSure > 0 ise sesi yavaşça açar.
    function cal(b, t, girisSure) {
      const s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = b; s.connect(g); g.connect(ana);
      if (girisSure > 0) { g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(1, t + girisSure); }
      if (ops.dongu) { s.loop = true; s.loopStart = 0; s.loopEnd = Math.min(ops.dongu.uzun, b.duration); }
      s.start(t); ekle(s);
      simdiki = { b, bitis: ops.dongu ? Infinity : t + b.duration };
      sonraki = ops.dongu ? null : simdiki.bitis - XF;
    }
    function siradakiniHazirla() {
      if (siradaki || liste.length < 1) return;
      sira = (sira + 1) % liste.length;
      const p = liste.length === 1 ? Promise.resolve(simdiki.b) : kayitYukle(ctx, liste[sira].dosya);
      siradaki = { b: null, hata: false };
      const bu = siradaki;
      p.then(b => { bu.b = b; }, () => { bu.hata = true; });
    }

    const ilk = liste[sira];
    let basladi = false;
    const t0 = ctx.currentTime;
    kayitYukle(ctx, ilk.dosya).then(b => {
      if (k.kapali) return;
      const now = ctx.currentTime, gec = !!sentez;
      if (gec) sentezKapat(now + 0.05);
      cal(b, now + 0.05, gec ? XF : (now - t0 > 0.3 ? 0.8 : 0)); basladi = true;
    }, () => { if (!basladi) sentezBaslat(); });
    // Belli sürede gelmezse sentez çalsın (dosya sonra gelirse yukarıdaki geçiş devreye girer).
    let beklemeBitti = false;

    k.tick = (a, z) => {
      if (sentez && sentez.tick) sentez.tick(a, z);
      const now = ctx.currentTime;
      if (!basladi && !beklemeBitti && now - t0 > BEKLE) { beklemeBitti = true; sentezBaslat(); }
      if (k.kapali || !simdiki || sonraki === null) return;
      if (now >= sonraki - ON_YUKLE) siradakiniHazirla();
      // sıradaki parça zamanında gelmediyse (yavaş ağ) şimdikini yeniden çal
      if (now >= sonraki - 0.4 && siradaki && (siradaki.b || siradaki.hata || now >= sonraki + 1)) {
        const b = siradaki.b || simdiki.b; siradaki = null;
        cal(b, Math.max(sonraki, now + 0.05), 1.5);
      }
    };
    return k;
  };
}

export const muzikKaydiVar = ad => kayitDestegi() && !!(MUZIK_KAYITLARI[ad] && MUZIK_KAYITLARI[ad].length);
export const ortamKaydiVar = ad => kayitDestegi() && !!ORTAM_KAYITLARI[ad];
// Müzik teması: kayıtlı parçalar sırayla; yedek = sentez tema kurucusu, yanki = { hedef, miktar } (yalnız sentez için).
export const muzikKayitKur = (ad, yedek, yanki) => kayitKatmani(MUZIK_KAYITLARI[ad], { kazanc: MUZIK_KAZANC, yedek, yanki });
// Ortam: tek dosya, dikişsiz döngü.
export const ortamKayitKur = (ad, yedek) => { const o = ORTAM_KAYITLARI[ad]; return kayitKatmani([o], { kazanc: ORTAM_KAZANC * (o.kazanc || 1), dongu: { uzun: o.uzun }, yedek }); };
