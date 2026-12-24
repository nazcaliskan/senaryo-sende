import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 1: "Dört Virgül Sekiz Yedi"
// Kanon: docs/KURYE_KANON.md. Lokanta mutfağı 'kafe', müşteri kapıları 'apartman', ev 'ev', yollar 'sokak'.
// Bu bölümün bayrakları:
//   kaldirim / isik_bekle / cemo_sesli          ilk kırmızı ışık
//   corba_otur / corba_ayak / tuba_burc         Lezzet Durağı'nda
//   neredesin_kibar / neredesin_saka / neredesin_sus   "neredesin" müşterisi
//   saadet_uyar / saadet_gec / saadet_yegen     Saadet Hanım'ın telefonundaki mesaj (delil: sms)
//   dilekce_imza / volkan_yaris / ikisi_gul     benzinlik arkasında
//   anne_yalan / anne_yarim / anne_konu         "Okul nasıl?"
//   merdiven_kos / merdiven_sakin / merdiven_soylen   Cihangir yedinci kat
//   mert_kayit / mert_ucret / mert_numara       Mert'in kapısında
//   itiraz_et / cemoya_yaz / sus_devam          puan düştü

export const cast = {};

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar"):
//   g1soguk soğuk açılış (Saadet Hanım'ın ev telefonu) -> a0 · a0 ve a2 süreli karar (kırmızı ışık; varsayılan: bekle / sus)
//   g1ara Saadet Hanım'ın salonunda etrafa bak (ara) · g1cemo benzinlikte Cemo (uzun konuşma) · g1tuba Tuba'yla yazışma (sohbet)
//   g1bonus görev ödülü. Yeni bayraklar (sonraki bölümler kullanmaz): g1_ali_mesaj / g1_cemo_neden / g1_cemo_dilekce
export const bolum1 = {
  start: 'g1soguk',
  gorevler: [
    { id: 'k1_goz', ad: 'Mahallenin gözü ol', alt: 'Kurtuluş’ta bir şeyler dönüyor: Saadet Hanım’ın telefonu, Volkan’ın VIP işleri, gece düşen puanlar.',
      adimlar: [{ id: 'saadet', ad: 'Saadet Hanım’ı uyar' }, { id: 'ev', ad: 'Saadet Hanım’ın evinde tuhaflıkları gör' }, { id: 'volkan', ad: 'Volkan’ın işini kulağına küpe et' }, { id: 'grup', ad: 'Puanına itiraz et' }], gerek: 3,
      odul: { guven: { saadet: +1 }, not: 'Saadet Hanım sana daha çok güveniyor · bonus sahne: gece ocağında bir kâse' } },
    { id: 'k1_yan', ad: 'Tuba’nın kehaneti', yan: true, alt: 'Tuba bu gece “yedi” rakamının önemli olduğunu söylüyor.',
      adimlar: [{ id: 'tuba', ad: 'Tuba’yla yazış' }, { id: 'yedi', ad: 'Yediyi bul' }],
      odul: { not: 'Tuba haklı çıktı. Bunu ona asla söyleme.' } }],
  nodes: {
    g1soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Krem rengi, kablolu bir ev telefonu çalıyor. Bir kere, iki kere, yedi kere.'],
      [N, 'Beyaz bir kedi ahizeyi kokluyor, sonra kuyruğunu çevirip gidiyor. Kediler bazı şeyleri insanlardan önce bilir.'],
      [N, 'Telefonun yanında bir kâse akide şekeri, bir de çatlak ekranlı bir akıllı telefon. Ekranda dev harflerle: “Hesabınız askıya alınmıştır.”'],
      [N, 'Bu eve bugün bir paket gelecek. Paketi getiren sensin. Ama önce bir kırmızı ışık var.']],
      next: 'a0' },
    a0: { set: 'sokak', bolum: 'Bölüm 1 · Dört Virgül Sekiz Yedi', on: [], lines: [
      [N, 'Telefon gidona bağlı, ekran yanıp sönüyor: “Yeni sipariş. 1,8 kilometre. Tahmini teslim dört dakika.” Dört dakika. Abi bu mesafeyi kuş uçsa beş dakikada uçar.'],
      [N, 'Kurtuluş Caddesi, perşembe, öğlen. Önünde bir minibüs, arkanda korna çalan bir taksi, tepende kırmızı ışık.'],
      [N, 'Olay şu: sen {ad}. Yirmi iki yaşındasın. Dört aydır Kapıda uygulamasında kuryesin.'],
      [N, 'Altında Fıstık var. Kırmızı, ikinci el, yüz yirmi beşlik bir motor. Kredisinin daha on bir taksidi var, yani Fıstık teknik olarak hâlâ bankanın.'],
      [N, 'Ekranın köşesinde puanın parlıyor: 4,87. Kapıda’da bu sayı senin her şeyin. Düşerse sipariş azalır, sipariş azalırsa para azalır. Basit matematik, acı matematik.'],
      [N, 'Bu hafta “Süper Kurye Haftası.” İki yüz teslimat yaparsan üç bin lira prim. Sen yüz kırk üçtesin. Bugün perşembe. Hesap yap, sonra unut.'],
      [N, 'Bir de şu var: üniversitede bilgisayar mühendisliği üçüncü sınıftaydın. Dört ay önce kaydını dondurdun. Annen bilmiyor. Annen seni hâlâ sabahları derse gidiyor sanıyor.'],
      [N, 'Telefon titriyor. Kapıcık’tan bildirim, uygulamanın turuncu, kanatlı paket maskotu: “Hadi şampiyon! Müşterin seni bekliyor!” Teşekkürler Kapıcık. Çok yardımcı oldun.'],
      [N, 'Sağında kaldırım bomboş. Kurye kardeşlerin yarısı oradan kestirir, yarısı ceza yer. Cebinde de Cemo’dan gelmiş, dinlenmemiş üç dakikalık bir sesli mesaj duruyor.'],
      [N, 'Işık hâlâ kırmızı. Sayaç: üç dakika kırk saniye. Ne yapıyorsun?']],
      sure: 8,
      ipucu: 'Uygulama hızı sever, sokak ise dikkati. İkisinin arasında seçtiğin şey, bugün kimin gözüne gireceğini belirler.',
      choices: [
        { t: 'Kaldırımdan kestir. Dört dakika dediler.', to: 'a0b', set: 'kaldirim', guven: { puan: +1 } },
        { t: 'Işıkta bekle. Fıstık’ın kredisi bitmeden ölmeyelim.', to: 'a0b', set: 'isik_bekle', guven: { anne: +1 }, varsayilan: true },
        { t: 'Beklerken Cemo’nun sesli mesajını aç.', to: 'a0b', set: 'cemo_sesli', guven: { cemo: +1 } }] },

    a0b: { set: 'sokak', on: [], lines: [
      [N, 'Kaldırıma çıkıyorsun. Bir teyze file çantasıyla sana bakıyor, sen de ona özür diler gibi el sallıyorsun. Yirmi saniye kazandın, teyzenin gözünde de bütün itibarını kaybettin.', 'kaldirim'],
      [N, 'Işıkta bekliyorsun. Arkadaki taksici kornaya yaslanıyor. Sen aynada ona kibarca baş sallıyorsun; o da sana kibarca olmayan bir el hareketi yapıyor.', 'isik_bekle'],
      [N, 'Sesli mesajı açıyorsun. Cemo’nun Adana aksanı kaskın içinde yankılanıyor: “Kardeşimmm. Uygulama güncellendi. Kabul oranı yüzde doksanın altına düşen sıranın sonuna gidiyormuş. Akşam benzinliğe gel, konuşacaz.”', 'cemo_sesli'],
      [N, 'Teslimat adresi Ergenekon Caddesi’nde bir ofis. Kapıda bir güvenlik görevlisi. Müşteri on birinci katta. Kurye yukarı çıkamıyor, kural bu.'],
      [N, 'Müşteriyi arıyorsun. Açmıyor. Mesaj atıyorsun. Okumuyor. Güvenlik görevlisi sana bakıyor, sen güvenlik görevlisine bakıyorsun. İkiniz de aynı sistemin iki ayrı tuşusunuz.'],
      [N, 'Altı dakika sonra asansör açılıyor. Takım elbiseli bir adam koşarak çıkıyor, poşeti kapıyor ve uygulamaya “Kurye geç kaldı” yazıyor. Sen bunu iki dakika sonra, bir sonraki ışıkta öğreniyorsun.'],
      [N, 'Kask camını kaldırıp derin bir nefes alıyorsun. Egzoz, simit, ıslak beton. İstanbul’un kokusu bu. Dört aydır bu kokuyla uyanıyorsun.'],
      [N, 'Fıstık’ı babanın ölümünden üç ay sonra aldın. Evde ödenmemiş bir kredi kalmıştı, okulun harç borcu vardı, annenin bel fıtığı vardı. Bir motor, bir uygulama, bir de kask. Plan basitti.'],
      [N, 'Plan şuydu: bir dönem çalış, borcu kapat, okula dön. Bir dönem iki oldu. İki dönem şimdi “bakarız” oldu. Bakarız, bu şehrin en kalabalık semti.'],
      [N, 'Telefon yine titriyor. Yeni sipariş. Lezzet Durağı. Kurtuluş Caddesi. Hiç değilse bu sefer gideceğin yerde biri seni adınla çağıracak.']],
      next: 'a1' },

    // araya girme (src/engine/tepki.js): satır = koşulu tutan satırlar içindeki sıra
    a1: { set: 'kafe', on: ['nazmi', 'tuba'], tepki: [
      { satir: 5, secenekler: [{ t: '(kaskı sıkıca tak)', y: 1, ifade: 'kahkaha', cevap: 'Aferin! Yıldızları dinleyen kurye uzun yaşar.' }, { t: '(çorbana dön)', y: 0 }, { t: 'Ben Boğa değilim ki.', y: -1, ifade: 'saskin', cevap: 'Olsun. Yükselenin Boğa’dır o zaman.' }] }],
      lines: [
      [N, 'Lezzet Durağı’nın önüne Fıstık’ı park ediyorsun. Esnaf lokantası, Kurtuluş’un göbeği. Kapının yanında üç tabure, üçü de kuryeler için.'],
      [N, 'Mutfağa arka kapıdan girersin, kural bu. Buhar, kimyon, kızgın yağ. Nazmi Usta kepçeyi tencereye üç kere vuruyor; bu onun “geldin mi” demesi.'],
      ['nazmi', 'Geldin mi aslanım? Otur bi dakka. Kurye çorbası hazır.'],
      [N, 'Kurye çorbası dediği bedava mercimek. Nazmi Usta bunu otuz yıldır yapıyor. “Motorcu aç gezmez” diyor. Kimse ona bunun bir kampanya olduğunu söyleyemedi.'],
      [N, 'Tezgâhın öbür ucunda Tuba var, Nazmi Usta’nın yeğeni. Garson, komi, bulaşıkçı, astrolog. Sırasına göre.'],
      ['tuba', 'Senin burcun ne demiştin? Boğa mı? Boğa bugün dikkat etsin diyor. Tekerlekli bir şeyden zarar görebilirmiş.'],
      ['nazmi', 'Kız, kuryeye tekerlek falı bakılır mı? Her şeyi tekerlekli çocuğun.'],
      [N, 'Paketi uzatıyor. Fişte yazıyor: “Mercimek, küçük ayran. Çorbası sıcak olsun. Dördüncü kat, zili iki kere çalın. Saadet Hanım.”'],
      ['nazmi', 'Saadet Hoca’ya sen git. Başka kuryeye kapıyı açmıyor artık. Geçen hafta biri gelmiş, adam kapıyı yumruklamış. Kadın korkmuş.'],
      [N, 'Çorba önünde tütüyor. Sayaç dönüyor. Tuba burç kitabını sallıyor, Nazmi Usta sana bakıyor.']],
      ipucu: 'Mutfakta geçen bir dakika uygulamada yazmaz. Ama bu mutfağın da bir defteri var.',
      choices: [
        { t: 'Otur, çorbayı iç. Nazmi Usta’nın gözünün içine bakarak.', to: 'a1b', set: 'corba_otur', guven: { puan: -1 } },
        { t: 'Ayakta, üç kaşıkta bitir. “Usta, gerisi akşama.”', to: 'a1b', set: 'corba_ayak' },
        { t: '“Tuba, tekerlekli bir şey ne demek? Açıkla şunu.”', to: 'a1b', set: 'tuba_burc' }] },

    a1b: { set: 'kafe', on: ['nazmi', 'tuba'], lines: [
      [N, 'Oturuyorsun. Nazmi Usta yanına oturup bir dakika hiç konuşmadan seni izliyor. Sonra omzuna bir kere vuruyor. Bu mutfakta madalya böyle takılır.', 'corba_otur'],
      [N, 'Uygulama yanıp sönüyor: “Gecikme riski.” Kapıcık kaşlarını çatmış bir resimle bakıyor. Paket bir karton kaşı nasıl çatar, bilmiyorsun, ama çatıyor.', 'corba_otur'],
      [N, 'Üç kaşık, bir yudum. Ağzın yanıyor. Nazmi Usta arkandan “Çorba bekler, insan beklemez” diye bağırıyor. Ne demek istediğini hâlâ çözemedin.', 'corba_ayak'],
      [N, 'Tuba kitabı açıyor. “Tekerlekli” dediği şey alışveriş arabası da olabilirmiş, bebek arabası da, ofis sandalyesi de. Tuba bunu çok ciddi söylüyor.', 'tuba_burc'],
      ['tuba', 'Yani her şey olabilir. Ama olacak. Benden söylemesi.', 'tuba_burc'],
      [N, 'Paketini alıp çıkarken Tuba seni kapının yanında sıkıştırıyor. Sesini alçaltıyor, ki Tuba’nın alçak sesi normal insanların bağırmasıdır.'],
      ['tuba', 'Volkan dün buraya geldi, yemek almadı, sipariş almadı. Telefonla konuştu, yarım saat. “VIP iş” dedi. “Tanesi bin beş yüz.” Bin beş yüz lira! Ne taşıyor bu adam, böbrek mi?'],
      ['nazmi', 'Kız, Volkan’ın böbreğine karışma. Herkesin derdi kendine.'],
      ['tuba', 'Ben karışmıyorum dayı, gözlem yapıyorum. Akrep burcu gözlemci olur.'],
      [N, 'Nazmi Usta kepçeyi bir kere vuruyor, bu sefer tek. Tek vuruş “yeter” demek. Tuba susuyor ama gözleriyle sana “sonra anlatırım” diyor.'],
      [N, 'Kapıdan çıkarken Nazmi Usta arkandan sesleniyor. “Saadet Hoca’nın çorbasına bir dilim limon koydum. Sever. Söyleme, ben koydum deme. O sanır ki lokanta öyle yapıyor.”'],
      [N, 'Otuz yıldır mahallenin teyzelerine limon dilimi kaçıran bir adam. Kapıda’nın puan sisteminde bunun bir karşılığı yok. Olsaydı Nazmi Usta beş virgül sıfır olurdu.']],
      next: 'a2' },

    a2: { set: 'sokak', on: [], lines: [
      [N, 'Saadet Hanım’ın paketi çantada. Ama uygulama önce iki teslimat daha yamamış, aynı rota üstünde. Algoritma böyle sever: sen yolda, o hesapta.'],
      [N, 'Birinci teslimat: Bomonti’de bir site. Not kısmında yazıyor: “Zili çalmayın, bebek uyuyor. Kapıyı da çalmayın. Mesaj da atmayın, bildirim sesi geliyor.”'],
      [N, 'Kapının önünde iki dakika duruyorsun. Sonra paketi paspasın üstüne bırakıp fotoğrafını çekiyorsun. Telepatiyle teslimat. Kapıda’nın yeni özelliği olabilir.'],
      [N, 'İkinci teslimat: Feriköy. Müşterinin adı uygulamada “Burcu K.” Daha sen motoru çalıştırmadan telefon titremeye başlıyor.'],
      [N, 'Mesaj: “Neredesin?” Otuz saniye sonra: “Neredesin??” Bir dakika sonra: “Haritada duruyorsun.” Haritada duruyorsun çünkü kırmızı ışıktasın Burcu Hanım.'],
      [N, 'Dördüncü mesaj sadece bir soru işareti. Beşincisi bir ekran görüntüsü: haritada senin küçük motor ikonun, etrafı kırmızı daireyle çizilmiş.'],
      [N, 'Işık yeşile dönmeden cevap yazacak mısın?']],
      sure: 7,
      ipucu: 'Bazı müşteriler yıldız verir, bazıları ders. Cevabın da bir yıldız gibi geri dönebilir.',
      choices: [
        { t: 'Yaz: “Yoldayım efendim, iki dakika.”', to: 'a2b', set: 'neredesin_kibar', guven: { puan: +1 } },
        { t: 'Yaz: “Haritada değil, kalbinizdeyim. Geliyorum.”', to: 'a2b', set: 'neredesin_saka' },
        { t: 'Hiçbir şey yazma. Gaza bas.', to: 'a2b', set: 'neredesin_sus', guven: { puan: -1 }, varsayilan: true }] },

    a2b: { set: 'apartman', on: [], lines: [
      [N, 'Burcu Hanım kapıyı açıyor, paketi alıyor, “Teşekkürler” bile demiyor ama yüzündeki gerginlik bir derece iniyor. Kibarlığın cevabı bazen tek bir milim.', 'neredesin_kibar'],
      [N, 'Burcu Hanım kapıyı açtığında gülüyor. Sonra gülmemeye çalışıyor. Sonra yine gülüyor. “Bu kaçıncı” diyor, “kalbime giren kurye.” Sen birinci olduğunu söylüyorsun.', 'neredesin_saka'],
      [N, 'Burcu Hanım kapıyı açıyor, paketi kapıyor, kapıyı kapatıyor. Üç hareket, sıfır kelime. Telefonuna bakışından anlıyorsun ki şu an bir yıldız seçiyor.', 'neredesin_sus'],
      [N, 'Saadet Hanım’dan önce bir durak daha. Kapıda ödeme, nakit. Sipariş yüz seksen lira. Adam kapıyı açıyor, elinde iki yüzlük değil, beş yüzlük değil, tam iki bin liralık bir deste.'],
      [N, 'Adam desteden tek bir banknot çekiyor. “Üstünü getirirsin” diyor. Yüz seksen liralık sipariş için. Sen bir bankamatik değilsin abi. Sen Fıstık’la gezen yirmi iki yaşında bir insansın.'],
      [N, 'Cebindeki bozuklukları sayıyorsun. Yetmiyor. Adam bekliyor. Sen bekliyorsun. Merdiven otomatiği sönüyor. Karanlıkta ikiniz, bir poşet lahmacun ve çözülmemiş bir matematik problemi.'],
      [N, 'Sonunda adam “Tamam, kartla ödeyeyim” diyor. Kartı varmış. Baştan beri varmış. İnsanlar bazen sadece bir kuryeyi kapıda bekletmenin nasıl bir his olduğunu merak ediyor.'],
      [N, 'Merdivenden inerken uygulama soruyor: “Bu müşteriyi değerlendirmek ister misiniz?” Müşteriler kuryeye yıldız verir, kurye de müşteriye. Ama kuryenin verdiği yıldızı kimse görmez. Bir kuyuya atılan taş gibi.']],
      next: 'a3' },

    a3: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Sonra Saadet Hanım. Kurtuluş’ta, arka sokakta, sarı boyalı eski bir apartman. Asansör yok. Dört kat, seksen iki basamak.'],
      [N, 'Zili iki kere çalıyorsun. Bir süre ses yok. Sonra terlik sesi, zincir sesi, bir kilit, bir kilit daha.'],
      [N, 'Kapı aralanıyor. Gümüş saçlı, ince, gözlüğü boynunda zincirle sallanan bir kadın. Arkasında beyaz bir kedi, kuyruğu soru işareti gibi.'],
      ['saadet', 'Ah, sen misin? Nazmi’nin çocuğu. İyi. Ötekiler kapıyı kırar gibi çalıyor, evladım. Ben yetmiş dokuz yaşındayım, kalbim kapı değil.'],
      [N, 'Saadet Hanım paketi alıyor ve eline beyaz bir zarf sıkıştırıyor. Zarfın üstünde el yazısıyla tek kelime: “Merci.” İçinde beş lira. Her gün aynı zarf, aynı kelime.'],
      ['saadet', 'Fransızca öğretmeniydim kırk yıl. Teşekkürü de yazarak etmeyi severim. Pamuk, gel buraya, misafiri korkutma.'],
      [N, 'Tam dönecekken Saadet Hanım eski bir akıllı telefonu sana uzatıyor. Ekranı çatlak, yazılar devasa büyütülmüş.'],
      ['saadet', 'Evladım, şuna bakar mısın? Gözüm görmüyor. Devletten bir mesaj gelmiş galiba. Korktum.'],
      [N, 'Mesajı okuyorsun: “Sayın vatandaşımız, e-Devlet hesabınız askıya alınmıştır. Doğrulama için bağlantıya tıklayınız.” Altında bir sürü harf ve rakamdan oluşan bir link.'],
      [N, 'Devlet mi? Abi devlet bu kadar yazım hatası yapmaz. “Doğrulama” iki yerde iki farklı yazılmış. Saadet Hanım ise sana bakıyor, sanki bir doktor ona tahlil sonucu okuyormuş gibi.'],
      ['saadet', 'Tıklayayım mı? Yeğenim Cengiz Ankara’da, ayda bir arar. Ona sormaya utanıyorum, “halam yine telefonu bozmuş” der.']],
      ipucu: 'Bir ekranı okumak iki saniye sürer. Okuduğunu ona nasıl söylediğin, bu kapının sana bir daha açılıp açılmayacağını belirler.',
      choices: [
        { t: '“Sakın tıklamayın. Bu sahte. Silelim beraber.”', to: 'a3b', set: 'saadet_uyar', guven: { saadet: +1 }, delil: 'sms', adim: 'k1_goz.saadet' },
        { t: '“Bilmiyorum valla Saadet Hanım, acelem var.” Telefonu geri ver.', to: 'a3b', set: 'saadet_gec', guven: { saadet: -1, puan: +1 } },
        { t: '“Cengiz Bey’i arayalım. Utanılacak bir şey yok.”', to: 'a3b', set: 'saadet_yegen', guven: { saadet: +1 }, delil: 'sms', adim: 'k1_goz.saadet' }] },

    a3b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Mesajı birlikte siliyorsun. Saadet Hanım telefonunu göğsüne bastırıp “Sen olmasan” diyor. Cümlenin devamını getirmiyor. Getirmesine gerek yok.', 'saadet_uyar'],
      [N, 'Telefonu geri veriyorsun. Saadet Hanım “Tabii evladım, işin var” diyor, sesi bir ton düşüyor. Telefonu hırkasının cebine koyuyor. Ekran cebin içinde hâlâ yanıyor, kumaşın arasından mavi bir ışık.', 'saadet_gec'],
      [N, 'Cengiz’i arıyorsunuz. Açmıyor. Sesli mesaj bırakıyorsun. Saadet Hanım mesajı silmeye kıyamıyor, “Cengiz gelince baksın” diyor. Telefonu sehpanın üstüne, ters çeviriyor.', 'saadet_yegen'],
      [N, 'Pamuk bacaklarına sürtünüyor. Saadet Hanım “İçeri gir bir dakika, gözlüğümü bulayım, sana bir şey vereceğim” diyor. Kapıda’da müşterinin evine girmek yasak. Ama Kapıda’da yetmiş dokuz yaşında Fransızca öğretmeni yok.']],
      next: 'g1ara' },

    // Mini oyun (ara): Saadet Hanım gözlüğünü ararken sen de salona bak.
    g1ara: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Saadet Hanım odadan odaya gözlük arıyor. “Burada bir yerde” diyor, “her zaman burada bir yerde.” Sen de salonda bekliyorsun. Gözlerin boş durmuyor.']],
      ipucu: 'Yalnız yaşayan biri korkunca evi de korkar. Kapıya, telefona, takvime bak.',
      oyun: { tur: 'ara', soru: 'Saadet Hanım gözlüğünü arıyor. Salona bak: bu evde ne değişmiş?', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'telefon', ad: 'Ev telefonu', t: 'Yerde, şarj yuvasında krem rengi bir telsiz telefon. Arayanlar listesinde aynı numara, üç gün, on dört kere. Hiçbiri Cengiz değil.' },
          { yer: 'pencere', ad: 'Pencerenin kilitleri', t: 'Pencerenin koluna iki yeni kilit takılmış, vidaları parlıyor. Üçüncü katta. Saadet Hanım yakın zamanda bir şeyden korkmuş.' },
          { yer: 'kalorifer', ad: 'Kaloriferin üstü', t: 'Kaloriferin üstünde bir takvim. Her ayın bir gününde aynı yazı: “Cengiz arar.” Bu ayın günü geçmiş. Yanında bir soru işareti.' },
          { yer: 'lambader', ad: 'Lambader', bos: true, t: 'Lambaderin dibinde bir akide kâsesi. Kırmızı, yeşil, sarı. Bir tane daha alıyorsun. Kimse görmüyor. Pamuk görüyor.' },
          { yer: 'hali', ad: 'Halı', bos: true, t: 'Pamuk halının ortasında sana bakıyor. Sen Pamuk’a bakıyorsun. Pamuk kazanıyor. Her zaman Pamuk kazanır.' },
          { yer: 'isik', ad: 'Işık zinciri', bos: true, t: 'Pencerenin üstünde minik ampuller. Biri yanmıyor. Saadet Hanım’ın torunu takmış olmalı, sonra hiç gelmemiş.' }],
        sonucMetni: { tamam: 'Telefon, zincirler, takvim. Bu ev bir şeyden korkuyor ve korktuğunu kimseye söylemiyor.', eksik: 'Saadet Hanım gözlüğünü buluyor, sen hâlâ akide şekerine bakıyorsun.' } },
      choices: [
        { t: 'Saadet Hanım’ın evinde tuhaf şeyler gördün.', to: 'a3c', sonuc: 'tamam', adim: 'k1_goz.ev' },
        { t: 'Saadet Hanım’ın salonunda oyalandın.', to: 'a3c' }] },

    a3c: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Salon küçük ve tertemiz. Duvarlarda siyah beyaz fotoğraflar: bıyıklı, gözlüklü bir adam, sınıf fotoğrafları, Boğaz’da bir vapur güvertesi. Her çerçevenin altında küçük bir tarih.'],
      ['saadet', 'Rauf. Eşim. On iki yıl oldu. Matematikçiydi. Ben Fransızca, o matematik. Evde hiçbir şey anlaşılmazdı.'],
      [N, 'Sehpada dantel örtü, örtünün üstünde bir kâse akide şekeri. Saadet Hanım bir tane alıp eline koyuyor. Çocukken bayramlarda yaşlılar böyle yapardı. Bir an kendini on yaşında hissediyorsun.'],
      [N, 'Tam o sırada salonun köşesindeki ev telefonu çalıyor. Eski, krem rengi, kablolu bir telefon. Saadet Hanım irkiliyor ama açmıyor.'],
      ['saadet', 'Üç gündür arıyor bu numara. Açınca hışırtı oluyor, sonra kapanıyor. Belki Cengiz’dir, belki yanlış numara. Yaşlanınca telefon bile insanı korkutur.'],
      [N, 'Telefon yedi kere çalıp susuyor. Pamuk telefona doğru yürüyüp ahizeyi kokluyor, sonra kuyruğunu çevirip uzaklaşıyor. Kedilerin bir bildiği var.'],
      [N, 'Saadet Hanım gözlüğünü buluyor ve bir zarf daha uzatıyor, bu sefer boş. “Yarın bunu getir” diyor, “içine bir şey koymadım, sadece seni hatırlasın diye.” Zarfın üstünde: “À demain.” Yarın görüşürüz demekmiş.'],
      [N, 'Merdivenleri inerken uygulama bağırıyor: “Bekleme süresi aşıldı.” Dört dakika içeride kaldın. Algoritmanın gözünde dört dakika bir teslimat. Saadet Hanım’ın gözünde dört dakika bir ziyaret.']],
      next: 'a4' },

    a4: { set: 'sokak', mood: 'gergin', on: ['cemo', 'volkan'], lines: [
      [N, 'Akşamüstü, Ergenekon Caddesi’ndeki benzinliğin arkası. Kuryelerin gayriresmî karargâhı. Bir çay ocağı, beş tabure, bir sürü motor.'],
      [N, 'Cemo motorunun selesine yayılmış oturuyor. Yirmi sekiz yaşında, altı yıllık kurye, Adanalı. Seni görünce kollarını açıyor.'],
      ['cemo', 'Kardeşimmm! Geldin mi? Gel bak, kâğıt yazdık. İmza topluyoruz.'],
      [N, 'Kâğıtta büyük harflerle: “Kapıda yönetimine. Kabul oranı cezası kaldırılsın. Kaza sigortası verilsin. Yağmur bonusu sabitlensin.” Altında on dört imza.'],
      [N, 'Yan taburede Volkan oturuyor. Otuz bir yaşında, uygulamanın en yüksek puanlı kuryelerinden. Üstünde kendi parasıyla aldığı kırmızı bir ceket, göğsünde “Süper Kurye” rozeti.'],
      ['volkan', 'Cemo yine dilekçe yazmış. Abi bunu kim okuyacak? Plazadaki çocuklar mı? Onlar seni haritada nokta olarak görüyor.'],
      ['cemo', 'Nokta da birleşir Volkan. Çizgi olur.'],
      ['volkan', 'Ben çizgi mizgi bilmem. Esra hamile, bebek kasımda. Ben sendika yemem, mama yerim. Bu hafta iki yüz yirmi teslimat yapacağım.'],
      [N, 'Volkan sana dönüyor, telefonunu sallıyor. Ekranda yüz doksan bir teslimat. Yanında sen, yüz kırk dokuz. Arada bir okyanus.'],
      ['volkan', 'Sen kaçtasın? Yüz kırk mı? Gel seninle bir iddiaya girelim. Pazar gecesine kadar kim önde bitirirse öbürü ona bir hafta çay ısmarlar.'],
      [N, 'Cemo bir yudum çay alıyor. “Geçen ay Ali düştü” diyor, sesi değişiyor. “Bomonti’de. Kolu kırıldı. Kapıda ne dedi biliyor musun? Geçmiş olsun bildirimi attı. Kapıcık’lı. Bir bandaj resmiyle.”'],
      [N, 'Kimse gülmüyor. Volkan bile. Ali’yi hepiniz tanıyorsunuz. Ali şimdi annesinin yanında, Sivas’ta, kolunun iyileşmesini bekliyor. Kapıda ona tek kuruş ödemedi.'],
      [N, 'Cemo kalemi uzatıyor. Volkan elini. İkisi de sana bakıyor. Çay ocağındaki adam bile demliği bırakmış, seni izliyor.']],
      ipucu: 'Bu taburelerde herkes birinin tarafındadır. Tarafsız kalmak da burada bir taraftır, ama en komik olanı.',
      choices: [
        { t: 'Kalemi al. Dilekçeye imzanı at.', to: 'a4b', set: 'dilekce_imza', guven: { cemo: +1, puan: -1 } },
        { t: 'Volkan’ın elini sık. “Hazır ol, çay demlet.”', to: 'a4b', set: 'volkan_yaris', guven: { puan: +1, cemo: -1 } },
        { t: 'İkisinin arasına otur. “Ben size ikinize de çay ısmarlarım, yeter ki susun.”', to: 'a4b', set: 'ikisi_gul' }] },

    a4b: { set: 'sokak', mood: 'gergin', on: ['cemo', 'volkan'], lines: [
      [N, 'İmzanı atıyorsun. Cemo kâğıdı havaya kaldırıp öpüyor. Volkan gözlerini deviriyor ama kâğıda bir saniye fazla bakıyor. Sanki adını orada görmek istermiş gibi.', 'dilekce_imza'],
      [N, 'Volkan’ın elini sıkıyorsun. Cemo kâğıdı katlayıp cebine koyuyor, hiçbir şey demiyor. Hiçbir şey dememesi, Cemo için uzun bir nutuk.', 'volkan_yaris'],
      [N, 'Çay ısmarlıyorsun. Üç bardak. Cemo dilekçeyi anlatmaya devam ediyor, Volkan teslimat sayısını. Sen ikisini de dinliyormuş gibi yapıp çayını içiyorsun. Diplomasi budur.', 'ikisi_gul'],
      [N, 'Tam kalkacakken Volkan’ın telefonu çalıyor. Ekrana bakıyor ve yüzü değişiyor. Kalkıp benzinliğin köşesine, tuvaletlerin oraya yürüyor. Sırtı size dönük.'],
      [N, 'Sesi gelmiyor ama elleri konuşuyor: “tamam, tamam, anladım.” Bir kâğıda bir adres yazıyor. Sonra kâğıdı katlayıp ceketinin iç cebine koyuyor.'],
      ['cemo', 'Yine mi o VIP işler? Volkan, bak, bunların arkası temiz değil. Uygulama dışı iş, sigorta yok, kim olduğu belli değil.'],
      ['volkan', 'Abi zarf taşıyorum, zarf. Avukat evrakı. Adam söyledi, “açmayın, gizli belge.” Bir saatte bin beş yüz lira. Kapıda bana bunu bir haftada vermiyor.'],
      ['cemo', 'Hangi avukat kuryeye Telegram’dan iş verir lan?'],
      ['volkan', 'Modern avukat. Hadi eyvallah. Benim bebek mama ister.'],
      [N, 'Volkan kırmızı ceketini düzeltip motoruna biniyor ve gidiyor. Cemo arkasından bakıyor, sonra sana. “Bu çocuk iyi çocuk” diyor. “Ama iyi çocukları da kullanırlar.”'],
      [N, 'Çay ocağındaki adam demliği yeniden ocağa koyuyor. Gökyüzü kararıyor. Ergenekon’un ışıkları birer birer yanıyor. Senin de eve uğrama vaktin geldi.']],
      next: 'g1cemo' },

    // Benzinlikte Cemo: uzun, karşılıklı konuşma.
    g1cemo: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Volkan’ın motorunun sesi Ergenekon’un sonunda kayboluyor. Taburede Cemo’yla ikiniz kalıyorsunuz, bir de soğumuş çaylar.'],
      ['cemo', 'Kardeşim, sana bir şey sorayım mı? Sen bu işe niye girdin? Yüzünde okul yazıyor senin.'],
      [N, 'Yüzünde okul mu yazıyor? Kask camındaki yansımana bakıyorsun. Yazmıyor. Ama Cemo okumuş.'],
      ['cemo', 'Söyleme, söyleme. Herkesin bir hikâyesi var. Benimki Adana’dan buraya otobüsle on altı saat. Bavulda iki gömlek, bir de annemin dolması.'],
      [N, 'Cemo gülüyor. Gülerken bıyığının ucu titriyor. Altı yıllık kurye, altı yıllık gülüş.'],
      ['cemo', 'Ali de öyle geldi. Sivas’tan. Şimdi yine Sivas’ta, kolu alçıda. Kapıda ona bir bildirim attı, biliyorsun.'],
      ['cemo', 'Algoritma da insan yapımı kardeşim. Birisi oturup bunu yazdı. Yazan kişi bir gün bunu okuyacak. Okumazsa biz okuturuz.'],
      [N, 'Cemo dilekçeyi cebinden çıkarıp dizinin üstünde düzeltiyor. Kâğıt çay lekeli, imzalar yamuk. Ama düz duruyor.'],
      ['cemo', 'Neyse. Ben çok konuştum. Sen konuş. Ne diyorsun?']],
      tepki: [
        { satir: 3, secenekler: [{ t: 'Dolma da geldi mi?', y: 1, ifade: 'kahkaha', cevap: 'Geldi tabii! Otogarda bitti ama. Hatırası kaldı.' }, { t: '(gül)', y: 0 }, { t: 'İki gömlek az.', y: -1, ifade: 'saskin', cevap: 'Az mı? Biri bugün hâlâ üstümde kardeşim.' }] },
        { satir: 6, secenekler: [{ t: 'Okuturuz.', y: 1, ifade: 'gulumse', cevap: 'İşte bu! Aslanım benim.' }, { t: '(başını salla)', y: 0 }, { t: 'Kimse okumaz.', y: -1, ifade: 'uzgun', cevap: 'Okumaz, bilirim. Ama yazmazsak hiç okumaz.' }] }],
      ipucu: 'Cemo’ya ne sorarsan sor, cevabı uzun olacak. Ama her cevabı bir yere çıkıyor.',
      choices: [
        { t: '“Ali’ye bir sesli mesaj atalım. İkimiz.”', to: 'g1cemo2', set: 'g1_ali_mesaj', guven: { cemo: +1 } },
        { t: '“Sen niye bırakmıyorsun bu işi Cemo?”', to: 'g1cemo2', set: 'g1_cemo_neden' },
        { t: '“Bu dilekçeyi gerçekten kim okuyacak?”', to: 'g1cemo2', set: 'g1_cemo_dilekce' }] },

    g1cemo2: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Cemo telefonu çıkarıp kaydı başlatıyor. “Kardeşimmm” diye açıyor, sonra telefonu sana uzatıyor. Sen de “Ali, geçmiş olsun” diyorsun. Cemo araya giriyor: “Kapıda’dan daha samimi!”', 'g1_ali_mesaj'],
      ['cemo', 'Bak şimdi bu mesaj Sivas’a gidecek. Ali annesine dinletecek. Annesi “bunlar kim” diyecek. Ali “ailem” diyecek. Böyle işte.', 'g1_ali_mesaj'],
      [N, 'İki dakika sonra Ali’den cevap geliyor. Sesli. Arkada bir televizyon, bir de yaşlı bir kadının sesi: “Yemeğini yesin onlar da.”', 'g1_ali_mesaj'],
      ['cemo', 'Bırakırsam grup kimde kalır? Volkan’da mı? Volkan grubun adını “Prim Avcıları” yapar, vallahi yapar.', 'g1_cemo_neden'],
      [N, 'Cemo gülüyor ama gözü yolda. Bir motor geçiyor, turuncu çanta. Tanımıyor. Yine de el kaldırıyor.', 'g1_cemo_neden'],
      ['cemo', 'Bir de şu var kardeşim. Ben bu şehirde motor sürmeyi biliyorum. Başka bir şeyi o kadar iyi bilmiyorum. Bilene kadar buradayım.', 'g1_cemo_neden'],
      ['cemo', 'Kimse. Plazadaki çocuklar bunu açmaz bile. Ama imza atan okur. Kendi adını görür. Bir daha sustuğunda o imza aklına gelir.', 'g1_cemo_dilekce'],
      [N, 'Cemo kâğıdı katlıyor, cebine koyuyor, cebinin üstüne iki kere vuruyor. Orada güvende.', 'g1_cemo_dilekce'],
      ['cemo', 'Kâğıt kimseyi kurtarmaz kardeşim. Kâğıdı imzalayan insanlar kurtarır. Kâğıt sadece hatırlatır.', 'g1_cemo_dilekce'],
      [N, 'Çay ocağındaki adam iki bardak daha koyuyor, sormadan. Bu tabureler sormadan çay koyulan son yerlerden biri.']],
      next: 'a5' },

    // Mini oyun (sohbet): Tuba'dan gece mesajları. Volkan'ın telefon konuşmasını kulağına küpe et.
    g1tuba: { set: 'ev', lines: [
      [N, 'Kaskını takmadan önce telefon bir daha titriyor. Tuba. Tuba bir mesajla yetinmez.']],
      ipucu: 'Tuba her şeyi bir burca bağlar. Bazen de doğru şeyi yanlış burca.',
      oyun: { tur: 'sohbet', kim: 'tuba', soru: 'Tuba yazıyor. Kehanet ve dedikodu bir arada.', akis: [
        ['tuba', 'kanka yediyi gördün mü bugün'],
        ['tuba', 'gördüysen yaz. büyük yedi. hissediyorum'],
        { secenek: [
          { t: 'Yedi lira bahşiş aldım, o mu?', y: 1, cevap: [['tuba', 'yok o küçük yedi. büyük yedi daha gelmedi']] },
          { t: 'Tuba, burçları uyduruyorsun.', y: -1, cevap: [['tuba', 'akrep burcu uydurmaz. akrep gözlem yapar']] },
          { t: 'Yedi ne ya?', y: 0, cevap: [['tuba', 'bilmiyorum. o yüzden heyecanlı']] }] },
        ['tuba', 'bişey daha'],
        ['tuba', 'volkan bugün yine geldi. telefonda “kurtuluş, arka sokak, yarın” dedi'],
        ['tuba', 'beni görünce sustu. volkan hiç susmaz. sustuysa bişey var'],
        { secenek: [
          { t: 'Bir daha duyarsan bana yaz.', y: 1, cevap: [['tuba', 'yazarım. akrep yazar'], ['tuba', 'dayıma söyleme ama. o “böbreğine karışma” diyor']] },
          { t: 'Volkan’a karışma Tuba.', y: -1, cevap: [['tuba', 'dayım gibi konuştun. dayım da öyle diyor']] },
          { t: 'Bin beş yüz liraya ben de taşırım.', y: 0, cevap: [['tuba', 'kanka şaka yapma. gözlerim büyüdü şu an']] }] },
        ['tuba', 'tamam yat şimdi. ay yay burcunda. yay burcu kuryeleri sever'],
        { secenek: [
          { t: 'Yarın çorbayı oturarak içeceğim, söz.', y: 1, cevap: [['tuba', 'dayıma söylüyorum. madalya hazırlasın']] },
          { t: 'Gece mesaisine çıkıyorum, yatmak yok.', y: 0, cevap: [['tuba', 'dikkat et. yedi önemli. YEDİ']] }] }],
        sonucMetni: { iyi: 'Tuba bir kurt emojisi atıyor. Neden kurt, bilmiyorsun. Tuba da bilmiyor.', orta: 'Tuba bir ay emojisi atıyor. Yay burcunda bir ay.', kotu: 'Tuba “neyse” yazıyor. Tuba’nın “neyse”si bir akrep iğnesi.' } },
      choices: [
        { t: 'Tuba’yla yazıştın. Volkan’ın telefonu aklında.', to: 'a6', sonuc: 'iyi', adim: ['k1_goz.volkan', 'k1_yan.tuba'] },
        { t: 'Tuba’yla yazıştın.', to: 'a6', sonuc: ['orta', 'kotu'], adim: 'k1_yan.tuba' },
        { t: 'Tuba’nın mesajlarını sabaha bıraktın.', to: 'a6' }] },

    g1r: { route: [['gorev_k1_goz', 'g1bonus'], ['', 'a9']] },

    // Görev ödülü (k1_goz): gece ocağında bir kâse.
    g1bonus: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Sabaha karşı üç buçuk. Lezzet Durağı’nın gece ocağının önünden geçiyorsun. Nazmi Usta’nın oğlu camdan el sallıyor, elinde bir kâse.'],
      [N, '“Babam bıraktı bunu” diyor. “Kapıcık’ın haberi yok. Babam dedi ki, mahallenin gözüne bir çorba.”'],
      [N, 'Kâsenin kenarında bir dilim limon. Saadet Hoca’nınki gibi. Kapıda’nın puan sisteminde bunun karşılığı yok. Senin sisteminde var.']],
      next: 'a9' },

    a5: { set: 'ev', on: ['anne'], lines: [
      [N, 'Akşam yedi buçuk. Feriköy, üçüncü kat, iki oda bir salon. Kapıyı açar açmaz kızarmış soğan kokusu.'],
      [N, 'Annen mutfakta, nöbet çantasını hazırlıyor. Şişli’deki devlet hastanesinde hasta bakıcı, bu hafta gece nöbetinde. Siz birbirinizi kapı aralarında görüyorsunuz.'],
      ['anne', 'Geldin mi? Yemek ocakta. Tuzuna bakmadım, sen bak. Kaskını çıkar, aklını da yerine tak.'],
      [N, 'Buzdolabının kapağında notlar. Annenin el yazısı: “Elektrik faturası salı. Babanın kredisi ayın onu. Sen ders çalış.” Son cümlenin altı iki kere çizilmiş.'],
      [N, 'Telefonun titriyor. Bir e-posta, üniversiteden: “Kayıt dondurma süreniz bahar döneminde sona erecektir. Lütfen öğrenci işlerine başvurunuz.” Hemen ekranı kapatıyorsun.'],
      [N, 'Annen çantanın fermuarını kapatıyor, sana bakıyor. Gözlerinin altı mor. Sekiz saattir ayakta, şimdi on iki saat daha ayakta kalacak.'],
      ['anne', 'Okul nasıl? Hocalar ne diyor? Bu dönem notların düzelecek mi? Baban olsa sorardı, ben soruyorum işte.'],
      [N, 'Babanın adı geçince mutfak bir an sessizleşiyor. Ocaktaki tencerenin kapağı bile tıkırdamayı kesiyor.'],
      [N, 'Masanın üstünde annenin ilaç kutusu. Bel ağrısı için. Kutunun yarısı boş. Geçen hafta doluydu.'],
      [N, 'Sen bu dört ayda her sabah evden “derse gidiyorum” diye çıktın. Sonra Lezzet Durağı’nın önünde kaskını taktın. Akşam dönüp “kütüphanedeydim” dedin. Annen her seferinde “aferin” dedi.'],
      [N, 'Kapıda’nın turuncu çantasını da hep merdiven altındaki dolapta saklıyorsun. Annen çantayı biliyor. “Okurken harçlık çıkarıyor” diye biliyor. Yarım doğru, bütün yalandan daha ağır.'],
      [N, 'Annen cevabı bekliyor. Elinde nöbet çantası, kapının eşiğinde.']],
      ipucu: 'Bir yalan bugün bir kapıyı kapatır, yarın iki kapı açar. Annen yorgun ama kör değil.',
      choices: [
        { t: '“İyi anne. Derslere gidiyorum, notlar düzelecek.”', to: 'a5b', set: 'anne_yalan', guven: { anne: -1 } },
        { t: '“Biraz zorlanıyorum anne. Sonra konuşalım mı?”', to: 'a5b', set: 'anne_yarim', guven: { anne: +1 } },
        { t: '“Sen nöbete geç kalma. Ben sana çay koyayım termosa.”', to: 'a5b', set: 'anne_konu' }] },

    a5b: { set: 'ev', on: [], lines: [
      [N, 'Annen gülümsüyor. “Aferin” diyor. Alnından öpüyor, kapıyı kapatıyor. Yalan kapının arkasında kalıyor, ama sen de onunla beraber kalıyorsun.', 'anne_yalan'],
      [N, 'Annen bir an duruyor. “Zorlanmak iyidir” diyor. “Zorlanmayan öğrenmez.” Kapıdan çıkarken bir daha dönüp bakıyor. Sanki yarım cümleyi duymuş gibi.', 'anne_yarim'],
      [N, 'Termosa çay koyuyorsun. Annen termosu alırken bileğini tutuyor, bir saniye. “Sen hep böyle yaparsın” diyor. “Soruyu çaya boğarsın.” Kapı kapanıyor.', 'anne_konu'],
      [N, 'Annen gidiyor. Kapı kapanınca ev bir anda büyüyor. Salonun köşesinde babanın koltuğu duruyor, üstünde hâlâ onun hırkası. Kimse kaldırmadı. Kimse kaldırmayı teklif etmedi.'],
      [N, 'Tencereden bir tabak kızarmış soğanlı patates alıyorsun. Tuzu tam. Annen tuzuna bakmadım dedi ama annenin tuzu hiç şaşmaz. Bu da onun bir yalanı. Küçük, sevimli bir yalan.'],
      [N, 'Telefonu açıp bankanın uygulamasına bakıyorsun. Fıstık’ın taksidi, babanın kredisi, elektrik. Toplam bir rakam çıkıyor. O rakama uzun süre bakarsan rakam da sana bakmaya başlıyor.'],
      [N, 'Hesap şu: üç bin lira prim gelirse ayın onundaki taksit çıkıyor. Gelmezse annen nöbet ekleyecek. Annen nöbet eklerse beli tutulacak. Belinin tutulması bir ilaç kutusuna mal olacak.'],
      [N, 'Tuba’dan mesaj geliyor: “Boğa burcu bu gece yeni biriyle tanışabilirmiş. Ama dikkat, yedi rakamı. Yedi önemli.” Altında bir kristal küre resmi. Tuba kristal küre resmini her şeye koyar.'],
      [N, 'Üniversitenin e-postasını tekrar açıyorsun. Bahar dönemi. Yani dört ay sonra. Dört ay sonra ya okula dönersin ya da kaydın silinir. İkisinin ortası yok, ortası bu ev.'],
      [N, 'Kaskını alıyorsun. Kaskın arkasında Cemo’nun yapıştırdığı etiket: “Yavaş, Fıstık.” Cemo ilk haftanda yapıştırmıştı. “Yavaş git ki uzun gidesin” demişti. Hiç yavaş gidemedin.'],
      [N, 'Uygulamayı açıyorsun. “Çevrimiçi” düğmesine basıyorsun. Kapıcık kanatlarını çırpıyor: “Gece mesaisine hoş geldin şampiyon!” Şampiyon olduğun bir şey yok ama Kapıcık’a inanmak istiyorsun.']],
      next: 'g1tuba' },

    a6: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Gece biri elli. Yine motordasın. Prim hedefi için gece vardiyası şart. Şehir boşalınca sipariş başına kazanç artıyor, uyku azalıyor.'],
      [N, 'Teslimat sayısı yüz elli yedi. Hedefe kırk üç var. Volkan’dan mesaj: “Ben iki yüz beşteyim. Çay demlemeye başla.” Mesajın sonunda bir çaydanlık resmi.'],
      [N, 'Yeni sipariş düşüyor. Lezzet Durağı gece de açık, Nazmi Usta’nın oğlu gece ocağında. Sipariş: “Mercimek çorbası, ekstra limon. Çok acil. Hayatım buna bağlı.”'],
      [N, 'Adres Cihangir. Yedinci kat. Altında bir not daha: “Asansör yok. Üzgünüm. Gerçekten üzgünüm.”'],
      [N, 'Cihangir’in yokuşları gece daha dik. Fıstık ikinci viteste inliyor. Bir kedi önünden geçiyor, sonra bir kedi daha, sonra bir köpek, kedileri kovalamıyor, onlarla yürüyor.'],
      [N, 'Apartmanın kapısı açık. İçeride daracık bir merdiven, her katta bir ampul, yarısı yanmıyor. Yukarıdan bir yerden tuhaf bir ses geliyor: biri kâğıt mı buruşturuyor, yağmur mu yağdırıyor?'],
      [N, 'Kapının ziline bakıyorsun. Zil yok, sadece iki tel sarkıyor. Kapının yanına kâğıt yapıştırılmış: “Zil bozuk. Merdivenden seslenin. Yedinci kattan duyarım. Her şeyi duyarım.”'],
      [N, 'Her şeyi duyarım ne demek? Merdiven boşluğuna bir kere öksürüyorsun. Yukarıdan, çok yukarıdan, bir ses: “Geliyor musun? Duydum. Öksürdün. Geliyor musun?”'],
      [N, 'Yedi kat. Çorba sıcak. Sayaç iki dakika diyor. Bacakların yüz elli yedi teslimat diyor.']],
      ipucu: 'Yedi katın bir sonu var. Oraya nasıl vardığın, kapıyı açan kişinin seni ilk nasıl göreceğini belirler.',
      choices: [
        { t: 'Koş. İkişer basamak. Çorba soğumasın.', to: 'a7', set: 'merdiven_kos', guven: { puan: +1 } },
        { t: 'Sakin çık. Her katta bir nefes.', to: 'a7', set: 'merdiven_sakin' },
        { t: 'Çıkarken söylen. Yüksek sesle. Duysunlar.', to: 'a7', set: 'merdiven_soylen' }] },

    a7: { set: 'apartman', mood: 'gece', on: ['mert'], adim: 'k1_yan.yedi', lines: [
      [N, 'İkişer ikişer çıkıyorsun. Altıncı katta ciğerlerin istifa ediyor, yedincide geri dönüyorlar. Kapının önüne vardığında nefesin bir lokomotif gibi.', 'merdiven_kos'],
      [N, 'Her katta bir nefes. Dördüncü katta pencereden Boğaz görünüyor, bir vapur ışıkları yanık geçiyor. Gece ikide bile şehir güzel. Sinir bozucu derecede güzel.', 'merdiven_sakin'],
      [N, '“Yedi kat. Gece iki. Mercimek. Ekstra limon.” Her kata bir kelime. Yedinci katta söyleyecek kelimen bitiyor, kapı açılıyor.', 'merdiven_soylen'],
      [N, 'Kapıyı açan kişinin kafasında kocaman kulaklıklar var. Yirmi altı yaşlarında, saçları dağınık, tişörtünün üstünde “Sessizlik de bir sestir” yazıyor. Elinde bir buruşuk naylon poşet.'],
      ['mert', 'Pardon, pardon. Yedi kat. Biliyorum. Ben de her gün çıkıyorum, alışamadım. Mert ben.'],
      [N, 'Arkasındaki odada bir masa dolusu tuhaf şey: kereviz sapları, eski ayakkabılar, bir tava, bir kutu mısır nişastası. Bir de mikrofon.'],
      ['mert', 'Ses efekti yapıyorum. Oyunlar, filmler için. Şu poşet var ya, yağmur sesi o. Kereviz, kemik kırılması. Nişasta da karda yürümek.'],
      ['mert', 'Ve bu gece bir oyunun motorsiklet sahnesine ses lazım. Kayıtlarım hep sahte duruyor. Sen gelirken aşağıda bir motor sesi duydum ve dedim ki işte bu.'],
      [N, 'Mert çorbayı alıyor ama içeri girmiyor. Kapının pervazına yaslanıp sana bakıyor. Gözleri yorgun, ama içinde bir şey parlıyor.'],
      ['mert', 'Saçma bir şey soracağım. Motorunun sesini kaydedebilir miyim? Beş dakika. Aşağıda. Söz, gerçekten beş dakika.'],
      [N, 'Gece ikide yedinci katta, elinde kereviz sapı tutan biri senden motorunun sesini istiyor. Hayat bazen sana bu tür sorular sorar. Cevabın ne?']],
      ipucu: 'Bazı kapılar sadece teslimat için açılır, bazıları biraz daha. Hangisi olduğuna sen karar verirsin.',
      choices: [
        { t: '“Tamam. Ama Fıstık’ın en iyi tarafından kaydet.”', to: 'a7b', set: 'mert_kayit', guven: { mert: +1 } },
        { t: '“Beş dakika kayıt, bir yıldız eksik verme. Anlaştık mı?”', to: 'a7b', set: 'mert_ucret', guven: { puan: +1 } },
        { t: '“Bu gece olmaz. Ama numaranı bırak, başka gece.”', to: 'a7b', set: 'mert_numara', guven: { mert: +1 } }] },

    a7b: { set: 'sokak', mood: 'gece', on: ['mert'], lines: [
      [N, 'Aşağıda Mert mikrofonu Fıstık’ın egzozuna doğrultuyor. Gaz veriyorsun. Mert gözlerini kapatıp dinliyor, sanki bir senfoni bu. “Mükemmel” diyor. “Biraz astımlı ama mükemmel.”', 'mert_kayit'],
      [N, 'Mert gülüyor. “Beş yıldız. Hatta altı, verebilseydim.” Beş dakika kayıt yapıyor ve gerçekten beş dakikada bitiriyor. Gece ikide sözünü tutan biri. Not edildi.', 'mert_ucret'],
      [N, 'Mert telefonunu uzatıyor. Numaranı yazıyorsun. Rehbere seni “Kurye, mercimek, Fıstık” diye kaydediyor. Sen de onu “Yedinci Kat” diye kaydediyorsun. Eşit puan.', 'mert_numara'],
      [N, 'Kayıt bitince Mert mikrofonu bir bebek gibi göğsüne bastırıyor. “Biliyor musun” diyor, “bu şehirde herkes motor sesinden şikâyet eder. Ben bu sese bayılıyorum. Bu ses, birinin bir yere yetişmeye çalıştığının sesi.”', '!mert_numara'],
      [N, 'Mert seninle merdivenleri iniyor, “bari kapıya kadar” diyor. Aşağıda Fıstık’a bakıp ıslık çalıyor. “Başka gece” diyor. “Ama bu sesi unutmayacağım. Şimdiden kafamda kaydettim.”', 'mert_numara'],
      ['mert', 'Gece ikide mercimek söyleyen tek insan ben değilimdir herhalde. Ama tek ekstra limoncu benim. Limon, ses tasarımcısının en iyi dostu. Uyutmaz.'],
      [N, 'Mert çorbanın kapağını açıp oracıkta, kaldırımda, bir kaşık alıyor. Gözleri kapanıyor. “Nazmi Usta” diyor. “Bu adamın çorbasının bir sesi var. Kaydedemiyorum ama var.”'],
      [N, 'Sokağın köşesinde bir kedi kavgası başlıyor. Mert refleksle mikrofonu o yöne çeviriyor. Sen gülüyorsun. Gece ikide, Cihangir’de, kaldırımda gülüyorsun. Bunu en son ne zaman yaptın?'],
      ['mert', 'Gülme sesini de kaydettim bu arada. Kusura bakma. Meslek hastalığı.', '!mert_numara'],
      ['mert', 'Gülme sesini de aklıma yazdım. Mikrofon yok ama kulak var. Meslek hastalığı.', 'mert_numara'],
      [N, 'Telefonun titriyor. Kapıcık sabırsız: “Yeni siparişler seni bekliyor!” Mert ekrana bakıyor, sonra sana. “Git” diyor. “Biri bir yere yetişmeye çalışıyor.”']],
      next: 'a8' },

    a8: { tel: { ad: 'Kuryeler Dayanışma', tur: 'grup' }, set: 'sokak', mood: 'gece', on: ['cemo?dilekce_imza'], lines: [
      [N, 'Gece iki kırk. Cihangir’den inerken telefon titriyor. Kapıda bildirimi: “Puanın değişti. 4,87’den 4,79’a.” Altında küçük bir not: “Müşteri yorumu: Çorba soğuktu.”'],
      [N, 'Hangi çorba? Hangi müşteri? Saadet Hanım mı? Olamaz. Burcu Hanım mı? Bebek uyuyan ev mi? Uygulama söylemiyor. Uygulama hiçbir zaman söylemiyor.'],
      [N, 'Sekiz binde bir puan. Kulağa küçük geliyor. Ama Volkan’ın deyişiyle, dört virgül sekizin altı “kırmızı bölge.” Kırmızı bölgede siparişler önce başkalarına gidiyor.'],
      [N, 'Aynı anda Kuryeler Dayanışma grubunda bir mesaj patlıyor. Cemo yazıyor:'],
      ['cemo', 'Kardeşlerim kimin puanı bu gece düştü? Benim düştü. Sebep: soğuk çorba. Ben bu gece çorba taşımadım.'],
      ['volkan', 'Benim de düştü. Sebep: kurye kaba. Ben bu gece kimseyle konuşmadım bile.'],
      ['cemo', 'Görüyor musunuz? Güncelleme. Rastgele puan kırıyorlar. Kimse itiraz etmezse bu böyle gider.'],
      [N, 'Grupta mesajlar birbirini kovalıyor. Herkesin puanı aynı saatte, aynı tür sebeplerle düşmüş. Tesadüf mü, yoksa bir algoritmanın gece mesaisi mi?'],
      [N, 'Uygulamada “Puana itiraz et” diye küçük, gri bir buton var. Dört aydır hiç basmadın. Basan kimseyi de tanımıyorsun.']],
      ipucu: 'Bir buton, bir grup, bir sessizlik. Algoritma her birini farklı not eder; insanlar da öyle.',
      choices: [
        { t: 'Gri butona bas. İtiraz et.', to: 'a8b', set: 'itiraz_et', guven: { puan: -1, cemo: +1 }, adim: 'k1_goz.grup' },
        { t: 'Gruba yaz: “Benim de düştü. Yarın hepimiz itiraz edelim.”', to: 'a8b', set: 'cemoya_yaz', guven: { cemo: +1 }, adim: 'k1_goz.grup' },
        { t: 'Telefonu cebine koy. Hedefe kırk iki teslimat var.', to: 'a8b', set: 'sus_devam', guven: { puan: +1 } }] },

    a8b: { set: 'sokak', mood: 'gece', on: [], lines: [
      [N, 'Butona basıyorsun. Bir form açılıyor: “İtiraz sebebinizi yüz kırk karakterle açıklayınız.” Yazıyorsun: “Ben o gece soğuk çorba taşımadım.” Gönder. Ekran: “İtirazınız değerlendirmeye alınmıştır.” Kapıcık sana göz kırpıyor.', 'itiraz_et'],
      [N, 'Mesajını gönderiyorsun. Cemo hemen bir sesli mesaj atıyor, sadece bir kelime: “Aslanım.” Altına on iki kişi başparmak koyuyor. Volkan koymuyor ama mesajı okuyor, iki mavi tik.', 'cemoya_yaz'],
      [N, 'Telefonu cebine koyuyorsun. Grup titremeye devam ediyor, cebin yanında bir arı kovanı varmış gibi. Kırk iki teslimat. Kırk bir. Gece daha uzun.', 'sus_devam'],
      [N, 'Sabaha karşı üç. Taksim’in arka sokakları. Bir grup genç, hepsi düğünden çıkmış gibi giyinmiş, kaldırımda oturuyor. Sipariş: “Dört dürüm. Bir de hayatın anlamı.” Not kısmına öyle yazmışlar.'],
      [N, 'Dürümleri veriyorsun. İçlerinden biri, papyonu çenesine kaymış bir çocuk, ciddi ciddi soruyor: “Anlamı da getirdin mi?” Diğerleri gülmekten yerlere yatıyor.'],
      [N, '“Anlam stokta yok” diyorsun. “Ama Kapıcık’a sorarsanız şampiyonsunuz.” Papyonlu çocuk sana elli lira bahşiş veriyor. Gecenin en iyi bahşişi, gecenin en saçma sorusundan geliyor.'],
      [N, 'Sonra Dolapdere’de bir eczane. Sonra Pangaltı’da bir kedi maması. Sonra yine Kurtuluş’ta bir lahmacun. Sayaç yüz altmış sekiz diyor. Hedefe otuz iki.'],
      [N, 'Volkan’dan mesaj: “İki yüz on iki. Yatıyorum. Rüyamda bile teslimat yapıyorum. Sen de yat, çay paran hazır olsun.” Sonunda yine o çaydanlık resmi.'],
      [N, 'Benzin ışığı yanıyor. Fıstık’ın göstergesi bir çizgiyi gösteriyor. Bir çizgi sana eve kadar yeter, ama ancak yokuşları kibar inersen.']],
      next: 'g1r' },

    a9: { set: 'ev', mood: 'gece', on: [], lines: [
      [N, 'Sabaha karşı dört. Eve dönüyorsun. Ev karanlık, annen hastanede. Buzdolabında yeni bir not: “Kızarmış soğan ocakta. Ben seni bilirim, yemeden yatarsın.”'],
      [N, 'Yatağa yatıyorsun, botları bile çıkarmadan. Tavana bakıyorsun. Bugün iki yüzden kırk iki eksik, puandan sekiz binde bir eksik, anneye bir yalan ya da yarım bir doğru eksik.'],
      [N, 'Mert’ten mesaj geliyor mu diye bakıyorsun. Bakmadığını kendine söylüyorsun. Sonra yine bakıyorsun.', 'mert_numara'],
      [N, 'Telefonda Mert’in kayıt yaptığı anın bir fotoğrafı var. Mert göndermiş, uygulamanın mesaj kısmından: Fıstık, mikrofon, gece. Altına yazmış: “Ses efekti: Kurye, umut, ikinci vites.”', 'mert_kayit'],
      [N, 'Kapıda’dan bir e-posta düşüyor gelen kutusuna. Konu satırı: “Performansınız hakkında görüşmemiz gerekiyor.” İmza: Burak, Bölge Operasyon Sorumlusu. Saat dört. Plazada biri dört’te e-posta mı yazıyor, yoksa bir program mı?'],
      [N, 'E-postayı açmıyorsun. Açarsan uyuyamazsın. Açmazsan da uyuyamazsın, ama hiç değilse ne yüzünden uyuyamadığını bilmezsin.'],
      [N, 'Kızarmış soğanlı patatesin kalanını tencereden, ayakta, çatalla yiyorsun. Annen görse “Tabak mı kırıldı” derdi. Tabak kırılmadı anne. Sadece insan bazen yorgun düşer.'],
      [N, 'Babanın koltuğuna bakıyorsun. Hırkası hâlâ orada. Baban da gece vardiyalarında çalışırdı, fırında. Sabah dörtte eve gelir, sana sıcak simit getirirdi. Şimdi sabah dörtte eve gelen sensin. Simit yok.'],
      [N, 'Tam gözlerin kapanırken telefon bir kez daha titriyor. Kapıda’dan yeni bir sipariş. Saat dört on.'],
      [N, 'Normalde dörtten sonra uygulamayı kapatırsın. Kapatmadın. Kapatmayı unuttun mu, yoksa bir şey mi bekliyordun? Kendine bu soruyu sormuyorsun. Cevabını biliyorsun çünkü.'],
      [N, 'Fıstık aşağıda, sokak lambasının altında, soğuyan motorundan tık tık sesler çıkarıyor. Mert duysa kaydederdi. Adını da koyardı: “Gece, bir motorun uykuya dalışı.”'],
      [N, 'Bu saatte? Ekrana bakıyorsun. Teslimat adresi tanıdık: Kurtuluş, arka sokak, sarı boyalı apartman, dördüncü kat.'],
      [N, 'Saadet Hanım. Gece dört on. Yetmiş dokuz yaşında bir kadın bu saatte ayran söylemez. Bu saatte ancak korkan biri bir şey söyler, sırf kapısına birinin gelmesi için.'],
      [N, 'Sipariş tek bir küçük ayran. Not kısmında, büyük harflerle, birinin güçlükle yazdığı belli bir mesaj var.'],
      [N, '“NAZMİNİN ÇOCUĞU GELSİN. TELEFON YİNE BİR ŞEY DEDİ. BU SEFER BİR ADAM ARADI. SAVCI OLDUĞUNU SÖYLEDİ. KORKTUM.”']],
      son: true,
      gelecek: 'Gelecek bölüm: Kapıya Bırakıldı. Saadet Hanım’ın kapısında bir savcının sesi, bir veteriner kliniğinde sivri dilli biri ve Kapıda’dan “Görüşmemiz gerekiyor” diye başlayan bir e-posta. Prime kırk iki teslimat var; pazar gecesine üç gün.' }
  }
};
