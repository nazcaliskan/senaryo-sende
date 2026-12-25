// Mini oyunlar (DOM'dan bağımsız kurallar; arayüz src/ui/oyun.js, motor src/engine/dialog.js).
//
// Mini oyun bir karar düğümüdür: satırlar bitince seçenek düğmeleri yerine oyun açılır, oyunun SONUCU düğümün
// `choices` listesinden birini seçer ve o karar her zamanki gibi uygulanır (bayrak, güven, delil, görev adımı, hedef).
// Böylece hikâye grafiği, benzetim ve testler değişmeden çalışır: oyun yalnızca hangi kararın seçileceğini belirler.
//   choices: [{ t: 'Üçünü de buldun', to: 'x', sonuc: 'tamam', adim: 'kanit1.mail' }, { t: 'Vazgeçtin', to: 'x', sonuc: ['eksik', 'gec'] }]
// Eşleşme: sonucu içeren seçenek; yoksa `sonuc`u olmayan seçenek (genel); yoksa görünen ilk seçenek. Oyun asla kilitlenmez.
//
// Türler:
//   ara     sahnede dokunarak ara: noktalar: [{ yer (plakadaki eşya, src/engine/plaka_yerleri.js) | x, y (ekran yüzdesi), ad, t, bos? }], gerek?, hak?
//           -> 'tamam' | 'eksik' | 'gec'
//   sohbet  telefonda canlı yazışma: kim, baslik?, grup?, akis: [[kim, metin, koşul?], ['ben', metin], { secenek: [{ t, y?, if?, cevap?: [[kim, metin]], sonuc? }] }]
//           -> son seçilen seçeneğin sonucu, yoksa puan: 'iyi' (>0) | 'orta' (0) | 'kotu' (<0) | 'gec'
//   kanit   eşya/delil göster: kim?, esyalar: [{ id, ad?, t?, delil?, if?, sonuc? }], dogru?: 'id' | [...] -> eşyanın sonucu ('dogru' | 'yanlis' ya da yazarın) | 'gec'
//   sira    olayları sırala: kartlar: ['ilk', 'ikinci', ...] (doğru sıra), hata?: 3 -> 'dogru' | 'yanlis' | 'gec'
// Süreli karar (oyun değil, karar ekranı): düğümde sure: 8 (sn); süre dolunca `varsayilan: true` seçenek (yoksa sonuncusu) seçilir.
import { ozet } from './yonetmen.js';
import { noktaYeri } from './plaka_yerleri.js';

export const TURLER = ['ara', 'sohbet', 'kanit', 'sira'];
export const TUR_ADI = { ara: 'Ara', sohbet: 'Mesajlaş', kanit: 'Göster', sira: 'Sırala' };
export const VARSAYILAN_METIN = {
  tamam: 'Hepsini buldun.', eksik: 'Bu kadarı çıktı.', gec: 'Geçtin. Hikâye devam ediyor.',
  iyi: 'Yazışma iyi gitti.', orta: 'Fena değil.', kotu: 'Bu yazışma biraz soğuk geçti.',
  dogru: 'Tam isabet.', yanlis: 'Olmadı ama hayat devam ediyor.'
};

const esyaSonucu = (oyun, e) => e.sonuc || ([].concat(oyun.dogru || []).includes(e.id) ? 'dogru' : 'yanlis');

// Oyunun verebileceği bütün sonuçlar ('gec' her zaman dahil).
export function olasiSonuclar(oyun) {
  if (!oyun) return ['gec'];
  switch (oyun.tur) {
    case 'ara': return ['tamam', 'eksik', 'gec'];
    case 'sohbet': {
      const s = new Set(['iyi', 'orta', 'kotu', 'gec']);
      for (const x of oyun.akis || []) if (x && x.secenek) for (const o of x.secenek) if (o.sonuc) s.add(o.sonuc);
      return [...s];
    }
    case 'kanit': return [...new Set([...(oyun.esyalar || []).map(e => esyaSonucu(oyun, e)), 'gec'])];
    case 'sira': return ['dogru', 'yanlis', 'gec'];
    default: return ['gec'];
  }
}

