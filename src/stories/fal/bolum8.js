import { N } from '../_ortak.js';

// Fincandaki Büyü · 1. sezon · Bölüm 8: "Hastane"
// Biçim: src/stories/yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: cuma şafağı hastane koridoru, anneanne kapıda -> odada iki sandalye, Saniye ile Nermin -> okulda Nurhan Hoca'nın
// büyüsüz sınavı -> hastane kantininde Ece ve Arda -> akşam Gümüş Fincan'da Lâl Hanım'la yüzleşme -> gece Nermin eve getirilir,
// yeşil kapıda Kaan -> gece yarısı kese yok.
// Bitiş (son: true): anneanne keseyi alıp Nermin'in mutfağında bakır cezveyle dilemiştir: "Nermin uyansın." Nermin uyanır.
// Anneannenin bedeli o gün en çok söylediği kelime: "kuzum". Artık oyuncuya kuzum diyemez.
//
// Kanon (bu bölümde açılır): "Hiç gitmesin" Nermin'i bahçeden çıktığı an bırakmaz; uzaklaştıkça nabzı düşer, doktorlar bir şey
// bulamaz. Lâl Hanım perşembe gecesi Nermin'in kapısını açmış, yelekten aldığı gümüş düğmeyi onun avucuna koymuştu
// ("Saniye yarı yolda seni bekliyor"); Saniye'yi suçlu göstermek için. Lâl'in yeni teklifi: cumartesi gecesi bakır cezveyi
// gönüllü verirsen Kaan'ın kelimesini (oyuncunun adını) ve Nermin'in çizgisini geri veririm. Lâl'in kendi isteği hâlâ söylenmez.
//
// Mekânlar: hastane, okul, gazino, sokak.
// Karakterler (bu bölümün cast'ı): nermin, hoca, arda, lal.
//
// Önceki bölümlerden okunan bayraklar: nermine_el, nermine_bekle, kaani_uyar, opucuk, cumartesiden_sonra, hayir_dedin, ates_kaan,
//   ates_arda, ates_ece, anneye_leman, leman_sakla, ece_babaya, ece_kafede, ece_yalniz, lale_acima, lale_ofke, program_al,
//   negatif_al, telefonla_cek, adimi_geri, orta_kalsin, kaana_sitem, hocaya_okudu, hoca_siir, anneye_ocak, ece_arda,
//   soylenmeyen, lal_olmaz, kuzen_baris, telveye_yaz.
// Bu bölümün bayrakları:
//   anneyi_iceri / kaanla_kal / doktora_sor         hastane koridoru
//   sarki_soyle / kagit_uzat / odadan_cik           odada iki kadın
//   sinava_gir / hocaya_anlat / sinavi_birak        büyüsüz sınav
//   hoca_yaninda / hoca_ortada                      Hoca'nın sorusu
//   ece_ocakta / ece_once / arda_cesaret            kantinde Ece ve Arda
//   amca_soyle / amca_birak                         nişanlı amca (pirincin kapısı sınanır)
//   lal_leman / lal_dugme / lal_hayir               gazinoda Lâl
//   teklif_dusun / teklif_ret                       Lâl'in yeni teklifi
//   kaana_saril / kaanla_otur2 / kaani_yolla        gece yeşil kapı
// Güven/ilişki: anne, ece, kaan, defne, arda.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0ddd6, ek: ['topuz', 'baston'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] },
  arda: { ad: 'Arda', renk: 0x8a3b1e, sac: 0x2b1a10, ek: ['onluk', 'pantolon'] },
  lal: { ad: 'Lâl Hanım', renk: 0x23304f, sac: 0xc9cdd6, ek: ['topuz', 'orkide', 'ceket'] }
};

