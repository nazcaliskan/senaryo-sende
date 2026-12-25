import { N } from '../_ortak.js';

// Biz de Riskliyiz · Bölüm 4: "Küçük Puntolar"
// Kanon ve karar omurgası: docs/DONUSUM_KANON.md. Mekânlar: apartman, sokak, avukat_burosu, resmi_daire, ev.
// Büyük kararlar (sonraki bölümler okur):
//   k4_duyuru_grup / k4_duyuru_hayriye                   Sözleşmedeki hileyi önce kime anlatıyorsun
//   k4_rusvet_ret / k4_rusvet_kayit / k4_rusvet_kabul    Tuncay Bey'in gece kapıdaki "sana özel" teklifi
//     (kabul ayrıca ruhsat_kapi koyar: 10. bölümde "Ruhsat Bekleniyor" sonunu açar; kayit delil 'kayit' verir)
// Önceki bölümlerden okunanlar: k3_haldun_soyle / k3_haldun_sakla, k3_necati_yardim / k3_necati_birak,
//   k2_abla_serbest / k2_abla_bekle, k1_niyet_imza, k1_gece_dinle.
// Mini oyunlar: d0 süreli karar · g4ara belediyede bekleme salonu (ara) · g4kanit "matbaa hatası" (kanıt).

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Sözleşmenin tam metnini okudun: brüt doksan beş, süre ruhsattan başlıyor, yirmi üçüncü sayfa yok.'],
    ['Necati Bey’e el uzattın. Protokolün bir kopyası sende.', 'k3_necati_yardim'],
    ['Necati Bey’i borcuyla baş başa bıraktın. Protokolün fotoğrafı telefonunda.', 'k3_necati_birak'],
    ['Haldun sana boşandıklarını anlattı. Gülşen’e kendisi söyleyecek.', 'k3_haldun_soyle'],
    ['Haldun sana boşandıklarını anlattı. Sırrını sakladın.', 'k3_haldun_sakla']],
  gorevler: [
    { id: 'd4_puntolar', ad: 'Küçük puntolar', alt: 'Sözleşmede yazmayanı, belediyede saklananı ve müteahhidin gece söyleyeceğini öğren.',
      adimlar: [{ id: 'kapi', ad: 'Sepetin kartını gör' }, { id: 'belediye', ad: 'Belediyede iz bul' }, { id: 'matbaa', ad: '“Matbaa hatası”nı çürüt' }, { id: 'soz', ad: 'Gece teklifine cevap ver' }], gerek: 3,
      odul: { guven: { komsu: +1 }, not: 'Komşular sana daha çok güveniyor.' } }],
  nodes: {
    g4soguk: { set: 'avukat_burosu', mood: 'avukat_burosu', soguk: true, lines: [
      [N, 'Beyaz bir tahtaya kırmızı kalemle iki sayı yazılmış: 91 ve 78. Biri 78’in etrafına üç kez yuvarlak çiziyor.'],
      [N, 'Kalemi tutan el durmuyor; iki sayının arasına bir ok çekip okun üstüne tek bir kelime yazıyor: “Oda.”'],
      [N, 'Arkada bir taksici şoför koltuğunda değil, bir sandalyede oturuyor ve ayağa kalkmak üzere.']],
      next: 'd0' },

    d0: { set: 'apartman', mood: 'apartman', bolum: 'Bölüm 4 · Küçük Puntolar', on: ['tuncay', 'hayriye'], lines: [
      [N, 'Sabah sekiz. Merdivenden ayak sesleri ve hışırtılar geliyor. Tuncay Bey kapı kapı dolaşıyor; her kapıya bir sepet bırakıyor.'],
      [N, 'Hayriye Teyze’nin sepeti en büyüğü: bir buket çiçek, bir kutu lokum, iki paket kedi maması. Lokum kutusunun üstünde bir kart var.'],
      ['tuncay', 'Hayriye Ablacım, güneye bakan, iki daire. Sizin için özel. Bir düşünün.'],
      ['hayriye', 'İki daire mi? Benim bir dairem var oğlum. Sen kimi saydın?'],
      [N, 'Tuncay Bey gülümsüyor. Teyze sepeti kapının eşiğinde bırakmış, içeri almıyor.']],
      sure: 8,
      ipucu: 'Bu sabah teyzenin kapısında söylenen bir sayı, akşam başka bir anlam kazanacak.',
      choices: [
        { t: 'Aşağı in: “Günaydın Tuncay Bey. Sepet kimin için?”', to: 'd0b', set: 'kapi_mudahale', adim: 'd4_puntolar.kapi' },
        { t: 'Kapı aralığından izle.', to: 'd0b', set: 'kapi_izle', varsayilan: true },
        { t: 'Tuncay Bey gidince sepeti teyzeyle birlikte topla.', to: 'd0b', set: 'kapi_topla', adim: 'd4_puntolar.kapi', guven: { komsu: +1 } }] },

    d0b: { set: 'apartman', mood: 'apartman', on: ['tuncay', 'hayriye'], lines: [
      ['tuncay', 'Herkes için 5 numara, herkes için. Size de bıraktım. Akşam bir uğrarım, iki çift lafımız var.', 'kapi_mudahale'],
      [N, 'Tuncay Bey aşağı inerken bir an yukarı, senin kapına bakıyor. Aralığı görüyor mu, anlamıyorsun.', 'kapi_izle'],
      [N, 'Teyze sepeti senin kollarına yüklüyor. Lokum kutusunun üstündeki kart düşüyor: “Komşuluk bir ömürdür. T.T.”', 'kapi_topla'],
      ['hayriye', 'Mamayı Muhtar yer. Lokumu Gülşen yer. Kartı da sen sakla, belki lazım olur.', 'kapi_topla'],
      ['tuncay', 'Ortağım! Sana da bir sepet var, kapında.', 'k1_niyet_imza'],
      [N, 'Necati Bey Tuncay Bey’in arkasından iniyor; elinde iki sepet daha. Seninle göz göze gelmemeye çalışıyor.', 'k3_necati_birak'],
      [N, 'Necati Bey kendi kapısında duruyor. Sepetini içeri almamış; kapının önünde öylece bekliyor.', 'k3_necati_yardim']],
      next: 'g4taksi' },

    g4taksi: { set: 'sokak', mood: 'sokak', on: ['haldun', 'gulsen', 'hayriye'], lines: [
      [N, 'Saat dokuzda Haldun’un taksisi kapıda; İpek’in bürosuna gidiyorsunuz. Hayriye Teyze taburesini de getirmiş, tabure bagaja giriyor.'],
      [N, 'Gülşen ile Haldun aynı anda ön kapıyı açıyor. Bir süre kapının iki yanında birbirlerine bakıyorlar.'],
      [N, 'Gülşen sessizce arkaya geçiyor, Haldun’un elini bir an sıkıp bırakıyor. Dün gece konuşmuşlar.', 'k3_haldun_soyle'],
      ['gulsen', 'Ön koltuk benim. Yirmi iki yıldır benim. İmzayı benden sakladın, koltuğu da mı saklayacaksın?', 'k3_haldun_sakla'],
      ['hayriye', 'Ben önde otururum. Seksen bir yaşındayım. Kimse bana hayır diyemez.'],
      ['haldun', 'Abla, Muhtar’ı da getirmişsin. Kedi taksiye binmez.'],
      ['hayriye', 'Bu kedi senden çok taksiye bindi, Haldun.']],
      ipucu: 'Bu taksi binanın küçük bir hâli. Kimi nereye oturttuğun, yol boyu kimin kiminle konuşacağını belirler.',
      choices: [
        { t: 'Teyzeyi öne oturt, sen arkaya, Gülşen’in yanına geç.', to: 'd1', set: 'taksi_teyze' },
        { t: '“Gülşen Abla öne otursun. Yirmi iki yıl az değil.”', to: 'd1', set: 'taksi_gulsen', guven: { komsu: +1 } },
        { t: 'Muhtar’ı kucağına al, ortaya otur, kimseye karışma.', to: 'd1', set: 'taksi_orta' }] },

    d1: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek', 'haldun', 'gulsen', 'hayriye'], lines: [
      [N, 'Yol boyu teyze Haldun’a hangi sokaktan döneceğini söylüyor. Haldun hiçbirini dinlemiyor ama hepsine “Tamam abla” diyor.', 'taksi_teyze'],
      [N, 'Gülşen öne oturuyor, emniyet kemerini takıyor, Haldun’a bakmadan radyoyu kendi istasyonuna çeviriyor. Haldun gülümsüyor.', 'taksi_gulsen'],
      [N, 'Muhtar yol boyu kucağında mırlıyor. Dikiz aynasında Haldun ile Gülşen’in gözleri iki kez karşılaşıyor.', 'taksi_orta'],
      [N, 'İpek’in bürosunun duvar saati yarım saat ileri; yanında bir baro takvimi asılı. Köpeği Tazminat kapıda karşılıyor, teyzenin taburesinin altına yatıyor.'],
      [N, 'İpek beyaz tahtaya iki sayı yazıyor: 95 ve 91. Altına çizgi çekiyor.'],
      ['ipek', 'Sözleşme diyor ki yeni daireniz brüt doksan beş, ortak alan dahil. Merdiven, asansör, otopark payı. Onları çıkarın, elinize net yetmiş sekiz kalır.'],
      ['ipek', 'Bugün oturduğunuz daire net doksan bir. Yani yeni binada her daire bir oda kaybediyor. Kâğıtta “aynı metrekare” yazıyor ama.'],
      [N, 'İpek yetmiş sekizin etrafına üç kez yuvarlak çiziyor. Gülşen elindeki kalemi ısırıyor.']],
      ipucu: 'İpek sayıları masaya koydu. Senin sorun, bu sayıların kime çarpacağını gösterecek.',
      choices: [
        { t: '“Bunu Tuncay Bey’e nasıl kanıtlarız?”', to: 'd2', set: 'soru_net', delil: 'brut' },
        { t: '“Haldun Abi, senin iki ayrı daireyi de hesaplayalım mı?”', to: 'd2', set: 'hesap_haldun', delil: 'brut' },
        { t: '“Teyze, senin dairende kaç oda kayboluyor?”', to: 'd2', set: 'soru_hayriye', delil: 'brut' }] },

    d2: { set: 'avukat_burosu', mood: 'gergin', on: ['ipek', 'haldun', 'gulsen', 'hayriye'], lines: [
      ['ipek', 'Kanıt bu sayfa. Biz şart koyacağız: “net doksan bir” yazacaklar. Yazmazlarsa imza yok.', 'soru_net'],
      [N, 'İpek tahtaya iki küçük kutu çiziyor. “Elli beş brüt, otuz dokuz net. İki tane, yetmiş sekiz.” Haldun kutuların birine bakakalıyor.', 'hesap_haldun'],
      ['hayriye', 'Benimki küçük zaten. Bir oda giderse Muhtar nerede yatar?', 'soru_hayriye']],
      next: 'd2_t' },

    d2_t: { set: 'avukat_burosu', mood: 'gergin', on: ['ipek', 'haldun', 'gulsen', 'hayriye'], lines: [
      [N, 'Haldun sandalyesinden kalkıyor. Ceketini düzeltiyor, boynundaki anahtar sallanıyor.'],
      ['haldun', 'Bir şey söyleyeceğim. Gülşen’le iki sene önce boşandık. Bina bilmiyor. Ev yarı yarıya ikimizin.'],
      [N, 'Gülşen yanına geliyor, elini tutuyor. “Biliyorum” diyor. “Dün gece hepsini anlattı. İki ayrı daireyi de.”', 'k3_haldun_soyle'],
      ['gulsen', 'İki ayrı daire mi? Bir artı bir mi? Benden ayrı bir ev mi istedin Haldun?', 'k3_haldun_sakla'],
      [N, 'Gülşen çantasını alıp kapıya yürüyor. Teyzenin taburesine takılıyor, durmuyor.', 'k3_haldun_sakla'],
      ['ipek', 'Hukuken şunu söyleyeyim: yarı yarıya iki malik, bir daire, bir oy. İkiniz anlaşmazsanız o oy kullanılmaz.']],
      ipucu: 'Haldun herkesin önünde bir şeyi itiraf etti. Şimdi ona nasıl baktığın, Gülşen’in de ona nasıl bakacağını etkiler.',
      tepki: [{ satir: 1, secenekler: [{ t: 'Abi…', y: 1, cevap: 'Biliyorum. Geç kaldım.' }, { t: '(Gülşen’e bak)', y: 0 }] }],
      choices: [
        { t: 'Haldun’un omzuna dokun: “İyi ki söyledin abi.”', to: 'd3', set: 'bosanma_destek', guven: { komsu: +1 } },
        { t: '“Bir oy, iki kavga. Bina sizi özleyecek.”', to: 'd3', set: 'bosanma_espri' },
        { t: '“İpek, konuya dönelim. Şartlar.”', to: 'd3', set: 'bosanma_konu' }] },

    d3: { set: 'avukat_burosu', mood: 'avukat_burosu', on: ['ipek', 'haldun', 'hayriye'], lines: [
      [N, 'Haldun başını sallıyor. Gözleri dolmuş ama ağlamıyor; gözünü kapıdan ayırmıyor.', 'bosanma_destek'],
      [N, 'Haldun gülüyor, teyze de. Bir an oda gevşiyor; sonra herkes yine tahtaya dönüyor.', 'bosanma_espri'],
      [N, 'İpek kalemini tahtaya vuruyor. Herkes yeniden tahtaya dönüyor, Haldun da.', 'bosanma_konu'],
      ['ipek', 'Üç şart. Bir: teminat mektubu. Müteahhit bitiremezse banka öder. İki: gecikme cezası, süre yıkımdan başlasın, ruhsattan değil.'],
      [N, 'İpek her şartı tahtaya ayrı bir renkle yazıyor. Haldun telefonuna not alıyor; harflerin yarısını yanlış yazıyor ama yazıyor.'],
      ['ipek', 'Üç: net metrekare yazılsın. Bu üçü yoksa ben imza attırmam. Kendi annem olsa da attırmam.'],
      [N, 'Teyze Muhtar’ı taburesinin altından çekip kucağına alıyor. “Ben bu kızı sevdim” diyor.'],
      ['ipek', 'Bir de belediye. Riskli yapı tespitini kim yaptırdı, ruhsat başvurusu var mı, bunu bugün öğrenelim. Ben gelemem, duruşmam var.']],
      ipucu: 'İpek üç şart koydu. Hangisine sarıldığın, Tuncay Bey’le pazarlıkta ilk sözün olacak.',
      choices: [
        { t: '“Teminat. Bitiremezse banka öder. Başka bir şey istemem.”', to: 'd4', set: 'talep_teminat', delil: ['ruhsat', 'kira18'] },
        { t: '“Gecikme cezası. Remzi Amca gibi yıllarca beklemeyelim.”', to: 'd4', set: 'talep_ceza', delil: ['ruhsat', 'kira18'] },
        { t: '“Net metrekare. Bir odayı kimseye bırakmam.”', to: 'd4', set: 'talep_net', delil: ['ruhsat', 'kira18'] }] },

    d4: { set: 'resmi_daire', mood: 'resmi_daire', on: ['hayriye'], lines: [
      [N, 'Şişli Belediyesi’nin kentsel dönüşüm masası ikinci katta. Sıra makinesi sana 247 numarayı veriyor; ekranda 212 yanıyor.'],
      [N, 'Teyze taburesini bekleme salonunun ortasına koyup oturuyor. Kimse ona bir şey demiyor; görevli bile. Teyze çantasından bir paket leblebi çıkarıp yanındaki adama da uzatıyor.'],
      [N, 'Haldun taksiyi park edemediği için aşağıda bekliyor. Gülşen’e yazdığın mesaj okunmamış.'],
      ['hayriye', 'Ben burada bekliyorum. Sen dolaş. Gençler beklerken dolaşır.']],
      next: 'g4ara' },

    g4ara: { set: 'resmi_daire', mood: 'resmi_daire', lines: [
      [N, 'Bekleme salonunda yüz kişi var, hepsinin elinde bir dosya. Ekrandaki numara hiç değişmiyor.']],
      ipucu: 'Belediyede asıl bilgi masada değil, masaya gelmeden önce kimsenin okumadığı kâğıtlarda durur.',
      oyun: { tur: 'ara', soru: 'Sıran gelmeden bekleme salonuna bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tabela', ad: 'Yön tabelası', t: 'Tabelanın altına bantlanmış bir kâğıt: “Riskli yapı tespitine itiraz: tebliğden itibaren on beş gün.” Biri on beşin altını üç kez çizmiş.' },
          { yer: 'saksi', ad: 'Büyük saksı', t: 'Saksının toprağına buruşturulmuş bir broşür gömülmüş: Tuncer Yapı, “Bahçelievler Konakları, Teslim 2023.”' },
          { yer: 'bayrak', ad: 'Bayrak', bos: true, t: 'Bayrak direğine biri sakız yapıştırmış. Kurumuş, taş gibi olmuş.' },
          { yer: 'sira', ad: 'Sıra makinesi', bos: true, t: 'Makineye yaslanınca bir numara daha basıyor: 249. Artık iki sıran var, ikisi de uzak.' },
          { yer: 'islak', ad: 'Islak zemin levhası', bos: true, t: 'Levhanın altındaki zemin kupkuru. Levha belli ki yıllardır orada duruyor.' },
          { yer: 'zemin', ad: 'Parlak zemin', bos: true, t: 'Cilalı zeminde kendi yüzünü görüyorsun. Kırk iki sayfa okumuş bir yüz.' }],
        sonucMetni: { tamam: 'İtiraz notunun fotoğrafını çekiyorsun, broşürü katlayıp cebine koyuyorsun. Ekranda 246 yanıyor.', eksik: 'Ekranda 246 yanıyor. Salonu bir kez dolaşmaktan başka bir şey yapamadın.' } },
      choices: [
        { t: 'Bekleme salonunda iki iz buldun.', to: 'd5', sonuc: 'tamam', set: 'g4_itiraz', delil: 'bahcelievler', adim: 'd4_puntolar.belediye' },
        { t: 'Bekleme salonunda bir şey bulamadın.', to: 'd5', set: 'g4_ara_bos' }] },

    d5: { set: 'resmi_daire', mood: 'gergin', on: ['hayriye'], lines: [
      [N, 'Masadaki memurun önünde küçük bir kaktüs var. Dosyanızı açıp ekranına bakıyor, sonra size.'],
      [N, 'Memur okuyor: riskli yapı tespitini Tuncer Yapı yaptırmış, ücretini de o ödemiş. Ruhsat başvurusu yok; henüz hiç yapılmamış.'],
      [N, 'Sonra sesini alçaltıyor: aynı şirketin 2021’de Bahçelievler’de başladığı bir inşaatın ruhsatı iptal edilmiş. Dava sürüyor, kırk iki hak sahibi beş yıldır kirada.'],
      [N, 'Kiracılara da devletin kira yardımı olduğunu söylüyor, masaya iki form koyuyor. Sonra tapu kayıtlarını açıyor.'],
      [N, 'Ekranda yedi satır. Üçüncü satırda “Hayriye Hacıoğlu” yazıyor. Yedinci satırda da. Çatı katı, Baran’ın oturduğu daire.'],
      ['hayriye', 'Evet. İkisi de benim. Kimseye söylemedim, sen de söyleme demeyeceğim. Ama soracaksan şimdi sor.']],
      ipucu: 'Teyzenin elinde iki oy var. Ona şimdi ne dediğin, o iki oyu ne zaman ve nasıl kullanacağını değiştirebilir.',
      choices: [
        { t: '“Neden sakladın teyze?”', to: 'd6', set: 'tapu_neden', delil: 'tapu7', adim: 'd4_puntolar.belediye' },
        { t: '“İki oyun var. Bu, binanın kaderi senin elinde demek.”', to: 'd6', set: 'tapu_oy', delil: 'tapu7', adim: 'd4_puntolar.belediye' },
        { t: 'Bir şey sorma. Teyzenin taburesini koltuğunun altına al.', to: 'd6', set: 'tapu_sus', delil: 'tapu7', guven: { komsu: +1 }, adim: 'd4_puntolar.belediye' }] },

    d6: { set: 'sokak', mood: 'sokak', on: ['hayriye', 'haldun'], lines: [
      ['hayriye', 'Bilirlerse beni iki oy diye severler. Ben bir kere sevilmek istedim. Bir kadın diye.', 'tapu_neden'],
      ['hayriye', 'Biliyorum. Bir kere yanlış kullanıldı benim oyum, 1971’de. Bu sefer doğru kullanacağım. Bir kere.', 'tapu_oy'],
      [N, 'Teyze bir şey demiyor. Belediyenin merdivenlerini inerken koluna giriyor ve son basamağa kadar bırakmıyor.', 'tapu_sus']],
      next: 'd6_t' },

    d6_t: { set: 'sokak', mood: 'sokak', on: ['hayriye', 'haldun'], lines: [
      [N, 'Aşağıda Haldun taksinin kapısını açık tutuyor. Gülşen arka koltukta oturuyor; telefonuna bakıyor ama gelmiş.'],
      ['haldun', 'Bulduk mu bir şey?'],
      ['hayriye', 'Bulduk, bulduk. Hadi eve, akşam herkes duyacak.'],
      [N, 'Taksi Feriköy’e dönerken teyze camdan dışarı bakıyor. Bir ara “Bu çatı katını kime verdiğimi de bilecekler” diye mırıldanıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bulduk abi.', y: 1, cevap: 'Hayırlısıyla. Bağlayın kemerlerinizi.' }, { t: '(teyzeye bak)', y: 0 }] }],
      next: 'd6d' },

    d6d: { set: 'ev', mood: 'ev', on: ['dogan'], lines: [
      [N, 'Eve girer girmez telefonun çalıyor. Görüntülü arama; ekranda Doğan Bey, Antalya’da, portakal ağacının altında.'],
      ['dogan', 'NE OLDU? GRUPTA KİMSE BİR ŞEY YAZMIYOR. BİR ODA MI GİDİYOR DEDİLER?'],
      [N, 'Doğan Bey telefonu çok yakın tutuyor, ekranda yalnızca bir burun ve bir şapkanın kenarı görünüyor.'],
      ['dogan', 'Ben asansör olsun dedim, oda gitsin demedim. Benim dizlerim yok ama gözüm var.'],
      [N, 'Arkadan bir kadın sesi geliyor, komşusu olmalı: “Doğan Bey, bağırma, bütün site duyuyor.”']],
      ipucu: 'Doğan Bey uzaktan imza atmaya hazır. Ona ne anlattığın, imzasını nereye atacağını değiştirebilir.',
      choices: [
        { t: 'Ona her şeyi sakin sakin anlat, rakamlarla.', to: 'd7', set: 'dogan_anlat', guven: { komsu: +1 } },
        { t: '“Doğan Bey, bir oda gidiyor ama asansör geliyor.”', to: 'd7', set: 'dogan_espri' },
        { t: '“Akşam grupta yazacağım, oradan okuyun.”', to: 'd7', set: 'dogan_sonra' }] },

    d7: { set: 'ev', mood: 'ev', on: [], lines: [
      [N, 'Doğan Bey dinliyor, bir kez bile bağırmıyor. Sonunda “Sen ne dersen” diyor, kısık sesle. “Ben buradan imza atmam artık.”', 'dogan_anlat'],
      [N, 'Doğan Bey kahkahayı basıyor, ekran sallanıyor. “ASANSÖR GELSİN, ODA GİTSİN, BEN DE GİDERİM O ZAMAN” diye bağırıyor ve kapatıyor.', 'dogan_espri'],
      [N, 'Doğan Bey “PEKİ” yazıp kapatıyor. Büyük harfle bile kırıldığı belli oluyor.', 'dogan_sonra'],
      [N, 'Akşam altı. Masanda sözleşmenin fotokopisi, İpek’in şartları, belediyeden aldığın kâğıtlar ve tapunun ekran görüntüsü var. Yanlarında soğumuş bir bardak çay ve sepetten kalan yarım bir lokum.'],
      [N, 'Herkes ne öğrendiğinizi bekliyor. Grupta Doğan Bey üç kez “NE OLDU” yazmış. Gülşen yazmıyor ama çevrimiçi.'],
      [N, 'Hayriye Teyze’nin kapısı aşağıda aralık. Taburesi sahanlıkta değil, içeride; teyze birini bekliyor.'],
      [N, 'Tuncay Bey de bir saat önce sana yazmış: “Belediyeye gitmişsiniz. Akşam bir uğrayayım, kafanızdaki soruları çözeriz.”'],
      [N, 'Ya hepsini bir kerede binaya anlatacaksın ya da önce iki oyu olan kadınla oturacaksın.']],
      ipucu: 'Bilgiyi önce kime verdiğin, Tuncay Bey’in karşısına kiminle çıkacağını belirler.',
      choices: [
        { t: 'Gruba yaz. Hepsini, rakamlarıyla, fotoğraflarıyla.', to: 'd7g', set: 'k4_duyuru_grup', guven: { komsu: +1 }, adim: 'd4_puntolar.kapi',
          buyuk: 'Bina her şeyi senden, aynı anda öğrendi. Tuncay Bey de.' },
        { t: 'Önce Hayriye Teyze’ye in. İki oyu olan bilmeli.', to: 'd7h', set: 'k4_duyuru_hayriye',
          buyuk: 'Teyzeyle önce sen oturdun. Bunu iki oyuyla birlikte hatırlayacak.' }] },

    d7g: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'necati', 'gulsen', 'haldun', 'hayriye'], lines: [
      [N, 'Mesajı gönderiyorsun. Üç dakika içinde birinci kat sahanlığı doluyor; herkes telefonu elinde, terlikleriyle inmiş.'],
      [N, 'Gülşen tahtayı ezberlemiş gibi rakamları tekrar ediyor. Doğan Bey görüntülü aramada, Necati Bey’in telefonundan bağırıyor: “BİR ODA MI?”'],
      [N, 'Tam o sırada Tuncay Bey giriş kapısından giriyor. Kalabalığı görünce ceketini ilikliyor.'],
      ['tuncay', 'Arkadaşlar, bir yanlış anlaşılma var. Matbaa hatası. Taslak eski, avukatlar düzeltiyor.']],
      next: 'g4kanit' },

    d7h: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'hayriye'], lines: [
      [N, 'Teyzenin salonunda ıhlamur kaynıyor. Ona her şeyi anlatıyorsun; teyze hiç sözünü kesmiyor, yalnızca Muhtar’ı okşuyor.'],
      ['hayriye', 'Bir oda. Babamın bostanından da bir daire gitmişti. Bunlar hep bir şey eksik verir.'],
      [N, 'Kapı çalıyor. Teyze açmadan önce sana bakıyor; kapının arkasında Tuncay Bey var, yanında Necati Bey.'],
      ['tuncay', 'Hayriye Ablacım, duydum ki kafanız karışmış. Matbaa hatası. Taslak eski, avukatlar düzeltiyor.']],
      next: 'g4kanit' },

    g4kanit: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'hayriye'], lines: [
      [N, 'Tuncay Bey bekliyor. Gözleri sıcak, sesi sakin. Yanındaki Necati Bey yere bakıyor.']],
      ipucu: 'Bir matbaa harf karıştırır, açıklama yazmaz. Bir de tek maddede kalır, sözleşmenin her yerine yayılmaz.',
      oyun: { tur: 'kanit', kim: 'tuncay', soru: 'Tuncay Bey’e ne gösteriyorsun?',
        esyalar: [
          { id: 'brut', delil: 'brut', sonuc: 'dogru', tepki: '“Brüt doksan beş, ortak alan payı dahil” diye okuyorsun. “Matbaa ‘dahil’ diye açıklama da mı yazar?” Tuncay Bey’in gülümsemesi bir milim kayıyor.' },
          { id: 'ruhsat', delil: 'ruhsat', sonuc: 'dogru', tepki: '“On dördüncü madde de mi matbaa? Süre ruhsattan başlıyor, ruhsatın tarihi yok.” Necati Bey ilk kez başını kaldırıyor.' },
          { id: 'kart', ad: 'Lokum kutusundaki kart', t: '“Komşuluk bir ömürdür. T.T.”', sonuc: 'komik', tepki: 'Kartı uzatıyorsun. Tuncay Bey okuyor. “Bunu ben yazdım, doğru” diyor. “Bunda matbaa hatası yok.”' },
          { id: 'kagit', ad: 'Tahtanın fotoğrafı', t: 'Yuvarlak içinde 78.', sonuc: 'yanlis', tepki: 'Tuncay Bey fotoğrafa bakıyor. “Bu bir avukatın tahtası” diyor. “Bunu ne matbaa bastı ne ben yazdım.”' }],
        sonucMetni: { dogru: 'Kimse gülmüyor. Matbaa hatası bir maddeden fazlasına yayılınca adı değişiyor.', yanlis: 'Tuncay Bey telefonunu nazikçe geri veriyor. “Görüyorsunuz, hepimiz yanılırız.”', komik: 'Tuncay Bey kartı cebine koyuyor. “Hatıra” diyor. Muhtar ona tıslıyor.' } },
      choices: [
        { t: 'Matbaa hatasını sözleşmenin kendisiyle çürüttün.', to: 'd8', sonuc: 'dogru', set: 'g4_matbaa_coktu', guven: { komsu: +1 }, adim: 'd4_puntolar.matbaa' },
        { t: 'Matbaa hatası ayakta kaldı.', to: 'd8', set: 'g4_matbaa_gecti' }] },

    d8: { set: 'apartman', mood: 'gergin', on: ['tuncay', 'hayriye'], lines: [
      [N, 'Tuncay Bey bir süre sana bakıyor, sonra iki elini kaldırıyor. “Haklısınız” diyor. “Eski taslak. Yenisini getireceğim. Versiyon beş.”', 'g4_matbaa_coktu'],
      [N, 'Tuncay Bey gülümsüyor. “Gördünüz, karışık iş” diyor. “Ben yine de yenisini getireceğim. Versiyon beş. Hepiniz rahat edin.”', 'g4_matbaa_gecti'],
      ['tuncay', 'Avukat İpek Hanım’ı da selamlayın. Necati Abi söyledi, iyi avukatmış. Belediyede bizim de tanıdıklarımız var tabii.', 'k3_necati_birak'],
      ['tuncay', 'Avukat İpek Hanım’ı da selamlayın. Belediyede onu tanıyorlar, bizi de tanıyorlar. Küçük şehir.', 'k3_necati_yardim'],
      [N, 'Necati Bey “Ben söylemedim” der gibi sana bakıyor, sonra yine yere.', 'k3_necati_yardim'],
      [N, 'Tuncay Bey merdivenden inerken senin yanında bir saniye duruyor ve sesini alçaltıyor: “Gece bir uğrarım. Yalnız.”'],
      [N, 'Teyze kapısını kapatıyor; bu sefer tamamen değil, bir parmak aralık bırakıyor.', 'k4_duyuru_hayriye'],
      [N, 'Kalabalık dağılıyor. Gülşen seni merdivende yakalayıp yanağından öpüyor: “Annen gibi konuştun.”', 'k4_duyuru_grup']],
      next: 'd8c' },

    d8c: { set: 'apartman', mood: 'gece', on: ['gulsen', 'haldun'], lines: [
      [N, 'Saat dokuz. 4 numarada kavga saati. Bu akşam kapı açık; Gülşen ile Haldun balkonda yan yana oturuyor, aralarında bir tabak çekirdek.', 'k3_haldun_soyle'],
      ['gulsen', 'Kavga etmeyeceğiz artık. Yorulduk. Hem bina biliyor, kime rol yapacağız?', 'k3_haldun_soyle'],
      [N, 'Saat dokuz. 4 numaranın kapısı ardına kadar açık. Gülşen salonda valizini yeniden dolduruyor; Haldun kapının eşiğinde, elinde iki çay.', 'k3_haldun_sakla'],
      ['gulsen', 'Bir artı bir. Yirmi iki yılın sonunda bir artı bir. Sen biliyordun, değil mi {ad}? Yüzünden belli.', 'k3_haldun_sakla'],
      [N, 'Haldun sana bakıyor. Gözleri yardım istiyor.'],
      ['haldun', 'Bir şey söyle. Sen ne dersen o olur bu evde artık.']],
      ipucu: 'Bu kapının önünde söyleyeceğin cümle, 4 numarada bu gece kimin kalacağını değiştirebilir.',
      choices: [
        { t: '“Yeni binada iki kapılı tek bir daire de olabilir. İkiniz de kendi kapınızdan girersiniz.”', to: 'd9', set: 'cift_iki_kapi', guven: { komsu: +1 } },
        { t: '“Bu sizin aranızda. Ben karışmam.”', to: 'd9', set: 'cift_karisma' },
        { t: 'Çekirdek tabağından bir avuç al, eşiğe otur.', to: 'd9', set: 'cift_otur' }] },

    d9: { set: 'apartman', mood: 'gece', on: ['tuncay'], lines: [
      [N, 'Gülşen kaşlarını kaldırıyor. “İki kapı mı?” diyor. Haldun’a bakıyor. Haldun bu sefer gözünü kaçırmıyor.', 'cift_iki_kapi'],
      [N, 'Gülşen başını sallıyor, Haldun çayları içeri götürüyor. Kapı yavaşça kapanıyor.', 'cift_karisma'],
      [N, 'Eşiğe oturuyorsun. Bir süre üçünüz de çekirdek çitliyorsunuz, kimse konuşmuyor. Bu binada en iyi barışlar böyle olur.', 'cift_otur']],
      next: 'd9_t' },

    d9_t: { set: 'apartman', mood: 'gece', on: ['tuncay'], lines: [
      [N, 'Gece on bir. Kapı çalıyor. Tuncay Bey eli boş; sepet yok, baklava yok, tablet yok. Kravatını gevşetmiş, gözlerinin altı şişmiş.'],
      ['tuncay', 'İçeri girmeyeceğim, merak etme. Kapıda konuşalım. Bu binada kapılar her şeyi duyar, biliyorum.'],
      [N, 'Pervaza yaslanıyor. Ayakkabılarının kenarında yine çamur var; bu sefer gerçekten bir şantiyeden gelmiş gibi.'],
      ['tuncay', 'Bak, seninle açık konuşacağım. Sen bu binanın aklısın. Herkes sana bakıyor.'],
      ['tuncay', 'Yeni binada güneye bakan daire. Kurasız. Bir de kira yardımın yirmi dört ay olsun, öbürlerinin on sekiz. Sana özel. Kimse bilmeyecek.'],
      ['tuncay', 'Pazartesi ablanla noterdeyiz. Ortak olacağız. Sen de bize yakın dur, herkes kazansın.'],
      [N, 'Ceketinin cebinden bir kâğıt çıkarıyor: elle yazılmış iki satır, altında imzası. Kâğıdı kapının pervazına dayıyor.'],
      ['tuncay', 'Annen bu binayı çok severdi, biliyorum. Ben de seviyorum. İnan bana, bu işin sonunda herkes kazanacak. Bazıları biraz daha fazla.'],
      [N, 'Telefonun cebinde. Ekranı karanlık ama kayıt tuşu bir dokunuş uzakta.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Sana özel mi?', y: 0, cevap: 'Sana özel. Bu binada başka kimseye söylemedim.' }, { t: '(sus)', y: 0 }] }],
      ipucu: 'Bu kapıda verdiğin cevap, sezonun sonuna kadar kapının arkasında kalacak.',
      choices: [
        { t: '“Güneye bakan daire herkesin hakkı. İyi geceler Tuncay Bey.”', to: 'd10', set: 'k4_rusvet_ret', guven: { komsu: +1 }, adim: 'd4_puntolar.soz',
          buyuk: 'Tuncay Bey’in özel teklifini kapıda geri çevirdin. Bunu ikiniz de bileceksiniz.' },
        { t: 'Cebinde kayıt tuşuna bas. “Bir daha söyler misiniz? Tam anlayayım.”', to: 'd10', set: 'k4_rusvet_kayit', delil: 'kayit', adim: 'd4_puntolar.soz',
          buyuk: 'Tuncay Bey’in teklifini kaydettin. İki dakika kırk saniye, telefonunda.' },
        { t: 'Kâğıdı al, katlayıp cebine koy. Bir şey söyleme.', to: 'd10', set: ['k4_rusvet_kabul', 'ruhsat_kapi'], guven: { komsu: -1 },
          buyuk: 'Kâğıdı aldın. Tuncay Bey artık seni kendi tarafında sayıyor.' }] },

    d10: { set: 'ev', mood: 'gece', on: ['tulay'], lines: [
      [N, 'Tuncay Bey gülümsüyor, gecikmeden. “Sen anneni çekmişsin” diyor ve kâğıdı pervazdan alıp gidiyor.', 'k4_rusvet_ret'],
      [N, 'Tuncay Bey her şeyi bir kez daha, yavaş yavaş anlatıyor: daireyi, yirmi dört ayı, ablanı. Sonra “İyi geceler” diyor. Kayıt iki dakika kırk saniye.', 'k4_rusvet_kayit'],
      [N, 'Kâğıt cebinde. Tuncay Bey omzuna hafifçe vurup iniyor. Kapıyı kapattıktan sonra uzun süre kapının arkasında duruyorsun.', 'k4_rusvet_kabul'],
      [N, 'Telefon çalıyor. Ablan.'],
      ['tulay', 'Pazartesi saat onda noterdeyim. Şişli. Kararımı verdim, senin dediğin gibi, benim payım benim kararım.', 'k2_abla_serbest'],
      ['tulay', 'Hakan pazartesi saat ona noter randevusu almış. Benim haberim yoktu. Bir ay demiştin; daha iki gün oldu.', 'k2_abla_bekle'],
      ['tulay', 'Hesabı kocam yapıyor. Ben imzalıyorum. Hep böyleydi.']],
      ipucu: 'Ablan notere gidiyor. Bu gece ona ne anlattığın, pazartesi o masada kimin yanında oturacağını belirler.',
      choices: [
        { t: 'Ablana her şeyi anlat: brüt, ruhsat, eksik sayfa, Tuncay Bey’in gece teklifi.', to: 'd11', set: 'abla_hile_anlat', guven: { tulay: +1 } },
        { t: '“Pazartesi ben de geliyorum abla. Yanında oturacağım.”', to: 'd11', set: 'abla_noter_gel', guven: { tulay: +1 } },
        { t: '“Sen bilirsin abla.” Telefonu kapat.', to: 'd11', set: 'abla_kapat', guven: { tulay: -1 } }] },

    d11: { set: 'apartman', mood: 'gece', on: ['baran'], lines: [
      [N, 'Ablan uzun süre susuyor. “Gece mi geldi sana?” diye soruyor. “Eli boş mu? Kâğıt mı verdi?” Her soruyu tabloya yazar gibi soruyor.', 'abla_hile_anlat'],
      [N, 'Ablan “Gel” diyor. Yalnızca “Gel.” Sonra telefonu kapatıyor; yine de kapatmadan önce bir saniye bekliyor.', 'abla_noter_gel'],
      [N, 'Telefonu kapatıyorsun. Ekranda ablanın adı birkaç saniye daha duruyor, sonra kararıyor.', 'abla_kapat'],
      [N, 'Gece yarısı merdivende Baran’la karşılaşıyorsun. Vardiyaya gitmemiş; çatı katının kapısının önünde oturuyor, parmaklarında yakılmamış bir sigara.'],
      ['baran', 'Bugün bir şey söyleyecektim sana. Söyleyemedim. Yarın söylerim. Ya da biri benden önce söyler.'],
      ['baran', 'Ne olursa olsun, poğaçalar yalan değildi. Bunu bil.']],
      ipucu: 'Baran bir itirafın eşiğinde. Bu gece onu ne kadar zorladığın, yarın sana mı yoksa başkasına mı açılacağını belirler.',
      choices: [
        { t: 'Yanına otur. “Bekliyorum. Ne zaman istersen.”', to: 'd12', set: 'baran_bekle', guven: { baran: +1 } },
        { t: '“Şimdi söyle Baran. Bugün yeterince sır duydum.”', to: 'd12', set: 'baran_zorla' },
        { t: '“Poğaçalar güzeldi, o kesin.”', to: 'd12', set: 'baran_pogaca' }] },

    d12: { set: 'ev', mood: 'gece', on: [], son: true, lines: [
      [N, 'Yanına oturuyorsun. Baran başını duvara yaslıyor, gözlerini kapatıyor. Bir süre ikiniz de konuşmuyorsunuz, sonra kalkıp içeri giriyor.', 'baran_bekle'],
      [N, 'Baran ağzını açıyor, kapatıyor. “Yarın” diyor yine. “Söz.” Sonra kapıyı açıp içeri giriyor.', 'baran_zorla'],
      [N, 'Baran gülüyor. “Zeytinliyi daha çok sevdin ama” diyor. “Biliyorum.” Sonra kapısını kapatıyor.', 'baran_pogaca'],
      [N, 'Gece 01.10. Grupta bir bildirim. Necati Bey yeni bir üye eklemiş: Tuncay Tuncer.', 'k3_necati_birak'],
      [N, 'Gece 01.10. Grupta bir bildirim. Doğan Bey Antalya’dan yeni bir üye eklemiş: “TUNCAY BEYİ EKLEDİM ARKADAŞLAR.” Necati Bey yazmıyor.', 'k3_necati_yardim'],
      [N, 'Tuncay Bey hemen yazıyor: “Merhaba komşular. Bir şeyi de benden duyun, başkasından değil. Oğlum Baran yedi numarada oturuyor, iki yıldır.”'],
      [N, 'Altına bir fotoğraf geliyor: baretli, elinde yara bandı olan on yaşında bir çocuk. “Oğlum Baran, ilk şantiyesinde. 2002.”'],
      [N, 'Gece yarısı konteynerin arkasında duyduğun cümle aklına geliyor: “Annen olsa bu inadını görmek istemezdi.”', 'k1_gece_dinle'],
      [N, 'Yukarıdan, çatı katından hızlı ayak sesleri geliyor. Sonra sokak kapısı çarpıyor. Baran gece yarısı binadan çıkıyor.']],
      gelecek: 'Sabah kapının kolunda poğaça yok. Grupta biri “casus” yazmış.' }
  }
};
