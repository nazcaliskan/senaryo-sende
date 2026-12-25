import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 1: "Ucunu da Yedim"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: ev/gece (soğuk açılış), ev/safak (Abbasağa'daki ev), apartman (merdiven), kafe/safak (Hamdi Fırını),
//   sokak/safak (Beşiktaş Çarşı), iskele/safak (Beşiktaş iskelesi), ev (öğlen), kafe (akşam fırın), ev/gece.
// KARAKTERLER: anne, gamze, hamdi, doruk, berk, mujgan (mesajla).
// Büyük kararlar: k1_bahane_yalan / k1_bahane_durust (a1), k1_izin_ver / k1_izin_yok (a6).
// Sonraki bölümlerin okuduğu küçük bayraklar: bahane_babaanne, ekmek_ver, ucu_kos, gece_doruk.

export const cast = {};

export const bolum1 = {
  start: 'a0',
  gorevler: [
    { id: 'e1_ekmek', ad: 'Sadece ekmek al', alt: 'Annen menemene iki sıcak ekmek istedi. Basit bir iş.',
      adimlar: [{ id: 'iyilik', ad: 'Son sıcak ekmeği paylaş' }, { id: 'mujgan', ad: 'Müjgan Hanım’ı yatıştır' }, { id: 'anne', ad: 'Annene sabahı sırayla anlat' }],
      gerek: 2,
      odul: { guven: { hamdi: +1 }, not: 'Hamdi Usta sana biraz daha güveniyor.' } }],
  nodes: {
    a0: { set: 'ev', mood: 'gece', soguk: true, on: ['anne'], lines: [
      [N, 'Saat dokuz kırk. Komodinin üstündeki telefon o kadar sık titriyor ki kendi kendine kenara doğru kayıyor.'],
      [N, 'Ekranda kendi yüzün var: lacivert pijama, üstünde küçük sarı ördekler, koltuğunun altında bir ekmek. Videonun altındaki sayı sen bakarken bir milyon iki yüz binden üç yüz bine çıkıyor.'],
      ['anne', 'Teyzen on birinci kez gönderdi! “Bu bizimki mi?” diyor. Bizimki tabii, ördekleri ben aldım!'],
      [N, 'Oysa bu sabah yalnızca ekmek almaya çıkmıştın.']],
      next: 'a1' },

    a1: { set: 'ev', mood: 'safak', bolum: 'Bölüm 1 · Ucunu da Yedim', soru: 'Müjgan Hanım’a ne yazacaksın?', lines: [
      [N, 'Sabah yedi on iki. Alarm üçüncü kez çalıyor, sen üçüncü kez erteliyorsun.'],
      [N, 'Dün gece ikiye kadar Merter’deydin. Uykum Yatak’ın muhasebe katında çeyrek kapanışı vardı; dört yüz on iki faturanın içinde kaybolan tek bir kuruşu gece bir elli sekizde buldun. Işıkları sen kapattın.'],
      [N, 'Telefona “Muhasebe Katı” grubundan bir mesaj düşüyor. Müjgan Hanım: “Kapanışın ikinci günü. Herkes sekiz buçukta masasında. İstisna yok.”'],
      [N, 'Altına üç kişi hemen “Tamam Müjgan Hanım” yazmış. Tavana bakıyorsun. Bütün vücudun aynı şeyi söylüyor: bugün olmaz.'],
      [N, 'Parmakların özel mesaj kutusunu açıyor.']],
      ipucu: 'Bugün yazdığın cümle, bu akşam dört milyon kişinin gördüğü bir videonun yanında okunacak.',
      choices: [
        { t: '“Sabah migrenim tuttu, gelemeyeceğim. Kusura bakmayın.”', to: 'a1b', set: 'k1_bahane_yalan',
          buyuk: 'Müjgan Hanım’a migren dedin. Bu yalan bir videoyla yan yana duracak.' },
        { t: '“Babaannemi gece hastaneye kaldırdık, yanındayım.”', to: 'a1b', set: ['k1_bahane_yalan', 'bahane_babaanne'], guven: { mujgan: -1 },
          buyuk: 'Babaanneni hastaneye yatırdın. Babaannen on beş yıl önce öldü.' },
        { t: '“Bugün gelemiyorum. Dün geceden sonra tükendim, bir gün lazım. Yarın buradayım.”', to: 'a1b', set: 'k1_bahane_durust', guven: { mujgan: +1 },
          buyuk: 'Müjgan Hanım’a doğruyu yazdın. Bunu hatırlayacak.' }] },

    a1b: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Mesaj gidiyor, iki tik maviye dönüyor. Müjgan Hanım bir yazıyor, bir duruyor. Sonunda tek satır geliyor: “Geçmiş olsun. Işığa çıkmayın.”', '!bahane_babaanne'],
      [N, 'Müjgan Hanım hemen cevap veriyor: “Çok geçmiş olsun. Hangi hastane? Şirket adına çiçek gönderelim.” Babaannen sen on bir yaşındayken öldü; parmakların klavyenin üstünde donuyor.', 'bahane_babaanne'],
      [N, 'Uzun bir sessizlikten sonra cevap geliyor: “Anladım. Yarın sekiz buçuk. Kahveyi ben ısmarlarım.” Müjgan Hanım’ın kimseye kahve ısmarladığını hiç görmedin.', 'k1_bahane_durust'],
      [N, 'Mutfaktan tava sesi geliyor. Annen kapıda beliriyor; emekli edebiyat öğretmeni Nurhan Hoca, elinde tahta kaşık, gözlüğü başının üstünde.'],
      ['anne', 'Uyandın mı? Menemen yapıyorum ama evde ekmek yok. Hamdi’ye in, iki sıcak al.'],
      ['anne', 'Bir de üstünü değiştir. O pijamayla sokağa çıkılmaz.'],
      [N, 'Pijamana bakıyorsun. Fırın köşede, beş dakikalık yol. Montunu pijamanın üstüne geçirip terlikle kapıdan çıkıyorsun.']],
      next: 'a2' },

    a2: { set: 'apartman', lines: [
      [N, 'İkinci katta Şükran Teyze’nin kapısı aralık. Teyze paspasını silkelerken seni görüyor, gözü önce terliğine, sonra ördeklere gidiyor.'],
      [N, '“Ördekli pijamayla mı ekmeğe gidiyorsun?” diye soruyor. “Ben de yarım ekmek isterim, bayatından olsun. Sıcak midemi bozuyor.”'],
      [N, 'Merdivenin altında posta kutuları var. Seninkinden bir zarfın ucu görünüyor: Uykum Yatak’ın yıllık “En İyi Çalışan” anketi. Adının yanına kimse bir şey yazmamış.']],
      ipucu: 'Şükran Teyze mahallede her şeyi duyar. Ne duyacağına sen karar veriyorsun.',
      choices: [
        { t: '“Getiririm teyze. Bir de aramızda kalsın, ben bugün hastayım.”', to: 'a3', set: 'sukran_sir' },
        { t: '“Moda bu teyze, Avrupa’da herkes böyle çıkıyor.”', to: 'a3', set: 'sukran_moda', guven: { anne: -1 } }] },

    a3: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Hamdi Fırını Beşiktaş Çarşı’nın en dar sokağında, 1979’dan beri aynı yerde. Kapıyı açınca içerisi sıcak ekmek ve odun kokuyor.'],
      [N, 'Tezgâhın arkasında Hamdi Usta’nın kızı Gamze duruyor. Saçlarını kalemle tutturmuş, sol kaşında un var. Sana bakıp gülmemek için dudağını ısırıyor.'],
      ['gamze', 'Hayırdır, pijama partisi mi var?'],
      ['gamze', 'Şaka şaka. Sana iki sıcak kaldı, son tepsi. Babam yenisini koydu ama yarım saat sürer.'],
      [N, 'Tam o sırada arkandan zil çalıyor. Elinde bastonuyla Şevket Amca giriyor, nefes nefese. “Kızım” diyor, “bana sıcak bir tane. Hanım hastanede, ona götüreceğim.”'],
      [N, 'Gamze tepsiye bakıyor, sonra sana. Rafta iki sıcak ekmek var. Bir de dünden kalma, sertleşmiş bir somun.']],
      sure: 10, soru: 'Son sıcak ekmeği kime veriyorsun?',
      ipucu: 'Bu fırında kimin neyi kime verdiği unutulmaz.',
      choices: [
        { t: '“Amcaya ver birini. Ben bir sıcak, bir dünkü alırım.”', to: 'a3b', set: 'ekmek_ver', guven: { hamdi: +1, gamze: +1 }, adim: 'e1_ekmek.iyilik' },
        { t: '“Ben sıradaydım ama. Annem bekliyor.”', to: 'a3b', set: 'ekmek_al', guven: { gamze: -1 } },
        { t: 'Bir şey deme. Gamze karar versin.', to: 'a3b', set: 'ekmek_sus', varsayilan: true }] },

    a3b: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gamze bir sıcak ekmeği Şevket Amca’ya sarıyor, birini de sana. Dünkü somunu poşetin dibine koyuyor. Amca kapıdan çıkarken sana başıyla teşekkür ediyor.', 'ekmek_ver'],
      [N, 'Gamze iki sıcak ekmeği sana uzatıyor. Şevket Amca rafa bakıp bir şey demiyor; dünkü somunu alıp bastonuna yaslanarak çıkıyor.', 'ekmek_al'],
      [N, 'Gamze bir an bekliyor, sonra bir sıcağı amcaya, birini sana veriyor. “Senin ötekin dünden, kusura bakma” diyor.', 'ekmek_sus'],
      [N, 'Fırının ağzından Hamdi Usta çıkıyor. Altmış yedi yaşında, kolları una bulanmış. Önlüğünün cebinden çıkardığı yarım ekmeği sana uzatıyor.'],
      ['hamdi', 'Bu da Şükran’ın. Bayat istemiştir, bilirim.'],
      ['hamdi', 'Sıcak ekmeğin ucu yolda yenir, evlat. Eve tam gidiyorsa sıcak değil demektir.'],
      [N, 'Cebine uzanıyorsun; cüzdan yok. Montun cebinde yalnızca bir anahtar ve bir öksürük pastili var.'],
      ['gamze', 'Akşam getirirsin. Deftere yazıyorum: ördekli müşteri, iki ekmek.']],
      next: 'a3c' },

    a3c: { set: 'kafe', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Gamze tezgâhın altından kalın, kareli bir defter çıkarıyor. Sayfaların kenarında kırmızı kalemle çizilmiş soru işaretleri var. Birinin yanında yalnızca “Kira?” yazıyor.'],
      ['gamze', 'Bakma öyle. Binayı geçen ay biri satın aldı. Yeni sahibi kirayı üç katına çıkaracakmış.'],
      [N, 'Defteri kapatıp kaşındaki unu elinin tersiyle siliyor. Un, kaşından alnına geçiyor.']],
      ipucu: 'Gamze bunu kimseye anlatmıyor. Sana neden anlattığını sen de bilmiyorsun.',
      choices: [
        { t: '“Hamdi Usta biliyor mu?”', to: 'a4', set: 'g1_gamze_baba', guven: { gamze: +1 } },
        { t: '“Ben muhasebeciyim. Defteri bir gün bana göster.”', to: 'a4', set: 'g1_gamze_defter', guven: { gamze: +1 } },
        { t: '“Alnına geçti un.”', to: 'a4', set: 'g1_gamze_un' }] },

    a4: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Gamze cevap vermeden önce ekmeği tezgâhtan sana doğru itiyor. “Babam bilmiyor” diyor sonunda. “Bilirse fırını kendi eliyle kapatır, o kadar inatçıdır.”', 'g1_gamze_baba'],
      [N, 'Gamze kaşını kaldırıyor. “Sen bir göster önce para cüzdanını” diyor, ama defteri çekmeceye değil tezgâhın üstüne koyuyor.', 'g1_gamze_defter'],
      [N, 'Gamze aynaya bakmadan alnını siliyor; un bu sefer burnuna geçiyor. “Git hadi” diyor. “Menemen soğuyacak.”', 'g1_gamze_un'],
      [N, 'Çarşı yeni uyanıyor. Balıkçı tezgâhını suluyor, simitçi tablasını kuruyor. Koltuğunun altındaki ekmek hâlâ sıcak.'],
      [N, 'Hamdi Usta’nın dediğini yapıyorsun: ucunu koparıp ağzına atıyorsun. Kabuğu çıtırdıyor, içi buhar gibi. Kartal heykelinin önünden iskeleye doğru yürürken bir ısırık daha alıyorsun.']],
      next: 'a5' },

    a5: { set: 'iskele', mood: 'safak', on: ['doruk', 'berk'], lines: [
      [N, 'İskelenin önünde küçük bir kalabalık var. Ortada yirmili yaşlarının sonunda bir adam, elinde tüylü, beyaz bir mikrofon. Arkasında ince bir çocuk, kocaman bir kamerayla.'],
      [N, 'Mikrofonlu adam seni görüyor ve gözleri parlıyor. Önce pijamana, sonra ekmeğine bakıyor.'],
      ['doruk', 'Günaydın! Doruk ben, “Sokak Ne Diyor?” kanalı. Bir soru, on saniye. Hayatta en büyük pişmanlığınız ne?'],
      [N, 'Mikrofon burnunun ucunda duruyor. Ağzında hâlâ ekmek var. Düşünmeden konuşuyorsun.'],
      [N, '“Abi ben sadece ekmek almaya çıktım” diyorsun. “Ucunu da yedim.”'],
      [N, 'Kalabalık gülüyor. Tam o anda yandan sarı bir köpek fırlıyor, kulağında belediyenin sarı küpesi var. Ekmeği koltuğunun altından kapıp iskelenin ucuna doğru koşuyor.'],
      ['doruk', 'Hayır! Hayır, olamaz! Berk, çektin mi bunu?']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Ekmeğim!', y: 0, ifade: 'sasir', cevap: 'Ekmeğiniz efsane oldu!' }, { t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'İşte bu! Gülüyor!' }, { t: 'Kapat şu kamerayı!', y: -1, cevap: 'Tamam, tamam, kapadım.' }] }],
      next: 'a5b' },

    a5b: { set: 'iskele', mood: 'safak', on: ['doruk'], lines: [
      [N, 'Köpek iskelenin ucunda durup dönüyor, ekmek ağzında, kuyruğu sallanıyor. Sana bakıyor; seni oyuna çağırıyor gibi.']],
      ipucu: 'Bu köpek seni ilk kez görüyor. Son kez görmeyecek.',
      choices: [
        { t: 'Köpeğin peşinden koş.', to: 'a6', set: 'ucu_kos' },
        { t: '“Afiyet olsun” de, bırak.', to: 'a6', set: 'ucu_birak', guven: { doruk: +1 } }] },

    a6: { set: 'iskele', mood: 'safak', on: ['doruk', 'berk'], soru: 'Doruk videoyu yayımlayabilir mi?', lines: [
      [N, 'Köpeğin peşinden koşuyorsun, terliğinin biri iskelede kalıyor. Köpek ekmeği bırakmıyor; banklardan birinin altına girip sana dişlerinin arasından bakıyor. Pes ediyorsun.', 'ucu_kos'],
      [N, '“Afiyet olsun” diyorsun. Köpek bunu duymuş gibi bir bankın altına yatıp ekmeği kemirmeye başlıyor.', 'ucu_birak'],
      [N, 'Doruk yanına geliyor. Gülmekten gözleri yaşarmış ama sesi ciddi.'],
      ['doruk', 'Bak, bu çok iyi oldu. Ama ben kimsenin videosunu izinsiz koymam. Kanala yükleyeyim mi? İstersen yüzünü bulanıklaştırırım.'],
      [N, 'Arkasındaki çocuk, Berk, kamerayı indirmiş. Elinde dik tuttuğu bir telefon var; ekranına bakmadan cebine sokuyor. Kulağında kablolu bir kulaklık sallanıyor.'],
      [N, 'Doruk cevabını bekliyor. Annen menemenin başında ekmeği bekliyor.']],
      ipucu: 'Doruk bu soruyu her röportajda soruyor. Bu sefer cevabın onun da başına iş açacak.',
      choices: [
        { t: '“Koy abi. Yüzüm kalsın, ne olacak?”', to: 'a6b', set: 'k1_izin_ver', guven: { doruk: +1 },
          buyuk: 'Doruk’a izin verdin. Bu video artık ikinizin.' },
        { t: '“Koyma lütfen. İşe migren yazdım.”', to: 'a6b', set: 'k1_izin_yok', if: 'k1_bahane_yalan',
          buyuk: 'Doruk’a hayır dedin. O sözünü tutacak.' },
        { t: '“Koyma lütfen. Bugün işten izinliyim, patronum görmesin.”', to: 'a6b', set: 'k1_izin_yok', if: 'k1_bahane_durust',
          buyuk: 'Doruk’a hayır dedin. O sözünü tutacak.' }] },

    a6b: { set: 'iskele', mood: 'safak', on: ['doruk'], lines: [
      ['doruk', 'Süpersin! Akşama yüklerim. Kanalın adı “Sokak Ne Diyor?”, bir bak. Üç bin abonemiz var, çoğu benim teyzelerim.', 'k1_izin_ver'],
      ['doruk', 'Tamam, silerim. Söz. Berk, şu kaydı sil.', 'k1_izin_yok'],
      [N, 'Berk “sildim abi” diyor. Kameranın ekranına bakmıyor bile.', 'k1_izin_yok'],
      [N, 'Doruk mikrofonun tüylü başlığını okşuyor. “Bunun adı Pamuk” diyor. “Babamdan kalma. O da bu iskelede vapur çaycısıydı.”'],
      [N, 'Sonra cebinden buruşuk bir kartvizit çıkarıp sana veriyor, iskeleye bırakıp gittiğin terliğini de yerden alıp uzatıyor.'],
      ['doruk', 'Bir gün bir şey olursa ara. Ekmeksiz kaldın, borcum olsun.']],
      next: 'a6c' },

    a6c: { set: 'iskele', mood: 'safak', on: ['berk'], lines: [
      [N, 'Doruk simitçiye doğru koşturunca Berk’le iskelede yalnız kalıyorsunuz. Berk kulaklığının kablosunu parmağına dolayıp duruyor.'],
      ['berk', 'Bir şey sorabilir miyim? O cümle… Önceden mi düşündünüz, yoksa öyle mi çıktı ağzınızdan?'],
      [N, '“Öyle çıktı” diyorsun. Berk başını sallıyor, cebindeki telefona dokunuyor ama çıkarmıyor.'],
      ['berk', 'Saat kaç acaba? Benimkinin şarjı bitti de.'],
      [N, 'Kendi telefonuna bakıyorsun. Ekranın köşesinde sekiz sıfır dört yazıyor. Cümleyi bir dakika önce söylemişsin.']],
      ipucu: 'Berk’in sorusu basit. Cevabının ne kadar önemli olduğunu henüz bilmiyorsun.',
      choices: [
        { t: '“Sekiz sıfır dört. Neden soruyorsun?”', to: 'a7', set: 'berk_saat' },
        { t: '“Cümle benim ama, haberin olsun.” Gülerek söyle.', to: 'a7', set: 'berk_cumle', guven: { doruk: +1 } },
        { t: 'Omuz silk, eve yürü. Menemen soğuyor.', to: 'a7', set: 'berk_gec' }] },

    a7: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Eve iki terlikle ama ekmeksiz dönüyorsun; terliğini Doruk iskelede bulup vermişti. Elinde bir sıcak ekmeğin yarısı ve Şükran Teyze’nin bayatı var.', 'ucu_kos'],
      [N, 'Eve ekmeksiz dönüyorsun. Elinde bir sıcak ekmeğin yarısı ve Şükran Teyze’nin bayatı var.', 'ucu_birak'],
      [N, 'Annen menemeni masaya koymuş, kollarını kavuşturmuş bekliyor.'],
      ['anne', 'İki ekmek dedim. Bu ne? Bu bir ekmeğin anısı.'],
      ['anne', 'Dur. Anlatma hemen. Otur, baştan anlat. Sırayla. Ben sırasız hikâye dinlemem.']],
      next: 'g1sira' },

    g1sira: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Annen gözlüğünü burnuna indirip bekliyor; otuz yıl kompozisyon okumuş biri gibi.']],
      ipucu: 'Giriş, gelişme, sonuç. Köpek en sonda.',
      oyun: { tur: 'sira', soru: 'Annene sabahı sırayla anlat. İlk olandan başla.', hata: 3,
        kartlar: ['Müjgan Hanım’a mesaj', 'Annenin ekmek siparişi', 'Fırında son sıcak ekmek', 'Yolda ekmeğin ucu', 'İskelede mikrofon', 'Sarı köpek ekmeği kapıyor'],
        sonucMetni: { dogru: 'Annen başını sallıyor. “Tam not” diyor. “Yalnız sonuç bölümü eksik: ekmek nerede?”', yanlis: 'Annen elini kaldırıyor. “Köpek girişte olmaz, evladım. Köpek doruk noktasıdır.”' } },
      choices: [
        { t: 'Annene sabahı sırayla anlattın.', to: 'a7b', sonuc: 'dogru', guven: { anne: +1 }, adim: 'e1_ekmek.anne' },
        { t: 'Annene sabahı karışık anlattın.', to: 'a7b', set: 'g1_sira_karisik' }] },

    a7b: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Annen menemeni ekmeğin yarısıyla bölüştürüyor, büyük parçayı sana veriyor. Sonra telefonunu tripoda takıp masanın ucuna koyuyor.'],
      ['anne', 'Bugün “ki”nin yazımını anlatacağım. Otuz bin takipçim var, hepsi “ki”yi yanlış yazıyor.'],
      ['anne', 'Ben dersi çekerken sen de bir zahmet işine mesaj at. Hasta adam menemen yer mi?'],
      [N, 'Annen kayda başlıyor. Sen çay almak için kalkınca kameranın arkasından geçmen gerekiyor; ördekli pijamanın görüntüye girip girmeyeceğini hesaplıyorsun.']],
      ipucu: 'Annenin otuz bin öğrencisi var. Hepsi seni ilk kez görecek, ya da görmeyecek.',
      choices: [
        { t: 'Eğilip kameranın altından geç.', to: 'a7c', set: 'ders_egil' },
        { t: 'Kameraya el salla.', to: 'a7c', set: 'ders_el', guven: { anne: -1 } },
        { t: 'Arkadan fısılda: “Anne, ‘ki’ değil, ‘de’ diyecektin.”', to: 'a7c', set: 'ders_duzelt', guven: { anne: +1 } }] },

    a7c: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Kameranın altından geçerken çay bardağı tabağında şıngırdıyor. Annen hiç bozulmadan devam ediyor: “Arka plandaki ses, bağlaç olan ‘ki’ gibi, cümleye bir şey katmaz.”', 'ders_egil'],
      [N, 'El sallıyorsun. Annen cümlesinin ortasında duruyor, kamerayı kapatıp sana dönüyor. “Bir daha çekiyoruz” diyor. “Bu sefer yalnızca ben.”', 'ders_el'],
      [N, 'Annen bir an duruyor, sonra kameraya dönüp gülümsüyor. “Görüyorsunuz” diyor, “evde de denetleniyorum. Doğrusu ‘de’ olacaktı.”', 'ders_duzelt'],
      [N, 'Telefonun titriyor. Müjgan Hanım özelden yazıyor.']],
      next: 'g1mujgan' },

    g1mujgan: { set: 'ev', mood: 'safak', on: ['mujgan'], lines: [
      [N, 'Annen kameraya “Sevgili öğrencilerim” diye başlarken sen mutfağın köşesine çekiliyorsun.']],
      ipucu: 'Müjgan Hanım kısa yazar. Kısa cevap ister.',
      oyun: { tur: 'sohbet', kim: 'mujgan', soru: 'Müjgan Hanım yazıyor.', akis: [
        ['mujgan', 'Kapanış dosyasında kahve makinesinin faturası. Kuruşu siz mi buldunuz?'],
        ['mujgan', 'Babaanneniz nasıl?', 'bahane_babaanne'],
        ['mujgan', 'Başınız nasıl?', '!bahane_babaanne'],
        { secenek: [
          { t: 'Daha iyi, teşekkürler. Kuruşu ben buldum, bir elli sekizde.', y: 1, cevap: [['mujgan', 'Gördüm. Not aldım.'], ['mujgan', 'Kimse not almaz. Ben alırım.']] },
          { t: 'Ne kuruşu?', y: -1, cevap: [['mujgan', 'Anlaşıldı. Dinlenin.']] },
          { t: 'Yarın anlatırım.', y: 0, cevap: [['mujgan', 'Peki.']] }] },
        ['mujgan', 'Necdet Bey bugün yine yatağında toplantı yapacak. Gelmemeniz iyi oldu.'],
        { secenek: [
          { t: 'Yatağında mı?', y: 0, cevap: [['mujgan', 'Ayakkabılarıyla. Otuz yıldır uyuyamıyormuş. Konuşmayın bunu.']] },
          { t: 'Siz de bir gün izin alın Müjgan Hanım.', y: 1, cevap: [['mujgan', '…'], ['mujgan', 'Altı yıldır almadım. Belki.']] }] }],
        sonucMetni: { iyi: 'Müjgan Hanım bir şey daha yazıp siliyor. Sonra yalnızca “İyi günler” geliyor.', orta: 'Müjgan Hanım “Görüşürüz” yazıp çıkıyor.', kotu: 'Müjgan Hanım mesajı okuyup cevap vermiyor.' } },
      choices: [
        { t: 'Müjgan Hanım’ı yatıştırdın.', to: 'a7d', sonuc: 'iyi', guven: { mujgan: +1 }, adim: 'e1_ekmek.mujgan' },
        { t: 'Müjgan Hanım’la kısa yazıştın.', to: 'a7d', set: 'g1_mujgan_kisa' }] },

    a7d: { set: 'apartman', on: ['anne'], lines: [
      [N, 'Öğleden sonra kapı çalıyor. Şükran Teyze, başında örgü bereyle, bayat ekmeğini almaya gelmiş. Poşeti alıyor ama gitmiyor.'],
      [N, '“Manav Selçuk seni iskelede görmüş” diyor. “Bir köpek, bir kamera, bir de bağıran bir çocuk varmış. Doğru mu?”'],
      ['anne', 'Şükran Abla, gel bir çay iç. Ekmek yok ama çay var.'],
      [N, 'Teyze içeri girmeden kapının eşiğinde bekliyor; bir şey öğrenmeden gitmeyeceği belli. Arkasından ikinci katın merdiveninde ayak sesleri duyuluyor: bütün apartman dinliyor.'],
      [N, 'Kulağında belediye küpesi olan sarı bir köpeğin adını sorup soramayacağını düşünüyorsun. Teyze her sokak köpeğini tanır.']],
      ipucu: 'Şükran Teyze’ye ne anlatırsan, akşama kadar apartmanın bütün kapılarından geçer.',
      choices: [
        { t: 'Her şeyi anlat, köpek dahil. “Sarı, küpeli. Tanır mısın?”', to: 'a7e', set: 'sukran_anlat', guven: { anne: +1 } },
        { t: '“Selçuk yanlış görmüş teyze. Ben bütün gün evdeydim.”', to: 'a7e', set: 'sukran_inkar' }] },

    a7e: { set: 'apartman', on: ['anne'], lines: [
      [N, 'Şükran Teyze dinlerken gözleri büyüyor. “Küpe numarası üç dört bir yedi mi?” diye soruyor. “O fırının köpeği. Adı yok. Kimse koymadı.” Sonra çayını almadan merdivenden aşağı iniyor; haber yolda.', 'sukran_anlat'],
      [N, 'Şükran Teyze bir sana, bir de pijamana bakıyor. “Peki” diyor. “Ördekler de evde miydi?” Annen arkanda öksürüyor.', 'sukran_inkar'],
      [N, 'Akşama doğru annen cüzdanını eline tutuşturuyor: “Hamdi’nin borcunu öde. Borçlu ekmek boğazda kalır.”']],
      next: 'a8' },

    a8: { set: 'kafe', on: ['hamdi', 'gamze'], lines: [
      [N, 'Akşamüstü cüzdanını alıp fırına geri iniyorsun, bu sefer kot pantolonla. Hamdi Usta kapının önünde, taburesinde oturmuş, çarşının ışıklarının yanışını izliyor.'],
      ['hamdi', 'Ördekler nerede?'],
      [N, 'Parayı uzatıyorsun. Hamdi Usta almıyor, eliyle içeriyi gösteriyor. Gamze defterin başında, kırmızı kalemle bir rakamın üstünü çiziyor.'],
      ['gamze', 'Babam “o gelir” dedi, ben “gelmez” dedim. Babam kazandı.'],
      [N, 'Hamdi Usta kalkıp bir hamur parçası getiriyor, avucuna koyuyor. Hamur ılık ve canlı gibi; parmaklarının altında hafifçe kabarıyor.'],
      ['hamdi', 'Bastırma. Okşa. Ekmek bastırılmaz.']],
      ipucu: 'Hamdi Usta herkese hamur tutturmaz.',
      choices: [
        { t: 'Hamuru okşa, ustanın gösterdiği gibi.', to: 'a8b', set: 'hamur_oksa', guven: { hamdi: +1 } },
        { t: '“Usta, bu kira meselesi ne olacak?”', to: 'a8b', set: 'hamur_kira', guven: { gamze: -1, hamdi: +1 } },
        { t: 'Hamuru Gamze’ye uzat. “Sen daha iyi yaparsın.”', to: 'a8b', set: 'hamur_gamze', guven: { gamze: +1 } }] },

    a8b: { set: 'kafe', on: ['hamdi', 'gamze'], lines: [
      [N, 'Hamuru okşuyorsun. Hamdi Usta bir süre bakıyor, sonra başını sallıyor. “Elin hafif” diyor. Bu, onun ağzından çıkabilecek en büyük övgü.', 'hamur_oksa'],
      [N, 'Gamze kırmızı kalemi bırakıp sana bakıyor. Hamdi Usta hamuru elinden alıyor. “Kira benim derdim” diyor. “Kırk beş yıldır öderim, yine öderim.” Gamze bir şey demiyor.', 'hamur_kira'],
      [N, 'Gamze hamuru alıp iki eliyle yuvarlıyor. Hamdi Usta kızına bakıyor; yüzünde nadir görülen bir şey var, belki gurur.', 'hamur_gamze'],
      [N, 'Fırından çıkarken Gamze arkandan sesleniyor: “Bu arada, sabah iskelede ne oldu? Şevket Amca bir şey anlattı, inanmadım.”'],
      [N, '“Hiçbir şey” diyorsun. “Bir köpek ekmeğimi aldı.”']],
      next: 'a8c' },

    a8c: { set: 'sokak', mood: 'gece', on: ['gamze'], lines: [
      [N, 'Gamze kepengi indirmek için arkandan çıkıyor. Fırının eşiğinde sabahki sarı köpek kıvrılmış yatıyor; Gamze üstünden dikkatle adım atıyor.'],
      ['gamze', 'Bu her gece burada uyur. Sabah ilk tepsiden bir uç alır, sonra kaybolur. Babam ona “müşteri” diyor.'],
      ['gamze', 'Senin ekmeğini o mu aldı? Sabah bir tane fazla uç eksikti, ondan anladım.'],
      [N, 'Köpek başını kaldırıp sana bakıyor, kuyruğunu bir kez yere vuruyor. Gamze kepengi yarıya kadar çekip duruyor.'],
      ['gamze', 'Sen bu saatte işte değil miydin normalde? Muhasebe, Merter, öyle bir şey demiştin geçen ay.']],
      ipucu: 'Gamze seni geçen ay da hatırlamış. Sen onu hatırlıyor musun?',
      choices: [
        { t: '“Bugün kaçtım. Sen de bir gün kaç, beraber kaçalım.”', to: 'a9', set: 'gamze_kac', guven: { gamze: +1 } },
        { t: '“Hatırlıyorum seni. Kaşında hep un vardı.”', to: 'a9', set: 'gamze_hatir', guven: { gamze: +1 } },
        { t: '“Hastayım aslında. Migren.” Göz kırp.', to: 'a9', set: 'gamze_saka', if: 'k1_bahane_yalan' },
        { t: '“İzin aldım. Doğruyu söyledim, inanır mısın?”', to: 'a9', set: 'gamze_saka', if: 'k1_bahane_durust', guven: { gamze: +1 } }] },

    a9: { set: 'ev', mood: 'gece', on: ['anne'], soru: 'Telefona bakacak mısın?', lines: [
      [N, 'Eve vardığında Doruk’tan bir mesaj bekliyor: “Video yüklendi! İlk saatte iki yüz izlenme. Teyzelerim bayıldı.”', 'k1_izin_ver'],
      [N, 'Eve vardığında Doruk’tan bir ekran görüntüsü bekliyor: silinen dosyalar klasörü, en üstte “iskele_0803”. Altında “Sözümü tuttum” yazıyor.', 'k1_izin_yok'],
      [N, 'Saat dokuz kırk. Telefon komodinin üstünde titreyip duruyor. Açıyorsun: “Hesap Kitap Mizah” adlı bir sayfa, bir milyon yüz bin takipçili, bir video paylaşmış.'],
      [N, 'Video dik çekilmiş. Pijama, ekmek, cümle, köpek. Altında tek satır var: “Hepimizin pazartesisi.” İzlenme sayısı bir milyon üç yüz bini geçiyor.'],
      ['anne', 'Bu sensin! Teyzen gönderdi. Yorumlara bak: “Köpeğe adalet!” diyorlar.'],
      [N, 'Doruk arıyor. Ekranda adı yanıp sönüyor.', 'k1_izin_yok'],
      [N, 'Doruk’un kanalındaki video üç bin izlenmede duruyor. Bu başka bir video; başka bir yerden çekilmiş. Doruk arıyor.', 'k1_izin_ver'],
      [N, 'Annen telefonunu sana çeviriyor; kendi ders videosunun altına biri “Hocam oğlunuz mu kızınız mı, iskeledeki?” diye yazmış.']],
      ipucu: 'Bu gece ilk kimi dinlediğin, yarın kime güveneceğini belirler.',
      choices: [
        { t: 'Doruk’un telefonunu aç.', to: 'a9b', set: 'gece_doruk', guven: { doruk: +1 } },
        { t: 'Telefonu kapat, yorganı başına çek.', to: 'a9b', set: 'gece_kapat' },
        { t: 'Yorumları oku, birer birer.', to: 'a9b', set: 'gece_oku', guven: { anne: +1 } }] },

    a9b: { set: 'ev', mood: 'gece', on: ['doruk'], lines: [
      ['doruk', 'Ben koymadım! Yemin ederim ben koymadım, sen hayır dedin, ben sildim!', 'gece_doruk'],
      ['doruk', 'Benimki üç bin izlendi, bu bambaşka bir açı. Kim çekmiş bunu? Ben orada başka kimseyi görmedim.', 'gece_doruk'],
      [N, 'Doruk bir süre susuyor. “Bulacağım” diyor sonunda. “Söz.”', 'gece_doruk'],
      [N, 'Telefonu kapatıyorsun ama ışığı tavana vuruyor. Ekran yanıyor, sönüyor, yine yanıyor. Yorganın içinde bile sayıyı duyar gibisin.', 'gece_kapat'],
      [N, 'Yorumları okuyorsun. “Bu ben.” “Bu benim hayatım.” “Ördekleri nereden aldın?” Annen omzunun üstünden okuyup “ördekleri” kelimesinin yazımını onaylıyor.', 'gece_oku'],
      [N, 'Gece yarısı sayı dört milyonu geçiyor.']],
      next: 'a10' },

    a10: { set: 'apartman', mood: 'gece', son: true, lines: [
      [N, 'Gece yarısından sonra kapıda bir hışırtı duyuyorsun. Açıyorsun: paspasın üstünde sarı köpek yatıyor, kulağında belediyenin küpesi. Ağzında bir ekmek ucu var.'],
      [N, 'Ucu senin ayağının dibine bırakıyor ve kuyruğunu sallıyor. Şükran Teyze kapısını aralayıp “Gece gece köpek mi?” diye fısıldıyor.'],
      [N, 'Telefonun bir kez daha titriyor. Bu sefer patronundan, Necdet Bey’den: “Migreniniz geçti mi? Videonuzu izledim. Yarın sabah dokuzda odama gelin.”', 'k1_bahane_yalan'],
      [N, 'Telefonun bir kez daha titriyor. Bu sefer patronundan, Necdet Bey’den: “Dinlendiniz mi? Videonuzu izledim. Yarın sabah dokuzda odama gelin.”', 'k1_bahane_durust']],
      gelecek: 'Dört milyon kişi pijamanı gördü. Yarın sabah dokuzda Necdet Bey’in yatağının ayakucunda duracaksın ve ikinci bir açının peşine düşeceksin.' }
  }
};
