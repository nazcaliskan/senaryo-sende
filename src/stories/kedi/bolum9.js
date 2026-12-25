import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 9: "Son Vapur"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/KEDI_KANON.md
// Cuma gecesi: Sarıyer iskelesinde fenerli teyzeler, son vapurda mor çanta ya da köprüden karantinaya, eski karantina binasındaki
// kafesler, Anadolu Feneri iskelesinde Can ve denize atlayan bir kedi.
// Mekânlar: iskele/gece, vapur_guverte/gece, sokak/gece, mahzen/gergin, sariyer_sahil/gergin.
// Büyük kararlar: k9_kafes_ac / k9_kafes_foto (i1kb), k9_tekne_atla / k9_tekne_bagir (i2, süreli).
// Sonraki bölümlerin okuduğu küçük bayraklar: canta_takip / canta_birak, fener_can / fener_isaret, alici_kacti.

export const cast = {};

export const bolum9 = {
  start: 'i0',
  onceki: [
    ['Nihat Bey’in itirafını ona bıraktın: Begüm Hanım’a kendisi söyleyecek.', 'k8_nihat_affet'],
    ['Nihat Bey’in itirafını Tolga’ya teslim ettin.', 'k8_nihat_tolga'],
    ['Nihat Bey her şeyi aynı gece Begüm Hanım’a anlattı. Begüm Hanım ona ilk kez çay demledi.', 'k8_nihat_begum'],
    ['Mor çantada gerçek iki milyon var.', 'k8_para_gercek'],
    ['Mor çantada üstü gerçek, altı kâğıt bir fidye var.', 'k8_para_sahte'],
    ['Hasan Reis kırmızı teknenin pruvasına bir gaz lambası astı.', 'reis_lamba'],
    ['Hasan Reis motorunu hazırladı; gece Boğaz’ın ağzında bekleyecek.', 'reis_motor']],
  gorevler: [
    { id: 'k9_vapur', ad: 'Son vapur', alt: 'Aynı saatte iki yer: bir çanta, bir kafes. Sultan’a ulaş.',
      adimlar: [{ id: 'yol', ad: 'Karantinaya ulaş' }, { id: 'kafes', ad: 'Dördüncü kafesi bul' }, { id: 'iskele', ad: 'İskeleye yetiş' }], gerek: 2,
      odul: { guven: { takip: +1 }, not: 'Bütün Boğaz seni izliyor · ipucu: Sultan adını değil, sesini tanır.' } }],
  nodes: {
    i0: { set: 'iskele', mood: 'gece', bolum: 'Bölüm 9 · Son Vapur', on: ['begum', 'fikriye'], lines: [
      [N, 'Saat 19.40, Sarıyer iskelesi. Son vapurun motoru homurdanıyor. Rüzgâr kuzeyden, Karadeniz’den geliyor; soğuk.'],
      [N, 'İskelenin merdiveninde topuk sesleri. Begüm Hanım uzun bir palto, omzunda bir şal; saçları topuz değil, omuzlarında. Kırk yıldır kimse onu böyle görmemiş.'],
      [N, 'İskelenin her bankında bir teyze oturuyor, kucaklarında kapalı fenerler. Biri örgü örüyor, biri simit yiyor, biri boş bir taşıma çantasını dizinde tutuyor.'],
      ['fikriye', 'Fener yanınca hepimiz bakacağız. Kayalara, kumsala, teknelerin altına. Sen yalnızca bağır, gerisini biz duyarız.'],
      ['begum', 'Şalımı al. Sultan bunun kokusunu bilir. Tasma cebinde, değil mi? Kırmızı olan.'],
      [N, 'Şalı omzuna alıyor, cebindeki tasmayı yokluyorsun. Vapurun düdüğü çalıyor.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Getireceğim.', y: 1, guven: { begum: +1 }, cevap: 'Getir. Sonra ben de sana bir şey getiririm, bilmiyorum ne.' }, { t: '(şalı kokla)', y: 0 }, { t: 'Söz veremem.', y: -1, cevap: 'Verme. Sözlerden yoruldum zaten.' }] }],
      next: 'i0b' },

    i0b: { set: 'iskele', mood: 'gece', on: ['begum', 'fikriye'], lines: [
      [N, 'Telefonun titriyor. Nihat Bey arıyor, Rumelifeneri’nde Hasan Reis’in kulübesinden; sesi rüzgârın içinde ince.'],
      ['nihat', 'Ben buradayım. Kırmızı teknenin yanında. İki kâse koydum. Siz gidin, ben beklerim.'],
      ['begum', 'Nihat mı o? Ver bana. Hayır, verme. Söyle ona… söyle ona üşümesin.'],
      [N, 'Fikriye Teyze bastonunu iskelenin tahtasına vurup teyzelere işaret ediyor. Fenerler birer birer kucaklarda doğruluyor.'],
      [N, 'Vapurun iskele memuru “Son çağrı!” diye bağırıyor.']],
      ipucu: 'Gitmeden önce söylenen bir söz, dönüşte hatırlanır.',
      choices: [
        { t: 'Telefona: “Nihat Bey, Sultan’ı size getireceğim.”', to: 'i0e', set: 'nihat_soz', guven: { nihat: +1 } },
        { t: 'Telefonu Begüm Hanım’a uzat. “Siz söyleyin.”', to: 'i0e', set: 'nihat_begum_tel', guven: { begum: +1, nihat: +1 } }] },

    i0e: { set: 'iskele', mood: 'gece', on: ['begum'], lines: [
      [N, 'İskelenin merdiveninden biri koşarak iniyor. Nişantaşı’ndaki mama dükkânından Emre; elinde bir poşet, nefes nefese.'],
      [N, '“Gruptan duydum” diyor. “Dükkânı kapattım, taksiye bindim. Ton balıklısı. Korkmuş bir kedi her şeyi reddeder ama bunu reddetmez.”'],
      [N, 'Poşette üç kutu Japon maması ve küçük, katlanır bir kâse var. Emre poşeti uzatıyor; kime vereceğini bilemiyor.'],
      [N, 'Fikriye Teyze Emre’yi baştan aşağı süzüyor. “Mardinli mamacı” diyor. “Kızlar seni çok anlattı. Bu gece bizimlesin.” Emre ne diyeceğini bilemeyip bir banka oturuyor.']],
      ipucu: 'Bir kutu mama bu gece bir kedinin korkusunu yenebilir. Kimin elinde olacağı, nerede açılacağını belirler.',
      choices: [
        { t: 'Poşeti kendi çantana koy. Sultan’a sen ulaşacaksın.', to: 'i0c', set: 'i0_mama_sen' },
        { t: '“Rumelifeneri’ne, Nihat Bey’e götürebilir misin Emre?”', to: 'i0c', set: 'i0_mama_nihat' },
        { t: 'Poşeti Begüm Hanım’a ver. “Siz taşıyın.”', to: 'i0c', set: 'i0_mama_begum' }] },

    i0c: { set: 'iskele', mood: 'gece', on: ['begum'], lines: [
      [N, 'Telefonun öbür ucunda uzun bir sessizlik oluyor. Sonra Nihat Bey “Bekliyorum” diyor, o kadar.', 'nihat_soz'],
      [N, 'Begüm Hanım telefonu alıyor, bir şey diyemiyor. Sonunda “Nihat, üşüme” diyor ve telefonu sana geri veriyor; elleri titriyor.', 'nihat_begum_tel'],
      [N, 'Vapurun düdüğü ikinci kez çalıyor.']],
      route: [['plan_vapur', 'i1u'], ['', 'i1j']] },

    i1u: { set: 'vapur_guverte', mood: 'gece', on: [], lines: [
      [N, 'Vapur iskeleden ayrılırken mor çantayı arka banka bırakmak için eğiliyorsun. Bankın altında, tahtaya çakıyla kazınmış taze bir yazı var.'],
      [N, '“ANF 01.00.” Talaşı hâlâ tahtanın üstünde; biri bunu bu akşam kazımış. Altında küçük bir ok, kuzeyi gösteriyor.'],
      [N, 'Pazar arabalı teyze yanına oturmuş, yazıyı senin gördüğün gibi o da görüyor. Gözlüğünü indirip sana bakıyor.'],
      [N, 'Salonun camının arkasında kasketli adam gazetesini açıyor. Gazete bugünün değil; geçen haftanın, ters tutulmuş.']],
      ipucu: 'Biri bu banka bir saat bıraktı. Kime bıraktığı, gece kimin nerede olacağını söylüyor olabilir.',
      choices: [
        { t: 'Yazının fotoğrafını çek, Tolga’ya gönder.', to: 'i1v', set: 'i1_yazi_tolga' },
        { t: 'Teyzeye fısılda: “Gruba yazın. Anadolu Feneri, gece bir.”', to: 'i1v', set: 'i1_yazi_teyze' },
        { t: 'Çantayı yazının üstüne koy. Kimse görmesin.', to: 'i1v', set: 'i1_yazi_sakla' }] },

    i1v: { set: 'vapur_guverte', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Güvertede yirmi kadar yolcu var; aralarında oltasıyla bir balıkçı, el ele iki genç ve gazete okuyan kasketli adam. Gece gazete okuyan biri.'],
      [N, 'Mor çantayı bankta bırakıp bir sıra öne geçiyorsun. Tolga salonun içinde sivil, elinde bir gazete, burnu kızarmış; sana bakmıyor, ama bakıyor.'],
      [N, 'Pazar arabalı teyze de peşinden gelip yanına oturuyor, seni süzüyor. “Sen o bakıcısın” diye fısıldıyor. “Gruptayım. Merak etme, kimseye söylemem.” Sonra yüksek sesle simit teklif ediyor.'],
      [N, 'Anadolu Kavağı’na yaklaşırken kasketli adam gazetesini katlıyor, kalkıyor ve geçerken çantayı omzuna alıyor. Hiç durmadan.'],
      [N, 'Tolga salonun camının arkasından sana bakıyor ve gazetesinin kenarına bir şey yazıp camın önüne bırakıyor: “Yanındayım.” Sonra hapşırıyor.'],
      [N, 'Vapur iskeleye yanaşıyor. Adam ilk inenlerden biri.']],
      ipucu: 'Çantanın peşinden gidersen Can’a ulaşırsın; bırakırsan Sultan’a bir adım yaklaşırsın.',
      choices: [
        { t: 'Kasketlinin arkasından in. Yakın dur.', to: 'i1vb', set: 'canta_takip', guven: { tolga: +1 }, adim: 'k9_vapur.yol' },
        { t: 'Tolga takip etsin. Sen Lara’yı ara: “Kavak’a gel.”', to: 'i1vb', set: 'canta_birak', guven: { takip: +1 }, adim: 'k9_vapur.yol' }] },

    i1vb: { set: 'iskele', mood: 'gece', on: ['tolga', 'can?canta_takip'], lines: [
      [N, 'Anadolu Kavağı’nın balık lokantaları kapanmış. Kasketli yokuşa sapıyor, bekleyen bir arabanın kapısı açılıyor. İçinde Can.', 'canta_takip'],
      [N, 'Tolga kasketlinin peşinden gidiyor; sen iskelede kalıp Lara’yı arıyorsun. Beş dakika sonra Tolga’dan mesaj: “Can. Arabada. Çantayı açıyor. Taksiyle geliyorum, iskelede bekle.”', 'canta_birak'],
      [N, 'Can fermuarı açıp bir deste çıkarıyor, sonra bir deste daha. Yüzünde bir çocuğun doğum günü gülümsemesi var.', 'canta_takip&k8_para_gercek'],
      [N, 'Can bir deste çıkarıyor, sonra altındakini. Beyaz kâğıt. Bir küfür, kâğıtlar havaya uçuyor, araba hızla yokuşa çıkıyor.', 'canta_takip&k8_para_sahte'],
      [N, 'On dakika sonra Tolga taksiden iniyor, nefes nefese. “Desteleri saydı” diyor. “Gülüyordu, doğum günü çocuğu gibi.”', 'canta_birak&k8_para_gercek'],
      [N, 'On dakika sonra Tolga taksiden iniyor, nefes nefese. “Üstteki destelerin altından beyaz kâğıt çıktı” diyor. “Küfretti, kâğıtları camdan savurdu, gazladı.”', 'canta_birak&k8_para_sahte'],
      [N, 'Araba kuzeye, Poyrazköy yoluna, Anadolu Feneri’ne gidiyor. Bankın altındaki yazının gösterdiği yöne.', 'canta_takip'],
      [N, 'Tolga arabanın kuzeye, Poyrazköy yoluna saptığını görmüş. Anadolu Feneri. Bankın altındaki yazının gösterdiği yön.', 'canta_birak'],
      [N, 'Tolga telefonuna bakıyor. “Bankın fotoğrafını aldım” diyor. “Gece bir, Anadolu Feneri. Can’ın planı buymuş, şimdi erkene aldı.”', 'i1_yazi_tolga'],
      [N, 'Telefonun titriyor. Fikriye Teyze’nin grubu: “Kızlar, Anadolu Feneri, gece bir. Poyrazköy’dekiler fenerlerini alsın.” Pazar arabalı teyze hızlı yazıyor.', 'i1_yazi_teyze'],
      [N, 'Bankın altındaki yazıyı kimseye göstermedin. Can’ın arabasının nereye gittiğini artık yalnızca sen biliyorsun.', 'i1_yazi_sakla'],
      [N, 'İskeledeki yedi sokak kedisi simit kokusunu almış, Tolga’nın arkasından bir alay gibi yürüyor. Tolga’nın gözleri sulanıyor; alerji mi duygu mu, kimse sormuyor.'],
      ['tolga', 'Arabam Sarıyer’de kaldı. Bir araç lazım, hemen.']],
      ipucu: 'Gecenin bu saatinde Kavak’ta iki şey bulunur: bir taksi ya da bir tanıdık.',
      choices: [
        { t: 'Taksi durağına koş.', to: 'i1x', set: 'kavak_taksi' },
        { t: 'Necmi’yi ara. Kamyonetiyle Kavak’ta olabilir.', to: 'i1x', set: 'kavak_necmi', guven: { fikriye: +1 } }] },

    i1x: { set: 'sokak', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Necmi telefonu ilk çalışta açıyor. “Kavak’tayım zaten” diyor. “Kahvedeyim. Kedi işi varsa ben varım.” İki dakika sonra kamyonetin kasasındaki kafesler şıngırdıyor.', 'kavak_necmi'],
      [N, 'Kamyonetin şoför koltuğunda Necmi, kasada boş kafesler, ön koltukta sen ve Tolga. Necmi “Bu yolları ben bilirim” diyor ve farları söndürüyor.', 'kavak_necmi'],
      [N, 'Taksinin şoförü genç. Aynadan bakıp “Siz Sultan’ın bakıcısı değil misiniz?” diyor. “Annem gruptan. Şu an Garipçe’de, elinde fener.”', 'kavak_taksi'],
      ['tolga', 'Öndeki arabayı kaybetme.'],
      [N, 'Şoför gülüyor. “Bu yolda kaybolacak yer yok” diyor. “Ya denize gidersin ya ormana.” Gaza basıyor.', 'kavak_taksi'],
      [N, 'Yolun ortasında bir tilki duruyor, farlara bakıyor, sonra geçiyor. Önde Can’ın arabasının stop lambaları kayboluyor.'],
      [N, 'Karantina binasının arka yolunda Lara’nın pembe arabası park etmiş. Ali ile Lara çoktan duvarın dibindeler.']],
      next: 'i1kc' },

    i1j: { set: 'sokak', mood: 'gece', on: ['lara', 'ali'], lines: [
      [N, 'Lara’nın pembe arabası köprüden Asya yakasına geçiyor. Lady Fıstık arkada, “K9” yelekli. Ali yanında, veteriner çantası kucağında.'],
      ['lara', 'Bu araba bir kedi için ilk defa bu kadar hızlı gidiyor. Fıstık veterinere bile böyle gitmedi.'],
      ['ali', 'Fıstık’ın veterineri kim? Söyle, bir konuşayım. Bu kedinin tırnakları bakımsız.'],
      ['lara', 'Fıstık’ın tırnakları sanat. Sen kazların avukatısın, kediden ne anlarsın?'],
      [N, 'Ali gülüyor, Lara da. Köprünün ışıkları arabanın içinden bir bir geçiyor.'],
      ['lara', 'Bir şey diyeceğim ikinize de. Bu gece bitince ben de kamerayı kapatacağım. Bir haftalığına. Belki.'],
      [N, 'Ali dönüp sana bakıyor; ikinizin de aklından aynı şey geçiyor: Lara’nın ağzından “belki” ilk kez çıkıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Fıstık duyuyor.' }, { t: '(Fıstık’a bak)', y: 0 }, { t: 'Kavga etmeyin.', y: -1, cevap: 'Kavga değil bu. Tanışma.' }] }],
      ipucu: 'Bir sözün arkasında durmasını istemek, ona güvendiğini söylemektir.',
      choices: [
        { t: '“Tutarsan sözünü, ilk kahve benden.”', to: 'i1l', set: 'lara_kamera_soz', guven: { takip: +1 } },
        { t: '“Kapatma. Bu gece herkes görsün.”', to: 'i1l', set: 'lara_kamera_acik', guven: { takip: +1 } }] },

    i1l: { set: 'sokak', mood: 'gece', on: ['lara', 'ali'], lines: [
      [N, 'Poyrazköy yolunda pembe arabanın arka lastiği bir patlamayla iniyor. Araba sağa yatıyor; Lara direksiyonu bırakmadan bağırıyor.'],
      [N, 'Karantinaya üç kilometre var. Saat dokuza yirmi beş var. Bagajda bir yedek lastik, yarım bir kriko ve Fıstık’ın kırk tane fırçası.'],
      [N, 'Fıstık arka koltukta yeleğini çekiştiriyor. Lara’nın telefonunda teyzelerin mesajları birbiri ardına düşüyor: “Neredesiniz?” “Fenerler hazır.” “Kurabiye var.”'],
      ['ali', 'Barınağın minibüsünün lastiğini haftada bir değiştiririm. On dakika.'],
      ['lara', 'On dakika yok. Ormandan yürürsek yirmi dakika. Ya da Necmi’yi ararız, Kavak’taysa beş dakikada gelir.']],
      ipucu: 'Üç yol, üç zaman. Hangisinin kimin elinde olduğuna bak.',
      choices: [
        { t: 'Krikoyu tut, Ali lastiği değiştirsin.', to: 'i1k', set: 'i1_lastik_ali' },
        { t: '“Arabayı bırakalım. Ormandan yürüyoruz.”', to: 'i1k', set: 'i1_lastik_yuru' },
        { t: 'Necmi’yi ara.', to: 'i1k', set: 'i1_lastik_necmi' }] },

    i1k: { set: 'sokak', mood: 'gece', on: ['lara', 'ali'], lines: [
      [N, 'Ali lastiği yedi dakikada değiştiriyor; ellerini Lara’nın eşofmanına siliyor. Lara bir şey demiyor, bu gece ilk kez.', 'i1_lastik_ali'],
      [N, 'Necmi’nin kamyoneti dört dakikada geliyor; kasada boş kafesler şıngırdıyor. “Kedi işi varsa ben varım” diyor ve farları söndürüp ormana sapıyor.', 'i1_lastik_necmi'],
      [N, 'Lara serçe parmağını uzatıyor. “Bir hafta” diyor. “Fıstık şahit.”', 'lara_kamera_soz'],
      [N, 'Lara telefonu ön cama sabitliyor. “O zaman canlı” diyor. “Teyzeler de izlesin.”', 'lara_kamera_acik'],
      [N, 'Karantinanın arka yoluna ormanın içinden, pembe arabayı yolda bırakıp yürüyerek varıyorsunuz.', 'i1_lastik_yuru'],
      [N, 'Karantinanın arka yolunda arabayı uzağa bırakıp ormanın içinden yürüyorsunuz. Lara spor ayakkabılarının bağcıklarını sıkıp önden yürüyor; dikenler eşofmanına takılıyor.', '!i1_lastik_yuru'],
      [N, 'Duvarın dibinde bekçinin köpeği bir gözünü açıyor, sonra öbürünü. Lara cebinden teyzelerin kurabiyesinden birini atıyor; köpek kurabiyeyi alıp yatıyor.'],
      ['ali', 'Saat dokuza yirmi var. Vapur çoktan Kavak’a vardı; Can her an burada olabilir.'],
      [N, 'Ali duvarın dibinde bir an duruyor. Elleri, ameliyattaki gibi titremiyor ama kalbinin sesini neredeyse duyuyorsun.'],
      ['ali', 'Stajda bu binada bir köpeği kaybettim. Gemiden indirdiler, kurtaramadım. O günden beri buraya gelmedim.']],
      ipucu: 'Korkan birine ne söylediğin, onunla aynı kapıdan girip girmeyeceğinizi belirler.',
      choices: [
        { t: 'Elini tut. “Bu sefer kurtaracağız.”', to: 'i1kc', set: 'ali_el', guven: { ali: +1 } },
        { t: '“Bekle burada. Ben ve Lara gireriz.”', to: 'i1kc', set: 'ali_bekle', guven: { takip: +1 } }] },

    i1kc: { set: 'mahzen', mood: 'gergin', on: ['ali', 'lara'], lines: [
      [N, 'Ali elini sıkıyor, bırakmıyor. Birlikte duvardan atlıyorsunuz.', 'ali_el'],
      [N, 'Ali başını iki yana sallıyor. “Hayır” diyor. “Bir kere kaçtım, yeter.” Önden o atlıyor.', 'ali_bekle'],
      [N, 'Taş zeminli bir koridor. Duvarda yarısı silinmiş eski bir yazı: “Karantina · Giriş yasaktır · 1931.” Fenerinin ışığında tozlar uçuşuyor.'],
      [N, 'Koridorun sonunda metal, sürgülü bir kapı. Eksperin kaydındaki kapı.'],
      [N, 'Sürgüyü planladığınız gibi önce yağlıyorsunuz. Kapı tek bir ses çıkarmadan açılıyor.', 'g6_plan_dogru'],
      [N, 'Sürgü bağırarak açılıyor. Üçünüz de donup kalıyorsunuz. Dışarıdan bir köpek havlıyor, sonra susuyor.', '!g6_plan_dogru'],
      [N, 'İçeride karanlıkta onlarca kafes var. Kafeslerin birinden bir papağan Arapça bir şey söylüyor.'],
      [N, 'Koridorun öbür ucunda bir el feneri yanıyor. Ayak sesleri. Bekçi.']],
      sure: 8,
      ipucu: 'Bir bekçiden saklanmak zaman kazandırır; onunla konuşmak bir kapı açar.',
      choices: [
        { t: 'Kafeslerin arkasına çömel. Nefesini tut.', to: 'i1kd', set: 'bekci_saklan', guven: { takip: +1 } },
        { t: 'Ali’yi öne it: “Veteriner kontrolü!”', to: 'i1kd', set: 'bekci_ali', guven: { ali: +1 } },
        { t: 'Donup kal.', to: 'i1kd', set: 'bekci_don', varsayilan: true }] },

    i1kd: { set: 'mahzen', mood: 'gergin', on: ['ali', 'lara'], lines: [
      [N, 'Bekçinin feneri kafeslerin üstünden geçip gidiyor. Adam homurdanarak bir sigara yakıyor ve dışarı çıkıyor.', 'bekci_saklan'],
      [N, 'Ali öne çıkıp barınağın kimliğini gösteriyor. “Tarım Bakanlığı adına kontrol” diyor, sesi titremeden. Bekçi kimliğe bakmadan başını sallayıp çekiliyor.', 'bekci_ali'],
      [N, 'Bekçinin feneri tam yüzüne geliyor. Bir saniye ikiniz de donuyorsunuz. Sonra Lara arkadan teyzelerin kurabiyesini uzatıyor; bekçi kurabiyeyi alıp hiçbir şey görmemiş gibi dönüyor.', 'bekci_don'],
      ['lara', 'Teyzelerin kurabiyesi. Köpek de yedi, bekçi de. Bu kurabiyeler silah.']],
      next: 'i1f' },

    i1f: { set: 'mahzen', mood: 'gergin', on: ['lara', 'ali'], lines: [
      [N, 'Lara’nın sırtındaki çantada Lady Fıstık huzursuz. Başını çantanın ağzından çıkarmış, burnu durmadan oynuyor; koridorun derinliğine bakıp tıslıyor.'],
      ['lara', 'Sultan’ın kokusunu aldı. Kafede de böyle yapmıştı, otoparkta da. Fıstık onu sevmez ama unutmaz.'],
      [N, 'Fıstık çantadan çıkmak için tırmalamaya başlıyor. Karanlıkta onlarca kafes, bir papağan ve bir sürü yabancı koku var.'],
      ['ali', 'Bırakırsak kaybolabilir. Ama burnu bizim fenerimizden iyi.'],
      [N, 'Koridorun derinliğinden ince, iki heceli bir ses geliyor; sonra kesiliyor. Fıstık donup kalıyor, kulakları ileri dönük. Üçünüz de nefesinizi tutuyorsunuz.']],
      ipucu: 'Bir rakibin burnu bu gece en iyi müttefikin olabilir. Ya da bir kediyi daha kaybedersin.',
      choices: [
        { t: 'Fıstık’ı bırak. Önden gitsin, siz arkasından.', to: 'g9ara', set: 'i1_fistik_birak' },
        { t: 'Fıstık’ı tasmasıyla bırak, ucunu Lara tutsun.', to: 'g9ara', set: 'i1_fistik_tasma' },
        { t: '“Çantada kalsın. Bu gece bir kedi yeter.”', to: 'g9ara', set: 'i1_fistik_canta' }] },

    g9ara: { set: 'mahzen', mood: 'gergin', on: [], lines: [
      [N, 'Kafeslerin hepsi numaralı. Dördüncüyü bulman lazım.'],
      [N, 'Fıstık önden koşuyor, sağdaki taş duvarın dibinde durup patisiyle bir kafesin kapısını yokluyor. Lara fısıldıyor: “Orada. Ya da oradaydı.”', 'i1_fistik_birak'],
      [N, 'Tasma Lara’nın elinde geriliyor; Fıstık sağdaki duvara doğru çekiyor. Peşinden yürüyorsunuz, adım adım.', 'i1_fistik_tasma'],
      [N, 'Fıstık çantada sessizleşmiş. Karanlıkta yalnızca fenerin ve kendi nefesin var.', 'i1_fistik_canta']],
      ipucu: 'ANF-04. Dördüncü kafes. Bir kâse, bir koku.',
      oyun: { tur: 'ara', soru: 'Karanlıkta dördüncü kafesi bul.', gerek: 2, hak: 4, noktalar: [
        { yer: 'sag_raf', ad: 'Duvar dibindeki kafes', t: 'Taş duvarın dibinde 04 numaralı kafes. Kapısı açık, içi boş. Battaniye hâlâ sıcak; Sultan birkaç dakika önce buradaydı.' },
        { yer: 'sandik', ad: 'Taş basamaklar', t: 'Basamağın üstünde altın şeritli, porselen bir kâse. Nihat Bey’in kâselerinden biri. Can buraya bile getirmiş.' },
        { yer: 'kemer_yani', ad: 'Kemerin yanı', t: 'Kemerin dibinde kırmızı kadife bir tasma parçası. Tokası yalının merdiveninde kalan tasmanın öbür yarısı.' },
        { yer: 'mum', ad: 'Işık giren kemer', bos: true, t: 'Kemerin altında eriyip sönmüş bir mum. Kaçakçılar bile elektrik faturasından kaçıyor.' },
        { yer: 'zemin', ad: 'Taş zemin', bos: true, t: 'Zeminde fare izleri var. Karantinanın tek gönüllü bekçileri.' }] },
      choices: [
        { t: 'Dördüncü kafesi buldun. Boş, ama sıcak.', to: 'i1kb', sonuc: 'tamam', set: 'g9_kafes', adim: 'k9_vapur.kafes' },
        { t: 'Karanlıkta yolunu kaybettin.', to: 'i1kb', set: 'g9_kafes_yok' }] },

    i1kb: { set: 'mahzen', mood: 'gergin', on: ['ali', 'lara', 'tolga?plan_vapur'], lines: [
      [N, 'Fenerini kafeslerin üstünde gezdiriyorsun. Bir papağan, iki tilki, bir Bengal kedisi, bir kaplumbağa. Hepsinin üstünde etiket: “DXB.” “DOH.” “RUH.”'],
      ['ali', 'Bunlar kaçak. Hepsi. Bir şebeke. Sultan bunlardan yalnızca biri.'],
      [N, 'Tolga kapıda beliriyor, nefes nefese. “Can iskeleye indi” diyor. “Elinde bir taşıma çantası var.”', 'plan_vapur'],
      [N, 'Uzaktan bir tekne motorunun çalıştığı duyuluyor.'],
      ['lara', 'Ne yapıyoruz? Bu hayvanları burada mı bırakıyoruz?'],
      [N, 'Kafeslerin birinde bir tilki yavrusu Lara’nın parmağını yalıyor. Lara ağlamamak için dudağını ısırıyor.'],
      [N, 'Papağan kafesinin parmaklıklarına tutunup bir kez daha bağırıyor. Ali “Bu kelimeyi bir gemici öğretmiş” diyor. “Burada çok gemi geçmiş.”'],
      [N, 'Ali kafeslere bakıyor, sonra sana. Kafesleri açmak dakikalar sürer. Sultan’ın dakikası yok.']],
      ipucu: 'Bu kafeslerdeki her hayvan bir başka Sultan. Ama senin Sultan’ın iskelede.',
      choices: [
        { t: 'Kafesleri açmaya başla. Ali’yle, bir kafes, bir kafes daha.', to: 'i1z', set: 'k9_kafes_ac', guven: { ali: +2 },
          buyuk: 'Karantinadaki bütün kafesleri Ali’yle birlikte açtın.' },
        { t: 'Lara fotoğraflasın, Tolga’ya göndersin. Sen iskeleye koş.', to: 'i1z', set: 'k9_kafes_foto', guven: { takip: +1, tolga: +1 },
          buyuk: 'Kafesleri fotoğraflattın ve Sultan’a koştun.' }] },

    i1z: { set: 'iskele', mood: 'gece', on: ['ali'], lines: [
      [N, 'Kafesler açılıyor. Papağan uçmuyor, Ali’nin omzuna konuyor. Tilkiler kaçmıyor, köşeye büzülüyor. Ali “Yavaş” diyor, “hepsi yavaş.”', 'k9_kafes_ac'],
      [N, 'Kaplumbağayı kucaklayıp son kafesten çıktığında motor sesi büyümüş. Koşuyorsun.', 'k9_kafes_ac'],
      [N, 'Lara her kafesin fotoğrafını çekiyor. Sen kapıdan çıkıp kayalardan iskeleye koşuyorsun. Arkandan papağan “Habibi!” diye bağırıyor.', 'k9_kafes_foto'],
      [N, 'Rıfat Usta’nın fenerini yakıyorsun. Ağır, sarı bir ışık kayalara düşüyor.'],
      [N, 'İskelenin başında bir araba duruyor. Gulf Pets’in adamı iniyor, telefonla bağırıyor: “Deal is off. Bütün polisler bunu biliyor!”', 'k6_gulf_ifsa'],
      [N, 'Gulf Pets’in adamı telefonunda kargo terminalinin iptal mesajını okuyor, küfrediyor, arabasına binip gidiyor.', 'alici_foto'],
      [N, 'Can iskelenin ucunda, beyaz, hızlı bir teknenin yanında. Elinde bir taşıma çantası. Çantanın içinden bir ses geliyor; iki heceli.'],
      [N, 'Can telefona bağırıyor: “Ne demek uçak yok? Ne demek kafes alınmıyor? Ben parasını ödedim!” Telefon kayalara çarpıp parçalanıyor.'],
      [N, 'Kayaların arasından, karşı kıyıdan, Rumelifeneri’nden ince bir sis düdüğü geliyor. Sultan’ın çantası bir anda sessizleşiyor; dinliyor.']],
      ipucu: 'Fener ya bir yüzü kör eder ya bir kıyıya haber verir.',
      choices: [
        { t: 'Feneri Can’ın yüzüne tut. Gözünü al.', to: 'i2', set: 'fener_can', guven: { tolga: +1 } },
        { t: 'Feneri karşı kıyıya çevir. Yak, söndür, yak.', to: 'i2', set: 'fener_isaret', guven: { fikriye: +1 } }] },

    i2: { set: 'sariyer_sahil', mood: 'gergin', on: ['can'], sure: 8, lines: [
      [N, 'Fenerin ışığı Can’ın yüzüne vuruyor. Gözlerini kısıp elini kaldırıyor, bir adım geri çekiliyor; teknenin halatı elinden kayıyor.', 'fener_can'],
      [N, 'Feneri yakıp söndürüyorsun. Karşı kıyıda, Rumelifeneri’nde, önce bir ışık yanıyor, sonra on, sonra yüz. Teyzeler cevap veriyor.', 'fener_isaret'],
      ['can', 'Bakıcı! Yine sen. Yetti artık. Kedi gidiyor, ben de gidiyorum.'],
      ['can', 'Alıcı gitti, kargo iptal, teyzem kâğıt yolladı. Bari kediyi kendim satarım. Yunanistan’da da şeyh var.', 'k8_para_sahte'],
      ['can', 'Para bende, kedi bende. Teyzem bir kedi daha alır. Herkes mutlu.', 'k8_para_gercek'],
      [N, 'Can tekneye atlayıp motoru çalıştırıyor. Tekne iskeleden ayrılmaya başlıyor; arasında iki metre var.']],
      ipucu: 'Atlarsan Can’ı durdurabilirsin. Bağırırsan Sultan seni duyar.',
      choices: [
        { t: 'Koş. Atla. Teknenin kıçına.', to: 'i2b', set: 'k9_tekne_atla', guven: { begum: +1 }, adim: 'k9_vapur.iskele',
          buyuk: 'Anadolu Feneri’nde Can’ın teknesine atladın.' },
        { t: 'Bağır. Bütün sesinle.', to: 'i2b', set: 'k9_tekne_bagir', guven: { takip: +1 }, adim: 'k9_vapur.iskele',
          buyuk: 'İskelenin ucundan Sultan’a bütün sesinle bağırdın.' },
        { t: 'Donup kal.', to: 'i2b', set: ['k9_tekne_bagir', 'k9_dondu'], varsayilan: true,
          buyuk: 'Tekne giderken iskelede donup kaldın; sesin sonra geldi.' }] },

    i2b: { set: 'sariyer_sahil', mood: 'gergin', on: ['can', 'tolga'], lines: [
      [N, 'Koşuyorsun, atlıyorsun. Bir saniye havadasın, sonra teknenin kıçına düşüyorsun; dizin tahtaya çarpıyor. Can dönüp bağırıyor, tekne sallanıyor.', 'k9_tekne_atla'],
      [N, 'Çanta kayıyor, fermuarı yarıya kadar açılıyor.', 'k9_tekne_atla'],
      [N, 'Bir an hiçbir şey yapamıyorsun. Sonra sesin geliyor, kendi sesin, beklemediğin kadar yüksek.', 'k9_dondu'],
      [N, '“Balıkçı!” diye bağırıyorsun. Sultan’ın eski adı fenerin kayalarında yankılanıyor.', 'balikci_sor'],
      [N, '“Sultan!” diye bağırıyorsun. Sesin fenerin kayalarında yankılanıyor.', '!balikci_sor'],
      [N, 'Çantanın içinde bir şey kıpırdıyor. Bir baş çıkıyor, kulaklar dik. Beyaz bir pati fermuarı sonuna kadar itiyor.'],
      [N, 'Sultan çantadan fırlıyor. Bir an teknenin kenarında duruyor, bir gözü mavi, bir gözü kehribar, fenerin ışığında.'],
      [N, 'Sonra kara suya atlıyor.'],
      [N, 'Kayalarda Lady Fıstık iskelenin ucuna koşuyor, suya bakıp bir kez, uzun uzun miyavlıyor. Lara onu kucaklarken ilk kez Fıstık’ın sesinin titrediğini duyuyorsun.', 'i1_fistik_birak'],
      [N, 'Lara’nın elindeki tasma geriliyor. Fıstık iskelenin ucunda dikilmiş, Sultan’ın atladığı yere bakıyor; Lara onu bırakmıyor, o da gitmiyor.', 'i1_fistik_tasma'],
      [N, 'Lara’nın sırtındaki çantadan Fıstık’ın tiz bir sesi yükseliyor. Çanta çalkalanıyor; Lara iki eliyle bastırıyor.', 'i1_fistik_canta']],
      next: 'i3' },

    i3: { set: 'sariyer_sahil', mood: 'gergin', on: ['tolga', 'ali'], lines: [
      [N, 'Su kapkara. Fenerinle denizi tarıyorsun; bir köpük, bir dalga, bir poşet.'],
      [N, 'Ali iskelenin ucuna diz çöküp suya bakıyor. Tolga telsize bir şey söylüyor, sesi titriyor.'],
      [N, 'Bir an, çok uzakta, kuzeye doğru küçük, beyaz bir baş görüyorsun. Sonra karanlık onu yutuyor.'],
      [N, 'Karşı kıyıda, Rumelifeneri’nde, kırmızı teknenin pruvasında Hasan Reis’in lambası yanıyor.', 'reis_lamba'],
      [N, 'Boğaz’ın ağzında bir motorun projektörü suyu tarıyor. Hasan Reis.', 'reis_motor'],
      [N, 'Ali suya atlamak için ceketini çıkarıyor. Tolga kolundan tutuyor. “Gece, akıntı, bir kilometre” diyor. “Sen de kaybolursun.”'],
      [N, 'Telefonun elinde. İlk kimi arayacaksın?']],
      ipucu: 'Bir anneye haber vermek, bir orduya haber vermekten zordur.',
      choices: [
        { t: 'Begüm Hanım’ı ara. “Denize atladı. Yüzüyor.”', to: 'i4', set: 'i9_begum_ara', guven: { begum: +1 } },
        { t: 'Fikriye Teyze’yi ara. “Bütün fenerler kuzey kıyısına.”', to: 'i4', set: 'i9_fikriye_ara', guven: { fikriye: +1 } }] },

    i4: { set: 'sariyer_sahil', mood: 'gergin', son: true, on: ['tolga', 'ali'], lines: [
      [N, 'Begüm Hanım’ın sesi bir an kesiliyor. Sonra çok sakin bir sesle “Yüzmeyi bilir” diyor. “Bilmese bile öğrenir. Benim kedim o.”', 'i9_begum_ara'],
      [N, 'Fikriye Teyze tek kelime etmiyor; telefonu kapatıp gruba sesli mesaj atıyor. Bir dakika sonra Rumelifeneri’nden Kilyos’a kadar bütün kıyı ışıklanıyor.', 'i9_fikriye_ara'],
      [N, 'Ali iskelenin ucunda, suyun başında. Tolga yanında. Sen fenerinle kara suya bakmaya devam ediyorsun.'],
      [N, 'Vapurdaki teyzenin yazdığı mesaj gruba yayılmış: Poyrazköy’den gelen iki teyzenin fenerleri kayalarda, Anadolu Feneri’nin hemen altında yanıyor.', 'i1_yazi_teyze'],
      [N, 'Tolga telsize bankın altındaki saati okuyor: “Gece bir planı iptal, tekne erken çıktı.” Sahil güvenliğin projektörü güneyden yaklaşıyor.', 'i1_yazi_tolga'],
      [N, 'Çantandaki Emre’nin poşetini açıp bir kutuyu iskelenin ucunda açıyorsun. Ton balığının kokusu rüzgârla kuzeye gidiyor; belki bir burun yakalar.', 'i0_mama_sen'],
      [N, 'Emre’den bir fotoğraf geliyor: kırmızı teknenin yanında iki porselen kâse ve aralarında açılmış üç kutu ton balıklı mama. Nihat Bey yanında, fenerle.', 'i0_mama_nihat'],
      [N, 'Begüm Hanım’dan bir fotoğraf geliyor: Sarıyer iskelesinin ucunda, paltosuyla diz çökmüş, Emre’nin kutularını açmış. Bütün iskele kedileri etrafında.', 'i0_mama_begum']],
      gelecek: 'Final: bir gece, bir kilometre deniz, kırmızı bir tekne, iki porselen kâse ve yedi yıl önce aynı yerde bulunmuş bir kedi.' }
  }
};
