import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Duvar İnce, Kira Kalın · Bölüm 10 (sezon finali): "Masanın İki Ucu"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Pazartesi sabah onda Arabuluculuk Bürosu, oda 4. Arabulucu Gülten Hanım (yalnızca anlatıcı); Tolga ve genç avukatı; Leyla.
// Kartviziti aldıysan Tolga masada imzanı ister (e_imza). Kanıt oyunu: Tolga'nın izinsiz girdiğini ne gösterir? Doğruysa Tolga
// zarfı iç cebinden çıkarır; yanlışsa bir şans daha, o da kaçarsa ev gider (e_bavul). Sonra tutanak, şikâyet ya da af. Akşam
// merdivende Kaan, Saniye Teyze, Ece; gece balkonda Umut, Fincan'dan Ege, annenin telefonu. Son gece yalnızca açılmış kapılar.
// Mekânlar: resmi_daire, apartman, ev, kafe.
// Okunan önceki bayraklar: k1_ege_ortak, k1_gece_*, k2_kayit_*, k3_kira_*, k4_kaan_*, k4_hulya_*, k5_avukat_*, k5_nevzat_*,
//   k6_kaan_*, k6_anne_*, k7_ilan_*, k7_kaan_*, k8_onluk_*, k8_tolga_*, k9_izmir_*, k9_kaan_*, k9_teklif_*, noter_hastane,
//   nevzat_gel, saglik, delil_* ve ölçerler.
// Büyük kararlar: k10_imza_at / k10_imza_yirt (j1, yalnızca kartvizit varsa), k10_tolga_sikayet / k10_tolga_affet (j4),
//   k10_son_* (j9; yalnızca açılmış sonlar).
// Son kapıları (sonlar.js'in başındaki tablo) bu bölümün sahnelerinde konur (her kapı kararı bir gizli sayaç da artırır:
//   kp_*; yol testi son bölümü yalnızca ölçerlerle ayıkladığı için): kapi_kaan (j5k), kapi_yonetici (j5s),
//   kapi_onluk (j6), kapi_balkon (j7), kapi_firin (j8). e_bavul her zaman açık.
// Mini oyunlar: g10kanit Tolga'yı ne gösterir (kanıt) · g10sohbet Nevzat Bey yazıyor (sohbet).

export const cast = {};

