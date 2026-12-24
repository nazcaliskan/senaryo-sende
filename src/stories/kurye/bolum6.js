import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 6: "Bağımsız İş Ortağı"
// Mekânlar: hastane (acil, vezne), resmi_daire (SGK), ofis (Kapıda plazası), ev.
// Kanon: docs/KURYE_KANON.md
// Bu bölümün bayrakları:
//   fatura_ben / fatura_anne / fatura_saka        hastane faturası (sigortasızlık)
//   ziyaret_mert / ziyaret_selin / ziyaret_ikisi  hastane ziyareti
//   sgk_bekle / sgk_dilekce / sgk_amca            SGK kuyruğu
//   fon_al / fon_ret / fon_kayit                  Burak'ın "dayanışma fonu"
//   volkan_yuzles / volkan_polis / volkan_cemo    biberonlu motor
//   cengiz_soyle / cengiz_sakla / cengiz_ikna     Cengiz İstanbul'da
//   okul_don / okul_calis / okul_bilmiyorum       annenle gece
//   gece_kapi / gece_telefon / gece_sus           Volkan'ın gece mesajı

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev k6_hak.
//   g6tuba: hastane bahçesinde Tuba’nın görüntülü araması; annen Tuba’yı kız arkadaşın sanıyor, Cemo sanayiden Fıstık’ı gösteriyor.
//   g6sira (sıra): Cemo’nun dilekçesi için perşembeyi sırala -> g6_sira_tam / g6_sira_karisik (f4'te annen anar)
//   g6ara (ara): Kapıda plazasında Burak’ın katı -> g6_karsi_bonus (cuma eylem saatine üç kat bonus; f3 ve f4'te anılır) / g6_guvenlik (f3'te Burak anar)
//   f7 süreli karar (varsayılan gece_sus).
export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Perşembe saat ikiyi kırk geçe kırmızı ceketli bir kurye Saadet Hanım’ın zilini üç kere çaldı.'],
    ['Sen o kapıya yetişemedin. Kırmızı ışık, ıslak asfalt, siren.'],
    ['Acilde annen başında bekledi. Kolun alçıda.'],
    ['Kapıda sana bandajlı bir “geçmiş olsun” bildirimi yolladı. Ekran görüntüsü yayıldı.', 'kapida_paylas'],
    ['Kapıda sana bandajlı bir “geçmiş olsun” bildirimi yolladı. Cevap vermedin.', '!kapida_paylas']],
  gorevler: [
    { id: 'k6_hak', ad: 'Hakkını ara', alt: 'Bir fatura, bir SGK sırası, bir plaza. Kolun alçıda ama dilin değil.',
      adimlar: [{ id: 'sira', ad: 'Perşembeyi sırasıyla anlat' }, { id: 'sgk', ad: 'SGK’ya dilekçe ver' }, { id: 'tahta', ad: 'Burak’ın katında gözünü aç' }, { id: 'kayit', ad: 'Madde on dördü kayda al' }], gerek: 3,
      odul: { set: 'k6_hak', guven: { anne: +1 }, not: 'Annen dilekçenin bir kopyasını çantasına koydu. Hemşire dosyasının yanına.' } }],
  nodes: {
    g6soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Yirmi ikinci kat. Bir duvar yeni silinmiş. Harflerin gölgesi kalmış: Biz bir aileyiz.'],
      [N, 'Bir kadın o duvara bakıyor. Hırkalı, elinde bir hastane kartı. Her gece o duvarı silen kadın.'],
      [N, 'Masada beş yüz liralık bir çek duruyor. Kimse dokunmuyor.'],
      [N, 'Bu duvara bakmadan önce bir fatura ödenecek. Cuma, sabah dokuz.']],
      next: 'f0' },

    f0: { set: 'hastane', bolum: 'Bölüm 6 · Bağımsız İş Ortağı', on: ['anne'], lines: [
      [N, 'Cuma sabahı, dokuz. Hastanenin taburcu masası. Memur kadın ekrana bakıyor, sonra sana, sonra yine ekrana. “Sigortanız görünmüyor” diyor.'],
      [N, 'Sol kolun alçıda, askıda. Dizin sargılı. Bir gece acilde, plastik sandalyede uyuyan annenin yanında geçti. Annen şimdi yanında, nöbet önlüğünü çıkarmış, kendi hırkasını giymiş.'],
      ['anne', 'Nasıl görünmüyor? Ben yirmi yıldır bu hastanede çalışıyorum. Çocuğum benim üstümden sigortalı. Öğrenci. Yirmi beş yaşına kadar.'],
      [N, 'Memur klavyeye bir şey yazıyor. Ekranı annene çeviriyor. Ekranda kırmızı bir satır: “Öğrenci belgesi geçersiz. Kayıt dondurulmuş. Bakmakla yükümlü olunan kişi kapsamından çıkmıştır.”'],
      [N, 'Annen kayıt dondurmayı biliyor. Ama bunun sigortayı da dondurduğunu bilmiyordu. Sen de bilmiyordun. Kimse sana bunu söylemedi. Kayıt dondurma formunda küçük bir satırda yazıyormuş belki.', 'anne_dogru'],
      [N, 'Annen ekrana bakıyor. “Kayıt dondurulmuş” kelimelerini iki kere okuyor. Dudakları kıpırdıyor, ses çıkmıyor. Sonra sana dönüyor. Bir hasta bakıcı değil, bir anne bakışı. Dört ay. Kütüphane. Motor yağı.', '!anne_dogru'],
      ['anne', 'Dondurulmuş mu? Ne zaman? Ne zamandan beri?', '!anne_dogru'],
      [N, 'Dört aydır diyorsun. Annen bir şey demiyor. Memurun önünde, kuyruktaki on kişinin önünde hiçbir şey demiyor. Sadece çantasının sapını iki eliyle sıkıyor.', '!anne_dogru'],
      ['anne', 'Peki. Sonra. Şimdi değil.', '!anne_dogru'],
      [N, 'Kuyruktaki bir adam boynunu uzatıp ekrana bakıyor. Arkadaki bir teyze “Ne oldu” diye soruyor. Hastane kuyruğunda bir sır, bir dakika bile yaşamaz. Bu da mahallenin bir başka kanunu.'],
      [N, 'Memur bir kâğıt basıyor. “Ücretli hasta. Acil müdahale, röntgen, alçı, dikiş. Bin sekiz yüz elli lira.” Kâğıdı tezgâhın üstüne koyuyor, sana doğru itiyor.'],
      [N, 'Bin sekiz yüz elli lira. Hesabında prim parası var mı? Cuma gecesi kazandıysan var. Kazanmadıysan yok. Fıstık’ın tamiri de var bir de. Bir de çekici parası.'],
      [N, 'Prim yatmıştı. Üç bin lira. Fıstık’ın taksidi için ayırmıştın. Şimdi bu kâğıt o üç binin yarısını istiyor.', 'cuma_prim'],
      [N, 'Prim yatmamıştı. Üç teslimat eksik. Hesabında dokuz yüz lira var. Kâğıt bin sekiz yüz elli diyor. Arada dokuz yüz elli liralık bir okyanus.', '!cuma_prim'],
      [N, 'Annen çantasını açıyor. İçinden bir cüzdan, cüzdanın içinden katlanmış banknotlar. Ofis temizliğinin ilk haftalığı. Daha üç gecelik. Banknotlar yeni.'],
      [N, 'Memur bekliyor. Kuyruk bekliyor. Annen elinde paralarla bekliyor. Bir de sol kolunda alçı.']],
      ipucu: 'Bir fatura bir rakamdan ibaret değil; kimin cebinden çıktığı, o evde kimin ne kadar uyuyacağını belirler.',
      choices: [
        { t: 'Annenin elini indir. Kendi kartını uzat. “Ben öderim.”', to: 'f0b', set: 'fatura_ben', guven: { anne: +1 } },
        { t: 'Hiçbir şey deme. Annen ödesin. Başını eğ.', to: 'f0b', set: 'fatura_anne', guven: { anne: -1 } },
        { t: 'Memura dön: “Kapıda’ya fatura kessek? Bağımsız iş ortağı indirimi var mı?”', to: 'f0b', set: 'fatura_saka' }] },

    f0b: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Kartını uzatıyorsun. Tek elle. Memur kartı alıp okutuyor. Bir saniye. Onay. Annen paraları geri cüzdanına koyuyor, ama elleri yavaş. “Benim çocuğum” diyor, “kendi faturasını ödüyor.” Övgü mü, yas mı, belli değil.', 'fatura_ben'],
      [N, 'Annen parayı sayıyor. Bin sekiz yüz elli. Yetmiyor. Cüzdanın öbür gözünden de çıkarıyor. Yetiyor. Memur makbuzu uzatıyor. Annen makbuzu alıp katlıyor, cüzdanına koyuyor. Babanın kredi makbuzlarının yanına.', 'fatura_anne'],
      [N, 'Memur kadın bir saniye sana bakıyor. Sonra gülüyor. Yorgun, sabahın dokuzunda, bir acil servisin taburcu masasında gelen bir gülüş. “Keşke” diyor. “Keşke kesebilsek. Oğlum da kurye.” Sonra annenin parasını alıyor. Gülüşü yüzünde kalıyor.', 'fatura_saka'],
      [N, 'Hastanenin bahçesine çıkıyorsunuz. Hava açmış, dün yağmur hiç yağmamış gibi. Bir bankta oturuyorsunuz. Annen dizine dokunuyor. Sargının üstüne. Hafifçe.'],
      ['anne', 'Baban fırında elini yaktığında da sigortası yoktu. Fırının sahibi “Sen bizim ailemizsin” dedi. Aile. Elinin yanığını kendi parasıyla tedavi ettirdi baban. Aile.'],
      [N, 'Annen “aile” kelimesini iki kere söylüyor ve iki seferde de kelime ağzında başka bir tat bırakıyor. Kapıda’nın plazasındaki duvar yazısını o sildi. Lekeliydi.'],
      [N, 'Annenin telefonu çalıyor. Hastaneden. Bir hasta bakıcı hastalanmış, nöbeti devralacak birini arıyorlar. Annen “Gelemem” diyor. İlk defa. Yirmi yılda ilk defa.'],
      [N, 'Telefonu kapatıp sana bakıyor. Gözlerinde bir şey. Kızgınlık değil. Bir karar.'],
      [N, 'Annen saatine bakıyor. Hastanenin saati. Yirmi yıldır her sabah yedide bu kapıdan girer, akşam yedide çıkar. Ya da tersi. Saat annenin hayatı. Bugün saate bakıp başını iki yana sallıyor.'],
      ['anne', 'Bugün işe gitmiyorum. Bugün seninle geziyorum. SGK’ya gideceğiz, Kapıda’ya gideceğiz. Bu kolun hesabını birilerine soracağız.']],
      next: 'g6tuba' },

    f1: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Tam kalkacakken hastanenin bahçe kapısından biri koşarak giriyor. Elinde bir poşet. Poşetten limonlar taşıyor.', 'ikili_mert'],
      [N, 'Mert. Gece hiç uyumamış belli. Kulaklıkları boynunda, saçları darmadağın. Seni görünce duruyor. Alçıya bakıyor. Dizine. Sonra yüzüne.', 'ikili_mert'],
      ['mert', 'Gece geldim, girmeme izin vermediler. Akraba değilmişim. Sabaha kadar otoparkta oturdum. Bir ambulansın sesini kaydettim. Kaydetmek istemedim, ama ellerim kendiliğinden.', 'ikili_mert'],
      [N, 'Tam kalkacakken bahçe kapısından biri giriyor. Yeşil önlük, üstünde bir mont. Nöbetten doğruca gelmiş.', 'ikili_selin'],
      [N, 'Selin. Seni görüyor, durmuyor, doğruca yanına geliyor, alçını tutup çeviriyor, parmaklarına bakıyor, tırnaklarına bastırıyor, rengin geri gelişini izliyor.', 'ikili_selin'],
      ['selin', 'Kan dolaşımı iyi. Şişlik normal. Ben insan doktoru değilim ama memeliler birbirine benzer. Gece geldim, akraba değilsin dediler. Sabaha kadar otoparkta bekledim.', 'ikili_selin'],
      [N, 'Tam kalkacakken bahçe kapısından iki kişi birlikte giriyor. Mert ve Selin. Mert elinde limon poşeti, Selin elinde bir termos. Gece birlikte gelmişler, birlikte beklemişler.', 'ikili_ekip'],
      ['selin', 'Gece girmemize izin vermediler. Otoparkta bekledik. O sabaha kadar ses kaydetti, ben sabaha kadar ona kedi anlattım. Birbirimize katlandık. Senin için.', 'ikili_ekip'],
      ['mert', 'Kedi anlatmadı, kedi fizyolojisi dersi verdi. Böbrek. Üç saat. Ben de ona ambulans sirenlerinin frekansını anlattım. Eşit puan.', 'ikili_ekip'],
      [N, 'Hastanenin bahçesindeki çay ocağından bir görevli dört bardak çay getiriyor, kimse istemeden. “Gülten Abla’nın misafirlerine” diyor. Bu hastanede annenin adı bir kredi kartı gibi geçiyor.'],
      [N, 'Annen ayağa kalkıyor. Gelenlere bakıyor. Yukarıdan aşağı. Bir hasta bakıcının tarayıcısı: uykusuzluk, endişe, bir poşet, bir termos.'],
      ['anne', 'Siz kimsiniz?'],
      [N, 'Annen bunu sorduğunda sesinde bir şey var. Bir anneyi geçmek bir gecede olmaz. Bir anneye kendini tanıtmak da öyle.'],
      [N, 'Mert’e “Yedinci Kat” diye kayıtlı olduğunu annen bilmiyor. Selin’in “veteriner sorusu” mesajlarını da bilmiyor. Şimdi öğrenecek. Senin ağzından mı, onların ağzından mı?']],
      ipucu: 'Bir anneye birini tanıtmak, o kişiye de bir şey söylemektir. Hangi kelimeyi seçersen ikisi de onu duyacak.',
      choices: [
        { t: '“Anne, bu Mert. Gece benim için uyumadı.”', to: 'f1b', set: 'ziyaret_mert', guven: { mert: +2, anne: +1 }, if: '!ikili_selin' },
        { t: '“Anne, bu Selin. Hayvan doktoru. Bana da bakıyor.”', to: 'f1b', set: 'ziyaret_selin', guven: { selin: +2, anne: +1 }, if: '!ikili_mert' },
        { t: '“Anne, bunlar arkadaşlarım. İyi ki varlar.”', to: 'f1b', set: 'ziyaret_ikisi', guven: { anne: +1 } }] },

    f1b: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Annen Mert’e bakıyor. Mert bir limon uzatıyor. Annen limonu alıyor. “Limon iyidir” diyor. “Bağışıklık.” Mert’in yüzü yanıyor. Annen bunu görüyor. Gülümsemiyor ama gözleri gülümsüyor.', 'ziyaret_mert'],
      [N, 'Annen Selin’e bakıyor. “Hayvan doktoru” diyor. “Benim çocuğum hayvan mı?” Selin “Teknik olarak memeli” diyor. Annen bir an duruyor. Sonra kahkahayı basıyor. Hastanenin bahçesinde, sabah dokuzda.', 'ziyaret_selin'],
      [N, 'Annen ikisine de bakıyor. “Arkadaşlar” diyor. “İyi. Arkadaş iyidir.” Sonra termosu alıp kapağını açıyor, kokluyor. “Ihlamur” diyor. “Doğru seçim.” Selin’in yüzünde bir zafer.', 'ziyaret_ikisi'],
      [N, 'Ziyaretçiler gidiyor. Hastanenin kapısında annenin iş arkadaşları birikmiş. Hemşireler, hasta bakıcılar, bir güvenlik görevlisi. Hepsi alçına bakıyor. Biri “Gülten Abla’nın çocuğu bu” diye fısıldıyor. Başka biri sana bir paket bisküvi tutuşturuyor.'],
      [N, 'Telefonun çalıyor. Çekici şirketi. Fıstık sanayide, Kâğıthane’de. Usta bakmış. Ön çatal, jant, ayna, far, bir de grenaj. “Altı bin lira” diyor adam. “Ama motor sağlam. Yürek sağlam. İyi motor.”'],
      [N, 'Altı bin lira. Bin sekiz yüz elli hastane. Beş yüz çekici. Altı hafta işsizlik. Kafandaki hesap makinesi pes ediyor. Ekranında “hata” yazıyor.'],
      [N, 'Tuba’dan mesaj geliyor: “Boğa. Bugün Mars geri gidiyor. Para işlerine dikkat. Ama dayım dedi ki Fıstık’ın tamirini mahalle toplayacak. Kumbarayı kasanın yanına koyduk. Üstüne Fıstık yazdık. Hamza ilk parayı attı. Yirmi lira.”'],
      [N, 'Hamza. Konuşmayan Hamza. Bulaşıkçı Hamza. Yirmi lira. Bir anda gözlerin yanıyor. Alçı olmasa elinle silerdin. Annen görmüyormuş gibi yapıyor. Bir mendil uzatıyor, bakmadan.'],
      [N, 'Annen bir taksi çeviriyor. Taksiye binerken dizin bükülmüyor. Annen bacağını kaldırıp içeri yerleştiriyor, bir hasta gibi. Taksici “Nereye abla” diyor. Annen “SGK” diyor. “Şişli.” Taksici bir şey demiyor. Bu şehirde herkes SGK’nın ne demek olduğunu bilir.']],
      next: 'f2' },

    f2: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Öğlen on iki. Şişli’de bir SGK binası. Giriş katı. Plastik sandalyeler, bir numaratör, bir ekran. Ekranda kırmızı rakamlar: yüz on iki.'],
      [N, 'Elindeki kâğıtta: üç yüz kırk yedi. Önünde iki yüz otuz beş kişi var. Annen kâğıda bakıyor, sonra ekrana, sonra saatine. “Akşam olur” diyor. Sonra oturuyor. Akşam olmasına razı.'],
      [N, 'Yanında seksenlik bir amca oturuyor. Elinde bir dosya, dosyanın sırtında bant. Sana dönüyor, alçına bakıyor.'],
      [N, 'Amca kırk yıl inşaatta çalışmış. Kuryelik yokmuş o zaman, ama “bağımsız iş ortağı” varmış. Taşeron. Sigortasının on iki yılını yatırmamışlar. On iki yıldır bu binaya geliyormuş.'],
      [N, 'Amca dosyasını açıp sana bir fotoğraf gösteriyor. Siyah beyaz. Bir iskele, inşaat iskelesi, üstünde on genç adam. “Bu benim” diyor, en soldakini gösteriyor. “Bu Galata’daki otel. Ben yaptım. Şimdi gecesi bin dolar. Ben bir gece kalamam.”'],
      [N, 'Amca gülüyor. Sonra alçına vuruyor, hafifçe, parmağının ucuyla. “Seninki de geçer” diyor. “Kemik kaynar. Ama kâğıt kaynamaz. Kâğıdını sakla. Her kâğıdı sakla. Ben saklamadım.”'],
      [N, 'Ekranda yüz on üç. Yüz on dört. Bir bebek ağlıyor. Bir kadın telefonda kavga ediyor. Bir memur camın arkasından “Sıradaki” diye bağırıyor, ama sıradaki kimse yok, çünkü sıradaki yemeğe çıkmış.'],
      [N, 'Annen bir ara kalkıp danışmaya gidiyor. Dönüyor. “İş kazası” diyor, “yok. Sen işçi değilmişsin. Kendi işinin sahibiymişsin. Esnafmışsın. Vergi muafiyetin var mı diye sordular. Ne muafiyeti?”'],
      [N, 'Kapıda’ya kaydolurken bir ekran doldurmuştun. “Esnaf muafiyeti belgenizi yükleyin.” Bir arkadaşın yaptığını gördün, kopyaladın. Okumadın. Kimse okumaz.'],
      [N, 'Bu belgeye göre sen bir şirketsin. Bir kişilik bir şirket. Fıstık senin şirket aracın. Kolun senin şirketinin iş kazası. Şirketin batmış.'],
      [N, 'Ekranda yüz on dokuz. Saat bir. Annen yanında kitap gibi bir kâğıt okuyor: “Bağ-Kur Prim Borcu Sorgulama.” Amca sana bir simit uzatıyor, yarısını.']],
      ipucu: 'Bu kuyrukta beklemek bir şey öğretir, bir dilekçe başka bir şey. Amcanın on iki yıllık hikâyesi de bir şey; ama kuyruğu kısaltmaz.',
      choices: [
        { t: 'Bekle. Sırana kadar. Annenle beraber.', to: 'f2b', set: 'sgk_bekle', guven: { anne: +1 } },
        { t: 'Danışmadan kâğıt al, dilekçe yaz: “Platform iş kazası tespiti talebi.”', to: 'f2b', set: 'sgk_dilekce', guven: { cemo: +1 }, adim: 'k6_hak.sgk' },
        { t: 'Amcanın dosyasını al, onun dilekçesini yaz. “Sizin sıranız daha önce.”', to: 'f2b', set: 'sgk_amca', guven: { anne: +1, saadet: +1 }, adim: 'k6_hak.sgk' }] },

    f2b: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Bekliyorsunuz. Dört saat. Annen uyukluyor, başı omzunda. Alçılı kolun öbür tarafta. Saat beşe on kala sıra geliyor. Memur dinliyor. “Yapacak bir şey yok” diyor. “Ama sordunuz ya. Çoğu sormuyor.”', 'sgk_bekle'],
      [N, 'Dilekçeyi tek elle yazıyorsun, annen tutuyor kâğıdı. “Platform üzerinden çalışan motokuryenin iş kazası tespiti talebi.” Memur dilekçeyi alıyor, evrak kayıt numarası veriyor. “Bunu ilk defa görüyorum” diyor. “Bakalım.”', 'sgk_dilekce'],
      [N, 'Amcanın dosyasını açıyorsun. On iki yılın belgeleri. Bir dilekçe yazıyorsun, amca dikte ediyor, sen tek elle yazıyorsun. Amca imzalıyor. Sonra sana sarılıyor. Dosyası kucağında, alçılı kolun arasında. “Bu numarayla bugün çağrılırım” diyor. Çağrılmıyor. Ama mutlu.', 'sgk_amca'],
      [N, 'Binadan çıkarken annenin telefonu titriyor. Bir mesaj okuyor, yüzü değişiyor.'],
      ['anne', 'Plazadan. Temizlik şirketi. Bu akşam gelmeme gerek yokmuş. “Personel ihtiyacımız karşılanmıştır.” Üç gece. Üç gece çalıştım.'],
      [N, 'Annen bir şey daha okuyor. Sesi alçalıyor.'],
      ['anne', 'Biri beni görmüş. Çöpe bakarken. Kamerada. Şirkete söylemişler. Beni çıkardılar.', 'anne_liste_cek'],
      ['anne', 'Sebep yazmamışlar. Sebep yazmazlar zaten. Bağımsız temizlik ortağıymışım ben de, galiba.', '!anne_liste_cek'],
      [N, 'Annen telefonu çantasına koyuyor. Sonra çantanın fermuarını kapatıyor, açıyor, yine kapatıyor.'],
      ['anne', 'Hadi. Şimdi Maslak. Ben o duvarı sildim. Şimdi o duvarın sahibini göreceğim.']],
      next: 'f2c' },

    f2c: { set: 'ofis', on: ['anne'], lines: [
      [N, 'Maslak’a taksiyle gidiyorsunuz. Motor yok, kol yok. Taksici aynadan alçına bakıyor. “Kurye misin” diyor. Başını sallıyorsun. “Sizin yüzünüzden trafik çekilmiyor” diyor. “Sağdan soldan, sağdan soldan.”'],
      [N, 'Annen öne doğru eğiliyor. “Benim çocuğum sağdan soldan geçmez” diyor. “Kırmızıda bekler. Bir cip kapısını açtı, kolunu kırdı. Cipi siz de sollarsınız, değil mi?” Taksici susuyor. Bir sonraki ışıkta sana bir naneli şeker uzatıyor.'],
      [N, 'Plazanın lobisi. Mermer, cam, bir şelale. Gerçek bir şelale, duvardan akıyor. Kuryeler arka kapıdan girer, şelaleyi hiç görmez. Sen ilk defa ön kapıdan giriyorsun, alçıyla.'],
      [N, 'Lobide temizlik arabasını iten iki kadın annenin yanına geliyor. Annenin üç gecelik iş arkadaşları. Birinin adı Hatice, öbürü Nebahat. Annene sarılıyorlar.'],
      [N, 'Hatice fısıldıyor: “Gülten, seni çıkardılar diye duyduk. Yirmi ikinci kattaki çocuk söyletmiş. Beyaz ayakkabılı. Kameradan izlemiş seni.” Nebahat başını sallıyor. “O kat bize her gece yeni bir liste bırakıyor çöpe. Okumayız. Ama sen okudun. Aferin.”'],
      [N, 'Annen kadınlara teşekkür ediyor. Sonra sana dönüyor. “Bunlar da bağımsız temizlik ortağı” diyor. “Hepimiz bağımsızız. Bir binanın içinde, bir arada, ama hepimiz bağımsızız.” Asansörün düğmesine basıyor. Yirmi iki.'],
      [N, 'Asansörde bir aynada ikinizi görüyorsun. Annen hırkasıyla, sen alçınla. Bir de arkanızda, cam duvarda, aşağıda şehir. İstanbul. Bütün kuryeleri, bütün hasta bakıcıları, bütün bağımsızlarıyla.']],
      next: 'g6ara' },

    // Hastane bahçesi: Tuba’nın görüntülü araması. Annen sahnede, Tuba ile Cemo telefonda.
    g6tuba: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Telefonun titriyor. Görüntülü arama. Tuba. Açıyorsun, ekranı bir kristal küre kaplıyor.'],
      ['tuba', 'Boğa! Yaşıyorsun! Dayı, yaşıyor! Tekerlekli bir şey dedim, demedim mi?'],
      ['anne', 'Bu kız kim? Niye küreyle arıyor? Kız arkadaşın mı?'],
      ['tuba', 'Teyze merhaba! Ben Tuba. Kız arkadaş değilim, burç danışmanıyım. Sizin burcunuz ne?'],
      ['anne', 'Benim burcum yok. Benim nöbetim var.'],
      [N, 'Kamera sallanıyor. Görüntüye bir kasket giriyor, sonra bir bıyık. Cemo telefonu Tuba’dan alıyor. Arkada bir sanayi, bir kaynak ışığı.'],
      ['cemo', 'Kardeşim, sanayideyiz. Fıstık’ı gördük. Ön çatal gitmiş, far gitmiş. Gönlü sağlam.'],
      ['anne', 'Fıstık kim?'],
      ['cemo', 'Motor, teyze. Kızımız gibi. Usta altı bin diyor. Ben pazarlık edeceğim, Adana usulü.'],
      ['anne', 'Altı bin. Bir motor için. Maaşımın yarısı.'],
      [N, 'Annen bunu ekrana değil, sana söylüyor. Cemo bir an susuyor. Kaynak ışığı yüzünde yanıp sönüyor.'],
      ['cemo', 'Bir de dilekçe yazacağız kardeşim. Kapıda’ya, SGK’ya, kime lazımsa. Perşembeyi baştan anlat. Sırasıyla. Saatiyle.']],
      tepki: [
        { satir: 2, secenekler: [{ t: 'Arkadaşım anne.', y: 1, ifade: 'gulumse', cevap: 'Arkadaş. Tabii. Ben de babana arkadaş derdim.' }, { t: '(gül)', y: 0 }, { t: 'Uzun hikâye.', y: -1, cevap: 'Hastanedeyiz. Vaktimiz bol. Anlatırsın.' }] },
        { satir: 9, secenekler: [{ t: 'Ben öderim anne.', y: 1, cevap: 'Neyle? Kolunla mı?' }, { t: '(sus)', y: 0 }, { t: 'Motor lazım.', y: -1, ifade: 'kizgin', cevap: 'Bu evde lazım olan çok şey var.' }] }],
      next: 'g6sira' },

    // Mini oyun (sıra): Cemo’nun dilekçesi için perşembe; annen telefonu tutuyor.
    g6sira: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Annen telefonu elinden alıp kendisi tutuyor. Kameraya dönüyor, sonra sana. “Anlat” diyor. “Ben de dinleyeyim. Hemşireyim, sıra bilirim.”']],
      ipucu: 'Kafası çarpan herkes en son olanı önce anlatır. Sen baştan başla: önce bir kelime, sonra bir masa, sonra yağmur.',
      oyun: { tur: 'sira', soru: 'Cemo’nun dilekçesi için perşembeyi sırala.', hata: 3,
        kartlar: ['Çarşamba: Saadet Hanım “Ankara” dedi', 'Çarşamba akşamı: lokantada plan masası', 'Perşembe 14.40: yağmur, kapıda kırmızı ceket', 'Kırmızı ışık, ıslak asfalt, siren', 'Cuma sabahı: taburcu masası, 1.850 lira'],
        sonucMetni: { dogru: 'Annen başını sallıyor. Yirmi yılda bu kadar düzgün bir vaka anlatan hasta az görmüş.', yanlis: 'Siren lokantadan önce geldi. Annen kaşlarını çatıyor. Kafası çarpanlar hep böyle anlatır.' } },
      choices: [
        { t: 'Perşembeyi sırasıyla anlattın.', to: 'g6sira_iyi', sonuc: 'dogru', set: 'g6_sira_tam', adim: 'k6_hak.sira' },
        { t: 'Perşembe kafanda karıştı.', to: 'g6sira_kotu', set: 'g6_sira_karisik' }] },

    g6sira_iyi: { set: 'hastane', on: ['anne'], lines: [
      ['anne', 'Saat saat. Aferin. Hemşire raporu gibi. Cemo, yazdın mı?'],
      [N, 'Cemo ekranın öbür ucunda kâğıda yazıyor, dilini dişlerinin arasına sıkıştırmış. Arkadan Tuba bağırıyor: “Boğalar düzenlidir!”']],
      next: 'f1' },

    g6sira_kotu: { set: 'hastane', on: ['anne'], lines: [
      ['anne', 'Dur. Ben sıraya koyarım. Cemo, kalem al. Ben söyleyeceğim.'],
      [N, 'Annen perşembeyi senden daha iyi anlatıyor. Saatleri hemşirelerden, sireni ambulans şoföründen öğrenmiş. Sen kendi kazanı annenden dinliyorsun.']],
      next: 'f1' },

    // Mini oyun (ara): Kapıda plazası, yirmi ikinci kat; Burak toplantıda.
    g6ara: { set: 'ofis', on: ['anne'], lines: [
      [N, 'Resepsiyondaki çocuk “Burak Bey toplantıda, beş dakika” deyip kayboluyor. Annen bir koltuğa oturuyor, çantasını kucağına alıyor.'],
      ['anne', 'Ben bu katı her gece siliyorum. Gündüz başka görünüyor. Bak bakalım gündüz ne var.']],
      ipucu: 'Gece silinmeyen bir şey varsa, gündüz önemli olduğu içindir. Annenin bezi her yere uğrar, bir yere uğramaz.',
      oyun: { tur: 'ara', soru: 'Burak gelmeden yirmi ikinci kata göz at.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'cam_oda', ad: 'Camlı toplantı odası', t: 'Camın arkasında silinmemiş bir tahta: “Cuma 20.00-22.00 eylem saati. Bonus üç kat. Eylemi boğ.”' },
          { yer: 'kolon', ad: 'Beton kolon', t: 'Kolonda çerçeveli bir sözleşme sayfası. Madde 14: “Platform, iş ortağının kaza sonrası giderlerinden sorumlu değildir.” Altında kurşun kalemle: “bakalım”.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Camda bez izleri. Annenin bezi. Gece üçte geçmiş. Gündüz güneş o izleri gösteriyor, kimse bakmıyor.' },
          { yer: 'saksi', ad: 'Pencere önündeki saksı', bos: true, t: 'Saksıya yarım bir yulaf sütü dökülmüş. Bitki yulaf sütüyle sulanıyor. Bitki mutlu değil.' },
          { yer: 'buyuk_saksi', ad: 'Büyük saksı', bos: true, t: 'Büyük saksının yanında Kapıda logolu bir kask. Hiç kullanılmamış. Etiketi üstünde.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıda turuncu bir kurdele parçası. Biri burada bir şey kutlamış. Senin kazanın değil herhalde.' }],
        sonucMetni: { tamam: 'Tahtanın fotoğrafını çekiyorsun. Annen başını kaldırmadan “çektin mi” diye soruyor. Çektin.', eksik: 'Güvenlik görevlisi omzuna dokunuyor. “Orası yasak alan, kardeşim.”' } },
      choices: [
        { t: 'Burak’ın tahtasını gördün.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_karsi_bonus', adim: 'k6_hak.tahta' },
        { t: 'Güvenlik seni cam odanın kapısında yakaladı.', to: 'g6ara_kotu', set: 'g6_guvenlik' }] },

    g6ara_iyi: { set: 'ofis', on: ['anne'], lines: [
      ['anne', 'O tahtayı dün gece silmedim. “Silme” dediler. Şimdi anlıyorum neden.'],
      [N, 'Annen çantasından bir mendil çıkarıp alçının kenarını siliyor. Silinecek bir şey yok. Elleri bir şey silmek istiyor.']],
      next: 'f3' },

    g6ara_kotu: { set: 'ofis', on: ['anne'], lines: [
      [N, 'Güvenlik görevlisi seni koltuklara kadar geçiriyor. Annen görevliye bakıyor. Görevli annene bakıyor. Gece vardiyasından tanışıyorlar.'],
      ['anne', 'Bırak Necati, benim çocuğum. Kolu kırık, nereye kaçacak?']],
      next: 'f3' },

    f3: { set: 'ofis', on: ['burak', 'anne'], lines: [
      [N, 'Maslak. Yirmi ikinci kat. “Biz bir aileyiz.” Duvar yeni silinmiş, yazının kenarlarında hâlâ ıslaklık izi var. Annen yazıya bakıyor. “Ben sildim bunu” diyor. “Salı gecesi.”'],
      [N, 'Güvenlik sizi durdurmaya çalışıyor. Annen hastanenin kimlik kartını gösteriyor. Neden işe yaradığını kimse bilmiyor. Ama işe yarıyor. Hastane kimlik kartı bir yetki kartı gibi görünüyor.'],
      [N, 'Burak toplantı odasından çıkıyor. Alçını görüyor, annenin yüzünü görüyor. Gülümsemesi bir an takılıyor, sonra kendini toparlıyor.'],
      [N, 'Arkasındaki camda tahta hâlâ silinmemiş. Cuma, yirmi, üç kat. Burak camın önünde duruyor, tahtayı kapatır gibi.', 'g6_karsi_bonus'],
      ['burak', 'Geçmiş olsun! Çok üzüldük. Gerçekten. Bizim için her kurye ortağımız değerli. Buyurun, buyurun, oturun. Kahve? Yulaf sütü var.'],
      ['burak', 'Güvenlik söyledi, odama bakıyormuşsunuz. Merak iyidir. Ama aile içinde de kapı çalınır.', 'g6_guvenlik'],
      ['anne', 'Yulaf sütü istemem. Ben inek sütü içerim. Benim çocuğumun kolu kırıldı. Sizin için çalışırken. Kim ödeyecek?'],
      [N, 'Burak ellerini masanın üstünde birleştiriyor. Bir yönetim kitabında okuduğu bir pozisyon olmalı. Kitabın adı belki “Zor Konuşmalar.” Annen bu kitabı okumamış. Annen zor konuşmaları hastane koridorlarında öğrendi.'],
      [N, 'Burak oturuyor. Tableti açıyor. Bir doküman. “Bağımsız İş Ortaklığı Sözleşmesi.” Madde on dört işaretli.'],
      ['burak', 'Efendim, anlıyorum, gerçekten anlıyorum. Ama bakın. Madde on dört. Kurye ortaklarımız bağımsız işletmelerdir. İş kazası riski kendi işletmelerine aittir. Biz sadece bir platformuz. Bir köprü.'],
      ['anne', 'Köprü. Köprüden düşene köprü mü bakar?'],
      [N, 'Burak cevap vermiyor. Tabletinde bir şey açıyor. Bir ekran. Turuncu bir logo. “Kapıda Dayanışma Fonu.”'],
      ['burak', 'Ama biz aileyiz. Yani şirket olarak. Bu yüzden bir dayanışma fonumuz var. Kaza yapan kurye ortaklarımıza beş yüz liralık Kapıda hediye çeki veriyoruz. Yemek siparişlerinde geçerli.'],
      [N, 'Beş yüz lira. Yemek siparişi. Kolun kırıldı, sana kurye çağırman için hediye çeki veriyorlar. Bir başka kurye gelecek, sana yemek getirecek. Senin parasını ödediğin bir sistemle.'],
      [N, 'Annen bir şey söylemiyor. Sadece Burak’a bakıyor. Burak’ın gözleri bir an kayıyor, kapıya, sonra tablete.'],
      [N, 'Annen çeke bakıyor. Sonra Burak’a. Sonra tekrar çeke. “Hediye çeki” diyor. “Benim oğluma, kızıma, kendi bindiği motordan düşünce, başkasının motoruyla yemek getirtmek için. Siz bunu kendiniz mi düşündünüz, yoksa toplantı mı yaptınız?”'],
      [N, 'Burak gülümsemeye çalışıyor. Başaramıyor. Toplantı odasının camının arkasında koridordaki birkaç çalışan durmuş, kulaklıklarını çıkarmış. İzliyorlar. Bir tanesi telefonunu kaldırıyor, sonra indiriyor.'],
      ['burak', 'Bir de, şey, şu Kaptan Kurye konusu. Teklif bugün sona eriyor. Ama sizin durumunuzu düşünerek uzatabiliriz. İyileşince. Kaptanlar sahada değil, masada çalışır. Kol gerekmiyor.'],
      [N, 'Burak sana masa başı bir iş teklif ediyor. Grubu izlemek. Kolun alçıdayken. Annenin önünde.'],
      [N, 'Telefonunda kırk iki dakikalık bir kayıt var. Aile Toplantısı. Burak’ın sesi. İsimler. Teklif. Şimdi burada, annenin önünde, bir şey daha kaydedebilirsin.', 'burak_kayit'],
      [N, 'Kapıcık bandajlı ekran görüntüsünü gruba atmıştın. Dün gece bir haber sitesi aradı. Burak bunu biliyor mu? Gözlerine bakıyorsun. Biliyor.', 'kapida_paylas']],
      ipucu: 'Beş yüz liralık bir çek, uzatılmış bir teklif ve annenin gözleri. Bu masada aldığın şey seni bağlar, reddettiğin şey seni başka bir yere bağlar.',
      choices: [
        { t: 'Çeki al. “Teşekkürler.” Annenin gözüne bakma.', to: 'f4', set: 'fon_al', guven: { puan: +2, anne: -1, cemo: -1 } },
        { t: '“Çekinizi kendinize sipariş verin Burak Bey. Afiyet olsun.”', to: 'f4', set: 'fon_ret', guven: { anne: +1, cemo: +1, puan: -1 } },
        { t: 'Telefonu masaya koy, kayıt açık. “Madde on dördü bir daha okur musunuz?”', to: 'f4', set: 'fon_kayit', guven: { cemo: +2, puan: -2 }, adim: 'k6_hak.kayit' }] },

    f4: { set: 'ev', on: ['anne', 'cemo', 'nazmi', 'tuba'], lines: [
      [N, 'Çeki alıyorsun. Ekranında bir kod beliriyor. Annen kalkıyor, kapıya yürüyor, durmadan. Asansörde hiç konuşmuyor. Yirmi iki kat. Hiç.', 'fon_al'],
      [N, 'Burak bir an ne diyeceğini bilemiyor. Annen ayağa kalkıyor. Kapıdan çıkarken durup duvara bakıyor. “Biz bir aileyiz” yazısına. Hırkasının koluyla bir yeri siliyor. “Leke kalmış” diyor. Çıkıyor.', 'fon_ret'],
      [N, 'Burak telefona bakıyor. Kırmızı kayıt düğmesi. Yüzü bembeyaz. “Bu yasal değil” diyor. Annen “Kolumu kırmak yasal mı?” diyor. Burak madde on dördü okumuyor. Toplantıyı bitiriyor. Kayıt üç dakika kırk saniye.', 'fon_kayit'],
      [N, 'Akşam sekiz. Feriköy. Ev ilk defa bu kadar kalabalık. Cemo, Nazmi Usta, Tuba. Ellerinde poşetler, tencereler, bir kristal küre daha.'],
      [N, 'Nazmi Usta mutfağa giriyor, annenin ocağına bakıyor, “Müsaadenle bacım” diyor ve bir tencere mercimeği ocağa koyuyor. Annen ilk defa birinin mutfağına girmesine izin veriyor.'],
      [N, 'Tuba salonun ortasında annene burç yorumu yapıyor. Annen “Benim burcum yok” diyor. Tuba “Herkesin burcu var teyze” diyor. Annen “Benim yok” diyor. Tuba ilk defa bir tartışmayı kaybediyor.'],
      ['anne', 'Perşembeyi sabah bana sırasıyla anlattı. Saat saat. Hemşire raporu gibi. Ben yazdım, Cemo’ya verdim.', 'g6_sira_tam'],
      ['anne', 'Perşembeyi sabah anlattı ama karıştırdı. Kafası çarpmış, kızmayın. Sırasını ben koydum.', 'g6_sira_karisik'],
      [N, 'Nazmi Usta mercimeği karıştırırken annene dönüyor. “Bacım” diyor, “bu evin beyi fırıncı Osman değil miydi? Ergenekon’daki fırın?” Annen kaşığı bırakıyor. “Nereden bildin?” Nazmi Usta gülüyor. “Otuz yıl. Her sabah ekmeğimi o verirdi. Sıcak sıcak. Bir tane de fazladan koyardı. Lokantanın kedisine derdi.”'],
      [N, 'Annen bir şey diyemiyor. Babanın adı bu evde iki yıldır çok az geçiyor. Şimdi bir aşçının ağzından, bir mercimek tenceresinin üstünden geçiyor. Sıcak, fırından yeni çıkmış gibi.'],
      ['nazmi', 'Osman Usta bir kere bana dedi ki: “Benim çocuk okuyacak Nazmi. Mühendis olacak. Ben ekmek yaparım, o köprü yapar.” Ben de bunu unutmadım.'],
      [N, 'Annen sana bakıyor. Sen tabağına bakıyorsun. Köprü. Burak da köprü demişti. Babanın köprüsü başka bir köprüydü.'],
      [N, 'Cemo babanın koltuğunun yanında ayakta duruyor. Oturmuyor. Annen “Otur evladım” diyor. Cemo bakıyor koltuğa, hırkaya. “Bu kimin” diye soruyor. Annen “Rahmetlinin” diyor. Cemo yere oturuyor. Koltuğun dibine.'],
      ['cemo', 'Kardeşim, iki haber var. Bir: cuma eylemini ertelettik. Gelecek cuma. Senin kolun yüzünden değil, merak etme. Kapıcık’ın bandajı yüzünden. Her yerde. Üç gazete aradı. Bütün İstanbul’daki kuryeler duydu. Gelecek cuma beş yüz kişiyiz.'],
      ['cemo', 'İyi ki ertelemişiz. Burak cuma sekize üç kat bonus koymuş, tahtayı sen gördün. Gelecek cuma saati biz söyleriz, son dakikada.', 'g6_karsi_bonus'],
      [N, 'Cemo telefonunu çıkarıp gösteriyor. Bir haber sitesi. Başlık: “Kolu kırılan kuryeye bandajlı emoji: Platform şirketinden tepki çeken mesaj.” Altında senin ekran görüntün. Ya da Ali’ninki. İkisi aynı zaten.'],
      [N, 'Haberin altında yorumlar. Biri yazmış: “Ben de hasta bakıcıyım, bize de aynı mesajı atıyorlar, sadece emoji yok.” Annen telefona eğilip okuyor. “Bu ben olabilirdim” diyor. “Ama ben yorum yazmam.”'],
      ['cemo', 'İki. O motor. Biberonlu. Ben dün gece onun evinin önünden geçtim. Kasımpaşa’da. Motor kapının önündeydi. Biberon çıkartması da. Volkan’ın.'],
      [N, 'Oda susuyor. Nazmi Usta kepçeyi elinde tutuyor ama vurmuyor. Tuba burç kitabını kapatıyor.'],
      ['cemo', 'Volkan iyi çocuk. Ben ona yıllarca çay ısmarladım. İlk kaskını ben aldım ona. Bilmiyor. Eminim bilmiyor. Zarf diyorlar, evrak diyorlar. Ama bilmemesi bir şeyi değiştirmiyor. O kapıyı çalan oydu.'],
      [N, 'Bu iş şu an üç yol ayrımında. Volkan’la yüzleşmek, polise gitmek, ya da Cemo’nun Volkan’ı bulup konuşması. Her biri Volkan’ın bebeğine, Saadet Hanım’ın bileziklerine ve bu odadaki insanlara başka bir şey yapacak.']],
      ipucu: 'Bir dostun bilmeden yaptığı şey, bir yabancının bilerek yaptığından daha ağırdır. Kimin konuşacağı, Volkan’ın bundan sonra kime güveneceğini belirler.',
      choices: [
        { t: '“Ben konuşacağım onunla. Yüz yüze. Yarın.”', to: 'f5', set: 'volkan_yuzles', guven: { cemo: +1 } },
        { t: '“Polise gidelim. Volkan’ın da polise ihtiyacı var, bilmiyor ama.”', to: 'f5', set: 'volkan_polis', guven: { anne: +1, saadet: +1 } },
        { t: '“Abi sen konuş. Seni dinler. Ben dinlemez.”', to: 'f5', set: 'volkan_cemo', guven: { cemo: +2 } }] },

    f5: { tel: { ad: 'Saadet Hanım', tur: 'dm' }, set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Cemo başını sallıyor. “Tamam” diyor. “Ama ben de yakında olacağım. Bir köşede. Volkan sinirlenince motoruna biner, gider. Biri yolunu kesmeli.”', 'volkan_yuzles'],
      [N, 'Nazmi Usta kepçeyi bir kere vuruyor. “Karakolda Hülya Komiser var” diyor. “Dolandırıcılık masasında. Benim kurye çorbamı yirmi yıldır içer. Pazartesi gidin.”', 'volkan_polis'],
      [N, 'Cemo uzun süre sessiz kalıyor. Sonra “Peki” diyor. “Ben konuşurum. Ama sen de dinle. Telefonu açık tutarım.” Cemo konuşmayı zor bir iş olarak görüyor. İlk defa.', 'volkan_cemo'],
      [N, 'Gece on bir. Herkes gitti. Annen bulaşıkları yıkıyor, tek elinle sen kuruluyorsun. Bardaklar. Biri kırılıyor. İkiniz de bakıyorsunuz. Annen “Olur” diyor. “Kırılır.”'],
      [N, 'Annen pencereyi açıyor. Feriköy’ün gece sesi içeri doluyor. Bir köpek, bir televizyon, bir motor. Annen motoru duyunca bir an başını çeviriyor. Bu hafta her motor sesi ona sen gibi gelmiş. Kim bilir kaç gece.'],
      [N, 'Telefonun titriyor. Saadet Hanım. Bu sefer büyük harflerle değil. Normal harflerle. Biri yazmış onun için.'],
      [N, '“Evladım, ben Cengiz. Halamın yeğeni. Halamın telefonundan yazıyorum. İstanbul’a geldim. Halam iyi olduğunu söylüyor. Kaza yapmışsınız, geçmiş olsun. Halam size teşekkür etmemi istedi.”', 'cengiz_ulasti'],
      [N, '“Evladım, ben Cengiz. Halamın yeğeni. Komşu teyze beni aradı, apar topar geldim. Halam iyi olduğunu söylüyor. Kaza yapmışsınız, geçmiş olsun. Halam size teşekkür etmemi istedi.”', '!cengiz_ulasti'],
      [N, 'Bir mesaj daha: “Halam abartıyor diye düşünüyordum. Ama komşu bir savcıdan, bir zarftan bahsetti. Halam inkâr ediyor. Siz bir şey biliyor musunuz? Pazar akşamı Ankara’ya dönüyorum.”'],
      [N, 'Sonra bir mesaj daha. Büyük harflerle. Bu sefer Saadet Hanım’ın kendisi.'],
      [N, '“CENGİZ’E SÖYLEME. SAVCI BEY ARADI. GÖREVLİ DÜN GELDİ AMA AÇMADIM. SAVCI BEY KIZMADI. DEDİ Kİ OPERASYON BİR HAFTA ERTELENDİ, KOMŞU DİKKAT ÇEKMİŞ. GELECEK PERŞEMBE. CENGİZ BİLİRSE HER ŞEY BOZULUR. SEN BENİM TEK SIRDAŞIMSIN.”'],
      [N, 'Operasyon ertelendi. Komşu dikkat çekmiş. Dolandırıcılar bigudili teyzeyi biliyor. Komşuyu biliyorlarsa daha neyi biliyorlar? Belki kuryeyi de. Belki seni de.'],
      [N, 'Saadet Hanım parayı ve bilezikleri hâlâ gardırobun üst rafında tutuyor. Bir hafta daha. Dolandırıcı acele etmiyor. Sabırlı bir adam. Sabırlı ve kibar.'],
      [N, 'Gardırobun üst rafı. Çarşafların arası. Saadet Hanım her gece bilezikleri sayıyor. Yirmi dokuz. Bir hafta daha sayacak. Belki sonra bir daha hiç saymayacak. Belki saymaya devam edecek. Bu, perşembe saat üçe bağlı.'],
      [N, 'Annen havluyu katlıyor, sana bakıyor. Ekranı görmüyor ama yüzünü görüyor. “Kim” diyor. “Saadet Hanım” diyorsun. Annen başını sallıyor. “Sırdaşın” diyor. Duvardan okumuş gibi.']],
      ipucu: 'Bir yeğen Ankara’dan gelmiş, bir teyze sırrını sana emanet etmiş. Hangisine sadık kalırsan, öbürü bir şey kaybeder; ama belki ikisi de bir şey kazanır.',
      choices: [
        { t: 'Cengiz’e yaz: “Halanız dolandırılıyor. Pazar dönmeyin. Konuşalım.”', to: 'f6', set: 'cengiz_soyle', guven: { saadet: -2, anne: +1 } },
        { t: 'Cengiz’e yaz: “Geçmiş olsun dileğiniz için teşekkürler.” Bu kadar.', to: 'f6', set: 'cengiz_sakla', guven: { saadet: +1 } },
        { t: 'Saadet Hanım’a yaz: “Cengiz Bey’e siz söyleyin. Ben yanınızdayım. Yarın gelirim.”', to: 'f6', set: 'cengiz_ikna', guven: { saadet: +1 } }] },

    f6: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Cengiz cevap yazmıyor. On dakika. Sonra: “Halam beni odadan çıkardı. Telefonunu aldı. Ağlıyor. Siz ne yaptınız?” Sonra Saadet Hanım’ın numarası çevrimdışı oluyor.', 'cengiz_soyle'],
      [N, 'Cengiz bir başparmak resmi yolluyor. Bu kadar. Ankara’dan gelen bir başparmak. Pazar akşamı otobüse binecek. Saadet Hanım’ın sırrı yerinde duruyor. Gardırobun üst rafında.', 'cengiz_sakla'],
      [N, 'Saadet Hanım cevap yazıyor: “YARIN GEL. CENGİZ ÇAY SEVER. BEN DE SÖYLEMEYİ BİLMİYORUM. SEN BAŞLARSIN, BEN DEVAM EDERİM.” Kırk yıllık öğretmen, bir öğrenciden ders almaya hazır.', 'cengiz_ikna'],
      [N, 'Telefonu masaya bırakıyorsun. Ekran kararıyor. Kararan ekranda alçılı kolunun yansıması. Bir de arkanda, salonda, babanın koltuğu. Hırka hâlâ annenin omzunda değil, koltukta. Ama yeri değişmiş. Birisi onu katlamış.'],
      [N, 'Annen mutfak masasına oturuyor. Önüne iki bardak çay koyuyor. Babanın sandalyesi masanın altında. Annen sandalyeyi çekip oturmanı istiyor. Babanın sandalyesine.'],
      ['anne', 'Otur oraya. Baban otursaydı ne derdi, bilmiyorum. Ben bilmiyorum, sen de bilmiyorsun. O yüzden ikimiz konuşacağız.'],
      [N, 'Babanın sandalyesine oturuyorsun. Sandalye biraz yüksek. Baban uzun boyluydu. Ayakların yere tam değmiyor.'],
      ['anne', 'Okul. Baharda kaydın siliniyor. Dört ay var. Bir de altı hafta alçı. Altı hafta motor yok. Para yok. Ben de işten çıkarıldım, ofisten. Hastanedeki işim duruyor, o da yeter de artmaz.'],
      [N, 'Annen çayını karıştırıyor. Kaşık bardağın kenarına çarpmıyor. Bu evde ilk defa bir kaşık sessizce dönüyor.'],
      ['anne', 'Ben senin yaşındayken terzi olmak istedim. Annem dedi ki terzilik iş değil, evlen. Evlendim. Babanla. Sonra dikiş yaptım yine, evde, gizli gizli, sen makinenin altında uyurken. Sonra hastane. Yirmi yıl. Kimse bana ne istediğimi sormadı.'],
      [N, 'Annen bunu ilk defa anlatıyor. Terzi. Senin hiç bilmediğin bir anne. Yirmi iki yaşında, bir dikiş makinesinin başında, gizli gizli.'],
      ['anne', 'Sen ne istiyorsun? Ben sana ne istediğimi hep söyledim. Sen bana hiç söylemedin. Söyle bir kere.'],
      [N, 'Annen bu soruyu hiç sormamıştı. Dört ay. Yirmi iki yıl. Hep o söylerdi: kaskını tak, aklını tak, ders çalış. Şimdi soruyor. Bir çay bardağının üstünden.'],
      [N, 'Kafanın içinde bir sürü şey var. Bir devre şeması, “her sistem en zayıf bağlantısı kadar güçlüdür.” Cemo’nun haritası. Nazmi Usta’nın telefon defteri. Saadet Hanım’ın gardırobu. Bir de Fıstık, çekicide, ön çatalı eğri.']],
      ipucu: 'Annen ilk defa ne istediğini soruyor. Cevabın bugün bir söz, baharda bir kayıt olacak; sezonun sonunda nereye yürüyeceğini de etkileyecek.',
      choices: [
        { t: '“Baharda okula dönmek istiyorum anne. Gerçekten.”', to: 'f7', set: 'okul_don', guven: { anne: +2 } },
        { t: '“Çalışmak istiyorum. Ama böyle değil. Başka türlü.”', to: 'f7', set: 'okul_calis', guven: { anne: +1, cemo: +1 } },
        { t: '“Bilmiyorum anne. İlk defa gerçekten bilmiyorum.”', to: 'f7', set: 'okul_bilmiyorum', guven: { anne: +1 } }] },

    f7: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen gözlerini kapatıyor. Bir nefes. Sonra açıyor. “Tamam” diyor. “O zaman dört ay. Dört ayda bu borçları biz bitiririz. Sen de bir şey okursun. Kolunla okuyamazsın ama gözünle okursun.”', 'okul_don'],
      [N, 'Annen kaşlarını kaldırıyor. “Başka türlü nasıl?” Anlatıyorsun. Nazmi Usta’nın telefon defteri. Cemo’nun haritası. Komisyonsuz, mahallenin kuryeleri. Annen dinliyor. “Mühendis gibi konuştun” diyor. “Baban duysa gülerdi. Sonra destek olurdu.”', 'okul_calis'],
      [N, 'Annen başını sallıyor. “Bilmemek de bir cevap” diyor. “Ben senin yaşında her şeyi biliyordum. Hepsi yanlış çıktı.” Çayını içiyor. “Sen bilmeyerek başla. Belki doğru çıkar.”', 'okul_bilmiyorum'],
      [N, 'Gece yarısı. Annen yatıyor. Sen odanda, tavana bakıyorsun. Alçılı kolun yastığın üstünde. Kaşınıyor. Alçı her zaman en olmadık yerden kaşınır.'],
      [N, 'Kalkıp masana gidiyorsun. Tek elle bilgisayarı açıyorsun. Dört aydır açmadığın bir klasör: “Algoritmalar ve Veri Yapıları.” İkinci sınıfın en sevdiğin dersi. Hoca derste demişti: “Her algoritma birinin kararıdır. Kod sadece o kararı saklar.”'],
      [N, 'Kapıda’nın puan sistemi kimin kararı? Burak’ın mı, Burak’ın müdürünün mü, yoksa bir tablonun mu? Klasörü kapatıyorsun. Ama masaüstünde bırakıyorsun. Çöpe atmıyorsun.'],
      [N, 'Telefon titriyor. Bir mesaj. Kayıtlı olmayan bir numaradan değil. Kayıtlı bir numaradan. Volkan.'],
      [N, '“Uyudun mu?” Sonra: “Kazanı duydum. Geçmiş olsun.” Sonra: “Cemo bugün evimin önünden geçmiş. Komşu söyledi. Neden?”'],
      [N, 'Sonra bir mesaj daha. Uzun. Yazım hataları dolu. Elleri titriyor belli.'],
      [N, '“Bak. Perşembe Kurtuluşta bir kapıya gittim. Açılmadı. Kanaldan dediler ki komşu polisi aramış, sen git dediler. Sonra bugün kanaldan bir mesaj geldi. Yanlış kişiye güvenmişiz diyorlar. Seni soruyorlar. Senin adını. Neden senin adını biliyorlar? Ne oluyor? Ben bir şey bilmiyorum. Yemin ederim bilmiyorum.”'],
      [N, 'Senin adını biliyorlar. Dolandırıcılar. Saadet Hanım’ın telefonundan mı? Komşudan mı? Bankanın önünde çektiğin fotoğraftan mı? Kimden?'],
      [N, 'Volkan bir mesaj daha atıyor. Tek kelime: “Kapındayım.” Saat on iki on yedi. Mesaj iki dakika önce gelmiş. İki dakika önce Volkan merdivenleri çıkıyormuş.'],
      [N, 'Annenin odasından ses yok. Annen bugün yirmi yılda ilk defa bir nöbete hayır dedi, ilk defa bir müdürün karşısına oturdu, ilk defa babanın sandalyesini sana verdi. Şimdi uyuyor. Derin.'],
      [N, 'Kapının zili çalıyor. Gece yarısı. Bir kere. Uzun.']],
      sure: 8,
      ipucu: 'Gece yarısı bir zil ve bir mesaj. Kapıyı açmak, telefonu açmak ya da hiçbirini açmamak; her biri yarın sabahın nasıl başlayacağını belirler.',
      choices: [
        { t: 'Kalk, kapıya git. Delikten bak.', to: 'f8', set: 'gece_kapi', guven: { cemo: +1 } },
        { t: 'Volkan’ı ara. Şimdi. “Kapıdaki sen misin?”', to: 'f8', set: 'gece_telefon' },
        { t: 'Hiçbirini açma. Annenin kapısının önünde dur. Bekle.', to: 'f8', set: 'gece_sus', guven: { anne: +1 }, varsayilan: true }] },

    f8: { set: 'ev', mood: 'gece', on: ['volkan'], lines: [
      [N, 'Kapının deliğinden bakıyorsun. Merdiven otomatiği yanık. Kapının önünde biri. Kırmızı ceket, sırılsıklam. Elleri ceplerinde. Başı önde. Volkan.', 'gece_kapi'],
      [N, 'Volkan’ı arıyorsun. Kapının arkasında bir telefon çalıyor. Senin kapının arkasında. Volkan açıyor. “Kapıdayım” diyor. Sesi titriyor. “Aç. Lütfen.”', 'gece_telefon'],
      [N, 'Annenin kapısının önünde duruyorsun. Zil bir kere daha çalıyor. Sonra kapının altından bir kâğıt kayıyor. Islak. El yazısı. “Volkan. Konuşmamız lazım. Merdivende bekliyorum.”', 'gece_sus'],
      [N, 'Alçılı kolunla kilidi açmak iki deneme sürüyor. Zincir, sonra kilit. Saadet Hanım’ın kapısı gibi. Bu şehirde herkesin kapısında bir zincir var artık.'],
      [N, 'Kapıyı açıyorsun. Volkan merdivenin basamağında oturuyor. Kaskı yanında. Kırmızı ceketin yakası kalkmış. Yüzü bembeyaz.'],
      ['volkan', 'Esra’ya söyleyemedim. Kimseye söyleyemedim. Kanaldaki adam bugün bir fotoğraf yolladı. Senin fotoğrafın. Bankanın önünde. Kaskınla. Dedi ki “Bu kim? Bu kişi operasyonu bozuyor.”'],
      ['volkan', 'Operasyon. Ne operasyonu? Ben evrak taşıyorum. Değil mi? Söyle bana. Ben evrak taşıyorum, değil mi?'],
      [N, 'Volkan’ın kırmızı ceketinin göğsünde “Süper Kurye” rozeti. Rozetin iğnesi eğrilmiş, yamuk duruyor. Volkan rozeti düzeltmeye çalışıyor. Elleri titriyor. Düzelmiyor.'],
      [N, 'Volkan sana bakıyor. Gözleri kırmızı. Bir cevap bekliyor. Bebeğinin burnunun ona benzediğini söyleyen adam. Biberon çıkartmalı motor. Perşembe saat iki kırk, bir kapı, üç zil.'],
      ['volkan', 'Bak, nasıl başladı anlatayım. Bir ilan. Telegram’da bir kurye grubunda. “Esnek saat, yüksek kazanç, sadece güvenilir kuryeler.” Bir numaraya yazdım. Kimseyi görmedim. Bir ses mesajı geldi. Kibar bir ses. “Hukuk bürosuyuz” dedi.'],
      ['volkan', 'Para hep başka bir isimden geliyor. Her seferinde başka bir isim. Ben sordum, dediler “müvekkillerimizin hesabı.” Ben de sustum. Esra’nın sezaryeni. Bebek odası. Mavi boya.'],
      [N, 'Volkan cebinden telefonunu çıkarıyor. Ekran kilidini açıyor, sonra kapatıyor. Açıyor, kapatıyor. Telefonda bir şey var ve onu sana göstermeye hazır değil. Henüz.'],
      [N, 'Merdivenin otomatiği sönüyor. Karanlıkta ikiniz. Volkan’ın nefesi. Bir de uzakta, Feriköy’ün bir yerinde, bir kurye motoru geçiyor.']],
      son: true,
      gelecek: 'Gelecek bölüm: Kırmızı Ceket. Bir merdivende söylenen doğru, bir Telegram kanalının içindekiler ve Şişli’de bir karakolda kurye çorbası içen bir komiser. Dolandırıcılar artık senin yüzünü biliyor. Ve gelecek perşembeye altı gün var.' }
  }
};
