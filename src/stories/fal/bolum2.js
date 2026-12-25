import { N } from '../_ortak.js';

// Telve Yalan Söylemez · Bölüm 2: "Bedeli Olan Dilek"
// 2026-12 yeniden yazım. Kanon ve karar omurgası: docs/FAL_KANON.md
// Bankta "hayır"sız bir cevap; gece anneannenin itirafı (1974: "Nermin hiç gitmesin", bedeli "özür"); okulda Defne'nin ikiz
// fincanı ve seçme sonuçları; Ece için ikinci dilek ya da dileksiz bir gece; cuma genel prova, ışıklar yarım saniye söner;
// gece Nermin'in kapısı. Bitiş: kese boş, cezve yok.
// Mekânlar: bahce (okul bahçesi, Nermin'in bahçesi), oda (ev), gazino (konferans salonu, kulis), sokak (yokuş).
// Okunan önceki bayraklar: k1_ece_anlat / k1_ece_sakla, k1_dilek_*, foto_sende.
// Büyük kararlar:
//   k2_anne_saril / k2_anne_kiz      anneannenin itirafına cevabın (b2b)
//   k2_ece_dile / k2_ece_dileme      Ece için ikinci dilek: bedeli "Ece" kelimesi (b4)
// Küçük bayraklar: olmaz / nermin_sozu; prova_ece / prova_defne (bu bölümde okunur).
// Mini oyunlar: f2grup ekip grubu (sohbet) · f2ara kulis (ara) · b5 süreli karar.

export const cast = {
  nermin: { ad: 'Nermin Hanım', renk: 0x3d5a6b, sac: 0xe0dcd6, ek: ['topuz', 'baston'] },
  hoca: { ad: 'Nurhan Hoca', renk: 0x6b6f5a, sac: 0x4a3a2a, ek: ['ceket', 'topuz'] }
};

