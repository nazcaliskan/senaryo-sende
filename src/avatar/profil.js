// Oyuncunun profili: ad, hitap ve avatar seçimleri. localStorage anahtarı: senaryo_profil
export const SACLAR = [0x1c1410, 0x5a2d16, 0xb9803a, 0xd9c08a, 0x8a2a2a, 0xd9d6d0], KIYAFET = [0xb8403a, 0x2f5fa8, 0x3f7a5a, 0x6b3f8f, 0xe2b33c, 0x22222a, 0xf2ece0, 0xe98aa8];
export const TENLER = [0xfbe0cc, 0xf1c9a5, 0xe0ac80, 0xc48a5c, 0x8d5a3a, 0x5c3a26], GOZLER = [0x5a3a22, 0x2a1a10, 0x8a6a2a, 0x4a7a4a, 0x3a6aa0, 0x7a8a90];
export const SACMODEL = [['uzun', 'Uzun'], ['kisa', 'Kısa'], ['kut', 'Küt'], ['topuz', 'Topuz'], ['cifttopuz', 'Çift topuz'], ['atkuyrugu', 'At kuyruğu'], ['kazinmis', 'Kazınmış']];
// Yüz biçimi kaydırıcıları (morph target): -1..1
export const YUZ = [['yuzGen', 'Yüz genişliği'], ['cene', 'Çene'], ['burun', 'Burun'], ['gozAra', 'Göz aralığı'], ['dudak', 'Dudak dolgunluğu']];
export const AKSLAR = [[null, 'Yok'], ['kaptan', 'Kaptan şapkası'], ['polis', 'Ekip şapkası'], ['tac', 'Nota tacı'], ['fotr', 'Tüylü fötr']];
export const VARS = { ad: '', hitap: 'h', sac: SACLAR[1], renk: KIYAFET[0], ten: TENLER[1], goz: GOZLER[0], sacModel: 'uzun', kas: 1, kirpik: 1, ruj: 0, far: 0, allik: 1, liner: false, aks: null, sakal: false, yuz: { yuzGen: 0, cene: 0, burun: 0, gozAra: 0, dudak: 0 } };

export const profil = Object.assign({}, VARS, { yuz: Object.assign({}, VARS.yuz) });
let hasProfil = false;
try { const pr = JSON.parse(localStorage.getItem('senaryo_profil') || 'null');
  if (pr && typeof pr.ad === 'string') { hasProfil = true; pr.ad = pr.ad.slice(0, 14);
    const ok = { hitap: ['h', 'b'], sac: SACLAR, renk: KIYAFET, ten: TENLER, goz: GOZLER, sacModel: SACMODEL.map(m => m[0]), kas: [0, 1, 2], kirpik: [0, 1, 2], ruj: [0, 1, 2, 3, 4], far: [0, 1, 2, 3, 4], allik: [0, 1, 2], liner: [true, false], aks: AKSLAR.map(m => m[0]), sakal: [true, false] };
    profil.ad = pr.ad; for (const k in ok) if (ok[k].includes(pr[k])) profil[k] = pr[k];
    if (pr.yuz && typeof pr.yuz === 'object') for (const [k] of YUZ) { const v = +pr.yuz[k]; if (v >= -1 && v <= 1) profil.yuz[k] = Math.round(v * 10) / 10; } } } catch (e) {}

export const profilVar = () => hasProfil;
export function saveProfil() { profil.ad = profil.ad.trim().slice(0, 14); try { localStorage.setItem('senaryo_profil', JSON.stringify(profil)); } catch (e) {} }

// Hikâye metinlerindeki yer tutucular: {ad}, {evlat}, {kh}, {Kh}
export const adim = () => profil.ad.trim() || (profil.hitap === 'b' ? 'Can' : 'Nil');
export const fmt = t => t.replace(/\{ad\}/g, adim()).replace(/\{evlat\}/g, profil.hitap === 'b' ? 'oğlum' : 'kızım').replace(/\{kh\}/g, profil.hitap === 'b' ? 'küçük bey' : 'küçük hanım').replace(/\{Kh\}/g, profil.hitap === 'b' ? 'Küçük bey' : 'Küçük hanım');
