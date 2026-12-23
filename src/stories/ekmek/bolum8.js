import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 8: "Pazartesi, Yine"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: mahzen/yangin (fırının bodrumu, sabah dört), kafe/safak (fırın, mahalle), ofis (Uykum Yatak), ofis/gergin (Necdet Bey’in odası),
//   avukat_burosu/gergin (Altın Başak toplantısı), sokak (Beşiktaş), mahzen/gece (fırının bodrumu, akşam), ev/gece (reklam).
// KARAKTERLER: gamze, hamdi, mujgan, necdet, tuna, anne, doruk (telefonla).
// Okunan önceki bayraklar: hamur_*, ucu_*, mujgan_*, reklam_*, sahne_*, gamze_*, sozlesme_*, delil_ham, delil_dm, berk_*.
// Bu bölümün bayrakları:
//   ilk_bedava / ilk_fiyat                 fırının pazartesi sabahı
//   toplanti_git / toplanti_is             saat on dörtteki Altın Başak toplantısı
//   mujgan_yaninda / mujgan_masa           Müjgan Hanım ifşa olunca (9. bölüm)
//   protokol_imza / protokol_dur           Gamze’nin ön protokolü (9, 10. bölüm)
//   uyuyan_paylas / uyuyan_cek / uyuyan_ort   uyuyan usta (karanlık yol: uyuyan_paylas ve sozlesme_imza)
// Okunan yeni bayraklar: ufuk_ders / ufuk_kendi (5).
// Ek sahneler (Aralık 2026): unlu tramvay ve Cemal Abi’nin üflediği kart (h1b), arşivde ‘KDV’ klasörü (h2d), Altın Başak lobisinde tadım (h3c), iskele büfesinde Ufuk (h4b), santral olan ev (h6b).

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'mahzen', mood: 'yangin', bolum: 'Bölüm 8 · Pazartesi, Yine', on: [], lines: [
      [N, 'Pazartesi. Sabah dört. Bir hafta önce bu saatte uyuyordun. Dört saat on iki dakika. Şimdi bir taş fırının önündesin.'],
      [N, 'Anahtar kilitte iki tur dönüyor. Kırk beş yıllık kilit, kırk beş yıllık ses. Işığı yakıyorsun. Tonozlu tavan, kürekler, öksüren makine.', 'hamur_sen'],
      [N, 'Fırını yakıyorsun. Kırk dakika. Taş ısınsın. Hamdi Usta’nın sesi kafanın içinde: “Taş ısınmadan ekmek atarsan ekmek ağlar.” Bekliyorsun. Kırk dakika bir ömür.', 'hamur_sen'],
      [N, 'Hamuru tartıyorsun. Beş yüz gram. Okşuyorsun. Bastırmıyorsun. Birinci somun yamuk. İkincisi daha az yamuk. Yirminci somunda ellerin bir şey öğrenmiş.', 'hamur_sen'],
      [N, 'Kepenk kapalı. Gamze’nin notu kepengin üstünde: “Usta dinleniyor. Ekmek de dinleniyor.” Kepengin önünde çiçekler. Karanfil, papatya, bir saksı fesleğen. Kartlar: “Geçmiş olsun usta.”', 'hamur_kapat'],
      [N, 'Bir kart daha. “Ustaya sevgilerle. Altın Başak Ailesi.” Yanında paketli, dilimlenmiş bir ekmek. Biri ekmeği alıp çöpe atmış, kartı bırakmış.', 'hamur_kapat'],
      [N, 'Yan kapı açılıyor. Gamze. Yorgun ama ayakta. “Babam evde” diyor. “Uyuyor. Uyumadığını biliyorum ama gözleri kapalı. Bu da bir şey.”', 'hamur_kapat'],
      [N, 'Gamze önlüğünü bağlıyor. “Notu yazdık ama ben uyuyamadım” diyor. “Mahalle bekler. Hamuru ben yapacağım, ilk defa tek başıma. Sen fırını yak. Kırk dakika. Taş ağlamasın.”', 'hamur_kapat'],
      [N, 'Merdivenden ayak sesleri. Saat beş. İlk müşteriler kapıda. Sırayla: Şükran Teyze, Şevket Amca, bir de yedi yaşında bir çocuk, annesinin elinde. Tramvaydaki çocuk.']],
      next: 'h0c' },

    h0c: { set: 'mahzen', mood: 'yangin', on: [], lines: [
      [N, 'Sabah beşi on geçe. Telefon çalıyor. Hamdi Usta. Evden. Sesi yastıktan geliyor ama uyanık. Hiç uyumamış.'],
      [N, '“Ekmeği kulağına tut” diyor. Tutuyorsun. Sıcak bir somun, kulağının yanında. “Ne duyuyorsun?” Bir çıtırtı. Kabuk soğurken çatlıyor. Küçük, kuru, sürekli bir ses.'],
      [N, '“Çıtırdıyor mu?” “Çıtırdıyor.” Telefonda bir sessizlik. Sonra bir nefes. “Tamam” diyor Hamdi Usta. “Ekmek konuşuyorsa iyidir. Ağlamıyorsa iyidir. Ben şimdi uyuyabilirim.”'],
      [N, 'Telefon kapanıyor. Kulağında hâlâ çıtırtı. Rafta altmış somun, altmışı da konuşuyor. Merdivenin başından kepengin sesi. Mahalle geldi.']],
      next: 'h0b' },


    h0b: { set: 'kafe', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Kuyruk yok bu sabah. Mahalle var. On iki kişi. Herkesi tanıyorsun artık. Balıkçı, simitçi, kartal heykelinin yanındaki ayakkabı boyacısı.'],
      [N, 'Şükran Teyze bir somun istiyor. Şevket Amca bir sıcak. “Hanım iyileşti” diyor. “Bugün dünkü de yer. Ama bugün sıcak alayım. Ustanın hatırına.”'],
      [N, 'Somunu ona uzatırken kulağına tutuyorsun. Alışkanlık oldu. Şevket Amca bakıyor, o da kulağına tutuyor. Sonra balıkçı. Sonra ayakkabı boyacısı. Sırayla, ciddi ciddi. Bütün mahalle bir somunu dinliyor.'],
      [N, '“Ne diyor?” diyor simitçi. “Çıtır” diyor Şevket Amca. “Usta iyi diyor.” Kimse gülmüyor. Herkes bir somun daha alıyor.'],
      [N, 'Çocuk annesinin elini bırakıp tezgâha geliyor. “Köpek nerede?” diyor. Ucu tezgâhın altından başını çıkarıyor. Çocuk çığlık atıyor.', 'ucu_firin'],
      [N, 'Çocuk annesinin elini bırakıp tezgâha geliyor. “Köpek nerede?” diyor. Kapıdan sarı bir kafa uzanıyor, sabah turundan dönmüş. Çocuk çığlık atıyor.', 'ucu_ozgur'],
      [N, 'Çocuk annesinin elini bırakıp tezgâha geliyor. “Köpek nerede?” diyor. “Evde” diyorsun. “Annemle. Annem ona dilbilgisi öğretiyor.” Çocuk ciddi ciddi başını sallıyor.', 'ucu_sahiplen'],
      [N, 'Çocuğun elinde bir fotoğraf. Tramvayda, sen ve o, iki parmak havada. Çıktı almışlar. “İmzala” diyor.', 'tram_poz'],
      [N, 'Gamze kasaya bakıyor. Sonra kira defterine. Üç kırmızı soru işareti. Sonra sana. Ekmekler rafta, ilk tepsi, buğusu tavana çıkıyor. Ne yapacaksınız?']],
      ipucu: 'Bir hafta sonra ilk pazartesi. Ne sattığınız, bu mahallenin bu fırını nasıl hatırlayacağını belirler.',
      choices: [
        { t: '“Bugün ekmek bedava. Ustaya dua edin, yeter.”', to: 'h1', set: 'ilk_bedava', guven: { hamdi: +1, gamze: -1 } },
        { t: '“Normal fiyat. Usta öyle isterdi. Ama Şevket Amca’ya sıcak.”', to: 'h1', set: 'ilk_fiyat', guven: { gamze: +1 } }] },

    h1: { set: 'kafe', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Kartona yazıyorsun: “Bugün bedava. Usta için dua.” Şükran Teyze ekmeğini alıp kartonun altına yüz lira sıkıştırıyor. “Bedavaya ekmek yenmez” diyor. “Hazmedilmez.” Arkasından herkes bir şey sıkıştırıyor.', 'ilk_bedava'],
      [N, 'Kartonun altında öğlene kadar kiranın üçte biri birikiyor. Gamze sayıyor, iki kere. Bir kere de ağlıyor, kısa.', 'ilk_bedava'],
      [N, 'Gamze parayı alıyor, üstünü veriyor. Şevket Amca’ya sıcak, parasız. Şevket Amca bir şey diyecek oluyor, Gamze başını sallıyor. “Ustanın borcu” diyor. “Kırk yıllık.”', 'ilk_fiyat'],
      ['gamze', 'Bugün saat on dörtte Altın Başak’la toplantı var. Merkezde. Mecidiyeköy. Tuna da orada olacakmış. “İletişim ortağı” olarak.'],
      ['gamze', 'Ön protokol diyorlar. Bağlayıcı değilmiş. Yedi gün. Ama babamın adı bir kâğıda yazılacak. İlk defa başka birinin kâğıdına.', 'gamze_sat'],
      ['gamze', 'Tescil belgemiz var. Adımız bizde. Ama cümle onlarda. Ve onlar bizim adımızla senin cümleni yan yana koymak istiyor.', 'gamze_tescil'],
      ['gamze', 'Bir hafta dedin. Bugün sekizinci gün. Babam her sabah soruyor: “O adam ne dedi?” Ne diyeyim?', 'gamze_dayan'],
      [N, 'Telefonun titriyor. Müjgan Hanım: “Bugün dokuzda masanızda olun. Lütfen.” Lütfen. Müjgan Hanım lütfen demez.'],
      ['gamze', 'Gelir misin? On dörtte. Gelmezsen anlarım. Senin de bir işin var. Bir hayatın var. Ekmek almaya çıkmıştın, fırın satmaya değil.']],
      ipucu: 'Bir toplantı, bir masa, bir lütfen. Nerede olduğun, öğleden sonra kimin yanında duracağını belirler.',
      choices: [
        { t: '“Gelirim. Saat on dört. Müjgan Hanım’a izin alırım.”', to: 'h1b', set: 'toplanti_git', guven: { gamze: +1 } },
        { t: '“İşe gitmem lazım. Toplantıda yaz bana, telefondan buradayım.”', to: 'h1b', set: 'toplanti_is', guven: { mujgan: +1 } }] },

    h1b: { set: 'sokak', on: [], lines: [
      [N, 'Sabah sekiz. Kabataş tramvayı. Saçında un, kolunda un, ceketin yakasında bir parmak izi, un. Bir fırından çıkıp bir ofise gidiyorsun. Arada bir tramvay.'],
      [N, 'Yanındaki takım elbiseli adam burnunu çekiyor. Bir kere. İki kere. Sonra sana dönüyor. “Sıcak ekmek” diyor, gözleri kapalı. “Çocukluğum. Bisküvi fabrikasının yanında otururduk.”'],
      [N, 'Karşıdaki kadın da kokluyor. Arkadaki öğrenci de. Bir durak sonra bütün vagon sana doğru eğilmiş. Kimse seni tanımıyor bu sefer. Herkes kokunu tanıyor.'],
      [N, 'Bir teyze çantasından naylon poşet çıkarıyor. “Kalan var mı?” diyor. Ciddi. Cebinden yarım somun çıkıyor. Sabahtan kalma. Teyze poşeti uzatıyor, sen koyuyorsun. Takas tamam.'],
      [N, 'Merter. Uykum Yatak’ın girişi. Kartını turnikeye basıyorsun. Hiçbir şey. Kartın üstü unlu. Okumuyor.'],
      [N, 'Cemal Abi kulübesinden çıkıyor. Kartını alıyor, iki eliyle tutuyor, bir kere üflüyor. Un havaya kalkıyor. Karta bir daha basıyor. Yeşil.'],
      [N, '“Ben de imza gibi üfledim” diyor. “Televizyonda bir adam öyle yapıyordu. Beyaz ayakkabılı.” Kulübesinin camında senin bir fotoğrafın. Pijamalı. Altında kalemle: “Bizden.”']],
      next: 'h2' },

    h2: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'Dokuz. Merter. Muhasebe katı. Asansörden iniyorsun. Kırk iki kişi aynı anda başını kaldırmıyor. Kırk iki kişi aynı anda Müjgan Hanım’ın kapısına bakıyor.'],
      [N, 'Dün akşam saat on sekizi bir geçe sahte resmi hesap bir gönderi paylaştı. Bir fotoğraf. Müjgan Hanım, kahve kupasıyla. Altında: “Hesap Kitap Mizah’ın gizli yöneticisi: Uykum Yatak muhasebe müdürü.”', 'mujgan_dur'],
      [N, 'Gönderinin altında kırk bin yorum. “Efsane.” “KDV şakasının annesi.” “Ben onunla çalışmak istiyorum.” Bir de: “İşten atılır bu.”', 'mujgan_dur'],
      [N, 'Müjgan Hanım odasında. Kapısı açık, her zamanki gibi. Ama bugün kahve kupası yok. Masanın üstünde bir zarf. İstifa yazıyor mu, okunmuyor.', 'mujgan_dur'],
      [N, 'Dün akşam saat on yedi elli dokuzda Hesap Kitap Mizah iskele videosunu kaldırdı. Bu sabah saat sekizde sayfanın bütün gönderileri silindi. Altı yıl. Bir milyon yüz bin kişi. Profilde tek satır: “Kapanış.”', 'mujgan_kaldir'],
      [N, 'Müjgan Hanım odasında. Kahve kupası masada. Bakiye. Ama kupa boş. Müjgan Hanım kupaya bakıyor, kahve koymuyor.', 'mujgan_kaldir'],
      [N, 'Telefonu çalıyor. Necdet Bey. “Müjgan Hanım, beşinci kata.” Müjgan Hanım kalkıyor. Ceketini düzeltiyor. Asansöre yürüyor. Kırk iki kafa onunla birlikte dönüyor.'],
      [N, 'Asansörün önünde duruyor. Kapı açılıyor. Dönüp sana bakıyor. Bir saniye. Ne yapacaksın?']],
      ipucu: 'On bir yılda üç teşekkür ve bir lütfen. Şimdi ne yaptığın, bu kadının bir gün senin için neyi göze alacağını belirler.',
      choices: [
        { t: 'Kalk. Asansöre yürü. Onunla bin.', to: 'h2b', set: 'mujgan_yaninda', guven: { mujgan: +1 } },
        { t: 'Masanda kal. Bu onun toplantısı.', to: 'h2b', set: 'mujgan_masa' }] },

    h2b: { set: 'ofis', mood: 'gergin', on: ['necdet', 'mujgan'], tepki: [{ satir: 1, secenekler: [{ t: 'Siz de mi?', y: 1, ifade: 'kahkaha', cevap: 'Ben de! Altı yıl!' }, { t: '(Müjgan’a bak)', y: 0 }, { t: 'Ciddi misiniz?', y: -1, cevap: 'Hayatımda hiç bu kadar ciddi olmadım.' }] }], lines: [
      [N, 'Beşinci kat. Necdet Bey yatağın üstünde. Bu sefer oturuyor. Elinde tablet. Tablette Hesap Kitap Mizah’ın eski bir gönderisi. Bir KDV şakası.'],
      ['necdet', 'Müjgan Hanım. Altı yıldır sizi takip ediyorum. Altı yıl! Her gece. Uyuyamadığım gecelerde. Bir milyon yüz bin kişiden biri benim. Kim bilirdi?'],
      [N, 'Müjgan Hanım kapının eşiğinde duruyor. Yanında sen. Necdet Bey sana bakıyor, bir şey demiyor, devam ediyor.', 'mujgan_yaninda'],
      [N, 'On dakika sonra senin de telefonun çalıyor. “Beşinci kata. Siz de.” Geliyorsun. Müjgan Hanım kapının eşiğinde, yalnız durmuş. Kapıyı kapatmamış. Hiçbir kapıyı kapatmaz.', 'mujgan_masa'],
      ['necdet', '“Fatura kesildi, ruhum kesildi.” Bu sizin. “KDV dahil hayatım.” Bu da sizin. Ben bunları toplantılarda söylüyordum, kendi şakam gibi. Özür dilerim.'],
      [N, 'Müjgan Hanım’ın yüzünde bir şey kırılıyor. Önce sertlik, sonra başka bir şey. Ağzının kenarı kıpırdıyor. Bu sefer bastırmıyor. Gülüyor. Sesli.'],
      ['mujgan', 'Siz… Siz benim takipçimsiniz. Bir patron. Ben altı yıl sizin hakkınızda şaka yaptım. “Yatağa uzanan patron” serisi. Kırk iki gönderi.'],
      ['necdet', 'Biliyorum! En sevdiğim seri! Bu yüzden hep uzanıyorum zaten!'],
      [N, 'Necdet Bey yatağa uzanıyor. Müjgan Hanım gülüyor. Sen kapıdasın. Kırk iki gönderilik bir seri bir yatağın üstünde tamamlanıyor.', 'mujgan_yaninda'],
      ['necdet', 'Viral Medya beni de aradı. “Çalışanınızın sayfası şirketinizin itibarını zedeliyor” dedi. Tuna denen bir adam. Ben de dedim ki: “Benim itibarım yatağımdır. Yatağımda kimse bir şey zedeleyemez.” Kapattım.']],
      next: 'h2c' },

    h2c: { set: 'ofis', on: [], lines: [
      [N, 'Öğle. Yemekhane. Nazmiye Abla kepçeyi kaldırıyor. Bugün nohut. Tepsine bir uç koyuyor, yine. Sonra arkandaki tepsiye bakıyor. Müjgan Hanım. Ona da bir uç koyuyor. Müjgan Hanım itiraz etmiyor.'],
      [N, 'Kerim Abi masasında. Yirmi yıllık muhasebeci. Hiç gülmez. Müjgan Hanım masaya oturunca kaşığını bırakıyor. Telefonunu çıkarıyor. Eski bir gönderi gösteriyor. “Fatura kesildi, ruhum kesildi.”'],
      [N, '“Bu benim duvar kâğıdım” diyor Kerim Abi. “Dört yıldır.” Masada kimse bir şey demiyor. Sonra Selçuk gülüyor. Sonra Tülay. Sonra bütün yemekhane, nohut tepsileriyle.'],
      [N, 'Kerim Abi kaşığını alıyor. Nohuduna dönüyor. “Dosyan kalır demiştim” diyor sana, başını kaldırmadan. “Yanılmışım. Bazen gönderin kalıyor.”']],
      next: 'h2d' },

    h2d: { set: 'ofis', on: ['mujgan'], tepki: [{ satir: 2, secenekler: [{ t: 'Kırk iki eskiz mi?', y: 1, ifade: 'kahkaha', cevap: 'Kırk üç. Biri yırtıldı.' }, { t: '(klasörü aç)', y: 0 }, { t: 'Bunlar fazla.', y: -1, cevap: 'Fazla olan, yataktaki toplantılar.' }] }], lines: [
      [N, 'Öğle sonu. Arşiv. Rafların arasında Müjgan Hanım. Bir klasör uzatıyor. Sırtında el yazısıyla: “KDV.” İçinde KDV yok.'],
      [N, 'İçinde çizimler. Kurşun kalem. Bir yatak, üstünde ayakkabılı bir adam. Kırk iki tane. Her birinin altında bir tarih ve bir cümle. “Yatağa Uzanan Patron · Bölüm 1.”'],
      ['mujgan', 'Önce çizerdim. Sonra yazardım. Altı yıl. Kimse bilmedi. Bugün patron yatağında bunları bana okudu. Ezbere. Ben bile ezbere bilmiyorum.'],
      [N, 'Müjgan Hanım çizimlerden birini çıkarıyor. Adam yatakta, ayakkabıları tavana dönük. Altında: “Bugün de uyuyamadım ama toplantıyı uyuttum.” Gülmemek için dudağını ısırıyorsun. Müjgan Hanım ısırmıyor.'],
      [N, 'Sonra cebinden bir form çıkarıyor. İzin formu. Saat on üç otuz, on yedi. İmzalı. “Fırının toplantısı” diyor. “Git. Ben bakiye tutarım.”', 'toplanti_git'],
      [N, 'Sonra cebinden bir form çıkarıyor. İzin formu. İmzalı, saat boş. “Telefondan yetmezse” diyor. “Kalkıp gidersin. Kimse sormaz. Ben sormam.”', 'toplanti_is'],
      [N, 'Klasörü rafa geri koyuyor. Yine “KDV” yazan sırtı dışarıda. Kapıya yürüyor, kapıyı açık bırakıyor. Her zamanki gibi.']],
      next: 'h3' },


    h3: { set: 'sokak', on: [], lines: [
      [N, 'Öğleden sonra iki. Mecidiyeköy. Bir plaza. Girişte dev bir afiş: “Altın Başak · Yüz kırk şube · Her sabah taptaze.” Afişteki ekmek plastik gibi parlıyor.'],
      [N, 'Gamze kapıda. Elinde bir dosya. Babasının en iyi gömleğini giymiş, kollarını üç kere kıvırmış. Seni görünce dosyayı göğsüne bastırıyor.', 'toplanti_git'],
      [N, 'Merter. Masandasın. Ekranda bir fatura. Telefon klavyenin yanında, ekranı yukarı. Gamze’den mesaj: “Giriyorum. Yanımda kimse yok. Babamın gömleği var.”', 'toplanti_is']],
      route: [['toplanti_git', 'h3c'], ['', 'h3b']] },

    h3c: { set: 'avukat_burosu', on: ['gamze'], lines: [
      [N, 'Altın Başak’ın lobisi. Mermer, cam, plastik bir buğday demeti. Resepsiyonda bir tadım masası. Tabaklarda kare kare kesilmiş, parlak bir ekmek.'],
      [N, 'Resepsiyondaki kız sana bir tabak uzatıyor. Seni tanımıyor. “Ucunu Da Yedim Ekmeği’mizden tadar mısınız?” Gamze yanında kıpkırmızı oluyor.'],
      [N, 'Gamze bir kare alıyor. Kokluyor. Ezip parmaklarının arasında ufalıyor. Bir de dilinin ucuna koyuyor. Bir usta kızı gibi. Bir dedektif gibi.'],
      ['gamze', 'Şeker var. Ekmekte şeker ne arar? Maya üç kat. Bir gecede değil, bir saatte kabarmış. Bu ekmek değil. Bu kek kılığına girmiş bir yalan.'],
      [N, 'Resepsiyondaki kız tabağı geri çekiyor. Yavaşça. “Çok beğenilen bir ürün” diyor, ezberden. Gamze bir kareyi peçeteye sarıp çantasına atıyor. “Babama” diyor. “Gülsün diye.”'],
      [N, 'Asansörün kapısı açılıyor. İçeriden gri bir koku geliyor. Klima ve toplantı. Gamze dosyasını göğsüne bastırıyor. Giriyorsunuz.']],
      next: 'h3a' },

    h3a: { set: 'avukat_burosu', mood: 'gergin', on: ['gamze', 'tuna'], lines: [
      [N, 'Toplantı odası. Uzun bir masa. Masanın bir ucunda Altın Başak’ın genel müdürü, gri takım, gri kravat, gri yüz. Önünde paketli bir ekmek. Süs olarak.'],
      [N, 'Masanın öbür ucunda Tuna. Beyaz ayakkabılar masanın altında, bacak bacak üstüne. Seni görünce gülümsüyor. “Sürpriz konuk!” diyor. “Cümlenin sahibi. Yani eskiden.”'],
      [N, 'Genel müdür bir dosya uzatıyor. “Ön protokol. Yedi gün. Hamdi Fırını adı, tarifi, ustanın danışmanlığı. Altı milyon. Ucunu Da Yedim Ekmeği lansmanı cumartesi, Beşiktaş Meydanı’nda.”'],
      ['tuna', 'Hamdi Usta sahneye çıkar, ekmeği keser. Sen ucunu yersin. Köpek de olsaydı ama… Köpek konusu kapandı. İrem istifa etti bu sabah. Gençler sadık değil.'],
      ['gamze', 'Tescil belgemiz var. “Hamdi Fırını” bizim. Bu protokolü imzalarsak adımızı size kiralıyoruz. Satmıyoruz. Kiralıyoruz. Doğru mu okudum?', 'gamze_tescil'],
      [N, 'Genel müdür bir an duruyor. Tuna’ya bakıyor. Tuna omuz silkiyor. “Kiralık da olur” diyor. “Cümle bizde. Cümle olunca ad kimin olursa olsun.”', 'gamze_tescil'],
      [N, 'Gamze kalemi alıyor. Kalem titriyor. Sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Bir ön protokol, yedi gün, bir kalem. Ne yaptığın, cumartesi o sahnede kimin ekmeği keseceğini belirler.',
      choices: [
        { t: '“İmzala. Yedi gün. Bağlamaz. Babanın eli için.”', to: 'h4', set: 'protokol_imza', guven: { hamdi: -1 } },
        { t: 'Kalemi Gamze’nin elinden nazikçe al. “Cumartesiye kadar bekleyelim.”', to: 'h4', set: 'protokol_dur', guven: { gamze: +1 } }] },

    h3b: { set: 'ofis', on: [], lines: [
      [N, 'Gamze’den mesajlar düşüyor, birer birer. “Genel müdür gri. Her şeyi gri.” “Tuna burada. Beyaz ayakkabılar masanın altında.” “Cumartesi Beşiktaş Meydanı’nda lansman. Babam sahnede ekmek kesecekmiş.”'],
      [N, '“Altı milyon. Yedi gün ön protokol. Bağlamazmış.” “Tuna senin için ‘cümlenin eski sahibi’ dedi. Herkes güldü. Ben gülmedim.”'],
      [N, 'Müjgan Hanım masanın yanından geçiyor. Telefonuna bakıyor. Bir şey demiyor. Bir dosya bırakıyor masana, kapalı. Bir saat izin formu. İmzalı. Saat boş.'],
      [N, 'Gamze’den son mesaj: “Kalem elimde. İmzalayayım mı? Tek kelime yaz.”']],
      ipucu: 'Bir ön protokol, yedi gün, bir kelime. Ne yazdığın, cumartesi o sahnede kimin ekmeği keseceğini belirler.',
      choices: [
        { t: '“İmzala.” Gönder.', to: 'h4', set: 'protokol_imza', guven: { hamdi: -1 } },
        { t: '“Bekle.” Gönder. Sonra: “Cumartesiye kadar.”', to: 'h4', set: 'protokol_dur', guven: { gamze: +1 } }] },

    h4: { set: 'sokak', on: [], lines: [
      [N, 'Gamze imzalıyor. Bir imza, bir tarih, “ön protokol.” Kâğıt masada kayıyor, Tuna’nın önüne. Tuna kâğıdı üflüyor. Her imzayı üfler.', 'protokol_imza'],
      [N, 'Gamze kalemi bırakıyor. Genel müdürün kaşları kalkıyor. Tuna gülümsüyor. “Cumartesiye kadar” diyor. “Cumartesi zaten imzalanacak. Sahnede. Kameraların önünde. Kimse kameraların önünde hayır demez.”', 'protokol_dur'],
      [N, 'Akşam altı. Beşiktaş. İşten çıkıp çarşıya geliyorsun. Bir dükkânın vitrininde yeni bir afiş: “Cumartesi · Ucunu Da Yedim Festivali · Beşiktaş Meydanı · Ücretsiz Ekmek.”'],
      [N, 'Afişte bir yüz. Senin yüzün. Pijama, ördekler. Ama sen o fotoğrafı hiç çektirmedin. Yüzün başka birinin vücuduna yapıştırılmış. Ufuk’un vücuduna.']],
      next: 'h4b' },

    h4b: { set: 'iskele', on: [], lines: [
      [N, 'İskelenin büfesi. Tost makinesinin başında biri. Ördekli pijama, üstünde bir mont. Ufuk. Afişteki vücut, şimdi kaşarlı tost bekliyor.'],
      [N, 'Seni görünce tostu unutuyor. “Hocam!” diyor. “Afişi gördünüz mü? Yüz sizin, vücut benim. Ortaklık gibi. Annem vücudumu tanıdı. Çok gururlu.”'],
      [N, 'Ufuk büfecinin ekmeğinden bir parça koparıyor. Sıcak. Gözlerini kapatıyor. Aç olduğunu düşünüyor. “Ucunu da yedim.” Bu sefer içinde bir şey var. Az. Ama var. Büfeci dönüp bakıyor.', 'ufuk_ders'],
      [N, 'Ufuk montunun cebinden katlanmış bir kâğıt çıkarıyor. “Kendi cümlemi yazdım” diyor. “Siz söylemiştiniz.” Kâğıtta tek satır: “Hep ölüydüm, bugün tost yiyorum.” Büfeci kahkaha atıyor. Ufuk kızarıyor. Mutlu.', 'ufuk_kendi'],
      [N, 'Tuna her prova için uç başına para veriyormuş. Elli lira bir uç. “Dün otuz iki uç yedim” diyor Ufuk. “Bin altı yüz lira. Ama midem fırın oldu. Gece kabarıyorum.”'],
      [N, 'Tostu geliyor. Ucunu koparıp sana uzatıyor. “Bu bedava” diyor. “Bunun için kimse para vermiyor. O yüzden sizin.”'],
      [N, 'Fırının sokağına dönüyorsun. Kepenk yarıya inik. Saat altıda fırın kapanmaz. İçeride ışık yok. Ama aşağıdan, bodrumdan bir ses geliyor. Bir horlama.']],
      next: 'h5' },

    h5: { set: 'mahzen', mood: 'gece', on: ['hamdi'], lines: [
      [N, 'Bodrum. Fırın sönmüş, taşlar hâlâ ılık. Un çuvallarının üstünde biri yatıyor. Önlüklü. Beyaz bıyıklı. Bir elinde bir kürek, öbür eli göğsünde.'],
      [N, 'Hamdi Usta. Evden kaçmış. Doktor iki hafta demişti. Bir günde gelmiş. Hamur makinesinin başında bir somun, yarım yoğrulmuş. Sonra uyumuş.'],
      [N, 'Ucu yanında. Başı ustanın ayaklarında. Seni görünce kuyruğunu bir kere vuruyor, sessizce. Uyandırma der gibi.', 'ucu_firin'],
      [N, 'Yüzü bir çocuk gibi. Kırk beş yıllık bir yüz, bir çocuk gibi. Unlu bıyık her nefeste bir kere kalkıyor.'],
      [N, 'Telefonun titriyor. Tuna. Fırının penceresinin önünden geçerken görmüş olmalı. Ya da biri görmüş. Biri her zaman görüyor.'],
      [N, 'Tuna’dan mesaj: “Ustayı çek. Şimdi. Un çuvallarının üstünde. ‘Ucunu da yedim’in ustası tükendi.’ Bir gecede on milyon. Altın Başak teklifi on milyona çıkar. Herkes kazanır. Usta da.”'],
      [N, 'Bir mesaj daha: “Sözleşmen bunu gerektiriyor. Madde on dört. İçerik üretimi.”', 'sozlesme_imza'],
      [N, 'Telefon elinde. Kamera açık. Ekranda Hamdi Usta. Kadraj mükemmel. Işık mükemmel. Ne yapacaksın?']],
      ipucu: 'Uyuyan bir usta, açık bir kamera, on milyon. Ne yaptığın, bu hikâyenin sonunda kim olduğunu belirler. Bunu kimse görmesin diyen sen miydin?',
      choices: [
        { t: 'Çek. Paylaş. “Ucunu da yedim’in ustası tükendi.”', to: 'h5b', set: 'uyuyan_paylas', guven: { hamdi: -2, gamze: -2 } },
        { t: 'Çek ama paylaşma. Bir gün ona gösterirsin.', to: 'h5b', set: 'uyuyan_cek' },
        { t: 'Telefonu cebine koy. Önlüğünü üstüne ört.', to: 'h5b', set: 'uyuyan_ort', guven: { hamdi: +1 } }] },

    h5b: { set: 'mahzen', mood: 'gece', on: ['hamdi'], lines: [
      [N, 'Çekiyorsun. On beş saniye. Unlu bıyık, kürek, yarım somun. Yazıyorsun: “Ucunu da yedim’in ustası tükendi.” Gönder. Bir dakikada yüz bin.', 'uyuyan_paylas'],
      [N, 'Hamdi Usta kıpırdıyor. Uyanmıyor. Telefonunda kalpler akıyor. Biri yazmış: “Ağladım.” Biri: “Bu adamı kim çekti?” Sen çektin.', 'uyuyan_paylas'],
      [N, 'Çekiyorsun. On beş saniye. Kaydediyorsun. Bir klasöre. Klasörün adını koymuyorsun. Telefonu cebine koyuyorsun. Cebin ağırlaşıyor.', 'uyuyan_cek'],
      [N, 'Önlüğü askıdan alıp üstüne örtüyorsun. Hamdi Usta mırıldanıyor. “Saniye” diyor. “Hamur oturdu.” Uyumaya devam ediyor.', 'uyuyan_ort'],
      [N, 'Tuna’ya cevap yazmıyorsun. Telefonu kapatıyorsun. Bodrumda sadece taşların çıtırtısı ve bir ustanın nefesi.', 'uyuyan_ort'],
      [N, 'Gamze’yi arıyorsun. “Baban fırında” diyorsun. Gamze bir şey demiyor. Beş dakika sonra merdivende. Babasına bakıyor. Uzun. Sonra yanına çömeliyor, bıyığındaki unu siliyor.']],
      next: 'h6' },

    h6: { set: 'ev', mood: 'gece', on: ['anne'], tepki: [{ satir: 1, secenekler: [{ t: 'Başlıyor anne!', y: 1, ifade: 'kahkaha', cevap: 'Sus! Sus, dinleyelim!' }, { t: '(kumandayı al)', y: 0 }, { t: 'İzlemesem?', y: -1, cevap: 'İzleyeceksin. Ders bu.' }] }], lines: [
      [N, 'Akşam yedi elli dört. Ev. Annen televizyonun karşısında, gözlüğü burnunda, telefonu tripodda. Canlı yayın açmış. Kırk bin kişi seninle birlikte televizyon izliyor.'],
      ['anne', 'Bir dakika kaldı! Bütün sınıf burada. Öğrencilerim, eski müdürüm, Şükran, Şükran’ın kızı. Bir de bilmediğim otuz dokuz bin kişi.'],
      [N, 'Yedi elli beş. Reklam. Sarıyer. Gün doğumu. Kumun üstünde bir yatak. Martılar.'],
      [N, 'Sen uyanıyorsun ekranda. İki el yanakta. “Ucunu da yedim. Ama uykumu yemem. Uykum Yatak.” Bir saniye. Sonra yatak devriliyor, Paşa havada, yastıklar havada.', 'sahne_necdet'],
      [N, 'Annenin telefonundaki yorumlar: “İki el yanak ne ya.” “Cringe.” “Ama köpek efsane.” Sonra bir etiket yükseliyor: “Uykumu Da Yedim.” Yine ters döndü. Yine sana geldi.', 'sahne_necdet'],
      [N, 'Sen uyanıyorsun ekranda. Kameraya bakıyorsun. “Ekmek almaya çıktım. Yatağa döndüm.” Bir saniye. Sonra yatak devriliyor, Paşa havada, yastıklar havada.', 'sahne_kendi'],
      [N, 'Annenin telefonundaki yorumlar: “Bu cümle de efsane.” “Pazartesi sendromunun ilacı.” “Ben de yatağa dönüyorum.” Annen ekrana dokunuyor. “Bunu da tescil ettir” diyor. “Bugün. Yarın değil.”', 'sahne_kendi'],
      [N, 'Ekranda Ufuk uyanıyor. İki el yanakta. “Ucunu da yedim.” Doğru söylüyor bu sefer. Ama sen değil. Bir saniye. Sonra yatak devriliyor, Paşa havada.', 'reklam_hayir'],
      [N, 'Annenin telefonundaki yorumlar: “Bu o değil!” “Dublör mü?” “Asıl kişi yüzünü satmamış, saygı.” Uykum Yatak’ın sayfasına on bin yorum. Necdet Bey’in yatağı sallanıyordur şimdi.', 'reklam_hayir'],
      [N, 'Reklam bitiyor. Ana haber başlıyor. İlk haber bir trafik kazası. Annen yayını kapatıyor. Bir süre siyah ekrana bakıyor.']],
      next: 'h6b' },

    h6b: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Sonra telefonlar. Hepsi aynı anda. Seninki, anneninki, bir de evin sabit telefonu. Sabit telefon en son dokuz yılda bir çalmıştı. Yanlış numaraydı.'],
      [N, 'Necdet Bey. Sesi yataktan değil, yatağın üstünde zıplayan birinden geliyor. “Bir saatte yüz on dört yatak! Yüz on dört! Bir de bir iade. Biri yatağı evde devirmiş, köpeği üstüne atlamış, Paşa gibi olsun diye. Yatak kırılmış. İade ettim! Sevinçten!”'],
      [N, 'Annenin telefonunda Şükran Teyze. “Ben izledim” diyor. “Köpek uçtu. Benim Ucu öyle uçmaz. Benim Ucu ağırbaşlı.”'],
      [N, 'Sabit telefonda bir ses. Kimse tanımıyor. “Uykum Yatak mı?” Annen “Hayır” diyor. Ses: “Olsun. Tebrikler.” Kapanıyor.'],
      ['anne', 'Bu ev bir haftada bir santral oldu. Ben emekli oldum sanıyordum. Meğer yeni bir okula atanmışım.']],
      next: 'h7' },

    h7: { set: 'ev', mood: 'gece', on: ['anne'], son: true, lines: [
      [N, 'Gece on bir. Telefonun titriyor. Bir mesaj. İrem. Viral Medya’nın eski stajyeri. Barınaktaki somonlu kız.'],
      [N, 'İrem’den mesaj: “Bugün istifa ettim. Cumartesi festivalinin akışı bende. Bilmeniz gereken üç şey var.”'],
      [N, '“Bir: sahnede ‘tescil töreni’ yapılacak. Tuna bir belge kaldıracak, ‘Ucunu da yedim artık resmi’ diyecek. Belge sahte değil ama başvuru, tescil değil. Kimse farkı bilmez.”'],
      [N, '“İki: Altın Başak’ın ekmeği Hamdi Usta’nın tarifi değil. Fabrika hamuru. Ambalajda ustanın yüzü olacak.”'],
      [N, '“Üç: sahnede sana bir mikrofon verilecek. Ne dersen de, yayın gecikmeli. Yedi saniye. Tuna’nın elinde bir düğme var.”'],
      [N, 'Annen arkanda. Mesajı okumuş. Gözlüğünü çıkarıyor. “Yedi saniye” diyor. “Bir cümle yedi saniyede söylenir. Ama bir sınıf yedi saniyede susturulmaz.”'],
      [N, 'Cumartesiye beş gün var.']],
      gelecek: 'Beşiktaş Meydanı’nda dev bir sahne, kartal heykelinin önünde bir ekmek, bir düğmede yedi saniye; bir de kalabalığın içinde bir milyon yüz bin kişiye yazan biri.' }
  }
};
