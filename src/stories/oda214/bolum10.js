import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Oda 214 · Bölüm 10 (final): "Oda 214"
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
    j0: { set: 'okul', bolum: 'Bölüm 10 · Oda 214', on: ['ekin', 'haydar', 'su'], lines: [
      [N, 'Cuma. Saat 09:52. Fen fakültesi, üçüncü kat. Uzun bir koridor, duvarlarda eski mezuniyet fotoğrafları, kapıların üstünde kahverengi tabelalar. En sondaki kapı: “Dekanlık. Kayıt Komisyonu.”'],
      [N, 'Kapının önündeki bankta Ekin. Saçları dün geceden beri biraz daha dağınık. Gri kapüşonlu değil bugün; lacivert mont, kolunun ucu sökük. Dizlerinin üstünde mavi bir dosya.'],
      [N, 'Yanında Haydar Bey. Taburcu. Ceketi ütülü; birisi, belki Saniye Hanım, belki pansiyonun sahibi, ütülemiş. Düğmeleri doğru iliklenmiş bu sefer. Kolunda serumun bıraktığı küçük bir bant.'],
      [N, 'Haydar Bey seni görünce ayağa kalkıyor. Çok hızlı; Ekin kolunu tutup yavaşlatıyor. “İki yüz on dört” diyor Haydar Bey. Sana sarılıyor. Kokusu pansiyon sabunu ve hastane.'],
      [N, 'Haydar Bey’in ceketinin iç cebinde kahverengi bir zarfın köşesi. Bandı açılmış. Bir haftadır göğsünde taşıdığı zarf.', 'babama_verdi'],
      [N, 'Kahverengi zarf hâlâ senin cebinde. Ekin’in “Zamanı gelince sen ver” dediği zarf. Ekin bir an cebine bakıyor. Sonra babasına.', 'zarf_tut'],
      [N, 'Kahverengi zarf Ekin’in montunun cebinde. Ekin elini o cebin üstünde tutuyor, hiç çekmiyor.', 'zarf_geri'],
      [N, 'Ekin sana ocakta bu odaya dönmeyi denediğini söylemişti. “Söz vermem ama denerim.” Bugün dosyası dizinde. Deniyor.', 'ekin_kal'],
      [N, 'Haydar Bey ellerini dizlerine koymuş, koridorun duvarındaki fotoğraflara bakıyor. Yetmişlerden bir mezuniyet. Siyah beyaz. Bıyıklı gençler, kepler. “Bunlardan biri ben olabilirdim” diyor. “Bir yol ayrımı. Ben fırına gittim, onlar buraya.” Ekin babasının eline bakıyor.'],
      [N, 'Ekin dosyanın kenarını parmağıyla düzeltiyor. Kâğıtların köşeleri hizada. Üç renkli kalemden biri dosyanın klipsine takılı; mavi. Dilekçeyi imzaladığı kalem.'],
      [N, 'Koridorun öbür ucundan ayak sesleri. Hızlı. Bir koşu ile bir yürüyüş arası. Pembe kılıflı bir telefon bir elde. Önlük yok bugün; ama kollarında kahve makinesinin bıraktığı küçük yanıklar.'],
      [N, 'Su. Ekin’in önünde, bir metre kala duruyor. Ekin başını kaldırıyor. İkisi bakışıyor. Bir camın iki yanı. Bir fırının vitrini. Saat 05:02.'],
      [N, 'Dün sabah Su’ya teşekkür etmiştin, söylediği için. Su bugün sana bir an bakıyor. Gözlerinde bir şey: devam etme izni.', 'su_affet9'],
      [N, 'Dün sabah kafeden kalkıp gitmiştin. Su bunu unutmamış. Bugün sana bakmıyor. Sadece Ekin’e.', 'su_soguk'],
      [N, 'Dün “Başka ne yolladın?” diye sormuştun. Su “Yarın” demişti. Yarın bugün.', 'su_baska'],
      ['su', 'Ekin. Ben... Bir şey söylemem lazım. Burada. Herkesin önünde. Çünkü herkesin önünde oldu.'],
      [N, 'Haydar Bey Su’ya bakıyor. Kim olduğunu bilmiyor. Ekin biliyor. Ekin’in elleri dosyanın üstünde. Koridordaki bir kapı açılıyor, bir asistan çıkıyor, durumu görüp geri giriyor.'],
      [N, 'Saat 09:55. Komisyon onda. Su’nun ağzı açık, kelime yok. Ekin bekliyor. Herkes bekliyor. Ne yapacaksın?']],
      ipucu: 'Su bir şey söylemeye geldi. Ona sözü bırakmak, onu durdurmak ya da ismi kendin koymak; bu koridorda kimin yüzünün nasıl hatırlanacağını belirler.',
      choices: [
        { t: 'Bir adım geri çekil: “Söyle Su. Dinliyoruz.”', to: 'j1', set: 'su_konussun', guven: { su: +1 } },
        { t: '“Su, burada değil. Komisyondan sonra. Ekin’in günü bugün.”', to: 'j1', set: 'su_dur', guven: { ekin: +1 } },
        { t: '“İzin ver, ben söyleyeyim. Neyi bildiğimi.”', to: 'j0r', set: 'isim_ben' }] },

    j0r: { set: 'okul', route: [['delil_su_firin', 'j0s'], ['', 'j0z']] },

    j0s: { set: 'okul', on: ['su', 'ekin'], route: [['delil_dm_dil', 'j0k'], ['', 'j0z']] },

    j0k: { set: 'okul', on: ['su', 'ekin', 'haydar'], next: 'j1', lines: [
      [N, 'Telefonunu açıyorsun. İki ekran görüntüsü yan yana. Birinde bir hikâye: “Moda 05:02 #sabahrutini.” Sabah Fırını’nın vitrini, camın arkasında önlüklü Ekin. Öbüründe bir mesaj: anonim_1903, saat 22:04. “Bu gerçekten çok kritik, herkes bilmeli.”'],
      [N, '“Bu sabah rutini Su’nun arşivinde” diyorsun. “Ekin’i o sabah gören tek kişi. Ve bu cümle. ‘Gerçekten çok kritik.’ Oryantasyondan beri her gün duyduğum cümle. Herkes S’yle. Hesabın sahibi hep Z’yle yazar. Bu mesajı yazan o değildi.”'],
      [N, 'Su ekranlara bakıyor. Yüzü bembeyaz. Sonra başını sallıyor. Yavaşça. Bir kez. Kendi cümlesini bir ekranda görmek; o cümle şimdi bir aynanın içinde, bir yansıma gibi.'],
      [N, 'Ekin hiçbir şey demiyor. Haydar Bey sana bakıyor, Su’ya bakıyor, Ekin’e bakıyor. Bir şey anlıyor; yüzü kararıyor, sonra yumuşuyor. “Bu kız” diyor. Sadece bu.'],
      ['su', 'Evet. Bendim. Haklısın. Hepsi doğru. Ama devamını ben söyleyeceğim. Lütfen. Bir tek bunu ben söyleyeyim.']] },

    j0z: { set: 'okul', on: ['su', 'ekin'], next: 'j1', lines: [
      [N, 'Ağzını açıyorsun. Bir şey söyleyeceksin. Ama elinde ne var? Bir his. Bir pembe kılıf. Bir kafe. Bir ismin yanına koyacak bir şey yok; sadece ismin kendisi.'],
      [N, 'Su elini kaldırıyor. “Hayır” diyor. Sana değil, kendine. “Sen söyleme. Kanıtın yok, biliyorum. Ben biliyorum ki yok. Ama ben söyleyeceğim. Kanıt benim.”'],
      [N, 'Ekin sana bakıyor. Gözlerinde bir şey: teşekkür değil, anlayış. Bir ismi kanıtsız koymaya çalışmak ile bir ismi koymamak arasında bir yerde durdun. Su o boşluğu kendi dolduruyor.']] },

    j1: { set: 'okul', on: ['su', 'ekin', 'haydar'], lines: [
      [N, 'Su derin bir nefes alıyor. Koridorun duvarındaki mezuniyet fotoğraflarına bakıyor bir an. Kepler, cüppeler, gülen yüzler. Sonra Ekin’e.'],
      [N, 'Su telefonunu açıyor. Ayarlar. Bir hesap listesi. İki hesap. Biri “su.nisantasi.” Biri “anonim_1903.” İkinci hesabın profil fotoğrafı boş. Su ekranı Ekin’e çeviriyor. Elleri titremiyor bu sefer.'],
      [N, '1903. Su’nun teyzesinin doğum yılı değil, Su’nun annesinin Almanya’daki apartman numarası. Sonra anlatacak bunu; şimdi sadece rakam ekranda duruyor, bir kapı numarası gibi.'],
      ['su', 'anonim_1903 benim. Ekin’i ben yazdım. O gece, saat on. Bir sabah fırında seni gördüm, sen de beni. İkimiz de önlüklüydük. Ben korktum. Sen söylersin sandım. Herkes öğrenir sandım: Nişantaşı yalanı, Esenyurt, kafe, her şey.'],
      ['su', 'Sonra Fısıltı açıldı. Herkes birbirini yazıyordu. Ben de önce ben vurayım dedim. Seni yazdım. Bir cümle. Sonra 214’ün yenisinin fotoğrafını. Sonra... babanın pansiyonunu. Gazeteyi buldum, internetten. Herkes seni konuşsun, beni değil.'],
      [N, 'Haydar Bey’in yüzü kıpırdamıyor. Elini ceketinin iç cebine, zarfın olduğu yere ya da olmadığı yere koyuyor. Bastırıyor.'],
      ['su', 'Haydar Bey, sizi düşürdüm. Ben. O gece Mehmet Amca’ya kimin yolladığını bilmiyorum ama yazıyı ben yazdım. Özür dilerim. Bunun özrü olmaz biliyorum. Ama dilerim.'],
      [N, 'Su ağlamıyor. Bu çok garip; Su hep ağlayacak gibi dururdu. Şimdi ağlamıyor. Sadece duruyor. Koridorun ortasında, pembe kılıflı telefonu elinde, ekranı kararmış.'],
      [N, 'Koridorun penceresinden kampüsün çimleri görünüyor. Bir grup öğrenci frizbi atıyor. Bir tanesi frizbiyi kaçırıyor, frizbi bir çantanın üstüne düşüyor. Hayat koridorun dışında aynı. Kimse bu koridorda ne olduğunu bilmiyor.'],
      [N, 'Ekin kalkıyor. Dosyayı banka bırakıyor. Su’ya bir adım atıyor. Bir metre. Sonra yarım metre.'],
      ['ekin', 'Biliyordum. Vapurda söylemiştim. Korkan birini yazmam. Seni yazmadım. Kimseye söylemedim. Ama sen bana bunu yaptın ve ben yine seni yazmayacağım. Bu benim seçimim. Senin değil.'],
      [N, 'Ekin’in sesi titremiyor. Su’nun yüzü buruşuyor; sonunda ağlamaya başlıyor. Sessizce.'],
      [N, 'Ekin’e Su’nun adını gece 214’te söylemiştin. Ekin “Ben anlarım kaçmayı” demişti. Şimdi kaçmayan birini anlıyor.', 'ekin_su_soyle'],
      [N, 'Moda Kahve’ye girdiğin o sabah Su sana sade bir kahve yapmıştı. Elleri titriyordu. Aynı eller şimdi bir telefonu sıkıyor.', 'moda_girdi'],
      [N, 'Haydar Bey yerinden kalkmıyor. Ama elini uzatıp Ekin’in bıraktığı dosyayı banktan alıyor, dizlerinin üstüne koyuyor. Korur gibi. Bir babanın yapabileceği tek şey buymuş gibi: bir dosyayı tutmak.'],
      [N, 'Su’nun telefonunun kılıfında yıldız sticker yerinde. Bir köşesi kalkık. Su onu bu sefer kaldırıp bastırmıyor. Elleri iki yanında, açık.'],
      [N, 'Koridorun sonundaki kapı açılıyor. Gülay Hoca. Gri ceket, kalemle tutturulmuş topuz, elinde bir dosya. Durumu görüyor. Kapı eşiğinde bekliyor. Bir şey demiyor.'],
      [N, 'Su anonim_1903 hesabını açıyor. Ayarlar. Hesabı sil. Uyarı. Basıyor. Ekran dönüyor. “Hesabınız silindi.” Telefonu cebine koyuyor. Sonra ellerini yüzüne kapatıyor.'],
      [N, 'Herkes sana bakıyor. Ekin, Haydar Bey, Su, Gülay Hoca. Bu hikâyede bir ismi ilk kez yüksek sesle duyan herkes. Ne yapacaksın?']],
      ipucu: 'Su’nun itirafı bir koridorda kaldı. Onu Ekin’e bırakmak, Su’yu korumak ya da itirafı bütün kampüsle paylaşmak; Su’nun bundan sonraki hayatını belirler.',
      choices: [
        { t: 'Ekin’e dön: “Senin hikâyen. Sen ne istersen o.”', to: 'j2', set: 'su_ekine', guven: { ekin: +1 } },
        { t: 'Su’nun yanına geç: “Korkmuştu. Hepimiz bir yerde korktuk.”', to: 'j2', set: 'su_savun', guven: { su: +1, ekin: -1 } },
        { t: '“Bunu herkes bilmeli. Bir ay boyunca herkes Ekin’i bildi. Şimdi de Su’yu bilsin.”', to: 'j2', set: 'su_ifsa', guven: { su: -2, baris: -1 } }] },

    j2: { set: 'okul', on: ['gulay', 'ekin', 'haydar'], lines: [
      [N, 'Ekin sana bakıyor. Sonra Su’ya. “Git” diyor Su’ya, nazikçe. “Bugün benim dilekçem var. Yarın bir kahve içelim. Moda Kahve’de değil. Fırında.” Su başını sallıyor, gidiyor. Koridorun sonunda bir kez dönüp bakıyor.', 'su_ekine'],
      [N, 'Su’nun yanına geçiyorsun. Su şaşırıyor; sonra omzunu omzuna yaslıyor, bir saniye. Ekin bunu görüyor. Bir şey demiyor. Ama dosyasını alırken gözlerini senden kaçırıyor. Su “Teşekkür ederim” diyor, fısıltıyla, ve gidiyor.', 'su_savun'],
      [N, 'Koridor susuyor. Su sana bakıyor. Bir şey kırılıyor yüzünde. Telefonunu kaldırıyor, sana gösteriyor: kendi hesabı. Altı bin takipçi. Ekranda bir taslak açıyor, yazıyor: “Ekin’i ihbar eden bendim.” Paylaşıyor. Gözlerinin içine bakarak. “Oldu mu?” diyor. Gidiyor. Ekin arkasından bakıyor; yüzünde bir zafer yok.', 'su_ifsa'],
      [N, 'Komisyon odasına girmeden önce Haydar Bey Ekin’in yakasını düzeltiyor. Montun sökük kolunu içe katlıyor, görünmesin diye. Ekin itiraz etmiyor. Bir yıldır kimse yakasını düzeltmemiş.'],
      [N, 'Komisyon odası. Uzun bir masa, üç sandalye bir yanda, iki sandalye öbür yanda. Masanın başında Gülay Hoca, yanında iki öğretim üyesi. Pencerenin önünde bir saksı. Kurumuş bir sardunya.'],
      [N, 'Masanın üstünde bir sürahi su, beş bardak. Kimse su içmiyor. Haydar Bey bardaklardan birini kendine doğru çekiyor, sonra geri itiyor. Burada bir şey almaya hakkı olup olmadığını bilmiyor gibi.'],
      [N, 'Gülay Hoca dosyayı açıyor. Dilekçe. Ekler. Annenin hastane çıkışı. Babanın işten çıkarılma yazısı. Vakfa ödeme planı. Dekontlar, tarih sırasıyla. Kırk bir haftanın ilk sayfaları.'],
      ['gulay', 'Ekin Aydemir. Bahar yarıyılında kayıt dondurma, güzde yenilememe. Burs kurumuna bildirilmemiş bir dönem. Ve bir geri ödeme planı. Kendiliğinden. Kimse istemeden.'],
      [N, 'Kırmızı kalemi elinde. Kâğıdın kenarında küçük bir kırmızı nokta bırakıyor. Sonra kalemi bırakıyor.'],
      [N, 'Öğretim üyelerinden biri, yaşlı, beyaz sakallı, ödeme planına bakıyor. Gözlüğünün üstünden Ekin’e. “Bu planı kim hazırladı?” diye soruyor. “Ben” diyor Ekin. “Bir fırında. Gece üçte. Hesap makinesiyle.” Adam bir şey yazıyor. Yazdığını kimse görmüyor.'],
      ['gulay', 'Komisyon dilekçeleri okur. Ama bazen bir tanık ister. Bu öğrenciyi bu süreçte tanıyan biri. Bir hoca değil. Bir aile değil. Biri.'],
      [N, 'Gülay Hoca sana bakıyor. Bankta, ağaçların altında, sınav kâğıtlarının yanında konuştuğunuz gün gibi. “Kaktüslü öğrenci” demiyor bu sefer. Adını söylüyor.'],
      [N, 'Haydar Bey sandalyesinde dimdik. Elleri dizlerinde. Ekin’in eli masanın altında, babasının elinin yakınında, değmeden. Ne söyleyeceksin?']],
      ipucu: 'Komisyon bir tanık istiyor. Neyi anlattığın, Ekin’in bu odadan nasıl çıkacağını değiştirir.',
      choices: [
        { t: '“Gece yarısından sabah altıya fırında çalışıp, molalarda ders çalıştığını gördüm. Battaniyesini, notlarını.”', to: 'j2b', set: 'tanik_gece', guven: { ekin: +1 } },
        { t: '“Mavi defterini gördüm. Vakfın her kuruşu orada, ‘Benim değil’ diye. Hiç dokunmamış.”', to: 'j2b', set: 'tanik_defter', guven: { ekin: +1 } },
        { t: '“Ben anlatmayayım. Babası burada. O anlatsın.”', to: 'j2b', set: 'tanik_baba', guven: { ekin: +1, nurten: +1 } }] },

    j2b: { set: 'okul', on: ['mudur', 'nurten', 'ekin'], lines: [
      [N, 'Anlatıyorsun. Fırının arka odası, un çuvalları, katlanmış battaniye, taburenin üstündeki kitap, kenarlarda “Final. Sorulabilir. Hocaya sor.” Gülay Hoca dinlerken bir şey yazmıyor. Sonra “Hocaya sor” diye tekrarlıyor. “Bana sordu. Bir koridorda. Adını sormamıştım.”', 'tanik_gece'],
      [N, 'Anlatıyorsun. Kırmızı satırlar. “Benim değil.” Eve, Bana, Vakfa. Kırk bir hafta. “Belki”nin altındaki iki çizgi. Gülay Hoca gözlüğünü çıkarıyor. Yanındaki öğretim üyesi bir şey not ediyor, sonra not ettiğinin üstünü çiziyor.', 'tanik_defter'],
      [N, 'Haydar Bey boğazını temizliyor. Konuşmaya başlıyor. Köy, fabrika, diyaliz, bir pasta. “Bu çocuk bir yıl her pazar bana ‘burs yattı’ dedi” diyor. “Ben inandım. Ama yalan değildi. Burs yattı. Sadece Ekin’in sırtına yattı.” Gülay Hoca kalemini bırakıyor.', 'tanik_baba'],
      [N, 'Pencerenin önündeki kurumuş sardunyaya bir an bakıyor Gülay Hoca. “Bunu da kurutmuşum” diyor, kimseye. “Ankara’dan beri değişmedim.” Sonra Ekin’e dönüyor.'],
      [N, 'Gülay Hoca dosyayı kapatıyor. “Komisyon bahar yarıyılında yeniden başlamayı uygun görmüştür” diyor. “Vakıfla yazışma fakültemiz üzerinden yapılacak. Ödeme planı ekte.” Kırmızı kalemle bir imza. Sonra, kimse görmeden, imzanın yanına küçük bir kaktüs.'],
      [N, 'Komisyon odasının kapısı açılıyor. Koridorda Ekin’in elinde imzalı karar. Haydar Bey kâğıda bakıyor, okuyamıyor, gözlüğünü bulamıyor, yine de bakıyor. Kâğıdı iki eliyle tutuyor; pasta kutusunu tuttuğu gibi.'],
      [N, 'Koridorun başında iki kişi bekliyor. Kravatı gevşek, kolunun altında bir dosya: Cengiz Bey. Yanında, topuzu kalemle tutturulmuş, elinde bir termos: Nurten Abla. Nurten Abla danışmadan ilk kez gündüz ayrılmış olmalı.'],
      ['mudur', 'Tebrikler. Duydum. Gülay Hoca aradı. Ama benim bir dosyam var. Kayıt denetiminin on günü bugün doluyor. Bekleme listesinde kırk iki kişi. Kırk birinci sıradaki çocuk bu sabah bana üç kere mail attı.'],
      [N, 'Dosyayı açıyor. Bir form. “Yatak tahsisi. C Blok, 214, pencere tarafı.” Altında boş bir imza yeri. Cengiz Bey kalemini çıkarıyor. Ucunu kâğıda koymuyor.'],
      ['mudur', 'Ekin bahara kadar öğrenci değil. Kurallara göre yatak gider. Kurallara göre. Otuz yıl önce bir oda arkadaşım gitti, yatağı ertesi gün doldu. Kimse sormadı. Ben de sormadım.'],
      [N, 'Nurten Abla termosu açıyor, bir bardak dolduruyor, Cengiz Bey’e uzatıyor. Cengiz Bey alıyor. İçmiyor. Nurten Abla sana bakıyor. Bir şey söylemiyor. Bir şey söylemeni bekliyor.'],
      [N, 'Ekin dilekçesini göğsüne bastırmış, sana bakıyor. Pencere tarafı. Profesör’ün pervazı. Akşam yedi ile on bir arasındaki o oda arkadaşlığı. Ne diyeceksin?']],
      ipucu: 'Bir yatak, bir kural, kırk iki kişi. Ne istediğin, Ekin ocakta döndüğünde nereye döneceğini belirler.',
      choices: [
        { t: '“Ocağa kadar boş kalsın. Kırk birinci sıradakine ben yazarım, anlatırım. Bir dönem.”', to: 'j3', set: 'yatak_tut', guven: { ekin: +1 } },
        { t: '“Kural kural. Yatağı verin. Ekin dönünce sıraya girer. Herkes gibi.”', to: 'j3', set: 'yatak_birak', guven: { ekin: -1 } },
        { t: 'Nurten Abla’ya dön: “Siz ne diyorsunuz? On iki yıldır bu kapıdasınız.”', to: 'j3', set: 'yatak_nurten', guven: { nurten: +1, ekin: +1 } }] },

    j3: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], lines: [
      [N, 'Cengiz Bey kalemi kapatıyor. “Bir dönem” diyor. “Yazarsan, ben de altına imza atarım. İkimizin cürmü.” Ekin’e dönüyor. “Ocak. Ayın biri. Kartın hazır olsun.” Nurten Abla termosunu kapatıyor, gülümseyerek.', 'yatak_tut'],
      [N, 'Cengiz Bey sana uzun uzun bakıyor. Sonra başını sallıyor. “Dürüst” diyor. “Kurallar dürüstlüğe pek bir şey vermez.” Formu imzalıyor. Ekin bir şey demiyor. Ama dosyasını göğsüne biraz daha bastırıyor. “Herkes gibi” diye tekrarlıyor. “Tamam.”', 'yatak_birak'],
      [N, 'Nurten Abla bardağı Cengiz Bey’in elinden geri alıyor, kendi içiyor. “Cengiz Bey” diyor. “Otuz yıl önce kimse sormadı dedin. Bugün ben soruyorum. Ocağa kadar o yatağı ben bekletirim. Danışmada. Kayıt defterinde. Kırk birinci çocuğa da ben çay veririm, anlatırım.” Cengiz Bey kalemi cebine koyuyor. “Sen bilirsin Nurten Hanım” diyor. “Hep sen bildin zaten.”', 'yatak_nurten'],
      [N, 'Öğleden sonra. Moda. Sabah Fırını. Tabela “Kapalı”ya çevrilmiş; Remzi Usta günün ortasında kapatmış. İçeride fırının ağzından kızıl bir ışık, tezgâhta bir tepsi simit, radyoda Sarp’ın eski bir program tekrarı.'],
      [N, 'Takvim. Bu ayın sayfası. Son iki haftanın kutuları boştu. Bugünün kutusunda Remzi Usta’nın kurşun kalemiyle iki harf: “E. H.” Yan yana.'],
      [N, 'Remzi Usta, Haydar Bey, Ekin. Ve sen. Kedi Hamur tezgâhın ortasında, kuyruğu tepsinin kenarında.'],
      [N, 'Radyoda Sarp’ın eski programının tekrarı. Bir dinleyici mesajı: “Babamla iki yıldır konuşmuyorum, bu şarkıyı ona istiyorum.” Sarp’ın sesi: “Neden?” Dinleyici: “Çünkü o da dinliyor, biliyorum.” Remzi Usta radyonun sesini biraz açıyor.'],
      [N, 'Haydar Bey tezgâhın bir ucunda, Ekin öbür ucunda. Aralarında tezgâh. Üç metre. Gerçekten üç metre. Remzi Usta ölçmüş gibi.'],
      [N, 'Ceketinin cebindeki kahverengi zarfı çıkarıyorsun. Ekin sana zamanını bırakmıştı. Zaman bu. Zarfı tezgâha, ikisinin ortasına koyuyorsun.', 'zarf_tut'],
      [N, 'Ekin montunun cebinden kahverengi zarfı çıkarıyor. Elleri titriyor. Zarfı tezgâhın üstüne, babasına doğru itiyor. Bir metre. Sonra duruyor.', 'zarf_geri'],
      [N, 'Haydar Bey ceketinin iç cebinden açılmış zarfı çıkarıyor. Okumuş. Bir haftadır göğsünde. Zarfı tezgâhın üstüne koyuyor. Sonra cebinden bir kâğıt daha çıkarıyor. Katlanmış, yeni. Kendi el yazısı, iri, eğri. “Kafamdaki mektup. Yazdım. Pansiyonda. Dört kere.”', 'babama_verdi'],
      [N, 'Ekin’in mektubundan bir cümle, Haydar Bey’in sesiyle, tezgâhın üstünde: “Baba, ben bir yıl boyunca hem okudum hem okumadım. Hem doktor olacağım hem olmayabilirim. Ama ben hep senin çocuğundum. Bir tek bunda yalan yok.”'],
      [N, 'Haydar Bey’in kendi kâğıdından bir cümle, Ekin’in sesiyle; Ekin okuyor, babası dinliyor: “Yavrum, ben de bir fırında çalıştım. Utandım, söylemedim. Sen utanma. Ben utanmayı sana miras bırakmak istemiyorum. Bir tek tarla kalsın sana. Bir de martılar.”'],
      [N, 'Remzi Usta fırının kapağını açıyor, bir tepsi simit çıkarıyor. Sıcak. Hiçbir şey söylemiyor. Birini kâğıda sarıp kenara koyuyor. Her sabahki gibi. Fazladan bir simit. Kime olduğu belli.'],
      [N, 'Ekin tezgâhın bir ucunda. Haydar Bey öbür ucunda. İkisi de kıpırdamıyor. Remzi Usta sana bakıyor; bir kaşını kaldırıyor. Ne yapacaksın?']],
      ipucu: 'Üç metre. Bu yürüyüşü onlar yapacak. Senin yerin neresi: kapının dışı mı, tezgâhın başı mı, fırının arkası mı?',
      choices: [
        { t: 'Remzi Usta’ya başınla kapıyı göster. İkiniz dışarı çıkın. Kapıyı kapat.', to: 'j3b', set: 'firin_cik', guven: { ekin: +1 } },
        { t: 'Kal. Tezgâhın yanında, sessiz. Tanık ol.', to: 'j3b', set: 'firin_kal' },
        { t: 'Remzi Usta’nın uzattığı önlüğü al, arkaya geç, hamura başla. Onlara zaman ver.', to: 'j3b', set: 'firin_onluk', guven: { ekin: +1 }, toast: 'Remzi Usta önlüğün ipini arkandan bağladı.' }] },

    j3b: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], next: 'j4', lines: [
      [N, 'Kapının önünde Remzi Usta’yla duruyorsunuz. Camın buğusunun arkasından iki gölge. Bir tanesi yürüyor. Hangisi, göremiyorsun. Sonra iki gölge bir oluyor. Remzi Usta bıyığını siliyor. “Un” diyor. “Göze un kaçtı.”', 'firin_cik'],
      [N, 'Kalıyorsun. Ekin bir adım atıyor. İki. Haydar Bey de. Ortada buluşuyorlar, tezgâhın başında, kedinin üstünde. Hamur ikisinin arasından kaçıyor. Haydar Bey Ekin’in kısa saçlarına elini koyuyor. “Yamuk kesmişsin” diyor. Ekin gülüyor ve ağlıyor, ikisi aynı anda.', 'firin_kal'],
      [N, 'Arka odada hamura başlıyorsun. Remzi Usta yanında, ellerinle hamurun arasına un serpiyor. Ön taraftan sesler geliyor; bir sandalye, bir kahkaha, bir hıçkırık. Remzi Usta “Dinleme” diyor. “Hamuru dinle.” Hamur avuçlarının altında yumuşuyor. Bir saat sonra Ekin arka odaya geliyor, gözleri kırmızı, kollarını sıvıyor, yanına geçiyor. Hiçbir şey söylemiyor. Birlikte yoğuruyorsunuz.', 'firin_onluk'],
      [N, 'Saat dört. Fırının içi sıcak, camı buğulu. Haydar Bey bir tabureye oturmuş, Remzi Usta’nın uzattığı önlüğü dizlerine sermiş. Bir hamur topağını avuçlarının arasında yuvarlıyor. Beceremiyor. Hamur avucuna yapışıyor. Gülüyor.'],
      ['haydar', 'Kırk yıl önce bu işi yapardım ben. Unuttum. Eller unutmaz derler, yalan. Eller her şeyi unutur. Sadece yüz hatırlar.'],
      [N, 'Ekin babasının avucundaki hamuru alıyor, iki eliyle bir kez katlıyor, bir kez bastırıyor, babasına geri veriyor. Hamur şimdi pürüzsüz. Haydar Bey hamura bakıyor, Ekin’e bakıyor. Bir şey diyecek; demiyor. Hamuru tezgâha koyuyor, yanına Ekin’in hamurunu koyuyor. İki topak yan yana.'],
      [N, 'Remzi Usta iki topağı alıp fırına sürüyor. “Bunları ben pişiririm” diyor. “Adlarını da koyarım. Biri Baba, biri Doktor. Hangisi hangisi, sormayın.”'],
      [N, 'Haydar Bey’in telefonu titriyor. “Hanım.” Bu sefer açıyor, hoparlöre alıyor. Bir kadının sesi, yorgun, kısık, ama gülüyor. “Haydar, Ekin yanında mı?” Ekin telefona eğiliyor. “Anne.” Kadının sesi bir an kesiliyor. Sonra: “Pastanın kreması akmış mıydı? Söyle, akmış mıydı?”'],
      [N, 'Ekin gülüyor. “Akmıştı anne. Çok güzeldi.” Bir yalan. Ya da değil. Krema akmıştı; pasta güzeldi. İkisi birden doğru olabilir.'],
      [N, 'Fırının ağzından iki küçük ekmek çıkıyor. Biri biraz yamuk. Remzi Usta yamuk olanı Haydar Bey’e, düz olanı Ekin’e veriyor. Haydar Bey yamuk olanı Ekin’inkiyle değiştiriyor. Hiçbir şey demeden. Ekin hiçbir şey demeden kabul ediyor.'],
      [N, 'Dışarıda Moda’nın sokağı kararıyor. Kepengin önünde biri duruyor, camdan bakıyor. Su. Bir an. Sonra yürüyor. İçeri girmiyor. Ama durdu. Baktı.']] },

    j4: { set: 'bahce', mood: 'safak', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Moda’dan kampüse dönüş. Vapur. Güvertede martılar. Cebinde Remzi Usta’nın sardığı bir simit. Fazladan. Martılara atmıyorsun. Saklıyorsun.'],
      [N, 'Akşamüstü. Kampüsün büyük çimi. Güneş alçak ve turuncu. Grubun ağacı. Ağacın altında iki kişi, aralarında bir metre. Ilgaz ve Sarp.'],
      [N, 'Çimlerin üstünde öğrenciler battaniyelerini topluyor. Güneş battıkça çim soğuyor. Birisi gitarında bir şarkı çalıyor; Gece Yarısı Treni değil, başka bir şarkı. Herkes bir şarkı biliyor bu kampüste.'],
      [N, 'Ilgaz’ın kucağında ayakkabı kutusu. Kenarları bantlı. “Açma. Ciddiyim.” Sarp’ın elinde iki kâğıt bardak. Üstlerine keçeli kalemle bir şey yazılmış. Birinde 214.'],
      [N, 'Bu sabah Ilgaz’ın omzuna yaslanmıştın. Termosun dibindeki son çay. Ilgaz bütün gün o çayın sıcaklığını taşımış gibi.', 'sabah_ilgaz'],
      [N, 'Bu sabah Sarp’la kantinin açılmasını beklemiştin. Bir saat. Sadece oturarak. Sarp bütün gün bunu düşünmüş gibi.', 'sabah_sarp'],
      [N, 'Bu sabah yalnız yürümüştün. İkisi de anlamıştı. İkisi de bugün yine buradalar. Anlamak gitmek demek değilmiş.', 'sabah_yalniz'],
      [N, 'Mutfakta Ilgaz’ın adını yanlış yere koymuştun. Ilgaz bunu unutmadı. Ama kutuyu getirdi.', 'suc_ilgaz'],
      [N, 'Mutfakta Sarp’ın adını yanlış yere koymuştun. Sarp bunu unutmadı. Ama iki bardak getirdi.', 'suc_sarp'],
      [N, 'Ilgaz’a çimlerde bir kere bir şey yazdığını söylemiştin, göndermediğin. Ilgaz kutuyu dizinde tutarken bunu soruyor gözleriyle. Hâlâ.', 'mektup_itiraf'],
      [N, 'Sarp’la bir iddiaya girmiştin. Finalden yetmiş. Sarp bardağın birini sana uzatırken “Daha üç hafta var” diyor. “Ama ilk kahveyi ben ısmarlıyorum. Avans.”', 'radyo_iddia'],
      [N, 'Ağacın dalında bir karga. Başını yana yatırmış, üçünüze bakıyor. Gözlüklü gibi. Ilgaz kargaya bakıyor, gülüyor. “Profesör” diyor. Ekin’in hikâyesini Sarp’tan duymuş olmalı. Ya da senden.'],
      ['sarp', 'Bu gece canlı yayındayım. Bir aydır ilk kez. Konuk yok. İstek yok. Sadece bir şarkı. Gece yarısı. Dinlersen bilirim.'],
      [N, 'Ilgaz’ın montunun cebinden o yıpranmış kâğıdın köşesi görünüyor yine. Bantlanmış. Kutunun içinde değil, cebinde. Sekiz yıl önce yazılmış ilk mektup; Ilgaz onu kutuya hiç koymamış, hep üstünde taşımış.'],
      [N, 'Sarp kulaklığını boynundan çıkarıp elinde sarıyor. Telini parmağının etrafına dolayıp açıyor. Yurt kapısındaki o geceki gibi. İkisi de bir şey söylemek için bir şeyle oynuyor.'],
      ['ilgaz', 'Ben bu kutuyu bugün sana vermeye geldim. Ya da vermemeye. Hâlâ bilmiyorum. Sekiz yıl. Bir tane daha yazdım bu sabah. En üstte.'],
      [N, 'İkisi de birbirine bakıyor. Sonra sana. Kıskanç değiller. Garip bir şekilde, ikisi de birbirine iyi şans diler gibi. Güneş ağacın arkasına iniyor. Ne yapacaksın?']],
      ipucu: 'Bu akşam iki kapı aralık. Birini açmak öbürünü kapatmaz, ama bir şeyi söyler. İkisine de dostça el uzatmak da bir cevap.',
      choices: [
        { t: 'Ilgaz’ın yanına otur, ellerini kutunun kapağına koy: “En üsttekini oku. Sesli.”', to: 'j5', set: 'kutu_ac', guven: { ilgaz: +2 } },
        { t: 'Sarp’ın bardağını al: “Gece yarısı. Stüdyoda olacağım. Dinlemeyeceğim; yanında olacağım.”', to: 'j5', set: 'radyo_git', guven: { sarp: +2 } },
        { t: 'İkisinin ellerini birden tut: “Bu ay ikiniz de benim yanımdaydınız. Bunu unutmayacağım.”', to: 'j5', set: 'ikisi_dost', guven: { ilgaz: +1, sarp: +1 } }] },

    j5: { set: 'kafe', mood: 'gece', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Ilgaz kapağı açıyor. En üstteki zarf. Bu sabahın tarihi. Açıyor. Okumaya başlıyor, düz bir sesle; sonra ses düz olmaktan çıkıyor. Cümlenin ortasında duruyor. “Gerisini sen oku” diyor. “Sonra. Yalnızken.” Kutuyu kapatıyor ama bandı yapıştırmıyor. Sarp kalkıyor, Ilgaz’ın omzuna bir kez vuruyor. “İyi program” diyor. Gidiyor.', 'kutu_ac'],
      [N, 'Sarp bardağı sana veriyor. Gülümsüyor; radyo gülümsemesi değil, kütüphanedeki gülümseme. “Gece yarısı” diyor. Ilgaz kutuyu kucağında tutuyor. Sana bakıyor. Sonra kutuyu yere, ağacın dibine bırakıyor. “Yine beklerim” diyor. “Bekleme konusunda iyiyim.” Sesi kırılmıyor. Ama eli kutunun kapağında.', 'radyo_git'],
      [N, 'İkisinin ellerini tutuyorsun. Ilgaz’ınki sıcak, Sarp’ınki soğuk. Bir süre öyle oturuyorsunuz, üçünüz, bir ağacın altında. Sonra Sarp gülüyor. “Bu bir program olsa” diyor, “adı Üç Kişilik Battaniye olurdu.” Ilgaz da gülüyor. Kutu kapalı kalıyor. Bardaklar dolu kalıyor.', 'ikisi_dost'],
      [N, 'Gece. Kantin. Kapanmak üzere. Semaver kısılmış. Grubun masası. Dört sandalye. Dördü de dolu. İlk kez iki haftadır.'],
      [N, 'Masanın ortasında, peçetelikte, bir peçete. Üstüne biri, Sarp olmalı, akşamüstü uğrayıp bir şey yazmış: “Gece yarısı. 98.4. Dinlemeyin. Ya da dinleyin.” Barış peçeteyi alıp okuyor, katlayıp cebine koyuyor.'],
      [N, 'Barış’ın önünde bir tencere. Nohutsuz. Su’nun önünde bir kahve, buzlu değil, sade. Ilgaz’ın önünde bir çay. Senin önünde, yine, bir çay; birisi, kim olduğu belli değil, içine bir şeker atmış.'],
      [N, 'Barış dün gece hesabı silmişti. Telefonunda boş bir ekran. “Bu hesap mevcut değil.” Barış o ekrana bakıp gülüyor. “Kampüs bugün çok sessizdi” diyor. “Kimse kimseyi konuşmadı. Sıkıcı. Güzel.”', 'hesap_sil'],
      [N, 'Barış’ın son gönderisinin altında on iki bin yorum. Kendi adıyla. Barış telefonunu masaya koyuyor, ekranı aşağı. “Bugün üç kişi bana kantinde pilav getirdi” diyor. “Nohutlu. İntikam herhâlde.”', 'itiraf_gonderi'],
      [N, 'Cebindeki peçete. Bir yüzünde 03:17, öbür yüzünde bir şifre. Barış ona bakıyor. “Ne yapacaksın?” diye soruyor. Bilmiyorsun. Henüz.', 'sifre_aldi'],
      [N, 'Su’nun gözleri kızarmış ama gülümsüyor. Sabah koridorda bir şey bıraktı. Hafiflemiş. Kılıfındaki yıldız sticker yok artık; yerine bir kaktüs çıkartması yapıştırmış. Ekin vermiş olmalı.'],
      [N, 'Kantindeki birkaç öğrenci masaya bakıyor. Fısıldaşıyorlar. “Fısıltı’nın sahibi.” “Ekin’i yazan kız.” “Sekiz yıl.” “Elli beş.” Masadaki kimse başını kaldırmıyor. Barış pilavı tabaklara bölüyor. Dört tabak, eşit.'],
      [N, 'Semaverin başındaki kadın bir tepsi çay getiriyor, sormadan. Dört bardak. “Kapanmadan” diyor. “Bu masa bir aydır boştu. Bugün dolmuş. Benden.”'],
      ['su', 'Teyzemi kantine getirmek istiyorum bir gün. Esenyurt’tan. İki otobüs, bir metrobüs. Ona burayı göstermek istiyorum. Nişantaşı değil. Burası.'],
      ['baris', 'Ben bir şey önereceğim, gülmeyin. Bir hesap. Yeni. Ama sırlar için değil. İyi şeyler için. Kimse kimseyi yazmaz. Herkes birinin iyi bir şeyini yazar. Nurten Abla’nın çayı. Remzi Usta’nın fazladan simidi. Adı... bilmiyorum. Güzel Fısıltılar.'],
      [N, 'Ilgaz gözlerini deviriyor. Su gülüyor. Barış yüzünü elleriyle kapatıyor. “Biliyorum, biliyorum” diyor. “Ama bir şey yapmam lazım. Gece üçte uyanığım hâlâ. Bir şey yapmam lazım.”'],
      [N, 'Su telefonunu masaya koyuyor. Ekranda kendi hesabı. “su.nisantasi.” Altı bin takipçi. Profil fotoğrafını değiştiriyor: Moda Kahve’nin önlüğü, isim kartı. Adı değiştiriyor: “su.esenyurt.” Takipçi sayısı birkaç saniyede biraz düşüyor. Su gülüyor.'],
      [N, 'Masadaki herkes sana bakıyor. Ne diyeceksin?']],
      ipucu: 'Barış bir şey öneriyor. Onu desteklemek, artık hiçbir hesap olmamasını istemek ya da sadece Barış’ın yanında olmak; bu grubun geceleri neye dönüşeceğini belirler.',
      choices: [
        { t: '“Güzel Fısıltılar. Ben de yazarım. İlk gönderi benden.”', to: 'j5b', set: 'grup_hesap', guven: { baris: +2 } },
        { t: '“Hiçbir hesap olmasın. Bir süre. Sadece bu masa olsun.”', to: 'j5b', set: 'grup_kapat', guven: { ilgaz: +1, su: +1 } },
        { t: 'Barış’ın tenceresinden bir kaşık al: “Önce pilav. Sonra fısıltı.”', to: 'j5b', set: 'grup_baris', guven: { baris: +1 } }] },

    j5b: { set: 'oda', mood: 'gece', on: ['nurten', 'ekin'], next: 'j6', lines: [
      [N, 'Barış gözlerini kocaman açıyor. “Gerçekten mi?” Su telefonunu çıkarıyor. “Logoyu ben yaparım” diyor. Ilgaz iç çekiyor ama laptopunu açıyor. “Şifreyi bu sefer ben koyarım” diyor. “Ve kimseye vermem.”', 'grup_hesap'],
      [N, 'Barış bir süre sessiz. Sonra başını sallıyor. “Tamam” diyor. “Bu masa.” Telefonunu ters çeviriyor. Su da. Ilgaz zaten çevirmiş. Sen de. Dört telefon, ekranları aşağı, bir masanın üstünde. Kantinin ışıkları sönmeye başlıyor.', 'grup_kapat'],
      [N, 'Bir kaşık alıyorsun. Barış kaşığına bakıyor, sonra sana. “Nasıl?” “İyi.” “Gerçekten mi?” “Gerçekten.” Barış defterini çıkarıp bir şey yazıyor. “214: nohutsuz, tereyağlı. Sordum.”', 'grup_baris'],
      [N, 'Saat 23:40. 214’ün kapısı çalıyor. Üç kez, kısa kısa. Nurten Abla’nın vuruşu. Açıyorsun. Nurten Abla eşikte, elinde katlanmış bir yorgan. Arkasında Ekin, sırt çantası omzunda.'],
      ['nurten', 'Saniye yolladı. Kuzguncuk soğuktur dedim ya. Yurt da soğuktur. Bu yorganı annemiz dikmişti. Kırk yıldır sandıkta. Ekin’in üstüne yakışır.'],
      [N, 'Yorganı Ekin’in yatağına seriyor. Köşelerini askeri bir düzgünlükte topluyor. Ekin’in toplama şekli. Nurten Abla bunu bir yıl boyunca her sabah kapıdan görmüş olmalı.'],
      ['nurten', 'Bir gece. Yine bir gece. Kural benim. Ama bu son kural esnetişim bu dönem. Bundan sonrası Cengiz Bey’in dosyasında.'],
      [N, 'Kapıdan çıkarken duruyor. Pervaza bakıyor. Profesör ve yavrusu. Gülümsüyor. “Kaktüs yavrular, bilir misin?” diyor. “Bir şeyden korkunca. Kurursa, ölmeden önce yavrular. Bu kaktüs korkmuş biraz bu dönem. Ama ölmemiş.”'],
      [N, 'Kapıyı kapatıyor. Merdivende ayak sesleri. Yavaş. Basamakları sayıyor gibi. Ekin çantasını yatağın ucuna bırakıyor. Yorganın kenarına dokunuyor. Annesinin değil, birinin annesinin diktiği bir yorgan.'],
      [N, 'Ekin ısıtıcıyı dolabın arkasından çıkarıyor. İki bardak. Seninkine bir şeker. Bir kere sordu, bir daha sormadı. Bu odada bazı şeyler hiç değişmeyecek.']] },

    j6: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Gece. 214. Saat 03:10. Masa lambası. Pervazda Profesör ve yavrusu. Mavi defter masada. Ve Ekin’in yatağında, ilk kez iki haftadır, Ekin.'],
      [N, 'Bir gece için daha döndü. Nurten Abla izin verdi. “Kural benim” dedi yine. Bu sefer güldü. Kapıyı aralık bırakmıştın bir gece önce; bu gece Ekin o kapıdan girdi.', 'kapi_aralik'],
      [N, 'Ekin yatağın kenarında oturuyor. Çıplak ayakları parkede. Parke soğuk. Ayaklarını çekmiyor. Elinde bir çay bardağı; seninkine bir şeker atılmış.'],
      [N, 'Ekin’in sırt çantasının ağzı açık. İçinde bir önlük, unlu, katlanmış. Bir moleküler biyoloji kitabı, kenarlarında üç renk. Bir de küçük bir saksı, boş. Bir şey taşımak için getirilmiş bir saksı.'],
      ['ekin', 'Babam yarın köye dönüyor. Annem bekliyor. Benim dilekçem kabul edildi. Bahar. Ocakta dönebilirim. Ya da bir dönem daha annemin yanında kalırım. Ya da Remzi Usta’nın gece vardiyasında kalırım, gündüz okula giderim. Üç yol var. Hepsi doğru. Hepsi zor.'],
      [N, 'Köy telefonunda Mehmet Amca’ya Ekin’i anlatmıştın. Bugün köyün grubunda Ekin’in gazete fotoğrafı yeniden dolaşıyor. Altında “Gururumuz.” Ekin bunu okudu. Telefonu yatağın üstünde, ekranı yukarı.', 'koy_savun'],
      [N, 'Ekin’in telefonunda bir mesaj, babasından, gece yarısı: “Pansiyondayım. Yarın sabah otobüs. Annene ekmeği götürüyorum, yamuk olanı. Sen bize ne zaman gelirsen gel. Tarla bekler. Martılar da.” Ekin mesajı sana gösteriyor. Sonra telefonu ters çeviriyor.'],
      [N, 'Saat 03:16. Telefonlar sessiz. Fısıltı yok artık; ya da var, başka bir şekilde. Odada iki kişi var ve ikiniz de uyanık olduğunuzu biliyorsunuz. İlk geceki gibi. Ama bu sefer kimse çantasını toplamıyor.'],
      [N, 'Ekin çayından bir yudum alıyor. Yüzünü buruşturuyor; çok sıcak. Yine de içiyor. “Fırında bu saatte hamur kabarır” diyor. “Gece üçte. Hamur kabarırken fırın susar. Usta da susar. Ben o sessizliği severdim. Burada da aynı sessizlik var.”'],
      [N, 'Pencereden bir ışık geçiyor. Bahçede bir güvenlik görevlisi, fener. Banktaki kediye bakıyor, kedi ona bakıyor. Görevli yürüyor. Kedi kalıyor.'],
      ['ekin', 'Biliyor musun, bu odanın anayasasının dördüncü maddesini sen yazdın. Ya da yazmadın. Ben hep düşündüm, sen olsan ne yazardın. Şimdi biliyorum.'],
      [N, 'Ekin elini yorganın üstünde gezdiriyor. Kenarlarındaki dikiş izleri. “Saniye Hanım bana mantı yapmayı öğretti” diyor. “On yıldır kimseye bir şey öğretmemiş. Ben öğrendim. Kötü yapıyorum. Ama yapıyorum.”'],
      [N, 'Pervazdaki küçük yavruya bakıyor. “Adını koydun mu?” Daha koymadın. Ekin bekliyor; sonra omuz silkiyor. “Asistan” diyor. “Profesör’ün asistanı.” Gülüyor. Sen de.'],
      [N, 'Ekin dolabın kapağını açıyor. 214 Anayasası. Kalemi alıp altına bir şey yazıyor. Sana göstermiyor. Kapağı kapatıyor.'],
      [N, 'Ekin yatağına uzanıyor. Yorganı çenesine kadar çekiyor. Gözlerini kapatmıyor. Tavandaki fosforlu yıldızlara bakıyor. “Biri düşmüş” diyor. Düşen yıldız masanın üstünde. Ekin kalkıp onu alıyor, tavana, eski yerine yapıştırmaya çalışıyor. Yetişemiyor. Yatağın üstüne çıkıyor. Yapıştırıyor. Yeşil yeşil yanıyor.'],
      [N, 'Saat 03:17. Pencerenin dışında bahçe karanlık. Banktaki kedi kapıya bakıyor. Bu gece kimseyi beklemiyor gibi; sadece bakıyor.'],
      [N, 'Telefonunda bir mesaj, Sarp’tan, gece yarısı: “Program bitti. Işığı kapatıyorum. Gelirsen açarım.” Bir mesaj, Ilgaz’dan: “Kutu ağacın dibinde değil. Kapının önünde. Açma, ciddiyim. Ya da aç.” Bir mesaj, Barış’tan: “Gece üçte uyanığım. Ne yapalım?” Bir mesaj, Remzi Usta’dan, sabit hattan: “Önlüğün asılı.”'],
      [N, 'Ve masada mavi defter. Ve cebinde, belki, bir peçete. Ve telefonunda, belki, altı bin kişiye ulaşacak bir boş sayfa. Ekin sana bakıyor. Kırk bir hafta. Dört kişi. Bir kaktüs ve yavrusu. Bu gecenin sonunda ne yapacaksın?']],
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
