import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 9: "Savcı Bey Sahnede"
// Kanon: docs/CANTA_KANON.md
// Mekânlar: gazino/gece (Altın Saray, düğün), gazino/disko (oyun havası), gazino/gergin (ışıklar sönünce), mahzen/gergin (bodrum),
//   sokak/gece (salonun önü, otopark), gazino (düğün devam ediyor), ev/gece.
// KARAKTERLER: cuneyt (artık adıyla), kuzey, duru, rustem, tayfun, sabahat, fusun.
// Okunan önceki bayraklar: rustem_plan_sen / rustem_plan_teyze, kiz_ajan, sen_cuneyt, sabahat_nasihat, takim_*, tayfun_rustem / tayfun_kart /
//   tayfun_anne, serkan_kabul, delil_* (script, muzik, kart, kayit, liste), yem_yok.
// Bu bölümün bayrakları:
//   masa_anlasma / masa_oyala / masa_kayit      masa on dörtte Cüneyt'in teklifi (anlaşma: Cüneyt kaçar, altınlar döner)
//   isik_kuzey / isik_yok                       takı töreninde ışıklar
//   taraf_gelin / taraf_damat / taraf_kargo     gelinin annesinin sorusu
//   bodrum_sen / bodrum_kuzey / bodrum_bekle    bodrum merdiveninde kim önden

export const cast = {
  cuneyt: { ad: 'Cüneyt Bey', renk: 0x1a1a24, sac: 0x4a4640, ek: ['kravat', 'ceket'], yas: 'orta' }
};

