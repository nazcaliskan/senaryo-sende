import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 6: "Yedinci Madde"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/DUKKAN_KANON.md
// Mekânlar: apartman (Bomonti), hastane (Şişli Etfal), sokak, kafe, resmi_daire (avukat), ev (annenin evi).
// KARAKTERLER: riza, anne, tuncay, sevgul, kerem, melis, hikmet, ozan, emre.
// Okunan önceki bayraklar: k5_fare_sakla / k5_fare_birak, k5_denetim_anlat / k5_denetim_sus, gece_bekle, g5_bagcik, hikmet_yuz,
//   k4_melis_git, k1_emekli_soz / k1_emekli_zam.
// Büyük kararlar: k6_yardim_kabul / k6_yardim_red (f2), k6_plan_hisse / k6_plan_kredi / k6_plan_cansu (f3).
// Sonraki bölümlerin okuduğu küçük bayraklar: ozan_koz, ozan_polis, ozan_af.

export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  gorevler: [
    { id: 'd6_madde', ad: 'Yedinci madde', alt: 'Rıza Dayı yoğun bakımda. Elinde 1998 kontratı var. Dükkânı açık tut, maddeyi anla, Hikmet Bey’e kanıtı götür.',
      adimlar: [{ id: 'oku', ad: 'Kâğıdı oku' }, { id: 'kepenk', ad: 'Kepengi açık tut' }, { id: 'hikmet', ad: 'Hikmet Bey’e kanıtı göster' }, { id: 'koz', ad: 'Satış bildirimini yazılı iste' }], gerek: 3,
      odul: { guven: { kasa: +1 }, not: 'Kasan biraz nefes aldı · sezon ipucu: satış bildirimi yazılı gelirse önalım süresi işlemeye başlar.' } },
    { id: 'd6_yan', ad: 'Hastane koridoru', yan: true, alt: 'Rıza Dayı uyanınca dükkânı soracak.',
      adimlar: [{ id: 'riza', ad: 'Rıza Dayı’yı rahatlat' }, { id: 'plan', ad: 'Dükkânı mahalleyle al' }], gerek: 2,
      odul: { guven: { riza: +1 }, not: 'Rıza Dayı sana daha çok güveniyor.' } }],
  onceki: [
    ['Rıza Dayı kaldırımda fenalaştı. Ambulansın kapısında avucuna sararmış bir kâğıt bıraktı.'],
    ['Fareyi sakladın ve denetçilerin önüne kendin koydun.', 'k5_fare_sakla'],
    ['Fareyi parka bıraktın. Elinde yalnızca bir pet shop fişi kaldı.', 'k5_fare_birak'],
    ['Denetimde her şeyi anlattın. Kerem tutanağa “ihbar asılsız” yazdı.', 'k5_denetim_anlat'],
    ['Denetimde sustun. Kerem kapıda bir şey demeden baktı.', 'k5_denetim_sus'],
    ['Hikmet Bey’e arka kapının yedek anahtarını sordun. Sustu.', 'hikmet_yuz']],
  nodes: {
    g6soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'On dördüncü katta deniz manzaralı bir salon. Duvarda iki bıyıklı genç bir dükkânın önünde gülüyor; fotoğraf siyah beyaz ve köşesi kıvrılmış.'],
      [N, 'Koltukta bir genç telefonunu kapatıp doğruluyor. Ayağında beyaz, turuncu şeritli spor ayakkabılar var.'],
      [N, 'Sol ayakkabısının bağcığı yok. Kimse fark etmesin diye ayağını halının altına sokuyor.']],
      next: 'f0' },

    f0: { set: 'hastane', mood: 'gece', bolum: 'Bölüm 6 · Yedinci Madde', on: ['anne'], sure: 12, soru: 'Kâğıdı açacak mısın?', lines: [
      [N, 'Gece on bir. Şişli Etfal’in acil koridorunda floresan ışıkları vızıldıyor; plastik sandalyelerde yorgun yüzler bekliyor.'],
      [N, 'Annen terlikleriyle koşarak geliyor. Saçları dağınık, hırkasını ters giymiş, bileziğini sıkıca tutuyor.'],
      ['anne', 'Nerede? Ne dediler? Konuştu mu?'],
      [N, 'Doktor bir saat önce çıktı: kalp krizi, ikinci kez. Yoğun bakımdalar, sabaha kadar bir şey söylenemezmiş.'],
      ['anne', 'Abim inatçıdır. Kırk yıl o dükkânı açtı, bu gece de gözünü açar. Açmak zorunda.'],
      [N, 'Avucunda hâlâ o kâğıt var. Ter içinde kalmış, kenarları yumuşamış. Rıza Dayı “oku” dedi ama annen yanında ve ikiniz de yorgunsunuz.']],
      ipucu: 'Rıza Dayı bu kâğıdı kırk yıl sakladı. Kiminle okuyacağın da bir karar.',
      choices: [
        { t: 'Kâğıdı aç. Floresanın altında, şimdi oku.', to: 'f0b', set: 'kagit_oku', adim: 'd6_madde.oku', guven: { kasa: +1 } },
        { t: 'Kâğıdı annene ver: “Sen oku anne. Senin abin.”', to: 'f0b', set: 'kagit_anne', adim: 'd6_madde.oku', guven: { riza: +1 } },
        { t: 'Kâğıdı cebine koy. Rıza Dayı uyanınca birlikte okursunuz.', to: 'f0b', set: 'kagit_sakla', guven: { riza: +1 }, varsayilan: true }] },

    f0b: { set: 'hastane', mood: 'gece', on: ['anne'], delil: 'madde7', lines: [
      [N, 'Daktiloyla yazılmış bir kira kontratı: 1998, iki imza, bir noter mührü. Yedinci maddenin altı kurşun kalemle çizilmiş.', 'kagit_oku'],
      [N, 'Annen gözlüğünü takıp maddeyi sesli okuyor: “Mal sahibi taşınmazı satmak isterse, kiracının aynı bedel ve şartlarla önalım hakkı vardır.”', 'kagit_anne'],
      ['anne', 'Bunu Kemal yazmış. Avukat yeğenimiz. Rıza ona “bir gün lazım olur” demiş, Kemal de gülmüştü. Ben oradaydım.', 'kagit_anne'],
      [N, 'Kâğıdı cebine koyuyorsun ama gece yarısı koridorda tek başına kalınca dayanamayıp açıyorsun. Yedinci maddenin altı kurşun kalemle çizilmiş.', 'kagit_sakla'],
      [N, 'Önalım hakkı. Hikmet Bey dükkânı TostLab’e satmak isterse, aynı fiyata önce sen alabilirsin.'],
      [N, 'Gece yarısı yoğun bakımın kapısı açılıyor. Bir hemşire çıkıp “Rıza Bey’in yakını?” diye soruyor. “Gözünü açtı. Bir kişi girebilir. Yeğenim diyor.”']],
      next: 'f1' },

    f1: { set: 'hastane', mood: 'gece', on: ['riza'], lines: [
      [N, 'Yoğun bakımda makineler sessizce bipliyor. Rıza Dayı’nın yüzünde oksijen maskesi var; seni görünce maskenin kenarından gülümsemesi taşıyor.'],
      ['riza', 'Kepenk. Yarın sabah kepenk açılacak mı?'],
      [N, 'Hemşire “yorulmasın” diye işaret ediyor. Rıza Dayı elini kaldırıp hemşireyi susturuyor.'],
      ['riza', 'Kırk yılda bir gün kapanmadı. Ben öldüm sanırlar. Ölmedim. Açık olsun.'],
      [N, 'Sen burada kalmak zorundasın. Dükkânı sabah altıda kimin açacağına şimdi karar vermelisin.']],
      ipucu: 'Kepengi kimin açtığını bütün mahalle görecek.',
      choices: [
        { t: 'Tuncay’ı ara: “Abi, sabah kepengi sen açar mısın?”', to: 'f1b', set: 'kepenk_ac', guven: { mahalle: +1, riza: +1 }, adim: 'd6_madde.kepenk' },
        { t: 'Gece yarısı Sevgül Teyze’yi ara: “Teyze, yarın dükkân senin.”', to: 'f1b', set: 'kepenk_sevgul', guven: { mahalle: +2 }, adim: 'd6_madde.kepenk' },
        { t: 'Kepengi bir gün kapalı tut. Kapıya “Rıza Dayı hastanede” yazdır.', to: 'f1b', set: 'kepenk_kapat', guven: { kasa: -1 } }] },

    f1b: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Tuncay ilk çalışta açıyor, sesi uykulu. “Altıda oradayım” diyor. “Benim kepengi de açarım, seninkini de. İki kepenk, bir Tuncay.”', 'kepenk_ac'],
      [N, 'Sevgül Teyze telefonu ikinci çalışta açıyor. “Uyumuyordum zaten” diyor. “Altıda oradayım. Çay ben koyarım, tost Emre’ye.”', 'kepenk_sevgul'],
      [N, 'Emre’ye mesaj atıyorsun: “Yarın kapalı. Kapıya bir not as.” Emre kalp gönderiyor, sonra bir dua emojisi.', 'kepenk_kapat'],
      [N, 'Sabaha karşı annenle koridorda, yan yana iki plastik sandalyede uyukluyorsunuz. Annen başını omzuna koyuyor; yıllardır yapmadığı bir şey.'],
      ['anne', 'Babanın dükkânı kapandığında Rıza bize üç ay bakmıştı. Kimseye söyleme, ama ben ona hâlâ borçluyum.'],
      [N, 'Sabah yoğun bakımın camından Rıza Dayı’yı görüyorsun. Uyanmış, hemşireyle tartışıyor; elini bir tost makinesinin kapağını kapatır gibi sallıyor.'],
      [N, 'Beş dakika izin veriyorlar. Önlük, maske, galoş giyip giriyorsun. Rıza Dayı seni görünce “Kepenk?” diye soruyor.'],
      [N, '“Açık” diyorsun. Rıza Dayı gözlerini kapatıp bir süre öyle kalıyor. Monitördeki çizgi biraz yavaşlıyor.', '!kepenk_kapat'],
      [N, '“Bugün kapalı” diyorsun. Rıza Dayı gözlerini açıp tavana bakıyor. “Yarın açılsın” diyor. “Bir gün olur. İki gün olmaz.”', 'kepenk_kapat'],
      [N, 'Sabah dokuzda telefonuna bir fotoğraf geliyor: dükkânın önünde kuyruk var ama kuyruk değil bu. Mahallenin yarısı orada.']],
      next: 'f1c' },

    f1c: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Öğleye doğru koridordaki çay ocağının önünde beklerken bir hemşire yanına geliyor. Rıza Dayı’nın yan yatağındaki İsmet Amca seni sormuş.'],
      [N, 'İsmet Amca seksen bir yaşında, üç gündür yatıyor; ziyaretine kimse gelmemiş. Rıza Dayı uyanınca ona bütün sabah dükkânı anlatmış.'],
      [N, 'Hemşire gülerek ekliyor: “Hastane yemeği yemiyor. ‘Rıza’nın tostu gelsin’ diyor.”']],
      ipucu: 'İsmet Amca’nın kimsesi yok. Bu koridorda bir tost bir ilaçtan daha uzun hatırlanabilir.',
      choices: [
        { t: 'Dükkâna yaz, bir emekli tostu getirt. Kendi elinle götür.', to: 'f1d', set: 'oda_tost', guven: { mahalle: +1 } },
        { t: 'İsmet Amca’nın yanına otur. On dakika da dükkânı sen anlat.', to: 'f1d', set: 'oda_sohbet', guven: { riza: +1 } },
        { t: '“Doktor izin verirse” de, işi hemşireye bırak.', to: 'f1d', set: 'oda_bos', guven: { kasa: +1 } }] },

    f1d: { set: 'hastane', on: ['anne'], lines: [
      [N, 'Yarım saat sonra bir kurye folyoya sarılı bir tost getiriyor; üstüne tükenmez kalemle “Rıza’nın Yeri” yazılmış. İsmet Amca tostun yarısını hemşireye uzatıyor.', 'oda_tost'],
      [N, 'İsmet Amca dinlerken gözlerini kapatıyor. Sonunda “Ben de Kurtuluş’ta berberdim” diyor. “Kepengi kırk iki yıl açtım.”', 'oda_sohbet'],
      [N, 'Hemşire başını sallayıp gidiyor. Odanın önünden geçerken İsmet Amca’nın yüzünü duvara döndüğünü görüyorsun.', 'oda_bos'],
      [N, 'Annen çay bardağını sana uzatıp “Git artık” diyor. “Dükkânı bir gör, ben buradayım.”']],
      next: 'f2' },

    f2: { set: 'sokak', on: ['sevgul', 'kerem', 'tuncay'], soru: 'Mahallenin yardımını alacak mısın?', lines: [
      [N, 'Öğleden sonra dükkâna geldiğinde kaldırımdaki masalar tam yüzde otuzda dizilmiş. Kerem’in ölçüsü.'],
      [N, 'Kerem dükkânın önünde duruyor ama elinde makbuz koçanı yok; plastik bir vazoda bir demet papatya var.'],
      ['kerem', 'Rıza Amca için. Hastaneye götürürsünüz. Resmî değil.'],
      [N, 'Sevgül Teyze bir zarf uzatıyor. İçinde para var, bir de katlanmış bir liste: kimin hangi gün nöbet tutacağı, kimin ekmek, kimin kaşar getireceği.'],
      ['sevgul', 'Mahalle topladı. Kırk iki bin. Az, biliyorum. Ama Rıza kırk yıl kimseden bir şey istemedi, biz de sormadan verdik.'],
      ['tuncay', 'Ben de ızgarayı yarım günlüğüne sana veririm. Bir hafta. Fazlası olmaz, benim de kızım okuyor.'],
      [N, 'Zarfı alırsan bu dükkân artık yalnızca Rıza Dayı’nın değil, herkesin derdi olur. Almazsan herkes kendi işine döner.']],
      ipucu: 'Bir mahallenin yardımını kabul etmek, ona borçlanmaktır. Reddetmek de bir şey söyler.',
      choices: [
        { t: 'Zarfı al ve Sevgül Teyze’ye sarıl: “Hepinize teşekkür ederim.”', to: 'f2b', set: 'k6_yardim_kabul', guven: { mahalle: +2, kasa: +1 },
          buyuk: 'Mahallenin yardımını kabul ettin. Artık bu dükkân herkesin.' },
        { t: '“Sağ olun ama ben hallederim. Herkes kendi işine baksın.”', to: 'f2b', set: 'k6_yardim_red', guven: { mahalle: -2 },
          buyuk: 'Mahallenin zarfını geri çevirdin. Mahalle bunu unutmayacak.' }] },

    f2b: { set: 'sokak', on: ['sevgul', 'melis'], lines: [
      [N, 'Sevgül Teyze sarılınca bastonunu düşürüyor. Kerem eğilip alıyor, Tuncay burnunu çekip ızgaraya dönüyor.', 'k6_yardim_kabul'],
      [N, 'Sevgül Teyze zarfı geri alıp çantasına koyuyor. Bir şey demiyor ama taburesine oturmadan önce bir an duraksıyor. Kerem papatyaları tezgâha bırakıp sessizce gidiyor.', 'k6_yardim_red'],
      ['sevgul', 'Peki yavrum. Sen bilirsin. Rıza da gençken böyleydi.', 'k6_yardim_red'],
      [N, 'Akşama doğru Melis geliyor. Kontratın fotoğrafını öğlen ona göndermiştin.'],
      ['melis', 'Önalım hakkı bir koz. Hikmet Bey TostLab’e satarsa sen aynı fiyata alabilirsin. Ama aynı fiyat dokuz milyon.'],
      ['melis', 'Artık işsizim, biliyorsun. Bütün gün buna bakabilirim. Bakmak istiyorum.', 'k4_melis_git'],
      [N, 'Dokuz milyon. Senin birikimin üç yüz bin. Melis tablonun en altına kırmızıyla yazıyor: sekiz milyon yedi yüz bin eksik.']],
      next: 'f2c' },

    f2c: { set: 'kafe', on: [], lines: [
      [N, 'Tezgâhın arkasında Sevgül Teyze var. Sabahtan beri her tostu kendi bildiği gibi yapmış: içine kekik, yanına bir dilim domates.', 'kepenk_sevgul'],
      [N, 'Tezgâhın arkasında Tuncay var. Sabahtan beri iki dükkânı birden çevirmiş; tostların kenarında hafif bir kokoreç kokusu.', 'kepenk_ac'],
      [N, 'Kepengin önüne bırakılan notların sayısı otuzu geçmiş. Biri bir tencere çorba bırakmış, kapağına “Rıza’ya” yazmış.', 'kepenk_kapat'],
      [N, 'Menü tahtasındaki avokado yazısının üstüne biri tebeşirle “Rıza’ya şifa” yazmış. Kimse silmemiş.', 'k2_menu_avokado'],
      [N, 'Menü tahtasının altına biri tebeşirle “Kaşar, sucuk, yumurta, şifa” yazmış. Kimse silmemiş.', 'k2_menu_klasik'],
      [N, 'Kasada rezidanstan genç bir adam bekliyor. Tostunu ısırmış, yüzünü buruşturmuş.'],
      [N, '“Bu her zamanki değil” diyor. “Paramı geri alabilir miyim?”']],
      ipucu: 'Bugün tostu sen yapmadın. Ama dükkânın adı sende.',
      choices: [
        { t: 'Parasını geri ver, yenisini kendin yap.', to: 'f2d', set: 'iade_yeni', guven: { kasa: -1, mahalle: +1 } },
        { t: '“Bugün Rıza Dayı hastanede. Bu tostu mahalle yaptı.”', to: 'f2d', set: 'iade_anlat', guven: { mahalle: +1 } },
        { t: '“İade yok. Tost bu.”', to: 'f2d', set: 'iade_yok', guven: { kasa: +1, mahalle: -1 } }] },

    f2d: { set: 'kafe', on: [], lines: [
      [N, 'Yeni tostu ısırınca adam başını sallıyor. Çıkarken bir şey sormadan bahşiş kavanozuna yüz lira atıyor.', 'iade_yeni'],
      [N, 'Adam tostuna bir daha bakıyor, sonra bitiriyor. Çıkarken telefonuna bir şey yazıyor; akşam mahalle grubunda yeni bir üye var.', 'iade_anlat'],
      [N, 'Adam parayı tezgâha bırakıp çıkıyor. Kapıda dönüp uygulamaya bir yıldız veriyor; bu kez gerçek.', 'iade_yok'],
      [N, 'Akşam kepengi indirirken kasadaki tabloya bakıyorsun. Melis’in kırmızı rakamı ekranda duruyor, yanında bugünün cirosu: on bir bin.']],
      next: 'g6sohbet' },

    g6sohbet: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Gece dükkân kapalı. Telefonun titriyor; bilinmeyen bir numaradan, büyük harflerle.']],
      ipucu: 'Rıza Dayı hemşirenin telefonundan yazıyor. Kalbi yorgun.',
      oyun: { tur: 'sohbet', kim: 'riza', soru: 'Rıza Dayı hastaneden yazıyor.', akis: [
        ['riza', 'KEPENK AÇIK MI'],
        { secenek: [
          { t: 'Açık dayı. Kuyruk bile vardı.', y: 1, cevap: [['riza', 'BİLİYORDUM']] },
          { t: 'Bugün kapalıydı dayı.', y: 0, cevap: [['riza', 'YARIN AÇ']] }] },
        ['riza', 'EMEKLİ TOSTU KAÇ'],
        { secenek: [
          { t: 'Otuz dayı. Kırk yıldır nasılsa öyle.', y: 1, sonuc: 'otuz', cevap: [['riza', 'AFERİN. HEMŞİRE KIZ TELEFONU ALIYOR']] },
          { t: 'Kırk beş dayı. Başka çare yoktu.', y: -1, sonuc: 'kirk', cevap: [['riza', 'PEKİ']] }] }] },
      choices: [
        { t: 'Rıza Dayı’yı rahatlattın.', to: 'g6sohbet_iyi', sonuc: 'otuz', set: 'g6_tost_otuz', guven: { riza: +1 }, adim: 'd6_yan.riza' },
        { t: 'Rıza Dayı’ya doğruyu söyledin.', to: 'g6sohbet_kotu', sonuc: 'kirk', set: 'g6_tost_kirk' },
        { t: 'Rıza Dayı’yla kısa yazıştın.', to: 'g6sohbet_kotu', set: 'g6_tost_kirk' }] },

    g6sohbet_iyi: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Menü tahtasına gidip tebeşirle yeniden yazıyorsun: “Emekli tostu 30.” Altını iki kez çiziyorsun.', 'k1_emekli_zam'],
      [N, 'Menü tahtasındaki “Emekli tostu 30” yazısının üstünden bir kez daha geçiyorsun. Tebeşir bitmek üzere.', '!k1_emekli_zam'],
      [N, 'Ertesi sabah, bilmeden verdiğin bu söz yüzünden kasada bir delik daha açılacak. Ama bu gece bir monitör biraz daha yavaş atıyor.']],
      next: 'f2e' },

    g6sohbet_kotu: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Telefonu tezgâha bırakıyorsun. Bir yoğun bakım odasında bir monitör biraz hızlı atıyor olabilir.'],
      [N, 'Menü tahtasında kırk beş yazıyor. Silmiyorsun. Henüz.']],
      next: 'f2e' },

    f2e: { set: 'sokak', mood: 'gece', on: ['emre'], lines: [
      [N, 'Gece yarısı kepengin önünde Emre oturuyor. Halka ışığı kapalı, telefonu elinde.'],
      [N, 'Emre çalışmasa da her gün geliyor. Bu gece de gelmiş; yüzü telefonun ışığında solgun.', 'k2_emre_yok'],
      ['emre', 'Takipçiler soruyor: Rıza Dede nasıl, bir şey yapabilir miyiz diye. Yüzlerce mesaj. Bir bağış yayını açsam bir gecede yüz bin toplarız.'],
      ['emre', 'Ama Rıza Dede’nin yüzüyle para istemek... Bilmiyorum. Sen söyle.']],
      ipucu: 'Emre’nin üç yüz bin takipçisi Rıza Dayı’yı tanıyor. Onu nasıl hatırlayacakları bu gece belli olacak.',
      choices: [
        { t: '“Aç. Ama hastane görüntüsü yok, yalnızca dükkân ve tost.”', to: 'f2f', set: 'emre_bagis', guven: { kasa: +1 } },
        { t: '“Kimseden acıma istemeyelim. ‘Gelin tost yiyin’ de, o kadar.”', to: 'f2f', set: 'emre_red', guven: { riza: +1, mahalle: +1 } },
        { t: '“Rıza Dayı uyansın, ona soralım.”', to: 'f2f', set: 'emre_bekle', guven: { riza: +1 } }] },

    f2f: { set: 'sokak', mood: 'gece', on: ['emre'], lines: [
      [N, 'Emre yayını kepengin önünde açıyor. Bir saatte yüz otuz bin lira geliyor; en çok gönderen, adını yazmayan biri.', 'emre_bagis'],
      [N, 'Emre kısa bir video çekiyor: kepenk, menü tahtası, “Rıza Dede iyileşiyor, gelin tost yiyin.” Sabaha kadar iki yüz bin kişi izliyor.', 'emre_red'],
      [N, 'Emre telefonunu cebine koyuyor. “Tamam” diyor. “Dede uyanınca. Ama dede ‘ne yayını’ der, biliyorum.”', 'emre_bekle'],
      [N, 'Emre kalkarken kepengin üstüne parmağıyla bir şey yazıyor. Tozun içinde iki kelime kalıyor: “Batmaz abi.”']],
      next: 'f3' },

    f3: { set: 'resmi_daire', on: ['anne', 'melis'], soru: 'Dokuz milyonu nereden bulacaksın?', lines: [
      [N, 'Ertesi sabah Şişli’de bir avukatın odasındasınız. Annenin bankadan tanıdığı emekli bir avukat; masası dosyalarla dolu, kendisi çok sakin.'],
      [N, 'Avukat kontratı okuyup gözlüğünü indiriyor ve bir süre hiçbir şey söylemiyor. Sonra gülümsüyor.'],
      [N, 'Madde geçerliymiş. Satış bildirimi yazılı yapıldığı gün otuz günlük süre başlıyor; o süre içinde parayı bulursan dükkân senin.'],
      ['melis', 'Üç yol var. Kredi: yirmi yıl, faiz yüksek. Ortak: bir yatırımcı, ama hissesini ister. Bir de üçüncüsü.'],
      ['anne', 'Hisse. Mahalle hissesi. Her kapıdan biraz. Babanın zamanında kooperatif böyle kurulmuştu.'],
      [N, 'Melis’in tablosunda üç sütun var. Üçüncü sütunun başında Cansu’nun adı yazıyor; ortak sütununu o doldurmuş.']],
      ipucu: 'Parayı kimden bulursan, dükkân biraz da onun olur.',
      choices: [
        { t: '“Mahalle hissesi. Bu dükkân zaten mahallenin, kâğıt üstünde de olsun.”', to: 'f3b', set: 'k6_plan_hisse', guven: { mahalle: +2 }, adim: 'd6_yan.plan',
          buyuk: 'Dükkânı mahalleyle almaya karar verdin. Her kapı bir hisse.' },
        { t: '“Kredi. Ben öderim, yirmi yıl. Rıza Dayı kırk yıl ödedi.”', to: 'f3b', set: 'k6_plan_kredi', guven: { kasa: -1, riza: +1 },
          buyuk: 'Yirmi yıllık bir krediye girmeye karar verdin. Dükkân yalnızca senin olacak.' },
        { t: '“Cansu’yu arayalım. Belki bir ortaklık olur, herkes bir şey kazanır.”', to: 'f3b', set: 'k6_plan_cansu', guven: { kasa: +1, mahalle: -1, turuncu: +2 },
          buyuk: 'TostLab’in kapısını kendi elinle araladın.' }] },

    f3b: { set: 'resmi_daire', on: ['anne', 'melis'], lines: [
      [N, 'Annen başını sallıyor. “Babanın kooperatif defteri bende duruyor” diyor. “Bir bakarız, nasıl yapmışlar.”', 'k6_plan_hisse'],
      [N, 'Avukat kredi faizlerini bir kâğıda yazıyor. Rakam seni bir an susturuyor; annen elini dizine koyuyor.', 'k6_plan_kredi'],
      [N, 'Melis Cansu’nun numarasını tuşlarken bir an duruyor. “Emin misin?” diye soruyor. Sen başını sallayınca arıyor; Cansu ilk çalışta açıyor.', 'k6_plan_cansu'],
      [N, 'Avukat bir şey daha ekliyor: önce Hikmet Bey satış bildirimini yazılı yapmalı. Yoksa otuz gün hiç başlamaz ve TostLab beklemeden işi bitirebilir.'],
      ['anne', 'O zaman Hikmet’e gidiyoruz. Bomonti’ye. Kırk yıldır yüzünü görmedim, bugün görürüm.']],
      next: 'f3c' },

    f3c: { set: 'sokak', on: ['anne', 'kerem'], lines: [
      [N, 'Avukatın kapısından çıkarken telefonun çalıyor. Kerem arıyor; sesi her zamankinden kısık.'],
      ['kerem', 'Tutanağı müdürlüğe verdim. “Dışarıdan bırakılmış olma ihtimali” yazısını artık kimse silemez. Bir kopyası bende.', 'k5_denetim_anlat'],
      ['kerem', 'Tutanak müdürlükte. Ne yazdıysam o. Rıza Amca nasıl, onu sormak için aradım.', 'k5_denetim_sus'],
      [N, 'Annen kaşlarıyla “Kim?” diye soruyor. Bomonti’ye gitmek için bir saatiniz var.']],
      ipucu: 'Kerem kâğıda inanır. Bugün Hikmet Bey de kâğıt isteyecek.',
      choices: [
        { t: '“Kerem, o kopyayı bana gönderir misin? Bugün Hikmet Bey’e gidiyoruz.”', to: 'f3d', if: 'k5_denetim_anlat', set: 'tutanak_iste', guven: { kerem: +1 } },
        { t: '“Rıza Dayı iyi Kerem. Akşam uğrarsan sevinir.”', to: 'f3d', set: 'kerem_davet', guven: { kerem: +1 } },
        { t: '“Sağ ol Kerem, şimdi konuşamam.”', to: 'f3d', set: 'kerem_kisa', guven: { kerem: -1 } }] },

    f3d: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Yirmi dakika sonra Kerem’in mesajı geliyor: tutanağın fotoğrafı, altında imzası ve mührü. Altına tek kelime eklemiş: “Resmî.”', 'tutanak_iste'],
      [N, 'Kerem bir an susuyor. “Nöbet çıkışı” diyor. “Simit getiririm.”', 'kerem_davet'],
      [N, 'Kerem “Tabii” deyip kapatıyor. Annen telefona bakıyor ama bir şey söylemiyor.', 'kerem_kisa'],
      [N, 'Taksiye binerken annen çantasından küçük bir ayna çıkarıp saçını düzeltiyor; hırkasını da bu kez düz giymiş. Kırk yıl sonra Hikmet Bey’in kapısını çalacak.']],
      next: 'f4' },

    f4: { set: 'apartman', on: ['hikmet', 'ozan', 'anne'], lines: [
      [N, 'Bomonti, on dördüncü kat. Kapıyı bu kez Hikmet Bey açıyor: gri saçlı, gözlüklü, yeleği iliklenmiş bir emekli öğretmen.'],
      [N, 'Annenizi görünce bir an duraksıyor. “Nuran” diyor. “Kırk yıl olmuş.” Sonra kenara çekiliyor.'],
      [N, 'Salonda koltukta Ozan oturuyor. Seni görünce telefonunu bırakıp ayaklarını halının altına çekiyor.'],
      [N, 'Duvarda soğuk açılıştaki fotoğraf asılı: iki bıyıklı genç, bir dükkânın önünde. Biri Rıza, biri Hikmet.']],
      next: 'g6kanit' },

    g6kanit: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      ['hikmet', 'Bir şey anlatacaksanız gösterin. Ben otuz yıl öğretmenlik yaptım. Laf değil, kâğıt isterim.'],
      [N, 'Ozan koltuğunda kıpırdıyor. Ayakkabısının ucunu halının altına daha da sokmaya çalışıyor.']],
      ipucu: 'Hikmet Bey kâğıda inanır. Ama bazen bir bağcık da kâğıt kadar konuşur.',
      oyun: { tur: 'kanit', kim: 'hikmet', soru: 'Hikmet Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'fis', delil: 'fare', sonuc: 'dogru', tepki: 'Hikmet Bey fişi okuyor. “Bomonti şubesi” diyor. “Bizim sitenin karşısı.” Ozan’a dönmüyor ama sesi değişiyor.' },
        { id: 'anahtar', delil: 'anahtar', sonuc: 'dogru', tepki: 'Hikmet Bey yüzünü buruşturuyor. “Yedek anahtar evraklarımın arasındaydı” diyor. “Evraklarıma bir tek ben bakarım. Bir de...”' },
        { id: 'bagcik', ad: 'Beyaz bağcık', t: 'Taburenin ayağına dolanmış bulduğun, ucu turuncu şeritli bağcık.', if: 'g5_bagcik', sonuc: 'dogru', tepki: 'Hikmet Bey bağcığa bakıyor, sonra yavaşça Ozan’ın ayaklarına. Kimse bir şey söylemiyor.' },
        { id: 'tutanak', ad: 'Zabıta tutanağı', t: 'Kerem’in denetim tutanağının fotoğrafı. Tarih, saat, imza.', sonuc: 'dogru', tepki: 'Hikmet Bey tutanağı okurken dudakları kıpırdıyor. Okumayı bitirince gözlüğünü çıkarıyor.' },
        { id: 'anahtarim', ad: 'Kendi anahtarın', t: 'Dükkânın ön kapısının anahtarı.', sonuc: 'yanlis', tepki: 'Hikmet Bey anahtara bakıyor. “Bu ön kapının” diyor. “Ben ön kapıyı hiç sormadım.”' },
        { id: 'tost', ad: 'Sevgül’ün tostu', t: 'Sevgül Teyze’nin yolda eline tutuşturduğu, folyoya sarılı kekikli emekli tostu.', sonuc: 'komik', tepki: 'Hikmet Bey folyoyu açıp kokluyor. “Rıza hâlâ kekik koyuyor mu?” diyor. Bir an gülümsüyor.' }] },
      choices: [
        { t: 'Hikmet Bey kanıtı gördü.', to: 'g6kanit_iyi', sonuc: 'dogru', set: 'g6_hikmet_gordu', adim: 'd6_madde.hikmet' },
        { t: 'Hikmet Bey’e bir şey kanıtlayamadın.', to: 'g6kanit_kotu', set: 'g6_hikmet_kibar' }] },

    g6kanit_iyi: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      ['hikmet', 'Ozan. Ayağını halının altından çıkar. Otuz yaşında adam halının altına ayak saklamaz.'],
      [N, 'Ozan ayağını çıkarıyor. Beyaz, turuncu şeritli ayakkabılar. Sol ayakkabıda bağcık yok.']],
      next: 'f4k' },

    g6kanit_kotu: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      ['hikmet', 'Oturun. Çay söyleyeyim. Kâğıt yoksa söz olsun, söz de bir şeydir.'],
      [N, 'Ozan rahatlıyor ama ayağını halının altından çıkarmıyor.']],
      next: 'f4k' },

    f4k: { set: 'apartman', on: ['hikmet', 'ozan', 'anne'], lines: [
      [N, 'Hikmet Bey’e her şeyi anlatıyorsun: kesik kablo, sahte yorumlar, fare, fiş, gece ikide anahtarla açılan kapı. Hikmet Bey dinledikçe yaşlanıyor gibi.'],
      [N, 'Gece ikide çektiğin bulanık videoyu da gösteriyorsun. Yarım saniyelik bir yüz, jöleli saçlar.', 'gece_bekle'],
      [N, 'Telefonunda Cansu’nun beyaz tahtasının fotoğrafını açıp uzatıyorsun: “saha: O., gece.” Hikmet Bey gözlüğünü çıkarıp ekrana yaklaşıyor.', 'tahta_foto'],
      [N, 'Tam o sırada Melis’ten mesaj geliyor: pet shop’un kasa kamerasından bir kare. Kartla ödeyen genç jöleli saçlı ve bu koltukta oturuyor.', 'melis_fis'],
      [N, 'Kerem’in gönderdiği tutanağı da masaya koyuyorsun. Hikmet Bey mührü görünce bir süre başını kaldırmıyor.', 'tutanak_iste'],
      ['hikmet', 'Ozan. Yedek anahtar. Evraklarımın arasındaydı. Sen dışında kimse açmaz o dosyayı.'],
      ['ozan', 'Dayı, ben... Şirket dedi ki, bu sadece bir süreç. Kimseye zarar gelmeyecekti. Rıza Amca’nın hastalanacağını bilmiyordum.'],
      ['anne', 'Bilmiyordun. Yetmiş yaşında bir adamın dükkânına gece fare bıraktın ve bilmiyordun.'],
      [N, 'Salonda sessizlik oluyor. Hikmet Bey duvardaki fotoğrafa bakıyor; sonra sana. Bu evde son sözü sana bırakıyor.']],
      ipucu: 'Ozan’ı yakarsan bir düşman kazanırsın. Kullanırsan bir koz. Affedersen ne kazanacağın belli olmaz.',
      choices: [
        { t: '“Şikâyet etmeyeceğim. Ama satış bildirimini bana yazılı yapacaksınız. Yedinci madde.”', to: 'f4b', set: 'ozan_koz', guven: { kasa: +1, riza: +1 }, adim: 'd6_madde.koz' },
        { t: '“Savcılığa gideceğim. Fiş, tutanak, video. Hepsi elimde.”', to: 'f4b', set: 'ozan_polis', guven: { kerem: +1 } },
        { t: 'Ozan’a dön: “Rıza Dayı yoğun bakımda. Git, onu bir gör. Sonra konuşuruz.”', to: 'f4b', set: 'ozan_af', guven: { mahalle: +1 } }] },

    f4b: { set: 'apartman', on: ['hikmet', 'ozan'], lines: [
      [N, 'Hikmet Bey başını sallayıp çekmeceden bir kâğıt çıkarıyor. Elle yazmaya başlıyor: “Satış bildirimi.” Altına tarih atıyor, imzalıyor.', 'ozan_koz'],
      ['hikmet', 'Otuz gün. Bugünden başlıyor. Rıza’ya söyle, hakkını yemedim.', 'ozan_koz'],
      [N, 'Ozan’ın yüzü bembeyaz oluyor. Hikmet Bey bir şey söylemiyor; yalnızca telefonunu alıp avukatının numarasını arıyor. “Bildirimi yarın yazılı yapacağız” diyor.', 'ozan_polis'],
      [N, 'Ozan bir süre yere bakıyor, sonra montunu alıp kapıya yürüyor. Kapıda dönüp “Hangi hastane?” diye soruyor. Sesi titriyor.', 'ozan_af'],
      ['hikmet', 'Bildirimi ben yaparım. Kendim. Kimsenin eli değmeden.', '!ozan_koz'],
      [N, 'Siteden çıkarken telefonun titriyor. Cansu yazmış: “Hikmet Bey’den haber aldık. Satış bildirimi yapılacakmış. Fiyatı gözden geçiriyoruz.”']],
      next: 'f4c' },

    f4c: { set: 'sokak', on: ['anne', 'melis'], lines: [
      [N, 'Bomonti’den yürüyerek dönüyorsunuz. Annen sitenin önündeki yapay şelaleye bakıp başını iki yana sallıyor.'],
      ['anne', 'Hikmet bizim evde yemek yerdi. Rıza’yla aynı tabaktan. Bu şelalenin suyu bile gerçek değil.'],
      [N, 'Melis telefonuna bakıyor, yüzü gölgeleniyor. “Fiyatı gözden geçiriyorlarmış” diyor. “Yukarı doğru, eminim.”'],
      [N, 'Feriköy’e girerken dükkânın ışığını görüyorsun. Kepenk açık; içeride biri çay dağıtıyor.', '!kepenk_kapat'],
      [N, 'Feriköy’e girerken dükkânın kepengini kapalı görüyorsun. Önüne biri bir demet karanfil bırakmış.', 'kepenk_kapat']],
      next: 'f5' },

    f5: { set: 'ev', on: ['anne', 'melis'], son: true, lines: [
      [N, 'Gece annenin mutfak masasında üç kişisiniz. Masada laptop, bir tablo ve bir tabak dolma var; kimse dolmaya dokunmuyor.'],
      [N, 'Dokuz milyon iki yüz bin. Melis rakamı tabloya yazıyor. Senin birikimin, annenin emekli ikramiyesi ve mahallenin kırk iki bini kırmızı satırın altında kalıyor.', 'k6_yardim_kabul'],
      [N, 'Dokuz milyon iki yüz bin. Melis rakamı tabloya yazıyor. Senin birikimin ve annenin emekli ikramiyesi kırmızı satırın altında kalıyor.', 'k6_yardim_red'],
      [N, 'Annen bileziğini çıkarıp masaya, laptopun yanına koyuyor.'],
      ['anne', 'Bunu Rıza düğünümde taktı. “Bir gün lazım olursa boz” dedi. Lazım oldu.'],
      [N, 'Melis bileziğe bakıyor ama tabloya yazmıyor. Yalnızca hücreyi sarıya boyuyor ve yanına “ilk hisse” yazıyor.'],
      [N, 'Kapı çalıyor. Kerem nöbet çıkışı gelmiş, elinde bir poşet simit. Hastaneye uğramış, Rıza Dayı uyuyormuş.', 'kerem_davet'],
      [N, 'Telefonun titriyor. Hastaneden mesaj: “Rıza Bey yarın sabah yedide ameliyata alınacak.”']],
      gelecek: 'Rıza Dayı ameliyata giriyor, Feriköy bir emekli tostu günü ilan ediyor ve karşıdaki kokoreççi kırk yıldır sakladığı bir kavanozu tezgâhına koyuyor.' }
  }
};
