import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 7: "Ortalama Görüşme Süresi"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: ofis (Serkan Bey’in cam bölmesi, toplantı odası), bahce (Üsküdar çay bahçesi), vapur_guverte, resmi_daire (Vatan), sokak, apartman (Füsun Hanım’ın salonu, merdiven), ev.
// KARAKTERLER: serkan, tayfun, rustem, duru, sabahat, fusun, kuzey.
// Okunan önceki bayraklar: serkan_masa / serkan_kuzey / serkan_takip, k3_teslim_numara / k3_teslim_yas, k4_kart_sende, k5_hat_kur / k5_hat_duru,
//   k6_nevin_sen / k6_nevin_kod / k6_nevin_kotu, k6_liste_foto / k6_liste_al / k6_liste_rustem.
// Büyük kararlar: k7_serkan_kabul / k7_serkan_red / k7_serkan_oyna (g0), k7_tayfun_rustem / k7_tayfun_kart / k7_tayfun_anne (g2).
// Küçük bayraklar: denetim_konus / denetim_sus, g7_kayit_bulundu / g7_kayit_yok, g7_tayfun_*, rustem_plan_sen / rustem_plan_teyze, merdiven_yakin / merdiven_uzak.
// Delil: kayit (g7ara tamam ya da serkan_masa).

export const cast = {};

