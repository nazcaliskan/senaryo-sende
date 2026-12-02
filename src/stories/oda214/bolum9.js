import { N } from '../_ortak.js';

// Fısıltı Kutusu · Bölüm 9: "Üçü On Yedi Geçe"
// Perşembe. Sabah Moda Kahve'de Su yarım itiraf eder: fırın kapısındaki fotoğrafı o çekip hesaba yolladı (Ekin ihbarını
// söylemez). Öğleden sonra çimlerde Ilgaz ve Sarp'la plan. Akşam 214'te deliller. Gece Nurten Abla kapıyı aralık bırakır.
// 02:50 D Blok'un mutfağında Barış ve pilav: suçlama (deliller varsa Barış hemen çöker; yoksa yanlış kişi suçlanır ya da Barış
// inkâr eder, 03:17'de telefonu elinde titrer). Barış'ın itirafı ve "son gönderi" taslağı: hesapla ne yapılacağı (10. bölüm
// sonları okur). Şafakta çimler: anonim_1903 Barış'a yazar: "Son gönderide adımı yazma. Ben kendim söyleyeceğim. Yarın. Dekanlığın önünde."
//
// Mekânlar: kafe (Moda Kahve), bahce (kampüs çimleri; gece/şafak), oda (214), apartman (C Blok danışma; D Blok'un ortak mutfağı).
// Önceki bölümlerden okunan bayraklar: su_teselli, arsiv_gor, su_sor, moda_girdi, moda_foto, sarp_ilgaz, dm_sarp, fisilti_cevap,
//   dm_sakla, baris_affet, baris_hesap, baris_notr, ekin_kal, nurten_tesekkur, nurten_kizgin, nurten_sir, foto_incele, herkez_buldu,
//   baris_durak, kavga_ilgaz.
// Delil koşulları: delil_sari_kilif, delil_herkez, delil_saat_317.
// Bu bölümün bayrakları:
//   su_affet9 / su_soguk / su_baska                Moda Kahve'de Su
//   plan_tuzak / plan_kanit / plan_nobet           çimlerde plan
//   baris_ara9 / fisilti_yaz9 / bekle9             akşam 214'te
//   kapi_aralik / yangin_merdiveni / nurten_anlat  gece danışmada
//   suc_baris / suc_ilgaz / suc_sarp               mutfakta suçlama (suc_baris: deliller varsa i5k, yoksa i5z)
//   baris_otur / baris_sikistir / baris_telefon    Barış'ın çöküşünden sonra
//   hesap_sil / itiraf_gonderi / sifre_aldi        "son gönderi" ne olacak (10. bölüm sonları okur)
//   sabah_ilgaz / sabah_sarp / sabah_yalniz        şafakta kimin yanında

export const cast = {};

