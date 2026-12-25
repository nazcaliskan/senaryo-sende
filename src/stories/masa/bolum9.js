import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Bölüm 9: "Boş Çerçeve"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/MASA_KANON.md
// Törenden bir gün önce. Kuzguncuk'ta boş çerçeve; Toprak'ın İzmir uçağı sabah yedide. Teyzenin masa planı ve "Martı" masası.
// Akşam sahil yolundaki kafede "Kadrajın Arkası" sergisi: duvarda Deniz'in nişan karesi iki açıdan, otoportre anı, galerici.
// Saadet Hanım'ın kapaklı telefonu yere düşer: kamera camı sol üstten çapraz çatlak, üstünde sararmış bant. Şükran Hanım bahsi
// kaybettiğini kabul eder. Gece yüzükler kaybolur; yerlerinde menekşe kokulu bir peçete: "Yüzükler bende. N."
// Mekânlar: kuzguncuk (stüdyo), apartman (Nermin Teyze'nin evi), kafe (gece, sergi), sokak (gece).
// Okunan önceki bayraklar: k8_gemi_*, k8_iskele_*, k6_toprak_*, k6_yuzuk_*, k7_defter_al, k5_bahis_*, k2_ceren_inkar.
// Büyük kararlar: k9_oto_sen / k9_oto_ayna / k9_oto_bos (z4), k9_tel_sor / k9_tel_sus / k9_tel_deniz (z5).
// Sonraki bölümün okuduğu küçük bayrak: izmir_git. Delil: bantli_lens (z5 düğümü, her yolda).
// Mini oyunlar: m9sira tören programı (sıra) · m9ara sergi duvarı (ara).
// Genişletme (2026-12, yalnızca bayrak): g9pasta pastacı “Ezgi & Deniz” yazmış (g9_pasta_duzelt / _kazi / _birak -> z1, z2)
//   · g9ceren sahil yolunda Ceren ve bilezik (g9_bilezik_at / _sakla / _cekmece -> z9).

export const cast = {};

const G = 'gece';