// Görünen (koşulu tutan) seçenekler içinden sonuca uyanı seçer. secenekler: normChoice'lanmış liste.
export function sonucSecimi(secenekler, sonuc) {
  if (!secenekler || !secenekler.length) return null;
  return secenekler.find(c => c.sonuc !== undefined && [].concat(c.sonuc).includes(sonuc))
    || secenekler.find(c => c.sonuc === undefined)
    || (sonuc !== 'gec' && secenekler.find(c => [].concat(c.sonuc).includes('gec')))
    || secenekler[0];
}

// ---------------------------------------------------------------- ara (sahnede noktalar)

export const araGerek = oyun => { const gercek = (oyun.noktalar || []).filter(p => !p.bos).length; return Math.max(1, Math.min(gercek, oyun.gerek || gercek)); };
export const araHak = oyun => Math.max(araGerek(oyun), oyun.hak || araGerek(oyun) + 2);
export function araBaslat(oyun) { return { bulunan: new Set(), bakilan: new Set(), hak: araHak(oyun), bitti: null }; }
// Bir noktaya dokunuş. Dönen: { tip: 'bulundu' | 'bos' | 'zaten' | 'bitti', nokta, bitti }
// Bakış hakkı yalnızca boş noktada düşer (doğru yere bakmak ceza değildir).
export function araDokun(st, oyun, i) {
  const p = (oyun.noktalar || [])[i];
  if (st.bitti) return { tip: 'bitti', nokta: p, bitti: st.bitti };
  if (!p || st.bakilan.has(i)) return { tip: 'zaten', nokta: p, bitti: null };
  st.bakilan.add(i);
  if (p.bos) { st.hak--; if (st.hak <= 0 && st.bulunan.size < araGerek(oyun)) st.bitti = 'eksik'; return { tip: 'bos', nokta: p, bitti: st.bitti }; }
  st.bulunan.add(i);
  if (st.bulunan.size >= araGerek(oyun)) st.bitti = 'tamam';
  return { tip: 'bulundu', nokta: p, bitti: st.bitti };
}

// ---------------------------------------------------------------- sohbet

// secilenler: [{ y, sonuc? }] — son seçilen seçeneğin sonucu, yoksa toplam puanın yönü.
export function sohbetSonucu(secilenler) {
  for (let i = secilenler.length - 1; i >= 0; i--) if (secilenler[i] && secilenler[i].sonuc) return secilenler[i].sonuc;
  const p = secilenler.reduce((a, s) => a + ((s && s.y) || 0), 0);
  return p > 0 ? 'iyi' : p < 0 ? 'kotu' : 'orta';
}
// Mesajın "yazıyor…" süresi (ms): kısa mesaj hızlı düşer, uzun mesaj biraz bekletir.
export const yaziyorSure = t => Math.round(Math.max(550, Math.min(1700, 380 + String(t || '').length * 22)));

// ---------------------------------------------------------------- kanıt

// Gösterilebilecek eşyalar (koşulu tutanlar). delil: hikâyenin `deliller` sözlüğünden ad/açıklama alınır,
// koşulu yoksa 'delil_<id>' sayılır (delil bulunmadıysa gösterilmez).
export function kanitEsyalari(oyun, w, cond) {
  const D = (w && w.deliller) || {};
  return (oyun.esyalar || []).map(e => {
    const d = e.delil ? D[e.delil] || {} : {};
    const kosul = e.if !== undefined ? e.if : e.delil ? 'delil_' + e.delil : '';
    return { id: e.id, ad: e.ad || d.ad || e.id, t: e.t || d.t || '', sonuc: esyaSonucu(oyun, e), tepki: e.tepki || '', kosul };
  }).filter(e => !cond || cond(e.kosul));
}

// ---------------------------------------------------------------- sıra

