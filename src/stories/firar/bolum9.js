import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 9: "Kına Gecesi"
// Kanon: docs/FIRAR_KANON.md
// Mekânlar: bahce (babaannenin avlusu, kına gecesi; zeytinlik, gece), ev (babaannenin odası).
// KARAKTERLER: nebahat, husnu, nehir, baris, gonul, anne, baba, turan, efe, haluk, memur (telefonda).
// Okunan önceki bayraklar: rusvet_red / rusvet_oyun / rusvet_kabul, delil_vekalet, delil_banka, delil_tapu, delil_epikriz, delil_kooperatif,
//   kimlik_al / baba_verdi / kimlik_babada / kimlik_birak, not_goster, rapor_temiz / rapor_supheli, noter_nehir / noter_baris / noter_ikisi,
//   gonul_dost / gonul_soz, efe_baba_yaz, haluk_anla / haluk_kars, el_haluk.
// Bu bölümün bayrakları:
//   tepsi_sen / tepsi_nehir / tepsi_gonul         kına tepsisini kim taşıyor
//   an_baris / an_nehir / an_aile                 ceviz ağacının altında kiminle
//   yuz_banka / yuz_vekalet / yuz_kayit / yuz_baba   zeytinlikte Turan'la yüzleşme (yuz_vekalet, yuz_kayit: Turan itiraf eder)
//   sir_sahiplen / sir_gul / sir_babaanne         Facebook sırrı ortaya dökülünce
//   sahit_baba / sahit_gonul / sahit_sen          nikâh şahidi kim olsun

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g9soguk (kapıda damat, "Kına gecesine damat girmez"); görev r9_kina, yan r9_yan.
//   i0b bölündü (i0b3: kına yakılıyor). g9sira (sıra): doksan iki yaşındaki teyzenin kına usulü -> g9_kina_usul / g9_kina_karisik (i0c'de anılır)
//   i0e bölündü (i0e2: ustura). g9ara (ara): Rıfat Dede'nin tıraş takımı kahvede -> g9_tiras_tam / g9_tiras_eksik (i0e2'de anılır)
//   i1c bölündü (i1c2: Efe gülüyor). g9kanit (kanıt): damda Efe "Aşk nasıl bir şey?" -> g9_ask_cevap / g9_ask_bos (i1d'de anılır)
//   i3 süreli karar (varsayılan sir_babaanne). Geri çağrı: g4_babaanne_soz (i0d). i1e'de annen, i3'te Turan Amca, i4'te Hüsnü sahnede. Zeytinlikteki yüzleşmeye ve delillere dokunulmadı.
export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  onceki: [
    ['Babaannen saati çizdi. Altına bir de vapur.'],
    ['Doktor raporu temiz yazdı.', 'rapor_temiz'],
    ['Noterde vekâletnamenin saati çıktı: babaannen o gün hastanedeydi.', 'delil_vekalet'],
    ['Noterin önünde Turan Amca elini uzattı: “Zeytinliğin yarısı senin.”'],
    ['Bu akşam kına gecesi.']],
  gorevler: [
    { id: 'r9_kina', ad: 'Kına gecesi', alt: 'Bir avlu, bir tepsi, bir köy. Yarın on birde nikâh.',
      adimlar: [{ id: 'kina', ad: 'Kınayı usulüyle yak' }, { id: 'tiras', ad: 'Rıfat Dede’nin tıraş takımını bul' }, { id: 'ask', ad: 'Efe’nin sorusuna bir cevap göster' }, { id: 'sahit', ad: 'Bir şahit seç' }], gerek: 3,
      odul: { set: 'r9_kina', not: 'Avucunda kına, cebinde babaannenin on dokuz yaşındaki fotoğrafı.' } },
    { id: 'r9_yan', ad: 'Zeytinlikte gece', yan: true, alt: 'Bir abi, bir kardeş, bir sır.',
      adimlar: [{ id: 'yuz', ad: 'Zeytinlikte bir yol seç' }, { id: 'sir', ad: 'Facebook sorusuna bir cevap ver' }],
      odul: { not: 'Baban yolda bir şey söylemedi. Ama bir ara omzuna dokundu.' } }],
  nodes: {
    g9soguk: { set: 'bahce', mood: 'gece', soguk: true, lines: [
      [N, 'Bir avluda kırmızı kurdeleler. Bakır bir tepside on iki mum.'],
      [N, 'Kapıda lacivert ceketli bir gölge. Bir teyze bağırıyor: “Damat burada!”'],
      [N, 'Kına gecesine damat girmez. Cezası var.']],
      next: 'i0' },

    i0: { set: 'bahce', mood: 'gece', bolum: 'Bölüm 9 · Kına Gecesi', on: ['nebahat', 'nehir', 'gonul'], lines: [
      [N, 'Kına gecesi. Babaannenin avlusu. Asmanın dallarına kırmızı tüller asılmış, lambaların arasına mumlar dizilmiş. Köyün bütün kadınları gelmiş. Kırk kişi, belki elli. Herkes bir tabak getirmiş.'],
      [N, 'Ortada bir sandalye. Kırmızı kadife örtülü. Babaannen oturuyor. Başında kırmızı, pullu bir duvak. Yetmiş dokuz yaşında, ilk defa duvak takıyor. Rahmetli dedenle evlenirken kına gecesi yapılmamış. “Aceleydi” diyor. “Görücü usulü acele olur.”'],
      [N, 'Kadınlar türkü söylüyor. Yanık, uzun, gelinin anasından ayrılışını anlatan türküler. Ama babaannenin anası çoktan yok. O yüzden kadınlar sözleri değiştiriyor: “Kızım gitme” yerine “Gelinimiz geç kaldı.” Herkes gülüyor, sonra ağlıyor, sonra yine gülüyor.'],
      [N, 'Erkekler avlunun öbür ucunda, ceviz ağacının altında. Hüsnü Kaptan bir sandalyede, Barış yanında. Haluk Bey biraz uzakta, elinde çay. Baban Turan Amca’yı bekliyor. Turan Amca gelmedi henüz.'],
      [N, 'Nehir kapıdan giriyor. Tulumunu çıkarmış, bir elbise giymiş. Saçları açık. Kimse onu böyle görmemiş. Köyün kadınları fısıldaşıyor: “Muhtar da elbise giyermiş.”'],
      [N, 'Kına tepsisi hazır. Bakır tepside yoğrulmuş kına, etrafında mumlar. Geleneğe göre tepsiyi gelinin yakınlarından biri taşır, mumlar yanarken gelinin etrafında döner. Bekâr bir genç taşırsa sırası çabuk gelir derler.'],
      ['nebahat', 'Tepsiyi kim taşıyacak? Bekâr biri olsun. Kısmeti açılsın.'],
      [N, 'Kadınlar birbirine bakıyor. Sonra hepsi sana bakıyor. Bir de Nehir’e. Bir de, nedense, Gönül Hala’ya. Gönül Hala kızarıyor. “Ben bekâr sayılır mıyım?” diye soruyor. Kadınlar kahkahayı basıyor. “Sayılırsın!”']],
      ipucu: 'Tepsiyi kim taşırsa, bu gece kimin kısmetinin açılacağı konuşulacak. Köy bunu unutmaz.',
      choices: [
        { t: 'Tepsiyi sen al. Mumlar yanarken babaannenin etrafında dön.', to: 'i0b', set: 'tepsi_sen', guven: { nebahat: +1 } },
        { t: '“Nehir taşısın. Bu nikâhı o kurdu.”', to: 'i0b', set: 'tepsi_nehir', guven: { nehir: +1 } },
        { t: '“Gönül Hala taşısın. Herkesin kısmeti açılsın.”', to: 'i0b', set: 'tepsi_gonul', guven: { baba: +1 } }] },

    i0b: { set: 'bahce', mood: 'gece', on: ['nebahat', 'nehir', 'gonul'], lines: [
      [N, 'Tepsiyi alıyorsun. Mumların sıcaklığı yüzüne vuruyor. Kadınlar türküye başlıyor, sen babaannenin etrafında dönüyorsun. Bir tur, iki tur, üç tur. Babaannen sana bakıyor, gözleri ıslak.', 'tepsi_sen'],
      [N, 'Üçüncü turda bir kadın bağırıyor: “Bu çocuğun kısmeti açıldı! Kim alacak?” Bütün avlu ceviz ağacına, erkeklere doğru dönüyor. Barış birden çayına bakıyor. Nehir birden tavana. Sen tepsiyle, ortada.', 'tepsi_sen'],
      [N, 'Nehir tepsiyi alıyor. Bir an tereddüt ediyor, bir muhtarın kına tepsisi taşıması köyde konuşulur. Sonra dönmeye başlıyor. Kadınlar alkışlıyor. Mumların ışığı Nehir’in yüzünü turuncuya boyuyor.', 'tepsi_nehir'],
      [N, 'Üçüncü turda Nehir sana bakıyor. Bir saniye. Mumların arasından. Gözlerinde bir şey var. “Sen istedin bunu” der gibi. Ya da “teşekkür ederim.” Belki ikisi birden.', 'tepsi_nehir'],
      [N, 'Gönül Hala tepsiyi alıyor. Elleri titriyor, mumlar sallanıyor. Babaanneye bakıyor. Babaannen başını sallıyor. Gönül Hala dönmeye başlıyor, ağlayarak, gülerek, ikisini birden yaparak.', 'tepsi_gonul'],
      [N, 'Üçüncü turda Haluk Bey ceviz ağacının altından kalkıyor. Avlunun ortasına geliyor. Gönül Hala’nın tepsisinden bir mumun söndüğünü görmüş, çakmağıyla yakıyor. Gönül Hala’ya bakıyor. Gönül Hala ona bakıyor. Bütün avlu bunu görüyor.', 'tepsi_gonul'],
      [N, 'Kadınlardan biri “Ooo!” diye bağırıyor. Haluk Bey kıpkırmızı, yerine dönüyor. Gönül Hala tepsiyi bırakıp yüzünü kapatıyor. Babaannen kahkaha atıyor, duvağı kayıyor.', 'tepsi_gonul'],
      [N, 'Doksan iki yaşındaki teyze elini kaldırıyor: “Durun. Usulü bilen var mı bu gençlerden?” Herkes sana bakıyor.']],
      next: 'g9sira' },

    i0b3: { set: 'bahce', mood: 'gece', on: ['nebahat', 'nehir', 'gonul'], lines: [
      [N, 'Sonra kına yakılıyor. Babaannenin avucuna. Kadınlar avucuna bir altın koyuyor, kınayı üstüne kapatıyor, kırmızı bir bezle bağlıyor. Babaannen avucunu sıkıyor. “Hüsnü’nün avucuna da” diyor.'],
      [N, 'Ceviz ağacının altında bir hareket. Hüsnü Kaptan ayağa kalkıyor, avlunun ortasına geliyor. Kadınların arasına. Köyde ilk defa bir erkeğe kına yakılacak. Kadınlar önce şaşırıyor, sonra zılgıt çekiyor.'],
      [N, 'Hüsnü avucunu açıyor. Nasırlı, halat izli, seksen bir yıllık bir avuç. Babaannen kendi kınalı parmağıyla Hüsnü’nün avucuna bir şey çiziyor. Bir halka. Sonra halkanın içine küçük bir çizgi. Bir halat.']],
      next: 'i0b2' },

    // Mini oyun (sıra): doksan iki yaşındaki teyzenin kına usulü.
    g9sira: { set: 'bahce', mood: 'gece', on: ['nebahat'], lines: [
      [N, 'Teyze bastonunu yere vuruyor. “Kınanın sırası şaşarsa kına tutmaz” diyor. “Gelin de tutmaz.”'],
      ['nebahat', 'Söyle bakalım. Ben de unuttum. Elli dört yıl önceydi.']],
      ipucu: 'Önce mumlar yanar. Tepsi gelinin etrafında döner. Gelin avucunu açmaz, avucuna altın konunca açar. Sonra kına. En son avuç kırmızı bezle bağlanır.',
      oyun: { tur: 'sira', soru: 'Kınayı usulüyle yak.', hata: 2,
        kartlar: ['Tepsideki mumları yak', 'Tepsiyi gelinin etrafında döndür', 'Avucuna altın koy, gelin avucunu açsın', 'Kınayı avucuna koy', 'Avucu kırmızı bezle bağla'],
        sonucMetni: { dogru: 'Beş adım. Teyze başını sallıyor: “Bu gençlerden biri biliyormuş.”', yanlis: 'Altın konmadan gelin avucunu açmaz. Babaannen yumruğunu sıkıp gülüyor: “Açmam.”' } },
      choices: [
        { t: 'Kına usulüyle yakıldı.', to: 'g9sira_iyi', sonuc: 'dogru', set: 'g9_kina_usul', adim: 'r9_kina.kina' },
        { t: 'Usul karıştı.', to: 'g9sira_kotu', set: 'g9_kina_karisik' }] },

    g9sira_iyi: { set: 'bahce', mood: 'gece', on: ['nebahat', 'gonul'], lines: [
      ['gonul', 'Bunu nereden biliyorsun sen? İstanbul’da kına mı yakıyorsunuz?'],
      ['nebahat', 'Facebook’tan öğrenmiştir. Her şeyi oradan öğreniyorlar.']],
      next: 'i0b3' },

    g9sira_kotu: { set: 'bahce', mood: 'gece', on: ['nebahat', 'gonul'], lines: [
      ['gonul', 'Bırak, teyze söylesin. Sen tepsiyi tut, yeter.'],
      [N, 'Teyze usulü baştan sayıyor, yavaş yavaş. Babaannen her adımda başını sallıyor, ezberler gibi.']],
      next: 'i0b3' },

    i0b2: { set: 'bahce', mood: 'gece', on: ['husnu', 'nebahat', 'gonul'], lines: [
      [N, 'Kına yakılırken avlunun kapısında bir gölge. Lacivert ceket, kasket. Kına gecesine erkekler girmez. Hüsnü bunu biliyor. Ama kapının aralığından bakıyor. Seksen bir yaşında, bir kapı aralığından, bir genç gibi.'],
      [N, 'Bir teyze görüyor. Bağırıyor: “Damat burada!” Avlu kahkahaya boğuluyor. Kadınlar kapıya koşuyor. Hüsnü kaçmaya çalışıyor. Seksen bir yaşında kaçmak zor. Yakalanıyor.'],
      ['gonul', 'Kaptan! Kına gecesine damat girmez! Ceza var!'],
      ['husnu', 'Ne cezası?'],
      [N, 'Ceza: damat geline bir türkü söyleyecek. Yoksa para. Hüsnü cüzdanını çıkarıyor. İçinde drahmiler. Kadınlar drahmi istemiyor. Türkü istiyorlar.'],
      [N, 'Hüsnü avlunun ortasına getiriliyor. Babaannenin karşısına. Babaannen kınalı elini tülbentle bağlamış, sedirde oturuyor. Hüsnü’ye bakıyor. Gülmemeye çalışıyor.'],
      [N, 'Hüsnü kasketini çıkarıyor. Boğazını temizliyor. Ve söylüyor. Bir Rum türküsü. Midilli’den. Kırk yıl vapurda dinlemiş. Rumca. Kimse anlamıyor. Ama sesi kalın, titrek, bir kaptanın sesi, dalgaların üstünden bağırmaya alışmış.'],
      [N, 'Avlu susuyor. Türkü bitiyor. Doksan iki yaşındaki teyze soruyor: “Ne diyor bu türkü?” Hüsnü tercüme ediyor: “Bir denizci her limanda bir kız bırakır, ama bir tek limana döner.”'],
      ['nebahat', 'Hangi liman o?'],
      ['husnu', 'Ayvalık. 1965. İskelenin ucu. Lila bir elbise.'],
      ['nebahat', 'Beyazdı o elbise.'],
      ['husnu', 'Bende lila kaldı. Bırak öyle kalsın.'],
      [N, 'Kadınlar alkışlıyor. Gönül Hala ıslık çalıyor. Babaannen tülbentli elini yüzüne kapatıyor. Hüsnü kasketini takıp kapıya yürüyor. Kapıda dönüyor. “Ceza ödendi mi?” diyor. Kadınlar “Ödendi!” diye bağırıyor.']],
      next: 'i0c' },

    i0c: { set: 'bahce', mood: 'gece', on: ['nebahat', 'anne', 'gonul'], lines: [
      [N, 'Kına yakıldıktan sonra kadınlar babaannenin etrafına toplanıyor. Biri çay dağıtıyor, biri çekirdek. Yaşlı bir teyze, köyün en yaşlısı, doksan iki yaşında, babaannenin elini tutuyor.'],
      [N, 'Babaannenin avucundaki bez usulüne göre bağlı. Teyzeler memnun, en çok da doksan iki yaşındaki.', 'g9_kina_usul'],
      [N, 'Bez biraz gevşek bağlanmış. Doksan iki yaşındaki teyze eğilip kendi eliyle sıkıyor, söylene söylene.', 'g9_kina_karisik'],
      [N, 'Teyze soruyor: ilk düğününü anlatsana Nebahat. Rahmetli Necmi’yle. Kadınlar susuyor. Gönül Hala doğruluyor. Annen çay bardağını bırakıyor. Bu hikâyeyi kimse bilmiyor.'],
      ['nebahat', 'Necmi iyi bir adamdı. Bunu bilin. Görücü geldi, kahve pişirdim, tuz koymadım. Kızlar tuz koyar ya, damat içebilecek mi diye. Ben koymadım. Neden biliyor musunuz?'],
      ['nebahat', 'Çünkü umurumda değildi. Hüsnü’den mektup gelmemişti. Kim gelirse gelsin dedim. Necmi kahveyi içti, “şekeri az” dedi. Gülümsedi. O gülümsemeyle evlendim.'],
      [N, 'Kadınlar gülüyor. Doksan iki yaşındaki teyze başını sallıyor. “Benimki tuzlu kahveyi içti, sonra üç gün konuşmadı” diyor. Kahkahalar.'],
      ['nebahat', 'Necmi on bir yıl yaşadı benimle. Necati on yaşındaydı öldüğünde. Gönül altı. Turan on beş, ilk karısından. Üçünü ben büyüttüm, makinenin başında. Necmi bana hiç kızmadı. Bir kere bile. Ben de onu sevdim. Başka türlü. Ama sevdim.'],
      [N, 'Gönül Hala annesinin dizine başını koyuyor. Altı yaşındaki kız gibi. Babaannen saçlarını okşuyor. Kınalı parmakları kızıl saçların arasında.'],
      ['gonul', 'Anne, babamı hatırlıyor musun? Ben hatırlamıyorum. Sadece bir ceket. Kahverengi bir ceket. Hep onu giyerdi.'],
      ['nebahat', 'O ceket hâlâ sandıkta. Naftalinli. Yarın Necati giysin isterim. Babası da nikâhta olsun.'],
      [N, 'Annen ağlamaya başlıyor. Sessizce. Annen hep sessizce ağlar. Gönül Hala’nın aksine. Kadınlar bir türkü tutturuyor, yavaş, ağıt gibi ama ağıt değil. Bir veda. Bir de bir karşılama.'],
      [N, 'Barış uzaktan bakıyor. Hüsnü de. Hüsnü kasketini çıkarmış, dinliyor. Necmi’nin adı geçince başını eğiyor. Bir saygı. İki adam, bir kadını iki ayrı ömürde sevmiş.']],
      next: 'i0d' },

    i0d: { set: 'bahce', mood: 'gece', on: ['gonul', 'anne', 'efe'], lines: [
      [N, 'Ağıt bitince bir teyze bağırıyor: “Yeter ağladığımız! Mani atalım!” Köyün kadınları iki gruba ayrılıyor. Bir yanda Kozluca, öbür yanda İstanbul. İstanbul tarafında annen, Gönül Hala ve sen. Kozluca tarafında otuz kadın.'],
      [N, 'Kozluca’dan ilk mani: “Bahçelerde zeytin var, İstanbul’dan gelin var, sarması ince ince, içinde ne hile var?” Kozluca kahkahayı basıyor. Annenin sarması hâlâ tartışma konusu.'],
      [N, 'Annen ayağa kalkıyor. Annen mani atmaz. Annen sarma sarar. Ama şimdi ayakta. Bir an düşünüyor. Sonra:'],
      ['anne', 'Asma yaprağı ince, yağı da az, kıyma yok. Sizin dolma kalın kalın, yiyen bir hafta uyumaz!'],
      [N, 'Babaannen traktörün arkasından yazmıştı: “o sarmayla savaş biter.” Bu gece bitiyor gerçekten.', 'g4_babaanne_soz'],
      [N, 'İstanbul tarafı ayağa kalkıyor. Gönül Hala annenin boynuna atlıyor. Kozluca bir saniye susuyor. Sonra doksan iki yaşındaki teyze alkışlıyor. Herkes alkışlıyor. Annen kıpkırmızı oturuyor, ellerini yüzüne kapatıyor.'],
      ['gonul', 'Sevda! Seni yirmi beş yıldır tanıyorum, ilk defa böyle gördüm!'],
      ['anne', 'Saniye’ye söylemeyin. Ölürüm.'],
      [N, 'Efe avlunun köşesinde, bir sandalyenin üstüne telefonunu kurmuş. Kadınlar ondan müzik istiyor. Efe bir liste açıyor: yetmişlerin düğün şarkıları. Babaannenin flaş belleğinden kopyalamış. İlk şarkı başlıyor. Feribottaki şarkı.'],
      [N, 'Babaannen kınalı elini kaldırıyor. Ayağa kalkıyor. Yetmiş dokuz yaşında, gelinliği yok, lila hırkası var. Ortaya çıkıyor. Ve oynuyor. Yavaş, zarif, kolları havada, parmakları şıklatarak. Kadınlar etrafında halka oluyor.'],
      [N, 'Gönül Hala da kalkıyor. Sonra annen. Sonra doksan iki yaşındaki teyze, bastonuyla. Avluda bir halka, ortada bir terzi, asmada kırmızı tüller, uzakta erkeklerin kahvesinden bir davul sesi.']],
      next: 'i0e' },

    i0e: { set: 'kafe', mood: 'gece', on: ['husnu', 'baba', 'haluk'], lines: [
      [N, 'Köy kahvesi. Erkekler tarafı. Kına gecesinde erkekler kahvede bekler, damat tıraşı olur. Bu bir gelenek. Hüsnü bir sandalyede, boynunda bir havlu. Seksen bir yaşında bir damat, tıraş olmayı bekliyor.'],
      [N, 'Berber yok. Köyün berberi bayramda Balıkesir’e gitmiş. Biri tıraş edecek. Kim? Herkes birbirine bakıyor. Bir ses: “Ben ederim.” Rıfat Dede. Elinde bir ustura. Eski, kemik saplı. 1966’dan kalma gibi.'],
      ['haluk', 'Bir dakika. O ustura... Babamın boynuna mı?'],
      ['baba', 'Rıfat Dede, siz berber misiniz?'],
      [N, 'Rıfat Dede cevap vermiyor. Usturayı bir kayışa sürtüyor. Sırt, sırt, sırt. Kahve susmuş. Davul durmuş. Hüsnü gözlerini kapatıyor. Bıyığının altından bir şey mırıldanıyor. Belki dua, belki fıkra.'],
      [N, 'Rıfat Dede usturayı bırakıp etrafına bakıyor. Fırça yok, kolonya yok, havlu yok. Kahvecinin dükkânında bir yerde olmalı.']],
      next: 'g9ara' },

    i0e2: { set: 'kafe', mood: 'gece', on: ['husnu', 'baba', 'haluk'], lines: [
      [N, 'Rıfat Dede köpürtüyor. Yavaşça. Hüsnü’nün yanağına sürüyor. Sonra usturayı kaldırıyor. Hüsnü’nün boğazına yaklaştırıyor. Haluk Bey ayağa kalkıyor. Baban Haluk Bey’in kolunu tutuyor.'],
      [N, 'Rıfat Dede bir an duruyor. Ustura havada. Hüsnü gözlerini açıyor. İki ihtiyar göz göze. Elli dokuz yıllık bir rekabet, bir usturanın ucunda.'],
      ['husnu', 'Rıfat. Kesersen kes. Ama bıyığa dokunma. Nebahat bıyığı seviyor.'],
      [N, 'Rıfat Dede gülüyor. İlk defa. Takma dişleri parlıyor. Kahve rahatlıyor. Rıfat Dede tıraşı yapıyor. Yavaş, dikkatli, bir sanatçı gibi. Tek bir çizik yok. Bıyığa dokunmuyor.'],
      [N, 'Bitince Hüsnü’nün yüzüne kolonya döküyor. Limon. Hüsnü yanıyor, bağırıyor. Kahve kahkahaya boğuluyor. Rıfat Dede usturayı kapatıyor, cebine koyuyor. “Elli dokuz yıl bekledim bunun için” diyor, net. “Değdi.”'],
      [N, 'Havlu da senin bulduğun havlu, sıcak sudan yeni çıkmış. Rıfat Dede onu Hüsnü’nün yüzüne bir sargı gibi sarıyor.', 'g9_tiras_tam'],
      [N, 'Havlu bulunamadı. Rıfat Dede Hüsnü’nün yüzünü kahvecinin önlüğüyle siliyor. Kahveci itiraz edemiyor.', 'g9_tiras_eksik']],
      next: 'i0f' },

    // Mini oyun (ara): Rıfat Dede'nin tıraş takımı kahvede.
    g9ara: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Kahveci omuz silkiyor: “Bayramda dükkânı çocuklar dağıttı. Ne nerede bilmem.” Rıfat Dede sana bakıyor. Bakışı bir emir.'],
      [N, 'Köpük fırçası, kolonya, havlu. Üçü olmadan bir damat tıraşı olmaz. Rıfat Dede seksen dört yıldır böyle biliyor.']],
      ipucu: 'Kolonya bir tablonun arkasında durur. Havlu tezgâhın altında. Fırçayı çocuklar saklar, en tatlı yere.',
      oyun: { tur: 'ara', soru: 'Damat tıraşı için üç şeyi bul.', gerek: 3, hak: 3,
        noktalar: [
          { yer: 'tablo', ad: 'Küçük tablo', t: 'Duvardaki küçük tablonun arkasına sıkıştırılmış bir kolonya şişesi. Limon. Köyde başka koku yok.' },
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tezgâhın altında katlanmış beyaz bir havlu. Kahvecinin bayramlık havlusu.' },
          { yer: 'fanus', ad: 'Pasta fanusu', t: 'Pasta fanusunun içinde kurabiyelerin arasında bir köpük fırçası. Çocuklar saklamış, tatlı bir yere.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menü tahtasında yalnızca “Çay. Oralet. Bayramda bedava.” yazıyor. Fırça yok.' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Taburede bir okey taşı. Kırmızı on üç. Kimse aramıyor.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Duvarda bir takvim, yıllardır aynı ayda. Takvim de tıraş istemiyor.' }],
        sonucMetni: { tamam: 'Fırça, kolonya, havlu. Rıfat Dede üçünü dizip usturayı bir daha kayışa sürtüyor.', eksik: 'Bir şey eksik. Rıfat Dede kaşlarını çatıyor ama usturayı bırakmıyor.' } },
      choices: [
        { t: 'Tıraş takımı tamam.', to: 'g9ara_iyi', sonuc: 'tamam', set: 'g9_tiras_tam', adim: 'r9_kina.tiras' },
        { t: 'Takım eksik kaldı.', to: 'g9ara_kotu', set: 'g9_tiras_eksik' }] },

    g9ara_iyi: { set: 'kafe', mood: 'gece', on: ['husnu', 'haluk'], lines: [
      ['husnu', 'Pastanın içinden fırça çıktı. Bu köyde her şey tatlı.'],
      ['haluk', 'Babacığım, kıpırdama. Lütfen.']],
      next: 'i0e2' },

    g9ara_kotu: { set: 'kafe', mood: 'gece', on: ['husnu', 'haluk'], lines: [
      ['husnu', 'Fırçasız olur mu Rıfat?'],
      [N, 'Rıfat Dede cevap vermiyor. Sabunu avucunda köpürtüyor. Haluk Bey gözlerini kapatıyor.']],
      next: 'i0e2' },

    i0f: { set: 'bahce', mood: 'gece', on: ['nehir', 'baris'], lines: [
      [N, 'Kına artıyor. Bir kâsede yarım kilo. Doksan iki yaşındaki teyze “artan kına israf olmaz” diyor ve herkesin avucuna bir parmak sürüyor. Bekârlara özellikle. Kısmet açılsın diye.'],
      [N, 'Nehir kâseyi alıyor. Senin elini tutuyor, avucunu açıyor. Kınayı sürüyor, ortasına, yuvarlak. Parmakları soğuk, kına daha soğuk. “Bu tutarsa” diyor, “bir yıl içinde.” Bir yıl içinde ne, söylemiyor.'],
      [N, 'Barış avlunun kapısında. Kına gecesine erkekler girmez, ama kapı aralığında, Hüsnü’nün yaptığı gibi. Nehir onu görüyor. “Kabin memuru!” diyor. “Gel, sana da sürelim.”'],
      ['baris', 'Ben erkeğim. Erkeklere kına sürülmez.'],
      ['nehir', 'Askere giden erkeğe sürülür. Sen her gün havaya gidiyorsun. Daha tehlikeli.'],
      [N, 'Barış bir an düşünüyor. Sonra içeri giriyor. Avucunu uzatıyor. Nehir kınayı sürüyor. Ortasına, yuvarlak. Seninkiyle aynı.'],
      [N, 'Barış avucuna bakıyor. Sonra seninkine. İki yuvarlak, aynı kâseden. Nehir de kendi avucuna sürüyor. Üç avuç, üç yuvarlak.'],
      ['baris', 'Bu ne demek şimdi?'],
      ['nehir', 'Bir şey demek değil. Kına. Sabah çıkmaz. Üç gün kalır. Nikâhta herkesin elinde olur.'],
      [N, 'Ama Nehir bunu söylerken gözlerini kaçırıyor. Barış da. Sen ikisinin arasında, turuncu bir avuçla. Doksan iki yaşındaki teyze uzaktan gülüyor, takma dişleri parlıyor. Kızların kısmetini açmak yetmiş yıldır onun işi. Kimin kısmeti kime açıldı, o biliyor.']],
      next: 'i1' },

    i1: { set: 'bahce', mood: 'gece', on: ['baris', 'nehir'], lines: [
      [N, 'Gece yarısına doğru kalabalık dağılmaya başlıyor. Kadınlar tabaklarını topluyor, türküler sessizleşiyor. Mumların bir kısmı sönmüş, bir kısmı hâlâ yanıyor.'],
      [N, 'Avlunun arka tarafında, kuyunun yanında, ceviz ağacının gölgesinde biri oturuyor. Barış. Elinde bir çay bardağı, avucunda bir kına lekesi. Hüsnü zorla yaktırmış ona da. “Damadın torunu” diye.'],
      [N, 'Avlunun kapısında da biri duruyor. Nehir. Gidiyor mu, kalıyor mu, belli değil. Elinde ayakkabıları, çıplak ayakla. Elbisesinin eteğinde kına izleri.'],
      [N, 'Babaannen sedirde, Gönül Hala ve annenle. Üçü bir şey konuşuyor, alçak sesle. Babaannen seni görünce el sallıyor. “Gel” diyor eliyle. “Gel otur.”'],
      [N, 'Üç yön var. Ceviz ağacının altı. Avlunun kapısı. Babaannenin sedirinin yanı. Bu gece bir yöne gideceksin. Yarın on birde nikâh var. Ondan önce bir şey söylenmezse belki hiç söylenmez.'],
      [N, 'Barış seni görüyor. Bardağını kaldırıyor, hafifçe. Dün iskelede ya da bugün pikapta ya da Bozkurt’un halısının yanında, bir şey başlamıştı aranızda.', 'baris>=3'],
      [N, 'Nehir seni görüyor. Ayakkabılarını havaya kaldırıyor, “gidiyorum” der gibi. Ama gitmiyor. Bekliyor. Bir muhtar bekletmez. Ama bu gece bekliyor.', 'nehir>=3']],
      ipucu: 'Bu gece söylenmeyen söz, yarın nikâh masasında bir sandalye kadar ağır olur.',
      choices: [
        { t: 'Ceviz ağacına yürü, Barış’ın yanına otur.', to: 'i1b', set: 'an_baris', if: 'baris>=3', guven: { baris: +1 } },
        { t: 'Avlunun kapısına yürü, Nehir’e “Gitme” de.', to: 'i1b', set: 'an_nehir', if: 'nehir>=3', guven: { nehir: +1 } },
        { t: 'Babaannenin yanına git, sedire otur.', to: 'i1b', set: 'an_aile', guven: { nebahat: +1 } }] },

    i1b: { set: 'bahce', mood: 'gece', on: ['baris', 'nehir', 'nebahat'], lines: [
      [N, 'Barış’ın yanına oturuyorsun. Kuyunun taşı soğuk. Barış bir süre bir şey söylemiyor. Sonra avucunu açıp kına lekesini gösteriyor.', 'an_baris'],
      ['baris', 'Bu üç gün çıkmazmış. Yarın uçuşum yok, iznim on gün daha. Sonra Tokyo. Avucumda kınayla Tokyo’ya gideceğim. Yolcular soracak.', 'an_baris'],
      ['baris', 'Ne diyeceğim biliyor musun? “Dedem evlendi. Ben de bir minibüste, bir halının yanında, bir sırrı olan birine...” Sonra susacağım. Çünkü gerisini bilmiyorum.', 'an_baris'],
      [N, 'Barış sana bakıyor. Gerisini sen söyleyeceksin, belli. Ya da söylemeyeceksin. Kuyunun içinden bir damla su sesi geliyor, yankılanarak.', 'an_baris'],
      [N, 'Nehir’e yürüyorsun. “Gitme” diyorsun. Nehir ayakkabılarını yere bırakıyor. Sana bakıyor. Mumların ışığı yüzünün bir yarısında.', 'an_nehir'],
      ['nehir', 'Ben hiçbir yere gitmem zaten. Ben kalan biriyim. Sen gideceksin. Bayramdan sonra. İstanbul’a, Excel tablolarına, bilmem ne.', 'an_nehir'],
      ['nehir', 'Ama bayram üç gün sürer. Bir de nikâh var. Belki dört. Dört gün az değil. Nebahat Hanım elli dokuz yıl bekledi, ben dört gün beklerim.', 'an_nehir'],
      [N, 'Nehir gülüyor. Kısa, net. Sonra elini uzatıyor. Avucunda kına var, kadınlar onun da avucuna yakmış. Elini tutuyorsun. Kına ellerinize bulaşıyor. Yarın ikinizin de avucu kırmızı olacak.', 'an_nehir'],
      [N, 'Babaannenin yanına oturuyorsun. Babaannen başını omzuna yaslıyor. Duvağı kaymış, saçları dağılmış, kınalı avucu dizinde.', 'an_aile'],
      ['nebahat', 'Biliyor musun, elli dokuz yıl önce kınam yakılsaydı, avucuma Hüsnü’nün adını yazdırırdım. Kimse görmesin diye ters. Şimdi düz yazdırdım. Herkes görsün.', 'an_aile'],
      ['nebahat', 'Sen de bir gün birinin adını avucuna yazdıracaksın. Ters yazdırma. Söz ver bana.', 'an_aile'],
      [N, 'Tam o sırada avlunun kapısından baban giriyor. Yüzü sert. Sana bakıyor, başıyla işaret ediyor. Gel. Zamanı geldi.'],
      [N, 'Baban fısıldıyor: Turan Amca kına gecesine gelmemiş. Zeytinlikte. Biri onu orada görmüş, el feneriyle ağaçların arasında dolaşırken. Baban gidecek. Yanında sen de olacaksın. Söz vermiştin.']],
      next: 'i1c' },

    i1c: { set: 'ev', mood: 'gece', on: ['efe'], lines: [
      [N, 'Gece biri. Babaannenin evinin damı. Köy evlerinin damına merdivenle çıkılır, yazın orada yatılır. Efe orada, sırt üstü, yıldızlara bakıyor. Telefonu göğsünde, kapalı. İlk defa üç gündür kapalı.'],
      ['efe', 'Gel. Yer var. Yıldız da var. İstanbul’da yok bunlar.'],
      [N, 'Yanına uzanıyorsun. Samanyolu. Bir uydu geçiyor, yavaş. Efe parmağıyla takip ediyor.'],
      ['efe', 'Babamı aradım. Babaannemin verdiği numarayla. Açtı.'],
      [N, 'Bir şey demiyorsun. Bekliyorsun. Efe bir süre bir şey söylemiyor. Bir yıldız kayıyor. İkiniz de görüyorsunuz. Kimse dilek tutmuyor.'],
      ['efe', 'Ağladı. Babam. Telefonda. “Yayınları izliyorum” dedi. “Hepsini. Her gece.” Bir yıldır bir mesaj atmadı ama her gece izlemiş. Anlıyor musun?'],
      ['efe', 'Bayramdan sonra gelecek. İstanbul’a. Bir kahve içeceğiz. Anneme söylemedim.'],
      [N, 'Efe’nin sesi titriyor. On yedi yaşında, kapüşonlu, üç yüz bin takipçili, bir damda ağlamamaya çalışan bir çocuk.'],
      ['efe', 'Bir şey soracağım. Aşk nasıl bir şey? Babaanne ve kaptan gibi mi? Elli dokuz yıl beklemek mi? Yoksa annem ve babam gibi mi? Bitmek mi?'],
      [N, 'Ne diyeceğini düşünüyorsun. Aşağıda avluda Barış kuyunun başında. Muhtarlığın ışığı hâlâ yanık. Bir de dedenin ceketi bir sandığın içinde, naftalinle.'],
      [N, 'Ne diyeceğini bilmiyorsun. Ama telefonunda, cebinde bir şey gösterebilirsin.']],
      next: 'g9kanit' },

    i1c2: { set: 'ev', mood: 'gece', on: ['efe'], lines: [
      [N, 'Sonunda bir şey diyorsun. Ne dersen de, Efe gülüyor. “Çok klişe” diyor. “Ama yayına koyardım.” Sonra telefonunu açıyor. Bir fotoğraf çekiyor. Yıldızların. Kimseye göndermiyor. Babasına gönderiyor.']],
      next: 'i1d' },

    // Mini oyun (kanıt): damda Efe "Aşk nasıl bir şey?"
    g9kanit: { set: 'ev', mood: 'gece', on: ['efe'], lines: [
      ['efe', 'Gerçekten soruyorum. Yayın yok. Göster bana bir şey.']],
      ipucu: 'Aşkı anlatamazsın, ama elli dokuz yıl bekleyen bir mektup, iki dakikadan uzun süren bir arama ya da bu gecenin bir fotoğrafı onu gösterir.',
      oyun: { tur: 'kanit', kim: 'efe', soru: 'Efe’ye ne gösteriyorsun?', esyalar: [
        { id: 'avuc', ad: 'Bu gecenin fotoğrafı', t: 'Telefonunda: babaannenin kınalı avucu, Hüsnü’nün nasırlı avucunun üstünde.', sonuc: 'dogru', tepki: 'Efe fotoğrafa uzun uzun bakıyor. “İkisinin eli de buruşuk” diyor. “Ama birbirini tutuyor. Tamam. Anladım galiba.”' },
        { id: 'mektup', delil: 'mektup', sonuc: 'dogru', tepki: 'Efe mektubu okuyor. 1965. “Elli dokuz yıl sonra cevap mı verdi? Ben üç dakikada cevap vermeyene küsüyorum.”' },
        { id: 'arama', ad: 'Efe’nin arama kaydı', t: 'Onun telefonunda: “Baba, 3 dakika.”', sonuc: 'dogru', tepki: 'Efe kendi telefonuna bakıyor. “İki dakika diye aradım, üç sürdü.” Susuyor. “Bu mu yani?”' },
        { id: 'kina', ad: 'Kınalı avucun', t: 'Nehir’in sürdüğü yuvarlak, Barış’ınkiyle aynı.', sonuc: 'komik', tepki: 'Efe avucuna bakıp gülüyor. “Bu aşk mı yoksa kına mı abi?”' },
        { id: 'pasa', ad: 'Paşa’nın videosu', t: 'Dört milyon izlenme.', sonuc: 'yanlis', tepki: 'Efe kaşını kaldırıyor. “Abi bu bir koç.”' }] },
      choices: [
        { t: 'Efe bir şey anladı.', to: 'g9kanit_iyi', sonuc: 'dogru', set: 'g9_ask_cevap', adim: 'r9_kina.ask' },
        { t: 'Efe’nin sorusu havada kaldı.', to: 'g9kanit_kotu', set: 'g9_ask_bos' }] },

    g9kanit_iyi: { set: 'ev', mood: 'gece', on: ['efe'], lines: [
      ['efe', 'Tamam. Bunu yayına koymayacağım. Bende kalsın.'],
      [N, 'Efe telefonu göğsüne koyup yıldızlara bakıyor. Bir uydu daha geçiyor, yavaş.']],
      next: 'i1c2' },

    g9kanit_kotu: { set: 'ev', mood: 'gece', on: ['efe'], lines: [
      ['efe', 'Sen de bilmiyorsun yani. Kimse bilmiyor.'],
      [N, 'Efe gülüyor ama gözleri yıldızlarda. Aşağıda avluda bir kova kuyuya iniyor.']],
      next: 'i1c2' },

    i1d: { set: 'ev', mood: 'gece', on: ['nebahat'], lines: [
      [N, 'Damdan inerken babaannen avluda, sedirde. Uyumamış. Kınalı avucu tülbentle bağlı. Seni çağırıyor. “Çantamı getir” diyor. Kocaman siyah çanta. Bütün bu hikâyenin çantası.'],
      [N, 'Efe’nin damdaki kahkahası hâlâ kulağında. Bir çocuğa aşkı anlattın. Ya da anlatmaya çalıştın.', 'g9_ask_cevap'],
      [N, 'Efe’nin sorusu damda kaldı. Aşk nasıl bir şey? Belki babaannen bilir.', 'g9_ask_bos'],
      [N, 'Babaannen çantanın gizli gözünü açıyor. Fermuarlı, astarın içinde. Bir fotoğraf çıkarıyor. Siyah beyaz. 1965. Ayvalık iskelesi. On dokuz yaşında bir kız, beyaz elbiseli. Yanında bir genç, denizci üniformalı. İkisi de gülmüyor. Ama elleri birbirine çok yakın.'],
      ['nebahat', 'Bunu teyzem çekmiş. Gizlice. Ben de saklamışım. Elli dokuz yıl. Necmi hiç görmedi. Kimse görmedi.'],
      [N, 'Sonra bir şey daha. Bir mendil, içinde bir yüzük. İnce, altın, sade. Biraz eğrilmiş. Babaannen yüzüğü avucuna koyuyor.'],
      ['nebahat', 'Hüsnü bunu 1965’te vermişti. İskelede. “Askerden dönünce takarım” demişti. Dönmedi. Yani döndü, ben yoktum. Ben de geri vermedim. Atamadım. Sakladım.'],
      ['nebahat', 'Yarın bunu takacağım. Yeni yüzük istemem. Bu yeter.'],
      [N, 'Yüzüğü parmağına geçirmeye çalışıyor. Kınalı parmak, yetmiş dokuz yıllık eklem. Yüzük girmiyor. Babaannen gülüyor. “Terziyim” diyor. “Bir yüzüğü genişletmeyi bilmez miyim? Yarın sabah kuyumcu yok. Ben yaparım.”'],
      [N, 'Fotoğrafı sana uzatıyor. “Bu senin” diyor. “Facebook’u sen açtın. Bu fotoğrafı da sen sakla. Ben ölünce bir yere koy. İnternete değil. Bir çekmeceye.”'],
      [N, 'Fotoğrafı alıyorsun. On dokuz yaşında bir kız sana bakıyor. Gülmüyor. Ama gözlerinde, elli dokuz yıl sonra yarın sabah bir kocazeytin’in altında evlenecek bir kadın var.']],
      next: 'i1e' },

    i1e: { set: 'ev', mood: 'gece', on: ['baba', 'anne'], lines: [
      [N, 'Gece yarısını yarım saat geçiyor. Baban avlunun kapısında, kahverengi ceketi kolunda, telefonuna bakıyor. Seni görünce el ediyor.'],
      ['baba', 'Abim mesaj attı. “Zeytinliğe gel. Konuşalım. Yalnız gel.”'],
      [N, 'Baban telefonu sana uzatıyor. Mesaj orada. Turan Amca’nın numarası. Bir de bir konum. Babaannenin zeytinliği. Kocazeytin’in arkasındaki yamaç.'],
      ['baba', 'Yalnız gel diyor. Ama ben yalnız gitmeyeceğim. Kırk yıl abime yalnız gittim. Bu sefer sen de geleceksin.'],
      [N, 'Baban ceketi giymiyor. Katlayıp sedirin üstüne bırakıyor. “Babamın ceketiyle abimle kavga etmem” diyor. “Yarın nikâhta giyeceğim. Bu gece kendi gömleğimle gideceğim.”'],
      [N, 'Annen kapıda. Uyumamış. Elinde bir fener. Babana uzatıyor. Bir şey söylemiyor. Sonra söylüyor.'],
      ['anne', 'Necati. Bağırma. Abin bağırınca sen susarsın, biliyorum. Bu sefer susma. Ama bağırma da.'],
      ['baba', 'Ne yapayım o zaman hanım?'],
      ['anne', 'Gümrükte ne yapıyordun? Valizi açıyordun. Sakin sakin. Bir şey çıkarsa çıkarıyordun. Abinin valizini aç.'],
      [N, 'Baban fenerini alıyor. Annesinin evinden çıkıyorsunuz. Köy uyuyor. Sadece kahvehanenin ışığı yanık, Hüsnü ile Rıfat Dede hâlâ tavla oynuyor. Zeytinliğe giden yol karanlık. Fener ışığında taşlar, dikenler, bir kirpi.'],
      [N, 'Baban önde yürüyor. Elinde fener, cebinde ilaç kutusu, gelin mendili, bir avuç mezarlık toprağı. Arkasında sen, cebinde ne topladıysan: kâğıtlar, fotoğraflar, bir kayıt. Bir valiz açılacak bu gece.']],
      next: 'i2' },

    i2: { set: 'bahce', mood: 'gece', on: ['turan', 'baba'], lines: [
      [N, 'Zeytinlik. Gece. Ay yarım, ağaçların gölgeleri toprağa uzanmış. Ağustos böcekleri susmuş. Sadece rüzgâr, gümüş yaprakların arasından geçerken hışırdıyor.'],
      [N, 'Turan Amca en yaşlı ağacın dibinde oturuyor. Dedenin dedesinden kalma ağaç. Elinde bir el feneri, söndürülmüş. Yanında bir şişe. Turanoil değil. Rakı.'],
      [N, 'Sizi görünce kalkmıyor. Sadece başını kaldırıyor. Yüzü ay ışığında yorgun, yaşlı, gülümsemesiz. İlk defa gülümsemiyor.'],
      ['turan', 'Necati. Geldin mi? Yeğenimi de getirmişsin. İyi. Sen her zaman birini getirirsin. Tek başına gelemezsin.'],
      ['baba', 'Abi. Annemin kimliğini ver. Ve bana söyle. Bu zeytinliğe ne yaptın?'],
      [N, 'Turan Amca gülüyor. Acı bir gülüş. Şişeden bir yudum alıyor.'],
      ['turan', 'Ne mi yaptım? Kırk yıl bu zeytinliği işledim. Sen İstanbul’a gittin, gümrükte memur oldun. Gönül evlendi, gitti. Ben kaldım. Annem İstanbul’a gitti, ben kaldım. Her hasatta ben. Her budamada ben. Her dolu yağdığında ben.'],
      ['turan', 'Sonra bir marka kurdum. Turanoil. Almanya’ya satacaktım. Batırdım. Bankaya borçlandım. Bir şey ipotek etmem lazımdı. Kendi evim zaten ipotekli. Annemin zeytinliği... bir imza.'],
      [N, 'Baban bir şey söylemiyor. Abisine bakıyor. Kırk yıllık bir hayranlık, kırk yıllık bir “abim bilir”, gözlerinin önünde dağılıyor.'],
      [N, 'Turan Amca sana dönüyor. Gözleri kısık.'],
      ['turan', 'Ama annem imzaladı. Vekâletname var. Noterde. Yasal. Ben yasa dışı bir şey yapmadım. İspat edemezsin.'],
      [N, 'Ceplerinde ne varsa onunla konuşacaksın. Zeytinlik karanlık, ay yarım, baban yanında. Turan Amca bekliyor. Kanıtın olmadığını umarak.']],
      ipucu: 'Turan Amca ancak kaçamayacağı bir şeyle karşılaşırsa duvarı yıkılır. Elinde ne varsa, şimdi onu kullanacaksın.',
      choices: [
        { t: 'Banka ihtarnamesini çıkar: “Borçlu Turanoil. Malik babaannem. Haberi yok.”', to: 'i2b', set: 'yuz_banka', if: 'delil_banka', guven: { baba: +1 }, adim: 'r9_yan.yuz' },
        { t: '“O gün babaannem Balıkesir’deydi amca. İki gözü bantlı. Noterdeki koyu gözlüklü kadın kimdi?”', to: 'i2b', set: 'yuz_vekalet', if: 'delil_vekalet', guven: { baba: +1, nebahat: +1 }, adim: 'r9_yan.yuz' },
        { t: 'Telefonu çıkar, kaydı oynat. Turan Amca’nın kendi sesi: “Annem hiçbir şey öğrenmez.”', to: 'i2b', set: 'yuz_kayit', if: 'rusvet_oyun', guven: { baba: +1 }, adim: 'r9_yan.yuz' },
        { t: 'Hiçbir şey çıkarma. “Baba, sen konuş. O senin abin.”', to: 'i2b', set: 'yuz_baba', adim: 'r9_yan.yuz' }] },

    i2b: { set: 'bahce', mood: 'gece', on: ['turan', 'baba'], lines: [
      [N, 'İhtarnameyi çıkarıyorsun. Turan Amca kâğıdı görünce yüzü değişiyor. “Bunu nereden buldun?” diye fısıldıyor. Sonra anlıyor. Çanta. Gönül. Kendi kurduğu tuzak.', 'yuz_banka'],
      ['turan', 'Evet. İpotek var. Borç var. Ama vekâletname yasal. Annem imzaladı. Bunu kimse değiştiremez.', 'yuz_banka'],
      ['baba', 'Annem imzaladı mı abi? Gözlerine bakarak söyle. Annem imzaladı mı?', 'yuz_banka'],
      [N, 'Turan Amca kardeşinin gözlerine bakamıyor. Yere bakıyor. Bir şey söylemiyor. Sessizlik bir itiraf gibi, ama tam değil.', 'yuz_banka'],
      [N, 'Söylüyorsun. Tarih, saat, hastane, kâtibin notu. Koyu gözlük, başörtüsü, konuşmayan bir kadın. Turan Amca’nın elinden şişe kayıyor, toprağa düşüyor, rakı akıyor.', 'yuz_vekalet'],
      ['turan', 'Kâtip mi söyledi? O ihtiyar... Hatırlamaz sanıyordum. Üç yıl oldu.', 'yuz_vekalet'],
      ['baba', 'Kimdi abi? O masaya kimi oturttun annemin yerine?', 'yuz_vekalet'],
      ['turan', 'Kayınvalidem. Rahmetli. Annemle aynı boyda, aynı yaştaydı. Koyu gözlük taktırdım. Konuşmadı. İmzayı ben öğrettim ona, bir hafta çalıştık. Annem hastanedeydi, gözleri kapalıydı. Hiç bilmedi. Kimse bilmedi.', 'yuz_vekalet'],
      [N, 'Kaydı oynatıyorsun. Turan Amca’nın sesi gecenin içinde yankılanıyor: “Annem hiçbir şey öğrenmez. Yarın noterde kâğıtları hazırlarız.” Turan Amca kendi sesini duyunca irkiliyor.', 'yuz_kayit'],
      ['turan', 'Beni kaydettin. Yeğenim beni kaydetti. Elimi sıktın, gülümsedin, kaydettin.', 'yuz_kayit'],
      [N, 'Turan Amca gülüyor. Bu sefer gerçekten. Acı ama gerçek. “Bana çekmişsin” diyor. “Gerçekten bana çekmişsin.” Sonra yüzünü ellerine gömüyor. Konuşmaya başlıyor. Vekâletname, noter, kayınvalidesi, koyu gözlük. Her şeyi.', 'yuz_kayit'],
      [N, 'Babana dönüyorsun. Baban bir an şaşırıyor. Sonra abisine dönüyor. Konuşmuyor. Sadece abisinin yanına, ağacın dibine oturuyor. Toprağa. Kardeş kardeşin yanına.', 'yuz_baba'],
      ['baba', 'Abi. Kırk yıl sana inandım. Gümrükte bir müdür bana rüşvet teklif ettiğinde seni aradım, ne yapayım diye. Sen “yapma” dedin. Hatırlıyor musun? “Bizim ailede eğri iş yapılmaz” dedin.', 'yuz_baba'],
      [N, 'Turan Amca bir şey söylemiyor. Uzun bir sessizlik. Sonra ayağa kalkıyor, el fenerini yakıyor. “Annemin kimliği yarın on birde masada olacak” diyor. “Gerisini de mahkeme konuşsun.” Ağaçların arasında kayboluyor.', 'yuz_baba'],
      [N, 'Turan Amca gömleğinin cebinden bir kart çıkarıyor. Babaannenin kimliği. Babana uzatıyor. Baban alıyor. Turan Amca’nın elleri titriyor.', 'yuz_vekalet'],
      [N, 'Turan Amca gömleğinin cebinden bir kart çıkarıyor. Babaannenin kimliği. Babana uzatıyor. Baban alıyor. Turan Amca’nın elleri titriyor.', 'yuz_kayit'],
      ['turan', 'Anneme söyleyin. Ben söyleyemem. Yarın nikâhta olurum ya da olmam. Bilmiyorum. Yüzüne bakamam.', 'yuz_vekalet'],
      ['turan', 'Anneme söyleyin. Ben söyleyemem. Yarın nikâhta olurum ya da olmam. Bilmiyorum. Yüzüne bakamam.', 'yuz_kayit'],
      [N, 'Zeytinlikten dönerken baban bir şey söylemiyor. Ama bir ağacın yanında duruyor, gövdesine elini koyuyor. Dedenin diktiği ağaç. Baban başını gövdeye yaslıyor. Bir dakika. Sonra yürümeye devam ediyor.']],
      next: 'i2c' },

    i2c: { set: 'bahce', mood: 'gece', on: ['baba'], lines: [
      [N, 'Zeytinlikten köye dönen toprak yol. Ay arkanızda, gölgeleriniz önünüzde uzanıyor. Baban yavaş yürüyor. Elleri cebinde. Bir şey düşünüyor.'],
      ['baba', 'Biliyor musun, abim beni bisiklete bindirmeyi öğretmişti. Bu yolda. Ben sekiz yaşındaydım, o on üç. Arkamdan tuttu, bıraktı, ben düştüm. Kalktım. Yine tuttu, yine bıraktı.'],
      ['baba', 'Onuncu seferde düşmedim. Arkama baktım, abim yoktu. Kırk metre geride, gülüyordu. Ben onu tutuyor sanmıştım. Meğer çoktan bırakmış.'],
      [N, 'Baban duruyor. Yolun kenarındaki bir taşa oturuyor. Sen de yanına oturuyorsun. Köyün ışıkları uzakta, kına gecesinin türküleri rüzgârla geliyor.'],
      ['baba', 'Kırk yıl abimin arkamda olduğunu sandım. Gümrükte bir sorun olsa abimi arardım. Evlenirken abime sordum. Sen doğduğunda abime haber verdim ilk. Meğer abim çoktan bırakmış. Ben fark etmemişim.'],
      [N, 'Baban gözlüğünü çıkarıp siliyor. Gömleğinin ucuyla. Gözlük temiz, ama siliyor. Bir şey yapmak için.'],
      ['baba', 'Şimdi düşmedim ama. Bu sefer düşmedim. Sen tuttun galiba. Ya da annem. Ya da o kaptan. Bilmiyorum.'],
      [N, 'Baban kalkıyor. Elini uzatıyor, seni de kaldırıyor. Bir an elini bırakmıyor. Sonra bırakıyor. Kırk metre önden yürümeye başlıyor. Dönüp bakmıyor. Ama adımları hafif.'],
      [N, 'Köyün girişinde, muhtarlığın önünde, Nehir’in pikabının farları yanıyor. Bir de kahvehanenin ışığı. Kahvehanede Hüsnü ile köyün amcaları bir şey kutluyor, belli. Okeyde beşinci eli kazanmış olmalı.']],
      next: 'i2d' },

    i2d: { set: 'bahce', mood: 'gece', on: ['baba'], lines: [
      [N, 'Köyün girişinde baban duruyor. Sola, toprak bir yola dönüyor. Mezarlığa. Bir şey söylemeden. Arkasından gidiyorsun.'],
      [N, 'Köy mezarlığı. Selviler, alçak taş duvar, ay ışığında beyaz taşlar. Baban bir taşın önünde duruyor. “Necmi Yılmaz. 1931–1977.” Taşın üstünde bir zeytin dalı oyulmuş.'],
      ['baba', 'Baba. Annem evleniyor. Yarın. Bir kaptanla.'],
      [N, 'Baban bir süre susuyor. Rüzgâr selvileri sallıyor. Baban dedenin ceketini getirmiş, kolunda. Ceketi taşın üstüne seriyor, bir an.'],
      ['baba', 'Kızma. Annem kırk sekiz yıl seni bekledi. Yani seni değil. Ama seni de bekledi. Her bayram buraya geldi. Her bayram çiçek getirdi. Sen bunu bilmezsin. Ben bilirim.'],
      ['baba', 'Ben senin ceketini giyeceğim yarın. Annem istedi. Sen de nikâhta ol diye. Gel yani. Ceketin içinde.'],
      [N, 'Baban ceketi alıyor, katlıyor. Taşın önüne çömeliyor. Bir avuç toprak alıyor, eline. Bakıyor. Sonra cebine koyuyor. İlaç kutusunun, gelin mendilinin yanına.'],
      [N, 'Kalkıyor. Sana dönüyor. Gözleri ıslak ama sesi düz.'],
      ['baba', 'Abim babamın ilk karısının oğlu. Biliyor muydun? Annem onu on beş yaşından büyüttü. Kendi oğlu gibi. Şimdi abim annemin zeytinliğini bankaya verdi. Annemin gözleri bantlıyken.'],
      ['baba', 'Babam sağ olsa ne derdi bilmiyorum. Ama annem ne diyecek biliyorum. Hiçbir şey. Annem bir şey demez. Bir şey yapar.'],
      [N, 'Mezarlıktan çıkıyorsunuz. Arkanızda selviler. Önünüzde köyün ışıkları. Bir yerden davul sesi, kahvehaneden. Bir yerden kahkaha, avludan. Baban hızlanıyor. “Hadi” diyor. “Annem uyumamıştır. Uyumaz o. Bizi bekler.”']],
      next: 'i3' },

    i3: { set: 'ev', mood: 'gece', on: ['nebahat', 'baba', 'anne', 'gonul', 'turan'], lines: [
      [N, 'Babaannenin evi. Gece biri geçiyor. Herkes salonda. Babaannen sedirde, kınalı avucu bağlı. Hüsnü yanında. Baban anlatıyor. Ya da anlatmaya çalışıyor.'],
      [N, 'Baban her şeyi anlatıyor. Kayınvalide, koyu gözlük, noter. Babaannen dinliyor, hiç kıpırdamadan. Sonra sadece bir şey söylüyor: “Hayriye mi? Hayriye Hanım mı? Rahmetli? Bana hep lokum getirirdi.” Sonra gözlerini kapatıyor.', 'yuz_vekalet'],
      [N, 'Baban her şeyi anlatıyor. Kayıt, rüşvet teklifi, Turan’ın itirafı. Babaannen dinliyor, hiç kıpırdamadan. Sonra gözlerini kapatıyor. Bir süre öyle kalıyor.', 'yuz_kayit'],
      [N, 'Baban anlatıyor. İpotek, borç, Turanoil. Ama vekâletnamenin nasıl alındığını bilmiyor. Babaannen dinliyor, sonra sadece “Gözlerim bantlıydı” diyor. “Bir kâğıt getirdi. Hastane parası dedi.”', 'yuz_banka'],
      [N, 'Baban anlatıyor. Zeytinlikte abisinin yanına oturduğunu, ona gümrükteki rüşveti hatırlattığını. Babaannen dinliyor. “Turan yarın gelirse konuşurum” diyor. “Gelmezse de konuşurum. Arkasından.”', 'yuz_baba'],
      [N, 'Tam o sırada kapı açılıyor. Turan Amca. Eşikte duruyor. Gözleri kırmızı, sarhoş. Ama gelmiş. Babaannen gözlerini açıyor, ona bakıyor.'],
      [N, 'Turan Amca bir şey diyecek gibi oluyor. Sonra başka bir şey söylüyor. Parmağıyla seni gösteriyor. Sesi sarhoş, yüksek.'],
      ['turan', 'Ben kötüyüm, tamam! Ama bu da masum değil! Annemi kim kaçırdı? Facebook’u kim açtı? Kim o adamı buldu ona? Bu! Bu çocuk! Siz beni suçluyorsunuz ama asıl her şeyi başlatan bu!', '!not_goster'],
      ['turan', 'Ben kötüyüm, tamam! Ama bu da masum değil! Facebook’u açan bu! Tesiste söyledi, herkes biliyor ama kimse bir şey demiyor! Annemi bu kaçırdı!', 'not_goster'],
      [N, 'Salonda bir sessizlik. Annen sana bakıyor. Gönül Hala sana bakıyor. Baban biliyor, ama annen bilmiyordu. Gönül Hala tesiste duymuştu ama unutmuştu. Şimdi herkes hatırlıyor.', 'not_goster'],
      [N, 'Salonda bir sessizlik. Annen sana bakıyor. Gönül Hala sana bakıyor. Baban sana bakıyor. Haluk Bey kapıda donup kalmış. Barış bir adım öne çıkıyor, sonra duruyor. Efe telefonunu indiriyor.', '!not_goster'],
      [N, 'Herkes bir cevap bekliyor. Babaannen de. Ama babaannen başka bir şey de bekliyor gibi. Kendi adına konuşmak için izin.']],
      sure: 10,
      ipucu: 'Sır sonunda masada. Onu nasıl karşıladığın, ailenin seni yarın nikâh masasında nereye oturtacağını belirler.',
      choices: [
        { t: '“Evet. Ben açtım. Ve yine açardım.”', to: 'i3b', set: 'sir_sahiplen', guven: { nebahat: +1, baba: +1 }, adim: 'r9_yan.sir' },
        { t: 'Gül. “Amca, ben sadece şifre koydum. Kaçmayı babaannem kendi öğrendi.”', to: 'i3b', set: 'sir_gul', guven: { efe: +1 }, adim: 'r9_yan.sir' },
        { t: 'Babaannene bak. Bırak o konuşsun.', to: 'i3b', set: 'sir_babaanne', guven: { nebahat: +1 }, varsayilan: true, adim: 'r9_yan.sir' }] },

    i3b: { set: 'ev', mood: 'gece', on: ['nebahat', 'turan', 'anne', 'baba'], lines: [
      [N, 'Söylüyorsun. Sesin titremiyor. Annen ağzını açıyor, kapatıyor. Gönül Hala bir an kızacak gibi oluyor, sonra gülüyor. Baban başını sallıyor, yavaşça. Gururla mı, yorgunlukla mı, belli değil.', 'sir_sahiplen'],
      ['anne', 'Sen mi? Facebook mu? Ben sana Saniye Teyzene bile hesap aç dedim, açmadın!', 'sir_sahiplen'],
      [N, 'Bütün salon gülüyor. Turan Amca hariç. Turan Amca eşikte, sallanarak duruyor. Silahı elinden alınmış bir adam gibi.', 'sir_sahiplen'],
      [N, 'Gülüyorsun. Efe kahkahayı basıyor. Gönül Hala da. Annen bir an şaşırıyor, sonra o da gülüyor. Gerginlik bir balon gibi patlıyor.', 'sir_gul'],
      ['nebahat', 'Doğru. Şifreyi o koydu. Ben de değiştirdim. Şimdi şifremi bilen tek kişi Hüsnü. Bir de Nehir. Bir de bu çocuk, çünkü tahmin etti. Akıllı çocuk.', 'sir_gul'],
      [N, 'Babaannene bakıyorsun. Babaannen sana bakıyor. Sonra yavaşça ayağa kalkıyor. Kınalı avucunu Turan Amca’ya doğru kaldırıyor.', 'sir_babaanne'],
      ['nebahat', 'Turan. Bu çocuk bana bir hesap açtı. Sen bana bir vekâletname açtın. Birinde elli dokuz yıllık mektubumu buldum. Ötekinde zeytinliğimi kaybettim. Sence hangisi beni kaçırdı?', 'sir_babaanne'],
      [N, 'Turan Amca bir şey söyleyemiyor. Salonda kimse bir şey söylemiyor. Babaannen oturuyor. Bitti.', 'sir_babaanne'],
      [N, 'Turan Amca eşikten geri çekiliyor. Bir şey söylemeden. Kapı yavaşça kapanıyor. Dışarıda ayak sesleri, toprağın üstünde, uzaklaşıyor.'],
      [N, 'Babaannen derin bir nefes alıyor. Hüsnü’nün elini tutuyor. Sonra salondaki herkese bakıyor. Tek tek. En son sana.'],
      ['nebahat', 'Yarın on birde nikâh. Şahit lazım. İki şahit. Biri Hüsnü’nün tarafından. Barış. Öbürü benim tarafımdan. Kim olsun? Siz seçin. Ama doğru seçin.'],
      [N, 'Baban bir adım atıyor. Gönül Hala bir adım atıyor. Sonra ikisi birden sana bakıyor. Babaannen de sana bakıyor. Bu ailede son kararları artık sen veriyorsun, belli.']],
      ipucu: 'Nikâh şahidi bir imza atar. Ama o imza, bu ailenin kimin etrafında yeniden toplanacağını da söyler.',
      choices: [
        { t: '“Babam olsun. Annesinin nikâhına o şahit olsun.”', to: 'i4', set: 'sahit_baba', guven: { baba: +2 }, adim: 'r9_kina.sahit' },
        { t: '“Gönül Hala olsun. Bu bayram en çok o değişti.”', to: 'i4', set: 'sahit_gonul', adim: 'r9_kina.sahit' },
        { t: '“Ben olayım. Facebook’u açan, imzayı da atsın.”', to: 'i4', set: 'sahit_sen', guven: { nebahat: +1 }, adim: 'r9_kina.sahit' }] },

    i4: { set: 'ev', mood: 'gece', on: ['haluk', 'baris', 'husnu'], son: true, lines: [
      [N, 'Baban gözlerini kırpıştırıyor. Elli sekiz yaşında bir adam, annesinin nikâhına şahit olacak. “Ben mi?” diyor. Annen dirseğiyle dürtüyor. “Sen tabii Necati. Kim olacak?”', 'sahit_baba'],
      [N, 'Gönül Hala elini ağzına götürüyor. Ağlamaya başlıyor. Babaannen kollarını açıyor. Gönül Hala annesine sarılıyor, bir yıllık kırgınlık, iki günlük pişmanlık, hepsi bir sarılmada.', 'sahit_gonul'],
      [N, 'Babaannen gülümsüyor. “Tabii” diyor. “Sen başlattın, sen bitireceksin.” Baban omzuna vuruyor. Bir kere. Gümrük memuru usulü. Onay.', 'sahit_sen'],
      [N, 'Gece ikiyi geçiyor. Herkes yatmaya hazırlanıyor. Kapıda Haluk Bey beliriyor. Elinde telefonu. Yüzü bembeyaz.'],
      [N, 'Haluk Bey konuşmaya başlıyor ama sesi çıkmıyor. Barış babasının yanına gidiyor. Haluk Bey oğluna telefonu uzatıyor. Ekranda bir mesaj. Nikâh memuru Fikret Bey’den.'],
      [N, 'Fikret Bey yazmış: “Necati Bey ve Haluk Bey. Yarınki nikâh için iki dilekçe aldım. Biri gelinin akli melekeleri hakkında. Diğeri damadın. Hüsnü Bey hakkındaki dilekçeyi oğlu Haluk Bey vermiş. İkisi de incelenecek. Raporlar masada olmalı.”'],
      [N, 'Barış babasına bakıyor. Haluk Bey oğluna bakamıyor. Babasının hakkında dilekçe vermiş. Cunda’daki ev için. Borç için. Bayramdan önce, öfkeyle, Gönül Hala’yla birleştiği o gün.'],
      ['haluk', 'Ben... o gün yazdım. Cunda’da. Gönül Hanım’la konuştuktan sonra. Sonra unuttum. Geri çekmeyi unuttum. Barış, ben...'],
      ['baris', 'Dedemin hakkında. Dedemin akli melekeleri hakkında. Baba. Dedem bugün kahvehanede okeyde dört el üst üste kazandı.'],
      [N, 'Haluk Bey bir şey söyleyemiyor. Barış dönüp çıkıyor. Avluya. Gecenin içine. Haluk Bey arkasından bakıyor. Elinde telefon, ekranı yanıyor.'],
      [N, 'Ve Hüsnü Kaptan’ın hakkında bir rapor yok. Kimse onu muayene etmedi. Yarın on birde nikâh memuru masada iki rapor isteyecek. Birinin raporu var. Ötekinin yok.'],
      [N, 'Hüsnü sedirde oturuyor. Kınalı avucunu açmış, bakıyor. Halka, içinde halat. Sonra başını kaldırıp sana bakıyor, sakin, bir kaptanın fırtına öncesi bakışı.'],
      ['husnu', 'Evlat. Seksen bir yaşındayım. Kalbim bir yıl diyor, belki beş. Yarın on birde ben o ağacın altında olacağım. Raporla ya da raporsuz. Elli dokuz yıl bekledim. Bir saat daha beklemem.'],
      [N, 'Avucunda Nehir’in sürdüğü kına, cebinde babaannenin on dokuz yaşındaki fotoğrafı. Bu gece bir köy sana bir şey öğretti.', 'r9_kina'],
      [N, 'Yarın on bir. Bir ağaç, iki rapor, bir kimlik, bir dilekçe, bir de yetmiş dokuz yaşında bir gelin. Ve sen, son düğümün başında.']],
      gelecek: 'Nikâh sabahı: bir raporsuz damat, bir pişman oğul, bir boş sandalye ve altı yüz yaşında bir ağacın altında elli dokuz yıllık bir “evet”.' }
  }
};
