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

// Ekmek Almaya Çıkmıştım · sezonluk dizi. Kanon: docs/EKMEK_KANON.md
// Sonlar 10. bölümde (sonlar.js): e_doruk, e_gamze, e_ekmek (klasik), e_uc (komik), e_ucu (sapma), e_marka (buruk), e_ikinci (karanlık).
// Hangi sonun hangi kararlarla açıldığı: sonlar.js'in başı ve docs/EKMEK_KANON.md "Karar omurgası".
export default { id: 'ekmek', ad: 'Ekmek Almaya Çıkmıştım', kategori: 'gundelik', tur: 'Gündelik hayat · viral komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#d89a3a', set: 'iskele',
  ozet: 'İşe “migren” yazıp pijamayla ekmek almaya çıktığın sabah bir sokak röportajına yakalanıyorsun; akşam videon dört milyon izleniyor, patronun da izleyenlerden biri.',
  cast: {
    doruk: { ad: 'Doruk', renk: 0x5a6a3a, sac: 0x2a1a10, ek: ['ceket', 'pantolon'], yas: 'genc' },
    gamze: { ad: 'Gamze', renk: 0x8a3a3a, sac: 0x3a2414, ek: ['uzun', 'onluk'], fem: true, yas: 'genc' },
    hamdi: { ad: 'Hamdi Usta', renk: 0xe8e4dc, sac: 0xdedad2, ek: ['biyik', 'onluk'], yas: 'yasli' },
    anne: { ad: 'Annen', renk: 0x6a4a7a, sac: 0x5a3a28, ek: ['topuz'], fem: true, yas: 'orta' },
    mujgan: { ad: 'Müjgan Hanım', renk: 0x2a2a3a, sac: 0x1a1410, ek: ['ceket'], fem: true, yas: 'orta', ruj: 2 },
    necdet: { ad: 'Necdet Bey', renk: 0x4a3a2a, sac: 0xa8a49e, ek: ['kravat', 'ceket'], yas: 'orta' },
    tuna: { ad: 'Tuna', renk: 0x1a1a1e, sac: 0x1a1410, ek: ['ceket', 'pantolon'], yas: 'genc' },
    berk: { ad: 'Berk', renk: 0x3a3a4a, sac: 0x141010, ek: [], yas: 'genc' }
  },
  iliskiler: {
    doruk: { ad: 'Doruk' }, gamze: { ad: 'Gamze' },
    hamdi: { ad: 'Hamdi Usta', tur: 'guven' }, anne: { ad: 'Annen', tur: 'guven' }, mujgan: { ad: 'Müjgan Hanım', tur: 'guven' }
  },
  deliller: {
    aci: { ad: 'İkinci açı', t: 'Videonun en çok izlenen hâli dik çekilmiş ve iskeleye soldan bakıyor; Doruk’un sırtı kadrajda. Doruk yatay çeker. O sabah solda, dik telefonla duran tek kişi Berk’ti.' },
    basvuru: { ad: 'Marka başvurusu', t: 'TÜRKPATENT kaydı: “UCUNU DA YEDİM”, giyim, gıda ve eğlence sınıfları. Başvuran Viral Medya İletişim Ltd. Tarih: videonun ertesi sabahı, saat sekiz on iki. Tuna seninle o akşam tanıştı.' },
    adres: { ad: 'Kargo etiketi', t: 'Sahte resmi hesaptan annenin aldığı tişörtün kargo etiketi. Gönderen: “UDY Mağaza.” Adres: Ayazağa, Maslak, Gökdelen Plaza, kat on dört. Viral Medya’nın katı.' },
    dm: { ad: 'Berk’in mesajları', t: 'Berk’le Tuna’nın yazışması, videonun yayınlandığı gece saat yirmi biri on geçe: “Ham dosya ve bütün haklar, yirmi bin.” Tuna: “Anlaştık. Hesabı biz açarız, sen karışma.”' },
    ham: { ad: 'Ham kayıt', t: 'Berk’in telefonundaki yirmi bir dakikalık kesilmemiş kayıt. Köşede saat damgası: Pazartesi, sekiz sıfır üç. Cümleyi ilk söyleyen sensin, marka başvurusundan bir gün dokuz dakika önce. Cebe giren telefonun sesinde Berk’in fısıltısı: “Bu para eder.”' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Ucunu da Yedim', ...bolum1, cast: cast1 },
    { ad: 'Dört Milyon Kişi Pijamamı Gördü', ...bolum2, cast: cast2 },
    { ad: 'Kuyruk', ...bolum3, cast: cast3 },
    { ad: 'Uykunu Yeme', ...bolum4, cast: cast4 },
    { ad: 'Sekiz On İki', ...bolum5, cast: cast5 },
    { ad: 'Gece Kuşu', ...bolum6, cast: cast6 },
    { ad: 'Kadraj Dışı', ...bolum7, cast: cast7 },
    { ad: 'Pazartesi, Yine', ...bolum8, cast: cast8 },
    { ad: 'Yedi Saniye', ...bolum9, cast: cast9 },
    { ad: 'Ekmek Almaya Çıkmıştım', ...bolum10, cast: cast10 }
  ] }] };
