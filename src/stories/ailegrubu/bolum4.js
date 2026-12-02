import { N } from '../_ortak.js';

// Aile Grubu · Bölüm 4: "Üst Kat"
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
    d0: { set: 'ev', bolum: 'Bölüm 4 · Üst Kat', on: ['baba', 'anne', 'arda'], lines: [
      [N, 'Pazar sabahı, dokuzu yirmi geçe, apartman grubuna üst kattan bir mesaj düşüyor. Kemal Bey yazmış. Kemal Bey yazmayı sevmez. Kemal Bey yazınca bütün apartman susar.'],
      [N, 'Mesaj şöyle: “Hanım, Rıza Usta’ya söyle, Karaca’nın oğlunun unu yine yarı fiyatına. Ama Nihat duymasın. Gururludur. Babası da öyleydi. Zafer Abi bana ilk unumu veresiye vermişti, kırk yıl önce. Borç borçtur.”'],
      [N, 'Altında, iki dakika sonra, aynı kişiden: “Yanlış gruba.” Altında, bir dakika sonra: “Bu mesaj silindi.” Ama yine yalnızca Kemal Bey’in telefonundan. Bu ülkede hiçbir baba mesaj silmeyi bilmiyor.'],
      [N, 'Apartman grubu bir dakika sessiz. Sonra ikinci kattan Nebahat Hanım: “Kemal Bey, imla hatası yok, tebrik ederim.” Sonra kapıcı Hasan Efendi: bir kedi resmi. Sonra beşinci kattaki yeni evliler: iki gülen yüz ve bir ekmek. Bu ay bu şehirde herkes birbirine ekmek resmi atıyor.'],
      [N, 'Salonda baban kahvaltı masasının başında. Telefonu elinde, gözlüğü burnunun ucunda. Mesajı okuyor. Bir kez. Üç kez. Sonra gözlüğünü çıkarıp masaya koyuyor ve uzun süre pencereye bakıyor. Pencereden üst katın balkonunun altı görünüyor. Saksılardan su damlıyor.'],
      [N, 'Annen çayı dolduruyor, babanın bardağını tabağının üstüne koyuyor. Bir karış uzağa değil. Tam üstüne. Bir hafta önce fırının camında başlayan şey bu sabah bir çay tabağında bitiyor.', 'anne_yanina'],
      [N, 'Annen çayı dolduruyor. Babanın bardağını tabağına koyarken parmağıyla babanın kaşına dokunuyor. Un yok bu sabah. Ama annen yine de siliyor. Bir hafta önce sokağın ortasında başlayan bir alışkanlık.', 'babaya_haber'],
      [N, 'Geçen hafta Kemal Bey’i fırının önünde oyalamıştın. “Sahibini tanımıyorum” demişti. “Unu benden alıyor. Ekmeği iyi.” Yalan söylemiş. Ya da yarı yalan. Bir adamın yarı yalanı, yarı fiyatına un gibi.', 'kemal_oyala'],
      [N, 'Geçen hafta Defne fırında Arda’yla birlikte hamur yoğurmuştu. Baban hamuruna un serpmişti. Şimdi o un, Defne’nin babasının yarı fiyatına verdiği un. Bu apartmanda herkes herkesin ununu yoğuruyor.', 'firina_sakla'],
      [N, 'Geçen hafta sokakta Kemal Bey seni Defne’yle tanışırken görmüştü. “Karacalar” demişti, bir hüküm gibi. Şimdi aynı adamın yazdığı mesajda “Karaca’nın oğlu” var. Aynı soyadı, başka bir tonla.', 'defne_tanis'],
      [N, 'Arda odasından çıkıp salonun kapısında duruyor. Telefonunda aynı mesaj. Arda bir babana, bir tavana bakıyor. Tavanın öbür yanında Defne. Defne’nin öbür yanında, bu mesajı yazan adam.'],
      ['baba', 'Kırk yıl. Kırk yıl önce babam bu adama veresiye un vermiş. Ben bunu bilmiyordum. On iki yıldır bu adamla bir park yeri yüzünden konuşmuyorum. On iki yıldır bu adam benim babamın borcunu ödüyor.'],
      [N, 'Baban gözlüğünü yeniden takıyor. Sonra çıkarıyor. Sonra kalkıp balkona gidiyor ve üst katın saksılarından damlayan suyun altında duruyor. Su kafasına damlıyor. Kıpırdamıyor.'],
      ['anne', 'Nihat, ıslanıyorsun. Bu akşam toplantı var. Sen o adamla yönetici seçimine gireceksin. Islak kafayla mı gireceksin?'],
      [N, 'Baban cevap vermiyor. Su damlamaya devam ediyor. Arda kapıda, sen masada, annen mutfak kapısında. Bu evde bir sırrı ilk kimin eline vereceğine yine sen karar veriyorsun. Ne yapacaksın?']],
      ipucu: 'İki baba aynı sırrın iki ucunu tutuyor. Hangi ucu çekersen, akşamki toplantıda iki adamın birbirine nasıl bakacağı değişir.',
      choices: [
        { t: 'Balkona çık, babanın yanında dur: “Baba, ona teşekkür etmen lazım.”', to: 'd1', set: 'kemal_babaya', toast: 'Baban ıslak bıyığını sıvazladı.' },
        { t: 'Üst kata çık, Kemal Bey’in kapısını çal', to: 'd1', set: 'kemal_kapi', toast: 'Kapıyı Defne açtı.' },
        { t: 'Defne’ye yaz: “Babana söyle, mesajı biz de gördük. Teşekkürler.”', to: 'd1', set: 'kemal_defne', guven: { selin: +1 }, toast: 'Arda telefonunu göğsüne bastırdı.' }] },

    d1: { set: 'apartman', on: ['baba', 'kemal', 'defne'], lines: [
      [N, 'Balkona çıkıyorsun. Üst kattan damlayan su ikinizin arasına düşüyor. “Baba” diyorsun, “ona teşekkür etmen lazım.” Baban yukarı bakıyor. Balkon demirlerinin arasından bir saksının dibi görünüyor. Sardunya. “Biliyorum” diyor baban. “Ama nasıl? On iki yıl oldu. Bir insana on iki yıl sonra nasıl teşekkür edilir?”', 'kemal_babaya'],
      [N, 'Üst kata çıkıyorsun. Merdivenin sahanlığında bir çift ayakkabı, bir şemsiye, bir de kapının önünde “Hoş geldiniz” yazan, bir harfi silinmiş bir paspas. Kapıyı çalıyorsun. Kapıyı Defne açıyor. Pijamalı, saçı dağınık, elinde bir plak. Seni görünce gülüyor. “Babam saklandı” diyor. “Mutfakta. Mesajdan sonra iki kere çay demledi.”', 'kemal_kapi'],
      [N, 'Defne’nin arkasından, mutfaktan, bir ses geliyor: “Kim o?” Defne “Karacalar” diyor. Mutfakta bir şey düşüyor. Bir kaşık, ya da bir kalp. Kemal Bey çıkmıyor. Defne omuz silkiyor. “Akşam toplantıda görüşürsünüz” diyor. “Babam sizin oy vereceğinizi umuyor. Bunu ben söylemedim.”', 'kemal_kapi'],
      [N, 'Defne’ye yazıyorsun. Üç nokta hemen beliriyor, gidiyor, beliriyor. Sonra cevap: “Babam mesajı silmeye çalışırken telefonu çorbaya düşürdü. Şu an pirinç dolu bir kâsenin içinde. Ama teşekkürü ilettim. Ağzını açtı, kapattı. Bu evet demek.”', 'kemal_defne'],
      [N, 'Akşam sekiz. Apartmanın giriş katı. Kapıcı Hasan Efendi’nin dairesinin önündeki küçük boşluğa on iki plastik sandalye dizilmiş. Sandalyelerin dördü kırmızı, sekizi beyaz. Kırmızılar önce dolacak.'],
      [N, 'Duvarda bir ilan panosu. Panoda eski bir aidat listesi, bir tesisatçının kartı, bir kayıp kedi ilanı. Kayıp kedi Hasan Efendi’nin kedisi Paşa. Paşa şu an Hasan Efendi’nin kucağında. İlan üç yıldır asılı.'],
      [N, 'İkinci kattaki emekli öğretmen Nebahat Hanım ön sırada, dizinde bir defter. Tutanak tutacak. Kimse istemedi. Her toplantıda tutuyor. Kalemini açarken herkese bir kez bakıyor, sınıfı sayar gibi.'],
      [N, 'Beşinci kattaki yeni evli çift en arkada, el ele. Her şeye gülüyorlar. Paşa’ya, panoya, Nebahat Hanım’ın kalemine. Yeni evlilerin gülmesi bir toplantının en tehlikeli sesidir.'],
      [N, 'Baban bir kırmızı sandalyede, takım elbiseyle. Pazar günü kravat. Kravatın ucunda hâlâ hafif bir un lekesi. Annen yanında, çantası dizinde, içinde cam bezi. Arda en arkada ayakta, duvara yaslanmış. Kulaklığı boynunda, gözü merdivende.'],
      [N, 'Merdivenden Kemal Bey iniyor. Takım elbise, kravat, şapka. Şapkayı çıkarıp göğsüne koyuyor. Babanın karşısındaki kırmızı sandalyeye oturuyor. Arkasından karısı, en son Defne. Defne bir beyaz sandalyeyi çekip Arda’nın tam karşısına koyuyor ve oturuyor.'],
      [N, 'İki adam birbirine bakmıyor. Aralarında bir sandalye mesafesi var ve o sandalyede Paşa oturuyor. Hasan Efendi kediyi kaldırmıyor. “Paşa da sakin” diyor. “Onun da hakkı var.”'],
      [N, 'Nebahat Hanım toplantıyı açıyor. Önce yoklama. Her dairenin adını okuyor, her daire “burada” diyor. Sıra üçüncü kata geliyor. “Karaca” diyor Nebahat Hanım. Baban, annen, sen, Arda aynı anda “Burada” diyorsunuz. Dört ses, dört ayrı tonda. Yeni evliler gülüyor.'],
      [N, 'Sıra dördüncü kata geliyor. “Kaya.” Kemal Bey, karısı ve Defne “Burada” diyor. Defne’nin sesi Arda’nın sesiyle aynı tonda çıkıyor. Nebahat Hanım kalemini bir an kaldırıp ikisine bakıyor. Öğretmenler her şeyi duyar. Sonra kalemini indiriyor.'],
      ['kemal', 'Sayın komşular. Gündem bir: balkon suyu. Benim saksılarımın suyunun aşağı kata damladığı söyleniyor. On iki yıldır söyleniyor. Ben de on iki yıldır sulamaya devam ediyorum. Çünkü saksı sulanır. Bu bir doğa kanunudur.'],
      ['baba', 'Gömleklerim de yıkanır. Bu da bir doğa kanunu. On iki yıldır gömleklerim iki kez yıkanıyor. Bir kez makinede, bir kez sardunyanızla.'],
      [N, 'Yeni evli çift gülüyor. Nebahat Hanım tutanağa bir şey yazıyor. Paşa esniyor. İki adam yine birbirine bakmıyor. Ama bu sabahki mesaj ikisinin de yüzünde; ikisi de birbirine teşekkür etmenin bir yolunu arıyor ve ikisi de bulamıyor.'],
      [N, 'Nebahat Hanım kalemini kaldırıyor. “Bir öneri var mı?” diyor. Sınıfın en arka sırasına bakar gibi sana bakıyor. Ne diyeceksin?']],
      ipucu: 'Bazen bir kavganın çözümü bir saksı altlığı kadar küçüktür. Ama kimin tarafından önerildiği, iki adamın gururunu nasıl kurtaracağını belirler.',
      choices: [
        { t: '“Saksı altlığı. İkisini ben alırım. Fırından ekmek karşılığı.”', to: 'd2', set: 'su_altlik', toast: 'Nebahat Hanım tutanağa “altlık” yazdı. Altını çizdi.' },
        { t: '“Babam haklı. On iki yıl yeter.”', to: 'd2', set: 'su_baba', toast: 'Baban dikleşti. Kemal Bey şapkasını sıktı.' },
        { t: '“Defne’nin bir önerisi vardı galiba?”', to: 'd2', set: 'su_defne', toast: 'Defne sana bir an şaşkın baktı. Sonra ayağa kalktı.' }] },

    d2: { set: 'apartman', on: ['kemal', 'baba', 'defne', 'arda'], lines: [
      [N, '“Saksı altlığı” diyorsun. “İkisini ben alırım. Fırından ekmek karşılığı.” Bir sessizlik. Sonra Kemal Bey öksürüyor. “Fırın” diyor. “Hangi fırın?” Baban öksürüyor. “Karaca Fırını” diyor. İkisi birbirine bakmıyor. Ama Kemal Bey’in bıyığı kıpırdıyor. Nebahat Hanım “altlık” yazıp altını çiziyor.', 'su_altlik'],
      [N, '“Babam haklı” diyorsun. “On iki yıl yeter.” Baban dikleşiyor. Kemal Bey şapkasını sıkıyor. Yeni evli çift gülmeyi bırakıyor. Nebahat Hanım tutanağa bir şey yazıyor: “Gerginlik.” Kalemi kâğıdı deliyor.', 'su_baba'],
      [N, 'Defne ayağa kalkıyor. “Damlama sulama” diyor. “Hortum ve damla. Saksı başına günde yarım litre. Aşağı tek damla düşmez. Ben hesapladım. Hukuk okuyorum ama matematiğim iyi.” Kemal Bey kızına bakıyor; ilk kez görüyor gibi. Baban Defne’ye bakıyor; ilk kez görüyor gibi. Arda duvarda erimek istiyor.', 'su_defne'],
      [N, 'Gündem iki, otopark, beş dakika sürüyor. Çünkü kimse arabasını satmamış ama Hasan Efendi bir şey açıklıyor: o park yerine on iki yıldır ne baban ne Kemal Bey park ediyor. Hasan Efendi’nin damadı park ediyor. Herkes birbirine bakıyor. Damadı kimse tanımıyor.'],
      [N, 'Baban Kemal Bey’e dönüyor. Kemal Bey babana dönüyor. On iki yıl önce o park yeri için bağırdıkları geceyi ikisi de hatırlıyor; bütün apartman hatırlıyor. Kemal Bey bir kahkaha atıyor; kısa, burnundan. Baban da. İki adam aynı anda gülüyor ve aynı anda gülmeyi bırakıyor, utanarak.'],
      [N, 'Nebahat Hanım tutanağa yazıyor: “Otopark meselesi on iki yıllık bir yanlış anlaşılmadır.” Sonra altına bir satır daha ekliyor, sesli okuyarak: “Damat uyarılacaktır.” Hasan Efendi başını önüne eğiyor. Paşa esniyor.'],
      ['kemal', 'Gündem üç. Gece gürültüleri. Apartmanımızın üçüncü katından, gece yarısı ve sabaha karşı, kalorifer borusuna vurma sesleri geliyor. Üç kez. Bazen iki kez. Ayrıca sabah dörtte bir kapı kapanıyor. Her sabah. Dörtte.'],
      [N, 'Herkes üçüncü kata bakıyor. Yani size. Baban öksürüyor; sabah dörtteki kapı onun kapısı. Annen babanın kravatına bakıyor. Arda duvarda donup kalıyor; borunun öbür ucu karşısında oturuyor. Defne başını eğiyor, saçları yüzüne düşüyor.'],
      [N, 'Kalorifer borusunun kodunu biliyorsun. Üç kez balkon. İki kez babam evde. Arda sana bayramdan önce kendisi anlattı. Şimdi o kod bir apartman toplantısının gündem maddesi.', 'arda_ifsa'],
      [N, 'Bayramda Arda’nın mesajını “ben yazdım” diye üstlenmiştin. Şimdi bir kez daha üstlenebilirsin. Bir yalanın ikinci kullanımı birinciden ucuzdur.', 'arda_kurtar'],
      [N, 'Kardeşinin sırrı ilk günden beri cebinde. Arda bunu biliyor. Sana borçlu olduğunu da biliyor. Duvardaki gözleri şimdi sana bir şey söylüyor: Lütfen bunu harcama.', 'koz_arda'],
      [N, 'Nebahat Hanım kalemini kaldırıp bekliyor. Kemal Bey bekliyor. Baban bekliyor. Kimse üçüncü katın borusunun kim tarafından çalındığını sormuyor; ama herkes biliyor ki biri cevap verecek. Paşa Hasan Efendi’nin kucağından inip Arda’nın ayaklarının dibine yatıyor. Ne yapacaksın?']],
      ipucu: 'Bir borunun sesi bir aşk mektubudur, ama bir apartman toplantısında yalnızca gürültüdür. Kimin adına cevap vereceğin, kardeşinin bu apartmanda nasıl yaşayacağını değiştirir.',
      choices: [
        { t: '“Boruya vuran benim. Uykum kaçınca. Üç kez. Alışkanlık.”', to: 'd3', set: 'gurultu_ben', toast: 'Arda duvardan bir santim ayrıldı.' },
        { t: '“O tesisat sesi. Kalorifer genleşiyor. Üç kez, çünkü üç kat.”', to: 'd3', set: 'gurultu_tesisat', toast: 'Hasan Efendi başını salladı. “Doğru, genleşir.”' },
        { t: 'Arda’ya dön: “Söyle artık.”', to: 'd3', set: 'gurultu_arda', toast: 'Arda’nın yüzü bembeyaz oldu.' }] },

    d3: { set: 'apartman', on: ['arda', 'defne', 'kemal', 'baba'], lines: [
      [N, '“Boruya vuran benim” diyorsun. “Uykum kaçınca. Üç kez. Alışkanlık.” Nebahat Hanım tutanağa “Uykusuzluk” yazıyor. Kemal Bey sana bakıyor, uzun uzun. “Üç kez” diyor. “Benim kızımın uykusu da kaçıyor. Üç kez.” Defne öksürüyor. Arda duvardan bir santim ayrılıyor.', 'gurultu_ben'],
      [N, '“Kalorifer genleşiyor” diyorsun. “Üç kez, çünkü üç kat.” Hasan Efendi başını sallıyor; “Doğru, genleşir” diyor, “yaz kış.” Nebahat Hanım “Teknik arıza” yazıyor. Yeni evli çift gülüyor. Kemal Bey hiç gülmüyor. Kemal Bey yıllarca tesisatçılık yapmış. Bunu bilmiyordun.', 'gurultu_tesisat'],
      [N, 'Arda’ya dönüyorsun. “Söyle artık.” Arda’nın yüzü bembeyaz. Duvardan ayrılıyor. Bir adım öne çıkıyor. Sonra Defne de ayağa kalkıyor. İkisi apartmanın giriş katında, on iki sandalyenin arasında yan yana duruyor. “Boruya biz vuruyoruz” diyor Arda. “Altı aydır. Üç kez balkon demek.”', 'gurultu_arda'],
      [N, 'Kemal Bey ayağa kalkıyor. Şapkası elinden düşüyor. Baban da ayağa kalkıyor. İki adam, aralarında Paşa, karşı karşıya. Nebahat Hanım tutanağa hiçbir şey yazmıyor; kalemi havada. Arda sana dönüp bakıyor ve o bakışta bir kardeşin bir kardeşe yazdığı en uzun mektup var: Bunu neden yaptın?', 'gurultu_arda'],
      [N, 'Sabah dörtteki kapı meselesini kimse açmıyor. Annen, babanın kravatını düzeltiyor. Kemal Bey öksürüyor ve “Sabah dört de... genleşmedir herhalde” diyor. Bunu söylerken babana bakmıyor. Ama söylüyor.'],
      [N, 'Gündem dört: yönetici seçimi. Nebahat Hanım iki kâğıt hazırlamış, üstlerine iki isim yazmış: Kemal Kaya, Nihat Karaca. Kâğıtları bir kavanozun içine koyuyor. Kavanoz turşu kavanozu, hâlâ biraz sirke kokuyor.'],
      [N, 'Oylama açık olacak. El kaldırarak. Nebahat Hanım önce “Kemal Kaya diyenler” diyor. Üç el. Kemal Bey’in karısı, Hasan Efendi, Paşa’nın patisi Hasan Efendi tarafından kaldırılarak. Sonra “Nihat Karaca diyenler.” Üç el. Annen, ikinci kattaki bir teyze, bir de yeni evlilerden biri; öbürü öbür adaya kaldırmak üzereyken eşine bakıp vazgeçiyor.'],
      [N, 'Üç üç. Kalan oylar sizin evin ve Kayalar’ın genç oyları. Arda, Defne, sen. Arda kollarını kavuşturmuş, “Ben çekimserim” diyor. Defne de: “Ben de.” İkisi aynı anda söylüyor. Nebahat Hanım tutanağa “Gençler çekimser” yazıyor ve sana dönüyor.'],
      [N, 'Paşa Arda’nın ayağının dibinden kalkıp senin ayağının dibine geçiyor. Hasan Efendi “Paşa da sizden yana” diyor. “Ama Paşa’nın oyu sayılmaz. Paşa kiracı.” Yeni evliler gülmekten sandalyeden düşecek gibi. Nebahat Hanım tutanağa “Kedi kiracıdır” yazıyor ve altını çiziyor.'],
      [N, 'Baban sana bakıyor. Kemal Bey sana bakmıyor; bakmamaya çalışıyor. Sabahki mesaj aklında. Yarı fiyatına un. Kırk yıl önceki veresiye. Senin elin, oy hakkın, bir turşu kavanozunun başında. Ne yapacaksın?']],
      ipucu: 'Bir apartmanın yöneticisini seçmek küçük bir iştir. Ama bir oy, bazen iki adamın on iki yıllık kavgasının nasıl biteceğini söyler.',
      choices: [
        { t: 'Babana oy ver', to: 'd4', set: 'oy_baba', toast: 'Baban kravatını düzeltti.' },
        { t: 'Kemal Bey’e oy ver: “Kırk yıllık bir borcu ödeyen adam yönetici olur.”', to: 'd4', set: 'oy_kemal', guven: { selin: +1 }, toast: 'Kemal Bey şapkasını yerden aldı. Yavaşça.' },
        { t: '“Defne’yi aday gösteriyorum. Damlama sulamayı o hesapladı.”', to: 'd4', set: 'oy_defne', toast: 'Nebahat Hanım üçüncü bir kâğıt kesti.' }] },

    d4: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Babana oy veriyorsun. Dört üç. Baban yönetici. Kravatını düzeltiyor, ayağa kalkıyor, ne diyeceğini bilmiyor. Kemal Bey de ayağa kalkıyor, elini uzatıyor. Baban eli sıkıyor. “Tebrik ederim” diyor Kemal Bey. “Un” diyor baban. Yalnızca bu kadar. Kemal Bey başını sallıyor. Anlaşılıyorlar.', 'oy_baba'],
      [N, 'Kemal Bey’e oy veriyorsun. “Kırk yıllık bir borcu ödeyen adam yönetici olur.” Kemal Bey yerden şapkasını alıyor. Yavaşça. Babana dönüyor. Baban bir an sana kırgın bakıyor, sonra Kemal Bey’e dönüp elini uzatıyor. “Borcu kapattık” diyor. “Yarın sabah dörtte bir çay içelim. Fırında.”', 'oy_kemal'],
      [N, '“Defne’yi aday gösteriyorum.” Nebahat Hanım üçüncü bir kâğıt kesiyor. Oylama yenileniyor. Defne yedi oy alıyor; iki baba da kızın adına el kaldırıyor, birbirine bakmadan. Defne apartmanın en genç yöneticisi. Arda alkışlıyor. Sonra alkışladığını fark edip duruyor. Sonra yine alkışlıyor.', 'oy_defne'],
      [N, 'Toplantı bitiyor. Sandalyeler toplanıyor. Nebahat Hanım tutanağı okuyor; kimse dinlemiyor. Apartmanın kapısını açıyorsun, biraz hava almak için. Kapının önündeki basamakta biri oturuyor. Sokak lambası arkasında. Gölgesi basamaklara uzanmış.'],
      [N, 'Ege. Boynunda kulaklık yok; elinde bir zarf var. Bir saattir burada oturduğunu söylüyor. İçeriden gelen sesleri dinlemiş. “Sizin apartman toplantınız benim yedi yılda gittiğim bütün konserlerden iyiydi” diyor. “Hele kedi.”'],
      [N, 'Paşa o sırada kapının aralığından süzülüp Ege’nin dizine çıkıyor. Ege kediyi sevmeye başlıyor, bir an duruyor, “Abim burada olsa aksırırdı” diyor ve sevmeye devam ediyor.'],
      [N, 'Kulaklığı ona uzatıyorsun. Bir haftadır sende. Şarjı bitmiş, kablosu boynunda iz bırakmış. Ege kulaklığı alıyor, boynuna takmıyor; kucağına koyuyor. “İçindeki kaydı dinledin mi?” diye soruyor. Başını iki yana sallıyorsun. Ege rahatlıyor mu, hayal kırıklığına mı uğruyor, anlayamıyorsun.', 'son_vapur'],
      [N, 'Basamakta yanına oturuyorsun. Taş soğuk. Sokak boş. Karşı apartmanın bir penceresinde biri bulaşık yıkıyor; tabakların sesi buraya kadar geliyor. Ege zarfı iki elinin arasında döndürüyor.'],
      ['ege', 'Bu bir istifa mektubunun kopyası. Berlin’deki stüdyoya. Üç hafta önce verdim. Evimi kapattım. Eşyalarımı bir arkadaşın bodrumuna koydum. Dönüş biletim yok. Kimse bilmiyor. Annem bilmiyor. Onur bilmiyor.'],
      [N, 'Zarfın üstünde Almanca bir adres. Ege’nin el yazısı. Lisede bütün ödevlerinin kenarına aynı yazıyla şarkı sözleri yazardı. Zarfın köşesinde bir şey var, küçük: bir kaset çizimi. Alışkanlık.'],
      [N, 'İskelede sana korktuğunu söylemiştin. Ege de korktuğunu söylemişti. O gece iki korkak bir iskelede oturmuştu. Şimdi iki korkak bir apartman basamağında oturuyor.', 'ege_korktum'],
      [N, 'İskelede Ege mektubu elden verdiğini söylemişti. Kime verdiğini sormamıştın. Şimdi zarfı görünce aklına o mektup geliyor. Ege de aynı şeyi düşünüyor olmalı; zarfı iki parmağıyla tutuyor, çok dikkatli, bir şeyi bir daha kaybetmekten korkar gibi.', 'ege_sen_gittin'],
      ['ege', 'Neden döndüğümü sorma. Bilmiyorum. Bir sabah uyandım ve yedi yıldır bir şeyi bekliyormuşum gibi hissettim. Ne beklediğimi bilmeden. Sonra Onur aradı, düğün var dedi. Ben de... geldim.'],
      [N, 'Ege elini basamağa koyuyor. Senin elinin yanına. Bir parmak mesafe. Bayram fotoğrafındaki boşluk gibi. İkiniz de o boşluğa bakıyorsunuz. Kimse kapatmıyor.'],
      [N, 'Apartmanın içinden Nebahat Hanım’ın tutanağı okuyan sesi geliyor: “Madde üç. Gece gürültüleri. Karar...” Sonrası duyulmuyor; biri kapıyı kapatıyor. Ege gülüyor. “Bir apartman bir şarkıdır” diyor. “Herkes kendi borusuna vurur.”'],
      [N, 'Ege sana bakıyor. Sokak lambası yüzünün yarısını aydınlatıyor. Öbür yarısı gölgede. Ne diyeceksin?']],
      ipucu: 'Biri sana kimseye söylemediği bir şeyi söyledi. Ona ne cevap verirsen, bu sırrın kimde kalacağını ve Ege’nin nerede kalacağını belirler.',
      choices: [
        { t: '“Kal o zaman.”', to: 'd5', set: 'ege_kal', guven: { ege: +1 }, toast: 'Ege zarfı cebine koydu. Gülümsedi.' },
        { t: '“Neden bana söylüyorsun, Ege? Annene söyle.”', to: 'd5', set: 'ege_neden', toast: 'Ege bir süre sustu.' },
        { t: '“Onur’a söyle. Abin. Düğünden önce.”', to: 'd5', set: 'ege_onur', guven: { selin: +1 }, toast: 'Ege başını salladı. “Haklısın.”' }] },

    d5: { set: 'kuzguncuk', on: ['anneanne', 'turgut', 'selin', 'arda'], lines: [
      [N, '“Kal o zaman” diyorsun. Ege zarfı cebine koyuyor. Gülümsüyor. Bir şey söylemiyor. Basamaktan kalkarken elini omzuna koyuyor; bir saniye, sonra çekiyor. Sokağın sonunda dönüp el sallıyor. Gülümsemesi hâlâ orada; cümlenin sonu gibi yukarıda.', 'ege_kal'],
      [N, '“Neden bana söylüyorsun?” Ege bir süre susuyor. Sonra “Çünkü” diyor, “sen hiç kimseye söylemezsin. Sen her şeyi görüldüde bırakırsın.” Bunu acı bir şaka gibi söylüyor. Ya da acı bir iltifat gibi. Kalkıp gidiyor.', 'ege_neden'],
      [N, '“Onur’a söyle” diyorsun. “Düğünden önce.” Ege başını sallıyor. “Haklısın” diyor. “Abim sırları sevmez. Kedi alerjisini bile bana yedi yaşında söyledi. Ben de ona bunu yedi yıl sonra söyleyeceğim.” Gülüyor. Ama zarfı cebine koyarken eli titriyor.', 'ege_onur'],
      [N, 'Pazartesi, on bire beş var. Kuzguncuk. Anneannenin bahçesi. Erik ağacının çiçekleri dökülmüş, yerde beyaz bir halı. Bahçe masasında bayram örtüsü yok; yerine plastik, mavi bir örtü. Turgut Dayı sermiş. Ciddi işler plastik örtüde yapılır.'],
      [N, 'Pazar gecesi anneannede kaldın. Sabah anneannen seni altıda uyandırdı, birlikte börek açtınız. “Alıcıya börek yapılmaz” dedi anneannen, “ama torununa yapılır.” Börek masada. Turgut Dayı ona bakmıyor bile.', 'pzt_anneanne'],
      [N, 'Arda yanında. Okey taşı gibi bir yüzle masanın kenarında oturuyor. Anneannenin ona bayram okeyinde öğrettiği hileyi bugün kullanacak mı, bilmiyorsun. Kulaklığı boynunda. Bir kez sana göz kırpıyor.', 'pzt_anneanne'],
      [N, 'Cumartesi Kadıköy iskelesinde Turgut Dayı’yla çay içtin. Çayı dayın ısmarladı; tarihe geçti. Dayın iki saat konuştu ve sonunda tek bir cümle söyledi: “Benim bir sıkıntım var.” Sıkıntının ne olduğunu söylemedi.', 'pzt_dayi'],
      [N, 'Selin yanında, dizüstüyle. Tablo açık. Pasta grafiği hazır. Grafiğin dilimleri: evin değeri, vergiler, anneannenin göz ameliyatı, bir de griye boyanmış, etiketsiz bir dilim. Selin o dilime “Turgut Dayı’nın sırrı” diyor. Daha bilmiyor.', 'pzt_selin'],
      [N, 'Bahçe kapısı açılıyor. Cemil Bey ve yanında iri yarı, güneş gözlüklü, deri ceketli bir adam. Müteahhit Bülent Bey. Bahçeye girer girmez erik ağacının gövdesine elini koyuyor. “Bu kesilir” diyor. Merhaba demeden önce.'],
      [N, 'Geçen hafta Cemil Bey’e alt katı gezdirmiş, tavandaki lekeyi, sobanın arkasındaki fareyi, takvimdeki dedeyi anlatmıştın. Cemil Bey şimdi bahçe kapısından girerken merdivene bakıyor ve bir adım geri atıyor.', 'cemil_korkut'],
      [N, 'Anneannen masanın başında, tahta sandalyesinde. Saçı yine mavi tarakla toplu, yakasında yine broş. Gözlüğünü takmış; ama gözlüğün arkasındaki gözler bir yere odaklanmıyor. Önündeki çay bardağını eliyle yokluyor, sonra kaldırıyor.'],
      [N, 'Bahçe parmaklığına bakıyorsun. Levha yok. Mandal hâlâ orada, boş. Geçen haftadan beri kimse yenisini asmamış. Turgut Dayı mandala bakıyor, sonra sana; bir şey diyecek, demiyor.', 'tabela_sok'],
      [N, 'Masanın ucunda bir okey taşı duruyor; kırmızı yedi, ojeli. Anneannen sabah onu masaya koymuş, uğur diye. Turgut Dayı taşı görünce yüzünü buruşturuyor; otuz yılın hilesi masada açık duruyor.', 'hile_ortak'],
      ['turgut', 'Anne, Bülent Bey çok iyi bir teklif getirdi. Burayı yıkıp üç katlı bir bina yapacak. Sana en üst kat. Asansörlü. Bir de bize... bize de bir şeyler. Herkese.'],
      [N, 'Turgut Dayı “bize” derken sesi titriyor. Cebinden telefonunu çıkarıp ekranına bakıyor, ters çevirip masaya koyuyor. Ekran yine yanıyor; arkasından ışığı sızıyor. Biri dayını sürekli arıyor. Dayın açmıyor.'],
      [N, 'Telefon yine titriyor. Bu sefer masanın üstünde dönüyor. Ekran sana dönük kalıyor. Arayan kayıtlı: “Avukat. Kefalet.” Turgut Dayı telefonu hızla kapatıyor. Ama sen gördün. Selin de gördü. Selin’in kalemi grafiğin gri diliminin üstünde duruyor.'],
      [N, 'Bülent Bey bahçede dolaşıyor. Evin duvarını yumruğuyla tıklatıyor, ahşabın sesini dinliyor. Pencere pervazını tırnağıyla kazıyor; boya pul pul dökülüyor. Kovaya bakıyor, kovanın içindeki yuvaya bakıyor, gülüyor. “Kuşlar da taşınır” diyor. Kimse gülmüyor.'],
      [N, 'Bülent Bey bir dosya çıkarıp masaya koyuyor. Turgut Dayı bir kalem uzatıyor anneanneye. Anneannen kalemi almıyor. Turgut Dayı’ya bakıyor. Bir oğul bir anneye bir kalem uzatıyor ve anne oğlunun yüzüne bakıyor. Ne yapacaksın?']],
      ipucu: 'Bir dayının sırrı bir telefon ekranında yanıp söndü. Onu herkesin önünde açabilir, yalnız sorabilir ya da kendi anlatmasını bekleyebilirsin. Anneannenin kararı buna bağlı olabilir.',
      choices: [
        { t: '“Dayı, kefalet ne? Annene söyle. Herkesin önünde.”', to: 'd6', set: 'tdayi_borc', toast: 'Turgut Dayı kalemi masaya bıraktı.' },
        { t: 'Dayını bahçenin köşesine çek: “Dayı, gel bir dakika.”', to: 'd6', set: 'tdayi_sor', guven: { selin: +1 }, toast: 'Turgut Dayı erik ağacının arkasına yürüdü.' },
        { t: 'Hiçbir şey söyleme. Anneanneye bırak.', to: 'd6', set: 'tdayi_birak', toast: 'Anneannen kalemi aldı. Tuttu. Bıraktı.' }] },

    d6: { set: 'kuzguncuk', on: ['turgut', 'anneanne'], lines: [
      [N, '“Dayı, kefalet ne?” Turgut Dayı kalemi masaya bırakıyor. Bülent Bey güneş gözlüğünü çıkarıyor. Turgut Dayı bir süre bahçeye bakıyor, sonra anneannene. “Bir arkadaşa kefil oldum, anne” diyor. “Lokanta açtı. Batırdı. Kaçtı. Borç bende kaldı. Ev satılmazsa benim evim gidecek.” Bahçe susuyor. Bir kuş, kovadaki yuvasından çıkıp gidiyor.', 'tdayi_borc'],
      [N, 'Erik ağacının arkasında Turgut Dayı sana her şeyi anlatıyor. Bir arkadaş, bir lokanta, bir imza, bir kaçış. Borç dayında. Ev satılmazsa dayının kendi evi gidecek. Anlatırken ağlamıyor ama burnunu çekiyor. Sonra “Annem bilmesin” diyor. “Annem bilirse kendi evini satar, bana verir. Ben bunu istemiyorum. Ben istiyordum. Ama istemiyorum.”', 'tdayi_sor'],
      [N, 'Hiçbir şey söylemiyorsun. Anneannen kalemi alıyor. Tutuyor. Parmaklarıyla çeviriyor. Sonra masaya bırakıyor. “Turgut” diyor, “sen bu kalemi bana hiç uzatmadın. Kırk dokuz yıldır. Bugün neden uzatıyorsun?” Dayın cevap vermiyor. Telefonu yine titriyor. Anneannen telefona bakıyor; göremediği ekrana. “O telefonu aç” diyor. “Seni kim arıyorsa onu aç.”', 'tdayi_birak'],
      [N, 'Bülent Bey dosyayı açıyor. İçinde bir ön sözleşme. Dört sayfa, küçük harfler. Anneannenin önüne itiyor. “Okuyun” diyor. “Acele yok. Bir hafta süre. Okuyun, imzalayın, ya da parmak basın, nasıl isterseniz.”'],
      [N, 'Anneannen kâğıtları önüne çekiyor. Gözlüğünü düzeltiyor. Kâğıda bakıyor. Bakıyor. Bakıyor. Parmağını satırların üstünde gezdiriyor, ama parmağı satırları takip etmiyor; satırların arasından kayıyor, yukarı çıkıyor, aşağı iniyor.'],
      [N, 'Sandıktaki mavi defter. Titrek, büyük, satırlara sığmayan harfler. Yarısı aşınmış silgi. Melahat Hanım’ın çekmecesindeki parmak izi. “Saniye Hanım okumayı sevmez.” Bir şey yerine oturuyor. Sesiz, kocaman.'],
      [N, 'Annenin gelinlik kalıbını annene vermiştin. Annen kalıbı akşam evde açıp “Bu parmak izi annemin” demişti. “İmza atmaz. Hiç atmadı. Ben de hiç sormadım.” Sonra susmuştu. Bugün o susmanın ne olduğunu anlıyorsun.', 'kalip_anne'],
      [N, 'Anneannen kâğıtları sana uzatıyor. “Sen oku” diyor. “Benim gözüm. Biliyorsun.” Sesi hafif. Gözleri senin yüzünde değil, kâğıtta da değil. Erik ağacında.'],
      [N, 'Okuyorsun. İlk sayfa normal. İkinci sayfa normal. Üçüncü sayfanın ortasında bir madde: “Satıcı, binanın yapımı süresince, yaklaşık iki yıl, kendi konutunu kendisi temin eder.” Yani anneanne iki yıl evsiz. Yani anneanne iki yıl “bizimle yaşa”.'],
      [N, 'Kimse bu maddeyi bilmiyor. Turgut Dayı bilmiyor olabilir. Selin tablosuna bakıyor; bunu hesaplamamış. Anneannen bekliyor. Senin sesin bekliyor. Ne okuyacaksın?']],
      ipucu: 'Bir kâğıdı okuyan, onu dinleyenin ne öğreneceğini seçer. Doğruyu okumak, bir maddeyi atlamak ya da kâğıdı geri vermek; her biri bir sırra dokunur.',
      choices: [
        { t: 'Olduğu gibi oku. Üçüncü sayfadaki maddeyi de.', to: 'd7', set: 'oku_dogru', guven: { selin: +1 }, toast: 'Bülent Bey güneş gözlüğünü yeniden taktı.' },
        { t: 'O maddeyi atla. Anneannen üzülmesin.', to: 'd7', set: 'oku_atla', toast: 'Selin sana kaşlarını kaldırdı. Gördü.' },
        { t: 'Kâğıdı nazikçe geri ver: “Anneanne, sen oku. Ben yanındayım.”', to: 'd7', set: 'sen_oku', toast: 'Anneannenin elleri bir an durdu.' }] },

    d7: { set: 'kuzguncuk_oda', on: ['anneanne'], lines: [
      [N, 'Olduğu gibi okuyorsun. Üçüncü sayfada sesin bir an duruyor, sonra devam ediyor: “İki yıl, kendi konutunu kendisi temin eder.” Anneannen gözlüğünü çıkarıyor. Bülent Bey güneş gözlüğünü takıyor. Turgut Dayı “Bunu bilmiyordum” diyor. Bu sefer inanıyorsun.', 'oku_dogru'],
      [N, 'Anneannen ayağa kalkıyor. Bastonsuz. “Bir hafta süre” diyor. “Çok cömert bir adamsınız Bülent Bey. Bir haftada ben ölürüm, siz de evi bedavaya alırsınız.” Bülent Bey gülüyor. Kimse gülmüyor. Bülent Bey gülmeyi bırakıyor.', 'oku_dogru'],
      [N, 'O maddeyi atlıyorsun. Sesin üçüncü sayfadan dördüncüye geçerken bir an kayıyor, kimse fark etmiyor. Selin fark ediyor. Selin her şeyi fark eder. Kalemini grafiğin üstüne koyuyor ve sana kaşlarını kaldırıyor. Sonra hiçbir şey söylemeden tablosuna bir satır ekliyor.', 'oku_atla'],
      [N, 'Anneannen “Tamam” diyor. “Bir hafta düşünürüm.” Bülent Bey dosyayı bırakıp gidiyor. Erik ağacına bir kez daha dokunuyor. Anneannen onun dokunduğu yeri görmüyor; ama sesini duyuyor. “Bu ağaç kesilmez” diyor, adam çoktan kapıdan çıkmışken.', 'oku_atla'],
      [N, 'Kâğıdı nazikçe geri veriyorsun. “Anneanne, sen oku. Ben yanındayım.” Anneannenin elleri bir an duruyor. Kâğıdı tutuyor. Sonra sana bakıyor; gözlüğünün arkasından, dosdoğru. Gözlerinde bir şey var. Bir korku değil. Bir yakalanmışlık. Bir çocuk gibi.', 'sen_oku'],
      [N, 'Anneannen kâğıdı yavaşça masaya koyuyor. “Sonra” diyor. “Sonra okurum. Şimdi gözüm yoruldu.” Bülent Bey bir hafta süre verip gidiyor. Anneannen kalkıyor, elini koluna koyuyor. “Gel” diyor. “Aşağı inelim.”', 'sen_oku'],
      [N, 'Alt kat. Yine çarşaflar, yine takvim, yine kepenk aralığından sızan ince ışık. Ama bu sefer sandığın kapağı açık. Mavi defter sandığın üstünde, açık. Anneannen onu kapatmıyor. Bu sefer kapatmıyor.'],
      [N, 'Defterin sayfaları dolu. Büyük, titrek, çocuk harfleri. Bir sayfada yalnızca A harfi, sayfanın sonuna kadar. Bir sayfada “ANNE”. Bir sayfada “ZAFER”, dedenin adı, yirmi kez. Son sayfada bir cümle, yarım: “BEN BU EVİ.” Gerisi yok.'],
      ['anneanne', 'Bunu kimse bilmez. Annen bilmez, Turgut bilmez. Deden bilirdi. O okurdu bana. Gazeteyi, mektupları, faturaları. Öldükten sonra kimse okumadı. Ben de kimseye söylemedim. Sesli mesaj atarım. Sesli mesaj okunmaz.'],
      [N, 'Anneannen yetmiş sekiz yaşında. Halk eğitim merkezinde, Kuzguncuk’taki ilkokulun bir sınıfında, çarşamba akşamları bir kursa gidiyor. Kimseye söylemeden. Bir yıldır. Bastonunu sınıfın kapısının dışında bırakıyor, utanmasın diye.'],
      [N, 'Sınıfta on iki kişi varmış. En genci altmış. Bir emekli balıkçı, iki kardeş, bir de Kuzguncuk’un eski postacısı; mektupları yıllarca okumadan dağıtmış. Anneannen bunu anlatırken ilk kez bugün gülüyor. “Postacı bizim sınıfın en kötüsü” diyor. “Ben ikinciyim. Sondan.”'],
      ['anneanne', 'Sözleşmeyi okuyamadım. İki kelime okudum: satıcı, ve ev. Gerisi karınca gibi. Ama okuyacağım. Selin’in düğününe kadar okuyacağım. Selin’in nikâh defterine adımı kendim yazacağım. Şahit olacağım. Parmak basmadan.'],
      [N, 'Anneannen mavi defteri sana uzatıyor. “Bunu bir kere sen gör” diyor. “Bir kişi görsün. Herkes değil. Bir kişi.” Defterin son sayfasında yarım cümle duruyor: Ben bu evi. Kalemi alıp devamını yazmak ister gibi bakıyor. Yazmıyor. Defteri kapatıp sandığın içine koyuyor. Bu sefer kapağı açık bırakıyor.'],
      [N, 'Kepenk aralığından bahçenin sesleri geliyor: Turgut Dayı telefonda, sonunda açmış, alçak sesle konuşuyor. Selin dizüstünü kapatıyor; kapağın sesi buraya kadar geliyor. Bir kuş kovaya dönüyor. Anneannen sedirin çarşafını düzeltiyor, sana bakmadan.'],
      ['anneanne', 'Şimdi bu sırrı sen taşıyorsun. Ağırdır. Ben kırk yıl taşıdım. Ne yapacaksın onunla?']],
      ipucu: 'Anneannen sana yetmiş sekiz yıllık bir sırrı verdi. Onu saklamak, paylaşmak ya da onunla birlikte bir şey yapmak; her biri düğün günü bir nikâh defterinde görünecek.',
      choices: [
        { t: '“Kimseye söylemem. Senin sırrın.”', to: 'd8', set: 'okuma_sir', toast: 'Anneannen başını salladı. Bir kez.' },
        { t: '“Anneme söyle anneanne. O da bilmek ister.”', to: 'd8', set: 'okuma_anne', guven: { selin: +1 }, toast: 'Anneannen “Sonra” dedi. Ama düşündü.' },
        { t: '“Çarşamba akşamları seninle kursa geleyim. Ödevlerine bakarım.”', to: 'd8', set: 'okuma_ders', toast: 'Anneannen güldü. “Sen benim öğretmenim mi olacaksın?”' }] },

    d8: { set: 'kuzguncuk', on: ['alaz'], lines: [
      [N, 'Bahçeye çıktığında Alaz erik ağacının dibinde. Diz çökmüş, makinesini kovaya doğrultmuş. Kovanın kenarında bir kuş, yuvasına bir dal taşıyor. Alaz deklanşöre basmıyor. Bekliyor.'],
      [N, 'Merdivenden çıkarken anneannen “Kimseye söylemem” sözünü bir kez daha tekrarlıyor, kendi kendine. Senin sözünü. Sonra elini tırabzandan çekip senin koluna koyuyor. Yedinci basamak gıcırdıyor. Evde biri var.', 'okuma_sir'],
      [N, 'Merdivenden çıkarken anneannen “Annene söylerim” diyor. “Ama düğünden sonra. Selin’in gününü gölgelemesin. Annen ağlar. Annen ağlarsa ben de ağlarım. Bir düğünde iki ağlayan kadın yeter: gelinin annesi ve damadın annesi.”', 'okuma_anne'],
      [N, 'Merdivenden çıkarken anneannen hâlâ gülüyor. “Çarşamba yedide” diyor. “Geç kalma. Hoca geç kalanı kapıda bekletir. Ben bir kere beklettim, kırk dakika. Kırk dakika A harfi yazdım kapının önünde.” Bir öğrencinin bir öğretmene verdiği ilk ödev bu.', 'okuma_ders'],
      [N, 'Kafede ona kovadan bahsetmiştin. Alaz telefonuna “Kova” diye not almıştı. İşte kova. İşte Alaz. Notu unutmamış.', 'cevap_ev'],
      [N, 'Kafede ona “Sana bakıyordum” demiştin. “Üçü hiç saymadın.” Alaz şimdi kovaya bakıyor ama dudakları kıpırdıyor. Sayıyor. Bir, iki. Üçü yine söylemiyor.', 'cevap_alaz'],
      ['alaz', 'Selin Hanım evin fotoğraflarını istedi. Satılırsa diye. Ya da satılmazsa diye. Tablosunda iki seçenek var, ikisi için de fotoğraf lazım. Ben kovadan başladım. Kova her iki seçenekte de lazım.'],
      [N, 'Kuş yuvaya giriyor. Alaz deklanşöre basıyor. Sonra küçük makineyi kaldırıp kovayı bir de onunla çekiyor. Kâğıt çıkıyor. Alaz kâğıdı sallamıyor. Bekliyor. Kova yavaş yavaş beliriyor; paslı, ezik, içinden bir kanat ucu sarkıyor.'],
      [N, 'Alaz fotoğrafı sana uzatıyor. “Bu senin” diyor. “Ev satılsa da. Ağaç kesilse de. Kova gitse de.” Fotoğrafı alıyorsun. Alaz’ın parmakları yine biraz fazla kalıyor kenarında.'],
      [N, 'Anneanne pencereden bakıyor. Yine. Bu evin pencereleri her şeyi görür. Ama bu sefer anneannenin gözü kovayı değil, seni ve Alaz’ı görmüyor; bulanık iki şekil görüyor, yan yana. Yine de gülümsüyor. Gülümsemek için görmek gerekmez.'],
      ['alaz', 'Bu arada. On dördüncü maddeyi bir avukata sordum. Avukat güldü. Dedi ki, nedime aile bireyi değildir, görevlidir. Görevliyle görevli arasında duygusal ilişki... sözleşmede yazmıyor. Yani hukuken... bilmiyorum. Avukat da bilmiyor. Avukat da güldü sadece.'],
      [N, 'Alaz bunu söylerken kayışını parmağına dolamıyor. Elleri boş. Ellerini nereye koyacağını bilmiyor. Cebine koyuyor, çıkarıyor, makinenin kapağına koyuyor. Sonra sana bakıyor. Doğrudan.'],
      [N, 'Ceketinin iç cebinden bir köşe görünüyor. Beyaz, kare, bir anlık fotoğrafın kenarı. Alaz’ın sakladığı tek fotoğraf ya da fotoğraflar. Alaz cebine baktığını görüyor ve ceketini düzeltiyor.'],
      ['alaz', 'Bir şey soracağım. Fotoğrafçı olarak değil. Sen sabahları ne yapıyorsun? Yani çok sabah. Beşte, altıda. Ben o saatte ışık çekerim. Ama tek başıma. Işık tek başına çekilince... fazla ışık oluyor.'],
      [N, 'Sabah dört. Babanın fırını. Rıza Usta. Sıcak ekmeğin ilk kokusu. Alaz’ın sorusu havada asılı. Kovadan bir kuş çıkıp uçuyor. Ne diyeceksin?']],
      ipucu: 'Bir fotoğrafçı sana sabahını sordu. Ona bir kapı açabilir, bir maddeyi hatırlatabilir ya da gülümseyip uzak durabilirsin. Sabahlar bu düğünde çok şey değiştirecek.',
      choices: [
        { t: '“Sabah dörtte babamın fırınında ol. Işık orada.”', to: 'd9', set: 'alaz_firin_davet', guven: { alaz: +1 }, toast: 'Alaz telefonuna not aldı: Dört. Fırın. Işık.' },
        { t: '“On dördüncü madde, Alaz. Ablam seni öldürür.”', to: 'd9', set: 'alaz_madde', toast: 'Alaz güldü. “Ölürsem fotoğrafımı sen çek.”' },
        { t: 'Gülümse, fotoğrafı cebine koy, cevap verme', to: 'd9', set: 'alaz_uzak', guven: { ege: +1 }, toast: 'Alaz makinesinin kapağını taktı.' }] },

    d9: { set: 'kuzguncuk', on: ['selin'], lines: [
      [N, '“Sabah dörtte babamın fırınında ol” diyorsun. “Işık orada.” Alaz telefonuna not alıyor: Dört. Fırın. Işık. Sonra notu gösteriyor. Altına bir kelime daha yazmış, sonra silmiş. Silinen kelimenin harf sayısını sayıyorsun. Üç harf. Sen.', 'alaz_firin_davet'],
      [N, 'Sabah dörtte fırında hamur yoğurmuştun. Ellerin o sıcaklığı Alaz’a anlatırken hatırlıyor. Rıza Usta bir fotoğrafçıyı sever mi? Rıza Usta herkesi sever, yeter ki hamura kızmasın.', 'firin'],
      [N, '“On dördüncü madde, Alaz. Ablam seni öldürür.” Alaz gülüyor. “Ölürsem fotoğrafımı sen çek” diyor. “Ama gözlerimi açık çek. Fethi Abi’nin babana yaptığı gibi yapma.” Sonra üçayağını toplarken bir kez daha sana bakıyor. Gülümsüyor. Madde orada; ama gülümseme de.', 'alaz_madde'],
      [N, 'Gülümsüyorsun. Fotoğrafı cebine koyuyorsun. Cevap vermiyorsun. Alaz makinesinin kapağını takıyor. “Görüldü” diyor, yarı şaka. Kelime havada kalıyor. O kelimeyi bu hafta iki kişiden duydun. İkisi de aynı tonla söyledi.', 'alaz_uzak'],
      [N, 'Selin bahçe kapısında. Dizüstü kapalı, kolunun altında. Gözleri kızarmış. Anneannenin evinden, Turgut Dayı’dan, bir hafta süreden çıkıp geliyor. Bütün bunları bir tabloya sığdıramamış. İlk kez.'],
      [N, 'Selin üçüncü sayfadaki maddeyi senin sesinden duydu. Duyduğu anda tablosunu kapattı. Sonra bahçenin köşesinde iki dakika telefonla konuştu; kiminle konuştuğunu söylemedi. Şimdi sana bakarken o iki dakikayı düşünüyor gibi.', 'oku_dogru'],
      [N, 'Selin anneanneyle seni alt kata inerken görmüştü. Bir şey sormadı. Ama gözleri merdivende kaldı. Selin bazı soruları sormaz; tablosuna da yazmaz. Yalnızca bekler.', 'sen_oku'],
      [N, 'Selin bahçenin öbür ucundan gördü: Turgut Dayı erik ağacının arkasında burnunu çekiyordu, sen yanında. Selin grafiğin gri dilimine bir ad yazdı, sonra sildi. Bazı dilimler adsız kalmalı.', 'tdayi_sor'],
      [N, 'Selin üçüncü sayfadaki maddeyi atladığını gördü. Tablosuna bir satır ekledi. Şimdi sana bakarken o satırı okuyor gibi. Ama bir şey demiyor. Onun da sana söylemediği bir şey var; bunu ikiniz de biliyorsunuz.', 'oku_atla'],
      ['selin', 'Bu hafta sonu bekârlığa veda. Benim. Tabloda var. Sevim Hanım istedi, annem istedi, kuzenler istedi. Ben istemiyorum. Ama tabloda var. Ve organizatör sensin. Tabloda o da var.'],
      [N, 'Selin bunu söylerken gülmüyor. Ama gülümsememek için çok çalışıyor. Tablonun on ikinci satırı: “Bekârlığa veda. Organizasyon: {ad}.” Yanında küçük bir not: “Bütçe: yok.”'],
      ['selin', 'Bir şart. Yanlış mesaj yok. Bu ailede herkes bu ay bir gruba yanlış mesaj attı. Babam, Arda, annem, Kemal Bey. Bekârlığa vedamda kimse telefonuna dokunmayacak. Ben de dahil. Özellikle ben.'],
      [N, 'Selin bahçe kapısının kenarına yaslanıyor. Dizüstünü göğsüne bastırıyor. Arkasında erik ağacı, kova, mandal. “Anneannem bugün kâğıdı sana uzattı” diyor. “Bana değil. Bana hiç uzatmaz. Ben hep tablo tutarım, o yüzden. Sen hep... okursun.” Bunu kıskançlıkla söylemiyor. Yorgunlukla söylüyor.'],
      [N, 'Selin’in parmak uçları mürekkepli. Kalem kapağını ısırmaktan dudağının kenarında mavi bir iz var. Çocukken de böyleydi; sınav haftalarında annen onu öyle görünce “ressam olmuş kızım” derdi. Selin ressam olmadı. Ama hâlâ mavi.'],
      [N, 'Selin “özellikle ben” derken sesi bir an titriyor. Sonra kendini toparlayıp tablosunu açıyor. Satırın yanındaki boşluk bekliyor: Tema. Ne yazacaksın?']],
      ipucu: 'Ablanın bekârlığa vedasının biçimini sen seçiyorsun. Ama bir eğlence, bir sessizlik ya da bir sürpriz; her biri Selin’in o gece neyi söyleyip neyi saklayacağını değiştirebilir.',
      choices: [
        { t: '“Karaoke. Eski bir gazinoda. Herkes şarkı söyler, kimse telefona bakmaz.”', to: 'd10', set: 'veda_karaoke', toast: 'Selin tabloya “karaoke” yazdı. Sonra sildi. Sonra yine yazdı.' },
        { t: '“Sakin bir şey. Sadece kadınlar, anneannenin bahçesi, gece.”', to: 'd10', set: 'veda_sakin', guven: { selin: +1 }, toast: 'Selin başını omzuna yasladı. Bir saniye.' },
        { t: '“Sürpriz. Sana hiçbir şey söylemeyeceğim.”', to: 'd10', set: 'veda_surpriz', toast: 'Selin bir kalem kapağını ikiye ısırdı.' }] },

    d10: { tel: { ad: 'Karaca ve Aydın Düğün 💍', tur: 'grup' }, set: 'apartman', mood: 'gece', on: [], son: true, lines: [
      [N, 'Selin tabloya “karaoke” yazıyor. Siliyor. Yine yazıyor. “Ben şarkı söylemem” diyor. “Biliyorum” diyorsun. “O yüzden.” Selin gülüyor. Bu ay ilk kez tablosundan bir şeyi silip yeniden yazdı.', 'veda_karaoke'],
      [N, 'Selin başını omzuna yaslıyor. Bir saniye. “Anneannemin bahçesi” diyor. “Gece. Erik ağacının altı.” Sonra başını kaldırıp ekliyor: “Ev daha satılmadı. Satılmadan önce bir gece orada olalım.”', 'veda_sakin'],
      [N, 'Selin bir kalem kapağını ikiye ısırıyor. “Sürprizlerden nefret ederim” diyor. “Biliyorum” diyorsun. Selin bir süre sana bakıyor. Sonra “Peki” diyor. Selin hayatında ilk kez bir tablo satırını boş bıraktı.', 'veda_surpriz'],
      [N, 'Gece. Moda. Apartmanın kapısının önündesin. Basamak soğuk. Dün gece Ege burada oturmuştu. Bu gece burada kimse yok. Yukarıda üçüncü katın ışığı yanıyor. Dördüncü katın da. Kalorifer borusu susuyor; bugünden sonra da susabilir. Ya da tutanağa geçmiş bir şarkı gibi çalmaya devam eder.'],
      [N, 'Kapının yanındaki ilan panosuna yeni bir kâğıt asılmış. Nebahat Hanım’ın el yazısı, düzgün, eğik: “Olağanüstü toplantı tutanağı.” En altta yeni yöneticinin adı ve imzası. İmzanın yanına biri kurşun kalemle küçük bir ekmek çizmiş. Kimin çizdiğini biliyorsun.'],
      [N, 'Panonun köşesindeki kayıp kedi ilanı sökülmüş. Üç yıl sonra. Yerinde boş bir raptiye. Hasan Efendi bu gece bir şeyi bulduğuna karar vermiş.'],
      [N, 'Telefonun titriyor. Karaca ve Aydın Düğün grubu. Sevim Hanım. Saat on bir. Sevim Hanım gece on birde yazmaz; on birde canlı yayın yapar. Bu bir mesaj. Uzun bir mesaj.'],
      [N, '“Canlarım. Bugün eve Almanya’dan bir zarf geldi. Ege’nin adına. Açmamam gerekirdi ama açtım, anneyim. İçinde bir belge var. Ege işinden istifa etmiş. Üç hafta önce. Berlin’deki evini kapatmış. Bana söylemedi. Kimseye söylemedi.”'],
      [N, 'Altında bir fotoğraf. Almanca bir mektup, mutfak masasının üstünde, bir çay bardağının yanında. Fotoğrafın köşesinde Sevim Hanım’ın çubuğunun ucu.'],
      [N, 'Altında bir mesaj daha: “Ege şu an evde değil. Telefonunu açmıyor. Biri biliyorsa bana söylesin. Yalvarırım. Bu sefer yayın yok. Sadece anneyim.”'],
      [N, 'Ege sana dün gece söylemişti. Kimseye söylemediğini söylemişti. Şimdi grupta yirmi iki kişi biliyor. Telefonun avucunda. Grubun en altında bir satır beliriyor: “Selin yazıyor.” Sonra kayboluyor. Sonra “Onur yazıyor.” Sonra kayboluyor.'],
      [N, 'Sonra özelden bir mesaj. Ege. Tek satır. “Annem zarfı açmış. Ben kuzguncukta, iskeledeyim. Sen bilen tek kişisin. Gelir misin? Gelmezsen anlarım. Görüldü atarsan da anlarım.”'],
      [N, 'Merdivenden ayak sesi geliyor. Arda. Elinde telefonu. Arkasında, bir kat yukarıda, Defne’nin terlikleri. Arda sana bakıyor: Gidecek misin? Yukarıdan, ince bir ses, Alaz’dan bir mesaj bildirimi daha. Açmıyorsun. Henüz.'],
      [N, 'Arda basamağa, yanına oturuyor. “Kuzguncuk’a son otobüs on bir buçukta” diyor. “Bilmen için.” Sonra kalkıp yukarı çıkıyor. Merdivenin başında duruyor, dönmeden ekliyor: “Ben olsam giderdim. Ama ben boruya vuran adamım. Bana bakma.”']],
      gelecek: 'Ege’nin sırrı iki ailenin grubuna düştü. Bu hafta sonu Selin’in bekârlığa vedası var ve organizatör sensin. Ama önce bu gece: Kuzguncuk iskelesinde biri bekliyor.' }
  }
};
