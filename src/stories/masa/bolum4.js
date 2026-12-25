import { N } from '../_ortak.js';

// Yüzüğü Martı Kaptı · Sezon uzatması · Bölüm 4: "Ada Vapuru"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı.
// Düğünden sonraki ilk pazartesi: Madde 3'ün günü. Nermin Teyze sabah yedide kapıda, valizle. Kabataş iskelesi,
// Büyükada vapuru, vapurda "Sıra 7" oturma planı, güvertede olgun ve medeni ayrılık, gizli fotoğrafçının ikinci karesi.
// Bölüm Büyükada iskelesinde biter: balayı süiti oyuncuyla Deniz'in adına tutulmuştur ve rakip çöpçatan Şükran Hanım
// arkadaki vapurdan iner.
//
// Mekânlar: apartman (oyuncunun apartmanı, sabah), iskele (Kabataş iskelesi sabah, 'bahce' ışığı; Büyükada iskelesi),
//   vapur (vapurun salonu), vapur_guverte (açık güverte, 'bahce' ışığı).
// YENİ KARAKTERLER (index.js cast): bora (damat), saadet (Deniz'in annesi), sukran (Şükran Hanım, rakip çöpçatan; yalnızca
//   son düğümde görünür).
// Önceki bölümlerden okunan bayraklar: acik_soz, saka, sonra, sahit, ceren_sahit, foto_cuzdan, foto_geri, kahve_sozu,
//   belki, ozur, koz, ezgi_gunu, madde_ask, madde_el, reddetti, kina_deniz, kina_toprak, defter_yazdi, necdet.
// Bu bölümün bayrakları:
//   valiz_teyze / gelmiyorum / ezgi_aradi        kapıdaki teyzeye cevap
//   iz_sur / teyze_suphe / foto_guzel            gizli fotoğrafa tepki (iz_sur: 5. bölüm okur)
//   mektup_ac / mektup_vapur / mektup_geri       Deniz'in ayrılık mektubu
//   kahve_iskele / kahve_sonra / kahve_saadet    Toprak'ın kâğıt bardak kahvesi
//   saadet_sohbet / saadet_foto / sira_degis     vapurda Saadet Hanım
//   bora_sor / telefona_bak / ezgiye_guven       Bora'nın telefonu (5. bölüm okur: Bora'nın sırrı)
//   suphe_toprak / suphe_ceren / suphe_yok       teyzenin şüpheli listesine ilk ad (5. bölüm okur)
//   yeniden_tanis / madde3_bozuk / ayrildik      Madde 3, güvertede (5. bölüm ve sonrası okur)
//   yuva_toprak / yuva_deniz / yuva_sir          martının yuvası (gazinonun bacası) kimle paylaşıldı (6. bölüm okur)
//   yukari_kos / toprak_sor / asagida_kal        gizli fotoğrafçının ikinci karesi (yukari_kos ve toprak_sor: delil ust_guverte)

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış p4soguk (Büyükada iskelesinde tabela, yeşil şemsiye); görev m4_ada, yan m4_yan.
//   p2 bölündü (ilk kısım p2’de) -> m4ezgi (sohbet): taksiden Ezgi yazıyor (“Bora bu sabah üç kere telefonunu kapattı”) -> m4ezgi_iyi /
//     m4ezgi_kotu -> p2k; m4_ezgi_sor / _mektup / _saka p2k’de Ezgi’nin ağzından.
//   p3 bölündü (kahve satırları p3’te) -> m4kanit (kanıt): turnikede Deniz’in bileti yok, görevliye kefil göster (teyzenin çantasındaki
//     yedek bilet her yolda doğru) -> m4kanit_iyi / m4kanit_kotu -> p3v; m4_deniz_bindi / m4_deniz_atladi p4’te Deniz.
//   p4b süreli karar (8 sn, varsayılan asagida_kal: delil yok).
//   p4c -> m4ara (ara, iskele plakası): Büyükada’da Deniz’in düşürdükleri (pusula, kalem, kayık) -> m4ara_iyi / m4ara_kotu -> p4d;
//     m4_pusula_bulundu / m4_pusula_kayip p5’te Deniz. Bayraklar bölüm içinde kalır.

const G = 'bahce'; // gündüz ışığı

