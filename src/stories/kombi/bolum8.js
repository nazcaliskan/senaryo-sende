import { N } from '../_ortak.js';

// Aşk-ı Kombi · Sezonluk dizi · Bölüm 8: "Maske"
// Kanon: docs/KOMBI_KANON.md
// Mekânlar: ev (dairen, sabah), kafe (Selin'le), okul (konservatuvarın konser salonu, gece), sokak (konser çıkışı).
// KARAKTERLER: selin, arda, ceren, yigit, anne (telefonda).
// Okunan önceki bayraklar: selin_affet / selin_kopar / selin_duzelt, nota_sen / nota_sus / nota_ceren, konser_evet / konser_hayir / konser_ceren,
//   arda_anlat / arda_sakla, dukkan_ozur, defter_once / defter_yigit / defter_sus, sabah_itiraf, delil_defter, delil_kayit, delil_sikayet.
// Bu bölümün bayrakları:
//   maske_cikar / maske_avukat / maske_kapat       dava tehdidine karşı plan
//   kitap_evet / kitap_hayir                       yayınevinin teklifi
//   ara_kulis / ara_ceren / ara_cik                konser arasında
//   anne_soyle / anne_sakla                        annen arayınca

export const cast = {};

export const bolum8 = {
  start: 'h0',
  nodes: {
    h0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 8 · Maske', on: [], lines: [
      [N, 'Sabah yedi. Bir e-posta. Bir avukatlık bürosu. Başlık: “İhtarname · @KiraciGunlugu hesabının sahibine.” İçinde paragraflar. Hakaret. İftira. Ticari itibarın zedelenmesi. Talep: hesabın sahibinin kimliğinin açıklanması, paylaşımların silinmesi, beş yüz bin lira tazminat.'],
      [N, 'E-posta hesabın iletişim adresine gelmiş. Selin’in iki yıl önce açtığı adres. Kimse adını bilmiyor. Ama bir platform bir mahkeme kararıyla adını verebilir. IP, telefon numarası, kredi kartı.'],
      [N, 'Hakem heyeti iki gün sonra. Ceren’in duruşması. Kaan Bey orada olacak. Bir defter, bir kayıt, otuz sahte şikâyet, bir anakart. Ve bir hesap, dört yüz bin takipçi, bir maske, bir dava.'],
      [N, 'Ve bu akşam Arda’nın konseri. Yeni tarih. Konservatuvarın salonu, Süreyya hâlâ kapalı. İlk solosu.'],
      [N, 'Avukat Nur Hanım bir mesaj atmış dün gece: “İhtarname gelecek. Seçenekler: hesabın sahibi kendisi çıkar, biz savunuruz, anonimlik hakkını mahkemede tartışırız, ya da hesabı kapatırsınız, dava düşmeyebilir ama zayıflar. Sen karar ver.”']],
      ipucu: 'Maske mi, yüz mü, yoksa hiç mi? Hangi yolu seçtiğin, hakem heyetinde ve dört yüz bin kişinin önünde nasıl duracağını belirler.',
      choices: [
        { t: '“Kendim çıkacağım. Adımla, yüzümle. Duruşmadan önce.”', to: 'h0b', set: 'maske_cikar', guven: { hesap: +1, ceren: +1 } },
        { t: '“Nur Hanım savunsun. Anonimlik bir hak. Maske kalsın.”', to: 'h0b', set: 'maske_avukat', guven: { hesap: +1 } },
        { t: '“Hesabı kapatıyorum. Bugün. Dört yüz bin kişi, hoşça kalın.”', to: 'h0b', set: 'maske_kapat', guven: { hesap: -2 } }] },

    h0b: { set: 'ev', mood: 'safak', on: [], lines: [
      [N, 'Nur Hanım’a yazıyorsun. “Kendim çıkacağım.” Cevap bir dakikada geliyor: “Cesur. Ama doğru zamanda. Duruşmadan önce, ama kimse senin hikâyeni senden önce anlatmadan. Bir metin yaz. Ben okurum.” Bir metin. İki yıldır dört yüz bin kişiye metin yazıyorsun. İlk defa kendi adınla.', 'maske_cikar'],
      [N, 'Nur Hanım’a yazıyorsun. “Maske kalsın.” Cevap: “Anlıyorum. Anonimlik bir haktır. Ama bir şey söyleyeyim: hakem heyetinde Ceren’i savunan bir tanık lazım. Gaz gecesini gören. Rakoru gören. Sen oradaydın. Tanık olursan adın kayda geçer. Maske ile tanıklık birlikte olmaz.”', 'maske_avukat'],
      [N, 'Hesabın ayarlarını açıyorsun. “Hesabı devre dışı bırak.” Bir uyarı: “Otuz gün içinde geri dönmezseniz hesabınız kalıcı olarak silinir.” Dört yüz bin takipçi. İki yıl. Ötzi. Nadir Bey. Bir video, sekiz ay önce. Parmağın tuşun üstünde.', 'maske_kapat'],
      [N, 'Basıyorsun. Hesap gidiyor. Bir saat sonra internette bir gürültü: “KiraciGunlugu kapandı!” “Dava yüzünden mi?” “IsıPlus kapattırdı!” Hesap kapandı ama hikâye kapanmadı. Herkes bir şey söylüyor. Senin söyleyeceğin şey artık kimseye ulaşmıyor.', 'maske_kapat'],
      [N, 'Telefonun titriyor. Selin.']],
      next: 'h1' },

    h1: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Öğlen. Selin’in kahvecisi. Selin bu sefer erken gelmiş. Telefonu masada, ekranı yukarı yine. Kırmızı ruj yine. Ama bir şey farklı. Gözleri.', 'selin_affet'],
      [N, 'Öğlen. Selin’in kahvecisi. Selin bu sefer erken gelmiş. Telefonu masada, ekranı yukarı. Kırmızı ruj yok. Gözleri kırmızı. Düzeltme tweet’inden sonra müdürü onu çağırmış. İşten çıkarılmış. Dün.', 'selin_duzelt'],
      [N, 'Öğlen. Bir kahveci. Selin sana mesaj atmış: “Bir dakikanı alacağım. Son kez.” Gelmişsin. Selin köşede. Telefonu ters çevrilmiş. Kırmızı ruj yok.', 'selin_kopar'],
      ['selin', 'Bir teklif var. Benden değil. Bir yayınevinden. Dün aradılar. KiraciGunlugu’nun bir kitabı. Kiracılık, ev sahipleri, ustalar, Ötzi. Senin yazdıkların. Bir de yeni bir bölüm: bu kış. Kombi, usta, gaz gecesi, defter.'],
      ['selin', 'Bir şart var. Kitap senin adınla çıkacak. Anonim değil. Yayınevi bir yüz istiyor. Bir isim. Bir imza günü.'],
      [N, 'Selin kahvesini karıştırıyor. Bakmıyor sana. “Ben bu hesabı iki yıl büyüttüm” diyor. “Şimdi bitmeden bir şey kalsın istiyorum. Bir kitap. Senin adınla. Benim adım hiçbir yerde olmasa da.”'],
      [N, 'Bir kitap. Senin adın. Bir roman yazmaya çalıştığını Ceren’e söylemiştin, ya da söylememiştin. Yıllardır. Kimseye. Şimdi bir yayınevi kapını çalıyor. Ama bir maskenin arkasından değil.']],
      ipucu: 'Bir kitap bir kapı. Açarsan maske düşer, ama bir isim doğar. Kapatırsan maske kalır, ama bir şey eksik kalır.',
      choices: [
        { t: '“Evet. Adımla. Bir de son bölümün adı ‘Usta Kemal’in Defteri’ olsun.”', to: 'h1b', set: 'kitap_evet', guven: { selin: +2 } },
        { t: '“Hayır Selin. Bu hesabın hikâyesi bir kitap olmamalı. Bir özür olmalı.”', to: 'h1b', set: 'kitap_hayir', guven: { ceren: +1 } }] },

    h1b: { set: 'kafe', on: ['selin'], lines: [
      [N, 'Selin başını kaldırıyor. Gözleri dolu. “Usta Kemal’in Defteri” diye tekrarlıyor. “Güzel. Çok güzel.” Telefonunu alıyor, yayınevine yazıyor. Sonra sana bakıyor. “Menajerin olmak istiyorum” diyor. “Bu sefer sorarak.”', 'kitap_evet'],
      [N, 'Selin bir süre bir şey söylemiyor. Sonra gülümsüyor. Küçük, yorgun. “Bir özür” diyor. “Bunu ben düşünemezdim. İki yıl bu hesabı büyüttüm, bir kere bile özür dilemeyi düşünmedim.” Telefonunu ters çeviriyor. İlk defa kendi isteğiyle.', 'kitap_hayir'],
      [N, 'Selin kalkıyor. Montunu giyiyor. Kapıda duruyor. “Bu akşam Arda’nın konseri var değil mi?” diyor. “Ben de geleceğim. Arka sıra. Bir menajer her konseri izler. Belki bir çellistin de menajere ihtiyacı vardır.”'],
      [N, 'Selin gidiyor. Kahvecinin camından onu izliyorsun. Bir taksiye biniyor. Telefonuna bakmadan.']],
      next: 'h1c' },

    h1c: { set: 'ev', on: ['yigit'], lines: [
      [N, 'Öğleden sonra. Kapı çalıyor. Yiğit. Elinde bir kâğıt, buruşuk, el yazısı. “Bir konuşma yazdım” diyor. “Senin için. Maskeyi çıkarırsan diye. Ya da çıkarmazsan diye. İki versiyon.”'],
      [N, 'Yiğit salona giriyor. Kâğıdı açıyor. Okumaya başlıyor, ayakta, bir sahne gibi. “Sevgili takipçilerim. Ben KiraciGunlugu. İki yıldır ev sahiplerini, ustaları, aidatları yazdım. Ama bir ustayı yazmamalıydım.”'],
      [N, 'Yiğit duruyor. Sana bakıyor. “Nasıl?” diyor. Bir şey söylemeden önce devam ediyor. “İkinci versiyon. Sevgili takipçilerim. Ben kimim önemli değil. Ama bir usta var ki önemli.” Yiğit yine duruyor. “Bu daha kötü değil mi?” diyor. “Bu bir şampuan reklamı gibi.”'],
      [N, 'Gülüyorsun. Yiğit de gülüyor. Kanepeye oturuyor. Kâğıdı katlıyor. “Ben yazamam” diyor. “Sen yazarsın. Ama bir şey ekle. Ustamın babasının sözünü. ‘Kombi değişmez, usta değişir.’ Hesaplar da değişmez belki. Sahipleri değişir.”'],
      ['yigit', 'Bir de şunu bil. Ben bu hesabı hâlâ seviyorum. Ötzi’yi hâlâ seviyorum. Ama artık kimin yazdığını biliyorum. Bu daha güzel. Bir sesin bir yüzü olunca daha güzel.'],
      [N, 'Yiğit kâğıdı masaya bırakıyor. Kapıda duruyor. “Akşam konsere geliyorum” diyor. “Ustam zorla götürüyor. Kravat taktırmak istedi. Bende kravat yok. Arda abiden ödünç alacağım. Arda abinin her şeyi iki tane, biri hep kayıp.”'],
      [N, 'Akşam altı. Telefonun çalıyor. Annen. Görüntülü. İzmir. Güneş batıyor arkasında.']],
      next: 'h2' },


    h2: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      ['anne', 'Bak ne gördüm. Komşunun kızı gösterdi. Bir hesap varmış. Kiracı bilmem ne. İstanbul’da bir usta kız binayı kurtarmış. Senin mahallen. Cihangir. Gaz kaçmış. Sen biliyor muydun? Neden bana söylemedin?'],
      [N, 'Annen. İzmir’den. Komşunun kızının telefonundan senin hesabını okumuş. Bilmeden.'],
      ['anne', 'Ben dedim sana. Yetkili servis olsun, garantili olsun. Meğer yetkili servis gaz kaçırmış! Usta kız kurtarmış! Ben bu kızı görmek istiyorum. Senin binana mı geliyor? Tanıştır beni.'],
      [N, 'Annen ekranda bekliyor. Gülümseyerek. Bir hesabı okumuş, bir ustayı sevmiş. Hesabın kimin olduğunu bilmiyor. Bilse ne der? “Gazeteci mi oldun?” der. Ya da gurur duyar. Ya da ağlar. Annen her şeyi aynı anda yapabilir.'],
      [N, 'Yarından sonra adın bir hakem heyetinde, belki bir gazetede. Annen bunu komşunun kızından mı öğrenecek, senden mi?']],
      ipucu: 'Annen bir hesabı seviyor ama sahibini bilmiyor. Ona ne söylediğin, bu hikâyenin son gününde kimin seni nasıl göreceğini belirler.',
      choices: [
        { t: '“Anne, o hesap benim. İki yıldır. Usta kızın adı Ceren. Tanıştıracağım.”', to: 'h2b', set: 'anne_soyle', guven: { hesap: +1 } },
        { t: '“Bilmiyorum anne. Ben de gördüm. Konser var, kapatmam lazım.”', to: 'h2b', set: 'anne_sakla' }] },

    h2b: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Annen ekranda donup kalıyor. Bir saniye. İki. Sonra kahkahayı basıyor. “Sen mi?” diyor. “Ötzi sen misin? Ötzi’yi komşunun kızı bana okudu, ağlayana kadar güldük! Sen mi yazdın?” Sonra ciddileşiyor. “Ev sahibin biliyor mu?” Sonra yine gülüyor. “Nadir Bey’i yazdın mı? Yaz. Ben de okurum.”', 'anne_soyle'],
      ['anne', 'Bir de o usta kızı getir İzmir’e. Bir kombimiz yok ama bir şofbenimiz var. Babanın zamanından. Kimse dokunamıyor. Belki o dokunur.', 'anne_soyle'],
      [N, 'Annen başını sallıyor. “Tamam” diyor. “Konserin güzel geçsin. Kimin konseri? Komşun mu? Çellist mi? Neyse.” Kapatıyor. Ekran kararıyor. Annen bir hesabı seviyor. Sahibinin kim olduğunu bilmeden.', 'anne_sakla'],
      [N, 'Saat yedi buçuk. Konservatuvar. Maçka. Eski bir bina, yüksek tavanlı bir salon, kırmızı kadife koltuklar. İki yüz koltuk. Yarısı dolu. Kar yüzünden insanlar gelmemiş, ya da konser ertelendiği için unutmuşlar.'],
      [N, 'Ön sırada bir koltuk boş, senin için. Arda bir kâğıt koymuş üstüne: “Tavanımın sahibi.” Kâğıdı alıp cebine koyuyorsun. Oturuyorsun.', 'konser_evet'],
      [N, 'Ortalarda bir yere oturuyorsun. Konser davetine “yoğunum” demiştin. Ama geldin. Arda bilmiyor.', 'konser_hayir'],
      [N, 'Ön sırada iki koltuk. Biri senin, biri Ceren’in. Ceren geliyor, tulumla. Gerçekten tulumla. Ama tulum temiz, ütülü. Saçlarını taramış. Yanına oturuyor. “Yağ yok” diyor. “Kontrol ettim.”', 'konser_ceren'],
      [N, 'Arka sırada Selin. Bir köşede Yiğit, Ceren’in zorla getirdiği, telefonuyla, ekran parlak, Ceren dönüp bakınca kapatıyor. Bülent Abi bile gelmiş, kedisiz.'],
      [N, 'Işıklar sönüyor. Sahnede bir sandalye, bir nota sehpası, bir çello. Arda çıkıyor. Siyah gömlek, siyah pantolon, çoraplar aynı renk. Seyirciye eğiliyor. Seni görüyor. Gülümsüyor.']],
      next: 'h3' },

    h3: { set: 'okul', mood: 'gece', on: ['arda', 'ceren'], lines: [
      [N, 'Arda çalıyor. İlk parça. Bilmediğin bir parça. Sonra ikinci. Sonra üçüncü. Salon nefesini tutmuş. Arda’nın yüzü sahne ışığında, gözleri kapalı.'],
      [N, 'Sonra son parça. Arda bir an duruyor. Seyirciye bakıyor. Konuşuyor, mikrofonsuz, salon küçük. “Son parça” diyor. “Altı aydır çalıştığım. Bestecisi yarım bırakmış. Ben de hep yarıda bıraktım. Bir kar gecesi bir komşum sonunu yazdı.”', 'nota_sen'],
      [N, 'Sonra son parça. Arda bir an duruyor. “Son parça” diyor. “Bestecisi yarım bırakmış. Ben de yarıda bırakacağım. Bir kar gecesi bir komşum bana sessizliğin de bir son olabileceğini öğretti.”', 'nota_sus'],
      [N, 'Sonra son parça. Arda bir an duruyor. “Son parça” diyor. “Bestecisi yarım bırakmış. Bir kar gecesi bir usta bir kombi anahtarıyla bir ritim tuttu. O ritimle bitireceğim.” Ceren yanında kıpkırmızı. Cebinden bir anahtar çıkarıyor. Getirmiş.', 'nota_ceren'],
      [N, 'Altı aydır tavandan duyduğun parça. Şimdi bir salonda. O notaya geliyor. Ve...'],
      [N, 'Senin mırıldandığın notalara geçiyor. Sonra Arda’nın kendi yazdıklarına. Parça bitiyor. Bir sonla. Salon bir an sessiz. Sonra ayağa kalkıyor.', 'nota_sen'],
      [N, 'Duruyor. Bir sessizlik. Uzun. Bir dakika. Salonda kimse kıpırdamıyor. Sonra Arda yayı indiriyor. Bitti. Salon alkışa boğuluyor. Bir sessizliğe alkış.', 'nota_sus'],
      [N, 'Ceren anahtarı koltuğun demirine vuruyor. Tın. Tın. Salon dönüp bakıyor. Arda o ritimle çalmaya devam ediyor. Bir usta ve bir çellist, bir salonda. Parça bitiyor. Salon ayağa kalkıyor. Bir kısmı Ceren’e alkışlıyor.', 'nota_ceren'],
      [N, 'Ara. Işıklar yanıyor. Arda kulise çekilmiş. Ceren yanında ya da salonun öbür ucunda. Saat dokuz. Yarın hakem heyeti, saat on. Bir metin yazman lazım belki. Ya da bir tanıklık hazırlaman.'],
      [N, 'Bir kulis kapısı, bir koltuk, bir çıkış.']],
      ipucu: 'Konserin arası. Kimin yanına gittiğin, bu hikâyenin sonunda kimin yanında olacağını büyük ölçüde belirleyecek.',
      choices: [
        { t: 'Kulise git. Arda’yı tebrik et.', to: 'h3b', set: 'ara_kulis', guven: { arda: +2 } },
        { t: 'Ceren’in yanında kal. Konuşmasan da.', to: 'h3b', set: 'ara_ceren', guven: { ceren: +2 } },
        { t: 'Sessizce çık. Yarın için bir metin yazman lazım.', to: 'h3b', set: 'ara_cik', guven: { hesap: +1 } }] },

    h3b: { set: 'sokak', mood: 'gece', on: ['arda', 'ceren'], son: true, lines: [
      [N, 'Kulis. Dar, bir ayna, bir çello kılıfı. Arda aynanın önünde, yüzünü yıkamış, terli. Seni görünce dönüyor. Bir şey söylemiyor. Sana sarılıyor. Çello kokusu, ter, yay reçinesi. Bırakmıyor.', 'ara_kulis'],
      ['arda', 'Gördün mü? Sona kadar çaldım. Sahnede. İki yüz kişinin önünde. Altı ay. Sen olmasan... Bilmiyorum. Bir kombi bozuldu, bir petek patladı, bir tavan ıslandı. Hepsi seni kapıma getirmek içinmiş galiba.', 'ara_kulis'],
      [N, 'Ceren’in yanında kalıyorsun. Salon boşalıyor, insanlar fuayeye. Ceren kıpırdamıyor. Sahneye bakıyor, boş sandalyeye, çelloya. Sonra sana. “Babam müziği severdi” diyor. “Atölyede radyo hep açıktı. Klasik. Kombilere iyi gelir derdi.”', 'ara_ceren'],
      [N, 'Ceren elini koltuğun koluna koyuyor. Seninkinin yanına. Bir parmak arası. Sonra parmak arası kapanıyor. Ceren bakmıyor. Sahneye bakıyor. Ama eli orada.', 'ara_ceren'],
      [N, 'Sessizce çıkıyorsun. Maçka’nın soğuğu. Yokuş. Taksi. Eve. Laptop. Boş bir sayfa. İmleç yanıp sönüyor. Yarın sabah onda bir hakem heyeti. Bir metin. Kendi adınla ya da adsız. Yazmaya başlıyorsun. Durdurmadan.', 'ara_cik'],
      [N, 'Telefonun titriyor. Arda: “Neredesin? Seni aradım fuayede.” Ceren: “Gittin mi? Yarın onda görüşürüz. Gelecek misin?” İkisine de cevap vermiyorsun. Henüz. Yazıyorsun.', 'ara_cik'],
      [N, 'Gece yarısı. Telefonun titriyor. Avukat Nur Hanım.'],
      [N, 'Nur Hanım yazıyor: “IsıPlus duruşmaya ek bir dilekçe vermiş. Sahte şikâyetlerin IP adresinin kendi bayilerinin misafir ağı olduğunu kabul ediyorlar ama ‘müşterilerimiz bayide şikâyet yazdı’ diyorlar. Bir de: KiraciGunlugu’nun sahibinin duruşmaya çağrılmasını istiyorlar. Tanık olarak. Ya da sanık olarak. Kimse yarın saat onda.”'],
      [N, 'Ve Yiğit’ten bir mesaj, gece yarısından sonra: “Ustam uyuyamıyor. Babasının defterini okuyor yine. Bir sayfada durdu, kırmızı kalemle bir şey yazmış babası, en son sayfada. Ustam bana okudu. ‘Kaan’a: Hâlâ bekliyorum.’ 2023. Ölmeden bir ay önce.”'],
      [N, 'Yarın saat on. Bir hakem heyeti. Bir defter. Bir hesap. Bir isim.']],
      gelecek: 'Hakem heyetinde Kaan Bey bir ismi istiyor, Ceren bir defteri masaya koyuyor ve sen bir kapının önünde duruyorsun: içeri adınla mı gireceksin, maskeyle mi?' }
  }
};
