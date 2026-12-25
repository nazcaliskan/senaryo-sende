import { N } from '../_ortak.js';

// Duvar İnce, Kira Kalın · Bölüm 3: "Kapıdaki Yabancı"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EVARKADASI_KANON.md
// Kombi bakımı: Tolga (sesi Duvar_1), Nevzat Bey, kombici Şükrü Usta (yalnızca anlatıcı). Banyoda ıslak makosen izi. Kira zarfı:
// Ocak'tan itibaren 38.000. Tolga Ece'ye "doktor hanım" diyor (kefil annesi, sözleşmede "kızım tıp 6. sınıf"). İskelede senin
// kapüşonlunu giyen genç. Gece Fırını'nda hamur yoğuran Ece. Çatı arasında ateşli bir genç: "Abla."
// Mekânlar: ev, apartman, sokak, iskele.
// Önceki bölümlerden okunanlar: k2_kayit_sakla / k2_kayit_sil, k2_ece_zorla / k2_ece_birak, k1_ege_ortak.
// Büyük kararlar: k3_kira_imza / k3_kira_ret (c2, Tolga'nın zarfı), k3_cati_gir / k3_cati_sus (c7, çatı kapısı; süreli).
// Genişletme (2026-12): c2s Şükrü Usta'nın bakım fişi (g3_sukru_fis / g3_sukru_cay -> c3r) · c4k Hülya'nın kargosu, steteskop
// (g3_kutu_kapi / _masa / _geri -> c4e) · c5p Saniye Teyze'nin kaçan kedisi Paşa (g3_pasa_al / g3_pasa_birak -> c6, c8).
// Mini oyunlar: g3ara Tolga'nın dokunduğu yerler (ara) · g3anne annenle yazışma (sohbet) · c7 süreli karar.

export const cast = {};

