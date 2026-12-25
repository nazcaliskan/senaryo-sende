import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 10: "Ekmek Almaya Çıkmıştım" (sezon finali)
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: ev/safak, apartman, kafe/safak (fırın), resmi_daire (marka ofisinin kararı), iskele/safak, iskele (rıhtım), avukat_burosu/gece.
// KARAKTERLER: anne, hamdi, gamze, doruk, mujgan (mesajla), tuna.
// Büyük kararlar: k10_sabah_firin / k10_sabah_iskele / k10_sabah_anne (z1), k10_son_* (z6; yalnızca açılmış sonlar arasından).
// Hangi sonların açıldığı: sonlar.js'in başındaki tablo. Her sondan önce bir ep_ düğümü büyük kararları adıyla anar.

const SON_SATIRLAR = [
  [N, 'Rıhtımda biri bir ekmek uzatıyor, biri bir çay. Doruk Pamuk’u tutuyor, Gamze kaşındaki unu silmeyi yine unutmuş.'],
  [N, 'Martılar rıhtımın üstünde dönüyor. Bir vapur düdük çalıp iskeleye yanaşıyor; her sabahki gibi, tam saatinde.'],
  [N, 'Ucu ayaklarının dibinde, künyesinde senin numaran.', 'k7_ucu_sahiplen'],
  [N, 'Gamze cebinden katlanmış bir kâğıt çıkarıyor: Uççu diye bir dükkânın tabelası, kendi çizimi.', 'uc_fikir'],
  [N, 'Bir ay önce bir pazartesi sabahı ekmek almaya çıkmıştın. Bu sabah nereye döneceğine sen karar veriyorsun.']];
const SON_SECENEK = [
  { t: 'Doruk’un elinden Pamuk’u al. “Yarın sabah sekiz. Soruyu ben soruyorum.”', to: 'ep_doruk', if: 'doruk>=4', set: 'k10_son_doruk',
    buyuk: 'Doruk’la aynı mikrofonun arkasına geçtin.' },
  { t: 'Gamze’nin kaşındaki unu sil. “Yarın sabah dört. Anahtarım cebimde.”', to: 'ep_gamze', if: 'gamze>=4', set: 'k10_son_gamze',
    buyuk: 'Gamze’nin yanında, sabah dörtte fırının kapısını açmaya karar verdin.' },
  { t: 'Gamze’nin tabelasını aç. “Uççu. Yarın açıyoruz.”', to: 'ep_uc', if: 'uc_fikir', set: 'k10_son_uc',
    buyuk: 'Uççu’yu açmaya karar verdin.' },
  { t: 'Ucu’nun tasmasını kaldır. “Bundan sonra konuşmaları o yapacak.”', to: 'ep_ucu', if: 'k7_ucu_sahiplen', set: 'k10_son_ucu',
    buyuk: 'Ucu’nun menajeri olmaya karar verdin.' },
  { t: 'İki ekmek al. Birinin ucunu ye, ötekini eve tam götür.', to: 'ep_ekmek', set: 'k10_son_ekmek',
    buyuk: 'Her şeye rağmen eve iki ekmekle döndün.' }];

export const cast = {};

