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