const G = 'bahce';

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Buzdolabına yabancı, yuvarlak bir el yazısı düştü: “Yoğurdu da ben yedim.” Gri kapüşonlun gardıroptan kayboldu.'],
    ['Umut’un mikrofonu salı sabahı boş evinde bir erkek sesi kaydetti. Kaydı saklamasını istedin.', 'k2_kayit_sakla'],
    ['Umut’un mikrofonu salı sabahı boş evinde bir erkek sesi kaydetti. Kaydı sildirdin; sesi ikiniz de unutmadınız.', 'k2_kayit_sil'],
    ['Ece’nin telefonundaki çocuğu sordun. Ece kapısını kilitledi.', 'k2_ece_zorla'],
    ['Ece’ye zaman verdin. Kapısını ilk kez kilitlemedi.', 'k2_ece_birak']],
  gorevler: [
    { id: 'e3_kira', ad: 'Kapıdaki yabancı', alt: 'Kombi bakımı bahane. Gelen adam evini fotoğraflayan adam. Ne istiyor?',
      adimlar: [{ id: 'tolga', ad: 'Tolga’yı izle' }, { id: 'iz', ad: 'Banyodaki izi yakala' }, { id: 'anne', ad: 'Annenle konuş' },
        { id: 'kapusonlu', ad: 'Kapüşonlunun peşine düş' }], gerek: 3,
      odul: { guven: { ece: +1 }, not: 'Ece sana daha çok güveniyor.' } }],
  nodes: {
    g3soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısını çeyrek geçiyor. Merdivenin en üstünde biri, elinde bir kese kâğıdı ve bir termosla duruyor.'],
      [N, 'Çatı kapısının asma kilidine anahtarı sokup çok yavaş çeviriyor. Kâğıt hışırdıyor.'],
      [N, 'İçeriden kısık bir ses geliyor: “Abla?” Kapı açılıyor, kapanıyor. Merdiven ışığı sönüyor.']],
      next: 'c0' },

    c0: { set: 'ev', mood: G, bolum: 'Bölüm 3 · Kapıdaki Yabancı', on: ['nevzat', 'tolga'], lines: [
      [N, 'Saat onu iki geçe kapı çalıyor. Nevzat Bey’in arkasındaki adam “Günaydın” diyor. Bu sesi tanıyorsun: Duvar_1.'],
      [N, 'Lacivert takım, kravat yok, saçlar jöleyle geriye taranmış. Ayağında çorapsız, parlak, kahverengi makosenler var. Ağzında sakız, hiç durmuyor.'],
      [N, 'Nane sakızı ve o biberli parfüm. Koku senden önce içeri giriyor.'],
      ['tolga', 'Tolga Ersoy. Nevzat amcamın yeğeni, aynı zamanda gayrimenkul danışmanı. Kombi bakımı, yıllık. Mevzuat gereği.'],
      [N, 'Elini uzatıyor. Parmağındaki kocaman gümüş yüzüğün üstünde bir anahtar kabartması var. Arkadan kombici Şükrü Usta merdivende soluklanıyor.'],
      ['nevzat', 'Kusura bakma evladım, sabah sabah. Tolga dedi ki şimdi yapılmazsa kış gelir, kombi patlar.'],
      [N, 'Tolga senin cevabını beklemeden içeri giriyor. Koridorda duruyor, tavana bakıyor, parkeye bakıyor. Bir evi değil, bir rakamı inceliyor gibi.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hoş geldiniz.', y: 0, cevap: 'Hoş bulduk. Ev güzelmiş, değil mi amca?' }, { t: '(elini sıkma)', y: -1, cevap: 'Tamam. Covid alışkanlığı. Anlarım.' }] }],
      next: 'c1' },

    c1: { set: 'ev', mood: G, on: ['tolga', 'nevzat'], soru: 'Tolga Ece’nin kapısına uzanıyor. Ne yapacaksın?', lines: [
      [N, 'Şükrü Usta mutfakta kombinin kapağını açarken Tolga koridorun sonuna yürüyor. Elini Ece’nin kapı koluna koyuyor.'],
      ['tolga', 'Bu oda kaç metrekare? On iki mi, on dört mü? Bir bakayım, ölçü alacağım.'],
      [N, 'Kolu aşağı indiriyor. Kapı kilitli. Bir kez daha deniyor, bu sefer daha sert.'],
      [N, 'Ece içeride uyuyor. Dün gece “Odama girmesin, lütfen” diye yazmıştı.']],
      ipucu: 'Tolga sınırları yokluyor. Nerede durdurduğun, onun seni nasıl tartacağını belirler.',
      choices: [
        { t: 'Önüne geç: “O oda Ece’nin. Kendisi yokken girilmez.”', to: 'c1r', set: 'tolga_yuzles', guven: { ece: +1 }, adim: 'e3_kira.tolga' },
        { t: 'Bir şey deme. Telefonunu çıkar, ne yaptığını izle.', to: 'c1r', set: 'tolga_izle', adim: 'e3_kira.tolga' },
        { t: '“Nevzat Bey, kiracının evine girilmez diyordunuz ya?”', to: 'c1r', set: 'kapi_hakki', guven: { nevzat: +1 }, adim: 'e3_kira.tolga' }] },

    c1r: { set: 'ev', mood: G, on: ['tolga', 'nevzat'], lines: [
      [N, 'Tolga ellerini kaldırıyor, gülümsüyor. “Tamam, tamam. Kolaylık olsun diye” diyor. Ama geri çekilirken omzuyla sana çarpıyor.', 'tolga_yuzles'],
      [N, 'Ekranda Tolga’nın kapı kolunu üç kez denediği görüntü kalıyor. Sonra kendi telefonunu çıkarıp koridorun fotoğrafını çekiyor. Deklanşör sesi aynı.', 'tolga_izle'],
      ['nevzat', 'Doğru. Girilmez. Tolga, gel buraya. Kombiye bak, oğlum. Oda kaçmıyor.', 'kapi_hakki'],
      [N, 'Tolga amcasına dönüp gülüyor: “Sen bilirsin amca.” Gülüşü yüzünde, gözlerine çıkmıyor.', 'kapi_hakki'],
      [N, 'Şükrü Usta “Bu kombi daha yirmi yıl gider” diye sesleniyor mutfaktan. Tolga duymazdan geliyor.'],
      [N, 'Banyoya giriyor. Bir dakika sonra çıkıyor, ellerini cebinden çıkardığı bir kremle ovuşturarak.']],
      next: 'g3ara' },

    // Mini oyun (ara): Tolga'nın dokunduğu yerler.
    g3ara: { set: 'ev', mood: G, lines: [
      [N, 'Tolga amcasıyla balkona çıkıyor. Şükrü Usta başını kombinin içinden kaldırmıyor; mutfakta bir bakıma yalnızsın. Tolga az önce burada nerelere dokundu?']],
      ipucu: 'Salı sabahı da biri bu mutfakta dolaştı. Aynı yerlere bak.',
      oyun: { tur: 'ara', soru: 'Tolga mutfakta nereye dokundu?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'perde', ad: 'Tuğla duvar', t: 'Duvarın önündeki kavanozlar yine köşeye itilmiş. Tolga’nın telefonu tam bu açıdan bakıyordu.' },
          { yer: 'saksi', ad: 'Saksı', t: 'Saksı yine sola çekilmiş, tozdaki eski dairenin yanına. Biri bu saksının kadrajda nerede durduğunu ezberlemiş.' },
          { yer: 'balkon_kapi', ad: 'Davlumbaz', t: 'Davlumbazın çeliğinde taze bir parmak izi var, kremli. Salı günkü iz de böyleydi.' },
          { yer: 'hali', ad: 'Mutfak adası', bos: true, t: 'Adanın dibinde kombicinin ayakkabı izi. Şükrü Usta yalnızca kombiye baktı.' },
          { yer: 'gunes', ad: 'Ocaktaki tencere', bos: true, t: 'Tencerenin kapağı yamuk duruyor. Tolga içine bile bakmış ama bu merak, delil değil.' }],
        sonucMetni: { tamam: 'Kavanozlar, saksı, kremli çelik. Salı sabahı bu mutfakta dolaşan adam şu an senin balkonunda.', eksik: 'Tolga içeri dönüyor. Bakacak vaktin bitti.' } },
      choices: [
        { t: 'Tolga’nın izlerini buldun.', to: 'c2', sonuc: 'tamam', set: 'g3_iz' },
        { t: 'Mutfağa kısa bir göz attın.', to: 'c2', set: 'g3_yarim' }] },

    c2: { set: 'ev', mood: G, on: ['tolga', 'nevzat'], soru: 'Zarftaki rakama ne cevap vereceksin?', delil: 'makosen', adim: 'e3_kira.iz', lines: [
      [N, 'Kremli iz, salı sabahının iziyle aynı. Artık bir tahmin değil bu.', 'g3_iz'],
      [N, 'Banyonun ıslak fayansında uzun, sivri burunlu bir ayakkabı izi var. Topuğunda küçük bir çentik. Telefonunla fotoğrafını çekiyorsun.'],
      [N, 'Salona döndüğünde Tolga ceketinin iç cebinden beyaz bir zarf çıkarıyor, masaya bırakıyor.'],
      ['tolga', 'Sözleşme yıl sonunda bitiyor, biliyorsunuz. Ocak’tan itibaren yeni kira otuz sekiz bin. Piyasa bu. Ben bir şey yapmıyorum, piyasa yapıyor.'],
      [N, 'Otuz sekiz bin. Şimdikinin iki katından fazla. Nevzat Bey gözlerini balkondaki sardunyalara dikmiş, sana bakmıyor.'],
      ['tolga', 'Ama siz iyi kiracılarsınız. Otuz ikide anlaşırız. Bugün ek protokolü imzalarsanız rakam sabit. İmzalamazsanız... o zaman başka konuşuruz.'],
      [N, 'Masada bir kâğıt ve bir kalem duruyor. Altın renkli, ağır bir kalem.']],
      ipucu: 'İmza bugünü kurtarır, yarını bağlar. Ret bugünü zorlaştırır. Nevzat Bey ikisini de görüyor.',
      choices: [
        { t: 'İmzala: “Otuz iki. Ama bir daha zam yok, yazın oraya.”', to: 'c2r_r', set: 'k3_kira_imza', guven: { nevzat: +1 },
          buyuk: 'Tolga’nın ek protokolünü imzaladın. Kira otuz ikide sabit, ama imzan onda.' },
        { t: '“Kira artışı yasal sınırı geçemez. Bunu imzalamam.”', to: 'c2r_r', set: 'k3_kira_ret', guven: { nevzat: -1 },
          buyuk: 'Tolga’nın kâğıdını imzalamadın. Artık onunla açıkça karşı karşıyasın.' }] },

    c2r_r: { set: 'ev', mood: G, on: ['tolga', 'nevzat'], lines: [
      [N, 'İmzanı atıyorsun. Tolga kâğıdı hemen alıp katlıyor. “Ece Hanım da imzalar” diyor. “Doktor hanım nöbetten gelince.”', 'k3_kira_imza'],
      [N, 'Nevzat Bey derin bir nefes veriyor. “İyi” diyor. “İyi oldu, evladım. Kavga etmeyelim.”', 'k3_kira_imza'],
      [N, 'Tolga’nın sakızı bir an duruyor. Sonra yine çiğnemeye başlıyor. “Yasal sınır” diyor, gülerek. “Bakın, bir de ihtiyaç var. Ev sahibinin ihtiyacı olursa tahliye olur.”', 'k3_kira_ret'],
      [N, 'Nevzat Bey bastonuna dayanıp kalkıyor. “Tolga” diyor yalnızca. Sesi yorgun.', 'k3_kira_ret']],
      next: 'c2r' },

    c2r: { set: 'ev', mood: G, on: ['tolga', 'nevzat'], lines: [
      [N, 'Tolga zarfı sana uzatıyor. Zarfın arkasında kurşun kalemle, aceleyle yazılmış bir not var. Galiba yanlış zarfı vermiş.'],
      [N, '“6 numara fotolar tamam. 5 numara? Duvar sorunu.”'],
      ['tolga', 'Doktor hanım hep gece mi çalışıyor? Kefil annesi öyle yazmış. “Kızım tıp altıncı sınıf, intern.” Maşallah. Bizim ailede doktor yok.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Doktor mu?', y: 0, cevap: 'Bilmiyor muydunuz? Bakın, ev arkadaşınızı da tanımıyorsunuz.' }, { t: '(sus)', y: 0 }, { t: 'Sizi ilgilendirmez.', y: -1, cevap: 'Kefil benim ilgimi her zaman ilgilendirir.' }] }],
      next: 'c2b' },

    c2b: { set: 'ev', mood: G, on: ['ece', 'tolga', 'nevzat'], soru: 'Ece köşeye sıkıştı. Ne yapacaksın?', lines: [
      [N, 'Koridordan bir kapı sesi geliyor. Ece, uykulu, saçları dağınık, üstünde eski bir tişört. Gürültüye uyanmış.'],
      ['tolga', 'Doktor hanım! Kusura bakmayın, uyandırdık. Nöbetten mi geldiniz? Hangi hastanedesiniz bu arada?'],
      [N, 'Ece’nin yüzü bir anda değişiyor. Gözü sana kayıyor, sonra Nevzat Bey’e, sonra kapının yanında duran zarfa.'],
      ['ece', 'Ben... Haydarpaşa. Yani... dahiliye.'],
      ['nevzat', 'Doktor muydun, kızım? Hiç söylemedin. Melahat olsa çok sevinirdi. Hep bir doktor komşumuz olsun isterdi.'],
      [N, 'Ece gülümsemeye çalışıyor. Avuçlarını arkasında saklıyor; yanıkları görünmesin diye.']],
      ipucu: 'Ece’nin yalanı şu an bu koridorda asılı. Onu tutabilir, düşürebilir ya da başka yöne çekebilirsin.',
      choices: [
        { t: 'Araya gir: “Ece çok yorgun. Nöbetten geldi, uyusun artık.”', to: 'c2n', set: 'ece_koru', guven: { ece: +1 } },
        { t: 'Bir şey deme. Ece’nin yüzüne bak.', to: 'c2n', set: 'ece_bak' },
        { t: 'Konuyu değiştir: “Tolga Bey, kombinin belgesini bana da bırakın.”', to: 'c2n', set: 'ece_konu' }] },

    c2n: { set: 'ev', mood: G, on: ['nevzat'], soru: 'Nevzat Bey’e ne diyeceksin?', lines: [
      [N, 'Ece sana kısa bir bakış atıyor. Teşekkür mü, korku mu, ayırt edemiyorsun. Odasına girip kapıyı iki kez kilitliyor.', 'ece_koru'],
      [N, 'Ece senin bakışını görüyor. Sonra başını eğip odasına giriyor. Kilit iki kez dönüyor.', 'ece_bak'],
      [N, 'Tolga belgeyi aramak için cebini yokluyor; o sırada Ece sessizce odasına çekiliyor. Kilit iki kez dönüyor.', 'ece_konu'],
      [N, 'Tolga “Arabada bekliyorum amca” deyip çıkıyor. Nevzat Bey bir süre balkonda, sardunyaların yanında kalıyor.'],
      ['nevzat', 'Ben otuz sekiz demedim. Tolga dedi. Rakamları o bilir. Ben bilmem, evladım. Ben yalnızca bu evi bilirim.'],
      ['nevzat', 'Melahat bunları akşamüstü sulardı. Ben sabah derim ya, yalan. Akşamüstü sulardı, güneş çekilince. Otuz bir yıl yanında oturdum, yine de unuttum.'],
      [N, 'Toprağa parmağını sokuyor. Parmağı ıslak çıkıyor. Bu sabah biri sulamış.']],
      ipucu: 'Nevzat Bey yalnız bir adam. Bu balkonda ona söyleyeceğin şey, ileride kimin tarafında duracağını etkileyebilir.',
      choices: [
        { t: '“Melahat Hanım’ın saatinde sularım. Akşamüstü.”', to: 'c2s', set: 'nev_melahat', guven: { nevzat: +1 } },
        { t: '“Nevzat Bey, bu evin kararını siz mi veriyorsunuz, Tolga mı?”', to: 'c2s', set: 'nev_kim' },
        { t: 'Bir şey deme. Yanında dur, sardunyalara bak.', to: 'c2s', set: 'nev_sus' }] },

    // Ek sahne (gizem): kombici Şükrü Usta'nın bakım fişi. Karşılığı c3r'de, dosyada ya da buzdolabında.
    c2s: { set: 'ev', mood: G, on: ['nevzat'], soru: 'Şükrü Usta fişe ne yazsın?', lines: [
      [N, 'Nevzat Bey gülümsüyor, bıyığı titriyor. “Akşamüstü” diyor. “Tamam. Akşamüstü.”', 'nev_melahat'],
      [N, 'Nevzat Bey uzun süre cevap vermiyor. “Ben veriyorum” diyor sonunda. “Ama Tolga yazıyor.” İkisinin aynı şey olmadığını o da biliyor.', 'nev_kim'],
      [N, 'Bir süre ikiniz de sardunyalara bakıyorsunuz. Nevzat Bey omzuna dokunup çıkıyor.', 'nev_sus'],
      [N, 'Mutfakta Şükrü Usta kombinin kapağını kapatmış, aletlerini çantasına diziyor. Nevzat Bey merdivene çıkınca sesini alçaltıyor.'],
      [N, '“Bu kombinin hiçbir şeyi yok” diyor. “Geçen ay da baktım. Tolga Bey sabah yedide aradı, git bir saat oyalan dedi. Ben de oyalandım.”'],
      [N, 'Dizinin üstünde bakım fişini dolduruyor. “Yıllık bakım yapıldı, arıza giderildi” yazacak; Tolga öyle istemiş. Kalemi havada tutup sana bakıyor.']],
      ipucu: 'Bir fişin üstünde yazan saat, ileride bir sözden daha çok işe yarayabilir.',
      choices: [
        { t: '“Usta, doğrusunu yazın. Bakım gerekmedi, saatiyle.”', to: 'c3', set: 'g3_sukru_fis' },
        { t: 'Ustaya bir çay koy. “Kolay gelsin.” Fişe karışma.', to: 'c3', set: 'g3_sukru_cay' }] },

    c3: { set: 'apartman', mood: G, on: ['tolga'], soru: 'Tolga merdivende telefonla konuşuyor. Ne yapacaksın?', lines: [
      [N, 'Şükrü Usta bir an düşünüp fişin üstünü çiziyor. Yeniden yazıyor: “Kombi sağlam, bakım gerekmedi. 10.02-11.05.” Altına imzasını atıp sana veriyor.', 'g3_sukru_fis'],
      [N, 'Şükrü Usta çayını iki yudumda bitiriyor. Giderken numarasını buzdolabına, Ece’nin kurallarının yanına yapıştırıyor: “Başka bir şey bozulursa ara.”', 'g3_sukru_cay'],
      [N, 'Tıp mı? Çağrı merkezi ne oldu? Avuçlarındaki yanıklar, hastane yalanı, annesinin telefonu. Hiçbiri tutmuyor.'],
      [N, 'Kapıyı kapatmadan önce merdivenden Tolga’nın sesi geliyor. Arabaya gitmemiş, merdivenin başında telefonla konuşuyor.'],
      ['tolga', 'Amca imzalar. Merak etme. Yıl sonuna kadar boşalır. Fotoğraflar hazır, perdeleri değiştiririz, o kadar.'],
      [N, 'Seni kapı aralığında görünce telefonu kapatıp göz kırpıyor. Makosenleri basamaklarda tık tık ediyor.']],
      ipucu: 'Bir adamı bir an izlemek, ona bir kez meydan okumaktan çok şey öğretebilir.',
      choices: [
        { t: 'Arkasından seslen: “Hangi fotoğraflar, Tolga Bey?”', to: 'c3r', set: 'tolga_sor' },
        { t: 'Sessizce peşinden in, arabasına bak.', to: 'c3r', set: 'tolga_takip' },
        { t: 'Kapıyı kapat. Zarfı ve notu bir dosyaya koy.', to: 'c3r', set: 'tolga_dosya' }] },

    c3r: { set: 'sokak', mood: G, on: [], lines: [
      ['tolga', 'Kombinin fotoğrafları. Yıllık bakım belgesi. Mevzuat gereği.', 'tolga_sor'],
      [N, 'Tolga aşağıda siyah bir arabaya biniyor. Arka koltukta bir tripod ve paketinden çıkmamış beyaz perdeler duruyor.', 'tolga_takip'],
      [N, 'Dosyanın üstüne kalın harflerle yazıyorsun: “Tolga.” İçine zarfı, notu ve banyodaki izin fotoğrafını koyuyorsun.', 'tolga_dosya'],
      [N, 'Şükrü Usta’nın fişini de katlayıp cebine koyuyorsun. Saat yazan her kâğıt artık önemli.', 'g3_sukru_fis'],
      [N, 'Öğleden sonra proje için Kadıköy iskelesine iniyorsun. Ege’yle orada buluşup vapur düdüklerini kaydedeceksiniz.', 'k1_ege_ortak'],
      [N, 'Öğleden sonra kafanı dağıtmak için Kadıköy iskelesine iniyorsun. Vapur düdüklerini kendi projen için kaydedeceksin.', 'k1_ege_ret']],
      next: 'g3anne' },

    // Mini oyun (sohbet): annen kiranın arttığını duymuş.
    g3anne: { set: 'sokak', mood: G, lines: [
      [N, 'İskeleye yürürken telefonun titriyor. Annen hep sesli mesaj atar; bu sefer yazmış.']],
      ipucu: 'Annen her şeyi sorar ama asıl sorusu en sondadır.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen yazıyor. Kira lafını Saniye Teyze’den duymuş.', akis: [
        ['anne', 'kira artıyormuş. doğru mu'],
        ['anne', 'kim söyledi deme. komşular konuşur'],
        { secenek: [
          { t: 'Doğru. Otuz sekiz bin diyorlar.', y: 1, cevap: [['anne', 'otuz sekiz mi'], ['anne', 'bizim burada o paraya ev alırsın. küçük ama alırsın']] },
          { t: 'Hallederiz anne, merak etme.', y: 0, cevap: [['anne', 'merak etme diyenler hep merak ettirir']] },
          { t: 'Saniye Teyze’yle mi konuşuyorsun?!', y: -1, cevap: [['anne', 'konuşuyorum. kadın beni senden çok arıyor']] }] },
        ['anne', 'burak bankada müdür yardımcısı oldu biliyorsun'],
        ['anne', 'dön gel demiyorum. diyorum ki odan duruyor'],
        ['anne', 'maviye boyattık bu arada. sen mavi seversin'],
        { secenek: [
          { t: 'Biliyorum anne. Ama burada bir şey kuruyorum.', y: 1, cevap: [['anne', 'ne kuruyorsun'], ['anne', 'tamam sorma dersin. sormuyorum']] },
          { t: 'Burak’a tebrikler.', y: 0, cevap: [['anne', 'kendin söyle. o da seni soruyor']] },
          { t: 'Odamı misafir odası yapın.', y: -1, cevap: [['anne', 'yaptık zaten. yatak senin yatağın ama']] }] },
        ['anne', 'kapıyı iki kez kilitle'],
        { secenek: [
          { t: 'İki kez. Her zaman.', y: 1, cevap: [['anne', 'aferin']] },
          { t: 'Bu binada herkes zaten öyle yapıyor.', y: 0, cevap: [['anne', 'herkes yapıyorsa bir sebebi vardır']] }] }],
        sonucMetni: { iyi: 'Annen bir kalp atıyor. Sonra bir vişne fotoğrafı.', orta: 'Annen “tamam” yazıyor. Annenin “tamam”ı on dakika sürer.', kotu: 'Annen sesli mesaj atıyor. Dinlemiyorsun. Ne dediğini biliyorsun.' } },
      choices: [
        { t: 'Annene içini döktün.', to: 'c3i_r', sonuc: 'iyi', set: 'g3_anne_iyi', adim: 'e3_kira.anne' },
        { t: 'Annenle kısa yazıştın.', to: 'c3i_r', set: 'g3_anne_kisa', adim: 'e3_kira.anne' }] },

    c3i_r: { set: 'iskele', mood: G, on: [], lines: [
      [N, 'Annene yazdıkların içini biraz rahatlatıyor. Mavi oda yine de aklından çıkmıyor.', 'g3_anne_iyi'],
      [N, 'Telefonu cebine koyuyorsun. Mavi bir oda seni İzmir’de bekliyor.', 'g3_anne_kisa']],
      route: [['k1_ege_ortak', 'c3e'], ['', 'c3u']] },

    c3e: { set: 'iskele', mood: G, on: ['ege'], lines: [
      [N, 'Ege iskelenin korkuluğuna oturmuş, kayıt cihazını bir martıya doğru tutuyor. Martı tam o anda bağırıyor; Ege zafer kazanmış gibi bakıyor.'],
      ['ege', 'Bunu duydun mu? Bu martı la diyezde bağırıyor. Umut’a dinleteceğim, o anlar.'],
      [N, 'Ona sabahki zarfı anlatıyorsun. Otuz sekiz bini, notu, banyodaki izi.'],
      ['ege', 'Otuz sekiz mi? Benim babam Eskişehir’de bu paraya dükkân kiralıyor. Bu adam evinizi otel yapacak, bak gör.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gerçekten mi?', y: 1, cevap: 'Gerçekten. Dinle bak.' }, { t: '(gülümse)', y: 1 }] }],
      next: 'c4' },

    c3u: { set: 'iskele', mood: G, on: ['umut'], lines: [
      [N, 'Banklardan birinde Umut oturuyor, kulaklığı takılı, elinde bir mikrofon. Seni görünce kulaklığın bir tarafını sana uzatıyor.'],
      ['umut', 'Dinle. Vapur düdükleri re bemol. Hepsi. Otuz yıldır aynı nota. Bunu kimse bilmez.'],
      [N, 'Ona sabahki zarfı anlatıyorsun. Otuz sekiz bini, notu, banyodaki izi.'],
      ['umut', '“Beş numara, duvar sorunu” demek. Benim duvarım. Benim için de bir zarf hazırlıyordur.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Gerçekten mi?', y: 1, cevap: 'Gerçekten. Dinle bak.' }, { t: '(gülümse)', y: 1 }] }],
      next: 'c4' },

    c4: { set: 'iskele', mood: G, on: [], soru: 'Kapüşonlu genç yürüyor. Ne yapacaksın?', delil: 'kapusonlu', lines: [
      [N, 'İskele kalabalık. Bir vapur yanaşıyor, düdüğü bütün meydanı dolduruyor. Kayıt cihazının iğnesi sonuna kadar vuruyor.'],
      [N, 'Kalabalığın içinde gri bir kapüşonlu görüyorsun. Sırtında fakültenin silik amblemi. Senin kapüşonlun.'],
      [N, 'Giyen kişi on yedi yaşlarında bir genç. Simitçiden bir simit alıyor, yarısını yiyor, yarısını kâğıda sarıp cebine koyuyor.'],
      [N, 'Ayağında eski, beyaz spor ayakkabılar var. Bağcıkları farklı renk. Makosen değil.'],
      [N, 'Genç bir an dönüp sana bakıyor. Seni tanıyor gibi. Sonra başını eğip turnikelere doğru yürüyor.']],
      ipucu: 'Bu çocuk senden kaçıyor ama korkudan mı, utançtan mı, bilmiyorsun.',
      choices: [
        { t: 'Peşinden koş: “Bekle!”', to: 'c4r', set: 'kovala', guven: { kaan: -1 }, adim: 'e3_kira.kapusonlu' },
        { t: 'Telefonunu kaldır, bir fotoğraf çek.', to: 'c4r', set: 'foto_cek', adim: 'e3_kira.kapusonlu' },
        { t: 'Bırak gitsin. Cebindeki yarım simidi düşün.', to: 'c4r', set: 'birak', guven: { kaan: +1 } }] },

    c4r: { set: 'iskele', mood: G, on: [], lines: [
      [N, 'Koşuyorsun. Genç turnikeden atlayıp kalabalığa karışıyor. Yerde bir bilet kalıyor: Bursa-İstanbul, tek yön, tarihi senin taşınmandan üç hafta önce.', 'kovala'],
      [N, 'Fotoğrafta yalnızca sırtı ve beyaz ayakkabıları çıkıyor. Kapüşonun içinden bir tutam kıvırcık saç taşmış.', 'foto_cek'],
      [N, 'Genç vapura biniyor. Camın arkasından yarım simidi cebinden çıkarıp bir martıya atıyor, kalanını yiyor.', 'birak'],
      [N, 'Kayıt cihazında on dakikalık vapur sesi, bir simitçi bağırışı ve senin nefesin var.']],
      next: 'c4k' },

    // Ek sahne (karışıklık): Bursa'dan Ece'ye kargo. Karşılığı c4e'de, Ece çıkarken.
    c4k: { set: 'ev', mood: 'gece', on: [], soru: 'Kutuyu ne yapacaksın?', lines: [
      [N, 'Akşam sekiz. Kapı çalıyor. Kargocunun elinde küçük ama ağır bir kutu var. “Ece Demir” diyor. “Doktor Ece Demir. Siz misiniz?”'],
      [N, 'Gönderen Hülya Demir, Bursa. Kutunun üstüne kalın kalemle “Kırılacak değil, değerli” yazılmış.'],
      [N, 'Ece’nin odasından saç kurutma makinesinin sesi geliyor. Kargocu imza ekranını uzatıp bekliyor; arkasında daha kırk paket var.']],
      ipucu: 'Bu kutu Ece’nin yalanının bir parçası. Onu nereye koyduğun, Ece’nin bu akşam neyle karşılaşacağını belirler.',
      choices: [
        { t: 'İmzala, kutuyu Ece’nin kapısının önüne bırak.', to: 'c4e', set: 'g3_kutu_kapi' },
        { t: 'İmzala, kutuyu salondaki masaya koy.', to: 'c4e', set: 'g3_kutu_masa' },
        { t: '“Kendisi yok, sonra gelin” de. Kutuyu alma.', to: 'c4e', set: 'g3_kutu_geri' }] },

    c4e: { set: 'ev', mood: 'gece', on: ['ece'], soru: 'Ece’nin odasının kapısı açık. Ne yapacaksın?', lines: [
      [N, 'Akşam dokuz buçuk. Ece işe hazırlanıyor. Bu sefer acele ediyor; montunu kaparken odasının kapısını açık bırakıyor.'],
      [N, 'Kapıdan çıkarken kutuya takılıyor. Üstündeki kartı okuyor: “Bizim doktorumuza. Annen.” Kutuyu açmadan odasına, yatağın üstüne fırlatıyor.', 'g3_kutu_kapi'],
      [N, 'Masadaki kutuyu görüp açıyor. İçinde üstüne “Dr. Ece Demir” kazınmış bir steteskop var. Bir süre elinde tutuyor, sonra çantasına koyuyor.', 'g3_kutu_masa'],
      [N, 'Ece’nin telefonu çalıyor. Annesi: “Kargo geri dönmüş kızım, evde yok muydun?” Ece sana bakıyor. “Nöbetteydim anne” diyor.', 'g3_kutu_geri'],
      [N, 'Kapının aralığından masası görünüyor. Üstünde tozlu, kalın kitaplar: “Dahiliye”, “Farmakoloji”, “Anatomi Atlası.” Hiçbiri yeni açılmamış.'],
      [N, 'Masanın lambasına bir post-it yapıştırılmış. Yazı Ece’nin, köşeli ve düzgün: “Son bir sınav.”'],
      ['ece', 'Ben çıkıyorum. Bir şey olursa... yazma. Yani yaz ama ben geç görürüm.'],
      [N, 'Kapı iki kez kilitleniyor. Ece’nin odası açık kaldı. Bir buçuk yıldır ilk kez.']],
      ipucu: 'Bir kapı açık kaldı diye girilmez. Ama içerideki şey bütün yalanları açıklayabilir.',
      choices: [
        { t: 'İçeri gir. Kitaplara, post-it’e yakından bak.', to: 'c4f', set: 'oda_gir', guven: { ece: -1 } },
        { t: 'Kapıyı kapat. Kural 2: kapım kapalıysa çalma.', to: 'c4f', set: 'oda_kapat', guven: { ece: +1 } }] },

    c4f: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Kitaplardan birinin arasından bir öğrenci kartı düşüyor. “Tıp Fakültesi, 5. sınıf, Ece Demir.” Kartın süresi iki yıl önce dolmuş.', 'oda_gir'],
      [N, 'Kartı yerine koyuyorsun ama yeri tam aynı olmuyor. Ece bunu fark edecek mi?', 'oda_gir'],
      [N, 'Kapıyı kapatıyorsun. Kilitlemiyorsun; zaten anahtarı yok sende. Ama içeride ne olduğunu artık az çok tahmin ediyorsun.', 'oda_kapat'],
      [N, 'Tıp mı, çağrı merkezi mi, fırın mı? Ece’nin hangi hayatı gerçek? Ceketini alıp kendini sokağa atıyorsun.']],
      next: 'c5' },

    c5: { set: 'sokak', mood: 'gece', on: [], soru: 'Gece Fırını’nın kapısında ne yapacaksın?', lines: [
      [N, 'Gece on bir buçuk. İki saattir amaçsızca yürüyorsun; eve dönerken yolunu Gece Fırını’nın önünden geçiriyorsun.'],
      [N, 'Arka kapı yine açık. İçeride sırtı dönük biri hamur yoğuruyor. Hardal rengi bir mont askıda asılı.'],
      [N, 'Hamurcu dönüyor ve sen Ece’yi görüyorsun. Yüzünde un, saçları bonenin altında. Radyodaki şarkıya eşlik ediyor.'],
      [N, 'Çağrı merkezi yok. Kayıp kart hattı yok. Avuçlarındaki yanıklar tost makinesinden değil, fırının taşından.'],
      [N, 'Arkada iri yarı, bıyıklı bir adam tepsileri diziyor. Cemal Abi bu olmalı. Hamurcunun sesi hiç durmuyor; şarkının bilmediği yerlerini mırıldanıyor.']],
      ipucu: 'Ece seni görmedi. Bu gece içeri girersen bir yalan bitecek; girmezsen bir süre daha yaşayacak.',
      choices: [
        { t: 'İçeri gir: “Merhaba Ece.”', to: 'c5r', set: 'firin_gir', guven: { ece: -1 } },
        { t: 'Cemal Abi’ye seslen, bir ekmek iste. Ece’yi görmemiş gibi yap.', to: 'c5r', set: 'firin_cemal', guven: { ece: +1 } },
        { t: 'Hiç görünmeden yürü.', to: 'c5r', set: 'firin_yuru' }] },

    c5r: { set: 'sokak', mood: 'gece', on: ['ece?firin_gir'], lines: [
      [N, 'Ece’nin elleri hamurun içinde donuyor. “Burada ne arıyorsun?” diyor. Sonra kendi sorusunun saçmalığına gülüyor, ağlamaya benzer bir gülüş.', 'firin_gir'],
      ['ece', 'Evet. Fırın. Çağrı merkezi değil. Şimdi git lütfen. Sabah konuşuruz. Lütfen.', 'firin_gir'],
      [N, 'Cemal Abi sana sıcak bir somun uzatıyor. “Hamur yalan söylemez” diyor. “İnsan söyler.” Arkada Ece başını hiç kaldırmıyor; seni duydu.', 'firin_cemal'],
      [N, 'Cemal Abi kapıya kadar gelip alçak sesle ekliyor: “Kardeşi hasta. Yani kuzeni. Neyse. Sen bilmiyor ol.”', 'firin_cemal'],
      [N, 'Sonra kapının yanındaki el yazısı bir ilanı gösteriyor: “Perşembe gecesi Arka Oda’da canlı müzik.” Altında küçük bir not: “Ece söylüyor.”', 'firin_cemal'],
      [N, 'Fırının camında Ece’nin yansıması kalıyor. Sen köşeyi dönüyorsun; o hamuru yoğurmaya devam ediyor, sana hiç bakmadan.', 'firin_yuru'],
      [N, 'Apartmana girip merdiveni çıkıyorsun. İkinci katın sahanlığında Saniye Teyze’nin kapısı açık, ışık yanıyor.']],
      next: 'c5p' },

    // Ek sahne (yan karakter): Saniye Teyze'nin kedisi Paşa çatıya kaçtı. Karşılığı c6 ve c8'de.
    c5p: { set: 'apartman', mood: 'gece', on: ['saniye'], soru: 'Saniye Teyze’ye ne diyeceksin?', lines: [
      [N, 'Saniye Teyze sabahlığının üstüne bir hırka almış, elinde bir mama kabı var.'],
      ['saniye', 'Paşa kaçtı. Kapıyı açtım, ok gibi yukarı fırladı. On iki yaşında kedi, aklı hâlâ çatıda.'],
      ['saniye', 'Üç haftadır her gece en üste çıkıp o çatı kapısını tırmalıyor. Ne var orada, bilmem. Benim dizlerim de o merdiveni çıkmıyor artık.'],
      [N, 'Yukarıdan, en üst kattan kısa bir miyav geliyor. Arkasından bir öksürük; uzun, boğuk, bitmeyen bir öksürük.']],
      ipucu: 'Paşa üç haftadır bir şey biliyor. Peşinden gidersen sen de öğrenebilirsin.',
      choices: [
        { t: 'Kabı al: “Ben getiririm Saniye Teyze.”', to: 'c5p_r', set: 'g3_pasa_al' },
        { t: '“Acıkınca iner. Siz girin içeri, üşüyeceksiniz.”', to: 'c5p_r', set: 'g3_pasa_birak' }] },

    c5p_r: { set: 'apartman', mood: 'gece', on: [], lines: [
      [N, 'Mama kabını sallaya sallaya son kola çıkıyorsun. Paşa çatı kapısının önünde oturmuş, sana bakmıyor; kapıya bakıyor.', 'g3_pasa_al'],
      [N, 'Kendi katına varınca bir kat yukarı bakıyorsun. Paşa çatı kapısını tırmalıyor; seni görünce aşağı kaçıyor.', 'g3_pasa_birak']],
      next: 'c6' },

    c6: { set: 'apartman', mood: 'gece', on: ['ece', 'kaan'], lines: [
      [N, 'Son kolu çıkıyorsun. Çatı kapısının yeni asma kilidi açık, kapı bir parmak aralık. İçeride kamp lambasının sarı ışığında bir şilte, bir termos, bir gitar var.'],
      [N, 'Merdivenden hızlı adımlar geliyor. Ece, montu yarım giyilmiş, nefes nefese. Fırından koşarak gelmiş.'],
      [N, 'Seni fark etmeden kapıyı itip içeri giriyor. Şiltenin üstünde kıvrılmış biri var; senin gri kapüşonlunla.'],
      ['ece', 'Kaan. Kaan, bak bana. İlacı iç. Hadi. Ateşin kaç?'],
      [N, 'Genç doğrulmaya çalışıyor, beceremiyor. Sesi kısık: “Abla. Kimseye söyleme. Lütfen.”'],
      [N, 'Ece termostaki çorbayı bir kupaya döküyor. Elleri titriyor. Kapıyı kapatmayı unutmuş; sen aralıktasın.']],
      tepki: [{ satir: 3, secenekler: [{ t: '(nefesini tut)', y: 0 }, { t: '(kapının kolunu tut)', y: 0 }] }],
      next: 'c7' },

    c7: { set: 'apartman', mood: 'gece', on: [], soru: 'Kapı aralığındasın. Ne yapacaksın?', lines: [
      [N, 'İskeledeki çocuk bu. Ekmek kırıntıları, yıkanmış kavanoz, yuvarlak el yazısı, tavandaki gitar. Hepsi bu şiltede birleşiyor.'],
      [N, 'Ece çocuğun alnına elini koyuyor, sonra hızla geri çekiyor. Çok sıcak.']],
      sure: 10,
      ipucu: 'Bu kapının arkasında Ece’nin bütün yalanları ve bütün korkusu var. Girersen yardım edersin ama onu yakalamış olursun.',
      choices: [
        { t: 'Kapıyı it, içeri gir: “Ateşi kaç? Ben ne yapabilirim?”', to: 'c8', set: 'k3_cati_gir', guven: { kaan: +1 },
          buyuk: 'Çatı arasına girdin. Ece’nin sakladığı kardeşini gördüğünü artık ikisi de biliyor.' },
        { t: 'Geri çekil. Kapının önüne evdeki ateş düşürücüyü ve bir şişe su bırak.', to: 'c8', set: 'k3_cati_sus', guven: { ece: +1 }, varsayilan: true,
          buyuk: 'Çatı arasının kapısında durdun, girmedin. Ece’nin sırrını ona bıraktın.' }] },

    c8: { set: 'apartman', mood: 'gece', son: true, on: ['ece?k3_cati_gir', 'kaan?k3_cati_gir'], lines: [
      [N, 'Kapı gıcırdıyor. Ece dönüp seni görüyor. Bir saniye ikiniz de konuşmuyorsunuz.', 'k3_cati_gir'],
      ['ece', 'Otuz dokuz sekiz. Ateş düşürücü verdim, düşmüyor. Islak havlu lazım. Evden. Lütfen.', 'k3_cati_gir'],
      [N, 'Aşağı koşup ıslak havluları getiriyorsun. Kaan gözlerini açıp sana bakıyor: “Kapüşonlu senin, di mi? Geri vereceğim.” Sonra yeniden uyuyor.', 'k3_cati_gir'],
      ['ece', 'Kardeşim. Kuzenim değil. Kaan. On yedi yaşında. Üç haftadır burada. Biliyorum, biliyorum.', 'k3_cati_gir'],
      [N, 'Sabaha karşı Ece kapının önünde, yere oturmuş. “Yarın her şeyi anlatacağım” diyor. “Bu gece değil.”', 'k3_cati_gir'],
      [N, 'Ateş düşürücüyü ve suyu kapının önüne bırakıp aşağı iniyorsun. Otuz dokuzuncu basamağa basmamaya dikkat ediyorsun.', 'k3_cati_sus'],
      [N, 'Yarım saat sonra yukarıdan bir kapı sesi geliyor. Kapının önündeki şişe alınmış. Yerine yuvarlak harflerle bir kâğıt bırakılmış: “Teşekkür ederim.”', 'k3_cati_sus'],
      [N, 'Paşa’yı kucaklayıp aşağı indiriyorsun. Saniye Teyze kapıda bekliyor; kediyi alıp sana uzun uzun bakıyor. “Yukarıda ne vardı?” diye sormuyor.', 'g3_pasa_al'],
      [N, 'Sabaha karşı merdivende Paşa’nın sesi geliyor. Saniye Teyze’nin kapısı açılıyor, kapanıyor. Kedi kendi inmiş.', 'g3_pasa_birak'],
      [N, 'Saat beşi on iki geçe telefonun titriyor. Ece’den.'],
      [N, 'Ece’den: “Bana bir şey olursa annem arayacak. Ona hiçbir şey söyleme. Hiçbir şey.”']],
      gelecek: 'Sabah Kaan’ın ateşi kırka çıkıyor. Ece’nin artık saklayacak zamanı yok: ya bir hastaneye gidecekler ya da her şeyi sana anlatacak.' }
  }
};
