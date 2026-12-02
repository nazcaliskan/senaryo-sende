import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Hesab-ı Kehribar · Bölüm 10: "Tespih Masada" (sezon finali)
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` düğümü YOK; bölüm sonlarla (`end`) biter.
// Yapı: salon, ezana bir saat (herkes masaya gelir; tespihi masaya kim koyacak) -> üst kat (Kadir Baba'yla son söz) ->
//   salonun penceresi (Leyla) -> masa: Ferit'in suçlaması (maça kızı / kupa ikilisi; hile) -> tanıklar (Saniye, kaptan,
//   Tahsin, Komiser; çağrıldılarsa eksik delilleri masaya getirirler) -> ezan: "Kim aldı?" (3. bölümdeki final kararı buraya
//   taşındı) -> hesap / eksik / blöf -> doğru: Tahsin ile Rüstem -> zincirin son halkası: Ferit -> sonlar.
//
// Çözüm: Tahsin ipi puro makasıyla kesti, tespihi Rüstem'e verdi; Rüstem yem kabına gömdü, taneyi oyuncunun ceketine koydu;
//   Cevdet tespihi karnişe taşıdı. Tahsin ile Rüstem Eski Ambar'ı sahte imzalarla Mavi Körfez'e sattı (ambar zaten
//   Mualla'nın adınaydı). Ferit (Kara Cemil'in oğlu) taş dolu sandıkları sigortalattı, barış sabahı 05.35'te vapurunu
//   ambarın iskelesine yanaştırıp ambarı yaktırdı.
// Sonlar (`hesap` / `eksik` / `ferit_hesap` / masa kararları):
//   e1 Yeni Reis      üç klasik kilit delil (vestiyer_defteri, puro_makasi, ambar_sozlesmesi) + Ferit'in iki delili
//                     (sigorta_policesi, seyir_defteri); Ferit'in hesabını masaya koyarsın
//   e7 Yarım Hesap    YENİ · klasik üç var ama Ferit'in delillerinden biri eksik ya da Ferit'i bırakırsın
//   e4 Kumarbaz       klasik bir delil eksik, blöf: blofcu (1. ya da 6. bölüm) ya da sahin>=3
//   e2 Sabaha Kadar   blöf tutmaz / teslim olursun / Nejat'ı suçlarsın (Rüstem'le anlaşma yoksa)
//   e3 Papağan        Cevdet'in kafesini açarsın (cevdet_dost: 1., 6. ya da 9. bölüm)
//   e5 Ezan Vakti     Leyla'yla gidersin (leyla>=4)
//   e6 Sol Kol        Rüstem'le anlaştığın gibi Nejat'ı verirsin (rustem_teklif: 2. ya da 9. bölüm)
// Sonlar sonlar.js'te (eski anahtarlar korunur) ve bu bölümün düğümlerine yayılır.
//
// Mekânlar: gazino, gazino_ust, iskele (e2, e5, e7 sonları). YENİ MEKÂN YOK. YENİ KARAKTER YOK.
// Önceki bölümlerden okunan bayraklar: kadir_arkasi / ortada / leyla_yaninda, tespih_vestiyerde / tespih_sahinde /
//   tespih_boynunda, halit_davet / halit_deliller / halit_yok, masaya_davet, saniye_tanik / saniye_kaldi / saniye_tuzak,
//   kaptan_davet, tahsin_itirafci, kardes_yan_yana, rustem_ret2 / rustem_oyun2 / rustem_teklif, kal_dedi / git_dedi /
//   birlikte_gidelim, opucuk, karti_verdi / karti_sakladi / ferit_blof, masayi_duzeltti, sandalye_bakti, cevdet_dost,
//   tapu_alindi / tapu_leylada, silahli / silahsiz, nejat_tanik, sozlesme_sende / sozlesme_leylada / sozlesme_yerinde,
//   tahsin_oyun, blofcu, kupe_takti, halite_sigorta, kadire_hak, ceviz_verdi, muallayi_soyledi.
// Ölçerler: kadir, sahin, leyla ('sahin>=3', 'leyla>=4').

export const cast = {};

export const bolum10 = {
  start: 'k1',
  nodes: {
    // ---------- Salon, ezana bir saat ----------
    k1: { set: 'gazino', bolum: 'Bölüm 10 · Tespih Masada', mood: 'gece', on: ['kadir', 'sahin', 'leyla', 'ferit', 'tahsin', 'rustem'], lines: [
      [N, 'Yedi gün önce bu salonda bir tespih kayboldu. Bu sabah, ezan okunurken, bu salonda üç kişinin adı söylenecek: bir hırsız, bir hilekâr ve bir ev sahibi.'],
      [N, 'Ve o adları söyleyecek olan sensin; elinde ne varsa, onunla.'],
      [N, 'Ezana bir saat var ve avizenin bütün ampulleri yanıyor. Masalar çevrilmiş, sandalyeler dizilmiş, ama yalnızca ortadaki masa kurulu: beyaz örtü, iki sürahi, bir hokka mürekkep ve yarım K harfli senet.'],
      [N, 'Masanın başındaki oyma maun sandalyede krem rengi takımıyla Ferit oturuyor. Önünde yüzü yukarı bir kâğıt duruyor ve parmakları yavaş, sabırlı bir kâğıt kayık katlıyor.'],
      [N, 'Masa avizenin tam altında, bir karış; gece Nejat’la sen çektin ve Ferit’in adamları sabah dörtte düzeltmedi. Kadir Baba’nın sandalyesi yüzü kapıya dönük duruyor.', 'masayi_duzeltti'],
      [N, 'Masa avizenin altından bir karış kaymış ve Kadir Baba’nın sandalyesi sırtı kapıya dönük duruyor. Kadir Baba içeri girince sandalyeye bakıyor, sonra kendi eliyle çevirip oturuyor; Ferit gülümsüyor.', '!masayi_duzeltti'],
      [N, 'Ferit’in sandalyesinin oturağının altında raptiyeyle tutturulmuş bir zarf, içinde genç bir Mualla var. Bunu bu salonda bir tek sen biliyorsun.', 'sandalye_bakti'],
      [N, 'Dışarıda semt uyanık; bütün pencereler aralık, her kapı eşiğinde biri var. Fırının çırağı tepsisiyle yokuşun ortasında durmuş, kimse simit istemiyor; herkes gazinonun kapısına bakıyor, belki de semt tarihinde ilk kez simit ikinci planda kalıyor.'],
      [N, 'Kapı açılıyor ve şapkası elinde, paltosu düğmeli Kadir Baba giriyor; arkasında Hilmi ve iki adam. Rüstem dayısının arkasında, kolu askıda, yüzünde sararmış morluklar.'],
      [N, 'Sonra hiç çıkarmayacağı paltosuyla Şahin Reis geliyor, arkasında gözlüğü takılı, yeleğinin zinciri ya boş ya makaslı Tahsin. Ve siyah paltosuyla, kulaklarında iki küpeyle Leyla.'],
      [N, 'Şahin Reis ile Tahsin aynı anda, yan yana masaya yürüyor. Şahin Reis sandalyesini çekip oturuyor ve Tahsin’in sandalyesini bir karış geri değil, kendi sandalyesinin yanına çekiyor.', 'kardes_yan_yana'],
      [N, 'Saniye Hanım vestiyerin önünde, kareli defter göğsünde. Kırk bir yıldır tezgâhın arkasında durdu; bu sabah tezgâhın önünde, masanın ucunda.', 'saniye_tanik'],
      [N, 'Saniye Hanım vestiyerin arkasında. Dün yeğenini aramıştı ama Ferit akşam gelmedi; Saniye Hanım bekledi ve Ferit’in gelmemesi de bir cevaptı.', 'saniye_tuzak'],
      [N, 'Vestiyerin ışığı yanık ama tezgâhta kimse yok; Saniye Hanım adada. Defteri tezgâhın üstünde, kalemi yanında; bir kere de başkası yazsın diye.', 'saniye_kaldi'],
      [N, 'Kapının önünde, dışarıda, koltuğunun altında termosuyla fötr şapkalı bir adam duruyor. İçeri girmiyor, kapıda bekliyor: Komiser Halit.', 'halit_davet'],
      [N, 'Nejat sahnenin kenarında, pikabın başında. Kafeste Cevdet var; kapısı kapalı, ama biri mandalı açık bırakmış.'],
      [N, 'Senin yerin Kadir Baba’nın arkasında, on iki yıldır olduğu gibi. Ama bu sabah bütün salon seni orada görüyor.', 'kadir_arkasi'],
      [N, 'İki reisin arasında senin için boş bir sandalye var; ortada, kimsenin tarafında değil.', 'ortada'],
      [N, 'Masanın kenarında, Leyla’nın yanında boş bir sandalye duruyor. Leyla oturmadan önce sana bakıp sandalyeyi senin için çekiyor.', 'leyla_yaninda'],
      [N, 'Kimse oturmadan önce bir an duruyor; iki aile, bir yabancı, bir boş sandalye. Yedi gün önce bu masaya oturulurken kimse kimseye bakmamıştı, bu sabah herkes herkese bakıyor.'],
      [N, 'Masanın ortasında lacivert mendilin yeri boş. Tespih nerede?'],
      [N, 'Tespih on bir numaralı askıda, mendile sarılı, Saniye Hanım’ın defterinde emanet. Onu askıdan kim indirecek?', 'tespih_vestiyerde'],
      [N, 'Tespih yedi gündür Şahin Reis’in göğsünde, paltosunun iç cebinde, mendile düğümlü. Onu kim çıkaracak?', 'tespih_sahinde'],
      [N, 'Tespih yedi gündür senin boynunda, kehribar tenin kadar ılık. Onu kim çıkaracak?', 'tespih_boynunda'],
      ['ferit', 'Şahidiniz nerede? Babanızın dediği gibi, bu tespih masadaysa bu masada yalan konuşulmaz. Koyun onu masaya. Bakalım kim yalan konuşacak.']],
      ipucu: 'Bir şahidi masaya kimin koyduğu, onun kime şahitlik edeceğini belirler. Sen koyarsan sözün; reis koyarsa raconun; torun koyarsa ailenin.',
      choices: [
        { t: 'Tespihi sen koy: kendi elinle, lacivert mendilin üstüne', to: 'k1r', set: 'tespihi_koydu', guven: { kadir: +1 } },
        { t: '“Şahin Reis koysun. Şahit onların şahidi.”', to: 'k1r', set: 'sahin_koydu', guven: { sahin: +1 } },
        { t: '“Leyla koysun. Düğümleri o attı.”', to: 'k1r', set: 'leyla_koydu', guven: { leyla: +1 } }] },

    k1r: { set: 'gazino', mood: 'gece', on: ['kadir', 'sahin', 'leyla', 'ferit'], lines: [
      [N, 'Tespihi alıp mendili açıyorsun: yirmi dokuz tane, bal rengi ipek, kesik uç, Leyla’nın düğümleri. Onu masanın ortasına koyuyorsun ve avizenin ışığında taneler içten yanıyor.', 'tespihi_koydu'],
      [N, 'Kadir Baba cevizini bir kere döndürüyor. Sağ kolunun eli masada; on iki yıldır ilk kez.', 'tespihi_koydu'],
      [N, 'Şahin Reis babasının tespihini, yirmi dokuz taneyi, kendi eliyle masaya koyuyor. Elini çekmeden önce bir taneye dokunuyor ve parmakları bir an orada kalıyor.', 'sahin_koydu'],
      [N, 'Leyla tespihi alıp kendi düğümleriyle, kesik ucu ışığa dönük masaya koyuyor. Elini çekerken parmakları masanın üstünde, herkesin önünde senin parmaklarına değiyor.', 'leyla_koydu'],
      [N, 'Ferit tespihe bakıp bir şey düşünüyor; kırk bir yıl önce bu tespihin babasının masasında ortaya konduğu geceyi. Kâğıt kayık bir an elinde duruyor.'],
      [N, 'Cevdet kafesinde tüylerini kabartıyor ve tespihi görünce bir şey hatırlar gibi başını eğiyor. Karnişteki yuvasından inen tespih, yedi gün sonra yine aynı salonda; bu sefer ışıkta.'],
      [N, 'Leyla masadan kalkıp salonun büyük penceresine yürüyor ve sırtını salona dönüyor; deniz tarafında gökyüzü morarmaya başlamış. Kadir Baba sana dönüyor.'],
      ['kadir', 'Yukarı gel {evlat}. Beş dakika. Ezandan önce.']],
      next: 'k2' },

    // ---------- Üst kat: Kadir Baba ----------
    k2: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Üst katta yeşil çuha, iskambil destesi ve sallanan lamba bekliyor. Duvardaki fotoğrafta Mualla sahnede, Hüsnü ön masada, genç Kadir arka masada.'],
      [N, 'Masanın üstünde yedi gün önce Tahsin’in köşelerini hizalayarak dizdiği deste duruyor, en üstteki kâğıt kapalı. Kadir Baba onu çevirmiyor; bu sabah hiçbir kâğıdı çevirmeyecek.'],
      [N, 'Kadir Baba fotoğrafın önünde uzun süre duruyor. Sonra elini kaldırıp camın üstünden arka masadaki genç adamın yüzüne dokunuyor.'],
      ['kadir', 'Yedi gün önce sana dedim ki, bu yedi günde herkes sana yalan söyleyecek. Ben de söyleyeceğim belki. Söyledim. Kırk bir yıllık bir yalanı. Sen onu buldun.'],
      [N, 'Mualla Hanım’ın adını dün sofrada sen söylemiştin. Kadir Baba bu sabah fotoğrafa bakarken o ad dudaklarında, ama söylemiyor.', 'muallayi_soyledi'],
      [N, 'Mualla Hanım’a Kadir Baba’nın cevizlerinden birini bırakmıştın ve Kadir Baba bunu bilmiyor. Cebinde tek ceviz çeviriyor ve senin cebine bakmıyor.', 'ceviz_verdi'],
      [N, 'Yangın yerinde ona “haklıydın” demiştin. Kadir Baba bu sabah o kelimeyi sana geri veriyor: “Haklıydın. Beni bulmakta.”', 'kadire_hak'],
      [N, 'Kadir Baba fotoğraftan dönüyor ve yüzü lambanın altında kalıyor. Yedi günde on yaş yaşlanmış, ya da on yaş gençleşmiş; bu ışıkta hangisi olduğunu ayıramıyorsun.'],
      ['kadir', 'Aşağıda ne söylersen söyle, ben arkanda olacağım. Bu sefer ben. On iki yıl sen benim arkamda durdun.'],
      ['kadir', 'Bir şey iste benden. Son kez. Ezandan sonra ya bir reis olacağım ya bir emekli. İkisi de bir şey vermez.'],
      [N, 'Belinin arkasında yedi gündür taşıdığın tabanca var ve Kadir Baba onu görüyor. Avucu açık, elini uzatıyor.', 'silahli'],
      [N, 'Kadir Baba cevizini çuhanın üstüne koyup bekliyor. Ne isteyeceksin?']],
      ipucu: 'Bir adamın son isteği, senin ondan ne istediğinle cevaplanır. Bir söz, bir eşya ya da bir yük: üçü de ezanda masada başka bir yerde durmanı sağlar.',
      choices: [
        { t: '“Masada ne söylersem söyleyeyim, sözümü kesme Baba. Kimse kesmesin.”', to: 'k2r', set: 'kadir_soz', guven: { kadir: +1 } },
        { t: 'Tabancayı ya da elindeki her şeyi çuhaya bırak: “Ben silahsız oturacağım. Sen de.”', to: 'k2r', set: 'silah_birakti', guven: { sahin: +1 } },
        { t: '“Mualla Hanım’a bir kere, yalnızca bir kere gel de. Ezandan sonra.”', to: 'k2r', set: 'kadir_mualla', guven: { leyla: +1 } }] },

    k2r: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba başını sallıyor. “Kimse” diyor, “Şahin bile. Söz.” Cevizini cebine koyuyor: “Bu ceviz sesini kesersem bil ki söz bozuldu. Kesmeyeceğim.”', 'kadir_soz'],
      [N, 'Tabancayı çuhanın üstüne bırakıyorsun. Kadir Baba bakıyor, sonra kendi paltosunun cebinden eski, küçük bir çakı çıkarıp yanına koyuyor: “Kırk bir yıldır cebimde. Hiç açmadım. Yine de cebimdeydi.”', 'silah_birakti'],
      [N, 'Ne senin ne Kadir Baba’nın ellerinde bir şey var; yalnızca iki ceviz, biri onda, biri sende. Yine de ellerinizi masanın altında değil, üstünde tutacaksınız.', 'silah_birakti'],
      [N, 'Kadir Baba’nın yüzünde kırk bir yıllık bir şey kırılıyor ve fotoğrafa bakıyor. “Gelirim” diyor kısaca, sonra ekliyor: “Yürüyemezsem sen kolumdan tutarsın.”', 'kadir_mualla'],
      [N, 'Kapıdan çıkmadan önce Kadir Baba lambanın zincirini çekip ışığı söndürüyor. Oda karanlıkta kalıyor; yalnızca yeşil çuha pencereden gelen morumsu ışıkta, kırk bir yıl önceki masa bu sabah bomboş.'],
      [N, 'Merdivenden iniyorsunuz; Kadir Baba önde, sen arkada. Son basamakta durup ağır ve sıcak elini omzuna koyuyor, sonra salona giriyor.']],
      next: 'k3' },

    // ---------- Salonun penceresi: Leyla ----------
    k3: { set: 'gazino', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla pencerenin önünde. Yedi gün önce de bir sabah ezanından önce, küpesini avucunda tutarak buradaydı; bu sabah küpeler kulaklarında.'],
      [N, 'Yanına geçiyorsun ve ikiniz de denize bakıyorsunuz. Eski Ambar’ın yanık duvarları aydınlanan gökyüzüne karşı simsiyah; iskelede Beyaz Körfez, bütün ışıkları yanık.'],
      [N, 'Yedi gün önce bu pencerede küpesini kulağına sen takmıştın. Leyla şimdi aynı küpeye, Mualla Hanım’ın küpesine dokunuyor.', 'kupe_takti'],
      [N, 'Kumru’da, gün batarken onu öpmüştün. Leyla bu sabah sana bakarken yüzünde o güneş var.', 'opucuk'],
      [N, 'Dün gece ona kal demiştin. Leyla’nın paltosunun cebinden bir vapur biletinin ucu görünüyor; yırtılmamış, henüz.', 'kal_dedi'],
      [N, 'Dün gece ona gitmek istiyorsan git demiştin. Leyla’nın elinde öğle vapurunun bileti var ve parmakları biletin kenarını kıvırıp duruyor.', 'git_dedi'],
      [N, 'Dün gece ona ilk motoru, ikinizi söylemiştin. Leyla bu sabah pencereden iskeleye bakarken motorları sayıyor; üç tane, biri yakıtını almış.', 'birlikte_gidelim'],
      [N, 'Leyla’nın camdaki nefesi buğu yapıyor ve parmağıyla buğunun üstüne bir şey çiziyor; ne bir dümen ne bir kayık, yan yana iki küçük daire, iki ceviz. Sonra eliyle siliyor.'],
      ['leyla', 'Yedi gün önce sana sormuştum. Annemin küpesi bir kuşun yuvasında bekledi, dedemin tespihi bir gece. Bu bir şey mi demek diye. Şimdi biliyorum. Kaybolan şeyler bekler. Biri onları bulana kadar.'],
      ['leyla', 'Ezan on beş dakika sonra. Ne söyleyeceksin aşağıda? Söyleme. Ben de duyayım istiyorum, herkesle birlikte. İlk ben değil bu sefer. Herkesle birlikte.'],
      [N, 'Leyla’nın kulağındaki küpe pencerenin ışığında bir an yanıyor; Mualla Hanım’ın kulağında kırk bir yıl önce yandığı gibi. Leyla bunu bilmiyor, sen biliyorsun.'],
      [N, 'Masadan Kadir Baba’nın sesi geliyor, “{evlat}, vakit”; aynı anda Şahin Reis’in sesi, “Leyla.” İki ses, iki taraftan, yedi gün önceki gibi aynı anda.'],
      [N, 'İskelede Beyaz Körfez’in bacasından ince bir duman çıkıyor; makineyi ısıtıyorlar. Kaptan emir mi bekliyor, beklemiyor mu, bu mesafeden anlaşılmıyor.'],
      [N, 'Leyla’nın eli pervazda, senin elin yanında ve aralarında bir parmak boşluk var. Yedi gün önce kimse kapatmamıştı; ne yapacaksın?']],
      ipucu: 'Bu boşluk yedi gün önce de vardı. Şimdi onu kapatmak, açık bırakmak ya da üstüne bir söz koymak: ezan okunduğunda Leyla’nın ayaklarının nereye gideceğini belirler.',
      choices: [
        { t: 'Boşluğu kapat; elini onun elinin üstüne koy, sonra masaya yürü', to: 'k4', set: 'bosluk_kapandi', guven: { leyla: +1 } },
        { t: '“Ezandan sonra. Ne olursa olsun. Masadan kalktığımda ilk sana bakacağım.”', to: 'k4', set: 'ezandan_sonra', guven: { leyla: +1, kadir: -1 } },
        { t: 'Boşluğu bırak; “Masada iki ayrı taraftayız Leyla. Bir saat daha.”', to: 'k4', set: 'bosluk_kaldi', guven: { kadir: +1, sahin: +1 } }] },

    // ---------- Masa: Ferit'in suçlaması ----------
    k4: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla', 'tahsin', 'rustem'], lines: [
      [N, 'Elini bir saniyeliğine onun elinin üstüne koyuyorsun ve Leyla kıpırdamıyor. Sonra ikiniz aynı anda masaya dönüyorsunuz.', 'bosluk_kapandi'],
      [N, 'Leyla başını sallıyor. “İlk bana” diyor, “bunu tutarım.” Babasının yanına arkasına bakmadan, ama yavaş yavaş yürüyor.', 'ezandan_sonra'],
      [N, 'Leyla elini pervazdan çekiyor. “Bir saat” diyor, “yedi gün dayandım, bir saat daha dayanırım.” Babasının yanına yürüyor.', 'bosluk_kaldi'],
      [N, 'Garsonlardan biri sürahilerin suyunu tazeliyor; elleri titriyor ve sürahinin ağzı kadehin kenarına bir kere çarpıyor. Şahin Reis kadehini kendisi dolduruyor; Kadir Baba’nınkini de.'],
      [N, 'Herkes yerinde: Ferit masanın başında oyma sandalyede, Kadir Baba bir uçta, Şahin Reis öbür uçta, tespih ortada. Ferit kâğıt kayığını bitirip tespihin yanına koyuyor.'],
      [N, 'Rüstem dayısının arkasında; bu sabah nane şekeri yok ve dişlerinin arasında bir şey çatırdatmak ister gibi çenesini sıkıyor. Tahsin yeleğinin cebinden bir puro çıkarıp ısırmadan masanın üstüne koyuyor.'],
      [N, 'Ferit önündeki kâğıdı alıp masanın ortasına, tespihin öbür yanına yüzü yukarı bırakıyor.'],
      [N, 'Maça kızı; vapurda onun avucuna bıraktığın kâğıt. Kırk bir yıllık çentik avizenin ışığında.', 'karti_verdi'],
      [N, 'Bir kupa ikilisi; yirmi yıl önce bu salonda Kadir Baba’nın yüzüne fırlatılan kâğıdın eşi. Maça kızı senin cebinde; Ferit onu alamadı.', '!karti_verdi'],
      ['ferit', 'Kırk bir yıl önce bu masada babam bir kâğıt oyununda her şeyini kaybetti. Bir gazinoyu, bir ambarı, bir kadını. Kâğıt işaretliydi. Kimin tırnağıyla? Kadir Bey’in.'],
      ['ferit', 'Bu masa hileyle kuruldu. Barışınız hileyle başlayan bir kavganın barışı. Racon der ki hilekâr masadan kalkar. Kadir Bey, kalkın.'],
      [N, 'Ferit bunu söylerken sesi hiç yükselmiyor, bir vapur tarifesi okur gibi. Kırk bir yıl önce dört yaşında bir çocuk bu salonun dibinde babasının elini tutuyordu; şimdi o salonun başında oturuyor.'],
      [N, 'Salonda bir uğultu yükseliyor; Şahin Reis’in adamları da Kadir Baba’nın adamları da birbirine bakıyor. Kadir Baba kıpırdamıyor, cevizi avucunda; ne dönüyor ne duruyor.'],
      [N, 'Kadir Baba’ya masada sözünü kesmemesini söylemiştin ve Kadir Baba sana bakıp bekliyor. Söz senin.', 'kadir_soz'],
      [N, 'Ferit’e vapurda dört gün düşüneyim demiştin. Ferit şimdi sana dönüp gülümsüyor ve cevabını, senin ağzından Kadir Baba’nın adını bekliyor.', 'ferit_blof'],
      [N, 'Ferit kırk bir yıllık bir hileyi masaya koydu ve doğru söylüyor; Kadir Baba kâğıdı işaretledi. Ne söyleyeceksin?']],
      ipucu: 'Bir doğruyu inkâr edemezsin; ama onun hangi doğruyla birlikte söyleneceğini seçebilirsin. Hilenin nedenini söylemek, hilenin sahibini konuşturmak ya da hilenin eşini göstermek.',
      choices: [
        { t: '“Doğru. Kadir Baba kâğıdı işaretledi. Babanızın işaretli destesinin üstüne. Bir kadını kurtarmak için.”', to: 'k4r', set: 'hile_nedeni', guven: { sahin: +1 } },
        { t: 'Kadir Baba’ya dön: “Baba. Sen söyle. Kırk bir yıl sonra kendi ağzından.”', to: 'k4r', set: 'kadir_konustu', guven: { kadir: +1 } },
        { t: 'Masaya dön: “Kırk bir yıl önce bu masada bir kâğıt kaybedildi. Bu sabah bir tespih kayboldu. Önce tespih.”', to: 'k4r', set: 'once_tespih', guven: { leyla: +1 } }] },

    k4r: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin'], lines: [
      [N, 'Salon susuyor. Ferit’in gülümsemesi yerinde, ama elleri masanın üstünde kıpırdamıyor. “Kurtarmak” diyor, “babam da onu kurtardığını sanıyordu. Bir sözleşmeyle.”', 'hile_nedeni'],
      [N, 'Şahin Reis yüzüğünü bir kere çeviriyor. Yirmi yıl önce bu masada aynı soruyu, neden diye sormuştu; cevap şimdi masanın ortasında, karşı tarafın sağ kolunun ağzından geliyor.', 'hile_nedeni'],
      [N, 'Kadir Baba ayağa kalkmadan, masanın öbür ucuna ancak varan alçak bir sesle konuşuyor. “Yaptım” diyor, “yaptım. Babanızın destesi işaretliydi; ben onun işaretinin üstüne kendi işaretimi koydum. Mualla o sabah satılacaktı. Satılmadı.”', 'kadir_konustu'],
      [N, 'Ferit’in parmakları masanın kenarında bir an duruyor. Babasının destesi işaretliymiş; bunu bilmiyordu, ya da biliyordu ve kırk bir yıl unuttu.', 'kadir_konustu'],
      [N, 'Ferit sana bakıp gülümsüyor. “Önce tespih” diyor, “peki. Önce tespih; ezanın tadını kaçırmayalım.” Kâğıt kayığı tespihin yanından alıp önüne çekiyor.', 'once_tespih'],
      [N, 'Kapının önündeki gölge bir adım yaklaşıyor ve Komiser Halit eşikte duruyor. İçeri girmiyor, ama şapkasını çıkarıyor.', 'halit_davet'],
      [N, 'Yokuşun başındaki minarede ışık yanıyor ve müezzin mikrofonu deniyor; bir cızırtı. Şahin Reis elini kaldırıyor.'],
      ['sahin', 'Ezandan önce bu masaya söyleyecek sözü olan varsa, şimdi söylesin. Ezan okununca tek söz kalır.']],
      route: [['saniye_tanik', 'w1'], ['', 'w2r']] },

    // ---------- Tanıklar ----------
    w1: { set: 'gazino', mood: 'safak', on: ['saniye'], delil: 'vestiyer_defteri', lines: [
      [N, 'Saniye Hanım masanın ucundan bir adım öne çıkıyor; kırk bir yıldır tezgâhın önüne tek bir adım atmamış bir kadın.'],
      ['saniye', 'Benim bir sözüm var. Kısa. Ben Saniye. Kara Cemil’in kız kardeşi. Ferit benim yeğenim. Mahzenin anahtarını onun adamına ben verdim. Bilmeden.'],
      [N, 'Ferit halasına bakıyor ve ilk kez gülümsemiyor. Saniye Hanım ona değil, masaya bakıyor.'],
      [N, 'Kadir Baba başını kaldırıyor; kırk bir yıl her sabah ona günaydın diyen kadın. Bir şey söylemiyor, ama bu sabah ilk kez cevizini bir kere, bir selam gibi döndürüyor.'],
      [N, 'Saniye Hanım defterini barış gecesinin sayfası açık hâlde masaya koyuyor. “Defter söyler” diyor, “ben söylemem. Ama bu sabah ben de söylüyorum.”']],
      next: 'w2r' },

    w2r: { route: [['kaptan_davet', 'w2'], ['', 'w3r']] },
    w2: { set: 'gazino', mood: 'safak', on: ['ferit'], delil: 'seyir_defteri', lines: [
      [N, 'Kapıda koltuğunun altında deri bir defterle beyaz bıyıklı bir adam beliriyor: Kaptan Rıza. Komiser ona yol veriyor, ya da kapıda kimse yok; kaptan içeri giriyor.'],
      [N, 'Kaptan defteri masaya, Ferit’in kâğıt kayığının yanına bırakıyor; açık sayfada “05.35. Eski Ambar İskelesi. Armatör emriyle” yazıyor. Ferit önce deftere, sonra kaptana bakıyor ve kaptan bakışı karşılıyor.'],
      [N, '“Emirsiz yanaştım bu sabah” diyor kaptan, “gemi iskelede ve kimse demir almıyor.” Sonra geri çekilip duvara yaslanıyor.']],
      next: 'w3r' },

    w3r: { route: [['tahsin_itirafci', 'w3'], ['', 'w4r']] },
    w3: { set: 'gazino', mood: 'safak', on: ['tahsin', 'sahin'], delil: 'puro_makasi', lines: [
      [N, 'Tahsin ayağa kalkıp gözlüğünü çıkarıyor ve masanın üstüne, tespihin yanına koyuyor. Sonra makasını da, zincirinden ya da ağabeyinin cebinden, fark etmez; makas masada.'],
      ['tahsin', 'Kırk yıl başkalarının sözünü yazdım. Bu sabah kendi sözümü söyleyeceğim. Ezanda. Yazmayacağım. Söyleyeceğim.'],
      [N, 'Şahin Reis kardeşine bakıyor ve bir şey demiyor. Ama sandalyesini bir karış ona yaklaştırıyor.']],
      next: 'w4r' },

    w4r: { route: [['halit_davet', 'w4'], ['', 'k5']] },
    w4: { set: 'gazino', mood: 'safak', on: ['halit'], delil: 'sigorta_policesi', lines: [
      [N, 'Komiser Halit eşikten içeri bir adım atıyor; yalnızca bir tane. Racon polisi masaya almaz ve o da masaya gelmiyor, eşiğin bir adım içinde duruyor.'],
      ['halit', 'Bir kâğıt bırakacağım. Sigorta şirketinden geldi; bu sabah, faksla. Poliçenin bir sureti. Kimin imzası var, okuyun. Ben okumadım. Rüzgâr getirdi.'],
      [N, 'Komiser kâğıdı en yakın masanın üstüne bırakıp yeniden kapının dışına çıkıyor. Şapkasını takıp termosunu açıyor; görevini yaptı, şimdi çay vakti.']],
      next: 'k5' },

    // ---------- Ezan ----------
    k5: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin', 'tahsin', 'rustem', 'leyla', 'ferit'], lines: [
      [N, 'Şahin Reis paltosunu çıkarıyor. Yedi gün önce bu salona girdiğinde çıkarmamıştı, yirmi yıldır bu salonda hiç çıkarmamıştı. Sandalyesinin arkasına asıyor ve kimse bir şey demiyor; herkes görüyor.'],
      [N, 'Kafeste Cevdet tünekte; kapısı aralık ama çıkmıyor. Başını bir yana yatırmış, masayı izliyor.'],
      [N, 'Cevdet seni görünce başını eğip alnını telin arasından dışarı uzatıyor, bir avuç arar gibi.', 'cevdet_dost'],
      [N, 'Rüstem alçılı kolu göğsünde, dayısının arkasında, iki adamın arasında duruyor. Sana bakıp hafifçe başını sallıyor; anlaşma onun için yerinde, peki senin için de mi?', 'rustem_teklif'],
      [N, 'Rüstem dayısının arkasında. Dün yokuşta elini havada bırakmıştın ve bugün sana bakarken yüzünde öfke değil merak var: ne söyleyecek?', 'rustem_ret2'],
      [N, 'Rüstem dayısının arkasında. Dün elini sıkmış, ama gözlerine bakmıştın; Rüstem bu sabah o gözleri arıyor ve bulamıyor.', 'rustem_oyun2'],
      [N, 'Nejat sahnenin kenarında, elinde Tahsin’in notu: “İki öksürük. On bir saniye.” Tanık olarak geldi; yedi gün önce olacaktı, bu sabah oluyor.', 'nejat_tanik'],
      [N, 'Sözleşme ceketinin iç cebinde. Yedi gün göğsünde taşıdın ve kâğıt artık bir kumaş kadar yumuşak.', 'sozlesme_sende'],
      [N, 'Sözleşme yedi gündür Leyla’nın paltosunun içinde ve Leyla bir elini göğsüne bastırmış.', 'sozlesme_leylada'],
      [N, 'Sözleşme Hilmi’nin koltuğunun altında; yangından yarım saat önce ambardan almıştı. Hilmi kapının yanında, dosyayı bırakmadan duruyor.', 'sozlesme_yerinde'],
      [N, 'Tapu cebinde; kırk bir yıllık, bir mendil kadar yumuşak. Ferit’in sureti ne olursa olsun, bu ondan büyük.', 'tapu_alindi'],
      [N, 'Tapu Leyla’nın paltosunda, sözleşmenin hemen yanında. İki kâğıt: biri yalan, biri kırk bir yıllık bir doğru.', 'tapu_leylada'],
      [N, 'Tahsin’in zarfı hâlâ ceketinde; yedi gün, ve hiç açmadın.', 'tahsin_oyun'],
      [N, 'Leyla’nın gözü sende. Kendi ayaklarının hangi tarafa gideceğini bilmiyor; seninkileri bekliyor.', 'leyla>=4'],
      [N, 'Kapının dışında iskeleden bir martı çığlığı geliyor, sonra sessizlik. Yokuşun başından iskelenin dibine kadar bütün semt aynı anda nefesini tutuyor.'],
      [N, 'Ve ezan başlıyor.'],
      [N, 'Önce yokuşun başındaki minareden, ince ve uzun; sonra iskelenin öbür yakasından, daha kalın ve daha yakın; sonra uzaktan, adaların tarafından bir üçüncüsü. Sesler pencerelerden girip avizenin altında birbirine karışıyor.'],
      [N, 'Avizenin ampulleri ezanın sesiyle hafifçe titriyor gibi ve bir tanesi sönüyor. Nejat elini kaldırıyor, kimse kıpırdamasın diye; ampul yeniden yanıyor. Kırk yıllık kablolar, sahne korkusu.'],
      [N, 'Kimse kıpırdamıyor. Şahin Reis gözlerini kapatıp dudaklarını kıpırdatıyor, Kadir Baba cevizini masaya bırakıp ellerini dizlerinin üstüne koyuyor; ezan okunurken iki adam aynı şeyi yapıyor, tıpkı yirmi yıl önce aynı salonda yaptıkları gibi.'],
      [N, 'Ferit gözlerini kapatmıyor. Masaya, tespihe, kâğıda, sana bakıyor.'],
      ['sahin', 'Ezan okunuyor. Racon belli. Bu masada ya hırsız var ya sen. Tespih masada. Ama tespihi masaya koyan, onu almış olabilir. Söyle: kim aldı? Kanıtınla söyle. Kanıtın yoksa sus. Susarsan seni alırım.'],
      ['kadir', 'Söyle {evlat}. Kim olursa olsun.'],
      [N, 'Kadir Baba’nın cevizi masada kıpırdamadan duruyor. Sözünü kesmeyecek; söz verdi.', 'kadir_soz'],
      [N, 'Pencereden gün ışığının ilk çizgisi girip tespihin tanelerine vuruyor. Yirmi dokuz tane bir an aynı anda yanıyor; içleri bal, kenarları ateş.'],
      [N, 'Masadaki herkes sana bakıyor; Rüstem’in çenesi kıpırdıyor, Tahsin’in parmağı yeleğinin boş zincirinde, Ferit’in kâğıt kayığı tespihin yanında. Ezanın ilk cümlesi bitiyor; ne yapacaksın?']],
      ipucu: 'Gerçeği söylemek için onun bütün halkalarını elinde tutman gerekir; eksik halka, gerçeği bir blöfe çevirir. Masa dışında da yollar var, ama her biri bir şeyi geride bırakır.',
      choices: [
        { t: 'Delilleri tek tek masaya koy', to: 'hesap', set: 'delilleri_koydu', guven: { sahin: +1 } },
        { t: 'Nejat’ı göster: “Şalteri o indirdi. Borcu boğazında.”', to: 'e2', set: 'nejati_gosterdi', guven: { kadir: -1 }, if: '!rustem_teklif' },
        { t: 'Rüstem’le anlaştığın gibi: “Hırsız Nejat.”', to: 'e6', set: 'anlasmayi_tuttu', guven: { kadir: -2 }, if: 'rustem_teklif' },
        { t: 'Hiçbir şey söyleme; masadan kalk, Cevdet’in kafesine yürü', to: 'e3', set: 'kafesi_acti', guven: { sahin: -1 }, if: 'cevdet_dost' },
        { t: 'Masaya arkanı dön; Leyla’nın elini tut ve kapıya yürü', to: 'e5', set: 'leylayla_gitti', guven: { leyla: +1 }, if: 'leyla>=4' }] },

    // ---------- Hesap: kilit deliller ----------
    hesap: { route: [
      ['!delil_vestiyer_defteri', 'eksik'],
      ['!delil_puro_makasi', 'eksik'],
      ['!delil_ambar_sozlesmesi', 'eksik'],
      ['', 'dogru']] },

    dogru: { set: 'gazino', mood: 'safak', on: ['tahsin', 'rustem', 'sahin', 'kadir', 'leyla'], lines: [
      [N, 'Önce imameyi koyuyorsun; yedi gündür ya senin cebindeydi ya Şahin Reis’in mendilinde. Kesik ipin ucu ışığa dönük, kopmamış, tek hamlede kesilmiş; Leyla başını sallıyor: “O ipi ben dizdim. O ip kopmaz.”'],
      [N, 'Sonra makası istiyorsun; masada, Şahin Reis’in cebinde ya da Tahsin’in zincirinde, nerede duruyorsa. Şahin Reis makası ışığa tutuyor ve bıçakların arasındaki bal rengi life uzun süre bakıyor.'],
      [N, 'Sonra vestiyerin defteri geliyor, Saniye Hanım’ın dik harfleriyle: “On dört. Gece yarısını yirmi geçe. Rüstem Bey aldı. Beş dakika sonra geri astı. Yakasını içe kıvırmış.”'],
      [N, 'Sonra sözleşme: Eski Ambar, Mavi Körfez, sahte bir S ve noktasız bir K. Şahitler hanesinde de iki ad.'],
      [N, 'Kâğıdı ceketinin iç cebinden çıkarıp masaya açıyorsun. Göğsünün yedi günlük sıcaklığı hâlâ kâğıtta.', 'sozlesme_sende'],
      [N, 'Leyla sözleşmeyi paltosunun içinden çıkarıp babasının önüne koyuyor. Babasının sahte imzası, babasının önünde.', 'sozlesme_leylada'],
      [N, 'Hilmi yangından yarım saat önce kurtardığı dosyayı koltuğunun altından çıkarıp masaya bırakıyor.', 'sozlesme_yerinde'],
      [N, 'Kadir Baba sözleşmeyi alıp kendi imzasına bakıyor; K harfinin içi boş. Kalemi alıp senedin üstündeki yarım K’yı tamamlıyor ve içine noktasını koyuyor; sonra iki kâğıdı yan yana tutuyor ve salondaki herkes farkı görüyor.'],
      [N, 'Tapuyu da sözleşmenin yanına açıyorsun; kırk bir yıllık kâğıt. Sahip hanesinde tek bir ad var: Mualla. Satılan şey hiç satanların değilmiş ve salonda bir uğultu yükseliyor.', 'delil_asil_tapu'],
      [N, 'Nejat sahnenin kenarından öne çıkıp elindeki kâğıdı Şahin Reis’in önüne koyuyor: “İki öksürük. On bir saniye.” Tahsin’in el yazısı; Nejat bir şey demeden geri çekiliyor.', 'nejat_tanik'],
      [N, 'Tahsin bir şey söylemiyor, söylemesine gerek de kalmadı. Ama ayağa kalkıp ağabeyinin yanında, ayakta, ellerini önünde birleştirip duruyor; söylediği söz bu.', 'tahsin_itirafci'],
      [N, 'Rüstem bir adım geri atıyor. Kadir Baba’nın adamları kıpırdamıyor; yalnızca yerlerinde, Rüstem’in geri adımına yer kalmayacak kadar yakın duruyorlar.'],
      ['rustem', 'Dayı... Dayı, ben... Ambar çürüyordu. Yirmi yıl. Siz konuşmadınız, ambar çürüdü. Biz yalnızca...'],
      ['kadir', 'Sus kuzum.'],
      [N, 'Kafesten bir ses yükseliyor: “Sus kuzum! Sus!” Kimse gülmüyor ve Rüstem susuyor.'],
      [N, 'Ceketinden Tahsin’in zarfını çıkarıp masaya, sözleşmenin yanına bırakıyorsun. “Payım” diyorsun, “ezanda ortada olsun dediniz.” Şahin Reis önce zarfa, sonra kardeşine bakıyor.', 'tahsin_oyun'],
      [N, 'Tahsin gözlüğünü katlayıp masanın üstüne, makasın yanına koyuyor. Gözlüksüz yüzü yaşlı ve çok yorgun.'],
      ['tahsin', 'Hesap ortada ağabey. Ama hesabın hepsi değil.'],
      [N, 'Tahsin başını oyma sandalyeye çeviriyor. Ferit kâğıt kayığını parmaklarının arasında çevirirken hâlâ gülümsüyor; ezanın ikinci cümlesi başlıyor ve zincirin son halkası masanın başında oturuyor.']],
      ipucu: 'Bir zincirin son halkası çoğu zaman masanın dışındadır. Onu masaya çekmek için iki kâğıt lazım: yangından önceki bir rakam ve yangın sabahının bir saati. Biri eksikse halka kayar.',
      choices: [
        { t: 'Ferit’e dön: poliçeyi ve seyir defterini masaya, kâğıt kayığının yanına koy', to: 'ferit_hesap', set: 'ferite_dondu', guven: { sahin: +1 } },
        { t: '“Hesap evin içinde kapandı. Ferit Bey, misafirliğiniz bitti.”', to: 'e7', set: 'feriti_birakti', guven: { kadir: +1 } }] },

    ferit_hesap: { route: [
      ['!delil_sigorta_policesi', 'yarim'],
      ['!delil_seyir_defteri', 'yarim'],
      ['', 'dogru2']] },

    yarim: { set: 'gazino', mood: 'gergin', on: ['ferit', 'kadir', 'sahin'], lines: [
      [N, 'Ferit’in gülümsemesi bir milim genişliyor. Kâğıt kayık iki parmağının arasında, havada; bekliyor.'],
      [N, 'Elini cebine atıyorsun ve bir halkanın eksik olduğunu hissediyorsun; ya yangından altı gün önceki rakam, ya yangın sabahının saati. Biri var, biri yok.'],
      [N, 'Elinde poliçe yok. Taşa yapılan sigortanın rakamını bir tek sen biliyorsun; masada söylersen bir söz olur, o kadar.', '!delil_sigorta_policesi'],
      [N, 'Elinde seyir defteri yok. Beş otuz beşi bir Rüstem gördü, bir sen duydun; masada bir pencere tanıklığı ve bir söz.', '!delil_seyir_defteri'],
      [N, 'Ferit kâğıt kayığını masaya bırakıyor. “Elinizde ne var?” diyor kibarca, “bir halanın gözyaşı, bir yeğenin morluğu, bir yangının kokusu. Bunlar mahkemede ağırlık etmez; masada belki eder. Ama ben masanın misafiri değilim, ev sahibiyim.”'],
      [N, 'Ferit ayağa kalkıp ceketini düzeltiyor ve kimse onu durdurmuyor; racon iki ailenin içini temizler, dışarıdakini değil.']],
      next: 'e7' },

    dogru2: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla'], lines: [
      [N, 'Ezanın ikinci cümlesi salonun tavanında dolaşıyor ve kâğıtları cebinden çıkarırken elin titremiyor. Yedi gün önce bir ayakkabı boyacısıydın; bu sabah bir masada kâğıt açıyorsun.'],
      [N, 'Poliçeyi açıyorsun: Mavi Körfez, Eski Ambar’daki emtia, bir ambar dolusu halının, ipeğin, gümüşün değeri. Tarih yangından altı gün önce; imza, Ferit.'],
      [N, 'Yanına seyir defterinin sayfasını koyuyorsun: “05.35. Eski Ambar İskelesi. Armatör emriyle. 05.48. Ayrılış.” Yedi gün önce, ezan okunurken.'],
      [N, 'Ferit’in kâğıt kayığı iki kâğıdın arasında kalıyor; küçük ve beyaz, bir kâğıt denizinin ortasında.'],
      [N, 'Ferit kâğıtlara bakıp bir süre hiçbir şey söylemiyor, sonra gözleri halasına gidiyor. Saniye Hanım bakışı karşılıyor; kırk bir yıldır kimsenin karşılamadığı bir bakışı.', 'saniye_tanik'],
      [N, 'Ferit’in eli oturağın altına, zarfa, fotoğrafa gidiyor. Çıkarmıyor; yalnızca dokunuyor.', 'sandalye_bakti'],
      ['ferit', 'Babam o gece sabaha kadar ağladı. Dört yaşındaydım. Bir kadın için, bir ambar için, bir kâğıt için. Ben ağlamadım. Kırk bir yıl. Hesap tuttum. Bir kâtip gibi.'],
      [N, 'Kaptan Rıza duvarın dibinde kollarını kavuşturmuş duruyor; kırk yıl önce Kara Cemil’in, sonra Ferit’in kaptanıydı ve bu sabah gemisini iskeleye emirsiz bağladı. Ferit ona bir kere bakıyor ve kaptan gözlerini indirmiyor.', 'kaptan_davet'],
      [N, 'Tahsin başını kaldırıyor ama Ferit ona bakmıyor. Aynı masada iki kâtip; biri hesabını verdi, öbürü vermek üzere.'],
      [N, 'Kapının dışında bir motorun yanaştığı ve iskelenin tahtalarında yavaş, yaşlı adımların yaklaştığı duyuluyor. Kimse dönüp bakmıyor, Kadir Baba bakıyor; ve cevizi elinden düşüyor.', 'masaya_davet'],
      [N, 'Ferit ayağa kalkıyor ve kimse ona dokunmuyor; kapıda Komiser’in gölgesi var. Ferit gözleriyle sana bir soru soruyor, belki babasının sorusu: şimdi ne olacak?']],
      ipucu: 'Zincirin son halkası elinde. Onu polise, aileye ya da kendi geçmişine teslim edebilirsin. Hangisini seçersen seç hesap kapanır; ama nasıl kapandığını bu salon hatırlayacak.',
      choices: [
        { t: 'Kapıyı göster: “Komiser sizi bekliyor Ferit Bey. Kırk yıllık bir kapı.”', to: 'dogru3', set: 'ferit_komisere', guven: { sahin: +1 } },
        { t: 'Saniye Hanım’a dön: “Yeğeninizi siz uğurlayın.”', to: 'dogru3', set: 'ferit_halaya', guven: { leyla: +1 } },
        { t: 'Oyma sandalyenin altındaki zarfı çıkar, Ferit’in avucuna koy: “Babanızın fotoğrafı. Bunu masada bırakmayın.”', to: 'dogru3', set: 'ferit_foto', guven: { kadir: +1 } }] },

    dogru3: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla'], lines: [
      [N, 'Ferit kapıya yürüyor; eşikte Komiser Halit şapkasını çıkarmış bekliyor. Ferit elini uzatıyor, kelepçe için değil, sıkmak için; Komiser sıkıyor ve kırk yıllık bir kapıdan ikisi birlikte çıkıyor.', 'ferit_komisere'],
      [N, 'Saniye Hanım masanın ucundan yeğenine yürüyüp koluna giriyor; kırk bir yıl önce bir fotoğrafta ağabeyinin koluna girdiği gibi. Ferit itiraz etmiyor ve kapıya kadar birlikte yürüyorlar.', 'ferit_halaya'],
      [N, 'Zarfı Ferit’in avucuna koyuyorsun. Ferit açmıyor, açmasına gerek yok; avucunu kapatıyor ve bir an, yalnızca bir an, dört yaşında bir çocuk gibi bakıyor. Sonra kapıya yürüyor.', 'ferit_foto'],
      [N, 'Kâğıt kayık masada kalıyor. Leyla onu iki parmağıyla alıp tespihin yanına, avizenin ışığına koyuyor; bir onarımcının bir eşyayı yerine koyduğu gibi, kırığıyla ve görünür.'],
      [N, 'Oyma sandalye masanın başında, kâğıt kayığın yanında boş kalıyor ve kimse oturmuyor. Nejat gelip sandalyeyi duvara, Mualla Hanım’ın afişinin altına çekiyor.'],
      [N, 'Ezanın son sesi salonun tavanında dağılıyor. Şahin Reis tespihi avucuna alıyor; Kadir Baba elini uzatıp avucunu açıyor, senin cebindeki cevizi istiyor.']],
      next: 'e1' },

    eksik: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'rustem', 'sahin', 'kadir'], lines: [
      [N, 'İmameyi ve kesik ipi koyuyorsun. Sonra bir sonraki halkayı aramak için elini cebine atıyorsun ve orada bir şey olmadığını hatırlıyorsun.'],
      [N, 'Saniye Hanım’ın defterini görmedin. Rüstem’in ceketini aldığını bilen kadın vestiyerde, ama defteri kapalı; söylersen bir sözün olur, kanıtın değil.', '!delil_vestiyer_defteri'],
      [N, 'Tahsin’in makasının içine bakmadın. İpi kesen bıçak bu masada, bir zincirin ucunda ya da bir cebin içinde; ama içinde ne olduğunu yalnızca sanıyorsun, bilmiyorsun.', '!delil_puro_makasi'],
      [N, 'Sözleşme elinde değil; ambarda ne gördüğünü bir sen biliyorsun.', '!delil_ambar_sozlesmesi'],
      [N, 'Masanın üstüne koyduğun şeylere bakıyorsun: bir imame, bir ip, belki bir senet, belki bir kâğıt. Hepsi bir şeyi işaret ediyor, ama hiçbiri bir ad değil.'],
      [N, 'Tahsin bunu görüyor ve gözlüğünün arkasındaki gözleri sakinleşiyor. Purosunu yeniden ağzına alıyor.'],
      ['tahsin', 'Ağabey. Çocuk yorgun. Yedi gün koşturdu. Bir imame, bir ip. İp kesilmiş, tamam. Kim kesti? Bunu söyleyemiyor.'],
      ['rustem', 'Dayı, ben sana söylemiştim. Taneyi cebinde bulduk. Hikâye uyduruyor.'],
      [N, 'Ferit oyma sandalyede kâğıt kayığını bir kere çevirip gülümsüyor. Bir şey söylemesine gerek yok.'],
      [N, 'Şahin Reis yüzüğünü bir kere çeviriyor; bu sabah bunu çok az yaptı ve her yaptığında bir karar verdi.'],
      [N, 'Leyla dudaklarını ısırıyor. Bir şey söylemek istiyor, ama söylerse babasının yüzüne karşı söylemiş olacak; söylemiyor, henüz.'],
      [N, 'Kadir Baba sana bakıyor ve gözleri soruyor: başka bir şey var mı? Şahin Reis bekliyor, ezanın ikinci cümlesi başlıyor ve zamanın yok.'],
      [N, 'Kafeste Cevdet başını yana yatırıp susuyor; kırk yıldır her şeyi söyleyen kuş bu sabah hiçbir şey söylemiyor. Salonda ezandan başka ses yok.'],
      [N, 'Yedi gün önce bu masanın altında Leyla’yla diz dize oturmuştun ve her şey daha basitti: bir ip kesilmişti, kimin kestiğini bulacaktın. Şimdi biliyorsun, ama bilmek yetmiyor.'],
      [N, 'Elinde bir halka eksik. Ya eksik halkayı varmış gibi masaya koyacaksın, ya da elindekilerle duracaksın; ne yapacaksın?']],
      ipucu: 'Blöf, ancak karşındaki sana inanmaya hazırsa tutar. Bu sabah masada kim sana inanmaya hazır, onu düşün.',
      choices: [
        { t: 'Elini ceketinin iç cebine koy, bekle: “Eksik kâğıt burada. Göstermemi ister misin Tahsin Bey?”', to: 'blof_yon', set: 'son_blof', guven: { kadir: +1 } },
        { t: 'Ellerini masaya koy: “Elimde bu kadar var. Gerisini racon bilir.”', to: 'e2', set: 'teslim_oldu', guven: { sahin: +1 } }] },

    blof_yon: { route: [
      ['blofcu', 'e4'],
      ['sahin>=3', 'e4'],
      ['', 'e2']] },

    // ---------- Sonlar ----------
    ...sonlar
  }
};