export const bolum4 = {
  start: 'p4soguk',
  onceki: [
    ['Martı yüzük kutusunu kaptı. Nikâh yüzüksüz kıyıldı: “Kanunen evet.”'],
    ['Deniz’e “bitmedim” dedin.', 'acik_soz'],
    ['Deniz’e bir dans borçlu olduğunu söyledin. Cezai şart.', 'saka'],
    ['Deniz: “Madde 4’ü yüzükler bulununca okuyacağım.”'],
    ['Gece aile grubuna bilinmeyen bir numaradan bir fotoğraf düştü.']],
  gorevler: [
    { id: 'm4_ada', ad: 'Balayına herkes gidiyor', alt: 'Bugün Madde 3’ün günü. Ama teyzen bir vapur, bir ada ve bir oturma planı ayarlamış. Bir de biri fotoğraf çekiyor.',
      adimlar: [{ id: 'valiz', ad: 'Teyzenin valizine cevap ver' }, { id: 'iz', ad: 'Fotoğrafçı için karar ver' }, { id: 'ezgi', ad: 'Ezgi’nin sorusuna cevap ver' },
        { id: 'mektup', ad: 'Deniz’in zarfına karar ver' }, { id: 'bilet', ad: 'Deniz’i vapura bindir' }, { id: 'madde', ad: 'Güvertede Madde 3’ü konuş' },
        { id: 'guverte', ad: 'Üst güverteye bak' }], gerek: 4,
      odul: { not: 'Vapurun kaptanı inerken Nermin Teyze’ye kızının telefonunu verdi. Teyzen defterine bir yıldız koydu.' } },
    { id: 'm4_yan', ad: 'Herkesin bir mektubu var', yan: true, alt: 'Bir zarf, bir telefon, bir liste. Pazartesi herkes bir şey taşıyor.',
      adimlar: [{ id: 'kahve', ad: 'Toprak’ın kahvesine karar ver' }, { id: 'bora', ad: 'Bora’nın telefonuna karar ver' }, { id: 'suphe', ad: 'Teyzenin listesine bir şey yaz' },
        { id: 'pusula', ad: 'Deniz’in pusulasını bul' }, { id: 'yuva', ad: 'Yuvanın karesine karar ver' }], gerek: 3,
      odul: { not: 'Deniz akşam dokuzda bir peçete fotoğrafı yolladı. Bu sefer kayık değil, pusula çizmiş. İğnesi sana dönük.' } }],
  nodes: {
    p4soguk: { set: 'iskele', mood: G, soguk: true, lines: [
      [N, 'Sabah on bir. Bir ada iskelesi, martılar, bisiklet zilleri.'],
      [N, 'Beyaz ceketli bir adamın elinde bir tabela. Altın harflerle “Balayı Çifti.” Altında senin adın.'],
      [N, 'Tahta iskeleden açık yeşil, dantel kenarlı bir şemsiye iniyor.'],
      [N, 'Bundan önce bir pazartesi sabahı var. Altıyı kırk geçe, üç kısa vuruş.']],
      next: 'p0' },

    p0: { set: 'apartman', bolum: 'Bölüm 4 · Ada Vapuru', on: ['nermin'], lines: [
      [N, 'Pazartesi sabahı, altıyı kırk geçe kapın çalıyor. Bugün Madde 3’ün günü: Deniz’le olgun ve medeni ayrılık.'],
      [N, 'Dün düğündü. Yüzükleri bir martı kaptı, nikâh yüzüksüz kıyıldı. Gece de aile grubuna bilinmeyen bir numaradan gizli bir fotoğraf düştü.'],
      [N, 'Kapı üç kere çalıyor, kısa kısa, mors alfabesi gibi. Bu apartmanda kapıyı böyle çalan biri yok. Çünkü o kişi bu apartmanda oturmuyor.'],
      [N, 'Deliğe bakıyorsun: yalnızca bir topuz. Sahibi deliğe fazla yakın, belki içinden bakmaya çalışıyor.'],
      [N, 'Açıyorsun. Nermin Teyze eşikte: bir elinde simit poşeti, öbüründe çiçek desenli tekerlekli bir valiz. Valiz senin değil ama etiketinde senin adın var.'],
      ['nermin', 'Günaydın yavrum. Uyandırmadım değil mi? Uyandırdım. Olsun. Vapur dokuzda. Kabataş. Simitler sıcak, çay sende.'],
      [N, 'Seni beklemeden içeri giriyor. Mutfağın yerini biliyor; hiç gelmediği hâlde biliyor.'],
      [N, 'Kapının önüne attığın ayakkabıları hizalıyor, çaydanlığı ocağa koyuyor. Ev artık onun komutasında.'],
      ['nermin', 'Pasta güzel olmuştu, değil mi? Martı onu da yiyecekti. Görmedim sanma. Kremasına bir kere gagasını değdirdi. Ben her şeyi görürüm.'],
      [N, 'Avucunda kınadan soluk bir gölge kalmış. Deniz’in küçük dairesi bu sabah pusula izi gibi.', 'kina_deniz'],
      [N, 'Avucunda Toprak’ın ufuk çizgisi iyice solmuş ama hâlâ orada.', 'kina_toprak'],
      ['nermin', 'Valizi ben hazırladım. Dün gece. Ezgi’nin anahtarıyla. Korkma, çekmecelerini karıştırmadım. Sadece iç çamaşırlarını katladım. Kötü katlamışsın.'],
      [N, 'Valizi açıyor: iki mayo, bir hasır şapka, üç aşk romanı ve yakasında etiketi sallanan beyaz keten bir gömlek.'],
      [N, 'Romanlardan birinde ayraç var: düğünün oturma planından kesilmiş bir şerit. Üstünde iki isim. Seninki ve Deniz’inki.'],
      ['nermin', 'O gömleği ben aldım. Adada herkes beyaz giyer. Fotoğrafta güzel durur. Toprak oğlum da öyle dedi.'],
      [N, 'Çaydanlık ötüyor. Teyzen iki bardak çıkarıyor, birine şeker atmıyor, öbürüne iki tane. Seninkinin hangisi olduğunu biliyor tabii.'],
      ['nermin', 'Bak yavrum. Ben dün gece mikrofonda bir saat sustum. Kırk yılın en uzun saatiydi. Şimdi yeniden konuşuyorum ve sözümü kesme.'],
      ['nermin', 'Sözleşmenizi okudum. Bütün aile okudu. Perdede. Bugün bitiyor. Biliyorum. Ama ben yenisini yazdım.'],
      [N, 'Çantasından bir düğün peçetesi çıkarıyor. Süslü el yazısıyla tek satır: “Madde 1: Balayına herkes gidiyor.” İmza yeri yok. Teyzen imza istemez, tebliğ eder.'],
      [N, 'Ne alaka, balayı gelinle damadın değil mi? Teyzene göre değil. Kapının önünde valiz duruyor. Ne diyorsun?']],
      ipucu: 'Teyzen sana sormadan valiz hazırladı. Ona ne kadar direnirsen, o kadar inatla çeker.',
      choices: [
        { t: 'Valizi kapat: “Simitler soğumasın teyze. Gidiyoruz.”', to: 'p1', set: 'valiz_teyze', adim: 'm4_ada.valiz', guven: { nermin: +1 }, toast: 'Nermin Teyze ellerini çırptı.' },
        { t: '“Gelmiyorum teyze. Bugün ayrılık günü. Evde ağlayacağım.”', to: 'p1', set: 'gelmiyorum', adim: 'm4_ada.valiz', guven: { nermin: -1 } },
        { t: 'Telefonu al, Ezgi’yi ara: “Bunu biliyor muydun?”', to: 'p1', set: 'ezgi_aradi', adim: 'm4_ada.valiz', toast: 'Ezgi telefonu ilk çalışta açtı.' }] },

    p1: { set: 'apartman', on: ['nermin'], lines: [
      [N, 'Valizin fermuarını çekiyorsun. Teyzen bir simidi ikiye bölüp yarısını sana uzatıyor: “Yarım simit. Bu aile için şanslı sayı.” Simidin susamları parkeye dökülüyor.', 'valiz_teyze'],
      [N, 'Teyzen çay bardağını bırakıyor. “Ağlayacaksan vapurda ağla” diyor, “deniz kenarında ağlamak daha ucuz. Gözyaşı tuzlu, deniz tuzlu, kimse fark etmez.” Valizi kapının önüne çekiyor.', 'gelmiyorum'],
      [N, 'Ezgi ilk çalışta açıyor, uykulu ve öfkeli. “Biliyordum. Dün gece öğrendim. Annem balayı otelimizin yan odasını kendine tutmuş. Yan odayı! Duvar ortak!” Arkada Bora’nın horultusu.', 'ezgi_aradi'],
      [N, 'Teyzen telefonu senin elinden nazikçe alıp kulağına götürüyor. “Kızım, duvar ortaksa kulak da ortak” diyor ve kapatıyor; sonra telefonu ekranı aşağı bakacak şekilde masaya koyuyor.', 'ezgi_aradi'],
      [N, 'Telefon masada bir kez daha titriyor; Ezgi. Teyzen bakmıyor bile: “Balayına gidiyor diye beni engelleyecek değil ya. Engellemeyi ben öğrettim ona. Ben engellenmem.”', 'ezgi_aradi'],
      [N, 'Karşı balkonda bir kadın halı silkeliyor, çatının kenarında bir martı sana bakıyor. Gözünü kaçırıyorsun. Dün geceden beri martılarla göz göze gelmek istemiyorsun.'],
      [N, 'Teyzen telefonunu çıkarıp ekranı sana çeviriyor: aile grubu, gece yarısından beri üç yüz kırk mesaj, hepsi aynı fotoğrafın altında.'],
      [N, 'Nikâh masası, pervazda martı, senin elinde kalem. Fotoğraf ne bir misafirin ne de Toprak’ın durduğu yerden çekilmiş; salonun sol köşesinden, perdelerin arasından.', 'sahit'],
      [N, 'Masa 7, pervazda martı; sen nikâh masasına, Deniz’e bakıyorsun. Fotoğraf ne bir misafirin ne de Toprak’ın durduğu yerden çekilmiş; salonun sol köşesinden, perdelerin arasından.', 'ceren_sahit'],
      ['nermin', 'Bunu kim attı, biliyor musun? Ben de bilmiyorum. Kırk yıldır bu grubu ben yönetiyorum. Herkesi ben ekledim. Bu numarayı ben eklemedim.'],
      [N, 'Grubun üyeleri: iki yüz on dört isim. Halalar, dayılar, komşular, nişandaki börek garsonu. En altta adı olmayan bir numara, profil fotoğrafı martı.'],
      [N, 'Martı yakından çekilmiş: sarı göz, gri tüy, gagada kırmızı benek. Bu kadar yakın çekmek için ya çok sabırlı olacaksın ya elinde simit olacak.'],
      ['nermin', 'Bak, bu martı bizim martı mı? Bütün martılar birbirine benzer derler. Benzemez. Annem hepsini ayırt ederdi. Ben de ederim. Bu o değil. Bu daha genç.'],
      ['nermin', 'Onu kim ekledi diye baktım. Grup bilgisi diyor ki, kendisi katılmış. Davet bağlantısıyla. O bağlantıyı da ben düğün davetiyesinin arkasına bastırdım. Yani iki yüz kişi.'],
      [N, 'Teyzen fotoğrafı büyütüyor ve parmaklarının arasında önce senin yüzün, sonra Deniz’in eli, sonra martının sarı gözü büyüyor. Fotoğraf iyi, çok iyi; birisi doğru anı sabırla beklemiş.'],
      [N, 'Altındaki tek cümle hâlâ orada: “Pazartesi görüşürüz.” Sonra bu sabah altıyı on geçe bir mesaj daha gelmiş: “Dokuz vapuru. Arka taraf.”'],
      ['nermin', 'Biri benim işimi yapıyor yavrum. Benden iyi yapıyor. Bunu kabul edemem. Bu fotoğrafçıyı bulacağız.'],
      [N, 'Teyzenin sesi ilk kez biraz titriyor; kızgınlıktan değil. Bir yarışma jürisinin, sahnede kendinden daha iyi bir yarışmacı gördüğündeki titremesi bu. Sen ne yapacaksın?']],
      ipucu: 'Bu fotoğrafların sahibi yakında. Onu aramaya karar verirsen, her karede bir iz göreceksin.',
      choices: [
        { t: '“Bulacağım teyze. Kim olduğunu ben bulacağım.”', to: 'p2', set: 'iz_sur', adim: 'm4_ada.iz', guven: { nermin: +1 } },
        { t: 'Teyzenin gözlerinin içine bak: “Sen olmayasın teyze?”', to: 'p2', set: 'teyze_suphe', adim: 'm4_ada.iz', toast: 'Nermin Teyze bir an konuşamadı.' },
        { t: '“Kim çekiyorsa iyi çekiyor. Bırak çeksin.”', to: 'p2', set: 'foto_guzel', adim: 'm4_ada.iz', guven: { toprak: +1 } }] },

    p2: { set: 'iskele', mood: G, on: ['deniz', 'ezgi', 'bora'], lines: [
      [N, 'Teyzen sana uzun uzun bakıp çantasından defteri çıkarıyor ve yeni bir sayfa açıyor. Başına tek kelime yazıyor, “Fotoğrafçı”, altına da senin adını: “Dedektifimiz.”', 'iz_sur'],
      [N, 'Teyzen önce kızarıyor, sonra çay bardağı elinde gülmeye başlıyor. “Ben olsam imzamı atardım yavrum. Ben hiçbir şeyi isimsiz yapmam. Hem bu kadar iyi fotoğraf çekemem; elim titrer.”', 'teyze_suphe'],
      [N, 'Teyzen kaşlarını kaldırıyor: “Senin gibiler hep böyle der. Fotoğraf iyiyse sahibine bakmazlar; sonra bir gün o fotoğrafların hepsi bir perdeye yansır.” Kına gecesini hatırlatıyor ve haklı.', 'foto_guzel'],
      [N, 'Taksi kapının önünde. Teyzen ön koltuğa oturup şoföre yolu anlatmaya başlıyor; şoför yolu bildiğini söylemekten vazgeçiyor.']],
      next: 'm4ezgi' },

    // Mini oyun (sohbet): taksiden Ezgi yazıyor.
    m4ezgi: { set: 'sokak', mood: G, on: [], lines: [
      [N, 'Arka koltukta valiz dizinde. Telefonun titriyor: Ezgi. Kabataş’a giden öbür taksiden.']],
      ipucu: 'Ezgi bir şey seziyor ama soramıyor. Ona ne dersen, vapurda Bora’ya öyle bakacak.',
      oyun: { tur: 'sohbet', kim: 'ezgi', soru: 'Ezgi yazıyor.', akis: [
        ['ezgi', 'annem seni de mi topladı'],
        ['ezgi', 'bana gece yarısı “balayı herkesin” yazdı. ünlem yok. ünlemsiz annem tehlikeli'],
        { secenek: [
          { t: 'Valizimi bile hazırlamış.', y: 1, cevap: [['ezgi', 'iç çamaşırlarını katlamıştır. kötü katlamışsın demiştir']] },
          { t: 'Gelmiyorum Ezgi.', y: 0, cevap: [['ezgi', 'geliyorsun. konumunu görüyorum. taksidesin']] },
          { t: 'Senin balayın, sen bilirsin.', y: -1, cevap: [['ezgi', 'benim balayım değil artık. aile toplantısı']] }] },
        ['ezgi', 'bir şey soracağım. bora bu sabah üç kere telefonunu kapattı. sen bir şey biliyor musun'],
        { secenek: [
          { t: 'Bilmiyorum. Ama ona sor.', y: 1, sonuc: 'sor', cevap: [['ezgi', 'soracağım. adada. aynanın karşısında']] },
          { t: 'Pazartesi herkesin bir mektubu var Ezgi.', y: 0, sonuc: 'mektup', cevap: [['ezgi', 'bu ne demek. kuzenim beni bilmeceyle mi avutuyor']] },
          { t: 'Balayında telefona kim bakar?', y: -1, sonuc: 'saka', cevap: [['ezgi', 'haklısın. bakmam. bakmıyorum. şu an bakıyorum ama']] }] },
        ['ezgi', 'kabataşta görüşürüz. şapkamı tanırsın. kocaman']],
        sonucMetni: { sor: 'Ezgi bir şapka emojisi atıyor. Sonra bir tane daha, daha büyük olsun diye.', mektup: 'Ezgi üç nokta yazıyor, siliyor, yine yazıyor.', saka: 'Ezgi “haha” yazıyor. Tek “ha” eksik.' } },
      choices: [
        { t: 'Ezgi’ye Bora’yla konuşmasını söyledin.', to: 'm4ezgi_iyi', sonuc: 'sor', set: 'm4_ezgi_sor', adim: 'm4_ada.ezgi' },
        { t: 'Ezgi’ye bir bilmece bıraktın.', to: 'm4ezgi_iyi', sonuc: 'mektup', set: 'm4_ezgi_mektup', adim: 'm4_ada.ezgi' },
        { t: 'Ezgi’nin sorusunu geçiştirdin.', to: 'm4ezgi_kotu', set: 'm4_ezgi_saka' }] },

    m4ezgi_iyi: { set: 'sokak', mood: G, on: ['nermin'], lines: [
      [N, 'Teyzen dikiz aynasından sana bakıyor. Arka koltukta telefona eğilmiş bir yeğen, ön koltukta her şeyi gören bir teyze.'],
      ['nermin', 'Ezgi mi? Yazışıyorsunuz. Ben karışmam. Ne yazdı? Söyleme. Söyle.']],
      next: 'p2k' },

    m4ezgi_kotu: { set: 'sokak', mood: G, on: ['nermin'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Teyzen dikiz aynasından bakıyor, bir şey görmemiş gibi yapıyor.'],
      ['nermin', 'Kızım sana bir şey sordu, sen güldün. Biliyorum. Annesiyim. Güldüğün sesi buradan duydum.']],
      next: 'p2k' },

    p2k: { set: 'iskele', mood: G, on: ['deniz', 'ezgi', 'bora'], lines: [
      [N, 'Dokuza on var, Kabataş. Turnikelerde kuyruk, kâğıt bardaklarda buhar, simitçide kırk simit. Martılar saçakta sıraya girmiş; onların da bileti var sanki.'],
      [N, 'Beyaz, eski, bacası siyah ada vapuru iskeleye yanaşmış; halatlar gerilip gevşiyor. Bir görevli tahta iskeleyi yerine itiyor ve tahta iskelenin taşına çarpıp ses veriyor.'],
      [N, 'Ezgi ile Bora kuyruğun başında. Ezgi’de hasır şapka, kocaman güneş gözlüğü. Bora iki valiz taşıyor: biri Ezgi’nin, öbürü de Ezgi’nin.'],
      [N, 'Ezgi’nin parmağında dün gecenin peçete yüzüğü duruyor; bir gecede yumuşamış, kenarları tüylenmiş, ama çıkarmamış.'],
      [N, 'Nermin Teyze turnikelerin önünde, elinde yelpaze gibi açtığı biletlerle duruyor ve her gelene biletini kendi eliyle veriyor. Bir öğretmenin karne dağıtışı gibi; biraz gururlu, biraz tehditkâr.'],
      [N, 'Seninkini uzatıyor; biletin üstünde teyzenin el yazısıyla “Şahit” yazıyor, altında senin adın. Teyzen biletleri nikâhtan önce bastırmış; masanın öbür ucuna kimin oturacağını o zamandan bilmiş.', 'sahit'],
      [N, 'Seninkini uzatıyor. Biletin üstünde teyzenin yazısıyla “Şahit” ve senin adın. Teyzen biletleri nikâhtan önce bastırmış; geri adım atmayı sevmez.', 'ceren_sahit'],
      ['ezgi', 'Balayım bu. Benim balayım. Annem yan odada, kuzenim karşı odada, sağdıç bilmem nerede, fotoğrafçı lobide. Bu bir balayı değil, bir aile toplantısı.'],
      ['bora', 'Güzel tarafından bak sevgilim. Bir şey kaybolursa arayacak çok kişi var.'],
      [N, 'Bora’nın telefonu titriyor. Bakıyor, kapatıyor, cebine koyuyor, bir dakika sonra yine çıkarıyor. Ezgi görüyor, bir şey demiyor, şapkasının kenarını aşağı çekiyor.'],
      ['ezgi', 'Gördün mü? Dördüncü. Sor dedin. Soracağım. Adada.', 'm4_ezgi_sor'],
      ['ezgi', 'Herkesin bir mektubu varmış. Kuzenim bilmece soruyor, kocam telefon kapatıyor. Balayı işte.', 'm4_ezgi_mektup'],
      ['ezgi', 'Balayında telefona kim bakar demiştin. Kocam bakıyor. Bak.', 'm4_ezgi_saka'],
      [N, 'Kalabalıktan bir haritacı çıkıyor: mavi keten gömlek, sırt çantası, elinde katlı bir harita. Çorapları yine yeşil, ayakkabısının biri dünden beri ıslak, her adımda gıcırdıyor.'],
      [N, 'Kulağının arkasına bir kurşun kalem sıkıştırmış, gömleğinin cebinden otelden, kafeden, bir yerlerden toplanmış bir peçete destesinin köşesi görünüyor. Deniz artık yanında peçete taşımadan hiçbir yere gitmiyor.'],
      [N, 'Seni görünce adımları yavaşlıyor ve haritayı katlıyor; yanlış katlıyor, bir daha katlıyor.'],
      [N, 'Yanına gelip aranızda bir aydır hep bıraktığı o bir adımlık mesafeyi bırakıyor; bugün o mesafeyi ölçüyor gibi. Ayakkabısının ucuyla iskelenin taşındaki bir çizgiye dokunuyor.'],
      ['deniz', 'Günaydın. Pazartesi. Biliyorum. Ben de biliyorum.'],
      ['deniz', 'Dün gece söylediğin şeyi düşündüm. Bitmedim demiştin. Bütün gece bunu düşündüm. Bir haritacı için kötü bir cümle; nerede bittiğini bilmediğin bir sınır.', 'acik_soz'],
      ['deniz', 'Cezai şart. Bir dans. Bütün gece ödemeyi düşündüm. Islak ayakkabıyla değil ama.', 'saka'],
      ['deniz', 'Sonra konuşuruz demiştin. Sonra oldu. Bugün pazartesi.', 'sonra'],
      [N, 'Sırt çantasının ön gözünden beyaz, düz bir zarf çıkarıyor; üstünde haritacı harfleriyle tek kelime: “Ayrılık.” Zarfın kenarı ıslak, bir köşesinden peçete dokusu görünüyor.'],
      ['deniz', 'Madde 3. Olgun ve medeni bir ayrılık. Bir konuşma hazırladım. Kartlara yazmadım, mektuba yazdım. Kart kaybolur. Mektup... o da kaybolur aslında. Ama zarfın içinde daha zor kaybolur.'],
      [N, 'Zarfı uzatıyor ve ellerinin titremediğini görüyorsun; titremesin diye bütün gücüyle tutuyor. Simitçi “Taze simit” diye bağırıyor, martılardan biri saçaktan iniyor; zarfla ne yapacaksın?']],
      ipucu: 'Bu zarfın içinde bir ayrılık var. Ne zaman açtığın, nasıl okuyacağını değiştirecek.',
      choices: [
        { t: 'Zarfı hemen aç ve oku', to: 'p2b', set: 'mektup_ac', adim: 'm4_ada.mektup', guven: { deniz: +1 } },
        { t: 'Zarfı cebine koy: “Vapurda. Güvertede. Düzgünce.”', to: 'p2b', set: 'mektup_vapur', adim: 'm4_ada.mektup', toast: 'Deniz başını salladı. Bir kez.' },
        { t: 'Zarfı açmadan geri ver: “Bunu ağzından duymak istiyorum.”', to: 'p2b', set: 'mektup_geri', adim: 'm4_ada.mektup', guven: { deniz: +1 } }] },

    p2b: { set: 'iskele', mood: G, on: ['deniz', 'toprak', 'saadet'], lines: [
      [N, 'Zarfı açıyorsun. Bir kâğıt, bir peçete. Kâğıtta tek satır: “Olgun ve medeni bir ayrılık için önce olgun ve medeni bir buluşma gerekir. Bu bizde hiç olmadı.” Peçetede yarım katlanmış bir kayık.', 'mektup_ac'],
      [N, 'Deniz kâğıdı senin elinden, ters tarafından okuyor. “Daha uzundu” diyor, “gece üçte kısalttım. Gerisini kayığa sığdıramadım.”', 'mektup_ac'],
      [N, 'Zarfı ceketinin iç cebine koyuyorsun. Deniz zarfın girdiği cebe, sonra kendi göğüs cebine bakıyor; ikinizin de iç cebinde artık bir kâğıt var, biri yazılmış, biri okunmamış.', 'mektup_vapur'],
      [N, 'Zarfı geri uzatıyorsun. Deniz bir an zarfa, bir an sana bakıp zarfı ikiye katlıyor ve arka cebine sokuyor: “Ağzımdan. Ağzım kartsız çalışmaz ama; denerim.”', 'mektup_geri'],
      [N, 'Turnikelerin öbür yanından bir deklanşör sesi geliyor, sonra bir tane daha. İskelede deklanşör sesi duyunca artık refleks olarak başını çeviriyorsun.'],
      [N, 'Toprak; fötr başında, iki makine boynunda, sırtında bir çanta, bir elinde kapaklarından buhar çıkan iki kâğıt bardak kahve. Kahvenin kokusu simit kokusunu ikiye bölüyor.'],
      [N, 'Gözlerinin altı hâlâ mor, ama gömleği bu sefer ütülü. Yakasında iskelenin rüzgârıyla kıpırdayan bir kolonya kokusu var: limon.'],
      [N, 'Sırt çantasının yan cebinde on iki film kutusu. Bir haftalık balayına on iki rulo. Toprak bir şeyi kaçırmaktan korkan biri gibi hazırlanmış.'],
      ['toprak', 'Günaydın. Teyzen beni balayı fotoğrafçısı olarak tuttu. Ücretini peşin ödedi. Bir de not iliştirdi. Okumayacağım. Tahmin edebiliyorsun.'],
      ['toprak', 'Pazartesi. Sözleşmenin bittiği gün. Kahve sözünün de başladığı gün. Ben iki kahve aldım. Biri sade, biri sütlü. Hangisini içtiğini bilmiyorum. Kahve içerken seni hiç görmedim.', 'kahve_sozu'],
      ['toprak', 'Belki demiştin. Belki için iki kahve aldım. Biri sade, biri sütlü. Belki ikisi de değil.', 'belki'],
      ['toprak', 'Kahvenin biri benim için. Öbürü fazladan aldım. Fazla olan iyi, demiş biri dün gece. Bir masa daha kurulur.', '!kahve_sozu'],
      [N, 'Ceketinin göğüs cebinden bir zarfın köşesi görünüyor; kına gecesinin fotoğrafı. Albüme koymamış, yanında taşıyor.', 'foto_geri'],
      [N, 'Cüzdanında taşıdığın fotoğraf aklına geliyor; gümüşün içinde iki yüz, aynı anda. Toprak cüzdanına bakıyor ve bildiğini belli etmiyor.', 'foto_cuzdan'],
      [N, 'Deniz kahveye, sonra kahvesiz kendi eline bakıyor. Haritasını açıp çok önemli bir şey arar gibi yapıyor; harita ters, ama bunu söyleyecek kadar zalim değilsin.'],
      [N, 'Tam o sırada kalabalığın arasından gümüş saçlı, ufak tefek bir kadın beliriyor; boynunda zincirli gözlük, kolunda ağzından bir deste peçete taşan örgü bir çanta.'],
      [N, 'Saadet Hanım, Deniz’in annesi. Teyzenin biletlerinde onun adı yoktu, ama elinde bir vapur jetonu var ve gülümsüyor.'],
      ['saadet', 'Ben de geliyorum. Kimse beni davet etmedi, ben de kimseye sormadım. Elli sekiz yıldır bu şehirdeyim, adaya bir kere bile gitmedim. Bir balayı bahane.'],
      ['deniz', 'Anne. Bu Ezgi’nin balayı.'],
      ['saadet', 'Biliyorum oğlum. Ben de Ezgi’nin balayına gidiyorum. Kuğuları da getirdim. Otelin peçeteleri beyaz değilse ne yapacağız?'],
      [N, 'Toprak’ın elindeki iki kahve hâlâ havada. Saadet Hanım önce bardaklara, sonra sana, sonra oğluna bakıyor, gözlüğünü takıp çıkarıyor; Toprak bardağın birini sana uzatıyor. Alacak mısın?']],
      ipucu: 'Bir kahve bazen bir sözün ilk yudumudur. Bazen de yalnızca bir kahve. İskelede herkes elinin nereye gittiğine bakıyor.',
      choices: [
        { t: 'Kahveyi al: “Sade. Hep sadeydi.”', to: 'p3', set: 'kahve_iskele', adim: 'm4_yan.kahve', guven: { toprak: +1 } },
        { t: '“Sözüm duruyor. Ama bu kahve değil, Toprak. Karada içeceğiz.”', to: 'p3', set: 'kahve_sonra', adim: 'm4_yan.kahve', guven: { deniz: +1 } },
        { t: 'Kahveyi Saadet Hanım’a uzat: “Size, Saadet Hanım. Vapurda üşümeyin.”', to: 'p3', set: 'kahve_saadet', adim: 'm4_yan.kahve', guven: { nermin: +1 }, toast: 'Saadet Hanım gözlüğünü taktı.' }] },

    p3: { set: 'vapur', on: ['nermin', 'saadet'], lines: [
      [N, 'Bardağı alıyorsun; sade. Toprak dudağının kenarıyla gülüp kendi bardağını seninkine hafifçe değdiriyor; karton bardaklar ses çıkarmıyor, ama ikiniz de sesi duymuş gibi yapıyorsunuz.', 'kahve_iskele'],
      [N, 'Toprak bardağı geri çekmiyor, kendi kahvesinin yanında, iki bardak birden tutuyor. “Karada” diyor, “not ettim. Karada ve sade.” Deniz haritasını düz tutmaya başlıyor.', 'kahve_sonra'],
      [N, 'Saadet Hanım bardağı iki eliyle alıyor. Toprak şaşırıp şapkasını kaldırıyor. Saadet Hanım kahveyi kokluyor: “Sade. Kimin için alındıysa, iyi bir insan.”', 'kahve_saadet'],
      [N, 'Ama önce turnike. Kuyruk ilerliyor, Deniz ceplerini yokluyor.']],
      next: 'm4kanit' },

    // Mini oyun (kanıt): turnikede Deniz’in bileti yok. Teyzenin yedek bileti her yolda çantada.
    m4kanit: { set: 'iskele', mood: G, on: ['deniz', 'nermin'], lines: [
      [N, 'Görevli kolunu turnikenin önüne uzatıyor, tam Deniz’in göğsüne. “Bilet, beyefendi.”'],
      ['deniz', 'Bilet. Vardı. Cebimdeydi. Cebim de vardı.'],
      [N, 'Deniz bütün ceplerini tek tek yokluyor: harita, iki kalem, bir deste peçete. Bilet yok. Vapur düdük çalıyor.'],
      ['nermin', 'Ben karışmam. Ama vapur kalkıyor.'],
      [N, 'Görevli sana dönüyor. “Bu bey sizinle mi? Kanıtlayın.”']],
      ipucu: 'Teyzen bir oturma planını hiçbir zaman tek nüsha yapmaz. Bilet de bir plandır.',
      oyun: { tur: 'kanit', soru: 'Görevliye ne gösteriyorsun?', esyalar: [
        { id: 'canta', ad: 'Teyzenin rugan çantası', t: 'Teyzen bu çantadan her şeyi çıkarır: kolonya, defter, simit, yedek.', sonuc: 'dogru', tepki: 'Çantayı açıyorsun, teyzen itiraz etmiyor. En dipte bir bilet: “Deniz. Sıra 7. Yedek.” Teyzen omuz silkiyor: “Ben her şeyin yedeğini bastırırım.”' },
        { id: 'harita', ad: 'Deniz’in haritası', t: 'Katlı, yanlış katlı. Üstünde adalar kalemle işaretli.', sonuc: 'komik', tepki: 'Haritayı görevlinin önüne açıyorsun. Görevli bakıyor: “Bu ada vapuru beyefendi, Ege seferi değil.”' },
        { id: 'zarf', if: 'mektup_vapur', ad: 'Ayrılık zarfı', t: 'Cebinde. Üstünde haritacı harfleriyle tek kelime: Ayrılık.', sonuc: 'yanlis', tepki: 'Görevli zarfı okuyor. “Ayrılık” diyor. “Ayrılanlar ayrı vapura binsin.”' },
        { id: 'kart', ad: 'Dişçinin kartviziti', t: 'Nişandan beri cüzdanında. “Gülüşünüz kaç puan?”', sonuc: 'yanlis', tepki: 'Görevli kartvizite bakıyor. “Dişçiyle işim yok” diyor. Sonra emin olmak için ağzını kapatıyor.' }],
        sonucMetni: { dogru: 'Turnike dönüyor. Deniz yedek bileti göğüs cebine, peçetenin yanına koyuyor.', yanlis: 'Görevli kolunu indirmiyor. Arkadaki kuyruk homurdanıyor.', komik: 'Kuyruk gülüyor. Görevli gülmüyor.' } },
      choices: [
        { t: 'Deniz bu sefer vapura bindi.', to: 'm4kanit_iyi', sonuc: 'dogru', set: 'm4_deniz_bindi', adim: 'm4_ada.bilet' },
        { t: 'Deniz turnikenin üstünden atladı.', to: 'm4kanit_kotu', set: 'm4_deniz_atladi' }] },

    m4kanit_iyi: { set: 'iskele', mood: G, on: ['deniz', 'nermin'], lines: [
      [N, 'Deniz turnikeden geçip dönüyor, sana bakıyor. Sonra teyzene.'],
      ['deniz', 'Teşekkür ederim Nermin Teyze.'],
      ['nermin', 'Bana değil yavrum. Çantama.']],
      next: 'p3v' },

    m4kanit_kotu: { set: 'iskele', mood: G, on: ['deniz', 'nermin'], lines: [
      [N, 'Vapur ikinci kez düdük çalıyor. Deniz turnikenin üstünden atlıyor; ıslak ayakkabısı gıcırdıyor, görevli arkasından bağırıyor.'],
      ['nermin', 'Yedeği vardı. Çantamdaydı. Sorsaydınız.'],
      ['deniz', 'Sormadık. Kurallar kurallardır. Bu kural değildi.']],
      next: 'p3v' },

    p3v: { set: 'vapur', on: ['nermin', 'saadet'], lines: [
      [N, 'Vapurun salonu ahşap ve pirinç. Uzun sıralar, çay tepsili garson, camlarda buğu. Motorun gürültüsü ayaklarının altında kalp gibi atıyor.'],
      [N, 'Sıraların üstünde, süslü el yazısıyla isimler yazılmış küçük kâğıt kartlar var. Bir vapurda, sabah dokuzda, bir oturma planı; teyzen kara, deniz, hava fark etmeksizin masa kurar.'],
      [N, 'Pencerenin yanındaki sıranın başına bantla bir kart tutturulmuş: “Sıra 7.” Altında dört isim var: seninki, Deniz’inki, Toprak’ınki ve ortada, ikinizin arasında, Nermin Teyze’ninki.'],
      ['nermin', 'Vapur benim değil, biliyorum. Kaptana söyledim. Çok anlayışlı bir adam. Kızı bekârmış. Defterime yazdım.'],
      [N, 'Teyzen sıranın ortasına oturup rugan çantayı kucağına alıyor. Bir sağına, bir soluna bakıyor; bir masanın başına oturan bir başhakem gibi.'],
      ['nermin', 'Gelin ile damat Sıra 8’de. Arkamızda. Göreyim onları. Balayının ilk saatleri önemlidir. Sonrası alışkanlık.'],
      [N, 'Saadet Hanım’ın kartı yok ve umursamıyor. Karşı sıraya, pencerenin dibine oturup örgü çantasından peçeteleri çıkarıyor ve dizinin üstünde katlamaya başlıyor.'],
      [N, 'Parmakları hızlı ve sakin: bir peçete, üç kat, bir boyun. Her kuğudan sonra başını kaldırıp vapuru süzüyor: kim nerede, kim kime bakıyor. Sonra yeni peçete.'],
      [N, 'Telefonu çantasının yanında: kapaklı, kalemlik kadar kalın, eski bir telefon. Saadet Hanım ona hiç bakmıyor.'],
      [N, 'Vapur iskeleden ayrılıyor ve martılar havalanıp peşine takılıyor. Bir çocuk pencereden simit atıyor; Saadet Hanım başını kaldırmadan “Atma yavrum, alışırlar” diyor.'],
      [N, 'Pencerenin ardında Kabataş küçülüyor: saat kulesi, Beşiktaş, dün gece düğünün yapıldığı sahil. Gazinonun çatısı da orada bir yerde.'],
      [N, 'Teyzen herkesin avucuna kolonya döküyor: limon. Toprak kendi kolonyasının kokusunu tanıyıp kaşlarını kaldırıyor. Teyzen göz kırpıyor; aynı markayı bilerek almış.'],
      [N, 'Teyzenin planı gereği Deniz Toprak’ın yanında. İkisi aynı anda bacak bacak üstüne atıp aynı anda indiriyor, aynı anda bakışlarını kaçırıyor. Senkronize yüzme gibi, ama gergin.'],
      [N, 'Garson çay tepsisini önünüze uzatıyor. Teyzen dört çay alıp birine iki şeker atıyor ve sana veriyor; seninkinin hangisi olduğunu vapurda da biliyor.'],
      ['nermin', 'Yavrum, bir şey söyleyeceğim. Bugün ayrılacaksınız, biliyorum. Ayrılın. Ben karışmam. Ama vapurda ayrılırsanız adada barışırsınız. Adanın havası böyle. Bakın, uyardım.'],
      [N, 'Karşı sıradaki Saadet Hanım yarım bir kuğu elinde, sana bakıp başıyla yanındaki boş yeri gösteriyor. Teyzen de bunu görüyor ve dudağının kenarı kasılıyor.'],
      [N, 'Sıra 7’nin sonundaki boş köşede ise Toprak, makinesini dizine koymuş, kahvesini bitirmiş, sana yer açmış; teyzenin ortadaki yeri sabit. Sen nereye oturacaksın?']],
      ipucu: 'Vapurda herkesin bir yeri var. Plana uymazsan teyzen fark eder; uyarsan başka biri fark eder.',
      choices: [
        { t: 'Saadet Hanım’ın yanına geç, bir peçete al', to: 'p3b', set: 'saadet_sohbet', guven: { deniz: +1 } },
        { t: 'Saadet Hanım’a fotoğrafları sor: “Siz düğünde fotoğraf çektiniz mi?”', to: 'p3b', set: 'saadet_foto', toast: 'Saadet Hanım güldü.' },
        { t: 'Kartını Toprak’ın yanına taşı', to: 'p3b', set: 'sira_degis', guven: { toprak: +1, nermin: -1 }, toast: 'Nermin Teyze kartın yerini ezberledi.' }] },

    p3b: { set: 'vapur', on: ['saadet', 'ezgi', 'bora'], lines: [
      [N, 'Saadet Hanım’ın yanına oturuyorsun ve sana bir peçete uzatıyor: “Kuğuyu hatırlıyor musun?” Hatırlıyorsun; ikinci denemen bu sefer bir ördeğe değil, kaza geçirmiş bir kuğuya benziyor. İlerleme.', 'saadet_sohbet'],
      [N, '“Deniz yedi yaşında bu vapurla adaya gidecekti. Okul gezisi. Biletini kaybetti, vapur gitti, o iskelede kaldı. Ağlamadı; adaya nasıl yüzülür diye harita çizdi.” Gülüyor: “O gün haritacı oldu.”', 'saadet_sohbet'],
      [N, 'Saadet Hanım’a fotoğrafları soruyorsun. Gözlüğünü burnunun ucuna indirip oğlununki gibi kısa ve burnundan bir gülüşle gülüyor: “Yavrum, benim telefonumla fotoğraf mı çekilir?” Kapaklı telefonu kaldırıp gösteriyor.', 'saadet_foto'],
      [N, '“Ben kuğu katlarım” diyor, “fotoğrafı başkaları çeker. Ama o kare güzeldi; kim çektiyse eli hafifmiş.” Peçeteyi katlamaya devam ediyor ve kuğunun boynu kalkıyor.', 'saadet_foto'],
      [N, 'Kartını Toprak’ın yanına taşıyorsun. Teyzen bir şey demeden defterine yazıyor. Toprak da bir şey demiyor ama makinesini öbür dizine alıp sana yer açıyor.', 'sira_degis'],
      [N, 'Toprak pencereden suya bakıyor: “Vapurda fotoğraf çekmem. Herkes çeker; ben bakarım.” Bir martı pencerenin önünde rüzgârla aynı hızda asılı kalıyor; Toprak ona bakıyor, sen Toprak’a.', 'sira_degis'],
      [N, 'Arkandaki sıradan alçak, sert, yeni evli bir ses yükseliyor.'],
      ['ezgi', 'Kimle konuşuyorsun? Sabahtan beri o telefonla yatıp kalkıyorsun. Balayındayız Bora. Telefonun balayına gelmedi.'],
      ['bora', 'Kimseyle sevgilim. İş. Pazartesi. Bilirsin.'],
      ['ezgi', 'İzindesin. Bir hafta. Müdürün düğünde halay çekti. Senin yerine mendil salladı.'],
      [N, 'Bora cevap vermiyor; telefonunu ters çevirip dizine koyuyor ve ekranın titreşimi kumaşın altından bile görünüyor. Ezgi pencereye dönüyor; şapkasının kenarı suyun yansımasını kesiyor.'],
      [N, 'Ezgi parmağındaki peçete yüzükle oynuyor; kenarından bir lif çekiyor, bir lif daha. Çocukken heyecanlanınca düğme koparırdı; şimdi koparacak düğme yok, peçete yüzük ise ağır tehlike altında.'],
      [N, 'Bora kalkıp lavaboya gidiyor ve telefon dizinden kayıp sıranın altına, ekranı yukarı bakacak şekilde düşüyor. Ezgi görmüyor; pencereye dönük.'],
      [N, 'Ekranda bir şirketten gelen bir bildirim var. Konu satırının ilk iki kelimesi okunuyor: “İş Akdinizin...” Gerisi kesik.', '!bora_sor'],
      [N, 'Ezgi sana dönüyor; gözlüğünün arkasında gözleri kızarmış. “Sen bir şey biliyor musun?” diye fısıldıyor, “kuzenim olarak değil. Şahidim olarak.”', 'sahit'],
      [N, 'Ezgi sana dönüyor; gözlüğünün arkasında gözleri kızarmış. “Sen bir şey biliyor musun?” diye fısıldıyor, “şahidim olmadın. Ama kuzenimsin; bu daha eski.”', 'ceren_sahit'],
      [N, 'Telefon sıranın altında hâlâ titriyor, Bora lavabonun kapısında, bir eli tokmakta. Ne yapacaksın?']],
      ipucu: 'Bir sır üç yoldan açılır: sahibinin ağzından, bir ekrandan ya da hiç açılmaz. Hangisini seçersen, balayı ona göre başlar.',
      choices: [
        { t: 'Lavabonun önünde Bora’yı yakala: “Ezgi’ye söylemediğin ne?”', to: 'p3c', set: 'bora_sor', adim: 'm4_yan.bora', guven: { nermin: +1 } },
        { t: 'Telefonu yerden al ve ekrana bak', to: 'p3c', set: 'telefona_bak', adim: 'm4_yan.bora', toast: 'Bildirimin tamamını okudun.' },
        { t: 'Ezgi’nin elini tut: “Ona güven. Bugün pazartesi; herkesin bir mektubu var.”', to: 'p3c', set: 'ezgiye_guven', adim: 'm4_yan.bora', guven: { deniz: +1 } }] },

    p3c: { set: 'vapur', on: ['nermin', 'saadet'], lines: [
      [N, 'Bora’yı lavabonun kapısında yakalıyorsun, kirpiklerinde su. “Söyleyeceğim. Adada, ilk akşam. Bir ay önce bir peçeteyle bir sağdıcı kurtardın. Şimdi beni kurtar: bir gün bekle.”', 'bora_sor'],
      [N, 'Telefonu alıyorsun ve bildirimin tamamı ekranda: “İş Akdinizin Feshi Hakkında.” Tarih düğünden üç hafta önce; Bora üç haftadır işsiz ve her sabah evden takım elbiseyle çıkıyor.', 'telefona_bak'],
      [N, 'Bora lavabodan dönüp telefonun senin elinde olduğunu görüyor ve bir an ikiniz de kıpırdamıyorsunuz. Sonra Bora telefonu alıp ekranı kapatıyor ve fısıldıyor: “Adada. Kendim. Lütfen.”', 'telefona_bak'],
      [N, 'Ezgi’nin elini tutuyorsun. Ezgi bir şey demiyor ama başını omzuna yaslıyor. Bora döndüğünde ikinizi öyle buluyor, durup bir süre bakıyor, sonra telefonu cebine koyup tamamen kapatıyor.', 'ezgiye_guven'],
      [N, 'Sıra 7’ye dönüyorsun. Nermin Teyze defterini dizinin üstünde açmış; yeni bir sayfanın başında tek kelime var, “Fotoğrafçı”, ve altında bir liste başlamış.'],
      ['nermin', 'Otur yavrum. Bir soruşturma açtım. Düğün fotoğrafı salonun sol köşesinden çekilmiş. Perdelerin arasından. O köşede kim vardı, onu düşünüyorum.'],
      [N, 'Listede üç isim var ve teyzenin kalemi her birinin yanında bir süre duruyor: “Toprak. Mesleği.” “Ceren. Perdeler, gösteri, eski sevgili.” “Dişçi. Her yerde.”'],
      ['nermin', 'Dişçiyi yazdım çünkü dişçi her düğünde her yerdedir. Kınaya bile geldi. Kim çağırdı onu? Ben çağırmadım. Belki kendisi katıldı. Davet bağlantısıyla.'],
      [N, 'Karşı sırada Saadet Hanım bitirdiği kuğunun gagasını düzeltiyor ve başını kaldırmıyor. Ama teyzen “perde” deyince parmakları bir an duruyor; sonra yeniden katlamaya başlıyor.'],
      ['saadet', 'Nermin Hanım, fotoğrafı çekeni neden arıyorsunuz? Güzel bir fotoğraf. Teşekkür etmek için mi?'],
      ['nermin', 'Teşekkür etmek için değil Saadet Hanım. İşe almak için. Ya da kovmak için. Henüz karar vermedim.'],
      [N, 'Saadet Hanım gülümseyip kuğuyu Sıra 7’ye, teyzenin defterinin üstüne bırakıyor: “Bir masa daha kurulur.” Teyzen kuğuyu kaldırıp çantasına koyuyor; atamıyor.'],
      [N, 'Vapur Burgaz’a yanaşıyor. Bir çocuk iskelede martıya el sallıyor. Martı bakmıyor bile.'],
      [N, 'Teyzen kalemi sana uzatıyor. “Sen yaz” diyor, “listenin başına kimi yazacaksın? İlk şüpheli. Benim defterime ilk kez başka biri bir isim yazacak; dikkatli yaz.”', '!defter_yazdi'],
      [N, 'Teyzen kalemi sana uzatıyor. “Sen yaz” diyor, “zaten bir kere yazdın, biliyorum: Plan B, gerek yok. Şimdi listenin başına kimi yazacaksın? İlk şüpheli.”', 'defter_yazdi'],
      [N, 'Kalem elinde, sayfanın başında boş bir satır. Toprak üç sıra ötede makinesini siliyor, Deniz güverte kapısında seni bekliyor; kimin adını yazacaksın?']],
      ipucu: 'Teyzenin defterine yazılan ad kolay silinmez. İlk şüpheliyi seçmek, o kişiye nasıl bakacağını da seçmektir.',
      choices: [
        { t: 'Listenin başına “Toprak” yaz', to: 'p4', set: 'suphe_toprak', adim: 'm4_yan.suphe', guven: { toprak: -1, nermin: +1 } },
        { t: 'Listenin başına “Ceren” yaz', to: 'p4', set: 'suphe_ceren', adim: 'm4_yan.suphe', guven: { nermin: +1 } },
        { t: 'Kalemi geri ver: “Önce delil, sonra isim, teyze.”', to: 'p4', set: 'suphe_yok', adim: 'm4_yan.suphe', guven: { toprak: +1 } }] },

    p4: { set: 'vapur_guverte', mood: G, on: ['deniz'], lines: [
      [N, 'Açık güvertede rüzgâr var. Vapurun kıçında köpüren su beyaz bir yol çiziyor; o yol Kabataş’a kadar uzanıyor ve yavaş yavaş kapanıyor.'],
      [N, 'Martılar güvertenin çevresinde kanatlarını oynatmadan, rüzgârın üstünde asılı duruyor. Biri senin hizana kadar inip yüzüne bakıyor, sonra kayıp gidiyor; o mu? Artık her martıdan şüpheleniyorsun.'],
      [N, 'Deniz korkuluğun dibinde, gömleğinin kolu rüzgârda bir yelken gibi. Elleri korkuluğun demirinde; dün iskelede titremeyen eller bugün yine titriyor.'],
      [N, 'Yanına geliyorsun ve bir süre ikiniz de suya bakıyorsunuz. Kınalıada geçiyor, sonra uzaktan Burgaz; Deniz adaları bir bir sayıyor, dudakları kıpırdıyor, sesi yok.'],
      [N, 'Garson çay getiriyor. Deniz iki çay alıp birine şeker sormadan iki şeker atıyor. Teyzeden öğrenmiş. Bir ayda kim kimden ne öğrendi, belli değil artık.'],
      [N, 'Çayın buharı rüzgârda hemen dağılıyor. Deniz bardağı korkuluğun üstüne koyuyor, vapur sallanıyor, bardak kayıyor ve Deniz tam düşmeden yakalıyor; bunu yaptığına kendisi de şaşırıyor.'],
      ['deniz', 'Gördün mü? Yakaladım. Bir ay önce olsa denize giderdi. Bu bir ayda bir şey değişti. Neyin değiştiğini bilmiyorum ama bardaklar artık düşmüyor.'],
      ['deniz', 'Bir de bilet. Yedi yaşında bu iskelede kalmıştım. Bu sefer biri beni vapura bindirdi.', 'm4_deniz_bindi'],
      ['deniz', 'Bir de turnike. Yedi yaşında atlayamamıştım. Bugün atladım. İlerleme.', 'm4_deniz_atladi'],
      ['deniz', 'Hepsinin kıyı çizgisini ezbere biliyorum. Kınalıada’nın her koyunu. Burgaz’ın her iskelesini. Bir tek bu güvertede nerede durduğumu bilmiyorum.'],
      ['deniz', 'Madde 3. Olgun ve medeni ayrılık. Gerekçe: iş yoğunluğu. Senin el yazınla. Benim imzamla. Bugün.', '!reddetti'],
      ['deniz', 'Sen hiçbir şey imzalamadın. Ben senin yerine bir ay boyunca bir sözleşmeye uydum. Bugün senin yerine ayrılmam gerekiyor sanırım. Bu da tuhaf.', 'reddetti'],
      ['deniz', 'Madde 1 kimse kimseye âşık olmayacak diyordu. Ben bütün maddelere uydum. Neredeyse bütün maddelere.', 'madde_ask'],
      ['deniz', 'Madde 1’de el ele tutuşmak serbestti. Fazlası ücretliydi. Bir ayın faturasını kesmedin bana. Borçlu ayrılmak istemem.', 'madde_el'],
      [N, 'Göğüs cebine dokunuyor; dün gece dişlerinin arasında taşıdığı peçete orada. Çıkarmıyor, elini bir yemin eder gibi cebin üstünde bırakıyor.'],
      ['deniz', 'Madde 4’ü okumayacağım. Yüzükleri bulana kadar. Haritacı sözü. Ama Madde 3’ü bugün yapmak zorundayız. Kurallar kurallardır. Olgun ve medeni. Nasıl yapılır bilmiyorum. Sen biliyor musun?'],
      [N, 'Rüzgâr bir an duruyor ve vapurun düdüğü Heybeli’nin önünden geçerken uzun bir kez ötüyor. Deniz sana dönüyor; yüzünde tek bir cümle bekleyen birinin ifadesi var.']],
      ipucu: 'Madde 3’e üç türlü uyulur. Hangisini seçersen, ada sana o cümleyle karşılık verecek.',
      choices: [
        { t: '“Ayrılalım. Sonra yeniden tanışalım. Bu sefer doğru masada.”', to: 'p4b', set: 'yeniden_tanis', adim: 'm4_ada.madde', guven: { deniz: +1 } },
        { t: '“Ayrılmıyorum. Madde 3’ü bozuyorum. Ceza neyse öderim.”', to: 'p4b', set: 'madde3_bozuk', adim: 'm4_ada.madde', guven: { deniz: +2, toprak: -1 }, toast: 'Deniz korkuluğu bıraktı.' },
        { t: '“Ayrılalım, Deniz. Gerçekten. Bir ay yeter.”', to: 'p4b', set: 'ayrildik', adim: 'm4_ada.madde', guven: { deniz: -1, toprak: +1 }, toast: 'Deniz başını salladı. İki kez.' }] },

    p4b: { set: 'vapur_guverte', mood: G, on: ['deniz'], sure: 8, lines: [
      [N, 'Deniz bunu bir haritanın lejantını okur gibi tartıp elini uzatıyor. “Memnun oldum” diyor, “Deniz. Haritacıyım. Her şeyi kaybederim.” Elini sıkıyorsun: “Ben de memnun oldum.”', 'yeniden_tanis'],
      [N, '“Bugün ayrıldık” diyor, “yarın tanışırız. Adada, kimse bizi tanımıyor gibi yaparız.” Gülüyor: “Annem, teyzen, fotoğrafçı, gelin, damat, bir de martılar hariç.”', 'yeniden_tanis'],
      [N, 'Deniz korkuluğu bırakıyor; elleri iki yanına düşüyor, sonra ne yapacaklarını bilmiyormuş gibi ceplerine girip çıkıyor. “Bozuyorsun” diyor, “Madde 3’ü bozuyorsun.” Sesi çatallaşıyor; prova yapmamış.', 'madde3_bozuk'],
      [N, '“Ceza” diyor sonra, “cezayı yazmamıştık. Ben yazarım; gece, kayığa.” Kulaklarına kadar kızarıyor ve rüzgâr saçlarını dağıtıyor; düzeltmiyor.', 'madde3_bozuk'],
      [N, 'Deniz bir sınırı onaylayan bir haritacı gibi başını iki kez sallıyor. “Tamam” diyor, “gerçekten. Olgun ve medeni.” Elini uzatıyor ve sıkıyorsun; eli soğuk.', 'ayrildik'],
      [N, '“Bir şey isteyeceğim” diyor, “peçete fotoğraflarını yollamaya devam edebilir miyim? Akşam dokuzda, bir alışkanlık. Cevap vermene gerek yok.” Bakışlarını suya çeviriyor.', 'ayrildik'],
      [N, 'Tam o anda cebindeki telefon titriyor, sonra Deniz’inki; güvertedeki bütün yolcularınkiler değil, yalnızca ikinizinki. Aile grubu.'],
      [N, 'Bir an ikiniz de telefona bakmak istemiyorsunuz, ama ikiniz de bakıyorsunuz. Bir aydır hiçbir şeyi aynı anda yapamayan iki kişi ekrana aynı anda eğiliyor.'],
      [N, 'Bir fotoğraf: bu güverte, bu korkuluk ve bir dakika önce yan yana duran ikiniz. Rüzgâr Deniz’in gömleğini şişirmiş, senin saçın yüzünde; fotoğraf yukarıdan çekilmiş.'],
      [N, 'Altında tek cümle var: “Olgun ve medeni.” Gönderen, martı profil fotoğraflı numara.'],
      [N, 'Başını kaldırıyorsun; açık güvertenin üstünde bir kat daha var, vapurun üst güvertesi. Korkuluğu boş ve merdivenin başındaki bir kapı, az önce biri geçmiş gibi sallanıyor.'],
      ['deniz', 'Yukarıdan. Üst güverteden çekilmiş. Açıyı bak; kıç tarafından. Orada şu an kim var?'],
      [N, 'Deniz’in gözleri fotoğrafın içinde bir harita okur gibi geziniyor: gölgelerin yönü, korkuluğun açısı, suyun parıltısı. “Otuz saniye önce” diyor, “hâlâ oradadır.”'],
      [N, 'Merdivenin altında elinde makinesiyle aşağı inen Toprak beliriyor ve seni görünce duruyor. Telefonuna bakmamış, ekranı karanlık; yukarıdan mı geliyor, yoksa yukarıya mı çıkıyordu?'],
      [N, 'Vapurun düdüğü ötüyor ve Büyükada’nın köşkleri suyun üstünde beliriyor. Merdiven üç basamak ötende; ne yapacaksın?']],
      ipucu: 'Fotoğrafçı hâlâ yakında. Yukarı çıkarsan bir iz bulabilirsin; aşağıda kalırsan başka bir şey.',
      choices: [
        { t: 'Merdivenlere koş, üst güverteye çık', to: 'p4c', set: 'yukari_kos', adim: 'm4_ada.guverte', delil: 'ust_guverte' },
        { t: 'Toprak’ın önünü kes: “Yukarıda mıydın?”', to: 'p4c', set: 'toprak_sor', adim: 'm4_ada.guverte', delil: 'ust_guverte', guven: { toprak: -1 } },
        { t: 'Deniz’in yanında kal: “Bırak çeksin. Bu kareyi biz de görmedik.”', to: 'p4c', set: 'asagida_kal', varsayilan: true, guven: { deniz: +1 } }] },

    p4c: { set: 'vapur_guverte', mood: G, on: ['toprak', 'bora', 'saadet'], lines: [
      [N, 'Merdivenleri ikişer ikişer çıkıyorsun. Üst güverte rüzgârın krallığı; sıralar yok, yalnızca beyaza boyanmış demir banklar ve bir can simidi var.', 'yukari_kos'],
      [N, 'Rüzgâr ağzına doluyor, saçın gözüne giriyor. Son basamakta durup nefesini topluyorsun ve üst güverte önünde birden gökyüzü kadar geniş açılıyor.', 'yukari_kos'],
      [N, 'Kıç tarafında üç şey var. Birincisi bir köşede, telefonu kulağında, sırtı sana dönük Bora: “Hayır, ben gelemem bu hafta. Balayındayım. Evet, ben de inanmıyorum.”', 'yukari_kos'],
      [N, 'İkincisi Saadet Hanım; bankın ucunda, kucağındaki simidi parça parça martılara atıyor. Az önce aşağıda “Atma, alışırlar” diyen kadın bu; seni görünce el sallıyor.', 'yukari_kos'],
      [N, 'Üçüncüsü korkuluğun dibinde rüzgârda yuvarlanan boş bir kâğıt bardak; Toprak’ın sabah aldığı bardakların aynısı. Kapağında dudak izi yok.', 'yukari_kos'],
      [N, 'Fotoğrafın açısını düşünüyorsun: kıç taraftaki korkuluk, aşağıdaki güverte, siz. Üst güvertedeki üç kişiden her biri o korkuluğa iki adımda yetişirdi. Kim daha yakındı?', 'yukari_kos'],
      [N, 'Saadet Hanım simidin son parçasını havaya atıyor, bir martı havada kapıyor. “Atma derim ama dayanamam. Martılar da insan gibi; alışırlar.”', 'yukari_kos'],
      [N, 'Toprak’ın önünü kesiyorsun. Önce sana, sonra elindeki telefona, sonra yine sana bakıyor; yüzünden kırgınlıktan çok, bir fotoğrafın yanlış banyo edildiğini anlayan birinin ifadesi geçiyor.', 'toprak_sor'],
      ['toprak', 'Yukarıdaydım. Martıları çekiyordum. Filmle. Telefonumla fotoğraf çekmem, bilirsin. Ama orada bir ben değildim. Bora vardı, telefonla konuşuyordu. Saadet Hanım vardı, martılara simit atıyordu.', 'toprak_sor'],
      ['toprak', 'Bana inanmak zorunda değilsin. Ama bir fotoğrafçıya fotoğraf çektin mi diye sormak, bir haritacıya kayboldun mu diye sormak gibidir. Cevap hep evettir. Soru yanlıştır.', 'toprak_sor'],
      [N, 'Deniz’in yanında kalıyorsun ve fotoğrafa birlikte bakıyorsunuz: rüzgâr, korkuluk, ikiniz. Deniz bir süre bakıp telefonunu kapatıyor: “Güzel. Bu kare bizim değil, ama biziz.”', 'asagida_kal'],
      [N, 'Merdivenin başında Toprak aşağı inmekten vazgeçmiş gibi duruyor ve bir an ikinize bakıyor. Sonra makinesini kaldırıp sizi değil, martıları çekiyor.', 'asagida_kal'],
      [N, 'Vapur Büyükada’ya yanaşıyor: saat kulesi, iskele binası ve önünde dizilmiş bisikletler. Faytonlar artık yok; yerlerinde sessiz, küçük elektrikli arabalar var.'],
      [N, 'Yolcular kapılara yığılıyor. Nermin Teyze Sıra 7’nin kartlarını tek tek toplayıp bir anı defteri gibi çantasına koyuyor.'],
      [N, 'Saadet Hanım örgü çantasını koluna takıyor; yarım kuğular çantanın ağzından sarkıyor. Telefonunun kapağı açık kalmış; kapatıp çantaya atıyor.'],
      [N, 'Bora Ezgi’nin iki valizini birden alıyor. Ezgi ona bakmıyor, ama valizlerden birini elinden geri alıyor; paylaşmak gibi, ya da kavga etmek gibi.'],
      [N, 'Tahta iskele uzatılıyor ve salona ada kokusu doluyor: çam, at gübresinin hatırası, kızarmış mısır, deniz. Hepiniz aynı anda iniyorsunuz; ada sizi bekliyor mu?']],
      next: 'm4ara' },

    // Mini oyun (ara): Büyükada iskelesinde Deniz’in düşürdükleri.
    m4ara: { set: 'iskele', mood: G, on: [], lines: [
      [N, 'İskeleye adım atar atmaz Deniz duruyor, ceplerini yokluyor. “Pusulam” diyor. “Vapurda vardı. Burada yok.”'],
      [N, 'Deniz her şeyi kaybeder. Ama hep bir yere kaybeder.']],
      ipucu: 'Deniz bir şeyi elinden bırakınca en yakın düz yere koyar. Kalemi kulağından düşer. Bir de iyi günlerde kayık katlar.',
      oyun: { tur: 'ara', soru: 'Kalabalık dağılmadan Deniz’in düşürdüklerini bul.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'tabure', ad: 'Tabure', t: 'Taburenin üstünde pirinç bir pusula. İğnesi titriyor, kuzeyi bulamıyor. Sahibine benziyor.' },
          { yer: 'fener', ad: 'Fener direği', t: 'Direğin dibinde bir kurşun kalem. Ucu yeni açılmış, sapında diş izi. Kulağın arkasından düşmüş.' },
          { yer: 'gise', ad: 'İskele gişesi', t: 'Gişenin camının önünde peçeteden bir kayık. İyi günlerde katlanan cinsten.' },
          { yer: 'kova', ad: 'Beyaz kova', bos: true, t: 'Kovada üç balık ve bir martı tüyü. Balıkçı kovasına bakan herkese “satılık değil” diye bağırıyor.' },
          { yer: 'paspas', ad: 'İskele tahtaları', bos: true, t: 'Tahtaların arasından deniz görünüyor. Düşen bir şey varsa artık Deniz’in değil, denizin.' }],
        sonucMetni: { tamam: 'Pusula, kalem, bir de kayık. Deniz üçünü de cebine koyuyor ve üçünü de bir daha yokluyor.', eksik: 'Kalabalık dağılıyor. İskelede Deniz’in hiçbir şeyi kalmadı, ya da her şeyi kaldı.' } },
      choices: [
        { t: 'Deniz’in düşürdüklerini buldun.', to: 'm4ara_iyi', sonuc: 'tamam', set: 'm4_pusula_bulundu', adim: 'm4_yan.pusula' },
        { t: 'Pusula iskelede kaldı.', to: 'm4ara_kotu', set: 'm4_pusula_kayip' }] },

    m4ara_iyi: { set: 'iskele', mood: G, on: ['deniz'], lines: [
      [N, 'Pusulayı avucuna koyuyorsun. Deniz iğneye değil sana bakıyor; iğne de sonunda duruyor.'],
      ['deniz', 'Hep kaybederim, hep biri bulur. Bu sefer sen buldun. Not ettim.']],
      next: 'p4d' },

    m4ara_kotu: { set: 'iskele', mood: G, on: ['deniz'], lines: [
      [N, 'Deniz bir süre tahtaların arasındaki suya bakıyor. Sonra omuz silkiyor; yedi yaşındaki bir çocuk gibi değil, otuzundaki bir adam gibi.'],
      ['deniz', 'Kuzey bir yerlerde. Bulurum. Haritacılar pusulasız da bulur. Daha yavaş bulur.']],
      next: 'p4d' },

    p4d: { set: 'iskele', mood: G, on: ['toprak', 'deniz'], lines: [
      [N, 'İskelenin taşları güneşte ısınmış, kalabalık saat kulesine akıyor. Bir bisikletli zil çalıyor, bir simitçi tablasını başında dengeliyor, bir kedi bankın altında uyuyor.'],
      [N, 'Toprak yanına gelip fötrünü çıkarıyor, alnını siliyor ve makinesini değil, telefonunu çıkarıyor; telefonla fotoğraf çekmeyen bir fotoğrafçının telefonu. Ekranında tek bir resim açık.'],
      ['toprak', 'Dün gece çektiğim kare. Martı. Banyo edemedim, dijitaldi. Büyüttüm. Bak buraya.'],
      [N, 'Ekranı iki parmağıyla büyütüyor: gün batımı, siyah bir martı, gagasında kutu, aralığından iki küçük altın parıltı. Yüzükler hâlâ kutuda. Martı düşürmemiş. Profesyonel.'],
      ['toprak', 'Şimdi şuraya bak. Arka planda. Martının gittiği yön. Sahil yolu değil. Sahil yolunun üstü. Gazinonun çatısı. Orada eski bir baca var. Martılar bacalara yuva yapar.'],
      [N, 'Fotoğrafın köşesinde gazinonun kiremitleri bulanık görünüyor; aralarında eğri, tuğladan bir baca. Bacanın ağzında dallar, iplikler ve bir şey daha var: tuhaf, beyaz, parlak bir şey.'],
      ['toprak', 'Bunu kimseye göstermedim. Teyzene göstersem yarın sabah itfaiyeyle çatıya çıkar. Deniz’e göstersem bu akşam tek başına tırmanır ve düşer.'],
      [N, 'Deniz birkaç adım ötede, haritasını açmış, otelin görevlisine adanın sokaklarını gösteriyor. Görevli, adayı Deniz’den çok daha iyi bilen biri olarak kibarca dinliyor.'],
      [N, 'Deniz bir an başını çevirip ikinizi telefonun üstüne eğilmiş görüyor ve haritayı katlıyor; bu sefer doğru katlıyor, ama bakışı haritada değil.', 'yeniden_tanis'],
      [N, 'Deniz bir an başını çevirip ikinizi telefonun üstüne eğilmiş görüyor. Bir saat önce Madde 3’ü bozdun; şimdi o bakışın ne demek olduğunu biliyorsun.', 'madde3_bozuk'],
      [N, 'Deniz bir an başını çevirip ikinizi telefonun üstüne eğilmiş görüyor. Bir saat önce olgun ve medeni bir şekilde ayrıldınız; bakışını da medeni bir hızla çeviriyor.', 'ayrildik'],
      ['toprak', 'Yüzükler bulununca Deniz Madde 4’ü okuyacak. Biliyorum. Dün gece Masa 7’de söyledi, ben de oradaydım. Yani bu fotoğraf sadece bir martı fotoğrafı değil.'],
      [N, 'Bunu söylerken sesi bir ışığı tarif eder gibi düz. Ama telefonu tutan eli bir an duruyor; bir kareyi kendi eliyle başkasına verecek bir fotoğrafçının duraksaması bu.'],
      ['toprak', 'Bu kareyi sana veriyorum. Ne yapacağına sen karar ver. Ben bakarım. Bakmak benim işim.'],
      [N, 'Telefonuna bir bildirim düşüyor; Toprak’ın gönderdiği fotoğraf. Gazinonun bacası, bulanık, ama orada; iskelenin saçağında martı sesleri yükseliyor. Bu kareyle ne yapacaksın?']],
      ipucu: 'Yüzüklerin yeri artık bir sır. Onu kiminle paylaşırsan, çatıya onunla çıkacaksın.',
      choices: [
        { t: '“Döndüğümüzde çatıya birlikte çıkalım, Toprak. Sen ve ben.”', to: 'p5', set: 'yuva_toprak', adim: 'm4_yan.yuva', guven: { toprak: +1 } },
        { t: 'Deniz’e seslen: “Deniz, gel bak. Yüzükler.”', to: 'p5', set: 'yuva_deniz', adim: 'm4_yan.yuva', guven: { deniz: +1 } },
        { t: 'Fotoğrafı sil: “Yüzükler ben söyleyene kadar kayıp kalsın.”', to: 'p5', set: 'yuva_sir', adim: 'm4_yan.yuva', guven: { nermin: +1 }, toast: 'Toprak kaşlarını kaldırdı.' }] },

    p5: { set: 'iskele', mood: G, son: true, on: ['nermin', 'deniz', 'toprak', 'ezgi', 'bora', 'sukran'], lines: [
      [N, 'Büyükada iskelesinde kalabalık, martılar ve bisiklet zilleri var. Çıkışta beyaz ceketli, genç bir adam, otelin görevlisi, elinde bir tabela tutuyor.'],
      [N, 'Tabelada altın harflerle “Balayı Çifti” yazıyor ve altında iki isim var. Ezgi değil, Bora değil; senin adın ve Deniz’in adı.'],
      [N, 'Ezgi tabelaya bakıp gözlüğünü çıkarıyor ve bir daha bakıyor. Bora gülmeye başlıyor, sonra Ezgi’nin yüzünü görünce gülmeyi bırakıyor; evliliğin ilk dersi.'],
      [N, 'Deniz tabelaya bakmadan önce sana bakıyor. Yüzükleri iskelede gösterdin ve gözlerinde hâlâ o bacanın gölgesi var; şimdi bir de tabela. Bir sabaha iki harita fazla geliyor.', 'yuva_deniz'],
      ['ezgi', 'Anne. Bu nedir?'],
      ['nermin', 'Bir karışıklık kızım. Rezervasyonu telefonla yaptım. Adları ben söyledim. Ama heyecandan karıştırmışım. Balayı süiti onların adına çıkmış. Sizinki standart oda. İki ayrı yatak. Olur öyle.'],
      [N, 'Teyzen bunu söylerken gözlerini kırpmıyor. Nermin Teyze heyecandan hiçbir şeyi karıştırmaz; bunu iskeledeki herkes biliyor, otelin görevlisi hariç.'],
      [N, 'Otel görevlisi tabelayı biraz daha kaldırıp gülümsüyor. “Hoş geldiniz. Süitinizde sizi bir sürpriz bekliyor.”'],
      [N, 'Ezgi “Ne sürprizi?” diye soruyor. Görevli Ezgi’ye, elindeki kâğıda, sonra yine Ezgi’ye bakıyor: “Siz de hoş geldiniz efendim. Standart odanız ikinci katta; manzarası avluya.”'],
      [N, 'Deniz önce tabelaya, sonra sana, sonra yine tabelaya bakıyor ve haritacı yüzüyle bir kroki hesaplıyor: bir süit, iki kişi, bir sözleşme ve o sözleşme bugün bitti.'],
      ['deniz', 'Biz bugün ayrıldık. Bir saat önce. Olgun ve medeni.', 'ayrildik'],
      ['deniz', 'Biz bugün ayrıldık. Bir saat önce. Yarın yeniden tanışacaktık.', 'yeniden_tanis'],
      ['deniz', 'Biz bugün ayrılmadık. Bir saat önce. Ama bu kadar hızlı da olmasın.', 'madde3_bozuk'],
      ['deniz', 'Pusulam cebimde, sayende. Ama şu an kuzey neresi, hiç bilmiyorum.', 'm4_pusula_bulundu'],
      ['deniz', 'Pusulamı da kaybettim. Bir süitim var, bir pusulam yok. Haritacı için kötü bir gün.', 'm4_pusula_kayip'],
      ['nermin', 'Ben karışmam. Otel karıştırdı. Bir şey olmaz. Süitin balkonu denize bakıyormuş.'],
      [N, 'Bora gülmeye karar veriyor. “Ben standart odayı severim. Standart iyidir, sürpriz yok.” Ezgi öyle bir bakıyor ki Bora gülmeyi yarıda kesiyor.'],
      [N, 'Ezgi’nin bakışında vapurdan kalma bir soru var. Bora o soruyu görüyor ve başını öbür tarafa, saat kulesine çeviriyor; saat on bir, balayının ikinci saati.'],
      [N, 'Toprak’ın makinesi bir kez tıklıyor; tabelayı çekmiş. Teyzen ona bakıp aferin der gibi başını sallıyor, Toprak sallamıyor; kareye uzun uzun bakıyor.'],
      [N, 'Arkanızda bir vapur düdüğü yükseliyor; sizden on dakika sonra kalkan vapur iskeleye yanaşıyor. Kalabalık ikiye ayrılıyor, bir bisikletli kenara çekiliyor.'],
      [N, 'Tahta iskeleden önce güneşe karşı açılmış, dantel kenarlı, açık yeşil bir şemsiye iniyor. Sonra şemsiyenin altında bir topuz; teyzeninkinden bir parmak daha yüksek.'],
      [N, 'Saadet Hanım şemsiyeyi görünce gözlüğünü takıyor, sonra çıkarıp zincirinde sallanmaya bırakıyor. Bir şey söylemiyor, ama örgü çantasını öbür koluna, teyzenin tarafına geçiriyor.'],
      [N, 'Kadın iskelenin ortasında duruyor; boynunda zincirli bir gözlük, kolunda teyzeninkinin aynısı bir rugan çanta, yalnız kırmızı. Arkasında valizlerini taşıyan genç bir kadın var.'],
      [N, 'Nermin Teyze’nin elindeki çanta yavaşça aşağı iniyor ve topuzundan bir toka düşüyor; bu sefer almıyor.'],
      ['sukran', 'Nermin. Ne tesadüf. Ben de yeğenimle bir haftalığına adaya geldim. Yeğenim haritacı. Duydum ki sizin de bir haritacınız varmış.'],
      [N, 'Kadının bakışı, bir terzinin kumaşa baktığı gibi, Deniz’in üstünde duruyor. Arkasındaki genç kadın Deniz’e bakıp utangaç bir el sallıyor.'],
      ['nermin', 'Şükran.'],
      [N, 'Teyzen yalnızca bu adı söylüyor; kırk yıldır her şeyi söyleyen kadın yalnızca bir isim. İskelede martılar bile susuyor.'],
      [N, 'Şükran Hanım şemsiyesini kapatıp çantasından yeşil kapaklı, köşeleri kıvrık, kalın bir defter çıkarıyor; Nermin Teyze’ninkinin ikizi. Çöpçatanlar da, belli ki, silahlarını eşleştirir.'],
      ['sukran', 'Bu ada iki çöpçatana küçük gelir, Nermin. Bir haftan var.']],
      gelecek: 'Gelecek bölüm: İki Kişilik Süit. Bir süit, iki ayrı oda, iki çöpçatan, bir haritacı yeğen ve Bora’nın sırrı. Bir de gizli fotoğrafçı adaya inmiş.' }
  }
};
