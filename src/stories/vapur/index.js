import { bolum1 } from './bolum1.js';
import { bolum2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { sonlar } from './sonlar.js';

// Son Vapur · cinayet çözme dizisi, 1. sezon (3 bölüm).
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
//   Sevim ve Bora (vasiyet), Kaptan Hayri (telsiz yalanı, salonu parayla açması).
//
// Bölüm 1 · Fırtına: Karaköy, binme, büfe, kapı, fırtına, 23.50 mesajı, ceset, ilk sorgular, karanlık; Ece kaybolur.
// Bölüm 2 · Yalanlar: Ece sandalda, Nazlı’nın tuzağı (ajanda sayfası), ikinci sorgular, telefon oyuncunun cebinden çıkar.
// Bölüm 3 · Kadıköy İskelesi: son kontroller, iskele, komiser, suçlama ve sonlar.
//
// YENİ MEKÂNLAR (şimdilik en yakın mekân kullanılıyor; ayrıntı bölüm dosyalarının başında):
//   vapur_salon (yolcu salonu ve büfe; şimdilik 'gazino'), vapur_guverte (açık güverte, fırtına; şimdilik 'iskele'),
//   vapur_kapali_salon (eski birinci mevki salonu, cinayet yeri; şimdilik 'oda'), vapur_murettebat (mürettebat odası;
//   şimdilik 'oda'), vapur_makine (makine dairesi; şimdilik 'mahzen'), kadikoy_iskele (şimdilik 'iskele' ve 'sokak').
export default { id: 'vapur', ad: 'Son Vapur', tur: 'Cinayet', sure: 'sezonluk dizi · 3 bölüm', renk: '#7aa6e0', set: 'iskele',
  ozet: 'Kasım gecesi, son vapur fırtınada denizin ortasında duruyor; kapalı salonda bir yapımcı ölü, telsiz bozuk ve katil hâlâ gemide.',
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
  guven: { metin: 2, ece: 2, nazli: 2 },
  iliskiler: { metin: { ad: 'Metin' } },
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
    lavabo: { ad: 'Boş lavabo', t: 'Kemal Usta 23.30 sularında lavaboya girdi, içeride kimse yoktu; penceresi de on yıldır boyayla yapışık, açılmıyor.' }
  },
  sonlar,
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Fırtına', ...bolum1 },
    { ad: 'Yalanlar', ...bolum2 },
    { ad: 'Kadıköy İskelesi', ...bolum3, cast: cast3 }
  ] }] };
