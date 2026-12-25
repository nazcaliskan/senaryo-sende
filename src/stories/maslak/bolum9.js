import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 9: "Kapanış Gecesi" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: kafe, sokak (Kristal Kule önü), ofis (Netra, 23. kat), ev.
// Okunan: k8_kapora_ver / k8_kapora_deniz, k8_firat_*, eda_kasim, sarp (ölçer), k6_sarp_affet, delil_prim, k6_prim_al, k3_ilan_paylas.
// Büyük kararlar: k9_gece_gir / k9_gece_disarida · k9_ifsa_yayinla / k9_etik_bildir / k9_ifsa_sil
// Öteki bayraklar: sarp_red / sarp_girdi, acik_savas (ifşa), delil_kasim (Eda'nın fotoğrafları).
// Mini oyunlar: g9sohbet (sohbet), g9kanit (kanıt). Görev m9_gece.

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Fırat’ı kabul ettin. Yedi Aralık’ta başlıyorsun.', 'k8_firat_kabul'],
    ['Fırat’ı reddettin.', 'k8_firat_ret'],
    ['Rıza Bey’e kaporayı Deniz’e sormadan gönderdin.', 'k8_kapora_ver'],
    ['Kaporayı Deniz’le birlikte gönderdiniz.', 'k8_kapora_deniz'],
    ['Kaporayı vermedin.', 'k8_kapora_yok'],
    ['Eda kapanış gecesi onay ekranlarının fotoğrafını çekecek.', 'eda_kasim'],
    ['Hakan Bey kapanış gecesi için Sıfırıncı Kat’tan on iki latte istedi.']],
  gorevler: [
    { id: 'm9_gece', ad: 'Gece yarısını kaçırma', alt: 'Kasım kapanışında ne olduğunu biri görmeli. Gördüğünü de kanıtlayabilmeli.',
      adimlar: [{ id: 'eda', ad: 'Eda’yla haberleş' }, { id: 'sarp', ad: 'Sarp’ın kararını gör' }, { id: 'deniz', ad: 'Deniz’e gecenin delilini göster' }], gerek: 2,
      odul: { not: 'Gece yarısını kaçırmadın.' } }],
  nodes: {
    g9soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gecenin on biri. Bir tepsinin üstünde on iki karton bardak hafifçe titriyor.'],
      [N, 'Kristal Kule’nin yirmi üçüncü katı, bütün binada ışığı yanan tek kat.']],
      next: 'i00' },

    i00: { set: 'kafe', bolum: 'Bölüm 9 · Kapanış Gecesi', mood: 'gece', on: ['yusuf'], soru: 'Ramazan Abi’ye ne diyorsun?', lines: [
      [N, 'Otuz Kasım, pazartesi, saat on. Sıfırıncı Kat normalde bu saatte kapanır; bu gece Yusuf kepengi yarıya indirip içeride bekliyor.'],
      [N, 'Kapı tıklatılıyor. Karşıdaki binanın gece güvenliği Ramazan Abi, elinde boş bir termosla duruyor. Kırk beşlerinde, kalın bıyıklı bir adam.'],
      [N, '“Bizim çay makinesi bozuk,” diyor. “Yusuf’um her gece doldurur.” Yusuf termosu alıp demliğe gidiyor.'],
      [N, 'Ramazan Abi sana bakıyor. “Sen yirmi üçtendin, değil mi? Her akşam altıda çıkardın, hiç selam vermezdin.”'],
      [N, '“Bu gece yukarısı kalabalık,” diye ekliyor. “Hakan Bey perşembe geceleri de gelir zaten. Dokuzda gelir, on bir gibi çıkar. Ben defteri tutarım.”'],
      [N, 'Perşembe geceleri. Vapurdaki otopark fişi de bir perşembe gecesine aitti.', 'g4_iki_telefon']],
      ipucu: 'Ramazan Abi her şeyi deftere yazar. Ama o defteri kime göstereceğine o karar verir.',
      choices: [
        { t: '“Ramazan Abi, o defteri sakla. Bir gün biri sorarsa, doğruyu söyle yeter.”', to: 'i0d', set: 'ramazan_defter' },
        { t: '“Kusura bakma abi, selam vermediğim için.”', to: 'i0d', set: 'ramazan_selam' }] },

    i0d: { set: 'kafe', mood: 'gece', on: ['yusuf', 'deniz?deniz>=3'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Ramazan Abi bıyığının altından gülüyor. “Defter benim namusum,” diyor. Termosunu alıp çıkıyor.', 'ramazan_defter'],
      [N, 'Ramazan Abi elini sallıyor. “Altı yılda bir kere söyledin ya, yeter,” diyor. Termosunu alıp çıkıyor.', 'ramazan_selam'],
      [N, 'On buçukta kepengin altından biri eğilip giriyor. Deniz, elinde folyoya sarılmış iki dürümle.', 'deniz>=3'],
      ['deniz', 'Aç kalacağınızı biliyordum. Bir tane de Yusuf’a. Ben de kalıyorum, itiraz istemem.', 'deniz>=3'],
      [N, 'Deniz’den bir mesaj geliyor: “Eve gelince uyandır beni. Ya da uyandırma. Bilmiyorum.” Mesajın sonunda nokta var. Deniz mesajlarına hiç nokta koymaz.', 'deniz<=2'],
      [N, 'Yusuf süt karıştırıcısını çalıştırıyor. Makinenin sesi kafeyi dolduruyor, kimse bir süre konuşmuyor.']],
      ipucu: 'Bu gece yanında kim olursa, yarın da onun yanında olacaksın.',
      choices: [
        { t: '“Kal. Camın önünde birlikte bekleriz.”', to: 'i0', set: 'deniz_gece_kal', guven: { deniz: +1 }, if: 'deniz>=3' },
        { t: '“Eve git Deniz. Bu gece burası çok kalabalık olacak.”', to: 'i0', set: 'deniz_gece_git', if: 'deniz>=3' },
        { t: 'Deniz’e yaz: “Uyandıracağım.”', to: 'i0', set: 'deniz_gece_yaz', guven: { deniz: +1 }, if: 'deniz<=2' },
        { t: 'Telefonu ters çevir.', to: 'i0', set: 'deniz_gece_sus', if: 'deniz<=2' }] },

    i0: { set: 'kafe', mood: 'gece', on: ['yusuf', 'deniz?deniz_gece_kal'], soru: 'Tepsiyi kim götürüyor?', lines: [
      [N, 'Deniz bir tabure çekip cama en yakın masaya oturuyor. Dürümünü açmıyor bile.', 'deniz_gece_kal'],
      [N, 'Deniz dürümleri masaya bırakıp seni öpüyor ve çıkıyor. Kepengin altından eğilirken “Dikkat et,” diyor.', 'deniz_gece_git'],
      [N, 'Saat on biri yirmi geçiyor. Yusuf on iki latte hazırlıyor; bardakları tepsiye dizerken her birinin kapağını iki kez bastırıyor.'],
      [N, 'Nevzat Bey’in kravatı evde, çekmecede. Çarşambayı bekliyor.', 'nevzat_kravat'],
      [N, 'Kasanın üstünde bankanın kredi onayı duruyor, çerçevesiz. Para ocakta gelecek ama kâğıt bugün geldi.', 'yusuf_kredi'],
      ['yusuf', 'Hakan Bey’inki duble, sütü az. Kenarına bir şey yazayım mı, diye düşündüm. Yazmadım.'],
      [N, 'Siyah önlük senin üstünde. Kapora yattığından beri tezgâhın arkasına geçmek sana tuhaf gelmiyor.', 'k8_kapora_ver'],
      [N, 'Siyah önlük senin üstünde. Deniz sabah “Yakışıyor,” demişti.', 'k8_kapora_deniz'],
      [N, 'Kapının önünde sokak köpeği Müdür yatıyor. Karşıda, Kristal Kule’nin lobisinde gece güvenliği Ramazan Abi termosundan çay dolduruyor.'],
      [N, 'Tepsiyi biri götürecek. Ramazan Abi gelen herkesi ziyaretçi defterine tam adıyla yazar.'],
      ['yusuf', 'Ben götürürüm hocam. Ya da siz. Siz götürürseniz Hakan Bey sizi görür.']],
      ipucu: 'İçeri girersen her şeyi kendi gözünle görürsün. Ama adın deftere yazılır.',
      choices: [
        { t: '“Ben götürürüm.” Tepsiyi al.', to: 'i0b', set: 'k9_gece_gir', adim: 'm9_gece.sarp',
          buyuk: 'Kapanış gecesi yirmi üçüncü kata kendin çıktın. Adın ziyaretçi defterinde.' },
        { t: '“Sen götür Yusuf. Ben buradan bakacağım.”', to: 'i0b', set: 'k9_gece_disarida',
          buyuk: 'Kapanış gecesini kafenin camından izledin. Adın hiçbir defterde yok.' }] },

    i0b: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Lobide Ramazan Abi defteri sana çeviriyor. Tam adını yazıyorsun. Altı yıl boyunca birbirinize bir kez bile “iyi akşamlar” demediniz; bu gece o diyor.', 'k9_gece_gir'],
      [N, 'Asansörün aynasında önlüklü hâlini görüyorsun. Elin titrediği için bardaklar tepside tıkırdıyor.', 'k9_gece_gir'],
      [N, 'Yusuf tepsiyle karşıya geçiyor. Sen kafenin camının önüne bir tabure çekip yirmi üçüncü katın ışığına bakıyorsun.', 'k9_gece_disarida'],
      [N, 'Bardaklardan birinin kapağı açılıyor; köpük tepsiye damlıyor.']],
      next: 'i0c' },

    g9sohbet: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Eda yirmi üçüncü kattan, masasının altından yazıyor.']],
      ipucu: 'Eda korkuyor. Ona cesaret mi vereceksin, dikkat mi?',
      oyun: { tur: 'sohbet', kim: 'eda', soru: 'Eda yukarıdan yazıyor.', akis: [
        ['eda', 'pizza geldi. sucuklu söylemişler mantarlı gelmiş. hakan bağırıyor'],
        ['eda', 'sarp ekranın başında. sisteme giriş ekranı açık. 60 sözleşme hazır'],
        { secenek: [
          { t: 'Sen iyi misin?', y: 1, cevap: [['eda', 'elim titriyor ama iyiyim']] },
          { t: 'Ekranı görebiliyor musun?', y: 0, cevap: [['eda', 'yandan. sarpın arkasındayım']] },
          { t: 'Çabuk ol Eda.', y: -1, cevap: [['eda', 'tamam ya baskı yapma']] }] },
        ['eda', 'sarp hakana bir şey diyor. bekle']] },
      choices: [
        { t: 'Eda’yla aranızda ip var.', to: 'i1', sonuc: 'iyi', set: 'g9_eda_yakin', adim: 'm9_gece.eda' },
        { t: 'Eda gergin.', to: 'i1', set: 'g9_eda_gergin' }] },

    i1: { route: [['k9_gece_gir', 'i1g'], ['', 'i1d']] },

    i1g: { set: 'ofis', mood: 'gece', on: ['hakan', 'sarp', 'eda'], soru: 'Fotoğrafı çekiyor musun?', lines: [
      [N, 'Yirmi üçüncü kat pizza ve yorgunluk kokuyor. Fayansta bir parça peynir; biri basmış.'],
      [N, 'Seni görünce Hakan Bey’in gülümsemesi yüzünde donup kalıyor. Sonra önlüğüne bakıyor.'],
      ['hakan', 'Sen mi? Ha... Kafe senin mi oldu? Hayırlı olsun. Koy şuraya.'],
      [N, 'Tepsiyi Hakan Bey’in masasına bırakırken ekranına bakıyorsun. Açık bir tablo: “Yıllık Prim Simülasyonu. Brüt.” En üst satırda onun adı.'],
      [N, 'Telefonun önlüğünün cebinde. Hakan Bey bardakları dağıtmak için arkasını dönüyor.']],
      ipucu: 'Bu ekranı ikinci kez görmeyeceksin.',
      choices: [
        { t: 'Telefonu çıkar, ekranın fotoğrafını çek.', to: 'i1h', set: 'sim_foto', delil: 'prim', if: '!delil_prim' },
        { t: 'Bakma. Bardakları dağıt.', to: 'i1h', set: 'sim_birak' }] },

    i1h: { set: 'ofis', mood: 'gece', on: ['hakan'], soru: 'Hakan Bey’in teklifine ne diyorsun?', lines: [
      [N, 'Telefonu cebine koyduğunda ekran kararmış. Hakan Bey hiçbir şey fark etmemiş gibi pizza kutusunu açıyor.', 'sim_foto'],
      [N, 'Hakan Bey bir dilim pizzayı kâğıt tabağa koyup sana uzatıyor. Mantarlı, soğumuş.'],
      ['hakan', 'Bak ne diyeceğim. Netra her ay yüz kişilik toplantılar yapıyor. Kahveyi sizden alalım. Kurumsal sipariş, her hafta.'],
      ['hakan', 'Kafeye iyi gelir. Sana da iyi gelir. Çarşambaya kadar düşünürsün.'],
      [N, 'Önlüğün cebinden bir paket peçete sarkıyor; vapurdaki kızın bıraktığı. Hakan Bey bir an ona bakıyor.', 'kiz_koru'],
      [N, 'Hakan Bey bunu herkesin önünde, yüksek sesle söylüyor. Eda masasında başını kaldırıyor; Sarp ekranından gözünü ayırmıyor.']],
      ipucu: 'Hakan Bey sana bir müşteri veriyor. Karşılığında çarşamba günü bir şey isteyecek.',
      choices: [
        { t: '“Kafenin müşteri listesi dolu Hakan Bey.”', to: 'i2', set: 'hakan_siparis_ret' },
        { t: '“Düşünürüm.” Pizzayı al.', to: 'i2', set: 'hakan_siparis_dusun', guven: { yusuf: -1 } }] },

    i1d: { set: 'kafe', mood: 'gece', on: ['yusuf'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Camın arkasından yirmi üçüncü katın pencerelerini görebiliyorsun ama içerisini seçemiyorsun. Gölgeler bir oraya bir buraya gidiyor.'],
      [N, 'Sonra bir pencerede biri üç kez el sallıyor. Eda. Kararlaştırdığınız bir işaret yoktu, ama ne demek istediğini anlıyorsun: bir şey olmak üzere.'],
      [N, 'Yusuf tepsiyi bırakıp dönmüş, nefes nefese. “Hakan Bey bana bahşiş verdi,” diyor. “Sarp Bey de bana bir şey söyledi: Ona söyle, dedi. Kaydetmeyeceğim.”', 'sarp>=4']],
      ipucu: 'Uzaktan da bir şey yapabilirsin. Ama ne yaptığın Sarp’a ulaşır mı, bilemezsin.',
      choices: [
        { t: 'Sarp’a yaz: “Kaydetme. Ne olursa olsun yanındayım.”', to: 'i2', set: 'sarp_mesaj', guven: { sarp: +1 } },
        { t: 'Bir şey yapma. Bekle.', to: 'i2', set: 'bekle_cam' }] },

    i2: { route: [['sarp>=4', 'i2red'], ['k9_gece_gir', 'i2g'], ['', 'i2girdi']] },
    i2g: { route: [['sarp>=3', 'i2red'], ['', 'i2girdi']] },

    i2red: { set: 'ofis', mood: 'gece', on: ['hakan?k9_gece_gir', 'sarp?k9_gece_gir'], soru: 'Sarp’a ne yapıyorsun?', lines: [
      [N, 'Sarp ekranın başından kalkıyor. Elini klavyeden çekiyor ve Hakan Bey’e dönüyor.', 'k9_gece_gir'],
      ['sarp', 'Ben bunu kaydetmeyeceğim Hakan Bey. Kendi adımla yalan yazmam.', 'k9_gece_gir'],
      [N, 'Odada kimse kımıldamıyor. Hakan Bey bir süre Sarp’a bakıyor, sonra kendi masasına geçip oturuyor.', 'k9_gece_gir'],
      [N, 'Eda’dan bir mesaj: “sarp reddetti!! hakan kendi kullanıcısıyla giriyor. hakan.akin. saat 23.06.”', 'k9_gece_disarida'],
      [N, 'Altmış sözleşme on beş dakikada sisteme giriyor. Her birinin altında aynı kullanıcı adı: hakan.akin.']],
      ipucu: 'Sarp bu gece bir şey kaybetti. Ne kazandığını ona sen söyleyebilirsin.',
      choices: [
        { t: 'Sarp’a başınla selam ver.', to: 'i3', set: 'sarp_red', guven: { sarp: +1 }, adim: 'm9_gece.sarp' },
        { t: 'Hiçbir şey yapma, olanı aklına kaydet.', to: 'i3', set: 'sarp_red' }] },

    i2girdi: { set: 'ofis', mood: 'gece', on: ['hakan?k9_gece_gir', 'sarp?k9_gece_gir'], soru: 'Ne yapıyorsun?', lines: [
      [N, 'Sarp bir an duraksıyor, Hakan Bey omzuna dokunuyor ve Sarp yazmaya başlıyor. Altmış sözleşme, Sarp’ın kullanıcı adıyla.', 'k9_gece_gir'],
      [N, 'Eda’dan bir mesaj: “sarp giriyor. kendi adıyla. ağlayacağım.”', 'k9_gece_disarida'],
      [N, 'Ama finansın onay ekranında her sözleşmenin altında bir satır daha beliriyor. Sistem kendisi yazıyor: “Talimat veren: hakan.akin.” Eda bunu biliyordu.'],
      [N, 'Sarp son sözleşmeyi girince başını masaya koyuyor. Kimse ona bakmıyor.']],
      ipucu: 'Sarp yaptı. Ama sistem kimin istediğini yazdı.',
      choices: [
        { t: 'Sarp’a yaz: “Talimat satırını gördüm. Suç senin değil.”', to: 'i3', set: 'sarp_girdi', guven: { sarp: +1 } },
        { t: 'Bir şey yazma.', to: 'i3', set: 'sarp_girdi' }] },

    i3: { route: [['eda_kasim', 'i3e'], ['', 'i4']] },

    i3e: { set: 'sokak', mood: 'gece', delil: 'kasim', lines: [
      [N, 'Eda’dan art arda on iki fotoğraf geliyor. Onay ekranları, saatleri ve talimat satırları. Fotoğrafların birinde Eda’nın dizi görünüyor.'],
      [N, 'Son mesaj: “bitti. çıkıyorum. bir daha bunu yapmam.”']],
      next: 'i4' },

    i4: { set: 'kafe', mood: 'gece', on: ['yusuf', 'hakan'], soru: 'Hakan Bey’e ne diyorsun?', lines: [
      [N, 'Saat on ikiye yirmi kala kepengin altından bir el uzanıyor. Hakan Bey eğilip içeri giriyor; ceketi omzunda, kravatı gevşek.'],
      ['hakan', 'Hesabı yukarı yollamayın, ben öderim. Kendi kartımla. Şirket kartı bu gece çok yoruldu.'],
      [N, 'Kapının önünde Müdür başını kaldırıyor. Hakan Bey eğilip köpeğin başını okşuyor; Müdür hırlamıyor ama kuyruğunu da sallamıyor.'],
      [N, 'Yusuf’a kartını uzatıyor. Sonra sana dönüp uzun uzun bakıyor.'],
      ['hakan', 'Biliyor musun, bu çeyrek bitti. Yarından sonra her şey normale döner. Sen de dönersin. Herkes döner.'],
      [N, 'Yusuf’un kasası fişi basıyor. Kâğıdın üstünde Hakan Bey’in adı ve saat: 23.40.']],
      ipucu: 'Hakan Bey bu gece kendini kazanmış sanıyor. Ona bunu düşündürmek de bir hamledir.',
      choices: [
        { t: '“Görüşürüz çarşamba Hakan Bey.” Başka bir şey deme.', to: 'i4b', set: 'hakan_gece_sus' },
        { t: '“Siz dönersiniz Hakan Bey. Ben dönmeyeceğim.”', to: 'i4b', set: 'hakan_gece_soz' },
        { t: '“Ocakta Fırat’taki ilk kapanışınız da böyle mi olacak?”', to: 'i4b', set: ['hakan_gece_soz', 'hakan_firat_vur'], if: 'dosya_foto' }] },

    i4b: { set: 'kafe', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Hakan Bey gülümsüyor, fişi almadan çıkıyor. Yusuf fişi katlayıp sana uzatıyor: “Hakan Akın, 23.40.”', 'hakan_gece_sus'],
      [N, 'Hakan Bey’in yüzünden renk çekiliyor. “Kim söyledi?” diyor, sesi spiker sesi değil. Cevap beklemeden kepengin altından çıkıyor.', 'hakan_firat_vur'],
      [N, 'Hakan Bey bir an kapıda duruyor. “Göreceğiz,” diyor. Fişi almayı unutuyor. Yusuf fişi sana uzatıyor: “Hakan Akın, 23.40.”', 'hakan_gece_soz'],
      [N, 'Kapanıştan yarım saat sonra Hakan Bey LinkedIn’de bir fotoğraf paylaşıyor: “Gece yarısı bile birlikteyiz! Rekor kapanış.” Saati kendi yazmış.'],
      [N, 'Fotoğrafın köşesinde siyah bir önlüğün yarısı görünüyor. Senin önlüğün.', 'k9_gece_gir'],
      [N, 'Yusuf kepengi indiriyor. Müdür kalkıp seninle metrobüs durağına kadar yürüyor, sonra köşede vazgeçiyor.']],
      next: 'i4s' },

    i4s: { set: 'sokak', mood: 'gece', on: ['sarp'], soru: 'Sarp’a ne diyorsun?', lines: [
      [N, 'Büyükdere’de, durağın önünde biri arkandan koşuyor. Sarp. Ceketini koluna atmış, kravatı yine cebinde.'],
      ['sarp', 'Hakan Bey çıkarken bana “Yarın konuşuruz,” dedi. Yarın konuşuruz ne demek biliyorsun.', 'sarp_red'],
      ['sarp', 'Girdim. Altmışını da girdim. Eda ağladı, ben ağlamadım. Bilmiyorum bu iyi mi kötü mü.', 'sarp_girdi'],
      [N, '“Annem seninle konuşmuş,” diyor. “Doğruyu söylemişsin. Bu akşam evden çıkarken bana ‘Kendi adınla yalan yazma’ dedi.”', 'sarp_anne_dogru'],
      [N, 'Sarp’ın elleri titriyor. Sigara arar gibi cebini yokluyor; oysa hayatında hiç sigara içmedi.'],
      ['sarp', 'Çarşamba sen o masaya oturacaksın. Ben ne yapayım? Ofiste oturup bekleyeyim mi?']],
      ipucu: 'Sarp’ı çarşambaya çağırırsan Hakan Bey onu da orada görür.',
      choices: [
        { t: '“Gel. Koridorda dur, yeter. Yalnız olmadığımı görsünler.”', to: 'i4h', set: 'sarp_gelsin', guven: { sarp: +1 } },
        { t: '“Ofiste ol Sarp. Bunu senin yerine ben taşıyacağım.”', to: 'i4h', set: 'sarp_kalsin' }] },

    g9kanit: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Hülya Hanım “Sağ olun,” diyor ve kapatıyor. Hat kesilmeden önce çaydanlığın ötüşü bir an daha duyuluyor.', 'hulya_kisa'],
      [N, 'Hülya Hanım bir süre susuyor, sonra ağlamaya başlıyor; ama sesi gülüyor gibi. “Biliyordum,” diyor. “Benim oğlum.”', 'hulya_iyi'],
      [N, 'Hülya Hanım derin bir nefes alıyor. “Kızmam,” diyor. “Ben de bir müdürün dediğini yaptım bir kere. Sonra kendime kızdım. Ona kızmam.”', 'hulya_zor'],
      [N, 'Gece yarısını yirmi geçe eve giriyorsun. Deniz uyumamış, mutfak masasında seni bekliyor.'],
      ['deniz', 'Ne oldu? Bana bir şey göster. Bu geceden elinde ne var?']],
      ipucu: 'Bu gecenin delili Hakan Bey’in kendi eliyle yazdığı saat.',
      oyun: { tur: 'kanit', kim: 'deniz', soru: 'Deniz’e gecenin delilini göster.', esyalar: [
        { id: 'fis', ad: 'Latte fişi', t: '“Hakan Akın, 23.40.” Kendi kartıyla ödemiş.', sonuc: 'dogru', tepki: 'Deniz fişi ışığa tutuyor. “Gece yarısına yirmi kala oradaymış. Kendi kartıyla. Kendi adıyla.”' },
        { id: 'paylasim', ad: 'Hakan Bey’in paylaşımı', t: '“Gece yarısı bile birlikteyiz!”', sonuc: 'dogru', tepki: '“Gece yarısı ofisteydi ve bunu kendisi herkese duyurdu,” diyor Deniz. “Bunu silemez.”' },
        { id: 'kasim', delil: 'kasim', sonuc: 'dogru', tepki: 'Deniz fotoğrafları tek tek büyütüyor. “Talimat veren: hakan.akin. Eda’ya bir pasta borçluyuz.”' },
        { id: 'pizza', ad: 'Pizza kutusunun fotoğrafı', t: 'Mantarlı.', sonuc: 'komik', tepki: 'Deniz gülmemek için dudağını ısırıyor. “Mantarlı mı? Hakan Bey’in en kötü gecesi.”' }] },
      choices: [
        { t: 'Deniz ikna oldu.', to: 'i4n', sonuc: 'dogru', set: 'g9_kanit', adim: 'm9_gece.deniz' },
        { t: 'Deniz’in kafası karıştı.', to: 'i4n', set: 'g9_kanit_yok' }] },

    i4n: { set: 'ev', mood: 'gece', soru: 'Nermin Hanım’a ne gönderiyorsun?', lines: [
      [N, 'Saat yarımda Nermin Hanım arıyor. Uyumadığını söylüyor; “Kapanış gecesi uyuyan avukat, ertesi gün uyanmaz,” diyor.'],
      [N, '“Elinizde ne varsa şimdi bana gönderin. Sabaha kadar beklerseniz, siz de kendinize bir şey söylemeye başlarsınız.”'],
      [N, 'Fişin fotoğrafını, Hakan Bey’in paylaşımını ve gecenin notlarını hazırlıyorsun. Bir de içeride gördüklerini.', 'k9_gece_gir'],
      [N, 'Ramazan Abi’nin defterinin fotoğrafı da var: “Av. K. Sayın, 23.15.” Netra’nın avukatı kapanış gecesi yukarıdaymış.', 'ramazan_foto'],
      [N, 'Burcu Hanım’ın asansördeki dosyası aklına geliyor: “Fesih Listeleri, Eylül.” Bunu fotoğraflamadın; ama gördün.', 'burcu_gece_sor'],
      [N, 'İhtarnameye eklenen o beyan aklına geliyor; kendi imzanla. Bu gece çekilen her fotoğraf, o cümleyi biraz daha yalanlıyor.', 'beyan_imza'],
      [N, 'Ramazan Abi’nin kapıda parmaklarıyla gösterdiği saat aklında: on bir on beş. Fotoğraf yok, ama saat sende.', 'ramazan_unut'],
      [N, 'Eda’nın fotoğrafları da telefonunda. Eda’nın adı fotoğrafların üstünde yazmıyor, ama dizinin göründüğü bir kare var.', 'delil_kasim']],
      ipucu: 'Nermin Hanım her şeyi ister. Ama bir dostunun dizinin göründüğü bir fotoğraf, bir avukatın dosyasında da durur.',
      choices: [
        { t: 'Her şeyi gönder.', to: 'i5', set: 'nermin_gece_hepsi' },
        { t: 'Eda’nın fotoğraflarını gönderme. Gerisini gönder.', to: 'i5', set: 'nermin_gece_eda_yok', guven: { eda: +1 }, if: 'delil_kasim' },
        { t: 'Hiçbir şey gönderme. “Sabah konuşalım Nermin Hanım.”', to: 'i5', set: 'nermin_gece_yok' }] },

    i5: { set: 'ev', mood: 'gece', on: ['deniz'], soru: 'Taslağı ne yapıyorsun?', lines: [
      [N, 'Nermin Hanım dosyaları alınca tek kelime yazıyor: “Tamam.” Sonra bir kelime daha: “Uyuyun.”', 'nermin_gece_hepsi'],
      [N, 'Nermin Hanım “Akıllıca,” yazıyor. “Arkadaşınızı korumak da bir delildir.”', 'nermin_gece_eda_yok'],
      [N, 'Nermin Hanım telefonu kapatmadan önce bir an duraksıyor. “Sabah,” diyor. “Ama erken.”', 'nermin_gece_yok'],
      [N, 'Saat bir on dört. Deniz yatağa geçti; sen hâlâ mutfaktasın. Telefonunda bir LinkedIn taslağı açık.'],
      [N, '“Netra’da kasım kapanışında altmış sözleşme girildi. Aralıkta iptal edilecekler. Peçeteyi kim koydu, biliyorum.”'],
      [N, 'Yayınla tuşuna basarsan sabaha kadar binlerce kişi okur. Netra’nın Hollanda’daki ana şirketinin de bir etik hattı var; adınla ve İngilizce yazarsan, oraya gider.'],
      [N, 'Ya da hiçbir şey yapmazsın. Yarından sonra o masaya oturacaksın.'],
      [N, 'Bütçe pencerenin önünde duruyor. Altı yıldır ilk kez bir şey olmuş: tepesinde küçük, pembe bir tomurcuk var.']],
      ipucu: 'Herkes duyarsa sen de dava edilebilirsin. Hollanda duyarsa, bunu Hakan Bey’den başkası çözer.',
      choices: [
        { t: 'Yayınla.', to: 'i6', set: ['k9_ifsa_yayinla', 'acik_savas'], guven: { deniz: -1 },
          buyuk: 'Her şeyi herkesin önünde anlattın. Geri dönüşü yok.' },
        { t: 'Taslağı sil. Hollanda’daki etik hattına kendi adınla yaz.', to: 'i6', set: 'k9_etik_bildir',
          buyuk: 'Netra’nın Hollanda’daki etik hattına kendi adınla yazdın.' },
        { t: 'Taslağı sil. Hiçbir şey yazma.', to: 'i6', set: 'k9_ifsa_sil', guven: { deniz: +1 },
          buyuk: 'Taslağı sildin. Bu hikâye o masada anlatılacak.' }] },

    i6: { set: 'ev', mood: 'safak', on: ['deniz'], lines: [
      [N, 'Paylaşım beş dakikada yüz kişiye ulaşıyor. Nermin Hanım saat ikide arıyor; hâlâ uyumamış. “Hemen kaldırın,” diyor. Kaldırıyorsun.', 'k9_ifsa_yayinla'],
      [N, 'Ama ekran görüntüleri çoktan alınmış. Eda’dan bir mesaj: “netrada herkes ss almış. hakan da.”', 'k9_ifsa_yayinla'],
      [N, 'Deniz yataktan kalkıp mutfağa geliyor ve İngilizce mailini okuyor. Bir kelimeyi düzeltiyor: “premium” değil, “bonus” olacak.', 'k9_etik_bildir'],
      [N, 'Mail saat ikiyi dört geçe gidiyor. Otomatik bir cevap geliyor: “Bildiriminiz alınmıştır. Gizli tutulacaktır.”', 'k9_etik_bildir'],
      [N, 'Taslağı siliyorsun. Telefonu ters çevirip Deniz’in yanına uzanıyorsun. Deniz uykusunun içinden elini arıyor.', 'k9_ifsa_sil'],
      [N, 'Pencerenin önünde Bütçe’nin tomurcuğu sokak lambasının ışığında pembe görünüyor.']],
      next: 'i6a' },

    i6a: { set: 'kafe', on: ['yusuf'], soru: 'Rıza Bey’e ne diyorsun?', lines: [
      [N, 'Salı öğlen kafenin önüne Edremit plakalı eski bir araba yanaşıyor. İnen adamı ilk kez yüz yüze görüyorsun, ama o boğuk sesi telefondan tanıyorsun: Rıza Bey, kocaman beyaz bıyıklı, altmışlarının sonunda.'],
      [N, 'Rıza Bey içeri girip önce duvardaki saate bakıyor, sonra kendi kol saatine. “Hâlâ yedi dakika geri,” diyor ve gülüyor. “İyi.”'],
      [N, '“Kaporayı yollayan sensin demek,” diyor sana. “Bakayım bir yüzüne. Ben dükkânımı yüzüne bakmadığım adama vermem.”', 'k8_kapora_ver'],
      [N, '“Kaporayı ikiniz yollamışsınız,” diyor. “Nişanlın da var mı? Getir onu da, bakayım.”', 'k8_kapora_deniz'],
      [N, 'Elinde bir dosya var. “Zincircinin sözleşmesi,” diyor. “Cuma imzalayacağım. Kimse bir şey demezse.”', 'k8_kapora_yok'],
      [N, 'Yusuf tezgâhın arkasında, bezini sıkıyor. Dayısının karşısında hep böyle durur.'],
      [N, '“Yarın mahkemeye gidiyormuşsun,” diyor Rıza Bey. “Ne olacak, kazanacak mısın?”']],
      ipucu: 'Rıza Bey para değil, adam arıyor. Ona ne gösterdiğin, dükkânın kime kalacağını değiştirir.',
      choices: [
        { t: '“Bilmiyorum Rıza Bey. Ama ne olursa olsun bu kapıyı sabah yedi buçukta biz açarız.”', to: 'i6b', set: 'riza_soz', guven: { yusuf: +1 }, if: '!k8_kapora_yok' },
        { t: '“Bir hafta bekleyin Rıza Bey. Size bir şey getireceğim.”', to: 'i6b', set: 'riza_bekle', if: 'k8_kapora_yok' },
        { t: '“Kazanırsam da kaybedersem de bu Yusuf’un dükkânı. Ona bakın.”', to: 'i6b', set: 'riza_yusuf', guven: { yusuf: +1 } }] },

    i6b: { set: 'ev', mood: 'gece', on: ['deniz'], soru: 'Annene ne diyorsun?', lines: [
      [N, 'Rıza Bey bıyığını sıvazlayıp Yusuf’a dönüyor. “Bu çocuk yalan söylemiyor,” diyor. “Senin gibi.”', 'riza_soz'],
      [N, 'Rıza Bey dosyayı çantasına geri koyuyor. “Bir hafta,” diyor. “Yedi gün. Yedi dakika geri değil.”', 'riza_bekle'],
      [N, 'Rıza Bey uzun uzun Yusuf’a bakıyor. Yusuf ilk kez dayısının gözünün içine bakıyor.', 'riza_yusuf'],
      [N, 'Akşam Deniz yarın giyeceğin gömleği ütülüyor. Annenin ördüğü lacivert kazak sandalyenin arkasında.'],
      [N, 'Saat sekizde telefon çalıyor. Annen. Arkadan babanın sesi geliyor: “Ver bana şunu.”'],
      [N, 'Baban telefonu annenin elinden alıyor; bir hafta içinde ikinci kez seninle konuşuyor. “Yarın mı?” diyor. Başka bir şey demiyor, cevabını bekliyor.']],
      ipucu: 'Baban az konuşur. Ona ne söylediğin, yarın aklında kalan son ses olabilir.',
      choices: [
        { t: '“Yarın baba. Sen o kâğıdı yazmamıştın ya; ben de belki imzalamam.”', to: 'i6z', set: 'baba_soz', guven: { anne: +1 } },
        { t: '“Yarın baba. Ne olacağını bilmiyorum.”', to: 'i6z', set: 'baba_bilmem' }] },

    i6z: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Baban bir süre susuyor. Sonra “Hadi,” diyor ve telefonu annene veriyor.'],
      [N, 'Gece Kerem Sayın’dan bir mail geliyor: “Hakan Akın yarınki toplantıya bizzat katılacaktır. Yeni bir önerimiz olacak.”'],
      [N, '“Paylaşımınızın ekran görüntüleri dosyaya eklenmiştir,” diye bitiyor mail.', 'k9_ifsa_yayinla'],
      [N, 'Sarp’tan gece üçte tek satır geliyor: “Annem sarıldı.”', 'hulya_iyi'],
      [N, 'Sarp’tan gece üçte tek satır geliyor: “Annem kızmadı. Bu daha zor.”', 'hulya_zor'],
      [N, 'Telefonunun şarjı yüzde dörde inmiş. Fişe takmıyorsun.'],
      [N, 'Deniz ışığı kapatırken soruyor: “Uyuyabilecek misin?” Cevap vermiyorsun. Pencerenin önünde tomurcuk açılmak üzere.']],
      son: true, gelecek: 'Yarın sabah on. Çağlayan, dört numaralı oda. Hakan Bey de orada olacak.' },

    // ---- genişletme (2026-12): asansörde Burcu Hanım, Ramazan Abi'nin defteri, Hülya Hanım'ın telefonu
    i0c: { route: [['k9_gece_gir', 'i0g'], ['', 'i0w']] },

    i0g: { set: 'ofis', mood: 'gece', soru: 'Burcu Hanım’a ne diyorsun?', lines: [
      [N, 'Asansörün kapısı on beşinci katta açılıyor. Burcu Hanım biniyor, elinde bir dosya. Topuzu dağınık, gözlüğü alnında.'],
      [N, 'Seni önlükle, elinde on iki latteyle görünce dosyayı göğsüne bastırıyor. Kapı kapanıyor.'],
      [N, '“Ben bu gece burada değilim,” diyor, düğmelere bakarak. “İK kapanışa katılmaz. Bir kâğıt unutmuştum, o kadar.”'],
      [N, 'Ekranda kat numaraları değişiyor: on altı, on yedi, on sekiz.']],
      ipucu: 'Burcu Hanım bu gece kendini görünmez sanıyor. Onu görmüş olmak da bir şeydir.',
      choices: [
        { t: '“Ben de burada değilim Burcu Hanım.”', to: 'i0g2', set: 'burcu_gece_sus' },
        { t: '“Siz de mi görmeye geldiniz?”', to: 'i0g2', set: 'burcu_gece_sor' }] },

    i0g2: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Burcu Hanım ilk kez sana bakıp gülümsüyor. Yirmi birinci katta iniyor; kapı kapanırken “İyi geceler,” diyor, noktalı virgülsüz.', 'burcu_gece_sus'],
      [N, 'Burcu Hanım cevap vermiyor. Yirmi birinci katta iniyor. Kapı kapanmadan dosyanın sırtını görüyorsun: “Fesih Listeleri, Eylül.”', 'burcu_gece_sor'],
      [N, 'Asansör yirmi üçüncü katta duruyor. İçeriden pizza kokusu ve Hakan Bey’in kahkahası geliyor.']],
      next: 'g9sohbet' },

    i0w: { set: 'kafe', mood: 'gece', on: ['yusuf'], soru: 'Ramazan Abi’ye ne diyorsun?', lines: [
      [N, 'Yusuf tepsiyle karşıya geçtikten on dakika sonra Ramazan Abi kafenin camını tıklatıyor. Termosu boş, gözü kepenkte.'],
      [N, '“Yukarıda kalabalık,” diyor. “Hakan Bey, Sarp Bey, finanstan iki kız. Bir de avukat geldi, genç olan. Kerem Bey. On biri on beş geçe.”'],
      [N, '“Avukat kapanışa gelir mi?” diye soruyor kendi kendine. “Yirmi yıldır görmedim.”'],
      [N, 'Ramazan Abi defterini koltuğunun altına sıkıştırmış. Kapağında çay lekesi var.']],
      ipucu: 'Bir saat ve bir isim. Ramazan Abi bunu kime söyleyeceğini sana bırakıyor.',
      choices: [
        { t: '“Abi, o satırın fotoğrafını çekebilir miyim?”', to: 'i0w2', set: 'ramazan_foto' },
        { t: '“Sağ ol abi. Sen bunu bilmiyorsun, ben de duymadım.”', to: 'i0w2', set: 'ramazan_unut' }] },

    i0w2: { set: 'kafe', mood: 'gece', on: ['yusuf'], lines: [
      [N, 'Ramazan Abi defteri açıp tezgâhın üstüne koyuyor ve arkasını dönüyor. Satır net: “Av. K. Sayın, Netra, 23.15, kat 23.”', 'ramazan_foto'],
      [N, 'Ramazan Abi başını sallıyor, termosunu alıp gidiyor. Ama kapıda dönüp parmaklarıyla saati gösteriyor: on bir, on beş.', 'ramazan_unut'],
      [N, 'Yusuf nefes nefese geri geliyor. “Hocam yukarısı pizza kokuyor,” diyor. “Bir de korku.”']],
      next: 'g9sohbet' },

    i4h: { set: 'sokak', mood: 'gece', soru: 'Hülya Hanım’a ne diyorsun?', lines: [
      [N, 'Sarp metrobüse biniyor. Kapı kapanır kapanmaz telefonun çalıyor; kayıtlı olmayan bir numara.'],
      [N, '“Ben Hülya,” diyor bir ses. “Sarp’ın annesi. Numaranızı Yusuf Bey’den aldım. Sarp telefonunu açmıyor.”'],
      [N, '“Bir şey oldu mu? Size ne soracağımı bile bilmiyorum.” Arkada bir çaydanlık ötüyor.']],
      ipucu: 'Bu gece Sarp’ın ne yaptığını annesine ilk sen anlatacaksın. Ya da anlatmayacaksın.',
      choices: [
        { t: '“Sarp bu gece doğru olanı yaptı. Gelince sarılın.”', to: 'g9kanit', set: 'hulya_iyi', if: 'sarp_red' },
        { t: '“Sarp bu gece zor bir şey yaptı. Ona kızmayın.”', to: 'g9kanit', set: 'hulya_zor', if: 'sarp_girdi' },
        { t: '“Metrobüste, eve geliyor. Gerisini o anlatsın.”', to: 'g9kanit', set: 'hulya_kisa' }] }
  }
};
