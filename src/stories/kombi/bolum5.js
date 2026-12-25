import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 5: "Kar Tatili"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen, gece), sokak (karlı yokuş), apartman (merdiven boşluğu, mum ışığı), ev (sabah).
// KARAKTERLER: yigit, ceren, arda, selin.
// Okunan önceki bayraklar: post_at / post_isimsiz / post_yok, kaan_savun / kaan_kayit / kaan_sus2, yukari_ceren / yukari_komsu / yukari_cek,
//   konser_evet / konser_hayir / konser_ceren, gece_ceren / gece_arda / gece_dost, selin_hayir / selin_zaman / selin_metin, is_roman, dm_sil_ozur.
// Bu bölümün bayrakları:
//   yigit_itiraf / yigit_inkar / yigit_sir       Yiğit'in sorusuna
//   kar_ceren / kar_arda / kar_ucu               kar fırtınası gecesi nerede
//   defter_cesaret / defter_dost / defter_itiraf  Ceren babasının defterinden bahsedince
//   nota_sen / nota_sus / nota_ceren             merdiven boşluğunda Arda'nın yarım parçası
//   selin_kar_ara / selin_kar_sessiz             sabah merdivende Selin'in mesajına (6. bölümde kafede geri döner)
// Akış: apartman/safak (Bülent Abi, tuz, grup mesajları) → sokak (minibüsü itmek) → kafe (salep, bildirim) → ev (Arda'nın dairesi)
//   → apartman/gece (mumlar, konser, kayıp kedi) → ev/safak (menemen) → sokak/safak (kardan adam, Yiğit) → ev (tweet).

export const cast = {};

