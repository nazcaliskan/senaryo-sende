import { N } from '../_ortak.js';

// Kedi Gitti, Fidye Geldi · Bölüm 4: "Barınak"
// Mekânlar: sokak (orman yolu), sariyer_barinak/safak, hastane (barınağın muayene odası), sariyer_barinak/gece, yali/gece (Begüm'ün dönüşü).
// KARAKTERLER: ali, fikriye, begum, nihat, tolga.
// Okunan: nihat_izle / nihat_sor, delil_kamera, tolga_anlat.
// Bu bölümün bayrakları:
//   cip_sorgu / cip_gec                 ulusal çip sistemi sorgusu (sorgu: delil cip)
//   ali_yardim / ali_izle               ameliyatta
//   kar_yem / kar_hayir                 ikiz kediyi yem yapmak
//   begum_durust / begum_ozur           Begüm Hanım'ın dönüşü

export const cast = {};

export const bolum4 = {
  start: 'd0',
  nodes: {
    d0: { set: 'sokak', bolum: 'Bölüm 4 · Barınak', on: ['fikriye'], lines: [
      [N, 'Sabah. Sarıyer’in ormanına çıkan yol. Bir dolmuş. Son durak. Sonra yürüyüş. Çam kokusu, köpek havlamaları.'],
      [N, 'Fikriye Teyze yanında. Alışveriş arabası yok bugün. Bir bastonu var. Ve bir torba. Torbada kırk kutu mama, barınak için.'],
      ['fikriye', 'Dün gece bir kadın aradı. Gruptan. “Barınağa beyaz bir Van getirdiler” dedi. “Belediye ekibi. Kilyos yolunda bulmuşlar.”'],
      [N, 'Kalbin hızlanıyor. Fikriye Teyze elini koluna koyuyor. “Hızlanma” diyor. “Barınakta her hafta bir beyaz Van olur. İstanbul’da Van kedisi çok. Sahipleri az.”'],
      [N, 'Bir tabela. Yarısı paslı: “Sarıyer Belediyesi Geçici Hayvan Bakımevi.” Altına biri elle yazmış: “Geçici değil. Kalıcı. Sevgiyle.”']],
      next: 'd1' },

    d1: { set: 'sariyer_barinak', mood: 'safak', on: ['ali', 'fikriye'], tepki: [{ satir: 2, secenekler: [{ t: 'Ben kaçmam!', y: 1, ifade: 'kahkaha', cevap: 'Tamam, sen kalırsın. Hortum sende.' }, { t: '(geri çekil)', y: 0 }, { t: 'Kedi arıyorum.', y: -1, cevap: 'Burada herkes bir şey arıyor.' }] }], lines: [
      [N, 'Barınak. Kafesler. Köpekler bağırıyor, kediler bakıyor. Bir avlu, bir ağaç, bir hortum.'],
      [N, 'Hortumun ucunda biri. Otuzlarında, yeşil önlük, lastik çizme, saçları ıslak. Bir köpeği yıkıyor. Köpek ona su sıçratıyor. İkisi de memnun.'],
      ['ali', 'Fikriye abla! Mama mı getirdin? Bu kim? Gönüllü mü? Bugün üç gönüllü kaçtı, köpekler ıslattı.'],
      [N, 'Dr. Ali. Barınağın tek veterineri. Fikriye Teyze seni tanıtıyor. Sultan. Fidye. Beyaz Van.'],
      [N, 'Dr. Ali hortumu kapatıyor. Bir kafesin önüne götürüyor. İçeride beyaz bir kedi. Uzun tüylü. Bir gözü mavi. Bir gözü kehribar.'],
      [N, 'Kalbin duruyor. Sultan. Sultan!'],
      [N, 'Dr. Ali bir alet çıkarıyor. Küçük, el büyüklüğünde. Çip okuyucu. Kedinin ensesine tutuyor. Bip. Ekranda: “Çip bulunamadı.”'],
      ['ali', 'Sultan’ın çipi var mı? Begüm Hanım gibi biri kesin taktırmıştır. Bu kızın çipi yok. Bu kız. Sultan erkek değil mi?'],
      [N, 'Kedi sana bakıyor. Sultan değil. Ama aynı. Bir ikiz. Bir sokak ikizi.']],
      next: 'd1x' },

    d1x: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], tepki: [{ satir: 2, secenekler: [{ t: 'Kaptan çok yakışıklı!', y: 1, ifade: 'gulumse', cevap: 'Duydun mu Kaptan? İltifat.' }, { t: '(Kaptan’ı sev)', y: 1 }, { t: 'Üç bacaklı mı?', y: -1, cevap: 'Üç bacak, bin kalp.' }] }], lines: [
      [N, 'Dr. Ali seni barınakta gezdiriyor. Köpek bölmesi. Elli köpek. Kedi bölmesi. Kırk kedi. Bir de bir kaplumbağa. Kimse almadı.'],
      [N, 'Bir köpek üç bacaklı. Siyah, iri, bir gözü yok. Kuyruğu durmadan sallanıyor. Dr. Ali eğilip başını okşuyor.'],
      ['ali', 'Bu Kaptan. Bir tekne pervanesi. Rumelifeneri’nde. Üç yıl önce. Kimse almıyor. Ben de vermiyorum.'],
      [N, 'Bir grup çocuk geliyor. Okul gezisi. Öğretmenleri önde. Çocuklar kafeslere koşuyor. Bir kız kaplumbağayı görüyor. “Bunun adı ne?” Dr. Ali “yok” diyor. Kız “Şimşek” diyor. Kaplumbağanın adı oldu.'],
      [N, 'Kaptan çocukların arasında. Üç bacakla koşuyor. Bir çocuk onu kucaklıyor. Kaptan çocuğun yüzünü yalıyor. Öğretmen fotoğraf çekiyor. Dr. Ali gülümsüyor. Gözleri ıslak.']],
      next: 'd1b' },

    d1b: { set: 'sariyer_barinak', mood: 'safak', on: ['ali'], lines: [
      [N, 'Dr. Ali kızın kafesini kapatıyor. Adını kafesin üstündeki kâğıda yazmışlar: “Kar.”'],
      ['ali', 'Bir şey yapabilirim. Ulusal çip sistemi. Her veteriner, her barınak, her pet shop’un okuyucusu sisteme bağlı. Sultan’ın çip numarasını bulursak son nerede okunduğunu görürüz.'],
      ['ali', 'Ama bir sorun var. Sorgu yapınca kayıt kalır. Sistem çipin sahibine bildirim gönderir. Begüm Hanım’a. Ve Begüm Hanım’ın hesabını kim yönetiyorsa ona.'],
      [N, 'Can. Can’ın iPhone’u Sultan’ın hesabına bağlı. Bildirimi Can da görür.'],
      [N, 'Dr. Ali bekliyor. Bilgisayarı açık. Parmakları klavyenin üstünde.']],
      ipucu: 'Bir sorgu bir iz gösterir ama bir iz de bırakır. Kaçıranlar izlerken mi bakacaksın, yoksa karanlıkta mı ilerleyeceksin?',
      choices: [
        { t: '“Sorgula. Ne olursa olsun.”', to: 'd2', set: 'cip_sorgu', delil: 'cip', guven: { ali: +1 } },
        { t: '“Bekle. Bildirim gitmesin. Başka bir yol bulalım.”', to: 'd2', set: 'cip_gec', guven: { ali: +1 } }] },

    d2: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Dr. Ali sorguyu gönderiyor. Bir dakika. Bir sonuç. Sultan Mahmut. Çip okunma kaydı: pazartesi, 01.20. Rumelifeneri yolu. Okutan cihaz: “Gulf Pets İthalat İhracat Ltd.”', 'cip_sorgu'],
      ['ali', 'Bir ihracat firması. Pazartesi gecesi. Bir kediyi neden okutursun? Taşıma belgesi için. Yurt dışına. Biri Sultan’ı yurt dışına götürmeye hazırlanıyor.', 'cip_sorgu'],
      [N, 'Dr. Ali bilgisayarı kapatıyor. “Başka bir yol” diyor. “Barınağa getirilen her kedinin fotoğrafı bir gruba gider. Veterinerlerin grubu. Sultan bir veterinere götürülürse... görürüm.”', 'cip_gec'],
      [N, 'Kapıdan bir ses. Bir gönüllü. Kucağında bir kedi. Kanlı. Bir araba çarpmış. Dr. Ali bir saniyede değişiyor. Önlüğünü giyiyor. Muayene odası. Masaya. Işık.'],
      ['ali', 'Bacağı kırık. İç kanama yok galiba. Bir el lazım. Gönüllüler köpek yıkıyor. Sen. Tut şunu.'],
      [N, 'Kedinin başını tutuyorsun. Kedi titriyor. Dr. Ali bir iğne yapıyor. Bir pansuman. Elleri hızlı. Kan. Çok kan.']],
      ipucu: 'Bir masada bir kedi, bir veteriner ve senin ellerin. Dayanabildiğin kadar dayan.',
      choices: [
        { t: 'Gözünü ayırma. Kedinin başını tut. Konuş onunla.', to: 'd2b', set: 'ali_yardim', guven: { ali: +2 } },
        { t: 'Bir an başın dönüyor. Duvara yaslan. Ama elini çekme.', to: 'd2b', set: 'ali_izle', guven: { ali: +1 } }] },

    d2b: { set: 'hastane', on: ['ali'], lines: [
      [N, 'Kediye konuşuyorsun. Ne dediğini bilmiyorsun. Saçma şeyler. Sarıyer, mama, Fikriye Teyze. Kedi gözlerini kapatıyor. Sakinleşiyor. Dr. Ali bacağı sarıyor. Kırk dakika. Bitiyor. Dr. Ali sana bakıyor. “İyi bir elin var” diyor. “Titremiyor.”', 'ali_yardim'],
      [N, 'Başın dönüyor. Duvar. Ama elin kedinin başında kalıyor. Dr. Ali bir an bakıyor, sonra devam ediyor. Bitince sana bir bardak su uzatıyor. “İlk ameliyatımda ben bayıldım” diyor. “Sen bayılmadın. İlerleme.”', 'ali_izle'],
      [N, 'Kedi uyuyor. Bir kafeste. Battaniye. Dr. Ali kafesin üstüne bir isim yazıyor. Sana soruyor. Bir isim. Söylüyorsun. Ne söylersen. Dr. Ali yazıyor. Gülümsüyor.'],
      [N, 'Dr. Ali eldivenlerini çıkarıyor. Ellerini yıkıyor. Lavabonun üstündeki aynada sana bakıyor. Bir şey söyleyecek. Söylemiyor. Önlüğünün cebinden bir şey çıkarıyor. Bir şeker. Kedi şeklinde. Uzatıyor.']],
      next: 'd3' },

    d3: { set: 'sariyer_barinak', mood: 'gece', on: ['ali', 'tolga'], lines: [
      [N, 'Akşam. Barınağın avlusu. Köpekler susmuş. Ağacın altında bir bank. Dr. Ali, sen. Bir termos çay.'],
      [N, 'Avlunun kapısında bir araba. Tolga iniyor. Sivil. Burnunda mendil. Barınağa bakıyor. Yüz kedi. Bir adım geri atıyor.', 'tolga_anlat'],
      ['tolga', 'Hapşu! Pire Necmi’nin adresini buldum. Rumelifeneri’nde eski bir taş ev. Mahzenli. Yarın sabah. Ama bir fikrim var. Yem.', 'tolga_anlat'],
      [N, 'Dr. Ali Kar’ın kafesine bakıyor. Beyaz. Bir göz mavi, bir göz kehribar. Sultan’ın ikizi.'],
      ['ali', 'Bir fikrim var. Belki kötü. Kar Sultan’a çok benziyor. Kaçıranlar fidye istiyor. Ya biz onlara bir Sultan gösterirsek? Sultan’ın bulunduğunu? “Sultan geri döndü” desek? Sahte bir Sultan. Panik yaparlar. Hata yaparlar.'],
      [N, 'Kar kafesten bakıyor. Kocaman gözlerle. Bir sokak kedisi. Bir gün bir yalıya girecek. Belki.']],
      ipucu: 'Bir sokak kedisini bir kraliçenin yerine koymak bir tuzak olur. Ama bir kediyi bir oyuna koymak da bir şeydir.',
      choices: [
        { t: '“Yapalım. Kar’ı yalıya götürelim. Fotoğrafını paylaşalım.”', to: 'd3b', set: 'kar_yem', guven: { takip: +1 } },
        { t: '“Kar bir oyuncak değil. Başka bir yol bulalım.”', to: 'd3b', set: 'kar_hayir', guven: { ali: +2 } }] },

    d3b: { set: 'sariyer_barinak', mood: 'gece', on: ['ali'], lines: [
      [N, 'Dr. Ali kafesi açıyor. Kar’ı kucağına alıyor. Bir taşıma çantası. Kar itiraz etmiyor. Çantanın içinde sana bakıyor. Bir sokak kedisi bir yalıya gidiyor.', 'kar_yem'],
      ['ali', 'Bir şartım var. İşi bitince Kar’ı sahiplenecek bir ev. Gerçek bir ev. Yoksa getirmem.', 'kar_yem'],
      [N, 'Dr. Ali başını sallıyor. Kafesi kapatıyor. Kar’ın başını okşuyor parmaklıkların arasından. “Haklısın” diyor. “Yorgunluktan saçmaladım.” Sana bakıyor. “Ama iyi ki saçmaladım. Hayır dediğin için.”', 'kar_hayir'],
      [N, 'Telefonun titriyor. Nihat Bey. Hiç aramaz. Arıyor. Sesi titrek.'],
      ['nihat', 'Begüm Hanım geldi. Paris’ten. Habersiz. Salonda. Sizi bekliyor. Bir de... Can Bey’i soruyor.']],
      next: 'd3x' },

    d3x: { set: 'sokak', mood: 'gece', on: ['ali'], lines: [
      [N, 'Barınağın minibüsü. Eski, beyaz, kapısında bir pati izi. Dr. Ali direksiyonda. Seni yalıya bırakıyor. Orman yolu. Karanlık.'],
      [N, 'Radyo. Tek bir kanal çekiyor. Eski şarkılar. Dr. Ali eşlik ediyor. Kötü. Çok kötü. Kendisi de biliyor. Gülüyor.'],
      ['ali', 'Barınaktaki köpekler şarkı söylediğimde susar. Ya beğeniyorlar ya korkuyorlar.'],
      [N, 'Bir viraj. Farlarda bir tilki. Dr. Ali frene basıyor. Tilki bakıyor. Gidiyor. Dr. Ali bir şey diyor, kendi kendine: “Sağlıklı. Kuyruğu dolgun.” Veteriner gözü.'],
      [N, 'Yalının kapısı. Dr. Ali motoru kapatmıyor. Bir an. Sana bakıyor. “Yarın da gel” diyor. “Sultan için değil. Kaptan seni sevdi.” Kaptan arka koltukta değil. Barınakta. Ama Dr. Ali öyle diyor.']],
      next: 'd4' },

    d4: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], lines: [
      [N, 'Yalı. Gece on. Salonda bavullar. Altı tane. Louis Vuitton. Bir de bir şapka kutusu. Paris’ten.'],
      [N, 'Begüm Hanım Sultan’ın portresinin önünde. Paltosunu çıkarmamış. Gözlükleri yok. Gözleri kırmızı. Elinde Sultan’ın tasması. Altın, taşlı. Pervazda bulmuşlar.'],
      [N, 'Nihat Bey kapının yanında. Dimdik. Eldivenli. Bir heykel.'],
      ['begum', 'Üç gün. Üç gün Paris’te uyumadım. Defileyi kaçırdım. Kırk yılda ilk defa. Sultan benim her şeyim. Kocam öldüğünde Sultan vardı. Kızım konuşmadığında Sultan vardı.'],
      ['begum', 'Sana bir kedi emanet ettim. Kırk madde yazdım. Ve sen... ve sen...'],
      [N, 'Begüm Hanım ağlıyor. Sessizce değil. Bir opera gibi. Nihat Bey bir mendil uzatıyor. Begüm Hanım alıyor. Ağlamaya devam ediyor.'],
      [N, 'Sonra duruyor. Sana bakıyor. Bir soru. Tek bir soru.'],
      ['begum', 'Can nerede? Can’ı aradım. Açmıyor. İzmir’e gitmiş dediler. Can İzmir’de kimseyi tanımaz.']],
      ipucu: 'Begüm Hanım’a gerçeği söylemek onun yeğenini suçlamak demek. Saklamak onu bir yalanın içinde bırakmak.',
      choices: [
        { t: 'Gerçeği söyle. Bot, saat, kasket, iPhone. Hepsini.', to: 'd4b', set: 'begum_durust', guven: { begum: -1, takip: +1 } },
        { t: '“Özür dilerim. Benim hatam. Bulacağım. Söz.”', to: 'd4b', set: 'begum_ozur', guven: { begum: +2 } }] },

    d4b: { set: 'yali', mood: 'gece', on: ['begum', 'nihat'], son: true, lines: [
      [N, 'Söylüyorsun. Begüm Hanım dinliyor. Yüzü değişmiyor. Bitince bir süre bir şey demiyor. Sonra gülüyor. Acı acı.', 'begum_durust'],
      ['begum', 'Can mı? Can mı? Ben onu büyüttüm. Annesi öldüğünde sekiz yaşındaydı. Sultan’dan önce Can vardı. Can benim Sultan’ımdı. Hayır. Hayır. Yanılıyorsun.', 'begum_durust'],
      [N, 'Begüm Hanım tasmayı göğsüne bastırıyor. Başını sallıyor. “Söz” diyor. “Bir söz bir şeydir. Kocam da söz verirdi. Tutmazdı. Sen tut.” Sonra Nihat Bey’e dönüyor. “Nihat, Can’ı bul. Bir de bu gece Sultan’ın mamasını hazırla. Dönerse aç olmasın.”', 'begum_ozur'],
      [N, 'Nihat Bey başını eğiyor. Yirmi derece. Mutfağa gidiyor. Bir dolap. Bir kâse. Porselen. Altın şeritli.'],
      [N, 'Begüm Hanım bavullarının arasına oturuyor. Paltosuyla. Sultan’ın boş yatağına bakıyor. İpek yastık. Bir tüy var üstünde. Beyaz.'],
      [N, 'Telefonun titriyor. Bir DM. “sultan_bizde_72”: “Madam döndü. Hoş geldin madam. Yarın akşam sekiz. İki milyon. Yoksa Sultan uzun bir yolculuğa çıkar. Çok uzun.”'],
      [N, 'Bir fotoğraf daha. Sultan’ın kafesi. Kafesin üstünde bir kâğıt. Bir etiket. Havayolu kargo etiketi. Varış: “DXB.”']],
      gelecek: 'Pire Necmi: Rumelifeneri’nde taş bir ev, bir mahzen dolusu kiralık kedi, kasketli bir hırsızın itirafı ve bir sokak ikizinin büyük rolü.' }
  }
};
