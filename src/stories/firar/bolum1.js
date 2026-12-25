import { N } from '../_ortak.js';

// Babaanne Firarda · Bölüm 1: "Sabah Beşte Yola Çıkılır"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/FIRAR_KANON.md
// Bakırköy'den sabah beşte çıkış, Eskihisar feribotu, Bursa yolu, Bereket Tesisleri. Babaannen tesiste kayboluyor.
// Mekânlar: ev (safak), sokak (safak, gündüz), iskele (safak), vapur (feribot), kafe (tesis, gergin).
// Ölçerler: nebahat, baba, efe (güven), baris, nehir (kalp); gizli: kacis (kaçma cesareti), vasi (babaanneni kollama, karar yerine geçme).
// Büyük kararlar: k1_soz_asla / k1_soz_ne (a5), k1_not_goster / k1_not_sakla / k1_not_ara (a9).
// Sonraki bölümlerin okuduğu küçük bayraklar: yayin_izin, hus_foto, kisa_yol, baris_gec.

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'f1_yol', ad: 'Bozkurt yola çıkıyor', alt: 'Direksiyon sende. Aileyi, bavulları ve babaanneni Edremit’e kadar götür. Hepsini.',
      adimlar: [{ id: 'bavul', ad: 'Babaannenin bavulunu kendin taşı' }, { id: 'grup', ad: 'Aile grubundaki yangını söndür' }, { id: 'iz', ad: 'Tesiste babaannenin izini bul' }], gerek: 2,
      odul: { guven: { nebahat: +1 }, not: 'Babaannen sana daha çok güveniyor · ipucu: babaannen iz bırakmadan kaçmaz, bilerek bırakır.' } },
    { id: 'f1_yan', ad: 'Hüsnü kim?', yan: true, alt: 'Babaannenin telefonunda bir isim yanıp sönüyor. Kim bu adam?',
      adimlar: [{ id: 'husnu', ad: 'Telefondaki adı fark et' }],
      odul: { not: 'Hüsnü adını aklına yazdın. Babaannen de aklına yazdığını biliyor.' } }],
  nodes: {
    g1soguk: { set: 'kafe', mood: 'gergin', soguk: true, lines: [
      [N, 'Öğlen bir buçuk, Bursa çıkışında bir otoyol tesisi. Gri bir minibüsün ön camına el yazısıyla bir not sıkıştırılmış, köşesi rüzgârda titriyor.'],
      [N, 'Kaputun üstünde alüminyum folyoya sarılmış bir tabak dolma duruyor. Kimse dokunmuyor.'],
      [N, 'Altı kişi aynı kâğıda bakıyor. Biri jandarmayı arıyor, biri ağlıyor, biri canlı yayın açmış.'],
      [N, 'Sen telefonuna bakıyorsun. Oysa gün çok sıradan başlamıştı: sabahın beşinde, dört kat merdivenden kırk kiloluk bir bavul indirerek.']],
      next: 'a0' },

    a0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 1 · Sabah Beşte Yola Çıkılır', on: ['baba', 'nebahat'], lines: [
      [N, 'Saat beşe beş var. Bakırköy’deki evin bütün ışıkları yanıyor; annen gece üçten beri mutfakta, sarma tenceresinin kapağını bantla sabitliyor.'],
      [N, 'Kurban Bayramı yaklaşıyor. Her yıl olduğu gibi ailecek Edremit’e, babaannenin köyü Kozluca’ya gidiyorsunuz.'],
      [N, 'Bu yıl bir fark var: arabayı sen kullanacaksın. Babanın ehliyetine ceza puanı yüzünden el kondu.'],
      ['baba', 'Kırk yıl kaza yapmadım. Bir hız kamerası, bir de o kırmızı ışık. İkisi bir oldu, bitti.'],
      [N, 'Koridorda babaannen duruyor. Lila hırkasını giymiş, inci küpelerini takmış, kocaman siyah el çantası kolunda.'],
      [N, 'Yanında kırmızı, eski, köşeleri bantlı bir bavul var. Kaldırmayı deniyorsun; bavul yerinden oynamıyor.'],
      ['nebahat', 'Ne bakıyorsun? Bavul işte. Tutacak yeri de var, kulpu sağlam.']],
      ipucu: 'Bir bavulun içinde ne olduğunu sormak da taşımak da bir şey söyler.',
      choices: [
        { t: 'Hiçbir şey sormadan bavulu kap, merdivenden indir.', to: 'a0b', set: 'bavul_tasi', guven: { nebahat: +1 }, adim: 'f1_yol.bavul' },
        { t: '“Babaanne, bu bavulda ne var? Ciddi soruyorum.”', to: 'a0b', set: 'bavul_sor' },
        { t: '“Baba, bu bavul çok ağır. Bir de sen bak.”', to: 'a0b', set: 'bavul_baba', guven: { baba: +1, nebahat: -1 } }] },

    a0b: { set: 'ev', mood: 'safak', on: ['baba', 'nebahat', 'anne'], lines: [
      [N, 'Bavulu sırtlanıp dört kat iniyorsun. Her basamakta içinden bir şey tıngırdıyor; cam mı, metal mi, anlayamıyorsun.', 'bavul_tasi'],
      [N, 'Babaannen arkandan iniyor, tespihini şıkırdatıyor. Kapının önünde yanağını sıkıyor.', 'bavul_tasi'],
      ['nebahat', 'Aferin. Bu bavulu taşıyan, bir sırrı da taşır.', 'bavul_tasi'],
      ['nebahat', 'Kumaş var. Terziyim ben, terzinin bavulunda kumaş olur. Başka sorun?', 'bavul_sor'],
      [N, 'Kırk kilo kumaş diyor ve gözünü bile kırpmıyor. Sen bavulu taşırken o önden iniyor, tırabzana bile tutunmadan.', 'bavul_sor'],
      [N, 'Baban bavulu kaldırıyor, yüzü kızarıyor, bırakıyor. “Ne var bunun içinde anne?” diyor.', 'bavul_baba'],
      ['nebahat', 'Senin çocukluğun var, Necati. Taşı da gör.', 'bavul_baba'],
      [N, 'Baban bavulu iki basamakta bir dinlenerek indiriyor. Babaannen arkasından bakıp sana göz kırpıyor.', 'bavul_baba'],
      [N, 'Annen kapıda tencereyi sana uzatıyor. “Kırk iki sarma” diyor. “Saydım. Yolda yine sayacağım.”']],
      next: 'a1' },

    a1: { set: 'sokak', mood: 'safak', on: ['baba', 'gonul', 'efe'], lines: [
      [N, 'Apartmanın önünde hava hâlâ lacivert. Babanın gri minibüsü kaldırımın kenarında bekliyor: 2009 model, adı Bozkurt.'],
      [N, 'Ön paneldeki motor ışığı iki yıldır yanıp sönüyor. Baban “O ışık süs” diyor ve bir daha bu konuyu açmıyor.'],
      [N, 'Kırk beş dakika gecikmeyle bir taksi köşeyi dönüyor. Gönül Hala kızıla boyattığı saçlarını savurarak iniyor.'],
      ['gonul', 'Geldik! Trafik vardı. Yok, trafik yoktu, Efe’yi yataktan kaldıramadım.'],
      [N, 'Arkasından Efe iniyor. On yedi yaşında, kapüşonu başında, telefonu elinde. Seni görünce başıyla selam veriyor.'],
      ['baba', 'Yol benim. Eskihisar’dan feribot, sonra Bursa. Gerisini ben söylerim.'],
      [N, 'Ama direksiyon sende. Baban ön koltuğa oturmuş, katlanmış eski bir karayolu haritasını açıyor bile.']],
      ipucu: 'Bu arabada kimin sözü geçerse yolculuk ona göre şekillenir.',
      choices: [
        { t: '“Baba, harita sende. Sen söyle, ben süreyim.”', to: 'a1b', set: 'navi_baba', guven: { baba: +1 } },
        { t: 'Telefonda navigasyonu aç: “Kimse küsmesin, kadın sesi karar versin.”', to: 'a1b', set: 'navi_app', guven: { baba: -1 } },
        { t: '“Babaanne, müzik senden. Baba, sen haritaya bak.”', to: 'a1b', set: 'muzik_nebahat', guven: { nebahat: +1 } }] },

    a1b: { set: 'sokak', mood: 'safak', on: ['baba', 'nebahat', 'efe'], lines: [
      [N, 'Baban gözlüğünü takıp haritayı dizine yayıyor. Henüz sokaktan çıkmadınız ama sağ şeride geçmeni söylüyor.', 'navi_baba'],
      [N, 'Telefon torpidonun üstünde konuşmaya başlıyor: “Rota oluşturuluyor.” Baban camdan dışarı bakıyor.', 'navi_app'],
      ['baba', 'Ben bu yolu bu kadın doğmadan biliyordum.', 'navi_app'],
      [N, 'Babaannen çantasından bir kaset çıkarıyor. Bozkurt’un teybi hâlâ çalışıyor; içeriyi Zeki Müren’in sesi dolduruyor.', 'muzik_nebahat'],
      ['nebahat', 'Bu şarkıyı ilk kez Ayvalık’ta dinlemiştim. Vapurun hoparlöründen.', 'muzik_nebahat'],
      [N, 'Altı kişi, bir halı, iki soğuk çanta ve bir sarma tenceresiyle Bozkurt sahil yoluna çıkıyor.']],
      next: 'a2' },

    a2: { set: 'sokak', on: ['efe', 'gonul', 'nebahat'], lines: [
      [N, 'Sahil yolu bomboş. Martılar düşük uçuyor, deniz yavaş yavaş griden maviye dönüyor.'],
      [N, 'Efe telefonunu herkesin yüzüne tek tek tutuyor. Ekranın köşesinde kırmızı bir yazı yanıyor: canlı.'],
      ['gonul', 'Efe, kapat şunu. Ailenin mahremiyeti var. Hem kim izler bunu sabahın beşinde?'],
      ['efe', 'On iki kişi izliyor anne. On üç oldu. On üçüncüsü babam.'],
      [N, 'Araba bir an sessizleşiyor. Gönül Hala camdan dışarı bakıyor; Efe telefonu yavaşça sana çeviriyor.'],
      ['efe', '{ad}, sen söyle. Açık kalsın mı?']],
      ipucu: 'Efe’nin kamerası bu yolculuğun hafızası olabilir. Ya da başına bela.',
      choices: [
        { t: '“Açık kalsın. Ama trafikte bana tutma, ceza yazarlar.”', to: 'a2b', set: 'yayin_izin', guven: { efe: +1 } },
        { t: '“Kapat Efe. Bu aile yolculuğu, dizi değil.”', to: 'a2b', set: 'yayin_yasak', guven: { efe: -1 } },
        { t: 'Kameraya el salla: “Günaydın. Bugün bir aileyi köye götürüyoruz, dua edin.”', to: 'a2b', set: ['yayin_izin', 'yayin_katil'], guven: { efe: +1 } }] },

    a2b: { set: 'sokak', on: ['efe', 'gonul'], lines: [
      [N, 'Efe telefonu cama sabitliyor. Yorumlar akmaya başlıyor: biri “minibüs efsane” yazmış, biri “teyze çok tatlı.”', 'yayin_izin'],
      ['efe', 'Sağ ol. Bayramdan sonra seni etiketlerim.', 'yayin_izin'],
      [N, 'Yorumların birinde “şoför komik” yazıyor. Efe sana bakıp ilk kez gülüyor.', 'yayin_katil'],
      [N, 'Efe gözlerini deviriyor ve telefonu kapatıyor. Sonra kapüşonunu gözlerine kadar indirip alnını cama dayıyor.', 'yayin_yasak'],
      ['gonul', 'Aferin. Biri bu çocuğa hayır desin. Ben diyorum, dinlemiyor.', 'yayin_yasak'],
      [N, 'Babaannen arka koltukta telefonunu iki eliyle tutmuş, ekrana gülümsüyor. Kimse ona ne yazdığını sormuyor.']],
      next: 'a3' },

    a3: { set: 'iskele', mood: 'safak', on: ['nebahat'], lines: [
      [N, 'Eskihisar iskelesinde feribot kuyruğu uzun. Önünüzde kırk araba var; feribotun kalkmasına yarım saat kalmış.'],
      [N, 'Herkes arabadan iniyor. Baban çay ocağına yürüyor, annen kuyruktaki bir kadınla sarma tarifi konuşmaya başladı bile.'],
      [N, 'Babaannen iskelenin ucuna gidip denize bakıyor. Yanına gittiğinde elindeki telefonun ekranı açık.'],
      [N, 'Ekranda bir sohbet var. En üstteki isim “Hüsnü”, yanında bir gül. Son mesaj iki dakika önce gelmiş: “Hepsi hazır. Saat on ikide.”'],
      [N, 'Üç hafta önce babaannene Facebook hesabını sen açtın. Şifresini de sen koydun. Hüsnü adını ise ilk kez görüyorsun.']],
      ipucu: 'Bazı sırlar soru sorunca açılır, bazıları ancak sen görmezden gelince.',
      choices: [
        { t: '“Hüsnü kim babaanne? Facebook’taki arkadaşın mı?”', to: 'a3b', set: 'hus_sor', adim: 'f1_yan.husnu' },
        { t: 'Görmemiş gibi yap: “Martılar ne kadar büyük, değil mi?”', to: 'a3b', set: 'hus_gormedin', guven: { nebahat: +1 } },
        { t: 'Babaannen denize dönünce ekranın fotoğrafını çek. Lazım olabilir.', to: 'a3b', set: 'hus_foto', guven: { nebahat: -1, vasi: +1 }, adim: 'f1_yan.husnu' }] },

    a3b: { set: 'iskele', mood: 'safak', on: ['nebahat'], lines: [
      [N, 'Babaannen bir an susuyor, sonra gülüyor. Gülerken on dokuz yaşında bir kızın yüzü geçiyor yüzünden.', 'hus_sor'],
      ['nebahat', 'Hüsnü bir kaptan. Ayvalık’ta vapur kullanırdı. Ben on dokuz yaşındayken. Eski hikâye.', 'hus_sor'],
      [N, 'Eski hikâye diyor, ama mesajda “saat on ikide” yazıyor. Eski hikâyelerin saati olmaz.', 'hus_sor'],
      ['nebahat', 'Büyük, hepsi büyük. Bir de çok konuşuyorlar.', 'hus_gormedin'],
      [N, 'Babaannen koluna giriyor ve hiçbir şey sormadığın için kolunu bir kez sıkıyor.', 'hus_gormedin'],
      [N, 'Telefonun sessizde ama flaşın ışığı babaannenin gözlüğüne yansıyor. Babaannen dönmüyor. Sadece telefonunu çantasına koyuyor.', 'hus_foto'],
      ['nebahat', 'Sen benim torunumsun. Fotoğrafını çekeceğine sorsana.', 'hus_foto'],
      [N, 'Feribotun düdüğü çalıyor. Baban elinde iki çayla koşa koşa geliyor: “Binin, binin, yer kapacaklar!”']],
      next: 'a4' },

    a4: { set: 'vapur', on: ['baba', 'anne', 'nebahat', 'gonul'], lines: [
      [N, 'Feribotun salonunda plastik koltuklar ve ince belli bardaklar var. Annen sonunda dayanamıyor, sarma tenceresinin bandını söküyor.'],
      ['anne', 'Buyurun, buyurun. Zeytinyağlı. Sabah dörtte sardım.'],
      [N, 'Tam o sırada babanın telefonu çalıyor. Ekranda “Turan Abim” yazıyor; baban herkes bayramlaşsın diye hoparlörü açıyor.'],
      ['turan', 'Necati! Bayramınız şimdiden mübarek. Yoldasınız değil mi? Annem iyi mi?'],
      ['turan', 'Bir de şu tapu meselesi var. Gelince annemle bir oturalım, ufak bir imza işi. Sen de ikna edersin onu.'],
      [N, 'Babaannen sarmasını yarıda bırakıyor. Masada kimse konuşmuyor; herkes kendi çayına bakıyor.']],
      ipucu: 'Turan Amca her bayram güler yüzle gelir. Bu sefer elinde bir kâğıt var.',
      choices: [
        { t: 'Telefona eğil: “Amca, babaannem burada. Tapusunu kendisi konuşur.”', to: 'a4b', set: 'turan_kars', guven: { nebahat: +1, baba: -1 } },
        { t: 'Bir şey deme. Bu büyüklerin işi.', to: 'a4b', set: 'turan_sus' },
        { t: '“Amca, feribot sallanıyor, sesin gidiyor. Alo? Alo?” deyip telefonu kapat.', to: 'a4b', set: 'turan_saka', guven: { nebahat: +1 } }] },

    a4b: { set: 'vapur', on: ['baba', 'nebahat', 'gonul'], lines: [
      [N, 'Telefonun öbür ucunda kısa bir duraklama oluyor. Sonra Turan Amca’nın kahkahası geliyor, biraz geç ve biraz yüksek.', 'turan_kars'],
      ['turan', 'Tabii tabii. Annemin hakkı. Ben de onu diyorum zaten.', 'turan_kars'],
      [N, 'Baban telefonu kapatıp sana sert bir bakış atıyor. “Abime öyle konuşulmaz” diyor. Babaannen ise sarmasına devam ediyor.', 'turan_kars'],
      [N, 'Baban “Tamam abi, gelince konuşuruz” deyip kapatıyor. Babaannen sana bakıyor, sonra bakışını denize çeviriyor.', 'turan_sus'],
      [N, 'Telefonu babanın elinden alıp kapatıyorsun. Gönül Hala kahkahayı basıyor; baban da kendini tutamayıp gülüyor.', 'turan_saka'],
      ['nebahat', 'Feribotta çekmez, bilinir. Herkes bilir.', 'turan_saka'],
      ['gonul', 'Abi, Turan abim niye tapu tapu diyor? Ben bu işte bir şey seziyorum, baştan söyleyeyim.'],
      [N, 'Kimse cevap vermiyor. Babaannen tepsiden bir sarma daha alıp yan masaya dönüyor.']],
      next: 'a4c' },

    a4c: { set: 'vapur', on: ['nebahat', 'anne', 'efe'], lines: [
      [N, 'Yan masada yetmişlerinde, beyaz saçları jöleli bir amca oturuyor. Bayram için kravat takmış; gözü babaannende.'],
      ['anne', 'Buyurun amca, siz de alın. Zeytinyağlı.'],
      [N, 'Amca bir sarma alıyor ve babaanneye bakarak yiyor. Sonra boğazını temizleyip hanımefendinin yalnız mı seyahat ettiğini soruyor.'],
      ['nebahat', 'Sarmayı gelinim sardı, ben terziyim. Eşim rahmetli. Yalnız değilim ama boş da değilim.'],
      [N, 'Amca ne diyeceğini bilemiyor, kravatını düzeltip gazetesine dönüyor. Efe telefonun arkasında gülmemek için dudağını ısırıyor.'],
      ['efe', 'Boş da değilim ne demek babaanne?'],
      ['nebahat', 'Bir şey demek değil. Ye sarmanı.'],
      [N, 'Sonra cebin titriyor; bir kez, iki kez, on bir kez.']],
      tepki: [{ satir: 3, secenekler: [{ t: 'Babaanne!', y: 1, ifade: 'kahkaha', cevap: 'Ne var? Doğruyu söyledim.' }, { t: '(sus)', y: 0 }] }],
      next: 'g1grup' },

    g1grup: { set: 'vapur', on: ['nebahat'], lines: [
      [N, 'Aile grubu uyandı. Aynı salonda, üç metre arayla oturan altı kişi birbirine yazıyor.']],
      ipucu: 'Bu grupta herkes aynı anda konuşur, kimse dinlemez. Bir kişiyi sakinleştir, gerisi kendiliğinden susar.',
      oyun: { tur: 'sohbet', kim: 'gonul', grup: true, baslik: 'Kozluca Yolcuları', soru: 'Aile grubu feribotta alev aldı. Söndür.', akis: [
        ['gonul', 'ARKADAŞLAR ACİL. Annemin bavulu neden bu kadar ağır?'],
        ['efe', 'bavul konusu yayında çok tuttu devam edin'],
        ['anne', 'Sarmaları kim yedi? Saydım, on bir tane eksik.'],
        ['gonul', 'Saniye Teyze diyor ki bavulda altın olabilir. Ya da tapu.'],
        { secenek: [
          { t: 'Hala, bavulda kumaş var. Babaannem terzi.', y: 1, cevap: [['gonul', 'Kırk kilo kumaş mı? Bütün köye mi dikecek?'], ['anne', 'Bırak Gönül, kadın dikiş diker.']] },
          { t: 'Bavulu ben taşıdım, içi beni ilgilendirmez.', y: 0, cevap: [['gonul', 'Seni ilgilendirmez de beni ilgilendirir. Ben kızıyım.']] },
          { t: 'Saniye Teyze’yi de gruba ekleyelim mi?', y: -1, cevap: [['efe', 'ekleyin yayın patlar'], ['anne', 'Sakın.']] }] },
        ['baba', 'Telefondan yazışmayın. Karşı karşıya oturuyoruz.'],
        ['baba', 'Sarmaları ben yedim. Dokuz tane. Gerisini bilmiyorum.'],
        { secenek: [
          { t: 'Efe, yayını kapat da grup bir nefes alsın.', y: 1, cevap: [['efe', 'tamam üç dakika. sonra açarım']] },
          { t: 'Babaanneme soralım, o ne diyor?', y: 0, cevap: [['gonul', 'Annem grupta yok. Ben çıkardım. Çok sesli mesaj atıyordu.']] },
          { t: 'Herkes çayını içsin, kimse yazmasın.', y: 1, cevap: [['anne', 'Aferin. Çaylar geliyor.']] }] }],
        sonucMetni: { iyi: 'Grup sustu. Feribotta altı kişi aynı anda çay içiyor.', orta: 'Grup biraz sustu. Saniye Teyze hâlâ arıyor.', kotu: 'Grup alev aldı. Gönül Hala dört dakikalık bir sesli mesaj atıyor.' } },
      choices: [
        { t: 'Aile grubunu sakinleştirdin.', to: 'a5', sonuc: 'iyi', adim: 'f1_yol.grup', set: 'g1_grup_sakin' },
        { t: 'Aile grubu kendi hâlinde kaynadı.', to: 'a5', set: 'g1_grup_kaynadi' }] },

    a5: { set: 'vapur', on: ['nebahat'], soru: 'Babaannene ne söz vereceksin?', lines: [
      [N, 'Grup susunca salonda bir tek çay kaşıklarının sesi kalıyor. Babaannen fırsattan istifade güverteye çıkıyor.', 'g1_grup_sakin'],
      [N, 'Gönül Hala hâlâ yazıyor. Babaannen telefonların sesinden kaçıp güverteye çıkıyor.', 'g1_grup_kaynadi'],
      [N, 'Güverteye çıkan merdivenin başında babaannen rüzgâra karşı duruyor. Yanına gidiyorsun.'],
      [N, 'Bir süre hiç konuşmuyor. Sonra çantasından bir naftalin çıkarıp avucunda çeviriyor.'],
      ['nebahat', 'Sana bir şey soracağım. Düşünmeden cevap vereceksin.'],
      ['nebahat', 'Ben bir şey yapsam. Kimsenin beklemediği bir şey. Yetmiş dokuz yaşında bir kadının yapmayacağı türden. Kızar mısın?'],
      [N, 'Rüzgâr saçlarını dağıtıyor ama gözünü senden ayırmıyor. Aşağıda annen birine sarma uzatıyor.']],
      ipucu: 'Bu soruya verdiğin cevabı babaannen unutmayacak. Yolun sonunda da hatırlatacak.',
      choices: [
        { t: '“Asla kızmam babaanne. Ne yaparsan yap.”', to: 'a5b', set: 'k1_soz_asla', guven: { nebahat: +1, kacis: +1 },
          buyuk: 'Babaannene ne yaparsa yapsın kızmayacağına söz verdin.' },
        { t: '“Önce ne yapacağını söyle, sonra karar veririm.”', to: 'a5b', set: 'k1_soz_ne', guven: { vasi: +1 },
          buyuk: 'Babaannenden önce ne yapacağını söylemesini istedin.' }] },

    a5b: { set: 'vapur', on: ['nebahat'], lines: [
      [N, 'Babaannen gülüyor, gözlerinin kenarı kırışıyor. Naftalini senin avucuna bırakıyor.', 'k1_soz_asla'],
      ['nebahat', 'Bu sözü unutma. Ben unutmam. Yetmiş dokuz yıldır verilen hiçbir sözü unutmadım.', 'k1_soz_asla'],
      ['nebahat', 'Söylersem kararı sen vermezsin, başkaları sana verdirir. Ben bunu istemem.', 'k1_soz_ne'],
      [N, 'Sana kızmıyor ama naftalini cebine geri koyuyor. Bir şey anlatacaktı, vazgeçti.', 'k1_soz_ne'],
      [N, 'Sonra telefonunu sana uzatıyor. Ekran parmak izi içinde, yazılar en büyük boyda.'],
      ['nebahat', 'Göster bakayım, şu konum dedikleri nasıl atılıyor? Bir de nasıl kapatılıyor?'],
      [N, 'Ayarlara girip yeşil düğmeyi gösteriyorsun. Babaannen parmağını düğmenin üstünde tutuyor ama basmıyor.'],
      ['nebahat', 'Tamam. Öğrendim. Sen bunu unut, ben unutmam.']],
      next: 'a6' },

    a6: { set: 'sokak', on: ['baba', 'anne', 'gonul'], soru: 'Hangi yoldan gideceksin?', lines: [
      [N, 'Topçular’da feribottan inip Bursa yoluna çıkıyorsunuz. Yarım saat sonra trafik duruyor; önünüzde kilometrelerce kırmızı stop lambası var.'],
      [N, 'Annen sarma dağıtıyor, Gönül Hala Saniye Teyze’yle üçüncü kez telefonda. Ön paneldeki motor ışığı yanıp sönmeye devam ediyor.'],
      ['baba', 'Ben bir yol biliyorum. Şuradan sağa, köy yolu. Kırk dakika kazandırır. Doksan altıda hep oradan giderdik.'],
      ['anne', 'Necati, doksan altıda o yolda bir köprü vardı. Hâlâ duruyor mu, bilmiyoruz.'],
      ['gonul', 'Abi geçen sene de “kestirme” dedin, bir koyun sürüsünün ortasında kaldık.'],
      [N, 'Herkes sana bakıyor. Sağda toprak bir yol tarlaların arasına giriyor; bir ağacın gövdesine el yazısıyla “Bursa” yazılmış.']],
      ipucu: 'Kestirme yollar her zaman kısa değildir. Ama babanla aranda bir şeyi kısaltabilir.',
      sure: 9,
      choices: [
        { t: 'Babanı dinle, sağa kır.', to: 'a6b', set: 'kisa_yol', guven: { baba: +1 } },
        { t: '“Otoyolda kalıyoruz baba. Trafik açılır.”', to: 'a6b', set: 'ana_yol', varsayilan: true }] },

    a6b: { set: 'sokak', on: ['baba', 'anne', 'nebahat'], lines: [
      [N, 'Sağa kırıyorsun. Bozkurt toprak yolda zıplıyor, tencerenin kapağı bandın altından takırdıyor.', 'kisa_yol'],
      [N, 'Köprü yerinde duruyor; üstelik yenilenmiş. Baban arkasına yaslanıp bıyığını sıvazlıyor.', 'kisa_yol'],
      ['baba', 'Bu yolu babamla öğrendim. Her bayram burada dururduk, o bir sigara içerdi, ben de dereye taş atardım.', 'kisa_yol'],
      [N, 'Baban dedenden pek söz etmez. Bir süre ikiniz de konuşmuyorsunuz. Arka koltuktan babaannen kısa bir “hı” diyor.', 'kisa_yol'],
      [N, 'Otoyolda kalıyorsun. Trafik kırk dakika sonra açılıyor. Baban haritayı katlayıp torpidoya koyuyor, kilitliyor.', 'ana_yol'],
      ['baba', 'Peki. Sen bilirsin. Direksiyon sende.', 'ana_yol'],
      [N, 'Bir saat sonra Bursa çıkışında kocaman bir tabela beliriyor: Bereket Tesisleri. Baban “Mola” diyor. “On beş dakika. Fazla değil.”']],
      next: 'a7' },

    a7: { set: 'kafe', on: ['baris'], lines: [
      [N, 'Tesisin otoparkı bayram kalabalığıyla dolu. Herkes dağılıyor: annen lokantaya, Gönül Hala markete, Efe şarj aletini aramaya.'],
      [N, 'Babaannen kocaman el çantasını koluna takıp kadınlar tuvaletine yürüyor. Bir kez dönüp sana el sallıyor.'],
      [N, 'Sen çay kuyruğundasın. Önünde uzun boylu, gömleği jilet gibi ütülü biri telefonda konuşuyor; sesi yükseldikçe kuyruk ona dönüyor.'],
      ['baris', 'Baba, bilmiyorum diyorum. Arabayı almış, gitmiş. Dün gece. Notu da yok. Seksen bir yaşında adam, ehliyeti bile yenilenmedi.'],
      [N, 'Telefonu kapatıp sana dönüyor, “Pardon” diyor. Yorgun ama yüzünü toparlamaya çalışıyor.']],
      ipucu: 'Bu tesiste kaybolan tek kişi senin babaannen değil.',
      choices: [
        { t: '“Kim kaçtı? Merak ettim, anlat.”', to: 'a7b', set: 'baris_konus', guven: { baris: +1 } },
        { t: '“Tesisin anonsu vardır, kayıp ilanı verelim.”', to: 'a7b', set: 'baris_yardim', guven: { baris: +1 } },
        { t: '“Geçmiş olsun.” Çayını al, yürü.', to: 'a7b', set: 'baris_gec', guven: { baris: -1 } }] },

    a7b: { set: 'kafe', on: ['baris'], lines: [
      ['baris', 'Dedem. Emekli vapur kaptanı. Dün gece arabamın anahtarını alıp gitmiş.', 'baris_konus'],
      ['baris', 'Ben Barış. Kabin memuruyum. Normalde başkalarının kaybolan eşyasını ben bulurum.', 'baris_konus'],
      [N, 'Barış kaşlarını kaldırıyor, sonra ilk kez gülümsüyor. Bir yabancının yardım teklif etmesini beklemiyordu belli ki.', 'baris_yardim'],
      ['baris', 'İyi fikir. Ben Barış. Anonsları severim, mesleğim. Dedem Hüsnü Bey, seksen bir yaşında, lacivert ceketli.', 'baris_yardim'],
      [N, 'Çayını alıp uzaklaşıyorsun. Arkandan birinin “Dedem Hüsnü Bey, lacivert ceketli” dediğini duyuyorsun, ama dönmüyorsun.', 'baris_gec'],
      [N, 'Hüsnü adı kafanın içinde çınlıyor. Saat on iki. İskeledeki ekran. Gül.']],
      next: 'a8' },

    a8: { set: 'kafe', mood: 'gergin', on: ['anne', 'gonul', 'baba'], lines: [
      [N, 'Yirmi beş dakika geçiyor. Annen elinde poşetlerle lokantadan çıkıyor ve ilk iş Bozkurt’a bakıyor.'],
      ['anne', 'Annen nerede Necati? Tuvalete gitmişti. Bu kadar sürmez.'],
      ['gonul', 'Bayram kuyruğu vardır. Ben de on beş dakika bekledim.'],
      [N, 'Otuz dakika oluyor. Annen kadınlar tuvaletine girip “Nebahat Hanım” diye sesleniyor. Kabinlerin kapıları bir bir açılıyor.'],
      [N, 'Annen dışarı çıktığında yüzü bembeyaz. Babanın eli cebindeki anahtara gidiyor, sonra ne yapacağını bilemeden orada kalıyor.'],
      ['baba', 'Dağılın. Herkes bir yere baksın. Sen de, hadi!']],
      ipucu: 'Babaannen kaybolmaz. Ama nereden çıktığını bilen bir tek sen olabilirsin.',
      choices: [
        { t: 'Kadınlar tuvaletinin arkasına, personel kapısına bak.', to: 'a8b', set: 'ara_tuvalet' },
        { t: 'Mescide koş. Belki namaz kılıyordur.', to: 'a8b', set: 'ara_mescit' },
        { t: 'Güvenlik kulübesine git, kameralara baktır.', to: 'a8b', set: 'ara_kamera', guven: { baba: +1 } }] },

    a8b: { set: 'kafe', mood: 'gergin', on: ['baris'], lines: [
      [N, 'Tuvaletin arkasında küçük bir personel kapısı var, aralık duruyor. Kapının dibinde bir naftalin parlıyor.', 'ara_tuvalet'],
      [N, 'Mescit boş, seccadelerin üstüne güneş vuruyor. Köşede katlanmış bir lila tülbent duruyor; babaanneninki.', 'ara_mescit'],
      [N, 'Güvenlikteki adam önce “aile izni” diyor, sonra babanın emekli gümrük kartını görünce kayıtları açıyor.', 'ara_kamera'],
      [N, 'Ekranda on bir yirmi üçü gösteren bir görüntü var: babaannen kırmızı bavulu sürükleyerek arka otoparka yürüyor. Hiç acele etmiyor.', 'ara_kamera'],
      [N, 'Arkandan Barış yetişiyor. Nefes nefese, telefonunu uzatıyor.'],
      ['baris', 'Arabamın konumu geldi. Bu tesiste, yirmi dakika önce buradaymış.'],
      [N, 'Bir an göz göze geliyorsunuz. İkiniz de aynı şeyi düşünüyorsunuz ama ikiniz de söylemiyorsunuz.']],
      next: 'g1ara' },

    g1ara: { set: 'kafe', mood: 'gergin', lines: [
      [N, 'Tesisin kafesinde bayram kalabalığı, kaşık sesleri, televizyonda maç özeti var. Babaannen buradan geçtiyse bir şey bırakmıştır.']],
      ipucu: 'Babaannen terzidir. Terzi gittiği yerde ya bir düğme ya bir iplik unutur.',
      oyun: { tur: 'ara', soru: 'Babaannen kafeden geçmiş olmalı. İzini bul.', gerek: 2, hak: 3, noktalar: [
        { yer: 'tezgah', ad: 'Gri sandalyenin altı', t: 'Gri sandalyenin altında lila bir düğme duruyor; babaannenin hırkasından. İpliği temiz kesilmiş, kopmamış.' },
        { yer: 'raf', ad: 'Asma kattaki masa', t: 'Asma kattaki masada tek bir naftalin duruyor. Bu tesiste cebinde naftalin taşıyan bir tek kişi var.' },
        { yer: 'tablo', ad: 'Duvardaki fotoğraf', t: 'Fotoğrafın çerçevesine bir peçete sıkıştırılmış. Üstünde titrek bir el yazısı: “Çay iki, kahve bir. Kaptan şekersiz.”' },
        { yer: 'tabure', ad: 'Kanepe', bos: true, t: 'Kanepede unutulmuş bir kasket var ama bir futbol takımının. Başka birinin derdi.' },
        { yer: 'menu', ad: 'Askılık', bos: true, t: 'Askılıktaki önlüğün cebinden bir havuçlu kek fişi sarkıyor. Babaannen “Havuç tatlı olmaz” der, kekin yanına bile yaklaşmaz.' },
        { yer: 'duvar', ad: 'Beyaz duvar', bos: true, t: 'Duvarın dibinde uyuyan tır şoförü bir gözünü açıyor: “Teyzeyi görmedim.” Sormadın ama sağ olsun.' }],
        sonucMetni: { tamam: 'Bir düğme, bir naftalin, bir peçete. Babaannen kaybolmamış; yol göstermiş.', eksik: 'Kafede bir şey bulamadın. Arkandan biri “Kaptan şekersiz” diye gülüyor.' } },
      choices: [
        { t: 'Babaannenin bıraktığı izleri buldun.', to: 'a9', sonuc: 'tamam', adim: 'f1_yol.iz', set: 'g1_iz' },
        { t: 'Kafede iz bulamadın.', to: 'a9', set: 'g1_iz_yok' }] },

    a9: { set: 'kafe', mood: 'gergin', on: ['baba', 'anne', 'gonul', 'efe', 'baris'], soru: 'Facebook’u açanın sen olduğunu söyleyecek misin?', lines: [
      [N, 'Herkes Bozkurt’un başında toplanıyor. Bagaj açık; kırmızı bavul yok. Ön camda, silecek kolunun altında katlanmış bir kâğıt var.'],
      [N, 'Cebinde bir düğme, bir naftalin ve bir peçete var. Peçeteyi kimseye göstermiyorsun.', 'g1_iz'],
      [N, 'Elin boş. Kafede bir şey bulamadın, ama babaannenin kendi kendine kaybolmadığından eminsin.', 'g1_iz_yok'],
      [N, 'Annen kâğıdı alıyor, elleri titrediği için okuyamıyor. Gönül Hala kâğıdı annenin elinden kapıyor.'],
      ['gonul', '“Evleniyorum. Aramayın. Bayramınız mübarek olsun. Dolmalar soğuk çantada. Nebahat.”'],
      [N, 'Uzun bir sessizlik oluyor. Tesisin hoparlöründen bir anons geçiyor, kimse dinlemiyor. Baban kâğıdı ters çevirip arkasına bakıyor.'],
      ['baba', 'Kiminle? Kimi buldu da evleniyor? Telefon bile kullanamaz o!'],
      [N, 'Barış yanınızda donup kalmış. “Dedem” diyor, sesi zor çıkıyor. “Dedem de dün gece kaçtı.”']],
      ipucu: 'Bu kâğıdın arkasında bir tek senin bildiğin bir şey var. Ne zaman söyleyeceğin her şeyi değiştirir.',
      choices: [
        { t: 'Telefonunu çıkar: “Hüsnü Bey’i Facebook’ta buldu. Hesabı ben açtım.”', to: 'a9b', set: 'k1_not_goster', guven: { baba: +1, nebahat: -1 },
          buyuk: 'Babaannenin hesabını senin açtığını herkese söyledin.' },
        { t: 'Sus. Önce babaanneye ulaş, sonra anlatırsın.', to: 'a9b', set: 'k1_not_sakla', guven: { nebahat: +1, kacis: +1 },
          buyuk: 'Facebook’u senin açtığını sakladın. Babaannenle aranda bir sır var.' },
        { t: 'Babaanneyi ara, hoparlöre al. Herkes duysun.', to: 'a9b', set: 'k1_not_ara', guven: { baba: +1, vasi: +1 },
          buyuk: 'Babaanneni herkesin önünde, hoparlörden aradın.' }] },

    a9b: { set: 'kafe', mood: 'gergin', on: ['baba', 'gonul', 'baris'], lines: [
      [N, 'Ekranı herkese çeviriyorsun. Babaannenin profil fotoğrafı bir gül; arkadaş listesinin en üstünde tek bir isim var: Hüsnü.', 'k1_not_goster'],
      ['baba', 'Sen mi açtın bunu? Annemi internete sen mi soktun?', 'k1_not_goster'],
      ['gonul', 'Abi bağırma çocuğa. Ama sen de! Hiç mi aklına gelmedi?', 'k1_not_goster'],
      [N, 'Baban yüzünü avuçlarına gömüyor, sonra başını kaldırıyor. “En azından söyledin” diyor. Sesi biraz yumuşuyor.', 'k1_not_goster'],
      [N, 'Telefonunu cebinde sıkıyorsun. Kimse sana bakmıyor; herkes kâğıda bakıyor. Barış bir an sana dönüp kaşlarını çatıyor.', 'k1_not_sakla'],
      [N, 'Telefon dört kez çalıyor. Beşincide babaannenin sesi geliyor, arkada motor ve bir erkek sesi var.', 'k1_not_ara'],
      ['nebahat', 'Hoparlörde miyim? Necati, bağırma. Ben iyiyim. Aramayın dedim, siz arıyorsunuz.', 'k1_not_ara'],
      [N, 'Telefon kapanıyor. Baban ikinci kez arıyor; bu sefer “ulaşılamıyor” diyor. Babaannen konumunu da kapatmış.', 'k1_not_ara'],
      [N, 'Annen soğuk çantayı açıyor. Dolmalar orada, dizi dizi. En üstte folyonun üstüne yazılmış bir not var: “Necati’ye az koy, kolesterol.”']],
      next: 'a10' },

    a10: { set: 'kafe', on: ['efe'], son: true, lines: [
      [N, 'Herkes jandarmayı ararken kenara çekilip telefonuna bakıyorsun. Babaannenden bir mesaj var.'],
      [N, 'Babaannen yazıyor: “Sen biliyordun zaten, değil mi? Kimseye söyleme. Bavulu taşıdığın için sağ ol, kollarından öperim.”', 'bavul_tasi'],
      [N, 'Babaannen yazıyor: “Bavulda kumaş yoktu, gelinlik vardı. Kendim diktim. Kızma.”', 'bavul_sor'],
      [N, 'Babaannen yazıyor: “Babana bavulu taşıttın ya, iyi oldu. Ağırdı ama o da öğrensin.”', 'bavul_baba'],
      [N, 'Bir mesaj daha düşüyor: “Hani kızmayacaktın. Ben de sana güvendim.”', 'k1_soz_asla'],
      [N, 'Bir mesaj daha düşüyor: “Ne yapacağımı sordun ya. İşte bunu yapıyorum. Şimdi sen karar ver.”', 'k1_soz_ne'],
      [N, 'Sonra bir fotoğraf geliyor: bir arabanın ön camı, dışarıda tarlalar, torpidonun üstünde bir kaptan kasketi ve yarım simit.'],
      [N, 'Efe yanına geliyor, gözleri kocaman. Ekranını sana çeviriyor.'],
      ['efe', 'Yayın patladı. Dört bin kişi izliyor. Biri bir etiket açmış: BabaanneFirarda.'],
      [N, 'Uzaktan bir jandarma aracının sireni geliyor. Barış hâlâ otoparkın ortasında, boş park yerine bakıyor.']],
      gelecek: 'Jandarma geliyor, Barış’ın arabası kayıp ilanına giriyor ve babaannen her saat başı sana yeni bir fotoğraf yolluyor: her biri bir bilmece.' }
  }
};
