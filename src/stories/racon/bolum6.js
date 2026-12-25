import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 6: "İşaretli Kart"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Yapı: vestiyer, gece yarısını geçe (Saniye kürkün içinde; telefonu sorarsın) -> salon, sabah (Kadir Baba davete gitmeni
//   istemez; "Cemil'in oğlu babasının masasını kuruyor") -> iskele, akşam (Leyla gelir; motorla vapura) -> Beyaz Körfez'in
//   salonu (Ferit kırk bir yıl önceki oyunu babasının tarafından anlatır; yirmi yıl önce kartı Şahin'e gösterdiğini söyler)
//   -> yemek (Ferit'in sorusu) -> Ferit Leyla'yı güverteye çağırır; sen kamaraya mı, güverteye mi, kaptana mı? ->
//   alt kat, ambar kapağı: Rüstem -> güverte: Ferit Leyla'nın küpesini tanır ("Mualla'nın küpesi") -> pruva: Ferit'in teklifi
//   (maça kızını masada göster) -> iskele, gece.
// Bölüm sonu (son: true): vapur yanaşınca yanmış ambarın iskelesinde iki reis yan yana, yalnız bekliyor. Yirmi yıldır ilk kez.
//   "Yirmi yıl önceki geceyi ikimiz anlatacağız. Ama önce sen bize anlat: o vapurda ne gördün?"
//
// Mekânlar: gazino, iskele, vapur, vapur_guverte. YENİ MEKÂN YOK. YENİ KARAKTER YOK (ferit 4. bölümden).
//   Yeni kanon: Leyla'nın küpeleri Mualla Hanım'ındır; Mualla kehribar gecesi onları Hüsnü Reis'e bırakmış, Hüsnü gelinine
//   (Leyla'nın annesine) vermiş. Cevdet küpeyi bu yüzden kapmıştı. Ferit, babasının sakladığı bir fotoğraftan tanır.
// Önceki bölümlerden okunan bayraklar: seker_alindi, kurk_soruldu, sahine_kafa / sahine_soz / sahine_teslim, dans /
//   sarki_soyledi / kapiyi_izledi, ferit_kiskanc / ferite_soru / ferit_polise, ferit_kayik / ferit_ret / ferit_leyla,
//   halite_sigorta, senet_alindi, nejat_casus, bilet_cepte, pusula_kadir, kadire_ferit, leyla_ferit, kupe_takti,
//   tespih_boynunda, rustem_seker, rustem_teslim, tahsin_dost.
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   telefon_soruldu / kurk_astin / saniye_birak    gece Saniye'ye ne yaptın
//   kadirin_gozu / kadire_ragmen / gizli_davet     Kadir Baba'nın yasağı
//   leyla_ovgu / leyla_uyari / leyla_saka          iskelede Leyla
//   ferit_dinledi / sigortayi_soyledi / muallaya_kadeh   sofrada
//   kadir_secti / ayakkabi_dedi / ferite_soru2     "Kadir Bey sizi neden seçti?"
//   kamara / guverte_pesinden / kaptanla           Ferit Leyla'yı güverteye çağırınca (kamara: sigorta_policesi)
//   rustem_kacirdi / rustem_birakti / rustem_bilgi alt katta Rüstem
//   ferite_dur / leylayi_aldi / sessiz_izle        güvertede küpe
//   karti_sakladi / karti_verdi / ferit_blof       Ferit'in teklifi (ferit_blof aynı zamanda blofcu)
// Ölçerler: kadir, sahin, leyla.

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk (yanmış iskelede iki reis yan yana); görev r6_vapur, yan r6_yan.
//   g2c -> g6sira (sıra, koşullardan plan; bölümün uzun konuşması): Nejat’ın balıkçı Nesrin’den aldığı peçete, Tahsin düzeltiyor (sofra,
//     kaptanın çayı, tatlıda güverte, dokuzda tayfaların kâğıdı, düdük) -> g6sira_iyi / g6sira_kotu -> g3; g6_plan_tam / g6_plan_karisik
//     g3’te Leyla ve g4c’de.
//   g4b bölündü (ilk kısım g4b’de) -> g6ara (ara, vapur salonu): Ferit kalkınca salonda onarılmış Floransa saati, can simidinde boyanın
//     altından eski ad, sırada üç kâğıt kayık -> g6ara_iyi / g6ara_kotu -> g4c (kararlar); g6_salon_tam / g6_salon_eksik g8’de Leyla.
//   g5 bölündü (ilk kısım g5’te) -> g6kanit (kanıt): bağlı Rüstem “seni Ferit mi yolladı?” (nane şekeri kâğıtları her yolda doğru;
//     pusula ve bilet doğru; şeker kâğıdı yanlış; mendil komik) -> g6kanit_iyi / g6kanit_kotu -> g5k (kararlar); g6_rustem_guven /
//     g6_rustem_suphe g5k’de Rüstem.
//   g6 süreli karar (8 sn, varsayılan sessiz_izle). g7’de Ferit’in dört satırı bir düdük vuruşuyla bölündü.

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Saniye Hanım gece kürkün içinde telefondaydı: “Yeter. O çocuğu bırak.”'],
    ['Şekerin kâğıdını aldın. Mavi bir dümen: Körfez Vapurları.', 'seker_alindi'],
    ['Nejat’ı Ferit’in yazıhanesine yolladın. Gözün kulağın olacak.', 'nejat_casus'],
    ['Leyla’yla boş sahnede dans ettin. İki kere ayağına bastın.', 'dans'],
    ['Kapının altından bir davetiye kaydı: “Yarın akşam sekizde, Beyaz Körfez’de. F.”']],
  gorevler: [
    { id: 'r6_vapur', ad: 'Beyaz Körfez’de yemek', alt: 'Bir davetiye, bir vapur, boş bir sandalye. Ferit’in sofrasından eli boş dönme.',
      adimlar: [{ id: 'saniye', ad: 'Gece Saniye Hanım’a bir şey yap' }, { id: 'kadir', ad: 'Kadir Baba’ya davetiyeyi söyle' }, { id: 'plan', ad: 'Nejat’ın peçetesini sırala' },
        { id: 'salon', ad: 'Salonda Ferit’in izlerini ara' }, { id: 'rustem', ad: 'Rüstem’e kim olduğunu göster' }, { id: 'kart', ad: 'Maça kızına karar ver' }], gerek: 4,
      odul: { set: 'r6_vapur', not: 'Kaptan halatı atarken sana bakıp başını bir kere eğdi. Kaptanlar kime selam verdiklerini unutmaz.' } },
    { id: 'r6_yan', ad: 'Küpeler', yan: true, alt: 'Leyla’nın kulağında kırk bir yıllık bir şey var. Bu gece kim kime ne anlatacak?',
      adimlar: [{ id: 'leyla', ad: 'Motorda Leyla’ya cevap ver' }, { id: 'sofra', ad: 'Sofrada Ferit’e cevap ver' }, { id: 'secti', ad: 'Seni neden seçtiğini söyle' },
        { id: 'kupe', ad: 'Güvertede küpeye karar ver' }], gerek: 3,
      odul: { not: 'Leyla dönüşte küpelerden birini çıkarıp avucunda tuttu. İskeleye varınca yeniden taktı. Bir şey demedi.' } }],
  nodes: {
    g6soguk: { set: 'iskele', mood: 'gece', soguk: true, lines: [
      [N, 'Gece. Yanmış bir ambarın iskelesine beyaz bir vapur yanaşıyor. Kimse emir vermedi.'],
      [N, 'İskelenin ucunda iki yaşlı adam. Yan yana. Aralarında tek adım.'],
      [N, 'Biri cevizini çeviriyor, öbürü yüzüğünü. Sonra ikisi aynı anda sana dönüyor.'],
      [N, 'Bundan önce bir vestiyer var. Bir kürk ve az önce kapanmış bir telefon.']],
      next: 'g1' },

    // ---------- Vestiyer, gece ----------
    g1: { set: 'gazino', bolum: 'Bölüm 6 · İşaretli Kart', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Gece yarısını geçiyor. Saniye Hanım vestiyerde, Mualla Hanım’ın kürkünün içinde, bozuk sanılan telefonu az önce kapattı.'],
      [N, 'Senin elinde de kapının altından kayan davetiye: bu akşam sekizde, Ferit’in beyaz vapurunda yemek.'],
      [N, 'Aranızda tezgâh var. Kırk bir yıldır insanları birbirinden ayıran o dar tahta.'],
      ['saniye', 'Uyumadın mı evladım? Ben de uyuyamadım. Yaşlılar uyumaz, gençler uyuyamaz. Arada bir yerde insan uyur herhâlde. Ben o yeri kaçırdım.'],
      [N, 'Sesi sabahki gibi. Ama gözleri ıslak, gözlüğü yok; sana bakarken biraz yanına bakıyor.'],
      [N, 'Cebindeki şeker kâğıdının ucu parmağına batıyor. Mavi dümen. Bu kadının hiç kullanmadığı, hiç atmadığı şeker.', 'seker_alindi'],
      [N, 'Sabah sana ağabeyinden, kürkü omzuna alıp yere atan adamdan söz etmişti. Şimdi o kürk onun omzunda.', 'kurk_soruldu'],
      [N, 'Tezgâhta kareli defter açık. Sayfada yalnızca bugünün tarihi ve altında tek bir çizgi.'],
      [N, 'Kürkün astarı bir yerinden kabarık, Saniye Hanım’ın sol eli de hep orada. İçinde bir şey saklıyor, belli.'],
      [N, 'Gözü bir an on bir numaralı askıya gidip geri geliyor.'],
      [N, 'Telefondaki sabırlı ses hâlâ kulağında: “O çocuğu bırak.” Hangi çocuk yani?'],
      ['saniye', 'Bir şey soracaksan sor. Ama bazı soruların cevabı bir askıdan ağırdır. Ben kırk bir yıl askı taşıdım. Cevap taşımadım.']],
      ipucu: 'Yaşlı bir kadının gece yarısı sakladığı şey ya bir soruyla, ya bir yardımla, ya da yalnız bırakılarak açılır. Hangisini seçtiğin, bu kürkün sana ne zaman konuşacağını belirler.',
      choices: [
        { t: '“Kiminle konuşuyordunuz Saniye Hanım? Hangi çocuğu bıraksın?”', to: 'g1r', set: 'telefon_soruldu', adim: 'r6_vapur.saniye', guven: { sahin: +1 } },
        { t: 'Tezgâhın arkasına geç, kürkü omuzlarından al, on bir numaraya as', to: 'g1r', set: 'kurk_astin', adim: 'r6_vapur.saniye', guven: { leyla: +1 } },
        { t: 'Davetiyeyi cebine koy, “İyi geceler” de, merdivene yürü', to: 'g1r', set: 'saniye_birak', adim: 'r6_vapur.saniye', guven: { kadir: +1 } }] },

    g1r: { set: 'gazino', mood: 'gece', on: ['saniye'], lines: [
      [N, 'Saniye Hanım kırık bir gülümsemeyle: “Ölülerle evladım. Bu yaşta herkes ölülerle konuşur. Bazı ölüler telefonu açar.”', 'telefon_soruldu'],
      ['saniye', 'Hangi çocuk diye sordun. Hepsi çocuk. Rüstem çocuk. Sen çocuksun. O da çocuk; kırk yaşında bir çocuk. Babasının oyuncağını hâlâ geri istiyor.', 'telefon_soruldu'],
      [N, 'Tezgâhın arkasına geçip kürkü omzundan alıyorsun. Kürkten çok daha ağır. Astarında kalın, katlı kâğıtların hışırtısı.', 'kurk_astin'],
      [N, 'Kürkü on bir numaraya asıyorsun. Saniye Hanım yakasını düzeltiyor. “Teşekkür ederim. Kırk bir yıldır onu bu askıya benden başka kimse asmadı.”', 'kurk_astin'],
      ['saniye', 'Astarda ne olduğunu sorma. Sorarsan söylemem. Sormazsan belki bir gün söylerim.', 'kurk_astin'],
      [N, 'Merdivene yürüyorsun. Üçüncü basamakta dönüp bakıyorsun: Saniye Hanım kürkün içinde, karanlıkta, hâlâ telefona bakıyor.', 'saniye_birak'],
      [N, 'Sabah dokuzda Saniye Hanım her zamanki gibi gelecek. Ama sen ona artık her zamanki gibi bakamayacaksın.', 'saniye_birak'],
      [N, 'Odana çıkıyorsun. Davetiye başucunda. Uyuyorsun. Ya da uyuduğunu sanıyorsun.']],
      next: 'g2' },

    // ---------- Salon, sabah: Kadir Baba ----------
    g2: { set: 'gazino', on: ['kadir'], lines: [
      [N, 'Sabah Kadir Baba erkenden gelmiş, ortadaki masada. Önünde iki fincan kahve; biri senin.'],
      [N, 'Pusula Rüstem’in yaşadığını söylemişti. Kadir Baba’nın yüzünde uykusuzluk değil, beklemeye karar vermiş bir adamın sabrı var.', 'pusula_kadir'],
      [N, 'Kahvesi soğumuş, gözü masadaki davetiyede. Onu sen koymadın. Nejat koymuş ya da Saniye.'],
      ['kadir', 'Okudum. Beyaz Körfez. Kehribar gecesi. Babasının tarafından. Babasının tarafı mı varmış o gecenin? Bir tarafı vardı. Bizim tarafımız. Bir de kaybedenin.'],
      ['kadir', 'Cemil’in oğlu babasının masasını kuruyor {evlat}. Kırk bir yıl sonra. O masada sana kâğıt dağıtacak. Dağıtılan kâğıdı alırsan, oyunun içindesin.'],
      [N, 'Dün gece Cemil adını sen sormuştun. Yirmi yıldır ağzına almadığı ad; iki günde iki kere.', 'kadire_ferit'],
      [N, 'Kadir Baba fincanı parmaklarında çeviriyor. Dipteki telve harita gibi.'],
      ['kadir', 'Babası o masadan kalkarken bana baktı. Kırk bir yıl önce. Bir kâğıda değil, bana. Dedi ki: Bir gün oğlum bu masayı kuracak, sen de karşısında oturacaksın. Gülmüştüm. Otuz yaşındaydım, her şeye gülerdim.'],
      ['kadir', 'Gitme. Bunu bir kere söylüyorum. Ben hayatımda sana bir şeyi bir kere söyledim. İskelede: okuma biliyor musun dedim. Şimdi ikincisi: gitme.'],
      [N, 'Elini masada senin elinin yanına koyuyor, dokunmuyor. Aranızda bir parmak boşluk.'],
      [N, 'Mutfakta Nejat bir tabak kırıyor. İkiniz de dönmüyorsunuz. Bu evde tabaklar da sinirli.'],
      [N, 'Davetiye ortada, Kadir Baba bekliyor. Ne diyorsun?']],
      ipucu: 'Bir babanın yasağı ya ikna edilir ya çiğnenir ya da çiğnenirken saklanır. Hangisini seçtiğin, bu gecenin sonunda Kadir Baba’nın sana nasıl bakacağını belirler.',
      choices: [
        { t: '“Gideceğim Baba. Ama senin gözün olarak. Döndüğümde gördüğüm her şeyi anlatacağım.”', to: 'g2r', set: 'kadirin_gozu', adim: 'r6_vapur.kadir', guven: { kadir: +1 } },
        { t: '“Gideceğim. Bu benim masam Baba. Bu sefer suçlanan benim.”', to: 'g2r', set: 'kadire_ragmen', adim: 'r6_vapur.kadir', guven: { kadir: -1, leyla: +1 } },
        { t: 'Davetiyeyi yırt, Kadir Baba’nın önüne bırak; parçalarından birini cebine geri al', to: 'g2r', set: 'gizli_davet', adim: 'r6_vapur.kadir', guven: { sahin: +1 } }] },

    g2r: { set: 'gazino', on: ['kadir'], lines: [
      [N, 'Kadir Baba elini çekiyor. “Gözüm. Benim gözüm o masaya oturacak. İyi. Gözlerimi kapatmayacağım o zaman.”', 'kadirin_gozu'],
      ['kadir', 'Hilmi seni iskelede bekleyecek. Saat on ikide dönmezsen, Hilmi vapura biner. Hilmi yüzme bilmez. Bunu da bil.', 'kadirin_gozu'],
      [N, 'Kadir Baba soğuk kahveyi tek yudumda içiyor, fincanı sessizce bırakıyor. Bu sessizlik bağırıştan uzun.', 'kadire_ragmen'],
      ['kadir', 'Senin masan. Peki. On iki yıl benim masamda durdun. Bir gece de kendi masana otur. Ama düşersen, seni ben kaldırmam. Kalkmayı ben öğrettim.', 'kadire_ragmen'],
      [N, 'Davetiyeyi yırtıyorsun. Saatin yazdığı parçayı avucunda tutup cebine koyduğunu Kadir Baba görmüyor. Ya da görmezden geliyor.', 'gizli_davet'],
      ['kadir', 'Akıllı çocuk. Ben de senin yaşında böyle yırtardım. Bir parçasını saklayarak.', 'gizli_davet'],
      [N, 'Kadir Baba kapıda cüzdanını açıyor. İçinde kırk bir yıl bir kâğıdın durduğu boşluk. Maça kızı artık sende.'],
      ['kadir', 'O kâğıdı kimseye verme. Kimseye. O kâğıt bir kadının hayatına mal oldu. Ya da bir kadının hayatını kurtardı. Hangisi, onu bir gün öğrenirsin.'],
      [N, 'Gün ağır geçiyor, Leyla’dan ses yok. Öğleden sonra bir çocuk pusula getiriyor, Leyla’nın yazısıyla iki kelime: “Akşam. İskele.”']],
      next: 'g2b' },

    // ---------- Salon, öğleden sonra: hazırlık ----------
    g2b: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Salon bekleme odasına dönmüş. Nejat silinmiş masaları yeniden siliyor. Tahsin envanter defterinin başında; iki gündür saymadığı şey kalmadı.'],
      [N, 'Dün Tahsin’le çay içmiştin. Seni görünce kalemini bırakıyor. Kırk yılda belki ilk kez saymayı bir insan için bırakıyor.', 'tahsin_dost'],
      [N, 'Nejat dün akşam terleye terleye Ferit’in yazıhanesine gitmişti. Şimdi bez elinde yanına sokulup fısıldıyor.', 'nejat_casus'],
      ['nejat', 'Gittim. Terledim. Dedin ya, terle diye. Terledim. Bir kâtibi var, kel bir adam. Ferit Bey’in masasında bir takvim gördüm. Barış sabahının üstüne kırmızı kalemle bir çarpı atılmış. Bir de bir saat: beş otuz beş.', 'nejat_casus'],
      [N, 'Anlatırken terliyor ama gözleri parlıyor. Kırk yıldır ilk kez bir işin içinde.', 'nejat_casus'],
      [N, 'Tahsin defterini kapatıp gözlüğünün üstünden sana bakıyor.'],
      ['tahsin', 'Vapura gidiyormuşsun. Bütün salon biliyor; Nejat kapıda söyledi, Cevdet de duydu. Bir şey söyleyeyim. Ferit’in kamarasında bir dosya var. Ben imzaladığım her kâğıdın nerede durduğunu bilirim. Benim imzamın durmadığı tek kâğıt da orada.'],
      ['tahsin', 'Sigorta. Ben o kâğıda imza atmadım. Ferit atmamı istedi, atmadım. Kâtipler bir yerde durur. Benim durduğum yer orasıydı. Geç kalmış bir durak, biliyorum.'],
      [N, 'Hilmi elinde bir mendille giriyor, masaya bırakıyor. Mendil açılıyor: Rüstem’in iskelede çektiği siyah tabanca.'],
      ['nejat', 'Baba yolladı. Dedi ki, vapura gidiyorsa yanında olsun. Kullanmasın. Yanında olsun.'],
      [N, 'Cevdet telde ileri geri yürüyor. Seni görünce durup gagasını uzatıyor. Bir şey istiyor.'],
      [N, 'Tezgâhta bir kâse leblebi, masada bir tabanca, kapıda Hilmi. Bu akşam vapura ne götürüyorsun?']],
      ipucu: 'Bir sofraya ne taşıdığın, o sofrada kim olduğunu söyler. Bir silah bir kapıyı kapatır, bir avuç leblebi başka bir kapıyı açar. Boş eller ise herkesi biraz huzursuz eder.',
      choices: [
        { t: 'Tabancayı mendile geri sar, Hilmi’ye uzat: “Masaya silahla oturulmaz. Babam öğretti.”', to: 'g2c', set: 'silahsiz', guven: { sahin: +1 } },
        { t: 'Kâseden bir avuç leblebi al, Cevdet’e ver, gerisini cebine doldur', to: 'g2c', set: 'cevdet_dost', guven: { leyla: +1 }, toast: 'Cevdet seni gözüne kestirdi.' },
        { t: 'Tabancayı al, ceketinin altında belinin arkasına sok', to: 'g2c', set: 'silahli', guven: { kadir: +1 } }] },

    g2c: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Hilmi tabancayı alıp başını sallıyor. “Baba da öyle der. Ama yine de yolladı. Baba hep iki şeyi birden yapar.”', 'silahsiz'],
      [N, 'Tahsin defterine tek bir satır yazıp sayfayı çeviriyor.', 'silahsiz'],
      [N, 'Leblebiyi uzatıyorsun. Cevdet tek tek alıp kırıyor. Sonra bir saniye alnını telin arasından avucuna dayıyor.', 'cevdet_dost'],
      ['nejat', 'Kırk yıldır kimseye yapmadı bunu. Bir tek halama. Halam sahneye çıkmadan önce alnını ona dayardı. Uğur diye.', 'cevdet_dost'],
      [N, 'Cepler leblebi dolu. Kırk bir yıllık bir hesaba leblebiyle gidiyorsun. Tahsin ilk kez sesli gülüyor.', 'cevdet_dost'],
      [N, 'Tabancayı belinin arkasına sokuyorsun. Soğuk, ağır. Nejat gözünü kaçırıyor, Tahsin gözlüğünü siliyor.', 'silahli'],
      ['tahsin', 'Rüstem de iskelede böyle taşıyordu. Bir şeyi taşımak, onu kullanmanın yarısıdır derdi babam. Öbür yarısı da kolaydır.', 'silahli'],
      [N, 'Saat yediye yaklaşıyor. Beyaz Körfez’in bütün ışıkları yanmış. Düğün gemisi gibi. Seni çağırıyor.']],
      next: 'g6sira' },

    // Mini oyun (sıra, koşullardan plan): Nejat’ın balıkçıdan öğrendiği vapur yemeği, Tahsin düzeltiyor. Bölümün uzun konuşması.
    g6sira: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Yediye çeyrek var. Nejat elinde bir peçeteyle koşa koşa geliyor. Peçetenin üstü kurşun kalem dolu.'],
      ['nejat', 'Çarkçı Yusuf’un karısı Nesrin. Pazarda balık alırken anlattı. Beyaz Körfez’de akşam yemeği nasıl gider, hepsini.'],
      ['tahsin', 'Balıkçıdan istihbarat. Kırk yıllık kâtiplikte bunu da gördüm.'],
      ['nejat', 'Kaptan yemek bitince çayını alır, köşesine geçer. Tatlıdan önce kimse sofradan kalkmaz, Ferit Bey kızar.'],
      [N, 'Tahsin peçeteyi Nejat’ın elinden alıp gözlüğünün altına tutuyor. Biraz uzak, biraz şüpheli; kâtip kâğıdı hep böyle tutar.'],
      ['tahsin', 'Ferit tatlıdan sonra misafirini güverteye çıkarır. Tayfalar dokuzda kâğıda oturur. Bunları da yazmışsın. Doğru mu?'],
      ['nejat', 'Nesrin yalan söylemez. Balığın tazesini söylemez ama.'],
      [N, 'Cevdet telde bir tur atıp duruyor. İkisinin de sözünü kesmek ister gibi.'],
      ['tahsin', 'Bir şey ekleyeyim. Düdük çalınca o vapurda herkes salona döner. Ferit düdükten sonra kimseyi ayakta görmek istemez.'],
      [N, 'Peçete önünde. Bir sofra, bir kaptan, bir merdiven, bir düdük. Sıraya koy.']],
      ipucu: 'Tatlıdan önce kimse kalkmaz. Kaptan yemek bitince çayına, Ferit tatlıdan sonra güverteye. Salonda yalnız kalınca aşağı, düdükle yukarı.',
      oyun: { tur: 'sira', soru: 'Vapurdaki akşamı peçeteye sırayla yaz.', hata: 3,
        kartlar: ['Sofraya otur, tatlıya kadar kalkma', 'Kaptan çayını alıp köşesine geçsin', 'Ferit tatlıdan sonra Leyla’yı güverteye çıkarsın', 'Tayfalar kâğıttayken koridora in', 'Düdük çalınca salona dön'],
        sonucMetni: { dogru: 'Tahsin peçeteyi katlayıp sana uzatıyor. “Kâtip olsan iyi kâtip olurdun” diyor. “Neyse ki değilsin.”', yanlis: 'Peçetede kaptan tatlıdan sonra köprüye, sen tatlıdan önce koridora gidiyorsun. Nejat “olur” diyor. Tahsin “olmaz” diyor.' } },
      choices: [
        { t: 'Akşamın planını kurdun.', to: 'g6sira_iyi', sonuc: 'dogru', set: 'g6_plan_tam', adim: 'r6_vapur.plan' },
        { t: 'Peçete karman çorman kaldı.', to: 'g6sira_kotu', set: 'g6_plan_karisik' }] },

    g6sira_iyi: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Peçete iç cebinde, poliçenin gireceği yerde. Nejat sevinçten tezgâhı bir kere daha siliyor.'],
      ['nejat', 'Nesrin’e balık borcum var artık. Bir kilo istavrit. Hesaba yaz Tahsin Bey.'],
      ['tahsin', 'Yazdım. Faizi de var.']],
      next: 'g3' },

    g6sira_kotu: { set: 'gazino', on: ['nejat', 'tahsin'], lines: [
      [N, 'Peçeteyi katlıyorsun, okları içine katlıyorsun. Tahsin gözlüğünü çıkarıp siliyor.'],
      ['tahsin', 'Vapurda gözünü kaptana ver. Kaptanlar her şeyi saatle yapar. Saat senden iyi bilir.'],
      ['nejat', 'Ben de saat bilmem. Ama ben vapura gitmiyorum.']],
      next: 'g3' },

    // ---------- İskele: Leyla ----------
    g3: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Yokuştan inerken her perde bir parmak aralanıyor. Bütün semt biliyor: Kadir Baba’nın sağ kolu karşı tarafın kızıyla bir yabancının vapuruna gidiyor. Yarın herkes başka anlatacak, hepsi yanlış.'],
      [N, 'Sekize on var. Semtin asıl iskelesindesin. Yanmış ambar yüz adım ötede, kül kokusu hâlâ havada.'],
      [N, 'Beyaz Körfez denizin ortasında, ışıl ışıl. Pencerelerinden ud ve keman. Bir motor iskeleye geliyor.'],
      [N, 'Hilmi iskelenin başında eski arabada, farlar açık. Kadir Baba’nın gözünün gözü.', 'kadirin_gozu'],
      [N, 'Topuk sesi. Leyla geliyor: lacivert elbise, siyah palto, saçları toplu. İki küpesi lambada aynı anda parlıyor.'],
      [N, 'Dün gece boş sahnede elini tutmuştun. Leyla bugün bir an ayağına bakıyor, gülümsemesini saklamıyor.', 'dans'],
      [N, 'Dün gece şarkıyı yanlış sözlerle söylemiştin. Leyla yaklaşırken o yanlış sözlerden birini mırıldanıyor, yalnızca sana.', 'sarki_soyledi'],
      [N, 'Dün gece şarkının ortasında kapıya dönmüştün. Leyla bugün sana bakmadan önce arkana, karanlığa bakıyor. Senden öğrenmiş.', 'kapiyi_izledi'],
      [N, 'Leyla’nın on adım arkasında Şahin Reis’in bir adamı. Babası “kalsın ama kapıda bir adamla” demişti. Adam burada da kapıda.', 'sahine_kafa'],
      [N, 'Leyla dün babasıyla gitmişti, bugün yalnız gelmiş. Babası biliyor mu? Sormuyorsun.', 'sahine_teslim'],
      ['leyla', 'Babam izin verdi. Şaşırdın mı? Ben de şaşırdım. Dedi ki, git, o adamın ne istediğini gör. Sonra bana anlat. Babam ilk kez beni gözü olarak yolluyor.', 'sahine_soz'],
      ['leyla', 'Nejat peçeteyi bana da okudu. Tatlıda Ferit beni güverteye çağırırsa giderim, sen salonda kalırsın. Plan bu, değil mi?', 'g6_plan_tam'],
      ['leyla', 'Nejat yokuşta bir peçete sallıyordu, ne yazdığını kendi de okuyamıyordu. Senin bir planın var mı?', 'g6_plan_karisik'],
      ['leyla', 'Ferit’le yemek. Floransa’da da böyle başlamıştı. Bir davetiye, bir vapur, bir motor. Bu sefer yanımda biri var. Fark bu.'],
      [N, 'Rüzgâr saçından bir tutam çözüyor. Motor yanaşıyor. Motorcu genç bir çocuk, şapkasında mavi bir dümen.'],
      [N, 'Leyla motora binerken elini sana uzatıyor. Tutunmak için. Ya da başka bir şey için. Ne diyorsun?']],
      ipucu: 'Bir yemeğe kiminle girdiğin kadar, nasıl girdiğin de önemli. Leyla’ya şimdi söylediğin şey, o sofrada ona nasıl bakacağını ve onun sana nasıl bakacağını belirler.',
      choices: [
        { t: 'Elini tut: “Güzelsin. Ferit de görecek. Ben önce gördüm.”', to: 'g3r', set: 'leyla_ovgu', adim: 'r6_yan.leyla', guven: { leyla: +1 } },
        { t: 'Elini tut ama bırakma: “O adamın gözünün içine bakma. Ne söylerse söylesin.”', to: 'g3r', set: 'leyla_uyari', adim: 'r6_yan.leyla', guven: { sahin: +1 } },
        { t: '“Yüzme biliyor musun? Hilmi bilmiyor. Biri bilsin.”', to: 'g3r', set: 'leyla_saka', adim: 'r6_yan.leyla', guven: { leyla: +1, kadir: -1 } }] },

    g3r: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Leyla başını eğiyor; gülmemek için mi, kızarmamak için mi? “Ben önce gördüm. Bunu sonra soracağım sana.”', 'leyla_ovgu'],
      [N, 'Leyla ciddileşiyor. “Bakmam. Floransa’da çok baktım. Bu adamın çatlağı gözünde değil, ellerinde.”', 'leyla_uyari'],
      [N, 'Leyla kahkahayı tutamıyor, motorcu da gülüyor. “Biliyorum. Ama seni kurtarmam. Sen boğulurken ben ayakkabılarımı tutacağım.”', 'leyla_saka'],
      [N, 'Çay ocağındaki ihtiyar size, sonra vapura bakıp başını sallıyor.'],
      [N, 'Motora biniyorsunuz. Dalgalar küçük, siyah, parlak. Leyla’nın omzu omzuna değiyor, öyle kalıyor.'],
      [N, 'Motorcu ıslık çalıyor. Dümenin tahtasına çakıyla bir Y kazınmış. Gişecinin dediği çarkçı Yusuf’un oğlu mu bu?'],
      [N, 'Leyla konuşmuyor. Ama elini aradaki tahtaya, senin elinin yanına koyuyor. Bu sefer boşluğu o kapatıyor.'],
      [N, 'İskelenin lambaları küçülüyor. Önünüzde beyaz vapur büyüyor. Düğün pastası gibi ışıklı, tabut gibi sessiz.']],
      next: 'g4' },

    // ---------- Beyaz Körfez: salon ----------
    g4: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Vapurun salonu: maun duvarlar, pirinç lambalar, kadife koltuklar. Ortada üç kişilik bir sofra.'],
      [N, 'Masada beyaz örtü, iki sürahi, bir hokka mürekkep, boş lacivert mendil. Barış masasının tıpkısı. Bi dakka, bu adam her şeyi biliyor mu?'],
      [N, 'Ferit kapıda karşılıyor, bu gece lacivert takımla. Leyla’nın elini sıkıyor, seninkini de. Eli yine temiz, yine sıcak.'],
      [N, 'İskelede elini sıkmamıştın, bu gece sıkıyorsun. Ferit’in gülümsemesi bir milim genişliyor.', 'ferit_kiskanc'],
      [N, 'İskelede elini sıkıp bırakmamıştın. Ferit bu gece elini erken çekiyor.', 'ferite_soru'],
      [N, 'Ferit’in adını Komiser’e sen yazdırmıştın. Sandalyeyi gösterirken gülümsüyor: “Komiserimiz nasıl?”', 'ferit_polise'],
      ['ferit', 'Barış masası. Beğendiniz mi? Bir gece de bende kurulsun istedim. Bir fark var: bu masada tespih yok. Bu masada kimse yalan söylemez diye bir şahidim yok. O yüzden belki herkes doğruyu söyler.'],
      [N, 'Masanın başında boş bir sandalye daha, önünde tabak ve kadeh. Leyla soruyor. “Babam için” diyor Ferit. “Her akşam.”'],
      [N, 'Rakı geliyor. Ferit Leyla’ya su koyduruyor. Leyla tek kelime etmeden kadehini uzatıp rakı koyduruyor. Ferit gülüyor: “Babası gibi değil.”'],
      ['ferit', 'Babamın adı Cemil. Kara Cemil derlerdi. Bu iskelenin, bu ambarın, bu gazinonun bütün gecelerinin sahibiydi. Bir gece bir kâğıt oyununda hepsini kaybetti.'],
      ['ferit', 'Bir şeyi kaybetmek ayıp değil. Ama hileyle kaybetmek... Babam bunu hiç anlatmadı. Ben öğrendim. Yirmi yıl önce. Babamın sandığında bir maça kızı vardı; köşesi çentikli. Altında bir not: “Bu kâğıt bende değildi. Onda olacağını biliyordu.”'],
      [N, 'Ferit kadehini ışığa tutuyor. Leyla sana bakıyor. Sen Kadir Baba’nın cüzdanındaki boşluğu düşünüyorsun.'],
      ['ferit', 'Babamın anlattığı tek şey şu: o gece üst katta, yeşil çuhanın başında, üç adam ve bir deste. Babam kendi destesini getirmişti. Kendi masası, kendi destesi, kendi gazinosu. Kaybedemezdi.'],
      ['ferit', 'Hüsnü Reis tespihini ortaya koydu. Genç bir hamal, adı Kadir, elini koydu. Babam güldü. Bir hamalın eli ne eder dedi. Sonra son el. Maça kızı kimdeyse o kazanacak. Babam kâğıtları kendi dağıttı. Maça kızı babamda değildi. Kadir’deydi.'],
      [N, 'Anlatırken parmakları masanın kenarında olmayan bir desteyi karıyor. Babasından öğrendiği tek şey belki bu.'],
      ['ferit', 'Yirmi yıl önce o kâğıdı Şahin Bey’e gösterdim. Babası hileyle kazanmış, ortağı Kadir. Şahin Bey o gece içti. Hayatında bir kere. Masa devrildi. Ben de gittim. Yirmi yıl bekledim.'],
      [N, 'Leyla’nın kadehi elinde donuyor. Babasının içtiği tek gece, hiç anlatmadığı gece. Şimdi bir yabancının ağzından.'],
      [N, 'Dün Leyla’ya Ferit’i sormuştun. Şimdi Leyla bir kısmını burada öğreniyor ve sana bakmıyor.', 'leyla_ferit'],
      [N, 'Boş sandalyenin kadehinde su var, rakı değil. Leyla o kadehe bakıyor.'],
      [N, 'Ferit kadehini bırakıp sana dönüyor. Bekliyor. Ne yapıyorsun?']],
      ipucu: 'Bir ev sahibine karşı üç şey yapılabilir: onu konuşturmak, onu sıkıştırmak ya da onun kurduğu sofraya kendi kadehini kaldırmak. Hangisi, bu gecenin kimin hikâyesi olacağını belirler.',
      choices: [
        { t: 'Bir şey deme; çatalını al, yemeğe başla, dinle', to: 'g4r', set: 'ferit_dinledi', adim: 'r6_yan.sofra', guven: { kadir: +1 } },
        { t: '“Taşa sigorta yapmanız da babanızdan mı kaldı Ferit Bey?”', to: 'g4r', set: 'sigortayi_soyledi', adim: 'r6_yan.sofra', guven: { sahin: +1 } },
        { t: 'Kadehini kaldır: “Mualla Hanım’a. O masada kaybetmeyen tek kişiye.”', to: 'g4r', set: 'muallaya_kadeh', adim: 'r6_yan.sofra', guven: { leyla: +1 } }] },

    g4r: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Çatalını alıyorsun. Izgara, limonlu bir balık. Ferit seni izliyor. Sen yedikçe o konuşacak.', 'ferit_dinledi'],
      ['ferit', 'Dinlemeyi bilen adam az. Kadir Bey seni bunun için seçmiş olmalı. Babam da dinlemeyi bilmezdi. Hep konuşurdu. O gece de konuştu.', 'ferit_dinledi'],
      [N, 'Ferit’in gülümsemesi yerinde ama elindeki peçeteyi hızlı hızlı katlamaya başlıyor. Bir kayık, bir kayık daha.', 'sigortayi_soyledi'],
      ['ferit', 'Sigorta bir tedbirdir. Babam tedbirsizdi; her şeyini bir masada kaybetti. Ben tedbirliyim. Bir ambar yanabilir. Bir gazino yanabilir. Bir insan bile.', 'sigortayi_soyledi'],
      [N, 'Leyla kadehini sessizce bırakıyor. Ferit’in son kelimesi masada asılı kalıyor.', 'sigortayi_soyledi'],
      [N, 'Kadehini kaldırıyorsun, Leyla da hemen kaldırıyor. Ferit bir an tereddüt edip o da kaldırıyor. Üç kadeh, bir kadın.', 'muallaya_kadeh'],
      ['ferit', 'Mualla Hanım’a. Evet. Babam onu çok severdi. Kimse inanmaz ama severdi. Kaybettiği her şeyden çok onu kaybetti.', 'muallaya_kadeh'],
      [N, 'Ferit kadehini dibine kadar içiyor. Bir anlığına yüzünde gülümseme kalmıyor. Sonra geri geliyor.', 'muallaya_kadeh'],
      [N, 'Garson Leyla’ya balığın en iyi yerini koyuyor. Leyla yarısını tek kelime etmeden senin tabağına aktarıyor. Ferit görüyor.'],
      [N, 'Ferit bir süre vapurlardan, akıntılardan, eski iskelelerden söz ediyor. Sesi ninni gibi; insanı uyutup cebini boşaltan cinsten.'],
      [N, 'Sonra birden durup sana dönüyor. Gözleri bu sefer gülmüyor.'],
      ['ferit', 'Size bir şey sorayım. Kadir Bey sizi neden seçti? İskelede yüz çocuk ayakkabı boyardı. Neden siz?']],
      ipucu: 'Bu soruya verdiğin cevap, Ferit’e senin nereden kırılacağını gösterir. Ya ona kapıyı gösterirsin ya bir hikâye anlatırsın ya da soruyu ona geri verirsin.',
      choices: [
        { t: '“Okuma biliyordum. Ondan başka hiçbir şeyim yoktu. Kadir Baba bunu gördü.”', to: 'g4b', set: 'kadir_secti', adim: 'r6_yan.secti', guven: { kadir: +1 } },
        { t: '“Ayakkabılarını hep ters bağlardı. Ben düzelttim. Bir tek ben fark ettim.”', to: 'g4b', set: 'ayakkabi_dedi', adim: 'r6_yan.secti', guven: { leyla: +1 } },
        { t: '“Sizi kim seçti Ferit Bey? Babanız mı, babanızın kaybettiği masa mı?”', to: 'g4b', set: 'ferite_soru2', adim: 'r6_yan.secti', guven: { sahin: +1 } }] },

    g4b: { set: 'vapur', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit başını sallıyor. “Okuma. Babam okuma bilmezdi; sözleşmeleri ona başkası okurdu. Belki bu yüzden kaybetti. Bir kâğıdın köşesini kimse okumadı.”', 'kadir_secti'],
      [N, 'Leyla bu gece ilk kez içten gülüyor. Ferit şaşırıyor. “Ters bağlardı! Yirmi yıldır bütün semt ondan korkar, ama Kadir Baba ayakkabısını ters bağlarmış.”', 'ayakkabi_dedi'],
      ['ferit', 'Küçük şeyler. Büyük adamları küçük şeyler ele verir. Bir bağcık. Bir tırnak.', 'ayakkabi_dedi'],
      [N, 'Ferit kadehine bakıyor. “Babamın kaybettiği masa. Evet. Ben dört yaşındaydım. Babam o gece eve kürksüz bir kadının hayaliyle döndü ve sabaha kadar ağladı.”', 'ferite_soru2'],
      ['ferit', 'Bir çocuk babasının ağladığı geceyi unutmaz. Sizin babanız ağlamadı mı hiç? Sizin bir babanız var mıydı?', 'ferite_soru2'],
      [N, 'Garsonlar tabakları topluyor. Leyla yarım kadehini itiyor. Ferit yarım bırakılan her şeyi hatırlayan bir adam.'],
      [N, 'Pencereden yokuşun başında Yakamoz’un yarım yanan tabelası. Buradan oyuncak gibi. Ferit’in gözü de oraya gidiyor, bir şeyi ölçer gibi.'],
      [N, 'Kadayıf geliyor. Ferit kalkıp Leyla’nın arkasına geçiyor, kulağına bir şey fısıldıyor. Duyamıyorsun.'],
      ['ferit', 'Leyla, güverteyi görmek ister misin? Bu vapurun pruvası Boğaz’ın en güzel yeri. Floransa’da sana anlatmıştım, hatırlıyor musun?'],
      [N, 'Leyla sana bakıp kalkıyor. “Beş dakika.” Ferit paltosunu onun omzuna koyuyor; senin dün yaptığın gibi.'],
      [N, 'Leyla kapıda duruyor, dönmüyor. Pervaza parmaklarıyla iki kere vuruyor: tık, tık. İşaret mi, alışkanlık mı?']],
      next: 'g6ara' },

    // Mini oyun (ara): Ferit ve Leyla güvertede, salonda kısa bir an. Ferit babasının adını az önce sofrada söyledi.
    g6ara: { set: 'vapur', on: [], lines: [
      [N, 'Ferit’in sandalyesi masaya yarım itilmiş. Kadayıfın şerbeti tabakta parlıyor. Bir adamın salonu, adamı anlatır.']],
      ipucu: 'Leyla Floransa’da bu adama bir saat onarmıştı. Bir de Ferit az önce babasının adını söyledi. Adlar boyanın altında kalır.',
      oyun: { tur: 'ara', soru: 'Kaptan çayını içerken salonda Ferit’in izlerine bak.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'saat', ad: 'Duvar saati', t: 'Pirinç bir duvar saati. Arkasında küçük bir etiket: “Firenze. Onarıldı.” Altında bir L. Leyla’nın atölyesinden.' },
          { yer: 'can', ad: 'Can simidi', t: 'Can simidinde BEYAZ KÖRFEZ yazıyor. Boyanın altından eski bir ad sızıyor: CEMİL REİS.' },
          { yer: 'sol_sira', ad: 'Ahşap sıra', t: 'Sıranın üstünde kâğıttan üç kayık, yan yana. Birinin içinde kâğıdıyla bir kesme şeker.' },
          { yer: 'sag_sira', ad: 'Sağdaki sıra', bos: true, t: 'Sıranın altında bir çift lastik terlik. Kaptanın. Kaptan salonda terlikle gezer, Ferit görmezken.' },
          { yer: 'koridor', ad: 'Kırmızı halı', bos: true, t: 'Halıda bir kadayıf kırıntısı. Tatlı daha masada. Biri tatlıdan önce tatlıya girmiş.' }],
        sonucMetni: { tamam: 'Leyla’nın saati, boyanın altındaki ad. Kaptan çayını karıştırıyor, sana bakmıyor.', eksik: 'Salon bir vitrin gibi: her şey parlıyor, hiçbir şey konuşmuyor. Kaptan çayını karıştırıyor.' } },
      choices: [
        { t: 'Salonun anlattığını gördün.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_salon_tam', adim: 'r6_vapur.salon' },
        { t: 'Salon sana bir şey anlatmadı.', to: 'g6ara_kotu', set: 'g6_salon_eksik' }] },

    g6ara_iyi: { set: 'vapur', on: [], lines: [
      [N, 'Saatin tik takı salonun en yüksek sesi. Leyla’nın elinden geçmiş bir saat, Ferit’in babasının adının karşısında zaman tutuyor.'],
      [N, 'Kaptan bardağını tabağına koyuyor. Tık. Senin duyacağın kadar.']],
      next: 'g4c' },

    g6ara_kotu: { set: 'vapur', on: [], lines: [
      [N, 'Kadayıfın şerbeti soğuyor. Kaptan bardağını tabağına koyuyor ve bir kere öksürüyor. Vakit akıyor.']],
      next: 'g4c' },

    g4c: { set: 'vapur', on: [], lines: [
      [N, 'Peçetedeki sıra aklında: kaptan çayında, Ferit güvertede, tayfalar dokuzda kâğıtta. Sırada koridor var.', 'g6_plan_tam'],
      [N, 'Salonda yalnızsın. Kaptan köşede ayakta çay içiyor. Salonun dibinde aralık bir kapı, merdiven aşağı kamaralara iniyor. Ne yapıyorsun?']],
      ipucu: 'Beş dakika. Bir kapıdan girersen başka ikisini kaçırırsın. Hangisini seçtiğin, bu vapurdan elinde ne ile, yüreğinde ne ile ineceğini belirler.',
      choices: [
        { t: 'Merdivenden aşağı in; Ferit’in kamarasını bul', to: 'g5', set: 'kamara', delil: 'sigorta_policesi', guven: { kadir: +1 } },
        { t: 'Güverteye çık; Leyla’nın peşinden', to: 'g5', set: 'guverte_pesinden', guven: { leyla: +1 } },
        { t: 'Kaptanın yanına git: “Barış sabahı kaç gibi demir aldınız Kaptan?”', to: 'g5', set: 'kaptanla', guven: { sahin: +1 } }] },

    // ---------- Alt kat ----------
    g5: { set: 'vapur', mood: 'gergin', on: [], lines: [
      [N, 'Merdiven dar, basamaklar pirinç kaplı. Koridorun sonundaki kapının levhasında ARMATÖR yazıyor.', 'kamara'],
      [N, 'Kapı kilitli değil. İçeride maun masa, yatak, duvarda eski bir harita.', 'kamara'],
      [N, 'Masadaki dosyada mavi dümen ve MAVİ KÖRFEZ. İçinde sözleşmenin sureti, tapu kâğıtları, ve en üstte mavi mühürlü kalın bir belge: sigorta poliçesi.', 'kamara'],
      [N, 'Sigortalı Mavi Körfez Gayrimenkul. Konu: Eski Ambar’daki emtia. Değer: mahzendeki etiketteki rakam. Tarih: yangından altı gün önce. En altta Ferit’in yuvarlak, kendinden emin imzası.', 'kamara'],
      [N, 'Bir sayfayı katlayıp iç cebine koyuyorsun. Kalbin kulaklarında atıyor. Yukarıdan Leyla’nın kahkahası geliyor. Gerçek mi, rol mü?', 'kamara'],
      [N, 'Güverte merdiveninin başında duruyorsun. Leyla ile Ferit pruvada, sırtları dönük. Ama ayağının altından, tahtaların altından bir ses geliyor.', 'guverte_pesinden'],
      [N, 'Kaptan yaşlı, beyaz bıyıklı. Soruna cevap vermiyor. Kaşığı bardağa üç kere vurup gözüyle aşağıyı gösteriyor.', 'kaptanla'],
      [N, 'Sonra bardağına konuşur gibi: “Ben bir şey demedim. Seyir defteri armatörün kasasında. Ama ambarın kapağı aşağıda. Orada bilet kesilmemiş bir yolcumuz var.”', 'kaptanla'],
      [N, 'Bardağını alıp köprü üstüne çıkıyor, dönüp bakmıyor.', 'kaptanla'],
      [N, 'Çıkarken bakıyorsun: yatağın başında bir çerçeve. İçinde fotoğraf yok, yalnızca solmamış bir dikdörtgen. Bir fotoğrafın çıkarıldığı yer.', 'kamara'],
      [N, 'Pruvada rüzgâr yüzüne vuruyor. Ferit’in sesi kesik kesik geliyor: bir fotoğraf, bir sahne, bir kadın.', 'guverte_pesinden'],
      [N, 'Ve aşağıdan, geminin karnından bir ses: tık, tık, demire vurulan bir şey. Sonra ıslık. Yanlış bir şarkı, hep aynı yerinden yanlış.'],
      [N, 'Rüstem. Korkunca ıslık çalar, hep yanlış. Bu gece o yanlış nota sana dünyanın en güzel müziği gibi geliyor.'],
      [N, 'Koridorun lambası titriyor, makine dairesinden yağ ve sıcak demir kokusu. Bir kapının arkasında tayfalar kâğıt oynuyor, kimse koridora bakmıyor.'],
      [N, 'Koridorun sonunda yerde demir bir kapak. Kilit takılmamış, halkaya geçirilmiş. Kapağı kaldırıyorsun.'],
      [N, 'Aşağıda, halatların ve boş fıçıların arasında, elleri bağlı Rüstem. Yüzünün bir yanı mor, dudağı patlak. Seni görünce ıslığı kesiyor.']],
      next: 'g6kanit' },

    // Mini oyun (kanıt): bağlı Rüstem, Ferit’in bir oyunundan korkuyor. Nane şekeri kâğıtları her yolda 5. bölümde toplandı.
    g6kanit: { set: 'vapur', mood: 'gergin', on: ['rustem'], lines: [
      ['rustem', 'Kuzum. Nane şekerlerini topladın mı? Ayıp, yere çöp atmak.'],
      [N, 'Sesi çatlak ama gülüyor, gözleri dolu. Kapağın kenarına tutunup doğruluyor. Sonra gülüşü bir anda kesiliyor.'],
      ['rustem', 'Dur. Seni Ferit mi yolladı? Bu gemide herkes bir yüz takar. Bir şey göster bana. Benim bildiğim bir şey.']],
      ipucu: 'Rüstem bir iz bıraktı ve izinin bulunmasını istedi. Ona izini getir.',
      oyun: { tur: 'kanit', kim: 'rustem', soru: 'Rüstem’e ne gösteriyorsun?', esyalar: [
        { id: 'nane', ad: 'Nane şekeri kâğıtları', t: 'Yokuştan iskeleye topladığın yeşil kâğıtlar. Cebinde kurumuş.', sonuc: 'dogru', tepki: 'Rüstem kâğıtlara bakıp gülüyor, dudağı sızlıyor. “Topladın. Saklambaçta da hep sen bulurdun. Ebe sen olunca ben hiç saklanmazdım.”' },
        { id: 'pusula', if: 'pusula_sakli', ad: 'Rüstem’in pusulası', t: 'Kareli sayfa. Ayakkabının tabanının altında.', sonuc: 'dogru', tepki: 'Ayakkabını çıkarıp pusulayı tabanın altından alıyorsun. Rüstem gülmekten öksürüyor. “Ayakkabıda! Sen hâlâ boyacısın kuzum.”' },
        { id: 'bilet', if: 'bilet_cepte', ad: 'Vapur bileti', t: 'Körfez Vapurları, 03.10, arkasında eğri bir dümen. Mendile sarılı.', sonuc: 'dogru', tepki: 'Rüstem kendi çizdiği dümene bakıyor. “Berbat çizmişim. Ama sen anlamışsın.”' },
        { id: 'seker', delil: 'seker_kagidi', sonuc: 'yanlis', tepki: 'Rüstem mavi dümeni görünce geri çekiliyor. “Bu onun şekeri. Bunu bana neden gösteriyorsun? Sen de mi onunlasın?”' },
        { id: 'mendil', ad: 'Lacivert mendil', t: 'Sofradan aldın. Barış masasındakinin tıpkısı.', sonuc: 'komik', tepki: 'Rüstem mendile bakıyor. “Bunu da mı kopyalamış? Örtüyü, mendili, sürahiyi. Bir dayımı kopyalayamadı.”' }],
        sonucMetni: { dogru: 'Rüstem’in omuzları iniyor. Islık çalmıyor artık.', yanlis: 'Rüstem kapağın kenarına yapışıyor. Gözü senden merdivene gidip geliyor.', komik: 'Rüstem gülüyor ama elleri hâlâ ipte gergin.' } },
      choices: [
        { t: 'Rüstem seni tanıdı.', to: 'g6kanit_iyi', sonuc: 'dogru', set: 'g6_rustem_guven', adim: 'r6_vapur.rustem' },
        { t: 'Rüstem sana tam güvenmedi.', to: 'g6kanit_kotu', set: 'g6_rustem_suphe' }] },

    g6kanit_iyi: { set: 'vapur', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Rüstem başını fıçıya yaslıyor. İlk kez gözlerini kapatıyor, bir saniye.'],
      ['rustem', 'Tamam. Sensin. Kimse bu kadar kötü bir şakaya gülmez, bir sen.']],
      next: 'g5k' },

    g6kanit_kotu: { set: 'vapur', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Rüstem bağlı ellerini göğsüne çekiyor. Sana kuzum diyor ama sesi “yabancı” diyor.'],
      ['rustem', 'Peki. Kim olursan ol. Bir şey söyleyeceğim, sonra git.']],
      next: 'g5k' },

    g5k: { set: 'vapur', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Cebinden bir nane şekeri daha çıkarıp uzatıyorsun. Rüstem bağlı elleriyle alıp dişiyle açıyor.', 'rustem_seker'],
      [N, 'Onu teslime razı olmuştun, Rüstem hatırlıyor. Ama şunu da hatırlıyor: kapağı kaldıran sen oldun.', 'rustem_teslim'],
      ['rustem', 'Sana inanıyorum kuzum. O yüzden kulağını aç.', 'g6_rustem_guven'],
      [N, 'Rüstem konuşuyor ama gözü senden ayrılmıyor. Bir eli ipte, bir eli kaçmaya hazır.', 'g6_rustem_suphe'],
      ['rustem', 'Pencereden indim. Kimse beni almadı. Ben kendim gittim. Ferit’e dedim ki, dayıma her şeyi anlatacağım, bana zarar verirsen. O da dedi ki, gel konuşalım. Konuştuk. Bu da konuşmanın sonu.'],
      ['rustem', 'Kuzum. Bu gemi yarın sabah ambarın iskelesine yanaşacak. Barış sabahı da yanaşmıştı. Beş buçukta. Ben gördüm. Ben o sabah salondaydım, pencereden gördüm. Kimse inanmaz bana.'],
      [N, 'Yukarıdan salona dönen iki kişinin ayak sesleri. Zaman az. Ne yapıyorsun?']],
      ipucu: 'Bir adamı karanlıktan çıkarmak, onu bırakmak ya da önce ona soru sormak. Her biri Rüstem’e başka bir borç yükler; ve sana başka bir sır.',
      choices: [
        { t: 'İplerini çöz, iskele tarafındaki lumbuzdan filikaya indir: “Hilmi seni bekliyor.”', to: 'g5r', set: 'rustem_kacirdi', guven: { kadir: +1 } },
        { t: '“Şimdi çıkarsam ikimiz de yanarız. Sabah dayın gelecek. Dayan.”', to: 'g5r', set: 'rustem_birakti', guven: { sahin: +1 } },
        { t: '“Önce söyle: Tahsin kâğıtları kime emanet etti? Hala kim?”', to: 'g5r', set: 'rustem_bilgi', guven: { leyla: +1 } }] },

    g5r: { set: 'vapur', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'İpleri çözüyorsun, bilekleri kıpkırmızı. Lumbuzu açıyorsun; aşağıda vapura bağlı küçük bir filika sallanıyor. Rüstem bir ayağını pervaza atıyor.', 'rustem_kacirdi'],
      ['rustem', 'Kuzum. Bunu da sana borçlandım. Bu yokuşta sana bu kadar borçlanan olmadı.', 'rustem_kacirdi'],
      [N, 'Filikaya inerken bir şey çatırdıyor. Rüstem’in yüzü buruşuyor, ses çıkarmıyor. Bileğini tutarak küreğe uzanıp karanlıkta iskelenin ışıklarına açılıyor.', 'rustem_kacirdi'],
      [N, 'Rüstem başını sallıyor. “Dayanırım. Bütün çocukluğum bunun provasıydı.” Kapağı kapatıyorsun. Aşağıdan ıslık yeniden başlıyor; bu sefer doğru notadan.', 'rustem_birakti'],
      [N, 'Rüstem fısıldıyor: “Vestiyer. Tahsin kâğıtları Saniye’ye verdi. Kırk yıldır her şeyi saklayan kadın, dedi. Ferit söyledi, gülerek: halam her şeyi saklar.” Halam. Yani Saniye Hanım, Ferit’in halası. Kara Cemil’in kız kardeşi.', 'rustem_bilgi'],
      ['rustem', 'Hala, kuzum. Saniye kadın onun halası. Kara Cemil’in kız kardeşi. Kırk bir yıldır bizim gazinomuzun kapısında. Kırk bir yıldır.', 'rustem_bilgi'],
      [N, 'Kapağı kapatıyorsun, ellerin titriyor. Bu sabah sana çay koyan kadın. İki gece önce seni bir defterle kurtaran kadın.', 'rustem_bilgi'],
      [N, 'Kapağın üstüne bir halat yığını çekiyorsun. Ellerine katran kokusu siniyor; iskelede ayakkabı boyarken her sabah duyduğun koku.'],
      [N, 'Merdivenden çıkıyorsun. Salona girdiğin anda güverte kapısı açılıyor. Önce Ferit, sonra Leyla. Leyla’nın yanakları kızarmış; rüzgârdan ya da değil.']],
      next: 'g6' },

    // ---------- Güverte: küpe ----------
    g6: { set: 'vapur_guverte', mood: 'gece', on: ['ferit', 'leyla'], sure: 8, lines: [
      [N, 'Güverte ıslak ve kaygan, halatlar düzgün sarılı. Bu vapurda yerinde olmayan tek şey bir yolcu.'],
      [N, 'Pruvada Boğaz karanlık, iki yakada ışıklar. Leyla küpeşteye yaslanmış, Ferit yanında. Aralarında bir adım. Ya da yarım.', 'guverte_pesinden'],
      [N, 'Ferit rüzgârın içinde bir şey anlatıyor: bir fotoğraf, bir kadın, bir küpe.', 'guverte_pesinden'],
      [N, 'Ferit seni de kahveye, güverteye çağırıyor. Pruvada Boğaz karanlık. Leyla küpeşteye yaslanmış.', '!guverte_pesinden'],
      ['ferit', 'Bu küpeler. Leyla, bunları annen mi verdi sana?'],
      ['leyla', 'Annem. Ona da dedem vermiş. Gelin olduğu gün.'],
      [N, 'Ferit elini Leyla’nın kulağına uzatıyor ama dokunmuyor. Parmağı küpenin bir parmak uzağında duruyor.'],
      ['ferit', 'Babamın sandığında bir fotoğraf vardı. Mualla Hanım, sahnede, son gece. Kulaklarında bu küpeler. Bu kıvrımlar, bu küçük taş. Ben onları bin kere gördüm. Fotoğraf bizim evin tek fotoğrafıydı.'],
      ['ferit', 'Mualla Hanım o gece küpelerini Hüsnü Reis’e bırakmış. Bir teşekkür. Bir hatıra. Dedenin yanında. Kehribar gecesinin hatırası.'],
      [N, 'Rüzgâr Leyla’nın saçlarını yüzüne savuruyor. Çekmiyor. Ferit yüzünün yalnızca yarısını görebiliyor.'],
      ['leyla', 'Annem hiç söylemedi. Dedem vermiş dedi. Dedem bir şarkıcının küpelerini neden gelinine verir? Bunu hiç sormadım. Kimse bu ailede bir şeyi sormaz. Herkes bir şeyi taşır.'],
      [N, 'Leyla’nın eli küpeye gidiyor. Bir hafta Cevdet’in yuvasında kalan küpe. Cevdet onu parlak diye mi almıştı, tanıdığı için mi?'],
      [N, 'O küpeyi gece Leyla’nın kulağına sen takmıştın. Mualla Hanım’ın küpesini, kırk bir yıl sonra.', 'kupe_takti'],
      [N, 'Ferit’in parmağı hâlâ havada. Leyla donmuş. Ne yapıyorsun?']],
      ipucu: 'Bir adam bir kadının kulağına, onun ailesinin hikâyesini fısıldıyor. Araya girmek, onu oradan almak ya da izlemek: her biri Leyla’ya bu gecenin kimin gecesi olduğunu söyler.',
      choices: [
        { t: 'Ferit’in bileğini kavra, indir: “Küpeye dokunma.”', to: 'g6r', set: 'ferite_dur', adim: 'r6_yan.kupe', guven: { kadir: +1, leyla: +1 } },
        { t: 'Leyla’nın elini tut, onu pruvadan uzaklaştır: “Üşüdün. Gel.”', to: 'g6r', set: 'leylayi_aldi', adim: 'r6_yan.kupe', guven: { leyla: +1 } },
        { t: 'Kıpırdama; Ferit’in yüzünü izle, neye baktığını', to: 'g6r', set: 'sessiz_izle', adim: 'r6_yan.kupe', varsayilan: true, guven: { sahin: +1 } }] },

    g6r: { set: 'vapur_guverte', mood: 'gece', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit’in bileğini kavrıyorsun. İnce, yumuşak, hiç ağır bir şey kaldırmamış bir bilek. İndiriyorsun. Direnmiyor ama gözü gözünde.', 'ferite_dur'],
      ['ferit', 'Babanız size iyi öğretmiş. Bir şeyin sahibi olmadan ona el uzatanın bileği tutulur. Babamın bileğini kimse tutmadı. Ben tutuyorum şimdi. Kırk bir yıldır.', 'ferite_dur'],
      [N, 'Leyla elini uzatmadan uzanıyorsun. Parmakları buz gibi. Onu pruvadan çekiyorsun. Leyla Ferit’e dönüp bakmıyor.', 'leylayi_aldi'],
      [N, 'Ferit güvertede kalıp rüzgârda zor katlanan bir kâğıdı inatla katlıyor. Bir kayık. Denize bırakıyor.', 'leylayi_aldi'],
      [N, 'Ferit’in yüzünü izliyorsun. Küpeye değil, Leyla’nın yüzüne bakıyor. Bir kadının yüzünde başka bir kadını arıyor. Leyla’yı görmüyor bile; Mualla’yı görüyor.', 'sessiz_izle'],
      [N, 'Sonra elini indiriyor, yüzü sandık kapağı gibi kapanıyor. Dönüp seni görünce gülümsüyor, hep orada olduğunu biliyormuş gibi.', 'sessiz_izle'],
      [N, 'Bacadan bir kıvılcım çıkıp sönüyor. Leyla’nın gözü onu izliyor. İki gün önce ambarın çatısından aynı kıvılcımlar uçmuştu. Omuzları kalkıyor.'],
      [N, 'Leyla salona iniyor, kapıda dönüp sana bakıyor: acele et. Pruvada Ferit’le baş başasınız.']],
      next: 'g7' },

    // ---------- Pruva: teklif ----------
    g7: { set: 'vapur_guverte', mood: 'gece', on: ['ferit'], lines: [
      [N, 'Vapur demir alıp burnunu iskelenin ışıklarına çeviriyor. Yemek bitti, dönüş başladı.'],
      [N, 'Ferit küpeşteye yaslanıp cebinden mavi dümenli bir kesme şeker çıkarıyor. Açmıyor, avucunda çeviriyor.'],
      [N, 'Aynı şeker. Saniye Hanım’ın tezgâhındakinin, cebindeki kâğıdın eşi.', 'seker_alindi'],
      ['ferit', 'Size açık konuşayım. Ben kâtip değilim, uzun konuşmam. Sizin cebinizde bir maça kızı var. Kadir Bey verdi. Ya da Rüstem bıraktı; hangisi, fark etmez.'],
      ['ferit', 'Dört gün sonra masa kurulacak. Ezan okunurken siz o kâğıdı masaya koyacaksınız. Diyeceksiniz ki, bu masada barış bir hileyle başladı. Kırk bir yıl önce Kadir’in tırnağıyla.'],
      [N, 'Vapurun düdüğü bir kere ötüyor. Ferit susup bekliyor, düdük bitince kaldığı yerden devam ediyor.'],
      ['ferit', 'Barış bozulur. Ambarın yeri zaten benim; kâğıtta yazıyor. Tespihi kimin aldığı kimsenin umurunda olmaz. Kadir Bey emekli olur. Şahin Bey kızını Avrupa’ya geri gönderir.'],
      ['ferit', 'Siz de bu vapurun kaptan köşkünde bir oda. Bir maaş. Bir isim. Ayakkabı boyacısının oğlu değil, Körfez’in adamı.'],
      [N, 'Sesi hiç yükselmiyor. Vapur tarifesi okur gibi: saat, iskele, varış. Senin hayatın bile bir satır.'],
      ['ferit', 'Kadir Bey size bir ceviz verdi. Biliyorum. Bütün semt biliyor. Bir ceviz. Ben size bir vapur veriyorum. Bir cevizle bir vapuru tartın.'],
      [N, 'Şekeri kâğıdıyla sana uzatıyor. Pazarlığın mührü gibi.'],
      [N, 'Dün kayığını cebine almıştın. Ferit sana sözünü tutacak bir adama bakar gibi bakıyor.', 'ferit_kayik'],
      [N, 'Dün kayığını ezmiştin. Ferit unutmamış. Bu sefer eli temkinli.', 'ferit_ret'],
      [N, 'Kadir Baba bu sabah “kimseye verme” demişti. Ferit tam o kâğıdı istiyor.', 'kadirin_gozu'],
      [N, 'Belinin arkasında tabancanın ağırlığı. Ferit’in gözü bir an ceketinin eteğine iniyor. Küçük, kibar bir adım geri çekiliyor.', 'silahli'],
      [N, 'Elini cebine sokunca leblebiler tıkırdıyor. Ferit’in kaşı kalkıyor. Pazarlığın ortasında leblebi sesi; hiçbir müzakere kitabında yok bu.', 'cevdet_dost'],
      [N, 'Kıyı yaklaşıyor. Ne yapıyorsun?'],
      [N, 'Unutma: o kâğıt Kadir Baba’nın kırk bir yıllık sırrı. Ferit’e verirsen masada Kadir Baba’yı hilekâr diye göstermek Ferit’in elinde olur.']],
      ipucu: 'Bir kâğıdın fiyatını soran adam, aslında senin fiyatını soruyor. Saklamak, vermek ya da satıyormuş gibi yapmak: her biri dört gün sonra o masada başka bir eli güçlendirir.',
      choices: [
        { t: 'Şekeri alma: “O kâğıt bende kalacak Ferit Bey. Masaya ben karar veririm.”', to: 'g7r', set: 'karti_sakladi', adim: 'r6_vapur.kart', guven: { kadir: +1 } },
        { t: 'Maça kızını cebinden çıkar, Ferit’in avucuna bırak', to: 'g7r', set: 'karti_verdi', adim: 'r6_vapur.kart', guven: { kadir: -2, sahin: +1 } },
        { t: 'Şekeri al, gülümse: “Dört gün düşüneyim. Masada görürsünüz.”', to: 'g7r', adim: 'r6_vapur.kart', set: ['ferit_blof', 'blofcu'], guven: { sahin: -1, kadir: +1 } }] },

    g7r: { set: 'vapur_guverte', mood: 'gece', on: ['ferit'], lines: [
      [N, 'Ferit şekeri cebine koyuyor. “Masaya siz karar verirsiniz. Güzel. Masaya karar veren adamı severim. Babam da öyleydi; kaybedene kadar.”', 'karti_sakladi'],
      [N, 'Maça kızını avucuna bırakıyorsun. Ferit köşedeki çentiği başparmağıyla, yaraya dokunur gibi yokluyor. İç cebine koyuyor.', 'karti_verdi'],
      ['ferit', 'Babam rahat uyusun. Kırk bir yıl. Teşekkür ederim. Dört gün sonra masada bunu siz söyleyeceksiniz; kâğıt bende dursun ama ağız sizin.', 'karti_verdi'],
      [N, 'Ama cebin boş değil. Kâğıdın yerinde bir ağırlık duruyor: Kadir Baba’nın “kimseye verme” diyen sesi.', 'karti_verdi'],
      [N, 'Şekeri alıp gülümsüyorsun, Ferit de. İki kişi aynı anda yalan söylüyor, ikisi de biliyor. “Dört gün” diyor Ferit.', 'ferit_blof'],
      [N, 'Ferit köprü üstüne bir şey söylüyor, sonra sana dönüyor. Yüzü yine nazik, sabırlı. Bir çocuğa bir şeyi ikinci kez anlatan bir yüz.'],
      [N, 'Bu yüzü tanıyorsun. Hayır, bu sesi. Dün gece vestiyerde telefonun öbür ucundaki, sabırla insanı boğan ses.'],
      [N, 'Vapur yanaşıyor; ama semtin iskelesine değil, yüz adım ötedeki yanmış ambarın iskelesine. Kaptan Ferit’e sormadan yapıyor. Ferit kaşlarını çatıyor.'],
      [N, 'Kaptan köprü üstünden sana bakıyor. Dudakları kıpırdamıyor.']],
      next: 'g8' },

    // ---------- İskele: iki reis ----------
    g8: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'leyla'], son: true, lines: [
      [N, 'Vapur yavaşlıyor. Halat hazırlayan tayfalardan biri gözünü kaçırıyor. Bu iskeleye iki gün önce de halat attılar mı?'],
      [N, 'Halat atılıyor. Yanmış iskelenin tahtaları kapkara. Komiser’in mendili hâlâ ipte, beyaz bayrak gibi.'],
      [N, 'Bu iskeleye yanaşmasını kimse söylemedi. Barış sabahı da belki kaptan yalnızca emir almıştı. Bu gece emir almadan yanaştı.'],
      [N, 'İskelenin ucunda iki adam. Yan yana, arabalarından ve adamlarından uzakta.'],
      [N, 'Kadir Baba ve Şahin Reis. Aralarında tek adım. Yirmi yılın en kısa adımı.'],
      [N, 'İkisi de vapura bakıyor, Ferit de onlara. Kimse konuşmuyor. Havada kül, mazot, deniz.'],
      [N, 'Filikadan inen Rüstem iskelenin dibinde bileğini tutuyor, Hilmi yanında. Kadir Baba yeğenine bakmıyor ama onun tarafında duruyor.', 'rustem_kacirdi'],
      [N, 'Ferit’in gözü boş filikaya kayıyor, sonra sana. Gülümsemiyor.', 'rustem_kacirdi'],
      [N, 'Vapurun karnında hâlâ biri ıslık çalıyor. Buradan duyulmuyor ama sen biliyorsun.', 'rustem_birakti'],
      [N, 'Maça kızı artık Ferit’in cebinde. Kadir Baba’nın gözü bir an senin iç cebine gidiyor. Bilmiyor, ama biliyor gibi.', 'karti_verdi'],
      [N, 'İç cebinde poliçenin sayfası. Kalbinin tam üstünde bir rakam.', 'kamara'],
      [N, 'Leyla senden önce iniyor ama babasına gitmiyor. İki adamla vapurun arasında duruyor.'],
      ['sahin', 'Leyla. Sen arabaya geç. Bu konuşma senin değil.'],
      ['leyla', 'Her şey benim baba. Küpelerim bile. Bu gece öğrendim.'],
      ['leyla', 'Saatim bile. Floransa’da onardığım saat o vapurun salonunda asılı. Kırk bir yıllık hesabı benim saatimle tutuyor.', 'g6_salon_tam'],
      [N, 'Vapurun salonunda neye bakacağını bilemedin. Leyla biliyordu belki. Sormadın.', 'g6_salon_eksik'],
      [N, 'Rüzgâr paltosunu açıyor; lacivert elbise, iki küpe. Lamba ikisini birden yakalıyor. Kadir Baba bu ışığı görüyor.'],
      [N, 'Şahin Reis’in yüzünde bir şey kıpırdıyor. Kadir Baba Leyla’nın kulağına, küpeye bakıyor. Yaşlı gözleri bir an kapanıyor.'],
      [N, 'Ferit inmiyor. Şapkasını iki reise, babasının kaybettiği iki adama kaldırıyor. Vapur geri çekiliyor.'],
      [N, 'Işıklar suda uzun, titrek çizgiler çiziyor, sonra bir nokta kalıyor. Kimse kıpırdamıyor.'],
      [N, 'İki reis hâlâ yan yana. Kadir Baba cevizini çıkarıyor, Şahin Reis yüzüğünü çeviriyor. Sonra ikisi aynı anda sana dönüyor.'],
      [N, 'İki araba iskelenin başında, aynı tarafa park edilmiş. Bu semtte bu ilk kez oluyor.'],
      [N, 'Leyla sana bakıyor; vapurda olan her şey gözlerinde. Bir şey soruyor, cevap beklemeden başını çeviriyor.'],
      ['kadir', 'Gel {evlat}. Yirmi yıl önceki geceyi bu gece ikimiz anlatacağız. Bir kere. Bir daha anlatmayız.'],
      ['sahin', 'Ama önce sen bize anlat. O vapurda ne gördün? Hepsini. Hiçbirini eksik bırakmadan.'],
      [N, 'Ambarın kapısındaki mendil sallanıyor. Dört gün kaldı. İki reis bekliyor. Neyi anlatacak, neyi saklayacaksın?']],
      gelecek: 'Gelecek bölümde: iki reis yirmi yıl önceki geceyi yanmış ambarın içinde anlatıyor; ambarın zemininde iki anahtarla açılan boş bir kasa ve kül olmamış bir mektup parçası çıkıyor. Ve Leyla ilk kez sana kapıyı kapatıyor.' }
  }
};
