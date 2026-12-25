import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 10 (final): "Son Durak"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js). Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// Mekânlar: ev, sokak (Söğütlüçeşme, metrobüs), ofis, resmi_daire (Kargoyol’un toplantı odası, adliye koridoru gibi), kafe, vapur_guverte, apartman, ev.
// KARAKTERLER: kuzey, tayfun, serkan, rustem, duru, sabahat, fusun.
// Okunan önceki bayraklar: k7_serkan_kabul, k9_masa_anlasma, k7_tayfun_*, k5_hat_kur, ve ep_ düğümlerinde bütün büyük kararlar.
// Büyük kararlar: k10_kara_sakla / k10_kara_ver (j_kara; zorunlu yol), k10_son_* (j5; yalnızca açılmış sonlar arasından).

export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  gorevler: [
    { id: 'c10_son', ad: 'Son durak', alt: 'Bir hafta önce bir metrobüste bir çanta karıştı. Bugün her şey yerine oturuyor.',
      adimlar: [{ id: 'ifade', ad: 'Savcıya ifadeni ver' }, { id: 'gun', ad: 'Gerçek altın gününe yetiş' }], gerek: 2,
      odul: { guven: { sabahat: +1 }, not: 'Sabahat Teyze sana daha çok güveniyor.' } }],
  onceki: [
    ['Savcı Bey’in anahtarını aldın. Kasadaki altınlar sahteydi.', 'k9_masa_anlasma'],
    ['Savcı Bey’i masada oyaladın. Annesini anlattı.', 'k9_masa_oyala'],
    ['Savcı Bey’e “kayıt altındayız” dedin.', 'k9_masa_kayit'],
    ['Bodrumun arka kapısında Tayfun durdu: “Bu sefer kapıyım.”'],
    ['Kırk iki teyzenin altınları bir çantadan çıktı. İçlerinde Saadet Hanım’ın bileziği de vardı.']],
  nodes: {
    g10soguk: { set: 'sokak', mood: 'safak', soguk: true, lines: [
      [N, 'Bir metrobüs Söğütlüçeşme’den kalkıyor. Kapının yanında biri kucağında bir kauçuk ağacı taşıyor; yaprakları üç kişinin yüzüne değiyor.'],
      [N, 'Köprünün ortasında metrobüs fren yapmıyor. Bu sabah kimsenin pazar arabası devrilmiyor, kimsenin çantası karışmıyor.'],
      [N, 'Geçen salı aynı köprüde bir çanta karışmıştı. Bugün bütün çantalar sahibinin elinde.']],
      next: 'j0' },

    j0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 10 · Son Durak', lines: [
      [N, 'Pazartesi sabahı yedi. Kırk beş metrekarelik evinin mutfak masası bir hafta sonra ilk kez boş: kese yok, tuşlu telefon yok.'],
      [N, 'Yarı ölü bitkinin yanında Sabahat Teyze’nin mor atkısı katlı duruyor. Kuzey dün akşam bitkiye su vermiş; bir yaprağı dikleşmiş.'],
      [N, 'Masada Serkan Bey’in sözleşmesi duruyor. Bugün saat onda imza.', 'k7_serkan_kabul'],
      [N, 'Cebinde Cüneyt Bey’in gümüş anahtarı var. Rüstem’e vermedin.', 'k9_masa_anlasma'],
      [N, 'Telefonunda üç mesaj var: Rüstem’den “On birde Kargoyol”, Duru’dan “Bugün istifa ediyorum, belki”, Sabahat Teyze’den “Akşam yedide altın günü. Gerçeği.”']],
      next: 'j1' },

    j1: { set: 'sokak', mood: 'safak', on: ['kuzey', 'tayfun'], lines: [
      [N, 'Söğütlüçeşme metrobüs durağı. Sabahın ilk kalabalığı, turnikeler. Kuzey bir sütuna yaslanmış, elinde iki simit; kolu askıdan çıkmış.'],
      ['kuzey', 'Mecidiyeköy’e kadar ayakta gideceğiz, biliyorsun. Geçen salı da öyleydi. Bu sefer çantanı ben tutarım.'],
      [N, 'Metrobüse biniyorsunuz. Köprünün başında bir durakta Tayfun biniyor; sırtında okul çantası, elinde öğrenci kartı. Seni görünce gülümsüyor.', 'k7_tayfun_kart'],
      [N, 'Köprünün başında bir durakta Tayfun biniyor; takım giymiş, elinde bir dosya. “Adliyeye gidiyorum” diyor. “Tanık olarak. Rüstem Bey bekliyor.”', 'k7_tayfun_rustem'],
      [N, 'Köprünün başında bir durakta Tayfun biniyor; yanında annesi. Annesi sana elini uzatıyor: “Oğlumu bulan sen misin?”', 'k7_tayfun_anne'],
      [N, 'Metrobüs köprünün ortasında. Camdan güneş vuruyor, mor değil, yeşil değil, yalnızca güneş.']],
      ipucu: 'Son metrobüste kimin yanında durduğun, bu haftanın kimde kalacağını belirler.',
      choices: [
        { t: 'Kuzey’in yanında ayakta dur. Simitin yarısını al.', to: 'j1b', set: 'son_metro_kuzey', guven: { kuzey: +1 } },
        { t: 'Tayfun’un yanına geç. “Nasılsın?” diye sor.', to: 'j1b', set: 'son_metro_tayfun', guven: { tayfun: +1, sabahat: +1 } },
        { t: 'Duru’yu ara. “Yolda mısın?”', to: 'j1b', set: 'son_metro_duru', guven: { duru: +1 } }] },

    j1b: { set: 'sokak', mood: 'safak', on: ['kuzey'], lines: [
      [N, 'Kuzey simidin yarısını uzatıyor. Metrobüs sarsılınca omzunu seninkine dayıyor; bu sefer yaprak yok, gölge yok.', 'son_metro_kuzey'],
      [N, 'Tayfun “İyiyim” diyor, sonra düzeltiyor: “Daha iyiyim. Borç hâlâ var ama annem biliyor. Bilince küçüldü.”', 'son_metro_tayfun'],
      [N, 'Duru açıyor; arkada bir otobüs anonsu. “Yoldayım” diyor. “İstifa mektubunu yazdım. Teyze sesiyle okudum, çok iyi oldu.”', 'son_metro_duru'],
      [N, 'Mecidiyeköy’de iniyorsunuz. Plazanın döner kapısında Kargoyol’un logosu sabah güneşinde parlıyor.']],
      route: [['k7_serkan_kabul', 'j2'], ['', 'j3']] },

    j2: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'On ikinci kat, dokuz. Serkan Bey’in cam bölmesi; panjurlar inik, kapı aralık. Masada sözleşme ve bir kalem.'],
      ['serkan', 'Saat on birde savcı burada. Ben ifade vereceğim. Kızım için. Ama senin adını vermeyeceğim. Sen de benimkini vermezsin.'],
      ['serkan', 'İmzala. Bölge takım lideri. Bunu hak ettin, ortalaman bile düştü.'],
      [N, 'Kalem mavi. Serkan Bey zarfın içindekini hiç sormuyor; sormaması bir anlaşma.']],
      route: [['k9_masa_anlasma', 'j_kara'], ['', 'j3']] },

    j_kara: { set: 'ofis', mood: 'gece', on: ['serkan'], lines: [
      [N, 'Cebinde bir gümüş anahtar, çantanda bir zarf, masada bir sözleşme. Bir haftada iki anlaşma yaptın.'],
      [N, 'Cüneyt Bey’in avukatı mahkemede o anahtarı soracak. Rüstem’e vermediğin anahtar, kırk iki teyzenin dosyasında eksik bir halka.'],
      [N, 'Serkan Bey kalemi zarfın üstüne itiyor. Mavi.']],
      ipucu: 'İki anlaşmanın bedelini ya sen ödersin ya kırk iki kişi.',
      choices: [
        { t: 'Kalemi al. İmzala. Anahtarı cebinde tut. Kimseye bir şey söyleme.', to: 'ep_dokuzuncu', set: 'k10_kara_sakla',
          buyuk: 'Sözleşmeyi imzaladın, anahtarı kimseye vermedin.' },
        { t: 'İmzala. Ama on birde anahtarı Rüstem’e ver. Geç ama tam.', to: 'ep_terfi', set: 'k10_kara_ver',
          buyuk: 'Sözleşmeyi imzaladın ama anahtarı Rüstem’e verdin.' }] },

    j3: { set: 'resmi_daire', on: ['rustem', 'duru'], lines: [
      [N, 'On bir. Kargoyol’un toplantı odası bir anlığına bir adliye koridoruna dönmüş. Rüstem, yanında bir savcı, karşılarında iki denetçi.'],
      [N, 'Serkan Bey ifadesini veriyor; eli titriyor ama sesi düz. On beş Kasım, sabah sekiz on iki, kırk iki kayıt, otuz bin lira, bir kredi, dört yaşında bir kız.'],
      ['rustem', 'Şimdi sen. Baştan. Metrobüsten.'],
      [N, 'Anlatıyorsun: mandalinalar, kese, tuşlu telefon, bekleme müziği, saat kulesi, dokuzuncu kat, bodrum. Savcı kalemini bırakıp dinliyor.'],
      ['rustem', 'Bir şey daha var. Emniyet metrobüslere yeni bir anons koyacak. “Telefonda kimseye altın vermeyin.” Bir ses lazım. İnsanların inandığı bir ses.'],
      [N, 'Duru kapının yanında, istifa mektubu elinde. Rüstem’in cümlesini duyunca sana bakıyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Benim sesim mi?', y: 1, cevap: 'Belki. Düşün.' }, { t: '(Duru’ya bak)', y: 0 }, { t: 'Duru’nun sesi daha iyi.', y: 0, cevap: 'Duru’nun yedi sesi var. Bana bir tane lazım.' }] }],
      next: 'j3i' },

    j3i: { set: 'resmi_daire', on: ['rustem', 'serkan'], lines: [
      [N, 'Savcı son bir soru soruyor: “On dört Kasım’daki çağrıyı yapan sizsiniz. O çağrının notunu da siz yazdınız. ‘Sesi yorgun.’ Bunu neden yazdınız?”'],
      [N, 'Serkan Bey masanın öbür ucunda başını kaldırıyor. O not bir listeye girdi; o liste dokuzuncu kata indi.'],
      ['serkan', 'O notları hepimiz yazarız. Sistem ister. Kimse o notu kötü bir şey için yazmaz.']],
      ipucu: 'Savcıya ne kadarını anlattığın, kendi payını nasıl gördüğünü gösterir.',
      choices: [
        { t: '“Yazdım. Bir daha yazmayacağım. O not bir teyzeyi bir listeye koydu.”', to: 'j3b', set: 'ifade_tam', adim: 'c10_son.ifade', guven: { rustem: +1, sabahat: +1 } },
        { t: '“Sistem istiyor. Herkes yazıyor.”', to: 'j3b', set: 'ifade_kisa', adim: 'c10_son.ifade' }] },

    j3b: { set: 'kafe', on: ['rustem'], lines: [
      [N, 'Öğlen bir, Vatan’daki çiğ köfteci. Duvarda Rüstem’in gençlik fotoğrafının altında yeni bir fotoğraf: on iki teyze ve bir beyaz tahta.', 'k5_hat_kur'],
      [N, 'Öğlen bir, Vatan’daki çiğ köfteci. Duvarda Rüstem’in gençlik fotoğrafının altında yeni bir fotoğraf: Altın Saray’ın bodrumunda kırk iki kese.', '!k5_hat_kur'],
      ['rustem', 'Kırk bir dosya kapandı. Biri açık kaldı: Füsun Hanım’ınki. Sahte kargocu iki yıl önceki kırk bini de söyledi. Haftaya pazartesi kızı gelip alacak.'],
      ['rustem', 'Bir daha bir şey olursa beni ara. Kahramanlık yapma. Ama yaparsan da ara.'],
      [N, 'Rüstem dürümünün yarısını sana uzatıyor. Acılı; gözlerin yaşarıyor. Rüstem gülüyor; bıyığının altından, sesli sesli.']],
      next: 'j4' },

    j4: { set: 'vapur_guverte', on: ['kuzey', 'duru'], lines: [
      [N, 'Akşam beş, Beşiktaş–Kadıköy vapuru. Güneş suyun üstünde bir yol çiziyor; vapur o yolu takip ediyor. Kuzey bir yanında, Duru öbür yanında.'],
      ['duru', 'İstifa ettim. Serkan Bey’in yerine yeni biri gelmiş, tableti yok. Yine de ettim. Bir oyun yazacağım. Adı “Bekleme Müziği.”'],
      ['kuzey', 'Işığını ben yaparım. Gölgesiz. Sette öğrendiğim her şeyi bir tiyatroya taşırım.'],
      [N, 'Martılar simit bekliyor. Kuzey simidi koparıp havaya atıyor, Duru alkışlıyor. Vapur Kadıköy’e yaklaşıyor; saat kulesi beş dakika geride.']],
      ipucu: 'İki arkadaşın da bir hayali var. Hangisine önce ortak olacağını söylediğin, ikisinin de aklında kalır.',
      choices: [
        { t: '“Ben de oynarım, Duru. Bir teyzeyi. Sesini senden öğrenirim.”', to: 'g10sohbet', set: 'vapur_duru', guven: { duru: +1 } },
        { t: '“Kuzey, ışığın altında oturacak biri lazımsa ben varım.”', to: 'g10sohbet', set: 'vapur_kuzey', guven: { kuzey: +1 } },
        { t: 'Bir şey söyleme. İkisinin arasında dur, saat kulesine bak.', to: 'g10sohbet', set: 'vapur_ikisi', guven: { kuzey: +1, duru: +1 } }] },

    g10sohbet: { set: 'vapur_guverte', lines: [
      [N, 'Telefonun titriyor. Altın Günü Hattı’ndan bir mesaj; ilk kez bir sahte savcı değil, bir teyze.']],
      ipucu: 'Teyzeler bu akşam seni bekliyor. Onlara ne yazdığın, sofranın havasını belirler.',
      oyun: { tur: 'sohbet', kim: 'sabahat', soru: 'Sabahat Teyze yazıyor.', akis: [
        ['sabahat', 'evladım yedide altın günü. gerçeği'],
        ['sabahat', 'saadet kırkıncı yılını kutlayacak. bilezikli bileziksiz'],
        ['sabahat', 'füsun menekşe getiriyor. yine'],
        { secenek: [
          { t: 'Geliyorum teyze. Kuzey ve Duru da.', y: 1, sonuc: 'gel', cevap: [['sabahat', 'börek otuz altı değil kırk iki olsun o zaman']] },
          { t: 'Biraz gecikebilirim.', y: 0, cevap: [['sabahat', 'kargo geç gelmez. sen de geç kalma']] },
          { t: 'Ben gelmesem mi?', y: -1, cevap: [['sabahat', 'gel. bu bir emir. savcı değilim ama teyzeyim']] }] }],
        sonucMetni: { iyi: 'Sabahat Teyze bir kalp gönderiyor; ilk kez emoji kullanıyor.', orta: 'Sabahat Teyze “tamam” yazıyor.', kotu: 'Sabahat Teyze “gel” yazıyor, büyük harflerle.' } },
      choices: [
        { t: 'Sabahat Teyze’ye geleceğini yazdın.', to: 'j5a', sonuc: 'gel', set: 'g10_gel', guven: { sabahat: +1 } },
        { t: 'Sabahat Teyze’yle yazıştın.', to: 'j5a', set: 'g10_yazisti' }] },

    j5a: { set: 'apartman', on: ['fusun'], lines: [
      [N, 'Huzur Apartmanı’nın merdiveni sardunya kokuyor. İkinci katta Füsun Hanım’ın kapısı açık; elinde bir menekşe saksısı.'],
      ['fusun', 'Kızım kırk bini almaya gidiyor haftaya pazartesi. Ben de onunla gideceğim. Bir de bel ölçümü verdim polise. Seksen altı. Doğrusunu.'],
      ['fusun', 'Bu menekşe senin. Adını bu sefer sen koy.'],
      [N, 'Saksıyı alıyorsun; menekşenin yaprakları kadife gibi. Füsun Hanım kapısını açık bırakıp yukarı çıkıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Adı Paşa olsun.', y: 1, cevap: 'Paşa mı? Kanarya gibi. Olsun.' }, { t: '(saksıyı kokla)', y: 0 }, { t: 'Ben bitki öldürürüm.', y: -1, cevap: 'Öldürmezsin. Ben öğretirim.' }] }],
      next: 'j5' },

    j5: { set: 'ev', on: ['sabahat', 'fusun', 'kuzey', 'duru'], lines: [
      [N, 'Akşam yedi, Huzur Apartmanı’nın üçüncü katı. Gerçek altın günü: on iki kadın, on iki fincan, tepsi tepsi börek. Bordo kese masanın ortasında, gizli dikişiyle.'],
      [N, 'Saadet Hanım kırkıncı yıl bileziğini koluna takıyor; içindeki yazıyı yüksek sesle okuyor. Salon alkışlıyor.', '!c9_bilezik_kanun'],
      [N, 'Saadet Hanım bileziğin poşetteki fotoğrafını masaya koyuyor; içindeki yazıyı ezberden okuyor. Salon alkışlıyor.', 'c9_bilezik_kanun'],
      [N, 'Sabahat Teyze kareli defteri açıp sana uzatıyor. On iki ismin altında boş bir satır var. Kalem yanında.'],
      [N, 'Duru köşede bir kâğıda oyununun ilk sahnesini karalıyor. Kuzey salonun lambasını gölgesiz bir ışığa çevirmiş. Telefonunda Rüstem’in son mesajı: “Ses lazım. Düşündün mü?”'],
      [N, 'Çantanda Serkan Bey’in imzalı sözleşmesi duruyor. Yarın bölge takım liderisin.', 'k7_serkan_kabul'],
      [N, 'Geçen salı bu salonun adresini bir defterin son sayfasında okumuştun. Şimdi buradasın. Bundan sonra nereye gideceğine karar verme zamanı.']],
      ipucu: 'Bu haftanın sonu, bu hafta kimin yanında durduğuna göre açılır.',
      choices: [
        { t: 'Kuzey’e dön. “Bir ışık lazım bu salona. Gölgesiz.”', to: 'ep_kuzey', if: 'kuzey>=4', set: 'k10_son_kuzey',
          buyuk: 'Son akşam Kuzey’e döndün.' },
        { t: 'Duru’ya dön. “Oyunun adı belli. Oynayacak biri de belli.”', to: 'ep_duru', if: 'duru>=4', set: 'k10_son_duru',
          buyuk: 'Son akşam Duru’nun oyununa evet dedin.' },
        { t: '“Hattı büyütelim. Bütün İstanbul fasulye pişirsin.”', to: 'ep_hat', if: 'k5_hat_kur', set: 'k10_son_hat',
          buyuk: 'Altın Günü Hattı’nı büyütmeye karar verdin.' },
        { t: 'Telefonunu çıkar, Rüstem’i ara. “Bir ses lazım demiştiniz. Benimki olur mu?”', to: 'ep_ses', if: 'rustem>=4', set: 'k10_son_ses',
          buyuk: 'Rüstem’e sesini verdin.' },
        { t: 'Çantandaki sözleşmeyi çıkar. “Yarın bölge takım lideriyim. Bunu da defterinize yazın.”', to: 'ep_terfi', if: 'k7_serkan_kabul', set: 'k10_son_terfi',
          buyuk: 'Son akşam terfini seçtin.' },
        { t: 'Kalemi al. Defterin boş satırına adını yaz. “On üçüncü.”', to: 'ep_altin', set: 'k10_son_altin',
          buyuk: 'Altın gününün defterine adını yazdın.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_kuzey: { set: 'kuzguncuk', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Kuzey lambayı bırakıp sana dönüyor.'],
      [N, 'Vapurda önlüğünün rengini sormuştun. Fildişi. Kimse sormamıştı.', 'vapur_sor'],
      [N, 'İskelede koluna sarılıp onu atlamaktan alıkoymuştun.', 'kart_kuzey'],
      [N, 'Karaköy’de bir bankta, bir şey söylemeden ona sarılmıştın.', 'gece_saril'],
      [N, 'Kuzguncuk’ta yapay bir yağmurun altında ona doğru bir adım atmıştın.', 'set_yagmur'],
      [N, 'Karanlık merdivende bir basamak yukarı çıkmıştın.', 'merdiven_yakin'],
      [N, 'Altın Saray’da ışığı söndürmesine izin vermiştin; sonra gelinin üstüne en güzel ışığı yaktı.', 'isik_kuzey'],
      [N, 'Bodruma onunla birlikte inmiştin.', 'k9_bodrum_kuzey']],
      next: 'e_kuzey' },

    ep_duru: { set: 'okul', mood: 'gece', on: ['duru'], lines: [
      [N, 'Duru oklavayı bırakıp sana bakıyor.'],
      [N, 'İlk akşam Nevin Hanım’la yedi dakika konuşmuştun. Duru o gün başını iki yana sallamıştı: kapatma.', 'k1_cagri_uzun'],
      [N, 'Savcı Bey’in telefonunu bir teyze sesiyle açmıştın. Duru’dan önce sen oynamıştın.', 'k1_tel_oyna'],
      [N, 'Serkan Bey’in karşısında susup Duru’nun seni kurtarmasına izin vermiştin.', 'k3_izin_duru'],
      [N, 'Ona kanaryayı vermiştin; kırk yedi dakika Paşa’yı kovaladı.', 'oyalama_kanarya'],
      [N, 'Altın Günü Hattı’nı ona bırakmıştın.', 'k5_hat_duru'],
      [N, 'Dokuzuncu katta metni şifreli okumasını istemiştin. “Kanarya Bey.”', 'k6_nevin_kod'],
      [N, 'Üst geçitte, Derya’dan sonra, ona uzun uzun sarılmıştın.', 'duru_saril']],
      next: 'e_duru' },

    ep_hat: { set: 'ev', on: ['sabahat', 'duru'], lines: [
      [N, 'Sabahat Teyze beyaz tahtayı salonun ortasına çekiyor.'],
      [N, 'Altın Günü Hattı’nın ucuna kendi numaranı yazmıştın.', 'k5_hat_kur'],
      [N, 'Emekli maaşı günü her çağrının saatini ve cümlesini yazdırmıştın. Rüstem o tabloyu dosyaya koydu.', 'hat_kayit'],
      [N, 'Emekli maaşı günü bir börek yarışması açmıştın. Saadet Hanım hâlâ birinci.', 'hat_yaris'],
      [N, 'Sabahat Teyze’ye altın gününde doğruyu söyletmiştin. On iki kadın o gün ona sarıldı.', 'k5_gun_itiraf'],
      [N, 'Düğünü bir çağrı merkezine çevirmeyi sen önermiştin.', 'rustem_plan_teyze'],
      [N, 'Savcı Bey’e Sabahat Teyze’nin kendi sesiyle konuşmasına izin vermiştin.', 'k8_sabahat_nasihat']],
      next: 'e_hat' },

    ep_ses: { set: 'sokak', on: ['rustem'], lines: [
      [N, 'Rüstem ilk çalışta açıyor. “Biliyordum” diyor.'],
      [N, 'İlk gece Savcı Bey’in telefonunu açmamış, polisi aramıştın.', 'k1_tel_155'],
      [N, 'Sabahat Teyze’ye Savcı Bey’i kelime kelime anlattırmıştın; o notlar Rüstem’in ilk sayfası oldu.', 'k2_teyze_soru'],
      [N, 'Yemi kendin taşımayı seçmiştin.', 'k2_yem_sen'],
      [N, 'Santral ekranının videosunu çekmiştin.', 'k4_panel_foto'],
      [N, 'Serkan Bey’in zarfını alıp onu kaydetmiştin.', 'k7_serkan_oyna'],
      [N, 'Kurye kızı ona götürmüştün.', 'k8_kiz_rustem'],
      [N, 'Bodrumun kapısında onu beklemiştin. Otuz saniye.', 'k9_bodrum_bekle'],
      [N, 'Savcı Bey’i masada oyalamıştın; annesini anlattı.', 'k9_masa_oyala']],
      next: 'e_ses' },

    ep_terfi: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'Sözleşmenin imzası kurumuş. Kalem mavi.'],
      [N, 'Serkan Bey’in zarfını almıştın: “Bir şey görmedim Serkan Bey.”', 'k7_serkan_kabul'],
      [N, 'Denetçilere “bir şey görmedim” demiştin.', 'denetim_sus'],
      [N, 'Savcı Bey’in anahtarını almıştın; sonra Rüstem’e verdin. Geç ama tam.', 'k10_kara_ver'],
      [N, 'İlk akşam Nevin Hanım’ın çağrısını kısa kesmiştin. Kırk bir saniye; Serkan Bey başparmağını kaldırmıştı.', 'k1_cagri_kisa'],
      [N, 'Serkan Bey’e polisle bir işin olduğunu söylemiştin. O gün bir numara çevirmişti.', 'k3_izin_dogru']],
      next: 'e_terfi' },

    ep_dokuzuncu: { set: 'ofis', mood: 'gece', on: [], lines: [
      [N, 'İmzanın mürekkebi kuruyor. Anahtar cebinde.'],
      [N, 'Serkan Bey’in zarfını almıştın.', 'k7_serkan_kabul'],
      [N, 'Masa on dörtte Savcı Bey’in anahtarını almıştın: “Altınlar. Gerisi umurumda değil.”', 'k9_masa_anlasma'],
      [N, 'Denetçilere “bir şey görmedim” demiştin.', 'denetim_sus'],
      [N, 'Kurye kızı Savcı Bey’e karşı kullanmıştın.', 'k8_kiz_ajan'],
      [N, 'İlk akşam Nevin Hanım’ın çağrısını kısa kesmiştin.', 'k1_cagri_kisa']],
      next: 'e_dokuzuncu' },

    ep_altin: { set: 'ev', on: ['sabahat', 'fusun'], lines: [
      [N, 'Kalem defterin üstünde. Sabahat Teyze gözlüğünü takıp yazdığın ismi okuyor.'],
      [N, 'İlk gün Sabahat Teyze’ye “dolandırılmadınız” demiştin.', 'k2_teyze_teselli'],
      [N, 'İlk gün Sabahat Teyze’ye doğruyu, olduğu gibi söylemiştin.', 'k2_teyze_dogru'],
      [N, 'Füsun Hanım’ın iki yıllık sırrında, Sabahat Teyze’nin elini onun eline koymuştun.', 'fusun_saril'],
      [N, 'Altın günü kapısını Sabahat Teyze’nin kendisi açmıştı.', 'kapi_sabahat'],
      [N, 'Kurye kızı evine, annesine göndermiştin.', 'k8_kiz_eve'],
      [N, 'Tayfun’a önce annesine anlatmasını söylemiştin.', 'k7_tayfun_anne'],
      [N, 'Masa on dörtte gelin tarafı olduğunu söylemiştin; gelinin annesi Sabahat Teyze’nin boynuna sarıldı.', 'taraf_gelin']],
      next: 'e_altin' },

    ...sonlar
  }
};
