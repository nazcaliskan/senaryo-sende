import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 2: "Dört Milyon Kişi Pijamamı Gördü"
// Kanon: docs/EKMEK_KANON.md
// Mekânlar: apartman/safak (kapı önü, Ucu), ev/safak (annen, çiçek), sokak (tramvay durağı, Kabataş), ofis (Uykum Yatak, Merter),
//   ofis/gergin (Necdet Bey’in odası), ofis (arşiv odası), iskele/gece (Beşiktaş), vapur_guverte/gece (Üsküdar seferi).
// KARAKTERLER: anne, mujgan, necdet, doruk, berk, tuna, gamze (mesajla).
// Okunan önceki bayraklar: bahane_*, izin_*, ucu_*, gece_*, ekmek_*.
// Bu bölümün bayrakları:
//   tram_poz / tram_kac / tram_soyle     tramvaydaki çocuk (9. bölümde festivalde geri döner)
//   reklam_evet / reklam_pazarlik / reklam_hayir   Necdet Bey’in teklifi (4, 8, 10. bölüm)
//   mujgan_sor / mujgan_gec              Müjgan Hanım’ı gülerken görünce (4. bölüm)
//   kart_al / kart_yirt / kart_doruk     Tuna’nın kartviziti (5. bölüm)
//   vapur_yakin / vapur_mesafe           vapurda Doruk

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"):
//   g2soguk soğuk açılış (yataklı patron odası) -> b0 · b2 süreli karar (tramvay; varsayılan: poz ver)
//   g2gamze Gamze'yle yazışma (sohbet) · g2ara dik video soldan çekilmiş: iskeleye bak (ara) · g2berk iskelede Berk (uzun konuşma)
//   Yeni bayraklar (sonraki bölümler kullanmaz): g2_berk_satamam / g2_berk_anne / g2_berk_kim
export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Pazartesi sabahı annen menemene ekmek istedi. Pijamayla, sarı ördeklerle çıktın.'],
    ['İskelede bir mikrofon sordu: “En büyük pişmanlığınız?” Sen “Ucunu da yedim” dedin. Sarı bir köpek ekmeği aldı.'],
    ['Doruk’a izin verdin. Video yüklendi.', 'izin_ver'],
    ['Doruk’a “yüzümü bulanıklaştır” dedin. Torba net çıktı.', 'yuz_bulanik'],
    ['Doruk’a “sil” dedin. Ama dik bir video yine de yayıldı.', 'izin_yok'],
    ['Gece yarısı dört milyon kişi pijamanı gördü.']],
  gorevler: [
    { id: 'e2_dalga', ad: 'Dalganın ilk günü', alt: 'Dört milyon kişi seni tanıyor. İşe git, dalgada boğulma.',
      adimlar: [{ id: 'tram', ad: 'Tramvaydan sağ çık' }, { id: 'torba', ad: 'Fırının torbasını unutma' }, { id: 'gamze', ad: 'Gamze’ye moral ver' }, { id: 'aci', ad: 'Dik videonun açısını çöz' }], gerek: 3,
      odul: { guven: { doruk: +1 }, not: 'Doruk sana biraz daha yakın · sezon ipucu: dik video soldan çekilmiş. Solda kim vardı?' } },
    { id: 'e2_yan', ad: 'Arşivdeki kahkaha', yan: true, alt: 'On bir yıldır gülmeyen biri arşivde gülüyor.',
      adimlar: [{ id: 'sor', ad: 'Müjgan Hanım’a neye güldüğünü sor' }],
      odul: { not: 'Müjgan Hanım bir gün sana bir şey gösterecek. Ne olduğunu sezon bilir.' } }],
  nodes: {
    g2soguk: { set: 'ofis', soguk: true, lines: [
      [N, 'Bir patron odası. Masa yok. Odanın ortasında iki kişilik bir yatak, yatağın üstünde ayakkabılı bir adam.'],
      [N, 'Elindeki tablette senin yüzün. Ördekler, köpek, ekmek. Adam tavana bakıp gülümsüyor, otuz yıldır uyumamış biri gibi.'],
      [N, 'Bir sloganı iki eliyle havaya yazıyor. Harfleri yalnız o görüyor.'],
      [N, 'Bu yatağın kenarına oturmak için önce bir tramvaydan sağ çıkman gerek.']],
      next: 'b0' },
    b0: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 2 · Dört Milyon Kişi Pijamamı Gördü', on: [], lines: [
      [N, 'Sabah yedi. Dört milyon altı yüz bin. Gece yatarken dört milyondu. Uyurken altı yüz bin kişi daha seni izlemiş.'],
      [N, 'Kapıyı açıyorsun. Köpek hâlâ paspasta. Başını kaldırıyor, bir kere esniyor, kuyruğunu iki kere vuruyor. Günaydın der gibi.'],
      [N, 'Kulağındaki küpe sabah ışığında parlıyor: üç bin dört yüz on yedi. Gece biri boynuna bir kâğıt asmış. Kurşun kalemle: “UCU.”'],
      [N, 'Alt kattan Şükran Teyze’nin sesi: “Ben astım! Adı Ucu artık! İnternet öyle diyor!”'],
      [N, 'Ucu sana bakıyor. Sen Ucu’ya. Bir isim böyle konuluyor demek. Merdiven boşluğunda, kurşun kalemle.']],
      next: 'b1' },

    b1: { set: 'ev', mood: 'safak', on: ['anne'], tepki: [{ satir: 0, secenekler: [{ t: 'Haklısın anne.', y: 1, ifade: 'gulumse', cevap: 'Biliyorum. Ama sağ ol.' }, { t: '(çayı al)', y: 0 }, { t: 'Başlama sabah sabah.', y: -1, ifade: 'kizgin', cevap: 'Sabah sabah başlanır. Akşam bitirilir.' }] }], lines: [
      ['anne', 'Gece üç kişi daha aradı. Kuzenin, komşunun kızı, bir de emekli müdürüm. Müdürüm! Yetmiş iki yaşında! O bile izlemiş!'],
      [N, 'Annen çayı önüne koyuyor. Bardağın altına bir kâğıt peçete, peçetenin üstüne iki dilim ekmek. Dün akşamki somun.'],
      ['anne', 'Bugün işe gidiyorsun. Takım giy. Ördeklerin intikamını takımla alırsın.'],
      [N, 'Kapı zili çalıyor. Bir kurye. Elinde kocaman bir çiçek. Beyaz güller, bir kurdele, bir kart.', 'bahane_babaanne'],
      [N, 'Annen kartı açıyor, yüksek sesle okuyor: “Babaannenize acil şifalar dileriz. Uykum Yatak · Muhasebe Katı.”', 'bahane_babaanne'],
      [N, 'Annen kartı indiriyor. Gözlüğünü indiriyor. Çok yavaş.', 'bahane_babaanne'],
      ['anne', 'Hangi babaanne? Senin babaannen iki bin dokuzda öldü. Cenazesinde sen bana elini vermedin, Şükran Teyze’ye verdin. Hatırlıyorum.', 'bahane_babaanne'],
      ['anne', 'Ölüleri yalana karıştırmayacaksın. Bu bir kural. Dilbilgisi kuralı değil, insanlık kuralı.', 'bahane_babaanne'],
      [N, 'Annen gülleri vazoya koyuyor. Babaannenin fotoğrafının yanına. Fotoğraftaki kadın sana bakıyor gibi.', 'bahane_babaanne'],
      [N, 'Annen kapının yanındaki askıdan babanın eski kravatını alıp boynuna atıyor. “Al. Bu uğurludur. Baban bununla tayin kazanmıştı.”']],
      next: 'b2' },

    b2: { set: 'sokak', on: [], lines: [
      [N, 'Sekiz on. Kabataş. Tramvay durağı. Takım, kravat, güneş gözlüğü. Kasımda güneş gözlüğü. Kimse tanımasın diye.'],
      [N, 'Tramvay geliyor. Biniyorsun. Herkes telefonunda. Herkes. Bir kadın, bir öğrenci, bir amca, bir takım elbiseli adam.'],
      [N, 'Takım elbiseli adamın telefonundan bir ses: “Ucunu da yedim.” Adam gülümsüyor. Telefonu kapatıyor. Sonra yine açıyor.'],
      [N, 'Fındıklı. Bir kadın yanındakine telefonunu gösteriyor. “Köpeğe bak” diyor. “Köpeğe bak, ne kibar.”'],
      [N, 'Sultanahmet. Bir öğrenci kulaklığını çıkarıp arkadaşına dönüyor: “Hocaya ödevi sormuşlar, ‘ucunu da yedim’ demiş.” Arkadaşı gülmekten tutunuyor.'],
      [N, 'Ve karşı koltukta, annesinin kucağında, yedi yaşında bir çocuk. Seni izliyor. Gözlüğüne rağmen. Takımına rağmen.'],
      [N, 'Çocuk annesinin koluna dokunuyor. Fısıltıyla değil, bütün vagonun duyacağı sesle: “Anne! Ucunu da yedim! Ucunu da yedim bu!”'],
      [N, 'Vagon dönüyor. Kırk kişi. Kırk telefon kalkıyor. Tramvay Beyazıt’ta duruyor, kapılar açılmıyor. Ne yapacaksın?']],
      ipucu: 'Kırk kamera ve yedi yaşında bir çocuk. Ne yaptığın, internetin ikinci gününde seni nasıl hatırlayacağını belirler.',
      sure: 9,
      choices: [
        { t: 'Çocuğun yanına eğil. Bir fotoğraf. Gülümse.', to: 'b2b', set: 'tram_poz', adim: 'e2_dalga.tram', varsayilan: true },
        { t: 'Gözlüğü indir, dönüp kapıya yürü. Kaç.', to: 'b2b', set: 'tram_kac' },
        { t: 'Çocuğa dön. Ciddi bir yüzle: “Ucunu da yedim.”', to: 'b2b', set: 'tram_soyle', adim: 'e2_dalga.tram' }] },

    b2b: { set: 'sokak', on: [], lines: [
      [N, 'Çocuğun yanına eğiliyorsun. Annesi çekiyor. Çocuk iki parmağını kaldırıyor, sen de kaldırıyorsun. Kırk telefon da çekiyor.', 'tram_poz'],
      [N, 'Çocuk kulağına fısıldıyor: “Köpek senin mi?” “Değil” diyorsun. “Ama bende yatıyor.” Çocuk ciddi ciddi başını sallıyor: “O zaman senin.”', 'tram_poz'],
      [N, 'Kapıya yürüyorsun. Kapı açılmıyor. Arkanda kırk telefon. Bir ses: “Kaçıyor! Kaçıyor!” Bir başka ses: “Kaçmakta da haklı.”', 'tram_kac'],
      [N, 'Kapı açılınca iniyorsun. Yanlış durak. Laleli. Gözlüğün buğulanmış. Bir sonraki tramvayı beş dakika bekliyorsun, kimseye bakmadan.', 'tram_kac'],
      [N, 'Çocuğa dönüyorsun. Gözlüğü indiriyorsun. Bir duraklama. “Ucunu da yedim.” Çocuk çığlık atıyor. Vagon alkışlıyor.', 'tram_soyle'],
      [N, 'Kırk telefonun on biri bu anı yüklüyor. Akşama “Tramvayda canlı performans” diye bir video dolaşacak. Şimdi bilmiyorsun.', 'tram_soyle'],
      [N, 'Merter Tekstil Merkezi. İniyorsun. Telefonunda dört milyon dokuz yüz bin. Bir de Gamze’den bir mesaj, saat altı otuzda: “Kapıda kuyruk var. Sabah altı buçuk. Kuyruk.”']],
      next: 'g2gamze' },

    // Mini oyun (sohbet): Gamze kuyruktan yazıyor.
    g2gamze: { set: 'sokak', lines: [
      [N, 'Merter’in kaldırımında duruyorsun. Gamze yazmaya devam ediyor. Gamze’nin mesajları un gibi: küçük, beyaz, her yere yapışıyor.']],
      ipucu: 'Gamze moral istemez. Ama bir cümle bekler.',
      oyun: { tur: 'sohbet', kim: 'gamze', soru: 'Gamze fırından yazıyor.', akis: [
        ['gamze', 'babam kuyruğa çay dağıtıyor. kimseden para almadan'],
        ['gamze', 'bir kadın “ucu nerede” diye sordu. hangi ucu? ekmeğin ucu mu köpeğin adı mı'],
        { secenek: [
          { t: 'İkisi de bence.', y: 1, cevap: [['gamze', 'şükran teyze köpeğe ucu demiş. bütün mahalle duymuş. adı kaldı']] },
          { t: 'Kuyruk bitince yaz bana.', y: 0, cevap: [['gamze', 'bitmiyor ki. biri gidiyor iki kişi geliyor']] },
          { t: 'Kusura bakma. Başınıza iş açtım.', y: 0, cevap: [['gamze', 'iş açtın. ama iki yüz somun sattık. öğlene kadar']] }] },
        ['gamze', 'babam bir şey diyor, aynen yazıyorum'],
        ['gamze', '“o çocuğa söyle, ucu yolda yenir ama kuyruk yolda beklenmez”'],
        ['gamze', 'ne demek bilmiyorum. babam da bilmiyor bence'],
        { secenek: [
          { t: 'Hamdi Usta’ya selam söyle. Akşam uğrarım.', y: 1, cevap: [['gamze', 'söylerim. o selam söylemez ama gülümser. aynı şey']] },
          { t: 'Takım giydim, kimse tanımıyor.', y: 0, cevap: [['gamze', 'takımla mı? fotoğraf at'], ['gamze', 'yok atma'], ['gamze', 'at']] },
          { t: 'Usta’ya söyle, felsefeyi bıraksın.', y: -1, cevap: [['gamze', 'söyledim. “felsefe değil gözlem” dedi. kırk beş yıllık']] }] },
        ['gamze', 'kaşımda un var di mi. herkes bakıyor'],
        { secenek: [
          { t: 'Var. Sol kaşında. Silme.', y: 1, cevap: [['gamze', 'sağ kaşımdaymış. sen de bilmiyosun'], ['gamze', 'ama silmedim']] },
          { t: 'Bilmiyorum, görmedim ki.', y: 0, cevap: [['gamze', 'iyi. bilmemek de bir cevap']] }] }],
        sonucMetni: { iyi: 'Gamze bir ekmek fotoğrafı atıyor. Ucu kopuk. Altında: “Senin için ayırdım.”', orta: 'Gamze “kuyruk” yazıp çevrimdışı oluyor. Kuyruk da çevrimdışı olmuyor.', kotu: 'Gamze “tamam” yazıyor. Fırında “tamam” tepsiyi fırından çıkarmak demek. Konuşmayı da.' } },
      choices: [
        { t: 'Gamze’yle yazıştın. Bir ekmek senin için ayrıldı.', to: 'b3', sonuc: 'iyi', guven: { gamze: +1 }, adim: 'e2_dalga.gamze' },
        { t: 'Gamze’yle kısaca yazıştın.', to: 'b3' }] },

    b3: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'Uykum Yatak. Merter. Beş katlı bir bina. Girişte bir yatak vitrini, yatağın üstünde bir manken uyuyor. Mankenin yüzünde huzur var, senin yok.'],
      [N, 'Asansörden iniyorsun. Muhasebe katı. Kapı açılıyor. Kırk iki kişi aynı anda başını kaldırıyor.'],
      [N, 'Sessizlik. Sonra Selçuk ayağa kalkıyor, yavaşça alkışlamaya başlıyor. Arkasından Tülay. Sonra hepsi.'],
      [N, 'Masana bakıyorsun. Ekranın üstüne biri bir somun ekmek koymuş. Ucu kopartılmış. Kurdeleyle bağlanmış. Altında bir kart: “Kalanı bizden.”'],
      [N, 'Panonda dün yoktu, bugün bir çıktı var: senin yüzün, ördekler, köpek. Üstünde kalın harflerle: “AYIN ÇALIŞANI: DEĞİL.”'],
      [N, 'Alkış birden kesiliyor. Müjgan Hanım odasının kapısında. Siyah ceket, siyah pantolon, siyah bir kahve kupası. Kupada beyaz yazı: “Bakiye.”'],
      ['mujgan', 'Günaydın. Dört yüz on iki faturanın üç yüz doksanı bekliyor. Kalanı da sizi bekliyor.'],
      ['mujgan', 'Necdet Bey sizi bekliyor. Dokuzda. Saat dokuzu iki geçiyor.'],
      [N, 'Kahveden bir yudum alıyor. Odasına dönüyor. Kapıyı kapatmıyor. Müjgan Hanım kapısını hiç kapatmaz. Herkesi duyar.']],
      next: 'b4' },

    b4: { set: 'ofis', mood: 'gergin', on: ['necdet'], tepki: [{ satir: 2, secenekler: [{ t: 'Gerçekten rahatmış.', y: 1, ifade: 'gulumse', cevap: 'Değil mi? Yüz kırk yay!' }, { t: '(yatağa otur)', y: 0 }, { t: 'Ayakta durayım.', y: -1, cevap: 'Ayakta karar veren yanılır.' }] }], lines: [
      [N, 'Beşinci kat. Necdet Bey’in odası. Masa yok. Odanın ortasında iki kişilik bir yatak. Necdet Bey yatağın üstünde. Uzanmış. Ayakkabılarıyla.'],
      [N, 'Kravatı gevşek, saçları gümüş. Başının altında iki yastık. Elinde bir tablet. Tablette sen.'],
      ['necdet', 'Gel, otur. Yatağa otur. Burada herkes yatağa oturur. Yatak Bey’le konuşuyorsun, sandalyeyle değil.'],
      [N, 'Yatağın kenarına oturuyorsun. Yatak seni yavaşça yutuyor. Hafızalı sünger. Necdet Bey memnun.'],
      ['necdet', 'Dün işe gelmedin. Biliyorum. Bütün Türkiye biliyor. Ben otuz yıldır bu şirketi yönetiyorum, bir gün bile işe gelmemezlik yapmadım. Bir gün bile.'],
      ['necdet', 'Migren dedin. Migrenli insan iskelede pijamayla durmaz. Bizim yatakta migren olmaz zaten. Ortopedik.', 'bahane_migren'],
      ['necdet', 'Babaanne dedin. Müjgan Hanım çiçek yollamış. Şirketin parasıyla. Yetmiş beş lira. Bu bir masraf kalemi. Hangi kaleme yazacağız bunu?', 'bahane_babaanne'],
      ['necdet', 'Tükendim yazmışsın. Dürüstsün. Bunu sevdim. Ama dürüst insan da iskelede pijamayla durmaz. Ya da durur. Bilmiyorum. Kafam karıştı.', 'bahane_durust'],
      [N, 'Necdet Bey tableti göğsüne bırakıyor. Tavana bakıyor. Uzun bir süre. Sonra gülümsüyor, kendi kendine.'],
      ['necdet', 'Ama şimdi dinle. Bu sabah pazarlama müdürü aradı. Satışlar dün gece yüzde on iki artmış. Neden? Bilen yok. Yorumlarda biri yazmış: “Bu kişi Uykum Yatak’ta çalışıyor, ben de yatağımı oradan aldım.”'],
      ['necdet', 'Sen bizim için çalışıyorsun. Pijamalısın. Uykusuzsun. İnsanlar seni görünce bir yatak istiyor. Bu bir mucize.']],
      next: 'b4b' },

    b4b: { set: 'ofis', mood: 'gergin', on: ['necdet'], lines: [
      [N, 'Necdet Bey doğruluyor. İlk kez. Ayaklarını yataktan sarkıtıyor. Bir bölge müdürü gibi değil, bir esnaf gibi.'],
      ['necdet', 'Bir reklam çekeceğiz. Sen, pijama, bir yatak. Slogan hazır, gece buldum. “Ucunu da yedin mi? Uykunu yeme. Uykum Yatak.”'],
      [N, 'Necdet Bey sloganı iki eliyle havaya yazıyor. Harfleri görüyormuş gibi. Hiçbir harfi göremiyorsun.'],
      ['necdet', 'Perşembe sabah. Sarıyer’de bir plaj. Gün doğarken bir yatak, kumun üstünde. Sen uyanıyorsun. Martılar. Muhteşem. Dünkü günü de unuturuz. İzin değil, görev sayarız.'],
      [N, 'Ceketinin cebinde telefonun titriyor. Görmüyorsun ama biliyorsun. Dört milyon kişinin biri daha.']],
      ipucu: 'Bir patron, bir yatak, bir slogan. Ne cevap verdiğin, iş yerinde kim olacağını ve kimin sana bundan sonra nasıl bakacağını belirler.',
      choices: [
        { t: '“Tamam. Çekelim.”', to: 'b5', set: 'reklam_evet', guven: { mujgan: -1 } },
        { t: '“Bir şartla: fırının yeşil torbası da reklamda olsun. Hamdi Usta’ya da ücret.”', to: 'b5', set: ['reklam_evet', 'reklam_pazarlik'], guven: { hamdi: +1 }, adim: 'e2_dalga.torba' },
        { t: '“Hayır. Ben muhasebeciyim. Yüzüm satılık değil.”', to: 'b5', set: 'reklam_hayir', guven: { mujgan: +1 } }] },

    b5: { set: 'ofis', mood: 'gergin', on: ['necdet'], lines: [
      [N, 'Necdet Bey yatağa geri uzanıyor. Kollarını açıyor, bir kartal gibi. “Biliyordum” diyor. “Dün gece rüyamda gördüm.”', 'reklam_evet'],
      [N, 'Necdet Bey bir an susuyor. “Torba” diyor. “Yeşil torba.” Tavana bakıyor. “Rakip markanın rengini de çıkarmaz. Kabul. Esnafa ücret de kabul.” Elini sıkıyorsun. Necdet Bey yatarak sıkıyor.', 'reklam_pazarlik'],
      [N, 'Necdet Bey yataktan doğruluyor. Bu sefer gülümsemiyor. “Peki” diyor. “O zaman dünkü günü yıllık izninden düşeriz. Bir de tutanak. Müjgan Hanım yazar.”', 'reklam_hayir'],
      [N, '“Saygı duyuyorum ama” diyor. “Saygı duyduğum şeylerin çoğunu sevmem.” Yatağa geri uzanıyor. Toplantı bitti.', 'reklam_hayir'],
      [N, 'Kapıya yürüyorsun. Arkandan Necdet Bey’in sesi: “Bir de o köpek. Köpek senin mi?” Cevap vermeden çıkıyorsun. Cevabı sen de bilmiyorsun.']],
      next: 'b5b' },

    b5b: { set: 'ofis', on: [], lines: [
      [N, 'Öğle yemeği. Yemekhane. Bodrum kat, floresan ışık, plastik tepsiler. Bugün kuru fasulye, pilav, cacık.'],
      [N, 'Aşçı Nazmiye Abla tepsine kepçeyi boşaltıyor. Sonra ekmek sepetine uzanıyor. İçinden özenle seçiyor. Bir dilim değil. Bir uç. Bir ekmeğin ucu.'],
      [N, '“Sana özel” diyor. Kepçeyi kaldırıp göz kırpıyor. Arkandaki kuyrukta biri gülüyor, biri fotoğraf çekiyor.'],
      [N, 'Masaya oturuyorsun. Selçuk karşına geçiyor. Telefonunu gösteriyor. WhatsApp çıkartmaları. Senin yüzün, ördekler, altında yazılar. “Pazartesi sendromu: Ucunu da yedim.” “Maaş yattı, ucunu da yedim.”'],
      [N, '“Seksen bin kişi indirmiş” diyor Selçuk. “Annem bile kullanıyor. Teyzeme ‘bayramda gelemiyoruz’ yazmış, altına seni koymuş.”'],
      [N, 'Tülay yanına oturuyor. Kısık sesle: “Bir şey söyleyeyim mi? Muhasebe katında herkes kıskanıyor. Ben dahil. Ben de bir gün işe gitmesem kimse fark etmez.”'],
      [N, 'Kerim Abi tepsisini bırakıp oturuyor. Yirmi yıllık muhasebeci. Hiç gülmez. Kaşığını sallıyor. “Bu iş iki hafta” diyor. “Sonra unutulursun. Unutulunca da ne kalır, biliyor musun? Dosyan kalır.”'],
      [N, 'Kerim Abi fasulyesine dönüyor. Kimse ne demek istediğini sormuyor. Herkes biliyor. Bu katta herkesin bir dosyası var.']],
      next: 'b6' },

    b6: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'Öğleden sonra üç. Arşiv odası. Klasörler tavana kadar. Yirmi yıllık faturalar, yirmi yıllık toz. Kimse buraya gelmez. Sen geliyorsun, kahve makinesinin faturası için.'],
      [N, 'İki raf arasında birinin sırtı. Siyah ceket. Müjgan Hanım. Elinde telefonu. Omuzları sarsılıyor.'],
      [N, 'İlk aklına gelen: ağlıyor. Ama sonra bir ses. Kısa, bastırılmış, burundan gelen bir ses. Bir kahkaha.'],
      [N, 'Müjgan Hanım gülüyor. Bu şirkette on bir yıldır kimse Müjgan Hanım’ın güldüğünü görmedi. Selçuk bir kere gördüğünü iddia etmişti, kimse inanmamıştı.'],
      [N, 'Telefonun ekranında bir şey yazıyor. Hızlı. İki başparmakla. Bir genç gibi. Sonra telefonu ceketinin iç cebine sokuyor ve dönüyor.'],
      [N, 'Seni görüyor. Yüzü bir saniyede eski hâline dönüyor. Kahve kupası. Bakiye.'],
      ['mujgan', 'Kahve makinesinin faturası mı? Üçüncü rafta. Mavi klasör. Dün gece siz bulmuşsunuz o kuruşu. Kimse söylemedi ama ben gördüm.'],
      [N, 'Rafların arasında ikiniz kalıyorsunuz. Toz havada asılı. Müjgan Hanım çıkmak için senin önünden geçmek zorunda. Geçmiyor. Bekliyor.']],
      ipucu: 'On bir yıldır gülmeyen birini gülerken gördün. Ne yaptığın, o kişinin bir gün sana ne göstereceğini belirler.',
      choices: [
        { t: '“Neye güldünüz, Müjgan Hanım?”', to: 'b6b', set: 'mujgan_sor', adim: 'e2_yan.sor' },
        { t: 'Hiçbir şey sorma. Kenara çekil, geçmesine izin ver.', to: 'b6b', set: 'mujgan_gec', guven: { mujgan: +1 } }] },

    b6b: { set: 'ofis', on: ['mujgan'], lines: [
      [N, 'Müjgan Hanım sana bakıyor. Uzun. Sonra kahvesinden bir yudum. “Bir fatura” diyor. “Komik bir fatura. Bir müşteri on yedi yastık almış, tek kişilik yatağa.” Yalan söylediğini biliyorsun. O da biliyor.', 'mujgan_sor'],
      [N, '“Bir gün size de gösteririm” diyor. Bu bir tehdit mi, bir söz mü, anlayamıyorsun.', 'mujgan_sor'],
      [N, 'Kenara çekiliyorsun. Müjgan Hanım geçiyor. Kapıda duruyor. Arkasını dönmeden: “Teşekkür ederim.” Bu da on bir yılda bir ilk.', 'mujgan_gec'],
      [N, 'Mavi klasörü buluyorsun. Kahve makinesinin faturası. Bir kuruş. Dün gece onu buldun. Dört milyon kişi seni başka bir şey için tanıyor.'],
      [N, 'Telefonun titriyor. Doruk’tan mesaj: “Akşam yedi, iskele. Konuşmamız lazım. Kanal deli gibi. Bir de biri var, seni soruyor.”']],
      next: 'b6c' },

    b6c: { set: 'sokak', on: [], lines: [
      [N, 'Akşam altı. Uykum Yatak’ın girişi. Turnikede güvenlik görevlisi Cemal Abi. Kartını okutuyorsun. Yeşil yanıyor. Cemal Abi rahatlıyor.'],
      [N, '“Sabah kırmızı yanacak diye korktum” diyor. “Kovulanların kartı kırmızı yanar. Bugün ikisi kırmızı yandı, ikisi de satıştan. Sen yeşilsin. Aferin.”'],
      [N, 'Vitrine bakıyorsun. Sabah yatakta uyuyan mankenin üstünde artık lacivert, sarı ördekli bir pijama. Koltuğunun altına plastik bir ekmek sıkıştırılmış.', 'reklam_evet'],
      [N, 'Vitrinin camına bir afiş yapıştırılmış: “Çok yakında. Uykunu yeme.” Necdet Bey iş bekletmiyor.', 'reklam_evet'],
      [N, 'Vitrine bakıyorsun. Manken aynı. Ama yanına biri bir kâğıt bırakmış, el yazısı, tükenmez kalem: “Burada çalışıyor. Yüzünü satmıyor. Saygı.” Altında dört imza. Hiçbirini tanımıyorsun.', 'reklam_hayir'],
      [N, 'Otobüs durağında iki genç seni görüyor. Biri dürtüyor öbürünü. Öbürü seni videoya alıyor. Sana sormadan. Gülümsemeye çalışıyorsun. Yüzünün hangi kasının gülümseme olduğunu unutmuşsun.'],
      [N, 'Merter’den Beşiktaş’a bir saat. Yol boyunca üç kişi “Ucunu da yedim” diyor. Biri saygıyla, biri alayla, biri telefonuna konuşurken. Hiçbiri sana bakmıyor bile.']],
      next: 'b7' },

    b7: { set: 'iskele', mood: 'gece', on: ['doruk', 'berk'], tepki: [{ satir: 1, secenekler: [{ t: 'Tebrikler.', y: 1, ifade: 'gulumse', cevap: 'Tebrik sana. Ben sadece mikrofon tuttum.' }, { t: '(Pamuk’u okşa)', y: 0 }, { t: 'Ben ne alıyorum?', y: -1, cevap: 'Haklı soru. Çok haklı.' }] }], lines: [
      [N, 'Akşam yedi. Beşiktaş iskelesi. Vapur ışıkları suya dökülmüş. Doruk aynı yerde, Pamuk elinde, ama bu sefer kimseye soru sormuyor.'],
      ['doruk', 'Altı yüz kırk bin. On bir binden altı yüz kırk bine. Bir günde. Annem aradı, “oğlum iş buldun mu” diye. Hayır anne, iş bulmadım, iş beni buldu.'],
      [N, 'Doruk telefonunu gösteriyor. Mesaj kutusu. Bir deterjan markası. Bir kargo şirketi. Bir çiğ köfteci. Bir de bir yatak markası, rakip.'],
      ['doruk', 'Çiğ köfteci şöyle yazmış: “Ucunu da yedim dürüm. Lavaşın ucunu biz yiyoruz, siz rahat edin.” Ne demek bu? Kim yiyor? Nasıl rahat ediyorum?'],
      [N, 'Bir de bir belediye. Doruk okurken sesi incelip kalınlaşıyor: “Gıda israfına karşı kampanya. Ucunu da yiyin, hiçbir şeyi atmayın. Yüzü olarak sizi düşünüyoruz.”'],
      ['doruk', 'Belediye. Belediye beni düşünüyor. Ben belediyeye üç yıldır ceza ödüyorum, iskelede izinsiz çekim diye.'],
      [N, 'Kanaldaki video yüz bulanık, ama torba net. Yorumlarda herkes torbayı yakınlaştırmış. “Hamdi Fırını · 1979.” Bulanıklık hiçbir şeyi saklamamış.', 'yuz_bulanik'],
      [N, 'Kanalda video yok. Doruk koymamış. Söz vermişti. Ama Hesap Kitap Mizah’taki dik video her yerde, Doruk’un kanalına da insanlar oradan akmış.', 'izin_yok'],
      ['doruk', 'Ama bir şey var. Asıl patlayan bizim video değil. Dik olan. Hesap Kitap’taki. O dik video soldan çekilmiş. Bizim kameramız sağdaydı.'],
      [N, 'Berk bir bankta oturuyor. Kulaklıkları boynunda. Telefonuna bakıyor. Başını kaldırmıyor.'],
      ['berk', 'Biri iskelede telefonla çekmiştir abi. Herkes çekiyordu. Sabahın sekizinde iskele dolu.'],
      ['doruk', 'Sabahın sekizinde iskele dolu ama kimse durup bizi çekmiyordu. Biz kimiz ki?'],
      ['berk', 'Artık biriz işte.'],
      [N, 'Berk kalkıp çay almaya gidiyor. Üç çay. Sana da. Ama kendi bardağını uzakta içiyor.']],
      next: 'g2ara' },

    // Mini oyun (ara): Berk çay almaya gitmişken iskeleye bak. Dik video soldan çekilmiş: solda ne var?
    g2ara: { set: 'iskele', on: ['doruk'], lines: [
      ['doruk', 'Bak. Videoyu durdurdum. Sen, köpek, ben. Soldan çekilmiş. Tam bu açıdan. Sabah sekizde burada kim vardı?'],
      [N, 'Doruk telefonunu sana tutuyor. Kadraj soldan, alçaktan. Dönüp sola bakıyorsun. İskelenin sol tarafı akşamın ışığında.']],
      ipucu: 'Bir video bir yerden çekilir. O yere bakan, çekeni görür.',
      oyun: { tur: 'ara', soru: 'Dik video soldan, alçaktan çekilmiş. İskelenin soluna bak.', gerek: 2, hak: 3,
        noktalar: [
          { x: 22, y: 58, ad: 'Bank', t: 'Alçak bir bank. Buradan bakınca kadraj tutuyor: sen, köpek, Doruk. Videodaki açı bu. Sabah bu bankta kim oturuyordu?' },
          { x: 46, y: 34, ad: 'Çay ocağı', t: 'Çaycı: “Sabah sekizde burada sizin ekipten başka kimse yoktu. Bir de iki kedi.” Kediler telefon tutmaz.' },
          { x: 70, y: 66, ad: 'Rıhtım babası', t: 'Paslı bir halat babası. Üstünde kablolu bir kulaklığın plastik ucu takılı kalmış, kopmuş. Kim kopardı bunu?' },
          { x: 84, y: 30, ad: 'Simit büfesi', bos: true, t: 'Büfeden iskele görünmüyor. Büfeci de görmüyor, sadece simit görüyor.' },
          { x: 12, y: 30, ad: 'Vapur turnikesi', bos: true, t: 'Turnikeden geçen herkes telefona bakıyor. Kimse kimseyi çekmiyor. Herkes kendini çekiyor.' },
          { x: 58, y: 76, ad: 'Martılar', bos: true, t: 'Bir martı sana bakıyor. Martılar her şeyi görür. Ama ifade vermez.' }],
        sonucMetni: { tamam: 'Alçak bir bank, kimsenin olmadığı bir sabah, kopmuş bir kulaklık ucu. Bir şey birleşiyor ama henüz adı yok.', eksik: 'Berk çaylarla dönüyor. Açıya bakmayı bırakıyorsun. Berk de bir an bankaya bakıyor.' } },
      choices: [
        { t: 'Videonun açısını buldun: alçak bir bank.', to: 'g2berk', sonuc: 'tamam', adim: 'e2_dalga.aci' },
        { t: 'Açıyı bulamadın.', to: 'g2berk' }] },

    // İskelede Berk: uzun, karşılıklı konuşma. Berk bir şey saklıyor (kanon: 4. ve 7. bölüm).
    g2berk: { set: 'iskele', on: ['berk'], lines: [
      [N, 'Berk üç çayla dönüyor. Birini sana uzatıyor. Doruk telefonla bir markayla konuşmaya uzaklaşıyor, Pamuk’u sallayarak.'],
      ['berk', 'Abi, abla, şey. Sen bu videodan para kazanacak mısın?'],
      [N, 'Berk soruyu çay bardağına sormuş gibi. Gözü bardakta.'],
      ['berk', 'Yani herkes kazanıyor gibi. Çiğ köfteci, deterjan, belediye. Sen yüzsün. Yüz kazanır.'],
      [N, 'Kablolu kulaklığı boynunda. Kablo cebine, telefona gidiyor. Telefonun ekranı aşağı dönük.'],
      ['berk', 'Benim annem Bağcılar’da. Dikiş atölyesinde. Gözleri bozuldu. Ben üç yıldır Doruk’la geziyorum, adım bir kere yazılmadı.'],
      ['berk', '“Kamera: Berk.” İki kelime. Doruk “yazarım” diyor. Üç yıldır yazıyor yani. Kafasında.'],
      [N, 'Berk gülüyor ama gülüşü kısa kesiliyor. Bir vapur düdüğü onun yerine uzatıyor.'],
      ['berk', 'Bir şey sorayım. Biri sana çok para teklif etse. Senin olmayan bir şey için. Alır mısın?']],
      tepki: [
        { satir: 3, secenekler: [{ t: 'Kazanmayacağım.', y: 0, cevap: 'Kazan. Kazanmazsan başkası kazanır. Hep öyle.' }, { t: '(çayını iç)', y: 0 }, { t: 'Sana ne?', y: -1, ifade: 'utangac', cevap: 'Haklısın. Bana ne. Pardon.' }] },
        { satir: 6, secenekler: [{ t: 'Yazmalı.', y: 1, ifade: 'gulumse', cevap: 'Değil mi? İki kelime. Üç yıl.' }, { t: '(başını salla)', y: 0 }, { t: 'Sen de yaz kendin.', y: -1, ifade: 'saskin', cevap: 'Kanal onun. Ben yazarsam hırsızlık olur.' }] }],
      ipucu: 'Berk’in sorusu bir varsayım gibi duruyor. Varsayımlar bazen itiraf provasıdır.',
      choices: [
        { t: '“Benim olmayan bir şeyi satamam ki.”', to: 'g2berk2', set: 'g2_berk_satamam' },
        { t: '“Annen için mi soruyorsun?”', to: 'g2berk2', set: 'g2_berk_anne' },
        { t: '“Kim teklif etti Berk?”', to: 'g2berk2', set: 'g2_berk_kim' }] },

    g2berk2: { set: 'iskele', on: ['berk'], lines: [
      ['berk', 'Doğru. Doğru. Ben de öyle düşünüyorum. Yani düşünürdüm.', 'g2_berk_satamam'],
      [N, 'Berk çayını bir dikişte bitiriyor. Sıcak. Yüzünü buruşturmuyor bile.', 'g2_berk_satamam'],
      ['berk', 'Herkes annesi için yapar. Ama herkes de “annem için” der. Ben demiyorum. Ben sadece soruyorum.', 'g2_berk_anne'],
      [N, 'Sadece soruyor. Elleri sadece cebinde. Gözü sadece suda.', 'g2_berk_anne'],
      ['berk', 'Kimse. Kimse! Varsayım. Doruk varsayım yapar ya hep, ondan bulaştı.', 'g2_berk_kim'],
      [N, 'Kimse. Berk “kimse”yi iki kere söylüyor. Bir kere söylenen kimse kimsedir. İki kere söylenen biridir.', 'g2_berk_kim'],
      [N, 'Doruk telefonu kapatıp geri geliyor. “Kargo şirketi” diyor, “kargoyu köpek getirsin istiyorlar.” Berk gülüyor. Bu sefer gülüşü yetişiyor.']],
      next: 'b8' },

    b8: { set: 'iskele', mood: 'gece', on: ['doruk', 'tuna'], lines: [
      [N, 'Bir ayakkabı sesi. Beyaz spor ayakkabılar, lacivert bir takım. Takımın altında tişört. Tişörtün üstünde altın bir zincir. Saçı geriye taranmış.'],
      [N, 'Adam iki telefon taşıyor. Biri kulağında, biri elinde. Kulağındakini indiriyor: “Seni ararım, şu an tarih yazıyorum.”'],
      ['tuna', 'Tuna Ergin. Viral Medya. Mesaj attım, cevap vermedin. Gelmek zorunda kaldım. Ben zorunda kalınca gelirim.'],
      [N, 'Elini uzatıyor. Sıcak, kuru bir el. Doruk’a da uzatıyor. Doruk sıkıyor, Pamuk’u öbür eline alıyor, uzaklaştırıyor.'],
      ['tuna', 'Bakın. Bu bir dalga. Dalga iki hafta sürer. Ya üstünde sörf yaparsın, ya altında kalırsın. Benim işim sörf tahtası satmak.'],
      ['tuna', 'Reklamlar, markalar, televizyon. Sen yüz, Doruk kanal. Ben arada. Yüzde otuz. Çok mu? Hiç değil. Yalnız kalırsanız yüzde yüz kaybedersiniz.'],
      [N, 'Tuna bir kartvizit uzatıyor. Siyah, parlak. Altın harflerle tek kelime: “VİRAL.” Arkasında bir adres. Maslak. Kat on dört.'],
      ['tuna', 'Yarın, öbür gün, ne zaman istersen. Ama şunu bil. İnternet unutur. Hem de çok çabuk. Ben unutturmam.'],
      [N, 'Kartvizit elinde. Doruk sana bakıyor. Berk çay bardağının üstünden Tuna’ya bakıyor, sonra hemen başka yere. Ne yapacaksın?']],
      ipucu: 'Siyah bir kart, altın bir kelime. Kartla ne yaptığın, bu adamın bir dahaki sefere nasıl kapını çalacağını belirler.',
      choices: [
        { t: 'Kartı al. Cebine koy. “Düşüneceğim.”', to: 'b8b', set: 'kart_al' },
        { t: 'Kartı ortadan yırt. “Biz sörf yapmayız.”', to: 'b8b', set: 'kart_yirt', guven: { doruk: +1 } },
        { t: 'Kartı Doruk’a ver. “Kanal onun. O karar versin.”', to: 'b8b', set: 'kart_doruk', guven: { doruk: +1 } }] },

    b8b: { set: 'iskele', mood: 'gece', on: ['doruk', 'tuna'], lines: [
      [N, 'Kartı cebine koyuyorsun. Tuna başını sallıyor, bir öğretmen gibi. “Akıllıca” diyor. “Düşünenler kazanır. Ama çabuk düşün.”', 'kart_al'],
      [N, 'Kartı yırtıyorsun. İki parça. Tuna gülümsüyor. Cebinden bir kart daha çıkarıp uzatıyor. Aynısı. “Herkes ilkini yırtar” diyor. “İkincisini saklar.” İkinciyi Doruk alıyor, sen değil.', 'kart_yirt'],
      [N, 'Kartı Doruk’a uzatıyorsun. Doruk bir an tutuyor. Tuna’nın gözleri bir sana, bir Doruk’a. “İkiniz bir takım mısınız?” diyor. Kimse cevap vermiyor. Doruk kartı Pamuk’un tüylerinin arasına sokuyor.', 'kart_doruk'],
      [N, 'Tuna gidiyor. Beyaz ayakkabılar iskelenin ıslak taşlarında hiç kirlenmiyor. Bir siyah araba bekliyor.'],
      [N, 'Berk bardağını çöpe atıyor. “Ben kaçtım abi” diyor. “Yarın erken işim var.” Hangi işi olduğunu kimse sormuyor. Berk’in hiç erken işi olmaz.'],
      ['doruk', 'Vapura binelim mi? Üsküdar’a gidip dönelim. Vapurda kimse kimseyi tanımaz. Herkes denize bakar.']],
      next: 'b9' },

    b9: { set: 'vapur_guverte', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Akşam sekiz. Vapurun arka güvertesi. Rüzgâr. Martılar simit bekliyor. Kız Kulesi ışıklı, bir doğum günü pastası gibi.'],
      [N, 'Çaycı geliyor. Tepsi elinde. Sana bakıyor. Bir saniye. “Ucunu da yedim” diyor. Sakin. Haber verir gibi. Çayı uzatıyor, para almıyor.'],
      [N, 'Arkadaki iki kız telefonla gizlice çekiyor. Önde bir amca dönüp “Kolay gelsin” diyor. Neden kolay gelsin, bilmiyorsun.'],
      ['doruk', 'Vapurda kimse tanımaz demiştim. Yalan söyledim. Kendi kendime.'],
      [N, 'Başörtülü, yaşlı bir teyze yanına geliyor. Telefonunu uzatıyor, kamera açık. “Torunum Almanya’da” diyor. “Bir kere söyler misin? Onun için. Doğum günü.”'],
      [N, 'Telefona bakıyorsun. Teyzenin parmağı ekranın yarısını kapatmış. “Ucunu da yedim” diyorsun. “İyi ki doğdun.” Teyze telefonu göğsüne bastırıyor. “Allah razı olsun” diyor. Gidiyor.'],
      [N, 'Doruk sana bakıyor. Bir şey söylemek istiyor, vazgeçiyor. Sonra söylüyor: “Dört milyon kişiden biri. Tam bir kişi. Öbür üç milyon dokuz yüz doksan dokuz bin dokuz yüz doksan dokuzu bilmiyorum.”'],
      [N, 'Doruk çay bardağını iki eliyle tutuyor. Pamuk dizinin üstünde, tüyleri rüzgârda dalgalanıyor.'],
      ['doruk', 'Şunu bil. Sana sormadan bir şey yapmam. Kanalda, Tuna’yla, hiçbir yerde. Bu benim videom ama senin hayatın. Sırası öyle.'],
      [N, 'Bir dalga vapurun kenarına vuruyor. Çaylar sallanıyor. Doruk’un omzu seninkine değiyor. Çekmiyor. Sen de çekmiyorsun. Ya da çekiyorsun?']],
      ipucu: 'Bir vapur, iki çay, bir omuz. Ne yaptığın, bu hikâyenin kimin yanında devam edeceğine dair ilk adım.',
      choices: [
        { t: 'Omzunu çekme. Kız Kulesi’ne bak. “Güzel bir vapur bu.”', to: 'b10', set: 'vapur_yakin', guven: { doruk: +1 } },
        { t: 'Hafifçe uzaklaş. “Önce şu iki haftayı atlatalım.”', to: 'b10', set: 'vapur_mesafe' }] },

    b10: { set: 'vapur_guverte', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Omuzlar yerinde kalıyor. Kız Kulesi geçiyor. Doruk bir şey söylemiyor. Vapurun motoru konuşuyor, siz susuyorsunuz. Martılar bile susuyor, bir an.', 'vapur_yakin'],
      [N, 'Doruk gülümsüyor. “Atlatalım” diyor. “Sonra?” “Sonra bakarız.” “Tamam. Bakarız.” Bir martı simit kapıyor. Kimsenin elinden değil, havadan.', 'vapur_mesafe'],
      [N, 'Üsküdar. Vapur yanaşıyor, dönüş için bekliyor. Telefonun titriyor. Gamze. Bir fotoğraf.'],
      [N, 'Fotoğrafta gece. Hamdi Fırını’nın kapalı kepengi. Önünde otuz kişi. Kamp sandalyeleri, termoslar, bir tane çadır. Çadırın üstünde bir karton: “UCUNU DA YİYECEĞİM.”'],
      [N, 'Gamze’den mesaj: “Saat on. Fırın kapalı. Sabah beşte açıyoruz. Kuyruk şimdiden var. Babam tek başına yetişemez. Gelir misin?”'],
      [N, 'Bir mesaj daha: “Bir de bir şey. Akşam biri babamı aradı. Fırını satın almak istiyorlar. Adıyla birlikte.”']],
      next: 'b11' },

    b11: { set: 'apartman', mood: 'gece', on: [], son: true, lines: [
      [N, 'Gece yarısı. Apartmanın kapısı. Ucu paspasta. Yanında bir kap su, bir kap mama. Biri koymuş. Şükran Teyze mi, annen mi?'],
      [N, 'Kapının ziline yapıştırılmış bir not, annenin el yazısı: “Sabah dörtte kalkacaksan sessiz kalk. Yüklemi unutma. Ekmek al.”'],
      [N, 'Alarmı dört buçuğa kuruyorsun. Telefonda beş milyon iki yüz bin. Bir de bildirim: “@ucunudayedim.resmi seni takip etmeye başladı.”'],
      [N, 'Resmi hesap. Senin hiç resmi hesabın olmadı. Senin hiç resmi hiçbir şeyin olmadı.'],
      [N, 'Profil fotoğrafında sen varsın. Pijama, ördekler, ekmek. Kırk bin takipçi. Bir gönderi: “Resmi tişörtlerimiz satışta. Sınırlı sayıda.”']],
      gelecek: 'Sabah dörtte bir fırının bodrumu, kızgın taş, sıraya girmiş bir mahalle; bir de belediyenin köpek toplama aracı.' }
  }
};
