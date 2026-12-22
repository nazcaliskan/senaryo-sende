import { bolum1, cast as cast1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { bolum4, cast as cast4 } from './bolum4.js';
import { bolum5, cast as cast5 } from './bolum5.js';
import { bolum6, cast as cast6 } from './bolum6.js';
import { bolum7, cast as cast7 } from './bolum7.js';
import { bolum8, cast as cast8 } from './bolum8.js';
import { bolum9, cast as cast9 } from './bolum9.js';
import { bolum10, cast as cast10 } from './bolum10.js';
import { sonlar } from './sonlar.js';

// Bu Dükkân Batmaz Abi · sezonluk dizi. Kanon: docs/DUKKAN_KANON.md
// Sonlar 10. bölümde (sonlar.js): e_esnaf, e_melis, e_kerem (klasik), e_tuncay (komik), e_franchise (karanlık), e_plaza (sapma), e_kamyon (buruk).
export default { id: 'dukkan', ad: 'Bu Dükkân Batmaz Abi', kategori: 'gundelik', tur: 'Gündelik hayat · esnaf komedisi', sure: 'sezonluk dizi · 10 bölüm', renk: '#e0a020', set: 'kafe',
  ozet: 'Plazadan istifa edip dayının kırk yıllık tost büfesini devraldın; karşıda bedava ayran dağıtan bir kokoreççi, kapında her gün bir zabıta ve ilk akşam kirana üç kat zam var.',
  cast: {
    riza: { ad: 'Rıza Dayı', renk: 0x7a5a3a, sac: 0xe0ddd6, ek: ['biyik'], yas: 'yasli' },
    sevgul: { ad: 'Sevgül Teyze', renk: 0xb0506a, sac: 0xc8c4be, ek: ['topuz'], yas: 'yasli' },
    tuncay: { ad: 'Tuncay', renk: 0xe8e4dc, sac: 0x1a1410, ek: ['biyik', 'onluk'], yas: 'orta' },
    melis: { ad: 'Melis', renk: 0x2a3a5a, sac: 0x3a2418, ek: ['uzun', 'ceket'] },
    kerem: { ad: 'Zabıta Kerem', renk: 0x1e2a4a, sac: 0x2a1c14, ek: ['sapka'] },
    emre: { ad: 'Emre', renk: 0x5a7a4a, sac: 0x4a2a14, ek: [] },
    hikmet: { ad: 'Hikmet Bey', renk: 0x4a4a52, sac: 0x9a9690, ek: ['kravat', 'ceket'] },
    cansu: { ad: 'Cansu', renk: 0x1a1a1e, sac: 0x6a4a2a, ek: ['uzun', 'ceket'], ruj: 2 },
    ozan: { ad: 'Ozan', renk: 0xd86a2a, sac: 0x1a1410, ek: [] },
    anne: { ad: 'Annen', renk: 0x6a4a6a, sac: 0x5a3a24, ek: ['topuz'] }
  },
  iliskiler: {
    melis: { ad: 'Melis' }, kerem: { ad: 'Kerem' },
    kasa: { ad: 'Kasan', tur: 'guven' }, riza: { ad: 'Rıza Dayı', tur: 'guven' }, mahalle: { ad: 'Mahalle', tur: 'guven' }
  },
  deliller: {
    yorum: { ad: 'Sahte yorumlar', t: 'Bir gecede gelen kırk “bir yıldız” yorum; hepsi aynı saatlerde, aynı yazım hatasıyla: “tostda saç çıktı.” Hesapların hepsi aynı telefon modelinden.' },
    vana: { ad: 'Kesik mühür', t: 'Sabah gaz vanası kapalıydı. Vananın üstündeki gaz şirketi mührü kesilmiş, yeniden yapıştırılmış. Vanaya dışarıdan, arka avludan ulaşılıyor.' },
    fare: { ad: 'Pet shop fişi', t: 'Arka kapının önündeki çöpte bir pet shop fişi: “Yem fare, canlı, 1 adet.” Kontrolden bir gün önce, Bomonti şubesi, kartla ödenmiş.' },
    anahtar: { ad: 'Yedek anahtar', t: 'Arka kapının kilidi kırılmamış. Rıza Dayı’ya göre arka kapının yedek anahtarı kırk yıldır yalnızca ev sahibinde, Hikmet Bey’de.' },
    madde7: { ad: 'Yedinci madde', t: '1998 kira sözleşmesi, madde 7: “Mal sahibi taşınmazı satmak isterse, kiracının aynı bedel ve şartlarla önalım hakkı vardır.” Rıza Dayı’nın avukat yeğeni yazmış.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Kepenk Açılış', ...bolum1, cast: cast1 },
    { ad: 'Menüde Avokado Yok', ...bolum2, cast: cast2 },
    { ad: 'Viral Oldu, Batırdık', ...bolum3, cast: cast3 },
    { ad: 'TostLab’den Teklif Var', ...bolum4, cast: cast4 },
    { ad: 'Fare Kimin?', ...bolum5, cast: cast5 },
    { ad: 'Yedinci Madde', ...bolum6, cast: cast6 },
    { ad: 'Emekli Tostu Günü', ...bolum7, cast: cast7 },
    { ad: 'Elektrik Kesildi', ...bolum8, cast: cast8 },
    { ad: 'Kırk Yıllık Ortak', ...bolum9, cast: cast9 },
    { ad: 'Kepenk İner mi?', ...bolum10, cast: cast10 }
  ] }] };
