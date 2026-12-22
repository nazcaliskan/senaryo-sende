import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 8: "Metal Uç"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: apartman (merdiven, lobi; savcılık keşfi), ev (senin dairen, gece).
// KARAKTERLER: nalan, ferruh, gulseren, burak, ezgi, kaya, lal, remzi.
// Okunan önceki bayraklar: burak_tanik / burak_rahat, delil_kamera, delil_sesli_mesaj, delil_pipo, mik_saksi / mik_yaka / mik_kaya,
//   gece_lal / gece_kaya2, oy_ferruh / oy_lal / oy_sen, gulseren_rahat, remzi_sus, tutun_gulseren.
// Bu bölümün bayrakları:
//   deney_kaya / deney_iki / deney_merdiven       mikrofon yerleşimi
//   yuru_sen / yuru_polis / yuru_burak            Ferruh'un bastonuyla kim yürüyor
//   goster_yavas / goster_spektro / goster_burak   farkı nasıl gösterdin (hepsi: delil baston_ses)
//   merdiven_sus / merdiven_sor / merdiven_kayit   Ferruh merdivende seni durdurunca

export const cast = {};

export const bolum8 = {
  start: 'h00',
  nodes: {
    h00: { set: 'apartman', mood: 'gece', bolum: 'Bölüm 8 · Metal Uç', on: ['lal', 'kaya'], lines: [
      [N, 'Pazar akşamı. Saat sekiz. Deneyden bir saat önce. Merdivende üç kişi oturuyor: sen, Lal, Kaya. Üçüncü katın sahanlığında, senin kapının önünde. Kırk saniyede bir ışık sönüyor, biriniz kalkıp düğmeye basıyor.'],
      ['kaya', 'Ben bu merdivende iki yıldır yaşıyorum. Hiç oturmadım. Hep koşarak çıktım, misafirler bekliyor diye. Meğer mermeri soğukmuş.'],
      ['lal', 'Dedem burada otururdu bazen. Yaz akşamları. Daire sıcak olunca. “Merdiven apartmanın kalbi” derdi. “Herkes buradan geçer.”'],
      [N, 'Işık sönüyor. Kimse kalkmıyor bu sefer. Karanlıkta üçünüz. Aşağıdan, lobiden sesler geliyor. Masa kuruluyor, sandalyeler diziliyor. Bir savcı yardımcısı geliyor, bir kâtip.'],
      ['kaya', 'Biliyor musun, bu iş bitince Airbnb’yi kapatacağım. Gerçekten. Teyzeme yazdım. “Daireyi kiraya ver, ben çıkıyorum” dedim. Bir haftada bir kapı zili kaydının bir katili silebileceğini gördüm. Ben artık kayıt tutmak istemiyorum.'],
      ['lal', 'Ben de kliniği bir hafta kapattım. İlk defa. Köpekler bekler. Dedem beklemedi.'],
      [N, 'Lal’in sesi karanlıkta titriyor. Kaya düğmeye basıyor. Işık yanıyor. Lal’in gözleri ıslak. Kaya bir şey demiyor, cebinden bir mendil çıkarıp uzatıyor. Lal alıyor.'],
      [N, 'Aşağıdan bir ses. Bir lazer metre bipliyor. Ferruh Bey’in avukatı, merdivenin yüksekliğini ölçüyor. Basamak basamak. Bir avukat, bir deneyden önce merdiven ölçüyor. Kaya kıkırdıyor. “Bu adam her şeye itiraz edecek” diyor. “Basamakların yüksekliğine bile.”'],
      [N, 'Komiser Nalan aşağıdan sesleniyor: “Kulak! Aşağı in. Başlıyoruz.” Lal elini sıkıyor. Kaya sırtına vuruyor. Merdivenden iniyorsun. Mermer soğuk. Her basamakta kendi adımlarını duyuyorsun. Tık yok. Henüz.']],
      next: 'h0' },

    h0: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh'], lines: [
      [N, 'Pazar akşamı. Saat dokuza on var. Lale Apartmanı’nın lobisi bir mahkeme salonu gibi. Ortada bir masa, Komiser Nalan, bir genç savcı yardımcısı, bir zabıt kâtibi. Karşı tarafta Ferruh Bey ve avukatı.'],
      [N, 'Avukat Selim’in avukatı. Kırklarında, pahalı takım elbise, deri çanta, ince gözlük. Her cümlenin sonuna “usulen” ekliyor. Ferruh Bey yanında, oturmuş, bastonu dizlerinin arasında. Sakin. Bir hâkim, kendi davasının seyircisi.'],
      [N, 'Merdivenin başında, sahanlıklarda, kapıların aralığında komşular. Gülseren Hanım giriş katında. Burak ve Ezgi ikinci katta. Kaya birinci katta, kapı zilinin altında. Lal lobinin köşesinde, dedesinin zili kucağında.'],
      [N, 'Remzi Efendi de orada. Karakoldan, Komiser’in izniyle, tanık olarak getirilmiş. Kapının yanında, kasketi elinde. Çay dağıtmıyor bu sefer.', 'remzi_sus'],
      [N, 'Remzi Efendi kapının yanında. Kasketi elinde. Çay tepsisini getirmiş ama kimseye uzatmıyor. Bir mahkemede çay dağıtılmaz.', '!remzi_sus'],
      ['nalan', 'Savcılık kararıyla keşif yapılacak. Salı gecesi saat on biri elli ikide kaydedilen sesle, apartmanda bulunan iki bastonun sesi karşılaştırılacak. Bilirkişi sıfatıyla değil, teknik destek olarak yedi numara kaydı yapacak.'],
      ['ferruh', 'Usulen itirazımı kayda geçirin. Bilirkişi değil bu kişi. Ve müvekkiliniz bu kişiye karşı şikâyette bulunmuştur. Yani ben. Taraf tutar. Ama devam edin. Merak ediyorum.'],
      [N, 'Elinde iki mikrofon. Kayıt cihazın. Kulaklığın. Salı gecesi Kaya’nın kapı zili kamerası birinci katın sahanlığını kaydetmişti. Sesin yankısı o noktada. Mermerin, duvarın, tavanın birleştiği yerde.'],
      [N, 'Mikrofonları nereye koyacaksın? Aynı akustik, aynı nokta. Bir deney ancak tekrarlanabilirse deneydir.']],
      ipucu: 'Bir sesi karşılaştırmak için aynı yerden dinlemelisin. Mikrofonun yeri, avukatın itiraz edebileceği şeyleri azaltır ya da çoğaltır.',
      choices: [
        { t: 'Birinci mikrofonu Kaya’nın kapı zilinin hemen yanına, ikincisini kapı zilinin içine bağla. Aynı nokta, aynı kayıt.', to: 'h0b', set: 'deney_kaya', guven: { nalan: +1, kaya: +1 } },
        { t: 'Biri birinci katta, biri giriş katında. İki noktadan karşılaştırma.', to: 'h0b', set: 'deney_iki' },
        { t: 'İkisini de merdivenin dokuzuncu basamağına. Sesin en net olduğu yer orası.', to: 'h0b', set: 'deney_merdiven' }] },

    h0b: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh'], lines: [
      [N, 'Mikrofonları Kaya’nın kapı zilinin yanına yerleştiriyorsun. Birini duvara, kapı zilinin yüksekliğine. Ötekini kapı zili kamerasının kendi mikrofonuna bağlıyorsun, Kaya’nın izniyle. Aynı cihaz, aynı nokta, salı gecesiyle aynı.', 'deney_kaya'],
      ['nalan', 'Aynı cihaz, aynı yer. Avukat bey, buna itiraz edebilir misiniz?', 'deney_kaya'],
      [N, 'Avukat bir şey söylemiyor. Notlarına bir şey yazıyor. Kaya sana başparmağını kaldırıyor, kapı zilinin altından.', 'deney_kaya'],
      [N, 'Bir mikrofon birinci katta, bir mikrofon giriş katında. İki farklı yankı, iki farklı açı. Avukat hemen itiraz ediyor: “Salı gecesinin kaydı tek bir noktadan. Bu karşılaştırma bilimsel değil.” Savcı yardımcısı not alıyor.', 'deney_iki'],
      [N, 'İki mikrofon dokuzuncu basamakta. Ses net olacak. Ama avukat gülümsüyor. “Salı gecesinin kaydı birinci kattaki bir kapı zilinden alınmış. Siz dokuzuncu basamaktan kaydediyorsunuz. Aynı ses mi, farklı ses mi, kim bilecek?”', 'deney_merdiven'],
      [N, 'Komiser sana bakıyor. Bir şey diyecek, demiyor. Sakızını çiğniyor.', 'deney_merdiven'],
      [N, 'Önce Gülseren Hanım’ın bastonu. Bir polis memuru alıyor, beşinci kattan aşağı iniyor. Kauçuk uç. Her basamakta bir şey. Bir sürtünme, bir boğuk dokunuş. Kulaklıkta neredeyse hiçbir şey. Dalga formunda düz bir çizgi, arada küçük dalgalanmalar.'],
      [N, 'Gülseren Hanım giriş katında, kapısının önünde, bastonunun geri gelmesini bekliyor. Gözleri dolu. Yetmiş bir yaşında, ilk defa bastonu bir delil.'],
      ['gulseren', 'Gördünüz mü? Ses yok. Benim bastonum ses yapmaz. Kırk yıldır. Necdet bile duymazdı ben geldiğimde. Kedilere gizlice mama verirken bu sayede yakalanmazdım.'],
      [N, 'Lobide birkaç kişi gülüyor. Avukat bile. Ferruh Bey gülmüyor.'],
      [N, 'Sonra sıra ikinci bastona geliyor. Komiser masanın üstündeki bastonu alıyor. Kahverengi, cilalı ahşap, gümüş bir sap, pirinç bir uç. Ferruh Bey’in bastonu. Otuz yıllık.']],
      next: 'h1' },

    h1: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh', 'burak'], lines: [
      ['nalan', 'İkinci baston. Ferruh Bey’in bastonu. Kim yürüyecek?'],
      ['ferruh', 'Ben yürümeyeceğim. Kendi aleyhime delil üretmeye zorlanamam. Anayasa madde otuz sekiz. Avukatım bunu size söyleyecekti, ben söyledim.'],
      [N, 'Avukat başını sallıyor. “Müvekkilim yürümez” diyor. “Ve bastonu kim taşırsa taşısın, o kişinin yürüyüşü sesi değiştirir. Ağırlık, hız, adım. Bilimsel değil.”'],
      [N, 'Avukat haklı. Bir baston sesi, onu taşıyan kişinin adımıyla değişir. Ağırlık, hız, bastonun yere değme açısı. Ferruh Bey yetmiş beş yaşında, yavaş, ağır, her basamakta bir duraklama. Salı gecesinin kaydında da aynı ritim.'],
      [N, 'Birinin o ritmi taklit etmesi lazım. Yavaş, ağır, her basamakta bir duraklama, bastonu biraz sağa. Kim?'],
      [N, 'Sen yürüyebilirsin. Kaydı en iyi sen bilirsin, ritmi sen duydun. Ama kaydı yapan da sensin. Avukat bunu da itiraz eder.'],
      [N, 'Bir polis memuru yürüyebilir. Tarafsız. Ama ritmi bilmez.'],
      [N, 'Burak yürüyebilir. O gece sığınakta o sesi duydu. Ritmi kulağında. Ama bir elektrik hırsızı, bir tanık, bir şüpheli.', 'burak_tanik']],
      ipucu: 'Bastonu kim taşırsa, sesin ne kadar salı gecesine benzeyeceğini ve avukatın neye itiraz edeceğini belirler.',
      choices: [
        { t: 'Bastonu sen al. Salı gecesinin ritmini sen biliyorsun.', to: 'h1b', set: 'yuru_sen' },
        { t: '“Bir polis memuru yürüsün. Ben ritmi söyleyeyim, o uygulasın.”', to: 'h1b', set: 'yuru_polis', guven: { nalan: +1 } },
        { t: '“Burak yürüsün. O gece o sesi duyan o.”', to: 'h1b', set: 'yuru_burak', if: 'burak_tanik' }] },

    h1b: { set: 'apartman', mood: 'gece', on: ['nalan', 'ferruh', 'burak'], lines: [
      [N, 'Bastonu alıyorsun. Ağır. Ahşap sıcak, gümüş sap soğuk. Pirinç uç ışıkta parlıyor. Beşinci kata çıkıyorsun. Işık sönüyor. Karanlık. Salı gecesi gibi.', 'yuru_sen'],
      [N, 'Avukat aşağıdan sesleniyor: “Kaydı yapan kişi yürüyor. Taraf. Usulen itiraz.” Komiser: “Kayda geçti.” Kulaklık kulağında. Nefesini tutuyorsun. İlk basamak.', 'yuru_sen'],
      [N, 'Bir polis memuru alıyor bastonu. Genç, uzun boylu. Sen ona anlatıyorsun: yavaş, ağır, her basamakta bir duraklama, bastonu biraz sağa, önce baston sonra ayak. Memur başını sallıyor. Beşinci kata çıkıyor. Işık sönüyor.', 'yuru_polis'],
      [N, 'Burak bastonu alıyor. Eli titriyor. Ezgi ikinci katın sahanlığından ona bakıyor. Burak beşinci kata çıkıyor. Işık sönüyor. Karanlıkta Burak’ın nefesi. Sonra sesi, fısıltıyla: “Hatırlıyorum. Yavaş. Çok yavaş.”', 'yuru_burak'],
      [N, 'Tık. Beşinci kat. Tık. Tık. Dördüncü. Ses aşağı iniyor. Karanlıkta, mermerde. Herkes nefesini tutmuş. Kaya kapı zilinin altında, Gülseren Hanım kapısının önünde, Lal zili sıkıyor.'],
      [N, 'Üçüncü kat. Senin katın. Salı gecesi kapının önünden geçen ses. Aynı. Kulağın aynı diyor.'],
      [N, 'Birinci kat. Kaya’nın kapı zilinin önü. Tık. Tık. Dalga formunda dikenler. Keskin, yüksek. Salı gecesinin dikenleri gibi.'],
      [N, 'Ama bir şey daha var. Her dikenin hemen arkasında, milisaniyeler sonra, küçük bir diken daha. Bir yankı değil. Bir çift tık. Tık-tık. Bir şey titriyor. Pirinç ucun içinde bir şey.'],
      [N, 'Kulaklığı bastırıyorsun. Yavaşlatıyorsun, kafanda. Tık, ve hemen arkasından, çok hafif, tık. Bir çatlak. Pirinç ucun içinde, belki bir vida gevşemiş, belki bir çentik. Her darbede uç, sapında bir milim oynuyor ve ikinci bir ses çıkarıyor.'],
      [N, 'Salı gecesinin kaydını hatırlıyorsun. Kaç kere dinledin? Yüz kere. O kayıtta da her dikenin arkasında bir gölge vardı. Gürültü sanmıştın. Mermer yankısı. Değilmiş.'],
      [N, 'Baston lobiye iniyor. Işık yanıyor. Herkes sana bakıyor. Avukat gülümsüyor.'],
      ['ferruh', 'Bir baston sesi. Tebrikler. Bu apartmanda pirinç uçlu bir baston var, evet. İstanbul’da on bin tane var. Bu ses binlerce bastonda olur.']],
      next: 'h2' },

    h2: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      ['nalan', 'Avukat bey haklı. Bir sesin benzemesi aynı olması değil. Yedi numara, elinde başka bir şey var mı?'],
      [N, 'Var. Çift tık. Pirinç ucun içindeki gevşeklik. Bir parmak izi gibi. Bütün pirinç uçlu bastonlar tık der. Ama bu baston tık-tık der. Ve salı gecesindeki baston da tık-tık dedi.'],
      [N, 'Ama bunu bir lobiye, bir savcıya, bir avukata nasıl göstereceksin? Çoğu kulak bunu duymaz. Bir saniyenin binde biri. Bir gölge.'],
      [N, 'Kayıt cihazın elinde. Bilgisayarın masada. Lobinin hoparlörü yok ama Kaya’nın taşınabilir hoparlörü var, misafirleri için aldığı.'],
      [N, 'Herkes bekliyor. Ferruh Bey bastonunu geri istiyor, elini uzatmış. Avukat çantasını kapatmaya hazırlanıyor.']],
      ipucu: 'Bir fark ancak duyulursa delil olur. Bu farkı göstermenin üç yolu var: kulağa, göze, ya da bir tanığa.',
      choices: [
        { t: 'Hoparlörü bağla. İki kaydı yavaşlatıp art arda çal. Herkes kulağıyla duysun.', to: 'h2b', set: 'goster_yavas', delil: 'baston_ses', guven: { kaya: +1 } },
        { t: 'Bilgisayarı savcı yardımcısına çevir. Spektrogram. İki çift diken yan yana, renkli, ölçülü.', to: 'h2b', set: 'goster_spektro', delil: 'baston_ses', guven: { nalan: +1 } },
        { t: '“Burak, salı gecesi sığınakta duyduğun ses, bu bastonun sesi miydi? İkinci tıkı duydun mu?”', to: 'h2b', set: 'goster_burak', delil: 'baston_ses', if: 'burak_tanik' }] },

    h2b: { set: 'apartman', mood: 'gergin', on: ['nalan', 'ferruh', 'burak'], lines: [
      [N, 'Hoparlörü bağlıyorsun. Salı gecesinin kaydı, yüzde yirmi beş hızda. Tık, uzun, yankılı. Ve arkasından, belirgin, ayrı, ikinci bir tık. Lobide bir uğultu. Sonra bu gecenin kaydı. Aynı hız. Tık. Ve ikinci tık. Aynı.', 'goster_yavas'],
      [N, 'Gülseren Hanım “Duydum!” diye bağırıyor. Remzi Efendi başını sallıyor. Kaya “Abi ben bile duydum” diyor. Lal ayağa kalkmış. Savcı yardımcısı kulağını hoparlöre yaklaştırıyor, bir kere daha çalmanı istiyor.', 'goster_yavas'],
      [N, 'Bilgisayarı çeviriyorsun. Ekranda iki spektrogram. Mor, mavi, sarı, kırmızı. Her darbede bir dikey çizgi, frekansın yükseldiği an. Ve her çizginin hemen sağında, ince, soluk ikinci bir çizgi. Salı gecesi ve bu gece. Aynı mesafe. Aynı frekans. Dört bin iki yüz hertz.', 'goster_spektro'],
      [N, 'Savcı yardımcısı ekrana eğiliyor. Ölçüyor, cetvelle, ekranın üstünde. İki çizgi arasındaki mesafe her iki kayıtta da aynı: on bir milisaniye. Not alıyor. Avukat da eğiliyor. Bir şey söylemiyor bu sefer.', 'goster_spektro'],
      [N, 'Burak sana bakıyor. Sonra Ferruh Bey’e. Sonra yere. Yutkunuyor.', 'goster_burak'],
      ['burak', 'O gece kazan dairesinin kapısının arkasındaydım. Sığınağın betonunda. Tık sesleri vardı. Ve her birinin arkasında küçük bir ses. Bir saatin tıkırtısı gibi. Ben saat sandım. Gece yarısı, karanlıkta, bir saat çalıyor sandım. Şimdi bastonu elime alınca hissettim. Ucu oynuyor. O ses. O gece duyduğum ses bu.', 'goster_burak'],
      [N, 'Avukat ayağa kalkıyor. “Tanık bir elektrik hırsızıdır” diyor. “Güvenilirliği...” Savcı yardımcısı elini kaldırıyor. “Kayda geçti. Devam edin.”', 'goster_burak'],
      [N, 'Komiser bastonu masadan alıyor. Pirinç uca bakıyor. Bir çakıyla, nazikçe, ucu sapından oynatmaya çalışıyor. Uç bir milim oynuyor. Tıkırdıyor. Lobide herkes duyuyor. Tık.'],
      ['nalan', 'Uç gevşek. Bu bastona el konuldu. Laboratuvara gidiyor. Ucun içinde bir şey var mı, kan, kıl, sığınağın tozu, bakacağız.'],
      [N, 'Ferruh Bey kıpırdamıyor. Sonra yavaşça ayağa kalkıyor. Bastonsuz. İlk defa. Sendeliyor bir an. Avukat koluna giriyor. Ferruh Bey avukatın kulağına bir şey fısıldıyor.'],
      [N, 'Avukat boğazını temizliyor. Bir açıklama yapacak. Herkesin önünde.'],
      [N, 'Avukat açıklıyor: müvekkili salı gecesi saat on bir buçuk sularında uyuyamamış. Uyku ilacı etki etmemiş. Merdivenden inmiş, bahçe kapısının kilitli olup olmadığını kontrol etmiş, alışkanlıktan, hâkimlikten kalma. Sonra yukarı çıkmış. Kayıttaki ses müvekkilinin sesidir. Ama bir merdivende yürümek suç değildir.'],
      [N, 'Ferruh Bey hikâyesini değiştirdi. Bir saat önce uyuyordu. Şimdi merdivendeydi. Bahçe kapısındaydı. Ama sığınakta değil. Ve koltuğunun altındaki dikdörtgen?'],
      [N, 'Avukat devam ediyor. Müvekkili koltuğunun altında bir gazete taşıyormuş. Katlanmış. Kalın bir pazar gazetesi.'],
      [N, 'Bir gazete. Salı gecesi. Pazar gazetesi. Ve sığınağın dolabında, alt rafta, bir klasör genişliğinde boşluk.', 'delil_klasor']],
      next: 'h3' },

    h3: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Keşif bitiyor. Savcı yardımcısı ve kâtip gidiyor. Komiser telefonda, savcıyla. Komşular dağılıyor, fısıldaşarak. Bir şey değişti. Herkes bunu hissediyor. Ferruh Bey’in kapısının önünden geçerken artık başlarını eğiyorlar.'],
      [N, 'Merdivenden yukarı çıkıyorsun. Üçüncü kat. Kapının önünde biri. Ferruh Bey. Bastonsuz. Duvara yaslanmış. Işık yanmış. Kırk saniye.'],
      [N, 'Bastonsuz Ferruh Bey bambaşka bir adam. Küçük, yaşlı, kırılgan. Bir eli duvarda, öbürü papyonunda. Nefesi ağır. Beş kat merdiveni bastonsuz çıkamamış, senin katında durmuş.'],
      ['ferruh', 'Yedi numara. İyi kulaksınız. Otuz bir yıl bilirkişi dinledim. Hiçbiri bu kadar iyi duymadı.'],
      [N, 'Sesi alçak. Kibar. Ama yorgun. Bir hâkimin değil, yetmiş beş yaşında bir adamın sesi.'],
      ['ferruh', 'Necdet’i kırk yıldır tanırdım. Bu apartmanı birlikte kurduk. 1974. İnşaat iskelesinde fotoğraf çektirdik. Onun duvarında var. Benimkinde de var. Sen beni bilirsin, derdim ona. Hep derdim. Biz birbirimizi bilirdik.'],
      [N, '“Sen beni bilirsin.” Gülseren Hanım ve Burak’ın duyduğu cümle. Sığınakta. Ferruh Bey şimdi aynı cümleyi kuruyor, senin kapının önünde. Farkında mı?'],
      [N, 'Ferruh Bey bir şey daha söyleyecek gibi. Dudakları kıpırdıyor. Işık sönüyor. Karanlıkta yalnızca nefesi.']],
      ipucu: 'Ferruh Bey bir kapının önünde duruyor, bastonsuz ve karanlıkta. Ona ne dediğin, son bölümde ne söyleyeceğini değiştirebilir.',
      choices: [
        { t: 'Işığı yakma. Bir şey söyleme. Bekle, o konuşsun.', to: 'h3b', set: 'merdiven_sus' },
        { t: 'Işığı yak. “Sığınakta da öyle demiştiniz, değil mi? ‘Sen beni bilirsin Necdet.’”', to: 'h3b', set: 'merdiven_sor', guven: { nalan: +1 } },
        { t: 'Cebindeki kaydı başlat. Sonra ışığı yak: “Ferruh Bey, yukarı çıkmanıza yardım edeyim mi?”', to: 'h3b', set: 'merdiven_kayit' }] },

    h3b: { set: 'apartman', mood: 'gece', on: ['ferruh'], lines: [
      [N, 'Karanlıkta bekliyorsun. Ferruh Bey’in nefesi. Bir dakika. Sonra sesi, fısıltıyla, kendi kendine.', 'merdiven_sus'],
      ['ferruh', 'O merdiven çok dik. Hep söyledim. Ampulü değiştirin dedim. Kırk yıl. Kimse değiştirmedi. Bir ampul. Bir ampul gevşek olunca insan düşer.', 'merdiven_sus'],
      [N, 'Ampul gevşek. Kimse ampulün gevşek olduğunu söylemedi lobide. Herkes yanmış dedi. Ferruh Bey gevşek dedi. Karanlıkta. Farkında olmadan.', 'merdiven_sus'],
      [N, 'Işığı yakıyorsun. Soruyu soruyorsun. Ferruh Bey gözlerini kırpıştırıyor. Bir an, bir saniye, yüzü çöküyor. Sonra toparlanıyor. Hâkim geri geliyor.', 'merdiven_sor'],
      ['ferruh', 'Sığınağa hiç inmedim, yedi numara. Bunu avukatım söyledi. Ben de söylüyorum. Bir cümle, kırk yıllık bir dostluğun cümlesi. Herkes söyler. Siz de bir gün birine söylersiniz.', 'merdiven_sor'],
      [N, 'Ama sesi titriyor. Avukatı yanında değil. Bastonu yanında değil. Ve “sığınağa hiç inmedim” derken gözleri merdivenin aşağısına, bodruma kayıyor.', 'merdiven_sor'],
      [N, 'Kayıt başlıyor. Işığı yakıyorsun. Ferruh Bey sana bakıyor, uzattığın kola. Bir an tereddüt ediyor. Sonra koluna giriyor. Yukarı çıkıyorsunuz, yavaş, yavaş. Dördüncü kat.', 'merdiven_kayit'],
      ['ferruh', 'Necdet de böyle yardım ederdi bana. Kırk yıl. Bu merdivenleri birlikte çıkardık. Son yıllarda o bana, ben ona. Salı gecesi de... salı gecesi de çıkmamız lazımdı. Birlikte. Konuşarak.', 'merdiven_kayit'],
      [N, 'Ferruh Bey duruyor. Beşinci katın sahanlığında. Kolunu çekiyor. “Teşekkürler” diyor. Kapısını açıyor. İçeri girmeden önce dönüyor. “Kaydınızı silin” diyor. “Bir yaşlı adamın gevezeliği. Bir mahkeme bunu dinlemez.” Kapı kapanıyor.', 'merdiven_kayit'],
      [N, 'Ferruh Bey duvardan kendini itiyor. Merdivene dönüyor. Yavaş yavaş yukarı çıkıyor. Bastonsuz. Her basamakta duruyor. Tık sesi yok bu sefer. Sadece bir yaşlı adamın ayak sesleri.', '!merdiven_kayit'],
      [N, 'Dairene giriyorsun. Kapıyı iki kere kilitliyorsun. Telefonun titriyor. Komiser.'],
      [N, 'Komiser anlatıyor: savcı ikna oldu. Yarın sabah sekizde kazan dairesinin küllüğü arama kararı. Bastonun ucu laboratuvarda. Ama tapu yarın on birde. Ferruh Bey imzayı atarsa, para Selim’in hesabına geçerse, akşam Bodrum. Savcı yurt dışı çıkış yasağı için daha fazlasını istiyor. Bir itiraf. Ya da klasör.'],
      [N, 'Klasör. Necdet Bey’in “alacağım” dediği klasör. Asansör Bakım 2019-2024. Bir pazar gazetesi değil.']],
      next: 'h4' },

    h4: { set: 'ev', mood: 'gece', on: ['lal', 'kaya'], son: true, lines: [
      [N, 'Gece iki. Uyuyamıyorsun. Balkonda oturuyorsun. Moda’nın çatıları karanlık. Bir kedi bahçede miyavlıyor. Necdet adlı sarı kedi, belki.'],
      [N, 'Lal mesaj atıyor: “Uyuyamadım. Sen de uyumamışsındır. Yarın sabah sekizde kazanın başında olacağım. Dedem için.”', 'gece_lal'],
      [N, 'Kaya mesaj atıyor: “Uyuyamadım. Kapı zili kamerasının başında oturuyorum. Bu gece kimse merdivenden geçerse görürüm. Sen uyu. Ben nöbetteyim.”', 'gece_kaya2'],
      [N, 'Lal ve Kaya ikisi birden mesaj atıyor. Lal: “Yarın sabah kazanın başında olacağım.” Kaya: “Kamera başında nöbetteyim.” Bir apartman uyumuyor.', '!gece_lal'],
      [N, 'Ve bir koku. Bahçeden yukarı süzülen. Vişne değil. Yanık. Kâğıt yanığı. Ağustosun sonunda, gece ikide.'],
      [N, 'Balkonun korkuluğundan aşağı bakıyorsun. Bahçede, sığınağın küçük penceresinin yanında, kazan dairesinin havalandırma ızgarası. Izgaradan ince bir duman çıkıyor. Gri, kıvrılarak.'],
      [N, 'Birisi kazan dairesinde. Şimdi. Yarın sabah sekizde küllük aranacak. Biri o küllüğü bu gece temizliyor.'],
      [N, 'Telefonun titriyor. Kaya: “Biri merdivenden aşağı indi. Az önce. Bodruma. Kapüşonlu. Hızlı. Genç. Ferruh Bey değil.”', 'gece_kaya2'],
      [N, 'Telefonun titriyor. Kaya: “Uyanık mısın? Kamera bir hareket kaydetti. Biri merdivenden bodruma indi. Genç. Hızlı.”', '!gece_kaya2'],
      [N, 'Genç. Hızlı. Selim? Selim’in kayınpederinin dairesinin anahtarı var. Belki Remzi Efendi’nin panosundaki kazan dairesinin anahtarı da.'],
      [N, 'Komiser’i arayabilirsin. Yirmi dakikada gelir. Ama küllük yirmi dakikada temizlenir.'],
      [N, 'Ya da terliklerini giyip merdivenden aşağı inebilirsin. Şimdi. Karanlıkta. Işığı yakmadan.']],
      gelecek: 'Gece ikide kazan dairesinde biri bir küllüğü temizliyor, yarın on birde tapuda bir imza atılacak ve sen elinde bir el feneriyle karanlık bir merdivenin başındasın.' }
  }
};
