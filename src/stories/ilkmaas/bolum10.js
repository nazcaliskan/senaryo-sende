import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Annem Hâlâ KPSS Diyor · Sezonluk dizi · Bölüm 10 (sezon finali): "Kim Önce Söylerse"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Ofis sahneleri 'ofis' mekânında, ev sahneleri 'ev' mekânında.
// Mekânlar: ev (sabah), resmi_daire (tapu müdürlüğü, 10.00), ofis (Demlik, 11.00), iskele (sonlar).
// Okunan önceki bayraklar: mulakat_evet / mulakat_hayir / mulakat_belki, baba_gonder / baba_birlikte, mektup_affet, abi_firsat / abi_yuzles,
//   sunum_sen / sunum_defne / sunum_birlikte, kapanis_kus / kapanis_kum / kapanis_bardak, cem_kayit / cem_ret, nurten_soyle, kose_evet,
//   pazar_*, plan_selma, tuzak_yok, eski_sizinti, roportaj_*. Deliller: kanarya; ya da kupa + turnike (Tolga'yı kanıtla suçlamak için).
// Bu bölümün bayrakları: al_bardak / al_cizim / al_kap; tapu_git / kavanoz_git; yol_kaan / yol_arda / yol_defne;
//   isim_tolga / isim_kaan / isim_bekle / isim_yok; zayif_israr / zayif_birak; iki_kelime_ben / iki_kelime_takim / iki_kelime_nurten;
//   cay_lokum / cay_sepet / cay_brif.

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g10soguk (demlik, on iki bardak, bir isim); görev i10_demlik, yan i10_yan.
//   z0 bölündü (z0c: çantaya ne). g10sohbet (sohbet): sabah yedide Nurten Abla “ı ile mi” diye yazıyor -> g10_nurten_hazir / g10_nurten_tedirgin (z2n'de anılır)
//   z2y süreli karar (varsayılan yol_defne). g10sira (sıra): Demlik için çayı Feride Hanım'ın dedesinin usulüyle demle -> g10_cay_demli / g10_cay_acik (z3'te anılır)
//   g10kapi: Demlik'in kapısında Kaan ile Defne (uzun karşılıklı konuşma). z1'de dayın sahnede, Defne'nin mesajı anlatıcıya.
//   z2n bölündü (z2m: Selma'nın son sözü). g10kanit (kanıt): Selma Hanım "o his çantanda mı" -> sabah aldığın şey doğru -> g10_his_tamam / g10_his_yok (z6'da anılır)
//   Görev ödülü yalnızca z3 ve z6b'de karar öncesi birer ipucu satırı; sonlar, koşulları ve ödülleri değişmedi. Geri çağrı: g5_nurten_ortak (z2n).
export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Kavanozun dibinden çıkan “Bir bardak yeter” Nurten Abla’nındı.'],
    ['Cem Parlak kafede kartvizitini uzattı: “Pazartesi sus.”'],
    ['Cem’in sözlerini telefonuna kaydettin.', 'cem_kayit'],
    ['Tolga’ya “Pazartesi kendin söyle abi” dedin.', 'abi_firsat'],
    ['Tolga Milano’dan yazdı: “Kim önce söylerse.”']],
  gorevler: [
    { id: 'i10_demlik', ad: 'Saat on bir', alt: 'Demlik’te bir isim, bir sunum ve bir soru seni bekliyor.',
      adimlar: [{ id: 'nurten', ad: 'Nurten Abla’nın sabah sorusuna cevap ver' }, { id: 'yol', ad: 'Odaya girmeden bir cümle söyle' }, { id: 'cay', ad: 'Demlik için çayı demle' }, { id: 'his', ad: 'Selma Hanım’a çantandaki hissi göster' }], gerek: 3,
      odul: { set: 'i10_demlik', not: 'İsimden önce bir ipucu seni bekliyor.' } },
    { id: 'i10_yan', ad: 'Sabahın iki kapısı', yan: true, alt: 'Saat on, saat on bir. Çantana bir şey, ayağına bir yol.',
      adimlar: [{ id: 'al', ad: 'Çantana bir şey al' }, { id: 'kapi', ad: 'Hangi kapıya önce gideceğini seç' }],
      odul: { not: 'Annen balkondan bağırmadı. Bu sefer el salladı.' } }],
  nodes: {
    g10soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Saat on bir. Bir toplantı odası, ortada bir demlik, on iki ince belli bardak.'],
      [N, 'Masanın iki yanında iki ajans. Kapı açılıyor, biri elinde valizle giriyor.'],
      [N, 'Herkes sana dönüyor. Bir isim bekliyorlar.']],
      next: 'z0' },

    z0: { set: 'ev', bolum: 'Bölüm 10 · Kim Önce Söylerse', on: ['anne', 'baba'], lines: [
      [N, 'Final günü. Saat onda tapuda mülakat, saat on birde Kavanoz’da sızıntının adı söylenecek ve final sunumu yapılacak. Arası kırk dakika. Bir de masada babanın adına gelmiş bir zarf var.'],
      [N, 'Saat yedi, çaydanlık ilk günkü gibi ıslık çalıyor. Ama annen bu sabah ocağın başında değil, masada oturuyor, önünde iki zarf.'],
      [N, 'İki ay önce bu mutfaktan çantanda bir kitapla çıkmıştın. Bugün çantanda bir USB var: otuz sekiz sayfa, bir kapanış karesi, iki ayın bütün geceleri.'],
      [N, 'Zarflardan biri tapu müdürlüğünün antetli zarfı: mülakat, saat on. Öbürü yeni, ince, köşesinde bir dergi logosu olan bir zarf; babanın adına.'],
      [N, 'Babanın çizimlerini dergiye sen postalamıştın. Baban zarfı açmış, okuyor, bir daha okuyor. Bıyığının altındaki gülümseme bu sefer saklanmayı reddediyor.', 'baba_gonder'],
      [N, 'Birlikte çizdiğiniz sayfayı annen zarfa koymuştu. Kâğıtta: “Recep ve çocuğu. Gelecek sayıda.” Annen kırk bir yıllık bir gülüşle gülüyor.', 'baba_birlikte'],
      [N, 'Baban zarfı açmamış; dergi logosuyla masada duruyor. “Akşam açarız” diyor. “Bugün senin günün.”', '!baba_gonder'],
      ['baba', 'Altmış altı yaşında bir postacının ilk çizimi. Bir dergide. Kırk bir yıl sonra. Kuşlarım çantadan çıktı.'],
      [N, 'Baban mektubu uzatıyor. İki satır: “Çizgileriniz kırk yıl beklemiş gibi. Gelecek sayıda bir sayfa sizin.” Babanın parmağı imzanın üstünde.', 'baba_gonder'],
      [N, 'Annen babanın elini tutuyor. Zarfın gecesinden beri ellerini hep böyle tutuyorlar; sofrada, televizyonun önünde, balkonda.', 'mektup_affet'],
      ['anne', 'Bugün. Saat on, saat on bir. Ben bir şey demiyorum. Bu sefer gerçekten. Ama yanına bir şey al. Boş gitme. Kim olursan ol, boş gitme.'],
      [N, 'Baban zarfı gömleğinin cebine koyuyor. Üç bardak çay dolduruyor, kendi bardağına şeker atıyor. Annen bakıyor, bir şey demiyor. Bu sabah her şey serbest, şeker bile.'],
      [N, 'Mutfağın penceresi açık, annen açmış. Dışarıdan simitçinin sesi, karşı balkondan radyo. Çay dışarıyı da içine almalı.'],
      [N, 'Telefonun masada titriyor. Saat yediyi iki geçiyor. Bu saatte ofisten yalnızca bir kişi yazar.']],
      next: 'g10sohbet' },

    z0c: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Masada üç şey var: Feride Hanım’ın ince belli bardağı, babanın kuşlu postacı karikatürü ve annenin sarı notlu saklama kabı, içinde altı dolma.'],
      [N, 'Çantana yalnızca biri sığacak; içinde zaten bir USB bellek, bir KPSS kitabı ve bir tapu zarfı var. Çantan iki ayda epey kilo almış.']],
      ipucu: 'Yanına aldığın şey, bugün bir odada eline gelecek. Hangisi seninle konuşursa.',
      choices: [
        { t: 'Feride Hanım’ın bardağını al.', to: 'z0b', set: 'al_bardak', guven: { kaan: +1 }, adim: 'i10_yan.al' },
        { t: 'Babanın karikatürünü al.', to: 'z0b', set: 'al_cizim', guven: { anne: +1 }, adim: 'i10_yan.al' },
        { t: 'Annenin saklama kabını al.', to: 'z0b', set: 'al_kap', guven: { anne: +1 }, adim: 'i10_yan.al' }] },

    // Mini oyun (sohbet): sabah yedide Nurten Abla.
    g10sohbet: { set: 'ev', lines: [
      [N, 'Nurten Abla. Yirmi altı yılda ilk kez final sunumunun tek kopyasını kendi adıyla basacak.']],
      ipucu: 'Nurten Abla bir şey sormuyor aslında. Biri ona “sen yaparsın” desin istiyor.',
      oyun: { tur: 'sohbet', kim: 'nurten', soru: 'Nurten Abla yazıyor. Cevap ver.', akis: [
        ['nurten', 'günaydın. ben bir şey demiyorum ama'],
        ['nurten', 'yalınkat. ı ile. değil mi. noktasız ı'],
        { secenek: [
          { t: 'Noktasız ı Abla. Yalınkat.', y: 1, cevap: [['nurten', 'tamam. dört kere yazdım kâğıda. dördü de ı']] },
          { t: 'Dosyada yazıyor Abla.', y: 0, cevap: [['nurten', 'dosyada geçen sefer de yazıyordu']] },
          { t: 'Abla saat yedi.', y: -1, cevap: [['nurten', 'ben altıda kalkarım. yirmi altı yıldır']] }] },
        ['nurten', 'elim titriyor. yazıcı benim adımı bilecek bugün'],
        { secenek: [
          { t: 'Senin adını bilsin zaten. On yıl geç kaldı.', y: 1, cevap: [['nurten', 'sus. ağlatma beni sabah sabah']] },
          { t: 'Lokum ye, geçer.', y: 0, cevap: [['nurten', 'iki tane yedim. geçmedi. üçüncüyü yiyorum']] },
          { t: 'İstersen Defne bassın.', y: -1, cevap: [['nurten', 'yok. ben basacağım. sordum sadece']] }] },
        ['nurten', 'onda kapıdayım. kopya göğsümde']],
      sonucMetni: { iyi: 'Nurten Abla bir lokum fotoğrafı gönderiyor. Üçüncüsü yarım.', orta: 'Nurten Abla “tamam” yazıyor. Sonra “ı ile” yazıyor.', kotu: 'Nurten Abla çevrimdışı oluyor. Altıda kalkan biri yediyi beş geçe susuyor.' } },
      choices: [
        { t: 'Nurten Abla’nın elini sabahtan tuttun.', to: 'g10sohbet_iyi', sonuc: 'iyi', set: 'g10_nurten_hazir', adim: 'i10_demlik.nurten' },
        { t: 'Nurten Abla’yla yazışma kısa kaldı.', to: 'g10sohbet_kotu', set: 'g10_nurten_tedirgin' }] },

    g10sohbet_iyi: { set: 'ev', on: ['anne'], lines: [
      [N, 'Telefonu bırakınca annen soruyor: “Kim o sabah sabah?” “Muhasebe” diyorsun.'],
      ['anne', 'Muhasebeyle iyi geçin. Devlette de öyle.']],
      next: 'z0c' },

    g10sohbet_kotu: { set: 'ev', on: ['anne'], lines: [
      [N, 'Telefonu ters çeviriyorsun. Annen bakıyor, bir şey demiyor.'],
      ['anne', 'Ters çevirme. Kötü haber de olsa düz duran telefonla gelir.']],
      next: 'z0c' },

    z0b: { set: 'ev', on: ['anne', 'baba'], lines: [
      [N, 'Hangisini aldıysan ötekiler masada kalıyor ve annen onları toplamıyor. “Akşam burada olurlar” diyor. “Sen de.”'],
      [N, 'Bardağı peçeteye sarıp çantaya koyuyorsun. Annen: “Cam kırılır.” “Kırılmaz.” Annen gülümsüyor. “Kırılırsa yapıştırırsın.” Kimden duyduğunu bilmeden.', 'al_bardak'],
      [N, 'Karikatürü çantanın iç cebine koyuyorsun. Baban görüyor, bir şey demiyor, gazetesini katlıyor. Gözleri ıslak.', 'al_cizim'],
      [N, 'Saklama kabını ilk gün gibi çantanın sapına asıyorsun. Annen nota ekliyor: “Hepsini ye. Kimseye verme.” Altına küçük harflerle: “Ya da ver.”', 'al_kap'],
      [N, 'Kapıda ayakkabını bağlıyorsun. Annen bu sefer eğilmiyor. Bağcığı sen bağlıyorsun. Ayakkabı için küçük, anne için büyük adım.'],
      [N, 'Mülakata gideceğini söylemiştin ve annen bunu hatırlıyor; ama bu sabah bir şey söylemiyor. “Kapıyı sen seç” demişti; bekliyor.', 'mulakat_evet'],
      [N, 'Mülakata gitmeyeceğini söylemiştin. Annen bileğindeki saati çeviriyor; on. Bir şey söylemiyor.', 'mulakat_hayir'],
      [N, 'Kimseye bir şey söylememiştin ve annen de sormuyor. Kapı aralık, merdiven boşluğundan bir çocuk sesi geliyor.', 'mulakat_belki'],
      [N, 'Merdivenden inerken her kattan bir ses: bebek, süpürge, kapıcının radyosu. İki ay önce buradan bir kitapla inmiştin. Bugün iki ayın bütün ağırlığıyla iniyorsun.'],
      [N, 'Merdivenin son basamağında durup bir nefes alıyorsun. İki ay, bir maaş, bir kavanoz.'],
      [N, 'Kapının önünde bir an duruyorsun. Balkondan annen: “Kimseye verme!” Arkasından baban: “Ver istersen!” Gülüyorsun.'],
      [N, 'Apartmanın kapısında kapıcının kedisi iki ay önceki gibi oturmuş, sana bakıyor. Saat dokuz on. Metro iki yöne gidiyor: biri tapuya, biri Karaköy’e.']],
      ipucu: 'İki kapı. Bir saat ara. Annen kapıyı kapatmayacağına söz verdi. Hangisinden geçeceğini yalnızca sen bileceksin.',
      choices: [
        { t: 'Önce tapuya. Saat on. Sonra koşarım.', to: 'z1', set: 'tapu_git', guven: { anne: +1 }, adim: 'i10_yan.kapi' },
        { t: 'Doğrudan Karaköy’e. Kavanoz’a.', to: 'z2', set: 'kavanoz_git', guven: { kaan: +1 }, adim: 'i10_yan.kapi' }] },

    z1: { set: 'resmi_daire', on: ['anne', 'dayi'], lines: [
      [N, 'Tapu müdürlüğü. Numaratör 112. Duvardaki saat hâlâ sekizde duruyor. Burada zamanın bile kadrosu var, kıpırdamıyor.'],
      [N, 'Annen koridorda, plastik bir sandalyede oturuyor; söylemeden gelmiş. Seni görünce kalkıyor, bir şey demiyor, yalnızca saçını bir kez düzeltiyor.'],
      [N, 'Annenin yanında kravatı sıkı dayın. Kalkıp omzuna vuruyor. “Aferin. Doğru kapı.” Annen ona bakıyor, bir şey demiyor.'],
      [N, 'Hayati Bey’in odası: bayrak, ahşap masa ve takvim bu sefer doğru ayda. Hayati Bey ilk kez ayağa kalkıp elini uzatıyor.'],
      [N, 'Hayati Bey’in masasında ince belli bir çay bardağı. Feride Hanım’ın bardağı geliyor aklına. Bardaklar aynı, bekleyenler başka.'],
      ['dayi', 'Hayati Bey, bizim yeğen. Söylemiştim. Gönlü devlette.'],
      [N, 'Dayın bunu kapının eşiğinden söyleyip geri çekiliyor. Hayati Bey hafifçe gülümsüyor. “Gönlü nerede, kendisi söyler” diyor.'],
      [N, 'Sorular geliyor: okul, bölüm, neden devlet. On yirmi, on otuz. Telefon cebinde titriyor: bir, iki, üç.'],
      [N, 'Hayati Bey bir soru daha soruyor: “Beş yıl sonra kendinizi nerede görüyorsunuz?” Pencereden bakıyorsun: martı, çatı, anten. Karaköy buradan görünmüyor.'],
      [N, 'On kırkta telefonun dördüncü kez titriyor. Hayati Bey kaşlarını kaldırıyor. “Açın” diyor. Açıyorsun; Defne.'],
      [N, 'Defne’nin mesajı: “Neredesin? Cem geldi. Feride Hanım geldi. Tolga havalimanından geliyor, yirmi dakikası var. Kaan burada, Selma izin verdi. Herkes burada. Sen yoksun.”'],
      [N, 'Hayati Bey gözlüğünün üstünden seni izliyor. Kapının camında annenin silueti var; koridorda, ayakta.'],
      ['dayi', 'Kızım, oğlum, ne oluyor? Hayati Bey bekliyor!'],
      [N, 'Dayın kapıdan kafasını uzatıyor, annen kolundan çekip kapıyı kapatıyor. Hayati Bey gülüyor. Bu filmi daha önce izlemiş.'],
      ['dayi', 'Ablacığım, bırak, ben...'],
      [N, 'Annenin alçak ama net sesi koridordan geliyor: “Necmi. Sus. Bu sefer kapıyı o seçecek.”']],
      ipucu: 'Bir kapıdan girdin. Şimdi içeride mi kalacaksın, yoksa koşacak mısın? İkisinin de bir bedeli, ikisinin de bir hayatı var.',
      choices: [
        { t: 'Telefonu kapat. “Devam edelim Hayati Bey.” Mülakatı bitir.', to: 'e_memur', set: 'tapu_bitir', guven: { anne: +2 } },
        { t: '“Özür dilerim Hayati Bey. Gitmem lazım.” Kalk, koş.', to: 'z1b', set: 'tapu_kos', guven: { kaan: +1 } }] },

    z1b: { set: 'resmi_daire', on: ['anne'], lines: [
      [N, 'Hayati Bey başını sallıyor. “Kızım da öyle kalkmıştı” diyor. “Berlin.” Kapıyı sana kendisi açıyor.'],
      [N, 'Annen seni görünce anlıyor, çantasından katlanmış taksi parası çıkarıyor. “Koş. Kapıyı ben kapatmıyorum. Sen açıyorsun. Koş.”'],
      [N, 'Dayın koridorun ucunda, kravatı gevşek. Bir şey diyecek oluyor, annene bakıp elini kaldırıyor. “Git” diyor, kendine şaşırarak. “Git bakalım reklamcı.”'],
      [N, 'Merdivenden inip sokağa çıkıyorsun ve bir taksiye atlıyorsun: Kurtuluş’tan Karaköy’e. Saat on kırk iki.'],
      [N, 'Taksinin camından Kurtuluş geçiyor: bir terzi, bir fırın, bir postane, önünde mektup sepetli bir bisiklet.'],
      [N, 'Taksi Tarlabaşı’nda trafiğe takılıyor. Radyoda başka bir markanın çay reklamı. Gülüyorsun. Şoför aynadan bakıyor: “Yetişeceğiz. Yirmi yıldır herkese yetiştim.”'],
      [N, 'Kaan’dan mesaj: “Feride geldi. Cem geldi. Tolga havalimanından çıktı. Bekliyoruz. Seni.” Taksi köprüye çıkıyor.'],
      [N, 'Karaköy, hanın kapısı, seksen altı basamak. Koşuyorsun. Kırk üçüncüde bir nefes, kalanı ikişer ikişer.']],
      next: 'z2y' },

    z2: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Metroda saat dokuz kırk, Karaköy’de dokuz elli beş, sonra seksen altı basamak. Dördüncü katın mavi kapısında Defne termosuyla bekliyor.'],
      ['defne', 'Geldin. Biliyordum. Bilmiyordum. Gel. Bir saat. Bir provası daha.'],
      [N, 'Ofis bu sabah başka bir ofis: masalar silinmiş, kavanoz parlatılmış. Selma Hanım’ın terlikleri yeni, bordo. Nurten Abla saçını yaptırmış. Kimse bahsetmiyor, herkes fark etmiş.'],
      [N, 'Tolga’nın masası boş, kupa yok, plaket tozlu. Dünden kalma bir simit poşeti, içinde katılaşmış simit.'],
      [N, 'Defne’yle Demlik’te sunumu bir kere daha baştan sona geçiyorsunuz. Nurten Abla boynundaki anahtarla çekmeceyi açıp kendi şifresiyle tek kopyayı basıyor.'],
      [N, 'İlk cümle Defne’den, ikincisi senden, sonra tersten. Bir ara Brif klavyeye basıyor, ekrana bir satır saçma harf yazılıyor. Gülüyorsunuz, gerginlik dağılıyor. Kedinin de bir sunum fikri var.'],
      [N, 'Kaan dokuzu çeyrek geçe geliyor. Kapıda sana bakıp başını sallıyor, tek kelime yok. Çekmecesinden bir şey alıp cebine koyuyor.'],
      [N, 'On buçukta tapudan arıyorlar, açmıyorsun. Annenden mesaj: “Hayati Bey’e ben söyledim. Kapı açık dedi. Koş.”']],
      next: 'z2y' },

    z2y: { set: 'ofis', on: ['kaan', 'arda', 'defne'], lines: [
      [N, 'Son dakikalar. Kaan Demlik’in kapısında, siyah ceketiyle. Arda aşağıda, kafenin arkasındaki turuncu ışıkta. Defne yanında, termosunu sıkıyor.'],
      [N, 'Pazar akşamı Kaan’la iskeledeydin ve bardağında tek bir kelime vardı: “Yarın.” Yarın bugün oldu.', 'pazar_kaan'],
      [N, 'Pazar akşamı Arda’yla simit yemiştin; hanın altında turuncu bir ışık yanıyordu. Bu sabah da yanıyor.', 'pazar_arda'],
      [N, 'Pazar akşamı Defne’yle balıkçıya sunum yapmıştınız; ilk müşteriniz beş dakika beklemişti.', 'pazar_defne'],
      [N, 'Pazar akşamını balkonda annenle babanla, üçünüz birlikte geçirmiştin; babanın kuşları hâlâ aklında.', 'pazar_aile'],
      [N, 'Sabah tapuda bir saat geçirdin. Şimdi nefes nefese buradasın, yakan yamuk. Defne bir kere düzeltiyor, annen gibi.', 'tapu_kos'],
      [N, 'Sabah doğrudan buraya geldin ve bir saatlik provanın sesi hâlâ kulağında; her cümle yerli yerinde, her nefes sayılmış.', 'kavanoz_git'],
      [N, 'Demlik’e girmeden önce bir kişiye tek bir cümle söyleyebilirsin; odaya onunla gireceksin.']],
      sure: 10,
      ipucu: 'Odaya girmeden önceki son cümle, odanın içinde kulağında olacak.',
      choices: [
        { t: 'Kaan’a: “Kırmızı kalemin yanında mı?”', to: 'g10sira', set: 'yol_kaan', guven: { kaan: +1 }, adim: 'i10_demlik.yol' },
        { t: 'Arda’ya mesaj: “Işığı açık tut.”', to: 'g10sira', set: 'yol_arda', guven: { arda: +1 }, adim: 'i10_demlik.yol' },
        { t: 'Bir şey diyemiyorsun. Defne’nin elini tutuyorsun: “Ortak.”', to: 'g10sira', set: 'yol_defne', guven: { defne: +1 }, varsayilan: true, adim: 'i10_demlik.yol' }] },

    z2n: { set: 'ofis', on: ['nurten', 'selma'], lines: [
      [N, 'Kapının yanında Nurten Abla, elinde kalın kâğıda basılmış tek kopya, boynunda anahtar. Seni görünce dosyayı göğsüne bastırıyor.'],
      ['nurten', 'Kendi şifremle bastım. Kendi adımla. Yirmi altı yılda ilk kez yazıcı benim adımı bildi. Ben bir şey demiyorum. Ama elim titredi.'],
      [N, 'Dosyanın kapağında Nurten Abla’nın notu: “Yalınkat. Doğru yazıldı. Kontrol ettim. N.”'],
      [N, 'Sabah yedide sana sormuştu, ı ile mi diye. Kapakta ı ile, iki kere kontrol edilmiş.', 'g10_nurten_hazir'],
      [N, 'Sabahki mesajından beri kapağı üç kere okumuş. Parmağı hâlâ ı harfinin üstünde.', 'g10_nurten_tedirgin'],
      [N, 'Nurten Abla lokum kutusunu iki parmağıyla sana itiyor. Maaş gününden beri böyle.', 'g5_nurten_ortak'],
      [N, 'Kavanozdan çıkan kâğıdı Feride Hanım’ın önünde söyleyecekti; söz vermişti. Elleri dosya yüzünden değil, bu yüzden titriyor.', 'nurten_soyle'],
      [N, 'Selma Hanım bordo terlikleriyle kavanozun önünde. Bir kâğıt çekiyor, okuyor, gülümseyip sana uzatıyor.'],
      [N, 'Kâğıtta yuvarlak, düzgün bir el yazısı var; annenin el yazısı. Perşembe günü kavanoza attığı kâğıt bu: “Kapıyı kapatmayacağım.”', 'anne_selma'],
      [N, 'Kâğıtta Selma Hanım’ın yeşil mürekkebiyle tek bir kelime var: “Bekle.” Altında: “Ama çok değil.”', '!anne_selma'],
      [N, 'Selma Hanım kâğıdı geri alıp sana bakıyor, gözlüğünün üstünden.']],
      next: 'g10kanit' },

    z2m: { set: 'ofis', on: ['nurten', 'selma'], lines: [
      ['selma', 'Saat on bir. İçeri girdiğimizde ben bir şey söylemeyeceğim. Bu oda bugün senin. Yirmi beş yıldır ilk kez kavanoz bir stajyerin elinde.'],
      [N, 'Demlik’in camlı kapısı açık; içeriden çay kokusu ve pahalı, keskin bir parfüm geliyor. Cem Parlak gelmiş.']],
      next: 'z3' },

    // Mini oyun (sıra): Demlik için çayı Feride Hanım'ın dedesinin usulüyle demle.
    g10sira: { set: 'ofis', on: ['nurten'], lines: [
      ['nurten', 'Çayı sen demle. Bugün müşteri çaycının torunu. Benim demim olmaz.'],
      [N, 'Mutfakta kapağı kırık ocak, bir demlik, on iki bardak. Feride Hanım ilk gün dedesinin usulünü anlatmıştı.']],
      ipucu: 'Önce su kaynar, demlik ısınır. Çay demliğe, üstüne kaynar su. Feride Hanım’ın dedesi tam o an pencereyi açardı. Sonra beş dakika, telefon ters. En son bardaklar.',
      oyun: { tur: 'sira', soru: 'Çayı usulüyle demle.', hata: 2,
        kartlar: ['Suyu kaynat', 'Demliği sıcak suyla ısıt', 'Çayı koy, üstüne kaynar su', 'Pencereyi aç', 'Beş dakika bekle, telefonu ters çevir', 'Bardaklara dök'],
        sonucMetni: { dogru: 'Demlik tavşan kanı. Pencereden Haliç’in sesi giriyor, çayın içine.', yanlis: 'Pencereyi en son açınca çay dışarıyı içine almıyor. Nurten Abla kaşını kaldırıyor.' } },
      choices: [
        { t: 'Çay demlendi.', to: 'g10sira_iyi', sonuc: 'dogru', set: 'g10_cay_demli', adim: 'i10_demlik.cay' },
        { t: 'Çay açık kaldı.', to: 'g10sira_kotu', set: 'g10_cay_acik' }] },

    g10sira_iyi: { set: 'ofis', on: ['nurten'], lines: [
      ['nurten', 'Beş dakika. Telefon ters. Kampanyanın kendisini mutfakta yaptın, haberin var mı?'],
      [N, 'Nurten Abla on iki bardağı tepsiye diziyor. Hiçbiri kırık değil.']],
      next: 'g10kapi' },

    g10sira_kotu: { set: 'ofis', on: ['nurten'], lines: [
      ['nurten', 'Olsun. Açık çay da çaydır. Ben bir şey demiyorum.'],
      [N, 'Nurten Abla demliğin kapağını kaldırıp içine bakıyor, iç çekiyor, kapatıyor.']],
      next: 'g10kapi' },

    // Mini oyun (kanıt): Selma Hanım "o his çantanda mı?"
    // Demlik'in kapısında Kaan ile Defne (uzun karşılıklı konuşma).
    g10kapi: { set: 'ofis', on: ['kaan', 'defne'], lines: [
      [N, 'Demlik’in kapısında Kaan ile Defne. İkisi de kapının kolunu tutmak istiyor, ikisi de tutmuyor.'],
      ['defne', 'Sen izindesin. Kapıyı ben açarım.'],
      ['kaan', 'İzinliyim ama kapı benim dönemimden kalma. Kolu sıkışır.'],
      ['defne', 'Kolunu dün yağladım.'],
      ['kaan', 'Ne zaman?'],
      ['defne', 'Sen yokken. Sen yokken bir sürü şey yaptık.'],
      [N, 'Kaan bir an susuyor. Sonra gülüyor. Ofiste kimsenin görmediği bir gülüş.'],
      ['kaan', 'İyi. Bu sefer ben dinleyeceğim. Kalem cebimde kalsın.'],
      ['defne', 'Son sayfada bir virgül var. Onu sen çiz.'],
      ['kaan', 'Virgülü sunumdan sonra çizerim. Önce dinleyeyim.'],
      [N, 'İkisi birden sana bakıyor. Kapının kolu hâlâ kimsede değil.']],
      next: 'z2n' },

    g10kanit: { set: 'ofis', on: ['selma', 'nurten'], lines: [
      ['selma', 'Feride bir fikir değil, bir his satın alacak. O his çantanda mı? Göster bakayım.'],
      [N, 'Çantanı açıyorsun. Sabah mutfak masasından bir şey aldın. Bir de her zamanki yükler.']],
      ipucu: 'USB bellekte dosya var, his yok. Sabah masadan aldığın şeyi hatırla.',
      oyun: { tur: 'kanit', kim: 'selma', soru: 'Selma Hanım’a ne gösteriyorsun?', esyalar: [
        { id: 'bardak', ad: 'Feride Hanım’ın bardağı', t: 'Peçeteye sarılı, ince belli.', if: 'al_bardak', sonuc: 'dogru', tepki: 'Selma Hanım bardağı ışığa tutuyor. “Bunun başı oldu. Sonunu bugün görelim.”' },
        { id: 'cizim', ad: 'Babanın karikatürü', t: 'Bisikletli postacı, çantasından kuşlar.', if: 'al_cizim', sonuc: 'dogru', tepki: 'Selma Hanım karikatüre uzun uzun bakıyor. “Kırk yıl beklemiş bir çizgi. Feride bunu sever.”' },
        { id: 'kap', ad: 'Annenin saklama kabı', t: 'Sarı notlu. Altı dolma.', if: 'al_kap', sonuc: 'dogru', tepki: 'Selma Hanım kabın notunu okuyor ve gülüyor. “His bu işte. Bir anne, bir kap, bir not.”' },
        { id: 'usb', ad: 'USB bellek', t: 'Final_Gercek_v10. Şifresi sende ve Defne’de.', sonuc: 'yanlis', tepki: 'Selma Hanım belleği geri veriyor. “Bu dosya. Ben sana his dedim.”' },
        { id: 'kpss', ad: 'KPSS kitabı', t: 'İki aydır çantanın dibinde.', sonuc: 'komik', tepki: 'Selma Hanım kitabı çevirip arkasına bakıyor. “Bunun da bir hissi var. Ama bugün değil.”' }] },
      choices: [
        { t: 'Selma Hanım hissi gördü.', to: 'g10kanit_iyi', sonuc: 'dogru', set: 'g10_his_tamam', adim: 'i10_demlik.his' },
        { t: 'His çantada kaldı.', to: 'g10kanit_kotu', set: 'g10_his_yok' }] },

    g10kanit_iyi: { set: 'ofis', on: ['selma'], lines: [
      ['selma', 'Masanın kenarına koy. Göstermek zorunda değilsin. Görecek.'],
      [N, 'Selma Hanım terliklerini düzeltiyor. İlk kez bir sunumdan önce ayakkabı giymeyi düşünüyor gibi.']],
      next: 'z2m' },

    g10kanit_kotu: { set: 'ofis', on: ['selma'], lines: [
      ['selma', 'Peki. His bazen içeride bulunur. Gir bakalım.'],
      [N, 'Çantanın fermuarını kapatıyorsun. İçindeki şey bir yerde sessizce duruyor.']],
      next: 'z2m' },

    z3: { set: 'ofis', on: ['feride', 'selma', 'cem', 'kaan', 'defne', 'nurten'], lines: [
      [N, 'Kaan cebinden kırmızı keçeli kalemi çıkarıp gösteriyor; kayıp sanılan kalem. “Bugün için” diyor.', 'yol_kaan'],
      [N, 'Arda’nın cevabı üç saniyede geliyor: bir fotoğraf. Pencerenin önünde turuncu bir masa; ışık açık.', 'yol_arda'],
      [N, 'Defne elini sıkıyor. “Ortak” diyor ve termosunu masaya koyuyor; ilk kez bir toplantıda termossuz oturacak.', 'yol_defne'],
      [N, 'Demlik, saat on bir. Ortada demlik, on iki bardak. Başköşede Feride Hanım, yanında terlikli Selma Hanım.'],
      [N, 'Pencereden Haliç: gri, sakin, köprüde oltalar, iskeleye yanaşan bir vapur. İlk günkü gibi.'],
      [N, 'Karşıda açık gri takımlı Cem Parlak, arkasında iki genç. Biri Defne’nin kuzeni Ozan. Ozan yere bakıyor.'],
      [N, 'Kapının yanında Kaan ayakta; Nurten Abla elinde kalın kâğıda basılmış tek kopyayla duruyor. Hasır sepette on dört telefon var.'],
      [N, 'Feride Hanım bardağını kokluyor, bir şey demiyor. Cem Parlak telefonunu sepete koymak istememişti. Selma Hanım terlikleriyle sepetin önüne dikilince koydu. Bir patron bir çift terliğe yenildi.'],
      [N, 'Çay tam demli. Pencere aralık. Feride Hanım burnunu bardağa bir kere daha yaklaştırıyor.', 'g10_cay_demli'],
      [N, 'Çay biraz açık kalmış. Feride Hanım bir şey demiyor ama bardağı ışığa tutuyor.', 'g10_cay_acik'],
      [N, 'Brif yazıcının üstünde, gözleri açık. Bütün sabah uyumadı; odanın havası onu da tetikte tutuyor.'],
      [N, 'Kapı açılıyor, Tolga giriyor: saç dağınık, gözler uykusuz, elinde valiz ve kupa. “Kusura bakmayın. Milano’dan.” Kimse bir şey demiyor. Kupasını kulpu sana dönük koyuyor.'],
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
      [N, 'Selma Hanım’ın kuralı aklında: kanıtsız bir isim kavanoza bile atılmaz. Elindekini say. Kimsenin acelesi yok, senin de.', 'i10_demlik'],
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
      [N, 'Kupa: Kaynak_K klasöründeki on sekizinci fotoğraf. Sızan sayfaların yanında “...EN İYİ ABİSİ.” Kulpta yapıştırıcı izi. Masadaki kupanın aynısı.', 'delil_kupa'],
      [N, 'Kanarya: dört kapanış ve C yalnızca Tolga’ya verildi. Parlak’ın cuma günü Feride Hanım’a gösterdiği son kare: “Beşinci dakika senin.” C.', 'delil_kanarya'],
      [N, 'Her yudum bir mola: Kaan’ın çekmecesinde reddedilmiş bir cümle, üç ay sonra Parlak’ın reklamında.', 'eski_sizinti'],
      [N, 'Cuma gecesi kafede kaydettiğin ses, şimdi masanın üstünde: “Tolga ucuzdur. Bir okul taksiti, bir bilet, on yıllık bir sessizlik.”', 'cem_kayit'],
      ['nurten', 'Bir de bu. On yıl önce kavanoza ben attım. Bir bardak yeter. Benim el yazım. Ben bir şey demiyorum. Bu sefer diyorum.', 'nurten_soyle'],
      [N, 'Her kanıtta Feride Hanım’ın yüzünde bir şey yerine oturuyor. Selma Hanım hiçbir şey demiyor. Sadece terliklerini birbirine yaklaştırıyor.'],
      [N, 'Demlik susuyor. Cem Parlak avukatını aramak için telefonunu arıyor. Telefon kapıdaki sepette. Terliklerin intikamı.'],
      [N, 'Tolga kıpırdamıyor. Sonra kupasını kulpundan alıyor; kulp dayanıyor.'],
      [N, 'Defne’nin eli senin elinde; ne zaman tuttuğunu bilmiyorsun, sıkıyor. Kuzeni Ozan kapıda, ama Defne ona değil sana bakıyor.'],
      [N, 'Tolga kupadaki harflere bakıyor: dünyanın en iyi abisi. Acı, kısa bir gülümseme. Kupayı demliğin yanına bırakıyor.'],
      ['tolga', 'Doğru. Hepsi doğru. Kâğıdı ben bastım, fotoğrafladım, yolladım. On yıl önce de. Nurten’in kâğıdı da. Selma’nın fikri de. Cem bana bir bilet aldı; kızımı gördüm. Yalnızca bunun için değil. Hızlı olan kazanır sandım. Ben hiç kazanmadım. Özür dilerim, Nurten. Defne, senin adını kullandım. Çırak... sana söyleyecek bir şey bulamıyorum.'],
      ['feride', 'Cem Bey. Bu odadan çıkabilirsiniz. Yalınkat Parlak’la çalışmayacak. Bugün değil, hiçbir zaman.'],
      [N, 'Cem bir şey diyecek oluyor, Feride Hanım eliyle susturuyor. Ozan da kalkıyor, Defne’nin yanından geçerken sadece “Bayramda” diyor. Defne başını sallıyor.'],
      [N, 'Tolga oturduğu yerde, valizi ayağının dibinde. Nurten Abla bir lokumu ona doğru itiyor. Tolga lokuma bakıyor, almıyor. Sessizce ağlıyor.'],
      ['selma', 'Tolga. Sonra konuşacağız. Ben ve sen. On yıl önceki gibi. Şimdi bırak, çocuklar sunsun.'],
      [N, 'Cem Parlak kapıda sepetten telefonunu alırken Brif yazıcının üstünden ona tıslıyor; sekiz yıldır kimseye tıslamayan kedi. Kedinin kararı da kesin.']],
      next: 'z6' },

    z4z: { set: 'ofis', on: ['feride', 'cem', 'tolga', 'selma'], lines: [
      [N, 'Telefonunu açıyorsun: Yalnıkat, belki bir yazıcı kaydı, bir şüphe, bir his. Ama yan yana koyunca ortaya çıkan şey bir masa, bir abi ve bir tahmin.'],
      [N, 'Kanıtların bir yere varıyor ama sona varmıyor. Feride Hanım’ın kaşları kalkıyor. Selma Hanım bir şey daha bekliyor. Gelmiyor.'],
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
      [N, 'Tolga kupayı kulpundan tutuyor, sesi titremiyor. On dört yıl başkalarının cümlelerini güzelleştiren adam ilk defa kendi cümlesini söylüyor.'],
      [N, 'Feride Hanım bir süre gözlerini kapatıp açıyor. “Bunu sizden duymak istiyordum” diyor Tolga’ya. “Başkasından değil.”'],
      [N, 'Nurten Abla sessizce ağlıyor. Selma Hanım gözlüğünü masaya bırakıp bir an elini Tolga’nın elinin üstüne koyuyor.'],
      ['feride', 'Cem Bey. Çıkabilirsiniz. Yalınkat Parlak’la çalışmayacak.'],
      [N, 'Cem Parlak bir an Tolga’ya bakıyor. “Sen hep aynısın” diyor alçak sesle. Tolga başını kaldırıyor. “Hayır” diyor. “Bugün değil.”'],
      [N, 'Cem çıkıyor. Tolga ayağa kalkıyor. “Selma, istifam masanda olacak.” Kapıda sana dönüyor. “Sen iyi bir çıraksın. Bunu benden iyi yaptın: bekledin.”']],
      next: 'z6' },

    z6: { set: 'ofis', on: ['feride', 'selma', 'defne', 'kaan', 'nurten'], lines: [
      [N, 'Tolga valizini alıp kapıda duruyor. Selma Hanım’a, Nurten Abla’ya, sana bakıyor. Kupayı masada bırakıyor. “Burada kalsın. Bir gün Elif gelip alır.”'],
      [N, 'Oda boşalıyor ve yeniden doluyor. Selma Hanım bardakları tazeliyor, Feride Hanım arkasına yaslanıyor. “Şimdi” diyor. “Dinliyorum.”'],
      [N, 'Sen başlıyorsun: ilk iki kelime, sonra Kadıköy, kum saati, on iki yabancı. Kendi sesin Demlik’in camlarında yankılanıyor.', 'sunum_sen'],
      [N, 'Defne başlıyor ve sesi titremiyor. İlk sayfada iki kelime var, senin kelimelerin; Defne bunu herkesin önünde söylüyor: “Bu iki kelime benim değil.”', 'sunum_defne'],
      [N, 'Birlikte başlıyorsunuz. Bir cümleyi sen açıyorsun, Defne kapatıyor, sonra tersi. Selma Hanım bir sevinecek bir sinirlenecek demişti. Sadece seviniyor.', 'sunum_birlikte'],
      [N, 'Ekranda Kadıköy ve Kemal Amca’nın zarları: “Ömrüm beklemekle geçti.” Feride Hanım’ın dudakları kıpırdıyor.', 'roportaj_tavla'],
      [N, 'Ekranda Kadıköy; kaykaylı Ece beşinci dakikada annesini arıyor. Feride Hanım sepetteki telefonunu hatırlıyor.', 'roportaj_kaykay'],
      [N, 'Ekranda Kadıköy; kavga eden çift beşinci dakikada el ele. Feride Hanım gülümsüyor.', 'roportaj_cift'],
      [N, 'Ortada bir kelime aklından uçuyor, Demlik susuyor. Defne bekliyor, Kaan kapıda kıpırdamıyor. Kelime geri geliyor: beklemek. Devam.'],
      [N, 'Kapanış: bir çay bardağının ağzından kuşlar uçuyor; babanın kırk yıllık çizgisi. “Bekleyen kuşlarını salar.” Feride Hanım gözlüğünü çıkarıyor.', 'kapanis_kus'],
      [N, 'Kapanış: ters bir kum saati, son kum tanesi yukarı süzülüyor. “Beklediğin zaman senindir.” Kaan kapının yanında gülümsüyor.', 'kapanis_kum'],
      [N, 'Kapanış: boş, ince belli bir bardak. “Bir bardak yeter.” Altında küçük harflerle bir ad: Nurten. Nurten Abla ağzını eliyle kapatıyor.', 'kapanis_bardak'],
      [N, 'Cem’in sandalyesi ya boş ya da Cem kollarını kavuşturmuş, dinlemiyormuş gibi dinliyor. İkisinde de bu odada artık sözü yok.'],
      [N, 'Feride Hanım bir kere bile not almadı. Dinledi. Dedesinin penceresinden bakar gibi.'],
      [N, 'Kapanış karesi bu sabah da sizindi, çünkü cuma günü Parlak’ın gösterdiği C bir kanaryaydı.', '!tuzak_yok'],
      [N, 'Çantandaki şey masanın kenarında, Feride Hanım’ın görebileceği yerde. Sunum boyunca iki kere ona bakıyor.', 'g10_his_tamam'],
      [N, 'Çantandaki şey çantada kalıyor. Sunum kendi ayakları üstünde duruyor, biraz titrek.', 'g10_his_yok'],
      [N, 'Sunum yirmi dakika sürüyor. Telefonlar sepette, kimse saatine bile bakmıyor. Feride Hanım bile.'],
      [N, 'Son sayfada demlikten masaya biraz çay dökülüyor. Kimse silmiyor. Masada tavşan kanı bir halka kalıyor.'],
      [N, 'Feride Hanım bir süre bir şey söylemiyor. Bardağını kaldırıp kokluyor, sonra sana dönüyor.'],
      ['feride', 'Bir şey soracağım. İlk gün de sormuştum: sorusu olan var mı? Şimdi ben soruyorum. Bu iki kelime. Demini bekle. Kimin?']],
      ipucu: 'Bu sorunun cevabı, iki ay boyunca bir fikrin kime ait olduğunu söyleyecek. Ama belki asıl söyleyeceği, senin kim olduğun.',
      choices: [
        { t: '“Benim. İlk gün sizin bardağınıza bakarken aklıma geldi.”', to: 'z6b', set: 'iki_kelime_ben', guven: { kaan: +1 } },
        { t: '“Takımın. Ben ilk ikisini söyledim; kalanını herkes.”', to: 'z6b', set: 'iki_kelime_takim', guven: { defne: +1 } },
        { t: '“Bir bardağın. Nurten Abla’nın on yıl önceki bardağının.”', to: 'z6b', set: 'iki_kelime_nurten', guven: { anne: +1 } }] },

    z6b: { set: 'ofis', on: ['feride', 'selma', 'kaan', 'defne'], lines: [
      [N, 'Cevabın camlarda yankılanıyor. Feride Hanım susuyor, sonra gözlerini kapatıyor. İlk gün birinin yapmasını istediği gibi.'],
      [N, 'Feride Hanım gülümsüyor, göz kenarındaki çizgiler geri geliyor. “Bardağı saklamışsın.” Çantandan peçeteye sarılı, sapasağlam bardağı çıkarıyorsun.', 'al_bardak'],
      [N, 'Feride Hanım babanın karikatürünü soruyor. Uzatıyorsun, uzun uzun bakıyor. “Bunu çerçeveletip Rize’deki fabrikaya asacağım. Dedemin penceresinin yanına.” Baban duyunca bıyığı yerinden oynayacak.', 'al_cizim'],
      [N, 'Feride Hanım saklama kabını görüyor. “O ne?” Açıyorsun: altı dolma. Bir tane alıp “Biri kimseye” notuna bakıyor, gülüyor. Annenin dolması bir müşteri daha fethetti.', 'al_kap'],
      ['feride', 'Kavanoz. Yalınkat sizinle. İki yıl. Sözleşme yarın.'],
      [N, 'Bir an sessizlik. Sonra Nurten Abla’nın hesap makinesi yere düşüyor, herkes gülüyor. Defne sarılıyor, Selma Hanım terliklerini çıkarıp halıya basıyor.'],
      [N, 'Kaan kapının yanında ilk defa herkesin önünde gülüyor. Kırmızı kalemi kadeh gibi kaldırıyor. Nurten Abla bağırıyor: “Ofiste kırmızı kalem yok!”'],
      [N, 'Pervaza bir martı konuyor. Selma Hanım pencereyi açıyor, martı uçmuyor. Haliç’in havası içeri doluyor. Çay dışarıyı da içine almalı.'],
      ['selma', 'Kadro. Bunu konuşacağız. Ama önce bir şey söyleyeceğim: bugün bu odada kimin fikri olduğu değil, kimin beklediği önemliydi. Sen bekledin.'],
      [N, 'Nurten Abla kırık ocağa yeni bir demlik koyuyor. Herkese, Feride Hanım’a, kapıdaki Kaan’a, kendi kupasına.'],
      [N, 'Feride Hanım giderken kapıda durup sana dönüyor. “Bardağı sakla” diyor yine. “Bir şeyin başı oldu. Sonunu sen yazacaksın.”'],
      [N, 'Saat bir, herkes dağılıyor. Kaan ceketi omzunda kapıda. Aşağıda, hanın altında turuncu bir ışık. Selma Hanım’ın masasında üstünde adın yazılı kadro bordrosu.'],
      [N, 'Defne yanına geliyor. “Ne yapacaksın?” demiyor, ıhlamurlu termosunu uzatıyor. Bir yudum alıyorsun. “Hangisi olursa” diyor. “Ortak.”'],
      [N, 'Annenden mesaj: “Bitti mi?” Altında babandan, ilk defa kendi telefonundan: “KUŞLAR NASIL?” Büyük harf tuşunu keşfetmiş, bırakmaya niyeti yok.'],
      [N, 'Bugün bir odada herkes sana baktı ve sen kendi sesini duydun. Şimdi hangi kapı açıksa, ona yürü.', 'i10_demlik'],
      [N, 'Bir yol seçmen gerekiyor; bugünün akşamı için, belki daha uzun bir şey için.']],
      ipucu: 'Bir kadro, bir kalem, bir masa. Hangisine yürürsen orası evin olur. Ama yalnızca gerçekten yakın olduğun birinin kapısı açılır.',
      choices: [
        { t: 'Kaan’ın yanına git. İskeleye.', to: 'e_kalem', set: 'son_kaan', if: 'kaan>=4' },
        { t: 'Aşağı in. Arda’nın turuncu masasına.', to: 'e_kose', set: 'son_arda', if: 'arda>=4' },
        { t: 'Selma Hanım’ın masasına git. Kadroyu kabul et.', to: 'e_sahne', set: 'son_kadro' }] },

    z7: { set: 'ofis', on: ['feride', 'cem', 'selma', 'nurten'], lines: [
      [N, 'Kanıtsız ismi geri aldın. Cem kazandığını sanıp gülümsüyor, Tolga başını eğmiş. Selma Hanım sana kızgın değil, bir şey öğrenmiş gibi bakıyor.', 'zayif_birak'],
      [N, 'İsim vermedin. Selma Hanım’ın kaşları bir milim kalkıp iniyor; Feride Hanım’ın gözleri merakla sende.', 'isim_yok'],
      [N, 'İsim yok. Feride Hanım kaşlarını kaldırıyor. “Peki” diyor. “Bakalım.” Cem Parlak arkasına yaslanıp gülümsüyor.'],
      [N, 'Defne laptopu projektöre bağlıyor, ilk sayfa açılıyor. Tam o anda ekran kararıyor. Brif yazıcıdan atlarken kabloya dolanıp çekmiş. Kavanoz’un en kıdemli çalışanı sabotajı da üstlendi.'],
      [N, 'Brif yazıcıda kuyruğunu toplamış bakıyor. Suçlu bakışı değil. Sekiz yıldır her şeyi görmüş bir kedinin bakışı.'],
      [N, 'Ekran yok, Selma Hanım’ın kuralı yüzünden kâğıt da yok. Nurten Abla’nın tek kopyası kapıda, kahve lekesinin altında. Cem gülüyor, Feride Hanım saatine bakıyor.'],
      [N, 'Defne sana bakıyor; gözlerinde panik değil, bir soru var: ortak, ne yapıyoruz? Kaan kapının yanında bir adım atıyor, sonra duruyor; bu senin odan.'],
      [N, 'Tolga masanın ucunda, kupası önünde; gözleri sende ama bir şey söylemiyor. Bugün kimse ona bir şey söylemedi; kimse bir isim söylemedi.'],
      [N, 'Feride Hanım saatine bakıyor, Cem kalkmaya hazırlanıyor. Kafanda kavanozdaki ilk not dönüyor: “Kimse okumayacak. Ya da herkes okuyacak.”'],
      [N, 'Elinde ne var? Bir masa, on iki bardak, bir demlik, bir hasır sepet. Bir de Nurten Abla’nın masasında bir lokum kutusu.']],
      ipucu: 'Bir sunum bazen ekranda değil, masada olur. Elindeki en küçük şey, en büyük cümleyi kurabilir.',
      choices: [
        { t: 'Lokum kutusunu al. Masanın ortasına koy. Çay doldur.', to: 'e_cay', set: 'cay_lokum', guven: { anne: +1 } },
        { t: 'Hasır sepeti al. “Telefonlarınızı da koyun. Cem Bey, sizinki de.”', to: 'e_cay', set: 'cay_sepet', guven: { defne: +1 } },
        { t: 'Brif’i yazıcıdan al, masaya koy. “Beş dakika. Kedi bile bekliyor.”', to: 'e_cay', set: 'cay_brif', guven: { kaan: +1 } }] },

    ...sonlar
  }
};
