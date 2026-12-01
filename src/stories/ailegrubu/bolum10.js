import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Aile Grubu · Bölüm 10: "Düğün" (sezon finali)
// Bu bölümde `son: true` düğümü YOK; bölüm sezonun sonlarıyla (`end`) biter. Sonlar sonlar.js'te; hikâyenin `sonlar`
// sözlüğünde de aynı kimlikle duruyor.
// Akış: j0 gelin odası (duvak) > j1 yokuşta elektrik kesintisi > j2 gelin yokuşu iner (18.12) > j3 anneannenin
// konuşması, Turgut Dayı, mikrofon (koz_arda ile e_sessiz) > j4 ilk dans ve dans daveti > j5 route >
// j6e Ege (iskele) / j6a Alaz (ışıldak) / j6b baban (fırın) / j6y yalnız (iskele) > sonlar.
//
// EV SAHNESİ NOTU: gelin hazırlığı anneannenin alt katında, 'kuzguncuk_oda'.
// FIRIN NOTU: gece fırına giden yol 'sokak'.
// Mekânlar: kuzguncuk_oda, kuzguncuk, iskele, sokak.
// Önceki bölümlerden okunan bayraklar: selin_kalip, kalip_surpriz, selin_sir, berlin_git, berlin_kal, berlin_sen, kapak_git,
//   kapak_kal, kapak_sen, konusma_yardim, konusma_kendi, konusma_kagitsiz, turgut_konus, turgut_sus, turgut_yaz,
//   yayin_evet, yayin_ozel, yayin_hayir, sarki_ege, sarki_alaz, sarki_aile, soz_yarin, gece_ege, gece_alaz, mektup_ac,
//   oy_kemal, firin_ac, firin, koz_arda, arda_ifsa, okumadim, takim_karisik, baba_guzel_hata.
// Bu bölümün bayrakları: duvak_anne / duvak_anneanne / duvak_sen; isik_kemal / isik_mum / isik_mahalle;
//   yokus_yan / yokus_on / yokus_onur; buket_tut / buket_defne / buket_anneanne; mik_kisa / mik_selin; dans_ege / dans_alaz / dans_baba / dans_yok.

export const cast = {};

