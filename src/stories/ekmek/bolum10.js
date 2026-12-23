import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 10 (final): "Ekmek Almaya Çıkmıştım"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Bu bölümde `son: true` yok; bölüm sonlarla (`end`) biter (sonlar.js).
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: ev/safak (iki hafta sonra), apartman (merdiven), sokak/safak (çarşı), kafe/safak (fırın), iskele (Doruk), ofis (Uykum Yatak),
//   iskele/gece (son akşam); karanlık yol: avukat_burosu/gece.
// KARAKTERLER: anne, gamze, hamdi, doruk, berk, mujgan, necdet, tuna.
// Okunan önceki bayraklar: sozlesme_imza, uyuyan_paylas, uc_fikir, ucu_*, itiraz_*, protokol_*, berk_*, mujgan_*, reklam_*, plan_*, tuna_*.
// Bu bölümün bayrakları: son_* (son karar).

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 10 · Ekmek Almaya Çıkmıştım', on: [], lines: [
      [N, 'İki hafta sonra. Pazartesi. Sabah yedi on iki. Alarm üçüncü kez çalıyor.'],
      [N, 'Tavanda Kapadokya’ya benzeyen çatlak hâlâ orada. Sen değiştin, çatlak değişmedi.'],
      [N, 'Telefonda videonun altındaki sayı: yedi milyon üç yüz bin. Dün de yedi milyon üç yüz bindi. Önceki gün de. Sayı durmuş. Bir saat gibi.'],
      [N, 'Gündemin ilk sırasında başka biri var. Taksim’de bir fıskiyeye düşen bir adam. Çıkarken “Ben sadece yürüyordum” diyor. Yorumlarda biri yazmış: “Ucunu da yedim’den beri en iyisi.” Senin cümlen artık bir ölçü birimi.'],
      [N, 'Muhasebe Katı grubundan mesaj. Müjgan Hanım: “Bugün kapanış yok. Herkes dokuzda masasında. İstisna yok.” Altında, ilk defa, bir kalp. Kendi mesajına kendi koymuş.']],
      next: 'j1' },

    j1: { set: 'apartman', on: [], lines: [
      [N, 'Merdiven. Pijamanın üstüne babanın montu. Banyo terliği. Bu sefer bilerek.'],
      [N, 'Ucu paspasta yok. Salonda, halının ortasında, annenin ayaklarının dibinde. Annen ona bir şiir okuyor. Ucu dinliyor, bir kulağı dik.', 'ucu_sahiplen'],
      [N, 'Ucu paspasta yok. Fırının kepenginin önünde, Hamdi Usta’nın taburesinin yanında. Sabah dörtten beri nöbette.', 'ucu_firin'],
      [N, 'Ucu paspasta. Şükran Teyze’nin tabağının başında. Kulağındaki sarı küpenin yanında yeni bir şey: bir künye. Üstünde senin numaran. “Gönüllü.”', 'ucu_ozgur'],
      [N, 'İkinci kat. Şükran Teyze’nin kapısı aralanıyor. Gözü terliğine iniyor, sonra ördeklere. “Hayırdır?” diyor. İki hafta önceki gibi. Ama bu sefer gülümsüyor.'],
      [N, '“Ekmek almaya mı?” diyor. “Al bakalım. Ama ucunu yeme. Benim için bir uç getir.” Kapı kapanıyor. İçeriden: “Nermin, bizimki yine pijamayla çıktı. Ama bu sefer mutlu.”']],
      next: 'j1b' },

    j1b: { set: 'sokak', mood: 'safak', on: [], lines: [
      [N, 'Beşiktaş Çarşı. Balıkçılar hortumla su sıkıyor. Kartal heykelinin başında iki güvercin. Belki aynı güvercinler. Tartışmaları da aynı.'],
      [N, 'Simitçi tablasını kuruyor. Seni görüyor. Başını sallıyor. “Benim simidimin susamı daha çok” diyor. Hâlâ kırgın. Ama bir simit uzatıyor. Ücretsiz.'],
      [N, 'Bir kurye motoruyla geçiyor. Durmuyor. Bakmıyor. Kimse bakmıyor. İki hafta önce bütün çarşı bakıyordu. Bir hafif hava var bugün. Unutulmanın havası.'],
      [N, 'Kafede çay içen iki emekli seni süzüyor. Biri öbürüne bir şey fısıldıyor. Öbürü başını sallıyor: “Gençler artık böyle.” İki hafta önceki cümle. Bir döngü kapanıyor.']],
      next: 'j2' },

    j2: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], tepki: [{ satir: 1, secenekler: [{ t: 'Günaydın usta.', y: 1, ifade: 'gulumse', cevap: 'Günaydın. Ucunu yedin mi?' }, { t: '(ekmeğe bak)', y: 0 }, { t: 'Taburen nerede?', y: -1, cevap: 'Taburede değilim artık. Ayaktayım.' }] }], lines: [
      [N, 'Hamdi Fırını. Raflar dolu. Tezgâhta Gamze. Kaşında un. Sol kaşında. Yer değiştirmiş yine.'],
      ['hamdi', 'Geldin. Ekmeğin ucunu yiyen geldi. İki sıcak mı? İki sıcak. Biri annene. Biri yolda.'],
      [N, 'Hamdi Usta ayakta. Elleri titremiyor. Doktor “bir saat ayakta, bir saat oturarak” demiş. Hamdi Usta bir saat ayakta, bir saat “düşünerek” duruyor.'],
      [N, 'Kasanın üstünde çerçeveli bir kâğıt: “Hamdi Fırını · 1979 · Tescil belgesi.” Altında Gamze’nin el yazısı: “Adımız bizde.”', 'gamze_tescil'],
      [N, 'Kasanın üstünde çerçeveli bir kâğıt parçası. Yırtılmış bir protokolün bir köşesi. Altında Gamze’nin el yazısı: “Hayır dediğimiz gün.”', 'protokol_imza'],
      [N, 'Tezgâhın köşesinde kurdeleyle bağlanmış uçlar. Bir karton: “Uç: on beş lira. Kalanı akşama kadayıf.” Kuyruk yok ama kartonun önünde bir sıra var. Üç kişi. Sadece uç için.', 'uc_fikir'],
      ['gamze', 'Altın Başak geçen hafta yeni bir teklif yaptı. Bu sefer sadece ekmek almak istiyorlar. Bizden. Toptan. Şubelerinde “gerçek ekmek köşesi” açacaklarmış. Babam “Ekmek gönderilmez, alınır” dedi. Gelip alıyorlar. Her sabah bir kamyonet.'],
      ['hamdi', 'Gelen alır. Kırk beş yıllık kural. Kamyonetle gelen de gelendir.'],
      [N, 'Gamze iki somunu kâğıda sarıyor. Torba yeşil. Harfler yeşil. Bir şey daha koyuyor içine, bir un kurabiyesi. “Bu benden” diyor. “Bugünün cezası.” Hangi iyiliğin cezası, söylemiyor.'],
      ['gamze', 'Babam sana bir şey soracak. Kendisi soramıyor, utanıyor. Ben soruyorum. Cumartesi sabahları dörtte gelir misin? Hamuru öğretecek. Ücretsiz. Yani sen ücretsiz, o ücretsiz.']],
      ipucu: 'Bir fırın, bir cumartesi sabahı, bir teklif. Ne cevap verdiğin, bu ailenin seni bundan sonra nerede göreceğini belirler.',
      choices: [
        { t: '“Gelirim. Dörtte. Okşayarak.”', to: 'j2b', set: 'son_hamur', guven: { gamze: +1, hamdi: +1 } },
        { t: '“Hamur sizin. Ben kira defterini tutarım. Ücretsiz.”', to: 'j2b', set: 'son_defter', guven: { hamdi: +1 } }] },

    j2b: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Hamdi Usta merdivenin başından bağırıyor: “Dörtte! Dört buçukta değil! Taş seni beklemez!” Gamze gülüyor. Kaşındaki un bir kere titriyor.', 'son_hamur'],
      [N, 'Gamze defteri tezgâhın üstünden sana kaydırıyor. Kenarında kırmızı soru işaretleri. Bugün bir tane. Bir tane kaldı. “Onu da sen sil” diyor.', 'son_defter'],
      [N, 'Kapıdan çıkarken zil bir kere çalıyor. Kırk beş yıllık zil. Sokakta sıcak ekmek kokusu, sırtında yeşil bir torba.']],
      next: 'j3' },

    j3: { set: 'iskele', mood: 'safak', on: ['doruk'], lines: [
      [N, 'Beşiktaş iskelesi. Sabah sekiz. Vapur yanaşıyor, halat atılıyor, bir yolcu daha inmeden koşmaya başlıyor. Her şey aynı.'],
      [N, 'İskelenin önünde iki kişi. Birinin elinde tüylü, gri bir mikrofon. Öbürünün omzunda bir kamera. Kameranın arkasında Berk. Kulaklıkları yeni, kablosuz. Açıklamada adı yazıyor.', 'berk_affet'],
      [N, 'İskelenin önünde Doruk. Tek başına. Pamuk bir elinde, telefon öbüründe, kendini çekiyor. Kamera tutan yok. Doruk bunu sorun etmiyor, kendi kendine konuşuyor.', 'berk_tehdit'],
      ['doruk', 'Dört yüz yirmi bin. Altı yüz kırktan düştü. Kanal normal hayatına dönüyor. Tuna’nın teklifi de düştü. Yüz bin liraya. Sonra elli bine. Sonra aramadı.'],
      ['doruk', 'Ama dün biri yazdı. Bir belediye. Gerçek bir belediye. “Mahalle mahalle dolaşın, insanların derdini sorun, biz de çözmeye çalışalım.” Sokak Ne Diyor, belediyeyle. Babam duysa güler. Vapurda çay satan biri belediyeye soru soruyor.'],
      [N, 'Doruk Pamuk’u sana uzatıyor. “Bir soru sor bana” diyor. “Hiç kimse bana soru sormaz. Sen sordun bir kere. Bir daha sor.”'],
      [N, 'Pamuk’u alıyorsun. Doruk’a uzatıyorsun. Soruyu biliyorsun. Ama bugün sormuyorsun. Henüz.'],
      ['doruk', 'Belediye işi için iki kişi lazım. Biri soru sorar, biri dinler. Ben sorarım. Sen dinler misin? Cumartesi öğleden sonraları. Sabahları fırın varsa.']],
      ipucu: 'Bir mikrofon, bir belediye, cumartesi öğleden sonraları. Ne dediğin, bu sesin kimin yanında duyulacağını belirler.',
      choices: [
        { t: '“Varım. Sen sor, ben dinlerim. Sonra yer değiştiririz.”', to: 'j3b', set: 'son_belediye', guven: { doruk: +1 } },
        { t: '“Ben izlerim. Bu senin işin. Ben ekmek almaya çıkarım.”', to: 'j3b', set: 'son_izle' }] },

    j3b: { set: 'iskele', mood: 'safak', on: ['doruk'], lines: [
      [N, 'Doruk Pamuk’u havaya kaldırıyor. Bir martı merakla bakıyor. “Anlaştık” diyor Doruk. “Ama yer değiştirdiğimizde sen benim soruma cevap vereceksin. Kaçmak yok.”', 'son_belediye'],
      [N, 'Doruk başını sallıyor. “İzle” diyor. “İzleyen de bir şey yapıyordur. Annem hep öyle derdi. Annem hiçbir şey izlemezdi ama.” Gülüyorsunuz.', 'son_izle'],
      [N, 'Vapur kalkıyor. Doruk bir yolcuya koşuyor, Pamuk önde. “Günaydın! Bir soru, otuz saniye, söz!” Yolcu kaçmaya çalışıyor. Sağa. Doruk da sağa.']],
      route: [['sozlesme_imza', 'j3k'], ['', 'j4']] },

    j3k: { set: 'iskele', mood: 'safak', on: ['doruk'], lines: [
      [N, 'Telefonun titriyor. Tuna. “Ofis, dokuz. Yeni bir yüz bulduk. Senin gözüne ihtiyacım var. Sözleşme. Madde on dört.”'],
      [N, 'Doruk mesajı görüyor. Bir şey demiyor. Pamuk’u senden geri alıyor, nazikçe. “Git” diyor. “Sözleşme sözleşmedir. Ben bunu biliyorum, ben de az kalsın imzalıyordum.”']],
      route: [['uyuyan_paylas', 'j_kara'], ['', 'j4']] },

    j_kara: { set: 'avukat_burosu', mood: 'gece', on: ['tuna'], lines: [
      [N, 'Maslak. Kat on dört. Gece. Ofiste kimse yok, sadece ekranlar. Mezarlık duvarı. Senin fotoğrafının altında artık bir sayı var: “Ucunu da Yedim · 14 gün.”'],
      [N, 'Yanında yeni bir fotoğraf. Hamdi Usta, un çuvallarının üstünde, uyuyor. Senin çektiğin. Altında: “Tükenen Usta · 9 gün · 12 milyon.”'],
      ['tuna', 'Gördün mü? On iki milyon. Senin videonun neredeyse iki katı. Gözün var. Herkesin bir yüzü olur, ama göz az bulunur.'],
      [N, 'Tuna bir ekranı açıyor. Bir video. Bir metrobüs. Bir hemşire, uyuyakalmış, başı camda, üniforması üstünde. Kimse bilmiyor. Bin izlenme. Yükseliyor.'],
      ['tuna', 'Bul onu. Konuş onunla. Ya da konuşma. Konuşmasan daha iyi. Sözleşmesiz olanlar daha ucuz. Madde on dört. İçerik.'],
      [N, 'Telefonunda Gamze’nin son mesajı, on gün önceden: “Babamı neden çektin?” Cevap vermedin. Hâlâ vermedin.'],
      [N, 'Ekranda hemşire. Kalemin elinde. Sözleşmenin yanında bir boşluk. Bir isim yazılacak. Seninki mi, onunki mi?']],
      ipucu: 'Bir ekran, bir hemşire, bir boşluk. Ne yaptığın, bu hikâyenin kimin uykusuyla biteceğini belirler.',
      choices: [
        { t: 'Telefonu al. Hemşirenin videosunu kaydet. “Bulurum.”', to: 'e_ikinci', set: 'son_ikinci' },
        { t: 'Kalemi bırak. Fotoğrafını duvardan indir. Ama sözleşme sende kalıyor.', to: 'e_marka', set: 'son_marka' }] },

    j4: { set: 'ofis', on: ['mujgan', 'necdet'], lines: [
      [N, 'Dokuz. Merter. Uykum Yatak. Turnikede Cemal Abi. Kart yeşil. Cemal Abi yine rahatlıyor.'],
      [N, 'Vitrinde manken. Ördekli pijama hâlâ üstünde. Koltuğunun altında plastik ekmek. Necdet Bey kaldırtmamış. “Uğurlu” demiş.', 'reklam_evet'],
      [N, 'Vitrinde manken. Yanında el yazısı kâğıt hâlâ duruyor, yeni imzalarla: “Yüzünü satmadı. Saygı.” Kırk iki imza. Muhasebe katının hepsi.', 'reklam_hayir'],
      [N, 'Muhasebe katı. Kırk iki kişi başını kaldırmıyor. Herkes ekranında. Normal bir pazartesi. Ne güzel.'],
      [N, 'Masanda bir dosya. Yeni bir çeyrek kapanışı. Dört yüz kırk fatura. Bir de bir yapışkan not, Müjgan Hanım’ın el yazısı: “Kahve makinesi yine bir kuruş. Sizi bekliyor.”'],
      ['mujgan', 'Günaydın. Necdet Bey yönetim kurulunda bir şey söyledi. Bilmeniz lazım.'],
      [N, 'Müjgan Hanım bir kâğıt uzatıyor. Yönetim kurulu kararı. Bir satır: “Uykum Yatak çalışanlarına yılda bir gün ‘mazeretsiz izin’ hakkı tanınmıştır. Adı: Ekmek Günü.”'],
      ['mujgan', 'Kimse sebebini sormayacak. Kimse migren yazmayacak. Kimse babaanne öldürmeyecek. Bir gün. Ekmek almaya çıkmak için.'],
      [N, 'Necdet Bey asansörden iniyor. Muhasebe katına. Otuz yılda ilk defa. Elinde termos. Yatağı yok. Ayakta. Biraz şaşkın, ayakta durmaya alışık değil.'],
      ['necdet', 'Dün gece yedi saat uyudum. Yedi! Otuz yıldır bir yedi görmedim. Sana bir teşekkür borçluyum. Bir de Müjgan Hanım’a. Ona da borçluyum ama o borcu kendisi tutuyor, hesap kitap.'],
      ['necdet', 'Bir teklifim var. Pazarlamaya geç. Ekmek Günü’nün yüzü ol. Maaş iki katı. Ya da muhasebede kal. Müjgan Hanım seni istiyor. Bunu kendisi söylemez, ben söylüyorum.']],
      ipucu: 'Bir yüz, bir masa, iki maaş. Ne seçtiğin, pazartesi sabahlarının sana nasıl görüneceğini belirler.',
      choices: [
        { t: '“Muhasebede kalırım. Kahve makinesinin kuruşu beni bekliyor.”', to: 'j4b', set: 'son_muhasebe', guven: { mujgan: +1 } },
        { t: '“Pazarlamaya geçerim. Ama yüzümü ben seçerim, cümlemi de.”', to: 'j4b', set: 'son_pazarlama' }] },

    j4b: { set: 'ofis', on: ['mujgan', 'necdet'], lines: [
      [N, 'Müjgan Hanım kahvesinden bir yudum alıyor. Kupanın üstünden sana bakıyor. Ağzının kenarı kıpırdıyor. Bu sefer bastırmıyor. “Mavi klasör” diyor. “Üçüncü raf.”', 'son_muhasebe'],
      [N, 'Necdet Bey elini sıkıyor. Ayakta. “Cümleni sen seç” diyor. “Ben bir kere seçtim, iki el yanakta. Hâlâ utanıyorum.” Müjgan Hanım bir şey demiyor. Kahvesini masana bırakıyor. Bir veda gibi değil. Bir ziyaret gibi.', 'son_pazarlama'],
      [N, 'Akşam altı. Turnikede kart yeşil. Cemal Abi el sallıyor. Merter’den Beşiktaş’a bir saat. Yol boyunca kimse “Ucunu da yedim” demiyor. Bir kişi hariç. Kendin. İçinden.']],
      next: 'j5' },

    j5: { set: 'iskele', mood: 'gece', on: ['anne', 'gamze', 'doruk', 'hamdi'], lines: [
      [N, 'Akşam. Beşiktaş iskelesi. Rıhtımın kenarı. Biri bir masa kurmuş. Biri bir örtü sermiş. Annen. Masada ekmek, peynir, domates, bir tencere menemen. Taşımış. Tencereyle.'],
      ['anne', 'İki hafta önce bu rıhtımda bir cümle doğdu. Bugün o cümlenin iki haftalık mevlidi. Şaka. Doğum günü. Bir cümlenin doğum günü olur mu? Olur. Ben karar verdim.'],
      [N, 'Masanın etrafında herkes. Hamdi Usta, taburesiyle. Gamze, kaşında un. Doruk, Pamuk’la. Şükran Teyze, Şevket Amca, simitçi. Kartal heykelinin yanındaki ayakkabı boyacısı bile.'],
      [N, 'Masanın ucunda Müjgan Hanım. Kahve kupası elinde. Bakiye. Kimse onu çağırmadı. Annen çağırmış. “Biz ikimiz” demiş, “bu cümlenin iki yayıncısıyız.”', 'mujgan_yaninda'],
      [N, 'Berk masanın kenarında. Kamerası kapalı. Bir lahmacun paketi getirmiş. Perşembe değil. Yine de getirmiş.', 'berk_affet'],
      [N, 'Sevim Teyze bir sandalyede. Mendil elinde. Davul yok ama bir çay kaşığıyla bardağa vuruyor biri. Teyze kalkıyor. Bir halay adımı.', 'halay_yardim'],
      [N, 'Ucu masanın altında. Bütün ekmeklerin uçları önüne düşüyor. Her biri bir kere. Ucu hepsini kibarca alıyor.'],
      ['doruk', 'Bir soru soracağım. Kayıt yok. Pamuk kapalı. Sadece soru. Hayatta en büyük pişmanlığın ne?'],
      [N, 'Herkes susuyor. Vapur düdüğü. Bir martı. İki hafta önce bu soruya bir cevap verdin ve hayatın değişti. Şimdi masada herkes, bir tencere menemen, bir köpek, bir cümlenin doğum günü.'],
      [N, 'Elinde bir ekmek. Hamdi Fırını’ndan. Ucu yerinde. Ne yapacaksın?']],
      ipucu: 'İki hafta, bir cümle, bir masa. Bu ekmeğin ucunu kime uzattığın, bu hikâyenin kimin yanında, hangi sabahta biteceğini belirler.',
      choices: [
        { t: 'Ucunu kopar. Doruk’a uzat. “Henüz yok. Sor bana her sabah.”', to: 'e_doruk', set: 'son_doruk', if: 'doruk>=4' },
        { t: 'Ucunu kopar. Gamze’ye uzat. Sonra kaşındaki unu sil.', to: 'e_gamze', set: 'son_gamze', if: 'gamze>=4' },
        { t: 'Ucunu kesmeden Hamdi Usta’ya ver. “Usta, buna bir tabela lazım: Uççu.”', to: 'e_uc', set: 'son_uc', if: 'uc_fikir' },
        { t: 'Ucunu Ucu’ya ver. Telefonunu çıkar. “Bundan sonra ünlü olan o.”', to: 'e_ucu', set: 'son_ucu', if: 'ucu_sahiplen' },
        { t: 'Cebindeki altın kalemi masaya koy. “Benim cümlem artık bir başkasının ağzında.”', to: 'e_marka', set: 'son_marka', if: 'sozlesme_imza' },
        { t: 'Ucunu yolda yer gibi kendin ye. “Ben sadece ekmek almaya çıkmıştım.” Kalanını annene ver.', to: 'e_ekmek', set: 'son_ekmek' }] },

    ...sonlar
  }
};
