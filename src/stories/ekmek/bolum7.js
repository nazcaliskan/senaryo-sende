import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 7: "Kadraj Dışı"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: hastane/safak, hastane/gece (koridor), vapur_guverte/safak, kafe (Moda'da çay ocağı), sariyer_barinak/gergin, sokak.
// KARAKTERLER: hamdi, gamze, mujgan (mesajla), berk, tuna, anne, doruk (mesajla).
// Okunan önceki bayraklar: k6_gece_gamze / _doruk, k6_canli_dogru / _kurgu / _doruk, k4_berk_dinle / _ifsa, k3_ucu_eve / _belediye,
//   k5_sozlesme_imza, k4_mujgan_sakla / _soyle, irem_sor.
// Büyük kararlar: k7_berk_affet / k7_berk_ifsa (h4), k7_ucu_sahiplen / k7_ucu_mahalle (h6).
// Deliller: ham (h3, her yolda), dm (k7_berk_affet).
// Sonraki bölümlerin okuduğu küçük bayraklar: anahtar_al, mujgan_kapat / mujgan_dur.

export const cast = {};

export const bolum7 = {
  start: 'h0',
  gorevler: [
    { id: 'e7_kadraj', ad: 'Kadraj dışı', alt: 'O sabah iskelede kimsenin görmediği bir telefon vardı. Bugün o telefonun bütün kaydını göreceksin.',
      adimlar: [{ id: 'anahtar', ad: 'Hamdi Usta’nın isteğini dinle' }, { id: 'sira', ad: 'Berk’in gecesini sırala' }, { id: 'ucu', ad: 'Ucu’yu bakımevinden çıkar' }],
      gerek: 2,
      odul: { guven: { gamze: +1 }, not: 'Gamze sana fırının ikinci anahtarını gösterdi.' } }],
  onceki: [
    ['Canlı yayında doğruyu söyledin. Tuna koridora çıktı.', 'k6_canli_dogru'],
    ['Canlı yayında “kurgu” dedin. Doruk sana bakmadı.', 'k6_canli_kurgu'],
    ['Mikrofonu Doruk’a verdin. Stüdyo onu alkışladı.', 'k6_canli_doruk'],
    ['Vapurdan atlayıp Gamze’ye koştun. Hamdi Usta fırında bayılmıştı.', 'k6_gece_gamze'],
    ['Vapurda Doruk’u dinledin. Hastaneye sabah vardın.', 'k6_gece_doruk']],
  nodes: {
    h0: { set: 'hastane', mood: 'gece', soguk: true, on: ['hamdi'], lines: [
      [N, 'Acilin perdeli bölmesinde bir yatak. Yatakta yatan adam serumun iğnesine değil, kapıya bakıyor.'],
      ['hamdi', 'Fırını kim açacak? Saat dörtte hamur kabarmış olur.'],
      [N, 'Avucunda bir anahtar var. Kırk beş yıllık, iki tur dönen bir anahtar.']],
      next: 'h1' },

    h1: { set: 'hastane', mood: 'safak', bolum: 'Bölüm 7 · Kadraj Dışı', on: ['hamdi', 'gamze'], lines: [
      [N, 'Sabah. Doktor “tansiyon, yorgunluk, yaş” diyor. Üç gün yatacakmış. Hamdi Usta bunu duyunca doktora “Üç gün ekmek bekler mi?” diye soruyor; doktor gülümseyip çıkıyor.'],
      [N, 'Gamze yatağın ayakucunda, gece boyunca yanından ayrılmamış. Kaşındaki un bu sabah yok; ilk kez yüzü çıplak gibi duruyor.', 'k6_gece_gamze'],
      [N, 'Gamze yatağın ayakucunda. Sabah geldiğinden beri sana yalnızca “Günaydın” dedi.', 'k6_gece_doruk'],
      ['hamdi', 'Gel evlat. Yaklaş.'],
      [N, 'Hamdi Usta avucunu açıyor. İçinde iki anahtar var: biri yıpranmış, biri yeni kesilmiş. Yıpranmışı Gamze’ye uzatıyor.'],
      ['hamdi', 'Bu Saniye’nindi. Artık senin, kızım. Yenisini de… Hamuru okşamayı bilen birine.'],
      [N, 'Yeni anahtar avucunda kalıyor. Hamdi Usta sana bakıyor. Gamze de.']],
      ipucu: 'Bir fırının anahtarı kira defterinden ağırdır.',
      choices: [
        { t: 'Anahtarı al. “Saat dörtte oradayım.”', to: 'h1b', set: 'anahtar_al', guven: { hamdi: +1, gamze: +1 }, adim: 'e7_kadraj.anahtar' },
        { t: '“Usta, bu Gamze’nin hakkı. İkisi de onda dursun.”', to: 'h1b', set: 'anahtar_gamze', guven: { gamze: +1 } },
        { t: '“Ben muhasebeciyim usta, fırıncı değil.”', to: 'h1b', set: 'anahtar_ret', guven: { hamdi: -1 } }] },

    h1b: { set: 'hastane', mood: 'gece', on: ['gamze'], lines: [
      [N, 'Anahtarı alıyorsun. Hamdi Usta gözlerini kapatıp başını yastığa koyuyor; bir işi bitirmiş gibi. Sonra gözlerini açmadan konuşuyor.', 'anahtar_al'],
      ['hamdi', 'Saniye de ilk anahtarını böyle almıştı. Elinden düşürdü, kırk beş yıl dalga geçtim. Sen düşürme.', 'anahtar_al'],
      [N, 'Hamdi Usta anahtarı Gamze’nin avucuna bırakıyor. “Bir gün” diyor sana. “Bir gün alırsın.”', 'anahtar_gamze'],
      [N, 'Hamdi Usta anahtarı cebine geri koyuyor. “Peki” diyor. “Muhasebeci de ekmek yer.”', 'anahtar_ret'],
      [N, 'Koridora çıkıyorsunuz. Floresanlar vızıldıyor. Gamze bir otomattan iki çay alıyor, birini sana veriyor.'],
      ['gamze', 'Dün gece vapurdan atladığını Şevket Amca’nın torunu çekmiş. Bir ayağın suda. Herkes izlemiş.', 'k6_gece_gamze'],
      ['gamze', 'Ben hiç kimseyi beklemem. Dün gece bekledim. Bir daha beklemem.', 'k6_gece_doruk'],
      [N, 'Gamze bardağı iki eliyle tutuyor. Sesi alçak.'],
      ['gamze', 'Fırın kapanırsa babam yaşamaz. Bunu doktor değil ben söylüyorum.']],
      ipucu: 'Gamze ilk kez korktuğunu söylüyor.',
      choices: [
        { t: 'Bardağı bırak, elini tut.', to: 'h2', set: 'koridor_el', guven: { gamze: +1 } },
        { t: '“Kapanmayacak. Tuna’yı durduracağız.”', to: 'h2', set: 'koridor_soz', guven: { gamze: +1 } },
        { t: '“Dün gece için özür dilerim.”', to: 'h2', set: 'koridor_ozur', if: 'k6_gece_doruk', guven: { gamze: +1 } }] },

    h2: { set: 'hastane', mood: 'gece', on: ['gamze', 'mujgan'], lines: [
      [N, 'Gamze’nin eli soğuk. Çekmiyor. Bir hemşire aranızdan geçene kadar öyle kalıyorsunuz.', 'koridor_el'],
      [N, 'Gamze başını sallıyor. “Tuna’yı değil” diyor. “Babamı durdur. O yine dörtte kalkacak.”', 'koridor_soz'],
      [N, 'Gamze uzun bir süre bir şey demiyor. “Kabul edildi” diyor sonunda. “Ama bir şartla. Bir daha beklemeyeceğim.”', 'koridor_ozur'],
      [N, 'Telefonun titriyor. Müjgan Hanım, saat sabahın sekizi.']],
      next: 'g7sohbet' },

    g7sohbet: { set: 'hastane', mood: 'gece', on: ['mujgan'], lines: [
      [N, 'Müjgan Hanım ilk kez arka arkaya bu kadar çok yazıyor.']],
      ipucu: 'Müjgan Hanım bir şeyi çözemiyorsa bunu kimseye göstermez. Sana gösteriyor.',
      oyun: { tur: 'sohbet', kim: 'mujgan', soru: 'Müjgan Hanım yazıyor.', akis: [
        ['mujgan', 'Viral Medya’dan ikinci ihtar geldi'],
        ['mujgan', 'yarın sayfanın sahibinin adını açıklayacaklarmış. “Mizah sayfası yöneticisi, patronunu yıllardır aşağılıyor” diye'],
        ['mujgan', 'Necdet Bey biliyor zaten. Ama diğerleri bilmiyor. Bütün sektör', 'k4_mujgan_soyle'],
        ['mujgan', 'kimse bilmiyor. altı yıl. siz ve ben', 'k4_mujgan_sakla'],
        { secenek: [
          { t: 'Sayfayı kapatın. Önce siz.', y: 0, cevap: [['mujgan', 'altı yıl'], ['mujgan', 'peki. düşüneceğim']] },
          { t: 'Kapatmayın. Bırakın açıklasınlar, siz kendiniz söyleyin.', y: 1, cevap: [['mujgan', 'kendim mi?'], ['mujgan', 'hiç aklıma gelmemişti']] },
          { t: 'Benim de başım dertte Müjgan Hanım.', y: -1, cevap: [['mujgan', 'biliyorum. kusura bakmayın']] }] },
        ['mujgan', 'bir de. hastane mi orası? babanız mı?'],
        { secenek: [
          { t: 'Bir fırıncı. Benim için önemli biri.', y: 1, cevap: [['mujgan', 'geçmiş olsun. bugün izinlisiniz. yazdım']] },
          { t: 'Uzun hikâye.', y: 0, cevap: [['mujgan', 'anladım']] }] }],
        sonucMetni: { iyi: 'Müjgan Hanım “Teşekkürler” yazıyor. Sonra bir tane daha: “Gerçekten.”', orta: 'Müjgan Hanım çevrimdışı.', kotu: 'Müjgan Hanım cevap yazmıyor.' } },
      choices: [
        { t: 'Müjgan Hanım’a kendi sesini hatırlattın.', to: 'h2a', sonuc: 'iyi', set: 'mujgan_dur', guven: { mujgan: +1 } },
        { t: 'Müjgan Hanım’la yazıştın.', to: 'h2a', set: 'mujgan_kapat' }] },

    h2a: { set: 'hastane', mood: 'safak', on: ['hamdi'], lines: [
      [N, 'On bir buçukta yemek tepsisi geliyor: çorba, pilav, bir de naylona sarılı iki dilim ekmek. Paketin üstünde sarı bir başak.'],
      [N, 'Hemşire tepsiyi bırakırken sana bakıyor. “Dün akşam izledim” diyor. “Kurgu değilmiş demek.”', '!k6_canli_kurgu'],
      [N, 'Hemşire tepsiyi bırakırken sana bakıyor. “Kurguymuş demek” diyor. “Ben de ağlamıştım, boşuna.”', 'k6_canli_kurgu'],
      ['hamdi', 'Bu ekmek değil. Bu ekmeğin fotokopisi. Kırk beş yıl ekmek yaptım, bir dilimini bile naylona sarmadım.'],
      [N, 'Hamdi Usta tepsiyi itiyor. Hemşire “Aç karnına ilaç yok” deyip kollarını kavuşturuyor.']],
      ipucu: 'Hamdi Usta inatçıdır. Ama inadını kıracak bir şey mutlaka vardır.',
      choices: [
        { t: 'Şükran Teyze’yi ara: “Fırından bir somun getirir misin? Çantana sakla.”', to: 'h2c', set: 'sukran_getir' },
        { t: 'Bir dilim çıkar, ustaya uzat: “Usta, bir dilim. İlaç için.”', to: 'h2c', set: 'hamdi_ye' },
        { t: 'Paketi çevir, içindekileri yüksek sesle oku.', to: 'h2c', set: 'paket_oku' }] },

    h2c: { set: 'hastane', mood: 'safak', on: ['hamdi'], lines: [
      [N, 'Şükran Teyze “Yirmi dakika” deyip telefonu kapatıyor. Hamdi Usta kollarını kavuşturup kapıya bakıyor.', 'sukran_getir'],
      [N, 'Hamdi Usta dilimi alıp ısırıyor, çiğniyor, uzun süre çiğniyor. “Bunu Saniye’ye söylemeyiz” diyor ve ilacını içiyor.', 'hamdi_ye'],
      [N, 'Sen okudukça Hamdi Usta’nın kaşları kalkıyor. “Emülgatör” deyince gülmeye başlıyor, öksürüyor, hemşire koşup geliyor. Sonunda pilavı ekmeksiz yiyor.', 'paket_oku'],
      ['hamdi', 'Un, su, tuz, maya. Dört kelime. Bunlar bir sayfa yazmış.', 'paket_oku'],
      [N, 'Yan yatakta kolu alçılı yaşlı bir kadın, telefonunu tek eliyle tutmuş, ekrana bakıyor. Üç gündür burada; kimse gelmemiş.'],
      [N, '“Oğlum Almanya’da” diyor sana, sormadan. “Mesaj yazamıyorum, parmağım alçıda. Sesimi kaydetsem gönderir misin? O seni tanır. Herkes tanıyor.”']],
      ipucu: 'Üç gündür kimse gelmemiş. Bir mesaj yetebilir.',
      choices: [
        { t: 'Telefonu al, kaydı başlat. Sonuna kendin ekle: “Annen iyi. Ama ara.”', to: 'h2d', set: 'teyze_ekle' },
        { t: 'Telefonu al, yalnızca onun sesini kaydet, gönder.', to: 'h2d', set: 'teyze_ses' }] },

    h2d: { set: 'hastane', mood: 'safak', on: ['hamdi'], lines: [
      [N, 'Kaydı gönderiyorsun. Teyze telefonu göğsüne koyup gözlerini kapatıyor. Hamdi Usta perdenin arkasından “Arar” diyor. “Oğullar geç arar ama arar.”'],
      [N, 'On dakika sonra teyzenin telefonu çalıyor. Ekranda bir yüz: “Anne? O kim? Ekmekçi mi?” Teyze ağlamaya başlıyor, gülerek.', 'teyze_ekle'],
      [N, 'Telefon çalmıyor. Teyze ekrana her iki dakikada bir bakıyor; iki tik mavi, cevap yok.', 'teyze_ses']],
      next: 'h2b' },

    h2b: { set: 'hastane', mood: 'safak', on: ['necdet', 'hamdi'], lines: [
      [N, 'Öğleye doğru koridorda tanıdık bir ses duyuyorsun: “Hamdi Usta hangi odada?” Necdet Bey, kolunun altında paketli bir yastıkla, hemşireye soruyor.'],
      ['necdet', 'Programda adımızı andın, çocuğum. Bir yastık getirdim ustaya. Uykum’un en iyisi.', 'program_uykum'],
      ['necdet', 'Programı izledim. Adımızı anmadın, iyi ki anmadın. Reklam gibi olurdu. Bir yastık getirdim ustaya.', 'program_reklamsiz'],
      [N, 'Necdet Bey’in arkasından Şükran Teyze giriyor; el çantasından buhar çıkıyor. Hemşire görmesin diye somunu yastığın altına sokuyor. Hamdi Usta somunun ucunu koparıp çiğniyor ve gözlerini kapatıyor.', 'sukran_getir'],
      [N, 'Hamdi Usta yastığı alıp başının altına koyuyor, sonra Necdet Bey’e bakıyor. İki yaşlı adam birbirini ilk kez görüyor.'],
      [N, 'Necdet Bey tepsideki başaklı paketi görüyor. “Bizim yemekhanenin ekmeği” diyor. “Nazmiye Abla bile yemiyor bunu.”', 'hamdi_ye'],
      ['hamdi', 'Sen de mi uyuyamıyorsun?'],
      ['necdet', 'Otuz yıldır. Siz?'],
      ['hamdi', 'Ben dörtte kalkarım. Uyku sorun değil. Uyanmak sorun.']],
      ipucu: 'İki adam aynı derdi farklı saatlerde çekiyor.',
      choices: [
        { t: '“Necdet Bey, bir sabah fırına gelin. Dörtte.”', to: 'h3', set: 'necdet_firin', guven: { hamdi: +1 } },
        { t: 'İkisini yalnız bırak, sessizce çık.', to: 'h3', set: 'necdet_birak' }] },

    h3: { set: 'vapur_guverte', mood: 'safak', lines: [
      [N, 'Çıkarken yan yataktaki teyze sana el sallıyor; telefonu hâlâ kulağında, oğluna hemşirenin adını, yemeğin tadını, her şeyi anlatıyor.', 'teyze_ekle'],
      [N, 'Çıkarken yan yataktaki teyze telefonuna bakıyor. Gelen kutusu boş.', 'teyze_ses'],
      [N, 'Necdet Bey sandalyeyi yatağın yanına çekip “Dörtte mi?” diye soruyor. “Ben o saatte zaten uyanığım.” Hamdi Usta ilk kez gülüyor.', 'necdet_firin'],
      [N, 'Kapıyı arkandan çekerken iki adamın sesi geliyor: biri un fiyatlarını, öbürü yay fiyatlarını anlatıyor.', 'necdet_birak'],
      [N, 'Öğle vakti Kadraj Dışı hesabından bir mesaj geliyor: “Moda, iskelenin yanındaki çay ocağı. Saat üç. Yalnız gel lütfen.”'],
      [N, 'Kadıköy vapurunda bir martı, kırmızı şapkalı bir turistin elindeki simidi kapıyor. Bütün güverte gülüyor, herkes çekiyor. Turist sana dönüp telefonunu uzatıyor: “You! Bread person! Photo?”']],
      ipucu: 'Bir yabancı seni tanıdı. Başka bir yabancının videosu az önce doğdu.',
      choices: [
        { t: 'Gülerek poz ver, simidini ona ver.', to: 'h3c', set: 'turist_poz', guven: { anne: +1 } },
        { t: 'Martıyı çeken çocuğa dön: “Silsene onu. Adam utanıyor.”', to: 'h3c', set: 'turist_sil', guven: { doruk: +1 } }] },

    h3c: { set: 'kafe', on: ['berk'], lines: [
      [N, 'Turistle fotoğraf çekiniyorsun. Adam simidi alıp sana uzun uzun teşekkür ediyor; martı tepenizde dönmeye devam ediyor.', 'turist_poz'],
      [N, 'Çocuk bir an bakıyor, sonra videoyu siliyor. Turist sana kocaman bir başparmak kaldırıyor.', 'turist_sil'],
      [N, 'Moda’daki çay ocağı denizin üstünde, birkaç tabure ve bir semaverden ibaret. Berk köşede oturuyor; kulaklığı yok, bileğindeki kırmızı ip duruyor.'],
      ['berk', 'Programı izledim. Annem de izledi.', 'k6_canli_dogru'],
      ['berk', 'Programı izledim. “Kurgu” dediniz. Benim çektiğim şeye kurgu dediniz.', 'k6_canli_kurgu'],
      ['berk', 'Programı izledim. Doruk abi konuştu. Benim adımı söylemedi. Söyleyebilirdi.', 'k6_canli_doruk'],
      [N, 'Yan taburede gri takımlı bir adam oturuyor, önünde dokunulmamış bir çay. Telefonu masada, ekranı aşağı dönük.'],
      [N, 'Berk sesini alçaltıyor: “O adam vapurdan beri arkanızda. Ben iskelede gördüm.”']],
      ipucu: 'Berk birazdan bir şey anlatacak. Kimin duyacağı sana bağlı.',
      choices: [
        { t: 'Berk’e işaret et; denizin kenarındaki masaya geçin.', to: 'h3m', set: 'masa_tasi' },
        { t: 'Adama dön: “Bir şey mi lazım?”', to: 'h3m', set: 'adam_sor' },
        { t: 'Fark etmemiş gibi yap.', to: 'h3m', set: 'adam_bos' }] },

    h3m: { set: 'kafe', on: ['berk'], lines: [
      [N, 'Semaverin yanındaki masaya geçiyorsunuz; dalgaların sesi her şeyi bastırıyor. Adam bir süre oturuyor, sonra kalkıp gidiyor.', 'masa_tasi'],
      [N, 'Berk denize bakıp “Burada kimse duymaz” diyor. Bir an susuyor. “Keşke ben de duymasam.”', 'masa_tasi'],
      [N, 'Adam gülümseyip kalkıyor. “Manzara için gelmiştim” diyor. Giderken masaya bir çakmak düşüyor; üstünde sarı bir başak. Berk çakmağı alıp cebine koyuyor.', 'adam_sor'],
      [N, 'Adam yerinden kıpırdamıyor. Berk konuşmaya başlayınca telefonunu çeviriyor, ekranına kısa bir şey yazıyor.', 'adam_bos'],
      [N, 'Berk telefonunu masaya koyuyor. Ekranda yirmi bir dakikalık bir video dosyası var.']],
      next: 'h3b' },

    h3b: { set: 'kafe', on: ['berk'], delil: 'ham', lines: [
      ['berk', 'Ham kayıt. Kesilmemiş. Telefonu cebime koyduktan sonra da kaydetmeye devam etmiş.'],
      [N, 'Videoyu açıyorsun. Köşede saat damgası: Pazartesi, sekiz sıfır üç. İskele, Doruk’un sırtı, sen, cümle, köpek. Sonra görüntü kararıyor; telefon cebe girmiş.'],
      [N, 'Karanlıkta Berk’in sesi duyuluyor, fısıltıyla: “Bu para eder.”'],
      ['berk', 'Saat sekiz üç. Tuna başvuruyu ertesi gün sekiz on ikide yaptı. Sizin cümleniz ondan bir gün dokuz dakika önce.'],
      [N, 'Berk çayını hiç içmeden soğumaya bırakıyor. Sana anlatmak istiyor ama nereden başlayacağını bilmiyor.']],
      next: 'g7sira' },

    g7sira: { set: 'kafe', on: ['berk'], lines: [
      ['berk', 'O gece ne oldu, sırayla anlatayım. Siz de takip edin, ben karıştırıyorum.']],
      ipucu: 'Önce kayıt, sonra para. Para en sonda değil.',
      oyun: { tur: 'sira', soru: 'Berk’in o gün yaptıklarını sırala.', hata: 3,
        kartlar: ['Sabah sekiz üçte gizlice kayıt', 'Akşam “Kadraj Dışı” hesabını açmak', 'Videoyu Hesap Kitap Mizah’a göndermek', 'Saat dokuzu on geçe ham dosyayı Tuna’ya satmak', 'Salı sekiz on ikide Tuna’nın başvurusu'],
        sonucMetni: { dogru: 'Berk başını sallıyor. “Evet” diyor. “Böyle. Ben bile bu kadar düz anlatamazdım.”', yanlis: 'Berk düzeltmeye çalışıyor ama kendisi de karıştırıyor.' } },
      choices: [
        { t: 'Berk’in gecesini sıraladın.', to: 'h4', sonuc: 'dogru', set: 'g7_sira_dogru', adim: 'e7_kadraj.sira' },
        { t: 'Berk’in gecesini karıştırdın.', to: 'h4', set: 'g7_sira_karisik' }] },

    h4: { set: 'kafe', on: ['berk'], soru: 'Berk’e ne yapacaksın?', lines: [
      ['berk', 'Yirmi bin dedi. Bütün haklar. Beşini verdi. Kalanı “başvuru kabul edilince”.'],
      ['berk', 'Annem Bağcılar’da tek başına. Kira on iki bin. Ben dört yıldır Doruk abinin arkasında kamera tutuyorum, adım hiçbir yerde yazmıyor.'],
      [N, 'Berk bileğindeki ipi parmağına doluyor. Bunu ilk Kuzguncuk’ta da yapmıştı.', 'k4_berk_ifsa'],
      [N, 'Berk cebinden başaklı çakmağı çıkarıp masaya bırakıyor. “Tuna’nın masasında bunlardan bir kutu var” diyor. “Gelen herkese dağıtıyor. Bana da verdi, o gece.”', 'adam_sor'],
      [N, 'Berk göz ucuyla yan taburedeki adama bakıp sesini iyice alçaltıyor. Adamın parmakları ekranda durmadan yazıyor.', 'adam_bos'],
      ['berk', 'Tuna’yla yazışmalarım da duruyor. “Hesabı biz açarız, sen karışma” demiş. İsterseniz verebilirim.'],
      [N, 'Masanın üstünde iki telefon duruyor: seninki ve Berk’inki. Sen ne yaparsan yap, bu kayıt artık sende.']],
      ipucu: 'Berk sana bir kayıt verdi. Karşılığında ne alacağını sen belirleyeceksin.',
      choices: [
        { t: '“Seni affediyorum. Yazışmaları ver, tanıklık et. Bir de… ‘Kamera: Berk’ yazacağız.”', to: 'h4b', set: 'k7_berk_affet', delil: 'dm', guven: { doruk: +1 },
          buyuk: 'Berk’i affettin. Artık senin tanığın.' },
        { t: '“Bu itirafı ben paylaşacağım. Herkes senin ne yaptığını bilecek.”', to: 'h4b', set: 'k7_berk_ifsa', guven: { doruk: -1 },
          buyuk: 'Berk’in itirafını herkese açtın. Adı artık bir videonun altında yazıyor, ama başka türlü.' }] },

    h4b: { set: 'kafe', on: ['berk'], lines: [
      [N, 'Berk telefonunu açıp ekran görüntülerini sana gönderiyor. Dokuzu on geçe: “Ham dosya ve bütün haklar, yirmi bin.” Tuna: “Anlaştık. Hesabı biz açarız, sen karışma.”', 'k7_berk_affet'],
      ['berk', 'Kamera: Berk. Hiç kimse bunu dememişti.', 'k7_berk_affet'],
      [N, 'Berk gülmeye çalışıyor, olmuyor; yüzünü elleriyle kapatıyor. Çay ocağının sahibi bir şey sormadan önüne taze bir çay bırakıyor.', 'k7_berk_affet'],
      [N, 'Berk hiçbir şey demiyor. Kalkıyor, telefonunu cebine koyuyor. “Hak ettim” diyor. “Ama annem de izleyecek.” Arkasına bakmadan iskeleye yürüyor.', 'k7_berk_ifsa'],
      [N, 'Akşam itirafın kısa bir kesitini paylaşıyorsun. Bir saatte iki milyon. Yorumlarda Berk’in adı, annesinin mahallesi, okuduğu lise. Telefonu kapatıyorsun.', 'k7_berk_ifsa'],
      [N, 'Moda iskelesinde vapur beklerken telefonun çalıyor. Doruk.']],
      next: 'h4c' },

    h4c: { set: 'iskele', on: ['doruk'], lines: [
      ['doruk', 'Berk’i gördün mü? Annesi beni aradı. Oğlu bütün gün eve gelmemiş.'],
      [N, 'İskelenin ucunda bir balıkçı oltasını topluyor. Doruk’un sesi her zamankinden kısık.'],
      ['doruk', 'Bir şey biliyorsan söyle. Dört yıl, abi. Ben ona kamerayı aldım.']],
      ipucu: 'Doruk’a her şeyi söylersen kanalının en acı gecesi olur. Söylemezsen sonra öğrenir.',
      choices: [
        { t: 'Her şeyi anlat: yirmi bin, ham kayıt, Tuna.', to: 'h4d', set: 'doruk_bilir', guven: { doruk: +1 } },
        { t: '“Konuştuk. Kendisi anlatsın, o daha doğru.”', to: 'h4d', set: 'doruk_berk_anlatsin' }] },

    h4d: { set: 'iskele', on: ['doruk'], lines: [
      [N, 'Doruk uzun bir süre bir şey demiyor. Hattın öbür ucunda bir kapı kapanıyor. “Yirmi bin” diyor sonunda. “Benim kanalım yirmi bin bile etmiyor.”', 'doruk_bilir'],
      [N, 'Doruk “Peki” diyor. “Bekleyeceğim.” Sesi bir şeyi tahmin ettiğini söylüyor.', 'doruk_berk_anlatsin'],
      [N, 'Telefonu kapatınca annenin mesajını görüyorsun: “Bakımevinden aradılar. Ucu’yla ilgili bir şey. Bugün gitmen gerekiyor.”'],
      [N, 'Hemen ardından Gamze yazıyor: “Ben hastaneden çıkamıyorum. Fırın sabahtan beri kapalı. Akşam ekmeği kimse çıkarmazsa mahalle ekmeksiz kalır. Biri tezgâhta dursa?”']],
      ipucu: 'Sarıyer bir saat uzakta. Fırının tezgâhına birini göndermen lazım.',
      choices: [
        { t: 'Doruk’a yaz: “Tezgâha geçebilir misin? Bir akşamlık.”', to: 'h4e', set: 'firin_doruk' },
        { t: 'Şükran Teyze’yi ara: “Teyze, fırının anahtarı Gamze’de. Bir akşam idare eder misin?”', to: 'h4e', set: 'firin_sukran' },
        { t: 'Gamze’ye yaz: “Bugün kapalı kalsın. Mahalle anlar.”', to: 'h4e', set: 'firin_kapali' }] },

    h4e: { set: 'iskele', lines: [
      [N, 'Doruk’un cevabı bir dakikada geliyor: “Ben hamurdan anlamam ama kasadan anlarım. Gidiyorum.”', 'firin_doruk'],
      [N, 'Şükran Teyze telefonu açar açmaz “Defterim yanımda” diyor. “Kırk yıldır kimin hangi ekmeği aldığını biliyorum, yanlış veremem.”', 'firin_sukran'],
      [N, 'Gamze bir süre yazıyor, siliyor, yazıyor. Sonunda tek satır: “Tamam.”', 'firin_kapali'],
      [N, 'Doruk bir mesaj daha atıyor: “Hamdi Usta’nın önlüğü bana kısa geliyor. Fotoğraf atmıyorum, sorma.”', 'firin_doruk'],
      [N, 'Telefonun arkasından Şevket Amca’nın sesi geliyor: “Ben de gelirim Şükran, kasaya ben bakarım! Gözlüğümü bul yeter.”', 'firin_sukran'],
      [N, 'Birkaç dakika sonra Gamze’nin profil fotoğrafı değişiyor: fırının kepengi, üstünde bir kat un.', 'firin_kapali'],
      [N, 'Vapur Kadıköy’den Beşiktaş’a dönerken Sarıyer otobüsünün saatine bakıyorsun. Bir saat on dakika.']],
      next: 'h5' },

    h5: { set: 'sariyer_barinak', mood: 'gergin', on: ['anne', 'tuna'], lines: [
      [N, 'Sarıyer’deki bakımevi bir yokuşun tepesinde, çam ağaçlarının arasında. Kapıda annen bekliyor; Ucu tasmasının ucunda, yanında.', 'k3_ucu_eve'],
      [N, 'Geçici bakım süresi doldu. Görevli bir form uzatıyor: “Ya kalıcı sahiplenirsiniz, ya da yeniden sokağa, mahalle köpeği olarak kaydedilir.”', 'k3_ucu_eve'],
      [N, 'Sarıyer’deki bakımevi bir yokuşun tepesinde, çam ağaçlarının arasında. Kapıda annen bekliyor. İçeriden yüz köpeğin havlaması geliyor.', 'k3_ucu_belediye'],
      [N, 'Görevli seni Ucu’nun kafesine götürüyor. Ucu seni görünce telin arasından burnunu uzatıyor; kuyruğu durmadan sallanıyor.', 'k3_ucu_belediye'],
      [N, 'Görevli yanına eğiliyor: “Bir saat önce aradılar. Moda’dan çıktığınızı, buraya geleceğinizi söylediler.”', 'adam_bos'],
      [N, 'Görevlinin yanında yaka kartında “UCU Premium” yazan biri duruyor; elinde bir kutu somonlu mama. Tuna’nın şirketinin sponsor olduğu yeni bir mama markası.'],
      [N, '“Köpeği reklam yüzü olarak almak istiyoruz” diyor adam. “Özel bakım, özel ev. Şirketimiz bütün masrafları üstlenir. Kâğıtlar hazır.”'],
      ['anne', 'Köpeğe soralım. O seçsin.']],
      next: 'h5a' },

    h5a: { set: 'sariyer_barinak', mood: 'gergin', on: ['anne'], lines: [
      [N, 'Adam kâğıtları sana uzatıyor. Sözleşmenin ilk sayfasında Ucu’nun adı yok; “Maskot Köpek” yazıyor. İkinci sayfada sahibi: Viral Medya.'],
      [N, 'Görevli kulağına eğiliyor: “Bu şirket iki gün önce Ucu’yu sordu. Şikâyeti de onlar yapmıştı, kayıtta duruyor.”']],
      ipucu: 'Bir şirket önce köpeği sokaktan aldırdı, şimdi satın almak istiyor.',
      choices: [
        { t: 'Kâğıtları adama geri ver: “Önce şikâyetinizi geri çekin.”', to: 'h5b', set: 'mama_ret', guven: { anne: +1 } },
        { t: 'Annene dön: “Ucu seçsin dedin. Seçsin.”', to: 'h5b', set: 'mama_secsin' }] },

    h5b: { set: 'sariyer_barinak', mood: 'gergin', on: ['anne'], lines: [
      [N, 'Adam kâğıtları alıyor, yüzü kızarıyor. “Ben sadece mamacıyım” diyor. Yine de kutunun kapağını açıyor.', 'mama_ret'],
      [N, 'Annen Ucu’nun tasmasını çözerken eğilip kulağına bir şey söylüyor. Ucu kulaklarını dikiyor; annen “Ders bu” diyor, “kokuya kanma.”', 'mama_secsin'],
      [N, 'Görevli Ucu’yu serbest bırakıyor. Adam bir adım öne çıkıp somonlu mamanın kapağını açıyor. Koku avluya yayılıyor.'],
      [N, 'Cebinde, sabah fırından aldığın ekmeğin ucu duruyor. Çıkarıp avucunda tutuyorsun.'],
      [N, 'Ucu bir somona bakıyor, bir sana. Burnu havada, bir an kararsız. Sonra yavaşça yürüyor.'],
      [N, 'Ekmeğin ucunu ağzına alıyor ve dizinin dibine oturuyor. Adam kutuyu kapatıp telefonunu çıkarıyor; birini arıyor.']],
      next: 'h6' },

    h6: { set: 'sariyer_barinak', mood: 'gergin', on: ['anne'], soru: 'Ucu’yu sahiplenecek misin?', lines: [
      ['anne', 'Seçti işte. Sıra sende.'],
      [N, 'Görevli iki form uzatıyor. Biri kalıcı sahiplenme: Ucu senin olur, bütün sorumluluğu da. Öbürü mahalle köpeği kaydı: Ucu fırının önünde, çarşıda yaşar; bütün mahalle bakar, kimse sahibi değildir.'],
      [N, 'Ucu ekmeğin ucunu bitirmiş, avucunu yalıyor.'],
      ['anne', 'Bak, evde yer var. Ama o çarşının köpeği. Bilemiyorum. Sen bilirsin.']],
      ipucu: 'Bir köpeğin adını Şükran Teyze koydu. Sahibini kimin koyacağı sana kaldı.',
      choices: [
        { t: 'Kalıcı sahiplenme formunu imzala.', to: 'h6c', set: 'k7_ucu_sahiplen', guven: { anne: +1 }, adim: 'e7_kadraj.ucu',
          buyuk: 'Ucu’yu sahiplendin. Artık o senin, sen de onun.' },
        { t: 'Mahalle köpeği formunu imzala. “Çarşının köpeği o.”', to: 'h6c', set: 'k7_ucu_mahalle', guven: { hamdi: +1, gamze: +1 }, adim: 'e7_kadraj.ucu',
          buyuk: 'Ucu’yu çarşıya, fırının önüne geri verdin. Bütün mahallenin köpeği.' }] },

    h6c: { set: 'sariyer_barinak', mood: 'gergin', on: ['anne'], lines: [
      [N, 'Formu imzalıyorsun. Görevli Ucu’nun tasmasına yeni bir künye takıyor: arkasında senin telefon numaran. Annen künyeyi çevirip numaranın doğru yazılıp yazılmadığını kontrol ediyor.', 'k7_ucu_sahiplen'],
      [N, 'Formu imzalıyorsun. Görevli künyeye “Hamdi Fırını, Beşiktaş Çarşı” yazıyor. Ucu kâğıdı koklayıp onaylıyor gibi hapşırıyor.', 'k7_ucu_mahalle'],
      [N, 'Çıkarken görevli seni son kafesin önünde durduruyor. İçeride yaşlı, kır bir köpek yatıyor; bir kulağı yarım.'],
      [N, '“Adı Bayat” diyor görevli. “Dört yıldır burada, kimse istemiyor. Sizin bir paylaşımınız olsa…”'],
      ['anne', 'Bayat ne biçim ad. Şükran Abla duysa kızar.']],
      ipucu: 'Yüzün bir hafta daha para ediyor. Kime harcayacağın sana kalmış.',
      choices: [
        { t: 'Fotoğrafını çek, hesabından paylaş: “Bu da Bayat. Ekmeğin en iyisi bayatıdır.”', to: 'h6b', set: 'bayat_paylas' },
        { t: '“Benim yüzümle değil, kendi hikâyesiyle sahiplenilsin.” Görevliye ilan yazmasında yardım et.', to: 'h6b', set: 'bayat_ilan' },
        { t: '“Bugün olmaz. Ucu yeter.”', to: 'h6b', set: 'bayat_yok' }] },

    h6b: { set: 'sokak', mood: 'gece', son: true, on: ['anne'], lines: [
      [N, 'Beşiktaş’a varmadan telefonun titriyor. Bayat’ın fotoğrafı yarım milyon kez görülmüş. Görevli yazıyor: “Kırk iki başvuru. Biri Necdet Bey diye birinden. ‘Benim de uykum yok, ona da yer var’ yazmış.”', 'bayat_paylas'],
      [N, 'Akşam görevli ilanın ekran görüntüsünü gönderiyor; altında üç başvuru. “Az ama hepsi gerçek” yazmış.', 'bayat_ilan'],
      [N, 'Arabanın arka camından bakımevinin kapısı uzaklaşıyor. Son kafes kapının en yakınında; Bayat başını kaldırmıyor.', 'bayat_yok'],
      [N, 'Çarşıda fırının ışığı yanıyor. Tezgâhta Doruk, Pamuk’u un çuvalına dayamış, her müşteriye “Neden buradasınız?” diye soruyor. Kuyruk gülüyor; kasa tutuyor.', 'firin_doruk'],
      [N, 'Fırının camında Şükran Teyze’nin el yazısı: “Kişi başı bir. Usta hastanede, dua edin.” Tezgâhta teyze, kareli defterine kimin ne aldığını yazıyor.', 'firin_sukran'],
      [N, 'Fırının kepengi inik. Önünde üç kişi bekliyor; biri kepenge “Geçmiş olsun usta” yazan bir kâğıt yapıştırmış, öbürü altına imza atıyor.', 'firin_kapali'],
      [N, 'Beşiktaş’a döndüğünüzde çarşının girişinde kocaman, yeni asılmış bir afiş var. Sarı zemin üstünde lacivert harfler: “UCUNU DA YEDİM FESTİVALİ · Beşiktaş Meydanı · Pazar · Altın Başak sunar.”'],
      [N, 'Annen afişin önünde durup gözlüğünü takıyor. “Festival” diyor. “Bir cümleye festival yapıyorlar. Ben otuz yıl Yunus Emre okuttum, ona yapmadılar.”'],
      [N, 'Afişin köşesinde, küçük harflerle bir satır: “Sürpriz konuk: Hamdi Usta’nın tarifiyle yeni ekmeğimiz.”'],
      [N, 'Telefonun titriyor. Tuna: “Pazartesi ön protokolü imzalıyoruz. Fırının adı ya bizim olur ya kimsenin. Size son bir teklifim var.”']],
      gelecek: 'Pazartesi sabah dörtte fırının kapısını açacaksın, Necdet Bey bir sır verecek ve Tuna sana un çuvallarının üstünde uyuyan bir adamın fotoğrafını isteyecek.' }
  }
};