export const bolum10 = {
  start: 'j0',
  nodes: {
    j0: { set: 'kuzguncuk_oda', bolum: 'Bölüm 10 · Düğün', on: ['selin', 'anne', 'anneanne'], lines: [
      [N, 'Düğün günü, öğleden sonra dört. Anneannenin alt katında, kırk yıllık takvimin önünde, ablan gelinlikle duruyor ve ağlamamak için tavana bakıyor. Tavandaki su lekesi bir ada gibi.'],
      [N, 'Sedir toplanmış, sandığın üstüne bir ayna dayanmış. Melahat Hanım sabah gelip son dikişleri attı, ağzında on iki iğneyle, sonra “Ben karışmam” demeden gitti. Duvak askıda. Kenarında annenin gelinliğinden kalma dantel.'],
      [N, 'Pencerenin kepengi açık. Bahçeden sesler geliyor: tabak, çatal, bir kahkaha, Hayriye Hanım’ın “Sarmalar soğumasın!” diye bağırışı. Yokuştan aşağı bir hoparlör deneniyor; bir, iki, bir, iki. Erik ağacının gölgesi aynanın üstünde kıpırdıyor.'],
      [N, 'Sabahtan beri buraya kimse girmedi. Selin istemedi. Yalnızca sen, annen ve anneannen. Gizem kapının önünde nöbet tutuyor, yarım fiyonklu kurdelesiyle; Sevim Hanım iki kez kapıyı çaldı, ikisinde de Gizem “Gelin meşgul” dedi.'],
      [N, 'Masanın üstünde Selin’in telefonu, ekranı aşağı. Yanında tablonun çıktısı; senin elinden, dün geceki notlarınla. Satırların hepsi yeşil. Bir tanesi hariç: Mektup. O satır bu sabah sarıya döndü. Selin çevirdi. Yeşile çevirmeye hâlâ cesaret edemedi.'],
      [N, 'Kalbin hızlı atıyor. Bir düğün senin değil, ama bütün yaz senin elinden geçti. Fırın, ev, kutu, belediye. Şimdi bir duvak. Bu ailede son kez bir şey senin ellerine bırakılıyor.'],
      [N, 'Askının yanında, mandalla tutturulmuş, sararmış bir kâğıt: annenin gelinlik kalıbı. “Bel iki parmak daralt.” Mavi bir parmak izi. Dün gece Selin onu buraya kendi astı. Üç kuşak bir askıda.', 'selin_kalip'],
      [N, 'Çantanın en iç gözünde hâlâ annenin gelinlik kalıbı. Düğün sabahı sürpriz olacaktı. Sabah oldu. Kalıbı çıkarıp duvağın yanına asıyorsun. Selin aynada görüyor; ağzını eliyle kapatıyor.', '!selin_kalip'],
      [N, 'Selin’in ayaklarında beyaz spor ayakkabılar. Gelinliğin eteğinin altından yalnızca burunları görünüyor. Selin bir ayağını kaldırıp bakıyor ve ilk kez bugün gülüyor.'],
      [N, 'Selin’in sol ayakkabısının bağcığının ucunda küçük bir şey sallanıyor: ikiye kırılmış bir kalem kapağı. Selin onu bir bağcık ucu gibi takmış. “Uğur” diyor. “Bu yaz kırdığım son kapak. Bir daha ısırmayacağım.”'],
      [N, 'Gizem kapıyı aralayıp başını uzatıyor. “Onur sorduruyor” diyor. “Gelin hâlâ burada mı, yoksa belediyeye mi kaçtı?” Selin gülüyor. “Söyle ona, bu sefer yokuştan kaçacağım. Aşağı doğru. Onun kollarına.”'],
      [N, 'Yukarıdan, merdivenden, bir ayak sesi. Yedinci basamak gıcırdıyor. Onur değil; baban. Kapının önünde duruyor, içeri girmiyor. Kravatı düzgün. Kapının aralığından kızına bakıyor ve bir şey söylemeden geri çıkıyor. Yedinci basamak bir daha gıcırdıyor.'],
      [N, 'Selin’in elinde nane limon. Arada bir karnına bakıyor; kimse görmüyor. Sen görüyorsun. Bu akşam bir yokuşta söyleyecek. Onur bilmiyor. Onur yukarıda, Turgut Dayı’nın odasında, kravatını üçüncü kez bağlıyor.', 'selin_sir'],
      [N, 'Annen kapıda. Saçı topuz, elinde cam bezi değil, bir rulo bant. Anneannen sedirin ucunda, yakasında broş, cebinde konuşması. İkisi de duvağa bakıyor. İkisi de uzanmıyor.'],
      [N, 'Annen otuz iki yıl önce bu danteli taşıyan gelinliği giymişti. Anneannen o gelinliği bu odadaki makinede dikmişti. Selin şimdi o danteli yüzünün kenarında taşıyacak. Üç kadın bir dantelin üç ucunda.'],
      ['selin', 'Duvağı kim takacak? Tabloda yazmıyor. Tablo sende. Bu satırı ben boş bıraktım. Bilerek.'],
      [N, 'Annen bir adım atıyor, duruyor. Anneannen elini kaldırıyor, indiriyor. İkisi de birbirine yol veriyor. Bu evde kimse kimsenin yerine bir şeyi yapmayı istemiyor artık; bu yazdan sonra.'],
      [N, 'Ne yapacaksın?']],
      ipucu: 'Bir duvak, üç kadın, bir kardeş. Duvağı kimin taktığı, yokuştan inerken Selin’in kimin elini arayacağını belirler.',
      choices: [
        { t: 'Annene uzat: “Senin dantelin, anne.”', to: 'j1', set: 'duvak_anne', guven: { selin: +1 }, toast: 'Annen bandı bıraktı. İlk kez elleri boştu.' },
        { t: 'Anneanneye uzat: “Bu danteli sen diktin.”', to: 'j1', set: 'duvak_anneanne', guven: { selin: +1 }, toast: 'Anneannen duvağı el yordamıyla değil, gözleriyle taktı.' },
        { t: 'Kendin tak. Arkasından, aynada.', to: 'j1', set: 'duvak_sen', guven: { selin: +1 }, toast: 'Aynada iki kardeş. Biri gelin.' }] },

    j1: { set: 'kuzguncuk', on: ['baba', 'kemal', 'ege?!berlin_git', 'alaz?!kapak_git'], lines: [
      [N, 'Annen duvağı takarken elleri titriyor; otuz iki yıl önce kendi annesinin elleri de titremiş. Anneannen arkadan düzeltiyor. Selin aynada ikisine bakıyor.', 'duvak_anne'],
      [N, 'Anneannen duvağı takıyor. Gözüyle. İğneyi saçın içine yerleştirirken burnunu yaklaştırmıyor; görüyor ya da görmeden biliyor. “Elli iki yıl önce benimkini annem taktı” diyor. “Yamuk taktı.” Seninki düz.', 'duvak_anneanne'],
      [N, 'Duvağı sen takıyorsun. Aynada Selin’in arkasındasın; çocukken saçını ördüğün gibi. Selin aynadan sana bakıp “Bir daha senin yerine karar vermeyeceğim” diyor. “Ama bugün sen benim yerime karar verdin. Ödeştik.”', 'duvak_sen'],
      [N, 'Akşam beş. Yokuş doluyor. Elli iki masa, dört yüz sandalye, iki aile, bir apartman, bir mahalle. Berber kapısının önünde tıraş olmuş, bakkal kravat takmış. Hayriye Hanım’ın sarmaları masalarda. Nebahat Hanım tutanak tutuyor: “Saat beş. Herkes geldi. Paşa da.”'],
      [N, 'Masalarda kimin nerede oturacağını tablo değil, Arda’nın peçeteleri söylüyor. Arda her peçeteye bir ad yazmış; yanına küçük bir resim. Babanın peçetesinde bir ekmek. Kemal Bey’inkinde bir çuval. Annenin peçetesinde bir cam bezi. Anneanneninkinde bir kova.'],
      [N, 'Masalar dün nasıl taşındıysa öyle duruyor. Karışık takımların taşıdığı masalarda Karacalar ile Kayalar yan yana oturuyor; kimse yerini değiştirmiyor.', 'takim_karisik'],
      [N, 'Rıza Usta’nın kalp biçimli ekmekleri her masada, peçeteye sarılı. Rıza Usta masaların arasında dolaşıp her ekmeği bir kez kokluyor. “Oturmadı” diyor her seferinde. “Hiçbiri oturmadı.” Gözleri dolu.'],
      [N, 'Necla Abla bileziklerini şıkırdatıp gazinosundan getirdiği kırk yıllık bir mikrofonu Ege’nin ses masasına bağlatmış. “Kocamın mikrofonu” diyor. “Bu yokuşta bir kere daha konuşsun.”'],
      [N, 'Fethi Bey yokuşun ortasında, bir masaya yaslanmış, makinesini temizliyor. Kırk yıl önce annenle babanın düğününü çekmişti. Bu akşam onların kızının düğünü. “Babanız gözlerini kapatmasın bu sefer” diyor sana. “Söyle ona.”'],
      [N, 'Kemal Bey ile baban yokuşun başında, gelenleri karşılıyor. İki adam yan yana, iki el sıkışma, iki “Hoş geldiniz.” Misafirler hangisinin ev sahibi olduğunu bilmiyor. İkisi de.', 'oy_kemal'],
      [N, 'Yokuşun tepesinde ses masası. Ege orada, kulaklığı bir kulağında. Berlin’e gitmedi; albüm alt katta kaydedilecek.', 'berlin_kal'],
      [N, 'Yokuşun tepesinde ses masası. Ege orada. Dün gece iskelede kararını verdi; uçak onsuz kalktı.', 'berlin_sen'],
      [N, 'Yokuşun tepesinde ses masası. Başında Arda; Ege’nin bıraktığı listeyle. Listenin en altında: “Görüldü. Sona.” Ege şu an Berlin’de bir stüdyonun anahtarını alıyor olmalı.', 'berlin_git'],
      [N, 'Yokuşun dibinde ışıldak. Alaz merdivenin tepesinde, Fethi Bey aşağıda. Kapadokya’nın balonları bu sabah onsuz kalktı.', '!kapak_git'],
      [N, 'Yokuşun dibinde ışıldak. Fethi Bey’in titreyen elleri direkte. Alaz şu an Kapadokya’da, bir balonun sepetinde olmalı. Direğe iliştirdiği fotoğraf rüzgârda kıpırdıyor.', 'kapak_git'],
      [N, 'Sevim Hanım telefonunu elinde tutuyor; çubuksuz. Yayın açık. Ekranın köşesinde iki yüz kişi.', 'yayin_evet'],
      [N, 'Sevim Hanım’ın telefonunda “Uzaktan Düğün” grubu açık. Rize’den bir kadın yazıyor: “Hazırım.”', 'yayin_ozel'],
      [N, 'Altıya çeyrek var. Tam o anda bütün ip ışıkları sönüyor. Hoparlörler susuyor. Ses masasının ışığı kararıyor. Yokuşun tepesindeki sigorta atmış. Gelin on beş dakika sonra yokuşu inecek. Hayriye Hanım penceresinden “Elektrik!” diye bağırıyor; yeterince yüksek.'],
      [N, 'Yokuşta bir uğultu. Dört yüz kişi karanlıkta birbirine bakıyor. Sevim Hanım telefonunun fenerini açıyor; sonra bir başkası, bir başkası. Telefonlar yıldız gibi yanıyor yokuşun iki yanında. Ama telefonlar bu yaz çok şey yaktı. Bu düğünü onlar aydınlatmasın.'],
      [N, 'Selin anneannenin bahçe kapısında, gelinlikle, karanlığa bakıyor. Bir şey söylemiyor. Elinde tablo yok. Tablo sende. Selin yalnızca sana bakıyor; yokuşun tepesinden, duvağın arkasından.'],
      [N, 'Kemal Bey ceketini çıkarıyor; eskiden tesisatçıydı. Turgut Dayı’nın kırk mumu bir poşette, masanın altında. Bakkalın, berberin, kahvenin hepsinin kendi prizi var. Ne yapacaksın?']],
      ipucu: 'On beş dakika ve karanlık bir yokuş. Bir eski tesisatçı, kırk mum, bir mahalle. Işığı kimin getireceği, bu düğünün kime ait olduğunu söyler.',
      choices: [
        { t: '“Kemal Bey! Sigorta!”', to: 'j2', set: 'isik_kemal', toast: 'Kemal Bey ceketini babana fırlattı.' },
        { t: '“Kırk mum. Turgut Dayı, yak.”', to: 'j2', set: 'isik_mum', toast: 'Kırk mum, kırk el.' },
        { t: '“Herkes kendi kapısından bir kablo!”', to: 'j2', set: 'isik_mahalle', toast: 'Berber, bakkal, kahve. Yokuş kendi ışığını yaktı.' }] },

    j2: { set: 'kuzguncuk', on: ['selin', 'onur', 'baba'], lines: [
      [N, 'Kemal Bey ceketini babana fırlatıp anneannenin sigorta kutusuna koşuyor. İki dakika. Işıklar yanıyor. Baban Kemal Bey’in ceketini katlayıp kolunun üstünde tutuyor; on iki yıl sonra.', 'isik_kemal'],
      [N, 'Turgut Dayı kırk mumu dağıtıyor. Kırk el, kırk alev. Yokuş bir anda mum ışığında. Anneannen bahçe kapısında gözlerini kapatıyor. “Zafer” diyor yalnızca. Sonra elektrik geliyor ama kimse mumları söndürmüyor.', 'isik_mum'],
      [N, 'Berber kendi kapısından, bakkal kendi kapısından, kahveci kendi kapısından birer kablo uzatıyor. Arda kabloları birleştiriyor. Yokuş üç ayrı prizle, üç ayrı tonda yanıyor. Hiç kimse bundan daha güzel bir ışık görmedi.', 'isik_mahalle'],
      [N, 'Altıyı on geçe. Bahçe kapısı açılıyor. Selin. Duvak, dantel, beyaz spor ayakkabılar. Babanın koluna giriyor. Baban pembe derili avucunu Selin’in elinin üstüne koyuyor.'],
      [N, 'Yokuşun tepesinden müzik başlıyor; ilk dans için seçtiğin şarkı değil henüz, bir giriş. Yokuşun dibinde Onur, lacivert takım, cebinde mendil, yüzü bembeyaz. İskelenin feneri arkasında.'],
      [N, 'Ses masasında Ege. Giriş müziği bir gitar; kasetteki okul bahçesinin zil sesiyle başlıyor. Kimse bilmiyor ne olduğunu. Sen biliyorsun. Taraf C bir düğünün girişi oluyor.', '!berlin_git'],
      [N, 'Ses masasında Arda. Ege’nin listesinin ilk şarkısını çalıyor. Listede bir not var, Ege’nin el yazısıyla: “Gelin yokuşu inerken ses yavaş açılsın. Bir yokuş, bir crescendo’dur.” Arda crescendo’nun ne olduğunu Defne’ye soruyor. Defne biliyor.', 'berlin_git'],
      [N, 'Güneş yokuşun ucuna iniyor. Altıyı on iki geçe. Işıldak yanıyor. Selin yokuşu inmeye başlıyor; arkasında güneş, önünde dört yüz kişi. Fethi Bey ya da Alaz deklanşöre basıyor. Bu kare yüz yıl aranır.'],
      [N, 'Yokuşun iki yanında dört yüz kişi ayağa kalkıyor. Kapı önlerinden, pencerelerden, balkonlardan. Hayriye Hanım penceresinden pirinç atıyor; Kemal Bey’in torbasından kalma. Paşa pirinçlerin peşinden yokuşu iniyor, gelinin önünden.'],
      [N, 'Baban yokuşun ortasında bir an duruyor. Gözleri açık. Fethi Bey’in makinesine bakıyor ve bilerek, kocaman açıyor gözlerini. Fethi Bey gülüyor; deklanşöre basıyor. Kırk yıl sonra babanın gözleri açık bir kare.'],
      [N, 'Annen yokuşun dibinde, Onur’un yanında. Elinde bant yok, cam bezi yok, telefon yok. Eli boş. Annen hayatında ilk kez elleri boş bir şeyi bekliyor. Sevim Hanım yanına gelip elini tutuyor. İki anne, iki boş el.'],
      [N, 'Duvağın kenarındaki dantel ışıldağın ışığını yakalıyor. Otuz iki yıl önceki bir gelinliğin artakalanı, elli iki yıl önceki bir makinede dikilmiş, bu akşam bir yokuşun ortasında parlıyor.'],
      [N, 'Gelinliğin eteği arnavut kaldırımında sürünüyor. Selin’in bir eli babanın kolunda, öbürü boşta. Nerede duracaksın?']],
      ipucu: 'Bir gelin yokuştan iniyor. Eteğini tutmak, önünden yol açmak ya da aşağıda damadın yanında beklemek: her biri bu karede senin nerede kalacağını belirler.',
      choices: [
        { t: 'Eteğini tut. Yanında in.', to: 'j2b', set: 'yokus_yan', guven: { selin: +1 }, toast: 'Selin’in boşta kalan eli seninkini buldu.' },
        { t: 'Önlerinden in, taşları kontrol et, yol aç', to: 'j2b', set: 'yokus_on', guven: { alaz: +1 }, toast: 'Işıldağın altından geçtin. Bir kare daha.' },
        { t: 'Aşağıda Onur’un yanında bekle', to: 'j2b', set: 'yokus_onur', guven: { ege: +1 }, toast: 'Onur elini sıktı. Terliydi.' }] },

    j2b: { set: 'kuzguncuk', on: ['selin', 'onur', 'arda', 'defne'], lines: [
      [N, 'Eteğini tutuyorsun. Selin’in boşta kalan eli seninkini buluyor. Yokuşu üç kişi iniyorsunuz: bir baba, bir gelin, bir kardeş.', 'yokus_yan'],
      [N, 'Önlerinden iniyorsun. Bir taş oynuyor; ayağınla bastırıyorsun. Bir kedi; Paşa; kucaklayıp kenara alıyorsun. Selin arkandan gülüyor.', 'yokus_on'],
      [N, 'Onur’un yanında bekliyorsun. Selin yokuşun dibine gelince Onur aksırıyor. Paşa ayağının dibinde. Selin gülüyor. Bu ailede her “evet” bir aksırıkla başlar.', 'yokus_onur'],
      [N, 'Yokuşun dibinde Onur Selin’in elini alıyor. Fethi Bey bir kare daha çekiyor; ya da Alaz. Güneş battı. Işıldak yanıyor. Yokuş alkışlıyor; dört yüz kişi, iki aile, bir mahalle, bir kedi.'],
      [N, 'Onur Selin’in elini alırken aksırmıyor. İlk kez. Selin şaşkın bakıyor. Onur cebindeki mendili çıkarıp Selin’in gözlerini siliyor; kendi burnu için değil. Sevim Hanım yanında, telefonu cebinde, bunu görüyor ve kendi gözlerini kendi eliyle siliyor.'],
      [N, 'Selin buketini havaya kaldırıyor. Gizem’in bağladığı kurdele bu sefer tam fiyonk. Selin bekârlara dönüyor: Gizem, iki kuzen, Necla Abla’nın yeğeni, Defne. Bir de sen. Selin arkasını dönüyor. Atacak.'],
      [N, 'Buketin içinde bir papatya var; belediyede sana uzattığı papatyanın kardeşi. Selin onu buketin tam ortasına koydurmuş. Kimse fark etmiyor. Sen ediyorsun. Bu yaz bu ailede küçük şeyleri hep sen fark ettin; bir kaşta un, bir karışlık mesafe, ojeli bir okey taşı, kepenk aralığından sızan bir ışık.'],
      [N, 'Defne bir adım öne çıkıyor; Arda arkasından bir adım geri. Kemal Bey ile baban aynı anda öksürüyor. Gizem kollarını açıyor. Necla Abla bileziklerini çıkarıyor, yakalamaya hazır.'],
      [N, 'Selin buketi atıyor. Bilerek, yüksek, yokuşun yukarısına doğru. Buket ip ışıklarının arasından geçip doğrudan sana geliyor. Ellerinin arasına. Herkes sana dönüyor. Ne yapacaksın?']],
      ipucu: 'Bir buket bir sonraki düğünün habercisidir, derler. Onu tutmak, birine vermek ya da bırakmak; yokuşun geri kalanı bu geceyi buna göre hatırlayacak.',
      choices: [
        { t: 'Tut. Kaldır. Gül.', to: 'j3', set: 'buket_tut', toast: 'Yokuş çığlık attı. Annen en yükseğinden.' },
        { t: 'Defne’ye uzat: “Bu senin.”', to: 'j3', set: 'buket_defne', guven: { selin: +1 }, toast: 'Kemal Bey şapkasını çıkardı. Baban bıyığını sıvazladı.' },
        { t: 'Anneanneye götür', to: 'j3', set: 'buket_anneanne', toast: 'Anneannen buketi kokladı. “Elli iki yıl sonra” dedi.' }] },

    j3: { set: 'kuzguncuk', mood: 'gece', on: ['anneanne', 'turgut', 'selin'], lines: [
      [N, 'Gece. Yemekler yendi. Yokuşun tepesinde, bahçe kapısının önünde, bir mikrofon. Anneannen mikrofonun başına geçiyor. Cebinden mavi defterin bir sayfasını çıkarıyor. Ya da çıkarmıyor.'],
      [N, 'Buket masanda, bir gazoz şişesinin içinde. Herkes geçerken bir kez bakıyor. Hayriye Hanım penceresinden “Sıra sende!” diye bağırıyor. Bütün yokuş duyuyor. Ege ya da Alaz ya da ikisi birden bir yerden öksürüyor.', 'buket_tut'],
      [N, 'Buket Defne’nin elinde. Kemal Bey kızına bakıyor, sonra Arda’ya, sonra babana. Baban omuz silkiyor. “Sırası gelir” diyor Kemal Bey. “Önce okul.” Defne buketi Arda’nın kucağına koyuyor. Arda kıpkırmızı.', 'buket_defne'],
      [N, 'Buket anneannenin kucağında. Elli iki yıl önce bu yokuşu çıkarken kendi buketini dedeye vermiş; dede onu kurutup sandığa koymuş. Anneannen bu buketi de kurutacak. Sandık yeniden dolacak.', 'buket_anneanne'],
      [N, 'Ondan önce nikâh yeniden kıyılmıyor; kıyıldı zaten, bir perşembe, kırk yedi numarayla. Bu akşam yalnızca kutlanıyor. Füsun Hanım da davetli; bir masada, kocasıyla, köpeksiz. Nikâh defterinin bir fotokopisini getirmiş, çerçeveli. Şahit satırında büyük, titrek harflerle bir ad.'],
      [N, 'Yemek boyunca yokuş bir sofra. Sarmalar, dolmalar, Necla Abla’nın mezeleri, Sevim Hanım’ın adı söylenemeyen tatlısı. Rıza Usta’nın ekmekleri bitiyor; ikinci tepsiyi fırından taksiyle getirtiyor. Taksi şoförü de bir masaya oturuyor. Kimse kim olduğunu sormuyor.'],
      [N, 'Nebahat Hanım tutanak tutuyor: “Saat dokuz. Kimse kavga etmedi. Kemal Bey ile Nihat Bey aynı rakıyı paylaştı. Dünürler aynı tatlıyı paylaştı. Kedi Paşa üç köfte yedi.”'],
      [N, 'Kâğıdı açıyor. Senin yazdıkların, onun harfleri. Okuyor. Yavaş, düzgün. “Bu yokuşu Zafer ile çıktım. Elli iki yıl önce. Ayağımda terlik vardı.”', 'konusma_yardim'],
      [N, 'Kâğıdı açıyor. Yedi satır. Kendi kelimeleri. Okuyor; bir harfte takılıyor, geri dönüp düzeltiyor. Yokuş bekliyor. Kimse acele etmiyor.', 'konusma_kendi'],
      [N, 'Kâğıdı çıkarmıyor. Konuşuyor; kırk yıllık bir sesli mesaj gibi, telefonu ağzına çok yakın tutar gibi mikrofonu tutarak. Herkes güldüğü yerde gülüyor.', 'konusma_kagitsiz'],
      ['anneanne', 'Ben bu yokuşu gelin olarak çıktım. Selin gelin olarak iniyor. Ev satılmadı. Ben okumayı öğrendim. Kızım kocasının fırınını öğrendi. Torunlarım birbirlerinin sırlarını öğrendi. Herkes bir şey öğrendi bu yaz. Yanlış gruplardan. İyi ki yanlış gruplar var.'],
      [N, 'Anneannen bir an duruyor. Kâğıdı ya da hiçbir şeyi çevirmiyor; yalnızca yokuşa bakıyor. Yeni gözlüğüyle ya da eski bulanıklığıyla, dört yüz yüzü. “Zafer burada olsaydı” diyor, “iki ölçü geriden alkışlardı.” Yokuş iki ölçü geriden alkışlıyor. Bilerek.'],
      ['anneanne', 'Bir de şunu söyleyeyim. Bu yaz biri bana bir kâğıt uzattı ve “Sen oku” dedi. Yetmiş sekiz yaşında. Ben o gün okumayı öğrenmeye değil, utanmamaya karar verdim. Teşekkür ederim. Kim olduğunu biliyor.'],
      [N, 'Dün gece otuz dört kişi bu konuşmayı okudu ve “Okumadım” yazdı. Şimdi otuz dört kişi ilk kez duyuyormuş gibi ağlıyor.', 'okumadim'],
      [N, 'Turgut Dayı mikrofonu alıyor. “Ben bu evi satmaya çalıştım” diyor. “Annem beni affetti. Siz de affedin. Bir de borcumu ödeyin.” Yokuş gülüyor. Dayı da.', 'turgut_konus'],
      [N, 'Turgut Dayı mikrofona yaklaşmıyor. Dün gece annesiyle konuştu. Şimdi en önde, annesinin sandalyesinin arkasında, elleri omzunda.', 'turgut_sus'],
      [N, 'Turgut Dayı mavi defterden bir sayfa okuyor; kendi yazısıyla, ö harflerinin noktaları yerinde: “Anne. Özür dilerim. Bir de teşekkür.” Hepsi bu.', 'turgut_yaz'],
      [N, 'Sonra Kemal Bey mikrofonu istiyor; kimse vermiyor, kendisi alıyor. “Ben bu ailenin komşusuyum” diyor. “On iki yıl küstük. Bir park yeri yüzünden. Park yerine kapıcının damadı park ediyormuş.” Yokuş kahkahaya boğuluyor. Hasan Efendi başını önüne eğiyor. Damadı da burada.'],
      [N, 'Baban mikrofonu Kemal Bey’in elinden alıyor. Bir şey söyleyecek. Söylemiyor. Yalnızca “Un” diyor. Kemal Bey başını sallıyor. Yokuşun yarısı anlamıyor. Yarısı ağlıyor.'],
      [N, 'Mikrofon elinde. Necla Abla’nın kocasının mikrofonu; ağır, metal, kırk yıllık. Yokuşun tepesinden aşağı bakıyorsun. Elli iki masa. Annen, baban, Selin, Onur, Arda, Defne, Kemal Bey, Sevim Hanım, Turgut Dayı, Rıza Usta, Hayriye Hanım, Nebahat Hanım, Paşa. Bu yazın bütün yanlış mesajları bir yokuşta oturuyor.'],
      [N, 'Elin titriyor. Cebinde bir şey var: bir limon, bir okey taşı, bir yarım fotoğraf, bir kaset ya da yalnızca katlanmış bir tablo. Hangisi olduğunu bilmeden elin cebinde onu buluyor.'],
      [N, 'Anneannen mikrofonu sana uzatıyor. “Sen” diyor. “Bu yazı sen yönettin. Bir şey söyle.” Dört yüz kişi sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Bir mikrofon ve bu yazın bütün sırları. Kısa bir teşekkür, ablana bir kapı ya da her şeyi söylemek. Sonuncusu bir kez söylenir ve geri alınmaz.',
      choices: [
        { t: 'Kısa konuş: “Bu ailenin yöneticisi annemdir. Ama bu yokuş hepimizin.”', to: 'j4', set: 'mik_kisa', guven: { selin: +1 }, toast: 'Annen cam bezini çıkarıp gözlerine bastırdı.' },
        { t: 'Mikrofonu Selin’e ver: “Abla, senin söyleyeceğin bir şey var.”', to: 'j4', set: 'mik_selin', guven: { selin: +1 }, toast: 'Selin mikrofonu iki eliyle tuttu.' },
        { t: 'Bütün sırları say. Hepsini. Sırayla.', to: 'e_sessiz', if: 'koz_arda', set: 'son_sessiz', toast: 'Yokuş sustu.' }] },

    j4: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'onur', 'anne'], lines: [
      [N, 'Selin mikrofonu alıyor. Onur’a bakıyor. “Onur” diyor. “Bir şey söyleyeceğim. Bu sefer yanlış gruba değil. Dört yüz kişiye, ama doğru kişiye.” Elini karnına koyuyor. Onur anlıyor. Aksırmıyor. Bayılıyor. Rıza Usta onu yakalıyor. Yokuş çığlık atıyor.', 'selin_sir'],
      [N, 'Selin mikrofonu alıyor. “Ben bu düğünü istemiyordum” diyor. “Bir tablo istiyordum. Şimdi bu düğünü istiyorum. Tablosuz.” Onur’a dönüyor. Onur aksırıyor. Herkes alkışlıyor.', 'mik_selin'],
      [N, 'Mikrofona “Bu ailenin yöneticisi annemdir” diyorsun. “Ama bu yokuş hepimizin.” Annen cam bezini çıkarıp gözlerine bastırıyor. Sonra bezle Sevim Hanım’ın gözlerini siliyor. Yokuş gülüyor. Kısa bir konuşma; bu ailenin en kısa konuşması.', 'mik_kisa'],
      [N, 'Selin mikrofonu bırakmadan sana dönüyor. “Bir şey daha” diyor. “Tablonun son satırı. Kardeşim. Durum sütunu boştu. Şimdi dolduruyorum.” Mikrofona eğiliyor: “Yeşil.” Mektup satırı değil, o satır. Ama sen anlıyorsun; ikisi artık aynı satır.', 'mik_selin'],
      [N, 'İlk dans. Yokuşun ortası boşaltılıyor. Selin ile Onur ortada. Şarkı başlıyor.'],
      [N, 'Ses masasının başında kim varsa ışıkları kısıyor. Annenin gerdiği ip ışıkları, Kemal Bey’in sigortası, kırk mum ya da üç ayrı priz. Yokuş bir an karanlık, sonra yalnızca ortası aydınlık. Alaz’ın ışıldağı ya da Fethi Bey’in elleri.'],
      [N, 'Taraf B, dördüncü şarkı. Senin seçtiğin. Selin bilmiyor ki bu şarkıda yedi yıl önce bir okul bahçesinde birinin elini tuttun. Sen biliyorsun.', 'sarki_ege'],
      [N, 'Kemençe giriyor. Herkes ağlıyor; sonra şarkı bitmeden Karadeniz’e dönüyor ve yokuş horona kalkıyor. Duygu yönetimi.', 'sarki_alaz'],
      [N, 'Bir Bahar Akşamı. Annenle babanın şarkısı. Nakaratta annen ile baban da ortaya çıkıyor. Baban annenin ayağına basıyor. Otuz iki yıl sonra yine. Annen gülüyor.', 'sarki_aile'],
      [N, 'Sonra herkes ortaya. Arda ile Defne. Kemal Bey ile karısı. Sevim Hanım ile Necla Abla. Anneannen ile Turgut Dayı.'],
      [N, 'Sevim Hanım dans ederken telefonu cebinde titriyor. Bakmıyor. Bu gece bakmıyor. Necla Abla onu döndürüyor; on iki bilezik, bir çubuksuz anne.'],
      [N, 'Rıza Usta bir masanın başında oturmuş, dans edenlere bakıyor. Önünde bir çay. Elleri dizlerinde; hamursuz elleri ne yapacağını bilmiyor. Alaz geçerken ona bir limon dilimi bırakıyor ya da Arda bir simit. Rıza Usta gülüyor.'],
      [N, 'Kemal Bey dans ederken karısının kulağına bir şey mırıldanıyor. Bir şarkı. Kırk yıl önce kasetlerin sonuna koyduğu şarkı. Karısı gülüp başını onun omzuna yaslıyor. Defne babasına bakıyor, Arda’ya dönüp “Görüyor musun?” diyor. Arda görüyor.'],
      [N, 'Anneannen Turgut Dayı’yla dans ediyor; daha doğrusu Turgut Dayı annesini kolları arasında sallıyor. Anneannen gözlerini kapatmış. Dedeyle dans ediyor. Turgut Dayı bunu biliyor ve adımlarını iki ölçü geriden atıyor.'],
      [N, 'Selin dansın ortasında Onur’un omzunun üstünden sana bakıyor. Bir şey söylüyor; dudaklarından okuyorsun: “Şimdi sen.” Sonra Onur’un kulağına bir şey söylüyor ve Onur aksırıyor ve ikisi yere yığılırcasına gülüyor.'],
      [N, 'Arda ile Defne’ye bu gece söz kesilecekti, düğünün sonunda. Kemal Bey cebinden bir çörek çıkarıp babana uzatıyor. Hazır.', 'soz_yarin'],
      [N, 'Yokuşun tepesinden biri iniyor, kulaklığı boynunda, elini uzatarak.', '!berlin_git'],
      [N, 'Yokuşun dibinden biri çıkıyor, küçük makinesi boynunda, makinesini sırtına çevirerek.', '!kapak_git'],
      [N, 'Baban Selin’i bırakıp sana dönüyor. Pembe avucunu uzatıyor. “Benimle” diyor. “Ayağına basmam. Söz.”'],
      [N, 'Ya da hiç kimseyle. İskeleye inen yol açık. Kiminle dans edeceksin?']],
      ipucu: 'Bir dans, bir gecenin sonunu belirler. Kalbin yeterince açıksa bazı eller sana uzanır; bazıları uzanamayacak kadar uzaktadır.',
      choices: [
        { t: 'Ege’nin elini tut', to: 'j5', if: '!berlin_git', set: 'dans_ege', guven: { ege: +1 }, toast: 'Ege iki ölçü geriden başladı.' },
        { t: 'Alaz’ın elini tut', to: 'j5', if: '!kapak_git', set: 'dans_alaz', guven: { alaz: +1 }, toast: 'Alaz ilk kez ayağına basmadı.' },
        { t: 'Babanla dans et', to: 'j5', set: 'dans_baba', toast: 'Baban ayağına bastı. Söz.' },
        { t: 'Kimseyle. İskeleye in.', to: 'j5', set: 'dans_yok', toast: 'Müzik arkanda kaldı.' }] },

    j5: { set: 'kuzguncuk', route: [['dans_ege', 'j6e'], ['dans_alaz', 'j6a'], ['dans_baba', 'j6b'], ['', 'j6y']] },

    j6e: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Şarkı bitince Ege elini bırakmıyor. Yokuşun dibine, iskeleye iniyorsunuz. Arkada düğün sürüyor; müziği Arda devraldı.'],
      [N, 'İskelenin tahtaları ip ışıklarının son halkasıyla aydınlanmış. Ayakkabılarını çıkarıp ellerine alıyorsunuz. Ege’nin bağcıkları yine çözük; bu sefer bağlamıyorsun. Ege kendi bağlıyor, eğilip, ilk kez.'],
      [N, 'Ege iskelenin ucuna, babaya oturuyor. Sen yanına. Yedi yıl önce de böyle oturmuştunuz; bayramın ilk akşamı da. Aradaki boşluk yok bu sefer. Omuzlar değiyor.'],
      [N, 'Ege kulaklığını boynundan çıkarıp ikinizin arasına koyuyor. Kulak yastığında artık çıkartmanın izi bile yok; Ege dün gece yeni bir tane yapıştırmış. Bir kaset resmi. Bu sefer tam, köşeleri düzgün. Üstünde küçük bir harf: C.'],
      [N, 'Dün gece burada Görüldü’yü başa çalmıştı. Bu gece gitarı yok. Yalnızca kendisi.', 'gece_ege'],
      [N, 'İskelenin ucunda Ege cebinden bir kâğıt çıkarıyor. Ya da sen çıkarıyorsun; yedi yıllık mektup. Kenarındaki tablo: Gitmek ve kalmak.', 'mektup_ac'],
      [N, 'Mektup Ege’nin cebinde. Yedi yıldır yazdığı, bir kez geri aldığı, iki ay önce yokuşun duvarında sesli okuduğu mektup. Ege onu çıkarıp sana uzatıyor. Kenarındaki tablo: Gitmek ve kalmak. Kalmak sütunu hâlâ boş.', '!mektup_ac'],
      [N, 'Ege bir kalem uzatıyor. Kulağının arkasından; bütün gece orada taşımış. Kalemin ucu çiğnenmiş. Selin’in alışkanlığı Ege’ye de bulaşmış.'],
      ['ege', 'Yedi yıl önce bir kelime istedim. İki ay önce bir kelime aldım. Bu gece bir şey istemiyorum. Yalnızca buradayım. Sen de buradasın. Bu kadar.'],
      [N, 'Yokuşun tepesinden Arda’nın sesi geliyor, mikrofondan: “Bir sonraki şarkı Ege’nin listesinden değil. Benim.” Bir plak sesi. Defne’nin plağı. Kadın sesi, bir keman. Arda yokuşa bir şarkı armağan ediyor; Ege gülümsüyor. “Kardeşin iyi bir ses mühendisi olur” diyor.'],
      [N, 'Ege kâğıda bakmıyor. Sana bakıyor. Yedi yıl önce bir ekranın öbür ucundaydı; bayramda bir parmak boşluğun öbür yanında; bir yokuşun duvarında bir sedirin öbür ucunda. Bu gece hiçbir şeyin öbür ucunda değil.'],
      [N, 'Su sakin. Fener yanıyor. Yokuşun tepesinden, kısık, Kemal Bey’in teybinden bir okul zilinin sesi geliyor. Taraf C. Ne yapacaksın?']],
      ipucu: 'Yedi yılın sonu bir sütun kadar küçük. Onu doldurmak için kalbinin yeterince açık olması gerek. Ya da yokuş seni geri çağırır.',
      choices: [
        { t: 'Mektubun boş sütununa bir kelime yaz', to: 'e_ege', if: 'ege>=4', set: 'son_ege', toast: 'Kalem kâğıda değdi.' },
        { t: 'Yokuştan gelen sesi dinle: annen seni çağırıyor', to: 'e_grup', set: 'son_grup', toast: 'Annenin sesi bütün yokuşu tuttu.' }] },

    j6a: { set: 'kuzguncuk', mood: 'gece', on: ['alaz'], lines: [
      [N, 'Şarkı bitince Alaz seni ışıldağın altına götürüyor. Fethi Bey merdivenin dibinde, makineyi tutuyor; Alaz bu gece ona emanet etti.'],
      [N, 'Işıldağın direğinde Alaz’ın akşamüstü iliştirdiği bir şey var: bir limon dilimi, bir mandalla tutturulmuş. Alaz bunu görünce kızarıyor. “Arda yaptı” diyor. “Şaka diye.” Sonra limona bakıp gülüyor. “İyi şaka.”'],
      [N, 'Alaz bütün gece çekti. Dört yüz yüz, elli iki masa, bir gelin, bir yokuş. Makinesi ağır; omzunda bir iz bırakmış. Şimdi makineyi omzundan indirip Fethi Bey’e veriyor. Omuzları bir anda hafifliyor; sanki uçabilirmiş gibi.'],
      [N, 'Fethi Bey makineyi alıp vizörden bakıyor. “Oğlum” diyor, “bu makinenin ayarı benim makinemle aynı. Kırk yıl önce annenle babanı bu ayarla çektim.” Alaz bir an duruyor. “Gözleri kapalı mı çıktı?” Fethi Bey gülüyor. “Bu sefer açık çekeceğim.”'],
      [N, 'Alaz’ın annesi bu düğünü uzaktan izledi. Sevim Hanım’ın telefonundan, Rize’den. Biraz önce Alaz’a tek bir mesaj attı: “Oğlum kadrajın dışında kaldın. Bir kere de içine gir.”', 'yayin_ozel'],
      [N, 'Dün gece dokuzuncu fotoğrafı ikiye bölmüştü. Yarısı senin cebinde. Alaz kendi yarısını çıkarıyor.', 'gece_alaz'],
      [N, 'Alaz’ın cebinde bir fotoğraf var: sekizinci. Arkasında dün yazdığı kelime. Göstermiyor. Henüz.', '!gece_alaz'],
      ['alaz', 'Ben fotoğrafları verirdim. Saklamazdım. Bu gece bir tane istiyorum. İkimizin. Bantsız. Bir kere de ben kadrajın içinde olayım.'],
      [N, 'Alaz cüzdanını açıp bantlı fotoğrafı gösteriyor; annesi ve bir bant. “Bu boşluğa” diyor. “Bu gece çekilecek kareyi koyacağım. Bir babanın yerine değil. Bir başlangıcın yerine.”'],
      [N, 'Alaz ilk kez kadrajın içinde duruyor ve ellerini nereye koyacağını bilmiyor. Cebine koyuyor, çıkarıyor. Fethi Bey yukarıdan “Oğlum, eller!” diye bağırıyor. Alaz ellerini senin ellerinin yanına koyuyor. Dokunmadan. Bir parmak mesafe.'],
      [N, 'Işıldak yüzünüze vuruyor. Fethi Bey makineyi kaldırıyor; elleri titriyor ama bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçı ilk kez kadraja girmek istiyor. Ona eşlik etmek için kalbinin yeterince açık olması gerek. Ya da yokuş seni geri çağırır.',
      choices: [
        { t: 'İki yarıyı birleştir. Kadraja gir.', to: 'e_alaz', if: 'alaz>=4', set: 'son_alaz', toast: 'Fethi Bey gözlerini açık tuttu.' },
        { t: 'Yokuştan gelen sesi dinle: annen seni çağırıyor', to: 'e_grup', set: 'son_grup', toast: 'Annenin sesi bütün yokuşu tuttu.' }] },

    j6b: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Baban ayağına basıyor. Söz verdiği gibi. Şarkı bitince elini bırakmıyor. Saat üçü geçiyor. Düğün hâlâ sürüyor.'],
      [N, 'Baban dans ederken gözlerini kapatıyor; Fethi Bey’in albümündeki gibi. Sonra açıyor. “Bu sefer açık” diyor. “Fethi Abi çekti mi?” Fethi Bey yokuşun ortasından el sallıyor. Çekti.'],
      [N, 'Baban yorgun. Yanığı iyileşen avucu pembe, yeni. O avucu senin avucuna koyup bakıyor. “Senin ellerin dedeninkiler gibi” diyor. “Benimkiler bankacı eli. Seninkiler fırıncı.” Bunu bir iltifat gibi söylüyor. Bir miras gibi.'],
      [N, 'Yokuşun tepesinden Rıza Usta iniyor; ceketini giymiş, şapkası elinde. “Ben gidiyorum” diyor babana. “Hamur beklemez.” Baban başını sallıyor. Rıza Usta sana bakıp göz kırpıyor. Sonra yokuşu iniyor, iki ölçü geriden, yavaş.'],
      [N, 'Bir ay boyunca sabah dörtte fırını sen açtın. Ellerin saati biliyor. Üçü yirmi geçe avuçların kaşınmaya başlıyor.', 'firin_ac'],
      [N, 'Bu yazın ilk sabahı fırında hamur yoğurmuştun. Rıza Usta “Kızma hamura” demişti. O günden beri kızmadın.', 'firin'],
      ['baba', 'Hastanede sana sormuştum: hata mı yaptım. Bu gece cevabı biliyorum. Sabah dörtte yokuşa sıcak ekmek gerek. Rıza Usta fırına gitti. Benimle gelir misin? Bir kere. Ya da her sabah.'],
      [N, 'Baban cebinden bir şey çıkarıyor: dedenin önlüğü, katlanmış, yanık köşesi dışarıda. Bütün düğün boyunca cebinde taşımış. “Annen yıkadı” diyor. “Yanık yeri kaldı. Hatıra.” Önlüğü sana uzatmıyor henüz. Bekliyor.'],
      [N, 'Annen yokuşun ortasından babana bakıyor. Bir karış uzaktan değil; yanından. Babanın ne soracağını biliyor. Başını sallıyor; sana değil, babana. Bir izin.'],
      [N, 'Baban sana “En güzel hata” dediğini hatırlıyor. Gülümsüyor.', 'baba_guzel_hata'],
      [N, 'Yokuşun dibinde taksinin farları yanıyor. Şoför bu akşam masalardan birinde yemek yiyen adam; ikinci tepsi ekmeği getiren. “Fırına mı?” diyor. “Fırına” diyor baban. Sana bakıyor.'],
      [N, 'Moda’ya giden yol karanlık. Bir taksi bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir baba sana bir önlük uzatıyor. Ömür boyu sürebilir. Ya da yokuş seni geri çağırır.',
      choices: [
        { t: 'Taksiye bin. Fırına.', to: 'e_firin', set: 'son_firin', toast: 'Zafer yazan önlük beline bağlandı.' },
        { t: 'Yokuştan gelen sesi dinle: annen seni çağırıyor', to: 'e_grup', set: 'son_grup', toast: 'Annenin sesi bütün yokuşu tuttu.' }] },

    j6y: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'İskeleye iniyorsun. Arkanda müzik. Önünde su. Telefonun elinde.'],
      [N, 'Yokuştan inerken masaların arasından geçiyorsun. Peçetenin üstünde adının yanındaki soru işareti hâlâ orada. Arda kimseyi yazmamış. Sen de yazmıyorsun. Peçeteyi katlayıp cebine koyuyorsun.'],
      [N, 'Ayakkabıların arnavut kaldırımında tıkırdıyor. Hayriye Hanım penceresinden sesleniyor: “Nereye?” Cevap vermiyorsun. Hayriye Hanım pencereyi kapatmıyor; seni iskeleye kadar gözüyle götürüyor.'],
      [N, 'Ege Berlin’de. Alaz Kapadokya’da. İkisinin de mesajı ekranında. Bu gece iskelede yalnız olmak senin seçimin değil; ama yalnızca suya bakmak senin seçimin.', 'berlin_git'],
      [N, 'Bu yaz iskelede hep yanında biri vardı. Bu gece yok. Bu gece kendinle oturuyorsun.'],
      [N, 'Bu yazın bütün sesleri kafanda: babanın arife sabahı mesajı, anneannenin gece yarısı sesli mesajı, annenin “kraliçe”si, Arda’nın “Defterim”i, Selin’in silinmiş satırı, kendi sesin bir hastane koridorunda. Hepsi yanlış gruba gitti. Hepsi doğru kişiye ulaştı. Sen hâlâ kendine ulaşmaya çalışıyorsun.'],
      [N, 'İskelenin ucuna oturuyorsun. Ayakkabılarını çıkarıyorsun. Ayaklarını suya sokuyorsun; çocukken Selin’le yaptığınız gibi. Su soğuk. Anneannen kızardı. Kimse kızmıyor bu gece.'],
      [N, 'Yokuştan halay sesi geliyor. Selin mendili sallıyor; doğru yöne. Bu gece senin yokluğunu kimse fark etmiyor. Bu, bu ailede en zor şey: fark edilmemek. Ve bu gece en kolayı.'],
      [N, 'Telefonun ekranında bir anlık fotoğrafın fotoğrafı, birinden; bir kaset resmi, bir başkasından. İki mesaj, açılmamış. Bu yaz sana en çok yazılan iki kişi.', '!berlin_git'],
      [N, 'Grupta yüz kırk bildirim. Bayram sabahından bu yana herkesin sırrı orada; birinin bir dokunuşuyla susacak ya da konuşmaya devam edecek kadar.', 'arda_ifsa'],
      [N, 'Ne yapacaksın?']],
      ipucu: 'Yalnız bir iskele. Bir ekran, bir grup, bir cevap. Bazı sessizlikler geçicidir, bazıları uzun sürer.',
      choices: [
        { t: 'Mesajları oku. Görüldü bırak. Telefonu kapat.', to: 'e_gorudu', set: 'son_gorudu', toast: 'İki mavi tik.' },
        { t: 'Grubu aç. Bütün sırları yaz. Gönder. Sonra grubu sessize al.', to: 'e_sessiz', if: 'arda_ifsa', set: 'son_sessiz', toast: 'Otuz dört ekran karardı.' },
        { t: 'Yokuştan gelen sesi dinle: annen seni çağırıyor', to: 'e_grup', set: 'son_grup', toast: 'Annenin sesi bütün yokuşu tuttu.' }] },

    ...sonlar
  }
};
