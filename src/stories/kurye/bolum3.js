import { N } from '../_ortak.js';

// Dört Dakikada Kapındayım · Bölüm 3: "Bir Yıldız"
// Kanon ve karar omurgası: docs/KURYE_KANON.md.
// Önceki bölümlerden okunan: k1_dilekce_imza / k1_dilekce_ret, k2_savci_*, k2_anne_dogru / k2_anne_yalan, k1_saadet_uyar.
// Büyük kararlar:
//   k3_kaptan_evet / k3_kaptan_ret / k3_kaptan_kayit (delil toplanti)   Burak'ın "Kaptan Kurye" teklifi
//   k3_volkan_uyar / k3_volkan_sus                                       lahmacun masasında Volkan
// Mini oyunlar: g3ara Burak gelmeden toplantı odası (ara) · g3sira buzdolabındaki notun planı (sıra).

export const cast = {};

export const bolum3 = {
  start: 'g3soguk',
  onceki: [
    ['Savcı telefonunu kapatınca 155’i aradın. Saadet Hanım sana kırıldı.', 'k2_savci_polis'],
    ['Savcı telefonunu kapatınca Saadet Hanım’ın yeğeni Cengiz’i aradın.', 'k2_savci_cengiz'],
    ['Saadet Hanım’a söz verdin: kimseye söylemeyeceksin, ama her gün geleceksin.', 'k2_savci_sus'],
    ['Annene kaydını dondurduğunu söyledin. “Bir daha benden bir şey saklama” dedi.', 'k2_anne_dogru'],
    ['Okuldan gelen zarfı annene göstermedin, cebine koydun.', 'k2_anne_yalan'],
    ['Saadet Hanım yazdı: “PAZARTESİ BANKAYA GİDECEĞİM. SEN GELME.”']],
  gorevler: [
    { id: 'k3_not', ad: 'Pazartesiyi atlat', alt: 'Sabah Maslak’ta Burak, öğlen Saadet Hanım bankada. İkisinden de eli boş dönme.',
      adimlar: [{ id: 'ofis', ad: 'Toplantı odasında ne yazdığını gör' }, { id: 'not', ad: 'Saadet Hanım’ın buzdolabındaki notu bul' }, { id: 'plan', ad: 'Notun planını çöz' }], gerek: 2,
      odul: { not: 'Dolandırıcıların takvimi artık sende de var.' } }],
  nodes: {
    g3soguk: { set: 'apartman', soguk: true, lines: [
      [N, 'Bir buzdolabı kapağı. Bir el, titreyen bir kurşun kalemle küçük bir kâğıda yazıyor.'],
      [N, '“Savcı Kemal Bey. Kimseye söyleme. Çarşamba banka, büyük para. Perşembe saat üç. Altınlar da. Görevli gelecek. Şifre: Ankara.”'],
      [N, 'Kâğıt bir mıknatısla kapağa tutturuluyor. Mıknatısın üstünde Eyfel Kulesi var.']],
      next: 'c0' },

    c0: { set: 'ev', bolum: 'Bölüm 3 · Bir Yıldız', on: ['anne'], lines: [
      [N, 'Pazartesi sabahı. Süper Kurye Haftası iki yüz teslimatı bulamadan bitti, prim yatmadı. Volkan iki yüz otuz birle bitirmiş, grupta bir hafta çay ısmarlanacağını duyurdu.'],
      [N, 'Annen kahvaltıda karşına oturuyor. Gece nöbetinden yeni gelmiş, önlüğü hâlâ üstünde.'],
      ['anne', 'Sana anlatacağım şey şu. Hastanenin temizlik şirketi gece ofis temizliği de yapıyormuş. Haftada üç gece. Maslak’ta bir plaza.', 'k2_anne_dogru'],
      ['anne', 'Ek iş. Sen okula dönebilesin diye. İtiraz istemem.', 'k2_anne_dogru'],
      [N, 'Annenin buzdolabına yapıştırdığı nota bakıyorsun: “Maslak’ta gece temizliğine başlıyorum. Haftada üç gece. Sen derslerine bak.”', 'k2_anne_yalan'],
      ['anne', 'Bugün ders var mı? Hiç anlatmıyorsun artık.', 'k2_anne_yalan'],
      [N, 'Telefon titriyor. Maslak, saat on. Kapıda’nın plazası, yirmi ikinci kat.']],
      ipucu: 'Annen sana bir şey veriyor. Ne kadar almak istediğin sana kalmış.',
      choices: [
        { t: '“Anne, o plaza Kapıda’nın. Ben de bugün oraya çağrıldım.”', to: 'c0b', set: 'anne_plaza', guven: { anne: +1 } },
        { t: '“Belin kaldırmaz anne, yapma.”', to: 'c0b', set: 'anne_bel' },
        { t: 'Çayını bitir, “Geç kalıyorum” de.', to: 'c0b', set: 'anne_kac' }] },

    c0b: { set: 'sokak', lines: [
      [N, 'Annen kaşlarını kaldırıyor. “Senin şirketin mi?” diyor. “O zaman masanı ben silerim.” Gülüyor, ama gözleri gülmüyor.', 'anne_plaza'],
      [N, 'Annen elini sallıyor. “Benim belim yirmi yıldır kaldırıyor” diyor. “Bu evde bel değil, taksit kaldırmıyor.”', 'anne_bel'],
      [N, 'Kapıyı çekerken annenin “Kaskını tak” dediğini duyuyorsun.', 'anne_kac'],
      [N, 'Büyükdere Caddesi’nde trafik kilit. Plazaların camlarında kendi yansımanı görüyorsun: turuncu çanta, kask, bir de babanın eski montu.'],
      [N, 'Feriköy’den Maslak’a kırk dakika sürüyorsun. Plazanın önünde Fıstık’ı park edecek yer yok; güvenlik seni motosiklet parkına değil, kurye girişine yönlendiriyor.']],
      next: 'c0c' },

    c0c: { set: 'sokak', lines: [
      [N, 'Kurye girişinin önündeki bankta on dokuz yaşlarında bir çocuk oturuyor. Kucağında turuncu bir Kapıda çantası, elinde katlanmış bir kâğıt. Kâğıdı açıp kapatıyor, yine açıyor.'],
      [N, 'Göz göze geliyorsunuz. Çocuk kâğıdı uzatıyor, sanki sen bir şey yapabilirmişsin gibi: “Kabul oranınız yüzde doksanın altına düştüğü için hesabınız kapatılmıştır.”'],
      [N, '“Üç sipariş reddettim” diyor. “Biri Sarıyer’di, biri yağmurdaydı. Bir de annem hastanedeydi o gün. Kira var.”'],
      [N, 'Güvenlik görevlisi saatine bakıp sana kapıyı işaret ediyor. Toplantına beş dakika var.']],
      ipucu: 'Bir kapının önünde bekleyen birine ne dersen, o da bir gün bir kapının önünde senin sözünü hatırlar.',
      choices: [
        { t: 'Cemo’nun numarasını bir kâğıda yaz: “Bunu ara. Yalnız değilsin.”', to: 'c0d', set: 'cocuk_numara', guven: { cemo: +1 } },
        { t: 'Çantandaki suyu ver. “Yukarı çıkınca senin için de sorarım.”', to: 'c0d', set: 'cocuk_su' },
        { t: '“Kolay gelsin.” Kapıdan gir.', to: 'c0d', set: 'cocuk_gec' }] },

    c0d: { set: 'ofis', lines: [
      [N, 'Çocuk kâğıdı alıp cebine koyuyor. “Sağ ol” diyor. Adını sormayı unutuyorsun; o da söylemiyor.', 'cocuk_numara'],
      [N, 'Çocuk suyu iki dikişte bitiriyor. “Sorma” diyor. “Seni de kapatırlar.” Gülmeye çalışıyor, olmuyor.', 'cocuk_su'],
      [N, 'Kapı arkandan kapanırken çocuğun yeniden kâğıdı açtığını görüyorsun.', 'cocuk_gec'],
      [N, 'Asansörde yanındaki adam beyaz spor ayakkabılarına bakıp duruyor. Yirmi ikinci katın kapısı açılınca duvarda kocaman harflerle yazıyı görüyorsun: “Biz bir aileyiz.”'],
      [N, 'Resepsiyondaki kız seni koridorun ucundaki toplantı köşesine alıp “Burak Bey beş dakikaya geliyor” diyor. Beş dakika yalnızsın.']],
      next: 'g3ara' },

    g3ara: { set: 'ofis', lines: [
      [N, 'Toplantı köşesi dediği yer, koridorun mutfakla birleştiği açık bir alan: beyaz sandalyeler, uzun bir tezgâh, tezgâhta unutulmuş kâğıtlar.']],
      ipucu: 'Bir şirket seni ne kadar tanıyor? Duvarlarına bak.',
      oyun: { tur: 'ara', soru: 'Burak gelmeden odaya bak. Kapıda seni ne kadar tanıyor?', gerek: 2, hak: 3,
        noktalar: [
          { yer: 'cam_oda', ad: 'Mutfak tezgâhı', t: 'Tezgâhta bir toplantı notu unutulmuş: “Dayanışma grubu. On bir aktif. Lider: C.D.” Altına bir ok çizilmiş, okun ucunda “Salı?” yazıyor.' },
          { yer: 'pencere', ad: 'Koridorun ucu', t: 'Koridorun ucundaki yazıcıda bir çıktı unutulmuş: kabul oranı yüzde doksanın altına düşen kuryelerin listesi. Senin satırın sarıyla boyanmış.' },
          { yer: 'saksi', ad: 'Sarkıt lamba', t: 'Sarkıt lambanın altındaki masada bir kart duruyor: “Cuma: Kaptan Kurye adayları.” Üç isim var, biri senin.' },
          { yer: 'kolon', ad: 'Beton kolon', bos: true, t: 'Kolonun üstündeki “Biz bir aileyiz” harflerinden biri düşmüş. Şimdilik “Biz bir ailey z” yazıyor.' },
          { yer: 'hali', ad: 'Fayans zemin', bos: true, t: 'Fayansın üstünde turuncu, peluş bir Kapıcık yatıyor. Kanatlarından biri sökülmüş.' }],
        sonucMetni: { tamam: 'Not, liste, kart. Bu şirket senin hakkında senden çok şey biliyor.', eksik: 'Koridordan ayak sesi geliyor. Elin hâlâ peluş Kapıcık’ın kanadında.' } },
      choices: [
        { t: 'Etrafı gördün.', to: 'c1', sonuc: 'tamam', set: 'g3_oda_gordu', adim: 'k3_not.ofis' },
        { t: 'Burak gelirken koridora bakıyordun.', to: 'c1', set: 'g3_oda_bos' }] },

    c1: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak Bey otuzlarının ortasında, beyaz spor ayakkabılı, üstünde “Hustle” yazan bir tişört ve ceket. Elinde yulaf sütlü bir latte var, bardağın üstüne birisi “Burk” yazmış.'],
      ['burak', '{ad}, değil mi? Otur lütfen. Burada resmi bir şey yok, aile gibiyiz.'],
      ['burak', 'Kabul oranın yüzde seksen altı. Puanın 4,74. İyi bir kuryesin ama son haftada bir şeyler olmuş. Neler oluyor?'],
      [N, 'Masaya bir dosya bırakıyor. Dosyanın içinde Cemo’nun dilekçesinin fotokopisi var. On beşinci satırda senin imzan, sarı kalemle boyanmış.', 'k1_dilekce_imza'],
      [N, 'Masaya bir dosya bırakıyor. İçinde Cemo’nun dilekçesinin fotokopisi var. Burak parmağıyla imzaları gösteriyor: “Seninki yok. Bunu takdir ettim.”', 'k1_dilekce_ret'],
      [N, 'Tezgâhtaki “Lider: C.D.” notu hâlâ Burak’ın arkasında duruyor. Burak bunu fark etmemiş.', 'g3_oda_gordu'],
      ['burak', 'Algoritma kimseyi cezalandırmaz. Sadece optimize eder. Ama bazen ona yardım etmek gerekir.']],
      ipucu: 'Burak’la konuşurken nasıl durduğun, birazdan ne teklif edeceğini değiştirmez. Ama ne kadar açık konuşacağını değiştirir.',
      choices: [
        { t: '“Çorba sıcaktı Burak Bey. Puanım bir gecede herkesle birlikte düştü.”', to: 'c1b', set: 'burak_kanit', guven: { cemo: +1 } },
        { t: '“Ne yapmam gerekiyor?”', to: 'c1b', set: 'burak_nasil', guven: { puan: +1 } },
        { t: '“Bardağınızda Burk yazıyor.”', to: 'c1b', set: 'burak_saka' }] },

    c1b: { set: 'ofis', on: ['burak'], lines: [
      ['burak', 'Toplu düşüş mü? Sistem öyle bir şey yapmaz. Ama toplu davranışları görür. Mesela toplu dilekçeleri.', 'burak_kanit'],
      ['burak', 'İşte doğru soru. Ben de seni bunun için çağırdım.', 'burak_nasil'],
      [N, 'Burak bardağa bakıp ilk kez gerçekten gülüyor. “Kafedeki çocuk hep yanlış yazıyor” diyor. “Altı aydır Burk’um.”', 'burak_saka'],
      ['burak', 'Bak. Bir program açıyoruz, adı Kaptan Kurye. Öncelikli sipariş, yüzde yirmi fazla prim, profilinde rozet.'],
      ['burak', 'Karşılığında senden küçük bir şey istiyoruz. Topluluğun nabzını tutmak. Kim ne planlıyor, toplantılar nerede, kim konuşuyor. Haftada bir kısa rapor.'],
      [N, 'Burak telefonunu masaya, ekranı aşağı bakacak şekilde koyuyor. Senin telefonun cebinde; kayıt uygulaması iki dokunuş uzakta.'],
      ['burak', 'Kimseye zarar vermiyoruz. Sadece aileyi korumak istiyoruz. Cumaya kadar düşünebilirsin.'],
      [N, 'Cemo’nun cumartesi gecesi bidonun üstünden söylediği aklına geliyor: “Ne dersen de, ama bana söyle.”']],
      ipucu: 'Burak’ın teklifine verdiğin cevap, sezon boyunca kimin seni çağıracağını belirleyecek. Bazen en iyi cevap henüz cevap vermemektir.',
      choices: [
        { t: '“Tamam. Varım. Rozet yakışır bana.”', to: 'c2', set: ['k3_kaptan_evet', 'burak_kapisi'], guven: { puan: +2 },
          buyuk: 'Burak artık senden isim bekliyor. Kapıda bunu unutmayacak.' },
        { t: '“Ben arkadaşlarımı satmam Burak Bey.”', to: 'c2', set: 'k3_kaptan_ret', guven: { puan: -1, cemo: +1 },
          buyuk: 'Burak’a hayır dedin. Kapıda bunu unutmayacak.' },
        { t: 'Cebinde kaydı başlat. “Tam olarak hangi isimleri istiyorsunuz?”', to: 'c2', set: 'k3_kaptan_kayit', delil: 'toplanti',
          buyuk: 'Burak’ın sesi telefonunda. Bir gün o kayda ihtiyacın olacak.' }] },

    c2: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak elini sıkıyor. Avucu soğuk, eli sıkı. “Salı gecesi bir şey olacakmış, duydun mu?” diyor. “İlk raporunu oradan bekliyorum.”', 'k3_kaptan_evet'],
      [N, 'Burak başını yana eğip bir süre sana bakıyor. “Saygı duyarım” diyor. “Ama algoritma saygı duymaz. Bunu da bil.”', 'k3_kaptan_ret'],
      ['burak', 'Lider kim belli zaten, C.D. Bana ikinci halka lazım. Kim konuşuyor, kim örgütlüyor. Salı gecesi toplanıyorlarmış, oradan isimleri istiyorum.', 'k3_kaptan_kayit'],
      [N, 'Telefonun cebinde ısınıyor. Kayıt sürüyor: kırk iki dakika. “Düşüneyim” diyorsun. Burak gülümsüyor, “Düşünmek iyidir” diyor.', 'k3_kaptan_kayit'],
      [N, 'Çıkarken asansör kapısında telefonun titriyor. Bir sipariş: yirmi ikinci kat, yulaf sütlü latte. Alıcı: Burak Y.'],
      [N, 'Aşağıdaki kafeden latteyi alıp yirmi iki kat yeniden çıkıyorsun. Barista bardağın üstüne isim yazmanı istiyor, kalemi sana uzatıyor.']],
      ipucu: 'Küçük bir şaka büyük bir adamı bazen güldürür, bazen hatırlatır.',
      choices: [
        { t: 'Bardağa “Burak” yaz, doğru haliyle.', to: 'c2b', set: 'latte_dogru', guven: { puan: +1 } },
        { t: 'Bardağa “Burk” yaz.', to: 'c2b', set: 'latte_burk' },
        { t: 'Bardağa “Ailemizden biri” yaz.', to: 'c2b', set: 'latte_aile' }] },

    c2b: { set: 'ofis', on: ['burak'], lines: [
      [N, 'Burak bardağı alıp adına bakıyor. “Altı ayda ilk defa” diyor. Uygulamaya beş yıldız veriyor; puanın 4,75 oluyor.', 'latte_dogru'],
      [N, 'Burak bardağa bakıyor, bir an yüzü kızarıyor, sonra kahkahayı basıyor. “Sen bu işi yaparsın” diyor. Neyi kastettiğini sormuyorsun.', 'latte_burk'],
      [N, 'Burak bardağı çevirip yazıyı okuyor. Yüzündeki gülümseme bir saniye donuyor. Beş yıldız veriyor, ama yorum kısmı boş.', 'latte_aile'],
      [N, 'Masasının üstündeki büyük ekranda Kurtuluş’un haritası açık. Haritada küçük noktalar var, her biri bir kurye. Bir noktanın etrafında kırmızı bir halka var: Cemal D.'],
      [N, 'Burak ekranı kapatmıyor. Görmeni istiyor olabilir.']],
      next: 'c2c' },

    c2c: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Plazanın önünden çıkarken telefonun çalıyor. Arayan Cemo. Arkadan benzinliğin kompresör sesi geliyor, yanında birileri konuşuyor.'],
      ['cemo', 'Kardeşim, çıktın mı? Ne dedi o beyaz ayakkabılı? Ali’ye ceza kesmişler, Rahim’e uyarı. Sana ne dedi?'],
      [N, 'Burak’ın haritasındaki kırmızı halka gözünün önünde. Cemal D. Cemo bunun farkında değil.'],
      [N, 'Cemo’nun sesi neşeli ama sabırsız. Cumartesi gecesi benzinlikte konuştuklarınızı ikiniz de hatırlıyorsunuz.']],
      ipucu: 'Cemo’ya söylediğin şey, ondan sakladığın şey kadar önemli.',
      choices: [
        { t: 'Her şeyi anlat. Teklifi de, haritadaki kırmızı halkayı da.', to: 'c2d', set: 'cemo_hepsi', guven: { cemo: +1 } },
        { t: 'Teklifi anlat, haritayı anlatma.', to: 'c2d', set: 'cemo_yarim' },
        { t: '“Bir şey demedi abi. Puanını yükselt dedi, o kadar.”', to: 'c2d', set: 'cemo_yalan', guven: { cemo: -1 } }] },

    c2d: { set: 'sokak', on: ['cemo'], lines: [
      [N, 'Cemo uzun süre konuşmuyor. Kompresör susuyor, sonra yeniden başlıyor.', 'cemo_hepsi'],
      ['cemo', 'Kırmızı halka ha? Ben de kendimi önemli adam sanmazdım. Sağ ol kardeşim, söz tutan adamsın.', 'cemo_hepsi'],
      ['cemo', 'Kaptan mı? Rozet mi? Bunlar her seferinde başka bir oyuncak bulur.', 'cemo_yarim'],
      [N, 'Cemo “Ne dedin peki?” diye soruyor. Söylüyorsun. Cemo “Tamam” diyor, ama sesinde bir şey eksik.', 'k3_kaptan_evet'],
      [N, 'Cemo bir an susuyor. “Sadece puan mı?” diyor. “Bir saat içeride kaldın kardeşim.” Sonra telefonu kapatmadan biriyle konuşmaya başlıyor, seni hatta unutuyor.', 'cemo_yalan'],
      [N, 'Telefonu kapatıp Fıstık’ı Kurtuluş’a çeviriyorsun. Saadet Hanım bugün sipariş vermedi. Bu, dört aydır ilk defa oluyor.']],
      next: 'c2e' },

    c2e: { set: 'sokak', lines: [
      [N, 'Saadet Hanım’ın sokağına girdiğinde karşı apartmanın balkonunda bigudili bir teyze sana el sallıyor. Adı Nermin; kırk yıldır bu sokakta oturuyor ve sokakta olan her şeyi biliyor.'],
      [N, 'Nermin Teyze balkondan sarkıp sesleniyor: “Kurye! Hocanın kuryesi sen misin? Bu sabah takım elbiseli bir çocuk geldi, hocayı koluna takıp taksiye bindirdi. Avukatmış.”'],
      [N, '“Ben sordum, kimsiniz diye. Bana bakmadı bile. Hoca da bana bakmadı. On iki yıldır bakmıyor zaten, o ayrı mesele.”'],
      [N, 'Nermin Teyze’nin elinde bir kâğıt parçası var, sallıyor. “Taksinin plakasını yazdım” diyor. “Kimse istemedi ama yazdım.”']],
      ipucu: 'Bu sokakta balkonlar konuşur. Ne kadar dinlersen o kadar duyarsın.',
      choices: [
        { t: 'Balkonun altına git: “Teyze, o kâğıdı bana verir misin?”', to: 'c2f', set: 'nermin_plaka', guven: { saadet: +1 } },
        { t: '“Hoca size neden bakmıyor teyze?”', to: 'c2f', set: 'nermin_kirk' },
        { t: 'El salla, apartmana gir.', to: 'c2f', set: 'nermin_gec' }] },

    c2f: { set: 'sokak', lines: [
      [N, 'Nermin Teyze kâğıdı bir mandala tutturup bir iple aşağı sarkıtıyor. Kâğıtta bir plaka ve “saat 09.10” yazıyor. Kâğıdı cebine koyuyorsun.', 'nermin_plaka'],
      [N, 'Nermin Teyze bir an susuyor. “Rauf Bey’in cenazesine gitmedim” diyor. “Hastaydım. Bana hiç inanmadı.” Sonra içeri girip balkon kapısını kapatıyor.', 'nermin_kirk'],
      [N, 'Nermin Teyze arkandan “Gençler hiç dinlemiyor” diye söyleniyor ve bigudilerinden birini düzeltiyor.', 'nermin_gec'],
      [N, 'Apartmanın kapısı aralık. Seksen iki basamağı çıkarken üçüncü katta birinin kapısından bir televizyon sesi geliyor: bir haber spikeri “telefon dolandırıcılığı” diyor, sonra biri kanalı değiştiriyor.']],
      next: 'c3' },

    c3: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Öğleden sonra Saadet Hanım’ın kapısındasın. Sipariş vermemiş ama sen yine de bir kâse mercimekle geldin.'],
      [N, 'Kapı açılmıyor. Zincirin ardından Saadet Hanım’ın sesi geliyor: “Polisi sen çağırdın. Ben sana güvenmiştim.”', 'k2_savci_polis'],
      [N, 'Uzun bir sessizlikten sonra zincir iniyor. Saadet Hanım çorbayı alıyor, “Gir” demiyor, ama kapıyı da kapatmıyor.', 'k2_savci_polis'],
      [N, 'Saadet Hanım kapıyı açıp seni içeri alıyor. “Cengiz aradı” diyor. “Cuma gelmeye çalışacakmış. Belki.” Belki kelimesini iki kere söylüyor.', 'k2_savci_cengiz'],
      [N, 'Saadet Hanım kapıyı açar açmaz kolundan tutup içeri çekiyor. Sözünü tuttun; ona göre artık bu evde tek güvenilir kişi sensin.', 'k2_savci_sus'],
      ['saadet', 'Sabah bankaya gittim. Kız memur sordu, ne yapacaksınız bu parayla diye. Ben de “Torunuma ev alıyorum” dedim. Benim torunum yok.'],
      ['saadet', 'Büyük para için çarşamba gelin dediler. Şimdi bekliyorum.'],
      [N, 'Mutfağa geçtiğinde buzdolabının kapağında Eyfel Kuleli bir mıknatıs ve altında küçük bir kâğıt görüyorsun. El yazısı titrek.']],
      ipucu: 'Saadet Hanım bu kâğıdın görülmesini istemiyor. Ama yazmış. Neden yazdığını düşün.',
      choices: [
        { t: 'Saadet Hanım salondayken nota hızlıca fotoğrafını çek.', to: 'c3b', set: 'not_foto', delil: 'dolap_notu', adim: 'k3_not.not' },
        { t: '“Saadet Hanım, bu not ne?” diye sor.', to: 'c3b', set: 'not_sor', delil: 'dolap_notu', guven: { saadet: +1 }, adim: 'k3_not.not' },
        { t: 'Nota dokunmadan oku, bir şey deme.', to: 'c3b', set: 'not_birak', delil: 'dolap_notu', adim: 'k3_not.not' }] },

    c3b: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Fotoğrafı çekip telefonu cebine koyuyorsun. Saadet Hanım salondan sesleniyor: “Çay ister misin?” Sesin titremesin diye bir saniye bekliyorsun.', 'not_foto'],
      ['saadet', 'O mu? Savcı Bey’in dediklerini unutmayayım diye yazdım. Yaşlandım, aklımda durmuyor.', 'not_sor'],
      [N, 'Notu ezberliyorsun. Saadet Hanım arkandan gelip kapağı kapatıyor, notun üstüne bir alışveriş listesi yapıştırıyor.', 'not_birak'],
      [N, 'Saadet Hanım yatak odasından kadife bir kutu getiriyor. İçinde sıra sıra bilezikler var.'],
      ['saadet', 'Rauf her yıldönümünde bir tane alırdı, bazen doğum günümde de. Bin dokuz yüz seksen yediden ölene kadar. Bazılarını bozdurduk, bazılarını hastalığına harcadım. Yirmi dokuz tane kaldı.'],
      ['saadet', 'Savcı Bey bunları da koruma altına alacakmış. Kimse dokunamasın diye.'],
      [N, 'Saadet Hanım bileziklerden birini çıkarıp ışığa tutuyor. İçine minicik harflerle bir tarih kazınmış: 1987. Bileziği bileğine geçirip bir süre öyle bakıyor.'],
      [N, 'Notu bir kez daha düşünüyorsun. Sırası önemli.']],
      next: 'g3sira' },

    g3sira: { set: 'apartman', on: ['saadet'], lines: [
      [N, 'Kafanda notu baştan kuruyorsun. Dolandırıcıların bir takvimi var ve o takvim bu hafta işliyor.']],
      ipucu: 'Önce para çekilir. Sonra görevli gelir. Kapıda bir kelime söylenir.',
      oyun: { tur: 'sira', soru: 'Notta yazanları olacakları sırayla diz.', hata: 3,
        kartlar: ['Çarşamba bankadan büyük para çekilecek', 'Perşembe saat üçte görevli gelecek', 'Görevli kapıda şifreyi söyleyecek: Ankara', 'Para ve altınlar görevliye verilecek'] },
      choices: [
        { t: 'Planı çözdün.', to: 'c3x', sonuc: 'dogru', set: 'g3_plan_tam', adim: 'k3_not.plan' },
        { t: 'Kafan karıştı.', to: 'c3x', set: 'g3_plan_yok' }] },

    c3x: { set: 'apartman', lines: [
      [N, 'Akşamüstü Feriköy’de bir sipariş: dört porsiyon içli köfte, bir tepsi sarma. Müşteri notu: “Kapıyı çalmayın! Mutfak balkonuna bakın.”'],
      [N, 'İkinci kattaki balkondan genç bir kadın sarkıyor, elinde iple bağlı bir sepet. Fısıltıyla bağırıyor: “Kayınvalidem içeride, yemekleri ben yaptım sanıyor. Koy şunları sepete!”'],
      [N, 'Tam o sırada apartmanın kapısı açılıyor. Elinde çöp poşetiyle iri yarı bir teyze çıkıyor, gözü turuncu çantanda.'],
      [N, '“Kime geldin {evlat}?” diyor teyze. Balkondaki kadın iki elini birden ağzına kapatıyor.']],
      ipucu: 'Bu kapıda kimin yalanını taşıyacağına sen karar veriyorsun. Yıldızlar da ona göre gelir.',
      choices: [
        { t: '“Karşı apartmana teyze. Zili karıştırdım.”', to: 'c3y', set: 'gelin_kurtar', guven: { puan: +1 } },
        { t: '“Gelininizin annesi yolladı teyze. Köfte, sarma.”', to: 'c3y', set: 'gelin_anne' },
        { t: '“Kapıda’dan teyze. Sipariş.”', to: 'c3y', set: 'gelin_dogru', guven: { puan: -1 } }] },

    c3y: { set: 'apartman', lines: [
      [N, 'Teyze çöpü atıp içeri giriyor. Sepet iniyor, köfteler yukarı çıkıyor. Bir dakika sonra uygulamada beş yıldız ve yüz lira bahşiş; sepetle de folyoya sarılı bir dilim baklava geliyor.', 'gelin_kurtar'],
      [N, 'Teyze poşeti elinden alıp ağırlığını tartıyor. “Annesi mi yaptı? Ben de diyorum, bu kız sarmayı nereden öğrendi!” Balkondaki kadın sana iki parmağını kaldırıyor.', 'gelin_anne'],
      [N, 'Teyze balkona bakıyor, sonra gelinine. “İn aşağı kızım” diyor, sesi yumuşak. “Ben de ilk yıl kayınvalideme börekçiden börek almıştım.”', 'gelin_dogru'],
      [N, 'Balkondaki kadın kıpkırmızı, ama gülüyor. Uygulamada yine de iki yıldız var. Açıklama: “Kurye fazla dürüst.”', 'gelin_dogru'],
      [N, 'Fıstık’ı Kurtuluş’a çeviriyorsun. Akşam yemeğini Nazmi Usta’da yiyeceksin.']],
      next: 'c4' },

    c4: { set: 'kafe', on: ['volkan', 'tuba', 'nazmi', 'cemo'], lines: [
      [N, 'Önce para, sonra görevli, sonra şifre, sonra teslim. Perşembe saat üçe üç gün var.', 'g3_plan_tam'],
      [N, 'Akşam Lezzet Durağı’nın önü kurye dolu. Volkan herkese lahmacun ısmarlıyor; masaya bir deste iki yüzlük atıyor.'],
      ['volkan', 'Yiyin lan! Bugün iki bin kazandım. Bir evrak, bir araba, bir saat. Esra’ya bebek odası boyattım, mavi. Oğlanmış!'],
      ['tuba', 'Bir saatte iki bin mi? Bana o işi söyle, ben de bırakayım bu tezgâhı.'],
      ['nazmi', 'Kız, sen önce tabak topla.'],
      [N, 'Cemo lahmacununa dokunmuyor. Volkan’ın telefon ekranında bir Telegram bildirimi beliriyor, Volkan ekranı hemen ters çeviriyor.'],
      [N, 'Kurtuluş’ta bir sarı apartman, bir zarf, bir araba. Saadet Hanım’ın buzdolabındaki not hâlâ gözünün önünde.'],
      [N, 'Volkan elinde bir lahmacunla yanına oturuyor. “Sen niye yemiyorsun?” diyor.']],
      ipucu: 'Volkan’a şimdi söylediğin şey, o merdivende sana gelip gelmeyeceğini belirler.',
      choices: [
        { t: 'Alçak sesle: “Abi, o zarflar avukat evrakı değil. Yaşlılardan para topluyorlar.”', to: 'c4b', set: 'k3_volkan_uyar', guven: { cemo: +1 },
          buyuk: 'Volkan’ı uyardın. Bugün kızdı, ama bunu bir gece hatırlayacak.' },
        { t: 'Lahmacunu al, gülümse. “Afiyet olsun abi.” Bir şey deme.', to: 'c4b', set: 'k3_volkan_sus',
          buyuk: 'Volkan’a hiçbir şey söylemedin. Volkan kendi yolunda devam ediyor.' }] },

    c4b: { set: 'kafe', on: ['volkan', 'cemo'], lines: [
      [N, 'Volkan’ın yüzü bir anda değişiyor. Lahmacunu tabağa bırakıyor.', 'k3_volkan_uyar'],
      ['volkan', 'Sen kimsin de bana ders veriyorsun? Ben dört yıldır bu yollardayım. Sen dört aydır.', 'k3_volkan_uyar'],
      ['volkan', 'Avukat bürosu, kardeşim. Hukuk. Sorma dedilerse sormam. Bebeğim kasımda doğuyor.', 'k3_volkan_uyar'],
      [N, 'Volkan kalkıp motoruna yürüyor. Kaskını takmadan önce bir an duruyor, telefonuna bakıyor. Sonra gidiyor.', 'k3_volkan_uyar'],
      [N, 'Volkan’ın lahmacununu yiyorsun. Volkan bebek odasının fotoğraflarını gösteriyor: mavi duvarlar, beyaz bir beşik, beşiğin başucunda küçük bir ay lambası.', 'k3_volkan_sus'],
      ['volkan', 'Bunu Telegram sayesinde yaptım. Plaza sayesinde değil. Unutma.', 'k3_volkan_sus'],
      [N, 'Cemo bir lahmacun alıp yarısını katlıyor, sonra tabağa geri koyuyor. Bir şey diyecek gibi oluyor, demiyor.', 'k3_volkan_sus'],
      [N, 'Tuba masaları silerken yanından geçiyor ve fısıldıyor: “Sen bir şey biliyorsun. Yüzünden okunuyor.”', 'k3_volkan_uyar'],
      [N, 'Tuba çantandaki baklavayı görüp bir dilim kapıyor. “Gelin baklavası bu” diyor. “Kokusundan belli, kayınvalide korkusuyla açılmış.”', 'gelin_kurtar'],
      [N, 'Tuba omzunun üstünden telefonuna bakıp “Kurye fazla dürüst” yorumunu yüksek sesle okuyor. Nazmi Usta “Onu çerçeveletip asalım” diyor.', 'gelin_dogru'],
      [N, 'Cemo çayını bitirip ayağa kalkıyor. “Salı gecesi saat on bir, Karaköy iskelesi” diyor. “Herkes gelsin. Kimse telefonla çekim yapmasın. Aramızda kulak var.”'],
      [N, 'Son cümlede Cemo sana bakmıyor. Kimseye bakmıyor.', 'k3_kaptan_evet']],
      next: 'c4x' },

    c4x: { set: 'kafe', on: ['tuba'], lines: [
      [N, 'Çıkarken Tuba seni kapının önünde yakalıyor. Önlüğünün cebinden telefonunu çıkarıp annesinin mesajını gösteriyor: “Kızım, o adam yine aradı. Bu sefer kalanını istiyor.”'],
      ['tuba', 'Üç bin gitti, şimdi kalanını istiyorlar. Annem polise gitmek istiyor ama utanıyor. “Komşular duyarsa” diyor.'],
      ['tuba', 'Sen bu işleri öğrendin artık. Ne yapayım?'],
      [N, 'Lokantanın camında Nazmi Usta’nın gölgesi duruyor. Dinlemiyormuş gibi yapıyor.']],
      ipucu: 'Tuba’nın annesi bir başkasının hikâyesinde kendini görürse cesaret bulabilir. Ya da sadece kapıyı kapatır.',
      choices: [
        { t: '“Yarın sabah anneni karakola ben götürürüm.”', to: 'c5', set: 'tuba_karakol', guven: { puan: -1 } },
        { t: '“Annen Saadet Hanım’la konuşsun. Biri ona inanırsa, öbürü de inanır.”', to: 'c5', set: 'tuba_saadet', guven: { saadet: +1 } },
        { t: '“Numarayı engellesin. Bir daha açmasın.”', to: 'c5', set: 'tuba_engel' }] },

    c5: { set: 'ev', mood: 'gece', on: ['anne'], lines: [
      [N, 'Gece yarısına doğru eve dönüyorsun. Annen Maslak’taki ilk gece temizliğine gitmeye hazırlanıyor, tulumu sandalyede.'],
      ['anne', 'Okul bir şey dedi mi? Bir yolu var mıymış, dönmenin?', 'k2_anne_dogru'],
      ['anne', 'Ders kitapların nerede? Masanın üstünde hiç görmüyorum.', 'k2_anne_yalan'],
      [N, 'Telefonunda Kapıda’dan bir bildirim duruyor: “Kaptan Kurye programına hoş geldin şampiyon!” Rozetin profilinde şimdiden yanıp sönüyor.', 'k3_kaptan_evet'],
      [N, 'Telefonunda Burak’tan bir mesaj var: “Teklif cumaya kadar geçerli. Kapı her zaman açık.”', 'k3_kaptan_ret'],
      [N, 'Telefonunda kırk iki dakikalık bir ses dosyası duruyor. Adı: “Aile toplantısı.” Bir yedeğini de kendine e-postayla atıyorsun.', 'k3_kaptan_kayit'],
      [N, 'Annen kapıda ayakkabılarını giyiyor. Sana dönüp cevap bekliyor.']],
      ipucu: 'Annene ne kadar anlattığın, ona ne kadar yaslanabileceğini belirler.',
      choices: [
        { t: '“Bir yolu var anne. Bakıyorum. Söz.”', to: 'c5b', set: 'okul_soz', guven: { anne: +1 } },
        { t: '“Anne, bugün Maslak’ta bana bir şey teklif ettiler.” Burak’ı anlat.', to: 'c5b', set: 'anne_burak', guven: { anne: +1 } },
        { t: '“Sonra konuşuruz anne, geç kalma.”', to: 'c5b', set: 'anne_sonra' }] },

    c5b: { set: 'ev', mood: 'gece', lines: [
      ['anne', 'Söz verdin. Ben yazıyorum bunu bir yere.', 'okul_soz'],
      [N, 'Annen dinliyor. “Ben o katı sileceğim” diyor. “Gözüm kulağım orada olur.” Kapıyı çekerken bir an duruyor. “Kimseyi satma ama.”', 'anne_burak'],
      [N, 'Annen başını sallayıp çıkıyor. Merdivenlerde ayak sesleri yavaşlıyor, sonra kayboluyor.', 'anne_sonra'],
      [N, 'Ev sessizleşince telefonun iki kez titriyor. Mert yazmış: “Bu gece Cihangir’de yağmur sesi yok. Sende var mı?” Selin yazmış: “Fıstık İki bugün ilk kez tek başına yemek yedi. Haber vereyim dedim.”'],
      [N, 'İki mesaj, ikisi de cevap bekliyor. Saat gece yarısı.']],
      ipucu: 'Gece yarısı yazılan bir cevap, sabah yazılandan daha uzun akılda kalır.',
      choices: [
        { t: 'Mert’e yaz: “Bende Burak var. Onun sesini kaydetmek ister misin?”', to: 'c6', set: 'mesaj_mert', guven: { mert: +1 } },
        { t: 'Selin’e yaz: “Fıstık İki’ye aferin de. Benden.”', to: 'c6', set: 'mesaj_selin', guven: { selin: +1 } },
        { t: 'İkisine de yazma, telefonu kapat.', to: 'c6', set: 'mesaj_yok' }] },

    c6: { set: 'ev', mood: 'gece', son: true, lines: [
      [N, 'Mert hemen cevap veriyor: “Burak’ın sesini mi? Hayır. Ama seninkini her zaman.”', 'mesaj_mert'],
      [N, 'Selin bir fotoğraf yolluyor: yarım kuyruklu kedi mama kabının başında. Altına tek kelime yazmış: “Aferin.”', 'mesaj_selin'],
      [N, 'Telefonu kapatıp tavana bakıyorsun. Mutfakta buzdolabının sesi var, bir de annenin bıraktığı not.', 'mesaj_yok'],
      [N, 'Tuba da yazmış: “Annem sabah dokuzda hazır. Karakola gidiyoruz diye saçını boyatmış.” Sabah vardiyanın ilk iki saati gidecek, biliyorsun.', 'tuba_karakol'],
      [N, 'Tuba da yazmış: “Annem Saadet Hanım’la bir saat telefonda konuştu. İkisi de ağlamış. Saadet Hanım ‘Beni de aradılar’ demedi, ama annemi sonuna kadar dinlemiş.”', 'tuba_saadet'],
      [N, 'Tuba bir ekran görüntüsü atmış: annesinin telefonundaki engellenen numaralar. Yedi numara, hepsi sıfır sekiz yüz elliyle başlıyor.', 'tuba_engel'],
      [N, 'Sabaha karşı dörtte grupta tek bir mesaj beliriyor. Cemo yazmış.'],
      [N, '“Hesabımı kapattılar. Kalıcı olarak. Gerekçe: topluluk kurallarının ihlali.”'],
      [N, 'Aynı dakika telefonuna Burak’tan bir mesaj düşüyor: “İyi başlangıç. Teşekkürler.” Sen ona hiçbir isim vermedin. Ama grupta bunu senden başka kimse bilmiyor.', 'k3_kaptan_evet']],
      gelecek: 'Cemo’nun hesabı kapandı. Salı gecesi Karaköy iskelesinde herkes birbirinin yüzüne bakacak.' }
  }
};
