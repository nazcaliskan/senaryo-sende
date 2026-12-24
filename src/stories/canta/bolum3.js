import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 3: "Teslimat Noktası"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: ev/safak (dairen), ev (Sabahat Teyze'nin salonu), ofis (Kargoyol), sokak (Kadıköy rıhtımı), iskele (saat kulesi),
//   vapur (Kadıköy-Karaköy, salon), vapur_guverte (kıç güverte), iskele/gece (Karaköy), sokak/gece, apartman/gece.
// KARAKTERLER: kuzey, sabahat, fusun, duru, serkan, rustem, tayfun.
// Okunan önceki bayraklar: yem_sen / yem_kuzey / yem_yok, fusun_tatli / fusun_kacamak, savci_not, teyze_teselli, kapi_duru, cagri_uzun.
// Bu bölümün bayrakları:
//   izin_dogru / izin_yalan / izin_duru         Serkan Bey'den izin (7. bölümde geri döner)
//   teslim_kod / teslim_yas / teslim_numara     iskelede kurye (numara: Tayfun 7. bölümde arar)
//   izle_kos / izle_rustem / izle_kart          (yem_yok) arabadan izlerken
//   kart_al / kart_kos / kart_kuzey             Karaköy'de düşen kart (al: delil kart; izle_kart da delil kart verir)
//   gece_saril / gece_soz / gece_saka           Karaköy'de Kuzey'le

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Sabahat Teyze Savcı Bey’in metnini anlattı, sen yazdın.', 'savci_not'],
    ['Başkomiser Rüstem seni yem yaptı: teslimatı sen yapacaksın.', 'yem_sen'],
    ['Başkomiser Rüstem teslimatı Kuzey’e verdi. Sen telefondasın.', 'yem_kuzey'],
    ['Vapurda Kuzey’in yanına oturdun. Kız Kulesi’ne baktınız.', 'vapur_sus'],
    ['Savcı Bey aradı: teslimat yarın, Kadıköy saat kulesi.']],
  gorevler: [
    { id: 'c3_teslim', ad: 'Teslimat noktası', alt: 'Bir pazar çantası, bir saat kulesi, bir kurye. Savcı Bey’e giden ipi bu akşam tut.',
      adimlar: [{ id: 'izin', ad: 'Serkan Bey’den izin al' }, { id: 'meydan', ad: 'Teslimattan önce meydanı ezberle' }, { id: 'kart', ad: 'Kuryenin düşürdüğünü yakala' }], gerek: 2,
      odul: { guven: { kuzey: +1 }, not: 'Kuzey sana daha yakın · sezon ipucu: kurye bir uygulamaya borçlu; uygulamanın adresi bir plazada.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g3soguk, saat kulesi), Füsun Hanım'la kapıda uzun konuşma (g3fusun),
    // Başkomiser'le yazışma (g3rustem), meydanı ezberle (g3ara, iskele plakası), Karaköy gecesinde süreli karar (c7b).
    g3soguk: { set: 'iskele', soguk: true, lines: [
      [N, 'Kadıköy. Taştan bir saat kulesi. Saati hep beş dakika geri. Kimse düzeltmiyor, herkes beş dakika ekliyor.'],
      [N, 'Altında bir pazar çantası el değiştiriyor. Maydanozlar çantadan taşıyor. Maydanozların altında altın var.'],
      [N, 'Çantayı alan çocuk on dokuz yaşında. Arkasını dönüp yürüyor. Kural bu.'],
      [N, 'Bu saat kulesine varmak için önce bir takım liderinden yalan söylemeden izin alman gerekecek.']],
      next: 'c0' },

    g3fusun: { set: 'ev', mood: 'safak', on: ['fusun', 'sabahat'], tepki: [
      { satir: 3, secenekler: [{ t: 'Çok güzel kokuyor.', y: 1, ifade: 'gulumse', cevap: 'Menekşe değil, gül suyu. Hep karıştırırlar.' }, { t: '(teşekkür et)', y: 0 }, { t: 'Diyetteyim.', y: -1, cevap: 'Benim tatlımla diyet bozulmaz.' }] },
      { satir: 9, secenekler: [{ t: 'Bize söyleyebilirsiniz.', y: 1, ifade: 'endiseli', cevap: 'Söyleyecek bir şey yok. Yok.' }, { t: '(sus)', y: 0 }, { t: 'Siz de mi?', y: -1, ifade: 'saskin', cevap: 'Ne ben de mi? Hiç.' }] }], lines: [
      [N, 'Füsun Hanım tabağı uzatıyor. Revani. Şerbeti tabağın kenarına kadar gelmiş. Ruju kırmızı, topuzu sıkı, gözleri kapının ardında.'],
      ['fusun', 'Sabahat’ın başına gelenleri duydum. Merdivende her şey duyulur. Mermer sesi taşır.'],
      [N, '“Kimden duydunuz?” diyorsun. Füsun Hanım duymazdan geliyor.'],
      ['fusun', 'Revaniyi gül suyuyla yaptım. Sabahat sever. Kırk yıl önce bana bir elbise dikti, bel seksen iki. Hâlâ giyerim.'],
      [N, 'Sabahat Teyze arkadan sesleniyor: “Seksen altı.” Füsun Hanım gözlerini kapatıp açıyor. Duymadı.'],
      ['fusun', 'Bu kargocular. Hâlâ kapıya geliyorlar mı? Yani gerçekten kargocu olanlar? Nasıl anlıyorsunuz?'],
      [N, '“Ben bir kargo şirketinde çalışıyorum” diyorsun. “Gerçek kargocu para istemez.”'],
      ['fusun', 'İstemez, değil mi? Tabii istemez. Ben de öyle düşünmüştüm. Yani öyle düşünüyorum.'],
      [N, 'Füsun Hanım’ın eli tabağın kenarında. Şerbet parmağına bulaşıyor. Fark etmiyor. Bir şey hatırlıyor gibi.'],
      ['fusun', 'Neyse. Benim başıma öyle bir şey gelmez. Ben her şeyi bilirim. İkinci kattan her şey görünür.'],
      [N, 'Merdivenden iniyor. Bir basamakta duruyor, dönüyor. Bir şey söyleyecek. Söylemiyor.'],
      ['fusun', 'Tabağı sonra getirirsiniz. Acele etmeyin. Kapıyı da kimseye açmayın. Kargocu bile olsa.']],
      next: 'c2' },

    g3rustem: { set: 'vapur_guverte', lines: [
      [N, 'Vapurun güvertesinde telefonun titriyor. Başkomiser Rüstem. Mesajları dürüm gibi: kısa, acılı, sıcak.']],
      ipucu: 'Başkomiser yalnızca iki şey istiyor: soğukkanlılık ve kurala uymak. Kahramanlık değil.',
      oyun: { tur: 'sohbet', kim: 'rustem', soru: 'Başkomiser Rüstem teslimat talimatı veriyor.', akis: [
        ['rustem', 'Kulaklık tak. Konuşma. Ben konuşurum.'],
        ['rustem', 'Kurye gelince çantayı ver, arkanı dön, yürü. Kahramanlık yok.'],
        { secenek: [
          { t: 'Anlaşıldı Başkomiserim.', y: 1, cevap: [['rustem', 'Aferin. Bir de nefes al. Yürürken say: bir, iki, üç.']] },
          { t: 'Ya kurye kaçarsa?', y: 0, cevap: [['rustem', 'Kaçmaz. Vapura biner. Vapurda kaçacak yer yok. Deniz var.']] },
          { t: 'Ben peşinden giderim.', y: -1, cevap: [['rustem', 'Gitmezsin.'], ['rustem', 'Gidersen dürümü sen ısmarlarsın. Kırk bir kişilik.']] }] },
        ['rustem', 'Bir şey daha. Kurye çocuk olabilir. Sakın acıma. Sonra acırsın, sonra.'],
        { secenek: [
          { t: 'Çocuksa ne olacak ona?', y: 1, cevap: [['rustem', 'İfade verecek. İp onun elinde değil. Biz ipin ucunu istiyoruz.']] },
          { t: 'Tamam.', y: 0, cevap: [['rustem', 'Tamam.']] },
          { t: 'Acımam.', y: -1, cevap: [['rustem', 'Acırsın. Herkes acır. Ama sonra.']] }] }],
        sonucMetni: { iyi: 'Başkomiser bir başparmak gönderiyor. Yanında bir dürüm emojisi. Bu bir onaydır.', orta: 'Başkomiser “görüldü” bıraktı. Telsizde başka biriyle konuşuyor.', kotu: 'Başkomiser bir şey yazmıyor. Arıyor. Kapatıyor. Sonra “Kural” yazıyor. Tek kelime.' } },
      choices: [
        { t: 'Başkomiser’in talimatını aldın.', to: 'c3' }] },

    g3ara: { set: 'iskele', on: ['kuzey?yem_kuzey'], lines: [
      [N, 'Teslimata on dakika. Kulaklığında Rüstem’in sesi: “Etrafı ezberle. Kim nerede, kim bizden, kim değil. Bakma, gör.”']],
      ipucu: 'Rüstem’in adamları dikkat çekmez. Ama sivil bir polis ya ters gazete okur ya hiç yemediği simidi tutar.',
      oyun: { tur: 'ara', soru: 'Teslimattan önce meydanı ezberle. Rüstem’in adamlarını bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'gise', ad: 'İskele gişesi', t: 'Gişede bir adam gazete okuyor. Gazete ters. Kulağında ince, şeffaf bir kablo. Rüstem’in adamı.' },
          { yer: 'can', ad: 'Can simidi', t: 'Can simidinin arkasında balık tutan biri. Oltasının ucunda yem yok. Telsizine bir şey fısıldıyor.' },
          { yer: 'fener', ad: 'Fener direği', t: 'Direğin tepesinde küçük, siyah bir kamera. Yeni takılmış. Vidaları parlıyor.' },
          { yer: 'mavi_kova', ad: 'Mavi kova', bos: true, t: 'Kovada iki balık ve bir martının gözü. Balıkçı gerçek. Martı da.' },
          { yer: 'paspas', ad: 'İskele tahtaları', bos: true, t: 'Tahtalarda bir simit kırıntısı yolu. Takip ediyorsun. Bir güvercine çıkıyor. Güvercin sivil değil.' }],
        sonucMetni: { tamam: 'Bir ters gazete, yemsiz bir olta, yeni bir kamera. Yalnız değilsin. Bu meydanda üç kişi seni izliyor. Biri de Savcı Bey için.', eksik: 'Saat kulesi çalıyor. Beş dakika geri, ama çalıyor. Vakit doldu.' } },
      choices: [
        { t: 'Teslimattan önce meydanı ezberledin.', to: 'c3b', sonuc: 'tamam', adim: 'c3_teslim.meydan' },
        { t: 'Meydana dalgın baktın.', to: 'c3b' }] },

    c0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 3 · Teslimat Noktası', on: [], lines: [
      [N, 'Sabah altı. Mutfak. Bir çay, bir de telefonunda bir kayıt. Dün gece Savcı Bey’in hattından aldığın on dört saniyelik müzik.'],
      [N, 'Piyano. Keman. Dört nota. On dördüncü saniyede bir cızırtı. Bir hıçkırık gibi.'],
      [N, 'Bir kere dinliyorsun. On kere. Kırk kere. Kombi tıkırdıyor. Komşunun köpeği havlıyor. Dört nota.'],
      [N, 'Telefonun titriyor. Kuzey’den bir mesaj: “Babaannem keseyi dikecekmiş. Cihazı astarın içine. ‘Polis dikerse kurye anlar’ diyor. Yedide gel. Börek var.”'],
      [N, 'Bir mesaj daha, Duru’dan: “Uyumadım. Bütün gece bekleme müziği dinledim. Hayatımın en kötü gecesi. Bir de, sanırım bir şey buldum. Sekizde ofiste.”'],
      [N, 'Ve bir mesaj daha. Tuşlu telefondan. Savcı Bey’den bir mesaj: “Sabahat Hanım, bugün on yedi. Unutmadınız değil mi? Biz unutmadık.”'],
      [N, 'Pencereden bakıyorsun. Sokak boş. Bir simitçi. Bir çöp kamyonu. Beyaz araba yok. Beyaz araba olmaması da bir şey söylüyor.']],
      next: 'c1' },

    c1: { set: 'ev', mood: 'safak', on: ['sabahat', 'kuzey'], lines: [
      [N, 'Huzur Apartmanı. Üçüncü kat. Sabahat Teyze dikiş makinesinin örtüsünü kaldırmış. Beş yıl sonra ilk defa. Makine toz içinde. Sabahat Teyze bir bezle siliyor, sevgiyle.'],
      [N, 'Masada bordo kese. Yanında Rüstem’in verdiği küçük siyah cihaz. Bir düğme kadar.', '!yem_yok'],
      [N, 'Masada bordo bir kese. Boş. Altınlar dünden beri emniyette, emanette. Rüstem bir sahtesini istedi, kurye için. Yaldızlı çeyrekler, pirinç bilezikler. Sabahat Teyze sahtesini de gerçeği kadar özenle dikiyor.', 'yem_yok'],
      ['sabahat', 'Astarın içine koyacağım. Ön yüzden iki santim içeri. Teyel değil, gizli dikiş. Gelinliklerin içine böyle küçük mavi bir boncuk dikerdim. Uğur için. Gelin bilmezdi. Kimse bilmezdi.'],
      [N, 'İğne. İplik. Sabahat Teyze ipliği ağzında ıslatıyor, gözlüğünü burnunun ucuna indiriyor. İlk denemede iğneye geçiriyor. Kuzey ıslık çalıyor, alçak sesle.'],
      [N, 'Makine çalışıyor. Tıkır tıkır. Beş yıllık bir sessizliğin ardından. Sabahat Teyze’nin ayağı pedalda. Dudakları kıpırdıyor. Bir şarkı mırıldanıyor. Bilmediğin bir şarkı.'],
      [N, 'Kese bitiyor. Sabahat Teyze keseyi sana uzatıyor. Astarı yokluyorsun. Cihazı bulamıyorsun. Bir daha yokluyorsun. Yok. Sabahat Teyze gülümsüyor. “Gelin de bulamazdı” diyor.'],
      [N, 'Kapı çalıyor. Üç kısa, bir uzun değil. Bir uzun, bir kısa, bir uzun. Kuzey yüzünü buruşturuyor. “Füsun Hanım” diyor. “Şifremizi bilmiyor ama kendi şifresi var.”']],
      next: 'c1b' },

    c1b: { set: 'ev', mood: 'safak', on: ['fusun', 'sabahat'], lines: [
      [N, 'Füsun Hanım kapıda. Ruj kırmızı, topuz sıkı, elinde bir tabak. Tabakta altı tane kurabiye, üstünde bir peçete. “Tadına bakın” diyor. “Cumartesi için deniyorum.”'],
      ['fusun', 'Sedefler nerede? Dün Eminönü’ne gittiniz. Yedi tane, küçük. Unuttunuz mu? Unuttunuz. Belli.', 'fusun_tatli'],
      [N, 'Kuzey sana bakıyor. Sen tavana bakıyorsun. Sabahat Teyze dikiş kutusunu açıyor, içinden yedi tane küçük sedef düğme çıkarıyor, Füsun Hanım’ın avucuna koyuyor. “Yedi” diyor. “Küçük.” Hiçbir şey sormadan.', 'fusun_tatli'],
      ['fusun', 'Sabahat, sabah sabah makine sesi geldi. Beş yıldır dikmiyordun. Kime dikiyorsun? Bu genç için mi? Bu genç kargodan değil miydi?', 'fusun_kacamak'],
      [N, 'Sabahat Teyze dikiş makinesinin örtüsünü indiriyor, bir sihirbaz gibi, keseyle birlikte. “Bir yırtık” diyor. “Kuzey’in pantolonu.” Kuzey’in pantolonunda yırtık yok. Füsun Hanım Kuzey’in pantolonuna bakıyor. Uzun uzun.', 'fusun_kacamak'],
      ['fusun', 'Bir şey diyeceğim. Altın günü cumartesi olacak. Bu cumartesi. Kızım Almanya’dan geliyor, pazartesi dönüyor. Ayın yirmisini bekleyemem. Herkese söyledim. Hepsi tamam dedi. Sen de tamam de Sabahat.'],
      [N, 'Sabahat Teyze bir an kıpırdamıyor. Cumartesi. Dört gün. Kese bir dikiş makinesinin örtüsünün altında. Altınlar ya emanette ya bir takip cihazıyla bir kuryenin yolunda.'],
      [N, '“Tamam” diyor Sabahat Teyze. Sesi hiç titremiyor. Kırk yılın terzisi. “Cumartesi.” Füsun Hanım kurabiye tabağını bırakıp gidiyor. Kapı kapanınca Sabahat Teyze sandalyeye çöküyor.']],
      next: 'g3fusun' },

    c2: { set: 'ofis', on: ['duru'], tepki: [{ satir: 2, secenekler: [{ t: 'Sen bir dedektifsin.', y: 1, ifade: 'gulumse', cevap: 'Dedektif değil, uykusuz.' }, { t: '(ekrana bak)', y: 0 }, { t: 'Herkes alabilir bunu.', y: -1, cevap: 'Cızırtısıyla mı?' }] }], lines: [
      [N, 'Sabah sekiz. On ikinci kat. Duru masasında, gözlerinin altı mor, önünde üç boş kahve bardağı. Ekranında bir dosya. Ses dosyası. Bir dalga çizgisi.'],
      [N, 'Duru dalga çizgisini sana gösteriyor. On dördüncü saniyede küçük bir sivri tepe. Bir hıçkırık.'],
      ['duru', 'Bu bizim bekleme müziğimiz. Şirketin sunucusundan aldım. Dosyanın bilgileri şurada. “SesNet Santral Hizmetleri · Lisanslı İçerik · Müşteriye Özel Değildir.” Yani bu müziği SesNet bütün müşterilerine veriyor. Cızırtısıyla birlikte.'],
      [N, 'Duru bir şey daha açıyor. SesNet’in sitesi. “Referanslarımız.” Bir liste. Bankalar, bir hastane, bir sigorta şirketi. Ve listenin en altında, yeni eklenmiş, logosu bile yüklenmemiş bir isim.'],
      [N, '“Netiş Çağrı Hizmetleri.”'],
      [N, 'Duru sana bakıyor. Sen ona. Dokuzuncu kat. Asansör. Limon kolonyası. Bu sefer söylüyorsun. Asansördeki adamı. Sesini. “İyi akşamlar.”'],
      ['duru', 'Sen bana iki gündür bir dizi anlatıyorsun ve ben her bölümde biraz daha korkuyorum. Bir de şunu söyle. Serkan Bey o adama selam verdi mi?'],
      [N, 'Verdi. Kısa bir baş selamı. Çok iyi tanışan iki yabancı gibi. Duru dudaklarını büzüyor. Bir şey yazıyor yapışkan nota. Ekranının kenarına yapıştırıyor: “9.”']],
      next: 'c2b' },

    c2b: { set: 'ofis', on: ['serkan', 'duru'], lines: [
      [N, 'Öğlen. Serkan Bey’in cam bölmesi. Tablet geri gelmiş elinde. Yeşil rakamlar bugün. Denetçiler gitmiş. Serkan Bey’in gömleği kuru.'],
      [N, 'Saat dörtte çıkman lazım. On yedide Kadıköy’de bir saat kulesi var. Serkan Bey’e ne diyeceksin?'],
      ['serkan', 'Dün ateşin vardı. Bugün izin mi istiyorsun? Ortalaman üç dakika elli. Dün gelmedin, bugün erken çıkacaksın. Müdüre ne tablo göndereceğim ben?'],
      [N, 'Cam bölmenin dışında Duru. Kulaklığı takılı ama bir müşteriyle değil. Seni dinliyor. Bir eliyle kendini gösteriyor. Bana bırak.']],
      ipucu: 'Bir takım lideri bir sebep istiyor. Hangi sebebi verdiğin, bu adamın seninle ilgili ne bildiğini ve ne zaman kullanacağını belirler.',
      choices: [
        { t: '“Bir yakınım dolandırılmak üzere. Polisle bir işim var.”', to: 'c2c', set: 'izin_dogru', adim: 'c3_teslim.izin', guven: { rustem: +1 } },
        { t: '“Doktor. Ateş için. Kan tahlili.”', to: 'c2c', set: 'izin_yalan' },
        { t: 'Bir şey deme. Duru’ya bak. Duru kalkıyor.', to: 'c2c', set: 'izin_duru', guven: { duru: +2 } }] },

    c2c: { set: 'ofis', on: ['serkan', 'duru'], lines: [
      [N, 'Serkan Bey bir an donuyor. Tablet elinde, havada. “Polis mi?” diyor. Sonra gülümsüyor. Çok hızlı. “Geçmiş olsun. Tabii. Git. Ne dolandırıcılığı?” Bir şey söylemiyorsun. “Neyse” diyor. “Sonra anlatırsın.”', 'izin_dogru'],
      [N, 'Kapıdan çıkarken cam bölmenin içine bakıyorsun. Serkan Bey telefonunu çıkarmış. Birine yazıyor. Hızlı.', 'izin_dogru'],
      [N, 'Serkan Bey başını sallıyor. “Kan tahlili” diyor. “Dün ateş, bugün kan. Yarın ne olacak? Tamam. Git. Ama rapor getir.” Rapor. Raporun yok. Duru arkadan dudağını ısırıyor.', 'izin_yalan'],
      [N, 'Duru cam bölmeye giriyor. Serkan Bey’e bir şey söylüyor. Ne dediğini duymuyorsun. Serkan Bey’in yüzü önce sararıyor, sonra kızarıyor, sonra bir eliyle “git” işareti yapıyor. Sana değil. Kapıya.', 'izin_duru'],
      [N, 'Duru çıkıyor. Sırıtarak. “Ne dedin?” diyorsun. “Senin yerine çağrıları ben alacağım dedim” diyor. “Senin sesinle. Sistemde senin adın görünecek, ortalaman düşecek. Bir de ona kravatının ters bağlandığını söyledim. Ters değildi. Kontrol ederken unuttu.”', 'izin_duru'],
      [N, 'Duru kulaklığını takıyor. Bir çağrı. Sesini değiştiriyor. Senin sesine. Tıpatıp değil ama yakın. “Kargoyol Müşteri Hizmetleri, ben...” Adını söylüyor. Senin adını. Gülmemek için asansöre koşuyorsun.', 'izin_duru'],
      [N, 'Asansör. Dokuzuncu katta duruyor. Kapı açılıyor. Koridor boş. Cam kapı kapalı. Cam kapının arkasında bir resepsiyon masası. Masada kimse yok. Kapı kapanıyor.']],
      next: 'c2d' },

    c2d: { set: 'vapur_guverte', on: [], lines: [
      [N, 'Beşiktaş–Kadıköy vapuru. Saat dört. Güneş suyun üstünde bir yol çiziyor, vapur o yolun üstünden gidiyor.'],
      [N, 'Tuşlu telefon cebinde titriyor. Ekranda: “SAVCI BEY.” Etrafına bakıyorsun. Bir turist kafilesi, bir öğrenci, bir martı. Açıyorsun. Sesini yetmiş dört yaşına sokuyorsun.'],
      [N, 'Önce müzik. Dört nota. Hıçkırık. Sonra o ses: “Sabahat Hanım, emanetin yanınızda olduğundan emin olmalıyım. Bir fotoğraf gönderir misiniz?”'],
      [N, 'Fotoğraf. Altının fotoğrafı. Kese emniyette ya da bir pazar çantasında, Kadıköy’de.'],
      [N, '“Oğlum” diyorsun, titrek. “Ben fotoğraf bilmem. Torunum bilirdi, torunum da işin içindeymiş, siz dediniz. Kime sorayım?”'],
      [N, 'Bir sessizlik. Sonra ses gülüyor. Çok kibar bir gülüş. “Haklısınız Sabahat Hanım. Kimseye sormayın. Saat on yedide görüşürüz. Kurye arkadaşımız sizi tanıyacak.”'],
      [N, 'Hat kapanıyor. “Kurye arkadaşımız sizi tanıyacak.” Seni mi? Sabahat Teyze’yi mi? Bir pazar çantasını mı?'],
      [N, 'Vapur Haydarpaşa’nın önünden geçiyor. Gar binasının çatısında bir martı, tek ayak üstünde. Rüzgâr. Kulaklığında henüz hiç kimse yok.'],
      [N, 'Kuzey’den bir mesaj: “Babaannem maydanozları yine koydu. İtiraz ettim. Tokadın öbür yanağı da var dedi. Bir şey demedim.”']],
      next: 'g3rustem' },
    c3: { set: 'sokak', on: ['rustem', 'kuzey'], lines: [
      [N, 'Kadıköy rıhtımı. Saat dört buçuk. Güneş Haydarpaşa’nın arkasına iniyor. Martılar, simitçiler, midyeciler, bir de bir adam saksafon çalıyor, kimse dinlemiyor.'],
      [N, 'Bir sokak arasında gri bir araba. Plakası sıradan. İçinde Rüstem. Sivil. Bir eşofman, bir bere. Elinde yine bir dürüm.'],
      ['rustem', 'Simitçi bizim. Midyeci bizim. Saksafoncu değil. Saksafoncu gerçekten saksafoncu. Kötü ama gerçek.'],
      [N, 'Rüstem kulağına küçük bir kulaklık takıyor. Bir tane de sana uzatıyor. Ten rengi, minicik. Kuzey de bir tane alıyor.'],
      ['rustem', 'Kurye gelince bir kelime konuşacak. “Savcı Bey’in selamı var.” Siz de “aleykümselam” diyeceksiniz. Başka bir şey değil. Çantayı vereceksiniz. Arkasına bakmadan yürüyeceksiniz. Gerisi bizde.', '!yem_yok'],
      ['rustem', 'Çantayı Komiser Yardımcısı Elif verecek. Sabahat Hanım’ın komşusu olarak. Siz benimle arabada kalacaksınız. Telefonda Sabahat Hanım sizsiniz. Kurye ararsa siz cevap vereceksiniz.', 'yem_yok'],
      [N, 'Pazar çantası. Maydanozlar bugün de var. Sabahat Teyze ısrar etti. “Kamuflaj” dedi bir daha.', 'yem_sen'],
      [N, 'Pazar çantası Kuzey’in elinde. Kuzey’in eli bembeyaz. Sen arabanın yanında, kulaklığın kulağında, tuşlu telefon cebinde. Kurye ararsa Sabahat Teyze sensin.', 'yem_kuzey'],
      [N, 'Rüstem dürümünü bitiriyor. Bir peçete, bir ayran. Camdan saat kulesine bakıyor. “Otuz yıl” diyor, kendi kendine. “Otuz yıl bu kulenin altında randevu bekleyen sevgilileri izledim. Hiç bu kadar heyecanlanmadım.”'],
      [N, 'Kulaklığında bir cızırtı. Sonra Rüstem’in sesi, yakından, sanki kafanın içinden: “Ses kontrol. Duyuyor musun? Duyuyorsan kaşını kaşı.” Kaşını kaşıyorsun. Simitçi de kaşıyor. Midyeci de.'],
      [N, 'Saat dördü elli. Saat kulesinin önünde bir genç. Mavi bir atkı. Elleri cebinde. Ayağını yere vuruyor, hep aynı ritimle.']],
      next: 'g3ara' },

    c3b: { set: 'iskele', on: ['tayfun'], lines: [
      [N, 'Saat kulesi. Kadıköy iskelesinin önünde, taş, eski, saati hep beş dakika ileri. Altında mavi atkılı bir genç.'],
      [N, 'Yirmi üç, yirmi dört. İnce. Bir eşofman, üstünde ucuz bir mont. Ayakkabılarının biri yırtık, ucu bantlanmış. Mavi atkı yeni, etiketi hâlâ üstünde.'],
      [N, 'Telefonunu her on saniyede bir çıkarıyor. Ekrana bakıyor. Cebine koyuyor. Çıkarıyor.'],
      [N, 'Çocuğun yüzü. Bir kurye değil. Bir öğrenci gibi. Bir sınav sabahı gibi.'],
      [N, 'Pazar çantası elinde. Saat kulesine yürüyorsun. Her adımda maydanozlar sallanıyor.', 'yem_sen'],
      [N, 'Kuzey pazar çantasıyla saat kulesine yürüyor. Kulaklığında senin nefesin. Sen arabanın yanından onu izliyorsun.', 'yem_kuzey'],
      [N, 'Komiser Yardımcısı Elif pazar çantasıyla saat kulesine yürüyor. Elli yaşlarında, başörtülü, bir komşu kılığında. Rüstem’in arabasının camından izliyorsun.', 'yem_yok']],
      route: [['yem_yok', 'c4y'], ['', 'c4']] },

    c4: { set: 'iskele', on: ['tayfun', 'kuzey?yem_kuzey'], lines: [
      ['tayfun', 'Savcı Bey’in selamı var.'],
      [N, 'Sesi titriyor. Çocuk “selam” kelimesini yutuyor. Gözleri pazar çantasında, maydanozlarda. Bir an kaşları kalkıyor. Maydanoz beklemiyordu.'],
      [N, '“Aleykümselam” diyorsun. Çanta elinde. Kurye elini uzatıyor. Eli titriyor. Tırnakları yenmiş, dibine kadar.', 'yem_sen'],
      [N, 'Kulaklığında Kuzey’in sesi: “Aleykümselam.” Çocuk elini uzatıyor. Eli titriyor. Kuzey çantayı hemen vermiyor. Bir saniye. Kulaklığında Rüstem: “Ver.”', 'yem_kuzey'],
      [N, 'Kurye çantaya bakmıyor. Sana bakıyor. Bir saniye. Bir şey diyecek. Demiyor. Arkasında bir vapur düdüğü. Bir saniye daha.'],
      [N, 'Kulaklığında Rüstem’in sesi: “Ver ve yürü.” Ama çocuğun gözleri. Bir şey söylemek için bir saniyen var.']],
      ipucu: 'Bir kurye, bir çanta, bir saniye. O saniyede ne yaptığın, bu çocuğun bir gün seni hatırlayıp hatırlamayacağını belirler.',
      choices: [
        { t: 'Çantayı ver. Arkanı dön. Yürü. Kural bu.', to: 'c5', set: 'teslim_kod', guven: { rustem: +1 } },
        { t: 'Çantayı verirken alçak sesle: “Kaç yaşındasın sen?”', to: 'c5', set: 'teslim_yas', guven: { tayfun: +1 } },
        { t: 'Çantayla birlikte avucuna bir kâğıt sıkıştır. Numaran. “Bir gün çıkmak istersen.”', to: 'c5', set: 'teslim_numara', guven: { tayfun: +2, rustem: -1 } }] },

    c4y: { set: 'iskele', on: ['tayfun', 'rustem'], lines: [
      [N, 'Elif çocuğa yaklaşıyor. Çocuk bir şey söylüyor. Elif bir şey söylüyor. Çanta el değiştiriyor.'],
      [N, 'Sonra çocuk donuyor. Elif’in kulağına bakıyor. Elif başörtüsünü düzeltirken kulaklığın kablosu bir an görünmüş. İnce, ten rengi, ama görünmüş.'],
      [N, 'Çocuğun yüzü bembeyaz oluyor. Çantayı göğsüne bastırıyor. Etrafına bakıyor. Simitçiye. Midyeciye. Simitçi çok uzun süredir simit satmıyor.'],
      ['rustem', 'Gördü. Gördü lan. Herkes yerinde kalsın. Koşmasın. Koşarsa koşsun.'],
      [N, 'Çocuk iskelenin turnikesine doğru yürüyor. Hızlanıyor. Karaköy vapuru kalkmak üzere. Kapılar kapanıyor.'],
      [N, 'Arabanın kapısının kolunda elin. Rüstem bir şey diyor telsize. Kuzey arka koltukta, nefes almıyor.']],
      ipucu: 'Bir kurye kaçıyor ve sen bir arabanın içindesin. Ne yaptığın, bu gecenin bir kovalamaca mı yoksa bir iz mi olacağını belirler.',
      choices: [
        { t: 'Kapıyı aç. Koş. Vapura.', to: 'c5', set: 'izle_kos', guven: { kuzey: +1, rustem: -1 } },
        { t: '“Rüstem Bey, vapurdaki ekibiniz var mı?” Arabada kal.', to: 'c5', set: 'izle_rustem', guven: { rustem: +2 } },
        { t: 'Çocuğun durduğu yere bak. Saat kulesinin dibinde bir şey parlıyor.', to: 'c5', set: 'izle_kart', delil: 'kart', guven: { rustem: +1 } }] },

    c5: { set: 'vapur', on: ['tayfun', 'kuzey'], lines: [
      [N, 'Arkanı dönüyorsun. Yürüyorsun. Kulaklığında Rüstem: “Aferin. Kurye vapura biniyor. Karaköy. Ekip içeride.” Kuzey yanına geliyor. İkiniz son anda vapura biniyorsunuz. Rüstem “binmeyin” diyor. Binmişsiniz.', 'teslim_kod'],
      [N, '“Yirmi üç” diyor çocuk. Sorduğun için şaşırmış. Sonra çantayı kapıp vapura koşuyor. Kuzey yanında. İkiniz son anda vapura biniyorsunuz. Rüstem kulaklıkta küfrediyor.', 'teslim_yas'],
      [N, 'Kâğıt çantanın kulpuyla birlikte çocuğun avucunda. Çocuk kâğıda bakmıyor. Ama avucunu kapatıyor. Sonra koşuyor. Vapur. Kuzey yanında, ikiniz son anda biniyorsunuz. Rüstem kulaklıkta bir şey demiyor. Daha kötü.', 'teslim_numara'],
      [N, 'Kapıyı açıp koşuyorsun. Kuzey arkandan. Turnike. Kartın bip ediyor. Kuzey’inki etmiyor, bakiyesi yok. Kuzey turnikenin üstünden atlıyor. Bir görevli bağırıyor. Vapurun kapısı kapanırken içerdesiniz.', 'izle_kos'],
      [N, 'Rüstem telsize bir şey söylüyor. “Vapurda iki adamım var” diyor. “Ama siz de binin. O çocuk sizi görmedi. Elif’i gördü.” Kuzey’le koşuyorsunuz. Vapurun kapısı kapanırken içerdesiniz.', 'izle_rustem'],
      [N, 'Saat kulesinin dibinde bir kart. Mavi. Bir İstanbulkart. Kişiye özel. Fotoğraflı. Alıyorsun, cebine koyuyorsun. Sonra Kuzey’le vapura koşuyorsunuz. Son anda.', 'izle_kart'],
      [N, 'Vapurun salonu. Ahşap sıralar, bir çaycı, bir simitçi. Akşam kalabalığı. Çocuk en arkada, kapının yanında. Mavi atkısı boynundan sarkıyor. Pazar çantası kucağında.'],
      [N, 'Çaycı tepsisiyle geçiyor. “Çay, çay, sıcak çay.” Çocuk başını kaldırıyor. Bir çay alıyor. Para verirken bozuk paraları düşürüyor. Topluyor. Bir tanesi sıranın altına kaçıyor. Bakmıyor bile.'],
      [N, 'Kuzey çocuğa bakıyor. Sonra sana. “Bu çocuk korkuyor” diyor, kulaklığa değil, sana. “Bir hırsız böyle korkmaz. Bir hırsız çayını döker mi?”'],
      [N, 'Çocuk kalkıyor. Tuvalete gidiyor. Pazar çantasıyla.'],
      [N, 'Kuzey kalkmak istiyor. Bileğini tutuyorsun. Bekle. Rüstem’in adamlarından biri, gazete okuyan bir amca, gazetesinin üstünden tuvalet kapısına bakıyor.']],
      next: 'c5b' },

    c5b: { set: 'vapur', on: ['tayfun', 'kuzey'], tepki: [{ satir: 5, secenekler: [{ t: 'Kuzey, sakin ol!', y: 1, ifade: 'endiseli', cevap: 'Sakinim! Çok sakinim!' }, { t: '(çöpe bak)', y: 0 }, { t: 'Bağırma, duyacak.', y: -1, cevap: 'Duysun!' }] }], lines: [
      [N, 'Üç dakika. Çocuk çıkıyor. Pazar çantası elinde yok. Sırtında kendi çantası, siyah, eski. Biraz daha dolgun.'],
      [N, 'Çocuk salonun öbür ucuna yürüyor, kıç güverteye çıkan kapıya.'],
      [N, 'Gazeteli amca tuvalete giriyor. On saniye. Çıkıyor. Elinde pazar çantası. İçinde maydanozlar. Bir de bordo kese. Boş. Ağzı açık. Astarı kesilmemiş.'],
      [N, 'Amca kulaklığına bir şey fısıldıyor. Kulaklığında Rüstem’in sesi: “Keseyi bırakmış. Altınları kendi çantasına boşaltmış. Cihaz kesede. Çocuk temiz. Lanet olsun. Usta işi değil ama öğretilmiş.”'],
      [N, 'Kese. Sabahat Teyze’nin gizli dikişi. Gelinin bile bulamayacağı dikiş. Kurye dikişi aramamış bile. Keseyi açmış, altınları dökmüş, keseyi atmış.'],
      ['kuzey', 'Altınlar onda. Altınlar o çocukta. Babaannemin... on iki kadının...'],
      [N, 'Kuzey kalkıyor. Bu sefer bileğini tutamıyorsun. Kıç güverteye çıkan kapıya yürüyor. Sen arkasından.']],
      next: 'c6' },

    c6: { set: 'vapur_guverte', mood: 'gece', on: ['tayfun', 'kuzey'], lines: [
      [N, 'Kıç güverte. Rüzgâr. Akşamın ilk ışıkları Karaköy’de yanıyor. Galata Kulesi bir mum gibi.'],
      [N, 'Çocuk korkuluğun yanında. Sırtında çantası. Telefonunu kulağına bastırmış. “Aldım” diyor. “Aldım abi. Evet. Kese yok. Hayır, bakmadım. Söylediğiniz gibi.”'],
      [N, 'Kuzey bir adım atıyor. Çocuk dönüyor. Kuzey’i görüyor. Sonra seni.'],
      [N, 'Çocuk seni tanıyor. Saat kulesinin altından. Çantayı uzatan elden. Gözleri büyüyor. Telefonu yavaşça indiriyor.', '!yem_yok'],
      [N, 'Çocuk sizi tanımıyor. Ama yüzlerinizdeki bir şeyi tanıyor. Bir arayışı. Telefonu yavaşça indiriyor.', 'yem_yok'],
      ['tayfun', 'Abi. Abla. Kimseniz. Bilmiyorum. Ben taşıyorum sadece. Bir ilan. Günlük beş bin. Taşıyorum. Ne taşıdığımı bilmiyorum.'],
      ['kuzey', 'Biliyorsun. Kesenin içine baktın. Bir kadının dokuz yılı. Ver o çantayı.'],
      [N, 'Çocuk geri geri gidiyor. Korkuluğa dayanıyor. Vapur Karaköy’e yanaşıyor. İskele yaklaşıyor. Halatlar atılıyor. Görevli iskele tahtasını henüz koymamış.'],
      [N, 'Çocuk korkuluğun üstünden bakıyor. İskeleye. Bir buçuk metre boşluk. Altında siyah su.']],
      next: 'c6b' },

    c6b: { set: 'vapur_guverte', mood: 'gece', on: ['tayfun', 'kuzey'], lines: [
      ['tayfun', 'Yapmayın. Gelmeyin. Benim borcum var. Yüz kırk bin. Bir uygulama. Maç. Annem bilmiyor. Bunlar annemin adresini biliyor.'],
      [N, 'Çocuk korkuluğa tırmanıyor. Görevli bağırıyor. Bir kadın çığlık atıyor. Çocuk atlıyor.'],
      [N, 'Bir an havada. Sırtında çanta, mavi atkı arkasında uçuşuyor. Sonra iskelenin tahtalarında. Dizinin üstüne düşüyor. Kalkıyor. Topallayarak koşuyor.'],
      [N, 'Düşerken cebinden bir şey uçuyor. İskele tahtalarının üstünde kayıyor. Mavi. Küçük.', '!izle_kart'],
      [N, 'Kuzey korkuluğa koşuyor. Atlayacak. Bir ayağı korkuluğun üstünde. Vapur hâlâ yanaşmadı. Bir buçuk metre. Siyah su.'],
      [N, 'Rüstem’in gazeteli adamı iskele tahtası konunca ilk iniyor, koşuyor. Ama çocuk çoktan Karaköy’ün kalabalığında. Bir tramvay geçiyor. Çocuk yok.']],
      ipucu: 'Kuzey atlamak üzere ve iskelede bir şey parlıyor. Neye uzandığın, bu gecenin elinde neyle biteceğini belirler.',
      choices: [
        { t: 'İskele tahtası konunca koş. İskeledeki mavi şeyi kap.', to: 'c7', set: 'kart_al', adim: 'c3_teslim.kart', delil: 'kart', guven: { rustem: +1 }, if: '!izle_kart' },
        { t: 'Cebindeki kartı sık. İskele tahtası konunca koş, çocuğun peşinden.', to: 'c7', set: 'kart_kos', guven: { rustem: +1 }, if: 'izle_kart' },
        { t: 'Kuzey’in koluna sarıl. Çek. “Atlama!”', to: 'c7', set: 'kart_kuzey', guven: { kuzey: +2 } }] },

    c7: { set: 'iskele', mood: 'gece', on: ['rustem', 'kuzey'], lines: [
      [N, 'İskele tahtası konuyor. Koşuyorsun. Mavi şey tahtaların arasında, suya düşmek üzere. Parmaklarının ucuyla kapıyorsun. Bir İstanbulkart. Kişiye özel. Öğrenci. Fotoğraflı. Çocuğun yüzü, daha genç, saçları daha kısa. “Tayfun K.”', 'kart_al'],
      [N, 'Kuzey’in koluna sarılıyorsun. İki elinle. Kuzey bir an direniyor. Sonra bırakıyor. Korkuluktan iniyor. Sana bakıyor. Nefes nefese. Gözleri ıslak, rüzgârdan ya da başka bir şeyden.', 'kart_kuzey'],
      [N, 'İskeleye bir şey düşmüştü belki. Bakmadın. Kuzey’in kolu hâlâ elinde. Bir görevli tahtaları süpürüyor, homurdanarak.', 'kart_kuzey'],
      [N, 'İskeleye koşuyorsun. Tramvay yolu, balıkçılar, bir kalabalık. Çocuk yok. Mavi atkı yok. Sadece cebinde bir kart.', 'kart_kos'],
      [N, 'Saat kulesinin altından aldığın kart. Bir İstanbulkart. Kişiye özel. Öğrenci. Fotoğraflı. Çocuğun yüzü, daha genç, saçları daha kısa. “Tayfun K.”', 'izle_kart'],
      [N, 'Yarım saat sonra Rüstem iskelede. Gri arabadan iniyor. Dürümü yok. Yüzü gri. Bir sigara yakıyor. İçmiyor. Tutuyor.'],
      ['rustem', 'Kurye kaçtı. Altınlar onda. Cihaz kesede, kese bizde. Kırk birden kırk ikiye. Tebrikler. Hepimizi tebrik ederim.', '!yem_yok'],
      ['rustem', 'Kurye kaçtı. Sahte altınlar onda. Gerçekleri emanette, güvende. Bu bir teselli. Benim tesellim değil ama.', 'yem_yok'],
      [N, 'Rüstem kartı görüyor. Elinden alıyor. Fotoğrafa bakıyor. Uzun uzun.', 'kart_al'],
      [N, 'Rüstem kartı görüyor. Elinden alıyor. Fotoğrafa bakıyor. Uzun uzun.', 'izle_kart'],
      ['rustem', 'Altınlar işaretli. Hepsine sabah ultraviyole kalemle bir harf yazdık. Görünmez. Bir kuyumcu bozdurmak isterse, kuyumcunun lambası görür. Bütün kuyumculara haber verdim. Bir gün bir yerde bir lamba yanar.', '!yem_yok']],
      next: 'c7b' },

    c7b: { sure: 10, set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Karaköy. Gece dokuz. Balıkçı lokantalarının ışıkları, rıhtımda oltalar, bir sokak köpeği bir martıyla bir ekmeği paylaşıyor.'],
      [N, 'Kuzey bir bankta oturuyor. Başı ellerinin arasında. Sırtında kendi çantası, askısında gri bant.'],
      ['kuzey', 'Babaanneme ne diyeceğim? Cumartesi altın günü. On iki kadın gelecek. Börek yapacaklar. Füsun’un kızı Almanya’dan geliyor. Kese boş.', '!yem_yok'],
      ['kuzey', 'Altınlar emanette. Cumartesiye çıkmaz. Rüstem dedi ki dosya kapanmadan çıkmaz. Babaannem cumartesi on iki kadına boş bir kese mi gösterecek?', 'yem_yok'],
      [N, 'Kuzey telefonunu çıkarıyor. Babaannesinin numarası. Parmağı tuşun üstünde. Basmıyor. Telefonu bankın üstüne, ters koyuyor.'],
      [N, 'Kuzey gülüyor. Kısa, acı. “Gizli dikiş” diyor. “Gelin bile bulamazdı. Kurye aramadı bile.”'],
      [N, 'Yanına oturuyorsun. Bank soğuk. Bir vapur kalkıyor, düdüğü uzun. Kuzey başını kaldırıyor. Sana bakıyor. Yüzünde bir gölge. Bir ışıkçının fark edemediği bir gölge.']],
      ipucu: 'Bir bank, bir gece, bir yenilgi. Kuzey’e ne verdiğin, bu yenilginin ikinizi yaklaştırıp yaklaştırmayacağını belirler.',
      choices: [
        { t: 'Sarıl. Bir şey söylemeden.', to: 'c7c', set: 'gece_saril', varsayilan: true, guven: { kuzey: +2 } },
        { t: '“O altınları bulacağız. Cumartesiye kadar değilse de. Söz.”', to: 'c7c', set: 'gece_soz', guven: { kuzey: +1, sabahat: +1 } },
        { t: '“En azından maydanozlar kurtuldu.”', to: 'c7c', set: 'gece_saka', guven: { duru: +1 } }] },

    c7c: { set: 'sokak', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      [N, 'Sarılıyorsun. Kuzey bir an kaskatı. Sonra başını omzuna bırakıyor. Ağırlığının hepsini değil. Biraz. Bir vapur daha geçiyor. Kuzey kıpırdamıyor.', 'gece_saril'],
      [N, 'Kuzey sana bakıyor. “Söz mü?” diyor. “Bir dizide böyle denir, sonra bulunur. Sette her seferinde inanırım. Sonra ışıkları toplarken unuturum.” Bir an susuyor. “Bunu unutmayacağım ama.”', 'gece_soz'],
      [N, 'Kuzey sana bakıyor. Bir saniye. Sonra kahkahayı basıyor. Yüksek sesle, bankta, Karaköy’ün ortasında. Bir martı havalanıyor. “Maydanozlar” diyor, gülmekten iki büklüm. “Babaanneme söyleyeceğim. Maydanozlar kurtuldu.”', 'gece_saka'],
      [N, 'Telefonun çalıyor. Duru. Görüntülü. Arkasında ofisin boş masaları. Saat dokuz. Hâlâ orada.'],
      ['duru', 'Senin sesinle yetmiş iki çağrı aldım. Ortalaman iki dakika kırk. Tebrikler, ayın çalışanı olacaksın.', 'izin_duru'],
      ['duru', 'Ne oldu? Söyleme. Yüzünden belli. Kaçtı. Tamam. Ben de bir şey yaptım. Dokuzuncu katın kapısındaki numarayı aradım. Netiş Çağrı Hizmetleri. Beni beklemeye aldılar.'],
      [N, 'Duru telefonunu kendi kulaklığına yaklaştırıyor. Bir kayıt çalıyor. Piyano. Keman. Dört nota. On dördüncü saniyede bir hıçkırık.'],
      ['duru', 'Aynı müzik. Aynı hıçkırık. Bir de şunu söyleyeyim. Beni beklemeye almadan önce bir kadın açtı. “Netiş, iyi akşamlar” dedi. Arkasında biri konuşuyordu. “Görüşmemiz kayıt altındadır” diyordu. Bir değil. On kişi aynı anda.']],
      next: 'c8' },

    c8: { set: 'apartman', mood: 'gece', on: ['sabahat', 'fusun'], son: true, lines: [
      [N, 'Gece on bir. Huzur Apartmanı. Kuzey’le merdivenleri çıkıyorsunuz. Sessizce. Pazar çantası Kuzey’in elinde. İçinde maydanoz ve boş bir kese.'],
      [N, 'İkinci kat. Kapı aralık değil. Tam açık. Füsun Hanım kapıda. Elinde bir tabak kurabiye. Gecenin on birinde.'],
      ['fusun', 'Bekliyordum. Sabahat ışığı açık bıraktı. Ben de açık bıraktım. Kuzey, o çanta ne? Yine maydanoz mu? Bütün hafta maydanoz mu yiyeceğiz?'],
      [N, 'Üçüncü kattan bir kapı açılıyor. Sabahat Teyze. Mor hırkası, terlikleri. Merdivenin başında duruyor. Kuzey’in yüzüne bakıyor. Anlıyor. Bir şey söylemeden anlıyor.'],
      [N, 'Sabahat Teyze bir basamak iniyor. Elini tırabzana koyuyor. Füsun Hanım ona bakıyor. Sonra sana. Sonra pazar çantasına.'],
      ['fusun', 'Sabahat. Bir şey mi oldu? Cumartesi altın günü. Kızım geliyor. Herkes geliyor. Her şey yolunda değil mi?'],
      [N, 'Sabahat Teyze dimdik duruyor. Kırk yılın terzisi. Dokuz yılın kasası. Yüzünde hiçbir şey yok.'],
      [N, '“Her şey yolunda Füsun” diyor. “Cumartesi. Saat on dörtte. Börekleri ben yapacağım.”'],
      [N, 'Füsun Hanım kurabiye tabağını uzatıyor. Sabahat Teyze alıyor. Kapı kapanıyor. Sabahat Teyze merdivende, bir tabak kurabiyeyle, Kuzey’in elindeki boş keseye bakıyor.'],
      [N, 'Cumartesi. Üç gün. On iki kadın. Bir boş kese. Bir de cebinde, ya da bir görevlinin süpürgesinin ucunda, bir çocuğun adı.']],
      gelecek: 'Dokuzuncu katın kapısı kapalı ama hattı açık: Duru bir teyze sesiyle Savcı Bey’i bir saat bekletecek, sen de o bir saatte bir binanın içinde kimin kimi beklemeye aldığını bulacaksın.' }
  }
};
