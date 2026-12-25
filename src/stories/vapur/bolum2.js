import { N } from '../_ortak.js';

// Yedi Bindi, Altı İndi · 1. Sezon · Bölüm 2: "Ajandadan Bir Sayfa"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/VAPUR_KANON.md
// Mekânlar: vapur_guverte/gece (cankurtaran sandalları), vapur/gece ve vapur/gergin (salon), oda/gece (mürettebat odası).
// KARAKTERLER: metin, ece, nazli, sevim, bora, hayri, kemal.
// Büyük kararlar: k2_ece_sakla / k2_ece_teslim (b2: anahtarı kimin aldığı), k2_telefon_bak / k2_telefon_teslim (b6: cebindeki telefon).
// Okunan önceki bayraklar: k1_dosya_bak, k1_metinle, k1_salonda, metinle_bindin, mesaji_gordun.
// Mini oyunlar: v2ara (karanlıktan sonra salon), v2kanit (Kaptan’a delil). Süreli karar: b6.

export const bolum2 = {
  start: 'v2soguk',
  gorevler: [
    { id: 'v2_yalan', ad: 'Kim yalan söylüyor?', alt: 'Ece kayıp, yedek anahtar yok, telefon yok. Kadıköy’e kadar herkes bir şey saklıyor.',
      adimlar: [{ id: 'ece', ad: 'Ece’yi bul' }, { id: 'salon', ad: 'Karanlıkta salonda ne değişti?' }, { id: 'kanit', ad: 'Kaptan’ı bir delille ikna et' }], gerek: 2,
      odul: { guven: { ece: +1 }, not: 'Ece sana biraz daha güveniyor.' } }],
  onceki: [
    ['Nazlı’nın dosyasını açtın. İlk cümle, sana gelen e-postanın ilk cümlesiydi.', 'k1_dosya_bak'],
    ['Nazlı’nın dosyasını açmadın.', 'k1_dosya_kapali'],
    ['Işıklar gidince Metin’le makine dairesindeydin.', 'k1_metinle'],
    ['Işıklar gidince salonda kaldın. Biri montunun yanından geçti; bergamot kokuyordu.', 'k1_salonda']],
  nodes: {
    v2soguk: { set: 'vapur', mood: 'gergin', soguk: true, lines: [
      [N, 'Saat ikiye çeyrek var. Montunun cebinde bir şey titriyor.'],
      [N, 'Elini sokuyorsun ve parmakların soğuk bir camla karşılaşıyor. Bu senin telefonun değil.'],
      [N, 'Salondaki herkes sana bakıyor. Ekranda tek bir isim yanıp sönüyor: “Sevim.”'],
      [N, 'Yarım saat önce bu telefon ölü bir adamın masasındaydı.']],
      next: 'b0' },

    b0: { set: 'vapur', mood: 'gergin', bolum: 'Bölüm 2 · Ajandadan Bir Sayfa', on: ['hayri', 'sevim', 'bora', 'kemal'], lines: [
      [N, 'Saat biri on yedi. Işıklar geri geleli iki dakika oldu ve salonda herkes aynı anda konuşuyor.'],
      ['sevim', 'Kocamın telefonu masadan kayboldu, kapı ardına kadar açık, siz hâlâ “yerinizde kalın” diyorsunuz!'],
      ['bora', 'O kız kaçtı işte! Çizmesi güvertede. Daha ne arıyorsunuz?'],
      ['hayri', 'Kimse bağırmasın. Kemal Usta, say.'],
      [N, 'Kemal Usta parmağıyla tek tek gösteriyor: Sevim Hanım, Bora, Nazlı Hanım, Fehime Teyze, sen. Sonra elini indiriyor.'],
      ['kemal', 'Yedi bindi. Biri öldü, biri yok. Beş.'],
      [N, 'Sevim Hanım titreyen elleriyle eldivenlerini çıkarıp yeniden takıyor. Bora bir an annesine uzanacak gibi oluyor, vazgeçiyor.']],
      ipucu: 'Bu gece herkes korkuyor. Kimi sakinleştirdiğin, kimin sana açılacağını belirler.',
      choices: [
        { t: 'Sevim Hanım’ın yanına git, bir bardak su uzat.', to: 'b1', set: 'v2_sevim_su' },
        { t: 'Bora’nın önüne geç: “Ece’yi suçlamadan önce onu bulalım.”', to: 'b1', set: 'v2_bora_dur', guven: { ece: +1 } }] },

    b1: { set: 'vapur_guverte', mood: 'gece', on: ['hayri', 'metin'], lines: [
      [N, 'Sevim suyu alıyor ama içmiyor. “Teşekkür ederim” diyor, otuz yıldır kimseye söylememiş gibi.', 'v2_sevim_su'],
      [N, 'Bora sana bir şey diyecek oluyor, sonra omuz silkip matarasına dönüyor.', 'v2_bora_dur'],
      [N, 'Saat biri yirmi. Kaptan Hayri güvertede, fenerini kıç tarafındaki sandallara tutuyor. Yağmur incelmiş, rüzgâr ise hiç dinmiyor.'],
      ['hayri', 'Ece Hanım vapurdan inmedi. İnemez; Kadıköy’e daha yarım saat var. Bir yerde saklanıyor.'],
      ['hayri', 'Metin, sen sandallara bak. Ben köşke çıkıyorum, yanaşmayı ayarlamam lazım.'],
      ['metin', 'Gazeteci de benimle gelsin, Kaptanım. Karanlıkta yanımdaydı, gözü keskin.', 'k1_metinle'],
      [N, 'Kaptan bir an Metin’e bakıyor, sonra başını sallayıp köşke çıkıyor.', 'k1_metinle'],
      [N, 'Kıç tarafında dört turuncu sandal, brandaları iplerle bağlı. Üçüncüsünün ipi çözülmüş, ucu ıslak tahtada sürünüyor.'],
      [N, 'Islak tahtaların üstünde çıplak bir ayak izi var; topuğu yok, yalnızca parmakları. Sandallara doğru gidiyor.']],
      ipucu: 'Korkan biri bulunmak istemez. Yanında kim olduğuna göre konuşur.',
      choices: [
        { t: 'Metin’den feneri iste: “Sandallara birlikte bakalım.”', to: 'b2', set: 'fener', guven: { metin: +1 } },
        { t: 'Çıplak ayak izini tek başına takip et.', to: 'b2', set: 'iz_takip', guven: { ece: +1 } }] },

    b2: { set: 'vapur_guverte', mood: 'gece', on: ['ece'], adim: 'v2_yalan.ece', lines: [
      [N, 'Metin fenerle önden yürüyor. Üçüncü sandalın brandası içeriden tutuluyor.', 'fener'],
      [N, 'İz üçüncü sandalda bitiyor. Brandanın kenarından ince topuklu tek bir çizmenin burnu görünüyor.', 'iz_takip'],
      [N, 'Brandayı kaldırıyorsun. Ece dizlerini göğsüne çekmiş, titriyor. Avucunda pirinç bir anahtar sıkıyor; üstünde “B. Mevki” yazıyor.'],
      ['ece', 'Ben öldürmedim. Yemin ederim. On biri yirmide gittim, güverteden, sürgülü kapıdan. Sağdı. Bağırıyordu.'],
      ['ece', 'Küpem orada düştü. Karanlıkta anahtarı alıp küpeyi aramaya girdim. Yerdeydi o. Telefon masada yanıyordu.'],
      ['ece', 'Sonra kapıda biri durdu. Topukları yoktu, ses çıkarmıyordu. Ben de kaçtım.'],
      [N, 'Anahtarı sana uzatıyor. Eli buz gibi.'],
      ['ece', 'Kaptana anahtarı benim aldığımı söyleme. Lütfen. Bunu duyarlarsa beni bir daha hiçbir sete almazlar.']],
      soru: 'Kaptana ne söyleyeceksin?',
      ipucu: 'Ece’yi korursan sana borçlu kalır. Ama yalanın bir gün polis masasına gelir.',
      choices: [
        { t: 'Anahtarı cebine koy: “Güvertede buldum diyeceğim. Sen de yanımdan ayrılma.”', to: 'b2a', set: 'k2_ece_sakla', guven: { ece: +2 },
          buyuk: 'Ece için yalan söyledin. Anahtarı güvertede bulduğunu söyleyeceksin.' },
        { t: '“Kaptan bilmeli. Ama ben yanında olacağım, birlikte anlatacağız.”', to: 'b2b', set: 'k2_ece_teslim', guven: { ece: -1 },
          buyuk: 'Ece’nin anahtarı aldığını Kaptan’a söyledin. Ece bunu unutmayacak.' }] },

    b2a: { set: 'vapur_guverte', mood: 'gece', on: ['ece', 'hayri'], lines: [
      [N, 'Ece’nin koluna girip salona götürüyorsun. Kaptan merdivende sizi karşılıyor.'],
      [N, '“Anahtar güvertedeydi” diyorsun, “korkuluğun dibinde.” Kaptan anahtarı alıp uzun uzun yüzüne bakıyor.'],
      ['hayri', 'Korkuluğun dibinde. Peki. Ben de öyle yazarım.'],
      [N, 'Ece yanında yürürken parmaklarını bir an senin bileğine bastırıyor.']],
      next: 'b2c' },

    b2b: { set: 'vapur_guverte', mood: 'gergin', on: ['ece', 'hayri', 'bora'], lines: [
      [N, 'Ece’yi salona götürüyorsun. Kaptana anahtarı uzatıp her şeyi anlatıyorsun: on biri yirmi, küpe, karanlık, kapıdaki kişi.'],
      ['hayri', 'Anahtarı karanlıkta aldınız ve ölü bir adamın odasına girdiniz. Bunu polise siz anlatacaksınız, Ece Hanım.'],
      ['bora', 'Gördünüz mü? Söyledim ben! İki milyonluk dava, gece yarısı kaçış!'],
      [N, 'Ece sana bakmıyor. Kolunu elinden çekip camın dibindeki yerine oturuyor.']],
      next: 'b2c' },

    b2c: { set: 'vapur', mood: 'gece', on: ['ece'], lines: [
      [N, 'Ece’nin yanına çömeliyorsun. Islak saçlarının arasından sana bakıyor; ağladığını saklamaya çalışmıyor artık.'],
      ['ece', 'Kırk birinci sahneyi biliyor musun? Yapımcı yere yığılır, herkes onu ölü sanır. Sonra kalkar.', 'k2_ece_sakla'],
      ['ece', 'Kırk birinci sahne. Yapımcı yere yığılır, herkes ölü sanır. Sonra kalkar. Bunu da Kaptan’a söyle istersen.', 'k2_ece_teslim'],
      ['ece', 'Geçen hafta setin ortasında provasını yaptık. Cemal Bey yere yattı, hepimiz başında ağladık. Sonra kalkıp “Böyle ağlayacaksınız” dedi.'],
      [N, 'Elini sol kulağına götürüyor. Küpenin yerinde yalnızca kızarıklık var.'],
      ['ece', 'İçeri girdiğimde bir an onun yine kalkacağını sandım. Kalkmadı.']],
      ipucu: 'Ece bir sahneyi anlatıyor. Ona inanıp inanmamak, sonra kimi ciddiye alacağını belirler.',
      choices: [
        { t: '“Sahne miydi bu, Ece? Gerçekten öldü mü sence?”', to: 'b2d', set: 'v2_sahne_sordun', delil: 'sahne41' },
        { t: '“Kalkmadı. Şimdi kendi sahneni düşün. Polise ne diyeceksin?”', to: 'b2d', set: 'v2_ece_polis', guven: { ece: +1 } }] },

    b2d: { set: 'vapur', mood: 'gece', on: ['ece'], lines: [
      ['ece', 'Bilmiyorum. Bu adamla iki yıldır her şey sahne. Ölümü bile bir sahne olsa şaşırmam.', 'v2_sahne_sordun'],
      [N, 'Kendi cümlesine gülüyor, sonra gülmesi bir hıçkırığa dönüşüyor.', 'v2_sahne_sordun'],
      ['ece', 'Doğruyu. Hepsini. Küpeyi, anahtarı, iki milyonu. Ama sen de yanımda ol.', 'v2_ece_polis'],
      [N, 'Ece’nin titremesi biraz diniyor. Kemal Usta’nın getirdiği havluyu ikiye katlayıp dizlerine örtüyor.']],
      next: 'b3' },

    b3: { set: 'vapur', mood: 'gergin', on: ['sevim', 'bora', 'nazli'], lines: [
      [N, 'Salonda herkes yerinde ama hiçbir şey yerinde değil. Sevim Hanım ilk kez ayakta; Bora boş matarasını avucunda çeviriyor.'],
      [N, 'Nazlı sobanın yanında bir havluyla Ece’nin saçını kuruluyor. Parmakları sakin ve düzgün; tek bir tel bile çekmiyor.'],
      [N, 'Kemal Usta büfede bardakları tek tek yıkayıp tezgâha ters diziyor. Cemal Bey’in ince belli bardağını dizinin en sonuna, ötekilerden biraz ayrı koyuyor.'],
      [N, 'Karanlıktan önce gördüklerinle şimdiki salon arasında bir fark var. Ne olduğunu bulman lazım.']],
      next: 'v2ara' },

    v2ara: { set: 'vapur', mood: 'gergin', lines: [
      [N, 'Kaptan kapıda. Herkes birbirine bakıyor, kimse salona bakmıyor.']],
      ipucu: 'Karanlıkta bir şey alınmış, bir şey yer değiştirmiş. Işıklar sönmeden önceki salonu hatırla.',
      oyun: { tur: 'ara', soru: 'Karanlıkta salonda ne değişti?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'sise', ad: 'Raftaki vazo', t: 'Raftaki vazonun arkasındaki pirinç çivi boş. Yedek anahtar karanlıkta gitmiş, şimdi başka bir cepte.' },
          { yer: 'koridor', ad: 'Merdiven', t: 'Merdivende güverteye koşan bir iz var: bir çizme topuğu, bir çorap, bir çizme, bir çorap. Biri tek çizmeyle kaçmış.' },
          { yer: 'sol_sira', ad: 'Saksıların yanı', t: 'Saksıların yanındaki kule yerinde: dosya, defter, kalem. Ama sırası değişmiş. Kalem artık en altta.' },
          { yer: 'can', ad: 'Mor lamba', bos: true, t: 'Mor lamba yanmaya devam ediyor. Bu gece yerinde duran tek şey o. Bir de Fikret.' },
          { yer: 'sag_sira', ad: 'Koltuklar', bos: true, t: 'Fehime Teyze karanlığı uyuyarak geçirmiş. Kucağında mandalina kabukları var.' }],
        sonucMetni: { tamam: 'Anahtar yok, biri tek çizmeyle kaçmış, biri eşyalarını yeniden dizmiş. Karanlıkta salon boş durmamış.', eksik: 'Sevim Hanım’ın sesi yükseliyor. Turun yarıda kalıyor.' } },
      choices: [
        { t: 'Salonda değişenleri gördün.', to: 'b4', sonuc: 'tamam', set: 'v2_kule', adim: 'v2_yalan.salon' },
        { t: 'Salona şöyle bir baktın.', to: 'b4', set: 'v2_bakti' }] },

    b4: { set: 'vapur', mood: 'gece', on: ['nazli', 'ece'], lines: [
      [N, 'Nazlı’nın sıraya üst üste dizdiği defter ve kitapların arasında kalem artık en altta. Karanlıktan önce en üstteydi.', 'v2_kule'],
      [N, 'Nazlı havluyu katlarken dosyasından bir kâğıt kayıp ayağının dibine düşüyor. Eğilip alıyorsun.'],
      [N, 'Bir ajanda sayfası; bu perşembenin tarihi atılmış. Küçük, dik bir el yazısıyla tek bir satır var: “23.20 Ece. C. ile konuşacak.”'],
      ['nazli', 'O benim. Yarınki toplantının notları. Ver lütfen.'],
      [N, 'Nazlı elini uzatmış bekliyor. Ece havlunun altından sayfaya bakıyor ve yüzü bembeyaz kesiliyor.'],
      [N, 'Sayfanın kenarı kuru. Bütün gece ıslak bir dosyanın içinde duran bir kâğıt bu kadar kuru kalmaz; biri onu az önce yazmış ya da az önce çıkarmış.']],
      ipucu: 'Bir sayfa bazen tam düşmesi gereken yere düşer.',
      choices: [
        { t: 'Sayfayı herkese göster: “Ece, saat on biri yirmi.”', to: 'b4a', set: 'ece_suclandi', guven: { ece: -1 } },
        { t: 'Sayfayı Nazlı’ya geri uzat: “Bu not sende ne arıyor?”', to: 'b4b', set: 'ajanda_sordun', guven: { nazli: -1 } },
        { t: 'Sayfayı katlayıp cebine koy. Şimdilik bir şey deme.', to: 'b4c', set: 'ajanda_cepte' }] },

    b4a: { set: 'vapur', mood: 'gergin', on: ['ece', 'sevim', 'nazli'], lines: [
      [N, 'Salon bir anda Ece’ye dönüyor. Sevim kollarını kavuşturuyor; Bora ıslık çalıyor.'],
      ['ece', 'Evet, gittim! Söyledim zaten! Ama bunu ben yazmadım. Bunu kim yazdı?'],
      [N, 'Nazlı havluyu katlayıp sobanın üstüne bırakıyor. Hiçbir şey söylemiyor.']],
      next: 'b5' },

    b4b: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      ['nazli', 'Ece on biri yirmide Cemal’le konuşacaktı. Bana söylemişti. Yazdım. Ben her şeyi yazarım.'],
      [N, 'Sayfayı alıp dosyasının en altına koyuyor. Sesi düz, ama bir cümlenin sonunda kalemini kaldırır gibi duraksıyor.'],
      ['nazli', 'Bir şey daha. Notları yere düşüren ben değilim. Vapur düşürdü.']],
      next: 'b5' },

    b4c: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Sayfayı katlayıp cebine koyuyorsun. Nazlı elini indiriyor, bir an sana bakıyor.'],
      ['nazli', 'Peki. Sende kalsın. Ama dikkat et; kâğıt cepte ıslanır.']],
      next: 'b5' },

    b5: { set: 'vapur', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Kadıköy’e yirmi dakika var. Arka sırada Fehime Teyze uyanıyor; mandalina filesini kucağına çekip tek tek sayıyor.'],
      [N, 'Filenin dibinde gazeteye sarılı bir paket daha var. Üstüne kurşun kalemle iri harflerle “Kızıma” yazılmış.'],
      [N, '“On bir” diyor kendi kendine. “On iki koymuştum. Biri eksik.” Gözü bir an köşkün merdivenine, sonra sobanın yanına kayıyor ve yeniden kapanıyor.'],
      ['kemal', 'Fehime Hanım’ın filesini bu vapurda herkes bilir. Yirmi yıldır her perşembe Karaköy’den mandalina alır, Kadıköy’de kızına götürür.'],
      [N, 'Kadın gözlerini açmadan başını cama yaslıyor. Uyuyor mu, dinliyor mu, anlayamıyorsun.']],
      ipucu: 'Uyuyan biri her şeyi kaçırır. Uyuyor gibi yapan ise her şeyi görür.',
      choices: [
        { t: 'Yanına otur: “Teyze, karanlıkta biri geçti mi yanınızdan?”', to: 'b5f', set: 'v2_fehime_sordun' },
        { t: 'Sıraların altından eksik mandalinayı aramaya başla.', to: 'b5f', set: 'v2_mandalina', guven: { fikret: +1 } }] },

    b5f: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Fehime Teyze gözünü açmadan cevap veriyor: “Uyuyordum, evladım. Ben vapurda hep uyurum.” Ama filesini göğsüne biraz daha bastırıyor.', 'v2_fehime_sordun'],
      [N, 'Sıraların altında üç mandalina buluyorsun, hiçbiri eksik olan değil. Fehime Teyze birini sana uzatıyor: “Al, aradın ya.” Camın dışında Fikret kanadını açıp kapatıyor.', 'v2_mandalina'],
      [N, 'Nazlı sobanın yanında, Ece’nin ıslak havlusunu sobanın üstüne sermiş. Kalemini kaldırıp sana bakıyor.'],
      ['nazli', 'Bana da soracakların var, değil mi? Sor. Vapur yanaşmadan.']],
      ipucu: 'Nazlı her soruya cevap verecek. Önemli olan, hangi cevabın hazırlanmadığı.',
      choices: [
        { t: '“Lavaboya gittiniz. Saçınız neden sırılsıklamdı?”', to: 'qn_a', set: 'lavabo_sordun', delil: 'lavabo' },
        { t: '“Cemal’le en son ne zaman konuştunuz?”', to: 'qn_b', set: 'son_konusma' },
        { t: '“Dosyanızda bir roman var. Son Vapur. Sizin mi?”', to: 'qn_c', set: 'roman_sordun', if: 'k1_dosya_bak', guven: { nazli: -1 } },
        { t: '“Dosyanızda daktiloyla yazılmış sayfalar var. Ne yazıyorsunuz?”', to: 'qn_c', set: 'roman_sordun', if: 'k1_dosya_kapali' }] },

    qn_a: { set: 'vapur', mood: 'gece', on: ['nazli', 'kemal'], lines: [
      ['nazli', 'Penceresi açıktı. Söyledim ya. Yağmur içeri doluyordu.'],
      ['kemal', 'O lavabonun penceresi on yıldır boyayla yapışık, kızım. Ben on biri buçukta girdim, içerisi bomboştu.'],
      [N, 'Nazlı Kemal Usta’ya dönüp yavaşça gülümsüyor.'],
      ['nazli', 'O zaman öbür lavaboydu, Kemal Usta. Bu vapurda iki lavabo var.'],
      [N, 'Kemal Usta bir şey demiyor. Bu vapurda kaç lavabo olduğunu ondan iyi kimse bilmez.']],
      next: 'b5k' },

    qn_b: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      ['nazli', 'Akşam yedide. Yapımın ofisinde. Yarınki basın toplantısını konuştuk.'],
      [N, '“On biri yirmi ikide telefonunuz çaldı” diyorsun. “Ekranda tek bir harf vardı.”', 'nazli_yaninda'],
      ['nazli', 'Biri yanlış aradı. Tek harfle kaydettiğim çok kişi var. Kendi adımı da tek harfle kaydederim.', 'nazli_yaninda'],
      ['nazli', 'Ondan sonra konuşmadık. Cemal Bey benimle konuşmazdı; bana yazdırırdı.']],
      next: 'b5k' },

    qn_c: { set: 'vapur', mood: 'gece', on: ['nazli'], lines: [
      [N, 'Nazlı’nın parmakları dosyanın lastiğinde duruyor.'],
      ['nazli', 'Dosyama bakmışsın. Sayfaların sırası değişmişti, fark ettim.', 'k1_dosya_bak'],
      ['nazli', 'Eski bir roman. Hiç basılmadı. Yirmi iki yıl önce yazdım. Bu gece yanımda olması tesadüf.'],
      [N, 'Dosyayı dizine koyup üstüne iki elini birden bastırıyor.']],
      next: 'b5k' },

    b5k: { set: 'vapur', mood: 'gece', on: ['hayri'], lines: [
      [N, 'Kaptan Hayri merdivenin başında, köşke çıkmadan duruyor. Yanına gidiyorsun; dümenin üstünde eski bir çerçeve asılı: “Son sefer de bir seferdir. R. Erk.”'],
      ['hayri', 'Bir şey soracaksan çabuk sor. Yanaşmaya on beş dakika var.']],
      ipucu: 'Kaptan bu gece bir şeyi saklıyor. Belki iki şeyi.',
      choices: [
        { t: '“Telsiz bu gece mi bozuldu, Kaptanım?”', to: 'qk_a', set: 'telsiz_yalan' },
        { t: '“Çerçevedeki R. Erk kim?”', to: 'qk_b', set: 'riza_sordun' }] },

    qk_a: { set: 'vapur', mood: 'gece', on: ['hayri'], lines: [
      ['hayri', 'Bu gece bozuldu. Fırtınadan.'],
      [N, '“Metin üç haftadır bozuk olduğunu söyledi” diyorsun. Kaptan kasketini çıkarıp yağmurunu silkeliyor.'],
      ['hayri', 'Metin çok konuşur. Babası da öyleydi.'],
      [N, 'Seyir defterini açıyor. “Telsiz arızalı” satırının üstünden kalemle ikinci kez geçmiş; kâğıt neredeyse delinmiş.']],
      next: 'v2kanit' },

    qk_b: { set: 'vapur', mood: 'gece', on: ['hayri'], lines: [
      ['hayri', 'Rıza Kaptan. Benim kaptanımdı. Bu vapurda öldü, yirmi iki yıl önce, bir kasım gecesi. Dümende.'],
      [N, 'Çerçeveyi düzeltiyor, oysa çerçeve zaten düzgün.'],
      ['hayri', 'Vapuru yanaştırdı, sonra köşkte oturdu ve kalkmadı. Ben ikinci kaptandım. Gerisini sorma.'],
      [N, 'Ama gözü bir an aşağıya, salonun kapısına, sobanın yanında oturan kadına kayıyor.']],
      next: 'v2kanit' },

    v2kanit: { set: 'vapur', mood: 'gece', on: ['hayri'], lines: [
      [N, 'Kaptan seyir defterini açıp sana dönüyor. Mavi kaplı defterin sayfasında iri, yuvarlak bir yazı var.'],
      ['hayri', 'Polise ne söyleyeceğimi yazıyorum. Bir şey bildiğini düşünüyorsan göster. Laf değil, elle tutulur bir şey göster.']],
      ipucu: 'Kaptan söz istemiyor. Kendi gözüyle görebileceği bir şey istiyor.',
      oyun: { tur: 'kanit', kim: 'hayri', soru: 'Kaptan Hayri’ye ne gösteriyorsun?', esyalar: [
        { id: 'virgul', delil: 'noktali_virgul', sonuc: 'dogru', tepki: 'Kaptan bir süre susuyor. “Bana da büyük harfle yazardı. Hiç nokta koymazdı.” Defterine bir şey not ediyor.' },
        { id: 'sac', delil: 'islak_sac', sonuc: 'dogru', tepki: 'Kaptan lavaboya doğru bakıyor. Bir şey diyecek gibi oluyor, demiyor. Defterine bir şey not ediyor.' },
        { id: 'cay', delil: 'soguk_cay', sonuc: 'dogru', tepki: '“Kemal Usta’nın çayı soğumaz, içilir” diyor Kaptan. “Soğuduysa, içecek kimse kalmamış demek.”' },
        { id: 'kupe', delil: 'kupe', sonuc: 'yanlis', tepki: 'Kaptan omuz silkiyor. “Bir kadın küpe düşürür. Bu vapurda her sefer bir küpe bulunur.”' },
        { id: 'kalem', ad: 'Kendi kalemin', t: 'Mavi, ucu çiğnenmiş bir gazeteci kalemi.', sonuc: 'komik', tepki: 'Kaptan kaleme bakıyor, sonra sana. “Bununla mı soracaksın? Peki. Kırk yıldır daha tuhafını gördüm.”' }] },
      choices: [
        { t: 'Kaptan’a sağlam bir delil gösterdin.', to: 'b5b', sonuc: 'dogru', set: 'v2_kaptan_ikna', adim: 'v2_yalan.kanit' },
        { t: 'Kaptan ikna olmadı ama yol verdi.', to: 'b5b', set: 'v2_kaptan_suphe' }] },

    b5b: { set: 'vapur_guverte', mood: 'gece', on: ['bora'], lines: [
      [N, 'Kıç güvertesinde Bora tek başına, korkuluğa yaslanmış. Matarasının kapağındaki ince zincir rüzgârda demire vurup duruyor. Boş matarayı denize atacakmış gibi tutuyor, atmıyor.'],
      ['bora', 'Babam beni hiç sevmedi, biliyor musun? Ama bu gece bir kere kapısını çaldım. On biri kırkta.'],
      ['bora', 'Seslendim. “Baba, konuşalım.” Ses yok. Ben de küstü sandım. Hep küserdi.'],
      [N, 'Islak süet ayakkabılarına bakıyor. Koridor kupkuruydu; o kapıya güverteden, sürgülü kapının önünden gitmiş.'],
      ['bora', 'Polise söyleme bunu. Kapının önünde başka bir şey de vardı ama. Neyse.']],
      ipucu: 'Bora bir şeyi yarım bıraktı. Üstüne gidersen kapanır, beklersen bir gün tamamlar.',
      choices: [
        { t: '“Kapının önünde ne vardı, Bora?”', to: 'b5c', set: 'v2_bora_bastir' },
        { t: 'Bir şey deme. Matarayı cebine geri koymasını bekle.', to: 'b5c', set: 'v2_bora_bekle' }] },

    b5c: { set: 'vapur', mood: 'gece', on: ['bora', 'metin'], delil: 'bora_kapi', lines: [
      ['bora', 'Hiçbir şey. Bir kâğıt. Islak bir kâğıt. Denize attım. Bitti, tamam mı?', 'v2_bora_bastir'],
      [N, 'Bora matarayı cebine koyup içeri yürüyor. Kapıda duruyor: “Bir peçeteydi” diyor arkasını dönmeden. “Dört kere katlanmış.”', 'v2_bora_bekle'],
      [N, 'Salona dönerken Metin büfenin önünde seni bekliyor. Elinde iki bardak çay var.'],
      ['metin', 'Kemal Usta yaptı, ben taşıdım. Kadıköy’e on dakika var. Sonra herkes dağılacak, polis bizi tek tek alacak.']],
      ipucu: 'Metin bir şey sormak istiyor ama sormuyor.',
      choices: [
        { t: '“Kadıköy’den sonra bana bir çay borçlusun.”', to: 'b6', set: 'v2_metin_cay', guven: { metin: +1 } },
        { t: '“Babanın o gece burada ne işi vardı, Metin?”', to: 'b6', set: 'v2_metin_baba' }] },

    b6: { set: 'vapur', mood: 'gergin', on: ['sevim', 'hayri', 'bora'], lines: [
      ['metin', 'Borçluyum. İki şekerli, biliyorum.', 'v2_metin_cay'],
      ['metin', 'Babam mı? Sonra. Yanaşınca anlatırım.', 'v2_metin_baba'],
      [N, 'Daha cevap veremeden Sevim Hanım salonun ortasında ayağa kalkıyor.'],
      ['sevim', 'Cemal’in telefonu nerede? Kimse aramayı akıl etmedi mi?'],
      [N, 'Sevim numarayı tuşluyor. Bir saniye sonra montunun iç cebinde bir şey titremeye başlıyor.'],
      [N, 'Elini sokuyorsun. Soğuk bir cam. Ekranda “Sevim” yazıyor. Salondaki herkesin gözü cebinde.'],
      ['bora', 'Onun cebinde! Babamın telefonu gazetecinin cebinde!']],
      sure: 9, soru: 'Elinde ölü bir adamın telefonu var. Ne yapıyorsun?',
      ipucu: 'Telefona bakarsan bir şey öğrenirsin, ama izin kalır. Bakmazsan temiz kalırsın, ama kör.',
      choices: [
        { t: 'Kaptan gelmeden mesajlara gir, 23.50 mesajını aç.', to: 'b6a', set: 'k2_telefon_bak', delil: 'zamanli',
          buyuk: 'Ölü adamın telefonunu açtın. Parmak izlerin artık onun ekranında.' },
        { t: 'Ellerini kaldır: “Dokunmuyorum. Kaptana verin. Biri cebime koydu.”', to: 'b6c', set: 'k2_telefon_teslim', varsayilan: true,
          buyuk: 'Telefona dokunmadan teslim ettin. Kaptan bunu polise anlatacak.' }] },

    b6a: { set: 'vapur', mood: 'gergin', on: ['sevim', 'hayri'], lines: [
      [N, 'Telefonun kilidi yok. Mesajlara giriyorsun; en üstte 23.50’de gönderilen mesaj duruyor. Üstüne basılı tutuyorsun, ayrıntı açılıyor.'],
      [N, '“Gönderildi: 23.50. Planlandı: 23.31.” Mesaj on dokuz dakika önceden kurulmuş.'],
      ['hayri', 'Bırak onu! Ver bana!'],
      [N, 'Kaptan telefonu elinden alıyor. Sevim dudaklarını büzüp seni süzüyor. Ama ekranda gördüğün şey artık aklında.']],
      next: 'b7' },

    b6c: { set: 'vapur', mood: 'gergin', on: ['hayri', 'metin'], lines: [
      [N, 'Ellerini kaldırıyorsun. Kaptan telefonu montunun cebinden bir mendille alıp kendi cebine koyuyor.'],
      ['hayri', 'Herkes gördü. Dokunmadı. Bunu ben söyleyeceğim.'],
      [N, 'Metin makine dairesinin kapısından başını uzatmış, sana bakıyor. Bir şey diyemiyor; yalnızca başını iki yana sallıyor.']],
      next: 'b7' },

    b7: { set: 'vapur', mood: 'gergin', on: ['hayri', 'bora', 'metin', 'sevim'], lines: [
      ['bora', 'Kaptan, bunu kilitleyin. Kapıyı çaldı, mesaj attı, şimdi de telefon cebinde!'],
      ['sevim', 'Bora, otur. Telefonu cebine koyan biri, sonra o telefonun çalmasını bekler mi?'],
      [N, 'Herkes Sevim’e dönüyor. Kendisi de söylediğine şaşırmış gibi eldivenini düzeltiyor.'],
      ['hayri', 'Gazeteci, Kadıköy’e kadar mürettebat odasında bekleyeceksin. Suçladığım için değil. Herkes rahat etsin diye.'],
      ['metin', 'Kaptanım, birisi cebine koydu. Görmüyor musunuz?'],
      [N, 'Kaptan cevap vermiyor. Seni koridora doğru yürütürken Nazlı sobanın yanından kalkıp yolunu kesiyor.']],
      ipucu: 'Nazlı sana bir şey söyleyecek. Nasıl karşıladığın, ikinizin arasında ne kalacağını belirler.',
      choices: [
        { t: 'Durup gözünün içine bak.', to: 'b7b', set: 'v2_nazli_bak' },
        { t: 'Yanından geç, bir şey söyleme.', to: 'b7b', set: 'v2_nazli_gec', guven: { nazli: -1 } }] },

    b7b: { set: 'vapur', mood: 'gergin', on: ['nazli', 'hayri'], lines: [
      ['nazli', 'Kaptan, gazeteci yorgun. Ona bir battaniye verin. Bu soğukta bir de hasta olmasın.'],
      [N, 'Nazlı gözünü kaçırmıyor. Bakışında ne korku var ne acıma; bir cümlenin sonunu bekleyen birinin sabrı var.', 'v2_nazli_bak'],
      [N, 'Yanından geçerken omzun onun omzuna değiyor. Hiç kıpırdamıyor.', 'v2_nazli_gec'],
      [N, 'Mürettebat odası küçük, ıslak ve tavanı alçak. Kapı arkandan kilitleniyor. Lombozdan Kadıköy’ün ışıkları görünüyor.'],
      [N, 'Ranzanın kenarına oturuyorsun. Motor yeniden çalışmış; tavandaki boru her devirde hafifçe tıkırdıyor.'],
      [N, 'Bir dakika duvara yaslanıp nefesini topluyorsun. Avuçların hâlâ telefonun soğuğunu hatırlıyor.']],
      ipucu: 'Kilitli bir oda da bir şey anlatır. Yalnız kalmadıysan, kapının ardındaki de.',
      choices: [
        { t: 'Lombozun ışığında odayı karış karış ara.', to: 'b8a', set: 'odayi_aradin', delil: 'ilk_cumle' },
        { t: 'Kapıya yaslan, kapının ardındakiyle konuş.', to: 'b8b', set: 'metin_kapida', guven: { metin: +1 } }] },

    b8a: { set: 'oda', mood: 'gece', lines: [
      [N, 'Duvarda solmuş bir fotoğraf var: genç bir tayfa ve omzunda küçük bir çocuk. Altında “Babam ve ben. Nilüfer Hanım, 1996” yazıyor.'],
      [N, 'Çivide gresli bir tulum, rafta yarım paket bisküvi. Masanın camının altına bir vardiya çizelgesi sıkıştırılmış; perşembe akşamlarının hepsinde aynı ad yazıyor: Metin.'],
      [N, 'Fotoğrafın kenarına biri bir şerit yapıştırmış: “Son vapur kimseyi beklemez; babam her akşam böyle derdi ve her akşam herkesi beklerdi. Rıza Erk, 1941 ile 2003.”', '!k1_dosya_bak'],
      [N, 'Şeritte aynı cümle var: “Son vapur kimseyi beklemez.” Nazlı’nın dosyasında, romanın ilk satırında okuduğun cümle. Bir de bir ad: Rıza Erk, 1941 ile 2003.', 'k1_dosya_bak'],
      [N, 'Erk. Sobanın yanında oturan senaristin soyadı. E-postayı gönderen, bu vapurda yirmi iki yıl önce ölen bir kaptanın sözünü biliyordu.']],
      next: 'b8c' },

    b8c: { set: 'oda', mood: 'gece', on: ['kemal'], lines: [
      [N, 'Lombozun camına biri tıklatıyor. Dışarıda Kemal Usta, elinde bir bardak çay, güvertenin ıslak tahtasına diz çökmüş.'],
      ['kemal', 'Aç şunu. Kaptan görmeden.'],
      [N, 'Lombozu aralıyorsun. Çayı üç parmağıyla içeri uzatıyor; iki şeker, tabağın kenarında.'],
      ['kemal', 'Ben senin cebine bir şey koymadım. Onu bil. Benim elim bu işlere yetmez artık.'],
      ['kemal', 'Ama bu vapurda bir el gördüm bu gece. Peçeteyi dört kere katlayan bir el. Bunu da bil.'],
      [N, 'Lombozu kapatmanı beklemeden kalkıyor. Ayak sesleri güverte boyunca uzaklaşıyor.']],
      ipucu: 'Kemal Usta bir şey söyledi ama adını koymadı.',
      choices: [
        { t: 'Arkasından seslen: “Kimin eli, usta?”', to: 'b9', set: 'v2_kemal_sordun' },
        { t: 'Çayı iç. Bardağı lombozun kenarına ters çevir.', to: 'b9', set: 'v2_kemal_cay', guven: { metin: +1 } }] },

    b8b: { set: 'oda', mood: 'gece', on: ['metin'], lines: [
      ['metin', 'Buradayım. Kaptan anahtarı bana vermedi ama ben buradayım.'],
      [N, 'Kapının altından bir şey itiliyor: lacivert, kalın bir kazak.'],
      ['metin', 'Giy onu. Odada kalorifer yok. Duvardaki fotoğraf benim, bu arada. Babam o vapurda tayfaydı.'],
      ['metin', 'Rıza Kaptan derdi o lafı. Son vapur kimseyi beklemez. Sonra herkesi beklerdi.']],
      next: 'b8c' },

    b9: { set: 'oda', mood: 'gergin', son: true, lines: [
      [N, 'Kemal Usta durmuyor. Rüzgâr sesini alıp götürüyor; yalnızca “sen bilirsin” gibi bir şey duyuyorsun.', 'v2_kemal_sordun'],
      [N, 'Lombozun camındaki damlalar seyrelmiş. Aralarından Haydarpaşa’nın karanlık kuleleri, sonra Kadıköy’ün sarı sokak lambaları görünüyor.'],
      [N, 'Kadıköy iskelesine yanaşırken vapurun burnu tahtaya sürtünüyor. Dışarıda mavi ışıklar dönüyor, bir megafon yolculardan yerlerinde kalmalarını istiyor.'],
      [N, 'Koridordan ayak sesleri geçiyor: Sevim’in topukları, Bora’nın ıslak süetleri, Kaptan’ın ağır adımları. Bir de hiç ses çıkarmayan, yalnızca halıyı hafifçe hışırdatan biri.'],
      [N, 'Ayak sesi kapının önünde duruyor. Nefesini tutuyorsun. Kilit dönmüyor.'],
      [N, 'Kapının altından bir kâğıt kayıyor. Dört kez katlanmış, kenarları tırnakla bastırılmış.'],
      [N, 'Açıyorsun. Küçük, dik bir el yazısı: “Sen değilsin; biliyorum. Ama bunu kimseye kanıtlayamazsın.”'],
      [N, 'Kâğıt hafifçe bergamot kokuyor.', 'k1_salonda']],
      gelecek: 'Kadıköy’de bir komiser bekliyor. Kapıyı kim açacak ve sana ilk kim inanacak?' }
  }
};
