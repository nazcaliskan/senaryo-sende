import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 10 (final): "Evet mi, Hayır mı?"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: ev (nikâh sabahı), hastane (sağlık ocağı), sokak (meydan), bahce (Kocazeytin), sonlar (bahce, iskele, vapur, resmi_daire).
// KARAKTERLER: nebahat, husnu, baris, haluk, doktor, nehir, baba, gonul, efe, turan, memur.
// Okunan önceki bayraklar: yuz_vekalet / yuz_kayit / yuz_banka / yuz_baba, rusvet_kabul, rapor_temiz / rapor_supheli, haluk_anla / haluk_kars,
//   kimlik_al / baba_verdi / kimlik_babada / kimlik_birak, sahit_baba / sahit_gonul / sahit_sen, an_baris / an_nehir / an_aile, pasa_kacir,
//   tepsi_gonul, efe_baba_yaz, sir_sahiplen, delil_epikriz.
// Bu bölümün bayrakları: rapor_haluk / rapor_sinan / rapor_kendi (Hüsnü'nün raporu), son_* (ana karar).

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g10soguk (Kocazeytin, kurdeleli Bozkurt, "Bir dakika"); görev r10_nikah, yan r10_yan.
//   j1a/j1b/j1c -> g10sohbet (sohbet): Nehir muhtarlıktan yazıyor -> g10_nehir_yakin / g10_nehir_uzak (j1h'de anılır)
//   j1g -> g10kanit (kanıt): gelin arabasının camına ne asılsın -> g10_cam_tamam / g10_cam_bos (j1i'de anılır)
//   j1i artık süreli bir karar (yeni bayraklar bozkurt_korna / bozkurt_el / bozkurt_bekle, varsayılan bozkurt_bekle; j2'de anılır)
//   -> g10sira (sıra): Fikret Bey'in rüzgârda dağılan tören kâğıdı -> g10_toren_tam / g10_toren_karisik (j3t ve j3'te anılır)
//   Görev ödülü yalnızca j3t ve j3'te son karardan önce bir ipucu satırı; sonlar, koşulları ve ödülleri değişmedi.
//   Düzeltme: j2'de babaannen "evden çıkıyor" değil, Bozkurt'tan iniyor (j1i'de arabaya binmişti). Geri çağrı: g5_iz_kaldi (j1i).
export const cast = {};

