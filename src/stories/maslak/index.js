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

// İK Seni Çağırıyor · sezonluk dizi (Gündelik Hayat). Kanon: docs/MASLAK_KANON.md
// Mekânlar: ofis (Netra, Kristal Kule 23. kat; Fırat Ödeme), ev (Hasanpaşa'daki ev), kafe (Sıfırıncı Kat),
// sokak (Maslak, metrobüs, metro), apartman (merdiven, Cevdet Bey), avukat_burosu (Av. Nermin Tok, Şişli),
// resmi_daire (Arabuluculuk Bürosu, Çağlayan), iskele / vapur (Beşiktaş, Kadıköy).
export default { id: 'maslak', ad: 'İK Seni Çağırıyor', kategori: 'gundelik', tur: 'Gündelik dram · komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#3a8fd8', set: 'ofis',
  ozet: 'Pazartesi sabahı takvimine İK’dan on beş dakikalık bir toplantı düşüyor, akşam yaka kartın turnikede kırmızı yanıyor ve düğün kaporası çoktan senin karttan çekilmiş.',
  cast: {
    deniz: { ad: 'Deniz', renk: 0x3a5a7a, sac: 0x2a1a10, ek: ['pantolon'] },
    eda: { ad: 'Eda', renk: 0xb04a5a, sac: 0x5a2a14, ek: ['uzun'], ruj: 2 },
    sarp: { ad: 'Sarp', renk: 0x2a3a5a, sac: 0x1a1410, ek: ['kravat'] },
    hakan: { ad: 'Hakan Bey', renk: 0x1e2430, sac: 0x8a8a8a, ek: ['ceket', 'kravat'] },
    burcu: { ad: 'Burcu Hanım', renk: 0x6a5a7a, sac: 0x3a2214, ek: ['topuz', 'ceket'], ruj: 1 },
    yusuf: { ad: 'Yusuf', renk: 0x5a4a3a, sac: 0x1a1410, ek: ['onluk'] },
    nermin: { ad: 'Av. Nermin Tok', renk: 0x2a2a30, sac: 0xb0aca6, ek: ['ceket'], ruj: 1 },
    anne: { ad: 'Annen', renk: 0x7a4a5a, sac: 0x4a2a1c, ek: ['topuz'] },
    cevdet: { ad: 'Cevdet Bey', renk: 0x6a6a58, sac: 0xc8c4bc, ek: ['biyik', 'baston'] },
    pinar: { ad: 'Pınar Hanım', renk: 0x3a6a6a, sac: 0x6a3a1c, ek: ['ceket'], ruj: 1 },
    kerem: { ad: 'Av. Kerem Sayın', renk: 0x14161c, sac: 0x1a1410, ek: ['kravat', 'ceket'] },
    levent: { ad: 'Arabulucu Levent Bey', renk: 0x4a4a52, sac: 0x9a968e, ek: ['kravat', 'biyik'] }
  },
  iliskiler: { deniz: { ad: 'Deniz' }, eda: { ad: 'Eda', tur: 'guven' }, yusuf: { ad: 'Yusuf', tur: 'guven' }, anne: { ad: 'Annen', tur: 'guven' }, sarp: { ad: 'Sarp', tur: 'guven' } },
  deliller: {
    fesih: { ad: 'Fesih yazısı', t: 'Netra’nın imzalı yazısı: “Yeniden yapılanma nedeniyle pozisyonunuz kaldırılmıştır.” Tarih: 2 Kasım.' },
    soru_maili: { ad: 'Eylül maili', t: '12 Eylül’de Hakan Bey’e yazdığın: “Çeyrek sonu sözleşmelerin çoğu iki hafta sonra iptal oluyor, prime dahil mi?” Cevap: “Yüz yüze konuşalım :)” Hiç konuşulmadı.' },
    iptal: { ad: 'İptal listesi', t: 'Eylülün son haftası girilen 41 POS sözleşmesinin 38’i ekimin ilk on gününde “müşteri vazgeçti” diye iptal edilmiş. Hepsi Hakan Bey’in ekibinden.' },
    ilan: { ad: 'LinkedIn ilanı', t: 'Netra, seni çıkardıktan iki gün sonra ilan açtı: “Satış Operasyon Uzmanı aranıyor.” Görev tanımı senin görev tanımın, kelimesi kelimesine.' },
    prim: { ad: 'Prim tablosu', t: 'Hakan Bey’in ekibinin çeyrek primi, iptaller düşülmeden brüt rakamdan hesaplanmış. En büyük pay Hakan Bey’in.' },
    kayit: { ad: 'Vapur kaydı', t: 'Hakan Bey, Beşiktaş vapurunda: “Bu iptal hikâyesini büyütmezsen referansın benden. Büyütürsen ben de büyütürüm.”' },
    kasim: { ad: 'Kasım onay ekranları', t: 'Eda’nın kapanış gecesi çektiği on iki fotoğraf: altmış sözleşme ve hepsinin altında “Talimat veren: hakan.akin.”' },
    liste: { ad: 'İlk liste', t: 'Burcu Hanım’ın zarfından çıkan fotoğraf: üç isim, biri çizili, altına Hakan Bey’in el yazısıyla senin adın. Kenarda: “Bu daha uygun.”' },
    bordro: { ad: 'Eda’nın tanıklığı', t: 'Eda, listenin fesihten üç hafta önce hazır olduğunu ve adının sonradan eklendiğini tutanağa söylüyor.' }
  },
  // Sonlar 10. bölümde (sonlar.js): e_hak, e_dugun (klasik), e_kafe (sapma), e_makro (komik), e_imza, e_yalniz (buruk), e_icra, e_eda (karanlık).
  // Karar omurgası: docs/MASLAK_KANON.md
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Takvime Düşen Toplantı', ...bolum1, cast: cast1 },
    { ad: 'Takım Elbiseyle Kahvaltı', ...bolum2, cast: cast2 },
    { ad: 'Ofisinin Altında Öğle Yemeği', ...bolum3, cast: cast3 },
    { ad: 'Eski Patronla Vapur', ...bolum4, cast: cast4 },
    { ad: 'Mülakatta Kırk Dakika', ...bolum5, cast: cast5 },
    { ad: 'Sarp’ın İtirafı', ...bolum6, cast: cast6 },
    { ad: 'Noterden Gelen Zarf', ...bolum7, cast: cast7 },
    { ad: 'Kapora', ...bolum8, cast: cast8 },
    { ad: 'Kapanış Gecesi', ...bolum9, cast: cast9 },
    { ad: 'Arabulucu Masası', ...bolum10, cast: cast10 }
  ] }] };
