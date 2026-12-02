import { N } from '../_ortak.js';
import { sonlar } from './sonlar.js';

// Sessize Al · Bölüm 10: "Yokuştan İnen Gelin" (sezon finali)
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
    j0: { set: 'kuzguncuk_oda', bolum: 'Bölüm 10 · Yokuştan İnen Gelin', on: ['selin', 'anne', 'anneanne'], lines: [
      [N, 'Düğün günü, öğleden sonra dört. Anneannenin alt katında, kırk yıllık takvimin önünde ablan gelinliğiyle duruyor ve ağlamamak için tavana bakıyor. Tavandaki su lekesi bir ada gibi; Selin şu an oraya kaçmak istiyor olabilir.'],
      [N, 'Sedir toplanmış, sandığın üstüne bir ayna dayanmış. Melahat Hanım sabah ağzında on iki iğneyle gelip son dikişleri attı ve “Ben karışmam” bile demeden gitti. Duvak askıda; kenarında annenin gelinliğinden kalma dantel var.'],
      [N, 'Açık kepenkten bahçenin sesleri giriyor: tabak, çatal, bir kahkaha ve Hayriye Hanım’ın “Sarmalar soğumasın!” diye bağırışı. Yokuşta bir hoparlör deneniyor, “bir, iki, bir, iki.” Erik ağacının gölgesi aynanın üstünde kıpırdıyor.'],
      [N, 'Sabahtan beri buraya yalnızca sen, annen ve anneannen girdiniz; Selin başkasını istemedi. Gizem yarım fiyonklu kurdelesiyle kapının önünde nöbet tutuyor. Sevim Hanım iki kez kapıyı çaldı ve ikisinde de Gizem “Gelin meşgul” diye, bir sekreter soğukluğuyla geri çevirdi.'],
      [N, 'Masada Selin’in telefonu ekranı aşağı bakıyor; yanında senin dün geceki notlarınla dolu tablo çıktısı. Bütün satırlar yeşil, biri hariç: Mektup. O satır bu sabah sarıya döndü; Selin çevirdi. Yeşile çevirmeye hâlâ cesaret edemedi.'],
      [N, 'Kalbin hızlı atıyor. Düğün senin değil, ama bütün yaz senin ellerinden geçti: fırın, ev, kutu, belediye. Şimdi bir duvak. Bu ailede son kez bir şey senin ellerine bırakılıyor; ellerin de bunun farkında, titriyor.'],
      [N, 'Askının yanında mandalla tutturulmuş, sararmış bir kâğıt duruyor: annenin gelinlik kalıbı. “Bel iki parmak daralt.” Ve mavi bir parmak izi. Dün gece Selin onu buraya kendi eliyle astı; üç kuşak bir askıda.', 'selin_kalip'],
      [N, 'Çantanın en iç gözünde hâlâ annenin gelinlik kalıbı var; düğün sabahı sürpriz olacaktı ve sabah oldu. Kalıbı çıkarıp duvağın yanına asıyorsun. Selin aynada görüyor ve ağzını eliyle kapatıyor.', '!selin_kalip'],
      [N, 'Selin’in ayaklarında beyaz spor ayakkabılar var; gelinliğin eteğinin altından yalnızca burunları görünüyor. Selin bir ayağını kaldırıp bakıyor ve bugün ilk kez gülüyor.'],
      [N, 'Selin’in sol ayakkabısının bağcığının ucunda ikiye kırılmış bir kalem kapağı sallanıyor; bağcık ucu gibi takmış. “Uğur” diyor. “Bu yaz kırdığım son kapak. Bir daha ısırmayacağım.” Kalem endüstrisi bu habere üzülecek.'],
      [N, 'Gizem kapıyı aralayıp başını uzatıyor: “Onur sorduruyor. Gelin hâlâ burada mı, yoksa belediyeye mi kaçtı?” Selin gülüyor: “Söyle ona, bu sefer yokuştan kaçacağım. Aşağı doğru. Onun kollarına.”'],
      [N, 'Merdivenden bir ayak sesi geliyor ve yedinci basamak gıcırdıyor. Onur değil, baban. Kapının önünde, kravatı düzgün, duruyor ama içeri girmiyor; aralıktan kızına bakıp tek kelime etmeden geri çıkıyor. Yedinci basamak bir kez daha gıcırdıyor.'],
      [N, 'Selin’in elinde nane limon var ve arada bir, kimse görmeden karnına bakıyor; sen görüyorsun. Bu akşam yokuşta söyleyecek. Onur bilmiyor; Onur yukarıda, Turgut Dayı’nın odasında, kravatını üçüncü kez bağlıyor.', 'selin_sir'],
      [N, 'Annen kapıda: saçı topuz, elinde cam bezi değil, bir rulo bant. Anneannen sedirin ucunda, yakasında broş, cebinde konuşması. İkisi de duvağa bakıyor, ikisi de uzanmıyor.'],
      [N, 'Annen otuz iki yıl önce bu danteli taşıyan gelinliği giymişti; anneannen o gelinliği bu odadaki makinede dikmişti. Selin şimdi o danteli yüzünün kenarında taşıyacak. Üç kadın, bir dantelin üç ucunda.'],
      ['selin', 'Duvağı kim takacak? Tabloda yazmıyor. Tablo sende. Bu satırı ben boş bıraktım. Bilerek.'],
      [N, 'Annen bir adım atıp duruyor, anneannen elini kaldırıp indiriyor; ikisi de birbirine yol veriyor. Bu yazdan sonra bu evde kimse kimsenin yerine bir şey yapmak istemiyor. Kibarlık, bu ailede bir anda salgına dönüştü.'],
      [N, 'İki kadın da sana bakıyor; duvak askıda bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir duvak, üç kadın, bir kardeş. Duvağı kimin taktığı, yokuştan inerken Selin’in kimin elini arayacağını belirler.',
      choices: [
        { t: 'Annene uzat: “Senin dantelin, anne.”', to: 'j1', set: 'duvak_anne', guven: { selin: +1 }, toast: 'Annen bandı bıraktı. İlk kez elleri boştu.' },
        { t: 'Anneanneye uzat: “Bu danteli sen diktin.”', to: 'j1', set: 'duvak_anneanne', guven: { selin: +1 }, toast: 'Anneannen duvağı el yordamıyla değil, gözleriyle taktı.' },
        { t: 'Kendin tak. Arkasından, aynada.', to: 'j1', set: 'duvak_sen', guven: { selin: +1 }, toast: 'Aynada iki kardeş. Biri gelin.' }] },

    j1: { set: 'kuzguncuk', on: ['baba', 'kemal', 'ege?!berlin_git', 'alaz?!kapak_git'], lines: [
      [N, 'Annen duvağı takarken elleri titriyor; otuz iki yıl önce kendi annesinin elleri de titremiş. Anneannen arkadan düzeltiyor. Selin aynada ikisine bakıyor ve gözleri doluyor.', 'duvak_anne'],
      [N, 'Anneannen duvağı gözüyle takıyor; iğneyi saçın içine yerleştirirken burnunu yaklaştırmıyor, ya görüyor ya da görmeden biliyor. “Elli iki yıl önce benimkini annem taktı” diyor. “Yamuk taktı.” Seninki düz duruyor.', 'duvak_anneanne'],
      [N, 'Duvağı sen takıyorsun; aynada Selin’in arkasındasın, çocukken saçını ördüğün gibi. Selin aynadan sana bakıyor: “Bir daha senin yerine karar vermeyeceğim. Ama bugün sen benim yerime karar verdin. Ödeştik.”', 'duvak_sen'],
      [N, 'Akşam beş ve yokuş doluyor: elli iki masa, dört yüz sandalye, iki aile, bir apartman, bir mahalle. Berber kapısının önünde tıraş olmuş, bakkal kravat takmış. Hayriye Hanım’ın sarmaları masalarda. Nebahat Hanım tutanağa yazıyor: “Saat beş. Herkes geldi. Paşa da.”'],
      [N, 'Kimin nerede oturacağını tablo değil, Arda’nın peçeteleri söylüyor. Arda her peçeteye bir ad ve yanına küçük bir resim çizmiş: babanınkinde bir ekmek, Kemal Bey’inkinde bir çuval, anneninkinde bir cam bezi, anneanneninkinde bir kova. Arda, resmi hiç bırakmamış.'],
      [N, 'Masalar dün nasıl taşındıysa öyle duruyor. Karışık takımların taşıdığı masalarda Karacalar ile Kayalar yan yana oturuyor ve kimse yerini değiştirmek istemiyor.', 'takim_karisik'],
      [N, 'Rıza Usta’nın kalp biçimli ekmekleri peçeteye sarılı olarak her masada duruyor. Rıza Usta masaların arasında dolaşıp her ekmeği bir kez kokluyor: “Oturmadı. Hiçbiri oturmadı.” Gözleri dolu.'],
      [N, 'Necla Abla bileziklerini şıkırdatarak gazinosundan getirdiği kırk yıllık bir mikrofonu Ege’nin ses masasına bağlatmış: “Kocamın mikrofonu. Bu yokuşta bir kere daha konuşsun.”'],
      [N, 'Fethi Bey yokuşun ortasında bir masaya yaslanmış, makinesini temizliyor. Kırk yıl önce annenle babanın düğününü çekmişti, bu akşam kızlarınınkini çekecek. “Babanız bu sefer gözlerini kapatmasın” diyor sana. “Söyle ona.”'],
      [N, 'Kemal Bey ile baban yokuşun başında, yan yana durup gelenleri karşılıyor: iki el sıkışma, iki “Hoş geldiniz.” Misafirler hangisinin ev sahibi olduğunu çözemiyor; ikisi de.', 'oy_kemal'],
      [N, 'Yokuşun tepesinde ses masası var ve başında, kulaklığı bir kulağında, Ege duruyor. Berlin’e gitmedi; albüm alt katta kaydedilecek.', 'berlin_kal'],
      [N, 'Yokuşun tepesinde ses masası var ve başında Ege duruyor. Dün gece iskelede kararını verdi; uçak onsuz kalktı.', 'berlin_sen'],
      [N, 'Yokuşun tepesinde ses masası var ve başında Ege’nin bıraktığı listeyle Arda duruyor. Listenin en altında: “Görüldü. Sona.” Ege şu an Berlin’de bir stüdyonun anahtarını alıyor olmalı.', 'berlin_git'],
      [N, 'Yokuşun dibinde ışıldak var; Alaz merdivenin tepesinde, Fethi Bey aşağıda. Kapadokya’nın balonları bu sabah onsuz kalktı ve gökyüzü idare etti.', '!kapak_git'],
      [N, 'Yokuşun dibinde ışıldak var ve direkte Fethi Bey’in titreyen elleri. Alaz şu an Kapadokya’da, bir balonun sepetinde olmalı. Direğe iliştirdiği fotoğraf rüzgârda kıpırdıyor.', 'kapak_git'],
      [N, 'Sevim Hanım telefonunu elinde, çubuksuz tutuyor. Yayın açık; ekranın köşesinde iki yüz kişi.', 'yayin_evet'],
      [N, 'Sevim Hanım’ın telefonunda “Uzaktan Düğün” grubu açık. Rize’den bir kadın yazıyor: “Hazırım.”', 'yayin_ozel'],
      [N, 'Altıya çeyrek kala bütün ip ışıkları birden sönüyor, hoparlörler susuyor, ses masasının ışığı kararıyor; yokuşun tepesindeki sigorta atmış. Gelin on beş dakika sonra yokuşu inecek. Hayriye Hanım penceresinden “Elektrik!” diye bağırıyor; elektrik şirketinin duyacağı kadar yüksek.'],
      [N, 'Yokuşta bir uğultu yükseliyor; dört yüz kişi karanlıkta birbirine bakıyor. Sevim Hanım telefonunun fenerini açıyor, sonra bir başkası, bir başkası, ve telefonlar yokuşun iki yanında yıldız gibi yanıyor. Ama telefonlar bu yaz çok şey yaktı; bu düğünü onlar aydınlatmasın.'],
      [N, 'Selin gelinliğiyle anneannenin bahçe kapısında durup karanlığa bakıyor ve hiçbir şey söylemiyor. Elinde tablo yok; tablo sende. Selin yokuşun tepesinden, duvağın arkasından, yalnızca sana bakıyor.'],
      [N, 'Kemal Bey ceketini çıkarıyor; eskiden tesisatçıydı. Turgut Dayı’nın kırk mumu bir poşette, masanın altında duruyor. Bakkalın, berberin, kahvenin her birinin kendi prizi var. Ne yapacaksın?']],
      ipucu: 'On beş dakika ve karanlık bir yokuş. Bir eski tesisatçı, kırk mum, bir mahalle. Işığı kimin getireceği, bu düğünün kime ait olduğunu söyler.',
      choices: [
        { t: '“Kemal Bey! Sigorta!”', to: 'j2', set: 'isik_kemal', toast: 'Kemal Bey ceketini babana fırlattı.' },
        { t: '“Kırk mum. Turgut Dayı, yak.”', to: 'j2', set: 'isik_mum', toast: 'Kırk mum, kırk el.' },
        { t: '“Herkes kendi kapısından bir kablo!”', to: 'j2', set: 'isik_mahalle', toast: 'Berber, bakkal, kahve. Yokuş kendi ışığını yaktı.' }] },

    j2: { set: 'kuzguncuk', on: ['selin', 'onur', 'baba'], lines: [
      [N, 'Kemal Bey ceketini babana fırlatıp anneannenin sigorta kutusuna koşuyor ve iki dakika sonra ışıklar yanıyor. Baban Kemal Bey’in ceketini katlayıp kolunun üstünde tutuyor; on iki yıl sonra, bir ceket emanet.', 'isik_kemal'],
      [N, 'Turgut Dayı kırk mumu dağıtıyor; kırk el, kırk alev, ve yokuş bir anda mum ışığına bürünüyor. Anneannen bahçe kapısında gözlerini kapatıp yalnızca “Zafer” diyor. Sonra elektrik geliyor, ama kimse mumları söndürmüyor.', 'isik_mum'],
      [N, 'Berber, bakkal ve kahveci kendi kapılarından birer kablo uzatıyor, Arda da kabloları birleştiriyor. Yokuş üç ayrı prizden, üç ayrı tonda yanıyor ve kimse bundan daha güzel bir ışık görmemiş. Elektrik mühendisleri ağlasın.', 'isik_mahalle'],
      [N, 'Altıyı on geçe bahçe kapısı açılıyor ve Selin çıkıyor: duvak, dantel, beyaz spor ayakkabılar. Babanın koluna giriyor; baban pembe derili avucunu Selin’in elinin üstüne koyuyor.'],
      [N, 'Yokuşun tepesinden müzik başlıyor; henüz ilk dans için seçtiğin şarkı değil, bir giriş. Yokuşun dibinde lacivert takımlı, cebinde mendili olan, yüzü bembeyaz Onur bekliyor; arkasında iskelenin feneri.'],
      [N, 'Ses masasında Ege var ve giriş müziği bir gitar; kasetteki okul bahçesinin zil sesiyle başlıyor. Kimse ne olduğunu bilmiyor, sen biliyorsun: Taraf C bir düğünün girişi oluyor.', '!berlin_git'],
      [N, 'Ses masasında Arda, Ege’nin listesindeki ilk şarkıyı çalıyor. Listede Ege’nin el yazısıyla bir not var: “Gelin yokuşu inerken ses yavaş açılsın. Bir yokuş, bir crescendo’dur.” Arda crescendo’nun ne olduğunu Defne’ye soruyor. Defne biliyor, tabii ki.', 'berlin_git'],
      [N, 'Güneş yokuşun ucuna iniyor; saat altıyı on iki geçiyor. Işıldak yanıyor ve Selin yokuşu inmeye başlıyor; arkasında güneş, önünde dört yüz kişi. Deklanşöre basılıyor. Bu kare yüz yıl aranır ve şimdi bulundu.'],
      [N, 'Yokuşun iki yanında, kapı önlerinde, pencerelerde, balkonlarda dört yüz kişi ayağa kalkıyor. Hayriye Hanım penceresinden Kemal Bey’in torbasından kalma pirinci atıyor. Paşa pirinçlerin peşinden, gelinin önünden yokuşu iniyor; nedime olmaya karar vermiş.'],
      [N, 'Baban yokuşun ortasında bir an durup Fethi Bey’in makinesine bakıyor ve bilerek, kocaman açıyor gözlerini. Fethi Bey gülerek deklanşöre basıyor. Kırk yıl sonra, babanın gözleri açık bir kare.'],
      [N, 'Annen yokuşun dibinde Onur’un yanında; elinde bant yok, cam bezi yok, telefon yok. Annen hayatında ilk kez elleri boş bir şeyi bekliyor. Sevim Hanım yanına gelip elini tutuyor: iki anne, iki boş el.'],
      [N, 'Duvağın kenarındaki dantel ışıldağın ışığını yakalıyor. Otuz iki yıl önceki bir gelinliğin artakalanı, elli iki yıl önceki bir makinede dikilmiş, bu akşam bir yokuşun ortasında parlıyor.'],
      [N, 'Gelinliğin eteği arnavut kaldırımında sürünüyor; Selin’in bir eli babanın kolunda, öbürü boşta. Nerede duracaksın?']],
      ipucu: 'Bir gelin yokuştan iniyor. Eteğini tutmak, önünden yol açmak ya da aşağıda damadın yanında beklemek: her biri bu karede senin nerede kalacağını belirler.',
      choices: [
        { t: 'Eteğini tut. Yanında in.', to: 'j2b', set: 'yokus_yan', guven: { selin: +1 }, toast: 'Selin’in boşta kalan eli seninkini buldu.' },
        { t: 'Önlerinden in, taşları kontrol et, yol aç', to: 'j2b', set: 'yokus_on', guven: { alaz: +1 }, toast: 'Işıldağın altından geçtin. Bir kare daha.' },
        { t: 'Aşağıda Onur’un yanında bekle', to: 'j2b', set: 'yokus_onur', guven: { ege: +1 }, toast: 'Onur elini sıktı. Terliydi.' }] },

    j2b: { set: 'kuzguncuk', on: ['selin', 'onur', 'arda', 'defne'], lines: [
      [N, 'Eteğini tutuyorsun ve Selin’in boşta kalan eli seninkini buluyor. Yokuşu üç kişi iniyorsunuz: bir baba, bir gelin ve bir kardeş.', 'yokus_yan'],
      [N, 'Önlerinden iniyorsun. Bir taş oynuyor, ayağınla bastırıyorsun; bir kedi, Paşa tabii ki, onu kucaklayıp kenara alıyorsun. Selin arkandan gülüyor; yol temizleyici olarak kariyerin parlak.', 'yokus_on'],
      [N, 'Onur’un yanında bekliyorsun. Selin yokuşun dibine gelince Onur aksırıyor; Paşa ayağının dibinde. Selin gülüyor. Bu ailede her evet bir aksırıkla başlar.', 'yokus_onur'],
      [N, 'Yokuşun dibinde Onur Selin’in elini alıyor ve bir kare daha çekiliyor. Güneş batmış, ışıldak yanıyor. Yokuş alkışlıyor: dört yüz kişi, iki aile, bir mahalle ve bir kedi.'],
      [N, 'Onur Selin’in elini alırken aksırmıyor; ilk kez. Selin şaşkın şaşkın bakıyor. Onur cebinden mendili çıkarıp bu sefer kendi burnunu değil, Selin’in gözlerini siliyor. Sevim Hanım telefonu cebinde, bunu görüp kendi gözlerini kendi eliyle siliyor.'],
      [N, 'Selin buketini havaya kaldırıyor; Gizem’in kurdelesi bu sefer tam fiyonk. Bekârlara dönüyor: Gizem, iki kuzen, Necla Abla’nın yeğeni, Defne ve sen. Selin arkasını dönüyor; atacak.'],
      [N, 'Buketin tam ortasında bir papatya var; belediyede sana uzattığı papatyanın kardeşi. Kimse fark etmiyor, sen ediyorsun. Bu yaz bu ailede küçük şeyleri hep sen fark ettin: bir kaşta un, bir karışlık mesafe, ojeli bir okey taşı, kepenk aralığından sızan bir ışık.'],
      [N, 'Defne bir adım öne çıkıyor, Arda arkasından bir adım geri atıyor. Kemal Bey ile baban aynı anda öksürüyor. Gizem kollarını açıyor; Necla Abla bileziklerini çıkarıp profesyonel bir kaleci gibi hazırlanıyor.'],
      [N, 'Selin buketi bilerek, yüksekten, yokuşun yukarısına doğru atıyor. Buket ip ışıklarının arasından süzülüp doğrudan ellerinin arasına iniyor. Herkes sana dönüyor. Ne yapacaksın?']],
      ipucu: 'Bir buket bir sonraki düğünün habercisidir, derler. Onu tutmak, birine vermek ya da bırakmak; yokuşun geri kalanı bu geceyi buna göre hatırlayacak.',
      choices: [
        { t: 'Tut. Kaldır. Gül.', to: 'j3', set: 'buket_tut', toast: 'Yokuş çığlık attı. Annen en yükseğinden.' },
        { t: 'Defne’ye uzat: “Bu senin.”', to: 'j3', set: 'buket_defne', guven: { selin: +1 }, toast: 'Kemal Bey şapkasını çıkardı. Baban bıyığını sıvazladı.' },
        { t: 'Anneanneye götür', to: 'j3', set: 'buket_anneanne', toast: 'Anneannen buketi kokladı. “Elli iki yıl sonra” dedi.' }] },

    j3: { set: 'kuzguncuk', mood: 'gece', on: ['anneanne', 'turgut', 'selin'], lines: [
      [N, 'Gece oluyor; yemekler yendi. Yokuşun tepesinde, bahçe kapısının önünde bir mikrofon duruyor ve anneannen başına geçiyor. Cebinden mavi defterin bir sayfasını çıkarıyor; ya da çıkarmıyor.'],
      [N, 'Buket masanda, bir gazoz şişesinin içinde duruyor ve geçen herkes ona bir kez bakıyor. Hayriye Hanım penceresinden “Sıra sende!” diye bağırıyor ve bütün yokuş duyuyor. Ege ya da Alaz, ya da ikisi birden, bir yerlerden öksürüyor.', 'buket_tut'],
      [N, 'Buket Defne’nin elinde. Kemal Bey önce kızına, sonra Arda’ya, sonra babana bakıyor; baban omuz silkiyor. “Sırası gelir” diyor Kemal Bey. “Önce okul.” Defne buketi Arda’nın kucağına koyuyor ve Arda kıpkırmızı oluyor.', 'buket_defne'],
      [N, 'Buket anneannenin kucağında. Elli iki yıl önce bu yokuşu çıkarken kendi buketini dedeye vermiş, dede de onu kurutup sandığa koymuş. Anneannen bu buketi de kurutacak; sandık yeniden dolacak.', 'buket_anneanne'],
      [N, 'Bu akşam nikâh yeniden kıyılmıyor; o zaten bir perşembe, kırk yedi numarayla kıyıldı. Bu akşam yalnızca kutlanıyor. Füsun Hanım da davetli; bir masada, kocasıyla, köpeksiz. Nikâh defterinin çerçeveli bir fotokopisini getirmiş; şahit satırında büyük, titrek harflerle bir ad.'],
      [N, 'Yemek boyunca yokuş tek bir sofra: sarmalar, dolmalar, Necla Abla’nın mezeleri, Sevim Hanım’ın adı hâlâ söylenemeyen tatlısı. Rıza Usta’nın ekmekleri bitince ikinci tepsiyi fırından taksiyle getirtiyor; taksi şoförü de bir masaya oturuyor ve kimse kim olduğunu sormuyor.'],
      [N, 'Nebahat Hanım tutanağa yazıyor: “Saat dokuz. Kimse kavga etmedi. Kemal Bey ile Nihat Bey aynı rakıyı paylaştı. Dünürler aynı tatlıyı paylaştı. Kedi Paşa üç köfte yedi.” Paşa’nın davranışı ayrıca not edilmeli.'],
      [N, 'Kâğıdı açıyor; senin yazdıkların, onun harfleri. Okuyor, yavaş ve düzgün: “Bu yokuşu Zafer ile çıktım. Elli iki yıl önce. Ayağımda terlik vardı.”', 'konusma_yardim'],
      [N, 'Kâğıdı açıyor; yedi satır, kendi kelimeleri. Okuyor, bir harfte takılıp geri dönüp düzeltiyor. Yokuş bekliyor ve kimse acele etmiyor.', 'konusma_kendi'],
      [N, 'Kâğıdı çıkarmıyor. Kırk yıllık bir sesli mesaj gibi konuşuyor, mikrofonu telefonu ağzına yapıştırır gibi tutarak. Herkes, tam güldüğü yerde gülüyor.', 'konusma_kagitsiz'],
      ['anneanne', 'Ben bu yokuşu gelin olarak çıktım. Selin gelin olarak iniyor. Ev satılmadı. Ben okumayı öğrendim. Kızım kocasının fırınını öğrendi. Torunlarım birbirlerinin sırlarını öğrendi. Herkes bir şey öğrendi bu yaz. Yanlış gruplardan. İyi ki yanlış gruplar var.'],
      [N, 'Anneannen bir an duruyor ve yalnızca yokuşa bakıyor; yeni gözlüğüyle ya da eski bulanıklığıyla, dört yüz yüze. “Zafer burada olsaydı” diyor, “iki ölçü geriden alkışlardı.” Yokuş, bilerek, iki ölçü geriden alkışlıyor.'],
      ['anneanne', 'Bir de şunu söyleyeyim. Bu yaz biri bana bir kâğıt uzattı ve “Sen oku” dedi. Yetmiş sekiz yaşında. Ben o gün okumayı öğrenmeye değil, utanmamaya karar verdim. Teşekkür ederim. Kim olduğunu biliyor.'],
      [N, 'Dün gece otuz dört kişi bu konuşmayı okumuş ve “Okumadım” yazmıştı. Şimdi aynı otuz dört kişi, ilk kez duyuyormuş gibi ağlıyor; aile oyunculuğu Oscar’lık.', 'okumadim'],
      [N, 'Turgut Dayı mikrofonu alıyor: “Ben bu evi satmaya çalıştım. Annem beni affetti. Siz de affedin. Bir de borcumu ödeyin.” Yokuş gülüyor, dayın da gülüyor.', 'turgut_konus'],
      [N, 'Turgut Dayı mikrofona yaklaşmıyor; dün gece annesiyle konuştu. Şimdi en önde, annesinin sandalyesinin arkasında, elleri onun omuzlarında duruyor.', 'turgut_sus'],
      [N, 'Turgut Dayı mavi defterden kendi yazısıyla bir sayfa okuyor, ö harflerinin noktaları yerli yerinde: “Anne. Özür dilerim. Bir de teşekkür.” Hepsi bu ve yeterli.', 'turgut_yaz'],
      [N, 'Sonra Kemal Bey mikrofonu istiyor; kimse vermiyor, o da kendisi alıyor: “Ben bu ailenin komşusuyum. On iki yıl küstük. Bir park yeri yüzünden. Park yerine kapıcının damadı park ediyormuş.” Yokuş kahkahaya boğuluyor. Hasan Efendi başını önüne eğiyor; damadı da burada.'],
      [N, 'Baban mikrofonu Kemal Bey’in elinden alıyor; bir şey söyleyecek, söylemiyor. Yalnızca “Un” diyor. Kemal Bey başını sallıyor. Yokuşun yarısı hiçbir şey anlamıyor, öbür yarısı ağlıyor.'],
      [N, 'Mikrofon şimdi senin elinde: Necla Abla’nın kocasının mikrofonu, ağır, metal, kırk yıllık. Yokuşun tepesinden aşağı bakıyorsun: elli iki masa, annen, baban, Selin, Onur, Arda, Defne, Kemal Bey, Sevim Hanım, Turgut Dayı, Rıza Usta, Hayriye Hanım, Nebahat Hanım ve Paşa. Bu yazın bütün yanlış mesajları bir yokuşta oturuyor.'],
      [N, 'Elin titriyor. Cebinde bir şey var: bir limon, bir okey taşı, yarım bir fotoğraf, bir kaset, ya da yalnızca katlanmış bir tablo. Hangisi olduğunu bilmeden elin onu cebinde buluyor.'],
      [N, 'Anneannen mikrofonu sana uzatıyor: “Sen. Bu yazı sen yönettin. Bir şey söyle.” Dört yüz kişi sana bakıyor. Ne yapacaksın?']],
      ipucu: 'Bir mikrofon ve bu yazın bütün sırları. Kısa bir teşekkür, ablana bir kapı ya da her şeyi söylemek. Sonuncusu bir kez söylenir ve geri alınmaz.',
      choices: [
        { t: 'Kısa konuş: “Bu ailenin yöneticisi annemdir. Ama bu yokuş hepimizin.”', to: 'j4', set: 'mik_kisa', guven: { selin: +1 }, toast: 'Annen cam bezini çıkarıp gözlerine bastırdı.' },
        { t: 'Mikrofonu Selin’e ver: “Abla, senin söyleyeceğin bir şey var.”', to: 'j4', set: 'mik_selin', guven: { selin: +1 }, toast: 'Selin mikrofonu iki eliyle tuttu.' },
        { t: 'Bütün sırları say. Hepsini. Sırayla.', to: 'e_sessiz', if: 'koz_arda', set: 'son_sessiz', toast: 'Yokuş sustu.' }] },

    j4: { set: 'kuzguncuk', mood: 'gece', on: ['selin', 'onur', 'anne'], lines: [
      [N, 'Selin mikrofonu alıp Onur’a bakıyor: “Onur. Bir şey söyleyeceğim. Bu sefer yanlış gruba değil. Dört yüz kişiye, ama doğru kişiye.” Elini karnına koyuyor. Onur anlıyor ve aksırmıyor; bayılıyor. Rıza Usta onu son anda yakalıyor ve yokuş çığlık atıyor.', 'selin_sir'],
      [N, 'Selin mikrofonu alıyor: “Ben bu düğünü istemiyordum. Bir tablo istiyordum. Şimdi bu düğünü istiyorum. Tablosuz.” Onur’a dönüyor, Onur aksırıyor ve herkes alkışlıyor.', 'mik_selin'],
      [N, 'Mikrofona “Bu ailenin yöneticisi annemdir” diyorsun, “ama bu yokuş hepimizin.” Annen cam bezini çıkarıp gözlerine bastırıyor, sonra aynı bezle Sevim Hanım’ın gözlerini siliyor. Yokuş gülüyor. Kısa bir konuşma; bu ailenin tarihindeki en kısa konuşma.', 'mik_kisa'],
      [N, 'Selin mikrofonu bırakmadan sana dönüyor: “Bir şey daha. Tablonun son satırı. Kardeşim. Durum sütunu boştu. Şimdi dolduruyorum.” Mikrofona eğiliyor: “Yeşil.” Mektup satırı değil, o satır. Ama sen anlıyorsun; ikisi artık aynı satır.', 'mik_selin'],
      [N, 'İlk dans zamanı. Yokuşun ortası boşaltılıyor, Selin ile Onur ortada duruyor ve şarkı başlıyor.'],
      [N, 'Ses masasının başındaki kişi ışıkları kısıyor: annenin gerdiği ip ışıkları, Kemal Bey’in sigortası, kırk mum ya da üç ayrı priz. Yokuş bir an karanlıkta kalıyor, sonra yalnızca ortası aydınlanıyor; Alaz’ın ışıldağı ya da Fethi Bey’in elleri.'],
      [N, 'Taraf B, dördüncü şarkı, senin seçtiğin. Selin bu şarkıda yedi yıl önce bir okul bahçesinde birinin elini tuttuğunu bilmiyor. Sen biliyorsun.', 'sarki_ege'],
      [N, 'Kemençe giriyor ve herkes ağlıyor; sonra şarkı bitmeden Karadeniz’e dönüyor ve yokuş horona kalkıyor. Duygu yönetimi, Alaz usulü.', 'sarki_alaz'],
      [N, 'Bir Bahar Akşamı, annenle babanın şarkısı. Nakaratta annenle baban da ortaya çıkıyor ve baban otuz iki yıl sonra yine annenin ayağına basıyor. Annen gülüyor; bazı şeyler değişmez, değişmesin de.', 'sarki_aile'],
      [N, 'Sonra herkes ortaya dökülüyor: Arda ile Defne, Kemal Bey ile karısı, Sevim Hanım ile Necla Abla, anneannen ile Turgut Dayı.'],
      [N, 'Sevim Hanım dans ederken cebindeki telefon titriyor ve bakmıyor; bu gece bakmıyor. Necla Abla onu döndürüyor: on iki bilezik ve çubuksuz bir anne.'],
      [N, 'Rıza Usta bir masada, önünde bir çayla, dans edenlere bakıyor; hamursuz elleri dizlerinde, ne yapacaklarını bilmiyorlar. Alaz geçerken ona bir limon dilimi bırakıyor, ya da Arda bir simit. Rıza Usta gülüyor.'],
      [N, 'Kemal Bey dans ederken karısının kulağına bir şarkı mırıldanıyor; kırk yıl önce kasetlerin sonuna koyduğu şarkı. Karısı gülüp başını onun omzuna yaslıyor. Defne babasına bakıp Arda’ya dönüyor: “Görüyor musun?” Arda görüyor ve not alıyor.'],
      [N, 'Anneannen Turgut Dayı’yla dans ediyor; daha doğrusu Turgut Dayı annesini kollarında sallıyor. Anneannen gözlerini kapatmış, dedeyle dans ediyor. Turgut Dayı bunu biliyor ve adımlarını iki ölçü geriden atıyor.'],
      [N, 'Selin dansın ortasında Onur’un omzunun üstünden sana bakıyor ve dudaklarından bir şey okuyorsun: “Şimdi sen.” Sonra Onur’un kulağına bir şey fısıldıyor; Onur aksırıyor ve ikisi yere yığılırcasına gülüyor.'],
      [N, 'Arda ile Defne’ye bu gece, düğünün sonunda söz kesilecekti. Kemal Bey cebinden bir çörek çıkarıp babana uzatıyor; hazır.', 'soz_yarin'],
      [N, 'Yokuşun tepesinden, kulaklığı boynunda biri iniyor ve elini uzatıyor.', '!berlin_git'],
      [N, 'Yokuşun dibinden, küçük makinesi boynunda biri çıkıyor ve makinesini sırtına çeviriyor.', '!kapak_git'],
      [N, 'Baban Selin’i bırakıp sana dönüyor ve pembe avucunu uzatıyor: “Benimle. Ayağına basmam. Söz.” Bu sözün geçmişteki performansı pek iyi değil.'],
      [N, 'Ya da hiç kimseyle; iskeleye inen yol açık. Kiminle dans edeceksin?']],
      ipucu: 'Bir dans, bir gecenin sonunu belirler. Kalbin yeterince açıksa bazı eller sana uzanır; bazıları uzanamayacak kadar uzaktadır.',
      choices: [
        { t: 'Ege’nin elini tut', to: 'j5', if: '!berlin_git', set: 'dans_ege', guven: { ege: +1 }, toast: 'Ege iki ölçü geriden başladı.' },
        { t: 'Alaz’ın elini tut', to: 'j5', if: '!kapak_git', set: 'dans_alaz', guven: { alaz: +1 }, toast: 'Alaz ilk kez ayağına basmadı.' },
        { t: 'Babanla dans et', to: 'j5', set: 'dans_baba', toast: 'Baban ayağına bastı. Söz.' },
        { t: 'Kimseyle. İskeleye in.', to: 'j5', set: 'dans_yok', toast: 'Müzik arkanda kaldı.' }] },

    j5: { set: 'kuzguncuk', route: [['dans_ege', 'j6e'], ['dans_alaz', 'j6a'], ['dans_baba', 'j6b'], ['', 'j6y']] },

    j6e: { set: 'iskele', mood: 'gece', on: ['ege'], lines: [
      [N, 'Şarkı bitince Ege elini bırakmıyor ve yokuşun dibine, iskeleye iniyorsunuz. Arkada düğün sürüyor; müziği Arda devraldı.'],
      [N, 'İskelenin tahtaları ip ışıklarının son halkasıyla aydınlanmış. Ayakkabılarınızı çıkarıp elinize alıyorsunuz. Ege’nin bağcıkları yine çözük ve bu sefer bağlamıyorsun; Ege eğilip, hayatında ilk kez, kendi bağlıyor.'],
      [N, 'Ege iskelenin ucuna, babaya oturuyor, sen de yanına; yedi yıl önce olduğu gibi, bayramın ilk akşamı olduğu gibi. Ama bu sefer aranızda boşluk yok; omuzlarınız değiyor.'],
      [N, 'Ege kulaklığını çıkarıp ikinizin arasına koyuyor. Kulak yastığında artık eski çıkartmanın izi bile yok; dün gece yeni bir tane yapıştırmış: köşeleri düzgün, tam bir kaset resmi, üstünde küçük bir harf: C.'],
      [N, 'Dün gece burada Görüldü’yü başa çalmıştı. Bu gece gitarı yok; yalnızca kendisi var.', 'gece_ege'],
      [N, 'İskelenin ucunda Ege cebinden bir kâğıt çıkarıyor; ya da sen çıkarıyorsun: yedi yıllık mektup. Kenarındaki tablo: gitmek ve kalmak.', 'mektup_ac'],
      [N, 'Mektup Ege’nin cebinde; yedi yıl önce yazdığı, bir kez geri aldığı, iki ay önce yokuşun duvarında sesli okuduğu mektup. Ege onu çıkarıp sana uzatıyor. Kenarındaki tabloda kalmak sütunu hâlâ boş.', '!mektup_ac'],
      [N, 'Ege kulağının arkasından bir kalem uzatıyor; bütün gece orada taşımış. Kalemin ucu çiğnenmiş; Selin’in alışkanlığı Ege’ye de bulaşmış. Bu aile bulaşıcı.'],
      ['ege', 'Yedi yıl önce bir kelime istedim. İki ay önce bir kelime aldım. Bu gece bir şey istemiyorum. Yalnızca buradayım. Sen de buradasın. Bu kadar.'],
      [N, 'Yokuşun tepesinden mikrofondan Arda’nın sesi geliyor: “Bir sonraki şarkı Ege’nin listesinden değil. Benim.” Bir plak cızırtısı; Defne’nin plağı, bir kadın sesi ve bir keman. Arda yokuşa bir şarkı armağan ediyor. Ege gülümsüyor: “Kardeşin iyi bir ses mühendisi olur.”'],
      [N, 'Ege kâğıda değil, sana bakıyor. Yedi yıl önce bir ekranın öbür ucundaydı; bayramda bir parmaklık boşluğun öbür yanında, yokuşun duvarında, bir sedirin öbür ucunda. Bu gece hiçbir şeyin öbür ucunda değil.'],
      [N, 'Su sakin, fener yanıyor. Yokuşun tepesinden, Kemal Bey’in teybinden, kısık bir okul zili sesi geliyor: Taraf C. Ne yapacaksın?']],
      ipucu: 'Yedi yılın sonu bir sütun kadar küçük. Onu doldurmak için kalbinin yeterince açık olması gerek. Ya da yokuş seni geri çağırır.',
      choices: [
        { t: 'Mektubun boş sütununa bir kelime yaz', to: 'e_ege', if: 'ege>=4', set: 'son_ege', toast: 'Kalem kâğıda değdi.' },
        { t: 'Yokuştan gelen sesi dinle: annen seni çağırıyor', to: 'e_grup', set: 'son_grup', toast: 'Annenin sesi bütün yokuşu tuttu.' }] },

    j6a: { set: 'kuzguncuk', mood: 'gece', on: ['alaz'], lines: [
      [N, 'Şarkı bitince Alaz seni ışıldağın altına götürüyor. Fethi Bey merdivenin dibinde, Alaz’ın bu gece ona emanet ettiği makineyi tutuyor.'],
      [N, 'Işıldağın direğinde bir mandalla tutturulmuş bir limon dilimi asılı. Alaz bunu görünce kızarıyor: “Arda yaptı. Şaka diye.” Sonra limona bakıp gülüyor: “İyi şaka.”'],
      [N, 'Alaz bütün gece çekti: dört yüz yüz, elli iki masa, bir gelin, bir yokuş. Makinesi ağır, omzunda bir iz bırakmış. Şimdi onu omzundan indirip Fethi Bey’e veriyor ve omuzları bir anda hafifliyor, sanki uçabilirmiş gibi.'],
      [N, 'Fethi Bey makineyi alıp vizörden bakıyor: “Oğlum, bu makinenin ayarı benim makinemle aynı. Kırk yıl önce annenle babanı bu ayarla çektim.” Alaz bir an duruyor: “Gözleri kapalı mı çıktı?” Fethi Bey gülüyor: “Bu sefer açık çekeceğim.”'],
      [N, 'Alaz’ın annesi bu düğünü Rize’den, Sevim Hanım’ın telefonundan izledi. Biraz önce Alaz’a tek bir mesaj attı: “Oğlum kadrajın dışında kaldın. Bir kere de içine gir.”', 'yayin_ozel'],
      [N, 'Dün gece dokuzuncu fotoğrafı ikiye bölmüştü ve yarısı senin cebinde. Alaz şimdi kendi yarısını çıkarıyor.', 'gece_alaz'],
      [N, 'Alaz’ın cebinde sekizinci fotoğraf var; arkasında dün yazdığı kelime. Göstermiyor. Henüz.', '!gece_alaz'],
      ['alaz', 'Ben fotoğrafları verirdim. Saklamazdım. Bu gece bir tane istiyorum. İkimizin. Bantsız. Bir kere de ben kadrajın içinde olayım.'],
      [N, 'Alaz cüzdanını açıp bantlı fotoğrafı gösteriyor: annesi ve bir bant. “Bu boşluğa bu gece çekilecek kareyi koyacağım” diyor. “Bir babanın yerine değil. Bir başlangıcın yerine.”'],
      [N, 'Alaz ilk kez kadrajın içinde duruyor ve ellerini nereye koyacağını bilemiyor; cebine koyup çıkarıyor. Fethi Bey yukarıdan “Oğlum, eller!” diye bağırıyor. Alaz ellerini senin ellerinin yanına, dokunmadan, bir parmak mesafeyle koyuyor.'],
      [N, 'Işıldak yüzünüze vuruyor. Fethi Bey makineyi kaldırıyor; elleri titriyor ama sabırla bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir fotoğrafçı ilk kez kadraja girmek istiyor. Ona eşlik etmek için kalbinin yeterince açık olması gerek. Ya da yokuş seni geri çağırır.',
      choices: [
        { t: 'İki yarıyı birleştir. Kadraja gir.', to: 'e_alaz', if: 'alaz>=4', set: 'son_alaz', toast: 'Fethi Bey gözlerini açık tuttu.' },
        { t: 'Yokuştan gelen sesi dinle: annen seni çağırıyor', to: 'e_grup', set: 'son_grup', toast: 'Annenin sesi bütün yokuşu tuttu.' }] },

    j6b: { set: 'sokak', mood: 'safak', on: ['baba'], lines: [
      [N, 'Baban ayağına basıyor; söz verdiği gibi değil, tam tersine, ama bir gelenek olarak. Şarkı bitince elini bırakmıyor. Saat üçü geçiyor ve düğün hâlâ sürüyor.'],
      [N, 'Baban dans ederken Fethi Bey’in albümündeki gibi gözlerini kapatıyor, sonra açıyor: “Bu sefer açık. Fethi Abi çekti mi?” Fethi Bey yokuşun ortasından el sallıyor; çekti.'],
      [N, 'Baban yorgun. Yanığı iyileşen pembe avucunu senin avucuna koyup bakıyor: “Senin ellerin dedeninkiler gibi. Benimkiler bankacı eli. Seninkiler fırıncı.” Bunu bir iltifat gibi söylüyor; bir miras gibi.'],
      [N, 'Yokuşun tepesinden ceketini giymiş, şapkası elinde Rıza Usta iniyor: “Ben gidiyorum. Hamur beklemez.” Baban başını sallıyor. Rıza Usta sana göz kırpıp yokuşu iniyor; iki ölçü geriden, yavaş yavaş.'],
      [N, 'Bir ay boyunca fırını sabah dörtte sen açtın ve ellerin saati biliyor; üçü yirmi geçe avuçların kaşınmaya başlıyor.', 'firin_ac'],
      [N, 'Bu yazın ilk sabahı fırında hamur yoğurmuştun ve Rıza Usta “Kızma hamura” demişti. O günden beri kızmadın; ya da çok az.', 'firin'],
      ['baba', 'Hastanede sana sormuştum: hata mı yaptım. Bu gece cevabı biliyorum. Sabah dörtte yokuşa sıcak ekmek gerek. Rıza Usta fırına gitti. Benimle gelir misin? Bir kere. Ya da her sabah.'],
      [N, 'Baban cebinden katlanmış, yanık köşesi dışarıda duran dedenin önlüğünü çıkarıyor; bütün düğün boyunca cebinde taşımış. “Annen yıkadı. Yanık yeri kaldı. Hatıra.” Önlüğü henüz sana uzatmıyor; bekliyor.'],
      [N, 'Annen yokuşun ortasından babana bakıyor; bir karış uzaktan değil, yanından. Babanın ne soracağını biliyor ve başını sallıyor; sana değil, babana. Bir izin.'],
      [N, 'Baban sana “En güzel hata” dediğini hatırlıyor ve gülümsüyor.', 'baba_guzel_hata'],
      [N, 'Yokuşun dibinde bir taksinin farları yanıyor; şoför, akşam ikinci tepsi ekmeği getiren ve masalardan birinde yemek yiyen adam. “Fırına mı?” diye soruyor. “Fırına” diyor baban ve sana bakıyor.'],
      [N, 'Moda’ya giden yol karanlık ve bir taksi bekliyor. Ne yapacaksın?']],
      ipucu: 'Bir baba sana bir önlük uzatıyor. Ömür boyu sürebilir. Ya da yokuş seni geri çağırır.',
      choices: [
        { t: 'Taksiye bin. Fırına.', to: 'e_firin', set: 'son_firin', toast: 'Zafer yazan önlük beline bağlandı.' },
        { t: 'Yokuştan gelen sesi dinle: annen seni çağırıyor', to: 'e_grup', set: 'son_grup', toast: 'Annenin sesi bütün yokuşu tuttu.' }] },

    j6y: { set: 'iskele', mood: 'gece', on: [], lines: [
      [N, 'İskeleye iniyorsun; arkanda müzik, önünde su, elinde telefonun.'],
      [N, 'Yokuştan inerken masaların arasından geçiyorsun. Peçetedeki adının yanındaki soru işareti hâlâ orada; Arda kimseyi yazmamış, sen de yazmıyorsun. Peçeteyi katlayıp cebine koyuyorsun.'],
      [N, 'Ayakkabıların arnavut kaldırımında tıkırdıyor. Hayriye Hanım penceresinden “Nereye?” diye sesleniyor; cevap vermiyorsun. Hayriye Hanım pencereyi kapatmıyor, seni gözleriyle iskeleye kadar götürüyor.'],
      [N, 'Ege Berlin’de, Alaz Kapadokya’da; ikisinin de mesajı ekranında. Bu gece iskelede yalnız olmak senin seçimin değil, ama yalnızca suya bakmak senin seçimin.', 'berlin_git'],
      [N, 'Bu yaz iskelede yanında hep biri vardı; bu gece yok. Bu gece kendinle oturuyorsun.'],
      [N, 'Bu yazın bütün sesleri kafanda: babanın arife sabahı mesajı, anneannenin gece yarısı sesli mesajı, annenin “kraliçe”si, Arda’nın “Defterim”i, Selin’in silinmiş satırı ve bir hastane koridorunda kendi sesin. Hepsi yanlış gruba gitti, hepsi doğru kişiye ulaştı. Sen ise hâlâ kendine ulaşmaya çalışıyorsun.'],
      [N, 'İskelenin ucuna oturup ayakkabılarını çıkarıyorsun ve çocukken Selin’le yaptığınız gibi ayaklarını suya sokuyorsun. Su soğuk; anneannen kızardı. Bu gece kimse kızmıyor.'],
      [N, 'Yokuştan halay sesi geliyor; Selin mendili sallıyor, doğru yöne. Bu gece senin yokluğunu kimse fark etmiyor. Bu ailede en zor şey fark edilmemektir; bu gece ise en kolayı.'],
      [N, 'Telefonunda iki açılmamış mesaj var: birinden bir anlık fotoğrafın fotoğrafı, ötekinden bir kaset resmi. Bu yaz sana en çok yazan iki kişi.', '!berlin_git'],
      [N, 'Grupta yüz kırk bildirim birikmiş. Bayram sabahından bu yana herkesin sırrı orada; bir dokunuşla susacak ya da konuşmaya devam edecek kadar yakın.', 'arda_ifsa'],
      [N, 'Su ayaklarını yalıyor, telefon elinde ağırlaşıyor. Ne yapacaksın?']],
      ipucu: 'Yalnız bir iskele. Bir ekran, bir grup, bir cevap. Bazı sessizlikler geçicidir, bazıları uzun sürer.',
      choices: [
        { t: 'Mesajları oku. Görüldü bırak. Telefonu kapat.', to: 'e_gorudu', set: 'son_gorudu', toast: 'İki mavi tik.' },
        { t: 'Grubu aç. Bütün sırları yaz. Gönder. Sonra grubu sessize al.', to: 'e_sessiz', if: 'arda_ifsa', set: 'son_sessiz', toast: 'Otuz dört ekran karardı.' },
        { t: 'Yokuştan gelen sesi dinle: annen seni çağırıyor', to: 'e_grup', set: 'son_grup', toast: 'Annenin sesi bütün yokuşu tuttu.' }] },

    ...sonlar
  }
};
