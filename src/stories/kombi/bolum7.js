import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 7: "Usta Kemal’in Defteri"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: sokak (Tophane, dükkânın önü), ev (dükkânın içi; Hatice Teyze'nin evi), sokak (minibüs, akşam).
// KARAKTERLER: ceren, yigit, kaan (fotoğrafta, sonra telefonda), arda.
// Okunan önceki bayraklar: sabah_itiraf / sabah_sil / sabah_selin, yigit_itiraf / yigit_inkar / yigit_sir, arda_anlat, delil_sikayet,
//   delil_fatura, delil_kayit, selin_duzelt / selin_kopar / selin_affet, defter_cesaret.
// Bu bölümün bayrakları:
//   dukkan_ozur / dukkan_bosluk / dukkan_yigit     (itiraf etmişsen) dükkâna girerken
//   defter_once / defter_yigit / defter_sus        (etmemişsen) defter açılmadan önce
//   defter_foto / defter_avukat / defter_ozel      defterle ne yapacaksınız (foto ve avukat: delil defter)
//   hatice_dinle / hatice_cek                      Hatice Teyze'nin kombisi
//   neden_gercek / neden_espri                     (Ceren biliyorsa) kahvecide "neden?" sorusuna
//   bul_soz / bul_kac                              (bilmiyorsa) "o hesabı bul" isteğine (minibüste ve 8. bölümde geri döner)
// Akış: sokak (merdivenler, simitçi) → ev (dükkânın içi, defter) → sokak (Cihangir) → ev (Hatice Teyze, albüm) → sokak (Arda, çello kutusu)
//   → kafe (köşedeki kahveci, Ceren'in sorusu) → ev/gece (dükkân, mavi sayfalar) → sokak/gece (minibüs, Kaan'ın telefonu).

export const cast = {};

export const bolum7 = {
  start: 'g0',
  nodes: {
    g0: { set: 'sokak', bolum: 'Bölüm 7 · Usta Kemal’in Defteri', on: ['yigit'], lines: [
      [N, 'Sabah dokuz. Cihangir’den Tophane’ye inen merdivenler. Yüz on iki basamak. Saydın.'],
      [N, 'Bir simitçi tablasını merdivenin ortasına kurmuş. Bir kedi simitçinin ayağının dibinde, susam bekliyor.'],
      [N, 'Telefonda Yiğit’in dünkü mesajı hâlâ açık. “Saat onda. Dükkânda.” Altında bir boru anahtarı emojisi. Yiğit her mesaja bir alet koyar.'],
      [N, 'Bir mesaj daha geliyor. Selin’den bir mesaj: “Bugün o defter açılıyorsa, ben de bir şey açtım. Kaan’ın bütün mesajlarını bir klasöre koydum. Lazım olursa.”', 'selin_duzelt'],
      [N, 'Bir mesaj daha geliyor. Selin’den bir mesaj: “Kızgınsın biliyorum. Ama Kaan’ın gece attığı metni sakladım. Lazım olursa.”', 'selin_kopar'],
      [N, 'Bir mesaj daha geliyor. Selin’den bir mesaj: “Şifreyi değiştirdin mi? İyi. Ama Kaan’ın gece attığı metni sakladım. Bir gün lazım olur.”', 'selin_affet'],
      [N, 'Saat ona beş var. Tophane. Yokuşun dibinde dört metrekarelik dükkân. Kepenk yarıda. Yiğit kepengin önünde, bir sigara yakmış, içmiyor, sadece tutuyor. Ustası sigarayı yasaklamış. Yiğit tutuyor.'],
      [N, 'Seni görünce sigarayı yere atıyor, ezip söndürüyor. Bir şey söylemiyor. Sadece başıyla kepengi gösteriyor. İçeride.']],
      route: [['sabah_itiraf', 'g0a'], ['', 'g0b']] },

    g0a: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Kepengin altından eğilip giriyorsun. Ceren tezgâhın arkasında. Önünde bir defter. Kahverengi, deri kapaklı, köşeleri yıpranmış, kalın. Kapalı. Ceren’in elleri defterin üstünde.'],
      [N, 'Ceren seni görüyor. Başını kaldırıyor. Yüzünde hiçbir şey yok. Ne öfke, ne kırgınlık. Bir usta yüzü. Bir arızaya bakar gibi.'],
      ['ceren', 'Geldin. Yiğit seni çağırdı. Ben çağırmadım. Ama geldin.'],
      ['ceren', 'Bir şey söyleyeceğim. Dün gece uyumadım. Düşündüm. Sekiz ay seni bir hesap sandım. Bir maske. Sonra maskenin arkasında kahve yapan biri çıktı. Fener tutan. Babamın defterini dinleyen. Hangisi gerçek, bilmiyorum.'],
      [N, 'Ceren defterin kapağına dokunuyor. Açmıyor. Bekliyor. Sen eşikte duruyorsun.']],
      ipucu: 'Ceren kapıyı aralık bıraktı. İçeri nasıl girdiğin, defterin hangi gözlerle okunacağını belirler.',
      choices: [
        { t: 'Bir özür. Gerçek bir özür. Kısa. “Sekiz ay önce bir cenazeyle dalga geçtim. Bilmiyordum ama bu bir mazeret değil. Özür dilerim.”', to: 'g1', set: 'dukkan_ozur', guven: { ceren: +2 } },
        { t: 'Bir şey söyleme. Tezgâhın karşısına geç, otur. Bekle.', to: 'g1', set: 'dukkan_bosluk', guven: { ceren: +1 } },
        { t: '“Yiğit de yanımızda olsun. O hepimizden önce biliyordu.”', to: 'g1', set: 'dukkan_yigit', guven: { yigit: +1 } }] },

    g0b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Kepengin altından eğilip giriyorsun. Ceren tezgâhın arkasında. Önünde bir defter. Kahverengi, deri kapaklı, köşeleri yıpranmış, kalın. Kapalı.'],
      [N, 'Ceren seni görünce gülümsüyor. Küçük, yorgun. “Geldin” diyor. “Yiğit seni çağırdı. Ben de çağıracaktım. Cesaretim yoktu.”'],
      [N, 'Ceren defterin kapağına dokunuyor. “Birlikte” diyor. “Kar gecesi demiştin. Birlikte okuyalım.”', 'defter_cesaret'],
      [N, 'Yiğit kepengin önünde, içeriye dönük. Sana bakıyor. Gözleri bir şey söylüyor. Defterden önce.', '!yigit_inkar'],
      [N, 'Yiğit kepengin önünde, içeriye dönük. Sana bakıyor. Bir hafta önce “hayır, ben değilim” dedin ona. Yiğit biliyor ki biliyor. Gözleri bir şey söylüyor. Defterden önce.', 'yigit_inkar'],
      [N, 'Ceren defteri açmak üzere. Parmakları kapağın kenarında. Bir babanın kırk yılı. Kırmızı kalemle notlar. Ve senin cebinde dört yüz bin takipçili bir sır.']],
      ipucu: 'Defter açılmak üzere. Bu defterin yanında bir yalan olsun mu, olmasın mı? Kararını şimdi vermelisin, çünkü Yiğit de verecek.',
      choices: [
        { t: '“Ceren, dur. Defterden önce bir şey söylemeliyim. O hesap. @KiraciGunlugu. Benim.”', to: 'g0c', set: 'defter_once', guven: { yigit: +2 } },
        { t: 'Yiğit’e bak. Başınla işaret et: sen söyle.', to: 'g0c', set: 'defter_yigit', guven: { yigit: -1, ceren: -1 } },
        { t: 'Bir şey söyleme. Defter açılsın. Sonra.', to: 'g0c', set: 'defter_sus', guven: { yigit: -2 } }] },

    g0c: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren’in parmakları kapaktan kayıyor. Sana bakıyor. Bir saniye. Anlamıyor. Sonra anlıyor. Yüzü bembeyaz.', 'defter_once'],
      ['ceren', 'Sen. Sen misin? Bir haftadır benim mutfağımda... yani senin mutfağında... sen...', 'defter_once'],
      [N, 'Ceren bir şey söyleyemiyor. Defteri kapatıyor, iki eliyle bastırıyor üstüne, bir kapak açılırsa bir şey kaçacakmış gibi. Gözleri sende. Uzun. Sonra Yiğit’e. “Sen biliyordun” diyor. Yiğit başını sallıyor. Ceren gülüyor, acı acı. “Herkes biliyordu. Bir ben bilmiyordum. Yine.”', 'defter_once'],
      [N, 'Ceren kalkmıyor. Gitmiyor. Defterin üstünde elleri. “Defteri açacağım” diyor sonra. “Babam bunu bekledi. Seni değil. Sen kalabilirsin. Ama konuşma.”', 'defter_once'],
      [N, 'Yiğit’e bakıyorsun. Yiğit anlıyor. Yüzü kızarıyor. Sonra kararıyor. Bir adım atıyor. “Ustam” diyor. “Bir şey söyleyeceğim. Bu kişi. KiraciGunlugu bu kişi. Bir haftadır biliyorum. Söz verdim, söylemeyeceğim diye. Ama sen söyle dedi gözleriyle. Yani o söylemiyor, ben söylüyorum.”', 'defter_yigit'],
      [N, 'Ceren sana bakıyor. Yavaşça. “Kendin söyleyemedin mi?” diyor. “Çırağıma mı söyletiyorsun?” Sesi yükselmiyor. Daha kötü. Sakin. Defterin üstünde elleri. “Bir haftadır mutfağında çay içtim” diyor. “Babamdan bahsettim.”', 'defter_yigit'],
      [N, 'Ceren defteri açıyor. Bir şey söylemiyorsun. Yiğit kepengin önünde, sana bakıyor. Bakışında bir şey kopuyor. Serçe parmak sözü, ya da inkâr, ya da itiraf. Ama defter açılıyor ve Yiğit’in sesi çıkmıyor. Şimdilik.', 'defter_sus'],
      [N, 'İlk sayfa. 1987. Kemal Usta’nın el yazısı. Yatık, düzgün, kurşun kalem. “Usta Kemal Isı. Açılış. İlk müşteri: Hatice Hanım, Cihangir, Sıraselviler. Kombi değil, şofben. Tamir edildi. Para almadım. Komşu.”']],
      next: 'g1' },

    g1: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Ceren sayfaları çeviriyor. Yavaş. Her sayfada bir babanın sesi. Adresler, markalar, arızalar. “Termostat.” “Pompa.” “Kireç, çok kireç, Beyoğlu suyu.” Kenarlarda küçük notlar: “Teyze çay ikram etti, iki şeker.” “Çocuk ağlıyordu, kombi sesinden korkuyormuş, oyuncak yaptım.”'],
      [N, 'Ceren bir yerde gülüyor. Bir yerde ağlıyor. Bir yerde ikisini birden. Yiğit omzunun üstünden okuyor, sessizce.'],
      [N, '“1999. Tavşan Apartmanı, yönetici Bülent’in babası. Kombi sağlam. Adam doğalgaz şirketi dinliyor diyor. Kombiye alüminyum folyo sarmış. Folyoyu söktüm. Bir daha sarmış.”'],
      [N, 'Yiğit kıkırdıyor. “Genetik” diyor. Ceren de gülüyor, burnunu çekerek.'],
      [N, '“2003. Daire 3’ün sahibi Nadir Bey, Antalya’dan telefon. ‘Kombi kiracıya aittir’ dedi. Kiracı yok. Kime ait o zaman, dedim. Kapattı.”'],
      [N, 'Kahkahayı bu sefer sen atıyorsun. Ceren sana bakıyor. “Senin ev sahibin” diyor. “Yirmi yıldır aynı cümle. Babam bile yenememiş.”'],
      [N, '2009. Sayfalar değişiyor. Kırmızı kalem. İlk defa. “IsıPlus. Kaan. Sıraselviler 42, Hatice Hanım. Kombi sağlam. ‘Anakart bitti’ dediler. Değiştirmek istediler, kırk bin. Ben baktım. Sağlam. Teyzeye söyledim. Değiştirmedi.”'],
      [N, 'Sonraki sayfalar. Kırmızı, kırmızı, kırmızı. 2010. 2012. 2015. 2019. Yirmi üç adres. Her birinin yanında aynı not: “Sağlamdı. Sattılar.” Ya da: “Sağlamdı. Satamadılar, ben yetiştim.”'],
      [N, 'Ve 2008’de bir sayfa, kırmızı değil, mavi. Bir not: “Kaan gitti. Yetkili servise. Üç yıl yanımda çıraklık yaptı. Elleri iyiydi. Kalbi... bilmiyorum. Gitmeden önce dükkânın müşteri defterini fotokopiledi. Gördüm. Bir şey demedim.”'],
      [N, 'Sayfanın arasından bir fotoğraf düşüyor. Tezgâhın üstüne. Eski, renkli, köşeleri kıvrık. Bu dükkânın önü. Genç bir Kemal Usta, bıyıklı. Yanında yirmilerinde bir çocuk, iş tulumlu, elinde bir alet çantası. Gülümsüyor. Dişleri bembeyaz.'],
      [N, 'Kaan. Kaan Bey. IsıPlus’ın Beyoğlu bölge satış müdürü. Kemal Usta’nın çırağı. Yiğit gibi.'],
      [N, 'Ceren fotoğrafa bakıyor. Bir şey söylemiyor. Uzun bir süre. Sonra fotoğrafı defterin içine geri koyuyor. Defteri kapatıyor. Sana bakıyor.'],
      ['ceren', 'Babam biliyordu. On beş yıl. Yazdı. Kimseye söylemedi. Neden? Çırağıydı diye mi? Ne yapacağız bununla?']],
      ipucu: 'Bir babanın on beş yıllık defteri bir delil. Onunla ne yaptığınız, hakem heyetinde ve bir firmanın karşısında nasıl duracağınızı belirler.',
      choices: [
        { t: '“Her sayfanın fotoğrafını çekelim. Bir kopya bende, bir kopya Yiğit’te. Asıl defter sende.”', to: 'g1b', set: 'defter_foto', delil: 'defter', guven: { yigit: +1 } },
        { t: '“Avukat Nur Hanım’a götürelim. Bugün. Hakem heyetinden önce.”', to: 'g1b', set: 'defter_avukat', delil: 'defter', guven: { arda: +1 } },
        { t: '“Bu babanın defteri. Sen ne istersen o. Belki sadece okumak istedin.”', to: 'g1b', set: 'defter_ozel', guven: { ceren: +2 } }] },

    g1b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Telefonla her sayfayı çekiyorsunuz. Sen ve Yiğit. Yüz kırk iki sayfa. Ceren izliyor. Her sayfa çevrildiğinde bir şey söylüyor, kendi kendine. “Bu Hatice Teyze.” “Bu Bülent Abi’nin annesi.” “Bu bizim apartman. Senin apartmanın. 2012.”', 'defter_foto'],
      [N, 'Senin apartmanın. 2012. Kırmızı. “Tavşan Apartmanı. Daire 3. Kombi sağlam. IsıPlus ‘değişmeli’ dedi. Kiracı yoktu, ev sahibi Antalya’da. Ev sahibi telefonda ‘değiştirin’ dedi. Ben yetiştim. Değişmedi.” Senin kombin. Nadir Bey’in Antalya’dan “kombi kiracıya aittir” dediği kombi. Kemal Usta on iki yıl önce kurtarmış.', 'defter_foto'],
      [N, 'Avukat Nur Hanım’ın bürosu, Beyoğlu. Arda da gelmiş. Nur Hanım defteri sayfa sayfa okuyor, bir saat. Kırmızı notlarda duruyor, not alıyor. Sonra gözlüğünü çıkarıyor.', 'defter_avukat'],
      [N, 'Nur Hanım anlatıyor: bu bir dolandırıcılık örüntüsü. Yirmi üç ev. Bir firma, bir müdür. Kemal Usta’nın tanıklığı yazılı. Hakem heyeti bunu bilmeli. Savcılık da. Ama tanıklık bir ölünün defteri. Yaşayan tanık lazım. Yirmi üç adresten biri. Bir müşteri.', 'defter_avukat'],
      [N, 'Ceren defteri göğsüne bastırıyor. Sana bakıyor. Gözlerinde bir şey yumuşuyor. “Belki sadece okumak istedim” diyor. “Babamın sesini. Bir kere. Davasız, avukatsız.” Defteri çantasına koyuyor. “Ama bir şey var.”', 'defter_ozel'],
      [N, 'Ceren defterin ilk sayfasını açıyor bir daha. 1987. İlk müşteri. “Hatice Hanım, Cihangir, Sıraselviler.” Sonra 2009’un kırmızı sayfası. “Sıraselviler 42, Hatice Hanım. Kombi sağlam. ‘Anakart bitti’ dediler.”'],
      ['ceren', 'Hatice Teyze. Babamın ilk müşterisi. Sonra IsıPlus’ın ilk kurbanı. Babam ikisini de yazmış. Hâlâ yaşıyor mu acaba? Sıraselviler kırk iki. Sizin apartmana beş dakika.']],
      next: 'g1d' },

    g1d: { set: 'sokak', on: ['yigit'], tepki: [{ satir: 2, secenekler: [{ t: 'Kombi fenomeni Yiğit!', y: 1, ifade: 'kahkaha', cevap: 'Ustam izin vermez ama.' }, { t: '(dürümü ısır)', y: 0 }, { t: 'Hiç başlama.', y: -1, cevap: 'Tamam, başlamadım.' }] }], lines: [
      [N, 'Ceren “önce bir şey yiyin” diyor. “Aç adamla tanık dinlenmez.” Para veriyor Yiğit’e. Yiğit seni de sürüklüyor.'],
      [N, 'Tophane. Bir dürümcü. Tezgâhın üstünde bir televizyon, sesi kapalı, maç. Yiğit iki dürüm söylüyor. Acılı, bol soğanlı.'],
      ['yigit', 'Ben de bir hesap açacağım biliyor musun? Kombi hesabı. “Çırak Günlüğü.” Her gün bir arıza. Ustam kızar ama. Kızar mı?'],
      [N, 'Yiğit dürümünü ısırıyor. Sos parmaklarına akıyor. Peçeteyle silmiyor, tulumuna siliyor. Tulumda zaten on yıllık leke var.'],
      ['yigit', 'Şaka şaka. Açmam. Hesap açınca insan başka biri oluyor. Gördüm.'],
      [N, 'Yiğit bunu söyleyip sana bakmıyor. Dürümüne bakıyor. Dürümcü bir ayran koyuyor önünüze. “İkram” diyor. “Kemal Usta’nın çırağına.”'],
      [N, 'Yiğit’in kulakları kızarıyor. “Herkes ustamı tanıyor” diyor. “Rahmetliyi. Bazen kıskanıyorum. Ben ölsem dürümcü ayran ısmarlamaz.”'],
      [N, 'Dürümcü duymuş. Bir ayran daha koyuyor. Yiğit gülmekten ayranı burnundan getiriyor.']],
      next: 'g1c' },
    g1c: { set: 'sokak', on: ['ceren', 'yigit'], lines: [
      [N, 'Tophane’den Cihangir’e. Merdivenli sokaklar. Ceren önde, defter göğsünde. Yiğit arkada, alet çantasıyla.'],
      [N, 'Bir çay ocağı. Kapıda bir amca. Ceren’i görünce ayağa kalkıyor. “Kemal’in kızı!” Bir çay uzatıyor. Ceren durmuyor. Amca çayı Yiğit’e veriyor.'],
      [N, 'Bir merdivenin ortasında Ceren duruyor. Duvarda eski bir kombi bacası. Paslı. Ceren elini koyuyor. “Babam taktı bunu” diyor. “1991.” Yürümeye devam ediyor.'],
      [N, 'Bir apartmanın girişinde turuncu bir broşür, posta kutularının hepsinde. “Eski kombiniz sizi tehlikeye atıyor! IsıPlus ücretsiz kontrol.” Ceren bir tanesini alıyor, katlıyor, cebine koyuyor. “Babamın defterine ek” diyor.'],
      [N, 'Üç kedi peşinize takılıyor. Yiğit kovalıyor. Kediler kovalanmıyor.'],
      [N, 'Sıraselviler. Bir apartman. Dördüncü kat. Ceren zile basmadan önce saçını düzeltiyor. Bir kere. Babasının müşterisi.']],
      next: 'g2' },

    g2: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Sıraselviler 42. Eski bir apartman. Dördüncü kat. Kapıyı doksanlarında bir kadın açıyor. Beyaz saç, mor hırka, iki gözlük, biri boynunda biri gözünde. Ceren’i görüyor. Bir an. Sonra gözleri doluyor.'],
      [N, 'Hatice Teyze, Ceren’i çocukluğundan tanıyor. Kemal Usta’nın kızı, alet çantası taşıyan. “Babanın kızı!” diyor. “Gel, gel. Çay koyayım. Kemal’in kızı gelmiş!” Ceren’i kucaklıyor. Ceren bir an kaskatı. Sonra gevşiyor.'],
      [N, 'Salon. Eski koltuklar, dantel örtüler, bir duvar saati. Ve duvarda bir kombi. Eski. Çok eski. Bembeyaz değil, sararmış. Çalışıyor. Ses çıkararak, ama çalışıyor.'],
      [N, 'Hatice Teyze çay getiriyor. İki şeker. Kemal Usta’nın defterinde yazdığı gibi. Anlatıyor. On beş yıl önce bir genç gelmiş, takım elbiseli. “Kombiniz bitti teyzeciğim” demiş. “Kırk bin.” Hatice Teyze Kemal’i aramış. Kemal gelmiş, bakmış, “sağlam” demiş. Bir şey değiştirmiş, küçük. On beş yıl.'],
      [N, 'Hatice Teyze bir şey daha söylüyor. Geçen ay yine gelmişler. Turuncu tulumlular. “Kombiniz çok eski, devlet yasaklayacak, değiştirmezseniz ceza” demişler. Hatice Teyze korkmuş. İmzalamış. Pazartesi gelecekler. Seksen beş bin.'],
      ['ceren', 'Pazartesi mi? Teyze, kombiniz sapasağlam. Babam on beş yıl önce baktı. Ben de bakayım mı? Bir dakika.'],
      [N, 'Ceren kombinin kapağını açıyor. Fenerini dişlerinin arasına alıyor. Babasının kızı. Yiğit alet çantasını tutuyor. Hatice Teyze ellerini kavuşturmuş, izliyor.'],
      [N, 'Telefonun elinde. Hatice Teyze’nin anlattıkları. Bir imza. Pazartesi. Seksen beş bin. Bir yaşayan tanık. Nur Hanım’ın aradığı şey.']],
      ipucu: 'Hatice Teyze bir tanık ve bir kurban. Onu dinlemek bir saygı, kaydetmek bir delil. İkisi aynı anda zor.',
      choices: [
        { t: 'Telefonu cebine koy. Sadece dinle. Çayını iç.', to: 'g2b', set: 'hatice_dinle', guven: { ceren: +1 } },
        { t: '“Teyze, izniniz olursa bunu kaydedebilir miyim? Mahkemede lazım olabilir.”', to: 'g2b', set: 'hatice_cek', guven: { hesap: +1 } }] },

    g2b: { set: 'ev', on: ['ceren', 'yigit'], lines: [
      [N, 'Telefonu cebine koyuyorsun. Çayını içiyorsun. Hatice Teyze anlatmaya devam ediyor. 1987. Kemal’in ilk günü. Şofben. Para almamış. “Komşu” demiş. Hatice Teyze otuz yıl Kemal’e bayramda baklava götürmüş. Kemal öldüğünde cenazesine gitmiş, bastonuyla, dördüncü kattan inerek.', 'hatice_dinle'],
      [N, 'Hatice Teyze başını sallıyor. “Kaydet evladım” diyor. “Ben doksan bir yaşındayım. Ne kaybedeceğim? Kaydet. Kemal için.” Telefonun kayıtta. Hatice Teyze baştan anlatıyor, daha net, daha yavaş. Bir tanık gibi.', 'hatice_cek'],
      [N, 'Ceren kombinin kapağını kapatıyor. Elleri siyah. Gülümsüyor. “Sapasağlam” diyor. “Bir conta değiştirdim. Babamın taktığı conta on beş yıl dayanmış. Pazartesi kimse gelmeyecek teyzeciğim. Gelirlerse beni ara.” Bir kart veriyor. Usta Kemal Isı. Kırmızı.'],
      [N, 'Hatice Teyze kartı alıyor. Sonra Ceren’in elini tutuyor. Siyah, yağlı eli. Bırakmıyor. “Baban burada mı biliyor musun?” diyor. Ceren anlamıyor. Hatice Teyze kombiyi gösteriyor. “Her sabah çalıştığında. Kemal’in sesi gibi. Bir öksürür, bir vınlar. Kemal de öyle gülerdi.”'],
      [N, 'Ceren ağlıyor. Hatice Teyze’nin salonunda. Siyah elleriyle gözlerini silmeye çalışıyor, yüzüne yağ bulaşıyor. Hatice Teyze bir mendil veriyor. Dantel. Ceren mendile bakıp kahkaha atıyor, ağlarken.']],
      next: 'g2h' },

    g2h: { set: 'ev', on: ['ceren', 'yigit'], tepki: [{ satir: 3, secenekler: [{ t: 'Terlik mi teyze?!', y: 1, ifade: 'kahkaha', cevap: 'Kırk ikilik. Ses yapar.' }, { t: '(albüme bak)', y: 0 }, { t: 'Yapmayın teyze.', y: -1, cevap: 'Yaparım. Kemal için.' }] }], lines: [
      [N, 'Hatice Teyze bırakmıyor. “Albüm” diyor. Bir dolabın en üst rafından kalın, kadife kaplı bir albüm iniyor. Yiğit tutuyor.'],
      [N, 'Siyah beyaz bir fotoğraf. Bu salon. Bu kombi, ama yerinde bir şofben. Yanında genç bir adam, bıyıklı, elinde bir tornavida. Kemal Usta. Yirmi beş yaşında.'],
      [N, 'Fotoğrafın arkasında bir fiş, zımbalı. 1987. Kemal Usta’nın el yazısı: “Şofben tamiri. Ücret: Bir çay. Ödendi.”'],
      ['ceren', 'Teyze, pazartesi o turuncu tulumlular gelirse kapıyı açma. Beni ara. Ben gelirim. Yiğit de gelir.'],
      [N, 'Hatice Teyze başını sallıyor. Sonra kapının yanındaki terliğe bakıyor. Bir çift kırk iki numara terlik. Rahmetli kocasının.'],
      ['ceren', 'O terliği ne yapacaksın teyze?'],
      [N, 'Hatice Teyze gülümsüyor. Cevap vermiyor. Terliği kapının arkasına, el altına koyuyor.'],
      [N, 'Ceren fotoğrafı telefonuyla çekiyor. Bir kere. Sonra albümü kapatıp Hatice Teyze’nin kucağına bırakıyor. Kapıda Hatice Teyze bir şey daha söylüyor: “Kemal’in kızına bakan bir kişi var, bilesin. Bu yaşlı kadın.”']],
      next: 'g2d' },
    g2d: { set: 'sokak', on: ['ceren', 'yigit', 'arda'], tepki: [{ satir: 4, secenekler: [{ t: 'Çello taksiye binmez mi?', y: 1, ifade: 'gulumse', cevap: 'Biner. Ben binemem.' }, { t: '(kutuyu tut)', y: 0 }, { t: 'Geç kalacaksın.', y: -1, cevap: 'Hep geç kalırım zaten.' }] }], lines: [
      [N, 'Hatice Teyze’nin apartmanından çıkıyorsunuz. Güneş. Islak kaldırımlar. Ceren’in yanağında hâlâ bir yağ izi. Kimse söylemiyor.'],
      [N, 'Sıraselviler’den aşağı. Bir manav, bir eczane, bir çiçekçi. Çiçekçinin önünde mor sümbüller. Ceren bir an yavaşlıyor. Geçiyor.'],
      [N, 'Köşede Arda. Sırtında çello kutusu, kocaman, siyah. Bir kaplumbağa gibi. Bir eliyle taksi çevirmeye çalışıyor.'],
      [N, 'Taksi duruyor. Şoför kutuya bakıyor. “Abi o bagaja girmez” diyor. Gidiyor. Arda sana dönüyor, omuzlarını kaldırıyor.'],
      ['arda', 'Prova. Cuma konser. Yeni tarih. Hakem heyetiniz cumartesi, değil mi? Bir gün önce. Gelirseniz ön sıra. Gelmezseniz, anlarım.'],
      [N, 'Ceren Arda’nın kutusuna bakıyor. Kutunun fermuarında hâlâ birkaç kedi tüyü. Paşa’nın.'],
      ['ceren', 'Geleceğim. Ama minibüsle gelirim. Çelloyu da minibüse koyarız, kombilerin yanına. Sorun olmaz.'],
      [N, 'Arda gülüyor. Bir taksi daha duruyor, bu sefer büyük, sarı bir minivan. Arda kutuyu sığdırıyor, kendini sığdırıyor. Camdan el sallıyor.'],
      [N, 'Yiğit arkasından bakıyor. “Çellist abi ustama bakıyor” diyor kısık sesle, sana. “Sen de bakıyorsun. Ben de herkese bakıyorum. Çok yoruldum.”'],
      [N, 'Ceren önden kahveciye giriyor. “Bir çay” diyor. “Dükkâna dönmeden. Ayaklarım donmuş.”']],
      route: [['sabah_itiraf', 'g2e'], ['defter_once', 'g2e'], ['defter_yigit', 'g2e'], ['', 'g2f']] },

    g2e: { set: 'kafe', on: ['ceren'], lines: [
      [N, 'Köşedeki kahveci. Kar gününün salepçisi. Aynı masa. Bugün ortada salep yok, iki çay var.'],
      [N, 'Yiğit dışarıda, minibüsü çağırmaya gitti. Ceren’le yalnızsınız. Ceren çayına şeker atıyor. İki. Karıştırmıyor.'],
      ['ceren', 'Bir şey soracağım. Bir kere. Cevabı beğenmezsem bir daha sormam.'],
      ['ceren', 'Neden? Sekiz ay önce. O videoyu neden attın? Bir kadın bir kombiyle konuşuyordu. Komik miydi o kadar?'],
      [N, 'Ceren bekliyor. Gözleri çayda. Kaşık bardağın içinde, dik duruyor. Şeker dibe çöküyor.']],
      ipucu: 'Ceren bir kere soruyor. Gerçek cevap seni küçültebilir; şaka seni kurtarabilir. Hangisini duyduğu, aranızdaki boşluğun nasıl kapanacağını belirler.',
      choices: [
        { t: '“Kirayı ödeyemiyordum. Güldükçe büyüdü. Büyüdükçe para geldi. Sana bakmadım bile. Bu kadar basit, bu kadar kötü.”', to: 'g2i', set: 'neden_gercek', guven: { ceren: +1 } },
        { t: '“Kombiyle konuşan bir usta. Hâlâ komik bence.” Gülümse.', to: 'g2i', set: 'neden_espri', guven: { ceren: -1 } }] },

    g2i: { set: 'sokak', on: ['ceren', 'yigit'], tepki: [{ satir: 5, secenekler: [{ t: 'Bas geri, Yiğit!', y: 1, ifade: 'gulumse', cevap: 'Basıyorum ustam, basıyorum!' }, { t: '(kornaya bas)', y: 0 }, { t: 'Bırak geçsinler.', y: -1, cevap: 'Bu sokak babamın.' }] }], lines: [
      [N, 'Yiğit minibüsü getiriyor. Kornası iki ses verir: biri normal, biri hasta bir kaz gibi. Yiğit ikisine de basıyor.'],
      [N, 'Tophane’ye dönüş. Dar bir sokak. Tam ortasında turuncu bir servis aracı. Kapısında yazı: “IsıPlus · Yetkili Servis.” Dörtlüleri yanıyor.'],
      [N, 'Aracın şoförü turuncu tulumlu bir genç. Kulağında kulaklık. Sizin minibüsü görünce kornaya basıyor. Uzun uzun.'],
      [N, 'Ceren minibüsten iniyor. Turuncu aracın camına kadar yürüyor. Genç camı indiriyor. Ceren’in yüzünü görünce kulaklığı çıkarıyor.'],
      [N, 'Genç bir şey diyecek. Diyemiyor. Ceren’in tulumundaki yazıyı okuyor: “Usta Kemal Isı.” Yutkunuyor. “Abla” diyor sonunda. “Kaan Bey sizi soruyordu. Hakem heyeti var ya.”'],
      ['ceren', 'Kaan Bey’e söyle, cumartesi görüşürüz. Bir de söyle, bu sokak tek yön. Ters girmişsin.'],
      [N, 'Genç tabelaya bakıyor. Gerçekten ters girmiş. Geri geri çıkıyor, aynalara bakarak. Yiğit camdan sarkıp el sallıyor. Arkasından, hasta kaz kornasıyla.'],
      [N, 'Ceren minibüse dönüyor. Kapıyı kapatıyor. Gülmüyor. Ama elleri titremiyor da. “Biliyorlar” diyor. “Defteri bilmiyorlar ama bir şey olduğunu biliyorlar.”']],
      next: 'g2c' },
    g2f: { set: 'kafe', on: ['ceren'], lines: [
      [N, 'Köşedeki kahveci. Kar gününün salepçisi. Aynı masa. Bugün ortada salep yok, iki çay var.'],
      [N, 'Yiğit dışarıda, minibüsü çağırmaya gitti. Ceren’le yalnızsınız. Ceren çayına şeker atıyor. İki. Karıştırmıyor.'],
      ['ceren', 'Bir şey isteyeceğim. Sen yazarsın. İnternetten anlarsın. O hesabı bul. KiraciGunlugu. Kim olduğunu bul.'],
      ['ceren', 'Babamın defterini birine göstereceksem, önce o hesabın yüzünü görmek istiyorum. Bir kere. Yüzüne bakıp “neden” demek istiyorum.'],
      [N, 'Ceren bekliyor. Kaşık bardağın içinde, dik duruyor. Şeker dibe çöküyor. Telefonun cebinde, ağır.']],
      ipucu: 'Ceren senden kendini bulmanı istiyor. Ne cevap verirsen ver, bu söz bir gün geri gelecek.',
      choices: [
        { t: '“Bulurum. Söz.”', to: 'g2i', set: 'bul_soz', guven: { ceren: +1, yigit: -1 } },
        { t: '“Bırak o hesabı. Defter önemli. Babanın sesi.”', to: 'g2i', set: 'bul_kac', guven: { yigit: +1 } }] },
    g2c: { set: 'ev', mood: 'gece', on: ['ceren', 'yigit'], lines: [
      [N, 'Akşam. Dükkân. Ceren defteri bir daha açmış, bu sefer kırmızı sayfaları değil, mavi sayfaları okuyor. Babasının gündelik notları. Okudukça gülüyor. Sana da okuyor.'],
      ['ceren', '“1994. Kadıköy, bir profesörün evi. Kombi değil, profesör bozuk. Kombi sağlam. Profesör üç saat kombinin felsefesini anlattı. Para almadım. Ben ona borçlandım.”'],
      ['ceren', '“2001. Beşiktaş. Bir kedi kombinin içine girmiş. Kombi sağlam, kedi korkmuş. Kediyi çıkardım. Kedi beni tırmaladı. Ev sahibi kediye adımı koydu. Kemal. Kedi Kemal hâlâ yaşıyor mu acaba?”'],
      [N, 'Yiğit rafların arasından kıkırdıyor. Ceren sayfayı çeviriyor. Bir sayfada duruyor. Yüzü değişiyor. Okumuyor. Sana çeviriyor. Bir not, mavi kalem, 1995: “Ceren doğdu. Bugün dükkânı açmadım. Bir kombi bekledi. Bir kere de o beklesin.”'],
      [N, 'Ceren defteri kapatıyor. Gözlerini siliyor, babasının ceketinin koluyla. “Bir kombi beklesin” diyor. “Hayatında bir kere dükkânı açmamış. Ben doğunca.” Gülüyor, ağlarken.'],
      [N, 'Dükkânın camına biri vuruyor. Bir çocuk, okul çantalı. “Abla, Kemal Usta’nın dükkânı burası mı? Annem kombimiz ötüyor diyor.” Ceren kalkıyor, kâğıda adres yazdırıyor. “Yarın sabah” diyor. “Annene söyle, ötmesine izin versin. Ötmek iyidir.”'],
      [N, 'Çocuk gidiyor. Ceren kâğıdı defterin arasına koyuyor, 1987’nin yanına. Babasının ilk müşterisi ve kendisinin bu haftaki son müşterisi. Aynı sayfada.'],
      [N, 'Yiğit tezgâhın arkasından bir şey çıkarıyor. Bir boru anahtarı. Eski, paslı, sapı bantlı. “Kemal Usta’nın anahtarı” diyor. “Bana vermişti. İlk gün. Ustam, bence senin olmalı.” Ceren anahtarı alıyor. Uzun uzun bakıyor. Sonra Yiğit’e geri veriyor. “Sende kalsın” diyor. “Bir çırak bir anahtarı tutar. Babam öyle derdi.”']],
      next: 'g3' },


    g3: { set: 'sokak', mood: 'gece', on: ['ceren', 'kaan'], son: true, lines: [
      [N, 'Akşam. Minibüs. Ceren direksiyonda, sen yanında, Yiğit arkada, alet çantasına yaslanmış uyuyor. Cihangir’in yokuşları. Kar erimiş, sokaklar ıslak, ışıklar suda.'],
      [N, 'Ceren bir şey söylemiyor bir süre. Sonra minibüsü yokuşun kenarına çekiyor. Motoru kapatmıyor. Kaloriferi açık. Sana dönüyor.'],
      ['ceren', 'Babam Kaan’ı affetmemiş. Ama yazmış. Kimseye göstermemiş. Neden biliyor musun? Ben anladım bugün. Hatice Teyze’nin kombisini açınca anladım. Babam bekliyormuş. Kaan bir gün dönüp “usta, yanlış yaptım” desin diye. Hiç demedi.', 'dukkan_ozur'],
      ['ceren', 'Sen dedin. Bugün dükkânda. “Özür dilerim.” Kaan on beş yılda demedi. Sen sekiz ayda dedin. Bilmiyorum bu ne demek. Ama bir şey.', 'dukkan_ozur'],
      ['ceren', 'Babam Kaan’ı affetmemiş. Ama yazmış. Neden biliyor musun? Bekliyormuş. Kaan bir gün dönüp “usta, yanlış yaptım” desin diye. Hiç demedi. Sen de... sen de henüz tam demedin. Ama buradasın. Bir minibüste. Bu da bir şey.', '!dukkan_ozur'],
      [N, 'Kahvecide “bu kadar basit, bu kadar kötü” demiştin. Ceren o cümleyi şimdi kendi kendine tekrarlıyor. “Bu kadar basit.” Başını sallıyor. Yavaşça.', 'neden_gercek'],
      [N, 'Kahvecide gülümsemiştin. Ceren o gülümsemeyi unutmamış. Sana bakarken yüzünde bir şey arıyor. Bulamıyor.', 'neden_espri'],
      [N, 'Kahvecide “bulurum” demiştin. Söz. Ceren sana bakıyor, bekleyerek. Sanki şimdi, bu yokuşta, bulmuşsun gibi.', 'bul_soz'],
      [N, 'Kahvecide “bırak o hesabı” demiştin. Ceren bırakmamış. Yolda iki kere telefonunda o hesabın profilini açtı, kapattı.', 'bul_kac'],
      [N, 'Ceren’in telefonu çalıyor. Bilinmeyen numara. Hoparlöre alıyor. Bir ses, kibar, beyaz dişli bir ses.'],
      ['kaan', 'Ceren Hanım. Kaan. Gelecek hafta hakem heyetinde görüşeceğiz. Ama bir şey söyleyeceğim önce. O hesap. KiraciGunlugu. Dün sizi savundu, düzeltme yaptı, IP’lerden bahsetti. Biz o hesaba dava açıyoruz. Hakaret, iftira, ticari itibar. Hesabın sahibi kimse, bulacağız.'],
      ['kaan', 'Size bir tavsiye. O hesabın sahibini tanıyorsanız, ona söyleyin. Kendisi çıksın. Yoksa mahkeme çıkaracak. Mahkemenin çıkardığı adın üstüne bir de tazminat yazılır. Bir hesap kapanır. Bir dükkân da. İyi akşamlar.'],
      [N, 'Telefon kapanıyor. Ceren telefona bakıyor. Sonra sana. Yiğit arkada uyanmış, gözleri kocaman.'],
      [N, 'Dört yüz bin takipçi. Bir maske. Bir dava. Bir hakem heyeti, gelecek hafta. Kaan Bey bir isim istiyor. Senin ismini.'],
      [N, 'Yiğit arkadan, fısıltıyla: “Ustam. Dava açarlarsa bizim dükkân da mahkemeye çıkar mı?” Ceren cevap vermiyor. Direksiyonu iki eliyle tutuyor.'],
      [N, 'Telefonun titriyor. Hesabın bildirimleri. “IsıPlus Hukuk Müşavirliği sizi bir gönderide etiketledi.” Açmıyorsun. Ekranı kapatıyorsun. Ekranın siyahında kendi yüzün.'],
      [N, 'Ceren minibüsün motorunu kapatıyor. Sessizlik. Yağmur başlıyor. Camda damlalar.']],
      gelecek: 'Bir dava, bir maske, bir konser: Arda’nın ertelenen solosu, hakem heyetinden bir gün önceye denk geliyor ve sen dört yüz bin kişiye kim olduğunu söylemek zorunda kalabilirsin.' }
  }
};
