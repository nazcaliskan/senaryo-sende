import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Demli Mesai · Sezonluk dizi · Bölüm 10 (sezon finali): "Kim Önce Söylerse"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ev (sabah), resmi_daire (tapu müdürlüğü, 10.00), ofis (Demlik, 11.00), iskele (sonlar).
// Okunan önceki bayraklar: mulakat_evet / mulakat_hayir / mulakat_belki, baba_gonder / baba_birlikte, mektup_affet, abi_firsat / abi_yuzles,
//   sunum_sen / sunum_defne / sunum_birlikte, kapanis_kus / kapanis_kum / kapanis_bardak, cem_kayit / cem_ret, nurten_soyle, kose_evet,
//   pazar_*, plan_selma, tuzak_yok, eski_sizinti, roportaj_*. Deliller: kanarya; ya da kupa + turnike (Tolga'yı kanıtla suçlamak için).
// Bu bölümün bayrakları: al_bardak / al_cizim / al_kap; tapu_git / kavanoz_git; yol_kaan / yol_arda / yol_defne;
//   isim_tolga / isim_kaan / isim_bekle / isim_yok; zayif_israr / zayif_birak; iki_kelime_ben / iki_kelime_takim / iki_kelime_nurten;
//   cay_lokum / cay_sepet / cay_brif.

export const cast = {};

