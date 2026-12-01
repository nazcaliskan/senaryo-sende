import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 8: "Belediye"
// Perşembe. Selin ile Onur'un "gizli" resmi nikâhı. Sabah anneannenin imza provası, belediye önünde iki ailenin konvoyu,
// evlendirme dairesinde şahit krizi, eksik evrak, numaratör kuyruğu, anneannenin nikâh defterine adını kendi eliyle
// yazması. Akşam üç yol: Ege'yle alt katta, Alaz'la sahilde ya da Selin'le fırında. Bölüm Sevim Hanım'ın çantasından
// kazara yapılan canlı yayının sonuçlarıyla biter: Ege'ye Berlin'den, Alaz'a bir dergiden, ikisine de düğün gününe
// denk gelen birer teklif.
//
// EV SAHNESİ NOTU: Karacaların salonu ve mutfağı 'ev' mekânıyla; yatak odaları 'oda'.
// FIRIN NOTU: fırının önü 'sokak' (gece).
// Mekânlar: ev, sokak (belediye önü, Moda sahili, fırın), resmi_daire (evlendirme dairesi), kuzguncuk_oda.
// Anlatıcı ağzından: evlendirme memuru Füsun Hanım, Muhtar Şükrü Bey, Nurten Teyze, Gizem.
// Önceki bölümlerden okunan bayraklar: bel_selin, bel_herkes, bel_anne, okuma_ders, okuma_sir, okuma_anne, sen_oku,
//   ameliyat_simdi, ameliyat_sonra, kucuk_dugun, yer_kucuk, borc_ege_kira, borc_aile, borc_dayi, tarafc_sakla,
//   tarafc_dinle, tarafc_selin, alaz_randevu, alaz_hayir, madde_sil, madde_ege, ege_kal_de, araba_kemal, oy_kemal.
// Bu bölümün bayrakları:
//   imza_yardim / imza_parmak / imza_kendi       sabah imza provası
//   kapi_ac / kapi_tut / kapi_sepet              belediyenin kapısında iki aile
//   sahit_anneanne_ben / sahit_anneanne_ege / sahit_ben_ege   şahitler
//   evrak_kos / evrak_baba / evrak_memur         eksik evrak
//   koridor_ege / koridor_alaz / koridor_selin   numaratör kuyruğunda kiminle
//   yaz_bekle / yaz_el / yaz_parmak              anneannenin adı defterde
//   aksam_ege / aksam_alaz / aksam_selin         akşamı kiminle geçirdin (10. bölüm okur)
//   ege_yakin / ege_sarki / ege_yavas            alt katta Ege (yalnızca aksam_ege)
//   alaz_yakin / alaz_kare / alaz_yavas          sahilde Alaz (yalnızca aksam_alaz)
//   selin_hediye / selin_firin / selin_sir       fırında Selin (yalnızca aksam_selin)

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'ev', bolum: 'Bölüm 8 · Belediye', on: ['anneanne', 'anne'], lines: [
      [N, 'Perşembe, sabah yedi. Mutfak masasında anneannen, önünde bir kâğıt, elinde bir kurşun kalem. Kâğıdın üstünde yirmi kez aynı kelime, yirmi ayrı biçimde: SANİYE. Yirmi birincisini yazıyor.'],
      [N, 'Anneannen dün gece Kuzguncuk’tan geldi; Turgut Dayı bıraktı. Burada uyudu, Arda’nın odasında, Arda kanepede. Sabah beşte kalkmış. Kalemi annenin çekmecesinden bulmuş. Kalemtıraşı yok; kalemi bıçakla açmış. Mutfağın köşesinde ince ahşap talaşlar.'],
      [N, 'Çarşamba kursunda büyük harfli kâğıdı sen tutmuştun. Anneannen o kâğıttan kopya çekiyor şimdi: S, A, N. İ harfinin noktasını her seferinde unutuyor, sonra geri dönüp koyuyor. Nokta bazen harften uzağa düşüyor; bir yıldız gibi.', 'okuma_ders'],
      [N, 'Mavi defterin sırrını yalnızca sen biliyordun. Şimdi anneannen mutfakta, annenin önünde, açıkça yazıyor. Sırrını saklamayı bırakmış. Ya da düğün sırların hepsini masaya döktürüyor.', 'okuma_sir'],
      [N, 'Annen anneannenin karşısında oturuyor. Kursu biliyor artık; anneannen hastaneden sonra söyledi. Annen o günden beri annesine her sabah bir kelime yazıp buzdolabına asıyor. Bugünkü kelime: NİKÂH. Şapkalı.', 'okuma_anne'],
      [N, 'Anneannen ameliyat oldu. Geçen hafta. Sağ gözünde hâlâ bir bant, sol gözünde yeni bir gözlük. Dünyayı yarım ama net görüyor. Harfler kâğıdın üstünde ilk kez yerinde duruyor. “Harfler kıpırdamıyor artık” diyor. “Önce kıpırdıyorlardı. Karınca gibi.”', 'ameliyat_simdi'],
      [N, 'Anneannen ameliyatı düğünden sonraya bıraktı. Harfleri kâğıda burnunu değdirecek kadar eğilerek yazıyor. Kalemin ucu bazen satırdan kayıyor. Anneannen kâğıdı çevirip yeniden başlıyor. Yirmi kez.', 'ameliyat_sonra'],
      [N, 'Annen çay koyuyor. Anneannenin bardağını kâğıdın tam yanına koyuyor, bir karış uzağa değil. Anneannen bardağı görmeden eliyle buluyor. Annen bunu izliyor ve bir şey söylemiyor; ama gözleri annesinin elinde.'],
      [N, 'Baban mutfak kapısında beliriyor; pijamalı, sargılı eli göğsünde. Masaya bakıyor, yirmi bir SANİYE’ye. Bir şey demeden mutfaktan çıkıyor, bir dakika sonra elinde bir kalemtıraşla geri geliyor. Arda’nın eski okul çantasından bulmuş. Kalemtıraşı anneannenin önüne koyup çıkıyor. Yine bir şey demeden.'],
      [N, 'Arda kanepeden kalkmış, kapının pervazına yaslanmış, saçı yastık biçiminde. Anneannesinin yazışını izliyor. “Anneanne” diyor, “E’yi böyle yaz.” Havaya parmağıyla bir E çiziyor; üç yatay çizgi, bir dikey. Anneannen havadaki E’yi göremiyor ama gülüyor.'],
      ['anneanne', 'Saat onda nikâh defterine adımı yazacağım. Selin’in nikâhında. Şahit olarak. Kırk dokuz yıl önce kendi nikâhımda parmak bastım. Deden yazdı benim adımı, yanına parmak bastım. Kızımın nikâhında da parmak bastım. Bu sefer yazacağım.'],
      [N, 'Yirmi birinci SANİYE kâğıdın kenarından taşıyor. E harfi masaya düşüyor; yarım. Anneannen kalemi bırakıp ellerine bakıyor. Elleri titriyor. Yaşlılıktan değil. Heyecandan.'],
      ['anneanne', 'Sen yanımda ol. Kaleme yardım edecek misin, yoksa bir yedek parmak mı lazım, yoksa beni kendi hâlime mi bırakacaksın? Söyle. Ben senin dediğini yaparım bugün.'],
      [N, 'Anneannen kalemi sana uzatıyor. Kalemin ucu yine kırılmış. Ne yapacaksın?']],
      ipucu: 'Anneannen bugün hayatında ilk kez bir deftere adını yazacak. Ona el vermek, bir yedek plan vermek ya da onu kendi eline bırakmak: her biri o defterde adının nasıl duracağını değiştirir.',
      choices: [
        { t: 'Kalemi aç. Elini elinin üstüne koy. Birlikte yazın.', to: 'h1', set: 'imza_yardim', guven: { selin: +1 }, toast: 'İki el, bir kalem. S harfi düzgün çıktı.' },
        { t: '“Yazamazsan parmak bas anneanne. Ayıp değil.”', to: 'h1', set: 'imza_parmak', toast: 'Anneannen mürekkep yastığını çantasına koydu. Gizlice.' },
        { t: 'Kalemi aç, geri ver. “Sen yazarsın.” Bir şey yapma.', to: 'h1', set: 'imza_kendi', toast: 'Anneannen yirmi ikinci kez yazdı. Bu sefer kâğıda sığdı.' }] },

    h1: { set: 'sokak', on: ['selin', 'onur', 'sevim', 'baba'], lines: [
      [N, 'Kalemi açıyorsun. Anneannenin elinin üstüne kendi elini koyuyorsun. Birlikte yazıyorsunuz: S. A. N. Senin elin harflerin yolunu biliyor, onunki biçimini. İ’nin noktasında anneannen elini çekip noktayı kendisi koyuyor. Doğru yere. “Bunu ben koyarım” diyor.', 'imza_yardim'],
      [N, '“Yazamazsan parmak bas.” Anneannen başını sallıyor. Annenin çekmecesinden mürekkep yastığını alıp çantasına koyuyor; gizlice, utanarak. Yedek plan. Ama sonra kalemi alıp yirmi ikinci kez yazıyor. Daha kararlı.', 'imza_parmak'],
      [N, 'Kalemi açıp geri veriyorsun. Bir şey yapmıyorsun. Anneannen yirmi ikinci kez yazıyor. Bu sefer kâğıda sığıyor. Bütün harfler, E dahil. Anneannen kâğıdı katlayıp broşunun altına, yakasının içine sokuyor. Kalbinin üstüne.', 'imza_kendi'],
      [N, 'Sabah dokuz buçuk. Belediyenin önü. Taş merdivenler, bir bayrak direği, kapının yanında “Evlendirme Dairesi” yazan pirinç bir tabela. Merdivenlerin dibinde bir simitçi, bir çiçekçi, bir de üç kişilik bir gelin grubu. Onların gelini kırmızı giymiş.'],
      [N, 'Kırmızılı gelin merdivenin dibinde ağlıyor; damat yok. Damat trafikte. Gelinin annesi telefonla bağırıyor. Çiçekçi geline bir gül uzatıyor, bedava. Bir belediye kapısının önünde her sabah on hikâye başlar ve on hikâye biter.'],
      [N, 'Selin merdivenlerin başında. Gelinlik değil; krem rengi, sade bir elbise. Ayağında beyaz spor ayakkabı. Elinde küçük bir buket; Gizem sabah çiçekçiden almış. Onur yanında, lacivert takımla, cebinde bir paket mendil, gözlerinde bir şaşkınlık. Gizli nikâh. Sadece ikisi.'],
      [N, 'Selin’e “Perşembe sadece ikiniz, ben kapıyı tutarım” demiştin. Kapıdasın. Ama merdivenlerin dibine iki araba yanaşıyor; Kemal Bey’in gri arabası ve Sevim Hanım’ın beyaz, ezik arabası. Arkasından bir taksi, içinde Nurten Teyze ve iki kuzen.', 'bel_selin'],
      [N, 'Gruba “Herkes gelsin” yazmıştın. Herkes geliyor. Kemal Bey’in arabası, Sevim Hanım’ın arabası, bir taksi, bir minibüs; minibüsten Necla Abla iniyor, bilezikleriyle. Gizli nikâhın en kalabalığı. Selin merdivenin başında elini alnına götürüyor ve gülüyor.', 'bel_herkes'],
      [N, 'Annene “Bu sefer yazma” demiştin. Yazmamış. Ama sabah yedide kapıdan çıkıp “Fırına gidiyorum” demiş. Fırına gitmemiş. Şimdi Kemal Bey’in arabasından iniyor, babanla, Arda’yla, Defne’yle. Yazmadan gelmiş. Annenin sözü buydu.', 'bel_anne'],
      [N, 'Baban arabadan iniyor. Sağ eli hâlâ sargılı ama sargı incelmiş. Takım elbise, kravat. Pazar kravatı, perşembe günü. Kemal Bey arabayı kilitleyip yanına geçiyor. İki adam merdivenlerin dibinde yan yana duruyor; bir yöneticiyle bir un tüccarı.'],
      [N, 'Kemal Bey ile baban un çuvallarının üstünde ilk çaylarını içeli bir ay oldu. Şimdi aynı arabadan inip aynı merdivene bakıyorlar. Kemal Bey babanın kravatının ucundaki un lekesini parmağıyla siliyor; baban kıpırdamıyor.', 'oy_kemal'],
      [N, 'Arda arabanın arka kapısından iniyor, Defne’nin elini tutarak. Kemal Bey kızının elinin nerede olduğunu görüyor. Bir şey demiyor. Şapkasını düzeltiyor. Bu, Kemal Bey’in onay biçimi; bütün apartman bunu artık biliyor.'],
      [N, 'Sevim Hanım arabasından iniyor. Telefonu çubukta değil; çantasında. Çantasının fermuarını kapatıp iki eliyle tutuyor; söz verdi, yayın yok. Çantanın içinde bir şey titriyor. Sevim Hanım bakmıyor.'],
      [N, 'Sevim Hanım’ın arkasından Ege iniyor. Takım elbise. Lacivert, biraz bol; Onur’un eski takımı olmalı. Kravatı yok. Kulaklığı boynunda, takım elbisenin yakasıyla bir garip duruyor. Ege kulaklığı çıkarıp cebine koyuyor. Sonra çıkarıp yine takıyor.'],
      [N, 'Anneannen Turgut Dayı’nın koluna girmiş, merdivenin dibine geliyor. Yakasında broş. Broşun altında yirmi ikinci SANİYE. Merdivenlere bakıp “Bunlar Kuzguncuk’tan dik” diyor. Turgut Dayı “Anne, bunlar beş basamak” diyor. Anneannen “Beş basamak da dik olur” diyor.'],
      [N, 'Merdivenlerin başındaki kapı, evlendirme dairesinin kapısı, senin elinin altında. Selin’in arkasında. Selin sana dönüp bakıyor. Gözleri bir şey soruyor ve cevabı senden bekliyor; ilk kez kendi düğününde bir kararı başkasına bırakıyor. Kapının önünde iki aile. Ne yapacaksın?']],
      ipucu: 'Bir kapı, iki aile, bir gizli nikâh. Kapıyı açmak, tutmak ya da bir şartla açmak; içeride kimin evet diyeceğini değil, kimin duyacağını belirler.',
      choices: [
        { t: 'Kapıyı ardına kadar aç: “Girin. Hepiniz.”', to: 'h2', set: 'kapi_ac', guven: { selin: -1 }, toast: 'Necla Abla’nın bilezikleri koridorda şıkırdadı.' },
        { t: 'Kapıyı tut: “Sadece şahitler. Diğerleri dışarıda bekleyecek.”', to: 'h2', set: 'kapi_tut', guven: { selin: +1 }, toast: 'Nurten Teyze merdivende oturdu. Söylenerek.' },
        { t: 'Bir sepet iste çiçekçiden: “Herkes girer, telefonlar sepete.”', to: 'h2', set: 'kapi_sepet', toast: 'Çiçekçi bir sepet verdi. İçinde biraz toprak vardı.' }] },

    h2: { set: 'resmi_daire', on: ['selin', 'onur', 'anneanne', 'ege'], lines: [
      [N, 'Kapıyı ardına kadar açıyorsun. Herkes giriyor. Necla Abla’nın bilezikleri koridorda şıkırdıyor, Nurten Teyze’nin topukları granitte takırdıyor. Evlendirme dairesinin memuru başını kaldırıp kalabalığa bakıyor ve gözlüğünü çıkarıyor. Selin sana bakıyor; bir şey demiyor. Ama elindeki buketi biraz fazla sıkıyor.', 'kapi_ac'],
      [N, 'Kapıyı tutuyorsun. “Sadece şahitler.” Nurten Teyze merdivende oturup söyleniyor. Sevim Hanım kapının önünde volta atıyor. Baban ile Kemal Bey merdivende yan yana oturup birbirine bir şey anlatıyor. Selin içeriden sana başını sallıyor. Dışarıda kalanlar bir saat sonra ne olduğunu kapının aralığından öğrenecek.', 'kapi_tut'],
      [N, 'Çiçekçiden bir sepet istiyorsun. İçinde biraz toprak var. Herkes telefonunu toprağın üstüne koyuyor; Sevim Hanım en son, çantasıyla birlikte. Çanta sepete sığmıyor. Sevim Hanım çantayı kucağına alıp “Telefon içinde” diyor. “Fermuarı kapalı.” Selin sana bakıp gülüyor. Veda gecesinin sepeti geri döndü.', 'kapi_sepet'],
      [N, 'Evlendirme dairesi. Uzun bir koridor, granit taklidi zemin, yarıya kadar ahşap kaplı duvarlar. Metal bekleme sıraları, birbirine kenetli. Duvarda numaratör; kırmızı rakamlar. Şu an kırk iki. Selin’in elindeki kâğıtta kırk yedi yazıyor.'],
      [N, 'Koridorun sonunda nikâh salonu: küçük, bordo perdeli, bir masa, iki sandalye, iki sandalye daha, masanın üstünde bir kalem ve bir defter. Defter kalın, kırmızı ciltli. Masanın arkasında evlendirme memuru Füsun Hanım; ellilerinde, saçları kısa, gözlükleri zincirli değil, başının üstünde.'],
      [N, 'Koridorun duvarında bir pano. Panoda evlendirme dairesinin kuralları, bir çiçekçi kartı, bir de el yazısıyla bir not: “Pirinç atmak yasaktır. Kedi kayar.” Kedi kim, bilmiyorsun. Ama birinin bu notu yazdığı bir gün olmuş.'],
      [N, 'Füsun Hanım bir dosya açıyor. Selin’in evraklarını kontrol ediyor. Sonra başını kaldırıyor. “Şahitler?” diyor. “İki kişi. Kimlikleriyle.”'],
      [N, 'Selin evrak dosyasını Füsun Hanım’a uzatırken dosyanın kapağına bir etiket yapıştırdığını görüyorsun: “Nikâh. Gizli.” Altı üç kez çizili. Füsun Hanım etiketi okuyor, koridordaki kalabalığa bakıyor ve bir kaşını kaldırıyor.'],
      [N, 'Selin bir an duruyor. Tablosunda şahitler satırı vardı. İki isim: anneanne ve sen. Onur’un tablosu yok ama bir dileği var: Ege. Onur Selin’e bakıyor, mendilini katlıyor. “Efendim” diyor, “kardeşim de... yedi yıl sonra...” Cümlesini bitirmiyor.'],
      [N, 'Anneannen çantasını göğsüne bastırmış, kapının yanında. Yakasının altında yirmi ikinci SANİYE. Sabahtan beri tek bir kelime için hazırlanıyor. Ege koridorun öbür ucunda, sırtı duvarda. Kulaklığı boynunda. Şahit olmayı istemiyor gibi; ama gözü defterde.'],
      [N, 'Ege sana “Kal” dediğin günden beri her sabah anneannenin alt katında uyanıyor, kira olarak Turgut Dayı’nın borcuna yatırılan bir para karşılığında. Dedenin sedirinde. Takvim koparılmamış. Bugün oradan, Kuzguncuk’tan, takım elbiseyle gelmiş.', 'borc_ege_kira'],
      [N, 'Füsun Hanım iki parmağını kaldırıyor. “İki şahit. Ne eksik ne fazla.” Selin sana dönüyor. “Sen seç” diyor. “Bugün ben karar vermeyeceğim. Ben sadece evet diyeceğim.” Kimin adı deftere yazılacak?']],
      ipucu: 'Bir nikâh defterinde iki satır var. O satırlara kimin adının yazılacağı, bu ailenin bir sonraki kuşağa hangi hikâyeyi anlatacağını değiştirir.',
      choices: [
        { t: '“Anneannem ve ben.”', to: 'h3', set: 'sahit_anneanne_ben', guven: { selin: +1 }, toast: 'Anneannen çantasını açtı. Kalemi çıkardı.' },
        { t: '“Anneannem ve Ege.”', to: 'h3', set: 'sahit_anneanne_ege', guven: { ege: +1 }, toast: 'Onur mendilini yüzüne bastırdı.' },
        { t: '“Ben ve Ege. Anneannem anı defterine yazsın, kimse acele ettirmesin.”', to: 'h3', set: 'sahit_ben_ege', guven: { ege: +1, selin: -1 }, toast: 'Anneannen bir an durdu. Sonra başını salladı.' }] },

    h3: { set: 'resmi_daire', on: ['selin', 'baba'], lines: [
      [N, '“Anneannem ve ben.” Anneannen çantasını açıp kalemi çıkarıyor. Mürekkep yastığı da çantada; görüyorsun ama anneannen ona dokunmuyor. Füsun Hanım iki kimlik istiyor. Anneannenin kimliği eski, fotoğrafı otuz yıllık. Füsun Hanım fotoğrafa bakıp gülümsüyor. “Hiç değişmemişsiniz” diyor. Yalan. Güzel bir yalan.', 'sahit_anneanne_ben'],
      [N, '“Anneannem ve Ege.” Onur mendilini yüzüne bastırıyor; aksırmıyor, ağlıyor. Ege koridorun ucundan geliyor, takım elbisesinin düğmesini ilikleyerek. Anneannenin yanında duruyor. Anneannen Ege’nin koluna giriyor. “Kiracım” diyor Füsun Hanım’a. “İyi çocuk. Kirasını erken öder.”', 'sahit_anneanne_ege'],
      [N, '“Ben ve Ege.” Anneannen bir an duruyor. Yakasının altındaki kâğıda dokunuyor. Sonra başını sallıyor. “Anı defteri” diyor. “Ben anı defterine yazarım. Orada kimse acele ettirmez. Orada kimse bana sıra numarası vermez.” Ege sana bakıyor; bunu sana değil, anneanneye borçlu olduğunu biliyor.', 'sahit_ben_ege'],
      [N, 'Füsun Hanım dosyayı karıştırıyor. Bir kâğıt arıyor. Bulamıyor. Dosyayı bir kez daha karıştırıyor. Başını kaldırıyor. “Damadın nüfus kayıt örneği eksik” diyor. “Son altı ay içinde alınmış olmalı. Bu, yedi ay önce alınmış.”'],
      [N, 'Selin’in yüzü bembeyaz. Selin’in tablosunda bu kâğıdın bir satırı vardı; yeşildi. Selin satırı kontrol etmiş, tarihi kontrol etmemiş. Hayatında ilk kez tablosu bir tarihi kaçırmış. Selin elindeki buketi Onur’a veriyor ve iki eliyle yüzünü kapatıyor.'],
      ['onur', 'Efendim. Ben aldım efendim. Yedi ay önce. Teklif ettiğim hafta. Çok heyecanlıydım efendim. Erken aldım.'],
      [N, 'Selin parmaklarının arasından Onur’a bakıyor. Yedi ay önce. Teklif haftası. Kedinin altına düşen yüzük. Onur o hafta belediyeye gidip bir kâğıt almış, kimseye söylemeden; evet diyeceğini bilmeden. Selin ellerini yüzünden çekiyor. Bir şey diyecek; diyemiyor. Onur’un mendilini alıp kendi gözlerine bastırıyor.'],
      [N, 'Füsun Hanım saatine bakıyor. “Saat on bire kadar getirirseniz bugün kıyarım” diyor. “Sonra öğle arası. Öğleden sonra iki nikâhım daha var. Perşembe dolu.” Numaratör kırk dörde geçiyor.'],
      [N, 'Kapının aralığından Nurten Teyze’nin sesi: “Ne oldu? Ne eksik?” Biri cevap veriyor: “Damadın kâğıdı.” Nurten Teyze: “Ben demiştim!” Neyi dediğini kimse bilmiyor. Nurten Teyze her şeyi önceden demiştir.'],
      [N, 'Baban koridorun ucunda, sargılı eliyle telefonunu tutuyor. Otuz iki yıl bankacılık. Bürokrasiyi rüyasında görür. Bir şey söyleyecek gibi ağzını açıyor; Kemal Bey yanında, arabanın anahtarını parmağında çeviriyor. Arabanın anahtarı ve bir bankacının telefonu.'],
      [N, 'Kemal Bey o arabayla babanı hastaneye götürmüştü; ikisi baş başa. Bu sabah aynı arabayla belediyeye geldiler. Kemal Bey anahtarı babana uzatıyor gibi tutuyor. Bir teklif.', 'araba_kemal'],
      [N, 'Nüfus müdürlüğü iki sokak ötede. Muhtarlık da işe yarar belki; Muhtar Şükrü Bey sabahtan beri merdivenlerin dibinde, kasketiyle, anneannenin şahitliğini görmeye gelmiş. Kırk beş dakika var. Ne yapacaksın?']],
      ipucu: 'Bir kâğıt eksik, kırk beş dakika var. Koşmak, bilen birine güvenmek ya da masanın öbür yanındaki insanı ikna etmek; her biri bu nikâhın bugün mü kıyılacağını değiştirir.',
      choices: [
        { t: 'Onur’un kolunu tut: “Koş!” Şükrü Bey’i de al.', to: 'h4', set: 'evrak_kos', toast: 'Üç kişi merdivenleri ikişer ikişer indi.' },
        { t: '“Baba. Sen bankacıydın. Bu kâğıdı nereden alırız?”', to: 'h4', set: 'evrak_baba', toast: 'Baban sargılı elini kaldırdı. “E-devlet” dedi. “Ama şifresi...”' },
        { t: 'Füsun Hanım’la konuş: “Size bir hikâye anlatayım. Bir veteriner, bir kedi, bir yüzük.”', to: 'h4', set: 'evrak_memur', guven: { selin: +1 }, toast: 'Füsun Hanım gözlüğünü indirdi.' }] },

    h4: { set: 'resmi_daire', on: ['alaz', 'ege', 'selin'], lines: [
      [N, 'Onur’un kolunu tutup koşuyorsun. Şükrü Bey kasketini başına bastırıp arkanızdan. Nüfus müdürlüğü iki sokak ötede. Kuyruk. Şükrü Bey kuyruğun başındaki memura bir şey söylüyor; memur Şükrü Bey’in eski postacılığından tanıdığı biri çıkıyor, yirmi yıl önce mektuplarını getiren adam. Kâğıt on dakikada basılıyor. Onur kâğıdı göğsüne bastırıp geri koşuyor. Aksırarak.', 'evrak_kos'],
      [N, '“Baba, sen bankacıydın.” Baban sargılı elini kaldırıyor. “E-devlet” diyor. “Ama şifresi...” Onur şifresini hatırlamıyor. Baban sağlam eliyle Onur’un telefonunu alıyor; otuz iki yıllık bir müşteri temsilcisinin sabrıyla, bir şifre sıfırlamasını adım adım yapıyor. Kemal Bey arabadan taşınabilir yazıcısını getiriyor; un faturaları için. Kâğıt koridorun ortasında basılıyor. Füsun Hanım gülüyor.', 'evrak_baba'],
      [N, 'Füsun Hanım’a bir hikâye anlatıyorsun. Bir veteriner, bir kedi, yere düşen bir yüzük, kediden özür dileyen bir adam. Yedi ay önce heyecanla alınmış bir kâğıt. Füsun Hanım gözlüğünü indiriyor. Bir süre susuyor. Sonra “Benim kocam da bana bir köpeğin önünde evlenme teklif etti” diyor. “Köpek havladı. Ben evet dedim.” Telefonu alıp nüfusu arıyor. Kâğıt e-postayla geliyor.', 'evrak_memur'],
      [N, 'Kâğıt tamam. Numaratör kırk altı. Bir sonraki numara Selin’in. Koridorun metal sıralarında herkes bekliyor; dışarıda kalanlar kapının aralığından bakıyor, içeri girenler sıralara sıkışmış.'],
      [N, 'Metal sıraların birinde baban ile Kemal Bey yan yana. Kemal Bey ceketinin cebinden bir paket çekirdek çıkarıyor. Babana uzatıyor. Baban sargılı eliyle alamıyor; Kemal Bey çekirdeği babanın avucuna döküyor. İki adam bir evlendirme dairesinin koridorunda çekirdek çitliyor. Füsun Hanım kapıdan bakıp bir şey demiyor.'],
      [N, 'Kırmızılı gelin koridora giriyor; damadı gelmiş, saçı dağınık, nefes nefese. Kırk sekiz numara onlar. Selin onlara bakıp gülümsüyor. Kırmızılı gelin de Selin’e. İki gelin, bir koridor, iki numara arayla.'],
      [N, 'Koridorun öbür ucunda biri kapıdan giriyor. Boynunda yalnızca küçük makine; büyük olanı yok. Alaz. Kimse onu çağırmadı. Selin’in tablosunda gizli nikâhın fotoğrafçısı yok. Ama Onur dün gece Alaz’ı aramış: “Efendim, sadece bir fotoğraf. Bir tane. Selin’e söylemeyin.”'],
      [N, 'Selin Alaz’ı görüyor. Bir an kaşları çatılıyor. Sonra Onur’a bakıyor. Onur mendilini burnuna götürüp sahte bir aksırık yapıyor. Selin gülüyor. “Bir tane” diyor Alaz’a, iki parmağını kaldırarak. “İki parmak, bir fotoğraf. Anladın mı?”'],
      [N, 'Alaz başını sallayıp iki parmağını kaldırıyor; asker selamı gibi. Sonra koridordaki herkese bakıyor. Anneanne, Kemal Bey, Necla Abla, belediyenin kedisi. Parmaklarının arasından bir kadraj yapıyor ve kimseyi çekmeden indiriyor. Bir fotoğrafçının en zor işi: bir tane.'],
      [N, 'Selin on dördüncü maddeyi silmişti. Alaz bunu biliyor; Selin ona sözleşmenin yeni hâlini yollamıştı, on üç maddeyle. Alaz koridorda sana bakarken o eksik maddenin boşluğunu bakışına koyuyor.', 'madde_sil'],
      [N, 'Selin maddeye bir ek yazmıştı: Damadın kardeşi için de geçerli. Şimdi koridorda iki madde, iki adam, bir numaratör. Ege bir duvarda, Alaz öbüründe. Arada sen.', 'madde_ege'],
      [N, 'Ege ile Alaz koridorun iki ucunda. İkisi de sana bakıyor. Selin bembeyaz, buketi elinde, numaratöre bakıyor. Kırk altı. Bir numara sonra hayatı değişecek. Kırk yedi numaranın gelmesine bir iki dakika var. Kimin yanına gideceksin?']],
      ipucu: 'Bir koridorda iki dakika var. Birinin yanında beklemek, o iki dakikanın içine sığacak bir cümleyi seçmek demek.',
      choices: [
        { t: 'Ege’nin yanına git', to: 'h5', set: 'koridor_ege', guven: { ege: +1 }, toast: 'Ege kulaklığını boynundan çıkarıp sana uzattı.' },
        { t: 'Alaz’ın yanına git', to: 'h5', set: 'koridor_alaz', guven: { alaz: +1 }, toast: 'Alaz küçük makineyi arkasına sakladı.' },
        { t: 'Selin’in yanına git, elini tut', to: 'h5', set: 'koridor_selin', guven: { selin: +1 }, toast: 'Selin’in eli buz gibiydi.' }] },

    h5: { set: 'resmi_daire', on: ['selin', 'onur', 'anneanne'], lines: [
      [N, 'Ege’nin yanına gidiyorsun. Ege kulaklığını boynundan çıkarıp sana uzatıyor. İçinde bir şey çalıyor, çok hafif. Görüldü. Taraf C’nin son şarkısı. Ege “Yeniden kaydettim” diyor. “Dün gece. Alt katta. Dedenin gitarıyla. Yedi yıl sonra. Sözleri aynı. Sonu değişti.”', 'koridor_ege'],
      [N, 'Taraf C’yi Ege’yle dinleyecektin. Kaset cebinde. Ege kulaklığı uzatırken cebindeki kasetin köşesine bakıyor. “Onu dinleme” diyor. “Bunu dinle. Yeni hâli.”', 'tarafc_sakla'],
      [N, 'Alaz’ın yanına gidiyorsun. Alaz küçük makineyi arkasına saklıyor. “Bir fotoğraf” diyor. “Selin Hanım’a söz verdim. Ama bir fotoğraf iki kişiyi çekebilir.” Gülüyor. Sonra ciddileşiyor. “Cumartesi” diyor. “Hâlâ geçerli mi?”', 'koridor_alaz'],
      [N, 'Cumartesi randevusuna evet demiştin. İki gün var. Alaz o iki günü bir koridorda bile sayıyor.', 'alaz_randevu'],
      [N, 'Selin’in yanına gidiyorsun. Elini tutuyorsun. Selin’in eli buz gibi. “Tabloda bu an yoktu” diyor. “Numaratör. Bekleme. Kalbimin bu kadar hızlı atacağını tabloya yazmadım.” Elini daha sıkı tutuyor. “İyi ki yazmadım.”', 'koridor_selin'],
      [N, 'Numaratör kırk yediye dönüyor. Bir zil sesi. Füsun Hanım kapıda: “Karaca, Aydın.” Selin bir nefes alıyor. Onur bir nefes alıyor. İkisi aynı anda adım atıyor ve nikâh salonunun kapısında omuz omuza çarpıyorlar. Gülüyorlar.'],
      [N, 'Selin kapıdan girmeden önce dönüp sana bakıyor. Sonra buketten bir çiçek koparıp sana uzatıyor. Bir papatya. Kutudaki kurumuş papatyanın taze bir kardeşi. Hiçbir şey söylemiyor. İçeri giriyor.'],
      [N, 'Nikâh salonu. Bordo perde, kırmızı defter. Selin ve Onur masanın önünde iki sandalyede. Şahitler iki yanlarında. Kalanlar arkada ayakta ya da kapının aralığında. Alaz en arkada, bir köşede, küçük makinesi elinde, kaldırmadan bekliyor.'],
      [N, 'Kapıyı tutmuştun; kalanlar dışarıda. Kapının aralığından bir göz, bir göz daha, bir kasket. Nurten Teyze’nin sesi: “Ne diyor? Ne diyor?” Sevim Hanım’ın sesi: “Şşşt!” Dışarısı içeriden kalabalık.', 'kapi_tut'],
      [N, 'Sepet, çiçekçinin toprak kokulu sepeti, nikâh salonunun kapısının önünde duruyor. İçinde yirmi telefon. Hiçbiri titremiyor; herkes salonda, hiç kimse dışarıda değil. Sevim Hanım’ın çantası kucağında, fermuarı kapalı.', 'kapi_sepet'],
      [N, 'Füsun Hanım okuyor: “Siz, Selin Karaca, Onur Aydın’ı hiçbir baskı altında kalmadan, kendi özgür iradenizle eş olarak kabul ediyor musunuz?” Selin “Evet” diyor. Hemen. Hiç beklemeden. Tablosuz. Salon alkışlıyor.'],
      [N, 'Selin “Evet” derken sana bakıyor. Bir saniye. Bu evet’in içinde bir zarf, bir kutu, yedi yıl, bir veda gecesi, bir hastane bankı var. Sonra Onur’a dönüyor. Bu evet Onur’un. Ama bir saniyesi senin.'],
      [N, 'Füsun Hanım Onur’a soruyor. Onur ağzını açıyor. Aksırıyor. Salonun penceresinin pervazında, dışarıda, bir kedi oturuyor. Belediyenin kedisi. Onur kediyle göz göze. Bir aksırık daha. Sonra “Evet efendim” diyor. “Kediden özür dilerim. Evet.” Salon kahkahaya boğuluyor.'],
      [N, 'İmzalar. Selin imzalıyor; düzgün, eğik. Onur imzalıyor; mendil elinde. Sonra şahitler. Defterin şahit satırı açık. Kalem bekliyor. Anneannen kalemi alıyor, ya da anı defterinin başına geçiyor.'],
      [N, 'Anneannen defterin üstüne eğiliyor. Kalemi tutuyor. S harfini yazıyor. Yavaş. Çok yavaş. Füsun Hanım saatine bakıyor; öğleden sonra iki nikâhı var. Dışarıda bir sonraki çift, kırk sekiz numara, kapının önünde bekliyor. A harfi. N harfi.'],
      [N, 'Füsun Hanım nazikçe eğiliyor. “Hanımefendi” diyor, “isterseniz parmak basabilirsiniz. Hiç sorun değil. Burada çok kişi basar.” Anneannenin kalemi İ harfinin üstünde duruyor. Salon nefesini tutuyor. Ne yapacaksın?']],
      ipucu: 'Anneannen hayatının ilk imzasını atıyor. Zamana karşı ona bir kapı açabilir, elini tutabilir ya da kararı ona bırakabilirsin. Bu satır kırk yıl sonra okunacak.',
      choices: [
        { t: '“Bekleyin, Füsun Hanım. Yazıyor.”', to: 'h6', set: 'yaz_bekle', guven: { selin: +1 }, toast: 'Füsun Hanım kalemini bıraktı. Bekledi.' },
        { t: 'Yanına diz çök, elini tut', to: 'h6', set: 'yaz_el', toast: 'Anneannenin eli bir an durdu, sonra devam etti.' },
        { t: '“Anneanne, nasıl istersen. Parmak da güzel.”', to: 'h6', set: 'yaz_parmak', toast: 'Anneannen kalemi indirdi. Sonra yine kaldırdı.' }] },

    h6: { set: 'sokak', on: ['anneanne', 'anne', 'alaz'], lines: [
      [N, '“Bekleyin. Yazıyor.” Füsun Hanım kalemini bırakıyor. Bekliyor. Salon bekliyor. Kırk sekiz numara kapının aralığından bekliyor. Anneannen İ’nin noktasını koyuyor. Y. E. Kalemi kaldırıyor. Defterde, şahit satırında, büyük, titrek, bir harfi biraz ters ama okunuyor: SANİYE.', 'yaz_bekle'],
      [N, 'Yanına diz çöküyorsun. Elini tutmuyorsun; elinin altına elini koyuyorsun, düşerse diye. Anneannenin eli bir an duruyor, sonra devam ediyor. Y. E. Kalemi kaldırıyor. Deftere bakıyor. “Ben yazdım” diyor. Sana değil, deftere.', 'yaz_el'],
      [N, '“Nasıl istersen.” Anneannen kalemi indiriyor. Çantasından mürekkep yastığını çıkarıyor. Başparmağını yastığa bastırıyor. Sonra duruyor. Parmağını yastıktan kaldırıp kalemi yeniden alıyor. Y. E. Adını yazıyor. Yanına da parmağını basıyor. İkisi yan yana. Eski ve yeni.', 'yaz_parmak'],
      [N, 'Anneannen adını yazınca salon ayağa kalkıyor. Sırrı bilenler de bilmeyenler de. Annen ağlıyor; cam bezi elinde, gözlerine bastırıyor. Turgut Dayı kapının aralığında, ilk kez kravatı düzgün. Muhtar Şükrü Bey kasketini havaya atıyor ve kasket bir avizeye takılıyor.'],
      [N, 'Anneannen sabah mutfakta yazdığı yirmi ikinci SANİYE’yi yakasından çıkarıp deftere bakıyor, sonra kâğıda. Karşılaştırıyor. “Defterdeki daha güzel” diyor. Kâğıdı annene veriyor. Annen kâğıdı katlayıp cüzdanına koyuyor; çocuklarının ilk diş fotoğraflarının yanına.'],
      [N, 'Anı defteri nikâh masasının ucunda duruyordu. Anneannen ona yazdı, şahit satırına değil. Ama Füsun Hanım anı defterine bakıp başını sallıyor; “Bu defteri ben saklarım” diyor. “Benim de bir defterim olsun.”', 'sahit_ben_ege'],
      [N, 'Füsun Hanım defteri kapatıyor. “On dokuz yıldır bu işi yapıyorum” diyor. “İlk kez bir şahit bana adını yazmayı öğrendiğini söyledi. Bunu da deftere not ediyorum.” Kenara küçük bir şey yazıyor.'],
      [N, 'Belediyenin önü. Taş merdivenler. Pirinç tabela. Simitçi, çiçekçi. Kalabalık merdivenlere dökülüyor. Kemal Bey arabasından bir torba pirinç çıkarıyor; un tüccarının pirinci. Herkes Selin ile Onur’un başına pirinç atıyor. Belediyenin kedisi pirinçlerin peşinden koşuyor. Onur aksırıyor.'],
      [N, 'Necla Abla merdivenin ortasında bileziklerini şıkırdatıp bir türkü tutturuyor. Nurten Teyze eşlik ediyor; yanlış sözlerle. Sevim Hanım çantasını göğsüne bastırmış, “Yayın yok, yayın yok” diye mırıldanıyor. Çantanın içi hâlâ hafifçe parlıyor. Kimse fark etmiyor.'],
      [N, 'Pirinç taşların üstünde kayıyor. Kedi kayıyor. Koridordaki not doğruymuş. Füsun Hanım pencereden bakıp başını iki yana sallıyor, gülüyor. Kırmızılı gelin ile damadı merdivenden inerken onlara da pirinç atılıyor; Kemal Bey’in torbası iki düğüne yetiyor.'],
      [N, 'Alaz merdivenlerin başında. Selin’e söz verdiği tek fotoğrafı çekmek için makinesini kaldırıyor. “Herkes!” diyor. “Bir fotoğraf! Bir tane!” Herkes merdivenlere diziliyor; bayram fotoğrafındaki gibi, ama bu sefer kimse telefona bakmıyor.'],
      [N, 'Alaz deklanşöre basıyor. Makine bir kâğıt tükürüyor. Alaz kâğıdı Selin’e veriyor. Selin bakıyor. Fotoğrafta herkes gülüyor; anneanne bile, bandajlı ya da gözlüklü gözüyle. Selin de gülüyor. İlk kez bir fotoğrafta, iki kez.'],
      [N, 'Alaz makineyi indirip söz verdiği gibi çantasına koyuyor. Bir tane. Ama gözleri merdivenlerde kalıyor; çekmediği kırk kareyi tek tek, sessizce ezberliyor.'],
      [N, 'Kalabalık dağılıyor. Selin ile Onur Sevim Hanım’ın arabasına binip bir öğle yemeğine gidiyor; iki kişilik, kimseye söylemedikleri bir yere. Bu sefer kimse peşlerinden gitmiyor. Annen bile.'],
      [N, 'Annen arabanın arkasından bakarken babanın sağlam eline uzanıyor. Baban elini annenin elinin içine bırakıyor. Kemal Bey arabanın anahtarını babanın cebine koyuyor; “Siz götürün beni” diyor, “ben bugün yürüyeceğim.” Şapkasını takıp merdivenden iniyor, ıslık çalarak.'],
      [N, 'Sen merdivenlerde kalıyorsun. Ege merdivenlerin dibinde, elleri cebinde, sana bakıyor. Alaz merdivenlerin başında, makinesini çantasına koyuyor, sana bakıyor. Selin arabanın camından sana bakıyor; telefonunu sallayıp bir şey yazıyor: “Akşam fırına gel. Bir şey vereceğim.” Akşamı kiminle geçireceksin?']],
      ipucu: 'Bir nikâh günü bitiyor. Akşam kiminle olursan, düğün sabahı aynı kişinin yüzünü bir başka gözle göreceksin.',
      choices: [
        { t: 'Ege’yle. Kuzguncuk’a. Alt kata.', to: 'h6r', set: 'aksam_ege', guven: { ege: +1 }, toast: 'Ege elini uzattı. Merdivenleri birlikte indiniz.' },
        { t: 'Alaz’la. Sahile. Makinesiz.', to: 'h6r', set: 'aksam_alaz', guven: { alaz: +1 }, toast: 'Alaz çantasının fermuarını kapattı. Bilerek.' },
        { t: 'Selin’le. Fırında.', to: 'h6r', set: 'aksam_selin', guven: { selin: +1 }, toast: 'Selin bir kalp attı. İlk kez bir mesajda kalp.' }] },

    h6r: { set: 'sokak', route: [['aksam_ege', 'h7e'], ['aksam_alaz', 'h7a'], ['', 'h7s']] },

    h7e: { set: 'kuzguncuk_oda', mood: 'gece', on: ['ege'], lines: [
      [N, 'Kuzguncuk. Anneannenin alt katı. Çarşaflar kalkmış. Sedir, sandık, dikiş makinesi, soba; hepsi kırk yıl sonra açıkta. Takvim duvarda, yaprağı koparılmamış. Sedirin üstünde dedenin gitarı, yanında Ege’nin kulaklığı.'],
      [N, 'Merdivenden inerken yedinci basamak gıcırdıyor. Ege “Gıcırdasın” diyor, anneannenin sözünü tekrarlayarak. “Gıcırdamazsa evde kimse yok sanırım.” Alt kat sobanın sıcaklığıyla doluyor. Ege sobayı yakmış; haziran yaklaşıyor ama bu oda kırk yıldır üşüyor.'],
      [N, 'Ege burada yaşıyor. Kira olarak Turgut Dayı’nın borcuna bir para yatırıyor her ay. Odaya kendi eşyasından tek bir şey koymuş: Berlin’den getirdiği küçük bir hoparlör. Sobanın üstünde duruyor.', 'borc_ege_kira'],
      [N, 'Kapının arkasında Ege’nin çivisi: bir askı, üstünde bugünün takım elbisesi. Askının yanında, bir iğneyle duvara tutturulmuş, kulaklığın kulak yastığından kopan yarım kaset çıkartması. Ege onu bahçeden bulup almış.', 'ege_kal_de'],
      [N, 'Ege bu odaya bir akşamlık getirdi seni; anneannenin izniyle. Turgut Dayı alt katı ya ailece ödenen borcun bir parçası olarak kurtardı ya da kendi evini kaybedip yukarıya taşındı; yukarıdan televizyon sesi geliyor.', '!borc_ege_kira'],
      [N, 'Ege sedire oturup gitarı alıyor. Bir şey çalmıyor; yalnızca akort ediyor. Bir tel, bir tel. Akort ederken konuşuyor. “Dedenin gitarı iki ölçü geriden çalar, anneannen söyledi. Ben de geriden çalıyorum. Yedi yıl geriden.”'],
      [N, 'Dikiş makinesinin tablasında hâlâ annenin gelinliğinden kalma dantel parçasının ipliği. Ege ona dokunmamış. Sandığın kapağı kapalı; mavi defter yukarıda, anneannenin odasında artık. Ege sandığın üstüne yalnızca kendi kasetlerini koymuş; Berlin’den getirdiği, üç tane.'],
      [N, 'Kaset cebinde. Taraf C. Ege’yle dinleyecektin. Şimdi Ege’nin karşısında oturuyorsun ve kaseti çıkarıyorsun. Ege kasete bakıp başını sallıyor. “Teyp yukarıda” diyor. “Gerek yok. Ben çalarım.”', 'tarafc_sakla'],
      [N, 'Taraf C’yi dinlemiştin. Okul bahçesi, zil, yedi dakika sessizlik, Görüldü. Ege bunu sesinden anlıyor. “Dinledin” diyor. “Biliyorum. Sesinden.”', 'tarafc_dinle'],
      [N, 'Ege çalmaya başlıyor. Görüldü. Sözler basit: bir ekran, bir gece, bir mesaj. Bir “gitmemi ister misin” ve bir sessizlik. Son kıtada sözler değişiyor; kasettekinden farklı. Yeni kıta: “Yedi yıl sonra bir yokuşta biri bir kelime söyledi.”'],
      [N, 'Yukarıdan, tavanın tahtalarının arasından, anneannenin ayak sesleri. Durmuş. Dinliyor. Sonra çok hafif, bir sandalye çekiliyor. Anneannen merdivenin başına oturmuş, şarkıyı dinliyor. Dedenin gitarı kırk yıl sonra yeniden bu evde.'],
      [N, 'Yokuşun duvarında ona bir kelime söylemiştin. Kal. Şarkının son kıtası o kelimeyle bitiyor.', 'ege_kal_de'],
      [N, 'Şarkı bitiyor. Ege gitarı sedire bırakıyor. Sobanın üstündeki hoparlör susmuş. Pencerenin kepenk aralığından iskelenin feneri giriyor. Ege sana bakıyor. Aranızdaki boşluk bu sefer bir sedirin iki ucu kadar. Ne yapacaksın?']],
      ipucu: 'Bir şarkı bitti. Şimdi o boşluğu kapatmak, şarkıyı bir kez daha istemek ya da yavaş gitmek senin elinde. Bu oda kırk yıldır kapalıydı; ne kadar açılacağını sen seçiyorsun.',
      choices: [
        { t: 'Sedirin öbür ucuna geç. Yanına.', to: 'h8', set: 'ege_yakin', guven: { ege: +1 }, toast: 'Sedirin yayı bir kez inledi. İkiniz de güldünüz.' },
        { t: '“Bir daha çal. Bu sefer ben de söyleyeyim.”', to: 'h8', set: 'ege_sarki', guven: { ege: +1 }, toast: 'Ege gitarı yeniden aldı.' },
        { t: '“Yavaş gidelim, Ege. Yedi yıl hızlı geçti.”', to: 'h8', set: 'ege_yavas', toast: 'Ege başını salladı. “Ben iki ölçü geriden gelirim zaten.”' }] },

    h7a: { set: 'sokak', mood: 'gece', on: ['alaz'], lines: [
      [N, 'Moda sahili. Akşam. Taşların üstünde martılar, iskelenin fenerinin ışığı suyun üstünde. Bir simitçi tablasını topluyor. Sahil yolundan bisikletliler geçiyor. Alaz bir taşın üstüne oturmuş; yanında boş bir taş. Çantası evde. Boynu boş.'],
      [N, 'Alaz seni görünce kalkıyor, sonra oturuyor, sonra yine kalkıyor. Ne yapacağını bilmeyen bir fotoğrafçı. “Makinesiz yürüdüm” diyor. “Moda’dan buraya. Kırk iki tane kare kaçırdım. Saydım. Hiçbirini çekmedim. Hepsi gözümde.”'],
      [N, 'Cumartesi randevusuna evet demiştin. Bu akşam perşembe. Alaz iki gün erken geldi. “Işık beklemedim” diyor. “İlk kez.”', 'alaz_randevu'],
      [N, 'Alaz’a hayır demiştin. Ama bu akşam sahile onunla geldin. Alaz bunun ne olduğunu sormuyor. Fotoğrafçılar ışığın neden değiştiğini sormaz; değiştiğini görür.', 'alaz_hayir'],
      [N, 'Alaz ellerini nereye koyacağını bilmiyor. Makinesi olmayınca elleri çok boş. Cebinden bir şey çıkarıyor: bir limon. Bütün. Avucunda çeviriyor. “Annem” diyor. “Çay içmeyen çocuğa limon verirdi. Elinde bir şey olsun diye. Hâlâ taşıyorum. Otuz yaşındayım.”'],
      [N, 'Bir bisikletli önlerinden geçerken zil çalıyor. Alaz irkiliyor, sonra gülüyor. “Rize’de bisiklet yoktu” diyor. “Yokuştan aşağı giderdin, bir daha çıkamazdın.”'],
      [N, 'Belediye koridorunda yanına gitmiştin. Alaz “Bir fotoğraf iki kişiyi çekebilir” demişti. Bu akşam fotoğraf yok. Ama Alaz iki parmağıyla bir kadraj yapıyor, içine seni ve kendini sığdırmaya çalışıyor. Sığmıyor. Kolu kısa.', 'koridor_alaz'],
      [N, 'Alaz anlatıyor. Rize. Bir yamaç, bir çay bahçesi, bir anne. Babası yok; hiç olmamış. Bir gün annesinin düğün fotoğrafını bulmuş, bir çekmecede, yırtık. Annesi yırtmış. Babası kısmını. Alaz fotoğrafı bantlamış. O gün fotoğrafçı olmaya karar vermiş. Yırtılan fotoğrafları bantlamak için.'],
      [N, 'Alaz cüzdanından bir fotoğraf çıkarıyor. Eski, siyah beyaz, ortasından bantlı. Bir gelin; genç, gülümseyen, eli yanındaki boşluğun koluna girmiş. Boşluğun yerinde bir bant. Bantın altından bir ceket kolunun ucu görünüyor. “Annem” diyor Alaz. “Ve bir kol.”'],
      ['alaz', 'Ben insanlara fotoğraflarını veriyorum çünkü bir gün yırtarlarsa diye. Yırtmasınlar, saklasınlar diye. Kendime hiç saklamıyorum çünkü... Bilmiyorum. Yırtacak kimsem yok galiba. Sonra sen geldin. Şimdi yedi tane sakladım, sonra verdim. Ve hâlâ cebimde bir boşluk var.'],
      [N, 'Sesli mesajında ona “Bir kere bir şey al. Benden” demiştin. Alaz bunu hatırlıyor. Bu akşam bir şey almayı deniyor; bir anı, bir akşam, bir sahil. Beceremiyor ama deniyor.', 'ses_alaz'],
      [N, 'Alaz fotoğrafı cüzdanına geri koyuyor. Bantın kenarı yıllardır kalkmış; Alaz onu her gece yeniden bastırıyormuş. “Bir gün” diyor, “annemin kolunu tutan kişinin yerine bir şey koymak istiyorum. Bir yüz değil. Bir fotoğraf. Benim çektiğim. Bir düğün. Mutlu.”'],
      [N, 'Martılar suya dalıp çıkıyor. Bir vapurun düdüğü. Alaz limonu taşın üstüne koyuyor. Ellerini dizlerine. Sana bakıyor. Boşluk bir taşın genişliği kadar. Ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçı makinesiz geldi ve sana kendi yırtık fotoğrafını anlattı. Ona yaklaşmak, bir kare vermek ya da yavaş gitmek: her biri onun boş cebine başka bir şey koyar.',
      choices: [
        { t: 'Boş taşa değil, onun taşına otur. Yanına.', to: 'h8', set: 'alaz_yakin', guven: { alaz: +1 }, toast: 'Alaz limonu düşürdü. Taşların arasına yuvarlandı.' },
        { t: 'Telefonunu çıkar, ikinizi çek: “Bu sefer ben çekiyorum.”', to: 'h8', set: 'alaz_kare', guven: { alaz: +1 }, toast: 'Alaz ilk kez bir fotoğrafın içinde.' },
        { t: '“Yavaş gidelim, Alaz. Işık bekler.”', to: 'h8', set: 'alaz_yavas', toast: 'Alaz güldü. “Ben ışık beklerim. Uzmanıyım.”' }] },

    h7s: { set: 'sokak', mood: 'gece', on: ['selin'], lines: [
      [N, 'Karaca Fırını. Akşam dokuz. Kepenk yarıda. İçeride ışık. Rıza Usta tabureye oturmuş, gazete okuyor. Fırının ağzı turuncu; akşam ekmeği için yanıyor. Fırının bu ay kimin elinde olduğuna göre biri hamurun başında ya da kimse.'],
      [N, 'Selin nikâh elbisesini değiştirmemiş. Krem rengi, sade, beyaz spor ayakkabılar. Fırına böyle giriyor; elbisesinin eteğine un bulaşıyor. Selin bakmıyor. Bir gelin fırında. Rıza Usta “Maşallah” diyor ve gazetesini katlıyor.'],
      [N, 'Bir aydır sabah dörtte bu fırını sen açıyorsun. Menteşe yağlı, artık gıcırdamıyor. Rıza Usta seni görünce önlüğü fırlatıyor. Selin arkandan giriyor; elinde bir şey, kâğıda sarılı.', 'firin_ac'],
      [N, 'Fırını Arda ile Defne açıyor bir aydır. Tezgâhın başında Arda, burnunda un. Defne bir köşede hamura şekil veriyor; ekmekler kalp biçiminde. Rıza Usta “Ekmek kalp olmaz” diyor. Defne “Olur” diyor. Ekmekler kalp.', 'firin_arda'],
      [N, 'Fırın bir aydır kapalı. Annenin kepenkteki yazısı soluyor. Ama bu akşam kepenk açık; Rıza Usta Selin için açmış. Bir gece. Selin anahtarı Rıza Usta’dan istemiş.', 'firin_kapat'],
      [N, 'Selin tezgâhın başına geçiyor. Kâğıdı açıyor. İçinde Selin’in tablosunun bir çıktısı. Düğünün tablosu. Bütün satırlar. Bütün renkler. Kırmızı, sarı, yeşil. En sonda yeni bir satır, beyaz: “Kardeşim.” Durum sütunu boş.'],
      [N, 'Tablonun satırlarında bu ayın bütün krizleri: Kriz bir, fırın. Kriz iki, anneanne. Kriz üç, dünür. Kriz dört, salon. Kriz beş, mektup. Hepsinin yanında bir renk. Fırın yeşil. Anneanne yeşil. Dünür yeşil. Salon sarı. Mektup, yalnızca mektup, hâlâ kırmızı. Selin onu yeşile çevirmeye cesaret edememiş.'],
      ['selin', 'Bu tabloyu dört aydır tutuyorum. Bugün evlendim; tabloda yazmayan bir şekilde. Şimdi bu tabloyu sana veriyorum. Düğün günü sen yönet. Yokuşta. Ben gelin olacağım. Sadece gelin. Tablosuz.'],
      [N, 'Selin bunu söylerken tezgâhın unlu yüzeyine parmağıyla bir şey çiziyor. Bir kutu. Bir kutunun içinde bir zarf. Sonra eliyle siliyor. Un bulutu kalkıyor.'],
      [N, 'Tablonun sonundaki beyaz satır. “Kardeşim.” Durum sütunu boş. Selin parmağını o boşluğa koyuyor. “Bunu sen dolduracaksın” diyor. “Ne yazacağını bilmiyorum. Bilmemek istiyorum.”'],
      [N, 'Selin’i mektubu yüzünden affetmiştin. Selin bu akşam bir daha senin yerine karar vermediğini göstermek istiyor; tablosunu, hayatının en önemli tablosunu sana bırakarak.', 'selin_affet'],
      [N, 'Selin’e kızmıştın. Selin dinlemişti. Bu akşam tablosunu sana uzatırken yine dinliyor; senin bir şey demeni bekliyor.', 'selin_kizgin'],
      [N, 'Selin bir tabureye oturuyor, eteği unda. “Bugün evlendim” diyor, kendi kendine, inanmaya çalışarak. “Bir perşembe. Bir belediyede. Bir kedinin önünde. Kırk yedi numarayla.” Gülüyor. “Tabloda hiçbiri yoktu.”'],
      [N, 'Rıza Usta gazetesini indiriyor. “Kızım” diyor Selin’e, “tablo yoğrulmaz.” Selin gülüyor. Rıza Usta da. Fırının ağzından sıcak bir hava çıkıyor; tablonun kâğıdı kıvrılıyor. Ne yapacaksın?']],
      ipucu: 'Ablan sana en kıymetli şeyini, kontrolü, veriyor. Onu almak, hamura katmak ya da ona bir sır karşılığı vermek; her biri düğün gününü kimin yöneteceğini belirler.',
      choices: [
        { t: 'Tabloyu al: “Tamam. Düğün günü benim. Sen sadece gelin ol.”', to: 'h8', set: 'selin_hediye', guven: { selin: +1 }, toast: 'Selin tabloyu eline bıraktı. Ellerini önlüğe sildi.' },
        { t: 'Tabloyu katla, hamurun yanına koy: “Gel, önce birlikte bir ekmek yapalım.”', to: 'h8', set: 'selin_firin', guven: { selin: +1 }, toast: 'Rıza Usta iki önlük fırlattı.' },
        { t: '“Alırım. Ama bir şartla: sen de bana bir şey söyle, kimseye söylemediğin.”', to: 'h8', set: 'selin_sir', toast: 'Selin bir süre sustu. Sonra söyledi.' }] },

    h8: { set: 'sokak', mood: 'gece', on: [], son: true, lines: [
      [N, 'Sedirin öbür ucuna geçiyorsun. Yay bir kez inliyor. İkiniz de gülüyorsunuz. Ege’nin omzu omzunda. Bir süre öyle kalıyorsunuz. Kırk yıllık bir odada, kepenk aralığından bir fener ışığı, bir gitar, iki nefes. Ege başını başına yaslıyor. Hiçbir şey söylemiyor. Bu, yedi yılın en uzun cümlesi.', 'ege_yakin'],
      [N, '“Bir daha çal.” Ege gitarı alıyor. Bu sefer sen de söylüyorsun; son kıtayı bilmiyorsun, Ege fısıldayarak söyletiyor. Yukarıdan anneannenin sesi geliyor: “İki ölçü geriden!” İkiniz birden gülüyorsunuz ve şarkı yarıda kalıyor. Yarıda kalan bir şarkı, bitmiş bir şarkıdan güzel.', 'ege_sarki'],
      [N, '“Yavaş gidelim.” Ege başını sallıyor. “Ben iki ölçü geriden gelirim zaten” diyor. Gitarı sedire bırakıp sana çay koyuyor; anneannenin demliğinden. İki bardak. Bir karış arayla. Annenin bir karışı gibi değil; bir başlangıcın bir karışı.', 'ege_yavas'],
      [N, 'Alaz’ın taşına oturuyorsun. Alaz limonu düşürüyor; limon taşların arasına yuvarlanıyor, suya kadar. İkiniz de limona bakıyorsunuz. Sonra Alaz sana bakıyor. Elini elinin üstüne koyuyor; yavaşça, bir kâğıdın kenarını tutar gibi. Bırakmıyor. Bu sefer bırakmıyor.', 'alaz_yakin'],
      [N, 'Telefonunu çıkarıp ikinizi çekiyorsun. Alaz ilk kez bir fotoğrafın içinde. Yüzü şaşkın, gözleri kısık, ağzı açık. Kötü bir fotoğraf. Alaz ona uzun uzun bakıyor. “Bunu bana yolla” diyor. “Bunu saklayacağım. İlk kendi fotoğrafım.”', 'alaz_kare'],
      [N, '“Yavaş gidelim.” Alaz gülüyor. “Ben ışık beklerim. Uzmanıyım.” Limonu sana uzatıyor. “Al” diyor. “Elinde bir şey olsun.” Limonu alıyorsun. Eve kadar elinde taşıyorsun.', 'alaz_yavas'],
      [N, 'Tabloyu alıyorsun. Selin ellerini önlüğe siliyor. “Düğün günü benim” diyorsun. Selin gülüyor; ağlamadan, ilk kez. “Sen yönet” diyor. “Ben gelinim. Sadece gelin.” Rıza Usta tabloyu görüp “Bunu fırına mı atacağız?” diyor. Selin “Hayır” diyor. “Bu artık onun.”', 'selin_hediye'],
      [N, 'Tabloyu katlayıp hamurun yanına koyuyorsun. Rıza Usta iki önlük fırlatıyor. Selin ile birlikte bir ekmek yoğuruyorsunuz. Selin hamura kızıyor. Hamur oturuyor. Selin gülüyor. İkinci denemede kabarıyor. İlk ekmeğiniz, iki kardeşin ekmeği, kenarı yanık.', 'selin_firin'],
      [N, '“Sen de bana bir şey söyle.” Selin bir süre susuyor. Sonra söylüyor: “Ben hamileyim.” Fırının ağzı turuncu. Rıza Usta gazetesini yere düşürüyor. Selin parmağını dudağına götürüyor. “Kimse bilmiyor. Onur bile. Düğünde söyleyeceğim. Yokuşta. Bu sefer yanlış gruba atmayacağım.”', 'selin_sir'],
      [N, 'Gece yarısı. Telefonun titriyor. Karaca ve Aydın Düğün grubu. Sevim Hanım. “Canlarım, bir şey itiraf etmem lazım. Bugün belediyede çantam açıkmış. Telefonum canlı yayındaymış. Kırk dakika. Çantanın içi ve nikâh. Bin iki yüz kişi izlemiş. Bin iki yüz.”'],
      [N, 'Altında bir mesaj daha, Sevim Hanım’dan: “Ama iyi bir şey oldu. Bunu izleyenlerden biri Ege’nin Berlin’deki eski patronu. Ege’ye mesaj atmış. Ve bir dergi editörü. Alaz’a. Ben sadece iletiyorum.”'],
      [N, 'İki ekran görüntüsü. Birincisi Ege’ye: “Ege. Canlı yayını gördüm. Şarkı söyleyen sen miydin, çantanın içinden? Geri dön. Senin için yeni bir stüdyo açıyoruz. Kendi albümün. Başlangıç tarihi...” Tarih düğün günü.'],
      [N, 'Çantanın içinden kırk dakikalık bir yayın: bir fermuar, bir ruj, bir paket mendil, Selin’in evet’i, Onur’un aksırığı, anneannenin harf harf yazdığı kalemin sesi ve koridorda, belli belirsiz, Ege’nin kendi kendine mırıldandığı bir şarkı. Görüldü. Bin iki yüz kişi bir çantanın karanlığında dinlemiş.'],
      [N, 'İkincisi Alaz’a: “Alaz Bey. Merdivendeki fotoğrafınızı paylaşan bir hanımın yayınında gördük. Kapadokya’da bir kapak çekimimiz var. Sizin gözünüzü istiyoruz. Tarih...” Tarih düğün günü.'],
      [N, 'Gruba bir mesaj daha düşüyor. Anneanne. Büyük harflerle, bu sefer hiçbir harfi ters değil: “BUGÜN ADIMI YAZDIM. YARIN NE YAZAYIM?” Altında Selin bir kalp atıyor. Sonra Onur. Sonra Turgut Dayı, bu sefer susmadan: “Ne istersen anne.”'],
      [N, 'Telefonu ters çeviriyorsun. Sonra yine düzeltiyorsun. Ters çevirmek hiçbir zaman işe yaramadı. Düğüne altmış beş gün kaldı. İki teklif, bir yokuş, bir aile. Bu gece kimin yanındaysan, onun da telefonu şimdi titriyor.']],
      gelecek: 'Düğünden önceki gece Kuzguncuk yokuşunda hazırlık: iki aile, bir apartman, bir mahalle. Ege’nin Berlin teklifi ve Alaz’ın Kapadokya teklifi masada. Herkes bir karar vermek zorunda; sen de.' }
  }
};