export const bolum9 = {
  start: 'm9soguk',
  onceki: [
    ['Teyzen iskelede Martı Hesabı’yla buluştu. Tören geri geldi.'],
    ['Deniz’e gemiye binmesini söyledin; sözleşmeyi imzaladı.', 'k8_gemi_git'],
    ['Deniz’e kalmasını söyledin.', 'k8_gemi_kal'],
    ['Deniz sözleşmeyi bir şartla imzaladı: son karar törenden sonra.', 'k8_gemi_sart'],
    ['Teyzenin buluşmasını gizlice izledin; teyzen seni gördü.', 'k8_iskele_izle'],
    ['Teyzeni iskeleye yalnız bıraktın; Şükran Hanım’la bankta bekledin.', 'k8_iskele_saygi']],
  gorevler: [
    { id: 'm9_cerceve', ad: 'Törenden bir gün önce', alt: 'Bir uçak, bir masa planı, bir sergi, boş bir çerçeve. Bir de bir telefon.',
      adimlar: [{ id: 'izmir', ad: 'Toprak’ın uçağına karar ver' }, { id: 'plan', ad: 'Tören programını kur' }, { id: 'sergi', ad: 'Sergi duvarına bak' },
        { id: 'oto', ad: 'Otoportre anı' }, { id: 'tel', ad: 'Düşen telefon' }], gerek: 3,
      odul: { guven: { toprak: +1 }, not: 'Toprak bunu fark etti · ipucu: yarın gece salonda doğru kişiyi göstermek için bir çatlak yeter.' } }],
  nodes: {
    m9soguk: { set: 'kuzguncuk', soguk: true, lines: [
      [N, 'Bir duvarda ceviz rengi, boş bir çerçeve. Önünde bir tabure.'],
      [N, 'Bir makine sayıyor; kırmızı ışığı her saniye yanıp sönüyor. Yedi, sekiz, dokuz.'],
      [N, 'Dokuzda biri kalkıyor. Ya da bu sefer kalkmıyor.']],
      next: 'z0' },

    z0: { set: 'kuzguncuk', bolum: 'Bölüm 9 · Boş Çerçeve', on: ['toprak'], tepki: [{ satir: 1, secenekler: [{ t: 'Onuncu saniye gelir.', y: 1, cevap: 'Gelir. Ben gitmeden gelirse.' }, { t: '(çerçeveye bak)', y: 0 }] }], soru: 'Toprak sabah İzmir’e uçsun mu?', lines: [
      [N, 'Törenden bir gün önce, sabah. Toprak’ın stüdyosunda masanın üstünde bir uçak bileti: İstanbul-İzmir, yarın sabah yedi, dönüş akşam altı.'],
      ['toprak', 'Dokuz kere denedim. Dokuzunda da dokuzuncu saniyede kalktım. Sergi bu akşam; duvar hâlâ boş.'],
      [N, 'Kapının altından atılmış bir kâğıt duruyor. Deniz’in Kemeraltı haritasının bir kopyası; pasajın önüne bir ok çizilmiş, yanında tek satır: “Bu yolun sonunda vitrin. Vitrinden sonrası senin.”'],
      ['toprak', 'Gece ikide atmış. Uyumuyor o da. Ev sahibi yarın sabah onda İzmir’de yüz yüze cevap istiyor. Uçak yedide, dönüş altıda. Tören sekizde.'],
      [N, 'Toprak bileti eline alıyor, bırakıyor. “Gidersem törene yetişemeyebilirim” diyor. “Gitmezsem stüdyo gider.”'],
      [N, 'Sesinde bir şey yok gibi; ama bileti üçüncü kez eline alıyor.', 'k6_toprak_acik']],
      ipucu: 'Toprak bir yerde olmak zorunda. Hangi yerde olacağını sana soruyor.',
      choices: [
        { t: '“Git. Vitrin senin. Akşam altıda dön.”', to: 'z0b', set: 'izmir_git', adim: 'm9_cerceve.izmir', guven: { toprak: +1 } },
        { t: '“Gitme. Törende ol. Stüdyoyu başka yoldan kurtarırız.”', to: 'z0b', set: 'izmir_kal', adim: 'm9_cerceve.izmir' },
        { t: '“Ev sahibini görüntülü ara. Pasajın koruma altında olduğunu söyle.”', to: 'z0b', set: 'izmir_tel', adim: 'm9_cerceve.izmir', guven: { deniz: +1 } }] },

    z0b: { set: 'kuzguncuk', on: ['toprak'], lines: [
      [N, 'Toprak bileti cebine koyuyor. “Altıda dönerim” diyor. “Uçak rötar yapmazsa. Yaparsa martıya söyle, beni beklesin.”', 'izmir_git'],
      [N, 'Toprak bileti çekmeceye koyuyor. Bir süre çekmeceye bakıyor. “Başka yol” diyor. “Bunu ilk kez biri söylüyor. İkinci kez.”', 'izmir_kal'],
      [N, 'Toprak telefonu açıp ev sahibini görüntülü arıyor. Adam önce somurtuyor, sonra Deniz’in haritasını görünce susuyor. “Akşam haber veririm” diyor.', 'izmir_tel'],
      [N, 'Kapı çalınıyor. Deniz, elinde üç kâğıt bardak kahve; biri sade, biri şekerli, biri sütlü.']],
      next: 'z0c' },

    z0c: { set: 'kuzguncuk', on: ['deniz', 'toprak'], soru: 'Hangi kahveyi alacaksın?', tepki: [{ satir: 0, secenekler: [{ t: 'Hangisi benim?', y: 1, cevap: 'Bilmiyorum. Hâlâ bilmiyorum. O yüzden üç tane.' }, { t: '(bardaklara bak)', y: 0 }] }], lines: [
      ['deniz', 'Kahveni bilmiyordum. Hâlâ bilmiyorum. Ama üçünü birden getirirsem biri doğru çıkar dedim. Haritacı mantığı.'],
      [N, 'Toprak bardaklara bakıyor, sonra Deniz’e. “Benimki hangisi?” diyor. Deniz bir an duruyor: “Seni de bilmiyorum. Al birini.”'],
      [N, 'İki adam aynı anda bir bardağa uzanıyor ve aynı anda geri çekiliyor. Kemeraltı haritası masanın üstünde, aralarında açık duruyor.'],
      ['deniz', 'Bu gece sergiye geleceğim. Haritayı duvara asmayın ama. Sadece... vitrini bulursan, haritayı bana geri ver.']],
      ipucu: 'Üç kahve, üç kişi. Hangisini aldığını Deniz not edecek; Toprak da.',
      choices: [
        { t: 'Sadeyi al: “Bu benim.”', to: 'z0d', set: 'kahve_sade', guven: { deniz: +1 } },
        { t: 'Şekerliyi Toprak’a uzat, sütlüyü sen al.', to: 'z0d', set: 'kahve_paylas', guven: { toprak: +1 } },
        { t: '“Hiçbiri. Ben çay içerim.”', to: 'z0d', set: 'kahve_cay', guven: { durust: +1 } }] },

    z0d: { set: 'kuzguncuk', on: ['deniz', 'toprak'], lines: [
      [N, 'Sadeyi alıyorsun. Deniz cebinden kurşun kalemini çıkarıp bardağın üstüne küçük bir işaret koyuyor. “Not ettim” diyor. “Sade. Neredeyse iki ay sürdü.”', 'kahve_sade'],
      [N, 'Şekerliyi Toprak’a uzatıyorsun. Toprak alıp “Doğru tahmin” diyor. Deniz sütlü bardağa bakıyor; demek senin kahven bu, diye düşündüğü yüzünden belli.', 'kahve_paylas'],
      [N, '“Çay” diyor Deniz, kalemini indirerek. “Çay. Tabii. İki ay, ve çay.” Toprak gülmemek için kahvesine eğiliyor.', 'kahve_cay'],
      [N, 'Deniz kapıdan çıkarken Toprak arkasından bakıyor. “Akşam sergide görüşürüz” diyor sana. “Gelirsen.” Sonra bir şey eklemiyor; eklemiyor ama bekliyor.']],
      next: 'g9pasta' },

    // Ek sahne (komik): pastacı tören pastasına yanlış isim yazmış. Karşılığı z1'de, teyzenin salonunda.
    g9pasta: { set: 'sokak', soru: 'Pastadaki isim yanlış. Ne yapacaksın?', lines: [
      [N, 'Teyzenin evine giderken pastaneye uğruyorsun; yarınki tören pastası hazır. Pastacı kutuyu açıp gururla gösteriyor.'],
      [N, 'Beyaz kremanın üstünde mavi harflerle: “Ezgi & Deniz.” Pastacı sipariş fişine bakıyor: “Sağdıç Deniz yazıyor ya burada, ben de...”'],
      [N, 'Arkandaki sırada bekleyen kadın kutuya eğilip “Ay ne güzel, yeni çift mi?” diyor.']],
      ipucu: 'Yarın bu pasta yüz kişinin önünde kesilecek. Üstünde ne yazdığını teyzen ilk bakışta görecek.',
      choices: [
        { t: '“Düzeltin lütfen. Ezgi ve Bora.”', to: 'z1', set: 'g9_pasta_duzelt' },
        { t: 'Bir kaşık iste, “Deniz”i kendin kazı.', to: 'z1', set: 'g9_pasta_kazi' },
        { t: 'Kutuyu kapat: “Kimse okumaz.”', to: 'z1', set: 'g9_pasta_birak' }] },

    z1: { set: 'apartman', on: ['nermin'], tepki: [{ satir: 3, secenekler: [{ t: 'Ne var aralarında?', y: 0, cevap: 'Yarın öğrenirsin. Ben de yarın öğreneceğim galiba.' }, { t: '(plana bak)', y: 0 }] }], lines: [
      [N, 'Öğlen teyzenin evindesin. Salonun ortasındaki masaya kocaman bir kâğıt serilmiş: yarın gecenin oturma planı. Otuz masa, bir yüzük masası, bir kürsü, bir mikrofon.'],
      [N, 'Teras kapısının dışına numarasız bir masa çizilmiş. Yanına teyzenin yazısıyla: “Martı.” Altında: “Bir tabak simit. Pazarlık masası.”'],
      [N, 'Kenarda iki not var. Birincisi: “Simit yasak.” İkincisi, hemen altında: “Martı görülürse ses yapılmayacak. Ya da yapılacak.”'],
      ['nermin', 'Şükran’ı Saadet Hanım’ın yanına oturttum. Kırk yıllık bir şey var aralarında. Ben de yeni öğrendim.'],
      ['nermin', 'Hâlâ kızgın mısın deme bana. Kızgınım. Ama bu masa planını yalnız bitiremem.', 'k8_iskele_izle'],
      ['nermin', 'Dün gece bankta beklediğin için sağ ol. Kırk yıldır ilk kez biri benim yerime bekledi.', 'k8_iskele_saygi'],
      [N, 'Pasta iki saat sonra gelecek; pastacı “Ezgi & Bora”yı bu sefer harf harf okuyarak yazıyormuş. Teyzen saatine bakıp planına bir not ekliyor: “Pasta 14.00.”', 'g9_pasta_duzelt'],
      [N, 'Teyzen kutuyu açıyor: kremanın üstünde yalnızca “Ezgi &” kalmış. “Yarım kalmış bir isim” diyor. “Bu aileye yakışır.” Gülmemeye çalışıyor.', 'g9_pasta_kazi'],
      [N, 'Teyzen kutuyu açıp okuyor, kapatıyor. “Ezgi ve Deniz” diyor. “Kimse okumaz, değil mi?” Bunu sana değil, kendine soruyor.', 'g9_pasta_birak'],
      [N, 'Teyzen tören programını eline alıyor. “Şimdi bunu sırala” diyor. “Bir kere söyleyeceğim.”']],
      next: 'm9sira' },

    // Mini oyun (sıra): yüzük töreninin programı.
    m9sira: { set: 'apartman', lines: [
      [N, 'Teyzen programı parmaklarıyla sayıyor; arada bir duraksıyor, sanki bir maddeyi gizlemek istiyormuş gibi.']],
      ipucu: 'Bir tören hep girişle başlar ve dansla biter. Arada konuşmalar, yüzükler, pasta.',
      oyun: { tur: 'sira', soru: 'Yüzük töreninin programını sırala.', hata: 3,
        kartlar: ['Gelin ve damadın girişi', 'Sağdıcın konuşması', 'Yüzüklerin takılması', 'Pastanın kesilmesi', 'İlk dans'] },
      choices: [
        { t: 'Programı doğru kurdun.', to: 'z2', sonuc: 'dogru', set: 'program_dogru', adim: 'm9_cerceve.plan', guven: { nermin: +1 } },
        { t: 'Program biraz karıştı.', to: 'z2', set: 'program_karisik' }] },

    z2: { set: 'apartman', on: ['nermin'], soru: 'Teyzene ne diyeceksin?', lines: [
      [N, 'Teyzen programı katlayıp çantasına koyuyor. Ama sıralamadığı bir madde daha var; kâğıdın en altına, kendi eliyle küçücük yazmış: “Martı Hesabı.”', 'program_dogru'],
      [N, 'Teyzen programı düzeltip çantasına koyuyor. Kâğıdın en altına kendi eliyle küçücük bir madde daha eklemiş: “Martı Hesabı.”', 'program_karisik'],
      [N, 'Saat ikide kapı çalıyor; pastacının çırağı kutuyu iki eliyle uzatıyor. Teyzen kapağı aralayıp “Bora” yazısına uzun uzun bakıyor, sonra kapatıyor.', 'g9_pasta_duzelt'],
      [N, 'Kazınmış pasta buzdolabında. Teyzen kutunun üstüne bir kâğıt yapıştırmış: “Açmayın. Yarım.”', 'g9_pasta_kazi'],
      [N, 'Pencerenin pervazında bir vazo var; içinde kır çiçekleri. Yanında kırmızı kadife bir kese.'],
      ['nermin', 'Kapıyı açtım sonunda. Sadece çiçekleri aldım. Adam “Yarın gece bir soru soracağım” dedi ve gitti. Ne soracak, bilmiyorum.'],
      [N, 'Teyzen bilmiyormuş gibi yapıyor. Keseyi eline alıp tartıyor; içinde ince, küçük bir şey var.'],
      ['nermin', 'Sen bilirsin yavrum. Bu aralar her şeyi sen biliyorsun. Ne soracak?']],
      ipucu: 'Teyzen kırk yıl herkese cevap verdi. Bir kere de birinin ona soru sormasını bekliyor.',
      choices: [
        { t: '“Bilmiyorum teyze. Ama ne sorarsa sorsun, dinle.”', to: 'z2b', set: 'teyze_dinle', guven: { nermin: +1 } },
        { t: '“Biliyorsun teyze. Ben de biliyorum.”', to: 'z2b', set: 'teyze_bil', guven: { durust: +1 } },
        { t: '“Ben karışmam teyze.”', to: 'z2b', set: 'teyze_karisma', guven: { nermin: +1 } }] },

    z2b: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Teyzen başını sallıyor. “Dinlerim” diyor. “Kırk yıldır konuşuyorum. Bir gece de dinlerim.”', 'teyze_dinle'],
      [N, 'Teyzen sana bakıyor, sonra gülmeye başlıyor; elini ağzına kapatarak, genç bir kız gibi. “Bilmiyorum” diyor. “Biliyorum ama bilmiyorum.”', 'teyze_bil'],
      [N, 'Teyzen bir an donuyor. Sonra kahkahayı basıyor. “Kendi lafımla vurdun beni” diyor. “Kırk yıllık lafımla.”', 'teyze_karisma'],
      [N, 'Defter teyzenin dizinde değil; sende. Teyzen bir kere sana, bir kere çantana bakıyor ama istemiyor.', 'k7_defter_al'],
      [N, 'Kapı çalınıyor. Bora, elinde üç küçük kart, yüzünde sınavdan önceki bir öğrencinin ifadesi.']],
      next: 'z2c' },

    z2c: { set: 'apartman', on: ['bora', 'nermin'], soru: 'Bora’nın konuşmasına ne diyeceksin?', tepki: [{ satir: 1, secenekler: [{ t: 'Güvercinler mi?', y: 1, cevap: 'Güvercinler. Hepsinin adını biliyorum artık.' }, { t: '(kartlara bak)', y: 0 }] }], lines: [
      [N, 'Bora salonun ortasında duruyor. Teyzen kanepeye oturmuş, kolları kavuşturulmuş; damadının provasını dinleyecek.'],
      ['bora', 'Yarın yüzük töreninde bir şey söylemem lazım. Ezgi’ye. Herkesin önünde. Kartlara yazdım: bir parkta üç hafta güvercinlerle konuştum, hepsine ondan bahsettim.'],
      ['bora', 'Deniz’in nişan konuşmasından kartlarını ödünç aldım. Arkasına yazdım. Uğur getirsin diye. Çok mu saçma?'],
      [N, 'Teyzen hiçbir şey demiyor. Ama “güvercin” kelimesinde dudağının kenarı kıpırdıyor.']],
      ipucu: 'Bora yarın herkesin önünde konuşacak. Bir cümle onu kurtarabilir.',
      choices: [
        { t: '“Kartları bırak. Kartsız konuş.”', to: 'z2d', set: 'bora_kartsiz', guven: { deniz: +1 } },
        { t: '“Kısa tut. Bir cümle yeter.”', to: 'z2d', set: 'bora_kisa' },
        { t: '“Güvercinleri tek tek anlat. Adlarıyla.”', to: 'z2d', set: 'bora_guvercin', guven: { nermin: +1 } }] },

    z2d: { set: 'apartman', on: ['bora', 'nermin'], lines: [
      [N, 'Bora kartlara bakıyor, sonra cebine koyuyor. “Kartsız” diyor. “Deniz de öyle yapmıştı. Ben yapabilir miyim?” Deniyor; kekeliyor, ama bitiriyor.', 'bora_kartsiz'],
      [N, 'Bora kartları teker teker eliyor; en sonunda bir tek kart kalıyor. Okuyor: tek cümle. Teyzen bir kere başını sallıyor.', 'bora_kisa'],
      [N, 'Bora güvercinleri tek tek sayıyor: Topal, Şişko, Kibar, bir de her sabah gelen beyaz bir tane, adı Ezgi. Teyzen kanepede kahkahayı basıyor.', 'bora_guvercin'],
      ['nermin', 'Yarın bunu söylersen Ezgi seni affeder. Ben de affederim. Ama sakın bir daha bana yalan söyleme.']],
      next: 'z3' },

    z3: { set: 'kafe', mood: G, on: ['ceren', 'nermin', 'hilmi'], lines: [
      [N, 'Akşam altıda sahil yolundaki kafede sergi açılıyor. Mermer masalar kenara çekilmiş; duvarlarda üç yüz düğünün kenar yüzleri asılı: masa altında uyuyan çocuklar, mutfak kapısındaki garsonlar, ağlayan dayılar.'],
      [N, 'Ceren girişte, elinde bir liste, kulağının arkasında bir kalem. Seni görünce elini sallıyor; kalemi düşüyor, gülüyor.', '!k2_ceren_inkar'],
      [N, 'Ceren girişte, elinde bir liste. Seni görünce başıyla selam veriyor; kınadan beri ilk kez. “Gelmene sevindim” diyor, kısa ama doğru.', 'k2_ceren_inkar'],
      [N, 'Teyzen kafeye girerken yakasında gümüş bir kuğu broş parlıyor. Hilmi Bey kapıda; teyzenin paltosunu alıyor, bir şey demeden askıya asıyor.'],
      [N, 'Girişin karşısındaki duvarın ortasında ceviz rengi boş çerçeve asılı, altında bir kart: “Otoportre.” Toprak duvarın dibinde, makinesi elinde; seni görünce omuzları bir karış iniyor.']],
      next: 'm9ara' },

    // Mini oyun (ara): sergi duvarı.
    m9ara: { set: 'kafe', mood: G, lines: [
      [N, 'Toprak galericiyle konuşurken duvarları dolaşıyorsun. Üç yüz düğünden kalan, kimsenin bakmadığı yüzler.']],
      ipucu: 'Bir kare iki kez çekilmişse iki fotoğrafçı vardır. Açıya bak; ne kadar alçaktan çekildiğine.',
      oyun: { tur: 'ara', soru: 'Sergide tuhaf olan ne?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tablo', ad: 'Duvardaki fotoğraf', t: 'Duvardaki büyük kare: nişan sabahı, Masa 7’nin altında yüzük arayan Deniz. Toprak çekmiş, ayaktan, yukarıdan.' },
          { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma katta aynı anın bir karesi daha. Ama bu kare alçaktan, masanın hizasından çekilmiş. Sol üst köşede ince, çapraz bir çizgi.' },
          { yer: 'menu', ad: 'Askılık', t: 'Askılığa bir kart iliştirilmiş: “Bu kareyi sergiye kimse vermedi. Kapının altından geldi. T.” Toprak bunu da asmış.' },
          { yer: 'tezgah', ad: 'Gri sandalye', bos: true, t: 'Gri sandalyenin üstünde kafenin börek tepsisi. Nişandaki börek garsonu burada da çalışıyor; sana göz kırpıyor.' },
          { yer: 'tabure', ad: 'Kanepe', bos: true, t: 'Kanepenin üstünde kurumuş bir gül. Ceren’in buketinden, nişandan. Kimse sormuyor.' }],
        sonucMetni: { tamam: 'Aynı an, iki açı. Biri Toprak. Öbürü masa hizasından, sol üst köşesinde bir çizgiyle.', eksik: 'Galerici seni çağırıyor; otoportre zamanı gelmiş.' } },
      choices: [
        { t: 'İki açıyı fark ettin.', to: 'z4', sonuc: 'tamam', set: 'iki_aci', adim: 'm9_cerceve.sergi', guven: { toprak: +1 } },
        { t: 'Duvarlara şöyle bir baktın.', to: 'z4', set: 'aci_yok' }] },

    z4: { set: 'kafe', mood: G, on: ['toprak'], soru: 'Otoportrede ne yapacaksın?', lines: [
      [N, 'Asma kattaki kareye bir kere daha bakıyorsun. Aynı an, iki fotoğrafçı. Biri Toprak. Öbürü kim? Masanın hizasında duran, kısa boylu biri.', 'iki_aci'],
      [N, 'Galerici çerçevenin önünde. “Yarım saat” diyor. “Otoportre yoksa sergi yok, sergi yoksa satış yok.”'],
      ['toprak', 'Makineyi kurdum. Zamanlayıcı on saniye. Bu sefer kalkmayacağım. Galiba.'],
      ['toprak', 'Bir söz vermiştin. Otoportrede yanımda olacağına. Yanımdasın.', 'k6_toprak_sergi'],
      [N, 'Toprak boş çerçevenin önündeki tabureye oturuyor. Makine sehpada, kırmızı ışığı yanmaya hazır. Kafede herkes susuyor.'],
      [N, 'Karşıdaki evin penceresinde kafenin ışıkları yansıyor; Toprak’ın oturduğu yer camda küçük, net bir görüntü.']],
      ipucu: 'Toprak bu sefer kalkmamak istiyor. Ona kadrajda nasıl kalacağını sen göstereceksin.',
      choices: [
        { t: 'Çerçevenin içine, Toprak’ın yanına geç.', to: 'z4b', set: 'k9_oto_sen', adim: 'm9_cerceve.oto', guven: { toprak: +1 },
          buyuk: 'Toprak’ın otoportresinde onunla birlikte çerçevenin içine girdin.' },
        { t: 'Makineyi karşı evin camına çevir: “Yansımanı çek.”', to: 'z4b', set: 'k9_oto_ayna', adim: 'm9_cerceve.oto', guven: { toprak: +1 },
          buyuk: 'Toprak’a kendini karşı evin camındaki yansımasından çektirdin.' },
        { t: '“Çerçeve boş kalsın. Altına adını yaz.”', to: 'z4b', set: 'k9_oto_bos', adim: 'm9_cerceve.oto',
          buyuk: 'Toprak’ın otoportresini boş bir çerçeve olarak bıraktın.' }] },

    z4b: { set: 'kafe', mood: G, on: ['toprak', 'deniz'], lines: [
      [N, 'Çerçevenin içine geçiyorsun. Toprak bir an kalkmaya davranıyor; sonra omzunun senin omzuna değdiğini fark edip oturuyor. Yedi, sekiz, dokuz. On.', 'k9_oto_sen'],
      [N, 'Makineyi karşı evin camına çeviriyorsun. Camda kafe, ışıklar, taburede oturan küçük bir Toprak. Deklanşör çıt ediyor; Toprak kendini bir pencerenin içinde görüyor.', 'k9_oto_ayna'],
      [N, 'Toprak çerçeveyi boş bırakıyor ve altındaki karta kalemle yazıyor: “Toprak. Kadrajın arkası.” Galerici bir süre bakıyor, sonra gülümsüyor.', 'k9_oto_bos'],
      [N, 'Galerici kartvizitini çıkarıyor. “Hepsini alıyorum” diyor. “Bütün duvarı.” Toprak bir şey diyemiyor; fötrünü çıkarıp göğsüne bastırıyor.'],
      [N, 'Kafenin kapısında Deniz duruyor; elinde rulo hâlinde haritası. Toprak’ı görünce başını bir kere sallıyor. Toprak da sallıyor.'],
      ['deniz', 'Stüdyo kurtuldu mu? Kurtuldu. Yüzünden okunuyor. Haritaya gerek kalmadı.']],
      next: 'z5' },

    z5: { set: 'kafe', mood: G, on: ['saadet', 'deniz', 'bora'], delil: 'bantli_lens', tepki: [{ satir: 3, secenekler: [{ t: 'Sizin mi bu?', y: 0, cevap: 'Benim. Eski. Kimse istemez.' }, { t: '(telefona bak)', y: 0 }] }], lines: [
      [N, 'Kalabalık bir an dalgalanıyor. Bora bir tepsi börekle geçerken Saadet Hanım’ın koluna çarpıyor; örgü çantası yere düşüyor, içindekiler saçılıyor.'],
      [N, 'Eğilip topluyorsun. Bir yumak, bir mendil, yarım katlanmış bir kuğu ve eski, kapaklı bir telefon. Bora özür dileyip börekleri kurtarmaya çalışıyor.'],
      [N, 'Telefonun kapağı açılmış: arka kameranın camı sol üstten aşağı çapraz çatlamış, üstüne sararmış, şeffaf bir bant yapıştırılmış. Bant eski; kenarları kararmış, biri bu kamerayı uzun zamandır bu çatlakla kullanıyor.'],
      ['saadet', 'Ver yavrum, ver. Düğün sabahı çatladı. Eski telefon, ne olacak.'],
      [N, 'Bunu biraz fazla hızlı söylüyor. Elini uzatmış, bekliyor; eli titremiyor ama gözlüğü zincirinde sallanıyor.']],
      ipucu: 'Bir çatlak, bir bant, bir zincir. Elindeki telefonla ne yaparsan yarın gecenin nasıl geçeceğini o belirler.',
      choices: [
        { t: 'Telefonu ona ver ama gözüne bak: “Düğün sabahı mı, Saadet Hanım?”', to: 'z5b', set: 'k9_tel_sor', adim: 'm9_cerceve.tel', guven: { durust: +1 },
          buyuk: 'Saadet Hanım’a telefonun ne zaman çatladığını sordun.' },
        { t: 'Telefonu kapatıp avucuna koy. Hiçbir şey sorma.', to: 'z5b', set: 'k9_tel_sus', adim: 'm9_cerceve.tel', guven: { deniz: +1 },
          buyuk: 'Saadet Hanım’ın telefonunu hiçbir şey sormadan geri verdin.' },
        { t: 'Telefonu Deniz’e uzat: “Bak, Deniz.”', to: 'z5b', set: 'k9_tel_deniz', adim: 'm9_cerceve.tel', guven: { deniz: -1 },
          buyuk: 'Saadet Hanım’ın çatlak telefonunu Deniz’e gösterdin.' }] },

    z5b: { set: 'kafe', mood: G, on: ['saadet', 'deniz'], lines: [
      [N, 'Saadet Hanım telefonu alıyor, ama elini bir an senin elinin üstünde tutuyor. “Yarın” diyor, çok alçak sesle. “Yarın söyleyeceğim. Bir gün daha ver bana yavrum.”', 'k9_tel_sor'],
      [N, 'Telefonu kapatıp avucuna koyuyorsun. Saadet Hanım telefona değil, sana bakıyor. Sonra eğilip yarım kuğuyu yerden alıyor ve senin cebine koyuyor.', 'k9_tel_sus'],
      [N, 'Deniz telefona bakıyor, sonra annesine. Bir şey söyleyecek, söyleyemiyor. Saadet Hanım oğlunun yanağına dokunuyor.', 'k9_tel_deniz'],
      ['saadet', 'Yarın bir şey söyleyeceğim oğlum. Kızma bana. Kırk yıl bekledim; bir gece daha beklersin.', 'k9_tel_deniz'],
      [N, 'Saadet Hanım çantasını toplayıp kafenin en uzak masasına, Şükran Hanım’ın yanına oturuyor. İkisi bir süre konuşmuyor.'],
      [N, 'Şükran Hanım’ın alçak sesi kulağına çalınıyor; yalnızca yanındakine söylüyor: “Yarın sen söyle. Ben kırk yıl sustum.”']],
      next: 'z5c' },

    z5c: { set: 'kafe', mood: G, on: ['nermin', 'hilmi'], soru: 'Teyzenle Hilmi Bey için ne yapacaksın?', tepki: [{ satir: 1, secenekler: [{ t: 'Dans edin teyze.', y: 1, cevap: 'Sen karışma. Ben karışmam diyen bensem, sen hiç karışma.' }, { t: '(müziği aç)', y: 0 }] }], lines: [
      [N, 'Ceren kafenin hoparlöründen eski bir plak açıyor; nişandaki orkestranın çaldığı şarkı. Kimse dans etmiyor ama herkes ayaklarıyla tempo tutuyor.'],
      ['nermin', 'Bu şarkıyı bilirim. Eniştenle tanıştığım düğünde çalmıştı. Masa 12’de otururken.'],
      [N, 'Hilmi Bey teyzenin paltosunu askıdan alıp kolunda tutuyor; teyzen gitmek istemiyor, o da tutmaktan vazgeçmiyor.'],
      [N, 'Hilmi Bey bir adım atıyor, sonra duruyor. Bir adım daha. Elini uzatmaya cesaret edemiyor; eli ceketinin cebinde, kırmızı kadife kutunun üstünde.']],
      ipucu: 'Bir adım daha atılırsa bir dans olur. Kimin adım atacağını sen seçebilirsin.',
      choices: [
        { t: 'Hilmi Bey’in koluna dokun: “Şimdi.”', to: 'z5d', set: 'dans_it', guven: { nermin: -1 } },
        { t: 'Teyzenin çantasını al: “Ellerin boş kalsın teyze.”', to: 'z5d', set: 'dans_canta', guven: { nermin: +1 } },
        { t: 'Bir şey yapma. Yarın onların gecesi.', to: 'z5d', set: 'dans_bekle', guven: { durust: +1 } }] },

    z5d: { set: 'kafe', mood: G, on: ['nermin', 'hilmi'], lines: [
      [N, 'Hilmi Bey’in koluna dokunuyorsun. Hilmi Bey bir adım daha atıp elini uzatıyor; teyzen bakıyor, “Burada mı?” diyor, ve elini veriyor. İki tur.', 'dans_it'],
      [N, 'Teyzenin çantasını alıyorsun. Teyzen boş ellerine bakıyor; Hilmi Bey o boşluğa elini koyuyor. Müzik bitene kadar ayakta, kımıldamadan duruyorlar.', 'dans_canta'],
      [N, 'Bir şey yapmıyorsun. Şarkı bitiyor. Hilmi Bey paltoyu teyzenin omzuna koyuyor; teyzen “Teşekkür ederim” diyor, ilk kez adını söyleyerek: “Hilmi.”', 'dans_bekle'],
      [N, 'Ceren plağı değiştiriyor. Kafenin öbür ucunda Şükran Hanım yerinden kalkıyor; elinde yeşil defteri.']],
      next: 'z6' },

    z6: { set: 'kafe', mood: G, on: ['sukran', 'nermin'], soru: 'Şükran Hanım’a ne yapacaksın?', lines: [
      [N, 'Melis ile dişçi el ele kafeye giriyor. Bütün sergi onlara bakıyor; dişçi utanıp bir kartvizit uzatıyor, kime olduğunu bilmeden.'],
      [N, 'Şükran Hanım yeşil defteriyle kafenin ortasına yürüyüp duruyor.'],
      ['sukran', 'Bahis bitti. Yanlış masa. Nermin kazandı. Defterimi veriyorum.'],
      [N, 'Defteri sana uzatıyor. “Nermin’e sen ver” diyor. “Ben veremem; kırk yıldır elim gitmiyor.”', 'k5_bahis_kabul'],
      [N, 'Defteri teyzene uzatıyor. Teyzen almıyor; ellerini önünde birleştiriyor. Şükran Hanım defteri ikisinin arasındaki masaya bırakıyor.', 'k5_bahis_ret'],
      [N, 'Defterin ilk sayfası açık kalmış: iki genç kız, biri topuzlu, öbürünün elinde bir makine. Makineli kızın boynunda ince, metal bir zincir.']],
      ipucu: 'Şükran Hanım kırk yıllık bir bahsi kaybetti. Bir şeyi kaybeden biri yanında birini ister.',
      choices: [
        { t: 'Şükran Hanım’a sarıl: “Kaybetmediniz. Kırk yıl sonra bir masadasınız.”', to: 'z6b', set: 'sukran_teselli', guven: { nermin: +1 } },
        { t: 'Elini uzat: “Bir dans? Bahsin cezası.”', to: 'z6b', set: 'sukran_dans' },
        { t: 'Defterin ilk sayfasındaki fotoğrafa uzun uzun bak.', to: 'z6b', set: 'sukran_foto', guven: { durust: +1 } }] },

    z6b: { set: 'kafe', mood: G, on: ['sukran', 'nermin'], lines: [
      [N, 'Şükran Hanım önce kaskatı duruyor, sonra sana sarılıyor. Yasemin kokuyor. “Nermin’in yeğeni” diyor kulağına. “Tabii.”', 'sukran_teselli'],
      [N, 'Şükran Hanım gülüyor ve elini tutuyor. Kafenin ortasında, müziksiz, iki tur dönüyorsunuz. Teyzen uzaktan alkışlıyor; ilk o, sonra herkes.', 'sukran_dans'],
      [N, 'Fotoğrafa bakıyorsun. Makineli kızın gözlüğü boynunda, ince bir zincirde. Zincir metal; ışığı yutmuyor, yansıtıyor.', 'sukran_foto'],
      [N, 'Teyzen yeşil defterle bordo defterin aynı masada durduğuna bakıyor. Bir şey demiyor ama elini iki defterin üstüne birden koyuyor. Şükran Hanım da elini teyzenin elinin üstüne koyuyor.'],
      [N, 'Gece yarısına doğru sergi dağılıyor. Toprak kapıda herkese tek tek teşekkür ediyor; sana teşekkür etmiyor, yalnızca bakıyor.']],
      next: 'z6c' },

    z6c: { set: 'sokak', mood: G, on: ['toprak'], soru: 'Toprak’a ne diyeceksin?', tepki: [{ satir: 1, secenekler: [{ t: 'Neden ben?', y: 0, cevap: 'Çünkü bakan sendin. İlk günden.' }, { t: '(gülümse)', y: 1 }] }], lines: [
      [N, 'Kafenin önünde Toprak fötrünü eline alıyor. Sahil yolu boş; uzakta gazinonun bacası, bacanın ağzında beyaz bir şey.'],
      ['toprak', 'Stüdyo kurtuldu. Vitrin benim. Kırk yıllık gelin fotoğrafının yanına bir kare asacağım; hangisi olacağını daha bilmiyorum.'],
      ['toprak', 'Bir kahve sözün vardı. Yarın gece tören var, sonra pazartesi. Pazartesi bir kahve. Söz değil, soru.'],
      [N, 'Toprak bir an duraksıyor, sonra fötrünü başına geçiriyor. Cevabı beklemek için değil; cevap ne olursa olsun yüzünü saklayabilmek için.']],
      ipucu: 'Pazartesi herkesin her şeyi pazartesiye kalır. Toprak’ınki de.',
      choices: [
        { t: '“Pazartesi. Sade.”', to: 'z6d', set: 'pazartesi_kahve', guven: { toprak: +1 } },
        { t: '“Önce yarın gece. Sonra bakarız.”', to: 'z6d', set: 'pazartesi_bekle' },
        { t: '“Toprak, ben... başka birini bekliyorum galiba.”', to: 'z6d', set: 'pazartesi_ret', guven: { toprak: -1, durust: +1 } }] },

    z6d: { set: 'sokak', mood: G, on: ['toprak'], lines: [
      [N, 'Toprak gülümsüyor. “Sade” diyor. “Not ettim.”', 'pazartesi_kahve'],
      [N, 'Toprak başını sallıyor. “Bakarız” diyor. “İyi bir kelime. Fotoğrafçıların kelimesi.”', 'pazartesi_bekle'],
      [N, 'Toprak bir süre susuyor. “Biliyorum” diyor. “Kadrajda hep belliydi. Ben sadece bakmak istemedim.” Elini omzuna koyup gidiyor.', 'pazartesi_ret'],
      [N, 'Eve yürürken sahil yolunun lambaları birer birer sönüyor.']],
      next: 'g9ceren' },

    // Ek sahne (yan karakter): sahil yolunda Ceren, bileziği denize atmak üzere. Karşılığı z9'da.
    g9ceren: { set: 'sokak', mood: G, on: ['ceren'], soru: 'Ceren bileziği atsın mı?', lines: [
      [N, 'Sahil yolunun bir bankında Ceren oturuyor; sergiden kalan bir kadeh elinde. Öbür avucunda ince altın bilezik.'],
      ['ceren', 'Deniz’in hatırladığı tek doğum günü hediyesi. İki yıldır atamadım. Bu gece denize atacağım. Sen şahit ol.'],
      [N, 'Bileziği parmaklarının arasında çeviriyor. Aşağıda dalgalar kayalara vuruyor.']],
      ipucu: 'Ceren bir şeyi bitirmek istiyor. Nasıl bittiği, yarın gece onu nasıl göreceğini değiştirir.',
      choices: [
        { t: '“At. Ben buradayım.”', to: 'z7', set: 'g9_bilezik_at' },
        { t: '“Atma. Bende dursun, bir yıl sonra yine sor.”', to: 'z7', set: 'g9_bilezik_sakla' },
        { t: '“Bir çekmeceye koy. Denize atılan geri gelir.”', to: 'z7', set: 'g9_bilezik_cekmece' }] },

    z7: { set: 'sokak', mood: G, on: ['deniz'], lines: [
      [N, 'Eve döndüğünde cebine bakıyorsun. Kutu orada. Açıyorsun: boş. Yuvalarda iki yüzüğün izi; yerlerinde menekşe kokulu, pembe bir kâğıt.', 'k6_yuzuk_sen'],
      [N, 'Gece yarısı Deniz arıyor. Sesi titriyor. “Çekmece” diyor. “Kutu orada ama içi boş. Yerinde bir kâğıt var. Menekşe kokuyor.”', 'k6_yuzuk_deniz'],
      [N, 'Gece yarısı teyzen arıyor. Sakin. “Yüzükleri çantamdan ben aldım” diyor. “Kutuya da bir kâğıt koydum. Merak etme; kendi kendime yazdım.”', 'k6_yuzuk_teyze'],
      [N, 'Kâğıtta nişan sabahı boş kutuda bulduğun yuvarlak, süslü el yazısı var: “Yüzükler bende. Merak etmeyin. Yarın akşam yerlerinde olacaklar. Kırk yıl önce de böyle yapmıştım. Ben karışmam. N.”'],
      [N, 'Teyzen. Tabii ki teyzen. Kırk yıl önce de böyle yapmış; ama neyi?'],
      [N, 'Pencereden bakıyorsun. Gazinonun bacasından bir martı havalanıyor, gagasında beyaz bir şey, ve teyzenin apartmanına doğru uçuyor.']],
      next: 'z8' },

    z8: { set: 'sokak', mood: G, on: ['nermin'], soru: 'Teyzene ne diyeceksin?', tepki: [{ satir: 1, secenekler: [{ t: 'Neyi saklıyorsun?', y: 0, cevap: 'Yüzükleri yavrum. Sadece yüzükleri. Şimdilik.' }, { t: '(sus)', y: 0 }] }], lines: [
      [N, 'Teyzeni arıyorsun. İlk çalışta açıyor; uyumuyormuş. Arkada bir radyo, eski bir şarkı.'],
      ['nermin', 'Biliyorum, kızgınsın. Kırk yıl önce, eniştenle tanıştığım düğünde de yüzükleri ben saklamıştım. Yanlış masaya oturduğum gece. Bir kere işe yaradı; bir kere daha yarar diye düşündüm.'],
      ['nermin', 'Yarın akşam yerlerinde olacaklar. Söz. Yalnızca bu gece bende kalsınlar. Bir kere de ben bir şeyi taşıyayım; kırk yıl başkalarının yüzüğünü taşıdım.'],
      [N, 'Radyodaki şarkı bitiyor. Teyzen bir şey daha diyecek gibi, demiyor.']],
      ipucu: 'Teyzen bir planın ortasında. Ona güvenmek de, onu sıkıştırmak da bir cevap.',
      choices: [
        { t: '“Tamam teyze. Sana güveniyorum.”', to: 'z9', set: 'teyze_guven', guven: { nermin: +1 } },
        { t: '“Yarın akşam yerinde olmazlarsa Ezgi seni affetmez.”', to: 'z9', set: 'teyze_uyar', guven: { durust: +1 } },
        { t: 'Gül: “Kırk yıllık çöpçatan, kırk yıllık hırsız.”', to: 'z9', set: 'teyze_gul', guven: { nermin: +1 } }] },

    z9: { set: 'sokak', mood: G, son: true, on: ['nermin'], lines: [
      [N, 'Teyzen derin bir nefes alıyor. “Güven” diyor. “Bu kelimeyi en son eniştenden duymuştum.” Telefonu kapatmadan önce bir kere burnunu çekiyor.', 'teyze_guven'],
      [N, 'Teyzen bir süre susuyor. “Affeder” diyor. “Ezgi beni hep affeder. Sorun o değil; ben kendimi affeder miyim, ona bakacağız.”', 'teyze_uyar'],
      [N, 'Teyzen kahkahayı basıyor; radyonun sesini bastırıyor. “Hırsız” diyor. “Kırk yıllık hırsız. Bunu deftere yazacağım.”', 'teyze_gul'],
      [N, 'Telefonu kapatıp pencereden bakıyorsun. Teyzenin balkonunun ışığı yanıyor, korkuluğun üstünde gri bir gölge oturuyor.'],
      [N, 'Ceren’den bir mesaj düşüyor: “Attım. Ses bile çıkmadı. İyi geceler.”', 'g9_bilezik_at'],
      [N, 'Cebinde Ceren’in bileziği duruyor; ince, hafif. Bir yıl sonra sorulacak bir soru.', 'g9_bilezik_sakla'],
      [N, 'Ceren’den bir mesaj düşüyor: “Çekmeceye koydum, kilitledim. Anahtarı da denize attım.” Arkasından bir gülme.', 'g9_bilezik_cekmece']],
      gelecek: 'Final: Herkesin Bir Yeri. Yüzük töreni akşamı. Martı Hesabı kim, açıklanacak; Madde 4 okunacak; ve herkes kendi masasına oturacak.' }
  }
};
