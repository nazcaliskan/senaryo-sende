import { N } from '../_ortak.js';

// Ekmek Almaya Çıkmıştım · Sezonluk dizi · Bölüm 6: "Gece Kuşu"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/EKMEK_KANON.md
// Mekânlar: gazino/disko (soğuk açılış, canlı yayın), ev, sokak/gece, gazino_ust/gergin (kulis), gazino/disko (stüdyo),
//   iskele/gece (Kabataş), vapur_guverte/gece, hastane/gece.
// KARAKTERLER: anne, gamze (mesajla), tuna, doruk, hamdi.
// Okunan önceki bayraklar: k5_sozlesme_imza / _red, k5_itiraz_kendi / _firin, k4_berk_dinle / _ifsa, doruk_satma / doruk_sat,
//   gamze_kirgin, k2_reklam_evet, k4_mujgan_sakla.
// Büyük kararlar: k6_canli_dogru / k6_canli_kurgu / k6_canli_doruk (f6), k6_gece_gamze / k6_gece_doruk (f8).
// Sonraki bölümlerin okuduğu küçük bayraklar: g6_akis, takim_baba.

export const cast = {};

export const bolum6 = {
  start: 'f0',
  gorevler: [
    { id: 'e6_canli', ad: 'Canlı yayın', alt: 'Bir milyon kişi seyredecek. Biri sana önceden cevabı yazılmış bir soru soracak.',
      adimlar: [{ id: 'gamze', ad: 'Gamze’nin mesajını oku' }, { id: 'akis', ad: 'Yayın akışını gör' }, { id: 'uyar', ad: 'Doruk’u uyar' }],
      gerek: 2,
      odul: { guven: { doruk: +1 }, not: 'Doruk sana kulisteki her şeyi anlattı.' } }],
  onceki: [
    ['İtirazı kendi adına yaptın.', 'k5_itiraz_kendi'],
    ['İtirazı Hamdi Fırını adına yaptın.', 'k5_itiraz_firin'],
    ['Tuna’nın sözleşmesini imzaladın. Hesabına yüz elli bin yattı.', 'k5_sozlesme_imza'],
    ['Tuna’nın kalemini geri ittin.', 'k5_sozlesme_red'],
    ['Altın Başak, Hamdi Fırını’nın binasını satın aldı.']],
  nodes: {
    f0: { set: 'gazino', mood: 'disko', soguk: true, lines: [
      [N, 'Stüdyonun ışıkları gözüne vuruyor. Seyirciler alkışlamayı bırakmış, susmuş bekliyor.'],
      [N, 'Sunucu kartına bakıp kameraya dönüyor: “Herkesin merak ettiği soru. Video kurgu mu?”'],
      [N, 'Kırmızı ışık yanıyor. Bir milyon kişi cevabını bekliyor.']],
      next: 'f1' },

    f1: { set: 'ev', bolum: 'Bölüm 6 · Gece Kuşu', on: ['anne'], lines: [
      [N, 'Cuma akşamüstü. Annen dolabın en üst rafından bir takım elbise indiriyor; gri, naftalin kokulu, yakası biraz eskimiş.'],
      ['anne', 'Babanın düğün takımı. İki kere giydi: düğünde, bir de seni okula yazdırırken. Televizyona çıkıyorsun, doğru dürüst çık.'],
      [N, 'Takımı yatağın üstüne seriyor. Ne olur ne olmaz diye yanına ördekli pijamayı da koyuyor.'],
      ['anne', 'Ya da onu giy. İnsanlar seni onunla tanıyor. Ben karışmam.'],
      [N, 'Annen “karışmam” dediğinde hep karışır.']],
      ipucu: 'Bu akşam bir milyon kişi kimi göreceğine bakacak.',
      choices: [
        { t: 'Babanın takımını giy.', to: 'f2', set: 'takim_baba', guven: { anne: +1 } },
        { t: 'Ördekli pijamayı giy. Bu akşam o lazım.', to: 'f2', set: 'takim_pijama' },
        { t: 'Kendi kot pantolonunu giy.', to: 'f2', set: 'takim_kendi' }] },

    f2: { set: 'sokak', mood: 'gece', on: ['gamze'], lines: [
      [N, 'Takım sana biraz bol geliyor. Annen paçaları iğneyle tutturup bir adım geri çekiliyor ve gözlerini kırpıştırıyor. “Tamam” diyor. “Git.”', 'takim_baba'],
      [N, 'Pijamanın üstüne montunu giyiyorsun. Annen başını iki yana sallıyor ama ördeklerden birinin üstündeki ipliği koparıp düzeltiyor.', 'takim_pijama'],
      [N, 'Kendi kotunu giyiyorsun. Annen takımı yeniden katlayıp dolaba kaldırıyor, hiçbir şey demeden.', 'takim_kendi'],
      [N, 'Stüdyoya giden taksinin arka koltuğunda telefonun titriyor. Önce Müjgan Hanım: “Katta herkes izleyecek. Necdet Bey yemekhaneye televizyon kurdurdu.”']],
      next: 'f2b' },

    f2b: { set: 'sokak', mood: 'gece', on: ['mujgan'], lines: [
      [N, 'Müjgan Hanım’ın ikinci mesajı hemen geliyor: “Necdet Bey bir şey rica etti. Programda Uykum Yatak’ın adını bir kere ansanız sevinirmiş. Ben rica etmiyorum, iletiyorum.”'],
      [N, 'Taksici dikiz aynasından sana bakıyor. “Siz o ekmekçi değil misiniz?” diye soruyor. “Kızım çok seviyor sizi. Bir de şu yatak reklamı, o da siz misiniz?”', 'k2_reklam_evet'],
      [N, 'Taksici dikiz aynasından sana bakıyor. “Siz o ekmekçi değil misiniz?” diye soruyor. “Yatak reklamındaki siz değilsiniz ama, değil mi? O çocuk size benzemiyor.”', 'k2_reklam_hayir']],
      ipucu: 'Necdet Bey bir şey istemeyi bilmez. İlk kez istiyor.',
      choices: [
        { t: 'Müjgan Hanım’a yaz: “Anarım. Bir kere.”', to: 'g6sohbet', set: 'program_uykum', guven: { mujgan: +1 } },
        { t: 'Müjgan Hanım’a yaz: “Bu akşam kimsenin reklamını yapmayacağım.”', to: 'g6sohbet', set: 'program_reklamsiz', guven: { doruk: +1 } }] },

    g6sohbet: { set: 'sokak', mood: 'gece', on: ['gamze'], lines: [
      [N, 'Taksi köprüye doğru tırmanırken Gamze’nin mesajları peş peşe geliyor.']],
      ipucu: 'Gamze uzun yazmaz. Yazıyorsa bir şey var.',
      oyun: { tur: 'sohbet', kim: 'gamze', soru: 'Gamze fırından yazıyor.', akis: [
        ['gamze', 'babam televizyonu tezgâha kurdurdu. tamirci çocuk yarım saat uğraştı'],
        ['gamze', 'kızgın değilim bu arada. pazartesi kızdım ama geçti', 'gamze_kirgin'],
        ['gamze', 'ne sorarlarsa sorsunlar, sen ucunu söyle'],
        { secenek: [
          { t: 'Ucunu mu?', y: 0, cevap: [['gamze', 'yani gerçeğini. babamın lafı. “ekmeğin de lafın da ucu doğrudur”']] },
          { t: 'Söz.', y: 1, cevap: [['gamze', 'güzel. babam “söz” lafını sever']] },
          { t: 'Bakarız.', y: -1, cevap: [['gamze', 'bakarız diyen bakmaz']] }] },
        ['gamze', 'babam dün gece hamurun başında ağladı. kira yüzünden değil. annem yüzünden. o tarifi kimse satın alamaz dedi'],
        { secenek: [
          { t: 'Hamdi Usta’ya söyle, cümle de satılmayacak.', y: 1, cevap: [['gamze', 'söylerim. inanmaz ama sevinir']] },
          { t: 'Sen iyi misin?', y: 1, cevap: [['gamze', 'kaşımda un var. iyiyim demek']] }] }],
        sonucMetni: { iyi: 'Gamze bir fotoğraf gönderiyor: tezgâhın üstündeki küçük televizyon, önünde Hamdi Usta’nın taburesi.', orta: 'Gamze “iyi yayınlar” yazıyor.', kotu: 'Gamze çevrimdışı oluyor.' } },
      choices: [
        { t: 'Gamze’nin mesajını okudun.', to: 'f2k', sonuc: 'iyi', set: 'g6_gamze_izler', adim: 'e6_canli.gamze', guven: { gamze: +1 } },
        { t: 'Gamze’ye kısa yazdın.', to: 'f2k', set: 'g6_gamze_kus' }] },

    f2k: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Taksi köprünün ortasında kilitleniyor; önde de arkada da göz alabildiğine araba var. Yayına kırk dakika kalmış, navigasyon elli beş diyor.'],
      [N, 'Yan şeritte bir motokurye bekliyor; arkasındaki kutuda bir pizzacının logosu. Taksici camı indirip ona sesleniyor: “Kardeş, bu ekmekçiyi stüdyoya yetiştirir misin? Televizyona çıkıyor!”'],
      [N, 'Kurye kaskının camını kaldırıp seni görünce gülüyor. Arkadaki yedek kaskı uzatıyor.']],
      ipucu: 'Geç kalırsan kulise koşa koşa girersin. Kuryeyle gidersen saçın kaskın şeklini alır.',
      choices: [
        { t: 'Kaskı tak, motora bin.', to: 'f2m', set: 'kurye_bin' },
        { t: '“Sağ ol kardeşim, bekleriz.” Taksiden inme.', to: 'f2m', set: 'kurye_yok' }] },

    f2m: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Kurye arabaların arasından süzülüyor. Rüzgâr yakandan içeri doluyor, arkadaki pizza kutusu her virajda sırtına çarpıyor.', 'kurye_bin'],
      [N, 'Stüdyonun önünde kurye kaskı geri alırken bir fotoğraf istiyor. Sonra kutudan bir dilim pizza çıkarıp eline tutuşturuyor: “Ucunu da ye.”', 'kurye_bin'],
      [N, 'Taksi yirmi dakika kıpırdamıyor. Sonunda Zincirlikuyu’dan sapıyor; stüdyonun önüne vardığınızda yayına on beş dakika kalmış.', 'kurye_yok'],
      [N, 'Taksici para almıyor. “Kızım izliyor” diyor. “Doğruyu söyle, yeter.”', 'kurye_yok']],
      next: 'f3' },

    f3: { set: 'gazino_ust', mood: 'gergin', on: ['tuna'], lines: [
      [N, 'Koridora girdiğinde makyöz burnunu çekiyor. “Pizza mı?” diyor. “Saçına da ne oldu? Kask mı?”', 'kurye_bin'],
      [N, 'Sahne amiri kapıda saatine bakıyor. “Geç kaldınız” diyor, “makyaj on dakika.” Seni kolundan çekip içeri alıyor.', 'kurye_yok'],
      [N, 'Kulis koridoru dar ve sıcak, kapılarda konukların adları yazıyor. Seninkinin altında küçük harflerle bir satır daha var: “Viral Medya işbirliğiyle.”'],
      [N, 'Tuna kulisin ortasında, elinde bir kart. Seni görünce kartı uzatıyor.', 'k5_sozlesme_imza'],
      ['tuna', 'Ortağım! Soruların listesi bu. Dördüncü soruda “kurgu mu” diyecekler. Sen “Evet, bir yapım ekibiyle hazırladık” diyeceksin. Sözleşmenin on ikinci maddesi.', 'k5_sozlesme_imza'],
      [N, 'Tuna kulisin ortasında duruyor, yanında Altın Başak’tan Leyla Hanım var. Programın sponsoru onlarmış.', 'k5_sozlesme_red'],
      ['tuna', 'Bakın kim gelmiş! Merak etmeyin, sizi rahatsız etmeyeceğim. Sadece izleyeceğim.', 'k5_sozlesme_red'],
      [N, 'Kulağında kulaklık, elinde tabletle programın yapımcısı önünü kesiyor. “Marka itirazı yapmışsınız, duyduk” diyor. “Belgeyi getirdiniz mi? Canlı yayında kameraya tutalım, çok güçlü olur.”'],
      [N, 'İtirazın nüshası iç cebinde. “İtiraz eden” satırında senin adın yazıyor.', 'k5_itiraz_kendi'],
      [N, 'İtirazın nüshası iç cebinde. “İtiraz eden” satırında “Hamdi Fırını” yazıyor.', 'k5_itiraz_firin'],
      [N, 'Tuna iki adım ötede, duymamış gibi telefonuna bakıyor.']],
      ipucu: 'Bu belge şimdiye kadar yalnızca bir memurun masasındaydı.',
      choices: [
        { t: 'Belgeyi yapımcıya ver: “Dördüncü sorudan sonra gösterin.”', to: 'f3y', set: 'itiraz_goster' },
        { t: '“Bu dava, şov değil. Cebimde kalsın.”', to: 'f3y', set: 'itiraz_sakla' }] },

    f3y: { set: 'gazino_ust', mood: 'gergin', on: ['tuna'], lines: [
      [N, 'Yapımcı belgenin fotoğrafını çekip tabletine kaydediyor. Tuna telefonundan başını kaldırıyor; gözleri yapımcının tabletinde.', 'itiraz_goster'],
      [N, 'Yapımcı omuz silkip koridorda kayboluyor. Tuna telefonunu cebine koyup ilk kez sana dikkatle bakıyor.', 'itiraz_sakla'],
      [N, 'Koridorun ucundaki sandalyede, başında eşarp, elinde mendil, altmışlarında bir kadın oturuyor. Yüzünü bir yerden tanıyorsun: Tuna’nın duvarındaki fotoğraf. “Halay Teyze. 11 gün.”']],
      next: 'f3b' },

    f3b: { set: 'gazino_ust', mood: 'gergin', lines: [
      [N, 'Kadın seni yanına çağırıyor. Adı Sevim. İki yıl önce bir düğünde halay çekerken çekilen videosu yirmi milyon izlenmiş.'],
      [N, '“Beni de bu programa çıkardılar” diyor. “Bir soru sordular, cevabını da kulaklıktan söylediler. Ben de söyledim. On bir gün sonra kimse aramadı.”'],
      [N, '“Şimdi de ‘Unutulanlar’ diye bir bölüm yapıyorlarmış” diyor. “Beni yine çağırdılar. Gülmek için.” Mendilini katlayıp açıyor.']],
      ipucu: 'Sevim Teyze senin on dört gün sonraki hâlin olabilir.',
      choices: [
        { t: '“Sevim Teyze, çıkmayın. Sizi taksiye bindireyim.”', to: 'f3c', set: 'halay_git', guven: { anne: +1 } },
        { t: '“Çıkın. Ama bu sefer kendi cümlenizi söyleyin.”', to: 'f3c', set: 'halay_cik', guven: { doruk: +1 } },
        { t: 'Bir şey deme. Elini tut.', to: 'f3c', set: 'halay_el' }] },

    f3c: { set: 'gazino_ust', mood: 'gergin', on: ['tuna'], lines: [
      [N, 'Makyöz seni bir aynanın karşısına oturtup yüzüne pudra sürüyor. Aynada arkandan Tuna geçiyor, durup omzunun üstünden sana bakıyor.'],
      ['tuna', 'Işıklar sert, pudra iyidir. Gözlerin yorgun görünmesin. Yorgun yüz satmaz.'],
      ['tuna', 'Bu akşam güzel bir sürpriz var. Planlı bir sürpriz. Merak etme, sana zarar vermez.'],
      [N, 'Makyöz fırçayı bir an havada tutuyor; Tuna’nın “planlı sürpriz” dediği şeyi duymuş olmalı, gözünü kaçırıyor.']],
      ipucu: 'Tuna hiçbir şeyi şans eseri söylemez.',
      choices: [
        { t: 'Aynadan ona bak: “Soruları sen mi yazdın?”', to: 'f4', set: 'tuna_soru', guven: { doruk: +1 } },
        { t: 'Gözlerini kapat, pudranın bitmesini bekle.', to: 'f4', set: 'tuna_sus' }] },

    f4: { set: 'gazino_ust', mood: 'gergin', lines: [
      [N, 'Tuna aynada gülümsüyor. “Ben soru yazmam” diyor. “Ben cevapların nereye gideceğine bakarım.” Sonra koridorda kayboluyor.', 'tuna_soru'],
      [N, 'Sevim Teyze bir süre düşünüp kalkıyor. “Haklısın” diyor. “Torunum evde bekliyor.” Onu asansöre kadar geçiriyorsun.', 'halay_git'],
      [N, 'Sevim Teyze gülümsüyor. “Kendi cümlem” diye tekrarlıyor. “Kırk yıldır kimse sormadı.”', 'halay_cik'],
      [N, 'Elini tutuyorsun. Sevim Teyze’nin eli sıcak ve titrek. Bir şey demeden bir süre öyle oturuyorsunuz.', 'halay_el'],
      [N, 'Yayına yirmi dakika var. Makyöz “Beş dakika” deyip kayboluyor. Kulisin yan odası boş, ışığı açık.'],
      [N, 'Peteğin üstünde bir kâğıt yığını, kanepede Tuna’nın ceketi duruyor.']],
      next: 'g6ara' },

    g6ara: { set: 'gazino_ust', mood: 'gergin', lines: [
      [N, 'Kapıyı arkandan aralık bırakıyorsun. Koridordan sesler geliyor.']],
      ipucu: 'Bir programın soruları önceden yazılır. Cevapları da.',
      oyun: { tur: 'ara', soru: 'Makyöz dönmeden odaya bak.', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'masa', ad: 'Petekteki kâğıtlar', t: 'Peteğin üstünde yayın akışı. Dördüncü satır: “Soru: Video kurgu mu? Cevap: Tuna Bey’den. Tescil açısından kritik.”' },
          { yer: 'sandalye', ad: 'Kanepedeki ceket', t: 'Tuna’nın kanepeye attığı ceketin iç cebinde imzalanmamış bir protokol: “Altın Başak – Viral Medya. Ucunu Da Yedim Ekmeği. Hamdi Fırını adının devri.”' },
          { yer: 'abajur', ad: 'Duvardaki fotoğraflar', bos: true, t: 'Fotoğraflardan birinin camına biri sakız yapıştırmış.' },
          { yer: 'perde', ad: 'Tül perde', bos: true, t: 'Tül perdenin arkasında yedek bir mikrofon ve bir paket kraker.' },
          { yer: 'hali', ad: 'Parke', bos: true, t: 'Parkede bir dizi ayakkabı izi. Beyaz spor ayakkabı.' }] },
      choices: [
        { t: 'Yayın akışını gördün.', to: 'f5', sonuc: 'tamam', set: 'g6_akis', adim: 'e6_canli.akis' },
        { t: 'Makyöz döndü.', to: 'f5', set: 'g6_akis_yok' }] },

    f5: { set: 'gazino_ust', mood: 'gergin', on: ['doruk'], lines: [
      [N, 'Kâğıdın fotoğrafını çekip odadan çıkıyorsun. Koridorda Doruk’la çarpışıyorsun; Pamuk elinde, yüzü bembeyaz.', 'g6_akis'],
      [N, 'Makyöz kapıda beliriyor. “Burası değil canım” diyor, seni koluyla çıkarıyor. Koridorda Doruk’la çarpışıyorsun; Pamuk elinde, yüzü bembeyaz.', 'g6_akis_yok'],
      ['doruk', 'Beni de çağırdılar. “Orijinal röportajcı” diye. Bana sadece bir soru soracaklarmış.'],
      ['doruk', 'Kanalı satmadığım için Tuna bana bir şey diyemiyor. Ama gözleriyle bir şey diyor.', 'doruk_satma'],
      ['doruk', 'Tuna’ya hâlâ cevap vermedim. Bu akşam cevap istiyor. Canlı yayında.', 'doruk_sat'],
      [N, 'Doruk’un burnu ışıkların altında parlıyor; makyöz ona yetişememiş. Sahne amirinin sesi geliyor: “Konuklar sahneye!”']],
      ipucu: 'Doruk tuzağı görmüyor. Sen görüyorsun, ya da görmüyorsun.',
      choices: [
        { t: 'Kâğıdın fotoğrafını göster: “Cevabı Tuna yazmış. Sana da bir şey yazmıştır.”', to: 'f5w', set: 'uyar_doruk', if: 'g6_akis', guven: { doruk: +1 }, adim: 'e6_canli.uyar' },
        { t: '“Ne sorarlarsa sorsunlar, doğruyu söyle. İkimiz de.”', to: 'f5w', set: 'uyar_soz', guven: { doruk: +1 }, adim: 'e6_canli.uyar' },
        { t: '“Sahne var. Sonra konuşuruz.”', to: 'f5w', set: 'uyar_yok' },
        { t: 'Pudrayı kap, Doruk’un burnuna dokun. “Parlıyorsun.”', to: 'f5w', set: 'uyar_pudra', guven: { doruk: +1 } }] },

    f5w: { set: 'gazino', mood: 'disko', on: ['doruk'], lines: [
      [N, 'Doruk burnuna dokunduğun yerde donup kalıyor. “Teşekkürler” diyor, bir oktav yüksek. Sonra ikiniz de gülmemeye çalışarak sahneye yürüyorsunuz.', 'uyar_pudra'],
      [N, 'Yayından önce seyirciyi ısıtan adam elinde bir sepetle yanına koşuyor. Sepette plastik değil, gerçek ekmek var; yirmi somun.'],
      [N, '“Girişte bunları seyirciye fırlat” diyor. “Çok güzel durur, bir milyon kişi görür. Herkes bir ekmek kapsın!”'],
      ['doruk', 'Hamdi Usta izliyor ama. Tezgâhta.'],
      [N, 'Sahne amiri on saniye işaretini yapıyor. Sepet kucağında.']],
      ipucu: 'Bir milyon kişi izliyor. Biri de bir fırının tezgâhından.',
      choices: [
        { t: 'Ekmekleri seyirciye fırlat.', to: 'f6', set: 'ekmek_at' },
        { t: 'Sepeti ön sıradaki seyircilere elden dağıt.', to: 'f6', set: 'ekmek_elden' },
        { t: 'Sepeti adama geri ver: “Ekmek atılmaz.”', to: 'f6', set: 'ekmek_geri' }] },

    f6: { set: 'gazino', mood: 'disko', on: ['doruk', 'tuna'], soru: 'Video kurgu mu?', lines: [
      [N, 'Somunlar havada dönüyor. Seyirciler çığlık çığlığa kapışıyor, biri ekmeği kafasına yiyor. Kameralar hepsini çekiyor.', 'ekmek_at'],
      [N, 'Sepeti ön sıralarda elden dolaştırıyorsun. Ekmeği alan yaşlı bir adam somunu öpüp alnına götürüyor.', 'ekmek_elden'],
      [N, 'Adam bir an bozuluyor, sonra sepeti kenara koyuyor. Seyircilerden biri “Ekmek atılmaz!” cümlesini alkışlıyor; ötekiler de katılıyor.', 'ekmek_geri'],
      [N, 'Stüdyoda ışıklar yanıyor. Sunucu Cem Yalaz seni yan yana iki koltuktan birine oturtuyor, öbürüne Doruk’u.'],
      [N, 'İlk üç soru kolay: pijama nereden alındı, köpeğin adı ne, annen ne dedi. Seyirciler gülüyor. Tuna kameraların arkasında, kollarını kavuşturmuş duruyor.'],
      [N, 'Babanın takımının yakası naftalinin altında hâlâ belli belirsiz onun gibi kokuyor.', 'takim_baba'],
      [N, 'Seyircilerden biri pijamanı görünce “Ördekler!” diye bağırıyor.', 'takim_pijama'],
      [N, 'Üçüncü soruda kafasına ekmek gelen seyirci hâlâ alnını ovuşturuyor; kameraman onu her fırsatta kadraja alıyor.', 'ekmek_at'],
      [N, 'Üçüncü soruda ön sıradaki yaşlı adam somununu havaya kaldırıp “Bereket!” diye bağırıyor. Stüdyo gülüyor, sen de gülüyorsun.', 'ekmek_elden'],
      [N, 'Cem Yalaz dördüncü kartı çeviriyor. Gözü bir an Tuna’ya kayıyor.'],
      [N, '“Herkesin merak ettiği soru” diyor. “Video kurgu mu?”'],
      [N, 'Tuna kameranın arkasından hafifçe başını sallıyor. Sözleşmenin on ikinci maddesi.', 'k5_sozlesme_imza']],
      ipucu: 'Bu cevap canlı yayında bir kez söylenir. Bir milyon kişi ve bir marka memuru duyacak.',
      choices: [
        { t: '“Değil. Ben ekmek almaya çıktım. Videoyu kimin çektiğini de biliyorum, kimin sattığını da.”', to: 'f6b', set: 'k6_canli_dogru', guven: { doruk: +1, hamdi: +1 },
          buyuk: 'Canlı yayında doğruyu söyledin. Tuna seni bundan sonra rakip bilecek.' },
        { t: '“Evet. Bir yapım ekibiyle hazırladık.”', to: 'f6b', set: 'k6_canli_kurgu', guven: { doruk: -2, anne: -1 },
          buyuk: 'Canlı yayında “kurgu” dedin. Cümlen artık bir yapım şirketinin.' },
        { t: 'Mikrofonu Doruk’a uzat: “Bunu röportajı yapan söylesin.”', to: 'f6b', set: 'k6_canli_doruk', guven: { doruk: +2 },
          buyuk: 'Mikrofonu Doruk’a verdin. O sabahı onun ağzından herkes duydu.' }] },

    f6b: { set: 'gazino', mood: 'disko', on: ['doruk', 'tuna'], lines: [
      [N, 'Stüdyo bir an susuyor. Sonra seyircilerin bir kısmı alkışlıyor. Cem Yalaz kartına bakıyor, bir şey diyemiyor; Tuna kameraların arkasından çıkıp koridora yürüyor.', 'k6_canli_dogru'],
      [N, 'Koridora dönmeden önce Tuna bir an sana bakıyor. Yüzündeki gülümseme ilk kez tamamen silinmiş.', 'k6_canli_dogru'],
      [N, 'Cem Yalaz memnun, başını sallıyor. Seyirciler biraz hayal kırıklığıyla mırıldanıyor. Doruk yanında kıpırdamadan oturuyor; bir daha sana bakmıyor.', 'k6_canli_kurgu'],
      [N, 'Tuna kameraların arkasında başparmağını kaldırıyor.', 'k6_canli_kurgu'],
      [N, 'Ekranda itirazının fotoğrafı beliriyor; altında kırmızı bir bant: “Ünlü ekmekçi cümlesine sahip çıkıyor.” Tuna tableti olan yapımcıya doğru yürüyor, yapımcı arkasını dönüyor.', 'itiraz_goster'],
      [N, 'Doruk mikrofonu alıyor. Pamuk değil, stüdyonun mikrofonu; ama onu da Pamuk’u tutar gibi tutuyor. “Kurgu değil” diyor. “Ben orada bir soru sordum. Bu insan cevap verdi. Bir köpek ekmek çaldı. Gerisi yalan.”', 'k6_canli_doruk'],
      [N, 'Seyirciler Doruk’u alkışlıyor. Tuna bir şey not alıp koridora çıkıyor.', 'k6_canli_doruk'],
      [N, 'Yayın reklama girerken Cem Yalaz eğilip kulağına fısıldıyor: “Sevim Teyze kuliste bana ‘Bu çocuk doğruyu söyleyecek’ dedi. Ben inanmamıştım.”', 'halay_cik'],
      [N, 'Reklam arasında Uykum Yatak’ın reklamı stüdyonun ekranlarında dönüyor. Ağzın ekmekle dolu, yatak denize karşı.', 'k2_reklam_evet'],
      [N, 'Reklam arasında Uykum Yatak’ın reklamı stüdyonun ekranlarında dönüyor. Ufuk ördekli pijamanla cümleni geveliyor.', 'k2_reklam_hayir']],
      next: 'f6c' },

    f6c: { set: 'gazino', mood: 'disko', on: ['doruk'], lines: [
      [N, 'Reklamdan dönülünce Cem Yalaz yeni bir konuk çağırıyor: “Unutulanlar bölümümüzde, iki yıl önce yirmi milyon kişinin izlediği Halay Teyze!”', '!halay_git'],
      [N, 'Sevim Teyze sahneye çıkıyor. Seyirciler “Halay! Halay!” diye tempo tutuyor. Sevim Teyze mendilini kaldırıyor ama sallamıyor.', '!halay_git'],
      [N, 'Sevim Teyze’nin koltuğu boş kalıyor. Cem Yalaz bir kartı çevirip atlıyor; seyirciler kimin gelmediğini bilmiyor.', 'halay_git'],
      [N, 'Orkestra halay havası çalmaya başlıyor. Sahne amiri sana el işareti yapıyor: kalk, katıl, yayın için güzel olur.'],
      [N, 'Doruk yanında. Pamuk’u dizine koymuş, gözü sende.']],
      sure: 8, soru: 'Halaya katılacak mısın?',
      ipucu: 'Bir milyon kişi izliyor. Kalkarsan bir kare daha olursun.',
      choices: [
        { t: 'Kalk, Sevim Teyze’nin yanına geç, mendilin öbür ucunu tut.', to: 'f7a', set: 'halay_katil', if: '!halay_git', guven: { anne: +1 } },
        { t: 'Sahne amirine başını iki yana salla.', to: 'f7a', set: 'halay_otur', guven: { doruk: +1 } },
        { t: 'Kıpırdama.', to: 'f7a', set: 'halay_don', varsayilan: true }] },

    f7a: { set: 'gazino_ust', mood: 'gergin', on: ['tuna'], lines: [
      [N, 'Mendilin öbür ucunu tutuyorsun. Sevim Teyze sana dönüp gülüyor ve halay başı oluyor; seyirciler ayağa kalkıyor. Çıkarken Sevim Teyze kulağına “Kendi halayım” diyor.', 'halay_katil'],
      [N, 'Sahne amiri omuz silkiyor. Doruk Pamuk’un tüylerini düzeltip sana göz kırpıyor.', 'halay_otur'],
      [N, 'Yayın bitince kulis koridorunda Tuna yolunu kesiyor. Elinde telefonu, ekranında canlı yayının izlenme grafiği.'],
      ['tuna', 'Canlı yayında bana savaş açtın. Avukatlarım da izliyordu, haberin olsun.', 'k6_canli_dogru'],
      ['tuna', 'İşte böyle. Profesyonelce. Yarın itirazını da geri çekersin, tescil tamam.', 'k6_canli_kurgu'],
      ['tuna', 'Mikrofonu Doruk’a vermek. Akıllıca. Ama Doruk’un kanalını ben satın alabilirim, biliyorsun.', 'k6_canli_doruk'],
      [N, 'Tuna telefonunu çevirip grafiği gösteriyor: dördüncü sorunun dakikasında çizgi tavana vurmuş. “Bu tepe benim” diyor. “Kim ne derse desin.”'],
      [N, 'Arkanda Doruk Pamuk’u kılıfına yerleştiriyor, kulağı sizde.']],
      ipucu: 'Tuna’ya bu gece ne dersen, pazar günü meydanda karşına çıkacak.',
      choices: [
        { t: '“Yarın görüşürüz. Avukatlarınla.”', to: 'f7b', set: 'tuna_tehdit_geri', guven: { doruk: +1 } },
        { t: 'Bir şey deme, yanından geç.', to: 'f7b', set: 'tuna_gec' }] },

    f7b: { set: 'sokak', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Stüdyonun arka kapısında on beş kişi bekliyor; ellerinde ekmek, tişört, bir de karton bir ördek. Hepsi telefonlarını kaldırıyor.'],
      [N, 'Kalabalığın arkasında, sokak lambasının altında biri duruyor. Kapüşonlu, bileğinde kırmızı bir ip. Berk. Göz göze geliyorsunuz; Berk elini yarım kaldırıp dönüyor, yürümeye başlıyor.'],
      ['doruk', 'Berk mi o? Ne işi var burada?']],
      ipucu: 'Berk buraya bir şey söylemek için geldi. Ya da söyleyemediği için gidiyor.',
      choices: [
        { t: 'Kalabalığı yar, Berk’in peşinden koş.', to: 'f7e', set: 'berk_kos' },
        { t: 'Kalabalığa dön, fotoğraflara gir. Berk’i bırak.', to: 'f7e', set: 'berk_birak' }] },

    f7e: { set: 'sokak', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Köşede yetişiyorsun. Berk durmuyor, yalnızca yürürken konuşuyor: “Yarın. Sana yazacağım. Yalnız gel.” Sonra Kabataş’a inen merdivenlerde kayboluyor.', 'berk_kos'],
      [N, 'Geri döndüğünde kalabalık dağılmış. Doruk elindeki karton ördeği sana uzatıyor. “Seni bekleyemediler” diyor. “Bunu bıraktılar.”', 'berk_kos'],
      [N, 'On beş fotoğraf, on beş imza. Karton ördeğe de imza atıyorsun. Sokak lambasının altı boşalmış.', 'berk_birak'],
      ['doruk', 'Hadi. Son vapuru kaçıracağız.']],
      next: 'f7' },

    f7: { set: 'iskele', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Gece on bir buçuk, Kabataş iskelesi. Son vapur on dakika sonra kalkıyor; stüdyodan buraya kadar Doruk’la yan yana, konuşmadan yürüdünüz.'],
      ['doruk', 'Berk ne dedi? Yalnız gel mi? Ben de gelirim. Yani… Sen bilirsin.', 'berk_kos'],
      ['doruk', 'Neden? Neden öyle dedin? Ben o sabah orada… Neyse. Sözleşme mi, para mı?', 'k6_canli_kurgu'],
      ['doruk', 'Sana bir şey söyleyeceğim. Bu akşam orada ilk kez işe yarar bir şey yaptım. Elimde babamın mikrofonu yokken bile.', 'k6_canli_doruk'],
      ['doruk', 'Bu akşam stüdyoda bir an Tuna’nın yüzüne baktım. Korktu. Hiç korkmayan biri korktu. Sen yaptın bunu.', 'k6_canli_dogru'],
      [N, 'Vapura binip güverteye çıkıyorsunuz. Rüzgâr serin. Doruk ceketini çıkarıp omuzlarına koyuyor, sonra ne yaptığını fark edip kızarıyor, ama geri almıyor.', '!k6_canli_kurgu'],
      [N, 'Vapura binip güverteye çıkıyorsunuz. Doruk korkuluğun öbür ucunda duruyor, aranızda iki kişilik boşluk.', 'k6_canli_kurgu']],
      next: 'f7c' },

    f7c: { set: 'vapur_guverte', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Yaşlı bir çaycı tepsiyle güverteye çıkıyor. Doruk’un elindeki tüylü mikrofonu görünce tepsiyi korkuluğa dayayıp duruyor.'],
      [N, '“Bu Necmi’nin mikrofonu değil mi?” diyor. “Vapurda herkesin sesini kaydederdi bununla. Kırk yıl bu hatta çay taşıdık beraber. Sen oğlu musun?”'],
      [N, 'Doruk mikrofonu göğsüne çekiyor; ağzını açıp kapatıyor. Çaycı bekliyor, tepsideki bardaklar tıngırdıyor.']],
      ipucu: 'Doruk babasından hiç bahsetmez. Bu adam bahsetmek istiyor.',
      choices: [
        { t: 'Doruk’un yerine cevap ver: “Oğlu, amca.”', to: 'f7d', set: 'cayci_sen' },
        { t: 'Doruk’un koluna dokun, bekle. Cevabı o versin.', to: 'f7d', set: 'cayci_doruk' }] },

    f7d: { set: 'vapur_guverte', mood: 'gece', on: ['doruk'], lines: [
      [N, 'Çaycı Doruk’un yüzüne uzun uzun bakıyor. “Gözler Necmi” diyor. İki çay bırakıp para almadan gidiyor. Doruk çayına dokunmuyor; sana da bakmıyor.', 'cayci_sen'],
      [N, 'Doruk sonunda başını sallıyor. “Oğluyum” diyor, sesi titreyerek. Çaycı tepsiyi bırakıp Doruk’a sarılıyor; tepsideki çaylar korkuluğun kenarında dengede kalıyor.', 'cayci_doruk'],
      ['doruk', 'Babam martıları, çay kaşığını, yolcuların kavgasını kaydederdi. Ben de ondan aldım.', 'cayci_doruk']],
      next: 'f8' },

    f8: { set: 'vapur_guverte', mood: 'gece', on: ['doruk', 'gamze'], soru: 'Vapurdan inecek misin?', lines: [
      [N, 'Doruk çaycının bıraktığı bardağı hâlâ iki eliyle tutuyor; çay çoktan soğumuş.', 'cayci_sen'],
      [N, 'Alt kattan çaycının sesi geliyor: “Necmi’nin oğlu güvertede!” İki yolcu merdivenden başını uzatıp Doruk’a bakıyor; Doruk kızarıyor ama gülüyor.', 'cayci_doruk'],
      [N, 'Vapurun düdüğü çalıyor; halat çözülmek üzere. Doruk sana bir şey söylemek için ağzını açıyor.'],
      ['doruk', 'Bir şey var aslında. Uzun zamandır…'],
      [N, 'Telefonun çalıyor. Gamze. Açtığında arkada sirenler var.'],
      ['gamze', 'Babam bayıldı. Fırında. Programı izlerken düştü. Ambulanstayız, Beşiktaş’taki hastaneye gidiyoruz. Gelir misin?'],
      ['gamze', 'Sen ekmekleri seyirciye atınca ayağa fırladı. “Ekmek atılmaz” dedi. Oturamadan düştü.', 'ekmek_at'],
      ['gamze', 'Sen “ekmek atılmaz” deyince güldü. Kalktı, çay koyacaktı. Sonra düştü.', 'ekmek_geri'],
      ['gamze', 'Ekmeği öpen amcayı görünce “Bak, bilen var” dedi. Kalktı, çay koyacaktı. Sonra düştü.', 'ekmek_elden'],
      [N, 'Görevli halatı iskeleden çözüyor. İskeleyle vapurun arasında bir metre su açılmak üzere. Doruk sana bakıyor, cümlesi yarım kalmış.']],
      ipucu: 'İki kişi seni bekliyor. Biri burada, yanında. Biri bir ambulansta.',
      choices: [
        { t: '“Gamze’ye gidiyorum.” İskeleye atla.', to: 'f8b', set: 'k6_gece_gamze', guven: { gamze: +2, doruk: -1, hamdi: +1 },
          buyuk: 'Vapurdan atladın, Gamze’ye koştun. Doruk’un cümlesi yarım kaldı.' },
        { t: 'Doruk’a dön: “Söyle. Ben buradayım.” Gamze’ye sabah geleceğini yaz.', to: 'f8b', set: 'k6_gece_doruk', guven: { doruk: +2, gamze: -2 },
          buyuk: 'Vapurda kaldın, Doruk’u dinledin. Gamze hastanenin koridorunda tek başına bekledi.' }] },

    f8b: { set: 'hastane', mood: 'gece', son: true, on: ['gamze'], lines: [
      [N, 'İskeleye atlıyorsun, bir ayağın suya değiyor. Arkanda vapur kalkıyor; Doruk korkuluğa yaslanmış, sana yarım yamalak el sallıyor.', 'k6_gece_gamze'],
      [N, 'Taksiyle hastaneye vardığında Gamze acilin önündeki plastik sandalyede oturuyor, önlüğü hâlâ üstünde. Seni görünce kalkıyor ve hiçbir şey demeden alnını omzuna dayıyor.', 'k6_gece_gamze'],
      [N, 'Doruk’a dönüyorsun. “Söyle” diyorsun. Doruk gülüyor, sonra ciddileşiyor. “Seninle bir kanal kurmak istiyorum” diyor. “Bir de başka bir şey. Ama önce kanal.”', 'k6_gece_doruk'],
      [N, 'Sabah yedide hastaneye vardığında Gamze acilin önündeki plastik sandalyede uyuyor, önlüğü hâlâ üstünde. Uyandığında sana bakıyor ve bir şey demiyor.', 'k6_gece_doruk'],
      [N, 'Telefonuna Doruk’tan bir fotoğraf düşüyor: güvertede iki çay bardağı, birinin yanında Pamuk. Altında tek satır: “Çaycı amca seni sordu.”', 'k6_gece_gamze'],
      [N, 'Vapurdan inerken çaycı Doruk’a bir zarf uzatmıştı: içinde eski bir fotoğraf, genç bir çaycı ve kucağında tüylü bir mikrofon. Doruk sabaha kadar onu elinde tuttu.', 'k6_gece_doruk'],
      [N, 'Kapının camından Hamdi Usta görünüyor: koluna serum bağlı, gözleri kapalı, yanındaki komodinin üstünde birinin fırından getirdiği bir ekmek duruyor.']],
      gelecek: 'Hastane koridorunda biri sana bir fırının anahtarını uzatacak, Moda’da Berk ağzını açacak ve bir bakımevinde Ucu seçimini yapacak.' }
  }
};