export const bolum10 = {
  start: 'z0',
  nodes: {
    z0: { set: 'ev', bolum: 'Bölüm 10 · Kim Önce Söylerse', on: ['anne', 'baba'], lines: [
      [N, 'Saat onda bir kapı, saat on birde bir oda; ikisinin arası Kurtuluş’tan Karaköy’e kırk dakika. Ve bu sabah mutfak masasında babanın adına gelmiş bir zarf var. Takvim bugün iyice abartmış.'],
      [N, 'Saat yedi ve mutfakta çaydanlık, tıpkı ilk günün sabahı gibi ıslık çalıyor. Ama annen bu sabah ocağın başında değil; masada oturuyor, önünde iki zarf.'],
      [N, 'İki ay önce bu mutfaktan çantanda bir kitapla çıkmıştın. Bugün çantanda bir USB bellek var; içinde otuz sekiz sayfa, bir kapanış karesi ve iki ayın bütün geceleri.'],
      [N, 'Zarflardan biri tapu müdürlüğünün antetli zarfı: mülakat, saat on. Öbürü yeni, ince, köşesinde bir dergi logosu olan bir zarf; babanın adına.'],
      [N, 'Babanın çizimlerini dergiye kırlangıçlı pulla sen postalamıştın. Baban zarfı açmış, elindeki kâğıdı okuyor, bir daha okuyor; bıyığının altındaki gülümseme bu sefer saklanmayı reddediyor.', 'baba_gonder'],
      [N, 'Babanla birlikte çizdiğiniz sayfayı annen zarfa koymuştu. Baban zarfı açmış; kâğıtta “Recep ve çocuğu. Gelecek sayıda.” yazıyor. Annen kırk bir yıllık bir gülüşle gülüyor.', 'baba_birlikte'],
      [N, 'Baban zarfı açmamış; dergi logosuyla masada duruyor. “Akşam açarız” diyor. “Bugün senin günün.”', '!baba_gonder'],
      ['baba', 'Altmış altı yaşında bir postacının ilk çizimi. Bir dergide. Kırk bir yıl sonra. Kuşlarım çantadan çıktı.'],
      [N, 'Baban zarftaki mektubu sana uzatıyor. İki satır: “Çizgileriniz kırk yıl beklemiş gibi. Gelecek sayıda bir sayfa sizin.” Altında bir imza var ve babanın parmağı imzanın üstünde duruyor.', 'baba_gonder'],
      [N, 'Annen babanın elini tutuyor. Zarfın gecesinden beri ellerini hep böyle tutuyorlar; sofrada, televizyonun önünde, balkonda.', 'mektup_affet'],
      ['anne', 'Bugün. Saat on, saat on bir. Ben bir şey demiyorum. Bu sefer gerçekten. Ama yanına bir şey al. Boş gitme. Kim olursan ol, boş gitme.'],
      [N, 'Baban zarfı katlayıp kırk yıl mektup taşımış gömleğinin cebine koyuyor. Sonra kalkıp çaydanlığı ocaktan alıyor, üç bardak dolduruyor ve kendi bardağına bir şeker atıyor; annen bakıyor ama bir şey demiyor. Bu sabah her şey serbest, şeker bile.'],
      [N, 'Mutfağın penceresi açık; annen açmış. Dışarıdan simitçinin sesi, bir çöp kamyonunun homurtusu ve karşı balkondan bir radyo geliyor. Çay dışarıyı da içine almalı; Feride Hanım’ın dedesinin cümlesi bu mutfakta da geçerli.'],
      [N, 'Masada üç şey var: iki aydır masanda duran Feride Hanım’ın ince belli bardağı; babanın kırk yıllık karikatürü, çantasından kuşlar uçan postacı; bir de içinde altı biber dolması olan, kapağında sarı kâğıt yapıştırılmış annenin saklama kabı.'],
      [N, 'Çantana yalnızca biri sığacak; içinde zaten bir USB bellek, bir KPSS kitabı ve bir tapu zarfı var. Çantan iki ayda epey kilo almış.']],
      ipucu: 'Yanına aldığın şey, bugün bir odada eline gelecek. Hangisi seninle konuşursa.',
      choices: [
        { t: 'Feride Hanım’ın bardağını al.', to: 'z0b', set: 'al_bardak', guven: { kaan: +1 } },
        { t: 'Babanın karikatürünü al.', to: 'z0b', set: 'al_cizim', guven: { anne: +1 } },
        { t: 'Annenin saklama kabını al.', to: 'z0b', set: 'al_kap', guven: { anne: +1 } }] },

    z0b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Hangisini aldıysan ötekiler masada kalıyor ve annen onları toplamıyor. “Akşam burada olurlar” diyor. “Sen de.”'],
      [N, 'Bardağı bir peçeteye sarıp çantaya koyuyorsun. Annen izliyor. “Cam kırılır” diyor. “Kırılmaz” diyorsun. Annen gülümsüyor. “Kırılırsa yapıştırırsın” diyor; bunu kimden duyduğunu bilmeden.', 'al_bardak'],
      [N, 'Karikatürü katlayıp çantanın iç cebine koyuyorsun. Baban bunu görüyor ama bir şey demiyor; gazetesini önce ortadan, sonra köşeden katlıyor. Gözleri ıslak.', 'al_cizim'],
      [N, 'Saklama kabını ilk gün gibi çantanın sapına asıyorsun. Annen kapağın üstündeki kâğıda ekliyor: “Hepsini ye. Kimseye verme.” Altına da küçük harflerle: “Ya da ver.”', 'al_kap'],
      [N, 'Kapıda ayakkabını bağlıyorsun. Annen bakıyor, ama bu sefer eğilmiyor; bağcığını sen bağlıyorsun. Küçük bir adım ayakkabı için, büyük bir adım anne için.'],
      [N, 'Mülakata gideceğini söylemiştin ve annen bunu hatırlıyor; ama bu sabah bir şey söylemiyor. “Kapıyı sen seç” demişti; bekliyor.', 'mulakat_evet'],
      [N, 'Mülakata gitmeyeceğini söylemiştin. Annen bileğindeki saati çeviriyor; on. Bir şey söylemiyor.', 'mulakat_hayir'],
      [N, 'Kimseye bir şey söylememiştin ve annen de sormuyor. Kapı aralık, merdiven boşluğundan bir çocuk sesi geliyor.', 'mulakat_belki'],
      [N, 'Merdivenden inerken her kattan bir ses geliyor: birinci katta bir bebek, ikinci katta bir süpürge, zemin katta kapıcının radyosu. İki ay önce bu merdivenden bir kitapla inmiştin; bugün içinde iki ayın bütün ağırlığı olan bir çantayla iniyorsun.'],
      [N, 'Merdivenin son basamağında durup bir nefes alıyorsun. İki ay, bir maaş, bir kavanoz.'],
      [N, 'Kapının önünde bir an duruyorsun. Yukarıdan, balkondan annenin sesi geliyor: “Kimseye verme!” Hemen arkasından babanın sesi: “Ver istersen!” Gülüyorsun ve kapı arkandan kapanıyor.'],
      [N, 'Apartmanın kapısında kapıcının kedisi iki ay önceki gibi oturmuş, sana bakıyor. Saat dokuz on. Metro iki yöne gidiyor: biri tapuya, biri Karaköy’e.']],
      ipucu: 'İki kapı. Bir saat ara. Annen kapıyı kapatmayacağına söz verdi. Hangisinden geçeceğini yalnızca sen bileceksin.',
      choices: [
        { t: 'Önce tapuya. Saat on. Sonra koşarım.', to: 'z1', set: 'tapu_git', guven: { anne: +1 } },
        { t: 'Doğrudan Karaköy’e. Kavanoz’a.', to: 'z2', set: 'kavanoz_git', guven: { kaan: +1 } }] },

    z1: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Tapu müdürlüğünün floresan ışıklı koridorunda numaratör kırmızı rakamlarla 112’yi gösteriyor. Duvardaki saat hâlâ sekizde duruyor; burada zamanın bile kadrosu var, kıpırdamıyor.'],
      [N, 'Annen koridorda, plastik bir sandalyede oturuyor; söylemeden gelmiş. Seni görünce kalkıyor, bir şey demiyor, yalnızca saçını bir kez düzeltiyor.'],
      [N, 'Annenin yanındaki sandalyede kravatı sıkı, ayakkabıları parlak dayın oturuyor. Seni görünce kalkıp omzuna vuruyor. “Aferin” diyor. “Doğru kapı.” Annen ona bakıyor ama bir şey demiyor.'],
      [N, 'Hayati Bey’in odası: bayrak, ahşap masa ve takvim bu sefer doğru ayda. Hayati Bey ilk kez ayağa kalkıp elini uzatıyor.'],
      [N, 'Hayati Bey’in masasında ince belli, tavşan kanı bir çay bardağı duruyor ve bir an aklına Feride Hanım’ın bardağı geliyor. Bütün bardaklar birbirine benziyor; bekleyenler başka.'],
      ['dayi', 'Hayati Bey, bizim yeğen. Söylemiştim. Gönlü devlette.'],
      [N, 'Dayın bunu kapının eşiğinden söyleyip geri çekiliyor. Hayati Bey hafifçe gülümsüyor. “Gönlü nerede, kendisi söyler” diyor.'],
      [N, 'Sorular geliyor: okul, bölüm, neden devlet. Cevaplıyorsun; saat on yirmi, on otuz. Hayati Bey dosyasına yazıp duruyor. Telefonun cebinde titriyor; bir, iki, üç.'],
      [N, 'Hayati Bey bir soru daha soruyor: “Beş yıl sonra kendinizi nerede görüyorsunuz?” Cevabını düşünürken pencereden dışarı bakıyorsun: bir martı, bir çatı, bir anten. Karaköy buradan görünmüyor.'],
      [N, 'On kırkta telefonun dördüncü kez titriyor. Hayati Bey kaşlarını kaldırıyor. “Açın” diyor. Açıyorsun; Defne.'],
      ['defne', 'Neredesin? Cem geldi. Feride Hanım geldi. Tolga havalimanından geliyor, yirmi dakikası var. Kaan burada, Selma izin verdi. Herkes burada. Sen yoksun.'],
      [N, 'Hayati Bey gözlüğünün üstünden seni izliyor. Kapının camında annenin silueti var; koridorda, ayakta.'],
      ['dayi', 'Kızım, oğlum, ne oluyor? Hayati Bey bekliyor!'],
      [N, 'Dayın kravatı sıkı, kapıdan başını uzatmış; annen onu kolundan tutup geri çekiyor ve kapı kapanıyor. Hayati Bey hafifçe gülüyor; belli ki bu filmi daha önce izlemiş.'],
      ['dayi', 'Ablacığım, bırak, ben...'],
      [N, 'Annenin alçak ama net sesi koridordan geliyor: “Necmi. Sus. Bu sefer kapıyı o seçecek.”']],
      ipucu: 'Bir kapıdan girdin. Şimdi içeride mi kalacaksın, yoksa koşacak mısın? İkisinin de bir bedeli, ikisinin de bir hayatı var.',
      choices: [
        { t: 'Telefonu kapat. “Devam edelim Hayati Bey.” Mülakatı bitir.', to: 'e_memur', set: 'tapu_bitir', guven: { anne: +2 } },
        { t: '“Özür dilerim Hayati Bey. Gitmem lazım.” Kalk, koş.', to: 'z1b', set: 'tapu_kos', guven: { kaan: +1 } }] },

    z1b: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Hayati Bey başını sallıyor. “Kızım da öyle kalkmıştı” diyor. “Berlin.” Kapıyı sana kendisi açıyor.'],
      [N, 'Koridordaki annen seni görünce ne olduğunu anlıyor ve çantasından katlanmış bir taksi parası çıkarıyor. “Koş” diyor. “Kapıyı ben kapatmıyorum. Sen açıyorsun. Koş.”'],
      [N, 'Dayın koridorun ucunda, kravatını gevşetmiş. Seni görünce bir şey söyleyecek oluyor, sonra annene bakıp yarım bir selamla elini kaldırıyor. “Git” diyor, kendine şaşırarak. “Git bakalım reklamcı.”'],
      [N, 'Merdivenden inip sokağa çıkıyorsun ve bir taksiye atlıyorsun: Kurtuluş’tan Karaköy’e. Saat on kırk iki.'],
      [N, 'Taksinin camından Kurtuluş’un sokakları geçiyor: bir terzi dükkânı, bir fırın, bir postane ve postanenin önünde sepetinde mektuplarla bir bisiklet. Babanın kırk yılı bir anda camın önünden kayıp gidiyor.'],
      [N, 'Taksi Tarlabaşı’nda trafiğe takılıyor ve şoför radyoyu açıyor; başka bir markanın çay reklamı çalıyor. Gülüyorsun. Şoför aynadan bakıyor. “Yetişeceğiz” diyor. “Ben yirmi yıldır bu yollarda herkese yetiştim.” Şoförün özgüveni trafikten büyük.'],
      [N, 'Telefonuna Kaan’dan bir mesaj düşüyor: “Feride geldi. Cem geldi. Tolga havalimanından çıktı. Bekliyoruz. Seni.” Taksi köprüye çıkıyor ve Haliç altında parlıyor.'],
      [N, 'Karaköy, hanın kapısı, seksen altı basamak. Koşuyorsun. Kırk üçüncü basamakta, ilk maaşın geldiği basamakta nefes almak için duruyorsun; sonra kalanını ikişer ikişer çıkıyorsun.']],
      next: 'z2y' },

    z2: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Metroda saat dokuz kırk, Karaköy’de dokuz elli beş, sonra seksen altı basamak. Dördüncü katın mavi kapısında Defne termosuyla bekliyor.'],
      ['defne', 'Geldin. Biliyordum. Bilmiyordum. Gel. Bir saat. Bir provası daha.'],
      [N, 'Ofis bu sabah başka bir ofis: masalar silinmiş, pencereler açılmış, kavanozun camı parlatılmış. Selma Hanım terliklerini yenilemiş, bordo kadife; Nurten Abla saçını yaptırmış. Kimse bundan söz etmiyor ama herkes fark etmiş.'],
      [N, 'Tolga’nın masası boş, kupası yok, plaketi tozlu ve yerinde. Masanın üstünde dün akşamdan kalma bir simit poşeti duruyor; içinde katılaşmış bir simit, kimse dokunmamış.'],
      [N, 'Defne’yle Demlik’te bir saat boyunca sunumu baştan sona bir kez daha geçiyorsunuz; Brif yazıcının üstünden sizi izliyor. Nurten Abla boynundaki anahtarla çekmecesini açıp kendi şifresiyle kalın kâğıda tek kopyayı basıyor.'],
      [N, 'İlk cümleyi Defne, ikincisini sen söylüyorsun; sonra tersten. Sonra Defne susuyor ve sen bütün sunumu tek başına anlatıyorsun, ardından Defne tek başına. Bir ara Brif yazıcıdan inip Defne’nin klavyesine basıyor ve ekrana bir satır harf yazılıyor; gülüyorsunuz ve gerginlik bir an dağılıyor. Kedinin de bir sunum fikri var belli ki.'],
      [N, 'Kaan dokuzu çeyrek geçe geliyor; ofise girmesi bugün serbest. Kapıda durup sana bakıyor, başını sallıyor ama tek kelime söylemiyor. Masasına gidip çekmecesini açıyor, bir şey alıp cebine koyuyor.'],
      [N, 'Saat on buçukta telefonun bir kez titriyor; tapu müdürlüğünün numarası. Açmıyorsun. Ardından annenden bir mesaj düşüyor: “Hayati Bey’e ben söyledim. Kapı açık, dedi. Koş.”']],
      next: 'z2y' },

    z2y: { set: 'ofis', on: ['kaan', 'arda', 'defne'], lines: [
      [N, 'Son dakikalar. Telefonunda üç isim var. Kaan Demlik’in kapısında, izninin son gününde, siyah ceketiyle; Arda aşağıda, kafenin arkasında yanan turuncu bir ışık; Defne yanında, termosunu sıkıyor.'],
      [N, 'Pazar akşamı Kaan’la iskeledeydin ve bardağında tek bir kelime vardı: “Yarın.” Yarın bugün oldu.', 'pazar_kaan'],
      [N, 'Pazar akşamı Arda’yla simit yemiştin; hanın altında turuncu bir ışık yanıyordu. Bu sabah da yanıyor.', 'pazar_arda'],
      [N, 'Pazar akşamı Defne’yle balıkçıya sunum yapmıştınız; ilk müşteriniz beş dakika beklemişti.', 'pazar_defne'],
      [N, 'Pazar akşamını balkonda annenle babanla, üçünüz birlikte geçirmiştin; babanın kuşları hâlâ aklında.', 'pazar_aile'],
      [N, 'Sabah tapuya gittin, Hayati Bey’in odasında bir saat geçirdin. Şimdi bu koridorda, nefes nefese, ceketinin yakası yamuk duruyorsun; Defne bir kez, tıpkı annen gibi düzeltiyor.', 'tapu_kos'],
      [N, 'Sabah doğrudan buraya geldin ve bir saatlik provanın sesi hâlâ kulağında; her cümle yerli yerinde, her nefes sayılmış.', 'kavanoz_git'],
      [N, 'Demlik’e girmeden önce bir kişiye tek bir cümle söyleyebilirsin; odaya onunla gireceksin.']],
      ipucu: 'Odaya girmeden önceki son cümle, odanın içinde kulağında olacak.',
      choices: [
        { t: 'Kaan’a: “Kırmızı kalemin yanında mı?”', to: 'z2n', set: 'yol_kaan', guven: { kaan: +1 } },
        { t: 'Arda’ya mesaj: “Işığı açık tut.”', to: 'z2n', set: 'yol_arda', guven: { arda: +1 } },
        { t: 'Defne’nin elini tut: “Ortak.”', to: 'z2n', set: 'yol_defne', guven: { defne: +1 } }] },

    z2n: { set: 'ofis', on: ['nurten', 'selma'], lines: [
      [N, 'Kapının yanında Nurten Abla duruyor; elinde kalın kâğıda basılmış tek kopyanın olduğu bir dosya, boynundaki zincirde anahtar. Seni görünce dosyayı göğsüne bastırıyor.'],
      ['nurten', 'Kendi şifremle bastım. Kendi adımla. Yirmi altı yılda ilk kez yazıcı benim adımı bildi. Ben bir şey demiyorum. Ama elim titredi.'],
      [N, 'Nurten Abla gözlüklerini burnunun ucuna indiriyor. Dosyanın kapağında kendi el yazısıyla küçük bir not var: “Yalınkat. Doğru yazıldı. Kontrol ettim. N.”'],
      [N, 'Kavanozdan çıkan kâğıdı Feride Hanım’ın önünde söyleyecekti; söz vermişti. Elleri dosya yüzünden değil, bu yüzden titriyor.', 'nurten_soyle'],
      [N, 'Selma Hanım bordo terlikleriyle odasından çıkıp kavanozun önünde duruyor. Elini içine sokup bir kâğıt çekiyor, okuyor, gülümsüyor ve kâğıdı sana uzatıyor.'],
      [N, 'Kâğıtta yuvarlak, düzgün bir el yazısı var; annenin el yazısı. Perşembe günü kavanoza attığı kâğıt bu: “Kapıyı kapatmayacağım.”', 'anne_selma'],
      [N, 'Kâğıtta Selma Hanım’ın yeşil mürekkebiyle tek bir kelime var: “Bekle.” Altında: “Ama çok değil.”', '!anne_selma'],
      ['selma', 'Saat on bir. İçeri girdiğimizde ben bir şey söylemeyeceğim. Bu oda bugün senin. Yirmi beş yıldır ilk kez kavanoz bir stajyerin elinde.'],
      [N, 'Demlik’in camlı kapısı açık; içeriden çay kokusu ve pahalı, keskin bir parfüm geliyor. Cem Parlak gelmiş.']],
      next: 'z3' },

    z3: { set: 'ofis', on: ['feride', 'selma', 'cem', 'kaan', 'defne', 'nurten'], lines: [
      [N, 'Kaan cebinden kırmızı keçeli kalemi çıkarıp gösteriyor; kayıp sanılan kalem. “Bugün için” diyor.', 'yol_kaan'],
      [N, 'Arda’nın cevabı üç saniyede geliyor: bir fotoğraf. Pencerenin önünde turuncu bir masa; ışık açık.', 'yol_arda'],
      [N, 'Defne elini sıkıyor. “Ortak” diyor ve termosunu masaya koyuyor; ilk kez bir toplantıda termossuz oturacak.', 'yol_defne'],
      [N, 'Demlik, saat on bir. Yuvarlak masanın ortasında demlik ve on iki ince belli bardak. Feride Hanım lacivert ceketi ve iri saatiyle başköşede; yanında terlikleriyle Selma Hanım.'],
      [N, 'Pencereden Haliç görünüyor; pazartesi sabahı gri ve sakin. Köprüde oltalar var, bir vapur iskeleye yanaşıyor, halatlar atılıyor, iskele sallanıyor; tıpkı ilk günün sabahı gibi. Bu şehirde bir şey hiç değişmiyor, bir şey her gün değişiyor.'],
      [N, 'Masanın öbür yanında açık gri takımı ve parlak ayakkabılarıyla Cem Parlak oturuyor; arkasında iki genç var, biri Defne’nin kuzeni Ozan. Ozan Defne’ye değil, yere bakıyor.'],
      [N, 'Kapının yanında Kaan ayakta; Nurten Abla elinde kalın kâğıda basılmış tek kopyayla duruyor. Hasır sepette on dört telefon var.'],
      [N, 'Feride Hanım bardağını kokluyor ama bir şey söylemiyor. Cem Parlak telefonunu sepete koymak istememişti; Selma Hanım terlikleriyle sepetin önünde dikilince koydu. Kavanoz tarihinde ilk kez bir patron, bir çift terliğe yenildi.'],
      [N, 'Brif yazıcının üstünde, gözleri açık. Bütün sabah uyumadı; odanın havası onu da tetikte tutuyor.'],
      [N, 'Kapı açılıyor ve Tolga giriyor: saçı dağınık, gözleri uykusuz, elinde bir valiz ve bir kupa, sırtında yamalı dirsekli ceket. “Kusura bakmayın” diyor. “Milano’dan.” Kimse bir şey demiyor. Tolga kupasını masaya kulpu sana dönük koyuyor.'],
      [N, 'Feride Hanım çaydan bir yudum alıp bardağı tabağına bırakıyor ve cam ince bir ses çıkarıyor. Bütün oda bu sesi duyuyor; bir başlangıç zili gibi.'],
      ['feride', 'İki ajans. Bir fikir. Bir yazım hatası. Bir kapanış. Cuma günü Cem Bey bana “eski bir dostumuz” dedi. Bugün bir isim istiyorum. Sonra sunumları dinleyeceğim. İsim olmadan dinlemem.'],
      ['cem', 'Feride Hanım, iki ajans aynı şeyi düşünmüş. Olur böyle şeyler. Çay herkesin. Bekleyiş herkesin. Kimse kimseden bir şey almadı.'],
      [N, 'Cem Parlak sana cuma gecesi kafede bıraktığı kartvizit gibi parlak ve soğuk bir bakışla bakıyor.', 'cem_ret'],
      [N, 'Cem Parlak sana bakıyor ve bir an bakışını kaçırıyor. Cuma gecesi söyledikleri senin telefonunda; bunu biliyor.', 'cem_kayit'],
      [N, 'Kanaryayı Selma Hanım’la birlikte kurmamıştınız, ama Selma Hanım biliyor; yüzünde sınav sonucunu önceden bilen bir öğretmenin sabrı var.', 'plan_selma'],
      [N, 'Selma Hanım’a her şeyi anlatmıştınız. Selma Hanım gözlüğünü burnuna indirip sana bakıyor; “Söyle” der gibi.', 'plan_selma'],
      [N, 'Tolga’ya bir şans vermiştin: “Kendin söyle abi.” Tolga sana bakıyor ve bir şey bekliyor. Senin sessizliğini mi?', 'abi_firsat'],
      [N, 'Kaan kapının yanında, bir adım bile atmıyor. Ama gözleri sende; ilk günkü gibi kâğıda değil, sana bakan gözler.'],
      [N, 'Defne yanında. Masanın altında ayağı bu sefer sallanmıyor, sabit; elleri dizlerinin üstünde, açık.'],
      [N, 'Herkes sana dönüyor. Selma Hanım’ın dediği gibi: o ismi ya sen söyleyeceksin ya da o. Feride Hanım bekliyor.']],
      ipucu: 'Bir isim, ancak arkasında duran kanıt kadar ağırdır. Bazen en doğru şey ismi söylemek; bazen birine kendi ismini söyleme fırsatı vermek. Yanlış isim ise geri alınmaz.',
      choices: [
        { t: '“Tolga.” Elindekileri masaya koy.', to: 'z4', set: 'isim_tolga' },
        { t: '“Kaan. Dosya onun bilgisayarındaydı. Levent’e o gitti.”', to: 'e_yanlis', set: 'isim_kaan', guven: { kaan: -3 } },
        { t: 'Bir şey söyleme. Tolga’ya bak. Bekle.', to: 'z5', set: 'isim_bekle', if: 'abi_firsat' },
        { t: '“İsim vermeyeceğim. Sunumu yapalım. Fikir kendini anlatsın.”', to: 'z7', set: 'isim_yok' }] },

    z4: { route: [['delil_kanarya', 'z4k'], ['delil_kupa', 'z4b'], ['', 'z4z']] },
    z4b: { route: [['delil_turnike', 'z4k'], ['', 'z4z']] },

    z4k: { set: 'ofis', on: ['feride', 'cem', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Telefonunu açıp kanıtları masanın ortasına, demliğin yanına birer birer koyuyorsun.'],
      [N, 'Yalnıkat: basılı üçüncü sürümün hatası; sızan şey bir kâğıttı.'],
      [N, 'Yazıcı kaydı: perşembe, 19.42, misafir kullanıcı, beş kopya. Dört istenmişti.', 'delil_yazici_kaydi'],
      [N, 'Turnike: Tolga 19.50’de çıktı, ama puantaja 22.00’ye kadar yazdı. Dosya Parlak’ın klasörüne 20.31’de yüklendi.', 'delil_turnike'],
      [N, 'Kupa: Parlak’ın Kaynak_K klasöründeki on sekizinci fotoğraf. Sızan sayfaların yanında, köşede: “...EN İYİ ABİSİ.” Kulpta yapıştırıcı izi; masanın üstündeki kupa.', 'delil_kupa'],
      [N, 'Kanarya: dört kapanış ve C yalnızca Tolga’ya verildi. Parlak’ın cuma günü Feride Hanım’a gösterdiği son kare: “Beşinci dakika senin.” C.', 'delil_kanarya'],
      [N, 'Her yudum bir mola: Kaan’ın çekmecesinde reddedilmiş bir cümle, üç ay sonra Parlak’ın reklamında.', 'eski_sizinti'],
      [N, 'Cuma gecesi kafede kaydettiğin ses; herkesin önünde, masanın üstünde Cem Parlak’ın sesi: “Tolga ucuzdur. Bir okul taksiti, bir bilet, on yıllık bir sessizlik.”', 'cem_kayit'],
      ['nurten', 'Bir de bu. On yıl önce kavanoza ben attım. Bir bardak yeter. Benim el yazım. Ben bir şey demiyorum. Bu sefer diyorum.', 'nurten_soyle'],
      [N, 'Her kanıt masaya kondukça Feride Hanım’ın yüzünde bir şey yerine oturuyor. Selma Hanım ne bir şey yazıyor ne bir şey söylüyor; yalnızca halının üstünde terliklerini birbirine yaklaştırıyor.'],
      [N, 'Demlik susuyor. Cem Parlak avukatını aramak için ayağa kalkıp telefonunu arıyor; telefonu kapıdaki sepette. Terliklerin intikamı. Ozan başını kaldırıp Defne’ye “özür dilerim” der gibi bakıyor.'],
      [N, 'Tolga kıpırdamıyor. Sonra kupasını kulpundan alıyor; kulp dayanıyor.'],
      [N, 'Defne’nin eli senin elinde; ne zaman tuttuğunu bilmiyorsun, sıkıyor. Kuzeni Ozan kapıda, ama Defne ona değil sana bakıyor.'],
      [N, 'Tolga kupaya, kırmızı harflere bakıyor: dünyanın en iyi abisi. Bir an acı ve kısa bir gülümseme beliriyor, sonra kupayı kulpu kendine dönük biçimde demliğin yanına bırakıyor.'],
      ['tolga', 'Doğru. Hepsi doğru. Kâğıdı ben bastım, fotoğrafladım, yolladım. On yıl önce de. Nurten’in kâğıdı da. Selma’nın fikri de. Cem bana bir bilet aldı; kızımı gördüm. Yalnızca bunun için değil. Hızlı olan kazanır sandım. Ben hiç kazanmadım. Özür dilerim, Nurten. Defne, senin adını kullandım. Çırak... sana söyleyecek bir şey bulamıyorum.'],
      ['feride', 'Cem Bey. Bu odadan çıkabilirsiniz. Yalınkat Parlak’la çalışmayacak. Bugün değil, hiçbir zaman.'],
      [N, 'Cem Parlak bir şey söyleyecek gibi oluyor, ama Feride Hanım altmış yıllık bir markanın eliyle onu susturuyor. Ozan da kalkıyor; Defne’nin yanından geçerken bir an durup yalnızca “Bayramda” diyor. Defne başını sallıyor.'],
      [N, 'Tolga oturduğu yerde kalıyor, Milano etiketli valizi ayağının dibinde. Kimse ona bakmıyor; ya da herkes bakıyor. Nurten Abla bir lokumu masanın üstünden ona doğru itiyor; Tolga lokuma bakıyor ama almıyor, ses çıkarmadan ağlıyor.'],
      ['selma', 'Tolga. Sonra konuşacağız. Ben ve sen. On yıl önceki gibi. Şimdi bırak, çocuklar sunsun.'],
      [N, 'Cem Parlak kapıda sepetten telefonunu alırken Brif yazıcının üstünden ona tıslıyor; sekiz yıldır kimseye tıslamayan kedi. Kedinin kararı da kesin.']],
      next: 'z6' },

    z4z: { set: 'ofis', on: ['feride', 'cem', 'tolga', 'selma'], lines: [
      [N, 'Telefonunu açıyorsun: Yalnıkat, belki bir yazıcı kaydı, bir şüphe, bir his. Ama yan yana koyunca ortaya çıkan şey bir masa, bir abi ve bir tahmin.'],
      [N, 'Kanıtların bir yere varıyor ama sonuna varmıyor. Feride Hanım’ın kaşları kalkıyor; Selma Hanım gözlüğünü burnunun ucunda tutup bir şey daha bekliyor. Gelmiyor.'],
      [N, 'Tolga üzgün üzgün başını iki yana sallıyor. “Çırak” diyor. “Bu ofiste herkes o yazıcıyı kullanır. Misafir şifresi 1907; Nurten herkese söyler.”'],
      ['cem', 'Feride Hanım, görüyorsunuz. Kanıt yok. Bir stajyerin hevesi var. Kavanoz kendi içinde birini arıyor, bulamayınca en yaşlısını seçiyor.'],
      ['selma', 'Kanıt. Bu odada kanıtsız bir isim kavanoza bile atılmaz.'],
      [N, 'Feride Hanım sana bakıp bekliyor. Kaan kapının yanında gözlerini kapatmış.'],
      [N, 'Defne masanın altında elini dizine koyup bir kez sıkıyor; bırak der gibi, ya da devam et. Defne’nin eli iki şeyi birden söyleyebilir.'],
      [N, 'Tolga kupasını yine gövdesinden tutuyor; kulpundan değil.']],
      ipucu: 'Bir ismi kanıtsız tutmak, onu bir taşa çevirir. Bırakmak bir yenilgi değil; bazen tek doğru hamle.',
      choices: [
        { t: '“Ben biliyorum. O.” Israr et.', to: 'e_yanlis', set: 'zayif_israr', guven: { kaan: -1 } },
        { t: '“Haklısınız. Geri alıyorum. Sunumu yapalım.”', to: 'z7', set: 'zayif_birak', guven: { defne: +1 } }] },

    z5: { set: 'ofis', on: ['feride', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Bir şey söylemiyorsun, Tolga’ya bakıyorsun. Saniyeler geçiyor; Feride Hanım’ın saati tıkırdıyor, Cem Parlak gülümsüyor, Tolga kupasına bakıyor.'],
      [N, 'Perşembe gecesi lambanın altında “Pazartesi kendin söyle abi” demiştin ve Tolga “Bilmiyorum” demişti. Şimdi biliyor.'],
      ['tolga', 'Ben söyleyeceğim. Çırak söylemesin. Benim. Kâğıdı ben bastım. Beş kopya. Beşincisini fotoğrafladım, Cem’e yolladım. Kapanışı da ben yolladım. On yıl önce Nurten’in kâğıdını da ben aldım. Cem bunu biliyordu. Bilet aldı. Kızımı gördüm. Ama bu benim. Kimse beni zorlamadı.'],
      [N, 'Tolga konuşurken kupasını kulpundan tutuyor ve sesi titremiyor. On dört yıl boyunca başkalarının cümlelerini güzelleştirmiş bir metin yazarının sesi, ilk kez kendi cümlesini söylüyor.'],
      [N, 'Feride Hanım bir süre gözlerini kapatıp açıyor. “Bunu sizden duymak istiyordum” diyor Tolga’ya. “Başkasından değil.”'],
      [N, 'Nurten Abla sessizce ağlıyor. Selma Hanım gözlüğünü masaya bırakıp bir an elini Tolga’nın elinin üstüne koyuyor.'],
      ['feride', 'Cem Bey. Çıkabilirsiniz. Yalınkat Parlak’la çalışmayacak.'],
      [N, 'Cem Parlak bir an Tolga’ya bakıyor. “Sen hep aynısın” diyor alçak sesle. Tolga başını kaldırıyor. “Hayır” diyor. “Bugün değil.”'],
      [N, 'Cem Parlak çıkıyor. Tolga kupasını kulpundan tutarak ayağa kalkıyor. “Selma” diyor. “İstifam masanda olacak.” Kapıda sana dönüyor. “Sen iyi bir çıraksın. Bunu benden iyi yaptın: bekledin.”']],
      next: 'z6' },

    z6: { set: 'ofis', on: ['feride', 'selma', 'defne', 'kaan', 'nurten'], lines: [
      [N, 'Tolga valizini alıp kapıya yürüyor ve kapıda durup önce Selma Hanım’a, sonra Nurten Abla’ya, sonra sana bakıyor. Kupasını kulpu sana dönük biçimde masada bırakıyor. “Burada kalsın” diyor. “Bir gün Elif gelip alır.”'],
      [N, 'Oda boşalıyor ve yeniden doluyor. Selma Hanım bardakları tazeliyor, Feride Hanım arkasına yaslanıyor. “Şimdi” diyor. “Dinliyorum.”'],
      [N, 'Sen başlıyorsun: ilk iki kelime, sonra Kadıköy, kum saati, on iki yabancı. Kendi sesin Demlik’in camlarında yankılanıyor.', 'sunum_sen'],
      [N, 'Defne başlıyor ve sesi titremiyor. İlk sayfada iki kelime var, senin kelimelerin; Defne bunu herkesin önünde söylüyor: “Bu iki kelime benim değil.”', 'sunum_defne'],
      [N, 'İkiniz birlikte başlıyorsunuz; bir cümleyi sen başlatıyorsun, Defne bitiriyor, sonra tersi. Selma Hanım bir sevinecek, bir sinirlenecek demişti; yalnızca seviniyor.', 'sunum_birlikte'],
      [N, 'Ekranda Kadıköy ve Kemal Amca’nın zarları: “Ömrüm beklemekle geçti.” Feride Hanım’ın dudakları kıpırdıyor.', 'roportaj_tavla'],
      [N, 'Ekranda Kadıköy; kaykaylı Ece beşinci dakikada annesini arıyor. Feride Hanım sepetteki telefonunu hatırlıyor.', 'roportaj_kaykay'],
      [N, 'Ekranda Kadıköy; kavga eden çift beşinci dakikada el ele. Feride Hanım gülümsüyor.', 'roportaj_cift'],
      [N, 'Sunumun ortasında bir an duruyorsun; kelime aklından uçmuş ve Demlik susuyor. Defne bir şey demiyor, seni bekliyor; Kaan kapıda kıpırdamıyor. Kelime geri geliyor: beklemek. Devam ediyorsun.'],
      [N, 'Kapanış: bir çay bardağının ağzından kuşlar uçuyor; babanın kırk yıllık çizgisi. “Bekleyen kuşlarını salar.” Feride Hanım gözlüğünü çıkarıyor.', 'kapanis_kus'],
      [N, 'Kapanış: ters bir kum saati, son kum tanesi yukarı süzülüyor. “Beklediğin zaman senindir.” Kaan kapının yanında gülümsüyor.', 'kapanis_kum'],
      [N, 'Kapanış: boş, ince belli bir bardak. “Bir bardak yeter.” Altında küçük harflerle bir ad: Nurten. Nurten Abla ağzını eliyle kapatıyor.', 'kapanis_bardak'],
      [N, 'Cem Parlak’ın sandalyesi boş; ya da hiç boşalmadı da Cem Parlak arkasına yaslanmış, kollarını kavuşturmuş, dinlemiyormuş gibi dinliyor. Her iki durumda da bu odada artık onun bir sözü yok.'],
      [N, 'Feride Hanım’ın kalemi masada duruyor; bir kez bile not almadı. Dinledi; gözlerini bir an bile ekrandan ayırmadan, bir dedenin penceresinden bakar gibi.'],
      [N, 'Kapanış karesi bu sabah da sizindi, çünkü cuma günü Parlak’ın gösterdiği C bir kanaryaydı.', '!tuzak_yok'],
      [N, 'Sunum yirmi dakika sürüyor. Telefonlar sepette olduğu için kimse telefonuna bakmıyor; kimse saatine de bakmıyor, Feride Hanım bile. Selma Hanım’ın terlikleri halının üstünde yan yana, kıpırdamadan duruyor.'],
      [N, 'Son sayfada demlikten masaya bir yudum çay dökülüyor; Defne mi döktü, sen mi, kimse hatırlamıyor, kimse de silmiyor. Masada tavşan kanı bir halka kalıyor; on yıl sonra birinin bulacağı bir kâğıdın üstündeki gibi.'],
      [N, 'Feride Hanım bir süre bir şey söylemiyor. Bardağını kaldırıp kokluyor, sonra sana dönüyor.'],
      ['feride', 'Bir şey soracağım. İlk gün de sormuştum: sorusu olan var mı? Şimdi ben soruyorum. Bu iki kelime. Demini bekle. Kimin?']],
      ipucu: 'Bu sorunun cevabı, iki ay boyunca bir fikrin kime ait olduğunu söyleyecek. Ama belki asıl söyleyeceği, senin kim olduğun.',
      choices: [
        { t: '“Benim. İlk gün sizin bardağınıza bakarken aklıma geldi.”', to: 'z6b', set: 'iki_kelime_ben', guven: { kaan: +1 } },
        { t: '“Takımın. Ben ilk ikisini söyledim; kalanını herkes.”', to: 'z6b', set: 'iki_kelime_takim', guven: { defne: +1 } },
        { t: '“Bir bardağın. Nurten Abla’nın on yıl önceki bardağının.”', to: 'z6b', set: 'iki_kelime_nurten', guven: { anne: +1 } }] },

    z6b: { set: 'ofis', on: ['feride', 'selma', 'kaan', 'defne'], lines: [
      [N, 'Cevabın Demlik’in camlarında yankılanıyor. Feride Hanım bir süre susuyor, sonra gözlerini kapatıyor; ilk gün birinin gözlerini kapatmasını istediği gibi.'],
      [N, 'Feride Hanım gülümsüyor ve gözlerinin kenarındaki kırışıklıklar geri geliyor. “Bardak” diyor. “Bardağı saklamışsın.” Çantandan peçeteye sarılı, sapasağlam bardağı çıkarıyorsun.', 'al_bardak'],
      [N, 'Feride Hanım babanın karikatürünü soruyor. Çantandan çıkarıp uzatıyorsun ve Feride Hanım uzun uzun bakıyor. “Bunu çerçeveletip fabrikaya asacağım” diyor. “Rize’de. Dedemin penceresinin yanına.” Baban bunu duyunca bıyığı yerinden oynayacak.', 'al_cizim'],
      [N, 'Feride Hanım çantanın sapındaki saklama kabını görüyor. “O ne?” diyor. Kabı açıyorsun: altı dolma. Feride Hanım bir tane alıyor, “Biri kimseye” yazan kâğıda bakıyor ve gülüyor. Annenin dolması, büyük bir müşteriyi daha fethetti.', 'al_kap'],
      ['feride', 'Kavanoz. Yalınkat sizinle. İki yıl. Sözleşme yarın.'],
      [N, 'Demlik bir an susuyor. Sonra Nurten Abla’nın hesap makinesi gürültüyle yere düşüyor ve herkes gülüyor. Defne sana sarılıyor, Selma Hanım terliklerini çıkarıp çıplak ayakla halıya basıyor.'],
      [N, 'Kaan kapının yanında ilk kez herkesin önünde, saklamadan gülüyor. Kırmızı kalemi cebinden çıkarıp bir kadeh gibi havaya kaldırıyor; Nurten Abla gülerek bağırıyor: “Ofiste kırmızı kalem yok!”'],
      [N, 'Pencerenin pervazına bir martı konup içeri bakıyor. Selma Hanım pencereyi açıyor ve martı uçmuyor; Haliç’in havası Demlik’e doluyor. Çay dışarıyı da içine almalı.'],
      ['selma', 'Kadro. Bunu konuşacağız. Ama önce bir şey söyleyeceğim: bugün bu odada kimin fikri olduğu değil, kimin beklediği önemliydi. Sen bekledin.'],
      [N, 'Nurten Abla mutfaktaki kırık ocağa yeni bir demlik koyuyor; herkese, Feride Hanım’a, Selma Hanım’a, kapıda bekleyen Kaan’a ve kendi kupasına. Kupanın üstündeki kızının fotoğrafı ışıkta parlıyor.'],
      [N, 'Feride Hanım giderken kapıda durup sana dönüyor. “Bardağı sakla” diyor yine. “Bir şeyin başı oldu. Sonunu sen yazacaksın.”'],
      [N, 'Saat bir ve herkes dağılıyor. Kaan ceketi omzunda kapının yanında; pencereden aşağıda, hanın altında turuncu bir ışık yanıyor. Selma Hanım’ın masasında üstünde adın yazılı kadro bordrosu bekliyor.'],
      [N, 'Defne yanına geliyor ama “Ne yapacaksın?” demiyor; içinde ıhlamur olan termosunu uzatıyor. Bir yudum alıyorsun, Defne termosu geri alıp kapağını kapatıyor ve sana bakıyor. “Hangisi olursa” diyor. “Ortak.”'],
      [N, 'Telefonunda annenden bir mesaj var: “Bitti mi?” Altında babandan, ilk kez kendi telefonundan, kocaman harflerle: “KUŞLAR NASIL?” Baban büyük harf tuşunu keşfetmiş ve bırakmaya niyeti yok.'],
      [N, 'Bir yol seçmen gerekiyor; bugünün akşamı için, belki daha uzun bir şey için.']],
      ipucu: 'Bir kadro, bir kalem, bir masa. Hangisine yürürsen orası evin olur. Ama yalnızca gerçekten yakın olduğun birinin kapısı açılır.',
      choices: [
        { t: 'Kaan’ın yanına git. İskeleye.', to: 'e_kalem', set: 'son_kaan', if: 'kaan>=4' },
        { t: 'Aşağı in. Arda’nın turuncu masasına.', to: 'e_kose', set: 'son_arda', if: 'arda>=4' },
        { t: 'Selma Hanım’ın masasına git. Kadroyu kabul et.', to: 'e_sahne', set: 'son_kadro' }] },

    z7: { set: 'ofis', on: ['feride', 'cem', 'selma', 'nurten'], lines: [
      [N, 'Kanıtsız bir ismi geri aldın. Cem Parlak kazandığını sanarak gülümsüyor, Tolga başını eğmiş. Selma Hanım sana bakıyor; kızgın değil, bir şey öğrenmiş gibi.', 'zayif_birak'],
      [N, 'İsim vermedin. Selma Hanım’ın kaşları bir milim kalkıp iniyor; Feride Hanım’ın gözleri merakla sende.', 'isim_yok'],
      [N, 'İsim yok. Feride Hanım kaşlarını kaldırıyor. “Peki” diyor. “Bakalım.” Cem Parlak arkasına yaslanıp gülümsüyor.'],
      [N, 'Defne dizüstünü projektöre bağlıyor ve ilk sayfa açılıyor: iki kelime. Tam o anda ekran kararıyor. Projektörün kablosu yazıcının yanından geçiyormuş; Brif kabloya dolanmış, çekmiş ve yazıcının sıcağına geri kaçmış. Kavanoz’un en kıdemli çalışanı sabotajı da üstlenmiş.'],
      [N, 'Brif yazıcının üstünde kuyruğunu toplamış, size bakıyor. Bu suçlu bir kedinin bakışı değil; sekiz yıldır bu ofiste olan her şeyi görmüş bir kedinin bakışı.'],
      [N, 'Ekran yok; Selma Hanım’ın kuralı yüzünden kâğıt da yok. Nurten Abla’nın tek kopyası bile kapıda, sepetin yanında, bir kahve lekesinin altında. Cem Parlak gülüyor, Feride Hanım saatine bakıyor.'],
      [N, 'Defne sana bakıyor; gözlerinde panik değil, bir soru var: ortak, ne yapıyoruz? Kaan kapının yanında bir adım atıyor, sonra duruyor; bu senin odan.'],
      [N, 'Tolga masanın ucunda, kupası önünde; gözleri sende ama bir şey söylemiyor. Bugün kimse ona bir şey söylemedi; kimse bir isim söylemedi.'],
      [N, 'Feride Hanım saatine bir daha bakıyor, Cem Parlak ayağa kalkmaya hazırlanıyor. Bir saniye, iki. Kafanda kavanozun içindeki o ilk not dönüyor: “Kimse okumayacak. Ya da herkes okuyacak.”'],
      [N, 'Elinde ne var? Bir masa, on iki bardak, bir demlik, bir hasır sepet. Bir de Nurten Abla’nın masasında bir lokum kutusu.']],
      ipucu: 'Bir sunum bazen ekranda değil, masada olur. Elindeki en küçük şey, en büyük cümleyi kurabilir.',
      choices: [
        { t: 'Lokum kutusunu al. Masanın ortasına koy. Çay doldur.', to: 'e_cay', set: 'cay_lokum', guven: { anne: +1 } },
        { t: 'Hasır sepeti al. “Telefonlarınızı da koyun. Cem Bey, sizinki de.”', to: 'e_cay', set: 'cay_sepet', guven: { defne: +1 } },
        { t: 'Brif’i yazıcıdan al, masaya koy. “Beş dakika. Kedi bile bekliyor.”', to: 'e_cay', set: 'cay_brif', guven: { kaan: +1 } }] },

    ...sonlar
  }
};
