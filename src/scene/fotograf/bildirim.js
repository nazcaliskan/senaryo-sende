// Fotogerçekçi görüntülerin bildirimleri ve adresleri (scripts/foto/ üretir):
//   foto/kisi.json   karakter görüntüleri: kimlik ("dünya.anahtar" ya da "oyuncu.<avatar>") -> boyut, baş/göz/ağız
//                    dikdörtgenleri, ifadeler; _kamera: bütün karakterlerin ortak kamerası (ufuk çizgisi, kadraj)
//   foto/plaka.json  mekân plakaları: "mekân/ruh" -> ufuk, ton, boyutlar; _esle: çizilmemiş ikililer için en yakın plaka
// Saf yardımcılar (plakaAnahtari, kisiKimligi, ...) node testlerinde de kullanılır.
import { MOODS } from '../moods.js';

export const KOK = './foto/';
// Giysisinde okunur yazı olan avatarlar (POLICE, SECURITY): sağda dursalar da aynalanmazlar (ters yazı)
export const YAZILI_AVATAR = ['e35', 'e36', 'k28'];
export const BOYLAR = [1000, 1600];
export const DURUMLAR = ['0', 'k', 'y', 'a'];   // ifade karesi, göz kırpma, yarım ağız, açık ağız
export const IFADELER = ['notr', 'gulumse', 'kahkaha', 'uzgun', 'kizgin', 'saskin', 'endiseli', 'utangac'];

// Düğümün ruh hâli -> plakanın ruh hâli adı. Ruh hâli yoksa, 'normal'se ya da mekânın kendi adıysa mekânın kendi
// ışığı ('_'). Bilinmeyen ad da '_' olur (stage.js setMood da bilinmeyeni mekânın kendi ruh hâline düşürür).
export function plakaRuh(set, mood) {
  if (!mood || mood === 'normal' || mood === set || !MOODS[mood]) return '_';
  return mood;
}
export const plakaAnahtari = (set, mood) => set + '/' + plakaRuh(set, mood);
// ?v=: dosyanın sürümü (içerik özeti); yeniden çizilen görüntü önbellekte eskisiyle karışmaz
export const plakaAdresi = (anahtar, yon, v) => KOK + 'plaka/' + anahtar.replace('/_', '/varsayilan') + '_' + yon + '.webp' + (v ? '?v=' + v : '');
export const kisiKimligi = (dunya, anahtar) => dunya + '.' + anahtar;
// aile: ışık ailesi klasörü (sicak, soguk, gun); boş ise karakter klasörünün kendisi (oyuncu boyama maskesi)
export const kisiAdresi = (kimlik, aile, ad, boy, v) => KOK + 'kisi/' + kimlik + '/' + (aile ? aile + '/' : '') + ad + boy + '.webp' + (v ? '?v=' + v : '');

// Plakanın ışık ailesi: karakter görüntüsü buna göre seçilir (scripts/foto/kisi.py AILE). Gündüz mekânları ve gün
// ışığı 'gun'; gece/yağmurda dış mekânlar, sihir ve disko 'soguk' (loş mavi anahtar, güçlü kenar ışığı); iç mekânlar
// gece de sıcak lambalarla aydınlandığı için akşam/gece iç mekânları, şafak, gerilim, yangın 'sicak'; hastane
// floresanı nötr 'gun'. Listeler scripts/foto/plaka.json _zaman ile aynıdır (test denetler).
export const GUN_MEKAN = ['bahce', 'kuzguncuk', 'okul', 'ev', 'ofis'];
export const GECE_MEKAN = ['iskele', 'sokak', 'sariyer_sahil', 'vapur_guverte', 'gazino_bahce', 'sariyer_barinak', 'gazino_bugun', 'yali'];
export const DIS_MEKAN = ['sokak', 'iskele', 'kuzguncuk', 'sariyer_sahil', 'vapur_guverte', 'bahce', 'gazino_bahce', 'sariyer_barinak'];
export function plakaAilesi(set, mood) {
  const r = plakaRuh(set, mood), dis = DIS_MEKAN.includes(set) || GECE_MEKAN.includes(set);
  if (r === '_') return GUN_MEKAN.includes(set) ? 'gun' : GECE_MEKAN.includes(set) ? 'soguk' : 'sicak';
  if (r === 'bahce' || r === 'gun' || r === 'hastane') return 'gun';
  if (r === 'sihir' || r === 'disko' || r === 'sualti') return 'soguk';
  if (r === 'gece' || r === 'yagmur') return dis ? 'soguk' : 'sicak';
  return 'sicak';
}

let kisiP = null, plakaP = null, kisiB = null, plakaB = null;
const al = yol => fetch(yol).then(r => (r.ok ? r.json() : {})).catch(() => ({}));
export function bildirimler() {
  if (!kisiP) kisiP = al(KOK + 'kisi.json').then(b => (kisiB = b));
  if (!plakaP) plakaP = al(KOK + 'plaka.json').then(b => (plakaB = b));
  return Promise.all([kisiP, plakaP]);
}
export const kisiBildirim = () => kisiB;
export const plakaBildirim = () => plakaB;

// Plakası çizilmiş en yakın anahtar: önce kendisi, sonra eşleme tablosu, sonra mekânın kendi ışığı, en son herhangi biri.
export function plakaBul(B, set, mood) {
  if (!B) return null;
  const a = plakaAnahtari(set, mood);
  if (B[a]) return a;
  const e = B._esle && B._esle[a];
  if (e && B[e]) return e;
  if (B[set + '/_']) return set + '/_';
  const ilk = Object.keys(B).find(k => k.startsWith(set + '/'));
  return ilk || null;
}

// Karakterin görüntüsü yoksa aynı avatarın oyuncu görüntüsü (özgün renkleriyle) kullanılır.
export function kisiBul(B, kimlik, avatar) {
  if (!B) return null;
  if (B[kimlik]) return kimlik;
  if (avatar && B['oyuncu.' + avatar]) return 'oyuncu.' + avatar;
  return null;
}
