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
      [N, 'Ezana bir saat var. Yedi gün önce bu salonda tespih kayboldu. Bu sabah burada üç kişinin adı söylenecek: bir hırsız, bir hilekâr, bir ev sahibi.'],
      [N, 'O adları söyleyecek olan sensin. Elinde ne varsa onunla.'],
      [N, 'Avizenin bütün ampulleri yanıyor. Ortada tek masa kurulu: beyaz örtü, iki sürahi, mürekkep, yarım K harfli senet.'],
      [N, 'Masanın başında oyma maun sandalyede Ferit. Önünde yüzü yukarı bir kâğıt, parmakları yine kâğıttan kayık katlıyor.'],
      [N, 'Masa avizenin tam altında. Gece Nejat’la sen çektin, Ferit’in adamları düzeltmedi. Kadir Baba’nın sandalyesi yüzü kapıya dönük.', 'masayi_duzeltti'],
      [N, 'Masa bir karış kaymış, Kadir Baba’nın sandalyesi sırtı kapıya dönük. Kadir Baba içeri girince sandalyeyi kendi eliyle çevirip oturuyor. Ferit gülümsüyor.', '!masayi_duzeltti'],
      [N, 'Ferit’in sandalyesinin altında raptiyeyle tutturulmuş bir zarf var, içinde genç Mualla. Bunu bir tek sen biliyorsun.', 'sandalye_bakti'],
      [N, 'Dışarıda bütün semt ayakta. Her pencere aralık, her eşikte biri. Fırının çırağı bile tepsiyle yokuşun ortasında durmuş, kimse simit istemiyor.'],
      [N, 'Kapı açılıyor. Kadir Baba giriyor, arkasında Hilmi ve iki adam. Rüstem dayısının arkasında, hastaneden yeni çıkmış, yüzünde sararmış morluklar.'],
      [N, 'Sonra Şahin Reis, arkasında Tahsin. Ve siyah paltosuyla, kulaklarında iki küpeyle Leyla.'],
      [N, 'Şahin Reis ile Tahsin yan yana yürüyor. Şahin Reis kardeşinin sandalyesini bir karış geri değil, kendi yanına çekiyor.', 'kardes_yan_yana'],
      [N, 'Saniye Hanım vestiyerin önünde, kareli defter göğsünde. Kırk bir yıldır tezgâhın arkasındaydı. Bu sabah önünde.', 'saniye_tanik'],
      [N, 'Saniye Hanım vestiyerin arkasında. Dün yeğenini aradı ama Ferit akşam gelmedi. Gelmemesi de bir cevap.', 'saniye_tuzak'],
      [N, 'Vestiyerin ışığı yanık ama tezgâhta kimse yok; Saniye Hanım adada. Defteri tezgâhta, kalemi yanında.', 'saniye_kaldi'],
      [N, 'Kapının dışında, koltuğunun altında termosuyla fötrlü bir adam bekliyor: Komiser Halit.', 'halit_davet'],
      [N, 'Nejat pikabın başında. Cevdet kafeste; kapı kapalı ama biri mandalı açık bırakmış.'],
      [N, 'Senin yerin Kadir Baba’nın arkası, on iki yıldır olduğu gibi. Ama bu sabah bütün salon sana bakıyor.', 'kadir_arkasi'],
      [N, 'İki reisin arasında senin için boş bir sandalye var. Ortada. Kimsenin tarafında değil.', 'ortada'],
      [N, 'Leyla oturmadan önce yanındaki sandalyeyi senin için çekiyor.', 'leyla_yaninda'],
      [N, 'Masanın ortasında lacivert mendilin yeri boş. Tespih nerede?'],
      [N, 'Tespih on bir numaralı askıda, mendile sarılı, Saniye Hanım’ın defterinde emanet. Onu askıdan kim indirecek?', 'tespih_vestiyerde'],
      [N, 'Tespih yedi gündür Şahin Reis’in paltosunun iç cebinde. Onu kim çıkaracak?', 'tespih_sahinde'],
      [N, 'Tespih yedi gündür senin boynunda, kehribar tenin kadar ılık. Onu kim çıkaracak?', 'tespih_boynunda'],
      ['ferit', 'Şahidiniz nerede? Babanızın dediği gibi, bu tespih masadaysa bu masada yalan konuşulmaz. Koyun onu masaya. Bakalım kim yalan konuşacak.']],
      ipucu: 'Bir şahidi masaya kimin koyduğu, onun kime şahitlik edeceğini belirler. Sen koyarsan sözün; reis koyarsa raconun; torun koyarsa ailenin.',
      choices: [
        { t: 'Tespihi sen koy: kendi elinle, lacivert mendilin üstüne', to: 'k1r', set: 'tespihi_koydu', guven: { kadir: +1 } },
        { t: '“Şahin Reis koysun. Şahit onların şahidi.”', to: 'k1r', set: 'sahin_koydu', guven: { sahin: +1 } },
        { t: '“Leyla koysun. Düğümleri o attı.”', to: 'k1r', set: 'leyla_koydu', guven: { leyla: +1 } }] },

    k1r: { set: 'gazino', mood: 'gece', on: ['kadir', 'sahin', 'leyla', 'ferit'], lines: [
      [N, 'Mendili açıyorsun: yirmi dokuz tane, bal rengi ipek, kesik uç, Leyla’nın düğümleri. Masanın ortasına koyuyorsun. Avizenin ışığında taneler içten yanıyor.', 'tespihi_koydu'],
      [N, 'Kadir Baba cevizini bir kere döndürüyor. Sağ kolunun eli masada. On iki yılda ilk kez.', 'tespihi_koydu'],
      [N, 'Şahin Reis babasının tespihini kendi eliyle koyuyor. Elini çekmeden bir taneye dokunuyor; parmakları bir an orada kalıyor.', 'sahin_koydu'],
      [N, 'Leyla tespihi kesik ucu ışığa dönük koyuyor. Elini çekerken herkesin önünde parmakları senin parmaklarına değiyor.', 'leyla_koydu'],
      [N, 'Ferit tespihe bakıyor. Kırk bir yıl önce bu tespih babasının masasında ortaya konmuştu. Kâğıt kayık bir an elinde duruyor.'],
      [N, 'Cevdet tüylerini kabartıp başını eğiyor. Karnişteki yuvasından inen tespih, yedi gün sonra yine bu salonda. Bu sefer ışıkta.'],
      [N, 'Leyla kalkıp pencereye yürüyor, sırtı salona dönük. Gökyüzü morarıyor. Kadir Baba sana dönüyor.'],
      ['kadir', 'Yukarı gel {evlat}. Beş dakika. Ezandan önce.']],
      next: 'k2' },

    // ---------- Üst kat: Kadir Baba ----------
    k2: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Üst katta yeşil çuha, deste, sallanan lamba. Duvardaki fotoğrafta Mualla sahnede, Hüsnü ön masada, genç Kadir arka masada.'],
      [N, 'Destenin en üstteki kâğıdı kapalı. Kadir Baba çevirmiyor. Bu sabah hiçbir kâğıdı çevirmeyecek.'],
      [N, 'Kadir Baba fotoğrafın önünde duruyor. Elini kaldırıp camın üstünden arka masadaki genç adamın yüzüne dokunuyor.'],
      ['kadir', 'Yedi gün önce sana dedim ki, bu yedi günde herkes sana yalan söyleyecek. Ben de söyleyeceğim belki. Söyledim. Kırk bir yıllık bir yalanı. Sen onu buldun.'],
      [N, 'Mualla Hanım’ın adını dün sofrada sen söylemiştin. O ad Kadir Baba’nın dudaklarında, ama söylemiyor.', 'muallayi_soyledi'],
      [N, 'Mualla Hanım’a cevizlerden birini bıraktın, Kadir Baba bilmiyor. Tek ceviz çeviriyor, senin cebine bakmıyor.', 'ceviz_verdi'],
      [N, 'Yangın yerinde “haklıydın” demiştin. Kadir Baba bu sabah kelimeyi geri veriyor: “Haklıydın. Beni bulmakta.”', 'kadire_hak'],
      [N, 'Yüzü lambanın altında. Yedi günde on yaş yaşlanmış. Ya da on yaş gençleşmiş. Bu ışıkta ayıramıyorsun.'],
      ['kadir', 'Aşağıda ne söylersen söyle, ben arkanda olacağım. Bu sefer ben. On iki yıl sen benim arkamda durdun.'],
      ['kadir', 'Bir şey iste benden. Son kez. Ezandan sonra ya bir reis olacağım ya bir emekli. İkisi de bir şey vermez.'],
      [N, 'Belinin arkasındaki tabancayı Kadir Baba görüyor. Avucunu açıp uzatıyor.', 'silahli'],
      [N, 'Kadir Baba cevizini çuhaya koyup bekliyor. Ne istiyorsun?']],
      ipucu: 'Bir adamın son isteği, senin ondan ne istediğinle cevaplanır. Bir söz, bir eşya ya da bir yük: üçü de ezanda masada başka bir yerde durmanı sağlar.',
      choices: [
        { t: '“Masada ne söylersem söyleyeyim, sözümü kesme Baba. Kimse kesmesin.”', to: 'k2r', set: 'kadir_soz', guven: { kadir: +1 } },
        { t: 'Tabancayı ya da elindeki her şeyi çuhaya bırak: “Ben silahsız oturacağım. Sen de.”', to: 'k2r', set: 'silah_birakti', guven: { sahin: +1 } },
        { t: '“Mualla Hanım’a bir kere, yalnızca bir kere gel de. Ezandan sonra.”', to: 'k2r', set: 'kadir_mualla', guven: { leyla: +1 } }] },

    k2r: { set: 'gazino_ust', mood: 'gece', on: ['kadir'], lines: [
      [N, 'Kadir Baba başını sallıyor. “Kimse. Şahin bile. Söz.” Cevizini cebine koyuyor: “Bu cevizin sesini kesersem bil ki söz bozuldu. Kesmeyeceğim.”', 'kadir_soz'],
      [N, 'Tabancayı çuhaya bırakıyorsun. Kadir Baba da cebinden eski, küçük bir çakı çıkarıp yanına koyuyor: “Kırk bir yıldır cebimde. Hiç açmadım. Yine de cebimdeydi.”', 'silah_birakti'],
      [N, 'İkinizin de elinde bir şey yok; iki ceviz, biri onda, biri sende. Elleriniz masanın üstünde olacak.', 'silah_birakti'],
      [N, 'Kadir Baba’nın yüzünde kırk bir yıllık bir şey kırılıyor. Fotoğrafa bakıyor. “Gelirim.” Sonra: “Yürüyemezsem sen kolumdan tutarsın.”', 'kadir_mualla'],
      [N, 'Çıkmadan lambanın zincirini çekiyor. Oda kararıyor. Yeşil çuha mor ışıkta bomboş.'],
      [N, 'Merdivenden iniyorsunuz. Son basamakta ağır, sıcak elini omzuna koyuyor, sonra salona giriyor.']],
      next: 'k3' },

    // ---------- Salonun penceresi: Leyla ----------
    k3: { set: 'gazino', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla pencerede. Yedi gün önce de ezandan önce buradaydı, küpesi avucundaydı. Bu sabah küpeler kulaklarında.'],
      [N, 'Yanına geçiyorsun. Ambarın yanık duvarları ağaran göğe karşı simsiyah. İskelede Beyaz Körfez, ışıl ışıl.'],
      [N, 'Yedi gün önce bu pencerede küpeyi kulağına sen takmıştın. Leyla şimdi ona dokunuyor.', 'kupe_takti'],
      [N, 'Kumru’da gün batarken onu öpmüştün. Yüzünde hâlâ o güneş var.', 'opucuk'],
      [N, 'Dün gece kal demiştin. Cebinden bir vapur biletinin ucu görünüyor. Yırtılmamış. Henüz.', 'kal_dedi'],
      [N, 'Dün gece “gitmek istiyorsan git” demiştin. Elinde öğle vapurunun bileti, kenarını kıvırıp duruyor.', 'git_dedi'],
      [N, 'Dün gece “ilk motor, ikimiz” demiştin. Leyla iskeledeki motorları sayıyor. Üç tane. Biri yakıtını almış.', 'birlikte_gidelim'],
      [N, 'Camdaki buğuya parmağıyla yan yana iki küçük daire çiziyor. İki ceviz. Sonra siliyor.'],
      ['leyla', 'Yedi gün önce sana sormuştum. Annemin küpesi bir kuşun yuvasında bekledi, dedemin tespihi bir gece. Bu bir şey mi demek diye. Şimdi biliyorum. Kaybolan şeyler bekler. Biri onları bulana kadar.'],
      ['leyla', 'Ezan on beş dakika sonra. Ne söyleyeceksin aşağıda? Söyleme. Ben de duyayım istiyorum, herkesle birlikte. İlk ben değil bu sefer. Herkesle birlikte.'],
      [N, 'Küpe pencerenin ışığında bir an yanıyor. Kırk bir yıl önce Mualla Hanım’ın kulağında yandığı gibi. Leyla bilmiyor, sen biliyorsun.'],
      [N, 'Masadan Kadir Baba: “{evlat}, vakit.” Aynı anda Şahin Reis: “Leyla.” Yedi gün önceki gibi.'],
      [N, 'Beyaz Körfez’in bacasından ince bir duman. Makineyi ısıtıyorlar.'],
      [N, 'Pervazda iki el, aralarında bir parmak boşluk. Yedi gün önce kimse kapatmamıştı. Ne yapıyorsun?']],
      ipucu: 'Bu boşluk yedi gün önce de vardı. Şimdi onu kapatmak, açık bırakmak ya da üstüne bir söz koymak: ezan okunduğunda Leyla’nın ayaklarının nereye gideceğini belirler.',
      choices: [
        { t: 'Boşluğu kapat; elini onun elinin üstüne koy, sonra masaya yürü', to: 'k4', set: 'bosluk_kapandi', guven: { leyla: +1 } },
        { t: '“Ezandan sonra. Ne olursa olsun. Masadan kalktığımda ilk sana bakacağım.”', to: 'k4', set: 'ezandan_sonra', guven: { leyla: +1, kadir: -1 } },
        { t: 'Boşluğu bırak; “Masada iki ayrı taraftayız Leyla. Bir saat daha.”', to: 'k4', set: 'bosluk_kaldi', guven: { kadir: +1, sahin: +1 } }] },

    // ---------- Masa: Ferit'in suçlaması ----------
    k4: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla', 'tahsin', 'rustem'], lines: [
      [N, 'Elini bir saniye onun elinin üstüne koyuyorsun. Leyla kıpırdamıyor. Sonra ikiniz aynı anda masaya dönüyorsunuz.', 'bosluk_kapandi'],
      [N, 'Leyla başını sallıyor. “İlk bana. Bunu tutarım.” Babasının yanına yavaş yavaş yürüyor.', 'ezandan_sonra'],
      [N, 'Leyla elini çekiyor. “Bir saat. Yedi gün dayandım, bir saat daha dayanırım.” Babasının yanına yürüyor.', 'bosluk_kaldi'],
      [N, 'Garsonun eli titriyor, sürahi kadehe çarpıyor. Şahin Reis kadehini kendisi dolduruyor; Kadir Baba’nınkini de.'],
      [N, 'Herkes yerinde: Ferit başta oyma sandalyede, iki reis iki uçta, tespih ortada. Ferit kayığını bitirip tespihin yanına koyuyor.'],
      [N, 'Rüstem dayısının arkasında; nane şekeri yok, çenesini sıkıyor. Tahsin bir puro çıkarıp ısırmadan masaya koyuyor.'],
      [N, 'Ferit önündeki kâğıdı tespihin öbür yanına, yüzü yukarı bırakıyor.'],
      [N, 'Maça kızı. Vapurda onun avucuna bıraktığın kâğıt. Kırk bir yıllık çentik ışıkta.', 'karti_verdi'],
      [N, 'Kupa ikilisi. Yirmi yıl önce Kadir Baba’nın yüzüne fırlatılan kâğıdın eşi. Maça kızı senin cebinde; Ferit alamadı.', '!karti_verdi'],
      ['ferit', 'Kırk bir yıl önce bu masada babam bir kâğıt oyununda her şeyini kaybetti. Bir gazinoyu, bir ambarı, bir kadını. Kâğıt işaretliydi. Kimin tırnağıyla? Kadir Bey’in.'],
      ['ferit', 'Bu masa hileyle kuruldu. Barışınız hileyle başlayan bir kavganın barışı. Racon der ki hilekâr masadan kalkar. Kadir Bey, kalkın.'],
      [N, 'Sesi hiç yükselmiyor. Kırk bir yıl önce dört yaşında bir çocuk bu salonun dibinde babasının elini tutuyordu. Şimdi salonun başında oturuyor.'],
      [N, 'Salonda uğultu. İki tarafın adamları birbirine bakıyor. Kadir Baba’nın cevizi avucunda; ne dönüyor ne duruyor.'],
      [N, 'Kadir Baba’dan sözünü kesmemesini istemiştin. Sana bakıp bekliyor. Söz senin.', 'kadir_soz'],
      [N, 'Ferit’e “dört gün düşüneyim” demiştin. Gülümseyip cevabını bekliyor: senin ağzından Kadir Baba’nın adını.', 'ferit_blof'],
      [N, 'Ferit kırk bir yıllık bir hileyi masaya koydu ve doğru söylüyor: Kadir Baba kâğıdı işaretledi. Ne diyorsun?']],
      ipucu: 'Bir doğruyu inkâr edemezsin; ama onun hangi doğruyla birlikte söyleneceğini seçebilirsin. Hilenin nedenini söylemek, hilenin sahibini konuşturmak ya da hilenin eşini göstermek.',
      choices: [
        { t: '“Doğru. Kadir Baba kâğıdı işaretledi. Babanızın işaretli destesinin üstüne. Bir kadını kurtarmak için.”', to: 'k4r', set: 'hile_nedeni', guven: { sahin: +1 } },
        { t: 'Kadir Baba’ya dön: “Baba. Sen söyle. Kırk bir yıl sonra kendi ağzından.”', to: 'k4r', set: 'kadir_konustu', guven: { kadir: +1 } },
        { t: 'Masaya dön: “Kırk bir yıl önce bu masada bir kâğıt kaybedildi. Bu sabah bir tespih kayboldu. Önce tespih.”', to: 'k4r', set: 'once_tespih', guven: { leyla: +1 } }] },

    k4r: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin'], lines: [
      [N, 'Salon susuyor. Ferit’in elleri masada kıpırdamıyor. “Kurtarmak. Babam da onu kurtardığını sanıyordu. Bir sözleşmeyle.”', 'hile_nedeni'],
      [N, 'Şahin Reis yüzüğünü bir kere çeviriyor. Yirmi yıl önce bu masada “neden” diye sormuştu. Cevap şimdi geliyor, karşı tarafın sağ kolunun ağzından.', 'hile_nedeni'],
      [N, 'Kadir Baba oturduğu yerden, alçak sesle: “Yaptım. Babanızın destesi işaretliydi. Ben onun işaretinin üstüne kendi işaretimi koydum. Mualla o sabah satılacaktı. Satılmadı.”', 'kadir_konustu'],
      [N, 'Ferit’in parmakları masanın kenarında duruyor. Babasının destesi işaretliymiş. Bilmiyordu. Ya da kırk bir yıl unuttu.', 'kadir_konustu'],
      [N, 'Ferit gülümsüyor. “Önce tespih. Peki. Ezanın tadını kaçırmayalım.” Kayığı önüne çekiyor.', 'once_tespih'],
      [N, 'Kapıdaki gölge bir adım yaklaşıyor. Komiser Halit eşikte. İçeri girmiyor, şapkasını çıkarıyor.', 'halit_davet'],
      [N, 'Minarede ışık yanıyor, müezzin mikrofonu deniyor. Şahin Reis elini kaldırıyor.'],
      ['sahin', 'Ezandan önce bu masaya söyleyecek sözü olan varsa, şimdi söylesin. Ezan okununca tek söz kalır.']],
      route: [['saniye_tanik', 'w1'], ['', 'w2r']] },

    // ---------- Tanıklar ----------
    w1: { set: 'gazino', mood: 'safak', on: ['saniye'], delil: 'vestiyer_defteri', lines: [
      [N, 'Saniye Hanım masanın ucundan bir adım öne çıkıyor. Kırk bir yıldır tezgâhın önüne tek adım atmamış bir kadın.'],
      ['saniye', 'Benim bir sözüm var. Kısa. Ben Saniye. Kara Cemil’in kız kardeşi. Ferit benim yeğenim. Mahzenin anahtarını onun adamına ben verdim. Bilmeden.'],
      [N, 'Ferit halasına bakıyor ve ilk kez gülümsemiyor. Saniye Hanım ona değil, masaya bakıyor.'],
      [N, 'Kadir Baba başını kaldırıyor. Kırk bir yıl her sabah ona günaydın diyen kadın. Cevizini bir kere, selam gibi döndürüyor.'],
      [N, 'Saniye Hanım defterini barış gecesinin sayfası açık masaya koyuyor. “Defter söyler, ben söylemem. Ama bu sabah ben de söylüyorum.”']],
      next: 'w2r' },

    w2r: { route: [['kaptan_davet', 'w2'], ['', 'w3r']] },
    w2: { set: 'gazino', mood: 'safak', on: ['ferit'], delil: 'seyir_defteri', lines: [
      [N, 'Kapıda koltuğunun altında deri defterle beyaz bıyıklı bir adam: Kaptan Rıza. İçeri giriyor.'],
      [N, 'Defteri Ferit’in kayığının yanına bırakıyor. Açık sayfada: “05.35. Eski Ambar İskelesi. Armatör emriyle.” Ferit deftere, sonra kaptana bakıyor. Kaptan bakışı karşılıyor.'],
      [N, '“Bu sabah emirsiz yanaştım. Gemi iskelede ve kimse demir almıyor.” Geri çekilip duvara yaslanıyor.']],
      next: 'w3r' },

    w3r: { route: [['tahsin_itirafci', 'w3'], ['', 'w4r']] },
    w3: { set: 'gazino', mood: 'safak', on: ['tahsin', 'sahin'], delil: 'puro_makasi', lines: [
      [N, 'Tahsin ayağa kalkıp gözlüğünü tespihin yanına koyuyor. Sonra makası da. Makas masada.'],
      ['tahsin', 'Kırk yıl başkalarının sözünü yazdım. Bu sabah kendi sözümü söyleyeceğim. Ezanda. Yazmayacağım. Söyleyeceğim.'],
      [N, 'Şahin Reis kardeşine bir şey demiyor. Ama sandalyesini bir karış ona yaklaştırıyor.']],
      next: 'w4r' },

    w4r: { route: [['halit_davet', 'w4'], ['', 'k5']] },
    w4: { set: 'gazino', mood: 'safak', on: ['halit'], delil: 'sigorta_policesi', lines: [
      [N, 'Komiser eşikten içeri bir adım atıyor. Yalnızca bir tane. Racon polisi masaya almaz; o da masaya gelmiyor.'],
      ['halit', 'Bir kâğıt bırakacağım. Sigorta şirketinden geldi; bu sabah, faksla. Poliçenin bir sureti. Kimin imzası var, okuyun. Ben okumadım. Rüzgâr getirdi.'],
      [N, 'Komiser kâğıdı en yakın masaya bırakıp dışarı çıkıyor, termosunu açıyor. Görevini yaptı, çay vakti.']],
      next: 'k5' },

    // ---------- Ezan ----------
    k5: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin', 'tahsin', 'rustem', 'leyla', 'ferit'], lines: [
      [N, 'Şahin Reis paltosunu çıkarıyor. Yirmi yıldır bu salonda hiç çıkarmamıştı. Sandalyesinin arkasına asıyor. Kimse bir şey demiyor. Herkes görüyor.'],
      [N, 'Cevdet tünekte, kapısı aralık ama çıkmıyor. Masayı izliyor.'],
      [N, 'Cevdet seni görünce alnını telden dışarı uzatıyor, bir avuç arar gibi.', 'cevdet_dost'],
      [N, 'Rüstem askılı kolu göğsünde, dayısının arkasında. Sana bakıp başını sallıyor: anlaşma yerinde. Senin için de mi?', 'rustem_teklif'],
      [N, 'Rüstem dayısının arkasında. Dün elini havada bırakmıştın. Yüzünde öfke değil merak var.', 'rustem_ret2'],
      [N, 'Rüstem dayısının arkasında. Dün elini sıkmış ama gözüne bakmıştın. Bu sabah o gözleri arıyor.', 'rustem_oyun2'],
      [N, 'Nejat sahnenin kenarında, elinde Tahsin’in notu: “İki öksürük. On bir saniye.” Yedi gün önce tanık olacaktı. Bu sabah oluyor.', 'nejat_tanik'],
      [N, 'Sözleşme iç cebinde. Yedi günde kumaş gibi yumuşadı.', 'sozlesme_sende'],
      [N, 'Sözleşme yedi gündür Leyla’nın paltosunda. Leyla bir elini göğsüne bastırmış.', 'sozlesme_leylada'],
      [N, 'Sözleşme Hilmi’nin koltuğunun altında. Yangından yarım saat önce almıştı. Hilmi kapıda, dosyayı bırakmıyor.', 'sozlesme_yerinde'],
      [N, 'Tapu cebinde. Ferit’in sureti ne olursa olsun, bu ondan büyük.', 'tapu_alindi'],
      [N, 'Tapu Leyla’nın paltosunda, sözleşmenin yanında. Biri yalan, biri kırk bir yıllık doğru.', 'tapu_leylada'],
      [N, 'Tahsin’in zarfı hâlâ ceketinde. Yedi gün, hiç açmadın.', 'tahsin_oyun'],
      [N, 'Leyla’nın gözü sende. Ayaklarının hangi tarafa gideceğini bilmiyor, seninkileri bekliyor.', 'leyla>=4'],
      [N, 'Dışarıda bir martı çığlığı, sonra sessizlik. Bütün semt nefesini tutuyor.'],
      [N, 'Ve ezan başlıyor.'],
      [N, 'Önce yokuştaki minareden, ince ve uzun. Sonra karşı yakadan. Sonra adaların tarafından bir üçüncüsü. Sesler avizenin altında birbirine karışıyor.'],
      [N, 'Bir ampul sönüyor. Nejat elini kaldırıyor, kimse kıpırdamasın. Ampul yeniden yanıyor. Kırk yıllık kablolar, sahne korkusu.'],
      [N, 'Kimse kıpırdamıyor. Şahin Reis gözlerini kapatıyor, Kadir Baba cevizini bırakıp ellerini dizine koyuyor. Yirmi yıl önceki gibi, aynı anda.'],
      [N, 'Ferit gözlerini kapatmıyor. Masaya, tespihe, kâğıda, sana bakıyor.'],
      ['sahin', 'Ezan okunuyor. Racon belli. Bu masada ya hırsız var ya sen. Tespih masada. Ama tespihi masaya koyan, onu almış olabilir. Söyle: kim aldı? Kanıtınla söyle. Kanıtın yoksa sus. Susarsan seni alırım.'],
      ['kadir', 'Söyle {evlat}. Kim olursa olsun.'],
      [N, 'Kadir Baba’nın cevizi masada duruyor. Sözünü kesmeyecek; söz verdi.', 'kadir_soz'],
      [N, 'Pencereden ilk gün ışığı tespihe vuruyor. Yirmi dokuz tane aynı anda yanıyor; içleri bal, kenarları ateş.'],
      [N, 'Herkes sana bakıyor. Rüstem’in çenesi kıpırdıyor, Tahsin’in parmağı boş zincirinde, Ferit’in kayığı tespihin yanında. Ezanın ilk cümlesi bitiyor. Ne yapıyorsun?']],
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
      [N, 'Önce imame. Kesik ipin ucu ışığa dönük: kopmamış, tek hamlede kesilmiş. Leyla başını sallıyor: “O ipi ben dizdim. O ip kopmaz.”'],
      [N, 'Sonra makas. Şahin Reis makası ışığa tutup bıçakların arasındaki bal rengi life uzun uzun bakıyor.'],
      [N, 'Sonra vestiyerin defteri, Saniye Hanım’ın dik harfleriyle: “On dört. Gece yarısını yirmi geçe. Rüstem Bey aldı. Beş dakika sonra geri astı. Yakasını içe kıvırmış.”'],
      [N, 'Sonra sözleşme: Eski Ambar, Mavi Körfez, sahte bir S, noktasız bir K. Şahitler hanesinde iki ad.'],
      [N, 'Kâğıdı iç cebinden çıkarıp açıyorsun. Göğsünün yedi günlük sıcaklığı hâlâ üstünde.', 'sozlesme_sende'],
      [N, 'Leyla sözleşmeyi paltosundan çıkarıp babasının önüne koyuyor. Babasının sahte imzası, babasının önünde.', 'sozlesme_leylada'],
      [N, 'Hilmi yangından yarım saat önce kurtardığı dosyayı masaya bırakıyor.', 'sozlesme_yerinde'],
      [N, 'Kadir Baba sözleşmedeki K’ya bakıyor: içi boş. Kalemi alıp senetteki yarım K’yı tamamlıyor, içine noktasını koyuyor. İki kâğıdı yan yana tutuyor. Herkes farkı görüyor.'],
      [N, 'Tapuyu da yanına açıyorsun. Sahip hanesinde tek ad: Mualla. Satılan şey satanların bile değilmiş. Salonda uğultu.', 'delil_asil_tapu'],
      [N, 'Nejat öne çıkıp Tahsin’in notunu Şahin Reis’in önüne koyuyor: “İki öksürük. On bir saniye.” Tek kelime etmeden geri çekiliyor.', 'nejat_tanik'],
      [N, 'Tahsin bir şey söylemiyor; gerek kalmadı. Ama kalkıp ağabeyinin yanında, elleri önünde birleşik, ayakta duruyor. Söylediği söz bu.', 'tahsin_itirafci'],
      [N, 'Rüstem bir adım geri atıyor. Kadir Baba’nın adamları kıpırdamıyor; sadece o geri adıma yer bırakmayacak kadar yakın duruyorlar.'],
      ['rustem', 'Dayı... Dayı, ben... Ambar çürüyordu. Yirmi yıl. Siz konuşmadınız, ambar çürüdü. Biz yalnızca...'],
      ['kadir', 'Sus kuzum.'],
      [N, 'Kafesten: “Sus kuzum! Sus!” Kimse gülmüyor. Rüstem susuyor.'],
      [N, 'Tahsin’in zarfını masaya, sözleşmenin yanına bırakıyorsun. “Payım. Ezanda ortada olsun dediniz.” Şahin Reis zarfa, sonra kardeşine bakıyor.', 'tahsin_oyun'],
      [N, 'Tahsin gözlüğünü makasın yanına koyuyor. Gözlüksüz yüzü yaşlı ve çok yorgun.'],
      ['tahsin', 'Hesap ortada ağabey. Ama hesabın hepsi değil.'],
      [N, 'Tahsin oyma sandalyeye dönüyor. Ferit kâğıt kayığını çevirirken hâlâ gülümsüyor. Ezanın ikinci cümlesi başlıyor. Zincirin son halkası masanın başında oturuyor.']],
      ipucu: 'Bir zincirin son halkası çoğu zaman masanın dışındadır. Onu masaya çekmek için iki kâğıt lazım: yangından önceki bir rakam ve yangın sabahının bir saati. Biri eksikse halka kayar.',
      choices: [
        { t: 'Ferit’e dön: poliçeyi ve seyir defterini masaya, kâğıt kayığının yanına koy', to: 'ferit_hesap', set: 'ferite_dondu', guven: { sahin: +1 } },
        { t: '“Hesap evin içinde kapandı. Ferit Bey, misafirliğiniz bitti.”', to: 'e7', set: 'feriti_birakti', guven: { kadir: +1 } }] },

    ferit_hesap: { route: [
      ['!delil_sigorta_policesi', 'yarim'],
      ['!delil_seyir_defteri', 'yarim'],
      ['', 'dogru2']] },

    yarim: { set: 'gazino', mood: 'gergin', on: ['ferit', 'kadir', 'sahin'], lines: [
      [N, 'Ferit’in gülümsemesi bir milim genişliyor. Kayık iki parmağının arasında, havada. Bekliyor.'],
      [N, 'Elini cebine atıyorsun ve bir halkanın eksik olduğunu hissediyorsun. Ya yangından altı gün önceki rakam ya yangın sabahının saati. Biri var, biri yok.'],
      [N, 'Elinde poliçe yok. Taşa yapılan sigortanın rakamını bir sen biliyorsun. Masada söylersen söz olur, o kadar.', '!delil_sigorta_policesi'],
      [N, 'Elinde seyir defteri yok. Beş otuz beşi bir Rüstem gördü, bir sen duydun. Bir pencere tanıklığı ve bir söz.', '!delil_seyir_defteri'],
      [N, 'Ferit kayığı masaya bırakıyor. “Elinizde ne var? Bir halanın gözyaşı, bir yeğenin morluğu, bir yangının kokusu. Bunlar mahkemede ağırlık etmez. Masada belki eder. Ama ben masanın misafiri değilim, ev sahibiyim.”'],
      [N, 'Ferit kalkıp ceketini düzeltiyor. Kimse durdurmuyor. Racon iki ailenin içini temizler, dışarıdakini değil.']],
      next: 'e7' },

    dogru2: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla'], lines: [
      [N, 'Ezanın ikinci cümlesi tavanda dolaşıyor. Kâğıtları çıkarırken elin titremiyor. Bir zamanlar iskelede ayakkabı boyuyordun. Bu sabah bir masada kâğıt açıyorsun.'],
      [N, 'Poliçe: Mavi Körfez, Eski Ambar’daki emtia, bir ambar dolusu halının, ipeğin, gümüşün değeri. Tarih yangından altı gün önce. İmza: Ferit.'],
      [N, 'Yanına seyir defterinin sayfası: “05.35. Eski Ambar İskelesi. Armatör emriyle. 05.48. Ayrılış.” Yedi gün önce, ezan okunurken.'],
      [N, 'Ferit’in kâğıt kayığı iki kâğıdın arasında kalıyor. Küçük, beyaz, bir kâğıt denizinin ortasında.'],
      [N, 'Ferit kâğıtlara bakıp susuyor. Sonra gözü halasına gidiyor. Saniye Hanım bakışı karşılıyor.', 'saniye_tanik'],
      [N, 'Ferit’in eli oturağın altındaki zarfa gidiyor. Çıkarmıyor, sadece dokunuyor.', 'sandalye_bakti'],
      ['ferit', 'Babam o gece sabaha kadar ağladı. Dört yaşındaydım. Bir kadın için, bir ambar için, bir kâğıt için. Ben ağlamadım. Kırk bir yıl. Hesap tuttum. Bir kâtip gibi.'],
      [N, 'Kaptan Rıza duvarın dibinde, kolları kavuşturmuş. Kara Cemil’in, sonra Ferit’in kaptanıydı. Bu sabah gemisini emirsiz bağladı. Ferit ona bakıyor; kaptan gözünü indirmiyor.', 'kaptan_davet'],
      [N, 'Tahsin başını kaldırıyor, Ferit ona bakmıyor. Aynı masada iki kâtip: biri hesabını verdi, öbürü vermek üzere.'],
      [N, 'Dışarıda bir motor yanaşıyor, iskelenin tahtalarında yavaş, yaşlı adımlar. Kimse dönmüyor. Kadir Baba dönüyor. Ve cevizi elinden düşüyor.', 'masaya_davet'],
      [N, 'Ferit ayağa kalkıyor. Kimse dokunmuyor; kapıda Komiser’in gölgesi var. Ferit gözleriyle sana soruyor, belki babasının sorusunu: şimdi ne olacak?']],
      ipucu: 'Zincirin son halkası elinde. Onu polise, aileye ya da kendi geçmişine teslim edebilirsin. Hangisini seçersen seç hesap kapanır; ama nasıl kapandığını bu salon hatırlayacak.',
      choices: [
        { t: 'Kapıyı göster: “Komiser sizi bekliyor Ferit Bey. Kırk yıllık bir kapı.”', to: 'dogru3', set: 'ferit_komisere', guven: { sahin: +1 } },
        { t: 'Saniye Hanım’a dön: “Yeğeninizi siz uğurlayın.”', to: 'dogru3', set: 'ferit_halaya', guven: { leyla: +1 } },
        { t: 'Oyma sandalyenin altındaki zarfı çıkar, Ferit’in avucuna koy: “Babanızın fotoğrafı. Bunu masada bırakmayın.”', to: 'dogru3', set: 'ferit_foto', guven: { kadir: +1 } }] },

    dogru3: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla'], lines: [
      [N, 'Ferit kapıya yürüyor. Eşikte Komiser şapkası elinde bekliyor. Ferit elini uzatıyor; kelepçe için değil, sıkmak için. Komiser sıkıyor. Kırk yıllık kapıdan ikisi birlikte çıkıyor.', 'ferit_komisere'],
      [N, 'Saniye Hanım yeğenine yürüyüp koluna giriyor; kırk bir yıl önce fotoğrafta ağabeyinin koluna girdiği gibi. Ferit itiraz etmiyor. Kapıya kadar birlikte yürüyorlar.', 'ferit_halaya'],
      [N, 'Zarfı Ferit’in avucuna koyuyorsun. Açmıyor. Avucunu kapatıyor ve bir an dört yaşında bir çocuk gibi bakıyor. Sonra kapıya yürüyor.', 'ferit_foto'],
      [N, 'Kâğıt kayık masada kalıyor. Leyla onu tespihin yanına, ışığa koyuyor; bir onarımcının bir eşyayı yerine koyduğu gibi. Kırığıyla ve görünür.'],
      [N, 'Oyma sandalye boş kalıyor. Nejat onu duvara, Mualla Hanım’ın afişinin altına çekiyor.'],
      [N, 'Ezanın son sesi tavanda dağılıyor. Şahin Reis tespihi avucuna alıyor. Kadir Baba avucunu açıp senin cebindeki cevizi istiyor.']],
      next: 'e1' },

    eksik: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'rustem', 'sahin', 'kadir'], lines: [
      [N, 'İmameyi ve kesik ipi koyuyorsun. Sonra bir sonraki halka için elini cebine atıyorsun. Orada bir şey yok.'],
      [N, 'Saniye Hanım’ın defterini görmedin. Rüstem’in ceketi aldığını bilen kadın vestiyerde ama defteri kapalı. Söylersen sözün olur, kanıtın değil.', '!delil_vestiyer_defteri'],
      [N, 'Tahsin’in makasının içine bakmadın. İpi kesen bıçak bu masada ama içinde ne olduğunu sadece sanıyorsun.', '!delil_puro_makasi'],
      [N, 'Sözleşme elinde değil. Ambarda ne gördüğünü bir sen biliyorsun.', '!delil_ambar_sozlesmesi'],
      [N, 'Masadakilere bakıyorsun: imame, ip, belki bir senet, belki bir kâğıt. Hepsi bir şeyi işaret ediyor ama hiçbiri bir ad değil.'],
      [N, 'Tahsin bunu görüyor. Gözleri sakinleşiyor. Purosunu yeniden ağzına alıyor.'],
      ['tahsin', 'Ağabey. Çocuk yorgun. Yedi gün koşturdu. Bir imame, bir ip. İp kesilmiş, tamam. Kim kesti? Bunu söyleyemiyor.'],
      ['rustem', 'Dayı, ben sana söylemiştim. Taneyi cebinde bulduk. Hikâye uyduruyor.'],
      [N, 'Ferit kayığını bir kere çevirip gülümsüyor. Bir şey demesine gerek yok.'],
      [N, 'Şahin Reis yüzüğünü bir kere çeviriyor. Bu sabah her çevirişinde bir karar verdi.'],
      [N, 'Leyla dudağını ısırıyor. Söylerse babasının yüzüne karşı söylemiş olacak. Söylemiyor. Henüz.'],
      [N, 'Kadir Baba’nın gözleri soruyor: başka bir şey var mı? Ezanın ikinci cümlesi başlıyor. Zamanın yok.'],
      [N, 'Cevdet susuyor. Kırk yıldır her şeyi söyleyen kuş bu sabah tek kelime etmiyor.'],
      [N, 'Yedi gün önce masanın altında Leyla’yla diz dize oturmuştun. Her şey basitti: bir ip kesilmişti. Şimdi kimin kestiğini biliyorsun. Ama bilmek yetmiyor.'],
      [N, 'Bir halka eksik. Ya eksiği varmış gibi masaya koyacaksın ya elindekilerle duracaksın. Ne yapıyorsun?']],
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
