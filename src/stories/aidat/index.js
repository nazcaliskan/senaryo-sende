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

// Aidat Ödenmeden Ölünmez · sezonluk dizi. Kanon: docs/AIDAT_KANON.md
// Sonlar 10. bölümde (sonlar.js): e_hukum, e_lal, e_kaya (klasik), e_bilirkisi (sapma), e_yonetici (komik), e_kacti (buruk), e_yanlis (karanlık).
export default { id: 'aidat', ad: 'Aidat Ödenmeden Ölünmez', kategori: ['Gizem', 'gundelik'], tur: 'Apartman polisiyesi · komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#5a8a6a', set: 'apartman',
  ozet: 'Moda’daki yeni apartmanına taşınalı iki gün oldu; olağanüstü toplantıda “dört yüz bin lira kayıp” diyen yönetici sabah sığınak merdiveninin dibinde ölü bulunuyor.',
  cast: {
    necdet: { ad: 'Necdet Bey', renk: 0x4a4e5a, sac: 0xa8a49c, ek: ['ceket'] },
    nalan: { ad: 'Komiser Nalan', renk: 0x2a2a34, sac: 0x3a2418, ek: ['topuz', 'ceket'] },
    remzi: { ad: 'Remzi Efendi', renk: 0x5a5040, sac: 0x8a8680, ek: ['biyik', 'sapka'] },
    gulseren: { ad: 'Gülseren Hanım', renk: 0x2a3a6a, sac: 0xd8d4ce, ek: ['topuz'], yas: 'yasli' },
    ferruh: { ad: 'Ferruh Bey', renk: 0x2e2e36, sac: 0xe0ddd6, ek: ['kravat', 'ceket', 'baston'], yas: 'yasli' },
    burak: { ad: 'Burak', renk: 0x3a5a7a, sac: 0x2a1c14, ek: [] },
    ezgi: { ad: 'Ezgi', renk: 0x1e2a3a, sac: 0x5a3a1c, ek: ['uzun', 'ceket'] },
    kaya: { ad: 'Kaya', renk: 0x8a3a2a, sac: 0x1a1410, ek: [] },
    lal: { ad: 'Lal', renk: 0x5a7a6a, sac: 0x2a1810, ek: ['uzun'] },
    hulusi: { ad: 'Emlakçı Hulusi', renk: 0x7a6a4a, sac: 0x3a3a3a, ek: ['biyik', 'ceket'] }
  },
  iliskiler: {
    lal: { ad: 'Lal' }, kaya: { ad: 'Kaya' },
    nalan: { ad: 'Komiser Nalan', tur: 'guven' }, gulseren: { ad: 'Gülseren Hanım', tur: 'guven' }, remzi: { ad: 'Remzi Efendi', tur: 'guven' }
  },
  deliller: {
    tutanak: { ad: 'Toplantı kaydı', t: 'Necdet Bey toplantıda kayda geçirdi: denetim kurulu başkanı altı yıldır Ferruh Bey; faturaları tek başına o imzaladı. “Denetim kurulu da dahil, imzası olan herkes hesap verecek.”' },
    sesli_mesaj: { ad: '23.38 sesli mesajı', t: 'Necdet Bey: “İkinci anahtarın kimde olduğunu kimse bilmiyor sanıyor. Şimdi aşağı iniyorum, klasörü alacağım.” Son iki saniyede mermerde metal bir tıkırtı.' },
    ampul: { ad: 'Gevşek ampul', t: 'Sığınak merdiveninin ampulü yanmamış; duyunda gevşetilmiş. Vidalayınca yanıyor. Camının tozu bir yerden silinmiş: parmak izi.' },
    klasor: { ad: 'Boş raf', t: 'Sığınaktaki dolapta “Asansör Bakım 2019-2024” etiketli klasörün yeri boş; tozda dikdörtgen bir iz. Öteki klasörler yerinde.' },
    kamera: { ad: 'Kapı zili kaydı', t: 'Kaya’nın kapı zili kamerası, 23.52: karanlık merdivenden yukarı çıkan biri. Yüzü görünmüyor; koltuğunun altında kalın bir klasör, elinde baston. Kayıtta ses var.' },
    baston_ses: { ad: 'Metal uç', t: 'Ses analizi: kayıttaki tıkırtı metal bir uç ile mermerden çıkıyor. Gülseren Hanım’ın bastonunun ucu kauçuk, ses çıkarmaz. Ferruh Bey’in bastonunun ucu pirinç.' },
    fatura: { ad: 'Yükselen Asansör', t: 'Ticaret Sicil Gazetesi: asansör bakım faturalarını kesen Yükselen Asansör Ltd.’nin tek ortağı Selim A. Ferruh Bey’in damadı.' },
    yanik_fatura: { ad: 'Yarım yanmış fatura', t: 'Kalorifer kazanının küllüğünde yarım yanmış bir fatura: Yükselen Asansör, 2022, “aylık bakım”. Altında mavi mürekkeple: “Denetlendi. F.”' },
    pipo: { ad: 'Kırık ağızlık', t: 'Sığınakta, dolabın altında kırık bir pipo ağızlığı; diş izli, vişne kokulu. Moda’daki tütüncü: Ferruh Bey çarşamba sabahı dokuzda yeni bir pipo aldı, “eskisi kırıldı” dedi.' },
    anahtar: { ad: 'Zimmet defteri', t: 'Sığınak anahtarlarının zimmet defteri: birinci anahtar yönetici Necdet Bey’de, ikinci anahtar 2019’dan beri denetim kurulu başkanı Ferruh Bey’de. İmzalı.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Olağanüstü Toplantı', ...bolum1, cast: cast1 },
    { ad: 'Kaza Süsü', ...bolum2, cast: cast2 },
    { ad: 'Kediler Ne Gördü', ...bolum3, cast: cast3 },
    { ad: 'Sığınaktaki Dolap', ...bolum4, cast: cast4 },
    { ad: 'Yeşil Defter', ...bolum5, cast: cast5 },
    { ad: 'İkinci Toplantı', ...bolum6, cast: cast6 },
    { ad: 'Vişneli Tütün', ...bolum7, cast: cast7 },
    { ad: 'Metal Uç', ...bolum8, cast: cast8 },
    { ad: 'Kazandaki Kül', ...bolum9, cast: cast9 },
    { ad: 'Kim Ödemedi?', ...bolum10, cast: cast10 }
  ] }] };