export const bolum2 = {
  start: 'f2soguk',
  onceki: [
    ['On altı yaşına girdin. Anneannen sana bakır bir cezve verdi: içinde pişen kahvenin falı gerçek olur.'],
    ['Ece’ye cezveyi anlattın. Fincana birlikte eğildiniz.', 'k1_ece_anlat'],
    ['Cezveyi Ece’den sakladın.', 'k1_ece_sakla'],
    ['İlk dileğinle sınavın bütün cevaplarını istedin.', 'k1_dilek_sinav'],
    ['İlk dileğinle Ece’nin sesini dünyanın en güzel sesi yaptın.', 'k1_dilek_ses'],
    ['İlk dileğinde kelimelerini tarttın: yalnızca kendi kâğıdın.', 'k1_dilek_dikkatli'],
    ['Kaan cezveyi istedi. “Hayır” demek istedin. Kelime gelmedi.']],
  gorevler: [
    { id: 'f2_bedel', ad: 'Bedelin peşinde', alt: '“Hayır” kelimen gitti. Neyi kaybettiğini ve neden kaybettiğini öğren.',
      adimlar: [{ id: 'olmaz', ad: 'Hayır demeden hayır de' }, { id: 'anne', ad: 'Anneannenin sırrını dinle' }, { id: 'grup', ad: 'Ekip grubunda yazış' },
        { id: 'kulis', ad: 'Kuliste Defne’nin izini sür' }],
      gerek: 3,
      odul: { guven: { kaan: +1 }, not: 'Kaan sana daha çok güveniyor · ipucu: ikiz fincanın biri ne duyarsa öteki de duyar.' } }],
  nodes: {
    f2soguk: { set: 'oda', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısı. Masada kadife kese, ağzı açık.'],
      [N, 'Elini içine sokuyorsun. Fincan yerinde. Cezvenin yuvası boş.'],
      [N, 'Pencerenin pervazında bordo bir iplik parlıyor.']],
      next: 'b1' },

    b1: { set: 'bahce', mood: 'gece', bolum: 'Bölüm 2 · Bedeli Olan Dilek', on: ['kaan'], soru: 'Hayır demeden nasıl hayır diyeceksin?', lines: [
      [N, 'Çınarın altında Kaan hâlâ cevap bekliyor. Ağzında “hayır”ın yerinde bir boşluk var.'],
      ['kaan', 'Bir şey söyleyecek misin?'],
      [N, 'Başka bir kelime arıyorsun. Bulduğun ilk kelimeyi tutup bırakmıyorsun.']],
      ipucu: 'Bir kelime gitti ama dilin hâlâ senin. Başka bir yoldan söyleyebilirsin.',
      choices: [
        { t: '“Olmaz.”', to: 'b1b', set: 'olmaz', adim: 'f2_bedel.olmaz', guven: { anne: +1 } },
        { t: '“Önce babaannenle konuşmak istiyorum.”', to: 'b1b', set: 'nermin_sozu', adim: 'f2_bedel.olmaz', guven: { kaan: +1 } },
        { t: 'Bir şey deme. Keseyi çantana koy, fermuarı çek.', to: 'b1b', guven: { kaan: -1 } }] },

    b1b: { set: 'bahce', mood: 'gece', on: ['kaan'], lines: [
      ['kaan', 'Olmaz. Tamam. Olmaz da bir cevap.', 'olmaz'],
      ['kaan', 'Babaannem kimseyle konuşmaz. Ama seninle konuşur. Bunu biliyorum.', 'nermin_sozu'],
      [N, 'Kaan fermuarın sesine bakıyor, sonra sana. Başını sallıyor.', '!olmaz'],
      [N, 'Kaan kalkıyor. Bir an duruyor, sonra boncuğunu saat yönünde çeviriyor.'],
      ['kaan', 'Hayır diyemedin, değil mi? Telve aldı. İlk dilekte hep en çok söylediğin kelimeyi alır.'],
      ['kaan', 'Ben istemem zaten. Sorduğum için kusura bakma. İyi geceler, {ad}.'],
      [N, 'Yürüyüp gidiyor. Kapının önünde bir kere dönüyor, sonra yokuşa sapıyor.'],
      [N, 'Çınarın dibinde Kaan’ın oturduğu yerde yaprakların arasında bir şeker kâğıdı kalmış. Rüzgâr onu yokuşa doğru sürüklüyor.']],
      next: 'b1c' },

    b1c: { set: 'sokak', mood: 'gece', on: [], soru: 'Ece’ye ne yazacaksın?', lines: [
      [N, 'Yokuşu tek başına çıkıyorsun. Simitçi tezgâhını topluyor, bakkalın kepengi yarıya kadar inik.'],
      [N, 'Telefonun titriyor. Ece: “Neredesin? Kuliste bağcığımı buldun mu? Bir de, sana bir şey söyleyeceğim. Yarın.”'],
      [N, 'Yarın. Ece iki gündür her cümlesini yarına bırakıyor.'],
      [N, 'Bakkalın önündeki kedi kepengin aralığından içeri süzülüyor. Bakkal görüyor ama kepengi indirmiyor; kedi dışarı çıkana kadar bekleyecek.'],
      [N, '“Hayır, bulmadım” yazmak istiyorsun. Parmakların ekranda duruyor. Kelime orada da yok.'],
      [N, 'Yazdığın her cümle bir yerinden eğiliyor: “Bulamadım.” “Yok.” “Göremedim.” Hepsi doğru, hiçbiri o değil.'],
      [N, 'Eczanenin camında yansımana bakıyorsun. Ağzını açıp sessizce deniyorsun. Dudakların şekli biliyor. Ses bilmiyor.']],
      ipucu: 'Ece’ye bir şey anlatabilirsin ya da yarına bırakabilirsin.',
      choices: [
        { t: 'Yaz: “Bir şey oldu. Yarın anlatırım.”', to: 'b2', guven: { ece: +1 } },
        { t: 'Yaz: “Bağcık bende. Yarın getiririm.” Gerisini yazma.', to: 'b2', set: 'ece_yarin' }] },

    b2: { set: 'oda', mood: 'gergin', on: ['anne'], lines: [
      [N, 'Eve girdiğinde anneannen mutfakta, ışığı yakmamış. Radyo kısık sesle aynı nakaratı çalıyor.'],
      [N, '“Anneanne, hayır diyemiyorum” diyorsun. Cümle bir yerde takılıyor ama çıkıyor.'],
      ['anne', 'Biliyorum kuzum. Sabah sesinden anladım.'],
      [N, 'Gözlüğünü hırkasının ucuyla siliyor, sonra masanın öbür sandalyesini sana doğru itiyor.'],
      ['anne', 'Her dilek bir kelime alır. Telve kuruyunca, dileyenin ağzından o gün en çok söylediği kelimeyi.'],
      ['anne', 'Ben de on altı yaşındaydım. Bir gösteri vardı. Nermin ertesi sabah İzmir’e gidecekti. Ben de fincana eğildim ve “Nermin hiç gitmesin” dedim.'],
      [N, 'Radyodaki nakarat yüksek yere geliyor. Anneannen sesi kısıyor.'],
      [N, 'Masada bir tabak zeytin, yanında demlikten yeni dökülmüş iki bardak çay. Çaylardan biri senin için; anneannen seni bekliyormuş.'],
      ['anne', 'Nermin’in bavulunun kilidi bozuldu. Bileti kayboldu. Babasının arabası yolda kaldı. Elli yıldır bahçe kapısından çıkamıyor.']],
      tepki: [{ satir: 5, secenekler: [{ t: 'Sen mi yaptın?', y: 0, cevap: 'Ben yaptım.' }, { t: '(elini tut)', y: 1 }, { t: 'Anneanne...', y: 0 }] }],
      next: 'b2b' },

    b2b: { set: 'oda', mood: 'gergin', on: ['anne'], soru: 'Anneannene ne diyeceksin?', adim: 'f2_bedel.anne', lines: [
      ['anne', 'O gece benden de bir kelime gitti. O gün en çok söylediğim kelime. Özür.'],
      ['anne', 'Elli yıldır kimseden özür dileyemiyorum. Nermin’den de. Annemden de. Senden de, şimdi, bu cezveyi verdiğim için.'],
      [N, 'Zeytin çekirdeklerini tabağın kenarına diziyor. Dokuz tane. Elleri titriyor.'],
      ['anne', 'Kızacaksan kız. Hakkın.']],
      ipucu: 'Anneannen elli yıldır bir şey taşıyor. Şimdi onu sana da verdi.',
      choices: [
        { t: 'Kalk, ona sarıl. “Kusura bakma deme. Biliyorum.”', to: 'b2c', set: 'k2_anne_saril', guven: { anne: +2 },
          buyuk: 'Anneannen elli yıllık sırrını anlattı. Ona sarıldın.' },
        { t: '“Bunu bana söylemeden mi verdin? Bedelini bile bile?”', to: 'b2c', set: 'k2_anne_kiz', guven: { anne: -1 },
          buyuk: 'Anneannene kızdın. Cezveyi bedelini söylemeden verdi.' }] },

    b2c: { set: 'oda', mood: 'gergin', on: ['anne'], lines: [
      [N, 'Anneannen önce kaskatı duruyor. Sonra başını omzuna yaslıyor. Hırkası lavanta ve kahve kokuyor.', 'k2_anne_saril'],
      ['anne', 'Kusura bakma demeyeceğim. Peki. Başka ne denir, bilmiyorum.', 'k2_anne_saril'],
      [N, 'Anneannen çekirdeklerden birini parmağıyla itiyor, sekiz kalıyor. Geri koymuyor.', 'k2_anne_kiz'],
      ['anne', 'Haklısın. Kusura bakma. Görüyor musun? Asıl kelimeyi yine diyemedim.', 'k2_anne_kiz'],
      ['anne', 'Kesendeki boş yuvanın fincanı Nermin’deydi. O gece fincanını bana fırlattı, havada döndü, geri ona düştü. O fincan şimdi bir başkasında.'],
      [N, 'Defne’nin mineli fincanı geliyor gözünün önüne. Kulbun dibindeki aşınmış yaldız.']],
      next: 'b2d' },

    b2d: { set: 'oda', mood: 'gergin', on: ['anne'], soru: 'Programa bakacak mısın?', lines: [
      [N, 'Anneannen kalkıp salondaki camlı dolabı açıyor. En üst rafta, porselen bir şekerliğin arkasında, katlanmış sarı bir kâğıt var.'],
      ['anne', 'O gecenin programı. Atamadım.'],
      [N, 'Kâğıdın en altında daktiloyla yazılmış bir satır: “Kapanış şarkısı: Saniye ve Nermin.” İkinci adın üstü kurşun kalemle çizilmiş.'],
      [N, 'Programın köşesinde bir kahve halkası var. Elli yıl önce biri bardağını tam oraya koymuş.'],
      [N, '“Bunu kim çizdi?” diye soruyorsun. Anneannen programı katlayıp dolaba geri koyuyor.'],
      ['anne', 'Elli yıl oldu kuzum. Kimin ne çizdiğini kim hatırlar.'],
      [N, 'Ama camın arkasında gözlerini kaçırıyor. Bir şey hatırlıyor ve söylemiyor.'],
      [N, 'Fotoğrafın arkasındaki tarih geliyor aklına. Gösteri tarihi bu cumartesiye denk geliyor. Elli yıl arayla aynı gün.', 'foto_sende']],
      ipucu: 'Bazı sorular bu gece sorulmaz. Bazıları ancak bu gece sorulur.',
      choices: [
        { t: 'Üstüne gitme. “İyi geceler anneanne.”', to: 'b2e', guven: { anne: +1 } },
        { t: 'Üstüne git: “Sen mi çizdin?”', to: 'b2e', guven: { anne: -1 }, set: 'cizik_soru' }] },

    b2e: { set: 'oda', mood: 'gece', on: ['anne'], soru: 'Annene ne diyeceksin?', lines: [
      ['anne', 'Bazı sorulara cevap verirsem ağzımdan kelime gider gibi gelir. Sorma.', 'cizik_soru'],
      [N, 'Gece on bire doğru annen geliyor. Ayakkabılarını kapının önünde çıkarıp mutfağa giriyor, buzdolabının ışığında bir dilim ekmek yiyor.'],
      [N, 'Seni görünce gülümsüyor. “Doğum günü çocuğu uyumamış” diyor ve sarılıyor; saçları dışarının soğuğunu getiriyor.'],
      [N, '“Anneannen sana cezveyi vermiş” diyor. “Bana da on altımda verecekti. Vermedi.”'],
      [N, 'Ekmeğin kırıntısını avucuna topluyor. “Ben sormadım da” diyor. “Sormayınca vermiyormuş.”'],
      [N, 'Annen hiçbir zaman kahve içmez. Bunu da şimdi fark ediyorsun.'],
      [N, 'Buzdolabının kapağında senin ilkokulda yaptığın bir resim duruyor, mıknatısla tutturulmuş. Resimde üç kadın var, üçünün de elinde bir fincan.'],
      [N, '“Bir şey mi oldu?” diye soruyor. Yüzüne bakıyor. “Bir şey olmuş.”']],
      ipucu: 'Annen bu evin sırlarının dışında kalmış. İçeri almak da dışarıda tutmak da bir karar.',
      choices: [
        { t: '“Anneannem bir şey anlattı. Sabah sen de sor.”', to: 'b3m', guven: { anne: -1 }, set: 'anneye_soyle' },
        { t: '“Yok bir şey. Yorgunum.”', to: 'b3m', guven: { anne: +1 } }] },

    b3m: { set: 'sokak', on: ['ece'], lines: [
      [N, 'Annen bir süre kapıda duruyor. Sonra anneannenin kapısına bakıp “Sabah” diyor. Sabah ikisi mutfakta fısıltıyla konuşuyor, sen çıkınca susuyorlar.', 'anneye_soyle'],
      [N, 'Sabah yokuşun başında Ece seni bekliyor. Bir simit almış, ikiye bölmüş, büyük yarısını uzatıyor.'],
      ['ece', 'Dün gece ne oldu? Bir şey oldu dedin.'],
      [N, '“Hayır diyemiyorum” diyorsun. Cümle yine bir yerinden eğiliyor ama Ece anlıyor.'],
      ['ece', 'Cezve mi? Dilek tuttun, karşılığında kelimen mi gitti?', 'k1_ece_anlat'],
      ['ece', 'Neyi diyemiyorsun? Ne cezvesi? Sen neden bahsediyorsun?', 'k1_ece_sakla'],
      [N, 'Ece’ye bakıyorsun. Ona bir dilek yüzünden kelimenin gittiğini anlatmak, cezveyi saklamanın bedelini de anlatmak demek.', 'k1_ece_sakla'],
      [N, 'Ece simidin susamlarını tek tek topluyor. Bir şey düşünüyor.'],
      [N, 'Yokuştan bir servis minibüsü korna çalarak iniyor. Ece başını kaldırmıyor; susamları avucunda bir yığın yapmış.']],
      next: 'b3h' },

    b3h: { set: 'bahce', mood: 'normal', on: ['ece', 'hoca?k1_dilek_sinav'], lines: [
      [N, 'Okulun kapısında Nurhan Hoca seni bekliyor. Elinde katlanmış bir kâğıt, senin kâğıdın.', 'k1_dilek_sinav'],
      ['hoca', 'Bütün dönem dördüncü sorunun tipini bir kere bile çözemedin. Bugün üç farklı yoldan çözmüşsün. Üçüncü yolu ben de bilmiyordum. Açıklar mısın?', 'k1_dilek_sinav'],
      [N, 'Açıklayamıyorsun. Cevap kafanda duruyor ama kökü yok; nereden bildiğini bilmiyorsun.', 'k1_dilek_sinav'],
      [N, 'Nurhan Hoca kâğıdı çantasına koyuyor. “Bazı şeyler bilinmez, hatırlanır” diyor ve gidiyor.', 'k1_dilek_sinav'],
      [N, 'Kafandaki cevaplar sabaha kadar silindi. Geriye yalnızca dilinin ucundaki o karıncalanma kaldı.', '!k1_dilek_sinav'],
      [N, 'Bahçede bir kalabalık var. Panonun önünde herkes birbirini itiyor.'],
      [N, 'Birinin elinden düşen kurşun kalem ayaklar altında ikiye ayrılıyor. Kimse eğilip almıyor; herkes listeye bakıyor.']],
      next: 'b3' },

    b3: { set: 'bahce', mood: 'normal', on: ['defne', 'ece'], soru: 'Defne’ye ne diyeceksin?', lines: [
      [N, 'Panoya seçme sonuçları asılmış. Solo ve sunuculuk: Defne Aksoy. Kapanış şarkısı: Ece Yalçın.'],
      [N, 'Ece listeye iki kere bakıyor, sonra sana sarılıyor. Kapanış şarkısı, anneannenin radyosundaki şarkı.'],
      [N, 'Defne çınarın altında. Mineli fincanı tabağında duruyor, içi boş. Fincanın iç yüzünde ince bir kahve yazısı var.'],
      ['defne', 'İkiz fincan bu. Seninkine ne söylenirse benimkinin dibinde yazı olur. Dün gece bir yazı çıktı.'],
      ['defne', '“Nermin hiç gitmesin.” Elli yıllık bir yazı. Sonra senin dileğin geldi.'],
      [N, 'Defne fincanı çevirip gösteriyor. Kendi dileğinin kelimeleri, senin el yazına benzemeyen ama senin olan kelimeler.'],
      ['defne', 'Babaannem bana hiç bakmaz. Hep pencereye bakar. Cumartesi gösteride bu kişi bir kere bakılmak istiyor.'],
      [N, 'Ece’nin sesi konuşurken bile hafif çınlıyor. Koridordan geçen müdür yardımcısı durup geri dönüyor.', 'k1_dilek_ses'],
      [N, 'Panonun önündeki kalabalık yavaş yavaş dağılıyor. Listenin kenarına biri tükenmez kalemle küçük bir yıldız çizmiş, Ece’nin adının yanına.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Bu benim dileğim!', y: -1, cevap: 'Artık ikimizin.' }, { t: '(fincana bak)', y: 0 }, { t: 'Nasıl yani?', y: 1, cevap: 'İkiz fincan. Biri duyar, öteki yazar.' }] }],

      ipucu: 'Defne bir şey istiyor ama ne istediğini tam söylemiyor.',
      choices: [
        { t: '“Babaannen sana bakmıyorsa bu fincanın suçu değil.”', to: 'b3b', guven: { defne: -1 } },
        { t: '“Ne istiyorsun, Defne? Açıkça söyle.”', to: 'b3b', guven: { defne: +1 } }] },

    b3b: { set: 'bahce', mood: 'normal', on: ['defne', 'ece'], lines: [
      [N, '“Bu kişi” lafı kulağında kalıyor. Defne kendinden hiç “ben” diye söz etmedi.'],
      ['defne', 'Gösteri cumartesi. Saat yedi. Herkes orada olacak.'],
      [N, 'Fincanını mendile sarıp çantasına koyuyor ve gidiyor. Ece arkasından bakıyor.'],
      ['ece', 'Bu kız neden bütün gün senin peşinde?']],
      next: 'b3c' },

    b3c: { set: 'bahce', mood: 'normal', on: ['ece'], soru: 'Ece’nin annesi neden arıyor?', lines: [
      [N, 'Öğle teneffüsü. Ece bir tost alıp ikiye bölüyor ve büyük yarısını, her zamanki gibi, sana uzatıyor.'],
      [N, 'Telefonu çalıyor. “Annem.” Ece açmıyor. Telefon susuyor, yine çalıyor.'],
      ['ece', 'Açarsam bağıracak. Kolileri sordu sabah. Ben de bilmiyorum dedim. Hangi koliler, dedim.'],
      [N, 'Sonra kendi cümlesinin ortasında duruyor. Tostun peynirini parmağıyla geri itiyor.'],
      ['ece', 'Neyse. Gösteriden sonra konuşacağız. Söz. Gösteriden sonra her şeyi anlatacağım.'],
      [N, 'Kolinin ne olduğunu biliyorsun. Telve söyledi.', 'k1_dilek_sinav'],
      [N, 'Kafanın içinde bir kelime yuvarlanıyor: İzmir. Dün gece fincan sana bunu da söylemişti.', 'k1_dilek_sinav'],
      [N, 'Ece’nin gözlerinin altı mor. Bu sabah uyumamış.'],
      [N, 'Kantinin radyosunda haberler okunuyor. Kantinci sesi kısıyor, sonra yine açıyor; teneffüslerde hep böyle yapar.']],
      ipucu: 'Ece bir şeyi gösteriden sonraya saklıyor. Sen ne kadar bekleyebilirsin?',
      choices: [
        { t: '“Ne olursa olsun, şimdi söyle.”', to: 'f2grup', guven: { ece: -1 }, set: 'ece_sikistir' },
        { t: '“Tamam. Gösteriden sonra. Ben buradayım.”', to: 'f2grup', guven: { ece: +1 } }] },

    // Mini oyun (sohbet): gösteri ekibinin grubu.
    f2grup: { set: 'oda', lines: [
      [N, 'Ece’nin gözü doluyor. “Şimdi olmaz” diyor. “Gösteriden sonra.” Tostun yarısı tabağında soğuyor.', 'ece_sikistir'],
      [N, 'Akşam telefonun titriyor. Bir gruba eklenmişsin: “Bahar Gösterisi · Ekip.”'],
      [N, 'Grupta ilk mesaj Defne’den: tek satırlık bir prova çizelgesi, dakikalarına kadar. Altına kimse bir şey yazmamış.']],
      ipucu: 'Grupta herkes bir şey saklıyor. Kimseyi kırmadan cevap ver.',
      oyun: { tur: 'sohbet', kim: 'defne', soru: 'Defne gösteri grubunu kurdu.', akis: [
        ['defne', 'Cuma akşam altıda genel prova. Geç kalan sahneye çıkmaz.'],
        ['ece', 'Kapanıştan önce beş dakika istiyorum. Nefes için.'],
        ['defne', 'Dört dakika.'],
        { secenek: [
          { t: 'Beş versene ya.', y: 1, cevap: [['defne', 'Olmaz.'], ['ece', 'Teşekkürler ama sorun değil.']], sonuc: 'iyi' },
          { t: 'Ben de ışıklara bakarım.', y: 0, cevap: [['kaan', 'Işıklar bende. Merak etme.']] },
          { t: 'Dört dakika iyi.', y: -1, cevap: [['ece', '…']] }] },
        ['kaan', 'Defne, kronometreyi yine sahneye mi koyacaksın?'],
        ['defne', 'Kronometre her yerde olur.'],
        ['ben', 'Cuma görüşürüz.']] },
      choices: [
        { t: 'Grupta Ece’yi kolladın.', to: 'b4', sonuc: 'iyi', adim: 'f2_bedel.grup', guven: { ece: +1 } },
        { t: 'Grupta konuştun.', to: 'b4', adim: 'f2_bedel.grup', guven: { defne: +1 } }] },

    b4: { set: 'oda', mood: 'sihir', on: ['ece'], soru: 'Ece için bir dilek daha tutacak mısın?', lines: [
      [N, 'Perşembe gecesi Ece kapıda. Elleri yine titriyor.'],
      ['ece', 'Prova yaptım, yine çatladı. Kapanışta bütün okul dinleyecek. Annem de gelecek. Son kez...'],
      [N, 'Cümlenin sonunu yutuyor. “Son kez” ne demek, sormuyorsun.'],
      [N, 'Ece fincana bakıyor. Cezveyi biliyor; dün gece de baktı.', 'k1_ece_anlat'],
      [N, 'Ece masadaki keseye bakıyor. Ne olduğunu bilmiyor ama gözü hep orada.', 'k1_ece_sakla'],
      [N, 'Bugün en çok hangi kelimeyi söyledin? Bütün gün koridorda, telefonda, merdivende tek bir ad: Ece.'],
      [N, 'Bir dilek daha, bir kelime daha. Bu sefer kaybedeceğin kelimenin ne olduğunu biliyorsun.'],
      [N, 'Mutfakta ocak hâlâ sıcak. Cezve kesenin içinde, bakırı lambanın altında soluk bir turuncu parlıyor.']],
      ipucu: 'Bir dilek Ece’nin ellerini durdurur. Ama telve senden onun adını alır.',
      choices: [
        { t: 'Kahveyi pişir. Fısılda: “Ece’nin elleri cumartesi gösteride hiç titremesin.”', to: 'b4b', set: 'k2_ece_dile', guven: { ece: +1, anne: -1 },
          buyuk: 'Ece için ikinci dileği tuttun. Bedeli onun adı.' },
        { t: 'Cezveye dokunma. Ece’nin ellerini tut: “Titresin. Kendi sesinle söyle.”', to: 'b4b', set: 'k2_ece_dileme', guven: { ece: +1, anne: +1 },
          buyuk: 'Ece için dilek tutmadın. Şarkıyı kendi sesiyle söyleyecek.' }] },

    b4b: { set: 'oda', mood: 'sihir', on: ['ece'], lines: [
      [N, 'Köpük kabarıyor, tam taşacakken duruyor. Ece’nin elleri bir anda duruyor; kendi parmaklarına şaşkın şaşkın bakıyor.', 'k2_ece_dile'],
      [N, 'Telve kuruduğunda adını söylemeye çalışıyorsun. “E...” Gerisi gelmiyor. “Sen” diyorsun. “Kızım” diyorsun. Adı yok.', 'k2_ece_dile'],
      ['ece', 'Adımı söyle. Hadi. Bir kere söyle.', 'k2_ece_dile'],
      [N, 'Ece ellerini çekmiyor. Titremeleri parmaklarından senin avucuna geçiyor gibi.', 'k2_ece_dileme'],
      ['ece', 'Kendi sesim çatlak. Ama benim. Peki. Benim olsun.', 'k2_ece_dileme'],
      [N, 'Ece gidiyor. Kapıdan çıkmadan önce bir şey söyleyecek gibi oluyor, vazgeçiyor.']],
      next: 'b4c' },

    b4c: { set: 'bahce', mood: 'normal', on: ['ece', 'kaan'], soru: 'Kaan’a ne diyeceksin?', lines: [
      [N, 'Cuma sabahı. Biyoloji hocası yoklama alıyor. Ece’nin adı okununca dönüp ona bakıyorsun ve adını söyleyemiyorsun. Ağzında yalnızca “o” var.', 'k2_ece_dile'],
      [N, 'Ece seni koridorda “Sen” diye çağırıyor, şakayla. Gülüyorsun. Gülmek, adını söylemekten kolay.', 'k2_ece_dile'],
      [N, 'Cuma sabahı. Ece koridorda tek başına prova yapıyor. Yüksek yerde sesi yine çatlıyor, ama başka bir yerinden. Kendi yerinden.', 'k2_ece_dileme'],
      [N, 'Merdivende Kaan yanına geliyor. Bugün kulaklığı iki kulağında da yok.'],
      ['kaan', 'Babaannem dün akşam seni sordu. Elli yıldır kimseyi sormaz.'],
      ['kaan', 'Bu akşam provada ışıklar bende. Sigorta panosunun yanında olacağım. Bir şey olursa...'],
      [N, 'Cümleyi bitirmiyor. Boncuğu saat yönünde dönüyor. Hızlı.'],
      [N, 'Ne olursa? Kaan bir şey biliyor ve söylemiyor.'],
      [N, 'Merdivenin camından okul bahçesi görünüyor. Çınarın altında bir kedi uyuyor; teneffüs zili çalınca bile kıpırdamıyor.']],
      ipucu: 'Kaan bir şeyi yarıda bıraktı. Sorabilirsin ya da bekleyebilirsin.',
      choices: [
        { t: '“Bir şey olursa ne? Söyle.”', to: 'b4d', guven: { kaan: -1 }, set: 'kaan_sordu2' },
        { t: '“Tamam. Işıklar sende.”', to: 'b4d', guven: { kaan: +1 } }] },

    b4d: { set: 'bahce', mood: 'normal', on: ['defne'], soru: 'Defne’ye ne cevap vereceksin?', lines: [
      [N, 'Kaan yüzünü çeviriyor. “Hiç” diyor. “Bir şey olmaz.”', 'kaan_sordu2'],
      [N, 'Son ders bitince Defne müzik odasının kapısında önünü kesiyor. Kurdelesi bugün sımsıkı bağlı.'],
      ['defne', 'Bir şey deneyeceğim. Kızma. Bu kişiye “hayır” de.'],
      [N, 'Ağzını açıyorsun. Dilin damağına değiyor ve orada kalıyor. Defne başını yana eğip bekliyor.'],
      ['defne', 'Demek doğru. Babaannem anlatırdı: bakırın ilk dileği en çok söylenen kelimeyi alır. Seninki hayırmış.'],
      [N, 'Sesinde alay yok. Bir deftere not düşer gibi konuşuyor.'],
      ['defne', 'Peki. O zaman bu kişi de sana bir şey sorsun. Cezveyi bana bir akşamlığına verir misin?'],
      [N, 'Koridorun ucunda Ece’nin kahkahası duyuluyor. Defne gözünü senden ayırmıyor.']],
      ipucu: '“Hayır” yoksa başka bir kelime bul. Ya da Defne’nin sorusuna bir soruyla karşılık ver.',
      choices: [
        { t: '“Olmaz. Başka kelimeler de var.”', to: 'b4e', guven: { defne: -1, anne: +1 } },
        { t: '“Neden istiyorsun? Önce onu söyle.”', to: 'b4e', guven: { defne: +1 }, set: 'defne_neden' }] },

    b4e: { set: 'bahce', mood: 'normal', on: ['defne'], lines: [
      ['defne', 'Çünkü bu kişi bir kere dinlenmek istiyor. Bir kere. Herkes. Aynı anda.', 'defne_neden'],
      [N, 'Defne bunu söylerken gözlerini kırpmıyor. Sonra kendi cümlesinden utanmış gibi kurdelesini düzeltiyor.', 'defne_neden'],
      ['defne', 'Olmaz da bir cevap. Not ettim.', '!defne_neden'],
      [N, 'Defne arkasını dönüp gidiyor. Topuklarının sesi koridorda kronometre gibi tıkırdıyor.'],
      [N, 'Çantandaki keseye dokunuyorsun. Yerinde. Bu akşam provada da yanından ayırmayacaksın.'],
      [N, 'Koridorun sonunda hademe Rıfat Efendi kovasıyla bekliyor. Herkes gidince yerleri silecek; her akşam aynı saatte, aynı sırayla.']],
      next: 'b5' },

    b5: { set: 'gazino', on: ['defne', 'ece', 'kaan'], sure: 8, soru: 'Işıklar söndü. Ne yapacaksın?', lines: [
      [N, 'Akşam altı, genel prova. Konferans salonunun perdesi açık, Defne sahnenin ortasında kronometreyle duruyor.'],
      [N, 'Çantan ön sırada, ayağının dibinde. Kese içinde.'],
      ['defne', 'Koro iki dakika. Şiir bir buçuk. Kapanış dört. Hadi.'],
      [N, 'Ece kapanışın ilk dizesini söylüyor. Sonra ışıklar sönüyor. Yarım saniye. Salonda biri çığlık atıyor.']],
      ipucu: 'Karanlıkta ancak bir şeye uzanabilirsin.',
      choices: [
        { t: 'Ece’ye koş.', to: 'b5b', set: 'prova_ece', guven: { ece: +1 } },
        { t: 'Çantana uzan.', to: 'b5b', set: 'prova_cantaya' },
        { t: 'Donup kal.', to: 'b5b', varsayilan: true, guven: { defne: +1 } }] },

    b5b: { set: 'gazino', on: ['defne', 'ece', 'kaan'], lines: [
      [N, 'Işıklar geri geliyor. Ece’nin elini tutuyorsun; Ece mikrofonun yanında, gülüyor ama gözleri dolu.', 'prova_ece'],
      [N, 'Elin çantaya değiyor, fermuar açık. Bir el seninkinin üstünden kayıp gidiyor. İnce, soğuk parmaklar.', 'prova_cantaya'],
      [N, 'Defne kronometresine bakıyor. “Elektrik” diyor. “Devam.”'],
      [N, 'Kaan sahnenin kenarında, sigorta panosunun yanında duruyor. Seninle göz göze gelince başını eğiyor.'],
      [N, 'Ece kapanışı baştan alıyor. Bu sefer yüksek yere gelmeden önce susuyor ve mikrofondan uzaklaşıyor.'],
      ['ece', 'Yarın. Yarın söylerim. Bugün sesimi saklıyorum.'],
      [N, 'Defne bir şey demiyor. Kronometreyi durdurup cebine koyuyor ve çantasını omzuna atıyor. Çanta her zamankinden ağır duruyor.']],
      next: 'f2ara' },

    // Mini oyun (ara): kuliste Defne'nin izi.
    f2ara: { set: 'gazino', lines: [
      [N, 'Prova bitince Defne kulise giriyor. Kapı aralık kalıyor.']],
      ipucu: 'Defne her şeyi ölçer, her şeyi saklar. Ölçtüğü şeye bak.',
      oyun: { tur: 'ara', soru: 'Defne kuliste ne saklıyor?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'mum', ad: 'Kronometre', t: 'Sahne ışıklarının dibinde kurulu bir kronometre: yarın akşam yedi. Sıfıra sayıyor.' },
          { yer: 'ortu', ad: 'Sahne', t: 'Sahnenin kenarında boş bir kadife kese. Seninkine benziyor ama yeni.' },
          { yer: 'sandalye', ad: 'Basamaklar', t: 'Basamağın dibinde bir termos. İçi sıcak. Kahve kokuyor, bakır kokuyor.' },
          { yer: 'duvar', ad: 'Sahne perdesi', bos: true, t: 'Perdenin yanında eski gösterilerin afişleri. 1974’ünkü yok.' },
          { yer: 'zemin', ad: 'Parke', bos: true, t: 'Parkede kopmuş bir bağcık ucu. Ece’nin.' }],
        sonucMetni: { tamam: 'Bir kronometre, boş bir kese, sıcak bir termos. Defne yarına hazırlanıyor.', eksik: 'Koridordan ayak sesleri geliyor. Çıkman lazım.' } },
      choices: [
        { t: 'Kulisi taradın.', to: 'b5c', sonuc: 'tamam', adim: 'f2_bedel.kulis', set: 'kulis_gordu' },
        { t: 'Kulise şöyle bir baktın.', to: 'b5c', set: 'kulis_yarim' }] },

    b5c: { set: 'sokak', mood: 'gece', on: ['kaan'], soru: 'Kaan’a inanıyor musun?', lines: [
      [N, 'Okuldan çıkınca Kaan yokuşun başında seni bekliyor. Elleri ceplerinde.'],
      ['kaan', 'Işıklar. Ben söndürmedim. Sigorta attı. Ben açtım, yarım saniyede.'],
      [N, 'Yakası yine içe kıvrılmış. Konuşurken sana değil, eczanenin camındaki yansımana bakıyor.'],
      ['kaan', 'Bir şey daha. Anneanneni kötüleme, olur mu? Babaannem ona kızgın değil. Hiç olmadı.'],
      [N, 'Boncuk saat yönünde dönüyor. Kaan’ın bileği bir türlü durmuyor.'],
      [N, 'Eczanenin camına yeni bir ilan asılmış: “Nöbetçi eczane: Yokuşbaşı.” Kaan ilana bakıyor gibi yapıyor ama gözü sende.'],
      ['kaan', 'Cumartesi gösteride ön sırada olacağım. Bir şey olursa ben oradayım.']],
      ipucu: 'Kaan iyi yalan söyleyemez. Ama her yalan kötü niyetle söylenmez.',
      choices: [
        { t: '“Sana inanıyorum.”', to: 'b6', guven: { kaan: +1 } },
        { t: '“Boncuğun çok hızlı dönüyor, Kaan.”', to: 'b6', guven: { kaan: -1 }, set: 'kaan_yakalandi' }] },

    b6: { set: 'bahce', mood: 'gece', on: ['nermin', 'kaan'], soru: 'Nermin Hanım’a ne söz vereceksin?', lines: [
      [N, 'Kaan boncuğunu avucuna saklıyor. Kulakları kızarıyor. “Sonra” diyor. “Sonra anlatırım.”', 'kaan_yakalandi'],
      [N, 'Eve dönerken yokuşun sonundaki yeşil kapının önünde duruyorsun. Bahçede limon ağacı, ağacın altında hasır bir sandalye.'],
      [N, 'Kapının önündeki taşlarda beyaz bir çizgi var. Boyayla değil, kireçle değil. Kendiliğinden.'],
      [N, 'Sandalyede yaşlı bir kadın yarım kalmış mavi bir örgüyü örüyor. Kaan arkasında, kapının içinde.'],
      ['nermin', 'Saniye’nin torunu. Geleceğini biliyordum. Gözlerin onun gözleri.'],
      ['nermin', 'Kızgın değilim, yoruldum. Elli yıl uzun bir zaman.'],
      [N, 'Kadın çizgiye bakıyor, sonra sana. Gülümsüyor.', 'foto_sende'],
      ['nermin', 'Ona söyle, kapı hep açık. Ben çıkamıyorum. O girebilir.']],
      ipucu: 'Bir söz, iki kapı arasında taşınır.',
      choices: [
        { t: '“Söyleyeceğim. Söz.”', to: 'b6b', guven: { anne: +1, kaan: +1 }, set: 'nermine_soz' },
        { t: '“Bunu ona siz söyleyin. Ben aranızda kalmak istemiyorum.”', to: 'b6b', guven: { kaan: -1 } }] },

    b6b: { set: 'bahce', mood: 'gece', on: ['nermin', 'kaan'], soru: 'Nermin Hanım’a fincanı soracak mısın?', lines: [
      ['nermin', 'Söz verme. Sözler de kelimedir. Bu evde kelimeler pahalı.', 'nermine_soz'],
      ['nermin', 'Haklısın. Elli yıldır ikimiz de araya birinin girmesini bekledik. O kişi sen olmamalısın.', '!nermine_soz'],
      [N, 'Örgünün şişlerini kucağına bırakıyor. Yün mavi, yarısı örülmüş, yarısı hâlâ yumak.'],
      ['nermin', 'O gece kulisteydik. Saniye cezveyi getirdi, ben fincanı. İkimiz de aynı kahveden içtik. Sonra o bir şey diledi, ben bir şey.'],
      ['nermin', 'Ertesi sabah bavulum açılmadı. O akşam ben de fincanımı ona fırlattım. Kızgınlıktan değil. Ona ulaşsın diye.'],
      [N, 'Kaan babaannesinin arkasında duruyor. Bu hikâyeyi ilk kez duyuyor gibi.'],
      ['kaan', 'Babaanne, sen de mi bir şey diledin?'],
      [N, 'Nermin Hanım cevap vermiyor. Şişleri yeniden eline alıp bir sıra örüyor.'],
      [N, 'Limon ağacından bir yaprak düşüyor, örgünün üstüne konuyor. Nermin Hanım onu almıyor; bir sıra daha örüyor, yaprak yünün içinde kalıyor.']],
      ipucu: 'İkiz fincanın bir sahibi daha var. Bu gece sorabilirsin, ama her cevabın bir fiyatı var.',
      choices: [
        { t: '“O fincan şimdi Defne’de, biliyor musunuz?”', to: 'b7', guven: { defne: -1, kaan: +1 }, set: 'defne_soyledi' },
        { t: 'Sorma. “İyi geceler Nermin Hanım.”', to: 'b7', guven: { anne: +1 } }] },

    b7: { set: 'oda', mood: 'gece', son: true, lines: [
      [N, 'Nermin Hanım başını kaldırıyor. “Biliyorum” diyor. “Torunum bana hiç bakmadığımı düşünüyor. Ben de ona bakamıyorum. Elli yıl önce Saniye’ye fırlattığım fincan şimdi onun elinde.”', 'defne_soyledi'],
      [N, 'Eve gelip çantanı masaya boşaltıyorsun. Kadife kese, ağzı açık.'],
      [N, 'Fincan yerinde. Cezvenin yuvası boş.'],
      [N, 'Kulisteki termos geliyor aklına. Sıcak, bakır kokulu.', 'kulis_gordu'],
      [N, 'Karanlıkta çantanın üstünden kayan o ince, soğuk parmaklar.', 'prova_cantaya'],
      [N, 'Pencerenin pervazında bordo bir iplik parlıyor. Defne’nin kurdelesinin rengi.'],
      [N, 'Telefonun titriyor. Defne: “Merak etme. Yarın yedide geri veririm. Önce bu kişi bir dilek tutacak.”'],
      [N, 'Kapı aralanıyor. Anneannen boş yuvaya bakıyor, bir şey söylemiyor. Gözlüğünü hırkasının ucuyla siliyor.'],
      [N, 'Sonra radyoyu açıyor. Nakarat yüksek yere geliyor ve anneannen ilk defa sesi kısmıyor.']],
      gelecek: 'Gelecek bölümde: Perde Açılırken. Bir salon dolusu insan yalnızca bir kişiyi dinleyecek.' }
  }
};
