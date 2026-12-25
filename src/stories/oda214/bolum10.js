import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Oda 214’te Biri Eksik · Bölüm 10 (final): "Herkesin Önünde"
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

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g10soguk (dekanlık koridoru, pembe kılıf); görev o10_kapi, yan o10_yan.
//   j3 süreli karar (varsayılan firin_kal). j4 bölündü (j4b: çimler). g10sohbet (sohbet): vapurda annen yazıyor -> g10_anne_bilir / g10_anne_bekler (j6'da anılır)
//   j5 bölündü (j5d: Barış'ın önerisi). g10masa: Barış, Su ve Ilgaz yeni hesabın adı için (uzun karşılıklı konuşma).
//   g10kanit (kanıt): Su'nun yeni hesabının ilk fotoğrafı "gerçek bir şey" olsun -> g10_su_gercek / g10_su_bekle (j6'da anılır)
//   j5b bölündü (j5c: yorgan serildi). g10sira (sıra): Nurten Abla'nın askerî yatak usulü -> g10_yatak_tam / g10_yatak_yarim (j6'da anılır)
//   Görev ödülü yalnızca j6'da son karardan önce bir ipucu satırı; sonlar, koşulları ve ödülleri değişmedi; dekanlık koridorundaki
//   isim düğümlerine (j0r, j0s, j0k, j0z) dokunulmadı. Geri çağrı: g6_bilezik (j5).
export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Gece üçte mutfakta Fısıltı Kutusu’nun sahibi ortaya çıktı.'],
    ['Barış hesabı sildi.', 'hesap_sil'],
    ['Barış kendi adıyla son bir gönderi attı.', 'itiraf_gonderi'],
    ['Hesabın şifresi cebinde, bir peçetenin arkasında.', 'sifre_aldi'],
    ['anonim_1903 yazdı: “Bugün saat onda. Dekanlığın önünde.”']],
  gorevler: [
    { id: 'o10_kapi', ad: 'Herkesin önünde', alt: 'Bugün bir koridorda, bir komisyonda, bir fırında herkes bir şey söyleyecek. Gece de bir kapı seçeceksin.',
      adimlar: [{ id: 'tanik', ad: 'Komisyonda tanık ol' }, { id: 'anne', ad: 'Vapurda annene cevap ver' }, { id: 'foto', ad: 'Su’ya gerçek bir fotoğraf bul' }, { id: 'yatak', ad: 'Nurten Abla’yla yatağı usulüyle yap' }], gerek: 3,
      odul: { set: 'o10_kapi', not: 'Son karardan önce bir ipucu seni bekliyor.' } },
    { id: 'o10_yan', ad: 'Yatak ve fırın', yan: true, alt: 'Bir yatak kurala, bir fırın iki babaya kaldı.',
      adimlar: [{ id: 'yatak', ad: 'Cengiz Bey’e yatak için bir şey söyle' }, { id: 'firin', ad: 'Fırında yerini seç' }],
      odul: { not: 'Ekin’in dolabındaki anayasaya bir madde eklendi: “Beşinci madde: yatak bekler.”' } }],
  nodes: {
    g10soguk: { set: 'okul', soguk: true, lines: [
      [N, 'Bir dekanlık koridoru. Bir bankta bir dosya, köşeleri hizalı.'],
      [N, 'Koridorun öbür ucundan hızlı adımlar. Pembe kılıflı bir telefon.'],
      [N, 'Biri bugün bir isim söyleyecek. Belki sen.']],
      next: 'j0' },

    j0: { set: 'okul', bolum: 'Bölüm 10 · Herkesin Önünde', on: ['ekin', 'haydar', 'su'], lines: [
      [N, 'Cuma, 09:52. Dekanlığın kapısı. Ekin’in hayatı on dakika sonra bu kapının arkasında bir masaya konacak.'],
      [N, 'Kapının önündeki bankta Ekin. Gri kapüşonlu yok bugün. Kolunun ucu sökük lacivert mont, dizlerinde mavi bir dosya.'],
      [N, 'Yanında taburcu olmuş Haydar Bey. Ceketi ütülü, düğmeler bu sefer doğru iliklenmiş. Kolunda serumdan kalma küçük bir bant.'],
      [N, 'Seni görünce fazla hızlı kalkıyor, Ekin kolundan tutup yavaşlatıyor. “İki yüz on dört!” diyor Haydar Bey ve sarılıyor. Üstünde pansiyon sabunu ve hastane kokusu.'],
      [N, 'Haydar Bey’in ceketinin iç cebinden bandı açılmış kahverengi bir zarfın köşesi görünüyor. Bir haftadır göğsünde taşıdığı zarf.', 'babama_verdi'],
      [N, 'Kahverengi zarf hâlâ senin cebinde, Ekin’in zamanı gelince sen ver dediği zarf. Ekin bir an önce senin cebine, sonra babasına bakıyor.', 'zarf_tut'],
      [N, 'Kahverengi zarf Ekin’in montunun cebinde ve Ekin elini o cebin üstünde tutuyor, hiç çekmiyor.', 'zarf_geri'],
      [N, 'Ekin ocakta bu odaya dönmeyi deneyeceğini söylemişti, söz vermeden ama deneyerek. Bugün dosyası dizinde ve deniyor.', 'ekin_kal'],
      [N, 'Haydar Bey duvardaki siyah beyaz bir mezuniyet fotoğrafına bakıyor, bıyıklı gençler, kepler. “Bunlardan biri ben olabilirdim. Bir yol ayrımı. Ben fırına gittim, onlar buraya.” Ekin babasının ellerine bakıyor.'],
      [N, 'Ekin dosyanın kenarını parmağıyla düzeltiyor, kâğıtların köşelerini hizalıyor. Dosyanın klipsine üç renkli kalemden biri, mavisi takılı. Dilekçeyi imzaladığı kalem.'],
      [N, 'Koridorun öbür ucundan hızlı adımlar. Pembe kılıflı bir telefon. Önlük yok bugün, ama kollarında kahve makinesinin bıraktığı küçük yanıklar var.'],
      [N, 'Su, Ekin’in bir metre önünde duruyor. Ekin başını kaldırıyor. İkisi bakışıyor. Saat 05:02’de bir fırın vitrininin iki yanında da böyle bakışmışlardı.'],
      [N, 'Dün sabah Su’ya söylediği için teşekkür etmiştin. Su bugün sana bir an bakıyor ve gözlerinde devam etmek için bir izin istiyor.', 'su_affet9'],
      [N, 'Dün sabah kafeden kalkıp gitmiştin ve Su bunu unutmamış. Bugün sana hiç bakmıyor, yalnızca Ekin’e bakıyor.', 'su_soguk'],
      [N, 'Dün başka ne yolladın diye sormuştun, Su da yarın demişti. Yarın bugün.', 'su_baska'],
      ['su', 'Ekin. Ben... Bir şey söylemem lazım. Burada. Herkesin önünde. Çünkü herkesin önünde oldu.'],
      [N, 'Haydar Bey Su’ya bakıyor ama kim olduğunu bilmiyor. Ekin biliyor ve elleri dosyanın üstünde duruyor. Koridordaki bir kapıdan çıkan bir asistan durumu görüp sessizce geri giriyor.'],
      [N, 'Saat 09:55 ve komisyon onda toplanacak. Su’nun ağzı açık ama kelime çıkmıyor. Ekin bekliyor, herkes bekliyor. Ne yapacaksın?']],
      ipucu: 'Su bir şey söylemeye geldi. Ona sözü bırakmak, onu durdurmak ya da ismi kendin koymak. Bu koridorda kimin yüzünün nasıl hatırlanacağını belirler.',
      choices: [
        { t: 'Bir adım geri çekil: “Söyle Su. Dinliyoruz.”', to: 'j1', set: 'su_konussun', guven: { su: +1 } },
        { t: '“Su, burada değil. Komisyondan sonra. Ekin’in günü bugün.”', to: 'j1', set: 'su_dur', guven: { ekin: +1 } },
        { t: '“İzin ver, ben söyleyeyim. Neyi bildiğimi.”', to: 'j0r', set: 'isim_ben' }] },

    j0r: { set: 'okul', route: [['delil_su_firin', 'j0s'], ['', 'j0z']] },

    j0s: { set: 'okul', on: ['su', 'ekin'], route: [['delil_dm_dil', 'j0k'], ['', 'j0z']] },

    j0k: { set: 'okul', on: ['su', 'ekin', 'haydar'], next: 'j1', lines: [
      [N, 'İki ekran görüntüsünü yan yana açıyorsun. Birinde “Moda 05:02 #sabahrutini,” Sabah Fırını’nın vitrini, camın arkasında önlüklü Ekin. Öbüründe anonim_1903’ün 22:04 mesajı: “Bu gerçekten çok kritik, herkes bilmeli.”'],
      [N, '“Bu hikâye Su’nun arşivinde” diyorsun. “O sabah Ekin’i gören tek kişi. Bu cümle de, gerçekten çok kritik, oryantasyondan beri her gün duyduğum cümle. Herkes S’yle. Hesabın sahibi hep Z’yle yazar. Bu mesajı o yazmadı.”'],
      [N, 'Su ekranlara bakıyor ve yüzü bembeyaz oluyor. Sonra yavaşça, bir kez başını sallıyor. Kendi cümlesini bir ekranda görmek, bir aynanın içinde kendi yansımasını görmek gibi.'],
      [N, 'Ekin hiçbir şey demiyor. Haydar Bey sırayla sana, Su’ya ve Ekin’e bakıyor ve bir şey anlıyor. Yüzü önce kararıyor, sonra yumuşuyor. “Bu kız” diyor, yalnızca bu.'],
      ['su', 'Evet. Bendim. Haklısın. Hepsi doğru. Ama devamını ben söyleyeceğim. Lütfen. Bir tek bunu ben söyleyeyim.']] },

    j0z: { set: 'okul', on: ['su', 'ekin'], next: 'j1', lines: [
      [N, 'Ağzını açıyorsun, bir şey söyleyeceksin, ama elinde ne var? Bir his, bir pembe kılıf, bir kafe. Bir ismin yanına koyacak hiçbir şey yok, yalnızca ismin kendisi.'],
      [N, 'Su elini kaldırıyor ve sana değil, kendine “Hayır” diyor. “Sen söyleme. Kanıtın yok, biliyorum. Ben biliyorum ki yok. Ama ben söyleyeceğim. Kanıt benim.”'],
      [N, 'Ekin sana bakıyor ve gözlerinde teşekkür değil, anlayış var. Bir ismi kanıtsız koymaya çalışmakla hiç koymamak arasında bir yerde durdun ve Su o boşluğu kendisi dolduruyor.']] },

    j1: { set: 'okul', on: ['su', 'ekin', 'haydar'], lines: [
      [N, 'Su derin bir nefes alıp bir an koridorun duvarındaki mezuniyet fotoğraflarına, keplere, cüppelere, gülen yüzlere bakıyor. Sonra gözlerini Ekin’e çeviriyor.'],
      [N, 'Su telefonunda ayarlardan hesap listesini açıyor. İki hesap var, biri “su.nisantasi”, öbürü profil fotoğrafı boş “anonim_1903.” Ekranı Ekin’e çeviriyor ve bu sefer elleri titremiyor.'],
      [N, '1903 ne mi? Su’nun annesinin Almanya’daki apartman numarası. Onu sonra anlatacak.'],
      ['su', 'anonim_1903 benim. Ekin’i ben yazdım. O gece, saat on. Bir sabah fırında seni gördüm, sen de beni. İkimiz de önlüklüydük. Ben korktum. Sen söylersin sandım. Herkes öğrenir sandım: Nişantaşı yalanı, Esenyurt, kafe, her şey.'],
      ['su', 'Kaydının dondurulduğunu nereden bildim, değil mi? Biyoloji sekreterliğine gittim, “Ekin’e not bırakacağım” dedim. Kadın “Ekin mi? Onun kaydı bahardan beri dondurulmuş” dedi. Bu kadar kolay.'],
      ['su', 'Sonra Fısıltı’ya yazdım. Aynı sabah vakfa da mail attım, adresleri sitede var. Sonra 214’ün yenisinin fotoğrafını, fırının kapısında. Sonra babanı: her sabah işe giderken pansiyondan çıkıp iskelede martılara simit attığını gördüm. Gazeteyi internette buldum. Herkes seni konuşsun, beni değil.'],
      [N, 'Haydar Bey’in yüzü kıpırdamıyor. Elini ceketinin iç cebine, zarfın olduğu ya da olmadığı yere koyup bastırıyor.'],
      ['su', 'Haydar Bey, sizi düşürdüm. Ben. O gece Mehmet Amca’ya kimin yolladığını bilmiyorum ama yazıyı ben yazdım. Özür dilerim. Bunun özrü olmaz biliyorum. Ama dilerim.'],
      [N, 'Su ağlamıyor ve bu çok tuhaf, çünkü Su hep ağlayacak gibi dururdu. Koridorun ortasında, elinde ekranı kararmış pembe kılıflı telefonuyla öylece duruyor.'],
      [N, 'Ekin kalkıp dosyayı banka bırakıyor ve Su’ya doğru bir adım atıyor. Önce bir metre, sonra yarım metre kalıyor.'],
      ['ekin', 'Biliyordum. Vapurda söylemiştim. Korkan birini yazmam. Seni yazmadım. Kimseye söylemedim. Ama sen bana bunu yaptın ve ben yine seni yazmayacağım. Bu benim seçimim. Senin değil.'],
      [N, 'Ekin’in sesi titremiyor. Su’nun yüzü buruşuyor ve sonunda sessizce ağlamaya başlıyor.'],
      [N, 'Gece 214’te Ekin’e Su’nun adını söylemiştin ve Ekin ben anlarım kaçmayı demişti. Şimdi kaçmayan birini anlıyor.', 'ekin_su_soyle'],
      [N, 'Moda Kahve’ye girdiğin o sabah Su sana titreyen elleriyle sade bir kahve yapmıştı. Aynı eller şimdi bir telefonu sıkıyor.', 'moda_girdi'],
      [N, 'Haydar Bey yerinden kalkmıyor, ama uzanıp Ekin’in banka bıraktığı dosyayı alıyor ve korur gibi dizlerinin üstüne koyuyor. Bir babanın yapabileceği tek şey buymuş gibi, bir dosyayı tutmak.'],
      [N, 'Su’nun kılıfındaki yıldız çıkartması yerinde, bir köşesi kalkık. Ama Su bu sefer onu kaldırıp bastırmıyor. Elleri iki yanında, açık.'],
      [N, 'Koridorun sonundaki kapı açılıyor ve gri ceketli, topuzu kalemle tutturulmuş, elinde dosyayla Gülay Hoca beliriyor. Durumu görüp kapı eşiğinde bekliyor ve hiçbir şey demiyor.'],
      [N, 'Su anonim_1903 hesabını açıp ayarlardan hesabı silmeyi seçiyor, uyarıyı geçiyor ve basıyor. Ekran dönüp “Hesabınız silindi” yazıyor. Telefonu cebine koyuyor ve ellerini yüzüne kapatıyor.'],
      [N, 'Ekin, Haydar Bey, Su ve Gülay Hoca, bu hikâyede bir ismi ilk kez yüksek sesle duyan herkes sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Su’nun itirafı bir koridorda kaldı. Onu Ekin’e bırakmak, Su’yu korumak ya da itirafı bütün kampüsle paylaşmak. Su’nun bundan sonraki hayatını belirler.',
      choices: [
        { t: 'Ekin’e dön: “Senin hikâyen. Sen ne istersen o.”', to: 'j2', set: 'su_ekine', guven: { ekin: +1 } },
        { t: 'Su’nun yanına geç: “Korkmuştu. Hepimiz bir yerde korktuk.”', to: 'j2', set: 'su_savun', guven: { su: +1, ekin: -1 } },
        { t: '“Bunu herkes bilmeli. Bir ay boyunca herkes Ekin’i bildi. Şimdi de Su’yu bilsin.”', to: 'j2', set: 'su_ifsa', guven: { su: -2, baris: -1 } }] },

    j2: { set: 'okul', on: ['gulay', 'ekin', 'haydar'], lines: [
      [N, 'Ekin önce sana, sonra Su’ya bakıp yumuşakça: “Git. Bugün benim dilekçem var. Yarın bir kahve içelim. Moda Kahve’de değil. Fırında.” Su başını sallayıp gidiyor. Koridorun sonunda bir kere dönüp bakıyor.', 'su_ekine'],
      [N, 'Su’nun yanına geçiyorsun. Şaşırıyor, bir saniye omzunu omzuna yaslıyor. Ekin görüyor, bir şey demiyor. Ama dosyasını alırken gözünü senden kaçırıyor. Su fısıldıyor: “Sağ ol.” Gidiyor.', 'su_savun'],
      [N, 'Koridor susuyor. Su’nun yüzünde bir şey kırılıyor. Kendi hesabını açıyor, altı bin takipçi. “Ekin’i ihbar eden bendim” yazıp gözünün içine bakarak paylaşıyor. “Oldu mu?” Gidiyor. Ekin arkasından bakıyor. Yüzünde hiç zafer yok.', 'su_ifsa'],
      [N, 'Komisyon odasına girmeden önce Haydar Bey Ekin’in yakasını düzeltiyor, montun sökük kolunu görünmesin diye içe katlıyor. Ekin itiraz etmiyor. Bir yıldır kimse onun yakasını düzeltmemiş.'],
      [N, 'Komisyon odası: uzun masa, başta Gülay Hoca ve iki hoca. Pencerede kurumuş bir sardunya.'],
      [N, 'Masada bir sürahi su, beş bardak. Kimse içmiyor. Haydar Bey bir bardağı kendine çekiyor, sonra geri itiyor. Burada bir şey almaya hakkı var mı, bilmiyor.'],
      [N, 'Gülay Hoca dosyayı açıyor: dilekçe, ekler, annenin hastane çıkışı, babanın işten çıkarılma yazısı, vakfa ödeme planı ve tarih sırasıyla dekontlar. Kırk bir haftanın ilk sayfaları masanın üstünde.'],
      ['gulay', 'Ekin Aydemir. Bahar yarıyılında kayıt dondurma, güzde yenilememe. Burs kurumuna bildirilmemiş bir dönem. Ve bir geri ödeme planı. Kendiliğinden. Kimse istemeden.'],
      [N, 'Kırmızı kalemi elinde, kâğıdın kenarında küçük bir kırmızı nokta bırakıyor, sonra kalemi bırakıyor.'],
      [N, 'Beyaz sakallı hoca ödeme planına bakıyor: “Bu planı kim hazırladı?” “Ben” diyor Ekin. “Bir fırında. Gece üçte. Hesap makinesiyle.” Hoca bir şey not ediyor.'],
      ['gulay', 'Komisyon dilekçeleri okur. Ama bazen bir tanık ister. Bu öğrenciyi bu süreçte tanıyan biri. Bir hoca değil. Bir aile değil. Biri.'],
      [N, 'Gülay Hoca sana bakıyor, bankta, ağaçların altında, sınav kâğıtlarının yanında konuştuğunuz gün gibi. Bu sefer kaktüslü öğrenci demiyor. Adını söylüyor.'],
      [N, 'Haydar Bey sandalyesinde dimdik oturuyor, elleri dizlerinde. Ekin’in eli masanın altında, babasının elinin yakınında, değmeden duruyor. Ne söyleyeceksin?']],
      ipucu: 'Komisyon bir tanık istiyor. Neyi anlattığın, Ekin’in bu odadan nasıl çıkacağını değiştirir.',
      choices: [
        { t: '“Gece yarısından sabah altıya fırında çalışıp, molalarda ders çalıştığını gördüm. Battaniyesini, notlarını.”', to: 'j2b', set: 'tanik_gece', guven: { ekin: +1 }, adim: 'o10_kapi.tanik' },
        { t: '“Mavi defterini gördüm. Vakfın her kuruşu orada, ‘Benim değil’ diye. Hiç dokunmamış.”', to: 'j2b', set: 'tanik_defter', guven: { ekin: +1 }, adim: 'o10_kapi.tanik' },
        { t: '“Ben anlatmayayım. Babası burada. O anlatsın.”', to: 'j2b', set: 'tanik_baba', guven: { ekin: +1, nurten: +1 }, adim: 'o10_kapi.tanik' }] },

    j2b: { set: 'okul', on: ['mudur', 'nurten', 'ekin'], lines: [
      [N, 'Fırının arka odasını anlatıyorsun: un çuvalları, battaniye, taburedeki kitap, kenarlardaki “Final. Hocaya sor.” notları. Gülay Hoca hiçbir şey yazmıyor. “Hocaya sor” diye tekrarlıyor. “Bana sordu. Bir koridorda. Adını sormamıştım.”', 'tanik_gece'],
      [N, 'Kırmızı satırları, “Benim değil”i, Eve-Bana-Vakfa sütunlarını, kırk bir haftayı anlatıyorsun. Gülay Hoca gözlüğünü çıkarıyor. Yanındaki hoca bir şey not edip üstünü çiziyor.', 'tanik_defter'],
      [N, 'Haydar Bey boğazını temizliyor. Köy, fabrika, diyaliz, bir pasta. “Bu çocuk bir yıl her pazar bana burs yattı dedi. Ben inandım. Yalan da değildi. Burs yattı. Ekin’in sırtına yattı.” Gülay Hoca kalemi bırakıyor.', 'tanik_baba'],
      [N, 'Gülay Hoca bir an pencerenin önündeki kurumuş sardunyaya bakıyor. “Bunu da kurutmuşum. Ankara’dan beri değişmedim” diyor, kimseye, sonra Ekin’e dönüyor.'],
      [N, 'Gülay Hoca dosyayı kapatıyor. “Komisyon bahar yarıyılında yeniden başlamayı uygun görmüştür. Vakıfla yazışma fakülte üzerinden. Ödeme planı ekte.” Kırmızı kalemle imzalıyor. Kimse görmeden yanına küçük bir kaktüs çiziyor.'],
      [N, 'Kapı açılıyor, Ekin’in elinde imzalı karar. Haydar Bey gözlüğünü bulamıyor, okuyamıyor ama bakıyor. Kâğıdı pasta kutusunu tuttuğu gibi, iki eliyle tutuyor.'],
      [N, 'Koridorun başında iki kişi: kolunun altında dosyayla Cengiz Bey ve elinde termosla Nurten Abla. Nurten Abla danışmadan ilk kez gündüz ayrılmış. Yurt şu an panikte olmalı.'],
      ['mudur', 'Tebrikler. Duydum. Gülay Hoca aradı. Ama benim bir dosyam var. Kayıt denetiminin on günü bugün doluyor. Bekleme listesinde kırk iki kişi. Kırk birinci sıradaki çocuk bu sabah bana üç kere mail attı.'],
      [N, 'Dosyayı açıp bir form çıkarıyor: “Yatak tahsisi. C Blok, 214, pencere tarafı.” Altında boş bir imza yeri var. Cengiz Bey kalemini çıkarıyor ama ucunu kâğıda koymuyor.'],
      ['mudur', 'Ekin bahara kadar öğrenci değil. Kurallara göre yatak gider. Kurallara göre. Otuz yıl önce bir oda arkadaşım gitti, yatağı ertesi gün doldu. Kimse sormadı. Ben de sormadım.'],
      [N, 'Nurten Abla termosu açıp bir bardak dolduruyor ve Cengiz Bey’e uzatıyor. Cengiz Bey alıyor ama içmiyor. Nurten Abla sana bakıyor. Bir şey söylemiyor, bir şey söylemeni bekliyor.'],
      [N, 'Ekin dilekçesini göğsüne bastırmış sana bakıyor. Pencere tarafı, Profesör’ün pervazı ve akşam yediyle on bir arasındaki o oda arkadaşlığı söz konusu. Ne diyeceksin?']],
      ipucu: 'Bir yatak, bir kural, kırk iki kişi. Ne istediğin, Ekin ocakta döndüğünde nereye döneceğini belirler.',
      choices: [
        { t: '“Ocağa kadar boş kalsın. Kırk birinci sıradakine ben yazarım, anlatırım. Bir dönem.”', to: 'j3', set: 'yatak_tut', guven: { ekin: +1 }, adim: 'o10_yan.yatak' },
        { t: '“Kural kural. Yatağı verin. Ekin dönünce sıraya girer. Herkes gibi.”', to: 'j3', set: 'yatak_birak', guven: { ekin: -1 }, adim: 'o10_yan.yatak' },
        { t: 'Nurten Abla’ya dön: “Siz ne diyorsunuz? On iki yıldır bu kapıdasınız.”', to: 'j3', set: 'yatak_nurten', guven: { nurten: +1, ekin: +1 }, adim: 'o10_yan.yatak' }] },

    j3: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], lines: [
      [N, 'Cengiz Bey kalemi kapatıyor. “Bir dönem. Sen yazarsan ben de altına imza atarım. İkimizin cürmü.” Ekin’e dönüyor: “Ocak, ayın biri. Kartın hazır olsun.” Nurten Abla gülümseyip termosu kapatıyor.', 'yatak_tut'],
      [N, 'Cengiz Bey sana uzun uzun bakıyor. “Dürüst. Kurallar dürüstlüğe pek bir şey vermez.” Formu imzalıyor. Ekin bir şey demiyor, dosyayı göğsüne bastırıyor. “Herkes gibi. Tamam.”', 'yatak_birak'],
      [N, 'Nurten Abla bardağı Cengiz Bey’in elinden alıp kendisi içiyor. “Otuz yıl önce kimse sormadı dedin. Bugün ben soruyorum. Ocağa kadar o yatağı ben bekletirim. Kırk birinci çocuğa da ben çay verir, anlatırım.” Cengiz Bey kalemi cebine koyuyor: “Sen bilirsin Nurten Hanım. Hep sen bildin.”', 'yatak_nurten'],
      [N, 'Öğleden sonra Moda. Sabah Fırını’nın tabelası “Kapalı.” Remzi Usta gün ortasında kapatmış. İçeride fırın kıpkırmızı, radyoda Sarp’ın eski bir programı.'],
      [N, 'Takvimin bu ayki sayfasında son iki haftanın kutuları boştu. Bugünün kutusunda ise Remzi Usta’nın kurşun kalemiyle yan yana iki harf yazıyor: “E. H.”'],
      [N, 'Remzi Usta, Haydar Bey, Ekin ve sen buradasınız. Kedi Hamur da tezgâhın ortasına yerleşmiş, kuyruğu tepsinin kenarında, olan biteni yönetiyor.'],
      [N, 'Radyoda bir mesaj okunuyor: “Babamla iki yıldır konuşmuyorum, bu şarkıyı ona istiyorum.” “Neden?” “Çünkü o da dinliyor, biliyorum.” Remzi Usta sesi biraz açıyor.'],
      [N, 'Haydar Bey tezgâhın bir ucunda, Ekin öbür ucunda duruyor ve aralarında tezgâh var. Üç metre, gerçekten üç metre. Remzi Usta sanki önceden ölçmüş.'],
      [N, 'Ceketinin cebindeki kahverengi zarfı çıkarıyorsun. Ekin zamanı sana bırakmıştı ve zaman bu. Zarfı tezgâha, ikisinin ortasına koyuyorsun.', 'zarf_tut'],
      [N, 'Ekin titreyen elleriyle montunun cebinden kahverengi zarfı çıkarıp tezgâhın üstünde babasına doğru itiyor. Bir metre gidip duruyor.', 'zarf_geri'],
      [N, 'Haydar Bey bir haftadır göğsünde taşıdığı, okunmuş zarfı tezgâha koyuyor. Sonra cebinden yeni, katlanmış bir kâğıt. Kendi iri, eğri yazısı. “Kafamdaki mektup. Pansiyonda yazdım. Dört kere.”', 'babama_verdi'],
      [N, 'Ekin’in mektubundan bir cümle, Haydar Bey’in sesiyle: “Baba, bir yıl hem okudum hem okumadım. Hem doktor olacağım hem olmayabilirim. Ama hep senin çocuğundum. Bir tek bunda yalan yok.”'],
      [N, 'Sonra Haydar Bey’in kâğıdından bir cümle, bu sefer Ekin’in sesiyle: “Yavrum, ben de bir fırında çalıştım. Utandım, söylemedim. Sen utanma. Utanmayı sana miras bırakmak istemiyorum. Bir tek tarla kalsın sana. Bir de martılar.”'],
      [N, 'Remzi Usta fırının kapağını açıp sıcak bir tepsi simit çıkarıyor ve hiçbir şey söylemeden birini kâğıda sarıp kenara koyuyor, her sabahki gibi. Fazladan bir simit ve kime olduğu bu sefer çok belli.'],
      [N, 'Ekin tezgâhın bir ucunda, Haydar Bey öbür ucunda kıpırdamadan duruyor. Remzi Usta sana bakıp bir kaşını kaldırıyor. Ne yapacaksın?']],
      sure: 10,
      ipucu: 'Üç metre. Bu yürüyüşü onlar yapacak. Senin yerin neresi: kapının dışı mı, tezgâhın başı mı, fırının arkası mı?',
      choices: [
        { t: 'Remzi Usta’ya başınla kapıyı göster. İkiniz dışarı çıkın. Kapıyı kapat.', to: 'j3b', set: 'firin_cik', guven: { ekin: +1 }, adim: 'o10_yan.firin' },
        { t: 'Kal. Tezgâhın yanında, sessiz. Tanık ol.', to: 'j3b', set: 'firin_kal', varsayilan: true, adim: 'o10_yan.firin' },
        { t: 'Remzi Usta’nın uzattığı önlüğü al, arkaya geç, hamura başla. Onlara zaman ver.', to: 'j3b', set: 'firin_onluk', guven: { ekin: +1 }, toast: 'Remzi Usta önlüğün ipini arkandan bağladı.', adim: 'o10_yan.firin' }] },

    j3b: { set: 'kafe', on: ['ekin', 'haydar', 'remzi'], next: 'j4', lines: [
      [N, 'Kapının önünde Remzi Usta’yla duruyorsunuz. Buğulu camın arkasında iki gölge. Biri yürüyor. Sonra iki gölge tek gölge oluyor. Remzi Usta bıyığını siliyor: “Un. Göze un kaçtı.”', 'firin_cik'],
      [N, 'Kalıyorsun. Ekin bir adım, Haydar Bey bir adım. Tezgâhın başında buluşuyorlar, Hamur aralarından kaçıyor. Haydar Bey elini Ekin’in kısa saçına koyuyor: “Yamuk kesmişsin.” Ekin hem gülüyor hem ağlıyor.', 'firin_kal'],
      [N, 'Arka odada hamura başlıyorsun. Remzi Usta un serpiyor. Ön taraftan bir sandalye sesi, bir kahkaha, bir hıçkırık. “Dinleme. Hamuru dinle.” Bir saat sonra Ekin gözleri kıpkırmızı, kollarını sıvayıp yanına geliyor. Konuşmadan beraber yoğuruyorsunuz.', 'firin_onluk'],
      [N, 'Saat dört, fırın sıcak, cam buğulu. Haydar Bey taburede, önlük dizinde, bir hamur topağını yuvarlamaya çalışıyor. Beceremiyor, hamur avucuna yapışıyor. Gülüyor.'],
      ['haydar', 'Kırk yıl önce bu işi yapardım ben. Unuttum. Eller unutmaz derler, yalan. Eller her şeyi unutur. Sadece yüz hatırlar.'],
      [N, 'Ekin babasının hamurunu alıp bir katlıyor, bir bastırıyor, pürüzsüz geri veriyor. Haydar Bey bir şey diyecek, vazgeçiyor. İki topağı tezgâhta yan yana koyuyor.'],
      [N, 'Remzi Usta iki topağı alıp fırına sürüyor. “Bunları ben pişiririm. Adlarını da koyarım. Biri Baba, biri Doktor. Hangisi hangisi, sormayın.”'],
      [N, 'Haydar Bey’in telefonunda “Hanım.” Bu sefer açıp hoparlöre alıyor. Yorgun ama gülen bir kadın sesi: “Haydar, Ekin yanında mı?” Ekin eğiliyor: “Anne.” Ses bir an kesiliyor. Sonra: “Pastanın kreması akmış mıydı? Söyle, akmış mıydı?”'],
      [N, 'Ekin gülüyor. “Akmıştı anne. Çok güzeldi.” Bir yalan, ya da değil. Krema akmıştı ve pasta güzeldi, ikisi birden doğru olabilir.'],
      [N, 'Fırından iki küçük ekmek çıkıyor, biri yamuk. Remzi Usta yamuğu Haydar Bey’e, düzü Ekin’e veriyor. Haydar Bey hiçbir şey demeden yamuğu Ekin’inkiyle değiştiriyor. Ekin hiçbir şey demeden kabul ediyor.'],
      [N, 'Dışarıda Moda’nın sokağı kararıyor. Kepengin önünde biri durup camdan bakıyor: Su. Bir an bakıyor, sonra yürüyor. İçeri girmiyor, ama durdu ve baktı.']] },

    j4: { set: 'bahce', mood: 'safak', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Vapurla kampüse dönüyorsun. Cebinde Remzi Usta’nın sardığı fazladan simit. Martılara atmıyorsun. Martılar pek anlayışlı değil.'],
      [N, 'Vapur Haydarpaşa’nın önünden geçerken telefonun titriyor. Annen. Bu sefer arama değil, mesaj.']],
      next: 'g10sohbet' },

    j4b: { set: 'bahce', mood: 'safak', on: ['ilgaz', 'sarp'], lines: [
      [N, 'Akşamüstü kampüsün büyük çiminde güneş alçak ve turuncu. Grubun ağacının altında, aralarında bir metreyle iki kişi oturuyor: Ilgaz ve Sarp.'],
      [N, 'Çimlerin üstünde öğrenciler battaniyelerini topluyor ve güneş battıkça çim soğuyor. Biri gitarında Gece Yarısı Treni değil, başka bir şarkı çalıyor. Bu kampüste herkes bir şarkı biliyor.'],
      [N, 'Ilgaz’ın kucağında kenarları bantlı, “Açma. Ciddiyim.” yazan ayakkabı kutusu duruyor. Sarp’ın elinde üstlerine keçeli kalemle bir şeyler yazılmış iki kâğıt bardak var. Birinde 214 yazıyor.'],
      [N, 'Bu sabah Ilgaz’ın omzuna yaslanmış, termosun dibindeki son çayı içmiştin. Ilgaz bütün gün o çayın sıcaklığını taşımış gibi duruyor.', 'sabah_ilgaz'],
      [N, 'Bu sabah Sarp’la bir saat boyunca kantinin açılmasını beklemiş, yalnızca oturmuştunuz. Sarp bütün gün bunu düşünmüş gibi duruyor.', 'sabah_sarp'],
      [N, 'Bu sabah yalnız yürümüştün ve ikisi de anlamıştı. İkisi de bugün yine burada. Anlamak gitmek demek değilmiş.', 'sabah_yalniz'],
      [N, 'Mutfakta Ilgaz’ın adını yanlış yere koymuştun ve Ilgaz bunu unutmadı. Ama kutuyu getirdi.', 'suc_ilgaz'],
      [N, 'Mutfakta Sarp’ın adını yanlış yere koymuştun ve Sarp bunu unutmadı. Ama iki bardak getirdi.', 'suc_sarp'],
      [N, 'Ilgaz’a çimlerde bir kere bir şey yazdığını, göndermediğini söylemiştin. Ilgaz kutuyu dizinde tutarken gözleriyle bunu hâlâ soruyor.', 'mektup_itiraf'],
      [N, 'Sarp’la finalden yetmiş üstüne iddiaya girmiştin. Sarp bardaklardan birini sana uzatırken “Daha üç hafta var. Ama ilk kahveyi ben ısmarlıyorum. Avans” diyor.', 'radyo_iddia'],
      [N, 'Ağacın dalındaki bir karga başını yana yatırıp üçünüze gözlüklü gibi bakıyor. Ilgaz kargaya bakıp gülüyor ve “Profesör” diyor. Ekin’in hikâyesini Sarp’tan, ya da senden duymuş olmalı.'],
      ['sarp', 'Bu gece canlı yayındayım. Bir aydır ilk kez. Konuk yok. İstek yok. Sadece bir şarkı. Gece yarısı. Dinlersen bilirim.'],
      [N, 'Ilgaz’ın montunun cebinden o yıpranmış, bantlanmış kâğıdın köşesi yine görünüyor. Sekiz yıl önce yazılmış ilk mektup bu. Ilgaz onu kutuya hiç koymamış, hep üstünde taşımış.'],
      [N, 'Sarp kulaklığını boynundan çıkarıp telini parmağına dolayıp açıyor, yurt kapısındaki o geceki gibi. İkisi de bir şey söylemek için ellerinde bir şeyle oynuyor.'],
      ['ilgaz', 'Ben bu kutuyu bugün sana vermeye geldim. Ya da vermemeye. Hâlâ bilmiyorum. Sekiz yıl. Bir tane daha yazdım bu sabah. En üstte.'],
      [N, 'İkisi önce birbirine, sonra sana bakıyor. Kıskanç değiller. Tuhaf biçimde ikisi de birbirine iyi şanslar diler gibi bakıyor. Güneş ağacın arkasına iniyor. Ne yapacaksın?']],
      ipucu: 'Bu akşam iki kapı aralık. Birini açmak öbürünü kapatmaz, ama bir şeyi söyler. İkisine de dostça el uzatmak da bir cevap.',
      choices: [
        { t: 'Ilgaz’ın yanına otur, ellerini kutunun kapağına koy: “En üsttekini oku. Sesli.”', to: 'j5', set: 'kutu_ac', guven: { ilgaz: +2 } },
        { t: 'Sarp’ın bardağını al: “Gece yarısı. Stüdyoda olacağım. Dinlemeyeceğim; yanında olacağım.”', to: 'j5', set: 'radyo_git', guven: { sarp: +2 } },
        { t: 'İkisinin ellerini birden tut: “Bu ay ikiniz de benim yanımdaydınız. Bunu unutmayacağım.”', to: 'j5', set: 'ikisi_dost', guven: { ilgaz: +1, sarp: +1 } }] },

    // Mini oyun (sohbet): vapurda annen yazıyor.
    g10sohbet: { set: 'bahce', mood: 'safak', lines: [
      [N, 'Annen mesaj yazmayı sevmez. Yazıyorsa sesini titretmek istemiyordur.']],
      ipucu: 'Annen bir ay boyunca her şeyi başkasından duydu. Bu sefer senden duymak istiyor. Kısa da olsa.',
      oyun: { tur: 'sohbet', kim: 'annen', soru: 'Annen yazıyor. Cevap ver.', akis: [
        ['annen', 'yavrum. bugün o gündü di mi. ekinin günü'],
        ['annen', 'ilgazın annesi dedi. ben senden duymak istedim'],
        { secenek: [
          { t: 'Kabul ettiler anne. Ekin baharda dönüyor.', y: 1, cevap: [['annen', 'şükür. ağladım biliyor musun. mutfakta. baban gördü']] },
          { t: 'İyi geçti. Akşam anlatırım.', y: 0, cevap: [['annen', 'akşam anlat. unutma']] },
          { t: 'Vapurdayım anne, sonra.', y: -1, cevap: [['annen', 'peki']] }] },
        ['annen', 'o kız. ekin. sana iyi geliyor. ilk haftadan beri sesin başka'],
        { secenek: [
          { t: 'Bana iyi gelen herkes, anne. Sen de.', y: 1, cevap: [['annen', 'sus. vapurda ağlatma beni. utanırsın']] },
          { t: 'Bu ay herkes biraz değişti.', y: 0, cevap: [['annen', 'değişin. ama yemek yiyin']] },
          { t: 'Sesim aynı anne.', y: -1, cevap: [['annen', 'ben senin sesini bilirim']] }] },
        ['annen', 'akşam ara. ya da arama. ben beklerim']],
      sonucMetni: { iyi: 'Annen bir kalp gönderiyor. Sonra yanlışlıkla bir çaydanlık. Sonra yine kalp.', orta: 'Annen “tamam” yazıyor. Tamam’ın sonunda üç nokta.', kotu: 'Annen çevrimdışı. Vapur Kadıköy’e yanaşıyor.' } },
      choices: [
        { t: 'Annen haberi senden duydu.', to: 'g10sohbet_iyi', sonuc: 'iyi', set: 'g10_anne_bilir', adim: 'o10_kapi.anne' },
        { t: 'Annenle yazışma kısa kaldı.', to: 'g10sohbet_kotu', set: 'g10_anne_bekler' }] },

    g10sohbet_iyi: { set: 'bahce', mood: 'safak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Martılar vapurun peşinde, biri simitten bir parça kapıyor.'],
      [N, 'Sivas’ta bir mutfakta bir anne ağlamış. Baban görmüş. Bunu bilmek garip biçimde iyi geliyor.']],
      next: 'j4b' },

    g10sohbet_kotu: { set: 'bahce', mood: 'safak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Bütün gün herkese bir şey söyledin. Annene sonra.'],
      [N, 'Vapur yanaşıyor, halatlar atılıyor. Sonra, her zaman biraz uzaktadır.']],
      next: 'j4b' },

    j5: { set: 'kafe', mood: 'gece', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Ilgaz kapağı açıp en üstteki, bu sabah tarihli zarfı alıyor. Okumaya başlıyor, sesi düzlüğünü kaybediyor, cümlenin ortasında duruyor. “Gerisini sen oku. Sonra. Yalnızken.” Kutuyu kapatıyor, bandı yapıştırmıyor. Sarp Ilgaz’ın omzuna bir kez vurup “İyi program” deyip gidiyor.', 'kutu_ac'],
      [N, 'Sarp bardağı sana veriyor. Radyo gülüşüyle değil, kütüphanedeki gülüşüyle: “Gece yarısı.” Ilgaz kutuyu ağacın dibine bırakıyor. “Yine beklerim. Bunda iyiyim.” Sesi kırılmıyor, ama eli kapakta kalıyor.', 'radyo_git'],
      [N, 'İkisinin elini birden tutuyorsun. Ilgaz’ınki sıcak, Sarp’ınki soğuk. Ağacın altında üçünüz öyle oturuyorsunuz. Sarp gülüyor: “Program olsa adı Üç Kişilik Battaniye olurdu.” Ilgaz da gülüyor.', 'ikisi_dost'],
      [N, 'Gece kantin kapanmak üzere ve semaver kısılmış. Grubun masasındaki dört sandalyenin dördü de dolu. İki haftadır ilk kez.'],
      [N, 'Masanın ortasındaki peçetelikte, akşamüstü uğrayan birinin, Sarp olmalı, yazdığı bir peçete duruyor: “Gece yarısı. 98.4. Dinlemeyin. Ya da dinleyin.” Barış peçeteyi okuyup katlıyor ve cebine koyuyor.'],
      [N, 'Barış’ın önünde nohutsuz bir tencere, Su’nun önünde buzlu değil sade bir kahve, Ilgaz’ın önünde çay. Seninkinde de çay. Biri içine şeker atmış, kim, belli değil.'],
      [N, 'Barış dün gece hesabı silmişti ve telefonunda “Bu hesap mevcut değil” yazan boş bir ekran var. Barış o ekrana bakıp gülüyor: “Kampüs bugün çok sessizdi. Kimse kimseyi konuşmadı. Sıkıcı. Güzel.”', 'hesap_sil'],
      [N, 'Barış’ın kendi adıyla attığı son gönderide on iki bin yorum. Telefonu ters çeviriyor: “Bugün üç kişi bana kantinde pilav getirdi. Nohutlu. İntikam herhâlde.”', 'itiraf_gonderi'],
      [N, 'Cebindeki peçetenin bir yüzünde 03:17, öbür yüzünde bir şifre var. Barış ona bakıp “Ne yapacaksın?” diye soruyor. Bilmiyorsun, henüz.', 'sifre_aldi'],
      [N, 'Su’nun gözleri kızarmış ama gülümsüyor. Sabah koridorda bir şeyi bıraktı ve hafiflemiş. Kılıfındaki yıldız çıkartması yok artık, yerine küçük bir kaktüs çıkartması yapıştırmış. Ekin vermiş olmalı.'],
      [N, 'Su’nun bileğinde ezik altın bilezik. Kulüpte masanın ayağının dibinden sen bulmuştun.', 'g6_bilezik'],
      [N, 'Kantindeki birkaç öğrenci masaya bakıp fısıldaşıyor: “Fısıltı’nın sahibi.” “Ekin’i yazan kız.” “Sekiz yıl.” “Elli beş.” Masadaki kimse başını kaldırmıyor. Barış pilavı dört tabağa eşit bölüyor.'],
      [N, 'Semaverin başındaki kadın sormadan dört bardak çaylık bir tepsi getiriyor. “Kapanmadan. Bu masa bir aydır boştu. Bugün dolmuş. Benden.”'],
      ['su', 'Teyzemi kantine getirmek istiyorum bir gün. Esenyurt’tan. İki otobüs, bir metrobüs. Ona burayı göstermek istiyorum. Nişantaşı değil. Burası.'],
      ['baris', 'Ben bir şey önereceğim, gülmeyin. Bir hesap. Yeni. Ama sırlar için değil. İyi şeyler için. Kimse kimseyi yazmaz. Herkes birinin iyi bir şeyini yazar. Nurten Abla’nın çayı. Remzi Usta’nın fazladan simidi. Adı... bilmiyorum. Güzel Fısıltılar.'],
      [N, 'Ilgaz gözlerini deviriyor, Su gülüyor, Barış yüzünü elleriyle kapatıyor. “Biliyorum, biliyorum. Ama bir şey yapmam lazım. Gece üçte uyanığım hâlâ. Bir şey yapmam lazım.”'],
      [N, 'Su kendi hesabını açıyor: “su.nisantasi,” altı bin takipçi. Profil fotoğrafını Moda Kahve önlüğüyle, adını “su.esenyurt” ile değiştiriyor. Takipçi biraz düşüyor. Su gülüyor.'],
      [N, 'Ilgaz gözlerini kısıp Su’nun ekranına bakıyor.']],
      next: 'g10masa' },

    j5d: { set: 'kafe', mood: 'gece', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Masadaki herkes sana bakıyor. Ne diyeceksin?']],
      ipucu: 'Barış bir şey öneriyor. Onu desteklemek, artık hiçbir hesap olmamasını istemek ya da sadece Barış’ın yanında olmak. Bu grubun geceleri neye dönüşeceğini belirler.',
      choices: [
        { t: '“Güzel Fısıltılar. Ben de yazarım. İlk gönderi benden.”', to: 'j5b', set: 'grup_hesap', guven: { baris: +2 } },
        { t: '“Hiçbir hesap olmasın. Bir süre. Sadece bu masa olsun.”', to: 'j5b', set: 'grup_kapat', guven: { ilgaz: +1, su: +1 } },
        { t: 'Barış’ın tenceresinden bir kaşık al: “Önce pilav. Sonra fısıltı.”', to: 'j5b', set: 'grup_baris', guven: { baris: +1 } }] },

    // Barış, Su ve Ilgaz yeni hesabın adı için (uzun karşılıklı konuşma).
    g10masa: { set: 'kafe', mood: 'gece', on: ['baris', 'su', 'ilgaz'], lines: [
      [N, 'Su ekrana bakıyor, Barış Su’ya, Ilgaz ikisine. Kantinin semaveri son kez fokurduyor.'],
      ['baris', 'Hesabın adını değiştir bari. Nişantaşı olmaz artık.'],
      ['su', 'Ne yapayım? Su nokta Esenyurt mu?'],
      ['baris', 'Güzel. Gerçek. Biraz uzun.'],
      ['ilgaz', 'Altı bin kişi takipten çıkar.'],
      ['su', 'Çıksınlar. Beş yüzü kalsın, beş yüzü gerçek olsun.'],
      [N, 'Barış nohutsuz pilavından bir kaşık alıp Su’ya uzatıyor. Su ilk kez kalori sormadan yiyor.'],
      ['baris', 'Profil fotoğrafı da lazım. Brunch olmaz.'],
      ['su', 'Biliyorum. Bir şey bulurum. Gerçek bir şey.'],
      ['ilgaz', 'Bize sorma. Ben fotoğraf çekemem, Barış da artık çekmiyor.'],
      [N, 'Üçü birden sana bakıyor. Telefonunda iki aylık bir kampüs var.']],
      next: 'g10kanit' },

    // Mini oyun (kanıt): Su'nun yeni hesabının ilk fotoğrafı.
    g10kanit: { set: 'kafe', mood: 'gece', on: ['su'], lines: [
      ['su', 'Sen seç. Gerçek bir şey. Benim olsun ama yalan olmasın.']],
      ipucu: 'Su’nun gerçeği bir tezgâhın arkasında, beşte açılan bir kafede. Orada yazılmış, orada yapılmış bir şey.',
      oyun: { tur: 'kanit', kim: 'su', soru: 'Su’nun ilk fotoğrafı ne olsun?', esyalar: [
        { id: 'pano', ad: 'Moda Kahve’nin panosu', t: 'Müşteri notları: “En güzel kahve.” “Barista kız çok tatlı.”', sonuc: 'dogru', tepki: 'Su fotoğrafa bakıyor. “Bunları ben yazmadım. Başkaları yazdı. Benim için.” Paylaşıyor.' },
        { id: 'kahve', ad: 'Sade kahvenin fotoğrafı', t: 'O şafak Moda Kahve’de Su’nun titreyen elleriyle sana yaptığı kahve.', if: 'moda_girdi', sonuc: 'dogru', tepki: 'Su gülüyor. “Bunu ben yapmıştım. Titreyerek. Gerçek.” Paylaşıyor.' },
        { id: 'brunch', ad: 'Eski bir brunch fotoğrafı', t: 'Su’nun arşivinden, Nişantaşı etiketli.', sonuc: 'yanlis', tepki: 'Su başını iki yana sallıyor. “Onu ben bile inanmadım.”' },
        { id: 'pilav', ad: 'Barış’ın nohutsuz pilavı', t: 'Masada, buharı tütüyor.', sonuc: 'komik', tepki: 'Barış yüzünü kapatıyor. “Pilavım altı bin kişinin önüne çıkmaz. Utanır.”' }] },
      choices: [
        { t: 'Su gerçek bir fotoğraf buldu.', to: 'g10kanit_iyi', sonuc: 'dogru', set: 'g10_su_gercek', adim: 'o10_kapi.foto' },
        { t: 'Fotoğraf bekleyecek.', to: 'g10kanit_kotu', set: 'g10_su_bekle' }] },

    g10kanit_iyi: { set: 'kafe', mood: 'gece', on: ['su', 'baris'], lines: [
      ['su', 'Paylaştım. Titredim ama paylaştım.'],
      ['baris', 'İlk beğeni benden. Kendi adımla.']],
      next: 'j5d' },

    g10kanit_kotu: { set: 'kafe', mood: 'gece', on: ['su', 'baris'], lines: [
      ['su', 'Tamam. Acelesi yok. Bir ay boyunca her şey aceleydi.'],
      ['baris', 'Gri daire de güzel. Kimse ona yalan diyemez.']],
      next: 'j5d' },

    j5b: { set: 'oda', mood: 'gece', on: ['nurten', 'ekin'], next: 'g10sira', lines: [
      [N, 'Barış gözlerini kocaman açıyor: “Gerçekten mi?” Su telefonunu çıkarıp “Logoyu ben yaparım” diyor. Ilgaz iç çekiyor ama laptopunu açıyor: “Şifreyi bu sefer ben koyarım. Ve kimseye vermem.”', 'grup_hesap'],
      [N, 'Barış biraz susup başını sallıyor. “Tamam. Bu masa.” Telefonunu ters çeviriyor. Su da, Ilgaz da, sen de. Dört ekran aşağıda, kantinin ışıkları sönüyor.', 'grup_kapat'],
      [N, 'Bir kaşık alıyorsun ve Barış kaşığına, sonra sana bakıyor. “Nasıl?” “İyi.” “Gerçekten mi?” “Gerçekten.” Barış defterini çıkarıp bir şey yazıyor: “214: nohutsuz, tereyağlı. Sordum.”', 'grup_baris'],
      [N, 'Saat 23:40’ta 214’ün kapısı üç kez, kısa kısa çalıyor. Nurten Abla’nın vuruşu. Açtığında Nurten Abla elinde katlanmış bir yorganla eşikte duruyor, arkasında sırt çantası omzunda Ekin.'],
      ['nurten', 'Saniye yolladı. Kuzguncuk soğuktur dedim ya. Yurt da soğuktur. Bu yorganı annemiz dikmişti. Kırk yıldır sandıkta. Ekin’in üstüne yakışır.'],
      [N, 'Nurten Abla yorganı yatağın ayak ucuna bırakıp sana bakıyor. “Tut şu ucundan” diyor. “Usulüyle.”']] },

    j5c: { set: 'oda', mood: 'gece', on: ['nurten', 'ekin'], next: 'j6', lines: [
      [N, 'Yorganı Ekin’in yatağına serip köşelerini askeri bir düzgünlükte topluyor, tam Ekin’in toplama şekliyle. Nurten Abla bunu bir yıl boyunca her sabah kapıdan görmüş olmalı.'],
      ['nurten', 'Bir gece. Yine bir gece. Kural benim. Ama bu son kural esnetişim bu dönem. Bundan sonrası Cengiz Bey’in dosyasında.'],
      [N, 'Çıkarken Profesör’e ve yavrusuna bakıp gülümsüyor. “Kaktüs korkunca yavrular, bilir misin? Kuruyacağını sanınca. Bu kaktüs bu dönem biraz korkmuş. Ama ölmemiş.”'],
      [N, 'Ayak sesleri merdivende yavaş yavaş uzaklaşıyor. Ekin çantasını yatağa bırakıp yorganın kenarına dokunuyor. Kendi annesinin değil, birinin annesinin diktiği bir yorgan.'],
      [N, 'Ekin ısıtıcıyı dolabın arkasından çıkarıyor. İki bardak, seninkine bir şeker. Bir kere sordu, bir daha sormadı. Bu odada bazı şeyler hiç değişmeyecek.']] },

    // Mini oyun (sıra): Nurten Abla'nın askerî yatak usulü.
    g10sira: { set: 'oda', mood: 'gece', on: ['nurten', 'ekin'], lines: [
      ['nurten', 'Otuz yıldır bu yurtta yatak yapılır, ben izlerim. Bu gece sen yap, ben söyleyeyim.'],
      [N, 'Ekin kenarda duruyor, gülmemeye çalışıyor. Saniye Hanım’ın yorganı yatağın ayak ucunda bekliyor.']],
      ipucu: 'Nurten Abla der ki: önce çarşaf, kırışıksız. Köşeler üçgen katlanır. Yorgan bir karış içeride durur. Yastık pencereye bakar. Üstüne hiçbir şey konmaz, yatak nefes alır.',
      oyun: { tur: 'sira', soru: 'Yatağı Nurten Abla’nın usulüyle yap.', hata: 2,
        kartlar: ['Çarşafı kırışıksız ser', 'Köşeleri üçgen katla', 'Yorganı bir karış içeride ser', 'Yastığı pencereye baktır', 'Üstüne hiçbir şey koyma'],
        sonucMetni: { dogru: 'Beş adım. Nurten Abla köşeye parmağını bastırıp bakıyor. “Askerde bile böyle olmazdı.”', yanlis: 'Yorganı çarşaftan önce serdin. Nurten Abla iç çekip yorganı geri topluyor.' } },
      choices: [
        { t: 'Yatak usulüyle yapıldı.', to: 'g10sira_iyi', sonuc: 'dogru', set: 'g10_yatak_tam', adim: 'o10_kapi.yatak' },
        { t: 'Yatak yarım kaldı.', to: 'g10sira_kotu', set: 'g10_yatak_yarim' }] },

    g10sira_iyi: { set: 'oda', mood: 'gece', on: ['nurten', 'ekin'], lines: [
      ['nurten', 'Tamam. Bu yatak bahara kadar bekler. Kimseye vermem.'],
      ['ekin', 'Abla, ben bu yatağa yatmaya kıyamam şimdi.']],
      next: 'j5c' },

    g10sira_kotu: { set: 'oda', mood: 'gece', on: ['nurten', 'ekin'], lines: [
      ['nurten', 'Olsun. Usulü öğrenmek bir dönem sürer. Sen de bahara kadar öğrenirsin.'],
      [N, 'Nurten Abla köşeleri kendi eliyle düzeltiyor. Ekin bakıyor, ezberliyor.']],
      next: 'j5c' },

    j6: { set: 'oda', mood: 'gece', on: ['ekin'], lines: [
      [N, 'Gece 214’te saat 03:10. Masa lambası yanıyor, pervazda Profesör ve yavrusu, masada mavi defter. Ve Ekin’in yatağında, iki haftadır ilk kez, Ekin.'],
      [N, 'Bir gece için daha döndü, Nurten Abla izin verdi ve yine kural benim dedi, bu sefer gülerek. Bir gece önce kapıyı aralık bırakmıştın. Bu gece Ekin o kapıdan girdi.', 'kapi_aralik'],
      [N, 'Ekin yatağın kenarında oturuyor, çıplak ayakları soğuk parkede ama çekmiyor. Elinde bir çay bardağı var. Seninkine yine bir şeker atılmış.'],
      [N, 'Ekin’in sırt çantasının ağzı açık. İçinde katlanmış, unlu bir önlük, kenarlarında üç renk olan bir moleküler biyoloji kitabı ve bir şey taşımak için getirilmiş küçük, boş bir saksı var.'],
      ['ekin', 'Babam yarın köye dönüyor. Annem bekliyor. Benim dilekçem kabul edildi. Bahar. Ocakta dönebilirim. Ya da bir dönem daha annemin yanında kalırım. Ya da Remzi Usta’nın gece vardiyasında kalırım, gündüz okula giderim. Üç yol var. Hepsi doğru. Hepsi zor.'],
      [N, 'Mehmet Amca’ya Ekin’i anlatmıştın. Bugün köyün grubunda Ekin’in fotoğrafı yine dolaşıyor, altında: “Gururumuz.” Ekin okumuş. Telefonu yatakta, ekranı yukarı.', 'koy_savun'],
      [N, 'Ekin’in telefonunda gece yarısı babasından mesaj: “Pansiyondayım. Yarın sabah otobüs. Annene ekmeği götürüyorum, yamuk olanı. Sen ne zaman gelirsen gel. Tarla bekler. Martılar da.” Ekin sana gösterip telefonu ters çeviriyor.'],
      [N, 'Saat 03:16, telefonlar sessiz. Fısıltı yok artık. Odada iki kişi, ikiniz de öbürünün uyanık olduğunu biliyorsunuz, ilk gece gibi. Ama bu sefer kimse çanta toplamıyor.'],
      [N, 'Ekin çayından bir yudum alıp yüzünü buruşturuyor, çok sıcak, yine de içiyor. “Fırında bu saatte hamur kabarır. Hamur kabarırken fırın susar, usta da susar. Ben o sessizliği severdim. Burada da aynısı var.”'],
      [N, 'Pencereden bir fener ışığı geçiyor. Bahçedeki güvenlik görevlisi banktaki kediye bakıyor, kedi de ona. Görevli yürüyüp gidiyor, kedi kalıyor. Bu bahçede son sözü hep kedi söylüyor.'],
      ['ekin', 'Biliyor musun, bu odanın anayasasının dördüncü maddesini sen yazdın. Ya da yazmadın. Ben hep düşündüm, sen olsan ne yazardın. Şimdi biliyorum.'],
      [N, 'Ekin elini yorganın kenarlarındaki dikiş izlerinde gezdiriyor. “Saniye Hanım bana mantı yapmayı öğretti. On yıldır kimseye bir şey öğretmemiş. Ben öğrendim. Kötü yapıyorum. Ama yapıyorum.”'],
      [N, 'Köşeler üçgen, yorgan bir karış içeride. Nurten Abla’nın usulü. Ekin bozmaya kıyamıyor.', 'g10_yatak_tam'],
      [N, 'Yorganın bir köşesi yere sarkıyor. Ekin çekip düzeltiyor, Nurten Abla gibi değil, kendi gibi.', 'g10_yatak_yarim'],
      [N, 'Pervazdaki küçük yavruya bakıp “Adını koydun mu?” diye soruyor. Daha koymadın. Ekin biraz bekleyip omuz silkiyor. “Asistan. Profesör’ün asistanı.” Gülüyor, sen de gülüyorsun.'],
      [N, 'Ekin dolabın kapağını açıyor, 214 Anayasası’nın altına kalemle bir şey yazıyor, ama sana göstermeden kapağı kapatıyor.'],
      [N, 'Ekin yorganı çenesine çekiyor, tavandaki yıldızlara bakıyor. “Biri düşmüş.” Masadaki yıldızı alıp yatağa çıkıyor, yerine yapıştırıyor. Yıldız yeşil yeşil yanıyor.'],
      [N, 'Saat 03:17 ve pencerenin dışında bahçe karanlık. Banktaki kedi kapıya bakıyor. Bu gece kimseyi beklemiyor gibi, yalnızca bakıyor.'],
      [N, 'Gece yarısından mesajlar. Sarp: “Program bitti. Gelirsen ışığı açarım.” Ilgaz: “Kutu kapının önünde. Açma, ciddiyim. Ya da aç.” Barış: “Üçte uyanığım. Ne yapalım?” Remzi Usta’dan sabit hattan: “Önlüğün asılı.”'],
      [N, 'Su’nun yeni hesabında ilk fotoğraf duruyor. Altı bin kişiden bin iki yüzü beğenmiş. Gerçek bir sayı.', 'g10_su_gercek'],
      [N, 'Su’nun yeni hesabının profil fotoğrafı hâlâ boş, gri bir daire. Su “Bulacağım” yazmış.', 'g10_su_bekle'],
      [N, 'Annenin son mesajı da orada: “Ekin’e selam söyle. Kaktüsü de sula. Fazla değil.”', 'g10_anne_bilir'],
      [N, 'Annenin “ben beklerim”i hâlâ en altta. Yarın arayacaksın. Gerçekten.', 'g10_anne_bekler'],
      [N, 'Bu gece ilk kere kimse senin adına fısıldamıyor. Hangi kapıya yürürsen yürü, kendi sesinle yürüyeceksin.', 'o10_kapi'],
      [N, 'Masada mavi defter, cebinde belki bir peçete, telefonda altı bin kişiye gidebilecek boş bir sayfa. Ekin sana bakıyor. Kırk bir hafta, dört kişi, bir kaktüs ve yavrusu. Bu gecenin sonunda ne yapacaksın?']],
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
