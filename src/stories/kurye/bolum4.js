import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 4: "Yağmur Primi"
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Önceki bölümlerden okunan: k3_kaptan_*, k2_savci_*, k1_saadet_uyar, k2_anne_dogru, k3_volkan_uyar.
// Büyük kararlar:
//   k4_sozcu_evet / k4_sozcu_hayir       iskelede eylemin yüzü olmak
//   k4_banka_memur / k4_banka_izle       bankada Saadet Hanım'ın yanında (izle: delil zarf)
// Mini oyunlar: d2 süreli karar · g4ara iskele (ara) · g4sohbet gece annen yazıyor (sohbet).

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Burak’ın Kaptan Kurye teklifini kabul ettin. Salı gecesi için senden isim bekliyor.', 'k3_kaptan_evet'],
    ['Burak’ın teklifini reddettin. “Algoritma saygı duymaz” dedi.', 'k3_kaptan_ret'],
    ['Burak’la görüşmeyi gizlice kaydettin: kırk iki dakika.', 'k3_kaptan_kayit'],
    ['Volkan’ı uyardın. Sana kızıp gitti.', 'k3_volkan_uyar'],
    ['Volkan’a bir şey söylemedin. Bebek odasını maviye boyatmış.', 'k3_volkan_sus'],
    ['Saadet Hanım’ın buzdolabında bir not var: “Çarşamba banka. Perşembe saat üç. Şifre: Ankara.”'],
    ['Sabaha karşı Cemo’nun hesabı kalıcı olarak kapatıldı.']],
  gorevler: [
    { id: 'k4_yagmur', ad: 'Yağmurda kimseyi bırakma', alt: 'Cemo’nun hesabı kapandı, Saadet Hanım yarın bankada, iskelede kırk kurye bekliyor.',
      adimlar: [{ id: 'cemo', ad: 'Cemo’nun yanında ol' }, { id: 'iskele', ad: 'İskelede kimin olduğunu gör' }, { id: 'anne', ad: 'Annenin mesajlarına cevap ver' }], gerek: 2,
      odul: { not: 'Bu yağmurda kimse yalnız kalmadı.' } }],
  nodes: {
    g4soguk: { set: 'iskele', mood: 'gece', soguk: true, lines: [
      [N, 'Karaköy iskelesi, gece on bir. Yağmur rıhtımın tahtalarına vuruyor, kırk kişinin telefon ışığı suya yansıyor.'],
      [N, 'Cemo devrilmiş bir bidonun üstünde duruyor, sesi rüzgârda kopa kopa geliyor: “Bizim bir yüzümüz olmalı. Kameraya bakacak biri.”'],
      [N, 'Kırk kafa aynı anda sana dönüyor.']],
      next: 'd0' },

    d0: { set: 'sokak', mood: 'yagmur', bolum: 'Bölüm 4 · Yağmur Primi', lines: [
      [N, 'Salı sabahı İstanbul sağanakla uyanıyor. Uygulama yağmur bonusunu ikiye katlamış; teslimat başına otuz lira. Bildirim her beş dakikada bir “Yağmur şampiyonları kazanır!” diye bağırıyor.'],
      [N, 'Cemo’nun hesabı kapandığından beri grupta kimse şaka yapmıyor. Cemo’nun kız kardeşinin dershane taksiti cuma günü; Cemo bunu kimseye söylemedi, Tuba’dan duydun.'],
      [N, 'Telefonda Burak’tan bir mesaj var: “Bu gece büyük gece. İlk raporunu bekliyorum Kaptan.”', 'k3_kaptan_evet'],
      [N, 'Cemo benzinliğin arkasında, sundurmanın altında oturuyor. Motoru yanında, kaskı kucağında. Bu yağmurda çalışamayan tek kurye o.'],
      [N, 'Sipariş ekranı dolup taşıyor. Her biri otuz lira, Fıstık’ın taksiti üç bin iki yüz.']],
      ipucu: 'Yağmur bonusu yarın da yağar. Cemo’nun yalnız kaldığı sabah bir kere gelir.',
      choices: [
        { t: 'Uygulamayı kapat, benzinliğe Cemo’nun yanına git.', to: 'd0b', set: 'cemoya_kos', guven: { cemo: +1, puan: -1 }, adim: 'k4_yagmur.cemo' },
        { t: 'Yağmur bonusunu topla, öğlen Cemo’ya uğrarsın.', to: 'd0b', set: 'yagmur_prim', guven: { puan: +1 } },
        { t: 'Cemo’ya sesli mesaj at: “Abi, öğlen Nazmi Usta’da buluşalım. Çorba benden.”', to: 'd0b', set: 'cemoya_ses', guven: { cemo: +1 }, adim: 'k4_yagmur.cemo' }] },

    d0b: { set: 'sokak', mood: 'yagmur', on: ['cemo?cemoya_kos'], lines: [
      [N, 'Sundurmanın altında Cemo’nun yanına oturuyorsun. Cemo sana bakıp bir şey demeden çay bardağını uzatıyor. Bir süre ikiniz de yağmuru izliyorsunuz.', 'cemoya_kos'],
      ['cemo', 'Altı yıl kardeşim. Altı yıl, kırk bin teslimat. Bir mesajla bitti. Topluluk kuralları.', 'cemoya_kos'],
      [N, 'Sabahtan öğlene on dört teslimat yapıyorsun. Montunun içine kadar ıslanıyorsun, telefonun ekranı damlalarla buğulanıyor. Dört yüz yirmi lira.', 'yagmur_prim'],
      [N, 'Cemo’nun cevabı bir dakika sonra geliyor, kısa: “Çorbayı Nazmi Usta ısmarlar, sen ekmeği al.” Arkasından bir gülme sesi.', 'cemoya_ses'],
      [N, 'Öğlene doğru bir sipariş daha düşüyor: Bomonti, üçüncü kat, bir balık. Kapıyı atletli, terlikli bir adam açıyor.']],
      next: 'd0c' },

    d0c: { set: 'apartman', mood: 'yagmur', lines: [
      [N, 'Adam paketi alıyor, içine bakıyor: bir levrek, buz üstünde. Sonra kapının arkasından şişkin bir çöp poşeti çıkarıp sana uzatıyor.'],
      [N, '“Aşağı inerken şunu da at kardeşim” diyor. “Yağmurda inemem, romatizmam var.” Poşetten balık kokusu geliyor, dibi de biraz ıslak.'],
      [N, 'Uygulamanın kurallarında çöp diye bir madde yok. Bahşiş butonunda ise adamın parmağı duruyor.']],
      ipucu: 'Bazı müşteriler kuryeyi kapıcı sanır. Ne kadar yardım edeceğin, ne kadar kendin kalacağın sana kalmış.',
      choices: [
        { t: 'Poşeti al, aşağıda at.', to: 'd0d', set: 'cop_al', guven: { puan: +1 } },
        { t: '“Kusura bakmayın abi, çöp almıyoruz.”', to: 'd0d', set: 'cop_ret' },
        { t: '“Alırım ama levreğin yarısı benim.”', to: 'd0d', set: 'cop_saka' }] },

    d0d: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Poşeti alıp aşağı iniyorsun. Konteynerin kapağı rüzgârda açılıp kapanıyor. Telefona beş yıldız ve on lira bahşiş düşüyor; bir de not: “Çok iyi çocuk.”', 'cop_al'],
      [N, 'Adam bir an bakıp kapıyı kapatıyor. İki yıldız. Açıklama: “Kurye kaba.” Merdivende yağmur suyu ayakkabına doluyor.', 'cop_ret'],
      [N, 'Adam gülmeye başlıyor. “Sen bana bak” deyip içeriden bir poşet mandalina getiriyor, çöple birlikte uzatıyor. Çöpü atıyorsun, mandalinaları çantana koyuyorsun.', 'cop_saka'],
      [N, 'Yağmur biraz hafifliyor. Lezzet Durağı’nın camı buğulanmış, içeride kuzine soba yanıyor.']],
      next: 'd1' },

    d1: { set: 'kafe', on: ['nazmi', 'tuba', 'cemo'], lines: [
      [N, 'Tuba bu sabah ay yıldızlı çoraplar giymiş, sobanın önünde ayaklarını kurutuyor. Cemo masada, önünde bir kâse çorba, dokunmamış.'],
      ['nazmi', 'Cemal, beni dinle. Rahmetli kardeşimin motoru depoda duruyor. Lokantanın telefon siparişlerini sen götür. Komisyon yok, uygulama yok, benim müşterilerim.'],
      ['cemo', 'Usta, sağ ol. Ama bir lokantayla ben ne yaparım? Haftada yirmi sipariş.'],
      [N, 'Cemo kaşığı bırakıp düşünüyor. Gözleri camdan karşı sıradaki dükkânlara kayıyor: bir pideci, bir börekçi, bir çiğköfteci.'],
      ['cemo', 'Ama Kurtuluş’ta on beş lokanta var. Hepsi uygulamaya yüzde otuz komisyon veriyor. Biz on lokantayı, beş kuryeyi bir araya getirsek…'],
      ['tuba', 'Adı “Tuba Getir” olsun! Logosu da kanatlı bir kristal küre.'],
      ['nazmi', 'Kızım, o iş kooperatif olur, senin falcı dükkânın değil.'],
      [N, 'Cemo sana bakıyor. Bir fikrin ilk dakikasında kimin yanında durduğunu hatırlar insan.']],
      ipucu: 'Bir fikre ilk gün inanan, onun ilk ortağı olur. Kuşku duyan da ilk denetçisi.',
      choices: [
        { t: '“Abi, ben bilgisayarcıyım. Siparişleri toplayacak bir sistemi ben yazarım.”', to: 'd1b', set: 'koop_evet', guven: { cemo: +1 } },
        { t: '“Kapıda buna izin verir mi abi? Lokantaları da cezalandırırlar.”', to: 'd1b', set: 'koop_suphe' },
        { t: '“Tuba Getir’e oy veriyorum.”', to: 'd1b', set: 'koop_tuba' }] },

    d1b: { set: 'kafe', on: ['nazmi', 'tuba', 'cemo'], lines: [
      ['cemo', 'Sen mi yazarsın? Kardeşim sen bir yarım mühendissin, yarım da olsa yeter bize.', 'koop_evet'],
      [N, 'Cemo kâseyi kendine çekip çorbasını içmeye başlıyor. Nazmi Usta kepçeyi tencereye üç kere vuruyor.', 'koop_evet'],
      ['nazmi', 'Cezalandırırlarsa cezalandırsınlar. Ben otuz yıl uygulamasız çorba sattım.', 'koop_suphe'],
      ['cemo', 'Haklısın, düşüneceğiz. Ama düşünmeden de olmaz, sormadan da.', 'koop_suphe'],
      [N, 'Tuba çığlık atıp sana sarılıyor. Nazmi Usta başını iki yana sallıyor, Cemo ise ilk kez gülüyor. Çorbasını da içiyor.', 'koop_tuba'],
      [N, 'Telefonun aynı anda iki kez titriyor. İki sipariş, iki farklı yön.']],
      next: 'd2' },

    d2: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Birinci sipariş Feriköy Gece Veteriner Kliniği’nden. Not kısmında Selin yazmış: “Mama yetişsin. Arabanın altında bir yavru var, çıkaramıyorum.”'],
      [N, 'İkinci sipariş Cihangir’den, yedinci kattan. Mert’in notu: “Yağmuru kaydediyorum. Bir motor sesi lazım, ıslak asfaltta. Mercimek de var tabii.”'],
      [N, 'İkisi zıt yönde. Uygulama birini seçmen için on saniye veriyor.']],
      sure: 10,
      ipucu: 'Yağmurda bir kapıya koşarsın, öbürü kapalı kalır. Uygulama bazen ikisini birden dayatır.',
      choices: [
        { t: 'Feriköy. Selin ve yavru kedi.', to: 'd3', set: 'yagmur_selin', guven: { selin: +1 } },
        { t: 'Cihangir. Mert ve yağmur.', to: 'd3', set: 'yagmur_mert', guven: { mert: +1 } },
        { t: 'Karar veremedin, uygulama ikisini birden atadı.', to: 'd3', set: 'yagmur_ikisi', guven: { puan: -1 }, varsayilan: true }] },

    d3: { set: 'sokak', mood: 'yagmur', on: ['selin?yagmur_selin', 'mert?yagmur_mert'], lines: [
      [N, 'Selin bir arabanın altına yarı beline kadar girmiş, yeşil önlüğü çamur içinde. Arabanın altından ince bir miyavlama geliyor.', 'yagmur_selin'],
      ['selin', 'Annesi sabah araba çarpmasıyla öldü. Bu çıkmıyor, benden korkuyor. Sen yat şuraya, kolun daha uzun.', 'yagmur_selin'],
      [N, 'Islak asfalta yüzüstü uzanıp elini uzatıyorsun. Yavru parmağını tırmalıyor, sonra avucuna tırmanıyor. Selin montunu çıkarıp yavruyu sarıyor.', 'yagmur_selin'],
      [N, 'Mert apartmanın önünde, şemsiyesiz, mikrofonu poşete sarmış bekliyor. Fıstık’ı çalıştırıp ıslak asfaltta yavaşça geçmeni istiyor, üç kere.', 'yagmur_mert'],
      ['mert', 'Oyunda bir sahne var. Bir kurye yağmurda yaşlı bir kadının kapısına koşuyor. Sesini senden almak istiyorum.', 'yagmur_mert'],
      [N, 'Mert’in dediği sahne aklına Saadet Hanım’ı getiriyor. Seksen iki basamak, iki zil, iki zincir.', 'yagmur_mert'],
      [N, 'Önce Feriköy’e gidiyorsun, sonra Cihangir’e. Selin mamayı yavrunun yanında bekletmiş, Mert mercimeği soğumuş hâlde alıyor. İkisi de aynı cümleyi kuruyor: “Geç kaldın.”', 'yagmur_ikisi'],
      [N, 'Uygulama iki teslimatı da geç işaretliyor. Yağmur bonusu cezaya gidiyor.', 'yagmur_ikisi']],
      ipucu: 'Islak bir anda söylediğin şey, kuru bir günde hatırlanır.',
      choices: [
        { t: 'Selin’e: “Adı Yağmur olsun.”', to: 'd3b', set: 'selin_yagmur', guven: { selin: +1 }, if: 'yagmur_selin' },
        { t: 'Montunu Selin’in omzuna at: “Sen üşüyorsun, kedi değil.”', to: 'd3b', set: 'selin_ceket', guven: { selin: +1 }, if: 'yagmur_selin' },
        { t: 'Mert’e Saadet Hanım’ı anlat.', to: 'd3b', set: 'mert_anlat', guven: { mert: +1 }, if: 'yagmur_mert' },
        { t: 'Mert’e: “Sesimi al, ama sahnenin sonunda kapı açılsın.”', to: 'd3b', set: 'mert_kapi', guven: { mert: +1 }, if: 'yagmur_mert' },
        { t: 'Islak montunu sıkıp bir sonraki siparişe geç.', to: 'd3b', set: 'yagmur_devam' }] },

    d3b: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Selin yavruya bakıp “Yağmur” diye tekrarlıyor. “İlk defa birinin koyduğu ada itiraz etmiyorum” diyor.', 'selin_yagmur'],
      [N, 'Selin montuna bakıyor, sonra sana. Geri vermiyor. “Yarın kliniğe gelip alırsın” diyor ve kapıyı kapatıyor. Kapı kapanırken montunun yakasını burnuna kadar çektiğini görüyorsun.', 'selin_ceket'],
      [N, 'Mert dinlerken kaydı kapatıyor. Sonunda “O kadına kimse kapıyı açmasın” diyor. “Senden başka. Bir şeye ihtiyacın olursa ben buradayım. Kayıt cihazım da.”', 'mert_anlat'],
      [N, 'Mert gülümsüyor. “Sahnenin sonunda kapı açılacak” diyor. “Bir kedi miyavlayacak, kadın teşekkür edecek. Söz.”', 'mert_kapi'],
      [N, 'Islak montunu sıkıp yola çıkıyorsun. Akşama kadar yirmi iki teslimat. Parmakların artık soğuğu hissetmiyor.', 'yagmur_devam'],
      [N, 'Akşamüstü bir mesaj geliyor. Saadet Hanım: “Gelir misin? Bir şey söyleyeceğim.”']],
      next: 'd4' },

    d4: { set: 'apartman', mood: 'yagmur', on: ['saadet'], lines: [
      [N, 'Saadet Hanım bu sefer kapıyı zincirli açmıyor. Seni bekliyormuş, salonda iki fincan çay hazır.'],
      [N, 'Saadet Hanım sana hâlâ küskün, ama çağıracak başka kimsesi yok. “Polis bir daha gelmedi” diyor. “Gelmesinler de.”', 'k2_savci_polis'],
      [N, 'Cengiz yine aramış. “Cuma gelmeye çalışırım” demiş. Saadet Hanım bunu söylerken masanın örtüsünü düzeltiyor, düzeltilecek bir şey yokken.', 'k2_savci_cengiz'],
      ['saadet', 'Yarın sabah dokuz buçukta bankaya gideceğim. Savcı Bey her şeyi hazırlamış. Kimse sormayacakmış.'],
      ['saadet', 'Ama ben yine de korkuyorum yavrum. Yaşlı bir kadın, o kadar para, sokakta…'],
      [N, 'Saadet Hanım fincanını tabağa bırakıyor. Sesi küçülüyor.'],
      ['saadet', 'Gelir misin benimle? Kimseye söylemeden. Sadece yanımda dur.']],
      ipucu: 'Yanında duracaksan, nasıl duracağını sen bileceksin.',
      choices: [
        { t: '“Gelirim Saadet Hanım. Dokuz buçukta kapıdayım.”', to: 'd5', set: 'banka_gel', guven: { saadet: +1 } },
        { t: '“Gitmeyin Saadet Hanım. Bu adam savcı değil.”', to: 'd5', set: 'banka_gitme' },
        { t: '“Gelirim. Ama bir şartla: bankada memura ben de bir şey soracağım.”', to: 'd5', set: 'banka_sart' }] },

    d5: { set: 'apartman', mood: 'yagmur', on: ['saadet'], lines: [
      ['saadet', 'Allah razı olsun. Rauf da öyle derdi: “Bankaya yalnız gitme, sayıları karıştırırsın.”', 'banka_gel'],
      ['saadet', 'Savcı Bey “Sizi kandırmaya çalışan olacak” dedi. Sen de mi onlardansın şimdi?', 'banka_gitme'],
      [N, 'Saadet Hanım ellerini dizlerine koyup bir süre susuyor. Sonra “Yine de gel” diyor. “Gel de gör, ben deli değilim.”', 'banka_gitme'],
      [N, 'Saadet Hanım kaşlarını çatıyor. “Memura ne soracaksın?” “Göreceksiniz” diyorsun. Bir süre sana bakıyor, sonra başını sallıyor.', 'banka_sart'],
      [N, 'Merdivenlerden inerken saat dokuz. İskele toplantısına iki saat var. Grup mesajları art arda düşüyor, telefon cebinde bir an bile susmuyor.']],
      next: 'd5x' },

    d5x: { set: 'sokak', mood: 'yagmur', on: ['volkan'], lines: [
      [N, 'Bomonti ışıklarında yanına kırmızı ceketli biri yanaşıyor. Volkan. Kaskının camını kaldırıyor, yağmur yüzüne vuruyor.'],
      ['volkan', 'Sen de mi iskeleye? Ben gelmiyorum. Perşembe öğleden sonra büyük iş var, kafam orada.', 'k3_volkan_sus'],
      ['volkan', 'Dünkü lafın kafamdan çıkmadı, haberin olsun. Yine de perşembe için bir iş aldım. Son kez.', 'k3_volkan_uyar'],
      [N, 'Volkan’ın telefonu gidonda, ekranı açık. Bir Telegram sohbetinden gözüne tek bir kelime çarpıyor: “Kurtuluş.”'],
      [N, 'Işık yeşile dönmek üzere.']],
      ipucu: 'Volkan’a ne sorarsan sor, perşembeye kadar bir şey hatırlayacaksın.',
      choices: [
        { t: '“Gel abi. Cemo abi bu gece herkesi istiyor, seni de.”', to: 'd6', set: 'volkan_cagir', guven: { cemo: +1 } },
        { t: '“Perşembe nerede abi? Kurtuluş’un neresi?”', to: 'd6', set: 'volkan_nerede' },
        { t: 'Işık yanınca gaza bas. Bir şey deme.', to: 'd6', set: 'volkan_gec' }] },

    d6: { set: 'iskele', mood: 'gece', on: ['cemo', 'ali'], lines: [
      [N, 'Volkan bir an sana bakıyor. “Belki” diyor, camı indirip gazı açıyor.', 'volkan_cagir'],
      [N, 'Volkan ekranı eliyle kapatıyor. “Sana ne kardeşim” diyor. “Sen bebek arabası fiyatlarına bak.” Işık yanınca senden önce çıkıyor.', 'volkan_nerede'],
      [N, 'Işık yanıyor. Volkan’ın kırmızı ceketi yağmurun içinde ilerde kayboluyor.', 'volkan_gec'],
      [N, 'Karaköy iskelesi gece on bir. Yağmur inceliyor ama durmuyor. Rıhtımın tahtaları kayganlaşmış; balıkçılar oltalarını toplamış, sadece bir tanesi kalmış.'],
      [N, 'Kırka yakın kurye gelmiş. Kimi motoruyla, kimi vapurla. Sivas’tan Ali bile otobüsle gelmiş, kolu hâlâ alçıda, alçının üstüne herkes imza atıyor.'],
      [N, 'Cemo henüz bidona çıkmamış. Kalabalığın arasında dolaşıp herkesle tek tek el sıkışıyor.'],
      [N, 'Ali seni görüp yanına geliyor. Alçılı kolunu uzatıyor, alçının üstü imzalarla dolu.'],
      ['ali', 'Sen de yaz. Bir boşluk kaldı, dirseğin oraya. Sivas’tan bunun için geldim, bir de Cemo abi için.'],
      [N, 'Elinde bir kalem, Ali’nin alçısında bir boşluk. Yağmur alçının kenarındaki mürekkepleri yavaşça akıtıyor.']],
      ipucu: 'Bir alçıya yazılan şey, kol iyileşince de akılda kalır.',
      choices: [
        { t: 'Alçıya yaz: “Yavaş, Ali.”', to: 'd6b', set: 'ali_yavas', guven: { cemo: +1 } },
        { t: 'Alçıya kocaman bir Kapıcık çiz, kanatlarına bandaj sar.', to: 'd6b', set: 'ali_kapicik' },
        { t: 'Sadece adını yaz.', to: 'd6b', set: 'ali_ad' }] },

    d6b: { set: 'iskele', mood: 'gece', on: ['ali'], lines: [
      ['ali', 'Cemo abinin kaskındaki gibi. Yavaş gidiyorum zaten, kolum el vermiyor.', 'ali_yavas'],
      [N, 'Ali kahkahayı basıyor, alçısını kalabalığa gösteriyor. Birkaç kişi telefonuyla fotoğrafını çekiyor. “Bunu Kapıda’ya yollayacağım” diyor.', 'ali_kapicik'],
      [N, 'Ali adını okuyup başını sallıyor. “Sivas’a götüreceğim bunu” diyor. “Annem saklayacak.”', 'ali_ad'],
      [N, 'Toplantıya on dakika var. Rıhtımda dolaşıp etrafa bakıyorsun.']],
      next: 'd6x' },

    d6x: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Bir direğin dibinde Rahim’i görüyorsun. İki yıldır Kapıda’da çalışıyor. Kaskını çıkarmamış, camı bile kapalı.'],
      [N, 'Seni görünce camı kaldırıp alçak sesle anlatıyor: ikamet izninin yenilenmesini bekliyormuş. Yüzü bir haberde görünürse önce Kapıda hesabını kapatır, sonra dosyası uzar.'],
      [N, '“Cemo abi için geldim” diyor. “Ama kalsam mı gitsem mi, bilmiyorum.”']],
      ipucu: 'Rahim’in bu gece burada olması onun için bir risk. Ne kadarını senin taşıyacağını seç.',
      choices: [
        { t: 'Kendi kaskını ver: “Benimki daha kapalı. Arka sırada dur.”', to: 'g4ara', set: 'rahim_kask' },
        { t: '“Git Rahim. Ne konuşulursa sana ben yazarım.”', to: 'g4ara', set: 'rahim_git' },
        { t: 'Onu Cemo’ya götür: “Abi, Rahim’e görünmeyeceği bir yer lazım.”', to: 'g4ara', set: 'rahim_cemo', guven: { cemo: +1 } }] },

    g4ara: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Toplantı başlamadan rıhtımda dolaşıyorsun. Burada olmaması gereken biri var mı?']],
      ipucu: 'Aramızda kulak var demişti Cemo. Kulaklar da bazen bir şey düşürür.',
      oyun: { tur: 'ara', soru: 'Toplantı başlamadan iskeleye bak. Kapıda burada mı?', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'fener', ad: 'Yelken direği', t: 'Bir yelkenlinin direğinin dibinde, iskele tahtasında ıslak bir yaka kartı: “Kapıda · Saha Operasyon · Ozan K.” Biri bunu buraya yeni düşürmüş.' },
          { yer: 'paspas', ad: 'Deniz', t: 'İskelenin ayağına takılmış bir kâğıt suda sallanıyor: Kurtuluş haritası, kırmızı halkalı. Bir halkanın yanında “C.D.”, bir başkasında senin mahallenin adı.' },
          { yer: 'gise', ad: 'Kıyıdaki bina', bos: true, t: 'Kıyıdaki binanın camına bir kâğıt yapıştırılmış: “Son vapur 23.45.” Kimse vapura binmeyi düşünmüyor.' },
          { yer: 'can', ad: 'Beyaz tekne', bos: true, t: 'Beyaz teknenin halatına bir çocuk ayakkabısı bağlanmış. Kimin olduğunu kimse bilmiyor.' },
          { yer: 'mavi_kova', ad: 'Teknelerin arkası', bos: true, t: 'Teknelerin arkasında bir balıkçı kovası, içinde üç istavrit. Balıkçı “Dokunma” diyor, dönüp bakmadan.' }],
        sonucMetni: { tamam: 'Yaka kartı, harita. Kapıda bu gece burada.', eksik: 'Cemo bidona çıkıyor. Toplantı başlıyor.' } },
      choices: [
        { t: 'Kapıda’nın burada olduğunu gördün.', to: 'd7', sonuc: 'tamam', set: 'g4_kulak', adim: 'k4_yagmur.iskele' },
        { t: 'Kalabalığa karıştın.', to: 'd7', set: 'g4_kulak_yok' }] },

    d7: { set: 'iskele', mood: 'gece', on: ['cemo'], lines: [
      [N, 'Yaka kartını cebine koyuyorsun. Kalabalığın kenarında, rıhtımın ucunda kasksız iki adam telefonla çekim yapıyor.', 'g4_kulak'],
      [N, 'Cemo bidona çıkıyor. Sesini yükseltmesine gerek kalmıyor; herkes susuyor.'],
      ['cemo', 'Cuma akşamı saat sekizden ona kadar bütün uygulamaları kapatıyoruz. İki saat. Kapıda da, diğerleri de. Kimse sipariş almıyor.'],
      ['cemo', 'İstediğimiz üç şey var: kaza sigortası, kabul oranı cezasının kaldırılması, kapanan hesapların açılması.'],
      [N, 'Kalabalıktan bir uğultu yükseliyor. Ali alçılı kolunu havaya kaldırıyor, herkes alkışlıyor.'],
      ['cemo', 'Ama bir yüzümüz lazım. Kameraya konuşacak biri. Benim hesabım kapandı, beni dinlemezler, “küs adam” derler. Genç biri lazım, temiz biri.'],
      [N, 'Cemo kalabalığa bakıyor, sonra sana. Kırk kafa da onun baktığı yere dönüyor.'],
      [N, 'Burak’ın mesajı hâlâ cebinde okunmamış duruyor. Rıhtımın ucundaki iki adam telefonlarını sana çeviriyor.', 'k3_kaptan_evet']],
      ipucu: 'Kameraya bakan yüz, eylemin yüzü olur. O yüzü herkes hatırlar: arkadaşların da, plazadakiler de.',
      choices: [
        { t: 'Bidonun yanına yürü. “Ben konuşurum.”', to: 'd7b', set: 'k4_sozcu_evet', guven: { cemo: +2, puan: -1 },
          buyuk: 'Eylemin yüzü artık sensin. Kırk kişi bunu unutmayacak, plaza da.' },
        { t: '“Abi, ben yapamam. Ali konuşsun, kolu konuşsun.”', to: 'd7b', set: 'k4_sozcu_hayir',
          buyuk: 'Kameradan uzak durdun. Bu sefer başkası konuşacak.' }] },

    d7b: { set: 'iskele', mood: 'gece', on: ['cemo'], lines: [
      [N, 'Bidonun yanına çıkıyorsun. Kalabalık alkışlıyor. Cemo omzunu sıkıyor; eli ağır, yağmurdan ıslak.', 'k4_sozcu_evet'],
      ['cemo', 'Tamam kardeşim. Cuma günü mikrofon sende. Bir kelime fazla söyleme, bir kelime eksik de söyleme.', 'k4_sozcu_evet'],
      [N, 'Telefonun titriyor. Burak: “Bu ne şimdi Kaptan?” Rıhtımın ucundaki iki adam çekimi bitirip uzaklaşıyor.', 'k4_sozcu_evet'],
      [N, 'Cemo bir an duruyor, sonra başını sallıyor. “Ali” diyor. Ali alçılı koluyla bidona çıkarken kalabalık alkışlıyor.', 'k4_sozcu_hayir'],
      [N, 'Sen kalabalığın arasına karışıyorsun. Cemo dönüp sana bir kere bakıyor. Bakışında kırgınlık yok, sadece yorgunluk var.', 'k4_sozcu_hayir'],
      [N, 'Arka sırada senin kaskınla biri alkışlıyor: Rahim. Rıhtımın ucundaki iki adam kalabalığı çekerken kaskın camını indiriyor. Rahim’in sana bıraktığı kaskın çene kayışı kopuk.', 'rahim_kask'],
      [N, 'Telefonunda Rahim’den bir mesaj var: “Eve vardım. Ne dediler?” Ona Cemo’nun üç şartını tek tek yazıyorsun.', 'rahim_git'],
      [N, 'Cemo Rahim’i balıkçı kulübesinin saçağının altına oturtmuş. Rahim oradan, kameralara görünmeden, her şeyi dinliyor.', 'rahim_cemo'],
      [N, 'Rıhtımın ucunda kırmızı bir ceket görüyorsun. Volkan gelmiş, motorundan inmemiş. Bir süre dinliyor, sonra kimseye görünmeden gidiyor.', 'volkan_cagir'],
      [N, 'Toplantı dağılırken Cemo eski bir sigara paketini cebinden çıkarıyor. Hakan’ın son paketi. Bir tane yakıp içmeden yağmurun altında yanmasını izliyor.'],
      [N, 'Telefonda Burak’tan ikinci bir mesaj: “Kimler vardı? İsimler.”', 'k3_kaptan_evet']],
      next: 'd8' },

    d8: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Burak bir mesaj daha atıyor: “Bana isim ver, sana rozet vereyim.”', 'k3_kaptan_evet'],
      [N, 'Rıhtım boşalıyor. Son vapur kalkıyor, sen de Fıstık’a binip eve dönüyorsun.']],
      route: [['k3_kaptan_evet', 'd8k'], ['', 'g4sohbet']] },

    d8k: { set: 'iskele', mood: 'gece', lines: [
      [N, 'Rıhtımda yalnızsın. Burak’ın mesajı ekranda bekliyor. Kalabalığın isimleri aklında: Ali, Rahim, iskeledeki otuz sekiz kişi.'],
      [N, 'Kaptan Kurye rozeti hâlâ profilinde yanıp sönüyor. Bir cevap bekleniyor.']],
      ipucu: 'Bir isim verirsen geri alamazsın. Hiç isim vermemek de bir cevaptır.',
      choices: [
        { t: 'Burak’a iki isim yaz: Ali ve Rahim.', to: 'g4sohbet', set: 'isim_ver', guven: { cemo: -2, puan: +1 } },
        { t: 'Burak’a yaz: “Kimseyi tanımadım. Yağmur vardı.”', to: 'g4sohbet', set: 'isim_yalan' },
        { t: 'Mesajı okundu bırak.', to: 'g4sohbet', set: 'isim_sus', guven: { puan: -1 } }] },

    g4sohbet: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Ali’yle Rahim’in adlarını yazıp gönderiyorsun. Mesajın yanında iki mavi tık beliriyor. Midene bir ağırlık çöküyor.', 'isim_ver'],
      [N, 'Burak yalnızca “Hmm” yazıyor. Sonra “Cumaya görüşürüz” ekliyor.', 'isim_yalan'],
      [N, 'Burak üç nokta yazıyor, sonra siliyor, sonra yine yazıyor. Hiçbir şey göndermiyor.', 'isim_sus'],
      [N, 'Annen gece üçte Maslak’tan yazıyor. Ofis temizliğinin ikinci gecesi.']],
      ipucu: 'Annen o plazada senden daha çok şey görüyor.',
      oyun: { tur: 'sohbet', kim: 'anne', soru: 'Annen Maslak’tan yazıyor.', akis: [
        ['anne', 'yirmi ikinci kattayım. duvarda “biz bir aileyiz” yazıyor'],
        ['anne', 'birinin masasında yarım bir kahve var. yulaf sütlü. bardağında burk yazıyor'],
        { secenek: [
          { t: 'Anne o Burak. Benim müdürüm sayılır.', y: 1, sonuc: 'iyi', cevap: [['anne', 'masasını iki kere sildim. çöpüne de bakacağım'], ['anne', 'şaka şaka. bakmam. belki bakarım']] },
          { t: 'Anne, kimsenin masasına dokunma, başın belaya girer.', y: 0, cevap: [['anne', 'ben temizlikçiyim yavrum. masaya dokunmak işim']] },
          { t: 'Uyuyorum anne.', y: -1, sonuc: 'kotu', cevap: [['anne', 'uyu yavrum. iyi geceler']] }] },
        ['anne', 'bu katta herkes çok genç. hiçbiri kendi çöpünü atmıyor'] ] },
      choices: [
        { t: 'Annenle yazıştın.', to: 'd8m', sonuc: 'iyi', set: 'g4_anne_goz', adim: 'k4_yagmur.anne' },
        { t: 'Annene kısa cevap verdin.', to: 'd8m', set: 'g4_anne_birak' }] },

    d8m: { set: 'ev', on: ['anne'], lines: [
      [N, 'Sabah yedide annen Maslak’tan dönüyor. Tulumu kolunda, gözleri kızarmış. Seni mutfakta uyanık bulunca şaşırıyor.'],
      ['anne', 'Sen hiç yatmadın mı? Yüzünden belli, bir işin var.'],
      [N, 'Annen çaydanlığı ocağa koyup sandalyeye çöküyor. Bütün gece yirmi ikinci katın camlarını silmiş; elleri deterjandan kırış kırış.']],
      ipucu: 'Annene ne kadar anlatırsan, sırtındaki yük o kadar bölünür.',
      choices: [
        { t: '“Saadet Hanım’la bankaya gidiyorum anne. Para çekecek, yalnız bırakamam.”', to: 'd8n', set: 'anne_banka', guven: { anne: +1 } },
        { t: '“Erken sipariş var anne.”', to: 'd8n', set: 'anne_siparis' }] },

    d8n: { set: 'ev', on: ['anne'], lines: [
      ['anne', 'Yanından ayrılma. O yaştaki kadınları ben hastanede görüyorum. Bankaya birinin koluna girip gidenler sağ salim döner, yalnız gidenler sonra acile gelir.', 'anne_banka'],
      [N, 'Annen başını sallıyor, ama inanmadığını görüyorsun. Çayını uzatırken “Kaskını tak” diyor, her zamankinden yavaş.', 'anne_siparis'],
      [N, 'Dokuzu çeyrek geçe Saadet Hanım’ın kapısındasın. En güzel mantosunu giymiş, seni merdivenin başında bekliyor.']],
      next: 'd9' },

    d9: { set: 'resmi_daire', on: ['saadet'], lines: [
      [N, 'Çarşamba sabahı dokuz buçuk. Şişli’deki banka şubesi yeni açılmış, içeride sadece iki müşteri var. Saadet Hanım çantasını iki eliyle göğsüne bastırmış, kapıdan gözünü ayırmıyor.'],
      [N, 'Gişedeki genç memurun yaka kartında “Elif” yazıyor. Saadet Hanım “Dört yüz bin lira çekeceğim, nakit” diyor. Elif bir an duraksıyor.'],
      [N, 'Elif ekrana bakıyor, sonra Saadet Hanım’a. “Hanımefendi, bu paranın ne için çekildiğini sorabilir miyim?”'],
      ['saadet', 'Torunuma ev alıyorum.'],
      [N, 'Elif’in gözü bir an sana kayıyor. Yaşlı bir kadın, yanında turuncu montlu bir kurye. Ne düşündüğünü biliyorsun.'],
      [N, 'Elif sesini alçaltıyor: “Son üç ayda bu şubeden aynı cümleyle para çeken dört kişi oldu. Siz de emin misiniz?”'],
      [N, 'Saadet Hanım’ın çantayı tutan parmakları beyazlıyor. Elif’e bir şey söyleyeceksen zamanı şimdi. Yoksa susup Saadet Hanım’ın arkasında durursun.']],
      ipucu: 'Bankada parayı durdurursan Saadet Hanım sana kızar. Durdurmazsan o paranın nereye gittiğini bilen tek kişi sen olursun.',
      choices: [
        { t: 'Elif’e eğil: “Lütfen müdürünüzü çağırın. Biri ona savcıyım diyor.”', to: 'd9b', set: 'k4_banka_memur', guven: { saadet: -1 },
          buyuk: 'Parayı yarıda durdurdun. Saadet Hanım bunu sana hem kızarak hem de minnetle hatırlayacak.' },
        { t: 'Sus. Saadet Hanım’ın arkasında dur, parayı ve zarfı gözünle takip et.', to: 'd9b', set: 'k4_banka_izle', guven: { saadet: +1 }, delil: 'zarf',
          buyuk: 'Saadet Hanım’ın yanında durdun, parayı durdurmadın. Paranın nerede olduğunu artık sen de biliyorsun.' }] },

    d9b: { set: 'resmi_daire', on: ['saadet'], lines: [
      [N, 'Şube müdürü geliyor, Saadet Hanım’ı bir odaya alıyor. Yirmi dakika sonra çıktıklarında Saadet Hanım iki yüz bin lira çekmiş, kalanı hesabında. Müdür “Kalanı için bir hafta düşünün” demiş.', 'k4_banka_memur'],
      ['saadet', 'Beni çocuk yerine koydun. Herkesin önünde.', 'k4_banka_memur'],
      [N, 'Yine de kapıdan çıkarken koluna giriyor; bankanın merdivenlerini tek başına inemiyor.', 'k4_banka_memur'],
      [N, 'Elif üç kere “Emin misiniz?” diye soruyor. Saadet Hanım üçünde de “Eminim” diyor. Kalın, banka logolu bir zarf, sonra bir tane daha, sonra bir tane daha. Dört yüz bin lira, Rauf’un emekli ikramiyesi.', 'k4_banka_izle'],
      ['saadet', 'Rauf’la Paris’e gidecektik bu parayla. Hiç gitmedik. Hep seneye dedik.', 'k4_banka_izle'],
      [N, 'Sokağa çıkıyorsunuz. Saadet Hanım çantasını göğsüne bastırıyor ve sana sıkıca tutunuyor. Bir taksi çeviriyorsunuz.']],
      next: 'd9c' },

    d9c: { set: 'sokak', on: ['saadet'], lines: [
      [N, 'Taksinin radyosunda haberler var. Spiker kibar bir sesle okuyor: “Kendini savcı ya da polis olarak tanıtan dolandırıcılar, yaşlı vatandaşları telefonla arayarak…”'],
      [N, 'Saadet Hanım camdan dışarı bakıyor, ama dinlediğini biliyorsun. Çantayı tutan parmakları kıpırdamıyor.'],
      [N, 'Taksici aynadan size bakıyor. “Bunlar da çok oldu abla” diyor. “Benim teyzemi de aradılar geçen ay.”']],
      ipucu: 'Bazen bir yabancının cümlesi, senin bir haftadır söyleyemediğini söyler.',
      choices: [
        { t: 'Taksiciye: “Sesini biraz açar mısınız abi?”', to: 'd9d', set: 'radyo_ac' },
        { t: '“Kapatır mısınız abi? Hanımefendi yorgun.”', to: 'd9d', set: 'radyo_kapa', guven: { saadet: +1 } },
        { t: 'Bir şey deme. Saadet Hanım’ın elini tut.', to: 'd9d', set: 'radyo_el', guven: { saadet: +1 } }] },

    d9d: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Taksici sesi açıyor. Spiker dolandırıcıların “kimseye söylemeyin” cümlesini nasıl kurduğunu anlatıyor. Saadet Hanım gözlerini kapatıyor, ama kulaklarını kapatmıyor.', 'radyo_ac'],
      [N, 'Taksici radyoyu kapatıyor. Saadet Hanım sana dönüp küçük bir “Merci” diyor. Sesi bir fısıltı kadar.', 'radyo_kapa'],
      [N, 'Elini tutuyorsun. Saadet Hanım elini çekmiyor; yol boyunca öyle kalıyorsunuz. Radyoda haber bitiyor, bir türkü başlıyor.', 'radyo_el'],
      [N, 'Seksen iki basamağı ağır ağır çıkıyorsunuz. Saadet Hanım her katta duruyor, nefesleniyor, çantayı bir an bile bırakmıyor.']],
      next: 'd10' },

    d10: { set: 'apartman', on: ['saadet'], son: true, lines: [
      [N, 'Eve girer girmez ev telefonu çalıyor. Saadet Hanım ahizeyi kaldırıyor, bu sefer hoparlörü kendisi açıyor. Sesi duymanı istiyor.'],
      [N, 'Kibar ses: “Hanımefendi, çok iyi iş çıkardınız. Yarın saat üçte görevlimiz gelecek. Kurye kılığında olacak, kimse şüphelenmesin diye. Şifre Ankara.”'],
      [N, 'Telefon kapanıyor. Saadet Hanım bir süre ahizeye bakıyor. Sonra yavaşça başını çevirip sana bakıyor.'],
      [N, 'Önce yüzüne, sonra turuncu montuna, sonra kapının yanında duran turuncu kurye çantana.'],
      [N, 'Kafanda Volkan’ın ekranındaki kelime dönüp duruyor: Kurtuluş. Perşembe. Büyük iş. Volkan’ın “Sana ne kardeşim” deyişi de.', 'volkan_nerede'],
      [N, 'Bomonti ışıklarında Volkan’ın ekranında gördüğün kelime şimdi kulağında: Kurtuluş.', 'volkan_gec'],
      [N, 'Volkan iskeleye gelmişti ama dinleyip gitmişti. Perşembe öğleden sonraki işini hâlâ bırakmadı.', 'volkan_cagir']],
      gelecek: 'Kurye kılığında bir görevli. Saadet Hanım’ın kapısına her gün çıkan tek kurye sensin.' }
  }
};
