import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Barış Masası · Bölüm 10: "Ezan" (sezon finali)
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
    k1: { set: 'gazino', bolum: 'Bölüm 10 · Ezan', mood: 'gece', on: ['kadir', 'sahin', 'leyla', 'ferit', 'tahsin', 'rustem'], lines: [
      [N, 'Yedi gün önce bu salonda bir tespih kayboldu. Bu sabah, ezan okunurken, bu salonda üç kişinin adı söylenecek: bir hırsız, bir hilekâr, bir ev sahibi.'],
      [N, 'Ve o adları söyleyecek olan sensin. Elinde ne varsa, onunla.'],
      [N, 'Ezana bir saat. Avizenin bütün ampulleri yanıyor. Masalar çevrilmiş, sandalyeler dizilmiş; ama yalnızca ortadaki masa kurulu. Beyaz örtü, iki sürahi, bir hokka mürekkep, yarım K harfli senet.'],
      [N, 'Masanın başında oyma maun sandalye. Ferit oturuyor. Krem rengi takım. Önünde bir kâğıt, yüzü yukarı. Parmakları bir kâğıt kayık katlıyor; yavaş, sabırlı.'],
      [N, 'Masa avizenin tam altında. Bir karış. Gece Nejat’la sen çektin. Ferit’in adamları sabah dörtte düzeltmedi. Kadir Baba’nın sandalyesi kapıya dönük.', 'masayi_duzeltti'],
      [N, 'Masa avizenin altından bir karış kaymış. Kadir Baba’nın sandalyesi sırtı kapıya dönük duruyor. Kadir Baba içeri girince sandalyeye bakıyor, sonra kendi eliyle çevirip oturuyor. Ferit gülümsüyor.', '!masayi_duzeltti'],
      [N, 'Ferit’in sandalyesinin oturağının altında, raptiyeyle tutturulmuş bir zarf. İçinde genç bir Mualla. Bunu salonda bir tek sen biliyorsun.', 'sandalye_bakti'],
      [N, 'Dışarıda semt uyanık. Bütün pencereler aralık, bütün kapı eşiklerinde biri. Fırıncı çırağı yokuşun ortasında tepsisiyle durmuş; kimse simit almıyor, kimse simit istemiyor. Herkes gazinonun kapısına bakıyor.'],
      [N, 'Kapı açılıyor. Kadir Baba. Şapkası elinde, paltosu düğmeli. Arkasında Hilmi ve iki adam. Rüstem dayısının arkasında; kolu askıda, yüzünde sararmış morluk.'],
      [N, 'Sonra Şahin Reis. Paltosu sırtında, hiç çıkarmayacak. Arkasında Tahsin; gözlüğü takılı, yeleğinin zinciri boş ya da makaslı. Ve Leyla. Siyah palto, kulaklarında iki küpe.'],
      [N, 'Şahin Reis ile Tahsin aynı anda masaya yürüyor. Yan yana. Şahin Reis sandalyesini çekip oturuyor; Tahsin’in sandalyesini bir karış geri değil, kendi sandalyesinin yanına çekiyor.', 'kardes_yan_yana'],
      [N, 'Saniye Hanım vestiyerin önünde. Kareli defter göğsünde. Kırk bir yıldır tezgâhın arkasında durdu; bu sabah tezgâhın önünde, masanın ucunda.', 'saniye_tanik'],
      [N, 'Saniye Hanım vestiyerin arkasında. Dün yeğenini aramıştı; Ferit akşam gelmedi. Saniye Hanım bekledi. Ferit’in gelmemesi de bir cevaptı.', 'saniye_tuzak'],
      [N, 'Vestiyerin ışığı yanık ama tezgâhta kimse yok. Saniye Hanım adada. Defteri tezgâhın üstünde, kalemi yanında; bir kere de başkası yazsın diye.', 'saniye_kaldi'],
      [N, 'Kapının önünde, dışarıda, fötr şapkalı bir adam. Termosu koltuğunun altında. İçeri girmiyor. Kapıda duruyor. Komiser Halit.', 'halit_davet'],
      [N, 'Nejat sahnenin kenarında, pikabın başında. Kafeste Cevdet. Kapısı kapalı ama mandal yukarıda değil; biri açık bırakmış.'],
      [N, 'Kadir Baba’nın arkasında senin yerin. On iki yıldır olduğu gibi. Ama bu sabah bütün salon seni orada görüyor.', 'kadir_arkasi'],
      [N, 'İki reisin arasında boş bir sandalye. Senin için. Ortada. Kimsenin tarafında değil.', 'ortada'],
      [N, 'Masanın kenarında, Leyla’nın yanında boş bir sandalye. Leyla oturmadan önce sana bakıyor. Sandalyeyi senin için çekiyor.', 'leyla_yaninda'],
      [N, 'Kimse oturmadan önce bir an duruyor. İki aile, bir yabancı, bir boş sandalye. Yedi gün önce bu masaya oturulurken kimse kimseye bakmamıştı. Bu sabah herkes herkese bakıyor.'],
      [N, 'Masanın ortasında lacivert mendilin yeri boş. Tespih nerede?'],
      [N, 'Tespih on bir numaralı askıda, mendile sarılı. Saniye Hanım’ın defterinde emanet. Askıdan kim indirecek?', 'tespih_vestiyerde'],
      [N, 'Tespih Şahin Reis’in göğsünde. Paltosunun iç cebinde, mendile düğümlü. Yedi gün. Kim çıkaracak?', 'tespih_sahinde'],
      [N, 'Tespih senin boynunda. Yedi gündür. Kehribar tenin kadar ılık. Kim çıkaracak?', 'tespih_boynunda'],
      ['ferit', 'Şahidiniz nerede? Babanızın dediği gibi, bu tespih masadaysa bu masada yalan konuşulmaz. Koyun onu masaya. Bakalım kim yalan konuşacak.']],
      ipucu: 'Bir şahidi masaya kimin koyduğu, onun kime şahitlik edeceğini belirler. Sen koyarsan sözün; reis koyarsa raconun; torun koyarsa ailenin.',
      choices: [
        { t: 'Tespihi sen koy: kendi elinle, lacivert mendilin üstüne', to: 'k1r', set: 'tespihi_koydu', guven: { kadir: +1 } },
        { t: '“Şahin Reis koysun. Şahit onların şahidi.”', to: 'k1r', set: 'sahin_koydu', guven: { sahin: +1 } },
        { t: '“Leyla koysun. Düğümleri o attı.”', to: 'k1r', set: 'leyla_koydu', guven: { leyla: +1 } }] },

    k1r: { set: 'gazino', mood: 'gece', on: ['kadir', 'sahin', 'leyla', 'ferit'], lines: [
      [N, 'Tespihi alıyorsun. Mendili açıyorsun. Yirmi dokuz tane, bal rengi ipek, kesik uç, Leyla’nın düğümleri. Masanın ortasına koyuyorsun. Avizenin ışığında taneler içten yanıyor.', 'tespihi_koydu'],
      [N, 'Kadir Baba cevizini bir kere döndürüyor. Sağ kolunun eli masada. On iki yıldır ilk kez.', 'tespihi_koydu'],
      [N, 'Şahin Reis tespihi kendi eliyle masaya koyuyor. Babasının tespihi. Yirmi dokuz tane. Elini çekmeden önce bir tanesine dokunuyor; parmakları bir an orada kalıyor.', 'sahin_koydu'],
      [N, 'Leyla tespihi alıp masaya koyuyor. Kendi düğümleri. Kesik ucu ışığa dönük. Elini çekerken parmakları senin parmaklarına değiyor; masanın üstünde, herkesin önünde.', 'leyla_koydu'],
      [N, 'Ferit tespihe bakıyor. Bir şey düşünüyor; kırk bir yıl önce bu tespihin babasının masasında ortaya konduğu geceyi. Kâğıt kayığı bir an elinde duruyor.'],
      [N, 'Cevdet kafesinde tüylerini kabartıyor. Tespihi görünce başını eğiyor; bir şey hatırlar gibi. Karnişteki yuvasından inen tespih, yedi gün sonra yine aynı salonda, bu sefer ışıkta.'],
      [N, 'Leyla masadan kalkıp salonun büyük penceresine yürüyor. Sırtı salona dönük. Gökyüzü deniz tarafında morarmaya başlamış. Kadir Baba sana dönüyor.'],
      ['kadir', 'Yukarı gel {evlat}. Beş dakika. Ezandan önce.']],
      next: 'k2' },

    // ---------- Üst kat: Kadir Baba ----------
    k2: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Üst kat. Yeşil çuha, iskambil destesi, sallanan lamba. Duvarda fotoğraf: Mualla sahnede, Hüsnü ön masada, genç Kadir arka masada.'],
      [N, 'Masanın üstünde iskambil destesi. Yedi gün önce Tahsin’in köşelerini hizalayarak dizdiği deste. En üstteki kâğıt kapalı. Kadir Baba onu çevirmiyor; bu sabah hiçbir kâğıdı çevirmeyecek.'],
      [N, 'Kadir Baba fotoğrafın önünde duruyor. Uzun süre bakıyor. Sonra elini kaldırıp camın üstünden, arka masadaki genç adamın yüzüne dokunuyor.'],
      ['kadir', 'Yedi gün önce sana dedim ki, bu yedi günde herkes sana yalan söyleyecek. Ben de söyleyeceğim belki. Söyledim. Kırk bir yıllık bir yalanı. Sen onu buldun.'],
      [N, 'Mualla Hanım’ın adını dün sofrada sen söylemiştin. Kadir Baba bu sabah fotoğrafa bakarken dudaklarında o ad var; söylemiyor.', 'muallayi_soyledi'],
      [N, 'Mualla Hanım’a Kadir Baba’nın cevizlerinden birini bırakmıştın. Kadir Baba bunu bilmiyor. Ama cebinde tek ceviz çeviriyor ve senin cebine bakmıyor.', 'ceviz_verdi'],
      [N, 'Yangın yerinde ona “haklıydın” demiştin. Kadir Baba bu sabah o kelimeyi geri veriyor: “Haklıydın. Beni bulmakta.”', 'kadire_hak'],
      [N, 'Kadir Baba fotoğraftan dönüyor. Yüzü lambanın altında. Yedi günde on yaş yaşlanmış; ya da on yaş gençleşmiş. Hangisi olduğunu bu ışıkta ayıramıyorsun.'],
      ['kadir', 'Aşağıda ne söylersen söyle, ben arkanda olacağım. Bu sefer ben. On iki yıl sen benim arkamda durdun.'],
      ['kadir', 'Bir şey iste benden. Son kez. Ezandan sonra ya bir reis olacağım ya bir emekli. İkisi de bir şey vermez.'],
      [N, 'Belinin arkasında tabanca. Yedi gündür. Kadir Baba görüyor. Elini uzatıyor; avucu açık.', 'silahli'],
      [N, 'Kadir Baba cevizini çuhanın üstüne koyuyor. Bekliyor. Ne isteyeceksin?']],
      ipucu: 'Bir adamın son isteği, senin ondan ne istediğinle cevaplanır. Bir söz, bir eşya ya da bir yük: üçü de ezanda masada başka bir yerde durmanı sağlar.',
      choices: [
        { t: '“Masada ne söylersem söyleyeyim, sözümü kesme Baba. Kimse kesmesin.”', to: 'k2r', set: 'kadir_soz', guven: { kadir: +1 } },
        { t: 'Tabancayı ya da elindeki her şeyi çuhaya bırak: “Ben silahsız oturacağım. Sen de.”', to: 'k2r', set: 'silah_birakti', guven: { sahin: +1 } },
        { t: '“Mualla Hanım’a bir kere, yalnızca bir kere gel de. Ezandan sonra.”', to: 'k2r', set: 'kadir_mualla', guven: { leyla: +1 } }] },

    k2r: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba başını sallıyor. “Kimse” diyor. “Şahin bile. Söz.” Cevizini cebine koyuyor. “Bu ceviz sesini kesersem bil ki söz bozuldu. Kesmeyeceğim.”', 'kadir_soz'],
      [N, 'Tabancayı çuhanın üstüne bırakıyorsun. Kadir Baba bakıyor. Sonra kendi paltosunun cebinden bir şey çıkarıp yanına koyuyor: eski, küçük bir çakı. “Kırk bir yıldır cebimde” diyor. “Hiç açmadım. Yine de cebimdeydi.”', 'silah_birakti'],
      [N, 'Ellerinde hiçbir şey yok. Kadir Baba’nın ellerinde hiçbir şey yok. Yalnızca iki ceviz, biri onda, biri sende. Yine de ellerinizi masanın altında değil, üstünde tutacaksınız.', 'silah_birakti'],
      [N, 'Kadir Baba’nın yüzünde bir şey kırılıyor. Kırk bir yıl. Fotoğrafa bakıyor. “Gelirim” diyor. Kısa. Sonra bir şey daha: “Yürüyemezsem sen kolumdan tutarsın.”', 'kadir_mualla'],
      [N, 'Kapıdan çıkmadan önce Kadir Baba lambanın zincirini çekip ışığı söndürüyor. Oda karanlıkta kalıyor; yalnızca yeşil çuha pencereden gelen morumsu ışıkta. Kırk bir yıl önceki masa, bu sabah boş.'],
      [N, 'Merdivenden iniyorsunuz. Kadir Baba önde, sen arkada. Son basamakta duruyor; elini omzuna koyuyor. Ağır, sıcak. Sonra salona giriyor.']],
      next: 'k3' },

    // ---------- Salonun penceresi: Leyla ----------
    k3: { set: 'gazino', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla pencerenin önünde. Yedi gün önce de buradaydı; bir sabah ezanından önce, küpesini avucunda tutarak. Bu sabah küpeler kulaklarında.'],
      [N, 'Yanına geçiyorsun. İkiniz de denize bakıyorsunuz. Eski Ambar’ın yanık duvarları aydınlanan gökyüzüne karşı simsiyah. İskelede Beyaz Körfez, bütün ışıkları yanık.'],
      [N, 'Yedi gün önce bu pencerede küpesini kulağına sen takmıştın. Leyla şimdi aynı küpeye dokunuyor; Mualla Hanım’ın küpesine.', 'kupe_takti'],
      [N, 'Kumru’da, gün batarken, onu öpmüştün. Leyla bu sabah sana bakarken yüzünde o güneş var.', 'opucuk'],
      [N, 'Dün gece ona kal demiştin. Leyla’nın paltosunun cebinden bir vapur biletinin ucu görünüyor. Yırtılmamış. Henüz.', 'kal_dedi'],
      [N, 'Dün gece ona gitmek istiyorsan git demiştin. Leyla’nın elinde öğle vapurunun bileti. Parmakları biletin kenarını kıvırıp duruyor.', 'git_dedi'],
      [N, 'Dün gece ona ilk motoru söylemiştin. İkiniz. Leyla bu sabah pencereden iskeleye bakarken motorları sayıyor. Üç tane. Biri yakıtını almış.', 'birlikte_gidelim'],
      [N, 'Leyla’nın camdaki nefesi buğu yapıyor. Parmağıyla buğunun üstüne bir şey çiziyor; bir dümen değil, bir kayık değil. İki küçük daire, yan yana. İki ceviz. Sonra eliyle siliyor.'],
      ['leyla', 'Yedi gün önce sana sormuştum. Annemin küpesi bir kuşun yuvasında bekledi, dedemin tespihi bir gece. Bu bir şey mi demek diye. Şimdi biliyorum. Kaybolan şeyler bekler. Biri onları bulana kadar.'],
      ['leyla', 'Ezan on beş dakika sonra. Ne söyleyeceksin aşağıda? Söyleme. Ben de duyayım istiyorum, herkesle birlikte. İlk ben değil bu sefer. Herkesle birlikte.'],
      [N, 'Leyla’nın kulağındaki küpe pencerenin ışığında bir an yanıyor. Mualla Hanım’ın kulağında kırk bir yıl önce yandığı gibi. Leyla bunu bilmiyor; sen biliyorsun.'],
      [N, 'Masadan Kadir Baba’nın sesi: “{evlat}. Vakit.” Şahin Reis’in sesi: “Leyla.” İki ses, iki taraftan, aynı anda. Yedi gün önceki gibi.'],
      [N, 'İskelede Beyaz Körfez’in bacasından ince bir duman çıkıyor. Makineyi ısıtıyorlar. Kaptan emir bekliyor ya da beklemiyor; bu mesafeden anlaşılmıyor.'],
      [N, 'Leyla’nın eli pervazda. Senin elin yanında. Aralarında bir parmak boşluk. Yedi gün önce kimse kapatmamıştı. Ne yapacaksın?']],
      ipucu: 'Bu boşluk yedi gün önce de vardı. Şimdi onu kapatmak, açık bırakmak ya da üstüne bir söz koymak: ezan okunduğunda Leyla’nın ayaklarının nereye gideceğini belirler.',
      choices: [
        { t: 'Boşluğu kapat; elini onun elinin üstüne koy, sonra masaya yürü', to: 'k4', set: 'bosluk_kapandi', guven: { leyla: +1 } },
        { t: '“Ezandan sonra. Ne olursa olsun. Masadan kalktığımda ilk sana bakacağım.”', to: 'k4', set: 'ezandan_sonra', guven: { leyla: +1, kadir: -1 } },
        { t: 'Boşluğu bırak; “Masada iki ayrı taraftayız Leyla. Bir saat daha.”', to: 'k4', set: 'bosluk_kaldi', guven: { kadir: +1, sahin: +1 } }] },

    // ---------- Masa: Ferit'in suçlaması ----------
    k4: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla', 'tahsin', 'rustem'], lines: [
      [N, 'Elini onun elinin üstüne koyuyorsun. Bir saniye. Leyla kıpırdamıyor. Sonra ikiniz aynı anda masaya dönüyorsunuz.', 'bosluk_kapandi'],
      [N, 'Leyla başını sallıyor. “İlk bana” diyor. “Bunu tutarım.” Ve babasının yanına yürüyor; arkasına bakmadan ama yavaş.', 'ezandan_sonra'],
      [N, 'Leyla elini pervazdan çekiyor. “Bir saat” diyor. “Yedi gün dayandım, bir saat daha dayanırım.” Babasının yanına yürüyor.', 'bosluk_kaldi'],
      [N, 'Garsonlardan biri sürahilerin suyunu tazeliyor. Elleri titriyor; sürahinin ağzı kadehin kenarına bir kere çarpıyor. Şahin Reis kadehini kendisi dolduruyor. Kadir Baba’nınkini de.'],
      [N, 'Herkes yerinde. Ferit oyma sandalyede, masanın başında. Kadir Baba bir uçta, Şahin Reis öbür uçta. Tespih ortada. Ferit kâğıt kayığını bitiriyor, tespihin yanına koyuyor.'],
      [N, 'Rüstem dayısının arkasında, nane şekeri yok bu sabah. Dişlerinin arasında bir şey çatırdatmak istiyor gibi çenesini sıkıyor. Tahsin yeleğinin cebinden bir puro çıkarıyor; ısırmıyor, masanın üstüne koyuyor.'],
      [N, 'Ferit’in önündeki kâğıdı alıp masanın ortasına, tespihin öbür yanına bırakıyor. Yüzü yukarı.'],
      [N, 'Maça kızı. Senin vapurda onun avucuna bıraktığın kâğıt. Kırk bir yıllık çentik, avizenin ışığında.', 'karti_verdi'],
      [N, 'Bir kupa ikilisi. Yirmi yıl önce bu salonda Kadir Baba’nın yüzüne fırlatılan kâğıdın eşi. Maça kızı senin cebinde; Ferit onu alamadı.', '!karti_verdi'],
      ['ferit', 'Kırk bir yıl önce bu masada babam bir kâğıt oyununda her şeyini kaybetti. Bir gazinoyu, bir ambarı, bir kadını. Kâğıt işaretliydi. Kimin tırnağıyla? Kadir Bey’in.'],
      ['ferit', 'Bu masa hileyle kuruldu. Barışınız hileyle başlayan bir kavganın barışı. Racon der ki hilekâr masadan kalkar. Kadir Bey, kalkın.'],
      [N, 'Ferit bunu söylerken sesi hiç yükselmiyor. Bir vapur tarifesi okur gibi. Kırk bir yıl önce, dört yaşında bir çocuk, bu salonun dibinde babasının elini tutuyordu. Şimdi o salonun başında oturuyor.'],
      [N, 'Salonda bir uğultu. Şahin Reis’in adamları birbirine bakıyor. Kadir Baba’nın adamları birbirine bakıyor. Kadir Baba kıpırdamıyor. Cevizi avucunda; dönmüyor, durmuyor da.'],
      [N, 'Kadir Baba’ya masada sözünü kesmemesini söylemiştin. Kadir Baba sana bakıyor. Bekliyor. Söz senin.', 'kadir_soz'],
      [N, 'Ferit’e vapurda dört gün düşüneyim demiştin. Ferit şimdi sana dönüyor. Gülümsüyor. Cevabını bekliyor; senin ağzından Kadir Baba’nın adını.', 'ferit_blof'],
      [N, 'Ferit kırk bir yıllık bir hileyi masaya koydu. Doğru. Kadir Baba kâğıdı işaretledi. Ne söyleyeceksin?']],
      ipucu: 'Bir doğruyu inkâr edemezsin; ama onun hangi doğruyla birlikte söyleneceğini seçebilirsin. Hilenin nedenini söylemek, hilenin sahibini konuşturmak ya da hilenin eşini göstermek.',
      choices: [
        { t: '“Doğru. Kadir Baba kâğıdı işaretledi. Babanızın işaretli destesinin üstüne. Bir kadını kurtarmak için.”', to: 'k4r', set: 'hile_nedeni', guven: { sahin: +1 } },
        { t: 'Kadir Baba’ya dön: “Baba. Sen söyle. Kırk bir yıl sonra kendi ağzından.”', to: 'k4r', set: 'kadir_konustu', guven: { kadir: +1 } },
        { t: 'Masaya dön: “Kırk bir yıl önce bu masada bir kâğıt kaybedildi. Bu sabah bir tespih kayboldu. Önce tespih.”', to: 'k4r', set: 'once_tespih', guven: { leyla: +1 } }] },

    k4r: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin'], lines: [
      [N, 'Salon susuyor. Ferit’in gülümsemesi yerinde ama elleri masanın üstünde kıpırdamıyor. “Kurtarmak” diyor. “Babam da onu kurtardığını sanıyordu. Bir sözleşmeyle.”', 'hile_nedeni'],
      [N, 'Şahin Reis yüzüğünü bir kere çeviriyor. Yirmi yıl önce bu masada aynı soruyu sormuştu; neden. Cevap şimdi, karşı tarafın sağ kolunun ağzından, masanın ortasında.', 'hile_nedeni'],
      [N, 'Kadir Baba ayağa kalkmıyor. Oturduğu yerden konuşuyor. Sesi alçak; masanın öbür ucuna ancak varıyor. “Yaptım” diyor. “Yaptım. Babanızın destesi işaretliydi. Ben onun işaretinin üstüne kendi işaretimi koydum. Mualla o sabah satılacaktı. Satılmadı.”', 'kadir_konustu'],
      [N, 'Ferit’in parmakları masanın kenarında bir an duruyor. Babasının destesi. İşaretli. Bunu bilmiyordu. Ya da biliyordu ve kırk bir yıl unuttu.', 'kadir_konustu'],
      [N, 'Ferit sana bakıyor. “Önce tespih” diyor. Gülümsüyor. “Peki. Önce tespih. Ezanın tadını kaçırmayalım.” Kâğıt kayığı tespihin yanından alıp önüne çekiyor.', 'once_tespih'],
      [N, 'Kapının önündeki gölge bir adım yaklaşıyor. Komiser Halit eşikte. İçeri girmiyor. Ama şapkasını çıkarıyor.', 'halit_davet'],
      [N, 'Yokuşun başındaki minarede ışık yanıyor. Müezzin mikrofonu deniyor. Cızırtı. Şahin Reis elini kaldırıyor.'],
      ['sahin', 'Ezandan önce bu masaya söyleyecek sözü olan varsa, şimdi söylesin. Ezan okununca tek söz kalır.']],
      route: [['saniye_tanik', 'w1'], ['', 'w2r']] },

    // ---------- Tanıklar ----------
    w1: { set: 'gazino', mood: 'safak', on: ['saniye'], delil: 'vestiyer_defteri', lines: [
      [N, 'Saniye Hanım masanın ucundan bir adım öne çıkıyor. Kırk bir yıldır tezgâhın önüne bir adım atmamış bir kadın.'],
      ['saniye', 'Benim bir sözüm var. Kısa. Ben Saniye. Kara Cemil’in kız kardeşi. Ferit benim yeğenim. Mahzenin anahtarını onun adamına ben verdim. Bilmeden.'],
      [N, 'Ferit halasına bakıyor. İlk kez gülümsemiyor. Saniye Hanım ona bakmıyor; masaya bakıyor.'],
      [N, 'Salonun dibinde Kadir Baba başını kaldırıyor. Kırk bir yıl her sabah ona günaydın diyen kadın. Bir şey söylemiyor. Ama cevizini, bu sabah ilk kez, bir kere döndürüyor; bir selam gibi.'],
      [N, 'Saniye Hanım defterini masaya koyuyor. Barış gecesinin sayfası açık. “Defter söyler” diyor. “Ben söylemem. Ama bu sabah ben de söylüyorum.”']],
      next: 'w2r' },

    w2r: { route: [['kaptan_davet', 'w2'], ['', 'w3r']] },
    w2: { set: 'gazino', mood: 'safak', on: ['ferit'], delil: 'seyir_defteri', lines: [
      [N, 'Kapıda beyaz bıyıklı bir adam. Kaptan Rıza. Koltuğunun altında deri bir defter. Komiser ona yol veriyor ya da kapıda kimse yok; kaptan içeri giriyor.'],
      [N, 'Kaptan defteri masaya, Ferit’in kâğıt kayığının yanına bırakıyor. Açık sayfa: “05.35. Eski Ambar İskelesi. Armatör emriyle.” Ferit deftere bakıyor. Sonra kaptana. Kaptan bakışı karşılıyor.'],
      [N, '“Emirsiz yanaştım bu sabah” diyor kaptan. “Gemi iskelede. Kimse demir almıyor.” Sonra geri çekilip duvara yaslanıyor.']],
      next: 'w3r' },

    w3r: { route: [['tahsin_itirafci', 'w3'], ['', 'w4r']] },
    w3: { set: 'gazino', mood: 'safak', on: ['tahsin', 'sahin'], delil: 'puro_makasi', lines: [
      [N, 'Tahsin ayağa kalkıyor. Gözlüğünü çıkarıyor. Masanın üstüne, tespihin yanına koyuyor. Sonra makasını; zincirinden ya da ağabeyinin cebinden, fark etmez. Makas masada.'],
      ['tahsin', 'Kırk yıl başkalarının sözünü yazdım. Bu sabah kendi sözümü söyleyeceğim. Ezanda. Yazmayacağım. Söyleyeceğim.'],
      [N, 'Şahin Reis kardeşine bakıyor. Bir şey demiyor. Ama sandalyesini bir karış ona yaklaştırıyor.']],
      next: 'w4r' },

    w4r: { route: [['halit_davet', 'w4'], ['', 'k5']] },
    w4: { set: 'gazino', mood: 'safak', on: ['halit'], delil: 'sigorta_policesi', lines: [
      [N, 'Komiser Halit eşikten içeri bir adım atıyor. Bir tek. Racon polisi masaya almaz; o da masaya gelmiyor. Eşiğin bir adım içinde duruyor.'],
      ['halit', 'Bir kâğıt bırakacağım. Sigorta şirketinden geldi; bu sabah, faksla. Poliçenin bir sureti. Kimin imzası var, okuyun. Ben okumadım. Rüzgâr getirdi.'],
      [N, 'Komiser kâğıdı en yakın masanın üstüne bırakıp yeniden kapının dışına çıkıyor. Şapkasını takıyor. Termosunu açıyor.']],
      next: 'k5' },

    // ---------- Ezan ----------
    k5: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin', 'tahsin', 'rustem', 'leyla', 'ferit'], lines: [
      [N, 'Şahin Reis paltosunu çıkarıyor. Yedi gün önce bu salona girdiğinde çıkarmamıştı; yirmi yıldır bu salonda hiç çıkarmamıştı. Sandalyesinin arkasına asıyor. Kimse bir şey demiyor. Herkes görüyor.'],
      [N, 'Kafeste Cevdet tünekte. Kapısı aralık ama çıkmıyor. Başını bir yana yatırmış, masayı izliyor.'],
      [N, 'Cevdet seni görünce başını eğiyor. Alnını telin arasından dışarı uzatıyor; bir avuç arar gibi.', 'cevdet_dost'],
      [N, 'Rüstem dayısının arkasında, iki adamın arasında. Alçılı kolu göğsünde. Sana bakıyor ve hafifçe başını sallıyor. Anlaşma yerinde. Senin için de mi?', 'rustem_teklif'],
      [N, 'Rüstem dayısının arkasında. Dün yokuşta elini havada bırakmıştın. Bugün sana bakarken yüzünde bir öfke değil, bir merak var: ne söyleyecek?', 'rustem_ret2'],
      [N, 'Rüstem dayısının arkasında. Dün elini sıkmıştın ama gözlerine bakarak. Rüstem bu sabah o gözleri arıyor. Bulamıyor.', 'rustem_oyun2'],
      [N, 'Nejat sahnenin kenarında, elinde Tahsin’in notu. “İki öksürük. On bir saniye.” Tanık olarak geldi; yedi gün önce olacaktı, bu sabah oluyor.', 'nejat_tanik'],
      [N, 'Ceketinin iç cebinde sözleşme. Yedi gün göğsünde taşıdın. Kâğıt artık bir kumaş gibi yumuşak.', 'sozlesme_sende'],
      [N, 'Leyla’nın paltosunun içinde sözleşme. Yedi gün. Leyla bir elini göğsüne bastırmış.', 'sozlesme_leylada'],
      [N, 'Sözleşme Hilmi’nin koltuğunun altında. Yangından yarım saat önce ambardan almıştı. Hilmi şimdi kapının yanında, dosyayı bırakmadan.', 'sozlesme_yerinde'],
      [N, 'Tapu cebinde. Kırk bir yıllık, bir mendil kadar yumuşak. Ferit’in sureti neyse, bu ondan büyük.', 'tapu_alindi'],
      [N, 'Tapu Leyla’nın paltosunda. Sözleşmenin hemen yanında. İki kâğıt; biri yalan, biri kırk bir yıllık doğru.', 'tapu_leylada'],
      [N, 'Ceketinde Tahsin’in zarfı hâlâ duruyor. Yedi gün. Hiç açmadın.', 'tahsin_oyun'],
      [N, 'Leyla’nın gözü sende. Kendi ayaklarının hangi tarafa gideceğini bilmiyor; seninkileri bekliyor.', 'leyla>=4'],
      [N, 'Kapının dışında iskeleden bir martı çığlığı. Sonra sessizlik. Bütün semt aynı anda nefesini tutuyor; yokuşun başından iskelenin dibine kadar.'],
      [N, 'Ve ezan başlıyor.'],
      [N, 'Önce yokuşun başındaki minareden, ince ve uzun. Sonra iskelenin öbür yakasından, daha kalın, daha yakın. Sonra bir üçüncüsü, uzaktan; adaların tarafından. Sesler pencerelerden girip avizenin altında birbirine karışıyor.'],
      [N, 'Avizenin ampulleri ezanın sesiyle hafifçe titriyor gibi. Bir ampul sönüyor. Nejat elini havaya kaldırıyor; kimse kıpırdamasın. Ampul yeniden yanıyor. Kırk yıllık kablolar.'],
      [N, 'Kimse kıpırdamıyor. Şahin Reis gözlerini kapatıyor; dudakları kıpırdıyor. Kadir Baba cevizini masaya bırakıyor, ellerini dizlerinin üstüne koyuyor. Ezan okunurken iki adam aynı şeyi yapıyor; yirmi yıl önce de yapmışlardı, aynı salonda.'],
      [N, 'Ferit gözlerini kapatmıyor. Masaya bakıyor. Tespihe. Kâğıda. Sana.'],
      ['sahin', 'Ezan okunuyor. Racon belli. Bu masada ya hırsız var ya sen. Tespih masada. Ama tespihi masaya koyan, onu almış olabilir. Söyle: kim aldı? Kanıtınla söyle. Kanıtın yoksa sus. Susarsan seni alırım.'],
      ['kadir', 'Söyle {evlat}. Kim olursa olsun.'],
      [N, 'Kadir Baba’nın cevizi masada, kıpırdamadan. Sözünü kesmeyecek. Söz verdi.', 'kadir_soz'],
      [N, 'Pencereden gün ışığının ilk çizgisi giriyor. Tespihin tanelerine vuruyor. Yirmi dokuz tane bir an aynı anda yanıyor; içleri bal, kenarları ateş.'],
      [N, 'Masadaki herkes sana bakıyor. Rüstem’in çenesi kıpırdıyor. Tahsin’in parmağı yeleğinin boş zincirinde. Ferit’in kâğıt kayığı tespihin yanında. Ezanın ilk cümlesi bitiyor. Ne yapacaksın?']],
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
      [N, 'Önce imameyi koyuyorsun. Yedi gündür cebinde ya da Şahin Reis’in mendilinde. Kesik ipin ucu ışığa dönük. Kopmamış; tek hamlede kesilmiş. Leyla başını sallıyor: “O ipi ben dizdim. O ip kopmaz.”'],
      [N, 'Sonra makası istiyorsun. Makas ya masada, ya Şahin Reis’in cebinde, ya Tahsin’in zincirinde. Şahin Reis makası ışığa tutuyor. Bıçakların arasında bal rengi lif. Uzun süre bakıyor.'],
      [N, 'Sonra vestiyerin defterini. Saniye Hanım’ın dik harfleri: “On dört. Gece yarısını yirmi geçe. Rüstem Bey aldı. Beş dakika sonra geri astı. Yakasını içe kıvırmış.”'],
      [N, 'Sonra sözleşme. Eski Ambar, Mavi Körfez, sahte bir S, noktasız bir K. Şahitler hanesinde iki ad.'],
      [N, 'Kâğıdı ceketinin iç cebinden çıkarıp masaya açıyorsun. Göğsünün yedi günlük sıcaklığı hâlâ kâğıtta.', 'sozlesme_sende'],
      [N, 'Leyla paltosunun içinden çıkarıp babasının önüne koyuyor. Babasının sahte imzası babasının önünde.', 'sozlesme_leylada'],
      [N, 'Hilmi dosyayı koltuğunun altından çıkarıp masaya bırakıyor. Yangından yarım saat önce kurtardığı dosya.', 'sozlesme_yerinde'],
      [N, 'Kadir Baba sözleşmeyi alıyor. Kendi imzasına bakıyor. K harfinin içi boş. Kalemi alıp senedin üstündeki yarım K’yı tamamlıyor; içine noktasını koyuyor. Sonra iki kâğıdı yan yana tutuyor. Salondaki herkes farkı görüyor.'],
      [N, 'Tapuyu da açıyorsun. Kırk bir yıllık kâğıt, sözleşmenin yanında. Sahip hanesinde tek bir ad: Mualla. Satılan şey hiç satanların değilmiş. Salonda bir uğultu.', 'delil_asil_tapu'],
      [N, 'Nejat sahnenin kenarından öne çıkıyor. Elindeki kâğıdı Şahin Reis’in önüne koyuyor. “İki öksürük. On bir saniye.” Tahsin’in el yazısı. Nejat bir şey demeden geri çekiliyor.', 'nejat_tanik'],
      [N, 'Tahsin bir şey söylemiyor. Söylemesine gerek kalmadı. Ama ayağa kalkıyor ve ağabeyinin yanında, ayakta, ellerini önünde birleştirip duruyor. Söylediği söz bu.', 'tahsin_itirafci'],
      [N, 'Rüstem bir adım geri atıyor. Kadir Baba’nın adamları kıpırdamıyor; yalnızca yerlerinde duruyorlar, Rüstem’in geri adımına yer kalmayacak kadar yakın.'],
      ['rustem', 'Dayı... Dayı, ben... Ambar çürüyordu. Yirmi yıl. Siz konuşmadınız, ambar çürüdü. Biz yalnızca...'],
      ['kadir', 'Sus kuzum.'],
      [N, 'Kafesten bir ses yükseliyor: “Sus kuzum! Sus!” Kimse gülmüyor. Rüstem susuyor.'],
      [N, 'Ceketinden Tahsin’in zarfını çıkarıp masaya, sözleşmenin yanına bırakıyorsun. “Payım” diyorsun. “Ezanda ortada olsun dediniz.” Şahin Reis zarfa bakıyor, sonra kardeşine.', 'tahsin_oyun'],
      [N, 'Tahsin gözlüğünü katlayıp masanın üstüne, makasın yanına koyuyor. Gözlüksüz yüzü yaşlı ve çok yorgun.'],
      ['tahsin', 'Hesap ortada ağabey. Ama hesabın hepsi değil.'],
      [N, 'Tahsin başını oyma sandalyeye çeviriyor. Ferit kâğıt kayığını parmaklarının arasında çeviriyor. Hâlâ gülümsüyor. Ezanın ikinci cümlesi başlıyor. Zincirin son halkası masanın başında oturuyor.']],
      ipucu: 'Bir zincirin son halkası çoğu zaman masanın dışındadır. Onu masaya çekmek için iki kâğıt lazım: yangından önceki bir rakam ve yangın sabahının bir saati. Biri eksikse halka kayar.',
      choices: [
        { t: 'Ferit’e dön: poliçeyi ve seyir defterini masaya, kâğıt kayığının yanına koy', to: 'ferit_hesap', set: 'ferite_dondu', guven: { sahin: +1 } },
        { t: '“Hesap evin içinde kapandı. Ferit Bey, misafirliğiniz bitti.”', to: 'e7', set: 'feriti_birakti', guven: { kadir: +1 } }] },

    ferit_hesap: { route: [
      ['!delil_sigorta_policesi', 'yarim'],
      ['!delil_seyir_defteri', 'yarim'],
      ['', 'dogru2']] },

    yarim: { set: 'gazino', mood: 'gergin', on: ['ferit', 'kadir', 'sahin'], lines: [
      [N, 'Ferit’in gülümsemesi bir milim genişliyor. Kâğıt kayığı iki parmağının arasında, havada. Bekliyor.'],
      [N, 'Elini cebine atıyorsun. Bir halka eksik. Ya yangından altı gün önceki rakam ya yangın sabahının saati. Biri var, biri yok.'],
      [N, 'Elinde poliçe yok. Taşa yapılan sigortanın rakamını bir sen biliyorsun; masada söylersen bir söz olur.', '!delil_sigorta_policesi'],
      [N, 'Elinde seyir defteri yok. Beş otuz beşi bir Rüstem gördü, bir sen duydun. Masada bir pencere tanıklığı, bir de bir söz.', '!delil_seyir_defteri'],
      [N, 'Ferit kâğıt kayığını masaya bırakıyor. “Elinizde ne var?” diyor kibarca. “Bir halanın gözyaşı. Bir yeğenin morluğu. Bir yangının kokusu. Bunlar mahkemede ağırlık etmez. Masada belki eder. Ama ben masanın misafiri değilim. Ev sahibiyim.”'],
      [N, 'Ferit ayağa kalkıyor. Ceketini düzeltiyor. Kimse onu durdurmuyor; racon iki ailenin içini temizler, dışarıdakini değil.']],
      next: 'e7' },

    dogru2: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla'], lines: [
      [N, 'Ezanın ikinci cümlesi salonun tavanında. Kâğıtları cebinden çıkarırken elin titremiyor. Yedi gün önce bir ayakkabı boyacısıydın; bu sabah bir masada kâğıt açıyorsun.'],
      [N, 'Poliçeyi açıyorsun. Mavi Körfez. Eski Ambar’daki emtia. Bir ambar dolusu halının, ipeğin, gümüşün değeri. Tarih: yangından altı gün önce. İmza: Ferit.'],
      [N, 'Yanına seyir defterinin sayfasını koyuyorsun. “05.35. Eski Ambar İskelesi. Armatör emriyle. 05.48. Ayrılış.” Ezan okunurken yedi gün önce.'],
      [N, 'Ferit’in kâğıt kayığı iki kâğıdın arasında kalıyor. Küçük, beyaz, bir kâğıt denizinde.'],
      [N, 'Ferit kâğıtlara bakıyor. Bir süre hiçbir şey söylemiyor. Sonra gözleri halasına gidiyor. Saniye Hanım bakışı karşılıyor; kırk bir yıldır kimsenin karşılamadığı bir bakış.', 'saniye_tanik'],
      [N, 'Ferit’in eli oturağın altına gidiyor. Zarfa. Fotoğrafa. Çıkarmıyor. Yalnızca dokunuyor.', 'sandalye_bakti'],
      ['ferit', 'Babam o gece sabaha kadar ağladı. Dört yaşındaydım. Bir kadın için, bir ambar için, bir kâğıt için. Ben ağlamadım. Kırk bir yıl. Hesap tuttum. Bir kâtip gibi.'],
      [N, 'Kaptan Rıza duvarın dibinde kollarını kavuşturmuş duruyor. Kırk yıl önce Kara Cemil’in, sonra Ferit’in kaptanıydı. Bu sabah gemisini iskeleye emirsiz bağladı. Ferit ona bir kere bakıyor; kaptan gözlerini indirmiyor.', 'kaptan_davet'],
      [N, 'Tahsin başını kaldırıyor. Ferit ona bakmıyor. İki kâtip, aynı masada; biri hesabını verdi, biri vermek üzere.'],
      [N, 'Kapının dışında bir ses: bir motorun yanaşması, iskelenin tahtalarında yavaş, yaşlı adımlar. Kimse dönüp bakmıyor. Kadir Baba bakıyor. Ve cevizi elinden düşüyor.', 'masaya_davet'],
      [N, 'Ferit ayağa kalkıyor. Kimse ona dokunmuyor. Kapıda Komiser’in gölgesi. Ferit sana bakıyor; bir soru soruyor gözleriyle. Babasının sorusu belki: şimdi ne olacak?']],
      ipucu: 'Zincirin son halkası elinde. Onu polise, aileye ya da kendi geçmişine teslim edebilirsin. Hangisini seçersen seç hesap kapanır; ama nasıl kapandığını bu salon hatırlayacak.',
      choices: [
        { t: 'Kapıyı göster: “Komiser sizi bekliyor Ferit Bey. Kırk yıllık bir kapı.”', to: 'dogru3', set: 'ferit_komisere', guven: { sahin: +1 } },
        { t: 'Saniye Hanım’a dön: “Yeğeninizi siz uğurlayın.”', to: 'dogru3', set: 'ferit_halaya', guven: { leyla: +1 } },
        { t: 'Oyma sandalyenin altındaki zarfı çıkar, Ferit’in avucuna koy: “Babanızın fotoğrafı. Bunu masada bırakmayın.”', to: 'dogru3', set: 'ferit_foto', guven: { kadir: +1 } }] },

    dogru3: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla'], lines: [
      [N, 'Ferit kapıya yürüyor. Eşikte Komiser Halit şapkasını çıkarıp bekliyor. Ferit ona elini uzatıyor; kelepçe için değil, sıkmak için. Komiser sıkıyor. Kırk yıllık bir kapıdan ikisi birlikte çıkıyor.', 'ferit_komisere'],
      [N, 'Saniye Hanım masanın ucundan yeğenine yürüyor. Kolunu tutuyor. Kırk bir yıl önce bir fotoğrafta ağabeyinin koluna girdiği gibi. Ferit itiraz etmiyor. Kapıya kadar birlikte yürüyorlar.', 'ferit_halaya'],
      [N, 'Zarfı Ferit’in avucuna koyuyorsun. Ferit açmıyor. Bilmesine gerek yok. Avucunu kapatıyor ve bir an, yalnızca bir an, dört yaşında bir çocuk gibi bakıyor. Sonra kapıya yürüyor.', 'ferit_foto'],
      [N, 'Kâğıt kayık masada kalıyor. Leyla onu iki parmağıyla alıp tespihin yanına, avizenin ışığına koyuyor. Bir onarımcının bir eşyayı yerine koyduğu gibi; kırığıyla, görünür.'],
      [N, 'Oyma sandalye boş kalıyor. Masanın başında, kâğıt kayığın yanında. Kimse oturmuyor. Nejat gelip sandalyeyi duvara, Mualla Hanım’ın afişinin altına çekiyor.'],
      [N, 'Ezanın son sesi salonun tavanında dağılıyor. Şahin Reis tespihi avucuna alıyor. Kadir Baba elini uzatıp avucunu açıyor; senin cebindeki cevizi istiyor.']],
      next: 'e1' },

    eksik: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'rustem', 'sahin', 'kadir'], lines: [
      [N, 'İmameyi koyuyorsun. Kesik ipi. Sonra elini cebine atıyorsun, bir sonraki halkayı arıyorsun. Ve orada bir şey olmadığını hatırlıyorsun.'],
      [N, 'Saniye Hanım’ın defterini görmedin. Rüstem’in ceketini aldığını bilen kadın vestiyerde, ama defteri kapalı. Söylersen bir sözün olur, kanıtın değil.', '!delil_vestiyer_defteri'],
      [N, 'Tahsin’in makasının içine bakmadın. İpi kesen bıçak bu masada, bir zincirin ucunda ya da bir cebin içinde; ama içinde ne olduğunu yalnızca sen sanıyorsun, bilmiyorsun.', '!delil_puro_makasi'],
      [N, 'Sözleşme elinde değil. Ambarda ne gördüğünü bir sen biliyorsun.', '!delil_ambar_sozlesmesi'],
      [N, 'Masanın üstüne koyduğun şeylere bakıyorsun: bir imame, bir ip, belki bir senet, belki bir kâğıt. Hepsi bir şeye işaret ediyor. Hiçbiri bir ada.'],
      [N, 'Tahsin bunu görüyor. Gözlüğünün arkasındaki gözler sakinleşiyor. Purosunu yeniden ağzına alıyor.'],
      ['tahsin', 'Ağabey. Çocuk yorgun. Yedi gün koşturdu. Bir imame, bir ip. İp kesilmiş, tamam. Kim kesti? Bunu söyleyemiyor.'],
      ['rustem', 'Dayı, ben sana söylemiştim. Taneyi cebinde bulduk. Hikâye uyduruyor.'],
      [N, 'Ferit oyma sandalyede kâğıt kayığını bir kere çeviriyor. Gülümsüyor. Bir şey söylemesine gerek yok.'],
      [N, 'Şahin Reis yüzüğünü bir kere çeviriyor. Bu sabah bunu çok az yaptı. Her yaptığında bir karar verdi.'],
      [N, 'Leyla dudaklarını ısırıyor. Bir şey söylemek istiyor; söylerse babasının yüzüne karşı söylemiş olacak. Söylemiyor. Henüz.'],
      [N, 'Kadir Baba sana bakıyor. Gözlerinde bir soru var: başka bir şey var mı? Şahin Reis bekliyor. Ezanın ikinci cümlesi başlıyor. Zamanın yok.'],
      [N, 'Kafeste Cevdet başını yana yatırıyor ve susuyor. Kırk yıldır her şeyi söyleyen kuş bu sabah bir şey söylemiyor. Salonda ezandan başka ses yok.'],
      [N, 'Yedi gün önce bu masanın altında Leyla’yla diz dize oturmuştun. O zaman her şey daha basitti: bir ip kesilmişti, kimin kestiğini bulacaktın. Şimdi biliyorsun. Bilmek yetmiyor.'],
      [N, 'Elinde bir halka eksik. Ya eksik halkayı varmış gibi masaya koyacaksın ya da elindekilerle duracaksın. Ne yapacaksın?']],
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
