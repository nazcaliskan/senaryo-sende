import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Tespih Kimde? · Bölüm 10 (final): "Tespih Masada"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Bu bölümde `son: true` yok; bölüm sonlarla (`end`, sonlar.js) biter. Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.
// Mekânlar: gazino, gazino_ust; sonlar: gazino, iskele. KARAKTERLER: kadir, sahin, leyla, ferit, tahsin, saniye, rustem, halit, nejat, mualla.
// Büyük kararlar: k10_tespih_sen / _leyla / _sahin (k4), son seçim (k7, açılmış sonlar arasından; seçenekler önceki kararlara bağlı).
// Açılma: e1 klasik üç delil + poliçe + geçerli seyir defteri (k7_yusuf_soz ya da riza_defter); e7 klasik üç var, Ferit'inkiler eksik;
//   e4 delil eksik ve (blofcu ya da sahin>=4); e2 her zaman (yanlış ad ya da teslim); e3 cevdet_dost; e5 leyla>=4; e6 rustem_son_evet;
//   e8 masaya_davet (Mualla masaya geldi); e9 k6_kart_ferit (kart Ferit'te).

export const cast = {};

const anma = [
  [N, 'Barış gecesi Kadir Baba senin için kefil olmuştu. Bu sabah onun adı da seninle masada.', 'k1_kefil_kadir'],
  [N, 'Barış gecesi kefil istememiştin. Bu sabah da kendi sözünle duruyorsun.', 'k1_kefil_kendin'],
  [N, 'O gece cebinden çıkan taneyi kendi elinle masaya koymuştun.', 'k1_tane_masaya'],
  [N, 'O gece cebinden çıkan taneyi halının kenarına saklamıştın.', 'k1_tane_sakla']];

