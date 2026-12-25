import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 6: "Yedinci Madde"
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: hastane (gece, sabah), sokak (dükkân önü), resmi_daire (avukat-noter odası), apartman (Hikmet Bey'in sitesi), ev (gece).
// KARAKTERLER: anne, riza, sevgul, tuncay, emre, kerem, melis, hikmet, ozan.
// Okunan önceki bayraklar: kart_riza, denetim_anlat, gece_bekle / gece_iceri / gece_kerem, hikmet_yuz / hikmet_red / hikmet_pazarlik,
//   delil_fare, delil_anahtar, delil_yorum, melis_git, anne_gercek, emre_yok, fare_tuzak.
// Bu bölümün bayrakları:
//   kagit_oku / kagit_sakla / kagit_anne           Rıza'nın verdiği kâğıt (oku ve anne: delil madde7)
//   kepenk_ac / kepenk_kapat / kepenk_sevgul       Rıza yoğun bakımdayken dükkân
//   yardim_kabul / yardim_red / yardim_ode         mahallenin yardımı
//   plan_hisse / plan_kredi / plan_cansu           dokuz milyonu nasıl bulacaksın
//   ozan_polis / ozan_koz / ozan_af                Hikmet'in sitesinde Ozan

export const cast = {};

export const bolum6 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev d6_madde, yan d6_yan. f0 süreli karar (varsayılan kagit_sakla).
  //   f2c -> g6sohbet (sohbet): gece Rıza Dayı hemşirenin telefonundan büyük harfle yazıyor -> g6_tost_otuz / g6_tost_kirk (f5’te anılır) -> f3
  //   f4 bölündü: kapı ve Ozan’ın ayakkabısı f4’te, anlatım ve karar f4k’de. Arada g6kanit (kanıt): Hikmet Bey “Gösterin” der ->
  //     g6_hikmet_gordu / g6_hikmet_kibar (f4k’de anılır)
  start: 'g6soguk',
  onceki: [
    ['Rıza Dayı kaldırımda fenalaştı. Ambulansın kapısında sana sararmış bir kâğıt verdi.'],
    ['Denetimde her şeyi anlattın. Kerem tutanağa “ihbar asılsız” yazdı.', 'denetim_anlat'],
    ['Gece ikide kapüşonluyu videoya çektin. Beyaz-turuncu ayakkabılar.', 'gece_bekle'],
    ['Hikmet Bey’e arka kapının yedek anahtarını sordun. Sustu.', 'hikmet_yuz'],
    ['Taburenin dibinde beyaz-turuncu bir bağcık buldun.', 'g5_bagcik'],
    ['Fareyi kutusuyla tezgâhın altına geri koydun, telefon kayıttaydı.', 'fare_tuzak']],
  gorevler: [
    { id: 'd6_madde', ad: 'Yedinci madde', alt: 'Rıza Dayı yoğun bakımda. Cebinde 1998’den kalma bir kontrat, bir madde, bir hak.',
      adimlar: [{ id: 'oku', ad: 'Kâğıdı oku' }, { id: 'kepenk', ad: 'Kepengi açık tut' }, { id: 'yardim', ad: 'Mahallenin elini geri çevirme' }, { id: 'hikmet', ad: 'Hikmet Bey’e kanıtı göster' }, { id: 'koz', ad: 'Satış bildirimini yazılı iste' }], gerek: 3,
      odul: { set: 'd6_madde', guven: { kasa: +1 }, not: 'Kasaya bir zarf daha düştü. Üstünde Sevgül Teyze’nin yazısı: “Hisse bir. Sevgül.”' } },
    { id: 'd6_yan', ad: 'Hastane nöbeti', yan: true, alt: 'Doktor “stres yok” dedi. Rıza Dayı hemşirenin telefonunu ele geçirdi.',
      adimlar: [{ id: 'riza', ad: 'Rıza Dayı’yı rahatlat' }, { id: 'plan', ad: 'Dükkânı mahalleyle al' }], gerek: 1,
      odul: { not: 'Hemşire Rıza Dayı’nın monitörüne bir çıkartma yapıştıracak: “Emekli tostu 30.”' } }],
  nodes: {
    g6soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'On dördüncü kat. Deniz manzarası. Duvarda iki bıyıklı genç, bir dükkânın önünde gülüyor.'],
      [N, 'Koltukta bir genç telefonunu kapatıp doğruluyor. Ayağında beyaz, turuncu şeritli spor ayakkabılar.'],
      [N, 'Yaşlı bir adam yeğenine bakıyor. Uzun uzun. Sonra duvardaki fotoğrafa.'],
      [N, 'Bu bakıştan önce bir hastane koridorunda sararmış bir kâğıt açılacak. Gece on bir, Şişli.']],
      next: 'f0' },

    f0: { set: 'hastane', mood: 'gece', bolum: 'Bölüm 6 · Yedinci Madde', on: ['anne'], sure: 10, lines: [
      [N, 'Gece on bir. Şişli Etfal. Acil servisin koridoru. Floresan ışıklar, plastik sandalyeler, bir sedye, bir çocuk ağlıyor, bir adam kolunu tutuyor. Rıza Dayı yoğun bakımda. Kapı kapalı. Kimse girmiyor.'],
      [N, 'Annen koşarak geliyor. Terlikleriyle. Saçları dağınık, hırkasını ters giymiş. Bileğinde Rıza Dayı’nın bileziği. Sana sarılıyor. Uzun. Sıkı. Sonra geri çekiliyor, yüzüne bakıyor.'],
      ['anne', 'Nasıl? Ne dediler? Konuşuyor mu? Rıza konuşuyor mu?'],
      [N, 'Doktor yarım saat önce çıktı. Genç, yorgun, maskesi çenesinde. İkinci kriz, dedi. Daha ağır. Damarlar tıkalı. Bypass gerekecek. Belki yarın, belki öbür gün. Şimdilik stabil. Ziyaret yok.'],
      [N, 'Annen plastik sandalyeye çöküyor. Bileziğe bakıyor. Bir şey söylemiyor. Sonra elini senin elinin üstüne koyuyor. Elinde hâlâ Rıza Dayı’nın verdiği şey.'],
      [N, 'Elindeki kâğıt sararmış, buruşuk, dört kere katlanmış. Rıza Dayı yeleğinin cebinde kim bilir kaç yıldır taşıyor. Kenarları yumuşamış. Bir kontratın bir sayfası. Üstünde “Kira Sözleşmesi, 1998” yazıyor. Bir de el yazısıyla bir not, kurşun kalemle: “Rıza, bu maddeyi unutma.”'],
      ['anne', 'Bu ne? Rıza mı verdi? Ambulansta mı?']],
      ipucu: 'Rıza Dayı son nefesine yakın bir anda sana bir kâğıt verdi. Onu ne zaman okuyacağın, kimin elinde olacağı, önündeki savaşın silahını belirler.',
      choices: [
        { t: 'Kâğıdı aç. Floresan ışığın altında oku. Şimdi.', to: 'f0b', set: 'kagit_oku', delil: 'madde7', adim: 'd6_madde.oku' },
        { t: 'Kâğıdı cebine koy. Rıza Dayı uyanınca birlikte okursunuz.', to: 'f0b', set: 'kagit_sakla', guven: { riza: +1 }, varsayilan: true },
        { t: 'Kâğıdı annene ver. “Sen oku anne. Senin abin.”', to: 'f0b', set: 'kagit_anne', delil: 'madde7', guven: { riza: +1 }, adim: 'd6_madde.oku' }] },

    f0b: { set: 'hastane', mood: 'gece', on: ['anne'], lines: [
      [N, 'Kâğıdı açıyorsun. Daktilo yazısı, soluk mürekkep. Maddeler. Kira bedeli, artış oranı, depozito. Madde yedi, altı çizili, kurşun kalemle.', 'kagit_oku'],
      [N, '“Madde 7. Mal sahibi kiralananı satmak isterse, kiracıya yazılı bildirimde bulunmak zorundadır. Kiracının, üçüncü kişiye teklif edilen bedel ve şartlarla, otuz gün içinde önalım hakkı vardır. Bu hak kiracının halefine de geçer.”', 'kagit_oku'],
      [N, 'Halefine de geçer. Kiracının halefi. Sen. Rıza Dayı dükkânı devrettiğinde bu madde de sana geçti. Hikmet Bey dükkânı TostLab’e satarsa, aynı fiyata, sen alabilirsin. Önce sen.', 'kagit_oku'],
      [N, 'Kâğıdı cebine koyuyorsun. Annen bir şey sormuyor. Rıza Dayı uyanacak. Birlikte okuyacaksınız. Bir dayı ve bir yeğen, bir kontratın üstünde. Annen elini sıkıyor. “Uyanacak” diyor. “Rıza inatçıdır.”', 'kagit_sakla'],
      [N, 'Annen kâğıdı alıyor. Gözlüğünü takıyor. Okuyor. Yavaş yavaş, bir banka gişesinde otuz yıl evrak okumuş bir kadının dikkatiyle. Madde yedide duruyor.', 'kagit_anne'],
      ['anne', 'Önalım hakkı. Halefine de geçer. Biliyor musun bu ne demek? Hikmet o dükkânı satarsa, sen alabilirsin. Aynı fiyata. Önce sen. Rıza’nın avukat yeğeni bunu yazmış. Kemal. Rahmetli. Kemal akıllı çocuktu.', 'kagit_anne'],
      ['anne', 'Otuz yıl bankada çalıştım. Bu maddeyi okuyan ilk müşteri ben olurdum. Rıza hiç okumamış. Ama yeleğinin cebinde taşımış. Yirmi beş yıl.', 'kagit_anne'],
      [N, 'Gece yarısı. Yoğun bakımın kapısı açılıyor. Bir hemşire çıkıyor. “Rıza Bey’in yakını?” Annen ayağa fırlıyor. “Biz” diyor. Hemşire gülümsüyor, küçük, yorgun. “Uyandı. Bir şey söylüyor. Bir kişi, iki dakika.”'],
      [N, 'Annen sana bakıyor. Sonra kapıya. Sonra sana. “Sen git” diyor. “Seni söylüyordur.”']],
      next: 'f1' },

    f1: { set: 'hastane', mood: 'gece', on: ['riza'], lines: [
      [N, 'Yoğun bakım. Makineler, kablolar, bir monitör, yeşil bir çizgi inip çıkıyor. Rıza Dayı yatakta. Bıyığı yerinde, başka hiçbir şey yerinde değil. Yüzü küçülmüş. Gözleri açık.'],
      [N, 'Seni görünce gülümsüyor. Oksijen maskesi yüzünde, gülümsemesi maskenin kenarından taşıyor. Elini kaldırıyor, iki parmak. Sen o elini tutuyorsun.'],
      ['riza', 'Kepenk... açık mı?'],
      [N, 'Kepenk. Dükkân. Ambulans gelirken açık bıraktın. Işıklar yanık. Tost makinesi sıcak. Kasa. Tuncay kapattı mı? Sevgül Teyze? Bilmiyorsun.'],
      ['riza', 'Sabah... açılsın. Emekliler... bekler. Sevgül... çay ister. Kepenk açılsın.'],
      [N, 'Rıza Dayı gözlerini kapatıyor. Monitördeki çizgi düzenli. Uyuyor. Hemşire kapıda, “iki dakika” diyor gözleriyle.'],
      [N, 'Sabah dükkân. Rıza Dayı yoğun bakımda, sen hastanede, annen koridorda. Dükkânı kim açacak?'],
      [N, 'Emre açabilir. Anahtarı yok ama sen verirsin. Tost yapmayı öğrendi, bir hafta. Tuncay açabilir, iki dükkânı birden çevirir, karşı karşıya. Ya da Sevgül Teyze. Kırk yıldır o taburede. Bir dükkânın nasıl açıldığını herkesten iyi bilir.', '!emre_yok'],
      [N, 'Tuncay açabilir, iki dükkânı birden çevirir, karşı karşıya. Ya da Sevgül Teyze. Kırk yıldır o taburede. Bir dükkânın nasıl açıldığını herkesten iyi bilir. Ya da kapatırsın. Bir gün. Rıza Dayı için.', 'emre_yok']],
      ipucu: 'Rıza Dayı bir şey istedi. Kepenk açık kalsın. Bunu nasıl yapacağın, mahallenin bu dükkânı sahiplenip sahiplenmeyeceğini belirler.',
      choices: [
        { t: 'Tuncay’ı ara: “Abi, sabah kepengi sen açar mısın? İki dükkân, bir kokoreççi.”', to: 'f1b', set: 'kepenk_ac', guven: { mahalle: +1, riza: +1 }, adim: 'd6_madde.kepenk' },
        { t: 'Kepengi bir gün kapalı tut. Kâğıda yaz: “Rıza Dayı hastanede. Dua edin.”', to: 'f1b', set: 'kepenk_kapat', guven: { kasa: -1 } },
        { t: 'Sevgül Teyze’yi ara. Gece yarısı. “Teyze, yarın dükkân senin.”', to: 'f1b', set: 'kepenk_sevgul', guven: { mahalle: +2 }, adim: 'd6_madde.kepenk' }] },

    f1b: { set: 'sokak', mood: 'safak', on: ['tuncay', 'sevgul'], lines: [
      [N, 'Tuncay ilk çalışta açıyor. Gece yarısı. Uyumuyormuş. “Rıza abi nasıl?” diyor önce. Söylüyorsun. Tuncay bir süre susuyor. Sonra: “Sabah altıda açarım. İki kepenk. Merak etme. Rıza abiye söyle, Tuncay kokoreççi tost yapıyor. Gülsün.”', 'kepenk_ac'],
      [N, 'Sabah altı. Feriköy. Tuncay iki kepengi birden açıyor. Önce seninkini, sonra kendisininkini. Mikrofonunu alıyor ama bu sefer arabesk değil. Kısa bir anons: “Rıza abi hastanede. Dükkânı bugün ben açtım. Tost da var, kokoreç de. Dua edin.”', 'kepenk_ac'],
      [N, 'Kepengi kapatıyorsun, sabah erkenden, hastaneden gelip. Bir kâğıda yazıyorsun, kepengin ortasına yapıştırıyorsun. Sonra hastaneye geri dönüyorsun.', 'kepenk_kapat'],
      [N, 'Sabah sekiz. Kepengin önünde emekliler. Kâğıdı okuyorlar. Biri şapkasını çıkarıyor. Biri dua ediyor. Biri kâğıdın altına bir şey yazıyor, kurşun kalemle: “Geçmiş olsun Rıza.” Öğlene kadar kâğıdın altında elli imza. Kepenk kapalı ama dükkân konuşuyor.', 'kepenk_kapat'],
      [N, 'Sevgül Teyze gece yarısı telefonu açıyor. Uykulu. Söylüyorsun. Bir sessizlik. Sonra Sevgül Teyze’nin sesi, hiç duymadığın bir sesle: “Ben mi? Ben kırk yıldır o taburede oturuyorum. Bir kere bile tezgâhın arkasına geçmedim.” Sonra: “Altıda oradayım.”', 'kepenk_sevgul'],
      [N, 'Sabah altı. Sevgül Teyze kepengi açıyor. Yetmiş iki yaşında, bastonuyla. Tuncay karşıdan koşup yardım ediyor. Sevgül Teyze tezgâhın arkasına geçiyor. Önlük takıyor. Ömründe ilk defa. Çayı demliyor, kırk yıldır nasıl istiyorsa öyle. Açık, iki şeker.', 'kepenk_sevgul'],
      [N, 'İlk emekli geliyor. Sevgül Teyze’yi tezgâhın arkasında görünce duruyor. “Sevgül?” diyor. “Sen mi?” Sevgül Teyze “Emekli tostu mu?” diyor. “Otuz lira. Ödemezsen Rıza’ya söylerim.” Emekli gülüyor. Ödüyor. Sevgül Teyze kırk yıldır bir kere bile ödemedi.', 'kepenk_sevgul'],
      [N, 'Öğlene doğru dükkânın önü dolmaya başlıyor. Kuyruk değil. Başka bir şey. Mahalle. Biri bir tencere sarma getiriyor. Biri bir tepsi börek. Fırıncı ekmek bırakıyor, para almıyor. Bayram Usta Kars’tan arıyor, “kaşar benden bu hafta” diyor.'],
      [N, 'Kerem geliyor. Güzergâhında. Ama makbuz koçanı yok elinde. Bir buket çiçek var. Plastik ambalajlı, köşedeki çiçekçiden. “Rıza Amca için” diyor. “Babam da onun için hastaneye giderdi.”'],
      [N, 'Ve dükkânın camında bir kâğıt beliriyor, kimin yazdığı belli değil: “Rıza’nın Yeri Satılık Değildir. Feriköy.” Altında imzalar. Bir sayfa. İki sayfa. Üç.']],
      next: 'f1c' },

    f1c: { set: 'hastane', mood: 'safak', on: ['riza'], lines: [
      [N, 'Sabah. Yoğun bakımın camından Rıza Dayı’yı görüyorsun. Uyanmış. Hemşire başında. Rıza Dayı hemşireye bir şey söylüyor. Hemşire gülüyor. Rıza Dayı yoğun bakımda bile tavsiye veriyor.'],
      [N, 'Beş dakika izin veriyorlar. Giriyorsun. Önlük, maske, galoş. Rıza Dayı seni görünce gülümsüyor. Kabloların arasından. “Geldin mi?” diyor. “Dükkânı kim açtı?”'],
      ['riza', 'Tuncay mı açtı? Tuncay mı? Benim dükkânımı Tuncay mı açtı? Yirmi beş yıl...'],
      [N, 'Monitör bir an hızlanıyor. Hemşire bakıyor. Rıza Dayı nefes alıyor. Yavaş. Monitör yavaşlıyor. Rıza Dayı gözlerini kapatıyor. Açıyor. Gülüyor.'],
      ['riza', 'İyi. İyi yaptı. Tuncay’ın kepenk açması güzeldir. Hızlı kaldırır. Benim kollarım artık kaldırmıyor. Söyleme ona. Şımarır.'],
      ['riza', 'Bak sana bir şey söyleyeceğim. Doktor “bir daha dükkâna gitme” dedi. Ben de “tamam” dedim. Yalan söyledim. Gideceğim. Ama artık taburede oturacağım sadece. Kasaya dokunmayacağım. Tost yapmayacağım. Dükkân senin.'],
      [N, 'Rıza Dayı elini uzatıyor. Kablolu, morarmış, iğne izli. Tutuyorsun. Sıkıyor. Zayıf ama sıkıyor.'],
      ['riza', 'Kontrat. Yeleğimin cebinde. Yedinci madde. Okudun mu? Oku. 1998’de avukat yeğenim yazdı. Ben anlamadım. Ama “Rıza dayı, bir gün lazım olur” dedi. Lazım oldu galiba.'],
      [N, 'Hemşire “süre doldu” diyor. Rıza Dayı elini bırakıyor. Sen kapıya yürüyorsun. Arkandan sesleniyor: “Emekli tostunu sakın kaldırma! Necmettin’e yanık tost! Sevgül’ün taburesi!” Hemşire gülüyor. Sen de. Ağlarken.']],
      next: 'f1d' },

    f1d: { set: 'sokak', on: ['sevgul', 'tuncay'], lines: [
      [N, 'Hastanenin önünde Sevgül Teyze ve Tuncay. İkisi de gece burada kalmış. Bankta. Sevgül Teyze’nin dizinde bir battaniye, Tuncay’ın önlüğü üstünde, altın zinciri bile yorgun görünüyor.'],
      ['sevgul', 'Nasıl? Konuştu mu? Ne dedi?'],
      [N, 'Anlatıyorsun. Tuncay’ın kepenk açması kısmını. Tuncay bunu duyunca başını öne eğiyor. Gözlerini siliyor. Önlüğünün ucuyla. Kokoreç kokan bir önlük.'],
      ['tuncay', 'Hızlı kaldırırmışım. Yirmi beş yıl. İlk iltifat. Yoğun bakımda.'],
      [N, 'Sevgül Teyze Tuncay’ın sırtını sıvazlıyor. Sonra sana dönüyor. Çantasından bir şey çıkarıyor. Bir zarf. Kalın. Üstünde kendi el yazısıyla: “Rıza’nın Yeri İçin.”'],
      ['sevgul', 'Mahalle topladı. Gece. Esnaf grubunda. Ben başlattım. Manav, kasap, fırıncı, eczacı. Necmettin emekli maaşının yarısını verdi. Cemal taksi plakasını satacakmış, ben “dur” dedim.'],
      [N, 'Zarfın içinde paralar. Onluklar, yirmilikler, yüzlükler. Bir de bir not, örgülü kızın yazısıyla: “Rıza dedeye. Kumbaramdan. 43 lira 50 kuruş.” Bozukluklar bir poşette.'],
      ['tuncay', 'Ben de koydum. Söyleme kimseye. Rıza abi duyarsa ikinci krizi geçirir.'],
      [N, 'Zarfı tutuyorsun. Ağır. Bozuklukların ağırlığı. Bir mahallenin. Sevgül Teyze “sayma” diyor. “Mahalle parası sayılmaz. Hissedilir.” Sonra iç çekiyor. “Ama ben saydım. On iki bin dört yüz. Kumbara dahil.”']],
      next: 'f2' },

    f2: { set: 'sokak', on: ['sevgul', 'tuncay', 'kerem'], lines: [
      [N, 'Öğleden sonra hastaneden dükkâna geliyorsun. Kaldırımda masalar. Kerem’in yüzde otuzunu çoktan aşmış. Kerem görüyor, bir şey söylemiyor. Masalarda yemek, tencereler, tepsiler. Mahalle dükkânın önünde bir sofra kurmuş.'],
      [N, 'Sevgül Teyze bir kâğıt uzatıyor. Bir liste. Kim ne getirdi, kim ne zaman nöbet tutacak. Kırk yıllık mahalle radyosu, şimdi bir organizasyon komitesi.'],
      ['sevgul', 'Rıza hastanede olduğu sürece dükkân bizim nöbetimizde. Sabah ben, öğlen Tuncay, akşam Fırıncı Hasan’ın oğlu. Emekliler kasaya bakar, sırayla. Kimse para almaz. Rıza da bizden para almadı kırk yıl.'],
      [N, 'Kimse para almaz. Ama dükkân para kazanıyor. Kasa doluyor. Mahallenin parasıyla, mahallenin emeğiyle. Senin dükkânın, ama artık bir şekilde herkesin.'],
      [N, 'Gururun bir yerde kıpırdıyor. Plazada altı yıl kimseden yardım istemedin. Her şeyi kendin yaptın. Excel, sunum, bütçe. Şimdi bir mahalle senin için tost yapıyor.'],
      [N, 'Tuncay yanına geliyor. Önlüğü yağlı, yüzü ter içinde. İki dükkân çevirmiş bütün sabah. “Kasa burada” diyor, bir zarf uzatıyor. “Bugünkü para. Benim kokoreççiyi ayrı tuttum. Bu senin.”']],
      ipucu: 'Mahalle sana bir şey veriyor. Onu nasıl kabul ettiğin, bu dükkânın kimin olduğuna dair sorunun cevabını değiştirebilir.',
      choices: [
        { t: 'Zarfı al. Sevgül Teyze’ye sarıl. “Teşekkür ederim. Hepinize.”', to: 'f2b', set: 'yardim_kabul', guven: { mahalle: +2, kasa: +1 }, adim: 'd6_madde.yardim' },
        { t: '“Sağ olun ama ben hallederim. Herkes kendi işine dönsün.”', to: 'f2b', set: 'yardim_red', guven: { mahalle: -2 } },
        { t: 'Zarfı al ama herkese saat başı ücret öde. “Gönüllü değil, çalışan olun.”', to: 'f2b', set: 'yardim_ode', guven: { kasa: -1, mahalle: +1 }, adim: 'd6_madde.yardim' }] },

    f2b: { set: 'sokak', on: ['sevgul', 'tuncay', 'melis'], lines: [
      [N, 'Zarfı alıyorsun. Sevgül Teyze’ye sarılıyorsun. Sevgül Teyze bir an kaskatı. Sonra gevşiyor. Bastonu yere düşüyor. Kimse almıyor. “Rıza’ya söyleme” diyor kulağına. “Sana sarıldığımı. Kıskanır.”', 'yardim_kabul'],
      [N, 'Sevgül Teyze listesini katlıyor. Bir şey söylemiyor. Tuncay zarfı tezgâhın üstüne bırakıyor, karşıya, kendi dükkânına dönüyor. Mahalle tencerelerini topluyor. Akşama kaldırım boşalıyor. Camdaki imza kâğıdı rüzgârda bir köşesinden kopuyor.', 'yardim_red'],
      [N, 'Sevgül Teyze taburesine dönüyor. Ama bir şey kırılmış. Bir haftadır onun taburesi. Bir günlüğüne tezgâhın arkasıydı. Şimdi yine tabure.', 'yardim_red'],
      [N, 'Zarfı alıyorsun. Herkese ücret teklif ediyorsun. Sevgül Teyze gülüyor. “Bana maaş mı vereceksin? Yetmiş iki yaşında ilk maaşım mı?” Tuncay omuz silkiyor. “Ver” diyor. “Ben de alırım. Kokoreççinin cebi her zaman boştur.”', 'yardim_ode'],
      [N, 'Melis akşam geliyor. Elinde laptop. Yaka kartı yok. Bugün yarın, hiç yok artık. İstifa etti. Ya da izinde. Ya da sadece çıkarmış.', 'melis_git'],
      [N, 'Melis akşam geliyor, işten çıkınca. Elinde laptop. Yaka kartını çantasına koymuş, dükkâna girmeden.', '!melis_git'],
      [N, 'Melis kontratı okuyor. Ya da sen ona anlatıyorsun, madde yediyi. Melis bir hukukçu değil ama bir Excel dâhisi. Rakamlara bakıyor. Bir şey hesaplıyor. Yüzü değişiyor.', 'delil_madde7'],
      [N, 'Melis’e kâğıdı uzatıyorsun. Cebinden çıkarıyorsun ilk defa. Rıza Dayı uyandı, iki dakika konuştunuz ama kâğıdı okumaya vakit olmadı. Melis okuyor. Madde yedi. Yüzü değişiyor.', 'kagit_sakla'],
      ['melis', 'Önalım hakkı. Bu bir koz. Hikmet Bey TostLab’e satarsa, sen aynı fiyata alabilirsin. Ama aynı fiyat. Feriköy’de köşe dükkân, iki cephe. Kaç eder biliyor musun? Ben baktım. Sekiz, dokuz milyon.'],
      ['melis', 'Dokuz milyon. Senin birikimin ne kadar? Üç yüz bin mi? Kalan sekiz milyon yedi yüz bin.'],
      [N, 'Sekiz milyon yedi yüz bin. Bir tost dükkânı. Kırk yıllık bir tabure. Bir madde, bir kâğıt, bir yelek cebi.']],
      next: 'f2c' },

    f2c: { set: 'kafe', mood: 'gece', on: ['melis'], lines: [
      [N, 'Gece. Dükkân kapalı. Melis tezgâhın önünde, laptopu açık. Sekiz milyon yedi yüz bin. Bir rakam. Ekranda büyük, kırmızı. Melis rakama bakıyor. Sen Melis’e bakıyorsun.'],
      ['melis', 'Biliyor musun, plazada bir proje yaptım geçen yıl. Bir fabrikanın satın alması. Yüz milyon. Hiçbir şey hissetmedim. Bir rakamdı. Şimdi sekiz milyon yedi yüz bin bakıyorum. Midem bulanıyor.'],
      [N, 'Melis laptopu kapatıyor. Tezgâha dayanıyor. Rıza Dayı’nın kırk yıllık tezgâhı. Ahşap, çizik, yağ izli. Melis parmağıyla bir çiziği takip ediyor.'],
      ['melis', 'Ben bu hafta istifa etmeyi düşündüm. Senin gibi. Bir sabah toplantıda “bu iş benim değil” deyip çıkmayı. Ama yapamadım. Korktum. Maaş. Kredi. Annem.'],
      ['melis', 'Sonra her akşam buraya geldim. Excel yaptım. Senin için. Ve fark ettim ki... burada yaptığım Excel’ler plazada yaptıklarımdan daha anlamlı. Bir tost dükkânının kasası bir holdingin bilançosundan daha anlamlı.'],
      [N, 'Melis sana bakıyor. Gözleri yorgun ama parlak. Bir şey söyleyecek. Bir şey söylemiyor. Sonra söylüyor, kısa.'],
      ['melis', 'Üç plan yaptım. Üç sütun. Biri banka, biri mahalle, biri... biri benim bile sevmediğim bir plan. Yarın avukata götüreceğim. Annenin avukatına. Hangisi olacağına sen karar vereceksin. Sen de gel.'],
      [N, 'Melis laptopu çantasına koyuyor. Kapıya yürüyor. Kapıda dönüyor. “Bir tost yapar mısın?” diyor. “Emekli tostu. Zararına. İki lira kırk kuruş.” Gülüyor. Yapıyorsun. Melis yiyor, kapının eşiğinde. Gece yarısı.']],
      next: 'g6sohbet' },

    // Mini oyun (sohbet): gece Rıza Dayı hemşirenin telefonundan yazıyor.
    g6sohbet: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Melis gittikten sonra telefonun titriyor. Bilinmeyen bir numara. Büyük harflerle.']],
      ipucu: 'Rıza Dayı’nın kalbi kepenge, kepengi de otuz liralık bir tosta bağlı. Ona hangisini söylersen monitör ona göre atar.',
      oyun: { tur: 'sohbet', kim: 'riza', soru: 'Rıza Dayı hastaneden yazıyor.', akis: [
        ['riza', 'KEPENK AÇIK MI'],
        ['riza', 'HEMŞİRENİN TELEFONU BU. SESLİ YAZIYORUM. KIZ GÜLÜYOR'],
        { secenek: [
          { t: 'Açık dayı. Mahalle açtı. Sen yat.', y: 1, cevap: [['riza', 'MAHALLE Mİ. TUNCAY DA MI']] },
          { t: 'Dayı, telefonu bırak, dinlen.', y: 0, cevap: [['riza', 'DİNLENİYORUM. YAZARKEN DİNLENİYORUM']] },
          { t: 'Dayı, kontrat ne diyor?', y: -1, cevap: [['riza', 'YEDİNCİ MADDE. OKU. BEN OKUMADIM. AVUKAT YEĞEN YAZDI']] }] },
        ['riza', 'EMEKLİ TOSTU KAÇ'],
        { secenek: [
          { t: 'Otuz lira. Hâlâ otuz.', y: 1, sonuc: 'otuz', cevap: [['riza', 'İYİ. BEN ÇIKANA KADAR OTUZ. ÇIKINCA DA OTUZ']] },
          { t: 'Kırk yaptık dayı. Kira.', y: -1, sonuc: 'kirk', cevap: [['riza', 'KIRK MI. HEMŞİRE MONİTÖRE BAKIYOR. BİR ŞEY YOK DEDİM']] }] }],
        sonucMetni: { otuz: 'Son mesaj: “HEMŞİRE TELEFONU ALDI. İYİ GECELER. OTUZ.”', kirk: 'Son mesaj: “HEMŞİRE TELEFONU ALDI.” Başka bir şey yok.' } },
      choices: [
        { t: 'Rıza Dayı’yı rahatlattın.', to: 'g6sohbet_iyi', sonuc: 'otuz', set: 'g6_tost_otuz', guven: { riza: +1 }, adim: 'd6_yan.riza' },
        { t: 'Rıza Dayı’ya zammı söyledin.', to: 'g6sohbet_kotu', set: 'g6_tost_kirk' }] },

    g6sohbet_iyi: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Menü tahtasına gidip tebeşirle yazıyorsun: “Emekli tostu 30.” Altını iki kere çiziyorsun.'],
      [N, 'Tezgâhta Melis’in bıraktığı boş tabak. Emekli tostunun son kırıntıları.']],
      next: 'f3' },

    g6sohbet_kotu: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Telefonu tezgâha koyuyorsun. Bir yoğun bakım odasında bir monitör biraz hızlı atıyor olabilir.'],
      [N, 'Menü tahtasında kırk yazıyor. Silmiyorsun. Henüz.']],
      next: 'f3' },
    f3: { set: 'resmi_daire', on: ['melis', 'anne'], lines: [
      [N, 'Ertesi sabah. Şişli’de bir avukatın odası. Annenin bankadan tanıdığı, emekli bir avukat. Kemal Bey’in, kontratı yazan yeğenin, stajyeri olmuş yıllar önce. Masa, dosyalar, bir kedi pencerenin önünde uyuyor.'],
      [N, 'Avukat kontratı okuyor. Gözlüğünü indiriyor. Bir şey söylemiyor bir süre. Sonra gülümsüyor. Avukatlar nadir gülümser.'],
      [N, 'Avukat anlatıyor: madde geçerli. Kiracı halefine de geçer. Satış bildirimi yazılı yapılmalı. Hikmet Bey yazılı bildirmezse satış iptal edilebilir. Bildirirse otuz gün. Otuz gün içinde aynı bedeli bulursan dükkân senin.'],
      [N, 'Avukat bir şey daha söylüyor: Hikmet Bey bu maddeyi biliyor olmalı. Kontratın bir kopyası onda. Belki bu yüzden kira zammı, belki bu yüzden tahliye baskısı. Kiracı çıkarsa, madde de çıkar. Önalım hakkı kiracınındır, eski kiracının değil.'],
      [N, 'Fare. Sahte yorumlar. Kira zammı. Hepsi seni dükkândan çıkarmak için. Çünkü sen çıkarsan, madde yedi de çıkar. TostLab dükkânı rahatça alır.'],
      [N, 'Annen yanında. Bileği. Rıza Dayı’nın bileziği. Annen bileziğe bakıyor, sonra sana.'],
      ['anne', 'Sekiz milyon yedi yüz bin. Benim emekli ikramiyem, bu bilezik, babandan kalan arsa payı. Hepsi bir milyon etmez. Bir kredi? Bankada çalıştım, bilirim. Bir tost dükkânına sekiz milyon kredi vermezler. Teminat isterler.'],
      [N, 'Melis laptopunu açıyor. Bir tablo. Başlığı: “Rıza’nın Yeri · Önalım Finansmanı · Senaryolar.” Gece yapmış. Üç sütun.'],
      [N, 'Birinci sütun: “Mahalle Hissesi.” Dükkânı bir kooperatif gibi satın almak. Mahalleden yüz kişi, seksen yedi bin. Ya da bin kişi, sekiz bin yedi yüz. Her biri hissedar. Her biri ortak. İkinci sütun: “Kredi + Kefil.” Bir banka, bir kefil, yirmi yıl. Üçüncü sütun: “Cansu.” TostLab’le pazarlık. Dükkân sende kalsın, marka onlara gitsin, ortaklık.']],
      ipucu: 'Sekiz milyon yedi yüz bin lira. Hangi yoldan gideceğin, bu dükkânın sonunda kimin olacağını belirler.',
      choices: [
        { t: '“Mahalle hissesi. Bu dükkân zaten mahallenin. Kâğıt üstünde de olsun.”', to: 'f3b', set: 'plan_hisse', guven: { mahalle: +2 }, adim: 'd6_yan.plan' },
        { t: '“Kredi. Ben öderim. Yirmi yıl. Rıza Dayı kırk yıl ödedi.”', to: 'f3b', set: 'plan_kredi', guven: { kasa: -1, riza: +1 } },
        { t: '“Cansu’yu arayalım. Belki bir ortaklık. Herkes bir şey kazanır.”', to: 'f3b', set: 'plan_cansu', guven: { kasa: +1, mahalle: -1 } }] },

    f3b: { set: 'resmi_daire', on: ['melis', 'anne'], lines: [
      [N, 'Melis gülümsüyor. Tablonun birinci sütununu büyütüyor. “Biliyordum” diyor. “Bunu diyeceğini biliyordum. Bir web sitesi yaparım. Bir hesap, bir sözleşme, bir hisse belgesi. Avukat bey de yardım eder.” Avukat başını sallıyor, kedisini okşayarak.', 'plan_hisse'],
      [N, 'Annen bileziğini kolundan çıkarıyor. Masaya koyuyor. “Birinci hisse benden” diyor. Sesi titremiyor. “Rıza’nın bileziği. Kırk yıl sakladım. Şimdi dükkânına dönsün.”', 'plan_hisse'],
      [N, 'Annen başını sallıyor. Bankacı gözüyle Melis’in ikinci sütununa bakıyor. Faiz oranları, vade, teminat. “Ben kefil olurum” diyor. “Evim teminat olur. Babanın evi. Rıza’nın dükkânı için babanın evi.” Sesi titriyor.', 'plan_kredi'],
      [N, 'Yirmi yıl. Her ay altmış bin lira. Bir tost dükkânından. Melis rakamlara bakıyor, bir şey demiyor. Ama tabloyu kaydederken bir not ekliyor, küçük, kırmızı: “Risk: yüksek.”', 'plan_kredi'],
      [N, 'Melis bir an duraksıyor. Sonra üçüncü sütunu büyütüyor. “Pazarlık” diyor. “Önalım hakkı bir koz. Cansu bunu bilmiyorsa, bilmesi lazım. Belki dükkânı sana bırakıp markayı alır. Belki ortak olursunuz. Belki.”', 'plan_cansu'],
      [N, 'Annen bileziğine bakıyor. Bir şey söylemiyor. Ama Rıza Dayı’nın paketin üstündeki yüzünü hatırlıyor olmalı. Çizgi film gibi bıyığı. “Avokado ne lan” balonunu. Gözlerini kaçırıyor.', 'plan_cansu'],
      [N, 'Avukat bir şey ekliyor: önce Hikmet Bey satış bildirimini yazılı yapmalı. Henüz yapmadı. Otuz gün o bildirimle başlar. Ve Hikmet Bey bildirmeden satarsa, önalım davası açılır. Uzun, pahalı. Belki Hikmet Bey’le konuşmak lazım. Yüz yüze.'],
      [N, 'Hikmet Bey. Bomonti, on dördüncü kat. Protein shake içen yeğeniyle.']],
      next: 'f4' },

    f4: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      [N, 'Bomonti. On dördüncü kat. Kapıyı bu sefer Hikmet Bey açıyor. Altmış üç yaşında, gri saçlı, yelekli, gözlüklü. Bir emekli öğretmen gibi. Kibar. Yorgun.'],
      [N, 'Seni görünce bir an duraksıyor. Sonra kenara çekiliyor. “Gelin” diyor. Salon. Deniz manzarası. Duvarda bir fotoğraf: genç bir Hikmet, genç bir Rıza, dükkânın önünde, seksenlerde. İkisi de bıyıklı. İkisi de gülüyor.'],
      [N, 'Ozan koltukta. Telefonuyla. Seni görünce telefonu kapatıyor. Doğruluyor. Ayağında beyaz, turuncu şeritli spor ayakkabılar.'],
      ], next: 'g6kanit' },

    // Mini oyun (kanıt): Hikmet Bey “Gösterin” diyor.
    g6kanit: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      ['hikmet', 'Bir şey anlatacaksanız gösterin. Ben öğretmendim. Laf değil, kâğıt isterim.'],
      [N, 'Ozan koltuğunda kıpırdıyor. Ayakkabısının ucunu halının altına sokmaya çalışıyor.']],
      ipucu: 'Hikmet Bey kâğıda inanır. Bir de ayakkabıya: yeğeni şu an onu saklamaya çalışıyor.',
      oyun: { tur: 'kanit', kim: 'hikmet', soru: 'Hikmet Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'fis', delil: 'fare', sonuc: 'dogru', tepki: 'Hikmet Bey fişi gözlüğünün üstünden okuyor. “Bomonti. Yem fare.” Sonra pencereden aşağı bakıyor. Bomonti aşağıda.' },
        { id: 'anahtar', delil: 'anahtar', sonuc: 'dogru', tepki: '“Kilit kırılmamış” diyor Hikmet Bey. “Demek anahtarla girilmiş. Yedek anahtar benim evraklarımdaydı.”' },
        { id: 'bagcik', ad: 'Beyaz-turuncu bağcık', t: 'Taburenin dibinden. Bir poşette.', if: 'g5_bagcik', sonuc: 'dogru', tepki: 'Hikmet Bey bağcığa, sonra yeğeninin ayakkabısına bakıyor. Bir ayakkabının bağcığı eksik.' },
        { id: 'anahtar_kendi', ad: 'Dükkânın kendi anahtarı', t: 'Senin anahtarın. Ön kepenk.', sonuc: 'yanlis', tepki: '“Bu sizin anahtarınız” diyor Hikmet Bey. “Bana bir şey söylemiyor.”' },
        { id: 'tost', ad: 'Bir emekli tostu', t: 'Paketli. Sabah Sevgül Teyze yaptı, kekikli.', sonuc: 'komik', tepki: 'Hikmet Bey tostu alıyor, kokluyor. “Kekik mi koymuşlar? Rıza kekik koymaz.” Bir ısırık alıyor. Sonra bir ısırık daha.' }],
        sonucMetni: { dogru: 'Hikmet Bey gözlüğünü çıkarıp Ozan’a dönüyor. Ozan’ın ayakkabısı halının altında, yarısı görünüyor.', yanlis: 'Hikmet Bey kibarca başını sallıyor. “Anlatın o zaman.”', komik: 'Hikmet Bey tostu bitiriyor. Peçeteyle bıyığını siliyor. “Anlatın.”' } },
      choices: [
        { t: 'Hikmet Bey kanıtı gördü.', to: 'g6kanit_iyi', sonuc: 'dogru', set: 'g6_hikmet_gordu', adim: 'd6_madde.hikmet' },
        { t: 'Hikmet Bey’e bir şey kanıtlayamadın.', to: 'g6kanit_kotu', set: 'g6_hikmet_kibar' }] },

    g6kanit_iyi: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      ['hikmet', 'Ozan. Ayağını halının altından çıkar. Otuz yaşında adam halının altına ayak saklamaz.'],
      [N, 'Ozan ayağını çıkarıyor. Beyaz, turuncu şeritli. Sol ayakkabıda bağcık yok.']],
      next: 'f4k' },

    g6kanit_kotu: { set: 'apartman', on: ['hikmet'], lines: [
      ['hikmet', 'Oturun. Çay söyleyeyim. Kâğıt yoksa söz olsun. Söz de bir şeydir.'],
      [N, 'Ozan rahatlıyor. Ayağını halının altından çıkarmıyor.']],
      next: 'f4k' },

    f4k: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      [N, 'Hikmet Bey’e anlatıyorsun. Fare. Kutu. Anahtar. Fiş. Sahte yorumlar. Siyah araba. Hikmet Bey dinliyor. Yüzü değişiyor. Önce şaşkınlık. Sonra bir şey. Sonra Ozan’a dönüyor.'],
      [N, 'Hikmet Bey anlattıklarını dinlerken gözü yeğeninin ayağında. Bir öğretmen gibi: kopya kâğıdını bulmuş.', 'g6_hikmet_gordu'],
      [N, 'Hikmet Bey kibarca dinliyor. Kâğıt yok, söz var. Söz yetecek mi, yüzünden okunmuyor.', 'g6_hikmet_kibar'],
      ['hikmet', 'Ozan. Yedek anahtar. Dükkânın arka kapısının anahtarı. Evraklarımın arasındaydı. Sen düzenliyordun evraklarımı. Nerede o anahtar?'],
      [N, 'Ozan bir şey diyecek. Demiyor. Yere bakıyor. Ayakkabılarına. Beyaz, turuncu şeritli. Telefonunda gece ikide çektiğin videodaki ayakkabılar.', 'gece_bekle'],
      ['ozan', 'Dayı, ben sadece... TostLab bana prim veriyor. Her lokasyon için. Bu lokasyon için çok büyük prim. Kiracı çıkmazsa satış zorlaşıyordu. Bir şey yapmam lazımdı. Bir fare. Bir fare kimseye zarar vermez.'],
      [N, 'Hikmet Bey yeğenine bakıyor. Uzun uzun. Sonra duvardaki fotoğrafa. Kendisi ve Rıza, seksenlerde, gülüyorlar.'],
      ['hikmet', 'Rıza’nın dükkânına fare mi koydun? Rıza’nın? Ben o dükkânı satmak istedim, evet. Yaşlandım. Para lazım. Ama fare? Rıza kırk yıl bana bir kere bile geç kira ödemedi. Kırk yıl.'],
      [N, 'Hikmet Bey sana dönüyor. Gözleri yaşlı. Bir şey söyleyecek. Sonra Ozan’a dönüyor. Sonra sana. Bekliyor. Senin ne yapacağını.']],
      ipucu: 'Ozan’ın yaptığı bir suç. Hikmet Bey’in utancı bir fırsat. Bunu nasıl kullandığın, son pazarlığın şartlarını belirler.',
      choices: [
        { t: '“Savcılığa şikâyet edeceğim. Fiş, video, tutanak. Hepsi elimde.”', to: 'f4b', set: 'ozan_polis', guven: { kerem: +1 } },
        { t: '“Şikâyet etmem, Hikmet Bey. Ama satış bildirimini bana yazılı yaparsınız. Madde yedi. Adil fiyat.”', to: 'f4b', set: 'ozan_koz', guven: { kasa: +1, riza: +1 }, adim: 'd6_madde.koz' },
        { t: 'Ozan’a dön: “Bir fare kimseye zarar vermez, değil mi? Rıza Dayı yoğun bakımda. Git onu bir ziyaret et.”', to: 'f4b', set: 'ozan_af', guven: { mahalle: +1 } }] },

    f4b: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      [N, 'Hikmet Bey başını eğiyor. “Hakkınız” diyor. Ozan ayağa fırlıyor, “Dayı!” diyor. Hikmet Bey elini kaldırıyor. “Otur” diyor. “Hak ettin.” Ozan oturuyor. Yüzü bembeyaz.', 'ozan_polis'],
      [N, 'Kerem’i arıyorsun. Kerem bir savcının numarasını veriyor, tutanağın numarasını. Ozan’ın adı bir dosyaya giriyor. Ama Hikmet Bey’in yüzünde bir şey kapanıyor. “Satışı yapacağım” diyor sonra, sessizce. “Bildirimi de yapacağım. Kanuna uygun. Ama fiyatı ben belirlerim.”', 'ozan_polis'],
      [N, 'Hikmet Bey sana bakıyor. Uzun uzun. Sonra duvardaki fotoğrafa. Sonra başını sallıyor.', 'ozan_koz'],
      ['hikmet', 'Madde yedi. Kemal yazmıştı. Ben unutmuştum. Ya da unutmak istemiştim. Peki. Bildirimi yapacağım. TostLab’in teklifi neyse onu yazacağım. Ne bir kuruş fazla, ne eksik. Otuz gün. Bulursanız sizin.', 'ozan_koz'],
      [N, 'Ozan bir şey diyecek. Hikmet Bey ona bakmıyor bile. “Sen bu evden çıkıyorsun” diyor. “Bu hafta.”', 'ozan_koz'],
      [N, 'Ozan sana bakıyor. Bir an. Şaşkın. Bir şikâyet bekliyordu, bir polis, bir dava. Bir ziyaret değil. Gözlerini kaçırıyor.', 'ozan_af'],
      [N, 'Hikmet Bey gözlerini siliyor. “Rıza’nın yeğeni” diyor. “Rıza da öyleydi. Kızardı, bağırırdı, sonra çay ısmarlardı.” Satış bildirimini yapacağını söylüyor. Yazılı. Kanuna uygun. “Ama fiyatı TostLab belirledi” diyor. “Benim elimde değil.”', 'ozan_af'],
      [N, 'Akşam Ozan hastanenin önüne geliyor. Bir buket çiçekle. Yoğun bakıma girmiyor, giremiyor. Çiçeği hemşireye bırakıyor. Kartında: “Rıza Amca, özür dilerim. Ozan.” Hemşire kartı annene veriyor. Annen okuyor, bir şey demiyor, çiçeği Rıza Dayı’nın kapısının önüne koyuyor.', 'ozan_af'],
      [N, 'Siteden çıkıyorsun. Bomonti. Akşam. Telefonun titriyor. Cansu.'],
      [N, 'Cansu yazıyor: “Hikmet Bey’den haber aldık. Satış bildirimi yapılacakmış, önalım hakkınız varmış. Çok akıllıca. Tebrikler. Teklifimiz şu an dokuz milyon iki yüz bin. Otuz gün. Bol şans. 🧡”']],
      next: 'f4c' },

    f4c: { set: 'sokak', on: ['melis', 'anne'], lines: [
      [N, 'Bomonti’den çıkıyorsunuz. Asansörde annen konuşmuyor. Melis telefonuna bakıyor. Sen asansörün aynasına. On dördüncü kattan zemine. Müzik çalıyor. Bossa nova. Bir dolandırıcının binasında bossa nova.'],
      [N, 'Sitenin önünde annen duruyor. Şelaleye bakıyor. Lobideki yapay şelale. Annen başını iki yana sallıyor.'],
      ['anne', 'Kırk yıl bankada çalıştım. Bu tür adamları bilirim. Kibar konuşur, hesabı iyi tutar, yeğenini sever. Ama bir kâğıda imza atarken eli titremez. Hikmet’in eli titremedi.'],
      ['melis', 'Ozan’ın eli titredi ama. Polis lafını duyunca.'],
      ['anne', 'Ozan genç. Genç olanın eli titrer. Sonra yaşlanır, eli titremez. Hikmet de bir zaman Ozan’dı.'],
      [N, 'Bir taksi. Annen ön koltuğa oturuyor. Taksici radyoda bir maç dinliyor. Annen kapatmasını istiyor. Taksici kapatıyor. Annen kırk yıllık bankacı sesiyle bir adres veriyor: Şişli, kendi evi.'],
      ['anne', 'Bu akşam bizde toplanıyoruz. Üçümüz. Bir tablo yapacağız. Melis tablo yapar, ben rakamları kontrol ederim, sen... sen ne yaparsın?'],
      [N, 'Ne yapacağını söylüyorsun. Ya da söylemiyorsun. Annen sana dikiz aynasından bakıyor. Taksicinin aynasından. Gülümsüyor. İlk defa bu ay.'],
      ['anne', 'Sen tost yaparsın. Biz tablo yaparken. Kırk yıl Rıza abim tost yaptı, ben tablo. Şimdi sırası sende. Plazada sunum yapardın. Şimdi tost yap. Daha dürüst.']],
      next: 'f5' },

    f5: { set: 'ev', mood: 'gece', on: ['anne', 'melis'], son: true, lines: [
      [N, 'Gece. Annenin evi. Mutfak masası. Annen, Melis ve sen. Masada laptop, bir tablo, bir kâğıt, bir bilezik. Bir de soğumuş bir tencere dolma, kimse yemiyor.'],
      [N, 'Dokuz milyon iki yüz bin. Melis tabloya yazıyor. Rakam kırmızı. Senin birikimin, annenin ikramiyesi, bilezik, arsa payı. Bir milyon iki yüz bin. Kalan sekiz milyon.'],
      [N, 'Tablonun köşesinde küçük bir satır: “Emekli tostu: 30. Değişmez.” Melis yazmış. Kırmızıyla değil, siyahla.', 'g6_tost_otuz'],
      [N, 'Tablonun köşesinde: “Emekli tostu: 40.” Annen kalemi alıp kırkın üstünü çiziyor, otuz yazıyor. Bir şey demiyor.', 'g6_tost_kirk'],
      ['melis', 'Otuz gün. Sekiz milyon. Günde iki yüz altmış altı bin lira. Bir tost dükkânının bir yıllık cirosu bir günde.'],
      [N, 'Melis bunu söylerken gülmüyor. Ama bir şey var sesinde. Bir meydan okuma. Plazada altı yıl imkânsız hedeflerin slaytlarını yaptı. Bir kere bile birine inanmadı. Şimdi bir dükkâna inanıyor.'],
      [N, 'Annen bileziği kolunda çeviriyor. “Rıza yarın ameliyata giriyor” diyor. “Bypass. Doktor şansımız iyi dedi. Ama Rıza yetmiş yaşında. İkinci kriz.”'],
      [N, 'Telefonun titriyor. Bir mesaj. Emre ya da Tuncay ya da Sevgül Teyze. Bir video. Dükkânın önü. Gece on bir. Kaldırımda kırk kişi. Mumlar. Ellerinde kâğıtlar. Kâğıtlarda “Rıza’nın Yeri Satılık Değildir.” Tuncay hoparlörden arabesk değil, bir şarkı çalıyor. Eski, yavaş, Rıza Dayı’nın sevdiği.'],
      [N, 'Videonun altında bir yorum, Tuncay’dan: “Rıza abi için mahalle toplandı. Bir de sana bir şey diyeceğim yarın. Kokoreççinin bir birikimi var. Küçük ama var.”', 'yardim_kabul'],
      [N, 'Videonun altında bir yorum, Sevgül Teyze’nin torunundan: “Babaannem diyor ki yardım istemesen de mahalle yardım eder. Sen istemedin diye mahalle durmaz.”', 'yardim_red'],
      [N, 'Videonun altında bir yorum, Tuncay’dan: “Maaşımı aldım, sağ ol. Ama bir şey diyeceğim yarın. Kokoreççinin bir birikimi var. Küçük ama var.”', 'yardim_ode'],
      [N, 'Otuz gün. Sekiz milyon. Bir ameliyat. Bir mahalle mum yakmış. Ve senin elinde sararmış bir kâğıt, yedinci madde, kurşun kalemle altı çizili: “Rıza, bu maddeyi unutma.”'],
      [N, 'Unutmayacaksın.']],
      gelecek: 'Rıza Dayı ameliyata giriyor, Feriköy “emekli tostu” günü ilan ediyor ve karşıdaki kokoreççi kırk yıldır sakladığı bir kavanozu tezgâhına koyuyor.' }
  }
};
