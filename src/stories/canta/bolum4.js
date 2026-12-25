import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 4: "Bekleme Müziği"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: ev (dairen), resmi_daire (Vatan), sokak (Mecidiyeköy üst geçidi, Kadıköy), ofis (12. kat, bilgi işlem, asansör), vapur, kafe.
// KARAKTERLER: rustem, tayfun (uzaktan), duru, serkan, cuneyt, kuzey.
// Okunan önceki bayraklar: kart_al / kart_kuzey / kart_kos, k3_teslim_kod / k3_teslim_yas / k3_teslim_numara, k3_izin_dogru / k3_izin_duru,
//   k1_cagri_uzun, gece_saril / gece_soz / gece_saka, muzik_serkan.
// Büyük kararlar: k4_kart_rustem / k4_kart_sende (d1, süreli), k4_panel_foto / k4_panel_bak (d3).
// Küçük bayraklar: oyalama_fasulye / oyalama_kanarya / oyalama_hasta, serkan_kulaklik / serkan_soru / serkan_duru, masa_kuzey / masa_duru / masa_orta,
//   g4_kuzey_golge / g4_kuzey_plan, g4_gun_sira / g4_gun_karisik.
// Deliller: kart (d1, her yolda), muzik (k4_panel_foto).

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  gorevler: [
    { id: 'c4_muzik', ad: 'Bekleme müziği', alt: 'Savcı Bey’in hattı bir santrale bağlı. O santral senin plazanda.',
      adimlar: [{ id: 'kart', ad: 'Kuryenin kartını izle' }, { id: 'oyalama', ad: 'Savcı Bey’i hatta tut' }, { id: 'panel', ad: 'Santral ekranını gör' }, { id: 'anlat', ad: 'Günü sırayla anlat' }], gerek: 3,
      odul: { guven: { rustem: +1 }, not: 'Başkomiser sana daha çok güveniyor · sezon ipucu: dokuzuncu katta bir hat hep beklemede.' } }],
  onceki: [
    ['Teslimatta kurala uydun. Kurye vapurda keseyi boşalttı.', 'k3_teslim_kod'],
    ['Kuryeye yaşını sordun: yirmi üç.', 'k3_teslim_yas'],
    ['Kuryenin avucuna kendi numaranı sıkıştırdın.', 'k3_teslim_numara'],
    ['Kurye vapurdan iskeleye atladı. Düşürdüğü kartı kaptın.', 'kart_al'],
    ['Kuzey’i tuttun, atlamadı. Kart suya düştü.', 'kart_kuzey'],
    ['Kuryenin arkasından bağırdın. Yüzünü gördün.', 'kart_kos'],
    ['Serkan Bey’e polisle bir işin olduğunu söyledin. Sonra bir numara çevirdi.', 'k3_izin_dogru']],
  nodes: {
    g4soguk: { set: 'ofis', mood: 'gergin', soguk: true, lines: [
      [N, 'Dar, soğuk, uğuldayan bir oda. Duvarda bir ekran var; satır satır katlar ve hatlar yazıyor.'],
      [N, 'Bir satırda bir sayaç dönüyor: on üç dakika, on dört dakika. Satırın başında küçük bir yazı: “Kat 9 · Netiş · 1 hat beklemede.”'],
      [N, 'Birisi o hatta kırk yedi dakika bekleyecek. Bir teyze sesiyle, bir kuru fasulye tarifiyle.']],
      next: 'd0' },

    d0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 4 · Bekleme Müziği', lines: [
      [N, 'Cuma sabahı altı. Altın gününe bir gün var. Uyuyamadın; tuşlu telefon masada, ekranı karanlık.'],
      [N, 'Kendi telefonunda bilinmeyen bir numaradan gece üçte gelmiş bir mesaj var: “Kimsin sen. Numaranı neden verdin.” Başka bir şey yok.', 'k3_teslim_numara'],
      [N, 'Kuzey gece yarısı yazmış: “Uyuyamıyorum. Ama o bank iyi geldi.”', 'gece_saril'],
      [N, 'Kuzey gece yarısı yazmış: “Söz verdin. Unutma.” Altında bir serçe parmağı emojisi.', 'gece_soz'],
      [N, 'Kuzey gece yarısı yazmış: “Babaanneme maydanoz esprisini anlattım. Güldü. Bu hafta ilk kez.”', 'gece_saka'],
      [N, 'Rüstem sabah yedide yazıyor: “Sekizde Vatan. Kahvaltı etme, dürüm var.”']],
      next: 'd0b' },

    d0b: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Sabahat Teyze sabah altıda kalkıp sana poğaça yapmış. Kapıdan çıkarken cebine iki tane daha koyuyor: “Biri Başkomiser’e.”', 'c3_gece_sabahat'],
      [N, 'Duru sabah altıda bir fotoğraf atıyor: Sabahat Teyze’nin kanepesinde, battaniyeye sarılı, yanında bir bardak ıhlamur. “Teyze horluyor, söyleme.”', 'c3_gece_duru'],
      [N, 'Vatan’a giderken Söğütlüçeşme’deki büfeye uğruyorsun. Hamdi Abi çayı koyup sesini alçaltıyor.'],
      [N, '“Beyaz araba dünden beri yok” diyor. “Ama dün gri takımlı biri gazete aldı, ‘Kargoyol’da çalışan biri buradan biner mi’ diye sordu. Limon kokuyordu.”'],
      [N, 'Hamdi Abi tezgâhın altından bir gazete çıkarıyor. Adam unutmuş. İlanlar sayfasında bir ilan dolma kalemle daire içine alınmış.'],
      [N, '“Netiş Çağrı Hizmetleri eleman arıyor. Yaşlılarla iletişimi güçlü, sabırlı, sesi güven veren adaylar.”'],
      [N, 'Hamdi Abi gazeteyi tezgâha koyup üstüne çay tabağını yerleştiriyor; rüzgâr sayfaları çevirmesin diye. Bekliyor.']],
      ipucu: 'Bir ilan, bir dolma kalem. Ne yaptığın, bu sesin nerede eleman aradığını kimin bileceğini değiştirir.',
      choices: [
        { t: 'İlanı yırt, cebine koy. Rüstem’e götür.', to: 'd1', set: 'c4_ilan_al', guven: { rustem: +1 } },
        { t: 'Fotoğrafını çek, gazeteyi Hamdi Abi’ye geri ver: “Adam dönerse sakla.”', to: 'd1', set: 'c4_ilan_hamdi' },
        { t: 'Gazeteyi bırak. “Abi, bu adamı bir daha görürsen bana yaz.”', to: 'd1', set: 'c4_hamdi_gozcu' }] },

    d1: { set: 'resmi_daire', on: ['rustem'], sure: 12, lines: [
      [N, 'Vatan, dördüncü kat. Rüstem’in panosunda kırk bir fotoğraf ve kırk ikincinin yerinde bir soru işareti. Masada bir dürüm, yanında bir İstanbulkart.'],
      [N, 'Kartı sen getirmiştin; Rüstem onu iki parmağının arasında bir sigara gibi çeviriyor.', 'kart_al'],
      ['rustem', 'Kart suya düştü sandık. Bir balıkçı oltasıyla çıkarmış, iskele memuruna vermiş. Şans dediğin böyle bir şey.', '!kart_al'],
      ['rustem', 'Tayfun Kaya. Yirmi üç yaşında, Bayrampaşa’da oturuyor. Son on dolumu Mecidiyeköy metrobüs durağında, hep sabah dokuzu çeyrek geçe.'],
      ['rustem', 'Bu kartı ona geri verebiliriz, iz sürmek için. Ya da ben dosyaya koyarım, mahkemede çıkar. Sen karar ver. Bu çocuk senin yüzünü gördü.'],
      [N, 'Rüstem dürümünü ısırıp bekliyor. Panodaki kırk bir yüz sana bakıyor.']],
      ipucu: 'Bir kartı kimin elinde bıraktığın, o çocuğun bir gün kime döneceğini belirler.',
      choices: [
        { t: '“Kart sizde kalsın. Siz bulun onu.”', to: 'd1b', set: 'k4_kart_rustem', delil: 'kart', adim: 'c4_muzik.kart', guven: { rustem: +1 }, varsayilan: true,
          buyuk: 'Tayfun’un kartını Başkomiser’e bıraktın.' },
        { t: '“Kartı bana verin. Bir gün ona kendim geri vermek istiyorum.”', to: 'd1b', set: 'k4_kart_sende', delil: 'kart', adim: 'c4_muzik.kart', guven: { tayfun: +1 },
          buyuk: 'Tayfun’un kartını kendi cebine koydun.' }] },

    d1b: { set: 'resmi_daire', on: ['rustem'], lines: [
      [N, 'Rüstem kartı çekmeceye koyup dosyaların üstünden bir kâğıt çekiyor. Müdürlükten bir yazı; altı imzalı.'],
      ['rustem', 'Pazartesiye kadar yeni delil yoksa kırk bir dosya birleşir, arşive iner. Savcı Bey kırk ikinciyi arar, biz de kırk ikinci dosyayı açarız. Hep böyle.'],
      [N, 'Netiş ilanını masaya koyuyorsun. Rüstem dolma kalemin izine bakıp “Dolma kalem kullanan dolandırıcı” diyor. “İlk kez görüyorum.”', 'c4_ilan_al'],
      ['rustem', 'Sabahat Hanım’ın poğaçası mı bu? Söyle, Başkomiser teşekkür ediyor.', 'c3_gece_sabahat'],
      [N, 'Rüstem dürümün kâğıdını katlayıp çöpe atıyor. Gözü panodaki soru işaretinde.'],
      ['rustem', 'Kırk bir dosya. Sahiplerinin çoğu bana her bayram telefon eder: “Bir şey çıktı mı evladım?” Ben de her bayram “Yakında” derim.']],
      ipucu: 'Rüstem’in zamanı az. Ne söylediğin, bu dosyanın pazartesi açık kalıp kalmayacağını değiştirebilir.',
      choices: [
        { t: '“Pazartesiye kadar size bir delil getireceğim. Söz.”', to: 'd1e', set: 'c4_rustem_soz', guven: { rustem: +1 } },
        { t: '“Korkuyorum, Başkomiser. Bu adam beni tanıyor olabilir.”', to: 'd1e', set: 'c4_rustem_korku' },
        { t: '“Elif’i bana verin. Plazada bir göz daha olsun.”', to: 'd1e', set: 'c4_rustem_elif' }] },

    d1e: { set: 'sokak', on: ['tayfun'], lines: [
      [N, 'Rüstem yalnızca başını sallıyor. “Söz verme” diyor. “Getir.”', 'c4_rustem_soz'],
      [N, 'Rüstem sana uzun uzun bakıyor. “İyi” diyor. “Korkan dikkat eder.” Masanın altından bir düdük çıkarıp sana veriyor.', 'c4_rustem_korku'],
      [N, 'Rüstem telefonu kaldırıyor: “Elif, bir saate kadar Mecidiyeköy’desin. Kargo kurye kılığında.”', 'c4_rustem_elif'],
      [N, 'Dokuzu on geçe Mecidiyeköy, metrobüs durağının üst geçidi. Aşağıda turnikeler ötüyor; insanlar akıyor.'],
      [N, 'Dokuzu on dört geçe kapüşonlu bir çocuk turnikeden geçiyor. Hafifçe topallıyor; yeni bir kart basıyor, eskisi kayıp.'],
      [N, 'Çocuk plazanın döner kapısından giriyor. Camın ardından asansörü görüyorsun: çocuk biniyor ve bir düğmeye basıyor. Ekranda bir rakam yanıyor: 9.'],
      [N, 'Çocuk asansörün aynasında bir an kendine bakıyor ve kapüşonunu indiriyor. Yorgun bir yüz; yirmi üç yaşında olduğuna inanmak zor.']],
      next: 'd1f' },

    d1f: { set: 'ofis', lines: [
      [N, 'Asansörde yaşlı bir temizlik görevlisi var; elinde açık bir pasta kutusu. Kutunun üstünde keçeli kalemle yazılmış: “Hat 2. İyi ki doğdun C. Bey.”'],
      [N, 'Görevli seni tanıyor; dün dokuzuncu katta gördüğü yüz. “Kızlar bitiremedi, atacaklardı” diyor. “Al bir dilim, yazık.”', 'c3_temizlik_sor'],
      [N, 'Görevli kutuyu sana uzatıyor. “Dokuzun pastası” diyor. “Her ay birinin doğum günü olur orada. Bu ay patronun.”', '!c3_temizlik_sor'],
      [N, 'Pastanın üstünde çikolatayla bir telefon ahizesi çizilmiş. Yarısı yenmiş.'],
      [N, 'Asansör dokuzuncu katı geçerken görevli kutunun kapağını kapatıyor. “Patron pastayı sevmez” diyor. “Ama kızlar her ay alır, gönlü olsun diye.”'],
      [N, 'Asansör on ikinci katta duruyor. Kapı açılınca Duru’nun sesi koridordan geliyor; bir müşteriye “Yarın, söz” diyor.']],
      ipucu: 'Bir dilim pasta, bir isim harfi. Ne yaptığın, asansörde biriyle karşılaştığında ne bileceğini değiştirir.',
      choices: [
        { t: 'Bir dilim al. “C. Bey kim, tanır mıyım?”', to: 'd2', set: 'c4_pasta_sor' },
        { t: 'Kutunun fotoğrafını çek, pastayı geri ver.', to: 'd2', set: 'c4_pasta_foto', guven: { rustem: +1 } },
        { t: '“Sağ olun, tatlı yemiyorum.” Kat düğmesine bas.', to: 'd2', set: 'c4_pasta_yok' }] },

    d2: { set: 'ofis', on: ['duru'], lines: [
      [N, 'Saat on, on ikinci kat. Duru’ya her şeyi anlatıyorsun: kartı, dokuzuncu katı, asansördeki rakamı.'],
      ['duru', 'Tamam. Bir planım var. Sen bilgi işleme in. Hakan’ın santral ekranı orada; hangi hat nereye bağlı, hepsi görünüyor.'],
      ['duru', 'Ben de tuşlu telefondan Savcı Bey’i ararım. Sabahat Teyze olarak. Onu beklemeye almasını sağlarım. Beklemedeki hat ekranda görünür.'],
      [N, 'Duru dolabından mor bir hırka çıkarıyor; Sabahat Teyze’nin hırkasına benziyor. Giyiyor, gözlüğünü burnunun ucuna indiriyor ve bir anda yetmiş dört yaşına giriyor.'],
      ['duru', 'Bir konu lazım. Teyzeler neyle oyalanır? Bir şey seç, ben oynarım.'],
      [N, 'Az önce lobide kurye yeleği giymiş bir kadın görmüştün; Elif. Göz göze gelmiştiniz, o başını çevirmişti. Şimdi o da binada.', 'c4_rustem_elif']],
      ipucu: 'Duru bir teyzeyi oynayacak. Ona hangi hikâyeyi verdiğin, Savcı Bey’i ne kadar hatta tutacağını belirler.',
      choices: [
        { t: '“Fasulye. Ocakta bir tencere, bitmeyen bir tarif.”', to: 'd2c', set: 'oyalama_fasulye', adim: 'c4_muzik.oyalama', guven: { duru: +1 } },
        { t: '“Kanarya. Kafesten kaçan bir kuş, bütün evde bir kovalamaca.”', to: 'd2c', set: 'oyalama_kanarya', adim: 'c4_muzik.oyalama', guven: { duru: +2 } },
        { t: '“Tansiyon. Başım dönüyor oğlum, ilacımı içeyim.”', to: 'd2c', set: 'oyalama_hasta', adim: 'c4_muzik.oyalama', guven: { rustem: +1 } }] },

    d2c: { set: 'ofis', on: ['duru'], lines: [
      [N, 'Duru tuşlu telefonu kulağına götürüyor. “Savcı Bey, oğlum, ben Sabahat” diyor; sesi titrek, tatlı ve kırk yıllık.'],
      [N, 'Duru fasulyeyi anlatıyor: akşamdan ıslatılmış, soğanı yemeklik yağda öldürülmüş, salçası ev yapımı. Savcı Bey “Sabahat Hanım, sizi beklemeye alıyorum” diyor.', 'oyalama_fasulye'],
      [N, 'Duru bir anda bağırıyor: “Paşa! Paşa kaçtı! Oğlum bir dakika!” Telefonu bırakıp masanın etrafında koşuyor. Savcı Bey “Beklemeye alıyorum” diyor.', 'oyalama_kanarya'],
      [N, 'Duru sesini zayıflatıyor: “Oğlum, başım dönüyor, bir dakika, ilacım.” Savcı Bey bir an duraksıyor, sonra “Tabii Sabahat Hanım, beklemeye alıyorum” diyor.', 'oyalama_hasta'],
      [N, 'Telefondan dört nota sızıyor. Duru başparmağını kaldırıyor: hat beklemede. Merdivene koşuyorsun.']],
      next: 'd3' },

    d3: { set: 'ofis', mood: 'gergin', on: ['duru'], lines: [
      [N, 'Bilgi işlem odası dar, soğuk ve uğulduyor. Hakan sigara molasında; kapı kartı masanın üstünde unutulmuş. Duvardaki ekranda satır satır hatlar akıyor.'],
      [N, 'Satırlardan biri yanıp sönüyor: “Kat 9 · Netiş · 1 hat beklemede · 04:12.” Kulaklığında Duru’nun telefonundan gelen dört nota, ekrandaki sayaçla aynı anda.'],
      [N, 'On dördüncü saniyede hıçkırık. Ekranda sayaç bir saniye takılıyor. Aynı müzik, aynı santral, aynı bina. Savcı Bey dokuzuncu katta.'],
      [N, 'Telefonun cebinde. Bir video çekersen Rüstem’in eline bir delil geçer; ama ekranın önünde, kameranın gördüğü yerde, Hakan’ın kartı da var.']],
      ipucu: 'Bir ekranın fotoğrafı bir savcıyı ikna edebilir. Bir arkadaşın işini de yakabilir.',
      choices: [
        { t: 'Telefonla ekranın videosunu çek. Sayaç, satır ve kulağındaki müzik.', to: 'd3b', set: 'k4_panel_foto', delil: 'muzik', adim: 'c4_muzik.panel', guven: { rustem: +2 },
          buyuk: 'Santral ekranının videosunu çektin.' },
        { t: 'Yalnızca bak ve ezberle. Hakan’ı yakmayalım.', to: 'd3b', set: 'k4_panel_bak', adim: 'c4_muzik.panel', guven: { duru: +1 },
          buyuk: 'Santral ekranını yalnızca ezberledin, Hakan’ı korudun.' }] },

    d3b: { set: 'ofis', mood: 'gergin', on: ['serkan'], lines: [
      [N, 'Videoyu çekip telefonu cebine sokuyorsun. Tam o anda kapı açılıyor.', 'k4_panel_foto'],
      [N, 'Ekrana son bir kez bakıp satırı ezberliyorsun. Tam o anda kapı açılıyor.', 'k4_panel_bak'],
      [N, 'Kapıda Serkan Bey duruyor. Tableti elinde, kravatı gevşemiş, yüzü kırmızı.'],
      ['serkan', 'Ne işin var burada? Bilgi işleme girişin yok. Hakan nerede?'],
      ['serkan', 'Dün polis dedin, bugün bilgi işlem. Bir şey arıyorsun sen.', 'k3_izin_dogru']],
      ipucu: 'Serkan Bey bir şeyden korkuyor. Ona ne söylediğin, korkusunu kime taşıyacağını belirler.',
      choices: [
        { t: '“Kulaklığım bozuldu. Hakan’dan yenisini istiyordum.”', to: 'd3c', set: 'serkan_kulaklik' },
        { t: '“Dokuzuncu katı tanıyor musunuz Serkan Bey?”', to: 'd3c', set: 'serkan_soru', guven: { rustem: -1 } },
        { t: 'Kulaklığa fısılda: “Duru, imdat.”', to: 'd3c', set: 'serkan_duru', guven: { duru: +1 } }] },

    d3c: { set: 'ofis', mood: 'gergin', on: ['serkan', 'duru'], lines: [
      [N, 'Kablonun ucunu gösteriyorsun. Serkan Bey kabloya bakıp ikna olmuş gibi başını sallıyor ama gözü ekranda. “Masana dön” diyor.', 'serkan_kulaklik'],
      [N, 'Serkan Bey’in yüzü bembeyaz oluyor. Tableti iki eliyle tutuyor. “Hangi dokuzuncu kat?” diyor. “Burada on dokuz kat var.” Sesi bir buçuk ton yükselmiş.', 'serkan_soru'],
      [N, 'İki dakika sonra koridordan bir yangın alarmı sesi geliyor. Herkes merdivene koşuyor. Serkan Bey küfredip çıkıyor. Duru alarm düğmesinin yanında, hırkasıyla masum masum duruyor.', 'serkan_duru'],
      [N, 'Masana döndüğünde Duru telefonu kapatıyor. Kırk yedi dakika. Hırkayı çıkarıp gözlüğünü yerine koyuyor; yeniden yirmi yedi yaşında.']],
      next: 'd3d' },

    d3d: { set: 'ofis', on: ['duru'], lines: [
      [N, 'Duru sandalyesinde geriye yaslanıp tavana bakıyor, sonra sana dönüyor.'],
      ['duru', 'Kırk yedi dakika. Fasulyeyi üç kere pişirdim. Savcı Bey bana “Sabahat Hanım, sesiniz bugün çok genç” dedi. Bir an korktum.'],
      ['duru', 'Dün sabah kaydettiğim sesi on kere dinledim, ondan bu kadar iyi oldu. Ama genç dedi işte.', 'c3_duru_kayit'],
      ['duru', '“Önce oğlum, sonra kızım” dedim. Sen söylemiştin. Bir kere bile şaşırmadım.', 'c3_duru_ders']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Rekor kırdın.', y: 1, cevap: 'Ortalamamı patlattım. Serkan’ı da.' }, { t: '(hırkayı katla)', y: 0 }, { t: 'Çok tehlikeliydi.', y: -1, cevap: 'Tehlikeli değildi. Fasulyeydi.' }] }],
      next: 'd3g' },

    d3g: { set: 'ofis', on: ['duru', 'serkan'], lines: [
      [N, 'Saat beşte Serkan Bey Duru’nun masasına bir kâğıt bırakıyor. Üstünde “Tutanak” yazıyor; altında boş bir imza yeri.'],
      ['serkan', 'Kırk yedi dakikalık bir çağrı. Kayıt yok, müşteri numarası yok. Duru, ya açıklarsın ya imzalarsın.'],
      ['serkan', 'Bir de yangın alarmı. Kamera seni gösteriyor. Şaka mı bu?', 'serkan_duru'],
      [N, 'Duru kâğıda bakıyor; ikinci tutanak bu ay. Üçüncüsü işten çıkarma demek. Kalemi eline alıyor ama imzalamıyor.'],
      [N, 'Cam bölmenin içinde Serkan Bey’in telefonu yine çalıyor; dahili, 9 ile başlıyor. Serkan Bey bu sefer açmıyor.']],
      ipucu: 'Duru senin için bir şey yaptı ve bedelini o ödeyecek. Ne yaptığın, onun bu işte kalıp kalmayacağını değiştirebilir.',
      choices: [
        { t: '“O çağrıyı ben istedim Serkan Bey. Tutanağı bana yazın.”', to: 'd3e', set: 'c4_tutanak_sen', guven: { duru: +1 } },
        { t: 'Duru’ya fısılda: “İmzala. Sonra konuşuruz. Bu adamı başka yerden vuracağız.”', to: 'd3e', set: 'c4_tutanak_duru' },
        { t: '“Serkan Bey, o hat bizim bekleme müziğimizi çalıyor. Bakmak ister misiniz?”', to: 'd3e', set: 'c4_tutanak_muzik' }] },

    d3e: { set: 'ofis', mood: 'gece', on: ['cuneyt', 'duru'], lines: [
      [N, 'Serkan Bey tutanağı senin önüne çeviriyor. İmzalıyorsun. Duru masanın altından elini bir an sıkıyor.', 'c4_tutanak_sen'],
      [N, 'Duru imzalıyor. Kâğıdı Serkan Bey’e uzatırken eli titremiyor; ama asansöre kadar hiç konuşmuyor.', 'c4_tutanak_duru'],
      [N, 'Serkan Bey bir an donup kalıyor. Tutanağı katlayıp cebine koyuyor. “Unutun” diyor. “İkiniz de.”', 'c4_tutanak_muzik'],
      [N, 'Akşam altı, asansör. İçeride altı kişi: sen, Duru, iki stajyer, bir kargo koliyle bir kurye ve kömür grisi takımlı, limon kolonyalı adam.'],
      [N, 'Adam Duru’ya dönüp gülümsüyor. Duru hırkayı koluna atmış; mor yünü adamın gözüne takılıyor.'],
      [N, 'Sabah temizlikçinin söylediği aklında: “C. Bey, ahizeli pastanın sahibi. Çok kibar adamdır.”', 'c4_pasta_sor'],
      ['cuneyt', 'Hırkanız çok güzel. Annem de böyle hırkalar örerdi. Terziydi. Yaşlı kadınların elinden çıkan şeyler başka olur.'],
      [N, 'Dokuzuncu katta kapı açılıyor. Adam inmeden önce bir an duraksıyor ve sana dönüyor.'],
      ['cuneyt', 'Siz de iyi bakın kendinize. Bir şey soracağım: kanaryanızın adı ne?'],
      [N, 'Kapı kapanıyor. Duru’nun eli koluna yapışıyor. Asansör sekizinci kata inerken ikiniz de nefes almıyorsunuz.']],
      next: 'd3f' },

    d3f: { set: 'ofis', mood: 'gece', on: ['duru'], lines: [
      [N, 'Asansör zemin kata iniyor. Duru’nun sesi titriyor.'],
      ['duru', 'Kanarya. Kanarya dedi.'],
      ['duru', 'Bugün telefonda ben kanarya demedim, fasulye dedim. Kim kanarya dedi?', 'oyalama_fasulye'],
      ['duru', 'Bugün telefonda Paşa kaçtı dedim. O sesti. Asansördeki adam Savcı Bey.', 'oyalama_kanarya'],
      ['duru', 'Ben tansiyon dedim. Ama Nevin Hanım’ın kanaryası var, değil mi? Senin son çağrın.', 'oyalama_hasta'],
      [N, 'Nevin Hanım’ın kanaryasının adı Paşa. Bunu yedi dakika konuşup öğrenmiştin; ve o çağrı Kargoyol’un sisteminde kayıtlı.', 'k1_cagri_uzun'],
      [N, 'Döner kapıdan çıkıyorsunuz. Duru telefonunu kapatıp yeniden açıyor.'],
      [N, 'Kapının önünde Elif kurye yeleğini çıkarıp sana kısa bir işaret yapıyor: asansördeki adamı görmüş, takipte.', 'c4_rustem_elif']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Sakin ol.', y: 0, cevap: 'Sakinim. Telefonum sakin değil.' }, { t: '(elini tut)', y: 1 }, { t: 'Rüstem’e söyleyelim.', y: 0, cevap: 'Söyleyelim. Şimdi.' }] }],
      next: 'g4sohbet' },

    g4sohbet: { set: 'vapur', lines: [
      [N, 'Kadıköy vapurunda Duru camdan dışarı bakıyor; dudakları kıpırdıyor, asansördeki sesi tekrar ediyor. Telefonun titriyor: Kuzey, setten.']],
      ipucu: 'Kuzey her şeyi ışıkla düşünür. Ona bir gölge göstermek, bir plan istemekten fazlasını söyler.',
      oyun: { tur: 'sohbet', kim: 'kuzey', soru: 'Kuzey setten yazıyor.', akis: [
        ['kuzey', 'bugün nasıldı'],
        ['kuzey', 'ben bir sahnede üç saat bir gölgeyle uğraştım. oyuncunun burnunun gölgesi dudağına düşüyordu'],
        { secenek: [
          { t: 'Asansördeki adamın gölgesini ezberledim. Sol yanağında.', y: 1, sonuc: 'golge', cevap: [['kuzey', 'gölgesini mi'], ['kuzey', 'sen benden iyi ışıkçı olursun']] },
          { t: 'Bir plan lazım Kuzey. Yarın altın günü.', y: 0, cevap: [['kuzey', 'plan. tamam. düşünüyorum']] },
          { t: 'Kötüydü. Sonra anlatırım.', y: -1, cevap: [['kuzey', 'sonra. tamam']] }] },
        ['kuzey', 'akşam kadıköy’e geliyorum. duru da gelsin. ben yemek ısmarlıyorum'],
        { secenek: [
          { t: 'Gelelim.', y: 1, cevap: [['kuzey', 'güzel. mum ışığı olan bir yer biliyorum']] },
          { t: 'Duru yorgun ama gelir.', y: 0, cevap: [['kuzey', 'yorgunlar çok yer. iyi']] }] }],
        sonucMetni: { iyi: 'Kuzey bir ampul emojisi gönderiyor. Sonra bir tane daha.', orta: 'Kuzey “tamam” yazıyor.', kotu: 'Kuzey çevrimdışı oluyor.' } },
      choices: [
        { t: 'Kuzey’e gölgeyi anlattın.', to: 'd4', sonuc: 'golge', set: 'g4_kuzey_golge', guven: { kuzey: +1 } },
        { t: 'Kuzey’le yazıştın.', to: 'd4', set: 'g4_kuzey_plan' }] },

    d4: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      [N, 'Akşam dokuz, Kadıköy. Bir meyhaneyle bir kahvenin arasında bir yer; masalarda mumlar, tavanda eski bir pervane.'],
      [N, 'Kuzey bir köşe masayı tutmuş. Duru’yu görünce ayağa kalkıp elini sıkıyor. Duru “Sonunda yüz yüze” diyor; Kuzey gülüyor.'],
      ['kuzey', 'Üç kişilik masada hep biri ortada kalır. Sette de böyledir; ışığın ortasına kim girerse sahne onun.'],
      [N, 'Masada bir sandalye Kuzey’in yanında, bir sandalye Duru’nun yanında, bir sandalye masanın başında. İkisi de sana bakıyor.'],
      [N, 'Duru tutanak hikâyesini Kuzey’e anlatıyor: “Ben imzalayacaktım, bu üstüne aldı.” Kuzey sana bakıp kaşını kaldırıyor.', 'c4_tutanak_sen'],
      [N, 'Pasta fotoğrafını Kuzey’e gösteriyorsun. “Ahize” diyor. “Bu adam pastasına bile işini çizdiriyor.”', 'c4_pasta_foto']],
      ipucu: 'Bir masada kimin yanına oturduğun, bu akşam kimin sana daha çok anlatacağını belirler.',
      choices: [
        { t: 'Kuzey’in yanına otur.', to: 'd4b', set: 'masa_kuzey', guven: { kuzey: +1 } },
        { t: 'Duru’nun yanına otur.', to: 'd4b', set: 'masa_duru', guven: { duru: +1 } },
        { t: 'Masanın başına geç. İkisi de karşında.', to: 'd4b', set: 'masa_orta', guven: { kuzey: +1, duru: +1 } }] },

    d4b: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      [N, 'Kuzey’in yanına oturuyorsun. Kuzey bir an şaşırıyor, sonra mumu senin tarafına itiyor. “Işık sende dursun” diyor.', 'masa_kuzey'],
      [N, 'Duru’nun yanına oturuyorsun. Duru omzunu hafifçe seninkine çarpıyor. Kuzey bunu görüp gülümsüyor ama bir şey demiyor.', 'masa_duru'],
      [N, 'Masanın başına oturuyorsun. Kuzey “Yönetmen koltuğu” diyor. Duru “Ben başrolüm” diyor. İkisi aynı anda gülüyor.', 'masa_orta'],
      [N, 'Masaya patlıcan, haydari ve sigara böreği geliyor. Kuzey sigara böreğini görünce “babaanneminkiler daha iyi” diyor, sonra iki tane yiyor.'],
      ['duru', 'Kendi sesim sıkıcı. Bunu biliyor musunuz? Bütün gün başkalarının sesiyle konuşuyorum çünkü kendiminkini kimse dinlemiyor.'],
      ['kuzey', 'Ben dinlerim. Işıkçılar en iyi dinleyicidir. Kimse bize bir şey söylemez, biz de herkesi duyarız.']],
      next: 'g4sira' },

    g4sira: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      ['kuzey', 'Dur. Baştan anlat. Ben sette her sahneyi sırayla çekerim, yoksa gölgeler karışır.']],
      ipucu: 'Sabah turnike, sonra hırka ve telefon, sonra bilgi işlem, en son asansör.',
      oyun: { tur: 'sira', soru: 'Günü Kuzey’e sırayla anlat.', hata: 3, kartlar: [
        'Topallayan çocuk asansöre biniyor: “9.”',
        'Duru mor hırkayı giyiyor.',
        'Duru Savcı Bey’i oyalıyor, dört nota.',
        'Bilgi işlemde santral ekranı.',
        'Serkan Bey kapıda.',
        'Asansörde: “Kanaryanızın adı ne?”'] },
      choices: [
        { t: 'Günü Kuzey’e sırayla anlattın.', to: 'g4sira2', sonuc: 'dogru', set: 'g4_gun_sira', adim: 'c4_muzik.anlat', guven: { kuzey: +1 } },
        { t: 'Gün peçetede birbirine girdi.', to: 'g4sira2', set: 'g4_gun_karisik' }] },

    g4sira2: { set: 'kafe', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      ['kuzey', 'Tamam. Altı sahne. Son sahnede asansör. Asansörlerde ışık hep kötüdür, herkesin yüzü bir yalancınınki gibi görünür.', 'g4_gun_sira'],
      ['duru', 'Hayır, hırka önce, telefon sonra. Kostüm her zaman önce gelir. Bunu tiyatroda ilk gün öğretirler.', 'g4_gun_karisik'],
      [N, 'Kuzey peçeteye bir kat planı çiziyor: on iki, dokuz, asansör, yangın merdiveni. Yangın merdiveninin yanına bir yıldız koyuyor.'],
      ['kuzey', 'Yangın merdivenleri sette en iyi kamera yerleridir. Kimse oraya bakmaz.']],
      next: 'd5' },

    d5: { set: 'sokak', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      [N, 'Gece yarısı, Kadıköy’ün arka sokakları. Kuzey’le Duru önden yürüyor; Duru bir şey anlatıyor, Kuzey eğilip dinliyor.'],
      [N, 'Bir sokak lambasının altında Kuzey durup Duru’nun yüzündeki gölgeyi işaret ediyor. Duru “Kaşımın gölgesi mi?” diyor ve ikisi gülüyor.'],
      ['duru', 'Bu adam ışıktan bahsederken başka biri oluyor. Sana yakışır.'],
      [N, 'Duru bunu sana fısıldıyor, Kuzey duymadan. Sonra bir adım geride kalıp ikinizi önüne alıyor.'],
      ['duru', 'Tutanağı imzaladım ya. Bir hakkım kaldı. Onu da sizin için harcarım, haberiniz olsun.', 'c4_tutanak_duru']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sus.', y: 0, cevap: 'Sustum. Ama dedim.' }, { t: '(gülümse)', y: 1 }, { t: 'Sana daha çok yakışır.', y: 0, cevap: 'Bana mı? Ben sahneye yakışırım.' }] }],
      next: 'd5b' },

    d5b: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Duru taksiye biniyor. Kuzey seni sokağın sonuna kadar yürütüyor, bir an susup ellerini cebine sokuyor.'],
      ['kuzey', 'Set amiri yerime başka ışıkçı aldı. Bugün söyledi. Bir yıl çalıştım onlarla.', 'c3_set_atla'],
      ['kuzey', 'Sabah beşte Beykoz’daydım. Bütün gün bir duvarın gölgesini kovaladım. Bir an bile aklım babaannemden çıkmadı.', '!c3_set_atla'],
      [N, 'Sokak lambası Kuzey’in yüzüne yandan vuruyor. Bu sefer gölgeyi düzeltmiyor.'],
      ['kuzey', 'Babaannem yarın on iki kadına ne diyecek, onu düşünüyorum. Altınları ben kaybettim gibi geliyor.']],
      ipucu: 'Kuzey bir şey istemiyor. Ne söylediğin, yarın sabah kendini nasıl hissedeceğini değiştirebilir.',
      choices: [
        { t: '“Kargoyol’un depo vardiyasına ışıkçı lazım değil ama adam lazım. Bir sorayım mı?”', to: 'd6', set: 'c4_kuzey_is' },
        { t: 'Bir şey deme. Ceketinin yakasını düzelt.', to: 'd6', set: 'c4_kuzey_yaka', guven: { kuzey: +1 } },
        { t: '“Yarın gün var. Sen babaannenin ışıkçısısın, yeter.”', to: 'd6', set: 'c4_kuzey_gun', guven: { sabahat: +1 } }] },

    d6: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Gece bir. Evin mutfak masasında tuşlu telefon, kendi telefonun ve bir İstanbulkart.', 'k4_kart_sende'],
      [N, 'Gece bir. Evin mutfak masasında tuşlu telefon ve kendi telefonun. Kombi tıkırdıyor.', 'k4_kart_rustem'],
      [N, 'Tuşlu telefon titriyor. Bir mesaj: “Sabahat Hanım, yarın altın gününüz var değil mi? Saadet Hanım’a selamımı iletin. Kırkıncı yıl kutlu olsun.”'],
      [N, 'Altın gününün tarihini, Saadet’in adını, kırkıncı yılı biliyor. Bunları kimseye söylemedin. Bunlar bir defterde yazılı, bir de bir çağrı kaydında.'],
      [N, 'Videoyu Rüstem’e yolluyorsun. Rüstem bir dakika sonra yazıyor: “Dokuzuncu kat. Netiş. Savcıyı arıyorum.”', 'k4_panel_foto'],
      [N, 'Rüstem’e ekranı anlatıyorsun. Rüstem bir dakika sonra yazıyor: “Bir video olsaydı savcıyı bu gece arardım. Neyse.”', 'k4_panel_bak'],
      [N, 'Rüstem’in bir mesajı daha: “Söz verme demiştim. Getirdin.”', 'c4_rustem_soz'],
      [N, 'Hamdi Abi’den bir mesaj: “Gri takımlı yine geldi. Gazetesini sordu. ‘Atmıştım’ dedim.”', 'c4_hamdi_gozcu'],
      [N, 'Kuzey’den yarım saat önce bir mesaj gelmiş: “Yakamı düzelttin. Kimse düzeltmezdi. İyi geceler.”', 'c4_kuzey_yaka'],
      [N, 'Hamdi Abi gazetenin fotoğrafına bir not eklemiş: “Adam gazetesini sordu, ‘bende’ dedim. ‘Kalsın’ dedi, gülümsedi.”', 'c4_ilan_hamdi'],
      [N, 'Kuzey’den yarım saat önce bir mesaj gelmiş: “Yarın babaannemin ışıkçısıyım. Sen de yanımdasın, değil mi?”', 'c4_kuzey_gun']],
      gelecek: 'Yarın altın günü. Savcı Bey her şeyi biliyor. Ve kese hâlâ boş.' }
  }
};
