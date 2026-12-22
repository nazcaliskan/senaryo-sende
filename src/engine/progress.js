// Bayraklar, güven ölçerleri, kayıt, ayarlar ve bulunan sonlar.
// localStorage anahtarları: senaryo_sonlar (bulunan sonlar), senaryo_kayit (kaldığın yer), senaryo_ayar (ayarlar).
import { evalCond } from './rules.js';
import { allEnds } from './episodes.js';

export const flags = new Set();
export const guven = {};   // { kenan: 3, hatice: 1, ... } — oynanan hikâyenin güven değerleri
export const resetState = (f = [], g = {}) => { flags.clear(); for (const x of f) flags.add(x); for (const k in guven) delete guven[k]; Object.assign(guven, g); };
export const cond = c => evalCond(c, flags, guven);

export let found = {};
try { found = JSON.parse(localStorage.getItem('senaryo_sonlar') || '{}') || {}; } catch (e) { found = {}; }
export const saveFound = () => { try { localStorage.setItem('senaryo_sonlar', JSON.stringify(found)); } catch (e) {} };
// Bir hikâyenin bütün son anahtarları ve oyuncunun bulduğu sonlar.
export const endsOf = w => allEnds(w).map(e => e.key);
export const realEnds = w => { const all = new Set(endsOf(w)); return (found[w.id] || []).filter(k => all.has(k)); };
export const endNode = (w, key) => (allEnds(w).find(e => e.key === key) || {}).node;

export let saves = {};
try { saves = JSON.parse(localStorage.getItem('senaryo_kayit') || '{}') || {}; } catch (e) { saves = {}; }
export const putSaves = () => { try { localStorage.setItem('senaryo_kayit', JSON.stringify(saves)); } catch (e) {} };

// gunluk: sonraki bölüm ertesi gün açılır; kalite: 'otomatik' | 'yuksek' | 'dusuk'; otoSonuc: otomatik kalitenin vardığı yer
// muzik, efekt: ses düzeyleri (0-1)
// gorunum: 'foto' (fotogerçekçi, varsayılan) | '3d' (gerçek zamanlı 3D) | '2d' (3D mekân + çizim karakterler); bkz. scene/fotograf/ayar.js
// karakter: '3d' | '2d' (eski ayar); karakterSecim: oyuncu Ayarlar'dan bilerek
// seçti (eski kayıtlardaki '2d' o zamanki varsayılandı: bilerek seçilmediyse 3D kullanılır)
// oto: altyazı satırları kendiliğinden ilerler; hiz: altyazı hızı 'yavas' | 'normal' | 'hizli'
// anlatim: 'akici' (varsayılan: altyazı parçaları, kamera, ara planlar; engine/yonetmen.js) | 'tam'; tepki: araya girme çipleri (engine/tepki.js)
export const ayar = { gunluk: false, kalite: 'otomatik', otoSonuc: null, muzik: 0.6, efekt: 0.8 , anlatici: 0.9, karakter: '3d', karakterSecim: false, oto: true, hiz: 'normal', anlatim: 'akici', tepki: true };
try { Object.assign(ayar, JSON.parse(localStorage.getItem('senaryo_ayar') || '{}') || {}); } catch (e) {}
export const putAyar = () => { try { localStorage.setItem('senaryo_ayar', JSON.stringify(ayar)); } catch (e) {} };
