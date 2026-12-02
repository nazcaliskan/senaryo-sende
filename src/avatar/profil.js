// Oyuncunun profili: ad, hitap ve avatar seçimleri. localStorage anahtarı: senaryo_profil
export const SACLAR = [0x1c1410, 0x5a2d16, 0xb9803a, 0xd9c08a, 0x8a2a2a, 0xd9d6d0], KIYAFET = [0xb8403a, 0x2f5fa8, 0x3f7a5a, 0x6b3f8f, 0xe2b33c, 0x22222a, 0xf2ece0, 0xe98aa8];
export const TENLER = [0xfbe0cc, 0xf1c9a5, 0xe0ac80, 0xc48a5c, 0x8d5a3a, 0x5c3a26], GOZLER = [0x5a3a22, 0x2a1a10, 0x8a6a2a, 0x4a7a4a, 0x3a6aa0, 0x7a8a90];
export const SACMODEL = [['uzun', 'Uzun'], ['kisa', 'Kısa'], ['kut', 'Küt'], ['topuz', 'Topuz'], ['cifttopuz', 'Çift topuz'], ['atkuyrugu', 'At kuyruğu'], ['kazinmis', 'Kazınmış']];
// Yüz biçimi kaydırıcıları (morph target): -1..1
export const YUZ = [['yuzGen', 'Yüz genişliği'], ['cene', 'Çene'], ['elmacik', 'Elmacık kemiği'], ['yanak', 'Yanak'], ['burun', 'Burun'], ['gozBuyuk', 'Göz büyüklüğü'],
  ['gozAra', 'Göz aralığı'], ['kasYuksek', 'Kaş yüksekliği'], ['dudak', 'Dudak dolgunluğu']];
export const VUCUT_AYAR = [['boy', 'Boy'], ['kilo', 'Kilo'], ['omuz', 'Omuz'], ['kalca', 'Kalça'], ['gogus', 'Göğüs']];
// Hazır tipler: kaydırıcıları birlikte ayarlar
export const YUZ_TIPI = [
  ['oval', 'Oval', {}], ['yuvarlak', 'Yuvarlak', { yuzGen: 0.6, cene: -0.3, yanak: 0.7, elmacik: -0.2 }], ['kare', 'Kare', { yuzGen: 0.4, cene: 0.9, elmacik: 0.3 }],
  ['kalp', 'Kalp', { yuzGen: 0.2, cene: -0.8, elmacik: 0.7, yanak: -0.3 }], ['uzun', 'Uzun', { yuzGen: -0.7, cene: 0.2, yanak: -0.5 }], ['ince', 'İnce hatlı', { yuzGen: -0.4, burun: -0.6, elmacik: 0.6, yanak: -0.6, dudak: 0.2 }]];
export const VUCUT_TIPI = [
  ['orta', 'Orta', {}], ['ince', 'İnce', { kilo: -0.8, omuz: -0.4, kalca: -0.4, gogus: -0.4 }], ['atletik', 'Atletik', { kilo: -0.1, omuz: 0.7, kalca: -0.2, gogus: 0.2 }],
  ['dolgun', 'Dolgun', { kilo: 0.9, omuz: 0.2, kalca: 0.4, gogus: 0.4 }], ['kivrimli', 'Kıvrımlı', { kilo: 0.1, omuz: -0.2, kalca: 0.9, gogus: 0.6 }], ['uzun', 'Uzun boylu', { boy: 0.9, kilo: -0.3 }], ['kisa', 'Kısa boylu', { boy: -0.9 }]];
export const AKSLAR = [[null, 'Yok'], ['kaptan', 'Kaptan şapkası'], ['polis', 'Ekip şapkası'], ['tac', 'Nota tacı'], ['fotr', 'Tüylü fötr']];
export const VARS = { ad: '', hitap: 'h', sac: SACLAR[1], renk: KIYAFET[0], ten: TENLER[1], goz: GOZLER[0], sacModel: 'uzun', kas: 1, kirpik: 1, ruj: 0, far: 0, allik: 1, liner: false, aks: null, sakal: false, yas: 0,
  yuz: { yuzGen: 0, cene: 0, elmacik: 0, yanak: 0, burun: 0, gozBuyuk: 0, gozAra: 0, kasYuksek: 0, dudak: 0 }, vucut: { boy: 0, kilo: 0, omuz: 0, kalca: 0, gogus: 0 } };

export const profil = Object.assign({}, VARS, { yuz: Object.assign({}, VARS.yuz), vucut: Object.assign({}, VARS.vucut) });
let hasProfil = false;
try { const pr = JSON.parse(localStorage.getItem('senaryo_profil') || 'null');
  if (pr && typeof pr.ad === 'string') { hasProfil = true; pr.ad = pr.ad.slice(0, 14);
    const ok = { hitap: ['h', 'b'], sac: SACLAR, renk: KIYAFET, ten: TENLER, goz: GOZLER, sacModel: SACMODEL.map(m => m[0]), kas: [0, 1, 2], kirpik: [0, 1, 2], ruj: [0, 1, 2, 3, 4], far: [0, 1, 2, 3, 4], allik: [0, 1, 2], liner: [true, false], aks: AKSLAR.map(m => m[0]), sakal: [true, false] };
    profil.ad = pr.ad; if (pr.k2 && typeof pr.k2 === 'object' && !Array.isArray(pr.k2)) profil.k2 = pr.k2;   // 2D avatar (karakter2d/profil2d.js doğrular)
    for (const k in ok) if (ok[k].includes(pr[k])) profil[k] = pr[k];
    for (const [alan, liste] of [['yuz', YUZ], ['vucut', VUCUT_AYAR]]) if (pr[alan] && typeof pr[alan] === 'object') for (const [k] of liste) { const v = +pr[alan][k]; if (v >= -1 && v <= 1) profil[alan][k] = Math.round(v * 10) / 10; }
    if (+pr.yas >= 0 && +pr.yas <= 1) profil.yas = +pr.yas; } } catch (e) {}

export const profilVar = () => hasProfil;
export function saveProfil() { profil.ad = profil.ad.trim().slice(0, 14); try { localStorage.setItem('senaryo_profil', JSON.stringify(profil)); } catch (e) {} }

// Hikâye metinlerindeki yer tutucular: {ad}, {evlat}, {kh}, {Kh}
export const adim = () => profil.ad.trim() || (profil.hitap === 'b' ? 'Can' : 'Nil');
export const fmt = t => t.replace(/\{ad\}/g, adim()).replace(/\{evlat\}/g, profil.hitap === 'b' ? 'oğlum' : 'kızım').replace(/\{kh\}/g, profil.hitap === 'b' ? 'küçük bey' : 'küçük hanım').replace(/\{Kh\}/g, profil.hitap === 'b' ? 'Küçük bey' : 'Küçük hanım');
