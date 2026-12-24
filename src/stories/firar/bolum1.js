import { N } from '../_ortak.js';

// Babaanne Firarda · Sezonluk dizi · Bölüm 1: "Sabah Beşte Yola Çıkılır"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/FIRAR_KANON.md
// Mekânlar: ev (Bakırköy'deki ev, şafak), sokak (apartman önü, otoyol), iskele (Eskihisar), vapur (feribot içi), kafe (Bereket Tesisleri).
// KARAKTERLER: nebahat, baba, anne, gonul, efe, baris, turan (telefonda).
// Ölçerler: nebahat, baba, efe (güven), baris, nehir (kalp).
// Bu bölümün bayrakları (sonraki bölümler kullanır):
//   bavul_tasi / bavul_sor / bavul_baba       babaannenin kocaman bavulu
//   navi_baba / navi_app / muzik_nebahat      ön koltuk savaşı
//   yayin_izin / yayin_yasak / yayin_katil    Efe'nin canlı yayını
//   hus_sor / hus_gormedin / hus_foto         iskelede telefondaki "Hüsnü" adı
//   turan_kars / turan_sus / turan_saka       Turan Amca'nın tapu telefonu
//   soz_asla / soz_ne / soz_baba              "Bir şey yapsam kızar mısın?"
//   kisa_yol / ana_yol                        babanın kısa yolu
//   baris_konus / baris_yardim / baris_gec    tesisteki yabancı
//   ara_tuvalet / ara_mescit / ara_kamera     babaanneyi nerede aradın
//   not_goster / not_sakla / not_ara          not bulununca

export const cast = {};

