import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 4: "TostLab’den Teklif Var"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/DUKKAN_KANON.md
// Mekânlar: ofis (TostLab, Maslak), kafe, sokak.
// KARAKTERLER: riza, tuncay, sevgul, emre, melis, cansu, kerem.
// Okunan önceki bayraklar: k3_kart_al / k3_kart_yirt / k3_kart_riza, k2_menu_avokado, k2_emre_al, k3_yorum_incele, kerem_yardim.
// Büyük kararlar: k4_melis_git / k4_melis_sus (d2, süreli), k4_riza_anlat / k4_riza_sakla (d3).
// Sonraki bölümlerin okuduğu küçük bayraklar: kerem_gec, g4_tuzak.

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  gorevler: [
    { id: 'd4_teklif', ad: 'Teklif günü', alt: 'Makine yandı, TostLab Maslak’ta bekliyor, mahallede satış dedikodusu var. Hem dükkânı hem Rıza Dayı’yı ayakta tut.',
      adimlar: [{ id: 'makine', ad: 'Makinesiz sabahı kurtar' }, { id: 'rakam', ad: 'Teklifin rakamını öğren' }, { id: 'riza', ad: 'Rıza Dayı’yı karanlıkta bırakma' }, { id: 'tuzak', ad: 'Denetimden önce dükkânı tara' }], gerek: 3,
      odul: { guven: { riza: +1 }, not: 'Rıza Dayı sana daha çok güveniyor · sezon ipucu: dükkânın arka kapısının anahtarı kimde?' } },
    { id: 'd4_yan', ad: 'Melis’in kararı', yan: true, alt: 'Melis aylardır bir istifa mektubunu taslakta tutuyor.',
      adimlar: [{ id: 'melis', ad: 'Melis’le sözleş' }, { id: 'asansor', ad: 'Asansörde Melis’e bir yol göster' }], gerek: 2,
      odul: { guven: { melis: +1 }, not: 'Melis bunu beğendi.' } }],
  onceki: [
    ['Kuyruk köşeyi döndü, kaşar bitti, Sevgül Teyze kuyruğu yönetti.'],
    ['Sahte yorumların peşine düştün. Hepsi gece 03.12’de açılmış hesaplardı.', 'k3_yorum_incele'],
    ['Sahte yorumları görmezden geldin.', 'k3_yorum_bosver'],
    ['TostLab’den Cansu’nun kartını cebine koydun.', 'k3_kart_al'],
    ['Cansu’nun kartını gözünün önünde yırttın.', 'k3_kart_yirt'],
    ['Cansu’nun kartını Rıza Dayı’ya verdin. Çay ocağının ayağının altına girdi.', 'k3_kart_riza'],
    ['Gece kırk yıllık tost makinesi yandı. Arka kapının sürgüsü açıktı.']],
  nodes: {
    g4soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Maslak’ta bir binanın yirminci katı baştan sona turuncu: duvarlar, koltuklar, fincanlar, hatta asansörün düğmeleri.'],
      [N, 'Toplantı odasının ekranında bir slayt açık. Bıyıklı bir dedenin yüzü çizgi film gibi çizilmiş ve bir tost paketinin üstüne basılmış.'],
      [N, 'Paketin altında büyük harflerle “Rıza’nın Klasikleri” yazıyor. Bu dedeye kimse sormamış.']],
      next: 'd0' },

    d0: { set: 'kafe', mood: 'safak', bolum: 'Bölüm 4 · TostLab’den Teklif Var', on: ['riza', 'sevgul'], lines: [
      [N, 'Sabah beş buçuk. Kuyrukta seksen kişi var; birileri gece gelip kaldırıma üç küçük çadır kurmuş, biri termostan herkese çay dağıtıyor.'],
      [N, 'Kapının önünde iki kasa ekmek duruyor. Üstünde Şenol Usta’nın notu var: “Yüz tane. Kuyruk benim kapıma değmesin.”', 'firin_anlasma'],
      [N, 'Fırının önüne Şenol Usta bir zincir germiş; kuyruk fırının kapısında kesilip yola taşıyor.', 'firin_ters'],
      [N, 'Makine tezgâhın üstünde kapkara duruyor. Rıza Dayı gece eve gitmemiş, taburesinde battaniyeye sarılı uyuyakalmış.'],
      [N, 'Seni görünce doğruluyor ve hiçbir şey söylemeden makineye bakıyor. Bıyığı titriyor.'],
      ['sevgul', 'Kuyruktakilere ne diyeceksin? Tost yok mu diyeceksin? Bu kalabalık “tost yok” lafını anlamaz.'],
      [N, 'Makinesiz tost yapmanın iki yolu var: karşıdaki ızgara ya da ocakta tava. Bir de üçüncü yol var: kepengi indirip herkesi eve göndermek.']],
      ipucu: 'Bugün kim sana el uzatırsa, ilerde sen de ona uzatacaksın.',
      choices: [
        { t: 'Karşıya geç: “Tuncay abi, ızgaranı bir sabahlığına ödünç verir misin?”', to: 'd0b', set: 'makine_tuncay', guven: { mahalle: +1 }, adim: 'd4_teklif.makine' },
        { t: 'Ocağı yak, iki tava al: “Rıza Dayı, eski usulü göster bana.”', to: 'd0b', set: 'makine_tava', guven: { riza: +2 }, adim: 'd4_teklif.makine' },
        { t: 'Kuyruğa çık: “Bugün kapalıyız. Makine yandı. Herkese yarın bir çay borcumuz var.”', to: 'd0b', set: 'makine_kapat', guven: { kasa: -1 } }] },

    d0b: { set: 'kafe', on: ['tuncay', 'riza', 'emre'], lines: [
      [N, 'Tuncay ızgarasının yarısını boşaltıp bir köşesini sana ayırıyor. “Kokoreç kokacak ama” diyor. “Kimse şikâyet etmez, kokoreç kokan tost çok satar.”', 'makine_tuncay'],
      [N, 'Sabah boyunca iki dükkân aynı ızgarada çalışıyor. Tuncay’ın kepçesiyle senin maşan bir kez çarpışıyor, ikiniz de gülüyorsunuz.', 'makine_tuncay'],
      [N, 'Rıza Dayı ocağın başına geçip iki tavayı yağlıyor. Ekmeği tavaya bastırırken ağırlık olarak bir dökme demir ütü kullanıyor; ütü annesinden kalma.', 'makine_tava'],
      ['riza', 'Seksen dörtten önce makine yoktu. Annem böyle yapardı, kaşarı ütünün ağırlığı eritir. Bak, öğren.', 'makine_tava'],
      [N, 'Kuyruk söylenerek dağılıyor. Termoslu adam çadırını toplarken “Yarın yine geliriz” diyor. Kasada sıfır var, ama kimse küsmüş görünmüyor.', 'makine_kapat'],
      ['emre', 'Patron, bunu yayına koysam mı? “Makine yandı ama kepenk açık.” İnsanlar böyle hikâyeleri sever.', 'k2_emre_al'],
      [N, 'Öğlene doğru Rıza Dayı makinenin fişini gösteriyor. Kablonun plastiği fişin dibinden soyulmuş; yanık değil, jilet gibi düzgün bir kesik.'],
      ['riza', 'Bu kablo kendi kendine soyulmaz yeğenim. Biri bunu bıçakla açmış.']],
      next: 'd0c' },

    d0c: { set: 'kafe', on: ['riza'], lines: [
      [N, '“Kim yapar böyle bir şeyi?” diye soruyorsun. Rıza Dayı cevap vermiyor, makinenin soğumuş kapağını okşuyor.'],
      ['riza', 'Bu makineyi seksen dörtte Almanya’dan getirttim. Bir arkadaşım gurbetçiydi, bavulunda getirdi. Gümrükte tost makinesi diye kimse inanmadı.'],
      ['riza', 'Kırk yıl, bir kere bozulmadı. Bir kere bile. Hikmet’le ayrıldığımız gün bile çalıştı.'],
      [N, 'Telefonunda Cansu’dan bir mesaj var: “Yarın saat onda bekliyoruz. Makinenizi duyduk, çok üzüldük. Bir çözümümüz olabilir.”', 'k3_kart_al'],
      [N, 'Telefonunda Melis’ten bir mesaj var: “Cansu kartını yırttığın hâlde beni aradı. Yarın onda Maslak’ta bekliyormuş. Makineyi de biliyor.”', 'k3_kart_yirt'],
      [N, 'Çay ocağının ayağının altındaki kart Rıza Dayı’nın gözüne çarpıyor. Kartı çekip çıkarıyor, ocak yeniden sallanmaya başlıyor.', 'k3_kart_riza'],
      ['riza', 'Git dinle. Ben gitmem, kızarım. Sen git, dinle, gel bana anlat. Söz ver, anlat.', 'k3_kart_riza'],
      [N, 'Makinenin yandığını mahalleden başka kimse bilmiyordu. TostLab ise biliyor.']],
      next: 'd0e' },

    d0e: { set: 'kafe', on: ['riza'], lines: [
      [N, 'Öğleden sonra rezidanstaki kadın yine geliyor. Bu kez yanında koluna girmiş yaşlı bir kadın var.'],
      [N, 'Tahtadaki avokado yazısına bakıyor ama makine yok. “Tavada da olur mu?” diye soruyor. Annesi ise tahtanın en üstündeki kaşarlıya bakıyor.', 'k2_menu_avokado'],
      [N, '“Annemi getirdim” diyor. “Necla. Sevgül Hanım’ın sözü üstüne.” Necla Hanım tahtadaki kırk yıllık el yazısını parmağıyla izliyor.', 'k2_menu_klasik'],
      [N, 'Necla Hanım tezgâha eğilip fısıldıyor: “Rıza’nın makinesi mi yandı? Bizim evde seksenlerden kalma bir tost makinesi var. Kimse kullanmıyor.”'],
      [N, 'Rıza Dayı taburesinden doğruluyor. “Necla?” diyor. “Sen o makineyi benden almıştın. Doksan birde.”']],
      ipucu: 'Necla Hanım’ın kızı rezidansta oturuyor. Ona ne sorduğun, oradaki kapıları açabilir.',
      choices: [
        { t: '“Getirin Necla Hanım. Bugün makinemiz olsun.”', to: 'd0f', set: 'necla_makine', guven: { mahalle: +1 } },
        { t: '“Sağ olun, tavayla idare ediyoruz. Rıza Dayı’nın usulü.”', to: 'd0f', set: 'necla_tesekkur', guven: { riza: +1 } },
        { t: 'Kızına dön: “Rezidansta başka kimler sabah tost arıyor?”', to: 'd0f', set: 'necla_rezidans', guven: { kasa: +1 } }] },

    d0f: { set: 'kafe', on: ['riza'], lines: [
      [N, 'Yarım saat sonra makine bir alışveriş arabasıyla geliyor. Kapağı biraz yamuk kapanıyor ama ısınıyor.', 'necla_makine'],
      [N, 'Necla Hanım başını sallıyor. “Annen de böyle yapardı Rıza” diyor ve tavadaki tosta uzun uzun bakıyor.', 'necla_tesekkur'],
      [N, 'Kadın telefonunu çıkarıp sitenin grubuna yazıyor. Akşama kadar rezidanstan on iki sipariş geliyor, hepsi kaşarlı.', 'necla_rezidans'],
      [N, 'Necla Hanım çıkarken Rıza Dayı’nın elini tutuyor. Rıza Dayı onu kapıya kadar geçiriyor, bastonu koltuğunun altında.']],
      next: 'g4sohbet' },

    g4sohbet: { set: 'kafe', mood: 'gece', on: ['riza'], lines: [
      [N, 'Gece yarısı telefonun titriyor. Melis yazıyor; altı yıl aynı asansörde susup durdunuz, şimdi gece yarısı yazışıyorsunuz.']],
      ipucu: 'Melis yarın seninle gelmeye hazır. Ama yanında kimin durduğunu bilmek istiyor.',
      oyun: { tur: 'sohbet', kim: 'melis', soru: 'Melis yarın için yazıyor.', akis: [
        ['melis', 'yarın Maslak’a geliyorum seninle. lobide buluşalım'],
        ['melis', 'takım elbise mi giyeyim önlük mü 😅'],
        { secenek: [
          { t: 'Önlük. Kaşar lekeli olanı.', y: 1, cevap: [['melis', 'tamam. yirminci kat turuncuymuş, leke kaybolur']] },
          { t: 'Takım elbise. Ciddi görünelim.', y: 0, cevap: [['melis', 'peki. ama içime önlüğü giyerim']] }] },
        ['melis', 'bir şey soracağım. teklif iyiyse kabul edecek misin?'],
        { secenek: [
          { t: 'Bilmiyorum. Ama Rıza Dayı’ya sormadan hiçbir şey imzalamam.', y: 1, cevap: [['melis', 'iyi. ben de yanında olurum o zaman']] },
          { t: 'Para paradır Melis.', y: -1, cevap: [['melis', 'haklısın. sabah görüşürüz']] }] }] },
      choices: [
        { t: 'Melis’le yarın için sözleştin.', to: 'd1', sonuc: 'iyi', adim: 'd4_yan.melis', set: 'g4_melis_hazir', guven: { melis: +1 } },
        { t: 'Melis’e para paradır dedin.', to: 'd1', sonuc: 'kotu', set: 'g4_melis_tek' },
        { t: 'Melis’le kısa yazıştın.', to: 'd1', set: 'g4_melis_tek' }] },

    d1: { set: 'ofis', on: ['cansu', 'melis'], lines: [
      [N, 'Maslak. Altı yıl her sabah turnikesinden geçtiğin binanın lobisindesin; ama bu kez yaka kartın yok, güvenliğe misafir kartı için kimlik bırakıyorsun.'],
      [N, 'Melis lobide iki kahveyle bekliyor. Önlüğü takım elbisesinin altına giymiş; ceketin kenarından bir kaşar lekesi görünüyor.', 'g4_melis_hazir'],
      [N, 'Melis lobide telefonuna bakarak bekliyor. Seni görünce başıyla selam verip asansöre yürüyor.', 'g4_melis_tek'],
      [N, 'Yirminci katta Cansu’nun odası cam duvarlı. Masada çikolata, maden suyu ve hiç kullanılmamış görünen bir tost makinesi var.'],
      ['cansu', 'Hoş geldiniz! Hemen konuya gireyim. Bir buçuk milyon lira. Dükkânın devri, kira sözleşmesi bizde, siz de marka yüzü olarak kalırsınız.'],
      [N, 'Ekranda soğuk açılıştaki slayt beliriyor: Rıza Dayı’nın çizgi film yüzü bir tost paketinin üstünde.'],
      ['cansu', 'Rıza Bey’in yüzü Türkiye’nin her yerinde olacak. Kırk yıllık emeğe saygı, bir de büyüme. Herkes kazanır.'],
      [N, 'Melis masanın altından dizini dürtüyor. Bir rakamın yanında küçük harflerle bir dipnot var ve kimse onu okumanı istemiyor.']],
      ipucu: 'Rakamın kendisi büyük. Asıl hikâye dipnotta.',
      choices: [
        { t: '“Rakamları konuşalım. Bir buçuk milyon peşin mi, taksit mi? Hikmet Bey’le ne konuştunuz?”', to: 'd1b', set: 'teklif_rakam', guven: { kasa: +1, melis: +1 }, adim: 'd4_teklif.rakam' },
        { t: '“Emekli tostu ne olacak? Otuz lira mı kalacak?”', to: 'd1b', set: 'teklif_emekli', guven: { mahalle: +1, riza: +1 } },
        { t: 'Kalk: “Rıza Dayı’nın yüzü bir tost paketi değil.” Odadan çık.', to: 'd1b', set: 'teklif_kalk', guven: { riza: +1, kasa: -1, turuncu: -1 } }] },

    d1b: { set: 'ofis', on: ['cansu', 'melis'], lines: [
      [N, 'Cansu gülümseyip dipnotu açıyor: yüzde yirmisi peşin, gerisi üç yılda, ciro hedefine bağlı. Kira sözleşmesi ise “zaten görüşülüyor”.', 'teklif_rakam'],
      ['melis', 'Zaten görüşülüyor mu? Hikmet Bey’le mi? Biz daha kirayı bile konuşmadık.', 'teklif_rakam'],
      ['cansu', 'Emekli tostu mu? Harika bir hikâye. “Retro fiyat günü” yaparız, ayda bir gün. Diğer günler yüz yirmi.', 'teklif_emekli'],
      [N, 'Ayağa kalkıp kapıya yürüyorsun. Cansu arkandan sesleniyor: “Teklif masada! Bir hafta!” Melis bir saniye duraksıyor, sonra peşinden geliyor.', 'teklif_kalk'],
      [N, 'Cansu teklif dosyasını Melis’e uzatıyor. Kapağında TostLab’in logosu, içinde Feriköy’ün haritası var ve dükkânın köşesi turuncuyla işaretlenmiş.'],
      [N, 'Haritada senin dükkânın yanındaki dükkân da işaretli: Tuncay Kokoreç.']],
      next: 'd1c' },

    d1c: { set: 'ofis', on: ['melis'], lines: [
      [N, 'Asansöre yürürken cam duvarlı bir toplantı odasının önünden geçiyorsunuz. İçeride kimse yok, ama beyaz tahta silinmemiş.'],
      [N, 'Tahtada Feriköy’ün kabaca çizilmiş bir krokisi var. Senin köşene bir yıldız konmuş, yanına küçük harflerle “saha: O., gece” yazılmış.'],
      ['melis', 'Gece mi? Gece ne işleri var bizim sokakta?'],
      [N, 'Koridorun ucunda bir asistan size doğru geliyor. Elinde bir dosya, yüzünde kibar bir gülümseme var.']],
      ipucu: 'Bu tahta yarın silinmiş olabilir. Neyi yanına alacağına şimdi karar ver.',
      choices: [
        { t: 'Telefonunu çıkar, tahtanın fotoğrafını çek.', to: 'd1d', set: 'tahta_foto' },
        { t: 'Asistana doğrudan sor: “Saha O. kim?”', to: 'd1d', set: 'tahta_sor' },
        { t: 'Melis’e bakıp başınla tahtayı göster. Bir şey yapma.', to: 'd1d', set: 'tahta_bos', guven: { melis: +1 } }] },

    d1d: { set: 'ofis', on: ['melis'], lines: [
      [N, 'Deklanşörün sesi kapalı ama elin titriyor. Asistan yanınıza geldiğinde telefon çoktan cebinde.', 'tahta_foto'],
      [N, 'Asistanın gülümsemesi bir an donuyor. “Saha ekibimiz” diyor. “Gece envanter sayarlar.” Sonra kapıyı kapatıp tahtanın önüne geçiyor.', 'tahta_sor'],
      [N, 'Melis tahtaya bir kez daha bakıp gözlerini kapatıyor. Asansöre binince “Ezberledim” diye fısıldıyor.', 'tahta_bos'],
      [N, 'Asistan sizi asansöre kadar geçiriyor ve kapı kapanana kadar orada bekliyor.']],
      next: 'd2' },

    d2: { set: 'ofis', on: ['melis'], sure: 12, soru: 'Melis’e ne diyeceksin?', lines: [
      [N, 'Asansör on dokuzuncu katta duruyor. Kapı açılınca karşında mavi kravatlı, gümüş saatli eski müdürün Selçuk Bey beliriyor.'],
      [N, 'Selçuk Bey kocaman gülümsüyor. “Tost dükkânı açmışsın, duydum” diyor. “Cesaret! Biz de burada sinerjiyle idare ediyoruz.”'],
      [N, 'Sonra Melis’e dönüyor: “Melis, saat ikideki sunum hazır mı? Sinerji slaytını güncelledin mi?” Melis’in yüzünden bir şey geçip gidiyor.'],
      ['melis', 'Hazır Selçuk Bey. Taslaklarda.'],
      [N, 'Melis telefonuna bakıyor. Ekranda “Taslaklar” klasörü açık, en üstte tarihi altı ay önce olan bir e-posta var: “Konu: İstifa.”'],
      [N, 'Asansör kapısı kapanmak üzere. Melis sana bakıyor; bir şey söylemeni bekliyor ya da söylememeni.']],
      ipucu: 'Bu Melis’in kararı. Ama sen ne dersen onu yıllarca hatırlayacak.',
      choices: [
        { t: '“Gönder Melis. Ben gönderdim, bak hâlâ yaşıyorum.”', to: 'd2b', set: 'k4_melis_git', guven: { melis: +2 }, adim: 'd4_yan.asansor',
          buyuk: 'Melis istifa mektubunu gönderdi. Bunu sana borçlu.' },
        { t: 'Bir şey söyleme. Bu onun kararı.', to: 'd2b', set: 'k4_melis_sus', varsayilan: true,
          buyuk: 'Sustun. Melis plazada kaldı.' }] },

    d2b: { set: 'sokak', on: ['melis', 'sevgul'], lines: [
      [N, 'Melis bir saniye ekrana bakıyor ve “Gönder” tuşuna basıyor. Selçuk Bey’in telefonu cebinde titriyor. Asansör kapısı kapanırken yüzündeki gülümseme donup kalıyor.', 'k4_melis_git'],
      ['melis', 'Ne yaptım ben? Kredi kartı borcum var. Annemin kirası var. Ne yaptım?', 'k4_melis_git'],
      [N, '“Öğle yemeğini artık Feriköy’de yersin” diyorsun. Melis bir ağlıyor, bir gülüyor, asansörün aynasında rimelini siliyor.', 'k4_melis_git'],
      [N, 'Melis telefonunu cebine koyuyor. “Sunuma yetişmem lazım” diyor ve kapı kapanmadan asansörden inip Selçuk Bey’in yanına geçiyor. Kapı kapanırken sana el sallıyor.', 'k4_melis_sus'],
      [N, 'Metroyla Feriköy’e dönüyorsun. Kırk dakika boyunca camdan dışarı bakıp teklifin rakamlarını kafanda çeviriyorsun.'],
      [N, 'Dükkânın önüne geldiğinde Sevgül Teyze taburesinde değil, ayakta. Bastonunu sallayarak sana doğru geliyor.'],
      ['sevgul', 'Doğru mu? Dükkân satılıyor mu? Grup yıkılıyor, herkes beni arıyor!']],
      next: 'd2c' },

    d2c: { set: 'sokak', on: ['sevgul'], tel: { ad: 'Feriköy Esnaf', tur: 'grup' }, lines: [
      ['tuncay', 'ARKADAŞLAR HABERİ GÖRDÜNÜZ MÜ RIZA ABİNİN YERİ SATILIYORMUŞ'],
      ['sevgul', 'Yalan. Ben dün oradaydım. Kimse bir şey satmıyor.'],
      ['tuncay', 'Haber sitesi yazmış. TostLab Feriköy’e geliyor diye. Rıza’nın Yeri’nin yerine.'],
      [N, 'Manav Hilmi bir kızgın yüz, eczacı Nermin Hanım bir soru işareti gönderiyor. Biri haberin linkini paylaşıyor.'],
      [N, 'Haberin fotoğrafında dükkânın tabelası, kepengi ve köşedeki tahta tabure var. Fotoğrafı dün sabah kuyrukta biri çekmiş.'],
      ['sevgul', 'Rıza gördü mü bunu? Rıza’ya kimse göstermesin!']],
      next: 'd3' },

    d3: { set: 'sokak', on: ['riza', 'sevgul', 'tuncay'], soru: 'Rıza Dayı’ya ne kadarını anlatacaksın?', lines: [
      [N, 'Rıza Dayı taburesinde, elinde telefon. Gözlüğünü takmış, haberi parmağıyla yavaş yavaş kaydırıyor.'],
      [N, 'Arkada mahallenin kadınları birikmiş. Tuncay karşı kaldırımda kollarını kavuşturmuş bekliyor.'],
      ['riza', 'Satıyor muyuz yeğenim? Bana sormadan mı satıyoruz?'],
      [N, 'Sesi sakin, ama telefonu tutan eli titriyor. Doktor “heyecan yok” demişti.'],
      [N, 'Ona her şeyi anlatırsan slaytı, yüzünü, haritayı da anlatman gerekecek. Anlatmazsan bir süre daha sakin kalır.']],
      ipucu: 'Rıza Dayı’nın kalbi zayıf. Ama yalanı da sevmez.',
      choices: [
        { t: 'Her şeyi anlat: bir buçuk milyon, slayt, paketin üstündeki yüzü, harita.', to: 'd3b', set: 'k4_riza_anlat', guven: { riza: +2 }, adim: 'd4_teklif.riza',
          buyuk: 'Rıza Dayı’ya her şeyi anlattın. Artık ikiniz birlikte biliyorsunuz.' },
        { t: '“Haber yalan dayı. Hiçbir şey kabul etmedim.” Fazlasını söyleme.', to: 'd3b', set: 'k4_riza_sakla', guven: { riza: -1 },
          buyuk: 'Rıza Dayı’dan bir şey sakladın. Bir gün öğrenecek.' }] },

    d3b: { set: 'sokak', on: ['riza', 'sevgul'], lines: [
      [N, 'Anlattıkça Rıza Dayı’nın yüzü önce kızarıyor, sonra sararıyor. Slaytı anlattığında gülmeye başlıyor; Sevgül Teyze korkuyla bastonuna sarılıyor.', 'k4_riza_anlat'],
      ['riza', 'Bıyığımı mı çizmişler? Bari doğru çizselerdi. Benim bıyığım sola kıvrıktır, sağa değil.', 'k4_riza_anlat'],
      ['riza', 'Satmayacağız. Ama onlar da vazgeçmeyecek. Sen bana söz ver, her şeyi böyle anlatacaksın.', 'k4_riza_anlat'],
      [N, 'Rıza Dayı başını sallayıp telefonu Sevgül Teyze’ye veriyor. Ama vermeden önce haberin fotoğrafına, köşedeki tabureye bir kez daha bakıyor.', 'k4_riza_sakla'],
      ['riza', 'Tamam. Sana inanıyorum. İnanmak zorundayım, başka kimim var?', 'k4_riza_sakla']],
      next: 'd3c' },

    d3c: { set: 'sokak', on: ['riza', 'sevgul'], lines: [
      [N, 'Eczacı Nermin Hanım elinde tansiyon aletiyle karşıdan geçiyor. Sevgül Teyze onu haberin yarısında aramış.'],
      ['riza', 'Ben hasta değilim Nermin. Kolumu kimseye vermem. Kırk yıl kimseye vermedim.'],
      [N, 'Rıza Dayı kolunu göğsüne bastırıp taburesinde geriye yaslanıyor. Nermin Hanım aleti dizine koyup sana bakıyor.'],
      ['sevgul', 'Bu adam inattır. Ya sen ikna edersin ya da ben taburemi geri isterim.']],
      ipucu: 'Rıza Dayı’nın kalbini bu sokakta en iyi Nermin Hanım biliyor. Bugün ölçülmezse yarın kimse bilmeyecek.',
      choices: [
        { t: '“Dayı, kolunu uzatırsan bu akşam emekli tostunu ben ısmarlarım.”', to: 'd3d', set: 'tansiyon_olc', guven: { riza: +1 } },
        { t: 'Gülerek Sevgül Teyze’ye dön: “Teyze, tabure senin. Dayı ayakta otursun.”', to: 'd3d', set: 'tansiyon_olc', guven: { mahalle: +1 } },
        { t: '“Nermin Hanım, sağ olun. Dayım istemiyorsa zorlamayalım.”', to: 'd3d', set: 'tansiyon_yok', guven: { riza: +1 } }] },

    d3d: { set: 'sokak', on: ['riza', 'sevgul'], lines: [
      [N, 'Rıza Dayı söylene söylene kolunu uzatıyor. Alet uzun süre vızıldıyor; Nermin Hanım rakamı okuyunca dudaklarını büzüyor: on yedi.', 'tansiyon_olc'],
      [N, 'Nermin Hanım rakamı bir kâğıda yazıp Rıza Dayı’nın gömlek cebine koyuyor. “Yarın yine ölçeceğim” diyor. Rıza Dayı cevap vermiyor.', 'tansiyon_olc'],
      [N, 'Nermin Hanım aletini kutusuna koyuyor. Giderken Sevgül Teyze’ye bir şey fısıldıyor; Sevgül Teyze başını sallıyor, yüzü gergin.', 'tansiyon_yok'],
      [N, 'Öğleden sonra beyaz zabıta arabası geliyor. Bugün güzergâhı burası değil, yine de Kerem iniyor; kasketini çıkarıp doğruca içeri giriyor.']],
      next: 'd4' },

    d4: { set: 'kafe', on: ['kerem', 'sevgul'], lines: [
      [N, 'Kerem tezgâha yaslanıp sesini alçaltıyor. Sevgül Teyze taburesinden kulak kabartıyor.'],
      ['kerem', 'Bunu size söylememem lazım. Bu sabah belediyeye bir ihbar geldi. Gıda işletmesinde fare.'],
      ['kerem', 'Fotoğraf da var. Tezgâhın altında bir fare. Yarın sabah dokuzda tarım müdürlüğüyle ortak denetim var.'],
      [N, 'Fotoğrafı telefonundan gösteriyor: senin tezgâhının altı, beyaz duvarın dibindeki köşe tuğlası. Ama sen dün akşam orayı silerken fare görmedin.'],
      ['kerem', 'İhbarın geldiği e-posta adresi bir şirket alan adından. Adını söyleyemem. Turuncu bir logosu var, o kadarını söyleyebilirim.', 'kerem_yardim'],
      [N, 'Kerem kasketini yeniden takıyor ama kapıya yürümüyor. Söylemek istediği bir şey daha var gibi.']],
      ipucu: 'Kerem kuralı esnetti. Ondan daha fazlasını istersen ne olacak?',
      choices: [
        { t: '“Kerem, bu gece dükkânın önünden geçer misin? Güzergâhında değil ama, bir kere.”', to: 'd4b', set: 'kerem_gec', guven: { kerem: +2 } },
        { t: '“Teşekkür ederim Kerem. Bunu unutmam.” Sadece dinle.', to: 'd4b', set: 'kerem_dinle', guven: { kerem: +1 } },
        { t: '“Kerem, ihbarı kim yaptı? Söyle, yemin ederim kimseye demem.”', to: 'd4b', set: 'kerem_sor', guven: { kerem: -1 } }] },

    d4b: { set: 'kafe', on: ['kerem', 'riza'], lines: [
      [N, 'Kerem bir süre yere bakıyor. “Gece ikide nöbetim bitiyor” diyor. “Eve giderken yolum buradan geçebilir. Resmî değil.”', 'kerem_gec'],
      [N, 'Kerem başını sallayıp çıkıyor. Kapıda durup “Fare kendiliğinden gelmez” diyor. “Getirilir.”', 'kerem_dinle'],
      [N, 'Kerem’in yüzü kapanıyor. “Bunu sormamalıydınız” diyor. “Size zaten fazlasını söyledim.” Arabasına binip gidiyor.', 'kerem_sor'],
      [N, 'Necla Hanım’ın makinesi tezgâhın köşesinde duruyor; öğleden beri on iki tost çıkardı, kapağı hâlâ yamuk kapanıyor.', 'necla_makine'],
      [N, 'Akşam Bayram Usta’nın kuzeninden ikinci el bir makine geliyor. Rıza Dayı eğilip kokluyor, fişe takıyor. Makine ısınıyor ama ilk tostu biraz soluk çıkıyor.'],
      ['riza', 'Kaşarı tanımıyor. Ama öğrenir. Makineler de insanlar gibi, öğrenir.'],
      [N, 'Rıza Dayı eve gidiyor. Sen kepengi indirip içeride kalıyorsun; sabah dokuza kadar her köşeye bakman gerekiyor.']],
      next: 'd4e' },

    d4e: { set: 'kafe', mood: 'gece', on: ['tuncay'], lines: [
      [N, 'Gece on birde kepengin altından bir tıkırtı geliyor. Tuncay eğilip başını uzatıyor; elinde iki bardak çay var.'],
      ['tuncay', 'Bugün Maslak’a gittin, duydum. Sevgül her şeyi duyar. Ne dediler? Benim adım da geçti mi?'],
      [N, 'Melis’in bıraktığı dosya tezgâhın üstünde. Haritada Tuncay’ın dükkânı da kırmızıyla işaretli.']],
      ipucu: 'Tuncay bu sokağı senden çok daha uzun zamandır biliyor. Ona ne kadar anlatırsan o da o kadar bakar.',
      choices: [
        { t: 'Haritayı aç, göster: “Abi, senin dükkân da listede.”', to: 'd4f', set: 'tuncay_harita', guven: { mahalle: +1 } },
        { t: '“Yok abi, yalnızca bizi konuştular.”', to: 'd4f', set: 'tuncay_saklama', guven: { kasa: +1 } },
        { t: '“Abi, bu gece arka sokağa bir göz kulak olur musun?”', to: 'd4f', set: 'tuncay_nobet', guven: { mahalle: +1 } }] },

    d4f: { set: 'kafe', mood: 'gece', on: ['tuncay'], lines: [
      [N, 'Tuncay haritaya uzun süre bakıyor. Kırmızı daireyi parmağıyla bastırıp “Burası babamın yeriydi” diyor. Çayını içmeden bırakıyor.', 'tuncay_harita'],
      [N, 'Tuncay başını sallıyor ama gözü tezgâhtaki dosyada. “Peki” diyor. “Bir şey olursa söylersin.”', 'tuncay_saklama'],
      [N, 'Tuncay bıyığını sıvazlıyor. “Üçe kadar ciğer temizlerim zaten” diyor. “Arka pencerem avluya bakar.”', 'tuncay_nobet'],
      [N, 'Tuncay karşıya dönüyor. Çay bardakları tezgâhta, paspas kovası seni bekliyor.']],
      next: 'g4ara' },

    g4ara: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Gece yarısını geçiyor. Paspas kovası yanında, bez elinde, Kerem’in gösterdiği fotoğraf aklında.'],
      [N, 'Sabah dokuzda denetim var. Her yere bakman gerekiyor: fare değilse bile fareyi kimin getireceğine dair bir iz bulmalısın.']],
      ipucu: 'Fotoğraftaki fare beyaz duvarın dibindeydi, köşe tuğlasının yanında. Ama fareyi bir yere bırakmak için önce bir yer hazırlamak gerekir.',
      oyun: { tur: 'ara', soru: 'Denetimden önce dükkânı tara.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tezgah', ad: 'Gri sandalyenin altı', t: 'Gri sandalyenin altında, poşete sarılı turuncu plastik bir fare kapanı var. İçinde bir parça peynir; kaşar bile değil, beyaz peynir.' },
          { yer: 'duvar', ad: 'Duvarın dibi', t: 'Beyaz duvarın dibinde, fotoğraftaki köşe tuğlasının yanında yeni sıvanmış küçük bir delik var. Sıva daha kurumamış, parmağın iz bırakıyor.' },
          { yer: 'raf', ad: 'Asma kattaki masa', bos: true, t: 'Asma kattaki masada kırk yıllık bir lokum kutusu. İçinde fare yok, sadece Nuri Bey’in lokumları.' },
          { yer: 'menu', ad: 'Askılık', bos: true, t: 'Askılığın tepesinde kırk yılın tozu birikmiş. Fare yok ama sabah denetçi hapşırabilir; siliyorsun.' },
          { yer: 'tabure', ad: 'Kanepe', bos: true, t: 'Kanepenin minderleri arasında Sevgül Teyze’nin unuttuğu gözlük kılıfı. Sabah sorar, kenara koyuyorsun.' }],
        sonucMetni: { tamam: 'Turuncu kapan ve taze sıva. Biri bu dükkânda fareye yer hazırlamış.', eksik: 'Dükkân parlıyor ama içinde bir şey sana rahat vermiyor.' } },
      choices: [
        { t: 'Dükkânda bir tuzak buldun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_tuzak', adim: 'd4_teklif.tuzak' },
        { t: 'Dükkânı temizledin ama bir şey bulamadın.', to: 'g4ara_kotu', set: 'g4_temiz_ama' }] },

    g4ara_iyi: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Kapanı poşetiyle birlikte buzdolabının üstüne koyup fotoğrafını çekiyorsun. Turuncu, tıpkı yirminci katın rengi.'],
      [N, 'Bir tesadüf olabilir. Turuncu bir fare kapanı ucuz bir şey, her hırdavatçıda var. Ama bu dükkânda daha önce hiç olmadı.'],
      [N, 'Kepengin dışında bir ayak sesi duyuyorsun. Durup bekliyorsun. Ayak sesi de duruyor.']],
      next: 'd4c' },

    g4ara_kotu: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Paspası son kez geçiriyorsun. Dükkân kırk yıldır hiç bu kadar parlamamıştı.'],
      [N, 'Tezgâhın altında bir şey tıkırdıyor mu? Yorgunluktan emin olamıyorsun. Işığı söndürüp kepengi indiriyorsun.']],
      next: 'd4c' },

    d4c: { set: 'sokak', mood: 'gece', on: ['kerem?kerem_gec'], lines: [
      [N, 'Gece iki. Kaldırımda biri bekliyor: Kerem. Üniforması yok, üstünde kot pantolon ve eski bir mont var.', 'kerem_gec'],
      ['kerem', 'Fare bulamadınız değil mi? Ben de bulamadım. Ama bir şey gördüm.', 'kerem_gec'],
      [N, 'Gece iki. Sokak boş, yalnızca bir kedi rögar kapağının üstünde yatıyor. Eve yürümeye başlıyorsun.', '!kerem_gec'],
      [N, 'Arka sokakta, dükkânın arka avlusuna açılan kapının önünde siyah bir araba duruyor. Farları kapalı ama motoru çalışıyor.'],
      ['kerem', 'Yarım saattir orada. Plakası görünmüyor, çamur sürülmüş.', 'kerem_gec'],
      [N, 'Arabanın kapısı açılıyor. Kapüşonlu biri iniyor, elinde ayakkabı kutusu büyüklüğünde bir kutu var.'],
      [N, 'Kapüşonlu cebinden bir anahtar çıkarıyor. Arka avlunun kapısının kilidi kırılmıyor, zorlanmıyor; anahtar oturuyor ve kapı açılıyor.']],
      next: 'd5' },

    d5: { set: 'sokak', mood: 'gece', son: true, lines: [
      [N, 'Avlunun kapısı arkasından sessizce kapanıyor. Bu kapının anahtarını sen bile görmedin; Rıza Dayı kırk yıldır arka kapıyı kullanmıyor.'],
      [N, 'Telefonunu çıkarıyorsun. Kamera açılıyor, ama ekran o kadar karanlık ki yalnızca sokak lambasının sarı ışığı görünüyor.'],
      [N, 'Avlunun içinden bir tıkırtı geliyor. Sonra küçük, ince bir cıyaklama.'],
      [N, 'Saat ikiyi yirmi geçiyor. Sabah dokuzda denetim var ve senin tezgâhının altında birazdan bir fare olacak.']],
      gelecek: 'Gece yarısı arka kapıda kapüşonluyu beklemek mi, sabah dokuzda denetçilerle bir fareyle yüz yüze gelmek mi; bu dükkânın kaderi bir pet shop fişinde yazılı olabilir.' }
  }
};