export const bolum8 = {
  start: 'i1',
  nodes: {
    i1: { set: 'hastane', bolum: 'Bölüm 8 · Hastane', mood: 'safak', on: ['kaan', 'anne'], lines: [
      [N, 'Hastanelerde sabah, bir yerden değil her yerden gelir. Koridorun ucundaki pencereden, kapıların altından, hemşirenin taşıdığı tepsideki çaydan. Saat altı.'],
      [N, 'Koridor uzun, yeşil boyalı, yarısına kadar fayans. Plastik sandalyeler yan yana dizilmiş. Bir tanesinde Kaan oturuyor; dizleri göğsünde, başı dizlerinde. Ceketini çıkarmış, yanındaki sandalyeye bırakmış. Senin için.'],
      [N, 'Gece buraya ambulansla geldin, Nermin Hanım’ın elini bırakmadan. Elin hâlâ onun elinin şeklini taşıyor gibi. Parmakların sızlıyor.', 'nermine_el'],
      [N, 'Gece buraya bir taksiyle geldin, pijamanın üstüne montla. Taksici yolda hiç konuşmadı, yalnızca bir kere aynadan sana bakıp “Geçmiş olsun” dedi. Kime, bilmeden.', '!nermine_el'],
      [N, 'Kapıyı kilitlemesini sen söylemiştin. Kaan bunu sana bir kere bile hatırlatmadı. Ama gece boyunca üç kere cebini yokladı. Anahtar hâlâ yok.', 'kaani_uyar'],
      [N, 'İskelenin ucundaki öpücük. Yalnızca bir an. Dün gece. Bir ömür önce. Kaan başını kaldırıp sana bakıyor ve gözlerinde o an hâlâ duruyor, yorgunluğun altında, ince bir ışık gibi.', 'opucuk'],
      [N, 'Cumartesiden sonra demiştin. Söz. Kaan bu sabah o sözü bir kere bile anmıyor. Ama ceketini yanındaki sandalyeye bırakmış. Senin için. Söz tutmanın başka, sessiz, ceketli, uykusuz, sıcak bir yolu.', 'cumartesiden_sonra'],
      [N, 'Ona hayır demiştin. İskelenin ucunda. Kaan bu sabah ceketini sana uzatıyor yine de. “Hayır diyebilirsin” diyor. “Ama üşüyorsun.”', 'hayir_dedin'],
      [N, 'Yoğun bakımın kapısında bir kadın duruyor. Mor hırka. Gece giydiği ayakkabılar. Elinde bir çanta. Kapının camından içeri bakıyor ve içeri girmiyor.'],
      [N, 'Anneannen. Elli yıl sonra yokuşu inmiş, bir taksiye binmiş, şehrin öbür ucuna gelmiş. Ve şimdi bir kapının önünde, camın arkasındaki yatağa bakıyor. Bir adım. Kapı açık. Giremiyor.'],
      [N, 'Kaan sana fısıldıyor: “Gece ikiden beri orada. Oturmadı. Hemşire sandalye getirdi, oturmadı. Su getirdi, içmedi. Sadece bakıyor.”'],
      [N, 'Koridorun karşı duvarında bir otomat var. İçinde sıra sıra bisküvi, çikolata, bir de en altta, plastik bardaklarda, makine kahvesi. Sade, şekerli, sütlü. Orta yok. Kaan bir ara kalkıp ikisine para atmış; ikisi de bardakta soğumuş, dokunulmamış.'],
      [N, 'Kaan’ın defteri sandalyenin altında, açık. Gece çizmiş. Bir yatak, bir monitör, iki sandalye. Bir sandalyede biri oturuyor; mor hırka. Öteki boş. Çizimin altında: Babaannem uyanınca ilk kimi görmeli?'],
      [N, 'Doktor koridorun öbür ucundan geliyor. Elinde bir dosya. Yüzünde, hiçbir şey bulamamış bir doktorun yüzü. Kaan ayağa kalkıyor.'],
      ['kaan', 'Doktor bir şey bulamıyor. Kalbi iyi, kafası iyi, her şeyi iyi. Ama nabzı her saat biraz düşüyor. Sonra kendiliğinden düzeliyor. Sonra yine düşüyor. Dalga gibi.'],
      [N, 'Hiç gitmesin. Kelimesi kelimesine. Elli yıl önce bir fincana söylenmiş iki kelime, şimdi bir monitörün yeşil çizgisinde. Bir dalga gibi. Nermin Hanım bahçeden ne kadar uzaksa, dalga o kadar derin.'],
      [N, 'Anneannen kapının camından dönüp sana bakıyor. Bir şey istiyor. Ne istediğini kendisi de bilmiyor. Elleri çantanın sapında, beyazlamış.']],
      ipucu: 'Koridorda üç kişi bir şey bekliyor. Anneanneni içeri sokarsan elli yıllık bir eşiği aşarsın; Kaan’ın yanında kalırsan onu yalnız bırakmazsın; doktora gidersen büyünün izini tıbbın içinde ararsın.',
      choices: [
        { t: 'Anneannenin koluna gir: “Birlikte girelim. Ben eşiği tutarım.”', to: 'i1b', set: 'anneyi_iceri', guven: { anne: +1 }, toast: 'Anneannen gözlüğünü çıkardı.' },
        { t: 'Kaan’ın yanına otur, ceketini omzuna al', to: 'i1b', set: 'kaanla_kal', guven: { kaan: +1 } },
        { t: 'Doktorun peşinden git: “Nabzı ne zaman düzeliyor? Tam olarak ne zaman?”', to: 'i1b', set: 'doktora_sor', guven: { defne: +1, anne: +1 } }] },

    i1b: { set: 'hastane', mood: 'safak', on: ['anne', 'nermin'], lines: [
      [N, 'Anneannenin koluna giriyorsun. Kolu ince, hırkanın altında titriyor. Eşiğin önünde bir an duruyorsunuz. Sonra bir adım. Kapının içindesiniz. Anneannen gözlüğünü çıkarıyor ve silmiyor; elinde tutuyor.', 'anneyi_iceri'],
      [N, 'Kaan’ın yanına oturuyorsun. Ceketi omzuna alıyorsun. Kaan başını omzuna yaslıyor. Bir dakika. İki. Uyuyor. Gece boyunca uyumamış biri, bir omuz bulunca hemen uyur.', 'kaanla_kal'],
      [N, 'Kaan uyurken koridorun öbür ucunda anneannen kendi kendine kapıyı itiyor. İçeri giriyor. Yalnız. Senin yardımın olmadan. Bunu görüyorsun ve kıpırdamıyorsun. Kaan’ın başı omzunda.', 'kaanla_kal'],
      [N, 'Doktora soruyorsun. Doktor sana bakıyor, bu soruyu bir çocuktan beklemiyor. Dosyayı açıyor. “Gece ikiden beri her saat başı düşüyor” diyor. “Üç kere düzeldi. Üçü de aynı anda: biri pencereyi açtığında.”', 'doktora_sor'],
      [N, 'Pencere. Yoğun bakımın penceresi kuzeye bakıyor. Kuzeyde, şehrin öbür ucunda, bir yokuş, bir bahçe, bir limon ağacı. Nermin Hanım’ın bedeni pencereye dönüyor gibi. Eve.', 'doktora_sor'],
      [N, 'Doktordan dönerken anneannen içeri girmiş. Kendisi. Kapıyı itmiş. Arkasından bakıyorsun; camın arkasında, yatağın yanında, ayakta.', 'doktora_sor'],
      [N, 'Oda küçük. Bir yatak, bir monitör, bir pencere. Yatağın iki yanında iki sandalye. Biri boş, biri boş. Hemşire gece iki sandalye koymuş. Neden iki, kimse sormamış.'],
      [N, 'Nermin Hanım yatakta. Gözleri kapalı. Saçı topuzundan çözülmüş, yastığa yayılmış; gümüş, uzun, bir nehir gibi. Bileğinde iki mavi boncuk. Monitörün yeşil çizgisi tepeler çiziyor, alçalıyor, yeniden tepeler.'],
      [N, 'Anneannen sandalyelerden birine oturuyor. Elli yıl sonra. Aynı odada. Nermin’in yüzüne bakıyor. Uzun uzun. Bir fotoğrafa bakar gibi değil. Bir pencereden. Yakından.'],
      ['anne', 'Nermin. Hâlâ inatçısın. Bak, gene sen kazandın. Ben indim, sen indin, ikimiz de indik. Sen daha aşağı indin. Hep yüksek yerde sen tutardın, hep alçak yerde de sen.'],
      [N, 'Anneannen elini uzatıyor, Nermin Hanım’ın elinin üstüne koyuyor. Monitördeki çizgi bir an duruyor gibi; sonra bir tepe çiziyor, daha yüksek. Sonra yine düşüyor.'],
      ['anne', 'Sana bir şey söylemem lazım. Elli yıldır söylemem lazım. Ağzımın ucunda. Bir kelime. Bir…'],
      [N, 'Anneannenin dudakları kelimenin şeklini alıyor. Bir kere. İki. Ses yok. Lâl Hanım’ın rafında, koyu telveli bir şişenin içinde, o kelime elli yıldır duruyor. Anneannen bunu biliyor. Yine de deniyor.'],
      [N, 'Pazar gecesi o şişeyi kendi gözünle görmüştün. Özür. S. Koyu, elli yıllık. Şimdi anneannenin ağzındaki boşluğun tam o şişenin şeklinde olduğunu görüyorsun.', 'sise_gordu'],
      [N, 'Anneannen sana bakıyor. Gözlerinde bir şey istiyor. Ne istediğini bu sefer biliyor.']],
      ipucu: 'Anneannen söyleyemediğini söylemek istiyor. Şarkıyı söylersen eski bir dili konuşursun; kâğıt uzatırsan yazılan gider kuralını hatırlatırsın; odadan çıkarsan iki kadını ilk kez baş başa bırakırsın.',
      choices: [
        { t: 'Nakaratı mırıldanmaya başla, alçak sesle, yüksek yere doğru', to: 'i2', set: 'sarki_soyle', guven: { anne: +1, ece: +1 }, toast: 'Monitördeki çizgi yükseldi.' },
        { t: 'Çantandan bir kâğıt ve kalem çıkar, anneannene uzat', to: 'i2', set: 'kagit_uzat', guven: { anne: +1 } },
        { t: 'Sessizce odadan çık, kapıyı arkandan çek', to: 'i2', set: 'odadan_cik', guven: { anne: +1, kaan: +1 } }] },

    i2: { set: 'hastane', on: ['anne', 'nermin'], lines: [
      [N, 'Mırıldanmaya başlıyorsun. Anneannenin radyosundaki nakarat. Sesin kötü. Hep kötüydü. Ama odada başka ses yok. Anneannen bir an sana bakıyor, sonra ikinci sesi tutuyor. Alçak, çatlak, elli yıllık.', 'sarki_soyle'],
      [N, 'Yüksek yere geliyorsunuz. Anneannen bir önceki dizenin sonunda gizli bir nefes alıyor. Monitördeki çizgi yükseliyor. Yükseliyor. Nermin Hanım’ın parmakları anneannenin elinin altında bir kere kıpırdıyor.', 'sarki_soyle'],
      [N, 'Hemşire kapıyı aralıyor. “Burada şarkı söylenmez” diyecek; söylemiyor. Monitöre bakıyor. Kapıyı yavaşça kapatıyor.', 'sarki_soyle'],
      [N, 'Kâğıdı anneannene uzatıyorsun. Anneannen kâğıda bakıyor. Kalemi alıyor. Yazmıyor. Kalemin ucu kâğıdın üstünde, bir nokta bırakıyor. Sonra kalemi bırakıyor.', 'kagit_uzat'],
      ['anne', 'Yazarsan gider. Yazmak istemiyorum. Gitmesin. Bu kelime bir kere ağzımdan çıkmalı. Kâğıttan değil. Elli yıl bekledi, bir gün daha bekler.', 'kagit_uzat'],
      [N, 'Anneannen kâğıdı katlayıp Nermin Hanım’ın avucuna koyuyor. Boş kâğıdı. Bir nokta, o kadar. Nermin Hanım’ın parmakları kâğıdın üstünde kapanıyor. Kendiliğinden mi, değil mi, bilinmiyor.', 'kagit_uzat'],
      [N, 'Odadan çıkıyorsun. Kapıyı arkandan çekiyorsun. Camın arkasında iki kadın. Biri yatakta, biri sandalyede. Anneannen bir şey söylüyor; duymuyorsun. Duymaman gerekiyor.', 'odadan_cik'],
      [N, 'Kaan yanına geliyor. Camdan birlikte bakıyorsunuz. Kaan’ın eli elinin yanında, plastik sandalyenin arkasında. “Elli yıl” diyor. “Bir kapı. Bir cam.” Bir şey daha diyecek. Demiyor.', 'odadan_cik'],
      [N, 'Saat yedi buçuk. Telefonun titriyor. Defne: “Bu kişi… ben… babaannemin yanına geliyorum. Sen okula git. Nurhan Hoca’nın sınavı. Büyüsüz. Bu kişi seni oradan aldırmaz.”'],
      [N, 'Defne’ye cevap yazarken bir mesaj daha geliyor. Kaan’ın babasından, Ankara’dan, Kaan’a: “Doktorla konuştum. Bir şey bulamazlarsa akşam eve götürün. Babaannen hep evde iyileşirdi.”'],
      [N, 'Kaan mesajı sana gösteriyor. Evde iyileşirdi. Elli yıldır hiç evden çıkmamış bir kadın için ne garip bir cümle. Ve ne kadar doğru.'],
      [N, 'Koridorda bir hemşire iki sandalyeyi düzeltiyor. Seni görünce gülümsüyor. “Babaannen mi?” diye soruyor, odayı göstererek. “Hayır” diyorsun. Kelime ağzından kolayca çıkıyor. Bir hafta önce çıkmazdı. “Arkadaşımın babaannesi. Ve anneannemin arkadaşı.”'],
      [N, 'Hemşire başını sallıyor. “Gece ikide geldi o hanım” diyor, camın arkasındaki anneanneyi göstererek. “Taksiden indi, kapıya kadar yürüdü, orada durdu. Sabaha kadar. Böylesini görmedim. Elli yıllık arkadaşlar mı?” Başını sallıyorsun. Elli yıllık. Ve elli yıllık değil.'],
      [N, 'Anneannen odadan çıkmıyor. Sana bir el işareti yapıyor camın arkasından: git. Okula git. Ben buradayım. Elli yıl sonra buradayım.']],
      next: 'i3' },

    i3: { set: 'okul', bolum: 'Cuma · Sınav', mood: 'gergin', on: ['hoca'], lines: [
      [N, 'Konferans salonu. Sahnenin kırmızı perdesi kapalı, önüne sıralar dizilmiş. Her sıranın arasında bir boşluk. Tavandaki lambalardan biri cızırdıyor. Bir haftada hiçbir şey değişmemiş.'],
      [N, 'Ve her şey değişmiş. Perdenin arkasında kulis, kulisin köşesinde karton ay, ayın arkasında bir çay ocağı. Orada döküm dağıtıldı. Orada Defne ağladı. Orada bir kese el değiştirdi.'],
      [N, 'Nurhan Hoca kâğıtları dağıtıyor. Topuk sesleri parkede saat gibi. Senin sırana gelince bir an duruyor. Kâğıdını masana koyuyor. Kenarına, kırmızı kalemle, küçük bir not yazmış.'],
      [N, 'Kâğıdı çeviriyorsun. On iki soru. Limit. Türev. Kafanda hiçbir cevap yok. Hiçbir fısıltı. Bir haftalık bir yorgunluk, bir hastane koridoru, bir monitörün yeşil çizgisi.'],
      [N, 'Kenardaki not: Büyüsüz. Bildiğin kadar. Ve not edilsin: Ben de bildiğim kadarını hatırlarım. N.'],
      [N, 'İlk sınavda bütün salonun cevaplarını duymuştun. Bugün kafan sessiz. Kendi sesin bile kısık. İlk defa bir sınavda bu kadar yalnızsın. İlk defa bu kadar sen.', 'dilek_sinav'],
      [N, 'İlk sınavda on iki sorunun hepsini çözmüştün, üç yoldan. Bugün dördüncü soruya bakıyorsun. Üçüncü yolu hatırlıyorsun; Nurhan Hoca pazartesi tahtaya yazmıştı. Senin yolunu. Şimdi gerçekten senin mi?', 'hepsini_yazdi'],
      [N, 'İlk sınavda yalnızca bildiklerini yazmıştın. Boşluklar senindi. Bugün de öyle olacak. Ama bu hafta boşlukların nasıl dolduğunu öğrendin. Gümüşle. Pirinçle. Bir adla.', 'durust'],
      [N, 'Kaan’ın sırası boş. Hastanede. Ece’nin sırası dolu; Ece bir soruya bakıp dilini dişlerinin arasına sıkıştırmış, düşünüyor. Ece’nin düşünürken yaptığı şey. Bir haftadır görmemiştin.'],
      [N, 'Salonun en arkasında, kapının yanında, bir sandalye boş duruyor. Gösteri gecesi orada bir dede kamerasıyla durmuştu. Kırmızı ışık yanıyordu. Bugün kimse yok. Ama sandalyenin üstünde biri bir şey unutmuş: küçük, gri, bir fotoğraf makinesinin kapağı.'],
      [N, 'Kapağın üstünde kazınmış iki harf: L. S. Gösteri gecesi Lâl Hanım buradaymış. Salonun en arkasında, kamerasıyla. Elli yıl önceki gibi. Kadrajın dışında.'],
      [N, 'Telefonun kutuda. Kutunun içinde bir kere titriyor. Kimse duymuyor. Sen duyuyorsun. Hastane. Ya da Defne. Ya da Kaan. Kalemini sıkıyorsun.'],
      [N, 'Nurhan Hoca senin sırana doğru yürüyor. Topuk sesleri yaklaşıyor, yavaşlıyor, tam arkanda duruyor. Bir haftadır her şey tekrar ediyor. Ama bu sefer sen başkasın.']],
      ipucu: 'Sınav büyüsüz ama kararın değil. Oturup yazarsan bir sözü tutarsın; Hoca’ya anlatırsan bir müttefik kazanırsın; kalkıp gidersen kâğıt boş kalır, kalbin dolu.',
      choices: [
        { t: 'Kalemi kâğıda bastır. Bildiğin kadar. Yalnızca o kadar.', to: 'i3b', set: 'sinava_gir', guven: { anne: +1 } },
        { t: 'Arkana dön, fısılda: “Hocam, Nermin Hanım hastanede. Bahçeden çıktı.”', to: 'i3b', set: 'hocaya_anlat', guven: { kaan: +1 } },
        { t: 'Kâğıdı boş bırak, kalk, telefonu kutudan al, çık', to: 'i3b', set: 'sinavi_birak', guven: { kaan: +1, anne: -1 } }] },

    i3b: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Kalemi kâğıda bastırıyorsun. Birinci soru. Bildiğin kadar. İkinci soru. Biraz. Dördüncü soru. Üçüncü yol. Kaleminin altında yavaşça açılıyor. Senin. Gerçekten senin. Bitirdiğinde salonun yarısı hâlâ yazıyor.', 'sinava_gir'],
      [N, 'Nurhan Hoca kâğıdını alıyor. Bakmıyor. Katlayıp ceketinin cebine koyuyor. “Pazartesi konuşuruz” diyor. Bu sefer gülümsüyor. Bunu bir öğretmen söylediğinde bazen iyi bir şey olur.', 'sinava_gir'],
      [N, 'Fısıldıyorsun. Nurhan Hoca’nın topuk sesi duruyor. Bir saniye. Sonra eğiliyor, kulağına: “Sınavını yaz. Sonra kapıda bekle. Ben de geliyorum.” Doğruluyor. Yürüyor. Topuk sesleri bu sefer daha hızlı.', 'hocaya_anlat'],
      [N, 'Kâğıdı boş bırakıp kalkıyorsun. Salon başını kaldırıyor. Nurhan Hoca seni durdurmuyor. Kapıya kadar yürüyorsun. Kapıda arkandan sesi geliyor: “Kâğıdın boş ama adın yazılı. Bu da bir şey.”', 'sinavi_birak'],
      [N, 'Koridorda telefonu açıyorsun. Defne’den: “Nabız yükseldi. Anneannen şarkı söylüyor. Doktor şaşkın. Bu kişi… ben… ağlıyorum, sorma.”', 'sinavi_birak'],
      [N, 'Sınav bitiyor. Salon boşalıyor. Sıralar çekilip duvara dayanıyor. Nurhan Hoca kapıda. Elinde kâğıtlar ve küçük, kahverengi bir defter. Ocak defteri değil; daha ince, cep boyu.'],
      ['hoca', 'Bunu dün gece kendime yazmışım. Uyumadan önce. Döküm içmeden önce. Sabah çantamda buldum. Okudum. Bir şey anlamadım ama sana göstermem gerektiğini anladım.'],
      [N, 'Cep defterinin ilk sayfasında Nurhan Hoca’nın kendi el yazısı, aceleyle: Bakırlıya güven. Cumartesi Ocak’ta onun yanında dur. Rıza’yı sorma, unut. Ama ıslığı unutma. N.'],
      [N, 'Rıza. Hoca ona okumuştun. Bir saatliğine bilmişti. Döküm içmeden önce kendine bir not yazmış, yarısını unutup yarısını tutmak için. Islığı unutma. Bir hileyle, kendi büyüsünü yarım yamalak aşmış.', 'hocaya_okudu'],
      [N, 'Rıza. Bu adı nereden biliyor? Sen okumamıştın. Defteri kapatmıştın. Ama Nurhan Hoca belki kendi kendine, döküm içmeden önce bir saatliğine bakmış. Belki harfler bir kere kaymamış.', '!hocaya_okudu'],
      ['hoca', 'Bir şey soracağım. Cumartesi Ocak’ta döküm kimin yanında dursun? Notum senin yanında diyor. Ama ben notlarıma her zaman güvenmem. Bazen geçmişteki ben, bugünkü benden aptaldır.']],
      ipucu: 'Döküm Ocak’ta bir taraf seçebilir ya da tarafsız kalabilir. Yanında olmasını istersen bir güç kazanırsın; ortada kalmasını istersen Ocak’ın terazisini korursun.',
      choices: [
        { t: '“Yanımda durun. Notunuz doğru.”', to: 'i4', set: 'hoca_yaninda', guven: { anne: +1 } },
        { t: '“Ortada durun. Biri ortada durmalı. Ocak bir terazi değil mi?”', to: 'i4', set: 'hoca_ortada', guven: { defne: +1 } }] },

    i4: { set: 'hastane', bolum: 'Öğleden sonra · Hastane kantini', on: ['ece', 'arda'], lines: [
      [N, 'Nurhan Hoca başını sallıyor. Not defterine bir şey ekliyor. Yanında. Altını çiziyor. “Unutursam bunu okurum” diyor. “Unutmazsam da okurum. Altı çizili şeyleri severim.”', 'hoca_yaninda'],
      [N, 'Nurhan Hoca bir süre sana bakıyor. “Terazi” diyor. “Matematikçiye terazi dersen kalbini kazanırsın.” Not defterine yazıyor: Ortada. Altını çizmiyor. Ortadaki şeylerin altı çizilmez.', 'hoca_ortada'],
      [N, 'Hastane kantini. Bodrum katta, penceresiz, floresan ışıklı. Plastik masalar, sarı sandalyeler, bir çay ocağı, bir buzdolabı dolusu ayran. Ece bir masada, önünde iki çay. Karşısında Arda.'],
      [N, 'Arda önlüğünü çıkarmamış. Köpük’ten koşarak gelmiş olmalı. Masanın üstünde bir termos ve bir kutu kurabiye. Kantinin çayını hiç içmemiş. Ece’ninkini de kendi termosundan doldurmuş.'],
      [N, 'İskelede Arda’nın yanına oturmuştun. Ateşi kurcalamıştın. Arda bugün seni görünce ayağa kalkıyor, kendi sandalyesini sana çekiyor, kendisi ayakta kalıyor.', 'ates_arda'],
      [N, 'İskelede Ece’nin yanına oturmuştun. Ateşin dibine. Ece bugün seni görünce elini masanın üstünde açıyor, avucu yukarı. Elini koyuyorsun. Kapatıyor.', 'ates_ece'],
      [N, 'İskelede Kaan’ın yanına gitmiştin. Ece bunu gördü. Bugün sana bakışında bir şey var. Kıskançlık değil. Bir soru: o mu? Cevap vermiyorsun. Ece sormuyor.', 'ates_kaan'],
      [N, 'Ece’yi babasının yanına, otoyola götürmüştün. Ece bugün babasının bir mesajını gösteriyor sana: “Kurtarıcı geldi. Ben eve döndüm. Kolileri bir daha açmayacağım. Sizi bekleyeceğim. İkinizi.”', 'ece_babaya'],
      [N, 'Ece bir süre çayını karıştırıyor. Kaşık bardağa vuruyor. Tık tık tık. Bir saat gibi. Sonra kaşığı bırakıyor.'],
      ['ece', 'Karar verdim. Yarın Ocak’ta yeter diyeceğim. Herkesin önünde. Lâl Hanım’ın önünde. Arda’nın pirinç cezvesinin önünde. Kamyonet gelsin, annem gelsin, Mert gelsin. Ya da ben gideyim. Bir şey olsun.'],
      ['ece', 'Ama ondan önce yedinciyi söyleyeceğim. Söylemezsem pirinç onu alır. Ve ben o kelimeyi kaybetmek istemiyorum. Onu birine vermek istiyorum. Söyleyerek.'],
      [N, 'Ece’nin söylenmemiş altı kelimesi. Korkuyorum. İzmir’i sevmiyorum. Mert’in kalesi. Ve yedincisi, fincanın ortasında, bu masada oturan bir kişiye. Sana.', 'soylenmeyen'],
      [N, 'Arda masanın yanında ayakta. Ellerini önlüğünün cebine sokmuş. Ece konuşurken bir kere bile ona bakmıyor ve Arda bir kere bile Ece’den gözünü ayırmıyor.'],
      [N, 'İki gün önce Arda’ya, Ece’ye nasıl baktığını söylemiştin. Arda bugün sana bakıyor. Yardım ister gibi. Ya da izin ister gibi. Ya da ikisi birden.', 'ece_arda'],
      ['arda', 'Pirinç adına bir şey söyleyeyim. Yeter dediğin an bedel gelir. Ocak’ta dersen bedeli herkesin önünde ödersin. Ama… bedeli ödeyeceğin kelimeyi önceden söylersen…'],
      [N, 'Arda cümlesini bitirmiyor. Kantinin floresanı bir kere titriyor. Ece başını kaldırıp Arda’ya bakıyor. İlk defa. Bugün ilk defa.']],
      ipucu: 'Ece bir plan yaptı ve Arda bir cümleyi yarıda bıraktı. Ece’nin planını desteklersen yarına güç verirsin; önce söylemesini istersen bugüne; Arda’yı cesaretlendirirsen başka bir kapıyı açarsın.',
      choices: [
        { t: '“Ocak’ta de. Ben yanında olacağım. Herkesin önünde.”', to: 'i4b', set: 'ece_ocakta', guven: { ece: +1 } },
        { t: '“Yedinciyi bugün söyle. Şimdi. Bana. Yarına bırakma.”', to: 'i4b', set: 'ece_once', guven: { ece: +1, anne: +1 } },
        { t: 'Arda’ya dön: “Cümleni bitir Arda. Ece’ye. Bekleme. Pirinç değilsin.”', to: 'i4b', set: 'arda_cesaret', guven: { arda: +1, ece: +1 }, toast: 'Arda’nın kulakları yandı.' }] },

    i4b: { set: 'hastane', on: ['ece', 'arda'], lines: [
      [N, 'Ece başını sallıyor. “Yanımda” diyor. “Tamam. O zaman korkmam. Ya da korkarım ama dizim titremez. Dizimin titremesi yeter bana.”', 'ece_ocakta'],
      [N, 'Ece’ye bugün söylemesini söylüyorsun. Ece bir süre sana bakıyor. Ağzını açıyor. Kantinin uğultusu, çay ocağının fokurtusu, bir hemşirenin telefonu. Ece ağzını kapatıyor.', 'ece_once'],
      ['ece', 'Burada değil. Kantinde değil. Floresan ışığında söylenmez o. Yarın. Söz. Ocak’tan önce. Yeter demeden önce. Sana. Ama burada değil.', 'ece_once'],
      [N, 'Arda’ya dönüyorsun. Arda bir an bembeyaz. Sonra kıpkırmızı. Ece ikinize bakıyor, anlamıyor. Arda bir adım atıyor, masanın yanına, Ece’nin yanına.', 'arda_cesaret'],
      ['arda', 'Ece. Cumartesi gecesi kafeye geldiğinde ağlıyordun. Ben sana pirinçten kahve yaptım. Yapmamalıydım. Yaptım çünkü gitmeni istemedim. Bu benim dileğimdi, seninki değil. Fincanı ben tuttum.', 'arda_cesaret'],
      [N, 'Ece’nin elindeki çay bardağı masaya iniyor. Yavaşça. Ses çıkarmadan. Arda’ya bakıyor. Bir şey söylemiyor. Gözleri dolu. Ama öfkeden değil.', 'arda_cesaret'],
      ['ece', 'Yani… sen de mi? Herkes mi beni burada tutmak istiyor? Ben de mi? Bu kadar çok insan aynı şeyi isteyince ne olur? Pirinç bile taşıyamaz bunu.', 'arda_cesaret'],
      [N, 'Kantinin kapısı açılıyor. Defne. Elinde bir kâğıt. Yüzü bembeyaz değil; kızarmış, koşmaktan. Masaya geliyor, kâğıdı ortaya koyuyor.'],
      ['defne', 'Doktor taburcu ediyor. Akşam. Bir şey bulamamışlar. Babamlar da “Eve götürün” dedi. Ambulansla. Bu kişi… ben… ambulansın yanında oturacağım. Babaannemin elini tutacağım. Bakmasa da.'],
      [N, 'Defne iki gün önce fincanına fısıldamıştı: babaannem bana baktı. Sen cevap yazmıştın: gördüm. Defne bugün sana bakıyor ve bir kere başını sallıyor. Gördüm.', 'telveye_yaz'],
      [N, 'Defne’nin elinde bir şey daha var. Bir kart. Krem rengi, kenarları yaldızlı. Gümüş Fincan. Arkasında bu sefer kalp yok. Eğik, gümüş mürekkeple bir satır: Bakırın kızı, bu akşam yedide. Yalnız gel ya da gelme. L.'],
      ['defne', 'Hemşire verdi. Bir kadın bırakmış, sabah. Kürk yakalı. Orkideli. Sana verilecekmiş. Hemşire “Anneanneniz mi?” dedi. Bu kişi… ben… güldüm. Gülmemeliydim.']],
      next: 'i4c' },

    i4c: { set: 'hastane', bolum: 'Üçüncü kat · Kardiyoloji', on: ['arda'], lines: [
      [N, 'Kantinden çıkarken Arda kolunu tutuyor. “Bir dakika” diyor. “Üçüncü kat. Nişanlı amca orada. Annem söyledi. Tek başıma çıkamıyorum. Babaannemin kahvesi yüzünden kırk yıl bekledi o adam.”'],
      [N, 'Üçüncü kat. Kardiyoloji. Koridor daha sessiz, daha sıcak. Bir odanın kapısı aralık. İçeride yaşlı bir adam, yatağın kenarında oturmuş, pencereden bakıyor. Elinde katlanmış bir gazete. Okumuyor.'],
      [N, 'Adam Arda’yı görünce gülümsüyor. Gazeteyi bırakıyor. “Köpük’ün çocuğu” diyor. “Hatçe Hanım’ın torunu. Gel. Kahve getirmedin, değil mi? Doktor yasak dedi. Kırk yıldır kahve içmesem ölürdüm, şimdi içersem ölürmüşüm.”'],
      [N, 'Arda yatağın ucunda duruyor. Ellerini önlüğünün cebine sokmuş. Konuşamıyor. Adam ona bakıyor, sonra sana.'],
      ['arda', 'Amca. Babaannem size bir kahve yapmış. Kırk yıl önce. Pirinçten. Bir şey dilemişsiniz. Ben… özür dilerim. Babaannem adına. Bilmiyordum. Yani biliyordum ama anlamamıştım.'],
      [N, 'Adam gülüyor. Göğsü sarsılıyor, öksürüyor. Kalbini tutuyor. Sonra elini sallıyor. “Özür dileme” diyor. “Hatçe Hanım bana sordu. Dikkatli dile dedi. Ben dikkatli değildim. Düğün ertelensin dedim.”'],
      [N, 'Adam pencereye dönüyor. “Hayriye’yle evlenecektik” diyor. “Bir hafta kala korktum. Kafeye girdim, kahve içtim. Ertelensin. Kırk yıl ertelendi. Hayriye bekledi. Ben bekledim. Her gün aynı masada. Yeter demedim.”'],
      ['arda', 'Neden? Yeter deseydiniz biterdi. Düğün olurdu.'],
      [N, 'Adam bir süre cevap vermiyor. Sonra sana bakıyor; Arda’ya değil, sana. “Çünkü yeter dersem bir kelime gidecekti” diyor. “Söylemediğim en önemli kelime. Hayriye’ye hiç söylemediğim. Kaybetmekten korktum. Kırk yıl.”'],
      [N, 'Ece’nin yedinci kelimesi. Söylenmeyen. Pirinç onu alacak, Ece yeter dediği an. Bu adam kırk yıl o kelimeyi korumak için beklemiş. Ve kelimeyi hiç söylememiş. Hayriye ölene kadar.'],
      [N, 'Adam yorgun. Göğsü inip kalkıyor. Pencerenin dışında güvercinler. Arda’nın gözleri dolu. Adamın elindeki gazete titriyor. Kırk yıl. Bir masa. Bir kelime.']],
      ipucu: 'Bu adam Ece’nin ileride olabileceği biri. Ona söylemediği kelimeyi şimdi söylemesini önerirsen pirincin kapısını sınarsın; onu dinlenmeye bırakırsan kırk yıllık bekleyişe saygı gösterirsin.',
      choices: [
        { t: 'Yanına otur: “Söyleyin. Şimdi. Hayriye Hanım’a. Duymasa da. Sonra yeter deyin.”', to: 'i4d', set: 'amca_soyle', guven: { arda: +1, ece: +1 }, toast: 'Adam gazeteyi katladı.' },
        { t: 'Arda’nın koluna dokun: “Dinlensin. Gidelim.”', to: 'i4d', set: 'amca_birak', guven: { arda: +1 } }] },

    i4d: { set: 'hastane', on: ['arda'], lines: [
      [N, 'Yatağın kenarına oturuyorsun. Adam sana bakıyor. Uzun uzun. Sonra pencereye dönüyor, güvercinlere. Dudakları kıpırdıyor. Bir kelime. Alçak, çok alçak. Arda duymuyor. Sen duyuyorsun.', 'amca_soyle'],
      [N, 'Sonra adam gülümsüyor. “Yeter” diyor. Yüksek sesle. Ve bir şey oluyor. Pencerenin kenarındaki saat, hastane saati, durmuş olan, bir kere tıklıyor. Sonra yürümeye başlıyor.', 'amca_soyle'],
      [N, 'Arda’nın telefonu titriyor. Annesinden mesaj. Bir fotoğraf. Köpük’ün duvarındaki saat. On biri yedi geçe değil artık. Yürüyor. Kırk yıl sonra. Arda telefonu sana gösteriyor; eli titriyor.', 'amca_soyle'],
      ['arda', 'Kelimeyi önce söyledi. Pirinç onu alamadı. Başka bir şey aldı mı? Amca, bir şey kaybettiniz mi? Bir kelime?', 'amca_soyle'],
      [N, 'Adam düşünüyor. Ağzını açıp kapatıyor. Sonra omuz silkiyor. “Bilmiyorum” diyor. “Galiba hiçbir şey. Galiba bütün kelimelerimi kırk yılda söyledim, bir o kalmıştı. Söyledim. Bitti.”', 'amca_soyle'],
      [N, 'Arda’nın koluna dokunuyorsun. Arda başını sallıyor. Adama eğilip elini öpüyor. Adam başını okşuyor. “Hatçe Hanım’ın torunu” diyor. “Senin kahven daha iyi. Babaannenin kahvesi biraz yanıktı.”', 'amca_birak'],
      [N, 'Koridora çıkarken Arda duvara yaslanıyor. Gözlerini kapatıyor. “Kırk yıl” diyor. “Ece’nin kırk yılı olmasın. Sen de görüyorsun. Söylemeden yeter dememeli. Ya da söyleyip yeter demeli. Bir şey yapmalı.”', 'amca_birak'],
      [N, 'Hastanenin merdivenlerinden inerken Arda bir şey mırıldanıyor. Bir şarkı değil. Bir liste. Söylemediği kelimeler. Kendi kendine sayıyor. Sekizde duruyor. Dokuzuncusunda yüzü kızarıyor ve susuyor.'],
      [N, 'Hastanenin kapısında akşam olmuş. Saat altı buçuk. Gümüş Fincan’a yarım saat. Yalnız gel ya da gelme. Arda sana bakıyor. “Ben de geleyim mi?” diyor. Başını sallıyorsun: hayır. Yalnız. Bu sefer kartın dediği gibi.']],
      next: 'i5' },

    i5: { set: 'gazino', bolum: 'Akşam · Gümüş Fincan', mood: 'gece', on: ['lal'], lines: [
      [N, 'Gümüş Fincan. Akşam yedi. Neon tabelanın son harfi bu akşam hiç yanmıyor. GÜMÜŞ FİNCA. Kapı aralık. İçeride kimse yok. Mumlar yanmıyor. Yalnızca sahnenin üstünde tek bir spot.'],
      [N, 'Spotun altında bir masa. Masada Lâl Hanım. Gece mavisi elbise değil bu akşam; gri, sade, düğmesiz bir kazak. Topuzunda orkide yok. Boynunda zincir, zincirin ucunda gümüş cezve. Önünde iki fincan.'],
      [N, 'Yalnız gelmişsin. Kaan hastanede, Defne ambulansın yanında, Ece Arda’yla, anneannen Nermin Hanım’ın odasında. Yalnız gel ya da gelme. Geldin.'],
      ['lal', 'Otur. Kahve yok bu akşam. Sadece fincan. Boş fincanlarla konuşmayı severim. Kimse bir şey dilemez. Kimse bir şey kaybetmez. Sadece konuşur.'],
      [N, 'Oturuyorsun. Masanın üstünde iki fincan, ikisi de gümüş, zarflı, eski. İçleri bomboş, tertemiz. Lâl Hanım birini parmağıyla sana doğru itiyor.'],
      ['lal', 'Nermin bir adım attı. Biliyorum. Gümüş bir çizgiyi silebilir dedim, silindi. Bir adımlık. Doğru söyledim. Ben hiç yalan söylemem, bakırın kızı. Yalnızca eksik söylerim. Kaan’dan öğrendin bunu.'],
      ['lal', 'Ve şimdi bir hastane, bir monitör, bir dalga. Hiç gitmesin. Saniye’nin kelimeleri. Ben değil. Ben yalnızca bir kapıyı açtım. Kapıdan geçen Nermin’di. Dileyen Saniye’ydi. Ben neyim? Bir kapı.'],
      [N, 'Lâl Hanım bunu söylerken sesi düz. Şarkı söylemiyor. Ama eli boynundaki zincirde, gümüş cezveyi parmaklarının arasında çeviriyor. Durmadan. Kaan’ın boncuğu gibi. Saat yönünde.'],
      [N, 'Bodrumda bir negatif görmüştün. Kulisteki aynanın önünde ağlayan bir kız, avucunda zincirli bir cezve. Aynı zincir şimdi karşında, aynı parmakların arasında.', 'negatif_al'],
      [N, 'Defterinin arasında bir program var. Fotoğraflar: Leman Sarraf. Bu kadının adı. Kendi söyleyemediği ad, senin defterinde.', 'program_al'],
      [N, 'Telefonunda bodrumun fotoğrafları var. Bir fotoğrafın arkasında yuvarlak, çocukça bir el yazısı: Bir kere de ben olayım. L.', 'telefonla_cek'],
      [N, 'Bodrumda fotoğrafı göğsüne bastırmıştın. Bir kızın elli yıllık dışarıda kalışı. Şimdi o kız karşında, yetmiş yaşına yakın, gri bir kazakla, bir spotun altında, yalnız.', 'lale_acima'],
      [N, 'Bodrumda fotoğrafı kutuya geri atmıştın. Bir kere de ben olayım diye iki kadını ayıran biri. Şimdi karşında. Öfken masanın üstünde, iki boş fincanın arasında.', 'lale_ofke'],
      [N, 'Okulun salonundaki sandalyede bulduğun kapak cebinde. Çıkarıp masaya, iki boş fincanın arasına koyuyorsun. L. S. Lâl Hanım kapağa bakıyor. Uzanmıyor. Gülüyor, yorgun.'],
      ['lal', 'Gösteriye her yıl giderim. Elli yıldır. En arkada dururum. Bir fotoğraf çekerim. Kimse fark etmez. Bu yıl çok güzel bir gösteriydi. Bir kız herkesin kendisini dinlemesini diledi. Ben de bir zaman öyle bir şey dilemiştim. Kimse beni dinlemedi.'],
      ['lal', 'Bir de bir düğme. Biliyorum. Nermin’in avucunda. Saniye’nin annesinin yeleğinden. Pazar gecesi yakandan aldım, sen fark etmedin. Nermin’e verdim. Saniye’nin seni çağırdığını sansın diye. Saniye çağırmazdı. Ben çağırdım.']],
      ipucu: 'Lâl Hanım her şeyi kabul ediyor, bir şey hariç. Adını söylersen ona bir ayna tutarsın; düğmeyi sorarsan hesabını sorarsın; hayır dersen ilk defa ona gerçekten karşı durursun.',
      choices: [
        { t: 'Gözlerinin içine bak: “Leman.”', to: 'i5b', set: 'lal_leman', guven: { anne: +1 }, toast: 'Lâl Hanım’ın eli zincirde durdu.' },
        { t: '“O düğmeyi geri istiyorum. Ve anneannemden özür dilemenizi.”', to: 'i5b', set: 'lal_dugme', guven: { anne: +1, kaan: +1 } },
        { t: 'Fincanı geri it: “Hayır. Bu masada hiçbir şey konuşmayacağım.”', to: 'i5b', set: 'lal_hayir', guven: { kaan: +1, defne: +1 } }] },

    i5b: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Leman. Kelime masanın üstüne düşüyor. Lâl Hanım’ın eli zincirde duruyor. Gümüş cezve parmaklarının arasında hareketsiz. Spotun ışığı yüzünde. Bir an, yalnızca bir an, on altı yaşında bir kızın yüzü.', 'lal_leman'],
      ['lal', 'Bu adı… Bu adı kimse söylemez artık. Ben söyleyemem. Kimse de söylemez, çünkü kimse bilmez. Saniye bilir, söylemez. Nermin bilir, söylemez. Sen. Sen nereden…', 'lal_leman'],
      [N, 'Lâl Hanım cümlesini bitirmiyor. Kendi adını duymak, bir yarayı birinin parmağıyla bastırması gibi. Acı ve rahatlama aynı anda. Gözlerini kapatıyor.', 'lal_leman'],
      [N, 'Düğmeyi istiyorsun. Ve özrü. Lâl Hanım gülüyor; kuru, kısa. Sonra cebinden bir şey çıkarıp masaya koyuyor. Gümüş bir düğme değil; boş bir şişe. Etiketsiz.', 'lal_dugme'],
      ['lal', 'Özür. Biliyor musun, Saniye’nin özrü elli yıldır bende. Ve ben de hiç özür dilemedim. Kimseye. Belki şişeden çıkmayan bir kelime, başkasının ağzından da çıkmıyor. Düğme Nermin’de. Kalsın. Bir şey hatırlatsın.', 'lal_dugme'],
      [N, 'Hayır. Fincanı geri itiyorsun. Gümüş, masanın üstünde kayıyor, Lâl Hanım’ın önünde duruyor. Lâl Hanım fincana bakıyor. Sonra sana. Başını yana eğiyor.', 'lal_hayir'],
      ['lal', 'Hayır. Ne güzel. Kaan sana geri verdi demek. Bir ad karşılığında. Çocuklar. Elli yıl önce biz de böyle aptaldık. Ama hayır dedin, konuşmayacağım dedin ve hâlâ oturuyorsun. Demek konuşacağız.', 'lal_hayir'],
      [N, 'Spotun ışığı gazinonun boş salonunda yalnızca bu masayı aydınlatıyor. Arkada, karanlıkta, kırmızı kadife koltuklar, beyaz örtülü masalar, sönük mumlar. Avizenin eksik kristalleri bir yerde tıngırdıyor. Rüzgâr mı, kimse mi, bilinmiyor.'],
      [N, 'Sahnenin kenarında, perdenin dibinde, bir fotoğraf makinesi. Eski, siyah, deri kılıflı. Kapağı yok. Lâl Hanım’ın gözü bir an ona kayıyor, sonra geri dönüyor.'],
      [N, 'Lâl Hanım fincanları üst üste koyuyor. Bir kule. İki gümüş fincan. Sonra zincirindeki cezveyi çıkarıp kulenin tepesine koyuyor. Spot üçünü birden aydınlatıyor.'],
      ['lal', 'Teklifim değişti. Yarın gece Ocak’ta bakır cezveyi bana kendi elinle, gönüllü verirsen, iki şey vereceğim. Kaan’ın kelimesini, yani senin adını, ona geri. Ve Nermin’in çizgisini. Silinir. Bir daha düşmez.'],
      ['lal', 'Saniye’nin özrünü vermem. O benim. Elli yıldır benim. Bunu da bil. Bir kelime her şeyi çözmez. Bazen bir kelimeyi saklamak, onu söylemekten daha çok şey söyler.'],
      [N, 'Neden, diye soruyorsun. Neden bakır cezve? Gümüşün her şeyi var. Bütün şehrin kayıp kelimeleri. Ne eksik? Lâl Hanım cevap vermiyor. Elini masanın üstünde, cezvenin yanında tutuyor. Parmakları titriyor.'],
      ['lal', 'Gümüş saklar. Ama kendi bekçisinden aldığını saklamaz. Yok eder. Elli yıl önce bir şey diledim ve gümüş benden bir şey aldı ve hiçbir şişeye koymadı. Bakır, söyleneni yapar. Gümüş yapamaz. Bunu düşün.']],
      ipucu: 'Lâl Hanım ilk defa bir şeyi eksiksiz söylemeye yaklaştı. Teklifi düşüneceğini söylersen yarına bir kapı bırakırsın; reddedersen cezveni korursun ama Kaan’ın kelimesi ve Nermin’in çizgisi masada kalır.',
      choices: [
        { t: '“Yarın gece. Ocak’ta. Düşüneceğim.”', to: 'i6', set: 'teklif_dusun', guven: { kaan: +1 } },
        { t: '“Hayır. Cezve satılık değil. Gönüllü de değil.”', to: 'i6', set: 'teklif_ret', guven: { anne: +1 } }] },

    i6: { set: 'sokak', bolum: 'Gece · Yeşil kapı', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Lâl Hanım başını sallıyor. “Düşün” diyor. “Gece uzun. Bu şehirde herkes gece düşünür ve sabah pişman olur.” Spotu söndürüyor. Karanlıkta yalnızca gümüş cezve parlıyor bir süre.', 'teklif_dusun'],
      [N, 'Hayır. Lâl Hanım bir süre karanlıkta sana bakıyor. “İnat” diyor. “Saniye’den. Pekâlâ. Yarın Ocak karar verir. Ocak her zaman benden daha az kibar olmuştur.”', 'teklif_ret'],
      [N, 'Gazinodan çıkarken kapıda bir an duruyorsun. Neon tabela vızıldıyor. GÜMÜŞ FİNCA. Arkanda karanlık salonda tek bir ses: Lâl Hanım şarkıyı mırıldanıyor, tek başına. Nakarat. Yüksek yer. Bu sefer, ilk defa, yüksek yerde sesi bir an titriyor.'],
      [N, 'Sahil yolunda yürürken denize bakıyorsun. İskelenin ucunda dün gece ateşin yandığı yer, kararmış bir teneke, ıslak çakıllar. Bir haftada bu şehrin her köşesine bir anı bırakmışsın. Hepsi yarın gece bir masanın etrafında toplanacak.'],
      [N, 'Yokuş. Gece dokuz. Yeşil kapının önünde bir ambulans, kapıları açık, ışıkları sönük. Nermin Hanım’ı içeri taşıyorlar, bir sedyede. Defne sedyenin yanında yürüyor, babaannesinin elini tutuyor.'],
      [N, 'Sedye çizginin üstünden geçerken bir şey oluyor. Nermin Hanım derin bir nefes alıyor. Monitör yok artık, ama nefesi herkes duyuyor. Gözleri hâlâ kapalı. Ama nefesi daha derin. Ev.'],
      [N, 'Kaan kapının yanında. Yorgun. Ceketi yine bir tarafından içe kıvrık. Seni görünce bir adım atıyor. Sonra duruyor. Sonra bir adım daha.'],
      [N, 'Hastanede Kaan’ın yanında oturmuştun. Omzunda uyumuştu. Kaan bunu hatırlıyor; seni görünce eli omzuna gidiyor, kendi omzuna, senin başının olmadığı yere.', 'kaanla_kal'],
      [N, 'Kaan’a Lâl Hanım’ın teklifini anlatıyorsun. Senin adın, Nermin’in çizgisi. Cezve karşılığında. Kaan dinliyor. Kaşları birbirine yaklaşıyor.'],
      ['kaan', 'Hayır. Bunu yapma. Adını geri almak için cezveni verme. Ben sana Orta derim. Ömür boyu derim. Orta güzel bir ad. Kendim buldum. Lâl bunu alamaz.'],
      [N, 'Adını geri alacağız demiştin ona. Cumartesi. Kaan şimdi bunu sana geri veriyor gibi: almasak da olur.', 'adimi_geri'],
      [N, 'Orta kalsın demiştin. Kaan bunu hatırlıyor; Lâl Hanım’ın teklifini duyunca gülümsüyor. “Sen kalsın demiştin” diyor. “Ben de kalsın diyorum. Kalsın.”', 'orta_kalsin'],
      [N, 'Ona sormadan nasıl yaparsın demiştin. Kaan bu sefer soruyor: “Ne istiyorsun? Sen. Adını mı? Cezveyi mi? Ben ne dersen onu yaparım. Sormadan yapmayacağım. Söz vermiştim.”', 'kaana_sitem'],
      [N, 'Kaan bir süre susuyor. Sonra bahçenin içine, evin aydınlık penceresine bakıyor. “Babaannem uyanırsa” diyor, “ilk kimi görsün istiyorum biliyor musun? Saniye’yi. Elli yıldır bunu istiyor. Ben değil. Defne değil. Saniye.”'],
      [N, 'Bahçenin içinde, evin kapısında Defne duruyor. Sedye içeri girmiş. Defne’nin eli kapının kasasında. Sana bakıyor. Sonra Kaan’a. Sonra içeri giriyor.'],
      [N, 'Kaan cebinden iki şeker çıkarıyor. Sade için, orta için. Bu sefer avucuna koymuyor. Birini kendi ağzına atıyor, birini sana uzatıyor. “Hastanede yemek yemedim” diyor. “Bu sayılır mı?” Sayılmaz. Yine de şekeri ağzına atıyorsun.'],
      [N, 'Yokuşun başında anneannenin evi. Pencere karanlık. Anneannen hastaneden dönmüş olmalı. Ya da dönmemiş. Telefonuna bakıyorsun. Bir mesaj yok. Anneannen hiç mesaj atmaz zaten.']],
      ipucu: 'Bir haftanın en uzun gecesinin sonundasınız. Kaan’a sarılırsan bir şeyi kapatırsın; yanına oturursan bir şeyi beklersin; onu babaannesinin yanına yollarsan ona kendi gecesini verirsin.',
      choices: [
        { t: 'Ona sarıl. Bir şey söyleme.', to: 'i7', set: 'kaana_saril', guven: { kaan: +1 } },
        { t: 'Bahçe kapısının önündeki taşa otur: “Biraz oturalım. Babaannen uyusun.”', to: 'i7', set: 'kaanla_otur2', guven: { kaan: +1, defne: +1 } },
        { t: '“Git, yanında ol. Ben eve dönüyorum. Yarın uzun.”', to: 'i7', set: 'kaani_yolla', guven: { anne: +1, defne: +1 } }] },

    i7: { set: 'sokak', mood: 'gece', on: ['kaan?!kaani_yolla'], lines: [
      [N, 'Sarılıyorsun. Kaan önce kıpırdamıyor. Sonra kolları sırtında birleşiyor. Sıkı. Bir hafta. Bir ambulans. Bir ad. Hepsi bir sarılmanın içinde. Kaan başını omzuna gömüyor. “Orta” diyor, omzuna. Bir kere.', 'kaana_saril'],
      [N, 'Taşa oturuyorsunuz. Yan yana. Kapının demirine sırtınızı dayıyorsunuz. Bahçeden limon kokusu geliyor. İçeriden Defne’nin sesi, alçak; babaannesine bir şey anlatıyor. Program okur gibi değil. Masal anlatır gibi.', 'kaanla_otur2'],
      [N, 'Kaan başını sallıyor. “Haklısın” diyor. Sonra eğilip alnını alnına bir saniye dayıyor. Sonra kapıdan içeri giriyor. Arkasından kapanan kapının sesi bu sefer kısa.', 'kaani_yolla'],
      [N, 'Yokuşu çıkıyorsun. Gece yarısına yaklaşıyor. Bakkal kapalı, fırın kapalı, lambaların biri yine yanıp sönüyor. Eve giriyorsun. Ev sessiz. Annen uyuyor. Anneannenin kapısı aralık.'],
      [N, 'Anneannenin odası boş. Yatak yapılmış, hiç yatılmamış. Radyo masanın üstünde, kapalı. Yeleği sandalyenin arkasında, düğmeleri ilikli. En üstteki boşluk dikilmiş, çarpık; senin dikişin ya da onun.'],
      [N, 'Odana koşuyorsun. Masanın üstü. Kese yok.'],
      [N, 'Bir daha bakıyorsun. Çekmeceler. Yatağın altı. Çantan. Kese yok. Cezve yok. Fincan yok. Bir haftadır yanından ayırmadığın kese, hastaneden döndüğünde masanın üstündeydi. Şimdi yok.'],
      [N, 'Annenin odasının kapısını aralıyorsun. Annen uyuyor, yüzü duvara dönük. Komodinin üstünde telefonu, ekranı açık. Anneanneden bir mesaj, saat on bir: “Nermin’in yanına gidiyorum. Merak etme. Torunuma söyleme.” Annen cevap yazmış: “Anne, gece yarısı?” Cevap yok. Anneannen hiç mesaj atmaz. Bu gece atmış.'],
      [N, 'Masanın üstünde yalnızca bir şey var. Dokuz zeytin çekirdeği. Dizili. Dokuz dokuz. Anneannenin işareti. Ben aldım. Benim.'],
      [N, 'Dokuz çekirdeğin yanında bir şey daha. Bir kâğıt parçası, anneannenin titrek el yazısı: Bir fincan, bir dilek. Sen bana sordun ilk gece, bedeli var mı diye. Var. Bu sefer ben ödeyeceğim. Sen yeter ödedin.'],
      [N, 'Kâğıdı avucunda buruşturuyorsun. Sonra düzeltiyorsun. Sonra katlayıp cebine koyuyorsun. Anneannen bir şeyi yazmış. Yazılan gider. Ama bu kâğıt bir fincana değil, sana yazılmış. Kalıyor.'],
      [N, 'Pencereye koşuyorsun. Yokuşun sonu. Yeşil kapı. Bahçenin içinde, evin mutfak penceresinde, ışık yanıyor. Mutfak penceresinde bir gölge. Bir topuz. Bir hırka. Ocağın başında.'],
      [N, 'Elli yıl. Anneannen o kapıdan hiç girmedi. Bu gece girmiş. Sen gazinodayken, sen yokuşta Kaan’la otururken. Bir kese, bir cezve, bir fincan ve bir dilek.']],
      next: 'i8' },

    i8: { set: 'sokak', bolum: 'Gece yarısı · Nermin’in mutfağı', mood: 'sihir', on: ['anne', 'nermin', 'kaan'], son: true, lines: [
      [N, 'Yokuşu koşarak iniyorsun. Yeşil kapı açık. Çizginin üstünden geçiyorsun. Bahçe, limon ağacı, hasır sandalye. Evin kapısı aralık. Mutfaktan bakır kokusu geliyor. Eski bir kitabın, yağmurdan sonra toprağın kokusu.'],
      [N, 'Mutfak küçük. Bir ocak, bir masa, iki sandalye. Masanın üstünde kese, ağzı açık. Ocakta bakır cezve, ateşi sönmüş. Masada bir fincan, mineli, kenarı yaldızlı. İçinde telve. Kurumuş.'],
      [N, 'Anneannen masada oturuyor. Mor hırkası omuzlarında. Elleri masanın üstünde, fincanın iki yanında. Gözlüğü masada, katlı. Gözleri kapalı.'],
      [N, 'Ocağın yanında açık bir kahve kutusu. Nermin Hanım’ın kahvesi. Bir kaşık eksik. Tezgâhta bir şeker kâsesi, kapağı açık. Bir şeker eksik. Musluktan bir damla düşüyor. Bir fincan su. Ne eksik ne fazla.'],
      [N, 'Kapıda Kaan. Arkasında Defne. İkisi de pijamalı, ikisi de koşarak gelmiş. Kaan’ın elinde bir telefon, ışığı yanık. Defne’nin elinde hiçbir şey. Ağzı açık.'],
      [N, 'Ve koridorun ucundaki yatak odasının kapısından bir ses geliyor. Bir baston. Yere vuran bir baston. Tık. Bir adım. Tık. Bir adım daha.'],
      [N, 'Nermin Hanım kapıda. Ayakta. Bastonuna yaslanmış. Saçı omuzlarında, gümüş bir nehir. Gözleri açık. Mutfağa, masaya, masadaki kadına bakıyor.'],
      ['nermin', 'Saniye. Mutfağımda ne arıyorsun? Gece yarısı. Elli yıl sonra. Kahve mi pişirdin? Benim ocağımda?'],
      [N, 'Anneannen gözlerini açıyor. Nermin Hanım’a bakıyor. Yüzünde bir şey kırılıyor ve hemen toparlanıyor. Bir fincanın kenarındaki çatlak gibi. Dökmez ama hep oradadır.'],
      ['anne', 'Pişirdim. Senin ocağında. Sen uyuyordun. Uyan dedim. Fincana. Nermin uyansın dedim. Kelimesi kelimesine. Uyandın.'],
      [N, 'Nermin Hanım’ın sesi güçlü. Hastanedeki dalga yok artık; düz, temiz, elli yıl önce sahnede ikinci sesi tutan bir kadının sesi. Kendi mutfağında, kendi ocağının başında, kendi ayaklarının üstünde.'],
      [N, 'Kaan babaannesinin yanına koşuyor. Defne kapının kasasına yaslanmış, ağlıyor; sessiz, ama omuzları sarsılıyor. Nermin Hanım torunlarına bakmıyor. Saniye’ye bakıyor.'],
      [N, 'Anneannen sana dönüyor. Sen kapıdasın. Bir hafta önce, gece yarısını bir geçe, senin kapının eşiğinde, elinde kadife bir keseyle duruyordu. Şimdi bir başkasının mutfağında, elinde boş bir fincan.'],
      [N, 'Anneannen ağzını açıyor. Sana bir şey söyleyecek. Her gün, her saat söylediği bir şey. Bu sabah hastanede on kere, öğlen telefonda beş kere, bu akşam bu mutfakta kendi kendine.'],
      ['anne', 'Gel…'],
      [N, 'Ve orada, o kelimenin olması gereken yerde, bir boşluk. Anneannen bir daha deniyor. Dudakları kelimenin şeklini alıyor. Senin için doğduğundan beri kullandığı kelime. Ses yok.'],
      [N, 'Kuzum. Bu sabah hastanede on kere. Öğlen telefonda beş kere. Bu gece bu mutfakta. Bir dilek, bir fincan ve o gün en çok söylenen kelime. Telve kurudu.'],
      [N, 'Bir haftadır her sabah, her akşam, her kapı eşiğinde. Gel kuzum. Otur kuzum. Uyu artık kuzum. Kelimenin kendisini hiç düşünmemiştin. Bir kapının kolu gibi; hep oradaydı, hep elinin altındaydı. Şimdi kapının kolu yok. Kapı yerinde.'],
      [N, 'Anneannen gülümsemeye çalışıyor. Başaramıyor. Gözlüğünü alıp takıyor, sonra çıkarıyor, hırkasının ucuyla siliyor. Uzun uzun. Camlar zaten temiz. Ciddi bir şey söyleyecek. Söyleyemiyor.'],
      [N, 'Anneannen elini uzatıyor. Sana. Avucu yukarı. Kelime yok. Elli yıl önce bir kelime kaybetmişti. Bu gece bir tane daha. Gümüşün rafında, bir şişe daha. Kuzum. S.'],
      [N, 'Nermin Hanım bastonunu bırakıyor. Yürüyor. Bastonsuz. Masaya kadar. Anneannenin karşısındaki sandalyeye oturuyor. İki sandalye. Hastanedeki gibi. Ama bu sefer ikisi de dolu.'],
      [N, 'Nermin Hanım anneannenin elini tutuyor. Masanın üstünde, boş fincanın yanında. “Kuzum diyemiyorsun artık, değil mi?” diyor. “Biliyorum. Ben de bir kere bir şey diledim, sana söylemedim. Elli yıl önce. Ben de bir kelime kaybettim.” Anneannen başını kaldırıyor.'],
      [N, 'Nermin Hanım hangi kelime olduğunu söylemiyor. Söyleyemiyor belki. Kaan babaannesine bakıyor, ağzı açık. Defne ağlamayı bırakıyor. Mutfağın saati tıkırdıyor. Elli yıllık bir hikâyenin içinde bir kapı daha açılıyor.'],
      [N, 'Yedi günden altıncısı bitiyor. Yarın gece Ocak. Ve anneannen sana artık kuzum diyemeyecek.'],
      [N, 'Devam edecek.']],
      gelecek: 'Gelecek bölümde: Kuzum. Ocak’tan önceki son gün, gümüşün mahzeni ve bir kızın elli yıllık adı.' }
  }
};
