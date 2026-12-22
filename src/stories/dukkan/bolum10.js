import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 10 (final): "Kepenk İner mi?"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/DUKKAN_KANON.md
// Mekânlar: resmi_daire (adliye, noter), sokak (adliye önü); sonlar: kafe, sokak, ofis.
// KARAKTERLER: riza, hikmet, cansu, melis, kerem, tuncay, sevgul, emre, anne.
// Okunan önceki bayraklar: cansu_guven, ifsa_yayin / ifsa_avukat / ifsa_hikmet, delil_vana, delil_fare, delil_anahtar, delil_yorum,
//   kavanoz_ortak, son_kampanya_tuncay, plan_cansu, cansu_dinle, emre_yok.
// Akış: sokak/safak (minibüs) → sokak/safak (Rıza Dayı biniyor) → resmi_daire (adliye girişi, tabure, emanet dolabı) → resmi_daire (duruşma)
//   → sokak (kestirme yol) → sokak (noterin kapısı, Hikmet’in torunu) → resmi_daire (noter, imza).
// Bu bölümün bayrakları: durusma_avukat / durusma_cansu / durusma_sen, son_* (son karar).

export const cast = {};

export const bolum10 = {
  start: 'j_a',
  nodes: {
    j_a: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 10 · Kepenk İner mi?', on: ['sevgul', 'tuncay', 'emre'], lines: [
      [N, 'Sabah beş. Feriköy. Hiç uyumadın. Kepengi kaldırıyorsun. Bugün dükkân açılmayacak, ama kepengi kaldırıyorsun. Alışkanlık. Rıza Dayı’nın alışkanlığı. Artık senin.'],
      [N, 'Kaldırımda biri. Sevgül Teyze. Taburesinde. Sabahın beşinde. Bir termos, iki bardak. “Uyumadım” diyor. “Kim uyur bu gece? Yetmiş iki yaşındayım, kaç gecem kaldı uykusuz geçirecek? Bunu geçirdim.”'],
      [N, 'Sevgül Teyze çay dolduruyor. Termostan. Kendi demlediği. Rıza Dayı’nın semaverinden daha koyu. Bir yudum. İkiniz bir kaldırımda, şafakta. Karşıda Tuncay’ın kepengi kalkıyor. Tuncay da uyumamış.'],
      ['tuncay', 'Bugün dükkân kapalı. Kapıya bir kâğıt yazdım: “Kokoreç Bugün Yok. Komşumuz Mahkemede.” Kırk yıllık esnaf bir gün kapatmaz. Ama bugün kapattım.'],
      [N, 'Telefonda gece gelen bir mesaj. Hikmet Bey’den bir mesaj: “Avukatım dosyayı hazırladı. Dokuzda adliyede. Rıza’ya söyle, yeleğini giysin. Kırk yıl önce noterde de giymişti.”'],
      [N, 'Altıda Emre geliyor. Takım elbise giymiş. Babasından kalma, omuzları geniş, kolları uzun. Saçını taramış, topuzu yok. Seni görünce utanarak gülüyor. “Mahkemeye takım elbiseyle gidilir” diyor. “Annem söyledi. Babamınkini verdi. İlk defa giydim.”'],
      [N, 'Yedide bir minibüs duruyor. Tuncay’ın kuzeninin servis minibüsü. Kapısında “Feriköy Turizm” yazıyor. Tuncay ayarlamış. “Herkes bir araçta” diyor. “Çağlayan’a. Hep beraber. Kimse taksiye para vermesin.”'],
      [N, 'Minibüs doluyor. Sevgül Teyze ön koltukta, taburesini de almış, katlanır. Albay. Necmettin Bey, Cemal Abi gazetesiyle. Manav Hilmi, kasap Necati, fırıncı Kemal. Eczacı Nermin Hanım, tansiyon aleti çantasında. Örgülü kız, annesiyle, okula gitmemiş.'],
      [N, 'Emre’nin takım elbisesinin cebinden bir şey sarkıyor. Bir kravat. Bağlamayı bilmiyor. Albay bağlıyor, askerî düğümle. Emre aynaya bakıyor, minibüsün dikiz aynasına. “Bankacı gibi oldum” diyor. Sevgül Teyze arkadan: “Bankacı böyle bağlamaz. Annen görse çözer, baştan bağlar.”'],
      ['emre', 'Yayın açayım mı? Mahkemeye gidiyoruz diye?'],
      ['sevgul', 'Aç oğlum. Bütün Türkiye görsün. Bir mahalle mahkemeye gidiyor. Bir tost için.'],
      [N, 'Minibüs kalkıyor. Feriköy’ün sokaklarından. Pencerelerden insanlar el sallıyor. Bir teyze balkondan bağırıyor: “Rıza’ya selam! Kazanın!” Tuncay hoparlörünü minibüse bağlamış. Bir şarkı. Kendi şarkısı. “Feriköy’de Bir Tabure.” Kafiyesi bozuk. Herkes eşlik ediyor.']],
      next: 'j_b' },

    j_b: { set: 'sokak', mood: 'safak', on: ['riza', 'anne'], lines: [
      [N, 'Minibüs Şişli’de bir durak veriyor. Annenin evi. Annen kapıda. Yanında Rıza Dayı. Tekerlekli sandalyede. Doktor yürümesine izin vermemiş. Ama mahkemeye gitmesine de vermemiş. Rıza Dayı doktoru dinlememiş.'],
      ['riza', 'Bu sandalye ne? Ben yürürüm. Baston var.'],
      ['anne', 'Abi. Otur. Bugün sen otur, biz yürüyelim. Kırk yıl sen yürüdün.'],
      [N, 'Rıza Dayı itiraz ediyor ama oturuyor. Annen sandalyeyi itiyor. Minibüsün kapısına. Tuncay ve Albay sandalyeyi kaldırıyor, içeri. Rıza Dayı bir taht gibi minibüsün ortasında.'],
      [N, 'Rıza Dayı minibüse bakıyor. Bütün mahalle. Sevgül, Necmettin, Cemal, Hilmi, Necati, Kemal, Nermin, Albay, örgülü kız, Emre takım elbiseli, Tuncay gömlekli. Rıza Dayı bir şey söyleyecek. Söyleyemiyor.'],
      ['riza', 'Kırk yıl... kırk yıl... ben bunu...'],
      ['sevgul', 'Rıza. Sus. Ağlama. Tansiyonun çıkar. Nermin, ölç şunun tansiyonunu.'],
      [N, 'Eczacı Nermin Hanım tansiyon aletini çıkarıyor. Minibüs hareket halinde. Rıza Dayı’nın koluna sarıyor. Pompalıyor. Bütün minibüs susuyor. Nermin Hanım bakıyor. “On üç beş” diyor. “Normal. Bir mahkemeye giden adam için çok normal.” Bütün minibüs alkışlıyor.'],
      [N, 'Annen yanına oturuyor. Elini tutuyor. Kırk yıllık bankacı eli. Sıkıyor. “Kasada her şey tamam” diyor, fısıltıyla. “Ben kontrol ettim. Üç kere. Bugün ne olursa olsun, kasa tamam.” Sonra durup ekliyor: “Babana söyledim dün gece. Mezarına. ‘Bizimki esnaf oldu’ dedim.”']],
      next: 'j_c' },

    j_c: { set: 'resmi_daire', mood: 'safak', on: ['sevgul', 'tuncay'], tepki: [{ satir: 3, secenekler: [{ t: 'Tabure de tanık!', y: 1, ifade: 'kahkaha', cevap: 'Kırk yıllık tanık!' }, { t: '(sırana geç)', y: 0 }, { t: 'Teyze, bırak onu.', y: -1, cevap: 'Bırakmam. Hissedarım.' }] }], lines: [
      [N, 'Sabah sekiz buçuk. Çağlayan. Adliyenin girişi. Bir güvenlik kapısı, bir bant, bir röntgen cihazı. On beş kişilik bir mahalle sıraya giriyor. Bir de bir tabure.'],
      [N, 'Sevgül Teyze katlanır taburesini banda koyuyor. Röntgenden geçiyor. Görevli ekrana bakıyor. Bir daha bakıyor. “Bu ne teyze?” diyor.'],
      [N, 'Sevgül Teyze taburesini banttan alıyor. Açıyor. Kapının önüne koyuyor, oturuyor. Görevliye bakıyor, yukarıdan aşağı.'],
      ['sevgul', 'Kırk yıllık tabure bu oğlum. Rıza’nın Yeri’nin taburesi. Bugün mahkemeye o da girecek. Tanık.'],
      [N, 'Görevli bir süre düşünüyor. Sonra taburenin üstüne bir “Ziyaretçi” etiketi yapıştırıyor. Tabure içeri giriyor.'],
      [N, 'Kasap Necati’nin çantasından bir paket çıkıyor bantta. Bir kilo sucuk. Görevli kaşlarını kaldırıyor. Necati omuz silkiyor. “Kazanırsak” diyor. “Kutlama tostu.” Sucuk bir emanet dolabına giriyor, numara yedi.'],
      ['tuncay', 'Hoparlörü de mi bırakacağım? Abi, bu hoparlörle yirmi beş yıl arabesk dinledim. Ayrılamayız.'],
      [N, 'Hoparlör emanet dolabı numara sekize giriyor. Tuncay dolabın kapağını okşuyor. “Bekle beni” diyor. Görevli gülmemeye çalışıyor. Beceremiyor.'],
      [N, 'Albay asansörün önünde herkesi sıraya diziyor. “Dördüncü kat! İkişer ikişer!” Asansör altı kişilik. On beş kişi, bir tekerlekli sandalye, bir tabure. Albay merdiveni gösteriyor. Necmettin Bey bastonuna bakıyor. Sonra albaya.']],
      next: 'j0' },
    j0: { set: 'resmi_daire', mood: 'safak', on: ['hikmet', 'riza'], lines: [
      [N, 'Sabah sekiz kırk beş. Çağlayan Adliyesi. Turnikeler, kalabalık, cübbeler, dosyalar. Asliye Ticaret Mahkemesi, dördüncü kat. Bir koridor, bir bank, bir kapı.'],
      [N, 'Bankta Rıza Dayı. Bastonuyla. Ütülü yelek. Yanında Hikmet Bey. Yelekli, gözlüklü. İki ortak yan yana. Kırk yıl sonra bir adliye bankında.'],
      [N, 'Hikmet Bey cebinden bir peçeteye sarılı simit çıkarıyor. İkiye bölüyor. Yarısını Rıza Dayı’ya uzatıyor. Rıza Dayı bakıyor. “Susamlı mı?” diyor. “Susamlı.” Alıyor.'],
      [N, 'İki yaşlı adam bir adliye bankında simit yiyor. Susamlar ütülü yeleklere dökülüyor. Kimse silkelemiyor.'],
      [N, 'Avukat bey dosyayla geliyor. Kalın dosya. İçinde ne varsa: Kerem’in tutanağı, gaz şirketinin tutanağı ya da senin fotoğrafların, pet shop fişi, yorumların analizi, Cansu’nun telefonundaki mesajların fotoğrafları.'],
      [N, 'Karşı koridorda TostLab’in avukatları. Üç kişi. Pahalı takımlar, deri çantalar, laptoplar. Biri telefonda. Biri seni görünce gülümsüyor. Bir avukat gülümsemesi.'],
      [N, 'TostLab’in avukatlarından biri bir dosya sallıyor. “Hakaret ve iftira” yazıyor üstünde. Senin canlı yayınına karşı açılmış bir şikâyet. Mahkemede bunu kullanacaklar: dükkân sahibi bir şirketi karalamış.', 'ifsa_yayin'],
      [N, 'Kapı açılıyor. Bir mübaşir. “Rıza’nın Yeri, TostLab Gıda A.Ş. dosyası.” İçeri giriyorsunuz. Bir hâkim. Kırklarında, kadın, gözlüklü, yorgun. Önünde iki dosya. Bir saat. Saat dokuz.'],
      [N, 'Hâkim dosyayı açıyor. TostLab’in talebini okuyor. İhtiyati tedbir. Satış durdurulsun. Sonra karşı tarafa bakıyor. “Söyleyecekleriniz?” diyor. Avukat bey ayağa kalkacak. Ya da Cansu, arkada, tanık olarak gelmiş. Ya da sen.']],
      ipucu: 'Bir hâkim on dakika dinleyecek. Kimin konuştuğu, ne kadar ikna edici olacağını belirler.',
      choices: [
        { t: 'Avukat bey konuşsun. Dosya, tutanaklar, hukuk.', to: 'j0b', set: 'durusma_avukat' },
        { t: '“Sayın hâkim, bir tanığımız var. TostLab’in eski büyüme müdürü.”', to: 'j0b', set: 'durusma_cansu', if: 'cansu_guven' },
        { t: 'Sen kalk. “Sayın hâkim, ben bir tost dükkânı işletiyorum. Size bir fareyi anlatayım.”', to: 'j0b', set: 'durusma_sen', guven: { mahalle: +1 } }] },

    j0b: { set: 'resmi_daire', mood: 'safak', on: ['cansu', 'hikmet'], lines: [
      [N, 'Avukat bey kalkıyor. Sakin, yavaş, kırk yıllık bir avukatın sesiyle. Tutanaklar. Fiş. Mühür. Mesajlar. Her birini hâkimin masasına koyuyor, tek tek. Hâkim okuyor. Kaşları kalkıyor. “21.00 şalter.” Bir kere daha okuyor.', 'durusma_avukat'],
      [N, 'Cansu kalkıyor. TostLab’in avukatları bir an donuyor. Eski müdürleri. Cansu kürsünün önüne geliyor. Telefonunu çıkarıyor, şirket telefonunu, iade etmemiş. Mesajları gösteriyor, kendi sesiyle anlatıyor. “Bu benim şirketimdi. Ben bunu yapmadım. Ama gördüm. Ve görmezden gelemem.”', 'durusma_cansu'],
      [N, 'TostLab’in avukatlarından biri itiraz ediyor. “Gizlilik sözleşmesi!” Hâkim elini kaldırıyor. “Suç teşkil eden fiillerin bildirimi gizlilik kapsamında değildir” diyor. Bir avukat oturuyor.', 'durusma_cansu'],
      [N, 'Kalkıyorsun. Hâkim kaşlarını kaldırıyor. Bir tostçu, bir ticaret mahkemesinde, avukatı varken söz istiyor. Ama izin veriyor. Anlatıyorsun. Bir ayakkabı kutusu, delikli. Beyaz bir fare, kırmızı gözlü. Gece ikide arka avlu. Bir kesik mühür. Karanlıkta mumlar. Bir mahalle.', 'durusma_sen'],
      [N, 'Hâkim dinliyor. Kalemi elinde ama yazmıyor. Sonra bir şey soruyor, kendi kendine gibi: “Fare ne oldu? Fareye ne oldu?” Söylüyorsun. Hâkim gülümsüyor. Bir an. Sonra ciddileşiyor. Dosyayı kapatıyor.', 'durusma_sen'],
      [N, 'Hâkim kararını yazıyor. Uzun sürmüyor. On dakika. Okuyor: “İhtiyati tedbir talebinin reddine. Davacının sunduğu belgelerle, ön satış sözleşmesinin feshine ilişkin itirazının ciddi olmadığı, davacı aleyhine suç duyurusunda bulunulmasını gerektirir nitelikte deliller bulunduğu anlaşılmakla...”'],
      [N, 'Reddedildi. Rıza Dayı bastonunu yere vuruyor, bir kere. Hikmet Bey gözlüğünü çıkarıyor. TostLab’in avukatları dosyalarını topluyor, sessizce. Biri telefonla konuşmaya başlıyor, koridora çıkarken.'],
      [N, 'Saat dokuz otuz. Noter Şişli’de. Saat onda. Yarım saat. Taksi. Çağlayan’dan Şişli’ye, sabah trafiğinde, yarım saat.']],
      route: [['son_kampanya_yok', 'j_buruk'], ['mahalle<=1', 'j_buruk'], ['', 'j0c']] },

    j_buruk: { set: 'resmi_daire', on: ['hikmet', 'riza'], lines: [
      [N, 'Noterin önü. Saat on. Hikmet Bey, avukat, sen, Rıza Dayı. Melis telefonda, tabloya bakıyor. Yüzü bembeyaz.'],
      [N, 'Sayaç: dört milyon sekiz yüz bin. Peşinat beş milyon. İki yüz bin eksik. Son gece kapılar açılmadı. Mahalle yorulmuştu. Ya da sen mahalleyi yormuştun. Bir kavga, bir fenomen, bir zam, bir ret. Kırk yıllık bir mahalle bir ayda yoruldu.'],
      [N, 'Hikmet Bey sana bakıyor. Sonra Rıza Dayı’ya. “Bir gün daha beklerim” diyor. “İki gün. Ama torunumun ameliyatı cumartesi. Dolar. Bekleyemem.”'],
      [N, 'Rıza Dayı bastonuna dayanıyor. Bir şey söylemiyor. Sonra elini omzuna koyuyor. “Kepenk” diyor. “Bazen iner. İnerse inmesin diye ağlanmaz. İndirilir. Okşayarak.”']],
      ipucu: 'Bazı hikâyeler bir imzayla bitmez. Ama bir kepenk inerken bile bir şey açık kalabilir.',
      choices: [
        { t: 'Hikmet Bey’in elini sık. “Torununuz iyileşsin.” Sonra Rıza Dayı’nın koluna gir.', to: 'e_kamyon', set: 'son_kamyon' }] },

    j0c: { set: 'sokak', on: ['tuncay', 'cansu'], tepki: [{ satir: 3, secenekler: [{ t: 'Kuzen haritası bu!', y: 1, ifade: 'kahkaha', cevap: 'Haritada yok ama var!' }, { t: '(tutun)', y: 0 }, { t: 'Yavaş, Rıza Dayı var!', y: -1, cevap: 'Rıza abi hızı sever!' }] }], lines: [
      [N, 'Adliyenin önü. Saat dokuz kırk. Noter saat onda. Şişli. Çağlayan’dan Şişli yirmi dakika. Trafik varsa kırk. İstanbul’da her zaman trafik var.'],
      [N, 'Minibüs. Herkes biniyor. Rıza Dayı’nın sandalyesi kaldırılıyor. Tuncay şoförün yanında, harita uygulamasıyla. Uygulama “kırk iki dakika” diyor. Tuncay telefona bağırıyor. “Kırk iki dakika olmaz!”'],
      [N, 'Şoför Tuncay’ın kuzeni. Bir şey söylemeden ara sokaklara giriyor. Kağıthane’nin arka sokakları. Bir pazar yerinin ortasından. Bir düğün salonunun otoparkından. Bir okulun önünden, çocuklar el sallıyor.'],
      ['cansu', 'Bu... bu yol haritada yok.'],
      ['tuncay', 'Kuzenim yirmi yıl servis şoförlüğü yaptı. İstanbul onun haritası. Uygulamalar onu kopyalıyor.'],
      [N, 'Bir yokuş. Minibüs inliyor. Rıza Dayı sandalyesinde sallanıyor. Sevgül Teyze taburesini tutuyor. Albay herkesi “tutunun” diye uyarıyor, askerî tonla. Necmettin Bey gazetesini kaybediyor, Cemal Abi yakalıyor.'],
      [N, 'Bir kırmızı ışık. Minibüs duruyor. Yanında bir TostLab kurye motoru. Turuncu çanta. Kurye camdan içeri bakıyor, Rıza Dayı’yı görüyor, tanıyor. Bir an. Sonra başparmağını kaldırıyor. Işık yeşil.'],
      [N, 'Rıza Dayı başparmağına bakıyor. “Bu çocuk da tost yer” diyor. “Turuncu çantayla bile.”'],
      [N, 'Saat dokuz elli beş. Şişli. Noterin önü. Bir apartman. Minibüs kaldırıma çıkıyor. Bir trafik polisi düdük çalıyor. Kerem minibüsten iniyor, üniformalı. Polise bir şey söylüyor. Polis düdüğünü indiriyor. “Beş dakika” diyor.'],
      [N, 'Herkes iniyor. Rıza Dayı sandalyeyi reddediyor. “Noterin merdivenini kendim çıkarım” diyor. Tuncay koluna giriyor. Hikmet Bey önden koşuyor, nefes nefese, kendi minibüse binmişti, kimse sormadı neden. Saat dokuz elli yedi.']],
      next: 'j0d' },

    j0d: { set: 'sokak', on: ['hikmet', 'riza'], lines: [
      [N, 'Noterin kapısı. Apartmanın girişi. Hikmet Bey nefes nefese, telefonu titriyor. Görüntülü arama. Amerika. Gece yarısı orada.'],
      [N, 'Ekranda bir hastane yatağı. Bir çocuk. On bir yaşında belki. Göğsüne bantlanmış bir kablo. Saçları dedesininki gibi, beyaza yakın bir sarı.'],
      [N, 'Çocuk ekrana yaklaşıyor. “Dede” diyor, Türkçe, aksanlı. “İmzaladın mı?” Hikmet Bey yutkunuyor. “Birazdan” diyor. “Birazdan, kuzum.”'],
      [N, 'Rıza Dayı Hikmet Bey’in omzunun üstünden ekrana bakıyor. Çocuk onu görüyor. Bıyığını görüyor. Gülüyor.'],
      [N, 'Rıza Dayı ekrana eğiliyor. “Sen domatesli tostçu musun?” diyor çocuk. “Annem anlattı. Peynirsiz tost yapan amca.” Rıza Dayı’nın bıyığı titriyor. “Benim” diyor. “İyileş de gel. Bir tane yaparım. Domatesli.”'],
      [N, 'Hikmet Bey telefonu kapatıyor. Gözlüğünü çıkarıyor. Bir şey söylemiyor. Rıza Dayı onun koluna giriyor, bastonunu öbür eline alarak. İki eski ortak, bir apartman kapısından, kol kola.']],
      next: 'j1' },
    j1: { set: 'resmi_daire', on: ['hikmet', 'riza', 'melis'], lines: [
      [N, 'Saat ona iki var. Şişli. Bir noter. Bir apartmanın ikinci katı. Merdivenlerden koşarak çıkıyorsun. Rıza Dayı arkada, Tuncay koluna girmiş, yavaş yavaş. Hikmet Bey önde, nefes nefese.'],
      [N, 'Noterin odası küçük. Bir masa, üç sandalye, bir mühür, bir Atatürk portresi. Ama oda dolu. Annen, Melis, Tuncay, Sevgül Teyze, Emre, Kerem üniformalı, Cansu kapının ağzında. Bir de kapının dışında, merdivenlerde, Feriköy’den gelen kırk kişi.'],
      [N, 'Noter yaşlı bir adam. Gözlüğünü indiriyor. Bu kalabalığa bakıyor. “Bir taşınmaz satışı mı, düğün mü?” diyor. Kimse gülmüyor ilk anda. Sonra Sevgül Teyze gülüyor. Sonra herkes.'],
      [N, 'Sözleşme masada. Satış bedeli: sekiz milyon. Peşin: beş milyon. Kalanı yirmi dört ayda. Alıcı: “Rıza’nın Yeri Mahalle Kooperatifi.” Kooperatifin temsilcisi olarak bir imza gerekiyor. Senin imzan.'],
      [N, 'Melis tabloyu son kez açıyor. Sayaç: beş milyon dört yüz bin. Peşinat tamam. Taksitler için güvence tamam. Gözleri dolu. “Tamam” diyor. “Tamam. Rakamlar tamam. Excel ağlamıyor.”'],
      [N, 'Melis çantasından bir dolma kalem çıkarıyor. Mavi mürekkep. Kapağında küçük bir etiket: “Islak imza için.” Noterin kaleminin yanına koyuyor. Bir şey demiyor.'],
      [N, 'Kapının dışından Emre’nin fısıltısı geliyor. Yayında. “Elli bin kişi” diyor telefona. “Sessiz olun. Noterdeyiz. Noterde sessiz olunur.” Elli bin kişi sessiz.'],
      [N, 'Kalem önünde. Mavi. Noterin kalemi. Bir imza. Bir dükkân. Kırk yıl. Ve bu odadaki herkes, kapının dışındaki herkes, sana bakıyor.'],
      [N, 'Telefonun titriyor. Bir mesaj. Bilinmeyen numara. TostLab’in yeni büyüme müdürü: “Son bir teklif. Şahsınıza. On iki milyon. Marka ve tarif. Mahallenin parası faiziyle iade edilir. Kimse zarar etmez. İmza atmadan önce düşünün.”', 'plan_cansu'],
      [N, 'Telefonun titriyor. Bir mesaj. Bilinmeyen numara. TostLab’in yeni büyüme müdürü: “Sözleşmeyi okumuştunuz. Son bir teklif. Şahsınıza. On iki milyon. Marka ve tarif. Mahallenin parası faiziyle iade edilir.”', 'cansu_dinle']],
      ipucu: 'Bir kalem, bir imza, bir oda dolusu insan. Bu hikâyenin nasıl biteceğine sen karar veriyorsun.',
      choices: [
        { t: 'İmzala. Kooperatif adına. Mühür bassın.', to: 'e_esnaf', set: 'son_esnaf' },
        { t: 'İmzala. Sonra Melis’e dön: “İmzadan sonra söyleyecektin. Söyle.”', to: 'e_melis', set: 'son_melis', if: 'melis>=4' },
        { t: 'İmzala. Sonra Kerem’e dön: “Bir uyarı borcun vardı.”', to: 'e_kerem', set: 'son_kerem', if: 'kerem>=4' },
        { t: 'İmzala. Sonra Tuncay’ı masaya çağır: “Ortak imzası da lazım.”', to: 'e_tuncay', set: 'son_tuncay', if: 'kavanoz_ortak' },
        { t: 'İmzala. Sonra Tuncay’ı masaya çağır: “Kavanozun sahibi de imzalasın.”', to: 'e_tuncay', set: 'son_tuncay', if: 'son_kampanya_tuncay' },
        { t: 'Kalemi bırak. Telefonu çıkar. On iki milyon.', to: 'e_franchise', set: 'son_franchise', if: 'plan_cansu' },
        { t: 'Kalemi bırak. Okuduğun sözleşmeyi hatırla. Telefonu çıkar.', to: 'e_franchise', set: 'son_franchise', if: 'cansu_dinle' },
        { t: 'Kalemi Emre’ye uzat. “Kooperatifin başkanı sen ol. Ben başka bir yerde lazımım.”', to: 'e_plaza', set: 'son_plaza', if: '!emre_yok' }] },

    ...sonlar
  }
};
