import { N } from '../_ortak.js';

// Annem Hâlâ KPSS Diyor · Bölüm 5: "Turnikedeki Saat"
// Kanon ve karar omurgası: docs/ILKMAAS_KANON.md.
// Büyük kararlar (sonraki bölümler okur):
//   k5_nurten_gizli / k5_nurten_selma     Nurten Abla'nın puantaj dosyası: gizli tutmak ya da Selma Hanım'a götürmek
//   k5_kaan_sir_tut / k5_kaan_sir_soyle   Kaan'ın Cem Parlak teklifini saklamak ya da Selma Hanım'a söyletmek
// Önceki bölümlerden okunanlar: k4_kayit_selma / k4_kayit_bizde, k4_arda_ac / k4_arda_dokunma, k3_telefon_verme, k1_anne_dogru.
// Delil: turnike (t4).
// Mini oyunlar: g5kanit Nurten Abla'ya göster (kanıt) · t6 süreli karar.
// Genişletme (2026-12): t5t "Kavanoz geleneği" (g5_tatli_al / _sor -> t5d) · t6k komşu Saniye Teyze'nin KPSS sorusu
//   (g5_komsu_hayir / _bakariz -> t8) · t3c bankamatik kartı yutuyor (g5_atm_vur / _banka -> t5b).

export const cast = {};

