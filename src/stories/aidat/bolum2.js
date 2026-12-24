import { N } from '../_ortak.js';

// Aidat Ödenmeden Ölünmez · Sezonluk dizi · Bölüm 2: "Kaza Süsü"
// Kanon: docs/AIDAT_KANON.md
// Mekânlar: mahzen (sığınak merdiveni), apartman (lobi), resmi_daire (karakol), ev (akşam).
// KARAKTERLER: nalan, remzi, gulseren, ferruh, burak, ezgi, kaya, lal, hulusi.
// Okunan önceki bayraklar: mesaj_dinle / mesaj_cevap / mesaj_birak, delil_sesli_mesaj, toplanti_kayit / toplanti_soru, kapi_ac / kapi_delik,
//   gece_kaya / gece_gulseren / gece_remzi, kedi_evet, gelis_kurabiye.
// Bu bölümün bayrakları:
//   nalan_mesaj / nalan_yari / nalan_sakla        Komiser'e sesli mesajı anlatma
//   ampul_vida / ampul_nalan / ampul_birak        ampul (vida ve nalan: delil ampul)
//   izle_ferruh / izle_gulseren / izle_burak      ifadeler sırasında kimi izledin
//   lal_teselli / lal_anlat / lal_bosluk          Lal geldiğinde
//   hulusi_sor / hulusi_kov                       emlakçının dedikodusu (hulusi_sor: Ferruh dairesini satışa çıkarmış)
//   ifade_yardim / ifade_geri                     karakolda Nalan'a ses işi teklifi

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Lale Apartmanı’na taşındın. İlk toplantıda Necdet Bey yedek akçeden dört yüz bin liranın eksik olduğunu söyledi.'],
    ['Toplantıyı telefonuna kaydettin.', 'toplanti_kayit'],
    ['Gece Necdet Bey sana sesli mesaj attı: “Sekizde lobiye gel, şahit ol.”'],
    ['Mesajın son iki saniyesini büyüttün: mermerde bir tıkırtı.', 'mesaj_dinle'],
    ['Gece merdivende biri vardı. Kapıyı açtın, ışık yandı, kimse yoktu.', 'kapi_ac'],
    ['Sabah yedi on. Remzi Efendi, Necdet Bey’i sığınak merdiveninin dibinde buldu.']],
  gorevler: [
    { id: 'a2_kaza', ad: 'Kaza değil', alt: 'Polis “kaza” diyecek. Sen bir ses duydun. Duyduğunu kanıtla.',
      adimlar: [{ id: 'ampul', ad: 'Ampulün sırrını çöz' }, { id: 'siginak', ad: 'Sığınağa bir dakika bak' }, { id: 'komiser', ad: 'Komiser’e işe yarar bir şey göster' }], gerek: 2,
      odul: { guven: { nalan: +1 }, not: 'Komiser Nalan sana daha çok güveniyor · sezon ipucu: sığınağın ikinci anahtarı “Denetim” etiketli çivide durur.' } },
    { id: 'a2_yan', ad: 'Lal yalnız', yan: true, alt: 'Necdet Bey’in torunu bu şehirde bir tek dedesini tanıyordu.',
      adimlar: [{ id: 'lal', ad: 'Lal’in yanında ol' }],
      odul: { not: 'Lal sana güveniyor. Lahmacunun maydanozunu bile sana ayıkladı.' } }],
  nodes: {
    // GÖREVLER VE MİNİ OYUNLAR: soğuk açılış (g2soguk, ses dalgası), olay yeri ekibinden önce sığınak (g2ara), Lal'e süreli
    // karar (b3), karakolda Komiser'e kanıt (g2kanit), Lal'le lahmacun başında uzun konuşma (g2lal).
    g2soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Bir ekran. Yeşil bir ses dalgası. Saat yirmi üç otuz sekiz. Bir adamın sesi: “Komşu, yarın sekizde lobiye gel.”'],
      [N, 'Dalganın son iki saniyesi büyütülüyor. Üç keskin tepe. Mermerde bir şey. Tık. Tık. Tık.'],
      [N, 'Sesi gönderen adam artık cevap vermeyecek. Ama ses hâlâ konuşuyor.'],
      [N, 'Bu ekrana geri dönmek için önce bir sığınak merdiveninin başında herkesin önünde elini kaldırman gerekecek.']],
      next: 'b0' },

    g2ara: { set: 'mahzen', mood: 'gergin', lines: [
      [N, 'Komiser Nalan telefonda, merdivenin başında. Olay yeri ekibi yolda. Sığınakta tek başınasın. Bir dakikan var, belki daha az.']],
      ipucu: 'Bir şey alınmışsa yerinde iz kalır. Biri gelmişse zeminde. Biri girmişse anahtarın yerinde.',
      oyun: { tur: 'ara', soru: 'Olay yeri ekibi gelmeden sığınağa bak.', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'sag_raf', ad: 'Dolabın rafı', t: 'Rafta klasörler dizili. Biri eksik. Tozda dikdörtgen bir iz. Yeni. Dün gece alınmış gibi.' },
          { yer: 'zemin', ad: 'Merdivenin dibi', t: 'Taşta küçük, yuvarlak, parlak bir çizik. Bir bastonun metal ucu böyle iz bırakır. Kauçuk bırakmaz.' },
          { yer: 'kemer_yani', ad: 'Anahtar çivisi', t: 'Kemerin yanındaki çivi boş. Altında silik bir etiket: “Sığınak. İkinci anahtar: Denetim.”' },
          { yer: 'sandik', ad: 'Sandık', bos: true, t: 'Sandığın arkasından kablolar, bir vınlama. Bir makine çalışıyor. Ne olduğunu bilmiyorsun ama elektrik faturasını sevmiyor.' },
          { yer: 'sol_raf', ad: 'Sol raf', bos: true, t: 'Remzi Efendi’nin turşu kavanozları. Etiketler: “Lahana 2023.” “Biber 2024.” “Dokunma.”' },
          { yer: 'mum', ad: 'Mum', bos: true, t: 'Elektrik kesilince yakılsın diye bir mum. Necdet Bey kenarına yazmış: “Mum da masraf.”' }],
        sonucMetni: { tamam: 'Boş bir raf, bir metal izi, boş bir çivi. Komiser dönmeden yukarı çıkıyorsun. Kalbin merdivenden hızlı.', eksik: 'Komiser Nalan aşağı sesleniyor: “Kim var orada?” Bakacak vaktin bitti.' } },
      choices: [
        { t: 'Sığınakta izleri gördün.', to: 'b1c', sonuc: 'tamam', adim: 'a2_kaza.siginak' },
        { t: 'Sığınağa yarım baktın.', to: 'b1c' }] },

    g2kanit: { set: 'resmi_daire', on: ['nalan'], lines: [
      ['nalan', 'Elin boş gelmedin herhalde. Göster bakalım. Ama bana podcast anlatma.']],
      ipucu: 'Komiser sesi duymadı. Ona sesi gösterecek bir şey lazım. Ya da sesi duyanın notunu.',
      oyun: { tur: 'kanit', kim: 'nalan', soru: 'Komiser Nalan’a ne gösteriyorsun?', esyalar: [
        { id: 'mesaj', delil: 'sesli_mesaj', sonuc: 'dogru', tepki: 'Nalan mesajı iki kere dinliyor. Sakızını bırakıyor. “Son iki saniye” diyor. “Bir daha.”' },
        { id: 'dalga', ad: 'Ses dalgası ekranı', t: 'Sesli mesajın son iki saniyesi, büyütülmüş: üç keskin tepe.', sonuc: 'dogru', tepki: 'Nalan ekrana eğiliyor. “Bu tıkırtı ne?” “Metal uç” diyorsun. “Mermerde.” Nalan bir şey yazıyor.' },
        { id: 'not', ad: 'Ses haritası notu', t: '“23.20. 2 bahçeye çıktı, kauçuk. Bodrumda motor?”', sonuc: 'dogru', tepki: 'Nalan notu okuyor. “Kauçuk ne?” “Gülseren Hanım’ın bastonu” diyorsun. “Ses etmez.” Nalan kaşını kaldırıyor.' },
        { id: 'kurabiye', ad: 'Annenin kurabiyesi', t: 'Son iki tane. Biri kırık.', sonuc: 'komik', tepki: 'Nalan kırık olanı alıyor. “Rüşvet kabul etmem” diyor. Yiyor.' },
        { id: 'kartvizit', ad: 'Hulusi’nin kartviziti', t: '“Hulusi Emlak. Olaysız evler.”', sonuc: 'yanlis', tepki: 'Nalan kartı çöpe atıyor. “Bu adamı bugün üç kere gördüm. Üçünde de kartvizit verdi.”' }],
        sonucMetni: { dogru: 'Komiser Nalan defterine bir kelime yazıyor: “Baston.” Altını iki kere çiziyor.', komik: 'Kurabiye bitti. Komiser bir şey yazmadı ama bir kurabiye yedi.', yanlis: 'Hulusi’nin kartviziti çöpte. Komiser seni süzüyor.' } },
      choices: [
        { t: 'Komiser’e işe yarar bir şey gösterdin.', to: 'b5c', sonuc: 'dogru', adim: 'a2_kaza.komiser' },
        { t: 'Komiser’e gösterecek bir şey bulamadın.', to: 'b5c' }] },

    g2lal: { set: 'ev', on: ['lal'], adim: 'a2_yan.lal', tepki: [
      { satir: 3, secenekler: [{ t: 'Çok titizmiş.', y: 1, ifade: 'gulumse', cevap: 'Titiz değil. Dedem.' }, { t: '(başını salla)', y: 0 }, { t: 'Ampul işte.', y: -1, ifade: 'kizgin', cevap: 'Ampul değil. Dedemin ampulü.' }] },
      { satir: 9, secenekler: [{ t: 'Anlaştık.', y: 1, ifade: 'gulumse', cevap: 'Anlaştık. Kuruşu kuruşuna.' }, { t: 'Bakarız.', y: 0 }, { t: 'Bu iş tehlikeli.', y: -1, ifade: 'endiseli', cevap: 'Dedem için tehlikeliydi. Artık değil.' }] }], lines: [
      [N, '“Kaza değil” diyorsun. Lal başını kaldırıyor. Gözleri hâlâ dolu ama içinde başka bir şey de var artık.'],
      ['lal', 'Emin misin? Polis emin değil. Komiser bile emin değil.'],
      [N, '“Ampul yanmamıştı” diyorsun. “Gevşetilmişti. Ben sıkınca yandı.”'],
      ['lal', 'Dedem ampulleri hep kendisi takardı. Remzi Efendi’ye bile bırakmazdı. Sıkı takardı, bir daha sökülmesin diye.'],
      [N, '“Bir de mesaj var” diyorsun. “Son iki saniyede bir ses. Tık. Tık.”'],
      ['lal', 'Baston mu? Bu apartmanda iki baston var. Gülseren Teyze’ninki, bir de...'],
      [N, 'Lal cümlesini bitirmiyor. Bitirmek istemiyor. Bu apartmanda herkes ona bayramda harçlık vermiş.'],
      ['lal', 'Hayır. Bu apartmanda herkes beni büyüttü. Birinin dedemi... Hayır.'],
      [N, '“Kimseyi suçlamıyorum” diyorsun. “Sadece duyduğumu söylüyorum.”'],
      ['lal', 'Peki. O zaman birlikte duyalım. Sen sesi dinle, ben defteri okurum.'],
      [N, 'Lal lahmacunundan ilk lokmayı alıyor. Soğumuş. Yine de yiyor. Sonra ayıkladığı maydanozu sana uzatıyor, sebepsiz.'],
      ['lal', 'Dedem derdi ki, bir kuruş eksikse bütün defter yanlıştır. Bu apartmanda dört yüz bin eksik. Bütün apartman yanlış.']],
      next: 'b5d' },

    b0: { set: 'mahzen', mood: 'gergin', bolum: 'Bölüm 2 · Kaza Süsü', on: ['nalan', 'remzi'], lines: [
      [N, 'Saat sekiz. Necdet Bey’in seni beklediği saat. Lobide değil, sığınağın merdiveninde, bir polis şeridinin arkasındasın.'],
      [N, 'Komiser Nalan merdivenin tepesinde duruyor. Kırk beşlerinde, koyu renk ceket, saçları sımsıkı topuz. Sakız çiğniyor. Ritmik, düzenli, bir metronom gibi. Sigarayı bırakmış, belli. Sakız yerini almış.'],
      [N, 'Aşağıda adli tıp ekibi. Flaşlar patlıyor. Necdet Bey’in gözlüğü bir poşete giriyor. Kalemleri bir poşete. Ama elleri boş. Yeşil defter, odasında bulunmuş, masasında. Bir tek o.'],
      ['nalan', 'Karanlık merdiven, yanmış ampul, altmış sekiz yaşında bir adam, gece yarısı. Bunun adı kaza. Ben yirmi yıldır bu işi yapıyorum, bu kadar kaza görmedim ama bu kaza.'],
      [N, 'Nalan Komiser sakızını bir kere patlatıyor. Sonra apartman sakinlerine dönüyor. Hepsi lobide, pijamalı, bornozlu, şaşkın. Biri hariç: Ferruh Bey, takım elbisesiyle.'],
      ['nalan', 'Necdet Bey’i en son kim gördü? Kim konuştu? Dün gece saat on birden sonra?'],
      [N, 'Kimse konuşmuyor. Remzi Efendi yere bakıyor. Gülseren Hanım kedi madalyonunu sıkıyor. Kaya telefonuna bakıyor. Burak Ezgi’ye bakıyor, Ezgi tavana.'],
      [N, 'Telefonun cebinde. İçinde Necdet Bey’in kırk iki saniyelik sesi. Gece on biri otuz sekiz. “Şimdi aşağı iniyorum, klasörü alacağım.” Ve sonunda iki tık.', 'mesaj_dinle'],
      [N, 'Telefonun cebinde. İçinde Necdet Bey’in kırk iki saniyelik sesi. Gece on biri otuz sekiz. “Şimdi aşağı iniyorum, klasörü alacağım.” Senin cevabın da orada: iki gri tik.', 'mesaj_cevap'],
      [N, 'Telefonun cebinde. İçinde Necdet Bey’in kırk iki saniyelik sesi. Dün gece dinleyip bıraktın. “İkinci anahtar” demişti. “Klasörü alacağım.”', 'mesaj_birak'],
      [N, 'Komiser Nalan bütün yüzleri tek tek tarıyor. Seninkine gelince bir an duruyor. Yeni yüz. Pijamalı. Elinde telefon.']],
      ipucu: 'Bu mesaj bir tanık. Komiser’e ne kadarını verdiğin, onun sana ne kadar güveneceğini ve katilin seni ne zaman fark edeceğini belirler.',
      choices: [
        { t: 'Elini kaldır: “Ben. Bana sesli mesaj attı. Saat on biri otuz sekizde.”', to: 'b0b', set: 'nalan_mesaj', guven: { nalan: +2 } },
        { t: 'Komiser’in yanına git, sesini alçalt: “Bir şey var ama burada değil.”', to: 'b0b', set: 'nalan_yari', guven: { nalan: +1 } },
        { t: 'Bir şey söyleme. Herkesin önünde konuşmak tehlikeli olabilir.', to: 'b0b', set: 'nalan_sakla' }] },

    b0b: { set: 'mahzen', mood: 'gergin', on: ['nalan', 'ferruh'], lines: [
      [N, 'Bütün lobi sana dönüyor. Komiser Nalan sakızını çiğnemeyi bırakıyor. Telefonu uzatıyorsun. Mesaj çalıyor, kırk iki saniye, Necdet Bey’in fısıltısı bütün lobiyi dolduruyor.', 'nalan_mesaj'],
      [N, '“İkinci anahtarın kimde olduğunu kimse bilmiyor sanıyor.” Bu cümle lobide yankılanırken herkesin yüzüne bakıyorsun. Ferruh Bey’in yüzü kıpırdamıyor. Ama bastonunu tutan eli bir an beyazlaşıyor.', 'nalan_mesaj'],
      ['nalan', 'İkinci anahtar. Klasör. Şahit ol. Hm. Bu kaza biraz konuşkan bir kazaymış.', 'nalan_mesaj'],
      [N, 'Komiser Nalan seni merdivenin kenarına çekiyor. Telefonu kulağına götürüp mesajı dinliyor. Bir kere. İki kere. Yüzü değişmiyor. Ama sakızı duruyor.', 'nalan_yari'],
      ['nalan', 'İyi yaptın lobide söylemeyerek. Bu apartmanda herkes herkesi dinliyor, belli. Mesajı bana gönder. Kimseye de söyleme.', 'nalan_yari'],
      [N, 'Bir şey söylemiyorsun. Komiser Nalan bakışını senden alıp Remzi Efendi’ye yöneltiyor. “Cesedi siz buldunuz” diyor. Remzi Efendi’nin dizleri titriyor.', 'nalan_sakla'],
      [N, 'Ferruh Bey seni süzüyor bu arada. Sessiz kaldığın için mi? Bilmiyorsun. Ama bakıyor.', 'nalan_sakla'],
      [N, 'Fotoğrafçı aşağıdan sesleniyor: “Komiserim, ışık yetmiyor. Şu ampulü değiştirebilir miyiz? Yedek ampul var mı?” Remzi Efendi “Bende var” diyor, dairesine koşuyor.'],
      [N, 'Merdivenin tepesindeki duy. Tavana yakın, ama bir sandalyeye çıksan uzanırsın. Ampul içinde, cam sönük. Yanmış gibi. Ama bir yerde bir şey dikkatini çekiyor: ampulün camında, tozun içinde, temiz bir şerit. Biri tutmuş gibi.'],
      [N, 'Remzi Efendi yedek ampulle dönüyor. Sandalyeyi getiriyor. Eski ampulü sökecek. Sökerse, ampulün yanmış mı, gevşek mi olduğunu kimse bilmeyecek.']],
      ipucu: 'Bir ampul ya yanmıştır ya da biri onu karanlık istemiştir. Bunu anlamanın tek bir anı var.',
      choices: [
        { t: '“Bir saniye Remzi Efendi.” Sandalyeye çık, eski ampulü sökmeden önce bir tur sıkıştır.', to: 'b1', set: 'ampul_vida', adim: 'a2_kaza.ampul', delil: 'ampul' },
        { t: 'Komiser’in kulağına eğil: “Komiserim, ampulü sökmeden önce bir sıkıştırsınlar. Camında iz var.”', to: 'b1', set: 'ampul_nalan', adim: 'a2_kaza.ampul', delil: 'ampul', guven: { nalan: +1 } },
        { t: 'Karışma. Remzi Efendi değiştirsin.', to: 'b1', set: 'ampul_birak' }] },

    b1: { set: 'mahzen', mood: 'gergin', on: ['nalan', 'remzi'], lines: [
      [N, 'Sandalyeye çıkıyorsun. Ampulü sökmüyorsun, sıkıştırıyorsun. Saat yönünde bir tur. Ampul tıkırdıyor, yerine oturuyor. Ve yanıyor.', 'ampul_vida'],
      [N, 'Sarı, güçlü bir ışık merdiveni dolduruyor. Aşağıda adli tıp ekibi gözlerini kırpıştırıyor. Necdet Bey’in yüzü aydınlanıyor. Lobide bir uğultu.', 'ampul_vida'],
      ['nalan', 'Yanmış ampul ha. Yanmamış. Gevşemiş. Ya da biri gevşetmiş.', 'ampul_vida'],
      [N, 'Komiser Nalan bir eldiven takıyor, sandalyeye çıkıyor. Ampulü sıkıştırıyor. Bir tur. Ampul yanıyor. Merdiven aydınlanıyor. Komiser sandalyeden iniyor, sana bakıyor. Uzun uzun.', 'ampul_nalan'],
      ['nalan', 'Göz iyi. Ama kulak daha iyi derler senin meslekte. Ampulü poşetleyin. Parmak izi.', 'ampul_nalan'],
      [N, 'Remzi Efendi sandalyeye çıkıyor, eski ampulü söküyor, yenisini takıyor. Merdiven aydınlanıyor. Eski ampulü cebine koyuyor, çöpe atmak için. Kimse ampule bakmıyor.', 'ampul_birak'],
      [N, 'Ama sen bir şey görüyorsun. Eski ampulü söken Remzi Efendi’nin eli bir an duruyor. Sökerken ampul sanki fazla kolay dönmüş. İki tur değil, yarım tur. Remzi Efendi kaşlarını çatıyor, sonra omuz silkiyor.', 'ampul_birak'],
      [N, 'Merdiven aydınlık şimdi. Beton basamaklar, on dört tane. Dibinde Necdet Bey. Yanında hiçbir şey. Basamaklarda da hiçbir şey. Ama dokuzuncu basamağın kenarında, betonun içinde küçük bir çentik. Taze. Gri tozun arasında beyaz bir çizik.'],
      [N, 'Sığınağın kapısı açık. Demir, kalın, iç tarafta karanlık. Kapının kilidinde anahtar yok. Kilit sağlam, kırılmamış. Biri anahtarla açmış.'],
      ['nalan', 'Kapıyı kim açtı? Anahtarı kimde var bu kapının?'],
      ['remzi', 'Necdet Bey’de var bir anahtar komiserim. Bir de... bir tane daha vardı, bilmiyorum kimde. Ben sorardım, Necdet Bey “sende değil, merak etme” derdi.'],
      [N, 'Necdet Bey’in anahtarlığı aşağıda, cesedin cebinde. Komiser Nalan bunu not ediyor. İkinci anahtar. Mesajdaki cümle. Defterine yazıyor ya da yazmıyor, sakızı ritmini değiştiriyor.']],
      next: 'g2ara' },

    b1c: { set: 'apartman', on: ['nalan', 'hulusi'], lines: [
      [N, 'Olay yeri ekibi geliyor. Beyaz tulumlar, çantalar, bir fotoğraf makinesi. Lobi bir anda bir dizi setine dönüyor. Apartmanın sakinleri pijamalarıyla merdivende, basamak basamak dizilmiş, bir tribün gibi.'],
      [N, 'Gülseren Hanım’ın kedileri olay yeri ekibinin çantalarını kokluyor. Bir tanesi bir çantanın içine giriyor. Polis memuru kediyi çıkarıyor, kedi tıslıyor, memur geri çekiliyor. Gülseren Hanım pencereden “Türkan! Gel buraya!” diye bağırıyor. Türkan gelmiyor.'],
      [N, 'Kapıdan Emlakçı Hulusi giriyor. Saat sekiz buçuk. Kimse çağırmadı. Haber nasıl ulaştı, bilinmiyor. Hulusi’ye her haber ulaşır. Elinde bir simit, ağzında yarısı.'],
      ['hulusi', 'Komiserim, kolay gelsin. Ben bu apartmanın emlakçısıyım. Bir sorum var. Bu olay... yani bu vefat... kayıtlara “kaza” diye mi geçecek? Daire değerleri için soruyorum. Cinayet olursa yüzde yirmi düşer.'],
      ['nalan', 'Siz kimsiniz?'],
      ['hulusi', 'Hulusi. Emlak. Moda’nın yarısı benden. Diğer yarısı da bir gün benden olacak.'],
      [N, 'Komiser Nalan sakızını bir kere daha çiğniyor. Yavaşça. Hulusi’yi baştan aşağı süzüyor. “Hulusi Bey” diyor. “Bir adam öldü. Siz yüzde yirmi diyorsunuz.” Hulusi geri adım atıyor. “Başımız sağ olsun” diyor. “Tabii. Ama yüzde yirmi.”'],
      ['nalan', 'Merdivene çıkın. Ötekilerin yanına. Sizinle de konuşacağım. Dün gece neredeydiniz?'],
      ['hulusi', 'Ben mi? Ben evdeydim. Karımla. Karım şahit. Karım her şeye şahit. Otuz yıldır.'],
      [N, 'Hulusi merdivene çıkıyor, ikinci basamağa oturuyor. Simidini bitiriyor. Gülseren Hanım’ın kedisi Türkan yanına geliyor. Hulusi kediye simit veriyor. Türkan yiyor. Hulusi’nin bu apartmanda ilk dostu.']],
      next: 'b1d' },

    b1d: { set: 'mahzen', on: ['remzi'], lines: [
      [N, 'Remzi Efendi sığınağın kapısının yanında, bir tabureye oturmuş. Elleri titriyor. Biri ona bir battaniye vermiş, omzunda. Ağustosta, battaniye. Şoktan.'],
      [N, 'Yanına gidiyorsun. Bir şey diyecek kelime bulamıyorsun. Remzi Efendi sana bakıyor. Sonra kalkıyor. “Çay” diyor. “Çay demleyeyim. Herkes üşüdü.” Komiser Nalan “oturun Remzi Efendi” diyor. Remzi Efendi oturmuyor. Bodrumdaki dairesine iniyor. Çay demlemeye.'],
      ['remzi', 'Yirmi iki yıldır her sabah kazanı kontrol ederim. Bu sabah merdivenin başına geldim, ışık yanmadı. Düğmeye bastım, bir daha bastım. Yanmadı. Telefonumun fenerini açtım.'],
      [N, 'Remzi Efendi demliği ocağa koyuyor. Elleri titriyor, su taşıyor. Bir daha deniyor. Yine taşıyor. Üçüncüde tutuyor.'],
      ['remzi', 'Necdet Bey hep merdivenden inerdi. Asansöre binmezdi. “Asansör tembellerin işi” derdi. Altmış sekiz yaşında, on iki numaradan merdivenle inerdi. Her sabah. Dizleri ağrırdı ama inerdi.'],
      ['remzi', 'Gece yarısı sığınakta ne işi vardı? Sığınağın anahtarı bende. Bir de... bir de başka birinde. Kimde bilmiyorum. Necdet Bey bilirdi.'],
      [N, 'Remzi Efendi bunu söylerken bir an duraksıyor. Gözleri yan duvara kayıyor. Duvarda bir askı, askıda bir ceket, ceketin cebinden bir zarfın köşesi görünüyor. Beyaz, kalın. Remzi Efendi fark ettiğini fark ediyor. Ceketi askıdan alıp dolaba koyuyor.'],
      ['remzi', 'Çay demleniyor. On dakika. Ben yukarı taşırım. Sen git evladım. Komiser seni soruyordu.'],
      [N, 'Kapıdan çıkarken dönüp bakıyorsun. Remzi Efendi dolabın önünde duruyor. Elini kapağına koymuş. Açmıyor. Sadece duruyor. Yirmi iki yıllık kapıcı, bir dolabın önünde, bir zarfla.']],
      next: 'b2' },

    b2: { set: 'apartman', on: ['nalan', 'ferruh', 'gulseren', 'burak'], lines: [
      [N, 'Lobi. Komiser Nalan herkesi tek tek dinliyor. Bir sandalye, bir defter, bir sakız. İfadeler hızlı, kısa, her biri bir yalanın ya da bir gerçeğin ilk cümlesi.'],
      ['ferruh', 'Saat on buçukta uyku ilacımı aldım. On bire çeyrek kala yattım. Sabah yedide uyandım. Otuz bir yıl hâkimlik yaptım komiser hanım, bir ifadenin nasıl verileceğini bilirim.'],
      [N, 'Ferruh Bey’in bastonu sandalyesinin yanında. Pirinç ucu parlak. Çok parlak. Sanki bu sabah silinmiş.'],
      ['gulseren', 'Ben dizi izledim. On bire kadar. Sonra yattım. Hiçbir şey duymadım. Hiçbir şey görmedim.'],
      [N, 'Gülseren Hanım’ın terlikleri ıslak. Altlarında kuru çam iğneleri. Bahçede çam ağacı var. Gülseren Hanım bacaklarını sandalyenin altına çekiyor.'],
      ['burak', 'Evdeydim. Bütün gece. Ezgi de evdeydi. Değil mi Ezgi?'],
      [N, 'Ezgi bir şey söylemiyor. Sadece Burak’a bakıyor. Burak’ın eşofmanının dizinde gri bir toz lekesi. Beton tozu gibi. Burak eliyle silkeliyor, leke gitmiyor.'],
      ['kaya', 'Benim misafirlerim vardı. İki Alman çift. Gece ikide döndüler. Kamera kaydı var. Ama... kamera biraz bozuk dün gece. Bazı kısımlar kayıt olmamış olabilir.'],
      [N, 'Kaya bunu söylerken telefonunu cebine sokuyor. Hızlı. Fazla hızlı.'],
      ['remzi', 'Ben on birde yattım. Sabah yedide çöp için kalktım. Sığınağın kapısı açıktı. Ampul yanmıyordu. Fenerle baktım. Necdet Bey...'],
      [N, 'Remzi Efendi’nin sesi kırılıyor. Komiser Nalan bekliyor. Sonra bir sonrakine geçiyor. Lobide herkes bir şey saklıyor gibi. Ama kimin neyi?'],
      [N, 'Herkesi aynı anda izleyemezsin. Bir parlak baston, bir ıslak terlik, bir tozlu diz. Gözün birine takılacak.']],
      ipucu: 'Herkes bir şey saklıyor. Ama bir kişinin sakladığı şey diğerlerinden daha ağır. Gözünü kime dikersen, ondan bir şey öğreneceksin.',
      choices: [
        { t: 'Ferruh Bey’in bastonunu izle.', to: 'b2b', set: 'izle_ferruh' },
        { t: 'Gülseren Hanım’ın terliklerini izle.', to: 'b2b', set: 'izle_gulseren', guven: { gulseren: +1 } },
        { t: 'Burak’ın dizindeki tozu izle.', to: 'b2b', set: 'izle_burak' }] },

    b2b: { set: 'apartman', on: ['ferruh', 'gulseren', 'burak'], lines: [
      [N, 'Ferruh Bey ifadesini bitirip kalkıyor. Bastonunu alıyor. Merdivene yürürken mermere vuruyor. Tık. Tık. Bir ses ki dün gece yarısı merdivende...', 'izle_ferruh'],
      [N, 'Ama bir şey daha görüyorsun. Bastonun pirinç ucunun hemen üstünde, ahşabın başladığı yerde, ince bir gri çizgi. Toz mu? Kir mi? Ferruh Bey merdivende dönüp sana bakıyor. Gözlerini kaçırmıyor. Sen kaçırıyorsun.', 'izle_ferruh'],
      [N, 'Gülseren Hanım ifadesini bitirince dairesine dönmek için kalkıyor. Terliklerinden bir çam iğnesi yere düşüyor. Eğilip alıyorsun, ona uzatıyorsun. Gülseren Hanım sana bakıyor, gözleri dolu.', 'izle_gulseren'],
      ['gulseren', 'Söyleme kimseye. Gece bahçeye çıktım. Kedileri besledim. Necdet Bey yasaklamıştı, gece beslersem ceza yazacaktı. Saat on ikiydi. Bir şey gördüm ama... söyleyemem. Şimdi değil.', 'izle_gulseren'],
      [N, 'Burak ifadesini bitirip merdivene yürüyor. Sen arkasından. İkinci katta Burak birden duruyor, dizindeki tozu silkeliyor. Sana dönüyor, yakalanmış bir çocuk gibi.', 'izle_burak'],
      ['burak', 'Ne bakıyorsun? Tadilat yapıyoruz, toz her yerde. Sen de bir gün tadilat yaparsın, görürsün.', 'izle_burak'],
      [N, 'Ama tadilat tozu beyazdır, alçı. Bu gri. Beton. Sığınağın beton tozu. Burak sana bakıyor, sonra hızla yukarı çıkıyor. Dokuz numaranın kapısı çarpılıyor.', 'izle_burak'],
      [N, 'Komiser Nalan ifadeleri kapatıyor. Defterini cebine koyuyor. “Şimdilik bu kadar” diyor. “Kimse şehir dışına çıkmasın. Kaza raporu bekliyoruz.” Kaza kelimesini söylerken sana bakıyor.', 'nalan_mesaj'],
      [N, 'Komiser Nalan ifadeleri kapatıyor. Defterini cebine koyuyor. “Şimdilik bu kadar” diyor. “Kimse şehir dışına çıkmasın.” Sonra sana dönüyor: “Sen öğleden sonra karakola gel. İfaden için.”', '!nalan_mesaj'],
      [N, 'Tam o sırada apartmanın kapısı açılıyor. İçeri genç bir kadın giriyor. Koşarak. Saçları dağınık, gözleri kıpkırmızı, elinde bir veteriner çantası. Sırtında bir kedi tüyü yumağı.']],
      next: 'b2c' },

    b2c: { tel: { ad: 'Lale Apt. Sakinleri 🌷', tur: 'grup' }, set: 'apartman', on: ['gulseren', 'burak', 'kaya'], lines: [
      ['gulseren', 'Arkadaşlar Necdet Bey için Fatiha okuyalım. Allah rahmet eylesin. 🤲'],
      ['burak', 'Allah rahmet eylesin. Başımız sağ olsun.'],
      ['kaya', 'Rahmet olsun. 🙏 Bu arada asansör yine bozuk mu? Misafirlerim var da.'],
      ['gulseren', 'Kaya oğlum, adam öldü. Asansör mü soruyorsun?'],
      ['kaya', 'Pardon teyze. Rahmet olsun. Asansörü sonra sorarım.'],
      ['hulusi', 'Değerli komşular, bu zor günde yanınızdayım. Daire satmak veya kiralamak isteyen olursa özel indirim. 📞 Hulusi Emlak'],
      ['gulseren', 'Hulusi sen bu grupta ne arıyorsun? Kim ekledi seni?'],
      ['hulusi', 'Necdet Bey eklemişti. 2019’da. Ben de çıkmadım. Saygıdan.'],
      ['ezgi', 'Aidat ne olacak? Necdet Bey ölünce aidat kime ödenecek? Ciddi soruyorum, hukuken boşluk var.'],
      ['burak', 'Ezgi şimdi zamanı mı?'],
      ['ezgi', 'Burak, aidat ödenmeden ölünmez. Necdet Bey öyle derdi.'],
      [N, 'Grup bir dakika susuyor. Sonra Gülseren Hanım bir ağlayan yüz atıyor. Sonra Kaya bir kalp. Sonra Hulusi bir ev emojisi. Sonra biri yazıyor. On bir numara. Ferruh Bey. İlk defa gruba yazıyor, Gülseren Hanım’a göre altı yılda ilk defa.'],
      ['ferruh', 'Değerli komşular. Bu acı günde sükûnetimizi koruyalım. Denetim kurulu olarak yönetimi geçici olarak devralıyorum. Aidatlar bana ödenebilir. Saygılarımla. F.'],
      [N, 'Grupta beş “görüldü.” Hiç cevap yok. Sonra Gülseren Hanım yazıyor: “👍”. Sonra Remzi Efendi, ilk defa: “Tamam efendim.” Sen telefonuna bakıyorsun. “Aidatlar bana ödenebilir.” Necdet Bey ölünce kasa denetim kuruluna geçiyor. Kırk dakika önce bir ceset vardı merdivende.']],
      next: 'b2d' },

    b2d: { set: 'apartman', on: ['kaya'], lines: [
      [N, 'Merdivende Kaya seni yakalıyor. Panik içinde. Arkasında iki Norveçli, bavullarıyla, kapıda. Check-out saati. Ama lobide polis var. Norveçliler polisi görmüş, korkmuş.'],
      ['kaya', 'Bana yardım et. Lütfen. Bunlar şimdi aşağı inerse polis soracak, “Kimsiniz?” diyecek. “Airbnb” diyecekler. Belediye beni bitirir. Teyzem beni öldürür. İkinci ceset ben olurum.'],
      [N, 'Norveçliler bir şey soruyor, İngilizce: “Is everything okay? Was there a crime?” Kaya gülümsüyor, kocaman: “No no. Old man. Accident. Very sad. Turkish tradition, many police.” Norveçliler başını sallıyor, anlamadan.'],
      ['kaya', 'Bunları bahçe kapısından çıkaracağım. Ama bahçede Gülseren Hanım var. Gülseren Hanım her şeyi görür. Sen onu bir dakika oyalar mısın?'],
      [N, 'Kaya cevap beklemeden Norveçlileri arka merdivene götürüyor. Sen bahçe kapısına iniyorsun. Gülseren Hanım orada, kedi mamasıyla. Sen ona bir şey soruyorsun, ne olursa, kediler hakkında. Gülseren Hanım anlatmaya başlıyor. On dört kedi. Her birinin bir hikâyesi var.'],
      [N, 'Gözünün ucuyla görüyorsun: iki sarışın Norveçli, bavulları kucaklarında, ses çıkarmamak için tekerlekleri kaldırmışlar, bahçenin öbür kapısından sokağa süzülüyor. Kaya arkalarından el sallıyor. Sonra sana bir başparmak.'],
      [N, 'Gülseren Hanım anlatmayı kesiyor. Gözlüğünü düzeltiyor. Bahçe kapısına bakıyor. Sonra sana. “Norveçliler gitti mi?” diyor. Donup kalıyorsun. Gülseren Hanım gülüyor. “Evladım, ben yetmiş bir yaşındayım, kör değilim. Kaya’nın kuzenleri yılda kırk tane. Hepsi sarışın.”'],
      [N, 'Gülseren Hanım bir kedi mamasını kaba boşaltıyor. “Ben bir şey görmedim” diyor. “Ben hiçbir şey görmem bu apartmanda. Herkes öyle sanır.” Sonra gözlerini sana dikiyor. “Ama görürüm.”']],
      next: 'b2e' },

    b2e: { set: 'apartman', on: ['nalan', 'hulusi'], lines: [
      [N, 'Komiser Nalan’ın ifade listesi. Lobide bir masa, bir defter, bir sakız. Herkes sırayla oturuyor. Merdivenden dinliyorsun. Bir ses kurgucusu kayıt tuşuna basmadan da kaydeder.'],
      [N, 'Hulusi: “Dün gece neredeydim? Evdeydim. Karımla. Karım şahit. Bir de kayınvalidem. O da şahit. Bir de komşunun kedisi, balkona geldi, o da şahit.” Komiser: “Kedi ifade vermez Hulusi Bey.” Hulusi: “Bu apartmanda kediler her şeyi bilir.”'],
      [N, 'Burak: “Uyuyordum. Erken yattım. On buçukta. Hayır, matkap kullanmadım. Hayır, on birde de değil. Ezgi şahit.” Ezgi, yanında: “Ben on bir buçukta yattım. Burak yanımda değildi. Mutfaktaydı sanırım. Matkapla.” Burak: “Ezgi!”'],
      [N, 'Kaya: “Misafirlerim vardı. Kuzenlerim. Norveç’ten.” Komiser: “Kuzenlerin adı?” Kaya: “Lars. Ve... öbür Lars.” Komiser: “İkisi de mi Lars?” Kaya: “Norveç’te çok Lars var.”'],
      [N, 'Gülseren Hanım: “On birde yattım.” Komiser: “Emin misiniz?” Gülseren Hanım: “Yetmiş bir yaşındayım kızım. Her gece on birde yatarım.” Bir an duruyor. Merdivendeki sana bakıyor. Gözlerini kaçırıyor.'],
      [N, 'Ferruh Bey: “Saat on buçukta uyku ilacımı aldım. On bire çeyrek kala yattım. Hiçbir şey duymadım. Ama yaşlıyım, işitme cihazımı çıkarırım gece.” Komiser: “İşitme cihazınız mı var?” Ferruh Bey kulağını gösteriyor. Küçük, ten rengi. “Kırk yıl mahkeme salonu. Kulaklar yorulur.”'],
      [N, 'İşitme cihazı. Ama asansörde, kabinde, alçak sesle konuştuğunda her kelimeni duymuştu. Ve dün gece sana “bu apartmanda geceler sessizdir” demişti. Sessiz gecelerin sesini nereden biliyordu?'],
      [N, 'Komiser defterini kapatıyor. Sakızını kâğıda sarıp çöpe atıyor, yenisini açıyor. Sana bakıyor, merdivende. “Sen” diyor. “Merdivende dinleyen. Sıra sende. Ama burada değil. Karakolda. Öğleden sonra.”']],
      next: 'b3' },

    b3: { sure: 12, set: 'apartman', on: ['lal', 'nalan'], lines: [
      ['lal', 'Dedem nerede? Dedem nerede?!'],
      [N, 'Lal. Necdet Bey’in torunu. Yirmi sekiz yaşında, veteriner. Kurtuluş’ta bir klinik. Sabah haberi alınca hasta bir köpeği bırakıp koşmuş, önlüğü bile üstünde.'],
      [N, 'Komiser Nalan onu kolundan tutuyor, merdivenin başında durduruyor. Aşağı inmesine izin vermiyor. Lal yine de bakıyor, polis şeridinin arkasından. Örtünün altından çıkan gri saçları görüyor.'],
      ['lal', 'O merdivenden kırk yıldır iniyor. Karanlıkta bile. Gözü kapalı inerdi. Benim çocukluğumda sığınağa saklambaç oynamaya inerdik, ben korkardım, o elimden tutar karanlıkta indirirdi. Düşmez. Dedem düşmez.'],
      [N, 'Lal’in sesi çatallanıyor. Komiser Nalan bir şey söylemiyor. Sakızını çiğnemeyi bırakmış. Lal merdivenin başında yere çöküyor, sırtını duvara dayıyor.'],
      [N, 'Lobide herkes dağılmış. Komiser telefonda. Remzi Efendi dairesine girmiş. Bir tek sen kalıyorsun, Lal’in birkaç metre ötesinde. Lal başını kaldırıyor, sana bakıyor. Seni tanımıyor.'],
      ['lal', 'Sen kimsin? Yeni misin? Dedem dün telefonda bahsetti. “Yeni bir kiracı geldi, kulağı iyiymiş, işi sesmiş” dedi. “Yarın ona bir şey göstereceğim” dedi. Sen misin?'],
      [N, 'Lal’in gözleri seni tarıyor. Bir şey arıyor. Bir bağ. Dedesinin son gününde ona söz ettiği bir yabancı. Bir cevap bekliyor.']],
      ipucu: 'Lal dedesini kaybetti ve sen onun son konuştuğu kişilerden birisin. Ona ne vereceğin, yanında mı yoksa karşısında mı duracağını belirler.',
      choices: [
        { t: 'Yanına otur. Bir şey söyleme. Sadece otur.', to: 'b3b', set: 'lal_teselli', varsayilan: true, guven: { lal: +1 } },
        { t: '“Benim. Dün gece bana bir mesaj attı. Dinlemek ister misin?”', to: 'b3b', set: 'lal_anlat', guven: { lal: +2, nalan: -1 } },
        { t: '“Başın sağ olsun.” Sonra merdivenden yukarı çık. Bırak yas tutsun.', to: 'b3b', set: 'lal_bosluk' }] },

    b3b: { set: 'apartman', on: ['lal', 'hulusi'], lines: [
      [N, 'Yanına oturuyorsun, merdivenin soğuk mermerine. Bir şey söylemiyorsun. Lal bir süre konuşmuyor. Sonra başını omzuna yaslıyor. Bir yabancının omzuna. Ağlıyor. Sessizce.', 'lal_teselli'],
      ['lal', 'Teşekkür ederim. Herkes bir şey söylüyor. “Başın sağ olsun”, “yaşlıydı”, “kaza”. Sen bir şey söylemedin.', 'lal_teselli'],
      [N, 'Telefonu çıkarıyorsun. Lal kulağına götürüyor. Dedesinin sesi. Kırk iki saniye. Lal gözlerini kapatıyor. Mesaj bitince açıyor. Gözlerinde artık yas değil, öfke var.', 'lal_anlat'],
      ['lal', 'Klasör. İkinci anahtar. Bu bir kaza değil. Dedem bir şey bulmuştu. Biri onu durdurdu. Ben bunu ispat edeceğim. Sen de bana yardım edeceksin. Değil mi?', 'lal_anlat'],
      [N, 'Komiser Nalan uzaktan seni izliyor. Mesajı kimseye söyleme demişti belki. Ya da söylememişti ama yüzü söylüyor. Sakızı hızlanıyor.', 'lal_anlat'],
      [N, 'Merdivenden yukarı çıkıyorsun. İkinci sahanlıkta dönüp bakıyorsun. Lal hâlâ orada, duvara yaslanmış, telefonunda dedesinin son mesajlarını okuyor. Yalnız. Belki doğru yaptın. Belki yanlış.', 'lal_bosluk'],
      [N, 'Apartmanın kapısı bir kere daha açılıyor. İçeri bir adam giriyor, elinde bir dosya, yüzünde bir gülümseme. Ceketi parlak, bıyığı kalın, parfümü kapıdan merdivene kadar geliyor. Emlakçı Hulusi.'],
      ['hulusi', 'Kardeşim! Duydum, duydum, başımız sağ olsun. Necdet Bey. Ne adamdı. Ne yöneticiydi. Bu apartmanın değerini o tuttu, aidat disiplini, temiz lobi. Şimdi değer düşer mi diye korktum, koştum geldim.'],
      [N, 'Hulusi bir ölümün apartman fiyatlarına etkisini düşünerek gelmiş. Sonra polis şeridini görüyor, sesini alçaltıyor ama gülümsemesini alçaltmıyor.'],
      ['hulusi', 'Bir de... bu arada... on bir numara. Ferruh Bey. Geçen hafta dairesini bana satışa verdi. Acil, dedi. Bir ay içinde. Peşin fiyatına. Şimdi bu olunca alıcı kaçar mı? Sence?']],
      ipucu: 'Bir emlakçının dedikodusu bazen bir polisin dosyasından daha çok şey bilir. Ama bedeli genelde bir komisyondur.',
      choices: [
        { t: '“Hulusi Bey, gel bir çay içelim. Ferruh Bey dairesini ne zaman verdi tam olarak?”', to: 'b4', set: 'hulusi_sor' },
        { t: '“Hulusi Bey, bir adam öldü. Fiyatları sonra konuşalım.”', to: 'b4', set: 'hulusi_kov', guven: { lal: +1 } }] },

    b4: { set: 'apartman', on: ['hulusi', 'lal'], lines: [
      [N, 'Hulusi’yi kapının yanındaki banka oturtuyorsun. Remzi Efendi’nin çayından bir bardak. Hulusi çayı alır almaz anlatmaya başlıyor. Ona soru sormaya gerek yok. Durdurmak lazım.', 'hulusi_sor'],
      ['hulusi', 'Geçen perşembe. Akşam. Telefon etti. “Hulusi, dairemi sat, bir ay içinde, fiyat önemli değil.” Ben dedim “Ferruh Bey, bu piyasada acele eden kaybeder.” Dedi ki “acele etmeyen daha çok kaybeder.” İlginç değil mi?', 'hulusi_sor'],
      ['hulusi', 'Bir de şunu sordu. “Hulusi, satarsam tapuda kimin adı görünür, damadımınki görünmez değil mi?” Ne alaka? Damadı ne alaka?', 'hulusi_sor'],
      [N, 'Geçen perşembe. Necdet Bey yedek akçeyi bankada kontrol ettiğini toplantıda söylemişti: “geçen hafta.” Perşembe ile toplantı arasında beş gün. Ve bir damat.', 'hulusi_sor'],
      [N, 'Hulusi bozuluyor. “Tabii, tabii” diyor. “Sonra konuşuruz.” Kartını avucuna sıkıştırıyor, kapıdan çıkıyor. Ama çıkarken Remzi Efendi’ye bir şey fısıldıyor. Remzi Efendi’nin yüzü düşüyor.', 'hulusi_kov'],
      [N, 'Lal sana bakıyor. Gözlerinde bir minnettarlık. “Teşekkürler” diyor. “Dedem bu adamı sevmezdi. Her toplantıda komisyon konuşurdu.”', 'hulusi_kov'],
      [N, 'Saat on bir. Adli tıp ekibi cesedi götürüyor. Bir sedye, bir örtü, merdivende ağır adımlar. Apartman sakinleri kapılarının aralığından bakıyor. Bir tek Ferruh Bey’in kapısı kapalı. En üst katta.'],
      [N, 'Ambulans gidiyor. Polis şeridi kalıyor. Sığınağın kapısına mühür vuruluyor. Kırmızı bir mum, bir ip, bir kâğıt: “Bu kapı adli işlem nedeniyle mühürlenmiştir.”'],
      [N, 'Gülseren Hanım kapısını aralık bırakmış. Bahçeye bakan penceresinde, perdenin arkasında. Yetmiş bir yaşında bir kadın, bir şey görmüş ve kimseye söyleyemiyor.'],
      [N, 'Öğleden sonra karakola gidiyorsun. İfade için. Komiser Nalan seni bekliyor.']],
      next: 'b4c' },

    b4c: { set: 'ev', on: ['remzi'], lines: [
      [N, 'Öğle. Remzi Efendi kapını çalıyor. Elinde bir tabak. Sivas usulü bir şey, hamurlu, kıymalı. “Karım yaptı” diyor. “Yenisin, kimse sana yemek getirmez. Bugün kimse kimseye yemek getirmez.” İçeri girmiyor. Kapıda duruyor.'],
      ['remzi', 'Evladım, sana bir şey soracağım. Necdet Bey sana dün gece bir şey dedi mi? Mesaj falan?'],
      [N, 'Remzi Efendi’nin gözleri kırmızı. Ağlamış ya da uyumamış. Elleri yeleğinin cebinde, bir şeyi sıkıyor. Bekliyor.'],
      ['remzi', 'Çünkü bana da bir şey dedi. Akşam. Toplantıdan sonra. “Remzi, yarın sabah her şey ortaya çıkacak, sen de dahil.” Ben de dahil. Ne demek bu? Yirmi iki yıl kapıcılık yaptım, bir kuruş almadım.'],
      [N, 'Remzi Efendi’nin sesi kırılıyor. Elini cebinden çıkarıyor. Boş. Sıktığı şey bir tespih. Kehribar, eskimiş.'],
      ['remzi', 'Ben aidatları toplarım. Necdet Bey’e veririm. Makbuz keserim. Ama bazı ay bazı daireler nakit verir, Necdet Bey o gün yoktur, ben saklarım. Bir zarfta. Sonra veririm. Bu ay veremedim. Toplantı oldu, Necdet Bey kızgındı.'],
      ['remzi', 'Şimdi o zarf bende. Necdet Bey öldü. Biri “Remzi parayı aldı” derse ne yaparım? Kim bana inanır? Ben kapıcıyım. Kapıcıya kimse inanmaz.'],
      [N, 'Remzi Efendi tabağı eline tutuşturuyor. Sıcak. Kokusu güzel. Remzi Efendi merdivenden iniyor, yavaş. Bir basamakta duruyor. Dönmeden konuşuyor.'],
      ['remzi', 'Komiser Hanım’a söylemeyeceğim. Henüz. Sen de söyleme. Ben yanlış bir şey yapmadım. Ama doğru bir şey de yapmadım galiba.'],
      [N, 'Tabağı mutfağa bırakıyorsun. Kolilerin arasında. Hamurun içinde kıyma, soğan, bir de bir şey, tanımadığın bir baharat. Yiyorsun. Ayakta. Güzel. Bir kapıcının karısının elinden, bir ölüm sabahı.']],
      next: 'b5' },

    b5: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Moda Karakolu. İkinci kat. Bir oda, bir masa, iki sandalye, bir saksı, saksıda kurumuş bir sardunya. Masanın üstünde bir sakız paketi, yarısı boş. Bir de bir çay, soğumuş.'],
      [N, 'Komiser Nalan karşında. Ceketini çıkarmış, gömleğinin kollarını sıvamış. Bilgisayarda ifadeni yazıyor. İki parmakla. Hızlı.'],
      ['nalan', 'Adın, soyadın, mesleğin. Ses kurgucusu. Ne demek o?'],
      [N, 'Anlatıyorsun. Podcast, reklam, belgesel. Kayıtlardaki gürültüyü temizlemek, sesleri ayırmak, bir nefesi silmek, bir sesi bulmak. Komiser yazmayı bırakıyor, dinliyor.'],
      ['nalan', 'Bir kayıtta bir sesi bulmak. Mesela bir mesajın arkasında bir ses. İki tık mesela.', 'nalan_mesaj'],
      ['nalan', 'Bir kayıtta bir sesi bulmak. Mesela bir mesajın arkasında bir ses. Bana gönderdiğin mesajda iki tık var. Duydun mu sen de?', 'nalan_yari'],
      ['nalan', 'Bir kayıtta bir sesi bulmak. Lobide bir şey saklıyordun. Telefonuna sıkı sıkı sarılmıştın. Ne var o telefonda?', 'nalan_sakla'],
      [N, 'Telefonu masaya koyuyorsun ya da koymuyorsun. Komiser bekliyor. Sakız çiğnemeyi bırakmış.', 'nalan_sakla'],
      ['nalan', 'Bak sana bir şey söyleyeyim. Benim amirim bu dosyanın kaza olarak kapanmasını istiyor. Bayramdan önce kapanan dosya iyi dosyadır. Ama ben ampulü gördüm. Kapının kilidini gördüm. Bir de cesedin yanında olmayan bir klasörü.'],
      ['nalan', 'Resmi olarak sana bir şey söyleyemem. Ama gayri resmi olarak, bir kulağa ihtiyacım var. Apartmanın içinde bir kulak. Yeni gelen, kimseyle bağı olmayan bir kulak. Necdet Bey’in istediği gibi.'],
      [N, 'Komiser Nalan sana bakıyor. Bir teklif yaptı. Ama bir uyarı da var gözlerinde. Bu apartmanda biri, dün gece, bir adamı bir merdivenden itti. Ve o kişi şu an senin komşun.']],
      ipucu: 'Komiser sana bir rol veriyor. Kabul edersen kapılar açılır. Ama kapıların arkasında kimin beklediğini de bilmiyorsun.',
      choices: [
        { t: '“Kabul. Kulağım sizde. Ses kayıtlarını da bana verin, temizlerim.”', to: 'b5b', set: 'ifade_yardim', guven: { nalan: +2 } },
        { t: '“Komiserim, ben sadece ses kurgucusuyum. Polis değilim. Bu işe karışmayayım.”', to: 'b5b', set: 'ifade_geri' }] },

    b5b: { set: 'resmi_daire', on: ['nalan'], lines: [
      [N, 'Komiser Nalan elini uzatıyor. Sıkıyorsun. Sıkışı kuru, kısa, kararlı. Sonra çekmeceden bir kartvizit çıkarıyor, arkasına bir numara yazıyor.', 'ifade_yardim'],
      ['nalan', 'Bu benim kişisel numaram. Gece gündüz. Bir şey duyarsan, bir şey bulursan, bir şey sezersen. Amirime söyleme. Komşularına hiç söyleme. Bir de kapını iki kere kilitle.', 'ifade_yardim'],
      [N, 'Komiser Nalan omuz silkiyor. “Peki” diyor. “Senin hayatın.” Ama kartvizitini yine de masaya bırakıyor. “Fikrin değişirse.” Kartviziti alıyorsun. Cebine koyuyorsun. Fikrin değişebilir.', 'ifade_geri'],
      ['nalan', 'Yalnız şunu bil. Kimseyle bağın yok dedin ya. Artık var. Necdet Bey son mesajını sana attı. Bunu katil de biliyor olabilir. Kapını iki kere kilitle.', 'ifade_geri'],
      [N, 'Karakoldan çıkıyorsun. Moda sokakları. Akşamüstü. Sahilden gelen rüzgâr, bir simitçinin sesi, bir köpek. Herkes normal. Herkes yaşıyor. Bir apartmanda bir adam öldü ve dünya hiç durmadı.'],
      [N, 'Eve vardığında saat yedi. Merdivenden çıkıyorsun. İkinci katta Kaya’nın kapı zilindeki kameranın küçük kırmızı ışığı yanıp sönüyor. Seni görüyor. Seni kaydediyor.'],
      [N, 'Üçüncü katta, kendi kapının önünde, bir şey var. Yerde. Bir kedi. Sarı, şişman, huysuz. Sana tıslıyor. Necdet adlı kedi. Gülseren Hanım’ın en huysuzu. Ağzında bir şey var.'],
      [N, 'Kedi ağzındakini kapının önüne bırakıp kaçıyor. Bir kâğıt. Islak, buruşuk. Açıyorsun. Bir makbuz. Remzi Efendi’nin el yazısı, dolmakalemle: “Ağustos aidatı. On bir daire. Teslim alan: ” Ve teslim alanın imza kısmı boş.']],
      next: 'g2kanit' },

    b5c: { set: 'ev', on: ['lal'], lines: [
      [N, 'Makbuzu cebine koyuyorsun. Tam kapını açarken merdivenden ayak sesleri. Lal. Elinde iki poşet. Biri lahmacun, biri bir defter. Yeşil, kalın, köşeleri yıpranmış. Dedesinin aidat defteri.'],
      ['lal', 'Yalnız kalamadım. Dedemin dairesinde polis var, mühürlemişler. Otelde kalacaktım. Sonra seni düşündüm. Mesajı sana atmış. Yani... sen de bu işin içindesin.'],
      [N, 'İçeri giriyor. Kolilere bakıyor. Bir koliyi masa yapıyorsunuz, iki koliyi sandalye. Lahmacunları açıyor. Limon yok. Maydanoz var. Lal maydanozu ayıklıyor, sapını koparıyor, veteriner titizliğiyle.'],
      ['lal', 'Dedem bana para saymayı öğretti. Beş yaşında. Bozuk paraları dizerdik masaya. Bir lira, elli kuruş, yirmi beş. “Kuruşu kuruşuna Lal” derdi. “Bir kuruş eksik olursa bütün defter yanlış olur.”'],
      [N, 'Lal defteri açıyor. Yeşil sayfalar, düzgün el yazısı, cetvelle çekilmiş çizgiler. Her daire, her ay, her ödeme. Kırmızı kalemle notlar. Bir sayfada duruyor.'],
      ['lal', 'Bak. Dedem her şeyi yazmış. Kim ne zaman ödedi, kim gecikti, kim tartıştı. Bir de... bu.'],
      [N, 'Kenar notu, kırmızı kalemle, son sayfada: “Asansör bakım faturaları: 2019’dan beri hiç teknisyen görmedim. Remzi de görmemiş. Kim imzalıyor? Denetim kurulu. Sor.”'],
      ['lal', 'Dedem bunu bilmiş. Aylarca. Kimseye söylememiş. Bir toplantıyı beklemiş. Herkesin önünde.'],
      [N, 'Lal lahmacununu bırakıyor. Yemiyor. Gözleri dolu ama ağlamıyor. Bir veteriner. Her gün hayvanlar ölüyor kucağında. Ağlamamayı öğrenmiş. Ama dedesi bir hayvan değil.'],
      ['lal', 'Biri dedemi susturmak istedi. Bir gece önce. Toplantıdan sonra. Ben bunu biliyorum. Polis “kaza” diyecek. Sen ne diyorsun?']],
      next: 'g2lal' },

    b5d: { set: 'apartman', mood: 'gece', on: ['ferruh', 'lal'], lines: [
      [N, 'Kapı çalıyor. Saat sekiz buçuk. Kapıyı açıyorsun. Ferruh Bey. Takım elbiseli, kravatlı, elinde bastonu, diğer elinde bir kutu lokum. Arkasında vişneli tütün kokusu.'],
      ['ferruh', 'Rahatsız ettim. Necdet Bey’in torununun burada olduğunu duydum. Remzi Efendi söyledi. Başsağlığına geldim.'],
      [N, 'Lal ayağa kalkıyor. Ferruh Bey içeri girmiyor, kapının eşiğinde. Lokumu Lal’e uzatıyor. Lal alıyor. Ferruh Bey Lal’in elini iki eliyle tutuyor.'],
      ['ferruh', 'Kızım. Deden çok değerli bir insandı. Titiz, dürüst. Bazen fazla titiz. Ama dürüst. Ben altı yıl onunla bu apartmanı yönettim.'],
      ['ferruh', 'Bir şey lazım olursa, hukuki bir şey, miras, tapu, sigorta, ben buradayım. Kırk yıl hâkimlik yaptım. Senin dedenin işleri benim işlerimdir.'],
      [N, 'Lal teşekkür ediyor. Sesi titriyor. Ferruh Bey başını sallıyor, babacan. Sonra gözleri masaya kayıyor. Kolilerin üstündeki yeşil deftere. Bir saniye. Belki daha az.'],
      ['ferruh', 'Necdet Bey’in defteri mi o? Ah. O defteri bilirim. Her şeyi yazardı. Hesapları kapatmak için denetim kuruluna lazım olacak. Sende emanet kalsın şimdilik. Ama kaybetme, kızım.'],
      [N, 'Ferruh Bey bastonunu yere vuruyor. Bir kere. Sahanlığın mermerinde. Tık. Pirinç. İnce, keskin, uzun. Kulağın bunu tanıyor. Dün gece asansörde. Dün gece... Ferruh Bey “iyi geceler” diyor ve yukarı çıkıyor. Her basamakta bir tık.'],
      [N, 'Kapıyı kapatıyorsun. İki kere kilitliyorsun. Lal lokum kutusuna bakıyor. “Çok kibar adam” diyor. Sen bir şey demiyorsun. Kulağında hâlâ o ses.']],
      next: 'b6' },

    b6: { set: 'ev', mood: 'gece', on: ['lal'], son: true, lines: [
      [N, 'Gece dokuz. Dairende, kolilerin arasında. Kulaklık takılı değil. Bu gece kulaklık takmayacaksın. Her sesi duymak istiyorsun.'],
      [N, 'Telefon çalıyor. Komiser Nalan. Sesi alçak, hızlı. Bir koridordan konuşuyor gibi.'],
      [N, 'Komiser anlatıyor: otopsi raporunun ilk bulguları geldi. Ölüm saati gece on biri kırk ile yarım arası. Kafada bir yara. Ama yara merdivenin kenarına uymuyor. Yuvarlak değil. Düz. Dikdörtgen. Kalın, sert, düz kenarlı bir şeyle vurulmuş. Merdivenden düşmeden önce.'],
      [N, 'Komiser Nalan bir süre susuyor. Sonra tek bir cümle söylüyor: “Bu bir cinayet. Amirim hâlâ kaza diyor. Ama ben artık demiyorum.”'],
      [N, 'Düz, dikdörtgen, kalın, sert. Bir kitap. Bir defter. Bir klasör. Necdet Bey “klasörü alacağım” demişti.', 'mesaj_dinle'],
      [N, 'Düz, dikdörtgen, kalın, sert. Bir kitap. Bir defter. Bir klasör. Dün gece merdivende kapı korkuluğundan bir saniye gördüğün o dikdörtgen gölge.', 'kapi_ac'],
      [N, 'Telefonu kapatıyorsun. Ve tam o anda kapın çalıyor. Üç kere. Hızlı. Kapı deliğinden bakıyorsun.'],
      [N, 'Lal. Elinde yeşil kapaklı bir defter. Necdet Bey’in defteri. Komiser masasından almış olmalı, ya da torun olarak teslim almış. Gözleri kıpkırmızı ama kararlı.'],
      ['lal', 'Açar mısın? Dedemin defteri. Polis teslim etti, kişisel eşya diye. Ama kişisel değil. İçinde bütün apartman var. Kuruşu kuruşuna. Ve son sayfada bir şey yazıyor. Senin adın.'],
      [N, 'Kapıyı açıyorsun. Lal içeri giriyor, defteri kolilerin birinin üstüne koyuyor, son sayfayı açıyor. Necdet Bey’in düzgün el yazısı, mavi kalem.'],
      [N, 'Son satır: “Salı gecesi. Yedi numara yeni. Kulağı iyi. Yarın şahit olsun. Klasör sığınakta, alt raf, sırtında Asansör Bakım. İkinci anahtar 2019’dan beri...” Cümle orada bitiyor. Kalem kâğıtta bir çizgi bırakmış, aşağı doğru. Yarım kalmış.'],
      [N, 'İkinci anahtar 2019’dan beri. Kimde? Necdet Bey yazmaya başlamış, bitirememiş. Belki birinin sesini duymuş. Belki kapı çalmış. Belki aşağı inmeye karar vermiş.'],
      [N, 'Lal sana bakıyor. Sen deftere. Apartman sessiz. Ama yukarıda, en üst katta, bir pipo yanıyor. Vişne kokusu merdiven boşluğundan aşağı süzülüyor.']],
      gelecek: 'Gülseren Hanım gece yarısı bahçede bir şey gördüğünü itiraf etmeye hazır, ama önce bir şart koyuyor: kedileri kurtarmak.' }
  }
};