export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'f1_yol', ad: 'Bozkurt yola çıkıyor', alt: 'Direksiyon sende. Aileyi, bavulları ve babaanneni Edremit’e kadar götür. Hepsini.',
      adimlar: [{ id: 'bavul', ad: 'Babaannenin bavulunu kendin taşı' }, { id: 'grup', ad: 'Aile grubundaki yangını söndür' }, { id: 'iz', ad: 'Tesiste babaannenin izini bul' }], gerek: 2,
      odul: { guven: { nebahat: +1 }, not: 'Babaannen sana daha çok güveniyor · sezon ipucu: babaannen iz bırakmadan kaçmaz, bilerek bırakır.' } },
    { id: 'f1_yan', ad: 'Hüsnü kim?', yan: true, alt: 'Babaannenin telefonunda bir isim yanıp sönüyor. Kim bu adam?',
      adimlar: [{ id: 'husnu', ad: 'Telefondaki adı fark et' }],
      odul: { not: 'Hüsnü adını aklına yazdın. Babaannen de aklına yazdığını biliyor.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"): soğuk açılış (g1soguk), feribotta aile
    // grubu (g1grup, sohbet), güvertede babaanneyle konum dersi (g1konum, uzun konuşma), tesiste iz (g1ara, ara),
    // köy yolu kararı süreli (a6). Eski düğümler ve bayraklar aynen duruyor.
    g1soguk: { set: 'kafe', mood: 'gergin', soguk: true, lines: [
      [N, 'Bir otoyol tesisi. Öğlen bir buçuk. Gri bir minibüsün camına el yazısıyla bir not yapışmış, köşesi rüzgârda titriyor.'],
      [N, 'Notun altında bir imza: “Nebahat.” Kaputun üstünde alüminyum folyoya sarılmış bir dolma. Kimse dokunmamış.'],
      [N, 'Altı kişi cama bakıyor. Biri jandarmayı arıyor, biri ağlıyor, biri canlı yayında. Sen telefonuna bakıyorsun.'],
      [N, 'Bu cama varmak için önce sabahın beşinde kırk kiloluk bir bavulu dört kat aşağı indirmen gerekecek.']],
      next: 'a0' },

    g1grup: { set: 'vapur', on: ['nebahat'], lines: [
      [N, 'Cebin titriyor. Bir kere, iki kere, on bir kere. Aile grubu uyandı. Aynı salonda, üç metre arayla oturan altı kişi birbirine yazıyor.']],
      ipucu: 'Bu grupta herkes aynı anda konuşur, kimse dinlemez. Bir kişiyi sakinleştir, gerisi kendiliğinden susar.',
      oyun: { tur: 'sohbet', kim: 'gonul', grup: true, baslik: 'Kozluca Yolcuları', soru: 'Aile grubu feribotta alev aldı. Söndür.', akis: [
        ['gonul', 'ARKADAŞLAR ACİL. Annemin bavulu neden bu kadar ağır?'],
        ['efe', 'yayındayım hala, bavul konusu çok tuttu, devam edin'],
        ['anne', 'Sarmaları kim yedi? Saydım, kırk iki tane eksik.'],
        ['gonul', 'Saniye Teyze diyor ki bavulda altın olabilir. Ya da tapu. Saniye Teyze bilir.'],
        { secenek: [
          { t: 'Hala, bavulda kumaş var. Babaannem terzi.', y: 1, cevap: [['gonul', 'Kırk kilo kumaş mı? Kime dikiyor, bütün köye mi?'], ['anne', 'Bırak Gönül, kadın dikiş diker.']] },
          { t: 'Bavulu ben taşıdım, içi beni ilgilendirmez.', y: 0, cevap: [['gonul', 'Seni ilgilendirmez de beni ilgilendirir. Ben kızıyım.']] },
          { t: 'Saniye Teyze’yi de gruba ekleyelim mi?', y: -1, cevap: [['efe', 'EKLEYİN. yayın patlar'], ['anne', 'Sakın.']] }] },
        ['baba', 'Telefonla yazışmayın. Karşı karşıya oturuyoruz.'],
        ['baba', 'Ayrıca sarmaları ben yedim. Dokuz tane. Kırk ikiyi kim yedi bilmiyorum.'],
        { secenek: [
          { t: 'Efe, yayını kapat da grup bir nefes alsın.', y: 1, cevap: [['efe', 'tamam abi. üç dakika. sonra açarım']] },
          { t: 'Babaanneme soralım, o ne diyor?', y: 0, cevap: [['gonul', 'Annem grupta yok. Ben çıkardım. Çok sesli mesaj atıyordu.']] },
          { t: 'Herkes çayını içsin, kimse yazmasın.', y: 1, cevap: [['anne', 'Aferin. Çaylar geliyor.'], ['gonul', 'Ben yine de bir şey olacak diyorum.']] }] }],
        sonucMetni: { iyi: 'Grup sustu. Feribotta altı kişi aynı anda çay içiyor. Tarihî bir an.', orta: 'Grup biraz sustu. Saniye Teyze hâlâ arıyor.', kotu: 'Grup alev aldı. Gönül Hala dört dakikalık sesli mesaj atıyor.' } },
      choices: [
        { t: 'Aile grubunu sakinleştirdin.', to: 'a5', sonuc: 'iyi', adim: 'f1_yol.grup' },
        { t: 'Aile grubu kendi hâlinde kaynadı.', to: 'a5' }] },

    g1konum: { set: 'vapur', on: ['nebahat'], tepki: [
      { satir: 5, secenekler: [{ t: 'Çok tatlısın.', y: 1, ifade: 'gulumse', cevap: 'Tatlı değilim, terziyim.' }, { t: '(gül)', y: 0, ifade: 'kahkaha' }, { t: 'Konuya gel.', y: -1, cevap: 'Geliyorum, acele etme.' }] },
      { satir: 9, secenekler: [{ t: 'Olur tabii.', y: 1, cevap: 'Olur. Bak, sen anlıyorsun.' }, { t: 'Ne sürprizi?', y: 0, ifade: 'saskin', cevap: 'Sürprizin adı söylenmez.' }, { t: 'Bu iş kokuyor.', y: -1, cevap: 'Deniz kokuyor. Başka bir şey yok.' }] }], lines: [
      [N, 'Feribot iskeleye yanaşmadan babaannen telefonunu sana uzatıyor. Ekran parmak izi dolu. Yazı boyutu en büyükte.'],
      ['nebahat', 'Göster bakayım. Şu konum dedikleri nasıl atılıyor?'],
      [N, '“Kime atacaksın babaanne?” diyorsun. Babaannen duymazdan geliyor. Denize bakıyor.'],
      ['nebahat', 'Sen göster. Kime atacağımı ben bilirim.'],
      [N, 'Ataş simgesine basıyorsun. Konum. Haritada mavi bir nokta beliriyor: feribot, deniz ve ortada babaannen.'],
      ['nebahat', 'Bu mavi nokta ben miyim? Ay, ne kadar küçüğüm.'],
      [N, '“Herkes küçük babaanne, harita büyük” diyorsun. Gülüyor. Naftalini cebine koyuyor.'],
      ['nebahat', 'Peki bunu kapatmak? Kimse beni görmesin istersem?'],
      [N, 'Elin bir an duruyor. “Neden kapatasın ki?” diyorsun. Sesin istemeden inceliyor.'],
      ['nebahat', 'Sürpriz yapacaksam diye. Yetmiş dokuzunda insanın sürprizi olmaz mı?'],
      [N, 'Ayarlara giriyorsun. Konum servisleri. Yeşil bir düğme. Babaannen parmağını düğmenin üstünde tutuyor ama basmıyor.'],
      ['nebahat', 'Tamam. Öğrendim. Sen bunu unut. Ben unutmam.']],
      next: 'a6' },

    g1ara: { set: 'kafe', mood: 'gergin', lines: [
      [N, 'Tesisin kafesi. Bayram kalabalığı, kaşık sesleri, televizyonda maç özeti. Babaannen buradan geçtiyse bir şey bırakmıştır. Hep bırakır.']],
      ipucu: 'Babaannen terzidir. Terzi gittiği yerde ya bir düğme ya bir iplik unutur.',
      oyun: { tur: 'ara', soru: 'Babaannen kafeden geçmiş olmalı. İzini bul.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'tezgah', ad: 'Tezgâhın altı', t: 'Yerde lila bir düğme. Babaannenin hırkasından. İpliği temiz kesilmiş, kopmamış. Bunu biri bilerek bırakmış.' },
          { yer: 'raf', ad: 'Kavanoz rafı', t: 'Kavanozların önünde bir naftalin. Yalnız, beyaz, yuvarlak. Bu tesiste naftalin taşıyan bir tek kişi var.' },
          { yer: 'tablo', ad: 'Küçük tablo', t: 'Tablonun çerçevesine bir peçete sıkıştırılmış. Üstünde titrek bir el yazısı: “Çay 2, kahve 1. Kaptan şekersiz.”' },
          { yer: 'tabure', ad: 'Bar taburesi', bos: true, t: 'Taburede biri kasketini unutmuş. Kaptan kasketi değil. Bir futbol takımının. Bu başka birinin dramı.' },
          { yer: 'menu', ad: 'Menü tahtası', bos: true, t: 'Menüde havuçlu kek var. Babaannen havuçlu kek yemez. “Havuç tatlı olmaz” der. Burada değil.' },
          { yer: 'duvar', ad: 'Tuğla duvar', bos: true, t: 'Duvarın dibinde bir tır şoförü uyuyor. Sana bir göz açıyor: “Teyzeyi görmedim abi.” Sormadın ama sağ olsun.' }],
        sonucMetni: { tamam: 'Bir düğme, bir naftalin, bir peçete. Babaannen kaybolmamış. Yol göstermiş.', eksik: 'Kafede bir şey bulamadın. Ama arkandan biri “Kaptan şekersiz” diye gülüyor.' } },
      choices: [
        { t: 'Babaannenin bıraktığı izleri buldun.', to: 'a9', sonuc: 'tamam', adim: 'f1_yol.iz' },
        { t: 'Kafede iz bulamadın.', to: 'a9' }] },

    a0: { set: 'ev', mood: 'safak', bolum: 'Bölüm 1 · Sabah Beşte Yola Çıkılır', on: ['baba', 'nebahat'], lines: [
      [N, 'Olay şu: babaannen bugün kaçacak. Ama bunu henüz kimse bilmiyor. Sen bile.'],
      [N, 'Saat dördü elli beş geçiyor. Bakırköy’deki evde bütün ışıklar yanık, çünkü baban “trafiğe yakalanmayalım” diye herkesi dörtte kaldırdı.'],
      [N, 'Kurban Bayramı’na iki gün var. Plan belli: ailecek Edremit’e, babaannenin köyü Kozluca’ya gidilecek. Her yıl olduğu gibi. Her yıl aynı kavga, aynı sarma, aynı “bu yolu kırk yıldır bilirim”.'],
      [N, 'Bu yıl tek fark var: arabayı sen kullanıyorsun. Babanın ehliyetine ceza puanından üç ay el konuldu. Kendisi hâlâ trafik polisinin haksızlık yaptığını düşünüyor.'],
      ['baba', 'Kırk yıl kaza yapmadım. Kırk yıl! Bir hız kamerası, bir de otobüs yolu, bitti. Devlet bunu görmüyor.'],
      [N, 'Baban koridorda, elinde bir harita. Kâğıt harita. Katlanmış, yıpranmış, üstünde doksanlardan kalma bir çay lekesi. Telefonda navigasyon var, biliyor, ama küs.'],
      [N, 'Babaannen salonda, en iyi lila hırkasıyla oturuyor. İnci küpelerini takmış. Sabahın beşinde inci küpe. Bir terslik var ama daha uykudan uyanmadığın için çözemiyorsun.'],
      [N, 'Ayağının dibinde bir bavul var. Kocaman, kırmızı, tekerlekli. Üç günlük bayram için değil, üç aylık bir dünya turu için hazırlanmış gibi.'],
      [N, 'Bir de şu var: üç hafta önce babaannene Facebook hesabı açan sensin. Profil fotoğrafını sen çektin, balkonda, sardunyaların önünde. Şifresi “Nebahat1945”. Değiştirmesini söyledin, değiştirmedi.'],
      [N, 'O günden beri babaannen telefondan başını kaldırmıyor. Arada bir gülüyor, kimseye göstermiyor. Sana sadece bir şey söyledi: “Eski bir arkadaşı buldum. Kimseye söyleme.”'],
      ['nebahat', 'Bavula dokunma. Ben taşırım. Yetmiş dokuz yaşındayım, bavul taşımayı unutmadım.'],
      [N, 'Bavulu kaldırmaya çalışıyor. Bavul kıpırdamıyor. İçinde ne var, taş mı, ütü mü, çeyiz mi, belli değil.'],
      ['baba', 'Anne, bu ne? Üç gün kalacağız. Üç! Ne koydun bunun içine?'],
      ['nebahat', 'Lazım olur diye koydum. Senin işin değil, Necati.']],
      ipucu: 'Bu bavul bu yolculukta bir kez daha karşına çıkacak. Ona nasıl davrandığın, babaannenin sana ne kadar güveneceğini belirleyecek.',
      choices: [
        { t: 'Hiçbir şey sormadan bavulu kap, merdivenden indir.', to: 'a0b', set: 'bavul_tasi', adim: 'f1_yol.bavul', guven: { nebahat: +1 } },
        { t: '“Babaanne, bu bavulda ne var? Ciddi soruyorum.”', to: 'a0b', set: 'bavul_sor' },
        { t: '“Baba, bu bavul ağır, bir bak istersen.”', to: 'a0b', set: 'bavul_baba', guven: { nebahat: -1, baba: +1 } }] },

    a0b: { set: 'ev', mood: 'safak', on: ['baba', 'nebahat', 'anne'], lines: [
      [N, 'Bavulu kapıyorsun. Belin “abi napıyosun” diye bağırıyor ama ses çıkarmıyorsun. Dört kat merdiven. Apartmanın asansörü bayram yüzünden değil, kaderinden bozuk.', 'bavul_tasi'],
      [N, 'Babaannen arkandan iniyor, elindeki tespihi şıkırdatıyor. Kapıya varınca yanağını sıkıyor: “Sen benim adamımsın.” Adam ne demek, sonra anlayacaksın.', 'bavul_tasi'],
      ['nebahat', 'Kumaş var. Terziyim ben, terzinin bavulunda kumaş olur. Başka soru?', 'bavul_sor'],
      [N, 'Kumaş. Kırk kilo kumaş. Babaannen gözünü kırpmadan söylüyor. Sonra hırkasının cebinden bir naftalin çıkarıp sana uzatıyor, konu kapandı demek bu.', 'bavul_sor'],
      [N, 'Baban bavulu kaldırıyor, yüzü kızarıyor, bavulu bırakıyor. “İçinde mermer var bunun” diyor. Babaannen sana bir bakış atıyor. O bakışta “bunu unutmam” yazıyor.', 'bavul_baba'],
      ['baba', 'Neyse. Ben indiririm. Sırtım tutulursa da bayram boyunca yatarım, siz de bana bakarsınız.', 'bavul_baba'],
      [N, 'Mutfaktan annen çıkıyor. Elinde iki soğuk çanta, bir termos, bir de koca bir tencere. Tencerenin kapağı bantla kapatılmış. Bantla.'],
      ['anne', 'Sarma bu. Yolda acıkırsınız. Bir de börek var, köfte var, haşlanmış yumurta var. Bir de Saniye Teyzen için kurabiye.'],
      ['baba', 'Hanım, Edremit’e gidiyoruz, Sibirya’ya değil. Yolda lokanta var.'],
      ['anne', 'Lokantanın yemeği yemek mi Necati? Geçen sene o pideden sonra iki gün ne oldu, hatırlatayım mı?'],
      [N, 'Baban hatırlamak istemiyor. Kimse istemiyor. O pide aile tarihine “Afyon Olayı” diye geçti.'],
      [N, 'Telefonun titriyor. Gönül Hala yazıyor: “Yola çıktık. Efe uyumadı, sabaha kadar oyun oynamış. On dakikaya ordayız. Sarmaları unutmayın.”'],
      [N, 'On dakika demek, bu ailede kırk dakika demek. Baban saatine bakıyor ve içinden bir şey sayıyor. Muhtemelen sabrını.']],
      next: 'a1' },

    a1: { set: 'sokak', mood: 'safak', on: ['baba', 'gonul', 'efe'], lines: [
      [N, 'Apartmanın önü. Hava hâlâ lacivert. Martılar çöp konteynerinin başında toplantı yapıyor.'],
      [N, 'Babanın gri minibüsü kaldırımın kenarında duruyor. 2009 model. Adı Bozkurt. Bu adı baban koydu, kimse itiraz edemedi.'],
      [N, 'Bozkurt’un bagajı açık. İçine bavullar, soğuk çantalar, tencere, bir mangal, iki katlanır sandalye ve bir halı sığacak. Halı neden var, kimse bilmiyor. Her yıl gidiyor, her yıl geri geliyor.'],
      [N, 'Kırk beş dakika sonra Gönül Hala’nın arabası köşeyi dönüyor. Kornaya basa basa. Sabahın beşinde. Bütün mahalle uyanıyor, iki balkonda ışık yanıyor.'],
      ['gonul', 'Geldik! Trafik vardı. Hayır yoktu aslında, Efe’yi kaldıramadım. Necati, sarmalar nerede?'],
      [N, 'Gönül Hala babanın kız kardeşi. Saçı kızıl, bu ay daha da kızıl. Boşandığından beri her şeyin arkasında bir plan arıyor. Bulamazsa kendisi bir tane uyduruyor.'],
      [N, 'Arkasından Efe iniyor. On yedi yaşında, kapüşonu kafasında, telefonu elinde. Sana bakmadan elini kaldırıyor. Bu onun için kucaklaşma demek.'],
      ['efe', 'Selam. Wi-Fi olacak mı köyde? Geçen sene bir çizgi vardı, o da kooperatifin önünde.'],
      [N, 'Gönül Hala’nın arabası benzin yaktığı için hep beraber Bozkurt’a biniliyor. Yedi kişilik araba, altı kişi, bir tencere, bir halı. Matematik tutmuyor ama aile tutuyor.'],
      [N, 'Sonra büyük soru geliyor. Bu ailede her yolculuğun başında aynı savaş çıkar: ön koltuk.'],
      ['baba', 'Ön koltuğa ben otururum. Yol bende. Navigasyon falan istemem, sizi Bergama’ya götürüyor o alet.'],
      ['gonul', 'Abi sen geçen sene bizi Balıkesir’in içine soktun. Üç saat bir kavşakta döndük.'],
      ['nebahat', 'Ben öne oturmak istemem. Ama müziği ben seçerim. Yetmiş dokuz yaşındayım, bayram yolunda haber dinlemem.'],
      [N, 'Herkes sana bakıyor. Direksiyon sende, kuralı da sen koyacaksın. Bayram yolunda en büyük güç, anahtarı tutanındır.']],
      ipucu: 'Ön koltuğu kime verdiğin, yolun nereden gideceğini ve arabada kimin sesinin çıkacağını belirler.',
      choices: [
        { t: '“Baba, sen öne geç. Yol sende, harita sende.”', to: 'a1b', set: 'navi_baba', guven: { baba: +1 } },
        { t: '“Navigasyonu açıyorum. Kimse küsmesin, kadın sesi karar versin.”', to: 'a1b', set: 'navi_app', guven: { baba: -1 } },
        { t: '“Babaanne, müzik senin. Baba, haritayı arkadan okursun.”', to: 'a1b', set: 'muzik_nebahat', guven: { nebahat: +1 } }] },

    a1b: { set: 'sokak', mood: 'safak', on: ['baba', 'nebahat', 'efe'], lines: [
      [N, 'Baban öne oturuyor. Haritayı dizine yayıyor, gözlüğünü takıyor, emniyet kemerini iki kere çekip kontrol ediyor. Uçağa biniyormuş gibi.', 'navi_baba'],
      ['baba', 'Eskihisar’dan feribot. Sonra Bursa yolu. Sonra ben söylerim. Sağ şeride geç, sağ şeride.', 'navi_baba'],
      [N, 'Henüz otoparktan çıkmadınız. Ama baban sağ şeride geç diyor. Bu yolculuk uzun olacak.', 'navi_baba'],
      [N, 'Telefonu torpidonun üstüne yerleştiriyorsun. Navigasyon açılıyor. Kadın sesi “Rota oluşturuluyor” diyor. Baban kollarını kavuşturuyor.', 'navi_app'],
      ['baba', 'Rota oluşturuluyor. Ben bu yolu bu kadın doğmadan biliyordum.', 'navi_app'],
      [N, 'Annen öne geçiyor. Baban arkada, Efe’yle babaannenin arasında, kolları kavuşuk, haritası hâlâ cebinde. Arada bir çıkarıp kokluyor gibi bakıyor.', 'navi_app'],
      [N, 'Babaannen öne değil ama ortaya, tam senin arkana oturuyor. Çantasından bir flaş bellek çıkarıyor. Üstünde yapışkan kâğıt: “YOL.”', 'muzik_nebahat'],
      [N, 'İlk şarkı başlıyor. Altmışlardan bir aşk şarkısı. Babaannen pencereden dışarı bakıyor ve dudakları kıpırdıyor. Bütün sözleri biliyor.', 'muzik_nebahat'],
      ['baba', 'Bu ne anne? Bunu hiç dinlemezdin sen.', 'muzik_nebahat'],
      ['nebahat', 'Dinlerdim. Sen doğmadan dinlerdim.', 'muzik_nebahat'],
      [N, 'Bozkurt hırıldayarak çalışıyor. Ön panelde bir ışık yanıp sönüyor. Baban “o hep yanar, önemli değil” diyor. On iki yıldır yanıyor.'],
      [N, 'Efe telefonu kaldırıyor. Kamerası açık, kırmızı nokta yanıyor. Ekranda başlık hazır bile: “BAYRAM YOLU VLOG 1 · AİLEMLE 12 SAAT (KURTARIN BENİ)”.'],
      ['efe', 'Abi bi saniye. Canlıya geçiyorum. Herkes el sallasın. Babaanne, takipçilerime bir şey söyle.']],
      next: 'a2' },

    a2: { set: 'sokak', on: ['efe', 'gonul', 'nebahat'], lines: [
      [N, 'Sahil yolu. Saat beş buçuk. İstanbul’da sabahın beş buçuğunda trafik olmaz sanırsın. Olur. Herkes senin gibi düşünmüş.'],
      [N, 'Efe telefonu herkesin yüzüne tutuyor. Yayında on iki kişi var. Biri yazıyor: “abi teyze çok tatlı”. Biri yazıyor: “tencerede ne var”.'],
      ['gonul', 'Efe, kapat şunu. Ailenin mahremiyeti var. Hem kim izliyor bunu sabahın körü?'],
      ['efe', 'On iki kişi anne. On üç oldu. On üçüncüsü babam.'],
      [N, 'Araba bir an sessizleşiyor. Gönül Hala camdan dışarı bakıyor. Boşanmanın üstünden bir yıl geçti ama eniştenin adı geçince arabanın içi hâlâ soğuyor.'],
      ['nebahat', 'Bırak çocuğu Gönül. Bizi izlesinler. Yetmiş dokuz yaşında ilk defa televizyona çıkıyorum.'],
      ['efe', 'Televizyon değil babaanne. Canlı yayın.'],
      ['nebahat', 'Neyse ne. Saçım iyi mi?'],
      [N, 'Babaannen kameraya dönüp gülümsüyor. Gülümsemesi biraz fazla geniş. Biraz fazla mutlu. Sanki biri onu izliyor ve o da bunu biliyor.'],
      [N, 'Efe sana dönüyor. Sürücüsün, büyüksün, bu arabada şu an en çok sözü geçen kişi sensin. Efe izin bekliyor, ama izin vermezsen de yayına devam edeceğini ikiniz de biliyorsunuz.']],
      ipucu: 'Efe’nin kamerası bu bayram çok şey görecek. Ona ne dediğin, Efe’nin sana ne kadar güveneceğini ve ileride kimlerin seni izleyeceğini belirler.',
      choices: [
        { t: '“Aç, aç. Ama trafikte bana tutma, ceza yazarlar.”', to: 'a2b', set: 'yayin_izin', guven: { efe: +1 } },
        { t: '“Efe, kapat. Aile yolculuğu bu, dizi değil.”', to: 'a2b', set: 'yayin_yasak', guven: { efe: -1 } },
        { t: 'Kameraya dön: “Selam millet, bugün size bir aileyi nasıl sağ salim köye götürürüm, onu göstereceğim.”', to: 'a2b', set: 'yayin_katil', guven: { efe: +1 } }] },

    a2b: { set: 'sokak', on: ['efe', 'baba'], lines: [
      [N, 'Efe telefonu cama sabitliyor. Yayında yirmi dört kişi. Biri sarmaları soruyor, biri “şoför kimmiş” diye yazıyor. Şoför sensin, artık internette de.', 'yayin_izin'],
      ['efe', 'Abi sen en iyisisin. Bayramdan sonra seni etiketlerim, takipçi kasarsın.', 'yayin_izin'],
      [N, 'Efe gözlerini deviriyor, telefonu kapatıyor. Sonra kapüşonunu indirip uyuyormuş gibi yapıyor. Ama ekranın ışığı kapüşonun içinden sızıyor. Yayın kapanmadı, sadece gizlendi.', 'yayin_yasak'],
      ['gonul', 'Aferin. Biri bu çocuğa hayır desin. Ben diyorum, dinlemiyor.', 'yayin_yasak'],
      [N, 'Yayına el sallıyorsun. Yorumlar akıyor: “şoför komik”, “abla/abi direksiyondan konuşma”, “kurtarın bizi diye başlık atmış ama mutlu”. Efe kahkaha atıyor, ilk defa kapüşonunu indiriyor.', 'yayin_katil'],
      ['efe', 'Tamam. Bu iş tuttu. Sen benim ortağımsın artık.', 'yayin_katil'],
      [N, 'Baban önde ya da arkada, nerede oturuyorsa oradan homurdanıyor: “Bunlar hep kayıt altında. Sonra devlet dinliyor.” Hangi devlet, neden dinlesin, belli değil.'],
      [N, 'Köprüyü geçiyorsunuz. Güneş, Kartal’ın üstünden pembe pembe doğuyor. Babaannen camı biraz açıyor, rüzgâr inci küpelerini sallıyor.'],
      [N, 'Telefonu ikide bir titriyor. Babaannenin telefonu. Her titremede ekrana bakıp gülümsüyor. Sonra ekranı göğsüne bastırıyor, kimse görmesin diye.'],
      [N, 'Dikiz aynasından görüyorsun. Bir kez, bir saniye, ekran aydınlanıyor. Bir bildirim. Bir isim. Görmüyorsun. Daha doğrusu, görmek istemiyorsun.']],
      next: 'a3' },

    a3: { set: 'iskele', mood: 'safak', on: ['nebahat'], lines: [
      [N, 'Eskihisar iskelesi. Feribot kuyruğu. Önünde kırk araba var, hepsinin bagajı Bozkurt kadar dolu. Bir arabanın tavanına kuzu bağlanmış. Canlı değil, plastik. Herhalde.'],
      [N, 'Feribot yarım saat sonra. Herkes iniyor. Baban çay ocağına koşuyor, annen sarmaları açıp açmamak arasında gidip geliyor, Gönül Hala telefonda Saniye Teyze’ye yolculuğun ilk raporunu veriyor.'],
      [N, 'Babaannen iskelenin ucuna yürüyor. Denize bakıyor. Lila hırkası rüzgârda uçuşuyor. Bir film karesi gibi. Yetmiş dokuz yaşında bir kadın ve Marmara.'],
      [N, 'Yanına gidiyorsun. Elinde telefon var. Ekran açık. Bu sefer sen görmeden kapatmaya fırsatı olmuyor.'],
      [N, 'Ekranda bir sohbet. En üstte bir isim: “Hüsnü 🌹”. Gül emojisini babaannen kendisi koymuş. Sen öğretmedin. Kendi kendine öğrenmiş.'],
      [N, 'Son mesaj, iki dakika önce gelmiş: “Feribottan inince ararım. Yorulma. Hepsi hazır.”'],
      [N, 'Hepsi hazır. Ne hazır? Kim hazır? Babaannen telefonu hırkasının cebine koyuyor, sana dönüyor. Yüzünde suçüstü yakalanmış bir çocuk ifadesi.'],
      ['nebahat', 'Ne bakıyorsun öyle? Deniz bu. Hiç deniz görmedin mi?'],
      [N, 'Martı bağırıyor. Feribot düdüğü uzaktan ötüyor. Babaannen yüzüne bakıyor ve bekliyor. Ne soracaksın, merak ediyor.']],
      ipucu: 'Bazı sorular sorulunca geri alınmaz. Bazı fotoğraflar da öyle.',
      choices: [
        { t: '“Hüsnü kim babaanne? Facebook’taki arkadaş mı?”', to: 'a3b', set: 'hus_sor', adim: 'f1_yan.husnu' },
        { t: 'Hiçbir şey görmemiş gibi yap. “Martılar ne kadar büyük, değil mi?”', to: 'a3b', set: 'hus_gormedin', guven: { nebahat: +1 } },
        { t: 'Babaannen denize dönünce, telefonunla ekranın fotoğrafını çek. Lazım olabilir.', to: 'a3b', set: 'hus_foto', adim: 'f1_yan.husnu', guven: { nebahat: -1 } }] },

    a3b: { set: 'iskele', mood: 'safak', on: ['nebahat'], lines: [
      [N, 'Babaannen bir an susuyor. Sonra gülüyor. Gülüşünde yirmi yaşında bir kız var.', 'hus_sor'],
      ['nebahat', 'Hüsnü bir kaptan. Ayvalık’ta vapur kullanırdı. Ben on dokuz yaşındayken. Neyse. Eski hikâye. Babana söyleme, kalbine iner.', 'hus_sor'],
      [N, 'Eski hikâye. Ama mesajda “hepsi hazır” yazıyor. Eski hikâyeler genelde bir şey hazırlamaz.', 'hus_sor'],
      ['nebahat', 'Büyük. Hepsi büyük. Bir de çok konuşuyorlar, insanlar gibi.', 'hus_gormedin'],
      [N, 'Babaannen koluna giriyor. Hiçbir şey sormadığın için. Sıkıca. Kimseye söylemediğin bir sırrın sahibi olduğunu bu tutuştan anlıyorsun.', 'hus_gormedin'],
      [N, 'Telefonun sessiz değil. Deklanşör sesi çıkıyor. Klik. Babaannen dönüyor. Göz göze geliyorsunuz.', 'hus_foto'],
      ['nebahat', 'Benim fotoğrafımı mı çektin? Bari önceden söyleseydin, rujumu sürerdim.', 'hus_foto'],
      [N, 'Fotoğraf galerinde duruyor: “Hüsnü 🌹. Feribottan inince ararım. Hepsi hazır.” Babaannen fark etti mi, etmedi mi, bilmiyorsun. Ama koluna girmiyor. Önden yürüyor.', 'hus_foto'],
      [N, 'Feribot yanaşıyor. Kocaman ağzını açıyor, arabalar içine birer birer giriyor. Sen Bozkurt’u sürerken baban rampa boyunca “yavaş, yavaş, dur, gel, gel, dur” diye bağırıyor.'],
      [N, 'Görevli sana el kol işaretleri yapıyor, baban arkadan başka işaretler yapıyor. İki işaret çelişiyor. Bozkurt bir ara iki arabanın arasında sıkışıp kalıyor. Kimse ölmüyor. Şimdilik.']],
      next: 'a4' },

    a4: { set: 'vapur', on: ['baba', 'anne', 'nebahat', 'gonul'], lines: [
      [N, 'Feribotun salonu. Plastik koltuklar, ince belli bardaklarda çay, simit. Bir televizyonda sabah haberleri: bayram trafiği, otoyolda yoğunluk, “sürücüler dikkatli olsun”.'],
      [N, 'Annen sonunda dayanamıyor ve sarma tenceresini açıyor. Bant çözülürken bütün salon dönüp bakıyor. Yan masadaki bir aile tabağını uzatıyor. Annen mutlu.'],
      ['anne', 'Buyurun, buyurun. Zeytinyağlı. Sabah dörtte sardım.'],
      [N, 'Tam o sırada babanın telefonu çalıyor. Ekranda “Turan Abim” yazıyor. Baban telefona bakıyor, yüzü bir an geriliyor, sonra açıyor. Hoparlöre basmış farkında değil.'],
      ['turan', 'Necati! Bayramınız şimdiden mübarek. Yoldasınız değil mi? Annem iyi mi?'],
      ['baba', 'İyi abi, iyi. Feribottayız.'],
      ['turan', 'Güzel güzel. Bir şey diyecektim. Bu bayram annemin tapu işlerini konuşalım. Zeytinlik, ev falan. Yaşı geldi artık. Bir düzene koyalım. Ben hepsini hallederim, siz yorulmayın.'],
      [N, 'Masada bir sessizlik oluyor. Çay kaşıkları duruyor. Gönül Hala kaşlarını kaldırıyor, ilk defa ağzını açmıyor.'],
      [N, 'Babaannen çayını bırakıyor. Bardağı tabağa koyarken bir ses çıkıyor, ince ve keskin. Hoparlörden gelen ses onun hakkında konuşuyor, o da masada oturuyor. Sanki orada değilmiş gibi.'],
      ['turan', 'Necati? Duyuyor musun? Annem yanında mı?'],
      [N, 'Baban sana bakıyor. Annen sana bakıyor. Babaannen pencereden denize bakıyor ama kulakları senin üstünde. Telefon masanın ortasında, hoparlör açık, Turan Amca bekliyor.']],
      ipucu: 'Babaannen bu masada kimin onun yanında durduğunu not ediyor. Turan Amca da öyle.',
      choices: [
        { t: 'Telefona eğil: “Amca, babaannem burada. Tapusunu kendisi konuşur.”', to: 'a4b', set: 'turan_kars', guven: { nebahat: +1, baba: -1 } },
        { t: 'Bir şey deme. Bu büyüklerin işi.', to: 'a4b', set: 'turan_sus' },
        { t: '“Amca feribot sallanıyor, sesin gidiyor... alo? Alo?” deyip telefonu kapat.', to: 'a4b', set: 'turan_saka', guven: { nebahat: +1 } }] },

    a4b: { set: 'vapur', on: ['baba', 'nebahat', 'gonul'], lines: [
      [N, 'Telefonun öbür ucunda bir duraklama. Turan Amca’nın gülüşü geliyor, biraz geç, biraz yapay.', 'turan_kars'],
      ['turan', 'Tabii tabii. Annemin hakkı. Ben de onu diyorum zaten. Neyse, gelince konuşuruz. Gözlerinden öperim.', 'turan_kars'],
      [N, 'Baban telefonu kapatıyor ve sana sert bir bakış atıyor. “Abime öyle konuşulmaz” diyor. Ama babaannen masanın altından elini dizine koyuyor. Kuru, sıcak, iki kere vuruyor. Teşekkür.', 'turan_kars'],
      [N, 'Kimse bir şey demiyor. Baban “tamam abi, gelince konuşuruz” diyor ve kapatıyor. Babaannen çayını bitiriyor, bardağı ters çeviriyor. Fal kapatır gibi. Ama kimse fal bakmayacak.', 'turan_sus'],
      [N, 'Masada konuşulmayan şey çaydan daha sıcak. Babaannen sana bir kere bakıyor. Bakışında kızgınlık yok, hayal kırıklığı da yok. Sadece bir not: “Tamam. Sen de susanlardansın.”', 'turan_sus'],
      [N, 'Telefonu alıp kulağına götürüyorsun, cızırtı sesi çıkarıyorsun, “alo, alo, çekmiyor amca” diyorsun, kapatıyorsun. Gönül Hala kahkahayı basıyor. Yan masadaki aile bile gülüyor.', 'turan_saka'],
      ['nebahat', 'Feribot sallanıyor, ne yapalım. Allah’ın denizi.', 'turan_saka'],
      [N, 'Baban bir şey diyecek oluyor, sonra vazgeçiyor. Bıyığının altında bir şey kıpırdıyor. Belki gülüyor. Belki küfrediyor. Bu ailede ikisi aynı yüzle yapılır.', 'turan_saka'],
      [N, 'Gönül Hala eğilip fısıldıyor, ama Gönül Hala’nın fısıltısı normal insanın konuşmasıdır: “Turan abim bir şey çeviriyor. Ben sezerim. Boşanmamda da sezmiştim.”'],
      ['gonul', 'Annemin zeytinliğine göz dikti bu. Bakın, söylüyorum. Sonra “Gönül demişti” dersiniz.'],
      ['baba', 'Gönül, saçmalama. Abim o. Kırk yıldır köyde annemin işlerine o bakıyor.'],
      ['gonul', 'Bakıyor tabii. Bakmak başka, almak başka.'],
      [N, 'Babaannen kalkıyor. “Güverteye çıkıyorum, hava alacağım” diyor. Sana başıyla işaret ediyor. Gel demek bu.']],
      next: 'a4c' },

    a4c: { set: 'vapur', on: ['nebahat', 'anne', 'efe'], lines: [
      [N, 'Yan masada bir amca var. Yetmişlerinde, jöleli beyaz saç, kravatlı. Bayram yoluna kravatla çıkan adam ya damattır ya emekli müdür. Bu emekli müdür. Sarmaların kokusunu alınca sandalyesini iki karış yaklaştırıyor.'],
      ['anne', 'Buyurun amca, siz de alın. Zeytinyağlı.'],
      [N, 'Amca bir sarma alıyor. Ama babaannene bakarak yiyor. Sarmayı çiğnerken kaşlarını oynatıyor. Yetmiş dört yaşında bir adamın kaş oynatması tehlikeli bir şey. Bir kaş fazla kalkarsa geri inmeyebilir.'],
      [N, 'Amca soruyor: hanımefendi yalnız mı seyahat ediyor? Bu sarmaları kendisi mi sardı? Eşi rahmetli mi oldu? Üç soru, bir nefeste. Emekli müdürler soru sormayı emekliliğe ayırmıştır.'],
      ['nebahat', 'Sarmayı gelinim sardı. Ben terziyim, ben dikerim. Eşim rahmetli. Ama ben nişanlıyım.'],
      [N, 'Masada çay kaşıkları ikinci kez duruyor. Bu sefer daha uzun. Annen sarma tenceresinin kapağını havada tutuyor. Gönül Hala telefonunu indiriyor. Efe’nin kamerası kendiliğinden babaannene dönüyor.'],
      ['efe', 'Nişanlı mı? Babaanne? Yayında beş yüz kişi var şu an. Biri “TEYZE NİŞANLIYMIŞ” diye büyük harfle yazdı.'],
      ['nebahat', 'Lafın gelişi. Adam rahatsız ediyor, kurtulmak için söyledim. Siz de hemen inanıyorsunuz. Bu aile bir şaka bile kaldırmıyor.'],
      [N, 'Amca sandalyesini iki karış geri çekiyor. Kravatını düzeltiyor. “Tebrik ederim” diyor, kimseye bakmadan. Babaannen çayını yudumluyor. Elleri titremiyor. Sadece sol eli, yüzük parmağı, bir kere kıpırdıyor.'],
      [N, 'Sen o parmağa bakıyorsun. Yüzük yok. Ama parmakta ince, beyaz bir iz var. Kırk yıl önce bir yüzük çıkarılmış ya da yeni bir yüzük denenmiş. Terzinin parmağı ölçüyü unutmaz.'],
      ['anne', 'Anne, şaka mıydı gerçekten? Ben kalbimden gidiyordum.'],
      ['nebahat', 'Şaka Sevda. Ye sarmanı. Soğuk soğuk güzel.']],
      next: 'g1grup' },

    a5: { set: 'vapur', on: ['nebahat'], lines: [
      [N, 'Güverteye çıkan merdivenin başında, rüzgârın içinde duruyorsunuz. Babaannen hırkasına sarılmış. Denizden tuz kokusu geliyor, motorun mazot kokusuyla karışık.'],
      [N, 'Bir süre konuşmuyor. Sonra çantasından bir naftalin çıkarıyor, avucunda evirip çeviriyor. Sinirlenince ya da heyecanlanınca hep yapar. Naftalin onun tespihi.'],
      ['nebahat', 'Bak sana bir şey soracağım. Düşünmeden cevap vereceksin.'],
      ['nebahat', 'Ben bir şey yapsam. Böyle, kimsenin beklemediği bir şey. Yetmiş dokuz yaşında bir kadının yapmaması gereken bir şey. Bana kızar mısın?'],
      [N, 'Rüzgâr saçlarını dağıtıyor ama babaannen gözünü senden ayırmıyor. Gözlükleri buğulanmış. Bu bir şaka değil. Bunu bir sorudan çok bir izin isteği gibi soruyor.'],
      [N, 'Aklına “Hüsnü 🌹” geliyor. “Hepsi hazır.” Kırk kiloluk bavul. Sabahın beşinde inci küpeler.'],
      [N, 'Bir şeyler birleşiyor ama tam birleşmiyor. Babaannen bekliyor. Feribot düdüğü bir kez daha ötüyor, iskele görünüyor.']],
      ipucu: 'Babaannen bir söz istiyor. Verdiğin söz yolun geri kalanında sana hatırlatılacak.',
      choices: [
        { t: '“Asla kızmam babaanne. Ne yaparsan yap.”', to: 'a5b', set: 'soz_asla', guven: { nebahat: +1 } },
        { t: '“Ne yapacaksın? Önce bir söyle, sonra karar veririm.”', to: 'a5b', set: 'soz_ne' },
        { t: '“Babama sor. Ben bu işlere karışmam.”', to: 'a5b', set: 'soz_baba', guven: { nebahat: -1 } }] },

    a5b: { set: 'vapur', on: ['nebahat'], lines: [
      [N, 'Babaannen gülüyor. Gözlerinin kenarları kırışıyor. Naftalini cebine koyuyor, iki elinle yüzünü tutuyor.', 'soz_asla'],
      ['nebahat', 'Bu sözü unutma. Ben unutmam. Yetmiş dokuz yıldır hiçbir sözü unutmadım.', 'soz_asla'],
      ['nebahat', 'Söylersem karar vermezsin, karar verdirtirler. Sen de babana söylersin. O da Turan’a söyler. Ben bunu bilirim.', 'soz_ne'],
      [N, 'Babaannen başını sallıyor. Sana kızmıyor. Sadece anlaşılmamış birinin yorgunluğuyla gülümsüyor. Sonra elini omzuna koyuyor: “Ama sordun. Bu da bir şey.”', 'soz_ne'],
      ['nebahat', 'Babana. Tabii. Elli sekiz yaşında bir adam, annesine izin verecek. Tamam.', 'soz_baba'],
      [N, 'Babaannen başka bir şey demiyor. Hırkasının düğmelerini ilikliyor, en üsttekine kadar. Bir kapıyı kapatır gibi.', 'soz_baba'],
      [N, 'Merdivenden biri çıkıyor. Efe. Telefonu elinde, yüzü bembeyaz.'],
      ['efe', 'Abi, yayında biri yazdı. “Teyzenin bavulunda gelinlik var, ben gördüm, bagaj açıkken.” Ne diyor bu?'],
      [N, 'Babaannen kahkahayı basıyor. Uzun, yüksek, biraz da sinirli. “İnternet” diyor. “İnsanlar her şeyi uyduruyor.”'],
      [N, 'Sonra merdivenden aşağı iniyor. Hızlı. Yetmiş dokuz yaşında bir kadın için çok hızlı.'],
      [N, 'Efe sana bakıyor. Sen Efe’ye bakıyorsun. Gelinlik. Kırk kilo. Terzinin bavulu. Bir şey birleşiyor ama hâlâ tam değil.']],
      next: 'g1konum' },

    a6: { sure: 9, set: 'sokak', on: ['baba', 'anne', 'gonul'], lines: [
      [N, 'Topçular’dan çıkıyorsunuz. Bursa yolu. Otoyol ağır, ama akıyor. Ön panelde o ışık yanıp sönmeye devam ediyor.'],
      [N, 'Yarım saat sonra trafik duruyor. Tamamen. Önünde kilometrelerce kırmızı stop lambası. Bir kamyonun arkasında yazıyor: “Acele eden ecele gider.” Kimse acele edemiyor zaten.'],
      [N, 'Annen sarma dağıtıyor. Gönül Hala Saniye Teyze’yle üçüncü telefon görüşmesinde. Efe yayında, başlığı değiştirmiş: “TRAFİKTE 3. SAAT. TEYZEMİN BAVULUNDA GELİNLİK Mİ VAR?”'],
      ['baba', 'Ben bir yol biliyorum. Şuradan sağa, köy yolu. Kırk dakika kazandırır. Doksan altıda hep oradan giderdik.'],
      ['anne', 'Necati, doksan altıda o yolda bir köprü vardı. Hâlâ var mı, bilmiyoruz.'],
      ['baba', 'Köprü dediğin otuz yılda nereye gidecek hanım? Köprü bu, kaçmaz.'],
      ['gonul', 'Abi geçen sene de “kestirme” dedin, bir köpek sürüsünün içinde kaldık.'],
      [N, 'Herkes sana bakıyor. Direksiyon sende. Sağda, toprak bir yol kıvrılarak tarlaların arasına giriyor. Tabelası yok. Bir ağacın gövdesine el yazısıyla “Bursa” yazılmış. Altına başka biri “değil” eklemiş.']],
      ipucu: 'Kestirme yollar her zaman kısa değildir. Ama babanla aranda bir şeyi kısaltabilir.',
      choices: [
        { t: 'Babanı dinle, sağa kır. Köy yolu.', to: 'a6b', set: 'kisa_yol', guven: { baba: +1 } },
        { t: '“Otoyolda kalıyoruz baba. Trafik açılır.”', to: 'a6b', set: 'ana_yol', varsayilan: true }] },

    a6b: { set: 'sokak', on: ['baba', 'anne', 'nebahat'], lines: [
      [N, 'Sağa kırıyorsun. Bozkurt toprak yolda zıplıyor, tencerenin kapağı bir kere havaya kalkıyor. Annen kapağa atlıyor, sarmaları kurtarıyor.', 'kisa_yol'],
      [N, 'Yol kıvrılıyor, kıvrılıyor. Bir köyün içinden geçiyorsunuz. Kahvehanenin önündeki amcalar dönüp bakıyor. Bir tanesi el sallıyor. Baban da el sallıyor. Tanışıyorlarmış gibi.', 'kisa_yol'],
      [N, 'Köprü yerinde. Yeni bile yapılmış. Baban arkasına yaslanıyor, yüzünde kırk yıllık bir zafer. “Ne dedim ben?” diyor. “Ne dedim?”', 'kisa_yol'],
      ['baba', 'Bak, bu yolu bilirim ben. Babam da bilirdi. Bu yolda babamla karpuz satmaya giderdik.', 'kisa_yol'],
      [N, 'Baban bir an susuyor. Rahmetli dedenden pek bahsetmez. Baban on yaşındayken ölmüş. Babaannen onu tek başına büyütmüş, terzi makinesinin başında. Bu yüzden baban annesinin üstüne titrer. Biraz fazla titrer.', 'kisa_yol'],
      [N, 'Otoyolda kalıyorsun. Trafik açılmıyor. Kırk dakika sonra, babanın bahsettiği köy yolundan çıkan arabalar sizin önünüze katılıyor. Baban tek kelime etmiyor. Etmesine gerek yok.', 'ana_yol'],
      ['baba', 'Neyse. Sen bilirsin. Sen sürüyorsun.', 'ana_yol'],
      [N, 'Baban sana küsmüş gibi değil. Daha kötüsü, kendine küsmüş gibi. Haritasını katlayıp cebine koyuyor. Bir daha çıkarmıyor.', 'ana_yol'],
      [N, 'Arka koltukta babaannen yine telefonla meşgul. Bu sefer yazmıyor, okuyor. Okudukça yüzü değişiyor. Sonra bir mesaj yazıyor, çok kısa. Gönder tuşuna basıyor ve gözlerini kapatıyor.'],
      ['nebahat', 'Bir mola verelim. Lavaboya gideceğim. Yetmiş dokuz yaşındayım, mesanem otoyol beklemiyor.'],
      ['anne', 'Bereket Tesisleri var ileride. Orada pidesi iyiymiş. Saniye söyledi.'],
      ['baba', 'Pide yok! Afyon Olayı’nı unuttun mu?']],
      next: 'a6c' },

    a6c: { set: 'sokak', on: ['gonul', 'anne', 'efe'], lines: [
      [N, 'Gönül Hala’nın telefonu yine çalıyor. Saniye Teyze. Annenin kardeşi, ama Gönül Hala’yla annenden daha çok konuşur. Bayram yolunda bu iki kadının hattı açık kalır, bir haber ajansı gibi.'],
      ['gonul', 'Saniye, hoparlöre alıyorum, herkes duysun. Söyle bakalım, sizin taraf ne âlemde?'],
      [N, 'Saniye Teyze anlatıyor: kendi kocası İzmit’te bir benzinlikte üç kilo lokum almış, ikisini yolda yemiş. Komşunun kızı nişanlanmış, damat “bilgisayarcı”, kimse ne iş yaptığını bilmiyor. Bir de Kozluca’dan haber: Turan Amca köyde herkese “annemin işlerini bu bayram çözeceğiz” demiş.'],
      ['anne', 'Ne işi Saniye? Ne çözecekmiş?'],
      [N, 'Saniye Teyze bilmiyor. Ama bilmediği bir şeyi on dakika anlatabiliyor. Kooperatifte bir şey konuşulmuş. Turan’ın zeytinyağı markası batmış diyorlar. Batmamış diyorlar. Bir kamyon şişe geri gelmiş diyorlar. Kamyon değil minibüsmüş.'],
      ['efe', 'Teyze, Turanoil batmış mı? Okulda bir çocuk o yağın reklamını yapıyordu, sponsorluk almış. Üç gün sonra sponsor kaçtı dedi.'],
      [N, 'Arabada bir an sessizlik. Babaannen arka koltukta telefonunu kucağına bırakıyor. Dinliyor. Gözleri kapalı ama dudakları kıpırdıyor. Hesap yapıyor. Terziler kumaşı da parayı da kafadan ölçer.'],
      ['gonul', 'Bakın, dedim size. Feribotta da dedim. Bu adam annemin zeytinliğinde bir şey çeviriyor.'],
      ['anne', 'Gönül, abinin abisi o. Bayram bayram kavga çıkarma.'],
      [N, 'Kestirmeden geldiyseniz baban önde, bıyığının altında hâlâ köprü zaferinin gülümsemesi var. Ama Turanoil lafını duyunca gülümseme yarım kalıyor.', 'kisa_yol'],
      [N, 'Otoyoldan geldiyseniz baban arkada, haritasını katlıyor, açıyor, katlıyor. Turanoil lafını duyunca haritayı bir daha açmıyor.', 'ana_yol'],
      [N, 'Saniye Teyze “Bir de pide yemeyin sakın, Afyon’u unutmayın” diyerek kapatıyor. Bütün araba aynı anda “unutmadık” diye cevap veriyor.']],
      next: 'a7' },

    a7: { set: 'kafe', on: ['baris'], lines: [
      [N, 'Bereket Tesisleri. Bursa çıkışı. Kocaman bir otopark, bir market, bir lokanta, tuvaletlerin önünde kırk kişilik kuyruk. Hoparlörden türkü çalıyor, kasada biri bağırıyor: “Pideler on dakika!”'],
      [N, 'Herkes dağılıyor. Annen lokantaya, Gönül Hala markete, Efe şarj prizine, baban Bozkurt’un motor kapağını açıp içine bakmaya. Ne arıyor, bilmiyor. Ama bakıyor.'],
      [N, 'Babaannen kocaman siyah el çantasını koluna takıp kadınlar tuvaletine doğru yürüyor. Yürürken dönüp sana el sallıyor. Garip bir el sallayış. Uzun. Neredeyse veda gibi.'],
      [N, 'Sen çay kuyruğundasın. Önünde biri var. Uzun boylu, ütülü gömlekli, otuzlarında. Elinde bir kahve, kulağında telefon. Sesi sakin ama kelimeleri değil.'],
      ['baris', 'Baba, bilmiyorum. Bilmiyorum diyorum. Arabayı almış, gitmiş. Benim arabamı! Ben otobüsle geldim buraya, otobüsle!'],
      ['baris', 'Hayır, konumu kapalı. Dedem konumu kapatmayı nereden biliyor? Seksen bir yaşında adam!'],
      [N, 'Kapatıyor. Kahveyi tezgâha bırakıyor, yüzünü ovuşturuyor. Sonra sana dönüyor, çünkü arkasında duran tek kişi sensin ve insan bazen bir yabancıya her şeyi anlatma ihtiyacı duyar.'],
      ['baris', 'Pardon. Dedem kaçtı. Normal bir cümle değil, biliyorum.'],
      [N, 'Dedem kaçtı. Normal bir cümle değil. Ama senin içinde bir yerde bir zil çalıyor. Kırk kilo. Hüsnü. Hepsi hazır.']],
      ipucu: 'Bu yabancıyla ilk konuşma, sonra çok konuşulacak. Ne kadar yakın duracağına sen karar ver.',
      choices: [
        { t: '“Deden kaçtı mı? Anlat, merak ettim.”', to: 'a7b', set: 'baris_konus', guven: { baris: +1 } },
        { t: '“Kayıp ilanı yapalım. Tesisin anons sistemi vardır.”', to: 'a7b', set: 'baris_yardim', guven: { baris: +1 } },
        { t: '“Geçmiş olsun.” Çayını al, yürü.', to: 'a7b', set: 'baris_gec', guven: { baris: -1 } }] },

    a7b: { set: 'kafe', on: ['baris'], lines: [
      [N, 'Adam bir an şaşırıyor. Sonra kahvesini alıp yanındaki masaya oturuyor, sana da yer gösteriyor.', 'baris_konus'],
      ['baris', 'Barış ben. Kabin memuruyum. Yani normalde başkalarının kaybolmasını engellerim. Uçakta kimse kaybolamaz, bilirsin.', 'baris_konus'],
      ['baris', 'Dedem seksen bir yaşında. Emekli kaptan. Dün gece arabamın anahtarını aldı, bir not bıraktı, gitti. Not da şiir gibi. “Dalgalar beni bekler.” Dalgalar! Dedem Ayvalık’ta oturuyor, dalga zaten orada.', 'baris_konus'],
      [N, 'Adam kaşlarını kaldırıyor. Bir an seni anons görevlisi sanıyor, sonra fikri beğeniyor.', 'baris_yardim'],
      ['baris', 'Akıllıca. Ben Barış. Kabin memuruyum, anonsları severim. “Sayın yolcularımız, seksen bir yaşında, beyaz bıyıklı, kaptan kasketli bir dede arıyoruz.” Olur bence.', 'baris_yardim'],
      ['baris', 'Gerçi burada olduğunu sanmıyorum. Konumu son kez bu tesiste görünmüş, bir saat önce. Sonra kapanmış. Ama bakmaya değer.', 'baris_yardim'],
      [N, 'Çayını alıp yürüyorsun. Arkandan bir “sağ ol” geliyor, kuru, alınmış. Dönüp bakmıyorsun. Ama aklında kalıyor: bir dede, bir araba, bir not.', 'baris_gec'],
      [N, 'Barış telefonunu açıp sana bir fotoğraf gösteriyor. Ya da sen dönerken ekranı göz ucuyla görüyorsun. Bir dede. Beyaz bıyık. Lacivert ceket. Kaptan kasketi. Bir tekne önünde gülüyor.'],
      [N, 'Ve o gülüşü tanıyorsun. Babaannenin Facebook’undaki arkadaş listesinde, en üstte. Profil fotoğrafı aynı. Adı: Hüsnü Yalçın.'],
      [N, 'Kalbin bir an duruyor. Saatine bakıyorsun. Babaannen tuvalete gideli yirmi dakika olmuş.']],
      next: 'a8' },

    a8: { set: 'kafe', mood: 'gergin', on: ['anne', 'gonul', 'baba'], lines: [
      [N, 'Yirmi beş dakika. Annen lokantadan çıkıyor, elinde poşet poşet pide. Baban pideyi görünce “Afyon” diyor, annen “sus” diyor.'],
      ['anne', 'Annen nerede Necati? Lavaboya gitmişti. Bu kadar sürmez.'],
      ['gonul', 'Kuyruk vardır. Bayram, herkes yolda. Ben de girdim, on beş dakika bekledim.'],
      [N, 'Otuz dakika. Annen kadınlar tuvaletine giriyor, “Nebahat Hanım!” diye bağırıyor. Bütün kabinlerden “Burada değil” diye sesler geliyor. Birisi “Ben Nebahat değilim ama yardım edeyim mi?” diyor.'],
      [N, 'Annen çıkıyor. Yüzü bembeyaz. Baban da beyaz. Bıyığı bile beyaz, ama o zaten beyazdı.'],
      ['baba', 'Kaybolmuş olabilir. Yaşlı. Yön karıştırmıştır. Tesisler birbirine benzer. Ben de geçen sene...'],
      ['gonul', 'Abi, annem yön karıştırmaz. Annem kırk yıl Kapalıçarşı’da terzilik yaptı. Kapalıçarşı’da kaybolmayan kadın tesiste mi kaybolacak?'],
      [N, 'Herkes dağılmaya hazır. Ama nereye? Tesis kocaman. Market var, mescit var, çocuk parkı var, otopark var, bir de arka tarafta tır parkı. Bir de bir güvenlik kulübesi, içinde ekranlar.'],
      [N, 'Barış uzaktan bakıyor. Telefonunu bırakmış, sizi izliyor. Gözlerinde bir soru var. Senin gözlerinde de aynı soru var.']],
      ipucu: 'Babaanneni nerede aradığın, ne zaman bir şeyi anlayacağını belirler. Bazı yerler cevap verir, bazıları sadece soru sorar.',
      choices: [
        { t: 'Kadınlar tuvaletinin arkasını, çıkış kapısını kontrol et.', to: 'a8b', set: 'ara_tuvalet' },
        { t: 'Mescide koş. Babaannen namaz kılıyor olabilir.', to: 'a8b', set: 'ara_mescit' },
        { t: 'Güvenlik kulübesine git. Kameralara baktır.', to: 'a8b', set: 'ara_kamera', guven: { baba: +1 } }] },

    a8b: { set: 'kafe', mood: 'gergin', on: ['baris'], lines: [
      [N, 'Tuvaletin arkasında küçük bir kapı var. Personel kapısı. Aralık. Dışarı açılıyor, tesisin arka otoparkına.', 'ara_tuvalet'],
      [N, 'Yerde bir şey parlıyor. Eğiliyorsun. Bir naftalin. Babaannenin naftalini. Ve kapının hemen dışında, asfaltta iki tekerlek izi. Bavul tekerleği.', 'ara_tuvalet'],
      [N, 'Mescit boş. Sadece seccadelerin üstünde güneş var. Ve bir köşede, ayakkabılığın yanında, yarım bırakılmış bir paket. Lokum. Babaannenin her yere taşıdığı gül lokumu.', 'ara_mescit'],
      [N, 'Paketin üstüne bir el yazısı iliştirilmiş, kurşun kalemle: “Hüsnü’ye.” Ama paket burada kalmış. Ya unutulmuş ya da biri bıraktı ki birisi bulsun.', 'ara_mescit'],
      [N, 'Güvenlik görevlisi önce “aile izni” diyor, sonra babanın “gümrükten emekliyim” cümlesiyle yumuşuyor. Kayıtlar açılıyor.', 'ara_kamera'],
      [N, 'Ekranda babaannen. Saat on biri yirmi geçe. Tuvaletin personel kapısından çıkıyor. Elinde değil, yanında bir bavul. Kırmızı bavul. Bozkurt’un bagajındaki bavul!', 'ara_kamera'],
      [N, 'Bavulu kim çıkardı? Görüntü değişiyor. Bozkurt’un yanında beyaz bıyıklı, kasketli bir adam. Bagajı kendi açmış gibi rahat. Baban o sırada motorun içine bakıyormuş. Kaputla bagaj arasında beş metre. Beş metre ve kırk yıl.', 'ara_kamera'],
      ['baba', 'Bu adam kim? Bu adam kim?! Bagajımı açmış bu adam!', 'ara_kamera'],
      [N, 'Barış arkandan yetişiyor. Neler olduğunu anlamaya çalışıyor, sonra bir şey görüyor ve donup kalıyor.'],
      ['baris', 'Bir dakika. Bu benim arabam. Şuradaki beyaz araba. Az önce buradaydı. Şimdi... yok.'],
      [N, 'Ve otoparkın girişinde, tam Bozkurt’un yanında, bir boşluk. Yağ lekesi kalmış asfaltta. Bir araba buradaydı, artık yok.']],
      next: 'g1ara' },

    a9: { set: 'kafe', mood: 'gergin', on: ['baba', 'anne', 'gonul', 'efe', 'baris'], lines: [
      [N, 'Bozkurt’un yanında herkes toplanıyor. Bagaj açık. Kırmızı bavul yok. Bir de babaannenin soğuk çantası yok. Hayır, soğuk çanta duruyor, ama üstünde bir not var.'],
      [N, 'Ön camda da bir not. Silecek kolunun altına sıkıştırılmış. Terzinin el yazısı. Kalın, düzgün, eğimli. Babaannen dikiş kalıplarına da böyle yazardı.'],
      [N, 'Annen notu alıyor, okuyamıyor, ellerin titriyor. Baban alıyor, gözlüğü yok. Gönül Hala alıyor, yüksek sesle okuyor. Gönül Hala her şeyi yüksek sesle okur.'],
      ['gonul', '“Evleniyorum. Aramayın. Bayramınız mübarek olsun. Dolmalar soğuk çantada. Necati, ilaçlarını iç. Nebahat.”'],
      [N, 'Bir sessizlik oluyor. O kadar uzun bir sessizlik ki hoparlördeki türkü bitiyor, yenisi başlıyor.'],
      ['baba', 'Evleniyor mu? Kim evleniyor? Annem mi? Annem evleniyor mu?'],
      ['anne', 'Necati otur. Otur, tansiyonun çıkacak.'],
      ['efe', 'Ah. Gelinlik. Yayındaki adam haklıymış.'],
      [N, 'Efe’nin telefonu hâlâ açık. Yayında yüz kırk kişi var. Yorumlar şelale gibi akıyor: “TEYZE KAÇTI MI”, “helal olsun teyzeye”, “bu bir dizi mi”, “ben ağladım şu an”.'],
      [N, 'Barış kendi telefonunu çıkarıyor. Ekranda bir not fotoğrafı. Dün gece dedesinin bıraktığı not. Okuyor, yüzü değişiyor.'],
      ['baris', 'Dedemin notu. “Dalgalar beni bekler. Nebahat de bekler. Bu sefer kaçırmayacağım.” Nebahat. Sizin babaanneniz mi Nebahat?'],
      [N, 'İki aile, bir otoparkın ortasında birbirine bakıyor. Bir tarafta kızıl saçlı bir hala, bir tarafta ütülü gömlekli bir kabin memuru. Ortada sen. Ve senin telefonunda babaannenin Facebook şifresi.'],
      [N, 'Herkes ne olduğunu anlamaya çalışıyor. Sen ise zaten anlıyorsun. Üç hafta önce sen açtın o hesabı. Sardunyaların önünde fotoğrafı sen çektin. Bu kaçışın yarısı senin elinden çıktı.']],
      ipucu: 'Elindeki bilgi aileyi babaanneye yaklaştırabilir ya da uzaklaştırabilir. Sakladığın her şey bir gün bulunur.',
      choices: [
        { t: 'Telefonunu çıkar: “Ben biliyorum Hüsnü kim. Facebook’u ben açtım.”', to: 'a9b', set: 'not_goster', guven: { baba: +1, nebahat: -1 } },
        { t: 'Sus. Kimseye bir şey söyleme. Önce babaanneye ulaş.', to: 'a9b', set: 'not_sakla', guven: { nebahat: +1 } },
        { t: 'Hemen babaanneyi ara, hoparlöre al, herkes duysun.', to: 'a9b', set: 'not_ara' }] },

    a9b: { set: 'kafe', mood: 'gergin', on: ['baba', 'gonul', 'baris'], lines: [
      [N, 'Telefonunu açıp Facebook’u gösteriyorsun. Babaannenin profili. Arkadaş listesi. En üstte Hüsnü Yalçın, tekne önünde gülüyor.', 'not_goster'],
      ['baba', 'Sen mi açtın bunu? Sen mi? Annemi internete sen mi soktun?', 'not_goster'],
      ['gonul', 'Abi bağırma, çocuğa bak. Ama sen de! Hiç mi aklına gelmedi?', 'not_goster'],
      [N, 'Baban yüzünü avuçlarına gömüyor. Sonra kaldırıyor, sana bakıyor. Kızgın değil. Daha kötüsü: kırık. “Bana söyleyecektin” diyor, sesi alçak. Ama en azından şimdi söyledin. Bunu da biliyor.', 'not_goster'],
      [N, 'Telefonunu cebinde sıkıyorsun. Kimse sana bakmıyor. Herkes notu okuyor, notu tekrar okuyor, birbirine bağırıyor. Sen bir kenarda, sırrınla birlikte duruyorsun.', 'not_sakla'],
      [N, 'Barış seni izliyor. Herkes bağırırken susan tek kişi sensin. Kabin memurları paniği iyi okur. Senin yüzünde panik yok. Senin yüzünde suç var.', 'not_sakla'],
      [N, 'Babaanneyi arıyorsun, hoparlöre alıyorsun. Bütün aile telefonun etrafına toplanıyor. Bir kere çalıyor. İki kere. Üçüncüde biri açıyor.', 'not_ara'],
      [N, 'Ama açan babaannen değil. Telesekreterin kayıtlı sesi. Babaannenin kendi sesiyle, çok önceden kaydedilmiş: “Nebahat. Şu an yokum. Sonra ararım. Aramazsam da merak etmeyin.”', 'not_ara'],
      ['baba', 'Merak etmeyin diyor. Merak etmeyin!', 'not_ara'],
      [N, 'Baban Bozkurt’a yaslanıyor. Elli sekiz yaşında bir adam, bir otoparkın ortasında, annesi tarafından terk edilmiş. Annen sırtını sıvazlıyor.'],
      ['baba', 'Jandarmayı arıyorum. Hemen. Bu adam annemi kaçırdı.'],
      ['baris', 'Pardon ama dedem kimseyi kaçırmaz. Dedem kendi arabasını bile kaçıramaz. Benimkini kaçırdı ama o başka.'],
      ['gonul', 'Bir dakika. Senin deden kim oluyor? Sen kimsin? Bizim annemizin peşinde misiniz siz?'],
      [N, 'Tam o sırada telefonun titriyor. Sadece seninki. Bir mesaj. Gönderen: Babaannen.']],
      next: 'a10' },

    a10: { set: 'kafe', on: ['efe'], son: true, lines: [
      [N, 'Ekranı herkesten saklıyorsun. Bir mesaj, kısa ve net.'],
      [N, 'Babaannen yazıyor: “Sen biliyordun zaten, değil mi? Kimseye söyleme. Konum atmam. Sakın ağlama. Bavulu taşıdığın için sağ ol, kollarımdan öperim.”', 'bavul_tasi'],
      [N, 'Babaannen yazıyor: “Sen biliyordun zaten, değil mi? Kimseye söyleme. Konum atmam. Sakın ağlama. Bavulda kumaş yoktu, gelinlik vardı. Kendim diktim.”', 'bavul_sor'],
      [N, 'Babaannen yazıyor: “Sen biliyordun zaten, değil mi? Konum atmam. Babana bavulu taşıttın ya, aferin. Ağırdı ama o da öğrensin.”', 'bavul_baba'],
      [N, 'Bir mesaj daha düşüyor: “Hani kızmayacaktın. Ben de sana güvendim. Bayramda görüşürüz belki.”', 'soz_asla'],
      [N, 'Bir mesaj daha düşüyor: “Sordun ya, ne yapacaksın diye. İşte bunu yapıyorum. Karar verdin mi?”', 'soz_ne'],
      [N, 'Bir mesaj daha düşüyor: “Babana sor demiştin. Sorma. Ben sordum, kırk yıl önce. Cevabı hâlâ hayırdı.”', 'soz_baba'],
      [N, 'Ekranın fotoğrafını çektiğini biliyorum, yazıyor sonra. Gülme emojisi. Babaannen gülme emojisini de öğrenmiş.', 'hus_foto'],
      [N, 'Ve bir fotoğraf geliyor. Bulanık. Bir arabanın penceresi. Dışarıda tarlalar. Ön camda asılı bir kaptan kasketi. Ve torpidonun üstünde yarım bir simit.'],
      [N, 'Efe yanına yaklaşıyor. Telefonu elinde, gözleri kocaman. Ekranını sana çeviriyor.'],
      ['efe', 'Abi. Yayın patladı. Dört bin kişi izliyor. Biri bir etiket açmış. Türkiye gündeminde yirmi yedinci sıradayız.'],
      [N, 'Ekranda kocaman harflerle bir etiket: #BabaanneFirarda. Altında babaannenin feribotta gülümsediği kare. Lila hırka, inci küpe, rüzgârda uçuşan saç.'],
      [N, 'Altında bir yorum, en çok beğeni alan: “Teyzeyi bulan bana haber versin, nikâhına gidicem.”'],
      [N, 'Baban jandarmayı arıyor. Gönül Hala Barış’ı sorguya çekiyor. Annen pideleri yemiyor. Sen elindeki telefona bakıyorsun.'],
      [N, 'Babaannen kaçtı. Yanında seksen bir yaşında bir kaptan, bir gelinlik ve yarım bir simit var. Ve bunun nereye gittiğini bilen tek kişi, belki de sensin.']],
      gelecek: 'Jandarma geliyor, Barış’ın arabasız kaldığı ortaya çıkıyor ve babaannen her saat başı sana yeni bir fotoğraf yolluyor: her biri bir bilmece.' }
  }
};
