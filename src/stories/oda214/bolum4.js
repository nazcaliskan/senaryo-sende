import { N } from '../_ortak.js';

// Oda 214’te Biri Eksik · Bölüm 4: "Sabaha Karşı"
// Cumartesi sabahı Haydar Bey danışmada. Ona ne söylendiği; pansiyonda bir hafta kalacak. Moda'nın ara sokakları, Sabah Fırını,
// Remzi Usta: Ekin nisandan beri gece vardiyasında, gittiği gece iki gece un çuvallarının arasında uyudu, dün gece dördde ücretini
// aldı. Arka odada Ekin'in hâlâ ders çalıştığı notlar. Kadıköy iskelesinde martılara simit atan Haydar Bey. Gece danışmada
// "Doktor Ekin'e" pastası. 03:17'de Fısıltı Kutusu oyuncunun fırın kapısındaki fotoğrafını atar (düğüm delil: saat_317).
// Pazartesi sabahı Haydar Bey öğrenci işlerinden arar.
//
// Mekânlar: apartman (C Blok girişi, danışma), sokak (Moda'nın ara sokakları, sabah), kafe (Sabah Fırını'nın içi ve arka odası),
//   iskele (Kadıköy iskelesi).
// Önceki bölümlerden okunan bayraklar: baba_yalan, baba_dogru, baba_sessiz, firin_paylas, firin_plan, firin_aradi, su_davet,
//   su_sordu, kapi_sarp, kapi_ilgaz, istek_tren, istek_ilgaz, istek_sarp, grup_soru, grup_su, denetim_yalan, denetim_sure,
//   denetim_dogru, herkez_buldu, herkez_sir, dm_ekran, nurten_cay, atki_verdi, gece_yaninda, sir_paylasti, anne_ekin.
// Bu bölümün bayrakları:
//   haydar_yalan / haydar_erken / haydar_dogru    babaya ilk cevap
//   pasta_aldi / numara_verdi / soz_verdi         babayla veda
//   bekledi / yalniz / su_aradi                   Moda'da, fırına girmeden
//   remzi_fis / remzi_baba / remzi_profesor       Remzi Usta'yı ikna
//   not_birakti / foto_cekti / dokunmadi          arka odada Ekin'in köşesi
//   haydar_iskele / saklandi / sesli_mesaj        iskelede Haydar Bey
//   dilim_sakla / kat_pasta / pasta_foto          gece, pasta
//   kagit_sordu / kagit_bekle / el_tuttu          Ilgaz'ın cebindeki kâğıt
//   su_hikaye / baris_cevrimici / sarp_mesaj      03:17 fotoğrafından sonra kime bakıldığı

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g4soguk; görev o4_iz, yan o4_yan. d5 süreli karar (varsayılan saklandi).
//   d7 bölündü: Ilgaz’ın kâğıdı d7’de, gece danışma d7b’de. Arada g4sohbet (sohbet): akşam Sarp yazıyor, “Gece Yarısı Dersi”, istek kâğıdı ->
//     g4_sarp_istek / g4_sarp_sessiz (d7b’de danışmanın radyosunda anılır)
//   d7b -> g4ara (ara): pasta kesilmeden Nurten Abla “mumsuz olmaz” der; vazoda mum, kaloriferde kibrit -> g4_mum / g4_mumsuz (d8’de anılır) -> d8
export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Ilgaz kırk iki gönderiyi basmış. Hepsi 03:17’de.'],
    ['On dokuz gönderide aynı yazım hatası: “herkez.”', 'herkez_buldu'],
    ['Montunun cebinde bir fırın fişi çıktı: “Aferin çocuğum. R.” Arkasında: “Eve.”'],
    ['Nurten Abla denetimde bir hafta süre kopardı.', 'denetim_sure'],
    ['Su kütüphanede ağzından kaçırdı: Esenyurt.'],
    ['Cumartesi sabahı danışmada bir adam, elinde pasta kutusu: “Ekin nerede?”']],
  gorevler: [
    { id: 'o4_iz', ad: 'Ekin’in izini sür', alt: 'Ekin’in babası danışmada, elinde pasta. Moda’da bir fırın, bir fiş, bir “R.”',
      adimlar: [{ id: 'dogru', ad: 'Haydar Bey’e doğruyu söyle' }, { id: 'remzi', ad: 'Remzi Usta’nın güvenini kazan' }, { id: 'kose', ad: 'Ekin’in köşesine bir not bırak' }, { id: 'pasta', ad: 'Ekin’in payını sakla' }], gerek: 3,
      odul: { set: 'o4_iz', guven: { nurten: +1 }, not: 'Nurten Abla buzluğa bir peçete daha koydu: “E. Kimse dokunmasın.”' } },
    { id: 'o4_yan', ad: 'Doğum günü geçmesin', yan: true, alt: 'Ekin yok ama günü var. Gece yarısına az kaldı.',
      adimlar: [{ id: 'haydar', ad: 'Haydar Bey’e numaranı bırak' }, { id: 'sarp', ad: 'Sarp’a içini aç' }, { id: 'mum', ad: 'Pastaya bir mum bul' }], gerek: 2,
      odul: { not: 'Danışmanın camına biri buğuyla “E.” yazdı. Sabaha kadar silinmedi.' } }],
  nodes: {
    g4soguk: { set: 'iskele', soguk: true, lines: [
      [N, 'Kadıköy iskelesi. Martılar bir adamın tepesinde halka çiziyor.'],
      [N, 'Adam simit atıyor. Her atışta dudakları bir isim söylüyor gibi kıpırdıyor.'],
      [N, 'Bir bank ötede biri elindeki fırın poşetini çantasına sokmaya çalışıyor. Poşet sığmıyor.'],
      [N, 'Bu iskeleden önce danışmaya bir pasta kutusu girecek. Cumartesi, sabah beşi otuz yedi geçe.']],
      next: 'd0' },

    d0: { set: 'apartman', mood: 'safak', bolum: 'Bölüm 4 · Sabaha Karşı', on: ['haydar', 'nurten'], lines: [
      [N, '“Ekin nerede?” İki kelime. Adam bunu söylerken pasta kutusunu göğsüne biraz daha çekiyor.'],
      [N, 'Camın arkasında Nurten Abla nefesini tutmuş. Kalemi topuzunda, elleri tezgâhta, kıpırdamıyor.'],
      [N, 'Saat 05:37. Moda’daki fırında Ekin’in vardiyası yirmi üç dakika sonra bitiyor. Kılıfının arkasında iki kâğıt var: biri “gerisini söyleme” diyor, öbürü gerisini söylüyor.'],
      [N, 'Haydar Bey’in gözleri Ekin’in gözleri. Aynı yorgunluk. Ama Ekin’inkiler bir şey saklarken kapanır, bunlar sonuna kadar açık. Saklamayı hiç öğrenmemiş gözler.'],
      [N, 'Yerde bir poşet: ceviz, kuru kayısı, bezle bağlı bir kavanoz bal. Bezin üstünde annenin el yazısı: “Ekin, sabah aç karnına.”'],
      ['haydar', 'Annesi pastayı yaparken üç kere oturdu. Ayakta duramıyor daha. Ama “ben yapacağım” dedi. Krema elinden kaydı, doktor yazısı eğri oldu. Ekin görürse güler. Hep annesinin yazısına güler.'],
      [N, 'Kapağı biraz aralıyor. Erimiş sarı krema ve “Doktor Ekin’e.” D kocaman, harfler küçülerek gidiyor. Laptopta fotoğrafını görmüştün. Gerçeği daha eğri, daha güzel.'],
      [N, 'Kapağı kapatıp kurdeleyi düzeltmeye çalışıyor, beceremiyor. Parmakları kalın, çatlak. Kurdeleye değil kazmaya alışık eller.'],
      ['haydar', 'Kapıda bekledim çünkü uyandırmak istemedim. Ekin küçükken de uyandırmazdım. Sabah ezanında uyanırdı zaten, kendi kendine. Kalkar, kitabını açardı. Köyde bir tek bizim evin ışığı yanardı o saatte.'],
      [N, 'Kendi kendine gülüp boğazını temizliyor, ceketinin iç cebinden katlanmış bir yerel gazete sayfası çıkarıyor.'],
      [N, 'Sayfanın ortasındaki fotoğrafta cüppeli Ekin lise mezuniyetinde, takım elbiseli, göbekli bir adamla tokalaşıyor. Başlık iri harflerle: “Yıldız Vakfı’ndan Köyümüzün Gururuna Tam Burs.”'],
      ['haydar', 'Hacı Yıldız. Rahmetli olmadan önce kurmuş vakfı. Her ay yatırırlar. Ekin hepsini bize yolluyor. Kendine bir şey bırakmıyor. Ben diyorum, “Yavrum sen de ye.” “Yiyorum baba” diyor. Yemiyor. Biliyorum. Zayıflamış sesinden.'],
      [N, 'Mavi defterdeki sütun aklına geliyor: Yıldız, “Dokunulmadı.” Haydar Bey eve gelen paranın burs olduğunu sanıyor. Ekin ise o paranın fırından geldiğini biliyor. Arada bir defter var.'],
      [N, 'Ekin’in ağzından yazdığın o mesaj geliyor aklına. Haydar Bey telefonunu çıkarıp ekranı gösteriyor: “Cumartesi görüşürüz” ve yanında babanın attığı bir kalp.', 'baba_yalan'],
      [N, 'Haydar Bey telefonunu çıkarıp senin kendi adınla yazdığın mesajı gösteriyor. “Size ulaşacak yazıyor” diyor, kızgın değil. “Ulaşmadı. Ben ulaştım.”', 'baba_dogru'],
      [N, 'Haydar Bey telefonunu gösteriyor. Ekin’le konuşmasının son ekranı. Kendi mesajları alt alta, cevapsız, en sonda da tek başına bir soru işareti. Bunu gördüğünü biliyorsun, o gece laptop açıktı.', 'baba_sessiz'],
      [N, 'Nurten Abla camın arkasından bir şey diyecek gibi olup sana bakıyor. Bu konuşmada onun yeri yok, senin var. Kalemini topuzundan çıkarıp bir şey yazacakmış gibi tutuyor ama hiçbir şey yazmıyor.'],
      [N, 'Kendi babanı düşünüyorsun. Sivas’ta şimdi çay demliyordur. Her sabah aynı mesajı atar: “Günaydın, Allah utandırmasın.” Bu sabah daha gelmedi.'],
      [N, 'Kapının camından dışarısı griye dönüyor ve bahçedeki bankta kedi beliriyor. Ekin’in dönüş saati, altıyı yirmi geçe, yaklaşıyor. Bugün de gelmeyecek.'],
      [N, 'Haydar Bey kutuyu bırakmadan merdivenin başına, ikinci kata çıkan basamaklara bakıyor ve bekliyor. Ne diyeceksin?']],
      ipucu: 'Bu adam on altı saat yol geldi. Ona söyleyeceğin ilk cümle, bu haftanın geri kalanında senden ne bekleyeceğini belirler.',
      choices: [
        { t: '“Ekin hastanede. Staj. Gece nöbeti. Akşama döner.”', to: 'd1', set: 'haydar_yalan', guven: { ekin: +1 } },
        { t: '“Ekin erken çıktı. Bir işi vardı. Ben şimdi onun yanına gidiyorum, söylerim.”', to: 'd1', set: 'haydar_erken' },
        { t: '“Haydar Bey, Ekin bir haftadır yurtta değil. Nerede olduğunu bilmiyorum. Ama arıyorum.”', to: 'd1', set: 'haydar_dogru', guven: { ekin: -1, nurten: +1 }, adim: 'o4_iz.dogru' }] },

    d1: { set: 'apartman', mood: 'safak', on: ['haydar', 'nurten'], lines: [
      [N, 'Haydar Bey’in yüzü bir an aydınlanıyor. “Hastanede. Staj” diyor ve kelimeyi ağzında tutup tadına bakıyor. “Doktor oluyor yani. Daha şimdiden.” Camın arkasında Nurten Abla gözlerini kapatıyor.', 'haydar_yalan'],
      [N, 'Haydar Bey başını sallıyor. “İşi. Ekin’in hep bir işi vardır. Küçükken de. Bir de tavuklara bakar, bir de kardeşine ders verirdi.” Sana bakıyor: “Söyle ona. Babası pastayla geldi de.”', 'haydar_erken'],
      [N, 'Haydar Bey uzun süre susuyor. Sonra on altı saattir bırakmadığı kutuyu ilk kez koltuğa koyuyor. Elleri boşalınca ne yapacağını bilemiyor, ceketinin düğmesine gidiyor.', 'haydar_dogru'],
      [N, 'Ellerinden biri koltuğun kolunu bulup sıkıyor. “Bir haftadır. Bir haftadır her akşam iyiyim baba mı diyordu? Kim diyordu?” Cevabı beklemiyor. Kendi sorusundan korkmuş gibi.', 'haydar_dogru'],
      [N, 'Nurten Abla camı açıp “Haydar Bey, bir çay daha” diyor ve bu sefer bardağı sehpaya değil, doğrudan adamın eline veriyor. Adam alıyor, içmiyor. Bardağı tutmak ona yetiyor.'],
      [N, 'Çayından bir yudum alıp gözlerini kısıyor. “İstanbul’un çayı da başka. Ekin ilk geldiğinde yazmıştı: baba burada çayı su gibi içiyorlar. Alıştı herhâlde.”'],
      [N, 'Telefonuna “Hanım”dan mesaj geliyor. Tek parmakla, harf harf cevap yazıyor: “Vardım. Ekin uyuyor. Görmedim daha.” Ekranın yansıması camda.'],
      ['haydar', 'Ben bir hafta buradayım. Kadıköy’de bir pansiyon var, köyden bir tanıdığın yeri. İskelenin arkasında. Ekin’i görmeden dönmem. Annesine söz verdim. Pastayı yedireceğim.'],
      [N, 'Ceketinin cebinden bir kart daha çıkarıyor, Huzur Pansiyon. Arkasına tükenmez kalemle, iri harflerle kendi numarasını yazmış. Sana uzatıyor.'],
      [N, 'Koltuktaki kutuya bakıyor. Pasta pansiyonda bir hafta bekleyemez, krema bozulur. Bunu ikiniz de biliyorsunuz.'],
      ['haydar', 'Pastayı... Burada bırakayım mı? Ekin gelince bulsun. Benim pansiyonda dolap yok. Ekin’in dolabı vardır.'],
      [N, 'Nurten Abla danışmanın arkasındaki küçük buzdolabını gösteriyor. İçinde personelin öğle yemekleri, bir kavanoz turşu ve kendi ilaçları var. “Buraya sığar” diyor.'],
      [N, 'Senin getirdiğin pestil hâlâ orada, buzdolabının kapağında. Nurten Abla bir haftadır her sabah ondan bir dilim kesiyor.', 'nurten_cay'],
      [N, 'Haydar Bey kalkıp yol çantasını alıyor, kapıya doğru iki adım atıp duruyor. Sonra geri dönüp sana bakıyor, ilk kez seni gerçekten görür gibi.'],
      [N, 'Yol çantasından bir pijama, bir tıraş takımı ve “Ekin, belgeler” yazılı bir dosya görünüyor. Bir babanın, bir çocuğun bütün hayatını bir dosyaya sığdırma çabası.'],
      ['haydar', 'Sen de bir yerden gelmişsin. Belli. Bu şehre ait değilsin daha. Ekin de ait değildi. İlk yıl her gece aradı. Sonra aramaz oldu. “Alıştım baba” dedi. Alışmak iyi bir şey mi, bilemedim.'],
      [N, 'Kapının camından ilk güneş giriyor ve Haydar Bey’in gölgesi danışmanın camına, Nurten Abla’nın yüzünün üstüne düşüyor. Nurten Abla kıpırdamıyor.'],
      [N, 'Haydar Bey pansiyonun kartını hâlâ uzatıyor, pasta kutusu koltukta bekliyor. Ne yapacaksın?']],
      ipucu: 'Bu adamla bir bağ kurabilirsin ya da ondan uzak durabilirsin. Ona bir söz vermek, sözünü tutamazsan ağır olur.',
      choices: [
        { t: 'Pasta kutusunu al: “Ben saklarım. Ekin’in dolabında değil. Kendi elimde.”', to: 'd2', set: 'pasta_aldi', guven: { nurten: +1 } },
        { t: 'Kartı al, kendi numaranı da arkasına yaz, geri ver: “Bir şey olursa beni arayın.”', to: 'd2', set: 'numara_verdi', adim: 'o4_yan.haydar' },
        { t: '“Ekin’i size getireceğim. Söz veriyorum. Bu hafta.”', to: 'd2', set: 'soz_verdi', guven: { ekin: -1 }, toast: 'Haydar Bey elini kalbine koydu.' }] },

    d2: { set: 'sokak', mood: 'safak', on: ['ilgaz?bekledi'], lines: [
      [N, 'Kutuyu alıyorsun. Hiç hafif değil, bir otobüs yolculuğu ağırlığında. Haydar Bey bir şey diyecek oluyor, sadece “Kreması çabuk erir” diyor. Nurten Abla kutuyu buzdolabına koyuyor.', 'pasta_aldi'],
      [N, 'Kartın arkasına kendi numaranı yazıyorsun. Haydar Bey kartı cüzdanına, ehliyetinin önüne koyuyor. “Şimdi benim de oda arkadaşım oldu” diyor, gülüyor. Ekin’in gülüşüyle.', 'numara_verdi'],
      [N, 'Haydar Bey elini kalbine koyuyor: “Sözün söz.” Sonra elini sıkıyor. Avucu sıcak, kuru. Bıraktığında elinde sözün ağırlığı kalıyor.', 'soz_verdi'],
      [N, 'Sabah yedi, Moda. Islak, eğimli sokaklar. Bir manav tezgâh kuruyor, bir kedi apartman kapısının açılmasını bekliyor. Onun da randevusu var belli.'],
      [N, 'Burnuna önce deniz kokusu, sonra başka bir koku geliyor. Sıcak, tatlı, buğulu. Ekmek. Ekin’in üstünden yayılan, Nurten Abla’nın her sabah altıyı yirmi geçe duyduğu koku.'],
      [N, 'Sokağın köşesinde, boyası dökülmüş eski bir tabela: “Sabah Fırını. 1974’ten beri.” Vitrinde tepsi tepsi simit, poğaça, açma var, camın içi buğulu. Kapı kapalı ama içeride ışık yanıyor.'],
      [N, 'Fırının yan duvarındaki bacadan çıkan beyaz duman sabahın griliğine karışıyor, tıpkı Ekin’in kitabının kenarındaki çizim gibi. Dumanın içindeki küçük ay da şimdi gerçek gökyüzünde, solmaya başlamış.'],
      [N, 'Telefonun titriyor. Ilgaz: “Uyumuşum. Affet. Yoldayım. On beş dakika. Bekle beni, tek girme.” Ardından bir mesaj daha: “Lütfen.”', 'firin_paylas'],
      [N, 'Sarp’tan da saat altıda atılmış bir mesaj var: “Radyodan yeni çıktım. Bu sabah gelemeyeceğim. Bir şey var, sonra anlatırım. Dikkatli ol.” Bir şey var. Sarp’ın her şeyinde bir şey var.', 'firin_paylas'],
      [N, 'Telefonun ekranında alarm hâlâ duruyor, “Profesör.” Bu sabah yalnızsın ve bunu sen seçtin: bir alarm, bir fiş ve bir sokak.', 'firin_plan'],
      [N, 'Gece fırını aradığında telefonu açan sesi hatırlıyorsun, “Burada Ekin diye biri yok. Olmadı da.” Titreyen o “olmadı da”nın sahibi şimdi bu camın arkasında.', 'firin_aradi'],
      [N, 'Fırın kapısının yanındaki bankta boş bir kâğıt bardak. Üstünde tek harf: “E.” Kimin olduğu yazmıyor. Ama belli.'],
      [N, 'Sokağın yukarısında bir kapı açılıyor, gri değil siyah kapüşonlu biri hızla çıkıp köşeyi dönüyor. Kalbin bir an duruyor, sonra yeniden başlıyor. Değildi, değil miydi?'],
      [N, 'Sokağın aşağısından, deniz tarafından bir deklanşör sesi geliyor, ya da bir telefonun. Dönüp bakıyorsun ama kimse yok, yalnızca bir çöp kutusunun kenarında son derece masum görünen bir martı.'],
      [N, 'Fırının içinde bir gölge kıpırdıyor. Beyaz önlüklü bir adam vitrine bir tepsi taşıyor ve kapıdaki tabelayı çeviriyor: “Açık.” Ne yapacaksın?']],
      ipucu: 'İçeri girmenin zamanı. Yalnız mı, biriyle mi? Yanında kim olursa, içeride duyduklarını o da duyacak.',
      choices: [
        { t: 'Banka otur. Ilgaz’ı bekle. On beş dakika.', to: 'd3', set: 'bekledi', guven: { ilgaz: +1 } },
        { t: 'Kapıyı it. Şimdi. Yalnız.', to: 'd3', set: 'yalniz', guven: { ekin: +1 } },
        { t: 'Su’yu ara: “Sen Moda’yı bilir misin? Bu fırını?”', to: 'd3', set: 'su_aradi', guven: { su: -1 } }] },

    d3: { set: 'kafe', on: ['remzi', 'ilgaz?bekledi'], lines: [
      [N, 'Banka oturuyorsun. Ilgaz on iki dakikada, koşarak geliyor. Fermuarı açık, nefesi buğu. Atkısını uzatıyor: “Boynun yine açık.” Fırına bakıyor: “Hazır mısın?”', 'bekledi'],
      [N, 'Kapıyı itiyorsun, çan çalıyor. Ilgaz’a “İçerideyim” yazıyorsun. Hemen cevap: “Tamam. Birazdan dışarıdayım.” Bir ünlem, bir kalp, sonra kalp siliniyor.', 'yalniz'],
      [N, 'Su sabahın yedisinde ilk çalışta açıyor. Sesi uyanık, uykudan değil, başka bir şeyden yeni çıkmış gibi. “Moda mı? Hangi fırın?” Adını söyleyince uzun bir sessizlik. “Bilmiyorum. Hiç gitmedim. Kapatmam lazım.” Kapatıyor.', 'su_aradi'],
      [N, 'İçerisi o kadar sıcak ki gözlüklü olsan camların buğulanırdı. Tavandan iki ampul sarkıyor, duvardaki saatin yanında bir çerçeve var. Çerçevede bu fırının önünde duran genç bir adam, 1974.'],
      [N, 'Tezgâhın arkasında Remzi Usta, fırının sahibi. Beyaz önlük, beyaz bıyık, beyaz kaşlar. Un mu yaş mı, belli değil. Simitleri vitrine diziyor, her birini bir milim düzeltiyor.'],
      ['remzi', 'Buyur. Simit sıcak. Poğaça sıcak. Açma beş dakikaya.'],
      [N, 'Bunu sana bakmadan söylüyor, sonra bir saniyeliğine bakıyor. Elindeki simit tepside bir milim yamuk kalıyor ve düzeltmiyor.'],
      [N, 'Tezgâhın üstünde anteni bantlı, eski, gümüş bir radyo kısık sesle doksan sekiz nokta dördü çalıyor. Gece programının tekrarı, Sarp’ın uzaktan gelen sesi: “...ama siz yine de not alın.”'],
      [N, 'Gece radyoyu arayıp bir şarkı istemiştin. Bu fırındaki bu radyo o gece de açıktı. Şarkını kim duydu acaba?', 'istek_tren'],
      [N, 'O gece radyoya bisikletli bir şarkı istemiştin ve Ilgaz bu sabah fırına girerken farkında olmadan o şarkının melodisini ıslıkla çalıyor.', 'istek_ilgaz'],
      [N, 'O gece radyoya şarkı değil standart sapma sormuştun, Sarp da cidden anlatmıştı. Belki bu fırın da dinledi. Remzi Usta’nın istatistiği senin sayende artmış olabilir.', 'istek_sarp'],
      [N, 'Duvarda bu ayın takvimi. Her günün içinde kurşun kalemle bir harf, çoğunda “E.” Son yedi gün boş. Bugünün kutusunda kâğıdı delen bir soru işareti.'],
      ['remzi', 'Sen gece telefon eden misin? Sesin benziyor. Ben sesleri unutmam. Ekmeği de sesinden anlarım, piştiyse çıtırdar.'],
      [N, 'Remzi Usta ellerini önlüğüne siliyor ve elleri silindikçe daha da unlanıyor. Tezgâha yaslanıyor. Gözleri yaşlı ama keskin.'],
      ['remzi', 'Burada Ekin diye biri yok dedim. Yine diyorum. Kimse yok. Ben buraya tek başıma bakarım. Elli yıldır. Bir de kedim var. Adı Hamur.'],
      [N, 'Tezgâhın altından turuncu bir kedi başını uzatıyor, Hamur. Ekin’in pervazındaki taşta Moda yazıyordu. Kitabındaki çizimde bir kedi var mıydı, hatırlamıyorsun.'],
      [N, 'Kılıfın arkasındaki fiş, “Aferin çocuğum. R.” Remzi Usta’nın gözleri tezgâhtaki ellerine, ellerinin yanındaki kaleme kayıyor. Kıvrık, iri bir imzayı rahatlıkla atabilecek bir kalem.'],
      [N, 'Tezgâhtaki kâsede bozuk paralar ve küçük, katlanmış kâğıtlar var. Birinin üstünde “Veresiye, Mehmet abi, 3 simit” yazıyor, bir başkasının üstünde altı çizili bir kural: “Öğrenciler, borç yok.”'],
      [N, 'Remzi Usta kimse istemediği hâlde bir simidi kâğıda sarıp kenara koyuyor, her sabah yaptığı gibi. Kâğıda bir şey yazmıyor ama simit oraya ait gibi duruyor, kimsenin oturmadığı bir sıra gibi.'],
      [N, 'Remzi Usta bekliyor. Bir müşteri girip iki simit alıp çıkıyor, kapının çanı çalıyor, sonra yine sessizlik ve radyo. Ne yapacaksın?']],
      ipucu: 'Remzi Usta Ekin’i koruyor. Kapıyı aralatmanın birkaç yolu var. Ama hepsi farklı bir kapıyı aralar.',
      choices: [
        { t: 'Fişi tezgâhın üstüne koy: “Aferin çocuğum. R. Bunu siz yazdınız.”', to: 'd4', set: 'remzi_fis', guven: { ekin: +1 }, adim: 'o4_iz.remzi' },
        { t: '“Ekin’in babası İstanbul’da. Pastayla geldi. Ekin’i arıyor.”', to: 'd4', set: 'remzi_baba' },
        { t: '“Profesör iyi. Üç günde bir, bir bardak. Fazla değil.”', to: 'd4', set: 'remzi_profesor', guven: { ekin: +1 }, toast: 'Remzi Usta’nın bıyığı kıpırdadı.', adim: 'o4_iz.remzi' }] },

    d4: { set: 'kafe', on: ['remzi', 'ilgaz?bekledi'], lines: [
      [N, 'Fişi tezgâha koyuyorsun. Remzi Usta kendi el yazısına uzun uzun bakıyor, sonra fişi parmağıyla sana geri itiyor. “Ben her çocuğa aferin derim” diyor, ama sesi artık aynı ses değil.', 'remzi_fis'],
      [N, 'Remzi Usta’nın elleri tezgâhta kalıyor. “Babası. Pastayla” diyor. Gözü duvardaki kendi gençlik fotoğrafına kayıyor. “Benim babam da gelirdi. Eli boş gelmezdi.” Önlüğünü çıkarıyor.', 'remzi_baba'],
      [N, 'Remzi Usta’nın önce bıyığı kıpırdıyor, sonra sessizce gülüyor. “Profesör. Bana dedi ki, biri gelir de Profesör’ü bilirse, doğru kişi odur.” Tezgâhın kapağını kaldırıyor: “Gel.” Bir kaktüs hiç bu kadar iyi parola olmamıştı.', 'remzi_profesor'],
      [N, 'Remzi Usta kapıya gidip sabahın en yoğun saatinde tabelayı yeniden “Kapalı”ya çeviriyor, sonra tezgâhın arkasındaki kapıyı açıyor.'],
      ['remzi', 'Nisandan beri buradaydı. Gece on ikiden sabah altıya. Bir gün bile aksatmadı. Bayramda bile. Hamuru benden iyi yoğurur. Bunu ona söylemedim. Şımarmasın.'],
      [N, 'Arka odada fırının ağzı: kocaman, taş, içi kıpkırmızı. Duvar boyu un çuvalları. Köşede, çuvalların arasında katlanmış bir battaniye ve bir yastık.'],
      ['remzi', 'Bir hafta önce geldi. Gece dördü yirmi geçe. Vardiyası yoktu o saatte, yarım saat önce çıkmıştı. Geri geldi. Sırtında çanta. Hiçbir şey demedi. “Usta, iki gece burada kalabilir miyim” dedi. Ben de “Kal” dedim. Başka ne diyeceğim?'],
      [N, 'Battaniyenin yanındaki taburede bir moleküler biyoloji kitabı var, sayfalarının arasından üç renkte yapışkan not taşıyor. Ekin’in üç renkli kalemi.'],
      [N, 'Kitabın altında mavi değil kareli bir defter açık duruyor. Sayfa sayfa notlar, çizimler, formüller. En son sayfanın tarihi üç gün önce.'],
      ['remzi', 'Gündüz uyurdu. Gece çalışırdı. Vardiya arasında bir saat mola verirdim; o saatte bu kitabı okurdu. Ben sorardım, “Okulun yok mu senin?” “Var usta” derdi. “Okulum burası şimdilik.”'],
      [N, 'Kaydını donduran biri neden her gece ders çalışır? Kitabın kenarlarında Ekin’in el yazısı var, “Final”, “Sorulabilir”, “Hocaya sor”. Hangi hocaya, hangi final?'],
      ['remzi', 'İki gece kaldı. Sonra gitti. Dün gece dörtte geldi, haftalığını aldı. Bir de dedi ki, “Usta, biri gelir de sorarsa, Ekin yok de. Ama Profesör’ü sorarsa...” Neyse. Sen biliyorsun gerisini.'],
      [N, 'Remzi Usta battaniyenin kenarını, bir çocuğun yatağını düzeltir gibi, Ekin’in yattığı yeri özenle düzeltiyor.'],
      ['remzi', 'Nereye gittiğini sorma. Bilmiyorum. Bilsem de söylemem. Ama pazartesi gecesi buraya bir şey bırakacağını söyledi. Bir zarf. Kime, bilmiyorum.'],
      [N, 'Ilgaz arkanda kapı eşiğinde duruyor ve içeri girmiyor. Bu odanın Ekin’in olduğunu anlamış. Ellerini cebine sokmuş, battaniyeye değil, sana bakıyor.', 'bekledi'],
      [N, 'Duvarda raptiyeli bir liste, Ekin’in el yazısı: “Dekan, ilkbahar başvurusu, son tarih ocak.” “Harç taksit olur mu?” “Babaya ne zaman?” Sonuncunun soru işareti defalarca karalanmış.'],
      [N, 'Remzi Usta listeye bakmıyor ama orada olduğunu biliyor. Battaniyeyi düzeltirken önünden geçtiği her seferde, okumamak için sırtını ona dönük tutuyor.'],
      ['remzi', 'Ben altı yaşında hamur yoğurmaya başladım. Okumadım. Babam “Fırın senin okulun” dedi. Ben de inandım. Ekin’e bunu anlattım bir gece. Bana kızdı. “Usta, bunu söyleme bana” dedi. “Ben iki okul birden okuyacağım.”'],
      [N, 'Fırının ağzındaki kızıl ışık battaniyenin üstüne düşüyor ve kitabın sayfaları bu sıcakta hafifçe kıvrılmış. Ne yapacaksın?']],
      ipucu: 'Ekin’in köşesi önünde. Bir iz bırakmak, bir iz almak ya da hiç dokunmamak. Ekin buraya döndüğünde neyi bulacağını sen seçiyorsun.',
      choices: [
        { t: 'Kitabın arasına bir not bırak: “Profesör iyi. Baban burada. Ben de buradayım. 214.”', to: 'd5', set: 'not_birakti', guven: { ekin: +1 }, adim: 'o4_iz.kose' },
        { t: 'Telefonunla köşenin, kitabın ve defterin fotoğrafını çek.', to: 'd5', set: 'foto_cekti', guven: { ekin: -1 } },
        { t: 'Hiçbir şeye dokunma. Battaniyeye bak ve çık.', to: 'd5', set: 'dokunmadi', guven: { ekin: +1 }, toast: 'Remzi Usta sana bir simit uzattı.' }] },

    d5: { set: 'iskele', on: ['haydar', 'ilgaz?bekledi'], sure: 10, lines: [
      [N, 'Kitabı açıp kendi notunu yeşil yapışkan notların arasına sıkıştırıyorsun. Remzi Usta bir şey demiyor, ama çıkarken notun dışarı taşan köşesini kimse görmesin diye sayfaların arasına itiyor.', 'not_birakti'],
      [N, 'Üç kare çekiyorsun: battaniye, kitap, defter. Remzi Usta dönüyor: “Bunu ne yapacaksın?” Sert değil, yumuşak da değil. Cevabın yok. Telefonu cebine koyuyorsun.', 'foto_cekti'],
      [N, 'Hiçbir şeye dokunmuyorsun. Bir süre bakıp dönüyorsun. Kapıda Remzi Usta sana sıcak bir simit uzatıyor: “Ekin her sabah bir tane fazla alırdı. Birine götürürdü. Sen misin o?”', 'dokunmadi'],
      [N, 'Saat dokuz, Kadıköy iskelesi. Vapurlar yanaşıp kalkıyor, martılar bulut gibi dönüyor.'],
      [N, 'Bir martı bankın ucuna konup önce simidine, sonra sana bakıyor. Pazarlığa hazır esnaf gibi. Simidi örtüyorsun, martı başka umuda uçuyor.'],
      [N, 'İskelenin bankında oturuyorsun, Remzi Usta’nın simidinin sıcaklığı kotunun içinden geçiyor. Simidi yemiyorsun. Ekin her sabah bir tane fazla alırmış, senin masana bırakılan simitler bunlarmış.'],
      [N, 'Ilgaz simidini ikiye bölüp yarısını martılara atıyor, yarısını sana uzatıyor. Seninki bütün deyince omuz silkip ikinci yarıyı da martılara atıyor. Martılar bugün iyi kazandı.', 'bekledi'],
      [N, 'İskelenin ucunda, vapurların yanaştığı yerde biri martılara simit atıyor. Eski ama ütülü kahverengi ceket, kırlaşmış bıyık, ayağının dibinde kareli bir yol çantası.'],
      [N, 'Haydar Bey. Pansiyon iskelenin arkasındaydı. Simidi küçük küçük koparıp atıyor ve her parçadan önce bir saniye bekliyor, martı yakalasın, düşürmesin diye.'],
      [N, 'Martılardan biri simidi havada kapınca Haydar Bey iskelenin ucunda tek başına bir martıya gülüyor. Sonra telefonunu çıkarıp bir numara çeviriyor, bekliyor, kapatıyor, yeniden çeviriyor.'],
      [N, 'Telefonu kulağından indirip ekrana bakıyor, sonra yine kulağına götürüyor. Belki bu sefer. Bir mesaj bırakıyor ve sesi rüzgârda kayboluyor, ama tek bir kelimesi sana kadar geliyor: “Yavrum.”'],
      [N, 'Simitçi tablasından bir simit alıp tek kelime etmeden Haydar Bey’in yanına bırakıyor. Haydar Bey el sallıyor. İstanbul ona bir simit borçluymuş gibi.'],
      [N, 'Kimi aradığını biliyorsun. Hattın öbür ucunda yine o kadın sesi, her seferinde aynı tonda: aradığınız numaraya şu anda ulaşılamıyor.'],
      [N, 'Ona hastanede staj, gece nöbeti diye yalan söylemiştin. Şimdi Haydar Bey iskelede bir doktoru arıyor ve doktor bir fırının arka odasında, bir battaniyenin üstünde uyuyordu.', 'haydar_yalan'],
      [N, 'Ona gerçeği, bir haftadır yurtta olmadığını söylemiştin. O yüzden bir martıya gülüp hemen ardından bir telefona bakıyor. İki hâlin arasında hiç geçiş yok.', 'haydar_dogru'],
      [N, 'Ona bu hafta getireceğim diye söz vermiştin. Haydar Bey telefonunu cebine koyup iskelenin ucundan şehre bakıyor. Belki de seni, senin sözünü bekliyor.', 'soz_verdi'],
      [N, 'Vapur düdük çalıyor, martılar Haydar Bey’in tepesinde halka çiziyor. Elini gözüne siper edip bakıyor. Köyde tarlanın ortasında kuş izleyen bir adam gibi.'],
      [N, 'Sonra başını iskelenin girişine, bankların sırasına çeviriyor. Gözleri banklar boyunca kaya kaya senin oturduğun banka doğru geliyor.'],
      [N, 'Elindeki fırın poşetinin üstünde kocaman, kırmızı harflerle “Sabah Fırını. 1974’ten beri” yazıyor ve Haydar Bey’in gözleri bir bank ötede. Ne yapacaksın?']],
      ipucu: 'Elindeki poşet bir ipucu. Haydar Bey onu görürse bir şey anlar. Saklanmak da, yüzleşmek de, başka bir yol bulmak da mümkün.',
      choices: [
        { t: 'Poşeti çantana koy, kalk, ona doğru yürü: “Günaydın Haydar Bey.”', to: 'd6', set: 'haydar_iskele', guven: { nurten: +1 } },
        { t: 'Ilgaz’ın koluna gir, vapur gişesinin arkasına geç. Bekle.', to: 'd6', set: 'saklandi', guven: { ilgaz: +1 }, varsayilan: true },
        { t: 'Ekin’in numarasını ara, kapalı olduğunu bilerek bir sesli mesaj bırak.', to: 'd6', set: 'sesli_mesaj', guven: { ekin: +1 } }] },

    d6: { set: 'iskele', on: ['haydar?haydar_iskele', 'ilgaz'], lines: [
      [N, 'Ona yürüyorsun. Seni görünce yüzü aydınlanıyor, hemen arkana bakıyor. Yalnızsın, aydınlık biraz sönüyor. “Ekin’i gördün mü?” Başını sallıyorsun. Yalan değil. Ekin’i değil, battaniyesini gördün.', 'haydar_iskele'],
      [N, 'Haydar Bey köydeki kargaları anlatıyor. Ekin küçükken bir karga yavrusunu kurtarıp isim koymuş: “Profesör. Gözlüklü gibi bakıyordu.” Bi dakka. Kaktüsün adı bir karganın adıymış.', 'haydar_iskele'],
      [N, 'Gişenin arkasındasınız, Ilgaz’ın nefesi kulağının dibinde. Camdan Haydar Bey’i izliyorsunuz. Haydar Bey hangisi olduğuna bakmadan bir vapura biniyor. Vapur kalkıyor.', 'saklandi'],
      [N, 'Vapur gidince de Ilgaz kolunu çekmiyor. “Niye saklandık lan? Bir babadan, bir pastadan.” Gülecek gibi, gülmüyor. Kolunu sıkıyor: “Tamam. Saklanalım. Ben de saklanırım.”', 'saklandi'],
      [N, 'Ekin’in kapalı numarasına sesli mesaj bırakıyorsun: “Benim. Profesör iyi. Baban burada, iskelede martılara simit atıyor. Remzi Usta’yı gördüm. Kızma. Dön.” Mesaj bir sessizliğe gidiyor.', 'sesli_mesaj'],
      [N, 'Telefonu kapattığın an Haydar Bey senin olduğun tarafa bakıyor. Seni görüyor mu, bir saniye bilemiyorsun. Sonra önüne bir martı konuyor ve Haydar Bey eğilip ona simidin son parçasını uzatıyor.', 'sesli_mesaj'],
      [N, 'Öğleden sonra yurda vapurla değil otobüsle dönüyorsunuz. Ilgaz cama yaslanıp uyuyor ve başı her virajda biraz daha senin omzuna kayıyor. Sen kıpırdamıyorsun, İstanbul trafiği bu sefer işine geliyor.'],
      [N, 'Telefonun bir kez titriyor, Su: “Bugün ne yaptın? Hikâyende Moda vardı. Moda güzel mi?” Sen hiç hikâye atmadın. Su hangi hikâyeden bahsediyor?'],
      [N, 'Grupta Barış bir fotoğraf atmış: kendi odaları, Ilgaz’ın boş yatağı ve yatağın üstünde Barış’ın pilav tenceresi. Altında “Ilgaz nerede? Herkez nerede? Ben yalnızım” yazıyor. Herkez.'],
      [N, 'Otobüs bir çukura girince Ilgaz uyanıyor, nerede olduğunu anlamaya çalışıyor ve başının nerede olduğunu anlayınca hemen doğruluyor. “Pardon. Şey. Uyumuşum.”'],
      [N, 'Kulağının ucu kızarıyor. Pencereye dönüp camdaki kendi yansımasıyla senin yansımana bir süre bakıyor, sonra gözlerini kapatıyor, ama uyumuyor.'],
      [N, 'Yurdun önünde iniyorsunuz. Ilgaz D Blok’a, sen C Blok’a. Ayrılmadan önce Ilgaz cebinden montunda gördüğün o eski, katlanmış kâğıdı çıkarıyor, bir an elinde tutuyor, sonra geri koyuyor.'],
      ['ilgaz', 'Başka bir gün. Bunu başka bir gün vereceğim. Bugün senin günün değil, Ekin’in günü.'],
      [N, 'Kâğıdı cebine koyarken parmakları bir an kenarında kalıyor. Kenarı yıpranmış, bir yerinden yırtılıp bantlanmış. Yıllardır bir cepten bir cebe taşınmış bir kâğıt bu.'],
      [N, 'Banktaki kedi yine ikinizin arasında oturuyor. Ilgaz başını okşayınca kedi gözlerini kapatıyor. “Bu kedi seni benden çok seviyor” diyor Ilgaz, “Ben de buna kızmıyorum. Garip.”'],
      [N, 'D Blok’a doğru iki adım atıp duruyor, arkası sana dönük. Omuzları bir an kalkıp iniyor, derin bir nefes alıyor ve bekliyor. Ne yapacaksın?']],
      ipucu: 'Ilgaz bir kâğıdı yıllardır taşıyor. Ondan istemek, beklemek ya da başka bir şey vermek. Aranızdaki sessizliğin şeklini değiştirir.',
      choices: [
        { t: '“Ilgaz. O kâğıdı şimdi görmek istiyorum.”', to: 'd7', set: 'kagit_sordu', guven: { ilgaz: -1 } },
        { t: '“Başka bir gün. Söz. Ben beklerim.”', to: 'd7', set: 'kagit_bekle', guven: { ilgaz: +1 } },
        { t: 'Arkasından yetiş, elini tut. Hiçbir şey söyleme.', to: 'd7', set: 'el_tuttu', guven: { ilgaz: +1 }, toast: 'Ilgaz elini çekmedi.' }] },

    d7: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Ilgaz dönüyor. Yüzünde korku, kızgınlık, rahatlama, hepsi birden. “Şimdi değil. Lütfen. Sekiz yıldır o zamanı bekliyorum. Sekiz dakika daha bekleyebilirim.” Hızlı hızlı gidiyor.', 'kagit_sordu'],
      [N, 'Ilgaz omzunun üstünden sana bakıyor ve yüzü kızarıyor. “Beklersin. Tamam” diyor, sonra dudağının yalnızca bir kenarıyla, sekizinci sınıftaki gibi gülümsüyor ve bu sefer yavaş yavaş gidiyor.', 'kagit_bekle'],
      [N, 'Elini tutuyorsun. Ilgaz durmuyor, dönmüyor, ama elini de çekmiyor. D Blok’un kapısına kadar birkaç adım öyle yürüyorsunuz. Kapıda elini bırakıp kapıya bakarak “İyi geceler” diyor ve sesi titriyor.', 'el_tuttu'],
      [N, 'C Blok’a dönerken avucun hâlâ sıcak. Nurten Abla danışmanın camından seni görüyor, bir şey demiyor, yalnızca bulmacasına altı harfli bir kelime yazıyor.'],
      ], next: 'g4sohbet' },

    // Mini oyun (sohbet): akşam on bir, Sarp yazıyor.
    g4sohbet: { set: 'oda', mood: 'gece', lines: [
      [N, 'Akşam on bir. Odadasın. Ekin’in yatağı yine düz, yine soğuk. Telefonun titriyor. Sarp.']],
      ipucu: 'Sarp gece yayında herkese konuşur, sana yazarken kısa yazar. Ona ne kadar açılırsan, radyo o kadar sana çalar.',
      oyun: { tur: 'sohbet', kim: 'sarp', soru: 'Sarp yayından önce yazıyor.', akis: [
        ['sarp', 'bu gece yayın var. gece yarısı dersi. konuk yok'],
        ['sarp', 'istek kâğıdı yazarsan okurum. adsız'],
        { secenek: [
          { t: 'Bir şarkı istiyorum. Bir doğum günü için.', y: 1, cevap: [['sarp', 'tamam. ad geçmeden. sadece oda numarası derim']] },
          { t: 'Sen seç. Ben dinlerim.', y: 0, cevap: [['sarp', 'ben seçersem yine tren şarkısı olur']] },
          { t: 'Bu gece radyo dinlemeyeceğim.', y: -1, cevap: [['sarp', 'peki. ben yine de çalarım. dinleyen biri olur']] }] },
        ['sarp', 'öğrenci işlerinde bir şey duydum. söyleyemem'],
        ['sarp', 'ama sen iyi misin'],
        { secenek: [
          { t: 'İyi değilim. Ama ayaktayım.', y: 1, sonuc: 'acik', cevap: [['sarp', 'ayakta olmak iyidir. ben dört yıldır ayaktayım. istatistikte']] },
          { t: 'İyiyim. Neden sordun?', y: -1, sonuc: 'kapali', cevap: [['sarp', 'hiç. iyi geceler. on birde yayındayım']] }] }],
        sonucMetni: { acik: 'Sarp bir şey yazıyor, siliyor. Sonra: “23.00. Aç radyoyu.”', kapali: 'Sarp çevrimdışı. Yayın on dakika sonra başlıyor.' } },
      choices: [
        { t: 'Sarp’a içini açtın.', to: 'g4sohbet_iyi', sonuc: 'acik', set: 'g4_sarp_istek', guven: { sarp: +1 }, adim: 'o4_yan.sarp' },
        { t: 'Sarp’a kısa kestin.', to: 'g4sohbet_kotu', set: 'g4_sarp_sessiz' }] },

    g4sohbet_iyi: { set: 'oda', mood: 'gece', lines: [
      [N, 'Bir kâğıda bir şarkı adı yazıp telefonla fotoğrafını çekiyorsun. Altına sadece: “214’e.”'],
      [N, 'Ekin’in kaktüsü pencerenin önünde. Profesör. Ona da bir bardak su veriyorsun. Üç günde bir, fazla değil.']],
      next: 'd7b' },

    g4sohbet_kotu: { set: 'oda', mood: 'gece', lines: [
      [N, 'Telefonu yastığın altına koyuyorsun. Ekran bir süre yastığın altından yanıyor, sonra sönüyor.'],
      [N, 'Koridordan biri “Pilav var!” diye bağırıyor. Barış. Gece yarısı olmadan pilav, yeni bir rekor.']],
      next: 'd7b' },

    d7b: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      [N, 'Gece yarısı danışmada Nurten Abla gece nöbetinde, buzdolabının kapağını açmış içine bakıyor. Kurdelesi yamuk pasta kutusu orada.'],
      [N, 'Danışmanın radyosunda Sarp’ın sesi: “İki yüz on dörde. Doğum günün kutlu olsun. Kim olduğunu biliyor.” Nurten Abla sesi açıyor.', 'g4_sarp_istek'],
      [N, 'Danışmanın radyosu açık. Sarp bu gece istek okumuyor. Sadece uzun bir tren şarkısı.', 'g4_sarp_sessiz'],
      ['nurten', 'Bugün Ekin’in doğum günü. Bitmesine on dakika var. Kimse kesmezse günü geçer. Pasta da geçer. Bir pasta kesilmeden geçerse uğursuzluktur derdi annem. Ben inanmam. Ama yine de.'],
      [N, 'Kutuyu çıkarıp tezgâha koyuyor, kurdeleyi çözüp kapağı açıyor. Krema soğuyup sertleşmiş ve yazı şimdi daha net görünüyor: “Doktor Ekin’e.”'],
      [N, 'Çekmeceden tırtıklı bir ekmek bıçağı çıkarıp pastanın üstünde tutuyor ama kesmiyor. Sana bakıyor.'],
      ['nurten', 'Ben kesmem. Benim değil. Senin de değil. Ama Ekin’in oda arkadaşı sensin. Ekin’in yeri sende.'],
      [N, 'Remzi Usta’nın fırınındaki battaniye, kitabın arasındaki notlar, “Okulum burası şimdilik.” Ekin bu gece neredeyse doğum gününü orada geçiriyor ve bir pasta onu burada bekliyor.'],
      [N, 'Remzi Usta’nın verdiği simit hâlâ çantanda, bütün olarak duruyor. Ekin’in her sabah fazladan aldığı simit. Bugün onu kimse yemedi.', 'dokunmadi'],
      [N, 'Telefonunda battaniye, kitap ve defterin fotoğrafları yan yana duruyor. Bunları neden çektiğini hâlâ bilmiyorsun, ama silmedin.', 'foto_cekti'],
      [N, 'Nurten Abla parmağıyla kremayı tadıyor, gözlerini kapatıyor. “Tarçın koymuş. Annem de koyardı. Doğuda koyarlar.” Gözlerini açtığında biraz parlıyorlar.'],
      [N, 'Ekin’e bıraktığın notu düşünüyorsun, “Baban burada. Ben de buradayım.” Ekin bu gece o kitabı açarsa notu bulacak. Belki şu anda buluyor.', 'not_birakti'],
      [N, 'Pastanın yanında Nurten Abla’nın çay bardağından buhar yükseliyor. Buzdolabının kapağında pestil, panoda kayıp şemsiye ilanı. Saat 23:52.'],
      [N, 'Bir öğrenci su şişesiyle iniyor, pastayı görünce duruyor: “Kimin doğum günü?” “Bir arkadaşın” diyor Nurten Abla. “Hangi arkadaş?” Cevap yok.'],
      [N, 'Nurten Abla saatine, sonra kapının camına bakıyor. Dışarıda bahçe karanlık, bank boş, kedi bu gece de gelmemiş. “Kediler doğum günlerini bilir” diyor, “Kimin olduğunu da. O yüzden gelmedi.”'],
      [N, 'Öğrenci elinde boş şişesiyle merdivenin başında hâlâ bekliyor, bir pastaya, bir sana bakıyor. Kimse ona bir şey söylemiyor, o da gitmiyor. Bu yurtta pastanın kokusunu alan kolay kolay ayrılmaz.'],
      [N, 'Bıçak Nurten Abla’nın elinde, yazının tam ortasında, D ile O’nun arasında duruyor. Saat 23:54. Ne yapacaksın?']],
      ipucu: 'Bu pasta bir babanın eli, bir annenin kreması. Onunla ne yaptığın, Ekin’in yokluğunu nasıl karşıladığını gösterir.',
      choices: [
        { t: 'Bıçağı al, yazıya dokunmadan kenardan bir dilim kes, buzluğa kaldır: “Ekin’in payı.”', to: 'g4ara', set: 'dilim_sakla', guven: { ekin: +1, nurten: +1 }, adim: 'o4_iz.pasta' },
        { t: '“Bütün kat yesin. Ekin’in doğum günü kutlansın. Kimse bilmeden.”', to: 'g4ara', set: 'kat_pasta', guven: { nurten: +1 } },
        { t: 'Pastanın fotoğrafını çek; yarısını kes ki yenmiş gibi dursun. Haydar Bey’e yollamak için.', to: 'g4ara', set: 'pasta_foto', guven: { nurten: -1 } }] },

    // Mini oyun (ara): pasta kesilmeden Nurten Abla bıçağı bırakıyor: mumsuz olmaz.
    g4ara: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      ['nurten', 'Dur. Mumsuz olmaz. Mumsuz pasta ekmektir. Bir yerde mum vardı. Yılbaşından kalma.'],
      [N, 'Nurten Abla bıçağı tezgâha bırakıp gözlüğünü takıyor. Saat 23:56. Dört dakika.']],
      ipucu: 'Nurten Abla hiçbir şeyi atmaz, çiçeklerin arasına saklar. Kibrit ise hep ılık bir yerde durur.',
      oyun: { tur: 'ara', soru: 'Gece yarısından önce bir mum ve kibrit bul.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'vazo', ad: 'Pervazdaki vazo', t: 'Vazodaki kuru çiçeklerin dibinde bir paket doğum günü mumu. Yarısı eksik. Nurten Abla saklamış.' },
          { yer: 'kalorifer', ad: 'Kalorifer', t: 'Kaloriferin üstünde bir kibrit kutusu. Ilık. İçinde üç kibrit. Biri yanık, ikisi sağlam.' },
          { yer: 'pencere', ad: 'Pencere', bos: true, t: 'Bahçe karanlık. Bank boş. Kedi bu gece de yok.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Zincirdeki bir ampul cızırdıyor. Nurten Abla on yıldır “yarın değiştiririm” diyor.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Halının altında geçen dönemden bir öğrenci kartı. Fotoğraftaki çocuk uykusuz. Herkes gibi.' }],
        sonucMetni: { tamam: 'Mum pastanın kenarına, yazıya değmeden. Kibrit bir kerede tutuyor. Saat 23:58.', eksik: 'Saat 23:59. Mum yok. Nurten Abla çantasından çakmağını çıkarıyor.' } },
      choices: [
        { t: 'Mumu ve kibriti buldun.', to: 'g4ara_iyi', sonuc: 'tamam', set: 'g4_mum', adim: 'o4_yan.mum' },
        { t: 'Mum bulunamadı.', to: 'g4ara_kotu', set: 'g4_mumsuz' }] },

    g4ara_iyi: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      ['nurten', 'Ekin’in yaşı kadar yok ama bir tane yeter. Bir tane, bir dilek.'],
      [N, 'Mum yanıyor. Merdivenin başındaki öğrenci boş şişesini indiriyor. Kimse üflemiyor.']],
      next: 'd8' },

    g4ara_kotu: { set: 'apartman', mood: 'gece', on: ['nurten'], lines: [
      ['nurten', 'Olsun. Çakmak da ateştir. Ateş ateştir.'],
      [N, 'Nurten Abla çakmağı bir saniye pastanın üstünde tutuyor. Alev titriyor, sönüyor. Gece yarısı.']],
      next: 'd8' },
    d8: { set: 'apartman', mood: 'gece', on: [], delil: 'saat_317', lines: [
      [N, 'Yazıya dokunmadan kenardan bir dilim kesiyorsun. Nurten Abla onu bir peçeteye sarıp üstüne kalemle “E.” yazıyor ve buzluğa koyuyor. Gerisini kutuya kapatıp kurdeleyi bu sefer düzgünce bağlıyor.', 'dilim_sakla'],
      [N, 'Pastayı ikinci kata çıkarıyorsunuz. Nurten Abla ilk kez nöbeti bırakıp merdiveni çıkıyor. Kapılar açılıyor, biri mum, biri gitar buluyor. Gece yarısı 214’ün önünde, Ekin’siz bir doğum günü.', 'kat_pasta'],
      [N, 'Pastanın yarısını kesip fotoğrafını çekiyorsun: yarım pasta, bir çatal, bir çay. Nurten Abla kalan yarıyı buzdolabına kaldırıyor. Fotoğraf telefonda. Yollamıyorsun. Henüz.', 'pasta_foto'],
      [N, 'Pastanın tepesinde tek bir mum yanmıştı. Kimse üflemedi. Mum kendi kendine söndü.', 'g4_mum'],
      [N, 'Mum bulunamamıştı. Nurten Abla çakmağını yakıp pastanın üstünde bir saniye tuttu, sonra kapattı.', 'g4_mumsuz'],
      [N, 'Saat 03:10, bilerek uyumuyorsun. Bir parmak kronometrede, öbürü yenile tuşunda. Amatör dedektif, profesyonel uykusuz.'],
      [N, 'Ilgaz’ın kâğıtlarını düşünüyorsun. Kırk iki gönderi, hepsi 03:17. Ilgaz biri her gece alarm kuruyor demişti ve bu gece o alarmı kendi kulağınla duymak istiyorsun.'],
      [N, 'Ekran görüntülerini koyduğun 03:17 klasöründe iki gönderi daha var. Bu gece üçüncüsü gelecek.', 'dm_ekran'],
      [N, 'Kantindeki o akşam Barış’a fotoğrafı daha önce görüp görmediğini sormuştun ve çok net bir hayır almıştın. O gece ilk kez 03:17’de hiçbir şey çıkmamıştı.', 'grup_soru'],
      [N, '03:16:40, 03:16:50, 03:17:00. Yeniliyorsun, hiçbir şey yok. 03:17:08, yeniliyorsun, hiçbir şey. 03:17:21.'],
      [N, 'Yeniliyorsun ve işte: 03:17’de yeni gönderi. On üç saniye önce yoktu. Zamanlansaydı saniyesinde düşerdi. Bu yirmi saniye gecikmeli. Yani biri elle attı.'],
      [N, 'Gönderinin altında küçük, gri bir yazı var, “Düzenlendi”, saat yine 03:17. Biri atıp telaşla hemen düzeltmiş. Uyanık ama yorgun bir el.'],
      [N, 'Gönderiye bakıyorsun ve kronometreyi tamamen unutuyorsun.'],
      [N, 'Fotoğrafta Sabah Fırını’nın kapısı ve bank. Bankta telefonla oturan biri tabelaya bakıyor. O kişi sensin. Bu sabah yedide, sokağın aşağısından, deniz tarafından çekilmiş.'],
      [N, 'Deniz tarafından bir deklanşör sesi duymuştun. Dönüp baktığında yalnızca bir martı görmüştün. Martı masumdu demek.'],
      [N, 'Altında şu yazıyor: “214’ün yenisi de sabahları fırın kapısında. Okumayanlar kulübüne yeni üye mi? Herkez sabah ekmeğini nereden alıyor, bir düşünsün.”'],
      [N, 'Yorumlar: “Bu fırın Moda’da.” “Simidi çok iyi.” “Yani 214’teki fırında mı çalışıyor?” “Hangisi, eski mi yeni mi?” Biri adresi, biri haritayı yapıştırıyor.'],
      [N, 'Fotoğrafı parmaklarınla büyütüyorsun. Fırının camı, vitrin, simit tepsileri. Camda bir yansıma yok, fotoğraf çok uzaktan ve çok açıdan çekilmiş. Çeken kendini gizlemeyi biliyor.'],
      [N, 'Ama sol alt köşede bulanık bir şey var, bir parmak ucu mu, bir kumaş mı. Soluk bir pembe. Kameranın önüne kazara girmiş bir şey, belki bir kılıf kenarı, belki bir kol ucu.'],
      [N, 'Remzi Usta’nın battaniyeyi düzelten elleri, sabahın en yoğun saatinde tabelayı “Kapalı”ya çevirişi geliyor aklına. Şimdi o fırının adresi altı bin kişinin ekranında.'],
      [N, 'Bu sabah Moda’da kim vardı? Sen, Ilgaz, Haydar Bey, Remzi Usta. Su o saatte fazla uyanıktı. Sarp “bir şey var” deyip gelmemişti. Barış odasından Ilgaz’ın boş yatağının fotoğrafını atıyordu.'],
      [N, 'Ekin’in boş yatağına bakıyorsun. Ekin’in doğum günü bitti. Fırın kapısındaki fotoğraf ise daha yeni başladı.'],
      [N, 'Telefonun ekranında fotoğraf duruyor, saat 03:18. Ne yapacaksın?']],
      ipucu: 'Fotoğrafı kim çekti, gönderiyi kim attı? Bu iki soru aynı kişiye çıkmayabilir. Kime baktığın, neyi göreceğini belirler.',
      choices: [
        { t: 'Su’nun profiline git. Bütün hikâyelerine, arşivine, etiketlerine bak.', to: 'd9', set: 'su_hikaye' },
        { t: 'Barış’ın son görülme saatine bak. Grubun mesajlarını aç. Saat kaçta çevrimiçiydi?', to: 'd9', set: 'baris_cevrimici' },
        { t: 'Sarp’a yaz: “Bu sabah ‘bir şey var’ dedin. Neydi?”', to: 'd9', set: 'sarp_mesaj', guven: { sarp: +1 } }] },

    d9: { set: 'apartman', mood: 'safak', on: ['nurten'], son: true, lines: [
      [N, 'Su’nun profili: dün akşam Nişantaşı’nda tatlı, bugün öğlen kampüste kahve, sabah hiçbir şey. Arşiv kapalı. Ama “Sabah Rutini” diye öne çıkan bir hikâye var, kapağında hangi deniz olduğu belirsiz bir gün doğumu.', 'su_hikaye'],
      [N, 'Barış’ın son görülmesi 03:19. Grupta 02:58’de “pilav hazır, kimse yok mu.” 03:19’da bir mesaj daha atmış, “Uyuyamıyorum. Herkez uyuyor mu?”, bir dakika sonra silmiş.', 'baris_cevrimici'],
      [N, 'Sarp 03:20’de hemen cevap veriyor, o da uyanık. “Öğrenci işlerinden aradılar. Pazartesi acil toplantı. Biri sistemde bir kaydı sormuş. Kimin, söylemediler. Ben biliyorum.” Sonra: “O fotoğrafı ben çekmedim. Moda’da değildim. Yemin ederim.”', 'sarp_mesaj'],
      [N, 'Pazar sabahı ne zaman uyuduğunu bilmeden saat onda uyanıyorsun. Telefon yastığın altında, şarjı yüzde yedi. İkiniz de bitik durumdasınız.'],
      [N, 'Pencereyi açınca bahçede sabah ve banktaki kedi seni karşılıyor. Profesör’ün toprağı kuru, bir bardak su, fazla değil. Kaktüsün gölgesi masanın üstüne, mavi defterin kapağına düşüyor.'],
      [N, 'Ilgaz yedide yazmış: “Fotoğrafı gördüm. Ben çekmedim. Banka beraber oturduk, fotoğrafta sen yalnızsın. Yani ben gelmeden çekilmiş.” Sen o banka yediyi beş geçe oturmuştun.'],
      [N, 'Pazar sessiz geçiyor. Biri Sabah Fırını’nın sayfasına “Kaçak işçi çalıştırıyor” diye tek yıldız bırakmış.'],
      [N, 'Ilgaz, Barış’ın laptopun başında, kafası klavyede uyuduğu bir fotoğraf atıyor: “Gece üçte uyanık olan öğlen üçte uyuyor. Bilimsel.”'],
      [N, 'Öğlen Haydar Bey yazıyor: “Pansiyondayım. Ekin aradı mı? Telefonu hâlâ kapalı.” Altında iskeleden bulanık bir martı fotoğrafı.'],
      [N, 'Remzi Usta’yı aramak istiyorsun ama aramıyorsun, ne diyeceğini bilmiyorsun. Bir özür, bir açıklama, bir “ben değildim”. Hiçbiri o battaniyeyi geri getirmiyor.'],
      [N, 'Pastanın yarısını kesip çektiğin fotoğraf hâlâ telefonunda, Haydar Bey’e yollamadın. Şimdi Fısıltı’nın fotoğrafıyla aynı galeride, yan yana duruyor.', 'pasta_foto'],
      [N, 'Pazartesi sabahı dokuzu on geçe telefonun çalıyor. Bilinmeyen bir numara değil, ekranda “Haydar Bey” yazıyor.', 'numara_verdi'],
      [N, 'Pazartesi sabahı dokuzu on geçe bilinmeyen bir numara arıyor. Açıyorsun. Numaranı Nurten Abla’dan almış biri.', '!numara_verdi'],
      [N, 'Haydar Bey’in sesi, ama cumartesi sabahki ses değil. Daha yüksek, daha hızlı, kelimelerin arasında hiç nefes yok.'],
      ['haydar', 'Yavrum, ben okuldayım. Ekin’in okulunda. Öğrenci işleri diye bir yerde. Bir belge istedim. Ekin’in burs belgesi lazım, vakıf istiyormuş, ben de getiriyim dedim, sürpriz olsun dedim.'],
      [N, 'Arkada bir kalabalık uğultusu ve bir numaratör sesi duyuluyor: “Kırk yedi numara, üç numaralı bankoya.”'],
      ['haydar', 'Kız bir şey yazdı bilgisayara. Sonra bana baktı. Sonra arkadan bir genç adam çağırdı. Uzun boylu, ceketli. O da baktı. Bana dedi ki, “Amca, ben size bir şey söyleyemem.” Sesi radyo gibi bir çocuk.'],
      [N, 'Sarp. Haftada üç gün bankonun arkasında dekont damgalayan radyo sesi.'],
      ['haydar', 'Bir şey söyleyemezmiş. Neden söyleyemezsin, ben babasıyım dedim. “Kaydı...” dedi, sonra sustu. Kaydı ne? Yavrum, sen biliyor musun? Kaydı ne?'],
      [N, 'Arkadan genç, yumuşak, yorgun bir ses duyuluyor, ahizeye çok yakın değil ama seçiliyor: “Amca, lütfen oturun. Biri sizi almaya geliyor mu?”'],
      ['haydar', 'Geliyor. İki yüz on dört geliyor. Gel yavrum. Ben buradayım. Bir yere gitmiyorum.']],
      gelecek: 'Haydar Bey öğrenci işlerinde, Sarp bankonun arkasında. Ekin’in kaydına ne oldu, ve Fısıltı Kutusu fırın kapısındaki fotoğrafı kimden aldı?' }
  }
};
