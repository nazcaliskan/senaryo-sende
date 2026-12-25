import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 7: "Yarım Hisse"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: apartman, bahce, avukat_burosu, ev.
// Büyük kararlar (sonraki bölümler okur):
//   k7_dogan_kal / k7_dogan_sat / k7_dogan_koop (if k5_fikir_koop)     Doğan Bey'in dairesi
//   k7_protokol_yirt / k7_protokol_koz / k7_protokol_ortak            Necati Bey'in dükkân protokolü
// Önceki bölümlerden okunanlar: k6_tulay_*, k6_izmir_git / k6_izmir_kal, k5_fikir_koop / k5_fikir_sart,
//   k3_necati_yardim / k3_necati_birak, k3_haldun_soyle, k4_rusvet_kabul.
// Mini oyunlar: g7abla ablanla yazışma (sohbet) · g5 süreli karar (mumlar).

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  onceki: [
    ['Noterde ablanın yarı payını sen aldın, yirmi dört taksitle.', 'k6_tulay_sana'],
    ['Noterde ablan hiçbir şey imzalamadı. Hakan’a boşanacağını söyledi.', 'k6_tulay_bekle'],
    ['Noterde ablan payını Tuncer Yapı’ya sattı; para kendi hesabına yattı.', 'k6_tulay_sat'],
    ['Baran’a İzmir için “Git, dönüş biletini de al” dedin.', 'k6_izmir_git'],
    ['Baran’a kalmasını istediğini söyledin. Kalıyor.', 'k6_izmir_kal'],
    ['Gece yarısı Doğan Bey Antalya’dan geldi: dairesini satıyor.']],
  gorevler: [
    { id: 'd7_hisse', ad: 'Yarım hisse', alt: 'Bir daire satılıyor, bir protokol yırtılmayı bekliyor, bir teyze iki tapuyla kapıdan çıkmak üzere.',
      adimlar: [{ id: 'dogan', ad: 'Doğan Bey’in kararını duy' }, { id: 'protokol', ad: 'Necati Bey’e protokol için yol göster' }, { id: 'abla', ad: 'Ablanla yazış' }, { id: 'mum', ad: 'Karanlıkta sahanlıkta kal' }], gerek: 3,
      odul: { guven: { komsu: +1 }, not: 'Komşular sana daha çok güveniyor.' } }],
  nodes: {
    g7soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Karanlık bir sahanlıkta mumlar yanıyor: bir pirinç şamdan, bir deprem çantası feneri, bir de pastadan kalma, üstünde “3” yazan küçük bir mum.'],
      [N, 'Biri gitar çalıyor, akordu bozuk. Biri gülüyor, biri ağlıyor; karanlıkta hangisinin hangisi olduğu belli değil.'],
      [N, 'Merdivenin üçüncü basamağında iki kişi yan yana oturuyor. Aralarında bir mum var, sonra yok.']],
      next: 'g0' },

    g0: { set: 'apartman', mood: 'apartman', bolum: 'Bölüm 7 · Yarım Hisse', on: ['dogan', 'hayriye'], lines: [
      [N, 'Sabah dokuz. Doğan Bey Hayriye Teyze’nin kapısını çalıyor. Elinde katlanmış lacivert bir pantolon var, naftalin kokuyor.'],
      ['dogan', 'Bunu sen dikmiştin. 1972. Hiç giymedim. Düğünde giyecektim.'],
      ['hayriye', 'Hangi düğün? Bizim düğünümüz olmadı ki Doğan.'],
      [N, 'Teyze pantolonu alıyor, dikişlerine bakıyor. Bir paçanın içinde hâlâ teyzenin teyelleri duruyor.'],
      ['hayriye', 'Çık bahçeye. Sen de gel yavrum. Şahit lazım bu adama.']],
      tepki: [{ satir: 2, secenekler: [{ t: '(gülümse)', y: 0 }, { t: 'Teyze!', y: 0, cevap: 'Ne teyze? Doğru söylüyorum.' }] }],
      next: 'g0b' },

    g0b: { set: 'bahce', mood: 'bahce', on: ['dogan', 'hayriye'], lines: [
      [N, 'Dut ağacının altında Doğan Bey gövdeye eğilip bir yeri gösteriyor. Kabuğun içinde, yıllarla genişlemiş iki harf: D ve H.'],
      ['dogan', '1973’te burada evlenme teklif ettim. Bu ağacın altında. Babası duydu, pencereden bağırdı.'],
      ['hayriye', 'Babam ona “Kalfaya bir kere güvendim, aldandım. Kızımı sana da vermem” dedi. Sonra o öldü, ben de öyle kaldım.'],
      [N, 'Doğan Bey şapkasını çıkarıyor. Saçı bembeyaz, ama ağacın gölgesinde genç görünüyor.'],
      ['dogan', 'Karım sekiz yıl önce öldü. Daireyi hiç satmadım, “belki dönerim” dedim. Şimdi dizlerim yok. Asansörlü bir yer lazım. Tuncay Bey peşin veriyor.']],
      ipucu: 'Doğan Bey bir karar vermeden önce bir şey bekliyor. Belki bir cümle, belki bir isim.',
      tepki: [{ satir: 2, secenekler: [{ t: '(harflere dokun)', y: 0 }, { t: 'Teyze…', y: 1, cevap: 'Sus yavrum. Eski laf.' }] }],
      choices: [
        { t: '“Yeni binada asansör olacak Doğan Bey. Sizin dairenizde.”', to: 'g0c', set: 'dogan_ikna' },
        { t: 'Teyzeye bak: “Sen ne diyorsun teyze?”', to: 'g0c', set: 'dogan_hayriye', guven: { komsu: +1 } },
        { t: 'Bir şey deme. Pantolonun teyelini göster.', to: 'g0c', set: 'dogan_teyel' }] },

    g0c: { set: 'bahce', mood: 'bahce', on: ['dogan', 'hayriye'], lines: [
      ['dogan', 'Olacak mı? Otuz ay mı, elli ay mı? Ben seksen yaşındayım evladım, elli ayım var mı bilmem.', 'dogan_ikna'],
      ['hayriye', 'Ben bir şey demem. Bir kere dedim, elli yıl sürdü. Ama gitme dersem gitmez misin?', 'dogan_hayriye'],
      [N, 'Teyze teyelin ucunu çekiyor. İp kopmadan çıkıyor. “Bitmemiş” diyor. “Hiç bitirmemişim.”', 'dogan_teyel'],
      [N, 'Doğan Bey ikinize de bakıyor. Cebinden telefonunu çıkarıyor; ekranda Tuncay Bey’in numarası var, aramaya hazır.'],
      ['dogan', 'Sen söyle. Bu binada son sözü sen söylüyorsun artık, herkes öyle diyor.'],
      [N, 'Satarsa Tuncer Yapı’nın iki dairesi olacak. Satmazsa imza sayısı değişmeyecek. Bir yolu daha var: daireyi binaya satmak.', 'k5_fikir_koop']],
      ipucu: 'Doğan Bey’in dairesi bir oy. Ona söylediğin, üçte ikinin kimin elinde toplanacağını belirleyecek.',
      choices: [
        { t: '“Satmayın. Yeni binaya dönün. Asansörü biz isteriz.”', to: 'g0t', set: 'k7_dogan_kal', guven: { komsu: +1 }, adim: 'd7_hisse.dogan',
          buyuk: 'Doğan Bey dairesini satmadı. Yeni binaya dönecek.' },
        { t: '“Sizin dizleriniz, sizin kararınız. Satın.”', to: 'g0t', set: 'k7_dogan_sat', adim: 'd7_hisse.dogan',
          buyuk: 'Doğan Bey dairesini Tuncer Yapı’ya sattı. Tuncay Bey’in artık iki oyu var.' },
        { t: '“Binaya satın. Kooperatife. Maliyetine, taksitle.”', to: 'g0t', set: 'k7_dogan_koop', if: 'k5_fikir_koop', guven: { komsu: +1 }, adim: 'd7_hisse.dogan',
          buyuk: 'Doğan Bey dairesini kooperatife bıraktı. Bina ilk kez kendi dairesini aldı.' }] },

    g0t: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'dogan'], lines: [
      [N, 'Doğan Bey telefonu cebine koyuyor. “Dönerim o zaman” diyor. “Hayriye, bana bir pantolon daha dikersin. Bu sefer giyerim.”', 'k7_dogan_kal'],
      [N, 'Doğan Bey numarayı arıyor. “Tuncay Bey, satıyorum” diyor. Teyze ağacın gövdesine bakıyor, harflere.', 'k7_dogan_sat'],
      [N, 'Doğan Bey kahkaha atıyor. “Kooperatif!” diyor. “Antalya’da portakal kooperatifine girmiştim, batmıştı. Bu batmaz.”', 'k7_dogan_koop'],
      [N, 'Öğlen Tuncay Bey binanın önüne siyah arabasıyla geliyor. Elinde bir dosya, dosyanın üstünde bir kalem.'],
      ['tuncay', 'Doğan Abi, kalemi getirdim. Noter yarın, ama ön sözleşmeyi bugün yapalım. Elden kaçmasın.', 'k7_dogan_sat'],
      ['tuncay', 'Doğan Abi, duydum ki fikrin değişmiş. Kimin fikri bu, merak ettim.', 'k7_dogan_kal'],
      ['tuncay', 'Kooperatif mi? Doğan Abi, Antalya’da portakal yetiştirmek gibi değil bu iş. Beton sulanmaz.', 'k7_dogan_koop'],
      [N, 'Tuncay Bey konuşurken gözü sende. Ceketinin önünü ilikliyor.'],
      ['tuncay', 'Sen her şeye bir cevap buluyorsun 5 numara. Bakalım bu binanın bir cevabı var mı.']],
      ipucu: 'Tuncay Bey ilk kez sana açıkça meydan okuyor. Ona nasıl cevap verdiğin binada konuşulacak.',
      choices: [
        { t: '“Binanın cevabı bahçede, akşam yedide. Siz de gelin.”', to: 'g0m', set: 'tuncay_davet_bahce', guven: { komsu: +1 } },
        { t: '“Cevabı İpek Hanım yazacak, Tuncay Bey.”', to: 'g0m', set: 'tuncay_ipek' },
        { t: 'Cevap verme. Doğan Bey’in koluna gir, içeri götür.', to: 'g0m', set: 'tuncay_sus' }] },

    g0m: { set: 'apartman', mood: 'gergin', on: ['tuncay'], lines: [
      [N, 'Tuncay Bey’in arabasının arka koltuğunda yeni binanın maketi duruyor: beyaz köpükten, minicik balkonlu, cam kapılı.'],
      [N, 'Katları sayıyorsun: zemin, bir, iki, üç. Dördüncü kat yok. Çatı terası dümdüz; üstünde iki plastik şezlong.'],
      [N, 'Tuncay Bey bakışını fark etmiyor. Telefonuna bir şey yazıp arabanın kapısına uzanıyor.']],
      soru: 'Maketin çatı katı yok. Ne yapıyorsun?',
      ipucu: 'Bir maket bir sözden daha dürüst olabilir. Kime gösterdiğin önemli.',
      choices: [
        { t: 'Camdan maketin fotoğrafını çek.', to: 'g0h', set: 'v7_maket_foto' },
        { t: '“Çatı katı nerede, Tuncay Bey?”', to: 'g0h', set: 'v7_maket_sor' },
        { t: 'Bir şey deme.', to: 'g0h', set: 'v7_maket_sus' }] },

    g0h: { set: 'bahce', mood: 'bahce', on: ['hayriye'], lines: [
      [N, 'Fotoğrafı İpek’e atıyorsun. Cevap bir dakikada geliyor: “Projede yedi daire yazıyor. Makette altı. İlginç.”', 'v7_maket_foto'],
      [N, 'Tuncay Bey maketin üstüne ceketini atıyor. “Maket maket işte” diyor. “Çatıyı sonra koyarlar.” Gülümsemesi bu sefer de gecikiyor.', 'v7_maket_sor'],
      [N, 'Arka camın ardında maketin iki plastik şezlongu sallanıyor.', 'v7_maket_sus'],
      [N, 'Tuncay Bey gülümsüyor, gecikmeden. “Gelirim” diyor. “Ben her davete gelirim.” Sonra arabasına binip gidiyor.', 'tuncay_davet_bahce'],
      [N, 'Tuncay Bey’in yüzü bir an geriliyor. “İpek Hanım’a selam” diyor, arabanın kapısını biraz sert kapatıyor.', 'tuncay_ipek'],
      [N, 'Doğan Bey’in koluna giriyorsun. Arkanızdan Tuncay Bey’in arabasının motoru çalışıyor ama araba bir süre gitmiyor.', 'tuncay_sus'],
      [N, 'Öğle sonrası teyzeyi bahçede, dut ağacının altında yalnız buluyorsun. Pantolonu dizine sermiş, teyelleri tek tek söküyor.'],
      ['hayriye', 'Elli yıl yavrum. Elli yıl bir teyel. Ben bunu hiç bitirmedim, o da hiç giymedi. İkimiz de bekledik, ne beklediğimizi bilmeden.'],
      ['hayriye', 'Şimdi bitireceğim. Seksen bir yaşında bir pantolon bitireceğim. Gülme.']],
      ipucu: 'Teyze elli yıllık bir işi bitirmek üzere. Ona eşlik etmen, kendi bitiremediklerini de hatırlatabilir.',
      choices: [
        { t: 'Yanına otur, iğneye iplik geçir.', to: 'g1', set: 'teyel_yardim', guven: { komsu: +1 } },
        { t: '“Gülmüyorum teyze. Annem de takvimi hiç bitirmedi.”', to: 'g1', set: 'teyel_anne' },
        { t: '“Doğan Bey’e söyleyeyim mi?”', to: 'g1', set: 'teyel_dogan' }] },

    g1: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek'], lines: [
      [N, 'İğneye ipliği geçiriyorsun, teyze dikmeye başlıyor. Bir saat boyunca ikiniz de konuşmuyorsunuz; dut yaprakları omzunuza düşüyor.', 'teyel_yardim'],
      [N, 'Teyze başını kaldırıyor. “Takvim bitmez yavrum” diyor. “Takvim yaşanır. Pantolon biter.” Sonra dikmeye devam ediyor.', 'teyel_anne'],
      [N, 'Teyze iğneyi havada tutuyor. “Söyleme” diyor. “Giydiğinde görsün.”', 'teyel_dogan'],
      [N, 'Öğleden sonra İpek’in bürosundasın. Tazminat ayaklarının dibinde, İpek tahtaya üç sütun çiziyor.'],
      ['ipek', 'Bir: Ayaz Yapı. Kurtuluş’ta iki bina yaptılar, ikisi de zamanında bitti. Teminat mektubu veriyorlar. Sahibi Tuncay’ın eski çırağıymış, ilginç.'],
      ['ipek', 'İki: kooperatif. Bina kendi müteahhidini tutar, götürü bedelle, krediyle. Zor ama sizin olur. Bir de mühendis lazım.'],
      ['ipek', 'Üç: Tuncay’a altıncı versiyonu yazdırırız. Teminat, ceza, net, süre yıkımdan. Kabul ederse.'],
      [N, 'İpek kalemin kapağını kapatıyor. Babasının fotoğrafı arkasında, yarım binanın önünde.']],
      ipucu: 'Üç yol var. Bugün hangisini araştırdığın, bahçede kimin elinin kalkacağını etkileyebilir.',
      choices: [
        { t: '“Ayaz Yapı’yla bir görüşme ayarla.”', to: 'g1b', set: 'ikinci_teklif' },
        { t: '“Kooperatifin kredisini araştıralım.”', to: 'g1b', set: 'kooperatif_arastir' },
        { t: '“Tuncay Bey’e altıncı versiyonu gönder.”', to: 'g1b', set: 'v6_pazarlik' }] },

    g1b: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek'], lines: [
      ['ipek', 'Ayaz Bey’i arıyorum. Kasketli bir adamdır, termosla gelir. Kahvesini kimseye vermez.', 'ikinci_teklif'],
      [N, 'İpek hoparlörü açıyor. Ayaz Bey’in sesi kalın, yavaş: “Tuncay ağabeyin binası mı? Ben ona çıraklık ettim. Teminat veririm, ama onun binasını çalmam. Önce o çekilsin.”', 'ikinci_teklif'],
      ['ipek', 'Banka belgeler ister. Çok belge. Necati Bey’in oğlu bankacıymış, değil mi? Lokantadan önce.', 'kooperatif_arastir'],
      [N, 'İpek bankanın formunu ekrana açıyor. On dört belge. Altında küçük bir not: “Kooperatif üyelerinin üçte ikisi imzalamalıdır.”', 'kooperatif_arastir'],
      ['ipek', 'Gönderiyorum. Cevabı ben tahmin edeyim: “Tabii, tabii.” Sonra hiçbir şey.', 'v6_pazarlik'],
      [N, 'Yirmi dakika sonra Tuncer Yapı’dan bir cevap geliyor, Pınar Hanım imzalı: “Değerlendirmeye alınmıştır.” İpek “Tabii, tabii” diye okuyor.', 'v6_pazarlik']],
      next: 'g1b_t' },

    g1b_t: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek'], lines: [
      ['ipek', 'Bak, bu yolların hepsi sonunda aynı yere çıkıyor: bahçeye. Üçte ikiyi bahçede toplarsınız. Ben bahçeye gelemem, Tazminat tırmalar.'],
      [N, 'Tazminat adını duyunca kuyruğunu sallıyor. İpek dosyayı kapatıyor.']],
      ipucu: 'İpek sana bir yol haritası çizdi. Neyi alıp götürdüğün, bahçede elinde ne olacağını belirler.',
      tepki: [{ satir: 0, secenekler: [{ t: 'Bahçe mi?', y: 0, cevap: 'Bahçe. Dut ağacının altında karar verilir, bunu sen öğrettin bana.' }, { t: '(not al)', y: 0 }] }],
      next: 'g1c' },

    g1c: { set: 'apartman', mood: 'apartman', on: ['dogan'], lines: [
      [N, 'Binaya döndüğünde Doğan Bey kapı kapı portakal dağıtıyor. Her kapıya üç tane, Necati Bey’inkine beş; “Tansiyona iyi gelir” diyor.'],
      [N, 'Senin kapında duruyor, şapkasını çıkarıyor. Filenin dibinde bir avuç portakal kalmış.'],
      ['dogan', 'Annen her şubat bunlardan reçel yapardı. Kabuklu, acımsı. Bir kavanoz da Antalya’ya yollardı. Tarifini bilir misin?'],
      [N, 'Mutfaktaki takvimin şubat sayfası aklına geliyor; annenin yazısıyla küçük notlar vardı.']],
      soru: 'Doğan Bey annenin reçelini soruyor. Ne diyorsun?',
      ipucu: 'Annenin takviminde her komşunun bir satırı var. Birini açmak bir kapı açmak gibi.',
      choices: [
        { t: 'Takvimin şubat sayfasını aç, ona oku.', to: 'g1d', set: 'v7_recete_bul' },
        { t: '“Bilmiyorum Doğan Bey. Hiç sormadım.”', to: 'g1d', set: 'v7_recete_bilmem' },
        { t: '“Bilmiyorum. Ama birlikte deneriz.”', to: 'g1d', set: 'v7_recete_birlikte' }] },

    g1d: { set: 'apartman', mood: 'apartman', on: ['dogan'], lines: [
      [N, 'Şubatın ilk kutusunda annenin yazısı: “Doğan — reçel. Kabuğu bir gece suda beklet. Şekeri Hayriye’den al, onunki iyi.” Doğan Bey okurken gözlüğünü iki kez siliyor.', 'v7_recete_bul'],
      [N, 'Doğan Bey başını sallıyor. “Ben de sormadım” diyor. “Kırk yıl yedim, bir kere sormadım.” Kalan portakalları kucağına bırakıyor.', 'v7_recete_bilmem'],
      ['dogan', 'Deneriz! Yarın. Ben kabuğu soyarım, sen karıştırırsın. Hayriye de kusur bulur, tamam olur.', 'v7_recete_birlikte']],
      next: 'g2' },

    g2: { set: 'apartman', mood: 'gergin', on: ['necati'], lines: [
      [N, 'Akşam merdivende Necati Bey’in sesini duyuyorsun. Kapısı aralık, telefonla konuşuyor; sesi titriyor ama yüksek.'],
      ['necati', 'Protokolü yırtıyorum Tuncay Bey. Dükkân istemiyorum. Bu binaya bir daha yüzüm yere bakarak çıkmayacağım.'],
      [N, 'Hoparlör açık. Tuncay Bey’in sesi sakin: “Peki Necati Abi. Oğlunun borcunu kim öder?”'],
      [N, 'Necati Bey telefonu kapatıyor. Kapıyı açıp seni görüyor. Elinde tek sayfalık protokol var.'],
      ['necati', 'Bir tek sana sorabilirim. Bana sırtını döndüğün gün de haklıydın.', 'k3_necati_birak'],
      ['necati', 'Sen bana el uzatmıştın. Şimdi ne yapayım bununla?', 'k3_necati_yardim']],
      ipucu: 'Bu sayfa hem Necati Bey’in utancı hem Tuncay Bey’in kozu. Onunla ne yapılacağını bugün sen söylüyorsun.',
      choices: [
        { t: '“Yırtın. Herkesin önünde. Borç için başka yol buluruz.”', to: 'g3', set: 'k7_protokol_yirt', guven: { komsu: +1 }, adim: 'd7_hisse.protokol',
          buyuk: 'Necati Bey protokolü yırttı. Parçaları Yönetim Defteri’nin arasında.' },
        { t: '“Yırtmayın. Saklayın. Tuncay Bey’e karşı elimizde koz olsun.”', to: 'g3', set: 'k7_protokol_koz', adim: 'd7_hisse.protokol',
          buyuk: 'Protokol yırtılmadı. Tuncay Bey’e karşı elinizde bir koz var, Necati Bey’in elinde de bir yük.' },
        { t: '“Dükkân binanın olsun. Kirası aidata gitsin, bir kısmı da sizin borcunuza.”', to: 'g3', set: 'k7_protokol_ortak', guven: { komsu: +1 }, adim: 'd7_hisse.protokol',
          buyuk: 'Dükkânı binaya verdiniz. Kirası herkesin, borcun bir kısmı da.' }] },

    g3: { set: 'apartman', mood: 'apartman', on: ['necati', 'gulsen', 'haldun'], lines: [
      [N, 'Necati Bey sayfayı sahanlıkta, Gülşen’in kapısının önünde dörde yırtıyor. Parçaları Yönetim Defteri’nin arasına koyuyor. “Hatıra” diyor.', 'k7_protokol_yirt'],
      [N, 'Necati Bey sayfayı katlayıp defterin kapağının iç cebine sokuyor. Eli bir süre cebin üstünde kalıyor.', 'k7_protokol_koz'],
      [N, 'Necati Bey sayfanın arkasına kendi el yazısıyla yazıyor: “Dükkân binanındır.” İmzalayıp sana uzatıyor: “Şahit ol.”', 'k7_protokol_ortak'],
      [N, 'Gülşen kapısını açmış, her şeyi duymuş. Arkasında Haldun, iki elinde çay.'],
      ['gulsen', 'Necati Bey. Ben de bir şey söyleyeyim madem itiraf gecesi. Haldun’un yarısını ben alıyorum. Taksitle. Balkon benim.', 'k3_haldun_soyle'],
      ['haldun', 'Balkon onun. Ben sigaramı merdivende içerim. Plaka parasını da başka yerden bulacağım.', 'k3_haldun_soyle'],
      ['gulsen', 'Haldun yarısını Tuncay’a satacakmış. Ben de aynı gün bütün yarımı satarım, kim kime satıyor görsün.', 'k3_haldun_sakla'],
      ['haldun', 'Satmayacağım dedim Gülşen. Daha konuşmadık.', 'k3_haldun_sakla']],
      ipucu: '4 numara bir karar vermek üzere. Senin sözün iki yarıyı bir oy yapabilir.',
      choices: [
        { t: '“Bir daire, bir oy, iki kapı. Bunu İpek’e yazdıralım.”', to: 'g4', set: 'cift_tek_ev', guven: { komsu: +1 } },
        { t: '“Siz kararınızı verin, ben şahit olurum.”', to: 'g4', set: 'cift_sahit' },
        { t: 'Haldun’un elinden bir çay al.', to: 'g4', set: 'cift_cay' }] },

    g4: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Gülşen sana sarılıyor, saçı bugün kızıl. Haldun “İki kapı” diye tekrar ediyor, sevinçle değil ama korkmadan.', 'cift_tek_ev'],
      [N, 'Gülşen ile Haldun birbirine bakıyor. “Şahit” diyor Gülşen. “Nikâh gibi.” Haldun öksürüyor.', 'cift_sahit'],
      [N, 'Çayı alıyorsun. Haldun boşta kalan eliyle Gülşen’in omzuna dokunuyor; Gülşen omzunu çekmiyor.', 'cift_cay'],
      [N, 'Merdivenden inerken Necati Bey’in kapısında genç bir adam görüyorsun: takım elbiseli, yorgun, elinde bir poşet ilaç.']],
      next: 'g4s' },

    g4s: { set: 'apartman', mood: 'apartman', on: ['necati'], lines: [
      ['necati', 'Oğlum Serkan. Serkan, bu 5 numara. Saadet Hanım’ın evladı.'],
      [N, 'Serkan elini uzatıyor. Lokantadan önce on yıl bankada çalışmış; şimdi bir başka bankada, yeniden gişede.'],
      [N, 'Babasına bakıp sana dönüyor, sesini alçaltıyor: “Babam her şeyi anlattı. Protokolü de, kefaleti de. Ben bilmiyordum. Utanıyorum.”'],
      ['necati', 'Utanacak bir şey yok oğlum. Ben söylemedim. Sen sormadın. Aile böyle bir şey işte.'],
      [N, 'Serkan poşetteki ilaçları babasının eline veriyor. Tansiyon ilacı, iki kutu.']],
      ipucu: 'Serkan bankacı ve borcu kendi omzuna almak istiyor. Ondan ne istediğin, bu binanın kâğıt işlerinin kimde olacağını belirleyebilir.',
      choices: [
        { t: '“Bir gün banka evrakı lazım olursa bize yardım eder misin Serkan?”', to: 'g4t', set: 'serkan_yardim', guven: { komsu: +1 } },
        { t: '“Babanın tansiyonunu ayın on beşinde ben ölçüyorum. Sen de gel.”', to: 'g4t', set: 'serkan_tansiyon', guven: { komsu: +1 } },
        { t: 'Bir şey söyleme. Başınla selam verip yukarı çık.', to: 'g4t', set: 'serkan_selam' }] },

    g4t: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Serkan gülümsüyor. “Kâğıt benim işim” diyor. “Lokantada beceremedim, kâğıtta beceririm.” Numarasını telefonuna kaydediyor.', 'serkan_yardim'],
      [N, 'Serkan babasına bakıyor. “On beşinde” diye tekrar ediyor. Necati Bey’in gözleri doluyor, gözlüğünü çıkarıp siliyor.', 'serkan_tansiyon'],
      [N, 'Yukarı çıkarken arkandan Necati Bey’in sesi geliyor: “Gir oğlum, gir. Çay koyayım.”', 'serkan_selam'],
      [N, 'Eve döndüğünde telefonun titriyor. Ablan yazıyor; uzun mesajlar, numaralı.']],
      next: 'g7abla' },

    g7abla: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Ablanın mesajları birbiri ardına geliyor. Her birinin başında bir numara var, her zamanki gibi.']],
      ipucu: 'Ablan bir şey anlatıyor ama asıl sormak istediği sonda. Onu sonuna kadar dinle.',
      oyun: { tur: 'sohbet', kim: 'tulay', soru: 'Ablan yazıyor.', akis: [
        ['tulay', '1. Hakan avukat tuttu. Evin dörtte birini istiyor.'],
        ['tulay', '2. Sezin Hanım güldü. Miras kişisel maldır dedi. Annemin evi Hakan’ın olamaz.'],
        { secenek: [
          { t: 'Annemin evi bizim abla. Kimse alamaz.', y: 1, cevap: [['tulay', 'Biliyorum. Ama birinin yazması lazımdı.']] },
          { t: 'Hakan neyi alıyor peki?', y: 0, cevap: [['tulay', 'Televizyonu. Bir de lazer metreyi. Gülsem mi ağlasam mı bilemedim.']] },
          { t: 'Avukatın iyi ama.', y: 0, cevap: [['tulay', 'İyi. Pahalı ama iyi.']] }] },
        ['tulay', '3. Cumartesi geliyorum. Makineyi alacağım.', 'k6_tulay_sana'],
        ['tulay', '3. Pay hâlâ ikimizin. Satmayacağım. Bir yere gitmiyorum.', 'k6_tulay_bekle'],
        ['tulay', '3. Para hesabımda. İlk defa benim. Ama bir şey eksik gibi.', 'k6_tulay_sat'],
        ['tulay', '4. Bir şey soracağım. Gülme.'],
        ['tulay', 'Yeni binada bir oda bana kalır mı? Arada gelirim diye.'],
        { secenek: [
          { t: 'Bir oda değil abla. Yarısı senin. Hep senindi.', y: 1, sonuc: 'iyi', cevap: [['tulay', 'Tamam. Tablo yapmayacağım bunun için.']] },
          { t: 'Çekyat hazır, her zaman.', y: 1, sonuc: 'iyi', cevap: [['tulay', 'Çekyat yeter. Şimdilik.']] },
          { t: 'Bakarız abla.', y: -1, sonuc: 'kotu', cevap: [['tulay', 'Peki.']] }] }],
        sonucMetni: { iyi: 'Ablan bir kalp gönderiyor. Bunu ondan ilk kez görüyorsun.', kotu: 'Ablan “Peki.” yazıp çevrimdışı oluyor. Noktalı.', orta: 'Ablan bir süre yazıyor, siliyor, sonunda yalnızca “İyi geceler” diyor.' } },
      choices: [
        { t: 'Ablana bir oda değil, yarı ev olduğunu söyledin.', to: 'g5', sonuc: 'iyi', set: 'abla_oda', guven: { tulay: +1 }, adim: 'd7_hisse.abla' },
        { t: 'Ablanla yazıştın.', to: 'g5', set: 'abla_yazisma' }] },

    g5: { set: 'apartman', mood: 'gece', on: ['hayriye', 'necati', 'dogan', 'gulsen', 'haldun'], lines: [
      [N, 'Gece dokuzda ışıklar sönüyor. Sokaktaki trafo patlamış; bütün Feriköy karanlıkta.'],
      [N, 'Birer birer kapılar açılıyor. Teyze pirinç şamdanını, Necati Bey deprem çantasından bir feneri, Haldun bir termos çay getiriyor.'],
      [N, 'Sen mutfak çekmecesinde tek bir mum buluyorsun: üstünde “3” yazan, pastadan kalma bir mum. Üç yaşını bu merdivende üflemişsin; annen anlatırdı.'],
      [N, '2 numaranın kapısı açılıyor. Gözlüklü öğrenci kız elinde kalın bir anatomi kitabıyla sahanlığa çıkıyor: “Sabah sınavım var. Kimsede ışık var mı?”']],
      soru: 'Öğrencinin ışığa ihtiyacı var. Ne yapıyorsun?',
      ipucu: 'Karanlıkta bir mum az şey değil. Kime verdiğin, sabah kapında ne bulacağını belirler.',
      choices: [
        { t: '“3” yazan mumu ona ver.', to: 'g5c', set: 'v7_mum_ver' },
        { t: '“Merdivene gelin, şamdanın dibinde çalışın.”', to: 'g5c', set: 'v7_mum_merdiven' },
        { t: 'Necati Bey’in fenerini göster: “O sizde kalsın.”', to: 'g5c', set: 'v7_mum_fener' }] },

    g5c: { set: 'apartman', mood: 'gece', on: ['hayriye', 'necati', 'dogan', 'gulsen', 'haldun'], lines: [
      [N, 'Kız mumu iki eliyle alıyor, “Üç yaş” diye okuyup gülüyor. Kapısına dönerken alevi eliyle rüzgârdan koruyor.', 'v7_mum_ver'],
      [N, 'Üç öğrenci kitaplarıyla merdivene oturuyor. Teyze şamdanını biraz onlara doğru itiyor. “Okuyun bakalım” diyor. “Doktor lazım bu binaya.”', 'v7_mum_merdiven'],
      [N, 'Necati Bey fenerini öğrenciye uzatıyor, sonra birden geri çekip pilini kontrol ediyor. “Yüzde kırk” diyor. “Sabaha yeter.” Sonra yine uzatıyor.', 'v7_mum_fener'],
      [N, 'Doğan Bey valizinden bir gitar çıkarıyor. Akordu bozuk ama kimse söylemiyor.'],
      [N, 'Akort ederken “Yarın reçel kaynatıyoruz, 5 numarayla” diye duyuruyor. Teyze “Şekeri benden alın” diyor, hiç düşünmeden.', 'v7_recete_birlikte'],
      [N, 'Akort ederken teyzeye dönüyor: “Saadet senin şekerini istermiş reçele.” Teyze “Bilirim” diyor. “Hep benimkini isterdi.”', 'v7_recete_bul'],
      ['gulsen', 'Bir oyun oynayalım. Herkes söylesin: bu binada en çok neyi özleyeceksin?'],
      ['hayriye', 'Ben merdivenin üçüncü basamağını. Necati’nin bütçesini. Herkes ona basmamaya çalışırdı, ben basardım.'],
      [N, 'Herkes sana dönüyor. Mumun alevi titriyor.']],
      sure: 10,
      ipucu: 'Karanlıkta söylediğin şeyi bu insanlar uzun süre hatırlayacak.',
      choices: [
        { t: '“Annemin mutfağını. Perşembe kahvelerini.”', to: 'g5b', set: 'ozlem_mutfak', guven: { komsu: +1 }, adim: 'd7_hisse.mum' },
        { t: '“Bu merdiveni. Herkesin birbirine denk geldiği yeri.”', to: 'g5b', set: 'ozlem_merdiven', guven: { baran: +1 }, adim: 'd7_hisse.mum' },
        { t: '“Sizi. Hepinizi. Dokuzdaki kavgayı bile.”', to: 'g5b', set: 'ozlem_komsu', guven: { komsu: +1 }, adim: 'd7_hisse.mum' },
        { t: 'Bir şey söyleyemiyorsun. Mumu üflüyorsun.', to: 'g5b', set: 'ozlem_sus', varsayilan: true }] },

    g5b: { set: 'apartman', mood: 'gece', on: ['hayriye', 'gulsen', 'necati', 'dogan'], lines: [
      [N, 'Teyze başını sallıyor. “Perşembe” diyor. “Annen kahveyi az şekerli içerdi. Ben bilerek orta yapardım, kızsın diye.”', 'ozlem_mutfak'],
      [N, 'Gülşen gülüyor: “Merdiven mi? Merdiveni mi özleyeceksin, merdivende biriyle karşılaşmayı mı?” Kimse cevap vermiyor; herkes yukarı bakıyor.', 'ozlem_merdiven'],
      [N, 'Haldun termosun kapağını kaldırıyor: “Dokuzdaki kavgaya!” Gülşen onunkine bardağını tokuşturuyor.', 'ozlem_komsu'],
      [N, 'Mum sönüyor. Karanlıkta kimse bir şey demiyor, sonra teyze elini dizine koyuyor.', 'ozlem_sus']],
      next: 'g5b_t' },

    g5b_t: { set: 'apartman', mood: 'gece', on: ['hayriye', 'gulsen', 'necati', 'dogan'], lines: [
      ['necati', 'Ben defteri özleyeceğim. Yirmi sekiz yıl. Her kuruş orada. Bir de… neyse.'],
      ['dogan', 'Ben bu gitarı burada öğrendim. Altmış dokuzda. Hayriye’nin penceresinin altında, yanlış akorla.'],
      ['haldun', 'Ben dokuzdaki kavgayı. Gerçekten. Bir de onda barışmayı.'],
      [N, 'Gülşen bir şey demiyor. Haldun’un termosunun kapağından bir yudum alıp geri veriyor.'],
      [N, 'Yukarıdan, çatı katından ayak sesleri iniyor. Pastanede de elektrik yokmuş; Baran erken dönmüş.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Bir de ne?', y: 1, cevap: 'Bir de Fatma’nın bu merdivende beni beklemesini. Neyse dedim ya.' }, { t: '(sus)', y: 0 }] }],
      next: 'g6' },

    g6: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Herkes kapısına dağıldıktan sonra merdivenin üçüncü basamağında Baran’la yan yana kalıyorsunuz. Aranızda pirinç şamdandan kalma tek bir mum var.'],
      ['baran', 'Bilet aldım. İzmir, binayı boşalttığımız hafta. Dönüşü açık.', 'k6_izmir_git'],
      ['baran', 'Ustama kalıyorum dedim. Adam ağladı, inanır mısın. Arşak Usta da ağlarmış meğer.', 'k6_izmir_kal']],
      next: 'g6_t' },

    g6_t: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Merdivenin ışığı da sönük, sokak lambası da. Yalnızca mumun alevi ikinizin yüzünü aydınlatıyor.'],
      ['baran', 'Yedi basamak çizmiştim ya cama. Bu üçüncüsü. Necati’nin bütçesi.'],
      [N, 'Baran mumun alevine bakıyor, sonra sana. Uzun bir süre.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Biliyorum.', y: 1, cevap: 'Biliyorsun. Hep biliyorsun.' }, { t: '(mumu düzelt)', y: 0 }] }],
      ipucu: 'Bu karanlıkta, bu basamakta ne yaptığın, aranızdaki şeyin adını koyacak.',
      choices: [
        { t: 'Mumu üfle.', to: 'g6b', set: 'opucuk', guven: { baran: +1 } },
        { t: 'Elini basamakta onun eline doğru kaydır.', to: 'g6b', set: 'el_ele', guven: { baran: +1 } },
        { t: '“Elektrik gelirse ikimiz de rezil oluruz.”', to: 'g6b', set: 'karanlik_espri' }] },

    g6b: { set: 'apartman', mood: 'gece', on: ['baran', 'hayriye'], lines: [
      [N, 'Mum sönüyor. Karanlıkta Baran’ın nefesi yaklaşıyor; dudakları dudaklarına değiyor, kısa, emin. Sonra ikiniz de gülüyorsunuz.', 'opucuk'],
      [N, 'Elin onun elinin üstünde. Baran parmaklarını çevirip avucunu avucuna koyuyor. Mum sonuna kadar yanıyor.', 'el_ele'],
      [N, 'Baran kahkaha atıyor; sesi merdiven boşluğunda yankılanıyor. Aşağıdan teyze “Uyuyoruz burada!” diye bağırıyor.', 'karanlik_espri'],
      [N, 'Teyzenin kapısının altından ışık sızıyor; şamdanını geri almış. Kapıyı aralayıp seni çağırıyor: “Bir dakika gel yavrum. Tek.”'],
      [N, 'Teyzenin masasında el yazısıyla bir mektup var. Altında Tuncay Bey’in imzası.'],
      ['hayriye', 'Oku. Sesli oku.'],
      [N, 'Okuyorsun: “İki oyunuzla imzalayın. Yeni binadaki yedi numaranın tapusunu Baran’ın adına yaparım. Nevin’in hatırına.”'],
      [N, 'Öğlen arabadaki maket aklına geliyor: dört kat, altı daire, çatıda iki şezlong. Yedi numara nerede olacak?', 'v7_maket_foto'],
      [N, 'Öğlen arabadaki maket aklına geliyor. “Çatıyı sonra koyarlar” demişti. Yedi numara o çatıda olacak.', 'v7_maket_sor'],
      ['hayriye', 'Ne diyorsun? Annen olsa ne derdi?']],
      ipucu: 'Tuncay Bey teyzeye Baran’ı teklif ediyor. Senin cevabın teyzenin yarın sabah hangi kapıyı çalacağını etkileyebilir.',
      choices: [
        { t: '“Kabul etme teyze. Baran’ı pazarlığa koyuyor.”', to: 'g7', set: 'hayriye_ret_de', guven: { komsu: +1 } },
        { t: '“Baran’a sor. Onun tapusu, onun kararı.”', to: 'g7', set: 'hayriye_baran_sor', guven: { baran: +1 } },
        { t: '“Sen bilirsin teyze. Bir kere, doğru kullan dedin.”', to: 'g7', set: 'hayriye_sen_bil' }] },

    g7: { set: 'ev', mood: 'gece', on: [], lines: [
      ['hayriye', 'Pazarlık. Evet. Cevat da babama pazarlık yapmıştı, benim gelinliğimle. Neyse. Bana ne.', 'hayriye_ret_de'],
      ['hayriye', 'Ona sorarsam “hayır” der. Sormazsam ben ne derim, bilmiyorum.', 'hayriye_baran_sor'],
      [N, 'Teyze mektubu katlayıp önlüğünün cebine koyuyor. “Doğru” diyor. “Bir kere.”', 'hayriye_sen_bil'],
      [N, 'Eve döndüğünde telefonun titriyor. Gülşen ana gruba yazmış; belli ki gizli grupla karıştırmış.'],
      [N, 'Mesaj şu: “Tuncay’ı bu hafta bitiriyoruz arkadaşlar. Kimse bir şey sızdırmasın, özellikle Necati.”'],
      [N, 'Tuncay Bey de grupta. Mesajın altında “görüldü” yazıyor, dokuz kişi. Tuncay Bey bir şey yazmıyor.'],
      [N, 'Necati Bey yazıyor: “Ben sızdırmam. Artık.”', 'k7_protokol_yirt'],
      [N, 'Necati Bey yazıyor: “Ben sızdırmam. Artık.”', 'k7_protokol_ortak'],
      [N, 'Necati Bey hiçbir şey yazmıyor. Çevrimiçi, ama yazmıyor.', 'k7_protokol_koz'],
      [N, 'Bir dakika sonra Tuncay Bey tek bir kelime yazıyor: “Görüldü.” Sonra gruptan çıkmıyor.']],
      ipucu: 'Gülşen bir mesajı yanlış yere attı. Senin ilk cevabın ya onu kurtaracak ya gülünç duruma düşürecek.',
      choices: [
        { t: 'Gruba yaz: “Gülşen Abla saç boyası diyor arkadaşlar, Tuncay diye bir renk var.”', to: 'g8', set: 'yanlis_grup_espri' },
        { t: 'Gruba yaz: “Evet. Bu hafta bitiriyoruz. Tuncay Bey, siz de okuyun.”', to: 'g8', set: 'yanlis_grup_sahiplen', guven: { komsu: +1 } },
        { t: 'Gülşen’e özelden yaz: “Sil abla, çabuk.”', to: 'g8', set: 'yanlis_grup_sil' }] },

    g8: { set: 'apartman', mood: 'safak', on: ['baran'], son: true, lines: [
      [N, 'Grupta bir sessizlik. Sonra Doğan Bey büyük harflerle gülüyor: “HAHAHA TUNCAY RENGİ.” Tuncay Bey başka bir şey yazmıyor.', 'yanlis_grup_espri'],
      [N, 'Mesajın altına başparmaklar diziliyor: Haldun, Necati Bey, öğrencilerden biri. Tuncay Bey çevrimdışı oluyor.', 'yanlis_grup_sahiplen'],
      [N, 'Gülşen siliyor, ama dokuz kişi görmüş. Sana özelden yazıyor: “Ben bir salağım.” Sonra: “Ama doğru söyledim.”', 'yanlis_grup_sil'],
      [N, 'Sabah 06.05. Merdivenden inerken teyzenin kapısında bir not görüyorsun. Kâğıda kurşun kalemle, iri harflerle yazılmış.'],
      [N, '“Tuncay Bey’le görüşmeye gittim. Tapularımı da aldım, ikisini. Muhtar’a mama verin. Akşam dönerim. Belki. H.”'],
      [N, 'Notu iki kez okuyorsun. “Belki” kelimesinin altı çizilmiş, sonra silinmeye çalışılmış.'],
      [N, 'Muhtar kapının önünde oturuyor, mama kabının yanında. Kap boş; teyze mamayı koymayı ilk kez unutmuş.'],
      [N, 'Kendi kapının altında da bir not buluyorsun: “Mum için teşekkürler. Sınav dokuzda. 2 numara.” Notun yanında yarısı yanmış “3” mumu.', 'v7_mum_ver'],
      [N, 'Merdivende unutulmuş bir anatomi kitabı duruyor. İlk sayfasına biri kurşun kalemle “Merdiven Kütüphanesi” yazmış.', 'v7_mum_merdiven'],
      [N, 'Merdivenin başında Baran duruyor, elinde telefon. Ekranda bir isim: “Tuncay Tuncer.” Son arama on yıl önce.'],
      ['baran', 'Teyzem babama gitmiş. Tek başına. Ben de gidiyorum. Ama önce onu arayacağım. On yıl sonra.']],
      gelecek: 'Baran on yıl sonra babasını arıyor. Telefon ikinci çalışta açılıyor.' }
  }
};
