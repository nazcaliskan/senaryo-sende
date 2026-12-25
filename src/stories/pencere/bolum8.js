import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 8: "Üç Davet" (şubat)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: hastane/hastane, hastane/safak, hastane/gergin, apartman/apartman, kafe/kafe, apartman/gece, bahce/gece (çatı).
// KARAKTERLER: bayram, nermin, ege, aras, muammer, anne, deniz, husnu.
// Büyük kararlar: k8_defter_ac / k8_defter_nermin / k8_defter_geri (i1: Bayram Bey’in seyir defteri),
//   k8_davet_aras / k8_davet_deniz / k8_davet_ege / k8_davet_yok (i6: on dört şubat).
// Okunan önceki bayraklar: k7_zarf_nermin, k7_zarf_muammer, k7_zarf_acik, k7_deniz_dur, k7_deniz_git, k7_deniz_vapur, viyana_git,
//   viyana_kal, viyana_konus, k6_yb_*.
// Mini oyunlar: g8ara (hastane koridoru), g8sohbet (Deniz yazıyor).

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] },
  bayram: { ad: 'Kaptan Bayram', renk: 0x1c2a48, sac: 0xe0ddd8, aks: 'kaptan', ek: ['biyik'] },
  muammer: { ad: 'Muammer Bey', renk: 0x4a4f5c, sac: 0xe8e6e0, ek: ['biyik', 'baston', 'ceket'] },
  anne: { ad: 'Annen', renk: 0x6a4a5a, sac: 0x4a3a30, ek: ['topuz', 'ceket'] }
};