// Kartların karışık (ama her oynanışta aynı) sırası; doğru sırayla aynı olmaz.
export function siraKaristir(kartlar, tohum = '') {
  const n = kartlar.length, idx = kartlar.map((_, i) => i);
  let h = ozet(tohum + kartlar.join('|')) || 1;
  for (let i = n - 1; i > 0; i--) { h = (Math.imul(h, 1103515245) + 12345) >>> 0; const j = h % (i + 1); [idx[i], idx[j]] = [idx[j], idx[i]]; }
  if (n > 1 && idx.every((v, i) => v === i)) idx.push(idx.shift());
  return idx;
}
export function siraBaslat(oyun) { return { dizilen: [], hata: 0, sinir: Math.max(1, oyun.hata || 3), bitti: null }; }
// k: kartın doğru sıradaki yeri. Dönen: { dogru, bitti }
export function siraDokun(st, k) {
  if (st.bitti || st.dizilen.includes(k)) return { dogru: false, bitti: st.bitti, zaten: true };
  if (k === st.dizilen.length) { st.dizilen.push(k); return { dogru: true, bitti: null }; }
  st.hata++; if (st.hata >= st.sinir) st.bitti = 'yanlis';
  return { dogru: false, bitti: st.bitti };
}
// Son kart dizildi mi (n kart)
export const siraTamam = (st, n) => st.dizilen.length >= n;

// ---------------------------------------------------------------- doğrulama

