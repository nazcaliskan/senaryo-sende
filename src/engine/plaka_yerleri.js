// "ara" mini oyununun noktaları için mekân plakalarındaki GERÇEK eşyaların yerleri.
//
// Fotogerçekçi görüntüde (varsayılan) her mekânın iki plakası vardır: yatay (y, 1920x1080) ve dikey (d, 888x1920).
// İkisi aynı Blender sahnesinin iki ayrı kamera açısıdır: eşyalar iki plakada farklı yerlerdedir. Bu yüzden her
// eşyanın iki koordinatı vardır: plaka görüntüsünün yüzdesi olarak [x, y] (sol üst 0,0; sağ alt 100,100).
// Ruh hâlleri (gece, yağmur, gergin...) aynı kamerayla çizildiği için bir mekânın bütün plakaları aynı listeyi kullanır.
// Yalnızca İKİ plakada da görünen eşyalar yazılır (telefonda dikey, masaüstünde yatay plaka görünür).
//
// Arayüz (src/ui/oyun.js) noktayı ekranda plakanın o anki (Ken Burns ile kayan, kırpılmış) dikdörtgenine göre yerleştirir;
// plaka yoksa (3D/2D görünüm) noktanın kendi x, y'si (ekran yüzdesi) ya da yatay plaka koordinatı kullanılır.
//
// Yazarken: ara noktasına `yer: 'pencere'` yaz; ad ve metin eşyaya uysun (ör. 'Pencere önündeki saksı').
// Plakaya bakmak için: public/foto/plaka/<mekân>/varsayilan_y.webp ve varsayilan_d.webp. Yeni mekân eklerken eşyayı
// iki plakada da bul, ekranın kenarına (x < 8, x > 92, y < 12) ya da üst şeride denk gelen eşyayı seçme.

