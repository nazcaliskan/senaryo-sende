import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Bölüm 4: "Eski Patronla Vapur" (2026-12 yeniden yazım). Kanon ve karar omurgası: docs/MASLAK_KANON.md
// Mekânlar: iskele (Beşiktaş, Kadıköy), vapur, apartman, ev.
// Okunan: k1_dosya_mail, mail_ima, k3_ilan_paylas, deniz_bilir / yalan_inat, kumbara_gizli, k2_kumbara_*, cevdet_bilir, k3_anne_*, firat_evet.
// Büyük kararlar: k4_kayit_ac / k4_kayit_yok · k4_dugun_ayni / k4_dugun_ertele / k4_dugun_kucuk
// Öteki bayraklar: hakan_dusun / hakan_ret / hakan_pazar, g4_iki_telefon, itiraf4 / koruma_bahane (+deniz_bilir; bu bölümden sonra Deniz her yolda biliyor).
// Mini oyunlar: g4ara (ara), d3 (süreli). Görev m4_vapur.

export const cast = {};

export const bolum4 = {
  start: 'g4soguk',
  onceki: [
    ['Netra’nın ilanını herkesin önünde paylaştın.', 'k3_ilan_paylas'],
    ['İlanın ekran görüntüsünü kimseye göstermeden sakladın.', 'k3_ilan_sakla'],
    ['Deniz’i Kristal Kule’nin önünde bir kez daha kandırdın.', 'yalan_inat'],
    ['Annene işten çıkarıldığını söyledin.', 'k3_anne_soyle'],
    ['Annene hiçbir şey söylemedin. Çarşamba geliyor.', 'k3_anne_sakla'],
    ['Gece yarısı Hakan Bey aradı: cumartesi, Beşiktaş vapuru.']],
  gorevler: [
    { id: 'm4_vapur', ad: 'Vapurdan eli boş inme', alt: 'Hakan Bey bir şey teklif edecek. Ne teklif ettiğini sonra kanıtlayabilmen lazım.',
      adimlar: [{ id: 'kayit', ad: 'Konuşmayı kaydet' }, { id: 'mont', ad: 'Hakan Bey’in montuna bak' }, { id: 'deniz', ad: 'Deniz’e anlat' }], gerek: 2,
      odul: { not: 'Vapurdan elin dolu indin.' } }],
  nodes: {
    g4soguk: { set: 'vapur', soguk: true, lines: [
      [N, 'Vapur Kız Kulesi’nin önünden geçerken martılar simit kırıntılarının peşinde çığlık atıyor.'],
      [N, 'Karşındaki adam çayını karıştırıyor, kaşığı bardağa hiç değdirmeden. Sonra sesini yükseltmeden konuşuyor.'],
      [N, '“Büyütürsen,” diyor Hakan Bey, “ben de büyütürüm.”']],
      next: 'd0' },

    d0: { set: 'iskele', bolum: 'Bölüm 4 · Eski Patronla Vapur', soru: 'Kaydı açıyor musun?', lines: [
      [N, 'Cumartesi, saat onu beş geçiyor. Beşiktaş iskelesinde Hakan Bey turnikelerin yanında bekliyor. Kot pantolon giymiş, elinde iki susamlı simit.'],
      [N, 'Seni ilk kez takım elbisesiz görüyor; sen de onu. Hafta içi gümüş saçlarının jöleyle tuttuğu şekil bugün yok.'],
      [N, 'Nermin Hanım telefonda konuşma demişti. Yüz yüze konuşmayı yasaklamamıştı, ama bundan da hoşlanmayacağı belli.'],
      [N, 'Cebindeki telefonun ses kaydı uygulaması bir dokunuş uzakta. Hakan Bey seni gördü, gülümseyerek el sallıyor.'],
      [N, 'Kendi katıldığın bir konuşmayı kaydetmek yasak değil. Ama mahkemede tartışılır; Hakan Bey öğrenirse de bir daha seninle yüz yüze konuşmaz.']],
      ipucu: 'Söylenen söz uçar. Kaydedilen söz kalır, ama seni de bağlar.',
      choices: [
        { t: 'Kaydı başlat, telefonu iç cebine koy.', to: 'd1', set: 'k4_kayit_ac', adim: 'm4_vapur.kayit',
          buyuk: 'Hakan Bey’in her kelimesi artık telefonunda.' },
        { t: 'Kaydetme. Bu konuşma ikinizin arasında kalsın.', to: 'd1', set: 'k4_kayit_yok',
          buyuk: 'Hakan Bey’in sözleri yalnızca senin hafızanda.' }] },

    d1: { set: 'vapur', on: ['hakan'], soru: 'Hakan Bey’e nasıl konuşuyorsun?', lines: [
      [N, 'Vapurun alt salonunda, cam kenarında oturuyorsunuz. Hakan Bey simitlerden birini sana uzatıyor, kendi simidinin susamlarını parmağıyla topluyor.'],
      ['hakan', 'Ben Moda’da otururum. Kızım on yedi yaşında, Hollanda’da üniversite istiyor. Biliyor musun yıllığı ne kadar? Sorma.'],
      ['hakan', 'Avukat meselesine gelince... Kimseden duymadım, merak etme. Herkes ilk hafta avukata gider. Ben de gitmiştim, yirmi yıl önce.'],
      [N, 'Demek blöftü. Kimse sana söylememiş, sadece tahmin etmiş.'],
      ['hakan', 'Eylülde bana bir mail atmıştın, hatırladım sonra. Cevap yazamadım, kusura bakma. Yoğundu.', 'mail_ima'],
      [N, 'Vapur Üsküdar’a doğru dönerken Hakan Bey çayını yudumluyor ve sana bakıyor. Senin söze girmeni bekliyor.']],
      ipucu: 'Hakan Bey konuşmayı sever. Ne kadar dinlersen o kadar çok şey söyler.',
      choices: [
        { t: '“Hakan Bey, neden ben? Dürüstçe söyleyin.”', to: 'd1p', set: 'hakan_direkt' },
        { t: 'Bir şey deme. Çayını iç, dinle.', to: 'd1p', set: 'dinle' }] },

    d1p: { set: 'vapur', on: ['hakan'], soru: 'Peçeteyi alıyor musun?', lines: [
      ['hakan', 'Dürüstçe mi? Dürüstçe söylersem, listede bir isim lazımdı. Seninki uygundu.', 'hakan_direkt'],
      ['hakan', 'Ekimde arabayı değiştirdim, gördün mü? Prim ayıydı. Ekip uçtu bu çeyrek. Sayende de biraz, raporların sağ olsun.', 'dinle'],
      [N, 'Sıraların arasında on yaşlarında bir kız dolaşıyor, elinde bir deste paket peçete. Hakan Bey onu çağırıp iki paket alıyor, bozuk para istemiyor.'],
      [N, 'Paketlerden birini açıp sana uzatıyor.'],
      ['hakan', 'Al. Martılar simidi kaparken üstüne başına bir şey olur, lazım olur.'],
      [N, 'Boğaziçi odasındaki peçete kutusu geliyor aklına. Burcu Hanım onu masada sana doğru itmişti.']],
      ipucu: 'Bir paket peçete. Hakan Bey bunun ne demek olduğunu bilmiyor; sen biliyorsun.',
      choices: [
        { t: '“Sağ olun, lazım değil.” Paketi masaya geri bırak.', to: 'g4ara', set: 'pecete_ret' },
        { t: 'Paketi al, cebine koy.', to: 'g4ara', set: 'pecete_al' }] },

    g4ara: { set: 'vapur', lines: [
      [N, 'Hakan Bey omuz silkip paketi kendi cebine koyuyor.', 'pecete_ret'],
      [N, 'Hakan Bey bardağını kaldırıp büfeyi gösteriyor. “İki çay daha alayım,” diyor ve kalkıyor. Montunu sıranın üstünde bırakıyor.'],
      [N, 'Büfede kuyruk var. En az iki dakikan var.']],
      ipucu: 'Mont ceplidir. Ama herkes baktığını görmesin.',
      oyun: { tur: 'ara', soru: 'Hakan Bey büfedeyken çevrene bak.', gerek: 2, hak: 4, noktalar: [
        { yer: 'sol_sira', ad: 'Hakan Bey’in montu', t: 'Montun iç cebinde ikinci bir telefon var: eski, ucuz, kapağı çizik. Hakan Bey’in elindeki akıllı telefondan başka.' },
        { yer: 'koridor', ad: 'Kırmızı halı', t: 'Montun cebinden düşmüş bir otopark fişi halıda duruyor: Kristal Kule, perşembe 23.12. Avukattan haberim yok dediği gece ofisteymiş.' },
        { yer: 'saat', ad: 'Duvar saati', bos: true, t: 'Saat on yirmiyi gösteriyor. Vapurun saati de en az beş dakika geri.' },
        { yer: 'sag_sira', ad: 'Sağdaki sıra', bos: true, t: 'Sağdaki sırada biri gazetesini unutmuş. Bulmacası yarım.' },
        { yer: 'can', ad: 'Can simidi', bos: true, t: 'Can simidinin üstünde “Şehir Hatları” yazıyor. Kimse bugüne kadar onu çözmemiş.' }] },
      choices: [
        { t: 'İkinci telefonu ve fişi gördün.', to: 'd2', sonuc: 'tamam', set: 'g4_iki_telefon', adim: 'm4_vapur.mont' },
        { t: 'Hakan Bey çaylarla döndü.', to: 'd2', set: 'g4_yakalandi' }] },

    d2: { set: 'vapur', on: ['hakan'], lines: [
      [N, 'Hakan Bey iki çayla dönüyor ve montunu kaldırıp yanına alıyor. Yüzünde hiçbir şey yok.'],
      [N, 'Hakan Bey iki çayla dönüyor ve seni montunun yanında görüyor. Bir saniye bakıyor, sonra gülümsüyor: “Üşüdün mü? Ver, kaldırayım.”', 'g4_yakalandi'],
      ['hakan', 'Bak, sana bir teklifim var. Üç maaş. İkiden üçe çıkarırım, Burcu’ya söylerim. Ayrıca Fırat’ın genel müdürü Orhan benim arkadaşım. Bir telefonla seni işe aldırırım.'],
      ['hakan', 'Karşılığında ikaleyi imzalarsın. Bir de şu iptal hikâyesini unutursun.'],
      [N, 'Simidinden bir parça koparıp martılara atıyor. Gözü martılarda, sesi sende.'],
      ['hakan', 'IT’ye bir baktırdım. Kişisel mailine ne gönderdiğini biliyorum. Kod yirmi dokuz diye bir şey var, duydun mu? Hiçbir hakkın kalmadan çıkarsın.', 'k1_dosya_mail'],
      ['hakan', 'O paylaşım da hâlâ duruyor, gördüm. Hollanda da görmüş.', 'k3_ilan_paylas'],
      [N, 'Sonra çayını masaya bırakıp sesini alçaltıyor.'],
      ['hakan', 'Bu iptal hikâyesini büyütmezsen referansın benden. Büyütürsen ben de büyütürüm.']],
      route: [['k4_kayit_ac', 'd2k'], ['', 'd2b']] },

    d2k: { set: 'vapur', delil: 'kayit', lines: [
      [N, 'İç cebindeki telefon hâlâ kayıtta. Ekranına bakmadan bile süresini tahmin ediyorsun: yirmi dört dakika, belki biraz daha.']],
      next: 'd2b' },

    d2b: { set: 'vapur', on: ['hakan'], soru: 'Hakan Bey’e ne diyorsun?', lines: [
      [N, 'Tam o sırada Hakan Bey’in telefonu çalıyor. Ekrana bakınca yüzü değişiyor; sesi bir anda incelip yumuşuyor.'],
      ['hakan', 'Canım? Evet, vapurdayım. Hayır, unutmadım. Başvuru ücretini bu akşam yatırırım, söz.'],
      [N, 'Telefonu kapatınca bir süre denize bakıyor. Gözlerinin altı sabah ışığında morumsu görünüyor.'],
      ['hakan', 'Kızım. Amsterdam’da bir okul istiyor, başvurusu bu hafta. Bilirsin, iyi baba olmak pahalı iş.'],
      [N, 'Altı yıldır Hakan Bey’in bir kızı olduğunu biliyordun. Adını ilk kez merak ediyorsun.']],
      ipucu: 'Hakan Bey bir an insan oldu. Bunu kullanabilir ya da ona bırakabilirsin.',
      choices: [
        { t: '“Kızınız şanslı.”', to: 'd3', set: 'hakan_kiz_iyi' },
        { t: '“Benim de bir düğünüm var. O da pahalı.”', to: 'd3', set: 'hakan_kiz_sert' }] },

    d3: { set: 'vapur', on: ['hakan'], sure: 10, soru: 'Ne cevap veriyorsun?', lines: [
      [N, 'Hakan Bey hafifçe gülümsüyor. “Şanslı mı bilmem. Babası her ay prim tablosuna bakıyor,” diyor.', 'hakan_kiz_iyi'],
      [N, 'Hakan Bey’in yüzü bir anda eski hâline dönüyor. “İşte o yüzden teklifimi düşün,” diyor.', 'hakan_kiz_sert'],
      [N, 'Vapur Kadıköy’e yaklaşıyor. Hakan Bey ayağa kalkıp montunu giyiyor; cevabını iskeleye çıkmadan istiyor.'],
      ['hakan', 'Hemen söylemen gerekmiyor. Ama çok da bekleme. Bu teklifler bayat ekmek gibidir.']],
      ipucu: 'Bir cevap vermesen de Hakan Bey bir cevap duyacak.',
      choices: [
        { t: '“Hayır, Hakan Bey.”', to: 'd4', set: 'hakan_ret' },
        { t: '“Dört maaş olursa konuşuruz.”', to: 'd4', set: 'hakan_pazar' },
        { t: '“Düşüneceğim.”', to: 'd4', set: 'hakan_dusun', varsayilan: true }] },

    d4: { set: 'iskele', on: ['hakan'], lines: [
      ['hakan', 'Hayır mı? Peki. Ben de düşünürüm o zaman.', 'hakan_ret'],
      ['hakan', 'Dört. Gözün büyük. Ama gözü büyük olanı severim.', 'hakan_pazar'],
      ['hakan', 'Düşün tabii. Düşünmek güzel şey.', 'hakan_dusun'],
      [N, 'Kadıköy iskelesinde ayrılıyorsunuz. Hakan Bey dönüş vapurunun kuyruğuna giriyor, Moda’ya yürümüyor.'],
      [N, 'Kaydı durduruyorsun. Yirmi dört dakika on yedi saniye. Dosyaya “Vapur” diye ad veriyorsun.', 'k4_kayit_ac']],
      next: 'd4n' },

    d4n: { set: 'iskele', on: ['nermin'], soru: 'Nermin Hanım’a vapuru anlatıyor musun?', lines: [
      [N, 'Rıhtımdan Moda’ya doğru yürürken telefonun çalıyor. Nermin Hanım, cumartesi sabahı.'],
      ['nermin', 'Arabulucu başvurusu için birkaç evrak lazım. Bir de şunu soracağım: geçen gece eski patronunuz aradı mı sizi?'],
      [N, 'Nermin Hanım’a “telefonda konuşmayın” sözünü verdin. Vapurda konuşmak telefonda konuşmak sayılır mı, bilmiyorsun.'],
      ['nermin', 'Sustuğunuza göre aradı. Ne konuştunuz?']],
      ipucu: 'Avukatına yalan söylemek, ona bir gün masada sürpriz yaşatmak demek.',
      choices: [
        { t: 'Her şeyi anlat: vapur, teklif, o cümle.', to: 'd4m', set: 'nermin_vapur' },
        { t: '“Konuşmadık Nermin Hanım. Bir kahve içtik, o kadar.”', to: 'd4m', set: 'nermin_vapur_yok' }] },

    d4m: { set: 'iskele', lines: [
      [N, 'Nermin Hanım sözünü kesmeden dinliyor. Sonunda “Büyütürsen ben de büyütürüm,” cümlesini iki kez tekrarlatıyor ve yazıyor.', 'nermin_vapur'],
      [N, '“Bir daha gitmeden beni arayın,” diyor. “Gitmeyin demiyorum. Arayın diyorum.”', 'nermin_vapur'],
      [N, 'Nermin Hanım bir süre susuyor. “Peki,” diyor. Sesinden sana inanmadığı belli, ama üstelemiyor.', 'nermin_vapur_yok'],
      [N, 'Telefonu kapatıyorsun. Moda’nın arka sokaklarında bir yerde Hakan Bey’in evi var; sen dönüp iskelenin yolunu tutuyorsun.']],
      route: [['deniz_bilir', 'd4a'], ['', 'd4y']] },

    d4a: { set: 'iskele', on: ['deniz'], soru: 'Deniz’e anlatıyor musun?', lines: [
      [N, 'Deniz iskelenin önünde bekliyor; bir elinde iki kahve, öbüründe bir şemsiye. Gökyüzü kapalı ama yağmur yok.'],
      ['deniz', 'Ne dedi? Her şeyi anlat. Bir şey atlarsan anlarım, biliyorsun.'],
      [N, 'Teklifi, Fırat’ı, o son cümleyi düşünüyorsun. Deniz bunları duyarsa haziranı da düşünecek.']],
      ipucu: 'Deniz bilmezse daha rahat uyur. Bilirse yanında uyanık durur.',
      choices: [
        { t: 'Her şeyi anlat, son cümle dahil.', to: 'd5', set: 'hakan_anlat', guven: { deniz: +1 }, adim: 'm4_vapur.deniz' },
        { t: '“Para teklif etti. Gerisi önemli değil.”', to: 'd5', set: 'hakan_gizle', guven: { deniz: -1 } }] },

    d4y: { set: 'ev', on: ['deniz'], soru: 'Deniz’e ne diyorsun?', lines: [
      [N, 'Eve girdiğinde Deniz salonda ayakta duruyor. Elinde telefonu, yüzü bembeyaz.'],
      ['deniz', 'Sabah Netra’yı aradım. Salonun sözleşmesinin bir kopyasını sana yollayacaktım. Santraldeki kız dedi ki: “O kişi artık burada çalışmıyor.”'],
      ['deniz', 'Pazartesiden beri, değil mi? Takım elbise, toplantı, perşembe... Hepsi yalan.'],
      [N, 'Kumbara da Deniz’in açık duran telefonunda: elli bin lira. Yüz on binden elli bine.', 'kumbara_gizli'],
      ['deniz', 'Bunu bir yabancıdan öğrendim. Santraldeki bir kızdan.']],
      ipucu: 'Deniz bunu başkasından öğrendi. Bundan sonra söyleyeceğin her şey bu yalanın üstüne oturacak.',
      choices: [
        { t: '“Haklısın. Özür dilerim.” Her şeyi baştan anlat, vapuru da.', to: 'd5', set: ['itiraf4', 'deniz_bilir'], adim: 'm4_vapur.deniz' },
        { t: '“Seni korumak istedim. Düğün telaşın vardı.”', to: 'd5', set: ['koruma_bahane', 'deniz_bilir'], guven: { deniz: -1 } }] },

    d5: { set: 'apartman', on: ['cevdet'], soru: 'Cevdet Bey’e ne diyorsun?', lines: [
      [N, 'Deniz hiçbir şey demeden yatak odasına geçip kapıyı kapatıyor. Sen merdivene çıkıp bir sigara içecekmiş gibi duruyorsun; sigara içmiyorsun.', 'koruma_bahane'],
      [N, 'Deniz bir süre susuyor, sonra senin kahveni ısıtmaya gidiyor. Bu onun “dinliyorum” deme şekli.', 'itiraf4'],
      [N, 'Akşamüstü merdivende Cevdet Bey’le karşılaşıyorsun. Elinde bir metre var.'],
      ['cevdet', 'Murat’ın düğünü nisana alındı. Mayısta bu daireye taşınmak istiyorlar. Kontratın haziranda bitiyor ya, ondan söylüyorum.'],
      ['cevdet', 'Bu ay kirayı on beşinde versen de olur. Haberim var.', 'cevdet_bilir'],
      [N, 'Haziran. Düğün de haziranda. Aynı ayda hem ev hem iş hem düğün.']],
      ipucu: 'Evden çıkmak bir yük, kalmak için yalvarmak başka bir yük.',
      choices: [
        { t: '“Anladım Cevdet Bey. Haziranda çıkarız.”', to: 'd6', set: 'kira_cikis' },
        { t: '“Biraz zaman tanıyın. Bir ay sonra konuşalım.”', to: 'd6', set: 'kira_erte' }] },

    d6: { set: 'ev', on: ['deniz'], soru: 'Düğün ne olacak?', lines: [
      [N, 'Gece mutfakta oturuyorsunuz. Masada salonun sözleşmesi, yanında kumbaranın son durumu.'],
      ['deniz', 'Annem kırk bin koydu. Haberin olsun, bunu teyzeme de söylemiş. Artık bütün Ataşehir biliyor.'],
      ['deniz', 'Salona kalan yüz yirmi bin lira. Kıdemin yatarsa çıkar. Yatmazsa çıkmaz. Ben de bilmiyorum ne yapacağımızı.'],
      [N, 'Kumbarada elli bin var. Kartın borcu kapalı ama birikim de gitti.', 'k2_kumbara_bozdur'],
      [N, 'Kumbarada yüz on bin var. Kartın borcu ise her gün faiz yiyor.', 'k2_kumbara_dokunma'],
      ['deniz', 'Ertelersek salon kaporanın yarısını yakar. Küçültürsek avizeden vazgeçeriz. Aynen devam edersek... Sen karar ver. Ben yoruldum.']],
      ipucu: 'Bu kararın sonucu haziranda değil, kasımda görünecek.',
      choices: [
        { t: '“Hiçbir şey değişmiyor. On dört Haziran, avizeli salon.”', set: 'k4_dugun_ayni', guven: { deniz: +1 },
          buyuk: 'Düğün tarihi değişmedi. On dört Haziran, avizeli salon.', to: 'd6s' },
        { t: '“Erteleyelim. Önce bu iş bitsin.”', to: 'd6s', set: 'k4_dugun_ertele', guven: { deniz: -1 },
          buyuk: 'Düğünü erteledin. Deniz’in avizesi bekleyecek.' },
        { t: '“Küçültelim. Avize yok, ama tarih aynı.”', to: 'd6s', set: 'k4_dugun_kucuk',
          buyuk: 'Düğün küçülüyor ama tarih aynı. Avizeden vazgeçtiniz.' }] },

    d6s: { set: 'sokak', on: ['deniz'], soru: 'Salonun müdürüne ne diyorsun?', lines: [
      [N, 'Pazar öğlen Deniz’le Ataşehir’deki salona gidiyorsunuz. Avize tavanda, kapalı; gündüz ışığında sıradan bir cam yığını gibi duruyor.'],
      [N, 'Salonun müdürü takım elbiseli, sürekli gülümseyen bir adam. “İkinci taksit ocakta,” diyor. “Altmış bin. Kaporadan sonra hep ikinci taksitte sorun çıkar.”', 'k4_dugun_ayni'],
      [N, 'Müdür sözleşmeyi masaya koyuyor. “Ertelemede kaporanın yarısı yanar,” diyor. “Otuz bin. Ama nisan sonuna bir boşluğum var, isterseniz.”', 'k4_dugun_ertele'],
      [N, 'Müdür arka salonu gösteriyor. “Küçük salonda avize yok ama aynı gün boş,” diyor. “Fark iade edilmez, sonraki ödemelerden düşülür.”', 'k4_dugun_kucuk'],
      [N, 'Deniz bir tavana bakıyor, bir sana. Pazarlığı sana bırakıyor; bunu hiç yapmazdı.']],
      ipucu: 'Pazarlık bir kâğıt üstünde biter. Ama Deniz kimin pazarlık ettiğini hatırlar.',
      choices: [
        { t: '“Bu şartlarla olmaz. Kıdemim yatınca konuşalım, yazılı olarak.”', to: 'd7', set: 'salon_pazarlik' },
        { t: 'İmzala. Deniz’in yüzü gülsün.', to: 'd7', set: 'salon_imza', guven: { deniz: +1 } }] },

    d7: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Müdürün gülümsemesi bir an kayboluyor, sonra “Tabii,” diyor. Deniz dönüş yolunda “Sen eskiden pazarlık yapamazdın,” diyor.', 'salon_pazarlik'],
      [N, 'Deniz imzanın mürekkebini parmağıyla kurutuyor. Arabada bütün yol avizeyi anlatıyor.', 'salon_imza'],
      [N, 'Gece Deniz uzanıp elini tutuyor. “Tamam,” diyor. “O zaman bütün gücümüzle.”', 'k4_dugun_ayni'],
      [N, 'Gece Deniz telefonunda nisan sonunun takvimine bakıyor. “Yağmur yağar o zaman,” diyor, kendi kendine.', 'k4_dugun_ertele'],
      [N, 'Gece Deniz telefonundaki avize fotoğrafına bakıyor, sonra siliyor. “Tarih aynı ya,” diyor. “O yeter.”', 'k4_dugun_kucuk'],
      [N, 'Ece Hanım’dan mesaj geliyor: Fırat Ödeme’deki görüşme çarşamba saat onda. Pınar Hanım ve operasyon direktörü Selim Bey seni bekleyecek.'],
      [N, 'Annen de yazmış: “Çarşamba sabah oradayım kuzum. Tarhana, biber salçası ve babanın bir notu geliyor.”', 'k3_anne_soyle'],
      [N, 'Annen de yazmış: “Çarşamba Çapa’dayım, teyzen de geliyor. Akşam size uğrarız. Sürpriz yapacaktım ama dayanamadım.”', 'k3_anne_sakla'],
      [N, 'Gece yarısı kayıtlı olmayan bir numaradan tek satırlık bir mesaj düşüyor: “Cumartesi güzeldi. Düşün. H.”'],
      [N, 'Vapurdaki o çizik kapaklı telefon geliyor aklına.', 'g4_iki_telefon']],
      son: true, gelecek: 'Çarşamba sabah onda Fırat Ödeme’de mülakatın var. Annen de aynı sabah kapında olacak.' }
  }
};
