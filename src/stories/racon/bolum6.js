import { N } from '../_ortak.js';

// Tespih Kimde? · Bölüm 6: "İşaretli Kart"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/RACON_KANON.md
// Mekânlar: gazino, gazino_ust, iskele, vapur, vapur_guverte. KARAKTERLER: saniye, kadir, leyla, ferit, rustem, sahin.
// Gün 3. Okunan önceki bayraklar: k5_kadir_bastir / _birak, k5_halit_ver, k4_tespih_*, k2_rustem_evet, k3_ezan_isim, cevdet_dost.
// Büyük kararlar: k6_rustem_kurtar / k6_police_al (g7), k6_kart_sakla / _ferit / _blof (g8).
// Küçük bayraklar (sonra okunur): cevdet_dost (yeniden alınabilir), blofcu.

export const cast = {};

export const bolum6 = {
  start: 'g0',
  gorevler: [
    { id: 'r6_vapur', ad: 'Beyaz Körfez’de yemek', alt: 'Ferit seni vapuruna çağırdı. Sofrada otur, gözünü dört aç, eli boş dönme.',
      adimlar: [{ id: 'saniye', ad: 'Saniye Hanım’ın kürküne bak' }, { id: 'salon', ad: 'Vapurun salonunu tara' }, { id: 'kamara', ad: 'Ferit’in kamarasına gir' },
        { id: 'kart', ad: 'Ferit’e cevabını ver' }], gerek: 3,
      odul: { guven: { sahin: +1 }, not: 'Şahin Reis sana daha çok güveniyor · ipucu: vapurun kaptanı da bir şey görmüş olabilir.' } }],
  onceki: [
    ['Kadir Baba kırk bir yıl önceki oyunu anlattı: maça kızını o işaretlemiş.'],
    ['Nedenini öğrenmek için Kadir Baba’yı sıkıştırdın.', 'k5_kadir_bastir'],
    ['Kadir Baba’nın sırrına dokunmadın; bir cevizi sende.', 'k5_kadir_birak'],
    ['Sigorta etiketini Komiser Halit’e verdin.', 'k5_halit_ver'],
    ['Komiser’e bir şey vermedin.', 'k5_halit_sakla']],
  nodes: {
    g0: { set: 'iskele', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı. Yanmış iskelenin kenarında iki adam yan yana duruyor ve ikisi de denize bakıyor.'],
      [N, 'Kadir Baba ile Şahin Reis. Yirmi yıldır aynı yöne bakmamışlardı.'],
      [N, 'Denizden ışıkları yanan beyaz bir vapur, kimse emir vermeden iskeleye yanaşıyor.'],
      [N, 'Ama önce sabah oluyor.']],
      next: 'g1' },

    g1: { set: 'gazino', mood: 'safak', bolum: 'Bölüm 6 · İşaretli Kart', on: ['saniye'], lines: [
      [N, 'Sabah altı. Saniye Hanım vestiyerin taburesinde, Mualla Hanım’ın kürküne sarınmış uyuyakalmış.'],
      [N, 'Sen yaklaşınca gözlerini açıyor. Utanmıyor; kürkü omzundan indirmiyor bile.'],
      ['saniye', 'Gece ölülerle konuşuyordum evladım. Yaşlanınca insanın konuşacak dirisi azalıyor.'],
      [N, 'Kürkün astarı garip duruyor. Bir yeri kabarık, sert; içine bir şey dikilmiş gibi.'],
      [N, 'Siyah telefon tezgâhın köşesinde, kablosu duvara takılı. Herkes yıllardır bozuk sanıyor.']],
      ipucu: 'Saniye Hanım’a bir şey soracaksan şimdi sor. Akşam vapurda olacaksın.',
      choices: [
        { t: '“Gece telefonla kiminle konuştun?”', to: 'g1b', set: 'telefon_soruldu', adim: 'r6_vapur.saniye' },
        { t: 'Kürkü omzundan alırken astarını parmaklarınla yokla.', to: 'g1b', set: 'kurk_astin', adim: 'r6_vapur.saniye' },
        { t: 'Hiçbir şey sorma. Üstüne bir battaniye ört.', to: 'g1b', set: 'saniye_birak', guven: { kadir: +1 } }] },

    g1b: { set: 'gazino', mood: 'safak', on: ['saniye'], lines: [
      ['saniye', 'Bozuk o telefon. Kimseyle konuşmadım. Ben kimseyle konuşmam.', 'telefon_soruldu'],
      [N, 'Ama ahizenin üstünde Saniye Hanım’ın kırmızı rujunun izi var. Gece telefonda “Kırk bir yıl yetti, o çocuğu bırak” dediğini kendi kulağınla duymuştun.', 'telefon_soruldu'],
      [N, 'Astarın içinde katlanmış, kalın kâğıtlar var; parmaklarının altında hışırdıyor. Saniye Hanım kürkü elinden çekip alıyor.', 'kurk_astin'],
      ['saniye', 'Ölmüş birinin eşyasını yoklamak ayıptır evladım.', 'kurk_astin'],
      [N, 'Battaniyeyi örtünce Saniye Hanım bir süre gözlerini kapatıyor. “Sen iyi çocuksun” diyor. “Ama bu semtte iyi çocuklar çabuk yorulur.”', 'saniye_birak'],
      [N, 'Merdivenden Kadir Baba iniyor. Elinde beyaz, kabartma yazılı davet kartını tutuyor.']],
      next: 'g2' },

    g2: { set: 'gazino_ust', mood: 'gergin', on: ['kadir'], lines: [
      ['kadir', 'Gitme.'],
      [N, 'Kadir Baba bu kelimeyi on iki yılda ikinci kez söylüyor.'],
      ['kadir', 'Kırk bir yıl önce Cemil o masadan kalkarken “Oğlum bu masayı yeniden kuracak” dedi. Ferit onun oğlu. Kara Cemil’in.', 'k5_kadir_bastir'],
      ['kadir', 'Kırk bir yıl önce o masadan kalkan adam “Oğlum bu masayı yeniden kuracak” dedi. Bu davet o masa.', 'k5_kadir_birak'],
      [N, 'Cüzdanını açıp maça kızını çıkarıyor. Kâğıdı avucuna koyuyor.'],
      ['kadir', 'Madem gidiyorsun, bunu sen taşı. Bende kalırsa bir gece yakarım. Kırk bir yıldır yakmadım, ama yakarım.']],
      ipucu: 'Kadir Baba istemiyor ama kartı sana verdi. Nasıl gideceğin, onun yüreğinde nasıl kalacağını belirler.',
      choices: [
        { t: '“Gece yarısına kadar dönmezsem iskeleye gel Baba.”', to: 'g2b', set: 'kadirin_gozu', guven: { kadir: +1 } },
        { t: '“Gitmem lazım Baba. Senin için de.”', to: 'g2b', set: 'kadire_ragmen' },
        { t: 'Kartı ona geri ver: “Sende kalsın. Ben elim boş giderim.”', to: 'g2b', set: 'kart_geri', guven: { kadir: +1 } }] },

    g2b: { set: 'gazino_ust', mood: 'gergin', on: ['kadir'], lines: [
      ['kadir', 'Gelirim. Gelmezsem de bilirsin ki gelemedim.', 'kadirin_gozu'],
      [N, 'Kadir Baba cevap vermiyor. Pencereye dönüp yokuşun dibindeki denize bakıyor.', 'kadire_ragmen'],
      [N, 'Kadir Baba kartı almıyor. Elini kapatıyor, kâğıt avucunun içinde kalıyor.', 'kart_geri'],
      ['kadir', 'Elin boş gidersen Ferit onu doldurur. Al bunu.', 'kart_geri'],
      [N, 'Kartı iç cebine koyuyorsun. Merdivenin altında Nejat seni bekliyor; bir elinde katlanmış bir peçete, öbüründe askıda pullu, eski bir smokin.']],
      next: 'g2c' },

    g2c: { set: 'gazino', mood: 'safak', on: ['nejat'], lines: [
      ['nejat', 'Vapura bununla git. Halamın son gecesinde orkestra şefi giymişti. Pulları biraz döküldü ama duruşu duruyor.'],
      [N, 'Smokinin pulları ışıkta bir yanıp bir sönüyor. Yakasında hâlâ kurumuş bir karanfil var.'],
      ['nejat', 'Halam o gece bunu bana bıraktı. “Büyüyünce giyersin” dedi. Büyüdüm, giyemedim. Yakışmadı.'],
      [N, 'Kapının arkasında Kadir Baba’nın siyah ceketi asılı. Kırk yıldır aynı ceket; dirsekleri parlamış.']],
      ipucu: 'Ferit o sofrada önce kıyafetine bakacak. Ne giydiğin kimin adına gittiğini söyler.',
      choices: [
        { t: 'Nejat’ın pullu smokinini giy.', to: 'g2d', set: 'giy_smokin' },
        { t: 'Kadir Baba’nın siyah ceketini askıdan al.', to: 'g2d', set: 'giy_kadir' },
        { t: 'Kendi ceketinle git.', to: 'g2d', set: 'giy_kendi' }] },

    g2d: { set: 'gazino', mood: 'safak', on: ['nejat'], lines: [
      [N, 'Smokin omuzlarından biraz düşüyor. Nejat yakadaki karanfili düzeltip geri çekiliyor, gözleri nemli. “Halam görse gülerdi” diyor. “Sonra alkışlardı.”', 'giy_smokin'],
      [N, 'Ceket sırtına oturuyor; ceplerinden ceviz kabuğu ve tütün kokusu geliyor. Nejat bir şey demeden kapıyı tutuyor.', 'giy_kadir'],
      [N, 'Nejat smokini askısına geri koyuyor. “Haklısın” diyor. “Başkasının kıyafetiyle hesap görülmez.”', 'giy_kendi']],
      next: 'g3' },

    g3: { set: 'gazino', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Peçeteye Leyla’nın el yazısıyla iki kelime yazılmış: “Akşam. İskele.” Ferit onu da çağırmış.'],
      [N, 'Öğleden sonra Leyla gazinoya geliyor. Lacivert bir elbise giymiş, saçını toplamış; kulağında annesinin iki küpesi var.'],
      ['leyla', 'Babam bilmiyor. Bilse kapıya kilit vururdu. Ama ben Ferit’in o vapurda ne sakladığını görmek istiyorum.'],
      [N, 'Leyla avucunu açıyor: küpelerden birinin kilidi kopmuş. “Kırk yıllık” diyor. “Atölyem olsa iki dakikada yaparım. Elimde cımbız bile yok.”']],
      ipucu: 'Leyla annesinin küpelerini Ferit’e göstermek için takıyor. İkisini birden mi, birini mi?',
      choices: [
        { t: 'Yakandaki toplu iğneyi çıkar, kilidin yerine tak.', to: 'g3k', set: 'kupe_igne' },
        { t: '“Birini tak. Öbürü cebinde dursun.”', to: 'g3k', set: 'kupe_tek' }] },

    g3k: { set: 'gazino', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'İğneyi kilidin yerine geçirirken parmakların Leyla’nın kulağına değiyor. Leyla kıpırdamıyor. “Restoratör olabilirsin” diyor. “Biraz kaba ama olur.”', 'kupe_igne'],
      [N, 'Leyla küpeyi mendiline sarıp elbisesinin cebine koyuyor. Tek küpeyle aynaya bakıyor. “Annem olsa kızardı” diyor. “Sonra beğenirdi.”', 'kupe_tek']],
      next: 'g3l' },

    g3l: { set: 'gazino', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Kafesin önünden geçerken Cevdet bağırıyor. Kapıda Hilmi bekliyor; Kadir Baba’nın yolladığı tabancayı bir beze sarmış, sana uzatıyor.']],
      ipucu: 'Vapura silahla gitmek bir mesajdır. Silahsız gitmek de.',
      choices: [
        { t: 'Tabancayı alıp beline sok.', to: 'g3b', set: 'silahli' },
        { t: 'Tabancayı Hilmi’ye geri ver: “Yemeğe silahla gidilmez.”', to: 'g3b', set: 'silahsiz', guven: { leyla: +1 } },
        { t: 'Tabancayı geri ver, cebindeki leblebiyi Cevdet’e uzat.', to: 'g3b', set: ['silahsiz', 'cevdet_dost'], toast: 'Cevdet seni gözüne kestirdi.' }] },

    g3b: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Belindeki ağırlık yürürken her adımda kendini hatırlatıyor. Leyla bir kez bakıp başka bir şey demiyor.', 'silahli'],
      ['leyla', 'İyi. Ferit silahtan korkmaz zaten. Kâğıttan korkar.', 'silahsiz'],
      [N, 'İskelenin başında eski polis arabası duruyor. Komiser Halit termosuyla kaputa yaslanmış.'],
      ['halit', 'Sigortacıdan suret istedim. Yarın gelir. Bu gece o vapura biniyorsan gözünü dört aç evladım. Yazdım.', 'k5_halit_ver'],
      ['halit', 'Kapım açık demiştim. Vapurdan dönmezsen o kapıyı kim çalacak? Onu da yazayım mı?', 'k5_halit_sakla']],
      ipucu: 'Komiser’e nereye gittiğini söylersen bir kapı açık kalır. Söylemezsen vapurda yalnızsın.',
      choices: [
        { t: '“Gece yarısı dönmezsem iskeleye bakın Komiserim.”', to: 'g3h', set: 'halit_haber' },
        { t: '“Yemek bu Komiserim. Yazacak bir şey yok.”', to: 'g3h', set: 'halit_habersiz' }] },

    g3h: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Komiser saatine bakıp defterine bir satır yazıyor. “Yirmi dört sıfır sıfır” diyor. “İskele.”', 'halit_haber'],
      [N, 'Komiser kalemini kulağına takıp arabasına biniyor. Farları yanıyor, sonra yokuşun başında sönüyor.', 'halit_habersiz'],
      [N, 'Akşam sekiz. Yanmış iskeleye Beyaz Körfez yanaşmış; bütün ışıkları yanıyor. Basamakta beyaz ceketli bir garson sizi bekliyor.'],
      [N, 'Güvertede beyaz bıyıklı, yaşlı bir kaptan dümenin başında sigarasını içiyor. Size bakmıyor ama vapura binerken başını bir kez sallıyor.'],
      [N, 'İskelenin ucunda yaşlı bir balıkçı midye diziyor. Seni görünce elindeki bıçağı bırakıyor. “Barış sabahı bu vapuru gördüm” diyor, fısıldayarak. “Beş buçuk. Işıksız. Kimse bana sormadı.”'],
      [N, 'Basamağın başında iki tayfa misafirlerin ceplerini yokluyor. Leyla’ya dokunmuyorlar; balıkçı tayfaları görünce midyelerine dönüyor.']],
      ipucu: 'Bir tanık bedava konuşmaz. Ya bir sözle ya bir parayla konuşur. Ya da hiç.',
      choices: [
        { t: 'Balıkçıya fısılda: “Yedi gün sonra Yakamoz’da bir masa kurulacak. Gel, anlat.”', to: 'g3m', set: 'balikci_soz' },
        { t: 'Avucuna katlanmış bir banknot sıkıştır: “Kimseye söyleme. Bana söyledin, yeter.”', to: 'g3m', set: 'balikci_para' },
        { t: 'Tayfalar bakıyor. Balıkçıyı görmezden gel.', to: 'g3m', set: 'balikci_yok' }] },

    g3m: { set: 'iskele', mood: 'gece', on: ['leyla'], lines: [
      [N, 'Balıkçı başını kaldırmadan bir kez sallıyor. Midyenin kabuğunu bıçağıyla çıt diye açıyor.', 'balikci_soz'],
      [N, 'Balıkçı parayı alıp önlüğünün cebine koyuyor. Tayfalardan biri ikinize bakıyor.', 'balikci_para'],
      [N, 'Balıkçı midyelerine dönüyor. Bir daha başını kaldırmıyor.', 'balikci_yok'],
      [N, 'Sıra sana geliyor.']],
      next: 'g3c' },

    g3c: { set: 'vapur', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Tayfanın eli belindeki tabancaya değiyor. Adam durup arkadaşına bakıyor.', 'silahli'],
      [N, 'Tayfa ceplerini yokluyor, iç cebindeki maça kızına dokunmadan geçiyor. Kâğıt sanıp önemsemiyor.', 'silahsiz'],
      [N, '“Ev sahibi misafirin silahını kapıda alır” diyor tayfa. “Çıkarken geri verilir.”', 'silahli'],
      ['leyla', 'Bir yemek için bu kadar tören. Ferit hep böyleydi.'],
      [N, 'Tayfa smokinin pullarına bakıp gülümsemesini saklıyor. “Orkestra mı geldi?” diye fısıldıyor arkadaşına.', 'giy_smokin']],
      ipucu: 'Kapıda verdiğin şey, içeride ne kadar rahat hareket edeceğini belirler.',
      choices: [
        { t: 'Tabancayı tayfaya teslim et.', to: 'g3z', set: 'silah_teslim', if: 'silahli', guven: { leyla: +1 } },
        { t: '“Silah bende kalır. Ev sahibine söyle.”', to: 'g3z', set: 'silah_inat', if: 'silahli' },
        { t: 'Kollarını açıp aranmayı bekle, sonra içeri geç.', to: 'g3z', set: 'arandi', if: 'silahsiz' }] },

    g3z: { set: 'vapur', mood: 'gergin', on: ['ferit', 'leyla'], lines: [
      [N, 'Salonun kapısında Ferit seni bekliyor; elinde bir kadeh su.'],
      [N, 'Ferit kapıda seni karşılarken bir an smokinin pullarına bakıyor. “Orkestra şefinin smokini” diyor. “Babamın fotoğraflarında hep onun arkasında dururdu.”', 'giy_smokin'],
      [N, 'Ferit kapıda seni karşılarken ceketine bakıyor, gülümsemesi bir an donuyor. “Bu ceketi tanıyorum” diyor. “Babamın karşısında oturan adamın ceketi.”', 'giy_kadir'],
      [N, 'Ferit kenara çekilip sizi içeri buyur ediyor.']],
      next: 'g4' },

    g4: { set: 'vapur', mood: 'gergin', on: ['ferit', 'leyla'], lines: [
      [N, 'Vapurun salonunda tek bir masa kurulmuş. Beyaz örtü, bir hokka mürekkep, lacivert kadife bir mendil. Yakamoz’daki barış masasının aynısı.'],
      [N, 'Masanın başında bir sandalye boş. Önüne bir tabak, bir bardak, bir de kâğıttan katlanmış küçük bir kayık konmuş.'],
      ['ferit', 'Babamın yeri. Kara Cemil. Bu semtte adını kimse ağzına almaz, ama ben alırım. Oturun lütfen.'],
      ['ferit', 'Kırk bir yıl önce babam o masada kendi destesini dağıttı. Maça kızı ise sizin Kadir Baba’nın elindeydi. Babam ölürken sandığında bir not bıraktı.'],
      [N, 'Ferit cebinden sararmış bir kâğıt çıkarıp okuyor: “Bu kâğıt bende değildi. Onda olacağını biliyordu.”'],
      ['ferit', 'O gece ben dört yaşındaydım. Babam sabaha kadar ağladı. Ben de yirmi yıl önce o kâğıdı Şahin Reis’e gösterdim. Gerisini biliyorsunuz.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Yirmi yıl önce mi?', y: 1, cevap: 'O gece Şahin Reis hayatında ilk kez içti.' }, { t: '(Leyla’ya bak)', y: 0 }, { t: 'İntikam bu.', y: -1, ifade: 'kizgin', cevap: 'Hesap derler buna. İntikam kaba bir kelime.' }] }],
      next: 'g4k' },

    g4k: { set: 'vapur', mood: 'gergin', on: ['ferit', 'leyla'], lines: [
      [N, 'Tayfa kapıda Ferit’in kulağına bir şey fısıldıyor. Ferit gülümseyip sana bakıyor: “Silahınızı sevdim. Ama bu sofrada bıçak bile kör.”', 'silah_inat'],
      [N, 'Ferit kadehini kaldırıyor. Su dolu; kendisi içmiyor ama herkese şarap koyduruyor.'],
      ['ferit', 'Bu sofrada herkes bir kadeh kaldırır. Kime kaldırdığınızı merak ediyorum.'],
      [N, 'Leyla kadehini Hüsnü Reis’e kaldırıyor; dedesine. Ferit başını eğip ona selam veriyor. Sıra sende.']],
      ipucu: 'Kime kadeh kaldırdığını Ferit hatırlayacak. Belki başkaları da.',
      choices: [
        { t: '“Mualla Hanım’a.”', to: 'g5', set: 'muallaya_kadeh' },
        { t: '“Ev sahibine. Şimdilik.”', to: 'g5', set: 'ferite_kadeh' },
        { t: 'Kadehi kaldırma, suyunu iç.', to: 'g5', set: 'kadeh_yok', guven: { kadir: +1 } }] },

    g5: { set: 'vapur', mood: 'gergin', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit kadehini yarıda bırakıyor. “Mualla Hanım” diyor, sesi değişiyor. “Babam o adı yalnızca rüyasında söylerdi.”', 'muallaya_kadeh'],
      [N, 'Ferit gülümsüyor. “Şimdilik” diye tekrar ediyor. “Dürüst bir misafir.”', 'ferite_kadeh'],
      [N, 'Ferit suyunu içtiğini görünce bir şey demiyor, ama gözü bir süre bardağında kalıyor.', 'kadeh_yok'],
      [N, 'Yemek uzun sürüyor. Ferit herkese şarap dolduruyor, Leyla’nın küpelerine sık sık bakıyor.'],
      [N, 'Genç bir garson Leyla’nın kadehini doldururken şişeyi deviriyor. Şarap Leyla’nın elbisesine, beyaz örtüye yayılıyor. Garsonun yüzü bembeyaz; on sekizinde ya var ya yok.'],
      [N, 'Ferit peçetesini katlayıp masaya bırakıyor. “Kaptana söyle” diyor garsona, sesini yükseltmeden. “Yarın sabah iskelede inersin.”']],
      ipucu: 'Bu sofrada bir hata bedeli ödenir. Kimin ödeyeceğini sen değiştirebilirsin.',
      choices: [
        { t: '“Benim kolum çarptı Ferit Bey. Çocuğun suçu yok.”', to: 'g5g', set: 'garson_ustlen' },
        { t: 'Leyla’ya peçeteni uzat, bir şey deme.', to: 'g5g', set: 'garson_sus' }] },

    g5g: { set: 'vapur', mood: 'gergin', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit sana bakıyor, sonra garsona. “Misafirin kolu” diyor. “Peki. Kalabilirsin.” Garson tepsiyi göğsüne bastırıp mutfağa koşuyor; kapıda dönüp sana bir an bakıyor.', 'garson_ustlen'],
      [N, 'Garson başını önüne eğip mutfağa yürüyor. Leyla peçeteyle elbisesini siliyor, gözü garsonun arkasında.', 'garson_sus'],
      [N, 'Ferit yeni bir şişe açtırıyor. Lekeli örtünün üstüne temiz bir peçete serip hiçbir şey olmamış gibi devam ediyor.'],
      [N, 'Tatlı gelirken Ferit’in telefonu çalıyor. Ekrana bakıp “Affedersiniz” diyor ve koridora çıkıyor. Kapıyı tam kapatmıyor.']],
      ipucu: 'Ferit bu sofradan kalkacak kadar önemli bir telefon bekliyormuş.',
      choices: [
        { t: 'Lavaboya gidiyormuş gibi kalk, koridorun ağzında dur.', to: 'g5t', set: 'telefon_dinle' },
        { t: 'Leyla’yla kal, şarabın lekesine tuz dök.', to: 'g5t', set: 'telefon_kal' }] },

    g5t: { set: 'vapur', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Ferit’in sesi koridorda alçak ama net: “Yeter dedin, duydum. Ama hala, o çocuk konuşursa…” Sonra susuyor, karşıdakini dinliyor. “Peki. Bu gecelik.”', 'telefon_dinle'],
      [N, 'Hala. Rüstem’in notu aklına geliyor: “Halaya sor.” Ferit telefonu kapatmadan önce geri dönüp masaya yürüyorsun.', 'telefon_dinle'],
      [N, 'Leyla lekeye tuz serperken sesini alçaltıyor: “Telefona bakarken elleri titredi. Ferit’in elleri hiç titremez.”', 'telefon_kal'],
      ['ferit', 'Kusura bakmayın. Ailevi bir mesele. Ailem küçük ama çok konuşur.']],
      next: 'g5b' },

    g5b: { set: 'vapur', mood: 'gergin', on: ['ferit', 'leyla'], lines: [
      ['ferit', 'Tatlıdan sonra güverteye çıkacağım. Hava almayı severim. Kaptanım çayını getirir, tayfalarım dokuzda kâğıt oynar. Burası benim evim.'],
      [N, 'Masadan kalkarken Ferit mendilini düşürüyor. Sen eğilip alana kadar gözü salonun dibindeki koridora kayıyor, sonra hemen sana dönüyor.'],
      [N, 'Ferit güverteye çıkıyor. Salonda yalnızca garsonlar ve Leyla kalıyor.']],
      next: 'g6ara' },

    g6ara: { set: 'vapur', mood: 'gergin', lines: [
      [N, 'Garsonlar tabakları toplarken salona göz gezdiriyorsun. Ferit bu vapuru bir müze gibi tutuyor.']],
      ipucu: 'Bu vapur Ferit’in evi. Evde insan eski şeyleri saklar, ama bazen boyar.',
      oyun: { tur: 'ara', soru: 'Ferit’in salonunda ne saklı?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'can', ad: 'Mor lamba', t: 'Mor lambanın pirinç gövdesinde, boyanın altından eski harfler seçiliyor: “CEMİL REİS.” Vapurun adı bir zamanlar buymuş.' },
          { yer: 'saat', ad: 'Hoparlörün yanındaki saat', t: 'Hoparlörün yanında pirinç bir saat asılı. Leyla’nın Floransa’da onardığı saat bu; arkasında atölyesinin küçük etiketi duruyor.' },
          { yer: 'koridor', ad: 'Merdiven', t: 'Merdivenin başında “Armatör” yazan bir kapı var. Kilidi yeni, ama anahtarı kapının üstündeki pervazda duruyor.' },
          { yer: 'sol_sira', ad: 'Saksı yeşilliği', bos: true, t: 'Saksıların arasına dizilmiş üç kâğıt kayık. Biri yarım kalmış.' },
          { yer: 'sag_sira', ad: 'Koltuklar', bos: true, t: 'Koltuklardan birinde bir tayfanın unuttuğu iskambil destesi. Kupa ikilisi eksik.' }],
        sonucMetni: { tamam: 'Vapurun eski adı Cemil Reis. Armatörün kapısının anahtarı da pervazda.', eksik: 'Garsonlardan biri yanına gelip “Bir şey mi aradınız efendim?” diye soruyor.' } },
      choices: [
        { t: 'Salonun sırrını buldun.', to: 'g6b', sonuc: 'tamam', adim: 'r6_vapur.salon', set: 'g6_salon_tam' },
        { t: 'Salona yarım baktın.', to: 'g6b', set: 'g6_salon_eksik' }] },

    g6b: { set: 'vapur', mood: 'gergin', on: ['leyla'], lines: [
      [N, 'Armatörün kapısının anahtarı pervazda. Ferit kendi evinde kapı kilitlemeye gerek görmüyor.', 'g6_salon_tam'],
      [N, 'Koridorun sonunda bir kapı var. Garsonun gözü üstünden kalkınca oraya yürüyebilirsin.', 'g6_salon_eksik'],
      ['leyla', 'Ben güverteye çıkıp Ferit’i oyalarım. Bana on dakika ver. Floransa’yı anlatmaya bayılır.'],
      [N, 'Leyla gözünü kırpmadan söylüyor bunu. Sonra ellerini birbirine kenetleyip bırakıyor.']],
      ipucu: 'Leyla’yı Ferit’in yanına göndermek bir iyilik mi, bir risk mi, yalnızca sen bilirsin.',
      choices: [
        { t: '“Git. On dakika.”', to: 'g7', set: 'leyla_oyalar', guven: { leyla: +1 } },
        { t: '“Hayır. Sen benimle kal, kapıda bekle.”', to: 'g7', set: 'leyla_kapida' }] },

    g7: { set: 'vapur', mood: 'gergin', on: ['rustem', 'leyla?leyla_kapida'], soru: 'Rüstem’i mi, poliçeyi mi?', tepki: [{ satir: 4, secenekler: [{ t: 'Sus, çıkarıyorum seni.', y: 1, cevap: 'Çabuk kuzum. Ayak sesi var.' }, { t: '(iplere bak)', y: 0 }, { t: 'Kendin geldin, aferin!', y: -1, cevap: 'Biliyorum. Sonra söversin, önce çöz.' }] }], lines: [
      [N, 'Kamaranın kapısında pirinç bir levha var: “Armatör.” İçeride bir masa, bir kasa, duvarda içi boş bir fotoğraf çerçevesi.'],
      [N, 'Masadaki dosyanın kapağında Mavi Körfez yazıyor. İçinde bir sigorta poliçesi: Eski Ambar’daki sandıklar yüklü bir bedelle sigortalanmış, yangından altı gün önce. Altında Ferit’in imzası var.'],
      [N, 'Ayağının altından boğuk bir ses geliyor. Halının altında bir ambar kapağı var; kaldırınca aşağıda Rüstem’i görüyorsun.'],
      [N, 'Elleri arkadan bağlı, yüzü morarmış. Seni görünce gözleri doluyor.'],
      ['rustem', 'Kendi geldim kuzum. Ferit beni korur sandım. Barış sabahı beş buçukta bu vapur ambarın iskelesine yanaştı. Salonun penceresinden gördüm. İki adam, üç şişe.'],
      [N, 'Koridordan ayak sesleri geliyor. Tayfalar dokuzda kâğıt oynamak için iniyor; ya Rüstem’i çıkarırsın ya poliçeyi alırsın, ikisine vakit yok.'],
      [N, 'Koridorun başından bir tepsi şangırtısı geliyor. Genç garson tabakları yere düşürmüş, tayfalar ona bağırıyor; ayak sesleri bir dakika duruyor.', 'garson_ustlen']],
      ipucu: 'Bir kâğıt seni masada kazandırabilir. Bir adam da sana hayatı boyunca borçlu kalabilir.',
      choices: [
        { t: 'Poliçeyi bırak. Rüstem’in iplerini kes, onu filikaya indir.', to: 'g7b', set: 'k6_rustem_kurtar', adim: 'r6_vapur.kamara', guven: { kadir: +1 },
          buyuk: 'Poliçeyi bırakıp Rüstem’i kurtardın. Rüstem bunu ömrü boyunca unutmayacak.' },
        { t: 'Poliçeyi al, kapağı kapat: “Seni almaya döneceğim Rüstem.”', to: 'g7b', set: 'k6_police_al', adim: 'r6_vapur.kamara', delil: 'sigorta_policesi',
          buyuk: 'Poliçeyi aldın, Rüstem’i ambarda bıraktın. Rüstem bunu unutmayacak.' }] },

    g7b: { set: 'vapur', mood: 'gergin', on: ['rustem'], lines: [
      [N, 'Çakınla ipleri kesiyorsun. Rüstem’i kamaranın penceresinden filikanın üstüne indiriyorsun; bileği halata takılıp çatırdıyor ama sesini çıkarmıyor.', 'k6_rustem_kurtar'],
      ['rustem', 'Bunu ödeyeceğim kuzum. Ne olursa olsun ödeyeceğim.', 'k6_rustem_kurtar'],
      [N, 'Filika karanlığa doğru kürek çekerek uzaklaşıyor. Poliçe masada, açık bıraktığın yerde kalıyor.', 'k6_rustem_kurtar'],
      [N, 'Poliçeyi gömleğinin içine sokup kapağı kapatıyorsun. Aşağıdan Rüstem’in boğuk sesi geliyor: “Kuzum!”', 'k6_police_al'],
      [N, 'Kapıdan çıkarken bir tayfa koridora giriyor. Sana bakıyor, sonra kamara kapısına. Bir şey demeden yürüyüp geçiyor.', 'k6_police_al'],
      [N, 'Merdivenin dibinde genç garson duruyor. Tepsiyi kaldırıp seni tayfaların gözünden saklıyor, sonra hiçbir şey olmamış gibi yürüyor.', 'garson_ustlen'],
      [N, 'Güverteden Leyla’nın kahkahası geliyor. Merdivenden çıkıyorsun.']],
      next: 'g8' },

    g8: { set: 'vapur_guverte', mood: 'gece', on: ['ferit', 'leyla'], soru: 'Maça kızını ne yapacaksın?', tepki: [{ satir: 4, secenekler: [{ t: 'Ön masa mı?', y: 1, cevap: 'Babamın hiç oturamadığı masa.' }, { t: '(denize bak)', y: 0 }, { t: 'Ben satılık değilim.', y: -1, ifade: 'kizgin', cevap: 'Herkes satılıktır. Yalnızca fiyat değişir.' }] }], lines: [
      [N, 'Ferit güvertenin korkuluğuna yaslanmış, Leyla’nın küpelerine bakıyor.'],
      ['ferit', 'Babamın tek bir fotoğrafı vardı. Yanında genç bir kadın, kulağında tam bu küpeler. Mualla Hanım. Hüsnü Reis bu küpeleri gelinine vermiş demek.'],
      [N, 'Leyla elini kulağına götürüyor. Ferit sana dönüyor ve sesini alçaltıyor.'],
      ['ferit', 'Maça kızı sizde. Biliyorum. Yedi günün sonunda o masada onu gösterin, Kadir Baba’nın hilekâr olduğunu herkes duysun. Barış biter.'],
      ['ferit', 'Karşılığında Körfez’de size bir yer var. Bir masa, bir sandalye. Arka masa değil, ön masa.'],
      [N, 'Cebindeki kartın köşesi parmağına batıyor. Saniye Hanım’ın gece telefonda söyledikleri aklına geliyor: “O çocuğu bırak.” Hattın öbür ucundaki Ferit miydi?'],
      [N, 'Koridordaki telefonu düşünüyorsun. “Hala” dedi. Saniye Hanım’ın ahizesindeki ruj izi gözünün önüne geliyor.', 'telefon_dinle'],
      [N, 'Ferit Leyla’nın tek küpesine bakıyor. “Öbürü?” diyor. Leyla cebine dokunuyor: “Bende. Her şeyi bir yere takmam.”', 'kupe_tek']],
      ipucu: 'Kartı Ferit’e verirsen yedi gün sonra masada o konuşur. Saklarsan bir düşmanın olur. Ama bir üçüncü yol da var.',
      choices: [
        { t: '“Kart bende kalacak Ferit Bey.”', to: 'g8b', set: 'k6_kart_sakla', adim: 'r6_vapur.kart', guven: { kadir: +1 },
          buyuk: 'Maça kızını Ferit’e vermedin. Ferit bunu unutmayacak.' },
        { t: 'Kartı çıkarıp Ferit’in avucuna koy.', to: 'g8b', set: 'k6_kart_ferit', adim: 'r6_vapur.kart', guven: { kadir: -2 },
          buyuk: 'Maça kızını Ferit’e verdin. Kadir Baba bunu bir gün öğrenecek.' },
        { t: 'Salondaki desteden aldığın bir maça kızına tırnağınla çentik at ve onu ver.', to: 'g8b', set: ['k6_kart_blof', 'blofcu'], adim: 'r6_vapur.kart',
          buyuk: 'Ferit’e sahte bir maça kızı verdin. Bu blöf bir gün ya kazandıracak ya yakacak.' }] },

    g8b: { set: 'vapur_guverte', mood: 'gece', on: ['ferit', 'leyla'], lines: [
      [N, 'Ferit gülümsüyor; hiç kızmamış gibi.', 'k6_kart_sakla'],
      ['ferit', 'Bir gün kendiniz getirirsiniz. Herkes bir gün getirir.', 'k6_kart_sakla'],
      [N, 'Ferit kartı avucunda tutuyor, çentiğe başparmağıyla dokunuyor. Sonra kâğıt kayıklarının durduğu cebine koyuyor.', 'k6_kart_ferit'],
      ['ferit', 'Akıllı insanla iş yapmak güzel. Yedi günün sonunda görüşürüz.', 'k6_kart_ferit'],
      [N, 'Leyla bir şey söylemiyor. Ama sana bir daha bakmıyor.', 'k6_kart_ferit'],
      [N, 'Ferit kartı ışığa tutuyor, çentiğe bakıyor. Bir an kaşları çatılır gibi oluyor, sonra kartı cebine koyuyor.', 'k6_kart_blof'],
      ['ferit', 'Kırk bir yıllık kâğıt. Hiç eskimemiş.', 'k6_kart_blof'],
      [N, 'Leyla dudağını ısırıp gülmemek için başını denize çeviriyor.', 'k6_kart_blof'],
      [N, 'Ferit güverteden inince köprüüstünün kapısı aralanıyor. Yaşlı kaptan seni başıyla içeri çağırıyor.']],
      next: 'g8c' },

    g8c: { set: 'vapur_guverte', mood: 'gece', on: [], lines: [
      [N, 'Kaptanın bileğinde solmuş bir çapa dövmesi var. Dümeni bırakmadan konuşuyor; sesi alçak.'],
      [N, '“Kırk yıl önce Kara Cemil’in de kaptanıydım” diyor. “Aşağıda bir çocuk bağlıydı. Bu vapurda böyle şeyler olmazdı.”'],
      [N, '“Barış sabahı bir emir aldım. Yazdım da. Ben her şeyi yazarım.” Defterinin durduğu çekmeceye bakıyor ama açmıyor.']],
      ipucu: 'Kaptan bir şey söylemek istiyor ama onu itecek bir şey bekliyor.',
      choices: [
        { t: '“O emri bir gün bir masada okur musunuz Kaptan?”', to: 'g8d', set: 'kaptana_soru', guven: { sahin: +1 } },
        { t: '“Siz bir şey yazmadınız. Ben de bir şey duymadım.”', to: 'g8d', set: 'kaptani_korudu' },
        { t: 'Bir şey deme. Başını salla ve çık.', to: 'g8d', set: 'kaptan_sessiz' }] },

    g8d: { set: 'vapur_guverte', mood: 'gece', on: [], lines: [
      [N, 'Kaptan cevap vermiyor. Sigarasını söndürüp “Belki” diyor.', 'kaptana_soru'],
      [N, 'Kaptan sana uzun uzun bakıyor. “İyi” diyor. “Ama bir gün biri duymalı.”', 'kaptani_korudu'],
      [N, 'Kaptan yeniden dümene dönüyor. Sırtı bir an çok yorgun görünüyor.', 'kaptan_sessiz'],
      [N, 'Sonra makinelere bir emir veriyor. Vapur hızlanıyor ve kaptan kimseye sormadan dümeni kıyıya kırıyor.']],
      next: 'g9' },

    g9: { set: 'iskele', mood: 'gece', on: ['kadir', 'sahin', 'ferit', 'leyla'], son: true, lines: [
      ['ferit', 'Kaptan! Ben emir vermedim!'],
      [N, 'Beyaz Körfez yanmış iskelenin dibine yanaşıyor. Kaptan dümenin başından seninle bir an göz göze geliyor, sonra sigarasını denize atıyor.'],
      [N, 'İskelede iki adam bekliyor. Kadir Baba ile Şahin Reis; adamları yok, yalnızlar.'],
      [N, 'Balıkçı tezgâhını toplamış ama gitmemiş. İki reisin biraz gerisinde, elinde kova, bekliyor. Seni görünce başını bir kez sallıyor.', 'balikci_soz'],
      [N, 'Balıkçının tezgâhı boş. Yerde ezilmiş bir midye kabuğu ve bir tayfa sigarasının izmariti kalmış.', 'balikci_para'],
      [N, 'Ambarın karanlığında bir filika kıyıya çekilmiş. Yanında ıslak bir iz yokuşa doğru uzanıyor.', 'k6_rustem_kurtar'],
      [N, 'Gömleğinin içindeki poliçe kâğıdı her adımda hışırdıyor.', 'k6_police_al'],
      [N, 'Yokuşun başında bir polis arabasının farları yanıyor. Komiser saat tam on ikide gelmiş, motoru kapatmadan bekliyor.', 'halit_haber'],
      [N, 'Kadir Baba sırtındaki ceketine bakıyor. “Ferit tanıdı mı?” diyor. Başını sallıyorsun. “İyi” diyor. “Tanısın.”', 'giy_kadir'],
      [N, 'Şahin Reis smokinin pullarına bakıp bir an gülümsüyor. “Orkestra şefinin smokini” diyor. “Babam o adamı severdi.”', 'giy_smokin'],
      ['sahin', 'Yirmi yıl önceki geceyi ikimiz anlatacağız.'],
      ['kadir', 'Ama önce sen anlat {evlat}. Bu vapurda ne gördün?']],
      gelecek: 'İki reis yirmi yıl önceki geceyi anlatmaya hazır. Ambarın yerinde iki anahtarla açılan bir kasa bekliyor.' }
  }
};
