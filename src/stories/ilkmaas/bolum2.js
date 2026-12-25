import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 2: "Üçüncü Fikir"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar (sonraki bölümler okur):
//   k2_kredi_ben / k2_kredi_defne / k2_kredi_ekip   "Demini bekle" fikri kimin adına sunuluyor
//   k2_kpss_basvur / k2_kpss_basvurma               KPSS başvurusunun son günü
// Önceki bölümden okunanlar: k1_anne_dogru / k1_anne_sakla, k1_defne_ortak / k1_defne_rakip.
// Mini oyunlar: g2sira sunum sayfaları (sıra) · f8 süreli karar.

export const cast = {};

export const bolum2 = {
  start: 'g2soguk',
  onceki: [
    ['Annene işin üç aylık bir deneme olduğunu söyledin. KPSS kitabı çantanın en üstüne geçti.', 'k1_anne_dogru'],
    ['Annene işin kadrolu olduğunu söyledin. Annen bunu bütün apartmana anlattı bile.', 'k1_anne_sakla'],
    ['Defne’yle ortak oldunuz. Termosundaki çayı seninle paylaşıyor.', 'k1_defne_ortak'],
    ['Defne’yle temiz ama rakip olmaya karar verdiniz.', 'k1_defne_rakip'],
    ['Kaan ilk cümleni reddetti ve gece yarısı yazdı: “Yarın 08.30. Üçüncü hâlini getir.”']],
  gorevler: [
    { id: 'i2_fikir', ad: 'Üçüncü fikir', alt: 'Kaan ilk fikri istemiyor. Yalınkat Çay için kendi cümleni bul ve ön sunumu çıkar.',
      adimlar: [{ id: 'cumle', ad: 'Kaan’a üçüncü cümleyi götür' }, { id: 'fikir', ad: 'Yalınkat için fikri bul' }, { id: 'sira', ad: 'Sunumun sayfalarını diz' }, { id: 'hata', ad: 'Yedinci sayfadaki hatayla yüzleş' }], gerek: 3,
      odul: { guven: { defne: +1 }, not: 'Ön sunum hazır. Defne bunu senin sayende bitirdiğini biliyor.' } }],
  nodes: {
    g2soguk: { set: 'ofis', mood: 'gece', soguk: true, lines: [
      [N, 'Perşembe gecesi, saat yediyi kırk iki geçiyor. Ofisin köşesindeki yazıcı ısınmaya başlıyor; üstündeki kedi homurdanarak yere iniyor.'],
      [N, 'Yazıcı otuz iki sayfalık bir sunumu basıyor. Bir kez, iki kez, dört kez. Sonra bir kez daha.'],
      [N, 'Yedinci sayfada, kocaman harflerle bir marka adı yazıyor. Bir harfi yanlış.']],
      next: 'b0' },

    b0: { set: 'ofis', bolum: 'Bölüm 2 · Üçüncü Fikir', on: ['kaan'], lines: [
      [N, 'Salı sabahı, saat sekiz buçuk. Ofiste Kaan’dan başka kimse yok; Brif bile yazıcının üstünde uyuyor. Önünde bir fincan şekersiz duble espresso, elinde kırmızı kalem.'],
      ['kaan', 'Üçüncü hâli.'],
      [N, 'Gece üçe kadar uğraştın. Sabah otobüste bir cümle daha geldi aklına, ama ondan emin değilsin.']],
      ipucu: 'Kaan cümleden çok, cümleyi nasıl savunduğuna bakar.',
      choices: [
        { t: '“Bu ocak bizi bekliyor.”', to: 'b0b', set: 'ucuncu_ocak', guven: { kaan: +1 }, adim: 'i2_fikir.cumle' },
        { t: '“Kırık kapaklı ama her sabah ilk o uyanıyor.”', to: 'b0b', set: 'ucuncu_uzun', adim: 'i2_fikir.cumle' },
        { t: '“Üçüncüsü yok. İkincisini savunacağım.”', to: 'b0b', set: 'ucuncu_yok' }] },

    b0b: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Kaan cümleyi bir kez yüksek sesle okuyor. Kalemin kapağını kapatıyor, kâğıdı çekmeceye değil masanın üstüne bırakıyor.', 'ucuncu_ocak'],
      ['kaan', 'Kısa. Bekleyen bir şey var içinde. Tamam.', 'ucuncu_ocak'],
      ['kaan', 'Uzun. Ama ikinci yarısı iyi. İlk yarısını at.', 'ucuncu_uzun'],
      [N, 'Kaan kaşını kaldırıyor. “İkinci fikrini bana sattın mı?” diye soruyor. Cevap vermeden kâğıdı Mezarlık’a atıyor. Sonra hiç beklemediğin bir şekilde gülümsüyor.', 'ucuncu_yok'],
      ['kaan', 'Savunmak da bir şeydir. Çoğu kişi ilk itirazda bırakır.', 'ucuncu_yok'],
      [N, 'Kapıdan topuk sesleri geliyor. Defne, Tolga ve Nurten Abla aynı anda giriyor; arkalarından da lacivert ceketli bir kadın, kucağında bir karton kutu.']],
      next: 'b1' },

    b1: { set: 'ofis', on: ['feride', 'selma', 'tolga'], lines: [
      [N, 'Kadın Feride Hanım, Yalınkat Çay’ın pazarlama müdürü. Kutuyu toplantı odasının, herkesin Demlik dediği yuvarlak masanın üstüne koyup açıyor. İçinde, gazete kâğıdına sarılmış on iki ince belli bardak var.'],
      ['feride', 'Bunlar dedemin bardakları. Rize’de, ocağın başında. Çayı demlerken pencereyi açardı, “Çay dışarıyı da içine almalı” derdi.'],
      ['feride', 'Gençler artık çay içmiyor değil, bekleyemiyor. Beş dakika demlenecek bir şeye kimsenin sabrı yok. Bana o beş dakikayı satın.'],
      [N, 'Selma Hanım başını sallıyor. Tolga not alıyor; kâğıda, her zamanki gibi. Feride Hanım kutudan bir bardak çıkarıp sana uzatıyor.'],
      ['feride', 'Bu da sende dursun. Bir şeyin başı olsun.']],
      ipucu: 'Feride Hanım’ın aklında kalan ilk şey, sunumda da aklında kalacak.',
      choices: [
        { t: '“Dedeniz pencereyi kışın da açar mıydı?”', to: 'b1b', set: 'feride_dede' },
        { t: '“Bu beş dakika gençlerin telefonsuz kaldığı tek an olabilir.”', to: 'b1b', set: 'feride_genc', guven: { kaan: +1 } },
        { t: 'Teşekkür et, bardağı iki elinle al.', to: 'b1b', set: 'feride_tesekkur' }] },

    b1b: { set: 'ofis', on: ['feride', 'kaan'], lines: [
      ['feride', 'Kışın da. Babaannem kızardı, dedem “Çay üşümez” derdi.', 'feride_dede'],
      [N, 'Feride Hanım bir an sana bakıyor. Kaan masanın öbür ucunda kalemini bırakıyor.', 'feride_genc'],
      ['feride', 'İşte bu. Bunu unutmayın.', 'feride_genc'],
      [N, 'Bardak avucuna sığıyor. Kenarında ince bir altın çizgi var, yer yer silinmiş.', 'feride_tesekkur'],
      [N, 'Feride Hanım çıkarken kapıda duruyor. “Ön sunum bu cuma” diyor. “Final de ayın on dokuzunda.”'],
      [N, 'Kapı kapanınca Kaan herkese tek tek bakıyor. “Cumaya kadar bir fikir” diyor. “Ve kimse kimseye fikrini dışarıda anlatmıyor.”']],
      next: 'b1c' },

    b1c: { set: 'ofis', on: ['nurten', 'tolga'], lines: [
      [N, 'Öğleye doğru Nurten Abla seni masasına çağırıyor; maaş hesabın için bir imza daha lazımmış. Masasında bir kavanoz nane şekeri, bir de kızının mezuniyet fotoğrafı duruyor. İmzalarken sesini alçaltıyor.'],
      ['nurten', 'Sabah Kaan Bey’le Tolga merdivende atıştılar. Tolga “Bu müşteri benim de müşterim” dedi. Sesini hiç böyle duymamıştım.'],
      ['nurten', 'On bir yıl önce Yalınkat’a bir reklam yazmıştı Tolga, ödül almıştı. Şimdi dosyayı Kaan Bey yönetiyor. Anlarsın.'],
      [N, 'Tolga’nın masasına bakıyorsun. Bilgisayarının yanında tozlu, gümüş bir plaket duruyor: “Yılın Metni 2015 · Yalınkat Çay · ‘Bir Bardak Yeter’ · Tolga Erdem.”'],
      [N, 'Tolga o sırada yanına geliyor, elinde iki simit. Birini sana uzatıp plakete senin baktığın yerden bakıyor.']],
      ipucu: 'Tolga’nın geçmişi bu dosyayla iç içe. Ona ne sorduğun, sana ne kadar açılacağını belirler.',
      choices: [
        { t: '“Bu cümleyi nasıl buldun abi?”', to: 'b1d', set: 'plaket_sor' },
        { t: '“Kaan’la aranız nasıl?”', to: 'b1d', set: 'plaket_kaan' },
        { t: 'Simidi al, teşekkür et, bir şey sorma.', to: 'b1d', set: 'plaket_sus' }] },

    b1d: { set: 'ofis', on: ['tolga'], lines: [
      ['tolga', 'Bir gece geldi işte. Her şey bir gece gelir çırak. Sonra on yıl onunla yaşarsın.', 'plaket_sor'],
      [N, 'Tolga plaketi kaldırıp tozunu gömleğinin koluyla siliyor, sonra yine aynı yere koyuyor. Yüzü bir an değişiyor, hemen toparlıyor.', 'plaket_sor'],
      ['tolga', 'Kaan iyi çocuk. Ben ona işi öğrettim, o benim üstüme geçti. Hayat bu. Kimseye kırgın değilim.', 'plaket_kaan'],
      [N, 'Tolga bunu söylerken kupasını iki eliyle kavrıyor, kulpundan değil gövdesinden.', 'plaket_kaan'],
      [N, 'Tolga simidi bırakıp başını sallıyor. “Sen iyi çocuksun, az soruyorsun” diyor. “Bu meslekte çok sorana yer yok.”', 'plaket_sus'],
      [N, 'Öğleden sonra herkes bir köşeye çekiliyor. Defne kulaklığını takmış, yapışkan notlarını camın üstüne diziyor. Senin önünde boş bir sayfa var.']],
      next: 'b2' },

    b2: { set: 'sokak', on: ['tolga'], lines: [
      [N, 'Biraz sonra kendini merdivende, telefonuna bakarken buluyorsun. Kırk dakikadır elinde tek bir cümle yok.'],
      [N, 'Sonra telefonun ekranı kararıyor. Pilin bitti. Feride Hanım’ın bardağını cebinden çıkarıp avucunda çeviriyorsun.'],
      [N, 'Beş dakika telefonsuz kalıyorsun. Aklında, bardakta yavaş yavaş koyulaşan bir renk var. Sonra bir cümle geliyor: “Demini bekle.”'],
      [N, 'Kâğıda yazdığın sırada yukarıdan Tolga iniyor, elinde sigara paketi. Omzunun üstünden kâğıda bakıyor.'],
      ['tolga', 'Fikirler merdivende gelir, bunu bil. Göster bakayım çırak.']],
      ipucu: 'Tolga on dört yıldır bu işi yapıyor. Bir fikri ilk kime gösterdiğin, onun kimin fikri sayılacağını da etkiler.',
      choices: [
        { t: 'Kâğıdı Tolga’ya göster.', to: 'b2b', set: 'fikir_tolga', adim: 'i2_fikir.fikir' },
        { t: '“Daha olmadı abi.” Kâğıdı cebine koy.', to: 'b2b', set: 'fikir_sakla', adim: 'i2_fikir.fikir' },
        { t: 'Kalk, yukarı çık. Önce Defne’ye göster.', to: 'b2b', set: 'fikir_defne', guven: { defne: +1 }, adim: 'i2_fikir.fikir' }] },

    b2b: { set: 'sokak', on: ['tolga'], lines: [
      [N, 'Tolga kâğıdı alıp iki kez okuyor. Sonra cebinden kahverengi, eski bir defter çıkarıyor ve cümleyi kendi el yazısıyla içine geçiriyor.', 'fikir_tolga'],
      ['tolga', 'Telefonu ters çevir. Beş dakikalık sessizlik. Bunu da ekle. Bak, bu iyi çırak.', 'fikir_tolga'],
      [N, 'Tolga omuz silkiyor. “Olunca göster” deyip aşağı iniyor. Kâğıt cebinde, bir kenarı ıslanmış.', 'fikir_sakla'],
      [N, 'Defne kâğıdı okuyunca bir yapışkan notu alıp üstüne bir şey yazıyor: “Telefonu ters çevir.” Notu senin kâğıdının altına yapıştırıyor.', 'fikir_defne'],
      [N, 'Ertesi sabah Demlik’te fikirler masaya konuyor; ortada bir demlik çay ve Tolga’nın getirdiği poğaçalar var. Tolga’nın üç fikri var, Defne’nin iki. Seninki en sonda.']],
      next: 'b3' },

    b3: { set: 'ofis', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, '“Demini bekle” diye okuyorsun. Beş dakika demlenen çay, ters çevrilmiş bir telefon, bardakta koyulaşan renk.'],
      [N, 'Masada kimse konuşmuyor. Sonra Kaan siyah bir dosyanın kapağını kapatıyor.'],
      ['kaan', 'Bu.'],
      ['tolga', 'Ters telefon kısmını ben de düşünmüştüm aslında. Ama olsun, çırak iyi yakalamış.', 'fikir_tolga'],
      ['defne', 'Telefon kısmını ben eklemiştim.', 'fikir_defne'],
      ['kaan', 'Sunumda bir isim yazacak. Feride Hanım soracak. Kimin fikri bu?']],
      ipucu: 'Bu sorunun cevabı bir sayfaya yazılacak. O sayfa ise bir gün başkasının elinde olacak.',
      choices: [
        { t: '“Benim.”', to: 'b3b', set: 'k2_kredi_ben', guven: { kaan: +1, defne: -1 },
          buyuk: 'Fikir senin adınla yazıldı. Bundan sonra o fikre ne olursa senin başına gelecek.' },
        { t: '“Defne’yle birlikte çıkardık.”', to: 'b3b', set: 'k2_kredi_defne', guven: { defne: +2 },
          buyuk: 'Sunumda iki isim yan yana. Defne bunu unutmayacak.' },
        { t: '“Ekibin. Herkes bir şey ekledi.”', to: 'b3b', set: 'k2_kredi_ekip',
          buyuk: 'Fikir ekibin sayıldı. Kimse sahiplenmedi, herkes sahiplenebilir.' }] },

    b3b: { set: 'ofis', on: ['kaan', 'tolga', 'defne'], lines: [
      [N, 'Kaan kırmızı kalemle kapak sayfasına adını yazıyor. Defne masanın altında yapışkan notunu buruşturuyor.', 'k2_kredi_ben'],
      [N, 'Defne başını kaldırıp sana bakıyor, ağzını açıyor, kapatıyor. Kaan iki ismi alt alta yazıyor.', 'k2_kredi_defne'],
      ['defne', 'Sağ ol. Ben olsam böyle demezdim belki.', 'k2_kredi_defne'],
      [N, 'Kaan bir süre sana bakıyor. Sonra kapağa tek bir kelime yazıyor: “Kavanoz.”', 'k2_kredi_ekip'],
      ['tolga', 'Doğrusu bu. Bu ofiste fikirler sahipsiz dolaşır.', 'k2_kredi_ekip'],
      ['kaan', 'Ön sunum cuma. Otuz iki sayfa. Yedinci sayfayı, sloganın sayfasını sen yazıyorsun.'],
      [N, 'Toplantıdan çıkarken Tolga kolunu omzuna atıyor. “Perşembe akşamı lahmacun bende” diyor. Nurten Abla masasından ikinize bakıyor, sonra hesap makinesine dönüyor.']],
      next: 'b4' },

    b4: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Çarşamba öğlen Köşe Kahve’ye iniyorsun. Arda tezgâhta, yanında kalemle karalanmış bir peçete, ama bugün tilki çizmiyor; elinde telefonu, kaşları çatık.'],
      ['arda', 'Bak şuna. Parlak’tan, dün gece.'],
      [N, 'Ekranda bir e-posta: “Arda, gelecek hafta için bir çay markasına storyboard lazım olabilir. Müsait ol.” Gönderen Parlak Reklam’ın kreatif ekibi.'],
      ['arda', 'Hangi çay, demediler. Ama İstanbul’da çay markası kaç tane? Sizin müşteri değil mi bu?'],
      [N, 'Daha sunum bitmedi. Parlak’ın Yalınkat’tan haberi bile olmaması gerekiyor.']],
      ipucu: 'Arda bir şey biliyor ve sana söyledi. Bunu nereye taşıdığın, onu nereye koyduğunu da belirler.',
      choices: [
        { t: '“Kaan’a söylemem lazım.”', to: 'b4b', set: 'arda_kaana', guven: { arda: -1, kaan: +1 } },
        { t: '“Sende kalsın. Senin başın yanmasın.”', to: 'b4b', set: 'arda_sende', guven: { arda: +1 } },
        { t: '“Gelirlerse ne istediklerini bana söyler misin?”', to: 'b4b', set: 'arda_goz' }] },

    b4b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Arda telefonunu cebine koyuyor. “Söyle” diyor. “Ama benim adımı verme. Kirayı onlar ödüyor.”', 'arda_kaana'],
      [N, 'Arda omuzlarını indiriyor. Sonra bardağına bir tilki daha çiziyor, bu sefer kulakları dik.', 'arda_sende'],
      ['arda', 'Söylerim. Ama böyle mi olacak şimdi? Ben senin casusun mu oluyorum?', 'arda_goz'],
      [N, 'Kahveni alıp merdivene yürüyorsun.']],
      next: 'b4c' },

    b4c: { set: 'ofis', on: ['defne'], lines: [
      [N, 'Yukarıda Defne fotokopi makinesinin başında, sunumun deneme baskılarını alıyor. Telefonu çalıyor; ekranda “Babam” yazıyor.'],
      [N, 'Defne telefonu açıp koridora çıkıyor. Kapı aralık kaldığı için konuşmanın yarısını duyuyorsun.'],
      ['defne', 'Baba, bu hafta sonu gelemem. Cuma sunum var. Hayır, eczaneyi düşünmedim. Evet, biliyorum, kira.'],
      [N, 'Geri döndüğünde gözleri kızarmış ama sesi aynı. Makineden çıkan kâğıtları toplayıp kenarlarını masaya vurarak düzeltiyor.'],
      ['defne', 'Babam Moda’da eczane işletiyor. Benim devralmamı istiyor. Üç ay sonra kadro çıkmazsa devralacağım. Anlaşma bu.'],
      [N, 'Bunu sana neden söylediğini kendisi de bilmiyor gibi. Bir an susuyor.']],
      ipucu: 'Defne ilk kez ne kaybedeceğini söyledi. Bunu nasıl karşıladığın aranızdaki mesafeyi değiştirir.',
      choices: [
        { t: '“O zaman ikimiz de kaybetmeyelim.”', to: 'b4d', set: 'defne_ikimiz', guven: { defne: +1 } },
        { t: '“Benim de annemle bir anlaşmam var. KPSS.”', to: 'b4d', set: 'defne_kpss' },
        { t: 'Bir şey deme. Kâğıtları toplamasına yardım et.', to: 'b4d', set: 'defne_yardim' }] },

    b4d: { set: 'ofis', on: ['defne'], lines: [
      ['defne', 'İkimiz de kaybetmeyelim. Güzel cümle. Kaan’a satamazsın ama.', 'defne_ikimiz'],
      [N, 'Defne ilk kez gerçekten gülüyor. “Eczane mi KPSS mi” diyor. “Hangisi daha kötü, bilemedim.”', 'defne_kpss'],
      [N, 'Kâğıtları birlikte topluyorsunuz. Defne son sayfayı sana uzatırken “Sağ ol” diyor, sesi biraz kısık.', 'defne_yardim'],
      [N, 'Yan masada Tolga kahverengi defterine bir şeyler yazıyor. Kaan camlı odada telefonla konuşuyor, kapıyı kapatmış.'],
      [N, 'Telefonun titriyor. Annen: “Akşam erken gel. Bir düğmeye basacağız.”']],
      next: 'b5' },

    b5: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Akşam yemeğinde annen bilgisayarı sofranın ucuna koymuş. Ekranda ÖSYM’nin başvuru sayfası açık; yanında bir tencere taze fasulye ve bir sürahi ayran.'],
      ['anne', 'Yarın son gün. Başvuru ücretini ben yatırdım bile. Sen yalnızca şu düğmeye bas.'],
      ['anne', 'Biri kalacaksa öbürünün bir kapısı olmalı. Ben bunu düşünüyorum, başka bir şey değil.', 'k1_anne_dogru'],
      ['anne', 'Kadron var, biliyorum. Ama yine de bir kenarda dursun. Dayın da öyle diyor.', 'k1_anne_sakla'],
      [N, 'Baban çayını karıştırırken kaşığı bardağa çarptırmıyor. Bu evde en çok o susar, en çok da susarak konuşur.'],
      [N, 'Sınav iki hafta sonra, tapudaki mülakat da hemen ardından. Cuma günü de Kavanoz’da ön sunum var.']],
      ipucu: 'Bu düğme yalnızca bir başvuru değil. Final sabahı nerede olacağını da bugün seçiyorsun.',
      choices: [
        { t: 'Düğmeye bas. “Bir kenarda dursun anne.”', to: 'b5b', set: 'k2_kpss_basvur', guven: { anne: +1 },
          buyuk: 'KPSS başvurun yapıldı. Tapudaki kapı senin için açık duracak.' },
        { t: 'Bilgisayarı kapat. “Anne, ben bu işi istiyorum.”', to: 'b5b', set: 'k2_kpss_basvurma', guven: { anne: -1 },
          buyuk: 'KPSS’ye başvurmadın. Annen bunu bir süre sindiremeyecek.' }] },

    b5b: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Ekranda yeşil bir yazı çıkıyor: “Başvurunuz alınmıştır.” Annen bilgisayarı kapatıp bir oh çekiyor.', 'k2_kpss_basvur'],
      ['anne', 'Tamam. Şimdi git, reklamını yap. Ben dayına haber veririm.', 'k2_kpss_basvur'],
      [N, 'Annen bilgisayarın kapağına bakıyor, bir şey diyecek gibi oluyor. Sonra tabakları toplamaya başlıyor; her zamankinden daha gürültülü.', 'k2_kpss_basvurma'],
      ['baba', 'Hanım. Bırak bu sefer.', 'k2_kpss_basvurma'],
      [N, 'Annen mutfaktan çıkmadan cevap veriyor: “Bıraktım zaten. Görüyorsun.”', 'k2_kpss_basvurma'],
      [N, 'Tam o sırada annenin telefonu çalıyor. Dayın. Annen hoparlörü açıp telefonu sofranın ortasına koyuyor.']],
      next: 'b5c' },

    b5c: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, 'Dayının sesi telefondan bütün mutfağa yayılıyor. Tapu müdürlüğünde yirmi yıldır çalışıyor, konuşmaya hep “Şimdi bak” diye başlıyor.'],
      [N, '“Şimdi bak” diyor dayın. “Müdürümüz Hayati Bey sağlam adamdır. Puan tutarsa mülakatı ben ayarlarım. Reklam güzel, ama emeklilik daha güzel.”'],
      [N, 'Annen sana bakıyor, baban tabağına. Dayın bir cevap bekliyor.']],
      ipucu: 'Dayın konuşmayı seviyor. Ona ne dediğin, annenin bu akşam nasıl uyuyacağını belirler.',
      choices: [
        { t: '“Sağ ol dayı. Düşünürüm.”', to: 'b5d', set: 'dayi_dusun', guven: { anne: +1 } },
        { t: '“Dayı, ben reklamcı olacağım.”', to: 'b5d', set: 'dayi_reklam' },
        { t: 'Babana bak. Onun ne diyeceğini bekle.', to: 'b5d', set: 'dayi_baba' }] },

    b5d: { set: 'ev', mood: 'gece', on: ['anne', 'baba'], lines: [
      [N, '“Düşün yeğenim, düşün” diyor dayın ve kapatıyor. Annen telefonu alıp önlüğünün cebine koyuyor, bir şey demiyor ama yüzü yumuşamış.', 'dayi_dusun'],
      [N, 'Dayın bir an susuyor. Sonra gülüyor: “Reklamcı! Bizim zamanımızda böyle meslek yoktu.” Annen telefonu kapatırken gözlerini deviriyor.', 'dayi_reklam'],
      [N, 'Baban başını kaldırıp telefona doğru eğiliyor. “Necmi” diyor, “yemek soğuyor.” Dayın anlıyor, kapatıyor. Baban sana bakmadan ekmeğini koparıyor.', 'dayi_baba'],
      [N, 'Gece odanda yedinci sayfayı yazıyorsun. Marka adını kocaman harflerle, sayfanın ortasına koyuyorsun. Saat ikide ekranı kapatıyorsun; gözlerin yanıyor.']],
      next: 'b5e' },

    b5e: { set: 'ofis', on: ['tolga', 'kaan', 'defne', 'selma'], lines: [
      [N, 'Perşembe akşamı, saat altı. Ön sunumun basılacağı gece. Selma Hanım terliklerini çantasına koyup ayakkabılarını giyiyor; her akşam tam altıda çıkar.'],
      ['selma', 'Yarın dokuzda Feride Hanım burada. Kimse yorgun yüzle gelmesin.'],
      [N, 'Tolga Demlik’in masasına dört kutu lahmacun açıyor. Limonları sıkarken anlatıyor: on yıl önce bir sunumdan önceki gece Brif’in annesi yazıcıda doğum yapmış, sunum üç saat gecikmiş.'],
      ['tolga', 'Müşteri yine de imzaladı. “Bu ajansta kediler bile çalışıyor” dedi.'],
      ['defne', 'Bu hikâye doğru mu?'],
      ['tolga', 'Yarısı. Hangi yarısı olduğunu söylemem.'],
      [N, 'Kaan masanın ucunda ayakta yiyor, bir eli bilgisayarında. Masada üç boş sandalye kalmış: Tolga’nın, Kaan’ın ve Defne’nin yanı.']],
      ipucu: 'Bu ofiste kimin yanına oturduğun, kiminle ne konuştuğun herkesin gözünün önünde.',
      choices: [
        { t: 'Tolga’nın yanına otur.', to: 'b5f', set: 'yemek_tolga' },
        { t: 'Kaan’ın yanında ayakta ye.', to: 'b5f', set: 'yemek_kaan', guven: { kaan: +1 } },
        { t: 'Defne’nin yanına otur.', to: 'b5f', set: 'yemek_defne', guven: { defne: +1 } }] },

    b5f: { set: 'ofis', on: ['tolga', 'kaan', 'defne'], lines: [
      [N, 'Tolga sana bir lahmacun daha uzatıyor, ikinci limonu da senin için sıkıyor. Ofiste ilk kez biri sana evdeki gibi davranıyor.', 'yemek_tolga'],
      ['tolga', 'Kızım da… yeğenim yani. O da böyle yer, limonsuz yemez. Sen de onun gibi açmışsın.', 'yemek_tolga'],
      [N, 'Kaan yanına geldiğini görünce ekranı biraz sana çeviriyor. Sunumun yedinci sayfası açık, senin sayfan.', 'yemek_kaan'],
      ['kaan', 'Marka adını büyüt. Feride Hanım ilk onu arayacak.', 'yemek_kaan'],
      [N, 'Defne lahmacununu ikiye katlıyor, limonu dikkatle bir kenara koyuyor. “Babam limonun mideye zararlı olduğuna inanır” diyor. “Ben de inanıyormuş gibi yaparım.”', 'yemek_defne'],
      [N, 'Tolga az önce “kızım” dedi, sonra hemen “yeğenim” diye düzeltti. Kimse üstünde durmadı.', 'yemek_tolga'],
      [N, 'Kutular toplanıyor. Kaan sunumun son hâlini Demlik’in ekranına yansıtıyor.']],
      next: 'b6' },

    b6: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Saat yedi. Demlik’in masasında otuz iki sayfanın son hâli duruyor; Kaan sayfaların sırasını sana bırakıyor.'],
      ['kaan', 'Önce soru, sonra fikir, sonra ürün. Sırayı karıştırırsan Feride Hanım üçüncü sayfada sıkılır.']],
      ipucu: 'İyi bir sunum, insanın aklındaki soruyla başlar ve cevapla biter.',
      oyun: { tur: 'sira', soru: 'Sunumun ana sayfalarını sırala.', hata: 3,
        kartlar: ['Soru: Gençler neden bekleyemiyor?', 'Feride Hanım’ın dedesi ve açık pencere', 'Fikir: Demini bekle', 'Beş dakika: telefon ters, bardak koyulaşıyor', 'Yalınkat bardağı ve marka adı', 'Kapanış: Bekleyen kazanır'] },
      choices: [
        { t: 'Sayfaları dizdin.', to: 'b6b', sonuc: 'dogru', set: 'g2_sira_tam', guven: { kaan: +1 }, adim: 'i2_fikir.sira' },
        { t: 'Sıra biraz karıştı.', to: 'b6b', set: 'g2_sira_karisik' }] },

    b6b: { set: 'ofis', mood: 'gece', on: ['kaan', 'tolga', 'nurten'], lines: [
      [N, 'Kaan sayfalara bakıp hiçbir şeyi değiştirmiyor. Bu, ondan alabileceğin en büyük övgü.', 'g2_sira_tam'],
      [N, 'Kaan iki sayfanın yerini sessizce değiştiriyor. Bir şey demiyor, demesine gerek yok.', 'g2_sira_karisik'],
      [N, 'Saat yediyi otuz geçe Nurten Abla örgüsünü çantasına koyup kalkıyor. Kapıda duruyor.'],
      ['nurten', 'Ben çıkıyorum. Kim kaçta çıktı diye sormayın bana, turnike söyler zaten.'],
      [N, 'Yediyi kırk iki geçe Tolga yazıcının başına geçiyor. Brif’i kucaklayıp yere bırakıyor, sırtını size dönüp basmaya başlıyor. Uzun sürüyor.'],
      ['tolga', 'Kâğıt sıkıştı, bir tanesini baştan bastım. Bu makine benden yaşlı.']],
      ipucu: 'Aynı akşam üç farklı şey oluyor. Hangisinin yanında durduğun, neyi gördüğünü belirler.',
      choices: [
        { t: 'Kalkıp kopyaları almaya git, yazıcının ekranına bak.', to: 'b6c', set: 'yazici_gordu' },
        { t: 'Kaan’a bir çay götür.', to: 'b6c', set: 'kaana_cay', guven: { kaan: +1 } },
        { t: 'Defne’yle kopyaları sayfa sayfa oku.', to: 'b6c', set: 'defneyle_oku', guven: { defne: +1 } }] },

    b6c: { set: 'ofis', mood: 'gece', on: ['tolga', 'defne', 'kaan'], lines: [
      [N, 'Yazıcının ekranı bir an yanıyor: “Kullanıcı: misafir. İş: 5 / 5.” Sonra kararıyor. Dört kopya istenmişti.', 'yazici_gordu'],
      [N, 'Kaan çayı alıp önüne koyuyor, içmiyor ama elini bardağın üstünde tutuyor. “Çay içmem” diyor. “Ama soğumasın.”', 'kaana_cay'],
      [N, 'Defne’yle kopyaları masaya yayıyorsunuz. Defne her sayfayı parmağıyla takip ederek okuyor.', 'defneyle_oku'],
      [N, 'Yedi elli. Tolga kupasını çantasına atıyor, ceketini alıyor. “Yeğenimin doğum günü” diyor. “Kopyam masada, sabah bakarım.”'],
      [N, 'Tolga çıkınca Defne yedinci sayfada duruyor. Parmağını marka adının üstüne koyuyor. “YALNIKAT.” Bir harf yer değiştirmiş.'],
      ['defne', 'Bunu kim yazdı?'],
      [N, 'Yedinci sayfayı sen yazdın. Gece ikide, gözlerin yanarken.']],
      ipucu: 'Bir harf. Ama Feride Hanım’ın altmış yıllık markasının adı.',
      choices: [
        { t: '“Ben yazdım. Benim hatam.”', to: 'b7', set: 'hata_ustlen', guven: { kaan: +1 }, adim: 'i2_fikir.hata' },
        { t: '“Bilmiyorum, dosyayı herkes açtı.”', to: 'b7', set: 'hata_inkar', guven: { defne: -1 } },
        { t: '“Yalnıkat da fena değil aslında. Yalnız ve kat kat.”', to: 'b7', set: 'hata_saka', adim: 'i2_fikir.hata' }] },

    b7: { set: 'ofis', mood: 'gece', on: ['kaan', 'defne'], lines: [
      [N, 'Kaan başını sallıyor. “İyi” diyor. “Hatanı söyleyen insanla çalışılır.”', 'hata_ustlen'],
      [N, 'Kaan dosyanın düzenleme geçmişine bakıyor, bir şey demiyor. Defne gözlerini senden kaçırıyor.', 'hata_inkar'],
      [N, 'Defne gülmemek için dudağını ısırıyor. Kaan gülmüyor, ama kalemini de çıkarmıyor.', 'hata_saka'],
      [N, 'Kaan dosyayı düzeltip adını değiştiriyor: Yalinkat_On_Sunum_v4. Basmıyor. “Sabah ekranda göstereceğiz” diyor.'],
      [N, 'Kopyaları birlikte sayıyorsunuz. Masada üç, Tolga’nın masasında bir. Dört tane, tam. Hepsini kâğıt öğütücüye veriyorsunuz.'],
      [N, 'Saat on buçuk. Ofiste yalnızca yazıcının bekleme ışığı yanıyor. Kaan bilgisayarını kapatıp ceketini alıyor. Defne çoktan çıktı. Merdivenin başında Kaan duruyor.'],
      ['kaan', 'İskeleye kadar yürüyorum. Geliyor musun?'],
      [N, 'Telefonun titriyor. Arda: “kafeyi kapatıyorum. ışığın yanıyordu. iyi misin”']],
      sure: 10,
      ipucu: 'Gece yarısına az kalmış. Kiminle yürüdüğün yarın sabah da konuşulacak.',
      choices: [
        { t: 'Kaan’la iskeleye yürü.', to: 'b8', set: 'gece_kaan', guven: { kaan: +1 } },
        { t: 'Aşağı in, Arda’yla kafenin önünde otur.', to: 'b8', set: 'gece_arda', guven: { arda: +1 } },
        { t: '“Eve gidiyorum.” Bir şey deme.', to: 'b8', set: 'gece_ev', varsayilan: true }] },

    b8: { set: 'iskele', mood: 'gece', son: true, lines: [
      [N, 'Karaköy iskelesinde son vapuru bekleyen üç kişi var. Kaan elleri cebinde, sana bakmadan konuşuyor.', 'gece_kaan'],
      ['kaan', 'Çocukken reklamlar bitince ağlardım. Annem film kesildi diye ağladığımı sanırdı.', 'gece_kaan'],
      [N, 'Arda kafenin kepengini yarıya kadar indirmiş, önünde iki tabure. Bir şey sormuyor; elinde iki bardak çay, birini sana uzatıyor.', 'gece_arda'],
      [N, 'Tramvayda camdan Haliç’e bakıyorsun. Feride Hanım’ın bardağı cebinde, ceketinin kumaşından ısınmış.', 'gece_ev'],
      ['kaan', 'Sonra büyüdüm, reklamı ben yazmaya başladım. Artık kimse yarıda kesemiyor. Ya da öyle sanıyorum.', 'gece_kaan'],
      [N, 'Kadıköy vapuru yanaşınca Kaan bir adım geri çekiliyor. “Yarın dokuzda” diyor ve arkasından gelen Beşiktaş vapuruna biniyor.', 'gece_kaan'],
      ['arda', 'Işığın yanıyordu. Eskiden de sınavdan önce böyle yanardı. Sonra sabah ilk sen çıkardın sınavdan.', 'gece_arda'],
      [N, 'Bir süre ikiniz de konuşmuyorsunuz. Galata Köprüsü’nün ışıkları suda kırılıyor. Arda kalemini kulağının arkasından alıp bardağının kenarına küçük bir tilki çiziyor.', 'gece_arda'],
      [N, 'Eve vardığında annen uyumuş, mutfakta senin için bir tabak bırakmış. Tabağın üstünde sarı bir not: “Isıt. Soğuk yeme.”', 'gece_ev'],
      [N, 'Gece on ikiyi on iki geçe telefonun titriyor. Selma Hanım’dan, herkese giden bir e-posta.'],
      [N, '“Feride Hanım bu akşam Parlak Reklam’dan bir sunum almış. Bizim fikrimiz. Sabah dokuzda herkes Demlik’te.”']],
      gelecek: 'Gelecek bölümde: Parlak’ın sunumunun yedinci sayfasında aynı hata var. Biri bu ofisten kâğıt çıkardı ve Kaan’ın listesinde senin adın da var.' }
  }
};
