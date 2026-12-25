import { bolum1 } from './bolum1.js';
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

// Hırsız Simit Bıraktı · sezonluk dizi (10 bölüm). Eski kısa hikâye (../ekip.js) 1. bölümün tohumu.
// Kanon ve sezonun sırrı: docs/EKIP_KANON.md. Yan kadro: kadro.js.
// Sonlar (sonlar.js; hepsi 10. bölümde): e1-e4 eski kısa hikâyeden (koleksiyon anahtarları korunur), e5 mini diziden (tam çözüm),
//   e6 Yanlış Taş ve e7 İki Kişilik Nöbet sezonla eklendi, e8 Babanın Telsizi 2026-12 yeniden yazımla.
// 2026-12 yeniden yazım: bütün bölümler yeni kurallarla baştan yazıldı; karar omurgası docs/EKIP_KANON.md "Karar omurgası".
// Ölçerler: zeynep (Komiser Zeynep), cemil (Cemil Amir), ilgaz (eczacı Ilgaz; sezon boyu flört).
//
// YENİ KARAKTERLER (4-10. bölüm, kadro.js): mudur, vedat, selin, melahat, behram, kerem, cengiz, kirkor.
// YENİ KARAKTERLER: nuri (Nuri Amca), saffet (Kuyumcu Saffet), ilgaz (nöbetçi eczacı), sermet (Emlakçı Sermet), tarik (Tarık,
//   Saffet'in yeğeni). Bölüm cast'larında: gani (Hurdacı Gani), leyla (sigorta eksperi), sukran (tapu memuru).
// YENİ MEKÂN GEREKİYOR (isteğe bağlı): karakol. Şimdilik 'resmi_daire' kullanılıyor.

export default { id: 'ekip', ad: 'Hırsız Simit Bıraktı', tur: 'Polisiye', sure: 'sezonluk dizi · 10 bölüm', renk: '#5aa0e6', set: 'sokak',
  ozet: 'Çaylak polis olarak ilk gecende seni kırık bir kuyumcu vitrini, hırsızın bıraktığı yarım bir simit ve bir şey saklayan koca bir mahalle bekliyor.',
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
    senet: { ad: 'Saffet’in senetleri', t: 'Saffet’in Sermet Karan’a imzaladığı, toplamı dört milyonu bulan senetler.' },
    cam_tas: { ad: 'Yedi cam taş', t: 'Nuri Amca’ya göre gerdanlığın yedi zümrüdü usta elinden çıkma cam. Küpeler ve yüzük taşı gerçek.' },
    yedi_adres: { ad: 'Seyir defteri', t: 'Bereli Vedat’ın teknesindeki defter: sahil boyunca yedi adres, yanlarında birer tarih ve küçük bir yeşil nokta.' },
    egri_s: { ad: 'Kayık ş', t: 'Yedi satış vaadinin hepsi aynı daktiloyla yazılmış: ş harfi her seferinde satırdan yukarı kayıyor.' },
    eksper_imza: { ad: 'Aynı eksper', t: 'Melahat Teyze’nin yanan evini “oturulamaz” yazan ekspertiz raporunun altında L. Aksoy imzası var.' },
    noter_muhur: { ad: 'Noter mührü', t: 'Yedi satış vaadinin yedisi de aynı noterde, Cengiz Aydemir’in önünde onaylanmış; imza sahiplerinin hiçbiri noteri hatırlamıyor.' },
    lavanta: { ad: 'Lavanta kokan zarf', t: 'Noterin çekmecesindeki kahverengi zarflar, içlerindeki daktilolu kâğıtlar lavanta kokuyor.' },
    ayakkabi: { ad: 'Boyalı ayakkabılar', t: 'Yanan bürodan dumanın içinden kaçtığını söyleyen eksperin ayakkabıları boyalı, bağcıkları bağlı, tabanları kupkuru; merdiven baştan aşağı is ve su.' },
    mor_damga: { ad: 'Yarım damga', t: 'Yanan arşivden kurtardığın cetvelli stüdyo fotoğrafı: zümrüt takım, arkasında yarım bir mor damga, “…tiz · Arş…”.' },
    daktilo_izi: { ad: 'Raftaki iz', t: 'Yanan büronun rafında, isin ortasında temiz, dikdörtgen bir iz: yangından önce oradan ağır bir şey kaldırılmış.' },
    kopya_siparis: { ad: 'Taşçının siparişi', t: 'Kirkor Usta’nın çekmecesinde yedi cam taşın siparişi ve ölçü için bırakılmış cetvelli fotoğraflar; arkalarında “Aksoy Ekspertiz · Arşiv” damgası.' },
    mektuplar: { ad: 'Talimat mektupları', t: 'Sermet’in sakladığı daktilolu talimatlar. İmza yok, ş harfleri kayık, kâğıtları lavanta kokuyor.' },
    eski_rapor: { ad: '2004 depo raporu', t: 'Arşivdeki yirmi yıllık depo yangını dosyasında daktiloyla yazılmış eksper raporu; ş harfleri aynı yerden kayıyor. İmza: Leyla Aksoy.' },
    daktilo: { ad: 'Eski Olympia', t: 'Han bodrumunda fıçıların arkasında bir daktilo; ş tuşunun sapı eğilmiş, kutusunda lavanta kesesi.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    bolum1,
    { ad: 'Zümrüt Takım', ...bolum2, cast: cast2 },
    { ad: 'İki Rapor', ...bolum3, cast: cast3 },
    { ad: 'Sahte Parıltı', ...bolum4, cast: cast4 },
    { ad: 'Yanık Evler', ...bolum5, cast: cast5 },
    { ad: 'Altı Yıllık Küslük', ...bolum6, cast: cast6 },
    { ad: 'Kül Olan Arşiv', ...bolum7, cast: cast7 },
    { ad: 'Hanın Bodrumu', ...bolum8, cast: cast8 },
    { ad: 'Rozetsiz', ...bolum9, cast: cast9 },
    { ad: 'Parola: Simit', ...bolum10, cast: cast10 }
  ] }] };
