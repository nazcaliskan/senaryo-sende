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
      [N, 'Sabahat Teyze’nin siyah takımı tam oturuyor. Duru seni görünce “Gelini gölgede bırakma” diye fısıldıyor.', 'takim_duru'],
      [N, 'Kendi kıyafetinle salonun bir köşesindesin. Kimse sana bakmıyor; Kuzey haklıymış.', 'takim_kendi'],
      [N, 'Salonun dibindeki uzun masada Sabahat Teyze, Füsun Hanım ve on teyze daha oturuyor. Önlerinde telefonlar; Altın Günü Hattı bu gece bir düğünde.', 'rustem_plan_teyze'],
      [N, 'Çantanda bir kurye yeleği var. Rüstem’in planı: bodrumdaki teslimde kurye sen olacaksın.', 'rustem_plan_sen'],
      ['kuzey', 'Şalter bodrumda, mutfağın arkasında. Takı töreni dokuzda. Rüstem arka sokakta. Masa on dört şurada, sahnenin yanında.'],
      ['duru', 'Ben teyzelerin masasındayım. Bir şey olursa kanarya diyeceğim. Kanarya, kaç demek.']],
      next: 'i0b' },

    i0b: { set: 'gazino', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Kapıda düğün fotoğrafçısı seni yakalıyor. “Damat tarafı mı, gelin tarafı mı? Fark etmez, gülümseyin!” Flaş patlıyor.'],
      [N, 'Fotoğrafçı seni gelinin kuzenleriyle yan yana dizmeye çalışıyor. Kuzey arkada, kolunu ceketinin içine saklamış, gülmemek için dudağını ısırıyor.'],
      [N, 'Salonun öbür ucunda masa on dört hâlâ boş. Fotoğraf bir iz; yarın biri bu fotoğrafa bakabilir.'],
      [N, 'Fotoğrafçının yardımcısı bir sonraki grubu çağırıyor. Flaşın beyazı gözünün önünde bir süre daha kalıyor.']],
      ipucu: 'Bir düğün fotoğrafı her şeyi kaydeder. Ne yaptığın, bu gecenin hangi karede kalacağını değiştirir.',
      choices: [
        { t: 'Poz ver. Kuzenlerin arasında, kocaman gülümse.', to: 'i0c', set: 'c9_foto_poz' },
        { t: 'Kuzey’in arkasına geç. “Ben ışıkçının asistanıyım.”', to: 'i0c', set: 'c9_foto_isikci' },
        { t: 'Fotoğrafçıya masa on dördü göster: “Şu masayı çekin, akşam boyunca.”', to: 'i0c', set: 'c9_foto_masa' }] },

    i0c: { set: 'gazino', mood: 'gece', on: ['duru'], lines: [
      [N, 'Fotoğrafçı seni kuzenlerin ortasına yerleştirip üç kare çekiyor. Birinde gözlerin kapalı; fotoğrafçı “O da güzel” diyor.', 'c9_foto_poz'],
      [N, 'Fotoğrafçı Kuzey’le seni “ışık ekibi” diye bir kenara yazıyor. Kuzey sana bir spot uzatıyor, kimse sorgulamıyor.', 'c9_foto_isikci'],
      [N, 'Fotoğrafçı omuz silkip masa on dörde objektifini çeviriyor. “Akşam boyunca” diye tekrarlıyor; parasını gelinin annesinden alacak.', 'c9_foto_masa'],
      [N, 'Masa on dörde oturuyorsun. Masada henüz kimse yok, yalnızca bir kart ve bir kadeh. Sonra altmışlarında bir kadın gelip karşına oturuyor: kocaman bir topuz, pullu bir elbise.'],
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
      next: 'i0e' },

    i0e: { set: 'gazino', mood: 'gece', lines: [
      [N, 'Masanın altından küçük bir çocuk çıkıyor; papyonu yana kaymış, gözleri dolu. Gelinin yeğeni. Avucunu açıp gösteriyor: boş.'],
      [N, '“Yüzük kutusu bendeydi” diyor, fısıldayarak. “Kutu burada ama yüzük düştü. Annem beni öldürür.” Halının desenleri kırmızı ve altın; bir yüzük orada kaybolur.'],
      [N, 'Sahnede sunucu mikrofona üfleyip “Birazdan yüzük töreni” diyor.'],
      [N, 'Çocuğun annesi masaların arasından bakınıyor. Çocuk sana sokulup sesini kısıyor: “Söyleme.”'],
      [N, 'Orkestra yüzük töreninin müziğini başlatıyor; dört nota, sonra bir keman. Çocuk yutkunuyor.']],
      ipucu: 'Bir çocuk, bir halı, bir yüzük. Ne yaptığın, birazdan sahnede neyin olacağını değiştirir.',
      choices: [
        { t: 'Dizlerinin üstüne çök, halıyı elinle tara.', to: 'g9sohbet', set: 'c9_yuzuk_sen' },
        { t: 'Kuzey’e işaret et: “Bir spot. Yere. Şimdi.”', to: 'g9sohbet', set: 'c9_yuzuk_isik' },
        { t: 'Çocuğu teyzelerin masasına götür. “Bu teyzeler kırk yıldır yüzük arar.”', to: 'g9sohbet', set: 'c9_yuzuk_teyze' }] },

    g9sohbet: { set: 'gazino', mood: 'disko', lines: [
      [N, 'Yüzük masa ayağının dibinde, halının bir ilmeğine takılmış. Çocuk onu kapıp koşuyor; arkasından dönüp sana el sallıyor.', 'c9_yuzuk_sen'],
      [N, 'Kuzey’in spotu bir anda halıya düşüyor; yüzük ışıkta bir yıldız gibi parlıyor. Bütün masa “Oooo” diyor, çocuk utanarak gülüyor.', 'c9_yuzuk_isik'],
      [N, 'Füsun Hanım gözlüğünü takıp masanın altına eğiliyor ve on saniyede yüzüğü buluyor. “Menekşe saksısında küpe bulan kadınım ben” diyor.', 'c9_yuzuk_teyze'],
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
      next: 'i1d' },

    i1d: { set: 'gazino', mood: 'gece', lines: [
      [N, 'Gelinin annesi koşarak masaya geliyor; pullu elbisesi her adımda şıngırdıyor. Takı tepsisini taşıyacak yeğeni ortadan kaybolmuş.'],
      [N, '“Siz tutar mısınız?” diyor, tepsiyi kucağına bırakmadan. “Sahnede, gelinin yanında. İki dakika. Kimse bir şey sormaz.”'],
      [N, 'Sahnenin yanındaki kapı, bodrum merdiveninin kapısı. Tepsiyle sahnede durursan o kapı tam önünde olacak.'],
      [N, 'Tepside kırmızı kurdeleli çeyrekler, bir de boş bir bilezik kutusu. Kutunun içinde yalnızca bir pamuk var.']],
      ipucu: 'Bir tepsi seni sahneye çıkarır; sahne her şeyi görür. Ne yaptığın, takı töreninde nerede duracağını değiştirir.',
      choices: [
        { t: 'Tepsiyi al, sahneye çık.', to: 'i2', set: 'c9_tepsi_sen' },
        { t: '“Duru tutsun. Benim elim titrer.”', to: 'i2', set: 'c9_tepsi_duru' },
        { t: '“Kusura bakmayın, ben masadan kalkamam. Misafirim bekliyor.” Masa on dördü göster.', to: 'i2', set: 'c9_tepsi_yok' }] },

    i2: { set: 'gazino', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Tepsi elinde, sahnenin kenarındasın. Takı kuyruğu önünden akıyor; bodrumun kapısı iki adım ötede.', 'c9_tepsi_sen'],
      [N, 'Duru tepsiyle sahnede, Sabahat Teyze’nin sesiyle gelinle şakalaşıyor. Gözü bir an bile kapıdan ayrılmıyor.', 'c9_tepsi_duru'],
      [N, 'Takı töreni başlıyor. Sahnede gelin ve damat; önlerinde bir kuyruk, herkesin elinde bir çeyrek, bir bilezik. Cüneyt Bey kuyruğun arkasından sahnenin yanındaki kapıya süzülüyor.'],
      [N, 'Kapının arkası bodrum merdiveni. Kuzey kulaklığında: “Söndüreyim mi? Bir saniye karanlık olur, kimse bir şey görmez, ama gelin de görmez.”'],
      [N, 'Gelin boynuna takılan bir çeyreğe bakıp gülüyor. Annesi alkışlıyor.']],
      ipucu: 'Bir saniyelik karanlık bir adamı yakalamaya yetebilir. Ama bir gelinin gecesinden bir saniye çalar.',
      choices: [
        { t: '“Söndür Kuzey. Bir saniye. Sonra gelin için en güzel ışığı yak.”', to: 'i2b', set: 'isik_kuzey', guven: { kuzey: +2 } },
        { t: '“Dokunma. Bu gelinin gecesi. Biz aşağı inelim.”', to: 'i2b', set: 'isik_yok', guven: { sabahat: +1, duru: +1 } }] },

    i2b: { set: 'gazino', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Kuzey şalteri indiriyor. Karanlık. Bütün salon aynı anda “aaa” diyor, bir çocuk çığlık atıyor. Bir saniye sonra Kuzey bütün spotları gelinin üstüne çeviriyor; salon alkışlıyor.', 'isik_kuzey'],
      [N, 'Işıklar yanmaya devam ediyor. Gelin gülüyor, halay başlıyor. Duru teyzelerin masasından kalkıp yanına geliyor.', 'isik_yok'],
      ['duru', 'Kanarya. Kanarya diyorum. Aşağı indi, elinde bir çanta.'],
      [N, 'Sahnenin yanındaki kapı aralık kalmış. Arkasından beton bir merdiven aşağı iniyor.']],
      next: 'i2e' },

    i2e: { set: 'gazino', mood: 'gergin', on: ['duru'], lines: [
      [N, 'Kapının önünde önlüklü, iri bir aşçı duruyor; elinde bir tepsi sarma. Kapıyı gövdesiyle kapatmış.'],
      [N, '“Mutfağa misafir giremez” diyor. “Bodrum zaten kapalı. Patron öyle dedi.”'],
      [N, 'Merdivenin dibinden bir kasa kapağının gıcırtısı geliyor. Duru arkanda, kulağına eğiliyor: “Otuz saniye.”'],
      [N, 'Kuzey ışık kumandasını cebine koyup arkana geçiyor. Alçılı kolu ceketinin içinde, sağlam eli kapının kenarında.'],
      [N, 'Aşçının tepsisindeki sarmalardan biri yere düşüyor. Kimse eğilip almıyor.'],
      [N, 'Arkadan, salondan, takı töreninin alkışı geliyor; sunucu bir isim daha okuyor.']],
      ipucu: 'Bir aşçı, bir tepsi, bir kapı. Nasıl geçtiğin, aşağıda kimin seni duyacağını değiştirir.',
      choices: [
        { t: '“Işık ekibindenim. Şalter aşağıda, takı töreni karanlıkta kalacak.”', to: 'i2c', set: 'c9_asci_isik' },
        { t: 'Duru’ya bak. Gelinin annesinin sesi lazım.', to: 'i2c', set: 'c9_asci_duru' },
        { t: 'Tepsiden bir sarma al, ye. “Elinize sağlık.” Aşçı gülerken yanından geç.', to: 'i2c', set: 'c9_asci_sarma' }] },

    i2c: { set: 'mahzen', mood: 'gergin', on: ['kuzey', 'duru'], lines: [
      [N, 'Bodrum merdiveni dar ve beton; bir floresan yanıp sönüyor. Aşağıdan et dolaplarının uğultusu ve bir kasanın kapağının gıcırtısı geliyor.'],
      [N, 'Aşçı “Şalter” kelimesini duyunca kenara çekilmişti; kimse bir düğünü karanlıkta bırakmak istemez.', 'c9_asci_isik'],
      [N, 'Duru gelinin annesinin sesiyle “Bırak geçsinler, Yaşar!” demişti. Aşçı tepsiyi düşürmemek için iki adım geri sıçramıştı.', 'c9_asci_duru'],
      [N, 'Sarmanın tadı hâlâ ağzında. Aşçı arkandan “Bir tane daha al, aç kalma” diye sesleniyor.', 'c9_asci_sarma'],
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
      [N, 'Otuz saniye sonra Rüstem yanında; elinde dürüm değil, bir el feneri. Birlikte iniyorsunuz.', 'k9_bodrum_bekle'],
      [N, 'Cüneyt Bey çantayı kapıp arka kapıya koşuyor. Kapının ardında bir motor sesi; beyaz araba bekliyor.'],
      [N, 'Arka kapıyı açınca orada biri duruyor: Tayfun. Kapüşonsuz, iki eli kapının iki yanında.']],
      next: 'i3t' },

    i3t: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'tayfun'], lines: [
      ['tayfun', 'Bu sefer kurye değilim abi. Bu sefer kapıyım.'],
      [N, 'Cüneyt Bey bir adım geri atıyor. Çanta elinden kayıyor, beton zemine düşüyor.']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Aferin Tayfun.', y: 1, guven: { tayfun: +1 }, cevap: 'Annem duysun bunu.' }, { t: '(Cüneyt’e bak)', y: 0 }, { t: 'Çekil Tayfun!', y: -1, cevap: 'Çekilmem.' }] }],
      next: 'g9kanit' },

    g9kanit: { set: 'mahzen', mood: 'gergin', on: ['cuneyt', 'rustem'], lines: [
      [N, 'Rüstem el fenerini Cüneyt Bey’in yüzüne tutuyor. Cüneyt Bey çantayı yere bırakıp ellerini kaldırıyor, hâlâ kibar. “Ben bir düğün misafiriyim” diyor. “Neyle suçlanıyorum? Bir kanıtınız var mı?”']],
      ipucu: 'Savcı Bey’i bağlayan şey bir müzik ya da bir hikâye değil; onun dokuzuncu katta bastırdığı bir liste ve bir kuryenin kartı.',
      oyun: { tur: 'kanit', kim: 'rustem', soru: 'Cüneyt Bey’e ne gösteriyorsun?', esyalar: [
        { id: 'liste', delil: 'liste', sonuc: 'dogru', tepki: 'Rüstem listeyi açıyor. “Kargoyol, altmış beş yaş üstü. Otuz yedinci satır Sabahat Hanım. Dokuzuncu katta, sizin yazıcınızda.” Cüneyt Bey gözlerini kapatıyor.' },
        { id: 'kart', delil: 'kart', sonuc: 'dogru', tepki: 'Rüstem kartın dolum dökümünü gösteriyor. “Her sabah dokuzu çeyrek geçe” diyor. “Asansör dokuz. Sizin kat.” Tayfun başını önüne eğiyor; Cüneyt Bey ona bakmıyor.' },
        { id: 'kayit', delil: 'kayit', sonuc: 'dogru', tepki: 'On dört Kasım, senin çağrın. On beş Kasım, ssezer, kırk iki kayıt. Rüstem “Zincirin ilk halkası” diyor.' },
        { id: 'pasta', ad: 'Bir dilim düğün pastası', t: 'Yukarıdan, bir peçetenin içinde.', sonuc: 'komik', tepki: 'Pastayı uzatıyorsun. Cüneyt Bey bir an gerçekten gülüyor. “Kibarsınız” diyor. Rüstem pastayı alıp yiyor.' }] },
      choices: [
        { t: 'Savcı Bey’e kanıtı gösterdin.', to: 'i4', sonuc: 'dogru', set: 'g9_kanit_tamam', adim: 'c9_sahne.kanit', guven: { rustem: +1 } },
        { t: 'Rüstem pastayı yedi.', to: 'i4', sonuc: 'komik', set: 'g9_kanit_pasta' },
        { t: 'Rüstem kelepçeyi kendi taktı.', to: 'i4', set: 'g9_kanit_bos' }] },

    i4: { set: 'mahzen', mood: 'gergin', on: ['rustem', 'cuneyt'], lines: [
      [N, 'Rüstem kelepçeyi takıyor. Sonra eldivenlerini geçirip siyah çantayı açıyor: kese kese altın, bilezikler, yüzükler. Kırk iki teyze, bir çanta.'],
      [N, 'Rüstem çantanın en altından bir bilezik çıkarıyor. İçinde bir yazı: “Saadet’e, kırkıncı yılımızda.”'],
      [N, 'Rüstem senden anahtarı istiyor. Kasayı açıyor; içinde bir kese var. Mor feneri tutunca her çeyreğin kenarında küçük bir “S” beliriyor. Setin sahte altınları.', 'k9_masa_anlasma'],
      ['rustem', 'Sana sahtesini vermiş. Bir aksesuarcıdan almış. Kibar adam anlaşmayı da kibarca yapar.', 'k9_masa_anlasma'],
      [N, 'Kuzguncuk’taki setin dibinde mor ışıkta bir “S” görmüştün. Rüstem’e söylüyorsun; Rüstem “Aksesuarcıyı da bulacağız” diye not alıyor.', 'g5_set_uv'],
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
      [N, 'Kuzey Tayfun’un yanına oturuyor. Vapurda ona doğru bir adım atmıştı; şimdi omzunu Tayfun’unkine dayıyor.'],
      ['kuzey', 'Vapurda atladığında ben de atlayacaktım. Sonra bir şey beni tuttu. İyi ki tuttu. Seni bu kapıda görmek için.'],
      [N, 'Tayfun güldüğünde yüzü yirmi üç yaşına dönüyor, belki daha genç. Yukarıdan bir oyun havası iniyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Bu bitti, evet.', y: 1, guven: { tayfun: +1 }, cevap: 'Tamam. Tamam.' }, { t: '(yanına otur)', y: 1 }, { t: 'Borç da biter.', y: 0, cevap: 'Annem de öyle diyor.' }] }],
      next: 'i4d' },

    i4d: { set: 'mahzen', mood: 'gergin', on: ['rustem', 'tayfun'], lines: [
      [N, 'Rüstem Saadet Hanım’ın bileziğini bir delil poşetine koymadan önce avucunda tartıyor. “Bu bir dosya” diyor. “Ama bir de bir kadının kırk yılı.”'],
      ['rustem', 'Kanuna göre delil. Bir hafta sonra sahibine gider. Ama bu gece yukarıda o kadın halay çekiyor.'],
      [N, 'Tayfun merdivenden bileziğe bakıyor. Vapurda içindeki yazıyı okuyan oydu.'],
      [N, 'Yukarıdan davul sesi iniyor; birisi halaya başlamış. Bileziğin sahibi şu an o halkanın içinde.']],
      ipucu: 'Bir bilezik bir dosyaya da girebilir, bir bileğe de. Ne yaptığın, bu gecenin nasıl hatırlanacağını değiştirir.',
      choices: [
        { t: '“Bir fotoğrafını çekin, bu gece Saadet Hanım’a verelim. Tutanağa ben imza atarım.”', to: 'i5', set: 'c9_bilezik_saadet' },
        { t: '“Kanun neyse o. Bir hafta beklesin. Ama Saadet Hanım’a bu gece söyleyin, bulundu deyin.”', to: 'i5', set: 'c9_bilezik_kanun' },
        { t: 'Tayfun’a bak: “Sen ver. Okuduğun yazının sahibine.”', to: 'i5', set: 'c9_bilezik_tayfun' }] },

    i5: { set: 'gazino', on: ['kuzey', 'duru', 'sabahat', 'fusun'], lines: [
      [N, 'Saat on. Yukarıda düğün sürüyor; orkestra bir oyun havası çalıyor. Kimse aşağıda ne olduğunu bilmiyor; bilmeleri de gerekmiyor.'],
      [N, 'Füsun Hanım pistin ortasında halay başı, mendil elinde. Sabahat Teyze bir sandalyeye oturmuş, nefes nefese gülüyor.'],
      ['sabahat', 'Kırk yıl önce bu salonda benim diktiğim bir gelinlik dönüyordu. Bu gece ben döndüm, halayda. Çantadan çıkan altınlar bu salona sığar mı?'],
      [N, 'Gelinin annesi Sabahat Teyze’yi görünce koşup boynuna sarılıyor. “Terzim!” diyor. Bütün masa ayağa kalkıyor.', 'taraf_gelin'],
      [N, 'Kuzey yanına gelip ışıkçının yerini işaret ediyor. “Bir şarkı” diyor. “Sonra gidelim.” Duru Füsun Hanım’ın kolundan tutup halaya katılıyor.'],
      [N, 'Saadet Hanım halayın ortasında bileğini havaya kaldırıyor. Kırkıncı yıl bileziği bileğinde; Rüstem bir fotoğrafını çekip tutanağa iliştirmiş.', 'c9_bilezik_saadet'],
      [N, 'Tayfun yukarı çıkıp Saadet Hanım’ın önünde duruyor, bileziği iki eliyle uzatıyor. “İçindeki yazıyı okudum” diyor. “Özür dilerim.” Saadet Hanım onu yanağından öpüyor.', 'c9_bilezik_tayfun'],
      [N, 'Rüstem Saadet Hanım’a bileziğin poşetteki fotoğrafını gösteriyor. “Bir hafta” diyor. Saadet Hanım “Kırk yıl bekledim, bir hafta beklerim” diyor.', 'c9_bilezik_kanun']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Sığar teyze.', y: 1, cevap: 'Sığar. Bu salon her şeye sığar.' }, { t: '(halaya katıl)', y: 1 }, { t: 'Yarın sayarız.', y: 0, cevap: 'Yarın. Bu gece halay.' }] }],
      next: 'i5b' },

    i5b: { set: 'gazino', mood: 'disko', on: ['kuzey', 'duru', 'fusun'], lines: [
      [N, 'Orkestra bir oyun havasından yavaş bir şarkıya geçiyor. Halay dağılıyor; pistte çiftler kalıyor.'],
      [N, 'Füsun Hanım mendilini sana uzatıyor: “Halay başı ol, bir tur daha.” Kuzey ışıkçının yanından iniyor, ceketini düzeltiyor. Duru elinde iki bardak limonata, sana bakıyor.'],
      [N, 'Avizenin ışığı Kuzey’in kurduğu spotla karışıyor. Bütün salon yarı karanlık, yarı altın.'],
      [N, 'Sabahat Teyze sandalyesinden sana bakıp gülümsüyor; seçimini bekler gibi değil, görmüş gibi.']],
      ipucu: 'Gece bitmek üzere. Kiminle bir şarkı geçirdiğin, yarın sabah kimin aklında kalacağını değiştirir.',
      choices: [
        { t: 'Füsun Hanım’ın mendilini al, halayı yeniden başlat.', to: 'i6', set: 'c9_son_halay' },
        { t: 'Kuzey’e elini uzat. Yavaş şarkı.', to: 'i6', set: 'c9_son_kuzey' },
        { t: 'Duru’nun limonatasını al, pistin kenarında onunla otur.', to: 'i6', set: 'c9_son_duru' }] },

    i6: { set: 'sokak', mood: 'gece', son: true, on: ['kuzey', 'duru', 'rustem'], lines: [
      [N, 'Son şarkıda Füsun Hanım’la halayın başındaydın; mendil havadaydı. Davulcu temposunu senin için artırmıştı.', 'c9_son_halay'],
      [N, 'Son şarkıda Kuzey’in sağlam eli belindeydi, alçılı kolu omzunda. Spotu kimse tutmuyordu; ilk kez ikiniz de gölgedeydiniz.', 'c9_son_kuzey'],
      [N, 'Son şarkıda Duru pistin kenarında omzunu seninkine dayamıştı. “Bugün kendi sesimle konuştum” demişti. “Bir kere bile Derya olmadım.”', 'c9_son_duru'],
      [N, 'Gece yarısı, Altın Saray’ın önü. Davul zurna susmuş, gelin arabası gitmiş. Kaldırımda bir kutu lokum, bir yığın konfeti.'],
      [N, 'Sabahat Teyze kendi atkısını omuzlarına koyuyor. Mor, örgü. “Üşüme” diyor. “Bu hafta çok üşüdün.”'],
      ['rustem', 'Pazartesi Kargoyol’a savcı geliyor. Serkan Bey ifade verecek. Senin ifaden de lazım. Bir de bir şey daha, ama onu pazartesi söylerim.'],
      [N, 'Rüstem arabasına binerken dönüp sana bakıyor. Gülümsemiyor ama bıyığının altında bir şey kıpırdıyor.'],
      [N, 'Cebinde Cüneyt Bey’in gümüş anahtarı ağırlaşıyor. Bir anlaşmanın da bir hesabı olacak.', 'k9_masa_anlasma'],
      [N, 'Telefonuna düğün fotoğrafçısından bir mesaj: “Masa on dört, akşam boyunca. Kırk iki kare.” Rüstem’e iletiyorsun.', 'c9_foto_masa'],
      [N, 'Telefonuna düğün fotoğrafçısından bir kare geliyor: kuzenlerin ortasında sen, gözlerin kapalı. Altına “Damat tarafı” yazmış.', 'c9_foto_poz'],
      [N, 'Takı töreninin videosu gelinin annesinin telefonunda: tepsi senin elinde, arkanda aralık bir kapı. Kimse kapıya bakmıyor.', 'c9_tepsi_sen'],
      [N, 'Gelinin annesi kaldırımda Duru’ya sarılıyor. “Tepsiyi en güzel sen tuttun kızım” diyor. Duru “Sağ olun” diyor, bu sefer kendi sesiyle.', 'c9_tepsi_duru'],
      [N, 'Gelinin yeğeni annesinin elinden tutmuş, uyuyakalmak üzere. Geçerken sana yüzüğü gösterir gibi parmağını kaldırıyor.', 'c9_yuzuk_sen'],
      [N, 'Füsun Hanım kaldırımda herkese yüzüğü nasıl bulduğunu üçüncü kez anlatıyor. Her seferinde menekşe saksısı biraz daha büyüyor.', 'c9_yuzuk_teyze'],
      [N, 'Kuzey spot kumandasını aşçıya geri veriyor. “Bu gece bir yüzük buldum, bir adam yakaladım” diyor. “Işıkçı için fena değil.”', 'c9_yuzuk_isik'],
      [N, 'Aşçı kapıda bir paket sarma tutuşturuyor eline. “Aç kalmayın” diyor. “Düğünden aç çıkılmaz.”', 'c9_asci_sarma']],
      gelecek: 'Pazartesi Kargoyol’da bir savcı var. Rüstem bir şey söyleyecek. Ve bir metrobüs her sabah aynı saatte kalkıyor.' }
  }
};