export const bolum7 = {
  start: 'g7soguk',
  gorevler: [
    { id: 'c7_ogs', ad: 'Ortalama görüşme süresi', alt: 'Bir teklif, bir denetim ve bir kurye. Hepsi bir günde.',
      adimlar: [{ id: 'kayit', ad: 'Çağrı kaydını bul' }, { id: 'tayfun', ad: 'Tayfun’la konuş' }, { id: 'plan', ad: 'Rüstem’le cumartesiyi planla' }], gerek: 2,
      odul: { guven: { tayfun: +1 }, not: 'Tayfun sana daha çok güveniyor · sezon ipucu: Savcı Bey cumartesi bir düğünde, masa on dörtte.' } }],
  onceki: [
    ['Duru dokuzuncu kattaki listenin fotoğrafını çekti. Sabahat Teyze otuz yedinci satırda.', 'k6_liste_foto'],
    ['Duru listenin bir sayfasını aldı.', 'k6_liste_al'],
    ['Listeye dokunmadınız; Rüstem baskında son sayfayı buldu.', 'k6_liste_rustem'],
    ['Nevin Hanım’ı onlardan önce sen aradın.', 'k6_nevin_sen'],
    ['Duru Savcı Bey metnini şifreli okudu: “Kanarya Bey.”', 'k6_nevin_kod'],
    ['Duru çağrıyı bilerek bozdu.', 'k6_nevin_kotu'],
    ['Biri “Temizlik” dedi. Cüneyt Bey beyaz arabayla kaçtı. Serkan Bey bir teklif yapacak.']],
  nodes: {
    g7soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Bir cam bölmenin panjurları inik. Masada bir sözleşme taslağı ve kalın, beyaz bir zarf duruyor.'],
      [N, 'Taslağın başlığında “Bölge Takım Lideri, Avrupa Yakası” yazıyor. Zarfın üstünde bir şey yazmıyor.'],
      [N, 'Bir kalem zarfın üstüne bırakılıyor. Mavi.']],
      next: 'g0' },

    g0: { set: 'ofis', bolum: 'Bölüm 7 · Ortalama Görüşme Süresi', on: ['serkan'], lines: [
      [N, 'Salı sabahı dokuz. Serkan Bey’in cam bölmesi; panjurlar ilk kez inik. Dışarıdan bakan biri burada ne konuşulduğunu göremez.'],
      [N, 'Masada dört yaşında bir kızın fotoğrafı, bir banka zarfı ve kalın, beyaz bir zarf daha var. Serkan Bey zarfı sana doğru itiyor.'],
      ['serkan', 'Bölge takım lideri pozisyonu açılıyor. Maaş iki katı. Bir de bir prim; zarfın içinde. Otuz bin. Ortalama görüşme sürene ödül diyelim.'],
      ['serkan', 'Karşılığında bir şey istemiyorum. Yalnızca dün gördüklerini unut. Dokuzuncu katı, merdiveni, ekranı.'],
      [N, 'Telefonunda Serkan Bey’in ekranının fotoğrafı var: “Dışa aktar: 42 kayıt · kullanıcı ssezer.”', 'serkan_masa'],
      [N, 'Kuzey’in telefonunda bir video var: yangın merdiveninde mavi bir USB, iki adamın elinde.', 'serkan_kuzey'],
      ['serkan', 'Kızım lösemi. Bir kredim var. Ben kötü bir adam değilim. Bir liste verdim, kimseyi öldürmedim.']],
      ipucu: 'Bir zarfı almak, bir gün o zarfın sana ne kadara mal olduğunu öğrenmek demek.',
      choices: [
        { t: 'Zarfı al. “Bir şey görmedim Serkan Bey.”', to: 'g0c', set: 'k7_serkan_kabul', guven: { rustem: -2, duru: -1 },
          buyuk: 'Serkan Bey’in zarfını ve terfisini aldın.' },
        { t: 'Zarfı geri it. “Sabahat Teyze otuz yedinci satırdaydı. Ben o teyzeyle konuşmuştum.”', to: 'g0c', set: 'k7_serkan_red', guven: { sabahat: +1, duru: +1 },
          buyuk: 'Serkan Bey’in zarfını geri ittin.' },
        { t: 'Zarfı al. Cebindeki telefonun kayıt tuşuna bas: “Kibar adamın adı ne?”', to: 'g0c', set: 'k7_serkan_oyna', guven: { rustem: +2 },
          buyuk: 'Zarfı alıp Serkan Bey’i kaydettin.' }] },

    g0c: { set: 'ofis', on: ['serkan'], lines: [
      [N, 'Zarfı alıyorsun. Serkan Bey’in omuzları iniyor; bir yük gitmiş gibi. “Güzel” diyor. “Cuma sözleşmeyi imzalarız.” Zarf çantanda ağır.', 'k7_serkan_kabul'],
      [N, 'Zarfı geri itiyorsun. Serkan Bey zarfa bakıyor, sonra kızının fotoğrafına. “Peki” diyor. “O zaman ben de bir şey yapamam.” Sesi çatlıyor.', 'k7_serkan_red'],
      [N, 'Zarfı alıp gülümsüyorsun. “Kibar adamın adı ne?” Serkan Bey rahatlamış, bir an düşünmeden söylüyor: “Cüneyt. Cüneyt Aksoy. Eski avukat. Neden?” Kayıt dönüyor.', 'k7_serkan_oyna'],
      ['serkan', 'Saat onda denetim var, iç denetim. Bir şey sorarlarsa ne diyeceğini biliyorsun.']],
      next: 'g0d' },

    g0d: { set: 'ofis', mood: 'gergin', on: ['serkan'], lines: [
      [N, 'Saat on, camlı toplantı odası. İki denetçi: gözlüklü bir kadın ve kravatsız bir adam. Bütün takım sırayla içeri giriyor.'],
      [N, 'Kadın denetçi sana soruyor: “Takımınızda müşteri verilerinin dışarı çıkarıldığına dair bir şey gördünüz mü?” Camın arkasında Serkan Bey duruyor.'],
      [N, 'Çantandaki zarf. Cebindeki telefon. Camın arkasındaki dört yaşında bir kızın fotoğrafı.', 'k7_serkan_kabul']],
      ipucu: 'Bir denetçinin sorusuna verdiğin cevap kayda geçer. Camın arkasındaki adam da onu duyar.',
      choices: [
        { t: '“Gördüm. Kırk iki kayıt, on beş Kasım, ssezer kullanıcısı.”', to: 'g0e', set: 'denetim_konus', guven: { rustem: +1, duru: +1 } },
        { t: '“Hayır. Bir şey görmedim.”', to: 'g0e', set: 'denetim_sus' }] },

    g0e: { set: 'ofis', mood: 'gergin', on: ['serkan'], lines: [
      [N, 'Kadın denetçi kalemini bırakıp sana bakıyor. Adam bir şey yazıyor. Camın arkasında Serkan Bey bir adım geri atıyor ve koridordan uzaklaşıyor.', 'denetim_konus'],
      [N, 'Kadın denetçi “teşekkürler” deyip bir sonraki ismi okuyor. Camın arkasında Serkan Bey gülümseyerek başını sallıyor.', 'denetim_sus'],
      [N, 'Masana dönüyorsun. Ekranında kendi çağrı geçmişin açık; her temsilci kendi geçmişini görebilir.']],
      next: 'g7ara' },

    g7ara: { set: 'ofis', lines: [
      [N, 'On dört Kasım’ı aramak için ekranı kaydırıyorsun; bir yandan da Serkan Bey’in boş cam bölmesine bakıyorsun.']],
      ipucu: 'Bir kaydın izi ekranda, bir masada ya da bir kolonun arkasında kalır.',
      oyun: { tur: 'ara', soru: 'On dört Kasım’ın kaydını bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'cam_oda', ad: 'Serkan Bey’in cam bölmesi', t: 'Serkan Bey’in ekranı kilitli ama masasında bir çıktı: “15 Kasım 08.12, dışa aktarım, 42 kayıt.” Altında elle yazılmış: “Netiş.”' },
          { yer: 'kolon', ad: 'Beton kolon', t: 'Kolonda asılı çağrı tablosu: 14 Kasım, senin adının yanında bir çağrı. “Sabahat K., kargo gecikmesi, 6 dk.”' },
          { yer: 'saksi', ad: 'Duru’nun saksısı', bos: true, t: 'Duru’nun saksısına bir post-it yapıştırılmış: “Derya öldü. Yaşasın Duru.”' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pencereden Mecidiyeköy görünüyor. Bir vinç plazanın karşısına bir reklam panosu asıyor.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halıdaki kahve lekesinin üstündeki post-it değişmiş: “Hâlâ Duru değil.”' }] },
      choices: [
        { t: 'On dört Kasım’ın kaydını buldun.', to: 'g1b', sonuc: 'tamam', set: 'g7_kayit_bulundu', delil: 'kayit', adim: 'c7_ogs.kayit', guven: { rustem: +1 } },
        { t: 'Kaydı bulamadan Serkan Bey döndü.', to: 'g1b', set: 'g7_kayit_yok' }] },

    g1b: { set: 'sokak', lines: [
      [N, 'Kaydın fotoğrafını çekip Rüstem’e yolluyorsun. Cevap bir dakikada geliyor: “On dört Kasım, sen. On beş Kasım, ssezer. Bu bir zincir.”', 'g7_kayit_bulundu'],
      [N, 'Ekranındaki fotoğrafı Rüstem’e yolluyorsun. Cevap bir dakikada geliyor: “On beş Kasım, ssezer. Bu bir zincir.”', 'serkan_masa'],
      [N, 'Öğle arasında plazadan çıkıyorsun. Telefonunda bir mesaj var, bilinmeyen bir numaradan.']],
      next: 'g7sohbet' },

    g7sohbet: { set: 'sokak', lines: [
      [N, 'Mesaj kısa, yazım hatalı. Bir çocuk gibi, ya da çok yorgun bir adam gibi.']],
      ipucu: 'Tayfun bir yerde durmak istiyor. Ona nasıl cevap verdiğin, o yerin neresi olacağını belirler.',
      oyun: { tur: 'sohbet', kim: 'tayfun', soru: 'Tayfun yazıyor.', akis: [
        ['tayfun', 'numaran bende. vapurda verdin', 'k3_teslim_numara'],
        ['tayfun', 'polis annemin kapısına geldi. senin yüzünden mi', '!k3_teslim_numara'],
        ['tayfun', 'üsküdar çay bahçesi. birde. yalnız gel'],
        { secenek: [
          { t: 'Gelirim. Yalnız.', y: 1, cevap: [['tayfun', 'tamam']] },
          { t: 'Polisi getirmem. Söz.', y: 1, cevap: [['tayfun', 'söz kolay'], ['tayfun', 'yine de gel']] },
          { t: 'Neden ben?', y: -1, cevap: [['tayfun', 'çünkü sen bana baktın'], ['tayfun', 'başka kimse bakmadı']] }] }],
        sonucMetni: { iyi: 'Tayfun bir çay emojisi gönderiyor.', orta: 'Tayfun “tamam” yazıyor.', kotu: 'Tayfun “görüldü”de kalıyor ama konum atıyor.' } },
      choices: [
        { t: 'Tayfun’a gideceğini yazdın.', to: 'g2', sonuc: 'iyi', set: 'g7_tayfun_gel', guven: { tayfun: +1 } },
        { t: 'Tayfun’la yazıştın.', to: 'g2', set: 'g7_tayfun_yazisti' }] },

    g2: { set: 'bahce', on: ['tayfun'], lines: [
      [N, 'Üsküdar’da denize bakan bir çay bahçesi: plastik sandalyeler, çınarlar, bir semaver. Tayfun en köşedeki masada, kapüşonu başında, önünde iki çay.'],
      ['tayfun', 'İnternette bir ilan vardı. “Kurye aranıyor, günlük iki bin.” Annem yine hastaneye yattı, borcum yüz kırk bin. Ben de başvurdum.'],
      ['tayfun', 'Bir telefon verdiler. Bir adres gelir, giderim, bir şey alırım, dokuzuncu kata çıkarım, bırakırım. Kimin parası, kimin altını, hiç sormadım.'],
      [N, 'Tayfun çayını karıştırıyor; şekeri atmamış. Elleri titriyor.'],
      ['tayfun', 'Vapurdaki kadının bileziği. İçinde bir yazı vardı. Okudum. “Saadet’e, kırkıncı yılımızda.” O gece uyuyamadım.'],
      [N, 'Kuzey’in babaannesinin altınları bu çocuğun elinden geçti. Şimdi bu çocuk senin karşında ve bir şey bekliyor.']],
      ipucu: 'Tayfun’a bugün ne önerdiğin, cumartesi bir bodrumun kapısında kimin duracağını belirler.',
      choices: [
        { t: '“Benimle Rüstem’e gel. Tanık ol. Annenin kapısına polis koydururuz.”', to: 'g2c', set: 'k7_tayfun_rustem', adim: 'c7_ogs.tayfun', guven: { tayfun: +1, rustem: +1 },
          buyuk: 'Tayfun’u Rüstem’e tanık olarak götürdün.' },
        { t: 'Kartını cebinden çıkar, masaya koy: “Bu senin. Kendi adınla bir şey yap.”', to: 'g2c', set: 'k7_tayfun_kart', if: 'k4_kart_sende', adim: 'c7_ogs.tayfun', guven: { tayfun: +2 },
          buyuk: 'Tayfun’a kartını geri verdin.' },
        { t: '“Annene söyle. Her şeyi. Bugün. Sonra ne yapacağına birlikte karar verin.”', to: 'g2c', set: 'k7_tayfun_anne', adim: 'c7_ogs.tayfun', guven: { tayfun: +1, sabahat: +1 },
          buyuk: 'Tayfun’a önce annesine her şeyi anlatmasını söyledin.' }] },

    g2c: { set: 'bahce', on: ['tayfun'], lines: [
      [N, 'Tayfun uzun uzun sana bakıyor. “Polis beni alır” diyor. Bir süre susuyor. “Alsın. Annem bir hafta beni aramadı diye ağlıyor, alsın.”', 'k7_tayfun_rustem'],
      [N, 'Tayfun kartı alıp fotoğrafına bakıyor. Lise mezuniyetinde çekilmiş. “Bunu kaybettiğimi sanıyordum” diyor. “Kendimi de.”', 'k7_tayfun_kart'],
      ['tayfun', 'Okula dönebilirim belki. Açıktan. Bayrampaşa’da bir okul var. Bu kartla gidilir oraya.', 'k7_tayfun_kart'],
      [N, 'Tayfun telefonunu çıkarıp annesini arıyor. Sesi titriyor: “Anne, sana bir şey anlatacağım. Kızma.” Annesinin sesi hoparlörden geliyor: “Gel oğlum. Eve gel.”', 'k7_tayfun_anne'],
      ['tayfun', 'Bir şey daha. Cumartesi bir düğün var, Bayrampaşa’da, Altın Saray. Beni oraya çağırdılar. Bodrumda bir teslim olacakmış. Kibar adam da gelecek.']],
      next: 'g2d' },

    g2d: { set: 'sokak', on: ['tayfun'], lines: [
      [N, 'Üsküdar iskelesine yürüyorsunuz. Tayfun bir simitçinin önünde durup iki simit alıyor; birini sana uzatıyor, parasını kendisi veriyor.'],
      ['tayfun', 'Vapurda bağırdığında dönüp baktım ya. Yüzünü hatırladım sonra. Bütün gece. Bir yabancı beni neden tanısın diye düşündüm.'],
      ['tayfun', 'Sonra anladım. Tanımıyordun. Sadece bakıyordun. Bu şehirde kimse kimseye bakmıyor.'],
      [N, 'Vapur düdüğünü çalıyor. Tayfun simidinin susamlarını avucuna döküp martılara atıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Ben baktım.', y: 1, cevap: 'Baktın. Ben de şimdi bakıyorum.' }, { t: '(simidi ısır)', y: 0 }, { t: 'Herkes bakar aslında.', y: -1, cevap: 'Bakmaz. Ben bilirim.' }] }],
      next: 'g3' },

    g3: { set: 'vapur_guverte', lines: [
      [N, 'Üsküdar–Beşiktaş vapuru, öğleden sonra üç. Güverte boş; bir martı korkuluğun üstünde, sana bakıyor.'],
      [N, 'Çantanda Serkan Bey’in zarfı duruyor. Martı zarfa bakıyor gibi; sonra kanatlanıp gidiyor.', 'k7_serkan_kabul'],
      [N, 'Telefonunda Serkan Bey’in kendi sesiyle söylediği bir isim var: Cüneyt Aksoy. Martı sana bakıp gidiyor.', 'k7_serkan_oyna'],
      [N, 'Ellerin boş, cebin boş. Martı sana bakıyor; sonra kanatlanıp gidiyor.', 'k7_serkan_red']],
      next: 'g4' },

    g4: { set: 'resmi_daire', on: ['rustem', 'duru', 'tayfun?k7_tayfun_rustem'], lines: [
      [N, 'Vatan, akşam beş. Rüstem’in panosunda kırk iki fotoğraf ve kırk üçüncü yerde bir kâğıt: “Cüneyt Aksoy, 49. Eski avukat stajyeri, sigorta çağrı merkezi. Annesi terzi.”'],
      [N, 'Tayfun Rüstem’in karşısında oturuyor; önünde bir su, elleri dizlerinde. Rüstem ona dürümünün yarısını uzatmış.', 'k7_tayfun_rustem'],
      ['rustem', 'Annesi on yıl önce dolandırılmış. Telefonla. Kimse bulmamış. Adam da gidip aynısını yapmış, kırk iki kişiye. Bazıları intikamı böyle alır.'],
      ['duru', 'Cumartesi Altın Saray’da bir düğün var. Netiş’in takviminde “Masa on dört” yazıyormuş. Savcı Bey düğüne gidiyor.'],
      ['rustem', 'İçeride birinin olması lazım. Ya kurye kılığında biri. Ya da düğünü bir çağrı merkezine çeviririz; bütün teyzeler aynı anda arar, adamı masasından kaldırırız.'],
      [N, 'Altın Günü Hattı dün iki teyzeyi kurtardı. Zincirin ucunda senin numaran.', 'k5_hat_kur'],
      [N, 'Altın Günü Hattı dün iki teyzeyi kurtardı. Zincirin ucunda Duru.', 'k5_hat_duru']],
      ipucu: 'Cumartesi düğünde kimin olacağını şimdi seçiyorsun. Teyzeleri seçersen, düğün bir çağrı merkezine döner.',
      choices: [
        { t: '“Ben gireceğim. Kurye olarak. Yüzümü biliyor ama kurye beklemiyor.”', to: 'g4c', set: 'rustem_plan_sen', adim: 'c7_ogs.plan', guven: { rustem: +1, kuzey: -1 } },
        { t: '“Teyzeler. Altın Günü Hattı. Bütün Kadıköy fasulye pişirsin.”', to: 'g4c', set: 'rustem_plan_teyze', adim: 'c7_ogs.plan', guven: { sabahat: +1, duru: +1 } }] },

    g4c: { set: 'sokak', mood: 'gece', on: ['duru'], lines: [
      [N, 'Vatan Caddesi, gece. Emniyetin önündeki otobüs durağında Duru bir bankta oturmuş, elinde soğumuş bir dürüm.'],
      ['duru', 'Bugün bir şey oldu, değil mi? Yüzünden belli. Bir şey söyleyeceğim.'],
      ['duru', 'Serkan Bey bugün denetimden sonra beni çağırdı. “Arkadaşın akıllı” dedi. “Ondan öğren.” Ne demek istedi, biliyor musun?', 'k7_serkan_kabul'],
      ['duru', 'Serkan Bey bugün masasını topladı. Kızının fotoğrafını cebine koydu. Ağlıyordu galiba. Senin yüzünden mi?', 'k7_serkan_red'],
      ['duru', 'Serkan Bey bugün bana gülümsedi. Hiç gülümsemezdi. Sende bir şey var, söylemiyorsun.', 'k7_serkan_oyna'],
      [N, 'Duru dürümü bankın üstüne bırakıp sana dönüyor. Bir cevap bekliyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Söyle.', y: 0, cevap: 'Söylüyorum. Dinle.' }, { t: '(dürümü al)', y: 0 }, { t: 'Her şeyi anlatacağım.', y: 1, cevap: 'Anlat. Şimdi.' }] }],
      next: 'g5' },

    g5: { set: 'apartman', mood: 'gece', on: ['sabahat', 'fusun', 'kuzey'], lines: [
      [N, 'Gece dokuz, Huzur Apartmanı, ikinci kat. Füsun Hanım’ın salonundasın, ilk kez. Her yerde menekşe; televizyonun üstünde, buzdolabının üstünde, pencere pervazında.'],
      ['fusun', 'Kızım bu sabah dosyamı okudu. Kırk bin. İki yıl. Ağladı, sonra güldü, sonra “Anne, belin seksen altı mı?” dedi. En çok ona şaşırdı.'],
      [N, 'Sabahat Teyze menekşeleri sayıyor; yirmi üç. Kuzey kolu askıda, köşede oturuyor. Lambanın ışığını kendi gölgesi düşmeyecek şekilde çevirmiş.'],
      ['sabahat', 'Cumartesi bir düğün mü var? Ben bir gelinlik diktim o salonda. Altın Saray. Kırk yıl önce. Gelinin annesi beni tanır.'],
      [N, 'Füsun Hanım çayları dolduruyor ve senin bardağına bir küp şeker fazla atıyor. “Sen bu hafta çok yoruldun” diyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Seksen altı güzel.', y: 1, cevap: 'Güzel tabii. Seksen iki yalan.' }, { t: '(menekşeye bak)', y: 0 }, { t: 'Kızınız iyi biri.', y: 1, cevap: 'İyi. Ama bana kızdı.' }] }],
      next: 'g5b' },

    g5b: { set: 'apartman', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Gece on bir. Huzur Apartmanı’nın merdiveninde otomatik ışık her otuz saniyede bir sönüyor. Kuzey seni kapıya kadar geçiriyor.'],
      ['kuzey', 'Işık sönünce kimse kimsenin yüzünü görmez. Gölge bile olmaz. Ben bu merdivende büyüdüm, karanlıkta bütün basamakları bilirim.'],
      [N, 'Işık sönüyor. Kuzey bir basamak yukarıda, sen bir basamak aşağıda. Düğmeye uzanmıyorsun.'],
      [N, 'Karanlıkta Kuzey’in nefesini duyuyorsun. Kolunun askısı omzuna değiyor.']],
      ipucu: 'Karanlık bir merdivende ne yaptığın, ışık yandığında Kuzey’in yüzünde ne göreceğini belirler.',
      choices: [
        { t: 'Bir basamak yukarı çık. Karanlıkta kal.', to: 'g6', set: 'merdiven_yakin', guven: { kuzey: +2 } },
        { t: 'Işığı yak. “Yarın görüşürüz Kuzey.”', to: 'g6', set: 'merdiven_uzak' }] },

    g6: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Bir basamak yukarı çıkıyorsun. Işık sönük kalıyor. Kuzey’in sağlam eli yüzünü buluyor; karanlıkta, gölgesiz. Sonra biri bir kapıyı açıyor ve ikiniz de gülüyorsunuz.', 'merdiven_yakin'],
      [N, 'Işığı yakıyorsun. Kuzey gözlerini kısıp gülümsüyor. “Yarın” diyor. “Yarın her zaman var.”', 'merdiven_uzak'],
      [N, 'Gece yarısı, evin. Mutfak masasında Serkan Bey’in zarfı ve bir sözleşme taslağı. Bölge takım lideri. Cuma imza.', 'k7_serkan_kabul'],
      [N, 'Gece yarısı, evin. Telefonunda iki dakikalık bir kayıt: Serkan Bey’in sesi, bir isim, bir de zarfın hışırtısı. Rüstem’e yolluyorsun.', 'k7_serkan_oyna'],
      [N, 'Gece yarısı, evin. Masada hiçbir şey yok. Serkan Bey yarın işe gelmeyecekmiş; Duru yazdı.', 'k7_serkan_red'],
      [N, 'Tuşlu telefon titriyor. “Sabahat Hanım, cumartesi bir düğündeyim. Belki görüşürüz. Bir gelinlik diktiğinizi duydum.”']],
      gelecek: 'Cumartesi Altın Saray’da bir düğün var. Savcı Bey masa on dörtte oturacak. Ve Sabahat Teyze’nin adını biliyor.' }
  }
};
