import { bolum1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3, sonlar } from './bolum3.js';

// Gece Vardiyası · mini dizi (3 bölüm). Eski kısa hikâye (../ekip.js) 1. bölümün tohumu; geçiş sonra yapılacak.
// Sonlar: e1, e2, e3, e4 eski kısa hikâyeden (koleksiyon anahtarları korunur), e5 yeni (tam çözüm). Hepsi 3. bölümde.
// Ölçerler: zeynep (Komiser Zeynep), cemil (Cemil Amir), ilgaz (eczacı Ilgaz; küçük flört gerilimi).
//
// YENİ KARAKTERLER: nuri (Nuri Amca), saffet (Kuyumcu Saffet), ilgaz (nöbetçi eczacı), sermet (Emlakçı Sermet), tarik (Tarık,
//   Saffet'in yeğeni). Bölüm cast'larında: gani (Hurdacı Gani), leyla (sigorta eksperi), sukran (tapu memuru).
// YENİ MEKÂN GEREKİYOR (isteğe bağlı): karakol. Şimdilik 'resmi_daire' kullanılıyor.

export default { id: 'ekip', ad: 'Gece Vardiyası', tur: 'Polisiye', sure: 'mini dizi · 3 bölüm', renk: '#5aa0e6', set: 'sokak',
  ozet: 'Ekipteki ilk gecen. Dar bir sokak, içeriden kırılmış bir kuyumcu vitrini, hırsızın bıraktığı yarım bir simit. Sabaha kadar bütün mahalle bir şey saklıyor.',
  cast: {
    cemil: { ad: 'Cemil Amir', renk: 0x1f2f55, sac: 0x3a3a3a, ek: ['sapka', 'biyik'] },
    zeynep: { ad: 'Komiser Zeynep', renk: 0x23232a, sac: 0x5a2d16, ek: ['uzun'] },
    husnu: { ad: 'Simitçi Hüsnü', renk: 0xb8443a, sac: 0x2a2a2a, ek: ['onluk', 'biyik'] },
    nuri: { ad: 'Nuri Amca', renk: 0x5e5446, sac: 0xdedad2, ek: ['sapka', 'baston'], vucut: { boy: -0.4, kilo: -0.3 } },
    saffet: { ad: 'Kuyumcu Saffet', renk: 0x3a2e24, sac: 0x6e6a64, ek: ['ceket', 'kravat'], vucut: { kilo: 0.5 } },
    ilgaz: { ad: 'Eczacı Ilgaz', renk: 0xe6ecef, sac: 0x2a1c14, ek: ['ceket'] },
    sermet: { ad: 'Emlakçı Sermet', renk: 0x202530, sac: 0x2e2e2e, ek: ['kravat', 'ceket'] },
    tarik: { ad: 'Tarık', renk: 0x141418, sac: 0x1c1410, ek: ['ceket', 'pantolon'] }
  },
  iliskiler: { zeynep: { ad: 'Komiser Zeynep', tur: 'guven' }, cemil: { ad: 'Cemil Amir', tur: 'guven' }, ilgaz: { ad: 'Ilgaz' } },
  deliller: {
    cam_disarida: { ad: 'Kaldırımdaki cam', t: 'Vitrinin kırıkları kaldırıma, sokağa doğru saçılmış; vitrin içeriden kırılmış.' },
    toz_izi: { ad: 'Tozlu boyunluk', t: 'Zümrüt takımın kadife boyunluğu tozlu; takım haftalardır vitrinde durmuyor.' },
    alarm: { ad: 'Sökülmüş kablo', t: 'Alarm “arızalı” değil; kutusundaki kırmızı kablo elle yuvasından çıkarılmış.' },
    simit: { ad: 'Yarım simit', t: 'Hüsnü’nün gece ikiyi çeyrek geçe Nuri Amca’ya sattığı simidin yarısı, vitrinin önünde.' },
    motor: { ad: 'Işıksız motor', t: 'Hüsnü üçü beş geçe arka sokaktan farı kapalı bir motorun çıktığını duymuş.' },
    anahtar: { ad: 'Kırmızı etiketli anahtar', t: 'Tekir kedinin ağzından düşen anahtar; etiketinde Saffet’in el yazısıyla “ARKA” yazıyor.' },
    rehin_kopya: { ad: 'Rehin senedi nüshası', t: 'Nuri Amca’nın çekmecesindeki sarı nüsha: Saffet Kuyumculuk, rehin no 0417, 12 Mayıs.' },
    kask: { ad: 'Kırık vizör', t: 'Yokuşun tepesinde kırmızı motor boyası ve beyaz şeritli, yıldırım çıkartmalı bir kask vizörünün parçası.' },
    gani_boya: { ad: 'İki ayrı kırmızı', t: 'Hurdacı Gani’nin motoru solmuş vişne rengi; duvardaki boya yeni, parlak bir kırmızı.' },
    police: { ad: 'Sigorta poliçesi', t: 'Zümrüt takımın teminatı iki ay önce üç katına çıkarılmış; hasar ihbarı soygun sabahı yapılmış.' },
    rehin_arkasi: { ad: 'Satış vaadinin arkası', t: 'Tapudaki satış vaadi sözleşmesi, Saffet Kuyumculuk’un 0417 numaralı rehin formunun arkasına yazılmış.' },
    kamera: { ad: 'Eczane kaydı', t: '02.58’de dükkânın içinde ışık yanıyor, 03.01’de cam dışarı patlıyor, kasklı biri arka sokağa kaçıyor.' },
    kupe: { ad: 'Zümrüt küpe', t: 'Bodrumdan sonra cebinden çıkan zümrüt küpe. Sen koymadın.' },
    senet: { ad: 'Saffet’in senetleri', t: 'Saffet’in Sermet Karan’a imzaladığı, toplamı dört milyonu bulan senetler.' }
  },
  sonlar,
  sezonlar: [{ ad: 'Mini dizi', bolumler: [
    bolum1,
    { ad: 'Mahalle', ...bolum2, cast: cast2 },
    { ad: 'Sabah Raporu', ...bolum3, cast: cast3 }
  ] }] };
