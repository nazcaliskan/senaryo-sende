import { N } from '../_ortak.js';

// Sessize Al · Bölüm 4: "Olağanüstü Toplantı"
// Pazar sabahı Kemal Bey apartman grubuna, karısına yazdığı mesajı atar: babanın fırınına unu yarı fiyatına verdiğini,
// bunu baştan beri bildiğini. Akşam sekizde giriş katında olağanüstü apartman toplantısı: balkon suyu, gece gürültüsü,
// yönetici seçimi. Merdiven boşluğunda Ege: Berlin'e dönüş bileti yok. Pazartesi on birde Kuzguncuk'ta müteahhit,
// Turgut Dayı'nın kefaleti, anneannenin okuyamadığı sözleşme. Bahçede Alaz ve kova. Bölüm Sevim Hanım'ın iki aile
// grubuna attığı haberle biter: Ege istifa etmiş.
//
// EV SAHNESİ NOTU: Karacaların salonu ve mutfağı 'ev' mekânıyla; yatak odaları 'oda'. Terzinin dairesi ve apartmanın giriş katı/kapı önü 'apartman'.
// Mekânlar: ev, apartman (giriş katı, kapı önü), kuzguncuk, kuzguncuk_oda.
// YENİ KARAKTERLER (index.js cast): kemal (Kemal Bey), defne.
//   Anlatıcı ağzından: Nebahat Hanım (ikinci kat, emekli öğretmen, tutanak tutar), kapıcı Hasan Efendi ve kedisi Paşa,
//   beşinci katın yeni evli çifti, müteahhit Bülent Bey.
// Önceki bölümlerden okunan bayraklar: kemal_oyala, firina_sakla, defne_tanis, arda_ifsa, arda_kurtar, pzt_anneanne, pzt_dayi,
//   pzt_selin, cevap_ev, cevap_alaz, son_vapur, ege_korktum, ege_sen_gittin, kalip_anne, babaya_haber, anne_yanina,
//   cemil_korkut, satma, hile_ortak, firin, koz_arda.
// Bu bölümün bayrakları:
//   kemal_babaya / kemal_kapi / kemal_defne      Kemal Bey'in yanlış mesajı
//   su_altlik / su_baba / su_defne               gündem bir: balkon suyu
//   gurultu_ben / gurultu_tesisat / gurultu_arda gündem üç: gece gürültüsü (gurultu_arda: karanlık son yolunun kozu)
//   oy_baba / oy_kemal / oy_defne                gündem dört: yönetici seçimi
//   ege_kal / ege_neden / ege_onur               merdivende Ege'nin sırrı
//   tdayi_borc / tdayi_sor / tdayi_birak         Turgut Dayı'nın kefaleti
//   oku_dogru / oku_atla / sen_oku               anneannenin okuyamadığı sözleşme (sen_oku: 8. bölüm okur)
//   okuma_sir / okuma_anne / okuma_ders          anneannenin okuma kursu sırrı (8 ve 10. bölüm okur)
//   alaz_firin_davet / alaz_madde / alaz_uzak    bahçede Alaz
//   veda_karaoke / veda_sakin / veda_surpriz     Selin'in bekârlığa vedası (5. bölüm okur)

export const cast = {};

