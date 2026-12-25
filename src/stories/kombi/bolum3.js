import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 3: "Petek Temizliği"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen, petekler), sokak (hırdavatçı, apartmanın önü), apartman (merdiven).
// KARAKTERLER: yigit, ceren, nadir (sesli mesaj), selin (telefonda), kaan, bulent, arda.
// Okunan önceki bayraklar: k1_video_bul, k1_tweet_at, k2_nadir_kanun / _tatli / _tehdit, k2_teklif_red / _dusun / _metin,
//   kaan_ceren / kaan_brosur, konser_evet / konser_ceren, form_foto.
// Büyük kararlar: k3_dm_ozur / k3_dm_sil / k3_dm_yok (c0), k3_anakart_al / k3_anakart_birak (c3, süreli).
// Genişletme (2026-12): g3borc hırdavatçı Rüstem Amca'nın Kemal Usta'dan alacağı (g3_borc_ode / g3_borc_ceren -> g3ceren) · c3k Ceren'e
//   iptal ya da iş telefonu, apartman grubuna öneri (g3_grup_oneri / g3_grup_sus -> c4).
// Sonraki bölümlerin okuduğu küçük bayraklar: is_hesap / is_reklam / is_roman, gece_ceren / gece_arda / gece_dost.

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  gorevler: [
    { id: 'k3_petek', ad: 'Siyah su', alt: 'Peteklerin içinden on beş yılın pası çıkacak. Ceren bütün gün evinde; elini taşın altına koy.',
      adimlar: [{ id: 'hirdavat', ad: 'Hırdavatçıda doğru ilacı seç' }, { id: 'is', ad: 'Ceren’e ne iş yaptığını söyle' }, { id: 'selin', ad: 'Selin’e bir sınır çiz' }],
      gerek: 2,
      odul: { guven: { ceren: +1 }, not: 'Ceren sana biraz daha güveniyor · sezon ipucu: Kemal Usta takım elbiselileri hep kırmızı kalemle yazardı.' } }],
  onceki: [
    ['Ev sahibin Nadir Bey “kombi kiracıya aittir” dedi. Ona kanunu madde madde yazdın.', 'k2_nadir_kanun'],
    ['Nadir Bey’i tatlı dille idare ettin. Elektrodu ödemeyi kabul etti.', 'k2_nadir_tatli'],
    ['Nadir Bey’e dört yüz bin kişiden bahsettin. Seni merak etmeye başladı.', 'k2_nadir_tehdit'],
    ['IsıPlus’tan Kaan Bey, Ceren’e “merdiven altı” dedi. Ceren’i savundun.', 'kaan_ceren'],
    ['Selin’e IsıPlus tweet’ini atmayacağını söyledin. Selin “şifre hâlâ bende” dedi.', 'k2_teklif_red'],
    ['Selin’den bir hafta istedin. Takvimine “Salı. Yayın.” yazdı.', 'k2_teklif_dusun'],
    ['IsıPlus metnini yumuşatmaya çalıştın. Teklif yüz bine düştü.', 'k2_teklif_metin'],
    ['Gece birde Yiğit hesabına yazdı: “O benim ustam. Lütfen videoyu silin.”']],
  nodes: {
    g3soguk: { set: 'ev', soguk: true, lines: [
      [N, 'Bir salonun ortasında yere yatırılmış üç petek var. Hortumlardan kovaya simsiyah bir su akıyor.'],
      [N, 'İş tulumlu bir kadın kovanın başında diz çökmüş. “Bak” diyor, “içeride ne varsa bir gün dışarı çıkıyor.”'],
      [N, 'Bu kovaya gelmeden önce gece birde, bir mesaj kutusunun başında bir karar vermen gerekiyor.']],
      next: 'c0' },

    c0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 3 · Petek Temizliği', soru: 'Yiğit’e ne yapacaksın?', lines: [
      [N, 'Gece biri on geçiyor. Yiğit’in mesajları ekranda duruyor, altında yanıp sönen imleç.'],
      [N, 'Videoyu açıyorsun. Ceren bir mutfakta, telefonda bağırıyor: “Parça yok diyorum, yok! Babam olsa bulurdu ama babam yok!”'],
      [N, 'Bu videoyu iki gece önce de açmıştın. O zaman yalnızca bir yorum okudun, bu gece Yiğit’in mesajını okuyorsun.', 'k1_video_bul'],
      [N, 'Videonun üç milyon izlenmesi, on iki bin paylaşımı var. Silsen bile on iki bin kişide duruyor. Ama burada, senin hesabında durmayabilir.'],
      [N, 'Yiğit cevap bekliyor. Kime yazdığını bilmiyor; bugün ustasının kombi tamir ettiği evin sahibine yazdığını bilmiyor.']],
      ipucu: 'Bir çırak cesaretini toplayıp yazdı. Cevabını o da, ustası da bir gün öğrenecek.',
      choices: [
        { t: 'Videoyu sil ve yaz: “Haklısın. Sildim. Ustandan benim yerime özür dile.”', to: 'c0b', set: 'k3_dm_ozur', guven: { yigit: +2, hesap: -1 },
          buyuk: 'Videoyu silip Yiğit’e özür yazdın. Yiğit bunu unutmayacak.' },
        { t: 'Videoyu sil, cevap yazma. Görüldü bile atma.', to: 'c0b', set: 'k3_dm_sil', guven: { yigit: +1 },
          buyuk: 'Videoyu sessizce sildin. Kimse kimin sildiğini bilmeyecek.' },
        { t: 'Hiçbir şey yapma. Mesaj kutusunu kapat.', to: 'c0b', set: 'k3_dm_yok', guven: { hesap: +1, yigit: -1 },
          buyuk: 'Video yerinde kaldı. Yiğit’in mesajı cevapsız.' }] },

    c0b: { set: 'ev', on: ['ceren'], lines: [
      [N, 'Silme tuşuna basıyorsun. Video gidiyor. Yazdığın üç cümleyi gönderiyorsun; mesajın altında hemen “görüldü” beliriyor, sonra uzun süre “yazıyor...”. Sonunda yalnızca bir kelime geliyor: “Teşekkürler.”', 'k3_dm_ozur'],
      [N, 'Videoyu siliyorsun ve mesaj kutusunu kapatıyorsun. Yiğit sabah baktığında videonun yerinde olmadığını görecek ama kimin, neden sildiğini bilmeyecek.', 'k3_dm_sil'],
      [N, 'Mesaj kutusunu kapatıyorsun. Video yerinde, üç milyon izlenmesiyle duruyor. Uyumaya çalışıyorsun ama tavandan gelen çello bu gece hiç susmuyor.', 'k3_dm_yok'],
      [N, 'Sabah sekizde annen arıyor, yine görüntülü. Kombinin çalıştığını görünce rahatlıyor ama yüzü hemen ciddileşiyor: “Usta kadın mıymış? Komşunun kızı söyledi. Kadın usta iyi olur, dikkatlidir.”'],
      [N, 'Annenin fikirleri bir gecede değişebilir. Telefonu kapatırken arkasından bir şey daha söylüyor: “Kızın adını sor. Bir gün tanışırız belki.”'],
      [N, 'Sabah dokuzda kapı çalıyor. Ceren yine alet çantasıyla geliyor, ama bu sefer yanında iki hortum ve bir kova var.'],
      ['ceren', 'Ev sahibiniz petek temizliğini onayladı. Avukat torunu aramış, “madde varmış” demiş.', 'k2_nadir_kanun'],
      ['ceren', 'Ev sahibiniz petek temizliğini onayladı. Siz ne dediyseniz, adam bana iki kere teşekkür etti.', 'k2_nadir_tatli'],
      ['ceren', 'Ev sahibiniz petek temizliğini ödemiyormuş. Bana “kiracı gazeteci mi” diye sordu. Ödemeyi siz yapacaksınız.', 'k2_nadir_tehdit'],
      [N, 'Ceren salona girip peteklere bakıyor, birinin üstüne avucunu koyuyor. “Üstü sıcak, altı buz” diyor. “İçi çamur dolu. Bugün bütün gün buradayım.”'],
      ['ceren', 'Yiğit’le hırdavatçıya inin. Liste onda. Pazarlık yapın, ben sizi tanırım.']],
      next: 'c0c' },

    c0c: { set: 'sokak', on: ['yigit'], lines: [
      [N, 'Yokuştan inerken Yiğit telefonunu sana uzatıyor, gözleri ışıl ışıl.', 'k3_dm_ozur'],
      ['yigit', 'Bakın! O hesap bana cevap yazdı! Videoyu silmiş, ustamdan özür dilememi istemiş. Ben buna nasıl söyleyeceğim?', 'k3_dm_ozur'],
      [N, 'Yokuştan inerken Yiğit telefonunu durmadan yeniliyor.', 'k3_dm_sil'],
      ['yigit', 'Video silinmiş! Ama bana hiç cevap yazmamış. Belki benim yüzümden sildi, belki başka bir sebepten. Bilmiyorum.', 'k3_dm_sil'],
      [N, 'Yokuştan inerken Yiğit telefonuna bakıp bakıp cebine koyuyor.', 'k3_dm_yok'],
      ['yigit', 'Bir hesaba yazdım. Görmüş ama cevap vermemiş. Neyse. Ben zaten cevap beklemiyordum.', 'k3_dm_yok'],
      [N, 'Hırdavatçı yetmiş yaşında bir adam. Yiğit’i görünce gülüyor: “Kemal’in çırağının çırağı.” Raftaki ilaçları gösterip “Hangisi?” diye soruyor. Yiğit sana bakıyor.']],
      next: 'g3hirdavat' },

    c0d: { set: 'sokak', on: ['yigit'], lines: [
      [N, 'Dönüşte Yiğit iki kovayı taşıyor, sen hortumu. Hortum yokuşun ortasında elinden kayıp açılıyor ve kaldırım boyunca aşağı yuvarlanıyor.'],
      [N, 'Bir taksi duruyor. Şoför inip hortumu topluyor, sana uzatırken “Kombi mi?” diye soruyor. “Benimki de öldü. Bütün İstanbul’un kombisi bu hafta ölmüş.”'],
      ['yigit', 'KiraciGunlugu bunu yazsa ya. Bütün İstanbul’un kombisi aynı hafta ölür, ev sahiplerinin hepsi Antalya’da.'],
      [N, 'Hortumu omzuna atıyorsun ve bir şey demiyorsun. Yiğit kovaları bir elinden öbürüne geçirip sana bakıyor.'],
      ['yigit', 'Siz de iyi yazarsınız bence. Yüzünüzden belli.'],
      [N, 'Yokuşun başında Yiğit duruyor. “Rüstem Amca’nın borcunu ödediniz ya” diyor. “Ustama ben söyleyeceğim. Siz söylemezsiniz, belli.”', 'g3_borc_ode'],
      [N, 'Yokuşun başında Yiğit duruyor. “Ustama borcu ben söylerim” diyor. “Babasının defterinde yazıyordur zaten. Her şey yazıyor orada.”', 'g3_borc_ceren']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Yüzden mi anlaşılır?', y: 0, cevap: 'Ustam kombiyi sesinden anlıyor. Ben de yüzden.' }, { t: '(omuz silk)', y: 0 }, { t: 'Hadi, ustan bekliyor.', y: -1, cevap: 'Tamam, tamam.' }] }],
      next: 'c1' },

    g3hirdavat: { set: 'sokak', on: ['yigit'], lines: [
      ['yigit', 'Ustamın listesinde iki kova, bir hortum, bir de petek ilacı var. Ama hangi ilaç, yazmamış.']],
      ipucu: 'Petekte yağ yok, pas ve kireç var.',
      oyun: { tur: 'kanit', kim: 'yigit', soru: 'Yiğit’e hangi ilacı gösteriyorsun?', esyalar: [
        { id: 'ilac', ad: 'Petek pas sökücü', t: 'Sarı kutu, kırmızı yazı: “Tesisat temizleyici. Kireç ve pas.”', sonuc: 'dogru', tepki: 'Yiğit kutuyu çevirip okuyor. “Ustam da bunu alır” diyor. “Siz nereden bildiniz?” Kutunun üstünde yazıyordu.' },
        { id: 'deterjan', ad: 'Bulaşık deterjanı', t: 'Limon kokulu, yağ söker.', sonuc: 'yanlis', tepki: 'Yiğit: “Ustam bununla bizi petekle birlikte yıkar.”' },
        { id: 'kola', ad: 'Bir şişe kola', t: 'İnternette “kola her şeyi açar” yazıyor.', sonuc: 'komik', tepki: 'Yiğit gülüp kolayı açıyor ve içiyor. Liste değişmiyor.' }],
        sonucMetni: { dogru: 'İki kova, bir hortum ve sarı bir kutu. Yiğit faturaya gururla “Usta Kemal Isı” yazdırıyor.', yanlis: 'Yiğit deterjanı rafa geri koyup ustasını arıyor.', komik: 'Kola bitti, ilaç hâlâ seçilmedi. Hırdavatçı sabırla bekliyor.' } },
      choices: [
        { t: 'Hırdavatçıda doğru ilacı seçtin.', to: 'g3borc', sonuc: 'dogru', guven: { yigit: +1 }, adim: 'k3_petek.hirdavat' },
        { t: 'Hırdavatçıda Yiğit’i oyaladın.', to: 'g3borc', set: 'g3_ilac_yanlis' }] },

    // Ek sahne (yan karakter): hırdavatçı Rüstem Amca'nın Kemal Usta'dan alacağı. Karşılığı g3ceren'de.
    g3borc: { set: 'sokak', on: ['yigit'], soru: 'Rüstem Amca’nın defterine ne yapacaksın?', lines: [
      [N, 'Hırdavatçı faturayı keserken tezgâhın altından kenarları kıvrılmış bir veresiye defteri çıkarıyor. Bir sayfayı parmağıyla bulup çeviriyor.'],
      [N, '“Kemal’in son hortumu” diyor. “Yüz yirmi lira. Cenazeden sonra Ceren’e söyleyemedim. Söylesem öder, ödeyemezse de üzülür.”'],
      [N, 'Yiğit kıpkırmızı oluyor, cebini yokluyor. Cebinden bir toka, bir pul ve otuz lira çıkıyor. Parayı tezgâha koyup geri alıyor.']],
      ipucu: 'Bu borç küçük. Ama kimin ödediği, bir dükkânın kime emanet olduğunu söyler.',
      choices: [
        { t: 'Yüz yirmi lirayı sen öde: “Kemal Usta’nın hesabı kapansın.”', to: 'c0d', set: 'g3_borc_ode' },
        { t: '“Ceren’e söyleyelim. Babasının defteri onda, o bilsin.”', to: 'c0d', set: 'g3_borc_ceren' }] },

    c1: { set: 'ev', on: ['ceren'], soru: 'Ne iş yaptığını söyleyecek misin?', lines: [
      [N, 'Öğlene kadar üç petek duvardan sökülüp yere yatırılıyor. Hortumlar banyoya uzanıyor, kovalar kahverengi suyla doluyor.'],
      [N, 'Ceren çalışırken pek konuşmuyor. Arada bir peteğe söyleniyor: “Bak sen, on beş yıl kimse sana bakmamış, değil mi?”'],
      [N, 'Öğle arasında mutfakta ayakta iki tost yiyorsunuz. Ceren tostunu ısırıp ilk kez sana doğrudan bakıyor.'],
      ['ceren', 'Siz ne iş yapıyorsunuz? Hep evdesiniz, bilgisayar başında. Ne yazıyorsunuz?'],
      [N, 'Ne yazıyorsun? Yoğurt sloganları. Bir de dört yüz bin takipçili, onun babasının cenazesinden bir hafta sonra onunla dalga geçmiş bir hesap.']],
      ipucu: 'Basit bir soru. Ne kadar gerçek söyleyeceğin sana kalmış.',
      choices: [
        { t: '“İnternette bir hesabım var. Kiracılık üstüne, komik şeyler.”', to: 'c1b', set: 'is_hesap', guven: { ceren: +1 }, adim: 'k3_petek.is' },
        { t: '“Reklam metni. ‘Sabahın en beyaz hâli’ benim.”', to: 'c1b', set: 'is_reklam' },
        { t: '“Yıllardır bir roman yazmaya çalışıyorum. Kimseye söylemedim.”', to: 'c1b', set: 'is_roman', guven: { ceren: +1 }, adim: 'k3_petek.is' }] },

    c1b: { set: 'ev', on: ['ceren'], lines: [
      ['ceren', 'Kiracılık mı? Ev sahipleriyle dalga geçen o hesaplar gibi mi? Onlardan biri var ki...', 'is_hesap'],
      [N, 'Ceren cümlesini bitirmiyor, tostunun son lokmasını yiyip ellerini tulumuna siliyor. “Neyse” diyor. “Siz onlardan değilsinizdir.”', 'is_hesap'],
      ['ceren', 'Sabahın en beyaz hâli mi? Annem o yoğurdu alıyor. Yalan, o kadar beyaz değil.', 'is_reklam'],
      [N, 'Ceren gülümsüyor, ilk kez. Sonra işine dönüyor ve gülümseme kombinin içinde kayboluyor.', 'is_reklam'],
      [N, 'Ceren bir süre sana bakıyor. “Kimseye söylemedim ama bana söylediniz” diyor. “Babam da hiç söylemediği bir şey yazardı. Defterine.”', 'is_roman'],
      ['ceren', 'Bu arada, Rüstem Amca az önce aradı. Babamın hortum borcunu biri kapatmış. Siz miydiniz? Öyle bakmayın, belli.', 'g3_borc_ode'],
      ['ceren', 'Yiğit söyledi, Rüstem Amca’ya babamdan yüz yirmi lira kalmış. İki yıldır söylememiş. Akşam uğrayıp ödeyeceğim.', 'g3_borc_ceren'],
      [N, 'Ceren tulumunun iç cebinden lastik bantla sarılmış, kapağı yağ lekeli küçük bir defter çıkarıyor.']],
      next: 'g3ceren' },

    g3ceren: { set: 'ev', on: ['ceren'], lines: [
      ['ceren', 'Babamın defteri. Gittiği her evi yazardı: adres, kombi, arıza, bir de ev sahibi hakkında bir cümle.'],
      [N, '“Bu evi de yazmış mı?” diye soruyorsun. Ceren sayfaları çevirip bir yerde duruyor.'],
      ['ceren', 'Yazmış. On iki yıl önce: “Nadir Bey. Kombiyi değiştirmez, Antalya’da. Kiracı iyi insan, çay verdi.”'],
      [N, '“O kiracı ben değilim” diyorsun. “Ama çay veririm.”'],
      ['ceren', 'Babam takım elbiselileri hep kırmızı kalemle yazardı. Bir sayfa var, ölmeden bir hafta önce yazmış. Hiç okumadım.'],
      [N, '“Neden?” diye soruyorsun. Ceren defteri kapatıp lastik bandı iki kez geçiriyor.'],
      ['ceren', 'Okursam bitecek gibi geliyor. Neyse, bu petek temiz. Hortumu siz tutun, bakalım elleriniz sadece klavyeye mi alışık.']],
      tepki: [{ satir: 4, secenekler: [{ t: 'Ben de iyi insanım ama.', y: 1, ifade: 'gulumse', cevap: 'Göreceğiz. Babam olsa yazardı.' }, { t: '(gül)', y: 0 }, { t: 'Babanın lafı mı o?', y: -1, cevap: 'Ben yazmıyorum, babam yazmış.' }] }],
      next: 'c1c' },

    c1c: { set: 'ev', on: ['ceren', 'nadir'], lines: [
      [N, 'Hortumu tutarken telefonun titriyor. Nadir Bey’den bir dakika kırk saniyelik bir sesli mesaj. Elin ıslak olduğu için hoparlörden açıyorsun.'],
      ['nadir', 'Evladım, petek mi temizletiyorsun? Atalarımız ne demiş: petek temizlenir, cep kirlenir. Bir de Antalya’da bugün yirmi derece, haberin olsun.'],
      [N, 'Ceren gülmemek için dudağını ısırıyor. “Petek temizlenir, cep kirlenir” diye tekrarlıyor. “Bunu dükkânın duvarına yazacağım. Babam bayılırdı.”'],
      [N, 'Kovayı banyoya boşaltıp döndüğünde salonun kapısında Arda’yı buluyorsun. Kapı aralık kalmış, o da kokuyu ve sesleri takip edip inmiş.']],
      next: 'c1d' },

    c1d: { set: 'ev', on: ['arda', 'ceren'], lines: [
      ['arda', 'Rahatsız etmiyorum, değil mi? Merdivenden su sesi geldi, yine ben mi bir şey kırdım diye korktum.'],
      [N, 'Arda kovanın başına çömelip siyah suya bakıyor. Ceren hortumu ona uzatıyor: “Tutun. Bu sefer kırmayın.”'],
      [N, 'Arda hortumu iki eliyle, bir çellonun sapını tutar gibi tutuyor. Su kahverengiden açık sarıya dönerken yüzü bir çocuk gibi aydınlanıyor.'],
      ['arda', 'İnanılmaz. On beş yıl bunun içinde mi kaldı bu? Benim dairemde de var mı?'],
      ['ceren', 'Sizinkinde daha fazlası var. Video izleyerek açtığınız vana yüzünden içine hava da girdi.'],
      ['arda', 'Cuma unutulmadı, değil mi? Programa adınızı yazdırdım.', 'konser_evet'],
      ['arda', 'Cuma için yine de bir bilet bıraktım kapına. Fikrin değişirse.', 'konser_hayir'],
      ['arda', 'Cuma ikiniz de geliyorsunuz, değil mi? İki sandalye ayırttım.', 'konser_ceren'],
      [N, 'Ceren hortumu Arda’nın elinden geri alıyor. “Cuma görürüz” diyor. Arda bunu evet diye anlıyor ve merdivenden ıslık çalarak çıkıyor. Telefonun titriyor: Selin, aynı anda üç mesaj.']],
      next: 'g3selin' },

    g3selin: { set: 'ev', on: ['selin'], lines: [
      [N, 'Banyodan Ceren’in anahtar sesi geliyor. Selin’in mesajlarını kovanın başında okuyorsun.']],
      ipucu: 'Selin’e bir sınır çizersen bunu duyar. Çizmezsen de duyar.',
      oyun: { tur: 'sohbet', kim: 'selin', soru: 'Selin IsıPlus için sıkıştırıyor.', akis: [
        ['selin', 'hayır dedin biliyorum. ama dinle. kaan bey üç yüze çıktı', 'k2_teklif_red'],
        ['selin', 'salı yaklaşıyor. takvimde duruyor', 'k2_teklif_dusun'],
        ['selin', 'yumuşak metne yüz bin diyorlar. ama sert metne üç yüz', 'k2_teklif_metin'],
        ['selin', 'tek paylaşım. yarım saat sonra silersin, kimse hatırlamaz'],
        { secenek: [
          { t: 'Ceren şu an banyomda kombimi tamir ediyor Selin.', y: 1, cevap: [['selin', 'o zaman o gidince at'], ['selin', 'şaka. belki şaka']] },
          { t: 'Metni değiştirsinler, ustalara laf yok.', y: 0, cevap: [['selin', 'sorarım. kaan bey usta kelimesini sevmiyor ama']] },
          { t: 'Üç yüz mü? Düşünürüm.', y: -1, cevap: [['selin', 'düşün ama hızlı. bu teklif soğur']] }] },
        ['selin', 'bir de. yiğit diye bir çocuk hesaba yazmış. sen mi sildin o videoyu'],
        { secenek: [
          { t: 'Sildim. Pişman değilim.', y: 1, if: '!k3_dm_yok', cevap: [['selin', 'etkileşim düştü ama. neyse, iyi yaptın galiba']] },
          { t: 'Hesap benim Selin. Kararlar da benim.', y: 1, cevap: [['selin', 'tamam tamam. sakin'], ['selin', 'ama şifre bende, unutma']] },
          { t: 'Sen ne dersen.', y: -1, cevap: [['selin', 'işte böyle sev beni']] }] }],
        sonucMetni: { iyi: 'Selin bir süre yazmıyor, sonra beyaz bir kalp yolluyor. Selin için bu bir ateşkes.', orta: 'Selin “konuşuruz” yazıyor.', kotu: 'Selin sözleşmeyi bir daha yolluyor; imza yeri sarıyla işaretli.' } },
      choices: [
        { t: 'Selin’e sınır çizdin.', to: 'c2', sonuc: 'iyi', guven: { hesap: +1 }, adim: 'k3_petek.selin' },
        { t: 'Selin’e kapıyı aralık bıraktın.', to: 'c2', sonuc: 'kotu', set: 'g3_selin_arali', guven: { selin: +1 } },
        { t: 'Selin’le yazıştın.', to: 'c2', set: 'g3_selin_yazisti' }] },

    c2: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Öğleden sonra üçte Yiğit nefes nefese içeri giriyor. Telefonu elinde, ustasının önünde duruyor.'],
      ['yigit', 'Ustam, o hesap... KiraciGunlugu... Sizin videonuzu sildi. Bana özür yazdı. Sizden özür dilememi istedi.', 'k3_dm_ozur'],
      ['yigit', 'Ustam, o hesap... KiraciGunlugu... Sizin videonuzu sildi. Ben yazmıştım, cevap vermedi ama sildi.', 'k3_dm_sil'],
      ['yigit', 'Ustam, ben o hesaba yazdım. Sizin videoyu silsin diye. Görmüş ama cevap bile vermemiş.', 'k3_dm_yok'],
      [N, 'Ceren peteğin başında donup kalıyor, hortumdan akan su kovanın kenarından taşıyor. Hortumu kapatıp ellerini tulumuna siliyor.'],
      ['ceren', 'Sen ne yaptın? O hesaba benim adıma mı yazdın? Yiğit, ben sana kaç kere...'],
      ['ceren', 'O hesabın sahibini bir gün bulursam, kafasına bir kombi takarım. Yetkili servisli.'],
      [N, 'Yiğit korkarak gülüyor, Ceren gülmüyor. Sonra sana dönüyor; sen kovanın başında, ellerin soğuk suyun içinde duruyorsun.']],
      ipucu: 'Ceren o hesabı soruyor. Cevabın onun gözünde seni bir yere koyacak.',
      choices: [
        { t: 'Gül: “Kombiyi takarken ben de tutarım.”', to: 'c2b', set: 'hesap_gul', guven: { ceren: +1, hesap: -1 } },
        { t: '“Belki gerçekten vicdanı sızlamıştır. İnsanlar değişebilir.”', to: 'c2b', set: 'hesap_savun', guven: { yigit: +1 } },
        { t: 'Bir şey söyleme. Ellerini kovanın içinde tut.', to: 'c2b', set: 'hesap_sus' }] },

    c2b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren bir an sana bakıyor, sonra kısa bir kahkaha atıyor. “Siz tutarsınız” diyor. “Hiç şüphem yok.” Sen de gülüyorsun ama gülüşün boğazında kalıyor.', 'hesap_gul'],
      [N, 'Ceren hortumu yeniden açıyor. “İnsanlar değişebilir” diye tekrarlıyor. “Babam da öyle derdi. Sonra defterine kırmızı kalemle yazardı.”', 'hesap_savun'],
      [N, 'Hiçbir şey söylemiyorsun. Ceren de sormuyor. Yiğit ikinizin arasına bakıp telefonunu cebine koyuyor.', 'hesap_sus'],
      [N, 'Saat dörde doğru kapı çalıyor. Bülent Abi, kucağında Paşa, elinde katlanmış turuncu bir sözleşmeyle kapıda duruyor.']],
      next: 'c2c' },

    c2c: { set: 'ev', on: ['bulent', 'ceren'], lines: [
      ['bulent', 'Kızım, sana bir şey soracağım. Benim kombiye bir bakar mısın? Son bir kere. IsıPlus yarın değiştirecek.', 'g2_bulent_ikna'],
      ['bulent', 'Kızım, merak ettim. Benim kombi gerçekten bitmiş mi? IsıPlus bugün değiştirecek ama içim rahat değil.', '!g2_bulent_ikna'],
      [N, 'Ceren ellerini silip Bülent Abi’ye bakıyor. “Bakarım” diyor. “Ama değiştirme kararı sizin, ben sadece söylerim.”'],
      [N, 'Beşinci kata çıkıyorsunuz. Ceren kombinin kapağını açıp beş dakika inceliyor, sonra doğruluyor.'],
      ['ceren', 'Anakart sağlam amca. Fan yorgun, elektrot kirli. İki bin liraya bir on yıl daha çalışır.'],
      ['bulent', 'Ama Kaan Bey peşinatı çekti. Garanti diyorlar, yetkili diyorlar. Sen garanti verir misin?'],
      [N, 'Ceren bir şey demiyor. Garanti belgesi olmayan bir ustanın söyleyebileceği bir şey yok. Bülent Abi sözleşmeyi göğsüne bastırıp sana bakıyor.']],
      ipucu: 'Bülent Abi bir kere söz dinlerse hep dinler. Dinlemezse de hatırlar.',
      choices: [
        { t: '“Bülent Abi, peşinatı geri isteyin. Ceren haklı.”', to: 'c2d', set: 'bulent_uyar', guven: { ceren: +1 } },
        { t: '“Karar sizin abi. Yetkili garanti veriyorsa...”', to: 'c2d', set: 'bulent_birak' }] },

    c2d: { set: 'apartman', on: ['bulent', 'ceren'], lines: [
      [N, 'Bülent Abi sözleşmeyi açıp kapatıyor. “Peşinatı vermişim bir kere” diyor. “Ama sen söyledin, bunu bir kenara yazarım.” Paşa kucağından inip Ceren’in çantasına sürünüyor.', 'bulent_uyar'],
      [N, 'Bülent Abi rahatlamış gibi başını sallıyor. “Tabii, garanti önemli” diyor. Ceren alet çantasını kapatıp merdivene yürüyor.', 'bulent_birak'],
      [N, 'Akşama doğru senin petekler duvara geri takılıyor. Ceren kombiyi çalıştırınca suyun peteklerde dolaştığını duyuyorsun; petekler ilk kez yukarıdan aşağıya kadar ısınıyor.'],
      [N, 'Tam o sırada merdivenden ağır, metal bir gürültü geliyor. Bülent Abi’nin sesi: “Yavaş! Duvara vurmayın, boya yeni!”'],
      [N, 'İki turuncu tulumlu teknisyen yeni bir kombiyi yukarı taşıyor. Yarım saat bile sürmeden işi bitirip etiketini yapıştırıyorlar.']],
      next: 'c3' },

    c3: { set: 'apartman', on: ['ceren', 'kaan'], sure: 10, soru: 'O poşeti alacak mısın?', lines: [
      [N, 'Kaan Bey teknisyenlerin arkasından çıkıyor, Ceren’i görünce gülümsüyor. “Ceren Hanım, yine bu binada mısınız? Bütün kombilere tek tek mi bakıyorsunuz?”'],
      [N, 'Teknisyenler Bülent Abi’nin eski kombisini aşağı indirip apartmanın önündeki çöp konteynerinin yanına bırakıyorlar. Anakartı ayrı bir poşete konmuş.'],
      [N, 'Ceren konteynerin yanında durup poşete bakıyor. Yeşil, avuç büyüklüğünde bir kart.'],
      ['ceren', 'Bu kart yanmamış. Yanık kokusu yok, kondansatörleri şişmemiş. Test etsem anlardım ama başkasının hurdasına dokunmam.'],
      [N, 'Kaan Bey arabasına binmeden önce sana dönüyor. “Sizi bir yerden tanıyorum galiba” diyor. “Broşürü almıştınız. Kampanya bu hafta bitiyor, unutmayın.”', 'kaan_brosur'],
      [N, 'Kaan Bey arabasına binerken sana bir bakış atıyor. “Ustanızı iyi seçmişsiniz” diyor, sesinde bir gülümseme var ama yüzünde yok.', 'kaan_ceren'],
      [N, 'Siyah araba yokuştan iniyor. Birazdan bir hurdacı geçer, poşeti alır götürür. Ya da sen alırsın.']],
      ipucu: 'Bu poşet ya bir hurdacıda kaybolacak ya da bir gün bir masanın üstünde duracak.',
      choices: [
        { t: 'Poşeti al. “Test et Ceren. Ben de merak ediyorum.”', to: 'c3k', set: 'k3_anakart_al', guven: { ceren: +1 },
          buyuk: 'Bülent Abi’nin anakartını aldın. Bir gün lazım olacak.' },
        { t: 'Bırak. “Bülent Abi’nin işi, karışmayalım.”', to: 'c3k', set: 'k3_anakart_birak', varsayilan: true,
          buyuk: 'Anakartı konteynerin yanında bıraktın.' }] },

    // Ek sahne (önceki karar): videonun kaderi Ceren'in telefonunda. Karşılığı c4'te, apartman grubunda.
    c3k: { set: 'ev', mood: 'gece', on: ['ceren'], soru: 'Ceren için bir şey yazacak mısın?', lines: [
      [N, 'Poşeti alıp Ceren’e uzatıyorsun. Ceren poşeti alet çantasının en altına koyuyor. “Dükkânda test ederim” diyor. “Ama kimseye söylemeyin.”', 'k3_anakart_al'],
      [N, 'Poşet konteynerin yanında kalıyor. Yarım saat sonra pencereden bakınca orada olmadığını görüyorsun; bir hurdacı arabasının tıkırtısı yokuştan aşağı uzaklaşıyor.', 'k3_anakart_birak'],
      [N, 'Ceren’in telefonu çalıyor. Kısa bir konuşma. Kapatınca yüzü düşmüş: “Yarınki müşteri vazgeçti. O videoyu yine biri göndermiş ona.”', 'k3_dm_yok'],
      [N, 'Ceren’in telefonu çalıyor. Kısa bir konuşma. Kapatınca şaşkın: “Yarın için iki iş geldi. Bir haftadır telefon hiç çalmıyordu.”', '!k3_dm_yok'],
      [N, 'Telefonunda apartman grubu açık. Otuz iki kişi, yarısı kombisinden şikâyetçi.']],
      ipucu: 'Bir ustanın adı bazen bir paylaşımla batar, bazen bir paylaşımla çıkar. Bu sefer kendi adınla yazacaksın.',
      choices: [
        { t: 'Gruba yaz: “Ceren Usta, Kemal Isı. Peteklerim on beş yıl sonra ilk kez ısındı.”', to: 'c3b', set: 'g3_grup_oneri' },
        { t: 'Bir şey yazma. Ceren’in işi Ceren’in.', to: 'c3b', set: 'g3_grup_sus' }] },

    c3b: { set: 'ev', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Akşam oluyor ve kar başlıyor. Ceren alet çantasını toplarken Yiğit annesinin yemeğine gitmiş. Ceren pencerenin önünde durup karın düşüşünü izliyor.'],
      ['ceren', 'Babam karda hiç minibüsle çıkmazdı. “Kombiler bekler” derdi, “minibüs beklemez, kayar.”'],
      [N, 'Kapı çalıyor. Arda elinde buharı tüten bir tencereyle kapıda duruyor: “Mercimek çorbası, annemin tarifi. Tavanın için bir özür daha.”'],
      [N, 'Ceren pencerede, Arda kapıda, sen ortadasın. Kar yağıyor.']],
      ipucu: 'Bu akşam masada kaç kişi oturacağına sen karar veriyorsun.',
      choices: [
        { t: '“Arda, çorba için çok teşekkürler. Ama Ceren’le bir konuşmamız vardı.”', to: 'c3c', set: 'gece_ceren', guven: { ceren: +1, arda: -1 } },
        { t: '“Gel Arda, kar akşamına çorba iyi gider.”', to: 'c3c', set: 'gece_arda', guven: { arda: +1 } },
        { t: '“Üçümüz içelim. Masa küçük ama sığarız.”', to: 'c3c', set: 'gece_dost', guven: { ceren: +1, arda: +1, yigit: -1 } }] },

    c3c: { set: 'ev', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Arda tencereyi bırakıp “Tabii” diyor, gülümseyerek ama biraz hızlı, sonra merdivene çıkıyor. Ceren çorbayı iki kâseye koyuyor ve pencerenin önündeki küçük masaya oturuyorsunuz.', 'gece_ceren'],
      ['ceren', 'Konuşmamız vardı dediniz. Ne konuşacaktık?', 'gece_ceren'],
      [N, 'Ne diyeceğini bilmiyorsun. “Babanı” diyorsun sonunda. Ceren kaşığını bırakıp anlatmaya başlıyor; kırk yıllık bir dükkânı, bir çantayı, ellerinden hiç çıkmayan yağ kokusunu.', 'gece_ceren'],
      [N, 'Ceren montunu giyip “Ben kaçayım, kar ağırlaşıyor” diyor. Arda içeri giriyor, kâseleri dolduruyor. Çorbayı yerken Arda konserinden, hocasından, yarım kalan parçadan bahsediyor.', 'gece_arda'],
      ['arda', 'Biliyor musun, bir parçanın sonunu bilmemek bir evin anahtarını kaybetmek gibi. Kapının önünde oturup beklersin.', 'gece_arda'],
      [N, 'Üç kâse, iki sandalye ve bir tabure. Arda ile Ceren peteklerden konuşuyor, Arda her şeyi yanlış anlıyor, Ceren her şeyi düzeltiyor. Çorba bitince Ceren ilk kez “Bir tane daha” diyor.', 'gece_dost'],
      ['ceren', 'Bu binada ilk kez kimse kombisini sormadan beni yemeğe çağırdı.', 'gece_dost'],
      [N, 'Saat on bire doğru Ceren’i minibüsüne kadar geçiriyorsun. Kar yokuşu bembeyaz yapmış, minibüs ilk denemede çalışmıyor.'],
      [N, 'Ceren kaputu açıp karanlıkta bir kabloyu yerine oturtuyor; motor öksürerek çalışıyor. Camı indirip “Kombiniz bu gece sizi üşütmez” diyor. “Ben sözümü tutarım.”'],
      [N, 'Minibüs kayarak, dikkatle yokuştan iniyor ve köşede kayboluyor. Kar yağmaya devam ediyor.']],
      next: 'c4' },

    c4: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Gece yarısı yatağa giriyorsun. Petekler ilk kez ısıtıyor, bereni çıkarıyorsun. Gözlerin kapanmak üzereyken mutfaktan hafif bir koku geliyor.'],
      [N, 'Kalkıp koridora çıkınca koku ağırlaşıyor: çürük yumurta kokusu. Kapı aralığından içeri, merdiven boşluğundan sızıyor.'],
      [N, 'Grubun yukarısında akşam attığın mesaj duruyor: “Ceren Usta, Kemal Isı.” Altında beş beğeni; biri dördüncü kattaki teyze.', 'g3_grup_oneri'],
      [N, 'Grubun yukarısında Bülent Abi’nin akşamki mesajı duruyor: “IsıPlus yeni kombiyi taktı, maşallah.” Altında beş beğeni.', 'g3_grup_sus'],
      [N, 'Telefonun titriyor. Apartman grubunda Arda yazmış: “Koku alan var mı? Merdivende bir şey var. Işıkları yakmayın!”'],
      [N, 'Bülent Abi’nin yeni kombisi bugün takıldı. Turuncu tulumlu iki teknisyen işi yarım saatte bitirip gitti.'],
      [N, 'Telefonunda iki numara var: doğalgaz acil hattı ve Ceren.']],
      gelecek: 'Gece yarısı gaz kokusu bütün binayı sokağa döküyor, kar yağarken yokuştan bir minibüs kayarak çıkıyor ve kimin önce arandığı her şeyi değiştiriyor.' }
  }
};