export const bolum9 = {
  start: 'i0',
  nodes: {
    i0: { set: 'gazino', mood: 'gece', bolum: 'Bölüm 9 · Savcı Bey Sahnede', on: ['kuzey', 'duru'], lines: [
      [N, 'Saat yediyi on geçe. Altın Saray. Kristal avizeler sarı sarı yanıyor. Yüz masa. Her masada bir mum, bir peçete kuğusu, bir tabak çerez.'],
      [N, 'Orkestra bir hoş geldin şarkısı çalıyor. Gelin ve damat henüz yok. Davetliler masaları arıyor, kartlarına bakarak. Bir teyze yanlış masaya oturuyor, kalkmıyor.'],
      [N, 'Masa on dört. Gelinin masasının sağında. Bir kart. El yazısıyla, güzel, eğik harflerle: senin adın. Kartın köşesinde küçük bir çizim. Bir kanarya.'],
      [N, 'Kuzey ve Duru masa on yedide. Üç masa uzakta. Pencereye üç masa uzak gibi. Kuzey ceketinin altında bir telsiz. Duru’nun kulağında bir kulaklık. Rüstem’in sesi ikisinin de kulağında.'],
      [N, 'Masada bir sandalye daha var. Senin karşında. Boş. Onun kartı da var. Üstünde tek kelime: “Savcı.”'],
      [N, 'Kulaklığında Rüstem: “Bodrumda ışık yanıyor. İki kişi indi, mutfaktan. Kuryeler. Bir kişi daha bekliyoruz. Gelince takı törenini bekleyeceğiz. Dokuzda. Herkes salonda olunca.”'],
      [N, 'Kulaklığında Rüstem, bir de: “Bir kurye kız indi. Zarfla. Bizim zarfla. İçeride. Sağ ol kızım.”', 'kiz_ajan'],
      [N, 'Kulaklığında Rüstem, bir de: “Öğleden sonra biri onu aradı, değil mi? Düğünü bildiğini söyledin. Gelmeyebilir. Ya da çoktan geldi.”', 'sen_cuneyt']],
      next: 'i0c' },

    i0c: { set: 'gazino', mood: 'gece', on: ['duru'], lines: [
      [N, 'Masa on dörde biri oturuyor. Savcı değil. Ellilerinde bir kadın. Kocaman bir topuz, pullu bir elbise, gözlerinde rimel ve yaş. Gelinin annesi.'],
      [N, 'Gelinin annesi kartlara bakıyor. Seninkine. “Savcı” yazan karta. Kaşları kalkıyor. “Savcı mı geliyor?” diyor. “Kimin tarafından? Bizim taraftan savcı yok. Damat tarafından mı?”'],
      [N, 'Sana dönüyor. Gözleri kısılıyor. Bir düğünün en önemli sorusu. Bir düğünde herkes bir tarafa aittir.'],
      [N, '“Siz kimin tarafısınız?”'],
      [N, 'Kulaklığında Duru’nun fısıltısı: “Bir şey söyle. Herhangi bir şey. Gelin anneleri cevapsız soruyu affetmez.”']],
      ipucu: 'Bir düğünde herkes bir taraftır. Ne dediğin, bu salonda kimin seni koruyacağını belirleyebilir.',
      choices: [
        { t: '“Gelin tarafı. Gelinin elbisesini diken terzinin yakını.”', to: 'i0d', set: 'taraf_gelin', guven: { sabahat: +1 } },
        { t: '“Damat tarafı. Damadın eski iş arkadaşı.”', to: 'i0d', set: 'taraf_damat', guven: { kuzey: +1 } },
        { t: '“Kargo tarafı. Hediyeler geç gelmesin diye buradayım.”', to: 'i0d', set: 'taraf_kargo', guven: { duru: +1 } }] },

    i0d: { set: 'gazino', mood: 'gece', on: ['duru'], lines: [
      [N, 'Gelinin annesi bir an bakıyor. Sonra gözleri doluyor. “Elbiseyi diken terzi!” diyor. “Biz onu bulamadık! Bir kadın, bir gece, hediye olarak düzeltti yakayı, sonra kayboldu. Siz onu tanıyor musunuz?” Tanımıyorsun. Henüz.', 'taraf_gelin'],
      [N, 'Gelinin annesi kaşlarını çatıyor. “Damadın iş arkadaşı” diyor. “Damat işsiz. Üç yıldır.” Sonra omuz silkiyor. “Olsun. Bir arkadaşı varmış. Bu da bir şey.”', 'taraf_damat'],
      [N, 'Gelinin annesi kahkahayı basıyor. Bütün masa dönüp bakıyor. “Kargo!” diyor. “Benim kızımın çeyizi Ankara’dan iki haftada geldi! İki hafta! Bu düğün o yüzden bir ay ertelendi!” Masadaki herkes bir kargo hikâyesi anlatmaya başlıyor.', 'taraf_kargo'],
      [N, 'Gelinin annesi elini tutuyor. Sıcak, terli bir el. Bir annenin en uzun gününün eli.'],
      [N, '“Bu gece çok güzel olacak” diyor. “Kızım için. Bir şey olmasın. Kırk yıldır bu günü bekliyorum. Kızım doğduğundan beri. Bir şey olmasın, değil mi?”'],
      [N, 'Kulaklığında Rüstem: “Mutfak kapısından biri girdi. Kömür grisi. Salona geliyor.” Gelinin annesi kalkıyor. Bir başka masaya, bir başka tarafa koşuyor.'],
      [N, 'Masa on yedide Duru kulaklığına bir şey fısıldıyor, sana değil, kendine: “Bir şey olmasın.”']],
      next: 'i0b' },
    i0b: { set: 'gazino', mood: 'disko', on: ['kuzey', 'duru'], tepki: [{ satir: 4, secenekler: [{ t: 'Haydi Kuzey, oyna!', y: 1, ifade: 'kahkaha', cevap: 'Tek kolla mı?!' }, { t: '(halaya bak)', y: 0 }, { t: 'Odaklanalım.', y: -1, cevap: 'Odaklıyım. Halay da odaklar.' }] }], lines: [
      [N, 'Yedi buçuk. Gelin ve damat giriyor. Bir sis makinesi, bir ışık şovu, bir şarkı. Gelin kırmızı bir kurdeleyle, damat terli. Yüz yirmi kişi ayağa kalkıyor.'],
      [N, 'Işıklar renkli. Mor, yeşil, pembe. Kuzey ışıklara bakıp yüzünü buruşturuyor. Duru Kuzey’e bakıp gülüyor.'],
      [N, 'Bir halay başlıyor. Yaşlı bir amca mendil sallıyor. Halay masaların arasından geçiyor, Kuzey’in masasının yanından. Bir teyze Kuzey’i kolundan çekiyor. Yaralı kolundan.'],
      [N, 'Kuzey bir an acıyla eğiliyor. Sonra gülümsüyor. Teyze bırakmıyor. Kuzey halayda. Tek kolla. Duru masada gülmekten ikiye katlanıyor.'],
      ['kuzey', 'Kulaklıkta Rüstem Abi bağırıyor! Halaydan çık diyor! Halaydan çıkılmıyor ki! Teyze bırakmıyor!'],
      [N, 'Halay masanın etrafında dönüyor. Bir kere. İki kere. Kuzey üçüncü turda halaydan kopup masasına düşüyor. Terli, kızarmış, gülüyor.'],
      [N, 'Ve masa on dörtte, senin karşında, boş sandalye artık boş değil.']],
      next: 'i1' },

    i1: { set: 'gazino', mood: 'gece', on: ['cuneyt'], lines: [
      [N, 'Kömür grisi takım. İnce kravat. Saçlarının kenarı kırlaşmış. Limon kolonyası. Elinde bir kadeh. Limonata. Buzsuz.'],
      [N, 'Cüneyt Bey. Savcı Bey. Asansördeki adam. Kahvecideki adam. Telefondaki ses. Şimdi karşında, bir düğün masasında, bir peçete kuğusunun arkasında.'],
      ['cuneyt', 'İyi akşamlar. Görüşmemiz kayıt altında değil. İlk defa. Ne güzel. Gelin çok güzel olmuş, değil mi? Elbisesini bir terzi dikmiş. Bakın, yaka. El işi.'],
      [N, 'Cüneyt Bey kadehini kaldırıyor. Sana değil. Gelinin masasına. Gelin görmüyor. Gelin damadın terini siliyor.'],
      ['cuneyt', 'Bir hafta. Bir hafta önce bir metrobüste bir çanta karıştı. Ben bunu sonradan öğrendim. Bir torunun aklına gelmiş, bir kuryeden altınları almak. Bir mandalina arabası devrilmiş. Bu şehir. Bu şehir her planı bir mandalinayla bozar.'],
      ['cuneyt', 'Yüz yirmi bir teyze beni bekletti bugün. Yüz yirmi bir. Hayatımda hiç bu kadar beklemedim. Kanarya, fasulye, tansiyon, yedi torun, bir pilav tarifi. Bir de bir terzi. Kırk sekiz dakika. Son dakikası nasihat.', 'sabahat_nasihat'],
      ['cuneyt', 'Yüz yirmi bir teyze beni bekletti bugün. Yüz yirmi bir. Hayatımda hiç bu kadar beklemedim. Bir de siz. “Gelin hanım, damat bey.” O zaman anladım ki gelmem lazım. Bekleyen kaybeder.', 'sen_cuneyt'],
      [N, 'Cüneyt Bey kadehini bırakıyor. Masanın üstünde bir şey kaydırıyor sana doğru. Bir anahtar. Küçük, gümüş. Bir kasa anahtarı.']],
      next: 'i1b' },

    i1b: { set: 'gazino', mood: 'gece', on: ['cuneyt'], lines: [
      ['cuneyt', 'Bir teklif. Bodrumda bir kasa var. İçinde bir kese dolusu altın. Bir altın günü. Saadet’e kırkıncı yılımızda. Bir diş izi. Bu anahtar onun.', '!yem_yok'],
      ['cuneyt', 'Bir teklif. Bodrumda bir kasa var. İçinde bir kese pirinç. Bir dizi setinden. Ayıp ettiniz. Ama içinde bir de başka bir şey var. Bugünün bütün zarfları. Yüz yirmi bir teyzenin vermediği para değil. Diğer şehirlerin verdiği.', 'yem_yok'],
      ['cuneyt', 'Ben bu gece gidiyorum. Arka kapıdan. Kimse görmeyecek. Siz bu anahtarı alıyorsunuz, takı töreninde aşağı iniyorsunuz, kasayı açıyorsunuz. Sabahat Hanım’ın altınları size. Ben yokum. Başkomiseriniz kuryeleri alır, dokuzuncu katın kâğıtlarını alır. Herkes bir şey alır.'],
      ['cuneyt', 'Ya da anahtarı almazsınız. O zaman ben de bodruma inerim. Kasayı açarım. Ve kim bilir nereye giderim, altınlarla. Bu şehirde çok bodrum var.'],
      [N, 'Kulaklığında Rüstem: “Duyuyorum. Hepsini. Konuştur. Ne kadar konuşursa o kadar iyi. Anahtarı alıp almamak senin kararın. Ben kararını bilmeden hareket etmeyeceğim.”'],
      [N, 'Masa on yedide Kuzey yarı ayağa kalkmış. Duru onun kolunu tutuyor. İkisi de sana bakıyor. Üç masa uzaktan.'],
      [N, 'Anahtar masada. Bir peçete kuğusunun dibinde. Gümüş. Küçük. Sabahat Teyze’nin dokuz yılı, on iki kadın, bir tokat, bir tokadın öbür yanağı. Bir de kibar bir adamın özgürlüğü.']],
      ipucu: 'Bir anahtar, bir kibar adam, bir kese. Ne yaptığın, bu gecenin bir kurtarma mı yoksa bir yakalama mı olacağını belirler; ikisi birden olmayabilir.',
      choices: [
        { t: 'Anahtarı al. “Altınlar. Gerisi umurumda değil.”', to: 'i1c', set: 'masa_anlasma', guven: { sabahat: +1, rustem: -2 } },
        { t: 'Anahtarı alma. Gülümse. “Biraz daha konuşalım Cüneyt Bey. Annenizi anlatın.”', to: 'i1c', set: 'masa_oyala', guven: { rustem: +2 } },
        { t: 'Telefonunu masaya koy, kayıt ekranı açık. “Şimdi kayıt altındayız. Tekrar edin teklifinizi.”', to: 'i1c', set: 'masa_kayit', guven: { rustem: +1, kuzey: +1 } }] },

    i1c: { set: 'gazino', mood: 'gece', on: ['cuneyt'], lines: [
      [N, 'Anahtarı alıyorsun. Soğuk. Cüneyt Bey gülümsüyor. Çok kibar. “Doğru karar” diyor. Serkan Bey de böyle derdi. “Bu şehirde doğru karar budur.” Kalkıyor. Ceketini ilikliyor. “Takı töreninde” diyor. “İyi akşamlar.”', 'masa_anlasma'],
      [N, 'Kulaklığında Rüstem bir şey demiyor. Uzun bir sessizlik. Sonra: “Anladım. Altınlar. Peki. Biz de kendi işimize bakarız.” Sesi bir derece soğumuş.', 'masa_anlasma'],
      [N, '“Annenizi anlatın” diyorsun. Cüneyt Bey’in gülümsemesi bir an duruyor. Bir saniye. Sonra devam ediyor. “Annem” diyor. “Annem bir terziydi. Mor hırka örerdi. Biri onu aradı bir gün. Ben on dokuz yaşındaydım. Bankacıyım dedi.”', 'masa_oyala'],
      [N, 'Cüneyt Bey anlatıyor. Kadehini çeviriyor. Bir kere. İki kere. Annesinin bütün birikimi. Bir telefon. Bir kapı. Bir zarf. “O gün öğrendim” diyor. “Ses. Her şey ses. İnsanlar sesine inanır.” Saat sekiz kırk. Takı törenine yirmi dakika.', 'masa_oyala'],
      [N, 'Telefonunu masaya koyuyorsun. Kırmızı nokta. Cüneyt Bey telefona bakıyor. Gülüyor. Gerçek bir gülüş. “Siz gerçekten bir çağrı merkezisiniz” diyor. “Peki. Tekrar edeyim. Kayıt için.”', 'masa_kayit'],
      [N, 'Ve ediyor. Kelimesi kelimesine. Anahtar. Kasa. Arka kapı. Altınlar. Bir dolandırıcı kendi teklifini kayda okuyor, kibar, düzgün, bir radyo spikeri gibi. Kulaklığında Rüstem fısıldıyor: “Deli mi bu adam?” Değil. Gururlu.', 'masa_kayit'],
      [N, 'Orkestra bir anons yapıyor. “Sayın misafirler, birazdan takı törenimiz başlayacak. Gelinimizin ailesi ve damadımızın ailesi sahneye.”'],
      [N, 'Cüneyt Bey kalkıyor. Ceketini ilikliyor. Sana bakıyor. “Takı töreni” diyor. “Bir düğünde herkesin altın taşıdığı tek an. Ne güzel bir gelenek.” Masaların arasından mutfak kapısına yürüyor. Kör noktaya.']],
      next: 'i2' },

    i2: { set: 'gazino', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Saat dokuz. Takı töreni. Sahnede gelin ve damat. Önlerinde bir kuyruk. Herkesin elinde bir şey. Çeyrek, bilezik, bir zarf. Bir teyze bir kurdeleye tam bir altın iğneliyor.'],
      [N, 'Kulaklıkta Rüstem: “Bodruma indi. Kasanın başında. Arka kapıda iki adamım var. Otoparkta beyaz araba. Şoför içinde. Şimdi.”'],
      [N, 'Kuzey sahnenin arkasında. Işık masasının yanında. Masadaki ışıkçı bir çocuk, Kuzey’in yaşında değil, daha genç. Kuzey ona bir şey söylüyor. Çocuk başını sallıyor. Kuzey’in eli bir kolun üstünde.'],
      ['kuzey', 'Bütün ışıkları söndürürsem salon bir saniye kör olur. Bodrumdaki adam yukarıdaki kalabalığın sesinin değiştiğini duyar. Bir çığlık, bir kahkaha. Ne olduğunu anlamak için yukarı bakar. O bir saniye Rüstem Abi’nin.'],
      ['duru', 'Ya da gelinin düğünü bozulur. Kırk yıl unutulmaz. Sabahat Teyze öyle dedi.'],
      [N, 'Kuzey sana bakıyor. Elinde ana şalterin kolu. Bir gelin sahnede. Bir kurdele dolusu altın.']],
      ipucu: 'Bir şalter ve bir gelin. Işıkları kapatmak bir saniye kazandırır, bir şey de kaybettirebilir.',
      choices: [
        { t: '“Söndür Kuzey. Bir saniye. Sonra gelin için en güzel ışığı yak.”', to: 'i2b', set: 'isik_kuzey', guven: { kuzey: +2 } },
        { t: '“Dokunma. Bu gelinin gecesi. Biz aşağı inelim.”', to: 'i2b', set: 'isik_yok', guven: { sabahat: +1, duru: +1 } }] },

    i2b: { set: 'gazino', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Kuzey şalteri indiriyor. Karanlık. Yüz yirmi kişi aynı anda “aaa” diyor. Bir çocuk çığlık atıyor. Bir teyze “kurdele!” diye bağırıyor.', 'isik_kuzey'],
      [N, 'Bir saniye. İki. Kuzey şalteri kaldırıyor. Ama avizeleri değil. Tek bir ışık. Bir spot. Gelinin üstünde. Beyaz, temiz, gölgesiz. Gelin bembeyaz bir ışığın içinde, kurdelesiyle, şaşkın. Salon bir an susuyor. Sonra alkış.', 'isik_kuzey'],
      [N, 'Gelin ağlamaya başlıyor. Mutluluktan. Damadın elini tutuyor. Biri fotoğraf çekiyor. Bu gecenin en güzel fotoğrafı olacak. Bir ışıkçının bir saniyesi.', 'isik_kuzey'],
      [N, 'Kuzey şalteri bırakıyor. Duru’ya bakıyor. Duru Kuzey’e bakıyor. “Gelin için” diyor Kuzey. Sonra sana. Gülümsüyor. Sonra koşuyor. Mutfak kapısına.', 'isik_kuzey'],
      [N, 'Kuzey şalteri bırakıyor. Işıklar sarı sarı yanmaya devam ediyor. Gelin kurdelesiyle gülüyor. Takı töreni sürüyor. Kimse bir şey fark etmiyor.', 'isik_yok'],
      [N, 'Mutfak kapısı. Kör nokta. Bir merdiven. Zincir çözülmüş. “Personel” levhası yerde. Kuzey ve Duru arkanda. Aşağı iniyorsunuz.', 'isik_yok'],
      [N, 'Bodrum merdiveninden bir ses geliyor. Bir kapı. Bir koşuş. Bir küfür. Kibar olmayan ilk kelime.']],
      next: 'i2c' },

    i2c: { set: 'mahzen', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Bodrum merdiveni. Dar, beton, bir floresan yanıp sönüyor. Aşağıdan et dolaplarının uğultusu. Bir de bir kasanın kapağının sesi. Metal üstüne metal.'],
      [N, 'Kulaklığında Rüstem: “Arka kapıda iki adam. Ön merdivende ben geliyorum, otuz saniye. Kimse önden inmesin. Kimse.”'],
      [N, 'Otuz saniye. Bir kasanın kapağı otuz saniyede kapanır. Bir pasaport otuz saniyede bir cebe girer.'],
      [N, 'Kuzey bir basamak aşağıda. Sağlam koluyla tırabzana tutunuyor. Duru bir basamak yukarıda, mutfak kapısının ağzında. Biri aşağı inmeli, biri kapıyı tutmalı. Ya da üçü birden beklemeli.']],
      ipucu: 'Otuz saniye. Kimin önden indiği, bodrumda kimin neyi göreceğini belirler.',
      choices: [
        { t: 'Önden sen in. Sesini tanıyor. Konuşturursun.', to: 'i3', set: 'bodrum_sen', guven: { rustem: -1, kuzey: +1 } },
        { t: 'Kuzey’le birlikte in. Duru kapıyı tutsun.', to: 'i3', set: 'bodrum_kuzey', guven: { kuzey: +1, duru: +1 } },
        { t: 'Bekle. Otuz saniye. Rüstem’i.', to: 'i3', set: 'bodrum_bekle', guven: { rustem: +2 } }] },
    i3: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'tayfun?tayfun_rustem', 'tayfun?tayfun_kart', 'tayfun?tayfun_anne'], lines: [
      [N, 'Önden iniyorsun. Her basamakta bir ses. Kendi ayak sesin. Bodrumun kapısında duruyorsun. İçeriden kibar bir ses: “Siz misiniz? Gelin. Sizi bekliyordum.”', 'bodrum_sen'],
      [N, 'Kuzey’le iniyorsunuz. Kuzey önde, tek kolu ileride, bir el feneri. Duru yukarıda, mutfak kapısının önünde, kollarını açmış. Bir aşçı geçmeye çalışıyor. Duru “Teyzeyim” diyor. Aşçı geri çekiliyor.', 'bodrum_kuzey'],
      [N, 'Bekliyorsun. Yirmi saniye. Otuz. Rüstem gelmiyor. Kulaklıkta bir cızırtı: “Otoparkta biri var, bir dakika.” Bir dakika yok. Kuzey’e bakıyorsun. İniyorsunuz.', 'bodrum_bekle'],
      [N, 'Bodrum. Beton. Bir koridor, iki kapı. Bir tarafta et dolapları, düğünün etleri. Öbür tarafta bir oda. Kapısı açık. İçeride bir masa, bir kasa, bir ışık.'],
      [N, 'Kasa açık. İçinde bir kese. Bordo değil, siyah. İçinden altınlar taşmış. Masada zarflar. Onlarca. Üstlerinde şehir adları. Bursa. İzmir. Ankara. Bir de bir pasaport.'],
      [N, 'Cüneyt Bey odanın ortasında. Bir elinde deri çanta. Öbüründe pasaport. Seni görüyor. Gülümsemiyor artık.'],
      [N, 'Elinde gümüş anahtar. Gerek yok. Kasa zaten açık. Cüneyt Bey kendi açmış. “Anlaşma” diyor. “Anahtarla, tek başınıza gelecektiniz. Yanınızda başkaları var. Anlaşma bozuldu.”', 'masa_anlasma'],
      [N, 'Odanın arka duvarında bir kapı. Otoparka çıkan kapı. Kapının önünde biri. Kapüşonsuz. Bir mont, eski. Sol dizi sargılı.', 'tayfun_rustem'],
      [N, 'Odanın arka duvarında bir kapı. Otoparka çıkan kapı. Kapının önünde biri. Kapüşonsuz. Cebinden mavi bir kart sarkıyor.', 'tayfun_kart'],
      [N, 'Odanın arka duvarında bir kapı. Otoparka çıkan kapı. Kapının önünde biri. Kapüşonsuz. Elinde bir poğaça poşeti hâlâ. Buraya annesinin evinden gelmiş.', 'tayfun_anne'],
      ['tayfun', 'Bugün atlamıyorum Cüneyt Bey. Bugün koşmuyorum da. Bugün burada duruyorum.'],
      [N, 'Cüneyt Bey bir sana bakıyor, bir arka kapıya. Bir saniye. Hesap yapıyor. Bir çağrı merkezinde öğrenilen hesap. Hangisi daha hızlı kapanır?']],
      next: 'i3b' },

    i3b: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'kuzey'], lines: [
      [N, 'Cüneyt Bey arka kapıya koşuyor. Çanta elinde. Kapının ardında bir motor sesi. Beyaz araba.'],
      [N, 'Tayfun kıpırdamıyor. Cüneyt Bey çantayı Tayfun’un göğsüne savuruyor. Kuzey’e yaptığı gibi. Tayfun sendeliyor. Dizinden. Ama düşmüyor. Çantayı tutuyor. İki eliyle. Bırakmıyor.', 'tayfun_rustem'],
      [N, 'Tayfun kıpırdamıyor. Cüneyt Bey çantayı Tayfun’un göğsüne savuruyor. Tayfun sendeliyor. Ama düşmüyor. Çantayı tutuyor. İki eliyle. Bırakmıyor.', 'tayfun_kart'],
      [N, 'Tayfun kıpırdamıyor. Cüneyt Bey çantayı Tayfun’un göğsüne savuruyor. Poğaça poşeti yere düşüyor. Tayfun sendeliyor. Ama düşmüyor. Çantayı tutuyor. Bırakmıyor.', 'tayfun_anne'],
      [N, 'Kuzey odaya dalıyor. Bir kolu sağlam. Cüneyt Bey’in ceketinin yakasından tutuyor. Tek kolla. Bırakmıyor. Bir ışıkçı bir gölgeyi tutar gibi.'],
      [N, 'Arkandan ayak sesleri. Merdivenden. Rüstem. Nefes nefese. Ceketinin altında yelek. Elinde kelepçe. Ve bir dürüm. Yarısı yenmiş. Koşarken bile bırakmamış.'],
      ['rustem', 'Cüneyt Aksoy. Kırk dokuz. Görüşmemiz kayıt altındadır. Bu sefer gerçekten.'],
      [N, 'Kelepçe. Bir klik. Cüneyt Bey başını eğmiyor. Kibar bir yüzle bakıyor. Sonra sana. “Ortalamanız” diyor. “Bu gece çok uzun oldu.”']],
      route: [['masa_anlasma', 'i3k'], ['', 'i4']] },

    i3k: { set: 'mahzen', mood: 'gergin', on: ['rustem', 'cuneyt'], lines: [
      [N, 'Elindeki gümüş anahtar. Rüstem anahtara bakıyor. Sonra sana. Bir şey diyecek. Demiyor.'],
      ['rustem', 'Altınlar için anahtarı aldın. Anlıyorum. Bir kadın, dokuz yıl. Ama bu adam masada başka bir şey de dedi. “Başkomiseriniz kuryeleri alır.” Kuryeleri. Beni değil. Seni değil. Kuryeleri. Bu adam bir anlaşmayla kaçacaktı ve sen bunu biliyordun.'],
      [N, 'Rüstem’in sesi soğuk değil. Yorgun. Otuz yıl. Kırk üç fotoğraf.'],
      [N, 'Cüneyt Bey kelepçeli elleriyle sana bir baş selamı veriyor. Bir anlaşmanın baş selamı. “Doğru karar” diyor. “Ama geç.”'],
      [N, 'Kuzey sana bakıyor. Bir an. Bir şey arıyor yüzünde. Sonra başka yere bakıyor.']],
      next: 'i4' },

    i4: { set: 'mahzen', mood: 'gergin', on: ['rustem', 'tayfun?tayfun_rustem', 'tayfun?tayfun_kart', 'tayfun?tayfun_anne'], lines: [
      [N, 'Kasa. Rüstem eldivenlerini takıyor. Siyah keseyi açıyor. Bir el feneri. Mor bir ışık. Ultraviyole.', '!yem_yok'],
      [N, 'Çeyreklerin üstünde, mor ışıkta, görünmez bir harf beliriyor. Bir “S.” Hepsinde. Kırk çeyrek, on iki bilezik. “S.” Sabahat.', '!yem_yok'],
      [N, 'Bir bileziğin iç yüzü. Fenerin ışığında. “Saadet’e, kırkıncı yılımızda.”', '!yem_yok'],
      [N, 'Kasa. Rüstem eldivenlerini takıyor. Siyah bir kese. İçinde pirinç çeyrekler, bir dizi setinden. Rüstem birini ışığa tutuyor. Gülüyor. “Pirinç” diyor. “Kırk yılda gördüğüm en pahalı pirinç.”', 'yem_yok'],
      [N, 'Masadaki zarflar. Rüstem birini açıyor. Bursa. Bir teyzenin adı. Bir miktar. Bir tarih: bugün. Bir başkasını. İzmir. Bugün. Bir başkasını. Ankara.'],
      ['rustem', 'Kırk üç değil. Yüz kırk üç. Belki daha fazla. Bütün bu zarfların sahipleri bulunacak. Hepsi. Biri bulamazsam ben de emekli olurum, bir altın gününe giderim.'],
      [N, 'Tayfun duvara yaslanmış, çantayı hâlâ iki eliyle tutuyor. Bir polis çantayı nazikçe alıyor. Tayfun bırakıyor. Sonra yere oturuyor. Dizini tutuyor. Gülüyor, ağlarken.', 'tayfun_rustem'],
      [N, 'Tayfun duvara yaslanmış. Bir polis çantayı nazikçe alıyor. Tayfun bırakıyor. Cebinden mavi kartı çıkarıp bakıyor. Kendi fotoğrafına. Sonra cebine geri koyuyor.', 'tayfun_kart'],
      [N, 'Tayfun duvara yaslanmış. Bir polis çantayı nazikçe alıyor. Tayfun yerdeki poğaça poşetini topluyor. Poğaçalar ezilmiş. “Annem kızacak” diyor. Kızmayacak.', 'tayfun_anne']],
      next: 'i4b' },

    i4b: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'rustem'], lines: [
      [N, 'Merdivenin başında Cüneyt Bey bir an duruyor. Kelepçeli. İki polisin arasında. Dönüp sana bakıyor.'],
      ['cuneyt', 'Bir şey soracağım. Kayıt dışı. Bekleme müziğinden mi anladınız? Dört nota? Hıçkırık? Ben o hıçkırığı hiç duymadım. Yıllarca dinledim, duymadım.'],
      [N, 'Ona cevap vermiyorsun. Ama Rüstem veriyor. Bıyığının altından, yorgun.'],
      ['rustem', 'Bir mandalinadan anladılar. Bir çantadan. Bir teyzenin defterinden. Bir kanaryadan. Bir kaktüsten. Bir hıçkırıktan da. Hepsinden. Sen tek bir şeye bakıyordun, onlar her şeye.'],
      [N, 'Cüneyt Bey bir an düşünüyor. Sonra gülümsüyor. Kibar. “Annem de öyleydi” diyor. “Her şeye bakardı. Bir tek sesin sahibine bakmadı.” Merdivenden çıkıyor. Yukarıdan bir oyun havası. Sesi davulun altında kayboluyor.']],
      next: 'i5' },
    i5: { set: 'gazino', on: ['kuzey', 'duru', 'sabahat', 'fusun'], lines: [
      [N, 'Saat on. Altın Saray. Yukarıda düğün sürüyor. Orkestra bir oyun havası çalıyor. Kimse bodrumda ne olduğunu bilmiyor. Ya da biliyor ve oynamaya devam ediyor.'],
      [N, 'Salonun kapısı açılıyor. Mor bir hırka. Bembeyaz bir topuz. Sabahat Teyze. Arkasında lacivert bir elbise. Füsun Hanım. Arkalarında on kadın. Nermin, Saadet, Neriman, Nesrin. Bir taksi konvoyuyla gelmişler.'],
      [N, 'Sabahat Teyze salonun ortasında duruyor. Gelinin elbisesine bakıyor. Uzun uzun. Bir terzi gözüyle.'],
      [N, 'Sonra gelinin yanına yürüyor. Yakasını düzeltiyor. Bir iğne. Cebinden. Bir milim. Gelin şaşkın. Sabahat Teyze “Yaka kayıyordu” diyor. “Fotoğraflarda kötü çıkar.” Gelin teşekkür ediyor. Kim olduğunu sormadan.'],
      [N, 'Rüstem bodrumdan çıkıyor. Elinde bir poşet. Şeffaf. İçinde siyah bir kese. Sabahat Teyze’nin önünde duruyor.', '!yem_yok'],
      [N, 'Rüstem bodrumdan çıkıyor. Elinde bir kâğıt. Bir tutanak. “Altınlarınız emanette Sabahat Hanım” diyor. “Gerçekleri. Pazartesi teslim. Söz.”', 'yem_yok'],
      ['fusun', 'Sabahat. Bugün altın günü değil. Ama düğün var. Düğünde oynanır. Kalk. Dokuz yıl seninle hiç oynamadım.'],
      [N, 'Füsun Hanım Sabahat Teyze’nin elini tutuyor. Pistin ortasına çekiyor. İki yaşlı kadın. Biri mor, biri lacivert. Bir oyun havası. Gelin onlara bakıyor, gülüyor, pistin ortasına geliyor.'],
      [N, 'Kuzey ve Duru masa on yedide. Kuzey’in ceketi yırtılmış. Duru’nun saçı dağılmış. İkisi de sana bakıyor. Pistin ortasında on iki teyze, bir gelin, bir damat, bir halay.']],
      next: 'i5b' },

    i5b: { set: 'gazino', mood: 'disko', on: ['sabahat', 'fusun'], tepki: [{ satir: 2, secenekler: [{ t: 'Çok güzel teyze.', y: 1, ifade: 'utangac', cevap: 'Güzel değil. Doğru.' }, { t: '(atkıyı sar)', y: 0 }, { t: 'Gerek yoktu teyze.', y: -1, cevap: 'Benim kararım. Benim makinem.' }] }], lines: [
      [N, 'Pistin kenarı. Sabahat Teyze nefes nefese bir sandalyeye oturuyor. Füsun Hanım hâlâ pistte, gelinin annesiyle. İki anne, bir halay.'],
      [N, 'Sabahat Teyze çantasından bir şey çıkarıyor. Siyah bir kumaş. Katlanmış. Dün bütün gün makinenin başında diktiği şey. Sana uzatıyor.'],
      ['sabahat', 'Bir atkı. Kaşmir değil, yün. Benim annemin yünü. Kırk yıl bir sandıkta durdu. Bugün kestim. Boynun açık metrobüste. Rüzgâr alırsın.'],
      [N, 'Atkının ucunda küçük bir şey. Mavi bir boncuk. Gizli dikişle. Ön yüzden iki santim içeri. Gelinliklerin içine diktiği gibi. Gelin bilmezdi. Kimse bilmezdi.'],
      [N, 'Sabahat Teyze atkıyı boynuna sarıyor. Bir terzinin elleriyle. Bir kere. İki kere. Düğüm atmıyor. “Düğüm atma” diyor. “Atkıya düğüm atılmaz. Sarılır.”'],
      ['sabahat', 'Bir hafta önce bir yabancıydın. Bir çanta yüzünden. Şimdi bir defterde bir satırsın. Kırmızı kalemle değil. Mavi.'],
      [N, 'Füsun Hanım pistten bağırıyor. “Sabahat! Kalk! Oyun havası bitmeden kalk!” Sabahat Teyze kalkıyor. Dizlerinden bir ses geliyor. Gülüyor. Pistin ortasına yürüyor.']],
      next: 'i6' },
    i6: { set: 'sokak', mood: 'gece', on: ['kuzey', 'duru', 'rustem'], son: true, lines: [
      [N, 'Gece yarısı. Altın Saray’ın önü. Davul zurna susmuş. Gelin arabası gitmiş. Kaldırımda peçete kuğuları, bir balon, bir kurdele parçası.'],
      [N, 'Rüstem’in gri arabası. Arka koltukta Cüneyt Aksoy. Camdan dışarı bakıyor. Kibar bir yüz. Bir radyo spikeri gibi. Bir başka arabada Tayfun, polislerin yanında, kelepçesiz. Rüstem’in sözü.'],
      [N, 'Rüstem arabanın kapısında duruyor. Sana dönüyor. Bir dürüm yok elinde. İlk defa. Ellerini cebine sokuyor.'],
      ['rustem', 'Kırk üç fotoğrafın sonuncusu. Ama bir şey daha var. Dokuzuncu kat bir kattı. Bir de on ikinci kat var. Bir liste nereden çıktıysa, bir sonraki liste de oradan çıkar. Pazartesi bir savcı Kargoyol’un kapısını çalacak. Sen orada olacak mısın?'],
      [N, 'Rüstem’in sorusu havada. Kuzey ve Duru kaldırımda. Kuzey’in ceketi omzunda. Duru’nun elinde bir peçete kuğusu, masadan almış, hatıra.'],
      [N, 'Telefonun titriyor. Serkan Bey’den bir mesaj. Gece yarısı.', 'serkan_kabul'],
      [N, 'Serkan Bey’den bir mesaj: “Duydum. Her şeyi. Pazartesi sabah dokuzda odama gel. Sözleşmen masamda. İmzalı. Sen de imzalı mısın?”', 'serkan_kabul'],
      [N, 'Telefonun titriyor. Duru’nun arkadaşından, Kargoyol’dan bir mesaj: “Serkan Bey ifade vermiş. Yarın açığa alınıyor. Pazartesi herkes toplantıya. Bölge müdürü geliyor.”', '!serkan_kabul'],
      [N, 'Altın Saray’ın tabelası sönüyor. Bir harf eksik. “Alın Saray.” Kuzey tabelaya bakıp gülüyor. Duru de. Sen de.']],
      gelecek: 'Final: pazartesi sabahı bir metrobüs, bir plaza, bir altın günü; kimin yanında oturacağına, hangi kapıdan gireceğine ve son durakta kimin seni bekleyeceğine sen karar vereceksin.' }
  }
};