export const bolum4 = {
  start: 'd0',
  nodes: {
    d0: { set: 'ev', bolum: 'Bölüm 4 · Olağanüstü Toplantı', on: ['baba', 'anne', 'arda'], lines: [
      [N, 'Pazar sabahı, dokuzu yirmi geçe, apartman grubuna üst kattan bir mesaj düşüyor: Kemal Bey yazmış. Kemal Bey yazmayı sevmez ve yazdığında bütün apartman, bir askerî tören başlıyormuş gibi susar.'],
      [N, 'Mesaj aynen şöyle: “Hanım, Rıza Usta’ya söyle, Karaca’nın oğlunun unu yine yarı fiyatına. Ama Nihat duymasın. Gururludur. Babası da öyleydi. Zafer Abi bana ilk unumu veresiye vermişti, kırk yıl önce. Borç borçtur.”'],
      [N, 'İki dakika sonra aynı kişiden: “Yanlış gruba.” Bir dakika sonra: “Bu mesaj silindi.” Ama yine yalnızca Kemal Bey’in telefonundan. Bu ülkede tek bir baba bile mesaj silmeyi bilmiyor; muhtemelen bir dayanışma eylemi.'],
      [N, 'Apartman grubu bir dakika susuyor. Sonra ikinci kattan Nebahat Hanım: “Kemal Bey, imla hatası yok, tebrik ederim.” Kapıcı Hasan Efendi bir kedi resmi atıyor, beşinci kattaki yeni evliler iki gülen yüzle bir ekmek. Bu ay bu şehirde herkes birbirine ekmek resmi atıyor, sanki yeni bir dil.'],
      [N, 'Baban kahvaltı masasının başında, gözlüğü burnunun ucunda, mesajı bir kez, sonra üç kez okuyor. Sonra gözlüğünü masaya bırakıp uzun uzun pencereye bakıyor; pencereden üst katın balkonunun altı ve saksılardan damlayan su görünüyor.'],
      [N, 'Annen çayı dolduruyor ve babanın bardağını bu sefer bir karış uzağa değil, tam tabağının üstüne koyuyor. Bir hafta önce fırının camında başlayan şey, bu sabah bir çay tabağında sessizce bitiyor.', 'anne_yanina'],
      [N, 'Annen çayı doldururken parmağıyla babanın kaşına dokunuyor. Bu sabah orada un yok, ama annen yine de siliyor; bir hafta önce sokağın ortasında başlayan küçük, tatlı bir alışkanlık.', 'babaya_haber'],
      [N, 'Geçen hafta Kemal Bey’i fırının önünde oyalamıştın ve “Sahibini tanımıyorum, unu benden alıyor, ekmeği iyi” demişti. Yalan söylemiş, ya da yarı yalan. Bir adamın yarı yalanı, yarı fiyatına un gibidir: işe yarar ama kimse faturasını görmez.', 'kemal_oyala'],
      [N, 'Geçen hafta Defne fırında Arda’yla birlikte hamur yoğurmuş, baban da hamuruna un serpmişti. Meğer o un, Defne’nin babasının yarı fiyatına verdiği unmuş. Bu apartmanda herkes herkesin ununu yoğuruyor ve kimsenin haberi yok.', 'firina_sakla'],
      [N, 'Geçen hafta sokakta Kemal Bey seni Defne’yle tanışırken görmüş ve “Karacalar” demişti, bir hüküm gibi. Şimdi aynı adamın mesajında “Karaca’nın oğlu” var; aynı soyadı, bambaşka bir tonla.', 'defne_tanis'],
      [N, 'Arda odasından çıkıp salonun kapısında duruyor, telefonunda aynı mesaj açık. Bir babana, bir tavana bakıyor. Tavanın öbür yanında Defne, Defne’nin öbür yanında da bu mesajı yazan adam var. Arda’nın kafasındaki apartman planı şu an çok karışık.'],
      ['baba', 'Kırk yıl. Kırk yıl önce babam bu adama veresiye un vermiş. Ben bunu bilmiyordum. On iki yıldır bu adamla bir park yeri yüzünden konuşmuyorum. On iki yıldır bu adam benim babamın borcunu ödüyor.'],
      [N, 'Baban gözlüğünü takıyor, sonra çıkarıyor, sonra kalkıp balkona gidiyor ve üst katın saksılarından damlayan suyun tam altında duruyor. Su kafasına damlıyor ve baban kıpırdamıyor; on iki yılın kefaretini bir sardunyadan alıyor gibi.'],
      ['anne', 'Nihat, ıslanıyorsun. Bu akşam toplantı var. Sen o adamla yönetici seçimine gireceksin. Islak kafayla mı gireceksin?'],
      [N, 'Baban cevap vermiyor, su damlamaya devam ediyor. Arda kapıda, sen masada, annen mutfak kapısında. Bu evde bir sırrın kimin eline geçeceğine bir kez daha sen karar veriyorsun; bu iş artık neredeyse mesleğin oldu. Ne yapacaksın?']],
      ipucu: 'İki baba aynı sırrın iki ucunu tutuyor. Hangi ucu çekersen, akşamki toplantıda iki adamın birbirine nasıl bakacağı değişir.',
      choices: [
        { t: 'Balkona çık, babanın yanında dur: “Baba, ona teşekkür etmen lazım.”', to: 'd1', set: 'kemal_babaya', toast: 'Baban ıslak bıyığını sıvazladı.' },
        { t: 'Üst kata çık, Kemal Bey’in kapısını çal', to: 'd1', set: 'kemal_kapi', toast: 'Kapıyı Defne açtı.' },
        { t: 'Defne’ye yaz: “Babana söyle, mesajı biz de gördük. Teşekkürler.”', to: 'd1', set: 'kemal_defne', guven: { selin: +1 }, toast: 'Arda telefonunu göğsüne bastırdı.' }] },

    d1: { set: 'apartman', on: ['baba', 'kemal', 'defne'], lines: [
      [N, 'Balkona çıkıyorsun; üst kattan damlayan su ikinizin arasına düşüyor. “Baba, ona teşekkür etmen lazım” diyorsun. Baban yukarı, demirlerin arasından görünen sardunya saksısının dibine bakıyor. “Biliyorum” diyor. “Ama nasıl? On iki yıl oldu. Bir insana on iki yıl sonra nasıl teşekkür edilir?”', 'kemal_babaya'],
      [N, 'Üst kata çıkıyorsun. Sahanlıkta bir çift ayakkabı, bir şemsiye ve bir harfi silinmiş bir “Hoş geldiniz” paspası var. Kapıyı pijamalı, saçı dağınık, elinde plakla Defne açıyor ve seni görünce gülüyor: “Babam saklandı. Mutfakta. Mesajdan sonra iki kere çay demledi.”', 'kemal_kapi'],
      [N, 'Mutfaktan bir ses geliyor: “Kim o?” Defne “Karacalar” diyor ve mutfakta bir şey düşüyor; bir kaşık, ya da bir kalp. Kemal Bey çıkmıyor. Defne omuz silkiyor: “Akşam toplantıda görüşürsünüz. Babam sizin oy vereceğinizi umuyor. Bunu ben söylemedim.”', 'kemal_kapi'],
      [N, 'Defne’ye yazıyorsun; üç nokta beliriyor, kayboluyor, yine beliriyor. Sonra cevap: “Babam mesajı silmeye çalışırken telefonu çorbaya düşürdü. Şu an pirinç dolu bir kâsenin içinde. Ama teşekkürü ilettim. Ağzını açtı, kapattı. Bu evet demek.”', 'kemal_defne'],
      [N, 'Akşam sekiz, apartmanın giriş katı. Kapıcı Hasan Efendi’nin dairesinin önündeki küçük boşluğa on iki plastik sandalye dizilmiş: dördü kırmızı, sekizi beyaz. Kırmızılar, tecrübeyle sabit, önce dolacak.'],
      [N, 'Duvardaki ilan panosunda eski bir aidat listesi, bir tesisatçının kartı ve bir kayıp kedi ilanı var. Kayıp kedi Hasan Efendi’nin Paşa’sı; Paşa şu an Hasan Efendi’nin kucağında oturuyor. İlan üç yıldır asılı ve kimse indirmeyi düşünmemiş.'],
      [N, 'Ön sırada ikinci kattaki emekli öğretmen Nebahat Hanım oturuyor, dizinde bir defter. Tutanak tutacak; kimse istemedi, her toplantıda tutar. Kalemini açarken herkese bir kez bakıyor, sınıf mevcudunu sayar gibi.'],
      [N, 'Beşinci kattaki yeni evli çift en arkada, el ele, her şeye gülüyor: Paşa’ya, panoya, Nebahat Hanım’ın kalemine. Yeni evlilerin gülmesi, bir apartman toplantısının en tehlikeli sesidir.'],
      [N, 'Baban kırmızı sandalyelerden birinde, takım elbiseyle; pazar günü kravat, ucunda hâlâ hafif bir un lekesi. Annen yanında, çantası dizinde, içinde tabii ki cam bezi. Arda en arkada duvara yaslanmış, kulaklığı boynunda, gözü merdivende.'],
      [N, 'Merdivenden Kemal Bey iniyor: takım elbise, kravat, şapka. Şapkayı çıkarıp göğsüne koyuyor ve babanın karşısındaki kırmızı sandalyeye oturuyor. Arkasından karısı, en son da Defne geliyor; Defne bir beyaz sandalyeyi çekip tam Arda’nın karşısına koyuyor.'],
      [N, 'İki adam birbirine bakmıyor. Aralarında bir sandalye mesafesi var ve o sandalyede Paşa oturuyor. Hasan Efendi kediyi kaldırmıyor: “Paşa da sakin. Onun da hakkı var.” Barış görüşmelerinde tarafsız bölge olarak bir kedi, fena fikir değil.'],
      [N, 'Nebahat Hanım toplantıyı yoklamayla açıyor; her dairenin adını okuyor, her daire “burada” diyor. Sıra üçüncü kata gelince “Karaca” diyor ve baban, annen, sen ve Arda aynı anda, dört ayrı tonda “Burada” diyorsunuz. Yeni evliler gülmekten kırılıyor.'],
      [N, 'Sıra dördüncü kata geliyor: “Kaya.” Kemal Bey, karısı ve Defne “Burada” diyor. Defne’nin sesi Arda’nınkiyle aynı tonda çıkıyor ve Nebahat Hanım kalemini bir an kaldırıp ikisine bakıyor. Öğretmenler her şeyi duyar. Sonra kalemini indiriyor.'],
      ['kemal', 'Sayın komşular. Gündem bir: balkon suyu. Benim saksılarımın suyunun aşağı kata damladığı söyleniyor. On iki yıldır söyleniyor. Ben de on iki yıldır sulamaya devam ediyorum. Çünkü saksı sulanır. Bu bir doğa kanunudur.'],
      ['baba', 'Gömleklerim de yıkanır. Bu da bir doğa kanunu. On iki yıldır gömleklerim iki kez yıkanıyor. Bir kez makinede, bir kez sardunyanızla.'],
      [N, 'Yeni evliler gülüyor, Nebahat Hanım tutanağa bir şey yazıyor, Paşa esniyor. İki adam yine birbirine bakmıyor, ama bu sabahki mesaj ikisinin de yüzünde yazılı; ikisi de teşekkür etmenin bir yolunu arıyor ve ikisi de bulamıyor.'],
      [N, 'Nebahat Hanım kalemini kaldırıp “Bir öneri var mı?” diye soruyor ve sınıfın en arka sırasına bakar gibi sana bakıyor. Ne diyeceksin?']],
      ipucu: 'Bazen bir kavganın çözümü bir saksı altlığı kadar küçüktür. Ama kimin tarafından önerildiği, iki adamın gururunu nasıl kurtaracağını belirler.',
      choices: [
        { t: '“Saksı altlığı. İkisini ben alırım. Fırından ekmek karşılığı.”', to: 'd2', set: 'su_altlik', toast: 'Nebahat Hanım tutanağa “altlık” yazdı. Altını çizdi.' },
        { t: '“Babam haklı. On iki yıl yeter.”', to: 'd2', set: 'su_baba', toast: 'Baban dikleşti. Kemal Bey şapkasını sıktı.' },
        { t: '“Defne’nin bir önerisi vardı galiba?”', to: 'd2', set: 'su_defne', toast: 'Defne sana bir an şaşkın baktı. Sonra ayağa kalktı.' }] },

    d2: { set: 'apartman', on: ['kemal', 'baba', 'defne', 'arda'], lines: [
      [N, '“Saksı altlığı” diyorsun. “İkisini ben alırım. Fırından ekmek karşılığı.” Bir sessizlik, sonra Kemal Bey öksürüyor: “Fırın? Hangi fırın?” Baban da öksürüyor: “Karaca Fırını.” Birbirlerine bakmıyorlar, ama Kemal Bey’in bıyığı kıpırdıyor. Nebahat Hanım “altlık” yazıp altını çiziyor.', 'su_altlik'],
      [N, '“Babam haklı” diyorsun. “On iki yıl yeter.” Baban dikleşiyor, Kemal Bey şapkasını sıkıyor, yeni evliler gülmeyi kesiyor. Nebahat Hanım tutanağa “Gerginlik” yazıyor ve kalem kâğıdı deliyor.', 'su_baba'],
      [N, 'Defne ayağa kalkıyor: “Damlama sulama. Hortum ve damla. Saksı başına günde yarım litre. Aşağı tek damla düşmez. Ben hesapladım. Hukuk okuyorum ama matematiğim iyi.” Kemal Bey kızına ilk kez görüyormuş gibi bakıyor, baban da. Arda ise duvarın içine eriyip kaybolmak istiyor.', 'su_defne'],
      [N, 'Gündem iki, otopark, beş dakika sürüyor, çünkü Hasan Efendi bir itirafta bulunuyor: o park yerine on iki yıldır ne baban ne Kemal Bey park ediyor. Hasan Efendi’nin damadı park ediyor. Herkes birbirine bakıyor; damadı tanıyan tek bir kişi yok.'],
      [N, 'Baban Kemal Bey’e, Kemal Bey babana dönüyor. On iki yıl önce o park yeri için bağırdıkları geceyi ikisi de, bütün apartman da hatırlıyor. Kemal Bey burnundan kısa bir kahkaha atıyor, baban da; aynı anda gülüp aynı anda utanarak susuyorlar.'],
      [N, 'Nebahat Hanım tutanağa yazıyor: “Otopark meselesi on iki yıllık bir yanlış anlaşılmadır.” Altına bir satır ekleyip sesli okuyor: “Damat uyarılacaktır.” Hasan Efendi başını önüne eğiyor, Paşa ise ikinci kez esniyor.'],
      ['kemal', 'Gündem üç. Gece gürültüleri. Apartmanımızın üçüncü katından, gece yarısı ve sabaha karşı, kalorifer borusuna vurma sesleri geliyor. Üç kez. Bazen iki kez. Ayrıca sabah dörtte bir kapı kapanıyor. Her sabah. Dörtte.'],
      [N, 'Herkes üçüncü kata, yani size bakıyor. Baban öksürüyor, çünkü sabah dörtteki kapı onun kapısı. Annen babanın kravatına bakıyor. Arda duvarda donup kalıyor, borunun öbür ucu tam karşısında oturuyor; Defne başını eğiyor ve saçları yüzüne perde oluyor.'],
      [N, 'Kalorifer borusunun kodunu biliyorsun: üç kez balkon, iki kez babam evde. Arda sana bayramdan önce kendisi anlatmıştı. Şimdi o kod, bir apartman toplantısının resmî gündem maddesi.', 'arda_ifsa'],
      [N, 'Bayramda Arda’nın mesajını “ben yazdım” diye üstlenmiştin. Şimdi bir kez daha üstlenebilirsin; bir yalanın ikinci kullanımı birinciden her zaman daha ucuzdur.', 'arda_kurtar'],
      [N, 'Kardeşinin sırrı ilk günden beri cebinde ve Arda bunu biliyor, sana borçlu olduğunu da. Duvardaki gözleri şimdi sana tek bir şey söylüyor: lütfen bunu burada harcama.', 'koz_arda'],
      [N, 'Nebahat Hanım kalemi havada bekliyor, Kemal Bey bekliyor, baban bekliyor. Kimse borunun kim tarafından çalındığını sormuyor, ama herkes birinin cevap vereceğini biliyor. Paşa Hasan Efendi’nin kucağından inip Arda’nın ayaklarının dibine yatıyor; kediler her zaman suçluyu bulur. Ne yapacaksın?']],
      ipucu: 'Bir borunun sesi bir aşk mektubudur, ama bir apartman toplantısında yalnızca gürültüdür. Kimin adına cevap vereceğin, kardeşinin bu apartmanda nasıl yaşayacağını değiştirir.',
      choices: [
        { t: '“Boruya vuran benim. Uykum kaçınca. Üç kez. Alışkanlık.”', to: 'd3', set: 'gurultu_ben', toast: 'Arda duvardan bir santim ayrıldı.' },
        { t: '“O tesisat sesi. Kalorifer genleşiyor. Üç kez, çünkü üç kat.”', to: 'd3', set: 'gurultu_tesisat', toast: 'Hasan Efendi başını salladı. “Doğru, genleşir.”' },
        { t: 'Arda’ya dön: “Söyle artık.”', to: 'd3', set: 'gurultu_arda', toast: 'Arda’nın yüzü bembeyaz oldu.' }] },

    d3: { set: 'apartman', on: ['arda', 'defne', 'kemal', 'baba'], lines: [
      [N, '“Boruya vuran benim” diyorsun. “Uykum kaçınca. Üç kez. Alışkanlık.” Nebahat Hanım “Uykusuzluk” yazıyor. Kemal Bey sana uzun uzun bakıyor: “Üç kez. Benim kızımın uykusu da kaçıyor. Üç kez.” Defne öksürüyor, Arda duvardan bir santim ayrılıyor.', 'gurultu_ben'],
      [N, '“Kalorifer genleşiyor” diyorsun. “Üç kez, çünkü üç kat.” Hasan Efendi başını sallıyor: “Doğru, genleşir, yaz kış.” Nebahat Hanım “Teknik arıza” yazıyor, yeni evliler gülüyor. Kemal Bey hiç gülmüyor; Kemal Bey yıllarca tesisatçılık yapmış. Bunu bilmiyordun ve keşke bilseydin.', 'gurultu_tesisat'],
      [N, 'Arda’ya dönüp “Söyle artık” diyorsun. Arda’nın yüzü bembeyaz; duvardan ayrılıp bir adım öne çıkıyor. Sonra Defne de ayağa kalkıyor ve ikisi on iki sandalyenin arasında yan yana duruyor. “Boruya biz vuruyoruz” diyor Arda. “Altı aydır. Üç kez balkon demek.”', 'gurultu_arda'],
      [N, 'Kemal Bey ayağa kalkıyor ve şapkası elinden düşüyor; baban da kalkıyor. İki adam, aralarında Paşa, karşı karşıya. Nebahat Hanım’ın kalemi havada donmuş. Arda sana dönüyor ve o bakışta bir kardeşin kardeşine yazdığı en uzun mektup var: Bunu neden yaptın?', 'gurultu_arda'],
      [N, 'Sabah dörtteki kapı meselesini kimse açmıyor. Annen babanın kravatını düzeltiyor. Kemal Bey öksürüp “Sabah dört de genleşmedir herhalde” diyor, babana bakmadan. Ama söylüyor; bu, Kemal Bey dilinde neredeyse bir sarılma.'],
      [N, 'Gündem dört, yönetici seçimi. Nebahat Hanım iki kâğıda iki isim yazmış, Kemal Kaya ve Nihat Karaca, ve kâğıtları bir kavanoza koyuyor. Kavanoz bir turşu kavanozu ve hâlâ hafifçe sirke kokuyor; demokrasi bazen turşu kokar.'],
      [N, 'Oylama açık, el kaldırarak yapılacak. Önce “Kemal Kaya diyenler”: Kemal Bey’in karısı, Hasan Efendi ve Hasan Efendi tarafından kaldırılan Paşa’nın patisi. Sonra “Nihat Karaca diyenler”: annen, ikinci kattaki bir teyze ve yeni evlilerden biri; öbürü öbür adaya el kaldırmak üzereyken eşine bakıp vazgeçiyor. Üç, üç.'],
      [N, 'Kalan oylar iki evin gençlerinin. Arda kollarını kavuşturup “Ben çekimserim” diyor, Defne de aynı anda “Ben de.” Nebahat Hanım “Gençler çekimser” yazıyor ve sana dönüyor; bütün apartmanın kaderi bir kez daha senin elinde.'],
      [N, 'Paşa Arda’nın ayağının dibinden kalkıp seninkinin dibine geçiyor. Hasan Efendi “Paşa da sizden yana” diyor, “ama Paşa’nın oyu sayılmaz, Paşa kiracı.” Yeni evliler sandalyeden düşecek gibi gülüyor; Nebahat Hanım “Kedi kiracıdır” yazıyor ve altını çiziyor.'],
      [N, 'Baban sana bakıyor; Kemal Bey ise bakmamak için çok uğraşıyor. Sabahki mesaj ikisinin de aklında: yarı fiyatına un, kırk yıl önceki veresiye. Senin elin, oy hakkın ve bir turşu kavanozu. Ne yapacaksın?']],
      ipucu: 'Bir apartmanın yöneticisini seçmek küçük bir iştir. Ama bir oy, bazen iki adamın on iki yıllık kavgasının nasıl biteceğini söyler.',
      choices: [
        { t: 'Babana oy ver', to: 'd4', set: 'oy_baba', toast: 'Baban kravatını düzeltti.' },
        { t: 'Kemal Bey’e oy ver: “Kırk yıllık bir borcu ödeyen adam yönetici olur.”', to: 'd4', set: 'oy_kemal', guven: { selin: +1 }, toast: 'Kemal Bey şapkasını yerden aldı. Yavaşça.' },
        { t: '“Defne’yi aday gösteriyorum. Damlama sulamayı o hesapladı.”', to: 'd4', set: 'oy_defne', toast: 'Nebahat Hanım üçüncü bir kâğıt kesti.' }] },

    d4: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Babana oy veriyorsun: dört üç, baban yönetici. Baban kravatını düzeltip ayağa kalkıyor ve ne diyeceğini bilemiyor. Kemal Bey de kalkıp elini uzatıyor: “Tebrik ederim.” Baban eli sıkıp yalnızca “Un” diyor. Kemal Bey başını sallıyor; iki kelimeyle anlaşan iki adam.', 'oy_baba'],
      [N, 'Kemal Bey’e oy veriyorsun: “Kırk yıllık bir borcu ödeyen adam yönetici olur.” Kemal Bey yerden şapkasını yavaşça alıp babana dönüyor. Baban bir an sana kırgın bakıyor, sonra Kemal Bey’e elini uzatıyor: “Borcu kapattık. Yarın sabah dörtte bir çay içelim. Fırında.”', 'oy_kemal'],
      [N, '“Defne’yi aday gösteriyorum” diyorsun ve Nebahat Hanım üçüncü bir kâğıt kesiyor. Oylama yenileniyor; Defne yedi oy alıyor, iki baba da birbirine bakmadan onun için el kaldırıyor. Apartmanın en genç yöneticisi seçiliyor. Arda alkışlıyor, alkışladığını fark edip duruyor, sonra yine alkışlıyor.', 'oy_defne'],
      [N, 'Toplantı bitiyor, sandalyeler toplanıyor, Nebahat Hanım tutanağı okuyor ve kimse dinlemiyor. Hava almak için apartmanın kapısını açıyorsun. Kapının önündeki basamakta, sokak lambası arkasında, biri oturuyor; gölgesi basamaklara uzanmış.'],
      [N, 'Ege bu. Boynunda kulaklık yok, elinde bir zarf var. Bir saattir burada oturup içeriden gelen sesleri dinlemiş. “Sizin apartman toplantınız, yedi yılda gittiğim bütün konserlerden iyiydi” diyor. “Hele kedi.”'],
      [N, 'Paşa o sırada kapı aralığından süzülüp Ege’nin dizine çıkıyor. Ege kediyi sevmeye başlıyor, bir an durup “Abim burada olsa aksırırdı” diyor ve sevmeye devam ediyor.'],
      [N, 'Kulaklığı ona uzatıyorsun; bir haftadır sendeydi, şarjı bitmiş, kablosu boynunda iz bırakmış. Ege kulaklığı boynuna takmıyor, kucağına koyuyor. “İçindeki kaydı dinledin mi?” Başını iki yana sallıyorsun. Ege rahatladı mı, hayal kırıklığına mı uğradı, anlayamıyorsun.', 'son_vapur'],
      [N, 'Basamakta yanına oturuyorsun; taş soğuk, sokak boş. Karşı apartmanda biri bulaşık yıkıyor, tabakların şıngırtısı buraya kadar geliyor. Ege zarfı iki elinin arasında döndürüp duruyor.'],
      ['ege', 'Bu bir istifa mektubunun kopyası. Berlin’deki stüdyoya. Üç hafta önce verdim. Evimi kapattım. Eşyalarımı bir arkadaşın bodrumuna koydum. Dönüş biletim yok. Kimse bilmiyor. Annem bilmiyor. Onur bilmiyor.'],
      [N, 'Zarfın üstünde Ege’nin el yazısıyla Almanca bir adres var. Lisede bütün ödevlerinin kenarına aynı yazıyla şarkı sözleri yazardı. Zarfın köşesinde de küçük bir kaset çizimi var; bazı alışkanlıklar yedi yılda bile ölmüyor.'],
      [N, 'İskelede ona korktuğunu söylemiştin, o da korktuğunu söylemişti. O gece iki korkak bir iskelede oturmuştu; şimdi iki korkak bir apartman basamağında oturuyor. Korkaklar kulübü toplantısı, ikinci oturum.', 'ege_korktum'],
      [N, 'İskelede Ege mektubu elden verdiğini söylemişti, sen de kime verdiğini sormamıştın. Şimdi zarfı görünce aklına o mektup geliyor. Ege de aynı şeyi düşünüyor olmalı; zarfı iki parmağıyla, bir şeyi bir daha kaybetmekten korkar gibi tutuyor.', 'ege_sen_gittin'],
      ['ege', 'Neden döndüğümü sorma. Bilmiyorum. Bir sabah uyandım ve yedi yıldır bir şeyi bekliyormuşum gibi hissettim. Ne beklediğimi bilmeden. Sonra Onur aradı, düğün var dedi. Ben de... geldim.'],
      [N, 'Ege elini basamağa, senin elinin yanına koyuyor. Aradaki bir parmak mesafe, bayram fotoğrafındaki boşluğun aynısı. İkiniz de o boşluğa bakıyorsunuz ve kimse kapatmıyor.'],
      [N, 'İçeriden Nebahat Hanım’ın tutanağı okuyan sesi geliyor: “Madde üç. Gece gürültüleri. Karar...” Sonrası duyulmuyor, biri kapıyı kapatıyor. Ege gülüyor: “Bir apartman bir şarkıdır. Herkes kendi borusuna vurur.”'],
      [N, 'Ege sana bakıyor. Sokak lambası yüzünün yarısını aydınlatıyor, öbür yarısı gölgede kalıyor; hangi yarısının doğruyu söylediğini kestiremiyorsun. Ne diyeceksin?']],
      ipucu: 'Biri sana kimseye söylemediği bir şeyi söyledi. Ona ne cevap verirsen, bu sırrın kimde kalacağını ve Ege’nin nerede kalacağını belirler.',
      choices: [
        { t: '“Kal o zaman.”', to: 'd5', set: 'ege_kal', guven: { ege: +1 }, toast: 'Ege zarfı cebine koydu. Gülümsedi.' },
        { t: '“Neden bana söylüyorsun, Ege? Annene söyle.”', to: 'd5', set: 'ege_neden', toast: 'Ege bir süre sustu.' },
        { t: '“Onur’a söyle. Abin. Düğünden önce.”', to: 'd5', set: 'ege_onur', guven: { selin: +1 }, toast: 'Ege başını salladı. “Haklısın.”' }] },

    d5: { set: 'kuzguncuk', on: ['anneanne', 'turgut', 'selin', 'arda'], lines: [
      [N, '“Kal o zaman” diyorsun. Ege zarfı cebine koyup gülümsüyor ve hiçbir şey söylemiyor. Kalkarken elini bir saniyeliğine omzuna koyup çekiyor. Sokağın sonunda dönüp el sallıyor; gülümsemesi hâlâ orada, bir cümlenin sonu gibi havada.', 'ege_kal'],
      [N, '“Neden bana söylüyorsun?” Ege bir süre susuyor. “Çünkü” diyor, “sen hiç kimseye söylemezsin. Sen her şeyi görüldüde bırakırsın.” Bunu acı bir şaka gibi söylüyor, ya da acı bir iltifat gibi. Kalkıp gidiyor.', 'ege_neden'],
      [N, '“Onur’a söyle” diyorsun. “Düğünden önce.” Ege başını sallıyor: “Haklısın. Abim sırları sevmez. Kedi alerjisini bile bana yedi yaşında söyledi. Ben de ona bunu yedi yıl sonra söyleyeceğim.” Gülüyor, ama zarfı cebine koyarken eli titriyor.', 'ege_onur'],
      [N, 'Pazartesi, on bire beş var. Kuzguncuk’ta, anneannenin bahçesindesin. Erik çiçekleri dökülmüş, yerde beyaz bir halı oluşmuş. Masada bayram örtüsü yok; yerine Turgut Dayı’nın serdiği mavi, plastik bir örtü var. Ciddi işler her zaman plastik örtüde yapılır.'],
      [N, 'Pazar gecesi anneannede kalmıştın. Sabah altıda seni uyandırdı ve birlikte börek açtınız. “Alıcıya börek yapılmaz” dedi anneannen, “ama torununa yapılır.” Börek masada duruyor; Turgut Dayı ona dönüp bakmıyor bile.', 'pzt_anneanne'],
      [N, 'Arda yanında, bir okey taşı kadar ifadesiz bir yüzle masanın kenarında oturuyor. Anneannenin ona öğrettiği hileyi bugün kullanacak mı, bilmiyorsun. Bir kez sana göz kırpıyor; bu, Arda için uzun bir konuşma.', 'pzt_anneanne'],
      [N, 'Cumartesi Kadıköy iskelesinde Turgut Dayı’yla çay içtin ve çayı dayın ısmarladı; tarihe geçti. Dayın iki saat konuştu, sonunda da tek bir cümle söyledi: “Benim bir sıkıntım var.” Sıkıntının ne olduğunu ise çayla birlikte yuttu.', 'pzt_dayi'],
      [N, 'Selin yanında, dizüstü açık, pasta grafiği hazır. Dilimler: evin değeri, vergiler, anneannenin göz ameliyatı ve griye boyanmış, etiketsiz bir dilim. Selin o dilime “Turgut Dayı’nın sırrı” diyor; henüz ne olduğunu bilmiyor ama yerini ayırmış bile.', 'pzt_selin'],
      [N, 'Bahçe kapısı açılıyor ve Cemil Bey’in yanında iri yarı, güneş gözlüklü, deri ceketli bir adam giriyor: müteahhit Bülent Bey. Bahçeye adım atar atmaz erik ağacının gövdesine elini koyuyor ve merhaba demeden önce “Bu kesilir” diyor. Kötü adamın kendini bu kadar hızlı tanıtanı az bulunur.'],
      [N, 'Geçen hafta Cemil Bey’e alt katı gezdirmiş; tavandaki lekeyi, sobanın arkasındaki fareyi, takvimdeki dedeyi anlatmıştın. Cemil Bey şimdi bahçe kapısından girerken merdivene bakıyor ve, belli ki hayaletleri hatırlayıp, bir adım geri atıyor.', 'cemil_korkut'],
      [N, 'Anneannen masanın başında, tahta sandalyesinde; saçı yine mavi tarakla toplu, yakasında yine broş. Gözlüğünü takmış, ama gözlüğün arkasındaki gözler hiçbir yere odaklanmıyor. Çay bardağını eliyle yokluyor, sonra kaldırıyor.'],
      [N, 'Bahçe parmaklığına bakıyorsun. Levha yok, mandal ise hâlâ orada, boş. Geçen haftadan beri kimse yenisini asmamış. Turgut Dayı mandala, sonra sana bakıyor; bir şey diyecek oluyor, demiyor.', 'tabela_sok'],
      [N, 'Masanın ucunda ojeli bir kırmızı yedi duruyor; anneannen sabah onu uğur diye koymuş. Turgut Dayı taşı görünce yüzünü buruşturuyor; otuz yıllık hile masada, apaçık, gülümsüyor.', 'hile_ortak'],
      ['turgut', 'Anne, Bülent Bey çok iyi bir teklif getirdi. Burayı yıkıp üç katlı bir bina yapacak. Sana en üst kat. Asansörlü. Bir de bize... bize de bir şeyler. Herkese.'],
      [N, 'Turgut Dayı “bize” derken sesi titriyor. Telefonunu çıkarıp ekranına bakıyor, sonra ters çevirip masaya koyuyor; ekran yine yanıyor ve ışığı kenarlardan sızıyor. Biri dayını sürekli arıyor ve dayın inatla açmıyor.'],
      [N, 'Telefon bu sefer masanın üstünde dönerek titriyor ve ekran sana dönük kalıyor. Arayanın kayıtlı adı: “Avukat. Kefalet.” Turgut Dayı telefonu hızla kapatıyor, ama sen gördün, Selin de gördü. Selin’in kalemi grafiğin gri diliminin üstünde donup kalıyor.'],
      [N, 'Bülent Bey bahçede dolaşıyor; evin duvarını yumruğuyla tıklatıp ahşabın sesini dinliyor, pervazı tırnağıyla kazıyor ve boya pul pul dökülüyor. Kovaya, içindeki yuvaya bakıp gülüyor: “Kuşlar da taşınır.” Kimse gülmüyor; kuşlar dahil.'],
      [N, 'Bülent Bey masaya bir dosya koyuyor ve Turgut Dayı anneanneye bir kalem uzatıyor. Anneannen kalemi almıyor, oğlunun yüzüne bakıyor. Bir oğul annesine bir kalem uzatıyor ve anne kaleme değil, oğluna bakıyor. Ne yapacaksın?']],
      ipucu: 'Bir dayının sırrı bir telefon ekranında yanıp söndü. Onu herkesin önünde açabilir, yalnız sorabilir ya da kendi anlatmasını bekleyebilirsin. Anneannenin kararı buna bağlı olabilir.',
      choices: [
        { t: '“Dayı, kefalet ne? Annene söyle. Herkesin önünde.”', to: 'd6', set: 'tdayi_borc', toast: 'Turgut Dayı kalemi masaya bıraktı.' },
        { t: 'Dayını bahçenin köşesine çek: “Dayı, gel bir dakika.”', to: 'd6', set: 'tdayi_sor', guven: { selin: +1 }, toast: 'Turgut Dayı erik ağacının arkasına yürüdü.' },
        { t: 'Hiçbir şey söyleme. Anneanneye bırak.', to: 'd6', set: 'tdayi_birak', toast: 'Anneannen kalemi aldı. Tuttu. Bıraktı.' }] },

    d6: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, '“Dayı, kefalet ne?” Turgut Dayı kalemi bırakıyor, Bülent Bey güneş gözlüğünü çıkarıyor. Dayın bir süre bahçeye, sonra annesine bakıyor: “Bir arkadaşa kefil oldum, anne. Lokanta açtı, batırdı, kaçtı. Borç bende kaldı. Ev satılmazsa benim evim gidecek.” Bahçe susuyor; kovadaki yuvadan bir kuş çıkıp gidiyor.', 'tdayi_borc'],
      [N, 'Erik ağacının arkasında Turgut Dayı sana her şeyi anlatıyor: bir arkadaş, bir lokanta, bir imza, bir kaçış. Borç dayında; ev satılmazsa kendi evi gidecek. Ağlamıyor ama burnunu çekiyor. “Annem bilmesin” diyor. “Bilirse kendi evini satar, bana verir. Ben bunu istemiyorum. İstiyordum. Ama istemiyorum.”', 'tdayi_sor'],
      [N, 'Hiçbir şey söylemiyorsun. Anneannen kalemi alıp parmaklarında çeviriyor, sonra masaya bırakıyor: “Turgut, sen bu kalemi bana hiç uzatmadın. Kırk dokuz yıldır. Bugün neden uzatıyorsun?” Dayın cevap vermiyor, telefonu yine titriyor. Anneannen göremediği ekrana bakıyor: “O telefonu aç. Seni kim arıyorsa onu aç.”', 'tdayi_birak'],
      [N, 'Bülent Bey dosyayı açıyor; içinde dört sayfalık, küçük harflerle yazılmış bir ön sözleşme var. Anneannenin önüne itiyor: “Okuyun. Acele yok. Bir hafta süre. Okuyun, imzalayın, ya da parmak basın, nasıl isterseniz.”'],
      [N, 'Anneannen kâğıtları önüne çekip gözlüğünü düzeltiyor ve bakıyor, bakıyor, bakıyor. Parmağını satırların üstünde gezdiriyor, ama parmağı satırları takip etmiyor; aralarından kayıyor, yukarı çıkıp aşağı iniyor.'],
      [N, 'Sandıktaki mavi defter, satırlara sığmayan titrek harfler, yarısına kadar aşınmış silgi, Melahat Hanım’ın çekmecesindeki parmak izi ve “Saniye Hanım okumayı sevmez” sözü. Kafanda bir şey yerine oturuyor; sessiz, ama kocaman.'],
      [N, 'Gelinlik kalıbını annene vermiştin. Annen akşam evde kalıbı açıp “Bu parmak izi annemin” demişti. “İmza atmaz. Hiç atmadı. Ben de hiç sormadım.” Sonra susmuştu. Bugün o susmanın ne olduğunu anlıyorsun.', 'kalip_anne'],
      [N, 'Anneannen kâğıtları sana uzatıyor: “Sen oku. Benim gözüm, biliyorsun.” Sesi hafif. Gözleri ne senin yüzünde ne kâğıtta; erik ağacında.'],
      [N, 'Okuyorsun. İlk sayfa normal, ikinci sayfa normal. Üçüncü sayfanın ortasında bir madde var: “Satıcı, binanın yapımı süresince, yaklaşık iki yıl, kendi konutunu kendisi temin eder.” Yani anneanne iki yıl evsiz kalacak; bu küçük harfler aslında çok büyük.'],
      [N, 'Bu maddeyi kimse bilmiyor; Turgut Dayı bile bilmiyor olabilir. Selin tablosuna bakıyor, bunu hesaplamamış. Anneannen bekliyor; senin sesini bekliyor. Ne okuyacaksın?']],
      ipucu: 'Bir kâğıdı okuyan, onu dinleyenin ne öğreneceğini seçer. Doğruyu okumak, bir maddeyi atlamak ya da kâğıdı geri vermek; her biri bir sırra dokunur.',
      choices: [
        { t: 'Olduğu gibi oku. Üçüncü sayfadaki maddeyi de.', to: 'd7', set: 'oku_dogru', guven: { selin: +1 }, toast: 'Bülent Bey güneş gözlüğünü yeniden taktı.' },
        { t: 'O maddeyi atla. Anneannen üzülmesin.', to: 'd7', set: 'oku_atla', toast: 'Selin sana kaşlarını kaldırdı. Gördü.' },
        { t: 'Kâğıdı nazikçe geri ver: “Anneanne, sen oku. Ben yanındayım.”', to: 'd7', set: 'sen_oku', toast: 'Anneannenin elleri bir an durdu.' }] },

    d7: { set: 'kuzguncuk_oda', on: ['anneanne'], lines: [
      [N, 'Olduğu gibi okuyorsun. Üçüncü sayfada sesin bir an takılıyor, sonra devam ediyor: “İki yıl, kendi konutunu kendisi temin eder.” Anneannen gözlüğünü çıkarıyor, Bülent Bey güneş gözlüğünü takıyor. Turgut Dayı “Bunu bilmiyordum” diyor ve bu sefer ona inanıyorsun.', 'oku_dogru'],
      [N, 'Anneannen bastonsuz ayağa kalkıyor: “Bir hafta süre. Çok cömert bir adamsınız Bülent Bey. Bir haftada ben ölürüm, siz de evi bedavaya alırsınız.” Bülent Bey gülüyor, kimse gülmüyor, Bülent Bey de gülmeyi bırakıyor.', 'oku_dogru'],
      [N, 'O maddeyi atlıyorsun. Sesin üçüncü sayfadan dördüncüye geçerken bir an kayıyor ve kimse fark etmiyor; Selin hariç. Selin her şeyi fark eder. Kalemini grafiğin üstüne koyup sana kaşlarını kaldırıyor, sonra tek kelime etmeden tablosuna bir satır ekliyor.', 'oku_atla'],
      [N, 'Anneannen “Tamam, bir hafta düşünürüm” diyor. Bülent Bey dosyayı bırakıp gidiyor ve giderken erik ağacına bir kez daha dokunuyor. Anneannen o dokunuşu görmüyor ama duyuyor: “Bu ağaç kesilmez” diyor, adam çoktan kapıdan çıkmışken.', 'oku_atla'],
      [N, 'Kâğıdı nazikçe geri veriyorsun: “Anneanne, sen oku. Ben yanındayım.” Anneannenin elleri bir an duruyor. Kâğıdı tutup gözlüğünün arkasından sana dosdoğru bakıyor; gözlerinde korku değil, bir yakalanmışlık var, bir çocuğunki gibi.', 'sen_oku'],
      [N, 'Anneannen kâğıdı yavaşça masaya bırakıyor: “Sonra. Sonra okurum. Şimdi gözüm yoruldu.” Bülent Bey bir hafta süre verip gidiyor. Anneannen kalkıp elini koluna koyuyor: “Gel. Aşağı inelim.”', 'sen_oku'],
      [N, 'Alt kat: yine çarşaflar, yine takvim, yine kepenk aralığından sızan ince ışık. Ama bu sefer sandığın kapağı açık ve mavi defter, sandığın üstünde, açık duruyor. Anneannen onu kapatmıyor; bu sefer kapatmıyor.'],
      [N, 'Defterin sayfaları büyük, titrek, çocuk harfleriyle dolu. Bir sayfada sayfanın sonuna kadar yalnızca A harfi; birinde “ANNE”; birinde dedenin adı, “ZAFER,” yirmi kez. Son sayfada yarım bir cümle: “BEN BU EVİ.” Gerisi yok.'],
      ['anneanne', 'Bunu kimse bilmez. Annen bilmez, Turgut bilmez. Deden bilirdi. O okurdu bana. Gazeteyi, mektupları, faturaları. Öldükten sonra kimse okumadı. Ben de kimseye söylemedim. Sesli mesaj atarım. Sesli mesaj okunmaz.'],
      [N, 'Anneannen yetmiş sekiz yaşında, Kuzguncuk’taki ilkokulun bir sınıfında, çarşamba akşamları bir okuma yazma kursuna gidiyor. Bir yıldır, kimseye söylemeden. Bastonunu, utanmasın diye, sınıfın kapısının dışında bırakıyor.'],
      [N, 'Sınıfta on iki kişi varmış, en genci altmış: bir emekli balıkçı, iki kardeş ve mektupları yıllarca okumadan dağıtmış eski bir postacı. Anneannen bunu anlatırken bugün ilk kez gülüyor: “Postacı bizim sınıfın en kötüsü. Ben ikinciyim. Sondan.”'],
      ['anneanne', 'Sözleşmeyi okuyamadım. İki kelime okudum: satıcı, ve ev. Gerisi karınca gibi. Ama okuyacağım. Selin’in düğününe kadar okuyacağım. Selin’in nikâh defterine adımı kendim yazacağım. Şahit olacağım. Parmak basmadan.'],
      [N, 'Anneannen mavi defteri sana uzatıyor: “Bunu bir kere sen gör. Bir kişi görsün. Herkes değil, bir kişi.” Son sayfadaki yarım cümle duruyor: Ben bu evi. Kalemi alıp devamını yazmak ister gibi bakıyor, ama yazmıyor. Defteri sandığa koyuyor; bu sefer kapağı açık bırakıyor.'],
      [N, 'Kepenk aralığından bahçenin sesleri sızıyor: Turgut Dayı sonunda telefonu açmış, alçak sesle konuşuyor. Selin dizüstünü kapatıyor, kapağın tok sesi buraya kadar geliyor. Bir kuş kovaya dönüyor. Anneannen sana bakmadan sedirin çarşafını düzeltiyor.'],
      ['anneanne', 'Şimdi bu sırrı sen taşıyorsun. Ağırdır. Ben kırk yıl taşıdım. Ne yapacaksın onunla?']],
      ipucu: 'Anneannen sana yetmiş sekiz yıllık bir sırrı verdi. Onu saklamak, paylaşmak ya da onunla birlikte bir şey yapmak; her biri düğün günü bir nikâh defterinde görünecek.',
      choices: [
        { t: '“Kimseye söylemem. Senin sırrın.”', to: 'd8', set: 'okuma_sir', toast: 'Anneannen başını salladı. Bir kez.' },
        { t: '“Anneme söyle anneanne. O da bilmek ister.”', to: 'd8', set: 'okuma_anne', guven: { selin: +1 }, toast: 'Anneannen “Sonra” dedi. Ama düşündü.' },
        { t: '“Çarşamba akşamları seninle kursa geleyim. Ödevlerine bakarım.”', to: 'd8', set: 'okuma_ders', toast: 'Anneannen güldü. “Sen benim öğretmenim mi olacaksın?”' }] },

    d8: { set: 'kuzguncuk', on: ['alaz'], lines: [
      [N, 'Bahçeye çıktığında Alaz erik ağacının dibinde diz çökmüş, makinesini kovaya doğrultmuş. Kovanın kenarında bir kuş yuvasına dal taşıyor. Alaz deklanşöre basmıyor; bekliyor, sabrı bir balıkçınınki kadar.'],
      [N, 'Merdivenden çıkarken anneannen senin “Kimseye söylemem” sözünü kendi kendine bir kez daha tekrarlıyor. Sonra elini tırabzandan çekip senin koluna koyuyor. Yedinci basamak gıcırdıyor; evde biri var.', 'okuma_sir'],
      [N, 'Merdivenden çıkarken anneannen “Annene söylerim” diyor. “Ama düğünden sonra. Selin’in gününü gölgelemesin. Annen ağlar, annen ağlarsa ben de ağlarım. Bir düğünde iki ağlayan kadın yeter: gelinin annesi ve damadın annesi.”', 'okuma_anne'],
      [N, 'Merdivenden çıkarken anneannen hâlâ gülüyor: “Çarşamba yedide. Geç kalma. Hoca geç kalanı kapıda bekletir. Ben bir kere beklettim, kırk dakika. Kırk dakika kapının önünde A harfi yazdım.” Bir öğrencinin bir öğretmene verdiği ilk ödev bu.', 'okuma_ders'],
      [N, 'Kafede ona kovadan bahsetmiştin ve Alaz telefonuna “Kova” diye not almıştı. İşte kova, işte Alaz. Notu unutmamış; bazı insanlar not aldıklarını gerçekten okur.', 'cevap_ev'],
      [N, 'Kafede ona “Sana bakıyordum, üçü hiç saymadın” demiştin. Alaz şimdi kovaya bakıyor, ama dudakları kıpırdıyor; sayıyor. Bir, iki. Üçü yine söylemiyor.', 'cevap_alaz'],
      ['alaz', 'Selin Hanım evin fotoğraflarını istedi. Satılırsa diye. Ya da satılmazsa diye. Tablosunda iki seçenek var, ikisi için de fotoğraf lazım. Ben kovadan başladım. Kova her iki seçenekte de lazım.'],
      [N, 'Kuş yuvaya giriyor ve Alaz deklanşöre basıyor. Sonra küçük makineyi kaldırıp kovayı bir de onunla çekiyor. Kâğıt çıkıyor; Alaz sallamıyor, bekliyor. Kova yavaş yavaş beliriyor: paslı, ezik, içinden bir kanat ucu sarkan.'],
      [N, 'Alaz fotoğrafı sana uzatıyor: “Bu senin. Ev satılsa da, ağaç kesilse de, kova gitse de.” Fotoğrafı alıyorsun; Alaz’ın parmakları yine kenarda biraz fazla oyalanıyor.'],
      [N, 'Anneannen pencereden bakıyor; bu evin pencereleri her şeyi görür. Ama bu sefer anneannenin gözü seni ve Alaz’ı göremiyor, yalnızca yan yana iki bulanık şekil görüyor. Yine de gülümsüyor; gülümsemek için görmek gerekmez.'],
      ['alaz', 'Bu arada. On dördüncü maddeyi bir avukata sordum. Avukat güldü. Dedi ki, nedime aile bireyi değildir, görevlidir. Görevliyle görevli arasında duygusal ilişki... sözleşmede yazmıyor. Yani hukuken... bilmiyorum. Avukat da bilmiyor. Avukat da güldü sadece.'],
      [N, 'Alaz bunu söylerken kayışı parmağına dolamıyor; elleri boş ve nereye koyacağını bilmiyor. Cebine koyuyor, çıkarıyor, makinenin kapağına koyuyor. Sonra sana dosdoğru bakıyor.'],
      [N, 'Ceketinin iç cebinden beyaz, kare bir köşe görünüyor; bir anlık fotoğrafın kenarı. Alaz’ın sakladığı tek fotoğraf, ya da fotoğraflar. Cebine baktığını görünce ceketini aceleyle düzeltiyor.'],
      ['alaz', 'Bir şey soracağım. Fotoğrafçı olarak değil. Sen sabahları ne yapıyorsun? Yani çok sabah. Beşte, altıda. Ben o saatte ışık çekerim. Ama tek başıma. Işık tek başına çekilince... fazla ışık oluyor.'],
      [N, 'Sabah dört, babanın fırını, Rıza Usta, sıcak ekmeğin ilk kokusu. Alaz’ın sorusu havada asılı duruyor; kovadan bir kuş çıkıp uçuyor, sanki cevabı beklemeye dayanamamış. Ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçı sana sabahını sordu. Ona bir kapı açabilir, bir maddeyi hatırlatabilir ya da gülümseyip uzak durabilirsin. Sabahlar bu düğünde çok şey değiştirecek.',
      choices: [
        { t: '“Sabah dörtte babamın fırınında ol. Işık orada.”', to: 'd9', set: 'alaz_firin_davet', guven: { alaz: +1 }, toast: 'Alaz telefonuna not aldı: Dört. Fırın. Işık.' },
        { t: '“On dördüncü madde, Alaz. Ablam seni öldürür.”', to: 'd9', set: 'alaz_madde', toast: 'Alaz güldü. “Ölürsem fotoğrafımı sen çek.”' },
        { t: 'Gülümse, fotoğrafı cebine koy, cevap verme', to: 'd9', set: 'alaz_uzak', guven: { ege: +1 }, toast: 'Alaz makinesinin kapağını taktı.' }] },

    d9: { set: 'kuzguncuk', on: ['selin'], lines: [
      [N, '“Sabah dörtte babamın fırınında ol” diyorsun. “Işık orada.” Alaz telefonuna not alıyor: Dört. Fırın. Işık. Notu sana gösteriyor; altına bir kelime daha yazıp silmiş. Silinen kelimenin harf sayısını sayıyorsun: üç harf. Sen.', 'alaz_firin_davet'],
      [N, 'Sabah dörtte fırında hamur yoğurmuştun ve ellerin o sıcaklığı Alaz’a anlatırken hatırlıyor. Rıza Usta bir fotoğrafçıyı sever mi? Rıza Usta herkesi sever, yeter ki hamura kızmasın.', 'firin'],
      [N, '“On dördüncü madde, Alaz. Ablam seni öldürür.” Alaz gülüyor: “Ölürsem fotoğrafımı sen çek. Ama gözlerimi açık çek, Fethi Abi’nin babana yaptığı gibi yapma.” Üçayağını toplarken bir kez daha sana bakıp gülümsüyor. Madde orada duruyor, ama gülümseme de.', 'alaz_madde'],
      [N, 'Gülümsüyorsun, fotoğrafı cebine koyuyorsun ve cevap vermiyorsun. Alaz makinesinin kapağını takarken yarı şaka “Görüldü” diyor. Kelime havada kalıyor; bu hafta onu iki kişiden duydun ve ikisi de aynı tonla söyledi.', 'alaz_uzak'],
      [N, 'Selin bahçe kapısında, dizüstü kapalı, koltuğunun altında. Gözleri kızarmış. Anneannenin evinden, Turgut Dayı’dan, bir hafta süreden çıkıp geliyor ve bütün bunları bir tabloya sığdıramamış; hayatında ilk kez.'],
      [N, 'Selin üçüncü sayfadaki maddeyi senin sesinden duydu ve duyduğu anda tablosunu kapattı. Sonra bahçenin köşesinde iki dakika telefonla konuştu, kiminle olduğunu söylemedi. Şimdi sana bakarken o iki dakikayı düşünüyor gibi.', 'oku_dogru'],
      [N, 'Selin anneanneyle seni alt kata inerken görmüştü. Bir şey sormadı, ama gözleri merdivende kaldı. Selin bazı soruları ne sorar ne tablosuna yazar; yalnızca bekler.', 'sen_oku'],
      [N, 'Selin bahçenin öbür ucundan gördü: Turgut Dayı erik ağacının arkasında burnunu çekiyordu, sen de yanındaydın. Selin grafiğin gri dilimine bir ad yazıp sildi. Bazı dilimler adsız kalmalı.', 'tdayi_sor'],
      [N, 'Selin maddeyi atladığını gördü ve tablosuna bir satır ekledi. Şimdi sana bakarken o satırı okuyor gibi, ama hiçbir şey demiyor. Onun da sana söylemediği bir şey var; bunu ikiniz de biliyorsunuz ve ikiniz de nazikçe görmezden geliyorsunuz.', 'oku_atla'],
      ['selin', 'Bu hafta sonu bekârlığa veda. Benim. Tabloda var. Sevim Hanım istedi, annem istedi, kuzenler istedi. Ben istemiyorum. Ama tabloda var. Ve organizatör sensin. Tabloda o da var.'],
      [N, 'Selin bunu söylerken gülmüyor, ama gülümsememek için büyük çaba harcıyor. Tablonun on ikinci satırı: “Bekârlığa veda. Organizasyon: {ad}.” Yanında küçük bir not: “Bütçe: yok.” Harika, tam bir Karaca bütçesi.'],
      ['selin', 'Bir şart. Yanlış mesaj yok. Bu ailede herkes bu ay bir gruba yanlış mesaj attı. Babam, Arda, annem, Kemal Bey. Bekârlığa vedamda kimse telefonuna dokunmayacak. Ben de dahil. Özellikle ben.'],
      [N, 'Selin kapının kenarına yaslanıp dizüstünü göğsüne bastırıyor; arkasında erik ağacı, kova, mandal. “Anneannem bugün kâğıdı sana uzattı” diyor. “Bana değil. Bana hiç uzatmaz. Ben hep tablo tutarım, o yüzden. Sen hep okursun.” Kıskançlıkla değil, yorgunlukla söylüyor.'],
      [N, 'Selin’in parmak uçları mürekkepli, kalem kapağı ısırmaktan dudağının kenarında mavi bir iz var. Çocukken de böyleydi; sınav haftalarında annen onu görünce “ressam olmuş kızım” derdi. Selin ressam olmadı, ama hâlâ mavi.'],
      [N, 'Selin “özellikle ben” derken sesi bir an titriyor, sonra toparlanıp tablosunu açıyor. Satırın yanında bir boşluk seni bekliyor: Tema. Ne yazacaksın?']],
      ipucu: 'Ablanın bekârlığa vedasının biçimini sen seçiyorsun. Ama bir eğlence, bir sessizlik ya da bir sürpriz; her biri Selin’in o gece neyi söyleyip neyi saklayacağını değiştirebilir.',
      choices: [
        { t: '“Karaoke. Eski bir gazinoda. Herkes şarkı söyler, kimse telefona bakmaz.”', to: 'd10', set: 'veda_karaoke', toast: 'Selin tabloya “karaoke” yazdı. Sonra sildi. Sonra yine yazdı.' },
        { t: '“Sakin bir şey. Sadece kadınlar, anneannenin bahçesi, gece.”', to: 'd10', set: 'veda_sakin', guven: { selin: +1 }, toast: 'Selin başını omzuna yasladı. Bir saniye.' },
        { t: '“Sürpriz. Sana hiçbir şey söylemeyeceğim.”', to: 'd10', set: 'veda_surpriz', toast: 'Selin bir kalem kapağını ikiye ısırdı.' }] },

    d10: { tel: { ad: 'Karaca ve Aydın Düğün 💍', tur: 'grup' }, set: 'apartman', mood: 'gece', on: [], son: true, lines: [
      [N, 'Selin tabloya “karaoke” yazıyor, siliyor, yine yazıyor. “Ben şarkı söylemem” diyor. “Biliyorum” diyorsun. “O yüzden.” Selin gülüyor; bu ay ilk kez tablosundan bir şeyi silip yeniden yazdı.', 'veda_karaoke'],
      [N, 'Selin başını bir saniyeliğine omzuna yaslıyor: “Anneannemin bahçesi. Gece. Erik ağacının altı.” Sonra başını kaldırıp ekliyor: “Ev daha satılmadı. Satılmadan önce bir gece orada olalım.”', 'veda_sakin'],
      [N, 'Selin bir kalem kapağını ikiye ısırıyor: “Sürprizlerden nefret ederim.” “Biliyorum” diyorsun. Selin bir süre sana bakıp “Peki” diyor. Selin hayatında ilk kez bir tablo satırını boş bıraktı; bu, onun için paraşütsüz atlamak gibi bir şey.', 'veda_surpriz'],
      [N, 'Gece, Moda. Apartmanın kapısının önündesin, basamak soğuk. Dün gece burada Ege oturuyordu, bu gece kimse yok. Üçüncü katın da dördüncü katın da ışığı yanıyor. Kalorifer borusu susuyor; belki bundan sonra da susacak, belki de tutanağa geçmiş bir şarkı gibi çalmaya devam edecek.'],
      [N, 'Kapının yanındaki panoya yeni bir kâğıt asılmış; Nebahat Hanım’ın düzgün, eğik el yazısıyla “Olağanüstü toplantı tutanağı.” En altta yeni yöneticinin adı ve imzası var. İmzanın yanına biri kurşun kalemle küçük bir ekmek çizmiş; kimin çizdiğini biliyorsun.'],
      [N, 'Panonun köşesindeki kayıp kedi ilanı, üç yıl sonra, sökülmüş; yerinde boş bir raptiye kalmış. Hasan Efendi bu gece bir şeyi bulduğuna karar vermiş.'],
      [N, 'Telefonun titriyor: Karaca ve Aydın Düğün grubu, Sevim Hanım, saat on bir. Sevim Hanım gece on birde yazmaz, canlı yayın yapar. Ama bu bir mesaj, hem de uzun bir mesaj; kötü haberler her zaman uzun gelir.'],
      [N, '“Canlarım. Bugün eve Almanya’dan bir zarf geldi. Ege’nin adına. Açmamam gerekirdi ama açtım, anneyim. İçinde bir belge var. Ege işinden istifa etmiş. Üç hafta önce. Berlin’deki evini kapatmış. Bana söylemedi. Kimseye söylemedi.”'],
      [N, 'Altında bir fotoğraf var: mutfak masasında, bir çay bardağının yanında, Almanca bir mektup. Fotoğrafın köşesinde Sevim Hanım’ın çubuğunun ucu görünüyor; kriz anında bile kadraj kurallarına uyulmuş.'],
      [N, 'Altında bir mesaj daha: “Ege şu an evde değil. Telefonunu açmıyor. Biri biliyorsa bana söylesin. Yalvarırım. Bu sefer yayın yok. Sadece anneyim.”'],
      [N, 'Ege bunu sana dün gece söylemişti, kimseye söylemediğini de. Şimdi grupta yirmi iki kişi biliyor. Telefon avucunda. Grubun en altında “Selin yazıyor” beliriyor, sonra kayboluyor; sonra “Onur yazıyor,” o da kayboluyor.'],
      [N, 'Sonra özelden Ege yazıyor, tek satır: “Annem zarfı açmış. Ben Kuzguncuk’ta, iskeledeyim. Sen bilen tek kişisin. Gelir misin? Gelmezsen anlarım. Görüldü atarsan da anlarım.”'],
      [N, 'Merdivenden ayak sesi geliyor: Arda, elinde telefonu; bir kat yukarıda da Defne’nin terlikleri. Arda sana bakıyor ve gözleri soruyor: gidecek misin? Bir de Alaz’dan yeni bir bildirim geliyor; açmıyorsun. Henüz.'],
      [N, 'Arda basamağa, yanına oturuyor: “Kuzguncuk’a son otobüs on bir buçukta. Bilmen için.” Sonra kalkıp yukarı çıkıyor ve merdivenin başında, dönmeden ekliyor: “Ben olsam giderdim. Ama ben boruya vuran adamım. Bana bakma.”']],
      gelecek: 'Ege’nin sırrı iki ailenin grubuna düştü. Bu hafta sonu Selin’in bekârlığa vedası var ve organizatör sensin. Ama önce bu gece: Kuzguncuk iskelesinde biri bekliyor.' }
  }
};