export const bolum10 = {
  start: 'k0',
  gorevler: [
    { id: 'r10_ezan', ad: 'Ezan vakti', alt: 'Yedi gün doldu. Tespih masaya gelecek, adlar söylenecek. Kimin yanında duracağını sen seçeceksin.',
      adimlar: [{ id: 'kadir', ad: 'Kadir Baba’yla son kez konuş' }, { id: 'tespih', ad: 'Tespihi masaya koy' }, { id: 'kart', ad: 'Ferit’in kâğıdına cevap ver' }], gerek: 2,
      odul: { not: 'Görev tamam: masa senin sözünü bekliyor.' } }],
  onceki: [
    ['Yedi gün doldu. Masanın başında Kara Cemil’in oyma sandalyesi var.'],
    ['Tahsin’e kefil oldun; ezanda kendi ağzıyla konuşacak.', 'k9_tahsin_kefil'],
    ['Tahsin’i ağabeyine teslim ettin.', 'k9_tahsin_sahin'],
    ['Mualla Hanım’ın sırrını Şahin Reis’e söyledin.', 'k9_mualla_soyle'],
    ['Kadir Baba’nın yeminini korudun.', 'k9_mualla_sakla']],
  nodes: {
    k0: { set: 'gazino', mood: 'safak', soguk: true, lines: [
      [N, 'Minarenin hoparlörü cızırdıyor. Ezana birkaç saniye var.'],
      [N, 'Masanın ortasında lacivert kadife bir mendil ve otuz üç tane bal rengi kehribar duruyor.'],
      [N, 'Herkes sana bakıyor. Bu sefer kimse soru sormuyor.'],
      [N, 'Bir saat önce salon daha boştu.']],
      next: 'k1' },

    k1: { set: 'gazino', mood: 'gergin', bolum: 'Bölüm 10 · Tespih Masada', on: ['ferit', 'kadir', 'sahin', 'tahsin?k9_tahsin_kefil'], lines: [
      [N, 'Ezana bir saat. Ferit oyma sandalyede oturuyor, bacak bacak üstüne atmış, bir makbuzdan kâğıt kayık katlıyor.'],
      [N, 'Kadir Baba masanın bir ucunda, Şahin Reis öbür ucunda. Tahsin ağabeyinin arkasında; bu sefer oturması için bir sandalye konmuş.', 'k9_tahsin_kefil'],
      [N, 'Kadir Baba masanın bir ucunda, Şahin Reis öbür ucunda. Tahsin’in yeri boş; ağabeyi onu konakta bırakmış.', 'k9_tahsin_sahin'],
      [N, 'Kadir Baba’nın sandalyesi yüzü kapıya dönük duruyor. Ferit bunu görünce kaşını kaldırıyor.', 'masayi_duzeltti'],
      [N, 'Kadir Baba’nın sandalyesi sırtı kapıya dönük. Kadir Baba bir an duraksıyor, sonra yine de oturuyor.', 'masa_ferit'],
      ['ferit', 'Hoş geldiniz. Ev sahibi olarak söylüyorum: ezana kadar herkes misafirimdir. Ezandan sonra hesap.'],
      ['kadir', '{evlat}, bir dakika yukarı gel.']],
      next: 'k2' },

    k2: { set: 'gazino_ust', mood: 'gergin', on: ['kadir'], tepki: [{ satir: 1, secenekler: [{ t: 'Anlıyorum.', y: 1 }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1 }] }], lines: [
      [N, 'Üst katta yeşil çuhalı masanın başında Kadir Baba bekliyor. Cevizler avucunda, sesleri yavaş.'],
      ['kadir', 'Bu masada kırk bir yıl önce elimi koydum. Bu sabah ne koyacağım, bilmiyorum.'],
      ['kadir', 'Ama bunu bil: sana kızdığım günler oldu. Bu hafta oldu. Yine de arkandayım.', 'k5_kadir_bastir'],
      ['kadir', 'Cevizin biri sende duruyor mu? Dursun. Ses ikimizden de çıksın.', 'k5_kadir_birak'],
      [N, 'Kadir Baba kalkıp pencereye yürüyor. Ezan saati yaklaştıkça dışarısı ağarıyor.']],
      ipucu: 'Kadir Baba’ya söyleyeceğin son söz, aşağıda nasıl duracağını değiştirir.',
      choices: [
        { t: '“Cevizlerin sesi bu sabah da kesilmeyecek Baba.”', to: 'k3', set: 'kadir_soz', adim: 'r10_ezan.kadir', guven: { kadir: +1 } },
        { t: '“Tabancanı burada bırak. Aşağıda silaha gerek yok.”', to: 'k3', set: 'silah_birakti', adim: 'r10_ezan.kadir', guven: { sahin: +1 } },
        { t: '“Mualla Hanım’a gel diyecek misin bu sefer?”', to: 'k3', set: 'kadir_mualla', adim: 'r10_ezan.kadir' }] },

    k3: { set: 'gazino_ust', mood: 'gergin', on: ['kadir', 'leyla'], lines: [
      ['kadir', 'Kesilmeyecek. Söz.', 'kadir_soz'],
      [N, 'Kadir Baba tabancayı masaya koyuyor. Sonra cebinden kırk bir yıllık bir çakı çıkarıp onun yanına bırakıyor.', 'silah_birakti'],
      ['kadir', 'Kırk bir yıl önce diyemedim. Bu sabah merdivenin başında değilim ama. Diyeceğim.', 'kadir_mualla'],
      [N, 'Kapıda Leyla beliriyor. Kulağında annesinin iki küpesi var.'],
      ['leyla', 'Aşağıda herkes hazır. Ferit tespihi istiyor.'],
      [N, 'Leyla bunu söylerken senin gözüne bakıyor ve bir an bekliyor. Söyleyeceğin bir şey varsa şimdi.']],
      next: 'k4' },

    k4: { set: 'gazino', mood: 'gergin', on: ['ferit', 'sahin', 'leyla', 'saniye?k4_tespih_saniye'], soru: 'Tespihi masaya kim koyacak?', lines: [
      [N, 'Tespih senin boynunda. Yedi gündür gömleğinin altında duruyor.', 'k4_tespih_sende'],
      [N, 'Tespih Şahin Reis’in paltosunun iç cebinde. Yedi gündür oradan çıkmadı.', 'k4_tespih_sahin'],
      [N, 'Tespih vestiyerde, on bir numaralı askıda. Defterde “Emanet” yazıyor.', 'k4_tespih_saniye'],
      ['ferit', 'Tespihi görelim. Babam o tespihi kırk bir yıl önce bu masada kaybetti. Ben de geri istiyorum.'],
      ['sahin', 'Babamın tespihi kimsenin önüne konmaz. Masanın ortasına konur.'],
      [N, 'Masanın ortası Ferit’in önü değil. Örtünün yerini kimin düzelttiğini herkes görüyor.', 'masayi_duzeltti']],
      ipucu: 'Tespihi kim koyarsa bu masada son sözün kimde olduğunu herkes görür.',
      choices: [
        { t: 'Tespihi kendin al ve masanın ortasına koy.', to: 'k5', set: 'k10_tespih_sen', adim: 'r10_ezan.tespih', guven: { kadir: +1 },
          buyuk: 'Tespihi masaya sen koydun.' },
        { t: 'Leyla’ya dön: “Sen dizdin. Sen koy.”', to: 'k5', set: 'k10_tespih_leyla', adim: 'r10_ezan.tespih', guven: { leyla: +1 },
          buyuk: 'Tespihi masaya Leyla koydu.' },
        { t: '“Reis, babanızın tespihi. Siz koyun.”', to: 'k5', set: 'k10_tespih_sahin', adim: 'r10_ezan.tespih', guven: { sahin: +1 },
          buyuk: 'Tespihi masaya Şahin Reis koydu.' }] },

    k5: { set: 'gazino', mood: 'gergin', on: ['ferit', 'sahin', 'kadir'], sure: 12, tepki: [{ satir: 2, secenekler: [{ t: 'Anlıyorum.', y: 1 }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1 }] }], lines: [
      [N, 'Tespih kadife mendilin üstüne bırakılıyor. Otuz üç tane, gümüş lale imame, babaannenin bal rengi ipeği.'],
      [N, 'Ferit tespihe bakmıyor bile. Önündeki kâğıdı parmağıyla masanın ortasına itiyor.'],
      ['ferit', 'Kırk bir yıl önce bu masada babam hileyle yenildi. Hileyi yapan karşınızda oturuyor. Kadir Baba bir hilekârdır.'],
      ['sahin', 'Otur Ferit. Nedenini biliyorum. Senden önce öğrendim.', 'k9_mualla_soyle'],
      [N, 'Ferit ilk kez şaşırıyor. Kâğıt kayığı elinde yarım kalıyor.', 'k9_mualla_soyle'],
      [N, 'Şahin Reis yüzüğünü çeviriyor ve Kadir Baba’ya bakıyor. Bilmediği bir şey var ve bunu biliyor.', 'k9_mualla_sakla']],
      ipucu: 'Ferit masaya bir kâğıt koydu. Önce kâğıda mı, tespihe mi cevap vereceğini sen seçiyorsun.',
      choices: [
        { t: '“Hile vardı. Ama sizin babanız bir kadını satacaktı. Nedenini anlatayım.”', to: 'k6', set: 'hile_nedeni', adim: 'r10_ezan.kart', guven: { sahin: +1 } },
        { t: 'Kadir Baba’ya dön: “Baba, sen anlat.”', to: 'k6', set: 'kadir_konustu', adim: 'r10_ezan.kart', guven: { kadir: +1 } },
        { t: '“Kâğıt bekler. Önce tespihin hesabı.”', to: 'k6', set: 'once_tespih', adim: 'r10_ezan.kart', varsayilan: true }] },

    k6: { set: 'gazino', mood: 'gergin', on: ['kadir', 'ferit', 'sahin'], lines: [
      [N, 'Kırk bir yıl önceki geceyi anlatıyorsun: satılacak bir sözleşme, işaretli bir deste, işaretin üstüne konan bir işaret.', 'hile_nedeni'],
      ['kadir', 'Hile yaptım. Cemil’in destesinin üstüne. Bir kadın başka bir şehre satılmasın diye. Kırk bir yıl sustum, bu sabah konuşuyorum.', 'kadir_konustu'],
      [N, 'Ferit’in kâğıdını masanın kenarına itiyorsun. “Önce tespih” diyorsun. Ferit gülümsüyor ama gülümsemesi sertleşiyor.', 'once_tespih'],
      ['ferit', 'Güzel hikâye. Ama bir hikâye kâğıt değildir.'],
      [N, 'Kapı açılıyor. İlk tanık içeri giriyor.']],
      next: 'w1r' },

    w1r: { route: [['k8_saniye_tanik', 'w1'], ['k8_saniye_tuzak', 'w1'], ['', 'w2r']] },
    w1: { set: 'gazino', mood: 'gergin', on: ['saniye', 'ferit'], tepki: [{ satir: 2, secenekler: [{ t: 'Devam et.', y: 1 }, { t: '(dinle)', y: 0 }, { t: 'Yeter artık.', y: -1 }] }], lines: [
      [N, 'Saniye Hanım kareli defteriyle masanın üç adım gerisinde duruyor.'],
      ['saniye', 'On dört numara. 00.20. Rüstem Bey aldı. 00.25. Rüstem Bey geri astı. Kırk yıldır yazarım, bir kez de okurum.'],
      ['saniye', 'Bir de şunu okurum çocuk: Kara Cemil benim ağabeyimdi. Sen de yeğenimsin. Ambarı yakan şişeler benim anahtarımla çıktı.'],
      [N, 'Ferit halasına bakıyor. Kayığı elinden masaya düşüyor.']],
      next: 'w2r' },

    w2r: { route: [['kaptan_davet', 'w2'], ['k7_yusuf_soz', 'w2y'], ['', 'w3r']] },
    w2: { set: 'gazino', mood: 'gergin', on: ['ferit'], lines: [
      [N, 'Kaptan Rıza deri kaplı defterini masaya kendi eliyle bırakıyor. Bileğindeki çapa dövmesi ışığa geliyor.'],
      [N, '“05.35 Eski Ambar İskelesi. Armatör emri” diye okuyor. “Kırk yıl önce babanızın da kaptanıydım Ferit Bey. O bile bunu istemezdi.”']],
      next: 'w2y' },
    w2y: { route: [['k7_yusuf_soz', 'w2c'], ['', 'w3r']] },
    w2c: { set: 'gazino', mood: 'gergin', on: [], lines: [
      [N, 'Kapının yanında çarkçı Yusuf duruyor; aksak bacağına rağmen gelmiş. “O şişeleri ben taşıdım” diyor. “Bana lamba yağı dediler.”']],
      next: 'w3r' },

    w3r: { route: [['k9_tahsin_kefil', 'w3'], ['', 'w4r']] },
    w3: { set: 'gazino', mood: 'gergin', on: ['tahsin', 'sahin'], tepki: [{ satir: 2, secenekler: [{ t: 'Anlıyorum.', y: 1 }, { t: '(sus)', y: 0 }, { t: 'Emin misin?', y: -1 }] }], lines: [
      ['tahsin', 'İpi ben kestim. Bu makasla. İmzaları ben attım. Poliçeyi imzalamadım, suretini sakladım.'],
      [N, 'Tahsin gümüş puro makasını masaya, ağabeyinin önüne koyuyor. Şahin Reis bir süre makasa bakıyor, sonra kardeşine.'],
      ['sahin', 'Otur Tahsin. Bu sefer ön masaya.']],
      next: 'w4r' },

    w4r: { route: [['rustem_tanik', 'w4'], ['', 'w5r']] },
    w4: { set: 'gazino', mood: 'gergin', on: ['rustem', 'kadir'], tepki: [{ satir: 0, secenekler: [{ t: 'Haklısın.', y: 1 }, { t: '(başını salla)', y: 0 }, { t: 'Bilmiyorum ki.', y: -1 }] }], lines: [
      ['rustem', 'Taneyi ben koydum dayı. Tespihi ben sakladım. Beş buçukta da vapuru ben gördüm, salonun penceresinden.'],
      [N, 'Rüstem dayısının yüzüne bakarak söylüyor. Kadir Baba başını bir kez sallıyor.']],
      next: 'w5r' },

    w5r: { route: [['halit_davet', 'w5'], ['', 'k7']] },
    w5: { set: 'gazino', mood: 'gergin', on: ['halit'], tepki: [{ satir: 1, secenekler: [{ t: 'Devam et.', y: 1 }, { t: '(dinle)', y: 0 }, { t: 'Yeter artık.', y: -1 }] }], lines: [
      [N, 'Komiser Halit kapının eşiğinde, elinde termosu, içeri girmeden duruyor.'],
      ['halit', 'Ben burada değilim. Ama kapıdayım. Kimse bu kapıdan izinsiz çıkmaz.']],
      next: 'k7' },

    k7: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir', 'sahin', 'leyla'], soru: 'Ezanda ne yapacaksın?', lines: [
      [N, 'Minareden ezanın ilk sesi geliyor. Herkes susuyor.'],
      ...anma,
      [N, 'Ferit kayığını masaya bırakıp sana bakıyor. Kadir Baba cevizlerini çevirmeyi bırakıyor.'],
      ['sahin', 'Ezan okunuyor. Söyle. Kim aldı, kim yaktı?']],
      ipucu: 'Elinde ne varsa onunla konuşacaksın. Bazı yollar yalnızca daha önce açtığın kapılardan geçer.',
      choices: [
        { t: 'Delilleri tek tek masaya koy: “Tahsin kesti, Rüstem sakladı, Ferit yaktı.”', to: 'h1r', set: ['delilleri_koydu', 'k10_son_delil'], buyuk: 'Ezanda bütün delillerini masaya koydun.' },
        { t: '“Hırsız Nejat. Şalteri o indirdi.”', to: 'ep_e2', set: ['nejati_gosterdi', 'k10_son_nejat'], guven: { kadir: -1 }, if: '!rustem_son_evet', buyuk: 'Ezanda Nejat’ın adını söyledin.' },
        { t: 'Rüstem’le anlaştığın gibi: “Hırsız Nejat.”', to: 'ep_e6', set: ['anlasmayi_tuttu', 'k10_son_rustem'], guven: { kadir: -2 }, if: 'rustem_son_evet', buyuk: 'Rüstem’le anlaşmanı tuttun.' },
        { t: 'Masadan kalk, Cevdet’in kafesine yürü ve kapısını aç.', to: 'ep_e3', set: ['kafesi_acti', 'k10_son_cevdet'], if: 'cevdet_dost', buyuk: 'Ezanda Cevdet’in kafesini açtın.' },
        { t: 'Masaya arkanı dön, Leyla’nın elini tut ve kapıya yürü.', to: 'ep_e5', set: ['leylayla_gitti', 'k10_son_leyla'], if: 'leyla>=4', buyuk: 'Masayı bırakıp Leyla’yla gittin.' },
        { t: 'Kapıya dön: “Bir misafir daha var. Asıl ev sahibi.”', to: 'ep_e8', set: ['muallayi_cagirdi', 'k10_son_mualla'], if: 'masaya_davet', buyuk: 'Ezanda ambarın asıl sahibini masaya çağırdın.' },
        { t: 'Ayağa kalk ve Ferit’in arkasına geç.', to: 'ep_e9', set: ['ferite_gecti', 'k10_son_ferit'], if: 'k6_kart_ferit', buyuk: 'Ezanda Ferit’in arkasına geçtin.' }] },

    h1r: { route: [['!delil_vestiyer_defteri', 'eksik'], ['!delil_puro_makasi', 'eksik'], ['!delil_ambar_sozlesmesi', 'eksik'], ['', 'hesap']] },

    eksik: { set: 'gazino', mood: 'safak', on: ['sahin', 'ferit'], lines: [
      [N, 'Delilleri masaya diziyorsun ama sıra bir yerde kopuyor. Bir defter, bir makas ya da bir imza eksik.'],
      ['ferit', 'Bu kadar mı? Bir hikâye ve birkaç kâğıt parçası.'],
      [N, 'Şahin Reis yüzüğünü çeviriyor. Bir cümle daha bekliyor.']],
      ipucu: 'Elin zayıf. Ya yüzünle oynarsın ya ellerini masaya açarsın.',
      choices: [
        { t: 'Elini ceketinin iç cebine koy ve bekle. Yüzün her şeyi söylesin.', to: 'ep_e4', set: 'son_blof', if: 'blofcu' },
        { t: 'Şahin Reis’in gözüne bak: “Siz bana inanırsınız Reis.”', to: 'ep_e4', set: 'son_blof', if: 'sahin>=4' },
        { t: 'Ellerini masaya koy: “Elimde bu kadar var. Gerisini racon bilir.”', to: 'ep_e2', set: 'teslim_oldu', guven: { sahin: +1 } }] },

    hesap: { set: 'gazino', mood: 'safak', on: ['sahin', 'tahsin?k9_tahsin_kefil', 'ferit'], lines: [
      [N, 'Vestiyer defterinin satırı, puro makasındaki ipek lifi, noktasız K. Tahsin kesti, Rüstem sakladı. Sıra masada eksiksiz.'],
      ['sahin', 'Tespihin hesabı kapandı. Şimdi yangının hesabı.'],
      [N, 'Herkes oyma sandalyeye dönüyor. Ferit kayığını bitirmiş, masanın ortasına bırakıyor.'],
      ['ferit', 'Benim adım bir yangına karışmaz. Elinizde ne var?']],
      next: 'ferit_r' },

    ferit_r: { route: [['!delil_sigorta_policesi', 'ep_e7'], ['!delil_seyir_defteri', 'ep_e7'], ['k7_yusuf_soz', 'ferit_son'], ['riza_defter', 'ferit_son'], ['', 'ep_e7']] },

    ferit_son: { set: 'gazino', mood: 'safak', on: ['ferit', 'sahin', 'kadir'], lines: [
      [N, 'Poliçeyi masaya koyuyorsun: taş dolu sandıklar, yangından altı gün önce. Yanına seyir defterinin sayfasını: 05.35, armatör emri.'],
      [N, 'Ferit kâğıtlara bakıyor. Kayığına uzanıyor ama dokunmuyor.'],
      ['ferit', 'Babam bu masada her şeyini kaybetti. Ben yalnızca geri almak istedim.'],
      ['kadir', 'Baban bu masada bir kadını kaybetti. Gerisi kâğıttı.']],
      ipucu: 'Ferit masada kaybetti. Onu nasıl uğurlayacağın, bu semtin yarınını belirler.',
      choices: [
        { t: 'Kapıya seslen: “Komiserim, içeri girebilirsiniz.”', to: 'ep_e1', set: 'ferit_komisere', if: 'halit_davet' },
        { t: 'Babasının fotoğrafını önüne koy: “Kırk bir yıl yeter Ferit Bey.”', to: 'ep_e1', set: 'ferit_foto' },
        { t: '“Hesap evin içinde kapandı. Misafirliğiniz bitti Ferit Bey.”', to: 'ep_e7', set: 'feriti_birakti', guven: { kadir: +1 } }] },

    // ---------- Sonsözler: her sondan önce büyük kararlar adıyla anılır ----------
    ep_e1: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin', 'leyla'], lines: [
      [N, 'Ezanın son sesi tavanda dağılırken masaya bir bir bakıyorsun.'],
      [N, 'Vapurda poliçeyi almıştın; Rüstem o gece senin yüzünden ambarda kaldı ama poliçe bugün masada.', 'k6_police_al'],
      [N, 'Vapurda Rüstem’i kurtarmıştın; kâğıdı Komiser ve Tahsin buldu, Rüstem de sana borcunu ödedi.', 'k6_rustem_kurtar'],
      [N, 'İki reis kasayı birlikte açmıştı. Bu sabah aynı masada ikisi de ayağa kalkıyor.', 'k7_kasa_birlikte'],
      [N, 'Kasayı sen açmıştın. İki reis hâlâ birbirine bakmakta zorlanıyor ama aynı yere bakıyorlar.', 'k7_kasa_sen'],
      [N, 'Yusuf’a verdiğin söz tuttu; oğlu bu sabah motorunun başında.', 'k7_yusuf_soz'],
      [N, 'Tahsin’e kefil olmuştun. Kâtip ilk kez ön masada oturuyor.', 'k9_tahsin_kefil']],
      next: 'e1' },

    ep_e7: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin'], lines: [
      [N, 'Elinde Ferit’i bağlayacak bir kâğıt yok, ya da onu bağlamak istemedin.'],
      [N, 'Vapurda Rüstem’i kurtarmak için poliçeyi bırakmıştın.', 'k6_rustem_kurtar'],
      [N, 'Yusuf’u tehditle konuşturmuştun; o sayfa bu sabah zorla alınmış bir kâğıt.', 'k7_yusuf_tehdit'],
      [N, 'Komiser’e sigorta etiketini vermemiştin; kapıda kimse beklemiyor.', 'k5_halit_sakla'],
      [N, 'Ezan gecesi adları herkesin önünde söylemiştin. Tespihin hesabı çoktan kapanmıştı.', 'k3_ezan_isim'],
      [N, 'Ezan gecesi adları söylememiştin. Bu sabah söyledin; ama yalnızca evin içindekileri.', 'k3_ezan_bekle']],
      next: 'e7' },

    ep_e4: { set: 'gazino', mood: 'safak', on: ['sahin', 'kadir'], lines: [
      [N, 'Elinde eksik bir el var ve bunu yalnızca sen biliyorsun.'],
      [N, 'Vapurda Ferit’e sahte bir maça kızı vermiştin. O sabah Ferit yanık kenarlı bir kâğıt bekliyordu, temiz bir kâğıt koydu.', 'k6_kart_blof'],
      [N, 'Şahin Reis sana bu hafta defalarca inandı: kefil istemediğinde, Nejat’ı verdiğinde, adları söylediğinde.', 'sahin>=4'],
      [N, 'Tahsin’in zarfı hâlâ iç cebinde. Ağırlığı bu sabah bir silah gibi duruyor.', 'k3_zarf_al']],
      next: 'e4' },

    ep_e2: { set: 'gazino', mood: 'safak', on: ['sahin', 'kadir'], lines: [
      [N, 'Söylediğin ad masada kalıyor ve kimse onu almıyor.'],
      [N, 'Nejat’ı o gece de Şahin Reis’e vermiştin. Bu sabah ikinci kez veriyorsun.', 'k2_nejat_ver'],
      [N, 'Nejat’ı o gece Şahin Reis’in adamlarından korumuştun. Bu sabah onu sen gösterdin.', 'k2_nejat_koru'],
      [N, 'Vestiyer defterini zorla istemiştin; Saniye Hanım o gün defterini kapatmıştı.', 'saniye_dert'],
      [N, 'Kasayı sen açmıştın ve iki reis bu sabah yine iki ayrı uçta oturuyor.', 'k7_kasa_sen']],
      next: 'e2' },

    ep_e3: { set: 'gazino', mood: 'safak', on: ['kadir', 'sahin', 'nejat'], lines: [
      [N, 'Cevdet seni ilk geceden tanıyor. Leblebiyi hep sen verdin.'],
      [N, 'Taneyi o gece halının kenarına saklamıştın. Cevdet de bir şeyleri saklamayı bilir.', 'k1_tane_sakla'],
      [N, 'Taneyi o gece masaya kendin koymuştun. Bu sabah bir kuşun da kendi işini yapmasına izin veriyorsun.', 'k1_tane_masaya'],
      [N, 'Tespihi Saniye Hanım’ın askısına emanet etmiştin; kuş o askıyı da bilir.', 'k4_tespih_saniye'],
      [N, 'Nejat’ı korumuştun. Kafesin anahtarı bu sabah onun cebinden çıkıyor.', 'k2_nejat_koru']],
      next: 'e3' },

    ep_e5: { set: 'gazino', mood: 'safak', on: ['leyla'], lines: [
      [N, 'Leyla’nın eli elinde. Masadaki kimse sizi durdurmuyor.'],
      [N, 'Yangında Leyla’nın peşinden dumana dalmıştın. Avucundaki yanık hâlâ geçmedi.', 'k4_ambar_gir'],
      [N, 'Adaya onu da götürmüştün. Ters kayığın üstünde bir akşam bekledi seni.', 'k8_leyla_gel'],
      [N, 'Adaya onu götürmemiştin. Bu sabah onu bırakmıyorsun.', 'k8_leyla_kal'],
      [N, 'Tespihi masaya o koydu. Bıraktığı son şey o oldu.', 'k10_tespih_leyla'],
      [N, 'Ona “Birlikte gidelim” demiştin. Bilet hâlâ cebinde.', 'birlikte_gidelim']],
      next: 'e5' },

    ep_e6: { set: 'gazino', mood: 'safak', on: ['rustem'], lines: [
      [N, 'Rüstem sargılı eliyle omzuna dokunuyor. Ortaklık bu sabah tamamlandı.'],
      [N, 'İlk gece sokakta onun elini sıkmıştın.', 'k2_rustem_evet'],
      [N, 'İlk gece onun elini havada bırakmıştın. Dün sıktın.', 'k2_rustem_hayir'],
      [N, 'Vapurda onu kurtarmıştın. Borcunu böyle ödüyor.', 'k6_rustem_kurtar'],
      [N, 'Tahsin’in zarfı hâlâ cebinde. İkisi bir arada çok ağır.', 'k3_zarf_al']],
      next: 'e6' },

    ep_e8: { set: 'gazino', mood: 'safak', on: ['mualla', 'kadir', 'sahin'], lines: [
      [N, 'Kapı açılıyor. Simli, ezik sahne ayakkabılarıyla, beyaz topuzunda kurumuş bir orkideyle Mualla Hanım içeri giriyor.'],
      [N, 'Adada onu masaya çağırmıştın. Kırk bir yıl sonra ilk kez bu salona adım atıyor.', 'masaya_davet'],
      [N, 'Şahin Reis’e dün akşam her şeyi söylemiştin. Ayağa kalkan ilk kişi o oluyor.', 'k9_mualla_soyle'],
      [N, 'Kadir Baba’nın yeminini korumuştun. Şahin Reis kadını ilk kez görüyor ve neden yirmi yıl kavga ettiğini bir bakışta anlıyor.', 'k9_mualla_sakla'],
      [N, 'Saniye Hanım vestiyerden çıkıp kürkü onun omuzlarına koyuyor.', 'k8_saniye_tanik'],
      [N, 'Mualla Hanım’a Kadir Baba’nın cevizini vermiştin. Avucunda hâlâ duruyor.', 'ceviz_verdi'],
      ['mualla', 'Ben geldim yavrum. Ambar benimse, sandalye de benim. Kalk bakalım oradan, Cemil’in oğlu.']],
      next: 'e8' },

    ep_e9: { set: 'gazino', mood: 'safak', on: ['ferit', 'kadir'], lines: [
      [N, 'Ferit’in arkasına geçiyorsun. Oyma sandalyenin sırtındaki dümen sırtına değiyor.'],
      [N, 'Vapurda maça kızını onun avucuna koymuştun. Bu sabah kâğıt masada, Kadir Baba’nın önünde.', 'k6_kart_ferit'],
      [N, 'Tahsin’in zarfını da almıştın. Kâtip sana bakıp başını sallıyor; aynı yoldan geçtiniz.', 'k3_zarf_al'],
      [N, 'Barış gecesi Kadir Baba senin için kefil olmuştu. Şimdi onun adı masada tek başına.', 'k1_kefil_kadir'],
      [N, 'Kadir Baba’yı sırrı için sıkıştırmıştın. Öğrendiğini başkasına sattın.', 'k5_kadir_bastir']],
      next: 'e9' },

    ...sonlar
  }
};
