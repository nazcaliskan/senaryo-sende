import { N } from '../_ortak.js';

// İK Seni Çağırıyor · Sezonluk dizi · Bölüm 6: "Sarp'ın İtirafı"
// Biçim: yali/bolum2.js'in başındaki açıklamayla aynı. Kanon: docs/MASLAK_KANON.md
// Mekânlar: kafe (Sıfırıncı Kat), sokak (Büyükdere, yaya geçidi), vapur (Kadıköy-Karaköy, akşam), ev.
// KARAKTERLER: sarp, yusuf, eda (telefonda), deniz, cevdet.
// Okunan önceki bayraklar: sarp_uyar / iptal_sayfa_sil / sarp_ret / sarp_merak, makro_sifre, eda_bilir / eda_goz, ref_eda / ref_hakan,
//   delil_soru_maili, delil_prim, kafe_ilgi / kafe_gec / foodtruck, kafe_fikir, dugun_ayni / dugun_ertele / dugun_kucuk, kira_cikis / kira_kabul / kira_erte,
//   bilezik_al / bilezik_ret / bilezik_borc, ortaya_cikar, mulakat_durust, vaka_cesur, maas_yuksek, hakan_anlat.
// Bu bölümün bayrakları:
//   sarp_affet / sarp_mesafe                   Sarp'ın özrü
//   sarp_guven / sarp_supheli / sarp_etik      Sarp'ın tablosu (sarp_guven: delil prim)
//   sarp_risk / sarp_koru / sarp_yapma / sarp_kaydet   eylül maili ya da kapanış (sarp_risk: delil soru_maili)
//   eda_acikla / eda_test / eda_kapat          Eda'nın telefonu
//   nevzat_yardim / nevzat_karisma             Nevzat Bey'in son günü
//   kafe_bekle / kafe_rakam / kafe_hayir       Rıza Bey'le telefon
//   ruya_ortak / secim_firat / secim_kafe      vapurda Deniz'le
//   murat_kibar / murat_sinir / murat_kart     Cevdet Bey'in oğlu evi görmeye geliyor

// GÖREVLER VE MİNİ OYUNLAR (docs/YAZIM_REHBERI.md): soğuk açılış g6soguk; görev m6_duvar, yan m6_yan.
//   f0'da Sarp 4. bölümdeki üçlü aramayı anar (g4_sarp_kopya / g4_nobet). g6sira (sıra): Kasım planı -> g6_plan_tam / g6_plan_karisik (f6 duvarı)
//   g6yusuf: Eda kafenin telefonunu arar, Yusuf hoparlörde; oyuncu çoğunlukla susar, tepkiyle katılır.
//   g6ara (ara): gece sokakta Deniz’in anahtarı -> g6_anahtar (f6 duvarı) / g6_cevdet_gece (Cevdet Bey pijamayla; f5'te anılır)
//   f5 süreli karar (varsayılan murat_kibar). f6'da 5. bölümün g5_eda_finans’ı anılır.
export const cast = {};