// Düğümdeki oyunun ve süreli kararın doğrulaması. w: hikâye, cast: bölüm kadrosu. Dönen: hata listesi.
export function oyunDogrula(n, w, cast, yer = '', bolumSet = '') {
  const err = [], o = n.oyun, kis = (s, m) => typeof s === 'string' && s.trim().length > 0 && s.length <= m;
  if (n.sure !== undefined) {
    if (!(typeof n.sure === 'number' && n.sure >= 4 && n.sure <= 30)) err.push(yer + ': sure 4-30 sn olmalı');
    if (!n.choices || n.choices.length < 2) err.push(yer + ': süreli karar en az iki seçenek ister');
    if ((n.choices || []).filter(c => c && c.varsayilan).length > 1) err.push(yer + ': birden çok varsayilan seçenek');
    if (o) err.push(yer + ': süreli karar ile mini oyun aynı düğümde olmaz');
    const v = (n.choices || []).find(c => c && c.varsayilan) || (n.choices || [])[n.choices.length - 1];
    if (v && v.if) err.push(yer + ': süre dolunca seçilecek seçeneğin koşulu olmamalı');
  }
  if (!o) return err;
  if (!TURLER.includes(o.tur)) { err.push(yer + ': oyun.tur ' + o.tur + ' tanımsız'); return err; }
  if (!n.choices || !n.choices.length) err.push(yer + ': oyun düğümünün choices (sonuçlar) listesi yok');
  if (n.tel) err.push(yer + ': oyun düğümünde tel olmaz (sohbet oyunu kendi telefonunu açar)');
  if (o.soru !== undefined && !kis(o.soru, 90)) err.push(yer + ': soru 1-90 karakter');
  const cs = (n.choices || []).map(c => Array.isArray(c) ? { t: c[0], to: c[1] } : c);
  for (const r of olasiSonuclar(o)) if (!cs.some(c => !c.if && (c.sonuc === undefined || [].concat(c.sonuc).includes(r))))
    err.push(yer + ': "' + r + '" sonucunu karşılayan koşulsuz seçenek yok (kilitlenebilir)');
  const kadro = k => k === 'ben' || (cast && cast[k]);
  if (o.tur === 'ara') {
    const P = o.noktalar || [], set = n.set || bolumSet || (w && w.set) || '';
    if (P.length < 2 || P.length > 9) err.push(yer + ': ara 2-9 nokta ister');
    for (const p of P) {
      // yer: mekân plakasındaki gerçek eşya (src/engine/plaka_yerleri.js); yoksa ekran yüzdesi x, y (eski biçim)
      if (p.yer !== undefined) { if (!noktaYeri(set, p)) err.push(yer + ': nokta yeri ' + JSON.stringify(p.yer) + ' "' + set + '" plakasında tanımlı değil: ' + p.ad); }
      else if (!(p.x >= 6 && p.x <= 94 && p.y >= 14 && p.y <= 78)) err.push(yer + ': nokta ekranın güvenli alanında değil (x 6-94, y 14-78): ' + p.ad);
      if (!kis(p.ad, 26)) err.push(yer + ': nokta adı 1-26 karakter: ' + p.ad);
      if (!kis(p.t, 160)) err.push(yer + ': nokta metni 1-160 karakter: ' + p.ad);
    }
    // üst üste binme: plaka yeri olanlar iki plakada da (yatay ve dikey), olmayanlar ekran yüzdesinde
    const konum = (p, yon) => { const Y = noktaYeri(set, p); return Y ? Y[yon] : [p.x, p.y]; };
    for (const yon of ['y', 'd']) for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
      if (yon === 'd' && !P[i].yer && !P[j].yer) continue;   // ekran yüzdesi: bir kez denetlenir
      const a = konum(P[i], yon), b = konum(P[j], yon);
      if (a && b && Math.abs(a[0] - b[0]) < 14 && Math.abs(a[1] - b[1]) < 9) err.push(yer + ': noktalar üst üste' + (P[i].yer ? ' (' + (yon === 'y' ? 'yatay' : 'dikey') + ' plaka)' : '') + ': ' + P[i].ad + ' / ' + P[j].ad);
    }
    if (!P.some(p => !p.bos)) err.push(yer + ': bulunacak nokta yok');
    if (o.hak !== undefined && o.hak < araGerek(o)) err.push(yer + ': hak, gerekten az olamaz');
  }
  if (o.tur === 'sohbet') {
    if (!kadro(o.kim)) err.push(yer + ': sohbet.kim kadroda yok: ' + o.kim);
    const A = o.akis || []; let tur = 0;
    for (const x of A) {
      if (Array.isArray(x)) { if (x[2] !== undefined && typeof x[2] !== 'string') err.push(yer + ': sohbet mesajının koşulu yazı olmalı'); if (!kadro(x[0])) err.push(yer + ': sohbette yazan kadroda yok: ' + x[0]); if (!kis(x[1], 200)) err.push(yer + ': sohbet mesajı 1-200 karakter'); continue; }
      if (!x || !Array.isArray(x.secenek) || x.secenek.length < 2 || x.secenek.length > 3) { err.push(yer + ': sohbet turu 2-3 seçenek ister'); continue; }
      tur++;
      if (!x.secenek.some(s => !s.if)) err.push(yer + ': sohbet turunda koşulsuz en az bir seçenek olmalı');
      for (const s of x.secenek) {
        if (!kis(s.t, 70)) err.push(yer + ': cevap 1-70 karakter: ' + s.t);
        if (![1, 0, -1, undefined].includes(s.y)) err.push(yer + ': y 1/0/-1');
        for (const c of s.cevap || []) if (!Array.isArray(c) || !kadro(c[0]) || !kis(c[1], 200)) err.push(yer + ': cevap satırı hatalı: ' + JSON.stringify(c));
      }
    }
    if (!tur) err.push(yer + ': sohbette en az bir cevap turu olmalı');
  }
  if (o.tur === 'kanit') {
    const E = o.esyalar || [];
    if (E.length < 2 || E.length > 6) err.push(yer + ': kanıt 2-6 eşya ister');
    if (o.kim && !kadro(o.kim)) err.push(yer + ': kanit.kim kadroda yok: ' + o.kim);
    for (const e of E) {
      if (!e.id) err.push(yer + ': eşya kimliği yok');
      if (e.delil && !(w && w.deliller && w.deliller[e.delil])) err.push(yer + ': delil ' + e.delil + ' hikâyede yok');
      if (!e.delil && !kis(e.ad, 26)) err.push(yer + ': eşya adı 1-26 karakter: ' + e.id);
    }
    if (!E.some(e => !e.if && !e.delil)) err.push(yer + ': her durumda görünen en az bir eşya olmalı');
  }
  if (o.tur === 'sira') {
    const K = o.kartlar || [];
    if (K.length < 3 || K.length > 6) err.push(yer + ': sıra 3-6 kart ister');
    for (const k of K) if (!kis(k, 60)) err.push(yer + ': kart 1-60 karakter: ' + k);
    if (new Set(K).size !== K.length) err.push(yer + ': aynı kart iki kez');
  }
  return err;
}
// Mini oyun sonuç kartının ekranda kalma süresi (ms): okuma hızına göre 1,3-3 sn (dokununca hemen geçer; src/ui/oyun.js).
export const sonucSuresi = metin => Math.round(Math.min(3000, Math.max(1300, 700 + (String(metin || '').match(/[\p{L}\p{N}]+/gu) || []).length * 230)));