export const PLAKA_YERLERI = {
  ofis: {
    pencere: { ad: 'Pencere', y: [30, 25], d: [30, 30] },
    saksi: { ad: 'Pencere önündeki saksı', y: [41, 51], d: [19, 51] },
    buyuk_saksi: { ad: 'Büyük saksı', y: [48, 66], d: [44, 63] },
    kolon: { ad: 'Beton kolon', y: [56, 30], d: [68, 32] },
    cam_oda: { ad: 'Camlı toplantı odası', y: [72, 42], d: [90, 40] },
    hali: { ad: 'Halı', y: [40, 84], d: [40, 84] }
  },
  kafe: {
    menu: { ad: 'Menü tahtası', y: [32, 32], d: [8, 33] },
    tablo: { ad: 'Küçük tablo', y: [48, 24], d: [44, 29] },
    tabela: { ad: 'Neon tabela', y: [55, 19], d: [68, 23] },
    raf: { ad: 'Kavanoz rafı', y: [66, 36], d: [80, 38] },
    fanus: { ad: 'Pasta fanusu', y: [61, 46], d: [85, 45] },
    tezgah: { ad: 'Tezgâhın altı', y: [51, 62], d: [45, 60] },
    tabure: { ad: 'Bar taburesi', y: [70, 64], d: [78, 62] },
    duvar: { ad: 'Tuğla duvar', y: [22, 52], d: [18, 55] }
  },
  apartman: {
    pencere: { ad: 'Pencere', y: [42, 30], d: [45, 35] },
    isik: { ad: 'Işık zinciri', y: [50, 17], d: [50, 23] },
    kalorifer: { ad: 'Kalorifer', y: [50, 57], d: [50, 55] },
    lambader: { ad: 'Lambader', y: [66, 38], d: [90, 40] },
    vazo: { ad: 'Pervazdaki vazo', y: [62, 46], d: [86, 46] },
    hali: { ad: 'Halı', y: [25, 80], d: [10, 73] },
    fincan: { ad: 'Yerdeki fincan', y: [41, 87], d: [20, 82] },
    telefon: { ad: 'Yerdeki telefon', y: [45, 86], d: [33, 81] }
  },
  iskele: {
    gise: { ad: 'İskele gişesi', y: [46, 33], d: [37, 36] },
    can: { ad: 'Can simidi', y: [38, 45], d: [12, 46] },
    kova: { ad: 'Beyaz kova', y: [39, 56], d: [16, 54] },
    mavi_kova: { ad: 'Mavi kova', y: [62, 63], d: [89, 61] },
    tabure: { ad: 'Tabure', y: [59, 60], d: [80, 57] },
    fener: { ad: 'Fener direği', y: [61, 25], d: [86, 26] },
    paspas: { ad: 'İskele tahtaları', y: [48, 76], d: [48, 72] }
  },
  sokak: {
    araba: { ad: 'Brandalı araba', y: [60, 47], d: [82, 46] },
    golge: { ad: 'Duvarın gölgesi', y: [44, 40], d: [40, 42] },
    pencere: { ad: 'Karşı pencere', y: [53, 26], d: [62, 29] },
    rogar: { ad: 'Rögar kapağı', y: [57, 74], d: [74, 70] },
    kaldirim: { ad: 'Kaldırım', y: [20, 64], d: [9, 50] }
  },
  mahzen: {
    sol_raf: { ad: 'Sol raf', y: [30, 34], d: [8, 38] },
    sag_raf: { ad: 'Sağ raf', y: [68, 42], d: [92, 44] },
    kemer_yani: { ad: 'Kemerin yanı', y: [59, 30], d: [80, 30] },
    mum: { ad: 'Mum', y: [57, 52], d: [72, 52] },
    sandik: { ad: 'Sandık', y: [50, 64], d: [50, 62] },
    zemin: { ad: 'Taş zemin', y: [38, 84], d: [35, 82] }
  },
  // Fotogerçekçi plakalar (2. tur): hikâyelerin çok kullandığı mekânlar. Dikey plaka yatayın ortasını gösterir
  // (yaklaşık yatay x 33-67); bu yüzden yalnızca o şeritteki eşyalar yazıldı.
  ev: {
    balkon_kapi: { ad: 'Balkon kapısı', y: [37, 34], d: [14, 34] },
    korkuluk: { ad: 'Balkon korkuluğu', y: [46, 52], d: [40, 50] },
    saksi: { ad: 'Balkondaki saksı', y: [52, 59], d: [58, 57] },
    perde: { ad: 'Tül perde', y: [58, 34], d: [78, 34] },
    gunes: { ad: 'Güneşli parke', y: [42, 70], d: [18, 66] },
    hali: { ad: 'Halı', y: [45, 84], d: [50, 78] }
  },
  oda: {
    pencere: { ad: 'Pencere', y: [52, 20], d: [56, 22] },
    perde: { ad: 'Mor perde', y: [39, 30], d: [8, 32] },
    pervaz: { ad: 'Pencere pervazı', y: [53, 39], d: [62, 41] },
    cezve: { ad: 'Bakır cezve', y: [50, 61], d: [52, 60] },
    sehpa: { ad: 'Sehpanın ayağı', y: [50, 75], d: [52, 72] },
    hali: { ad: 'Yuvarlak halı', y: [62, 88], d: [30, 86] }
  },
  yali: {
    avize: { ad: 'Avize', y: [50, 23], d: [50, 28] },
    sol_pencere: { ad: 'Boğaz’a bakan cam', y: [38, 32], d: [12, 36] },
    sag_pencere: { ad: 'Sağdaki cam', y: [62, 32], d: [88, 36] },
    mum: { ad: 'Masadaki mum', y: [50, 50], d: [50, 50] },
    sandalye: { ad: 'Sandalye', y: [49, 64], d: [45, 62] },
    hali: { ad: 'Bordo halı', y: [64, 78], d: [78, 72] },
    parke: { ad: 'Parke', y: [40, 89], d: [30, 88] }
  },
  bahce: {
    sacak: { ad: 'Saçak', y: [50, 19], d: [50, 22] },
    kapi: { ad: 'Kapı', y: [50, 36], d: [50, 35] },
    sol_saksi: { ad: 'Soldaki saksı', y: [43, 49], d: [23, 47] },
    sag_saksi: { ad: 'Sağdaki saksı', y: [57, 49], d: [78, 47] },
    sol_tarh: { ad: 'Çiçek tarhı', y: [40, 60], d: [10, 60] },
    sag_tarh: { ad: 'Sağdaki tarh', y: [62, 61], d: [88, 59] },
    yol: { ad: 'Çakıllı yol', y: [50, 80], d: [50, 76] }
  },
  hastane: {
    tabela: { ad: 'Yoğun bakım tabelası', y: [50, 29], d: [50, 32] },
    kapi: { ad: 'Yoğun bakım kapısı', y: [50, 41], d: [50, 43] },
    saat: { ad: 'Duvar saati', y: [42, 31], d: [24, 34] },
    ilan: { ad: 'Duvardaki ilan', y: [59, 38], d: [76, 40] },
    islak: { ad: 'Islak zemin levhası', y: [41, 62], d: [20, 60] },
    serit: { ad: 'Yerdeki şeritler', y: [62, 76], d: [88, 72] },
    zemin: { ad: 'Parlak zemin', y: [48, 86], d: [45, 86] }
  },
  gazino: {
    duvar: { ad: 'Kadife duvar', y: [45, 22], d: [30, 25] },
    mum: { ad: 'Masadaki mum', y: [53, 40], d: [61, 41] },
    ortu: { ad: 'Masa örtüsü', y: [44, 51], d: [28, 50] },
    sandalye: { ad: 'Sandalye', y: [61, 58], d: [88, 59] },
    ayak: { ad: 'Masanın ayağı', y: [50, 70], d: [50, 68] },
    zemin: { ad: 'Parke', y: [50, 88], d: [50, 86] }
  },
  gazino_ust: {
    abajur: { ad: 'Yeşil abajur', y: [47, 23], d: [30, 27] },
    pencere: { ad: 'Pencere', y: [59, 36], d: [64, 38] },
    perde: { ad: 'Kadife perde', y: [40, 42], d: [8, 42] },
    masa: { ad: 'Yeşil çuha masa', y: [48, 57], d: [36, 55] },
    sandalye: { ad: 'Sağdaki sandalye', y: [64, 64], d: [90, 63] },
    ayak: { ad: 'Masanın ayağı', y: [46, 72], d: [30, 68] },
    hali: { ad: 'Halı', y: [55, 86], d: [58, 76] }
  },
  vapur: {
    tabela: { ad: 'Çay-simit tabelası', y: [50, 32], d: [50, 34] },
    saat: { ad: 'Duvar saati', y: [40, 33], d: [18, 35] },
    sise: { ad: 'Büfedeki şişe', y: [45, 40], d: [34, 42] },
    can: { ad: 'Can simidi', y: [60, 39], d: [83, 40] },
    sol_sira: { ad: 'Ahşap sıra', y: [38, 60], d: [14, 60] },
    sag_sira: { ad: 'Sağdaki sıra', y: [62, 62], d: [88, 60] },
    koridor: { ad: 'Kırmızı halı', y: [50, 78], d: [50, 74] }
  },
  vapur_guverte: {
    baca: { ad: 'Baca', y: [49, 19], d: [50, 22] },
    sol_pencere: { ad: 'Kamara penceresi', y: [37, 36], d: [12, 38] },
    sag_pencere: { ad: 'Sağdaki pencere', y: [55, 36], d: [66, 38] },
    duvar: { ad: 'Kamara duvarı', y: [46, 49], d: [40, 50] },
    bank: { ad: 'Bank', y: [43, 60], d: [35, 58] },
    guverte: { ad: 'Islak güverte', y: [50, 82], d: [50, 80] }
  },
  resmi_daire: {
    tabela: { ad: 'Yön tabelası', y: [50, 26], d: [50, 29] },
    panjur: { ad: 'Vezne panjuru', y: [50, 37], d: [50, 40] },
    bayrak: { ad: 'Bayrak', y: [40, 35], d: [16, 37] },
    sira: { ad: 'Sıra makinesi', y: [40, 48], d: [17, 51] },
    islak: { ad: 'Islak zemin levhası', y: [59, 56], d: [80, 56] },
    saksi: { ad: 'Büyük saksı', y: [63, 45], d: [93, 47] },
    zemin: { ad: 'Parlak zemin', y: [50, 82], d: [50, 82] }
  },
  kuzguncuk: {
    sacak: { ad: 'Saçak', y: [45, 16], d: [30, 21] },
    kapi: { ad: 'Ahşap kapı', y: [35, 45], d: [7, 45] },
    pencere: { ad: 'Pencere', y: [56, 34], d: [55, 38] },
    duvar: { ad: 'Duvar dibi', y: [48, 62], d: [35, 59] },
    zemin: { ad: 'Toprak zemin', y: [50, 80], d: [50, 80] }
  },
  kuzguncuk_oda: {
    kiris: { ad: 'Tavan kirişi', y: [50, 18], d: [50, 22] },
    afis: { ad: 'Eski afiş', y: [42, 38], d: [25, 38] },
    tablo: { ad: 'Küçük tablo', y: [61, 37], d: [86, 38] },
    sandik: { ad: 'Sandık', y: [54, 62], d: [60, 60] },
    kilim: { ad: 'Kilim', y: [54, 77], d: [50, 72] },
    zemin: { ad: 'Ahşap zemin', y: [45, 89], d: [45, 86] }
  }
};

