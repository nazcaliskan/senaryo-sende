import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 9: "Yedi Saniye"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: sokak/disko (soğuk açılış, festival), kafe/safak (fırında meclis), sokak (meydan kurulumu), iskele/gece (sahne arkası),
//   sokak/disko (sahne), kafe/gece.
// KARAKTERLER: gamze, hamdi, doruk, anne, berk, tuna, mujgan, necdet.
// Okunan önceki bayraklar: k8_uyuyan_gonder / _ort, k8_is_muhasebe / _pazarlama / _birak, irem_yedi, k7_berk_affet / _ifsa,
//   k7_ucu_sahiplen / _mahalle, k6_canli_kurgu, k5_sozlesme_imza / _red, defter_meydan, k5_itiraz_kendi / _firin, k3_kuyruk_uc.
// Büyük kararlar: k9_plan_ham / k9_plan_pamuk / k9_plan_firin (j2), k9_teklif_kabul / k9_teklif_red (j4; kabul tuna_imzali koyar).
// Deliller (oyun): ham (7. bölüm, her yolda), basvuru, dm.

export const cast = {};

export const bolum9 = {
  start: 'j0',
  gorevler: [
    { id: 'e9_meydan', ad: 'Meydan', alt: 'Bugün Beşiktaş Meydanı’nda bir protokol imzalanacak. Sen o sahnede ne olacağını değiştirebilirsin.',
      adimlar: [{ id: 'meclis', ad: 'Fırındaki meclisle bir plan yap' }, { id: 'teklif', ad: 'Tuna’nın son teklifine cevap ver' }, { id: 'kanit', ad: 'Meydana kanıtı göster' }],
      gerek: 2,
      odul: { guven: { gamze: +1, doruk: +1 }, not: 'Meydandan sonra fırının kapısı gece yarısına kadar açık kaldı.' } }],
  onceki: [
    ['Uyuyan Hamdi Usta’nın fotoğrafını Tuna’ya gönderdin. Video iki milyon izlendi.', 'k8_uyuyan_gonder'],
    ['Hamdi Usta’nın üstünü battaniyeyle örttün, fotoğrafı çekmedin.', 'k8_uyuyan_ort'],
    ['Uykum Yatak’tan istifa ettin.', 'k8_is_birak'],
    ['Uykum Yatak’ın pazarlama müdürü oldun.', 'k8_is_pazarlama'],
    ['Muhasebede, Müjgan Hanım’ın yanında kaldın.', 'k8_is_muhasebe'],
    ['İrem’e göre dev ekran imzadan önce yedi saniye boş kalacak.', 'irem_yedi']],
  nodes: {
    j0: { set: 'sokak', mood: 'disko', soguk: true, lines: [
      [N, 'Meydanın ortasında iki katlı bir apartman büyüklüğünde, şişme, sarı bir ördek sallanıyor.'],
      [N, 'Sahnenin dev ekranında bir geri sayım var. Yedi. Altı. Beş.'],
      [N, 'Bir el mavi bir kabloyu tutuyor.']],
      next: 'j1' },

    j1: { set: 'kafe', mood: 'safak', bolum: 'Bölüm 9 · Yedi Saniye', on: ['gamze', 'hamdi', 'doruk'], lines: [
      [N, 'Pazar sabahı yedi. Fırının tezgâhının etrafında bir meclis toplanmış: Gamze, Hamdi Usta, Doruk, annen, Şükran Teyze. Tezgâhın üstünde çay bardakları ve bir tepsi sıcak ekmek.'],
      [N, 'Köşede Berk oturuyor, kamerası kucağında. Kamera çantasının üstüne biri keçeli kalemle “Kamera: Berk” yazmış.', 'k7_berk_affet'],
      [N, 'Berk gelmedi. Doruk telefonunu iki kez aradı, açmadı.', 'k7_berk_ifsa'],
      [N, 'Müjgan Hanım kapının yanında ayakta duruyor, elinde Bakiye kupası. “Pazar mesaim” diyor, kimse sormadan.', 'k8_is_muhasebe'],
      [N, 'Gamze sana bakmıyor. Tezgâhın üstünde telefonu duruyor; ekranda un çuvallarının üstünde uyuyan babası.', 'k8_uyuyan_gonder'],
      ['hamdi', 'Ben gördüm o videoyu. Uyumuşum. Kırk beş yılda bir kere uyudum, onu da çekmişler.', 'k8_uyuyan_gonder'],
      [N, 'Hamdi Usta bir battaniyeyi katlayıp tezgâhın altına koyuyor. “Biri üstümü örtmüş” diyor, kimseye bakmadan. “Saniye’den sonra ilk kez.”', 'k8_uyuyan_ort']],
      next: 'j1b' },

    j1b: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      ['gamze', 'O fotoğrafı kim gönderdi? Babam fırında tek başınaydı. Bir de sen.', 'k8_uyuyan_gonder'],
      [N, 'Herkes sana bakıyor. Şükran Teyze çay bardağını tabağına bırakıyor.', 'k8_uyuyan_gonder'],
      ['gamze', 'Bugün o sahnede ne olacağına karar vermemiz lazım. Ama önce bir şey söyle.', 'k8_uyuyan_ort'],
      ['gamze', 'Babamın üstünü örten sendin, değil mi?', 'k8_uyuyan_ort']],
      ipucu: 'Bu sofrada yalan söylersen, bir daha bu sofraya oturamazsın.',
      choices: [
        { t: '“Ben gönderdim. Tahliye dursun diye. Yanlış yaptım.”', to: 'j2', set: 'itiraf_foto', if: 'k8_uyuyan_gonder', guven: { gamze: +1, hamdi: +1 } },
        { t: '“Ben değilim. Tuna bir yolunu bulmuştur.”', to: 'j2', set: 'yalan_foto', if: 'k8_uyuyan_gonder', guven: { gamze: -2 } },
        { t: '“Evet. Uyuyordu. Uyusun istedim.”', to: 'j2', set: 'ortu_evet', if: 'k8_uyuyan_ort', guven: { gamze: +1 } },
        { t: 'Omuz silk: “Planı konuşalım.”', to: 'j2', set: 'ortu_sus', if: 'k8_uyuyan_ort' }] },

    j2: { set: 'kafe', mood: 'safak', on: ['gamze', 'doruk', 'anne'], soru: 'Bugün sahnede ne yapacaksınız?', lines: [
      [N, 'Gamze uzun süre bakıyor. “Ödeyeceksin bunu” diyor. “Bugün ödeyeceksin.” Sonra başını çeviriyor ama masadan kalkmıyor.', 'itiraf_foto'],
      [N, 'Gamze başını sallıyor, inanmadığı belli. Hamdi Usta tezgâhtan kalkıp fırına iniyor.', 'yalan_foto'],
      [N, 'Gamze bir şey demiyor. Ama bardağına ikinci şekeri atarken eli seninkine değiyor ve çekmiyor.', 'ortu_evet'],
      [N, 'Annen planı anlatıyor, tebeşirle tezgâhın tahtasına çizerek. Üç yol var.'],
      ['anne', 'Birincisi, ham kayıt. Dev ekran yedi saniye boş kalıyormuş. Sekiz sıfır üçü bütün meydan görür.', 'irem_yedi'],
      ['doruk', 'İkincisi, Pamuk. Mikrofonu kalabalığa uzatırım. Aynı soruyu sorarım: “Bu cümle kimin?” Meydan cevap versin.'],
      ['gamze', 'Üçüncüsü, kimse sahneye bakmasın. Meydanı buraya getiririz. Fırını açarız, herkese bedava ekmek. Ucu da.'],
      [N, 'Herkes sana dönüyor. Kararı sana bırakıyorlar.']],
      ipucu: 'Üç yol da bir şeyi kurtarır. Hiçbiri her şeyi kurtarmaz.',
      choices: [
        { t: '“Ham kayıt. Yedi saniye. Cemal Abi’yi ben ikna ederim.”', to: 'j2p', set: 'k9_plan_ham', if: 'irem_yedi', guven: { anne: +1 }, adim: 'e9_meydan.meclis',
          buyuk: 'Ham kaydı dev ekrana vermeye karar verdin.' },
        { t: '“Pamuk. Meydan kendisi söylesin.”', to: 'j2p', set: 'k9_plan_pamuk', guven: { doruk: +2 }, adim: 'e9_meydan.meclis',
          buyuk: 'Mikrofonu meydana vermeye karar verdin. Doruk’un sorusu, herkesin cevabı.' },
        { t: '“Meydanı fırına getirelim. Ekmek bizim cevabımız.”', to: 'j2p', set: 'k9_plan_firin', guven: { gamze: +1, hamdi: +2 }, adim: 'e9_meydan.meclis',
          buyuk: 'Meydanı fırına taşımaya karar verdin. Sahneyi Tuna’ya bıraktın.' }] },

    j2p: { set: 'kafe', mood: 'safak', on: ['gamze', 'anne'], lines: [
      [N, 'Şükran Teyze bardağını tabağına vurup herkesi susturuyor. “Bir yol daha var” diyor. “Bütün mahalle pijamayla gelsin. Her şey bir pijamayla başladı, pijamayla bitsin.”'],
      ['anne', 'Abla, Beşiktaş Meydanı bu. Pazar günü.'],
      [N, 'Şükran Teyze telefonunu çıkarıyor; apartman grubunun, çarşı esnafının, cami derneğinin grupları açık. Parmağı “gönder”in üstünde, sana bakıyor.']],
      ipucu: 'Şükran Teyze’nin bir mesajı akşama kadar bütün Beşiktaş’ı dolaşır.',
      choices: [
        { t: '“Gönder teyze. Ördekli olan öne geçsin.”', to: 'j3', set: 'pijama_cagri' },
        { t: '“Teyze, bugün herkes kendi gibi gelsin.”', to: 'j3', set: 'pijama_yok' }] },

    j3: { set: 'sokak', on: ['doruk'], lines: [
      [N, 'Meydanın yarısı pijamalı. Çizgili, puantiyeli, ayıcıklı; Şevket Amca’nınki kareli, bastonuna bir ördek bağlamış. Altın Başak’ın görevlileri kime ekmek dağıtacaklarını şaşırmış.', 'pijama_cagri'],
      [N, 'Öğleye doğru meydana iniyorsun. Şişme ördek kurulmuş, rüzgârda sallanıyor. Sahnenin iki yanında Altın Başak’ın paketli ekmekleri dağ gibi yığılmış: “Ucunu Da Yedim Ekmeği.”'],
      [N, 'Meydanın köşesinde Uykum Yatak’ın “Uyku Köşesi” standı var; üç yatak, üstlerinde uyuyan festivalciler. Standın başında senin adının yazdığı bir yaka kartı bekliyor.', 'k8_is_pazarlama'],
      [N, 'Meydanın köşesinde Uykum Yatak’ın “Uyku Köşesi” standı var. Necdet Bey yataklardan birinde, ayakkabılarıyla, uyuyor.', '!k8_is_pazarlama'],
      [N, 'Ucu kalabalığın arasında dolaşıyor, Altın Başak’ın ekmek yığınlarını kokluyor ve hiçbirine dokunmuyor.'],
      [N, 'Doruk mikrofonu kalabalığa uzatıyor: “Bugün neden buradasınız?” Bir kadın “Bedava ekmek” diyor. Bir çocuk “Köpek için” diyor.'],
      ['doruk', 'Görüyor musun? Kimse Altın Başak için gelmedi.'],
      [N, 'Annen meydanın ortasında, asfaltın üstüne tebeşirle kocaman harflerle bir şey yazıyor. Yaklaşınca okuyorsun: “Bir gün dokuz dakika.” Çocuklar etrafına toplanmış, annen onlara “dakika”nın yazımını anlatıyor.'],
      [N, 'Ekmek yığınlarının yanında kocaman, köpükten bir somun kostümü sallanıyor. İçinde bir üniversiteli var; yüzü kıpkırmızı, tişörtü terden yapışmış. “Altın Başak, altın lezzet” diye tekrarlıyor, sesi kısılmış.'],
      [N, 'Seni görünce duruyor. “Abi” diyor, kostümün deliğinden. “Üç saattir içindeyim. Çıkarsam yevmiye yok. Bir dakika tutsan, su içsem.”']],
      ipucu: 'Altın Başak’ın meydandaki tek ekmeği bir öğrenci. Şimdi o ekmeğin içi boşalabilir.',
      choices: [
        { t: 'Kostümün fermuarını aç, ona su getir.', to: 'j3k', set: 'kostum_yardim' },
        { t: '“Ver, ben girerim. Sahne arkasına bununla daha rahat geçerim.”', to: 'j3k', set: 'kostum_giy' },
        { t: '“Kusura bakma kardeşim, işim var.”', to: 'j3k', set: 'kostum_gec' }] },

    j3k: { set: 'sokak', on: ['doruk'], lines: [
      [N, 'Fermuarı açıyorsun. Öğrenci kostümden sıyrılıp asfalta oturuyor, şişeyi tek nefeste bitiriyor. “Volkan” diyor, elini uzatarak. “Makine mühendisliği, üçüncü sınıf.”', 'kostum_yardim'],
      [N, 'Köpük somunun içine giriyorsun. İçerisi sıcak, ter ve vanilya kokuyor. Doruk seni görünce o kadar gülüyor ki Pamuk elinden düşüyor.', 'kostum_giy'],
      [N, 'Öğrenci başını sallıyor ve tekrarlamaya devam ediyor: “Altın Başak, altın lezzet.” Sesi bir kelimede kırılıyor.', 'kostum_gec'],
      [N, 'Kalabalığın içinden bir çığlık geliyor. Beş yaşlarında bir kız, elinde peluş sarı bir köpek, ağlayarak dönüp duruyor. “Annem!” Etrafındakiler telefonla çekiyor, kimse eğilmiyor.']],
      ipucu: 'On beş bin kişinin içinde bir çocuk. Herkes çekiyor, kimse almıyor.',
      choices: [
        { t: 'Kızı omzuna al: “Annen seni yukarıdan görür.” Doruk’a seslen.', to: 'j3m', set: 'cocuk_omuz' },
        { t: 'Kızı sahnenin yanındaki anons masasına götür.', to: 'j3m', set: 'cocuk_anons' }] },

    j3m: { set: 'sokak', on: ['doruk'], lines: [
      [N, 'Kız omzunda, peluş köpeği başının üstüne kaldırmış. Doruk Pamuk’u havaya kaldırıp bağırıyor: “Sarı köpekli kızın annesi!” Otuz saniye sonra kalabalığın içinden bir kadın koşarak çıkıyor.', 'cocuk_omuz'],
      [N, 'Anons masasındaki görevli mikrofona eğiliyor: “Kayıp çocuğumuzu Altın Başak ekibi buldu! Annesi sahnenin yanına gelsin!” Kız elini bırakmıyor. Annesi geldiğinde görevli fotoğrafçı çağırıyor.', 'cocuk_anons'],
      [N, 'Sahnenin arkasında, en uzaktaki çadırın gölgesinde biri sana el sallıyor. İrem. Elinde bir telefon, kapüşonu başında.'],
      [N, '“Bugün bir sürprizi daha var” diyor, sesini alçaltarak. “Senin videondan bir kurgu: ‘Gün on dört.’ Sahnede, protokolden sonra, ya da gece hesabında. Mezarlık için.” Telefonundaki dosyayı gösteriyor.']],
      ipucu: 'İrem bu dosyayı üç ay boyunca her gün hazırladı. Bugün son kez açıyor.',
      choices: [
        { t: '“Sil onu. Bilgisayarından da.”', to: 'j3n', set: 'irem_sil' },
        { t: '“Doruk’a gönder. Ne yapacağımızı biz biliriz.”', to: 'j3n', set: 'irem_doruk' },
        { t: '“Bırak çıksın. On dört gün geçti zaten.”', to: 'j3n', set: 'irem_birak' }] },

    j3n: { set: 'sokak', on: ['doruk'], lines: [
      [N, 'İrem telefonuna bir şey yazıyor. “Tuna Bey’in bilgisayarına şifreyle giriyordum” diyor. “Şifre hâlâ aynı. Bitti.” Kapüşonunu indirip kalabalığa karışıyor.', 'irem_sil'],
      [N, 'İrem dosyayı gönderiyor. Doruk’un telefonu titriyor; Doruk ekrana bakıp başını sallıyor. “Tamam” diyor. “Bunun cevabını ben çekerim.”', 'irem_doruk'],
      [N, 'İrem bir an sana bakıyor. “Sen bilirsin” diyor ve çadırın arkasında kayboluyor.', 'irem_birak'],
      [N, 'Meydanın hoparlörlerinden bir anons yükseliyor: “Protokol töreni yarım saat sonra!” Şişme ördek rüzgârda bir kez öne eğiliyor, kalabalık “Oooo” diye bağırıyor.']],
      next: 'j3b' },

    j3b: { set: 'sokak', on: ['doruk'], lines: [
      [N, 'Sahnenin arkasında mavi kabloların yanında, kulaklıklı, iri yarı bir adam oturuyor: teknisyen Cemal Abi. Bir sandviçi yarılamış.', 'k9_plan_ham'],
      [N, '“Yedi saniye mi?” diyor, sandviçini bırakmadan. “O ekran benim sorumluluğumda. Kesilirse ben yanarım.”', 'k9_plan_ham'],
      [N, 'Doruk Pamuk’un tüylerini düzeltip kalabalığın en kalabalık yerini kolluyor. “Ben hazırım” diyor. “Sen sahne arkasına bak. Tuna seni çağıracak.”', 'k9_plan_pamuk'],
      [N, 'Fırının önünde Gamze masaları kurmuş, Hamdi Usta tepsileri çıkarıyor. Şükran Teyze kareli defteri kapıya asmış: “Bedava ekmek. Bugün.”', 'k9_plan_firin'],
      [N, 'Cemal Abi kafasını kaldırınca karşısında köpükten bir somun buluyor. Sandviçini bırakıp “Altın Başak mı?” diyor. “Değil abi” diyorsun, kostümün içinden. Cemal Abi bir süre bakıyor, sonra gülmeye başlıyor.', 'kostum_giy'],
      [N, 'Sahne amiri telsizle yanına geliyor. “Tuna Bey sizi sahne arkasında bekliyor” diyor. “Beş dakika, yalnız.”']],
      ipucu: 'Bir planın bir kişiye bağlı olduğu an.',
      choices: [
        { t: 'Cemal Abi’ye ham kaydı izlet. “Karar senin abi.”', to: 'j4', set: 'cemal_izle', if: 'k9_plan_ham', guven: { doruk: +1 } },
        { t: 'Cemal Abi’ye bir sıcak ekmek uzat. “Hamdi Usta’dan.”', to: 'j4', set: 'cemal_ekmek', if: 'k9_plan_ham', guven: { hamdi: +1 } },
        { t: 'Telsizdeki sese “Geliyorum” de.', to: 'j4', set: 'tuna_gel' }] },

    j4: { set: 'iskele', mood: 'gece', on: ['tuna'], soru: 'Tuna’nın son teklifine ne diyorsun?', lines: [
      [N, 'Cemal Abi videoyu sonuna kadar izliyor. Fısıltıyı duyunca kulaklığını çıkarıyor. “Kablo burada” diyor, “ben tuvalete gidiyorum, yedi saniye kadar.”', 'cemal_izle'],
      [N, 'Cemal Abi ekmeği alıp kokluyor. “Hamdi’nin ekmeği” diyor. “Otuz yıldır yerim.” Mavi kabloyu sana doğru itiyor.', 'cemal_ekmek'],
      [N, 'Sahne arkası, iskelenin rıhtımına kurulmuş çadırlardan ibaret. Tuna bir kasanın üstüne oturmuş, altın kalemini parmaklarının arasında çeviriyor.'],
      [N, 'Tuna seni köpük somunun içinde görünce kalemi elinden düşürüyor. İlk kez gerçekten gülüyor. “Bu tişört satar” diyor, eğilip kalemi alırken.', 'kostum_giy'],
      ['tuna', 'Son teklif. Çünkü ben de yoruldum. Bir milyon. Peşin. İtirazını geri çek, sahnede protokole şahit ol. Fırına dokunmam, bina da onların olur. Söz yazılı.', '!k5_sozlesme_imza'],
      ['tuna', 'Ortağım. Sözleşmeyi biliyorsun. Sahnede yanımda duracaksın, itirazını geri çekeceksin. Karşılığında binanın tapusunu fırına veririm. Yazılı.', 'k5_sozlesme_imza'],
      ['tuna', 'Ya da sözleşmeyi bozarsın. Avansı iade edersin, yüz elli bin. Bir de tazminat. Avukatların keyfine.', 'k5_sozlesme_imza'],
      [N, 'Tuna kalemi kasanın üstüne bırakıyor. Arkada, perdenin aralığından meydanın uğultusu geliyor.'],
      ['tuna', 'Hepsi on dört gün sürer. Sonra unuturlar. Bunu bilen tek kişi benim, şimdi sen de biliyorsun.']],
      ipucu: 'Bu imza fırını kurtarabilir. Seni kurtarmaz.',
      choices: [
        { t: 'Kalemi al. “Tamam. Ama tapu bugün, sahnede.”', to: 'j4b', set: ['k9_teklif_kabul', 'tuna_imzali'], guven: { gamze: -2, doruk: -2 }, adim: 'e9_meydan.teklif',
          buyuk: 'Tuna’nın son teklifini kabul ettin. Sahnede onun yanında duracaksın.' },
        { t: 'Kalemi kasanın üstünde bırak. “Cümle benim değil. Ama sen de alamazsın.”', to: 'j4b', set: 'k9_teklif_red', guven: { gamze: +1, doruk: +1 }, adim: 'e9_meydan.teklif',
          buyuk: 'Tuna’nın son teklifini reddettin. Artık geri dönüş yok.' }] },

    j4b: { set: 'iskele', mood: 'gece', on: ['tuna'], lines: [
      [N, 'Kalemi alıp kâğıdı imzalıyorsun. Tuna imzanın üstüne üflüyor. “İşte” diyor. “Bunu yıllar sonra bana teşekkür ederek anlatacaksın.”', 'k9_teklif_kabul'],
      [N, 'Tuna kalemi alıp cebine koyuyor. “Pişman olacaksın” diyor, ama sesinde ilk kez bir yorgunluk var. “Herkes olur.”', 'k9_teklif_red'],
      [N, 'Perde açılıyor. Sahne amiri “İki dakika!” diye bağırıyor.']],
      route: [['k9_teklif_kabul', 'j5k'], ['', 'j5']] },

    // ---- Teklifi kabul ettiysen: sahnede Tuna'nın yanında
    j5k: { set: 'sokak', mood: 'disko', on: ['tuna', 'gamze', 'hamdi'], lines: [
      [N, 'Sahnede Tuna’nın yanında duruyorsun. Leyla Hanım protokolü masaya koyuyor. Dev ekranda Altın Başak’ın logosu, altında senin yüzün.'],
      [N, 'Kalabalığın arasında Gamze’yi görüyorsun. Yanında Hamdi Usta, önlüğüyle. İkisi de kıpırdamıyor.'],
      [N, 'Tuna mikrofonu sana uzatıyor. “Söyle” diyor. “Bir kere daha.”'],
      [N, '“Ucunu da yedim” diyorsun. Meydan alkışlıyor; alkışın bir yerinde boşluk var. Hamdi Usta arkasını dönüp kalabalığın içinden yürüyor. Gamze bir an sana bakıyor, sonra babasının peşinden gidiyor.'],
      [N, 'Protokolden sonra dev ekran bir saniye kararıyor. Tuna ekrana bakıp bekliyor; beklediği video gelmiyor. Kaşları çatılıyor.', 'irem_sil'],
      [N, 'Protokolden sonra dev ekranda ağır çekim senin yüzün beliriyor: “Gün on dört.” Meydan bir an ne olduğunu anlamıyor; Tuna alkışlamaya başlıyor.', 'irem_birak'],
      [N, 'Leyla Hanım protokolü imzalıyor. Tuna bir zarf uzatıyor: binanın tapusu, Hamdi Fırını adına. Söz tutulmuş.'],
      [N, 'Ucu sahnenin dibine gelip sana bakıyor. Ağzında bir ekmek ucu var. Bırakmıyor; dönüp çarşıya doğru koşuyor.'],
      [N, 'Kalabalığın kenarında Volkan, kostümsüz, elinde Altın Başak’ın şapkası duruyor. Şapkayı yere bırakıp çarşıya doğru yürüyor.', 'kostum_yardim']],
      next: 'j7' },

    j5: { set: 'sokak', mood: 'disko', on: ['tuna', 'doruk'], lines: [
      [N, 'Sahnede Tuna mikrofonu alıyor. Leyla Hanım protokolü masaya koyuyor. Dev ekranda bir geri sayım başlıyor: sponsor logosu yükleniyor.'],
      ['tuna', 'Beşiktaş! Bugün bir cümle evine dönüyor. Ucunu da yedim artık resmi!'],
      [N, 'Sahnenin arkasında Cemal Abi mavi kabloyu elinde tutuyor. Senin telefonun, Berk’in ham kaydı açık, kabloya bağlı.', 'k9_plan_ham'],
      [N, 'Doruk kalabalığın ortasında, Pamuk elinde. Kırmızı ışığı yanıyor; on beş bin kişi canlı izliyor.', 'k9_plan_pamuk'],
      [N, 'Meydanın arkasında, çarşının girişinde Hamdi Fırını’nın kapısı ardına kadar açık. Gamze bir tepsi sıcak ekmekle eşikte duruyor; kalabalığın kenarı yavaş yavaş o tarafa dönüyor.', 'k9_plan_firin'],
      [N, 'Sahnenin yanında Berk kamerasını omzuna almış, kırmızı ışığı yanıyor. Göz göze geliyorsunuz; başını bir kez sallıyor.', 'k7_berk_affet'],
      [N, 'Geri sayım yediye geliyor.']],
      next: 'g9kanit' },

    g9kanit: { set: 'sokak', mood: 'disko', on: ['tuna'], lines: [
      [N, 'Leyla Hanım kalemi kâğıda yaklaştırıyor. Bir şey göstermenin tam zamanı.']],
      ipucu: 'Cümleyi ilk kimin söylediğini gösteren tek şey, bir saat damgası.',
      oyun: { tur: 'kanit', kim: 'tuna', soru: 'Meydana ne gösteriyorsun?', esyalar: [
        { id: 'ham', delil: 'ham', sonuc: 'dogru', tepki: 'Ekranda saat damgası beliriyor: Pazartesi, sekiz sıfır üç. Cümle, köpek, sonra karanlıkta bir fısıltı: “Bu para eder.” Meydan susuyor.' },
        { id: 'dm', delil: 'dm', sonuc: 'dogru', tepki: 'Ekranda bir yazışma: “Ham dosya ve bütün haklar, yirmi bin.” “Anlaştık. Hesabı biz açarız.” Leyla Hanım kalemi masaya bırakıyor.' },
        { id: 'basvuru', delil: 'basvuru', sonuc: 'yanlis', tepki: 'Başvurunun tarihi ekranda görünüyor ama kalabalık ne olduğunu anlamıyor. Biri “Bu ne?” diye bağırıyor.' },
        { id: 'uc', ad: 'Bir ekmek ucu', t: 'Cebinde, sabahki tepsiden.', sonuc: 'komik', tepki: 'Ucu’yu havaya kaldırıyorsun. Ucu sahneye fırlayıp onu ağzından kapıyor. Meydan kahkahaya boğuluyor.' }],
        sonucMetni: { dogru: 'Leyla Hanım protokolü imzalamadan kapatıyor. Tuna’nın mikrofonu sessizleşiyor.', yanlis: 'Kalabalık kararsız. Leyla Hanım bir an duraksıyor.', komik: 'Meydan gülüyor; kimse protokole bakmıyor.' } },
      choices: [
        { t: 'Meydana kanıtı gösterdin.', to: 'j6', sonuc: 'dogru', set: 'g9_kanit', adim: 'e9_meydan.kanit', guven: { hamdi: +1 } },
        { t: 'Meydan güldü.', to: 'j6', sonuc: 'komik', set: 'g9_komik' },
        { t: 'Meydan kararsız kaldı.', to: 'j6', set: 'g9_kararsiz' }] },

    j6: { set: 'sokak', mood: 'disko', on: ['tuna', 'doruk'], lines: [
      [N, 'Yedi saniye bitiyor. Dev ekranda logo beliriyor ama kimse ona bakmıyor; herkes biraz önce gördüğünü konuşuyor.', 'k9_plan_ham'],
      [N, 'Doruk mikrofonu ilk sıradaki kadına uzatıyor: “Bu cümle kimin?” Kadın seni gösteriyor. Sonra bir çocuk. Sonra bütün meydan senin adını bağırıyor.', 'k9_plan_pamuk'],
      [N, 'Sahnenin önü boşalıyor. Kalabalık fırının önüne akmış, Gamze’nin tepsisinden sıcak ekmek alıyor. Tuna boş meydana konuşuyor.', 'k9_plan_firin'],
      [N, 'Leyla Hanım protokolü katlayıp çantasına koyuyor. “Altın Başak bu kampanyadan çekiliyor” diyor mikrofona, kısa ve net. Tuna’ya bakmıyor.', 'g9_kanit'],
      [N, 'Leyla Hanım bir süre kalabalığa bakıyor, sonra protokolü imzalamadan katlıyor. “Daha sonra” diyor.', '!g9_kanit'],
      [N, 'Tuna telsize bir şey fısıldıyor, sonra ekrana bakıyor. Beklediği sürpriz gelmiyor.', 'irem_sil'],
      [N, 'Doruk kalabalığın içinden telefonunu sana kaldırıyor: İrem’in dosyası onda. Tuna’nın sürprizi artık Doruk’un cebinde.', 'irem_doruk'],
      [N, 'Tuna sahnenin kenarında yalnız kalıyor. Altın kalemini cebinden çıkarıp bakıyor, sonra yeniden koyuyor.'],
      [N, 'Ucu kalabalığın içinden sahneye tırmanıyor. Ağzında bir ekmek ucu var; Tuna’nın ayaklarının dibine değil, senin önüne bırakıyor.'],
      [N, 'Ön sırada sabahki küçük kız annesinin omzunda, peluş köpeği sallayarak senin adını bağırıyor.', 'cocuk_omuz'],
      [N, 'Sahnenin yanındaki dev afişte sabahki fotoğraf asılı: kayıp kız, annesi ve Altın Başak yeleği giymiş bir görevli. “Altın Başak ailesi.” Kimse afişe bakmıyor.', 'cocuk_anons'],
      [N, 'Volkan kalabalığın içinde, kostümsüz, Altın Başak’ın şapkasını havaya fırlatıyor.', 'kostum_yardim']],
      next: 'j6b' },

    j6b: { set: 'sokak', mood: 'disko', on: ['necdet', 'mujgan'], lines: [
      [N, 'Sahneden inerken kalabalığın kenarında Necdet Bey’le Müjgan Hanım’ı görüyorsun. Necdet Bey Uyku Köşesi’nden yeni uyanmış, ceketi buruşuk.'],
      ['necdet', 'Uyudum, sonra uyandım, sonra bir baktım meydan senin adını bağırıyor. Rüya sandım.'],
      ['mujgan', 'Rüya değil. Ben not aldım. Saat on üç kırk iki.'],
      [N, 'Müjgan Hanım’ın elinde küçük bir defter var; meydanda olan her şeyi saatiyle yazmış.'],
      [N, 'Necdet Bey kucağındaki köpük somuna bakıyor; kostümü sahne arkasında çıkarıp bırakmıştın, o da bulup getirmiş. “Bunu Uyku Köşesi’ne koyalım” diyor. “Çok iyi yastık olur.”', 'kostum_giy'],
      [N, 'Müjgan Hanım defterinden bir satır okuyor: “On iki on beş: kayıp çocuk. Bulan: bizimki ve tüylü bir mikrofon.”', 'cocuk_omuz']],
      ipucu: 'İki kişi pazar gününü senin için meydanda geçirdi.',
      choices: [
        { t: 'İkisine birer ekmek uzat: “Hamdi Usta’dan.”', to: 'j7', set: 'meydan_ekmek', guven: { mujgan: +1, hamdi: +1 } },
        { t: 'Müjgan Hanım’a sarıl.', to: 'j7', set: 'meydan_saril', guven: { mujgan: +1 } }] },

    j7: { set: 'kafe', mood: 'gece', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gece fırın kapanmıyor. Hamdi Usta tezgâhın arkasında, Gamze kasada. Kapıdan içeri mahalle doluyor; herkes bir ekmek alıp bir şey anlatıyor.', '!k9_teklif_kabul'],
      ['hamdi', 'Kırk beş yıldır bu kapı gece açık kalmadı. Bir gece kalsın.', '!k9_teklif_kabul'],
      [N, 'İçeri giren pijamalıların hepsi aynı şeyi istiyor: ucu. Gamze kasada gülmekten sayamıyor.', 'pijama_cagri'],
      [N, 'Gece fırına gidiyorsun, elinde tapunun zarfı. Kepenk yarıya kadar inik. Gamze içeride, ışıkları kapatıyor.', 'k9_teklif_kabul'],
      ['gamze', 'Tapu. Teşekkür ederim. Gerçekten.', 'k9_teklif_kabul'],
      ['gamze', 'Ama babam bu sabah fırının kapısına bakıp “Bu kapı benim değil artık” dedi. Fırın bizim, ama cümle başkasının ağzında.', 'k9_teklif_kabul'],
      [N, 'Hamdi Usta merdivenin başından sana bakıyor. Bir şey diyecek gibi oluyor, sonra yalnızca başını sallıyor.']],
      route: [['k9_teklif_kabul', 'j7b'], ['', 'j7u']] },

    j7u: { set: 'kafe', mood: 'gece', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gece yarısına doğru Hamdi Usta son tepsiden bir somun alıp tezgâha koyuyor, bıçağı sana uzatıyor.'],
      ['hamdi', 'Ekmek bölünmez derim. Bu gece bölünür. Ucunu sen kes; kime vereceğin de sana kalmış.'],
      [N, 'Gamze kasada, Ucu eşikte, Hamdi Usta tezgâhın arkasında. Somun hâlâ sıcak.']],
      ipucu: 'Her şey bir ekmeğin ucuyla başladı.',
      choices: [
        { t: 'Ekmeğin ucunu Gamze’ye uzat.', to: 'j7v', set: 'uc_gamze' },
        { t: 'Ekmeğin ucunu Hamdi Usta’ya ver.', to: 'j7v', set: 'uc_hamdi' },
        { t: 'Ekmeğin ucunu eşikteki Ucu’ya at.', to: 'j7v', set: 'uc_kopek' },
        { t: 'Ucunu da ye.', to: 'j7v', set: 'uc_sen' }] },

    j7v: { set: 'kafe', mood: 'gece', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gamze ekmeğin ucunu alıp yarısını ısırıyor, yarısını sana geri veriyor. Kaşına un bulaşıyor; bu sefer silmiyor.', 'uc_gamze'],
      [N, 'Hamdi Usta ekmeğin ucunu avucunda tartıyor. “Saniye de ucu hep bana verirdi” diyor. “Ben de ona geri verirdim. Kırk yıl gitti geldi.” Ucunu sana geri uzatıyor.', 'uc_hamdi'],
      [N, 'Ucu ekmeğin ucunu havada kapıp eşiğe kaçıyor. Bütün fırın gülüyor. Hamdi Usta “Adını boşuna koymamışlar” diyor.', 'uc_kopek'],
      [N, 'Ekmeğin ucunu ısırıyorsun. Gamze “Yine mi?” diyor.', 'uc_sen'],
      ['hamdi', 'Sıcak ekmeğin ucu yolda yenir. Bu gece burada yenir.', 'uc_sen'],
      [N, 'Kapı açık kalıyor. Sen çıkarken içeride biri radyoyu açıyor.']],
      next: 'j7b' },

    j7b: { set: 'iskele', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Gece on bir. İskelede Doruk bir bankta oturmuş, Pamuk yanında. Bütün gün çektiği görüntüleri telefonundan izliyor.'],
      ['doruk', 'İki hafta önce bu bankta “Hayatta en büyük pişmanlığınız ne?” diye sordum. Bugün sorsam ne derdin?'],
      [N, 'Doruk telefonunu gösteriyor. Tuna’nın hesabı saat onda bir video koymuş: senin yüzün, ağır çekim, altında “Gün on dört. Mezarlığa hoş geldin.” Yorumlarda ilk satır: “Asıl mezarlık sizin hesap.”', 'irem_birak'],
      [N, 'Doruk telefonunu gösteriyor. Tuna’nın hesabı İrem’in hazırladığı videoyu koymuş; Doruk da hemen altına kendi videosunu: bugünkü meydan, Pamuk, “Gün on dört: hâlâ burada.” Onunki üç kat izlenmiş.', 'irem_doruk'],
      [N, 'Doruk Tuna’nın hesabına bakıyor. “Sessiz” diyor. “Son paylaşım dün akşamdan. İrem gerçekten silmiş.”', 'irem_sil'],
      [N, 'Rüzgâr Pamuk’un tüylerini savuruyor. Son vapur iskeleye yanaşmak üzere.']],
      ipucu: 'Doruk bu soruyu her röportajda sorar. Bu sefer cevabı kayda girmeyecek.',
      choices: [
        { t: '“Henüz yok.”', to: 'j8', set: 'pisman_yok', guven: { doruk: +1 } },
        { t: '“O sabah sana izin vermek.” Gülümse.', to: 'j8', set: 'pisman_izin', if: 'k1_izin_ver' },
        { t: '“O sabah sana hayır demek.” Gülümse.', to: 'j8', set: 'pisman_izin', if: 'k1_izin_yok', guven: { doruk: +1 } },
        { t: '“Bir fotoğraf.”', to: 'j8', set: 'pisman_foto', if: 'k8_uyuyan_gonder', guven: { doruk: +1 } }] },

    j8: { set: 'kafe', mood: 'gece', son: true, on: ['gamze'], lines: [
      [N, 'Doruk gülüyor. “Kayda girmedi” diyor. “Ama ben duydum.” Vapura biniyor; sen fırına doğru yürüyorsun.'],
      [N, 'Gece yarısı Gamze kepengi indiriyor, sen de tutuyorsun. Kilidi iki tur çeviriyor. Sonra sana dönüyor.'],
      ['gamze', 'Yarın cumartesi hamuru. Kırk beş yıldır babam yapar. Bu sefer… Bilmiyorum. Gel. Ya da gelme.', 'gamze>=3'],
      ['gamze', 'Yarın cumartesi hamuru. Babam yapacak. Sen ne yaparsın, bilmiyorum.', 'gamze<=2'],
      [N, 'Telefonun titriyor. Marka ofisinden bir e-posta: “İtiraz dosyanız hakkında karar iki hafta içinde açıklanacaktır.”'],
      [N, 'Bir mesaj daha: Tuna. “Bir gün yine görüşürüz. Herkes Mezarlık’a döner.”']],
      gelecek: 'İki hafta sonra bir pazartesi sabahı alarmın yine çalacak ve ekmek almaya yine çıkacaksın. Bu sefer kimin yanında döneceğin, verdiğin bütün kararlara bağlı.' }
  }
};
