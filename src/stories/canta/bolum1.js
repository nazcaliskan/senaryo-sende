import { N } from '../_ortak.js';

// Yanlış Çanta, Doğru Durak · Sezonluk dizi · Bölüm 1: "Söğütlüçeşme’ye Kadar Ayakta"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/CANTA_KANON.md
// Mekânlar: ofis (Kargoyol, 12. kat; asansör), sokak (Mecidiyeköy durağı, metrobüs, Söğütlüçeşme), kafe (büfe), ev (dairen), apartman (kapı).
// KARAKTERLER: duru, serkan, cuneyt (asansördeki kibar adam), kuzey, sabahat (telefonda).
// Büyük kararlar: k1_cagri_kisa / k1_cagri_uzun (a0b), k1_tel_oyna / k1_tel_gercek / k1_tel_155 (a3).
// Küçük bayraklar: durak_gulumse / durak_sor / durak_kulaklik, duru_yaz / duru_yazma, kapi_iceri / kapi_esik / kapi_duru (süreli).

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'c1_canta', ad: 'Yanlış çanta', alt: 'Mesai bitti. Metrobüs dolu. Çantan aynı ama içi başka.',
      adimlar: [{ id: 'masa', ad: 'Mesai sonu masanı topla' }, { id: 'an', ad: 'Çantaların ne zaman karıştığını bul' }, { id: 'cagri', ad: 'Son çağrını bitir' }], gerek: 2,
      odul: { guven: { duru: +1 }, not: 'Duru sana daha çok güveniyor · sezon ipucu: bekleme müziği on dördüncü saniyede hıçkırıyor.' } }],
  nodes: {
    g1soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Gece dokuz. Kırk beş metrekarelik bir evin mutfak masasında bordo bir kese duruyor. İçinden taşan çeyrekler lambanın altında parlıyor.'],
      [N, 'Kesenin yanında eski, tuşlu bir telefon var. Arkasına titrek bir el yazısıyla bir kâğıt yapıştırılmış: “SAVCI BEY ARARSA AÇ.”'],
      [N, 'Telefon titremeye başlıyor. Ekranda tek bir kelime yanıp sönüyor: Savcı.']],
      next: 'a0' },

    a0: { set: 'ofis', mood: 'gece', bolum: 'Bölüm 1 · Söğütlüçeşme’ye Kadar Ayakta', on: ['duru', 'serkan'], lines: [
      [N, 'Üç saat önce, Mecidiyeköy’de on dokuz katlı bir plazanın on ikinci katındasın. Kargoyol’un çağrı merkezi; yüz yirmi masa, yüz yirmi kulaklık, pencereye üç masa uzakta bir sen.'],
      [N, 'Yan masada Duru kulaklığını bir kulağına kaydırmış, monitörüne yapışık post-it’e bir şey yazıyor. Post-it’te üç kelime var: “Sabır. Nefes. İstifa yok.”'],
      ['duru', 'Bugün bir amca beni kızı sandı, yarım saat okulunu anlattı. Ortalamam patladı. Serkan Bey’in yüzünü görmen lazım.'],
      [N, 'Takım liderin Serkan Bey cam bölmesinden çıkıp sıraların arasında yürüyor. Elinde tablet; ekranda yeşil ve kırmızı rakamlar.'],
      ['serkan', 'Arkadaşlar, ortalama görüşme süresi üç dakika elli. Hedef iki buçuk. Müşteriyle sohbet etmiyoruz, sorunu çözüp kapatıyoruz.'],
      ['serkan', 'Senin ortalaman da üç elli, biliyorsun. Son çağrını kısa tut, rekor kır.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Gördüm yüzünü.', y: 1, cevap: 'Kırmızı. Tablet gibi.' }, { t: '(gül)', y: 0 }, { t: 'Kısa tutsaydın.', y: -1, cevap: 'Sen de mi Serkan oldun?' }] }],
      next: 'a0b' },

    a0b: { set: 'ofis', mood: 'gece', on: ['duru', 'serkan'], lines: [
      [N, 'Saat altıyı yirmi beş geçe son çağrın düşüyor. Kulaklıkta titrek bir ses, arkada bir televizyon ve bir kanarya.'],
      [N, '“Alo? Kızım mı, oğlum mu? Kimsin sen?” Nevin Hanım, yetmiş sekiz yaşında, Moda. Torununa yolladığı lavanta kokulu kazak üç gündür yoldaymış.'],
      [N, 'Kargo yarın gidecek; bunu söyleyip kapatmak otuz saniye sürer. Ama Nevin Hanım kanaryasının adını söylemek istiyor, torununun boyunu, kazağın rengini.'],
      [N, 'Serkan Bey’in tableti cam bölmede bir kez ötüyor. Duru sana bakıp başını iki yana sallıyor: kapatma, der gibi.']],
      ipucu: 'Bir teyzeyle kaç dakika konuştuğun bir gün senin sesini tanıyıp tanımayacağını belirler.',
      choices: [
        { t: 'Metne dön: “Gönderiniz yarın yola çıkacak. Başka bir isteğiniz var mı?”', to: 'a0c', set: 'k1_cagri_kisa', guven: { duru: -1 },
          buyuk: 'Nevin Hanım’ın çağrısını kısa kestin.' },
        { t: 'Sayaca bakma. Kanaryayı, torunu, kazağı sor.', to: 'a0c', set: 'k1_cagri_uzun', adim: 'c1_canta.cagri', guven: { duru: +1, sabahat: +1 },
          buyuk: 'Nevin Hanım’la yedi dakika konuştun. Kanaryasının adını öğrendin.' }] },

    a0c: { set: 'ofis', mood: 'gece', on: ['duru', 'serkan'], lines: [
      [N, 'Nevin Hanım bir an susup “Yok kızım, oğlum, sağ ol” diyor. Hat kapanıyor. Sayaç kırk bir saniye gösteriyor; Serkan Bey cam bölmeden başparmağını kaldırıyor.', 'k1_cagri_kisa'],
      [N, 'Kanaryanın adı Paşa. Torun bu yıl üniversiteye başlamış, kazak mor. Yedi dakika kırk iki saniye sonra Nevin Hanım “Allah razı olsun” diyerek kapatıyor.', 'k1_cagri_uzun'],
      ['serkan', 'Yedi dakika mı? Bu bir müşteri hizmeti, terapi değil. Yarın konuşacağız.', 'k1_cagri_uzun'],
      [N, 'Duru kulaklığını çıkarıp sandalyesine yaslanıyor. “Bir gün o teyzeler arayıp bize teşekkür edecek” diyor. “Serkan Bey o gün de sayacı tutar.”']],
      next: 'a0s' },

    a0s: { set: 'ofis', mood: 'gece', on: ['serkan'], lines: [
      [N, 'Serkan Bey seni cam bölmesine çağırıyor. Masasında dört yaşında bir kızın fotoğrafı ve bir banka zarfı var; zarfın köşesinde “kredi” yazıyor.'],
      ['serkan', 'Bak, sana bir şey diyeceğim. Altmış beş yaş üstü müşterilerle iyi anlaşıyorsun. Bunu herkes beceremez. Teyzeler seni seviyor.'],
      ['serkan', 'Yeni bir kampanya geliyor, yaşlı müşterilere özel. Belki seni oraya veririm. Ortalaman da düzelir, kimse saymaz. Ne dersin?'],
      [N, 'Serkan Bey bunu söylerken ekranındaki bir dosyayı küçültüyor. Gözü bir an kapıya, bir an sana kayıyor.']],
      ipucu: 'Serkan Bey sana bir kapı aralıyor. O kapının ardında ne olduğunu henüz bilmiyorsun.',
      choices: [
        { t: '“Olur Serkan Bey. Teyzelerle konuşmayı severim.”', to: 'g1ara', set: 'serkan_evet', guven: { duru: -1 } },
        { t: '“Ne kampanyası? Ne satacağız onlara?”', to: 'g1ara', set: 'serkan_soru', guven: { rustem: +1 } }] },

    g1ara: { set: 'ofis', mood: 'gece', lines: [
      [N, 'Mesai bitti; on ikinci kat boşalıyor. Kulaklığını çıkarıp masanı topluyorsun. Gitmeden etrafa bir göz atıyorsun.']],
      ipucu: 'Bir takım liderinin masasında ne açık kalır, bir arkadaşın masasında ne yazılıdır, bir kolonda ne asılıdır.',
      oyun: { tur: 'ara', soru: 'Mesai sonu masanı topla, etrafa bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'cam_oda', ad: 'Mutfak tezgâhı', t: 'Serkan Bey laptopunu mutfak tezgâhında açık bırakmış. Masaüstünde bir dosya: “Kampanya_65üstü.xlsx.” Kampanya mı, liste mi, anlamıyorsun.' },
          { yer: 'saksi', ad: 'Sarkıt lamba', t: 'Sarkıt lambanın kablosuna yarım yırtılmış bir tiyatro bileti sıkıştırılmış: “Hamlet, öğrenci gösterisi, 2019.” Arkasında Duru’nun yazısıyla “sonra” yazıyor.' },
          { yer: 'kolon', ad: 'Beton kolon', t: 'Kolonda asılı bir afiş: “Ortalama görüşme süresi: 3:50. Hedef: 2:30. Gülümseyin, sesinizden anlaşılır.”' },
          { yer: 'pencere', ad: 'Koridorun ucu', bos: true, t: 'Koridorun ucundaki pencereden Mecidiyeköy’ün trafiği görünüyor. Kırmızı stop lambaları köprüye kadar uzanıyor.' },
          { yer: 'hali', ad: 'Fayans zemin', bos: true, t: 'Fayansta bir kahve lekesi. Biri üstüne “Duru değil” yazan bir post-it yapıştırmış.' },
          { yer: 'buyuk_saksi', ad: 'Siyah sepet', bos: true, t: 'Siyah sepette plastik bir ficus yaprağı. Üstünde “Sulamayın, gerçek değil” yazıyor.' }] },
      choices: [
        { t: 'Masanı topladın, etrafa baktın.', to: 'a0f', sonuc: 'tamam', adim: 'c1_canta.masa', set: 'g1_masa_tamam' },
        { t: 'Masanı aceleyle topladın.', to: 'a0f', set: 'g1_masa_yarim' }] },

    a0f: { set: 'ofis', mood: 'gece', on: ['duru'], lines: [
      [N, 'Asansöre yürürken Duru telefonunu sana uzatıyor. Ekranda ev sahibinin mesajı: “Kira yarın yatmazsa kapıya kilitçi gelir.”'],
      ['duru', 'Kira yarın, maaş cuma. Arada iki gün var; iki günde ben kilitçiyle kanka olurum.'],
      ['duru', 'Senden para istemiyorum, onu bil. Cumartesi vardiyamı alırsan o gün kuzenimin kafesinde çalışırım, kirayı öyle çıkarırım. Ya da hiçbir şey yapma, ben hallederim.'],
      [N, 'Duru gülüyor ama telefonu cebine koyarken eli bir an duruyor. Post-it’teki “İstifa yok” yazısı monitörde kalmış.'],
      [N, 'Asansörün önünde kuyruk uzuyor. Biri “Dokuzuncu kat yine bütün asansörleri tuttu” diye söyleniyor.']],
      ipucu: 'Duru yardım istemeyi bilmiyor. Ne yaptığın, zor bir günde onun kimi arayacağını belirler.',
      choices: [
        { t: '“Yarın sabah kirayı ben yatırırım. Cuma verirsin.”', to: 'a0e', set: 'c1_duru_kira', guven: { duru: +1 } },
        { t: '“Cumartesi vardiyanı alırım.”', to: 'a0e', set: 'c1_duru_vardiya', guven: { duru: +1 } },
        { t: '“Ev sahibine bir mesaj yazalım, birlikte. Kibar ama sert.”', to: 'a0e', set: 'c1_duru_mesaj' }] },

    a0e: { set: 'ofis', mood: 'gece', on: ['cuneyt', 'duru'], lines: [
      [N, 'Asansör kuyruğu. Altı asansörden üçü bozuk, biri yalnızca yöneticilere. Kalan ikisi her katta duruyor.'],
      [N, 'Kabine sığışıyorsunuz. Önünde kömür grisi takımlı, kırlaşmış şakaklı bir adam var; limon kolonyası kokuyor. Dokuzuncu katın düğmesine basılı.'],
      ['cuneyt', 'Uzun bir gün mü? Yüzünüzden belli. Kulağınızda kulaklığın izi kalmış.'],
      [N, 'Sesi alçak ve kibar; her kelimeyi tartarak söylüyor. Dokuzuncu katta kapı açılıyor; cam kapının üstünde “Netiş Çağrı Hizmetleri” yazıyor.'],
      ['cuneyt', 'İyi akşamlar. Kendinize iyi bakın. İnsanlar telefonda ne kadar yorulduğunuzu bilmez.'],
      [N, 'Kapı kapanıyor. Duru kulağına eğilip “Bu adamın sesi radyodan çıkmış gibi” diyor. “Ben bu sesi bir yerden tanıyorum.”']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Belli mi?', y: 0, cevap: 'Bellidir. Hepimizde belli.' }, { t: '(gülümse)', y: 0 }, { t: 'Siz de mi çağrıdasınız?', y: 0, cevap: 'Bir nevi. Başka bir hat.' }] }],
      next: 'a0d' },

    a0d: { set: 'sokak', mood: 'gece', on: ['duru'], lines: [
      [N, 'Plazanın önünden durağa yürüyorsunuz. Duru montunun fermuarını çenesine kadar çekmiş, ellerini cebine sokmuş.'],
      ['duru', 'Serkan Bey ne dedi sana? Dur, söyleme. Tahmin edeyim.'],
      [N, 'Duru bir anda omuzlarını dikleştiriyor, sesini kalınlaştırıyor ve Serkan Bey oluyor: “Arkadaşlar, müşteriyle sohbet etmiyoruz.” Aynı ton, aynı burun sesi.'],
      ['duru', 'Tiyatro okulunda bir yıl okudum. Sonra kira geldi, Kargoyol geldi. Ama sesler kaldı. Bütün müdürlerin sesini yapabilirim, bir de teyzelerin. İnanmıyor musun?'],
      [N, 'Sonra bir teyzenin sesine geçiyor, titrek ve tatlı: “Kızım, oğlum, kargom nerede?” Durakta iki kişi dönüp bakıyor.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Neden bıraktın?', y: 1, cevap: 'Bırakmadım. Ara verdim.' }, { t: '(alkışla)', y: 1 }, { t: 'Serkan duymasın.', y: 0, cevap: 'Duysun. Kendini tanımaz bile.' }] }],
      next: 'a0h' },

    a0h: { set: 'sokak', mood: 'gece', on: ['duru'], lines: [
      [N, 'Duru cumartesi vardiyası için sana sarılıyor; “Bir gün senin teyzelerine ben bakarım” diyor.', 'c1_duru_vardiya'],
      [N, 'Ev sahibine birlikte yazdığınız mesaj gitmiş. Cevap henüz yok; Duru telefonu her on saniyede bir kontrol ediyor.', 'c1_duru_mesaj'],
      [N, 'Turnikede kartını basıyorsun. Ekran kırmızı yanıyor: “Yetersiz bakiye.” Arkandaki kuyruk homurdanıyor.'],
      [N, 'Arkanda yaşlı bir kadın, pazar filesi elinde, kartını uzatıyor. “Ben basarım evladım” diyor. “Benim kartım indirimli, kimse fark etmez.”'],
      [N, 'Kadın kartı basarken konuşmaya devam ediyor: “Geçen hafta bir savcı aradı beni. Hesabın tehlikede dedi. Ben de oğluma verdim telefonu, adam kapattı.”'],
      [N, 'Duru kaşlarını kaldırıp sana bakıyor. Arkadaki kuyruk bir adım daha yaklaşıyor.']],
      ipucu: 'Yabancı bir teyze sana bir kapı açtı. Ne yaptığın, bu akşam savcı adını bir daha duyduğunda ne hatırlayacağını belirler.',
      choices: [
        { t: 'Teşekkür et, geç. “Hangi savcı? Adını söyledi mi?”', to: 'a1', set: 'c1_teyze_savci' },
        { t: 'Kadının kartını geri ver, makineden kendi kartına yükle.', to: 'a1', set: 'c1_kart_yukle' },
        { t: 'Duru’nun kartıyla geç; teyzeye “Siz de dikkat edin” de.', to: 'a1', set: 'c1_duru_kart', guven: { duru: +1 } }] },

    a1: { set: 'sokak', mood: 'gece', on: ['kuzey', 'duru'], lines: [
      [N, 'Mecidiyeköy metrobüs durağı, saat yedi. İstanbul’un yarısı aynı köprüye sığmaya çalışıyor. Duru Zincirlikuyu’da inecek, sen Söğütlüçeşme’ye kadar ayaktasın.'],
      [N, 'Önünde, kuyrukta, otuzlarında, gri ceketli bir adam telefonla konuşuyor. Omzunda seninkinin aynısı siyah bir çanta var; parmağına gri bir bant sarmış.'],
      ['kuzey', 'Babaanne, kimseye açma. Savcı mı dedin? Hangi savcı? Ben geliyorum, kimseye bir şey verme. Tamam mı? Söz ver.'],
      [N, 'Adam telefonu kapatıp bir an gözlerini kapatıyor. Sonra fark ediyor ki ona bakıyorsun.']],
      ipucu: 'Bir yabancıya söylediğin ilk cümle, onun sana ikinci kez bakıp bakmayacağını belirler.',
      choices: [
        { t: 'Gülümse. “Babaanneler zordur.”', to: 'a1b', set: 'durak_gulumse', guven: { kuzey: +1 } },
        { t: '“Bir sorun mu var? Savcı mı dediniz?”', to: 'a1b', set: 'durak_sor', guven: { kuzey: +1, sabahat: +1 } },
        { t: 'Kulaklığını tak. Bir şarkı aç.', to: 'a1b', set: 'durak_kulaklik' }] },

    a1b: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      ['kuzey', 'Babaannem kendini otuz yaşında sanıyor, ben yetmiş dört olduğunu biliyorum. Hangimiz haklı, emin değilim.', 'durak_gulumse'],
      ['kuzey', 'Biri onu arıyor, savcıyım diyor. Babaannem inanıyor. Ben inanmıyorum ama ne yapacağımı da bilmiyorum.', 'durak_sor'],
      [N, 'Kulaklığında bir şarkı başlıyor. Adam bir an sana bakıp başını çeviriyor. Metrobüs geliyor ve ikiniz de aynı kapıdan biniyorsunuz.', 'durak_kulaklik']],
      next: 'a1d' },

    a1d: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Metrobüsün içinde bir adam kucağında dev bir kauçuk ağacı taşıyor. Yapraklar üç kişinin yüzüne değiyor; biri gri ceketli adamın yanağına.'],
      [N, 'Adam yaprağı nazikçe kenara itip sana dönüyor. “Kuzey” diyor. “Dizi setinde ışıkçıyım. Gölgelerle uğraşırım.” Sol yanağında yaprağın gölgesi duruyor.'],
      ['kuzey', 'Mesela şu an sol yanağımda bir gölge var, değil mi? Söyleme, biliyorum. Mesleki hastalık.']],
      tepki: [{ satir: 2, secenekler: [{ t: 'Var, evet.', y: 1, cevap: 'Biliyordum. Kauçuk ağacı.' }, { t: '(gölgeye bak)', y: 0 }, { t: 'Gölge mi? Görmedim.', y: -1, cevap: 'Kimse görmez. Ben görürüm.' }] }],
      next: 'a1e' },

    a1e: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Kuzey’in telefonu yine çalıyor. Ekranda “Babaanne” yazıyor; Kuzey bir an bakıp açmadan sana dönüyor.'],
      ['kuzey', 'Beşinci kez. Ne desem “Savcı Bey öyle demedi” diyor. Benim sesime artık inanmıyor.'],
      ['kuzey', 'Sizin sesiniz… nasıl desem, telefon sesi. Kibar. Bir dakika konuşur musunuz? Savcı Bey’e değil, size inanır belki.'],
      [N, 'Telefon avucunda titremeye devam ediyor. Kauçuk ağacının yaprağı yine Kuzey’in omzuna düşüyor.'],
      [N, 'Ağacı taşıyan adam “Pardon” diyor, üçüncü kez. Kuzey ona gülümsüyor; gülümsemesi yorgun ama gerçek.']],
      ipucu: 'Tanımadığın bir babaanne, tanımadığın bir torun. Ne yaptığın, o kadının bu gece kime kapı açacağını değiştirebilir.',
      choices: [
        { t: 'Telefonu al. “Sabahat Hanım, iyi akşamlar. Torununuz yanımda.”', to: 'a1c', set: 'c1_sabahat_konus', guven: { sabahat: +1, kuzey: +1 } },
        { t: '“Siz konuşun. Ama yavaş, tek tek.”', to: 'a1c', set: 'c1_kuzey_yavas' },
        { t: '“Bir sonraki durakta inin, gidin yanına.”', to: 'a1c', set: 'c1_kuzey_in' }] },

    a1c: { set: 'sokak', mood: 'gece', on: ['kuzey'], lines: [
      [N, 'Telefondan titrek bir ses geliyor: “Sen kimsin evladım? Sesin ne güzel.” Kuzey gözlerini kapatıp sana teşekkür eder gibi başını eğiyor.', 'c1_sabahat_konus'],
      [N, 'Kuzey telefonu açıp tek tek konuşuyor: “Kapı. Açma. Bekle.” Hat kapanınca omuzları bir parmak iniyor.', 'c1_kuzey_yavas'],
      [N, 'Kuzey başını sallıyor ama inmiyor. “Altunizade’de inerim” diyor. “İki durak. İki durak dayanır.”', 'c1_kuzey_in'],
      [N, 'Köprünün ortasında metrobüs sert bir fren yapıyor. Bütün yolcular bir adım öne savruluyor; bir teyzenin pazar arabası devriliyor ve mandalinalar her yere saçılıyor.'],
      [N, 'Herkes eğiliyor. Senin çantan da Kuzey’inki de yere düşüyor. İkiniz aynı anda uzanıp aynı anda kaldırıyorsunuz, mandalinaların arasından.'],
      [N, 'Kuzey iki durak sonra, Altunizade’de iniyor. Kapı kapanırken el sallıyor. Sen Söğütlüçeşme’ye kadar ayakta, elinde siyah bir çanta.']],
      next: 'a2' },

    a2: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Söğütlüçeşme’de yağmur başlıyor; ince, yan yan bir İstanbul yağmuru. Şemsiyeni çıkarmak için çantayı açınca elin bir kumaşa değiyor. Senin çantanda kumaş yok.'],
      [N, 'Fermuarı kapatıp köşedeki büfenin saçağına koşuyorsun. Büfeci Hamdi Abi seni tanıyor; “Çay mı?” diyor, cevap beklemeden koyuyor.'],
      [N, 'Hamdi Abi gazetesini katlayıp “Bu yağmur gece yarısına kadar sürer” diyor. “Radyo öyle dedi. Radyo hiç doğru söylemez ama bugün tutturacak.”'],
      [N, 'Büfenin floresanında çantaya bakıyorsun. Fermuarı aynı, rengi aynı, ama sapında gri bir bant var.']],
      next: 'a2b' },

    a2b: { set: 'sokak', mood: 'yagmur', lines: [
      [N, 'Hamdi Abi çayını koyarken gözünü yolun karşısına dikiyor. Durağın arkasında, farları kapalı beyaz bir araba duruyor; silecekleri çalışmıyor.'],
      [N, '“Üç akşamdır burada” diyor Hamdi Abi. “Plakası yok. Dün biri inip bana siyah çantalı birini sordu. Metrobüsten inenleri sayıyor gibi.”'],
      [N, 'Araba bir an farlarını yakıp söndürüyor. Hamdi Abi gazetesini kaldırıp yüzünü siper ediyor.'],
      [N, 'Hamdi Abi radyonun sesini kısıyor. “Ben bir şey görmedim” diyor, sonra yine arabaya bakıyor; bu sefer daha uzun.'],
      [N, 'Çantanın sapındaki gri bant elinin altında. Arabadakiler bu çantayı arıyorsa artık seni arıyorlar.'],
      [N, 'Çayın yarısı bardakta soğuyor. Hamdi Abi tezgâhın altından bir naylon poşet çıkarıp sana uzatıyor: “Çantayı sar, ıslanmasın.”']],
      ipucu: 'Büfeci her şeyi görür. Ona ne söylediğin, bir dahaki sefere sana ne anlatacağını belirler.',
      choices: [
        { t: 'Hamdi Abi’ye numaranı ver: “Araba yine gelirse yaz bana.”', to: 'g1sira', set: 'c1_hamdi_numara' },
        { t: 'Telefonunu kaldır, arabanın fotoğrafını çek.', to: 'g1sira', set: 'c1_araba_foto' },
        { t: 'Çantayı montunun içine al, arka sokaktan yürü.', to: 'g1sira', set: 'c1_arka_sokak' }] },

    g1sira: { set: 'kafe', mood: 'gece', lines: [
      [N, 'Çantaların ne zaman karıştığını bulmak için akşamı baştan düşünüyorsun.']],
      ipucu: 'Önce durak, sonra ağaç, sonra fren. Çantalar en son, mandalinaların arasında.',
      oyun: { tur: 'sira', soru: 'Çantaların karıştığı anı sırala.', hata: 3, kartlar: [
        'Durakta Kuzey’in yanında bekledin.',
        'Kauçuk ağacının yaprağı yüzüne değdi.',
        'Köprüde sert bir fren.',
        'Mandalinalar yere saçıldı.',
        'İki çanta aynı anda kaldırıldı.'] },
      choices: [
        { t: 'Çantaların ne zaman karıştığını buldun.', to: 'a3', sonuc: 'dogru', adim: 'c1_canta.an', set: 'g1_an_buldu', guven: { kuzey: +1 } },
        { t: 'Akşamı karıştırdın.', to: 'a3', set: 'g1_an_karisik' }] },

    a3: { set: 'ev', mood: 'gece', lines: [
      [N, 'Evin kırk beş metrekare; bir kedi yok, yarı ölü bir bitki var. Kapıyı iki kez kilitleyip çantayı mutfak masasına boşaltıyorsun.'],
      [N, 'Önce maydanoz çıkıyor, sonra iki demet dereotu. Sonra bordo kadife bir kese. Ağzı kurdeleyle bağlı; içinde çeyrekler, yarımlar, iki bilezik ve bir zarf.'],
      [N, 'Zarfın üstünde “Saadet’e, kırkıncı yılımızda” yazıyor. Kesenin altında kareli bir defter, onun altında da eski, tuşlu bir telefon.'],
      [N, 'Telefonun arkasında titrek bir yazı: “SAVCI BEY ARARSA AÇ.” Ve telefon tam o anda titremeye başlıyor. Ekranda tek kelime: Savcı.']],
      ipucu: 'Bu telefonu nasıl açtığın, karşıdaki adamın seni kim sanacağını belirler.',
      choices: [
        { t: 'Aç. Yaşlı bir sesle konuş: “Buyurun Savcı Bey.”', to: 'a3b', set: 'k1_tel_oyna', guven: { duru: +1 },
          buyuk: 'Savcı Bey’in telefonunu bir teyzenin sesiyle açtın.' },
        { t: 'Aç. “Ben bu telefonun sahibi değilim. Çanta karıştı.”', to: 'a3b', set: 'k1_tel_gercek', guven: { sabahat: +1 },
          buyuk: 'Savcı Bey’e çantanın karıştığını söyledin.' },
        { t: 'Açma. Kendi telefonunla 155’i ara.', to: 'a3b', set: 'k1_tel_155', guven: { rustem: +1 },
          buyuk: 'Savcı Bey’in telefonunu açmayıp polisi aradın.' }] },

    a3b: { set: 'ev', mood: 'gece', lines: [
      [N, 'Sesini titretip anneanneni taklit ediyorsun. Hattın öbür ucunda kısa bir sessizlik oluyor; sonra kibar, ezber bir ses konuşmaya başlıyor.', 'k1_tel_oyna'],
      [N, '“Sabahat Hanım, görüşmemiz kayıt altındadır. Altınlar hazır mı? Kuryemiz yarın gelecek.” Karşılama, doğrulama, kapanış; tıpkı bir çağrı merkezi metni. Sonra “Bir dakika lütfen” deyip seni beklemeye alıyor.', 'k1_tel_oyna'],
      [N, '“Çanta karıştı” diyorsun. Hat bir an susuyor. Sonra aynı kibar ses: “Anlıyorum. Bir dakika bekleyin lütfen.” Bir bekleme müziği başlıyor.', 'k1_tel_gercek'],
      [N, 'Telefon titremeye devam ediyor. 155’te bir memur seni dinleyip “Yarın Dolandırıcılık Büro Amirliği’ne gidin” diyor. Sonra tuşlu telefona bir mesaj düşüyor: “Bekliyoruz.”', 'k1_tel_155'],
      [N, 'Dört nota, sonra yine aynı dört nota. On dördüncü saniyede küçük bir cızırtı, bir hıçkırık gibi. Bu müziği tanıyorsun. Her gün dinliyorsun.', '!k1_tel_155'],
      [N, 'Kargoyol’un bekleme müziği bu. Aynı nota, aynı hıçkırık. Hat kapanıyor.', '!k1_tel_155']],
      next: 'a3c' },

    a3c: { set: 'ev', mood: 'gece', on: ['duru'], lines: [
      [N, 'Kareli defteri açıyorsun. İlk sayfada on iki kadının adı var; her ayın yanında bir isim ve bir rakam. Yeldeğirmeni Hanımlar Altın Günü. Kasa: Sabahat.'],
      [N, 'Defterin son sayfasında bir adres var: Huzur Apartmanı, Yeldeğirmeni, üçüncü kat. Bir de bir telefon numarası, altında “Kuzey” yazıyor.'],
      [N, 'Tuşlu telefonun arama geçmişinde üç günde yirmi üç “Savcı” var. Mesaj kutusunda tek bir mesaj: “Polise giderseniz bilin ki polis de bizim ekipte, hanımefendi.”'],
      [N, 'Elinde başkasının babaannesinin altınları ve kırk yıllık bir altın günü var. Duru hâlâ çevrimiçi.']],
      ipucu: 'Duru bir sırrı ilk duyan olmayı sever. Ama bir sırrı taşımak da yorar.',
      choices: [
        { t: 'Duru’ya yaz: “Metrobüste çanta karıştı, içinde altın var.”', to: 'a3d', set: 'duru_yaz', guven: { duru: +1 } },
        { t: 'Kimseye yazma. Defterdeki numarayı ara.', to: 'a3d', set: 'duru_yazma', guven: { kuzey: +1 } }] },

    a3d: { set: 'ev', mood: 'gece', on: ['duru'], lines: [
      [N, 'Duru otuz saniyede cevap veriyor: “NE?” Sonra: “Polise git.” Sonra: “Bekle, önce bana fotoğraf at.” Sonra: “Polise git ama önce fotoğraf.”', 'duru_yaz'],
      [N, 'Numara çalıyor ama açılmıyor. Telesekreterde bir erkek sesi: “Kuzey. Sette olabilirim. Işıklar yanıyorsa beni arama.”', 'duru_yazma'],
      [N, 'Saat ona yirmi var. Zil çalıyor; bir kez, uzun.']],
      next: 'a3e' },

    a3e: { set: 'ev', mood: 'gece', lines: [
      [N, 'Keseyi geri doldururken bileziklerden biri masadan kayıp yere düşüyor. Mutfağın taşında iki kez sekip buzdolabının altına giriyor.'],
      [N, 'Buzdolabının altı karanlık; orada yıllardır bir magnet ve bir şişe kapağı yaşıyor. Bileziğin parlaklığı bir an görünüp kayboluyor.'],
      [N, 'Bileziğin içine ince harflerle bir şey kazınmış; yere düşmeden önce yalnızca bir harfini seçebildin: S.'],
      [N, 'Telefonuna Duru’dan bir mesaj düşüyor: “Fotoğraf! Hâlâ bekliyorum. Uyuduysan uyan, bu gece kimse uyumuyor.”', 'duru_yaz'],
      [N, 'Başkasının altını senin buzdolabının altında. Kapıdaki zil bir kez daha çalıyor.']],
      ipucu: 'Bir bilezik küçük bir şey. Ama kimin elinde eksik çıkarsa o kişinin aklında kalır.',
      choices: [
        { t: 'Yere yat, telefonun ışığıyla bileziği çıkar. Sonra kapıya bak.', to: 'a4', set: 'c1_bilezik_bul' },
        { t: 'Bileziği orada bırak. Önce kapıya bak, kim olduğunu gör.', to: 'a4', set: 'c1_bilezik_sonra' }] },

    a4: { set: 'apartman', mood: 'gece', on: ['kuzey'], sure: 10, lines: [
      [N, 'Kapı deliğinden bakıyorsun. Metrobüsteki adam, Kuzey; sırılsıklam, gri ceketi ıslak, elinde senin çantan. Yüzü bembeyaz.'],
      ['kuzey', 'Özür dilerim, bu saatte. Çantanızdaki kartvizitten buldum. Bizimkiler karıştı. Sizdeki çanta babaannemin altın günü kasası.'],
      [N, 'Kapı zincirli. Kuzey’in saçlarından paspasa su damlıyor; koridorun ışığı sönünce düğmeye uzanmıyor bile.']],
      ipucu: 'Bir yabancıyı içeri almak, ona bir şey anlatma fırsatı vermek demek. Zincir ise bir güvence.',
      choices: [
        { t: 'Kapıyı aç. “Girin. Islanmışsınız.”', to: 'a4b', set: 'kapi_iceri', guven: { kuzey: +2 } },
        { t: 'Zinciri bırakma. Çantaları eşikten değiş.', to: 'a4b', set: 'kapi_esik', varsayilan: true },
        { t: 'Duru’yu görüntülü ara: “Bir tanık lazım.” Sonra kapıyı aç.', to: 'a4b', set: 'kapi_duru', guven: { duru: +2 } }] },

    a4b: { set: 'ev', mood: 'gece', son: true, on: ['kuzey', 'duru?kapi_duru', 'sabahat'], lines: [
      ['kuzey', 'Üç gündür biri babaannemi arıyor, savcıyım diyor. “Hesabınız terör soruşturmasında, altınları emanete verin” diyor. Bugün teslim edecekti. Keseyi elinden kaptım.'],
      ['kuzey', 'Sonra metrobüste çanta karıştı. Babaannem şu an kapıda oturuyor, bir kurye bekliyor. Kuryeye ne verecek, nereden bilsin?'],
      [N, 'Kuzey içeri girip havluyu alıyor ama kurulanmıyor. Masadaki keseyi görünce bir nefes veriyor; bütün akşam tuttuğu nefesi.', 'kapi_iceri'],
      [N, 'Çantalar zincirin arasından el değiştiriyor. Kuzey keseyi kontrol etmek için kapının önünde diz çöküyor; ıslak saçlarından eşiğe su damlıyor.', 'kapi_esik'],
      [N, 'Duru ekranda pijamasıyla, gözleri kocaman. “Merhaba, ben tanık” diyor. Kuzey ekrana el sallıyor, Duru da ona.', 'kapi_duru'],
      [N, 'Kuzey’in telefonu çalıyor. Ekranda bembeyaz topuzlu, mor hırkalı bir kadın: Sabahat Teyze. Kuzey görüntülü aramayı açıp telefonu masaya dayıyor.'],
      ['sabahat', 'Kuzey, oğlum, neredesin? Kurye gelmedi. Savcı Bey aradı, “altınlar torunda mı” dedi. Ben de “bilmem” dedim. Yalan söyledim oğlum, kırk yılda ilk kez.'],
      [N, 'Kuzey “Geliyorum babaanne” deyip kapatıyor. Bir saniye sonra bir mesaj düşüyor.'],
      [N, 'Bilinmeyen bir numaradan: “Kuzey Bey, babaannenizin emanetini getirirseniz kimse üzülmez.” Pencereden aşağıda, sokak lambasının altında, farları kapalı beyaz bir araba duruyor.'],
      [N, 'Büfedeki Hamdi Abi’nin dediği araba. Telefonuna onun mesajı düşüyor: “Durağın arabası senin sokağa döndü. Dikkat et.”', 'c1_hamdi_numara'],
      [N, 'Telefonundaki fotoğrafı büyütüyorsun. Durağın arkasındaki araba bu; plakasız, silecekleri kalkık.', 'c1_araba_foto'],
      [N, 'Arka sokaktan yürüdüğün için arabanın seni görmediğini sanmıştın. Görmüş.', 'c1_arka_sokak'],
      [N, 'Kuzey keseyi sayarken duruyor. “İki bilezik vardı” diyor. Sen buzdolabının altını gösteriyorsun; ikiniz aynı anda yere yatıyorsunuz.', 'c1_bilezik_sonra'],
      [N, 'Telefonun bir kez daha titriyor. Duru: “Ev sahibine kirayı yarın sabah senin yatıracağını yazdım, kilitçiyi iptal etti. Seni seviyorum, borcum var.”', 'c1_duru_kira'],
      [N, 'Turnikedeki teyzenin sözü aklına geliyor: “Adını söylemedi. Sesi çok kibardı. Radyo gibi.”', 'c1_teyze_savci'],
      [N, 'Makinede kartına para yüklerken bir metrobüs kaçırmıştın. Kuzey’le aynı metrobüse o yüzden bindin; bunu şimdi düşünüyorsun.', 'c1_kart_yukle']],
      tepki: [{ satir: 0, secenekler: [{ t: 'İyi ki kaptın.', y: 1, cevap: 'Kaptım ama sonra kaybettim.' }, { t: '(keseye bak)', y: 0 }, { t: 'Polise gitmeliydin.', y: -1, cevap: 'Gidecektim. Metrobüs geldi.' }] }],
      gelecek: 'Savcı Bey Kuzey’in adını biliyor. Sokakta farları kapalı bir araba bekliyor. Ve bekleme müziği senin işyerinin müziği.' }
  }
};
