import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// İlk Maaş · Sezonluk dizi · Bölüm 10 (sezon finali): "Büyük Sunum"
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
    z0: { set: 'ev', bolum: 'Bölüm 10 · Büyük Sunum', on: ['anne', 'baba'], lines: [
      [N, 'Saat onda bir kapı, saat on birde bir oda. İkisinin arası Kurtuluş’tan Karaköy’e kırk dakika. Ve bu sabah, mutfak masasında, babanın adına gelmiş bir zarf.'],
      [N, 'Saat yedi. Mutfakta çaydanlık ıslık çalıyor. İlk günün sabahı gibi. Ama bu sabah annen ocağın başında değil; masada oturuyor, önünde iki zarf.'],
      [N, 'İki ay önce bu mutfakta bir kitap vardı çantanda. Bugün çantanda bir USB bellek var; içinde otuz sekiz sayfa, bir kapanış karesi, iki ayın bütün geceleri.'],
      [N, 'Biri tapu müdürlüğünün antetli zarfı. Mülakat, saat on. Öbürü yeni, ince, köşesinde bir dergi logosu. Babanın adına.'],
      [N, 'Babanın çizimlerini dergiye sen postalamıştın, kırlangıçlı pulla. Baban zarfı açmış. Elinde bir kâğıt, okuyor, bir daha okuyor. Bıyığının altındaki gülümseme bu sefer saklanmıyor.', 'baba_gonder'],
      [N, 'Babanla birlikte çizdiğiniz sayfayı annen zarfa koymuştu. Baban zarfı açmış. “Recep ve çocuğu” diyor kâğıt. “Gelecek sayıda.” Annen gülüyor; kırk bir yıllık bir gülüş.', 'baba_birlikte'],
      [N, 'Baban zarfı açmamış. Masada duruyor, dergi logosuyla. “Akşam açarız” diyor. “Bugün senin günün.”', '!baba_gonder'],
      ['baba', 'Altmış altı yaşında bir postacının ilk çizimi. Bir dergide. Kırk bir yıl sonra. Kuşlarım çantadan çıktı.'],
      [N, 'Baban zarftaki mektubu sana uzatıyor. İki satır: “Çizgileriniz kırk yıl beklemiş gibi. Gelecek sayıda bir sayfa sizin.” Altında bir imza. Babanın parmağı imzanın üstünde.', 'baba_gonder'],
      [N, 'Annen babanın elini tutuyor. Zarfın gecesinden beri ellerini böyle tutuyorlar; sofrada, televizyonun önünde, balkonda.', 'mektup_affet'],
      ['anne', 'Bugün. Saat on, saat on bir. Ben bir şey demiyorum. Bu sefer gerçekten. Ama yanına bir şey al. Boş gitme. Kim olursan ol, boş gitme.'],
      [N, 'Baban zarfı katlayıp gömleğinin cebine koyuyor; kırk yıl mektup taşımış bir cebe. Sonra kalkıp çaydanlığı ocaktan alıyor, üç bardak dolduruyor. Kendi bardağına bir şeker atıyor; annen bakıyor, bir şey demiyor. Bu sabah her şey serbest.'],
      [N, 'Mutfağın penceresi açık. Annen açmış. Dışarıdan simitçinin sesi, bir çöp kamyonunun homurtusu, karşı balkondan bir radyo. Çay dışarıyı da içine almalı. Feride Hanım’ın dedesinin cümlesi bu mutfakta da geçerli.'],
      [N, 'Masada üç şey var. Feride Hanım’ın ince belli bardağı; iki aydır masanda. Babanın kırk yıllık karikatürü; çantasından kuşlar uçan postacı. Annenin saklama kabı; içinde altı biber dolması, kapağında sarı bir kâğıt.'],
      [N, 'Çantana yalnızca biri sığacak; çantanın içinde zaten bir USB bellek, bir KPSS kitabı, bir tapu zarfı var. Çantan iki ayda ağırlaştı.']],
      ipucu: 'Yanına aldığın şey, bugün bir odada eline gelecek. Hangisi seninle konuşursa.',
      choices: [
        { t: 'Feride Hanım’ın bardağını al.', to: 'z0b', set: 'al_bardak', guven: { kaan: +1 } },
        { t: 'Babanın karikatürünü al.', to: 'z0b', set: 'al_cizim', guven: { anne: +1 } },
        { t: 'Annenin saklama kabını al.', to: 'z0b', set: 'al_kap', guven: { anne: +1 } }] },

    z0b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Hangisini aldıysan, ötekiler masada kalıyor. Annen onları toplamıyor. “Akşam burada olurlar” diyor. “Sen de.”'],
      [N, 'Bardağı bir peçeteye sarıp çantaya koyuyorsun. Annen izliyor. “Cam kırılır” diyor. “Kırılmaz” diyorsun. Annen gülümsüyor. “Kırılırsa yapıştırırsın” diyor. Kimden duyduğunu bilmeden.', 'al_bardak'],
      [N, 'Karikatürü katlayıp çantanın iç cebine koyuyorsun. Baban bunu görüyor. Bir şey demiyor; gazetesini katlıyor, önce ortadan, sonra köşeden. Gözleri ıslak.', 'al_cizim'],
      [N, 'Saklama kabını çantanın sapına asıyorsun. İlk gün gibi. Annen kapağın üstündeki kâğıda bir şey ekliyor: “Hepsini ye. Kimseye verme.” Altına küçük harflerle: “Ya da ver.”', 'al_kap'],
      [N, 'Kapıda ayakkabını bağlıyorsun. Annen bakıyor. Eğilmiyor bu sefer. Bağcığını sen bağlıyorsun.'],
      [N, 'Mülakata gideceğini söylemiştin. Annen bunu hatırlıyor; ama bu sabah bir şey söylemiyor. “Kapıyı sen seç” demişti. Bekliyor.', 'mulakat_evet'],
      [N, 'Mülakata gitmeyeceğini söylemiştin. Annen bileğindeki saati çeviriyor; on. Bir şey söylemiyor.', 'mulakat_hayir'],
      [N, 'Kimseye bir şey söylememiştin. Annen de sormuyor. Kapı aralık. Merdiven boşluğundan bir çocuk sesi.', 'mulakat_belki'],
      [N, 'Merdivenden inerken her kattan bir ses. Birinci katta bir bebek, ikinci katta bir süpürge, zemin katta kapıcının radyosu. İki ay önce bu merdivenden bir kitapla indin. Bugün bir çantayla iniyorsun; içinde iki ayın bütün ağırlığı.'],
      [N, 'Merdivenin son basamağında bir an duruyorsun. Nefes alıyorsun. İki ay. Bir maaş. Bir kavanoz.'],
      [N, 'Kapının önünde bir an duruyorsun. Yukarıdan annenin sesi, balkondan: “Kimseye verme!” Babanın sesi, hemen arkasından: “Ver istersen!” Gülüyorsun. Kapı arkanda kapanıyor.'],
      [N, 'Apartmanın kapısında kapıcının kedisi oturuyor. İki ay önceki gibi. Sana bakıyor. Saat dokuz on. Metro iki yöne gidiyor: biri tapuya, biri Karaköy’e.']],
      ipucu: 'İki kapı. Bir saat ara. Annen kapıyı kapatmayacağına söz verdi. Hangisinden geçeceğini yalnızca sen bileceksin.',
      choices: [
        { t: 'Önce tapuya. Saat on. Sonra koşarım.', to: 'z1', set: 'tapu_git', guven: { anne: +1 } },
        { t: 'Doğrudan Karaköy’e. Kavanoz’a.', to: 'z2', set: 'kavanoz_git', guven: { kaan: +1 } }] },

    z1: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Tapu müdürlüğü. Floresan ışıklı koridor. Numaratör kırmızı rakamlarla 112’yi gösteriyor. Duvardaki saat hâlâ duruyor; sekizde.'],
      [N, 'Annen koridorda, plastik bir sandalyede oturuyor. Gelmiş. Söylemeden. Seni görünce kalkıyor; bir şey demiyor, yalnızca saçını düzeltiyor. Bir kez.'],
      [N, 'Annenin yanındaki sandalyede dayın. Kravatı sıkı, ayakkabıları parlak. Seni görünce kalkıyor, omzuna vuruyor. “Aferin” diyor. “Doğru kapı.” Annen ona bakıyor; bir şey demiyor.'],
      [N, 'Hayati Bey’in odası. Bayrak, ahşap masa, takvimin sayfası bu sefer doğru ayda. Hayati Bey ayağa kalkıyor; ilk kez. Elini uzatıyor.'],
      [N, 'Hayati Bey’in masasında bir çay bardağı. İnce belli. Tavşan kanı. Bir an Feride Hanım’ın bardağını düşünüyorsun. Bütün bardaklar birbirine benziyor; bekleyenler başka.'],
      ['dayi', 'Hayati Bey, bizim yeğen. Söylemiştim. Gönlü devlette.'],
      [N, 'Dayın bunu kapının eşiğinden söylüyor, sonra geri çekiliyor. Hayati Bey hafifçe gülümsüyor. “Gönlü nerede, kendisi söyler” diyor.'],
      [N, 'Sorular. Okul, bölüm, neden devlet. Cevaplıyorsun. Saat on yirmi. On otuz. Hayati Bey dosyasına yazıyor, yazıyor. Telefonun cebinde titriyor. Bir kez. İki. Üç.'],
      [N, 'Hayati Bey bir soru daha soruyor: “Beş yıl sonra kendinizi nerede görüyorsunuz?” Cevabını düşünürken pencereden dışarı bakıyorsun. Bir martı, bir çatı, bir anten. Karaköy buradan görünmüyor.'],
      [N, 'On kırkta telefonun dördüncü kez titriyor. Hayati Bey kaşlarını kaldırıyor. “Açın” diyor. Açıyorsun. Defne.'],
      ['defne', 'Neredesin? Cem geldi. Feride Hanım geldi. Tolga havalimanından geliyor, yirmi dakikası var. Kaan burada, Selma izin verdi. Herkes burada. Sen yoksun.'],
      [N, 'Hayati Bey seni izliyor. Gözlüğünün üstünden. Kapının camında annenin silueti; koridorda, ayakta.'],
      ['dayi', 'Kızım, oğlum, ne oluyor? Hayati Bey bekliyor!'],
      [N, 'Dayın kapıdan başını uzatmış; kravatı sıkı. Annen onu kolundan tutup geri çekiyor. Kapı kapanıyor. Hayati Bey hafifçe gülüyor.'],
      ['dayi', 'Ablacığım, bırak, ben...'],
      [N, 'Annenin sesi koridordan, alçak ama net: “Necmi. Sus. Bu sefer kapıyı o seçecek.”']],
      ipucu: 'Bir kapıdan girdin. Şimdi içeride mi kalacaksın, yoksa koşacak mısın? İkisinin de bir bedeli, ikisinin de bir hayatı var.',
      choices: [
        { t: 'Telefonu kapat. “Devam edelim Hayati Bey.” Mülakatı bitir.', to: 'e_memur', set: 'tapu_bitir', guven: { anne: +2 } },
        { t: '“Özür dilerim Hayati Bey. Gitmem lazım.” Kalk, koş.', to: 'z1b', set: 'tapu_kos', guven: { kaan: +1 } }] },

    z1b: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Hayati Bey başını sallıyor. “Kızım da öyle kalkmıştı” diyor. “Berlin.” Kapıyı sana kendisi açıyor.'],
      [N, 'Koridorda annen. Seni görünce ne olduğunu anlıyor. Çantasından bir şey çıkarıyor: bir taksi parası, katlanmış. “Koş” diyor. “Kapıyı ben kapatmıyorum. Sen açıyorsun. Koş.”'],
      [N, 'Dayın koridorun ucunda, kravatını gevşetmiş. Seni görünce bir şey söyleyecek oluyor. Sonra annene bakıyor. Elini kaldırıyor, yarım bir selam. “Git” diyor, kendine şaşırarak. “Git bakalım reklamcı.”'],
      [N, 'Merdivenden iniyorsun. Sokak. Bir taksi. Kurtuluş’tan Karaköy’e. Saat on kırk iki.'],
      [N, 'Taksinin camından Kurtuluş’un sokakları geçiyor. Bir terzi dükkânı, bir fırın, bir postane. Postanenin önünde bir bisiklet, sepetinde mektuplar. Babanın kırk yılı bir anda camın önünden kayıp gidiyor.'],
      [N, 'Taksi Tarlabaşı’nda trafiğe takılıyor. Şoför radyoyu açıyor; bir çay reklamı. Başka bir marka. Gülüyorsun. Şoför aynadan bakıyor. “Yetişeceğiz” diyor. “Ben yirmi yıldır bu yollarda herkese yetiştim.”'],
      [N, 'Telefonuna bir mesaj düşüyor; Kaan: “Feride geldi. Cem geldi. Tolga havalimanından çıktı. Bekliyoruz. Seni.” Taksi köprüye çıkıyor. Haliç altında parlıyor.'],
      [N, 'Karaköy. Hanın kapısı. Seksen altı basamak. Koşuyorsun. Kırk üçüncü basamakta duruyorsun; nefes alıyorsun. İlk maaşın geldiği basamak. Sonra kalanını iki basamak birden.']],
      next: 'z2y' },

    z2: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Metroda saat dokuz kırk. Karaköy’de dokuz elli beş. Seksen altı basamak. Dördüncü katın mavi kapısında Defne bekliyor, termosu elinde.'],
      ['defne', 'Geldin. Biliyordum. Bilmiyordum. Gel. Bir saat. Bir provası daha.'],
      [N, 'Ofis bu sabah başka bir ofis. Masalar silinmiş, pencereler açılmış, kavanozun camı parlatılmış. Selma Hanım terliklerini değiştirmiş; yeni, bordo, kadife. Nurten Abla saçını yaptırmış. Kimse bundan söz etmiyor.'],
      [N, 'Tolga’nın masası boş. Kupası yok. Plaketi tozlu, yerinde. Masanın üstünde dün akşamdan kalma bir simit poşeti; içinde bir simit, katılaşmış. Kimse dokunmamış.'],
      [N, 'Demlik’te bir saat. Defne’yle sunumu baştan sona, bir kez daha. Brif yazıcının üstünden sizi izliyor. Nurten Abla kalın kâğıda tek kopyayı basıyor; kendi şifresiyle, boynundaki anahtarı çekmecesine takarak.'],
      [N, 'Defne sunumun ilk cümlesini söylüyor, sen ikincisini. Sonra tersten. Sonra Defne susuyor, sen bütün sunumu tek başına, sonra Defne tek başına. Brif bir ara yazıcıdan inip Defne’nin dizüstünün klavyesine basıyor; ekranda bir satır harf. Gülüyorsunuz; gerginlik bir an dağılıyor.'],
      [N, 'Kaan dokuzu çeyrek geçe geliyor. Ofise girmesi bugün serbest. Kapıda duruyor, sana bakıyor, başını sallıyor. Tek kelime söylemiyor. Masasına gidip çekmecesini açıyor, bir şey alıp cebine koyuyor.'],
      [N, 'Saat on buçukta telefonun titriyor; tapu müdürlüğünün numarası. Bir kez. Açmıyorsun. Bir mesaj düşüyor; annenden: “Hayati Bey’e ben söyledim. Kapı açık, dedi. Koş.”']],
      next: 'z2y' },

    z2y: { set: 'ofis', on: ['kaan', 'arda', 'defne'], lines: [
      [N, 'Son dakikalar. Telefonunda üç isim. Kaan Demlik’in kapısında, izin gününün son günü, siyah ceketiyle. Arda aşağıda, kafenin arkasında, turuncu bir ışık. Defne yanında, termosunu sıkıyor.'],
      [N, 'Pazar akşamı Kaan’la iskeledeydin. Bardağında bir kelime vardı: “Yarın.” Yarın bugün.', 'pazar_kaan'],
      [N, 'Pazar akşamı Arda’yla simit yemiştin. Hanın altında turuncu bir ışık. Bu sabah da yanıyor.', 'pazar_arda'],
      [N, 'Pazar akşamı Defne’yle balıkçıya sunum yapmıştınız. İlk müşteriniz beş dakika beklemişti.', 'pazar_defne'],
      [N, 'Pazar akşamını annenle babanla geçirmiştin. Balkonda, üçünüz. Babanın kuşları aklında.', 'pazar_aile'],
      [N, 'Sabah tapuya gittin. Hayati Bey’in odasında bir saat. Şimdi bu koridorda, nefes nefese, ceketinin yakası yamuk. Defne düzeltiyor, bir kez, annen gibi.', 'tapu_kos'],
      [N, 'Sabah doğrudan buraya geldin. Bir saatlik provanın sesi hâlâ kulağında; her cümle yerli yerinde, her nefes sayılmış.', 'kavanoz_git'],
      [N, 'Demlik’e girmeden önce bir kişiye bir şey söyleyebilirsin. Bir cümle. Odaya onunla gireceksin.']],
      ipucu: 'Odaya girmeden önceki son cümle, odanın içinde kulağında olacak.',
      choices: [
        { t: 'Kaan’a: “Kırmızı kalemin yanında mı?”', to: 'z2n', set: 'yol_kaan', guven: { kaan: +1 } },
        { t: 'Arda’ya mesaj: “Işığı açık tut.”', to: 'z2n', set: 'yol_arda', guven: { arda: +1 } },
        { t: 'Defne’nin elini tut: “Ortak.”', to: 'z2n', set: 'yol_defne', guven: { defne: +1 } }] },

    z2n: { set: 'ofis', on: ['nurten', 'selma'], lines: [
      [N, 'Kapının yanında Nurten Abla. Elinde kalın kâğıda basılmış tek kopya, bir dosyanın içinde. Boynundaki zincirde anahtar. Seni görünce dosyayı göğsüne bastırıyor.'],
      ['nurten', 'Kendi şifremle bastım. Kendi adımla. Yirmi altı yılda ilk kez yazıcı benim adımı bildi. Ben bir şey demiyorum. Ama elim titredi.'],
      [N, 'Nurten Abla gözlüklerini burnunun ucuna indiriyor. Dosyanın kapağında, kendi el yazısıyla, küçük bir not: “Yalınkat. Doğru yazıldı. Kontrol ettim. N.”'],
      [N, 'Kavanozdan çıkan kâğıdı Feride Hanım’ın önünde söyleyecekti. Söz vermişti. Elleri bu yüzden titriyor; dosya yüzünden değil.', 'nurten_soyle'],
      [N, 'Selma Hanım odasından çıkıyor. Bordo terlikleri. Kavanozun önünde duruyor, elini içine sokuyor, bir kâğıt çekiyor. Okuyor. Gülümsüyor. Kâğıdı sana uzatıyor.'],
      [N, 'Kâğıtta yuvarlak, düzgün bir el yazısı. Annenin el yazısı. Perşembe günü kavanoza attığı kâğıt: “Kapıyı kapatmayacağım.”', 'anne_selma'],
      [N, 'Kâğıtta tek bir kelime var, Selma Hanım’ın yeşil mürekkebiyle: “Bekle.” Altında: “Ama çok değil.”', '!anne_selma'],
      ['selma', 'Saat on bir. İçeri girdiğimizde ben bir şey söylemeyeceğim. Bu oda bugün senin. Yirmi beş yıldır ilk kez kavanoz bir stajyerin elinde.'],
      [N, 'Demlik’in camlı kapısı açık. İçeriden çay kokusu. Ve bir parfüm; pahalı, keskin. Cem Parlak gelmiş.']],
      next: 'z3' },

    z3: { set: 'ofis', on: ['feride', 'selma', 'cem', 'kaan', 'defne', 'nurten'], lines: [
      [N, 'Kaan cebinden kırmızı keçeli kalemi çıkarıp gösteriyor. Kayıp sanılan kalem. “Bugün için” diyor.', 'yol_kaan'],
      [N, 'Arda’nın cevabı üç saniyede geliyor: bir fotoğraf. Turuncu bir masa, pencerenin önünde. Işık açık.', 'yol_arda'],
      [N, 'Defne elini sıkıyor. “Ortak” diyor. Termosunu masaya koyuyor; ilk kez bir toplantıda termos olmadan oturacak.', 'yol_defne'],
      [N, 'Demlik. Saat on bir. Yuvarlak masa, ortasında demlik. On iki ince belli bardak. Feride Hanım başköşede; lacivert ceket, iri saat. Yanında Selma Hanım, terlikleriyle.'],
      [N, 'Pencereden Haliç. Pazartesi sabahı, gri ve sakin. Köprüde oltalar. Bir vapur iskeleye yanaşıyor; halatlar atılıyor, iskele sallanıyor. İlk günün sabahı gibi. Bir şey hiç değişmiyor bu şehirde, bir şey her gün değişiyor.'],
      [N, 'Masanın öbür yanında Cem Parlak. Açık gri takım, parlak ayakkabılar. Arkasında iki genç; biri Ozan, Defne’nin kuzeni. Ozan Defne’ye bakmıyor; yere bakıyor.'],
      [N, 'Kapının yanında Kaan, ayakta. Nurten Abla, elinde kalın kâğıda basılmış tek kopya. Hasır sepette on dört telefon.'],
      [N, 'Feride Hanım bardağını kokluyor. Bir şey söylemiyor. Cem Parlak telefonunu sepete koymak istemedi; Selma Hanım terlikleriyle sepetin önünde durunca koydu. Ofiste bir ilk.'],
      [N, 'Brif yazıcının üstünde. Gözleri açık. Bütün sabah uyumadı; odanın havası onu da tetikte tutuyor.'],
      [N, 'Kapı açılıyor. Tolga. Saçı dağınık, gözleri uykusuz, elinde bir valiz ve bir kupa. Sırtında yamalı dirsekli ceket. “Kusura bakmayın” diyor. “Milano’dan.” Kimse bir şey demiyor. Tolga kupasını masaya koyuyor; kulpu sana dönük.'],
      [N, 'Feride Hanım çaydan bir yudum alıyor, bardağı tabağına bırakıyor. Cam ince bir ses çıkarıyor. Bütün oda bu sesi duyuyor. Bir başlangıç zili gibi.'],
      ['feride', 'İki ajans. Bir fikir. Bir yazım hatası. Bir kapanış. Cuma günü Cem Bey bana “eski bir dostumuz” dedi. Bugün bir isim istiyorum. Sonra sunumları dinleyeceğim. İsim olmadan dinlemem.'],
      ['cem', 'Feride Hanım, iki ajans aynı şeyi düşünmüş. Olur böyle şeyler. Çay herkesin. Bekleyiş herkesin. Kimse kimseden bir şey almadı.'],
      [N, 'Cem Parlak sana bakıyor. Cuma gecesi kafede bıraktığı kartvizit gibi bir bakış.', 'cem_ret'],
      [N, 'Cem Parlak sana bakıyor ve bir an bakışını kaçırıyor. Cuma gecesi söylediği şeyler senin telefonunda. Bunu biliyor.', 'cem_kayit'],
      [N, 'Kanaryayı Selma Hanım’la birlikte kurmamıştınız ama Selma Hanım biliyor; yüzünde, bir öğretmenin sınav sonucunu önceden bilen sabrı var.', 'plan_selma'],
      [N, 'Selma Hanım’a her şeyi anlatmıştınız. Selma Hanım gözlüğünü burnuna indiriyor; sana bakıyor. “Söyle” der gibi.', 'plan_selma'],
      [N, 'Tolga’ya bir şans vermiştin: “Kendin söyle abi.” Tolga sana bakıyor. Bir şey bekliyor. Senin sessizliğini mi?', 'abi_firsat'],
      [N, 'Kaan kapının yanında. Bir adım bile atmıyor. Ama gözleri sende; ilk günkü gibi, kâğıda değil sana bakan gözler.'],
      [N, 'Defne yanında. Masanın altında ayağı sallanmıyor bu sefer. Sabit. Elleri dizlerinin üstünde, açık.'],
      [N, 'Herkes sana dönüyor. Selma Hanım dediği gibi: ya o ismi sen söylersin ya da ben. Feride Hanım bekliyor.']],
      ipucu: 'Bir isim, ancak arkasında duran kanıt kadar ağırdır. Bazen en doğru şey ismi söylemek; bazen birine kendi ismini söyleme fırsatı vermek. Yanlış isim ise geri alınmaz.',
      choices: [
        { t: '“Tolga.” Elindekileri masaya koy.', to: 'z4', set: 'isim_tolga' },
        { t: '“Kaan. Dosya onun bilgisayarındaydı. Levent’e o gitti.”', to: 'e_yanlis', set: 'isim_kaan', guven: { kaan: -3 } },
        { t: 'Bir şey söyleme. Tolga’ya bak. Bekle.', to: 'z5', set: 'isim_bekle', if: 'abi_firsat' },
        { t: '“İsim vermeyeceğim. Sunumu yapalım. Fikir kendini anlatsın.”', to: 'z7', set: 'isim_yok' }] },

    z4: { route: [['delil_kanarya', 'z4k'], ['delil_kupa', 'z4b'], ['', 'z4z']] },
    z4b: { route: [['delil_turnike', 'z4k'], ['', 'z4z']] },

    z4k: { set: 'ofis', on: ['feride', 'cem', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Telefonunu açıyorsun. Bir bir. Masanın ortasına, demliğin yanına.'],
      [N, 'Yalnıkat. Basılı üçüncü sürümün hatası; sızan şey bir kâğıttı.'],
      [N, 'Yazıcı kaydı. Perşembe, 19.42, misafir kullanıcı, beş kopya. Dört istenmişti.', 'delil_yazici_kaydi'],
      [N, 'Turnike. Tolga 19.50’de çıktı; puantaja 22.00’ye kadar yazdı. Dosya Parlak’ın klasörüne 20.31’de yüklendi.', 'delil_turnike'],
      [N, 'Kupa. Parlak’ın Kaynak_K klasörü, on sekizinci fotoğraf. Sızan sayfaların yanında, köşede: “...EN İYİ ABİSİ.” Kulpta yapıştırıcı izi. Masanın üstündeki kupa.', 'delil_kupa'],
      [N, 'Kanarya. Dört kapanış. C yalnızca Tolga’ya verildi. Parlak’ın cuma günü Feride Hanım’a gösterdiği son kare: “Beşinci dakika senin.” C.', 'delil_kanarya'],
      [N, 'Her yudum bir mola. Kaan’ın çekmecesinde reddedilmiş bir cümle; üç ay sonra Parlak’ın reklamında.', 'eski_sizinti'],
      [N, 'Cuma gecesi kafede kaydettiğin ses. Cem Parlak’ın sesi: “Tolga ucuzdur. Bir okul taksiti, bir bilet, on yıllık bir sessizlik.” Masanın üstünde, herkesin önünde.', 'cem_kayit'],
      ['nurten', 'Bir de bu. On yıl önce kavanoza ben attım. Bir bardak yeter. Benim el yazım. Ben bir şey demiyorum. Bu sefer diyorum.', 'nurten_soyle'],
      [N, 'Her kanıt masaya kondukça Feride Hanım’ın yüzünde bir şey yerine oturuyor. Selma Hanım bir şey yazmıyor, bir şey söylemiyor; yalnızca terliklerini halının üstünde birbirine yaklaştırıyor.'],
      [N, 'Demlik susuyor. Cem Parlak ayağa kalkıyor, avukatını aramak için telefonunu arıyor; telefonu kapıdaki sepette. Ozan başını kaldırıyor, Defne’ye bakıyor; “özür dilerim” der gibi.'],
      [N, 'Tolga kıpırdamıyor. Sonra kupasını alıyor. Kulpundan. Kulp dayanıyor.'],
      [N, 'Defne’nin eli senin elinde. Ne zaman tuttu, bilmiyorsun. Sıkıyor. Kuzeni Ozan kapıda; Defne ona bakmıyor. Sana bakıyor.'],
      [N, 'Tolga kupaya bakıyor. Kırmızı harflere. Dünyanın en iyi abisi. Bir an gülümsüyor; acı, kısa. Sonra kupayı masaya, demliğin yanına bırakıyor. Kulpu kendine dönük.'],
      ['tolga', 'Doğru. Hepsi doğru. Kâğıdı ben bastım, fotoğrafladım, yolladım. On yıl önce de. Nurten’in kâğıdı da. Selma’nın fikri de. Cem bana bir bilet aldı; kızımı gördüm. Yalnızca bunun için değil. Hızlı olan kazanır sandım. Ben hiç kazanmadım. Özür dilerim, Nurten. Defne, senin adını kullandım. Çırak... sana söyleyecek bir şey bulamıyorum.'],
      ['feride', 'Cem Bey. Bu odadan çıkabilirsiniz. Yalınkat Parlak’la çalışmayacak. Bugün değil, hiçbir zaman.'],
      [N, 'Cem Parlak bir şey söyleyecek gibi. Feride Hanım elini kaldırıyor; altmış yıllık bir markanın eli. Cem susuyor. Ozan da kalkıyor; Defne’nin yanından geçerken bir an duruyor, “Bayramda” diyor yalnızca. Defne başını sallıyor.'],
      [N, 'Tolga oturduğu yerde. Valizi ayağının dibinde, Milano’nun etiketiyle. Kimse ona bakmıyor; ya da herkes bakıyor. Nurten Abla bir lokum çıkarıp masanın üstünden ona doğru itiyor. Tolga lokuma bakıyor. Almıyor. Ağlıyor; ses çıkarmadan.'],
      ['selma', 'Tolga. Sonra konuşacağız. Ben ve sen. On yıl önceki gibi. Şimdi bırak, çocuklar sunsun.'],
      [N, 'Cem Parlak çıkıyor. Kapıda sepetten telefonunu alıyor; Brif yazıcının üstünden ona tıslıyor. Sekiz yıldır kimseye tıslamayan kedi.']],
      next: 'z6' },

    z4z: { set: 'ofis', on: ['feride', 'cem', 'tolga', 'selma'], lines: [
      [N, 'Telefonunu açıyorsun. Yalnıkat. Bir yazıcı kaydı belki. Bir şüphe. Bir his. Ama yan yana koyunca; bir masa, bir abi, bir tahmin.'],
      [N, 'Kanıtların bir yere varıyor ama sonuna varmıyor. Feride Hanım’ın kaşları kalkıyor. Selma Hanım gözlüğünü burnunun ucunda tutuyor; bekliyor, bir şey daha bekliyor. Gelmiyor.'],
      [N, 'Tolga başını iki yana sallıyor, üzgün. “Çırak” diyor. “Bu ofiste herkes o yazıcıyı kullanır. Misafir şifresi 1907; Nurten herkese söyler.”'],
      ['cem', 'Feride Hanım, görüyorsunuz. Kanıt yok. Bir stajyerin hevesi var. Kavanoz kendi içinde birini arıyor, bulamayınca en yaşlısını seçiyor.'],
      ['selma', 'Kanıt. Bu odada kanıtsız bir isim kavanoza bile atılmaz.'],
      [N, 'Feride Hanım sana bakıyor. Bekliyor. Kaan kapının yanında, gözlerini kapatmış.'],
      [N, 'Defne masanın altında elini dizine koyuyor. Bir kez sıkıyor. Bırak der gibi. Ya da devam et. Defne’nin eli iki şeyi birden söyleyebilir.'],
      [N, 'Tolga kupasını gövdesinden tutuyor. Yine. Kulpundan değil.']],
      ipucu: 'Bir ismi kanıtsız tutmak, onu bir taşa çevirir. Bırakmak bir yenilgi değil; bazen tek doğru hamle.',
      choices: [
        { t: '“Ben biliyorum. O.” Israr et.', to: 'e_yanlis', set: 'zayif_israr', guven: { kaan: -1 } },
        { t: '“Haklısınız. Geri alıyorum. Sunumu yapalım.”', to: 'z7', set: 'zayif_birak', guven: { defne: +1 } }] },

    z5: { set: 'ofis', on: ['feride', 'tolga', 'selma', 'nurten'], lines: [
      [N, 'Bir şey söylemiyorsun. Tolga’ya bakıyorsun. Saniyeler. Feride Hanım’ın saati tıkırdıyor. Cem Parlak gülümsüyor. Tolga kupasına bakıyor.'],
      [N, 'Perşembe gecesi lambanın altında “Pazartesi kendin söyle abi” demiştin. Tolga “Bilmiyorum” demişti. Şimdi biliyor.'],
      ['tolga', 'Ben söyleyeceğim. Çırak söylemesin. Benim. Kâğıdı ben bastım. Beş kopya. Beşincisini fotoğrafladım, Cem’e yolladım. Kapanışı da ben yolladım. On yıl önce Nurten’in kâğıdını da ben aldım. Cem bunu biliyordu. Bilet aldı. Kızımı gördüm. Ama bu benim. Kimse beni zorlamadı.'],
      [N, 'Tolga konuşurken kupasını kulpundan tutuyor. Sesi titremiyor. Bir metin yazarının sesi; on dört yıl boyunca başkalarının cümlelerini güzelleştirmiş bir ses, ilk kez kendi cümlesini söylüyor.'],
      [N, 'Feride Hanım gözlerini kapatıyor. Bir süre. Sonra açıyor. “Bunu sizden duymak istiyordum” diyor Tolga’ya. “Başkasından değil.”'],
      [N, 'Nurten Abla ağlıyor. Sessiz. Selma Hanım gözlüğünü masaya bırakıyor, Tolga’nın elinin üstüne kendi elini koyuyor; bir an.'],
      ['feride', 'Cem Bey. Çıkabilirsiniz. Yalınkat Parlak’la çalışmayacak.'],
      [N, 'Cem Parlak bir an Tolga’ya bakıyor. “Sen hep aynısın” diyor, alçak sesle. Tolga başını kaldırıyor. “Hayır” diyor. “Bugün değil.”'],
      [N, 'Cem Parlak çıkıyor. Tolga kupasını kulpundan tutup ayağa kalkıyor. “Selma” diyor. “İstifam masanda olacak.” Kapıda sana dönüyor. “Sen iyi bir çıraksın. Bunu benden iyi yaptın: bekledin.”']],
      next: 'z6' },

    z6: { set: 'ofis', on: ['feride', 'selma', 'defne', 'kaan', 'nurten'], lines: [
      [N, 'Tolga valizini alıp kapıya yürüyor. Kapıda duruyor. Selma Hanım’a bakıyor, Nurten Abla’ya, sonra sana. Kupasını masada bırakıyor. Kulpu sana dönük. “Burada kalsın” diyor. “Bir gün Elif gelip alır.”'],
      [N, 'Oda boşalıyor ve yeniden doluyor. Selma Hanım bardakları tazeliyor. Feride Hanım arkasına yaslanıyor. “Şimdi” diyor. “Dinliyorum.”'],
      [N, 'Sen başlıyorsun. İlk iki kelime. Sonra Kadıköy, kum saati, on iki yabancı. Kendi sesin Demlik’in camlarında.', 'sunum_sen'],
      [N, 'Defne başlıyor. Sesi titremiyor. İlk sayfada iki kelime; senin. Defne bunu söylüyor, herkesin önünde: “Bu iki kelime benim değil.”', 'sunum_defne'],
      [N, 'İkiniz başlıyorsunuz. Bir cümleyi sen başlatıyorsun, Defne bitiriyor. Sonra tersi. Selma Hanım bir sevinecek bir sinirlenecek demişti; sadece seviniyor.', 'sunum_birlikte'],
      [N, 'Ekranda Kadıköy. Kemal Amca’nın zarları. “Ömrüm beklemekle geçti.” Feride Hanım’ın dudakları kıpırdıyor.', 'roportaj_tavla'],
      [N, 'Ekranda Kadıköy. Kaykaylı Ece, beşinci dakikada annesini arıyor. Feride Hanım telefonunu hatırlıyor; sepette.', 'roportaj_kaykay'],
      [N, 'Ekranda Kadıköy. Kavga eden çift, beşinci dakikada el ele. Feride Hanım gülümsüyor.', 'roportaj_cift'],
      [N, 'Sunumun ortasında bir an duruyorsun. Kelime aklından uçmuş. Demlik susuyor. Defne bir şey demiyor; seni bekliyor. Kaan kapıda kıpırdamıyor. Kelime geri geliyor. Beklemek. Devam ediyorsun.'],
      [N, 'Kapanış. Bir çay bardağının ağzından kuşlar uçuyor; babanın kırk yıllık çizgisi. “Bekleyen kuşlarını salar.” Feride Hanım gözlüğünü çıkarıyor.', 'kapanis_kus'],
      [N, 'Kapanış. Ters bir kum saati, son kum tanesi yukarı süzülüyor. “Beklediğin zaman senindir.” Kaan kapının yanında gülümsüyor.', 'kapanis_kum'],
      [N, 'Kapanış. Boş bir ince belli bardak. “Bir bardak yeter.” Altında küçük harflerle bir ad: Nurten. Nurten Abla ağzını eliyle kapatıyor.', 'kapanis_bardak'],
      [N, 'Cem Parlak’ın sandalyesi boş; ya da hiç boşalmadı ve Cem Parlak arkasına yaslanmış, kollarını kavuşturmuş, dinlemiyormuş gibi dinliyor. Bu odada artık onun bir sözü yok.'],
      [N, 'Feride Hanım’ın kalemi masanın üstünde duruyor. Hiç not almadı. Bir kez bile. Dinledi. Gözlerini bir an bile ekrandan ayırmadan, bir dedenin penceresinden bakar gibi.'],
      [N, 'Kapanış karesi bu sabah da sizindi; çünkü cuma günü Parlak’ın gösterdiği C bir kanaryaydı.', '!tuzak_yok'],
      [N, 'Sunum yirmi dakika sürüyor. Kimse telefonuna bakmıyor; telefonlar sepette. Kimse saatine bakmıyor; Feride Hanım bile. Selma Hanım’ın terlikleri halının üstünde, yan yana, kıpırdamıyor.'],
      [N, 'Son sayfada demlikten bir yudum çay dökülüyor; Defne mi döktü sen mi, kimse hatırlamıyor. Kimse silmiyor da. Masanın üstünde tavşan kanı bir halka; on yıl sonra birinin bulacağı bir kâğıdın üstündeki gibi.'],
      [N, 'Feride Hanım bir süre bir şey söylemiyor. Bardağını kaldırıyor, kokluyor. Sonra sana dönüyor.'],
      ['feride', 'Bir şey soracağım. İlk gün de sormuştum: sorusu olan var mı? Şimdi ben soruyorum. Bu iki kelime. Demini bekle. Kimin?']],
      ipucu: 'Bu sorunun cevabı, iki ay boyunca bir fikrin kime ait olduğunu söyleyecek. Ama belki asıl söyleyeceği, senin kim olduğun.',
      choices: [
        { t: '“Benim. İlk gün sizin bardağınıza bakarken aklıma geldi.”', to: 'z6b', set: 'iki_kelime_ben', guven: { kaan: +1 } },
        { t: '“Takımın. Ben ilk ikisini söyledim; kalanını herkes.”', to: 'z6b', set: 'iki_kelime_takim', guven: { defne: +1 } },
        { t: '“Bir bardağın. Nurten Abla’nın on yıl önceki bardağının.”', to: 'z6b', set: 'iki_kelime_nurten', guven: { anne: +1 } }] },

    z6b: { set: 'ofis', on: ['feride', 'selma', 'kaan', 'defne'], lines: [
      [N, 'Cevabın Demlik’in camlarında yankılanıyor. Feride Hanım bir süre bir şey söylemiyor. Sonra gözlerini kapatıyor; ilk gün, Kadıköy’de, birinin gözlerini kapatmasını istediği gibi.'],
      [N, 'Feride Hanım gülümsüyor. Gözlerinin kenarına kırışıklar geri geliyor. “Bardak” diyor. “Bardağı saklamışsın.” Çantandan bardağı çıkarıyorsun; peçeteye sarılı, sağlam.', 'al_bardak'],
      [N, 'Feride Hanım babanın karikatürünü soruyor. Çantandan çıkarıp uzatıyorsun. Feride Hanım uzun uzun bakıyor. “Bunu çerçeveletip fabrikaya asacağım” diyor. “Rize’de. Dedemin penceresinin yanına.”', 'al_cizim'],
      [N, 'Feride Hanım annenin saklama kabını görüyor, çantanın sapında. “O ne?” diyor. Kabı açıyorsun. Altı dolma. Feride Hanım bir tane alıyor. “Biri kimseye” yazan kâğıda bakıyor ve gülüyor.', 'al_kap'],
      ['feride', 'Kavanoz. Yalınkat sizinle. İki yıl. Sözleşme yarın.'],
      [N, 'Demlik bir an susuyor. Sonra Nurten Abla’nın hesap makinesi düşüyor; yere, gürültüyle. Herkes gülüyor. Defne sana sarılıyor. Selma Hanım terliklerini çıkarıp halıya basıyor.'],
      [N, 'Kaan kapının yanında, ilk kez gülüyor; herkesin önünde, saklamadan. Kırmızı kalemi cebinden çıkarıp havaya kaldırıyor; bir kadeh gibi. Nurten Abla “Ofiste kırmızı kalem yok!” diye bağırıyor, gülerek.'],
      [N, 'Pencerenin pervazına bir martı konuyor. İçeri bakıyor. Selma Hanım pencereyi açıyor; martı uçmuyor. Haliç’in havası Demlik’e doluyor. Çay dışarıyı da içine almalı.'],
      ['selma', 'Kadro. Bunu konuşacağız. Ama önce bir şey söyleyeceğim: bugün bu odada kimin fikri olduğu değil, kimin beklediği önemliydi. Sen bekledin.'],
      [N, 'Nurten Abla mutfağa gidiyor, kırık ocakta yeni bir demlik koyuyor. Herkese. Feride Hanım’a da, Selma Hanım’a da, kapıda bekleyen Kaan’a da. Kendi kupasına da. Kupanın üstündeki kızının fotoğrafı ışıkta.'],
      [N, 'Feride Hanım giderken kapıda duruyor, sana dönüyor. “Bardağı sakla” diyor yine. “Bir şeyin başı oldu. Sonunu sen yazacaksın.”'],
      [N, 'Saat bir. Herkes dağılıyor. Kaan kapının yanında, ceketi omzunda. Pencereden aşağıda, hanın altında, turuncu bir ışık yanıyor. Selma Hanım’ın masasında kadro bordrosu bekliyor; adın yazılı.'],
      [N, 'Defne yanına geliyor. “Ne yapacaksın?” demiyor. Termosunu uzatıyor; içinde ıhlamur. Bir yudum alıyorsun. Defne termosu geri alıyor, kapağını kapatıyor, sana bakıyor. “Hangisi olursa” diyor. “Ortak.”'],
      [N, 'Telefonunda annenden bir mesaj: “Bitti mi?” Altında babandan, ilk kez kendi telefonundan, harfleri büyük: “KUŞLAR NASIL?”'],
      [N, 'Bir yol seçmen gerekiyor. Bugünün akşamı için. Belki daha uzun bir şey için.']],
      ipucu: 'Bir kadro, bir kalem, bir masa. Hangisine yürürsen orası evin olur. Ama yalnızca gerçekten yakın olduğun birinin kapısı açılır.',
      choices: [
        { t: 'Kaan’ın yanına git. İskeleye.', to: 'e_kalem', set: 'son_kaan', if: 'kaan>=4' },
        { t: 'Aşağı in. Arda’nın turuncu masasına.', to: 'e_kose', set: 'son_arda', if: 'arda>=4' },
        { t: 'Selma Hanım’ın masasına git. Kadroyu kabul et.', to: 'e_sahne', set: 'son_kadro' }] },

    z7: { set: 'ofis', on: ['feride', 'cem', 'selma', 'nurten'], lines: [
      [N, 'Kanıtsız bir ismi geri aldın. Cem Parlak gülümsüyor; kazandığını sanıyor. Tolga başını eğmiş. Selma Hanım sana bakıyor; kızgın değil. Bir şey öğrenmiş gibi.', 'zayif_birak'],
      [N, 'İsim vermedin. Selma Hanım’ın kaşları bir milim kalkıyor, sonra iniyor. Feride Hanım’ın gözleri sende; merakla.', 'isim_yok'],
      [N, 'İsim yok. Feride Hanım kaşlarını kaldırıyor. “Peki” diyor. “Bakalım.” Cem Parlak arkasına yaslanıyor, gülümsüyor.'],
      [N, 'Defne dizüstünü projektöre bağlıyor. İlk sayfa açılıyor: iki kelime. Ve tam o anda ekran kararıyor. Projektörün kablosu yazıcının yanından geçiyor; Brif kabloya dolanmış, çekmiş, yazıcının sıcağına geri kaçmış.'],
      [N, 'Brif yazıcının üstünde, kuyruğunu toplamış, size bakıyor. Suçlu bir kedinin bakışı değil bu. Sekiz yıldır bu ofiste olan her şeyi görmüş bir kedinin bakışı.'],
      [N, 'Ekran yok. Kâğıt yok; Selma Hanım’ın kuralı. Nurten Abla’nın tek kopyası bile kapıda, sepetin yanında, bir kahve lekesinin altında. Cem Parlak gülüyor. Feride Hanım saatine bakıyor.'],
      [N, 'Defne sana bakıyor. Panik değil gözlerinde; bir soru. Ortak. Ne yapıyoruz? Kaan kapının yanında bir adım atıyor, sonra duruyor. Bu senin odan.'],
      [N, 'Tolga masanın ucunda, kupası önünde. Gözleri sende. Bir şey söylemiyor. Kimse ona bir şey söylemedi bugün. Kimse bir isim söylemedi.'],
      [N, 'Feride Hanım saatine bir daha bakıyor. Cem Parlak ayağa kalkmaya hazırlanıyor. Bir saniye. İki. Kafanda bir kâğıt dönüyor; kavanozun içindeki o ilk not: “Kimse okumayacak. Ya da herkes okuyacak.”'],
      [N, 'Elinde ne var? Bir masa, on iki bardak, bir demlik, bir hasır sepet. Ve bir lokum kutusu, Nurten Abla’nın masasında.']],
      ipucu: 'Bir sunum bazen ekranda değil, masada olur. Elindeki en küçük şey, en büyük cümleyi kurabilir.',
      choices: [
        { t: 'Lokum kutusunu al. Masanın ortasına koy. Çay doldur.', to: 'e_cay', set: 'cay_lokum', guven: { anne: +1 } },
        { t: 'Hasır sepeti al. “Telefonlarınızı da koyun. Cem Bey, sizinki de.”', to: 'e_cay', set: 'cay_sepet', guven: { defne: +1 } },
        { t: 'Brif’i yazıcıdan al, masaya koy. “Beş dakika. Kedi bile bekliyor.”', to: 'e_cay', set: 'cay_brif', guven: { kaan: +1 } }] },

    ...sonlar
  }
};
