import { N } from '../_ortak.js';

// Bu Dükkân Batmaz Abi · Sezonluk dizi · Bölüm 1: "Kepenk Açılış"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/DUKKAN_KANON.md
// Mekânlar: sokak (Feriköy, sabah), kafe (dükkân), ev (annenin evi, akşam).
// KARAKTERLER: riza, sevgul, tuncay, kerem, melis, anne, hikmet.
// Ölçerler: kasa, riza, mahalle (güven), melis, kerem (kalp).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   tabela_eski / tabela_yeni / tabela_ikisi       dükkânın adı
//   emekli_soz / emekli_zam / emekli_saka          emekli tostu sözü
//   tuncay_ayran / tuncay_ziyaret / tuncay_yok     karşıdaki bedava ayran savaşı
//   kerem_ceza / kerem_tost / kerem_tartis         zabıtanın ilk cezası
//   melis_bedava / melis_para / melis_fikir        Melis öğle yemeğinde
//   anne_gercek / anne_tatli / anne_kapat          annene ilk akşam

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'd1_kepenk', ad: 'İlk gün kepenk', alt: 'Kırk yıllık büfe artık senin. İlk gün batırma. Rıza Dayı taburesinden izliyor.',
      adimlar: [{ id: 'tezgah', ad: 'Tezgâhı Rıza Dayı’nın sistemine göre hazırla' }, { id: 'emekli', ad: 'Emekli tostu sözünü tut' }, { id: 'siparis', ad: 'Emekliler saatinde siparişleri karıştırma' }], gerek: 2,
      odul: { guven: { riza: +1 }, not: 'Rıza Dayı sana daha çok güveniyor · sezon ipucu: Rıza’nın kontratında kimsenin okumadığı maddeler var.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g1soguk, kepenkteki zarf), tezgâhı hazırla (g1ara), zabıtaya süreli karar
    // (a3), emekliler saati siparişleri (g1sira), Melis'le Maslak dedikodusu (g1melis, uzun konuşma).
    g1soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece on. Feriköy. Yarıya inmiş bir kepengin altında beyaz, kalın bir zarf.'],
      [N, 'Zarfın üstünde: “Rıza’nın Yeri, kiracıya.” İçinde bir rakam. Rakamın sonunda üç sıfır var.'],
      [N, 'Karşı kaldırımda bir kokoreççi kepengini indiriyor. Hoparlöründen son bir arabesk yükseliyor: “Bu dünya kimseye kalmaz.”'],
      [N, 'Bu zarfı açmak için önce sabah altıda bir tabelanın düşen i harfini yerine takman gerekecek.']],
      next: 'a0' },

    g1ara: { set: 'kafe', on: ['riza'], lines: [
      ['riza', 'Kepenk yukarıda, sekize yarım saat var. Tezgâhı hazırla. Ama benim sistemime göre. Kırk yıllık sistem, bir yerde yazmıyor.']],
      ipucu: 'Rıza Dayı’nın sistemi basit: makine çalışacak, çay demlenecek, emekli tostunun fiyatı silinmeyecek.',
      oyun: { tur: 'ara', soru: 'Tezgâhı Rıza Dayı’nın sistemine göre hazırla.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Tost makinesinin fişi tezgâhın altında, bir bezle sarılı. Rıza Dayı: “Gece fişte kalırsa küser.” Takıyorsun. Makine homurdanıyor.' },
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Çay kavanozu. Üstünde Rıza Dayı’nın el yazısı: “Rize. Karışık değil. Karışık koyanın elini keserim.”' },
          { yer: 'menu', ad: 'Menü tahtası', t: 'Tahtanın köşesinde tebeşirle: “Emekli tostu 30.” Tebeşir yeni. Rıza Dayı her sabah üstünden geçiyor.' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Oturacaksın. Rıza Dayı: “Oturma! Orası Sevgül’ün.” Bu dükkânda tabureler bile tapulu.' },
          { yer: 'tablo', ad: 'Küçük tablo', bos: true, t: 'Çerçevede bir lira. Altında: “İlk kazanç, 1984.” O lirayla bugün bir peçete alınmıyor.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Duvarda solmuş bir fotoğraf: genç Rıza, kalın bıyık, aynı tost makinesi. Makine o zaman da eskiymiş.' }],
        sonucMetni: { tamam: 'Makine ısındı, çay demde, fiyat tahtada. Rıza Dayı taburesine oturuyor. Denetim başladı.', eksik: 'Rıza Dayı kendisi hazırlıyor. Söyleniyor ama gülerek söyleniyor.' } },
      choices: [
        { t: 'Tezgâhı Rıza Dayı’nın sistemine göre hazırladın.', to: 'a1', sonuc: 'tamam', adim: 'd1_kepenk.tezgah' },
        { t: 'Tezgâhı kendi sistemine göre hazırladın.', to: 'a1' }] },

    g1sira: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Önce kasketli Nuri Amca geliyor, gazetesiyle. Arkasından Sevgül Teyze, tabağıyla. Sonra Hayri Amca, köpeğiyle. En son, nefes nefese, Fikriye Teyze.'],
      ['riza', 'Bu saatte sipariş geliş sırasıyla verilir. Şaşırırsan Nuri küser, Fikriye ağlar, köpek havlar.']],
      ipucu: 'Gazete, tabak, köpek, nefes nefese. Geliş sırası budur.',
      oyun: { tur: 'sira', soru: 'Emekliler saati. Siparişleri geliş sırasıyla ver.', hata: 3, kartlar: [
        'Nuri Amca: az pişmiş kaşarlı', 'Sevgül Teyze: tost yok, sadece tadım', 'Hayri Amca: köpeğe sade ekmek', 'Fikriye Teyze: çay, şekersiz, acele'],
        sonucMetni: { dogru: 'Kimse küsmedi, kimse ağlamadı, köpek havlamadı. Rıza Dayı başını sallıyor. Bir kere. Bu Rıza Dayı’da madalya demek.', yanlis: 'Nuri Amca gazetesini katlıyor. Küstü. Yarın gelir. Belki.' } },
      choices: [
        { t: 'Emekliler saatini kazasız atlattın.', to: 'a3d', sonuc: 'dogru', adim: 'd1_kepenk.siparis' },
        { t: 'Emekliler saatinde siparişler karıştı.', to: 'a3d' }] },

    g1melis: { set: 'kafe', on: ['melis'], tepki: [
      { satir: 3, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme! Ben orada çalışıyorum!' }, { t: 'Beklenen.', y: 0 }, { t: 'Beni ilgilendirmez.', y: -1, cevap: 'İlgilendirir. Senin slaytındı.' }] },
      { satir: 9, secenekler: [{ t: 'Gel ortak ol.', y: 1, ifade: 'gulumse', cevap: 'Excel’imi getiririm, haberin olsun.' }, { t: 'Düşünürüm.', y: 0 }, { t: 'Plazada kal.', y: -1, cevap: 'Kalırım. Ama öğlenleri buradayım.' }] }], lines: [
      [N, 'Melis tostunu ikiye bölüyor. Kaşar uzuyor, uzuyor, kopmuyor. Melis kaşara bakıyor, sonra sana.'],
      ['melis', 'Sen gittikten sonra ne oldu biliyor musun? Toplantı devam etti. Kimse fark etmedi. Sonra Selçuk Bey “sinerji” dedi.'],
      [N, '“Kaçıncı sinerjiydi?” diyorsun.'],
      ['melis', 'O gün on dördüncü. Senin sunumunu kendi sunumu diye anlattı. Slaytta senin yazım hatan duruyordu. “Sinerijk.”'],
      [N, '“O hata bilerekti” diyorsun. “Kim okuyor diye denemiştim.”'],
      ['melis', 'Kimse okumuyor. Selçuk Bey bile. İki yüz kişiye “sinerijk” dedi. Alkış aldı.'],
      [N, 'Melis gülüyor, sonra gülmeyi bırakıyor. Yaka kartını parmaklarında çeviriyor. Kartın arkasında bir post-it: “Ben de mi?”'],
      ['melis', 'Bazen düşünüyorum. Sen bu sabah tabela taktın. Ben bu sabah bir e-postaya “cc’de olsun” diye cevap yazdım.'],
      [N, '“Tabela daha ağır” diyorsun. “Ama düşen i harfi kimseyi cc’ye eklemiyor.”'],
      ['melis', 'Ben de bir gün kalkıp gidersem? Bir büfe daha açarız. Rıza’nın Yeri İki.'],
      [N, 'Rıza Dayı kapıdan sesleniyor: “İki olmaz. Bir tane Rıza var.” Melis kahkahayı basıyor. Kaşar nihayet kopuyor.'],
      ['melis', 'Tamam. Yarın yine gelirim. Bu sefer parasını veririm. Belki.']],
      next: 'a4c' },

    a0: { set: 'sokak', mood: 'safak', bolum: 'Bölüm 1 · Kepenk Açılış', on: ['riza'], lines: [
      [N, 'Altı yıl Maslak’ta bir plazanın yirmi ikinci katında “sinerji” dedin. Bugün sabahın altısında Feriköy’de bir kepengin önündesin ve elinde sinerji yok, bir levye var.'],
      [N, 'Kepenk paslı. Kırk yıllık. Üstündeki tabela daha da eski: kırmızı zemin, beyaz harfler, bir harfi düşmüş. “Rıza’nın Yer.” “i” yıllar önce bir lodosta gitmiş, kimse takmamış.'],
      [N, 'Olay şu: üç hafta önce sabah toplantısında, müdürün “bu çeyrekte daha çok sinerji” dediği anda ayağa kalktın, “bu iş benim değil” dedin ve çıktın. Herkes alkışladı. Sonra herkes LinkedIn’e döndü. Sen de bir hafta tavana baktın.'],
      [N, 'Sonra Rıza Dayın kalp krizi geçirdi. Atlattı. Ama doktor “dükkân yok” dedi. Rıza Dayı da seni aradı: “Gel, kepengi sen aç. Kırk yıl açtım, kapanmasın.” Sen de birikimini aldın, geldin.'],
      [N, 'Rıza Dayı yanında, kepengin önündeki tahta taburede oturuyor. Yetmiş yaşında, beyaz bıyık, yün yelek, ağustosta. Doktor “dükkâna gitme” dedi diye her sabah dükkânın önüne geliyor. İçeri girmiyor. Önünde oturuyor. Teknik olarak dükkânda değil.'],
      ['riza', 'Levye öyle tutulmaz. Kepenk kızdır, okşayarak açılır. Kırk yıl okşadım ben onu.'],
      [N, 'Levyeyi kepengin altına sokuyorsun. Kepenk bir inliyor, bir gıcırdıyor, sonra bütün Feriköy’ü uyandıran bir gürültüyle yukarı kalkıyor. Karşı apartmandan bir pencere açılıyor, bir kadın “Hayırlı olsun!” diye bağırıyor.'],
      [N, 'İçerisi: bir tezgâh, bir tost makinesi, iki semaver, dört masa, bir buzdolabı, duvarda kırk yıllık bir Galatasaray takvimi. Ve bir koku. Kaşar, sucuk, çay, kırk yılın yağı. Mahallenin kokusu.'],
      ['riza', 'Bak şimdi. İlk iş tabela. Herkes sorar: adını değiştirecek misin? Ben bir şey demem. Ama değiştirirsen bu mahalle seni üç ay tanımaz.'],
      [N, 'Telefonunda bir logo var. Gece yarısı tasarladın. Siyah zemin, beyaz ince harfler: “TOST & ÇAY · Feriköy · est. 1984.” Maslak’ta olsa herkes beğenirdi. Burada? Rıza Dayı telefona bakıyor, gözlüğünü takıyor, bir daha bakıyor.'],
      ['riza', 'Est ne? Estağfurullah mı?']],
      ipucu: 'Bir dükkânın adı mahallenin hafızasıdır. Neyi değiştirip neyi koruyacağın, buranın sana ne kadar çabuk ısınacağını belirler.',
      choices: [
        { t: '“Tabela kalıyor dayı. Sadece düşen i’yi takacağız.”', to: 'a0b', set: 'tabela_eski', guven: { riza: +1, mahalle: +1 } },
        { t: '“Yeni logo. Siyah, beyaz, sade. Bu mahalle de değişiyor dayı.”', to: 'a0b', set: 'tabela_yeni', guven: { riza: -1, kasa: +1 } },
        { t: '“İkisi birden. Eski tabela üstte, küçük bir ‘est. 1984’ altta.”', to: 'a0b', set: 'tabela_ikisi' }] },

    a0b: { set: 'sokak', mood: 'safak', on: ['riza', 'sevgul'], lines: [
      [N, 'Bir merdiven getiriyorsun. Rıza Dayı aşağıdan yönetiyor: “Sağa, sola, dur, düz değil, şimdi düz.” Plastik bir “i” harfini yapıştırıyorsun. Tabela tamam: “Rıza’nın Yeri.” Kırk yıl sonra ilk defa.', 'tabela_eski'],
      [N, 'Rıza Dayı aşağıda gözlerini siliyor. “Toz” diyor. Ağustosta. Toz.', 'tabela_eski'],
      [N, 'Eski tabelayı indiriyorsun. Rıza Dayı bir şey söylemiyor. Tabelayı kucaklıyor, taburesinin yanına, duvara yaslıyor. Yeni tabela gelene kadar dükkânın adı yok. Sadece bir A4 kâğıdı, camda: “Tost & Çay.”', 'tabela_yeni'],
      ['riza', 'İyi. Şık. Maslak gibi. Ben bir şey demem. Mahalle der.', 'tabela_yeni'],
      [N, 'Eski tabelanın i’sini yapıştırıyorsun. Altına, cama, küçük bir şerit: “est. 1984.” Rıza Dayı bakıyor, bıyığını sıvazlıyor. “Est” diyor. “Bu sefer sen haklısın. Kurulduğu yıl. Ben kurdum. Seksen dört.”', 'tabela_ikisi'],
      [N, 'Saat yedi. Bir kadın sokağın köşesinden geliyor. Yetmişlerinde, çiçekli elbise, elinde fileli bir çanta. Doğruca köşedeki tahta tabureye yürüyor, oturuyor. Sana bakıyor. Bekliyor.'],
      ['sevgul', 'Çay. Açık. İki şeker. Rıza bilir. Sen yeni misin? Rıza’nın yeğeni? Hıh. Annenin kızı mı, babanın oğlu mu? Sesinden belli olmuyor. Neyse. Çay.'],
      [N, 'Sevgül Teyze. Rıza Dayı söylemişti: köşedeki tabure onun. Kırk yıldır. Her sabah yedide çay, öğlen tost, akşam yine çay. Para ödemez. Rıza Dayı bir kere istemiş, Sevgül Teyze bir hafta mahalleye Rıza’nın tostlarında saç çıktığını anlatmış.'],
      ['sevgul', 'Şunu bil. Bu mahallede bir dükkân üç kişiyle yaşar. Rıza’yla, benimle, bir de karşıdakiyle. Karşıdakiyle kavga edersen benimle de edersin. Benimle kavga edersen bütün Feriköy’le edersin.'],
      [N, 'Karşı kaldırımda bir kepenk açılıyor. Gürültüyle, sanki seninkine cevap verircesine. Tabelada kocaman, sarı harfler: “TUNCAY KOKOREÇ · 1999’dan beri · Mahallenin Tek Kokorecisi.” Ve bir hoparlörden, sabahın yedisinde, arabesk.']],
      next: 'g1ara' },

    a1: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'İlk müşteri sekizde geliyor. Yaşlı bir amca, kasketli, bastonlu. Tezgâha yaslanıyor, Rıza Dayı’ya kapıdan el sallıyor. Sonra sana. “Emekli tostu” diyor. Sadece bu.'],
      [N, 'Emekli tostu. Rıza Dayı’nın şartı. Kaşarlı, iki dilim, tereyağlı, otuz lira. Kırk yıldır mahallenin emeklileri her sabah bunu yer. Rıza Dayı otuz liraya satar. Maliyeti? Ekmek, kaşar, tereyağ, gaz. Dün gece hesapladın. Kırk iki lira.'],
      [N, 'Her emekli tostunda on iki lira zarar. Günde kırk emekli. Ayda on dört bin lira. Birikimin üç ay yeter. Bu tost seni batırabilir.'],
      [N, 'Amca bekliyor. Rıza Dayı kapıdan bakıyor. Sevgül Teyze taburesinden bakıyor. Bütün sokak bakıyor. Bir tost bir sözdür bu mahallede. İlk sabah, ilk müşteri.'],
      ['riza', 'Otuz lira. Kırk yıl otuz lira değildi, tabii. Seksen dörtte iki yüz elli liraydı, o zamanın parası. Ama hep “emekli fiyatı”ydı. Mahalle bilir. Bozma.'],
      [N, 'Amca cebinden üç tane on lira çıkarıyor. Buruşuk. Dikkatle düzeltiyor. Tezgâhın üstüne koyuyor. Bir de bir lokum. “Hayırlı olsun” diyor. “Rıza’nın tostunu yaşat.”']],
      ipucu: 'Emekli tostu bir söz. Sözü tutmak pahalı, bozmak daha pahalı olabilir. Kasan ile mahalle arasında bir yerde duruyorsun.',
      choices: [
        { t: 'Otuz lira. Söz söz. Tostu yap, lokumu al.', to: 'a1b', set: 'emekli_soz', adim: 'd1_kepenk.emekli', guven: { riza: +1, mahalle: +1, kasa: -1 } },
        { t: '“Amca, kusura bakma, bu tost artık kırk beş. Kaşar çok pahalandı.”', to: 'a1b', set: 'emekli_zam', guven: { mahalle: -2, kasa: +1 } },
        { t: '“Otuz lira amca. Ama ekmeği dün akşamdan, tazesi kırk beş.” Göz kırp.', to: 'a1b', set: 'emekli_saka', guven: { mahalle: +1 } }] },

    a1b: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Tostu yapıyorsun. Kaşarı bol koyuyorsun, Rıza Dayı’nın tarifi. Makine cızırdıyor. Amca tostunu alıyor, ilk ısırığı tezgâhın başında alıyor, gözlerini kapatıyor. “Aynı” diyor. “Aynısı.” Rıza Dayı kapıda gülümsüyor.', 'emekli_soz'],
      [N, 'Kasa açık. On iki lira zarar. Ama Sevgül Teyze taburesinden başını sallıyor, bir kere. Onay. Mahallenin onayı.', 'emekli_soz'],
      [N, 'Amca paraları tezgâhtan geri alıyor. Bir tane on lira daha ekliyor, sonra bir beş. Yavaş yavaş. Sonra tostunu alıp bir şey demeden çıkıyor. Kapıda Rıza Dayı’nın yanından geçerken başını eğiyor.', 'emekli_zam'],
      ['sevgul', 'Kırk beş. Hıh. Kırk yılda ilk defa. Akşama bütün emekliler bilir. Yarın kaç kişi gelir, göreceğiz.', 'emekli_zam'],
      [N, 'Rıza Dayı taburesinden kalkıyor. Bir şey söylemiyor. Sırtını dönüp sokağa bakıyor. Uzun uzun.', 'emekli_zam'],
      [N, 'Amca kahkahayı basıyor. “Dünküsü olsun!” diyor. “Benim dişim de dünkü!” Sevgül Teyze gülüyor, Rıza Dayı gülüyor. Bayat ekmekle tost yapıyorsun, aslında dünkü değil, sabahki. Amca bilmiyor. Mutlu.', 'emekli_saka'],
      [N, 'Sabah boyunca emekliler geliyor. Biri, ikisi, onu. Hepsi Rıza Dayı’ya el sallıyor, sonra sana bakıyor, sonra tostu yiyor, sonra bir yorum yapıyor. “Kaşar az.” “Kaşar çok.” “Rıza daha ince keserdi.” “Rıza daha kalın keserdi.”'],
      [N, 'Ve saat dokuzda karşı kaldırımdan bir ses. Hoparlör. Arabesk kesiliyor, bir adamın sesi geliyor, mikrofonla, bütün sokağa.'],
      ['tuncay', 'Feriköy halkı! Bugün Tuncay Kokoreç’ten her tostun yanında ayran bedava! Bedava! Yeni açılanlara hoş geldin hediyesi! Ayran benden, kalite benden!'],
      [N, 'Tuncay. Karşıdaki kokoreççi. Kırk beş yaşında, göbekli, bıyıklı, altın zincirli, önlüklü. Kepenginin önünde, elinde mikrofon. Sana el sallıyor. Gülümsüyor. Savaş ilan ediyor.']],
      next: 'a2' },

    a2: { set: 'sokak', on: ['tuncay', 'riza'], lines: [
      [N, 'Tuncay Kokoreç’in önünde bir kuyruk oluşuyor. Bedava ayran. Senin emeklilerinden ikisi tostlarını yarıda bırakıp karşıya geçiyor, ayran alıp geri geliyor. Tostunu senden, ayranını Tuncay’dan.'],
      ['riza', 'Tuncay her yeni açılana bunu yapar. Doksan dokuzda bana da yaptı. Ben bir ay kokoreç yapmaya kalktım, beceremedim, sonra barıştık. Yirmi beş yıl barıştık. Şimdi sen geldin, Tuncay yeniden başladı.'],
      [N, 'Tuncay kaldırımın ortasında, kollarını kavuşturmuş, sana bakıyor. Bir şey bekliyor. Bir cevap. Bir hamle. Bu mahallede savaşlar böyle başlar, kaldırımın ortasında.'],
      [N, 'Ayran. Senin buzdolabında otuz şişe ayran var. Bedava dağıtırsan kasa ağlar. Dağıtmazsan Tuncay kazanır. Karşıya gidip konuşursan... Tuncay ne yapar, bilmiyorsun.'],
      ['sevgul', 'Ben bir şey demem. Ama Rıza doksan dokuzda karşıya gitmemişti. Gitseydi bir ay kokoreç yapmazdı.']],
      ipucu: 'Tuncay bir hamle yaptı. Senin cevabın, bu sokakta kiminle yan yana ve kiminle karşı karşıya duracağını belirler.',
      choices: [
        { t: 'Sen de mikrofonsuz bağır: “Rıza’nın Yeri’nden her tosta çay bedava!”', to: 'a2b', set: 'tuncay_ayran', guven: { kasa: -1, mahalle: +1 } },
        { t: 'Bir tepsiye iki tost koy, karşıya geç. “Komşu, hoş bulduk. Tost benden, ayran senden.”', to: 'a2b', set: 'tuncay_ziyaret', guven: { mahalle: +1, riza: +1 } },
        { t: 'Hiçbir şey yapma. Tuncay bağırsın, sen tost yap.', to: 'a2b', set: 'tuncay_yok', guven: { kasa: +1 } }] },

    a2b: { set: 'sokak', on: ['tuncay', 'riza'], lines: [
      [N, 'Kapıya çıkıp bağırıyorsun. Mikrofonun yok ama sesin var, plazada toplantılarda öğrendiğin “arka sıra da duysun” sesi. “Her tosta çay bedava!” Emekliler alkışlıyor. Tuncay’ın kaşları kalkıyor.', 'tuncay_ayran'],
      ['tuncay', 'Çay mı? Çay mı bedava? O zaman bende kokoreçin yanında turşu suyu bedava!', 'tuncay_ayran'],
      [N, 'Öğlene kadar sokak bir pazar yerine dönüyor. Bedava çay, bedava ayran, bedava turşu suyu, bedava bir şey daha, Tuncay limon dağıtıyor artık. Kasan ağlıyor. Ama mahalle eğleniyor. Sevgül Teyze üç bardak çay içiyor.', 'tuncay_ayran'],
      [N, 'Tepsiyle karşıya geçiyorsun. Tuncay seni görünce mikrofonu indiriyor. Tepsideki tostlara bakıyor. Sonra sana. Bir şey diyecek. Demiyor. Bir tostu alıyor, ısırıyor, çiğniyor. Uzun uzun.', 'tuncay_ziyaret'],
      ['tuncay', 'Kaşar az. Rıza daha bol koyardı. Ama ekmek iyi. Fırını değiştirmişsin. Hangi fırın?', 'tuncay_ziyaret'],
      [N, 'Tuncay bir ayran açıyor, sana uzatıyor. “Bedava değil” diyor. “Komşuya bedava olmaz. Komşuya hediye olur.” Mikrofonu kapatıyor. Arabesk yeniden başlıyor. Savaş ertelendi. Bitmedi, ertelendi.', 'tuncay_ziyaret'],
      [N, 'İçeride kalıyorsun. Tost yapıyorsun. Tuncay bağırıyor, bir saat, iki saat. Sonra sesi kısılıyor. Öğlene doğru mikrofonu bırakıyor. Senin emekliler geri geliyor, ayransız. Kasa sağlam. Ama Tuncay’ın kepenginin önünde, kollarını kavuşturmuş, sana bakıyor. Bir şey not etti.', 'tuncay_yok'],
      [N, 'Rıza Dayı taburesinden “Tuncay iyi adamdır” diyor. “Gürültücü ama iyi. Bir gün ona ihtiyacın olacak. Kokoreççiyle kavga eden tostçu, kışın kömürsüz kalır.” Ne demek olduğunu kimse bilmiyor. Rıza Dayı’nın atasözleri çoğu kendi uydurması.'],
      [N, 'Saat on bir. Dükkânın önüne bir beyaz araba yanaşıyor. Kapısında belediyenin logosu. İçinden biri iniyor. Lacivert üniforma, kasket, elinde bir makbuz koçanı. Genç. Otuzlarında. Ciddi. Çok ciddi.']],
      next: 'a3' },

    a3: { sure: 10, set: 'sokak', on: ['kerem', 'riza'], lines: [
      [N, 'Zabıta. Kaldırıma koyduğun iki masaya bakıyor. Sonra kaldırımın genişliğine. Sonra bir metre çıkarıp ölçüyor. Gerçekten bir metre. Sarı, şeritli.'],
      ['kerem', 'Merhaba. Zabıta Kerem. Bu masalar kaldırımın yüzde altmışını kapatıyor. Yönetmelik yüzde otuz der. Yaya geçişi engelleniyor. Ayrıca işgaliye ruhsatınız yok. Ceza yazmam gerekiyor.'],
      [N, 'Kerem bunu bir şiir okur gibi söylüyor. Ezberlemiş. Her kelimeyi yerine koyarak. Bir de kalemi var, makbuz koçanının üstünde, havada bekliyor.'],
      ['riza', 'Kerem oğlum! Rıza Amca’n! Kırk yıldır bu masalar burada. Kırk yıl. Senin baban da bu masada tost yerdi.'],
      ['kerem', 'Rıza Amca, babam da ceza yerdi. Hatırlıyorum. Kurallar kurallar.'],
      [N, 'Ama Kerem’in gözleri bir an tezgâha kayıyor. Tost makinesine. Cızırdayan kaşara. Sonra hemen makbuza dönüyor. Burnu kıpırdıyor. Bir zabıta, bir tost kokusu.'],
      [N, 'Ceza: bin iki yüz lira. Bir günlük ciron. Belki fazlası. Kerem kalemi indirmek üzere.']],
      ipucu: 'Bir zabıta bir kuralın insanıdır. Ama her kuralın bir boşluğu, her zabıtanın bir zaafı vardır. Ona nasıl yaklaştığın, bu dükkânın kaldırımda ne kadar yaşayacağını belirler.',
      choices: [
        { t: '“Haklısınız. Yazın. Masaları şimdi içeri alıyorum.”', to: 'a3b', set: 'kerem_ceza', varsayilan: true, guven: { kerem: +1, kasa: -1 } },
        { t: '“Kerem Bey, cezayı yazmadan bir tost yer misiniz? Sıcakken. Rüşvet değil, ikram.”', to: 'a3b', set: 'kerem_tost', guven: { kerem: +1 } },
        { t: '“Kırk yıllık masa bu. Yönetmelik kırk yaşında mı? Ben itiraz ederim.”', to: 'a3b', set: 'kerem_tartis', guven: { kerem: -1, mahalle: +1 } }] },

    a3b: { set: 'sokak', on: ['kerem', 'riza'], lines: [
      [N, 'Kerem bir an duraksıyor. Kimse ona “haklısınız” demez, belli. Kalemi kâğıda bastırıyor, sonra kaldırıyor. “Bu sefer uyarı yazıyorum” diyor. “Masaları içeri alırsanız. Yazılı uyarı. Ceza yok.”', 'kerem_ceza'],
      [N, 'Masaları içeri alıyorsun. Kerem yardım ediyor. Bir zabıta, bir masayı taşıyor. Rıza Dayı gözlerini kırpıştırıyor. Kırk yılda ilk defa bir zabıta masa taşıyor.', 'kerem_ceza'],
      [N, 'Kerem bir an tezgâha bakıyor. Sonra sana. Sonra makbuza. “Rüşvet değil, ikram” diye tekrarlıyor, kelimeleri tartarak. Hukuki bir analiz yapıyor. Sonra sesini alçaltıyor.', 'kerem_tost'],
      ['kerem', 'Ben ikramı parasını ödeyerek kabul ederim. Otuz lira mı? Emekli tostu otuz lira diye duydum. Ben emekli değilim. Normal fiyat ne?', 'kerem_tost'],
      [N, 'Kerem tostu ayakta yiyor, kaldırımda, makbuz koçanı koltuğunun altında. İkinci ısırıkta gözlerini kapatıyor. Üçüncüde makbuzu yazıyor. Ama ceza değil. Uyarı. “Masalar yüzde otuza” diyor. Ağzı dolu.', 'kerem_tost'],
      [N, 'Kerem kalemi indiriyor. Cezayı yazıyor. Bin iki yüz lira. Sonra makbuzu sana uzatıyor, kibarca. “İtiraz hakkınız var” diyor. “On beş gün. Sulh ceza hâkimliği. Ama kaybedersiniz. Ben hiç kaybetmedim.”', 'kerem_tartis'],
      [N, 'Sevgül Teyze taburesinden bağırıyor: “Ayıp! Kırk yıllık masa!” Karşıdan Tuncay bağırıyor: “Zabıta, benim masalarım da yüzde altmış, gel bana da yaz!” Kerem gidip Tuncay’a da yazıyor. Tuncay ağzı açık kalıyor. Mahalle gülüyor. Sana değil, Tuncay’a.', 'kerem_tartis'],
      [N, 'Kerem arabasına binerken bir an duruyor. Dükkâna bakıyor. Tabelaya. Rıza Dayı’ya. Sana. “Yarın yine geçeceğim” diyor. “Bu sokak benim güzergâhımda. Her gün.” Sonra gidiyor.'],
      [N, 'Rıza Dayı bıyığının altından gülüyor. “Kerem’in babası da öyleydi” diyor. “Her gün geçerdi. Her gün ceza. Her gün tost. Otuz yıl. Cenazesinde ilk ben ağladım.”']],
      next: 'a3c' },

    a3c: { set: 'kafe', on: ['riza', 'sevgul'], lines: [
      [N, 'Saat on. Emekliler saati. Dükkânın önünde dört amca, iki teyze. Her biri kırk yıldır aynı saatte gelir. Her birinin bir tostu, bir çayı, bir şikâyeti var.'],
      [N, 'Birinci amca: Necmettin Bey, emekli öğretmen. Kaşarlı tost, kenarları yanık, çay açık. “Yanık olmazsa tost değil, sandviç” der. Bugün tost tam kıvamında. Necmettin Bey tostu geri gönderiyor. “Yak” diyor.'],
      [N, 'İkinci amca: Cemal Abi, emekli taksici. Tost ikiye kesik, çay demli. Gazete okur, yüksek sesle, herkese. Bugün dolar haberini okuyor. Herkes iç çekiyor. Sonra spor sayfası. Herkes kavga ediyor.'],
      ['riza', 'Bak. Bunlar senin müşterin değil. Bunlar senin denetçin. Necmettin tostu yakmazsan gider, bütün mahalleye söyler. Cemal gazeteyi okumazsan kimse dolar bilmez. Bu dükkân bir tost dükkânı değil. Bir meclis.'],
      [N, 'Sevgül Teyze köşe taburesinde. Bu sabahın haber bülteni başlıyor. Kimse istemedi. Ama başlıyor.'],
      ['sevgul', 'Üç numaradaki gelin hamile. Daha kimse bilmiyor. Ben biliyorum, eczanede gördüm. Bir de manavın oğlu askerden döndü, kız arkadaşı başkasıyla nişanlanmış. Bir de Hikmet Bey’in yeğeni Bomonti’de daire almış. Parayı nereden buldu, Allah bilir.'],
      ['riza', 'Sevgül, yeni çocuğa bu kadar haber yükleme. Daha kasayı açmayı bilmiyor.'],
      ['sevgul', 'Öğrensin. Bu mahallede tost yapmak kolay. Haber bilmek zor.'],
      [N, 'Rıza Dayı sana dönüyor. Bir tavsiye geliyor. Bu sabahın dördüncüsü. “Bak” diyor. “Çay bardağını hep dolu ver. Boş bardak gören müşteri hesap sorar. Dolu bardak gören sohbet eder. Sohbet eden üç çay daha içer.”'],
      [N, 'Sonra beşinci tavsiye: “Tost makinesine hiç deterjan değdirme. Kırk yılın yağı onun ruhu.” Altıncı: “Bozuk para hep olsun. Bozuk parası olmayan esnaf, müşterisini karşıdakine yollar.” Karşıdaki Tuncay. Rıza Dayı bunu söylerken karşıya bakmıyor. Bakmadan söylüyor.']],
      next: 'g1sira' },

    a3d: { set: 'sokak', on: ['tuncay'], lines: [
      [N, 'On bir. Kokoreç kokusu. Karşı kaldırımdan. Tuncay ızgarayı yakmış. Duman sokağa yayılıyor, rüzgâr senin dükkânına doğru esiyor. Tost kokusu kokoreç kokusunun altında kayboluyor.'],
      [N, 'Tuncay vantilatör koymuş. Izgaranın arkasına. Vantilatör dumanı senin kapına üflüyor. Bunu bilerek yapmış. Hoparlörden arabesk: “Bir ateşe attın beni.”'],
      [N, 'Dükkândaki emekliler öksürüyor. Necmettin Bey camı kapatıyor. Cemal Abi gazeteyi bırakıp karşıya bakıyor. “Tuncay yine başladı” diyor. “Rıza hastanedeyken bir hafta yaptı bunu.”'],
      [N, 'Karşıya yürüyorsun. Tuncay ızgaranın başında. Altın zincir, önlük, bıyık. Seni görüyor. Gülümsüyor. “Hoş geldin komşu” diyor. “Kokoreç? İlk porsiyon bedava. Esnaf dayanışması.”'],
      ['tuncay', 'Vantilatör mü? Sıcak abi. Ağustos. Ben terliyorum. Vantilatör benim hakkım. Anayasada var. Rüzgâr nereye eserse oraya gider. Ben rüzgâra hükmedemem.'],
      [N, 'Tuncay bir porsiyon kokoreç uzatıyor. Yarım ekmek, bol kekik, domates. Kokusu inanılmaz. Almamak bir savaş ilanı. Almak bir teslimiyet. Tuncay bekliyor.'],
      [N, 'Alıyorsun. Bir ısırık. Tuncay seni izliyor. Kokoreç çok iyi. Gerçekten çok iyi. Yüzünden belli oluyor. Tuncay kahkahayı basıyor. “Gördün mü?” diyor. “Rıza da böyle yaptı. 1999’da. Bir ısırık. Sonra yirmi beş yıl düşman kaldık.”'],
      ['tuncay', 'Ama ben vantilatörü çevirmem. O başka. Kokoreç dostluk, vantilatör ticaret.'],
      [N, 'Dükkâna dönüyorsun. Rıza Dayı taburesinde. Ağzında bir kekik kokusu var mı diye bakıyor sana. Var. “Yedin mi?” diyor. Başını sallıyorsun. Rıza Dayı iç çekiyor. “Herkes yer” diyor. “Ben de yedim. Hâlâ yiyorum. Gizlice. Tuncay bilmesin.”']],
      next: 'a4' },

    a4: { set: 'kafe', on: ['melis'], lines: [
      [N, 'Öğlen bir. Dükkânın kapısında biri. Topuklu, takım elbiseli, yaka kartı boynunda, mavi kordon. Yaka kartında senin eski şirketinin logosu. Melis.'],
      [N, 'Melis. Altı yıl yan masandaydı. Excel’de senden hızlı, sunumda senden yavaş. İstifa ettiğin gün masanın altından sana bir mesaj atmıştı: “Delisin. Ama kıskandım.”'],
      ['melis', 'Maslak’tan buraya kırk dakika. Metroyla. Bir tost için. Ya bu tost çok iyi olacak ya da ben senin dükkânını batmadan bir kere görmek istedim.'],
      [N, 'Melis tezgâha oturuyor, yaka kartını çıkarıp çantasına koyuyor. Bir an. Yaka kartı çıkınca omuzları düşüyor. Plaza omuzları. Sonra etrafına bakıyor. Galatasaray takvimi, semaverler, Sevgül Teyze, Rıza Dayı kapıda.'],
      ['melis', 'Burası çok... gerçek. Bizim katta her şey gri. Burası sarı. Yağlı ama sarı.'],
      [N, 'Melis menüye bakıyor. Sonra çantasından laptopunu çıkarıyor. Bir şey açıyor. Bir tablo. Excel. Başlığı: “Rıza’nın Yeri · Maliyet Analizi · Taslak.” Dün gece yapmış.'],
      ['melis', 'Senin mesajlarından yaptım. Kaşar fiyatı, ekmek, gaz, kira. Bir de emekli tostu. Bu tost seni batırıyor, biliyorsun değil mi? Bunu senin yerine kimse söylemez. Ben söylüyorum.'],
      [N, 'Melis tablonun bir satırını gösteriyor. Kırmızı. Ayda on dört bin lira zarar. Sonra bir başka sayfa. Yeşil. Üç öneri: fiyat artışı, menü genişletme, kahve.'],
      [N, 'Tostunu yapıyorsun. Melis yiyor. Bir ısırık. Gözlerini kapatıyor. “Tamam” diyor. “Bu tost için Maslak’tan kırk dakika gelinir.” Sonra cüzdanını çıkarıyor.']],
      ipucu: 'Melis bir yandan müşteri, bir yandan danışman, bir yandan eski bir dost. Ona nasıl davrandığın, bu üçünden hangisinin kalacağını belirler.',
      choices: [
        { t: '“Bugün benden. İlk gün, ilk eski dost.” Parasını alma.', to: 'a4b', set: 'melis_bedava', guven: { melis: +1, kasa: -1 } },
        { t: 'Parasını al. “Normal fiyat. Esnafız artık, Melis.”', to: 'a4b', set: 'melis_para', guven: { kasa: +1 } },
        { t: '“Para yok. Ama tabloyu bana gönder. Danışmanım ol, her gün bir tost.”', to: 'a4b', set: 'melis_fikir', guven: { melis: +2 } }] },

    a4b: { set: 'kafe', on: ['melis', 'sevgul'], lines: [
      [N, 'Melis itiraz ediyor, sen ısrar ediyorsun. Melis cüzdanını kapatıyor, gülümsüyor. “Bir dahaki sefere” diyor. Ama bir dahaki sefere kadar burada kalmak istiyor gibi. Çayını yavaş yavaş içiyor.', 'melis_bedava'],
      [N, 'Melis parayı uzatıyor. Sen alıyorsun. Kasaya koyuyorsun. Melis bir an bakıyor, sonra gülüyor. “Esnaf” diyor. “Bu kelime sana yakıştı. Altı yıl ‘uzman’dın. Hiç yakışmamıştı.”', 'melis_para'],
      [N, 'Melis gözlerini büyütüyor. Sonra kahkahayı basıyor. “Danışman mı? Her gün bir tost karşılığında?” Laptopu kapatıyor, sonra açıyor. “Tamam. Ama bir şartım var. Danışmanlık ücretim tost değil. Emekli tostu.” Elini uzatıyor. Sıkışıyorsunuz.', 'melis_fikir'],
      ['melis', 'Bak, bir şey daha söyleyeceğim. Kimseye söyleme. Ben de istifa mektubu yazdım. Taslaklarda. Senin gittiğin gün yazdım. Göndermedim. Cesaretim yok. Ama her gün açıp bakıyorum.'],
      [N, 'Melis bunu söylerken tezgâhın tahtasını parmağıyla çiziyor. Kırk yıllık çizikler, bıçak izleri, yanık izleri. Bir çizik daha ekleniyor.'],
      [N, 'Sevgül Teyze taburesinden Melis’i süzüyor. Tepeden tırnağa. Sonra sana dönüp göz kırpıyor. Bir şey anladı. Ya da anladığını sanıyor. Akşama bütün mahalle anlamış olur.'],
      [N, 'Melis saatine bakıyor. Öğle arası bitti. Yaka kartını çantasından çıkarıyor, boynuna takıyor. Omuzları yeniden yukarı kalkıyor. Plaza omuzları. “Yarın yine gelirim” diyor. “Ya da gelmem. Bilmiyorum. Bir şey olursa yaz.”'],
      [N, 'Melis gidiyor. Kapıda Rıza Dayı’ya “Kolay gelsin amca” diyor. Rıza Dayı başını sallıyor, sonra sana dönüyor. “Bu kız geri gelir” diyor. “Gözü tezgâhta kaldı.”']],
      next: 'g1melis' },

    a4c: { set: 'kafe', on: ['sevgul', 'riza'], lines: [
      [N, 'Öğleden sonra üç. Telefonun titriyor. Bir sipariş uygulaması. Rıza Dayı’nın dükkânı uygulamaya kayıtlıymış, Rıza Dayı’nın haberi yok. Yeğeni kaydetmiş. Sen.'],
      [N, 'Sipariş: “Vegan tost. Kaşarsız. Glütensiz ekmek. Ayran yerine yulaf sütü. Not: Lütfen sevgiyle hazırlayın. 🌱” Adres: Bomonti’de bir plaza. Tutar: otuz lira. Kurye ücreti: kırk lira.'],
      ['riza', 'Bu ne? Kaşarsız tost mu? Kaşarsız tost ekmek kızartmasıdır. Glütensiz ekmek ne? Ekmek ekmektir.'],
      ['sevgul', 'Yeğenimin kızı da böyle yiyor. Glüten diyor. Ben de bir şey diyorum, anlamıyor.'],
      [N, 'Bir glütensiz ekmek bulmak için bakkala gidiyorsun. Bakkalda yok. Fırına. Fırında yok. Fırıncı “glüten ne” diyor. Eczaneye. Eczanede var. Bir paket. Kırk beş lira. Otuz liralık bir tost için.'],
      [N, 'Yulaf sütü yok. Sevgül Teyze evden bir şey getiriyor. Badem sütü, yeğeninin kızından kalmış. Son kullanma tarihi dün. Sevgül Teyze “bir gün bir şey olmaz” diyor.'],
      [N, 'Tostu yapıyorsun. Kaşarsız. Glütensiz ekmek makinede çatlıyor, ufalanıyor. İçine domates, biber, bir yaprak marul. Sevgiyle. Rıza Dayı başını iki yana sallayarak izliyor.'],
      ['riza', 'Kırk yıl. Kırk yılda ilk defa bu makineden kaşarsız bir şey çıktı. Makine küser.'],
      [N, 'Kurye geliyor. On dokuz yaşında, kasklı, terli. Paketi alıyor. Kırk dakika sonra bir bildirim. Yorum: “Tost biraz kuruydu ama sevgiyi hissettim. Dört yıldız. 🌱” Bir de bahşiş: beş lira.'],
      [N, 'Hesap: Ekmek kırk beş. Domates biber beş. Badem sütü bedava, dünkü. Gelir otuz. Komisyon dokuz. Bahşiş beş. Zarar: yirmi dört lira. Ve bir yıldız eksik. Rıza Dayı hesabı omzunun üstünden okuyor. “Sevgi pahalı” diyor.']],
      next: 'a4d' },

    a4d: { set: 'sokak', on: ['sevgul', 'tuncay'], lines: [
      [N, 'Dört. Okul çıkışı. Feriköy İlkokulu’nun çocukları dükkânın önünden geçiyor. Rıza Dayı’nın zamanında her çocuğa bir parça kaşar verilirmiş, bedava. Çocuklar bunu biliyor. Dükkânın önünde duruyorlar. Bekliyorlar.'],
      [N, 'On iki çocuk. Önlüklü, çantalı, kocaman gözlü. Biri en önde, küçük, gözlüklü, saçı iki örgü. “Rıza dede nerede?” diyor. Rıza Dayı taburesinden “burdayım” diyor. Çocuk sana bakıyor. “Sen kimsin?”'],
      [N, 'Rıza Dayı’nın yeğeni olduğunu söylüyorsun. Yeni dükkân sahibi. Çocuk düşünüyor. Sonra elini uzatıyor. Avucu açık. Bekliyor. Kaşar. Kırk yıllık gelenek.'],
      [N, 'Kaşarı kesiyorsun. On iki parça. Küçük, ince. On iki avuç. Çocuklar teşekkür ediyor, bir koro gibi. Örgülü kız bir şey daha istiyor. “Rıza dede bize bir de fıkra anlatırdı.”'],
      ['riza', 'Fıkrayı yeni sahip anlatır. Kural bu.'],
      [N, 'Bir fıkra bilmiyorsun. Plazada fıkra anlatılmazdı. Sunum yapılırdı. Bir şey uyduruyorsun. Bir tost makinesi ile bir kokoreç ızgarası kavga etmiş. Kim kazanmış? İkisi de yanmış.'],
      [N, 'Çocuklar bir saniye susuyor. Sonra örgülü kız gülmeye başlıyor. Sonra hepsi. Fıkra kötü. Ama gülüyorlar. Belki kötü olduğu için. Karşıdan Tuncay bağırıyor: “Kim kazanmış? Kokoreç kazanmış!”'],
      ['sevgul', 'Tuncay, çocuklara karışma! Senin fıkraların hep küfürlü!'],
      [N, 'Çocuklar dağılıyor. Örgülü kız bir an kalıyor. “Yarın da gelir miyiz?” diyor. Rıza Dayı “her gün” diyor. Kız gidiyor. Rıza Dayı sana bakıyor. “Kaşar gider” diyor. “Ama o çocuklar otuz yıl sonra çocuklarını buraya getirir. Ben öyle büyüttüm bu dükkânı. Bir parça kaşarla.”']],
      next: 'a5' },

    a5: { set: 'kafe', mood: 'gece', on: ['riza', 'sevgul'], lines: [
      [N, 'Akşam sekiz. Kepengi yarıya indiriyorsun. Kasayı sayıyorsun. Bozukluklar, onluklar, yirmilikler, bir tane yüzlük, Sevgül Teyze’nin ödemediği çaylar defterde.'],
      [N, 'Rakam: bin dokuz yüz lira. Masraflar düşülünce? Melis’in tablosuna bakıyorsun. Ekmek, kaşar, gaz, elektrik, Rıza Dayı’nın kepengin önünde içtiği on iki çay. Kâr: yüz yirmi lira. Bütün gün. Yüz yirmi lira.', '!emekli_zam'],
      [N, 'Rakam: iki bin üç yüz lira. Masraflar düşülünce, emekli tostunun yeni fiyatıyla: dört yüz lira. Ama öğleden sonra emekliler gelmedi. Sabah gelen kırk kişi öğleden sonra dörde düştü.', 'emekli_zam'],
      [N, 'Rıza Dayı kepengin altından eğilip içeri giriyor. Bütün gün dışarıda oturdu. Şimdi, kepenk yarı kapalıyken, içeri giriyor. Teknik olarak dükkân kapalı. Doktorun kuralını çiğnemiyor.'],
      [N, 'Tezgâha yaslanıyor. Tost makinesine bakıyor. Kırk yıllık makine. Elini üstüne koyuyor. Hâlâ sıcak.'],
      ['riza', 'Seksen dörtte bu makineyi Almanya’dan getirdim. Dayın orada işçiydi. Bavulunda getirdi. Gümrükte açtırdılar, “bu ne” dediler. “Tost makinesi” dedim. Güldüler. Türkiye’de tost makinesi yoktu o zaman. Ben ilkiydim Feriköy’de.'],
      ['riza', 'İlk gün yüz lira kazandım. O zamanın yüz lirası. Annene bir bilezik aldım. Senin annene. Kız kardeşime. Evlenecekti. Bilezik hâlâ onda. Hiç takmaz. Saklar.'],
      [N, 'Rıza Dayı gülümsüyor. Sonra öksürüyor. Uzun, derin bir öksürük. Göğsüne bastırıyor. Sonra geçiyor. “Bir şey yok” diyor. “Toz.”'],
      [N, 'Sevgül Teyze taburesinden kalkıyor. Fileli çantasını alıyor. Kapıda duruyor. “İyi gündü” diyor. “Rıza’nın ilk günü kadar değil. Ama iyiydi.” Sonra gidiyor.'],
      [N, 'Telefonun titriyor. Annen. Üçüncü arayışı. Açmazsan dördüncü, beşinci gelecek. Annen “o maaşı bırakıp tost mu satacaksın” dediğinden beri her akşam arıyor.']],
      next: 'a6' },

    a6: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annenin evi. Şişli’de, üçüncü kat. Akşam yemeği. Annen her akşam seni yemeğe çağırıyor bu ay. Kontrol için. Masada dolma, pilav, cacık. Bir de annen.'],
      ['anne', 'Anlat. Kaç para kazandın? Kimse gelmedi değil mi? Rıza da ilk yıl kimse gelmedi derdi. Ben bilirim. Ben o dükkânın önünde on beş yaşındayken çay dağıttım.'],
      [N, 'Annen elli altı yaşında. Bir bankada otuz yıl gişe memurluğu yaptı, emekli oldu. Hayatında hiç işten ayrılmadı. Sen ayrıldığın gün iki gün konuşmadı. Üçüncü gün bir tencere dolma getirdi. Dördüncü gün “o maaş” dedi. O gün bugündür her akşam “o maaş.”'],
      ['anne', 'O maaşı bırakıp tost mu satacaksın, dedim. Dedim mi? Dedim. Ama sen dinlemezsin. Babana çekmişsin. O da dinlemezdi.'],
      [N, 'Annen dolma tabağını önüne itiyor. Sonra elini koluna koyuyor. Bilekte bir şey parlıyor. Bir bilezik. Eski, altın, ince. Rıza Dayı’nın seksen dörtte aldığı bilezik. Annen onu hiç takmazdı. Bugün takmış.'],
      [N, 'Annen sana bakıyor. Bir cevap bekliyor. Bugün nasıl geçti? Yüz yirmi lira. Bir zabıta. Bir kokoreççi. Bir emekli tostu. Bir eski dost. Bir öksürük.']],
      ipucu: 'Annen bir soru soruyor ama bileğindeki bilezik başka bir şey söylüyor. Ona ne kadar dürüst olduğun, zor günlerde kimin kapısını çalacağını belirler.',
      choices: [
        { t: '“Yüz yirmi lira anne. Batabilirim. Ama ilk defa sabah kalkmak istedim.”', to: 'a6b', set: 'anne_gercek', guven: { kasa: +1 } },
        { t: '“Çok iyi geçti anne. Herkes geldi. Rıza Dayı gurur duydu.”', to: 'a6b', set: 'anne_tatli' },
        { t: '“Anne, bu bilezik?” Konuyu değiştir.', to: 'a6b', set: 'anne_kapat', guven: { riza: +1 } }] },

    a6b: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen bir süre bir şey söylemiyor. Dolmayı çatalıyla ikiye bölüyor. Sonra dörde. Sonra çatalı bırakıyor.', 'anne_gercek'],
      ['anne', 'Batabilirsin. Evet. Rıza da batacaktı seksen altıda. Ben ona bu bileziği geri vermek istedim, “sat” dedim. Almadı. “Batarsam batarım, senin bileziğin satılmaz” dedi. Batmadı.', 'anne_gercek'],
      ['anne', 'Sen de batarsan, bu bilezik satılır. Duydun mu? Ben satarım. Rıza almaz ama sen alırsın. Çünkü sen annene benzersin, babana değil. Dinlersin.', 'anne_gercek'],
      [N, 'Annen gülümsüyor. Sonra “herkes geldi” diye tekrarlıyor. Sesinde bir şey var. İnanmıyor. Ama inanmak istiyor.', 'anne_tatli'],
      ['anne', 'Herkes geldi. İyi. Sevgül de geldi mi? Sevgül gelmişse iyi. Sevgül gelmediyse kimse gelmemiştir. Neyse. Ye dolmanı. Zayıflamışsın.', 'anne_tatli'],
      [N, 'Annen bileziğe bakıyor. Elini çekiyor, bileziği kolunda çeviriyor. Bir an genç bir kız gibi. On beş yaşında, bir dükkânın önünde çay dağıtan.', 'anne_kapat'],
      ['anne', 'Rıza seksen dörtte aldı. İlk gününün parasıyla. Ben düğünde bile takmadım. “Rıza batarsa satarım” diye sakladım. Bugün taktım. Sen dükkânı açtın diye. Bugün takmak istedim.', 'anne_kapat'],
      [N, 'Telefonun titriyor. Bir mesaj. Bilinmeyen numara değil. Rıza Dayı: “Dükkânın kapısında bir zarf var. Ev sahibi Hikmet bırakmış. Ben açmadım. Sen aç. Kızma ama.”'],
      [N, 'Zarf. Annenle göz göze geliyorsunuz. Annen dolma tabağını kenara itiyor. “Git” diyor. “Git bak. Ben de geliyorum.”']],
      next: 'a7' },

    a7: { set: 'sokak', mood: 'gece', on: ['riza', 'anne'], son: true, lines: [
      [N, 'Gece on. Feriköy. Sokak boş. Tuncay Kokoreç’in kepengi kapalı, hoparlörü sessiz. Bir kedi çöp konteynerinin üstünde. Ve senin kepenginde, yarıya kadar inmiş kepengin altında, bir zarf.'],
      [N, 'Rıza Dayı taburesinde. Gece onda. Evine gitmemiş. Zarfı beklemiş. Annen yanında, kardeşinin yanına oturuyor, koluna giriyor. Bilezik parlıyor, sokak lambasının altında.'],
      [N, 'Zarf beyaz, kalın. Üstünde: “Rıza’nın Yeri, kiracıya.” Açıyorsun. Bir mektup. İmzalı. Hikmet Bey. Ev sahibi.'],
      [N, 'Mektupta yazıyor: “Sayın kiracı. 1998 tarihli kira sözleşmesi, kiracı değişikliği nedeniyle tarafımdan yeniden değerlendirilmiştir. Yeni kira bedeli aylık kırk beş bin liradır. Kabul edilmemesi halinde üç ay içinde tahliye talep edilecektir. Saygılarımla. Hikmet.”'],
      [N, 'Kırk beş bin. Şu anki kira on beş bin. Üç katı. Bugün yüz yirmi lira kazandın.', '!emekli_zam'],
      [N, 'Kırk beş bin. Şu anki kira on beş bin. Üç katı. Bugün dört yüz lira kazandın. Emekli tostuna zam yaparak.', 'emekli_zam'],
      ['riza', 'Hikmet. Yirmi beş yıl bir kere zam istemedi benden. Bir kere. Bayramda baklava getirirdim, “Rıza, sen kalırsan ben rahat ederim” derdi.'],
      ['anne', 'Rıza, bu adam neden şimdi böyle yapıyor? Senin sözleşmen yok mu? Yirmi beş yıllık?'],
      ['riza', 'Var. Bir yerde. Bir avukat yeğenim yazmıştı doksan sekizde. Bir sürü madde. Okumadım hiç. Kim okur? Hikmet’e güvendim.'],
      [N, 'Telefonda Hikmet Bey’in numarası mektubun altında yazılı. Gece onda bir ev sahibini aramak. Ya da yarına kadar beklemek. Kırk beş bin lira. Üç ay.'],
      [N, 'Ve karşı kaldırımda, Tuncay Kokoreç’in kepenginin önünde, bir araba duruyor. Siyah, parlak, yeni. Camında bir logo. Turuncu bir tost dilimi, üstünde beyaz harflerle: “TostLab.” Arabanın içinde biri, karanlıkta, telefonuyla senin dükkânının fotoğrafını çekiyor.']],
      gelecek: 'Hikmet Bey’in kapısını çalıyorsun ama kapıyı başka biri açıyor; dükkânda menü krizi başlıyor ve işe aldığın barista ilk günden bir video çekiyor.' }
  }
};