export const bolum6 = {
  start: 'g6soguk',
  onceki: [
    ['Fırat’ta kırk dakika. Selim Bey ilk defa konuştu, Pınar Hanım “süreci yürüteceğiz” dedi.'],
    ['Annen iki burgu bileziği avucuna koydu. Aldın.', 'bilezik_al'],
    ['Annen iki burgu bileziği uzattı. Geri verdin.', 'bilezik_ret'],
    ['Annenin bileziklerini borç olarak aldın. Faiziyle.', 'bilezik_borc'],
    ['Yusuf bir peçeteye yazdı: devir dört yüz elli bin. Altına: “ORTAK?”'],
    ['Gece Sarp yazdı: “Hakan Bey Kasım kapanışında bir şey istiyor. Yapamam.”']],
  gorevler: [
    { id: 'm6_duvar', ad: 'Duvara bir not daha', alt: 'Sarp bir şey biliyor. Onu duvara asılabilecek bir şeye çevir.',
      adimlar: [{ id: 'tablo', ad: 'Sarp’ın tablosunu al' }, { id: 'plan', ad: 'Kasım planını sırala' }, { id: 'eda', ad: 'Eda’yı kaybetme' }, { id: 'anahtar', ad: 'Gece eve girebil' }], gerek: 3,
      odul: { set: 'm6_duvar', guven: { deniz: +1 }, not: 'Deniz duvarın ortasındaki boşluğa bir not yapıştırdı: “30 Kasım.”' } },
    { id: 'm6_yan', ad: 'Kafede son gün', yan: true, alt: 'Nevzat Bey’in zarfı, Rıza Bey’in telefonu.',
      adimlar: [{ id: 'nevzat', ad: 'Nevzat Bey’in masasına otur' }, { id: 'riza', ad: 'Rıza Bey’den süre al' }],
      odul: { guven: { yusuf: +1 }, not: 'Askıda çay kavanozuna bir kâğıt daha düştü. Üstünde “N.” yazıyor.' } }],
  nodes: {
    g6soguk: { set: 'ev', mood: 'gece', soguk: true, lines: [
      [N, 'Turuncu bir yapışkan not duvara yapışıyor. Üstünde tek kelime: Fesih.'],
      [N, 'Deniz bir ok çiziyor. Kalem kâğıttan taşıp Cevdet Bey’in duvarına geçiyor. Deniz duraksamıyor bile.'],
      [N, '“Burada bir boşluk var” diyor, duvarın ortasını gösteriyor. “Bir şey eksik.”'],
      [N, 'O boşluğu kravatsız bir adam dolduracak. Cuma, sabah yedi otuz iki.']],
      next: 'f0' },

    f0: { set: 'kafe', bolum: 'Bölüm 6 · Sarp’ın İtirafı', on: ['sarp', 'yusuf'], lines: [
      [N, 'Cuma, sabah yedi otuz iki. Yusuf kepenği daha yeni kaldırmış. Kapının çanı çalıyor ve içeri Sarp giriyor. Kravatsız.'],
      [N, 'Sarp kravatsız. İki haftadır her gün kravatla gelen Sarp, bugün yakası açık, gözlerinin altı mor, saçı jöleyle değil, uykusuzlukla dik. Yusuf bir sana, bir ona bakıyor.'],
      [N, 'Dün gece Eda yazmıştı: “Sarp bugün senin adını sordu bana. Dikkat et. Hakan’ın adamı o. Her gün kapalı kapı. Seni yoklamaya gelir.” Eda’nın uyarıları hep bir sezon önceden gelir.', 'eda_bilir'],
      [N, 'Dün gece Eda yazmıştı: “Sarp senden bahsediyor ofiste. Ne istiyor bilmiyorum. Gözüm kulağım.” Eda’ya bir göz kulak görevi vermiştin. Eda görevi aksatmaz.', 'eda_goz'],
      [N, 'Sarp karşına oturuyor. Yusuf’a bir şey sipariş etmiyor. Yusuf yine de önüne bir çay koyuyor. Sarp çaya bakıyor, sanki ilk kez çay görüyor.'],
      ['sarp', 'Sağ ol. Yani... Teşekkürler. Gelmeni beklemiyordum açıkçası. Bu saatte.'],
      [N, 'Sarp bardağı iki eliyle tutuyor. Elleri titriyor. LinkedIn’de “stres yönetiminin beş altın kuralı” diye bir yazı paylaşmıştı geçen ay. Altın kurallar bu sabah evde kalmış.'],
      ['sarp', 'Önce bir şey söylemem lazım. Yazdım ama yüz yüze söylemem lazım. Biliyordum. Bir hafta önceden. Hakan Bey bana terfi teklif ettiğinde “{ad} gidiyor” dedi. Sana söyleyebilirdim. Söylemedim.'],
      ['sarp', 'Söylemedim çünkü korktum. Annem öğretmen, babam yok. Bir de KYK borcum var. Kırk bin. Terfiyle iki yılda biter diye hesapladım. Senin işin üstüne bir borç hesabı yaptım. Bu kadar.'],
      ['sarp', 'Cumartesi kopya al demiştin. Aldım. Bir flaş belleğe. Flaş bellek şu an çorabımın içinde. Eda’nın fikri.', 'g4_sarp_kopya'],
      [N, 'Eda geçen pazartesiden beri Sarp’ın masasının önünden günde üç kere geçiyormuş. Sarp saymış. Göz kulak böyle oluyor.', 'g4_nobet'],
      [N, 'Sarp’ın kulakları kızarmıyor bu sefer. Kulakları beyaz. Utanç geçmiş, yerine yorgunluk gelmiş.'],
      ['sarp', 'Sonra sen o gün telefonda bana “O sayfayı silme, ne olduğunu sor kendine” dedin. Sordum. İki hafta sordum. Şimdi cevabı biliyorum. Ve keşke bilmeseydim.', 'sarp_uyar'],
      ['sarp', 'Sonra sen bana o sayfayı gizlemeyi öğrettin. Gizledim. Ama ben gizledikçe merak ettim. Gizlenen her şeye bakarsın, değil mi? Baktım.', 'iptal_sayfa_sil'],
      ['sarp', 'Sonra sen telefonu kapattın. Haklıydın. Ama o sayfa kafamda kaldı. Gece açtım. Baktım. Keşke bakmasaydım.', 'sarp_ret'],
      [N, 'Sarp önündeki çaydan bir yudum alıyor. Sıcak. Yanıyor ama yüzünü buruşturmuyor. Sonra sana bakıyor ve bekliyor. Bir özrün cevabını bekleyen birinin yüzü, LinkedIn fotoğrafına hiç benzemez.']],
      ipucu: 'Bir özrü kabul etmek onu unutmak değil. Ama kabul etmemek, karşındakinin anlatacaklarını değiştirir.',
      choices: [
        { t: '“Tamam Sarp. Kabul. Şimdi anlat, ne oldu?”', to: 'f0b', set: 'sarp_affet' },
        { t: '“Özrünü sonra konuşuruz. Şimdi neden buradasın, onu söyle.”', to: 'f0b', set: 'sarp_mesafe' }] },

    f0b: { set: 'kafe', on: ['sarp'], lines: [
      [N, 'Sarp’ın omuzları iniyor. Bir an gözleri doluyor, sonra hızla göz kırpıp topluyor. “Sağ ol” diyor. Sonra hiç durmadan anlatmaya başlıyor. Barajın kapağı açılmış gibi.', 'sarp_affet'],
      [N, 'Sarp başını sallıyor. “Haklısın” diyor. Bir an susuyor. Sonra anlatmaya başlıyor, ama kelimelerini seçerek. Bir mülakatta konuşur gibi. Belki bu da bir mülakat.', 'sarp_mesafe'],
      [N, 'Yusuf radyonun sesini kısıyor. Kafede iki kişi daha var: bir kurye, kaskı masada, bir de bir öğrenci, laptopuyla. İkisi de kulaklıklı. Sarp yine de sesini alçaltıyor. Plazada öğrenilen ilk refleks: her duvarın kulağı var.'],
      ['sarp', 'Kasım kapanışı. Otuz Kasım. Mali yıl kapanıyor, biliyorsun. Yıllık prim o rakamdan. Hakan Bey bana bir liste verdi. Altmış bayi. Küçük esnaf. Kasabalar, ilçeler.'],
      ['sarp', 'Diyor ki: “Bunların hepsi yirmi yedi ile otuz arasında sisteme girecek. Sözleşme gönderildi diye. Bayiler zaten onay verdi.” Onay verdiler mi? Bilmiyorum. Bazılarını aradım. Biri “ne sözleşmesi” dedi.'],
      [N, 'Altmış. Eylülde kırk bir. Kasımda altmış. Hakan Bey yılın son kapanışında büyük oynuyor. Yıllık prim, çeyrek priminden büyük.'],
      ['sarp', 'Sonra aralığın ilk haftasında “müşteri vazgeçti” diye iptal edilecek. Senin sayfan, İptaller sayfası, hepsini göstermiş geçen yıl. Ben baktım. Geçen yılın kasımında elli iki, aralıkta kırk dokuz iptal.'],
      [N, 'Geçen yıl. O sayfayı sen eylülde eklemiştin ama formülleri geriye doğru çalıştırmıştın. İki yıllık veri. Hakan Bey bu yüzden o sayfayı silmek istedi. Eski raporlardan bile.'],
      ['sarp', 'Ben bunu yapmazsam ne olur? Ekip lideri olarak benim adımla girilecek. Benim kullanıcı adımla. Yaparsam ne olur? O zaman ben de... sen olurum. Bir gün. Biri sorunca.'],
      [N, 'Sarp bir an duruyor, çayından bir yudum alıyor. Bardağı tabağa koyarken şıngırdatıyor. Elleri hâlâ titriyor. Bir LinkedIn gurusunun elleri de titrer demek, bunu da kimse paylaşmaz.'],
      [N, 'Sarp telefonunu çıkarıyor. Ekranı açıyor. Bir tablo. Ekip lideri olarak gördüğü bir rapor: “Q3 Prim Dağılımı.” Sütunlar. Brüt satış. İptal. Net satış. Prim matrahı.'],
      [N, 'Prim matrahı sütunu brüt satıştan geliyor. Net satıştan değil. İptaller hiç düşülmemiş. En üst satırda Hakan Akın. Rakam, Eda’nın dediği gibi, senin yıllık maaşından fazla.'],
      ['sarp', 'Bunu dün gece buldum. Ekip lideri olunca görülüyormuş. Bunu görünce uyuyamadım. Sabah beşte kalktım, buraya geldim. Yusuf kepenk açana kadar dışarıda bekledim.'],
      [N, 'Yusuf tezgâhın arkasından başını sallıyor. Doğru. Kepenk açılırken Sarp kapıdaymış. Yusuf bunu da defterine yazmış olmalı. Takım elbise defteri değil. Kravatsız defter.'],
      [N, 'Sarp’ın telefonu masanın ortasında. Ekranı açık. Bir ekran görüntüsü alsan, bu tablo senin olur. Ama bu tablonun Sarp’ın telefonundan çıktığı da belli olur. Ya da Sarp seni deniyor. Hakan Bey gönderdi. Bilemezsin.']],
      ipucu: 'Bir tablo bir kanıt olabilir, bir tuzak da. Sarp’ın gözlerine bakıp hangisi olduğuna karar vereceksin.',
      choices: [
        { t: '“Bana gönder. Ekran görüntüsü. Şimdi.”', to: 'f1', set: 'sarp_guven', delil: 'prim', adim: 'm6_duvar.tablo' },
        { t: '“Telefonunu ters çevir. Kayıtta mıyız Sarp?”', to: 'f1', set: 'sarp_supheli' },
        { t: '“Bunu bana değil, Netra’nın etik hattına gönder. Hollanda’ya.”', to: 'f1', set: 'sarp_etik' }] },

    f1: { set: 'kafe', on: ['sarp', 'yusuf'], lines: [
      [N, 'Sarp hiç düşünmeden ekran görüntüsünü alıp sana gönderiyor. WhatsApp’ta bir tablo düşüyor. Sonra Sarp mesajı kendi telefonundan siliyor. “Benden çıkmadı” diyor. “Ama senin.”', 'sarp_guven'],
      [N, 'Sarp telefonunu ters çeviriyor. Sonra yine çevirip sana gösteriyor. Ses kaydı uygulaması kapalı. Ekran kaydı kapalı. “Bak” diyor. “Bak istediğin kadar.” Sesinde bir kırgınlık var.', 'sarp_supheli'],
      ['sarp', 'Haklısın. Ben de kendime güvenmezdim. İki hafta önce kendimi tanımıyordum. Şimdi de tanımıyorum. Ama kayıt yok. Sadece ben varım.', 'sarp_supheli'],
      [N, 'Sarp etik hattının adını duyunca donup kalıyor. Netra’nın her çalışanı yılda bir “etik eğitimi” alır, kırk beş dakikalık bir video, sonunda on soruluk test. Kimse etik hattını aramaz. Video bunu söylemez.', 'sarp_etik'],
      ['sarp', 'Etik hattı mı? Hollanda? Anonim mi gerçekten? Hakan Bey öğrenirse... Ben ne derim? Ama... Ama belki. Belki en doğrusu bu. Düşüneceğim.', 'sarp_etik'],
      [N, 'Yusuf masaya bir tabak poğaça bırakıyor. Sarp’ın önüne iki tane, senin önüne bir tane. Yusuf’un adalet anlayışı: korkana bir poğaça fazla.'],
      ['sarp', 'Bir şey daha var. Senin eylül mailin. Hakan Bey’e attığın. Ekip posta kutusunda bir kopyası var. Sen her raporu ekip kutusuna da bilgi olarak koyardın, hatırlıyor musun? Orada duruyor.', '!delil_soru_maili'],
      ['sarp', 'İstersen sana iletebilirim. Ama ekip kutusundan bir dosya çıkarsa, kimin çıkardığı belli olur. Benim kullanıcı adım.', '!delil_soru_maili'],
      [N, 'Eylül maili. 17.48. “Bunlar prime dahil mi?” Senin elinde yok. Laptopu teslim ettin, maili almadın. Ama Sarp’ın elinde. Sarp bunu iletirse, Sarp da artık senin gibi biri olur.', '!delil_soru_maili'],
      [N, 'Eylül maili zaten telefonunda. Fotoğraf ya da iletilmiş kopya. Sarp’a bunu söylemiyorsun. Sarp’ın bilmesi gerekmeyen şeyler var.', 'delil_soru_maili'],
      ['sarp', 'Peki ben ne yapacağım? Otuz Kasım’da. Hakan Bey o listeyi önüme koyunca. Ben “hayır” diyebilir miyim? Hayır dersem ne olur? Senin gibi mi olurum?', 'delil_soru_maili'],
      [N, 'Sarp’ın telefonu titriyor. Ekranda “Annem.” Sarp açmıyor. Meşgule atıyor. Sonra hemen mesaj yazıyor: “Toplantıdayım anne, sonra.” Sabahın yedi kırkında toplantı. Sarp da yalan söylüyor. Herkes annesine yalan söylüyor bu şehirde.'],
      [N, 'Sarp bunu fark ediyor. Sana bakıyor. “Biliyorum” diyor. “Sen de mi?” Başını sallıyorsun. Sarp gülüyor, acı acı. “Netra mezunları kulübü” diyor. “Annesine yalan söyleyenler.”'],
      [N, 'Sarp’ın sorusu masada duruyor. Poğaçalar soğuyor. Karşıdaki Kristal Kule’nin turnikelerinde sabah kuyruğu başlıyor. Sarp’ın on beş dakika sonra o kuyrukta olması lazım.']],
      ipucu: 'Bir insanı korumak bazen onu durdurmaktır. Bazen de ona riskli bir iş vermektir. Sarp’ın neyi kaldırabileceğine sen karar veriyorsun.',
      choices: [
        { t: '“İlet. Ama dikkat et. Sonra sil.”', to: 'f2', set: 'sarp_risk', delil: 'soru_maili', if: '!delil_soru_maili' },
        { t: '“İletme. Seni de yakarlar. Bende başka yol var.”', to: 'f2', set: 'sarp_koru', if: '!delil_soru_maili' },
        { t: '“Girme o listeyi. Hasta ol, izin al, ne olursa. Ama girme.”', to: 'f2', set: 'sarp_yapma', if: 'delil_soru_maili' },
        { t: '“Gir. Ama her şeyi kaydet. Kim ne dedi, saat kaç, hangi bayi.”', to: 'f2', set: 'sarp_kaydet', if: 'delil_soru_maili' }] },

    f2: { set: 'sokak', on: ['sarp'], lines: [
      [N, 'Sarp telefonunda bir şeyler yapıyor. Ekip kutusu. Eylül. Arama. Bul. İlet. Bir saniye. Senin telefonun titriyor. Mail düştü. “Fw: Q3 iptaller.” Sarp maili kendi gönderilenlerinden siliyor.', 'sarp_risk'],
      [N, 'Sarp’ın elleri hâlâ titriyor ama yüzü değişmiş. Bir şey yapmış. Kendi kararıyla. Belki hayatında ilk kez. Yanlış ya da doğru, kendi kararı.', 'sarp_risk'],
      [N, 'Sarp başını sallıyor. “Tamam” diyor. Rahatlamış mı, hayal kırıklığına mı uğramış, anlayamıyorsun. İkisi de. Bazen korunmak, ciddiye alınmamak gibi hissettirir.', 'sarp_koru'],
      [N, 'Sarp “hasta olayım” cümlesini tekrar ediyor. “Otuz Kasım’da hasta olayım.” Sonra gülüyor, yorgun. “Hakan Bey hasta raporuna da inanmaz. Ama denerim.”', 'sarp_yapma'],
      [N, 'Sarp telefonunda yeni bir not açıyor. Başlık koyuyor: “Kapanış.” İlk satıra tarih yazıyor. Sonra sana bakıyor. “Kayıt tutmayı senden öğrendim zaten” diyor. “Makrodan.”', 'sarp_kaydet'],
      [N, 'Kafeden çıkıyorsunuz. Sarp karşıya geçecek. Sen kaldırımda kalacaksın. Yaya geçidinde ışık kırmızı. Büyükdere’de arabalar her zamanki gibi kilit, korna, egzoz.'],
      [N, 'Sarp ışığın yeşil olmasını beklerken sana dönüyor. “Biliyor musun” diyor, “ergonomik sandalye. Seninki. Çok sert. Hiç ayarını bulamadım. İki haftadır belim ağrıyor.”'],
      [N, 'Gülüyorsun. İlk defa Sarp’la gülüyorsun. Sarp da gülüyor. Işık yeşil oluyor. Sarp karşıya geçiyor, yürürken telefonunu çıkarıp kravatını cebinden takıyor. Kravatı cebinde taşıyormuş. Turnikeden önce takılan bir zırh.'],
      [N, 'Tam o anda telefonun çalıyor. Eda. Kristal Kule’nin yirmi üçüncü katından. Camdan seni görmüş olmalı. Seni ve Sarp’ı.'],
      ['eda', 'Sarp’la ne işin var? Sabahın yedisinde? Herkes gördü! Muhasebeden Seda camdan gördü, bana söyledi, ben de sana soruyorum. Hakan da görse ne olacak?'],
      ['eda', 'Sana dedim, o Hakan’ın adamı. Seni yoklamaya geldi. Ne anlattın ona? Bir şey anlattıysan Hakan’ın masasında şu an.', 'eda_bilir'],
      ['eda', 'Bana göz kulak ol dedin. Ben de oldum. Şimdi göz kulak olduğum kişi karşıdaki kafede rakiple poğaça yiyor. Ne yapayım ben?', 'eda_goz'],
      [N, 'Eda’nın sesi yüksek. Telefonun öbür ucunda biri “şşşt” diyor. Eda sesini alçaltıyor ama öfkesi alçalmıyor. Eda kıskanıyor. Dedikoduyu değil, seni.'],
      [N, 'Eda altı yıl senin en yakın iş arkadaşındı. İki haftadır ofisteki gözün, kulağın, prim bordrosunun bekçisi. Şimdi Sarp geldi ve Eda kendini yedek oyuncu gibi hissediyor.']],
      ipucu: 'Eda’nın kıskançlığı geçer. Ama ona neyi anlattığın, bir gün masada kimin yanında oturacağını belirler.',
      choices: [
        { t: '“Eda, akşam anlatacağım. Hepsini. Sarp değişti. Sen benim tarafımdasın, o da artık.”', to: 'f2b', set: 'eda_acikla', guven: { eda: +1 }, adim: 'm6_duvar.eda' },
        { t: '“Sarp’a güvenmeli miyim sence? Sen ne biliyorsun?” Eda’yı dinle.', to: 'f2b', set: 'eda_test', adim: 'm6_duvar.eda' },
        { t: '“Eda, şu an konuşamam.” Kapat.', to: 'f2b', set: 'eda_kapat', guven: { eda: -1 } }] },

    f2b: { set: 'sokak', lines: [
      ['eda', 'Tamam. Akşam. Bir de şarap getir. Hayır, ben getiririm. Sen işsizsin. Ama anlatacaksın. Hepsini.', 'eda_acikla'],
      [N, 'Eda kapatırken “değişti mi gerçekten” diye mırıldanıyor. İnanmak istiyor. Eda insanların değişebileceğine inanır, ama önce kanıt ister. Finansçı.', 'eda_acikla'],
      ['eda', 'Ne biliyorum? Sarp her akşam annesini arıyor, ofisten, hoparlörde değil ama herkes duyuyor. “İyiyim anne” diyor. Hiç iyi değil. Hakan’la kapalı kapıdan çıkınca hep tuvalete gidiyor. Kötü biri değil. Korkak biri.', 'eda_test'],
      ['eda', 'Korkak biri tehlikelidir ama. Korkunca kim büyükse ona koşar. Şu an Hakan büyük. Sen değilsin. Dikkat et.', 'eda_test'],
      [N, 'Telefonu kapatıyorsun. Eda’nın sesi kesiliyor ama öfkesi telefonun içinde bir yerde kalıyor. Akşam bir mesaj gelecek, biliyorsun. Uzun bir mesaj. Paragraflı.', 'eda_kapat'],
      [N, 'Kaldırımda bir süre duruyorsun. Kristal Kule’nin otopark girişine beyaz bir araba yaklaşıyor. Bariyerin önünde değil, senin önünde yavaşlıyor. Duruyor.'],
      [N, 'Cam iniyor. Hakan Bey. Takım elbise, güneş gözlüğü, kulağında kablosuz kulaklık. Sana bakıyor, sonra karşıdaki kafeye, sonra yine sana.'],
      ['hakan', 'Günaydın {ad}. Kahve güzel mi orada? Ben hiç girmedim. Sarp da girdi galiba bu sabah. Gençler kafe sever.'],
      [N, 'Sarp’ı görmüş. Ya da biri söylemiş. Muhasebeden Seda camdan gördü, Eda gördü, kim bilir kim daha gördü. Bu caddede camlar göz gibi.'],
      ['hakan', 'Bu arada, tebligatınız geldi. Arabulucu. Çağlayan. Avukatın Nermin Tok, değil mi? Bizimki bilir onu. Sert kadınmış. İyi. Ben sert insanları severim. Görüşürüz.'],
      [N, 'Cam kalkıyor. Bariyer kalkıyor. Araba otoparkın karanlığına iniyor. Arkasında bir taksi korna çalıyor, yolu kapattığı için. Hakan Bey duymuyor. Kulaklığı var.'],
      [N, 'Kalbin hızlı. Ama bir şey fark ediyorsun: Hakan Bey ilk defa senin karşına arabadan, camın arkasından konuştu. Vapurda yanına oturmuştu. Şimdi camın arkasında. Mesafe koyuyor. Mesafe, korkunun ilk belirtisi.'],
      [N, 'Telefonun titriyor. SMS. İŞKUR. “İşsizlik ödeneğiniz hesabınıza yatırılmıştır.” Bir rakam. Küçük bir rakam. Ama Hakan Bey’in arabasının bir lastiğinden fazla. Bu da bir şey.', 'iskur'],
      [N, 'Telefonun titriyor. SMS. Banka. “Kart borcunuza ait gecikme faizi...” Okumadan siliyorsun. Okumasan da biliyorsun. Asgari ödedin, faiz işliyor. Hakan Bey’in arabası gibi. Durmadan.', 'asgari'],
      [N, 'Kafeye dönüyorsun. Kapının çanı. İçeri girmeden önce bir kere arkana bakıyorsun. Kristal Kule. Yirmi üçüncü kat. Bir pencerede biri el sallıyor. Eda. Kızgın ama el sallıyor.']],
      next: 'g6sira' },

    f3: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Kafeye dönüyorsun. Nevzat Bey köşede. Ama bugün gazetesi yok. Önünde bir zarf var. Takım elbisesi aynı, gri, ama kravatı yok. Kravatı katlanmış, zarfın yanında.'],
      [N, 'Yusuf fısıldıyor: “Bugün son günü. Bir iş bulmuş. Bir lojistik firmasında, müdür değil, uzman. Yarı maaş. Pazartesi başlıyor.” Sonra daha da alçak sesle: “Hanımına hâlâ söylemedi. Dört ay. Şimdi iş bulunca söylemeyecek. Hiç olmamış gibi.”'],
      [N, 'Nevzat Bey zarfı açıyor, kapatıyor, açıyor. İçinde bir iş sözleşmesi. Okuyor. Yine okuyor. Dört ay boyunca her sabah takım elbiseyle evden çıkmış bir adam, şimdi gerçekten bir işe gidecek. Ve kimse dört ayı bilmeyecek.'],
      [N, 'Nevzat Bey başını kaldırıp sana bakıyor. Sana ilk hafta “evdekine söyle” demişti. Şimdi kendisi söylemeyecek. Bunu biliyor. Senin bildiğini de biliyor.'],
      [N, 'Cebinde Tülin Hanım’ın verdiği kartvizit var. Mali müşavir. Netra’dan çıkanlar birbirini bulur. Belki Nevzat Bey’in de birine ihtiyacı var. Ya da belki hiç kimsenin hiçbir şeye karışmaması lazım.']],
      ipucu: 'Bir başkasının sırrına dokunmak, kendi sırrını hatırlamaktır. Yusuf bu kafede neye karışıp neye karışmadığını iyi bilir.',
      choices: [
        { t: 'Nevzat Bey’in masasına otur. “Söyleyin. Bu akşam. Ben söyledim, iyi geldi.”', to: 'f3b', set: 'nevzat_yardim', guven: { yusuf: +1 }, adim: 'm6_yan.nevzat' },
        { t: 'Karışma. Yusuf’a bir çay ısmarla Nevzat Bey için. Askıda.', to: 'f3b', set: 'nevzat_karisma' }] },

    f3b: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'Nevzat Bey’in karşısına oturuyorsun. Bir şey demiyor. Sen anlatıyorsun. Pazartesi akşamı mercimeği değil, sonraki günleri. Deniz’in yüzünü. Annenin bileziklerini. Yalan bittiğinde nasıl hafiflediğini.', 'nevzat_yardim'],
      [N, 'Nevzat Bey dinliyor. Sonra kravatını alıp cebine koyuyor. “Hanımım yirmi beş yıldır kravatımı bağlar” diyor. “Dört aydır ben bağlıyorum. Fark etmedi. Ya da etti ve sormadı.”', 'nevzat_yardim'],
      [N, 'Kalkıyor. Zarfı koltuğunun altına alıyor. Kapıda duruyor. “Bu akşam” diyor. “Ya da yarın. Bu hafta.” Sonra gidiyor. Kapının çanı. Yusuf defterini açıp bir şey yazıyor. Belki bir kalp.', 'nevzat_yardim'],
      [N, 'Yusuf’a bir işaret yapıyorsun. Yusuf askıdaki kavanozdan bir kâğıt çıkarıp Nevzat Bey’in masasına bir çay götürüyor. “Askıdan” diyor. Nevzat Bey bardağa bakıyor, sonra sana. Başını bir kere eğiyor.', 'nevzat_karisma'],
      [N, 'Nevzat Bey çayını bitirip kalkıyor. Kimseye bir şey demeden gidiyor. Kapının çanı. Takım elbise defterinin üçüncü çizgisi kapanıyor. Hikâyenin sonunu kimse bilmeyecek.', 'nevzat_karisma'],
      [N, 'Kafe öğleye doğru doluyor. Plazadan sel gibi insanlar. Yusuf tezgâhta koşturuyor. Sen bir ara tezgâhın arkasına geçip bardakları yıkıyorsun. Kimse senden istemedi. Ellerin sadece bir şey yapmak istedi, o kadar.'],
      [N, 'Yusuf dönüp bakıyor. “Hocam, ne yapıyorsun?” diyor. “Bardak” diyorsun. Yusuf bir şey demiyor. Ama gözleri bir şey diyor. Bir ortaklık bazen bir bardak yıkayarak başlar.'],
      [N, 'Yusuf’un telefonu çalıyor. Hoparlöre alıyor. Bir ses, kalın, Ege aksanlı, yüksek. Rıza Bey. Dayı. Edremit’ten.'],
      [N, '“Yusuf! O tabelayı indirdin mi? İndirmedin. Biliyorum indirmedin. Bak oğlum, biri daha soruyor dükkânı. Bir zincir kahveci. Dört yüz yetmiş veriyorlar. Dört yüz yetmiş!”'],
      [N, 'Yusuf’un yüzü düşüyor. Bir zincir kahveci. Sıfırıncı Kat’ın yerine yeşil logolu bir şey. Karton bardak. Askıda çay kavanozu yok. Saat yedi dakika geri değil, saniyesi saniyesine.'],
      ['yusuf', 'Dayı dur. Bir dakika. Benim bir ortağım olabilir. Belki. Hocam burada. Konuş istersen.', 'kafe_ilgi'],
      ['yusuf', 'Dayı dur. Bir food truck fikri var, hocamla. O olursa ben zaten giderim, sen sat. Ama hocam belki dükkânı da...', 'foodtruck'],
      ['yusuf', 'Dayı dur. Bana biraz zaman ver. İki hafta. Ne olur.', 'kafe_gec'],
      [N, 'Yusuf telefonu sana uzatıyor. Ekranda “Dayım” yazıyor ve bir fotoğraf: bıyıklı bir adam, bir zeytin ağacının önünde, elinde bir bardak çay. Kafenin bardaklarından biri. İnce belli.'],
      [N, '“Alo?” diyor Rıza Bey. “Kimsin sen? Yusuf’un ortağı mısın? Paran var mı? Yoksa sen de Yusuf gibi hayal mi satıyorsun?”']],
      ipucu: 'Bir dayıyla telefonda konuşulan şey bir sözleşme değil. Ama Yusuf’un yüzü sözleşmeden daha ağır.',
      choices: [
        { t: '“Rıza Bey, bana iki hafta verin. Arabuluculuğum bitsin, konuşalım.”', to: 'f4', set: 'kafe_bekle', guven: { yusuf: +1 }, adim: 'm6_yan.riza' },
        { t: '“Rakamları konuşalım. Ciro, kira, borç. Excel’e dökeceğim.”', to: 'f4', set: 'kafe_rakam', guven: { yusuf: +1 }, adim: 'm6_yan.riza' },
        { t: '“Rıza Bey, ben ortak değilim. Yusuf’a şans verin sadece.”', to: 'f4', set: 'kafe_hayir' }] },

    f4: { set: 'vapur', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Rıza Bey bir an susuyor. “İki hafta” diyor. “Zincirciye de iki hafta derim. Ama on beşinci gün kim önce gelirse.” Yusuf telefonu alıp sana sarılıyor. Önlüğü un kokuyor.', 'kafe_bekle'],
      [N, 'Rıza Bey güldü mü, öksürdü mü anlamıyorsun. “Excel” diyor. “Benim kafemi Excel’e mi dökeceksin? Dök bakalım. Yirmi yıllık defterim var, ondan iyi mi?” Yusuf arkada ellerini çırpıyor, sessizce.', 'kafe_rakam'],
      [N, 'Rıza Bey uzun bir “hmm” çekiyor. “Yusuf’a şans” diyor. “Şans bedava değil.” Ama telefonu kapatmadan önce “iki hafta” diyor. Yusuf bir şey anlamıyor ama gülümsüyor.', 'kafe_hayir'],
      [N, 'Akşam altı buçuk. Karaköy iskelesinde Deniz’le buluşuyorsunuz. Deniz’in fikri: “Bir akşam her şeyi unutalım. Vapur, balık ekmek, köprü. Turist gibi.”'],
      [N, 'Kadıköy vapuru. Üst güverte değil, içerisi, soğuk. Deniz cam kenarında, sen yanında. Elinde bir çay, tepside simit. Haydarpaşa ışıklı, Kız Kulesi ışıklı, Sarayburnu karanlık.'],
      [N, 'Deniz başını omzuna koyuyor. İki haftadır ilk defa bir şey konuşmadan, bir şey hesaplamadan yan yanasınız. Vapurun motoru homurdanıyor. Martılar ışığın içinde.'],
      [N, 'Karşıdan bir vapur geçiyor, ışıkları suda titriyor. Bir çocuk güvertede martılara simit atıyor. Hakan Bey’in vapurdaki çocuğu değil. Başka bir çocuk. Ama martılar aynı. Martılar hep aynı, her vapurda, her akşam.'],
      [N, 'Deniz telefonunu çıkarıp bir fotoğraf çekiyor. Sen, cam, arkanda Kız Kulesi. “Bunu sakla” diyor. “İki hafta sonra bakarsın. Ya güleriz ya ağlarız. İkisi de iyidir.”'],
      ['deniz', 'Biliyor musun, bugün bir müşteri bana “nişanlın ne iş yapıyor” diye sordu. Ben “şu an karar veriyor” dedim. Güldüler. Ama ciddiydim.'],
      [N, 'Telefonun titriyor. Pınar Hanım. Akşam altı otuz beşte bir İK uzmanı arıyorsa ya çok iyi haber ya çok kötü haber. Açıyorsun.'],
      ['pinar', 'Kusura bakmayın, mesai saati dışında. İyi bir haberim var. Genel müdürümüz sizinle tanışmak istiyor. Önümüzdeki hafta. İkinci görüşme. Referans süreci... devam ediyor, ona ayrıca değineceğim.'],
      [N, 'Genel müdür. Hakan Bey’in arkadaşı. İkinci görüşme. Referans süreci devam ediyor. Pınar Hanım’ın sesi pozitif ama “devam ediyor” kelimesinin altında bir gölge var.', 'ref_hakan'],
      [N, 'Genel müdür. İkinci görüşme. Eda’nın abartılı referansı işe yaramış olmalı. “Netra’nın en iyisi.” Eda bunu bir gün sana kahve borcu olarak geri isteyecek.', 'ref_eda'],
      [N, 'Pınar Hanım kapatmadan önce bir şey ekliyor: “Selim Bey hâlâ sizin vakadan bahsediyor. Mükerrer kayıtları düzelttik bu arada. Satış rakamımız düştü ama doğru oldu.” Doğru oldu. Bu cümleyi bir şirketten duymak yeni bir şey.'],
      [N, 'Telefonu kapatıp Deniz’e söylüyorsun. Deniz’in gözleri parlıyor. Sonra bir an bir şey düşünüyor. Sonra sana dönüyor.'],
      [N, 'Deniz bir süre suya bakıyor. Vapurun açtığı köpüklü iz geride kalıyor, karanlıkta beyaz bir yol gibi. Gelen yol mu, giden yol mu, buradan anlaşılmıyor.'],
      ['deniz', 'Peki şimdi. Dürüst cevap. Fırat mı istiyorsun? Yoksa Yusuf’un kafesi mi? Yoksa sadece o adamın, Hakan’ın, yenilmesi mi? Hepsini istiyorsun biliyorum. Ama bir tanesini seç. Sadece bana söyle. Kimseye değil.']],
      ipucu: 'Deniz bir şey seçmeni istemiyor aslında. Hangi hayatın içinde onu nereye koyduğunu duymak istiyor.',
      choices: [
        { t: '“Hangisi olursa olsun, seninle. Bunu seçiyorum.”', to: 'f4b', set: 'ruya_ortak', guven: { deniz: +1 } },
        { t: '“Fırat. Güvenli. Kira, kart, düğün. Önce ayağa kalkalım.”', to: 'f4b', set: 'secim_firat' },
        { t: '“Kafe. Deli bir fikir. Ama ilk defa bir şey benim olur.”', to: 'f4b', set: 'secim_kafe', guven: { yusuf: +1 } }] },

    f4b: { set: 'vapur', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Deniz gülüyor. “Kaçamak cevap” diyor. “Ama güzel kaçamak.” Elini tutuyor. Vapur Kadıköy’e yanaşırken ikiniz de kalkmıyorsunuz. Herkes iniyor. Siz son iniyorsunuz.', 'ruya_ortak'],
      [N, 'Deniz başını sallıyor. “Mantıklı” diyor. Sonra bir süre sessiz. “Mantıklı olan hep doğru mu?” diye soruyor, kendine. Cevap beklemiyor.', 'secim_firat'],
      [N, 'Deniz uzun uzun bakıyor. Sonra çantasından bir kalem çıkarıyor, peçetenin üstüne bir şey çiziyor. Bir tezgâh, bir pencere, bir avize. Küçük bir avize. “Kafeye de avize lazım” diyor.', 'secim_kafe'],
      [N, 'Kadıköy’de iniyorsunuz ama eve gitmiyorsunuz. İskelenin arkasında balık ekmekçiler. Dumanlı tezgâhlar, yağlı kâğıtlar, turşu suyu. İki balık ekmek, iki turşu suyu. Kırk dakikada iki haftanın en ucuz ve en iyi yemeği.'],
      [N, 'Deniz turşu suyunu yudumlarken burnunu buruşturuyor. Her seferinde. Ama her seferinde içiyor. Sekiz yıldır aynı. Bazı alışkanlıklar bir ilişkinin temel taşı gibi: kimse görmez ama hepsi taşır.'],
      ['deniz', 'Annem aradı bugün. Düğünü sordu. Ne dedim biliyor musun? “Anne, haziranda düğün var, ama düğünden önce bir hayat var.” Annem anlamadı. Ben de anlamadım. Ama söyledim.', 'dugun_ayni'],
      ['deniz', 'Annem aradı bugün. Ertelemeyi kabullenmiş. “Bir yılda daha iyi salon bulursunuz” dedi. Annem her şeyi bir salon meselesine çevirir. Ama kırk bini geri istemedi. Bir şey demedi bile.', 'dugun_ertele'],
      ['deniz', 'Annem aradı bugün. Balkonu sordu. “Kaç kişi sığar?” dedi. “Yirmi” dedim. “Yirmi kişilik akraban mı var senin?” dedi. Sonra güldü. Sonra “ben de geleyim” dedi. Bu evet demek.', 'dugun_kucuk'],
      [N, 'Deniz’in elinde balık ekmeğin yağlı kâğıdı. Kâğıdı katlıyor, katlıyor, küçük bir kare yapıyor. Nermin Hanım’ın nane şekeri kâğıdı gibi. Herkes bu şehirde düşünürken kâğıt katlıyor.'],
      [N, 'Yanınızdan bir sokak müzisyeni geçiyor, akordeonla. Bir şarkı çalıyor. Hangi şarkı olduğunu bilmiyorsun. Deniz biliyor. Mırıldanıyor. Sana da öğretmeye çalışıyor. Yanlış söylüyorsun. Deniz gülüyor.'],
      [N, 'Eve yürüyorsunuz. Bahariye’den. Vitrinlerde yılbaşı süsleri başlamış. Kasımın sonu. Bir dükkânın camında “Yeni yıl, yeni sen!” yazıyor. Yeni sen. Eski sen iki hafta önce bir kutuyla Maslak’tan çıktı.']],
      next: 'g6ara' },

    // Mini oyun (sıra): Sarp’ın anlattığı Kasım planı, kapının önünde, unutmadan.
    g6sira: { set: 'kafe', lines: [
      [N, 'Kapının önünde, çanın altında duruyorsun. Sarp’ın anlattıkları bir saat sonra birbirine karışacak. Telefonun not defterini açıyorsun.'],
      [N, 'Hakan Bey’in planı bir saat gibi. Dişlilerden biri yerinde değilse hiçbiri dönmez.']],
      ipucu: 'Önce sisteme girilir, sonra yıl kapanır, sonra prim hesaplanır. İptal ancak prim yazıldıktan sonra gelir.',
      oyun: { tur: 'sira', soru: 'Sarp’ın anlattığı Kasım planını sırala. İlk adımdan başla.', hata: 2,
        kartlar: ['27-30 Kasım: altmış sözleşme Sarp’ın adıyla sisteme', '30 Kasım: mali yıl kapanır', 'Yıllık prim brüt rakamdan hesaplanır', 'Aralığın ilk haftası: “müşteri vazgeçti”'],
        sonucMetni: { dogru: 'Dört satır. Bir saatin dişlileri gibi. Biri ötekini çeviriyor.', yanlis: 'İptaller kapanıştan önceye düştü. Öyle olsa Hakan Bey’in planı çalışmazdı. Ama senin notun da çalışmıyor.' } },
      choices: [
        { t: 'Kasım planını sırasıyla yazdın.', to: 'g6sira_iyi', sonuc: 'dogru', set: 'g6_plan_tam', adim: 'm6_duvar.plan' },
        { t: 'Plan kafanda karıştı.', to: 'g6sira_kotu', set: 'g6_plan_karisik' }] },

    g6sira_iyi: { set: 'kafe', lines: [
      [N, 'Dört satır. Altına bir satır daha ekliyorsun: “Geçen yıl da aynısı. Elli iki giriş, kırk dokuz iptal.” Not artık bir dosya gibi duruyor.'],
      [N, 'Notu kimseye göndermiyorsun. Telefonda kalıyor, kilitli. Bazı notlar bir kişide durunca güvende.']],
      next: 'g6yusuf' },

    g6sira_kotu: { set: 'kafe', lines: [
      [N, 'Notu okuyorsun: iptal, sonra kapanış, sonra prim. Böyle olsa Hakan Bey zarar ederdi. Hakan Bey hiç zarar etmez.'],
      [N, 'Düzeltmeye kalkıyorsun, kapı açılıyor, biri çıkıyor, çan çalıyor. Not yarım kalıyor. Sonra bakarsın.']],
      next: 'g6yusuf' },

    // Eda kafenin telefonunu arar; Yusuf hoparlöre alır. Oyuncu çoğunlukla susar, tepkiyle katılır.
    g6yusuf: { set: 'kafe', on: ['yusuf'], lines: [
      [N, 'İçeride Yusuf süt köpürtüyor. Kafenin sabit telefonu çalıyor. Yusuf ahizeyi omzuyla kulağına sıkıştırmaya çalışıyor, sonra vazgeçip hoparlöre basıyor.'],
      ['eda', 'Sıfırıncı Kat mı? Ben Eda. Vanilyalı. O orada mı?'],
      ['yusuf', 'Kim? Hocam mı? Burada. Karşımda. Sizi duyuyor.'],
      ['eda', 'Duymasın. Yani duysun ama cevap vermesin. Yusuf, bana bak. Sarp sabah ne içti?'],
      ['yusuf', 'Bir şey sipariş etmedi. Ben yine de çay koydum. Bir dikişte yarısını içti, dili yandı, sesini çıkarmadı.'],
      ['eda', 'Sesini çıkarmadı mı? Sarp ofiste kahvesi ılıksa İK’ya mail atar. Dili yanıp susuyorsa bir şey var.'],
      [N, 'Yusuf sana bakıp kaşlarını kaldırıyor. Sen omuz silkiyorsun. Hattın öbür ucunda Eda’nın klavyesi tıkırdıyor. Bir yandan yazıyor, bir yandan sorguluyor.'],
      ['yusuf', 'Eda, bu soruları niye bana soruyorsun? Kendisi burada.'],
      ['eda', 'Çünkü ona sorarsam doğruyu söyler, ben de kızarım. Sana sorarsam sen de doğruyu söylersin ama sana kızamam.'],
      ['yusuf', 'Bu mantık nerede öğretiliyor? Ben de öğrenmek istiyorum.'],
      ['eda', 'Finansta. Altı yıl. Neyse. Vanilya şişesi duruyor mu?'],
      ['yusuf', 'Duruyor.'],
      [N, 'Eda bir süre bir şey demiyor. Sonra sesi alçalıyor. Hoparlörden gelen ses yine de bütün kafeye yayılıyor, köşedeki adam bile başını kaldırıyor.'],
      ['eda', 'Ona söyle. Akşam şarabı ben getiriyorum. O da börek alsın. Yapamaz, alsın.', 'eda_acikla'],
      ['eda', 'Ona söyle. Kızgınım. Ama gitmiyorum. Bunu da söyle. Önce kızgınlığı söyle.', 'eda_kapat'],
      ['eda', 'Ona söyle. Sarp’ı izliyorum. Bir şey görürsem yazarım. Sarp’a da söyleme, izlediğimi.', 'eda_test'],
      [N, 'Hat kapanıyor. Yusuf ahizeyi yerine koyuyor. Köpürttüğü süt sönmüş. “Hocam” diyor, “sizin ofiste herkes böyle mi konuşur?”']],
      tepki: [
        { satir: 2, secenekler: [{ t: '(el salla)', y: 1, ifade: 'gulumse', cevap: 'El sallıyor Eda. Görüntülü değil ama.' }, { t: '(sus)', y: 0 }, { t: '(başını salla: yok de)', y: -1, cevap: 'Hocam, yalan söyletme bana.' }] },
        { satir: 9, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme hocam, ciddiyim.' }, { t: '(omuz silk)', y: 0 }, { t: 'Öğrenme.', y: -1, cevap: 'Geç kaldın hocam, öğrendim bile.' }] }],
      next: 'f3' },

    // Mini oyun (ara): gece, apartmanın önü; Deniz’in anahtarı yok.
    g6ara: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Hasanpaşa. Apartmanın önü. Deniz çantasını karıştırıyor. Sonra ceplerini. Sonra senin ceplerini.'],
      ['deniz', 'Anahtar yok. Balık ekmekçide peçete ararken çıkardım. Orada mı kaldı? Yok, burada düştü. Eminim burada.'],
      [N, 'Saat on bir. Sokak lambası titriyor. Cevdet Bey’in ışığı yanıyor. Onu bu saatte aramak, kira pazarlığını baştan kaybetmek demek.']],
      ipucu: 'Bir anahtar düştüğü yerde değil, yuvarlandığı yerde bulunur. Rögar kapağına bakmak cesaret ister, umut değil.',
      oyun: { tur: 'ara', soru: 'Deniz’in anahtarı bu sokakta bir yerde. Bul.', gerek: 2, hak: 2,
        noktalar: [
          { yer: 'araba', ad: 'Brandalı araba', t: 'Arabanın tekerleğinin dibinde bir anahtarlık. Ucunda minicik plastik bir kaktüs. Bütçe’nin ikizi. Deniz’in.' },
          { yer: 'golge', ad: 'Duvarın gölgesi', t: 'Gölgede bir kedi. Ağzında Deniz’in eldiveni. Kedi bırakmıyor, sen çekiyorsun, kedi bırakıyor. Kazandın.' },
          { yer: 'rogar', ad: 'Rögar kapağı', bos: true, t: 'Rögar kapağı. Anahtar buraya düştüyse artık belediyenin anahtarı.' },
          { yer: 'pencere', ad: 'Karşı pencere', bos: true, t: 'Karşı pencerede bir teyze. “Kaybettiniz mi?” diye fısıldıyor. “Ben de kaybetmiştim. Otuz yıl oldu, bulamadım.” Neyi, söylemiyor.' },
          { yer: 'kaldirim', ad: 'Kaldırım', bos: true, t: 'Kaldırımda bir şişe kapağı. Anahtar gibi parlıyor. Anahtar değil.' }],
        sonucMetni: { tamam: 'Deniz anahtarlığı havaya kaldırıyor. Kaktüs sallanıyor. “Bütçe kurtardı” diyor.', eksik: 'Sokak bitti, umut bitti. Cevdet Bey’in ışığı hâlâ yanıyor.' } },
      choices: [
        { t: 'Anahtarı buldun.', to: 'g6ara_iyi', sonuc: 'tamam', set: 'g6_anahtar', adim: 'm6_duvar.anahtar' },
        { t: 'Anahtar yok. Cevdet Bey’in zilini çalıyorsun.', to: 'g6ara_kotu', set: 'g6_cevdet_gece' }] },

    g6ara_iyi: { set: 'sokak', mood: 'gece', on: ['deniz'], lines: [
      ['deniz', 'Bütçe’nin ikizi kurtardı. Bunu da duvara yazacağım. Delil değil ama moral.'],
      [N, 'Merdivenleri sessizce çıkıyorsunuz. Cevdet Bey’in kapısının önünden geçerken Deniz parmak uçlarına kalkıyor. Sen de. İki hırsız gibi, kendi evinize.']],
      next: 'f5' },

    g6ara_kotu: { set: 'apartman', mood: 'gece', on: ['deniz', 'cevdet'], lines: [
      [N, 'Cevdet Bey kapıyı pijamayla açıyor. Çizgili. Üstünde bir hırka. Elinde yedek anahtar, sanki zilden önce hazırlamış.'],
      ['cevdet', 'Uyumuyordum zaten. Murat’ın düğün listesine bakıyordum. Yüz seksen kişi. Yüz sekseni ben nereden tanıyorum?'],
      ['deniz', 'Çok özür dileriz Cevdet Bey. Anahtarı balık ekmekçide...'],
      ['cevdet', 'Balık ekmek. Turşu suyu da içtiniz. Kokusundan belli. Al. Yarın getirirsin.'],
      [N, 'Anahtarı alırken Cevdet Bey bir an elini tutuyor. “Yarın sabah bir uğrayacağım” diyor. “Murat’la.” Sonra kapıyı yavaşça kapatıyor.']],
      tepki: [{ satir: 1, secenekler: [{ t: 'Hahaha!', y: 1, ifade: 'kahkaha', cevap: 'Gülme. Yarısı Murat’ın kayınpederinin akrabası.' }, { t: '(özür dile)', y: 0 }, { t: 'Geç oldu ama.', y: -1, ifade: 'saskin', cevap: 'Geç oldu. Ama zili çalan sizsiniz.' }] }],
      next: 'f5' },

    f5: { set: 'ev', on: ['deniz', 'cevdet'], lines: [
      [N, 'Cumartesi sabahı. Kapı zili. Saat on. Cevdet Bey. Arkasında iki kişi. Bir genç adam, otuz yaşlarında, Cevdet Bey’in genç hâli. Bir de bir genç kadın, elinde bir metre.'],
      ['cevdet', 'Kusura bakma, haber vermeden. Murat ile nişanlısı. Evi görmek istediler. Sadece bakacaklar. Bir şey değil.'],
      [N, 'Cevdet Bey sana bakıp bir an gözünü kırpıyor. Dün geceki pijamayı, yedek anahtarı Murat’a hiç anlatmamış belli.', 'g6_cevdet_gece'],
      [N, 'Cevdet Bey sulama kabı yerine bu sefer bir paket getirmiş. Pastaneden. Kurabiye. Kötü haberi tatlıyla getirmek öğretmen alışkanlığı. Karne gününde de öyle yapardı herhalde.'],
      [N, 'Murat elini sıkıyor. Nişanlısı metreyi açıyor. Salona giriyor. Duvarı ölçüyor. Senin duvarını. Deniz pijamayla kapıda, kahve bardağı elinde. İkinci kez bir kahve bardağıyla travma yaşıyor.'],
      [N, 'Nişanlı kız ölçüyor ve not alıyor. “Buraya bir konsol” diyor Murat’a. “Şuraya da büyük bir ayna.” Deniz bunu duyuyor. Deniz’in yüzünde bir iç mimarın acısı. Kendi salonunda başkasının konsolu.'],
      [N, 'Murat nisanda evlenecek, biliyorsun. Cevdet Bey nisanda dedi. Ama bu ölçüm bir nisan ölçümü değil. Bu bir “yakında” ölçümü.', 'kira_cikis'],
      [N, 'Cevdet Bey’e ocak zammını kabul ettin. Ama şimdi ev ölçülüyor. Zam kabul edilmiş bir evin duvarları başkasının metresiyle ölçülüyor.', 'kira_kabul'],
      [N, 'Cevdet Bey’e üç ay peşin teklif ettin. Cevdet Bey “bakarız” dedi. Bu sabahki ölçüm, o “bakarız”ın cevabı mı?', 'kira_erte'],
      [N, 'Deniz nihayet konuşuyor, çok kibar bir sesle: “Orası taşıyıcı duvar, konsol için delmeyin.” Nişanlı kız metreyi indiriyor. Deniz’in mesleği ilk defa evini savunuyor.'],
      [N, 'Murat babasına bir şey fısıldıyor. Cevdet Bey başını sallıyor. Kimse ne dediğini duymuyor. Ama Murat’ın yüzü mahcup. Belki “baba, ayıp” dedi. Belki “baba, güzel ev” dedi. İkisi de aynı yüzü yapar.'],
      [N, 'Pencerenin kenarında Bütçe. Nişanlı kız kaktüsü görüyor, “ay ne şirin” diyor, dokunmaya uzanıyor. Bütçe ikinci kez birini savunuyor. Kız elini çekiyor, “ay” diyor.'],
      [N, 'Murat sana bakıyor. Mahcup. Babasının yanında bir şey diyemiyor. Nişanlısı bir şey diyor ama. “Siz ne zaman çıkıyorsunuz?” Doğrudan. Metre hâlâ elinde.']],
      sure: 9,
      ipucu: 'Bir ev bir sözleşmeden daha fazlasıdır. Ama kibar olmak da bir sözleşme imzalamak değildir.',
      choices: [
        { t: 'Kibar ol. “Daha konuşmadık. Ama hayırlı olsun. Kahve?”', to: 'f6', set: 'murat_kibar', varsayilan: true },
        { t: '“Kira sözleşmemiz eylüle kadar. Şimdilik bir yere çıkmıyoruz.”', to: 'f6', set: 'murat_sinir' },
        { t: 'Deniz’i göster: “O iç mimar. Kartını alın, konsolu o çizsin.”', to: 'f6', set: 'murat_kart', guven: { deniz: +1 } }] },

    f6: { set: 'ev', mood: 'gece', on: ['deniz'], lines: [
      [N, 'Kahve yapıyorsun. Dört fincan. Cevdet Bey şaşırıyor, sonra oturuyor. Murat oturuyor. Nişanlı kız metreyi bırakıp oturuyor. On dakika kahve, havadan sudan. Kimse çıkış tarihi konuşmuyor. Kibar bir ateşkes.', 'murat_kibar'],
      [N, 'Cevdet Bey gözlüğünü düzeltiyor. “Eylül” diyor, “doğru.” Fizik öğretmeni kuralı bilir. Murat başını sallıyor. Nişanlı kız metreyi yavaşça kapatıyor. Tık. Bir sözleşme kadar net bir ses.', 'murat_sinir'],
      [N, 'Deniz bir an donuyor. Sonra kartını cebinden çıkarıyor. Pijamanın cebinden. Deniz pijamada bile kartvizit taşır. Nişanlı kız kartı alıyor, okuyor, “aa” diyor. “Ataşehir’de mi? Biz de oralarda bakıyoruz aslında!”', 'murat_kart'],
      [N, 'Nişanlı kız Deniz’le konsol konuşmaya başlıyor. Murat sana bakıp omuz silkiyor. Cevdet Bey gülüyor. Belki Murat’ın evi Ataşehir’de olur. Belki bu ev sizin kalır. Bir kartvizit bir kira sözleşmesinden güçlü olabilir.', 'murat_kart'],
      [N, 'Misafirler gidiyor. Kapı kapanıyor. Deniz kapıya yaslanıp gözlerini kapatıyor. “Benim salonum” diyor. “Benim duvarım.” Sonra gözlerini açıyor. “Bizim.”'],
      [N, 'Akşam. Eda geliyor. Elinde bir şişe şarap ve bir tepsi börek. Eda börek yapmaz. Annesi yapmış. Annesine “arkadaşım işsiz” demiş. Eda’nın annesi işsiz insanlara börek yapar.', 'eda_acikla'],
      [N, 'Akşam Eda’dan uzun bir mesaj geliyor. Paragraflı. İlk cümle: “Sana kızgın değilim.” Son cümle: “Ama biraz kızgınım.” Arada dört paragraf. Eda’nın kızgınlığı bile organize.', 'eda_kapat'],
      [N, 'Akşam Eda’dan kısa bir mesaj geliyor: “Sarp’ı izliyorum. Bir şey görürsem söylerim. Sen de bana söyle.” Eda bir ittifak kuruyor. Kimseye güvenmeyen bir ittifak.', 'eda_test'],
      [N, 'Eda börekten sonra şarabı açıyor. Deniz’le Eda ilk defa bu kadar uzun konuşuyor. Altı yıldır birbirlerini düğün davetiyesi listesinden tanıyorlardı. Şimdi iki saatte kardeş oluyorlar. Ortak düşman, en hızlı arkadaşlık uygulaması.', 'eda_acikla'],
      ['eda', 'Bak Deniz, bir şey söyleyeyim. Altı yıl bu insan benim yanımda oturdu. Kimse bilmiyordu ama Netra’nın bütün rakamları bunun parmaklarından geçti. Hakan bunu bildiği için korkuyor. Korkan adam kovar.', 'eda_acikla'],
      [N, 'Gece. Deniz salonun halısına oturuyor, bir paket yapışkan not açıyor. Turuncu, sarı, pembe. Deniz bir iç mimar. Her projeye bir duvar panosuyla başlar. Bu gece proje sensin.'],
      ['deniz', 'Hadi. Ne var elimizde? Her şeyi yaz. Ben duvara yapıştırayım. Böyle görmezsek kafamızda kalır, kafada kalan şey de büyür.'],
      [N, 'İlk not: “Fesih yazısı. Pozisyon kaldırıldı.” Deniz turuncuya yazıp duvarın ortasına yapıştırıyor. “Bu bizim yalanımız” diyor. “Onların yani.”'],
      [N, 'İkinci not: “İlan. Aynı pozisyon. İki gün sonra.” Deniz bunu turuncunun hemen yanına yapıştırıyor, bir ok çiziyor. “Bu onu yıkıyor” diyor. Bir iç mimar bir duvarı yıkmayı sever.', 'delil_ilan'],
      [N, 'İkinci not boş kalıyor. İlan. Sende yok. Kapattın. Deniz boş bir sarı kâğıdı duvara yapıştırıyor, üstüne bir soru işareti. “Bulacağız” diyor.', '!delil_ilan'],
      [N, 'Üçüncü not: “Eylül maili. 17.48. Gülen yüz.” Deniz gülen yüzü kendisi çiziyor. Biraz kötü çiziyor. Gülen yüz bu sefer tehditkâr görünüyor.', 'delil_soru_maili'],
      [N, 'Dördüncü not: “İptal listesi. 41’in 38’i.” Deniz rakamları büyük yazıyor. “Bu çok iyi” diyor. “Bu rakam kendi kendine konuşuyor.”', 'delil_iptal'],
      [N, 'Beşinci not: “Prim tablosu. Brüt. İptaller düşülmemiş.” Pembe. Deniz pembeyi en önemli şeylere ayırır. Duvarın en üstüne yapıştırıyor.', 'delil_prim'],
      [N, 'Altıncı not: “Vapur. 24 dakika.” Deniz bunu yazarken duruyor. “Dinletmeyecek misin?” diyor. “Nermin Hanım yasakladı” diyorsun. Deniz notu yine de yapıştırıyor. “Yasak olan şey duvarda durabilir.”', 'delil_kayit'],
      [N, 'Bir not daha: “27-30 Kasım. Altmış sözleşme. Aralıkta iptal.” Cuma sabahı kafenin kapısında yazdığın sıra. Deniz onu duvarın ortasındaki boşluğa yapıştırıyor.', 'g6_plan_tam'],
      [N, 'Sarp’ın planı için bir not yazmaya kalkıyorsun. Sıra kafanda karışık. Deniz kalemi uzatmış bekliyor. Duvarın ortasındaki boşluk boş kalıyor.', 'g6_plan_karisik'],
      [N, 'Deniz köşeye yeşil bir not daha yapıştırıyor: “Bütçe’nin ikizi. Anahtar.” Delil değil, moral.', 'g6_anahtar'],
      [N, 'Telefonun titriyor. Eda’dan bir dosya: “Sıfırıncı Kat finans taslak v1.xlsx.” Peçete büyümüş, Excel olmuş.', 'g5_eda_finans'],
      [N, 'Duvara bakıyorsunuz. Renkli kâğıtlar, oklar, bir gülen yüz. Bir dedektif dizisi gibi. Ama ortada bir ceset yok. Sadece bir kaktüs, bir avize ve bir adamın beyaz arabası.'],
      ['deniz', 'Biliyor musun, bu duvar güzel oldu. Bunu çerçeveletip asalım. Kazanırsak salona, kaybedersek tuvalete.'],
      [N, 'Gece on bir. Deniz uyuyor. Telefonunda Sarp’ın gönderdiği tablo. Prim matrahı. Brüt satış. İptaller düşülmemiş. Hakan Akın, en üstte.', 'delil_prim'],
      [N, 'Gece on bir. Deniz uyuyor. Telefonunda hiçbir tablo yok. Sadece Sarp’ın söyledikleri. Altmış bayi. Otuz Kasım. Söz, kâğıdın yanında hafif kalır, Nermin Hanım demişti.', '!delil_prim'],
      [N, 'Pazartesi sabahı, dokuz. Kapı zili. Cevdet Bey. Bu sefer metre yok. Elinde bir zarf var. Kalın, kahverengi, köşesinde bir mühür.'],
      ['cevdet', 'Bu sabah geldi. Noterden. Sen yoktun, ben imzaladım. Kusura bakma, açmadım. Ama mühür noterin mührü. Hayırdır inşallah?'],
      [N, 'Zarfı alıyorsun. Ağır değil ama elinde ağır. Bir noter zarfı, bir apartman kapısında, pazartesi sabahı. Bu üçü yan yana gelince iyi bir şey çıkmaz. Takvim davetinden sonra bu ayın ikinci üçlüsü.'],
      [N, 'Deniz arkandan geliyor, pijamasıyla, elinde kahve. Zarfı görüyor. Kahvesini bırakıyor. Bu evde kahve bardakları kötü haberlerin habercisi oldu.'],
      [N, 'Zarfın üstünde gönderen: Netra Ödeme Sistemleri A.Ş., vekili Av. Kerem Sayın. Konu: İhtarname.'],
      [N, 'Cevdet Bey kapıda duruyor. Gitmiyor. Zarfın içinde ne olduğunu merak ediyor. Bir fizik öğretmeni deney sonucunu beklemeden laboratuvardan çıkmaz.']],
      son: true,
      gelecek: 'Gelecek bölüm: Noterden Gelen Zarf. Bir ihtarname, bir avukatın nane şekeri ve Çağlayan Adliyesi’nde ilk arabuluculuk toplantısı. Karşı tarafın avukatı genç, kibar ve çok tehlikeli. Ve koridordaki çay makinesinin önünde Burcu Hanım ilk kez gerçek bir şey söylüyor.' }
  }
};
