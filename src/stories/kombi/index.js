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

// Aşk-ı Kombi · sezonluk dizi. Kanon: docs/KOMBI_KANON.md
// Sonlar 10. bölümde (sonlar.js): e_ceren, e_arda, e_kal, e_sicak (klasik), e_kanal (komik), e_kalem (sapma), e_selin (buruk), e_soguk (karanlık).
export default { id: 'kombi', ad: 'Aşk-ı Kombi', kategori: ['Romantik', 'gundelik'], tur: 'Romantik komedi', sure: 'sezonluk dizi · 10 bölüm', renk: '#d84a3a', set: 'ev',
  ozet: 'Ocakta kombin ölüyor, kapına gelen kadın usta tam sekiz ay önce anonim hesabından dalga geçip dükkânını batırdığın kişi ve üst kattaki çellist tavanına su damlatıyor.',
  cast: {
    ceren: { ad: 'Ceren Usta', renk: 0x3a4a6a, sac: 0x2a1810, ek: ['pantolon'], fem: true, yas: 'genc' },
    arda: { ad: 'Arda', renk: 0x6a5a4a, sac: 0x4a3018, ek: [] },
    selin: { ad: 'Selin', renk: 0xc84a6a, sac: 0x8a5a2a, ek: ['uzun'], ruj: 2 },
    yigit: { ad: 'Çırak Yiğit', renk: 0x2a5a8a, sac: 0x1a1410, ek: [] },
    nadir: { ad: 'Nadir Bey', renk: 0xe8e0d0, sac: 0xe0ddd6, ek: ['biyik'], yas: 'yasli' },
    bulent: { ad: 'Yönetici Bülent Abi', renk: 0x5a5a4a, sac: 0x6a6660, ek: ['biyik'] },
    kaan: { ad: 'Kaan Bey', renk: 0x1a2a4a, sac: 0x1a1410, ek: ['kravat', 'ceket'] },
    anne: { ad: 'Annen', renk: 0x4a8a8a, sac: 0x6a4a2a, ek: ['topuz'] }
  },
  iliskiler: {
    ceren: { ad: 'Ceren' }, arda: { ad: 'Arda' },
    selin: { ad: 'Selin', tur: 'guven' }, yigit: { ad: 'Yiğit', tur: 'guven' }, hesap: { ad: 'Takipçilerin', tur: 'guven' }
  },
  deliller: {
    defter: { ad: 'Usta Kemal’in defteri', t: 'Ceren’in babasının 2009-2023 arası defteri: IsıPlus’ın sağlam kombileri “değişmeli” diye raporladığı yirmi üç ev, adres adres. Her birinin yanında Kemal Usta’nın notu: “Sağlamdı. Sattılar.”' },
    fatura: { ad: 'Gereksiz parça faturası', t: 'IsıPlus’ın Bülent Abi’ye kestiği fatura: “Anakart değişimi, 14.000 TL.” Çıkarılan eski anakart Bülent Abi’nin balkonunda, sağlam. Ceren test etti: çalışıyor.' },
    kayit: { ad: 'Kaan Bey’in sesi', t: 'Kaan Bey’in ekibine sesli mesajı: “Eski kombi gördünüz mü anakart deyin. Bağımsız usta girdiyse ‘kaçak işçilik garantiyi bozar’ deyin. Prim hedefimiz bu ay kırk değişim.”' },
    sikayet: { ad: 'Sahte şikâyetler', t: 'Usta Kemal Isı hakkında tüketici sitesine bir haftada gelen otuz şikâyet; hepsi aynı IP adresinden, IsıPlus Beyoğlu bayisinin misafir ağından.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Kombi Öldü', ...bolum1, cast: cast1 },
    { ad: 'Ev Sahibi Antalya’da', ...bolum2, cast: cast2 },
    { ad: 'Petek Temizliği', ...bolum3, cast: cast3 },
    { ad: 'Gaz Kokusu', ...bolum4, cast: cast4 },
    { ad: 'Kar Tatili', ...bolum5, cast: cast5 },
    { ad: 'Merdiven Altı', ...bolum6, cast: cast6 },
    { ad: 'Usta Kemal’in Defteri', ...bolum7, cast: cast7 },
    { ad: 'Maske', ...bolum8, cast: cast8 },
    { ad: 'Hakem Heyeti', ...bolum9, cast: cast9 },
    { ad: 'Sıcak Su', ...bolum10, cast: cast10 }
  ] }] };
