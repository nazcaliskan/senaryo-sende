import { bolum1 } from './bolum1.js';
import { bolum2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { bolum4, cast as cast4 } from './bolum4.js';
import { bolum5, cast as cast5 } from './bolum5.js';
import { bolum6, cast as cast6 } from './bolum6.js';
import { bolum7, cast as cast7 } from './bolum7.js';
import { bolum8, cast as cast8 } from './bolum8.js';
import { bolum9, cast as cast9 } from './bolum9.js';
import { bolum10, cast as cast10 } from './bolum10.js';
import { sonlar } from './sonlar.js';

// Yedi Bindi, Altı İndi · cinayet çözme dizisi, 1. sezon (10 bölüm). Sezon kanonu ve bölüm özetleri: docs/VAPUR_KANON.md.
//
// ÇÖZÜM (yazarlar için; oyunda açık edilmez):
//   Katil: Nazlı Erk, Ulubay Yapım’ın yirmi yıllık senaristi. Babası Rıza Erk bu vapurun kaptanıydı; 2003’te bir kasım
//   gecesi son seferde, dümende kalp krizi geçirip vapuru yine de iskeleye yanaştırdı ve öldü. Nazlı onun hikâyesini
//   2004’te “Son Vapur” adlı bir romana yazdı; Cemal Ulubay romanı yayımlatmadı, yıllarca çekmecede tuttu ve şimdi
//   kendi adıyla dizi yapıyor. Yarınki basın toplantısında hikâyeyi “bir Cemal Ulubay hikâyesi” diye duyuracaktı.
//   Gece: 23.22’de Cemal Nazlı’yı arar (“güverte kapısından gel”). 23.28’de fırtına çıkınca Nazlı “lavaboya” gider,
//   güverteden salona girer, tartışma, 23.30 civarı Cemal’in masadaki bronz vapur ödülüyle başına vurur. Cemal’in
//   şifresiz telefonunu alır, Sevim’e ve kendine 23.50’de gidecek bir mesaj zamanlar (23.31): “Kapıyı kilitledim;
//   kimse gelmesin...” Böylece Cemal 23.50’de sağ görünür, Nazlı o saatte herkesin gözü önünde büfededir. Güverte kapısından
//   çıkar, yağmurda saçı ıslanır. Oyuncuyu vapura isimsiz bir e-postayla kendisi çağırmıştır: hem hikâyeyi yazacak biri, hem
//   şüpheli. Işıklar söndüğünde salondan telefonu alır ve oyuncunun ceketine koyar.
//   Kilit deliller (tam çözüm için üçü de gerekir): zamanli (mesaj 23.31’de planlanmış), noktali_virgul (Cemal hiç
//   noktalama kullanmaz; mesajda noktalı virgül var), ilk_cumle (isimsiz e-postanın ilk cümlesi Rıza Kaptan’ın sözü ve
//   Nazlı’nın romanının ilk cümlesi). Destekleyenler: islak_sac, lavabo, bergamot, bora_kapi, soguk_cay, nazli_bekleniyor.
//   Kırmızı ringa: Ece (topuk izi, küpe, 23.20 ziyareti, kaçışı), Kemal Usta (2009 set kazası, yedek anahtar),
//   Sevim ve Bora (vasiyet), Kaptan Hayri (telsiz yalanı, salonu parayla açması; 7. bölümde Nazlı’nın ifadesiyle “katil”),
//   Metin (7. bölümde gözaltı). Kaptan Hayri’nin ölümü (6. bölüm): Nazlı tersanede bileğini tuttu, tutamadı, 112’yi aradı.
//
// Bölüm 1 · Fırtına: Karaköy, binme, büfe, kapı, fırtına, 23.50 mesajı, ceset, ilk sorgular, karanlık; Ece kaybolur.
// Bölüm 2 · Yalanlar: Ece sandalda, Nazlı’nın tuzağı (ajanda sayfası), ikinci sorgular, telefon oyuncunun cebinden çıkar.
// Bölüm 3 · Kadıköy İskelesi: son kontroller, iskele, komiser; şafakta Rıza Erk Vakfı ve mühürlü zarf (suçlama 10. bölüme taşındı).
// Bölüm 4 · Gözaltı: sorgu, adli kontrol, manşet, Bora’nın teklifi, gece kapıda Nazlı ve romanı.
// Bölüm 5 · Vasiyet: mühürlü mektup (2003 itirafı), vasiyet taslağı, Sevim’in defteri, Kaptan Hayri’nin gece telefonu.
// Bölüm 6 · Kaptan: Yusuf Reis ve Rıza Kaptan’ın son seferi, Kuzguncuk yokuşu, 2004 sözleşmesi, Kaptan Hayri’nin ölümü.
// Bölüm 7 · Kimin Sesi: 112 kaydı, otopsi, Metin gözaltında ve kapıcının kamerası; Nazlı ölü Kaptanı katil ilan eder.
// Bölüm 8 · 2004: Lale Sonay ve gömülen roman, Fehime Teyze’nin tanıklığı, kalem izi, yirmi iki gönderilmemiş mektup.
// Bölüm 9 · Rıza: Cemal’in odası, Rıza Kaptan’ın defteri, cenaze vapuru, romanın son cümlesi.
// Bölüm 10 · Son Sefer: Nilüfer Hanım’ın son seferinde canlandırma, suçlama ve sonlar.
// İkinci ölüm (Kaptan Hayri, 6. bölüm) ve 2003-2004 geçmişi için çözüm: docs/VAPUR_KANON.md, “Sezonun çözümü”.
//
// YENİ MEKÂNLAR (şimdilik en yakın mekân kullanılıyor; ayrıntı bölüm dosyalarının başında):
//   vapur_salon (yolcu salonu ve büfe; şimdilik 'gazino'), vapur_guverte (açık güverte, fırtına; şimdilik 'iskele'),
//   vapur_kapali_salon (eski birinci mevki salonu, cinayet yeri; şimdilik 'oda'), vapur_murettebat (mürettebat odası;
//   şimdilik 'oda'), vapur_makine (makine dairesi; şimdilik 'mahzen'), kadikoy_iskele (şimdilik 'iskele' ve 'sokak').
export default { id: 'vapur', ad: 'Yedi Bindi, Altı İndi', tur: 'Cinayet', sure: 'sezonluk dizi · 10 bölüm', renk: '#7aa6e0', set: 'iskele',
  ozet: 'Fırtına son vapuru denizin ortasında durduruyor, kapalı salonda ünlü bir yapımcı ölü yatıyor ve katil hâlâ yolcuların arasında.',
  cast: {
    metin: { ad: 'Metin', renk: 0x2a3a52, sac: 0x1c1410, ek: ['ceket', 'pantolon'] },
    nazli: { ad: 'Nazlı Erk', renk: 0x4a3a52, sac: 0x3a2418, ek: ['uzun'] },
    ece: { ad: 'Ece Dalgıç', renk: 0xa83a4a, sac: 0xd8b070, ek: ['uzun'] },
    sevim: { ad: 'Sevim Ulubay', renk: 0x1e1e26, sac: 0x7a5a48, ek: ['topuz'] },
    bora: { ad: 'Bora Ulubay', renk: 0x3a3f4a, sac: 0x2a1c14, ek: ['ceket'] },
    hayri: { ad: 'Kaptan Hayri', renk: 0x1a2440, sac: 0xb9b6b0, ek: ['biyik', 'ceket'] },
    kemal: { ad: 'Kemal Usta', renk: 0xe8e2d4, sac: 0x9a948c, ek: ['biyik', 'onluk'] },
    cemal: { ad: 'Cemal Ulubay', renk: 0x2e2a36, sac: 0xd9d6d0, ek: ['kravat'] }
  },
  guven: { metin: 2, ece: 2, nazli: 2, komiser: 2, fikret: 2 },
  iliskiler: { metin: { ad: 'Metin' }, komiser: { ad: 'Komiser Feride', tur: 'guven' } },
  deliller: {
    ihbar: { ad: 'İsimsiz e-posta', t: 'Seni vapura çağıran ileti: “Son vapur kimseyi beklemez; bu gece Cemal Ulubay her şeyi anlatacak.”' },
    nazli_bekleniyor: { ad: 'Kapının ardındaki ses', t: 'Saat 23.24’te Cemal kapının ardından sana “Nazlı’ya söyle, cevabım aynı” diye bağırdı; birini bekliyordu.' },
    islak_sac: { ad: 'Islak saç', t: 'Nazlı lavabodan döndüğünde saçları yağmurdan sırılsıklamdı; lavabo içeride.' },
    mesaj: { ad: '23.50 mesajı', t: 'Cemal’in telefonundan Sevim’e ve Nazlı’ya giden mesaj: “Kapıyı kilitledim; kimse gelmesin.”' },
    noktali_virgul: { ad: 'Noktalı virgül', t: 'Cemal ömründe noktalama kullanmadı, hep büyük harfle yazdı; 23.50 mesajında ise noktalı virgül var.' },
    soguk_cay: { ad: 'Karıştırılmamış çay', t: '23.22’de götürülen çay soğumuş, şekerleri tabakta duruyor; Cemal çayını her zaman hemen karıştırırdı.' },
    sahne41: { ad: 'Sahne 41', t: 'Masadaki senaryo sayfası: yapımcı kapalı salonda yere yığılır, herkes onu ölü sanır; “rüzgâr sayfaları alıyor.”' },
    topuk_izi: { ad: 'Topuk izi', t: 'Güverte kapısından masaya doğru ince topuklu, ıslak ayak izleri.' },
    kupe: { ad: 'Tek küpe', t: 'Ece’nin sol kulağı boş; küpesinin eşi salonda kalmış olmalı.' },
    vasiyet: { ad: 'Vasiyet', t: 'Cemal dün avukatını aramış; yarın vasiyetini değiştirecekmiş.' },
    islak_ayakkabi: { ad: 'Islak ayakkabılar', t: 'Bora büfeden hiç çıkmadığını söylüyor ama ayakkabıları sırılsıklam.' },
    bora_kapi: { ad: '23.40’ta kapı', t: 'Bora saat 23.40’ta salonun kapısını çaldı, babasına seslendi; içeriden hiç ses gelmedi.' },
    ilk_cumle: { ad: 'Rıza Kaptan’ın sözü', t: '“Son vapur kimseyi beklemez” Nazlı’nın babası Rıza Kaptan’ın sözü ve onu anlatan romanın ilk cümlesi.' },
    zamanli: { ad: 'Planlanmış mesaj', t: 'Cemal’in telefonunda 23.50 mesajının ayrıntısı: “Planlandı: 23.31.”' },
    bergamot: { ad: 'Bergamot kokusu', t: 'Karanlıkta salonda Ece’nin çarptığı kişi bergamot kokuyordu.' },
    lavabo: { ad: 'Boş lavabo', t: 'Kemal Usta 23.30 sularında lavaboya girdi, içeride kimse yoktu; penceresi de on yıldır boyayla yapışık, açılmıyor.' },
    pecete: { ad: 'Peçete lifleri', t: 'Bronz ödülün kaidesinde beyaz kâğıt peçete lifleri; biri ödülü silmiş. Parmak izi yok.' },
    vakif: { ad: 'Rıza Erk Vakfı', t: 'Cemal cuma imzalayacağı yeni vasiyetle her şeyini Rıza Erk Vakfı’na bırakacaktı; mütevelli başkanı Nazlı Erk. Nazlı bunu bilmiyordu.' },
    cemal_mektup: { ad: 'Mühürlü mektup', t: 'Cemal’in sana bıraktığı, büyük harfli, noktalamasız mektup: “2003 KASIM RIZA KAPTANIN ÖLDÜĞÜ GECE O VAPURDA BEN DE VARDIM”.' },
    sozlesme_2004: { ad: '2004 sözleşmesi', t: 'Beyoğlu, 12 Mart 2004: Nazlı romanın bütün haklarını Cemal’e devrediyor; yayın tarihini yapımcı belirler. Tanık: Hayri Kaya.' },
    kalem_izi: { ad: 'Kalem izi', t: 'Hayri’nin seyir defterinde yırtılmış sayfanın alttaki sayfaya geçen izi: “23.29 güvertede şemsiyesiz bir kadın, sürgülü kapıya.”' },
    bilek_izi: { ad: 'Bilekteki morluk', t: 'Hayri’nin sağ bileğinde ince parmaklı bir elin morlukları. Biri onu tutmuş; ya çekmek ya bırakmak için.' },
    ses_kaydi: { ad: '112 kaydı', t: '23.40’ta Hayri’nin kendi telefonundan 112 aranmış. Bir kadın sesi: “Hasköy tersanesinde bir adam suya düştü; son vapurun kaptanı.”' },
    fehime_tanik: { ad: 'Fehime Teyze’nin gördüğü', t: 'Fehime Teyze uyumuyordu: 23.28’de senarist lavaboya değil, salonun arka kapısından yağmura, güverteye çıktı.' },
    eposta_2004: { ad: 'Eski adres', t: 'Seni vapura çağıran e-posta, 2004’te bir romanın yayınevine yollandığı adresten gelmiş: sonvapur2004.' },
    riza_defteri: { ad: 'Rıza Kaptan’ın defteri', t: 'Yolcuların hikâyelerini yazdığı defterin son sayfası, 2003 kasım: “Bu gece bir yapımcı vapuru kiraladı. Kızım iskelede bekliyor.”' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Telsiz Sustu', ...bolum1 },
    { ad: 'Ajandadan Bir Sayfa', ...bolum2 },
    { ad: 'Tek Suçlama', ...bolum3, cast: cast3 },
    { ad: 'Manşetteki Şüpheli', ...bolum4, cast: cast4 },
    { ad: 'Noktasız Mektup', ...bolum5, cast: cast5 },
    { ad: 'İskele Kahvesi', ...bolum6, cast: cast6 },
    { ad: 'Telefondaki Ses', ...bolum7, cast: cast7 },
    { ad: 'Kalem İzi', ...bolum8, cast: cast8 },
    { ad: 'Cenaze Vapuru', ...bolum9, cast: cast9 },
    { ad: 'Son Düdük', ...bolum10, cast: cast10 }
  ] }] };