export const bolum8 = {
  start: 'i0',
  gorevler: [
    { id: 'p8_davet', ad: 'On dört şubat', alt: 'Kaptan yoğun bakımda, Muammer Bey göğüs servisinde, bilirkişi raporu yolda. Bir de üç davet.',
      adimlar: [{ id: 'koridor', ad: 'Hastane koridorunda bir şey bul' }, { id: 'deniz', ad: 'Deniz’le yazış' }, { id: 'form', ad: 'Başvuru formuna bak' }], gerek: 2,
      odul: { guven: { nermin: +1 }, not: 'Nermin Hanım sana biraz daha güveniyor.' } }],
  onceki: [
    ['Piyanodaki zarfı Nermin Hanım’a götürdün.', 'k7_zarf_nermin'],
    ['Zarfın Muammer Bey’e gitmesini istedin.', 'k7_zarf_muammer'],
    ['Zarfı açıp şarkının tamamını çaldırdın.', 'k7_zarf_acik'],
    ['Deniz’i vapura binmekten alıkoydun.', 'k7_deniz_dur'],
    ['Deniz Karaköy’e gitti.', 'k7_deniz_git'],
    ['Son vapura Deniz’le birlikte bindin, sonra döndünüz.', 'k7_deniz_vapur'],
    ['Bayram Bey karda, bodrumun kapısında baygın bulundu.']],
  nodes: {
    i0: { set: 'hastane', mood: 'gergin', soguk: true, lines: [
      [N, 'Yoğun bakımın camının ardında bir monitör tıkırdıyor.'],
      [N, 'Yatakta yaşlı bir kaptan gözlerini açıyor. Dudakları kıpırdıyor.'],
      [N, '“Nermin yalan söyledi” diyor. “Benim için. Başvuruyu…”'],
      [N, 'Monitör uzun, tiz bir ses çıkarıyor.']],
      next: 'i1' },

    i1: { set: 'hastane', mood: 'hastane', bolum: 'Bölüm 8 · Üç Davet', on: ['husnu'], lines: [
      [N, 'Şubat. Bayram Bey bir haftadır yoğun bakımda. Hipotermi, sonra kalp. Yetmiş sekiz yaşında. Hüsnü Efendi her gün gelip camın önünde bir saat duruyor.'],
      ['husnu', 'Kaptan hep “Ben gemiden en son inerim” derdi. Bu sefer de inmedi, bakın. Karda bekledi.'],
      [N, 'Babaannenin atkısı yoğun bakımın kapısındaki askıda asılı. Hemşireler onu “kaptanın atkısı” diye çağırıyor.', 'p7_kardan_atki'],
      [N, 'Ceketinin cebinde Bayram Bey’in defteri duruyor. Tuzlu suyla kararmış deri kapak, üstünde bir vapur adı ve 1983.'],
      [N, 'Defterin son sayfasının köşesi kıvrık. Biri oraya defalarca bakmış.']],
      soru: 'Bayram Bey’in defterini ne yapacaksın?',
      ipucu: 'Bir seyir defteri bir kaptanın en özel şeyidir. Açarsan bir şey öğrenirsin. Açmazsan onun güvenini korursun.',
      choices: [
        { t: 'Son sayfayı aç.', to: 'i1a', set: 'k8_defter_ac',
          buyuk: 'Bayram Bey’in seyir defterini açtın.' },
        { t: 'Defteri Nermin Hanım’a götür. Onu en iyi o tanır.', to: 'i1b', set: 'k8_defter_nermin', guven: { nermin: +1 },
          buyuk: 'Bayram Bey’in defterini Nermin Hanım’a verdin.' },
        { t: 'Açmadan Bayram Bey’in başucuna bırak.', to: 'i1c', set: 'k8_defter_geri',
          buyuk: 'Bayram Bey’in defterini açmadan sahibine bıraktın.' }] },

    i1a: { set: 'hastane', mood: 'hastane', lines: [
      [N, 'Son sayfada titrek, iri harfler: fırtına gecesinin tarihi. Altında üç kelime: “Bodrum. Su. Kolon.”'],
      [N, 'Bir satır daha var, iki kere üstü çizilmiş ama okunuyor: “Çocuklar.” Gerisi tuzlu suyla silinmiş.'],
      [N, 'Sayfanın kenarında tebeşirle değil, kurşun kalemle çizilmiş küçük bir çapa var. Bodrumdaki kolonun yanındakinin aynısı.']],
      next: 'i1d' },

    i1b: { set: 'hastane', mood: 'hastane', on: ['nermin'], lines: [
      [N, 'Nermin Hanım yılbaşından beri ilk kez dışarıda. Ege onu arabayla getirmiş; Paşa’yı kucağında bir sepette.'],
      [N, 'Defteri sana geri itiyor. “Ben açmam” diyor. “Kırk yıldır yanındayım, bir kere bile açmadım. Sen de açma. Ya da aç. Sana kalmış.”']],
      next: 'i1d' },

    i1c: { set: 'hastane', mood: 'hastane', lines: [
      [N, 'Hemşire defteri Bayram Bey’in başucundaki dolaba koyuyor. Camın ardından yaşlı kaptanın eli bir an kıpırdıyor; belki rüyasında dümen tutuyor.'],
      [N, 'Hüsnü Efendi dolabın kapağına bakıp başını sallıyor. “Kaptanın defteri kaptanda kalır” diyor. “Doğrusu bu.”']],
      next: 'i1d' },

    i1d: { set: 'hastane', mood: 'hastane', on: ['husnu'], lines: [
      [N, 'Akşam ziyaret saati bitince bir hemşire listeyi okuyor. Refakatçi olarak gece yalnızca bir kişi kalabilir; aileden biri.'],
      ['husnu', 'Kaptanın ailesi yok. Gölcük’te kaldı. Ben kırk yıldır kapısındayım, aile sayılmaz mıyım?'],
      [N, 'Hemşire kalemiyle listenin boş satırına vuruyor. Arkasında bekleyen bir hasta yakını saatine bakıyor.'],
      [N, 'Hemşire listeye bakıyor, sonra Hüsnü Efendi’nin terliklerine. Hüsnü Efendi bir haftadır hastanenin plastik sandalyelerinde uyuyor; ceketinin dirsekleri parlamış.'],
      [N, 'Nermin Hanım’ın numarası telefonunda. Bina yöneticisi değil artık, ama hemşire “Yetkili biri” diyor.']],
      ipucu: 'Bu gece camın önünde biri kalacak. Kimi bıraktığın, kaptanın uyandığında kimi göreceğini belirler.',
      choices: [
        { t: '“Ben yeğeniyim.” Yalanı söyle, Hüsnü Efendi’yi yanına al.', to: 'i2', set: 'p8_refakat_yalan' },
        { t: 'Nermin Hanım’ı ara. Kırk bir yıllık yönetici hemşireye kendisi söylesin.', to: 'i2', set: 'p8_refakat_nermin', guven: { nermin: +1 } },
        { t: 'Hüsnü Efendi’yi eve gönder. Bu gece sen kal.', to: 'i2', set: 'p8_refakat_sen' }] },

    i2: { set: 'hastane', mood: 'safak', on: ['nermin'], lines: [
      [N, 'Telefonda Nermin Hanım hemşireyle iki dakika konuşuyor. Hemşire telefonu geri verirken “Hüsnü Bey kalsın” diyor; Hüsnü Efendi sandalyesine oturup ağlıyor.', 'p8_refakat_nermin'],
      [N, 'Hemşire sana uzun uzun bakıyor ama sesini çıkarmıyor. Hüsnü Efendi gece boyu camın önünde dimdik oturuyor; yalanını o taşıyor.', 'p8_refakat_yalan'],
      [N, 'Hüsnü Efendi gönülsüzce eve gidiyor. Gece boyunca plastik sandalyede sen oturuyorsun; monitörün sesi sabaha kadar bir saat gibi.', 'p8_refakat_sen'],
      [N, 'Sabah koridorda Nermin Hanım’la yan yana oturuyorsunuz. Makine çayı ikinizin elinde de soğumuş.'],
      ['nermin', '1999’da Gölcük’ten döndüğünde Bayram şapkasını denize atmak istedi. Kadıköy iskelesinde. Ben tuttum kolunu. “Kaptan şapkasını atmaz” dedim.'],
      ['nermin', 'Karısını kurtaramadı. Denizdeydi. Bunu kendine hiç affetmedi. Bir kere daha suçlanırsa kalbi dayanmaz. Bunu sana bir kere söylüyorum.'],
      [N, 'Nermin Hanım çay bardağını iki eliyle tutuyor. Yılbaşı gecesinin yalanı bardağın içinde, aranızda duruyor.']],
      ipucu: 'Nermin Hanım bir şeyi açıkça söylemedi ama söyledi. Ona nasıl karşılık verdiğin, onun yalanını taşıyıp taşımayacağını belirler.',
      choices: [
        { t: '“Siz başvurmadınız, değil mi?”', to: 'i2b', set: 'nermin_bayram' },
        { t: 'Bir şey sorma. Elini omzuna koy.', to: 'i2b', set: 'nermin_yalniz', guven: { nermin: +1 } }] },

    i2b: { set: 'hastane', mood: 'hastane', on: ['nermin'], lines: [
      [N, 'Nermin Hanım’ın ayağının dibindeki sepetin kapağı açılıyor. Paşa bir sıçrayışta koridorun ortasında.'],
      [N, 'Hastane kedisi görmemiş. Bir hemşire çığlık atıyor, bir hasta yakını sandalyeye çıkıyor; Paşa kuyruğunu dikip göğüs servisine doğru yürüyor.'],
      ['nermin', 'Paşa! On dört yaşında kedi, hastanede rezil etti beni.'],
      [N, 'Güvenlik görevlisi telsizine bir şey söylüyor. Paşa servisin kapısının önünde oturmuş, yüzünü yalıyor.'],
      [N, 'Nermin Hanım ayağa kalkmıyor. Gözü servisin kapısındaki tabelada: “Göğüs Hastalıkları.” Muammer Bey orada yatıyor.']],
      ipucu: 'Paşa nereye gittiğini biliyor gibi. Ne yaptığın, o kapının ardında kimin onu göreceğini değiştirir.',
      choices: [
        { t: 'Paşa’nın peşinden git. Nereye gidiyorsa oraya.', to: 'g8ara', set: 'p8_pasa_takip', guven: { nermin: +1 } },
        { t: 'Paşa’yı kucakla, sepete geri koy, görevliden özür dile.', to: 'g8ara', set: 'p8_pasa_sepet' },
        { t: 'Görevliye “Terapi kedisi” de. Ciddi bir yüzle.', to: 'g8ara', set: 'p8_pasa_terapi' }] },

    g8ara: { set: 'hastane', mood: 'hastane', lines: [
      [N, 'Paşa göğüs servisinin kapısını burnuyla itip içeri giriyor. Arkasından gidiyorsun; bir odanın önünde duruyor, miyavlıyor.', 'p8_pasa_takip'],
      [N, 'Görevli kaşlarını kaldırıyor, sonra Paşa’nın başını okşuyor. “Terapi kedisi” diye tekrarlıyor, inanmış gibi.', 'p8_pasa_terapi'],
      [N, 'Nermin Hanım cevap vermiyor. Muammer Bey’in servisine yürüyorsunuz; uzun, beyaz bir koridor.', 'nermin_bayram'],
      [N, 'Göğüs servisine doğru uzun, beyaz bir koridor. Muammer Bey zatürreyle yatıyor. Aras üç gecedir başında.'],
      [N, 'Paşa sepetinde homurdanıyor. Görevli arkanızdan bakıyor ama bir şey demiyor; özrünü kabul etmiş.', 'p8_pasa_sepet']],
      ipucu: 'Hastane koridorlarında herkes bir şey unutur.',
      oyun: { tur: 'ara', soru: 'Koridorda Muammer Bey’in odasına giderken.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tabela', ad: 'Koridordaki afiş', t: 'Koridordaki afişlerden biri bir bakımevi ilanı: “Kadıköy, deniz manzaralı.” Biri kenarına kalemle bir nota çizmiş.' },
          { yer: 'kapi', ad: 'Yan kapının kolu', t: 'Yan kapının koluna sarı bir kurdele bağlanmış. Muammer Bey’in yürüteçinden çözülmüş olmalı.' },
          { yer: 'zemin', ad: 'Koridor', t: 'Yerde katlanmış bir mendil. Köşesinde iki harf işlenmiş: N ve M.' },
          { yer: 'serit', ad: 'Mavi şerit', bos: true, t: 'Duvarda mavi bir şerit. Takip edince yine aynı yere dönüyorsun.' },
          { yer: 'islak', ad: 'Turuncu desenli zemin', bos: true, t: 'Yerdeki turuncu desen ıslak gibi parlıyor. Basıyorsun: kupkuru.' }],
        sonucMetni: { tamam: 'Bir kurdele, bir mendil, bir nota. Nermin Hanım mendili görünce elini ağzına götürüyor.', eksik: 'Hemşire “Ziyaret saati” diyor. Odaya giriyorsunuz.' } },
      choices: [
        { t: 'Koridorda mendili buldun.', to: 'i3', sonuc: 'tamam', set: 'g8_mendil', adim: 'p8_davet.koridor' },
        { t: 'Odaya geçtin.', to: 'i3', set: 'g8_koridor' }] },

    i3: { set: 'hastane', mood: 'hastane', on: ['muammer', 'aras', 'nermin'], lines: [
      [N, 'Muammer Bey yastıklara yaslanmış, bıyığı her sabah olduğu gibi taranmış. Aras pencerenin önünde, üç gecelik sakalıyla.'],
      [N, 'Paşa yatağın ayak ucuna çıkıp kıvrılıyor. Muammer Bey kediye bakıp gülümsüyor: “Ninesini ben vermiştim sana, Nermin.”', 'p8_pasa_takip'],
      [N, 'Nermin Hanım kapıda duruyor. Mendili elinde. Muammer Bey onu görünce bir süre hiçbir şey söylemiyor.', 'g8_mendil'],
      ['muammer', 'Zarfı okudun. Nermin. Altmış bir yıl sonra. Piyanonun karnına koymuştum. Karıma “İçinde bir şey yok” demiştim.', 'k7_zarf_nermin'],
      ['muammer', 'Zarfı Aras getirdi. Okudum. Kendi yazımı okudum. Altmış bir yıl önceki ben, bugünkü benden cesurmuş.', 'k7_zarf_muammer'],
      ['muammer', 'Şarkıyı Aras çaldı. Soruyla bitiyor. Biliyordum. Cevabını hiç duymadım.', 'k7_zarf_acik'],
      ['muammer', 'Bir isteğim var. Ölmeden önce. Nermin’le evlenmek istiyorum. Gül ağacının altında. Hıdrellez’de.']],
      ipucu: 'Muammer Bey bir şey istiyor ve Nermin Hanım kapıda. Ne yaptığın, bir düğünü ya da bir sessizliği getirir.',
      choices: [
        { t: '“Söz veriyorum, Muammer Bey. Hıdrellez’de.”', to: 'i3b', set: 'soz_muammer', guven: { nermin: +1 } },
        { t: 'Nermin Hanım’a dön: “Cevabınız ne?”', to: 'i3b', set: 'son_sor' },
        { t: 'Aras’a bak. Bu onun kararı.', to: 'i3b', set: 'itiraf_soyle', guven: { aras: +1 } }] },

    i3b: { set: 'hastane', mood: 'hastane', on: ['nermin', 'aras'], lines: [
      [N, 'Nermin Hanım bir şey demiyor. Mendili katlayıp Muammer Bey’in yastığının yanına bırakıyor ve çıkıyor. Kapıda duruyor: “Hıdrellez’e daha üç ay var. İyileş önce.”'],
      [N, 'Aras seni koridora çıkarıyor. Yüzü yorgun ama gözleri parlak.'],
      ['aras', 'Viyana sözleşmesini mart başında imzalamam lazım. Lale bekliyor. Gidersem mayısta gideceğim; Hıdrellez’den beş gün sonra.'],
      ['aras', 'Git dedin. Biliyorum. Ama sen dedin diye mi gideyim, ben istediğim için mi, karar veremedim.', 'viyana_git'],
      ['aras', 'Gitme dedin. Belki gitmem. Ama dedem kalmamı istemiyor; “Ben kaldım, ne oldu?” diyor.', 'viyana_kal'],
      ['aras', 'Ne istediğimi sordun. Dün gece buldum: istediğim şey bir pencere. Viyana’da da pencere var. Ama karşısında sen yoksun.', 'viyana_konus'],
      ['aras', 'Viyana’yı Lale’yle birlikte bana sen söyledin. Biri yanımdayken duymak iyiydi.', 'p7_lale_birlikte'],
      ['aras', 'Lale sana önce söylemiş. Sen bana söylemedin. Anlıyorum ama hoşuma gitmedi.', 'p7_lale_sus']],
      next: 'i3c' },

    i3c: { set: 'hastane', mood: 'hastane', on: ['aras'], lines: [
      [N, 'Hastanenin kantininde Aras bir çorbayı karıştırıyor ama içmiyor. Üç gecedir uyumamış; kaşık elinde titriyor.'],
      [N, 'Telefonu masada titreyip duruyor. Lale’den bir mesaj, bakımevinden iki cevapsız arama, bir de bankadan bir hatırlatma.'],
      ['aras', 'Dedem uyuyunca ben de uyuyacağım dedim. Dedem uyumuyor. Bütün gece Nermin’in adını sayıyor.'],
      [N, 'Aras başını avuçlarına gömüyor. Çorbanın buharı yüzüne vuruyor.'],
      ['aras', 'Mart başında Viyana’ya cevap vermem lazım. Dedem böyleyken ben neye cevap vereyim?']],
      ipucu: 'Aras dayanacak gibi değil. Ne yaptığın, dedesinin son haftalarında kimin yanında olacağını belirler.',
      choices: [
        { t: '“Eve git, uyu. Bu gece dedenin yanında ben kalırım.”', to: 'i4', set: 'p8_dede_sen', guven: { aras: +1 } },
        { t: 'Çorbayı ısıtıp önüne koy. “İç önce. Sonra konuşuruz.”', to: 'i4', set: 'p8_dede_corba', guven: { aras: +1 } },
        { t: '“Lale’yi ara. Bir gece o baksın.”', to: 'i4', set: 'p8_dede_lale' }] },

    i4: { set: 'apartman', mood: 'apartman', on: ['anne'], lines: [
      [N, 'Sabaha karşı Muammer Bey’in yanından dönüyorsun. Bütün gece Saniye’yi anlattı sana; yarısını uydurdu, yarısını hatırladı.', 'p8_dede_sen'],
      [N, 'Akşam evde annen seni bekliyor. Masada babaannenin yazısıyla bir zarf var.'],
      ['anne', 'Saniye’nin vasiyeti. Yedi numarayı sana bırakmış. Torununa. Ben vekâletle sattım. Altı yıl önce. Kâmil Bey’e.'],
      ['anne', 'Babanın borçları vardı. Almanya’dan haciz geldi. Ben sattım, sana söylemedim. Şimdi kiracısın; benim yüzümden.'],
      [N, 'Annen zarfı sana itiyor. İçinde tek bir kâğıt: “Bu daire senin. Ama asıl sana bıraktığım daire değil; pencere. O ipi bırakma. S.”']],
      ipucu: 'Annen bir şey itiraf etti. Ne dediğin, onun bu binada hâlâ yerinin olup olmadığını belirler.',
      choices: [
        { t: '“Pencere hâlâ benim, anne. Daireyi boş ver.”', to: 'i4b', set: 'vasiyet_affet', guven: { nermin: +1 } },
        { t: '“Altı yıl. Ve hiç söylemedin.”', to: 'i4b', set: 'vasiyet_kizgin' },
        { t: 'Kâğıdı bir daha oku. Sesli.', to: 'i4b', set: 'vasiyet_oku' }] },

    i4b: { set: 'apartman', mood: 'gece', on: ['anne'], lines: [
      [N, 'Gece yarısı annen hâlâ mutfakta. Önünde bir hesap makinesi, bir de Eskişehir’deki evin tapu fotokopisi var.'],
      ['anne', 'Eskişehir’deki evi satarsam yedi numarayı Kâmil Bey’den geri alabilirim. Belki. Adam Almanya’da, telefonu ben açmam.'],
      ['anne', 'Ama o ev de benim tek yerim. Babanın gitmediği tek yer.'],
      [N, 'Annen kaşığı çay bardağında saat yönünde çeviriyor. Hesap makinesinin ekranında silinmemiş bir rakam yanıp sönüyor.'],
      ['anne', 'Saniye olsa ne derdi, biliyorum. Sen söyle; ben bir kere de senin dediğini yapayım.']],
      ipucu: 'Yedi numara bu binada bir oy. Annenle ne konuştuğun, baharda o oyu kimin vereceğini değiştirebilir.',
      choices: [
        { t: '“Evini satma, anne. Kâmil Bey’i ben ararım.”', to: 'i5', set: 'p8_kamil_ara' },
        { t: '“Sat. Babaannemin evini geri alalım.”', to: 'i5', set: 'p8_anne_sat', guven: { nermin: +1 } },
        { t: 'Hesap makinesini kapat. “Bu gece değil.”', to: 'i5', set: 'p8_anne_bekle' }] },

    i5: { set: 'kafe', mood: 'kafe', on: ['deniz'], lines: [
      [N, 'Annen kâğıdı katlayıp sana veriyor. “Pencere senin” diyor. “Hep senindi.”', 'vasiyet_affet'],
      [N, 'Ertesi sabah Telve’ye iniyorsun. Tahtada “Bugünün kahvesi: Dönüş” yazıyor; harfler bu sefer yamuk değil.'],
      ['deniz', 'Karaköy’de bir ay kaldım. Kerem iyi adam. Dükkân denize bakıyor. Ama tahtaya yazacak kimse yoktu orada.', 'k7_deniz_git'],
      ['deniz', 'Beni durdurdun. Biliyor musun, o gece vapur kalktığında içimden bir şey de kalktı. Ama ben burada kaldım. Karar mı, korku mu, bilmiyorum.', 'k7_deniz_dur'],
      ['deniz', 'Benimle o vapura bindin. Kerem’in kapısını açmadım. Bunu sana borçluyum, ya da sen bana.', 'k7_deniz_vapur'],
      [N, 'Deniz çentikli cezveyi duvardaki çivisine asıyor. Boş çivi doluyor.'],
      ['deniz', 'Bülent’in suyunu her akşam değiştirmişsin. Hüsnü Efendi söyledi. Bülent bir ay boyunca kimseyi yakmamış.', 'p7_bulent_su'],
      ['deniz', 'Yarın on dört şubat. Bir şey yok. Sadece söylüyorum.']],
      ipucu: 'Deniz bir şey söylemeden söyledi. Nasıl karşılık verdiğin, yarın kapına ne geleceğini değiştirebilir.',
      choices: [
        { t: 'Tahtaya yamuk bir kalp çiz.', to: 'i5b', set: 'p8_deniz_kalp', guven: { deniz: +1 } },
        { t: '“Biliyorum.” Kahveni al, çık.', to: 'i5b', set: 'p8_deniz_bil' }] },

    i5b: { set: 'sokak', mood: 'sokak', on: ['husnu'], lines: [
      [N, 'Telve’den çıkınca Hüsnü Efendi’yi fırının önünde, elinde buruşuk bir kâğıtla buluyorsun. Taranmış, bıyığına yağ sürmüş.'],
      ['husnu', 'Fırıncı Saadet Hanım. Otuz yıldır her sabah simidimi o verir. Yarın on dört şubat, bir not yazdım. Okur musun?'],
      [N, 'Notta tek satır var, üç kere üstü çizilip yeniden yazılmış: “Simitleriniz bu sokağın en sıcak şeyi.”'],
      ['husnu', 'Çok mu? Az mı? Kapıcı adamım ben, şiir bilmem.'],
      [N, 'Fırının camının arkasında Saadet Hanım tepsiyi fırına sürüyor. Hüsnü Efendi kâğıdı hemen arkasına saklıyor.']],
      ipucu: 'Hüsnü Efendi otuz yıldır bir şey söylemedi. Ne dediğin, yarın sabah fırının önünde ne olacağını değiştirir.',
      choices: [
        { t: '“Tam olmuş. Bir kelimesine dokunma.”', to: 'g8sohbet', set: 'p8_husnu_not', guven: { nermin: +1 } },
        { t: '“Not verme. Yarın simidi sen ona al.”', to: 'g8sohbet', set: 'p8_husnu_simit' },
        { t: '“Sonuna adını yaz, Hüsnü Efendi. Saadet Hanım tahmin etmesin.”', to: 'g8sohbet', set: 'p8_husnu_imza' }] },

    g8sohbet: { set: 'apartman', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Annen ağlıyor, sessizce, kaşığı çay bardağında saat yönünde çevirerek. Sonra telefonun titriyor.']],
      ipucu: 'Deniz bir şey soracak. Cevabını dikkatli ver; bu sokak her şeyi duyar.',
      oyun: { tur: 'sohbet', kim: 'deniz', soru: 'Deniz yazıyor.', akis: [
        ['deniz', 'karaköyden döndüm. kerem iyi adam. ama tahtaya yazacak kimse yoktu orada', 'k7_deniz_git'],
        ['deniz', 'bülent bugün ilk kez tıslamadı. sen mi besledin'],
        { secenek: [
          { t: 'Ben besledim. Her sabah.', y: 1, cevap: [['deniz', 'biliyordum'], ['deniz', 'yamuk R görmüştüm tahtada']] },
          { t: 'Hüsnü Efendi besledi.', y: 0, cevap: [['deniz', 'tabii']] }] },
        ['deniz', 'on dört şubat yarın'],
        ['deniz', 'bir şey yok. sadece söylüyorum'],
        { secenek: [
          { t: 'Biliyorum.', y: 1, cevap: [['deniz', 'iyi']] },
          { t: 'Hangi gün?', y: -1, cevap: [['deniz', 'boş ver']] }] }],
        sonucMetni: { iyi: 'Deniz bir kalp yolluyor, sonra hemen siliyor. Ama sen gördün.', orta: 'Deniz çevrimdışı.', kotu: 'Deniz yazmayı bırakıyor.' } },
      choices: [
        { t: 'Deniz’le yazıştın.', to: 'i6', sonuc: 'iyi', set: 'g8_deniz_iyi', adim: 'p8_davet.deniz', guven: { deniz: +1 } },
        { t: 'Deniz’le kısa yazıştın.', to: 'i6', set: 'g8_deniz_kisa' }] },

    i6: { set: 'apartman', mood: 'safak', lines: [
      [N, 'On dört şubat sabahı pencereni açtığında mandalda üç kâğıt var. Üçü de katlanmış, üçü de başka el yazısı.'],
      [N, 'Birincisi eğik bir yazı: “Bu akşam dokuzda bakımevinde, dedemin piyanosunda. Şarkının sonunu çalacağım. Gel. Karşıdan.”'],
      [N, 'İkincisi tebeşir tozlu: “Gece yarısı çatıda. Saçlarım açık olacak. Kimseye söyleme. D.”'],
      [N, 'Üçüncüsü düzgün, mimar harfleri: “İki numarada makarna. Sekizde. Lizbon’u ve iki numaranın anahtarlarını konuşalım. E.”'],
      [N, 'Kapının altından bir dördüncü kâğıt kayıyor. Hüsnü Efendi: “Ben çay demledim. Bir yere gitmezseniz kapıcı dairesi açık.”'],
      [N, 'Aşağıda fırının önünde Saadet Hanım bir kâğıdı önlüğünün cebine sokuyor; Hüsnü Efendi’nin yazısını buradan bile tanıyorsun.', 'p8_husnu_not'],
      [N, 'Aşağıda Hüsnü Efendi fırının önünde, iki simit elinde. Biri kendisine, biri Saadet Hanım’a. Saadet Hanım gülerek kapıyı açıyor.', 'p8_husnu_simit'],
      [N, 'Aşağıda fırının camına bir not yapıştırılmış: “Simitleriniz bu sokağın en sıcak şeyi. Hüsnü.” Bütün sokak okumuş.', 'p8_husnu_imza']],
      soru: 'On dört şubat akşamını kiminle geçireceksin?',
      ipucu: 'Üç davet ve bir çay. Hangisine gittiğin, bu hikâyenin sonunda kimin yanında duracağını belirleyecek.',
      choices: [
        { t: 'Bakımevine, Aras’ın konserine.', to: 'i7a', set: 'k8_davet_aras', guven: { aras: +1 },
          buyuk: 'On dört şubatta Aras’ın davetine gittin.' },
        { t: 'Gece yarısı çatıya, Deniz’e.', to: 'i7b', set: 'k8_davet_deniz', guven: { deniz: +1 },
          buyuk: 'On dört şubatta Deniz’in davetine gittin.' },
        { t: 'İki numaraya, Ege’nin makarnasına.', to: 'i7c', set: 'k8_davet_ege', guven: { ege: +1 },
          buyuk: 'On dört şubatta Ege’nin davetine gittin.' },
        { t: 'Kapıcı dairesine, Hüsnü Efendi’nin çayına.', to: 'i7d', set: 'k8_davet_yok', guven: { nermin: +1 },
          buyuk: 'On dört şubatta hiçbir daveti kabul etmedin.' }] },

    i7a: { set: 'hastane', mood: 'safak', on: ['aras', 'muammer'], lines: [
      [N, 'Bakımevinin salonunda denize bakan büyük bir pencere ve 1931 yapımı bir piyano var. Muammer Bey tekerlekli sandalyesinde, fötrü dizinde.'],
      [N, 'Aras şarkıyı baştan çalıyor. Susması gereken yerde susmuyor; mi, re, do, sonra yine mi. Son notadan sonra elini klavyeden kaldırıp sana bakıyor.'],
      ['aras', 'Bunun sonu yoktu. On yedi yıl. Şimdi var. Sen buradasın diye var.'],
      [N, 'Muammer Bey ellerini dizinde birleştiriyor. “Hastanede çorbasını içirdin” diyor sana. “Ona kimse bir şey içiremez.”', 'p8_dede_corba'],
      [N, 'Muammer Bey seni görünce “Gece nöbetçim” diye gülüyor. Bütün gece yanında oturduğunu unutmamış.', 'p8_dede_sen']],
      next: 'i7e' },

    i7b: { set: 'bahce', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Gece yarısı çatıda Deniz bir battaniyenin üstünde oturuyor. Saçları açık, rüzgârda yüzüne savruluyor; bu sefer homurdanmıyor.'],
      ['deniz', 'On bir yıl bu çatıya tek çıktım. Her akşam. Kimse bilmez dedim, sen biliyordun.'],
      ['deniz', 'Tahtaya kalp çizmişsin. Silmedim. Sabah müşteriler sordu, “Bir sır” dedim.', 'p8_deniz_kalp'],
      [N, 'Deniz bir fincan uzatıyor; çentikli bakır cezveden. Kimseye yapmadığı kahve. Fincanı alırken parmakları bu sefer çekilmiyor.']],
      next: 'i7e' },

    i7c: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'İki numarada masa iki kişilik kurulmuş. Ege makarnayı fazla pişirmiş; yine de gülüyor.'],
      ['ege', 'Babam dün beni aradı. Konuşabiliyor artık, biraz. İlk sorusu “Kızı buldun mu?” oldu. Senin adını bilmez; ama sorduğu sendin.'],
      [N, 'Ege masaya iki anahtar koyuyor. Biri Lizbon’daki evin, biri iki numaranın. “Seç demiyorum” diyor. “Yalnızca bil.”'],
      ['ege', 'Lizbon’a giderken bıraktığım anahtarı geri getirdin. Bir hafta dedin, bir hafta tuttun.', 'p7_ege_anahtar']],
      next: 'i7e' },

    i7d: { set: 'apartman', mood: 'gece', on: ['husnu'], lines: [
      [N, 'Kapıcı dairesi bodrumun hemen yanında, küçük ve sıcak; duvarda bir takvim, takvimde bütün şubat çizilmiş. Hüsnü Efendi semaveri yakmış, iki bardak koymuş. Pervazda Saniye Hanım’ın yaldızlı bardaklarından biri var.'],
      ['husnu', 'Saniye Hanım verdi bunu, ölmeden önce. “Hüsnü, sen de bu binanın bir yılısın” dedi. Ben de kırmadım.'],
      ['husnu', 'Nermin Hanım sana bir not bıraktı. Açmadım. Kapıcı açmaz.'],
      [N, 'Notta dik harflerle: “Üç kişi seni çağırdı, sen kapıcının çayına geldin. Akıllısın. Ya da korkak. İkisi de bu binada yaşar. N.”'],
      ['husnu', 'Saadet Hanım bugün simidimin yanına bir poğaça koydu. Bunu deftere yazacağım.', 'p8_husnu_not']],
      next: 'i7e' },

    i7e: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Gece yarısını geçe sokağa dönüyorsun. Üç pencere var ve üçü de yanıyor: karşı bina, Telve’nin üstündeki çatı, iki numara.'],
      [N, 'Karşıda bir lamba bir kere yanıp sönüyor. Çatıdan bir battaniyenin ucu sarkıyor. İki numaranın perdesi bir karış aralık.', '!k8_davet_yok'],
      [N, 'Kapıcı dairesinin çayı hâlâ sıcak avucunda. Üç pencere sana bakıyor ama hiçbiri seni çağırmıyor artık.', 'k8_davet_yok'],
      [N, 'Bu gece gitmediğin kapılar da seni bekledi. Sabah sokakta herkes kimin nereye gittiğini bilecek.'],
      [N, 'Hüsnü Efendi’nin kapıcı dairesinin ışığı da hâlâ yanıyor. Defterini açmış, yeni bir sayfaya bir şey yazıyor.']],
      ipucu: 'Bir davete gittin, ötekiler beklemedi mi? Ne yaptığın, kırılan biri varsa onun sabahını değiştirir.',
      choices: [
        { t: 'Gitmediğin kapılara birer not bırak: “Bu gece değil. Ama sen.”', to: 'i8', set: 'p8_not_birak' },
        { t: 'Mandala bir şey takma. Bu gece yalnızca bir kapı vardı.', to: 'i8', set: 'p8_tek_kapi' },
        { t: 'Lambanı üç kere yak, sonra perdeni çek.', to: 'i8', set: 'p8_lamba', guven: { aras: +1 } }] },

    i8: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Gece eve döndüğünde masada itiraz dosyası açık duruyor. Ege getirmiş; bilirkişi raporu gelmiş.'],
      [N, 'Rapor kesin: bina riskli. Güçlendirme ya da yıkım. Doksan gün içinde malikler karar verecek. Son toplantı 5 Mayıs, Hıdrellez akşamı.'],
      ['ege', 'Şirket iki, üç, beş ve altı numarayı aldı. Dört oy. Geriye Bayram Bey, Nermin Hanım, dükkân ve yedi numara kalıyor. Dörde dört.'],
      [N, 'Dosyanın arkasında başvuru formunun fotokopisi var. Başvuranın adı gri bir bantla kapatılmış ama bant fotokopide hafifçe kaymış.']],
      ipucu: 'Bir bant her şeyi örtmez. Dikkatli bakarsan bir rakam görebilirsin.',
      choices: [
        { t: 'Formu ışığa tut, bandın kenarına bak.', to: 'i8b', set: 'form_bak', delil: 'basvuru_no', adim: 'p8_davet.form' },
        { t: 'Formu Nermin Hanım’a götür.', to: 'i8b', set: 'form_nermin' },
        { t: 'Dosyayı kapat. Başvuranı bilmek istemiyorsun.', to: 'i8b', set: 'form_guven' }] },

    i8b: { set: 'apartman', mood: 'gece', on: ['ege'], lines: [
      [N, 'Ege kapıda durmuş, gitmiyor. Ceketinin cebinden şirketin antetli bir kâğıdını çıkarıyor.'],
      ['ege', 'Defne’yle ortaklar toplantı yaptı. Hıdrellez’den önce yıkım planına imza atmamı istiyorlar. Atmazsam ortaklıktan çıkıyorum.'],
      ['ege', 'Güçlendirme planı çizdim, biliyorsun. Pencerenin ipi bile duruyor. Ama kimse onu istemiyor; pahalı.'],
      [N, 'Ege kâğıdı masaya bırakıyor. Altında iki imza yeri var: birinin yanında “Yıkım”, öbürünün yanında hiçbir şey yazmıyor.'],
      ['ege', 'Babam konuşmaya başladı ya. Dün bana “Binayı yıkan adam olma” dedi. Sonra uyudu.']],
      ipucu: 'Ege’nin imzası Hıdrellez’deki oylamaya kadar uzanır. Ne söylediğin, onun hangi tarafta duracağını belirler.',
      choices: [
        { t: '“Güçlendirme planını boş satıra yaz, onu imzala.”', to: 'i9', set: 'p8_ege_guclendir', guven: { ege: +1 } },
        { t: '“Ortaklıktan çık, Ege. Bu bina senin dükkânın değil.”', to: 'i9', set: 'p8_ege_cik' },
        { t: '“Bunu ben söyleyemem. Babanın dediğini düşün, sonra karar ver.”', to: 'i9', set: 'p8_ege_baba' }] },

    i9: { set: 'hastane', mood: 'gergin', son: true, on: ['bayram', 'nermin'], lines: [
      [N, 'Bandın kenarında, başvuranın adresinde tek bir rakam okunuyor: daire bir.', 'form_bak'],
      [N, 'Nermin Hanım forma bakıyor ve hiçbir şey söylemiyor. Formu katlayıp cebine koyuyor.', 'form_nermin'],
      [N, 'Gece yarısı hastaneden telefon geliyor. Bayram Bey uyanmış. Koşarak gidiyorsun; Nermin Hanım senden önce varmış, camın önünde.'],
      [N, 'Hüsnü Efendi camın önündeki sandalyede, yeğen yalanınla bir haftadır orada. Kalkıyor, sana yer veriyor.', 'p8_refakat_yalan'],
      [N, 'Ege de arkandan geliyor; ceketinin cebinde imzasız kâğıt hâlâ katlı.', 'p8_ege_baba'],
      [N, 'Bayram Bey gözlerini açıyor. Seni görünce dudakları kıpırdıyor; Nermin Hanım’a bakıyor, sonra sana.'],
      ['bayram', 'Nermin yalan söyledi. Benim için. Başvuruyu…'],
      [N, 'Monitör uzun, tiz bir ses çıkarıyor. Hemşireler koşuyor. Nermin Hanım camın önünde, elini ağzına bastırmış, kıpırdamıyor.'],
      [N, 'Cebinde telefon titriyor. Gece bıraktığın notlardan birine cevap gelmiş: “Sen de.” Şimdi bakamıyorsun.', 'p8_not_birak'],
      [N, 'Telefonunda annenin mesajı: “Kâmil Bey’in numarasını buldum. Sabah ararsın.” Şimdi bakamıyorsun.', 'p8_kamil_ara']],
      gelecek: 'Mart. Erguvanlar açıyor. Bir sözleşme, bir kumbara, bir bank ve bir seyir defterinin son sayfası.' }
  }
};