export const bolum5 = {
  start: 'g5soguk',
  onceki: [
    ['Yazıcı kaydını Selma Hanım’a götürdün. Misafir girişi kapatıldı.', 'k4_kayit_selma'],
    ['Yazıcı kaydı Kaan’ın cebinde, ikinizin arasında kaldı.', 'k4_kayit_bizde'],
    ['Arda’dan Parlak’ın kilitli klasörünü açmasını istedin.', 'k4_arda_ac'],
    ['Arda’yı Parlak’ın klasöründen uzak tuttun.', 'k4_arda_dokunma'],
    ['Kavanozdan Kaan’ın Cem Parlak’la bir fotoğrafı çıktı. Selma Hanım: “Kaan. Odama.”']],
  gorevler: [
    { id: 'i5_maas', ad: 'İlk maaş', alt: 'Kaan dosyada kalacak mı, sızıntı kimde? Bu hafta ilk maaşın da yatıyor.',
      adimlar: [{ id: 'nurten', ad: 'Nurten Abla’ya bir kanıt göster' }, { id: 'turnike', ad: 'Turnike saatlerini gör' }, { id: 'kaan', ad: 'Kaan’ın sırrını öğren' }, { id: 'baba', ad: 'Babanın zarfını aç' }], gerek: 3,
      odul: { guven: { anne: +1 }, not: 'İlk maaşın yattı. Annen bunu bütün apartmana duyurdu.' } }],
  nodes: {
    g5soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Gece yarısını on dört geçiyor. Telefon çalıyor; ekranda “Nurten Abla” yazıyor.'],
      [N, 'Sesi titriyor: “Çekmecemin anahtarı yeleğimde değil. Mavi dosya da yok.”'],
      [N, 'Arkada bir televizyon açık, bir çaydanlık ıslık çalıyor. Nurten Abla bir kez daha söylüyor: “Yok.”']],
      next: 't0' },

    t0: { set: 'ofis', bolum: 'Bölüm 5 · Turnikedeki Saat', on: ['kaan', 'selma', 'tolga'], lines: [
      [N, 'Salı, öğleden önce. Kaan Selma Hanım’ın odasında. Kapı kapalı. Kırk iki dakikadır kimse bir şey yazmıyor; herkes yazıyormuş gibi yapıyor.'],
      [N, 'Kapı açılıyor. Kaan çıkıyor, yüzünden bir şey okunmuyor. Masasına oturup çekmecesinden siyah bir kalem çıkarıyor. Kırmızı kalem hâlâ ortada yok.'],
      [N, 'Arkasından Selma Hanım çıkıyor ve herkese duyulacak kadar yüksek sesle konuşuyor.'],
      ['selma', 'Kaan dosyada kalıyor. Bundan sonra Yalınkat’la ilgili her toplantıya ben de gireceğim. Kavanoz imzasız suçlama atmak için değil.'],
      [N, 'Selma Hanım yazıcı kaydını zaten biliyordu. Bu yüzden Kaan’ın kırk iki dakikası kovulmaya değil, konuşmaya yetti.', 'k4_kayit_selma'],
      [N, 'Kaan’ın cebindeki katlanmış kâğıt hâlâ orada. Selma Hanım’a göstermiş mi, göstermemiş mi, bilmiyorsun.', 'k4_kayit_bizde'],
      [N, 'Tolga masasından kalkıp Kaan’ın omzuna bir el koyuyor. “Geçmiş olsun kardeşim” diyor. Kaan omzunu çekmiyor ama başını da kaldırmıyor.']],
      ipucu: 'Kaan bir sınavdan çıktı. Ona ilk ne söylediğin, sonra ne anlatacağını değiştirir.',
      choices: [
        { t: 'Masasına bir kahve bırak. Bir şey deme.', to: 't0b', set: 'kaan_kahve', guven: { kaan: +1 } },
        { t: '“Kalemin nerede Kaan?”', to: 't0b', set: 'kaan_kalem' },
        { t: 'Masana dön. Herkesin gözü üstünüzde.', to: 't0b', set: 'kaan_uzak' }] },

    t0b: { set: 'ofis', on: ['kaan'], lines: [
      [N, 'Kaan kahveye bakıyor. Şekersiz, duble. İçiyor, bir şey demiyor. Sonra kâğıdın köşesine siyah kalemle bir şey yazıp sana uzatıyor: “Perşembe. Eminönü. Sonra.”', 'kaan_kahve'],
      [N, 'Kaan kalemi bir an elinde çeviriyor. “Kargoda” diyor. “Gidip geliyor.” Gülmüyor.', 'kaan_kalem'],
      [N, 'Masana dönüyorsun. Öğleden sonra ekranında bir mesaj beliriyor, Kaan’dan: “Perşembe akşam Eminönü. Konuşmam lazım.”', 'kaan_uzak'],
      [N, 'Saat ikide Demlik’te konsept toplantısı var. Final dört hafta sonra.']],
      next: 't1' },

    t1: { set: 'ofis', on: ['kaan', 'tolga', 'defne', 'selma'], lines: [
      [N, 'Demlik’in kapısında yine hasır sepet var. Selma Hanım masanın başında oturuyor; Kaan ayakta, ekranın yanında.'],
      ['kaan', 'Bundan sonra hiçbir şey basılmıyor. Her şey benim bilgisayarımda, şifreli. Sunum günü ekrandan göstereceğiz.'],
      [N, 'Tolga kahverengi defterini açıyor. “Ben kâğıtsız düşünemem” diyor. Kimse gülmüyor. Defterini kapatıyor.'],
      ['tolga', 'Benim önerim “Çayın Saati.” Beş dakika bir saattir. Bir kum saati koyarız ekrana.'],
      ['defne', 'Benimki daha kısa. “Annenin çayı değil. Senin çayın.” Gençler annelerinin markasını içmek istemiyor.'],
      [N, 'Selma Hanım ikisine de bakmıyor; gözü masanın ortasında, Feride Hanım’ın sana verdiği bardakta. Sabah oraya koymuştun.'],
      ['selma', 'Sen ne diyorsun? Fikir senden çıkmıştı.', 'k2_kredi_ben'],
      ['selma', 'Sen ne diyorsun? Fikir ikinizden çıkmıştı.', 'k2_kredi_defne'],
      ['selma', 'Sen ne diyorsun? Bu masada en az konuşan sensin.', 'k2_kredi_ekip']],
      ipucu: 'Fikrin yönü değişebilir. Kimin önerisini tuttuğun, bu masada kimin yanında durduğunu da gösterir.',
      choices: [
        { t: '“Demini bekle kalsın. Bardak da kalsın.”', to: 't1b', set: 'konsept_koru', guven: { kaan: +1 } },
        { t: '“Defne’ninki doğru. Annenin değil, senin çayın.”', to: 't1b', set: 'konsept_defne', guven: { defne: +1 } },
        { t: '“Tolga Abi’nin kum saati iyi. Ekranda bir şey bekleyelim.”', to: 't1b', set: 'konsept_tolga' }] },

    t1b: { set: 'ofis', on: ['kaan', 'tolga', 'defne', 'selma'], lines: [
      [N, 'Kaan başını sallıyor. Selma Hanım bardağı alıp ışığa tutuyor. “Bir bardak” diyor, kendi kendine. Tolga bir an Selma Hanım’a bakıyor.', 'konsept_koru'],
      [N, 'Defne şaşırıyor; senden bunu beklemiyordu. Kaan cümleyi tahtaya yazıyor, altını çiziyor.', 'konsept_defne'],
      [N, 'Tolga gülümsüyor. “Çırak beni tuttu” diyor. Kaan kum saatini kenara yazıyor, “belki” diye.', 'konsept_tolga'],
      ['selma', 'Hepsi bir arada olabilir. Ama finalde tek bir son kare olacak. Onu ben seçeceğim.'],
      [N, 'Toplantıdan çıkarken Tolga seni kolundan tutuyor. “Perşembe akşamı tramvaya kadar yürüyelim mi?” diyor. “Sana bir şey anlatacağım.”'],
      [N, 'Perşembe akşamı için iki davetin var artık. Kaan Eminönü’nde, Tolga tramvayda.']],
      next: 't1c' },

    t1c: { set: 'sokak', on: ['defne'], lines: [
      [N, 'Çarşamba öğlen merdiven boşluğunda Defne’yle oturuyorsunuz. Defne termosundan çay dökerken bir zarf gösteriyor; içinde bir banka dekontu var.'],
      ['defne', 'İlk maaşım dün yattı. Babamın eczanesinin bu ayki kirasını yatırdım. Ona söylemedim, kasanın altına koydum dekontu.'],
      ['defne', 'Akşam aradı. “Yemeğe gel” dedi. Üç aydır demiyordu.'],
      [N, 'Defne bunu anlatırken gülmüyor ama yüzü yumuşamış. Bir basamak aşağıda Brif güneşleniyor.'],
      ['defne', 'Sen ne yapacaksın seninkiyle? Yarın yatacakmış.']],
      ipucu: 'Defne bir şey paylaştı. Senin cevabın aranızdaki termosu biraz daha ortak yapabilir.',
      choices: [
        { t: '“Bilmiyorum. Belki ben de bir kapı açarım.”', to: 't1d', set: 'defne_kapi', guven: { defne: +1 } },
        { t: '“Annem şimdiden planlamıştır. Ben karışmam.”', to: 't1d', set: 'defne_anne' },
        { t: '“Kira değil ama yemeğe ben de gitmek isterdim.”', to: 't1d', set: 'defne_yemek' }] },

    t1d: { set: 'sokak', on: ['defne'], lines: [
      ['defne', 'Kapı iyi. Kapıyı kimin açtığını bilsinler ama.', 'defne_kapi'],
      [N, 'Defne gülüyor. “Benimki de planlamıştı” diyor. “Eczane, araba, düğün. Sırayla.”', 'defne_anne'],
      [N, 'Defne bir an bakıyor, sonra bir yapışkan nota bir şey yazıp sana uzatıyor: “Cumartesi. Moda. Babam köfte yapar.”', 'defne_yemek'],
      [N, 'Yukarıdan Tolga’nın sesi geliyor; biriyle telefonda konuşuyor, “Tamam, tamam, cuma” diyor. Defne’yle birbirinize bakıyorsunuz.'],
      [N, 'Ses kesiliyor. Bir kapı kapanıyor.']],
      next: 't2' },

    t2: { set: 'sokak', mood: 'gece', on: ['tolga'], lines: [
      [N, 'Perşembe akşamı, altı buçuk. Tolga’yla Karaköy’den Eminönü’ne doğru tramvay yolu boyunca yürüyorsunuz. Kaan’la buluşmana bir saat var.'],
      ['tolga', 'On bir yıl önce o plaketi aldım. Ertesi ay Cem Parlak beni aradı. Maaşımı ikiye katladı. Gittim.'],
      ['tolga', 'Bir yıl dayandım. Orada herkes hızlıydı, ben yavaştım. Cem “Hızlı olan kazanır” derdi. Bir gün Selma Hanım aradı, tek kelime dedi: “Dön.”'],
      [N, 'Tolga elindeki simidi ikiye bölüp bir yarısını sana veriyor. Martılar tramvay kablolarına konmuş.'],
      ['tolga', 'Yarı maaşa döndüm. Kimse sormadı neden, ben de anlatmadım. Ta ki bugüne kadar.']],
      ipucu: 'Tolga bir kapı araladı. Hangi soruyu sorduğun, onun sana neyi göstereceğini belirler.',
      choices: [
        { t: '“Neden döndün abi?”', to: 't2b', set: 'tolga_neden' },
        { t: '“Parlak’ta ne öğrendin?”', to: 't2b', set: 'tolga_parlak' },
        { t: '“Kılıfındaki kız kim abi?” Telefonundaki fotoğrafa bak.', to: 't2b', set: 'tolga_elif' }] },

    t2b: { set: 'sokak', mood: 'gece', on: ['tolga'], lines: [
      ['tolga', 'Çünkü orada bir şey yaptım. Bir fikir götürdüm. Benim değildi. Bir yerden. Sonra her sabah aynaya bakamaz oldum.', 'tolga_neden'],
      [N, 'Tolga bunu söyleyip hemen gülüyor, sanki bir fıkranın sonunu getirmiş gibi. “Hepimiz bir şey götürmüşüzdür” diyor.', 'tolga_neden'],
      ['tolga', 'Herkesin bir fiyatı olduğunu. Cem bunu bilir. Seninkini de bulur, dikkat et.', 'tolga_parlak'],
      ['tolga', 'Elif. Yeğenim dedim ya. Milano’da tasarım okuyor, ikinci sınıf. Okul pahalı.', 'tolga_elif'],
      [N, 'Tolga telefonu cebine koyarken fotoğrafa bir saniye daha bakıyor. Yeğenine bakan bir amca gibi değil.', 'tolga_elif'],
      [N, 'Tramvay durağına geliyorsunuz. Tolga kalkan tramvaya koşuyor, kapıdan el sallıyor. Kupası çantasının ağzından görünüyor.'],
      [N, 'Telefonun titriyor. Bankadan bir mesaj: “Hesabınıza 28.450 TL maaş yatırılmıştır.”']],
      next: 't3' },

    t3: { set: 'sokak', mood: 'gece', lines: [
      [N, 'İlk maaşın. Durakta ekrana bakarken elin titriyor. Bordroda küçük harflerle bir satır var: “Deneme süresi: 1/3.”'],
      [N, 'Annen sabah sormuştu: “Yattı mı?” Baban bir şey sormadı ama sabah ayakkabılarını boyadı, sen fark ettin.'],
      [N, 'Bu para kimin için?']],
      ipucu: 'İlk maaşın ilk durağı, evde nasıl karşılanacağını değiştirir.',
      choices: [
        { t: 'Annene mesaj at: “Yarın kirayı ben yatırıyorum.”', to: 't3b', set: 'maas_anne', guven: { anne: +1 } },
        { t: 'Kırtasiyeye gir. Babana bir çizim defteri ve iyi bir kalem al.', to: 't3b', set: 'maas_baba' },
        { t: 'Hiçbir şey yapma. Bu para dursun.', to: 't3b', set: 'maas_biriktir' }] },

    t3b: { set: 'sokak', mood: 'gece', lines: [
      [N, 'Annen bir dakika içinde cevap yazıyor: “Delirdin mi? Kendine bir ayakkabı al.” Arkasından bir mesaj daha: “Ama sağ ol.”', 'maas_anne'],
      [N, 'Kırtasiyedeki adam deri kaplı defteri sarıp kalemin kutusunu üstüne koyuyor. Paket küçük ama çantanda yer kaplıyor.', 'maas_baba'],
      [N, 'Telefonu cebine koyuyorsun. İlk maaşın ilk gecesi hiçbir şey almadın; garip bir şekilde bu da bir şey gibi geliyor.', 'maas_biriktir'],
      [N, 'Eminönü’nde Kaan seni bekliyor.']],
      next: 't3c' },

    // Ek sahne (komplikasyon, komik): bankamatik kartı yutuyor. Karşılığı t5b'de, Kaan'ın yanında.
    t3c: { set: 'sokak', mood: 'gece', on: [], soru: 'Kartını nasıl kurtaracaksın?', lines: [
      [N, 'Eminönü’ne varmadan bir bankamatiğe uğruyorsun. İlk maaşından ilk kez para çekeceksin. Makine kartını alıyor, düşünüyor, sonra ekrana yazıyor: “Kartınız alıkonulmuştur.”'],
      [N, 'Arkandaki adam iç çekiyor. Yanındaki simitçi tablasını indiriyor. “Bir vuracaksın, yan tarafına” diyor. “Sert değil, sevgiyle. Bütün Karaköy öyle yapar.”'],
      [N, 'Telefonunda bankanın numarası. Aradığında bir kadın sesi söylüyor: “Ortalama bekleme süresi kırk dakikadır. Sizin için önemliyiz.”']],
      ipucu: 'Bir makine, bir simitçinin tavsiyesi ve kırk dakika. Kaan Eminönü’nde bekliyor.',
      choices: [
        { t: 'Simitçiyi dinle: makinenin yanına bir kez vur', to: 't5', set: 'g5_atm_vur' },
        { t: 'Bankayı ara, kırk dakika bekle', to: 't5', set: 'g5_atm_banka' }] },

    t5: { set: 'sokak', mood: 'gece', on: ['kaan'], adim: 'i5_maas.kaan', lines: [
      [N, 'Eminönü, Yeni Cami’nin önü; güvercinler yem satan kadının çevresinde dönüyor. Kaan elinde iki kâğıt bardak çayla martılara bakıyor. Birini sana veriyor; kendisininkini içmiyor.'],
      ['kaan', 'Geçen salı Levent’te Cem Parlak’la yemek yedim. Bana kreatif direktörlük teklif etti. İki kat maaş.'],
      ['kaan', 'Reddettim. Kırmızı kalemim o masada kalmış. Dün kargoyla geri geldi. Üstünde bir not: “Teklif açık. C.” Nurten Abla teslim aldı.'],
      [N, 'Telefonunda gördüğün mesaj buydu. “Teklif hâlâ açık. C.”', 'k3_telefon_verme'],
      ['kaan', 'Selma Hanım bunu bilmiyor. Fotoğrafı gördü, yemeği biliyor, teklifi bilmiyor. Ona kendim söyleyeceğim. Zamanı gelince.'],
      [N, 'Kaan bardağı iki elinin arasında çeviriyor. Bir an sana bakıyor.'],
      ['kaan', 'Ondan önce sen söylersen anlarım. Ama söyleme. Lütfen.']],
      ipucu: 'Kaan sana bir sır verdi ve karşılığında bir şey istiyor. Bu sırrın ağırlığı final günü ortaya çıkacak.',
      choices: [
        { t: '“Söylemem. Ama sen de çok bekleme.”', to: 't5b', set: 'k5_kaan_sir_tut', guven: { kaan: +1 },
          buyuk: 'Kaan’ın sırrını tutmaya söz verdin. Kaan bunu unutmayacak.' },
        { t: '“Pazartesi sen söylemezsen ben söylerim.”', to: 't5b', set: 'k5_kaan_sir_soyle', guven: { kaan: -1 },
          buyuk: 'Kaan’a süre verdin. Selma Hanım teklifi ondan öğrenecek.' }] },

    t5b: { set: 'sokak', mood: 'gece', on: ['kaan'], lines: [
      [N, 'Kaan başını sallıyor, bardağından ilk kez bir yudum alıyor. “Soğumuş” diyor. Yine de içiyor.', 'k5_kaan_sir_tut'],
      [N, 'Kaan bir süre susuyor. “Haklısın” diyor sonunda. “Kimse sırrını başkasına taşıtmamalı.” Bardağı çöp kutusuna bırakıyor.', 'k5_kaan_sir_soyle'],
      [N, 'Makineden kartınla birlikte bir fiş çıkmıştı: “Bakiye: 28.450.” Kaan fişe bakıp gülümsüyor. “İlk maaş fişi saklanır” diyor. “Benimki hâlâ cüzdanımda.”', 'g5_atm_vur'],
      ['kaan', 'Kırk dakika geç kaldın. Ben de salı günü Selma Hanım’ın odasında kırk iki dakika kaldım. Ödeştik.', 'g5_atm_banka'],
      ['kaan', 'Bir şey daha var. Tolga on yıl önce bir yıl Parlak’ta çalıştı. Cem’i benden iyi tanır.'],
      [N, 'Tramvay yolunda Tolga’nın anlattıkları aklına geliyor. Kaan Parlak’ı biliyor, ama Tolga’nın oradan neden döndüğünü bilmiyor.'],
      [N, 'Kaan saatine bakıyor. “Yarın Arda’nın doğum günüymüş” diyor. “Nurten Abla söyledi. Nurten Abla her şeyi söyler.” Ve yürüyüp gidiyor.']],
      next: 't5t' },

    // Ek sahne (gündelik, komik): "Kavanoz geleneği". Karşılığı t5d'de, aynı sabah.
    t5t: { set: 'ofis', on: ['tolga', 'nurten'], soru: 'Gelenek mi, şaka mı?', lines: [
      [N, 'Cuma sabahı merdivenin başında Tolga seni bekliyor, kollarını kavuşturmuş. “İlk maaş yattı, duydum” diyor. “Kavanoz geleneği: ilk maaşın sabahı bütün ofise tatlı.”'],
      ['tolga', 'Ben on dört yıl önce baklava aldım. Kaan börek aldı, çünkü Kaan tatlı sevmez. Defne’ye sıra gelince ne alacak, merak ediyorum. Herhalde termosla aşure.'],
      [N, 'Nurten Abla masasından başını kaldırıyor, gözlüğünün üstünden Tolga’ya bakıyor. Bir şey diyecek gibi, demiyor.'],
      [N, 'Karşı kaldırımdaki baklavacının ışığı yanıyor; vitrinde yeni çıkmış tepsiler. Cebinde ilk maaşın, kartın da yeniden cüzdanında, yerli yerinde.']],
      ipucu: 'Bir gelenek ya gerçektir ya da Tolga’nın şakasıdır. İkisinde de bir tepsi baklava kaybetmezsin.',
      choices: [
        { t: 'Aşağı in, bir tepsi baklava al', to: 't5c', set: 'g5_tatli_al' },
        { t: '“Nurten Abla, böyle bir gelenek var mı?”', to: 't5c', set: 'g5_tatli_sor' }] },

    t5c: { set: 'ofis', on: ['tolga', 'nurten'], lines: [
      [N, 'Biraz sonra Tolga herkesin masasına bir simit bırakıyor; Nurten Abla’nınkinin yanına bir de kâğıt peçeteye sarılı poğaça koyuyor.'],
      ['tolga', 'Nurten Abla, ay sonu bugün. Puantajı kapatınca bir lokum ver de tatlanalım.'],
      ['nurten', 'Önce işimi bitireyim Tolga. Sonra lokum da var, çay da.'],
      [N, 'Nurten Abla çekmecesini açıp kapatıyor; anahtarı yeleğinin cebine atıyor. Tolga bunu görüyor, sen de Tolga’nın gördüğünü görüyorsun.'],
      [N, 'Tolga kupasıyla masasına dönüyor, ıslık çalıyor.']],
      ipucu: 'Küçük bir şey gördün. Ona ne yaptığın, akşam bir şeyin kaybolup kaybolmayacağını değiştirebilir.',
      choices: [
        { t: 'Nurten Abla’ya fısılda: “Anahtarı yeleğe koyma.”', to: 't5d', set: 'anahtar_uyar' },
        { t: 'Tolga’ya takıl: “Abi, lokum için çok erken geldin.”', to: 't5d', set: 'anahtar_takil' },
        { t: 'Bir şey yapma. İşine dön.', to: 't5d', set: 'anahtar_sus' }] },

    t5d: { set: 'ofis', on: ['nurten', 'tolga'], lines: [
      [N, 'Nurten Abla sana bakıp gülüyor. “Evladım, yirmi altı yıldır oraya koyuyorum” diyor. Yine de anahtarı bir kez yokluyor.', 'anahtar_uyar'],
      [N, 'Tolga kahkahayı basıyor. “Çırak beni yakaladı” diyor. “Erken gelen lokumu alır.” Herkes gülüyor; Nurten Abla da.', 'anahtar_takil'],
      [N, 'Masana dönüyorsun. Tolga’nın ıslığı bir süre daha devam ediyor, sonra kesiliyor.', 'anahtar_sus'],
      [N, 'Mutfaktaki baklava tepsisinde iki dilim kalmış. Tolga birini Nurten Abla’ya uzatıyor, öbürünü kendi alıyor. “Gelenek yaşıyor” diyor.', 'g5_tatli_al'],
      [N, 'Nurten Abla sabahki soruna hâlâ gülüyor. “Gelenek” diyor, “Tolga on dört yıl önce kendi maaşında uydurdu. Ben de yedim.”', 'g5_tatli_sor'],
      [N, 'Öğleye doğru Nurten Abla seni masasına çağırıyor. Önünde mavi bir dosya var.']],
      next: 'g5kanit' },

    g5kanit: { set: 'ofis', on: ['nurten'], lines: [
      [N, 'Nurten Abla puantajı kapatmış. Seni görünce mavi dosyanın üstüne elini koyuyor.'],
      ['nurten', 'Yüzünden okunuyor evladım. Bir şey biliyorsun. Göster, ben de sana bir şey göstereyim.']],
      ipucu: 'Nurten Abla gözüyle gördüğüne inanır. Dedikoduya değil.',
      oyun: { tur: 'kanit', kim: 'nurten', soru: 'Nurten Abla’ya ne gösteriyorsun?', esyalar: [
        { id: 'kayit', delil: 'yazici_kaydi', sonuc: 'dogru', tepki: 'Nurten Abla kaydı okuyunca gözlüğünü çıkarıyor. “Misafir” diyor. “Yedi kırk iki. Ben çıkmıştım.”' },
        { id: 'hata', delil: 'yazim_hatasi', sonuc: 'dogru', tepki: 'Nurten Abla “Yalnıkat”ı görünce dudaklarını büzüyor. “Kâğıttan çıkmış demek. Kâğıdın hesabı bende.”' },
        { id: 'bardak', ad: 'Feride Hanım’ın bardağı', t: 'Kenarında silik bir altın çizgi.', sonuc: 'dogru', tepki: 'Nurten Abla bardağı iki parmağıyla alıp çeviriyor. “Bu bardağın sahibine bir söz verilmiş” diyor. “Söz tutulur.”' },
        { id: 'bordro', ad: 'İlk maaş bordron', t: '28.450 TL. Deneme süresi: 1/3.', sonuc: 'yanlis', tepki: 'Nurten Abla gülüyor. “Bunu ben hazırladım zaten evladım.”' },
        { id: 'lokum', ad: 'Cebindeki gül lokumu', t: 'Geçen hafta onun verdiği.', sonuc: 'komik', tepki: 'Nurten Abla lokuma bakıp kahkahayı basıyor. “Rüşvete bak” diyor. “Benim lokumumla.”' }] },
      choices: [
        { t: 'Nurten Abla ikna oldu.', to: 't4', sonuc: 'dogru', set: 'g5_nurten_ikna', adim: 'i5_maas.nurten' },
        { t: 'Nurten Abla güldü, dosyayı yine açtı.', to: 't4', sonuc: 'komik', set: 'g5_nurten_gul' },
        { t: 'Nurten Abla dosyayı yarım açtı.', to: 't4', set: 'g5_nurten_yarim' }] },

    t4: { set: 'ofis', on: ['nurten'], delil: 'turnike', adim: 'i5_maas.turnike', lines: [
      [N, 'Nurten Abla mavi dosyayı açıp perşembe gecesinin sayfasını çeviriyor. Sesini alçaltıyor.', 'g5_nurten_ikna'],
      [N, 'Nurten Abla gülmesi geçince lokumu ağzına atıyor ve dosyayı açıyor. “Peki” diyor. “Senin yüzün hatırına.”', 'g5_nurten_gul'],
      [N, 'Nurten Abla dosyayı yarım açıyor, sayfayı parmağıyla gösteriyor ama elinden bırakmıyor.', 'g5_nurten_yarim'],
      [N, 'Turnike çıkışları: Selma Hanım 18.02. Nurten Abla 19.31. Tolga 19.50. Defne 21.34. Kaan 22.37, sen 22.38.'],
      [N, 'Yanında herkesin kendi yazdığı mesai: Tolga, perşembe, 19.00-22.00. Üç saat fazla mesai.'],
      ['nurten', 'Tolga her ay yazar, ben bir şey demem. Ama o gece yedi ellide çıkmış. Kâğıtlar yedi kırk ikide basılmış. Gerisini sen düşün.'],
      ['nurten', 'Ben bunu kimseye göstermedim. Yirmi altı yıldır kimsenin dosyasını kimseye göstermem. Selma Hanım bilirse dosyayı ister, Tolga bilirse beni bir daha selamlamaz.'],
      [N, 'Nurten Abla dosyayı kapatıp elini üstüne koyuyor. Gözü kapıda.']],
      ipucu: 'Nurten Abla yirmi altı yıllık bir kuralı senin için bozdu. Bu dosyayı ne yaptığın, onu da korur ya da yalnız bırakır.',
      choices: [
        { t: '“Kimse bilmeyecek. Fotoğrafını çekiyorum, dosya sende kalsın.”', to: 't4b', set: 'k5_nurten_gizli',
          buyuk: 'Nurten Abla’nın adını sakladın. Dosya onun çekmecesinde, fotoğrafı sende.' },
        { t: '“Selma Hanım’a birlikte götürelim. Yalnız kalma.”', to: 't4b', set: 'k5_nurten_selma',
          buyuk: 'Nurten Abla’yı Selma Hanım’ın kapısına sen götürdün. Artık dosya resmî.' }] },

    t4b: { set: 'ofis', on: ['nurten', 'selma'], lines: [
      [N, 'Sayfanın fotoğrafını çekiyorsun. Nurten Abla dosyayı çekmecesine koyup kilitliyor, anahtarı yeleğinin cebine atıyor.', 'k5_nurten_gizli'],
      ['nurten', 'Sen iyi çocuksun. Ama bak, ben bir şey demedim. Hiç.', 'k5_nurten_gizli'],
      [N, 'Nurten Abla bir süre düşünüyor. Sonra dosyayı koltuğunun altına alıp kalkıyor. Selma Hanım’ın kapısını birlikte çalıyorsunuz.', 'k5_nurten_selma'],
      [N, 'Selma Hanım sayfaya bakıyor, bir şey demiyor. Fotokopi makinesine kendisi gidip bir kopya alıyor, aslını Nurten Abla’ya geri veriyor.', 'k5_nurten_selma'],
      ['selma', 'Kimseye söylemeyin. Ben de söylemeyeceğim. Henüz.', 'k5_nurten_selma'],
      [N, 'Masana döndüğünde Tolga yanından geçiyor, elinde bir bardak demli çay. “Ay sonu” diyor. “Nurten Abla’nın en tehlikeli haftası.” Gülüyor.']],
      next: 't6' },

    t6: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Akşam altı. Köşe Kahve’nin kapısında “Kapalı” yazıyor ama ışıklar yanıyor; sandalyeler masaların üstüne kaldırılmış. Arda tezgâhın arkasında yalnız, kendine bir kahve yapıyor.'],
      [N, 'Bugün yirmi dört yaşına bastı. Kimseye söylememiş. Fanusun içinde tek dilim havuçlu kek var, üstünde bir not: “Arda’ya ayırdım. Kasadaki kız.”'],
      ['arda', 'Kimse bilmiyor sanıyordum.'],
      ['arda', 'Şifreyi bulamadım. Bütün tarihleri denedim. Hesabımı kilitlemeleri an meselesi.', 'k4_arda_ac'],
      [N, 'Arda’nın parmaklarında kalem lekesi var. Kulağının arkasındaki kalemin ucu yine kemirilmiş.']],
      sure: 8,
      ipucu: 'Bir doğum günü kutlanmadığında da bir şey söyler.',
      choices: [
        { t: 'Kekin üstüne tezgâhtaki mumlardan birini dik. “İyi ki doğdun.”', to: 't6b', set: 'arda_kutla', guven: { arda: +1 } },
        { t: 'Çantandan Feride Hanım’ın bardağını çıkar, ona doldur. “Bunu kimseye vermedim.”', to: 't6b', set: 'arda_bardak', guven: { arda: +1 } },
        { t: '“Kutlu olsun.” Bir şey diyemiyorsun.', to: 't6b', set: 'arda_kisa', varsayilan: true }] },

    t6b: { set: 'kafe', on: ['arda'], lines: [
      [N, 'Mum yarısı erimiş, pembe bir doğum günü mumu. Arda üflemeden önce gözlerini kapatıyor. Ne dilediğini sormuyorsun.', 'arda_kutla'],
      [N, 'Arda bardağı iki eliyle tutuyor. Çay değil kahve, bardak da kahve için değil. Yine de içiyor. “Garip” diyor. “Güzel garip.”', 'arda_bardak'],
      [N, 'Arda başını sallıyor. “Sağ ol” diyor. Keki ikiye bölüp yarısını sana uzatıyor.', 'arda_kisa'],
      ['arda', 'Otogarda neden binmediğimi söyleyecektim. Korktum. Sen hep ne istediğini biliyordun. Ben bilmiyordum. Hâlâ da bilmiyorum.'],
      [N, 'Kafenin camına dışarıdan bir kedi vuruyor. Arda gülüyor, kapıyı açıyor; kedi gelmiyor, kaçıyor.']],
      next: 't6k' },

    // Ek sahne (gündelik): apartman merdiveninde komşu Saniye Teyze. Karşılığı t8'de, annenin ağzından.
    t6k: { set: 'ev', mood: 'gece', on: [], soru: 'Saniye Teyze’ye ne diyeceksin?', lines: [
      [N, 'Kurtuluş’ta apartmanın merdivenleri; otomatik ışık yine bozuk. İkinci katta kapı aralanıyor: Saniye Teyze, sabahlığıyla, elinde bir tabak kurabiye.'],
      [N, '“İlk maaş mübarek olsun” diyor. “Annen bütün apartmana söyledi. Şimdi söyle bakalım, KPSS’ye ne zaman giriyorsun? Kuzenin Sevgi’nin belediyesinde bir kadro açılıyormuş.”'],
      [N, 'Kurabiyeler tabakta duruyor, üstlerinde pudra şekeri. Saniye Teyze tabağı vermiyor; cevabı bekliyor. Yukarıdan annenin kapıyı açtığını duyuyorsun.']],
      ipucu: 'Bu merdivende söylediğin her şey annene senden önce ulaşır.',
      choices: [
        { t: '“Girmeyeceğim teyze. Ben reklamcıyım artık.”', to: 't7', set: 'g5_komsu_hayir' },
        { t: 'Kurabiyeyi al: “Bakarız teyze.”', to: 't7', set: 'g5_komsu_bakariz' }] },

    t7: { set: 'ev', mood: 'gece', on: ['baba', 'anne'], adim: 'i5_maas.baba', lines: [
      [N, 'Eve döndüğünde masada çikolatalı bir pasta var, kenarı biraz ezilmiş. Annen almış, üstüne kremayla “İlk Maaş” yazdırmış. Apartmanın yarısına söylemiş bile.'],
      [N, 'Babana aldığın paketi uzatıyorsun. Baban defteri açıp ilk sayfasına uzun uzun bakıyor; boş sayfaya.', 'maas_baba'],
      [N, 'Baban sofradan kalkıp odasından bir zarf getiriyor. Sararmış, kenarları yıpranmış. İçinde 1983 tarihli bir PTT bordrosu ve bir çizim var.'],
      [N, 'Çizimde bisikletli, genç bir postacı var. Çantasının ağzı açık, içinden kuşlar uçuyor. Altında küçük bir imza: “R.”'],
      ['baba', 'Benim ilk maaşım. Bordroyu sakladım, çizimi de. Kuşları sal. Benimkiler çantada kaldı.'],
      [N, 'Annen mutfaktan bıçakla geliyor, çizimi görünce duruyor. Bir şey demiyor. Pastayı kesmeye başlıyor; ilk dilimi babana veriyor.']],
      ipucu: 'Babanın kuşları kırk yıldır bir zarfta. Bu akşam o zarfı ne yaptığın, babanı bir yere götürebilir.',
      choices: [
        { t: '“Bunu dergiye yolla baba. Hâlâ çıkıyor.”', to: 't8', set: 'zarf_dergi' },
        { t: 'Çizimi annene göster. “Sen biliyor muydun anne?”', to: 't8', set: 'zarf_anne', guven: { anne: -1 } },
        { t: 'Zarfı kapatıp babana geri ver. “Bunlar senin.”', to: 't8', set: 'zarf_geri' }] },

    t8: { set: 'ev', mood: 'gece', son: true, on: ['baba', 'anne'], lines: [
      [N, 'Baban gülüyor, bıyığının altından. “O dergi beni çoktan unuttu” diyor. Ama zarfı kapatmıyor, açık bırakıyor.', 'zarf_dergi'],
      [N, 'Annen çizime bakıyor, sonra bıçağa. “Biliyordum” diyor, çok alçak sesle. Sonra mutfağa dönüyor, uzun süre gelmiyor.', 'zarf_anne'],
      [N, 'Baban zarfı alıp gömleğinin cebine koyuyor. Cebin üstüne elini bir kez vuruyor.', 'zarf_geri'],
      [N, 'Yatmadan önce annen kapına uğruyor. “Saniye Hanım aradı” diyor. “Merdivende KPSS’ye girmeyeceğini söylemişsin. Pastayı ona göstermeyecektim zaten.”', 'g5_komsu_hayir'],
      [N, 'Yatmadan önce annen kapına uğruyor. “Saniye Hanım aradı” diyor. “Merdivende ‘Bakarız’ demişsin. Bakarız ne demek? Bana da öyle de, bakarız.”', 'g5_komsu_bakariz'],
      [N, 'Gece yarısını on dört geçe telefonun çalıyor. Nurten Abla.'],
      [N, 'Çekmecesinin anahtarı yeleğinde değilmiş. Mavi dosya yok. Akşam Tolga masasına gelip bir lokum istemiş, Nurten Abla iki dakika mutfağa gitmiş.'],
      [N, 'Nurten Abla ağlamaklı: “Kimseye söylemedim, sen de söyleme. Ben de bilmiyorum ne yapacağımı.”', 'k5_nurten_gizli'],
      [N, 'Nurten Abla ağlamaklı ama bir şeye tutunuyor: “Selma Hanım’da kopyası var. Şükür. Ama aslı yok.”', 'k5_nurten_selma']],
      gelecek: 'Gelecek bölümde: Kadıköy’de bir çekim, on iki ödünç bardak. Arda kilitli klasörün içini görüyor ve mavi dosya hiç ummadığın bir çekmeceden çıkıyor.' }
  }
};
