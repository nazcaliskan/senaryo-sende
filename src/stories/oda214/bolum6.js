import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 6: "Işıklar Sönmeden"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/ODA214_KANON.md
// Salı şafağı fırında "214" zarfı: Ekin'in mektubu ve içinde bantlı "Babama" zarfı. Moda Kahve'de Su barista. Mavi defter:
// "Yıldız" sütunu "Benim değil", "Geri ödenecek"; fırın parası Eve / Bana / Vakfa; kırk bir hafta. Barış iki gündür yok.
// Cuma: Kuzey Gecesi; Fısıltı ilk kez canlı yazar (23:40: Sarp'ın dördüncü İstatistik'i); aynada sarı kılıf yansıması.
// Durakta ağlayan Barış. 03:40 Ekin yeni numaradan yazar: "Yarın sabah altıda. Kadıköy iskelesi. İlk vapur. Yalnız gel."
// Mekânlar: sokak (Moda, kulübün önü, durak), kafe (fırın, Moda Kahve, kantin), oda, gazino (disko: Kuzey Gecesi).
// Okunan önceki bayraklar: k1_madde_yalan / _sor / _imza, k1_gece_durdur / _birak / _atki, g4_not_baba / _profesor / _burada,
//   k4_haydar_dogru / _ort / _yarim, k5_kutu_ac, k5_vakif_geciktir, e7_tut (5. bölüm, Su'nun elini tuttun).
// Büyük kararlar: k6_zarf_hemen / k6_zarf_sakla (f1b), k6_su_sir_tut / k6_su_gruba (f3b).
// Genişletme (2026-12): g6vakif Sarp vakfın telefonunu soruyor, k5_vakif_* okunur (g6_vakif_defter / _bekle / _ben -> f5)
//   · g6giyin Kuzey Gecesi'ne ne giyeceksin (g6_giy_gomlek / _kapuson / _bere -> f7, f10, f11).

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  gorevler: [
    { id: 'o6_gece', ad: 'Işıklar sönmeden', alt: 'Ekin bir mektup bıraktı. Mektubun içinde bir mektup daha var. Bir de bir defter.',
      adimlar: [{ id: 'zarf', ad: 'Ekin’in mektubunu oku' }, { id: 'defter', ad: 'Mavi defteri anla' }, { id: 'kilif', ad: 'Fotoğraftaki yansımayı gör' }],
      gerek: 2,
      odul: { guven: { baris: +1 }, not: 'Barış bir şeyi fark ettiğini fark etti · ipucu: o fotoğrafı çeken, aynanın karşısındaydı.' } }],
  onceki: [
    ['Sarp’tan vakfın yazısını cumaya kadar bekletmesini istedin.', 'k5_vakif_geciktir'],
    ['Sarp’ın işini korudun; vakfın yazısı işlenecek.', 'k5_vakif_birak'],
    ['Ilgaz’ın “Açma. Ciddiyim.” yazan kutusunu açtın.', 'k5_kutu_ac'],
    ['Ilgaz’ın kutusunu açmadın.', 'k5_kutu_kapali'],
    ['Gece dördü iki geçe Remzi Usta aradı: “Zarf geldi. Kapıda Ekin’in babası oturuyor.”']],
  nodes: {
    g6soguk: { set: 'gazino', mood: 'disko', soguk: true, lines: [
      [N, 'Cuma gecesi, on biri kırk geçe. Bir kulübün ışıkları mor ve turuncu dönüyor; hoparlörlerden bir tren sesi geliyor.'],
      [N, 'Barın ucunda, aynanın önünde, biri telefonunu kaldırıyor. Telefonun kılıfı sarı.'],
      [N, 'Ama o ışıklardan önce bir mektup, bir kahve ve bir defter var. Hepsi salı şafağında, Moda’da başlıyor.']],
      next: 'f0' },

    f0: { set: 'sokak', mood: 'safak', on: ['haydar', 'ilgaz'], bolum: 'Bölüm 6 · Işıklar Sönmeden', soru: 'Fırının kapısında ne yapacaksın?', lines: [
      [N, 'İlk otobüsle Moda’ya iniyorsunuz. Ilgaz yol boyunca tek kelime etmiyor; sadece atkısını senin boynuna da dolamaya çalışıyor.'],
      [N, 'Sabah Fırını’nın basamağında Haydar Bey oturuyor. Ceketi dizlerinde, elinde soğumuş bir simit.'],
      ['haydar', 'Geldi mi bilmiyorum. Ben gece üçte geldim, kapı kapalıydı. Usta içeri al dedi, almadım. Burası onun yeri.'],
      ['haydar', 'Fırın dedin. Ben de geldim. Kızma bana.', 'k4_haydar_dogru'],
      ['haydar', 'Pansiyonun sahibi söyledi. Torunu bir fotoğraf göstermiş. Sen bu fırının önündeymişsin. Laboratuvar değil burası.', 'k4_haydar_ort'],
      ['haydar', 'Bekleyecektim. Ama fotoğrafı gördüm. Bekleyemedim.', 'k4_haydar_yarim'],
      [N, 'Kepenk yarıya kadar kalkıyor. Remzi Usta başını uzatıyor, önce Haydar Bey’e, sonra sana bakıyor.'],
      [N, 'Remzi Usta’nın elinde bir zarf var. Üstünde tek bir şey yazıyor: 214.']],
      ipucu: 'Bir baba kapıda, bir zarf içeride. Önce hangisine gideceğin, ikisine de bir şey söyler.',
      choices: [
        { t: 'Haydar Bey’in yanına, basamağa otur.', to: 'f1', set: 'f0_otur', guven: { ekin: +1 } },
        { t: 'Önce içeri gir, zarfı al.', to: 'f1', set: 'f0_gir' },
        { t: 'Ilgaz’a bak: “Sen Haydar Bey’in yanında kal.”', to: 'f1', set: 'f0_ilgaz', guven: { ilgaz: +1 } }] },

    f1: { set: 'kafe', mood: 'safak', on: ['remzi'], lines: [
      [N, 'Haydar Bey’in yanına oturuyorsun. Taş soğuk. Haydar Bey simidinin yarısını sana veriyor, hiçbir şey demeden.', 'f0_otur'],
      [N, 'İçeri giriyorsun. Haydar Bey arkandan bakıyor ama kalkmıyor.', 'f0_gir'],
      [N, 'Ilgaz basamağa oturuyor. Haydar Bey ona bakıp “Sen de mi Sivaslısın?” diyor. Ilgaz “Evet amca” diyor. İkisi aynı anda susuyor.', 'f0_ilgaz'],
      ['remzi', 'Geldi. Gece ikide, arka kapıdan. Babasını görmüş, iskelede, simit atarken. Yanına gidememiş; arkasını dönüp buraya gelmiş.'],
      [N, 'Zarfı açıyorsun. İçinde iki kâğıt: biri katlanmış, Ekin’in yazısıyla sana. Öbürü bantlanmış ayrı bir zarf: “Babama.”'],
      [N, 'Ekin’in mektubu: “Babamı gördüm. İskelede, martılara simit atıyordu, her simidi üçe bölerek. Küçükken de öyle yapardı. Üç metre yürüyemedim.”'],
      [N, '“Burs parasına hiç dokunmadım. Bir kuruşunu bile. Defterde yazıyor. Üçüncü maddeyi kaldırıyorum: defterime bakabilirsin. Artık sen de bil.”']],
      next: 'f1b' },

    f1b: { set: 'kafe', mood: 'safak', on: ['remzi'], soru: '“Babama” zarfını ne zaman vereceksin?', lines: [
      [N, '“Dördüncü maddeyi bozdum. Sana her gece yalan söyledim. Aynadaki o kelime buydu: özür.”', 'k1_madde_yalan'],
      [N, '“İlk gün gece nereye gittiğimi sormuştun. ‘Kütüphane’ demiştim. Kütüphane değildi.”', 'k1_madde_sor'],
      [N, '“İlk gün anayasayı hiçbir şey sormadan imzaladın. Bu yüzden sana yazıyorum.”', 'k1_madde_imza'],
      [N, '“Atkın boynumda. Fırın sıcak ama ben yine de çıkarmıyorum.”', 'k1_gece_atki'],
      [N, '“Kapının önüne geçtin. Biri ilk kez önüme geçti. Gittim ama aklımda kaldı.”', 'k1_gece_durdur'],
      [N, '“Sulayacaksın dedim. Suluyorsun, biliyorum. Remzi Usta’ya sordum.”', 'k1_gece_birak'],
      [N, '“Kesekâğıdını aldım. Babamı sordun. Ne yapacağını ben de bilmiyorum.”', 'g4_not_baba'],
      [N, '“Kesekâğıdını aldım. Profesör iyiymiş. Üç günde bir, bir bardak. Gülümsedim.”', 'g4_not_profesor'],
      [N, '“Kesekâğıdını aldım. Buradayım yazmışsın. Ben de buradayım. Ama henüz değil.”', 'g4_not_burada'],
      [N, '“Babama zarfı ne zaman vereceğine sen karar ver. Ben veremem. Bugün de olur, bir ay sonra da. Sen bilirsin. E.”'],
      [N, 'Kepengin aralığından Haydar Bey’in sırtı görünüyor. Ceketindeki başka renk iplikle dikilmiş düğme buradan bile seçiliyor.']],
      ipucu: 'Bu zarfın içinde bir babanın duymak istediği ve duymaktan korktuğu her şey var. Zamanını sen seçiyorsun.',
      choices: [
        { t: 'Kapıya çık, zarfı Haydar Bey’in avucuna koy.', to: 'f2', set: 'k6_zarf_hemen', guven: { ekin: -1 }, adim: 'o6_gece.zarf',
          buyuk: '“Babama” zarfını o sabah, fırının kapısında Haydar Bey’e verdin.' },
        { t: 'Zarfı montunun iç cebine koy. Ekin hazır olana kadar.', to: 'f2', set: 'k6_zarf_sakla', guven: { ekin: +1 }, adim: 'o6_gece.zarf',
          buyuk: '“Babama” zarfını sakladın. Ekin hazır olana kadar.' }] },

    f2: { set: 'sokak', mood: 'safak', on: ['haydar'], soru: 'Haydar Bey’e ne diyeceksin?', lines: [
      [N, 'Haydar Bey zarfa bakıyor, yazıyı tanıyor. Açmıyor. Göğsüne, ceketin iç cebine, kupürün yanına koyuyor.', 'k6_zarf_hemen'],
      ['haydar', 'Pansiyonda okurum. Yalnız. Burada okursam ağlarım, usta görür.', 'k6_zarf_hemen'],
      [N, 'Zarf montunun iç cebinde, kalbinin üstünde duruyor. Haydar Bey’e “Geldi, iyi” diyorsun. Bu yalan değil.', 'k6_zarf_sakla'],
      ['haydar', 'İyi mi? Sen gördün mü?', 'k6_zarf_sakla'],
      [N, 'Remzi Usta kapıdan iki sıcak simit uzatıyor, biri Haydar Bey’e. “Gençken fırında çalıştım” diyor Haydar Bey, simidi alırken. “Bizim köyde, taş fırında. Bilmezdi o.”'],
      [N, 'Remzi Usta ona uzun uzun bakıyor. “Belli” diyor. “Simidi tutuşundan belli.”']],
      ipucu: 'Haydar Bey’in sırrını da kimse bilmiyordu. Belki Ekin’e söylemenin bir yolu vardır.',
      choices: [
        { t: '“Bunu Ekin’e kendiniz söylemelisiniz.”', to: 'f3', set: 'f2_soyle', guven: { ekin: +1 } },
        { t: '“Ekin’in elleri hızlıymış. Usta öyle diyor. Sizden almış.”', to: 'f3', set: 'f2_eller' },
        { t: 'Bir şey deme. Simidini ye.', to: 'f3', set: 'f2_sus' }] },

    f3: { set: 'kafe', mood: 'safak', on: ['su'], soru: 'Tezgâhın arkasındaki Su’ya ne diyeceksin?', lines: [
      [N, 'Haydar Bey başını sallıyor. “Söylerim” diyor. “Bir gün.”', 'f2_soyle'],
      [N, 'Haydar Bey ellerine bakıyor. Nasırlı, geniş. “Benden almış” diyor. Gülümsüyor.', 'f2_eller'],
      [N, 'Saat altı. Ilgaz okula, Haydar Bey pansiyona gidiyor. Senin bir kahveye ihtiyacın var.'],
      [N, 'Fırının karşı kaldırımında küçük bir kahveci var: Moda Kahve. Camı buğulu, içeride tek bir barista.'],
      [N, 'Barista başını kaldırıyor. Siyah önlük, topuz, elinde süt potu. Su.'],
      [N, 'Su’nun elindeki pot havada kalıyor. Bir süre ikiniz de kıpırdamıyorsunuz. Tezgâhın üstünde pembe kılıflı telefonu duruyor.'],
      ['su', 'Kapalıyız. Yani açığız. Ne istiyorsun?']],
      ipucu: 'Nişantaşı hikâyelerinin sahibi, sabahın altısında Moda’da süt köpürtüyor.',
      choices: [
        { t: '“Bir sade kahve. Ve bir açıklama.”', to: 'f3b', set: 'f3_aciklama' },
        { t: 'Gülümse: “Ellerin çok hızlı.”', to: 'f3b', set: 'f3_gulumse', guven: { su: +1 } },
        { t: '“Bütün o Nişantaşı fotoğrafları?”', to: 'f3b', set: 'f3_nisantasi', guven: { su: -1 } }] },

    f3b: { set: 'kafe', mood: 'safak', on: ['su'], soru: 'Su’nun sırrını ne yapacaksın?', lines: [
      [N, 'Su kahveni yapıyor, çok dikkatli. Fincanı önüne koyunca önlüğünün ipini çözüp bağlıyor, sonra yine çözüyor.'],
      ['su', 'Esenyurt’tan iki otobüs bir metrobüs. Her sabah dörtte kalkıyorum. Beşte burayı açıyorum. Dokuzda derse koşuyorum. Nişantaşı fotoğraflarını hafta sonu, bir kere gidip çekiyorum.'],
      [N, 'Esenyurt’u o gece çimlerde duymuştun. Ama onu tezgâhın arkasında görmek başka.', 'e7_tut'],
      ['su', 'Annem babam Almanya’da. Ayrılar. Teyzem bakıyor bana. Kimseye söyleme. Lütfen. Bu kampüste ben biri olmak istiyorum, sadece bu.'],
      [N, 'Tezgâhın üstündeki pembe telefonun kılıfında bir taş eksik. Fırının kapısındaki fotoğrafın köşesinde pembe bir bulanıklık vardı. Bu kahvenin camı da tam fırının kapısına bakıyor.'],
      [N, 'Su sana bakıyor. Bir itirafı tamamlamış, bir başkasının sorulmamasını umuyor gibi.']],
      ipucu: 'Su’nun bir sırrı var, belki iki. Birini korursan diğerini sormak zorlaşır.',
      choices: [
        { t: '“Söylemem. Kimseye.”', to: 'f3c', set: ['k6_su_sir_tut', 'f3b_tut'], guven: { su: +1 },
          buyuk: 'Su’nun Esenyurt’unu ve Moda Kahve’yi kimseye söylemeyeceğine söz verdin.' },
        { t: '“Söylemem. Ama o fotoğrafı, fırının kapısındakini, sen mi çektin?”', to: 'f3c', set: ['k6_su_sir_tut', 'f3b_sor'],
          buyuk: 'Su’nun sırrını tuttun, ama fotoğrafı sordun.' },
        { t: '“Herkes bilmeli. Ekin’in hayatını herkesin önüne attılar. Senin de sıran.”', to: 'f3c', set: 'k6_su_gruba', guven: { su: -2 },
          buyuk: 'Su’nun sırrını grupla paylaşacağını söyledin.' }] },

    f3c: { set: 'kafe', mood: 'safak', on: ['su'], lines: [
      [N, 'Su başını sallıyor. Gözleri dolu ama ağlamıyor; burada ağlamıyor. Kahvenin parasını almıyor. “Bu benden” diyor. “Gerçekten.”', 'f3b_tut'],
      [N, 'Su’nun yüzü bir anda kapanıyor. “Ben fotoğraf çekmem, hikâye çekerim” diyor. Sonra elleri sütü fazla köpürtüyor; pot taşıyor.', 'f3b_sor'],
      ['su', 'Söylemeyeceksin, değil mi? En azından bunu?', 'f3b_sor'],
      [N, 'Su’nun elinden pot düşüyor, süt tezgâha yayılıyor. “Yapma” diyor, çok alçaktan. Sonra sırtını dönüp bezi alıyor. “Kapıyı kapatırken çan çalar, dikkat et.”', 'k6_su_gruba'],
      [N, 'Grupta o akşam bir mesaj: senin mesajın. “Su Nişantaşı’nda değil, Moda Kahve’de barista. Esenyurt’ta kalıyor. Fırının önündeki fotoğraf da o kahveden çekilmiş.” Bir saat içinde Su gruptan çıkıyor.', 'k6_su_gruba'],
      [N, 'Kapıdaki çan çalıyor. Dışarıda Moda uyanıyor; fırının önünde iki kişi telefonlarıyla bekliyor.']],
      next: 'f4' },

    f4: { set: 'oda', on: [], lines: [
      [N, 'Öğleden sonra 214’te, mavi defter dizlerinin üstünde. Lastiği çıkarırken üçüncü maddeyi düşünüyorsun; artık yok.'],
      [N, 'İlk sayfada bir sütun: “Yıldız.” Her ay aynı rakam. Nisandan sonra her satırın yanına kırmızı kalemle yazılmış: “Benim değil.” Sayfanın başında: “Geri ödenecek.”'],
      [N, 'Bir sonraki sayfada bir tablo: “Fırın.” Haftalık ücret, üç sütuna bölünmüş: “Eve”, “Bana”, “Vakfa”. “Vakfa” sütunu üç hafta önce başlamış. Altına not: “41 hafta.”'],
      [N, 'Arka kapağın içinde katlanmış kâğıtlar: annesinin hastane çıkış belgesi, babasının işten çıkarılma yazısı, yarım kalmış bir dekanlık dilekçesi. Bir de bir polaroid: bir sofra, bir tabak çorba. Altında: “Annemin ilk yemeği. Nisan.”']],
      ipucu: 'Bu defterde bir yılın sırası var. Neyin neden önce olduğunu anlarsan, Ekin’in neden gittiğini de anlarsın.',
      oyun: { tur: 'sira', soru: 'Ekin’in yılını sırayla diz.', hata: 3, kartlar: [
        'Annesi böbrek hastalığıyla hastaneye yatıyor', 'Babası fabrikadan çıkarılıyor', 'Ekin kaydını donduruyor, fırında işe başlıyor',
        'Burs yatmaya devam ediyor, Ekin dokunmuyor', 'Vakfa haftalık geri ödeme başlıyor', 'Fısıltı Kutusu 03:17’de 214’ü yazıyor'] },
      choices: [
        { t: 'Ekin’in yılını sıraladın.', to: 'f4b', sonuc: 'dogru', set: 'f4_sira', guven: { ekin: +1 }, adim: 'o6_gece.defter', delil: 'burs_defteri' },
        { t: 'Defteri okudun.', to: 'f4b', delil: 'burs_defteri', set: 'f4_okudu' }] },

    f4b: { set: 'oda', soru: 'Defterle ne yapacaksın?', lines: [
      [N, 'Şubat, mart, nisan. Sırayla dizince ortaya bir yokuş çıkıyor; Ekin o yokuşu her gece yürümüş.', 'f4_sira'],
      [N, 'Rakamlar, tarihler, kırmızı kalem. Bir süre sonra okumayı bırakıp yalnızca Ekin’in el yazısına bakıyorsun.', 'f4_okudu'],
      [N, 'Polaroidi ışığa tutuyorsun. Arkasında küçük harflerle bir not: “Doktorum benim. Annem böyle dedi.”'],
      [N, 'Kırk bir haftalık geri ödeme, ocakta dekanlık, bir vakıf, bir ihbar ve bir baba. Bu defter bir gün bir masanın üstüne konursa, Ekin’in yalan söylemediğini söyleyen tek şey olacak.'],
      [N, 'Telefonun kamerası açık. Sayfaların fotoğrafını çekebilirsin. Ya da defteri kapatıp lastiğini takabilirsin.']],
      ipucu: 'Bir defterin fotoğrafı bir gün işe yarar. Ama fotoğraflar kaybolur, yayılır, yanlış ellere geçer.',
      choices: [
        { t: 'Her sayfanın fotoğrafını çek. Bir gün lazım olacak.', to: 'g6vakif', set: 'f4b_foto' },
        { t: 'Defteri kapat, lastiğini tak, masasına koy.', to: 'g6vakif', set: 'f4b_kapat', guven: { ekin: +1 } }] },

    // Ek sahne (5. bölümdeki vakıf kararının karşılığı): Sarp vakfın telefonunu soruyor. Karşılığı f5'te.
    g6vakif: { set: 'oda', soru: 'Sarp vakfa ne desin?', lines: [
      [N, 'Akşamüstü Sarp arıyor. Sesi bankonun arkasından, alçak.'],
      ['sarp', 'Vakıftan bugün yine aradılar. Müdürüm “bu dosya neden bekliyor” diye sordu. Cumaya iki gün var. Ne diyeyim?', 'k5_vakif_geciktir'],
      ['sarp', 'Sisteme girdim, biliyorsun. Vakıf bugün aradı, Ekin’e ulaşamıyorlarmış. Babasının numarasını istediler. Vermedim. Henüz.', 'k5_vakif_birak'],
      [N, 'Dizlerinin üstünde mavi defter açık duruyor. “Vakfa” sütunu, kırk bir hafta, her satır kırmızı kalemle.']],
      ipucu: 'Vakıf Ekin’i bir ihbardan tanıyor. Defterden tanıması başka bir şey olurdu.',
      choices: [
        { t: '“Defteri söyle. Ekin parayı geri ödüyor, her hafta.”', to: 'f5', set: 'g6_vakif_defter' },
        { t: '“Bir şey deme. Cumaya kadar.”', to: 'f5', set: 'g6_vakif_bekle' },
        { t: '“Benim numaramı ver. Ben konuşurum.”', to: 'f5', set: 'g6_vakif_ben' }] },

    f5: { set: 'kafe', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
      [N, 'Çarşamba öğlen. Barış iki gündür ne derste ne yurtta. Telefonu kapalı. Ilgaz kantinde, önünde bir kâğıt.'],
      [N, 'Ilgaz sana bakmakta zorlanıyor. Kutudan beri aranızda ince, görünmez bir cam var.', 'k5_kutu_ac'],
      [N, 'Sabah Sarp yazdı: “Vakfa defteri söyledim. Kadın sustu, sonra ‘Bunu ilk kez duyuyoruz’ dedi.”', 'g6_vakif_defter'],
      [N, 'Sabah Sarp tek kelime yazdı: “Cuma.” Altında saat bile yok.', 'g6_vakif_bekle'],
      [N, 'Sabah dokuzda vakıftan bir kadın aradı. Ekin’i sordu, seni sordu. “Cumaya kadar” dedin; kadın “Cuma” diye not aldı.', 'g6_vakif_ben'],
      ['ilgaz', 'Yastığında buldum. Barış’ın yazısı.'],
      [N, 'Kâğıtta: “Özür dilerim kanka. Laptop için. Ama asıl şey için değil, o daha büyük. Sonra söyleyeceğim. Pilavı ocakta unutma.”'],
      ['ilgaz', 'Asıl şey ne? Benim laptopumda ne yapıyordu? Ben bir şey biliyorum ama bilmek istemiyorum.'],
      [N, 'Ilgaz kâğıdı ikiye katlıyor, sonra dörde. Kaşındaki izi kaşıyor.']],
      ipucu: 'Ilgaz bir şey biliyor ve korkuyor. Ondan ne istediğin, ne yapacağını değiştirecek.',
      choices: [
        { t: '“Bilmek istemiyorsan bilme. Ben bakarım.”', to: 'f5b', set: 'f5_ben', guven: { ilgaz: +1 } },
        { t: '“Ne biliyorsan söyle, Ilgaz. Şimdi.”', to: 'f5b', set: 'f5_soyle' },
        { t: 'Barış’ı ara. Telefon kapalı da olsa ara.', to: 'f5b', set: 'f5_ara', guven: { baris: +1 } }] },

    f5b: { set: 'kafe', on: ['ilgaz'], lines: [
      [N, 'Ilgaz başını kaldırıyor. “Sen bakarsın” diyor. “Sen hep bakardın. Ben de arkanda dururdum.”', 'f5_ben'],
      ['ilgaz', 'Bilmiyorum ki. Sadece... Barış her gece üçü on beşte laptopumu açıyor. Fısıltı her gece üçü on yedide yazıyor. İki dakika. Ama bu bir şey kanıtlamaz.', 'f5_soyle'],
      [N, 'Telefon kapalı. Yine de bir mesaj bırakıyorsun: “Pilav ocakta. Gel ye.” Bir saat sonra iki tik oluyor; okumuş.', 'f5_ara'],
      [N, 'Kantinin televizyonunda kampüs duyuruları akıyor: “Cuma gecesi Kuzey Gecesi. DJ: Sarp, Radyo Kuzey.”'],
      ['ilgaz', 'Gidecek misin? Ben gitmem. O tür yerlerde ne yapacağımı bilmem.']],
      next: 'f5c' },

    f5c: { set: 'oda', mood: 'gece', on: ['haydar'], soru: 'Haydar Bey’e ne diyeceksin?', lines: [
      [N, 'Perşembe akşamı dokuzda telefonun çalıyor. Haydar Bey. Arkadan pansiyonun televizyonu, bir de martı sesi.'],
      ['haydar', 'Okudum. Üç kere okudum. Sonra katladım, bir daha açmadım.', 'k6_zarf_hemen'],
      ['haydar', 'Annesini, fırını, burs parasını yazmış. Bir de “Baba, utandım” yazmış. Ben ondan utanır mıyım evladım? Ben kendimden utandım.', 'k6_zarf_hemen'],
      ['haydar', 'Bir şey var mı? Her akşam soruyorum, biliyorum. Annesi de her akşam bana soruyor.', 'k6_zarf_sakla'],
      [N, 'Montun iç cebinde zarfın köşesi kalbine batıyor.', 'k6_zarf_sakla'],
      [N, 'Haydar Bey bir süre konuşmuyor. Televizyonda hava durumu: “Hafta sonu poyraz, deniz kabarık.”'],
      ['haydar', 'Ben pazartesi dönmeliyim. Tarla, ilaç, annesi. Dönmeden bir kere yüzünü görsem.']],
      ipucu: 'Haydar Bey’in dört günü kaldı. Ona ne söz verdiğin, Ekin’e de bir söz olacak.',
      choices: [
        { t: '“Göreceksiniz. Söz veremem ama elimden geleni yapacağım.”', to: 'f6', set: 'f5c_soz', guven: { ekin: +1 } },
        { t: '“Ekin hazır olunca gelecek. Zorlarsak kaçar.”', to: 'f6', set: 'f5c_bekle' },
        { t: '“Pazartesi gitmeyin. Bir hafta daha kalın.”', to: 'f6', set: 'f5c_kal' }] },

    f6: { set: 'oda', mood: 'gece', on: ['su'], lines: [
      [N, 'Haydar Bey “Elinden geleni” diye tekrarlıyor. “Bu iyi bir laf. Benim babam da öyle derdi.” Telefonu kapatıyor.', 'f5c_soz'],
      [N, 'Haydar Bey “Kaçar” diyor, “doğru. Hep kaçardı. Sonra kendisi dönerdi.” Telefonu kapatıyor.', 'f5c_bekle'],
      [N, 'Haydar Bey gülüyor. “Tarla bekler mi evladım?” diyor. Sonra “Bekler belki” diyor. “Bir hafta.” Telefonu kapatıyor.', 'f5c_kal'],
      [N, 'Gece yarısına doğru Su yazıyor. Gruba değil, sana.']],
      ipucu: 'Su gece yarısı yazıyor. Kimseye söyleyemediklerini sana söylüyor, ya da söylemiyor.',
      oyun: { tur: 'sohbet', kim: 'su', soru: 'Su yazıyor.', akis: [
        ['su', 'uyanık mısın'],
        ['su', 'nişantaşında kahve içmedim hiç. kahve yaptım. aynı şey sayılır mı', 'k6_su_sir_tut'],
        ['su', 'gruptan çıktım. teyzem sordu ne oldu diye. bir şey olmadı dedim', 'k6_su_gruba'],
        { secenek: [
          { t: 'Sayılır. Daha iyisi sayılır.', y: 1, if: 'k6_su_sir_tut', cevap: [['su', 'gerçekten çok kritik bir cevaptı bu'], ['su', 'teşekkürler']] },
          { t: 'Özür dilerim Su. Öfkeliydim.', y: 1, if: 'k6_su_gruba', cevap: [['su', 'biliyorum'], ['su', 'ben de öfkeliyim. kendime']] },
          { t: 'Neden yazıyorsun bu saatte?', y: 0, cevap: [['su', 'dörtte kalkacağım. uyumanın anlamı yok']] }] },
        ['su', 'fısıltıya hiç yazmadım ben. yani'],
        ['su', 'boşver'],
        { secenek: [
          { t: '“Yani” ne?', y: 0, cevap: [['su', 'yani hiçbir şey. iyi geceler']] },
          { t: 'Tamam. İyi geceler Su.', y: 1, cevap: [['su', 'yarın kuzey gecesinde görüşürüz. listeye seni yazdırdım']] }] }],
        sonucMetni: { iyi: 'Su bir kahve fincanı emojisi yolluyor.', orta: 'Su çevrimdışı oluyor.', kotu: 'Su’nun son mesajı “boşver”de kalıyor.' } },
      choices: [
        { t: 'Su’yla yazıştın.', to: 'g6giyin', sonuc: 'iyi', guven: { su: +1 } },
        { t: 'Su’yu dinledin.', to: 'g6giyin', set: 'f6_kisa' }] },

    // Ek sahne (gündelik, komik): Kuzey Gecesi'ne ne giyeceksin? Karşılığı f7'de (Ilgaz) ve f11'de (Barış).
    g6giyin: { set: 'oda', mood: 'gece', soru: 'Ne giyeceksin?', lines: [
      [N, 'Cuma akşamı on buçukta dolabın önündesin. Kuzey Gecesi’ne giyebileceğin tek temiz şey, annenin bayramda aldığı düğmeli gömlek.'],
      [N, 'Ekin’in askısında gri kapüşonlusu duruyor; kolunda hâlâ un izi. Sandalyenin arkasında da Barış’ın geçen hafta unuttuğu yedek sarı bere.'],
      [N, 'Ilgaz’dan tek bir mesaj: “Aşağıdayım. Gömlek giyme.”']],
      ipucu: 'Bu gece herkes sana bakacak. Kimin eşyasıyla gittiğini de görecekler.',
      choices: [
        { t: 'Annenin gömleğini giy, düğmeleri sonuna kadar ilikle.', to: 'f7', set: 'g6_giy_gomlek' },
        { t: 'Ekin’in kapüşonlusunu giy.', to: 'f7', set: 'g6_giy_kapuson' },
        { t: 'Barış’ın beresini tak.', to: 'f7', set: 'g6_giy_bere' }] },

    f7: { set: 'gazino', mood: 'disko', on: ['sarp', 'ilgaz', 'su'], soru: 'Kuzey Gecesi’nde ne yapacaksın?', lines: [
      [N, 'Cuma gecesi kulübün önünde uzun bir kuyruk var. Kapıdaki görevli listeye bakıyor: “Su’nun misafiri mi?” Su seni içeri çekiyor.', 'k6_su_sir_tut'],
      [N, 'Cuma gecesi kulübün önünde uzun bir kuyruk var. Su da kuyrukta, ama sana bakmıyor. Seni içeri Sarp’ın listesinden alıyorlar.', 'k6_su_gruba'],
      [N, 'Ilgaz arkandan geliyor. Görevli kimliğine bakıyor: “Bilgisayar, ikinci sınıf. Hiç gelmemişsin.” Ilgaz “Sekiz yıl” diyor, “bekledim.” Görevli ne demek istediğini anlamadan geçiriyor.'],
      [N, 'Ilgaz gömleğine bakıp bir şey demiyor; uzanıp yakandaki son düğmeyi açıyor. “Böyle” diyor.', 'g6_giy_gomlek'],
      [N, 'Ilgaz kapüşonluyu tanıyor. “Ekin’in” diyor, kolundaki una dokunarak. “Çıkmamış.”', 'g6_giy_kapuson'],
      [N, 'Ilgaz bereyi görünce duruyor. “Barış’ın” diyor. “İki gündür onu arıyorum, beresi sende.”', 'g6_giy_bere'],
      [N, 'İçerisi mor, turuncu ve gürültü. Sahnede Sarp, kulaklığın biri kulağında, öbürü boynunda. Gece Yarısı Treni’nin hızlandırılmış bir hâli çalıyor ve bütün kampüs zıplıyor.'],
      [N, 'Sarp seni kalabalığın içinde görüyor. Bir elini kaldırıyor; şarkının ortasında, bir saniyeliğine.'],
      [N, 'Ilgaz duvarın dibinde, iki elinde iki bardak meyve suyu. Birini sana uzatmak için bekliyor.']],
      ipucu: 'Bu gece herkes biraz daha yakın. Kime yaklaştığını herkes görüyor.',
      choices: [
        { t: 'Sahnenin önüne git. Sarp’ın çaldığı şarkıda dans et.', to: 'f7b', set: 'f7_sarp', guven: { sarp: +1 } },
        { t: 'Ilgaz’ın yanına git, bardağı al.', to: 'f7b', set: 'f7_ilgaz', guven: { ilgaz: +1 } },
        { t: 'Kalabalığın içinde Barış’ı ara. Belki buradadır.', to: 'f7b', set: 'f7_baris', guven: { baris: +1 } }] },

    f7b: { set: 'gazino', mood: 'disko', on: ['su'], soru: 'Su’nun yanına gidecek misin?', lines: [
      [N, 'Dönen ışıkların arasında Su’yu görüyorsun. Bir grup kızla, telefonu yüzüne tutmuş, gülüyor. Seni görünce el sallıyor, yanındakilere bir şey söylüyor.', 'k6_su_sir_tut'],
      ['su', 'Bu benim en yakın arkadaşım! Yani en yakın değil, ama yakın. Gerçekten çok kritik bir insan.', 'k6_su_sir_tut'],
      [N, 'Dönen ışıkların arasında Su’yu görüyorsun. Duvarın dibinde, yalnız. İki kız yanından geçerken fısıldıyor: “Barista olan bu mu?” Su telefonuna bakıyor, ekran kapalı.', 'k6_su_gruba'],
      [N, 'Müzik bir an yavaşlıyor. Sarp mikrofona eğilip “Bu gece uyuyamayanlara” diyor. Tren sesi geri geliyor.'],
      [N, 'Su’nun eli bileziğinde, bileziği çeviriyor. Ezik tarafı ışıkta parlıyor.']],
      ipucu: 'Su bu kalabalıkta kimin yanında durmak istiyor? Belki senin.',
      choices: [
        { t: 'Su’nun yanına git, onun kadrajına gir.', to: 'f8', set: 'f7b_su', guven: { su: +1 } },
        { t: 'Uzaktan başınla selam ver, olduğun yerde kal.', to: 'f8', set: 'f7b_uzak' }] },

    f8: { set: 'gazino', mood: 'disko', on: ['sarp'], soru: 'Sarp sana bakıyor. Ne yapacaksın?', lines: [
      [N, 'Su’nun yanına gidiyorsun. Telefonunu kaldırıp ikinizi çekiyor; arkada ışıklar, önde iki yorgun yüz. Bu fotoğrafa filtre koymuyor.', 'f7b_su'],
      [N, 'Sarp şarkıyı uzatıyor, sana doğru. Işıklar dönerken kalabalık bir an seninle onun arasından çekiliyor.', 'f7_sarp'],
      [N, 'Ilgaz bardağı veriyor ve hiç konuşmuyor. Omzu omzuna yaslı, şarkının ritmini ayakkabısının ucuyla tutuyor. Yanlış ritim, ama tutuyor.', 'f7_ilgaz'],
      [N, 'Kalabalıkta sarı bir bere arıyorsun. Bir an gördüğünü sanıyorsun: barın ucunda, aynanın önünde. Sonra kayboluyor.', 'f7_baris'],
      [N, 'On biri kırk geçe bütün telefonlar aynı anda titriyor. Fısıltı Kutusu ilk kez canlı yazıyor.'],
      [N, 'Bir fotoğraf: sahnede Sarp, kollarını kaldırmış. Altında: “Kuzey Gecesi’nin DJ’i İstatistik’i dördüncü kez alıyor. Mezun olamayınca bu sahne de biter. Herkez dans etsin.”'],
      [N, 'Müzik kesilmiyor ama Sarp’ın elleri duruyor. Telefonuna bakıyor, sonra kalabalığa, sonra sana. Bunu yalnızca sana söylemişti.']],
      ipucu: 'Sarp bu sırrı tek bir kişiye söyledi. Ve o kişi sensin.',
      choices: [
        { t: 'Kalabalığı yararak sahneye git: “Ben yazmadım. Yemin ederim.”', to: 'f9', set: 'f8_yemin', guven: { sarp: +1 } },
        { t: 'Telefonunu aç, fotoğrafı büyüt. Kim çekti?', to: 'f9', set: 'f8_foto', adim: 'o6_gece.kilif', delil: 'sari_kilif' },
        { t: 'Olduğun yerde kal. Gözlerini ondan ayırma.', to: 'f9', set: 'f8_kal' }] },

    f9: { set: 'gazino', mood: 'disko', on: ['sarp'], lines: [
      [N, 'Sarp kulaklığını çıkarıp seni dinliyor. “Biliyorum” diyor, ama sesi emin değil. “Biliyorum ya.” Sonra sahneden iniyor.', 'f8_yemin'],
      [N, 'Fotoğrafı büyütüyorsun. Sahnenin arkasındaki aynada, çekenin yansıması var: bir el, sarı bir telefon kılıfı. Kılıfın köşesi kırık.', 'f8_foto'],
      [N, 'Sarp sana bakıyor, sen ona. Etrafta herkes telefonuna bakarken ikiniz birbirinize bakan tek iki kişisiniz. Sonra Sarp kulaklığını bırakıp arka kapıdan çıkıyor.', 'f8_kal'],
      [N, 'Ilgaz yanına geliyor, telefonunu uzatıyor; aynı fotoğrafı büyütmüş. Aynadaki sarı kılıfı gösteriyor. Bir şey demiyor. Demesine gerek yok.'],
      [N, 'Müzik başka biriyle devam ediyor. Kimse durmamış. Sarp’ın sırrı kampüsün cuma gecesine karışıp gidiyor.']],
      next: 'f9b' },

    f9b: { set: 'gazino', mood: 'disko', on: ['ilgaz'], soru: 'Ilgaz’a ne diyeceksin?', lines: [
      [N, 'Ilgaz seni kalabalıktan çekip çıkışın yanına götürüyor. Telefonunun ekranında fotoğraf büyütülmüş, aynadaki sarı kılıf piksel piksel.'],
      ['ilgaz', 'Barış’ın kılıfı sarı. Geçen hafta merdivende düşürdü, köşesi kırıldı. Ben yapıştırmayı teklif ettim. İstemedi.'],
      ['ilgaz', 'Bu bir şey kanıtlamaz. Kampüste yüz tane sarı kılıf vardır. Değil mi?'],
      [N, 'Ilgaz sana bakıyor; “evet” demeni istiyor. Sekiz yıldır ilk kez senden bir yalan istiyor.'],
      [N, 'Sarp’ın çıktığı arka kapı aralık kalmış. Soğuk hava içeri doluyor.']],
      ipucu: 'Ilgaz’ın oda arkadaşı. Ilgaz’ın laptopu. Ilgaz’ın korkusu. Ona ne dediğin, yarın ne yapacağını belirleyecek.',
      choices: [
        { t: '“Belki tesadüf. Önce Barış’la konuşalım.”', to: 'f10', set: 'f9b_tesaduf', guven: { ilgaz: +1, baris: +1 } },
        { t: '“Kanıtlamaz. Ama ikimiz de biliyoruz, Ilgaz.”', to: 'f10', set: 'f9b_biliyoruz' },
        { t: '“Bunu kimseye söyleme. Sarp’a bile.”', to: 'f10', set: 'f9b_sakla' }] },

    f10: { set: 'sokak', mood: 'gece', on: ['sarp'], soru: 'Kaldırımda Sarp’a ne diyeceksin?', lines: [
      [N, 'Ilgaz başını sallıyor. “Önce konuşalım” diyor. “Belki bir açıklaması vardır. Barış’ın her şeyin bir açıklaması vardır.”', 'f9b_tesaduf'],
      [N, 'Ilgaz gözlerini kapatıyor. “Biliyoruz” diyor. Kelime ağzından ağır çıkıyor.', 'f9b_biliyoruz'],
      [N, 'Ilgaz telefonunu cebine koyuyor. “Söylemem” diyor. “Ama sen de unutma.”', 'f9b_sakla'],
      [N, 'Dışarıda, kulübün arkasındaki kaldırımda Sarp oturuyor. Lacivert ceketi yanında, kolları dizlerinde.'],
      ['sarp', 'Ekin’in ilk isteğini hatırlıyorum. İki yıl önce. Altına bir not yazmıştı: “Kimse dinlemezken konuşuyorsun. Ben dinliyorum.”'],
      ['sarp', 'Şimdi herkes dinliyor. Dördüncü kez. Komik değil mi?'],
      [N, 'Uzaktan bir otobüs geçiyor. Sarp başını kaldırıp sana bakıyor; yorgun, ama kızgın değil.'],
      [N, 'Sarp kapüşonluya bakıyor. “Ekin bunu giyerdi” diyor. “İstek kâğıtlarını kapının altından atarken kolu hep unluydu.”', 'g6_giy_kapuson'],
      ['sarp', 'Ben sana söyledim. Bir tek sana. Sen yazmadın, biliyorum. Ama kimsenin duymadığını sandığım yerde biri duymuş.']],
      ipucu: 'Sarp’ın gecesi bitti. Seninki bitmedi.',
      choices: [
        { t: 'Yanına otur. Omzunu onun omzuna yasla.', to: 'f11', set: 'f10_otur', guven: { sarp: +1 } },
        { t: '“Kim yazdıysa bulacağım. Söz.”', to: 'f11', set: 'f10_soz', guven: { sarp: +1 } },
        { t: '“Yetmiş alacaksın. O zaman kimse gülmez.”', to: 'f11', set: 'f10_yetmis', if: 'e4_iddia', guven: { sarp: +1 } },
        { t: 'Ceketini omzuna koy, bir şey deme, içeri dön.', to: 'f11', set: 'f10_don' }] },

    f11: { set: 'sokak', mood: 'gece', on: ['baris'], sure: 10, soru: 'Durakta Barış. Ne yapacaksın?', lines: [
      [N, 'Sarp başını omzuna bırakıyor. “Bir dakika” diyor. “Sadece bir dakika.” Dakika uzuyor.', 'f10_otur'],
      [N, 'Sarp gülüyor, kısa. “Söz verme” diyor. “Bulursan söylersin.”', 'f10_soz'],
      [N, 'Sarp sana bakıyor. “Yetmiş” diyor. “İddiamız duruyor.” İlk kez bu gece gülümsüyor.', 'f10_yetmis'],
      [N, 'İçeri dönerken arkanda Sarp’ın ceketini omzuna çektiğini duyuyorsun.', 'f10_don'],
      [N, 'Yurda yürürken duraktan geçiyorsun. Bankta, beresi elinde, biri oturuyor. Barış. Sessizce ağlıyor, omuzları titriyor.'],
      [N, 'Telefonu elinde, ekranı açık. Ekranda siyah, kare bir profil fotoğrafı. Seni görünce telefonu ters çeviriyor. Gözleri kırmızı.'],
      [N, 'Başındaki sarı bereyi görünce dudağının kenarı kıpırdıyor. “Yedeğimi bulmuşsun” diyor, burnunu çekerek.', 'g6_giy_bere']],
      ipucu: 'Barış iki gündür kayıp ve şimdi burada. Bu anı bir daha bulamayabilirsin.',
      choices: [
        { t: 'Yanına otur: “Ben buradayım. Anlatmak zorunda değilsin.”', to: 'f12', set: 'f11_otur', guven: { baris: +1 } },
        { t: '“O siyah kare ne, Barış?”', to: 'f12', set: 'f11_sor', guven: { baris: -1 } },
        { t: 'Durma. Yürü. Onun gecesi, senin değil.', to: 'f12', set: 'f11_yuru', varsayilan: true }] },

    f12: { set: 'oda', mood: 'gece', son: true, lines: [
      [N, 'Barış bir şey söylemiyor, sadece başını omzuna dayıyor. Bir otobüs geçiyor, sonra bir tane daha. “Ben çok kötü bir şey yaptım kanka” diyor sonunda. “Daha kötüsünü yapmadan durdurmam lazım.”', 'f11_otur'],
      [N, 'Barış telefonu cebine sokup kalkıyor. “Hiçbir şey” diyor. “Bir oyun.” Ve son otobüse biniyor.', 'f11_sor'],
      [N, 'Yürüyorsun. Arkanda bir otobüs duruyor, kapıları açılıp kapanıyor. Dönüp baktığında bank boş.', 'f11_yuru'],
      [N, '214’e döndüğünde saat üç. Uyuyamıyorsun. Aklın Haydar Bey’in telefondaki sesinde, Barış’ın siyah ekranında.'],
      [N, 'Saat 03:40’ta telefonun titriyor. Bilmediğin bir numara.'],
      [N, '“Yarın sabah altıda. Kadıköy iskelesi. İlk vapur. Yalnız gel. E.”']],
      gelecek: 'Kadıköy iskelesi, sabah altı. İlk vapur. Ekin bekliyor.' }
  }
};