export const bolum5 = {
  // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g5soguk; görev k5_kar, yan k5_yan. e2 süreli karar (varsayılan nota_sus).
  //   e1a -> g5kizak: yokuşta fırın tepsisiyle kızak; Bülent Abi düdükle, Arda kaymak istiyor, Ceren “Minibüs kimseyi sevmez” -> g5sohbet (sohbet):
  //     Yiğit yazıyor, “ustama bugün söyleyecek misin” -> g5_yigit_soz / g5_yigit_bekle (e1b’de anılır) -> e1d
  //   e2d bölündü: kedi kayıp e2d’de, bulunuşu e2f’de. Arada g5ara (ara): karanlık merdivende Paşa’nın izi -> g5_pasa_iz / g5_pasa_yok (e2f’de)
  start: 'g5soguk',
  onceki: [
    ['Sabah her şeyi yazdın. IsıPlus’ın adıyla, rakorla, Kaan Bey’le. Üç milyon görüntülenme.', 'post_at'],
    ['Sabah isim vermeden yazdın: “Bir yetkili servis, bir usta, bir gece.”', 'post_isimsiz'],
    ['Sabah hiçbir şey yazmadın. Bu Ceren’in hikâyesiydi.', 'post_yok'],
    ['Kaan Bey konuşurken kaydı başlattın.', 'kaan_kayit'],
    ['Gaz gecesi ana vanayı ışığa dokunmadan sen kapattın.', 'g4_vana'],
    ['Akşam Yiğit kapına geldi. Elinde iki boyoz: “KiraciGunlugu sen misin?”']],
  gorevler: [
    { id: 'k5_kar', ad: 'Kar tatili', alt: 'İstanbul bir metre kar altında. Bir sır, bir minibüs, bir çello ve bir kayıp kedi.',
      adimlar: [{ id: 'yigit', ad: 'Yiğit’e doğruyu söyle' }, { id: 'soz', ad: 'Yiğit’e bir gün ver' }, { id: 'defter', ad: 'Ceren’in defterine eşlik et' }, { id: 'nota', ad: 'Arda’nın yarım notasını tamamla' }, { id: 'pasa', ad: 'Paşa’nın izini sür' }], gerek: 3,
      odul: { set: 'k5_kar', guven: { yigit: +1 }, not: 'Yiğit minibüsün buğulu camına parmağıyla bir rakor çizecek. Yanına: “Yarım tur değil.”' } },
    { id: 'k5_yan', ad: 'Bir gece, iki daire', yan: true, alt: 'Kar fırtınası. Kimin evinde kalınacak, kimin kombisi çalışacak?',
      adimlar: [{ id: 'selin', ad: 'Selin’i merdivende ara' }, { id: 'kar', ad: 'Ceren’e bir sıcak yer aç' }], gerek: 1,
      odul: { not: 'Selin bir saat sonra yazacak: “Ben de karda kaldım. Ofiste. Kombisiz.”' } }],
  nodes: {
    g5soguk: { set: 'apartman', mood: 'gece', soguk: true, lines: [
      [N, 'Beş kat, her sahanlıkta bir mum. Komşular basamaklarda, battaniyelerle.'],
      [N, 'Üçüncü katta bir çello. Altı aydır her gece aynı notada duran bir parça. Yine yaklaşıyor.'],
      [N, 'Yay tellerin üstünde, havada. Sessizlik. Beş kat sessizlik.'],
      [N, 'Bu sessizlikten önce bir çırak bir kapıda “Sen misin?” diye soracak. Gece, kar yağarken.']],
      next: 'e0' },

    e0: { set: 'ev', mood: 'gece', bolum: 'Bölüm 5 · Kar Tatili', on: ['yigit'], lines: [
      [N, 'Yiğit karşında. Bir boyoz poşeti, bir soru. “Sen misin?” On dokuz yaşında bir çırak, ustasının en büyük düşmanını bir boyozla bulmuş.'],
      [N, 'Yiğit’in gözleri doluyor. Kızgınlık değil. Bir şaşkınlık. Bir hayranlık ve bir kırgınlık aynı anda. İki yıldır takip ettiği hesap, ustasını üç milyon kişiye güldüren hesap, ustasının kombisini tamir ettirdiği kişi. Kahve ikram eden, fener tutan ya da tutmayan kişi.'],
      [N, 'Yiğit gece mesaj atmıştı. O hesaba. “Lütfen silin.” O hesap ya sildi ya silmedi. Ya cevap verdi ya vermedi. Şimdi Yiğit o hesabın yüzüne bakıyor.', '!dm_sil_ozur'],
      [N, 'Yiğit gece mesaj atmıştı. O hesaba. O hesap sildi, cevap yazdı: “Ustana özür dile, ya da dileme, ben bir gün dilerim.” Şimdi Yiğit o hesabın yüzüne bakıyor. O “bir gün” bugün mü?', 'dm_sil_ozur'],
      [N, 'Bir cevap. Evet ya da hayır. Ya da bir üçüncü şey.']],
      ipucu: 'Yiğit bir soru sordu. Cevabın, gerçeğin Ceren’e kimin ağzından ve ne zaman ulaşacağını belirler.',
      choices: [
        { t: '“Evet. Benim. Ustana kendim söyleyeceğim. Ama önce sana söylemem lazımdı.”', to: 'e0b', set: 'yigit_itiraf', guven: { yigit: +2 }, adim: 'k5_kar.yigit' },
        { t: '“Hayır. Ben de takip ediyorum, o kadar. Cümleyi Ceren’den duyup kendi tweet’ime koymuş olabilirim...”', to: 'e0b', set: 'yigit_inkar', guven: { yigit: -2 } },
        { t: '“Evet. Ama Ceren’e söyleme. Bana bir hafta ver. Kendim söyleyeceğim. Söz.”', to: 'e0b', set: 'yigit_sir', guven: { yigit: +1 } }] },

    e0b: { set: 'ev', mood: 'gece', on: ['yigit'], lines: [
      [N, 'Yiğit oturuyor. Kanepenin kenarına. Boyoz poşeti dizinde. Bir süre bir şey söylemiyor. Sonra boyozun birini çıkarıp ısırıyor. Çiğniyor. Uzun uzun.', 'yigit_itiraf'],
      ['yigit', 'Ben seni severim. Hesabını da severdim. İkisi aynı kişiymiş. Ustamı da severim. Şimdi kimi seveceğim bilmiyorum. Hepsini mi? Olur mu?', 'yigit_itiraf'],
      ['yigit', 'Ustama sen söyle. Ben söylemem. Ama çabuk söyle. Ustam yalandan kombi gazından daha çok nefret eder. Babası da öyleymiş.', 'yigit_itiraf'],
      [N, 'Yiğit sana bakıyor. Uzun uzun. Sonra laptopa. Sonra telefonuna. Bir şey diyecek, demiyor. Boyoz poşetini masaya bırakıyor.', 'yigit_inkar'],
      ['yigit', 'Tamam. Sen bilirsin. Ben bir çırağım, ne anlarım. Ama ustam derdi ki “kombi yalan söylemez, sadece arıza verir.” İnsanlar yalan söyler. Arıza vermez. Sonra birden patlar.', 'yigit_inkar'],
      [N, 'Yiğit kapıdan çıkıyor. Merdivende bir an duruyor. Dönmüyor. İniyor. Ayak sesleri. Sonra bir kapı. Gitti. Bir şey biliyor ve bir şey sakladı. Ama ne kadar dayanır, bilmiyorsun.', 'yigit_inkar'],
      [N, 'Yiğit bir an düşünüyor. Sonra başını sallıyor. Elini uzatıyor. Serçe parmağını kaldırıyor. Çocuk gibi. Serçe parmak sözü. Tutuyorsun.', 'yigit_sir'],
      ['yigit', 'Bir hafta. Bir gün fazla değil. Ustam benim ustam. Ona yalan söylersem kendime söylerim. Bir hafta sonra sen söylemezsen ben söylerim.', 'yigit_sir'],
      [N, 'Sabah. Pencereden bakıyorsun. İstanbul bembeyaz. Bir metre kar. Yokuşta arabalar gömülmüş. Belediye uyarı yayınlamış: “Zorunlu olmadıkça dışarı çıkmayın.” Okullar tatil. Köprüler kapalı. Süreyya Operası’nın sitesinde bir duyuru: “Bu akşamki oda müziği konseri ertelenmiştir.”'],
      [N, 'Arda’nın konseri. İlk solosu. Ertelendi. Tavandan çello sesi gelmiyor bu sabah.'],
      [N, 'Ve yokuşun aşağısında, karın içinde, yarısı gömülmüş eski, beyaz bir minibüs. Kapısında kırmızı harfler. Kapısı açık. Biri içinde, motoru çalıştırmaya çalışıyor. Motor öksürüyor, ölüyor.']],
      next: 'e0c' },

    e0c: { set: 'apartman', mood: 'safak', on: ['bulent'], tepki: [{ satir: 3, secenekler: [{ t: 'Kim yağdırdı abi?', y: 1, ifade: 'saskin', cevap: 'Bilen bilir. Sen sorma.' }, { t: '(tuzu al)', y: 0 }, { t: 'Abi, sabah sabah...', y: -1, cevap: 'Uyuyun siz. Uyuyun.' }] }], lines: [
      [N, 'Sabah dokuz. Merdiven boşluğu buz gibi. Nefesin buhar oluyor.'],
      [N, 'Sahanlıkta Bülent Abi. Üst üste iki bere. Elinde bir çuval tuz. Her kapının önüne bir avuç serpiyor.'],
      ['bulent', 'Tuz! Bir avuç herkese! Belediye vermez, ben veririm.'],
      ['bulent', 'Bu kar doğal değil. Bir metre kar mı yağar İstanbul’a? Yağdırdılar. Kombiler gece gündüz çalışsın diye. Faturalara bakın, görürsünüz.'],
      [N, 'Bülent Abi bir avuç tuzu senin paspasına serpiyor. Sonra bir avuç daha. “Sana iki” diyor. “Sen yalnız yaşıyorsun.”'],
      [N, 'Telefonun titriyor. Apartmanın grubu. “Tavşan Apartmanı Sakinleri.” Sabahtan kırk mesaj.'],
      [N, 'İki numaradaki teyze yazıyor: “Kombim bip bip diyor, usta numarası olan var mı?”'],
      [N, 'Bülent Abi yazıyor, iki adım ötende, sesli okuyarak: “Ceren Usta’nın numarasını gruba yazmayın. Dinliyorlar.”'],
      [N, 'Sonra başka bir mesaj. Grup değil. Selin’den bir mesaj: “Uyandın mı? IsıPlus öğlene kadar cevap istiyor. Bir kere ara. Bir kere.”'],
      [N, 'Ekranın üstünde Selin’in adı. Altında üç nokta. Yazıyor. Siliyor. Yine yazıyor.']],
      ipucu: 'Selin bir cevap bekliyor ve sen karın içinde bir minibüs görüyorsun. Şimdi aramak bir şeyi durdurabilir de, hızlandırabilir de.',
      choices: [
        { t: 'Selin’i ara. Şimdi, merdivende.', to: 'e0d', set: 'selin_kar_ara', guven: { selin: +1 }, adim: 'k5_yan.selin' },
        { t: '“Karda kaldık, sonra konuşalım” yaz. Telefonu cebe at.', to: 'e0d', set: 'selin_kar_sessiz', guven: { selin: -1 } }] },

    e0d: { set: 'apartman', mood: 'safak', on: ['bulent'], lines: [
      [N, 'Selin ilk çalışta açıyor. Arkada bir ofis sesi. Klavyeler. Bir kahve makinesi.', 'selin_kar_ara'],
      [N, '“Anlaşmayı istemiyorum” diyorsun. “Metni değiştirmedikçe hiç istemiyorum.” Selin bir süre susuyor. Sonra çok sakin bir sesle: “Tamam. Sen düşün. Ben hallederim.” Telefon kapanıyor.', 'selin_kar_ara'],
      [N, '“Ben hallederim.” Selin bu cümleyi iki yılda üç kere kurdu. Üçünde de bir şeyi gerçekten halletti.', 'selin_kar_ara'],
      [N, 'Mesajı yazıyorsun: “Karda kaldık, sonra konuşalım.” Gönderiyorsun. İki mavi tik. Hemen.', 'selin_kar_sessiz'],
      [N, 'Selin’in cevabı bir saniyede geliyor. Tek kelime: “Peki.” Selin hiç tek kelime yazmaz. Selin üç paragraf yazar, iki emoji koyar.', 'selin_kar_sessiz'],
      [N, 'Bülent Abi pencereden yokuşa bakıyor. Çuvalı bırakıyor.'],
      ['bulent', 'Bak bak. Ceren Usta’nın minibüsü. Gömülmüş. Kıza bir kürek lazım, bir de bir akıl. Bende ikisi de var ama dizim yok.'],
      [N, 'Bülent Abi sana bir avuç tuz daha veriyor. Cebine. “Yolda lazım olur” diyor. Ne işe yarayacağını söylemiyor.']],
      next: 'e1' },
    e1: { set: 'sokak', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Montunu, bereni giyip yokuşu iniyorsun. Diz boyu kar. Her adımda bir kere düşüyorsun. Minibüse vardığında Ceren direksiyona alnını dayamış. Seni görünce doğruluyor.'],
      ['ceren', 'Sabah altıda çıktım. Bir müşteri aradı, Tophane’de, yaşlı bir teyze, kombisi durmuş, ısıtıcısı yok. Yarı yolda motor öldü. Telefonum bitti. Şarj aleti dükkânda. Bir saattir burada oturuyorum.'],
      [N, 'Ceren’in dudakları morarmış. Elleri titriyor. Minibüsün içi dışarısı kadar soğuk. Bir saattir. Eksi beş derece.'],
      [N, 'Tophane’deki teyze. Ceren’in telefonundan arıyorsun. Teyzenin oğlu açıyor. Annesini kendi evine almış, sabah. Kombiyi kar kalkınca bakarız. Ceren telefonu kapatırken gözlerini kapatıyor. Rahatlıyor.'],
      [N, 'Yokuşun yukarısından Arda geliyor. Bir küreği var, nereden bulduysa. Kar küreyerek iniyor. Bir çellist bir kürekle. Minibüsün yanına geliyor, nefes nefese.'],
      ['arda', 'Konser ertelendi. Ben de bütün sabah oturup kar seyrettim. Sonra pencereden sizi gördüm. Ceren, minibüs bu karda kalkmaz. Akşama kadar yollar kapalı. Bende yer var. Piyanonun yanında bir kanepe. Ya da...'],
      [N, 'Arda sana bakıyor. Ceren de sana bakıyor. Bir kar fırtınası, bir gece, iki daire.']],
      ipucu: 'Bir kar gecesi. Ceren’in nerede kalacağı, bu gecenin kimin gecesi olacağını belirler.',
      choices: [
        { t: '“Ceren bende kalsın. Kombim onun eseri, bari ısınsın.”', to: 'e1a', set: 'kar_ceren', guven: { ceren: +1 }, adim: 'k5_yan.kar' },
        { t: '“Arda’nın piyanosunun yanı daha rahat. Ben de gelirim çorbaya.”', to: 'e1a', set: 'kar_arda', guven: { arda: +1 } },
        { t: '“Üçümüz Arda’da. Piyano, çello, bir usta. Kar tatili.”', to: 'e1a', set: 'kar_ucu', guven: { ceren: +1, arda: +1 }, adim: 'k5_yan.kar' }] },

    e1a: { set: 'sokak', mood: 'safak', on: ['ceren', 'arda'], tepki: [{ satir: 4, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme! Sen de it!' }, { t: '(küreği tut)', y: 0 }, { t: 'İtelim artık.', y: -1, cevap: 'İtiyorum zaten!' }] }], lines: [
      [N, 'Önce minibüsü kurtarmak lazım. Yolun ortasında. Bir belediye otobüsü gelse geçemez.'],
      [N, 'Arda kürekle tekerleklerin önünü açıyor. Sen bagaja omuz veriyorsun. Ceren direksiyonda, kapı açık, bir ayağı karda.'],
      [N, 'Bülent Abi’nin tuzu. Cebinden çıkarıp tekerleklerin önüne serpiyorsun. Ceren aynadan görüyor. Kaşları kalkıyor.'],
      [N, 'Üç deyince. Bir, iki, üç. Motor bağırıyor. Tekerlek dönüyor. Minibüs bir karış gidiyor. Arda yüzüstü kara kapaklanıyor.'],
      ['ceren', 'Çellist düştü! Elleri, elleri iyi mi? Konserin var senin!'],
      [N, 'Arda kardan kalkıyor. Yüzü bembeyaz. Kaşlarında kar. Ellerini havaya kaldırıyor, on parmak. “Sağlam” diyor. Ceren gülüyor. Bu sabah ilk defa.'],
      [N, 'Yokuştan üç çocuk iniyor. Altlarında birer fırın tepsisi. Kızak yapmışlar. Minibüsün yanından vınlayarak geçiyorlar.'],
      [N, 'Minibüs kaldırımın kenarına yanaşıyor. Motor ölüyor. Ama yol açıldı. Ceren direksiyona bir kere vuruyor. Sevgiyle. “Babamın” diyor. “Benden yaşlı.”']],
      next: 'g5kizak' },

    // Yokuşta kızak: ortasından başlayan üçlü bir konuşma.
    g5kizak: { set: 'sokak', mood: 'safak', on: ['bulent', 'arda', 'ceren'], lines: [
      [N, 'Minibüs kurtuldu. Yokuşun başında Bülent Abi beliriyor, elinde boş tuz çuvalı, ağzında bir düdük. Düdük nereden çıktı, kimse bilmiyor.'],
      ['bulent', 'Çocuklar! Fırın tepsisiyle kayılmaz! O tepsi Fırıncı Hasan’ın!'],
      ['arda', 'Bülent Abi, ben de bir kere kaysam?'],
      ['bulent', 'Sen çellistsin. Elin kırılırsa konser biter.'],
      ['arda', 'Konser zaten ertelendi. Elim boşta.'],
      ['ceren', 'Arda, kayarsan minibüse çarparsın. Minibüs daha yeni kurtuldu.'],
      ['arda', 'Minibüs beni sever.'],
      ['ceren', 'Minibüs kimseyi sevmez. Bana bile katlanıyor sadece.'],
      [N, 'Arda bir çocuğun tepsisini ödünç alıp oturuyor, iki metre kayıyor, duruyor. Kar fazla. Çocuklar gülmekten kardan adama devriliyor.'],
      ['bulent', 'Tutanağa geçiyorum. Çellist, tepsi, iki metre.'],
      [N, 'Ceren sana dönüp gözlerini deviriyor. Ama dudağının kenarı kalkık. “Salep” diyor dudaklarıyla. Kahveci açık.']],
      tepki: [{ satir: 6, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Bir minibüsün de kalbi vardır.' }, { t: '(tepsiyi tut)', y: 0 }, { t: 'Arda, otur artık.', y: -1, cevap: 'Oturacağım. Tepsiye.' }] }],
      next: 'g5sohbet' },

    // Mini oyun (sohbet): kahveciye yürürken Yiğit yazıyor.
    g5sohbet: { set: 'sokak', mood: 'safak', lines: [
      [N, 'Kahveciye yürürken telefonun titriyor. Yiğit. Dün gece kapında sorduğu soru hâlâ ekranın bir yerinde.']],
      ipucu: 'Yiğit ustasını senden çok sever. Ona bir gün söylemek, Ceren’e söylemenin yarısıdır.',
      oyun: { tur: 'sohbet', kim: 'yigit', soru: 'Yiğit yazıyor. Cevap ver.', akis: [
        ['yigit', 'ustam telefonu açmıyor. yanında mı'],
        ['yigit', 'dün gece sorduğumu sormadım say. ama sordum'],
        { secenek: [
          { t: 'Yanımda. Minibüsü kurtardık. İyi.', y: 1, cevap: [['yigit', 'iyi. ustam iyiyse ben de iyiyim']] },
          { t: 'Sordun, biliyorum. Unutmadım.', y: 0, cevap: [['yigit', 'unutma zaten. ben de unutmuyorum']] },
          { t: 'Yiğit, şimdi değil.', y: -1, cevap: [['yigit', 'hep şimdi değil. ustamın babası da hep şimdi değil demiş']] }] },
        ['yigit', 'ustama bugün söyleyecek misin'],
        { secenek: [
          { t: 'Bugün söyleyeceğim. Karda.', y: 1, sonuc: 'soz', cevap: [['yigit', 'tamam. ben yokum o zaman. kar tatili']] },
          { t: 'Bir hafta ver Yiğit.', y: -1, sonuc: 'bekle', cevap: [['yigit', 'bir hafta. tamam. ustama yalan söylemem ama susarım']] }] }],
        sonucMetni: { soz: 'Yiğit bir kardan adam fotoğrafı atıyor. Kardan adamın elinde bir boru anahtarı.', bekle: 'Yiğit çevrimdışı. Bir hafta. Saymaya başladı bile.' } },
      choices: [
        { t: 'Yiğit’e bugün söyleyeceğine söz verdin.', to: 'g5sohbet_iyi', sonuc: 'soz', set: 'g5_yigit_soz', adim: 'k5_kar.soz' },
        { t: 'Yiğit’ten bir hafta istedin.', to: 'g5sohbet_kotu', set: 'g5_yigit_bekle' }] },

    g5sohbet_iyi: { set: 'sokak', mood: 'safak', on: ['ceren'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Ceren önde yürüyor, kar yüzüne vuruyor, dönüp bakıyor.'],
      ['ceren', 'Kim o? Yiğit mi? Yine bana bir şey söylememeye mi çalışıyor? Ondan belli olur.']],
      next: 'e1d' },

    g5sohbet_kotu: { set: 'sokak', mood: 'safak', on: ['ceren'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Bir hafta. Ceren önde, karın içinde, ayak izlerin onunkilerin içine düşüyor.'],
      ['ceren', 'Ne oldu? Yüzün kar gibi oldu.']],
      next: 'e1d' },
    e1d: { set: 'kafe', mood: 'safak', on: ['ceren', 'arda'], lines: [
      [N, 'Köşedeki kahveci açık. Elektrik var ama makine soğuk. Kahveci tüpün üstünde süt kaynatıyor. Bir tencere salep.'],
      [N, 'Camlar buğulu. Bir çocuk buğuya parmağıyla bir kardan adam çizmiş. Kardan adamın elinde bir kombi var. Nedense.'],
      [N, 'Üç salep geliyor. Tarçın, bol. Ceren iki eliyle bardağa sarılıyor. Parmakları yavaş yavaş pembeleşiyor.'],
      ['ceren', 'Telefonun ver. Yiğit’i arayayım. Benimki ölü. Çocuk beni ölü sanar, ağlar.'],
      [N, 'Telefonunu uzatıyorsun. Ceren numarayı tuşluyor. Tam o anda ekranın üstüne bir bildirim düşüyor.'],
      [N, 'Uygulamanın bildirimi: “@KiraciGunlugu · Bu gece 3.124 yeni takipçi.” Ceren’in başparmağının iki santim üstünde.'],
      [N, 'Ceren bildirime bakmıyor. Yiğit’e bakıyor sanki, ekrandaki adına. “Alo, benim. Ölmedim. Minibüs öldü.” Bildirim kendiliğinden kayboluyor.'],
      [N, 'Arda sana bakıyor. Bir saniye. Senin yüzüne. Salebini karıştırıyor, ağır ağır. Bir şey sormuyor.'],
      [N, 'Ceren telefonu geri veriyor. Kapatırken ekrana bir an bakıyor. “Duvar kâğıdın kombi mi?” diyor. “Hasta mısın sen?” Değil. Bir martı. Rahatlıyorsun.'],
      [N, 'Kahveci tepsiyle geliyor. Bir tabak kurabiye bırakıyor. “İkram” diyor. “Kar günü para alınmaz. Babam da almazdı.” Ceren kahveciye bakıyor. “Babalar” diyor. “Hepsi aynı lafı etmiş.”'],
      [N, 'Kahveci televizyonu açıyor. Haber: “Kar bu gece de sürecek. Elektrik kesintileri bekleniyor.” Arda salebini bitiriyor. “Bende mum var” diyor. “Bir kutu. Nedenini sormayın.”']],
      next: 'e1b' },
    e1b: { set: 'ev', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Ceren sana bakıyor. Bir an. Sonra alet çantasını alıyor. “Kombine bakarım bu arada” diyor. “Boşuna kalmayayım.” Arda bir an duraksıyor. Sonra küreğini omzuna alıyor. “Çorba yaparım” diyor. “Akşam getiririm. İkinize.”', 'kar_ceren'],
      [N, 'Ceren Arda’nın dairesine çıkıyor. Sen de. Arda’nın salonu notalarla, kitaplarla, bir piyanoyla dolu. Ceren piyanonun yanındaki kanepeye çöküyor. Battaniyeye sarılıyor. Arda çorba ısıtıyor. Sen pencerede, karı izliyorsun.', 'kar_arda'],
      [N, 'Üçünüz Arda’nın dairesine çıkıyorsunuz. Arda çorbayı ısıtıyor. Ceren piyanonun yanındaki kanepeye, sen yere, Arda piyanonun taburesine. Kar pencereye vuruyor. Arda bir şey çalıyor, yavaş. Ceren gözlerini kapatıyor.', 'kar_ucu'],
      [N, 'Akşam. Kar devam ediyor. İstanbul’da elektrikler gidip geliyor. Ceren tulumunu çıkarmış. Altında eski bir kazak, babasının, belli, kolları uzun. Ellerini kollarının içine çekmiş.'],
      [N, 'Ceren bir şeyden bahsediyor. Kimseye değil, kara. Babasından.'],
      ['ceren', 'Babamın bir defteri var. Kırk yıl tuttu. Her kombiyi yazdı. Adres, marka, arıza, ne yaptığı. Bir de bazı sayfalarda kırmızı kalemle notlar. Okumadım hiç. Öldükten sonra açamadım. Dükkânda, çekmecede.'],
      ['ceren', 'Bir kere açtım, ilk sayfayı. Bir not vardı, kırmızı. “IsıPlus. Kaan. Sağlam kombi. ‘Bitti’ dediler. Sattılar.” Kapattım. Bir daha açmadım. Babam bunu neden yazdı? Ne yapacaktı?'],
      [N, 'Ceren ellerini kazağın kollarından çıkarıyor. Bakıyor. Nasırlar. Yağ izleri. Babasının elleri gibi.'],
      ['ceren', 'Bazen düşünüyorum, defteri okursam bir şey yapmak zorunda kalacağım. Babamın yarım bıraktığı bir şey. Ben de bir dükkân batırmışken.'],
      [N, 'Yiğit’e verdiğin söz aklında: bugün. Karda. Kar dinmeden.', 'g5_yigit_soz'],
      [N, 'Yiğit’ten bir hafta istemiştin. Bir hafta, bir metre kar kadar uzun.', 'g5_yigit_bekle']],
      ipucu: 'Ceren bir defterden bahsetti. Ona nasıl bir şey söylediğin, defterin açılıp açılmayacağını ve gecenin nasıl biteceğini belirler.',
      choices: [
        { t: '“Defteri birlikte okuyalım. Yarın, kar kalkınca. Ben yanında olurum.”', to: 'e1c', set: 'defter_cesaret', guven: { ceren: +2 }, adim: 'k5_kar.defter' },
        { t: '“Dükkânı batırmadın. Babanın dükkânı hâlâ açık. Sen açık tutuyorsun.”', to: 'e1c', set: 'defter_dost', guven: { ceren: +1 } },
        { t: '“Ceren, ben de sana bir şey söylemeliyim. Sekiz ay önce...”', to: 'e1c', set: 'defter_itiraf' }] },

    e1c: { set: 'ev', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Ceren sana bakıyor. Uzun uzun. Sonra başını sallıyor, yavaşça. “Birlikte” diyor. “Tamam. Birlikte.” Elini uzatıyor, sen tutuyorsun. Eli sıcak artık. Kombin ya da çorba ya da başka bir şey.', 'defter_cesaret'],
      [N, 'Ceren bir an bir şey söylemiyor. Sonra gülüyor, gözleri ıslak. “Açık tutuyorum” diye tekrarlıyor. “Dört metrekarelik bir dükkân. Bir minibüs. Bir çırak. Açık tutuyorum.” Başını omzuna koyuyor. Bir an. Sonra kaldırıyor, utanarak.', 'defter_dost'],
      [N, '“Sekiz ay önce” diyorsun. Ceren başını kaldırıyor. Bekliyor. Ve tam o anda bütün ışıklar sönüyor. Elektrik kesildi. Bütün Cihangir. Zifiri karanlık.', 'defter_itiraf'],
      [N, 'Ceren’in sesi karanlıkta: “Sekiz ay önce ne?” Ama Arda mutfaktan bağırıyor, bir şey düşürmüş, çorba tenceresi. Bir gürültü. Bir küfür. Bir kahkaha. Ceren gülmeye başlıyor. Cümlen karanlıkta kalıyor.', 'defter_itiraf'],
      [N, 'Elektrik kesildi. Bütün Cihangir karanlık. Kar ışığı pencerelerden, mavi, soluk. Kombiler durdu. Elektrikle çalışıyorlar, gaz olsa da. Ev yavaş yavaş soğuyacak.', '!defter_itiraf'],
      [N, 'Merdiven boşluğundan sesler. Kapılar açılıyor. Komşular, fenerler. Bülent Abi’nin sesi: “Elektrik şirketi! Doğalgaz şirketiyle işbirliği yaptılar!” Biri gülüyor. Birileri merdivene çıkmış, karanlıkta, birbirini arıyor.'],
      [N, 'Arda mumlarla geliyor. Bir kutu mum, nereden bulduysa. Bir de çello. “Merdiven boşluğunda çalayım mı?” diyor. “Konser iptal oldu ya. Bütün apartman dinlesin. Akustik iyi. Mermer.”']],
      next: 'e1e' },

    e1e: { set: 'apartman', mood: 'gece', on: ['ceren', 'arda'], lines: [
      [N, 'Mumları sen dağıtıyorsun. Her sahanlığa bir tane. Ceren arkandan geliyor, bir çakmakla.'],
      [N, 'Birinci kat. İki numaranın teyzesi kapıda, takma dişleri bir bardakta. “Oğlum, kızım, kim olursan” diyor. “Bir mum da bana.”'],
      [N, 'İkinci kat. Bir çocuk kapı aralığından bakıyor. Elinde bir tablet, şarjı yüzde dört. Mumu görünce tableti unutuyor.'],
      [N, 'Ceren her kapının önünde bir saniye duruyor. Dinliyor. Kombileri. Hepsi sessiz.'],
      ['ceren', 'Bu binada on iki kombi var. Dördünü babam taktı. Şu kapıdaki, şu, bir de en üstteki. Bir de seninki. Seninki en inatçısı.'],
      [N, 'Arda yukarıdan çelloyu indiriyor. Merdivende, iki eliyle, bir çocuğu taşır gibi. Bir basamak. Bir nefes. Bir basamak.'],
      ['arda', 'Kimse itiraz etmesin. Bir kere çalacağım. Bitirebilirsem bitiririm.'],
      [N, 'Merdiven boşluğunda kapılar birer birer açılıyor. Battaniyeler, termoslar, bir tabak kurabiye. Bir apartman, ilk defa, aynı yere bakıyor.']],
      next: 'e2' },
    e2: { set: 'apartman', mood: 'gece', on: ['arda', 'ceren', 'bulent'], sure: 10, lines: [
      [N, 'Merdiven boşluğu. Her sahanlıkta bir mum. On iki daire, kapılar açık, komşular basamaklarda, battaniyelere sarılmış. İki numaradaki teyze, dişleri yerinde. Bülent Abi kedisiyle. Çocuklar. Kar ışığı pencerelerden.'],
      [N, 'Arda üçüncü katın sahanlığında, senin kapının önünde, bir sandalyede. Çello dizlerinin arasında. Mumun ışığı yüzünde. Bir an gözlerini kapatıyor. Sonra yayı tellere koyuyor.'],
      [N, 'Aynı parça. Altı aydır her gece duyduğun parça. Ama merdiven boşluğunda, mermerde, beş kat yankılanınca başka. Daha büyük. Daha yalnız. Komşular susuyor. Bülent Abi’nin kedisi bile.'],
      [N, 'Parça ilerliyor. O notaya yaklaşıyor. Biliyorsun. Altı aydır o notada duruyor. Arda’nın yüzü geriliyor. Yay yavaşlıyor. O nota. Ve duruyor.'],
      [N, 'Sessizlik. Beş kat. Bir mum titriyor. Arda gözlerini açmıyor. Yayı tellerin üstünde, havada. Sonrasını bilmiyor. Bestecisi yazmamış ya da kaybolmuş.'],
      [N, 'Kimse bir şey söylemiyor. Ceren yanında, basamakta. Sana bakıyor. Arda’ya bakıyor. Sonra elindeki anahtara, cebinden çıkarmış, nedense.']],
      ipucu: 'Bir parça yarıda kaldı ve bütün apartman bekliyor. Sessizliği doldurmak bir cesaret, beklemek bir saygı.',
      choices: [
        { t: 'Bir nota mırıldan. Hiç bilmediğin, uydurduğun bir nota. Sonrası gibi.', to: 'e2b', set: 'nota_sen', guven: { arda: +2 }, adim: 'k5_kar.nota' },
        { t: 'Sus. Bekle. Sessizlik de bir son olabilir.', to: 'e2b', set: 'nota_sus', guven: { arda: +1 }, varsayilan: true },
        { t: 'Ceren’in elindeki anahtara bak. “Bir ritim?” diye fısılda.', to: 'e2b', set: 'nota_ceren', guven: { ceren: +1, arda: +1 }, adim: 'k5_kar.nota' }] },

    e2b: { set: 'apartman', mood: 'gece', on: ['arda', 'ceren'], lines: [
      [N, 'Mırıldanıyorsun. Bir nota. Sonra bir tane daha. Hiç bilmiyorsun. Uyduruyorsun. Sesin titrek, mermer onu büyütüyor. Arda gözlerini açıyor. Sana bakıyor. Yay hareket ediyor. Senin notanı çalıyor. Sonra bir sonrakini, kendisi. Parça devam ediyor.', 'nota_sen'],
      [N, 'Arda bir dakika daha çalıyor. Bilinmeyen bir sonla. Bitiriyor. Merdiven boşluğu alkışla yıkılıyor. Bülent Abi “bravo” diye bağırıyor. Arda sana bakıyor. Gözleri ıslak. “Sonrasını sen yazdın” diyor. “Altı aydır bekliyordum. Meğer sen yazacakmışsın.”', 'nota_sen'],
      [N, 'Susuyorsun. Herkes susuyor. Bir dakika. İki. Arda yayı indiriyor. Gözlerini açıyor. Sessizliğe bakıyor. Sonra gülümsüyor. “Belki sonu bu” diyor. “Sessizlik.” Merdiven boşluğu bir an daha sessiz kalıyor. Sonra alkış. Yavaş, sonra hızlı.', 'nota_sus'],
      [N, 'Fısıldıyorsun. Ceren bir an anlamıyor. Sonra anlıyor. Anahtarı merdivenin demir korkuluğuna vuruyor. Tın. Bir kere. İki kere. Bir ritim. Arda gözlerini açıyor. Yay hareket ediyor. Bir anahtarın ritmine bir çello. Parça başka bir yere gidiyor. Bir usta ve bir çellist.', 'nota_ceren'],
      [N, 'Bitiyor. Alkış. Ceren kızarıyor, anahtarı cebine sokuyor. Arda kahkahayı basıyor. “Bir kombi anahtarı!” diyor. “Bunu bir besteye koyacağım. ‘Ustaya Süit.’” Ceren gülüyor. Sen gülüyorsun.', 'nota_ceren'],
      [N, 'Arda yayı kutusuna koyarken sana bir kâğıt uzatıyor. Nota kâğıdı. Son ölçünün yanına kurşunkalemle yazılmış tek kelime: “Sonrası?”']],
      next: 'e2d' },

    e2d: { set: 'apartman', mood: 'gece', on: ['bulent', 'ceren'], lines: [
      [N, 'Alkış dinince bir çığlık. Bülent Abi. “Paşa! Paşa nerede?” Kedisi. Karanlıkta kaçmış.'],
      [N, 'On iki daire, on iki fener. Herkes Paşa’yı arıyor. Çatı kapısı. Kömürlük. İki numaranın ayakkabılığı.'],
      ['bulent', 'Kaçırdılar! Biliyordum! Önce elektrik, sonra kedi!'],
      ], next: 'g5ara' },

    // Mini oyun (ara): karanlık merdivende Paşa’nın izi.
    g5ara: { set: 'apartman', mood: 'gece', on: ['bulent'], lines: [
      [N, 'Fenerini merdivene tutuyorsun. Bir kedi karanlıkta nereye gider? Elektrik yok, kombiler sustu. Bina soğuyor.']],
      ipucu: 'Soğuk bir binada kedi sıcağın kaldığı son yeri bulur. Tüy de hep o yöne dökülür.',
      oyun: { tur: 'ara', soru: 'Karanlık merdivende Paşa’nın izini sür.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'hali', ad: 'Halı', t: 'Halıda gri kedi tüyleri. Bir iz gibi, aşağıya değil, üçüncü katın sahanlığına doğru.' },
          { yer: 'kalorifer', ad: 'Kalorifer', t: 'Kaloriferi yokluyorsun. Buz gibi. Paşa sıcak yer sever. Burası değil. Az önce sıcak olan neresiydi?' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Pervazda kar. Pati izi yok. Paşa dışarı çıkmamış. Çıkacak kadar deli değil.' },
          { yer: 'vazo', ad: 'Pervazdaki vazo', bos: true, t: 'Vazonun içine bakıyorsun. Kedi sığmaz. Bakıyorsun yine de.' },
          { yer: 'telefon', ad: 'Yerdeki telefon', bos: true, t: 'Yerde birinin telefonu, feneri açık, tavana bakıyor. Tavanda kedi yok.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Işık zincirini çekiyorsun. Elektrik yok. Biliyorsun. Çekiyorsun yine de.' }],
        sonucMetni: { tamam: 'Tüyler üçüncü kata gidiyor. Az önce orada bir çello çalıyordu. Bir de sıcak bir kadife.', eksik: 'Kömürlüğün kapısını açıyorsun. Kömür, örümcek, kedi yok.' } },
      choices: [
        { t: 'Paşa’nın izini buldun.', to: 'g5ara_iyi', sonuc: 'tamam', set: 'g5_pasa_iz', adim: 'k5_kar.pasa' },
        { t: 'Paşa’yı yanlış yerde aradın.', to: 'g5ara_kotu', set: 'g5_pasa_yok' }] },

    g5ara_iyi: { set: 'apartman', mood: 'gece', on: ['bulent'], lines: [
      [N, 'Feneri üçüncü katın sahanlığına çeviriyorsun. Arda’nın sandalyesi, açık bir kutu, kadife.'],
      ['bulent', 'Orası mı? Çellonun içi mi? Benim kedim müzisyen mi oldu?']],
      next: 'e2f' },

    g5ara_kotu: { set: 'apartman', mood: 'gece', on: ['bulent'], lines: [
      [N, 'Kömürlükten çıkarken alnına bir örümcek ağı yapışıyor. Bülent Abi arkanda, düdüğünü çalıyor. Kedi düdük dinlemez.'],
      ['bulent', 'Kaçırdılar diyorum! Kimse inanmıyor!']],
      next: 'e2f' },

    e2f: { set: 'apartman', mood: 'gece', on: ['bulent', 'ceren'], lines: [
      [N, 'Ceren bir şey duyuyor. Bir mırıltı. Arda’nın sandalyesinin dibinde, çellonun açık kutusu. İçinde, kadifenin üstünde, kıvrılmış, Paşa.'],
      [N, 'Paşa gözlerini açıyor. Bütün apartmana bakıyor. Esniyor. Kutunun içinde dönüp yeniden yatıyor.'],
      ['ceren', 'Kombi dolabı, çello kutusu. Bu kedi sıcak olan her yere girer. Benim gibi.'],
      [N, 'Ceren sana dönüyor: “Tüyleri sen de gördün. İz sürmeyi bilen biri.”', 'g5_pasa_iz'],
      [N, 'Ceren alnındaki örümcek ağına bakıyor. Bir şey demiyor. Eldiveniyle siliyor.', 'g5_pasa_yok'],
      [N, 'Herkes gülüyor. Bülent Abi Paşa’yı kucaklıyor, öpüyor. Arda kutuya bakıyor, kadifede kedi tüyleri. Bir şey demiyor. Kutuyu kapatıyor, tüyleriyle.'],
      [N, 'Komşular dairelerine dönüyor, mumlarla. Merdiven boşluğunda bir sen kalıyorsun, bir de Ceren. Bir basamak, bir mum.'],
      [N, 'Ceren mumu iki basamak arasına koyuyor. Ellerini alevin üstüne tutuyor. Uzun kollu kazak, babasının.'],
      ['ceren', 'Babam da elektrik kesilince merdivene çıkardı. Herkesin kombisini tek tek dinlerdi, kapıların önünden. Çalışmayanı sesinden bilirdi.'],
      [N, 'Ceren kulağını bir kapıya yaslıyor. Sonra bir başkasına. “Bu susuyor” diyor. “Bu da. Hepsi susuyor. Elektrik gelince ilk hangisi konuşacak, merak ediyorum.”'],
      [N, 'Mum titriyor. Bir yerlerde Arda yukarıda, mutfakta tencere yıkıyor. Su sesi. Sonra o da susuyor.'],
      [N, 'Gece. Ceren kanepede, battaniyeyle, babasının kazağıyla. Uyuyor. Ağzı biraz açık. Bir eli hâlâ kombi anahtarını tutuyor.'],
      [N, 'Sabah. Elektrik gelmiş. Kombi ilk öten oluyor, bütün apartmanda. Senin kombin. Ceren uykusunda gülümsüyor.']],
      next: 'e2c' },
    e2c: { set: 'ev', mood: 'safak', on: ['ceren'], lines: [
      [N, 'Sabah yedi. Elektrik gelmiş. Kombi çalışıyor. Mutfakta Ceren, senin mutfağında. Babasının kazağıyla, kolları uzun. Tavada yumurta. Senin buzdolabında ne bulduysa: iki yumurta, bir domates, yarım bir peynir, bir de bir kavanoz bal, annenin İzmir’den gönderdiği.'],
      ['ceren', 'Buzdolabın bir kiracı buzdolabı. Üç şey var ve biri annenden. Sen ne yiyorsun bu evde?'],
      [N, 'Ceren menemen yapıyor, domatesle, peynirle. Babasının tarifi. “Babam soğansız yapardı” diyor. “Annem kızardı. Ben ikisinin ortasını yaparım. Yarım soğan.” Yarım soğan yok. Ceren omuz silkiyor. “O zaman babamın tarifi.”'],
      [N, 'Masada oturuyorsunuz. Menemen, ekmek, çay. Ceren ekmeği tavaya batırıyor, iştahla. Bir kış sabahı. Bir mutfak. Bir usta, yağ izi kalmamış ellerle. Ceren bir an duruyor, pencereye bakıyor.'],
      ['ceren', 'Biliyor musun, babam öldüğünden beri ilk defa birinin mutfağında kahvaltı ediyorum. Hep dükkânda, ayakta, bir simit. Bu güzel. Bunu söylediğimi unut.'],
      [N, 'Telefonu çalıyor. Yiğit. Ceren hoparlöre alıyor. Yiğit’in sesi uykulu, heyecanlı: “Ustam, minibüsü kardan çıkardık! Bülent Abi ile Arda abi kürekle! Bülent Abi doğalgaz şirketinin karı buraya yığdığını söylüyor!” Ceren gülmekten çay bardağını deviriyor.'],
      [N, 'Masada çay akıyor. Ceren bir peçeteyle siliyor, gülmeye devam ederek. Telefonunu şarjdan çekiyor. Ekran açılıyor. Bir sürü bildirim. Ceren bakmıyor henüz. Menemenin son lokmasını sana uzatıyor. “Ye” diyor. “Bu kış sana iyi bakmadılar. Kombi bile.”']],
      next: 'e2e' },

    e2e: { set: 'sokak', mood: 'safak', on: ['yigit', 'arda', 'bulent'], tepki: [{ satir: 3, secenekler: [{ t: 'Kardan adam usta!', y: 1, ifade: 'kahkaha', cevap: 'Ustama benziyor değil mi?' }, { t: '(fotoğraf çek)', y: 0 }, { t: 'Minibüse bak sen.', y: -1, cevap: 'Bakıyorum ya!' }] }], lines: [
      [N, 'Ekmek yok. Ceren “ekmeksiz menemen olmaz” diyor. Fırına iniyorsun. Yokuş güneşte parlıyor. Gözlerin kamaşıyor.'],
      [N, 'Minibüs kardan çıkmış. Başında üç kişi, nefes nefese. Yiğit, Arda, Bülent Abi. Bir kürek, bir faraş, bir de Bülent Abi’nin balkon süpürgesi.'],
      [N, 'Minibüsün yanında bir kardan adam. Başında bir bere, boynunda bir kombi hortumu. Elinde bir boru anahtarı.'],
      ['yigit', 'Ustamı yaptık! Anahtar gerçek. Ustam görmesin, kızar. Alet yerde durmaz der.'],
      [N, 'Yiğit seni görünce susuyor. Bir saniye. Dün geceki boyoz poşeti aklına geliyor. Senin de.'],
      [N, 'Yiğit küreği bırakıp yanına geliyor. Kısık sesle: “Ustana söyledin mi?” Söylemedin. Yiğit başını sallıyor. “Bugün söyle” diyor. “Kar erimeden.”', 'yigit_itiraf'],
      [N, 'Yiğit sana bakmıyor. Kar küremeye devam ediyor. Her küreği biraz daha sert atıyor. Bir küreklik kar ayağının dibine düşüyor. Kazara mı, bilmiyorsun.', 'yigit_inkar'],
      [N, 'Yiğit serçe parmağını kaldırıyor, kimse görmeden. Sen de kaldırıyorsun. Yiğit parmaklarıyla sayıyor: altı. Altı gün kaldı.', 'yigit_sir'],
      [N, 'Arda süpürgeyle tekerleklerin önünü temizliyor. Seni görünce gülümsüyor. Yanaklarında soğuktan iki kırmızı leke.'],
      ['arda', 'Sabah kalkınca o notayı düşündüm. Bütün gece aklımdaydı. Bu yokuşta bile çalıyor kafamda.'],
      ['bulent', 'Doğalgaz şirketi bu karı buraya yığdı. Bakın, bizim bina önü bir metre, karşı bina yarım metre. Tesadüf mü?'],
      [N, 'Karşı binanın önünü apartman görevlisi sabah altıda küremiş. Kimse Bülent Abi’ye söylemiyor.'],
      [N, 'Fırından sıcak bir ekmek alıyorsun. Bir de üç poğaça, küreklere. Yokuşu çıkarken arkandan Yiğit’in sesi geliyor: “Ustama selam söyle! Kardan adamı söyleme!”']],
      next: 'e3' },
    e3: { set: 'ev', mood: 'safak', on: ['ceren'], son: true, lines: [
      [N, 'Sabah sekiz. Mutfak. Ceren çayı demliyor. Telefonu tezgâhta, ekranı yukarı. Bildirimler birer birer düşüyor. Bir mesaj. Bir arama. Bir bildirim daha. Ceren bakmıyor. Çay.'],
      [N, 'Senin telefonun da titriyor. Bir kere. Beş kere. Yirmi kere. @KiraciGunlugu. Bildirimler. Etiketlenmeler. Yanıtlar. Bir şey oldu.'],
      [N, 'Açıyorsun. Hesabın. En üstte, bir saat önce atılmış bir tweet. Senin atmadığın bir tweet. Senin tarzında, senin hesabından.'],
      [N, '“Merdiven altı ustaya kombini emanet edersen, kombin de seni emanet eder. 🔥 Geçen hafta bir binada gaz kaçtı, sebep yetkisiz müdahale. Yetkili servis, gönül rahatlığı. #IsıPlus #reklam”'],
      [N, 'Selin. Şifre onda. İki yıldır. Selin attı. Ya anlaşmayı kurtarmak için. Ya sana kızgınlıkla. Ya da sen “bir hafta” dediğin için ve hafta dolmadan.', 'selin_zaman'],
      [N, 'Selin. Şifre onda. İki yıldır. Selin attı. Metni değiştirmeyi istemiştin. Selin değiştirmemiş. Belki marka ısrar etti. Belki Selin bir karar verdi.', 'selin_metin'],
      [N, 'Selin. Şifre onda. İki yıldır. Selin attı. Sen “hayır” demiştin. Selin yine de attı. Ya da IsıPlus’tan biri Selin’in bilgisayarından. Bilmiyorsun.', 'selin_hayir'],
      [N, 'Sabah merdivende telefonda “ben hallederim” demişti. Halletmiş.', 'selin_kar_ara'],
      [N, 'Sabah Selin’e “sonra konuşalım” yazmıştın. Selin sonrayı beklememiş.', 'selin_kar_sessiz'],
      [N, '“Geçen hafta bir binada gaz kaçtı, sebep yetkisiz müdahale.” Bu bina. Bu gece. Bu usta. Kaan Bey’in karda kurduğu yalan, senin hesabından, dört yüz bin kişiye.'],
      [N, 'Tweet bir saatte iki yüz bin görüntülenmiş. Yorumlar: “Merdiven altı ustalar tehlikeli, haklı.” “Hangi bina?” “Cihangir’deki bina, Usta Kemal Isı’nın minibüsü vardı orada, gördüm.”'],
      [N, 'Apartmanın grubu da uyanıyor. İki numaranın teyzesi yazıyor: “Bizim bina mı bu? Ceren kızı mı yazıyorlar?” Bülent Abi yazıyor: “Söylemiştim. Dinliyorlar.”'],
      [N, 'Selin’i arıyorsun. Kapalı. Bir daha. Kapalı. Mesajın tek tik. Selin’in telefonu ilk defa kapalı.'],
      [N, 'Tavandan ses yok. Arda da okuyor olmalı. Yukarıda bir sandalye gıcırdıyor, sonra hiçbir şey.'],
      [N, 'Ceren çayı iki bardağa dolduruyor. Birini sana uzatıyor. Sonra kendi telefonunu alıyor. Ekran açık. Yiğit’ten bir mesaj, en üstte: “Ustam bak. O hesap. Bu sabah. Bizi yazmışlar.”'],
      [N, 'Ceren tweet’i açıyor. Okuyor. Yüzü değişmiyor ilk anda. Sonra değişiyor. Çay bardağı elinde, havada.'],
      [N, 'Mutfağında, senin evinde, senin kombinin yanında, senin hesabının tweet’ini okuyor.']],
      gelecek: 'Ceren hesabın yeni tweet’ini mutfağında okuyor; Selin’in telefonu kapalı, Yiğit’in serçe parmak sözü titriyor ve dört yüz bin kişi bir ustanın adını konuşmaya başlıyor.' }
  }
};