export const bolum10 = {
  start: 'g10soguk',
  onceki: [
    ['Kına gecesinde damat yakalandı. Cezası bir türküydü.'],
    ['Zeytinlikte Turan Amca her şeyi itiraf etti.', 'yuz_vekalet'],
    ['Zeytinlikte Turan Amca kendi sesini dinledi ve itiraf etti.', 'yuz_kayit'],
    ['Haluk Bey dilekçe yazmıştı: babasının akli melekeleri hakkında.'],
    ['Bugün saat on birde nikâh. Kocazeytin’in altında.']],
  gorevler: [
    { id: 'r10_nikah', ad: 'Evet mi, hayır mı?', alt: 'İki rapor, bir kimlik, bir gelin arabası. Saat on bir.',
      adimlar: [{ id: 'rapor', ad: 'Kaptanın raporu için bir yol seç' }, { id: 'cam', ad: 'Gelin arabasının camını süsle' }, { id: 'toren', ad: 'Tören kâğıdını sıraya koy' }], gerek: 2,
      odul: { set: 'r10_nikah', not: 'Son karardan önce bir ipucu seni bekliyor.' } },
    { id: 'r10_yan', ad: 'Gelin geliyor', yan: true, alt: 'Muhtar bir şey yazıyor, Bozkurt son kez öksürüyor.',
      adimlar: [{ id: 'nehir', ad: 'Nehir’e cevap ver' }, { id: 'bozkurt', ad: 'Kocazeytin’in önünde bir şey yap' }],
      odul: { not: 'Bozkurt’un ön panelindeki ışık on beş yıl sonra söndü. Baban bunu kaydetti.' } }],
  nodes: {
    g10soguk: { set: 'bahce', soguk: true, lines: [
      [N, 'Kocazeytin’in altında yüz sandalye, iki yüz kişi.'],
      [N, 'Gri bir minibüs öksürerek yaklaşıyor. Camında tebeşirle bir yazı, kaputunda kurdeleler.'],
      [N, 'Ön koltukta bir gelin kemerini çözmüyor. “Bir dakika” diyor. “Elli dokuz yıl bekledim.”']],
      next: 'j0' },

    j0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 10 · Evet mi, Hayır mı?', on: ['husnu', 'baris', 'haluk'], lines: [
      [N, 'Nikâh sabahı. Saat yedi. Babaannenin evinde herkes uyanık, kimse uyumadı. Annen mutfakta, bir tencere dolma, bir tepsi börek. Nikâha dolma götürülür mü? Bu ailede götürülür.'],
      [N, 'Babaannen odasında. Gönül Hala ile annen gelinliği ütülüyor. Kapı kapalı. İçeriden babaannenin sesi geliyor: “Yakaya dikkat edin. Papatyaları ezmeyin. Elli dokuz yıllık o yaka.”'],
      [N, 'Avluda Hüsnü Kaptan. Takım elbisesini giymiş, lacivert, kaptan düğmeli. Kasketi elinde. Kınalı avucuna bakıyor. Gece boyunca kuyunun başında oturmuş, belli.'],
      [N, 'Ve kapının önünde iki adam. Haluk Bey ile Barış. Konuşmuyorlar. Birbirlerine bakmıyorlar. Haluk Bey’in elinde bir kâğıt. Dilekçe. Geri çekme dilekçesi mi, yoksa hâlâ aynı dilekçe mi, belli değil.'],
      [N, 'Fikret Bey saat on birde gelecek. İki rapor isteyecek. Babaanneninki var. Hüsnü’nünki yok. Haluk Bey’in dilekçesi masada durdukça, Hüsnü’nün raporu olmadan nikâh kıyılamaz.'],
      [N, 'Barış sana bakıyor. Gece avluda bir şey söyledin ya da söylemedin. Ama şu an sana bakıyor ve bir şey istiyor. “Yardım et” diyor gözleri.'],
      [N, 'Üç yol var. Haluk Bey’le konuşmak. Doktor Sinan’ı çağırmak. Ya da Hüsnü Kaptan’ı alıp sağlık ocağına götürmek, bayram üçüncü günü, nöbetçi doktora.']],
      ipucu: 'Hüsnü’nün raporu bu sabah bir şekilde masaya gelecek. Hangi yoldan geleceği, bir babayla oğlun ve bir doktorla köyün arasındaki şeyi belirler.',
      choices: [
        { t: 'Haluk Bey’in yanına git. “Dilekçeyi çekin. Babanız için değil, Barış için.”', to: 'j0b', set: 'rapor_haluk', guven: { baris: +1 }, adim: 'r10_nikah.rapor' },
        { t: 'Doktor Sinan’ı ara. “Hüsnü Kaptan’a da saat çizdirin.”', to: 'j0b', set: 'rapor_sinan', adim: 'r10_nikah.rapor' },
        { t: 'Hüsnü’nün koluna gir. “Kaptan, sağlık ocağına gidiyoruz. Siz de bir saat çizin.”', to: 'j0b', set: 'rapor_kendi', guven: { nebahat: +1 }, adim: 'r10_nikah.rapor' }] },

    j0b: { set: 'ev', mood: 'safak', on: ['haluk', 'baris', 'husnu', 'doktor'], lines: [
      [N, 'Haluk Bey’in karşısında duruyorsun. Söylüyorsun. Haluk Bey dilekçeye bakıyor. Sonra oğluna.', 'rapor_haluk'],
      [N, 'Haluk Bey bir süre bir şey söylemiyor. Sonra dilekçeyi ikiye yırtıyor. Dörde. Sekize. Parçaları cebine koyuyor. “Fikret Bey’i ben ararım” diyor. “Geri çekiyorum diye.” Cunda’daki kahvede ona “battım baba demek zor” demişti. Şimdi diyor.', 'haluk_anla'],
      [N, 'Haluk Bey önce sert bakıyor. Kahvede ona söylediklerin hâlâ aklında. Ama Barış babasının yanına geliyor, elini koluna koyuyor. Haluk Bey dilekçeye bakıyor, oğluna bakıyor. Sonra yırtıyor. Yavaşça. “Senin için değil” diyor sana. “Onun için.”', '!haluk_anla'],
      ['haluk', 'Baba. Özür dilerim. Evi satmayacağım. Borcu başka yerden öderim. Sen evlen. Ben de... ben de nikâhta ön sırada otururum, eğer beni istersen.', 'rapor_haluk'],
      [N, 'Hüsnü Kaptan oğluna bakıyor. Kasketini başına geçiriyor. “Ön sırada otur” diyor. “Ama kravatını gevşet. Nikâhta kravat sıkılmaz.”', 'rapor_haluk'],
      [N, 'Doktor Sinan yirmi dakikada geliyor. Elinde çantası, gözleri bu sefer yerinde. Hüsnü’ye bir kâğıt, bir kalem veriyor. “Saat çizin Kaptan. On biri on geçe.”', 'rapor_sinan'],
      [N, 'Doktor Sinan geliyor ama yüzü gergin. Telefonu iki kere çalıyor, açmıyor. Turan Amca. Sonra telefonu kapatıp cebine koyuyor. Hüsnü’ye bir kâğıt uzatıyor. “Saat çizin Kaptan.”', 'rapor_supheli'],
      [N, 'Hüsnü saati çiziyor. Bir pusula gibi. Rakamların yerine kerteriz noktaları koyuyor: kuzey, güney, doğu, batı. Akrep ve yelkovan doğru yerde. Altına bir halat çiziyor. Doktor gülüyor. Raporu yazıyor. “Bilişsel olarak tam. Ayrıca yön bulma yeteneği hekimden iyi.”', 'rapor_sinan'],
      [N, 'Hüsnü’yle sağlık ocağına yürüyorsunuz. Köy yolu, bayram sabahı, çocuklar şeker toplamaya çıkmış. Nöbetçi doktor genç, ilk görev yeri, Hüsnü’yü görünce telaşlanıyor.', 'rapor_kendi'],
      [N, 'Hüsnü saati çiziyor. Bir vapur saati, bir pusula, bir de rakamların arasına küçük bir papatya. Genç doktor raporu yazıyor. Sonra “Bu papatya ne?” diye soruyor. Hüsnü “Elli dokuz yıllık bir randevu” diyor. Doktor anlamıyor ama imzalıyor.', 'rapor_kendi'],
      [N, 'Saat dokuz buçuk. İki rapor. İkisi de temiz. Ya da biri temiz, öbürü “uzman görüşü önerilir” diyor, ama artık iki rapor da masada olacak. Fikret Bey ne der, bilinmez.'],
      [N, 'Sonra sıra kimliğe geliyor.']],
      route: [['kimlik_al', 'j1a'], ['baba_verdi', 'j1a'], ['yuz_vekalet', 'j1b'], ['yuz_kayit', 'j1b'], ['', 'j1c']] },

    j1a: { set: 'sokak', on: ['nehir', 'baba'], lines: [
      [N, 'Kimlik Nehir’de. Muhtarlığın çekmecesinde, bir zarfın içinde, kilitli. Nehir zarfı çıkarıyor, babaannenin kimliğini masanın üstüne koyuyor.'],
      [N, 'Baban kimliğe bakıyor. Torpidodan çıkan, senin cebine giren, Nehir’in çekmecesinde iki gün bekleyen kimlik. Sana dönüyor.', 'kimlik_al'],
      ['baba', 'Torpidodan aldın. Biliyordum. Abim sorduğunda yüzüne baktım, anladım. Kızdım. Ama bak, şimdi burada. Abimde değil. Burada.', 'kimlik_al'],
      [N, 'Baban omzuna vuruyor. Bir kere. Sert değil. Bu sefer bir onay değil, bir affetme.', 'kimlik_al'],
      [N, 'Baban kimliğe bakıyor. Benzinlikte kendi eliyle sana verdiği kimlik. Abisine ilk “hayır”ını dediği kimlik. Gülümsüyor. “İyi ki vermişim” diyor.', 'baba_verdi'],
      [N, 'Nehir kimliği nikâh dosyasına koyuyor. Dosyayı kapatıyor. Meydana bakıyor. Kocazeytin’in altında köylüler sandalye diziyor. Turan Amca’nın adamları yok. Sandalyeleri kimse toplamıyor bu sefer.'],
      [N, 'Kırk sandalye değil. Yüz sandalye. Köyün her evi bir sandalye getirmiş. Hiçbiri aynı değil. Hasır, plastik, ahşap, bir tane de bir berber koltuğu.']],
      next: 'g10sohbet' },

    j1b: { set: 'sokak', on: ['nehir', 'baba'], lines: [
      [N, 'Kimlik babanda. Dün gece zeytinlikte abisinin titreyen elinden aldığı kimlik. Baban gece boyunca onu cebinde taşımış, yastığın altına bile koymuş.'],
      [N, 'Baban kimliği Nehir’e uzatıyor. Nehir alıyor, nikâh dosyasına koyuyor. Baban bir şey söylüyor, sesi kısık.'],
      ['baba', 'Abim sabah evden çıkmadı. Kapıyı çaldım, açmadı. Pencereden baktım. Oturuyordu, elinde annemin bir fotoğrafı. Gençlik fotoğrafı. Bakıyordu.'],
      ['nehir', 'Gelir mi nikâha?'],
      ['baba', 'Bilmiyorum. Gelirse bir sandalye ayır. Ön sırada. Gelmezse de ayır. Annem öyle ister.'],
      [N, 'Meydanda köylüler sandalye diziyor. Yüz sandalye. Köyün her evi bir sandalye getirmiş. Nehir ön sıraya bir sandalye koyuyor, üstüne bir kâğıt: “Turan.” Kâğıt rüzgârda kıpırdıyor.']],
      next: 'g10sohbet' },

    j1c: { set: 'sokak', on: ['nehir', 'efe'], lines: [
      [N, 'Kimlik Turan Amca’da. Dün gece zeytinlikte vermedi. “Masada olacak” dedi, ya da hiçbir şey demeden gitti. Sabah evinden çıkmadı. Kapısı kilitli.'],
      [N, 'Saat on. Nehir muhtarlığın önünde, telefonla Fikret Bey’i arıyor. Kimlik olmadan nikâh kıyılamaz. Nüfus müdürlüğü bayramda kapalı. Geçici kimlik belgesi çıkarılamaz.'],
      [N, 'Sonra Efe koşarak geliyor. Elinde bir zarf. Kahverengi, buruşuk. “Muhtarlığın kapısının altındaydı” diyor nefes nefese. “Biri bırakmış. Gece.”'],
      [N, 'Zarfı açıyorsun. İçinde babaannenin kimliği. Bir de bir kâğıt parçası, kurşun kalemle, titrek bir el yazısıyla: “Anne, affet. T.”'],
      [N, 'Başka bir şey yok. Bir açıklama yok, bir itiraf yok, bir imza yok. Sadece bir kimlik ve dört kelime.'],
      [N, 'Nehir kimliği nikâh dosyasına koyuyor. Meydanda köylüler sandalye diziyor. Yüz sandalye. Nehir ön sıraya bir sandalye koyuyor, üstüne bir kâğıt: “Turan.” Kâğıt rüzgârda kıpırdıyor. Bu sandalyenin dolacağına kimse inanmıyor. Ama kimse kaldırmıyor da.']],
      next: 'g10sohbet' },

    // Mini oyun (sohbet): Nehir muhtarlıktan yazıyor.
    g10sohbet: { set: 'sokak', lines: [
      [N, 'Saat on. Meydana yürürken telefonun titriyor. Nehir. Muhtarlıktan, mühür elinde yazıyor olmalı.']],
      ipucu: 'Nehir bu nikâhı aylardır kuruyor. Bugün birinin “Ben buradayım” demesi yeter.',
      oyun: { tur: 'sohbet', kim: 'nehir', soru: 'Nehir yazıyor. Cevap ver.', akis: [
        ['nehir', 'sandalye yüz. gelen iki yüz. matematik tutmuyor'],
        ['nehir', 'ziraat mühendisiyim ben. bunu da hesaplayamadım'],
        { secenek: [
          { t: 'Çocuklar ağaca çıkar. Amcalar ayakta durur. Tutar.', y: 1, cevap: [['nehir', 'ayakta kalan teyzeleri ben tutarım. tamam']] },
          { t: 'Kahveden sandalye getirelim.', y: 0, cevap: [['nehir', 'kahvecinin hepsi geldi zaten. kırk tane']] },
          { t: 'Senin işin, muhtarım.', y: -1, cevap: [['nehir', 'evet. benim işim']] }] },
        ['nehir', 'mühür bende. ilk defa bir nikâhta mühür basacağım. elim titriyor'],
        { secenek: [
          { t: 'Titresin. İlk nikâh titrer.', y: 1, cevap: [['nehir', 'sen de titriyor musun']] },
          { t: 'Fikret Bey basar, sen izle.', y: 0, cevap: [['nehir', 'olmaz. muhtarlık mührü benim']] },
          { t: 'Mühür mühür işte.', y: -1, cevap: [['nehir', 'sen bir mühür hiç basmadın belli']] }] }],
      sonucMetni: { iyi: 'Nehir bir traktör emojisi gönderiyor. Sonra bir kalp. Sonra kalbi silip yine traktör.', orta: 'Nehir “meydanda görüşürüz” yazıyor.', kotu: 'Nehir çevrimdışı. Mühür onu bekliyor.' } },
      choices: [
        { t: 'Nehir’in sabahına ortak oldun.', to: 'g10sohbet_iyi', sonuc: 'iyi', set: 'g10_nehir_yakin', adim: 'r10_yan.nehir' },
        { t: 'Nehir’le yazışma kısa kaldı.', to: 'g10sohbet_kotu', set: 'g10_nehir_uzak' }] },

    g10sohbet_iyi: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Muhtarlığın camından Nehir’in silueti görünüyor. Mührü havaya kaldırıp sallıyor.'],
      [N, 'Görüp görmediğini bilmiyor. Ama sallıyor.']],
      next: 'j1d' },

    g10sohbet_kotu: { set: 'sokak', lines: [
      [N, 'Telefonu cebine koyuyorsun. Meydandan halay sesi geliyor, köyün yarısı daha nikâh olmadan oynamaya başlamış.'],
      [N, 'Muhtarlığın camında kimse yok. Nehir sandalye saymaya gitmiş olmalı.']],
      next: 'j1d' },

    j1d: { set: 'sokak', on: ['efe', 'gonul', 'haluk'], lines: [
      [N, 'Saat on buçuk. Meydan bir düğün alanına dönüşmüş. Çeşmenin başında kadınlar şerbet dağıtıyor. Kahvehanenin önünde amcalar takım elbiselerini giymiş, otuz yıllık ceketler, naftalin kokulu.'],
      [N, 'Efe yayında. Telefonu bir sopaya bağlamış, yüksekten çekiyor. Yayında üç yüz bin kişi. Bir haber sitesi canlı bağlantı istemiş, Efe reddetmiş. “Bu bizim düğünümüz” demiş. Sonra yüzüne bakıp “bizim” dediğine şaşırmış.'],
      ['efe', 'Millet, düğün başlamak üzere. Babaanne gelinliğini kendisi dikti. Kaptan dede gece kuyunun başında oturdu. Kuzenim üç gündür uyumadı. Ben de. Hepimiz zombiyiz ama mutluyuz.'],
      [N, 'Kalabalığın arasından bir meleme. Uzun, tanıdık. Herkes dönüp bakıyor. Paşa. Boynunda kırmızı kurdele, zeytinlikten çıkıp gelmiş. Kocazeytin’in altına kadar yürüyor, bir sandalyenin yanına yatıyor. Kimse onu kovmuyor.', 'pasa_kacir'],
      [N, 'Kalabalığın arasından bir meleme. Paşa. Turan Amca’nın bahçesinde bağlı, kurdelesi hâlâ boynunda. Bayramın üçüncü günü, hâlâ kesilmemiş. Bıçakçı “bu koç uğursuz, internet onu seviyor” deyip gitmiş.', '!pasa_kacir'],
      [N, 'Gönül Hala ile Haluk Bey çeşmenin yanında. Haluk Bey’in kravatı gevşek. Gönül Hala onun yakasını düzeltiyor. Haluk Bey kıpırdamadan duruyor. Kına gecesindeki mum, belli, bir şey yakmış.', 'tepsi_gonul'],
      [N, 'Gönül Hala çeşmenin yanında, aynasına bakıp rimelini düzeltiyor. Haluk Bey iki metre ötede, kravatıyla uğraşıyor. İkisi göz göze geliyor. Haluk Bey “Gönül Hanım, kravatım düz mü?” diye soruyor. Gönül Hala bakıyor. “Değil” diyor. Düzeltiyor.', '!tepsi_gonul'],
      [N, 'Annen dolma tenceresini masanın kenarına koyuyor. Nikâh masasının kenarına. Fikret Bey gelince ilk işi bir dolma yemek olacak, annen bundan emin.'],
      [N, 'Baban evden çıkıyor. Kahverengi bir ceket giymiş. Eski, biraz büyük, omuzları düşük. Naftalin kokusu iki metreden geliyor. Dedenin ceketi. Babaannenin sandığından. Baban ceketin cebine elini sokuyor, bir şey çıkarıyor. Eski bir sigara paketi. Boş. Elli yıllık.'],
      [N, 'Baban paketi bir süre elinde tutuyor. Sonra geri koyuyor. Sana bakıyor. “Babam da gelsin dedi annem” diyor. “Ceketiyle.”']],
      next: 'j1d2' },

    j1d2: { set: 'sokak', on: ['efe', 'haluk'], lines: [
      [N, 'Paşa’nın kaderi meydanın ortasında, bir anlaşmayla çözülüyor. Peynir ajansından bir kadın gelmiş, İzmir’den, sabahın yedisinde yola çıkmış. Elinde bir sözleşme. Haluk Bey’le bir masaya oturuyorlar.'],
      [N, 'Sözleşmede: Paşa reklam yüzü olacak. Kesilmeyecek. Ömür boyu. Bakımı, veterineri, yemi ajanstan. Gelirin yüzde yirmisi köyün su deposuna. Bir de yeni bir madde, Efe’nin isteği: Paşa nikâhta bulunacak, kurdelesiyle.'],
      ['efe', 'Paşa şahit olsun diyecektim ama Fikret Bey koç şahit olmaz dedi. Telefonda sordum.'],
      ['haluk', 'Hukuken haklı. Koçun nüfus kaydı yok.'],
      [N, 'Sözleşme imzalanacak. Ama Paşa’nın sahibi kim? Turan Amca. Turan Amca nerede? Kimse bilmiyor. Ya da biliyor ama söylemiyor. Ajans kadını saatine bakıyor.'],
      [N, 'O sırada babaannenin evinden bir ses. Babaannen, pencereden, gelinliğin yarısı giyilmiş, saçları yarım. “Paşa benim!” diye bağırıyor. “Turan’a kuzuyken ben aldım! Kooperatiften! Fatura bende!”'],
      [N, 'Meydan bir an susuyor. Sonra kahkaha. Babaannen pencereden bir kâğıt sallıyor. Sarı, buruşuk. Kooperatif faturası. 2023. “Bir adet erkek kuzu. Alıcı: Nebahat Yılmaz.”'],
      ['haluk', 'Her şeyin faturasını saklayan bir kadın. Babam bu kadınla nasıl başa çıkacak?'],
      [N, 'Babaannen sözleşmeyi pencereden imzalıyor. Ajans kadını kâğıdı yukarı uzatıyor, babaannen eğiliyor, imzalıyor, geri veriyor. Yetmiş dokuz yaşında, gelinliğin yarısıyla, bir pencereden, bir koçun hayatını kurtaran bir imza.'],
      [N, 'Paşa meydanın ortasında, kurdelesiyle, ot yiyor. Bir koç bilmez ama bugün emekli oldu. Efe yayına yazıyor: “Paşa yaşıyor.” İki milyon kalp.']],
      next: 'j1e' },

    j1e: { set: 'ev', on: ['nebahat', 'gonul', 'nehir'], lines: [
      [N, 'Babaannenin evi. Arka oda. Gelinlik giyilmiş. Bel dün gece daraltılmış, babaannenin kendi eliyle, ağzında iğnelerle. Yüzük genişletilmiş, bir tığ ve bir çay kaşığıyla, nasıl yapıldığını kimse anlamamış.'],
      [N, 'Nehir babaannenin saçını yapıyor. Topuz. Karanfil yine saçta, Rıfat Dede’nin karanfili, solmuş ama yerinde. Gönül Hala rimel sürüyor. Kendi gözlerine değil, babaannenin. Babaannen kıpırdıyor.'],
      ['nebahat', 'Gönül, ben rimel sürmem. Kırk yıl sürmedim.'],
      ['gonul', 'Bugün süreceksin anne. Kırk yılın acısını çıkaracaksın.'],
      [N, 'Sonra bir gelenek. Gelin ayakkabısının altına bekâr kızların adı yazılır. Gün içinde silinen isim evlenir. Babaannen ayakkabısını ters çeviriyor. Bir kalem istiyor. Yazıyor.'],
      [N, 'Birinci isim: Gönül. Gönül Hala itiraz ediyor, “Anne ben boşandım, bekâr değilim.” Babaannen “boşanan bekârdır” diyor. Gönül Hala bir şey demiyor. Yüzü kızarıyor. Pencereden Haluk Bey’in kravatına bakıyor.'],
      [N, 'İkinci isim: Nehir. Nehir “Nebahat Hanım!” diyor. Babaannen göz kırpıyor. Üçüncü isim. Babaannen kalemi tutuyor, sana bakıyor. Senin adını yazıyor. Ya da adının yerine bir şey çiziyor: bir uçak mı, bir traktör mü, belli değil.'],
      ['nehir', 'Bu ne? Uçak mı traktör mü?'],
      ['nebahat', 'Henüz karar verilmedi. Ayakkabı karar versin.'],
      [N, 'Gönül Hala gülmekten rimelini yanağına sürüyor. Nehir saç tokasını düşürüyor. Babaannen ayakkabıyı giyiyor. Topuksuz, beyaz, rahat. “Yetmiş dokuz yaşında topuklu mu giyeceğim?” diyor. “Kocazeytin’e yürüyeceğim. Takılırsam evlenemem.”']],
      next: 'j1e2' },

    j1e2: { set: 'ev', on: ['anne', 'nebahat'], lines: [
      [N, 'Gönül Hala ile Nehir dışarı çıkınca odada annen kalıyor. Elinde bir paket. Kâğıda sarılmış, iple bağlı. Babaannenin önüne koyuyor.'],
      ['anne', 'Anne, bu benden. Düğün hediyesi. Kırk yıldır vermek istiyordum, fırsat olmadı.'],
      [N, 'Babaannen ipi çözüyor. Terzi titizliğiyle, kesmeden. Kâğıdı açıyor. İçinde bir defter. Annenin el yazısı. Kapakta: “Annemin Tarifleri.” Annen burada “anne” diyor, kayınvalidesine.'],
      [N, 'Babaannen defteri açıyor. İlk sayfa: sarma. “Asma yaprağı ince kıyılır. Yağ az. Bir tutam nane. Limon, Nebahat annenin usulü.” İkinci sayfa: börek. Üçüncü: zeytinyağlı fasulye. Hepsinin yanında bir not: “Annemden öğrendim.”'],
      ['nebahat', 'Sevda. Bu benim sarmam. İstanbul sarması dedikleri benim sarmam mı?'],
      ['anne', 'Senin sarman anne. Ben evlendiğimde sarma bilmiyordum. Sen öğrettin. Üç ay, her pazar. Kozluca’da herkes “İstanbul sarması” diyor. Kozluca sarması o. Kırk yıl önce senden çıkma.'],
      [N, 'Babaannen bir süre bir şey diyemiyor. Defteri göğsüne bastırıyor. Sonra kahkahayı basıyor. “Kozluca’nın kadınları kendi sarmalarını beğenmedi!” diyor. “Benim sarmamı İstanbul diye yedi!”'],
      [N, 'Annen de gülüyor. Sessizce değil bu sefer. Sesli. İkisi bir odada, bir gelinlik ve bir tarif defteriyle gülüyor. Sen kapının eşiğinden bakıyorsun.'],
      ['nebahat', 'Sevda. Kırk yıl. Bir kere demedim. Sen iyi bir gelinsin. Necati’yi iyi taşıdın. Kolay değil o adam.'],
      ['anne', 'Biliyorum anne. Kolay değil. Sizin oğlunuz.']],
      next: 'j1f' },

    j1f: { set: 'ev', on: ['husnu', 'baris', 'haluk'], lines: [
      [N, 'Damadın tarafı. Nehir’in muhtarlığının arka odası, damat odası olarak ayrılmış. Hüsnü bir aynanın önünde. Lacivert kaptan ceketi, düğmeleri parlatılmış. Barış kravatını bağlıyor. Üçüncü deneme.'],
      ['husnu', 'Ben kravat takmam. Kırk yıl kaptanlık yaptım, bir kere taktım. Kendi düğünümde.'],
      ['baris', 'Bu da düğün dede.'],
      ['husnu', 'Doğru. O zaman takalım.'],
      [N, 'Haluk Bey köşede, babasının ayakkabılarını boyuyor. Kendi eliyle. Bir mali müşavir, bir fırça, bir kutu siyah boya. Bunu en son lisede, bayram sabahı, babası için yapmış.'],
      ['haluk', 'Baba. Yüzük nerede?'],
      [N, 'Hüsnü ceplerini yokluyor. Ceket, pantolon, iç cep. Yok. Yüzünün rengi gidiyor. “Kaptan evinde” diyor. “Vapur maketinin içinde. Cunda’da. Güvenli olsun diye koymuştum.”'],
      ['baris', 'Cunda iki saat dede!'],
      [N, 'Panik. Haluk Bey telefona sarılıyor, Barış saatine bakıyor, Hüsnü bıyığını çekiştiriyor. Sonra Efe kapıdan başını uzatıyor. “Babaanne söyledi” diyor. “Yüzük meselesi yok. Kendi yüzüğünü takacakmış. 1965’in yüzüğünü. Kaptan biliyormuş zaten.”'],
      [N, 'Hüsnü duruyor. Gözleri doluyor. “O yüzük” diyor. “Saklamış mı?” Efe başını sallıyor. Hüsnü kendini sandalyeye bırakıyor. Kravat yamuk. Barış düzeltmiyor. Haluk Bey ayakkabıyı bırakıp babasının omzuna elini koyuyor. Kırk yıl sonra ilk defa.']],
      next: 'j1g' },

    j1g: { set: 'sokak', on: ['baba', 'efe', 'anne'], lines: [
      [N, 'Meydanda bir sorun daha. Gelin arabası. Köyde gelin arabası yok. Turan Amca’nın cipi vardı. Ama Turan Amca’nın cipine kimse binmek istemiyor.'],
      [N, 'Baban bir şey söylemeden Bozkurt’a yürüyor. Gri minibüs, 2009 model. Bagajında bir halı. Ön panelde yanıp sönen bir ışık. Baban kurdeleleri çıkarıyor, bir poşetten. Dün gece Edremit’ten almış, kimseye söylemeden.'],
      [N, 'Baban Bozkurt’u süslüyor. Kurdeleler, bir buket yapay çiçek, ön camda bir yazı, beyaz tebeşirle, gümrük memuru el yazısıyla: “Gelin Geliyor. Yol Verin.”'],
      ['efe', 'Dayı, Bozkurt gelin arabası mı? Yayında biri “Bozkurt evleniyor” yazdı.'],
      ['baba', 'Bozkurt bu ailenin arabası. Annemi Bereket Tesisleri’nde kaybetti. Kocazeytin’e o götürsün.'],
      [N, 'Baban anahtarı sana uzatıyor. Ehliyeti hâlâ askıda. “Sen sür” diyor. “İki yüz metre. Ama sen sür.”'],
      [N, 'Annen ağlıyor. Yine sessizce. Baban annenin omzuna kolunu atıyor. Kahverengi ceketin içinde, naftalin kokusuyla. Annen burnunu çekiyor. “Necati” diyor. “Bu ceket sana yakışıyor. Babana da yakışırdı herhalde.”'],
      [N, 'Köyün çocukları Bozkurt’un etrafına toplanıyor. Hüsnü’nün drahmilerini havaya atıyorlar. Biri kurdeleye asılıyor. Biri kornaya basıyor. Bozkurt’un kornası tek bir ses çıkarır, bir öksürük gibi. Çocuklar bayılıyor.']],
      next: 'g10kanit' },

    // Mini oyun (kanıt): gelin arabasının camına ne asılsın?
    g10kanit: { set: 'sokak', on: ['baba'], lines: [
      ['baba', 'Bozkurt hazır. Ama camı boş. Bir şey as. Senin arabandı üç gündür.'],
      [N, 'Ceplerin, çantan, cüzdanın. Bu bayramın bütün kâğıtları üstünde.']],
      ipucu: 'Bu hikâye bir camda başladı. Bir de babaannen dün gece sana on dokuz yaşındaki hâlini verdi.',
      oyun: { tur: 'kanit', kim: 'baba', soru: 'Gelin arabasının camına ne asıyorsun?', esyalar: [
        { id: 'not', ad: 'Camdaki ilk not', t: 'Bereket Tesisleri’nde camda bulduğun not: “Evleniyorum. Aramayın.” Cüzdanında katlı.', sonuc: 'dogru', tepki: 'Baban notu camın içine yapıştırıyor. Aynı cam, aynı not. “Bu sefer herkes aradı” diyor.' },
        { id: 'foto', ad: 'Babaannenin 1965 fotoğrafı', t: 'Dün gece verdi. On dokuz yaşında bir kız, iskelede.', sonuc: 'dogru', tepki: 'Baban fotoğrafı camın köşesine sıkıştırıyor. On dokuz yaşında bir kız, yetmiş dokuzunun düğününe gidiyor.' },
        { id: 'makbuz', ad: 'Ehliyet cezası makbuzu', t: 'Babanın. Bu yolculuk onun yüzünden senin direksiyonunda başladı.', sonuc: 'komik', tepki: 'Baban makbuzu buruşturup cebine koyuyor. “Bugün değil” diyor. “Bugün hiç değil.”' },
        { id: 'drahmi', ad: 'Kaptanın drahmisi', t: 'Köyün bütün çocuklarında bir tane var. Sende de.', sonuc: 'komik', tepki: 'Baban drahmiyi aynaya asıyor. “Kaptan harçlığı. Nazar boncuğu sayılır.”' },
        { id: 'kurdele', ad: 'Bir kurdele daha', t: 'Kırmızı. Paşa’nınkinden artmış.', sonuc: 'yanlis', tepki: 'Bozkurt zaten kurdeleden görünmüyor. Baban bakıp başını sallıyor: “Yeter.”' }] },
      choices: [
        { t: 'Gelin arabasının camı süslendi.', to: 'g10kanit_iyi', sonuc: 'dogru', set: 'g10_cam_tamam', adim: 'r10_nikah.cam' },
        { t: 'Cam tebeşire kaldı.', to: 'g10kanit_kotu', set: 'g10_cam_bos' }] },

    g10kanit_iyi: { set: 'sokak', on: ['baba', 'efe'], lines: [
      ['efe', 'Dayı, bunu yayına koyabilir miyim? Sadece camı. Kimsenin yüzü yok.'],
      ['baba', 'Koy. Bu cam bu ailenin camı.']],
      next: 'j1g2' },

    g10kanit_kotu: { set: 'sokak', on: ['baba', 'efe'], lines: [
      ['baba', 'Olsun. Tebeşir de güzel. Ben yazarım.'],
      [N, 'Baban cama tebeşirle yazıyor: “Gelin geliyor.” Bir harfi ters. Efe düzeltmiyor, çekiyor.']],
      next: 'j1g2' },

    j1g2: { set: 'sokak', on: ['anne'], lines: [
      [N, 'Meydanın kenarından bir kadın geliyor. Yenge Hacer. Elinde bir tepsi baklava, üstü tülbentle örtülü. Yalnız. Turan Amca yanında değil.'],
      [N, 'Yenge Hacer tepsiyi annenin masasına bırakıyor. Annen ona bakıyor. Yenge Hacer de annene. İki gelin. Biri kırk yıl İstanbul’da, biri kırk yıl Kozluca’da. Aynı kayınvalide.'],
      [N, 'Yenge Hacer bir şey söylemiyor. Tepsinin tülbentini açıyor. Baklava. Kırk dilim. Sabaha kadar açmış, belli. Elleri hamurlu, unlu, uykusuz.'],
      ['anne', 'Hacer. Turan nerede?'],
      [N, 'Yenge Hacer omuz silkiyor. Bilmiyor. Ya da biliyor ama burada, bu sabah, kimseye söylemeyecek. Sana dönüyor. Sofrada fısıldadığı akşam gibi alçak bir sesle: “Annenizin imzasını sordunuz. Aferin.”'],
      [N, 'Sonra çantasından bir mendil çıkarıyor. Beyaz, kenarı iğne oyalı. Annene uzatıyor. “Nebahat anneye ver” diyor. “Benim çeyiz mendilim. Kendi diktiği. Bana düğünümde vermişti. Şimdi ben veriyorum.”'],
      [N, 'Annen mendili alıyor. Yenge Hacer arka sıralara doğru yürüyor, en sona, bir sandalyeye oturuyor. Yalnız. Baklava tepsisi masada. İlk dilimi doksan iki yaşındaki teyze alıyor. “Hacer’in baklavası” diyor. “Bu köyün en iyisi. Turan hak etmiyor.”'],
      [N, 'Kimse cevap vermiyor. Ama herkes bir dilim alıyor. Baklava on dakikada bitiyor. Yenge Hacer arka sırada, ilk defa üç gündür, gülümsüyor.']],
      next: 'j1h' },

    j1h: { set: 'sokak', on: ['efe', 'memur', 'gonul'], lines: [
      [N, 'Saat on kırk. Kalabalık büyüyor. Köyün girişinden arabalar geliyor. Tanıdık yüzler. Cunda’dan Yaşar Reis, söndürülmüş sigarasıyla. Zeytin Dalı Motel’in sahibi, yeleğiyle, bir tepsi kurabiyeyle. Bursa çıkışındaki benzinliğin pompacı çocuğu, babasıyla.'],
      ['efe', 'Bunları ben çağırmadım. Yemin ederim. Yayından görmüşler.'],
      [N, 'Bir minibüs daha. Saniye Teyze. Annenin kardeşi. Elinde lokum, iki kilo. Biri yolda yenmiş. Annenin boynuna atlıyor. “Sarmayla köyü fethetmişsin!” diye bağırıyor. Annen kıpkırmızı. Saniye’ye kim söyledi? Gönül Hala ıslık çalarak uzaklaşıyor.'],
      [N, 'Ve son araba. Beyaz bir resmi araç. Kapısında “Edremit Belediyesi.” Nikâh memuru Fikret Bey iniyor. Takım elbiseli, defterli, kan ter içinde.'],
      ['memur', 'Özür dilerim. Yolda bir düğün konvoyu vardı. Halay çekiyorlardı. Beni indirdiler. Halay çektim.'],
      [N, 'Baban kahkahayı basıyor. Aynı konvoy. Üç gün önceki. Hâlâ halay çekiyorlar. Fikret Bey mendiliyle alnını siliyor. Pembe, oyalı bir mendil. Baban kendi cebinden aynı mendili çıkarıyor. İkisi bakışıyor.'],
      ['gonul', 'Bu köyde herkes birbirine bağlı. Bir mendil bile.'],
      [N, 'Fikret Bey dosyasını açıyor. Hüsnü’nün nüfus kaydı. Dün gece çözülen sorun. Belgeler tamam. Annenin dolmasından bir tane alıyor, ağzına atıyor. Annen gülümsüyor, haklı çıkmış.'],
      [N, 'Kocazeytin’in altında yüz sandalye. Rıfat Dede en önde, takım elbisesiyle, yakasında yeni bir karanfil. Bu sefer kendisi için. Yaşar Reis onun yanına oturuyor. İkisi tanışmıyor. Beş dakikada tanışıyorlar. Tavla tahtası çıkıyor.'],
      [N, 'Nehir’in mesajı aklında: “ayakta kalan teyzeleri ben tutarım.” Gerçekten tutuyor, kollarından, ikişer ikişer.', 'g10_nehir_yakin'],
      [N, 'Nehir kalabalığın arasında, telefonu elinde. Sana bir şey yazmış, cevapsız kalmış.', 'g10_nehir_uzak']],
      next: 'j1i' },

    j1i: { set: 'sokak', on: ['nebahat', 'baba'], lines: [
      [N, 'Saat on kırk sekiz. Bozkurt babaannenin evinin önünde. Kurdeleli, çiçekli, camında tebeşir yazısı. Babaannen kapıdan çıkıyor. Gelinlikle. Topuksuz beyaz ayakkabılar, topuzunda karanfil, parmağında 1965’in yüzüğü.'],
      [N, 'Camın köşesinde senin astığın şey duruyor. Babaannen binerken ona bakıp bir an duruyor.', 'g10_cam_tamam'],
      [N, 'Camda yalnızca tebeşir yazısı: “Gelin geliyor.” Harflerden biri ters.', 'g10_cam_bos'],
      [N, 'Tebeşir tanıdık: köy girişindeki rögara “NİKÂH, KOCAZEYTİN” okunu çizen el. Ok bugün gerçekten Kocazeytin’i gösteriyor.', 'g5_iz_kaldi'],
      [N, 'Sokak susuyor. Köyün çocukları bile. Bir an. Sonra bir kadın zılgıt çekiyor. Sonra hepsi. Babaannen yürüyor. Baban kolunu uzatıyor, kahverengi ceketin içinden. Babaannen koluna giriyor.'],
      ['nebahat', 'Necati. Babanın ceketi. Omuzları düşük. Seni yine ben mi dikeyim?'],
      ['baba', 'Bugün dikme anne. Bugün sadece yürü.'],
      [N, 'Babaannen Bozkurt’a biniyor. Ön koltuğa. Üç gündür ilk defa ön koltukta. Kemerini takıyor. Baban arkaya, halının yanına. Sen direksiyona.'],
      [N, 'Motoru çalıştırıyorsun. Bozkurt öksürüyor. Bir kere. İki kere. Sonra çalışıyor. Ve ön paneldeki ışık, üç gündür, kırk yıldır, hep yanıp sönen ışık, sönüyor. Kendiliğinden.'],
      ['baba', 'Işık söndü. On beş yıldır yanıyordu o ışık.'],
      ['nebahat', 'Bozkurt da rahatladı. Herkes rahatladı.'],
      [N, 'İki yüz metre. Saatte on kilometre. Çocuklar arkadan koşuyor. Kornaya basıyorsun, Bozkurt öksürüyor. Babaannen camdan el sallıyor, bir kraliçe gibi. Pencereler açılıyor, teyzeler pirinç atıyor.'],
      [N, 'Kocazeytin görünüyor. Altında yüz sandalye, iki yüz kişi. En önde lacivert ceketli bir adam ayağa kalkıyor. Kasketini çıkarıyor. Bozkurt duruyor. Babaannen bir an inmiyor. Kemerini çözmeden oturuyor.'],
      ['nebahat', 'Bir dakika. Elli dokuz yıl bekledim. Bir dakika daha bekleyeyim. Bakayım ona.'],
      [N, 'Bozkurt rölantide titriyor. Bütün köy bu bir dakikanın içinde. Sen direksiyondasın. Napıyosun?']],
      sure: 10,
      ipucu: 'Bir gelinin bir dakikası. Onu doldurmak da bir şeydir, ona dokunmamak da.',
      choices: [
        { t: 'Kornaya bas. İki kere, kısa kısa. Köy duysun.', to: 'g10sira', set: 'bozkurt_korna', adim: 'r10_yan.bozkurt' },
        { t: 'Babaannenin elini tut. Bir dakika, birlikte.', to: 'g10sira', set: 'bozkurt_el', adim: 'r10_yan.bozkurt' },
        { t: 'Bir şey yapma. Motoru rölantide bırak, bekle.', to: 'g10sira', set: 'bozkurt_bekle', adim: 'r10_yan.bozkurt', varsayilan: true }] },

    // Mini oyun (sıra): Fikret Bey'in rüzgârda dağılan tören kâğıdı.
    g10sira: { set: 'bahce', on: ['memur'], lines: [
      [N, 'O bir dakikada Kocazeytin’in altında rüzgâr çıkıyor. Fikret Bey’in tören kâğıdı masadan uçup sandalyelerin arasına dağılıyor.'],
      ['memur', 'Sırasını unuttum demeyeyim, otuz yıllık memurum. Ama bir yardım edin.']],
      ipucu: 'Kimliksiz nikâh olmaz. Şahitler yerini almadan soru sorulmaz. “Evet”ten önce imza atılmaz. Aile cüzdanı en son verilir, hep geline.',
      oyun: { tur: 'sira', soru: 'Tören kâğıdını sıraya koy.', hata: 2,
        kartlar: ['Kimlikler kontrol edilir', 'Şahitler yerini alır', 'Gelin ve damada sorulur', 'Gelin, damat ve şahitler imzalar', 'Aile cüzdanı geline verilir'],
        sonucMetni: { dogru: 'Beş satır. Fikret Bey kâğıdı kavanozun altına sıkıştırıyor. Rüzgâr bu sefer kaldıramıyor.', yanlis: 'Cüzdanı başa koydun. Fikret Bey gülüyor: “Önce evlensinler, sonra cüzdan.”' } },
      choices: [
        { t: 'Tören kâğıdı sıralandı.', to: 'g10sira_iyi', sonuc: 'dogru', set: 'g10_toren_tam', adim: 'r10_nikah.toren' },
        { t: 'Kâğıt karışık kaldı.', to: 'g10sira_kotu', set: 'g10_toren_karisik' }] },

    g10sira_iyi: { set: 'bahce', on: ['memur'], lines: [
      ['memur', 'Teşekkür ederim. Konvoyda halay çekerken bile böyle düzgün değildim.'],
      [N, 'Bir dakika doluyor. Bozkurt’un kapısı açılıyor.']],
      next: 'j2' },

    g10sira_kotu: { set: 'bahce', on: ['memur'], lines: [
      ['memur', 'Neyse. Ezberimde. Otuz yıl, bin iki yüz nikâh.'],
      [N, 'Bir dakika doluyor. Bozkurt’un kapısı açılıyor.']],
      next: 'j2' },

    j2: { set: 'bahce', on: ['nebahat', 'husnu', 'memur'], lines: [
      [N, 'Saat on bire on var. Kocazeytin’in altı. Yüz sandalye, iki yüz kişi. Ayakta kalanlar ağacın dallarına tırmanmış çocuklar, kahvehanenin önünde dikilen amcalar, pencerelerden bakan kadınlar.'],
      [N, 'Ağacın gövdesinin önünde bir masa. Üstünde beyaz bir örtü, Nehir’in annesinin çeyizinden. Masanın üstünde nikâh defteri, iki kalem, bir de bir kavanoz papatya.'],
      [N, 'Fikret Bey geliyor. Altmışlarında, gri takım elbiseli, gözlüklü. Elinde siyah bir dosya. Masaya oturuyor, dosyayı açıyor. Raporlara bakıyor. Uzun uzun. Kalabalık nefesini tutuyor.'],
      [N, 'Fikret Bey babaannenin raporunu okuyor, gülümsüyor. “Hekimine vapur çizmiş.” Hüsnü’nün raporuna bakıyor, gülümsemesi genişliyor. Dilekçelere bakıyor. Biri geri çekilmiş, Haluk Bey’in imzasıyla. Öteki de.', 'rapor_temiz'],
      [N, 'Fikret Bey babaannenin raporunu okuyor. “Uzman görüşü önerilir.” Kaşlarını kaldırıyor. Sonra Hüsnü’nün raporuna bakıyor. Sonra kalabalığa. Sonra babaanneye. Uzun uzun. “Hanımefendi” diyor. “Bugün günlerden ne?” Babaannen “Cuma” diyor. “Hüsnü namaza gidecek. Nikâhı çabuk kıyın.” Fikret Bey gülüyor. Dosyayı kapatıyor.', 'rapor_supheli'],
      [N, 'Ve gelin geliyor.'],
      [N, 'Bozkurt’un kornası hâlâ yokuşta yankılanıyor. Rıfat Dede bastonunu kaldırıyor. Onaylıyor.', 'bozkurt_korna'],
      [N, 'Babaannenin elinin sıcaklığı hâlâ avucunda. Bir dakika sürdü, elli dokuz yıl gibi.', 'bozkurt_el'],
      [N, 'Bozkurt rölantide bir dakika bekledi. Babaannen bir dakika bekledi. Sonra kapıyı kendisi açtı.', 'bozkurt_bekle'],
      [N, 'Babaannen Bozkurt’tan iniyor. Kolunda baban. Beyaz değil, krem rengi bir gelinlik. Kendi dikmiş. Yakasında küçük, işlemeli papatyalar. Elli dokuz yıl önceki yakanın aynısı. Başında kırmızı duvak, kına gecesinden kalma. Elinde bir demet papatya.'],
      [N, 'Köy ayağa kalkıyor. Kimse alkışlamıyor ilk anda. Sadece bakıyorlar. Yetmiş dokuz yaşında bir gelin. Toprak yolda, bir oğlun kolunda, altı yüz yaşında bir ağaca doğru yürüyor.'],
      [N, 'Hüsnü masanın yanında duruyor. Babaannen yaklaştıkça kasketini çıkarıyor, göğsüne bastırıyor. Gözleri yaşlı. Seksen bir yaşında bir kaptan, ağlamaktan utanmıyor.'],
      [N, 'Baban annesinin elini Hüsnü’nün eline koyuyor. Bir şey söylemiyor. Sadece başını sallıyor. Hüsnü de başını sallıyor. İki adam, bir anlaşma.'],
      [N, 'Ön sırada şahitler. Barış bir tarafta. Öbür tarafta baban oturuyor, şahit sandalyesinde.', 'sahit_baba'],
      [N, 'Ön sırada şahitler. Barış bir tarafta. Öbür tarafta Gönül Hala, rimeli yine akmış, ama bu sefer mutluluktan.', 'sahit_gonul'],
      [N, 'Ön sırada şahitler. Barış bir tarafta. Öbür tarafta sen. Facebook’u açan, kimliği taşıyan, bilmeceleri çözen. Babaannen sana bakıp göz kırpıyor.', 'sahit_sen'],
      [N, 'Ve ön sıranın en ucunda, üstünde “Turan” yazan sandalye. Rüzgâr kâğıdı kıpırdatıyor.']],
      route: [['yuz_vekalet', 'j3t'], ['yuz_kayit', 'j3t'], ['', 'j3']] },

    j3t: { set: 'bahce', on: ['nebahat', 'husnu', 'turan', 'memur'], lines: [
      [N, 'Fikret Bey defteri açarken kalabalığın arkasından bir hareket. İnsanlar kenara çekiliyor. Biri geliyor. Ağır adımlarla, başı önde.'],
      [N, 'Turan Amca. Takım elbisesi yok. Bir gömlek, bir pantolon. Bıyığı düzeltilmemiş. Gözleri kırmızı. Elinde bir şey yok. Ne zeytinyağı, ne gülümseme.'],
      [N, 'Köy susuyor. Herkes biliyor artık. Köyde haber çabuk yayılır. Turan Amca ön sıranın ucundaki sandalyeye bakıyor. Adının yazdığı kâğıda. Sonra annesine.'],
      [N, 'Babaannen Turan Amca’ya bakıyor. Uzun uzun. Sonra başıyla sandalyeyi gösteriyor. “Otur” diyor. Sadece bu. Turan Amca oturuyor. Başını ellerinin arasına alıyor.'],
      [N, 'Fikret Bey boğazını temizliyor. Defteri açıyor. Gözlüğünü burnunun ucuna indiriyor.'],
      [N, 'Tören kâğıdı masada, satırları sıralı. Fikret Bey ona bakıp gülümsüyor: “Bu köyde her şey usulünde.”', 'g10_toren_tam'],
      [N, 'Tören kâğıdı rüzgârda bir kere daha kıpırdıyor. Fikret Bey ezberden devam ediyor.', 'g10_toren_karisik'],
      [N, 'Babaannen Fikret Bey’e bakmadan önce bir an sana bakıyor. Bu bayram kimse senin yerine karar vermedi. Şimdi de vermeyecek.', 'r10_nikah'],
      [N, 'Bir an. Kalabalık nefesini tutmuş. Babaannen Hüsnü’nün elini tutuyor. Sonra sana bakıyor. Bir şey bekliyor. Bu son sahnede senin nerede duracağını.']],
      ipucu: 'Elli dokuz yıllık bir hikâye bitiyor. Senin hikâyen ise şimdi başlıyor. Kimin yanında duracağına, nereye gideceğine sen karar ver.',
      choices: [
        { t: 'Şahitlerin arkasında dur. “Evet”i duy, sonra babaannene sarıl.', to: 'e_zeytin', set: 'son_zeytin' },
        { t: 'Barış’ın yanına geç. Avucundaki kınayı tut.', to: 'e_kaptan', set: 'son_kaptan', if: 'baris>=4' },
        { t: 'Nehir’in yanına geç. Mührü birlikte tutun.', to: 'e_muhur', set: 'son_muhur', if: 'nehir>=4' },
        { t: 'Babaannenin fısıltısını dinle: “Bir saat sonra Midilli vapuru kalkıyor.”', to: 'e_midilli', set: 'son_midilli', if: 'nebahat>=4' },
        { t: 'Efe’nin telefonunu al, kamerayı babaanneye çevir. Bütün Türkiye görsün.', to: 'e_canli', set: 'son_canli', if: 'efe>=4' }] },

    j3: { set: 'bahce', on: ['nebahat', 'husnu', 'memur'], lines: [
      [N, 'Fikret Bey defteri açıyor. Turan Amca gelmiyor. Sandalye boş. Kâğıt rüzgârda kıpırdıyor. Babaannen bir kere o tarafa bakıyor. Sonra bakmıyor.'],
      [N, 'Tören kâğıdı masada, satırları sıralı. Fikret Bey ona bakıp gülümsüyor: “Bu köyde her şey usulünde.”', 'g10_toren_tam'],
      [N, 'Tören kâğıdı rüzgârda bir kere daha kıpırdıyor. Fikret Bey ezberden devam ediyor.', 'g10_toren_karisik'],
      [N, 'Zeytinliğin kâğıtları hâlâ karışık. Vekâletname hâlâ geçerli görünüyor. Bir hastane kaydı, bir kâtibin hafızası, bir banka zarfı var. Ama bir itiraf yok. Bir dava gerekecek. Belki yıllar.'],
      [N, 'Babaannen Fikret Bey’e bakmadan önce bir an sana bakıyor. Bu bayram kimse senin yerine karar vermedi. Şimdi de vermeyecek.', 'r10_nikah'],
      [N, 'Ama bunlar bugünün işi değil. Bugün bir nikâh var. Babaannen Hüsnü’nün elini tutuyor. Sonra sana bakıyor. Bir şey bekliyor. Bu son sahnede senin nerede duracağını.'],
      [N, 'Telefonun cebinde titriyor. Turan Amca’dan bir mesaj: “Noterdeyim. On birde. Kâğıtlar hazır. Gelmezsen anlaşma bozulur.”', 'rusvet_kabul']],
      ipucu: 'Elli dokuz yıllık bir hikâye bitiyor. Senin hikâyen ise şimdi başlıyor. Kimin yanında duracağına, nereye gideceğine sen karar ver.',
      choices: [
        { t: 'Şahitlerin arkasında dur. “Evet”i duy, sonra babaannene sarıl.', to: 'e_bos_sandalye', set: 'son_bos' },
        { t: 'Barış’ın yanına geç. Avucundaki kınayı tut.', to: 'e_kaptan', set: 'son_kaptan', if: 'baris>=4' },
        { t: 'Nehir’in yanına geç. Mührü birlikte tutun.', to: 'e_muhur', set: 'son_muhur', if: 'nehir>=4' },
        { t: 'Babaannenin fısıltısını dinle: “Bir saat sonra Midilli vapuru kalkıyor.”', to: 'e_midilli', set: 'son_midilli', if: 'nebahat>=4' },
        { t: 'Efe’nin telefonunu al, kamerayı babaanneye çevir. Bütün Türkiye görsün.', to: 'e_canli', set: 'son_canli', if: 'efe>=4' },
        { t: 'Sessizce kalabalıktan çık. Pikaba bin. Edremit’e, nöbetçi notere.', to: 'e_bayram_bitti', set: 'son_bitti', if: 'rusvet_kabul' }] },

    ...sonlar
  }
};
