import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 2: "Numune Daire"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DONUSUM_KANON.md
// Sabah yedide Gülşen valizle merdivende. Ablan Tülay ile eniştin Hakan habersiz gelir, Hakan lazer metreyle evi ölçer.
// Öğlen 6 numaradaki numune daire (VR gözlük, parke numunesi, Muhtar), öğleden sonra Mecidiyeköy'de Tuncer Yapı ofisi,
// ablanla kafe, akşam dokuzda 4 numaranın sessizliği, gece merdivende Baran. Gece 02.14'te Hayriye Teyze'nin sesli mesajı.
// EV SAHNESİ NOTU: 6 numaradaki numune daire 'ev' mekânıyla, merdiven ve kapı önleri 'apartman'.
// Mekânlar: apartman, ev, ofis, kafe.
// Akış: b0 valiz > b1 Hakan > b2 numune daire > b3 Muhtar > b4 ofis duvarı > b5 nakit teklif > b6 taslak > b7 kafe > b8 4 numara
//   > b9 merdiven > b10 son.
// Bayraklar:
//   gulsen_misafir / gulsen_hayriye / haldun_konus    valizli Gülşen
//   hakan_olc / hakan_dur / hakan_cay                 Hakan'ın lazer metresi
//   vr_dene / duvar_bak / taslak_iste                 numune dairede
//   muhtar_savun / muhtar_gul / muhtar_ozur           parkedeki kaza
//   foto_yakin / sekreter_sor / foto_cek              ofisteki eski fotoğraf
//   satis_itiraz / satis_zaman / satis_serbest        ablana nakit teklif
//   ozet_al / tam_iste / madde_foto                   sözleşme taslağı
//   abla_sor / abla_saril / abla_telefon              kafede Tülay
//   cift_ara / cift_cay / cift_birak                  4 numaranın sessizliği
//   baran_sor / baran_flort / baran_sus               gece merdivende Baran

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Nilüfer Apartmanı’na “riskli yapı” yazısı asıldı. Altına biri kurşun kalemle yazdı: “Biz de riskliyiz.”'],
    ['Grupta Necati Bey’e karşı çıktın: “Kimse kimsenin yerine imza vermez.”', 'grup_isyan'],
    ['Toplantıda sözleşme taslağını istedin.', 'soru_kontrat'],
    ['Hayriye Teyze bostanın ve 1971’in hikâyesini anlattı.', 'bostan_sor'],
    ['Gece konteynerin arkasından Tuncay Bey’i dinledin: “Yaşlı kadın imzalamazsa başka yolları var.”', 'dinle_gizli']],
  gorevler: [
    { id: 'd2_numune', ad: 'Numune daire', alt: 'Hayalinizdeki ev altı numarada sergileniyor. Duvarlara, rakamlara, ablanın sesine dikkat et.',
      adimlar: [{ id: 'abla', ad: 'Ablanın planını öğren' }, { id: 'olcu', ad: 'Dairenin gerçek ölçüsünü yaz' }, { id: 'ozet', ad: 'Özette eksik olanı ablana göster' }], gerek: 2,
      odul: { guven: { tulay: +1 }, not: 'Tülay sana daha çok güveniyor · sezon ipucu: otuz ay, neyin otuz ayı? Yazmıyor.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g2soguk, VR gözlüğü), Tülay'la yazışma (g2abla, sohbet), özette eksik olan
    // (g2kanit).
    g2soguk: { set: 'ev', soguk: true, lines: [
      [N, 'Bir VR gözlüğünün içi. Bembeyaz bir mutfak, ada tezgâh, pencereden Boğaz.'],
      [N, 'Pencereye yürüyorsun. Boğaz bir duvar kâğıdı. Elini uzatıyorsun, parmakların gerçek bir duvara değiyor. Duvar nemli.'],
      [N, 'Gözlüğün dışında biri gülüyor: “Su geçirmez” diyor. Bir kedi bir numuneyi deviriyor.'],
      [N, 'Bu gözlüğü takmak için önce sabah yedide merdivenden inen bir valizin sesini duyman gerekecek.']],
      next: 'b0' },

    g2abla: { set: 'ev', lines: [
      [N, 'Telefonun titriyor. Ablan Tülay. Uçuş arası, bir havalimanı kafesinden. Mesajları hep madde madde, hep acele.']],
      ipucu: 'Ablan plan yapar ama planın bir yerinde Hakan vardır. O yeri bul.',
      oyun: { tur: 'sohbet', kim: 'tulay', soru: 'Ablan Tülay madde madde yazıyor.', akis: [
        ['tulay', '1. Hakan bugün geliyor. Dairenin ölçüsünü alacak.'],
        ['tulay', '2. Kapıyı kapatma. 3. Annemin odasına girmesine izin ver. Hepsi ölçülecek.'],
        { secenek: [
          { t: 'Annemin odası ölçülmez abla.', y: 0, cevap: [['tulay', 'Ölçülür. Metrekare duygusal değildir.'], ['tulay', 'Pardon. Biraz duygusal.']] },
          { t: 'Tamam. Ben de yanında olurum, her rakamı yazarım.', y: 1, cevap: [['tulay', 'Aferin. Rakam yaz. Hakan bazen yuvarlar.']] },
          { t: 'Hakan neden ölçüyor? Daire bizim.', y: -1, cevap: [['tulay', 'Yarısı benim. Yarısını da Hakan’la konuşuyorum.']] }] },
        ['tulay', '4. Tuncay Bey’in ofisine öğleden sonra gideceğiz. Özet hazırmış.'],
        { secenek: [
          { t: 'Özet değil, tam metin isteyelim.', y: 1, cevap: [['tulay', 'İsteriz. Ama önce özeti okuyalım. Uçaktayım, vaktim yok.']] },
          { t: 'Senin borcun var mı abla?', y: 0, cevap: [['tulay', 'Uçağa biniyorum.'], ['tulay', 'Sonra konuşuruz.']] },
          { t: 'Sen ne dersen.', y: -1, cevap: [['tulay', 'Sağ ol. Biri de bana “sen ne dersen” desin istiyordum.']] }] }],
        sonucMetni: { iyi: 'Ablan bir uçak emojisi gönderiyor. Sonra bir kalp. Kalbi ilk defa görüyorsun.', orta: 'Ablan “görüldü” bıraktı. Uçuş moduna geçmiş olmalı.', kotu: 'Ablan yazmayı bıraktı. Madde beş hiç gelmedi.' } },
      choices: [
        { t: 'Ablanın planını öğrendin.', to: 'b1', sonuc: 'iyi', adim: 'd2_numune.abla' },
        { t: 'Ablanla yazıştın.', to: 'b1' }] },

    g2kanit: { set: 'ofis', on: ['tulay'], lines: [
      ['tulay', 'Yeşil tikler. Hepsi tamam görünüyor. Sen bir şey gördün mü? Göster bana. Ben görmüyorum, ya da görmek istemiyorum.']],
      ipucu: 'Bir sözleşmede en tehlikeli şey yazan değil, yazmayandır. Süre neyle başlıyor?',
      oyun: { tur: 'kanit', kim: 'tulay', soru: 'Özette eksik olanı ablana göster.', esyalar: [
        { id: 'sure', ad: '“Otuz ayda teslim”', t: 'Özetin üçüncü satırı. Otuz ay. Ama neyin otuz ayı? Yıkımın mı, temelin mi, bir başka şeyin mi?', sonuc: 'dogru', tepki: 'Ablan satırı iki kere okuyor. “Otuz ay… nereden başlıyor?” Kimse söylemedi. Kâğıt da söylemiyor.' },
        { id: 'tik', ad: 'Yeşil tikler', t: 'Her maddenin yanında bir yeşil tik. On iki tik.', sonuc: 'yanlis', tepki: 'Ablan tikleri sayıyor. “On iki” diyor. “Hepsi yeşil. Bu iyi bir şey değil mi?” Değil.' },
        { id: 'vr', ad: 'VR gözlüğü', t: 'Hâlâ çantanda. Bembeyaz mutfak içinde.', sonuc: 'komik', tepki: 'Ablan gözlüğü takıyor. Bir süre Boğaz’a bakıyor. Sonra çıkarıyor. “Güzel” diyor. “Keşke gerçek olsa.”' }],
        sonucMetni: { dogru: 'Ablan özeti katlıyor, çantasına değil cebine koyuyor. Yakınında tutmak istiyor.', yanlis: 'Ablan rahatlıyor. Sen rahatlamıyorsun.', komik: 'Ablan gözlüğü geri veriyor. Bir an hayal kurdu. Sonra uyandı.' } },
      choices: [
        { t: 'Özette eksik olanı ablana gösterdin.', to: 'b7', sonuc: 'dogru', adim: 'd2_numune.ozet', guven: { tulay: +1 } },
        { t: 'Özetin yeşil tiklerine kandın.', to: 'b7' }] },

    b0: { set: 'apartman', mood: 'apartman', bolum: 'Bölüm 2 · Numune Daire', on: ['gulsen', 'baran'], lines: [
      [N, 'Sabah yedi. Merdivenden tekerlek sesi geliyor. Tak, tak, tak. Biri valizi basamak basamak indiriyor.'],
      [N, 'Sen daha yatmadın bile. Dördüncü bölümün altyazısı yarım, kahve soğuk, gözler kum. Ama bu sesi duyunca uyku diye bir şey kalmıyor.'],
      [N, 'Kapıyı aralıyorsun. Birinci kat sahanlığında Gülşen. Bordo saç dağılmış, elinde pembe bir valiz, valizin üstünde bir fön makinesi.'],
      [N, 'Valiz büyük. Fön makinesi daha büyük. Gülşen hayatında hiçbir yere fön makinesiz gitmedi, bugün de gitmeyecek.'],
      ['gulsen', 'Günaydın. Bakma öyle. Gidiyorum. Yirmi iki yıl. Bir imza. Bitti.'],
      [N, 'Dün gece Necati Bey’in fotoğrafı. Haldun’un titrek imzası. “Gülşen bilmiyor.” Artık biliyor. Bütün apartman da biliyor.'],
      [N, 'Ve bir şey daha var: Haldun’un kapısı kapalı ama ışık yanıyor. Gece hiç sönmemiş. Ayakkabılığın üstünde Haldun’un taksi anahtarı. Adam işe de gitmemiş.'],
      [N, 'Dün sabah Gülşen’in tarafını tutmuştun. Gülşen şimdi sana öyle bakıyor ki sanki valizi sen taşıyacaksın.', 'kapi_gulsen'],
      [N, 'Dün sabah Haldun’a hak vermiştin. Gülşen bunu hatırlıyor. “Sen de onun gibisin” diyor, ama sesi kızgın değil; yorgun.', 'kapi_haldun'],
      [N, 'Dün sabah sıvışmıştın. Gülşen “Bugün sıvışamazsın, merdiven dar” diyor. Haklı. Valiz bütün basamağı kaplamış.', 'kapi_gec'],
      [N, 'Aşağıdan Baran çıkıyor. Vardiya dönüşü. Saçında un, elinde poşet. Valizi görünce duruyor, poşeti arkasına saklıyor; sanki poğaça bu durumda ayıp kaçar.'],
      ['baran', 'Abla, nereye? Sabahın yedisinde?'],
      ['gulsen', 'Annemlere. Bahçelievler’e. Dokuz metrekarelik odaya. Annem, babam, kardeşimin üç çocuğu. Bir de ben. Bir de fön makinesi.'],
      [N, 'Bahçelievler kelimesini duyunca Baran’ın yüzü bir an kararıyor. Dün gece sokakta da bu kelimeyi duymuştun. Sonra Baran toparlanıyor.', 'dinle_gizli'],
      [N, 'Baran sana bakıyor. Dün gece sokakta araya girmiştin; bu sabah ikiniz de o konuya hiç girmiyorsunuz. Ama bakışında bir teşekkür var.', 'araya_gir'],
      [N, 'Baran sana bakmıyor. Dün gece eve dönmüştün; o da bunu biliyor. Merdivende ikiniz arasında görünmez bir valiz daha duruyor.', 'eve_don'],
      [N, 'Poşetten poğaça kokusu geliyor. Gülşen burnunu çekiyor. Ağlamıyor. Poğaça kokusu çekiyor. Belki ikisi birden.'],
      ['gulsen', 'Haldun’a söyleyin, banyodaki fön makinesinin yedeğini de alırım bir gün. Başka hiçbir şeyini istemem.'],
      [N, 'Hayriye Teyze’nin kapısı aralanıyor. Teyze bir şey demiyor, bakıyor. Muhtar kapının aralığından başını çıkarıyor, valizi kokluyor, beğenmiyor.'],
      [N, 'Yukarıdan bir kapı daha. Necati Bey değil; 2 numaranın öğrencilerinden biri, diş fırçası ağzında, merdivenden aşağı bakıyor. “Abla, yardım edeyim mi?” Gülşen “Sen ders çalış” diyor.'],
      [N, 'Valizin tekerleği üçüncü basamağın oyuğuna takılıyor. Necati’nin bütçesi. Valiz yana yatıyor, fön makinesi basamaklardan zıplayarak iniyor.']],
      ipucu: 'Gülşen merdivenin ortasında takılı kaldı. Onu nereye götürdüğün, bu binanın kavgasında hangi kapının açılacağını belirler.',
      choices: [
        { t: '“Bahçelievler’e gitme. Benim kanepem var. Birkaç gün kal.”', to: 'g2abla', set: 'gulsen_misafir', guven: { komsu: 1 }, toast: 'Gülşen fön makinesini yerden aldı ve yukarı yöneldi.' },
        { t: '“Hayriye Teyze’nin evi büyük. Muhtar da sever seni.”', to: 'g2abla', set: 'gulsen_hayriye', toast: 'Hayriye Teyze kapısını zaten aralamıştı.' },
        { t: 'Valizi bırak, Haldun’un kapısını çal', to: 'g2abla', set: 'haldun_konus', guven: { komsu: 1 }, toast: 'Kapı ikinci çalışta açıldı. Haldun’un gözleri kıpkırmızı.' }] },

    b1: { set: 'ev', mood: 'ev', on: ['tulay', 'hakan', 'gulsen?gulsen_misafir'], lines: [
      [N, 'Gülşen kanepene yerleşiyor. Valiz salonun ortasında, fön makinesi annenin dikiş makinesinin üstünde. Singer bu manzaraya alışık değil.', 'gulsen_misafir'],
      [N, 'Hayriye Teyze kapıyı açıp “Gel kızım” diyor, başka hiçbir şey sormadan. Gülşen içeri giriyor. Muhtar valizin üstüne oturuyor. Valiz artık Muhtar’ın.', 'gulsen_hayriye'],
      [N, 'Haldun’un kapısı açılıyor. Haldun atletle, terlikle duruyor. “Kendisi mi gönderdi seni?” diyor. “Hayır” diyorsun. “Merdiven gönderdi.”', 'haldun_konus'],
      ['haldun', 'Söyleyemem kızım. Neden imzaladığımı söyleyemem. Bir gün o söylerse söyler. Ben söylemem.', 'haldun_konus'],
      [N, 'Saat on. Kapı çalıyor. Bu saatte kimse çalmaz. Ya kargo ya Necati Bey.'],
      [N, 'Gülşen kanepeden “Ben bakarım” diye fırlıyor, sonra burada misafir olduğunu hatırlayıp oturuyor. Kapıya sen gidiyorsun.', 'gulsen_misafir'],
      [N, 'Kapıyı açıyorsun. Kargo değil. Necati Bey değil. Ablan. Yanında Hakan. İkisinin elinde de birer termos; Ankara’dan gece yola çıkmışlar.'],
      ['tulay', 'Sürpriz. Gerçi sürpriz sevmem ama. Haber versem gelme derdin.'],
      [N, 'Ablan dün “tablo yaparım” demişti. Tablo gelmiş, yetmemiş, kendisi de gelmiş. Ablan sana sarılıyor. Bir saniye. Kısa ama sıkı.', 'abla_dinle'],
      [N, 'Dün “Hakan mı istiyor bunu?” demiştin. Ablan şimdi Hakan’ın yanında duruyor ve sana sarılmıyor. Elini uzatıyor. Kardeşine el sıkıyor.', 'abla_kiz'],
      [N, 'Dün “sonra konuşalım” demiştin. Ablan şimdi kapında: “Sonra geldi” diyor. Gülümsemiyor ama gözleri gülümsüyor; biraz.', 'abla_ertele'],
      [N, 'Hakan içeri giriyor ve ilk iş cebinden bir alet çıkarıyor. Kırmızı ışık, bip sesi. Lazer metre.'],
      [N, 'Hakan kırk beş yaşında, araba alım satım işinde. Bıyığı Ankara modası, gömleği bir numara küçük. Karşılaştığınız her bayramda sana “Hâlâ altyazı mı?” der.'],
      ['hakan', 'Hâlâ altyazı mı? Neyse. Bir ölçeyim şu evi. Kafamda bir rakam var ama metrekare konuşur.'],
      [N, 'Bip. Salon dört seksen. Bip. Mutfak. Hakan annenin mutfağında, annenin takviminin önünde, kırmızı ışığı duvara tutuyor. Işık takvimin üstüne düşüyor.'],
      ['hakan', 'Net doksan var bu. Brüt yüz beş falandır. Tuncay Bey aynı metrekare diyor ya, güzel. Yüz beş üstünden konuşuruz.'],
      [N, 'Net, brüt. Hakan bunları sana ders anlatır gibi söylüyor. Sen bir şeyi not ediyorsun kafana: aynı metrekare ama hangisi?'],
      [N, 'Hakan balkona çıkıyor. Bip. “Balkon iki metrekare. Yeni binada balkon dört metrekare olacakmış, Tuncay Bey söyledi. Yani kâr.” Balkondaki sardunyalar Hakan’a bakıyor; kurumuş, ama hâlâ bakıyorlar.'],
      [N, 'Annen her sabah o sardunyaları sulardı. Sen on dört ayda üç kere suladın. Bu sabah Hakan’ın lazeri sardunyaların yapraklarında kırmızı bir nokta gibi geziniyor.'],
      [N, 'Ablan Hakan’ın arkasında duruyor. Kollarını kavuşturmuş. Gözü annenin dikiş makinesinde. Makinenin üstündeki dantel örtüyü düzeltiyor, iki kere.'],
      ['tulay', 'Hakan, ölçme her yeri. Ayıp. Kardeşim burada yaşıyor.'],
      ['hakan', 'Ne ayıbı Tülay? İşimiz bu. Rakam olmadan konuşulmaz. Sen muhasebecisin, sen bilirsin.'],
      [N, 'Ablan bir şey demiyor. Ama “sen bilirsin” lafından sonra ağzının kenarı bir milim aşağı iniyor. O bir milimi bu evde bir tek sen görürsün.'],
      [N, 'Hakan yatak odasına yürüyor. Annenin yatak odası. On dört aydır kapısı kapalı. Elini kapı koluna atıyor.']],
      ipucu: 'Hakan evi rakamla ölçüyor, ablan susarak. Hakan’a ne yaptığın, ablanın bu evdeki sesini değiştirir.',
      choices: [
        { t: 'Ölçsün; sen de yanında dur, her rakamı not et', to: 'b2', set: 'hakan_olc', adim: 'd2_numune.olcu', toast: 'Bip. Yatak odası üç kırk beşe dört yirmi.' },
        { t: '“O oda ölçülmüyor.” Kapının önüne geç', to: 'b2', set: 'hakan_dur', guven: { tulay: 1 }, toast: 'Ablan, Hakan’ın kolunu tuttu.' },
        { t: '“Çay koyayım, yorgunsunuz.” Konuyu mutfağa çek', to: 'b2', set: 'hakan_cay', toast: 'Hakan lazeri cebine koydu. Şimdilik.' }] },

    b2: { set: 'ev', mood: 'ev', on: ['tuncay', 'necati', 'haldun', 'tulay', 'hakan'], lines: [
      [N, 'Hakan ölçüyor. Sen yazıyorsun. Doksan bir virgül iki net. Kâğıdı katlayıp cebine koyuyorsun. Bu rakam bir gün lazım olacak; neden, henüz bilmiyorsun.', 'hakan_olc'],
      [N, 'Kapının önüne geçiyorsun. Hakan “Ne var canım, oda bu” diyor. Ablan Hakan’ın kolunu tutuyor: “Bırak.” Hakan bırakıyor. Ablan sana bakıyor; bir şey borçlanmış gibi.', 'hakan_dur'],
      [N, 'Çay koyuyorsun, annenin çaydanlığında. Hakan bardağı alıp “Kulpu yakıyor bunun” diyor. Ablan “Hep yakardı” diyor. On dört aydır ikiniz ilk kez aynı şeyi hatırlıyorsunuz.', 'hakan_cay'],
      [N, 'Öğlen on iki. Grupta Necati Bey: “ARKADAŞLAR, Tuncay Bey 6 numarada numune daire hazırladı. Herkes davetli. İkram vardır.”'],
      [N, 'İkram vardır. Necati Bey bunu her mesajın sonuna yazıyor artık. Baklava üzerinden yönetilen bir apartman.'],
      [N, '6 numara senin karşı kapın. Sahibi Sabri Bey’di, iki yıl önce öldü; mirasçıları geçen yıl daireyi Tuncer Yapı’ya sattı. O günden beri kapı kapalıydı.'],
      [N, 'Bugün açık. İçerisi bembeyaz. Duvarlara dev afişler asılmış: yeni bina, gece görüntüsü, ışıklı balkonlar. Yerde altı çeşit parke numunesi.'],
      [N, 'Salonun ortasında bir koltuk ve sehpada bir VR gözlüğü. Yanında not: “Yeni evinizi deneyimleyin.”'],
      [N, 'Burası senin karşı kapın ama on iki yıldır hiç içine girmedin. Sabri Bey kapıyı hep aralık konuşurdu, zincir takılı. Şimdi zincir yok, kapı ardına kadar açık, içerisi boş.'],
      [N, 'Necati Bey kapıda karşılıyor, ev sahibi gibi. Kravatlı. Elinde tepsi. Tepside çay ve kurabiye. Tuncay Bey içeride, telefonla konuşuyor, el sallıyor.'],
      [N, 'Necati Bey’e bakıyorsun. Dün bakkalın önünde tansiyonunu ölçmeyi teklif etmiştin. Bugün tepsiyi önce sana uzatıyor. En büyük kurabiye senin önünde.', 'tansiyon'],
      [N, 'Dün Necati Bey’e Tuncay’ı nereden bulduğunu sormuştun. Bugün sana tepsiyi uzatırken gözünü kaçırıyor.', 'necati_sor'],
      [N, 'Kapıda ayakkabı çıkarma telaşı. Necati Bey “Gerek yok, gerek yok, yeni parke değil bu” diyor. Kimse dinlemiyor. Kapının önünde ayakkabı yığını. Bu apartmanın refleksleri müteahhitten güçlü.'],
      [N, 'Duvarda büyük bir ekran. Yeni binanın tanıtım filmi dönüyor. Bir dron, bir gün batımı, ağır çekim çay bardağı. Arkada keman. Hakan “Profesyonel iş” diyor. Ablan bir şey demiyor.'],
      [N, 'Filmin sonunda bir slogan: “Nilüfer, yeniden açıyor.” Gülmemek için dudağını ısırıyorsun. Nilüfer çiçeği gece kapanır, sabah açar. Bina yıkılır, otuz ay sonra açar. Belki.'],
      [N, 'Haldun VR gözlüğü takmış. Koltukta oturuyor, kollarını havada sallıyor. “Asansör! Asansöre biniyorum!” Sonra öne eğiliyor ve koltuktan düşüyor.'],
      ['haldun', 'Yok bir şey! Yok! Balkondan düştüm sandım! Çok gerçekçi!'],
      [N, 'Gülşen yok. Haldun’un gözleri kırmızı ama sesi yüksek. Bazı adamlar ağlayamaz, VR gözlüğüyle balkondan düşer.'],
      ['tuncay', 'Hoş geldiniz! Tülay Hanım, Hakan Bey! Ne güzel, aile toplanmış. Ben size dedim, biz aileyiz.'],
      [N, 'Tuncay Bey ablana “Tülay Hanım” diyor. Ablanın adını ezberlemiş. Ablan Tuncay Bey’in elini sıkıyor. Bir tanışıklık var aralarında; telefonda başlamış, burada büyüyor.'],
      [N, 'Dün mutfakta Tuncay Bey sana “sana özel” demişti. Bugün yüzüne bakınca gülümsüyor. Gecikmeden. Demek ki seninle ilgili yeni bir planı var.', 'tuncay_kart'],
      [N, 'Dün baklavayı ona geri vermiştin. Bugün Tuncay Bey sana kurabiye uzatmıyor. Akıllı adam; aynı hatayı iki kez yapmaz.', 'tuncay_baklava']],
      ipucu: 'Numune daire yalnızca gösteriş için kurulmuş. Neye baktığın, neyi göreceğini belirler.',
      choices: [
        { t: 'VR gözlüğünü tak; bakalım yeni ev nasılmış', to: 'b3', set: 'vr_dene', toast: 'Mutfakta bir ada tezgâh. Pencerede hiçbir şey yok. Bembeyaz.' },
        { t: 'Afişlere değil duvarlara bak; Sabri Bey’den bir iz kalmış mı?', to: 'b3', set: 'duvar_bak', guven: { komsu: 1 }, toast: 'Kapı pervazında kurşun kalemle boy çizgileri.' },
        { t: '“Tuncay Bey, sözleşme taslağı nerede? Afiş değil, kâğıt görelim.”', to: 'b3', set: 'taslak_iste', toast: 'Tuncay Bey: “Ofiste. Bugün herkesi ofise davet ediyorum.”' }] },

    b3: { set: 'ev', mood: 'ev', on: ['hayriye', 'tuncay', 'necati'], lines: [
      [N, 'Gözlüğü takıyorsun. Bembeyaz bir mutfak. Ada tezgâh. Pencereye yürüyorsun ve pencerenin dışında hiçbir şey yok. Beyaz boşluk. Manzara henüz çizilmemiş.', 'vr_dene'],
      [N, 'Gözlüğü çıkarınca annenin evinin karşı kapısındasın. Sabri Bey’in eski salonunda. Gerçek pencereden dut ağacı görünüyor. VR’de dut yok.', 'vr_dene'],
      [N, 'Kapı pervazında kurşun kalemle boy çizgileri: “Emre 6 yaş”, “Emre 9 yaş”, “Emre 12”. Sabri Bey’in torunu. Boyacılar pervazı boyamayı unutmuş. Ya da boyamaya kıyamamış.', 'duvar_bak'],
      [N, 'En üstteki çizginin yanında küçük bir not: “Emre, dedeni geçtin.” Çizgiye parmağını koyuyorsun. Tuncay Bey arkandan “Onu boyatacağız” diyor.', 'duvar_bak'],
      ['tuncay', 'Taslak ofiste. Avukatlarımız son okumayı yapıyor. Bugün öğleden sonra herkesi Mecidiyeköy’e bekliyorum. Servis bile ayarladım.', 'taslak_iste'],
      [N, 'Servis bile ayarlamış. Kâğıdı göstermek yerine bir minibüs. Necati Bey “Ne güzel düşünmüşsünüz” diyor. Kimse güzel düşünmüş bulmuyor.', 'taslak_iste'],
      [N, 'Kapıdan tıkırtı. Hayriye Teyze. Taburesi koltuğunun altında, Muhtar kucağında. Davet edilmemiş. Ama Hayriye Teyze bu binada davetsiz gidilecek tek yer bulamamıştır.'],
      ['hayriye', 'Ben de deneyimleyeyim dedim. Yeni evimi.'],
      [N, 'Taburesini salonun ortasına, VR koltuğunun yanına koyuyor. Muhtar kucaktan iniyor. Parke numunelerinin üstünde geziniyor. Altı çeşidi de kokluyor.'],
      [N, 'Sonra üçüncüsünün üstüne çömeliyor. “Doğal meşe, su geçirmez” yazan numunenin üstüne. Ve çok doğal bir şey yapıyor.'],
      [N, 'Necati Bey “Hayriye Abla, kedi…” diye başlıyor. Teyze “Kedi ne?” diyor. Necati Bey cümlesini bitiremiyor. Kırk yıllık yönetici, seksen bir yaşında bir kadının bakışında susuyor.'],
      [N, 'Sessizlik. Muhtar’ın işi bitiyor. Kalkıyor, kuyruğunu dikip pencereye gidiyor. Numunenin yanında küçük bir sarı göl.'],
      ['tuncay', 'Bu… Necati Abi, şu kediyi çıkarır mısınız lütfen? Çıkarın şunu!'],
      [N, 'Tuncay Bey’in sesi ilk kez yükseliyor. “Aileyiz” diyen adam, bir kediye bağırıyor. Gülümseme yok. Gecikmeli bile değil.'],
      ['hayriye', 'Su geçirmez yazıyordu. Hayvan test etti. Ayıp mı ettik?'],
      [N, 'Haldun kahkahayı tutamıyor. Hakan bile gülüyor. Ablan elini ağzına kapatıyor. Necati Bey kâğıt havlu arıyor, bulamıyor; kravatını çıkarıp bakıyor, vazgeçiyor.'],
      [N, 'Tuncay Bey sana dönüyor. Herkes sana dönüyor. Muhtar’ın sahibi Hayriye Teyze ama bu binada kedinin avukatı belli değil.']],
      ipucu: 'Müteahhidin maskesi bir saniye düştü. Kedinin yanında mı durursun, gülüp geçer misin, yoksa ortalığı mı toplarsın?',
      choices: [
        { t: '“Kedi haklı. Su geçirmez dediğiniz şey geçirdi.”', to: 'b4', set: 'muhtar_savun', guven: { komsu: 1 }, toast: 'Hayriye Teyze sana göz kırptı.' },
        { t: 'Kahkahayı koyver; bu binada gülecek bir şey olmuş nihayet', to: 'b4', set: 'muhtar_gul', guven: { baran: 1 }, toast: 'Merdivenden biri “Ne oluyor?” dedi. Baran.' },
        { t: 'Kâğıt havluyu getir, temizle, özür dile', to: 'b4', set: 'muhtar_ozur', toast: 'Tuncay Bey sana minnetle baktı. Hayriye Teyze bakmadı.' }] },

    b4: { set: 'ofis', mood: 'ofis', on: ['tuncay', 'tulay', 'hakan'], lines: [
      [N, '“Su geçirmez yazıyordu” diyorsun. Tuncay Bey numuneyi ters çeviriyor; altında küçük harflerle “nem dayanımlı” yazıyor. Su geçirmez başka, nem dayanımlı başka. Küçük harfleri kimse okumaz.', 'muhtar_savun'],
      [N, 'Gülüyorsun. Kapıdan Baran’ın kafası uzanıyor; uykusuz, saçı darmadağın. Manzarayı görüp o da gülüyor. Sonra Tuncay Bey’i görüp gülüşü kesiliyor. Kapı kapanıyor.', 'muhtar_gul'],
      [N, 'Temizliyorsun. Tuncay Bey “Ne kibar insansın” diyor. Hayriye Teyze taburesini alıp çıkarken arkasından tek kelime: “Annen silmezdi.”', 'muhtar_ozur'],
      [N, 'Öğleden sonra üç. Mecidiyeköy. Bir plazanın on dördüncü katı. Kapıda altın harflerle: Tuncer Yapı. Altında daha küçük: Güvenin Adresi.'],
      [N, 'Servisle gelmediniz. Necati Bey servise bindi, Haldun bindi. Sen ablanla Hakan’ın arabasındaydın; Hakan yol boyu “Bak bu adamın plazası var” dedi.'],
      [N, 'İçerisi cam. Her yer cam. Masalar cam, duvarlar cam, sekreterin bardağı bile cam. Bir kat malikinin yüzü bu camlarda kaç kere yansır? Çok.'],
      [N, 'Ortada büyük bir maket. Yeni Nilüfer Apartmanı. Tuncay Bey’in arabasında gördüğün maket bunun küçüğüydü. Bu büyüğü. Çatıda minik bir kamelya, minik insanlar.', 'dinle_gizli'],
      [N, 'Ortada büyük bir maket. Yeni Nilüfer Apartmanı. Beyaz, ağaçlı, çatıda minik bir kamelya. Minik insanlar çay içiyor. Hiçbirinin kedisi yok.', '!dinle_gizli'],
      [N, 'Duvar boyunca fotoğraflar: Tamamlanan Projelerimiz. Şişli, Kağıthane, Okmeydanı. Her fotoğrafın altında bir tarih ve gülen aileler.'],
      [N, 'Bir boşluk dikkatini çekiyor. Okmeydanı ile Kağıthane arasında bir çerçeve eksik. Duvarda dört vida deliği ve boyanın daha açık kalmış bir dikdörtgeni.'],
      [N, 'Köşede, sekreterin masasının arkasında, eski bir çerçeve daha var. Projeler arasında değil; kişisel. Genç bir Tuncay Bey, şantiyede. Yanında baretli bir çocuk.'],
      [N, 'Çocuk on yaşlarında. Baret kocaman, gözlerine iniyor. Çocuk babasının bacağına sarılmış, ama yüzü kameraya değil, aşağıya, çamura bakıyor.'],
      [N, 'Çocuğun elinin üstünde bir yara bandı. Tuhaf. Elinin tam o yerinde. Neden tuhaf geldi, bir an anlamıyorsun.'],
      [N, 'Tuncay Bey bir anda arkanda bitiyor. Gözü önce fotoğrafa, sonra sana. “Eski bir iş” diyor. “Benim ilk şantiyem. Romantik bir adamım ben, atamıyorum.”'],
      [N, 'Fotoğrafa bakarken sesi değişiyor. Sanki fotoğraf ona bir şey hatırlatmış da hatırlamak istememiş. Sonra çabucak gülümsüyor: gecikmeli değil, bu sefer erken.'],
      ['tuncay', 'Buyurun, buyurun! Toplantı odası şurada. Tülay Hanım, Hakan Bey, siz de buyurun. Çay mı, kahve mi, Türk kahvesi mi?']],
      ipucu: 'Bu ofiste her şey sergileniyor, bir şey hariç. O fotoğrafa ne kadar yaklaştığın, birinin sırrına ne kadar yaklaştığını belirler.',
      choices: [
        { t: 'Fotoğrafa yaklaş, çocuğun yüzüne bak', to: 'b5', set: 'foto_yakin', toast: 'Gözler. O gözleri bir yerden tanıyorsun.' },
        { t: 'Sekretere sor: “Duvardaki boş çerçeve hangi projeydi?”', to: 'b5', set: 'sekreter_sor', delil: 'bahcelievler', toast: 'Sekreter fısıldadı: “Bahçelievler. Patron kaldırttı.”' },
        { t: 'Telefonu çıkar, kimseye çaktırmadan fotoğrafı çek', to: 'b5', set: 'foto_cek', toast: 'Çek. Flaş kapalıydı. Neyse ki.' }] },

    b5: { set: 'ofis', mood: 'gergin', on: ['tuncay', 'tulay', 'hakan', 'necati'], lines: [
      [N, 'Fotoğrafa yaklaşıyorsun. Çocuğun gözleri. Kahverengi, iri, bir tarafı biraz daha çekik. Bu sabah merdivende bir poşetin üstünden sana bakan gözler gibi.', 'foto_yakin'],
      [N, 'Elinin üstündeki yara bandı. Fırın yanığı değil tabii, çocuk o zaman on yaşında. Ama tam o yerde. Yani bazı yaralar insanı bulur, aynı yerden.', 'foto_yakin'],
      [N, 'Sekreter genç bir kadın, adı masadaki kartta: Pınar. Sesini alçaltıyor: “Bahçelievler. 2021. İnşaat durdu. Sakinler buraya geldi, bağırdılar. Patron çerçeveyi kaldırttı.”', 'sekreter_sor'],
      [N, 'Pınar sonra telefona bakıp susuyor. Bir şey söylemiş olmanın korkusu. Sen de teşekkür etmeden uzaklaşıyorsun; teşekkür etsen anlarlar.', 'sekreter_sor'],
      [N, 'Telefonu yaklaştırıyorsun. Çek. Ekranda çocuk, baret, yara bandı. Fotoğraf galerinde, Kore dizisi ekran görüntülerinin arasında, tuhaf bir yabancı gibi duruyor.', 'foto_cek'],
      [N, 'Toplantı odası. Cam masa. Masada su şişeleri, şişelerde Tuncer Yapı etiketi. Necati Bey ve Haldun bir tarafta, sen, ablan ve Hakan öbür tarafta.'],
      [N, 'Tuncay Bey önce Necati Bey ile Haldun’u “bir dakikalığına” başka odaya alıyor. Sonra geri geliyor. Bu sefer yalnız. Kapıyı kapatıyor.'],
      ['tuncay', 'Tülay Hanım’la telefonda konuşmuştuk. Hakan Bey de biliyor. Şimdi sizin de huzurunuzda söyleyeyim, aile içinde gizli saklı olmasın.'],
      [N, 'Masaya bir kâğıt koyuyor. Tek bir rakam. Rakam büyük. Ankara’da bir daire alınır. İstanbul’da bir dairenin yarısı. Annenin evinin yarısı.'],
      ['tuncay', 'Tülay Hanım’ın hissesi için. Peşin. Sözleşmeyi beklemeden. Hissesini bize devretsin, gerisini biz hallederiz. Siz de rahat edersiniz.'],
      ['hakan', 'Gayet makul. Gayet. Ben piyasayı bilirim. Bu rakam iyi rakam.'],
      [N, 'Hakan “iyi rakam” derken ablanın değil, rakamın yüzüne bakıyor. Ablan ise sana bakıyor. Gözleri bir şey soruyor, ama ne olduğunu söylemiyor.'],
      [N, 'Ablanın elinde kalem. Kalemi masaya vuruyor, tık, tık. Annen de böyle yapardı fatura hesaplarken. Ablan bunu bilmiyor. Sen biliyorsun.'],
      [N, 'Hissenin yarısı Tuncer Yapı’ya geçerse, 5 numara artık yarı yarıya müteahhidin. Yani senin oyun yarım. Yani annenin evinde müteahhit ortağın olur.'],
      [N, 'Necati Bey ve Haldun yan odada. Cam duvarın arkasından görünüyorlar, ses gelmiyor. Necati Bey bir kâğıt imzalıyor. Haldun imzalamıyor; kolları kavuşuk, kafasını sallıyor.'],
      [N, 'Bir imzayla bir hayır arasında bir cam var. Ve Tuncay Bey’in bütün ofisi böyle: her şey görünüyor, hiçbir şey duyulmuyor.'],
      [N, 'Tuncay Bey bekliyor. Suyunu içmiyor. Bu adam pazarlıkta su içmez; içerse kaybettiğini düşünür.']],
      ipucu: 'Rakam masada. Ablan sana bakıyor ama kalemi kendi elinde. Ne dersen, ablanın kalemi ya hızlanır ya yavaşlar.',
      choices: [
        { t: '“Abla, annemin evinin yarısı bir kâğıtla gitmez. Ben karşıyım.”', to: 'b6', set: 'satis_itiraz', guven: { tulay: -1 }, toast: 'Hakan kalemi ablanın elinden aldı. Ablan geri aldı.' },
        { t: '“Zaman isteyelim. Sözleşmeyi görmeden kimse bir şey satmasın.”', to: 'b6', set: 'satis_zaman', guven: { tulay: 1 }, toast: 'Ablan kalemi bıraktı. Tuncay Bey suyunu içti.' },
        { t: '“Senin hissen abla. Sen karar ver. Ben karışmam.”', to: 'b6', set: 'satis_serbest', guven: { tulay: 1, komsu: -1 }, toast: 'Ablan ilk kez sana şaşkınlıkla baktı.' }] },

    b6: { set: 'ofis', mood: 'ofis', on: ['tuncay', 'tulay', 'hakan'], lines: [
      [N, '“Ben karşıyım” diyorsun. Hakan “Senin hissen değil ki” diyor. Ablan “Hakan” diyor, sadece adını. Hakan susuyor. Sonra ablan da susuyor. Oda soğuyor.', 'satis_itiraz'],
      [N, '“Zaman” diyorsun. Ablan başını sallıyor. “Bir hafta” diyor Tuncay Bey’e. Tuncay Bey suyunu içiyor, uzun uzun. Bu adam kaybetmedi; ertelendi.', 'satis_zaman'],
      [N, '“Sen karar ver” diyorsun. Ablan bir an kardeşini tanımıyor gibi bakıyor. Sonra kâğıdı katlayıp çantasına koyuyor. “Düşüneceğim” diyor. Hakan gülümsüyor.', 'satis_serbest'],
      [N, 'Dün ablanı dinlemiştin. O yüzden mi bugün sana bu kadar uzun bakıyor? Tablo değil, kardeş arıyor gibi.', 'abla_dinle'],
      [N, 'Kalkmadan önce sözleşmeyi soruyorsun. Toplantıda da sormuştun. Tuncay Bey cebinden bir kâğıt çıkarıyor. Tek sayfa. Başlık: Sözleşme Özeti.', 'soru_kontrat'],
      [N, 'Kalkmadan önce sözleşmeyi soruyorsun. Tuncay Bey cebinden bir kâğıt çıkarıyor. Tek sayfa. Başlık: Sözleşme Özeti.', '!soru_kontrat'],
      [N, 'Kâğıt kalın, parlak, köşesinde kabartma logo. Bir sözleşmenin özeti, sözleşmenin kendisinden daha pahalı bir kâğıda basılmış.'],
      [N, 'Özette maddeler var, renkli kutucuklar içinde. Aynı metrekare. Üç artı bir. Asansör. On sekiz ay kira yardımı. Otuz ay teslim. Her kutunun yanında bir yeşil tik.'],
      ['tuncay', 'Tam metin hukuki dil, sıkıcı. Bu özet her şeyi söylüyor. Tam metni imza günü masada okursunuz, avukatımız yanınızda olur.'],
      [N, 'Avukatımız. Onun avukatı. Senin değil. Senin avukatın yok. Senin bir lise arkadaşın var, İpek, avukat; son mesajlaşmanız iki yıl önce, bir doğum günü kutlaması.'],
      [N, 'Sekreter Pınar o sırada içeri giriyor, elinde kalın bir dosya. Masanın kenarına bırakıyor, Tuncay Bey’in kulağına bir şey söylüyor. Tuncay Bey kalkıp çıkıyor.'],
      [N, 'Dosya masada açık kalıyor. Kapakta: Nilüfer Apartmanı Kat Karşılığı İnşaat Sözleşmesi. Taslak. Sayfalar küçük puntolu. Yedinci madde tam önünde.'],
      [N, 'Hakan telefonuna bakıyor. Ablan pencereden dışarı bakıyor. Odada kimse dosyaya bakmıyor. Bir tek sen.'],
      [N, 'Video kaydını hatırlıyorsun. Toplantıda Tuncay Bey’in her vaadi telefonunda. Bu dosya o vaatlerin kâğıttaki hâli. İkisini yan yana koymak lazım.', 'video_cek']],
      ipucu: 'Özet renkli, tam metin küçük puntolu. Hangisini cebine koyduğun, hile varsa onu ne zaman bulacağını belirler.',
      choices: [
        { t: 'Özeti al, teşekkür et; tam metni imza günü okursun', to: 'g2kanit', set: 'ozet_al', toast: 'Yeşil tikler cebinde.' },
        { t: 'Tuncay Bey dönünce ısrar et: “Tam metnin kopyası. Bugün.”', to: 'g2kanit', set: 'tam_iste', guven: { tulay: 1 }, toast: 'Tuncay Bey: “Avukatlar bitirince maille.” Bir tarih vermedi.' },
        { t: 'Kimse bakmazken yedinci maddenin fotoğrafını çek', to: 'g2kanit', set: 'madde_foto', toast: 'Çek. Sayfa biraz bulanık. Ama okunuyor.' }] },

    b7: { set: 'kafe', mood: 'kafe', on: ['tulay'], lines: [
      [N, 'Özet cebinde. Yeşil tikler. Bir sözleşmenin bütün hayatı yeşil tike sığar mı? Sığmaz. Ama cebe sığıyor.', 'ozet_al'],
      [N, 'Tuncay Bey dönünce ısrar ediyorsun. “Maille” diyor. Ablan araya giriyor: “Benim de mailime.” Tuncay Bey ilk kez ikinize birlikte bakıyor; iki kardeş, aynı cümle.', 'tam_iste'],
      [N, 'Telefonunda bulanık bir sayfa. Yedinci madde: “…bağımsız bölüm, brüt 95 metrekare olup ortak alanlardan düşen pay dahildir…” Brüt. Hakan sabah bu kelimeyi söylemişti.', 'madde_foto'],
      [N, 'Hakan arabayı getirmeye gidiyor. Plazanın altındaki kafe. Ablanla baş başasınız. On dört ayda ilk kez masada yalnızsınız.'],
      [N, 'Masada ablanın telefonu. Ekran bir kez yanıyor: “Avukat Sezin Hanım.” Ablan telefonu hemen ters çeviriyor. Ablan muhasebeci; avukatla ne işi olur? Sormuyorsun. Henüz.'],
      [N, 'Kafe pahalı. Bir latte, annenin bir haftalık çay parası. Ablan latte sipariş ediyor, sonra garsonu geri çağırıp “Çay” diyor. “Çay olsun.”'],
      [N, 'Çay ince belli bardakta değil, kulplu bir kupada geliyor. Ablan kupayı iki eliyle tutuyor. Annenin tutuşu. Sen bunu söylemiyorsun.'],
      ['tulay', 'Hakan’ın işleri iyi gitmiyor. Bunu bil diye söylüyorum. Başka bir şey için değil.'],
      [N, 'Ablan bunu söylüyor ve hemen telefonuna bakıyor, sanki ekranda yazıyormuş gibi. Ekranda bir şey yok. Kilit ekranı. Fotoğrafı: annen, bir bayram, elinde tepsi.'],
      ['tulay', 'Galeriyi kapattı. Borç var. Bankaya, bir de bir arkadaşına. Arkadaşı arkadaş değilmiş. Neyse. Neyse.'],
      [N, 'Ablan iki kez “neyse” diyor. Hayriye Teyze’nin “bana ne”si gibi. Bu ailede insanlar bir şeyi iki kez söyleyince, içinde bir şey yanıyor demektir.'],
      ['tulay', 'Ben satarsam borç kapanır. Ama… ben satarsam, Hakan’ın borcu kapanır. Benim değil.'],
      [N, 'Benim değil. Ablan bu cümleyi kurduktan sonra çayından bir yudum alıyor ve yudumu yutmakta zorlanıyor.'],
      [N, 'Masanın üstüne bir kaşık şeker döküyor ve kaşığın arkasıyla düzlüyor. Çocukken de böyle yapardı, ödev yaparken. Annen kızardı: “Şekeri yemek için alırız.”'],
      [N, 'Kafenin duvarında bir televizyon. Haber kanalı, sesi kısık. Altyazı bandı: “İstanbul’da kentsel dönüşümde kira artışı yüzde…” Ablan ekrana bakıp başını çeviriyor.'],
      ['tulay', 'Biliyor musun, ben bu evde hiç rahat uyumadım. Bir tek sen uyurdun. Ben hep merdiven sesini dinlerdim. Babam gelecek mi diye.'],
      [N, 'Baban. Sen yedi yaşındayken gitti. Ablan on beş. Sen onu pek hatırlamazsın; ablan hatırlar. Ablanın tabloları belki de o merdiven sesinden kalma.'],
      [N, 'Pencereden Hakan’ın arabası görünüyor. Dörtlüler yanıyor. Hakan korna çalmıyor ama direksiyonda parmaklarını vuruyor; buradan bile görünüyor.']],
      ipucu: 'Ablan bir kapıyı aralık bıraktı. Ne kadar yüklenirsen, o kapı ya açılır ya çarpar.',
      choices: [
        { t: '“Abla. Senin borcun ne? Senin. Hakan’ınkini sormuyorum.”', to: 'b8', set: 'abla_sor', guven: { tulay: 1 }, toast: 'Ablan şekeri kaşıkla iki parçaya böldü.' },
        { t: 'Bir şey sorma. Kalk, ablana sarıl', to: 'b8', set: 'abla_saril', guven: { tulay: 1 }, toast: 'Ablan bir saniye kaskatı durdu. Sonra durmadı.' },
        { t: '“Annemle son pazar ne konuştunuz? Kırk dakika.”', to: 'b8', set: 'abla_telefon', toast: 'Ablan kupayı bıraktı. “Şimdi değil.”' }] },

    b8: { set: 'apartman', mood: 'gece', on: ['haldun', 'gulsen?gulsen_misafir'], lines: [
      ['tulay', 'Benim borcum… Benim borcum yok. Benim başka bir hesabım var. Onu da ben kapatırım. Sen sadece… acele etme. Tamam mı? Sen acele etme. Ben ederim.', 'abla_sor'],
      [N, 'Kalkıp sarılıyorsun. Ablan kupayı tutarken kaskatı. Sonra bırakıyor, kollarını kaldırıyor, sarılıyor. Garson masanın yanından iki kez geçip vazgeçiyor.', 'abla_saril'],
      [N, 'Ablan saçını düzeltirken kulağına fısıldıyor: “Hakan bilmesin bunu.” Neyi? Sarılmayı mı? Başka bir şeyi mi? Sormaya fırsat kalmıyor, korna çalıyor.', 'abla_saril'],
      [N, '“Şimdi değil” diyor ablan. Kalkıyor, parayı masaya bırakıyor, fazlasını. Kapıda dönüp ekliyor: “Annem senin için endişeliydi. O kadar. Gerisi şimdi değil.”', 'abla_telefon'],
      [N, 'Hakan arabayı kaldırıma çekmiş, kornaya basıyor. Ablan çantasını omzuna alıyor, ama bir saniye daha oturuyor. Kalkmadan önce masadaki şekeri avucuyla toplayıp kupaya döküyor. Annen gibi.'],
      [N, 'Ablanlar akşam Ankara’ya dönüyor. Hakan vedalaşırken “Altyazı işini bırak, emlak öğren” diyor. Ablan arabanın camından sana el sallıyor; sadece parmaklarıyla.'],
      [N, 'Akşam dokuz. Nilüfer Apartmanı’nda dokuz demek, 4 numaranın kavga saati. Herkes biliyor. Necati Bey dizisini kısar. Hayriye Teyze kapısını aralar.'],
      [N, 'Bu akşam ses yok. Saat dokuzu beş geçiyor. Hiç ses yok. Merdivende iki öğrenci duruyor, birbirlerine bakıyorlar: “Bitti mi?”'],
      [N, 'Gülşen senin salonunda. Fön makinesi kapalı. Telefonuna bakıyor, saat dokuzu gösteriyor. Dudakları kıpırdıyor; kavga ediyor ama sessiz, tek başına.', 'gulsen_misafir'],
      [N, 'Gülşen Hayriye Teyze’de. Aşağıdan teyzenin televizyonu ve arada Gülşen’in sesi geliyor: “Okey, okey! Bot Mehmet sakladı!” Gülşen kavgayı botlara aktarmış.', 'gulsen_hayriye'],
      [N, 'Sabah Haldun’la konuşmuştun. Haldun bu akşam kapısını aralık bırakmış. Senin için mi, Gülşen için mi, bilinmez.', 'haldun_konus'],
      [N, 'Haldun 4 numaranın balkonunda. Saat on buçuk değil ama sigara yakmış. İçeriden kimse “Üşüme” demiyor. Haldun yine de montunu giyiyor.'],
      [N, 'Merdivenden inip girişteki posta kutularına bakıyorsun. 4 numaranın kutusunda iki ayrı etiket var. Biri: Haldun Kaya. Öbürü, yeni yapıştırılmış: Gülşen Yılmaz.'],
      [N, 'Yılmaz. Gülşen’in kızlık soyadı. Yirmi iki yıllık evli bir kadın, posta kutusuna neden kızlık soyadını yazar? Etiketin kenarı kalkmış; en az bir yıllık.']],
      ipucu: 'Kavga saatinde sessizlik. Bu sessizliği bozmak da korumak da senin elinde.',
      choices: [
        { t: 'Gülşen’i ara: “Balkona çık. Haldun montunu giydi.”', to: 'b9', set: 'cift_ara', guven: { komsu: 1 }, toast: 'Bir dakika sonra 4 numaranın balkon kapısı açıldı.' },
        { t: 'İki bardak çay koy; birini Haldun’a, birini Gülşen’e götür', to: 'b9', set: 'cift_cay', guven: { komsu: 1 }, toast: 'Haldun çayı aldı. “Şekersiz” dedi. “O biliyor.”' },
        { t: 'Karışma. Bu sessizlik onların', to: 'b9', set: 'cift_birak', toast: 'Bina bu gece erken uyudu.' }] },

    b9: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Merdivendeki iki öğrenci sonunda dağılıyor. Biri öbürüne “İddiayı kaybettim” diyor. Bu binada 4 numaranın kavgası üzerine iddia oynanıyor. Bu akşam herkes kaybetti.'],
      [N, 'Gülşen telefonu açıyor, “Ne?” diyor, sonra susuyor. Balkona çıkıyor. Aşağıdan iki balkon arası uzaklık: bir kat. Bir kat yukarıdan iki kişi birbirine bakıyor, kimse konuşmuyor.', 'cift_ara'],
      [N, 'Haldun çayı alıyor, “Şekersiz” diyor. “O biliyor.” Sonra Gülşen’in çayını da alıyor, ama içmiyor. İki bardak, bir adamın iki elinde.', 'cift_cay'],
      [N, 'Karışmıyorsun. Gece on bire kadar binada tek bir ses: Hayriye Teyze’nin televizyonundaki yarışma. Biri doğru cevabı bilemiyor. Bütün apartman da bilemiyor.', 'cift_birak'],
      [N, 'Gece on bire on beş var. Merdiven. Baran iniyor, işe gidiyor. Sırtında bez çanta, kulağında kulaklık. Seni görünce kulaklığı çıkarıyor.'],
      ['baran', 'Ofise gittiniz dedi Necati Bey. Plazaya. Cam her yer, değil mi? Cam ve maket.'],
      [N, '“Nereden biliyorsun?” diye sormuyorsun. Ama yüzün soruyor. Baran omuz silkiyor: “Herkes anlatıyor. Haldun Abi VR’de balkondan düşmüş.”'],
      [N, 'Sabah numune dairede Baran’ın kafası kapıdan uzanmıştı, Tuncay Bey’i görünce geri çekilmişti. Şimdi o anı ikiniz de hatırlıyorsunuz.', 'muhtar_gul'],
      [N, 'Telefonunda bir fotoğraf var: baretli bir çocuk. Baran tam karşında. Ekranı açmak bir saniye sürer.', 'foto_cek'],
      [N, 'Kafanda ofisteki fotoğraf. Baretli çocuk, yara bandı, o gözler. Baran şu an tam o gözlerle sana bakıyor.', 'foto_yakin'],
      [N, 'Sekreter Pınar’ın sözleri kafanda: Bahçelievler, 2021. Dün gece de bu kelime sokakta geçmişti. Baran’ın ağzından.', 'sekreter_sor'],
      ['baran', 'Bir şey söyleyeceğim. Ama poğaça gibi değil, biraz bayat. Tuncay Bey’e güvenme. Sözleşmeyi bir avukata okut. Kendi avukatına.'],
      [N, 'Baran bunu söylerken bez çantanın sapını parmağına doluyor. Kiracı birinin ev sahibinden çok müteahhidi tanıması tuhaf. Tanıması değil; bu kadar korkması.'],
      [N, 'Merdiven ışığı otomatik. Otuz saniyede söner. Söndü. İkiniz karanlıkta kalıyorsunuz. Kimse düğmeye uzanmıyor.'],
      [N, 'Aşağıdan 4 numaranın balkon kapısının sesi geliyor. Biri çıkıyor, biri giriyor. Bina gece bile kendi dizisini oynuyor, ama siz bu bölümde figüran değilsiniz.'],
      [N, 'Karanlıkta Baran’ın nefesi. Un kokusu ve gece. Bir basamak yukarıdasın; ilk kez boyunuz eşit.'],
      ['baran', 'Bir de… sabahları poğaça bırakınca, zile basmıyorum ya. Uyandırmamak için. Aslında bazen basmak istiyorum.'],
      [N, 'Işık geri geliyor. Hayriye Teyze kapısını açmış, düğmeye basmış. “Gece gece karanlıkta ne konuşuluyor?” diyor. Sonra kapıyı kapatıyor. Ama aralık.']],
      ipucu: 'Merdiven ışığı otuz saniye yanar. Ne söylersen, bundan sonraki karanlıkları belirler.',
      choices: [
        { t: '“Tuncay Bey’i bu kadar iyi nereden tanıyorsun Baran?”', to: 'b10', set: 'baran_sor', toast: 'Baran kulaklığını taktı. Çıkardı. “Bir gün.”' },
        { t: '“Bas zile. Bir sabah. Uyanırım.”', to: 'b10', set: 'baran_flort', guven: { baran: 1 }, toast: 'Baran iki basamak birden indi. Sonra döndü, güldü.' },
        { t: 'Fotoğraftan söz etme; iyi geceler de', to: 'b10', set: 'baran_sus', guven: { baran: 1 }, toast: 'Baran: “İyi geceler. Ya da günaydın.”' }] },

    b10: { tel: { ad: 'Nilüfer Apt. Kat Malikleri', tur: 'grup' }, set: 'ev', mood: 'gece', son: true, on: [], lines: [
      [N, '“Bir gün” diyor Baran. “Bir gün anlatırım. Bugün değil.” Bugün değil. Bugün ablan da “şimdi değil” dedi. Bu binada herkesin bir “şimdi değil”i var.', 'baran_sor'],
      [N, '“Bas zile” diyorsun. Baran iki basamak iniyor, duruyor, dönüp gülüyor. Gülüşü merdiven boşluğunda yukarı çıkıyor. Hayriye Teyze’nin kapısı biraz daha aralanıyor.', 'baran_flort'],
      [N, 'İyi geceler diyorsun. Baran “İyi geceler. Ya da günaydın” diyor. Fotoğraf telefonunda duruyor. Bir sır, iki kat arasında, ışık sönerken.', 'baran_sus'],
      [N, 'Eve girip ışığı yakıyorsun. Karşı kapı, 6 numara, karanlık. Kapının altından ince bir ışık sızıyor. Numune dairede gece gece kimse olmamalı. Ama ışık var.'],
      [N, 'Gece iki. Çalışıyorsun. Kore dizisi, on birinci bölüm. Biri bir sözleşmeyi yırtıyor. Altyazıya “Bu imza benim değil!” yazıyorsun. Kahve soğuk.'],
      [N, 'Gece 02.14. Telefon titriyor. Grup. Hayriye Teyze’den sesli mesaj. Dört dakika on iki saniye. Bu saatte. Teyze bu saatte uyur.'],
      [N, 'Kulaklığını takıyorsun. İlk on saniye: hışırtı. Kumaş sesi. Telefon bir cebin içinde. Sonra teyzenin uzaktan sesi: “Muhtar, gel, nereye…”'],
      [N, 'Saat ikide merdivende kim olur? Sonra hatırlıyorsun: 6 numaranın anahtarı Tuncay Bey’de. Karşı kapın artık onun gece ofisi.'],
      [N, 'Sonra merdiven sesi. Ayak sesleri. Ve iki erkek sesi, alçak, yakın. Teyzenin telefonu cebinde kayıt yapıyor, teyzenin haberi yok.'],
      [N, 'Birinci ses: Necati Bey. Tanıyorsun, kravatlı bir ses. “Tuncay, dükkân işi… Protokol yazılı olacak demiştin. Yazılı.”'],
      [N, 'İkinci ses: Tuncay Bey. “Abi, sen beş imzayı getir, dükkân senin. Bodrumdaki dükkân. Kimse bilmeyecek.”'],
      [N, 'Necati Bey’in sesi kayıtta bir an titriyor: “Oğlan icrada Tuncay. Benim evime haciz gelir. Dükkân olmazsa…” Cümle bitmiyor. Tuncay Bey “Olacak abi” diyor.'],
      [N, 'Sonra hışırtı. Muhtar miyavlıyor. Teyzenin sesi: “Kim var orada?” Ayak sesleri hızlanıyor. Kayıt dört dakikanın geri kalanında yalnızca kedi ve teyze.'],
      [N, 'Mesajın altında iki mavi tik. Görüldü. Kim gördü? Bilgi ekranına bakıyorsun. Okuyanlar: sen. Ve Necati Bey. 02.14’te. İkiniz.'],
      [N, 'Kaydı bir kez daha dinliyorsun. Bodrumdaki dükkân. Protokol. Beş imza. Kimse bilmeyecek. Her kelime kulaklıkta ayrı ayrı yankılanıyor.'],
      [N, 'Grupta dokuz üye var. Saat iki. Herkes uyuyor. Sabah yedide Necati Bey’in günaydın görseli düşmeden önce, bu kaydı herkes görecek. Teyze silmeyi bilmez.'],
      [N, 'Ama sen bilirsin. Teyzenin telefonu senin elinde değil. Ama teyzenin kapısı bir kat aşağıda ve teyze, sabah altıda, Muhtar’a mama vermek için uyanır.'],
      [N, 'Tavandan ses yok. Baran işte. Aşağıdan ses yok. Teyze uyuyor. Bütün bina uyuyor ve bütün binanın sırrı şu an senin kulaklığında, dört dakika on iki saniye.'],
      [N, 'Necati Bey yazıyor… Necati Bey yazıyor… Necati Bey yazmayı bırakıyor.'],
      [N, 'Ve sana özelden bir mesaj düşüyor. Necati Bey: “Sabah konuşalım. Lütfen. Grupta değil.”']],
      gelecek: 'Sabah olunca o sesli mesajı dokuz kişi daha dinleyecek. Ya da dinlemeyecek. Karar, gece ikiyi on dört geçe, senin başparmağında.' }
  }
};
