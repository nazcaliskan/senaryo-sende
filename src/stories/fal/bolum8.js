import { N } from '../_ortak.js';

// Sihr-i Fincan · 1. sezon · Bölüm 8: "İki Sandalye"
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
    i1: { set: 'hastane', bolum: 'Bölüm 8 · İki Sandalye', mood: 'safak', on: ['kaan', 'anne'], lines: [
      [N, 'Hastanelerde sabah bir yerden değil, her yerden gelir; koridorun ucundaki pencereden, kapıların altından, hemşirenin taşıdığı tepsideki çaydan. Saat altı.'],
      [N, 'Koridor uzun, yeşil boyalı, yarısına kadar fayans kaplı; plastik sandalyeler yan yana dizilmiş. Birinde Kaan dizleri göğsünde, başı dizlerinde oturuyor; ceketini çıkarıp yanındaki sandalyeye, senin için bırakmış.'],
      [N, 'Gece buraya ambulansla, Nermin Hanım’ın elini bırakmadan geldin. Elin hâlâ onun elinin şeklini taşıyor gibi; parmakların sızlıyor.', 'nermine_el'],
      [N, 'Gece buraya pijamanın üstüne giydiğin montla, bir taksiyle geldin. Taksici yolda hiç konuşmadı, yalnızca bir kez aynadan sana bakıp kime olduğunu bilmeden “Geçmiş olsun” dedi.', '!nermine_el'],
      [N, 'Kapıyı kilitlemesini sen söylemiştin ve Kaan bunu sana bir kez bile hatırlatmadı. Ama gece boyunca üç kez cebini yokladı; anahtar hâlâ yok.', 'kaani_uyar'],
      [N, 'İskelenin ucundaki o bir anlık öpücük, dün gece, bir ömür önce. Kaan başını kaldırıp sana bakıyor ve o an gözlerinde, yorgunluğun altında ince bir ışık gibi hâlâ duruyor.', 'opucuk'],
      [N, 'Cumartesiden sonra, söz, demiştin. Kaan bu sabah o sözü bir kez bile anmıyor, ama ceketini yanındaki sandalyeye senin için bırakmış; söz tutmanın başka, sessiz, ceketli, uykusuz ve sıcak bir yolu.', 'cumartesiden_sonra'],
      [N, 'İskelenin ucunda ona hayır demiştin. Kaan bu sabah yine de ceketini sana uzatıyor: “Hayır diyebilirsin. Ama üşüyorsun.”', 'hayir_dedin'],
      [N, 'Yoğun bakımın kapısında mor hırkalı, gece giydiği ayakkabılarla, elinde bir çanta tutan bir kadın duruyor. Kapının camından içeri bakıyor ve içeri girmiyor.'],
      [N, 'Anneannen; elli yıl sonra yokuşu inmiş, bir taksiye binmiş, şehrin öbür ucuna gelmiş. Şimdi bir kapının önünde camın arkasındaki yatağa bakıyor; bir adım, kapı açık, ama giremiyor.'],
      [N, 'Kaan sana fısıldıyor: “Gece ikiden beri orada. Oturmadı. Hemşire sandalye getirdi, oturmadı. Su getirdi, içmedi. Sadece bakıyor.”'],
      [N, 'Koridorun karşı duvarındaki otomatta sıra sıra bisküvi, çikolata ve en altta plastik bardaklarda makine kahvesi var: sade, şekerli, sütlü. Orta yok; Kaan bir ara ikisine para atmış, ikisi de bardakta dokunulmadan soğumuş.'],
      [N, 'Kaan’ın defteri sandalyenin altında açık duruyor; gece bir yatak, bir monitör ve iki sandalye çizmiş. Sandalyelerden birinde mor hırkalı biri oturuyor, öteki boş; altına yazmış: Babaannem uyanınca ilk kimi görmeli?'],
      [N, 'Doktor elinde bir dosyayla koridorun öbür ucundan geliyor; yüzünde hiçbir şey bulamamış bir doktorun ifadesi var. Kaan ayağa kalkıyor.'],
      ['kaan', 'Doktor bir şey bulamıyor. Kalbi iyi, kafası iyi, her şeyi iyi. Ama nabzı her saat biraz düşüyor. Sonra kendiliğinden düzeliyor. Sonra yine düşüyor. Dalga gibi.'],
      [N, 'Hiç gitmesin, kelimesi kelimesine. Elli yıl önce bir fincana söylenmiş iki kelime şimdi bir monitörün yeşil çizgisinde, bir dalga gibi; Nermin Hanım bahçeden ne kadar uzaksa, dalga o kadar derin.'],
      [N, 'Anneannen kapının camından dönüp sana bakıyor. Bir şey istiyor ama ne istediğini kendisi de bilmiyor; çantanın sapını tutan elleri bembeyaz.']],
      ipucu: 'Koridorda üç kişi bir şey bekliyor. Anneanneni içeri sokarsan elli yıllık bir eşiği aşarsın; Kaan’ın yanında kalırsan onu yalnız bırakmazsın; doktora gidersen büyünün izini tıbbın içinde ararsın.',
      choices: [
        { t: 'Anneannenin koluna gir: “Birlikte girelim. Ben eşiği tutarım.”', to: 'i1b', set: 'anneyi_iceri', guven: { anne: +1 }, toast: 'Anneannen gözlüğünü çıkardı.' },
        { t: 'Kaan’ın yanına otur, ceketini omzuna al', to: 'i1b', set: 'kaanla_kal', guven: { kaan: +1 } },
        { t: 'Doktorun peşinden git: “Nabzı ne zaman düzeliyor? Tam olarak ne zaman?”', to: 'i1b', set: 'doktora_sor', guven: { defne: +1, anne: +1 } }] },

    i1b: { set: 'hastane', mood: 'safak', on: ['anne', 'nermin'], lines: [
      [N, 'Anneannenin koluna giriyorsun; hırkanın altındaki ince kolu titriyor. Eşiğin önünde bir an durup bir adım atıyorsunuz ve kapının içindesiniz. Anneannen gözlüğünü çıkarıyor, silmiyor, elinde tutuyor.', 'anneyi_iceri'],
      [N, 'Kaan’ın yanına oturup ceketini omzuna alıyorsun ve Kaan başını omzuna yaslıyor. Bir dakika, iki; uyuyor. Gece boyunca uyumamış biri bir omuz bulunca hemen uyur.', 'kaanla_kal'],
      [N, 'Kaan uyurken koridorun öbür ucunda anneannen kapıyı kendi kendine itip içeri giriyor; yalnız, senin yardımın olmadan. Bunu görüyorsun ve kıpırdamıyorsun; Kaan’ın başı omzunda.', 'kaanla_kal'],
      [N, 'Doktora soruyorsun. Doktor bu soruyu bir çocuktan beklemiyormuş gibi bakıp dosyayı açıyor: “Gece ikiden beri her saat başı düşüyor. Üç kere düzeldi. Üçü de aynı anda: biri pencereyi açtığında.”', 'doktora_sor'],
      [N, 'Pencere; yoğun bakımın penceresi kuzeye bakıyor. Kuzeyde, şehrin öbür ucunda bir yokuş, bir bahçe, bir limon ağacı var; Nermin Hanım’ın bedeni pencereye, eve dönüyor gibi.', 'doktora_sor'],
      [N, 'Doktordan dönerken anneannenin kapıyı kendisi itip içeri girdiğini görüyorsun; camın arkasında, yatağın yanında ayakta duruyor.', 'doktora_sor'],
      [N, 'Oda küçük; bir yatak, bir monitör, bir pencere. Yatağın iki yanında iki boş sandalye var. Hemşire gece iki sandalye koymuş ve neden iki olduğunu kimse sormamış.'],
      [N, 'Nermin Hanım yatakta, gözleri kapalı; topuzundan çözülmüş gümüş saçları yastığa uzun bir nehir gibi yayılmış. Bileğinde iki mavi boncuk var; monitörün yeşil çizgisi tepeler çizip alçalıyor, yeniden tepeler çiziyor.'],
      [N, 'Anneannen elli yıl sonra aynı odada sandalyelerden birine oturuyor ve Nermin’in yüzüne uzun uzun bakıyor; bir fotoğrafa bakar gibi değil, bir pencereden, yakından.'],
      ['anne', 'Nermin. Hâlâ inatçısın. Bak, gene sen kazandın. Ben indim, sen indin, ikimiz de indik. Sen daha aşağı indin. Hep yüksek yerde sen tutardın, hep alçak yerde de sen.'],
      [N, 'Anneannen elini uzatıp Nermin Hanım’ın elinin üstüne koyuyor. Monitördeki çizgi bir an duruyor gibi, sonra daha yüksek bir tepe çiziyor, sonra yine düşüyor.'],
      ['anne', 'Sana bir şey söylemem lazım. Elli yıldır söylemem lazım. Ağzımın ucunda. Bir kelime. Bir…'],
      [N, 'Anneannenin dudakları kelimenin şeklini alıyor, bir kez, iki kez; ses yok. Lâl Hanım’ın rafında, koyu telveli bir şişenin içinde o kelime elli yıldır duruyor ve anneannen bunu biliyor; yine de deniyor.'],
      [N, 'Pazar gecesi o şişeyi kendi gözünle görmüştün: özür, S, koyu, elli yıllık. Şimdi anneannenin ağzındaki boşluğun tam o şişenin şeklinde olduğunu görüyorsun.', 'sise_gordu'],
      [N, 'Anneannen sana bakıyor ve gözlerinde bir şey istiyor; bu sefer ne istediğini biliyor.']],
      ipucu: 'Anneannen söyleyemediğini söylemek istiyor. Şarkıyı söylersen eski bir dili konuşursun; kâğıt uzatırsan yazılan gider kuralını hatırlatırsın; odadan çıkarsan iki kadını ilk kez baş başa bırakırsın.',
      choices: [
        { t: 'Nakaratı mırıldanmaya başla, alçak sesle, yüksek yere doğru', to: 'i2', set: 'sarki_soyle', guven: { anne: +1, ece: +1 }, toast: 'Monitördeki çizgi yükseldi.' },
        { t: 'Çantandan bir kâğıt ve kalem çıkar, anneannene uzat', to: 'i2', set: 'kagit_uzat', guven: { anne: +1 } },
        { t: 'Sessizce odadan çık, kapıyı arkandan çek', to: 'i2', set: 'odadan_cik', guven: { anne: +1, kaan: +1 } }] },

    i2: { set: 'hastane', on: ['anne', 'nermin'], lines: [
      [N, 'Anneannenin radyosundaki nakaratı mırıldanmaya başlıyorsun. Sesin kötü, hep kötüydü, ama odada başka ses yok. Anneannen bir an sana bakıyor, sonra alçak, çatlak, elli yıllık bir sesle ikinci sesi tutuyor.', 'sarki_soyle'],
      [N, 'Yüksek yere geliyorsunuz ve anneannen bir önceki dizenin sonunda gizli bir nefes alıyor. Monitördeki çizgi yükseliyor, yükseliyor; Nermin Hanım’ın parmakları anneannenin elinin altında bir kez kıpırdıyor.', 'sarki_soyle'],
      [N, 'Hemşire kapıyı aralıyor; burada şarkı söylenmez diyecek, ama söylemiyor. Monitöre bakıp kapıyı yavaşça kapatıyor.', 'sarki_soyle'],
      [N, 'Kâğıdı anneannene uzatıyorsun. Anneannen kâğıda bakıp kalemi alıyor ama yazmıyor; kalemin ucu kâğıdın üstünde bir nokta bırakıyor, sonra kalemi bırakıyor.', 'kagit_uzat'],
      ['anne', 'Yazarsan gider. Yazmak istemiyorum. Gitmesin. Bu kelime bir kere ağzımdan çıkmalı. Kâğıttan değil. Elli yıl bekledi, bir gün daha bekler.', 'kagit_uzat'],
      [N, 'Anneannen boş kâğıdı katlayıp Nermin Hanım’ın avucuna koyuyor; bir nokta, o kadar. Nermin Hanım’ın parmakları kâğıdın üstünde kapanıyor; kendiliğinden mi, değil mi, bilinmiyor.', 'kagit_uzat'],
      [N, 'Odadan çıkıp kapıyı arkandan çekiyorsun. Camın arkasında iki kadın var, biri yatakta, biri sandalyede; anneannen bir şey söylüyor ve sen duymuyorsun. Duymaman gerekiyor.', 'odadan_cik'],
      [N, 'Kaan yanına geliyor ve camdan birlikte bakıyorsunuz; Kaan’ın eli elinin yanında, plastik sandalyenin arkasında. “Elli yıl. Bir kapı. Bir cam” diyor ve bir şey daha diyecekken demiyor.', 'odadan_cik'],
      [N, 'Saat yedi buçukta telefonun titriyor; Defne: “Bu kişi… ben… babaannemin yanına geliyorum. Sen okula git. Nurhan Hoca’nın sınavı. Büyüsüz. Bu kişi seni oradan aldırmaz.”'],
      [N, 'Defne’ye cevap yazarken Kaan’ın babasından Ankara’dan Kaan’a bir mesaj daha geliyor: “Doktorla konuştum. Bir şey bulamazlarsa akşam eve götürün. Babaannen hep evde iyileşirdi.”'],
      [N, 'Kaan mesajı sana gösteriyor: evde iyileşirdi. Elli yıldır hiç evden çıkmamış bir kadın için ne garip bir cümle, ve ne kadar doğru.'],
      [N, 'Koridorda iki sandalyeyi düzelten bir hemşire seni görünce gülümseyip odayı gösteriyor: “Babaannen mi?” “Hayır” diyorsun ve kelime ağzından kolayca çıkıyor; bir hafta önce çıkmazdı. “Arkadaşımın babaannesi. Ve anneannemin arkadaşı.”'],
      [N, 'Hemşire başını sallayıp camın arkasındaki anneanneni gösteriyor: “Gece ikide geldi o hanım. Taksiden indi, kapıya kadar yürüdü, orada durdu. Sabaha kadar. Böylesini görmedim. Elli yıllık arkadaşlar mı?” Başını sallıyorsun; elli yıllık, ve elli yıllık değil.'],
      [N, 'Anneannen odadan çıkmıyor, camın arkasından sana bir el işareti yapıyor: git, okula git, ben buradayım. Elli yıl sonra buradayım.']],
      next: 'i3' },

    i3: { set: 'okul', bolum: 'Cuma · Sınav', mood: 'gergin', on: ['hoca'], lines: [
      [N, 'Konferans salonunda sahnenin kırmızı perdesi kapalı, önüne aralarında boşluk bırakılmış sıralar dizilmiş ve tavandaki lambalardan biri hâlâ cızırdıyor. Bir haftada hiçbir şey değişmemiş; lamba bile tamir edilmemiş.'],
      [N, 'Ve her şey değişmiş. Perdenin arkasında kulis, kulisin köşesinde karton ay, ayın arkasında bir çay ocağı var; orada döküm dağıtıldı, orada Defne ağladı, orada bir kese el değiştirdi.'],
      [N, 'Nurhan Hoca kâğıtları dağıtıyor ve topuk sesleri parkede saat gibi tıkırdıyor. Senin sırana gelince bir an duruyor ve kâğıdını kenarına kırmızı kalemle küçük bir not yazılmış olarak masana koyuyor.'],
      [N, 'Kâğıdı çeviriyorsun: on iki soru, limit, türev. Kafanda hiçbir cevap, hiçbir fısıltı yok; bir haftalık bir yorgunluk, bir hastane koridoru ve bir monitörün yeşil çizgisi var.'],
      [N, 'Kenardaki not şöyle: Büyüsüz. Bildiğin kadar. Ve not edilsin: Ben de bildiğim kadarını hatırlarım. N.'],
      [N, 'İlk sınavda bütün salonun cevaplarını duymuştun; bugün kafan sessiz, kendi sesin bile kısık. Bir sınavda ilk kez bu kadar yalnızsın; ilk kez bu kadar sen.', 'dilek_sinav'],
      [N, 'İlk sınavda on iki sorunun hepsini üç yoldan çözmüştün. Bugün dördüncü soruya bakıp Nurhan Hoca’nın pazartesi tahtaya yazdığı üçüncü yolu, senin yolunu hatırlıyorsun; ama şimdi gerçekten senin mi?', 'hepsini_yazdi'],
      [N, 'İlk sınavda yalnızca bildiklerini yazmıştın ve boşluklar senindi; bugün de öyle olacak. Ama bu hafta boşlukların nasıl dolduğunu öğrendin: gümüşle, pirinçle, bir adla.', 'durust'],
      [N, 'Kaan’ın sırası boş, hastanede. Ece’nin sırası dolu; bir soruya bakıp dilini dişlerinin arasına sıkıştırmış düşünüyor. Ece’nin düşünürken yaptığı bu şeyi bir haftadır görmemiştin.'],
      [N, 'Salonun en arkasında, kapının yanında boş bir sandalye var; gösteri gecesi orada kırmızı ışığı yanan kamerasıyla bir dede duruyordu. Bugün kimse yok, ama sandalyenin üstünde biri küçük, gri bir fotoğraf makinesi kapağı unutmuş.'],
      [N, 'Kapağın üstüne iki harf kazınmış: L. S. Demek gösteri gecesi Lâl Hanım da buradaymış; salonun en arkasında, kamerasıyla, elli yıl önceki gibi kadrajın dışında.'],
      [N, 'Telefonun kutuda ve kutunun içinde bir kez titriyor; kimse duymuyor, sen duyuyorsun. Hastane, ya da Defne, ya da Kaan; kalemini sıkıyorsun.'],
      [N, 'Nurhan Hoca senin sırana doğru yürüyor; topuk sesleri yaklaşıyor, yavaşlıyor ve tam arkanda duruyor. Bir haftadır her şey tekrar ediyor, ama bu sefer sen başka birisin.']],
      ipucu: 'Sınav büyüsüz ama kararın değil. Oturup yazarsan bir sözü tutarsın; Hoca’ya anlatırsan bir müttefik kazanırsın; kalkıp gidersen kâğıt boş kalır, kalbin dolu.',
      choices: [
        { t: 'Kalemi kâğıda bastır. Bildiğin kadar. Yalnızca o kadar.', to: 'i3b', set: 'sinava_gir', guven: { anne: +1 } },
        { t: 'Arkana dön, fısılda: “Hocam, Nermin Hanım hastanede. Bahçeden çıktı.”', to: 'i3b', set: 'hocaya_anlat', guven: { kaan: +1 } },
        { t: 'Kâğıdı boş bırak, kalk, telefonu kutudan al, çık', to: 'i3b', set: 'sinavi_birak', guven: { kaan: +1, anne: -1 } }] },

    i3b: { set: 'okul', on: ['hoca'], lines: [
      [N, 'Kalemi kâğıda bastırıyorsun. Birinci soru, bildiğin kadar; ikinci soru, biraz; dördüncü soru, üçüncü yol kaleminin altında yavaşça açılıyor, senin, gerçekten senin. Bitirdiğinde salonun yarısı hâlâ yazıyor.', 'sinava_gir'],
      [N, 'Nurhan Hoca kâğıdını alıyor, bakmadan katlayıp ceketinin cebine koyuyor ve “Pazartesi konuşuruz” diyor. Bu sefer gülümsüyor; bir öğretmen bunu söylediğinde bazen iyi bir şey olur.', 'sinava_gir'],
      [N, 'Fısıldıyorsun ve Nurhan Hoca’nın topuk sesi bir saniyeliğine duruyor. Sonra kulağına eğiliyor: “Sınavını yaz. Sonra kapıda bekle. Ben de geliyorum.” Doğrulup yürüyor; topuk sesleri bu sefer daha hızlı.', 'hocaya_anlat'],
      [N, 'Kâğıdı boş bırakıp kalkıyorsun ve salon başını kaldırıyor. Nurhan Hoca seni durdurmuyor; kapıya vardığında arkandan sesi geliyor: “Kâğıdın boş ama adın yazılı. Bu da bir şey.”', 'sinavi_birak'],
      [N, 'Koridorda telefonu açıyorsun; Defne yazmış: “Nabız yükseldi. Anneannen şarkı söylüyor. Doktor şaşkın. Bu kişi… ben… ağlıyorum, sorma.”', 'sinavi_birak'],
      [N, 'Sınav bitiyor, salon boşalıyor, sıralar çekilip duvara dayanıyor. Nurhan Hoca kapıda, elinde kâğıtlar ve Ocak defteri değil, daha ince, cep boyu, kahverengi küçük bir defterle duruyor.'],
      ['hoca', 'Bunu dün gece kendime yazmışım. Uyumadan önce. Döküm içmeden önce. Sabah çantamda buldum. Okudum. Bir şey anlamadım ama sana göstermem gerektiğini anladım.'],
      [N, 'Cep defterinin ilk sayfasında Nurhan Hoca’nın aceleyle yazılmış kendi el yazısı var: Bakırlıya güven. Cumartesi Ocak’ta onun yanında dur. Rıza’yı sorma, unut. Ama ıslığı unutma. N.'],
      [N, 'Rıza; ona okumuştun ve bir saatliğine bilmişti. Döküm içmeden önce kendine yarısını unutup yarısını tutmak için bir not yazmış, ıslığı unutma; kendi büyüsünü bir hileyle, yarım yamalak aşmış.', 'hocaya_okudu'],
      [N, 'Rıza; bu adı nereden biliyor? Sen okumamış, defteri kapatmıştın. Belki Nurhan Hoca döküm içmeden önce bir saatliğine kendi kendine bakmış, belki harfler bir kez kaymamış.', '!hocaya_okudu'],
      ['hoca', 'Bir şey soracağım. Cumartesi Ocak’ta döküm kimin yanında dursun? Notum senin yanında diyor. Ama ben notlarıma her zaman güvenmem. Bazen geçmişteki ben, bugünkü benden aptaldır.']],
      ipucu: 'Döküm Ocak’ta bir taraf seçebilir ya da tarafsız kalabilir. Yanında olmasını istersen bir güç kazanırsın; ortada kalmasını istersen Ocak’ın terazisini korursun.',
      choices: [
        { t: '“Yanımda durun. Notunuz doğru.”', to: 'i4', set: 'hoca_yaninda', guven: { anne: +1 } },
        { t: '“Ortada durun. Biri ortada durmalı. Ocak bir terazi değil mi?”', to: 'i4', set: 'hoca_ortada', guven: { defne: +1 } }] },

    i4: { set: 'hastane', bolum: 'Öğleden sonra · Hastane kantini', on: ['ece', 'arda'], lines: [
      [N, 'Nurhan Hoca başını sallayıp not defterine bir şey ekliyor: Yanında. Altını çiziyor. “Unutursam bunu okurum. Unutmazsam da okurum. Altı çizili şeyleri severim.”', 'hoca_yaninda'],
      [N, 'Nurhan Hoca bir süre sana bakıyor. “Terazi. Matematikçiye terazi dersen kalbini kazanırsın” diyor ve not defterine yazıyor: Ortada. Altını çizmiyor; ortadaki şeylerin altı çizilmez.', 'hoca_ortada'],
      [N, 'Hastane kantini bodrum katta, penceresiz ve floresan ışıklı; plastik masalar, sarı sandalyeler, bir çay ocağı ve bir buzdolabı dolusu ayran. Ece bir masada, önünde iki çay, karşısında Arda oturuyor.'],
      [N, 'Arda önlüğünü çıkarmamış, Köpük’ten koşarak gelmiş olmalı. Masada bir termos ve bir kutu kurabiye var; kantinin çayını hiç içmemiş, Ece’ninkini de kendi termosundan doldurmuş, kahve ailesinin onuru söz konusu.'],
      [N, 'İskelede Arda’nın yanına oturup ateşi kurcalamıştın. Arda bugün seni görünce ayağa kalkıp kendi sandalyesini sana çekiyor ve kendisi ayakta kalıyor.', 'ates_arda'],
      [N, 'İskelede Ece’nin yanına, ateşin dibine oturmuştun. Ece bugün seni görünce elini masanın üstünde avucu yukarı açıyor; elini koyuyorsun ve kapatıyor.', 'ates_ece'],
      [N, 'İskelede Kaan’ın yanına gitmiştin ve Ece bunu gördü. Bugün sana bakışında kıskançlık değil, bir soru var: o mu? Cevap vermiyorsun, Ece de sormuyor.', 'ates_kaan'],
      [N, 'Ece’yi otoyola, babasının yanına götürmüştün. Ece bugün sana babasının mesajını gösteriyor: “Kurtarıcı geldi. Ben eve döndüm. Kolileri bir daha açmayacağım. Sizi bekleyeceğim. İkinizi.”', 'ece_babaya'],
      [N, 'Ece bir süre çayını karıştırıyor ve kaşık bardağa vuruyor, tık tık tık, bir saat gibi. Sonra kaşığı bırakıyor.'],
      ['ece', 'Karar verdim. Yarın Ocak’ta yeter diyeceğim. Herkesin önünde. Lâl Hanım’ın önünde. Arda’nın pirinç cezvesinin önünde. Kamyonet gelsin, annem gelsin, Mert gelsin. Ya da ben gideyim. Bir şey olsun.'],
      ['ece', 'Ama ondan önce yedinciyi söyleyeceğim. Söylemezsem pirinç onu alır. Ve ben o kelimeyi kaybetmek istemiyorum. Onu birine vermek istiyorum. Söyleyerek.'],
      [N, 'Ece’nin söylenmemiş altı kelimesi; korkuyorum, İzmir’i sevmiyorum, Mert’in kalesi. Ve yedincisi, fincanın ortasında, bu masada oturan bir kişiye: sana.', 'soylenmeyen'],
      [N, 'Arda ellerini önlüğünün cebine sokmuş, masanın yanında ayakta duruyor. Ece konuşurken bir kez bile ona bakmıyor ve Arda bir kez bile Ece’den gözünü ayırmıyor.'],
      [N, 'İki gün önce Arda’ya Ece’ye nasıl baktığını söylemiştin. Arda bugün sana yardım ister gibi, ya da izin ister gibi, ya da ikisi birden bakıyor.', 'ece_arda'],
      ['arda', 'Pirinç adına bir şey söyleyeyim. Yeter dediğin an bedel gelir. Ocak’ta dersen bedeli herkesin önünde ödersin. Ama… bedeli ödeyeceğin kelimeyi önceden söylersen…'],
      [N, 'Arda cümlesini bitirmiyor ve kantinin floresanı bir kez titriyor. Ece başını kaldırıp Arda’ya bakıyor; bugün ilk kez.']],
      ipucu: 'Ece bir plan yaptı ve Arda bir cümleyi yarıda bıraktı. Ece’nin planını desteklersen yarına güç verirsin; önce söylemesini istersen bugüne; Arda’yı cesaretlendirirsen başka bir kapıyı açarsın.',
      choices: [
        { t: '“Ocak’ta de. Ben yanında olacağım. Herkesin önünde.”', to: 'i4b', set: 'ece_ocakta', guven: { ece: +1 } },
        { t: '“Yedinciyi bugün söyle. Şimdi. Bana. Yarına bırakma.”', to: 'i4b', set: 'ece_once', guven: { ece: +1, anne: +1 } },
        { t: 'Arda’ya dön: “Cümleni bitir Arda. Ece’ye. Bekleme. Pirinç değilsin.”', to: 'i4b', set: 'arda_cesaret', guven: { arda: +1, ece: +1 }, toast: 'Arda’nın kulakları yandı.' }] },

    i4b: { set: 'hastane', on: ['ece', 'arda'], lines: [
      [N, 'Ece başını sallıyor. “Yanımda. Tamam. O zaman korkmam. Ya da korkarım ama dizim titremez. Dizimin titremesi yeter bana.”', 'ece_ocakta'],
      [N, 'Ece’ye bugün söylemesini söylüyorsun. Ece bir süre sana bakıp ağzını açıyor; kantinin uğultusu, çay ocağının fokurtusu, bir hemşirenin telefonu. Ece ağzını kapatıyor.', 'ece_once'],
      ['ece', 'Burada değil. Kantinde değil. Floresan ışığında söylenmez o. Yarın. Söz. Ocak’tan önce. Yeter demeden önce. Sana. Ama burada değil.', 'ece_once'],
      [N, 'Arda’ya dönüyorsun ve Arda önce bembeyaz, sonra kıpkırmızı oluyor. Ece ikinize bakıp anlamıyor; Arda bir adım atıp masanın yanına, Ece’nin yanına geliyor.', 'arda_cesaret'],
      ['arda', 'Ece. Cumartesi gecesi kafeye geldiğinde ağlıyordun. Ben sana pirinçten kahve yaptım. Yapmamalıydım. Yaptım çünkü gitmeni istemedim. Bu benim dileğimdi, seninki değil. Fincanı ben tuttum.', 'arda_cesaret'],
      [N, 'Ece’nin elindeki çay bardağı yavaşça, hiç ses çıkarmadan masaya iniyor. Arda’ya bakıyor ve bir şey söylemiyor; gözleri dolu, ama öfkeden değil.', 'arda_cesaret'],
      ['ece', 'Yani… sen de mi? Herkes mi beni burada tutmak istiyor? Ben de mi? Bu kadar çok insan aynı şeyi isteyince ne olur? Pirinç bile taşıyamaz bunu.', 'arda_cesaret'],
      [N, 'Kantinin kapısı açılıyor ve elinde bir kâğıtla Defne giriyor; yüzü bembeyaz değil, koşmaktan kızarmış. Masaya gelip kâğıdı ortaya koyuyor.'],
      ['defne', 'Doktor taburcu ediyor. Akşam. Bir şey bulamamışlar. Babamlar da “Eve götürün” dedi. Ambulansla. Bu kişi… ben… ambulansın yanında oturacağım. Babaannemin elini tutacağım. Bakmasa da.'],
      [N, 'Defne iki gün önce fincanına babaannem bana baktı diye fısıldamıştı, sen de gördüm diye cevap yazmıştın. Defne bugün sana bakıp bir kez başını sallıyor; gördüm.', 'telveye_yaz'],
      [N, 'Defne’nin elinde bir şey daha var: krem rengi, kenarları yaldızlı bir Gümüş Fincan kartı. Arkasında bu sefer kalp yok, eğik, gümüş mürekkeple tek bir satır var: Bakırın kızı, bu akşam yedide. Yalnız gel ya da gelme. L.'],
      ['defne', 'Hemşire verdi. Bir kadın bırakmış, sabah. Kürk yakalı. Orkideli. Sana verilecekmiş. Hemşire “Anneanneniz mi?” dedi. Bu kişi… ben… güldüm. Gülmemeliydim.']],
      next: 'i4c' },

    i4c: { set: 'hastane', bolum: 'Üçüncü kat · Kardiyoloji', on: ['arda'], lines: [
      [N, 'Kantinden çıkarken Arda kolunu tutuyor: “Bir dakika. Üçüncü kat. Nişanlı amca orada. Annem söyledi. Tek başıma çıkamıyorum. Babaannemin kahvesi yüzünden kırk yıl bekledi o adam.”'],
      [N, 'Üçüncü kat kardiyoloji; koridor daha sessiz, daha sıcak. Aralık bir kapının ardında yaşlı bir adam yatağın kenarına oturmuş pencereden bakıyor; elinde katlanmış bir gazete var, okumuyor.'],
      [N, 'Adam Arda’yı görünce gülümseyip gazeteyi bırakıyor. “Köpük’ün çocuğu. Hatçe Hanım’ın torunu. Gel. Kahve getirmedin, değil mi? Doktor yasak dedi. Kırk yıldır kahve içmesem ölürdüm, şimdi içersem ölürmüşüm.”'],
      [N, 'Arda ellerini önlüğünün cebine sokmuş, yatağın ucunda duruyor ve konuşamıyor. Adam önce ona, sonra sana bakıyor.'],
      ['arda', 'Amca. Babaannem size bir kahve yapmış. Kırk yıl önce. Pirinçten. Bir şey dilemişsiniz. Ben… özür dilerim. Babaannem adına. Bilmiyordum. Yani biliyordum ama anlamamıştım.'],
      [N, 'Adam gülüyor; göğsü sarsılıyor, öksürüyor, kalbini tutuyor, sonra elini sallıyor. “Özür dileme. Hatçe Hanım bana sordu. Dikkatli dile dedi. Ben dikkatli değildim. Düğün ertelensin dedim.”'],
      [N, 'Adam pencereye dönüyor. “Hayriye’yle evlenecektik. Bir hafta kala korktum. Kafeye girdim, kahve içtim. Ertelensin. Kırk yıl ertelendi. Hayriye bekledi. Ben bekledim. Her gün aynı masada. Yeter demedim.”'],
      ['arda', 'Neden? Yeter deseydiniz biterdi. Düğün olurdu.'],
      [N, 'Adam bir süre cevap vermiyor, sonra Arda’ya değil sana bakıyor. “Çünkü yeter dersem bir kelime gidecekti. Söylemediğim en önemli kelime. Hayriye’ye hiç söylemediğim. Kaybetmekten korktum. Kırk yıl.”'],
      [N, 'Ece’nin yedinci kelimesi; söylenmeyen, Ece yeter dediği an pirincin alacağı kelime. Bu adam kırk yıl o kelimeyi korumak için beklemiş ve onu Hayriye ölene kadar hiç söylememiş.'],
      [N, 'Adam yorgun, göğsü inip kalkıyor. Pencerenin dışında güvercinler var; Arda’nın gözleri dolu, adamın elindeki gazete titriyor. Kırk yıl, bir masa, bir kelime.']],
      ipucu: 'Bu adam Ece’nin ileride olabileceği biri. Ona söylemediği kelimeyi şimdi söylemesini önerirsen pirincin kapısını sınarsın; onu dinlenmeye bırakırsan kırk yıllık bekleyişe saygı gösterirsin.',
      choices: [
        { t: 'Yanına otur: “Söyleyin. Şimdi. Hayriye Hanım’a. Duymasa da. Sonra yeter deyin.”', to: 'i4d', set: 'amca_soyle', guven: { arda: +1, ece: +1 }, toast: 'Adam gazeteyi katladı.' },
        { t: 'Arda’nın koluna dokun: “Dinlensin. Gidelim.”', to: 'i4d', set: 'amca_birak', guven: { arda: +1 } }] },

    i4d: { set: 'hastane', on: ['arda'], lines: [
      [N, 'Yatağın kenarına oturuyorsun. Adam sana uzun uzun bakıp pencereye, güvercinlere dönüyor; dudakları alçak, çok alçak bir sesle bir kelime söylüyor. Arda duymuyor, sen duyuyorsun.', 'amca_soyle'],
      [N, 'Sonra adam gülümseyip yüksek sesle “Yeter” diyor ve bir şey oluyor: pencerenin kenarındaki durmuş hastane saati bir kez tıklıyor ve yürümeye başlıyor.', 'amca_soyle'],
      [N, 'Arda’nın telefonu titriyor; annesinden bir fotoğraf gelmiş: Köpük’ün duvarındaki saat artık on biri yedi geçmiyor, yürüyor, kırk yıl sonra. Arda telefonu titreyen eliyle sana gösteriyor.', 'amca_soyle'],
      ['arda', 'Kelimeyi önce söyledi. Pirinç onu alamadı. Başka bir şey aldı mı? Amca, bir şey kaybettiniz mi? Bir kelime?', 'amca_soyle'],
      [N, 'Adam düşünüyor, ağzını açıp kapatıyor, sonra omuz silkiyor. “Bilmiyorum. Galiba hiçbir şey. Galiba bütün kelimelerimi kırk yılda söyledim, bir o kalmıştı. Söyledim. Bitti.”', 'amca_soyle'],
      [N, 'Arda’nın koluna dokunuyorsun ve Arda başını sallıyor; adama eğilip elini öpüyor, adam başını okşuyor. “Hatçe Hanım’ın torunu. Senin kahven daha iyi. Babaannenin kahvesi biraz yanıktı.”', 'amca_birak'],
      [N, 'Koridora çıkarken Arda duvara yaslanıp gözlerini kapatıyor. “Kırk yıl. Ece’nin kırk yılı olmasın. Sen de görüyorsun. Söylemeden yeter dememeli. Ya da söyleyip yeter demeli. Bir şey yapmalı.”', 'amca_birak'],
      [N, 'Hastanenin merdivenlerinden inerken Arda bir şey mırıldanıyor; bir şarkı değil, bir liste, söylemediği kelimeler. Kendi kendine sayıyor, sekizde duruyor; dokuzuncusunda yüzü kızarıyor ve susuyor.'],
      [N, 'Hastanenin kapısına vardığınızda akşam olmuş, saat altı buçuk; Gümüş Fincan’a yarım saat var. Yalnız gel ya da gelme. Arda “Ben de geleyim mi?” diye soruyor ve başını sallıyorsun: hayır, yalnız, bu sefer kartın dediği gibi.']],
      next: 'i5' },

    i5: { set: 'gazino', bolum: 'Akşam · Gümüş Fincan', mood: 'gece', on: ['lal'], lines: [
      [N, 'Akşam yedide Gümüş Fincan’ın neon tabelasının son harfi hiç yanmıyor: GÜMÜŞ FİNCA. Kapı aralık, içeride kimse yok, mumlar yanmıyor; yalnızca sahnenin üstünde tek bir spot var.'],
      [N, 'Spotun altındaki masada Lâl Hanım oturuyor. Bu akşam gece mavisi elbise değil, gri, sade, düğmesiz bir kazak giymiş; topuzunda orkide yok. Boynunda zincirin ucunda gümüş cezve, önünde iki fincan duruyor.'],
      [N, 'Yalnız gelmişsin; Kaan hastanede, Defne ambulansın yanında, Ece Arda’yla, anneannen Nermin Hanım’ın odasında. Yalnız gel ya da gelme; geldin.'],
      ['lal', 'Otur. Kahve yok bu akşam. Sadece fincan. Boş fincanlarla konuşmayı severim. Kimse bir şey dilemez. Kimse bir şey kaybetmez. Sadece konuşur.'],
      [N, 'Oturuyorsun. Masada iki gümüş, zarflı, eski fincan var; içleri bomboş ve tertemiz. Lâl Hanım birini parmağıyla sana doğru itiyor.'],
      ['lal', 'Nermin bir adım attı. Biliyorum. Gümüş bir çizgiyi silebilir dedim, silindi. Bir adımlık. Doğru söyledim. Ben hiç yalan söylemem, bakırın kızı. Yalnızca eksik söylerim. Kaan’dan öğrendin bunu.'],
      ['lal', 'Ve şimdi bir hastane, bir monitör, bir dalga. Hiç gitmesin. Saniye’nin kelimeleri. Ben değil. Ben yalnızca bir kapıyı açtım. Kapıdan geçen Nermin’di. Dileyen Saniye’ydi. Ben neyim? Bir kapı.'],
      [N, 'Lâl Hanım bunu düz bir sesle, şarkı söylemeden söylüyor. Ama eli boynundaki zincirde, gümüş cezveyi parmaklarının arasında durmadan, saat yönünde çeviriyor; tıpkı Kaan’ın boncuğu gibi.'],
      [N, 'Bodrumda bir negatif görmüştün: kulisteki aynanın önünde ağlayan bir kız, avucunda zincirli bir cezve. Aynı zincir şimdi karşında, aynı parmakların arasında.', 'negatif_al'],
      [N, 'Defterinin arasında bir program var: Fotoğraflar: Leman Sarraf. Bu kadının kendi söyleyemediği adı senin defterinde duruyor.', 'program_al'],
      [N, 'Telefonunda bodrumun fotoğrafları var; birinin arkasında yuvarlak, çocukça bir el yazısı: Bir kere de ben olayım. L.', 'telefonla_cek'],
      [N, 'Bodrumda fotoğrafı göğsüne bastırmıştın; bir kızın elli yıllık dışarıda kalışı. Şimdi o kız karşında, yetmiş yaşına yakın, gri bir kazakla, bir spotun altında, yalnız.', 'lale_acima'],
      [N, 'Bodrumda fotoğrafı kutuya geri atmıştın; bir kere de ben olayım diye iki kadını ayıran biri. Şimdi karşında ve öfken masanın üstünde, iki boş fincanın arasında duruyor.', 'lale_ofke'],
      [N, 'Okulun salonundaki sandalyede bulduğun kapak cebinde. Çıkarıp masaya, iki boş fincanın arasına koyuyorsun: L. S. Lâl Hanım kapağa bakıyor ama uzanmıyor; yorgun bir gülüşle gülüyor.'],
      ['lal', 'Gösteriye her yıl giderim. Elli yıldır. En arkada dururum. Bir fotoğraf çekerim. Kimse fark etmez. Bu yıl çok güzel bir gösteriydi. Bir kız herkesin kendisini dinlemesini diledi. Ben de bir zaman öyle bir şey dilemiştim. Kimse beni dinlemedi.'],
      ['lal', 'Bir de bir düğme. Biliyorum. Nermin’in avucunda. Saniye’nin annesinin yeleğinden. Pazar gecesi yakandan aldım, sen fark etmedin. Nermin’e verdim. Saniye’nin seni çağırdığını sansın diye. Saniye çağırmazdı. Ben çağırdım.']],
      ipucu: 'Lâl Hanım her şeyi kabul ediyor, bir şey hariç. Adını söylersen ona bir ayna tutarsın; düğmeyi sorarsan hesabını sorarsın; hayır dersen ilk defa ona gerçekten karşı durursun.',
      choices: [
        { t: 'Gözlerinin içine bak: “Leman.”', to: 'i5b', set: 'lal_leman', guven: { anne: +1 }, toast: 'Lâl Hanım’ın eli zincirde durdu.' },
        { t: '“O düğmeyi geri istiyorum. Ve anneannemden özür dilemenizi.”', to: 'i5b', set: 'lal_dugme', guven: { anne: +1, kaan: +1 } },
        { t: 'Fincanı geri it: “Hayır. Bu masada hiçbir şey konuşmayacağım.”', to: 'i5b', set: 'lal_hayir', guven: { kaan: +1, defne: +1 } }] },

    i5b: { set: 'gazino', mood: 'gece', on: ['lal'], lines: [
      [N, 'Leman; kelime masanın üstüne düşüyor. Lâl Hanım’ın eli zincirde duruyor, gümüş cezve parmaklarının arasında hareketsiz kalıyor. Spotun ışığı yüzünde ve bir an, yalnızca bir an, on altı yaşında bir kızın yüzü beliriyor.', 'lal_leman'],
      ['lal', 'Bu adı… Bu adı kimse söylemez artık. Ben söyleyemem. Kimse de söylemez, çünkü kimse bilmez. Saniye bilir, söylemez. Nermin bilir, söylemez. Sen. Sen nereden…', 'lal_leman'],
      [N, 'Lâl Hanım cümlesini bitirmiyor. Kendi adını duymak, birinin bir yaraya parmağıyla bastırması gibi; acı ve rahatlama aynı anda. Gözlerini kapatıyor.', 'lal_leman'],
      [N, 'Düğmeyi ve özrü istiyorsun. Lâl Hanım kuru, kısa bir gülüşle gülüyor, sonra cebinden bir şey çıkarıp masaya koyuyor; gümüş bir düğme değil, etiketsiz, boş bir şişe.', 'lal_dugme'],
      ['lal', 'Özür. Biliyor musun, Saniye’nin özrü elli yıldır bende. Ve ben de hiç özür dilemedim. Kimseye. Belki şişeden çıkmayan bir kelime, başkasının ağzından da çıkmıyor. Düğme Nermin’de. Kalsın. Bir şey hatırlatsın.', 'lal_dugme'],
      [N, 'Hayır diyor ve fincanı geri itiyorsun; gümüş fincan masanın üstünde kayıp Lâl Hanım’ın önünde duruyor. Lâl Hanım önce fincana, sonra sana bakıp başını yana eğiyor.', 'lal_hayir'],
      ['lal', 'Hayır. Ne güzel. Kaan sana geri verdi demek. Bir ad karşılığında. Çocuklar. Elli yıl önce biz de böyle aptaldık. Ama hayır dedin, konuşmayacağım dedin ve hâlâ oturuyorsun. Demek konuşacağız.', 'lal_hayir'],
      [N, 'Spotun ışığı gazinonun boş salonunda yalnızca bu masayı aydınlatıyor; arkada, karanlıkta kırmızı kadife koltuklar, beyaz örtülü masalar, sönük mumlar var. Avizenin eksik kristalleri bir yerde tıngırdıyor; rüzgâr mı, biri mi, bilinmiyor.'],
      [N, 'Sahnenin kenarında, perdenin dibinde kapağı olmayan, eski, siyah, deri kılıflı bir fotoğraf makinesi duruyor. Lâl Hanım’ın gözü bir an ona kayıp geri dönüyor.'],
      [N, 'Lâl Hanım fincanları üst üste koyup bir kule yapıyor, sonra zincirindeki cezveyi çıkarıp kulenin tepesine yerleştiriyor. Spot üçünü birden aydınlatıyor.'],
      ['lal', 'Teklifim değişti. Yarın gece Ocak’ta bakır cezveyi bana kendi elinle, gönüllü verirsen, iki şey vereceğim. Kaan’ın kelimesini, yani senin adını, ona geri. Ve Nermin’in çizgisini. Silinir. Bir daha düşmez.'],
      ['lal', 'Saniye’nin özrünü vermem. O benim. Elli yıldır benim. Bunu da bil. Bir kelime her şeyi çözmez. Bazen bir kelimeyi saklamak, onu söylemekten daha çok şey söyler.'],
      [N, 'Neden, diye soruyorsun, neden bakır cezve? Gümüşün her şeyi var, bütün şehrin kayıp kelimeleri; ne eksik? Lâl Hanım cevap vermiyor; elini masanın üstünde, cezvenin yanında tutuyor ve parmakları titriyor.'],
      ['lal', 'Gümüş saklar. Ama kendi bekçisinden aldığını saklamaz. Yok eder. Elli yıl önce bir şey diledim ve gümüş benden bir şey aldı ve hiçbir şişeye koymadı. Bakır, söyleneni yapar. Gümüş yapamaz. Bunu düşün.']],
      ipucu: 'Lâl Hanım ilk defa bir şeyi eksiksiz söylemeye yaklaştı. Teklifi düşüneceğini söylersen yarına bir kapı bırakırsın; reddedersen cezveni korursun ama Kaan’ın kelimesi ve Nermin’in çizgisi masada kalır.',
      choices: [
        { t: '“Yarın gece. Ocak’ta. Düşüneceğim.”', to: 'i6', set: 'teklif_dusun', guven: { kaan: +1 } },
        { t: '“Hayır. Cezve satılık değil. Gönüllü de değil.”', to: 'i6', set: 'teklif_ret', guven: { anne: +1 } }] },

    i6: { set: 'sokak', bolum: 'Gece · Yeşil kapı', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Lâl Hanım başını sallıyor: “Düşün. Gece uzun. Bu şehirde herkes gece düşünür ve sabah pişman olur.” Spotu söndürüyor ve karanlıkta bir süre yalnızca gümüş cezve parlıyor.', 'teklif_dusun'],
      [N, 'Hayır; Lâl Hanım bir süre karanlıkta sana bakıyor. “İnat. Saniye’den. Pekâlâ. Yarın Ocak karar verir. Ocak her zaman benden daha az kibar olmuştur.”', 'teklif_ret'],
      [N, 'Gazinodan çıkarken kapıda bir an duruyorsun; neon tabela vızıldıyor, GÜMÜŞ FİNCA. Arkanda, karanlık salonda Lâl Hanım şarkıyı tek başına mırıldanıyor; nakarat, yüksek yer, ve bu sefer, ilk kez, yüksek yerde sesi bir an titriyor.'],
      [N, 'Sahil yolunda yürürken denize bakıyorsun. İskelenin ucunda dün gece ateşin yandığı yerde kararmış bir teneke ve ıslak çakıllar duruyor. Bir haftada bu şehrin her köşesine bir anı bırakmışsın ve hepsi yarın gece bir masanın etrafında toplanacak.'],
      [N, 'Gece dokuzda yokuşta, yeşil kapının önünde kapıları açık, ışıkları sönük bir ambulans duruyor. Nermin Hanım’ı bir sedyede içeri taşıyorlar; Defne sedyenin yanında, babaannesinin elini tutarak yürüyor.'],
      [N, 'Sedye çizginin üstünden geçerken bir şey oluyor: Nermin Hanım derin bir nefes alıyor. Artık monitör yok ama nefesini herkes duyuyor; gözleri hâlâ kapalı, ama nefesi daha derin. Ev.'],
      [N, 'Kaan kapının yanında, yorgun, ceketi yine bir tarafından içe kıvrık duruyor. Seni görünce bir adım atıp duruyor, sonra bir adım daha atıyor.'],
      [N, 'Hastanede Kaan’ın yanında oturmuştun ve omzunda uyumuştu. Kaan bunu hatırlıyor; seni görünce eli kendi omzuna, senin başının olmadığı yere gidiyor.', 'kaanla_kal'],
      [N, 'Kaan’a Lâl Hanım’ın teklifini anlatıyorsun: cezve karşılığında senin adın ve Nermin’in çizgisi. Kaan dinliyor ve kaşları birbirine yaklaşıyor.'],
      ['kaan', 'Hayır. Bunu yapma. Adını geri almak için cezveni verme. Ben sana Orta derim. Ömür boyu derim. Orta güzel bir ad. Kendim buldum. Lâl bunu alamaz.'],
      [N, 'Adını cumartesi geri alacağınızı söylemiştin ona. Kaan şimdi bunu sana geri veriyor gibi: almasak da olur.', 'adimi_geri'],
      [N, 'Orta kalsın demiştin ve Kaan bunu hatırlıyor; Lâl Hanım’ın teklifini duyunca gülümsüyor. “Sen kalsın demiştin. Ben de kalsın diyorum. Kalsın.”', 'orta_kalsin'],
      [N, 'Ona sormadan nasıl yaparsın demiştin ve Kaan bu sefer soruyor: “Ne istiyorsun? Sen. Adını mı? Cezveyi mi? Ben ne dersen onu yaparım. Sormadan yapmayacağım. Söz vermiştim.”', 'kaana_sitem'],
      [N, 'Kaan bir süre susup bahçenin içine, evin aydınlık penceresine bakıyor. “Babaannem uyanırsa ilk kimi görsün istiyorum biliyor musun? Saniye’yi. Elli yıldır bunu istiyor. Ben değil. Defne değil. Saniye.”'],
      [N, 'Bahçenin içinde, evin kapısında Defne duruyor, sedye içeri girmiş. Defne’nin eli kapının kasasında; önce sana, sonra Kaan’a bakıp içeri giriyor.'],
      [N, 'Kaan cebinden iki şeker, sade için ve orta için, çıkarıyor; bu sefer avucuna koymuyor, birini kendi ağzına atıp öbürünü sana uzatıyor. “Hastanede yemek yemedim. Bu sayılır mı?” Sayılmaz; yine de şekeri ağzına atıyorsun.'],
      [N, 'Yokuşun başında anneannenin evinin penceresi karanlık. Anneannen hastaneden dönmüş olmalı, ya da dönmemiş; telefonuna bakıyorsun, mesaj yok. Anneannen zaten hiç mesaj atmaz.']],
      ipucu: 'Bir haftanın en uzun gecesinin sonundasınız. Kaan’a sarılırsan bir şeyi kapatırsın; yanına oturursan bir şeyi beklersin; onu babaannesinin yanına yollarsan ona kendi gecesini verirsin.',
      choices: [
        { t: 'Ona sarıl. Bir şey söyleme.', to: 'i7', set: 'kaana_saril', guven: { kaan: +1 } },
        { t: 'Bahçe kapısının önündeki taşa otur: “Biraz oturalım. Babaannen uyusun.”', to: 'i7', set: 'kaanla_otur2', guven: { kaan: +1, defne: +1 } },
        { t: '“Git, yanında ol. Ben eve dönüyorum. Yarın uzun.”', to: 'i7', set: 'kaani_yolla', guven: { anne: +1, defne: +1 } }] },

    i7: { set: 'sokak', mood: 'gece', on: ['kaan?!kaani_yolla'], lines: [
      [N, 'Sarılıyorsun. Kaan önce kıpırdamıyor, sonra kolları sırtında sıkıca birleşiyor; bir hafta, bir ambulans, bir ad, hepsi bir sarılmanın içinde. Kaan başını omzuna gömüp bir kez “Orta” diyor.', 'kaana_saril'],
      [N, 'Taşa yan yana oturup sırtınızı kapının demirine dayıyorsunuz. Bahçeden limon kokusu geliyor; içeriden Defne’nin alçak sesi babaannesine bir şey anlatıyor, program okur gibi değil, masal anlatır gibi.', 'kaanla_otur2'],
      [N, 'Kaan “Haklısın” diye başını sallıyor, sonra eğilip alnını bir saniyeliğine alnına dayıyor ve kapıdan içeri giriyor. Arkasından kapanan kapının sesi bu sefer kısa.', 'kaani_yolla'],
      [N, 'Gece yarısına yaklaşırken yokuşu çıkıyorsun; bakkal kapalı, fırın kapalı, lambalardan biri yine yanıp sönüyor. Eve girdiğinde ev sessiz, annen uyuyor ve anneannenin kapısı aralık.'],
      [N, 'Anneannenin odası boş; yatak yapılmış, hiç yatılmamış. Radyo masanın üstünde kapalı, yeleği sandalyenin arkasında, düğmeleri ilikli; en üstteki boşluk çarpık bir dikişle kapatılmış, senin dikişin ya da onunki.'],
      [N, 'Odana koşuyorsun ve masanın üstünde kese yok.'],
      [N, 'Bir daha bakıyorsun: çekmeceler, yatağın altı, çantan. Kese yok, cezve yok, fincan yok. Bir haftadır yanından ayırmadığın kese hastaneden döndüğünde masanın üstündeydi; şimdi yok.'],
      [N, 'Annenin odasının kapısını aralıyorsun; annen yüzü duvara dönük uyuyor. Komodindeki telefonunun ekranı açık ve anneanneden saat on birde gelmiş bir mesaj var: “Nermin’in yanına gidiyorum. Merak etme. Torunuma söyleme.” Annen “Anne, gece yarısı?” diye cevap yazmış, cevap yok. Anneannen hiç mesaj atmaz; bu gece atmış.'],
      [N, 'Masanın üstünde yalnızca bir şey var: dokuz zeytin çekirdeği, dizili, dokuz dokuz. Anneannenin işareti: ben aldım, benim.'],
      [N, 'Dokuz çekirdeğin yanında anneannenin titrek el yazısıyla bir kâğıt parçası duruyor: Bir fincan, bir dilek. Sen bana sordun ilk gece, bedeli var mı diye. Var. Bu sefer ben ödeyeceğim. Sen yeter ödedin.'],
      [N, 'Kâğıdı avucunda buruşturuyor, sonra düzeltiyor, sonra katlayıp cebine koyuyorsun. Anneannen bir şey yazmış ve yazılan gider; ama bu kâğıt bir fincana değil, sana yazılmış ve kalıyor.'],
      [N, 'Pencereye koşuyorsun. Yokuşun sonunda, yeşil kapının ardında, evin mutfak penceresinde ışık yanıyor ve pencerede bir gölge var: bir topuz, bir hırka, ocağın başında.'],
      [N, 'Elli yıl boyunca anneannen o kapıdan hiç girmedi; bu gece girmiş. Sen gazinodayken, sen yokuşta Kaan’la otururken; bir kese, bir cezve, bir fincan ve bir dilek.']],
      next: 'i8' },

    i8: { set: 'sokak', bolum: 'Gece yarısı · Nermin’in mutfağı', mood: 'sihir', on: ['anne', 'nermin', 'kaan'], son: true, lines: [
      [N, 'Yokuşu koşarak iniyorsun. Yeşil kapı açık; çizginin üstünden geçiyorsun, bahçe, limon ağacı, hasır sandalye. Evin kapısı aralık ve mutfaktan bakır kokusu geliyor; eski bir kitabın, yağmurdan sonra toprağın kokusu.'],
      [N, 'Mutfak küçük: bir ocak, bir masa, iki sandalye. Masanın üstünde ağzı açık kese, ocakta ateşi sönmüş bakır cezve ve masada içinde kurumuş telve olan, kenarı yaldızlı mineli bir fincan var.'],
      [N, 'Anneannen mor hırkası omuzlarında, masada oturuyor; elleri fincanın iki yanında, katlı gözlüğü masada, gözleri kapalı.'],
      [N, 'Ocağın yanında açık bir kahve kutusu duruyor, Nermin Hanım’ın kahvesi, bir kaşık eksik. Tezgâhtaki şeker kâsesinin kapağı açık, bir şeker eksik. Musluktan bir damla düşüyor; bir fincan su, ne eksik ne fazla.'],
      [N, 'Kapıda Kaan ve arkasında Defne beliriyor; ikisi de pijamalı, ikisi de koşarak gelmiş. Kaan’ın elinde ışığı yanık bir telefon var; Defne’nin elinde hiçbir şey yok, ağzı açık.'],
      [N, 'Ve koridorun ucundaki yatak odasının kapısından bir ses geliyor: yere vuran bir baston. Tık, bir adım; tık, bir adım daha.'],
      [N, 'Nermin Hanım kapıda, bastonuna yaslanmış, ayakta duruyor; saçı omuzlarında gümüş bir nehir gibi, gözleri açık. Mutfağa, masaya, masadaki kadına bakıyor.'],
      ['nermin', 'Saniye. Mutfağımda ne arıyorsun? Gece yarısı. Elli yıl sonra. Kahve mi pişirdin? Benim ocağımda?'],
      [N, 'Anneannen gözlerini açıp Nermin Hanım’a bakıyor; yüzünde bir şey kırılıp hemen toparlanıyor, bir fincanın kenarındaki çatlak gibi, dökmez ama hep oradadır.'],
      ['anne', 'Pişirdim. Senin ocağında. Sen uyuyordun. Uyan dedim. Fincana. Nermin uyansın dedim. Kelimesi kelimesine. Uyandın.'],
      [N, 'Nermin Hanım’ın sesi güçlü; hastanedeki dalga yok artık. Düz, temiz, elli yıl önce sahnede ikinci sesi tutan bir kadının sesi bu; kendi mutfağında, kendi ocağının başında, kendi ayakları üstünde.'],
      [N, 'Kaan babaannesinin yanına koşuyor; Defne kapının kasasına yaslanmış, sessizce ama omuzları sarsılarak ağlıyor. Nermin Hanım torunlarına değil, Saniye’ye bakıyor.'],
      [N, 'Anneannen kapıda duran sana dönüyor. Bir hafta önce, gece yarısını bir geçe, senin kapının eşiğinde elinde kadife bir keseyle duruyordu; şimdi bir başkasının mutfağında, elinde boş bir fincanla oturuyor.'],
      [N, 'Anneannen sana bir şey söylemek için ağzını açıyor; her gün, her saat söylediği bir şey. Bu sabah hastanede on, öğlen telefonda beş kez, bu akşam bu mutfakta kendi kendine söylediği bir şey.'],
      ['anne', 'Gel…'],
      [N, 'Ve orada, o kelimenin olması gereken yerde bir boşluk var. Anneannen bir daha deniyor; dudakları, sen doğduğundan beri senin için kullandığı kelimenin şeklini alıyor, ama ses yok.'],
      [N, 'Kuzum. Bu sabah hastanede on kez, öğlen telefonda beş kez, bu gece bu mutfakta. Bir dilek, bir fincan ve o gün en çok söylenen kelime; telve kurudu.'],
      [N, 'Bir haftadır her sabah, her akşam, her kapı eşiğinde: gel kuzum, otur kuzum, uyu artık kuzum. Kelimenin kendisini hiç düşünmemiştin; bir kapı kolu gibi hep oradaydı, hep elinin altındaydı. Şimdi kol yok, kapı yerinde.'],
      [N, 'Anneannen gülümsemeye çalışıyor, başaramıyor. Gözlüğünü takıp çıkarıyor, hırkasının ucuyla uzun uzun siliyor; camlar zaten temiz. Ciddi bir şey söyleyecek, ama söyleyemiyor.'],
      [N, 'Anneannen elini sana uzatıyor, avucu yukarı, kelimesiz. Elli yıl önce bir kelime kaybetmişti, bu gece bir tane daha; gümüşün rafında bir şişe daha: kuzum, S.'],
      [N, 'Nermin Hanım bastonunu bırakıp bastonsuz yürüyor, masaya kadar, ve anneannenin karşısındaki sandalyeye oturuyor. İki sandalye, hastanedeki gibi; ama bu sefer ikisi de dolu.'],
      [N, 'Nermin Hanım masanın üstünde, boş fincanın yanında anneannenin elini tutuyor. “Kuzum diyemiyorsun artık, değil mi? Biliyorum. Ben de bir kere bir şey diledim, sana söylemedim. Elli yıl önce. Ben de bir kelime kaybettim.” Anneannen başını kaldırıyor.'],
      [N, 'Nermin Hanım hangi kelime olduğunu söylemiyor, belki söyleyemiyor. Kaan ağzı açık babaannesine bakıyor, Defne ağlamayı bırakıyor; mutfağın saati tıkırdıyor ve elli yıllık bir hikâyenin içinde bir kapı daha açılıyor.'],
      [N, 'Yedi günün altıncısı bitiyor. Yarın gece Ocak var ve anneannen sana artık kuzum diyemeyecek.'],
      [N, 'Ve mutfakta iki sandalye, iki kadın ve bir boş fincanla, devam edecek.']],
      gelecek: 'Gelecek bölümde: Vedasız Gidilmez. Ocak’tan önceki son gün, gümüşün mahzeni ve bir kızın elli yıllık adı.' }
  }
};