export const bolum10 = {
  start: 'z0',
  gorevler: [
    { id: 'e10_ekmek', ad: 'Ekmek almaya çık', alt: 'İki hafta sonra yine bir pazartesi. Annen yine ekmek istedi.',
      adimlar: [{ id: 'sabah', ad: 'Sabahın ilk durağını seç' }, { id: 'karar', ad: 'Marka ofisinin kararını oku' }, { id: 'rihtim', ad: 'Rıhtıma git' }],
      gerek: 2,
      odul: { guven: { anne: +1 }, not: 'Annen “Sonuç bölümü yazıldı” dedi.' } }],
  onceki: [
    ['Meydanda ham kaydı dev ekrana verdin. Yedi saniye.', 'k9_plan_ham'],
    ['Meydanda mikrofonu kalabalığa uzattınız.', 'k9_plan_pamuk'],
    ['Meydanı fırına taşıdınız. Tuna boş meydana konuştu.', 'k9_plan_firin'],
    ['Tuna’nın son teklifini kabul ettin. Fırının tapusu Hamdi Usta’da, cümle Tuna’da.', 'k9_teklif_kabul'],
    ['Tuna’nın son teklifini reddettin.', 'k9_teklif_red']],
  nodes: {
    z0: { set: 'ev', mood: 'safak', soguk: true, lines: [
      [N, 'Sabah yedi on iki. Alarm üçüncü kez çalıyor.'],
      [N, 'Tavandaki çatlak hâlâ yerinde. Komodinin üstündeki telefon kıpırdamıyor.'],
      [N, 'Perdenin aralığından sabahın ilk ışığı giriyor. Sokakta simitçi “Taze!” diye bağırıyor; sesi her sabahki gibi tam zamanında.']],
      next: 'z1' },

    z1: { set: 'ev', mood: 'safak', bolum: 'Bölüm 10 · Ekmek Almaya Çıkmıştım', on: ['anne'], soru: 'Bu sabah önce nereye gideceksin?', lines: [
      [N, 'Meydandan bu yana iki hafta geçti. Videonun altındaki sayı yedi milyonda durdu; gece yarısı titreyip duran telefon artık sabaha kadar sessiz.'],
      [N, 'Ucu yatağın ayakucunda uyuyor, bir patisi yorganın üstünde.', 'k7_ucu_sahiplen'],
      [N, 'Asıl alarmın dörde kurulu. İlk tepsiyi çıkarıp eve dönmüş, kahvaltıdan önce biraz kestirmişsin; ellerin hâlâ unlu.', 'k8_is_birak'],
      ['anne', 'Uyandın mı? Menemen yapıyorum. Evde ekmek yok.'],
      ['anne', 'Bu sefer üstünü değiştir. Ya da değiştirme. Artık kim ne der, umurumda değil.'],
      [N, 'Telefonun bir kez titriyor. Marka ofisinden bir e-posta: “İtiraz dosyanız hakkında karar.” Açmıyorsun, henüz.'],
      [N, 'Kapıdan çıkarken üç yol var: fırın, iskele ya da annenin bugün çekeceği son ders.']],
      ipucu: 'Bu sabah ilk kime gittiğin, bu bir ayın kime ait olduğunu söyleyecek.',
      choices: [
        { t: 'Fırına in. Gamze kepengi açmıştır.', to: 'z2', set: 'k10_sabah_firin', guven: { gamze: +1 }, adim: 'e10_ekmek.sabah',
          buyuk: 'Son sabahın ilk durağı fırındı.' },
        { t: 'İskeleye yürü. Doruk sekizde orada olur.', to: 'z2', set: 'k10_sabah_iskele', guven: { doruk: +1 }, adim: 'e10_ekmek.sabah',
          buyuk: 'Son sabahın ilk durağı iskeleydi.' },
        { t: 'Kal. Annenin son dersinde kamerayı sen tut.', to: 'z2', set: 'k10_sabah_anne', guven: { anne: +1 }, adim: 'e10_ekmek.sabah',
          buyuk: 'Son sabah annenin dersinde kamerayı sen tuttun.' }] },

    z2: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Fırının kepengi yarıya kadar açık. Gamze tezgâhta, kaşında un. Seni görünce bir şey demeden iki sıcak ekmeği kâğıda sarıyor.', 'k10_sabah_firin'],
      [N, 'İskelede Doruk yok; mesaj atmış: “Belediyeyle toplantı, dokuzda dönerim.” Fırına dönüyorsun. Gamze tezgâhta, kaşında un.', 'k10_sabah_iskele'],
      [N, 'Annenin dersini çekiyorsun; konusu “Sonuç paragrafı”. Kayıt bitince annen tebeşiri bırakıp “Şimdi ekmek” diyor. Fırına iniyorsun. Gamze tezgâhta, kaşında un.', 'k10_sabah_anne'],
      [N, 'Kapının camında Şükran Teyze’nin kareli defterinden yırtılmış bir sayfa asılı: “Fırınımıza dokunma. Mahalle.” İki yüz on iki imza.', '!tuna_imzali'],
      [N, 'Duvarda yeni bir çerçeve asılı: binanın tapusu, Hamdi Fırını adına. Altında Altın Başak’ın logolu bir teşekkür kartı.', 'tuna_imzali'],
      ['hamdi', 'Geldin mi? Ekmek sıcak. Ucu yolda yenir, biliyorsun.'],
      [N, 'Fırının içi her zamanki gibi sıcak. Raflarda sıra sıra ekmek, tezgâhta Gamze’nin kareli defteri, kenarında kırmızı kalem.'],
      [N, 'Telefonundaki e-postayı açıyorsun. Gamze tezgâhın üstünden eğiliyor, Hamdi Usta gözlüğünü takıyor.']],
      next: 'z3' },

    z3: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Karar kısa: “Başvuru sahibinin itirazı geri çekmesi üzerine dosya kapatılmıştır. ‘Ucunu da yedim’ markası Viral Medya İletişim adına tescil edilmiştir.”', 'tuna_imzali'],
      [N, 'Gamze e-postayı okuyup tezgâhtan geri çekiliyor. Hamdi Usta gözlüğünü çıkarıp önlüğünün cebine koyuyor. “Ekmek yine ekmek” diyor, kimseye değil.', 'tuna_imzali'],
      [N, 'Karar kısa: “Cümle başvurudan önce kamuya mal olmuştur. Başvuru reddedilmiştir.” Bir gün dokuz dakika.', '!tuna_imzali'],
      [N, 'Kararın altında bir satır daha var: “İtiraz eden: Hamdi Fırını.” Gamze satırı iki kez okuyor, sonra babasına okuyor.', 'k5_itiraz_firin'],
      ['hamdi', 'Ekmeğe isim konmaz dedim. Ama koymuşlar. Peki.', 'k5_itiraz_firin'],
      [N, 'Kararın altında itiraz edenin adı var: senin adın. Annen buna ileride “ilk ve tek imzan” diyecek.', 'k5_itiraz_kendi'],
      [N, 'Gamze ellerini önlüğüne siliyor. “Rıhtıma gidiyoruz” diyor. “Bugün o cümle bir aylık oldu. Doruk bir şey hazırlamış.”']],
      ipucu: 'Bir şeyi kazandığında ya da kaybettiğinde, bunu ilk kime söyleyeceğin de bir karar.',
      choices: [
        { t: 'Annene yaz: “Bitti. Kazandık ya da kaybettik, eve iki ekmekle geliyorum.”', to: 'z4', set: 'karar_anne', guven: { anne: +1 }, adim: 'e10_ekmek.karar' },
        { t: 'Müjgan Hanım’a yaz: “Bir gün dokuz dakika. Kahve borcumu ödüyorum.”', to: 'z4', set: 'karar_mujgan', guven: { mujgan: +1 }, adim: 'e10_ekmek.karar', if: '!tuna_imzali' },
        { t: 'Müjgan Hanım’a yaz: “Kaybettim. Kahve borcumu yine de ödüyorum.”', to: 'z4', set: 'karar_mujgan', guven: { mujgan: +1 }, adim: 'e10_ekmek.karar', if: 'tuna_imzali' }] },

    z4: { set: 'iskele', mood: 'safak', on: ['doruk', 'gamze'], lines: [
      [N, 'Annen bir dakika içinde cevap yazıyor: “Ekmeklerin ikisini de tam getir. Bugün ucu ben yiyeceğim.”', 'karar_anne'],
      [N, 'Müjgan Hanım cevap yazıyor: “Kabul. Bakiye kupasıyla. Bir de Necdet Bey dün gece sekiz saat uyumuş, size söylememi istedi.”', 'karar_mujgan'],
      [N, 'Beşiktaş iskelesi, her şeyin başladığı yer. Rıhtımda küçük bir kalabalık var: Şükran Teyze, Şevket Amca, manav Selçuk, iskelenin gişe görevlisi.'],
      [N, 'Doruk bir bankın üstüne bir pasta koymuş; pastanın üstünde krema yerine bir ekmek, ucuna mum dikilmiş. Pamuk bankın kenarında, tüyleri rüzgârda.'],
      ['doruk', 'Bir ay önce burada sana bir soru sordum. Bugün belediye benimle anlaştı: “Sokak Ne Diyor?” her sabah iskelenin ekranlarında. İlk soru senin.', '!tuna_imzali'],
      ['doruk', 'Bir ay önce burada sana bir soru sordum. Cümle artık resmen Tuna’nın. Ama soru hâlâ benim.', 'tuna_imzali'],
      [N, 'Köşede Berk kamerasını kurmuş. Kameranın yan tarafına beyaz bantla yazılmış: “Kamera: Berk.”', 'k7_berk_affet'],
      [N, 'Berk yok. Doruk kamerayı kendisi kurmuş, kadraj biraz kayık.', 'k7_berk_ifsa']],
      route: [['tuna_imzali', 'z5'], ['', 'z4b']] },

    z4b: { set: 'iskele', mood: 'safak', on: ['tuna'], lines: [
      [N, 'Kalabalığın arkasında beyaz spor ayakkabılar görüyorsun. Tuna elinde bir kahveyle uzaktan bakıyor. Bu sefer altın kalemi yanında değil.'],
      ['tuna', 'Tebrik etmeye geldim. Gerçekten. Bir gün dokuz dakika; bunu ben de hesaplamamıştım.'],
      ['tuna', 'Mezarlık duvarındaki boş çerçeveyi indirdim bu sabah. İlk kez birinin fotoğrafını asmadan indirdim.'],
      [N, 'Doruk mikrofonu indirip izliyor. Gamze kollarını kavuşturmuş.'],
      [N, 'Rüzgâr pastanın mumunu iki kez söndürüyor; Doruk iki kez yeniden yakıyor.']],
      ipucu: 'Kaybeden bir adama ne verdiğin, senin nasıl kazandığını söyler.',
      choices: [
        { t: 'Ona pastadan bir dilim uzat.', to: 'z5', set: 'tuna_pasta', guven: { anne: +1 } },
        { t: 'Sırtını dön, mumun yanına geç.', to: 'z5', set: 'tuna_sirt', guven: { gamze: +1 } }] },

    z5: { set: 'iskele', mood: 'safak', on: ['doruk', 'gamze'], lines: [
      [N, 'Tuna dilimi alıyor. Bir an ne yapacağını bilemiyor, sonra bir ısırık alıp başını sallıyor ve kalabalığın arasından gidiyor.', 'tuna_pasta'],
      [N, 'Arkanda Tuna bir süre bekliyor, sonra kahvesini bir çöp kutusuna bırakıp gidiyor.', 'tuna_sirt'],
      [N, 'Mumu üflüyorsun. Kalabalık alkışlıyor. Ucu bir ekmek ucunu kapıp iskelenin ucuna koşuyor, tıpkı o ilk sabahki gibi.'],
      [N, 'Kimse peşinden koşmuyor. Herkes gülüyor.']],
      route: [['tuna_imzali', 'z6i'], ['', 'z6']] },

    z6: { set: 'iskele', mood: 'safak', on: ['doruk', 'gamze'], soru: 'Bu hikâye nasıl bitecek?', lines: SON_SATIRLAR,
      ipucu: 'Bu bir ay boyunca verdiğin her karar bu rıhtımda bir kapı açtı ya da kapattı.', choices: SON_SECENEK, adim: 'e10_ekmek.rihtim' },

    // ---- 9. bölümde Tuna'nın kalemini aldıysan
    z6i: { route: [['k8_uyuyan_gonder', 'z_kara'], ['', 'z6m']] },

    z6m: { set: 'iskele', mood: 'safak', on: ['doruk', 'gamze'], soru: 'Bu hikâye nasıl bitecek?', adim: 'e10_ekmek.rihtim', lines: [
      [N, 'Gamze pastanın bir dilimini sana uzatıyor ama gözlerini kaçırıyor. Doruk Pamuk’u bankın üstüne bırakıp kamerayla meşgul oluyor.'],
      [N, 'Ucu ayaklarının dibinde, künyesinde senin numaran.', 'k7_ucu_sahiplen'],
      [N, 'Telefonun titriyor. Tuna: “Altın Başak kampanyası pazartesi başlıyor. Yüzün değil, cümlen. Otuz yedinci madde. Tebrikler, ortak.”']],
      ipucu: 'Cümleni bir kez sattın. Geriye ne kaldığına sen karar veriyorsun.',
      choices: [
        { t: 'Telefonu cebine koy. Pastadan bir dilim al ve sus.', to: 'ep_marka', set: 'k10_son_marka',
          buyuk: 'Cümlenin bir başkasının ağzında yaşamasına razı oldun.' },
        { t: 'Ucu’nun tasmasını kaldır. “Bundan sonra konuşmaları o yapacak.”', to: 'ep_ucu', if: 'k7_ucu_sahiplen', set: 'k10_son_ucu',
          buyuk: 'Ucu’nun menajeri olmaya karar verdin.' }] },

    z_kara: { set: 'avukat_burosu', mood: 'gece', on: ['tuna'], soru: 'Telefonu alacak mısın?', lines: [
      [N, 'Rıhtıma gitmiyorsun. Pazartesi sabahı dokuzda Maslak’tasın, on dördüncü katta. Tuna sana bir masa ayırmış, Mezarlık duvarının hemen önünde.'],
      [N, 'Un çuvallarının üstünde uyuyan ustanın videosu on iki milyon izlendi. Hamdi Fırını’nın kepengi üç gündür kapalı. Gamze telefonunu açmıyor.'],
      [N, 'Tuna masana bir telefon bırakıyor. Ekranda iskelede pijamalı bir genç, koltuğunun altında bir ekmek.']],
      ipucu: 'Bu masadan kalkmak için çok geç.',
      choices: [
        { t: 'Telefonu al.', to: 'ep_ikinci', set: 'k10_son_ikinci',
          buyuk: 'Tuna’nın masasına oturdun.' }] },

    // ---- Sonlardan önce: büyük kararların adıyla anıldığı kısa düğümler
    ep_doruk: { set: 'iskele', mood: 'safak', on: ['doruk'], lines: [
      [N, 'Doruk Pamuk’u sana uzatıyor. Tüyler avucunda yumuşak ve tanıdık.'],
      [N, 'İlk sabah ona izin vermiştin. “Bu video ikimizin” demişti.', 'k1_izin_ver'],
      [N, 'İlk sabah ona hayır demiştin. O da sözünü tutmuş, kaydı silmişti.', 'k1_izin_yok'],
      [N, 'Canlı yayında mikrofonu ona uzatmıştın. O sabahı herkes onun ağzından duydu.', 'k6_canli_doruk'],
      [N, 'Canlı yayında doğruyu söylemiştin. Doruk o gece Tuna’nın korktuğunu görmüştü.', 'k6_canli_dogru'],
      [N, 'Son vapurda kalmış, yarım kalan cümlesini dinlemiştin.', 'k6_gece_doruk'],
      [N, 'Meydanda mikrofonu kalabalığa uzatmıştınız. Soru onundu, cevap herkesin.', 'k9_plan_pamuk'],
      [N, 'Berk’i affetmiştin. Kanalın kamerası yine onun elinde.', 'k7_berk_affet']],
      next: 'e_doruk' },

    ep_gamze: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gamze kıpırdamıyor. Kaşındaki un parmağının ucunda kalıyor.'],
      [N, 'İlk sabah son sıcak ekmeği Şevket Amca’ya vermiştin. Gamze bunu ilk gün deftere yazmıştı.', 'ekmek_ver'],
      [N, 'Son vapurdan atlamış, hastanenin koridoruna koşmuştun.', 'k6_gece_gamze'],
      [N, 'Hamdi Usta un çuvallarının üstünde uyurken üstünü örtmüştün.', 'k8_uyuyan_ort'],
      [N, 'Uykum Yatak’tan istifa etmiştin. Alarm o günden beri dörde kurulu.', 'k8_is_birak'],
      [N, 'İtirazı Hamdi Fırını adına yapmıştın.', 'k5_itiraz_firin'],
      [N, 'Meydanı fırına taşımıştınız. O gece kapı kırk beş yıldır ilk kez kapanmadı.', 'k9_plan_firin'],
      [N, 'Hamdi Usta’nın yeni anahtarını almıştın.', 'anahtar_al']],
      next: 'e_gamze' },

    ep_uc: { set: 'sokak', on: ['hamdi', 'gamze'], lines: [
      [N, 'Gamze tabelayı fırının yan duvarına dayıyor. Hamdi Usta uzun uzun bakıyor ve bir şey demiyor; bu, evet demek.'],
      [N, 'Kuyruğun ilk sabahı uçları ayrı sattırmıştın. Kalanı Saniye Hanım’ın tarifiyle kadayıf olmuştu.', 'k3_kuyruk_uc'],
      [N, 'Marka ofisinde formun en üstüne “Hamdi Fırını” yazmıştın.', 'k5_itiraz_firin'],
      [N, 'Tuna’nın kartını gözünün önünde yırtmıştın.', 'k2_kart_yirt'],
      [N, 'Necdet Bey’in reklam teklifini reddetmiştin; uç satan bir fırının yüzü olmak daha iyi geldi.', 'k2_reklam_hayir'],
      [N, 'Meydanda dev ekrana ham kaydı vermiştin. Sekiz sıfır üç.', 'k9_plan_ham'],
      [N, 'Uyuyan ustanın üstünü örtmüştün. Uççu’nun ilk ucunu o kesecek.', 'k8_uyuyan_ort']],
      next: 'e_uc' },

    ep_ucu: { set: 'iskele', mood: 'safak', on: ['anne'], lines: [
      [N, 'Ucu tasmayı kaldırdığını görünce oturuyor, kuyruğunu yere vuruyor.'],
      [N, 'Belediye aracı geldiğinde formu imzalayıp onu eve getirmiştin.', 'k3_ucu_eve'],
      [N, 'Belediye aracı geldiğinde onu bakımevine göndermiş, ziyaret edeceğine söz vermiştin. Sözünü tuttun.', 'k3_ucu_belediye'],
      [N, 'Bakımevinde somonla ekmek ucu arasında seni seçmişti. Sen de kalıcı sahiplenme formunu imzalamıştın.', 'k7_ucu_sahiplen'],
      [N, 'İlk sabah iskelede peşinden koşmuş, terliğini kaybetmiştin.', 'ucu_kos'],
      [N, 'İlk sabah ona “afiyet olsun” demiştin. Ucu bunu hiç unutmadı.', 'ucu_birak'],
      [N, 'Tuna’nın kalemini almıştın. Ama Ucu’nun tasması hâlâ sende.', 'tuna_imzali']],
      next: 'e_ucu' },

    ep_ekmek: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'İki ekmekle eve dönüyorsun. Birinin ucu yolda gitti. Öbürü tam.'],
      [N, 'İlk sabah Müjgan Hanım’a migren yazmıştın. Bugün yazmana gerek kalmadı.', 'k1_bahane_yalan'],
      [N, 'İlk sabah Müjgan Hanım’a doğruyu yazmıştın. Ertesi gün kahveyi o ısmarlamıştı.', 'k1_bahane_durust'],
      [N, 'Tuna’nın kalemini iki kez geri itmiştin: arabanın camında ve sahnenin arkasında.', 'k5_sozlesme_red'],
      [N, 'Canlı yayında “kurgu” demiştin. Annen o akşamı hiç anmadı.', 'k6_canli_kurgu'],
      [N, 'Muhasebede kalmıştın. Yarın sabah sekiz buçukta yine masandasın.', 'k8_is_muhasebe'],
      [N, 'İtirazı kendi adına yapmıştın. Cümle artık kimsenin değil, herkesin.', 'k5_itiraz_kendi'],
      [N, 'Annen kapıda bekliyor. Ekmeğe bakıyor, sonra sana. “Tam not” diyor.']],
      next: 'e_ekmek' },

    ep_marka: { set: 'sokak', lines: [
      [N, 'Pastadan bir dilim alıyorsun. Tadı yok.'],
      [N, 'Bir gece evinin önünde, arabanın camından uzatılan kalemi alıp Tuna’nın sözleşmesini imzalamıştın.', 'k5_sozlesme_imza'],
      [N, 'Sahne arkasında son teklife evet demiştin. Tapu fırının oldu, cümle Tuna’nın.', 'k9_teklif_kabul'],
      [N, 'Canlı yayında “kurgu” demiştin. On ikinci madde.', 'k6_canli_kurgu'],
      [N, 'Uykum Yatak’ın pazarlama müdürü olmuştun. Yüzün iki şirketin birden.', 'k8_is_pazarlama'],
      [N, 'Uyuyan ustanın üstünü örtmüştün. Bu yüzden hâlâ fırına girebiliyorsun.', 'k8_uyuyan_ort'],
      [N, 'İtirazı kendi adına yapmış, sonra geri çekmiştin.', 'k5_itiraz_kendi'],
      [N, 'İtirazı Hamdi Fırını adına yapmış, sonra geri çekmiştin. Gamze o kâğıdı hâlâ defterinde saklıyor.', 'k5_itiraz_firin']],
      next: 'e_marka' },

    ep_ikinci: { set: 'avukat_burosu', mood: 'gece', on: ['tuna'], lines: [
      [N, 'Telefonu alıyorsun. Ekrandaki gencin yüzünde, bir ay önceki senin şaşkınlığın var.'],
      [N, 'Un çuvallarının üstünde uyuyan ustanın fotoğrafını göndermiştin. Tuna “Mükemmel” demişti.', 'k8_uyuyan_gonder'],
      [N, 'Sahne arkasında Tuna’nın son teklifine evet demiştin.', 'k9_teklif_kabul'],
      [N, 'Evinin önünde, arabanın camında ilk sözleşmeyi de imzalamıştın.', 'k5_sozlesme_imza'],
      [N, 'Berk’in itirafını herkese açmıştın. Burada buna “içerik” diyorlar.', 'k7_berk_ifsa'],
      [N, 'Tuna’nın kartını ilk akşam iskelede cebine koymuştun.', 'k2_kart_al'],
      [N, 'Gamze’nin telefonu bu sabah da kapalı.']],
      next: 'e_ikinci' },

    ...sonlar
  }
};
