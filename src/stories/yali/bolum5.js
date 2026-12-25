import { N } from '../_ortak.js';

// Yalı mı Yâr mı? · 1. Sezon · Bölüm 5: "Kumdaki İzler" (2026-12 yeniden yazım)
// Sarıyer sahili (Komiser Tuncay, iki iz, Perihan'ın ıslak kartı) -> Nişantaşı, Perihan'ın bürosu (Kenan'ın sesli mesajı; tapu, BÜYÜK)
// -> Çağlayan icra dairesi (1984 senedine sonradan yazılmış satır; kanıt) -> Beşiktaş tapu müdürlüğü (BİLGİ KIRILMASI: yalı 1984'ten
// beri Rıfat'ın; on ay önceki ipotek ölü adamın vekâletiyle, Perihan'ın imzasıyla; BÜYÜK) -> yalıda tespit, Selim imzalar.
//
// Büyük kararlar (sonraki bölümler okur):
//   k5_tapu_perihan / k5_tapu_aile    tapunun aslı Perihan'a verildi mi (verildiyse 7. bölümde yangından uzakta, onun çantasında)
//   k5_perihan_ifsa / k5_perihan_sus  ölü adamın vekâleti tapu memuruna söylendi mi (ifşa: Perihan dosyadan çekilir, Nevzat'a koşar;
//                                     sus: Perihan avukatınız kalır, size borçlu)
// Delil: senet_satir (sonradan yazılmış satır; k3_senet_ciz ile çizginin üstüne biniyor), vekalet (ölü adamın vekâleti).
// Yalnızca bu bölümde: e_bekir / e_otopark / e_sustun, e_selim_sor / e_selim_gec, e_tut_defter / e_tut_ipotek / e_tut_bos.

export const cast = {
  nevzat: { ad: 'Nevzat Arslan', renk: 0x1c1c22, sac: 0xb9b6b0, ek: ['kravat'] },
  perihan: { ad: 'Av. Perihan Sayar', renk: 0x2e3440, sac: 0x6e6862, ek: ['ceket', 'pantolon'] },
  komiser: { ad: 'Komiser Tuncay', renk: 0x2a3340, sac: 0x2a1c14, ek: ['ceket', 'biyik'] },
  memur: { ad: 'Nurten Hanım', renk: 0x5a5048, sac: 0x3a2a20, ek: ['topuz'] }
};

