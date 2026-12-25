import { N } from '../_ortak.js';

// Aşk-ı Mandal · 1. Sezon · Bölüm 1: "İpteki Not"
// 2026-12 yeniden yazım (docs/YAZIM_REHBERI.md, yeni kurallar). Kanon ve karar omurgası: docs/PENCERE_KANON.md
// Mekânlar: sokak (Moda’da yokuş), apartman (Leylak Apartmanı, yedi numara), kafe (Telve), bahce/gece (çatı).
// KARAKTERLER: aras, deniz, nermin, husnu. Sahnede: Paşa (Nermin Hanım’ın kedisi).
// Büyük kararlar: k1_ege_soyle / k1_ege_sakla (a8: imzayı tanıdığını söylüyor musun), k1_not_eski / k1_not_yeni / k1_kutu_kapali
//   (a10: teneke kutu ve ip).
// Mini oyunlar: p1ara (babaannenin dairesi), p1sira (iki gün). Süreli karar: a3b.

export const cast = {
  husnu: { ad: 'Kapıcı Hüsnü', renk: 0x5a4a32, sac: 0x3a3a3a, ek: ['biyik'] }
};

export const bolum1 = {
  start: 'p1soguk',
  gorevler: [
    { id: 'p1_ev', ad: 'Leylak Apartmanı’na yerleş', alt: 'Yeni ev, eski sokak. Bir kafe, bir kapıcı, bir yönetici, bir de karşı pencerede yarım kalan bir şarkı.',
      adimlar: [{ id: 'daire', ad: 'Babaannenin dairesini tanı' }, { id: 'kafe', ad: 'Taşan suyun hesabını ver' }, { id: 'kural', ad: 'Nermin Hanım’ın kurallarını öğren' },
        { id: 'gun', ad: 'Uzun bir günü sırala' }], gerek: 3,
      odul: { guven: { aras: +1 }, not: 'Aras bunu beğendi.' } }],
  nodes: {
    p1soguk: { set: 'sokak', mood: 'gece', soguk: true, lines: [
      [N, 'Gece üç. İki pencerenin arasında gerilmiş bir çamaşır ipi. İpin ortasında sarı bir mandal.'],
      [N, 'Mandalda katlanmış bir kâğıt, rüzgârda bir sağa bir sola.'],
      [N, 'Karşı pencerede bir metronom tıklıyor. Sonra duruyor.'],
      [N, 'Bu sabah daha taşınma kamyonu bu sokağa girmemişti. Kimseyi tanımıyordun. Ya da öyle sanıyordun.']],
      next: 'a1' },

    a1: { set: 'sokak', mood: 'sokak', bolum: 'Bölüm 1 · İpteki Not', on: ['husnu', 'deniz'], lines: [
      [N, 'Taşınma kamyonu Leylak Apartmanı’nın önünde duruyor. Karşı binanın üçüncü katında bir perde kıpırdıyor.'],
      [N, 'Sen {ad}, yirmi sekiz yaşındasın. İşi, evi ve dört yıllık bir ilişkiyi bitirdin. Dört saat yol yapıp buraya geldin.'],
      [N, 'Yedi numaraya kiracı oluyorsun. Burası babaannen Saniye’nin eski dairesiydi. On bir yaşındaki son yazını burada geçirmiştin.'],
      [N, 'İki binanın üçüncü katları arasında bir çamaşır ipi var. Uçlarında paslı makaralar, tam ortasında tek bir sarı mandal.'],
      ['husnu', 'Hoş geldiniz! Ben Hüsnü, apartmanın kapıcısı. Üçüncü kat, yedi numara, değil mi?'],
      [N, 'Hüsnü Efendi “KIRILIR” yazan bir koliyi omzuna alıyor, basamakta ayağı kayıyor. Koli havada bir tur atıp zemin kattaki kafenin kara tahtasının tam ortasına iniyor.'],
      [N, 'Kafenin kapısı açılıyor. Önce kahve kokusu çıkıyor, sonra elinde bakır cezveyle biri. Önlüğünde telve lekesi, kaşları çatık.'],
      ['deniz', 'Günaydın. Bu tahtayı ben her sabah altıda yazıyorum. Tebeşirle. Bugün de “Sabır” yazmıştım.']],
      ipucu: 'Bu sokakta ilk cümlen, alt kattaki kafecinin seni nasıl hatırlayacağını belirler.',
      choices: [
        { t: 'Gülümse: “Sabır yazıyordu, değil mi? Bence bu sabah en çok sana lazım.”', to: 'a2', set: 'deniz_atisma', guven: { deniz: +1 } },
        { t: 'Tebeşiri yerden al: “Yenisini ben yazayım. El yazım fena değildir.”', to: 'a2', set: 'tabela_sende', guven: { deniz: +1 } },
        { t: 'Cüzdanını çıkar: “Ne tutuyorsa öderim. Fişi kime keseyim?”', to: 'a2', set: 'deniz_soguk', guven: { deniz: -1 } }] },

    a2: { set: 'sokak', mood: 'sokak', on: ['deniz', 'nermin'], lines: [
      ['deniz', 'Bak sen. Daha kolilerin inmeden dilin inmiş.', 'deniz_atisma'],
      ['deniz', 'R’yi yamuk yaptın. Olsun. Yarın sabah altıda da gel, bugünün kahvesini sen yaz.', 'tabela_sende'],
      ['deniz', 'Tahtanın fişi olmaz. Tebeşir yirmi lira.', 'deniz_soguk'],
      [N, 'İkinci katta bir pencere açılıyor. Gümüş topuzlu, kucağında koca tekir bir kedi olan yaşlı bir kadın aşağı eğiliyor.'],
      ['nermin', 'Ben Nermin, ikinci kat, dört numara. Bu apartmanın yöneticisiyim. Kırk bir yıldır.'],
      [N, 'Nermin Hanım pencereden ipe bağlı bir hasır sepet sarkıtıyor. İçinde bir anahtar, bir kutu lokum ve katlanmış bir kâğıt var.'],
      ['nermin', 'Kâğıtta da apartmanın kuralları yazıyor. Üç tane. Bir: çöpü dokuzdan önce çıkarma, kediler dağıtır. İki: Paşa’ya yemek verme, diyetteyiz.'],
      ['nermin', 'Üç: o ipe gece on birden sonra dokunma. Ve karşı pencereye bakma.'],
      [N, 'Sepetteki anahtarı alıyorsun. Ucuna eski bir anahtarlık takılmış: küçük, ahşap, sarı bir mandal. İpin ortasındakinin aynısı.']],
      next: 'a2b' },

    a2b: { set: 'sokak', mood: 'sokak', on: ['husnu'], lines: [
      [N, 'Merdivenler dar ve döner. Hüsnü Efendi önden çıkıyor, her katta durup her kapıyı bir sırla tanıtıyor.'],
      ['husnu', 'Bir numara Bayram Bey. Emekli vapur kaptanı. Sabah beşte kalkar, düdük çalar. Gerçek düdük. Alışırsınız.'],
      ['husnu', 'Dört numara Nermin Hanım. Ona hiçbir şey söylemeyin. Daha doğrusu, ne söylerseniz söyleyin, o zaten biliyordur.'],
      [N, 'Dört numaranın kapısında bir paspas var ve üstüne işlemeyle tek bir kelime yazılmış: Sil.'],
      [N, 'Yedi numaranın kapısı koyu yeşil boyalı, pirinç tokmaklı. Tokmağın altında boyası kazınmış küçük bir yer var. Babaannen her bayram oraya bir nazarlık asardı: mavi, cam, bir kenarı kırık.'],
      ['husnu', 'Siz kaç ay kalırsınız acaba? Tahmin oyunu oynuyoruz da apartmanda. Nermin Hanım üç dedi. Ben altı dedim. Deniz hiçbir şey demedi.'],
      [N, 'Anahtar kilitte iki tur dönüyor ve kapı, içeriden gelen bir rüzgârla kendiliğinden açılıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Alışırım.', y: 1, cevap: 'Herkes öyle der.' }, { t: '(gülümse)', y: 0 }, { t: 'Saat beşte mi?', y: -1, cevap: 'Beşte. Her gün.' }] }],
      next: 'a3' },

    a3: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Daire boş ve senin: yüksek tavanlar, gıcırdayan ahşap döşeme, taze kireç kokusu.'],
      [N, 'Salonun penceresi sokağa bakıyor ve pervaza demir bir makara çakılmış. Çamaşır ipi buradan başlıyor.'],
      [N, 'Karşı pencerenin perdesi koyu yeşil, kadife. Pervazda bir saksı fesleğen ve tahta bir metronom duruyor.'],
      [N, 'On bir yaşından beri bu kapıdan girmedin. Babaannen öleli altı yıl oldu. Daire satıldı, el değiştirdi; şimdi anahtar yine sende, bu sefer kiracı olarak.']],
      next: 'p1ara' },

    p1ara: { set: 'apartman', mood: 'apartman', lines: [
      [N, 'Koliler daha kapıda. Önce daireye bir bak. On yedi yıl önce burada bir yaz geçirdin. Ne kalmış o yazdan?']],
      ipucu: 'Bir ev boşaltılınca bile bir şey kalır. Duvarlara, pervazlara, süslemelere bak.',
      oyun: { tur: 'ara', soru: 'Babaannenin dairesinden geriye ne kalmış?', gerek: 2, hak: 4,
        noktalar: [
          { yer: 'kalorifer', ad: 'Şöminenin yanı', t: 'Şöminenin yanında, duvarda kurşun kalemle çizgiler ve tarihler. Birinin boyu ölçülmüş. En üstteki: on bir yaş.' },
          { yer: 'vazo', ad: 'Aslan kabartması', t: 'Aslan kabartmasının dibinde kurumuş bir fesleğen dalı. Babaannen her yaz pervaza fesleğen koyardı. Kimse atmaya kıyamamış.' },
          { yer: 'isik', ad: 'Duvar süslemesi', t: 'Duvardaki alçı süslemeye sarı bir mandal takılmış. Anahtarlığındaki mandalın ikizi.' },
          { yer: 'pencere', ad: 'Duvar pervazı', bos: true, t: 'Pervazın gölgesi kıpırdıyor gibi. Rüzgârdır. Kesin rüzgârdır.' },
          { yer: 'hali', ad: 'Post halı', bos: true, t: 'Post halı senin değil. Kimin olduğunu kimse bilmiyor. Hüsnü Efendi’ye göre apartmanın halısı.' },
          { yer: 'telefon', ad: 'Raftaki telefon', bos: true, t: 'Şömine rafında telefonun titriyor: annenden bir sesli mesaj. Hâlâ dinlemedin. Bugün de dinlemeyeceksin.' }],
        sonucMetni: { tamam: 'Boy çizgileri, kuru fesleğen, sarı bir mandal. Babaannen hiçbir şeyi atmamış. Seni de.', eksik: 'Hüsnü Efendi kapıda bir koliyle soluyor. Tur sonra.' } },
      choices: [
        { t: 'Daireyi tanıdın.', to: 'a3b', sonuc: 'tamam', set: 'p1_daire_tam', adim: 'p1_ev.daire' },
        { t: 'Daireye şöyle bir baktın.', to: 'a3b', set: 'p1_daire_yarim' }] },

    a3b: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Gün kolilerle geçiyor. Kitapları yere diziyorsun, çünkü rafın yok. Yatağı kuruyorsun ama yorganın yok.'],
      [N, 'Annenin sesli mesajı telefonunda bekliyor ve dinlemiyorsun. Dinlesen ilk cümlesi “neden oraya” olacak.'],
      [N, 'Akşam iniyor ve sokak lambaları birer birer yanıyor. Kadıköy’den bir vapur düdüğü geliyor, sonra bir sessizlik, sonra o ses.'],
      [N, 'Bir piyano. Karşı pencerenin ardından ağır ağır, tek tek basılan notalar yükseliyor. Hüzünlü ama inatçı, sanki birini çağırıyor.'],
      [N, 'Ezgi yükseliyor, yükseliyor ve tam en güzel yerinde, bir notanın üstünde asılı kalıyor. Sonra baştan başlıyor.'],
      [N, 'Üçüncü kere başa dönüyor ve üçüncü kere aynı yerde susuyor. Nermin Hanım’ın sözü aklında: karşı pencereye bakma.']],
      sure: 10, soru: 'Ne yapıyorsun?',
      ipucu: 'Karşıdaki kişi her gece çalıyor. Bu gece ilk kez biri dinliyor.',
      choices: [
        { t: 'Pencereyi aç ve şarkı susunca alkışla.', to: 'a4', set: 'alkis', guven: { aras: +1, nermin: -1 } },
        { t: 'Işığı söndür, karanlıkta pervaza otur ve dinle.', to: 'a4', set: 'karanlikta', guven: { aras: +1 } },
        { t: 'Perdeyi çek. Kuralı bozmayacaksın, en azından ilk gece.', to: 'a4', set: 'perde', varsayilan: true }] },

    a4: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Şarkı yine aynı yerde susunca ellerini birbirine vuruyorsun ve alkışın sokakta, biraz fazla cesur, yankılanıyor.', 'alkis'],
      [N, 'Kadife perde bir karış aralanıyor ve bir siluet beliriyor. Sonra lamba sönüyor. İkinci kattan bir pencere gürültüyle kapanıyor.', 'alkis'],
      [N, 'Karanlıkta karşı pencere daha parlak görünüyor. Şarkı dördüncü kere başlıyor, bu sefer daha yavaş. Sen kendi kendine o eksik notayı mırıldanıyorsun. Neden bildiğini bilmiyorsun.', 'karanlikta'],
      [N, 'Perdeyi çekiyorsun. Piyanonun sesi perdeyi aşıp odaya doluyor. Koli bandını kesen makas elinde, havada asılı kalıyor.', 'perde'],
      [N, 'Gece yarısına doğru yorgunluk kemiklerine iniyor. Banyoya gidip küveti açıyorsun ve salondaki koltuğa oturup gözlerini kapatıyorsun. Bir saniyeliğine.'],
      [N, 'Uyandığında ayaklarının altı ıslak. Küvetten taşan su döşeme tahtalarının arasına sızıyor.'],
      [N, 'Aşağıdan, çok yakından bir çığlık geliyor, ardından bir kahve makinesinin tıslaması, sonra aynı ses: “Tavandan su akıyor!”']],
      ipucu: 'İlk gece bir tavanı yıktın. Nasıl özür dilediğin, Deniz’le aranızdaki ilk şey olacak.',
      choices: [
        { t: 'Musluğu kapat, paçalarını sıva, doğruca kafeye koş.', to: 'a5', set: 'kendi_indi', guven: { deniz: +1 }, adim: 'p1_ev.kafe' },
        { t: 'Hüsnü Efendi’nin zilini çal, ana vanayı kapattır.', to: 'a5', set: 'husnu_cagirdi', adim: 'p1_ev.kafe' }] },

    a5: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Kafenin adı camın üstünde eğik altın harflerle yazıyor: Telve. İçerisi küçük. Altı masa, bakır bir tezgâh ve duvarda büyükten küçüğe dizilmiş yüzlerce cezve.'],
      [N, 'Tavanın tam ortasından, avize kancasının yanından su damlıyor: tıp, tıp. Deniz damlanın altına en büyük cezveyi koymuş ve cezve dolmak üzere.'],
      ['deniz', 'Hiç değilse kaçmadın. Senden önce bu dairede oturan suyu akıtıp üç gün kapıyı açmamıştı.', 'kendi_indi'],
      ['deniz', 'Hüsnü Ağabey’i gece yarısı uyandırdın. Cesursun.', 'husnu_cagirdi'],
      [N, 'Sonraki iki saat kovalarla, paspaslarla, gazete kâğıtlarıyla geçiyor. Deniz konuşmuyor, sadece kısa komutlar veriyor ve sen denileni yapıyorsun.'],
      [N, 'Saat ikiye doğru damla duruyor. Deniz rafın en üstünden çentikli, kulpu eğri bir bakır cezve indiriyor. Tozunu üflüyor.'],
      ['deniz', 'Bu babaannemin cezvesi. Kimseye yapmam bununla. Ama sabaha kadar uyanık kalacağız. İkimize de lazım.'],
      [N, 'Kafenin köşesinde krem rengi, kocaman, kromajı yer yer kararmış bir kahve makinesi duruyor. Üstüne yapıştırılmış etikette tek bir isim var: Bülent.']],
      next: 'a6' },

    a6: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      ['deniz', 'Bülent’e bakma. Su gördü mü sinirlenir. Bu gece yeterince sinirlendi.'],
      [N, 'Kahveyi karıştırırken bir şarkı mırıldanıyor. Kesik kesik ve tanıdık. Bu, karşı pencerenin şarkısı.'],
      [N, 'Kahve köpürüyor. Deniz fincanı önüne koyarken parmakları seninkilere değiyor ve hemen, sıcak bir şeye dokunmuş gibi, çekiliyor.'],
      ['deniz', 'Peki. Söyle bakalım. Moda’da onca boş daire varken neden tam da benim tavanımın üstüne taşındın?']],
      tepki: [{ satir: 0, secenekler: [{ t: 'Bülent mi?', y: 1, ifade: 'kahkaha', cevap: 'Bülent. Saygı göster.' }, { t: '(sus)', y: 0 }, { t: 'Makineye isim mi?', y: -1, cevap: 'Herkesin bir Bülent’i vardır.' }] }],
      ipucu: 'Deniz bir soru sordu. Ne kadar dürüst olduğun, ne kadar yakın olacağınızı belirler.',
      choices: [
        { t: '“Çocukken bir yazı bu sokakta geçirdim. Babaannem bu binada otururdu.”', to: 'a6b', set: 'cocukluk_anlatti', guven: { deniz: +1 } },
        { t: '“Alt kattaki kafeciyi deli etmek için. Bence planım işliyor.”', to: 'a6b', set: 'kova_flort', guven: { deniz: +1 } },
        { t: 'Omuz silk: “Kirası uygundu. Hepsi bu.”', to: 'a6b', set: 'kira_dedi' }] },

    a6b: { set: 'kafe', mood: 'gece', on: ['deniz'], lines: [
      ['deniz', 'Bu binada mı? Saniye Hanım mı yoksa? Ben küçükken bana şeker verirdi. Demek sen onun torunusun.', 'cocukluk_anlatti'],
      [N, 'Deniz kahvesini yanlış yere kaçırıyor ve öksürmeye başlıyor. Kulakları kızarıyor. Bunu saklamak için önlüğüyle tezgâhı silmeye girişiyor.', 'kova_flort'],
      ['deniz', 'Uygun kira. Tabii. Bu sokakta herkes bir şeyden kaçar.', 'kira_dedi'],
      [N, 'Tam o sırada sokağın öbür yanından piyano yeniden başlıyor. Saat gecenin ikisi. Aynı şarkı, aynı yerde susuyor.'],
      ['deniz', 'Aras. Karşı binanın üçüncü katı. Gündüzleri reklam müzikleri yazar, geceleri kendi şarkısını çalar. Hep aynısını. Hep yarım.'],
      ['deniz', 'Çocukluğumuz bu sokakta geçti. Bir yaz bacağını kırdı, bütün yaz pencereden çıkamadı. O yazdan beri biraz tuhaftır.'],
      ['deniz', 'Bir tavsiye vereyim mi? Bu apartmana taşınan herkes önce o pencereye âşık olur. Sonra taşınır gider. Ben de giderken kahvelerini yaparım.'],
      [N, 'Deniz bunu söylerken sana bakmıyor. Bakır cezveyi yıkıyor, çok uzun süre ve çok dikkatle.']],
      next: 'a7' },

    a7: { set: 'sokak', mood: 'safak', on: ['aras'], lines: [
      [N, 'Sabah dokuzda kapıdan çıktığında sokak bambaşka. Güneş iki binanın arasından ince bir şerit hâlinde iniyor.'],
      [N, 'Köşeyi dönerken bir rüzgâr kalkıyor ve havada beyaz kâğıtlar uçuşmaya başlıyor. Bir nota kâğıdı bu: elle çizilmiş porteler, silinip yeniden yazılmış notalar.'],
      [N, 'Yokuşun aşağısında biri kâğıtların peşinden koşuyor. Lacivert, dirsekleri yamalı bir hırkayla. Saçları dağınık, bir elinde iki ekmek ve bir şişe süt taşıyan bir file.'],
      ['aras', 'Sağ ol. Bunlar bir şarkının on bir yıllık bütün yanlışları. Kaybolsalar belki daha iyi olurdu. Ama yine de teşekkür ederim.'],
      ['aras', 'Dün geceki alkış sendin. Bir yıldır ilk alkış.', 'alkis'],
      ['aras', 'Dün gece karanlıkta pervazda oturan sendin. Bir yerde mırıldandın. Doğru notaydı. Kimse o notayı bilmez.', 'karanlikta'],
      ['aras', 'Dün gece perdeni çektin. Çok iyi yaptın. Herkes çekmeli.', 'perde'],
      [N, 'Kâğıtları uzatıyorsun. Aras alırken bir an duraksıyor ve bakışı senin ellerine iniyor. Sol elinin yan tarafında bir mürekkep lekesi var. Hep vardı.'],
      ['aras', 'Hâlâ sol elle yazıyorsun.']],
      ipucu: '“Hâlâ” dedi. Ne cevap verdiğin, onun ne kadarını anlatacağını belirler.',
      choices: [
        { t: '“Dün gece yarım bıraktığın şarkının sonunu ne zaman duyacağım?”', to: 'a7b', set: 'sarki_sordu', guven: { aras: +1 } },
        { t: '“Gece ikide piyano çalmanın yönetmelikte yeri var mı? Nermin Hanım’a sorayım mı?”', to: 'a7b', set: 'yonetmelik', guven: { aras: +1 } },
        { t: '“Hâlâ mı? Biz tanışıyor muyuz?”', to: 'a7b', set: 'hala_sordu' }] },

    a7b: { set: 'sokak', mood: 'safak', on: ['aras'], lines: [
      ['aras', 'Sonu yok. Yani vardı. Bir kere yazılmıştı. Sonra bir pencere kapandı ve son orada kaldı.', 'sarki_sordu'],
      ['aras', 'Yönetmelikte yok. Ama Nermin Hanım’ın kitabında var. On dördüncü sayfa: gece piyanosu ancak hüzünlüyse serbest.', 'yonetmelik'],
      ['aras', 'Elindeki lekeden söyledim. Solakların lekesi hep oradadır.', 'hala_sordu'],
      [N, 'Ama Aras’ın elinde tek bir leke bile yok. Sen bunu görüyorsun ve Aras da senin gördüğünü görüyor.', 'hala_sordu'],
      [N, 'Sayfaların köşesinde tarihler var. Hepsinin en üstünde kurşun kalemle aynı başlık yazıyor: Karşı.'],
      ['aras', 'Bu sende kalsın. Sileceğe takılandı. Bir şarkının en çok rüzgâr yiyen sayfası, kurtaranın hakkıdır.'],
      [N, 'Aras karşı binanın kapısına yürüyüp anahtarını arıyor. Sonra başını kaldırıp ipteki sarı mandala bakıyor. Sana değil. Mandala.'],
      ['aras', 'O mandal yıllardır orada. Kimse dokunmaz. Hoş geldin, yedi numara.']],
      next: 'p1nermin' },

    p1nermin: { set: 'sokak', mood: 'safak', on: ['nermin'], adim: 'p1_ev.kural', lines: [
      [N, 'Apartmanın kapısında Nermin Hanım. Kucağında hasır bir sepet, sepetin içinde Paşa.'],
      ['nermin', 'Günaydın, yedi numara. Simit kokuyorsunuz. Paşa da duydu, bakın.'],
      ['nermin', 'Birinci kural neydi, söyleyin bakalım. Dün söyledim.'],
      [N, '“Çöp dokuzdan önce çıkmaz” diyorsun. “Kediler dağıtır.”'],
      ['nermin', 'Aferin. Hüsnü Efendi on yıldır ezberleyemedi. Siz bir günde.'],
      [N, 'Gözü bir an ipe, ortadaki sarı mandala kayıyor. Sonra sana dönüyor, yönetici yüzüyle.'],
      ['nermin', 'Ben kırk bir yıldır bu apartmanın yöneticisiyim. Her kiracıya aynı şeyi sorarım. Siz kuralları neden soruyorsunuz?']],
      ipucu: 'Nermin Hanım kurallarıyla yaşıyor. Hangisini çiğnediğin, sana ne kadarını anlatacağını belirler.',
      choices: [
        { t: 'Simitten bir parçayı arkandan Paşa’ya uzat. Kural kural ama.', to: 'p1nermin2', set: 'p1_nermin_pasa' },
        { t: '“Çöp, Paşa, ip. Üçünü de ezberledim, efendim.”', to: 'p1nermin2', set: 'p1_nermin_kural', guven: { nermin: +1 } },
        { t: '“Kuralları bırakın. O mandalı ipe kim taktı?”', to: 'p1nermin2', set: 'p1_nermin_mandal' }] },

    p1nermin2: { set: 'sokak', mood: 'safak', on: ['nermin'], lines: [
      [N, 'Paşa simidi bir lokmada yutuyor. Nermin Hanım görmüyor. Ya da görüyor ve bu sefer kayda geçirmiyor.', 'p1_nermin_pasa'],
      ['nermin', 'Efendim mi? Ne kibar. Bu sokakta kimse bana efendim demez.', 'p1_nermin_kural'],
      ['nermin', 'Mandal mandaldır. Çamaşır asmak için. Siz kahvenizi için, soğuyacak.', 'p1_nermin_mandal'],
      [N, 'Sepeti öbür koluna alıp merdivene dönüyor. Paşa sepetin içinden son bir kez sana bakıyor.']],
      next: 'a8' },

    a8: { set: 'kafe', mood: 'kafe', on: ['deniz', 'nermin'], lines: [
      [N, 'Telve sabahları bambaşka bir yer. Tavan hâlâ ıslak ve Deniz damlanın altına ters, açık, rengârenk bir şemsiye asmış.'],
      [N, 'Kapının önündeki kara tahta yeniden yazılmış: “Bugünün kahvesi: Sabır.” Altında: “Yedi numaraya çift shot.”', 'deniz_atisma'],
      [N, 'Tahtadaki yamuk R’nin üstünden geçilmemiş. Deniz silmemiş. Altına kendi harfleriyle eklemiş: “Bugünün kahvesi: Yeni komşu.”', 'tabela_sende'],
      [N, 'Tahtada tek bir satır var: “Bugünün kahvesi: Fişsiz.”', 'deniz_soguk'],
      [N, 'Köşedeki masada Nermin Hanım oturuyor. Kucağında Paşa, önünde bir bardak ıhlamur ve açılmış bir zarf. Seni görünce eliyle yanındaki sandalyeyi gösteriyor.'],
      ['nermin', 'Bir şirket bütün binayı almak istiyor. Yıkıp butik otel yapacaklarmış. Kat maliklerine teklif göndermişler. Toplantı ay sonunda.'],
      [N, 'İmzaya bakıyorsun ve kalbin bir basamak atlıyor: Ege Tunalı. Harflerin eğimini tanıyorsun.'],
      [N, 'Ege, ilk aşkın. Bir sabah Lizbon’a gidip bir daha aramayan kişi. Şimdi senin taşındığın binayı yıkmak istiyor.'],
      ['deniz', 'Ne oldu? Hayalet mi gördün?']],
      soru: 'Ege’yi tanıdığını söyleyecek misin?',
      ipucu: 'Bu imza bu sokakta herkesin derdi olacak. Onu tanıdığını şimdi söylersen, sonra kimse sana arkadan bakmaz.',
      choices: [
        { t: '“Bu imza tanıdığım biri. Çok iyi tanıdığım.”', to: 'a9', set: 'k1_ege_soyle', guven: { deniz: +1, nermin: +1 },
          buyuk: 'Ege’yi tanıdığını Deniz’e ve Nermin Hanım’a söyledin.' },
        { t: '“Yok, hiç duymadım. Kahvem soğumuş, ondan.”', to: 'a9', set: 'k1_ege_sakla',
          buyuk: 'Ege’yi tanıdığını sakladın.' }] },

    a9: { set: 'kafe', mood: 'kafe', on: ['deniz', 'nermin'], lines: [
      ['deniz', 'Tanıdığın biri. Çok iyi. Anladım. Demek binayı yıkmaya gelen kişi senin… neyin oluyor?', 'k1_ege_soyle'],
      [N, '“İlk” diyorsun ve cümlenin devamını getirmiyorsun. Deniz de sormuyor. Ama sen istemeden önüne ikinci bir kahve koyuyor.', 'k1_ege_soyle'],
      [N, 'Deniz bir şey söylemiyor, ama zarfı tutan elin titriyor ve Deniz’in gözü o elin üstünde.', 'k1_ege_sakla'],
      ['deniz', 'Soğumuş kahve yalan söyleyen ele iyi gelmez. Babaannem derdi. Al, sıcağını iç.', 'k1_ege_sakla'],
      [N, 'Nermin Hanım ıhlamurunu bitirip kalkıyor. Kapıda durup ipe bakıyor.'],
      ['nermin', 'O ipi bir çocuk gerdi. Bin dokuz yüz altmış dört yazında. Karşı binada otururdu, piyano çalardı. Ben de burada otururdum. Yedi numarada.'],
      ['nermin', 'Senin dairende yani. O ipe bir gece bir mektup astı. Ben cevap veremeden babam bizi Ankara’ya götürdü. Hikâye bu. Kısa.']],
      next: 'a9b' },

    a9b: { set: 'sokak', mood: 'sokak', on: ['aras', 'deniz', 'nermin'], lines: [
      [N, 'Akşamüstü bir ampul almak için sokağa iniyorsun. Tam apartmanın önüne geldiğinde başının üstünden bir hasır sepet iniyor: Nermin Hanım’ın sepeti.'],
      [N, 'Ama sepet aşağı inemiyor. Rüzgâr onu sallamış ve kulpu üçüncü kattaki çamaşır ipine, tam sarı mandalın yanına takılmış.'],
      ['nermin', 'Yolunu şaşırdı yine. Bakkal Remzi kapatacak birazdan, benim ekmeğim o sepette!'],
      [N, 'Karşı binanın üçüncü katındaki yeşil perde açılıyor. Aras pencereden yarı beline kadar sarkıyor, eli ipe uzanıyor ama yetişmiyor.'],
      ['aras', 'Yedi numara! Senin pencerendeki makarayı çevirirsen ip gevşer, sepet kurtulur. Ama dikkat et, mandal düşmesin.'],
      [N, 'Aynı anda Telve’nin kapısı açılıyor. Deniz elinde bir tepsiyle çıkıp yukarı bakıyor ve kaşları çatılıyor.'],
      ['deniz', 'Makarayla uğraşma, o makara paslı, elinde kalır. Gel, omzuma çık. İkimiz yetişiriz.']],
      ipucu: 'Sepeti kurtarmanın iki yolu var. Hangisini seçtiğini sokak bütün akşam konuşacak.',
      choices: [
        { t: 'Yukarı koş, makarayı çevir; ipi Aras’la birlikte gevşetin.', to: 'a9c', set: 'sepet_aras', guven: { aras: +1 } },
        { t: 'Deniz’in omzuna çık ve sepete uzan.', to: 'a9c', set: 'sepet_deniz', guven: { deniz: +1 } },
        { t: 'Hüsnü Efendi’den uzun merdiveni iste, işi sağlama al.', to: 'a9c', set: 'sepet_merdiven', guven: { nermin: +1 } }] },

    a9c: { set: 'sokak', mood: 'sokak', on: ['aras', 'deniz', 'nermin'], lines: [
      [N, 'Pencerene koşup paslı makarayı çeviriyorsun. Karşıda Aras da kendi makarasını çeviriyor. İp yavaş yavaş gevşiyor, sepet kayıyor ve kulp kurtuluyor.', 'sepet_aras'],
      ['aras', 'Mandal yerinde. Bu ipi senden önce kimse benimle birlikte çekmemişti.', 'sepet_aras'],
      [N, 'Deniz eğiliyor, sen omzuna çıkıyorsun. Ellerin sepetin kulpuna değiyor, kulp ipten kurtuluyor ve ekmek, bozuk paralarla birlikte kucağına düşüyor.', 'sepet_deniz'],
      ['deniz', 'Hafifmişsin. Ya da ben güçlüyüm. İkincisi daha doğru.', 'sepet_deniz'],
      [N, 'Hüsnü Efendi bodrumdan koca bir ahşap merdiven çıkarıyor, kuruyor, sağlamlığını üç kere yokluyor ve sepeti alçakgönüllü bir kahraman gibi indiriyor. Bütün sokak alkışlıyor.', 'sepet_merdiven'],
      [N, 'Yukarıda Aras pencereden çekilmeden önce sana bakıyor. Aşağıda Deniz kafeye girmeden önce sana bakıyor. Ama ikisi birbirine bakmıyor.']],
      next: 'p1sira' },

    p1sira: { set: 'apartman', mood: 'gece', lines: [
      [N, 'Gece. Yorgan hâlâ yok. Yatağın kenarına oturup bu iki günü düşünüyorsun.']],
      ipucu: 'İki gün, altı olay. Önce kamyon geldi, en son sepet asılı kaldı.',
      oyun: { tur: 'sira', soru: 'İki gün, sırayla. Ne zaman ne oldu?', hata: 3,
        kartlar: ['Kamyon geldi, Deniz’in tahtası silindi', 'Karşı pencerede yarım bir şarkı başladı', 'Küvet taştı, Telve’nin tavanı aktı', 'Gece yarısı Telve’de Deniz’le kahve', 'Sabah yokuşta uçan notaları topladın', 'Sepet ipin ortasında asılı kaldı'],
        sonucMetni: { dogru: 'İki gün, altı olay, üç komşu. Bu sokakta zaman başka akıyor.', yanlis: 'Günler birbirine karışıyor. Taşınmanın ilk iki günü hep böyledir.' } },
      choices: [
        { t: 'Günü sıraladın.', to: 'a10', sonuc: 'dogru', set: 'p1_gun_tam', adim: 'p1_ev.gun' },
        { t: 'Günü kabaca hatırladın.', to: 'a10', set: 'p1_gun_kaba' }] },

    a10: { set: 'apartman', mood: 'apartman', lines: [
      [N, '“KIRILIR” yazan koliyi açıyorsun. Kırılan şey babaannenin ince belli, yaldızlı çay bardaklarından biriymiş. Altı taneden biri. Kalan beşi sağlam.'],
      [N, 'Bardakların altında, gazeteye sarılı, kapağında eski bir lokum markası olan paslı bir teneke kutu var. İçinde kâğıtlar var: onlarca, belki yüzlerce küçük kâğıt ve çocuk el yazısı.'],
      [N, 'En üsttekini açıyorsun ve kendi el yazını görüyorsun: on bir yaşındaki, solak, yamuk el yazın. “Biraz daha yavaş çal. Hızlı çalınca hüzünlü olmuyor. Karşıdan.”'],
      [N, 'Bir yaz. Babaannenin dairesi, karşı pencere ve yüzünü hiç görmediğin, piyano çalan bir çocuk. O çocuğun notlarının altında hep tek bir kelime vardı, tıpkı seninki gibi: Karşıdan.'],
      [N, 'Bir notta senin cevabın: “Bir taşın altında yengeç buldum, adını Bülent koydum. Karşıdan.” Bülent. Bu ismi bu gece bir yerde daha duydun: bir kahve makinesinin üstündeki etikette.'],
      [N, 'Kâğıtları karıştırmaya başladığın anda piyano çalmaya başlıyor. Aynı şarkı. Saat on biri yirmi geçiyor ve kural belli: on birden sonra ipe dokunulmaz.']],
      soru: 'Teneke kutuyu ne yapacaksın?',
      ipucu: 'İpe bir not takarsan karşıdaki kişi seni hatırlayacak. Kutuyu kapatırsan o yaz kutuda kalacak.',
      choices: [
        { t: 'Eski notu mandala tak ve ipi karşıya it.', to: 'a11', set: ['k1_not_eski', 'eski_not'], guven: { aras: +1, nermin: -1 },
          buyuk: 'On yedi yıllık bir notu ipe taktın.' },
        { t: 'Yeni bir not yaz: “Şarkının sonunu ben biliyorum galiba.” İpi it.', to: 'a11', set: ['k1_not_yeni', 'yeni_not'], guven: { aras: +1, nermin: -1 },
          buyuk: 'Karşıya yeni bir not yolladın.' },
        { t: 'Kutuyu dolaba kaldır. Bazı yazlar kutuda kalmalı.', to: 'a11', set: ['k1_kutu_kapali', 'kutu_kapali'], guven: { deniz: +1 },
          buyuk: 'Teneke kutuyu kapattın.' }] },

    a11: { set: 'bahce', mood: 'gece', on: ['nermin', 'deniz', 'husnu'], lines: [
      [N, 'Mandal sokağın üstünde yavaş yavaş karşıya kayıyor. Piyano susuyor. Şarkının ortasında, bu sefer yanlış yerde.', 'k1_not_eski'],
      [N, 'Makara bir kedi gibi miyavlıyor. Karşıda piyano duruyor ve uzun bir sessizlik oluyor. Sonra tek bir nota çalınıyor. Bir soru gibi.', 'k1_not_yeni'],
      [N, 'Kutuyu dolabın en üst rafına, kırık bardağın yanına koyuyorsun. Kapağını kapattığın anda piyano da susuyor.', 'k1_kutu_kapali'],
      [N, 'Kapın çalıyor: Nermin Hanım, elinde bir demlik ve altı ince belli bardak olan bir tepsiyle. Yeni gelen komşuya çatıda çay, bu binanın âdetiymiş.'],
      [N, 'Çatı eski bir taş terasa açılıyor. Binaların arasından deniz görünüyor. Siyah, parlak, üstünde bir vapurun ışıkları. Hüsnü Efendi semaveri yakmış, bir köşede Deniz oturuyor.'],
      ['nermin', 'Bu terasta bir kuralım daha var. Burada kimse yalan söylemez. Yükseklik insanı dürüst yapar.'],
      ['nermin', 'Saniye’nin bardaklarıydı bunlar, bilir misin? Her yılbaşı bir tane alırdı. Hepsi aynı desen, hepsi başka yıl.'],
      [N, 'Nermin Hanım bunu sana bakmadan söylüyor. Kim olduğunu biliyor. Belki taşındığın ilk dakikadan beri biliyor.'],
      ['deniz', 'Buradan bütün Moda görünür. Her akşam çıkarım. Kimse bilmez. Sen de söyleme.']],
      ipucu: 'Çatıda Deniz yanında oturuyor. Bu gece ona ne yaptığın, sabah kahvenin nasıl geleceğini belirler.',
      choices: [
        { t: '“Yarın sabah kahvemi sen yap. Ertesi sabah da. Ondan sonraki de.”', to: 'a12', set: 'deniz_randevu', guven: { deniz: +1 } },
        { t: 'Atkını çıkar ve hiçbir şey demeden Deniz’in omzuna koy.', to: 'a12', set: 'atki', guven: { deniz: +1 } },
        { t: 'Gözlerin karşı pencereye kaysın; metronomu izle.', to: 'a12', set: 'deniz_fark', guven: { aras: +1, deniz: -1 } }] },

    a12: { set: 'apartman', mood: 'gece', son: true, lines: [
      [N, 'Deniz kurabiyeyi ısırırken donup kalıyor, sonra yavaş yavaş çiğniyor. “Altıda açarım” diyor. “Bir dakika geç kalırsan tahtaya yazarım.” Bu, Deniz dilinde bir evet.', 'deniz_randevu'],
      [N, 'Atkı omzuna konduğunda Deniz kıpırdamıyor. Sonra elini atkının ucuna götürüp parmaklarının arasında tutuyor. Geri vermiyor.', 'atki'],
      [N, 'Deniz bakışını takip ediyor: karşı pencereye, metronoma. “Herkes o pencereye bakar” diyor. “Dedim sana.”', 'deniz_fark'],
      [N, 'Gece üç ve uyuyamıyorsun. Karşıda piyano yeniden başlıyor. Ve bu sefer, susması gereken yerde susmuyor: bir nota daha. Sadece bir tane.'],
      [N, 'Makara gıcırdıyor. Sarı mandal sokağın karanlığından sana doğru kayıyor. Ucunda dörde katlanmış bir kâğıt var.'],
      [N, 'Kâğıtta eğik bir yazıyla tek satır: “Bu kadar yavaş yeterli mi? Karşıdan.”', 'k1_not_eski'],
      [N, 'Tek satır: “Sonunu biliyorsan bu kadar yıl neden bekledin? Karşıdan.”', 'k1_not_yeni'],
      [N, 'Kâğıtta eğik bir yazıyla tek satır: “Kutuyu kapatma. Karşıdan.” Kutuyu kimse görmedi. Değil mi?', 'k1_kutu_kapali'],
      [N, 'Kâğıdı ışığa tutuyorsun ve o zaman görüyorsun: en altta, başka bir kalemle, aceleyle yazılmış ikinci bir satır daha var.'],
      [N, '“Ona inanma.” Harfler dik, sert ve bastırılarak yazılmış.']],
      gelecek: 'Bu satırı kim yazdı? Ve dört yıl önce gidip hiç dönmeyen biri, elinde bir binayı yıkma planıyla Telve’nin kapısından içeri girmek üzere.' }
  }
};
