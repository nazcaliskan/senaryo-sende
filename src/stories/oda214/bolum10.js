import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Fısıltı Kutusu · Bölüm 10 (final): "Herkesin Önünde"
// Cuma. Fen fakültesinin dekanlık koridoru: Ekin, taburcu olmuş Haydar Bey, Gülay Hoca'nın kapısı. Su gelir ve anonim_1903'ün
// kendisi olduğunu söyler (oyuncu delil_su_firin ve delil_dm_dil ile ismi kendisi koyabilir). Komisyonda Ekin'in dilekçesi.
// Öğleden sonra Sabah Fırını'nda "Babama" zarfı ve üç metre. Akşamüstü çimlerde Ilgaz ve Sarp. Gece kantinde grup ve hesabın
// geleceği. 03:17'de 214'te son karar; altı son (sonlar.js) ölçerlere bağlı olarak açılır.
//
// Mekânlar: okul (dekanlık koridoru, komisyon odası; e_sarp'ta radyo stüdyosu), kafe (Sabah Fırını; kantin), bahce (çimler), oda (214).
// Önceki bölümlerden okunan bayraklar: babama_verdi, zarf_tut, zarf_geri, ekin_kal, su_affet9, su_soguk, su_baska, hesap_sil,
//   itiraf_gonderi, sifre_aldi, sabah_ilgaz, sabah_sarp, sabah_yalniz, suc_ilgaz, suc_sarp, moda_girdi, koy_savun, mektup_itiraf,
//   radyo_iddia, ekin_su_soyle, kapi_aralik.
// Bu bölümün bayrakları (yalnızca bu bölümün satırlarında): su_konussun / su_dur / isim_ben, su_ekine / su_savun / su_ifsa,
//   tanik_gece / tanik_defter / tanik_baba, firin_cik / firin_kal / firin_onluk, kutu_ac / radyo_git / ikisi_dost,
//   grup_hesap / grup_kapat / grup_baris, yatak_tut / yatak_birak / yatak_nurten, son_* (son kararın etiketleri).
// Sonlar yalnızca ölçerlerle açılır (bölüm içi bayraklara bağlanmaz).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'okul', bolum: 'Bölüm 10 · Herkesin Önünde', on: ['ekin', 'haydar', 'su'], lines: [
      [N, 'Cuma sabahı 09:52’de fen fakültesinin üçüncü katındasın. Uzun koridorun duvarlarında eski mezuniyet fotoğrafları, kapıların üstünde kahverengi tabelalar var; en sondaki kapıda “Dekanlık. Kayıt Komisyonu.” yazıyor.'],
      [N, 'Kapının önündeki bankta Ekin oturuyor; saçları dün geceden beri biraz daha dağınık. Bugün gri kapüşonlu yok, kolunun ucu sökük lacivert mont var ve dizlerinin üstünde mavi bir dosya duruyor.'],
      [N, 'Yanında taburcu olmuş Haydar Bey oturuyor. Ceketi ütülü, birisi, belki Saniye Hanım, belki pansiyonun sahibi ütülemiş; düğmeleri bu sefer doğru iliklenmiş, kolunda serumdan kalmış küçük bir bant var.'],
      [N, 'Haydar Bey seni görünce fazla hızlı ayağa kalkıyor ve Ekin kolunu tutup yavaşlatıyor. “İki yüz on dört” diyor Haydar Bey ve sana sarılıyor; üstünde pansiyon sabunu ve hastane kokusu var.'],
      [N, 'Haydar Bey’in ceketinin iç cebinden bandı açılmış kahverengi bir zarfın köşesi görünüyor; bir haftadır göğsünde taşıdığı zarf.', 'babama_verdi'],
      [N, 'Kahverengi zarf hâlâ senin cebinde, Ekin’in zamanı gelince sen ver dediği zarf. Ekin bir an önce senin cebine, sonra babasına bakıyor.', 'zarf_tut'],
      [N, 'Kahverengi zarf Ekin’in montunun cebinde ve Ekin elini o cebin üstünde tutuyor, hiç çekmiyor.', 'zarf_geri'],
      [N, 'Ekin ocakta bu odaya dönmeyi deneyeceğini söylemişti, söz vermeden ama deneyerek. Bugün dosyası dizinde ve deniyor.', 'ekin_kal'],
      [N, 'Haydar Bey ellerini dizlerine koymuş, koridorun duvarındaki yetmişlerden kalma siyah beyaz bir mezuniyet fotoğrafına, bıyıklı gençlere ve keplere bakıyor. “Bunlardan biri ben olabilirdim. Bir yol ayrımı. Ben fırına gittim, onlar buraya” diyor ve Ekin babasının eline bakıyor.'],
      [N, 'Ekin dosyanın kenarını parmağıyla düzeltiyor, kâğıtların köşelerini hizalıyor. Dosyanın klipsine üç renkli kalemden biri, mavisi takılı; dilekçeyi imzaladığı kalem.'],
      [N, 'Koridorun öbür ucundan koşuyla yürüyüş arası hızlı ayak sesleri geliyor. Bir elde pembe kılıflı bir telefon; bugün önlük yok, ama kollarda kahve makinesinin bıraktığı küçük yanıklar var.'],
      [N, 'Su, Ekin’in önünde bir metre kala duruyor ve Ekin başını kaldırıyor. İkisi bakışıyor; bir camın iki yanı, bir fırının vitrini, saat 05:02.'],
      [N, 'Dün sabah Su’ya söylediği için teşekkür etmiştin. Su bugün sana bir an bakıyor ve gözlerinde devam etmek için bir izin istiyor.', 'su_affet9'],
      [N, 'Dün sabah kafeden kalkıp gitmiştin ve Su bunu unutmamış. Bugün sana hiç bakmıyor, yalnızca Ekin’e bakıyor.', 'su_soguk'],
      [N, 'Dün başka ne yolladın diye sormuştun, Su da yarın demişti. Yarın bugün.', 'su_baska'],
      ['su', 'Ekin. Ben... Bir şey söylemem lazım. Burada. Herkesin önünde. Çünkü herkesin önünde oldu.'],
      [N, 'Haydar Bey Su’ya bakıyor ama kim olduğunu bilmiyor; Ekin biliyor ve elleri dosyanın üstünde duruyor. Koridordaki bir kapıdan çıkan bir asistan durumu görüp sessizce geri giriyor.'],
      [N, 'Saat 09:55 ve komisyon onda toplanacak. Su’nun ağzı açık ama kelime çıkmıyor; Ekin bekliyor, herkes bekliyor. Ne yapacaksın?']],
      ipucu: 'Su bir şey söylemeye geldi. Ona sözü bırakmak, onu durdurmak ya da ismi kendin koymak; bu koridorda kimin yüzünün nasıl hatırlanacağını belirler.',
      choices: [
        { t: 'Bir adım geri çekil: “Söyle Su. Dinliyoruz.”', to: 'j1', set: 'su_konussun', guven: { su: +1 } },
        { t: '“Su, burada değil. Komisyondan sonra. Ekin’in günü bugün.”', to: 'j1', set: 'su_dur', guven: { ekin: +1 } },
        { t: '“İzin ver, ben söyleyeyim. Neyi bildiğimi.”', to: 'j0r', set: 'isim_ben' }] },

    j0r: { set: 'okul', route: [['delil_su_firin', 'j0s'], ['', 'j0z']] },

    j0s: { set: 'okul', on: ['su', 'ekin'], route: [['delil_dm_dil', 'j0k'], ['', 'j0z']] },

    j0k: { set: 'okul', on: ['su', 'ekin', 'haydar'], next: 'j1', lines: [
      [N, 'Telefonunu açıp iki ekran görüntüsünü yan yana koyuyorsun. Birinde bir hikâye var, “Moda 05:02 #sabahrutini”, Sabah Fırını’nın vitrini ve camın arkasında önlüklü Ekin. Öbüründe anonim_1903’ün saat 22:04’te attığı mesaj: “Bu gerçekten çok kritik, herkes bilmeli.”'],
      [N, '“Bu sabah rutini Su’nun arşivinde” diyorsun, “Ekin’i o sabah gören tek kişi. Ve bu cümle, gerçekten çok kritik, oryantasyondan beri her gün duyduğum cümle. Herkes S’yle. Hesabın sahibi hep Z’yle yazar. Bu mesajı yazan o değildi.”'],
      [N, 'Su ekranlara bakıyor ve yüzü bembeyaz oluyor; sonra yavaşça, bir kez başını sallıyor. Kendi cümlesini bir ekranda görmek, bir aynanın içinde kendi yansımasını görmek gibi.'],
      [N, 'Ekin hiçbir şey demiyor. Haydar Bey sırayla sana, Su’ya ve Ekin’e bakıyor ve bir şey anlıyor; yüzü önce kararıyor, sonra yumuşuyor. “Bu kız” diyor, yalnızca bu.'],
      ['su', 'Evet. Bendim. Haklısın. Hepsi doğru. Ama devamını ben söyleyeceğim. Lütfen. Bir tek bunu ben söyleyeyim.']] },

    j0z: { set: 'okul', on: ['su', 'ekin'], next: 'j1', lines: [
      [N, 'Ağzını açıyorsun, bir şey söyleyeceksin, ama elinde ne var? Bir his, bir pembe kılıf, bir kafe; bir ismin yanına koyacak hiçbir şey yok, yalnızca ismin kendisi.'],
      [N, 'Su elini kaldırıyor ve sana değil, kendine “Hayır” diyor. “Sen söyleme. Kanıtın yok, biliyorum. Ben biliyorum ki yok. Ama ben söyleyeceğim. Kanıt benim.”'],
      [N, 'Ekin sana bakıyor ve gözlerinde teşekkür değil, anlayış var. Bir ismi kanıtsız koymaya çalışmakla hiç koymamak arasında bir yerde durdun ve Su o boşluğu kendisi dolduruyor.']] },

    j1: { set: 'okul', on: ['su', 'ekin', 'haydar'], lines: [
      [N, 'Su derin bir nefes alıp bir an koridorun duvarındaki mezuniyet fotoğraflarına, keplere, cüppelere, gülen yüzlere bakıyor. Sonra gözlerini Ekin’e çeviriyor.'],
      [N, 'Su telefonunda ayarlardan hesap listesini açıyor; iki hesap var, biri “su.nisantasi”, öbürü profil fotoğrafı boş “anonim_1903.” Ekranı Ekin’e çeviriyor ve bu sefer elleri titremiyor.'],
      [N, '1903, Su’nun teyzesinin doğum yılı değil, annesinin Almanya’daki apartman numarası; bunu sonra anlatacak. Şimdi rakam ekranda, bir kapı numarası gibi duruyor.'],
      ['su', 'anonim_1903 benim. Ekin’i ben yazdım. O gece, saat on. Bir sabah fırında seni gördüm, sen de beni. İkimiz de önlüklüydük. Ben korktum. Sen söylersin sandım. Herkes öğrenir sandım: Nişantaşı yalanı, Esenyurt, kafe, her şey.'],
      ['su', 'Sonra Fısıltı açıldı. Herkes birbirini yazıyordu. Ben de önce ben vurayım dedim. Seni yazdım. Bir cümle. Sonra 214’ün yenisinin fotoğrafını. Sonra... babanın pansiyonunu. Gazeteyi buldum, internetten. Herkes seni konuşsun, beni değil.'],
      [N, 'Haydar Bey’in yüzü kıpırdamıyor. Elini ceketinin iç cebine, zarfın olduğu ya da olmadığı yere koyup bastırıyor.'],
      ['su', 'Haydar Bey, sizi düşürdüm. Ben. O gece Mehmet Amca’ya kimin yolladığını bilmiyorum ama yazıyı ben yazdım. Özür dilerim. Bunun özrü olmaz biliyorum. Ama dilerim.'],
      [N, 'Su ağlamıyor ve bu çok tuhaf, çünkü Su hep ağlayacak gibi dururdu. Koridorun ortasında, elinde ekranı kararmış pembe kılıflı telefonuyla öylece duruyor.'],
      [N, 'Koridorun penceresinden kampüsün çimleri görünüyor; bir grup öğrenci frizbi atıyor, biri kaçırıyor ve frizbi yine bir çantanın üstüne düşüyor. Koridorun dışında hayat aynı ve kimse burada ne olduğunu bilmiyor.'],
      [N, 'Ekin kalkıp dosyayı banka bırakıyor ve Su’ya doğru bir adım atıyor; önce bir metre, sonra yarım metre kalıyor.'],
      ['ekin', 'Biliyordum. Vapurda söylemiştim. Korkan birini yazmam. Seni yazmadım. Kimseye söylemedim. Ama sen bana bunu yaptın ve ben yine seni yazmayacağım. Bu benim seçimim. Senin değil.'],
      [N, 'Ekin’in sesi titremiyor. Su’nun yüzü buruşuyor ve sonunda sessizce ağlamaya başlıyor.'],
      [N, 'Gece 214’te Ekin’e Su’nun adını söylemiştin ve Ekin ben anlarım kaçmayı demişti. Şimdi kaçmayan birini anlıyor.', 'ekin_su_soyle'],
      [N, 'Moda Kahve’ye girdiğin o sabah Su sana titreyen elleriyle sade bir kahve yapmıştı. Aynı eller şimdi bir telefonu sıkıyor.', 'moda_girdi'],
      [N, 'Haydar Bey yerinden kalkmıyor, ama uzanıp Ekin’in banka bıraktığı dosyayı alıyor ve korur gibi dizlerinin üstüne koyuyor; bir babanın yapabileceği tek şey buymuş gibi, bir dosyayı tutmak.'],
      [N, 'Su’nun kılıfındaki yıldız çıkartması yerinde, bir köşesi kalkık; ama Su bu sefer onu kaldırıp bastırmıyor. Elleri iki yanında, açık.'],
      [N, 'Koridorun sonundaki kapı açılıyor ve gri ceketli, topuzu kalemle tutturulmuş, elinde dosyayla Gülay Hoca beliriyor. Durumu görüp kapı eşiğinde bekliyor ve hiçbir şey demiyor.'],
      [N, 'Su anonim_1903 hesabını açıp ayarlardan hesabı silmeyi seçiyor, uyarıyı geçiyor ve basıyor; ekran dönüp “Hesabınız silindi” yazıyor. Telefonu cebine koyuyor ve ellerini yüzüne kapatıyor.'],
      [N, 'Ekin, Haydar Bey, Su ve Gülay Hoca, bu hikâyede bir ismi ilk kez yüksek sesle duyan herkes sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Su’nun itirafı bir koridorda kaldı. Onu Ekin’e bırakmak, Su’yu korumak ya da itirafı bütün kampüsle paylaşmak; Su’nun bundan sonraki hayatını belirler.',
      choices: [
        { t: 'Ekin’e dön: “Senin hikâyen. Sen ne istersen o.”', to: 'j2', set: 'su_ekine', guven: { ekin: +1 } },
        { t: 'Su’nun yanına geç: “Korkmuştu. Hepimiz bir yerde korktuk.”', to: 'j2', set: 'su_savun', guven: { su: +1, ekin: -1 } },
        { t: '“Bunu herkes bilmeli. Bir ay boyunca herkes Ekin’i bildi. Şimdi de Su’yu bilsin.”', to: 'j2', set: 'su_ifsa', guven: { su: -2, baris: -1 } }] },

    j2: { set: 'okul', on: ['gulay', 'ekin', 'haydar'], lines: [
      [N, 'Ekin önce sana, sonra Su’ya bakıp nazikçe “Git” diyor. “Bugün benim dilekçem var. Yarın bir kahve içelim. Moda Kahve’de değil. Fırında.” Su başını sallayıp gidiyor ve koridorun sonunda bir kez dönüp bakıyor.', 'su_ekine'],
      [N, 'Su’nun yanına geçiyorsun. Su şaşırıyor, sonra bir saniyeliğine omzunu omzuna yaslıyor. Ekin bunu görüyor ve hiçbir şey demiyor, ama dosyasını alırken gözlerini senden kaçırıyor. Su fısıltıyla “Teşekkür ederim” deyip gidiyor.', 'su_savun'],
      [N, 'Koridor susuyor ve Su’nun yüzünde bir şey kırılıyor. Telefonunu kaldırıp sana kendi hesabını, altı bin takipçisini gösteriyor; bir taslak açıp “Ekin’i ihbar eden bendim” yazıyor ve gözlerinin içine bakarak paylaşıyor. “Oldu mu?” deyip gidiyor; Ekin arkasından bakıyor ve yüzünde hiçbir zafer yok.', 'su_ifsa'],
      [N, 'Komisyon odasına girmeden önce Haydar Bey Ekin’in yakasını düzeltiyor, montun sökük kolunu görünmesin diye içe katlıyor. Ekin itiraz etmiyor; bir yıldır kimse onun yakasını düzeltmemiş.'],
      [N, 'Komisyon odasında uzun bir masanın bir yanında üç, öbür yanında iki sandalye var. Masanın başında Gülay Hoca ve yanında iki öğretim üyesi oturuyor; pencerenin önünde kurumuş bir sardunya saksısı duruyor.'],
      [N, 'Masanın üstünde bir sürahi su ve beş bardak var ama kimse su içmiyor. Haydar Bey bardaklardan birini kendine doğru çekiyor, sonra geri itiyor; burada bir şey almaya hakkı olup olmadığını bilmiyor gibi.'],
      [N, 'Gülay Hoca dosyayı açıyor: dilekçe, ekler, annenin hastane çıkışı, babanın işten çıkarılma yazısı, vakfa ödeme planı ve tarih sırasıyla dekontlar. Kırk bir haftanın ilk sayfaları masanın üstünde.'],
      ['gulay', 'Ekin Aydemir. Bahar yarıyılında kayıt dondurma, güzde yenilememe. Burs kurumuna bildirilmemiş bir dönem. Ve bir geri ödeme planı. Kendiliğinden. Kimse istemeden.'],
      [N, 'Kırmızı kalemi elinde, kâğıdın kenarında küçük bir kırmızı nokta bırakıyor, sonra kalemi bırakıyor.'],
      [N, 'Öğretim üyelerinden yaşlı, beyaz sakallı olanı ödeme planına bakıp gözlüğünün üstünden Ekin’e soruyor: “Bu planı kim hazırladı?” “Ben” diyor Ekin, “Bir fırında. Gece üçte. Hesap makinesiyle.” Adam kimsenin göremediği bir şey yazıyor.'],
      ['gulay', 'Komisyon dilekçeleri okur. Ama bazen bir tanık ister. Bu öğrenciyi bu süreçte tanıyan biri. Bir hoca değil. Bir aile değil. Biri.'],
      [N, 'Gülay Hoca sana bakıyor, bankta, ağaçların altında, sınav kâğıtlarının yanında konuştuğunuz gün gibi. Bu sefer kaktüslü öğrenci demiyor; adını söylüyor.'],
      [N, 'Haydar Bey sandalyesinde dimdik oturuyor, elleri dizlerinde; Ekin’in eli masanın altında, babasının elinin yakınında, değmeden duruyor. Ne söyleyeceksin?']],
      ipucu: 'Komisyon bir tanık istiyor. Neyi anlattığın, Ekin’in bu odadan nasıl çıkacağını değiştirir.',
      choices: [
        { t: '“Gece yarısından sabah altıya fırında çalışıp, molalarda ders çalıştığını gördüm. Battaniyesini, notlarını.”', to: 'j2b', set: 'tanik_gece', guven: { ekin: +1 } },
        { t: '“Mavi defterini gördüm. Vakfın her kuruşu orada, ‘Benim değil’ diye. Hiç dokunmamış.”', to: 'j2b', set: 'tanik_defter', guven: { ekin: +1 } },
        { t: '“Ben anlatmayayım. Babası burada. O anlatsın.”', to: 'j2b', set: 'tanik_baba', guven: { ekin: +1, nurten: +1 } }] },

    j2b: { set: 'okul', on: ['mudur', 'nurten', 'ekin'], lines: [
      [N, 'Fırının arka odasını, un çuvallarını, katlanmış battaniyeyi, taburenin üstündeki kitabı ve kenarlardaki “Final. Sorulabilir. Hocaya sor.” notlarını anlatıyorsun. Gülay Hoca dinlerken hiçbir şey yazmıyor, sonra “Hocaya sor” diye tekrarlıyor. “Bana sordu. Bir koridorda. Adını sormamıştım.”', 'tanik_gece'],
      [N, 'Kırmızı satırları, “Benim değil”i, Eve, Bana, Vakfa sütunlarını, kırk bir haftayı ve belki kelimesinin altındaki iki çizgiyi anlatıyorsun. Gülay Hoca gözlüğünü çıkarıyor; yanındaki öğretim üyesi bir şey not ediyor, sonra not ettiğinin üstünü çiziyor.', 'tanik_defter'],
      [N, 'Haydar Bey boğazını temizleyip konuşmaya başlıyor; köy, fabrika, diyaliz, bir pasta. “Bu çocuk bir yıl her pazar bana burs yattı dedi. Ben inandım. Ama yalan değildi. Burs yattı. Sadece Ekin’in sırtına yattı.” Gülay Hoca kalemini bırakıyor.', 'tanik_baba'],
      [N, 'Gülay Hoca bir an pencerenin önündeki kurumuş sardunyaya bakıyor. “Bunu da kurutmuşum. Ankara’dan beri değişmedim” diyor, kimseye, sonra Ekin’e dönüyor.'],
      [N, 'Gülay Hoca dosyayı kapatıyor. “Komisyon bahar yarıyılında yeniden başlamayı uygun görmüştür. Vakıfla yazışma fakültemiz üzerinden yapılacak. Ödeme planı ekte.” Kırmızı kalemle imzalıyor ve kimse görmeden imzanın yanına küçük bir kaktüs çiziyor.'],
      [N, 'Komisyon odasının kapısı açıldığında koridorda Ekin’in elinde imzalı karar var. Haydar Bey gözlüğünü bulamadığı için kâğıdı okuyamıyor ama yine de bakıyor; onu iki eliyle, pasta kutusunu tuttuğu gibi tutuyor.'],
      [N, 'Koridorun başında iki kişi bekliyor: kravatı gevşek, kolunun altında bir dosyayla Cengiz Bey ve topuzu kalemle tutturulmuş, elinde bir termosla Nurten Abla. Nurten Abla danışmadan ilk kez gündüz ayrılmış olmalı; yurt şu an muhtemelen panik içinde.'],
      ['mudur', 'Tebrikler. Duydum. Gülay Hoca aradı. Ama benim bir dosyam var. Kayıt denetiminin on günü bugün doluyor. Bekleme listesinde kırk iki kişi. Kırk birinci sıradaki çocuk bu sabah bana üç kere mail attı.'],
      [N, 'Dosyayı açıp bir form çıkarıyor: “Yatak tahsisi. C Blok, 214, pencere tarafı.” Altında boş bir imza yeri var. Cengiz Bey kalemini çıkarıyor ama ucunu kâğıda koymuyor.'],
      ['mudur', 'Ekin bahara kadar öğrenci değil. Kurallara göre yatak gider. Kurallara göre. Otuz yıl önce bir oda arkadaşım gitti, yatağı ertesi gün doldu. Kimse sormadı. Ben de sormadım.'],
      [N, 'Nurten Abla termosu açıp bir bardak dolduruyor ve Cengiz Bey’e uzatıyor; Cengiz Bey alıyor ama içmiyor. Nurten Abla sana bakıyor; bir şey söylemiyor, bir şey söylemeni bekliyor.'],
      [N, 'Ekin dilekçesini göğsüne bastırmış sana bakıyor. Pencere tarafı, Profesör’ün pervazı ve akşam yediyle on bir arasındaki o oda arkadaşlığı söz konusu. Ne diyeceksin?']],
      ipucu: 'Bir yatak, bir kural, kırk iki kişi. Ne istediğin, Ekin ocakta döndüğünde nereye döneceğini belirler.',
      choices: [
        { t: '“Ocağa kadar boş kalsın. Kırk birinci sıradakine ben yazarım, anlatırım. Bir dönem.”', to: 'j3', set: 'yatak_tut', guven: { ekin: +1 } },
        { t: '“Kural kural. Yatağı verin. Ekin dönünce sıraya girer. Herkes gibi.”', to: 'j3', set: 'yatak_birak', guven: { ekin: -1 } },
        { t: 'Nurten Abla’ya dön: “Siz ne diyorsunuz? On iki yıldır bu kapıdasınız.”', to: 'j3', set: 'yatak_nurten', guven: { nurten: +1, ekin: +1 } }] },

    j3: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], lines: [
      [N, 'Cengiz Bey kalemi kapatıyor. “Bir dönem. Yazarsan, ben de altına imza atarım. İkimizin cürmü” diyor ve Ekin’e dönüyor: “Ocak. Ayın biri. Kartın hazır olsun.” Nurten Abla gülümseyerek termosunu kapatıyor.', 'yatak_tut'],
      [N, 'Cengiz Bey sana uzun uzun bakıp başını sallıyor. “Dürüst. Kurallar dürüstlüğe pek bir şey vermez” diyor ve formu imzalıyor. Ekin bir şey demiyor, ama dosyasını göğsüne biraz daha bastırıyor. “Herkes gibi. Tamam.”', 'yatak_birak'],
      [N, 'Nurten Abla bardağı Cengiz Bey’in elinden geri alıp kendisi içiyor. “Cengiz Bey, otuz yıl önce kimse sormadı dedin. Bugün ben soruyorum. Ocağa kadar o yatağı ben bekletirim. Danışmada. Kayıt defterinde. Kırk birinci çocuğa da ben çay veririm, anlatırım.” Cengiz Bey kalemini cebine koyuyor: “Sen bilirsin Nurten Hanım. Hep sen bildin zaten.”', 'yatak_nurten'],
      [N, 'Öğleden sonra Moda’da Sabah Fırını’nın tabelası “Kapalı”ya çevrilmiş; Remzi Usta günün ortasında kapatmış. İçeride fırının ağzından kızıl bir ışık vuruyor, tezgâhta bir tepsi simit duruyor, radyoda Sarp’ın eski bir programının tekrarı çalıyor.'],
      [N, 'Takvimin bu ayki sayfasında son iki haftanın kutuları boştu. Bugünün kutusunda ise Remzi Usta’nın kurşun kalemiyle yan yana iki harf yazıyor: “E. H.”'],
      [N, 'Remzi Usta, Haydar Bey, Ekin ve sen buradasınız; kedi Hamur da tezgâhın ortasına yerleşmiş, kuyruğu tepsinin kenarında, olan biteni yönetiyor.'],
      [N, 'Radyodaki tekrarda bir dinleyici mesajı okunuyor: “Babamla iki yıldır konuşmuyorum, bu şarkıyı ona istiyorum.” Sarp’ın sesi nedenini soruyor, dinleyici “Çünkü o da dinliyor, biliyorum” diyor. Remzi Usta radyonun sesini biraz açıyor.'],
      [N, 'Haydar Bey tezgâhın bir ucunda, Ekin öbür ucunda duruyor ve aralarında tezgâh var. Üç metre, gerçekten üç metre; Remzi Usta sanki önceden ölçmüş.'],
      [N, 'Ceketinin cebindeki kahverengi zarfı çıkarıyorsun. Ekin zamanı sana bırakmıştı ve zaman bu; zarfı tezgâha, ikisinin ortasına koyuyorsun.', 'zarf_tut'],
      [N, 'Ekin titreyen elleriyle montunun cebinden kahverengi zarfı çıkarıp tezgâhın üstünde babasına doğru itiyor; bir metre gidip duruyor.', 'zarf_geri'],
      [N, 'Haydar Bey ceketinin iç cebinden bir haftadır göğsünde taşıdığı, okunmuş zarfı çıkarıp tezgâha koyuyor. Sonra cebinden katlanmış, yeni bir kâğıt daha çıkarıyor; kendi iri, eğri el yazısıyla. “Kafamdaki mektup. Yazdım. Pansiyonda. Dört kere.”', 'babama_verdi'],
      [N, 'Ekin’in mektubundan bir cümle Haydar Bey’in sesiyle tezgâhın üstüne düşüyor: “Baba, ben bir yıl boyunca hem okudum hem okumadım. Hem doktor olacağım hem olmayabilirim. Ama ben hep senin çocuğundum. Bir tek bunda yalan yok.”'],
      [N, 'Sonra Haydar Bey’in kâğıdından bir cümle bu sefer Ekin’in sesiyle okunuyor, babası dinliyor: “Yavrum, ben de bir fırında çalıştım. Utandım, söylemedim. Sen utanma. Ben utanmayı sana miras bırakmak istemiyorum. Bir tek tarla kalsın sana. Bir de martılar.”'],
      [N, 'Remzi Usta fırının kapağını açıp sıcak bir tepsi simit çıkarıyor ve hiçbir şey söylemeden birini kâğıda sarıp kenara koyuyor, her sabahki gibi; fazladan bir simit ve kime olduğu bu sefer çok belli.'],
      [N, 'Ekin tezgâhın bir ucunda, Haydar Bey öbür ucunda kıpırdamadan duruyor. Remzi Usta sana bakıp bir kaşını kaldırıyor. Ne yapacaksın?']],
      ipucu: 'Üç metre. Bu yürüyüşü onlar yapacak. Senin yerin neresi: kapının dışı mı, tezgâhın başı mı, fırının arkası mı?',
      choices: [
        { t: 'Remzi Usta’ya başınla kapıyı göster. İkiniz dışarı çıkın. Kapıyı kapat.', to: 'j3b', set: 'firin_cik', guven: { ekin: +1 } },
        { t: 'Kal. Tezgâhın yanında, sessiz. Tanık ol.', to: 'j3b', set: 'firin_kal' },
        { t: 'Remzi Usta’nın uzattığı önlüğü al, arkaya geç, hamura başla. Onlara zaman ver.', to: 'j3b', set: 'firin_onluk', guven: { ekin: +1 }, toast: 'Remzi Usta önlüğün ipini arkandan bağladı.' }] },

    j3b: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], next: 'j4', lines: [
      [N, 'Kapının önünde Remzi Usta’yla duruyorsunuz. Camın buğusunun arkasında iki gölge var ve biri yürüyor, hangisi olduğunu göremiyorsun; sonra iki gölge tek gölge oluyor. Remzi Usta bıyığını silip “Un. Göze un kaçtı” diyor.', 'firin_cik'],
      [N, 'Kalıyorsun. Ekin bir adım, iki adım atıyor, Haydar Bey de; tezgâhın başında, kedinin tam üstünde buluşuyorlar ve Hamur ikisinin arasından kaçıyor. Haydar Bey elini Ekin’in kısa saçlarına koyup “Yamuk kesmişsin” diyor; Ekin aynı anda hem gülüyor hem ağlıyor.', 'firin_kal'],
      [N, 'Arka odada hamura başlıyorsun; Remzi Usta yanında, ellerinle hamurun arasına un serpiyor. Ön taraftan bir sandalye sesi, bir kahkaha, bir hıçkırık geliyor. “Dinleme. Hamuru dinle” diyor Remzi Usta ve hamur avuçlarının altında yumuşuyor. Bir saat sonra Ekin gözleri kırmızı, kollarını sıvayarak yanına geçiyor ve hiçbir şey söylemeden birlikte yoğuruyorsunuz.', 'firin_onluk'],
      [N, 'Saat dörtte fırının içi sıcak, camı buğulu. Haydar Bey bir taburede, Remzi Usta’nın uzattığı önlüğü dizlerine sermiş, avuçlarının arasında bir hamur topağı yuvarlıyor; beceremiyor, hamur avucuna yapışıyor ve gülüyor.'],
      ['haydar', 'Kırk yıl önce bu işi yapardım ben. Unuttum. Eller unutmaz derler, yalan. Eller her şeyi unutur. Sadece yüz hatırlar.'],
      [N, 'Ekin babasının avucundaki hamuru alıp iki eliyle bir kez katlıyor, bir kez bastırıyor ve pürüzsüz hâliyle geri veriyor. Haydar Bey bir hamura, bir Ekin’e bakıyor, bir şey diyecekken vazgeçiyor; hamuru tezgâha koyup yanına Ekin’in hamurunu yerleştiriyor. İki topak yan yana duruyor.'],
      [N, 'Remzi Usta iki topağı alıp fırına sürüyor. “Bunları ben pişiririm. Adlarını da koyarım. Biri Baba, biri Doktor. Hangisi hangisi, sormayın.”'],
      [N, 'Haydar Bey’in telefonu titriyor, ekranda Hanım yazıyor ve bu sefer açıp hoparlöre alıyor. Yorgun, kısık ama gülen bir kadın sesi geliyor: “Haydar, Ekin yanında mı?” Ekin telefona eğilip “Anne” diyor; ses bir an kesiliyor, sonra: “Pastanın kreması akmış mıydı? Söyle, akmış mıydı?”'],
      [N, 'Ekin gülüyor. “Akmıştı anne. Çok güzeldi.” Bir yalan, ya da değil; krema akmıştı ve pasta güzeldi, ikisi birden doğru olabilir.'],
      [N, 'Fırının ağzından biri biraz yamuk iki küçük ekmek çıkıyor. Remzi Usta yamuk olanı Haydar Bey’e, düz olanı Ekin’e veriyor; Haydar Bey hiçbir şey demeden yamuk olanı Ekin’inkiyle değiştiriyor ve Ekin hiçbir şey demeden kabul ediyor.'],
      [N, 'Dışarıda Moda’nın sokağı kararıyor. Kepengin önünde biri durup camdan bakıyor: Su. Bir an bakıyor, sonra yürüyor; içeri girmiyor, ama durdu ve baktı.']] },

    j4: { set: 'bahce', mood: 'safak', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Moda’dan kampüse vapurla dönüyorsun; güvertede martılar dönüyor. Cebinde Remzi Usta’nın sardığı fazladan bir simit var ve onu martılara atmıyorsun, saklıyorsun; martılar bu konuda pek anlayışlı değil.'],
      [N, 'Akşamüstü kampüsün büyük çiminde güneş alçak ve turuncu. Grubun ağacının altında, aralarında bir metreyle iki kişi oturuyor: Ilgaz ve Sarp.'],
      [N, 'Çimlerin üstünde öğrenciler battaniyelerini topluyor ve güneş battıkça çim soğuyor. Biri gitarında Gece Yarısı Treni değil, başka bir şarkı çalıyor; bu kampüste herkes bir şarkı biliyor.'],
      [N, 'Ilgaz’ın kucağında kenarları bantlı, “Açma. Ciddiyim.” yazan ayakkabı kutusu duruyor. Sarp’ın elinde üstlerine keçeli kalemle bir şeyler yazılmış iki kâğıt bardak var; birinde 214 yazıyor.'],
      [N, 'Bu sabah Ilgaz’ın omzuna yaslanmış, termosun dibindeki son çayı içmiştin. Ilgaz bütün gün o çayın sıcaklığını taşımış gibi duruyor.', 'sabah_ilgaz'],
      [N, 'Bu sabah Sarp’la bir saat boyunca kantinin açılmasını beklemiş, yalnızca oturmuştunuz. Sarp bütün gün bunu düşünmüş gibi duruyor.', 'sabah_sarp'],
      [N, 'Bu sabah yalnız yürümüştün ve ikisi de anlamıştı. İkisi de bugün yine burada; anlamak gitmek demek değilmiş.', 'sabah_yalniz'],
      [N, 'Mutfakta Ilgaz’ın adını yanlış yere koymuştun ve Ilgaz bunu unutmadı. Ama kutuyu getirdi.', 'suc_ilgaz'],
      [N, 'Mutfakta Sarp’ın adını yanlış yere koymuştun ve Sarp bunu unutmadı. Ama iki bardak getirdi.', 'suc_sarp'],
      [N, 'Ilgaz’a çimlerde bir kere bir şey yazdığını, göndermediğini söylemiştin. Ilgaz kutuyu dizinde tutarken gözleriyle bunu hâlâ soruyor.', 'mektup_itiraf'],
      [N, 'Sarp’la finalden yetmiş üstüne iddiaya girmiştin. Sarp bardaklardan birini sana uzatırken “Daha üç hafta var. Ama ilk kahveyi ben ısmarlıyorum. Avans” diyor.', 'radyo_iddia'],
      [N, 'Ağacın dalındaki bir karga başını yana yatırıp üçünüze gözlüklü gibi bakıyor. Ilgaz kargaya bakıp gülüyor ve “Profesör” diyor; Ekin’in hikâyesini Sarp’tan, ya da senden duymuş olmalı.'],
      ['sarp', 'Bu gece canlı yayındayım. Bir aydır ilk kez. Konuk yok. İstek yok. Sadece bir şarkı. Gece yarısı. Dinlersen bilirim.'],
      [N, 'Ilgaz’ın montunun cebinden o yıpranmış, bantlanmış kâğıdın köşesi yine görünüyor. Sekiz yıl önce yazılmış ilk mektup bu; Ilgaz onu kutuya hiç koymamış, hep üstünde taşımış.'],
      [N, 'Sarp kulaklığını boynundan çıkarıp telini parmağına dolayıp açıyor, yurt kapısındaki o geceki gibi. İkisi de bir şey söylemek için ellerinde bir şeyle oynuyor.'],
      ['ilgaz', 'Ben bu kutuyu bugün sana vermeye geldim. Ya da vermemeye. Hâlâ bilmiyorum. Sekiz yıl. Bir tane daha yazdım bu sabah. En üstte.'],
      [N, 'İkisi önce birbirine, sonra sana bakıyor. Kıskanç değiller; tuhaf biçimde ikisi de birbirine iyi şanslar diler gibi bakıyor. Güneş ağacın arkasına iniyor. Ne yapacaksın?']],
      ipucu: 'Bu akşam iki kapı aralık. Birini açmak öbürünü kapatmaz, ama bir şeyi söyler. İkisine de dostça el uzatmak da bir cevap.',
      choices: [
        { t: 'Ilgaz’ın yanına otur, ellerini kutunun kapağına koy: “En üsttekini oku. Sesli.”', to: 'j5', set: 'kutu_ac', guven: { ilgaz: +2 } },
        { t: 'Sarp’ın bardağını al: “Gece yarısı. Stüdyoda olacağım. Dinlemeyeceğim; yanında olacağım.”', to: 'j5', set: 'radyo_git', guven: { sarp: +2 } },
        { t: 'İkisinin ellerini birden tut: “Bu ay ikiniz de benim yanımdaydınız. Bunu unutmayacağım.”', to: 'j5', set: 'ikisi_dost', guven: { ilgaz: +1, sarp: +1 } }] },

    j5: { set: 'kafe', mood: 'gece', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Ilgaz kapağı açıp en üstteki, bu sabahın tarihini taşıyan zarfı alıyor. Düz bir sesle okumaya başlıyor, sonra ses düzlüğünü kaybediyor ve cümlenin ortasında duruyor. “Gerisini sen oku. Sonra. Yalnızken.” Kutuyu kapatıyor ama bandı yapıştırmıyor. Sarp kalkıp Ilgaz’ın omzuna bir kez vuruyor, “İyi program” deyip gidiyor.', 'kutu_ac'],
      [N, 'Sarp bardağı sana veriyor ve radyo gülümsemesiyle değil, kütüphanedeki o gülümsemeyle “Gece yarısı” diyor. Ilgaz kutuyu kucağında tutup sana bakıyor, sonra ağacın dibine bırakıyor. “Yine beklerim. Bekleme konusunda iyiyim.” Sesi kırılmıyor, ama eli kutunun kapağında kalıyor.', 'radyo_git'],
      [N, 'İkisinin ellerini birden tutuyorsun; Ilgaz’ınki sıcak, Sarp’ınki soğuk. Bir süre üçünüz bir ağacın altında öyle oturuyorsunuz, sonra Sarp gülüyor: “Bu bir program olsa, adı Üç Kişilik Battaniye olurdu.” Ilgaz da gülüyor; kutu kapalı, bardaklar dolu kalıyor.', 'ikisi_dost'],
      [N, 'Gece kantin kapanmak üzere ve semaver kısılmış. Grubun masasındaki dört sandalyenin dördü de dolu; iki haftadır ilk kez.'],
      [N, 'Masanın ortasındaki peçetelikte, akşamüstü uğrayan birinin, Sarp olmalı, yazdığı bir peçete duruyor: “Gece yarısı. 98.4. Dinlemeyin. Ya da dinleyin.” Barış peçeteyi okuyup katlıyor ve cebine koyuyor.'],
      [N, 'Barış’ın önünde nohutsuz bir tencere, Su’nun önünde buzlu değil, sade bir kahve, Ilgaz’ın önünde bir çay var. Senin önünde de yine bir çay duruyor ve kim olduğu belli olmayan biri içine bir şeker atmış.'],
      [N, 'Barış dün gece hesabı silmişti ve telefonunda “Bu hesap mevcut değil” yazan boş bir ekran var. Barış o ekrana bakıp gülüyor: “Kampüs bugün çok sessizdi. Kimse kimseyi konuşmadı. Sıkıcı. Güzel.”', 'hesap_sil'],
      [N, 'Barış’ın kendi adıyla attığı son gönderinin altında on iki bin yorum var. Telefonunu ekranı aşağı bakacak şekilde masaya koyuyor: “Bugün üç kişi bana kantinde pilav getirdi. Nohutlu. İntikam herhâlde.”', 'itiraf_gonderi'],
      [N, 'Cebindeki peçetenin bir yüzünde 03:17, öbür yüzünde bir şifre var. Barış ona bakıp “Ne yapacaksın?” diye soruyor; bilmiyorsun, henüz.', 'sifre_aldi'],
      [N, 'Su’nun gözleri kızarmış ama gülümsüyor; sabah koridorda bir şeyi bıraktı ve hafiflemiş. Kılıfındaki yıldız çıkartması yok artık, yerine küçük bir kaktüs çıkartması yapıştırmış; Ekin vermiş olmalı.'],
      [N, 'Kantindeki birkaç öğrenci masaya bakıp fısıldaşıyor: “Fısıltı’nın sahibi.” “Ekin’i yazan kız.” “Sekiz yıl.” “Elli beş.” Masadaki kimse başını kaldırmıyor; Barış pilavı dört tabağa eşit bölüyor.'],
      [N, 'Semaverin başındaki kadın sormadan dört bardak çaylık bir tepsi getiriyor. “Kapanmadan. Bu masa bir aydır boştu. Bugün dolmuş. Benden.”'],
      ['su', 'Teyzemi kantine getirmek istiyorum bir gün. Esenyurt’tan. İki otobüs, bir metrobüs. Ona burayı göstermek istiyorum. Nişantaşı değil. Burası.'],
      ['baris', 'Ben bir şey önereceğim, gülmeyin. Bir hesap. Yeni. Ama sırlar için değil. İyi şeyler için. Kimse kimseyi yazmaz. Herkes birinin iyi bir şeyini yazar. Nurten Abla’nın çayı. Remzi Usta’nın fazladan simidi. Adı... bilmiyorum. Güzel Fısıltılar.'],
      [N, 'Ilgaz gözlerini deviriyor, Su gülüyor, Barış yüzünü elleriyle kapatıyor. “Biliyorum, biliyorum. Ama bir şey yapmam lazım. Gece üçte uyanığım hâlâ. Bir şey yapmam lazım.”'],
      [N, 'Su telefonunu masaya koyuyor; ekranda kendi hesabı, “su.nisantasi”, altı bin takipçi. Profil fotoğrafını Moda Kahve’nin önlüğü ve isim kartıyla, adını da “su.esenyurt” ile değiştiriyor. Takipçi sayısı birkaç saniyede biraz düşüyor ve Su gülüyor.'],
      [N, 'Masadaki herkes sana bakıyor. Ne diyeceksin?']],
      ipucu: 'Barış bir şey öneriyor. Onu desteklemek, artık hiçbir hesap olmamasını istemek ya da sadece Barış’ın yanında olmak; bu grubun geceleri neye dönüşeceğini belirler.',
      choices: [
        { t: '“Güzel Fısıltılar. Ben de yazarım. İlk gönderi benden.”', to: 'j5b', set: 'grup_hesap', guven: { baris: +2 } },
        { t: '“Hiçbir hesap olmasın. Bir süre. Sadece bu masa olsun.”', to: 'j5b', set: 'grup_kapat', guven: { ilgaz: +1, su: +1 } },
        { t: 'Barış’ın tenceresinden bir kaşık al: “Önce pilav. Sonra fısıltı.”', to: 'j5b', set: 'grup_baris', guven: { baris: +1 } }] },

    j5b: { set: 'oda', mood: 'gece', on: ['nurten', 'ekin'], next: 'j6', lines: [
      [N, 'Barış gözlerini kocaman açıyor: “Gerçekten mi?” Su telefonunu çıkarıp “Logoyu ben yaparım” diyor. Ilgaz iç çekiyor ama laptopunu açıyor: “Şifreyi bu sefer ben koyarım. Ve kimseye vermem.”', 'grup_hesap'],
      [N, 'Barış bir süre susup başını sallıyor. “Tamam. Bu masa.” Telefonunu ters çeviriyor, Su da çeviriyor, Ilgaz zaten çevirmiş, sen de çeviriyorsun. Dört telefon ekranları aşağı bakarken kantinin ışıkları sönmeye başlıyor.', 'grup_kapat'],
      [N, 'Bir kaşık alıyorsun ve Barış kaşığına, sonra sana bakıyor. “Nasıl?” “İyi.” “Gerçekten mi?” “Gerçekten.” Barış defterini çıkarıp bir şey yazıyor: “214: nohutsuz, tereyağlı. Sordum.”', 'grup_baris'],
      [N, 'Saat 23:40’ta 214’ün kapısı üç kez, kısa kısa çalıyor; Nurten Abla’nın vuruşu. Açtığında Nurten Abla elinde katlanmış bir yorganla eşikte duruyor, arkasında sırt çantası omzunda Ekin.'],
      ['nurten', 'Saniye yolladı. Kuzguncuk soğuktur dedim ya. Yurt da soğuktur. Bu yorganı annemiz dikmişti. Kırk yıldır sandıkta. Ekin’in üstüne yakışır.'],
      [N, 'Yorganı Ekin’in yatağına serip köşelerini askeri bir düzgünlükte topluyor, tam Ekin’in toplama şekliyle. Nurten Abla bunu bir yıl boyunca her sabah kapıdan görmüş olmalı.'],
      ['nurten', 'Bir gece. Yine bir gece. Kural benim. Ama bu son kural esnetişim bu dönem. Bundan sonrası Cengiz Bey’in dosyasında.'],
      [N, 'Kapıdan çıkarken durup pervazdaki Profesör’e ve yavrusuna bakıyor, gülümsüyor. “Kaktüs yavrular, bilir misin? Bir şeyden korkunca. Kurursa, ölmeden önce yavrular. Bu kaktüs korkmuş biraz bu dönem. Ama ölmemiş.”'],
      [N, 'Kapıyı kapatıyor ve merdivende ayak sesleri yavaş yavaş, basamakları sayar gibi uzaklaşıyor. Ekin çantasını yatağın ucuna bırakıp yorganın kenarına dokunuyor; kendi annesinin değil, birinin annesinin diktiği bir yorgan.'],
      [N, 'Ekin ısıtıcıyı dolabın arkasından çıkarıyor; iki bardak, seninkine bir şeker. Bir kere sordu, bir daha sormadı; bu odada bazı şeyler hiç değişmeyecek.']] },

    j6: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Gece 214’te saat 03:10. Masa lambası yanıyor, pervazda Profesör ve yavrusu, masada mavi defter; ve Ekin’in yatağında, iki haftadır ilk kez, Ekin.'],
      [N, 'Bir gece için daha döndü, Nurten Abla izin verdi ve yine kural benim dedi, bu sefer gülerek. Bir gece önce kapıyı aralık bırakmıştın; bu gece Ekin o kapıdan girdi.', 'kapi_aralik'],
      [N, 'Ekin yatağın kenarında oturuyor, çıplak ayakları soğuk parkede ama çekmiyor. Elinde bir çay bardağı var; seninkine yine bir şeker atılmış.'],
      [N, 'Ekin’in sırt çantasının ağzı açık; içinde katlanmış, unlu bir önlük, kenarlarında üç renk olan bir moleküler biyoloji kitabı ve bir şey taşımak için getirilmiş küçük, boş bir saksı var.'],
      ['ekin', 'Babam yarın köye dönüyor. Annem bekliyor. Benim dilekçem kabul edildi. Bahar. Ocakta dönebilirim. Ya da bir dönem daha annemin yanında kalırım. Ya da Remzi Usta’nın gece vardiyasında kalırım, gündüz okula giderim. Üç yol var. Hepsi doğru. Hepsi zor.'],
      [N, 'Köy telefonunda Mehmet Amca’ya Ekin’i anlatmıştın ve bugün köyün grubunda Ekin’in gazete fotoğrafı altında “Gururumuz” yazısıyla yeniden dolaşıyor. Ekin bunu okudu; telefonu yatağın üstünde, ekranı yukarı bakıyor.', 'koy_savun'],
      [N, 'Ekin’in telefonunda gece yarısı babasından gelmiş bir mesaj var: “Pansiyondayım. Yarın sabah otobüs. Annene ekmeği götürüyorum, yamuk olanı. Sen bize ne zaman gelirsen gel. Tarla bekler. Martılar da.” Ekin mesajı sana gösterip telefonu ters çeviriyor.'],
      [N, 'Saat 03:16 ve telefonlar sessiz. Fısıltı yok artık, ya da var ama başka bir şekilde. Odada iki kişi var ve ikiniz de öbürünün uyanık olduğunu biliyorsunuz, ilk gece gibi; ama bu sefer kimse çantasını toplamıyor.'],
      [N, 'Ekin çayından bir yudum alıp çok sıcak olduğu için yüzünü buruşturuyor, yine de içiyor. “Fırında bu saatte hamur kabarır. Gece üçte. Hamur kabarırken fırın susar. Usta da susar. Ben o sessizliği severdim. Burada da aynı sessizlik var.”'],
      [N, 'Pencereden bir fener ışığı geçiyor; bahçedeki güvenlik görevlisi banktaki kediye bakıyor, kedi de ona. Görevli yürüyüp gidiyor, kedi kalıyor; bu bahçede son sözü hep kedi söylüyor.'],
      ['ekin', 'Biliyor musun, bu odanın anayasasının dördüncü maddesini sen yazdın. Ya da yazmadın. Ben hep düşündüm, sen olsan ne yazardın. Şimdi biliyorum.'],
      [N, 'Ekin elini yorganın kenarlarındaki dikiş izlerinde gezdiriyor. “Saniye Hanım bana mantı yapmayı öğretti. On yıldır kimseye bir şey öğretmemiş. Ben öğrendim. Kötü yapıyorum. Ama yapıyorum.”'],
      [N, 'Pervazdaki küçük yavruya bakıp “Adını koydun mu?” diye soruyor. Daha koymadın; Ekin biraz bekleyip omuz silkiyor. “Asistan. Profesör’ün asistanı.” Gülüyor, sen de gülüyorsun.'],
      [N, 'Ekin dolabın kapağını açıyor, 214 Anayasası’nın altına kalemle bir şey yazıyor, ama sana göstermeden kapağı kapatıyor.'],
      [N, 'Ekin yorganı çenesine kadar çekip uzanıyor ama gözlerini kapatmıyor, tavandaki fosforlu yıldızlara bakıyor. “Biri düşmüş” diyor. Masanın üstündeki düşen yıldızı alıp eski yerine yapıştırmaya çalışıyor, yetişemiyor; yatağın üstüne çıkıp yapıştırıyor ve yıldız yeşil yeşil yanıyor.'],
      [N, 'Saat 03:17 ve pencerenin dışında bahçe karanlık. Banktaki kedi kapıya bakıyor; bu gece kimseyi beklemiyor gibi, yalnızca bakıyor.'],
      [N, 'Telefonunda gece yarısından kalma mesajlar var. Sarp: “Program bitti. Işığı kapatıyorum. Gelirsen açarım.” Ilgaz: “Kutu ağacın dibinde değil. Kapının önünde. Açma, ciddiyim. Ya da aç.” Barış: “Gece üçte uyanığım. Ne yapalım?” Ve Remzi Usta’dan, sabit hattan: “Önlüğün asılı.”'],
      [N, 'Masada mavi defter, cebinde belki bir peçete, telefonunda belki altı bin kişiye ulaşacak boş bir sayfa var. Ekin sana bakıyor; kırk bir hafta, dört kişi, bir kaktüs ve yavrusu. Bu gecenin sonunda ne yapacaksın?']],
      ipucu: 'Son karar. Kapılar bu ay boyunca kimlerin yanında durduğuna göre açılıyor: Sarp’ın, Ilgaz’ın, Ekin’in, Barış’ın güveni. Bazı kapılar ise her zaman açık.',
      choices: [
        { t: 'Montunu al. Radyo Kuzey’in bodrumuna yürü. Kırmızı ışık yanıyorsa içeri gir.', to: 'e_sarp', set: 'son_radyo', if: 'sarp>=4' },
        { t: 'Kapıyı aç. Kapının önündeki kutuyu al. Sabah beşte ağacın altında Ilgaz’ı bul.', to: 'e_ilgaz', set: 'son_kutu', if: 'ilgaz>=4' },
        { t: 'Remzi Usta’ya yaz: “Geliyorum.” Ekin’e dön: “İkimiz yaparsak yirmi hafta.”', to: 'e_firin', set: 'son_firin', if: 'ekin>=4' },
        { t: 'Barış’a yaz: “Güzel Fısıltılar. İlk gönderi: Nurten Abla’nın çayı.”', to: 'e_fisilti', set: 'son_fisilti', if: 'baris>=3' },
        { t: 'Ekin’e: “Babanla git. Annenin yanına. Profesör’ün yavrusunu da al.”', to: 'e_bos_yatak', set: 'son_koy' },
        { t: 'Telefonunu aç. Kendi adınla, her şeyi yaz. Herkes bilsin. Gönder.', to: 'e_herkes', set: 'son_herkes' }] },

    ...sonlar
  }
};
