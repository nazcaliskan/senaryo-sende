import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 7: "Kadraj Dışı"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: hastane/gece (acil, sabaha karşı), hastane/safak (koridor, otomat), vapur_guverte/safak (Beşiktaş-Kadıköy),
//   iskele (Kadıköy, Berk), kafe (Moda’da bir çay ocağı), sariyer_barinak/gergin (geçici bakımevi), ev/gece.
// KARAKTERLER: hamdi, gamze, mujgan (telefonla), berk, anne, tuna (mesajla).
// Okunan önceki bayraklar: ucu_*, canli_*, doruk_kurgu, berk_*, mujgan_*, gamze_*, anne_*, sozlesme_*, sahte_video.
// Bu bölümün bayrakları:
//   hamur_sen / hamur_kapat              Hamdi Usta’nın pazartesi hamuru (8. bölüm)
//   gamze_saril / gamze_bosluk           hastane koridorunda Gamze
//   mujgan_dur / mujgan_kaldir           Viral Medya’nın son ihtarı (9. bölüm)
//   berk_affet / berk_tehdit             Berk’in kaydı (ikisinde de ham kayıt; berk_affet’te mesajlar da)
//   ucu_sahiplen / ucu_firin / ucu_ozgur Ucu’nun sahiplendirilmesi (sapma sonu: ucu_sahiplen)
//   turist_sil / turist_poz              iskelede simidi kapan martı ve turistin videosu (akşam bildirimde görünür)
//   mama_al / mama_sade                  Moda’daki pet şopta lisanslı UCU maması ya da mahalle işi mama (barınakta cepte)
// Deliller: ham (her yolda), dm (berk_affet).
// Ek sahneler (Aralık 2026): bekleme salonunda alçılı teyzenin simidi (g0c), iskelede martı (g1c-g1d), pet şop (g4c-g4d), Sarıyer sahilinde ilk yürüyüş (g6d).

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'hastane', mood: 'gece', bolum: 'Bölüm 7 · Kadraj Dışı', on: ['hamdi', 'gamze'], tepki: [{ satir: 3, secenekler: [{ t: 'Usta, dinlen biraz.', y: 1, ifade: 'gulumse', cevap: 'Dinlenirim. Öldükten sonra.' }, { t: '(serumu kontrol et)', y: 0 }, { t: 'Bu iş seni öldürür.', y: -1, cevap: 'Ekmek öldürmez. Kira öldürür.' }] }], lines: [
      [N, 'Sabaha karşı dört. Acil servis. Floresan ışık, bir ağlayan bebek, bir uyuyan bekçi. Perdenin arkasında Hamdi Usta.'],
      [N, 'Yatağın kenarında serum. Kolunda bir bant. Önlüğünü çıkarmamışlar, çıkarmamış. Unlu önlüğün üstünde hastane battaniyesi.'],
      [N, 'Gamze yatağın yanında. Elleri dizlerinde. Seni görünce kalkıyor, bir şey söyleyemiyor, oturuyor.'],
      ['hamdi', 'Geldin mi? Gelme dedim Gamze’ye. Ne gerek var. Tansiyon. Yorgunluk. Doktor kız “iki hafta dinlenecek” diyor. İki hafta! Ben kırk beş yılda iki gün dinlenmedim.'],
      [N, 'Hamdi Usta hemşirenin getirdiği tepsiye bakıyor. Bir dilim ekmek. Paketli. Dilimlenmiş. Hamdi Usta ekmeği iki parmağıyla kaldırıyor, ışığa tutuyor.'],
      ['hamdi', 'Bu ekmek mi? Bu ekmek değil. Bu bir fotokopi.'],
      [N, 'Hemşire gülüyor. Gamze gülmüyor. Hamdi Usta ekmeği tepsiye bırakıyor ve tavana bakıyor.'],
      ['hamdi', 'Pazartesi hamuru kim yapacak? Sabah dörtte. Mahalle bekler. Kuyruk değil, mahalle. Şükran bekler, Şevket bekler. Kim yapacak?']],
      ipucu: 'Kırk beş yıllık bir fırının pazartesi sabahı. Ne söylediğin, bu adamın sana neyi emanet edeceğini belirler.',
      choices: [
        { t: '“Ben yaparım usta. Sabah dörtte. Okşayarak, bastırmadan.”', to: 'g0b', set: 'hamur_sen', guven: { hamdi: +1 } },
        { t: '“Bir hafta kapatın. Kapıya not yazarız. Mahalle anlar.”', to: 'g0b', set: 'hamur_kapat', guven: { gamze: +1 } }] },

    g0b: { set: 'hastane', mood: 'gece', on: ['hamdi', 'gamze'], lines: [
      [N, 'Hamdi Usta sana bakıyor. Uzun. Sonra elini uzatıyor, serumlu elini. Avucunu açıyor. İçinde bir anahtar. Fırının anahtarı. Kırk beş yıllık. Pirinç, aşınmış.', 'hamur_sen'],
      ['hamdi', 'Fırını kırk dakika önce yak. Taş ısınsın. Taş ısınmadan ekmek atarsan ekmek ağlar. Ağlayan ekmeği kimse yemez.', 'hamur_sen'],
      [N, 'Hamdi Usta gözlerini kapatıyor. “Not” diyor. “Not yazın. Ama güzel yazın. Gamze yazsın, onun yazısı güzel. ‘Usta dinleniyor. Ekmek de dinleniyor.’”', 'hamur_kapat'],
      [N, 'Gamze bir kâğıt peçeteye yazıyor. Hamdi Usta gözlerini açmadan dikte ediyor. Sonra bir cümle ekliyor: “Ucunu da yemeyin. Ben gelince yiyeceğiz.”', 'hamur_kapat'],
      [N, 'Hamdi Usta uyuyor. Hemşire perdeyi çekiyor. Perdenin altından Hamdi Usta’nın unlu terlikleri görünüyor.']],
      next: 'g0c' },

    g0c: { set: 'hastane', mood: 'gece', on: ['gamze'], tepki: [{ satir: 4, secenekler: [{ t: 'Hastane yol mu ya?', y: 1, ifade: 'kahkaha', cevap: 'Babama göre her yer yol.' }, { t: '(simidi uzat)', y: 0 }, { t: 'Gülecek hâlim yok.', y: -1, cevap: 'Benim de yok. Yine de ye.' }] }], lines: [
      [N, 'Sabah beş. Bekleme salonu. Sıra sıra plastik sandalye. Duvarda bir televizyon, sesi kısık. Dün gecenin tekrarı. Gece Kuşu.'],
      [N, 'Ekranda sen. Turuncu pudra, babanın takımı. Salondaki on bir kişi aynı anda ekrandan sana dönüyor. Sonra yine ekrana. Sonra yine sana. Tenis maçı gibi.'],
      [N, 'Kolu alçıda bir teyze yanına oturuyor. Sağlam eliyle çantasından bir simit çıkarıyor. “Torunum için” diyor. “Ucunu sen ye, ben çekeyim. Yoksa inanmaz.”'],
      [N, '“Simidin ucu olmaz teyze” diyorsun. Teyze simidi çeviriyor. Bir yerini parmağıyla gösteriyor. “Burası” diyor. “Bugün burası uç.”'],
      ['gamze', 'Ye hadi. Babam görse “Ucu yolda yenir” derdi. Hastane de bir yol.'],
      [N, 'Isırıyorsun. Teyze tek eliyle çekiyor, telefon titriyor, görüntü yamuk. “Olmadı” diyor. “Bir daha.” Simidin yarısı gidiyor. Üçüncüde oluyor.'],
      [N, 'Hemşire bankodan bakıyor. “Burada çekim yasak” diyor. Sonra sesini alçaltıyor. “Bana da bir tane. Kızım için.”'],
      [N, 'Gamze bu gece ilk defa gülüyor. Kısa. Kaşındaki un yerinde. Bu sefer sol kaşında.']],
      next: 'g1' },

    g1: { set: 'hastane', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Sabah altı. Koridor. Bir otomat. Otomatta kahve, çay, sıcak çikolata. Hepsi aynı düğmeden çıkıyor gibi. Gamze iki kahve alıyor. Biri sıcak çikolata çıkıyor.'],
      [N, 'Pencerenin önüne oturuyorsunuz. Dışarıda gün ağarıyor. Otoparkta bir ambulans, bir martı ambulansın tepesinde.'],
      [N, 'Hastanenin bahçesinde, kapının önünde sarı bir şey. Gece ambulansın peşinden koşan köpek. Kapının önünde oturuyor, bir kere bile kalkmamış.', 'ucu_sakla'],
      [N, 'Gamze kahvesine bakıyor. Bir yudum. Sonra ikinci yudumda bardağı indiriyor. Omuzları titriyor. Ses yok. Hiç ses yok.'],
      [N, 'Altı yıl bir otopark rampası. İki yıl bir fırın. Dört gün bir kuyruk. Bir gece bir ambulans. Gamze bunların hepsini omuzlarında taşıyor ve şimdi omuzlar titriyor.'],
      [N, 'Kahve bardağı Gamze’nin elinde sallanıyor. Yanında oturuyorsun. Aranızda bir otomat kahvesi kadar mesafe. Ne yapacaksın?']],
      ipucu: 'Bir koridor, bir otomat, sessiz bir ağlama. Ne yaptığın, bu hikâyenin sonunda kimin kaşındaki unu kimin sileceğine bir adım daha.',
      choices: [
        { t: 'Kahveyi elinden al, yere bırak. Ona sarıl.', to: 'g1b', set: 'gamze_saril', guven: { gamze: +1 } },
        { t: 'Bir şey söyleme. Yanında otur. Sadece otur.', to: 'g1b', set: 'gamze_bosluk' }] },

    g1b: { set: 'hastane', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Kahveyi yere bırakıyorsun. Kollarını açıyorsun. Gamze bir saniye duruyor. Sonra başını omzuna koyuyor. Sesi şimdi geliyor. Kısa, boğuk. Sonra geçiyor.', 'gamze_saril'],
      [N, 'Omzunda un kokusu. Gamze geri çekilince omzunda beyaz bir iz kalıyor. Gamze görüyor. Gülüyor, ağlarken. “Seni de unladım” diyor.', 'gamze_saril'],
      [N, 'Yanında oturuyorsun. Bir şey söylemiyorsun. Gamze’nin omuzları yavaş yavaş duruyor. Kahvesinden bir yudum alıyor. “Teşekkürler” diyor. “Konuşsaydın ağlardım. Konuşmadın, ağladım. Aynı şey.”', 'gamze_bosluk'],
      [N, 'Gamze cebinden telefonunu çıkarıyor. Bir mesaj. Altın Başak. “Babanızın sağlık durumunu öğrendik. Geçmiş olsun. Teklifimiz hâlâ geçerli. Pazartesi saat on dörtte bekliyoruz.”'],
      ['gamze', 'Babamın sağlık durumunu öğrenmişler. Gece üçte. Kimden? Hastaneye kimse gelmedi. Sadece sen geldin.'],
      [N, 'Gamze telefonu ters çeviriyor. “Kadıköy’e gideceğim demiştin” diyor. “Git. Ben buradayım. Babam uyanınca sana ekmek sorar. Ne diyeyim?” “Yolda yiyor de.”']],
      next: 'g1c' },

    g1c: { set: 'iskele', mood: 'safak', on: [], lines: [
      [N, 'Sabah sekiz buçuk. Beşiktaş iskelesi. Bir hafta önce burada bir köpek ekmeğini çaldı. Bugün elinde hastaneden kalan yarım simit var.'],
      [N, 'Bir martı korkuluğa konuyor. Sana bakıyor. Simide bakıyor. Sana. Simide. Martılar bir şey planlarken böyle bakar.'],
      [N, 'Bir saniye. Kanat sesi. Simit yok. Martı denizin üstünde, simit gagasında, zafer turu atıyor.'],
      [N, 'Yanında bir turist. Kırmızı şapka, kocaman bir telefon. Hepsini çekmiş. Gülmekten iki büklüm. “Again!” diyor. Sonra Türkçe deniyor: “Bir daha!”'],
      [N, 'Turist ekranı gösteriyor. Sen, ağzın açık, elin boş. Martı kadrajın tepesinde. Yeni bir video. Yeni bir sabah. Aynı iskele. Ne yapacaksın?']],
      ipucu: 'Bir martı, bir simit, kırmızı şapkalı bir telefon. Ne yaptığın, internetin seni ikinci kez nasıl tanıyacağını değiştirir.',
      choices: [
        { t: 'Turiste koş. “Sil şunu! Delete, please!”', to: 'g1d', set: 'turist_sil' },
        { t: 'Boş elini kaldır, poz ver: “Ucunu da yedi!”', to: 'g1d', set: 'turist_poz' }] },

    g1d: { set: 'iskele', mood: 'safak', on: [], lines: [
      [N, 'Sen “delete” diyorsun, turist “delicious” anlıyor. Simitçiyi gösteriyor. Sonunda anlıyor, siliyor. Çöp kutusundan da. Teselli olarak sana bir sakız veriyor. Naneli.', 'turist_sil'],
      [N, 'Boş elini kaldırıp martıyı gösteriyorsun. “Ucunu da yedi!” Martı tam o anda kadraja geri dönüyor, simit hâlâ gagasında. Turist kalbini tutuyor. “Perfect.”', 'turist_poz'],
      [N, 'Vapurun düdüğü. Kadıköy vapuru. Koşuyorsun. Martı da aynı vapura doğru uçuyor. Belki o da Kadıköy’de biriyle buluşacak.']],
      next: 'g2' },

    g2: { set: 'vapur_guverte', mood: 'safak', on: [], lines: [
      [N, 'Sabah dokuz. Beşiktaş-Kadıköy vapuru. Pazar. Güvertede bisikletliler, köpekli bir çift, simit atan çocuklar. Martılar pazar vardiyasında.'],
      [N, 'Telefonda Hesap Kitap Mizah’ın gece paylaşımı. Senin yüzün, stüdyo ışığında. Altında tek kelime: “Doğru.” Üç milyon izlenme.', 'canli_dogru'],
      [N, 'Yorumlar: “Canlı yayında yalan söylemeyen ilk insan.” “Ekmeğin ucunu da gerçek yedi.” “Bu bir dürüstlük devrimi.” Biri: “Sıkıcı.” Ona da on bin beğeni.', 'canli_dogru'],
      [N, 'Telefonda Hesap Kitap Mizah’ın gece paylaşımı. Senin yüzün, stüdyo ışığında. Altında tek kelime: “Kurgu.” Dört milyon izlenme.', 'canli_kurgu'],
      [N, 'Yorumlar: “Kandırıldık.” “Ucunu da yalan ettiniz.” “Köpek de mi oyuncuydu?” Bir etiket yükseliyor: “Ucunu Da Yalan.” Senin cümlen ters dönmüş, sana geri gelmiş.', 'canli_kurgu'],
      [N, 'Telefonda Hesap Kitap Mizah’ın gece paylaşımı. Doruk’un yüzü. Altında tek kelime: “Sadık.” İki milyon izlenme. Yorumlarda insanlar Pamuk’a bir hayran sayfası açmış.', 'doruk_sadik'],
      [N, 'Telefonda Hesap Kitap Mizah’ın gece paylaşımı. Doruk’un yüzü. Altında: “Kurgu, dedi.” Yorumlar ikiye bölünmüş. Yarısı Doruk’a dahi diyor, yarısı yalancı. Kimse sana bir şey demiyor. Sen artık dekorsun.', 'doruk_kurgu'],
      [N, 'Telefon çalıyor. Müjgan Hanım. Pazar sabahı. Müjgan Hanım pazar sabahı kimseyi aramaz.'],
      [N, '“Viral Medya’nın avukatı son ihtarı gönderdi” diyor. Sesi düz. “Videoyu bugün saat on sekize kadar kaldırmazsam elli bin lira tazminat davası. Bir de adımı açıklayacaklarmış. Sayfanın arkasındaki kişiyi. Necdet Bey’e, şirkete, herkese.”'],
      [N, '“Bir milyon yüz bin kişi” diyor. “Altı yıl. Ne yapayım? Size soruyorum. Bu videonun sahibi sizsiniz. Bana kalırsa.”']],
      ipucu: 'Altı yıllık bir sayfa, elli bin liralık bir ihtar. Ne söylediğin, bu kadının bir gün kendi sesiyle kimin karşısına çıkacağını belirler.',
      choices: [
        { t: '“Kaldırmayın. Videonun sahibi benim, ben arkanızdayım. Adınızı açıklarlarsa ben de açıklarım.”', to: 'g2b', set: 'mujgan_dur', guven: { mujgan: +1 } },
        { t: '“Kaldırın. Başınız yanmasın. Bu benim yüzüm, sizin işiniz değil.”', to: 'g2b', set: 'mujgan_kaldir' }] },

    g2b: { set: 'vapur_guverte', mood: 'safak', on: [], lines: [
      [N, 'Telefonda uzun bir sessizlik. Sonra Müjgan Hanım’ın nefesi. “Peki” diyor. “Bekliyorum o zaman. On sekizi bekliyorum.” Bir şey daha: “Sağ olun.” Kapatıyor. On bir yılda üçüncü teşekkür.', 'mujgan_dur'],
      [N, 'Telefonda kısa bir sessizlik. “Haklısınız” diyor Müjgan Hanım. “Benim işim değil.” Sesi daha da düzleşiyor. Kapatıyor. Bir dakika sonra video sayfadan kalkıyor. Bir milyon yüz bin kişi bir boşluğa bakıyor.', 'mujgan_kaldir'],
      [N, 'Kadıköy yaklaşıyor. Haydarpaşa’nın kuleleri. İskelede kalabalık. Kalabalığın kenarında, bir direğe yaslanmış, kapüşonlu biri. Boynunda kablolu kulaklıklar.']],
      next: 'g3' },

    g3: { set: 'iskele', on: ['berk'], lines: [
      [N, 'Kadıköy iskelesi. Berk kapüşonunu indirmiyor. Seni görünce elini kaldırıyor, yarım. Yanında kimse yok. Doruk yok. Tuna yok. Siyah araba yok.'],
      ['berk', 'Doruk yok değil mi? Söz vermiştin. Yani söz vermedin, ama gelmedi. Tamam.'],
      [N, 'Berk yürümeye başlıyor. Moda’ya doğru. Sahilden. Arkasından yürüyorsun. Konuşmuyor. Kadıköy’ün pazar kalabalığı aranızdan akıyor.'],
      [N, 'Bir çay ocağı. Moda sahilinde, kayalıkların yanında. Dört tabure, bir semaver. Çaycı seni tanıyor, bir şey demiyor. Pazar.']],
      next: 'g3b' },

    g3b: { set: 'sokak', on: ['berk'], lines: [
      [N, 'Kadıköy çarşısı. Balıkçılar, turşucular, bir kitapçı. Berk bir kitapçının vitrininde duruyor. Sinema kitapları. Bir tanesinin kapağında bir kamera, eski, makaralı.'],
      ['berk', 'Film okuluna gittim bir yıl. Bıraktım. Para. Annem Bağcılar’da ütü yapıyor, başkalarının gömleklerini. Ben de başkalarının videolarını çekiyorum. Aynı iş.'],
      [N, 'Berk vitrinden ayrılmıyor. Camda kendi yansıması, boynunda kablolu kulaklık. “Bu kulaklık babamındı” diyor. “Kablolu. Pili bitmez. Babam da bitmezdi. Sonra bitti.”'],
      [N, 'Bir turşucu iki bardak turşu suyu uzatıyor. “Ucunu da yedim” diyor, sana. Sonra Berk’e: “Sen de kameraman değil misin? Arkada duran?” Berk donup kalıyor. Biri onu tanıdı. Kadrajın dışından.'],
      [N, 'Berk turşu suyunu bir dikişte içiyor. Yüzü buruşuyor. Bir şey daha buruşuyor, içinde. Yürümeye devam ediyor. Moda’ya. Sahilde bir çay ocağı.']],
      next: 'g4' },


    g4: { set: 'kafe', on: ['berk'], tepki: [{ satir: 0, secenekler: [{ t: 'Anlat. Dinliyorum.', y: 1, cevap: 'Kimse dinlemez beni.' }, { t: '(çay koy)', y: 0 }, { t: 'Kısa kes.', y: -1, ifade: 'kizgin', cevap: 'Kısa keserim. Hep kısa kestim.' }] }], lines: [
      ['berk', 'Pazartesi akşamı videoyu Hesap Kitap’a gönderdim. Tamam. Biliyorsun. Saat dokuzu on geçe biri yazdı. Tuna. Nasıl buldu, bilmiyorum. “Ham dosya ve bütün haklar. Yirmi bin.”'],
      ['berk', 'Yirmi bin. Annem Bağcılar’da, kira dokuz. Ben Doruk’tan ayda dört alıyorum. Bazen. Yirmi bin bana beş ay demek. Bir de dedi ki: “Bundan sonra bütün videolarda isminin yazılacağı bir iş.”'],
      [N, 'Berk çayını karıştırıyor. Şekersiz. Kaşık bardağa çarpıyor. Durmadan.'],
      ['berk', 'Beş bin ödedi. Kalanı “sözleşme imzalanınca” dedi. Kimin sözleşmesi? Senin. Sen imzalamazsan bana para yok. Bir de bir kâğıt imzalattı bana. “Hiç kimseye konuşmayacağım.” Konuşursam dava.'],
      [N, 'Berk telefonunu çıkarıyor. Ekranı çatlak. Bir galeri açıyor. Bir video. Yirmi bir dakika. “Bütün sabah” diyor. “Kesilmemiş. Sesler dahil.”'],
      [N, 'Video oynuyor. Sekiz sıfır üç. Saat damgası köşede. İskele. Doruk’un sesi. Senin sesin. “Ucunu da yedim.” Köpek. Sonra telefon bir cebe giriyor, görüntü kararıyor, ses devam ediyor.'],
      [N, 'Karanlıkta Doruk’un sesi soruyor: paylaşabilir miyim. Senin cevabın. Ve hemen ardından, çok yakından, bir fısıltı. Berk’in fısıltısı: “Bu para eder.”'],
      [N, 'Berk videoyu durduruyor. Başını kaldırmıyor. “Duydun” diyor. “Ben de duydum. Her gece duyuyorum.”'],
      ['berk', 'Dün gece televizyonda Doruk’u gördüm. Bana bir kere bile “Kamera: Berk” yazmadı. Ama sahnede, bütün Türkiye’nin önünde… Neyse. Kayıt senin. İstersen. Ama bir şey söyle bana önce.'],
      [N, 'Berk’in kulaklıkları boynunda. Kablolu. Bir tanesi kopuk, bantla yapıştırılmış.', 'berk_bastir'],
      [N, 'Berk çay bardağını iki eliyle tutuyor. Perşembe gecesi uzattığın ayranın kapağını cebinde taşıyor. Görüyorsun. Bir ayran kapağı.', 'berk_dinle'],
      [N, 'Ne söyleyeceksin?']],
      ipucu: 'Yirmi bir dakika, bir fısıltı, bir çocuk. Ona ne söylediğin, elindeki kayıtla birlikte neyi daha vereceğini belirler.',
      choices: [
        { t: '“Kimseye söylemem. Doruk’a da sen söyle. Kendi sesinle. Seni affediyorum.”', to: 'g4b', set: 'berk_affet', delil: ['ham', 'dm'] },
        { t: '“Kaydı ver. Yoksa ilk davayı ben açarım. Tuna’dan önce.”', to: 'g4b', set: 'berk_tehdit', delil: 'ham', guven: { doruk: +1 } }] },

    g4b: { set: 'kafe', on: ['berk'], lines: [
      [N, 'Berk başını kaldırıyor. Gözleri kızarık. “Affediyor musun?” diyor. “Neden?” Cevap vermiyorsun. Berk telefonunu sana uzatıyor. Kaydı gönderiyor. Sonra bir ekran görüntüsü daha.', 'berk_affet'],
      [N, 'Ekran görüntüsü: Tuna’yla yazışma. “Ham dosya ve bütün haklar. Yirmi bin.” Tuna: “Anlaştık. Hesabı biz açarız, sen karışma.” Saat yirmi bir on. Pazartesi.', 'berk_affet'],
      ['berk', 'Hesap. “Hesabı biz açarız.” Sahte hesap. Resmi hesap. Ne diyorsan. Onlar açtı. Ben açmadım. Ama ben… ben de karışmadım.', 'berk_affet'],
      [N, 'Berk’in yüzü sertleşiyor. Sonra çöküyor. Telefonu masaya koyup kaydı sana gönderiyor. Kalkıyor. “Mesajları göndermem” diyor. “Mesajlar benim. Onlar beni hapse sokar.” Kapüşonunu çekip gidiyor.', 'berk_tehdit'],
      [N, 'Kayıt telefonunda. Yirmi bir dakika. Saat damgası: Pazartesi, sekiz sıfır üç. Başvuru: Salı, sekiz on iki. Bir gün, dokuz dakika.'],
      [N, 'Çaycı bardakları topluyor. Berk’in bardağına bakıyor. İçmemiş. “Gençler çay içmiyor artık” diyor. Kimse cevap vermiyor. Deniz cevap veriyor, kayalara bir dalga.']],
      next: 'g4c' },

    g4c: { set: 'sokak', on: [], lines: [
      [N, 'Öğlen. Moda’dan çıkan yokuşta bir pet şop. Camında bir akvaryum, içinde tek bir balık. Tabelada adı yazıyor: “Patron.”'],
      [N, 'Ucu’ya bir tasma lazım. İçeri giriyorsun. Rafın en önünde parlak bir paket. Sarı bir köpek, boynunda ördekli fular. “UCU Premium. Ekmek Kırıntılı Mama. Lisanslı Ürün.”'],
      [N, 'Paketi çeviriyorsun. Arkada küçücük harfler: “Marka sahibi: Viral Medya İletişim Ltd.” Sınıf otuz bir. Memur Bey’in ekranındaki satır, şimdi bir rafta.'],
      [N, 'Tezgâhtaki çocuk paketi gösteriyor. “En çok satan bu” diyor. “Köpekler yemiyor ama. Sahipleri alıyor, fotoğrafını çekiyor, geri getiriyor.”'],
      [N, 'Paket iki yüz kırk lira. Yanında kâğıt bir torba, üstünde tükenmez kalemle: “Köpek maması. Tavuklu. Mahalle işi.” Kırk lira. Ne alacaksın?']],
      ipucu: 'Parlak bir paket, kâğıt bir torba. Seçtiğin, bu akşam barınakta cebinde ne taşıyacağını belirler.',
      choices: [
        { t: 'Lisanslı paketi al. Fişini sakla.', to: 'g4d', set: 'mama_al' },
        { t: 'Mahalle işi torbayı al.', to: 'g4d', set: 'mama_sade' }] },

    g4d: { set: 'sokak', on: [], lines: [
      [N, 'Kasadan fiş uzuyor. “UCU Premium. İki yüz kırk lira.” Fişi katlayıp cüzdanına koyuyorsun. Müjgan Hanım görse gurur duyardı. Her fiş bir delildir.', 'mama_al'],
      [N, 'Çocuk torbanın ağzını düğümlüyor. “Akıllı seçim” diyor. “Patron da bunu yiyor.” Akvaryumdaki balığı gösteriyor. Balık köpek maması yemez. Yine de inanıyorsun.', 'mama_sade'],
      [N, 'Bir de kırmızı tasma. Doksan lira. Cebine koyuyorsun. Sarıyer’e iki vasıta var. Bir köpek bekliyor. Ya da beklemiyor. Köpekler bunu belli etmez.']],
      next: 'g5' },

    g5: { set: 'sariyer_barinak', mood: 'gergin', on: [], lines: [
      [N, 'Akşamüstü beş. Sarıyer. Geçici bakımevi. Bir tel örgü, kırk kulübe, kırk havlama. Bir de bir ofis, konteyner. Konteynerin kapısında bir not: “Sahiplendirme görüşmesi: 3417.”'],
      [N, 'Ucu’yu hastanenin bahçesinden aldın, öğlen. Gamze’nin arabasıyla. Ucu arka koltukta Hamdi Usta’nın önlüğüne sarılı oturdu, bütün yol camdan baktı.', 'ucu_sakla'],
      [N, 'Ucu’yu evden getirdin. Taksiyle. Annen kapıda “mamasını unutma” dedi. Mamasını unutmadın. Ucu bütün yol başını dizine koydu.', 'ucu_sahip'],
      [N, 'Ucu dört gündür burada. Bir kulübede, üç bin dört yüz on yedi numaralı. Seni görünce tel örgüye atılıyor, kuyruğu bir pervane.', 'ucu_git'],
      [N, 'Konteynerin içinde biri daha var. Yirmi iki, yirmi üç yaşında. Yaka kartı. Viral Medya. Asansörün önündeki masada oturan çalışan. Kahvesini bırakıp ekranı kapatan.'],
      [N, 'Elinde bir dosya. Dosyanın üstünde: “Sahiplendirme Başvurusu · Başvuru sahibi: Viral Medya İletişim Ltd. adına İrem Ak.” Bir de elinde küçük bir poşet. İçinde somon. Paşa’nın somonu.'],
      [N, 'Veteriner hekim konteynerden çıkıyor. Elli yaşlarında, kısa saçlı, önlüğünde bir kedi tüyü. “Yasa basit” diyor. “Sahiplenen, bakar. Ama şirket köpek sahiplenemez. Bir kişi sahiplenir. Siz kendi adınıza mı, şirket adına mı?”'],
      [N, 'İrem yutkunuyor. “Şirket adına” diyor. Sonra: “Yani, benim adıma. Ama şirket için.” Veteriner kaşını kaldırıyor.']],
      next: 'g6' },

    g6: { set: 'sariyer_barinak', mood: 'gergin', on: [], lines: [
      [N, 'Veteriner Ucu’nun tasmasını çözüyor. “Bir şey deneyelim” diyor. “İkiniz iki uçta durun. Köpek kime giderse, onunla konuşuruz önce. Bilimsel değil. Ama yirmi yıllık.”'],
      [N, 'İrem bir uçta. Somonu çıkarıyor. Kokusu bütün bakımevine yayılıyor. Kırk köpek birden susuyor.'],
      [N, 'Sen öbür uçta. Cebinde ne var? Bir ekmek ucu. Sabah hastanede Hamdi Usta’nın tepsisinden aldığın fotokopi ekmeğin ucu değil. Fırından, Gamze’nin tezgâhından. Gerçek bir uç.'],
      [N, 'Öbür cebinde UCU Premium’dan bir avuç. Ucu bir an o cebe bakıyor. Hapşırıyor.', 'mama_al'],
      [N, 'Öbür cebinde mahalle işi mamadan bir avuç. Tavuk kokuyor. Gerçek tavuk.', 'mama_sade'],
      [N, 'Ucu ortada. Somona bakıyor. Sana bakıyor. Bir adım somona. Durmuyor. İkinci adım. İrem gülümsüyor. Sonra Ucu duruyor.'],
      [N, 'Ucu dönüyor. Sana doğru yürüyor. Koşmuyor. Yürüyor. Kibar. Ekmeğin ucunu ağzına alıyor. Ortasından değil, ucundan. Sonra ayağının dibine oturuyor.'],
      [N, 'İrem somonu poşete koyuyor. Yüzünde ne mutluluk ne üzüntü. Bir yorgunluk. “Patronum bunu sevmeyecek” diyor. Sonra kısık sesle: “Ben sevdim ama.”'],
      [N, 'Veteriner bir form uzatıyor. “Peki” diyor. “Şimdi nasıl yazıyoruz?”']],
      ipucu: 'Bir köpek seçti. Şimdi sen seçiyorsun. Kimin adının forma yazıldığı, bu köpeğin hayatının nasıl devam edeceğini belirler.',
      choices: [
        { t: 'Kendi adına. Adres: annenin evi. “O artık bizim.”', to: 'g6b', set: 'ucu_sahiplen', guven: { anne: +1 } },
        { t: '“Hamdi Fırını adına. O fırının köpeği. Hamdi Usta’nın.”', to: 'g6b', set: 'ucu_firin', guven: { hamdi: +1 } },
        { t: '“Kimsenin adına değil. Sokak onun evi. Ben gönüllü bakarım.”', to: 'g6b', set: 'ucu_ozgur' }] },

    g6b: { set: 'sariyer_barinak', mood: 'gergin', on: [], lines: [
      [N, 'Formu dolduruyorsun. Adres: annenin evi. Sorumlu: sen. Veteriner annenin imzasını soruyor. Telefonla arıyorsun. Annen hemen açıyor, sanki telefonun başında bekliyormuş.', 'ucu_sahiplen'],
      [N, '“İmzalarım” diyor annen. “Ama bir şartla. Adı Ucu kalsın. Şükran’ın koyduğu ad. Kurşun kalemle yazılmış bir ad silinmez. Mürekkepten bile kalıcıdır.”', 'ucu_sahiplen'],
      [N, 'Formu dolduruyorsun. Sorumlu: Hamdi Fırını, Gamze adına. Gamze’yi arıyorsun. Gamze bir an susuyor. Sonra gülüyor. “Babam uyandı” diyor. “Söyleyeyim mi? Söylüyorum. Baba, fırının bir köpeği var artık.” Arkadan Hamdi Usta’nın sesi: “Hep vardı!”', 'ucu_firin'],
      [N, 'Veteriner seni dinliyor. Sonra başını sallıyor. “Gönüllü bakıcı” diye yazıyor. “Sokakta yaşar, siz bakarsınız, kayıtta sizin adınız durur. Şirkete verilemez artık.” Ucu’nun küpesine dokunuyor. “Bu küpe kalıyor. Bu onun pasaportu.”', 'ucu_ozgur'],
      [N, 'İrem kapıda duruyor. Gitmeden önce dönüyor. “Bir şey söyleyeyim mi” diyor. “Cumartesi Beşiktaş Meydanı’nda bir festival var. Bizim şirket yapıyor. Köpek de programda. Sahnede. Şimdi programda bir boşluk olacak.” Gidiyor.']],
      next: 'g6d' },

    g6d: { set: 'sariyer_sahil', on: [], lines: [
      [N, 'Veteriner kırmızı tasmayı görüyor. Kaşını kaldırıyor. “Hazırlıklıymışsın” diyor. “İlk yürüyüş. Sahile kadar. Beş dakika. Kural bu.”'],
      [N, 'Sarıyer sahili. Ucu ilk otuz metrede kibar. Yanında yürüyor, burnu havada, bir belediye müfettişi gibi. Sonra suyu görüyor.'],
      [N, 'Tasma geriliyor. Kolun uzuyor. Ucu kayalardan suya, sen arkasından. Dizine kadar Boğaz. Ayakkabının içinde Boğaz.'],
      [N, 'Bir balıkçı oltasını kaldırıyor. “Ucunu da yedim değil mi?” diyor. “Bugün ucunu da ıslattın.” Kovasındaki istavritlere gülüyor. İstavritler gülmüyor.'],
      [N, 'Ucu suyun içinde duruyor. Sana dönüyor. Kuyruğu suyu dövüyor, yüzüne sıçratıyor. Bir şey diyor gibi. Hoş geldin. Ya da: sen de gel.'],
      [N, 'Ucu sudan çıkıyor. Tam yanında silkiniyor. Kulaklar, sırt, kuyruk, sırayla. Şimdi ikiniz de aynı derecede ıslaksınız. Balıkçı alkışlıyor. Eşitlik.'],
      [N, 'Uzakta, otoparkta İrem. Poşetteki somonu martılara atıyor. Martılar kavga ediyor. İrem bakıyor. Bu sefer gülüyor.']],
      next: 'g6c' },

    g6c: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Sarıyer’den Beşiktaş’a sahil yolu. Akşam. Deniz koyu, karşı kıyı ışıklı. Bir köpek bir kere seçince insanın kafasından çıkmıyor.'],
      [N, 'Telefonda Gamze’den bir ses kaydı. Arkada hastane gürültüsü. Hamdi Usta’nın sesi: “Ekmek yedi mi? Sor ona, ekmek yedi mi?” Gamze: “Baba, köpek de seçti onu.” Hamdi Usta: “Köpek bilir. Köpek her zaman bilir.”'],
      [N, 'Bir mesaj daha. Doruk: “Berk aradı. Bir şey söyleyecekmiş. Yarın. Yüz yüze. Ne oldu? Sen bir şey mi yaptın?”', 'berk_affet'],
      [N, 'Bir mesaj daha. Doruk: “Berk’in kanalımızdaki bütün videolardan adı silinmiş. Kendisi silmiş. Ne oldu?”', 'berk_tehdit'],
      [N, 'Bir bildirim. Kırmızı şapkalı turist seni etiketlemiş: “Seagull ate the end!” Yedi yüz bin izlenme. Martıya hayran sayfası açılmış. Martı senden hızlı büyüyor.', 'turist_poz'],
      [N, 'Martı videosu yok. Sabah iskelede olan iskelede kaldı. Bu hafta ilk defa bir şey sadece senin.', 'turist_sil'],
      [N, 'Pencereden İstinye’nin koyu geçiyor. Bir tekne ışıklarını yakıyor. Ellerin hâlâ biraz un, biraz somon, biraz köpek kokuyor. Ayakkabıların hâlâ Boğaz.']],
      next: 'g7' },


    g7: { set: 'ev', mood: 'gece', on: ['anne'], son: true, lines: [
      [N, 'Gece dokuz. Ev. Annen salonda. Ucu halının ortasında, sırtüstü, dört ayağı havada. Yeni evinde ilk gecesi.', 'ucu_sahiplen'],
      [N, 'Gece dokuz. Ev. Annen salonda. Pencereden aşağı bakıyor. Ucu fırının sokağına gitmiş, kepengin önüne yatmış. Kapıda Gamze’nin notu: “Usta dinleniyor. Köpek nöbette.”', 'ucu_firin'],
      [N, 'Gece dokuz. Ev. Annen salonda. Pencereden aşağı bakıyor. Ucu apartmanın önünde, Şükran Teyze’nin tabağının başında. Sonra kalkıp çarşıya doğru yürüyor. Kendi turunu atıyor.', 'ucu_ozgur'],
      [N, 'Ayakkabıların kapının önünde. İçlerinden hâlâ Boğaz damlıyor. Annen içlerine gazete dolduruyor. Bugünkü gazete. Üçüncü sayfada sen varsın. Annen o sayfayı buruşturmadan, katlayıp ayrı koyuyor.'],
      [N, '“Yüzüne basılmasın” diyor annen. “Ayakkabı bile olsa.” Sonra gazetenin kalanını ayakkabılara tıkıyor. Ekonomi sayfası. Ona basılabilir.'],
      [N, 'Annen sana bir tabak uzatıyor. Menemen. Pazartesi sabahından beri ilk menemen. Bu sefer ekmek var.'],
      [N, 'Telefonun titriyor. Necdet Bey: “Yarın akşam yedi elli beş. Ana haberden önce. Reklam yayında. Herkesi topla, izleyin.”'],
      [N, 'Sonra Tuna. Yeni bir görsel. Bir afiş. Beşiktaş Meydanı, kartal heykeli, dev bir sahne. “UCUNU DA YEDİM FESTİVALİ · Cumartesi · Ana sponsor: Altın Başak · Yeni ürün lansmanı: Ucunu Da Yedim Ekmeği.”'],
      [N, 'Afişin altında küçük harflerle: “Konuk: Doruk · Sokağın Yönetmeni.”', 'doruk_kurgu'],
      [N, 'Tuna’dan mesaj: “Sahnede yerin hazır. Gelmezsen yerine Ufuk çıkar. Ufuk iyi çocuk. Ucunu da yiyebiliyor artık.”']],
      gelecek: 'Pazartesi sabah dörtte yanan bir taş fırın, akşam yedi elli beşte bir reklam, saat on dörtte imzalanacak bir sözleşme; bir de fırının bodrumunda uyuyan bir usta.' }
  }
};
