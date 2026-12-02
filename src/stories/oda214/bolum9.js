import { N } from '../_ortak.js';

// Oda 214 · Bölüm 9: "03:17"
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
    i00: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'oda', mood: 'gece', bolum: 'Bölüm 9 · 03:17', on: [], next: 'i0', lines: [
      [N, 'Yarın gece 03:17. Son gönderi. Herkezin sırrı. Mesaj telefonunda, ekran parlaklığı en düşükte. Saat 05:20. Ekin’in yatağı toplu, yastığında artık dosya yok; dosya senin çantanda.'],
      [N, 'Uyumadın. Bir saat uzandın, tavana baktın. Fosforlu yıldızlar. Yarısı sönük, yarısı yeşil. Bir yıldız bu gece düştü; sabah yerde, Ekin’in yatağının dibinde buldun. Yapıştırmadın. Masanın üstüne koydun.'],
      [N, 'Telefonunda Su’nun dün geceki mesajı. “Bu gerçekten...” Yarım. Altında yeni bir mesaj, saat 05:02’de: “Moda Kahve. Altı buçukta. Tezgâhın arkasındayım. Gelir misin? Lütfen.” Bir adres, bir harita iğnesi.'],
      [N, 'Saat 05:02. Su’nun sabah rutini. Arşivdeki hikâyenin saati. Su bu mesajı tam o saatte, işe girerken, bir otobüsün ya da metrobüsün içinde, önlüğünü çantasına koymuş hâlde atmış olmalı.'],
      [N, 'Ilgaz’dan bir mesaj, 04:40: “Uyuyamadım. Barış yatağında. Uyuyor gibi yapıyor. Birinci madde, değil mi? Ekin’in anayasası. Ben de uyuyor gibi yaptım.” Sarp’tan, 04:55: “Kitabın dördüncü bölümündeyim. Bütün gece. Yetmiş. Belki.”'],
      [N, 'Profesör’e bakıyorsun. Toprağı kuru. Bir bardak su. Fazla değil. Kaktüsün dibinde küçük bir şey; yeşil, tombul, minik. Bir yavru. Kaktüs bir yavru vermiş. Ne zaman? Kimse fark etmemiş.'],
      [N, 'Ekin’e yazmak istiyorsun: “Profesör anne oldu.” Yazmıyorsun. Fotoğrafını çekiyorsun. Sonra. Önce Moda.'],
      [N, 'Merdivenden iniyorsun. Danışmada gece görevlisi uyuyor; Nurten Abla bu gece yok, yarın gece nöbetinde. Turnike bip diyor. Senin adın, senin saatin. 05:38. Ekin’in ekranında bir zamanlar 04:12 yazıyordu.']] },

    i0: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Perşembe. Saat 06:40. Moda Kahve. Kepenk yukarıda, cam buğulu, içerisi sıcak ve kahve kokulu. Bir masada iki inşaat işçisi, önlerinde simit ve çay. Bir masada uykulu bir kadın, laptopu açık.'],
      [N, 'Su’nun mesajı: “Başka bir yerde. Lütfen.” Sonra bir adres. Bu kafe. Su seni kendi saklandığı yere çağırdı.'],
      [N, 'Tezgâhın arkasında Su. Önlük, topuz, elinde süt potu. Seni görünce potu bırakmıyor. Makinenin buharı yüzünü bir an kapatıyor. Buhar dağıldığında yüzü bembeyaz.'],
      [N, 'Bu kafeye bir şafak vakti girmiştin. Su sana sade bir kahve yapmıştı. “Kimseye. Lütfen.” Bugün aynı fincanı hazırlıyor, ellerinin aynı titremesiyle.', 'moda_girdi'],
      [N, 'Bu kafenin camından bir fotoğraf çekmiştin. Su o sabah başını çevirmişti. Bugün seni camın arkasından değil, tezgâhın arkasından bekliyor. Kaçacak bir yeri yok.', 'moda_foto'],
      [N, 'Bekleme salonunda Su’nun omzuna elini koymuştun. Su o gün telefonunu sana vermemişti. Bugün sana bir şey vermeye hazır gibi duruyor.', 'su_teselli'],
      [N, 'Su’nun arşivindeki hikâyeyi görmüştün. Sabah Fırını’nın vitrini. Camın arkasında önlüklü Ekin. Su bunu biliyor. Bildiğini biliyor.', 'arsiv_gor'],
      [N, 'Kafenin duvarında küçük bir pano. Üstünde müşterilerin bıraktığı notlar. “En güzel kahve.” “Barista kız çok tatlı.” “Pazartesi sabahları sizin sayenizde katlanılır.” Bir tanesinde bir kalp. Hiçbiri Su’nun takipçilerinden değil.'],
      [N, 'Su sana fincanı uzatıyor. Sonra tezgâhın kapağını kaldırıp çıkıyor. Patronuna bir şey söylüyor; kadın başını sallıyor. Su önlüğünü çıkarmadan karşına oturuyor. Önlüğün göğsünde bir isim kartı: “Su — Barista.”'],
      ['su', 'Her sabah beşte buradayım. Esenyurt’tan. Teyzem hasta değil, sadece yaşlı. Annem babam Almanya’da, ayrı ayrı. İkisi de bana para yolladığını sanıyor. İkisi de ötekinin yolladığını sanıyor. Hiçbiri yollamıyor.'],
      [N, 'Bunu güler gibi söylüyor. Sonra gülmüyor.'],
      [N, 'Su’nun elleri. Ojesiz, kısa tırnaklar. Avuçlarında süt potunun sıcaklığından kalmış kırmızılık. Sağ elinin işaret parmağında bir yanık izi, eski. Makinenin buhar çubuğu. Her baristanın bir yanığı vardır.'],
      [N, 'Laptoplu kadın kalkıp kasaya gidiyor. Su refleksle kalkacak gibi oluyor, sonra patronunun ona baktığını görüp oturuyor. Patron kendisi kasaya geçiyor. “Otur kızım” diyor uzaktan. Su oturuyor.'],
      ['su', 'Hikâyelerim yalan. Nişantaşı. Brunch. Bodrum. Hepsi başkalarının fotoğrafları ya da öğle arasında yirmi dakikada yürüdüğüm sokaklar. Altı bin takipçim var. Bir tanesi bile beni bu önlükle görmedi.'],
      [N, 'Fincanını iki eliyle tutuyor. Pembe kılıflı telefonu masada, ekranı aşağı.'],
      ['su', 'Bir şey itiraf etmem lazım. Moda’daki fırının kapısında senin fotoğrafını ben çektim. Buradan. Kafenin camından. Sabah yedide. Sonra... Fısıltı’ya yolladım. Anonim bir hesaptan. Bunu ben yaptım.'],
      [N, 'Bir an hiçbir şey olmuyor. Makinenin buharı. İşçilerin kahkahası. Laptoplu kadının klavyesi.'],
      [N, 'Fotoğrafın köşesindeki pembe bulanıklık. Kılıfın kenarı. Bir hafta önce bunu düşünmüştün. Şimdi sahibi karşında, önlüğüyle.'],
      ['su', 'Korktum. Seni gördüm, fırının önünde. Ekin’i biliyordum, sen de öğrenmişsin demek dedim. Benim de buraya geldiğimi öğrenirsin dedim. Önce ben vurayım dedim. Aptalca. Biliyorum.'],
      [N, 'Ama başka bir şey söylemiyor. “Ekin’i biliyordum” diyor ve orada duruyor. Ekin’i nasıl bildiğini, o bilgiyle ne yaptığını söylemiyor. Gözleri fincanda. Bir cümle eksik. Belki on cümle.'],
      [N, 'İşçilerden biri “Abla, bir çay daha” diyor. Patron getiriyor. Su’nun gözü masada, fincanda, pembe kılıfta. Kılıfın üstündeki yıldız sticker’ı kaldırıyor, bastırıyor.'],
      [N, 'Camın dışında Moda’nın sokağı aydınlanıyor. Yokuşun yukarısında, iki sokak ötede, Sabah Fırını’nın bacası tütüyor. Buradan görünmüyor. Ama Su’nun gözleri o tarafa kayıyor. Her sabah o tarafa.'],
      [N, 'Su başını kaldırıyor. Bekliyor. Ne yapacaksın?']],
      ipucu: 'Su bir şeyi itiraf etti, bir şeyi saklıyor. Onu affetmek, ondan uzaklaşmak ya da devamını sormak; yarın Su’nun nerede duracağını değiştirir.',
      choices: [
        { t: '“Teşekkür ederim. Söylediğin için. Bu kolay değildi.”', to: 'i1', set: 'su_affet9', guven: { su: +1 } },
        { t: 'Fincanı bırak, kalk: “Bir hafta boyunca herkes fırın kapısındaki beni konuştu.”', to: 'i1', set: 'su_soguk', guven: { su: -1 } },
        { t: '“Başka ne yolladın Su? Fısıltı’ya başka ne yolladın?”', to: 'i1', set: 'su_baska' }] },

    i1: { set: 'bahce', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Su’nun gözleri doluyor ama ağlamıyor. “Kolay değildi” diye tekrarlıyor. “Ama kolay olanı yapmıştım zaten. Fotoğrafı yollamak. O kolaydı. Çok kolaydı.” Patronu onu çağırıyor. Su kalkıyor. Kapıya kadar seni geçiriyor. “Yarın” diyor. “Yarın bir şey daha söyleyeceğim. Bugün bu kadarını taşıyabildim.”', 'su_affet9'],
      [N, 'Su başını eğiyor. “Biliyorum” diyor. “Biliyorum.” Sen kapıdan çıkarken arkandan bir şey söylüyor. Duyamıyorsun. Makinenin buharı. Dönüp bakmıyorsun. Camın arkasında Su tezgâha dönüyor, potu alıyor, eli titriyor, süt taşıyor.', 'su_soguk'],
      [N, 'Su’nun yüzü donuyor. “Başka” diyor. Kelimeyi ağzında çeviriyor. “Yarın” diyor sonunda. Çok alçak. “Yarın söyleyeceğim. Söz. Bugün söylersem bir daha bu önlüğü giyemem. Bugün son günüm burada, biliyor musun? İstifa ettim. Yarın her şeyi söyleyeceğim.”', 'su_baska'],
      [N, 'Öğleden sonra. Kampüsün büyük çimi. Kasımın son güneşi. Grubun ağacı. Altında bir battaniye; Ilgaz getirmiş. Üstünde Ilgaz’ın laptopu, Sarp’ın İstatistik kitabı, bir termos.'],
      [N, 'Ilgaz ve Sarp battaniyenin iki ucunda oturuyor. Aralarında bir metre. Ama aynı battaniyede. İkisi de seni görünce aynı anda kalkacak gibi oluyor, sonra ikisi de oturuyor. Birbirlerine bakıp gülüyorlar.'],
      [N, 'Kütüphanede Sarp’a Ilgaz’ı çağırmayı önermiştin. Bugün bu battaniye o önerinin sonucu.', 'sarp_ilgaz'],
      [N, 'Kütüphanede Sarp’a “Bana yardım et” demiştin. Sarp yardım etmeye gelmiş. Yanında, beklemediğin biriyle.', 'dm_sarp'],
      [N, 'Battaniyenin kenarında Sarp’ın kitabı açık; dördüncü bölüm, hipotez testleri. Kenarlarda iki el yazısı daha çok: Sarp’ın mavisi, Ekin’in üç rengi. Bir yerde, yeni, siyah bir kurşun kalem: Ilgaz. “Bu formül yanlış yazılmış” diye not düşmüş. Sarp itiraz etmemiş.'],
      [N, 'Ilgaz bunu görünce omuz silkiyor. “Bilgisayarcıyım” diyor. “Hata ayıklarım.” Sarp gülüyor. “Benim hayatımda da birkaç hata var. Bakar mısın?” Ilgaz cevap vermiyor ama gülümsüyor.'],
      ['sarp', 'Durum şu. Hesabın sahibi bu gece 03:17’de son gönderiyi atacak. Herkesin sırrı. Benimki zaten çıktı. Ilgaz’ınki çıktı. Ama listede başka şeyler de olabilir. Ekin’in babası daha hastaneden çıkmadı.'],
      ['ilgaz', 'Ve biz hepimiz biliyoruz kim olduğunu. Kimse söylemiyor. Ben de söylemiyorum. Oda arkadaşım. Sekiz aydır aynı odada uyuyoruz. Sekiz yıllık kutunun yanında.'],
      [N, 'Ilgaz’ın sesi düz. Ama elleri laptopun kapağında, kaldırıp bastırıyor. Kaldırıp bastırıyor.'],
      [N, 'Kantinde Barış’ın yanına geçip Ilgaz’ı arkada bırakmamıştın. Ilgaz’ın yanında durmuştun. Ilgaz bunu hatırlıyor; bugün sana çok yakın oturuyor.', 'kavga_ilgaz'],
      [N, 'Barış nohutlu pilavla döndüğünde sen tencerenin kapağını açmıştın. Ilgaz bunu da hatırlıyor. Bir şey diyecek gibi bakıyor sana. Demiyor.', 'baris_affet'],
      ['sarp', 'Üç yol var. Bir: tuzak. Üç kişiye üç ayrı sahte sır söyleriz, hangisi yayınlanırsa o. İki: elimizdeki her şeyi önüne koyarız. Kanıt. Üç: bu gece 03:17’den önce mutfağa gideriz. Gece üçte orada pilav yapan birini buluruz. Elinde telefonla.'],
      [N, 'Sarp üç parmağını kaldırıyor. Bir radyo programının sunucusu gibi. Ama sesi radyo sesi değil. Yorgun, net.'],
      ['ilgaz', 'Tuzak çirkin. Onun yaptığı şeyi ona yapmak. Kanıt soğuk. Ama doğru. Mutfak... Mutfak benim kapımın önünde. Bilmiyorum.'],
      [N, 'Çimlerin öbür ucunda Gülay Hoca geçiyor, kolunun altında kâğıtlar. Battaniyeye bakıyor. Sana. Başıyla selam veriyor. Ilgaz’a, Sarp’a. Sonra yoluna devam ediyor. Bir hoca üç öğrenciye bakıp bir şey anlıyor ve hiçbir şey sormuyor.'],
      ['sarp', 'Bu arada. Su bana dün gece yazdı. “Özür dilerim” dedi. Ne için diye sordum. Cevap vermedi. Sadece “Yarın” dedi. Herkes yarın diyor bu hafta.'],
      [N, 'Termostan üç bardak çay dolduruluyor. Bir tanesine bir şeker atılıyor; seninkine. Ilgaz atıyor. Sarp bunu görüyor. Bir şey demiyor. İkisi sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Üç yol, üç ayrı yüzleşme. Hangisini seçtiğin, Barış’ın bu gece kime ne söyleyeceğini değiştirir.',
      choices: [
        { t: '“Tuzak. Üç sahte sır. Kim olduğunu kendi eliyle göstersin.”', to: 'i2', set: 'plan_tuzak', guven: { ilgaz: -1 } },
        { t: '“Kanıt. Her şeyi bir araya koyalım. Yüzüne bakarak söyleyelim.”', to: 'i2', set: 'plan_kanit', guven: { sarp: +1 } },
        { t: '“Mutfak. Gece üçte. Ama ben gireceğim içeri. Siz kapıda bekleyin.”', to: 'i2', set: 'plan_nobet', guven: { ilgaz: +1 } }] },

    i2: { set: 'oda', mood: 'gece', on: [], lines: [
      [N, 'Tuzağı kuruyorsunuz. Ilgaz Barış’a bir şey söyleyecek, Sarp kendi radyo grubuna başka bir şey, sen gruba üçüncü bir şey. Üç yalan, üç ayrı kapı. Ilgaz kendi yalanını söylemek için telefonunu alırken elleri titriyor. “Bunu yapıyoruz” diyor. “Biz de bunu yapıyoruz.”', 'plan_tuzak'],
      [N, 'Ilgaz laptopunu açıyor. Bir klasör. Adı: “Kanıt.” Sarp kitabının arasından bir peçete çıkarıyor; üstünde 03:17. Sen telefonunu açıyorsun. Üç ayrı defter, tek bir masa.', 'plan_kanit'],
      [N, 'Ilgaz sana mutfağın kapısını tarif ediyor. D Blok, zemin kat, koridorun sonu, sol. “Gece üçte ışığı yanar” diyor. “Hep yanar. Ben uyurken bile bilirim yandığını.” Sarp “Kapıda olacağım” diyor. Ilgaz “Ben de” diyor. İkisi birbirine bakıyor. “Biz” diyor Sarp. “Biz kapıda olacağız.”', 'plan_nobet'],
      [N, 'Akşam. 214. Masa lambası. Ekin’in mavi defteri masada, lastiği takılı. Yanında senin telefonun. Ekranda bir klasör: 03:17. Ve defterinin uygulaması, yani Ekin’in mavi defterinin değil, senin defterinin. Topladıkların.'],
      [N, 'Aynanın kenarındaki sarı not. “Profesör’ü sula. Kimseye söyleme.” Dilekçenin üstündeki sarı not. “Cuma 10:00.” İki not, iki hafta.'],
      [N, 'Kantindeki kâğıtların fotoğrafları. On dokuz gönderi. On dokuz “herkez.” Grubun ekran görüntüsü: “Annem herkezi takip ediyor.”', 'delil_herkez'],
      [N, 'Kronometrenin ekran görüntüsü. 03:17:21. Yenile. Gönderi. Düzenlendi. Zamanlanmamış. Elle. Uyanık bir el.', 'delil_saat_317'],
      [N, 'Kulübün aynasındaki yansıma. Büyütülmüş. Sarı bir kılıf, köşesi kırık. Okul otobüsü sarısı.', 'delil_sari_kilif'],
      [N, 'Ekran görüntüsünü kimseye göstermemiştin. anonim_1903. “Gerçekten çok kritik.” Telefonunda, adsız bir klasörde. Bir harf: S.', 'dm_sakla'],
      [N, 'Fısıltı’ya “Kim olduğunu biliyorum sanırım” demiştin. Hesap “Biliyorsun” demişti. “Biliyorum ki biliyorsun.” O konuşma ekranında, en üstte.', 'fisilti_cevap'],
      [N, 'Masanın üstündeki fırın fişi. “Aferin çocuğum. R.” Ekin’in notu. Dilekçe. Bunlar Ekin’in hikâyesi. Fısıltı’nın hikâyesi başka bir yığın. İki yığın masanın iki ucunda, bir defterin iki sayfası gibi.'],
      [N, 'Elindekilere bakıyorsun. Bazıları bir şeyi gösteriyor. Bazıları bir şeyi sadece işaret ediyor. Bazı şeyleri hiç toplamadın; elinde yok. Yarın bir isim söyleyeceksin. Ya da bu gece.'],
      [N, 'Telefonda Barış’ın son mesajı, grupta. İki gün önce. Bir tencere pilav, başında kimse yok. Ve grubun altındaki “Çevrimiçi” yazısı. Barış şu anda çevrimiçi. Saat 21:40.'],
      [N, 'Ekin’den bir mesaj, akşam: “Babam yarın taburcu. Dekanlığa birlikte gideceğiz. Gülay Hoca ‘Gelin’ dedi. Profesör’ü sula. Ve dikkat et. Bu gece bir şey olacak, hissediyorum.”'],
      [N, 'Ekin’e bu odaya ocakta dönmesini söylemiştin. “Söz vermem ama denerim.” Masada Ekin’in anahtarı duruyor. 214. Yeni etiket.', 'ekin_kal'],
      [N, 'Masanın köşesine bir kâğıt koyuyorsun. Bir liste yapıyorsun, Ekin’in fırındaki duvar listesi gibi. “Kim yazdı?” “Kim paylaştı?” “Kim biliyordu?” Üç soru. İlk ikisinin cevabı farklı kişiler. Üçüncünün cevabı herkes.'],
      [N, 'Annen arıyor, saat on. Açıyorsun bu sefer. “Bir şey olacak, değil mi?” diyor annen. Nasıl biliyor? “Sesin” diyor. “Sınavdan önceki gece de böyleydi sesin. Ilgaz’ın annesi de diyor ki Ilgaz da böyleymiş. İkiniz de aynı sınava mı giriyorsunuz?” Bir anlamda, diyorsun. Annen gülüyor. “Yemek ye.”'],
      [N, 'Barış hâlâ çevrimiçi. Bir şey yazıyor. “Yazıyor...” beliriyor, kayboluyor. Kime yazıyor? Ne yazıyor? Ne yapacaksın?']],
      ipucu: 'Barış şu anda uyanık. Ona ulaşmak, hesaba ulaşmak ya da gece üçü beklemek; mutfakta seni nasıl bir Barış’ın bekleyeceğini belirler.',
      choices: [
        { t: 'Barış’ı ara. Doğrudan. “Konuşalım. Bu gece. Sadece ikimiz.”', to: 'i2b', set: 'baris_ara9', guven: { baris: +1 } },
        { t: 'Fısıltı Kutusu’na yaz: “Son gönderiyi atma. Gelip seni bulacağım.”', to: 'i2b', set: 'fisilti_yaz9' },
        { t: 'Hiçbir şey yapma. Telefonu ters çevir. Gece üçü bekle.', to: 'i2b', set: 'bekle9' }] },

    i2b: { set: 'oda', mood: 'gece', on: [], next: 'i3', lines: [
      [N, 'Barış açmıyor. Bir kez çalıyor, reddediliyor. Bir mesaj geliyor hemen: “Biliyorum ne konuşacağımızı. Gece üçte. Mutfak. Sen gel. Sadece sen. Lütfen.”', 'baris_ara9'],
      [N, 'Mesaj gidiyor. Görülüyor. Hemen. Cevap: “Gel. Biliyorsun nerede olduğumu. Gece üçte. Hep oradayım.” Sonra: “Son gönderiyi atmak istemiyorum. Ama atacağım. Beni durdurmazsan.”', 'fisilti_yaz9'],
      [N, 'Telefonu ters çeviriyorsun. Odada sadece masa lambası. Saat ilerliyor. On bir. Gece yarısı. Bir. Profesör pervazda. Barış hâlâ çevrimiçi; ekranın arkasından bile bunu hissediyorsun.', 'bekle9'],
      [N, 'Saat 01:10. Telefonun titriyor. Ekin. Sesli arama. Açıyorsun. Arkada bir hastane koridorunun uğultusu. Bir monitör, uzaktan. Ekin fısıldıyor.'],
      ['ekin', 'Uyumadığını biliyordum. Babam uyuyor. Ben koridordayım. Bir makineden çay aldım. Berbat. Fırının çayını özledim. Remzi Usta’nın çayını. Usta bugün geldi, biliyor musun? Babama bir tepsi simit getirdi. Hemşireler yedi.'],
      [N, 'Ekin’in sesinde bir şey var. İki hafta önceki sesi değil. Daha yorgun ama daha hafif. Bir yükü bir yere bırakmış birinin sesi.'],
      ['ekin', 'Babam bugün bana sordu. “Fırında ne yapıyordun?” Ben de anlattım. Hamur. Gece üç. Usta’nın radyosu. Babam dinledi. Sonra dedi ki, “Ben de gençken bir fırında çalıştım. Askerden önce. Annene söyleme, utanırdım.” Bilmiyordum. Hiç bilmiyordum.'],
      [N, 'Telefonun öbür ucunda Ekin gülüyor. Sessizce, bir hastane koridorunda gülünür gibi.'],
      ['ekin', 'Bir de sana bir şey söyleyeceğim. Bu gece bir şey olacak, biliyorum. Fısıltı. Sen bir şey yapacaksın. Yüzünden okuyorum, telefonda bile. Bir şey diyeceğim: kimseyi kırma. Kırılan birini kırma. Ben bir hafta kırılmış biri olarak bir fırında uyudum. Herkes bir yerde kırık.'],
      [N, 'Pervazda Profesör. Ekin’in sesi odada, telefonun hoparlöründen. İlk geceki gibi. Annenle konuşurken Ekin’in dinlediği gibi, şimdi sen Ekin’i dinliyorsun.'],
      ['ekin', 'Profesör’ü sula. Ve uyuma. Biliyorum uyumayacaksın. O yüzden uyuma. Ama sabah dekanlığa gel. Babam seni görmek istiyor. “İki yüz on dört nerede?” diyor. Sana bir isim koydu. Oda numarası.'],
      [N, 'Ekin kapatmadan önce bir süre susuyor. Hattın öbür ucunda bir monitörün ötüşü. Bir hemşirenin ayak sesleri. Sonra Ekin “İyi geceler” diyor. Bunu iki haftadır ilk kez duyuyorsun. Kapanıyor.'],
      [N, 'Telefonu masaya koyuyorsun. Saat 01:22. Bir buçuk saat. Profesör’e bir bardak su. Fazla değil. Kaktüsün gölgesi masada. Montunu giyiyorsun.']] },

    i3: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Saat 02:30. C Blok’un girişi. Danışmanın ışığı yanıyor. Gece nöbeti Nurten Abla’da bu gece. Kendi istemiş. Takvimde bugünün kutusuna kırmızı kalemle bir yuvarlak çizilmiş.'],
      [N, 'Nurten Abla bulmacasının başında. Bulmacanın neredeyse tamamı dolu. Sadece bir kutu boş. Altı harf. Gizli olan, saklanan. İlk harfi M. Kalemi o kutunun üstünde.'],
      [N, 'Seni görünce kalemi bırakıyor. Hiçbir şey sormuyor. Gözlüğünün üstünden bakıyor. Sonra camı açıyor.'],
      ['nurten', 'Kapı on ikide kapanır. Biliyorsun. Saat iki buçuk. Biliyorsun. Bir yere gidiyorsun. Biliyorum.'],
      [N, 'Ona teşekkür etmiştin. Ekin’i sen kurtardın demiştin. “Ben bir anahtar verdim” demişti. Bu gece masasının üstünde bir anahtarlık var. Bir sürü anahtar.', 'nurten_tesekkur'],
      [N, 'Ona kızmıştın. “Her şeyi bildin ve hiçbir şey demedin.” Nurten Abla bu gece de bir şey demiyor. Ama camı açtı.', 'nurten_kizgin'],
      [N, 'Ona “Bu ikimizin arasında kalsın” demiştin. Bizim kutumuz. Daha küçük ama sağlam. Nurten Abla sana gülümsüyor, sadece gözleriyle.', 'nurten_sir'],
      ['nurten', 'D Blok’un mutfağı. Gece üç. Pilav kokusu. On iki yıldır o koku her gece gelir. Bu yıl daha erken. Bu yıl daha yanık. Bir çocuk her gece o mutfakta bir şey yakıyor.'],
      [N, 'Danışmanın küçük radyosu açık. Doksan sekiz nokta dört. Cızırtı. Bu gece de yayın yok. Nurten Abla radyoyu kapatmıyor. Cızırtıyı dinliyor. “Sessizlik de bir program” diyor. “Bazen en iyisi.”'],
      [N, 'Nurten Abla her şeyi biliyor. Bunu artık şaşırmadan düşünüyorsun. Camın arkasında oturan biri bir kampüsün bütün gecelerini bilir.'],
      ['nurten', 'Ben bir şey bilmiyorum. Bilmek istemiyorum. Ama o mutfağa gideceksen, bu kapıdan git. Yangın merdiveninden değil. Bu kapıdan. Gidenin nereden gittiğini bilmek isterim. Bir dahaki sefere de.'],
      [N, 'Turnikenin yanındaki küçük kapının kilidine anahtarı sokuyor. Çevirmiyor. Anahtar kilitte, sana bakıyor. Bulmacanın boş kutusu. Ne yapacaksın?']],
      ipucu: 'Nurten Abla sana bir kapı açmak üzere. Nasıl çıktığın, bundan sonra bu yurtta kimin seni nasıl bekleyeceğini belirler.',
      choices: [
        { t: '“Kapıyı aralık bırak. Döneceğim. Bu kapıdan.”', to: 'i4', set: 'kapi_aralik', guven: { nurten: +1 } },
        { t: '“Teşekkürler ama sizi zor durumda bırakmayayım.” Yangın merdivenine yürü.', to: 'i4', set: 'yangin_merdiveni', guven: { nurten: -1 } },
        { t: 'Camın önüne eğil, her şeyi anlat: Barış’ı, son gönderiyi, gece üçü.', to: 'i4', set: 'nurten_anlat', guven: { nurten: +1 } }] },

    i4: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Nurten Abla anahtarı çeviriyor. Kapı aralanıyor. Soğuk hava. “Aralık kalacak” diyor. “Ben de burada olacağım.” Bulmacaya dönüyor. Kapıdan çıkarken arkandan kalem sesi geliyor. Boş kutuya bir şey yazıyor.', 'kapi_aralik'],
      [N, 'Yangın merdivenine yürüyorsun. Nurten Abla anahtarı kilitte bırakıyor, çevirmiyor. Arkandan hiçbir şey söylemiyor. Merdivenin bozuk kapısı. Alarm çalmıyor. Ama bu sefer bunun bir hediye olmadığını biliyorsun; birinin hiç tamir ettirmediği bir şey.', 'yangin_merdiveni'],
      [N, 'Anlatıyorsun. Nurten Abla bir kere bile sözünü kesmiyor. Bitince bulmacasının boş kutusuna bakıyor. “Mahrem” diyor. “Altı harf. Sığmıyordu. Şimdi sığdı galiba.” Anahtarı çeviriyor. “Git. Çocuğa sert olma. Gece üçte pilav yapan bir çocuk zaten kendine yeterince sert.”', 'nurten_anlat'],
      [N, 'D Blok. Zemin kat. Koridorun sonu, sol. Ortak mutfak. Kapının camından ışık sızıyor. Floresan, titrek. Bir de koku. Pilav. Tereyağı. Biraz yanık.'],
      [N, 'Koridorun başında iki gölge. Ilgaz ve Sarp. Duvara yaslanmışlar. Kapıda bekleyeceklerdi. Bekliyorlar. Ilgaz sana başıyla mutfağı gösteriyor. Sarp telefonunun saatini gösteriyor: 02:51.'],
      [N, 'Ilgaz fısıldıyor: “Bir ay önce bu koridordan gece üçte geçerken ben de pilav kokusunu duydum. Kapıyı açıp ‘Bana da yap’ deseydim belki hiçbiri olmazdı.” Sarp onun omzuna elini koyuyor. “Ya da olurdu” diyor. “Sen de pilav yerdin.”'],
      [N, 'Kapıyı itiyorsun. Mutfak küçük. İki ocak, bir tezgâh, bir buzdolabı, buzdolabının kapağında isimli yoğurt kapları. Bir masa. Masanın başında, sırtı kapıya dönük, sarı kapüşonlu biri.'],
      [N, 'Ocakta bir tencere. Kapağın kenarından buhar. Barış tencereye bakmıyor. Önünde masada telefonu, sarı kılıflı, köşesi kırık. Ekran açık. Parmakları ekranın üstünde, dokunmuyor.'],
      [N, 'Kapının sesini duyunca dönmüyor. Sadece omuzları kalkıyor, iniyor. Derin bir nefes.'],
      ['baris', 'Geldin. Biliyordum geleceğini. Pilav on dakikaya hazır. Nohutsuz. Ilgaz kapıda değil mi? Sarp da. Ayak seslerini tanırım. Bir yıl aynı odada kalınca insan bir insanın ayak sesini tanır.'],
      [N, 'Buzdolabının kapağındaki yoğurt kaplarının birinin üstünde “Barış — dokunma, ciddiyim” yazıyor. Ilgaz’ın kutusunun yanındaki “Açma. Ciddiyim.” Aynı oda, aynı kelime.'],
      [N, 'Mutfağın penceresi buğulu. Birisi, belki Barış, belki aylar önce, buğunun üstüne parmağıyla bir şey yazmış, kurumuş, iz kalmış: “03:17.” Her gece buğulanınca yeniden beliriyor.'],
      [N, 'Telefonun ekranında bir taslak. Uzun bir metin. Yukarı doğru akıyor; Barış parmağıyla kaydırmış, bırakmış. Başlığı görüyorsun: “Son Fısıltı.”'],
      [N, 'Ilgaz’ın kutusunun yanındaki sarı terlik. Barış’ın ayaklarında şimdi. Aynı terlik.'],
      [N, 'Masanın üstünde bir defter. Barış’ın. Spiralli, kenarları yağlı. Açık sayfada pilav tarifleri. Tereyağı, şehriye, pirinç, su. Sayfanın kenarında küçük bir liste: “Annem: pazar. Ilgaz: nohut sevmez. Su: soğanlı ister. 214: bilmiyorum, sormalıyım.”'],
      [N, 'Sormalıyım. Barış bir ay boyunca altı bin kişinin sırrını bildi. Senin pilavı nasıl sevdiğini bilmiyordu. Sormayı planlıyormuş.'],
      [N, 'Saat 02:54. Yirmi üç dakika. Masanın üstündeki telefon. Ocağın üstündeki tencere. Sırtı sana dönük bir arkadaş. Kapıda iki gölge. Bir isim söyleme zamanı. Kime söyleyeceksin?']],
      ipucu: 'Bu mutfakta bir isim söyleyeceksin. Doğru ismi doğru delillerle söylersen bir kapı kendiliğinden açılır. Yanlış isim de bir kapı açar; ama başka bir yüzü kırarak.',
      choices: [
        { t: '“Barış. Fısıltı Kutusu sensin.”', to: 'i5', set: 'suc_baris' },
        { t: 'Kapıya dön: “Ilgaz. Barış senin laptopunu kullanıyordu. Ama şifreyi sen biliyordun.”', to: 'i5y', set: 'suc_ilgaz', guven: { ilgaz: -2 } },
        { t: 'Kapıya dön: “Sarp. Herkesin sırrını öğrenci işlerinden bilen sendin.”', to: 'i5y', set: 'suc_sarp', guven: { sarp: -2 } }] },

    i5: { set: 'apartman', route: [['delil_sari_kilif', 'i5k'], ['delil_herkez', 'i5k'], ['', 'i5z']] },

    i5k: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Barış dönmüyor. “Neden?” diyor. Sesi sakin. “Neden ben?” Telefonunu çıkarıyorsun. Masanın üstüne, onunkinin yanına koyuyorsun.'],
      [N, 'Kulübün aynası. Büyütülmüş. Sarı bir kılıf, köşesi kırık. Okul otobüsü sarısı. Barış’ın masanın üstündeki telefonunun kılıfı. Köşesi kırık. Aynı kırık.', 'delil_sari_kilif'],
      [N, 'On dokuz gönderi. On dokuz “herkez.” Yanında grubun ekran görüntüsü: “Annem herkezi takip ediyor.” Su’nun cevabı: “Herkesi.”', 'delil_herkez'],
      [N, '03:17:21. Düzenlendi. Elle atılan gönderiler. Gece üçte bir mutfakta, bir tencerenin başında uyanık bir el.', 'delil_saat_317'],
      [N, 'Telefonunun yanında Barış’ın telefonu. İkisi yan yana. Seninkinde bir yansıma, onunkinde bir gerçek. Aynı sarı, aynı kırık köşe. Masanın üstünde bir kanıt ve sahibi.'],
      [N, 'Barış ekrana bakıyor. Uzun. Sonra bir şey kırılıyor. Omuzlarından başlıyor, kollarından aşağı iniyor. Elleri masanın üstünde düşüyor.'],
      ['baris', 'Aynanın içinde. Kulüpte. Ben bunu görmedim. Sen gördün. Tabii sen gördün. Sen her şeyi görüyorsun. Bu yüzden...'],
      [N, 'Sesi çatlıyor. Beresi yok. Saçları kısa. Kendi kesmiş olmalı; Ekin gibi. Bu kampüste herkes kendi saçını kesiyor.'],
      ['baris', 'Evet. Benim. Fısıltı benim. Oryantasyonun gecesi açtım. Ilgaz’ın laptopunda. Şaka. Bir patates itirafı geldi; güldüm, paylaştım. Sonra bir tane daha. Sonra yüz takipçi. Sonra bin. Sonra herkes benimle konuşuyordu. Benimle. Barış’la değil. Ama benimle.'],
      [N, 'Masanın üstündeki defterin sayfasında pilav tarifleri. Sayfanın kenarında bir liste: “214: bilmiyorum, sormalıyım.” Barış bunu sana göstermiyor. Sen görüyorsun.'],
      [N, 'Ocaktaki tencerenin kapağı titriyor. Pilavın altı yanıyor. Barış kalkıp ocağı kısıyor. Elleri titriyor. Kapağı kaldırıyor, bakıyor, kapatıyor. Oturuyor.'],
      [N, 'Kapıda Ilgaz. İçeri girmiyor. Eşikte. Yüzü düz. En kızgın hâli. Ama gözleri dolu. Arkasında Sarp, eli Ilgaz’ın omzunda.'],
      [N, 'Barış masanın üstündeki telefonuna bakıyor. “Son Fısıltı.” 03:02. Ne yapacaksın?']],
      ipucu: 'Barış çöktü. Ona nasıl davrandığın, bu itirafın bir af mı, bir hesaplaşma mı olacağını belirler.',
      choices: [
        { t: 'Karşısına otur. Tencereyi aranıza koy: “Anlat. Baştan. Hepsini.”', to: 'i6', set: 'baris_otur', guven: { baris: +1 } },
        { t: '“Ilgaz’ın kutusu. Gülay Hoca’nın arabası. Haydar Bey’in hastanesi. Bunların hepsi şaka mıydı?”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1, ilgaz: +1 } },
        { t: 'Telefonunu al. “Son Fısıltı”yı kendin oku. Sesli değil. Sessizce.', to: 'i6', set: 'baris_telefon' }] },

    i5z: { set: 'apartman', mood: 'gece', on: ['baris'], lines: [
      [N, 'Barış dönmüyor. Bir süre hiçbir şey söylemiyor. Sonra gülüyor. Eskisi gibi değil. Kuru.'],
      ['baris', 'Ben mi? Neden ben? Gece üçte pilav yaptığım için mi? Sarı terliğim var diye mi? Kampüste yüz kişinin sarı terliği var. Bin kişi gece üçte uyanık. Kanıtın ne?'],
      [N, 'Kanıtın ne. Telefonuna bakıyorsun. Topladıkların. Bir fırın fişi, bir defter, bir dilekçe. Bir ekran görüntüsü, “herkes” S’yle. Ama Barış’a dair elinde bir şey yok. Bir his, bir terlik, bir pilav kokusu.'],
      [N, 'Kapıda Ilgaz. İçeri bir adım atıyor. “Barış” diyor. Sadece bu. Barış ona dönmüyor.'],
      [N, 'Masanın üstünde Barış’ın defteri. Pilav tarifleri. Kenarında bir liste. Annem, Ilgaz, Su. Ve “214: bilmiyorum, sormalıyım.” Bir yanda bir liste, bir yanda altı bin takipçi.'],
      ['baris', 'Gidin. Hepiniz. Ben pilav yapıyorum. Yalnız. Her gece olduğu gibi. Gidin.'],
      [N, 'Sesi yükseliyor. Sarı kılıflı telefonu masadan alıp göğsüne bastırıyor. Kantindeki gibi. “Benim annem var içinde.”'],
      [N, 'Saat 03:16. Barış’ın telefonu elinde. Ekranı göğsüne dönük. Sarp kapıda saatine bakıyor. Ilgaz kapıda Barış’a bakıyor.'],
      [N, '03:17. Barış’ın elindeki telefon titriyor. Bir alarm. Kısa, iki kez. Barış irkiliyor. Telefonu bırakıyor. Masaya düşüyor. Ekranı yukarı.'],
      [N, 'Ekranda bir alarm: “03:17 — Fısıltı.” Ve altında açık bir uygulama. Siyah profil fotoğrafı. Altı bin takipçi. Bir taslak: “Son Fısıltı.”'],
      [N, 'Barış ekrana bakıyor. Sonra sana. Sonra kapıdaki Ilgaz’a. Bir kanıta gerek kalmadı. Kendi alarmı kendisini söyledi.'],
      ['baris', 'Her gece kurdum bunu. Bir ay. Her gece 03:17. Bir kere bile ertelemedim. Kapatmayı da unuttum bu gece.'],
      [N, 'Ve yığılıyor. Sandalyeye. Ocaktaki pilav yanıyor. Kimse kalkmıyor. Ne yapacaksın?']],
      ipucu: 'Barış kendini ele verdi. Elinde kanıt yoktu ama artık bir itiraf var. Bu itirafa ne yaptığın, onun bundan sonra ne yapacağını belirler.',
      choices: [
        { t: 'Ocağı kapat. Tencereyi masaya koy. Karşısına otur: “Anlat.”', to: 'i6', set: 'baris_otur', guven: { baris: +1 } },
        { t: '“Bir ay. Bir ay boyunca herkesi. Ve hiç ertelemedin.”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1 } },
        { t: 'Telefonu masadan al. Taslağı oku.', to: 'i6', set: 'baris_telefon' }] },

    i5y: { set: 'apartman', mood: 'gece', on: ['ilgaz', 'sarp', 'baris'], lines: [
      [N, 'Kapıda Ilgaz donuyor. Yüzü bir an hiçbir şey değil. Sonra bir şey. Sekizinci sınıftaki kanayan diz gibi bir şey. Sesi düz değil bu sefer. Kırık.', 'suc_ilgaz'],
      ['ilgaz', 'Ben mi? Sekiz yıllık kutumun fotoğrafını ben mi çektim? Kendi yatağımın altından? Kendi sırrımı altı bin kişiye ben mi verdim? Sen... sen bunu düşünebildin mi?', 'suc_ilgaz'],
      [N, 'Sarp kapıda bir adım geri atıyor. Yüzündeki şey bir tokat gibi. “Öğrenci işleri” diyor. “Evet. Ekin’in kaydını bildim. Ve sakladım. İki hafta. Sana gösterdim. Kimseye değil. Sana.” Sesi radyo sesi değil. Hiç olmadığı kadar küçük.', 'suc_sarp'],
      [N, 'Mutfaktaki sessizlik. Ocaktaki tencerenin kapağı titriyor. Barış masanın başında, sırtı hâlâ dönük. Omuzları kıpırdıyor. Gülüyor mu, ağlıyor mu?'],
      [N, 'Sonra Barış dönüyor. Yüzü ıslak. Ağlıyor.'],
      ['baris', 'Yapma. Yapma bunu. Onlar değil. Ben. Benim. Ben yaptım. Fısıltı benim. Bunu benim yerime başkası taşımasın. Bir ay boyunca herkesin yükünü başkasının sırtına koydum, bir tanesini de kendi sırtıma koyayım.'],
      [N, 'Telefonunu masadan alıp sana uzatıyor. Ekranda siyah bir profil fotoğrafı. Altı bin takipçi. Bir taslak: “Son Fısıltı.”'],
      [N, 'Ilgaz kapıda. Barış’a bakıyor. Sonra sana. İki bakış arasında bir şey kırılıyor, bir şey yerine oturuyor. Sana bakarken gözlerinde hâlâ o kanayan diz var.'],
      [N, 'Sarp kapının pervazına yaslanıyor. Gözlerini kapatıyor. “Tamam” diyor kendi kendine. “Tamam.”'],
      [N, 'Ocaktaki pilav yanmaya başlıyor. Kimse kalkmıyor. Sonra Ilgaz kalkıyor. Ocağı kısıyor. Kapağı kaldırıyor. Bakıyor. Kapatıyor. Hiçbir şey demeden. Kimseye bakmadan. Barış ona bakıyor.'],
      [N, 'Barış’ın telefonu senin elinde. Ilgaz’ın ve Sarp’ın gözleri sende. Yanlış ismi söyledin ve doğru kişi kendini söyledi. Ne yapacaksın?']],
      ipucu: 'Yanlış bir isim söyledin. Şimdi önce kimden özür dileyeceğin, ya da hiç dilemeyeceğin, bu gecenin geri kalanını belirler.',
      choices: [
        { t: 'Telefonu masaya bırak. Kapıya dön: “Özür dilerim. Çok özür dilerim.”', to: 'i6', set: 'baris_otur', guven: { ilgaz: +1, sarp: +1 } },
        { t: 'Barış’a dön: “Neden? Bir ay boyunca neden?”', to: 'i6', set: 'baris_sikistir', guven: { baris: -1 } },
        { t: 'Hiçbir şey deme. Taslağı oku.', to: 'i6', set: 'baris_telefon' }] },

    i6: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], lines: [
      [N, 'Oturuyorsun. Barış anlatıyor. Oryantasyonun gecesi. Ilgaz’ın laptopu. Patates. Takipçiler. İlk kez biri ona sırrını yazdığında hissettiği şey. “Güvenilmek” diyor. “Bir hesap olarak güvenilmek. Barış olarak kimse bana bir şey söylemezdi. Ben komik olandım.” Ilgaz kapıda dinliyor. Sarp da.', 'baris_otur'],
      [N, 'Barış başını kaldırıyor. “Şaka değildi” diyor. “Hiçbiri. İlk gün şakaydı. Sonra şaka değildi ama ben şakaymış gibi yaptım. Gülay Hoca’nın fotoğrafını biri yolladı, paylaştım. Paylaştıktan sonra midem bulandı. Ertesi gece başka bir şey paylaştım. Mide bulantısı geçsin diye.” Sesi kırık. “Geçmedi.”', 'baris_sikistir'],
      [N, 'Taslağı okuyorsun. “Son Fısıltı.” Uzun bir liste. Herkes. Gülay Hoca’nın oğlunun adı. Cengiz Bey’in maaşı. Nurten Abla’nın kardeşinin adresi. Su’nun Esenyurt’u. Senin annenin bölümünü seçtiği. Ve en sonda, kalın harflerle: “Ve bunların hepsini yazan: Barış. İktisat 1. D Blok 108. Pilavustası. Herkezden özür dilerim.”', 'baris_telefon'],
      ['baris', 'Ekin’i ben yazmadım. Yemin ederim. Bir mesaj geldi. anonim_1903. Ben paylaştım. Ekran görüntüsünü sana yolladım. Babasının pansiyonunu da o hesap yolladı. Senin fırın fotoğrafını da. Üçünde de aynı cümle vardı: “Gerçekten çok kritik.”'],
      [N, 'Ilgaz’ın yüzü değişiyor. Sarp kapıdan içeri bir adım atıyor. İkisi de aynı kelimeyi düşünüyor; sen de. Kimse söylemiyor.'],
      ['baris', 'Son gönderide onun adını da yazacaktım. Kim olduğunu buldum. Bir hafta önce. Zor değildi. Ama yazmadım. Taslakta yok. Çünkü... çünkü o da benim gibi. Korkan biri. Ben de korkuyordum. Hesap kapanırsa ben yine sadece Barış olacaktım.'],
      [N, 'Barış bunu söylerken sana bakmıyor. Ama Ilgaz’a bakıyor. Sonra Sarp’a. Üçünün de yüzünde aynı şey var: bir isim. Pembe bir kılıf, bir önlük, bir sabah rutini.'],
      [N, 'Ilgaz nihayet mutfağa giriyor. Masanın yanına geliyor. Barış’a bakıyor. Uzun. Sonra tencerenin kapağını kaldırıyor. Pilavın altı kömür. Üstü güzel. Ilgaz bir kaşık alıyor. “Yanık” diyor. Barış ağlıyor.'],
      [N, 'Sarp masanın öbür ucuna oturuyor. “Benim de dördüncü İstatistik’im” diyor Barış’a. “Herkes bildi. Ve biliyor musun? Babam da iki kere kalmış. O gönderi olmasa bunu hiç öğrenmezdim.” Barış ona bakıyor, şaşkın. “Bu seni affettiğim anlamına gelmiyor” diyor Sarp. “Ama bir şey ifade ediyor.”'],
      [N, 'Saat 03:12. Telefon masada. Taslak hazır. “Paylaş” düğmesi. Barış telefona bakıyor, sonra sana. Telefonu sana doğru itiyor.'],
      [N, 'Barış telefonunun ekranını kaydırıyor. Takipçi listesi. Altı bin isim. İçinde Gülay Hoca’nın asistanı. Cengiz Bey’in yeğeni. Nurten Abla’nın kendi hesabı, profil fotoğrafı bir bulmaca. Su. Ilgaz değil. Ilgaz hiç takip etmemişti.'],
      ['baris', 'Nurten Abla bile takip ediyor. Her gece görüyor. Bir kere bile beğenmedi. Bir kere bile yorum yapmadı. Ama her gece görüyor. Bunu bilmek beni korkutuyordu. Bir kişi her gece seni görüyor ve hiçbir şey demiyor.'],
      ['baris', 'Ne yapayım? Sen söyle. Bir aydır herkesin ne yapacağına ben karar verdim. Bu gece sen karar ver. Hesabı silebilirim. Son gönderiyi değiştirip sadece kendimi yazabilirim. Ya da şifreyi sana veririm, sen ne istiyorsan yaparsın.'],
      [N, 'Ocaktaki pilavın kokusu. Floresanın titreşimi. Saat 03:13. Ne yapacaksın?']],
      ipucu: 'Altı bin kişinin dinlediği bir hesap elinde. Onu yok etmek, son bir dürüstlük için kullanmak ya da ona sahip çıkmak; bu kampüsün bundan sonraki gecelerini değiştirir.',
      choices: [
        { t: '“Sil. Hepsini. Son gönderi olmasın. Hiçbir şey olmasın.”', to: 'i6b', set: 'hesap_sil', guven: { ilgaz: +1 } },
        { t: '“Taslağı sil. Tek bir gönderi yaz: kendi adını. Özrünü. Başka kimsenin sırrı yok.”', to: 'i6b', set: 'itiraf_gonderi', guven: { baris: +1, sarp: +1 } },
        { t: '“Şifreyi ver. Hesap bende kalsın. Ne yapacağıma sonra karar vereceğim.”', to: 'i6b', set: 'sifre_aldi', guven: { baris: +1 } }] },

    i6b: { set: 'apartman', mood: 'gece', on: ['baris', 'ilgaz', 'sarp'], next: 'i7', lines: [
      [N, 'Barış telefonu alıyor. Ayarlar. Hesabı sil. Bir uyarı: “Emin misiniz? Bu işlem geri alınamaz.” Barış sana bakıyor. Başını sallıyorsun. Basıyor. Ekran bir an dönüyor. Sonra bir yazı: “Hesabınız silindi.” Barış telefonu masaya koyuyor. “Altı bin kişi” diyor. “Hepsi gitti.” Sonra gülüyor. “Hafifledim. Ciddiyim.”', 'hesap_sil'],
      [N, 'Barış taslağı siliyor. Satır satır. Sonra boş bir sayfa. Yazıyor. Uzun sürüyor. Sonra sana gösteriyor: “Fısıltı Kutusu’nu ben açtım. Barış. İktisat 1. Bir ay boyunca sizin sırlarınızla kendimi önemli hissettim. Özür dilerim. Bu son gönderi. Hesap yarın kapanacak. Herkesten özür dilerim.” Herkesten. S’yle. 03:17’de basıyor.', 'itiraf_gonderi'],
      [N, 'Barış bir kâğıda şifreyi yazıyor. Peçete. Sarp’ın 03:17 yazdığı peçetenin arkası. Sana uzatıyor. “Hesap senin” diyor. “Altı bin kişi. Ne istersen. Ben bir daha açmayacağım. Söz. Barış sözü.” Bir an duruyor. “Barış sözü artık bir şey ifade ediyorsa.”', 'sifre_aldi'],
      [N, 'Saat 03:17. Mutfağın penceresinden D Blok’un karşısındaki C Blok görünüyor. Pencerelerin yarısında ışık. Birkaç yüz telefon, birkaç yüz yatakta, aynı anda yanıyor. Bir aydır her gece olduğu gibi.'],
      [N, 'Barış pencereye bakıyor. “Hepsi bekliyor” diyor. “Her gece. Bir ay. Ben bunu yaptım. Bir kampüsü gece üçte uyandırdım.” Sesi gururlu değil. Sesi bir şeyi ilk kez gören birinin sesi.'],
      [N, 'Ilgaz tencereyi ocaktan indiriyor. Yanık kısmı kazıyor, kazıdığını bir tabağa koyuyor. İyi kısmı dört tabağa bölüyor. Kimse aç değil. Herkes yiyor. Gece üçte, bir ortak mutfakta, yanık bir pilav.'],
      [N, 'Sarp telefonunu çıkarıyor. Radyo Kuzey’in sayfasını açıyor. Bir şey yazıyor. Sana gösteriyor: “Yarın gece Gece Yarısı Dersi canlı. Konuk yok. İstek yok. Sadece bir şarkı. Neden diye sormayın.”'],
      [N, 'Barış tabağındaki pilava bakıyor. Bir kaşık alıyor. Çiğniyor. “İlk kez biri benim pilavımı benimle yiyor” diyor. “Hep yalnız yedim. Gece üçte. Telefonla.”'],
      [N, 'Ilgaz kaşığını bırakıyor. Barış’a bakıyor. Uzun. “Kutunun fotoğrafını çektiğin gece” diyor, “ben uyanıktım. Gördüm seni. Yatağın altına eğildiğini. Bir şey aradığını sandım. Şarj aleti.” Duruyor. “Bir şey demedim. Ben de bir şey demedim.”'],
      [N, 'Barış’ın yüzü buruşuyor. Ilgaz elini uzatıp Barış’ın kısa kesilmiş saçlarının üstüne koyuyor. Bir saniye. Çekiyor. “Saçını kendin mi kestin?” “Evet.” “Kötü olmuş.” “Biliyorum.”'],
      [N, 'Mutfağın kapısından koridorun ışığı sızıyor. Koridorun sonunda bir kapı açılıyor; biri lavaboya gidiyor, mutfağa bakıyor, dört kişiyi bir tencerenin başında görüyor, hiçbir şey sormadan geçiyor. Gece üçte bu kampüste herkes bir şey görüyor ve geçiyor.']] },

    i7: { set: 'bahce', mood: 'safak', on: ['ilgaz?!sabah_sarp', 'sarp?!sabah_ilgaz'], lines: [
      [N, 'Şafak. Kampüsün büyük çimi. Çiy. Grubun ağacı. Mutfaktan çıktınız; kimse yurda dönmedi. Barış ağacın dibinde, sırtını gövdeye yaslamış, uyuyakalmış. Elinde pilav kaşığı.'],
      [N, 'Kampüsün kuşları uyanıyor. Bir karga ağacın üst dalına konuyor, Barış’a bakıyor, başını yana eğiyor. Gözlüklü gibi bakıyor. Ekin’in Profesör’ü olabilirdi.'],
      [N, 'Ilgaz’ın montunun cebinden kâğıdın köşesi yine görünüyor. Bütün gece orada kalmış. Mutfakta, tencerenin başında, Barış ağlarken. Hiç çıkarmamış. Hiç unutmamış.'],
      [N, 'Ilgaz ve Sarp çimenin üstünde. Aralarında bir metre. Termos boş. İkisi de sana bakıyor. Uzun bir gecenin sonunda iki yüz, gün doğumunun ilk ışığında.'],
      [N, 'Kapıyı aralık bırakmıştı Nurten Abla. Döneceğim demiştin. Ama henüz dönmedin. Danışmanın ışığı uzaktan görünüyor; hâlâ yanıyor.', 'kapi_aralik'],
      [N, 'Mutfakta Ilgaz’ı suçlamıştın. Ilgaz o geceden beri sana bakarken bir şeyi hatırlıyor. Bugün aranızdaki bir metre, bir metreden fazla.', 'suc_ilgaz'],
      [N, 'Mutfakta Sarp’ı suçlamıştın. Sarp bu sabah sana gülümsüyor. Ama gülümsemesinin altında bir şey kırık.', 'suc_sarp'],
      [N, 'Ilgaz kendi kaşığıyla çimeni karıştırıyor. Çiy kaşığın içinde birikiyor. Sarp kitabını kucağına almış ama açmıyor. Üçü de yorgun. Üçü de uyanık. Gece üçün çocukları.'],
      ['ilgaz', 'Bir ay. Bir ay boyunca bu kampüs kendini yedi. Şimdi bitti. Galiba. Bir şey bitince insan ne yapar? Ben bilmiyorum. Sekiz yıldır hiçbir şeyi bitirmedim.'],
      ['sarp', 'Ben bilirim. Bir program bitince ışığı kapatırsın. Mikrofonu indirirsin. Sonra çıkarsın, dışarıda gün doğmuştur, kimse bilmez az önce ne konuştuğunu. Bir de... çay içersin. Biriyle.'],
      [N, 'İkisi de bunu sana söylüyor. Ama birbirine bakmıyorlar. Güneş ağacın arkasından çıkıyor. Barış uykusunda bir şey mırıldanıyor. Pilav.'],
      [N, 'Bugün cuma. Saat 10:00. Dekanlık. Ekin, babası, Gülay Hoca. Ve anonim_1903, bir yerlerde. Dört saat. Bu dört saati kimin yanında geçireceksin?']],
      ipucu: 'Gece bitti, sabah başladı. Bu sabahki küçük seçim büyük bir şeyi sezdiriyor.',
      choices: [
        { t: 'Ilgaz’ın yanına otur. Omzuna yaslan. “Bir şeyi bitirmek için bir çay. Seninle.”', to: 'i8', set: 'sabah_ilgaz', guven: { ilgaz: +1 } },
        { t: 'Sarp’ın yanına otur: “Program bitti. Çay?”', to: 'i8', set: 'sabah_sarp', guven: { sarp: +1 } },
        { t: 'Kalk. “Ben yalnız yürüyeceğim biraz. Dekanlıkta görüşürüz.”', to: 'i8', set: 'sabah_yalniz', guven: { ekin: +1 } }] },

    i8: { tel: { ad: 'Mesajlar', tur: 'dm' }, set: 'oda', mood: 'safak', on: [], son: true, lines: [
      [N, 'Ilgaz’ın omzuna yaslanıyorsun. Ilgaz bir süre nefes almıyor gibi. Sonra kolunu, çok yavaş, arkandan dolaştırıyor. Termosu çalkalıyor; dibinde biraz çay kalmış. Kapağına döküp sana uzatıyor. Sarp kalkıyor, ikinize bakıyor, gülümsüyor. “İyi programlar” diyor. Gidiyor.', 'sabah_ilgaz'],
      [N, 'Sarp’ın yanına oturuyorsun. Sarp termosu sallıyor, boş. Gülüyor. “Kantin yedide açılır” diyor. “Bir saat. Bir saat sadece oturalım.” Ilgaz kalkıyor. Montunun fermuarını çekiyor. “Dekanlıkta görüşürüz” diyor. Sesinde bir şey var. Gidiyor. Cebinde hâlâ bir kâğıt.', 'sabah_sarp'],
      [N, 'Kalkıyorsun. İkisi de başını sallıyor. Anlıyorlar. Kampüsün içinden yürüyorsun. Çiy ayakkabılarına geçiyor. Kimseyle olmadan, bir sabahın içinde. İki haftadır ilk kez.', 'sabah_yalniz'],
      [N, '214. Saat 07:30. Kapı aralık bırakılmıştı; Nurten Abla seni girerken gördü ve bulmacasına bir kelime yazdı. Odada Profesör. Bir bardak. Fazla değil.'],
      [N, 'Nurten Abla’nın bulmacası danışmanın camının önünde, açık. Son kutu dolu. M, A, H, R, E, M. Yanına kırmızı kalemle küçük bir tik.'],
      [N, 'Telefonunda Fısıltı Kutusu’nun sayfası. Hesap yok. “Bu hesap mevcut değil.” Altı bin kişi bu sabah uyandığında bir boşlukla karşılaşacak.', 'hesap_sil'],
      [N, 'Telefonunda Fısıltı Kutusu’nun son gönderisi. Barış’ın adı. Özrü. Altında on bin yorum. Biri: “Pilavustası mı?!” Biri: “Cesaret.” Biri: “Asla affetmeyeceğim.” Biri: “Ben de bir hesap açmayı düşünmüştüm. Açmayacağım.”', 'itiraf_gonderi'],
      [N, 'Cebinde bir peçete. Bir yüzünde 03:17. Öbür yüzünde bir şifre. Altı bin kişi. Telefonunda hesabın sayfası açık; ama sen giriş yapmadın. Henüz.', 'sifre_aldi'],
      [N, 'Ekin’e yazıyorsun sonunda: “Profesör anne oldu.” Fotoğraf. Tombul, minik yavru. Bir dakika sonra Ekin: “Ne?!” Sonra: “Adını sen koy.” Sonra: “Dekanlıkta söyle bana.” Sonra bir kalp. Ekin hiç kalp atmazdı.'],
      [N, 'Saat 07:42. Telefonun titriyor. Barış’tan. Ağacın dibinde uyanmış olmalı. Bir ekran görüntüsü yollamış. Bir mesaj kutusu. Gönderen: anonim_1903. Saat 07:38.'],
      [N, '“Barış. Son gönderide adımı yazmadığın için teşekkür ederim. Biliyorum ki biliyordun. Ama bunu senin yazmanı istemiyorum. Kimsenin yazmasını istemiyorum. Ben kendim söyleyeceğim. Bugün. Saat onda. Dekanlığın önünde. Ekin’in yüzüne. Herkesin yüzüne.”'],
      [N, 'Mesajın saati: 07:38. Moda Kahve’nin açılışından bir buçuk saat sonra. Önlüğün içinden, bir tezgâhın arkasından, bir süt potunun yanından yazılmış bir mesaj. Son günü.'],
      [N, 'Altında Barış’ın notu: “Kim olduğunu biliyorsun. Ben söylemeyeceğim. O kendisi söylesin.”'],
      [N, 'Aynanın kenarında Ekin’in sarı notu. “Kimseye söyleme.” Dilekçenin üstündeki not. “Sen de gel.” Saat 07:45. Duş, giyin, kampüsün öbür ucu. Dekanlık. İki saat on beş dakika.'],
      [N, 'Profesör’ün yavrusu pervazda, annesinin dibinde. Güneş ikisinin üstüne düşüyor. Biri büyük, biri küçük, ikisi de şapkasız.'],
      [N, 'Grupta bir mesaj, Su’dan, saat 07:40: “Bugün dekanlığa gelecek misiniz? Ekin için. Ben geleceğim. Bir şey söylemem lazım. Herkese.” Kimse cevap vermemiş. Sen de vermiyorsun. Ama gideceksin.']],
      gelecek: 'Cuma, saat on, dekanlığın önü. Ekin, babası ve bir itiraf. Ve bütün bu hikâyenin sonunda 214’te kim uyuyacak?' }
  }
};
