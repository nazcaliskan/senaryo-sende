import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 8: "Üçte İki"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Hayriye Teyze iki tapusuyla Tuncer Yapı'nın ofisinde. Baran on yıl sonra babasını arar. Sekreter Pınar şirketin sıkıntısını
// anlatır: Bahçelievler davası, banka, teminat mektubu verilemiyor. Toplantı odasında baba, oğul, terzi. Akşam arka bahçede
// olağanüstü kat malikleri toplantısı: hangi yol, kimin oyu. Gece Tuncay Bey'in cevabı, merdivende Baran ve İzmir.
// Son: tahliyenin elli dokuzuncu günü, Baran'ın bileti.
// Mekânlar: apartman, ofis, bahce, ev.
// Akış: h0 sabah 06.10 > h1 ofis kapısı > h2 toplantı odası > h3 teyzenin sözü > h4 asansör önü > h5 bahçe toplantısı > h6 oylama
//   > h7 Tuncay'ın cevabı > h8 gece Baran > h9 son.
// Bayraklar:
//   ofis_baranla / ofis_yalniz / ofis_herkes          ofise kiminle
//   pinar_konus / kapi_daldir / baran_bekle           ofisin kapısında
//   teminat_sor / kayit_goster / baran_konussun       toplantı odasında
//   hayriye_cik / v6_simdi / alternatif_soyle         teyzenin sözünden sonra
//   baba_dinle / baba_birak / baran_al                baba-oğul
//   vasiyet_sahit / vasiyet_soyle / vasiyet_espri     lobide teyzenin vasiyeti
//   yol_tuncay_sartli / yol_ayaz / yol_koop           binanın yolu (10. bölüm okur)
//   oy_el / oy_gizli / oy_hayriye_once                oylama biçimi
//   tuncay_48 / tuncay_kapi / tuncay_davet            Tuncay'a cevap
//   baran_izmir_bekle / baran_izmir_git / baran_birlikte  İzmir

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 8 · Üçte İki', on: ['baran'], lines: [
      [N, 'Sabah 06.10. Birinci kat sahanlığı. Teyzenin kapısında not. Merdivende dökülmüş poğaçalar. Baran’ın elinde telefon. Ekranda: Tuncay Tuncer.'],
      [N, 'On yıldır aranmamış bir numara. Baran’ın başparmağı ekranın üstünde titriyor. Bir an. İki an. Basıyor.'],
      [N, 'Bir çalış. İki. Üçüncüde açılıyor. Hoparlörden Tuncay Bey’in sesi, uykulu değil; bu adam sabah altıda zaten ayakta: “Baran?”'],
      ['baran', 'Hayriye Teyze sana geliyor. Tapularıyla. Ona bir şey imzalatırsan, ben…'],
      [N, 'Baran cümleyi bitiremiyor. Ben ne? On yıldır bitiremediği cümle. Telefonun öbür ucunda sessizlik.'],
      [N, 'Sonra Tuncay Bey: “Gel o zaman. Ofise. Konuşalım. Dokuzda.” Ve kapatıyor. Bir baba oğlunu on yıl sonra ofisine, randevuyla çağırıyor.'],
      [N, 'Baran telefonu indiriyor. Sana bakıyor. Gözleri kırmızı, uykusuz. Dün gece merdivende mum ışığı vardı. Bu sabah floresan gibi bir sabah.'],
      [N, 'Dün gece mum söndüğünde onu öpmüştün. Bu sabah Baran’ın dudağının kenarında hâlâ o gecenin bir izi var: bir gülümseme kırıntısı, korkunun altında.', 'opucuk'],
      [N, 'Dün gece parmakların onun parmaklarının arasındaydı. Bu sabah Baran’ın eli boşta, telefonu tutuyor. Elini uzatsan tutar mı?', 'el_ele'],
      [N, 'Teyze dün gece Tuncay’ın teklifini kabul etmeyi düşünüyordu. Sen “Kabul et” demiştin. Teyze belki o yüzden gitti. Bu düşünce midene oturuyor.', 'hayriye_kabul_de'],
      [N, 'Teyzeye “Reddet” demiştin. Teyze tapularını alıp gitti. Reddetmeye mi gitti, kabul etmeye mi? Teyzeyi elli beş yıldır kimse tahmin edemedi.', 'hayriye_ret_de'],
      [N, 'Teyzeye “Baran’a sor” demiştin. Teyze sormadı. Yalnız gitti. Baran bunu şimdi öğreniyor ve yüzü bir anda yaşlanıyor.', 'hayriye_baran_sor'],
      [N, 'Gülşen kapısını aralamış. Necati Bey aşağıdan bakıyor. Doğan Bey Necati Bey’in kapısından şapkasıyla çıkıyor. Bina uyanıyor; teyzesiz ilk sabah.'],
      [N, 'Doğan Bey şapkasını takarken Necati Bey’e “Hayriye nereye gitti?” diye soruyor. Necati Bey “Bilmiyorum” diyor. Doğan Bey “Kırk yıl yönetici oldun, bir bunu bilmiyorsun” diyor. Necati Bey bir şey demiyor.'],
      [N, 'Teyzenin notu kapıda bantla tutuyor. Harfler büyük, titrek. “Belki” kelimesinin altı iki kez çizilmiş. Teyze bir şeyden emin değilse altını çizer. Annen gibi.'],
      [N, 'Baran poğaçalardan birini merdivenden alıp üflüyor. Yemiyor. Cebine koyuyor. Sonra bir tane daha. Elleri bir işe tutunmak istiyor.'],
      [N, 'Teyzenin kapısının önündeki portakal hâlâ duruyor. Doğan Bey’in dün bıraktığı. Muhtar onu bir topa çevirmiş; kapının önünde ileri geri itiyor. Teyze yok, oyun var.'],
      [N, 'Muhtar teyzenin kapısının arkasından miyavlıyor. Mama kabı boş. Gülşen mamayı kapının altından itmeye çalışıyor. Sığmıyor.']],
      ipucu: 'Ofis dokuzda. Kiminle gittiğin, o toplantı odasında kaç kişinin sesinin olacağını belirler.',
      choices: [
        { t: '“Seninle geliyorum Baran. Babana yalnız gitme.”', to: 'h1', set: 'ofis_baranla', guven: { baran: 1 }, toast: 'Baran bir şey demedi. Montunu sana uzattı; sabah serin.' },
        { t: '“Sen git. Ben teyzenin peşinden ayrı giderim, arka kapıdan.”', to: 'h1', set: 'ofis_yalniz', toast: 'İki ayrı taksi. Aynı plaza. Haldun ikinizi de götürdü.' },
        { t: 'Gruba yaz: “Herkes Mecidiyeköy’e. Teyze yalnız değil.”', to: 'h1', set: 'ofis_herkes', guven: { komsu: 1 }, toast: 'Gülşen: “Geliyorum.” Doğan Bey: “BEN DE!” Necati Bey: “Ben de.”' }] },

    h1: { set: 'ofis', mood: 'ofis', on: ['baran'], lines: [
      [N, 'Baran’la Haldun’un taksisindesiniz. Haldun taksimetreyi açmıyor. Dikiz aynasından Baran’a bakıyor: “Babanla mı görüşeceksin oğlum?” Baran başını sallıyor. Haldun “Sakin ol” diyor. “Babalar da korkar.”', 'ofis_baranla'],
      [N, 'İki ayrı taksi. Haldun ikinizi de götürüyor, sırayla. Önce Baran’ı ön kapıya, sonra seni arka sokağa. “Film gibi” diyor Haldun. “Ben hep bu filmin şoförüyüm.”', 'ofis_yalniz'],
      [N, 'Haldun’un taksisi tıklım tıklım. Gülşen önde, Doğan Bey ile Necati Bey arkada, aralarında sen. Doğan Bey her virajda “YAVAŞ!” diyor. Necati Bey yönetim defterini kucağında tutuyor, emniyet kemeri gibi.', 'ofis_herkes'],
      [N, 'Mecidiyeköy. Plaza. On dördüncü kat. Tuncer Yapı. Güvenin Adresi. Altın harfler bu sabah biraz sönük; belki temizlikçi gelmemiş.'],
      [N, 'Resepsiyonda Pınar. Seni tanıyor. Baran’ı tanıyor, gözleri büyüyor. “Baran Bey” diyor. Baran “Sadece Baran” diyor.'],
      [N, 'Ofis farklı. Geçen sefer cam ve maket vardı. Bu sefer cam var, maket yok. Maketin yerinde bir masa, masada koli. Kolilerin üstünde “Arşiv” yazıyor. Biri taşınıyor mu? Biri saklanıyor mu?'],
      [N, 'Duvardaki “Tamamlanan Projelerimiz” fotoğraflarından ikisi daha indirilmiş. Okmeydanı yok. Kağıthane yok. Duvarda dört boş dikdörtgen.'],
      [N, 'Pınar sesini alçaltıyor, Baran’a bakarak: “Hayriye Hanım içeride. Toplantı odasında. Yarım saattir. Tuncay Bey’le. Bir de avukat var.”'],
      [N, 'Pınar bir şey daha söylemek istiyor. Gözü kolilere kayıyor. Masasındaki bir zarfa. Zarfta banka logosu. Pınar zarfı ters çeviriyor ama logo kâğıdın arkasından görünüyor.'],
      [N, 'Geçen sefer Pınar sana Bahçelievler’i fısıldamıştı. Bu sefer daha fazlası var dudaklarında. Sana bakıyor, bir izin bekler gibi.', 'sekreter_sor'],
      [N, 'Sözleşmeyi bir zamanlar Pınar’ın fotokopisinden almıştın. Baran ona bir pasta borçluydu. Pınar Baran’a bakıyor: “Pasta gelmedi hâlâ.” Gülüyor; gergin bir gülüş.', 'taslak_baran'],
      [N, 'Pınar’ın masasında bir saksı. Gerçek bir çiçek, plastik değil. Yaprakları sararmış. Pınar sulamayı unutmuş; belki son günlerde başka şeyleri de unutuyor.'],
      [N, 'Duvardaki boş dikdörtgenlerin altında küçük vida delikleri. Pınar onlara bakıp “Her hafta bir tane iniyor” diyor. “Patron kendisi indiriyor. Akşamları. Kimse yokken.”'],
      [N, 'Ofiste bir telefon çalıyor, kimse açmıyor. Bir daha. Pınar bakıyor ama açmıyor. “Banka” diyor sessizce. “Sabahtan beri.”'],
      [N, 'Baran asansörde sana dönüp “Burayı ben tasarlamıştım” diyor. “Bu ofisin iç mimarisini. Yirmi iki yaşında. Babam bir tek bunu kabul etti benden.” Asansörün aynasında ikisi var: yirmi iki ve otuz dört.', 'ofis_baranla'],
      [N, 'Toplantı odasının kapısı buzlu cam. İçeriden sesler. Teyzenin sesi ince, Tuncay Bey’in sesi kalın, üçüncü bir ses monoton: avukat.']],
      ipucu: 'İçeride teyze, dışarıda bir sekreter ve bir zarf. Neyi önce açtığın, toplantı odasına ne bilgiyle gireceğini belirler.',
      choices: [
        { t: 'Pınar’a dön: “Ne biliyorsun? Lütfen.”', to: 'h2', set: 'pinar_konus', toast: 'Pınar zarfı açtı. “Banka” dedi. “Teminat mektubu reddedilmiş.”' },
        { t: 'Kapıyı çalmadan aç; içeri gir', to: 'h2', set: 'kapi_daldir', guven: { komsu: 1 }, toast: 'Avukat kalemini düşürdü. Teyze gülümsedi.' },
        { t: 'Bekle. Önce Baran girsin; bu onun babası', to: 'h2', set: 'baran_bekle', guven: { baran: 1 }, toast: 'Baran kapıya baktı. Bir nefes. Açtı.' }] },

    h2: { set: 'ofis', mood: 'gergin', on: ['tuncay', 'hayriye', 'baran'], lines: [
      [N, 'Pınar zarfı açıyor. Banka yazısı. “Teminat mektubu talebiniz, mevcut risk limitleriniz nedeniyle değerlendirilememiştir.” Altında tarih: geçen hafta.', 'pinar_konus'],
      [N, 'Pınar fısıldıyor: “Bahçelievler davası. Banka korkuyor. Şirketin üç projesi durdu. Patron yeni projeden ön satış yapıp eskileri döndürmek istiyor. Sizin bina… sizin bina bir kredi gibi.”', 'pinar_konus'],
      [N, 'Sizin bina bir kredi gibi. Nilüfer Apartmanı, Bahçelievler’in borcunu ödeyecek bir para makinesi. Yeni dairelerinizi daha yapılmadan satıp, eski binaları bitirecek.', 'pinar_konus'],
      [N, 'Kapıyı çalmadan açıyorsun. Avukat kalemini düşürüyor. Tuncay Bey ayağa kalkıyor. Teyze masanın başında, taburesiz; bir ofis sandalyesinde, küçücük. Seni görünce gülümsüyor.', 'kapi_daldir'],
      [N, 'Baran kapıyı açıyor. İçeri giriyor. Tuncay Bey ayağa kalkıyor. On yıl. Baba ve oğul, bir cam masanın iki ucunda. Sen kapının eşiğindesin.', 'baran_bekle'],
      [N, 'Masada iki tapu. Eski, sararmış, kenarları yıpranmış. 3 ve 7. Teyzenin elleri tapuların üstünde. Tutmuyor, örtüyor.'],
      [N, 'Avukat genç, kravatlı, önünde hazır bir metin: “Muvafakatname.” Teyzenin iki dairesi için. Altında iki imza yeri. Boş.'],
      [N, 'Baran arkandan içeri giriyor. Babasına bakıyor. Tuncay Bey bir an ne yapacağını bilmiyor. Elini uzatmak mı, sarılmak mı, oturmak mı. Sonunda oturuyor.', '!baran_bekle'],
      [N, 'Tuncay Bey bir an ne yapacağını bilmiyor. Elini uzatmak mı, sarılmak mı, oturmak mı. Sonunda oturuyor.', 'baran_bekle'],
      ['tuncay', 'Hoş geldin oğlum. Otur. Hayriye Ablayla konuşuyorduk. Senin için. Yeni yedi numara senin olacak. Tapulu. Annen isterdi.'],
      ['baran', 'Annemi bu masaya koyma.'],
      [N, 'Baran bunu yüksek sesle söylemiyor. Fısıltı gibi. Ama camlı odada fısıltı da yankılanıyor.'],
      [N, 'Melek Teyze’nin dosyası. Yenibosna. Dördüncü katta duran bina. Bunları biliyorsun. Telefonunda fotoğrafları var.', 'melek_foto'],
      [N, 'Telefonunda iki kayıt var: biri Necati Bey’le Tuncay Bey’in merdiven pazarlığı, biri Tuncay Bey’in gece kapındaki “sana özel” teklifi.', 'rusvet_kayit'],
      [N, 'Telefonunda gece kapında Tuncay Bey’in teklifinin kaydı duruyor. İki dakika kırk saniye.', 'tehdit_kayit'],
      [N, 'Teyzenin önünde bir bardak su. Dokunulmamış. Yanında Tuncer Yapı logolu bir tabak, iki kurabiye. Dokunulmamış. Teyze bu ofiste hiçbir şey yemiyor, içmiyor. Kırk yıl önce Cevat’ın baklavasını da yememiş.'],
      [N, 'Avukatın önündeki muvafakatnamede teyzenin adı yanlış yazılmış: Hayriye Hacıoğulları. Teyze bunu fark etmiş, parmağını adının üstüne koymuş. Konuşmadan düzeltilmeyi bekliyor.'],
      [N, 'Pencerenin önünde, camın öbür yanında Mecidiyeköy. Vinçler, yollar, kornalar. Tuncay Bey bu manzarayı her gün görüyor. Bugün sırtını dönmüş. İlk kez şehre değil, masaya bakıyor.'],
      [N, 'Herkes sustu. Avukat kalemini aldı. Tuncay Bey masaya ellerini koydu. Teyze sana bakıyor. Odadaki tek kişi o, sana bakan.']],
      ipucu: 'Masada iki tapu ve boş bir imza yeri. Ne ortaya koyduğun, müteahhidin hangi yüzünü göstereceğini belirler.',
      choices: [
        { t: '“Tuncay Bey, teminat mektubu verebilir misiniz? Bugün. Banka imzalı.”', to: 'h3', set: 'teminat_sor', guven: { komsu: 1 }, toast: 'Tuncay Bey’in gözleri Pınar’ın masasına kaydı.' },
        { t: 'Telefonu masaya koy, kaydı oynat', to: 'h3', set: 'kayit_goster', toast: '“Beşinci imzayı getir, dükkân senin.” Avukat gözlüğünü çıkardı.' },
        { t: 'Hiçbir şey söyleme; Baran konuşsun', to: 'h3', set: 'baran_konussun', guven: { baran: 1 }, toast: 'Baran ellerini masaya koydu. Babası gibi. Fark etti, çekti.' }] },

    h3: { set: 'ofis', mood: 'gergin', on: ['tuncay', 'hayriye', 'baran'], lines: [
      [N, '“Teminat mektubu” diyorsun. Tuncay Bey’in gözleri bir anlığına kapıya, Pınar’ın masasına kayıyor. Sonra geri geliyor. “Süreçte” diyor. “Bankalar yavaş.” Avukat masaya bakıyor.', 'teminat_sor'],
      [N, 'Telefon masada. Kayıt oynuyor. Merdivendeki ses: “Beşinci imzayı getir, dükkân senin.” Avukat gözlüğünü çıkarıyor. Tuncay Bey telefona uzanmıyor. Bitmesini bekliyor. Bitiyor.', 'kayit_goster'],
      ['baran', 'Babamın şirketi batıyor teyze. Bahçelievler’in borcu var. Bu binayı alıp, sizin dairelerinizi satıp, eskileri bitirecek. Bitirebilirse. Bitiremezse siz de Melek Teyze gibi karşıdan bakarsınız.', 'baran_konussun'],
      [N, 'Baran bunu söylerken babasına bakmıyor. Teyzeye bakıyor. Tuncay Bey oğluna bakıyor. Bir baba, oğlunun kendisini anlatışını dinliyor. Hiç itiraz etmiyor.', 'baran_konussun'],
      [N, 'Teyze ellerini tapulardan çekiyor. Yavaşça. Avukat bir an sevinir gibi oluyor. Ama teyze tapuları almıyor, imza yerine kaydırmıyor. Sadece ellerini kucağına koyuyor.'],
      ['hayriye', 'Ben buraya imza atmaya gelmedim Tuncay. Senin elin titriyor mu diye bakmaya geldim. Cevat’ın titremezdi. Seninki titriyor.'],
      [N, 'Herkes Tuncay Bey’in ellerine bakıyor. Masanın üstünde. Gerçekten titriyor. Hafifçe. Kırk yıllık bir şantiye adamının elleri.'],
      ['hayriye', 'Nevin bana derdi ki, Tuncay iyi adam, sadece hep acele eder. Acele eden adamın eli titrer. Sen bu binayı acele istiyorsun. Neden?'],
      [N, 'Tuncay Bey bir şey diyecek. Gülümsemeye çalışıyor. Gülümseme gelmiyor. Ne gecikmeli, ne erken. Hiç.'],
      ['tuncay', 'Çünkü batıyorum Abla. Bu kadar. Bahçelievler, banka, faiz. Bu bina olmazsa her şey gider. Ben de giderim. Baran’a bir şey bırakamam.'],
      [N, 'Baran’a bir şey bırakamam. Bir müteahhidin ilk dürüst cümlesi. Oğluna söylüyor, ama teyzeye bakarak.'],
      [N, 'Baran yerinde donmuş. On yıldır babasının her cümlesine bir cevabı vardı. Bu cümleye yok.'],
      [N, 'Pınar kapının aralığından bakıyor. Elleri ağzında. Bir sekreter, patronunun ilk kez yenildiği anı izliyor. Yenilmek değil; söylemek.'],
      [N, 'Tuncay Bey kravatını gevşetiyor. Sonra tamamen çıkarıyor. Masaya bırakıyor. Lacivert, ipek. Teyzenin mankenindeki ceketin rengi.'],
      ['hayriye', 'Tuncay, ben senin ceketini dikiyorum dört yıldır. Bitiremedim. Neden biliyor musun? Ölçün yanlış. Nevin’in aldığı ölçü. Sen o zamandan beri küçüldün. Ceket sana büyük gelecek.'],
      [N, 'Tuncay Bey teyzenin sözünü dinliyor. Bir müteahhit bir terzinin ölçüsünü. Gözleri doluyor mu? Belki. Camlı odada ışık çok; insanın gözleri her şeyden dolabilir.'],
      [N, 'Teyze sana dönüyor. “Sen ne dersin yavrum?” Bütün oda, yine, sana.']],
      ipucu: 'Müteahhit ilk kez açık konuştu. Bu açıklıkla ne yaptığın, binanın sonunda hangi masaya oturacağını belirler.',
      choices: [
        { t: '“Teyze, kalk. Tapularını al. Eve gidelim.”', to: 'h4', set: 'hayriye_cik', guven: { komsu: 1 }, toast: 'Teyze tapuları çantasına koydu. Avukat kalemi bıraktı.' },
        { t: '“Tuncay Bey, şartlarımız var. Teminat, ceza, net, süre. Kabul ederseniz konuşuruz.”', to: 'h4', set: 'v6_simdi', toast: 'Tuncay Bey: “Teminatı veremem.” Sonra: “Ama bir ortak bulabilirim.”' },
        { t: '“Başka teklifler de var. Ya da kendimiz yaparız. Bunu bilin.”', to: 'h4', set: 'alternatif_soyle', guven: { komsu: 1 }, toast: 'Tuncay Bey güldü. Acı bir gülüş. “Biliyorum. Ayaz’ı tanırım.”' }] },

    h4: { set: 'ofis', mood: 'ofis', on: ['tuncay', 'baran'], lines: [
      [N, 'Teyze tapuları çantasına koyuyor. Avukat kalemi bırakıyor. Teyze kalkarken Tuncay Bey’e “Ceketini bitireceğim” diyor. “Nevin’in hatırına. Ama imza yok.”', 'hayriye_cik'],
      ['tuncay', 'Teminatı veremem. Banka vermez. Ama bir ortak bulabilirim. Büyük bir firma. Onlar teminat verir. Kâr düşer ama… bina biter.', 'v6_simdi'],
      [N, 'Bir ortak. Tuncay Bey bunu söylerken sesi bir yenilgi gibi. Bir müteahhit için ortak, bir itiraf.', 'v6_simdi'],
      [N, 'Tuncay Bey gülüyor, acı acı. “Ayaz’ı tanırım. Benim çırağımdı. Hep zamanında bitirir. Hiç zengin olmadı.” İpek de aynı cümleyi kurmuştu. Bu şehirde müteahhitler birbirini iyi tanıyor.', 'alternatif_soyle'],
      [N, 'Herkes kalkıyor. Teyze Pınar’ın kolunda, asansöre doğru. Avukat dosyasını topluyor. Odada bir an Tuncay Bey ile Baran kalıyor. Bir de sen, kapının eşiğinde.'],
      [N, 'Tuncay Bey masanın kenarından bir şey alıyor. Eski fotoğraf. Baretli çocuk. Koridordan indirmiş, buraya koymuş. Baran’a uzatıyor.'],
      ['tuncay', 'Bunu al. Annen çekmişti. Ben hep benim çektiğimi söyledim. Annen çekti.'],
      [N, 'Baran fotoğrafı alıyor. Elindeki yara bandına bakıyor. On yaşındaki kendi eline. Sonra şimdiki eline. Yanık izi aynı yerde.'],
      ['tuncay', 'Bir şey isteyeceğim. Biliyorum hakkım yok. Ama Bahçelievler’de Melek’in binası… onu bitirmek istiyorum. Bir pasta ustası değil, bir mühendis lazım. Sen okudun. Yarım bıraktın ama okudun.'],
      [N, 'Baran mühendislik mi okumuş? Yarım bırakmış. Kırk iki sayfayı okuyabildiği için mi, babası sözleşmeyle okumayı öğrettiği için mi? Şimdi anlaşılıyor.'],
      [N, 'Merdivende yirmi üçüncü sayfayı ilk o söylemişti. Cayma bedeli. Bir hamurcu bunu nereden bilir diye düşünmüştün. Yarım bir mühendis bilir.', 'baran_yakin'],
      [N, 'Odanın köşesinde maketin kalıntısı: çatıdaki minik kamelya, tek başına, bir dosyanın üstünde. Maketin geri kalanı kolilerde. Tuncay Bey kamelyaya bakıyor. Belki onu da indirecek.'],
      [N, 'Baran fotoğrafı tutuyor. Babasına bakıyor. Sonra sana. Kapının eşiğinde duruyorsun; içeri girmedin, dışarı çıkmadın.']],
      ipucu: 'Baba bir şey istedi, ilk kez. Oğlunun yanında nerede durduğun, bu baba-oğulun hangi kapıdan çıkacağını belirler.',
      choices: [
        { t: '“Baran, dinle onu. Sadece dinle. Ben aşağıda bekliyorum.”', to: 'h4b', set: 'baba_dinle', guven: { baran: 1 }, toast: 'Kapıyı kapattın. Buzlu camın arkasında iki gölge. Biri oturdu.' },
        { t: 'Hiçbir şey söyleme; asansöre yürü', to: 'h4b', set: 'baba_birak', toast: 'Asansör geldi. Baran on dakika sonra indi. Elinde fotoğraf.' },
        { t: '“Baran, gidelim. Teyze bekliyor.”', to: 'h4b', set: 'baran_al', toast: 'Baran fotoğrafı cebine koydu. Babasına başını salladı. Çıktı.' }] },

    h4b: { set: 'ofis', mood: 'ofis', on: ['hayriye'], lines: [
      [N, 'Plazanın lobisi. Mermer, ayna, bir güvenlik görevlisi. Teyze bir koltuğa oturmuş. Ofis koltuğu değil bu; deri, alçak, teyzenin ayakları yere değmiyor.'],
      [N, 'Teyzenin taburesi evde kaldı. Elli beş yıldır ilk kez taburesiz bir yerde bu kadar uzun oturuyor. Ayakkabılarının ucuyla mermere dokunmaya çalışıyor.'],
      ['hayriye', 'Gel otur yanıma. Bir şey söyleyeceğim. Bu binada söyleyemezdim, duvarlar duyar. Burada duvar yok, cam var. Cam duymaz.'],
      [N, 'Yanına oturuyorsun. Teyze çantasını açıyor. İki tapunun altında üçüncü bir kâğıt. Katlanmış, eski değil, yeni. El yazısı. Teyzenin terzi harfleri.'],
      ['hayriye', 'Vasiyetim. Geçen yıl yazdım. Annen ölünce. Yedi numara Baran’ın. Ben ölünce. Tuncay’ın tapusuna ihtiyacım yok. Benim tapum var.'],
      [N, 'Tuncay Bey teyzeye “yedi numarayı Baran’ın adına yaparım” diye mektup yazmıştı. Teyze bir yıldır zaten aynısını yazmış. Müteahhidin rüşveti, teyzenin vasiyetinin kopyasıymış.'],
      ['hayriye', 'Bunu Baran bilmiyor. Kimse bilmiyor. Notere götürmedim. Götürmem lazım. Bir de şahit lazım. İki şahit. Biri sen ol istiyorum.'],
      [N, 'Teyze sana bir kâğıt uzatıyor. Kâğıtta bir de annenin adı yazıyor, üstü çizilmiş. “Annen şahit olacaktı” diyor. “Olamadı. Sen ol.”'],
      [N, 'Annenin adının üstündeki çizgi. Mürekkep. Bir yıl önce çizilmiş. Annen ölünce teyze bir şahitini kaybetmiş ve kimseye söylememiş.'],
      [N, 'Kuzguncuk’ta teyze için üçüncü bir oda düşünmüştün. Teyze bunu Baran’dan duymuş: “Beni divana yatıracakmışsınız. Hah! Ben taburede uyurum.” Ama gözleri gülüyor.', 'ev_uclu'],
      [N, 'Teyzenin vasiyeti dizinde. Lobideki aynada ikinizin yansıması. Seksen bir yaşında bir terzi, otuzlarında bir altyazıcı. Bir kâğıt.'],
      [N, 'Güvenlik görevlisi teyzeye bir bardak su getiriyor. Teyze içiyor. Bu plazada ilk kez bir şey içiyor. Görevliye “Sağ ol evladım” diyor. Görevli kızarıyor; bu binada kimse ona evladım demez.'],
      [N, 'Asansörün kapısı açılıyor. Baran iniyor. Elinde fotoğraf. Teyze kâğıdı hemen çantasına sokuyor. “Sus” diyor gözleriyle.']],
      ipucu: 'Teyze sana bir sır ve bir görev verdi. Ne yaptığın, Baran’ın bir gün kimin elinden ev alacağını belirler.',
      choices: [
        { t: '“Şahit olurum teyze. Yarın notere gideriz. Baran’a sen söylersin.”', to: 'h5', set: 'vasiyet_sahit', guven: { komsu: 1 }, toast: 'Teyze elini sıktı. Bir terzinin sıkışı: sağlam, kısa.' },
        { t: '“Teyze, bunu Baran’a şimdi söyle. Babasının mektubundan önce duysun.”', to: 'h5', set: 'vasiyet_soyle', guven: { baran: 1 }, toast: 'Teyze Baran’a döndü. “Otur oğlum” dedi. “Bir şey okuyacağım.”' },
        { t: '“Teyze, sen ölmezsin. Ama şahit olurum. Yüz yaşında okuruz.”', to: 'h5', set: 'vasiyet_espri', guven: { komsu: 1 }, toast: 'Teyze güldü. “Yüz yaşında okeyde Bot Mehmet’i yenerim.”' }] },

    h5: { set: 'bahce', mood: 'bahce', on: ['ipek', 'hayriye', 'necati', 'gulsen', 'haldun', 'dogan'], lines: [
      [N, 'Kapıyı kapatıyorsun. Buzlu camın arkasında iki gölge. Biri oturuyor. Sonra öbürü. Aşağıda yirmi dakika bekliyorsun. Baran iniyor, gözleri kırmızı, elinde fotoğraf. “Konuştuk” diyor. “Biraz.”', 'baba_dinle'],
      [N, 'Asansöre yürüyorsun. On dakika sonra Baran iniyor. Elinde fotoğraf. Bir şey söylemiyor. Taksiye binince sadece şunu diyor: “Melek Teyzem’in binasını bitirmek istiyormuş. Doğru mu, bilmiyorum.”', 'baba_birak'],
      [N, '“Gidelim” diyorsun. Baran fotoğrafı cebine koyuyor. Babasına başını sallıyor. Bir baş sallama. On yıl sonra. Çıkıyor. Tuncay Bey arkasından bakıyor; gülümsemeden.', 'baran_al'],
      [N, 'Akşam yedi. Arka bahçe. Olağanüstü kat malikleri toplantısı. Necati Bey bu sefer kendisi kâğıt yazıp kapıya asmış, el yazısıyla: “Herkes. Gerçekten herkes.”'],
      [N, 'Dut ağacının altında masa. İpek masanın başında, dosyalarıyla. Yanında bir tahta yok bu sefer; bir karton var, keçeli kalemle üç sütun çizilmiş.'],
      [N, 'Teyze taburesinde. Muhtar dizinde. Teyzenin çantası kucağında; içinde iki tapu. Doğan Bey teyzenin yanında, bir tenekenin üstünde. Gülşen ile Haldun yan yana.'],
      [N, 'Doğan Bey satmamıştı. Antalya terlikleriyle burada, bir malik olarak. Kartonun üstünde 2 numaranın yanında onun adı.', 'dogan_kal'],
      [N, 'Doğan Bey dairesini Tuncay Bey’e satmıştı. Ama yine de burada, misafir olarak. Kartonda 2 numaranın yanında “Tuncer Yapı” yazıyor. Doğan Bey o satıra bakmamaya çalışıyor.', 'dogan_sat'],
      [N, 'Doğan Bey dairesini binaya satacağını söylemişti. Kartonda 2 numaranın yanında soru işareti. “Kooperatif kurulursa” diyor İpek.', 'dogan_koop'],
      [N, 'Kartonda 5 numaranın yanında bir yarım çizgi. Senin adın ve Tuncer Yapı. Ablan sattı. Senin oyun yarım. Bu toplantıda yarım bir sesle konuşacaksın.', 'tulay_satti'],
      [N, 'Kartonda 5 numaranın yanında yalnız senin adın. Yirmi dört senet karşılığı. Tam bir oy. Borçlu ama tam.', 'tulay_sana'],
      [N, 'Kartonda 5 numaranın yanında senin ve ablanın adı. Ablan “Oyumu kardeşime bırakıyorum” diyor. “Yazılı. Sezin Hanım hazırladı.”', 'tulay_bekledi'],
      ['ipek', 'Üç yol var. Bir: Tuncer Yapı, şartlarla. Teminat, ceza, net, süre. İki: Ayaz Yapı. Teklifi geldi, şartların hepsini kabul ediyor. Üç: kendimiz. Kooperatif. Zor ama bizim.'],
      [N, 'İpek her sütunun altına rakamları yazıyor. Tuncer: hızlı başlar, belki bitirmez. Ayaz: yavaş başlar, bitirir. Kooperatif: herkes kredi çeker, herkes risk alır, herkes karar verir.'],
      [N, 'Necati Bey yönetim defterini açmış. Kooperatifin hesabını yapmış. Bir sayfa. “Mümkün” yazmış altına. Altını çizmiş. Bir kez.', 'kooperatif_arastir'],
      [N, 'Bahçeye ablan da gelmiş, Ankara’dan, öğlen uçağıyla. Bavul yok, tek bir çanta. “Son günler” diyor. “Burada olmak istedim.” Gülşen ona bir sandalye çekiyor.', 'abla_davet'],
      [N, 'Haldun bahçeye bir uzatma kablosu çekmiş; dut ağacına yine o lamba. Lamba sallanıyor. Gülşen “Bu lamba bu binanın son bütçesi” diyor. Necati Bey gülümsüyor.'],
      [N, 'Öğrenciler kapı eşiğinde. Bu sefer çekirdek değil, defter tutuyorlar. Biri not alıyor. “Ödev” diyor. “Hukuk okuyorum. Bu toplantı final sınavından iyi.”'],
      [N, 'Teyzenin çantası kucağında. İki tapunun altında artık bir de vasiyet var. Sen biliyorsun. Teyze biliyor. Bir de belki Baran.'],
      [N, 'Teyze lobide sana vasiyetini göstermişti. Şahit olacaksın. Bahçede teyzenin yanından geçerken elini omzuna koyuyor; bir sırrı paylaşan iki kişinin dokunuşu.', 'vasiyet_sahit'],
      [N, 'Teyze lobide Baran’a vasiyetini okumuştu. Baran bahçede teyzenin yanında oturuyor, elini bırakmıyor. Kimse nedenini bilmiyor. Sen biliyorsun.', 'vasiyet_soyle'],
      [N, 'Teyze lobide “Yüz yaşında okeyde Bot Mehmet’i yenerim” demişti. Bahçede telefonunu açmış, bir el okey oynuyor. Toplantı başlamadan bir zafer.', 'vasiyet_espri'],
      [N, 'Doğan Bey herkese portakal dağıtıyor. Kalan son portakallar. İpek bir tane alıp soyuyor; kabuğu tek parça çıkıyor. Doğan Bey “Dileğin olur” diyor. İpek “Avukatların dileği olmaz, talebi olur” diyor.'],
      [N, 'Bütün bahçe susuyor. Dut ağacı, Muhtar, Doğan Bey bile. İpek kalemi sana uzatıyor. “Sen başlattın bu toplantıları” diyor. “Önerini sen yap.”']],
      ipucu: 'Üç sütun, bir kalem. Hangi yolu önerdiğin, sezonun sonunda bu bahçeye kimin vinç getireceğini belirler.',
      choices: [
        { t: '“Tuncer Yapı. Ama dört şartla. İmzalamazsa gider.”', to: 'h6', set: 'yol_tuncay_sartli', toast: 'İpek karton üstünde ilk sütunu daire içine aldı.' },
        { t: '“Ayaz Yapı. Zamanında bitiren adam.”', to: 'h6', set: 'yol_ayaz', guven: { komsu: 1 }, toast: 'İpek ikinci sütunu daire içine aldı. Gülşen alkışladı.' },
        { t: '“Kendimiz. Kooperatif. Bu bahçe bir kere elden gitti.”', to: 'h6', set: 'yol_koop', guven: { komsu: 1 }, toast: 'Teyze başını kaldırdı. Gözlerini senden ayırmadı.' }] },

    h6: { set: 'bahce', mood: 'bahce', on: ['hayriye', 'necati', 'gulsen', 'haldun', 'dogan', 'ipek'], lines: [
      [N, 'İpek ilk sütunu daire içine alıyor. Tuncer Yapı, şartlı. “Gerçekçi” diyor. “Adamın bir ortak bulması lazım. Bulursa iş olur. Bulamazsa çekilir.”', 'yol_tuncay_sartli'],
      [N, 'İpek ikinci sütunu daire içine alıyor. Ayaz Yapı. Gülşen alkışlıyor. Haldun “Ayaz kim?” diyor. “Zamanında bitiren adam” diyorsun. Haldun “Öyle adam mı olur?” diyor.', 'yol_ayaz'],
      [N, 'İpek üçüncü sütunu daire içine alıyor. Kooperatif. Teyze başını kaldırıyor. “Bostan” diyor. “Babamın bostanında, babamın çocuklarının çocuklarının binası.” Kimse düzeltmiyor; teyzenin çocuğu yok. Ama bina var.', 'yol_koop'],
      [N, 'Şimdi oylama. Necati Bey bunu kırk yıldır yönetir. Bu akşam yönetmiyor; bekliyor.'],
      [N, 'Necati Bey’in protokolü yırtılmıştı. Defterin arasında parçaları. Necati Bey defteri kapatıp elini üstüne koyuyor. “Benim oyum temiz” diyor.', 'protokol_yirt'],
      [N, 'Necati Bey’in protokolü defterin kapağının içinde. Koz. “Tuncay Bey bu toplantıyı duyarsa, kozum hazır” diyor. Kimse bunun ne demek olduğunu tam anlamıyor.', 'protokol_koz'],
      [N, 'Necati Bey dükkânı binaya vermeyi önermişti. İpek kartonun köşesine bir not ekliyor: “Zemin kat dükkân: ortak. Kira: aidat ve 1 numara.” Necati Bey başını eğiyor.', 'protokol_ortak'],
      [N, 'Gülşen ve Haldun. Haldun yarısını satmamıştı. Tek oy, iki el. İkisi birbirine bakıyor; bu sefer anlaşmışlar.', 'haldun_satma'],
      [N, 'Gülşen ve Haldun. Gülşen Haldun’un yarısını taksitle alacaktı. “Henüz imzalamadık” diyor Gülşen, “ama oyu ben kullanırım.” Haldun itiraz etmiyor.', 'haldun_gulsen_konus'],
      [N, 'Gülşen ve Haldun. Haldun yarısını satıp satmadığını kimseye söylemedi. Gülşen ona bakıyor. Haldun “Satmadım” diyor. “Henüz.”', 'haldun_serbest'],
      [N, 'Ve teyze. İki tapu çantasında. 3 ve 7. Bu bahçede herkesin bir oyu var, teyzenin iki. Bütün toplantı onun çantasına bakıyor.'],
      [N, 'Doğan Bey yeni tenekesinin üstünde kıpırdanıyor. “Ben ne oy vereceğim?” diyor. “Antalya’dan kırk yıldır her şeye evet dedim. İlk kez burada bir şey düşünüyorum.”'],
      [N, 'İpek bir kâğıda sayıyor: 1, 2, 3, 4, 5, 6, 7. Yanlarına adlar. Bazı satırlarda iki ad, bazılarında yarım çizgi. “Üçte iki” diyor, “beş daire demek. Ama yarım hisseler var. Hesap şöyle…” Kimse hesabı dinlemiyor; herkes teyzeye bakıyor.'],
      [N, 'Gülşen ile Haldun aynı anda “Biz hazırız” diyor. Sonra birbirlerine bakıp gülüyorlar. Aynı anda konuşmak, kavgasız; iki yılda ilk kez.'],
      [N, 'Lamba dut ağacında sallanıyor. Herkesin gölgesi bahçenin duvarında bir büyüyüp bir küçülüyor. Yedi gölge, bir kedi.'],
      [N, 'Oylamayı nasıl yapacaksınız? El kaldırarak mı? Kâğıda yazarak mı? Yoksa önce teyze mi söylesin?']],
      ipucu: 'Oylamanın biçimi, kimin kimden etkileneceğini belirler. Teyzenin iki oyu herkesin kararını değiştirebilir.',
      choices: [
        { t: '“El kaldıralım. Herkes herkesi görsün.”', to: 'h7', set: 'oy_el', guven: { komsu: 1 }, toast: 'Eller yavaş yavaş kalktı. En son teyzeninki. İki elini birden kaldırdı.' },
        { t: '“Gizli oy. Kâğıda yazın, Muhtar’ın mama kabına atın.”', to: 'h7', set: 'oy_gizli', toast: 'Mama kabında yedi kâğıt. Muhtar birini yemeye çalıştı.' },
        { t: '“Teyze, önce sen söyle. Senin iki oyun.”', to: 'h7', set: 'oy_hayriye_once', toast: 'Teyze taburesinden kalktı. Bahçe nefesini tuttu.' }] },

    h7: { set: 'bahce', mood: 'gece', on: ['hayriye', 'tuncay', 'baran'], lines: [
      [N, 'Eller yavaş yavaş kalkıyor. Doğan Bey önce, iki elini birden, sonra birini indiriyor. Necati Bey. Gülşen ile Haldun, birlikte, birer el. Sen. En son teyze; iki elini birden kaldırıyor. İki oy. Bir kadın.', 'oy_el'],
      [N, 'Mama kabında kâğıtlar. İpek tek tek açıyor. Muhtar bir kâğıdı yemeye çalışıyor, Gülşen kurtarıyor. Sonuç: önerin kabul. Teyzenin iki kâğıdı aynı el yazısıyla: büyük, titrek, terzi harfleri.', 'oy_gizli'],
      [N, 'Teyze taburesinden kalkıyor. “İki oyum var” diyor. “İkisi de bu çocuğun önerisine. Bir tanesi kendi adıma. Bir tanesi Nevin’in.” Sonra oturuyor. Bahçe nefes veriyor.', 'oy_hayriye_once'],
      [N, 'Üçte iki. Niyet olarak. İmza değil henüz; İpek metni yazacak, herkes okuyacak, sonra imza. Ama bahçede ilk kez bu bina kendi kararını kendisi verdi.'],
      [N, 'Bahçenin kapısında bir gölge. Tuncay Bey. Davetsiz. Ama bu sefer elinde baklava yok, sepet yok. Arkasında Baran.'],
      [N, 'Baran babasını getirmiş. Ya da babası Baran’ın peşinden gelmiş. İkisi de bahçenin eşiğinde. Bu binada eşik önemli.'],
      ['tuncay', 'Kararı duydum. Oğlum söyledi. Saygı duyuyorum. İlk defa söylüyorum bunu, hayatımda: saygı duyuyorum.'],
      [N, 'Teyze Tuncay Bey’e bakıyor. Elli beş yıl önce bir başka müteahhide, Cevat’a nasıl baktıysa, öyle değil. Daha yumuşak. Bir çırağın kocasına bakar gibi.'],
      [N, 'Tuncay Bey’in şartlı teklifi seçilmişti. Tuncay Bey İpek’e dönüyor: “Ortağı buldum. Kırk sekiz saat verin. Teminat mektubu gelir.”', 'yol_tuncay_sartli'],
      [N, 'Ayaz Yapı seçilmişti. Tuncay Bey başını sallıyor: “Ayaz iyi seçim. Benim payım, 6 numara… ona devrederim, kendi maliyetine. Kâr istemiyorum. Bu binadan istemiyorum.”', 'yol_ayaz'],
      [N, 'Kooperatif seçilmişti. Tuncay Bey bir an susuyor. “6 numarayı size satarım” diyor. “Kendi maliyetine. Kooperatife. Bir şartla: Baran yapsın binayı. Mühendis olarak.”', 'yol_koop'],
      [N, 'Bahçede kimse ses çıkarmıyor. Dut ağacından bir yaprak düşüyor, masanın üstüne, kartonun tam ortasına. Teyze “Babam da oy kullandı” diyor.'],
      [N, 'Tuncay Bey’in ayakkabısı bu sefer temiz. Biri boyatmış. Belki Baran’la konuştuktan sonra. Belki ilk kez çamuru bir rol olarak taşımaya gerek görmemiş.'],
      [N, 'Doğan Bey bir portakalı ikiye bölüp yarısını Tuncay Bey’e uzatıyor. “AL” diyor. “ANTALYA’DAN. KAZIKLAMADAN.” Tuncay Bey alıyor. Yarım bir portakal. Yarım bir barış.'],
      [N, 'Herkes Baran’a dönüyor. Baran babasına dönüyor. Sonra sana. Bahçede son bir karar kaldı; senin cevabın.']],
      ipucu: 'Müteahhit eşikte, ilk kez boş elle. Ona ne dediğin, bu binanın inşaatında onun adının nerede yazacağını belirler.',
      choices: [
        { t: '“Kırk sekiz saat. Bir dakika fazla değil.”', to: 'h8', set: 'tuncay_48', toast: 'Tuncay Bey saatine baktı. “Başladı” dedi.' },
        { t: '“Eşikte kalın Tuncay Bey. Bu bahçe sizin değil.”', to: 'h8', set: 'tuncay_kapi', toast: 'Tuncay Bey bir adım geri çekildi. Baran olduğu yerde kaldı.' },
        { t: '“Gelin, oturun. Bir çay için. Bu binanın en zor kararı alındı.”', to: 'h8', set: 'tuncay_davet', guven: { komsu: 1 }, toast: 'Tuncay Bey içeri girdi. Teyze ona tabureyi değil, bir teneke uzattı.' }] },

    h8: { set: 'ev', mood: 'gece', on: ['baran'], lines: [
      [N, 'Tuncay Bey saatine bakıyor. “Başladı” diyor. Sonra Baran’a dönüp bir şey söylemeden gidiyor. Kırk sekiz saat. Bir müteahhidin en uzun gecesi.', 'tuncay_48'],
      [N, 'Tuncay Bey bir adım geri çekiliyor. Bahçenin eşiğinin dışında. “Haklısın” diyor. Gidiyor. Baran olduğu yerde kalıyor. Babası gidiyor, oğlu kalıyor; bu sefer tersine.', 'tuncay_kapi'],
      [N, 'Tuncay Bey içeri giriyor. Teyze ona bir teneke uzatıyor. Ayçiçek Yağı 1998. Müteahhit bir yağ tenekesinin üstünde çay içiyor. Muhtar ayakkabısını kokluyor. Çamur. Beğenmiyor.', 'tuncay_davet'],
      [N, 'Gece yarısı. Mutfağın. Baran karşında, annenin sandalyesinde. Masada iki çay. Bu sefer kimse kimseye poğaça getirmedi.'],
      ['baran', 'İzmir’e cevap vermem lazım. Pazartesi. Babam da bir şey istedi. Melek Teyze’nin binası. Bir de bu bina. Üç kapı. Ben hep bir kapıdan kaçtım. Şimdi üç kapı var.'],
      [N, 'Kuzguncuk’ta iki odalı bir evi konuşmuştunuz. Ev arkadaşı. Fırın onun, kahve senin. O ev hâlâ boş; Sabahattin Hoca “Bekliyorum” diye mesaj atmış.', 'ev_baran'],
      [N, 'İskelede ona “Kal” demiştin. O yanlış vapurdan inmişti. Şimdi aynı soruyu daha büyük bir masada soruyor.', 'izmir_kal_de'],
      [N, 'İskelede ona “Git” demiştin. Baran bunu hatırlıyor: “Sen git demiştin. Hâlâ öyle mi düşünüyorsun?”', 'izmir_git_de'],
      [N, 'Mumun söndüğü gece öpmüştün onu. Baran o geceden beri her sabah zile basıyor. Uzun değil, kısa değil. Emin.', 'opucuk'],
      [N, 'Annenin takvimi Baran’ın omzunun arkasında. Bugünün kutusu boş. Yarının kutusu boş. Takvim bir yıl önce bitti; annen bu günleri yazmadı. Bu günleri sen yazacaksın.'],
      [N, 'Baran cebinden babasının verdiği fotoğrafı çıkarıp masaya koyuyor. Baretli çocuk. Arkasını çeviriyor. Arkada bir yazı, annesinin el yazısı: “Oğlum, bir gün kendi binanı yap.”'],
      [N, 'Baran fotoğrafın arkasını okurken sesi çatlıyor. “Kendi binanı yap. Annem bunu hiç söylemedi bana. Arkaya yazmış. Babam on yıl saklamış.”'],
      [N, 'Vasiyeti biliyor artık. Teyze lobide okumuştu. Baran “Babamın teklifi bir kopyaymış” diyor. “Teyzem bir yıl önce yazmış. Babam hep geç kalıyor. Annemin cenazesine de geç kalmıştı.”', 'vasiyet_soyle'],
      [N, 'Mutfağın penceresinden karşı şantiyenin vinci görünüyor. Horoz. Işığı yanıp sönüyor. Bir hafta sonra bu binanın da yanında bir horoz olacak.'],
      [N, 'Masada annenin okuma gözlüğü hâlâ duruyor. Koliye girmemiş. Baran gözlüğe bakıyor ama dokunmuyor. Bazı eşyaların sahibinin iznini beklemek lazım.'],
      [N, 'Baran çayını bitiriyor. Bardağı iki eliyle tutuyor. Annenin tutuşu. Ablanın tutuşu. Bu mutfakta herkes çayı aynı tutuyor.']],
      ipucu: 'Baran üç kapının önünde. Ne söylediğin, sezonun sonunda onun hangi şehirde, hangi binada, kimin yanında olacağını belirler.',
      choices: [
        { t: '“Bekle. Bina bitene kadar değil; pazartesiye kadar değil. Ben hazır olana kadar.”', to: 'h9', set: 'baran_izmir_bekle', guven: { baran: 1 }, toast: 'Baran güldü. “Ben sıra beklemeyi bilirim. Söylemiştim.”' },
        { t: '“Git İzmir’e. Sana bu kadar iyi bir şey gelmişken. Ben buradayım.”', to: 'h9', set: 'baran_izmir_git', toast: 'Baran bir süre sustu. “Dönüş bileti alırım” dedi.' },
        { t: '“Bu binayı birlikte yapalım. Sen mühendis, ben… altyazı. Ben her şeyin altını yazarım.”', to: 'h9', set: 'baran_birlikte', guven: { baran: 1 }, toast: 'Baran masanın üstünden elini uzattı. “Altyazılı bir bina. Olur.”' }] },

    h9: { set: 'apartman', mood: 'safak', son: true, on: [], lines: [
      [N, '“Ben sıra beklemeyi bilirim” diyor Baran. “Söylemiştim.” Kalkıyor, bardağı lavaboya bırakıyor, yıkıyor. Annenin lavabosunda bir adam bardak yıkıyor.', 'baran_izmir_bekle'],
      [N, 'Baran bir süre susuyor. “Dönüş bileti alırım” diyor. “Açık. Ne zaman istersen.” Kapıda dönüp gülümsüyor; gülümsemesinde bir gidiş, bir dönüş.', 'baran_izmir_git'],
      [N, 'Baran elini masanın üstünden uzatıyor. “Altyazılı bir bina” diyor. “Her katın altında bir cümle. Olur.” Elini tutuyorsun. Annenin masasında, gece yarısı.', 'baran_birlikte'],
      [N, 'Günler geçiyor. Hızlı. İpek metni yazıyor. Herkes okuyor. Teyze gözlüğüyle, Doğan Bey kâğıdı uzaklaştırarak, Gülşen boya numaraları gibi kodlayarak.'],
      [N, 'Kolilere başlanıyor. Bütün bina koli. Bakkal Şükrü bütün kolilerini dağıtmış. “Bir bina gidiyor” diyor. “Benim de bir müşterim gidiyor.”'],
      [N, 'Takvim ilerliyor. Tebligatın altmış günü eriyor. Elli. Kırk. Otuz. Bir sabah kapıda yeni bir kâğıt: “Elektrik, su ve doğalgaz 48 saat sonra kesilecektir.”'],
      [N, 'Elli dokuzuncu gün. Akşam. Bina koli kokuyor. Merdivenlerde boş saksılar, sökülmüş avizeler, bağlanmış halılar. Teyzenin taburesi hâlâ sahanlıkta; toplanmamış tek eşya.'],
      [N, 'Gece on bir. Telefon titriyor. Baran’dan. Bir fotoğraf: bir bilet. İstanbul–İzmir. Pazartesi sabah. Altında bir ikinci fotoğraf: İzmir–İstanbul. Tarih boş.'],
      [N, 'Altında bir mesaj: “Yarın son gece. Bina için. Sonra bileti yırtarım ya da yırtmam. Senin elinde değil. Benim elimde. Ama senin yüzüne bakarak karar vereceğim.”'],
      [N, 'Bina boşaldıkça sesler büyüyor. Merdivende bir öksürük üç kat yankılanıyor. Halısız odalarda adım sesleri. Boş bir bina, dolu bir binadan daha gürültülü.'],
      [N, 'Gülşen kuaförden son müşterisini yapıp dükkânın kepengini indiriyor. Camına bir not: “Yeni binada görüşmek üzere. Saçlarınız bu arada çıksın.”'],
      [N, 'Bir sabah teyze sahanlıkta seni durduruyor. “Notere gittik mi?” diye soruyor. “Gittik teyze” diyorsun. “Ha, iyi” diyor. “Unutuyorum bazen. Ama o kâğıdı unutmadım.”', 'vasiyet_sahit'],
      [N, 'Ablanın tablosu buzdolabından indirilip koliye konuyor. Peçete. Gelir, gider, ben. “Ben” sütunu artık dolu: latte, perde, Sezin Hanım, kardeşim.', 'abla_tablo'],
      [N, 'Doğan Bey Antalya’ya dönmüyor. Necati Bey’in kanepesinde kalıyor. Her sabah ikisi tavla oynuyor; Doğan Bey büyük harflerle zar atıyor.'],
      [N, 'Annenin takvimini duvardan indiriyorsun. Bir çivi, bir delik, bir açık renk dikdörtgen. Ofisteki boş çerçeveler gibi. Her duvar bir şey hatırlar.'],
      [N, 'Haldun taksisinin bagajına teyzenin dikiş makinesini yüklüyor. “Dikkat, dikkat!” diyor teyze. “O makine benden yaşlı!” Haldun “Senden yaşlı bir şey yok teyze” diyor. Teyze ona tabureyle vuruyor. Hafifçe.'],
      [N, 'Sabahattin Hoca’dan bir mesaj daha: “Kuzguncuk’taki ev hâlâ boş. İncir ağacı meyve verdi. Kedi olabilir.” Mesajın sonunda bir incir fotoğrafı.'],
      [N, 'Ve bir mesaj daha, ana gruptan. Necati Bey. Büyük harflerle değil, küçük harflerle: “Arkadaşlar. Yarın son gece. Bahçede yemek. Herkes bir şey getirsin. Hayriye Abla dolma yapıyor. Ben de kırk yıldır saklanan bir şişeyi açacağım.”']],
      gelecek: 'Yarın Nilüfer Apartmanı’nın son gecesi. Elektrik kesilmeden önce bütün bina bahçede bir sofra kuracak. Ve sabah, bir kamyon ve bir müteahhit kapıya gelecek.' }
  }
};
