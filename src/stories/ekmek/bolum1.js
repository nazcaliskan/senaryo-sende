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
      [N, 'Ekranda kendi yüzün var: üstünde küçük sarı ördekler olan lacivert pijaman, koltuğunun altında bir ekmek, ağzın dolu. Videonun altındaki sayı sen bakarken bir milyon iki yüz binden üç yüz bine çıkıyor.'],
      ['anne', 'Teyzen on birinci kez gönderdi! “Bu bizimki mi?” diyor. Bizimki tabii, ördekleri ben aldım!'],
      [N, 'Oysa bu sabah yalnızca ekmek almaya çıkmıştın.']],
      next: 'a1' },

    a1: { set: 'ev', mood: 'safak', bolum: 'Bölüm 1 · Ucunu da Yedim', soru: 'Müjgan Hanım’a ne yazacaksın?', lines: [
      [N, 'Sabah yedi on iki. Alarm üçüncü kez çalıyor, sen üçüncü kez erteliyorsun.'],
      [N, 'Dün gece ikiye kadar Merter’deydin. Uykum Yatak’ın muhasebe katında çeyrek kapanışı vardı; dört yüz on iki faturanın arasında kaybolan tek bir kuruşu gece bir elli sekizde sen buldun, katın ışıklarını da sen kapattın.'],
      [N, 'Telefona “Muhasebe Katı” grubundan bir mesaj düşüyor. Müjgan Hanım: “Kapanışın ikinci günü. Herkes sekiz buçukta masasında. İstisna yok.”'],
      [N, 'Altına üç kişi hemen “Tamam Müjgan Hanım” yazmış. Tavana bakıyorsun; gözlerin yanıyor, sırtın tutulmuş. Bugün olmaz.'],
      [N, 'Parmakların özel mesaj kutusunu açıyor.'],
      [N, 'Ekranda Müjgan Hanım’ın profil fotoğrafı var: bir hesap makinesi, yanında bir kupa. Fotoğraf dört yıldır hiç değişmedi.']],
      ipucu: 'Bugün yazdığın cümle, bu akşam dört milyon kişinin gördüğü bir videonun yanında okunacak.',
      choices: [
        { t: '“Sabah migrenim tuttu, gelemeyeceğim. Kusura bakmayın.”', to: 'a1b', set: 'k1_bahane_yalan',
          buyuk: 'Müjgan Hanım’a migren dedin. Bu yalan bir videoyla yan yana duracak.' },
        { t: '“Babaannemi gece hastaneye kaldırdık, yanındayım.”', to: 'a1b', set: ['k1_bahane_yalan', 'bahane_babaanne'], guven: { mujgan: -1 },
          buyuk: 'Babaanneni hastaneye yatırdın. Babaannen on beş yıl önce öldü.' },
        { t: '“Bugün gelemiyorum. Dün geceden sonra tükendim, bir gün lazım. Yarın buradayım.”', to: 'a1b', set: 'k1_bahane_durust', guven: { mujgan: +1 },
          buyuk: 'Müjgan Hanım’a doğruyu yazdın. Bunu hatırlayacak.' }] },

    a1b: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Mesaj gidiyor, iki tik maviye dönüyor. Müjgan Hanım bir yazıyor, bir duruyor. Sonunda tek satır geliyor: “Geçmiş olsun. Perdeleri kapatın, ekrana bakmayın.”', 'mujgan==2'],
      [N, 'Müjgan Hanım hemen cevap veriyor: “Çok geçmiş olsun. Hangi hastane? Şirket adına çiçek gönderelim.” Babaannen sen on bir yaşındayken öldü. Parmakların ekranın üstünde kalakalıyor.', 'bahane_babaanne'],
      [N, 'Uzun bir sessizlikten sonra cevap geliyor: “Anladım. Yarın sekiz buçuk. Kahveyi ben ısmarlarım.” Müjgan Hanım’ın bugüne kadar kimseye kahve ısmarladığını görmedin.', 'k1_bahane_durust'],
      [N, 'Mutfaktan tava sesi geliyor. Annen kapıda beliriyor: emekli edebiyat öğretmeni Nurhan Hoca, elinde tahta kaşık, gözlüğü başının üstünde.'],
      ['anne', 'Uyandın mı? Menemen yapıyorum ama evde ekmek yok. Hamdi’ye in, iki sıcak al.'],
      ['anne', 'Bir de üstünü değiştir. O pijamayla sokağa çıkılmaz.'],
      [N, 'Pijamana bakıyorsun. Fırın köşede, beş dakikalık yol; kim görecek? Montunu pijamanın üstüne geçirip terlikle kapıdan çıkıyorsun.']],
      next: 'a2' },

    a2: { set: 'apartman', lines: [
      [N, 'İkinci katta Şükran Teyze’nin kapısı aralık. Teyze paspasını silkelerken seni görüyor, gözü önce terliğine, sonra ördeklere gidiyor.'],
      [N, '“Ördekli pijamayla mı ekmeğe gidiyorsun?” diye soruyor. “Ben de yarım ekmek isterim, bayatından olsun. Sıcak midemi bozuyor.”'],
      [N, 'Merdivenin altındaki posta kutusundan bir zarfın ucu sarkıyor: Uykum Yatak’ın yıllık “En İyi Çalışan” anketi. Seçenekler arasında senin adın yok.'],
      [N, 'Zarfın üstünde adının bir harfi eksik yazılmış. Her yıl aynı harf eksik oluyor, her yıl aynı anket geliyor.']],
      ipucu: 'Şükran Teyze mahallede her şeyi duyar. Ne duyacağına sen karar veriyorsun.',
      choices: [
        { t: '“Getiririm teyze. Bir de aramızda kalsın, ben bugün hastayım.”', to: 'a3', set: 'sukran_sir' },
        { t: '“Moda bu teyze, Avrupa’da herkes böyle çıkıyor.”', to: 'a3', set: 'sukran_moda', guven: { anne: -1 } }] },

    a3: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Hamdi Fırını, Beşiktaş Çarşı’nın en dar sokağında 1979’dan beri aynı yerde duruyor. Kapıyı açar açmaz yüzüne sıcak ekmek ve odun kokusu çarpıyor.'],
      [N, 'Tezgâhın arkasında Hamdi Usta’nın kızı Gamze duruyor. Saçlarını kalemle tutturmuş, sol kaşında un var. Seni görünce gülmemek için dudağını ısırıyor.'],
      ['gamze', 'Hayırdır, pijama partisi mi var?'],
      ['gamze', 'Şaka şaka. Sana iki sıcak kaldı, son tepsi. Babam yenisini koydu ama yarım saat sürer.'],
      [N, 'Tam o sırada arkandan zil çalıyor. Elinde bastonuyla Şevket Amca giriyor, nefes nefese. “Gamze kızım” diyor, “bana sıcak bir tane. Hanım hastanede, ona götüreceğim.”'],
      [N, 'Gamze tepsiye bakıyor, sonra sana. Rafta iki sıcak ekmekle dünden kalma, sertleşmiş bir somun duruyor.']],
      sure: 10, soru: 'Son sıcak ekmeği kime veriyorsun?',
      ipucu: 'Bu fırında kimin neyi kime verdiği unutulmaz.',
      choices: [
        { t: '“Amcaya ver birini. Ben bir sıcak, bir dünkü alırım.”', to: 'a3b', set: 'ekmek_ver', guven: { hamdi: +1, gamze: +1 }, adim: 'e1_ekmek.iyilik' },
        { t: '“Ben sıradaydım ama. Annem bekliyor.”', to: 'a3b', set: 'ekmek_al', guven: { gamze: -1 } },
        { t: 'Bir şey deme. Gamze karar versin.', to: 'a3b', set: 'ekmek_sus', varsayilan: true }] },

    a3b: { set: 'kafe', mood: 'safak', on: ['gamze', 'hamdi'], lines: [
      [N, 'Gamze bir sıcak ekmeği Şevket Amca’ya sarıyor, birini de sana. Dünkü somunu da poşetin dibine koyuyor. Amca çıkarken kapının önünde dönüp sana başıyla teşekkür ediyor.', 'ekmek_ver'],
      [N, 'Gamze iki sıcak ekmeği sana uzatıyor. Şevket Amca rafa bakıyor, sesini çıkarmıyor. Dünkü somunu alıp bastonuna yaslanarak çıkıyor.', 'ekmek_al'],
      [N, 'Gamze bir an bekliyor, sonra bir sıcağı amcaya, birini sana veriyor. “Senin ötekin dünden, kusura bakma” diyor.', 'ekmek_sus'],
      [N, 'Fırının ağzından Hamdi Usta çıkıyor; altmış yedi yaşında, kolları dirseğine kadar una bulanmış. Önlüğünün cebinden yarım bir ekmek çıkarıp sana uzatıyor.'],
      ['hamdi', 'Bu da Şükran’ın. Bayat istemiştir, bilirim.'],
      ['hamdi', 'Sıcak ekmeğin ucu yolda yenir, evlat. Eve tam gidiyorsa sıcak değil demektir.'],
      [N, 'Cebine uzanıyorsun, cüzdan yok. Montun cebinden yalnızca bir anahtarla bir öksürük pastili çıkıyor.'],
      ['gamze', 'Akşam getirirsin. Deftere yazıyorum: ördekli müşteri, iki ekmek.']],
      next: 'a3c' },

    a3c: { set: 'kafe', mood: 'safak', on: ['gamze'], lines: [
      [N, 'Gamze tezgâhın altından kalın, kareli bir defter çıkarıyor. Sayfaların kenarına kırmızı kalemle soru işaretleri konmuş. Birinin yanında yalnızca “Kira?” yazıyor.'],
      ['gamze', 'Öyle bakma. Binayı geçen ay biri satın aldı, yeni sahibi kirayı üçe katlayacakmış.'],
      ['gamze', 'Babam kırk beş yıldır her sabah dörtte kalkıyor. Bu fırın kapanırsa sabahları ne yapar, bilmiyorum.'],
      [N, 'Defteri kapatıp kaşındaki unu elinin tersiyle siliyor. Un, kaşından alnına geçiyor.']],
      ipucu: 'Gamze bunu kimseye anlatmıyor. Sana neden anlattığını sen de bilmiyorsun.',
      choices: [
        { t: '“Hamdi Usta biliyor mu?”', to: 'a4', set: 'g1_gamze_baba', guven: { gamze: +1 } },
        { t: '“Ben muhasebeciyim. Defteri bir gün bana göster.”', to: 'a4', set: 'g1_gamze_defter', guven: { gamze: +1 } },
        { t: '“Alnına geçti un.”', to: 'a4', set: 'g1_gamze_un' }] },

    a4: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Gamze ekmekleri sana doğru itiyor. Kapıya vardığında arkandan sesleniyor: “Babam bilmiyor. Bilirse fırını kendi eliyle kapatır, o kadar inatçıdır.”', 'g1_gamze_baba'],
      [N, 'Gamze kaşını kaldırıyor. “Sen önce cüzdanını göster” diyor, ama defteri çekmeceye kaldırmıyor, tezgâhın üstünde bırakıyor.', 'g1_gamze_defter'],
      [N, 'Gamze aynaya bakmadan alnını siliyor; un bu sefer burnuna geçiyor. “Hadi git” diyor. “Menemenin soğuyacak.”', 'g1_gamze_un'],
      [N, 'Dışarıda çarşı yeni uyanıyor; balıkçı tezgâhını suluyor, simitçi tablasını kuruyor. Koltuğunun altındaki ekmek hâlâ sıcak.'],
      [N, 'Hamdi Usta’nın dediğini yapıp ucunu koparıyorsun. Kabuğu çıtırdıyor, içinden buhar çıkıyor. Kartal heykelinin önünden iskeleye doğru yürürken bir ısırık daha alıyorsun.'],
      [N, 'Kabuğun kırıntıları montunun yakasına dökülüyor. Bir martı tepende dönüyor, sonra vazgeçip simitçinin tablasına süzülüyor.']],
      next: 'a5' },

    a5: { set: 'iskele', mood: 'safak', on: ['doruk', 'berk'], lines: [
      [N, 'İskelenin önünde küçük bir kalabalık var. Ortada yirmili yaşlarının sonunda bir adam duruyor, elinde tüylü, beyaz bir mikrofon. Arkasında kocaman bir kamera taşıyan ince bir çocuk var.'],
      [N, 'Mikrofonlu adam seni görünce gözleri parlıyor. Önce pijamana, sonra ekmeğine bakıyor.'],
      ['doruk', 'Günaydın! Doruk ben, “Sokak Ne Diyor?” kanalı. Bir soru, on saniye. Hayatta en büyük pişmanlığınız ne?'],
      [N, 'Mikrofon burnunun dibinde, ağzın hâlâ ekmek dolu. Düşünmeden konuşuyorsun.'],
      [N, '“Abi ben sadece ekmek almaya çıktım” diyorsun. “Ucunu da yedim.”'],
      [N, 'Kalabalık gülüyor. Tam o anda yandan, kulağında belediye küpesi olan sarı bir köpek fırlıyor. Ekmeği koltuğunun altından kapıp iskelenin ucuna doğru koşuyor.'],
      ['doruk', 'Hayır! Hayır, olamaz! Berk, çektin mi bunu?']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Ekmeğim!', y: 0, ifade: 'sasir', cevap: 'Ekmeğiniz efsane oldu!' }, { t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'İşte bu! Gülüyor!' }, { t: 'Kapat şu kamerayı!', y: -1, cevap: 'Tamam, tamam, kapadım.' }] }],
      next: 'a5b' },

    a5b: { set: 'iskele', mood: 'safak', on: ['doruk'], lines: [
      [N, 'Köpek iskelenin ucunda durup dönüyor. Ekmek ağzında, kuyruğunu sallayarak sana bakıyor.']],
      ipucu: 'Bu köpek seni ilk kez görüyor. Son kez görmeyecek.',
      choices: [
        { t: 'Köpeğin peşinden koş.', to: 'a6', set: 'ucu_kos' },
        { t: '“Afiyet olsun” de, bırak.', to: 'a6', set: 'ucu_birak', guven: { doruk: +1 } }] },

    a6: { set: 'iskele', mood: 'safak', on: ['doruk', 'berk'], soru: 'Doruk videoyu yayımlayabilir mi?', lines: [
      [N, 'Köpeğin peşinden koşuyorsun, terliğinin teki iskelede kalıyor. Köpek ekmeği bırakmıyor; bir bankın altına girip dişlerinin arasından sana bakıyor. Pes ediyorsun.', 'ucu_kos'],
      [N, '“Afiyet olsun” diyorsun. Köpek bunu duymuş gibi bir bankın altına yatıp ekmeği kemirmeye başlıyor.', 'ucu_birak'],
      [N, 'Doruk yanına geliyor. Gülmekten gözleri yaşarmış, ama sesi ciddi.'],
      ['doruk', 'Bak, bu çok iyi oldu. Ama ben kimsenin videosunu izinsiz koymam. Kanala yükleyeyim mi? İstersen yüzünü bulanıklaştırırım.'],
      [N, 'Arkasındaki çocuk, Berk, kamerayı indirmiş. Elinde dik tuttuğu bir telefon var; ekrana bakmadan cebine sokuyor. Kulağından kablolu bir kulaklık sarkıyor.'],
      [N, 'Doruk cevabını bekliyor. Evde annen de menemenin başında ekmeği bekliyor.']],
      ipucu: 'Doruk bu soruyu her röportajda soruyor. Bu sefer cevabın onun da başına iş açacak.',
      choices: [
        { t: '“Koy abi. Yüzüm kalsın, ne olacak?”', to: 'a6b', set: 'k1_izin_ver', guven: { doruk: +1 },
          buyuk: 'Doruk’a izin verdin. Bu video artık ikinizin.' },
        { t: '“Koyma lütfen. İşe migren yazdım.”', to: 'a6b', set: 'k1_izin_yok', if: 'k1_bahane_yalan',
          buyuk: 'Doruk’a hayır dedin. O sözünü tutacak.' },
        { t: '“Koyma lütfen. Bugün işten izinliyim, patronum görmesin.”', to: 'a6b', set: 'k1_izin_yok', if: 'k1_bahane_durust',
          buyuk: 'Doruk’a hayır dedin. O sözünü tutacak.' }] },

    a6b: { set: 'iskele', mood: 'safak', on: ['doruk'], lines: [
      ['doruk', 'Süpersin! Akşama yüklerim. Kanalın adı “Sokak Ne Diyor?”, bir bak. Üç bin abonemiz var, çoğu benim teyzeler.', 'k1_izin_ver'],
      ['doruk', 'Tamam, silerim. Söz. Berk, şu kaydı sil.', 'k1_izin_yok'],
      [N, 'Berk “Sildim abi” diyor, kameranın ekranına bakmadan.', 'k1_izin_yok'],
      [N, 'Doruk mikrofonun tüylü başlığını okşuyor. “Bunun adı Pamuk” diyor. “Babamdan kalma. O da bu iskelede vapur çaycısıydı.”'],
      [N, 'Sonra cebinden buruşuk bir kartvizit çıkarıp sana veriyor.'],
      [N, 'İskelede kalan terliğini de yerden alıp ayağının dibine bırakıyor.', 'ucu_kos'],
      ['doruk', 'Bir gün bir şey olursa ara. Ekmeksiz kaldın, borcum olsun.']],
      next: 'a6c' },

    a6c: { set: 'iskele', mood: 'safak', on: ['berk'], lines: [
      [N, 'Doruk simitçiye koşunca Berk’le iskelede yalnız kalıyorsunuz. Berk kulaklığının kablosunu parmağına dolayıp çözüyor.'],
      ['berk', 'Bir şey sorabilir miyim? O cümleyi önceden mi düşündünüz, yoksa öyle mi çıktı ağzınızdan?'],
      [N, '“Öyle çıktı” diyorsun. Berk başını sallıyor, cebindeki telefona dokunuyor ama çıkarmıyor.'],
      ['berk', 'Saat kaç acaba? Benimkinin şarjı bitti de.'],
      [N, 'Kendi telefonuna bakıyorsun: sekiz sıfır dört. Demek o cümleyi söyleyeli daha bir dakika olmuş.']],
      ipucu: 'Berk’in sorusu basit. Cevabının ne kadar önemli olduğunu henüz bilmiyorsun.',
      choices: [
        { t: '“Sekiz sıfır dört. Neden soruyorsun?”', to: 'a7', set: 'berk_saat' },
        { t: 'Gülerek: “Cümle benim ama, haberin olsun.”', to: 'a7', set: 'berk_cumle', guven: { doruk: +1 } },
        { t: 'Omuz silk, eve yürü. Menemen soğuyor.', to: 'a7', set: 'berk_gec' }] },

    a7: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Eve iki terlikle ama neredeyse ekmeksiz dönüyorsun. Elinde, ucu yenmiş bir ekmeğin yarısıyla Şükran Teyze’nin bayatı kalmış.', 'ucu_kos'],
      [N, 'Eve neredeyse ekmeksiz dönüyorsun. Elinde, ucu yenmiş bir ekmeğin yarısıyla Şükran Teyze’nin bayatı kalmış.', 'ucu_birak'],
      [N, 'Annen menemeni masaya koymuş, kollarını kavuşturmuş bekliyor.'],
      ['anne', 'İki ekmek dedim. Bu ne? Bu bir ekmeğin anısı.'],
      ['anne', 'Dur. Anlatma hemen. Otur, baştan anlat. Sırayla. Ben sırasız hikâye dinlemem.']],
      next: 'g1sira' },

    g1sira: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Annen gözlüğünü burnunun ucuna indiriyor, çayını önüne çekip bekliyor.']],
      ipucu: 'Giriş, gelişme, sonuç. Köpek en sonda.',
      oyun: { tur: 'sira', soru: 'Annene sabahı sırayla anlat. İlk olandan başla.', hata: 3,
        kartlar: ['Müjgan Hanım’a mesaj', 'Annenin ekmek siparişi', 'Fırında son sıcak ekmek', 'Yolda ekmeğin ucu', 'İskelede mikrofon', 'Sarı köpek ekmeği kapıyor'],
        sonucMetni: { dogru: 'Annen başını sallıyor. “Tam not” diyor. “Yalnız sonuç bölümü eksik: ekmek nerede?”', yanlis: 'Annen elini kaldırıyor. “Köpek girişte olmaz, evladım. Köpek doruk noktasıdır.”' } },
      choices: [
        { t: 'Annene sabahı sırayla anlattın.', to: 'a7b', sonuc: 'dogru', guven: { anne: +1 }, adim: 'e1_ekmek.anne' },
        { t: 'Annene sabahı karışık anlattın.', to: 'a7b', set: 'g1_sira_karisik' }] },

    a7b: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Annen yarım ekmeği ikiye bölüp büyük parçayı sana veriyor. Sonra telefonunu tripoda takıp masanın ucuna koyuyor.'],
      ['anne', 'Bugün “de” ile “ki”nin yazımını anlatacağım. Otuz bin takipçim var, hepsi yanlış yazıyor.'],
      ['anne', 'Ben çekerken sakın kadraja girme. Bugün seni kimse görmesin, hele işten biri.'],
      [N, 'Annen kayda başlıyor. Çay almak için kalkman lazım, ama demlik kameranın arkasında. Ördekli pijamanın görüntüye girip girmeyeceğini hesaplıyorsun.']],
      ipucu: 'Annenin otuz bin öğrencisi var. Hepsi seni ilk kez görecek, ya da görmeyecek.',
      choices: [
        { t: 'Eğilip kameranın altından geç.', to: 'a7c', set: 'ders_egil' },
        { t: 'Kameraya el salla.', to: 'a7c', set: 'ders_el', guven: { anne: -1 } },
        { t: 'Arkadan fısılda: “Anne, tahtaya bitişik yazdın.”', to: 'a7c', set: 'ders_duzelt', guven: { anne: +1 } }] },

    a7c: { set: 'ev', mood: 'safak', on: ['anne'], lines: [
      [N, 'Kameranın altından geçerken çay bardağı tabağında şıngırdıyor. Annen hiç bozulmadan devam ediyor: “Arkadaki ses, bağlaç olan ‘ki’ gibi, cümleden ayrı durur.”', 'ders_egil'],
      [N, 'El sallıyorsun. Annen cümlesinin ortasında duruyor, kamerayı kapatıp sana dönüyor. “Bir daha çekiyoruz” diyor. “Bu sefer yalnızca ben.”', 'ders_el'],
      [N, 'Annen bir an duruyor, sonra kameraya dönüp gülümsüyor. “Görüyorsunuz” diyor, “evde de denetleniyorum. Bağlaç olan ‘de’ ayrı yazılır.”', 'ders_duzelt'],
      [N, 'Telefonun titriyor; Müjgan Hanım özelden yazıyor.']],
      next: 'g1mujgan' },

    g1mujgan: { set: 'ev', mood: 'safak', on: ['mujgan'], lines: [
      [N, 'Annen kameraya “Sevgili öğrencilerim” diye başlarken sen mutfağın köşesine çekiliyorsun.']],
      ipucu: 'Müjgan Hanım kısa yazar. Kısa cevap ister.',
      oyun: { tur: 'sohbet', kim: 'mujgan', soru: 'Müjgan Hanım yazıyor.', akis: [
        ['mujgan', 'Kapanış dosyasında kahve makinesinin faturasına not düşülmüş. Kuruşu siz mi buldunuz?'],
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
      [N, 'Öğleden sonra kapı çalıyor. Başında örgü beresiyle Şükran Teyze bayat ekmeğini almaya gelmiş. Poşeti alıyor ama gitmiyor.'],
      [N, '“Manav Selçuk seni iskelede görmüş” diyor. “Bir köpek, bir kamera, bir de bağıran bir çocuk varmış. Doğru mu?”'],
      ['anne', 'Şükran Abla, gel bir çay iç. Ekmek yok ama çay var.'],
      [N, 'Teyze içeri girmiyor, eşikte bekliyor; bir şey öğrenmeden gitmeyeceği belli. Merdivenden ayak sesleri geliyor, üst kattaki kapı da aralanmış.'],
      [N, 'Aklına iskeledeki sarı köpek geliyor. Teyze bu mahallenin bütün sokak köpeklerini tanır.'],
      [N, 'Şükran Teyze’nin elinde üstü örtülü bir tabak var. Belli ki haberi almadan tabağı vermeyecek.']],
      ipucu: 'Şükran Teyze’ye ne anlatırsan, akşama kadar apartmanın bütün kapılarından geçer.',
      choices: [
        { t: 'Her şeyi anlat, köpek dahil. “Sarı, küpeli. Tanır mısın?”', to: 'a7e', set: 'sukran_anlat', guven: { anne: +1 } },
        { t: '“Selçuk yanlış görmüş teyze. Ben bütün gün evdeydim.”', to: 'a7e', set: 'sukran_inkar' }] },

    a7e: { set: 'apartman', on: ['anne'], lines: [
      [N, 'Şükran Teyze dinlerken gözleri büyüyor. “Küpe numarası üç dört bir yedi mi?” diye soruyor. “O fırının köpeği. Adı yok. Kimse koymadı.” Sonra çayını bile beklemeden merdivenlerden iniyor.', 'sukran_anlat'],
      [N, 'Şükran Teyze bir sana, bir de pijamana bakıyor. “Peki” diyor. “Ördekler de evde miydi?” Annen arkanda öksürüyor.', 'sukran_inkar'],
      [N, 'Akşama doğru annen, sabah evde unuttuğun cüzdanını eline tutuşturuyor: “Hamdi’nin borcunu öde. Borçlu ekmek boğazda kalır.”']],
      next: 'a8' },

    a8: { set: 'kafe', on: ['hamdi', 'gamze'], lines: [
      [N, 'Akşamüstü fırına yine iniyorsun, bu sefer kot pantolonla. Hamdi Usta kapının önündeki taburesine oturmuş, çarşının ışıklarının yanışını izliyor.'],
      ['hamdi', 'Ördekler nerede?'],
      [N, 'Parayı uzatıyorsun. Hamdi Usta almıyor, eliyle içeriyi gösteriyor. Gamze defterin başında, kırmızı kalemle bir rakamın üstünü çiziyor.'],
      ['gamze', 'Babam “o gelir” dedi, ben “gelmez” dedim. Babam kazandı.'],
      [N, 'Hamdi Usta dizlerine dayanarak kalkıyor, içeriden yumruk büyüklüğünde bir hamur getirip avucuna koyuyor. Hamur ılık; parmaklarının altında hafifçe kabarıyor.'],
      ['hamdi', 'Bastırma. Okşa. Ekmek bastırılmaz.']],
      ipucu: 'Hamdi Usta herkese hamur tutturmaz.',
      choices: [
        { t: 'Hamuru okşa, ustanın gösterdiği gibi.', to: 'a8b', set: 'hamur_oksa', guven: { hamdi: +1 } },
        { t: '“Usta, bu kira meselesi ne olacak?”', to: 'a8b', set: 'hamur_kira', guven: { gamze: -1, hamdi: +1 } },
        { t: 'Hamuru Gamze’ye uzat. “Sen daha iyi yaparsın.”', to: 'a8b', set: 'hamur_gamze', guven: { gamze: +1 } }] },

    a8b: { set: 'kafe', on: ['hamdi', 'gamze'], lines: [
      [N, 'Hamuru okşuyorsun. Hamdi Usta bir süre bakıyor, sonra başını sallıyor. “Elin hafif” diyor. Hamdi Usta’dan bundan büyük övgü çıkmaz.', 'hamur_oksa'],
      [N, 'Gamze kırmızı kalemi bırakıp sana bakıyor. Hamdi Usta hamuru elinden alıyor. “Kira benim derdim” diyor. “Kırk beş yıldır öderim, yine öderim.” Gamze sesini çıkarmıyor.', 'hamur_kira'],
      [N, 'Gamze hamuru alıp iki eliyle yuvarlıyor. Hamdi Usta kızına bakıyor, bıyığının altından gülümsüyor.', 'hamur_gamze'],
      [N, 'Fırından çıkarken Gamze arkandan sesleniyor: “Bu arada, sabah iskelede ne oldu? Şevket Amca bir şey anlattı, inanmadım.”'],
      [N, '“Hiçbir şey” diyorsun. “Bir köpek ekmeğimi aldı.”']],
      next: 'a8c' },

    a8c: { set: 'sokak', mood: 'gece', on: ['gamze'], lines: [
      [N, 'Gamze kepengi indirmek için arkandan çıkıyor. Fırının eşiğinde sabahki sarı köpek kıvrılmış yatıyor; Gamze üstünden dikkatle adım atıyor.'],
      ['gamze', 'Bu her gece burada uyur. Sabah ilk tepsiden bir uç alır, sonra kaybolur. Babam ona “müşteri” diyor.'],
      ['gamze', 'Senin ekmeğini o mu aldı? Bu sabah ucunu almaya gelmedi, ondan anladım.'],
      [N, 'Köpek başını kaldırıp sana bakıyor, kuyruğunu bir kez yere vuruyor. Gamze kepengi yarıya kadar çekip duruyor; paslı demir gıcırdayarak takılıyor, Gamze bir tekme atıp bırakıyor.'],
      ['gamze', 'Sen normalde bu saatte işte olmaz mıydın? Muhasebe, Merter, öyle bir şey demiştin geçen ay.'],
      [N, 'Köpek soruyu duymamış gibi başını yeniden patilerinin üstüne koyuyor. Gamze cevabını bekliyor, elinde kepengin zinciri.']],
      ipucu: 'Gamze seni geçen ay da hatırlamış. Sen onu hatırlıyor musun?',
      choices: [
        { t: '“Bugün kaçtım. Sen de bir gün kaç, beraber kaçalım.”', to: 'a9', set: 'gamze_kac', guven: { gamze: +1 } },
        { t: '“Hatırlıyorum seni. Kaşında hep un vardı.”', to: 'a9', set: 'gamze_hatir', guven: { gamze: +1 } },
        { t: '“Hastayım aslında. Migren.” Göz kırp.', to: 'a9', set: 'gamze_saka', if: 'k1_bahane_yalan' },
        { t: '“İzin aldım. Doğruyu söyledim, inanır mısın?”', to: 'a9', set: 'gamze_saka', if: 'k1_bahane_durust', guven: { gamze: +1 } }] },

    a9: { set: 'ev', mood: 'gece', on: ['anne'], soru: 'Telefona bakacak mısın?', lines: [
      [N, 'Eve vardığında Doruk’tan bir mesaj bekliyor: “Video yüklendi! İlk saatte iki yüz izlenme. Teyzelerim bayıldı.”', 'k1_izin_ver'],
      [N, 'Eve vardığında Doruk’tan bir ekran görüntüsü bekliyor: silinen dosyalar klasörü, en üstte “iskele_0803”. Altında “Sözümü tuttum” yazıyor.', 'k1_izin_yok'],
      [N, 'Saat dokuz kırk. Telefon komodinin üstünde titreyip duruyor. Açıyorsun: bir milyon yüz bin takipçili “Hesap Kitap Mizah” sayfası bir video paylaşmış.'],
      [N, 'Video dik çekilmiş. Pijama, ekmek, cümle, köpek. Altında tek satır var: “Hepimizin pazartesisi.” İzlenme sayısı bir milyon üç yüz bini geçiyor.'],
      ['anne', 'Bu sensin! Teyzen gönderdi. Yorumlara bak: “Köpeğe adalet!” diyorlar.'],
      [N, 'Doruk arıyor. Ekranda adı yanıp sönüyor.', 'k1_izin_yok'],
      [N, 'Doruk’un kanalındaki video üç bin izlenmede duruyor. Bu başka bir video; başka bir yerden çekilmiş. Doruk arıyor.', 'k1_izin_ver'],
      [N, 'Annen telefonunu sana çeviriyor. Kendi ders videosunun altına biri “Hocam oğlunuz mu kızınız mı, iskeledeki?” diye yazmış.']],
      ipucu: 'Bu gece ilk kimi dinlediğin, yarın kime güveneceğini belirler.',
      choices: [
        { t: 'Doruk’un telefonunu aç.', to: 'a9b', set: 'gece_doruk', guven: { doruk: +1 } },
        { t: 'Telefonu sessize al, yorganı başına çek.', to: 'a9b', set: 'gece_kapat' },
        { t: 'Yorumları oku, birer birer.', to: 'a9b', set: 'gece_oku', guven: { anne: +1 } }] },

    a9b: { set: 'ev', mood: 'gece', on: ['doruk'], lines: [
      ['doruk', 'O video benim değil! Yemin ederim, o paylaşılan benim kaydım değil!', 'gece_doruk'],
      ['doruk', 'Bu bambaşka bir açı. Kim çekmiş bunu? Ben orada başka kamera görmedim.', 'gece_doruk'],
      [N, 'Doruk bir süre susuyor. “Bulacağım” diyor sonunda. “Söz.”', 'gece_doruk'],
      [N, 'Telefonu sessize alıp yorganı başına çekiyorsun. Ekranın ışığı yorganın kenarından sızıyor; yanıyor, sönüyor, yine yanıyor.', 'gece_kapat'],
      [N, 'Yorumları okuyorsun. “Bu ben.” “Bu benim hayatım.” “Ördekleri nereden aldın?” Annen omzunun üstünden okuyor, “ördekleri” doğru yazılmış diye seviniyor.', 'gece_oku'],
      [N, 'Gece yarısı sayı dört milyonu geçiyor.']],
      next: 'a10' },

    a10: { set: 'apartman', mood: 'gece', son: true, lines: [
      [N, 'Gece yarısından sonra kapıda bir hışırtı duyuyorsun. Açıyorsun: paspasın üstünde sarı köpek yatıyor, kulağında belediyenin küpesi. Ağzında bir ekmek ucu var.'],
      [N, 'Ucu ayağının dibine bırakıp kuyruğunu sallıyor. Şükran Teyze kapısını aralayıp “Gece gece köpek mi?” diye fısıldıyor.'],
      [N, 'Ucu yerden alıyorsun. Kabuğu soğumuş, bir tarafında diş izleri var; köpek onu çarşıdan buraya kadar ağzında taşımış.'],
      [N, 'Şükran Teyze’nin kapısı kapanıyor ama ışığı sönmüyor.'],
      [N, 'Telefonun bir kez daha titriyor. Bu sefer patronundan, Necdet Bey’den: “Migreniniz geçti mi? Videonuzu izledim. Yarın sabah dokuzda odama gelin.”', 'k1_bahane_yalan'],
      [N, 'Telefonun bir kez daha titriyor. Bu sefer patronundan, Necdet Bey’den: “Dinlendiniz mi? Videonuzu izledim. Yarın sabah dokuzda odama gelin.”', 'k1_bahane_durust']],
      gelecek: 'Dört milyon kişi pijamanı gördü. Yarın sabah dokuzda Necdet Bey’in yatağının ayakucunda duracaksın ve ikinci bir açının peşine düşeceksin.' }
  }
};
