// "ara" mini oyununun noktaları için mekân plakalarındaki GERÇEK eşyaların yerleri.
//
// 6. tur: plakalar gerçek fotoğraf arka planı (Poly Haven HDRI, scripts/foto/hdri-plaka.py); bütün ruh hâlleri aynı
// fotoğraf ve aynı açı (yalnızca ton farklı), bu yüzden liste mekân başına tektir; eşyalar fotoğraftaki gerçek nesneler.
// Yatay plakada eşyalar dar bir orta şeritte (dikey plakanın gösterdiği bölge): iki sütun (aralarında >= %14) ve sütun
// içinde dikeyde aralık, üst üste binme denetimi için (src/engine/oyun.js).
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
    kolon: { ad: 'Beton kolon', y: [40, 34], d: [17, 36] },
    buyuk_saksi: { ad: 'Siyah sepet', y: [36, 59], d: [6, 57] },
    hali: { ad: 'Fayans zemin', y: [38, 77], d: [12, 73] },
    saksi: { ad: 'Sarkıt lamba', y: [57, 18], d: [71, 23] },
    cam_oda: { ad: 'Mutfak tezgâhı', y: [55, 30], d: [65, 33] },
    pencere: { ad: 'Koridorun ucu', y: [61, 43], d: [86, 44] }
  },
  kafe: {
    tabela: { ad: 'Asma kat korkuluğu', y: [38, 20], d: [12, 24] },
    menu: { ad: 'Askılık', y: [40, 37], d: [18, 39] },
    fanus: { ad: 'Paşa kılıcı saksısı', y: [38, 50], d: [11, 50] },
    tabure: { ad: 'Kanepe', y: [37, 71], d: [8, 68] },
    raf: { ad: 'Asma kattaki masa', y: [56, 20], d: [68, 25] },
    duvar: { ad: 'Beyaz duvar', y: [59, 34], d: [79, 36] },
    tablo: { ad: 'Duvardaki fotoğraf', y: [61, 45], d: [85, 46] },
    tezgah: { ad: 'Gri sandalye', y: [57, 71], d: [71, 68] }
  },
  apartman: {
    pencere: { ad: 'Duvar pervazı', y: [40, 19], d: [17, 23] },
    isik: { ad: 'Duvar süslemesi', y: [43, 44], d: [26, 45] },
    lambader: { ad: 'Gümüş şamdan', y: [44, 71], d: [31, 68] },
    hali: { ad: 'Post halı', y: [43, 85], d: [29, 79] },
    vazo: { ad: 'Aslan kabartması', y: [61, 25], d: [86, 29] },
    telefon: { ad: 'Şömine rafı', y: [60, 46], d: [82, 47] },
    kalorifer: { ad: 'Şömine', y: [59, 64], d: [79, 61] },
    fincan: { ad: 'Şöminedeki mumlar', y: [60, 77], d: [82, 73] }
  },
  iskele: {
    fener: { ad: 'Yelken direği', y: [38, 22], d: [12, 26] },
    can: { ad: 'Beyaz tekne', y: [39, 44], d: [13, 45] },
    kova: { ad: 'Yüzer iskele', y: [38, 56], d: [12, 55] },
    paspas: { ad: 'Deniz', y: [38, 71], d: [12, 68] },
    gise: { ad: 'Kıyıdaki bina', y: [57, 33], d: [74, 36] },
    mavi_kova: { ad: 'Teknelerin arkası', y: [57, 45], d: [74, 46] },
    tabure: { ad: 'Zincir', y: [59, 72], d: [79, 69] }
  },
  sokak: {
    golge: { ad: 'Kepenkler', y: [38, 37], d: [9, 39] },
    rogar: { ad: 'Yerdeki gazete', y: [39, 57], d: [13, 56] },
    kaldirim: { ad: 'Kaldırım', y: [38, 71], d: [9, 68] },
    pencere: { ad: 'Karşı balkon', y: [59, 25], d: [79, 29] },
    araba: { ad: 'Park etmiş araba', y: [57, 44], d: [73, 45] }
  },
  mahzen: {
    mum: { ad: 'Işık giren kemer', y: [38, 17], d: [12, 22] },
    sol_raf: { ad: 'Merdiven korkuluğu', y: [40, 29], d: [17, 32] },
    sandik: { ad: 'Taş basamaklar', y: [40, 41], d: [17, 43] },
    zemin: { ad: 'Taş zemin', y: [40, 74], d: [17, 70] },
    kemer_yani: { ad: 'Kemerin yanı', y: [56, 20], d: [68, 25] },
    sag_raf: { ad: 'Taş duvar', y: [59, 40], d: [79, 42] }
  },
  // Fotogerçekçi plakalar (2. tur): hikâyelerin çok kullandığı mekânlar. Dikey plaka yatayın ortasını gösterir
  // (yaklaşık yatay x 33-67); bu yüzden yalnızca o şeritteki eşyalar yazıldı.
  ev: {
    perde: { ad: 'Tuğla duvar', y: [38, 25], d: [12, 29] },
    korkuluk: { ad: 'Asılı spatula', y: [39, 45], d: [14, 46] },
    hali: { ad: 'Mutfak adası', y: [38, 80], d: [12, 76] },
    balkon_kapi: { ad: 'Davlumbaz', y: [56, 25], d: [68, 29] },
    saksi: { ad: 'Saksı', y: [62, 45], d: [91, 46] },
    gunes: { ad: 'Ocaktaki tencere', y: [54, 57], d: [64, 56] }
  },
  oda: {
    pencere: { ad: 'Balkon kapısının camı', y: [40, 28], d: [17, 31] },
    cezve: { ad: 'Kapı eşiği', y: [38, 71], d: [12, 68] },
    hali: { ad: 'Kırmızı karo', y: [38, 83], d: [12, 78] },
    perde: { ad: 'Kapının kenarı', y: [62, 34], d: [91, 36] },
    pervaz: { ad: 'Balkon korkuluğu', y: [56, 59], d: [68, 57] },
    sehpa: { ad: 'Balkon döşemesi', y: [56, 80], d: [68, 76] }
  },
  yali: {
    avize: { ad: 'Perde saçağı', y: [39, 18], d: [14, 23] },
    sol_pencere: { ad: 'Karşı odadaki perde', y: [38, 31], d: [12, 34] },
    mum: { ad: 'Kırmızı kordon', y: [38, 45], d: [12, 46] },
    sandalye: { ad: 'Kordon direği', y: [38, 59], d: [11, 57] },
    sag_pencere: { ad: 'Açık kapı', y: [59, 40], d: [79, 42] },
    hali: { ad: 'Eşik', y: [56, 71], d: [68, 68] },
    parke: { ad: 'Parke', y: [57, 86], d: [74, 81] }
  },
  bahce: {
    sacak: { ad: 'Ağaç', y: [38, 19], d: [12, 23] },
    sol_saksi: { ad: 'Mor çiçekler', y: [38, 31], d: [12, 34] },
    kapi: { ad: 'Taş duvar', y: [38, 59], d: [12, 57] },
    yol: { ad: 'Toprak yol', y: [38, 86], d: [12, 80] },
    sol_tarh: { ad: 'Çiçek tarhı', y: [54, 28], d: [62, 31] },
    sag_saksi: { ad: 'Kırmızı çiçekler', y: [60, 40], d: [82, 42] },
    sag_tarh: { ad: 'Sarı yapraklar', y: [61, 53], d: [86, 53] }
  },
  hastane: {
    ilan: { ad: 'Duvardaki yazılar', y: [38, 27], d: [11, 30] },
    tabela: { ad: 'Koridordaki afiş', y: [40, 40], d: [17, 42] },
    serit: { ad: 'Duvardaki mavi şerit', y: [39, 56], d: [14, 55] },
    islak: { ad: 'Yerdeki turuncu desen', y: [41, 72], d: [20, 69] },
    saat: { ad: 'Duvar paneli', y: [59, 40], d: [78, 41] },
    kapi: { ad: 'Yan kapının kolu', y: [56, 51], d: [70, 51] },
    zemin: { ad: 'Zemin', y: [57, 83], d: [74, 78] }
  },
  gazino: {
    duvar: { ad: 'Sahne perdesi', y: [38, 20], d: [9, 24] },
    mum: { ad: 'Sahne ışıkları', y: [38, 42], d: [11, 43] },
    sandalye: { ad: 'Basamaklar', y: [38, 55], d: [12, 54] },
    zemin: { ad: 'Parke', y: [38, 80], d: [12, 76] },
    ortu: { ad: 'Sahne', y: [54, 31], d: [62, 34] },
    ayak: { ad: 'Sahnenin önü', y: [56, 51], d: [68, 51] }
  },
  gazino_ust: {
    pencere: { ad: 'Pencere', y: [40, 25], d: [17, 29] },
    perde: { ad: 'Tül perde', y: [40, 39], d: [17, 41] },
    masa: { ad: 'Kalorifer peteği', y: [40, 51], d: [18, 51] },
    sandalye: { ad: 'Deri kanepe', y: [38, 63], d: [12, 61] },
    abajur: { ad: 'Duvardaki fotoğraflar', y: [57, 25], d: [74, 29] },
    ayak: { ad: 'Kanepenin ucu', y: [57, 57], d: [73, 56] },
    hali: { ad: 'Parke', y: [59, 80], d: [79, 76] }
  },
  vapur: {
    sise: { ad: 'Raftaki vazo', y: [38, 23], d: [9, 27] },
    tabela: { ad: 'Büyük cam', y: [40, 35], d: [17, 38] },
    sol_sira: { ad: 'Saksı yeşilliği', y: [39, 50], d: [14, 50] },
    koridor: { ad: 'Merdiven', y: [38, 68], d: [12, 65] },
    saat: { ad: 'Hoparlör', y: [57, 20], d: [73, 24] },
    can: { ad: 'Mor lamba', y: [54, 30], d: [64, 33] },
    sag_sira: { ad: 'Koltuklar', y: [56, 46], d: [70, 47] }
  },
  vapur_guverte: {
    sol_pencere: { ad: 'Korkuluk çaprazı', y: [38, 59], d: [12, 57] },
    guverte: { ad: 'Güverte', y: [38, 83], d: [12, 78] },
    baca: { ad: 'Ufuktaki ışıklar', y: [57, 34], d: [74, 36] },
    sag_pencere: { ad: 'Deniz', y: [57, 46], d: [74, 47] },
    bank: { ad: 'Korkuluk', y: [59, 68], d: [79, 65] },
    duvar: { ad: 'Korkuluğun dibi', y: [61, 80], d: [85, 76] }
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
    pencere: { ad: 'Pencere kepengi', y: [38, 18], d: [9, 23] },
    zemin: { ad: 'Taş döşeme', y: [38, 74], d: [12, 70] },
    sacak: { ad: 'Balkon', y: [55, 19], d: [66, 23] },
    kapi: { ad: 'Kemerli kapı', y: [61, 31], d: [87, 34] },
    duvar: { ad: 'Duvar dibi saksıları', y: [56, 59], d: [70, 57] }
  },
  kuzguncuk_oda: {
    kiris: { ad: 'Duvar lambası', y: [37, 23], d: [7, 27] },
    afis: { ad: 'Lambader', y: [40, 34], d: [18, 36] },
    sandik: { ad: 'Ahşap raf', y: [40, 52], d: [17, 52] },
    zemin: { ad: 'Koltuk', y: [40, 77], d: [17, 73] },
    tablo: { ad: 'Duvardaki tablo', y: [62, 28], d: [88, 31] },
    kilim: { ad: 'Kırmızı abajur', y: [57, 46], d: [74, 47] }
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