export const bolum5 = {
  // GÖREVLER VE MİNİ OYUNLAR: e0 soğuk açılış · e4k icra memuruna kanıt (kanıt; defter her yolda var) · e5s Selim'le yazışma (sohbet)
  //   e7 süreli karar (Selim imzalarken).
  start: 'e0',
  onceki: [
    ['Kuzguncuk’ta Rıfat’ın ikiz sandığını açtın: yirmi yıl Kumkapı’ya ödenmiş bir borç.'],
    ['Hatice Rıfat’ın zarfını açtı ve gece babasının evinde kaldı.', 'k4_zarf_ac'],
    ['Hatice zarfı açmadı, önlüğünü çıkarıp babaannenin başına gitti.', 'k4_zarf_kapali'],
    ['Bekir’in senedine kefil oldun. Bir hafta süren var.', 'k4_borc_ustlen'],
    ['Kenan’ın borcunu ona bıraktın. Bekir yarın yine gelecek.', 'k4_borc_kenan'],
    ['Gece yarısı Kenan’ın arabası Sarıyer sahilinde bulundu. İçinde kimse yoktu.']],
  gorevler: [
    { id: 'y5_dosya', ad: 'Dosyanın içi', alt: 'Banka, icra, tapu. Yalının kâğıtlarında kim, ne zaman, ne yazdı?',
      adimlar: [{ id: 'sahil', ad: 'Kumdaki izlere bak' }, { id: 'satir', ad: 'Senedin satırını memura göster' }, { id: 'tapu', ad: 'Tapu kaydını gör' }],
      gerek: 2, odul: { guven: { muzeyyen: +1 }, not: 'Yalının dosyasında senin adın da var artık: dikkatli bir göz.' } }],
  nodes: {
    e0: { set: 'sariyer_sahil', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı Sarıyer sahili. Kenan’ın arabasının kapısı açık, motoru hâlâ çalışıyor.'],
      [N, 'Farların ışığında kumda iki çift ayak izi var. Biri yola doğru gidiyor. Öbürü suyun kenarında bitiyor.'],
      [N, 'Dalganın bıraktığı köpüğün içinde ıslak, beyaz bir kartvizit duruyor.']],
      next: 'e1' },

    e1: { set: 'sariyer_sahil', bolum: 'Bölüm 5 · Kumdaki İzler', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Sahil yolunda iki ekip arabası var, mavi ışıkları suya vuruyor. Birkaç balıkçı tekneleri başında durmuş, sessizce izliyor.'],
      [N, 'Komiser Tuncay elinde bir fenerle arabanın etrafında dolaşıyor. Kısa boylu, bıyıklı, sesi hiç yükselmiyor.'],
      ['komiser', 'Yolcu koltuğu sonuna kadar geri itilmiş. Ağabeyiniz uzun boylu mu?'],
      [N, '“Değil” diyorsun. Kenan direksiyona yakın oturur, yolcu koltuğunu da hep öne çeker.'],
      ['komiser', 'Yola giden iz kırk üç numara, derin. Ağır bir adam ya da ağır bir şey taşıyan bir adam. Öbür iz suyun kenarında bitiyor.'],
      ['komiser', 'Bir balıkçı saat ondan sonra yolun sonunda farları kapalı, motoru çalışan bir araba görmüş. Ağabeyinizin bir düşmanı var mı?'],
      [N, 'Bekir’in adı dilinin ucunda. Şahin’in kartı hâlâ cebinde.']],
      ipucu: 'Komisere ne söylersen soruşturma o yöne döner.',
      choices: [
        { t: '“Kumkapı’dan Bekir diye bir tefeci. Bugün yalıdaydı.”', to: 'e1b', set: 'e_bekir', adim: 'y5_dosya.sahil', guven: { kenan: -1 }, toast: 'Komiser bir isim yazdı.' },
        { t: '“Kenan’ın otoparkının kameralarına bakın. Sarıyer’de abonmanı var.”', to: 'e1b', if: 'd_gece_cekmece', set: 'e_otopark', adim: 'y5_dosya.sahil', toast: 'Komiser başını kaldırdı.' },
        { t: '“Bilmiyorum. Ağabeyim kimseye bir şey anlatmaz.”', to: 'e1b', set: 'e_sustun', guven: { kenan: +1 }, toast: 'Komiser defterini kapattı.' }] },

    e1b: { set: 'sariyer_sahil', mood: 'gece', on: ['komiser'], lines: [
      ['komiser', 'Bekir Bey’i bilirim. Bu akşam Kumkapı’da bir kahvede yirmi kişiyle oturuyormuş. Ama adamları oturmuyor.', 'e_bekir'],
      ['komiser', 'Otoparkın kamerası dün gece 23.15’te kapanmış. Üç aydır Kenan Bey her gece 02.10’da gri bir arabanın yanına park ediyor.', 'e_otopark'],
      ['komiser', 'Kimse kimseye bir şey anlatmaz zaten. Biz de kumdan okuruz.', 'e_sustun'],
      [N, 'Komiser eğilip suyun kenarındaki kartı alıyor. Islak, mürekkebi dağılmış: “Av. Perihan Sayar.”'],
      [N, 'Kartın arkasında yeşil mürekkeple bir not var: “Yarın 09.00. Aslını getirin.”'],
      ['komiser', 'Bunu siz tanıyor musunuz?'],
      [N, 'Tanımıyorsun. Ama aslı derken neyi kastettiğini biliyorsun; tapuyu.'],
      [N, 'Komiser kartı bir poşete koyuyor, sana da fotoğrafını çekmene izin veriyor. “Sabah dokuzda bu kadının kapısında olursanız iyi olur” diyor.']], next: 'e1g' },

    e1g: { set: 'sariyer_sahil', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser telsizle konuşmak için arabasına dönünce suyun kenarına yürüyorsun. İkinci iz dalgaların içine giriyor ve bitiyor.'],
      [N, 'İzin bittiği yerde, ıslak kumun içinde bir şey parlıyor: üstüne K harfi kazınmış gümüş bir kol düğmesi. Babaannenin Kenan’a geçen yılbaşı hediyesi.'],
      [N, 'Komiser sırtı dönük, telsize bir plaka okuyor.']],
      ipucu: 'Bu düğme Kenan’ın nereye gittiğini gösteriyor. Kimin elinde duracağı, onun ne kadar aranacağını değiştirir.',
      choices: [
        { t: 'Komiseri çağır: “Bunu görmeniz lazım.”', to: 'e1h', set: 'e_dugme_komiser', guven: { kenan: -1 } },
        { t: 'Düğmeyi avucuna al, cebine koy.', to: 'e1h', set: 'e_dugme_cep', guven: { kenan: +1 } },
        { t: 'Dokunma. Yanına bir taş koy, fotoğrafını çek.', to: 'e1h', set: 'e_dugme_foto' }] },

    e1h: { set: 'sariyer_sahil', mood: 'gece', on: ['komiser'], lines: [
      [N, 'Komiser düğmeyi bir kalemin ucuyla kaldırıp poşete koyuyor.', 'e_dugme_komiser'],
      ['komiser', 'Suya kendi isteğiyle girmiş. Kavga eden adam düğmesini böyle düzgün düşürmez. Ağabeyiniz yüzme bilir mi?', 'e_dugme_komiser'],
      [N, 'Düğme avucunda soğuk. Komiser döndüğünde ellerin ceplerinde.', 'e_dugme_cep'],
      [N, 'Fotoğrafı çekip taşı yanına bırakıyorsun. Bir dalga gelip taşı yerinden oynatıyor; düğme hâlâ orada.', 'e_dugme_foto'],
      [N, 'Kenan yüzmeyi bu sahilde öğrendi. Dedenin teknesinden atlardı, babaannen iskelede bağırırdı. Bir kere bile boğulmadı, bir kere bile dönmeden gitmedi.']], next: 'e1c' },

    e1c: { set: 'sokak', bolum: 'Sahil yolu · Şafak', mood: 'safak', on: [], lines: [
      [N, 'Şafak sökerken sahil yolundan yalıya dönüyorsun. Boğaz griden maviye dönüyor, ilk vapur Rumeli kıyısından ayrılıyor.'],
      [N, 'Telefonun titriyor. İcra dairesinden mesaj: “Tespit bugün 18.00’de. Tahliyeye 7 gün.”'],
      [N, 'Kenan’ın numarasını bir kere daha arıyorsun. Kapalı. Sesli mesaj bile almıyor.'],
      [N, 'Sonra Hatice arıyor. Sesi uykusuz.'],
      [N, 'Hatice “Kenan Bey bu gece eve gelmedi mi {kh}?” diye soruyor. “Hanımım iki kere sordu.”'],
      [N, 'Kenan’ın boş arabası, kumdaki iki iz, suyun kenarında biten adımlar gözünün önünde.']],
      ipucu: 'Hatice’ye anlatırsan bu yükü birlikte taşırsınız. Anlatmazsan babaanneye bir şey sızmaz.',
      choices: [
        { t: 'Anlat: “Arabası Sarıyer’de bulundu. İçinde yoktu.”', to: 'e1d', set: 'e_hatice_bilir', guven: { hatice: +1 }, toast: 'Hatice uzun süre sustu.' },
        { t: '“Bir işi çıkmış. Hanıma bir şey söyleme.”', to: 'e1d', set: 'e_hatice_bilmez', guven: { muzeyyen: +1, hatice: -1 }, toast: 'Hatice inanmadı ama sormadı.' }] },

    e1d: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Hatice bir süre susuyor. “Rıfat Efendi de bir gece eve gelmemişti” diyor. “Sabah bahçede bulmuştuk. Kenan Bey de bulunur.”', 'e_hatice_bilir'],
      [N, '“Söylemem” diyor Hatice. “Ama Hanımım gözünü açınca ilk onu soracak. Ne diyeceğiz?”', 'e_hatice_bilmez'],
      [N, 'Yalıya varıp üstünü değiştiriyorsun. Aynada yüzün Kenan’ınkine benziyor; ikiniz de uykusuz, ikiniz de bir şey saklıyorsunuz.'],
      [N, 'Perihan Sayar’ın kartını cüzdanına koyup Nişantaşı’na doğru yola çıkıyorsun.']], next: 'e1e' },

    e1e: { set: 'sokak', mood: 'normal', on: [], lines: [
      [N, 'Taksideyken hastane arıyor. Vezneden bir kadın, sesi yorgun: dün ödenen ücret için teşekkür ediyor, babaannen pencereli bir odaya alınmış.', 'd_hastane_ode'],
      [N, 'Taksideyken hastane arıyor. Kenan Bey öğlene kadar ödeyecekmiş, ödememiş. Kenan’ın telefonu kapalı.', 'd_hastane_kenan'],
      [N, 'Taksideyken hastane arıyor. Süre akşam altıda doluyor; sevk evrakı hazırlanıyor.', 'd_hastane_sure'],
      [N, 'Görevli bir şey daha söylüyor: Müzeyyen Hanım bugün uyanabilirmiş. Uyandığında yanında bir refakatçi olmalı, kartı kime çıkaracaklar?']],
      ipucu: 'Babaannen gözünü açınca ilk kimi görecek? O yüz, ilk sözünü de belirleyecek.',
      choices: [
        { t: '“Hatice Hanım’a çıkarın. Kalfası.”', to: 'e1f', set: 'e_refakat_hatice', guven: { hatice: +1 } },
        { t: 'Selim’i ara: “Bugün babaannemin yanında durabilir misin?”', to: 'e1f', set: 'e_refakat_selim', guven: { selim: +1 } },
        { t: '“Bana çıkarın. Akşam ben gelirim.”', to: 'e1f', set: 'e_refakat_sen', guven: { muzeyyen: +1 } }] },

    e1f: { set: 'sokak', mood: 'normal', on: [], lines: [
      [N, 'Hatice’ye yazıyorsun. Bir dakika içinde cevap geliyor: “Yoldayım.” Mesajın altında bir nokta bile yok.', 'e_refakat_hatice'],
      [N, 'Selim ikinci çalışta açıyor. “Giderim” diyor, hiçbir şey sormadan. “Yarım saate oradayım.” Arkadan babasının sesi geliyor, Selim telefonu kapatıyor.', 'e_refakat_selim'],
      [N, 'Görevli adını yazıyor. Akşama kadar hem icrada hem tapuda hem hastanede olman gerekecek; hangisine yetişeceğini bilmiyorsun.', 'e_refakat_sen'],
      [N, 'Ödeme için de bir yol lazım. Perihan’ın kartını bir kez daha çeviriyorsun.', '!d_hastane_ode'],
      [N, 'Taksi Nişantaşı’nda, dar bir sokakta, kapısında pirinç tabelalar olan bir apartmanın önünde duruyor.']], next: 'e2' },

    e2: { set: 'avukat_burosu', bolum: 'Nişantaşı · 09.00', mood: 'normal', on: ['perihan'], lines: [
      [N, 'Perihan Sayar’ın bürosu bir apartmanın üçüncü katında. Duvarlarda diplomalar, masada yeşil mürekkepli bir dolma kalem.'],
      [N, 'Ellisinde, kısa saçlı, gözlüklerini başının üstüne itmiş bir kadın. Seni görünce şaşırmıyor.'],
      [N, 'Sekreter iki kahve getirip çıkıyor. Kapı kapanınca Perihan ayağa kalkıp pencerenin storunu indiriyor.'],
      ['perihan', 'Kenan Bey gelecekti. Siz geldiniz. Bu da bir şey anlatıyor.'],
      ['perihan', 'Dün gece 21.52’de bana bir sesli mesaj bıraktı. Dinleyin.'],
      [N, 'Telefonunu masaya koyup açıyor. Kenan’ın sesi on bir saniye sürüyor: “Aslını yarın getiremeyeceğim. Biri... Bir dakika.” Sonra hışırtı.'],
      ['perihan', 'İpotek işinde ben yoktum. Dosyayı dün akşam gördüm. Yalıyı kurtarmak istiyorsanız bana tapunun aslı ve bir vekâlet lazım.']],
      ipucu: 'Tapuyu ona verirsen dosya onun elinde güçlenir. Vermezsen tapu senin yanında kalır, nereye gidersen.',
      choices: [
        { t: 'Tapuyu çantandan çıkarıp masaya koy.', to: 'e2b', if: 'kagit_sende', set: ['k5_tapu_perihan'], guven: { kenan: +1 }, toast: 'Perihan tapuyu bir dosyaya koydu.',
          buyuk: 'Tapunun aslını Perihan Sayar’a verdin. Artık onun çantasında.' },
        { t: 'Tapuyu çantandan çıkarıp masaya koy.', to: 'e2b', if: 'kagit_kul', set: ['k5_tapu_perihan'], guven: { kenan: +1 }, toast: 'Perihan tapuyu bir dosyaya koydu.',
          buyuk: 'Tapunun aslını Perihan Sayar’a verdin. Artık onun çantasında.' },
        { t: 'Hatice’yi ara: “Tapuyu Nişantaşı’na getir.”', to: 'e2b', if: 'kagit_haticede', set: ['k5_tapu_perihan'], guven: { hatice: -1 }, toast: 'Hatice bir saat sonra geldi, tapuyu bıraktı, tek kelime etmeden gitti.',
          buyuk: 'Hatice’nin tapusunu Perihan Sayar’a teslim ettirdin.' },
        { t: '“Önce sizi tanıyalım. Tapu ailede kalacak.”', to: 'e2b', set: 'k5_tapu_aile', guven: { hatice: +1 }, toast: 'Perihan gülümsedi. “Haklısınız.”',
          buyuk: 'Tapuyu kimseye vermedin. Nereye gidersen o da seninle gelecek.' }] },

    e2b: { set: 'avukat_burosu', mood: 'normal', on: ['perihan'], tepki: [
      { satir: 2, secenekler: [{ t: 'Tanıyor musunuz onu?', y: 0, cevap: 'İstanbul’da avukatlık yapan herkes tanır.' }, { t: '(sus)', y: 0 }, { t: 'Ne alakası var?', y: -1, cevap: 'Her şeyin bir alakası var.' }] }],
      lines: [
      ['perihan', 'Vekâleti ben hazırlarım. Öğlene kadar Çağlayan’dayız. Bankanın dosyasına birileri müdahil olmuş.'],
      [N, 'Masasındaki kalemi kapatıyor. Kalemin mürekkebi kartın arkasındaki yazının mürekkebiyle aynı yeşil.'],
      ['perihan', 'Bir de şunu bilin: Arslan Otelleri de bu dosyada. Nevzat Bey hiçbir şeyi şansa bırakmaz.'],
      [N, 'Kartının sahilde, suyun kenarında ne işi olduğunu soruyorsun. Perihan gözlüğünü indirip burnunun üstüne yerleştiriyor.'],
      ['perihan', 'Kartımı Kenan Bey’e verdim. Gerisini o bilir.']], next: 'e2c' },

    e2c: { set: 'resmi_daire', mood: 'normal', on: ['perihan'], lines: [
      [N, 'Çağlayan’ın girişinde, güvenlik bandının önünde genç bir kadın elindeki kâğıtlarla ağlıyor. Kucağındaki çocuk kâğıtları çekiştiriyor.'],
      [N, 'Dosya numarasını bulamamış. Bugün eşyalarının sayılacağını sabah öğrenmiş; kimseye ne soracağını bilmiyor.'],
      [N, 'Perihan saatine bakıyor. “Sıramız on bir buçukta” diyor. “Kaçarsa öğleden sonraya kalır.”']],
      ipucu: 'Bu kadın senin bugün yaşayacağın şeyi senden önce yaşıyor. Ona harcayacağın beş dakikanın bir bedeli var.',
      choices: [
        { t: 'Kadının yanına çömel, kâğıtlarını birlikte karıştır.', to: 'e2d', set: 'e_kadin_yardim', guven: { hatice: +1 } },
        { t: '“Perihan Hanım, bu kadına bir numara bulun. Ücretini ben öderim.”', to: 'e2d', set: 'e_kadin_perihan', guven: { kenan: +1 } },
        { t: 'Başını çevir, Perihan’la içeri gir.', to: 'e2d', set: 'e_kadin_gec' }] },

    e2d: { set: 'resmi_daire', mood: 'normal', on: ['perihan'], lines: [
      [N, 'Dosya numarası kâğıtların en altında, buruşmuş bir market fişinin arkasında çıkıyor. Kadın numarayı göğsüne bastırıyor. Sıranız geçiyor.', 'e_kadin_yardim'],
      [N, 'Perihan iç çekip kadının kâğıdını alıyor, birine telefon ediyor. İki dakika sonra kadının elinde bir numara var. “Bunu yazmayacağım” diyor Perihan.', 'e_kadin_perihan'],
      [N, 'Kapı arkanızdan kapanıyor. Çocuğun ağlaması koridorda bir süre daha duyuluyor, sonra güvenlik bandının sesine karışıp kayboluyor.', 'e_kadin_gec'],
      [N, 'Asansör üçüncü katta açılıyor; koridor nem ve toner kokuyor.']], next: 'e3' },

    e3: { set: 'resmi_daire', bolum: 'Çağlayan · İcra dairesi · 12.00', mood: 'normal', on: ['memur', 'perihan'], lines: [
      [N, 'İcra dairesinin koridorunda numara bekleyen kalabalık sıkışmış. İçeride dosyaları üst üste yığılmış bir masa var.'],
      [N, 'Sıra numaranız ekranda çoktan geçmiş. Perihan memura bir şey fısıldıyor, kapı yine de açılıyor. “Bunu bir kere yaparım” diyor.', 'e_kadin_yardim'],
      [N, 'Memur Nurten Hanım dosyayı önünüze çeviriyor. Bankanın takibine Arslan Otelleri müdahil olmuş.'],
      ['memur', 'Dayanak bir senet. 22 Eylül 1984 tarihli, ikinci nüsha. Borçlu Cevdet Karahanlı.'],
      [N, 'Senedin fotokopisinde dedenin imzası var. İmzanın altındaki boşluğa sonradan bir satır yazılmış.'],
      [N, '“Borçlu, işbu yalının ileride kimin adına kayıtlı olursa olsun, ilk satışında önceliğin Nevzat Arslan’a ait olduğunu kabul ve taahhüt eder.”'],
      [N, 'Satır, dedenin kırk yıl önce attığı çapraz çizginin tam üstünden geçiyor. Mürekkep çizginin üstüne binmiş.', 'k3_senet_ciz'],
      [N, 'Satırın yazısı imzadan biraz daha eğik, ama ilk bakışta kimse fark etmez.', 'k3_senet_bos'],
      ['memur', 'Bu satıra itirazınız varsa şimdi bir şey göstermeniz lazım. Sonra tutanağa geçer, iş uzar.']], next: 'e4k', delil: 'senet_satir' },

    e4k: { set: 'resmi_daire', mood: 'normal', on: ['memur'], lines: [
      [N, 'Nurten Hanım saatine bakıyor. Arkanızda numara bekleyenler homurdanıyor.']],
      ipucu: 'Satırın sonradan yazıldığını gösteren bir şey lazım. Dedenin kendi elinden bir şey.',
      oyun: { tur: 'kanit', kim: 'memur', soru: 'Nurten Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'defter', ad: 'Dedenin defteri', t: '“İkinci nüshada imzanın altında tuhaf bir boşluk vardı.”', sonuc: 'dogru', tepki: 'Nurten Hanım satırı okuyup gözlüğünü çıkarıyor. “Bunun fotokopisini dosyaya koyuyorum.”' },
        { id: 'cizgi', delil: 'senet_satir', ad: 'Çizginin üstündeki mürekkep', t: 'Satır kırk yıllık bir çizginin üstünden geçiyor.', if: 'k3_senet_ciz', sonuc: 'dogru', tepki: 'Nurten Hanım büyüteci alıyor. “Bu satır çizgiden sonra yazılmış. Bunu ben de görüyorum.”' },
        { id: 'odeme', ad: 'Rıfat’ın ödeme defteri', t: 'Kumkapı’ya yirmi yıl yapılmış ödemeler.', sonuc: 'yanlis', tepki: 'Memur defteri kibarca geri itiyor. “Bu başka bir borç.”' },
        { id: 'kart', ad: 'Perihan’ın kartı', t: 'Islak, yeşil mürekkepli.', sonuc: 'komik', tepki: 'Nurten Hanım kartı çevirip okuyor. “Avukatınız burada zaten. Kartına gerek yok.”' }],
        sonucMetni: { dogru: 'İtiraz tutanağa geçti.', yanlis: 'Memur bekliyor. Zaman geçiyor.', komik: 'Perihan bir an kızarıyor.' } },
      choices: [
        { t: 'Satıra itiraz ettin.', to: 'e4', sonuc: 'dogru', adim: 'y5_dosya.satir', set: 'e_itiraz', guven: { muzeyyen: +1 } },
        { t: 'İtiraz geçmedi.', to: 'e4', set: 'e_itiraz_yok' }] },

    e4: { set: 'resmi_daire', mood: 'normal', on: ['selim', 'perihan'], lines: [
      [N, 'Koridora çıktığınızda pencerenin önünde Selim duruyor. Elinde deri bir dosya var.'],
      ['selim', 'Perihan Hanım. Babam selam söyledi.'],
      [N, 'Perihan’ın yüzünde bir kas oynuyor, sonra gülümsüyor. “Aleykümselam” diyor. Birbirlerini tanıyorlar.'],
      [N, 'Selim sana bakıyor. İskeledeki gece yüzünde hâlâ duruyor.', 'selim'],
      [N, 'Selim sana bakmıyor. Onu iskeleden gönderdiğin gece nasıl durduysa öyle duruyor.', '!selim']],
      ipucu: 'Selim’e sorarsan bir cevap alırsın. Ama cevabın kime yaradığını sonra anlarsın.',
      choices: [
        { t: 'Önüne geç: “Bu satırı kim yazdı Selim?”', to: 'e4b', set: 'e_selim_sor', guven: { selim: +1 }, toast: 'Selim bir an duraksadı.' },
        { t: 'Yanından geç. Bir şey sorma.', to: 'e4b', set: 'e_selim_gec', guven: { selim: -1 }, toast: 'Selim’in dosyayı tutan eli sıkılaştı.' }] },

    e4b: { set: 'resmi_daire', mood: 'normal', on: ['selim'], lines: [
      ['selim', 'Ben yazmadım. Yemin ederim yazmadım. Akşam yalıda görüşürüz.', 'e_selim_sor'],
      [N, 'Selim’in parmakları deri dosyanın kenarında beyazlamış. Dosyada ne olduğunu sormuyorsun; söylemeyeceğini biliyorsun.', 'e_selim_sor'],
      [N, 'Sesini alçaltıyor: “Ne görürsen gör, bana bir gün daha ver.”', 'e_selim_sor'],
      [N, 'Selim koridorun sonundaki merdivene yürüyor. Arkasından bakarken Perihan kolundan çekiyor.', 'e_selim_gec'],
      [N, 'Perihan’ın telefonu çalıyor. Ekrana bakıp reddediyor. “Beşiktaş tapuya gidelim” diyor. “Asıl iş orada.”']], next: 'e4c' },

    e4c: { set: 'resmi_daire', mood: 'normal', on: [], lines: [
      [N, 'Merdivende telefonun çalıyor. Bekir: “Bir hafta demiştik. Beş gün kaldı. Kefil sizsiniz, unutmadınız değil mi?”', 'k4_borc_ustlen'],
      [N, 'Merdivende telefonun çalıyor. Bekir: “Kenan Bey’e ulaşamıyorum. Borç onun ama ev sizin. Sesiniz çıksın.”', 'k4_borc_kenan'],
      [N, 'Arkada bir kahvehane uğultusu var, tavla zarı sesi. Bekir’in sesi sakin; dün gece Sarıyer’de ne olduğunu bilip bilmediği anlaşılmıyor.']],
      ipucu: 'Bekir’e ne söylersen o da birine söyleyecek. Kime söyleyeceğini bilmiyorsun.',
      choices: [
        { t: '“Kenan dün gece kayboldu. Arabası Sarıyer’de bulundu. Bir şey biliyor musunuz?”', to: 'e4d', set: 'e_bekir_soyle' },
        { t: '“Komiser Tuncay sizi soruyor Bekir Bey. Ona anlatın.”', to: 'e4d', set: 'e_bekir_komiser', guven: { kenan: -1 } },
        { t: 'Telefonu kapat.', to: 'e4d', set: 'e_bekir_kapat', guven: { kenan: +1 } }] },

    e4d: { set: 'resmi_daire', mood: 'normal', on: [], lines: [
      [N, 'Bekir bir süre susuyor. “Ben adam kaybetmem” diyor. “Para kaybederim, adam kaybetmem.” Hat kapanıyor.', 'e_bekir_soyle'],
      [N, 'Bekir güler gibi bir ses çıkarıyor. “Tuncay’la kırk yıllık tanışırız” diyor. “Selamımı söyleyin.”', 'e_bekir_komiser'],
      [N, 'Telefon bir kez daha çalıyor, sonra susuyor. Ekranda bir mesaj beliriyor: “Beş gün.”', 'e_bekir_kapat'],
      [N, 'Perihan merdivenin dibinde bekliyor, arabanın anahtarı elinde. Kimle konuştuğunu sormuyor.']], next: 'e5' },

    e5: { set: 'resmi_daire', bolum: 'Beşiktaş · Tapu müdürlüğü · 15.00', mood: 'normal', on: ['perihan'], lines: [
      [N, 'Tapu müdürlüğünde yaşlı bir memur kaydı ekrana getiriyor. Gözlüğünü düzeltip iki kere okuyor.'],
      [N, 'Yalı 12 Kasım 1984’ten beri Rıfat Efendi adına kayıtlı. Kayıt kırk yıldır hiç değişmemiş.'],
      [N, 'On ay önce bankaya ipotek verilmiş. Malik hanesinde Rıfat’ın adı, vekil hanesinde Perihan Sayar’ın imzası var.'],
      [N, 'Vekâletname Beyoğlu Noterliği, 2 Mart 2004. Rıfat’ın ödeme defterindeki son taksit 1 Mart 2004. Rıfat Nisan 2004’te öldü.'],
      [N, 'Vekâlet ölümle biter. Perihan ölü bir adamın imzasıyla on ay önce bu evi bankaya ipotek etmiş.'],
      ['perihan', 'Rıfat Efendi bana 2004’te genel vekâlet verdi. “Bir gün bu evin bir işi olur” dedi.'],
      ['perihan', 'On ay önce Kenan Bey geldi, bir hafta içinde kredi lazım dedi. Malik hanesine kimse bakmadı. Ben de söylemedim.'],
      ['perihan', 'İpotek geçersiz. Bunu söylemek beni mahvetmek demek. Ama sizi de kurtarmak demek. İkisini birden yapamazsınız.']],
      ipucu: 'Söylersen ipotek sallanır, ama Perihan’ı da kaybedersin. Susarsan Perihan senin olur, ama ne kadar?',
      delil: 'vekalet',
      choices: [
        { t: 'Memura dön: “Bu vekâlet geçersiz. Tutanağa yazın.”', to: 'e5b', set: 'k5_perihan_ifsa', adim: 'y5_dosya.tapu', guven: { hatice: +1, kenan: -1 }, toast: 'Perihan çantasını alıp çıktı.',
          buyuk: 'Perihan’ın ölü adamın vekâletini kullandığını herkesin önünde söyledin. Artık senin avukatın değil.' },
        { t: 'Perihan’a dön: “Bunu şimdilik aramızda tutacağız. Ama bundan sonra benim için çalışacaksınız.”', to: 'e5b', set: 'k5_perihan_sus', adim: 'y5_dosya.tapu', guven: { kenan: +1 }, toast: 'Perihan başını salladı. Eli titriyordu.',
          buyuk: 'Perihan’ın sırrını sakladın. Sana borçlu ama ne kadar dayanacağı belli değil.' }] },

    e5b: { set: 'sokak', bolum: 'Tapu müdürlüğünün önü', mood: 'normal', on: ['perihan?k5_perihan_sus'], lines: [
      [N, 'Memur tutanağa yazarken Perihan çantasını alıp çıkıyor. Kapıda dönüp sana bakıyor; yüzünde öfkeden çok yorgunluk var.', 'k5_perihan_ifsa'],
      [N, 'Dışarıda telefonunun ekranında Perihan’dan tek satır beliriyor: “Beni yaktınız. Nevzat Bey’e ilk ben söyleyeceğim.”', 'k5_perihan_ifsa'],
      [N, 'Perihan seninle birlikte merdivenlerden iniyor. Kapının önünde bir sigara yakıyor, elleri titriyor.', 'k5_perihan_sus'],
      ['perihan', 'Bu iyiliği unutmam. Ama şunu bilin: bu dosyada beni kullanan tek kişi siz değilsiniz.', 'k5_perihan_sus'],
      [N, 'Kimin kullandığını soruyorsun. Perihan sigarasını yere atıp topuğuyla eziyor ve cevap vermeden taksiye biniyor.', 'k5_perihan_sus'],
      [N, 'Perihan telefonuna bakıyor: sabahki kadın yazmış, eşyaları bugün sayılmamış. Perihan ekranı kapatıyor ama yüzü bir an yumuşuyor.', 'e_kadin_perihan'],
      [N, 'Dr. Aylin’den mesaj var: “Müzeyyen Hanım bir dakikalığına gözünü açtı. Rıfat’ı sordu, sonra yine uyudu.”'],
      [N, 'Hatice’den de bir satır: “Gözünü açınca beni tanıdı. Elimi bırakmadı.”', 'e_refakat_hatice'],
      [N, 'Selim’den de bir satır: “Yanındaydım. Beni görünce ‘Nevzat’ın oğlu’ dedi, sonra gülümsedi.”', 'e_refakat_selim'],
      [N, 'Yanında kimse yokmuş. Hemşire onu tek başına, pencereye bakarken bulmuş.', 'e_refakat_sen'],
      [N, 'Saat dördü geçiyor. İki saat sonra yalıda icra memuru eşyaları sayacak.']], next: 'e5c' },

    e5c: { set: 'yali', mood: 'gergin', on: ['hatice'], lines: [
      [N, 'Saat beşte yalının mutfağında Hatice bir çarşafın içine gümüşleri diziyor: şamdanlar, çay takımı, Hanımın çeyizinden kalma tepsi.'],
      ['hatice', 'Bunlar listeye girerse bir daha görmeyiz {kh}. Kulübenin döşemesinin altına koyarım, kimse bilmez.'],
      [N, 'Bunun bir adı var: icradan mal kaçırmak. Nurten Hanım bir saate burada olacak.']],
      ipucu: 'Hatice bu evin eşyalarını kırk yıldır koruyor. Yasanın gözünde bunun başka bir adı var.',
      choices: [
        { t: 'Çarşafın bir ucundan sen tut: “Çabuk olalım.”', to: 'e5d', set: 'e_gumus_sakla', guven: { hatice: +1, muzeyyen: -1 } },
        { t: '“Hatice, bırak. Yasal olanı yapacağız.”', to: 'e5d', set: 'e_gumus_birak', guven: { hatice: -1, muzeyyen: +1 } },
        { t: 'Yalnızca dedenin çay bardağını al, gerisini bırak.', to: 'e5d', set: 'e_gumus_bardak' }] },

    e5d: { set: 'yali', mood: 'gergin', on: ['hatice'], lines: [
      [N, 'Çarşafı bahçenin ucuna, kulübeye taşıyorsunuz. Hatice döşeme tahtasını bıçakla kaldırıp çarşafı alttaki oyuğa yerleştiriyor. Tahtayı geri çakarken elleri hiç titremiyor.', 'e_gumus_sakla'],
      [N, 'Hatice çarşafın düğümünü çözüyor. Gümüşleri tek tek dolaba geri dizerken bir kere bile sana bakmıyor.', 'e_gumus_birak'],
      [N, 'Dedenin ince belli bardağını cebine koyuyorsun. Hatice gümüşleri dolaba geri koyarken “Doğru olanı seçtin” diyor, kendi kendine.', 'e_gumus_bardak'],
      [N, 'Bahçe kapısında bir araba duruyor. Altıya on var.']], next: 'e6a' },

    e6a: { set: 'bahce', mood: 'gergin', on: ['nevzat', 'selim'], lines: [
      [N, 'Arabadan önce bir baston, sonra Nevzat Arslan iniyor. Selim arkasından iniyor, elinde deri dosya.'],
      [N, 'Kravatlı, bıyıklı, yaşlıca. Vapurdaki teyzenin tarif ettiği adam bu kez arabadan iniyor.', 'd_vapur_sor'],
      ['nevzat', 'Orkidemi geri gönderdiniz. Kırk yıldır bana bir şeyi geri gönderen olmamıştı.', 'd_orkide_iade'],
      [N, 'Nevzat iskeleye bir göz atıyor. Orkidesinin suya bırakıldığını biri ona söylemiş.', 'd_orkide_deniz'],
      [N, 'Nevzat kapının dışındaki saksıyı görüyor. Kartı hâlâ toprağa batırılmış.', 'd_orkide_salon'],
      [N, 'Bastonunu bahçe kapısının eşiğine dayayıp bekliyor. Kapının ona açılacağından emin.']],
      ipucu: 'Nevzat bu eve kırk yıldır girmedi. Bu akşam kapıda nasıl karşılandığını unutmayacak.',
      choices: [
        { t: 'Kapıyı aç: “Buyurun Nevzat Bey. Eşik sizin, salon değil.”', to: 'e6b0', set: 'e_nevzat_esik', guven: { muzeyyen: +1 } },
        { t: 'Selim’e dön: “Baban içeri girmeyecek.”', to: 'e6b0', set: 'e_nevzat_selim', guven: { selim: -1 } },
        { t: '“Hoş geldiniz.” Elini uzat.', to: 'e6b0', set: 'e_nevzat_el', guven: { selim: +1 } }] },

    e6b0: { set: 'bahce', mood: 'gergin', on: ['nevzat', 'selim'], lines: [
      [N, 'Nevzat hafifçe gülümsüyor. “Eşik yeter” diyor. “Kırk yıl önce de eşikte durmuştum.”', 'e_nevzat_esik'],
      [N, 'Selim babasına bakıyor, sonra sana. Bir şey söylemeden babasının koluna giriyor; ikisi kapının önünde kalıyor.', 'e_nevzat_selim'],
      [N, 'Nevzat elini sıkıyor. Avucu kuru ve soğuk; elini bırakmadan bir saniye fazla tutuyor.', 'e_nevzat_el'],
      [N, 'Arkalarından icra memurunun arabası yokuşu çıkıyor. Nurten Hanım’ın elinde bir klasör, bir de şerit metre var.']], next: 'e6' },

    e6: { set: 'yali', bolum: 'Yalı · 18.00 · Tespit', mood: 'gergin', on: ['memur', 'nevzat', 'selim'], lines: [
      [N, 'Akşam altıda Nurten Hanım yalının salonunda elinde bir listeyle dolaşıyor: piyano, portre, avize, kırk sekiz mumluk şamdan.'],
      [N, 'Selim babasının bir adım arkasında, deri dosyayı göğsüne bastırmış.'],
      [N, 'Perihan gelmiyor. Telefonu kapalı.', 'k5_perihan_ifsa'],
      [N, 'Perihan salonun köşesinde, Nevzat’a bakmamaya çalışarak tutanağı okuyor.', 'k5_perihan_sus'],
      [N, 'Nurten Hanım her eşyanın yanına bir sayı yazıyor. Piyano bir, portre iki, avize üç. Hatice’nin çay bardakları listede yok.'],
      [N, 'Nurten Hanım gümüş dolabının boş raflarına bakıyor. Listesine bir şey yazmıyor, ama kalemi bir süre kâğıdın üstünde duruyor.', 'e_gumus_sakla'],
      [N, 'Nevzat salona girmiyor, eşikte duruyor. Bakışları dedenin portresinde uzun süre kalıyor.'],
      ['nevzat', 'Yalının içi hâlâ güzel. Müzeyyen her şeyi yerinde tutmuş.'],
      ['memur', 'Tutanağa aile adına bir şerh düşmek istiyor musunuz? Bir şey yazacaksanız şimdi söyleyin.']],
      ipucu: 'Tutanağa ne yazdırırsan Nevzat da okuyacak.',
      choices: [
        { t: '“Rıfat Efendi’nin ödeme defterini yazın. Kumkapı’ya yirmi yıl.”', to: 'e7', set: 'e_tut_defter', guven: { hatice: +1 }, toast: 'Nevzat deftere uzun uzun baktı.' },
        { t: '“İpoteğin vekâletine itiraz ediyoruz. Yazın.”', to: 'e7', set: 'e_tut_ipotek', guven: { muzeyyen: +1 }, toast: 'Nurten Hanım yazdı.' },
        { t: '“Bir şey yazdırmayacağım.”', to: 'e7', set: 'e_tut_bos', guven: { kenan: +1 }, toast: 'Nevzat hafifçe gülümsedi.' }] },

    e7: { set: 'yali', mood: 'gergin', on: ['memur', 'selim', 'nevzat'], lines: [
      ['memur', 'Arslan Otelleri adına bir beyan var. Senette ekleme yapılmadığını tanık olarak imzalayacak kişi?'],
      [N, 'Selim öne çıkıyor. Kalemi alıyor. Babası arkasında, bastonunun başını iki eliyle tutmuş, bekliyor.'],
      [N, 'Selim imzayı çok yavaş atıyor. Her harfi ayrı ayrı yazıyormuş gibi.'],
      [N, 'İskelede ona “bana yardım et” demiştin.', 'selim'],
      [N, 'Selim kalemi bırakıp sana bakıyor. Tutanağın altında adı var: “Ekleme yoktur. Selim Arslan.”']],
      ipucu: 'Selim’in gözlerine bakarsan bir şey okursun. Sırtını dönersen kendi bildiğini okursun.',
      sure: 8,
      choices: [
        { t: 'Gözlerine bak. Ne demek istediğini oku.', to: 'e8', set: 'e_selime_bak', guven: { selim: +1 }, toast: 'Selim bir kere, çok hafif, başını salladı.' },
        { t: 'Sırtını dön.', to: 'e8', set: 'e_selime_sirt', varsayilan: true, guven: { selim: -1 }, toast: 'Arkanda kapı kapandı.' }] },

    e8: { set: 'yali', mood: 'gece', on: [], son: true, lines: [
      [N, 'Selim’in bakışında bir şey var: özür değil, bir söz. “Bir gün daha” demişti.', 'e_selime_bak'],
      [N, 'Herkes gidiyor. Salonun ortasında Nurten Hanım’ın unuttuğu bir kalem kalıyor.'],
      [N, 'Nevzat’ın arabası yokuşta kayboluyor. Selim babasının arabasına binmiyor; yürüyerek iniyor.'],
      [N, 'Piyanonun tuşlarından birine basıyorsun. Akordu bozuk; ses salonda uzun süre asılı kalıyor.'],
      [N, 'Tutanağın bir kopyası piyanonun üstünde duruyor. Altında üç imza var: memurun, Nevzat’ın avukatının ve Selim’in.'],
      [N, 'Bahçenin ucunda kulübenin ışığı sönük. Döşemenin altındaki çarşafı düşünüyorsun; Nurten Hanım bir şey yazmadı, ama kalemi kâğıdın üstünde uzun süre durdu.', 'e_gumus_sakla'],
      [N, 'Cebindeki kol düğmesini çıkarıp tutanağın yanına koyuyorsun. Üstündeki K harfi piyanonun cilasına yansıyor.', 'e_dugme_cep'],
      [N, 'Selim yalan bir beyanın altına adını yazdı. Babasına mı imza attı, yoksa sana mı?']],
      gelecek: 'Gelecek bölümde: Tanıdık İmza. Selim’in imzasının arkasında ne var ve bu gece kim yalıya dönecek?' }
  }
};