export const bolum9 = {
  start: 'i00',
  nodes: {
    i00: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'oda', mood: 'gece', bolum: 'Bölüm 9 · Üçü On Yedi Geçe', on: [], next: 'i0', lines: [
      [N, 'Yarın gece 03:17, son gönderi, herkezin sırrı. Mesaj telefonunda, ekranın parlaklığı en düşükte; saat 05:20. Ekin’in yatağı toplu, yastığında artık dosya yok, çünkü dosya senin çantanda.'],
      [N, 'Uyumadın; bir saat uzanıp tavandaki fosforlu yıldızlara baktın, yarısı sönük, yarısı yeşil. Bir yıldız bu gece düşmüş, sabah onu Ekin’in yatağının dibinde buldun; yapıştırmadın, masanın üstüne koydun.'],
      [N, 'Telefonunda Su’nun dün geceki yarım mesajı, “Bu gerçekten...”, ve altında saat 05:02’de atılmış yeni bir mesaj var: “Moda Kahve. Altı buçukta. Tezgâhın arkasındayım. Gelir misin? Lütfen.” Bir adres ve bir harita iğnesi.'],
      [N, 'Saat 05:02; Su’nun sabah rutini, arşivdeki hikâyenin saati. Bu mesajı tam işe girerken, bir otobüsün ya da metrobüsün içinde, önlüğü çantasındayken atmış olmalı.'],
      [N, 'Ilgaz 04:40’ta yazmış: “Uyuyamadım. Barış yatağında. Uyuyor gibi yapıyor. Birinci madde, değil mi? Ekin’in anayasası. Ben de uyuyor gibi yaptım.” Sarp 04:55’te: “Kitabın dördüncü bölümündeyim. Bütün gece. Yetmiş. Belki.”'],
      [N, 'Profesör’ün toprağı kuru; bir bardak su, fazla değil. Kaktüsün dibinde yeşil, tombul, minicik bir şey görüyorsun: bir yavru. Profesör kimse fark etmeden anne olmuş, belli ki o da kendi sırrını saklıyormuş.'],
      [N, 'Ekin’e Profesör anne oldu diye yazmak istiyorsun ama yazmıyorsun, yalnızca fotoğrafını çekiyorsun; sonra. Önce Moda.'],
      [N, 'Merdivenden iniyorsun. Danışmada gece görevlisi uyuyor, Nurten Abla bu gece yok, yarın gece nöbette. Turnike bip diyor ve ekrana senin adın, senin saatin yazılıyor, 05:38; bir zamanlar o ekranda 04:12 yazıyordu.']] },

    i0: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Perşembe sabahı 06:40’ta Moda Kahve’nin kepengi yukarıda, camı buğulu, içerisi sıcak ve kahve kokulu. Bir masada önlerinde simit ve çay olan iki inşaat işçisi, başka bir masada laptopu açık uykulu bir kadın oturuyor.'],
      [N, 'Su başka bir yerde, lütfen demişti ve bu kafenin adresini göndermişti; seni kendi saklandığı yere çağırdı.'],
      [N, 'Tezgâhın arkasında önlüklü, topuzlu, elinde süt potuyla Su duruyor. Seni görünce potu bırakmıyor; makinenin buharı yüzünü bir an kapatıyor ve buhar dağıldığında yüzü bembeyaz.'],
      [N, 'Bu kafeye bir şafak vakti girmiştin ve Su sana sade bir kahve yapıp kimseye, lütfen demişti. Bugün aynı fincanı ellerinin aynı titremesiyle hazırlıyor.', 'moda_girdi'],
      [N, 'Bu kafenin camından bir fotoğraf çekmiştin ve Su o sabah başını çevirmişti. Bugün seni camın değil, tezgâhın arkasından bekliyor; kaçacak bir yeri yok.', 'moda_foto'],
      [N, 'Bekleme salonunda Su’nun omzuna elini koymuştun ve o gün telefonunu sana vermemişti. Bugün sana bir şey vermeye hazır gibi duruyor.', 'su_teselli'],
      [N, 'Su’nun arşivindeki hikâyeyi, Sabah Fırını’nın vitrininin ardındaki önlüklü Ekin’i görmüştün. Su bunu biliyor; senin bildiğini biliyor.', 'arsiv_gor'],
      [N, 'Duvardaki küçük panoda müşterilerin bıraktığı notlar var: “En güzel kahve.” “Barista kız çok tatlı.” “Pazartesi sabahları sizin sayenizde katlanılır.” Birinde bir kalp var; hiçbiri Su’nun altı bin takipçisinden değil, hepsi gerçek.'],
      [N, 'Su fincanı uzatıyor, tezgâhın kapağını kaldırıp çıkıyor ve patronuna bir şey söylüyor; kadın başını sallıyor. Su önlüğünü çıkarmadan karşına oturuyor, göğsündeki isim kartında “Su, Barista” yazıyor.'],
      ['su', 'Her sabah beşte buradayım. Esenyurt’tan. Teyzem hasta değil, sadece yaşlı. Annem babam Almanya’da, ayrı ayrı. İkisi de bana para yolladığını sanıyor. İkisi de ötekinin yolladığını sanıyor. Hiçbiri yollamıyor.'],
      [N, 'Bunu güler gibi söylüyor, sonra gülmüyor.'],
      [N, 'Su’nun elleri ojesiz, tırnakları kısa; avuçlarında süt potunun sıcaklığından kalmış bir kırmızılık var. Sağ işaret parmağında eski bir yanık izi seçiliyor, makinenin buhar çubuğundan; her baristanın bir yanığı vardır.'],
      [N, 'Laptoplu kadın kasaya gidince Su refleksle kalkacak gibi oluyor, ama patronunun ona baktığını görüp oturuyor. Patron kendisi kasaya geçip uzaktan “Otur kızım” diyor.'],
      ['su', 'Hikâyelerim yalan. Nişantaşı. Brunch. Bodrum. Hepsi başkalarının fotoğrafları ya da öğle arasında yirmi dakikada yürüdüğüm sokaklar. Altı bin takipçim var. Bir tanesi bile beni bu önlükle görmedi.'],
      [N, 'Fincanını iki eliyle tutuyor; pembe kılıflı telefonu masada, ekranı aşağı bakıyor.'],
      ['su', 'Bir şey itiraf etmem lazım. Moda’daki fırının kapısında senin fotoğrafını ben çektim. Buradan. Kafenin camından. Sabah yedide. Sonra... Fısıltı’ya yolladım. Anonim bir hesaptan. Bunu ben yaptım.'],
      [N, 'Bir an hiçbir şey olmuyor; makinenin buharı, işçilerin kahkahası, laptoplu kadının klavyesi.'],
      [N, 'Fotoğrafın köşesindeki pembe bulanıklık, kılıfın kenarı; bir hafta önce bunu düşünmüştün. Şimdi sahibi karşında, önlüğüyle oturuyor.'],
      ['su', 'Korktum. Seni gördüm, fırının önünde. Ekin’i biliyordum, sen de öğrenmişsin demek dedim. Benim de buraya geldiğimi öğrenirsin dedim. Önce ben vurayım dedim. Aptalca. Biliyorum.'],
      [N, 'Ama başka bir şey söylemiyor; “Ekin’i biliyordum” deyip orada duruyor. Ekin’i nasıl bildiğini, o bilgiyle ne yaptığını söylemiyor, gözleri fincanda. Bir cümle eksik, belki on cümle.'],
      [N, 'İşçilerden biri “Abla, bir çay daha” diyor ve patron getiriyor. Su’nun gözü masada, fincanda, pembe kılıfta; kılıfın üstündeki yıldız çıkartmasını kaldırıp bastırıyor.'],
      [N, 'Camın dışında Moda’nın sokağı aydınlanıyor. İki sokak yukarıda Sabah Fırını’nın bacası tütüyor; buradan görünmüyor ama Su’nun gözleri o tarafa kayıyor, her sabah olduğu gibi.'],
      [N, 'Su başını kaldırıp bekliyor. Ne yapacaksın?']],
      ipucu: 'Su bir şeyi itiraf etti, bir şeyi saklıyor. Onu affetmek, ondan uzaklaşmak ya da devamını sormak; yarın Su’nun nerede duracağını değiştirir.',
      choices: [
        { t: '“Teşekkür ederim. Söylediğin için. Bu kolay değildi.”', to: 'i1', set: 'su_affet9', guven: { su: +1 } },
        { t: 'Fincanı bırak, kalk: “Bir hafta boyunca herkes fırın kapısındaki beni konuştu.”', to: 'i1', set: 'su_soguk', guven: { su: -1 } },
        { t: '“Başka ne yolladın Su? Fısıltı’ya başka ne yolladın?”', to: 'i1', set: 'su_baska' }] },

    i1: { set: 'bahce', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Su’nun gözleri doluyor ama ağlamıyor. “Kolay değildi. Ama kolay olanı yapmıştım zaten. Fotoğrafı yollamak. O kolaydı. Çok kolaydı.” Patronu çağırınca kalkıp seni kapıya kadar geçiriyor: “Yarın. Yarın bir şey daha söyleyeceğim. Bugün bu kadarını taşıyabildim.”', 'su_affet9'],
      [N, 'Su başını eğip “Biliyorum. Biliyorum” diyor. Kapıdan çıkarken arkandan bir şey söylüyor ama makinenin buharı yüzünden duyamıyorsun, dönüp de bakmıyorsun. Camın ardında Su tezgâha dönüp potu alıyor, eli titriyor ve süt taşıyor.', 'su_soguk'],
      [N, 'Su’nun yüzü donuyor. “Başka” diyor ve kelimeyi ağzında çeviriyor. Sonunda çok alçak bir sesle “Yarın. Yarın söyleyeceğim. Söz. Bugün söylersem bir daha bu önlüğü giyemem. Bugün son günüm burada, biliyor musun? İstifa ettim. Yarın her şeyi söyleyeceğim.”', 'su_baska'],
      [N, 'Öğleden sonra kampüsün büyük çiminde kasımın son güneşi var. Grubun ağacının altına Ilgaz bir battaniye sermiş; üstünde Ilgaz’ın laptopu, Sarp’ın istatistik kitabı ve bir termos duruyor.'],
      [N, 'Ilgaz ve Sarp battaniyenin iki ucunda, aralarında bir metreyle, ama aynı battaniyede oturuyor. Seni görünce ikisi de aynı anda kalkacak gibi olup aynı anda oturuyor, sonra birbirlerine bakıp gülüyorlar; senkronize yüzmede madalya alabilirler.'],
      [N, 'Kütüphanede Sarp’a Ilgaz’ı çağırmayı önermiştin; bugün bu battaniye o önerinin sonucu.', 'sarp_ilgaz'],
      [N, 'Kütüphanede Sarp’a bana yardım et demiştin. Sarp yardım etmeye gelmiş, yanında hiç beklemediğin biriyle.', 'dm_sarp'],
      [N, 'Battaniyenin kenarında Sarp’ın kitabı dördüncü bölümde, hipotez testlerinde açık. Kenarlarda Sarp’ın mavisi ve Ekin’in üç rengi daha da çoğalmış, bir yere de yeni, siyah bir kurşun kalemle Ilgaz “Bu formül yanlış yazılmış” diye not düşmüş; Sarp itiraz etmemiş.'],
      [N, 'Ilgaz bunu görünce omuz silkiyor. “Bilgisayarcıyım. Hata ayıklarım.” Sarp gülüyor: “Benim hayatımda da birkaç hata var. Bakar mısın?” Ilgaz cevap vermiyor ama gülümsüyor.'],
      ['sarp', 'Durum şu. Hesabın sahibi bu gece 03:17’de son gönderiyi atacak. Herkesin sırrı. Benimki zaten çıktı. Ilgaz’ınki çıktı. Ama listede başka şeyler de olabilir. Ekin’in babası daha hastaneden çıkmadı.'],
      ['ilgaz', 'Ve biz hepimiz biliyoruz kim olduğunu. Kimse söylemiyor. Ben de söylemiyorum. Oda arkadaşım. Sekiz aydır aynı odada uyuyoruz. Sekiz yıllık kutunun yanında.'],
      [N, 'Ilgaz’ın sesi düz, ama elleri laptopun kapağını kaldırıp bastırıyor, kaldırıp bastırıyor.'],
      [N, 'Kantinde Ilgaz’ın yanında durmuştun ve Ilgaz bunu hatırlıyor; bugün sana çok yakın oturuyor.', 'kavga_ilgaz'],
      [N, 'Barış nohutlu pilavla döndüğünde tencerenin kapağını sen açmıştın; Ilgaz bunu da hatırlıyor. Bir şey diyecek gibi bakıyor, ama demiyor.', 'baris_affet'],
      ['sarp', 'Üç yol var. Bir: tuzak. Üç kişiye üç ayrı sahte sır söyleriz, hangisi yayınlanırsa o. İki: elimizdeki her şeyi önüne koyarız. Kanıt. Üç: bu gece 03:17’den önce mutfağa gideriz. Gece üçte orada pilav yapan birini buluruz. Elinde telefonla.'],
      [N, 'Sarp üç parmağını bir radyo programının sunucusu gibi kaldırıyor, ama sesi radyo sesi değil; yorgun ve net.'],
      ['ilgaz', 'Tuzak çirkin. Onun yaptığı şeyi ona yapmak. Kanıt soğuk. Ama doğru. Mutfak... Mutfak benim kapımın önünde. Bilmiyorum.'],
      [N, 'Çimlerin öbür ucundan kolunun altında kâğıtlarla Gülay Hoca geçiyor. Battaniyeye, sana, Ilgaz’a, Sarp’a bakıp başıyla selam veriyor ve yoluna devam ediyor; bir hoca üç öğrenciye bakıp bir şey anlıyor ve hiçbir şey sormuyor.'],
      ['sarp', 'Bu arada. Su bana dün gece yazdı. “Özür dilerim” dedi. Ne için diye sordum. Cevap vermedi. Sadece “Yarın” dedi. Herkes yarın diyor bu hafta.'],
      [N, 'Termostan üç bardak çay dolduruluyor ve Ilgaz birine bir şeker atıyor, seninkine. Sarp bunu görüyor ama bir şey demiyor; ikisi de sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Üç yol, üç ayrı yüzleşme. Hangisini seçtiğin, Barış’ın bu gece kime ne söyleyeceğini değiştirir.',
      choices: [
        { t: '“Tuzak. Üç sahte sır. Kim olduğunu kendi eliyle göstersin.”', to: 'i2', set: 'plan_tuzak', guven: { ilgaz: -1 } },
        { t: '“Kanıt. Her şeyi bir araya koyalım. Yüzüne bakarak söyleyelim.”', to: 'i2', set: 'plan_kanit', guven: { sarp: +1 } },
        { t: '“Mutfak. Gece üçte. Ama ben gireceğim içeri. Siz kapıda bekleyin.”', to: 'i2', set: 'plan_nobet', guven: { ilgaz: +1 } }] },

    i2: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Tuzağı kuruyorsunuz: Ilgaz Barış’a bir şey, Sarp kendi radyo grubuna başka bir şey, sen de gruba üçüncü bir şey söyleyeceksiniz; üç yalan, üç ayrı kapı. Ilgaz yalanını söylemek için telefonunu alırken elleri titriyor. “Bunu yapıyoruz. Biz de bunu yapıyoruz.”', 'plan_tuzak'],
      [N, 'Ilgaz laptopunda “Kanıt” adlı bir klasör açıyor, Sarp kitabının arasından üstünde 03:17 yazan peçeteyi çıkarıyor, sen telefonunu açıyorsun. Üç ayrı defter, tek bir masa.', 'plan_kanit'],
      [N, 'Ilgaz mutfağın kapısını tarif ediyor: D Blok, zemin kat, koridorun sonu, sol. “Gece üçte ışığı yanar. Hep yanar. Ben uyurken bile bilirim yandığını.” Sarp “Kapıda olacağım” diyor, Ilgaz “Ben de”; birbirlerine bakıyorlar. “Biz” diyor Sarp, “Biz kapıda olacağız.”', 'plan_nobet'],
      [N, 'Akşam 214’te masa lambasının altında Ekin’in lastikli mavi defteri ve yanında senin telefonun duruyor. Ekranda 03:17 klasörü ve kendi topladıklarının listesi açık; Ekin’in değil, senin defterin.'],
      [N, 'Aynanın kenarındaki sarı not, “Profesör’ü sula. Kimseye söyleme”, ve dilekçenin üstündeki sarı not, “Cuma 10:00”; iki not, iki hafta.'],
      [N, 'Kantindeki kâğıtların fotoğrafları ekranda: on dokuz gönderi, on dokuz herkez. Yanında grubun ekran görüntüsü, “Annem herkezi takip ediyor.”', 'delil_herkez'],
      [N, 'Kronometrenin ekran görüntüsü de duruyor: 03:17:21, yenile, gönderi, düzenlendi. Zamanlanmamış, elle atılmış; uyanık bir el.', 'delil_saat_317'],
      [N, 'Kulübün aynasındaki yansımayı büyüttüğün kare: köşesi kırık, okul otobüsü sarısı bir kılıf.', 'delil_sari_kilif'],
      [N, 'Kimseye göstermediğin ekran görüntüsü adsız bir klasörde duruyor: anonim_1903, gerçekten çok kritik ve tek bir harf, S.', 'dm_sakla'],
      [N, 'Fısıltı’ya kim olduğunu bildiğini yazmıştın, hesap da biliyorsun, biliyorum ki biliyorsun demişti. O konuşma ekranının en üstünde.', 'fisilti_cevap'],
      [N, 'Masada fırın fişi, “Aferin çocuğum. R.”, Ekin’in notu ve dilekçe var; bunlar Ekin’in hikâyesi. Fısıltı’nın hikâyesi ise başka bir yığın ve iki yığın masanın iki ucunda bir defterin iki sayfası gibi duruyor.'],
      [N, 'Elindekilere bakıyorsun; bazıları bir şeyi gösteriyor, bazıları yalnızca işaret ediyor, bazılarını da hiç toplamadın. Yarın bir isim söyleyeceksin, ya da bu gece.'],
      [N, 'Grupta Barış’ın iki gün önceki son mesajı, başında kimse olmayan bir tencere pilav, hâlâ duruyor; altında “Çevrimiçi” yazıyor. Saat 21:40 ve Barış şu anda uyanık.'],
      [N, 'Akşam Ekin yazmış: “Babam yarın taburcu. Dekanlığa birlikte gideceğiz. Gülay Hoca gelin dedi. Profesör’ü sula. Ve dikkat et. Bu gece bir şey olacak, hissediyorum.”'],
      [N, 'Ekin’e ocakta bu odaya dönmesini söylemiştin, o da söz vermem ama denerim demişti. Masada yeni etiketli 214 anahtarı duruyor.', 'ekin_kal'],
      [N, 'Masanın köşesine bir kâğıt koyup Ekin’in fırındaki duvar listesi gibi bir liste yapıyorsun: Kim yazdı? Kim paylaştı? Kim biliyordu? İlk ikisinin cevabı farklı kişiler, üçüncünün cevabı herkes.'],
      [N, 'Saat onda annen arıyor ve bu sefer açıyorsun. “Bir şey olacak, değil mi?” Nasıl bildiğini sorunca “Sesin. Sınavdan önceki gece de böyleydi sesin. Ilgaz’ın annesi de diyor ki Ilgaz da böyleymiş. İkiniz de aynı sınava mı giriyorsunuz?” Bir anlamda diyorsun; annen gülüyor: “Yemek ye.” Anneler her krizi tek bir reçeteyle çözer.'],
      [N, 'Barış hâlâ çevrimiçi ve bir şey yazıyor; “yazıyor” beliriyor, kayboluyor. Kime, ne yazıyor? Ne yapacaksın?']],
      ipucu: 'Barış şu anda uyanık. Ona ulaşmak, hesaba ulaşmak ya da gece üçü beklemek; mutfakta seni nasıl bir Barış’ın bekleyeceğini belirler.',
      choices: [
        { t: 'Barış’ı ara. Doğrudan. “Konuşalım. Bu gece. Sadece ikimiz.”', to: 'i2b', set: 'baris_ara9', guven: { baris: +1 } },
        { t: 'Fısıltı Kutusu’na yaz: “Son gönderiyi atma. Gelip seni bulacağım.”', to: 'i2b', set: 'fisilti_yaz9' },
        { t: 'Hiçbir şey yapma. Telefonu ters çevir. Gece üçü bekle.', to: 'i2b', set: 'bekle9' }] },

    i2b: { set: 'oda', mood: 'gece', on: [], next: 'i3', lines: [
      [N, 'Barış açmıyor; bir kez çalıp reddediliyor ve hemen bir mesaj geliyor: “Biliyorum ne konuşacağımızı. Gece üçte. Mutfak. Sen gel. Sadece sen. Lütfen.”', 'baris_ara9'],
      [N, 'Mesaj gidiyor ve hemen görülüyor. Cevap: “Gel. Biliyorsun nerede olduğumu. Gece üçte. Hep oradayım.” Ardından: “Son gönderiyi atmak istemiyorum. Ama atacağım. Beni durdurmazsan.”', 'fisilti_yaz9'],
      [N, 'Telefonu ters çeviriyorsun ve odada yalnızca masa lambası kalıyor. Saat on bir, gece yarısı, bir; Profesör pervazda. Barış’ın hâlâ çevrimiçi olduğunu ekranın arkasından bile hissediyorsun.', 'bekle9'],
      [N, 'Saat 01:10’da telefonun titriyor; Ekin, sesli arama. Açınca arkada bir hastane koridorunun uğultusu, uzaktan bir monitör sesi geliyor ve Ekin fısıldıyor.'],
      ['ekin', 'Uyumadığını biliyordum. Babam uyuyor. Ben koridordayım. Bir makineden çay aldım. Berbat. Fırının çayını özledim. Remzi Usta’nın çayını. Usta bugün geldi, biliyor musun? Babama bir tepsi simit getirdi. Hemşireler yedi.'],
      [N, 'Ekin’in sesi iki hafta önceki sesi değil; daha yorgun ama daha hafif, bir yükü bir yere bırakmış birinin sesi.'],
      ['ekin', 'Babam bugün bana sordu. “Fırında ne yapıyordun?” Ben de anlattım. Hamur. Gece üç. Usta’nın radyosu. Babam dinledi. Sonra dedi ki, “Ben de gençken bir fırında çalıştım. Askerden önce. Annene söyleme, utanırdım.” Bilmiyordum. Hiç bilmiyordum.'],
      [N, 'Telefonun öbür ucunda Ekin sessizce, bir hastane koridorunda gülünür gibi gülüyor.'],
      ['ekin', 'Bir de sana bir şey söyleyeceğim. Bu gece bir şey olacak, biliyorum. Fısıltı. Sen bir şey yapacaksın. Yüzünden okuyorum, telefonda bile. Bir şey diyeceğim: kimseyi kırma. Kırılan birini kırma. Ben bir hafta kırılmış biri olarak bir fırında uyudum. Herkes bir yerde kırık.'],
      [N, 'Pervazda Profesör ve odada telefonun hoparlöründen Ekin’in sesi. İlk gece Ekin seni annenle konuşurken dinlemişti; şimdi sen onu dinliyorsun.'],
      ['ekin', 'Profesör’ü sula. Ve uyuma. Biliyorum uyumayacaksın. O yüzden uyuma. Ama sabah dekanlığa gel. Babam seni görmek istiyor. “İki yüz on dört nerede?” diyor. Sana bir isim koydu. Oda numarası.'],
      [N, 'Ekin kapatmadan önce bir süre susuyor; hattın öbür ucunda bir monitör ötüyor, bir hemşirenin ayak sesleri geçiyor. Sonra Ekin “İyi geceler” diyor, iki haftadır ilk kez, ve kapanıyor.'],
      [N, 'Telefonu masaya koyuyorsun; saat 01:22, bir buçuk saat var. Profesör’e bir bardak su, fazla değil, kaktüsün gölgesi masada. Montunu giyiyorsun.']] },

    i3: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Saat 02:30’da C Blok’un girişinde danışmanın ışığı yanıyor. Bu gece nöbet Nurten Abla’da, kendisi istemiş; takvimde bugünün kutusuna kırmızı kalemle bir yuvarlak çizilmiş.'],
      [N, 'Nurten Abla bulmacasının başında; neredeyse hepsi dolu, yalnızca bir kutu boş kalmış. Altı harf, gizli olan, saklanan, ilk harfi M; kalemi o kutunun üstünde bekliyor.'],
      [N, 'Seni görünce kalemi bırakıyor, hiçbir şey sormadan gözlüğünün üstünden bakıyor ve camı açıyor.'],
      ['nurten', 'Kapı on ikide kapanır. Biliyorsun. Saat iki buçuk. Biliyorsun. Bir yere gidiyorsun. Biliyorum.'],
      [N, 'Ona teşekkür edip Ekin’i sen kurtardın demiştin, o da ben bir anahtar verdim demişti. Bu gece masasının üstünde bir sürü anahtarlı bir anahtarlık duruyor.', 'nurten_tesekkur'],
      [N, 'Ona her şeyi bilip hiçbir şey demediği için kızmıştın. Nurten Abla bu gece de bir şey demiyor, ama camı açtı.', 'nurten_kizgin'],
      [N, 'Ona bu ikimizin arasında kalsın demiştin; bizim kutumuz, daha küçük ama sağlam. Nurten Abla sana yalnızca gözleriyle gülümsüyor.', 'nurten_sir'],
      ['nurten', 'D Blok’un mutfağı. Gece üç. Pilav kokusu. On iki yıldır o koku her gece gelir. Bu yıl daha erken. Bu yıl daha yanık. Bir çocuk her gece o mutfakta bir şey yakıyor.'],
      [N, 'Danışmanın küçük radyosu doksan sekiz nokta dörtte açık ve bu gece de yayın yok, yalnızca cızırtı. Nurten Abla kapatmıyor, cızırtıyı dinliyor: “Sessizlik de bir program. Bazen en iyisi.”'],
      [N, 'Nurten Abla her şeyi biliyor ve sen bunu artık şaşırmadan düşünüyorsun; camın arkasında oturan biri bir kampüsün bütün gecelerini bilir.'],
      ['nurten', 'Ben bir şey bilmiyorum. Bilmek istemiyorum. Ama o mutfağa gideceksen, bu kapıdan git. Yangın merdiveninden değil. Bu kapıdan. Gidenin nereden gittiğini bilmek isterim. Bir dahaki sefere de.'],
      [N, 'Turnikenin yanındaki küçük kapının kilidine anahtarı sokuyor ama çevirmiyor; anahtar kilitte, Nurten Abla sana bakıyor ve bulmacanın kutusu hâlâ boş. Ne yapacaksın?']],
      ipucu: 'Nurten Abla sana bir kapı açmak üzere. Nasıl çıktığın, bundan sonra bu yurtta kimin seni nasıl bekleyeceğini belirler.',
      choices: [
        { t: '“Kapıyı aralık bırak. Döneceğim. Bu kapıdan.”', to: 'i4', set: 'kapi_aralik', guven: { nurten: +1 } },
        { t: '“Teşekkürler ama sizi zor durumda bırakmayayım.” Yangın merdivenine yürü.', to: 'i4', set: 'yangin_merdiveni', guven: { nurten: -1 } },
        { t: 'Camın önüne eğil, her şeyi anlat: Barış’ı, son gönderiyi, gece üçü.', to: 'i4', set: 'nurten_anlat', guven: { nurten: +1 } }] },

    i4: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Nurten Abla anahtarı çeviriyor ve kapı soğuk bir havayla aralanıyor. “Aralık kalacak. Ben de burada olacağım” diyor ve bulmacaya dönüyor. Kapıdan çıkarken arkandan bir kalem sesi geliyor; boş kutuya bir şey yazıyor.', 'kapi_aralik'],
      [N, 'Yangın merdivenine yürüyorsun. Nurten Abla anahtarı kilitte bırakıp çevirmiyor, arkandan hiçbir şey söylemiyor. Merdivenin bozuk kapısında alarm yine çalmıyor, ama bu sefer bunun bir hediye olmadığını, birinin hiç tamir ettirmediği bir şey olduğunu biliyorsun.', 'yangin_merdiveni'],
      [N, 'Anlatıyorsun ve Nurten Abla bir kez bile sözünü kesmiyor. Bitince bulmacanın boş kutusuna bakıyor: “Mahrem. Altı harf. Sığmıyordu. Şimdi sığdı galiba.” Anahtarı çeviriyor: “Git. Çocuğa sert olma. Gece üçte pilav yapan bir çocuk zaten kendine yeterince sert.”', 'nurten_anlat'],
      [N, 'D Blok’un zemin katında, koridorun sonunda, solda ortak mutfak var. Kapının camından titrek bir floresan ışık ve bir koku sızıyor: pilav, tereyağı, biraz da yanık.'],
      [N, 'Koridorun başında duvara yaslanmış iki gölge var, Ilgaz ve Sarp; kapıda bekleyeceklerdi, bekliyorlar. Ilgaz başıyla mutfağı gösteriyor, Sarp telefonunun saatini: 02:51.'],
      [N, 'Ilgaz fısıldıyor: “Bir ay önce bu koridordan gece üçte geçerken ben de pilav kokusunu duydum. Kapıyı açıp bana da yap deseydim belki hiçbiri olmazdı.” Sarp elini onun omzuna koyuyor: “Ya da olurdu. Sen de pilav yerdin.”'],
      [N, 'Kapıyı itiyorsun. Mutfak küçük; iki ocak, bir tezgâh, kapağında isimli yoğurt kapları olan bir buzdolabı ve bir masa. Masanın başında, sırtı kapıya dönük, sarı kapüşonlu biri oturuyor.'],
      [N, 'Ocaktaki tencerenin kapağının kenarından buhar çıkıyor ama Barış tencereye bakmıyor. Önünde masada köşesi kırık sarı kılıflı telefonu var, ekranı açık; parmakları ekranın üstünde, dokunmadan bekliyor.'],
      [N, 'Kapının sesini duyunca dönmüyor; yalnızca omuzları kalkıp iniyor, derin bir nefes alıyor.'],
      ['baris', 'Geldin. Biliyordum geleceğini. Pilav on dakikaya hazır. Nohutsuz. Ilgaz kapıda değil mi? Sarp da. Ayak seslerini tanırım. Bir yıl aynı odada kalınca insan bir insanın ayak sesini tanır.'],
      [N, 'Buzdolabının kapağındaki yoğurt kaplarından birinin üstünde “Barış, dokunma, ciddiyim” yazıyor. Ilgaz’ın kutusundaki “Açma. Ciddiyim.” geliyor aklına; aynı oda, aynı kelime.'],
      [N, 'Mutfağın buğulu penceresine biri, belki Barış, belki aylar önce parmağıyla bir şey yazmış ve iz kalmış: “03:17.” Cam her gece buğulandığında yazı yeniden beliriyor.'],
      [N, 'Telefonun ekranında yukarı doğru akan uzun bir taslak var; Barış parmağıyla kaydırıp bırakmış. Başlığını görüyorsun: “Son Fısıltı.”'],
      [N, 'Ilgaz’ın kutusunun yanındaki sarı terlik şimdi Barış’ın ayaklarında; aynı terlik.'],
      [N, 'Masada Barış’ın kenarları yağlı, spiralli defteri açık duruyor. Sayfada pilav tarifleri var, tereyağı, şehriye, pirinç, su; kenarda da küçük bir liste: “Annem: pazar. Ilgaz: nohut sevmez. Su: soğanlı ister. 214: bilmiyorum, sormalıyım.”'],
      [N, 'Sormalıyım. Barış bir ay boyunca altı bin kişinin sırrını bildi, ama senin pilavı nasıl sevdiğini bilmiyordu; sormayı planlıyormuş.'],
      [N, 'Saat 02:54, yirmi üç dakika var. Masada bir telefon, ocakta bir tencere, sırtı sana dönük bir arkadaş ve kapıda iki gölge; bir isim söyleme zamanı geldi. Kime söyleyeceksin?']],
      ipucu: 'Bu mutfakta bir isim söyleyeceksin. Doğru ismi doğru delillerle söylersen bir kapı kendiliğinden açılır. Yanlış isim de bir kapı açar; ama başka bir yüzü kırarak.',
      choices: [
        { t: '“Barış. Fısıltı Kutusu sensin.”', to: 'i5', set: 'suc_baris' },
        { t: 'Kapıya dön: “Ilgaz. Barış senin laptopunu kullanıyordu. Ama şifreyi sen biliyordun.”', to: 'i5y', set: 'suc_ilgaz', guven: { ilgaz: -2 } },
        { t: 'Kapıya dön: “Sarp. Herkesin sırrını öğrenci işlerinden bilen sendin.”', to: 'i5y', set: 'suc_sarp', guven: { sarp: -2 } }] },

    i5: { set: 'apartman', route: [['delil_sari_kilif', 'i5k'], ['delil_herkez', 'i5k'], ['', 'i5z']] },

    i5k: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Barış dönmüyor. “Neden? Neden ben?” diye soruyor, sesi sakin. Telefonunu çıkarıp masanın üstüne, onunkinin yanına koyuyorsun.'],
      [N, 'Kulübün aynasındaki yansımanın büyütülmüş hâli ekranında: sarı bir kılıf, köşesi kırık, okul otobüsü sarısı. Barış’ın masadaki telefonunun kılıfının köşesi de kırık; aynı kırık.', 'delil_sari_kilif'],
      [N, 'On dokuz gönderi, on dokuz herkez; yanında grubun ekran görüntüsü, “Annem herkezi takip ediyor”, ve Su’nun cevabı, “Herkesi.”', 'delil_herkez'],
      [N, '03:17:21, düzenlendi; elle atılan gönderiler. Gece üçte bir mutfakta, bir tencerenin başında uyanık bir el.', 'delil_saat_317'],
      [N, 'İki telefon masada yan yana duruyor; seninkinde bir yansıma, onunkinde gerçeğin kendisi. Aynı sarı, aynı kırık köşe; masanın üstünde bir kanıt ve sahibi.'],
      [N, 'Barış ekrana uzun uzun bakıyor ve sonra bir şey kırılıyor; omuzlarından başlayıp kollarından aşağı iniyor ve elleri masanın üstüne düşüyor.'],
      ['baris', 'Aynanın içinde. Kulüpte. Ben bunu görmedim. Sen gördün. Tabii sen gördün. Sen her şeyi görüyorsun. Bu yüzden...'],
      [N, 'Sesi çatlıyor. Beresi yok, saçları kısa; Ekin gibi kendisi kesmiş olmalı. Bu kampüste herkes kendi saçını kesiyor, kuaförler bu dönem pek iş yapamadı.'],
      ['baris', 'Evet. Benim. Fısıltı benim. Oryantasyonun gecesi açtım. Ilgaz’ın laptopunda. Şaka. Bir patates itirafı geldi; güldüm, paylaştım. Sonra bir tane daha. Sonra yüz takipçi. Sonra bin. Sonra herkes benimle konuşuyordu. Benimle. Barış’la değil. Ama benimle.'],
      [N, 'Defterin kenarındaki liste hâlâ orada, “214: bilmiyorum, sormalıyım.” Barış bunu sana göstermiyor, ama sen görüyorsun.'],
      [N, 'Ocaktaki tencerenin kapağı titriyor, pilavın altı yanıyor. Barış titreyen elleriyle kalkıp ocağı kısıyor, kapağı kaldırıp bakıyor, kapatıyor ve oturuyor.'],
      [N, 'Kapıda Ilgaz duruyor ama içeri girmiyor; yüzü düz, en kızgın hâlinde, gözleri ise dolu. Arkasında Sarp’ın eli Ilgaz’ın omzunda.'],
      [N, 'Barış masadaki telefonuna bakıyor; ekranda “Son Fısıltı”, saat 03:02. Ne yapacaksın?']],
      ipucu: 'Barış çöktü. Ona nasıl davrandığın, bu itirafın bir af mı, bir hesaplaşma mı olacağını belirler.',
      choices: [
        { t: 'Karşısına otur. Tencereyi aranıza koy: “Anlat. Baştan. Hepsini.”', to: 'i6', set: 'baris_otur', guven: { baris: +1 } },
        { t: '“Ilgaz’ın kutusu. Gülay Hoca’nın arabası. Haydar Bey’in hastanesi. Bunların hepsi şaka mıydı?”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1, ilgaz: +1 } },
        { t: 'Telefonunu al. “Son Fısıltı”yı kendin oku. Sesli değil. Sessizce.', to: 'i6', set: 'baris_telefon' }] },

    i5z: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Barış dönmüyor ve bir süre hiçbir şey söylemiyor. Sonra gülüyor, ama eskisi gibi değil; kuru bir gülüş.'],
      ['baris', 'Ben mi? Neden ben? Gece üçte pilav yaptığım için mi? Sarı terliğim var diye mi? Kampüste yüz kişinin sarı terliği var. Bin kişi gece üçte uyanık. Kanıtın ne?'],
      [N, 'Kanıtın ne. Telefonuna bakıyorsun; bir fırın fişi, bir defter, bir dilekçe ve S’yle yazılmış bir herkes. Ama Barış’a dair elinde hiçbir şey yok; bir his, bir terlik, bir pilav kokusu.'],
      [N, 'Kapıda Ilgaz içeri bir adım atıp yalnızca “Barış” diyor. Barış ona dönmüyor.'],
      [N, 'Masada Barış’ın pilav tariflerini yazdığı defter ve kenarında bir liste var: annem, Ilgaz, Su ve “214: bilmiyorum, sormalıyım.” Bir yanda küçük bir liste, öbür yanda altı bin takipçi.'],
      ['baris', 'Gidin. Hepiniz. Ben pilav yapıyorum. Yalnız. Her gece olduğu gibi. Gidin.'],
      [N, 'Sesi yükseliyor. Sarı kılıflı telefonu masadan alıp kantindeki gibi göğsüne bastırıyor; benim annem var içinde.'],
      [N, 'Saat 03:16. Barış’ın telefonu elinde, ekranı göğsüne dönük; Sarp kapıda saatine, Ilgaz Barış’a bakıyor.'],
      [N, '03:17’de Barış’ın elindeki telefon iki kez, kısa bir alarmla titriyor. Barış irkilip telefonu bırakıyor ve telefon masaya ekranı yukarı bakacak şekilde düşüyor.'],
      [N, 'Ekranda bir alarm yazıyor, “03:17, Fısıltı”, altında da açık bir uygulama: siyah profil fotoğrafı, altı bin takipçi ve “Son Fısıltı” adlı bir taslak.'],
      [N, 'Barış önce ekrana, sonra sana, sonra kapıdaki Ilgaz’a bakıyor. Bir kanıta gerek kalmadı; kendi alarmı kendisini söyledi.'],
      ['baris', 'Her gece kurdum bunu. Bir ay. Her gece 03:17. Bir kere bile ertelemedim. Kapatmayı da unuttum bu gece.'],
      [N, 'Ve sandalyeye yığılıyor. Ocaktaki pilav yanıyor, kimse kalkmıyor. Ne yapacaksın?']],
      ipucu: 'Barış kendini ele verdi. Elinde kanıt yoktu ama artık bir itiraf var. Bu itirafa ne yaptığın, onun bundan sonra ne yapacağını belirler.',
      choices: [
        { t: 'Ocağı kapat. Tencereyi masaya koy. Karşısına otur: “Anlat.”', to: 'i6', set: 'baris_otur', guven: { baris: +1 } },
        { t: '“Bir ay. Bir ay boyunca herkesi. Ve hiç ertelemedin.”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1 } },
        { t: 'Telefonu masadan al. Taslağı oku.', to: 'i6', set: 'baris_telefon' }] },

    i5y: { set: 'apartman', mood: 'gece', on: ['ilgaz', 'sarp', 'baris'], lines: [
      [N, 'Kapıda Ilgaz donuyor; yüzü bir an hiçbir şey değil, sonra bir şey oluyor, sekizinci sınıftaki kanayan diz gibi bir şey. Sesi bu sefer düz değil, kırık.', 'suc_ilgaz'],
      ['ilgaz', 'Ben mi? Sekiz yıllık kutumun fotoğrafını ben mi çektim? Kendi yatağımın altından? Kendi sırrımı altı bin kişiye ben mi verdim? Sen... sen bunu düşünebildin mi?', 'suc_ilgaz'],
      [N, 'Sarp kapıda bir adım geri atıyor, yüzüne bir tokat inmiş gibi. “Öğrenci işleri. Evet. Ekin’in kaydını bildim. Ve sakladım. İki hafta. Sana gösterdim. Kimseye değil. Sana.” Sesi hiç olmadığı kadar küçük, radyo sesinden çok uzak.', 'suc_sarp'],
      [N, 'Mutfakta bir sessizlik var; ocaktaki tencerenin kapağı titriyor. Barış masanın başında, sırtı hâlâ dönük, omuzları kıpırdıyor; gülüyor mu ağlıyor mu belli değil.'],
      [N, 'Sonra Barış dönüyor ve yüzü ıslak; ağlıyor.'],
      ['baris', 'Yapma. Yapma bunu. Onlar değil. Ben. Benim. Ben yaptım. Fısıltı benim. Bunu benim yerime başkası taşımasın. Bir ay boyunca herkesin yükünü başkasının sırtına koydum, bir tanesini de kendi sırtıma koyayım.'],
      [N, 'Telefonunu masadan alıp sana uzatıyor: siyah profil fotoğrafı, altı bin takipçi ve bir taslak, “Son Fısıltı.”'],
      [N, 'Ilgaz kapıda önce Barış’a, sonra sana bakıyor; iki bakış arasında bir şey kırılıyor, bir şey yerine oturuyor. Sana bakarken gözlerinde hâlâ o kanayan diz var.'],
      [N, 'Sarp kapının pervazına yaslanıp gözlerini kapatıyor ve kendi kendine “Tamam. Tamam” diyor.'],
      [N, 'Ocaktaki pilav yanmaya başlıyor ve kimse kalkmıyor. Sonra Ilgaz kalkıp ocağı kısıyor, kapağı kaldırıp bakıyor, kapatıyor; hiçbir şey demeden, kimseye bakmadan. Barış ona bakıyor.'],
      [N, 'Barış’ın telefonu senin elinde, Ilgaz’ın ve Sarp’ın gözleri sende. Yanlış ismi söyledin ve doğru kişi kendini söyledi. Ne yapacaksın?']],
      ipucu: 'Yanlış bir isim söyledin. Şimdi önce kimden özür dileyeceğin, ya da hiç dilemeyeceğin, bu gecenin geri kalanını belirler.',
      choices: [
        { t: 'Telefonu masaya bırak. Kapıya dön: “Özür dilerim. Çok özür dilerim.”', to: 'i6', set: 'baris_otur', guven: { ilgaz: +1, sarp: +1 } },
        { t: 'Barış’a dön: “Neden? Bir ay boyunca neden?”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1 } },
        { t: 'Hiçbir şey deme. Taslağı oku.', to: 'i6', set: 'baris_telefon' }] },

    i6: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], lines: [
      [N, 'Oturuyorsun ve Barış anlatıyor: oryantasyon gecesi, Ilgaz’ın laptopu, patates, takipçiler ve biri ona ilk kez sırrını yazdığında hissettiği şey. “Güvenilmek. Bir hesap olarak güvenilmek. Barış olarak kimse bana bir şey söylemezdi. Ben komik olandım.” Ilgaz da Sarp da kapıda dinliyor.', 'baris_otur'],
      [N, 'Barış başını kaldırıyor. “Şaka değildi. Hiçbiri. İlk gün şakaydı. Sonra şaka değildi ama ben şakaymış gibi yaptım. Gülay Hoca’nın fotoğrafını biri yolladı, paylaştım. Paylaştıktan sonra midem bulandı. Ertesi gece başka bir şey paylaştım. Mide bulantısı geçsin diye.” Sesi kırık: “Geçmedi.”', 'baris_sikistir'],
      [N, 'Taslağı, “Son Fısıltı”yı okuyorsun; uzun bir liste, herkes içinde. Gülay Hoca’nın oğlunun adı, Cengiz Bey’in maaşı, Nurten Abla’nın kardeşinin adresi, Su’nun Esenyurt’u, senin bölümünü annenin seçtiği. Ve en sonda kalın harflerle: “Ve bunların hepsini yazan: Barış. İktisat 1. D Blok 108. Pilavustası. Herkezden özür dilerim.”', 'baris_telefon'],
      ['baris', 'Ekin’i ben yazmadım. Yemin ederim. Bir mesaj geldi. anonim_1903. Ben paylaştım. Ekran görüntüsünü sana yolladım. Babasının pansiyonunu da o hesap yolladı. Senin fırın fotoğrafını da. Üçünde de aynı cümle vardı: “Gerçekten çok kritik.”'],
      [N, 'Ilgaz’ın yüzü değişiyor, Sarp kapıdan içeri bir adım atıyor. İkisi de aynı kelimeyi düşünüyor, sen de; kimse söylemiyor.'],
      ['baris', 'Son gönderide onun adını da yazacaktım. Kim olduğunu buldum. Bir hafta önce. Zor değildi. Ama yazmadım. Taslakta yok. Çünkü... çünkü o da benim gibi. Korkan biri. Ben de korkuyordum. Hesap kapanırsa ben yine sadece Barış olacaktım.'],
      [N, 'Barış bunu söylerken sana değil, önce Ilgaz’a, sonra Sarp’a bakıyor. Üçünün de yüzünde aynı şey var, bir isim: pembe bir kılıf, bir önlük, bir sabah rutini.'],
      [N, 'Ilgaz sonunda mutfağa girip masanın yanına geliyor ve Barış’a uzun uzun bakıyor. Sonra tencerenin kapağını kaldırıyor; pilavın altı kömür olmuş, üstü güzel. Bir kaşık alıp “Yanık” diyor ve Barış ağlıyor.'],
      [N, 'Sarp masanın öbür ucuna oturuyor. “Benim de dördüncü istatistiğim. Herkes bildi. Ve biliyor musun? Babam da iki kere kalmış. O gönderi olmasa bunu hiç öğrenmezdim.” Barış şaşkınlıkla ona bakıyor. “Bu seni affettiğim anlamına gelmiyor” diyor Sarp, “Ama bir şey ifade ediyor.”'],
      [N, 'Saat 03:12. Telefon masada, taslak hazır, paylaş düğmesi bekliyor. Barış önce telefona, sonra sana bakıp telefonu sana doğru itiyor.'],
      [N, 'Barış ekranı kaydırıp takipçi listesini açıyor; altı bin isim. İçinde Gülay Hoca’nın asistanı, Cengiz Bey’in yeğeni, profil fotoğrafı bir bulmaca olan Nurten Abla’nın kendi hesabı ve Su var. Ilgaz yok; Ilgaz hiç takip etmemişti.'],
      ['baris', 'Nurten Abla bile takip ediyor. Her gece görüyor. Bir kere bile beğenmedi. Bir kere bile yorum yapmadı. Ama her gece görüyor. Bunu bilmek beni korkutuyordu. Bir kişi her gece seni görüyor ve hiçbir şey demiyor.'],
      ['baris', 'Ne yapayım? Sen söyle. Bir aydır herkesin ne yapacağına ben karar verdim. Bu gece sen karar ver. Hesabı silebilirim. Son gönderiyi değiştirip sadece kendimi yazabilirim. Ya da şifreyi sana veririm, sen ne istiyorsan yaparsın.'],
      [N, 'Ocaktaki pilavın kokusu ve floresanın titreşimi arasında saat 03:13 oluyor. Ne yapacaksın?']],
      ipucu: 'Altı bin kişinin dinlediği bir hesap elinde. Onu yok etmek, son bir dürüstlük için kullanmak ya da ona sahip çıkmak; bu kampüsün bundan sonraki gecelerini değiştirir.',
      choices: [
        { t: '“Sil. Hepsini. Son gönderi olmasın. Hiçbir şey olmasın.”', to: 'i6b', set: 'hesap_sil', guven: { ilgaz: +1 } },
        { t: '“Taslağı sil. Tek bir gönderi yaz: kendi adını. Özrünü. Başka kimsenin sırrı yok.”', to: 'i6b', set: 'itiraf_gonderi', guven: { baris: +1, sarp: +1 } },
        { t: '“Şifreyi ver. Hesap bende kalsın. Ne yapacağıma sonra karar vereceğim.”', to: 'i6b', set: 'sifre_aldi', guven: { baris: +1 } }] },

    i6b: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], next: 'i7', lines: [
      [N, 'Barış telefonu alıp ayarlardan hesabı silmeye gidiyor; bir uyarı çıkıyor, “Emin misiniz? Bu işlem geri alınamaz.” Sana bakıyor, başını sallıyorsun ve basıyor. Ekran bir an dönüp “Hesabınız silindi” yazıyor. Barış telefonu masaya koyuyor: “Altı bin kişi. Hepsi gitti.” Sonra gülüyor: “Hafifledim. Ciddiyim.”', 'hesap_sil'],
      [N, 'Barış taslağı satır satır siliyor ve boş bir sayfaya uzun uzun yazıyor. Sonra sana gösteriyor: “Fısıltı Kutusu’nu ben açtım. Barış. İktisat 1. Bir ay boyunca sizin sırlarınızla kendimi önemli hissettim. Özür dilerim. Bu son gönderi. Hesap yarın kapanacak. Herkesten özür dilerim.” Herkesten, S’yle; 03:17’de basıyor.', 'itiraf_gonderi'],
      [N, 'Barış şifreyi bir peçeteye, Sarp’ın 03:17 yazdığı peçetenin arkasına yazıp sana uzatıyor. “Hesap senin. Altı bin kişi. Ne istersen. Ben bir daha açmayacağım. Söz. Barış sözü.” Bir an duruyor: “Barış sözü artık bir şey ifade ediyorsa.”', 'sifre_aldi'],
      [N, 'Saat 03:17. Mutfağın penceresinden karşıdaki C Blok’un yarısı ışıklı görünüyor; birkaç yüz yatakta birkaç yüz telefon aynı anda yanıyor, bir aydır her gece olduğu gibi.'],
      [N, 'Barış pencereye bakıyor. “Hepsi bekliyor. Her gece. Bir ay. Ben bunu yaptım. Bir kampüsü gece üçte uyandırdım.” Sesi gururlu değil; bir şeyi ilk kez gören birinin sesi.'],
      [N, 'Ilgaz tencereyi ocaktan indirip yanık kısmı kazıyor, ayrı bir tabağa koyuyor ve iyi kısmı dört tabağa bölüyor. Kimse aç değil ama herkes yiyor; gece üçte, bir ortak mutfakta, yanık bir pilav.'],
      [N, 'Sarp telefonundan Radyo Kuzey’in sayfasını açıp bir şey yazıyor ve sana gösteriyor: “Yarın gece Gece Yarısı Dersi canlı. Konuk yok. İstek yok. Sadece bir şarkı. Neden diye sormayın.”'],
      [N, 'Barış tabağındaki pilavdan bir kaşık alıp çiğniyor. “İlk kez biri benim pilavımı benimle yiyor. Hep yalnız yedim. Gece üçte. Telefonla.”'],
      [N, 'Ilgaz kaşığını bırakıp Barış’a uzun uzun bakıyor. “Kutunun fotoğrafını çektiğin gece ben uyanıktım. Gördüm seni. Yatağın altına eğildiğini. Bir şey aradığını sandım. Şarj aleti.” Duruyor: “Bir şey demedim. Ben de bir şey demedim.”'],
      [N, 'Barış’ın yüzü buruşuyor. Ilgaz elini uzatıp bir saniyeliğine Barış’ın kısa kesilmiş saçlarının üstüne koyup çekiyor. “Saçını kendin mi kestin?” “Evet.” “Kötü olmuş.” “Biliyorum.”'],
      [N, 'Koridorun ışığı mutfağın kapısından sızıyor. Koridorun sonunda bir kapı açılıyor, lavaboya giden biri mutfağa bakıp bir tencerenin başında dört kişi görüyor ve hiçbir şey sormadan geçiyor; gece üçte bu kampüste herkes bir şey görüp geçiyor.']] },

    i7: { set: 'bahce', mood: 'safak', on: ['ilgaz?!sabah_sarp', 'sarp?!sabah_ilgaz'], lines: [
      [N, 'Şafakta kampüsün büyük çimi çiy içinde. Mutfaktan çıktınız ama kimse yurda dönmedi; Barış grubun ağacının dibinde, sırtını gövdeye yaslamış, elinde pilav kaşığıyla uyuyakalmış.'],
      [N, 'Kampüsün kuşları uyanıyor. Bir karga ağacın üst dalına konup başını yana eğerek Barış’a bakıyor, gözlüklü gibi; Ekin’in Profesör’ü olabilirdi.'],
      [N, 'Ilgaz’ın montunun cebinden kâğıdın köşesi yine görünüyor. Bütün gece orada kalmış; mutfakta, tencerenin başında, Barış ağlarken. Hiç çıkarmamış, hiç unutmamış.'],
      [N, 'Ilgaz ve Sarp çimenin üstünde, aralarında bir metreyle oturuyor; termos boş. Uzun bir gecenin sonunda iki yüz, gün doğumunun ilk ışığında sana bakıyor.'],
      [N, 'Nurten Abla kapıyı aralık bırakmıştı ve sen döneceğim demiştin, ama henüz dönmedin. Danışmanın ışığı uzaktan hâlâ yanıyor.', 'kapi_aralik'],
      [N, 'Mutfakta Ilgaz’ı suçlamıştın ve Ilgaz o andan beri sana bakarken bir şeyi hatırlıyor. Bugün aranızdaki bir metre, bir metreden fazla.', 'suc_ilgaz'],
      [N, 'Mutfakta Sarp’ı suçlamıştın. Sarp bu sabah sana gülümsüyor, ama gülümsemesinin altında bir şey kırık.', 'suc_sarp'],
      [N, 'Ilgaz kaşığıyla çimeni karıştırıyor, çiy kaşığın içinde birikiyor; Sarp kitabını kucağına almış ama açmıyor. Üçünüz de yorgun, üçünüz de uyanık; gece üçün çocukları.'],
      ['ilgaz', 'Bir ay. Bir ay boyunca bu kampüs kendini yedi. Şimdi bitti. Galiba. Bir şey bitince insan ne yapar? Ben bilmiyorum. Sekiz yıldır hiçbir şeyi bitirmedim.'],
      ['sarp', 'Ben bilirim. Bir program bitince ışığı kapatırsın. Mikrofonu indirirsin. Sonra çıkarsın, dışarıda gün doğmuştur, kimse bilmez az önce ne konuştuğunu. Bir de... çay içersin. Biriyle.'],
      [N, 'İkisi de bunu sana söylüyor, ama birbirlerine bakmıyorlar. Güneş ağacın arkasından çıkıyor ve Barış uykusunda bir şey mırıldanıyor: pilav.'],
      [N, 'Bugün cuma ve saat onda dekanlıkta Ekin, babası ve Gülay Hoca olacak; anonim_1903 de bir yerlerde. Dört saatin var. Bu dört saati kimin yanında geçireceksin?']],
      ipucu: 'Gece bitti, sabah başladı. Bu sabahki küçük seçim büyük bir şeyi sezdiriyor.',
      choices: [
        { t: 'Ilgaz’ın yanına otur. Omzuna yaslan. “Bir şeyi bitirmek için bir çay. Seninle.”', to: 'i8', set: 'sabah_ilgaz', guven: { ilgaz: +1 } },
        { t: 'Sarp’ın yanına otur: “Program bitti. Çay?”', to: 'i8', set: 'sabah_sarp', guven: { sarp: +1 } },
        { t: 'Kalk. “Ben yalnız yürüyeceğim biraz. Dekanlıkta görüşürüz.”', to: 'i8', set: 'sabah_yalniz', guven: { ekin: +1 } }] },

    i8: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'oda', mood: 'safak', on: [], son: true, lines: [
      [N, 'Ilgaz’ın omzuna yaslanıyorsun ve Ilgaz bir süre nefes almıyor gibi; sonra kolunu çok yavaşça arkandan dolaştırıyor. Termosu çalkalayıp dibinde kalan çayı kapağına döküyor ve sana uzatıyor. Sarp kalkıp ikinize bakıyor, gülümsüyor, “İyi programlar” deyip gidiyor.', 'sabah_ilgaz'],
      [N, 'Sarp’ın yanına oturuyorsun; termosu sallıyor, boş, ve gülüyor. “Kantin yedide açılır. Bir saat. Bir saat sadece oturalım.” Ilgaz kalkıp montunun fermuarını çekiyor ve sesinde bir şeyle “Dekanlıkta görüşürüz” diyor; cebinde hâlâ bir kâğıtla gidiyor.', 'sabah_sarp'],
      [N, 'Kalkıyorsun ve ikisi de anlayarak başını sallıyor. Kampüsün içinden, çiy ayakkabılarına geçerek, kimseyle olmadan bir sabahın içinde yürüyorsun; iki haftadır ilk kez.', 'sabah_yalniz'],
      [N, 'Saat 07:30’da 214’tesin. Kapı aralık kalmıştı ve Nurten Abla seni girerken görüp bulmacasına bir kelime yazdı. Odada Profesör seni bekliyor; bir bardak, fazla değil.'],
      [N, 'Nurten Abla’nın bulmacası danışmanın camının önünde açık duruyordu ve son kutu dolmuştu: M, A, H, R, E, M. Yanında kırmızı kalemle küçük bir tik.'],
      [N, 'Telefonunda Fısıltı Kutusu’nun sayfasında “Bu hesap mevcut değil” yazıyor. Altı bin kişi bu sabah uyandığında bir boşlukla karşılaşacak.', 'hesap_sil'],
      [N, 'Telefonunda Fısıltı Kutusu’nun son gönderisi duruyor: Barış’ın adı, özrü ve altında on bin yorum. “Pilavustası mı?!” “Cesaret.” “Asla affetmeyeceğim.” “Ben de bir hesap açmayı düşünmüştüm. Açmayacağım.”', 'itiraf_gonderi'],
      [N, 'Cebinde bir yüzünde 03:17, öbür yüzünde bir şifre yazan bir peçete var; altı bin kişi. Telefonunda hesabın sayfası açık, ama henüz giriş yapmadın.', 'sifre_aldi'],
      [N, 'Sonunda Ekin’e “Profesör anne oldu” yazıp tombul, minicik yavrunun fotoğrafını gönderiyorsun. Bir dakika sonra Ekin: “Ne?!” Sonra: “Adını sen koy.” Sonra: “Dekanlıkta söyle bana.” Sonra bir kalp; Ekin hiç kalp atmazdı.'],
      [N, 'Saat 07:42’de Barış’tan bir mesaj geliyor, ağacın dibinde uyanmış olmalı. Bir ekran görüntüsü yollamış: gönderen anonim_1903, saat 07:38.'],
      [N, '“Barış. Son gönderide adımı yazmadığın için teşekkür ederim. Biliyorum ki biliyordun. Ama bunu senin yazmanı istemiyorum. Kimsenin yazmasını istemiyorum. Ben kendim söyleyeceğim. Bugün. Saat onda. Dekanlığın önünde. Ekin’in yüzüne. Herkesin yüzüne.”'],
      [N, 'Mesaj 07:38’de, Moda Kahve’nin açılışından bir buçuk saat sonra yazılmış; bir önlüğün içinden, bir tezgâhın arkasından, bir süt potunun yanından. Son gününde.'],
      [N, 'Altında Barış’ın notu var: “Kim olduğunu biliyorsun. Ben söylemeyeceğim. O kendisi söylesin.”'],
      [N, 'Aynanın kenarında Ekin’in “Kimseye söyleme” notu, dilekçenin üstünde “Sen de gel” notu. Saat 07:45; duş, giyin, kampüsün öbür ucu, dekanlık. İki saat on beş dakika.'],
      [N, 'Profesör’ün yavrusu pervazda annesinin dibinde duruyor ve güneş ikisinin üstüne düşüyor; biri büyük, biri küçük, ikisi de şapkasız.'],
      [N, 'Saat 07:40’ta Su gruba yazmış: “Bugün dekanlığa gelecek misiniz? Ekin için. Ben geleceğim. Bir şey söylemem lazım. Herkese.” Kimse cevap vermemiş, sen de vermiyorsun; ama gideceksin.']],
      gelecek: 'Cuma, saat on, dekanlığın önü. Ekin, babası ve bir itiraf. Ve bütün bu hikâyenin sonunda 214’te kim uyuyacak?' }
  }
};
