import { N } from '../_ortak.js';

// Sessize Al · Bölüm 8: "Nikâh Defteri"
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
    h0: { set: 'ev', bolum: 'Bölüm 8 · Nikâh Defteri', on: ['anneanne', 'anne'], lines: [
      [N, 'Perşembe, sabah yedi. Mutfak masasında anneannen oturuyor; önünde bir kâğıt, elinde bir kurşun kalem. Kâğıtta yirmi kez, yirmi ayrı biçimde aynı kelime var: SANİYE. Şimdi yirmi birincisini yazıyor, bir sınav sabahının bütün ciddiyetiyle.'],
      [N, 'Anneannen dün gece Kuzguncuk’tan geldi, Turgut Dayı bıraktı. Arda’nın odasında uyudu; Arda kanepeye sürgün edildi. Sabah beşte kalkmış, annenin çekmecesinden kalemi bulmuş ve kalemtıraş olmadığı için bıçakla açmış. Mutfağın köşesinde ince ahşap talaşlar birikmiş; marangozluğa da merak salmış olabilir.'],
      [N, 'Kursta büyük harfli kâğıdı sen tutmuştun; anneannen şimdi o kâğıttan kopya çekiyor: S, A, N. İ harfinin noktasını her seferinde unutuyor, sonra geri dönüp koyuyor. Nokta bazen harften epey uzağa düşüyor; bir yıldız gibi.', 'okuma_ders'],
      [N, 'Mavi defterin sırrını yalnızca sen biliyordun. Şimdi anneannen mutfakta, annenin gözünün önünde, açık açık yazıyor. Sırrını saklamayı bırakmış; ya da düğünler bütün sırları masaya döktürüyor.', 'okuma_sir'],
      [N, 'Annen anneannenin karşısında oturuyor; kursu artık biliyor, anneannen hastaneden sonra söyledi. Annen o günden beri her sabah annesine bir kelime yazıp buzdolabına asıyor. Bugünkü kelime: NİKÂH. Şapkalı; annen şapkayı ihmal etmez.', 'okuma_anne'],
      [N, 'Anneannen geçen hafta ameliyat oldu. Sağ gözünde hâlâ bir bant, sol gözünde yepyeni bir gözlük var; dünyayı yarım ama net görüyor. Harfler kâğıdın üstünde ilk kez yerinde duruyor. “Harfler kıpırdamıyor artık” diyor. “Önce kıpırdıyorlardı. Karınca gibi.”', 'ameliyat_simdi'],
      [N, 'Anneannen ameliyatı düğünden sonraya bıraktı. Harfleri burnu kâğıda değecek kadar eğilerek yazıyor; kalemin ucu bazen satırdan kayıyor ve anneannen kâğıdı çevirip yeniden başlıyor. Yirmi kez, hiç şikâyet etmeden.', 'ameliyat_sonra'],
      [N, 'Annen çay koyuyor ve anneannenin bardağını bir karış uzağa değil, kâğıdın tam yanına koyuyor. Anneannen bardağı görmeden eliyle buluyor. Annen bunu izliyor ve bir şey söylemiyor, ama gözleri annesinin elinden ayrılmıyor.'],
      [N, 'Baban pijamasıyla, sargılı eli göğsünde, mutfak kapısında beliriyor ve yirmi bir SANİYE’ye bakıyor. Hiçbir şey demeden çıkıyor, bir dakika sonra Arda’nın eski okul çantasından bulduğu bir kalemtıraşla dönüyor. Kalemtıraşı anneannenin önüne bırakıp yine hiçbir şey demeden çıkıyor. Karaca usulü destek.'],
      [N, 'Arda saçı yastık biçiminde, kapının pervazına yaslanmış, anneannesinin yazışını izliyor. “Anneanne” diyor, “E’yi böyle yaz” ve parmağıyla havaya üç yatay, bir dikey çizgiyle bir E çiziyor. Anneannen havadaki E’yi göremiyor, ama gülüyor.'],
      ['anneanne', 'Saat onda nikâh defterine adımı yazacağım. Selin’in nikâhında. Şahit olarak. Kırk dokuz yıl önce kendi nikâhımda parmak bastım. Deden yazdı benim adımı, yanına parmak bastım. Kızımın nikâhında da parmak bastım. Bu sefer yazacağım.'],
      [N, 'Yirmi birinci SANİYE kâğıdın kenarından taşıyor ve E harfi yarım kalıp masaya düşüyor. Anneannen kalemi bırakıp ellerine bakıyor; elleri titriyor. Yaşlılıktan değil, heyecandan.'],
      ['anneanne', 'Sen yanımda ol. Kaleme yardım edecek misin, yoksa bir yedek parmak mı lazım, yoksa beni kendi hâlime mi bırakacaksın? Söyle. Ben senin dediğini yaparım bugün.'],
      [N, 'Anneannen kalemi sana uzatıyor; kalemin ucu yine kırılmış. Ne yapacaksın?']],
      ipucu: 'Anneannen bugün hayatında ilk kez bir deftere adını yazacak. Ona el vermek, bir yedek plan vermek ya da onu kendi eline bırakmak: her biri o defterde adının nasıl duracağını değiştirir.',
      choices: [
        { t: 'Kalemi aç. Elini elinin üstüne koy. Birlikte yazın.', to: 'h1', set: 'imza_yardim', guven: { selin: +1 }, toast: 'İki el, bir kalem. S harfi düzgün çıktı.' },
        { t: '“Yazamazsan parmak bas anneanne. Ayıp değil.”', to: 'h1', set: 'imza_parmak', toast: 'Anneannen mürekkep yastığını çantasına koydu. Gizlice.' },
        { t: 'Kalemi aç, geri ver. “Sen yazarsın.” Bir şey yapma.', to: 'h1', set: 'imza_kendi', toast: 'Anneannen yirmi ikinci kez yazdı. Bu sefer kâğıda sığdı.' }] },

    h1: { set: 'sokak', on: ['selin', 'onur', 'sevim', 'baba'], lines: [
      [N, 'Kalemi açıp anneannenin elinin üstüne kendi elini koyuyorsun ve birlikte yazıyorsunuz: S, A, N. Senin elin harflerin yolunu biliyor, onunki biçimini. İ’nin noktasında anneannen elini çekip noktayı kendisi koyuyor; tam yerine. “Bunu ben koyarım” diyor.', 'imza_yardim'],
      [N, '“Yazamazsan parmak bas.” Anneannen başını sallıyor ve annenin çekmecesinden mürekkep yastığını alıp gizlice, utanarak çantasına koyuyor; yedek plan. Ama sonra kalemi alıp yirmi ikinci kez yazıyor, bu sefer daha kararlı.', 'imza_parmak'],
      [N, 'Kalemi açıp geri veriyorsun ve başka hiçbir şey yapmıyorsun. Anneannen yirmi ikinci kez yazıyor ve bu sefer bütün harfler, E dahil, kâğıda sığıyor. Kâğıdı katlayıp broşunun altına, yakasının içine, kalbinin üstüne yerleştiriyor.', 'imza_kendi'],
      [N, 'Sabah dokuz buçuk, belediyenin önü: taş merdivenler, bir bayrak direği, kapının yanında “Evlendirme Dairesi” yazan pirinç bir tabela. Merdivenlerin dibinde bir simitçi, bir çiçekçi ve kırmızılar giymiş bir gelinin bulunduğu üç kişilik bir grup var.'],
      [N, 'Kırmızılı gelin merdivenin dibinde ağlıyor, çünkü damat trafikte. Gelinin annesi telefona bağırıyor, çiçekçi de geline bedava bir gül uzatıyor. Bir belediye kapısının önünde her sabah on hikâye başlar, on hikâye biter; bazıları trafik yüzünden.'],
      [N, 'Selin merdivenlerin başında: gelinlik değil, krem rengi, sade bir elbise ve ayağında beyaz spor ayakkabılar. Elinde Gizem’in sabah aldığı küçük bir buket. Onur yanında, lacivert takımla, cebinde bir paket mendil, gözlerinde şaşkınlık. Gizli nikâh; sadece ikisi. Teoride.'],
      [N, 'Selin’e “Perşembe sadece ikiniz, ben kapıyı tutarım” demiştin ve kapıdasın. Ama merdivenlerin dibine iki araba yanaşıyor: Kemal Bey’in gri arabası ve Sevim Hanım’ın beyaz, ezik arabası. Arkalarından bir taksi geliyor; içinde Nurten Teyze ve iki kuzen. Gizlilik, Karaca usulü.', 'bel_selin'],
      [N, 'Gruba “Herkes gelsin” yazmıştın ve herkes geliyor: Kemal Bey’in arabası, Sevim Hanım’ın arabası, bir taksi, bir de minibüs; minibüsten bilezikleriyle Necla Abla iniyor. Gizli nikâhların en kalabalığı. Selin elini alnına götürüyor ve gülüyor.', 'bel_herkes'],
      [N, 'Annene “Bu sefer yazma” demiştin ve yazmamış. Ama sabah yedide “Fırına gidiyorum” deyip çıkmış ve fırına gitmemiş. Şimdi Kemal Bey’in arabasından babanla, Arda’yla ve Defne’yle iniyor. Yazmadan gelmiş; annenin sözü buydu ve harfiyen tutmuş.', 'bel_anne'],
      [N, 'Baban arabadan iniyor; sağ eli hâlâ sargılı ama sargı incelmiş. Takım elbise ve kravat; pazar kravatı, perşembe günü. Kemal Bey arabayı kilitleyip yanına geçiyor ve iki adam merdivenlerin dibinde yan yana duruyor: bir yönetici ve bir un tüccarı.'],
      [N, 'Kemal Bey ile baban un çuvallarının üstünde ilk çaylarını içeli bir ay oldu. Şimdi aynı arabadan inip aynı merdivene bakıyorlar. Kemal Bey babanın kravatının ucundaki un lekesini parmağıyla siliyor; baban kıpırdamıyor bile.', 'oy_kemal'],
      [N, 'Arda arka kapıdan Defne’nin elini tutarak iniyor. Kemal Bey kızının elinin nerede olduğunu görüyor, hiçbir şey demiyor, yalnızca şapkasını düzeltiyor. Bu, Kemal Bey’in onay biçimi; bütün apartman bunu artık ezbere biliyor.'],
      [N, 'Sevim Hanım arabasından iniyor; telefonu çubukta değil, çantasında. Çantanın fermuarını kapatıp iki eliyle sıkıca tutuyor; söz verdi, yayın yok. Çantanın içinde bir şey titriyor ve Sevim Hanım kahramanca bakmıyor.'],
      [N, 'Sevim Hanım’ın arkasından Ege iniyor: lacivert, biraz bol bir takım elbise, belli ki Onur’un eskisi. Kravatı yok, kulaklığı boynunda ve yakayla garip bir ikili oluşturuyor. Ege kulaklığı çıkarıp cebine koyuyor, sonra çıkarıp yine takıyor. Bazı alışkanlıklar takım elbise dinlemez.'],
      [N, 'Anneannen Turgut Dayı’nın koluna girmiş, merdivenin dibine geliyor; yakasında broş, broşun altında yirmi ikinci SANİYE. Merdivenlere bakıp “Bunlar Kuzguncuk’tan dik” diyor. “Anne, bunlar beş basamak.” “Beş basamak da dik olur.” Tartışma, anneannenin zaferiyle kapanıyor.'],
      [N, 'Merdivenlerin başındaki evlendirme dairesinin kapısı senin elinin altında, Selin’in arkasında. Selin dönüp sana bakıyor; gözleri bir şey soruyor ve kendi düğününde ilk kez bir kararı başkasına bırakıyor. Kapının önünde iki aile birikmiş. Ne yapacaksın?']],
      ipucu: 'Bir kapı, iki aile, bir gizli nikâh. Kapıyı açmak, tutmak ya da bir şartla açmak; içeride kimin evet diyeceğini değil, kimin duyacağını belirler.',
      choices: [
        { t: 'Kapıyı ardına kadar aç: “Girin. Hepiniz.”', to: 'h2', set: 'kapi_ac', guven: { selin: -1 }, toast: 'Necla Abla’nın bilezikleri koridorda şıkırdadı.' },
        { t: 'Kapıyı tut: “Sadece şahitler. Diğerleri dışarıda bekleyecek.”', to: 'h2', set: 'kapi_tut', guven: { selin: +1 }, toast: 'Nurten Teyze merdivende oturdu. Söylenerek.' },
        { t: 'Bir sepet iste çiçekçiden: “Herkes girer, telefonlar sepete.”', to: 'h2', set: 'kapi_sepet', toast: 'Çiçekçi bir sepet verdi. İçinde biraz toprak vardı.' }] },

    h2: { set: 'resmi_daire', on: ['selin', 'onur', 'anneanne', 'ege'], lines: [
      [N, 'Kapıyı ardına kadar açıyorsun ve herkes içeri doluşuyor. Necla Abla’nın bilezikleri koridorda şıkırdıyor, Nurten Teyze’nin topukları granitte takırdıyor. Memur başını kaldırıp kalabalığa bakıyor ve gözlüğünü çıkarıyor. Selin bir şey demiyor, ama buketi biraz fazla sıkıyor.', 'kapi_ac'],
      [N, 'Kapıyı tutuyorsun: “Sadece şahitler.” Nurten Teyze merdivene oturup söylenmeye başlıyor, Sevim Hanım kapının önünde volta atıyor, baban ile Kemal Bey merdivende yan yana oturup sohbete dalıyor. Selin içeriden sana başını sallıyor. Dışarıdakiler ne olduğunu bir saat sonra kapı aralığından öğrenecek.', 'kapi_tut'],
      [N, 'Çiçekçiden içinde biraz toprak olan bir sepet istiyorsun ve herkes telefonunu toprağın üstüne koyuyor. Sevim Hanım en son geliyor, çantasıyla birlikte; çanta sepete sığmıyor. Kucağına alıp “Telefon içinde. Fermuarı kapalı” diyor. Selin sana bakıp gülüyor; veda gecesinin sepeti geri döndü.', 'kapi_sepet'],
      [N, 'Evlendirme dairesi: uzun bir koridor, granit taklidi zemin, yarıya kadar ahşap kaplı duvarlar, birbirine kenetli metal bekleme sıraları. Duvardaki numaratörde kırmızı rakamlar kırk ikiyi gösteriyor; Selin’in elindeki kâğıtta kırk yedi yazıyor.'],
      [N, 'Koridorun sonunda nikâh salonu var: küçük, bordo perdeli, bir masa, dört sandalye, masada bir kalem ve kalın, kırmızı ciltli bir defter. Masanın arkasında evlendirme memuru Füsun Hanım oturuyor; ellilerinde, kısa saçlı, gözlükleri başının üstünde.'],
      [N, 'Koridordaki panoda dairenin kuralları, bir çiçekçi kartı ve el yazısıyla bir not var: “Pirinç atmak yasaktır. Kedi kayar.” Kedinin kim olduğunu bilmiyorsun, ama bu notun yazıldığı gün, birileri için unutulmaz olmalı.'],
      [N, 'Füsun Hanım Selin’in evraklarını kontrol edip başını kaldırıyor: “Şahitler? İki kişi. Kimlikleriyle.”'],
      [N, 'Selin dosyayı uzatırken kapağa bir etiket yapıştırdığını görüyorsun: “Nikâh. Gizli.” Altı, tabii ki, üç kez çizilmiş. Füsun Hanım etiketi okuyor, koridordaki kalabalığa bakıyor ve tek kaşını kaldırıyor. Bazı etiketler kendi kendini yalanlar.'],
      [N, 'Selin bir an duruyor. Tablosunda şahitler satırında iki isim vardı: anneanne ve sen. Onur’un tablosu yok ama bir dileği var: Ege. Onur mendilini katlıyor: “Efendim, kardeşim de... yedi yıl sonra...” Cümlesini bitiremiyor.'],
      [N, 'Anneannen kapının yanında çantasını göğsüne bastırmış; yakasının altında yirmi ikinci SANİYE. Sabahtan beri tek bir kelime için hazırlanıyor. Ege koridorun öbür ucunda, sırtı duvarda, kulaklığı boynunda; şahit olmak istemiyor gibi, ama gözü defterde.'],
      [N, 'Ege sana “Kal” dediğin günden beri her sabah anneannenin alt katında, dedenin sedirinde uyanıyor; kirası Turgut Dayı’nın borcuna yatıyor. Takvim koparılmamış. Bugün oradan, Kuzguncuk’tan, takım elbiseyle gelmiş.', 'borc_ege_kira'],
      [N, 'Füsun Hanım iki parmağını kaldırıyor: “İki şahit. Ne eksik ne fazla.” Selin sana dönüyor: “Sen seç. Bugün ben karar vermeyeceğim. Ben sadece evet diyeceğim.” Kimin adı deftere yazılacak?']],
      ipucu: 'Bir nikâh defterinde iki satır var. O satırlara kimin adının yazılacağı, bu ailenin bir sonraki kuşağa hangi hikâyeyi anlatacağını değiştirir.',
      choices: [
        { t: '“Anneannem ve ben.”', to: 'h3', set: 'sahit_anneanne_ben', guven: { selin: +1 }, toast: 'Anneannen çantasını açtı. Kalemi çıkardı.' },
        { t: '“Anneannem ve Ege.”', to: 'h3', set: 'sahit_anneanne_ege', guven: { ege: +1 }, toast: 'Onur mendilini yüzüne bastırdı.' },
        { t: '“Ben ve Ege. Anneannem anı defterine yazsın, kimse acele ettirmesin.”', to: 'h3', set: 'sahit_ben_ege', guven: { ege: +1, selin: -1 }, toast: 'Anneannen bir an durdu. Sonra başını salladı.' }] },

    h3: { set: 'resmi_daire', on: ['selin', 'baba'], lines: [
      [N, '“Anneannem ve ben.” Anneannen çantasından kalemi çıkarıyor; mürekkep yastığı da çantada, görüyorsun, ama anneannen ona dokunmuyor. Füsun Hanım kimlikleri istiyor. Anneannenin kimliği eski, fotoğrafı otuz yıllık. Füsun Hanım gülümsüyor: “Hiç değişmemişsiniz.” Yalan, ama çok güzel bir yalan.', 'sahit_anneanne_ben'],
      [N, '“Anneannem ve Ege.” Onur mendilini yüzüne bastırıyor; aksırmıyor, ağlıyor. Ege koridorun ucundan takım elbisesinin düğmesini ilikleyerek gelip anneannenin yanında duruyor. Anneannen koluna giriyor ve Füsun Hanım’a tanıtıyor: “Kiracım. İyi çocuk. Kirasını erken öder.”', 'sahit_anneanne_ege'],
      [N, '“Ben ve Ege.” Anneannen bir an durup yakasının altındaki kâğıda dokunuyor, sonra başını sallıyor: “Anı defteri. Ben anı defterine yazarım. Orada kimse acele ettirmez. Orada kimse bana sıra numarası vermez.” Ege sana bakıyor; bunu sana değil, anneanneye borçlu olduğunu biliyor.', 'sahit_ben_ege'],
      [N, 'Füsun Hanım dosyayı karıştırıp bir kâğıt arıyor, bulamıyor, bir kez daha karıştırıyor. Başını kaldırıyor: “Damadın nüfus kayıt örneği eksik. Son altı ay içinde alınmış olmalı. Bu, yedi ay önce alınmış.”'],
      [N, 'Selin’in yüzü bembeyaz. Tablosunda bu kâğıdın satırı vardı ve yeşildi; Selin satırı kontrol etmiş, tarihi etmemiş. Hayatında ilk kez tablosu bir tarihi kaçırmış. Buketi Onur’a verip iki eliyle yüzünü kapatıyor.'],
      ['onur', 'Efendim. Ben aldım efendim. Yedi ay önce. Teklif ettiğim hafta. Çok heyecanlıydım efendim. Erken aldım.'],
      [N, 'Selin parmaklarının arasından Onur’a bakıyor. Yedi ay önce, teklif haftası, kedinin altına düşen yüzük. Onur o hafta, evet diyeceğini bilmeden, kimseye söylemeden belediyeye gidip bir kâğıt almış. Selin ellerini yüzünden çekiyor; bir şey diyecek, diyemiyor. Onur’un mendilini alıp kendi gözlerine bastırıyor.'],
      [N, 'Füsun Hanım saatine bakıyor: “Saat on bire kadar getirirseniz bugün kıyarım. Sonra öğle arası. Öğleden sonra iki nikâhım daha var. Perşembe dolu.” Numaratör kırk dörde geçiyor; saat artık bir rakip.'],
      [N, 'Kapı aralığından Nurten Teyze’nin sesi geliyor: “Ne oldu? Ne eksik?” Biri “Damadın kâğıdı” diyor. Nurten Teyze: “Ben demiştim!” Neyi dediğini kimse bilmiyor; Nurten Teyze her şeyi önceden demiştir, geriye dönük olarak.'],
      [N, 'Baban koridorun ucunda sargılı eliyle telefonunu tutuyor; otuz iki yıl bankacılık, bürokrasiyi rüyasında görür. Bir şey söyleyecek gibi ağzını açıyor. Yanında Kemal Bey arabanın anahtarını parmağında çeviriyor: bir araba anahtarı ve bir bankacının telefonu, iki silah.'],
      [N, 'Kemal Bey o arabayla babanı hastaneye götürmüştü, baş başa. Bu sabah aynı arabayla belediyeye geldiler. Kemal Bey anahtarı babana uzatır gibi tutuyor; bu bir teklif.', 'araba_kemal'],
      [N, 'Nüfus müdürlüğü iki sokak ötede. Muhtarlık da işe yarayabilir; Muhtar Şükrü Bey sabahtan beri kasketiyle merdivenlerin dibinde, anneannenin şahitliğini görmeye gelmiş. Kırk beş dakika var. Ne yapacaksın?']],
      ipucu: 'Bir kâğıt eksik, kırk beş dakika var. Koşmak, bilen birine güvenmek ya da masanın öbür yanındaki insanı ikna etmek; her biri bu nikâhın bugün mü kıyılacağını değiştirir.',
      choices: [
        { t: 'Onur’un kolunu tut: “Koş!” Şükrü Bey’i de al.', to: 'h4', set: 'evrak_kos', toast: 'Üç kişi merdivenleri ikişer ikişer indi.' },
        { t: '“Baba. Sen bankacıydın. Bu kâğıdı nereden alırız?”', to: 'h4', set: 'evrak_baba', toast: 'Baban sargılı elini kaldırdı. “E-devlet” dedi. “Ama şifresi...”' },
        { t: 'Füsun Hanım’la konuş: “Size bir hikâye anlatayım. Bir veteriner, bir kedi, bir yüzük.”', to: 'h4', set: 'evrak_memur', guven: { selin: +1 }, toast: 'Füsun Hanım gözlüğünü indirdi.' }] },

    h4: { set: 'resmi_daire', on: ['alaz', 'ege', 'selin'], lines: [
      [N, 'Onur’un kolunu tutup koşuyorsun; Şükrü Bey de kasketini başına bastırıp arkanızdan. Nüfus müdürlüğünde kuyruk var, ama kuyruğun başındaki memur, Şükrü Bey’in yirmi yıl önce mektuplarını getirdiği biri çıkıyor. Kâğıt on dakikada basılıyor. Onur onu göğsüne bastırıp aksıra aksıra geri koşuyor.', 'evrak_kos'],
      [N, '“Baba, sen bankacıydın.” Baban sargılı elini kaldırıyor: “E-devlet. Ama şifresi...” Onur şifresini hatırlamıyor. Baban sağlam eliyle Onur’un telefonunu alıp otuz iki yıllık bir müşteri temsilcisinin sabrıyla şifre sıfırlamasını adım adım yapıyor. Kemal Bey arabadan un faturaları için taşıdığı küçük yazıcıyı getiriyor ve kâğıt koridorun ortasında basılıyor. Füsun Hanım gülüyor.', 'evrak_baba'],
      [N, 'Füsun Hanım’a bir hikâye anlatıyorsun: bir veteriner, bir kedi, yere düşen bir yüzük, kediden özür dileyen bir adam ve yedi ay önce heyecanla alınmış bir kâğıt. Füsun Hanım gözlüğünü indirip bir süre susuyor: “Benim kocam da bana bir köpeğin önünde evlenme teklif etti. Köpek havladı. Ben evet dedim.” Nüfusu arıyor ve kâğıt e-postayla geliyor.', 'evrak_memur'],
      [N, 'Kâğıt tamam, numaratör kırk altıda; bir sonraki numara Selin’in. Koridorun metal sıralarında herkes bekliyor; dışarıda kalanlar kapı aralığından bakıyor, içeri girenler sıralara sıkışmış.'],
      [N, 'Metal sıralardan birinde baban ile Kemal Bey yan yana. Kemal Bey cebinden bir paket çekirdek çıkarıp babana uzatıyor; baban sargılı eliyle alamayınca Kemal Bey çekirdeği babanın avucuna döküyor. İki adam bir evlendirme dairesinin koridorunda çekirdek çitliyor; Füsun Hanım kapıdan bakıp, akıllıca, hiçbir şey demiyor.'],
      [N, 'Kırmızılı gelin koridora giriyor; damadı nihayet gelmiş, saçı dağınık, nefes nefese. Kırk sekiz numara onlar. Selin onlara, kırmızılı gelin de Selin’e gülümsüyor: iki gelin, bir koridor, iki numara arayla.'],
      [N, 'Koridorun öbür ucundan biri giriyor; boynunda yalnızca küçük makine var. Alaz. Kimse onu çağırmadı, Selin’in tablosunda gizli nikâhın fotoğrafçısı yok. Ama Onur dün gece Alaz’ı aramış: “Efendim, sadece bir fotoğraf. Bir tane. Selin’e söylemeyin.”'],
      [N, 'Selin Alaz’ı görünce kaşlarını çatıyor, sonra Onur’a bakıyor. Onur mendilini burnuna götürüp sahte bir aksırık yapıyor; Oscar’lık değil. Selin gülüyor ve Alaz’a iki parmağını kaldırıyor: “Bir tane. İki parmak, bir fotoğraf. Anladın mı?”'],
      [N, 'Alaz başını sallayıp asker selamı gibi iki parmağını kaldırıyor. Sonra koridordaki herkese bakıyor: anneanne, Kemal Bey, Necla Abla, belediyenin kedisi. Parmaklarının arasından bir kadraj yapıp kimseyi çekmeden indiriyor. Bir fotoğrafçı için en zor iş: bir tane.'],
      [N, 'Selin on dördüncü maddeyi silmişti ve Alaz bunu biliyor; Selin ona sözleşmenin on üç maddelik yeni hâlini yollamıştı. Alaz koridorda sana bakarken o eksik maddenin boşluğunu bakışına yerleştiriyor.', 'madde_sil'],
      [N, 'Selin maddeye bir ek yazmıştı: damadın kardeşi için de geçerli. Şimdi koridorda iki madde, iki adam ve bir numaratör var. Ege bir duvarda, Alaz öbüründe; arada sen.', 'madde_ege'],
      [N, 'Ege ile Alaz koridorun iki ucunda ve ikisi de sana bakıyor. Selin bembeyaz, buketi elinde, numaratöre bakıyor: kırk altı. Bir numara sonra hayatı değişecek; kırk yedinin gelmesine bir iki dakika var. Kimin yanına gideceksin?']],
      ipucu: 'Bir koridorda iki dakika var. Birinin yanında beklemek, o iki dakikanın içine sığacak bir cümleyi seçmek demek.',
      choices: [
        { t: 'Ege’nin yanına git', to: 'h5', set: 'koridor_ege', guven: { ege: +1 }, toast: 'Ege kulaklığını boynundan çıkarıp sana uzattı.' },
        { t: 'Alaz’ın yanına git', to: 'h5', set: 'koridor_alaz', guven: { alaz: +1 }, toast: 'Alaz küçük makineyi arkasına sakladı.' },
        { t: 'Selin’in yanına git, elini tut', to: 'h5', set: 'koridor_selin', guven: { selin: +1 }, toast: 'Selin’in eli buz gibiydi.' }] },

    h5: { set: 'resmi_daire', on: ['selin', 'onur', 'anneanne'], lines: [
      [N, 'Ege’nin yanına gidiyorsun. Ege kulaklığını çıkarıp sana uzatıyor; içinde çok hafif bir şey çalıyor: Görüldü, Taraf C’nin son şarkısı. “Yeniden kaydettim” diyor. “Dün gece. Alt katta. Dedenin gitarıyla. Yedi yıl sonra. Sözleri aynı. Sonu değişti.”', 'koridor_ege'],
      [N, 'Taraf C’yi Ege’yle dinleyecektin ve kaset hâlâ cebinde. Ege kulaklığı uzatırken cebindeki kasetin köşesine bakıyor: “Onu dinleme. Bunu dinle. Yeni hâli.”', 'tarafc_sakla'],
      [N, 'Alaz’ın yanına gidiyorsun. Alaz küçük makineyi arkasına saklıyor: “Bir fotoğraf. Selin Hanım’a söz verdim. Ama bir fotoğraf iki kişiyi çekebilir.” Gülüyor, sonra ciddileşiyor: “Cumartesi. Hâlâ geçerli mi?”', 'koridor_alaz'],
      [N, 'Cumartesi randevusuna evet demiştin, iki gün var. Alaz o iki günü bir belediye koridorunda bile sayıyor.', 'alaz_randevu'],
      [N, 'Selin’in yanına gidip elini tutuyorsun; eli buz gibi. “Tabloda bu an yoktu” diyor. “Numaratör. Bekleme. Kalbimin bu kadar hızlı atacağını tabloya yazmadım.” Elini daha sıkı tutuyor. “İyi ki yazmadım.”', 'koridor_selin'],
      [N, 'Numaratör kırk yediye dönüyor ve bir zil çalıyor. Füsun Hanım kapıda: “Karaca, Aydın.” Selin bir nefes alıyor, Onur bir nefes alıyor; ikisi aynı anda adım atıp nikâh salonunun kapısında omuz omuza çarpıyorlar ve gülüyorlar.'],
      [N, 'Selin içeri girmeden dönüp sana bakıyor, buketten bir papatya koparıp sana uzatıyor; kutudaki kurumuş papatyanın taze bir kardeşi. Hiçbir şey söylemeden içeri giriyor.'],
      [N, 'Nikâh salonu: bordo perde, kırmızı defter. Selin ve Onur masanın önünde iki sandalyede, şahitler iki yanlarında, kalanlar arkada ayakta ya da kapının aralığında. Alaz en arkada, bir köşede, küçük makinesi elinde, kaldırmadan bekliyor.'],
      [N, 'Kapıyı tutmuştun, kalanlar dışarıda. Kapı aralığında bir göz, bir göz daha, bir kasket. Nurten Teyze: “Ne diyor? Ne diyor?” Sevim Hanım: “Şşşt!” Dışarısı içeriden kalabalık.', 'kapi_tut'],
      [N, 'Çiçekçinin toprak kokulu sepeti nikâh salonunun kapısında duruyor, içinde yirmi telefon. Hiçbiri titremiyor; herkes salonda. Sevim Hanım’ın çantası kucağında, fermuarı kapalı.', 'kapi_sepet'],
      [N, 'Füsun Hanım okuyor: “Siz, Selin Karaca, Onur Aydın’ı hiçbir baskı altında kalmadan, kendi özgür iradenizle eş olarak kabul ediyor musunuz?” Selin hemen, hiç beklemeden, tablosuz “Evet” diyor. Salon alkışlıyor.'],
      [N, 'Selin “Evet” derken bir saniyeliğine sana bakıyor. Bu evetin içinde bir zarf, bir kutu, yedi yıl, bir veda gecesi ve bir hastane bankı var. Sonra Onur’a dönüyor. Bu evet Onur’un; ama bir saniyesi senin.'],
      [N, 'Füsun Hanım Onur’a soruyor. Onur ağzını açıyor ve aksırıyor; dışarıda, pencere pervazında belediyenin kedisi oturuyor ve Onur’la göz göze geliyor. Bir aksırık daha. Sonra: “Evet efendim. Kediden özür dilerim. Evet.” Salon kahkahaya boğuluyor; Onur’un evlilik tarihinde kediler hep figüran.'],
      [N, 'İmzalar başlıyor. Selin düzgün, eğik bir imza atıyor; Onur mendil elinde imzalıyor. Sonra şahitler: defterin şahit satırı açık, kalem bekliyor. Anneannen kalemi alıyor, ya da anı defterinin başına geçiyor.'],
      [N, 'Anneannen defterin üstüne eğilip kalemi tutuyor ve S harfini yazıyor; yavaş, çok yavaş. Füsun Hanım saatine bakıyor, öğleden sonra iki nikâhı var. Dışarıda kırk sekiz numara kapının önünde bekliyor. A harfi. N harfi.'],
      [N, 'Füsun Hanım nazikçe eğiliyor: “Hanımefendi, isterseniz parmak basabilirsiniz. Hiç sorun değil. Burada çok kişi basar.” Anneannenin kalemi İ harfinin üstünde duruyor ve salon nefesini tutuyor. Ne yapacaksın?']],
      ipucu: 'Anneannen hayatının ilk imzasını atıyor. Zamana karşı ona bir kapı açabilir, elini tutabilir ya da kararı ona bırakabilirsin. Bu satır kırk yıl sonra okunacak.',
      choices: [
        { t: '“Bekleyin, Füsun Hanım. Yazıyor.”', to: 'h6', set: 'yaz_bekle', guven: { selin: +1 }, toast: 'Füsun Hanım kalemini bıraktı. Bekledi.' },
        { t: 'Yanına diz çök, elini tut', to: 'h6', set: 'yaz_el', toast: 'Anneannenin eli bir an durdu, sonra devam etti.' },
        { t: '“Anneanne, nasıl istersen. Parmak da güzel.”', to: 'h6', set: 'yaz_parmak', toast: 'Anneannen kalemi indirdi. Sonra yine kaldırdı.' }] },

    h6: { set: 'sokak', on: ['anneanne', 'anne', 'alaz'], lines: [
      [N, '“Bekleyin. Yazıyor.” Füsun Hanım kalemini bırakıp bekliyor; salon bekliyor, kırk sekiz numara kapı aralığından bekliyor. Anneannen İ’nin noktasını koyuyor. Y. E. Kalemi kaldırıyor. Defterde, şahit satırında, büyük, titrek, bir harfi biraz ters ama okunaklı: SANİYE.', 'yaz_bekle'],
      [N, 'Yanına diz çöküyorsun. Elini tutmuyorsun, düşerse diye elinin altına koyuyorsun. Anneannenin eli bir an duruyor, sonra devam ediyor: Y, E. Kalemi kaldırıp deftere bakıyor. “Ben yazdım” diyor; sana değil, deftere.', 'yaz_el'],
      [N, '“Nasıl istersen.” Anneannen kalemi bırakıp çantasından mürekkep yastığını çıkarıyor ve başparmağını bastırıyor. Sonra duruyor; parmağını kaldırıp kalemi yeniden alıyor. Y, E; adını yazıyor ve yanına parmağını basıyor. İkisi yan yana duruyor: eski ve yeni.', 'yaz_parmak'],
      [N, 'Anneannen adını yazınca bütün salon ayağa kalkıyor; sırrı bilenler de bilmeyenler de. Annen cam bezini gözlerine bastırıp ağlıyor. Turgut Dayı kapı aralığında, hayatında ilk kez kravatı düzgün. Muhtar Şükrü Bey kasketini havaya atıyor ve kasket gidip bir avizeye takılıyor; orada kalacak gibi.'],
      [N, 'Anneannen sabah mutfakta yazdığı yirmi ikinci SANİYE’yi yakasından çıkarıp deftere, sonra kâğıda bakıyor, karşılaştırıyor: “Defterdeki daha güzel.” Kâğıdı annene veriyor; annen katlayıp cüzdanına, çocuklarının ilk diş fotoğraflarının yanına koyuyor.'],
      [N, 'Anı defteri nikâh masasının ucunda duruyordu ve anneannen ona yazdı, şahit satırına değil. Füsun Hanım anı defterine bakıp başını sallıyor: “Bu defteri ben saklarım. Benim de bir defterim olsun.”', 'sahit_ben_ege'],
      [N, 'Füsun Hanım defteri kapatıyor: “On dokuz yıldır bu işi yapıyorum. İlk kez bir şahit bana adını yazmayı öğrendiğini söyledi. Bunu da deftere not ediyorum.” Kenara küçük bir şey yazıyor.'],
      [N, 'Belediyenin önü; taş merdivenler, pirinç tabela, simitçi, çiçekçi. Kalabalık merdivenlere dökülüyor. Kemal Bey arabasından bir torba pirinç çıkarıyor; un tüccarının pirinci. Herkes Selin ile Onur’un başına pirinç atıyor, belediyenin kedisi pirinçlerin peşinden koşuyor, Onur aksırıyor. Kader tamamlandı.'],
      [N, 'Necla Abla merdivenin ortasında bileziklerini şıkırdatıp bir türkü tutturuyor, Nurten Teyze yanlış sözlerle eşlik ediyor. Sevim Hanım çantasını göğsüne bastırmış, “Yayın yok, yayın yok” diye mırıldanıyor. Çantanın içi hâlâ hafifçe parlıyor; kimse fark etmiyor.'],
      [N, 'Pirinç taşların üstünde kayıyor ve kedi de kayıyor; koridordaki not haklıymış. Füsun Hanım pencereden bakıp gülerek başını iki yana sallıyor. Kırmızılı gelin ile damadı merdivenden inerken onlara da pirinç atılıyor; Kemal Bey’in torbası iki düğüne yetiyor.'],
      [N, 'Alaz merdivenlerin başında, Selin’e söz verdiği tek fotoğraf için makinesini kaldırıyor: “Herkes! Bir fotoğraf! Bir tane!” Herkes bayram fotoğrafındaki gibi merdivenlere diziliyor; ama bu sefer kimse telefonuna bakmıyor, telefonlar zaten toprak dolu bir sepette.'],
      [N, 'Alaz deklanşöre basıyor, makine bir kâğıt tükürüyor ve Alaz kâğıdı Selin’e veriyor. Fotoğrafta herkes gülüyor; anneanne bile, bantlı ya da gözlüklü gözüyle. Selin de gülüyor; bir fotoğrafta ilk kez, aynı ay içinde ikinci kez.'],
      [N, 'Alaz makineyi söz verdiği gibi çantasına koyuyor; bir tane. Ama gözleri merdivenlerde kalıyor, çekmediği kırk kareyi sessizce, tek tek ezberliyor.'],
      [N, 'Kalabalık dağılıyor. Selin ile Onur Sevim Hanım’ın arabasına binip kimseye söylemedikleri bir yere, iki kişilik bir öğle yemeğine gidiyor. Bu sefer kimse peşlerinden gitmiyor; annen bile, ki bu bir mucize.'],
      [N, 'Annen arabanın arkasından bakarken babanın sağlam eline uzanıyor, baban da elini annenin eline bırakıyor. Kemal Bey arabanın anahtarını babanın cebine koyuyor: “Siz götürün beni. Ben bugün yürüyeceğim.” Şapkasını takıp ıslık çalarak merdivenden iniyor.'],
      [N, 'Sen merdivenlerde kalıyorsun. Ege dipte, elleri cebinde, sana bakıyor. Alaz yukarıda, makinesini çantasına koyarken sana bakıyor. Selin arabanın camından telefonunu sallayıp yazıyor: “Akşam fırına gel. Bir şey vereceğim.” Akşamı kiminle geçireceksin?']],
      ipucu: 'Bir nikâh günü bitiyor. Akşam kiminle olursan, düğün sabahı aynı kişinin yüzünü bir başka gözle göreceksin.',
      choices: [
        { t: 'Ege’yle. Kuzguncuk’a. Alt kata.', to: 'h6r', set: 'aksam_ege', guven: { ege: +1 }, toast: 'Ege elini uzattı. Merdivenleri birlikte indiniz.' },
        { t: 'Alaz’la. Sahile. Makinesiz.', to: 'h6r', set: 'aksam_alaz', guven: { alaz: +1 }, toast: 'Alaz çantasının fermuarını kapattı. Bilerek.' },
        { t: 'Selin’le. Fırında.', to: 'h6r', set: 'aksam_selin', guven: { selin: +1 }, toast: 'Selin bir kalp attı. İlk kez bir mesajda kalp.' }] },

    h6r: { set: 'sokak', route: [['aksam_ege', 'h7e'], ['aksam_alaz', 'h7a'], ['', 'h7s']] },

    h7e: { set: 'kuzguncuk_oda', mood: 'gece', on: ['ege'], lines: [
      [N, 'Kuzguncuk, anneannenin alt katı. Çarşaflar kalkmış; sedir, sandık, dikiş makinesi ve soba kırk yıl sonra açıkta. Takvim duvarda, yaprağı koparılmamış. Sedirin üstünde dedenin gitarı, yanında Ege’nin kulaklığı duruyor.'],
      [N, 'Merdivenden inerken yedinci basamak gıcırdıyor ve Ege anneannenin sözünü tekrarlıyor: “Gıcırdasın. Gıcırdamazsa evde kimse yok sanırım.” Alt kat sobanın sıcaklığıyla dolmuş; haziran yaklaşıyor ama Ege sobayı yakmış, çünkü bu oda kırk yıldır üşüyor.'],
      [N, 'Ege artık burada yaşıyor ve kirasını her ay Turgut Dayı’nın borcuna yatırıyor. Odaya kendi eşyasından tek bir şey koymuş: Berlin’den getirdiği küçük bir hoparlör, sobanın üstünde duruyor.', 'borc_ege_kira'],
      [N, 'Kapının arkasındaki çivide bir askı ve üstünde bugünkü takım elbise asılı. Askının yanında, bir iğneyle duvara tutturulmuş, kulaklığın yastığından kopan yarım kaset çıkartması var; Ege onu bahçeden bulup almış.', 'ege_kal_de'],
      [N, 'Ege bu odaya seni bir akşamlığına, anneannenin izniyle getirdi. Turgut Dayı alt katı ailece ödenen borcun bir parçası olarak kurtardı ya da kendi evini kaybedip yukarı taşındı; yukarıdan bir televizyon sesi geliyor.', '!borc_ege_kira'],
      [N, 'Ege sedire oturup gitarı alıyor, ama çalmıyor; teli tele akort ediyor ve akort ederken konuşuyor: “Dedenin gitarı iki ölçü geriden çalar, anneannen söyledi. Ben de geriden çalıyorum. Yedi yıl geriden.”'],
      [N, 'Dikiş makinesinin tablasında annenin gelinliğinden kalan dantelin ipliği hâlâ duruyor; Ege ona dokunmamış. Sandığın kapağı kapalı, mavi defter artık yukarıda, anneannenin odasında. Ege sandığın üstüne yalnızca Berlin’den getirdiği üç kasetini koymuş.'],
      [N, 'Kaset cebinde: Taraf C, Ege’yle dinleyecektin. Şimdi karşısında oturup onu çıkarıyorsun. Ege kasete bakıp başını sallıyor: “Teyp yukarıda. Gerek yok. Ben çalarım.”', 'tarafc_sakla'],
      [N, 'Taraf C’yi dinlemiştin: okul bahçesi, zil, yedi dakika sessizlik, Görüldü. Ege bunu sesinden anlıyor: “Dinledin. Biliyorum. Sesinden.”', 'tarafc_dinle'],
      [N, 'Ege çalmaya başlıyor: Görüldü. Sözler basit; bir ekran, bir gece, bir mesaj, bir “gitmemi ister misin” ve bir sessizlik. Son kıtada sözler kasettekinden farklılaşıyor: “Yedi yıl sonra bir yokuşta biri bir kelime söyledi.”'],
      [N, 'Yukarıdan, tavanın tahtalarının arasından anneannenin ayak sesleri geliyor; durmuş, dinliyor. Sonra çok hafifçe bir sandalye çekiliyor: anneannen merdivenin başına oturmuş, şarkıyı dinliyor. Dedenin gitarı kırk yıl sonra yeniden bu evde çalıyor.'],
      [N, 'Yokuşun duvarında ona bir kelime söylemiştin: kal. Şarkının son kıtası o kelimeyle bitiyor.', 'ege_kal_de'],
      [N, 'Şarkı bitiyor; Ege gitarı sedire bırakıyor, sobanın üstündeki hoparlör susuyor. Kepenk aralığından iskelenin fener ışığı giriyor. Ege sana bakıyor ve aranızdaki boşluk bu sefer bir sedirin iki ucu kadar. Ne yapacaksın?']],
      ipucu: 'Bir şarkı bitti. Şimdi o boşluğu kapatmak, şarkıyı bir kez daha istemek ya da yavaş gitmek senin elinde. Bu oda kırk yıldır kapalıydı; ne kadar açılacağını sen seçiyorsun.',
      choices: [
        { t: 'Sedirin öbür ucuna geç. Yanına.', to: 'h8', set: 'ege_yakin', guven: { ege: +1 }, toast: 'Sedirin yayı bir kez inledi. İkiniz de güldünüz.' },
        { t: '“Bir daha çal. Bu sefer ben de söyleyeyim.”', to: 'h8', set: 'ege_sarki', guven: { ege: +1 }, toast: 'Ege gitarı yeniden aldı.' },
        { t: '“Yavaş gidelim, Ege. Yedi yıl hızlı geçti.”', to: 'h8', set: 'ege_yavas', toast: 'Ege başını salladı. “Ben iki ölçü geriden gelirim zaten.”' }] },

    h7a: { set: 'sokak', mood: 'gece', on: ['alaz'], lines: [
      [N, 'Akşam, Moda sahili. Taşların üstünde martılar, suyun üstünde iskele fenerinin ışığı. Bir simitçi tablasını topluyor, sahil yolundan bisikletliler geçiyor. Alaz bir taşın üstüne oturmuş, yanında boş bir taş var. Çantası evde, boynu boş; çıplak hissettiği belli.'],
      [N, 'Alaz seni görünce kalkıyor, oturuyor, yine kalkıyor; ne yapacağını bilemeyen bir fotoğrafçı. “Makinesiz yürüdüm” diyor. “Moda’dan buraya. Kırk iki kare kaçırdım. Saydım. Hiçbirini çekmedim. Hepsi gözümde.”'],
      [N, 'Cumartesi randevusuna evet demiştin; bu akşam perşembe. Alaz iki gün erken gelmiş: “Işık beklemedim. İlk kez.”', 'alaz_randevu'],
      [N, 'Alaz’a hayır demiştin, ama bu akşam sahile onunla geldin. Alaz bunun ne olduğunu sormuyor; fotoğrafçılar ışığın neden değiştiğini sormaz, değiştiğini görür.', 'alaz_hayir'],
      [N, 'Makinesi olmayınca Alaz’ın elleri çok boş kalıyor; nereye koyacağını bilmiyor. Cebinden bütün bir limon çıkarıp avucunda çeviriyor: “Annem çay içmeyen çocuğa limon verirdi, elinde bir şey olsun diye. Hâlâ taşıyorum. Otuz yaşındayım.”'],
      [N, 'Önlerinden geçen bir bisikletli zil çalıyor; Alaz irkilip gülüyor: “Rize’de bisiklet yoktu. Yokuştan aşağı giderdin, bir daha çıkamazdın.”'],
      [N, 'Belediye koridorunda yanına gitmiştin ve Alaz “Bir fotoğraf iki kişiyi çekebilir” demişti. Bu akşam fotoğraf yok. Ama Alaz iki parmağıyla bir kadraj yapıp içine seni ve kendini sığdırmaya çalışıyor; sığmıyor, kolu kısa.', 'koridor_alaz'],
      [N, 'Alaz anlatıyor: Rize, bir yamaç, bir çay bahçesi ve bir anne. Babası yok; hiç olmamış. Bir gün annesinin düğün fotoğrafını bir çekmecede yırtık bulmuş; annesi babanın kısmını yırtmış. Alaz fotoğrafı bantlamış ve o gün fotoğrafçı olmaya karar vermiş: yırtılan fotoğrafları bantlamak için.'],
      [N, 'Alaz cüzdanından eski, siyah beyaz, ortasından bantlı bir fotoğraf çıkarıyor. Genç, gülümseyen bir gelin, eli yanındaki boşluğun koluna girmiş; boşluğun yerinde bir bant var ve bandın altından bir ceket kolunun ucu görünüyor. “Annem” diyor Alaz. “Ve bir kol.”'],
      ['alaz', 'Ben insanlara fotoğraflarını veriyorum çünkü bir gün yırtarlarsa diye. Yırtmasınlar, saklasınlar diye. Kendime hiç saklamıyorum çünkü... Bilmiyorum. Yırtacak kimsem yok galiba. Sonra sen geldin. Şimdi yedi tane sakladım, sonra verdim. Ve hâlâ cebimde bir boşluk var.'],
      [N, 'Sesli mesajında ona “Bir kere bir şey al. Benden” demiştin ve Alaz bunu hatırlıyor. Bu akşam bir şey almayı deniyor: bir anı, bir akşam, bir sahil. Beceremiyor, ama deniyor.', 'ses_alaz'],
      [N, 'Alaz fotoğrafı cüzdanına geri koyuyor; bandın kenarı yıllardır kalkıyor ve Alaz onu her gece yeniden bastırıyormuş. “Bir gün” diyor, “annemin kolunu tutan kişinin yerine bir şey koymak istiyorum. Bir yüz değil. Bir fotoğraf. Benim çektiğim. Bir düğün. Mutlu.”'],
      [N, 'Martılar suya dalıp çıkıyor, uzaktan bir vapur düdüğü geliyor. Alaz limonu taşın üstüne bırakıp ellerini dizlerine koyuyor ve sana bakıyor. Aranızdaki boşluk bir taşın genişliği kadar. Ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçı makinesiz geldi ve sana kendi yırtık fotoğrafını anlattı. Ona yaklaşmak, bir kare vermek ya da yavaş gitmek: her biri onun boş cebine başka bir şey koyar.',
      choices: [
        { t: 'Boş taşa değil, onun taşına otur. Yanına.', to: 'h8', set: 'alaz_yakin', guven: { alaz: +1 }, toast: 'Alaz limonu düşürdü. Taşların arasına yuvarlandı.' },
        { t: 'Telefonunu çıkar, ikinizi çek: “Bu sefer ben çekiyorum.”', to: 'h8', set: 'alaz_kare', guven: { alaz: +1 }, toast: 'Alaz ilk kez bir fotoğrafın içinde.' },
        { t: '“Yavaş gidelim, Alaz. Işık bekler.”', to: 'h8', set: 'alaz_yavas', toast: 'Alaz güldü. “Ben ışık beklerim. Uzmanıyım.”' }] },

    h7s: { set: 'sokak', mood: 'gece', on: ['selin'], lines: [
      [N, 'Karaca Fırını, akşam dokuz. Kepenk yarıda, içeride ışık; Rıza Usta tabureye oturmuş gazete okuyor. Fırının ağzı akşam ekmeği için turuncu yanıyor. Bu ay fırının kimin elinde olduğuna göre ya biri hamurun başında ya da kimse.'],
      [N, 'Selin nikâh elbisesini değiştirmemiş: krem rengi, sade, ayağında beyaz spor ayakkabılar. Fırına böyle giriyor ve eteğine un bulaşıyor; Selin bakmıyor bile. Fırında bir gelin. Rıza Usta “Maşallah” deyip gazetesini katlıyor.'],
      [N, 'Bir aydır sabah dörtte bu fırını sen açıyorsun ve menteşe artık yağlı, gıcırdamıyor. Rıza Usta seni görünce önlüğü fırlatıyor. Selin elinde kâğıda sarılı bir şeyle arkandan giriyor.', 'firin_ac'],
      [N, 'Bir aydır fırını Arda ile Defne açıyor. Tezgâhın başında burnu unlu Arda, köşede hamurlara kalp şekli veren Defne. Rıza Usta “Ekmek kalp olmaz” diyor, Defne “Olur” diyor. Ekmekler kalp; tartışma kapanmış.', 'firin_arda'],
      [N, 'Fırın bir aydır kapalı ve annenin kepenkteki yazısı solmaya başlamış. Ama bu akşam kepenk açık; Rıza Usta tek bir gece için Selin’e açmış, Selin anahtarı ondan istemiş.', 'firin_kapat'],
      [N, 'Selin tezgâhın başına geçip kâğıdı açıyor: düğün tablosunun çıktısı, bütün satırları ve renkleriyle; kırmızı, sarı, yeşil. En sonda yeni, beyaz bir satır var: “Kardeşim.” Durum sütunu boş.'],
      [N, 'Tablonun satırlarında bu ayın bütün krizleri dizili: Kriz bir, fırın; kriz iki, anneanne; kriz üç, dünür; kriz dört, salon; kriz beş, mektup. Fırın yeşil, anneanne yeşil, dünür yeşil, salon sarı. Yalnızca mektup hâlâ kırmızı; Selin onu yeşile çevirmeye cesaret edememiş.'],
      ['selin', 'Bu tabloyu dört aydır tutuyorum. Bugün evlendim; tabloda yazmayan bir şekilde. Şimdi bu tabloyu sana veriyorum. Düğün günü sen yönet. Yokuşta. Ben gelin olacağım. Sadece gelin. Tablosuz.'],
      [N, 'Selin bunu söylerken tezgâhın unlu yüzeyine parmağıyla bir kutu, kutunun içine de bir zarf çiziyor. Sonra eliyle siliyor ve bir un bulutu kalkıyor.'],
      [N, 'Tablonun sonundaki beyaz satır, “Kardeşim,” durum sütunu boş. Selin parmağını o boşluğa koyuyor: “Bunu sen dolduracaksın. Ne yazacağını bilmiyorum. Bilmemek istiyorum.”'],
      [N, 'Selin’i mektup için affetmiştin. Selin bu akşam bir daha senin yerine karar vermediğini göstermek istiyor; hayatının en önemli tablosunu sana bırakarak.', 'selin_affet'],
      [N, 'Selin’e kızmıştın ve Selin dinlemişti. Bu akşam tablosunu uzatırken yine dinliyor; senin bir şey demeni bekliyor.', 'selin_kizgin'],
      [N, 'Selin eteği unda, bir tabureye oturuyor. “Bugün evlendim” diyor kendi kendine, inanmaya çalışarak. “Bir perşembe. Bir belediyede. Bir kedinin önünde. Kırk yedi numarayla.” Gülüyor: “Tabloda hiçbiri yoktu.”'],
      [N, 'Rıza Usta gazetesini indiriyor: “Kızım, tablo yoğrulmaz.” Selin gülüyor, Rıza Usta da. Fırının ağzından çıkan sıcak hava tablonun kâğıdını kıvırıyor. Ne yapacaksın?']],
      ipucu: 'Ablan sana en kıymetli şeyini, kontrolü, veriyor. Onu almak, hamura katmak ya da ona bir sır karşılığı vermek; her biri düğün gününü kimin yöneteceğini belirler.',
      choices: [
        { t: 'Tabloyu al: “Tamam. Düğün günü benim. Sen sadece gelin ol.”', to: 'h8', set: 'selin_hediye', guven: { selin: +1 }, toast: 'Selin tabloyu eline bıraktı. Ellerini önlüğe sildi.' },
        { t: 'Tabloyu katla, hamurun yanına koy: “Gel, önce birlikte bir ekmek yapalım.”', to: 'h8', set: 'selin_firin', guven: { selin: +1 }, toast: 'Rıza Usta iki önlük fırlattı.' },
        { t: '“Alırım. Ama bir şartla: sen de bana bir şey söyle, kimseye söylemediğin.”', to: 'h8', set: 'selin_sir', toast: 'Selin bir süre sustu. Sonra söyledi.' }] },

    h8: { set: 'sokak', mood: 'gece', on: [], son: true, lines: [
      [N, 'Sedirin öbür ucuna geçiyorsun; yay bir kez inliyor ve ikiniz de gülüyorsunuz. Ege’nin omzu omzunda. Kırk yıllık bir oda, kepenk aralığından bir fener ışığı, bir gitar ve iki nefes. Ege başını başına yaslıyor ve hiçbir şey söylemiyor; bu, yedi yılın en uzun cümlesi.', 'ege_yakin'],
      [N, '“Bir daha çal.” Ege gitarı alıyor ve bu sefer sen de söylüyorsun; son kıtayı bilmiyorsun, Ege fısıldayarak söyletiyor. Yukarıdan anneannenin sesi geliyor: “İki ölçü geriden!” İkiniz birden gülmeye başlıyorsunuz ve şarkı yarıda kalıyor. Yarıda kalan bir şarkı, bitmiş bir şarkıdan güzel.', 'ege_sarki'],
      [N, '“Yavaş gidelim.” Ege başını sallıyor: “Ben zaten iki ölçü geriden gelirim.” Gitarı bırakıp anneannenin demliğinden iki bardak çay koyuyor ve bir karış arayla yerleştiriyor. Annenin bir karışı gibi değil bu; bir başlangıcın bir karışı.', 'ege_yavas'],
      [N, 'Alaz’ın taşına oturuyorsun. Alaz limonu düşürüyor; limon taşların arasından suya kadar yuvarlanıyor ve ikiniz de ona bakıyorsunuz. Sonra Alaz sana bakıp elini, bir kâğıdın kenarını tutar gibi yavaşça, elinin üstüne koyuyor. Bu sefer bırakmıyor.', 'alaz_yakin'],
      [N, 'Telefonunu çıkarıp ikinizi çekiyorsun ve Alaz ilk kez bir fotoğrafın içinde. Yüzü şaşkın, gözleri kısık, ağzı açık; kötü bir fotoğraf. Alaz ona uzun uzun bakıyor: “Bunu bana yolla. Bunu saklayacağım. İlk kendi fotoğrafım.”', 'alaz_kare'],
      [N, '“Yavaş gidelim.” Alaz gülüyor: “Ben ışık beklerim. Uzmanıyım.” Limonu sana uzatıyor: “Al. Elinde bir şey olsun.” Limonu alıyorsun ve eve kadar elinde taşıyorsun; yoldan geçenler bir şey sanıyor.', 'alaz_yavas'],
      [N, 'Tabloyu alıyorsun ve Selin ellerini önlüğe siliyor. “Düğün günü benim” diyorsun. Selin bu sefer ağlamadan gülüyor: “Sen yönet. Ben gelinim. Sadece gelin.” Rıza Usta tabloyu görüp “Bunu fırına mı atacağız?” diye soruyor. Selin “Hayır. Bu artık onun” diyor.', 'selin_hediye'],
      [N, 'Tabloyu katlayıp hamurun yanına koyuyorsun ve Rıza Usta iki önlük fırlatıyor. Selin’le birlikte bir ekmek yoğuruyorsunuz. Selin hamura kızıyor, hamur oturuyor, Selin gülüyor; ikinci denemede kabarıyor. İlk ekmeğiniz, iki kardeşin ekmeği; kenarı yanık, kalbi tamam.', 'selin_firin'],
      [N, '“Sen de bana bir şey söyle.” Selin bir süre susuyor, sonra söylüyor: “Ben hamileyim.” Fırının ağzı turuncu; Rıza Usta’nın gazetesi yere düşüyor. Selin parmağını dudağına götürüyor: “Kimse bilmiyor. Onur bile. Düğünde söyleyeceğim. Yokuşta. Bu sefer yanlış gruba atmayacağım.”', 'selin_sir'],
      [N, 'Gece yarısı telefonun titriyor; Karaca ve Aydın Düğün grubu, Sevim Hanım: “Canlarım, bir şey itiraf etmem lazım. Bugün belediyede çantam açıkmış. Telefonum canlı yayındaymış. Kırk dakika. Çantanın içi ve nikâh. Bin iki yüz kişi izlemiş. Bin iki yüz.”'],
      [N, 'Altında Sevim Hanım’dan bir mesaj daha: “Ama iyi bir şey oldu. Bunu izleyenlerden biri Ege’nin Berlin’deki eski patronu. Ege’ye mesaj atmış. Ve bir dergi editörü. Alaz’a. Ben sadece iletiyorum.” Sevim Hanım’ın çantası, ailenin en başarılı menajeri çıktı.'],
      [N, 'İki ekran görüntüsü geliyor. Birincisi Ege’ye: “Ege. Canlı yayını gördüm. Şarkı söyleyen sen miydin, çantanın içinden? Geri dön. Senin için yeni bir stüdyo açıyoruz. Kendi albümün. Başlangıç tarihi...” Tarih, düğün günü.'],
      [N, 'Çantanın içinden kırk dakikalık bir yayın: bir fermuar, bir ruj, bir paket mendil, Selin’in eveti, Onur’un aksırığı, anneannenin harf harf yazan kaleminin sesi ve koridorda, belli belirsiz, Ege’nin kendi kendine mırıldandığı bir şarkı. Görüldü. Bin iki yüz kişi onu bir çantanın karanlığında dinlemiş.'],
      [N, 'İkincisi Alaz’a: “Alaz Bey. Merdivendeki fotoğrafınızı paylaşan bir hanımın yayınında gördük. Kapadokya’da bir kapak çekimimiz var. Sizin gözünüzü istiyoruz. Tarih...” Tarih, yine düğün günü. Evren bu aileyle dalga geçmeyi seviyor.'],
      [N, 'Gruba bir mesaj daha düşüyor; anneanneden, büyük harflerle ve bu sefer tek bir harfi bile ters değil: “BUGÜN ADIMI YAZDIM. YARIN NE YAZAYIM?” Altına Selin bir kalp atıyor, sonra Onur. Sonra Turgut Dayı, bu sefer susmadan: “Ne istersen anne.”'],
      [N, 'Telefonu ters çeviriyorsun, sonra yine düzeltiyorsun; ters çevirmek hiçbir zaman işe yaramadı. Düğüne altmış beş gün var: iki teklif, bir yokuş, bir aile. Bu gece kimin yanındaysan, onun telefonu da şu an titriyor.']],
      gelecek: 'Düğünden önceki gece Kuzguncuk yokuşunda hazırlık: iki aile, bir apartman, bir mahalle. Ege’nin Berlin teklifi ve Alaz’ın Kapadokya teklifi masada. Herkes bir karar vermek zorunda; sen de.' }
  }
};