// Noktanın plakadaki yeri: { y: [x, y], d: [x, y] } ya da null. set: düğümün mekânı.
export function noktaYeri(set, nokta) {
  if (!nokta || !nokta.yer) return null;
  if (typeof nokta.yer === 'object') return nokta.yer.y && nokta.yer.d ? nokta.yer : null;
  const S = PLAKA_YERLERI[set];
  return (S && S[nokta.yer]) || null;
}

// Plakasız görünümde (3D/2D) ekran yüzdesi: noktanın x, y'si; yoksa yatay plakadaki yeri (güvenli alana sıkıştırılmış).
export function noktaEkranYuzde(set, nokta) {
  if (typeof nokta.x === 'number' && typeof nokta.y === 'number') return [nokta.x, nokta.y];
  const Y = noktaYeri(set, nokta);
  const p = Y ? Y.y : [50, 50];
  return [Math.max(8, Math.min(92, p[0])), Math.max(16, Math.min(78, p[1]))];
}

// Plaka dikdörtgeni (ekranda, px) ve alan sınırları verildiğinde noktanın ekran konumu (px). yon: 'y' | 'd'.
// sinir: { sol, ust, sag, alt } (px, kenarlardan içeride). Dönen: { x, y, kirpildi }.
export function plakadanEkrana(yer, yon, r, sinir) {
  const p = yer[yon] || yer.y;
  let x = r.left + (p[0] / 100) * r.width, y = r.top + (p[1] / 100) * r.height;
  const x0 = x, y0 = y;
  x = Math.max(sinir.sol, Math.min(sinir.sag, x)); y = Math.max(sinir.ust, Math.min(sinir.alt, y));
  return { x, y, kirpildi: Math.abs(x - x0) > 1 || Math.abs(y - y0) > 1 };
}
