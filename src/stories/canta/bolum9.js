import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 9: "Savcı Bey Sahnede"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: gazino (Altın Saray), mahzen (salonun bodrumu), sokak (salonun önü).
// KARAKTERLER: kuzey, duru, cuneyt, tayfun, rustem, sabahat, fusun.
// Okunan önceki bayraklar: takim_kuzey / takim_duru / takim_kendi, rustem_plan_sen / rustem_plan_teyze, k8_sabahat_nasihat / k8_sen_cuneyt,
//   k8_kiz_ajan / k8_kiz_rustem / k8_kiz_eve, k7_tayfun_*, k7_serkan_oyna / k7_serkan_kabul, g5_set_uv, g8_salon_tamam.
// Büyük kararlar: k9_masa_anlasma / k9_masa_oyala / k9_masa_kayit (i1), k9_bodrum_sen / k9_bodrum_kuzey / k9_bodrum_bekle (i2c).
// Küçük bayraklar: taraf_gelin / taraf_damat / taraf_kargo, isik_kuzey / isik_yok, g9_duru_*, g9_kanit_tamam / g9_kanit_bos.

export const cast = {};

export const bolum9 = {
  start: 'g9soguk',
  gorevler: [
    { id: 'c9_sahne', ad: 'Savcı Bey sahnede', alt: 'Bir düğün, masa on dört, bir bodrum ve bir kasa.',
      adimlar: [{ id: 'masa', ad: 'Masa on dörde otur' }, { id: 'bodrum', ad: 'Bodruma in' }, { id: 'kanit', ad: 'Savcı Bey’e kanıtı göster' }], gerek: 2,
      odul: { guven: { rustem: +1 }, not: 'Başkomiser sana daha çok güveniyor.' } }],
  onceki: [
    ['Savcı Bey’e Sabahat Teyze kendi sesiyle konuştu. “Annemi nereden biliyorsunuz?” dedi.', 'k8_sabahat_nasihat'],
    ['Savcı Bey’i kendi sesinle, adıyla aradın. Seni düğüne çağırdı.', 'k8_sen_cuneyt'],
    ['Kurye kızı evine gönderdin.', 'k8_kiz_eve'],
    ['Kurye kızı Rüstem’e götürdün.', 'k8_kiz_rustem'],
    ['Kurye kız Savcı Bey’e “akşam getiriyorum” dedi.', 'k8_kiz_ajan'],
    ['Altın Saray, masa on dört: C. Aksoy, damat tarafı.']],
  nodes: {
    g9soguk: { set: 'gazino', mood: 'gece', soguk: true, lines: [
      [N, 'Bir masa kartında tek bir isim: C. Aksoy. Kartın yanına bir kadeh, kadehin yanına küçük, gümüş bir anahtar bırakılıyor.'],
      [N, 'Masanın etrafında limon kolonyası kokusu var. Bir orkestra prova yapıyor; dört nota, sonra bir halay.'],
      [N, 'Dört nota. Bekleme müziğinin ilk dört notası. Kimse fark etmiyor.']],
      next: 'i0' },

    i0: { set: 'gazino', mood: 'gece', bolum: 'Bölüm 9 · Savcı Bey Sahnede', on: ['kuzey', 'duru'], lines: [
      [N, 'Cumartesi gecesi yediyi on geçe, Altın Saray. Kristal avizeler sarı sarı yanıyor; yüz masa, her masada bir mum ve bir tabak çerez.'],
      [N, 'Kuzey’in lacivert takımı omuzlarında biraz geniş. Duru yanından geçerken yakanı düzeltiyor.', 'takim_kuzey'],
      [N, 'Sabahat Teyze’nin siyah takımı tam oturuyor. Duru seni görünce “Damat sen misin?” diye fısıldıyor.', 'takim_duru'],
      [N, 'Kendi kıyafetinle salonun bir köşesindesin. Kimse sana bakmıyor; Kuzey haklıymış.', 'takim_kendi'],
      [N, 'Salonun dibindeki uzun masada Sabahat Teyze, Füsun Hanım ve on teyze daha oturuyor. Önlerinde telefonlar; Altın Günü Hattı bu gece bir düğünde.', 'rustem_plan_teyze'],
      [N, 'Çantanda bir kurye yeleği var. Rüstem’in planı: bodrumdaki teslimde kurye sen olacaksın.', 'rustem_plan_sen'],
      ['kuzey', 'Şalter bodrumda, mutfağın arkasında. Takı töreni dokuzda. Rüstem arka sokakta. Masa on dört şurada, sahnenin yanında.'],
      ['duru', 'Ben teyzelerin masasındayım. Bir şey olursa kanarya diyeceğim. Kanarya, kaç demek.']],
      next: 'i0c' },

    i0c: { set: 'gazino', mood: 'gece', on: ['duru'], lines: [
      [N, 'Masa on dörde oturuyorsun. Masada henüz kimse yok, yalnızca bir kart ve bir kadeh. Sonra ellilerinde bir kadın gelip karşına oturuyor: kocaman bir topuz, pullu bir elbise.'],
      [N, 'Kadın sana bakıp gülümsüyor. “Gelinin annesiyim” diyor. “Bu masayı damadın eski iş arkadaşları için ayırdık. Siz kimin tarafısınız?”'],
      [N, 'Masa kartında “damat tarafı” yazıyor. Kadın bekliyor.']],
      ipucu: 'Bir düğünde kimin tarafı olduğunu söylediğin, o gece kimin sana sahip çıkacağını belirler.',
      choices: [
        { t: '“Gelin tarafı. Gelinin elbisesini diken terzinin yakınıyım.”', to: 'i0d', set: 'taraf_gelin', adim: 'c9_sahne.masa', guven: { sabahat: +1 } },
        { t: '“Damat tarafı. Damadın eski iş arkadaşı.”', to: 'i0d', set: 'taraf_damat', adim: 'c9_sahne.masa', guven: { kuzey: +1 } },
        { t: '“Kargo tarafı. Hediyeler geç gelmesin diye buradayım.”', to: 'i0d', set: 'taraf_kargo', adim: 'c9_sahne.masa', guven: { duru: +1 } }] },

    i0d: { set: 'gazino', mood: 'gece', on: ['duru'], lines: [
      [N, 'Kadının gözleri doluyor. “Elbiseyi diken terzi!” diyor. “Kızımın gelinliği Sabahat Hanım’ın provasıyla dikildi. Kırk yıl önce benimkini de o dikmişti.”', 'taraf_gelin'],
      [N, 'Kadın masanın öbür ucuna bakıyor. “Damadın iş arkadaşları hiç gelmez” diyor. “Bu masa hep boş kalır.” Sana bir lokum uzatıyor.', 'taraf_damat'],
      [N, 'Kadın kahkahayı basıyor. “Kargo tarafı!” diyor. “Bizim kargomuz hiç gelmedi zaten. Kalın, belki gelir.”', 'taraf_kargo'],
      [N, 'Yedi buçukta gelin ve damat giriyor. Bir sis makinesi, bir ışık şovu, bir şarkı. Kuzey salonun köşesinde ışıkçının yanında, kolunun askısını çıkarmış.']],
      next: 'g9sohbet' },

    g9sohbet: { set: 'gazino', mood: 'disko', lines: [
      [N, 'Telefonun titriyor. Duru, teyzelerin masasından, on metre öteden yazıyor.']],
      ipucu: 'Duru teyzelerin masasında. Onlara ne söyleyeceğine sen karar ver.',
      oyun: { tur: 'sohbet', kim: 'duru', soru: 'Duru teyzelerin masasından yazıyor.', akis: [
        ['duru', 'füsun hanım halay çekmek istiyor. sabahat teyze izin vermiyor'],
        ['duru', 'saadet hanım gelinin annesiyle akraba çıktı. bu salon küçük bir köy'],
        ['duru', 'kapıdan biri girdi. kömür grisi'],
        { secenek: [
          { t: 'Teyzeler telefonlarını hazırlasın.', y: 1, sonuc: 'hazir', cevap: [['duru', 'hazırlar. on iki telefon, on iki fasulye']] },
          { t: 'Halay çeksinler. Dikkat çekmesinler.', y: 0, cevap: [['duru', 'füsun hanım çoktan kalktı']] },
          { t: 'Sen kaç Duru.', y: -1, cevap: [['duru', 'kaçmam. kanarya demedin']] }] },
        ['duru', 'masana geliyor'],
        { secenek: [
          { t: 'Gördüm. Bekle.', y: 1, cevap: [['duru', 'bekliyorum']] },
          { t: 'Kanarya mı diyeyim?', y: 0, cevap: [['duru', 'daha değil']] }] }],
        sonucMetni: { iyi: 'Duru bir kalp ve bir kanarya gönderiyor.', orta: 'Duru “tamam” yazıyor.', kotu: 'Duru yazmayı bırakıyor.' } },
      choices: [
        { t: 'Teyzeler hazır.', to: 'i1', sonuc: 'hazir', set: 'g9_duru_hazir', guven: { duru: +1, sabahat: +1 } },
        { t: 'Duru’yla yazıştın.', to: 'i1', set: 'g9_duru_yazisti' }] },

    i1: { set: 'gazino', mood: 'gece', on: ['cuneyt'], lines: [
      [N, 'Kömür grisi takım, ince bir kravat, kırlaşmış şakaklar ve limon kolonyası. Cüneyt Aksoy masa on dörde oturuyor; gelinin annesine eğilip elini öpüyor.'],
      ['cuneyt', 'Telefonda adımı söylediniz. Cesur. Kanaryanızın adını hâlâ söylemediniz ama.', 'k8_sen_cuneyt'],
      ['cuneyt', 'Sabahat Hanım’a selamımı söyleyin. Telefonda annem gibi konuşuyordu. Kırk sekiz dakika. Ben kapattım, o değil.', 'k8_sabahat_nasihat'],
      ['cuneyt', 'Bir teklif. Bodrumda bir kasa var. İçinde bir kese dolusu altın; Saadet Hanım’ın kırkıncı yıl bileziği de dahil. Bu anahtar o kasanın.'],
      ['cuneyt', 'Alın, inin, altınları alın, gidin. Ben de bu düğünden sonra İstanbul’dan giderim. Kimse kimseyi bir daha görmez. Teyzeler altınlarına kavuşur.'],
      [N, 'Gümüş anahtar masanın ortasında, kadehin yanında duruyor. Cüneyt Bey sana bakıyor; yüzünde sabırlı, kibar bir gülümseme.']],
      ipucu: 'Bu anahtar altınları getirebilir. Ama bir anlaşmanın karşılığı hep bir şey kaybetmektir.',
      choices: [
        { t: 'Anahtarı al. “Altınlar. Gerisi umurumda değil.”', to: 'i1c', set: 'k9_masa_anlasma', guven: { sabahat: +1, rustem: -2 },
          buyuk: 'Savcı Bey’in anahtarını aldın, onunla anlaştın.' },
        { t: 'Anahtarı alma. Gülümse: “Biraz daha konuşalım Cüneyt Bey. Annenizi anlatın.”', to: 'i1c', set: 'k9_masa_oyala', adim: 'c9_sahne.masa', guven: { rustem: +2 },
          buyuk: 'Savcı Bey’i masada oyaladın.' },
        { t: 'Telefonunu masaya koy, kayıt ekranı açık: “Şimdi kayıt altındayız, Cüneyt Bey.”', to: 'i1c', set: 'k9_masa_kayit', guven: { rustem: +1, kuzey: +1 },
          buyuk: 'Savcı Bey’e kendi cümlesiyle “kayıt altındayız” dedin.' }] },

    i1c: { set: 'gazino', mood: 'gece', on: ['cuneyt'], lines: [
      [N, 'Anahtarı alıyorsun; soğuk. Cüneyt Bey gülümsüyor. “Doğru karar” diyor. “Serkan da doğru kararlar verir.” Kalkıp kalabalığa karışıyor.', 'k9_masa_anlasma'],
      [N, 'Cüneyt Bey bir an şaşırıyor, sonra anlatıyor: annesi Fatih’te bir terziydi, on yıl önce bir telefonla bütün birikimini verdi, bir yıl sonra öldü. “Kimse bulmadı” diyor.', 'k9_masa_oyala'],
      ['cuneyt', 'Ben de buldum. Herkesi buldum. Herkesin annesini.', 'k9_masa_oyala'],
      [N, 'Cüneyt Bey telefonuna bakıyor, sonra sana. Bir an sesi titriyor. “Kibar bir cümleydi” diyor. “Benimdi.” Telefonu itmeden kalkıp sahnenin arkasına yürüyor.', 'k9_masa_kayit'],
      [N, 'Saat dokuz. Orkestra takı töreni için davul çalıyor. Kuzey salonun köşesinde, şalterin kumandası elinde, sana bakıyor.']],
      next: 'i2' },

    i2: { set: 'gazino', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Takı töreni başlıyor. Sahnede gelin ve damat; önlerinde bir kuyruk, herkesin elinde bir çeyrek, bir bilezik. Cüneyt Bey kuyruğun arkasından sahnenin yanındaki kapıya süzülüyor.'],
      [N, 'Kapının arkası bodrum merdiveni. Kuzey kulaklığında: “Söndüreyim mi? Bir saniye karanlık olur, kimse bir şey görmez, ama gelin de görmez.”'],
      [N, 'Gelin boynuna takılan bir çeyreğe bakıp gülüyor. Annesi alkışlıyor.']],
      ipucu: 'Bir saniyelik karanlık bir adamı yakalamaya yetebilir. Ama bir gelinin gecesinden bir saniye çalar.',
      choices: [
        { t: '“Söndür Kuzey. Bir saniye. Sonra gelin için en güzel ışığı yak.”', to: 'i2b', set: 'isik_kuzey', guven: { kuzey: +2 } },
        { t: '“Dokunma. Bu gelinin gecesi. Biz aşağı inelim.”', to: 'i2b', set: 'isik_yok', guven: { sabahat: +1, duru: +1 } }] },

    i2b: { set: 'gazino', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Kuzey şalteri indiriyor. Karanlık. Yüz yirmi kişi aynı anda “aaa” diyor, bir çocuk çığlık atıyor. Bir saniye sonra Kuzey bütün spotları gelinin üstüne çeviriyor; salon alkışlıyor.', 'isik_kuzey'],
      [N, 'Işıklar yanmaya devam ediyor. Gelin gülüyor, halay başlıyor. Duru teyzelerin masasından kalkıp yanına geliyor.', 'isik_yok'],
      ['duru', 'Kanarya. Kanarya diyorum. Aşağı indi, elinde bir çanta.'],
      [N, 'Sahnenin yanındaki kapı aralık kalmış. Arkasından beton bir merdiven aşağı iniyor.']],
      next: 'i2c' },

    i2c: { set: 'mahzen', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Bodrum merdiveni dar ve beton; bir floresan yanıp sönüyor. Aşağıdan et dolaplarının uğultusu ve bir kasanın kapağının gıcırtısı geliyor.'],
      [N, 'Rüstem arka sokakta; buraya gelmesi otuz saniye sürer. Kuzey arkanda, sağlam koluyla korkuluğu tutuyor. Duru kapıda.'],
      [N, 'Cebinde Cüneyt Bey’in gümüş anahtarı var.', 'k9_masa_anlasma'],
      [N, 'Otuz saniye. Ya da şimdi.']],
      ipucu: 'Bodruma nasıl indiğin, Savcı Bey’in son sözünü kime söyleyeceğini belirler.',
      choices: [
        { t: 'Önden sen in. Sesini tanıyor; konuşturursun.', to: 'i3', set: 'k9_bodrum_sen', adim: 'c9_sahne.bodrum', guven: { rustem: -1, kuzey: +1 },
          buyuk: 'Bodruma önden sen indin.' },
        { t: 'Kuzey’le birlikte in. Duru kapıyı tutsun.', to: 'i3', set: 'k9_bodrum_kuzey', adim: 'c9_sahne.bodrum', guven: { kuzey: +1, duru: +1 },
          buyuk: 'Bodruma Kuzey’le birlikte indin.' },
        { t: 'Bekle. Otuz saniye. Rüstem’i.', to: 'i3', set: 'k9_bodrum_bekle', adim: 'c9_sahne.bodrum', guven: { rustem: +2 },
          buyuk: 'Bodrumun kapısında Rüstem’i bekledin.' }] },

    i3: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'tayfun'], lines: [
      [N, 'Önden iniyorsun; her basamakta kendi ayak sesin. Cüneyt Bey kasanın önünde, siyah bir çantayı dolduruyor. Seni görünce durup gülümsüyor.', 'k9_bodrum_sen'],
      ['cuneyt', 'Siz. Tabii ki siz. Kanaryanızın adı ne, söyleyin artık.', 'k9_bodrum_sen'],
      [N, 'Kuzey’le birlikte iniyorsunuz. Kuzey tek koluyla Cüneyt Bey’in çantasını tutuyor. Adam çekiştiriyor, Kuzey bırakmıyor.', 'k9_bodrum_kuzey'],
      [N, 'Otuz saniye. Rüstem merdivenden yanına iniyor, elinde dürüm değil, bir el feneri. Birlikte iniyorsunuz.', 'k9_bodrum_bekle'],
      [N, 'Cüneyt Bey çantayı kapıp arka kapıya koşuyor. Kapının ardında bir motor sesi; beyaz araba bekliyor.'],
      [N, 'Arka kapıyı açınca orada biri duruyor: Tayfun. Kapüşonsuz, iki eli kapının iki yanında.']],
      next: 'i3t' },

    i3t: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'tayfun'], lines: [
      ['tayfun', 'Bu sefer kurye değilim abi. Bu sefer kapıyım.'],
      [N, 'Cüneyt Bey bir adım geri atıyor. Çanta elinden kayıyor, beton zemine düşüyor.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Aferin Tayfun.', y: 1, guven: { tayfun: +1 }, cevap: 'Annem duysun bunu.' }, { t: '(Cüneyt’e bak)', y: 0 }, { t: 'Çekil Tayfun!', y: -1, cevap: 'Çekilmem.' }] }],
      next: 'g9kanit' },

    g9kanit: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'rustem'], lines: [
      [N, 'Rüstem merdivenden iniyor. Cüneyt Bey çantayı yere bırakıp ellerini kaldırıyor, hâlâ kibar. “Ben bir düğün misafiriyim” diyor. “Neyle suçlanıyorum? Bir kanıtınız var mı?”']],
      ipucu: 'Savcı Bey’i bağlayan şey bir müzik ya da bir hikâye değil; onun dokuzuncu katta bastırdığı bir liste ve bir kuryenin kartı.',
      oyun: { tur: 'kanit', kim: 'rustem', soru: 'Cüneyt Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'liste', delil: 'liste', sonuc: 'dogru', tepki: 'Rüstem listeyi açıyor. “Kargoyol, altmış beş yaş üstü. Otuz yedinci satır Sabahat Hanım. Dokuzuncu katta, sizin yazıcınızda.” Cüneyt Bey gözlerini kapatıyor.' },
        { id: 'kart', delil: 'kart', sonuc: 'dogru', tepki: 'Tayfun cebinden kartını çıkarıp gösteriyor. “Her sabah dokuzu çeyrek geçe” diyor. “Asansör dokuz. Sizin kat.” Cüneyt Bey ona bakmıyor.' },
        { id: 'kayit', delil: 'kayit', sonuc: 'dogru', tepki: 'On dört Kasım, senin çağrın. On beş Kasım, ssezer, kırk iki kayıt. Rüstem “Zincirin ilk halkası” diyor.' },
        { id: 'pasta', ad: 'Bir dilim düğün pastası', t: 'Yukarıdan, bir peçetenin içinde.', sonuc: 'komik', tepki: 'Pastayı uzatıyorsun. Cüneyt Bey bir an gerçekten gülüyor. “Kibarsınız” diyor. Rüstem pastayı alıp yiyor.' }] },
      choices: [
        { t: 'Savcı Bey’e kanıtı gösterdin.', to: 'i4', sonuc: 'dogru', set: 'g9_kanit_tamam', adim: 'c9_sahne.kanit', guven: { rustem: +1 } },
        { t: 'Rüstem pastayı yedi.', to: 'i4', sonuc: 'komik', set: 'g9_kanit_pasta' },
        { t: 'Rüstem kelepçeyi kendi taktı.', to: 'i4', set: 'g9_kanit_bos' }] },

    i4: { set: 'mahzen', mood: 'gergin', on: ['rustem', 'cuneyt'], lines: [
      [N, 'Rüstem kelepçeyi takıyor. Sonra eldivenlerini geçirip siyah çantayı açıyor: kese kese altın, bilezikler, yüzükler. Kırk iki teyze, bir çanta.'],
      [N, 'Rüstem çantanın en altından bir bilezik çıkarıyor. İçinde bir yazı: “Saadet’e, kırkıncı yılımızda.”'],
      [N, 'Rüstem cebindeki anahtarı istiyor. Kasayı açıyor; içinde bir kese var. Mor feneri tutunca her çeyreğin kenarında küçük bir “S” beliriyor. Setin sahte altınları.', 'k9_masa_anlasma'],
      ['rustem', 'Sana sahtesini vermiş. Bir aksesuarcıdan almış. Kibar adam anlaşmayı da kibarca yapar.', 'k9_masa_anlasma'],
      [N, 'Mor ışık, Kuzguncuk’taki setin dibinde gördüğün “S” harfi. Aynı aksesuarcı.', 'g5_set_uv'],
      ['rustem', 'Kırk iki. Tamam. Bu gece bitti.']],
      next: 'i4b' },

    i4b: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'rustem'], lines: [
      [N, 'Merdivenin başında Cüneyt Bey bir an duruyor. Kelepçeli, iki polisin arasında. Dönüp sana bakıyor.'],
      ['cuneyt', 'Annem bir terziydi. Sabahat Hanım gibi. Ona da biri telefonda kibar konuşmuştu. Ben yalnızca kibarlığı öğrendim.'],
      ['cuneyt', 'Sizin sesiniz güzel. Telefonda insanlar size inanır. Bir gün bunu düşünün.'],
      [N, 'Polisler onu merdivenden çıkarıyor. Arkasında bir limon kolonyası kokusu kalıyor, sonra o da kayboluyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Düşünmeyeceğim.', y: 1, cevap: 'Düşüneceksiniz.' }, { t: '(sus)', y: 0 }, { t: 'Annenize yazık.', y: 0, cevap: 'Evet. Yazık.' }] }],
      next: 'i4c' },

    i4c: { set: 'mahzen', mood: 'gergin', on: ['kuzey', 'tayfun'], lines: [
      [N, 'Bodrum boşalıyor. Et dolaplarının uğultusu yeniden duyuluyor. Tayfun beton merdivenin bir basamağına oturup ellerini dizlerine koyuyor.'],
      ['tayfun', 'Bitti mi? Yani benim için. Borç bitmedi ama bu bitti mi?'],
      [N, 'Kuzey Tayfun’un yanına oturuyor. Vapurda ona doğru bir adım atmıştı; şimdi omzunu omzuna dayıyor.'],
      ['kuzey', 'Vapurda atladığında ben de atlayacaktım. Sonra bir şey beni tuttu. İyi ki tuttu. Seni bu kapıda görmek için.'],
      [N, 'Tayfun güldüğünde yüzü yirmi üç yaşına dönüyor, belki daha genç. Yukarıdan bir oyun havası iniyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bu bitti, evet.', y: 1, guven: { tayfun: +1 }, cevap: 'Tamam. Tamam.' }, { t: '(yanına otur)', y: 1 }, { t: 'Borç da biter.', y: 0, cevap: 'Annem de öyle diyor.' }] }],
      next: 'i5' },

    i5: { set: 'gazino', on: ['kuzey', 'duru', 'sabahat', 'fusun'], lines: [
      [N, 'Saat on. Yukarıda düğün sürüyor; orkestra bir oyun havası çalıyor. Kimse aşağıda ne olduğunu bilmiyor; bilmeleri de gerekmiyor.'],
      [N, 'Füsun Hanım pistin ortasında halay başı, mendil elinde. Sabahat Teyze bir sandalyeye oturmuş, nefes nefese gülüyor.'],
      ['sabahat', 'Kırk yıl önce bu salonda bir gelinlik diktim. Bu gece bir halay çektim. Çantadan çıkan altınlar bu salona sığar mı?'],
      [N, 'Gelinin annesi Sabahat Teyze’yi görünce koşup boynuna sarılıyor. “Terzim!” diyor. Bütün masa ayağa kalkıyor.', 'taraf_gelin'],
      [N, 'Kuzey yanına gelip ışıkçının yerini işaret ediyor. “Bir şarkı” diyor. “Sonra gidelim.” Duru Füsun Hanım’ın kolundan tutup halaya katılıyor.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sığar teyze.', y: 1, cevap: 'Sığar. Bu salon her şeye sığar.' }, { t: '(halaya katıl)', y: 1 }, { t: 'Yarın sayarız.', y: 0, cevap: 'Yarın. Bu gece halay.' }] }],
      next: 'i6' },

    i6: { set: 'sokak', mood: 'gece', son: true, on: ['kuzey', 'duru', 'rustem'], lines: [
      [N, 'Gece yarısı, Altın Saray’ın önü. Davul zurna susmuş, gelin arabası gitmiş. Kaldırımda bir kutu lokum, bir yığın konfeti.'],
      [N, 'Sabahat Teyze kendi atkısını omuzlarına koyuyor. Mor, örgü. “Üşüme” diyor. “Bu hafta çok üşüdün.”'],
      ['rustem', 'Pazartesi Kargoyol’a savcı geliyor. Serkan Bey ifade verecek. Senin ifaden de lazım. Bir de bir şey daha, ama onu pazartesi söylerim.'],
      [N, 'Rüstem arabasına binerken dönüp sana bakıyor. Gülümsemiyor ama bıyığının altında bir şey kıpırdıyor.'],
      [N, 'Cebinde Cüneyt Bey’in gümüş anahtarı ağırlaşıyor. Bir anlaşmanın da bir hesabı olacak.', 'k9_masa_anlasma']],
      gelecek: 'Pazartesi Kargoyol’da bir savcı var. Rüstem bir şey söyleyecek. Ve bir metrobüs her sabah aynı saatte kalkıyor.' }
  }
};