const G = 'bahce';

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Nevzat Bey hastanede vekâletnameyi geri aldığını yazdı.'],
    ['Kaan’ın tanıklığı annesinin imzasıyla dosyada.', 'k9_kaan_tanik'],
    ['Kaan’ı tanıklıktan uzak tuttun.', 'k9_kaan_disari'],
    ['Gece yarısı Tolga’nın kartvizitini aldın. “Düşüneceğim” dedin.', 'k9_teklif_kart'],
    ['Gece yarısı Tolga’nın teklifini reddettin.', 'k9_teklif_ret'],
    ['Gece yarısı Tolga’nın teklifini kayda aldın.', 'k9_teklif_kayit']],
  gorevler: [
    { id: 'e10_masa', ad: 'Masanın iki ucu', alt: 'Bir masa, iki uç. Bu evin kimin evi olduğu bugün yazılacak.',
      adimlar: [{ id: 'kanit', ad: 'Tolga’yı göster' }, { id: 'tutanak', ad: 'Tutanağa karar ver' }, { id: 'nevzat', ad: 'Nevzat Bey’e yaz' },
        { id: 'gece', ad: 'Son geceye karar ver' }], gerek: 3,
      odul: { not: 'Bu evde kimin yanında durduysan, son gece o kapıda.' } }],
  nodes: {
    g10soguk: { set: 'resmi_daire', soguk: true, lines: [
      [N, 'Uzun bir masanın altında bir el, dizinin üstünde bir kartviziti çeviriyor. Altın kabartmalı harfler.'],
      [N, 'Masanın öbür ucunda bir başka el, bir dosyanın köşesini sıkıca tutuyor. Dosyanın üstünde kalın harflerle tek kelime var: “Tolga.”'],
      [N, 'Duvardaki saat on. Arabulucu boğazını temizliyor.']],
      next: 'j0_r' },

    j0_r: { set: 'resmi_daire', mood: G, bolum: 'Bölüm 10 · Masanın İki Ucu', on: ['tolga', 'ece', 'hulya', 'nevzat?nevzat_gel'], lines: [
      [N, 'Arabuluculuk Bürosu, dördüncü oda. Arabulucu Gülten Hanım masanın başında, gözlüğü burnunun ucunda. Pencereden Kadıköy’ün çatıları görünüyor.'],
      [N, 'Tolga ve genç avukatı bir uçta oturuyor. Tolga’nın takımı yeni, makosenleri parlak. Sakız çiğnemiyor; bugün çiğnemiyor.'],
      [N, 'Öbür uçta sen, Leyla, Ece ve Hülya Hanım. Saniye Teyze kapının yanında bir sandalyede, defteri dizlerinde. Umut onun yanında.'],
      [N, 'Kapı açılıyor. Şule, Nevzat Bey’i tekerlekli sandalyeyle içeri itiyor. Nevzat Bey yeğenine bakmıyor; masanın ortasına bakıyor.', 'nevzat_gel'],
      [N, 'Leyla dosyadan noter onaylı bir kâğıt çıkarıyor: vekâletin iptali. “Bu masada Tolga Bey’in amcası adına konuşma yetkisi yok” diyor.', 'noter_hastane'],
      [N, 'Leyla, Nevzat Bey’in mavi tükenmezle yazdığı notu masaya koyuyor. Gülten Hanım notu yüksek sesle okuyor: “Benim evim, benim kiracılarım.”', 'saglik']],
      next: 'j0' },

    j0: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya', 'nevzat?nevzat_gel'], lines: [
      ['tolga', 'Amcam hasta. Ne yazdığını bilmiyor. Bu evi yıllardır ben yönetiyorum. Konu basit: kiracılar sözleşmenin dördüncü maddesini ihlal etti.']],
      tepki: [{ satir: 0, secenekler: [{ t: '(Leyla’ya bak)', y: 0 }, { t: 'Yönetiyor mu?', y: 0, cevap: 'Yönetiyorum. Evet.' }] }],
      next: 'j0b' },

    j0b: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya'], lines: [
      [N, 'Tolga’nın avukatı bir dosya açıyor. İçinde fotoğraflar: kanepede Kaan, kapıda Kaan, Arka Oda’da sahnede Kaan.'],
      ['tolga', 'Kayıp bir çocuk bu evde haftalarca saklandı. Kiracılar biliyordu. Biz de tahliye istiyoruz, ihtarnamede yazdığı gibi.'],
      [N, 'Hülya Hanım ayağa kalkıyor. “Ben o çocuğun annesiyim” diyor. “Kayıp değil, yanımda. Oğlumun fotoğraflarını izniniz olmadan çektiniz.”'],
      [N, 'Leyla Hülya Hanım’ın koluna dokunup onu oturtuyor. Sana dönüyor, alçak sesle: “Çocuğu bana baştan anlatmadınız. Ama dün gece hazırlandım. Sorun yok.”', 'k5_avukat_gizle'],
      [N, 'Leyla bir kez başını sallıyor. Kaan’ı ilk günden biliyor; bu fotoğraflar onu şaşırtmıyor.', 'k5_avukat_dogru']],
      route: [['k9_teklif_kart', 'j1'], ['', 'g10kanit']] },

    j1: { set: 'resmi_daire', mood: 'gergin', on: ['tolga', 'ece'], soru: 'Tolga’nın kâğıdını imzalayacak mısın?', lines: [
      ['tolga', 'Bakın, uzatmayalım. Benim bir uzlaşma teklifim var. Kiracılardan biriyle zaten konuştuk. Değil mi?'],
      [N, 'Tolga’nın avukatı masaya bir kâğıt kaydırıyor. Ocak, şubat, mart bedava; sonra yirmi iki bin; yönetim, yüzde on beş. Altında senin adının yazılı olduğu bir boşluk.'],
      [N, 'Ece yavaşça sana dönüyor. Cebindeki kartviziti hatırlıyorsun. Ece de hatırlıyor; gece kapının önündeki kokuyu almıştı.'],
      ['ece', 'Sen... konuştun mu onunla?']],
      ipucu: 'Bir imza seni bu evde tutar ama yanındakileri kapının önüne koyar. Kâğıdı yırtarsan masada kendi dosyanla kalırsın.',
      choices: [
        { t: 'Altın kalemi al. İmzala.', to: 'ep_imza', set: 'k10_imza_at', guven: { ece: -3 },
          buyuk: 'Tolga’nın kâğıdını masada imzaladın. Ece ve Kaan gidecek.' },
        { t: 'Kartviziti cebinden çıkar, masada ikiye yırt.', to: 'g10kanit', set: 'k10_imza_yirt', guven: { ece: +1 },
          buyuk: 'Tolga’nın kartvizitini masada yırttın.' }] },

    // Mini oyun (kanıt): Tolga'nın izinsiz girdiğini ne gösterir?
    g10kanit: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya'], lines: [
      [N, 'Kartvizitin iki yarısı masanın ortasında duruyor. Tolga’nın yüzü bir an kızarıyor, sonra yine gülümsüyor.', 'k10_imza_yirt'],
      [N, 'Gülten Hanım gözlüğünü düzeltiyor. “Kiracılar daireye izinsiz girildiğini iddia ediyor” diyor. “Peki bunu ne gösteriyor? Bana tek bir şey verin.”'],
      [N, 'Leyla dosyayı sana doğru itiyor. Bütün o haftalar bu dosyada: kim, ne zaman, hangi anahtarla.']],
      ipucu: 'Leyla’nın üç sorusu: kim, ne zaman, hangi anahtarla. Tolga’yı o salonda, o saatte gösteren şeyi seç. Çocuğu değil.',
      oyun: { tur: 'kanit', kim: 'tolga', soru: 'Gülten Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'ilan', delil: 'ilan', sonuc: 'dogru', tepki: 'İlanın dördüncü fotoğrafı ekranda: annenin börek tepsisi, köşede kira zarfı. Gülten Hanım fotoğrafın saatine bakıyor: salı, on biri yirmi. Ev sahibi Tolga.' },
        { id: 'defter', delil: 'defter', sonuc: 'dogru', tepki: 'Saniye Teyze kapının yanından okuyor: “On biri beş, T. yukarı. On biri otuz sekiz, T. aşağı, kapıyı açık bıraktı.” Gülten Hanım saatleri not ediyor.' },
        { id: 'makosen', delil: 'makosen', sonuc: 'dogru', tepki: 'Banyodaki ıslak iz. Sivri burun, topukta bir çentik. Gülten Hanım masanın altına, Tolga’nın ayakkabısına bakıyor. Çentik orada.' },
        { id: 'tanik', delil: 'tanik', sonuc: 'dogru', tepki: 'Kaan’ın yazılı tanıklığı, Hülya Hanım’ın imzasıyla: kırmızı ipli anahtar, gümüş yüzük, “Kız uyuyor, hiçbir şey duymaz.” Tolga’nın eli yüzüğüne gidiyor.' },
        { id: 'kapusonlu', delil: 'kapusonlu', sonuc: 'yanlis', tepki: 'Gri kapüşonlu çocuğun fotoğrafı. Tolga’nın avukatı hemen atılıyor: “İşte. Kiracıların kendisi de gösteriyor. Evde bir yabancı vardı.”' },
        { id: 'pasa', ad: 'Paşa’nın fotoğrafı', t: 'Saniye Teyze’nin kedisi, bir patisi havada.', sonuc: 'komik', tepki: 'Saniye Teyze kapının yanından “O da tanık” diyor. Gülten Hanım gülmemek için dudağını ısırıyor.' }],
        sonucMetni: { dogru: 'Gülten Hanım kalemini bırakıyor. Tolga ilk kez cevap vermiyor.', yanlis: 'Tolga’nın avukatı gülümsüyor. Masa bir an onların tarafına kayıyor.', komik: 'Oda bir saniye gülüyor. Sonra yine susuyor.' } },
      choices: [
        { t: 'Tolga’yı gösterdin.', to: 'j2_r', sonuc: 'dogru', set: 'k10_suc_dogru', guven: { ece: +1, kaan: +1, umut: +1 }, adim: 'e10_masa.kanit' },
        { t: 'Masa Tolga’nın tarafına kaydı.', to: 'j2b', set: 'j_yanlis' }] },

    j2b: { set: 'resmi_daire', mood: 'gergin', on: ['tolga', 'ece', 'hulya'], soru: 'Bir şansın daha var. Ne yapacaksın?', lines: [
      ['tolga', 'Gördünüz mü? Bu evde bir çocuk saklandı. Benim bir şey yaptığıma dair tek bir şey yok. Tahliye istiyoruz.'],
      [N, 'Ece’nin elleri masanın altında titriyor. Hülya Hanım dudağını ısırıyor. Leyla dosyanın en önündeki sayfayı parmağıyla sana gösteriyor: salı sabahının saatleri.']],
      ipucu: 'Leyla’nın parmağı bir sayfanın üstünde. Bu masada çocuk değil, saatler konuşmalı.',
      choices: [
        { t: 'İlanın dördüncü fotoğrafını Gülten Hanım’ın önüne koy: “Salı, on biri yirmi.”', to: 'j2_r', set: 'k10_suc_dogru', guven: { ece: +1, kaan: +1, umut: +1 }, adim: 'e10_masa.kanit' },
        { t: 'Bir şey diyemiyorsun. Başını eğ.', to: 'ep_bavul', set: 'k10_suc_yok', guven: { ece: -1 } }] },

    j2_r: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'nevzat?nevzat_gel'], lines: [
      [N, 'Leyla telefonunu masaya koyuyor. “Bir kayıt daha var” diyor. Umut’un Duvar_5’i: zarfın yırtılma sesi, ıslık, kapı.', 'k2_kayit_sakla'],
      [N, 'Umut ayağa kalkıyor. “Kaydetmedim” diyor. “Ama duydum. Salı on biri yirmi, bir zarf yırtıldı, biri ıslık çaldı. Duvar incedir.”', 'k2_kayit_sil'],
      [N, 'Leyla bir kayıt daha açıyor. Merdivende Tolga’nın sesi: “Ben her şeyi çekerim. Anahtar bende.”', 'k8_tolga_kayit'],
      [N, 'Leyla son kaydı açıyor. Gece yarısı, zincirli kapı: “Ece ve kardeşi gider. Yüzde on beş senin.” Tolga’nın avukatı müvekkiline bakıyor.', 'k9_teklif_kayit']],
      next: 'j2' },

    j2: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'nevzat?nevzat_gel'], lines: [
      [N, 'Tolga uzun süre susuyor. Sonra elini ceketinin iç cebine sokuyor ve masaya beyaz bir zarf koyuyor. Üstünde senin el yazın: “Kira, Ekim.”'],
      ['tolga', 'Güvende dursun diye aldım. Kayboluyordu evde. Ben de... bir borç ödedim. Geri koyacaktım.'],
      [N, 'Sonra öbür cebinden kırmızı ipli bir anahtar çıkarıp amcasının önüne bırakıyor. Nevzat Bey anahtara bakıyor, yeğenine bakmıyor.', 'nevzat_gel'],
      [N, 'Sonra öbür cebinden kırmızı ipli bir anahtar çıkarıp masanın ortasına bırakıyor. Leyla anahtarın fotoğrafını çekip Şule’ye yolluyor.', '!nevzat_gel']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Güvende mi?!', y: 0, cevap: 'Güvende. Evet.' }, { t: '(zarfa bak)', y: 0 }] }],
      next: 'j3' },

    j3: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece'], soru: 'Tutanağa ne eklensin?', lines: [
      [N, 'Gülten Hanım tutanağı yazıyor. Kira yasal artış kadar: on dokuz bin iki yüz. İhtarname geri çekilir. İlan kaldırılır. Vekâlet biter. Zarf bir haftada eksiksiz iade edilir.'],
      [N, 'Ek protokolde imzan vardı. Leyla onu da masaya koyuyor: “Bu imza bir zam içindi, yasal sınırın üstünde. Geçersiz.”', 'k3_kira_imza'],
      [N, 'Gülten Hanım sana dönüyor. “Kiracılar tutanağa bir madde eklemek isterse, şimdi” diyor.']],
      ipucu: 'Tutanağa yazılan madde bu evde yıllarca kalır. Kimin için yazdığını seç.',
      choices: [
        { t: '“Tolga Bey herkesten yazılı özür dilesin.”', to: 'j4', set: 'madde_ozur', guven: { ece: +1 } },
        { t: '“Bütün anahtarlar yalnızca Nevzat Bey’de kalsın.”', to: 'j4', set: 'madde_anahtar', guven: { nevzat: +1 } },
        { t: '“Balkondaki sardunyalar kaldırılamaz.”', to: 'j4', set: 'madde_sardunya', guven: { nevzat: +1 } }] },

    j4: { set: 'resmi_daire', mood: G, on: ['tolga', 'ece', 'hulya'], soru: 'Tolga’yı şikâyet edecek misin?', adim: 'e10_masa.tutanak', lines: [
      [N, 'Madde ekleniyor. Tolga imzalıyor; altın kalem bu sefer onun elinde ağır duruyor.'],
      [N, 'Leyla kalemini bırakıp sana dönüyor. “Arabuluculuk kirayı çözer” diyor. “Ama izinsiz giriş bir suç. Şikâyet ederseniz savcılık bakar.”'],
      [N, 'Tolga ilk kez sakızsız, parfümsüz, bir köşeye sıkışmış biri gibi görünüyor. Nevzat Bey’in yeğeni. Melahat Hanım’ın tabutunu taşımak isteyen çocuk.'],
      ['ece', 'Benim kapımın koluna dokundu. Ben uyurken. Bunu unutmayacağım.'],
      ['hulya', 'Oğlumun fotoğraflarını çekti. Ama bir de Nevzat Bey var. O adam bu çocuğun amcası.']],
      ipucu: 'Şikâyet Tolga’yı hesaba çeker ama bir aileyi mahkemeye taşır. Affetmek Nevzat Bey’i korur, ama Tolga’nın yaptığı yanına kalabilir.',
      choices: [
        { t: '“Şikâyetçiyim. Konut dokunulmazlığı. Savcılık baksın.”', to: 'j5_r', set: 'k10_tolga_sikayet', guven: { ece: +1 },
          buyuk: 'Tolga’dan şikâyetçi oldun. Yaptığı yanına kalmayacak.' },
        { t: '“Şikâyet etmeyeceğim. Nevzat Bey’in hatırına. Ama bir daha bu binaya gelmesin.”', to: 'j5_r', set: 'k10_tolga_affet', guven: { nevzat: +1 },
          buyuk: 'Nevzat Bey’in hatırına Tolga’yı şikâyet etmedin.' }] },

    j5_r: { set: 'apartman', mood: G, on: ['ece', 'kaan', 'hulya', 'saniye'], lines: [
      [N, 'Leyla dilekçeyi akşam veriyor. Tolga’nın avukatı çantasını toplarken Tolga’ya bakmıyor bile.', 'k10_tolga_sikayet'],
      [N, 'Tolga çıkarken kapıda duraksıyor. “Teşekkür ederim” diyor, amcasına değil sana. Sonra gidiyor; makosenleri bu sefer ses çıkarmıyor.', 'k10_tolga_affet']],
      next: 'j5' },

    j5: { set: 'apartman', mood: G, on: ['ece', 'kaan', 'hulya', 'saniye'], lines: [
      [N, 'Öğleden sonra Lale Apartmanı’nın merdiveni insan dolu. Saniye Teyze ikinci kat sahanlığında çay dağıtıyor. Paşa basamakları teftiş ediyor.'],
      [N, 'Kaan basamakta oturuyor, elinde Arka Oda’nın gitaristinden ödünç bir kahon. Hülya Hanım telefonu kapatıp oğlunun yanına oturuyor.'],
      ['hulya', 'Baban dershane parasını geri almış, kendisi gidip. Bir şey daha söyledi: “Dönmek isterse dönsün. İstemezse...” Cümleyi bitiremedi.'],
      ['kaan', 'Leman Hoca martta sınav var diyor. Müzik lisesi. Burada. İstanbul’da.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Gir o sınava!', y: 1, cevap: 'Giriyorum. Herhalde. Bakalım.' }, { t: '(gülümse)', y: 0 }] }],
      route: [['k6_kaan_inan', 'j5k'], ['', 'j5kx']] },

    j5k: { set: 'apartman', mood: G, on: ['kaan', 'hulya'], soru: 'Kaan sana soruyor: “Kalayım mı?”', lines: [
      [N, 'Kaan sana bakıyor. O gece balkonda sana sorduğu soruyu hatırlıyor; sen de hatırlıyorsun.'],
      ['kaan', 'Sen bana o gece inandın. Herkes bakarken. Şimdi bir daha sor bana: kalayım mı?']],
      ipucu: 'Kaan’ın kalması onun kendi hayatının başlangıcı olabilir. Ama bir annenin de kendi kapısı var.',
      choices: [
        { t: '“Kal. Sınava buradan gir. Çatı senin prova odan olsun.”', to: 'j5s0', if: 'kaan>=4', set: ['kaan_kal', 'kapi_kaan'], guven: { kaan: +1, kp_kaan: +1 } },
        { t: '“Kal. Ama annenle konuş, onun kararı da olsun.”', to: 'j5s0', set: 'kaan_konus', guven: { kaan: +1 } },
        { t: '“Annenle dön. Sınava Bursa’dan hazırlan, martta gel.”', to: 'j5s0', set: 'kaan_don' }] },

    j5kx: { set: 'apartman', mood: G, on: ['kaan', 'hulya'], soru: 'Kaan’a ne diyeceksin?', lines: [
      [N, 'Kaan sana bakmıyor. O gece balkonda ona “Bilmiyorum” dediğini o da unutmamış, sen de.'],
      ['kaan', 'Annem dön diyor. Ben de bilmiyorum. Sana sormuyorum bu sefer. Ama sen ne dersin?']],
      ipucu: 'Kaan sana bir kez inanmanı istemişti. Şimdi en azından ona bir yol gösterebilirsin.',
      choices: [
        { t: '“Kal. Ama annenle konuş, onun kararı da olsun.”', to: 'j5s0', set: 'kaan_konus', guven: { kaan: +1 } },
        { t: '“Annenle dön. Sınava Bursa’dan hazırlan, martta gel.”', to: 'j5s0', set: 'kaan_don' }] },

    j5s0: { set: 'apartman', mood: G, on: ['kaan', 'saniye'], lines: [
      [N, 'Kaan kahonu dizlerinin arasına alıp bir ritim tutuyor. Otuz dokuzuncu vuruşta bilerek ıskalıyor. Herkes gülüyor.', 'kaan_kal'],
      [N, 'Kaan annesine dönüyor. Hülya Hanım bir süre susuyor, sonra “Konuşuruz” diyor. Kaan’ın yüzü aydınlanıyor.', 'kaan_konus'],
      [N, 'Kaan başını sallıyor. “Martta gelirim” diyor. Kahonun üstüne parmağıyla bir tarih yazıyor.', 'kaan_don']],
      route: [['k8_tolga_yuzles', 'j5s'], ['k7_ilan_yayinla', 'j5s'], ['', 'g10sohbet']] },

    j5s: { set: 'apartman', mood: G, on: ['saniye'], soru: 'Saniye Teyze’ye ne diyeceksin?', lines: [
      [N, 'Saniye Teyze çay tepsisini bırakıp merdivenin ortasına geçiyor. Defterini havaya kaldırıyor.'],
      ['saniye', 'Bu apartmanın bir yöneticisi yok kırk yıldır. Ben vardım, yazıyordum. Ama yazmak yönetmek değilmiş. Bugün öğrendim.'],
      ['saniye', 'Pazar sabahı toplantı yapacağız. Hepiniz geleceksiniz. Bir de yönetici seçeceğiz. Ben aday değilim. Sen aday mısın?']],
      ipucu: 'Bu merdivende herkes bir arada. Bir apartman bazen bir aileye dönüşür.',
      choices: [
        { t: '“Adayım. Defteri bana verin.”', to: 'g10sohbet', set: ['yonetici_aday', 'kapi_yonetici'], guven: { nevzat: +1, kp_yonetici: +1 } },
        { t: '“Siz devam edin, Saniye Teyze. Ben yazarım yanınızda.”', to: 'g10sohbet', set: 'yonetici_yardim' }] },

    // Mini oyun (sohbet): Nevzat Bey Şule'nin arabasından yazıyor.
    g10sohbet: { set: 'apartman', mood: G, lines: [
      [N, 'Telefonun titriyor; Nevzat Bey yazıyor. Şule’nin arabasında hastaneye dönüyor, harfleri yine tek tek seçilmiş.']],
      ipucu: 'Nevzat Bey bir ev sahibi gibi değil, bir dede gibi yazıyor. Ona bu evin hâlâ onun olduğunu hissettir.',
      oyun: { tur: 'sohbet', kim: 'nevzat', soru: 'Nevzat Bey yazıyor.', akis: [
        ['nevzat', 'evladim'],
        ['nevzat', 'anahtar bende artik. kirmizi ipli. melahat secmisti'],
        { secenek: [
          { t: 'Sizde güvende, Nevzat Bey.', y: 1, cevap: [['nevzat', 'guvende. cebimde. gece yastigin altinda']] },
          { t: 'Tolga’yla konuşacak mısınız?', y: 0, cevap: [['nevzat', 'konusacagim. sonra. once kalbim']] }] },
        ['nevzat', 'melahat aksamustu sulardi. bugun aksamustu'],
        { secenek: [
          { t: 'Şimdi suluyorum. Fotoğrafını atarım.', y: 1, cevap: [['nevzat', 'at. bulanik olsun, olsun']] },
          { t: 'Ece sular bugün.', y: 0, cevap: [['nevzat', 'ece de sulasin. hepiniz sulayin']] }] }],
        sonucMetni: { iyi: 'Nevzat Bey bulanık bir fotoğraf yolluyor: hastane odasının penceresinde, Şule’nin getirdiği tek bir sardunya.', orta: 'Nevzat Bey “tamam” yazıyor. Sonuna bir nokta koymuş.', kotu: 'Nevzat Bey bir süre yazmıyor.' } },
      choices: [
        { t: 'Nevzat Bey’i yalnız bırakmadın.', to: 'j6pre', sonuc: 'iyi', set: 'g10_nevzat_iyi', guven: { nevzat: +1 }, adim: 'e10_masa.nevzat' },
        { t: 'Nevzat Bey’le kısa yazıştın.', to: 'j6pre', set: 'g10_nevzat_kisa', adim: 'e10_masa.nevzat' }] },

    j6pre: { set: 'ev', mood: 'gece', on: ['ece'], lines: [
      [N, 'Akşamüstü balkonda sardunyaları suluyorsun, Melahat Hanım’ın saatinde. Ece mutfakta, önünde iki kâğıt.']],
      route: [['k8_onluk_gercek', 'j6'], ['', 'j6x']] },

    j6: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece soruyor: “Hangisi?”', lines: [
      [N, 'Bir kâğıt dekanlıktan, Selim’in getirdiği kayıt formu. Öbürü Cemal Abi’nin el yazısıyla bir not: “Sabah vardiyası şefi. Sen.”'],
      ['ece', 'Annem dün gece telefonda “Hangisini istersen” dedi. Hayatımda ilk kez. Ne yapacağımı bilmiyorum şimdi. Seçmeyi bilmiyorum.'],
      [N, 'Ece’nin elleri masanın üstünde. Titremiyor.']],
      ipucu: 'Ece annesine gerçeği söyledi. Şimdi önünde iki kapı var ve ikisi de onun.',
      choices: [
        { t: '“Fakülteye dön. Bu sefer kendin için.”', to: 'j7pre', if: 'ece>=4', set: ['ece_fakulte', 'kapi_onluk'], guven: { ece: +1, kp_onluk: +1 } },
        { t: '“Fırında kal. Şef ol. Hamur yalan söylemez.”', to: 'j7pre', set: 'ece_firin', guven: { ece: +1 } },
        { t: '“Bilmiyorum, Ece. Ama hangisini seçersen pazar kahvaltısı ortak.”', to: 'j7pre', set: 'ece_bekle', guven: { ece: +1 } }] },

    j6x: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece’ye ne diyeceksin?', lines: [
      [N, 'Kâğıtlardan biri Cemal Abi’nin el yazısıyla bir not: “Sabah vardiyası şefi. Sen.” Öbürü boş; Ece annesine yazmaya çalıştığı bir mektubun başı.'],
      ['ece', 'Annem hâlâ önlüklü kızını biliyor. Bir gün daha dedik, bir gün daha oldu. Söyleyemedim. Ama bu kâğıdı imzalayacağım.']],
      ipucu: 'Ece’nin bir yalanı hâlâ duruyor. Ona fırında da olsa bir kapı açabilirsin.',
      choices: [
        { t: '“İmzala. Şef ol. Annene de yaz, bu akşam.”', to: 'j7pre', set: 'ece_firin', guven: { ece: +1 } },
        { t: '“Önce annene yaz. Sonra imzala.”', to: 'j7pre', set: 'ece_mektup' }] },

    j7pre: { set: 'ev', mood: 'gece', on: ['umut'], lines: [
      [N, 'Ece bir kâğıdı katlayıp cebine koyuyor, öbürünü buzdolabına, listesinin yanına yapıştırıyor.'],
      [N, 'Balkonda bir karış ötede Umut. İki çay bardağı var elinde; biri senin için.']],
      next: 'j7' },

    j7: { set: 'ev', mood: 'gece', on: ['umut'], soru: 'Umut’a ne diyeceksin?', lines: [
      ['umut', 'Bugün masada konuştum. Hayatımda ilk kez bir odada, kulaklıksız, bu kadar insanın önünde.'],
      ['umut', 'Sesim titredi. Kaydetseydim keserdim. Ama kaydetmedim. Bırakıyorum, titremiş kalsın.'],
      [N, 'Bardağı bir karışın üstünden uzatıyor. Kulaklığı boynunda değil; içeride, masada kalmış.']],
      ipucu: 'Umut haftalardır duvarın öbür yanında. Bu gece o bir karış ya kapanır ya da öyle kalır.',
      choices: [
        { t: 'Bardağı al, bırakma: “Kal. Bu balkonda. Her gece.”', to: 'j8pre', if: 'umut>=4', set: ['umut_kal', 'kapi_balkon'], guven: { umut: +1, kp_balkon: +1 } },
        { t: 'Bardağı al: “Teşekkür ederim, Umut. Her şey için.”', to: 'j8pre', set: 'umut_tesekkur2', guven: { umut: +1 } }] },

    j8pre: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Umut bardağını seninkine tokuşturuyor. İnce belli bardaklardan küçük bir ses çıkıyor; duvardan geçecek kadar.', 'umut_kal'],
      [N, 'Umut başını sallıyor, çayını içiyor. Bir süre aynı sokağa bakıyorsunuz, iki ayrı balkondan.', 'umut_tesekkur2'],
      [N, 'Telefonun titriyor. Ege’den bir fotoğraf: jürinin önünde, paftaların yanında. Altında: “Geçtik!!!”']],
      route: [['k1_ege_ortak', 'j8'], ['', 'j9pre']] },

    j8: { set: 'kafe', mood: 'gece', on: ['ege'], soru: 'Ege’ye ne diyeceksin?', lines: [
      [N, 'Fincan kapanmak üzere. Ege tezgâhın arkasında, önlüğü doğru bağlanmış, elinde jürinin değerlendirme kâğıdı.'],
      ['ege', 'Nuran Hoca gözlüğünü hiç takmadı. Bir kere bile. Lale Apartmanı’nın sesini dinledi, sonra “Bu bina sizin” dedi.'],
      ['ege', 'Bir fikrim var. Cemal Abi’nin yanındaki dükkân boşalıyor. Ece hamur, sen kahve, ben duvara çizim. Fırın ve Fincan. Saçma mı?']],
      ipucu: 'Ege’yle bir proje bitirdin. Şimdi ikinci bir proje öneriyor ve bu sefer bir dükkân.',
      choices: [
        { t: '“Saçma değil. Yarın Cemal Abi’ye gidiyoruz.”', to: 'j9pre', if: 'ege>=4', set: ['ege_dukkan', 'kapi_firin'], guven: { ege: +1, kp_firin: +1 } },
        { t: '“Önce bir kahve yap bana. Kalpli. Sonra konuşuruz.”', to: 'j9pre', set: 'ege_kahve', guven: { ege: +1 } }] },

    j9pre: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Ege tezgâha bir avuç kahve çekirdeği döküp kalp şekli yapıyor. Gerçekten kalp.', 'ege_dukkan'],
      [N, 'Ege bir kahve yapıyor. Köpükte bir kalp. Kendisi bile şaşırıyor.', 'ege_kahve'],
      [N, 'Gece yarısına doğru annen görüntülü arıyor. Mutfağı, sardunyaları, buzdolabındaki listeyi göstermeni istiyor.'],
      [N, 'Annen Burak’ın bankasından gelen teklifi soruyor; cevap bu akşama kadar bekleniyordu.', 'k9_izmir_evet'],
      [N, 'Annen “Odan mavi” diyor yine, ama bu sefer bir soru gibi değil. Bir hatırlatma gibi.', 'k9_izmir_hayir'],
      [N, 'Annen kayıp ilanını, kuzen yalanını hatırlatıyor. “Bir daha bana yalan söyleme” diyor. Sonra “Sardunyalar güzel” diyor.', 'k6_anne_yalan'],
      [N, 'Kapattıktan sonra salonda yalnız kalıyorsun. Telefonunda okunmamış mesajlar birikmiş. Bu ev bu gece senin kararını bekliyor.']],
      next: 'j9' },

    j9: { set: 'ev', mood: 'gece', on: [], soru: 'Bu gece nereye gideceksin?', adim: 'e10_masa.gece', lines: [
      [N, 'Umut’tan: “Balkonda tahta hazır. İki bardak.”', 'kapi_balkon'],
      [N, 'Ege’den: “Cemal Abi yarın sabah altıda bekliyor. Ece de geliyor.”', 'kapi_firin'],
      [N, 'Saniye Teyze’den, kapının altından bir kâğıt: “Pazar sabahı onda toplantı. Aday sensin.”', 'kapi_yonetici'],
      [N, 'Ece’den, yan odadan: “Formu doldurdum. Yarın dekanlığa benimle gelir misin?”', 'kapi_onluk'],
      [N, 'Kaan’dan: “Leman Hoca yarın ilk dersi verecek. Çatıda. Gelir misin?”', 'kapi_kaan'],
      [N, 'Valizin kapının yanında duruyor. İçinde hâlâ ilk günkü kutulardan biri var.']],
      ipucu: 'Bu gece yalnızca açtığın kapılar arasından seçebilirsin.',
      choices: [
        { t: 'Balkona çık. Tahtanın üstüne otur.', to: 'ep_balkon', if: 'kapi_balkon', set: 'k10_son_balkon', buyuk: 'Son gece balkonda Umut’un yanına oturdun.' },
        { t: 'Alarmı beşe kur: “Altıda fırındayım.”', to: 'ep_firin', if: 'kapi_firin', set: 'k10_son_firin', buyuk: 'Ege ve Ece’yle Fırın ve Fincan’ı kurmaya karar verdin.' },
        { t: 'Kâğıdın altına yaz: “Pazar onda merdivendeyim.”', to: 'ep_yonetici', if: 'kapi_yonetici', set: 'k10_son_yonetici', buyuk: 'Lale Apartmanı’nın yöneticiliğine aday oldun.' },
        { t: 'Ece’nin kapısını tıklat: “Gelirim. Sabah dokuzda.”', to: 'ep_onluk', if: 'kapi_onluk', set: 'k10_son_onluk', buyuk: 'Ece’yle dekanlığa gitmeye karar verdin.' },
        { t: 'Kaan’a yaz: “Gelirim. Çatı anahtarı bende.”', to: 'ep_kaan', if: 'kapi_kaan', set: 'k10_son_kaan', buyuk: 'Kaan’ın ilk dersine çatıya çıktın.' },
        { t: 'Valizin fermuarını çek.', to: 'ep_bavul', set: 'k10_son_bavul', buyuk: 'Lale Apartmanı’ndan ayrılmaya karar verdin.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_balkon: { set: 'ev', mood: 'gece', on: ['umut'], lines: [
      [N, 'Balkonda tahta, tahtanın üstünde iki bardak.'],
      [N, 'İlk gece dörtte duvara üç kez vurmuştun. Bir dakikada gelmişti.', 'k1_gece_umut'],
      [N, 'Duvar_1’i saklamasını istemiştin. Duvar senin tanığın olmuştu.', 'k2_kayit_sakla'],
      [N, 'Duvar_1’i sildirmiştin. Bir daha kimsenin evini dinlemedi.', 'k2_kayit_sil'],
      [N, 'Merdivende Tolga’yı kayda almıştın; o kayıt masada Leyla’nın telefonundan çaldı.', 'k8_tolga_kayit'],
      [N, 'Masada Tolga’dan şikâyetçi olmuştun.', 'k10_tolga_sikayet'],
      [N, 'Masada Nevzat Bey’in hatırına Tolga’yı affetmiştin.', 'k10_tolga_affet']],
      next: 'e_balkon' },

    ep_firin: { set: 'kafe', mood: 'safak', on: ['ege', 'ece'], lines: [
      [N, 'Sabah altı. Cemal Abi’nin yanındaki dükkânın kepengi yarıya kadar kalkık.'],
      [N, 'İlk hafta Ege’ye “Ortağız” demiştin. Kayıtları sen saklamıştın.', 'k1_ege_ortak'],
      [N, 'İlanı mahalle grubuna attığın gün bütün Yeldeğirmeni Ege’nin ekran görüntülerini görmüştü.', 'k7_ilan_yayinla'],
      [N, 'İlanı sessizce saklamıştın; Ege her şeyi bir klasöre koymuştu.', 'k7_ilan_sakla'],
      [N, 'Masada Tolga’nın kartvizitini yırtmıştın; Ege o yarım kâğıdı bir çerçeveye koymuş.', 'k10_imza_yirt'],
      [N, 'İzmir’deki işi geri çevirmiştin.', 'k9_izmir_hayir'],
      [N, 'İzmir’deki işin mülakatına girmiştin. Bu sabah bankaya bir mail yazıyorsun: “Teşekkürler, ama hayır.”', 'k9_izmir_evet']],
      next: 'e_firin' },

    ep_yonetici: { set: 'apartman', on: ['saniye'], lines: [
      [N, 'Pazar sabahı onda merdiven dolu.'],
      [N, 'Merdivende Tolga’yla herkesin önünde yüzleşmiştin. Saniye Teyze defteri o gün okumuştu.', 'k8_tolga_yuzles'],
      [N, 'İlanı mahalle grubuna atmıştın. Saniye Teyze’nin ilk yorumu “Tolga, utan” olmuştu.', 'k7_ilan_yayinla'],
      [N, 'Nevzat Bey’e kırmızı ipin boş olduğunu söylemiştin.', 'k5_nevzat_anlat'],
      [N, 'Kırmızı ipin fotoğrafını sessizce saklamıştın; masada Gülten Hanım’ın önüne o fotoğraf da konmuştu.', 'k5_nevzat_sakla'],
      [N, 'Tutanağa sardunyaların kaldırılamayacağını yazdırmıştın.', 'madde_sardunya'],
      [N, 'Masada Tolga’dan şikâyetçi olmuştun.', 'k10_tolga_sikayet'],
      [N, 'Masada Tolga’yı affetmiştin.', 'k10_tolga_affet']],
      next: 'e_yonetici' },

    ep_onluk: { set: 'hastane', on: ['ece'], lines: [
      [N, 'Sabah dokuzda dekanlığın kapısındasınız.'],
      [N, 'Ece’nin telefonundaki çocuğu sorduğun gün kapısını kilitlemişti.', 'k2_ece_zorla'],
      [N, 'İlk haftalarda Ece’ye zaman vermiştin. Sırrını kendisi anlatmıştı.', 'k2_ece_birak'],
      [N, 'Hastane bahçesinde annesine gerçeği bugün söylemesini istemiştin.', 'k8_onluk_gercek'],
      [N, 'Kaan’ı evde saklamaya karar verdiğin gece Ece’nin sırrını da paylaşmıştın.', 'k4_kaan_sakla'],
      [N, 'Kaan’a bir hafta vermiştin; Ece kırılmıştı ama bir hafta dolmadan annesi gelmişti.', 'k4_kaan_aile'],
      [N, 'Tolga’nın kâğıdını masada yırtmıştın.', 'k10_imza_yirt']],
      next: 'e_onluk' },

    ep_kaan: { set: 'apartman', on: ['kaan'], lines: [
      [N, 'Çatı kapısı açık. İçeride bir kahon, iki sandalye, bir de Leman Hoca.'],
      [N, 'Çatıda ateşler içindeyken kapıyı itip içeri girmiştin.', 'k3_cati_gir'],
      [N, 'Çatının kapısına ilaç ve su bırakmıştın; kapıdan bir teşekkür gelmişti.', 'k3_cati_sus'],
      [N, 'Zarf kaybolduğu gece ona inandığını söylemiştin.', 'k6_kaan_inan'],
      [N, 'Karaköy vapurundan onu eve getirmiştin.', 'k7_kaan_eve'],
      [N, 'Karaköy vapurunda onu bırakmıştın; kendi ayağıyla dönmüştü.', 'k7_kaan_birak'],
      [N, 'Tanıklığını yazıya geçirmişti, annesinin imzasıyla.', 'k9_kaan_tanik'],
      [N, 'Onu tanıklıktan uzak tutmuştun.', 'k9_kaan_disari']],
      next: 'e_kaan' },

    ep_bavul: { set: 'apartman', mood: 'yagmur', on: ['ece'], lines: [
      [N, 'Kırk iki basamak, bu sefer aşağı.'],
      [N, 'Masada Tolga’yı gösteremedin. Tahliye kararı yazıldı.', 'k10_suc_yok'],
      [N, 'İzmir’deki işin mülakatına girmiştin. Pazartesi akşamı “evet” yazdın.', 'k9_izmir_evet'],
      [N, 'Annene Kaan’ı olduğu gibi anlatmıştın.', 'k6_anne_dogru'],
      [N, 'Annene kuzen yalanını söylemiştin.', 'k6_anne_yalan'],
      [N, 'Hülya Hanım’a gizlice yazmıştın; Ece bunu sonradan öğrenmişti.', 'k4_hulya_yaz'],
      [N, 'İlk hafta Ege’nin teklifini geri çevirmiştin.', 'k1_ege_ret'],
      [N, 'Kaan’a inanamamıştın.', 'k6_kaan_suphe']],
      next: 'e_bavul' },

    ep_imza: { set: 'resmi_daire', mood: 'gergin', on: ['tolga'], lines: [
      [N, 'Altın kalem ağır.'],
      [N, 'Gece yarısı kapının önünde kartvizitini almıştın.', 'k9_teklif_kart'],
      [N, 'İlk ay Tolga’nın ek protokolünü de imzalamıştın.', 'k3_kira_imza'],
      [N, 'Kaan’a bir zamanlar inanmıştın. Şimdi kapıda sana bakıyor.', 'k6_kaan_inan'],
      [N, 'Kaan’ı evde saklamıştın. Şimdi onu kapının önüne koyan imza senin.', 'k4_kaan_sakla'],
      [N, 'Leyla’dan Kaan’ı saklamıştın; şimdi Leyla dosyasını kapatıp çıkıyor.', 'k5_avukat_gizle'],
      [N, 'Ece’nin yüzüne bakmıyorsun.']],
      next: 'e_imza' },

    ...sonlar
  }
};
