# İK Seni Çağırıyor (eski adı Yaka Kartı) · yazılmış bölümler, bayraklar ve kanon

Hikâye: id 'maslak', klasör src/stories/maslak/, kategori 'gundelik'. Gündelik dram + mizah; doğaüstü/mafya yok.
Ana listeye (src/stories/index.js) EKLENMEDİ. Test: `EK_HIKAYE=src/stories/maslak/index.js SADECE_HIKAYE=maslak npm test`.
Yeni bölüm yazan önce bunu, sonra docs/YAZIM_REHBERI.md, docs/MANTIK_VE_SOKAK_DILI.md ve önceki bölüm dosyalarını okur.

## Ölçerler (0-5, başlangıç 2)
- deniz (kalp): nişanlın.
- eda (güven), yusuf (güven), anne (güven, "Annen").

## Dünya
- Netra Ödeme Sistemleri: Maslak, Kristal Kule (32 kat cam), 23. kat. Hollandalı ana şirket; mali yıl 30 Kasım'da kapanır, yıllık prim o rakamdan.
  Toplantı odası "Boğaziçi": Boğaz görünmez, karşı plazanın otoparkı görünür. Mavi kordonlu yaka kartı. Turnike.
- Oyuncu ({ad}): Netra'da 6 yıl 4 ay, satış operasyon. Haftalık raporu "Pazartesi.xlsm" makrosuyla döker (şifre Pamuk2019; çocukluk kedisi Pamuk). Masadaki kaktüsün adı Bütçe.
  En alttaki yorum satırı: "Bunu okuyan kişi bana bir çay borçlu."
- Usulsüzlük: Hakan Bey'in ekibi çeyrek sonlarında küçük esnafa POS sözleşmesi girer, iki hafta sonra "müşteri vazgeçti" diye iptal eder. Q3: 41 sözleşmenin 38'i. Prim iptaller düşülmeden hesaplanır.
  12 Eylül 17.48 oyuncunun maili: "...Bunlar prime dahil mi?" Cevap 22.14: "Yüz yüze konuşalım :)" Hiç konuşulmadı.
- Fesih: 2 Kasım Pazartesi 09.30. "Yeniden yapılanma nedeniyle pozisyonunuz kaldırılmıştır." Kıdem + 8 hafta ihbar + 14 gün izin. İkale/ibra teklifi: +2 brüt maaş, 14 gün geçerli. Oyuncu ikaleyi İMZALAMADI (her yolda).
  Eda'nın duyumu: oyuncunun adı listeye sonradan, en sona eklenmiş. Aynı gece Sarp "Satış Operasyon Ekip Lideri" oldu; Hakan "Gurur duyuyoruz 👏".
- Sıfırıncı Kat: Kristal Kule'nin karşısında, 12 katlı eski beton plazanın altında küçük kafe. 6 masa, saat 7 dakika geri. Yusuf işletiyor, dükkân dayısının (Rıza). Yusuf herkese "hocam" der. "Kahve mesai içindir, çay mesaiden sonra." 07.30'da açar.
- Ev: Kadıköy Hasanpaşa, kiralık; kira 38 bin, ayın beşinde. Ev sahibi Cevdet Bey (1. katta oturur). Yol: Uzunçayır metrobüs → Zincirlikuyu → M2 → İTÜ-Ayazağa.
- Para: kart limiti 100 bin; Deniz 2 Kasım sabahı düğün salonu kaporası 60 bini oyuncunun kartından çekti. Düğün 14 Haziran, cumartesi, avizeli salon.
- Annen Bursa'da, babanla; her akşam 20.00'de arar. Kuzen Selin bankada müdür yardımcısı oldu (teyzenin gururu).

## Karakterler
- Deniz: nişanlı, iç mimar (Ataşehir). Avize zaafı. Kutlamaları mercimek çorbasıyla yapar. Üç ünlemi düğüne saklar.
- Eda: finans, bordro masasından geçer; her şeyi fısıldar; kahve makinesi "gerçek departmanı". Vanilya parfüm.
- Sarp Yılmaz: 26, LinkedIn'de "bugün öğrendiğim beş şey". Kulakları utanınca kızarır. Oyuncunun yerine geçti.
- Hakan Akın (Hakan Bey): satış direktörü, 50, gümüş saç, spiker sesi, iki elle tokalaşır, "biz bir aileyiz", akıllı saat.
- Burcu Tezel (Burcu Hanım): İK iş ortağı. Resmî, noktalı virgüllü mesajlar.
- Yusuf: 27-28, barista, siyah önlük. Kaktüse çay kaşığıyla su verdi.
- IT'den Tuna Bey (cast değil). Temizlikte Hatice Abla (cast değil).

## Deliller (index.js)
fesih (1, her yolda), soru_maili + iptal (1: dosya_mail ya da dosya_foto), ilan (3/5), prim (6/9), kayit (4).

## Bölüm planı
1 Takvime Düşen Toplantı · 2 Takım Elbiseyle Kahvaltı · 3 Ofisinin Altında Öğle Yemeği · 4 Eski Patronla Vapur · 5 Mülakatta Kırk Dakika ·
6 Sarp'ın İtirafı · 7 Noterden Gelen Zarf · 8 Kapora · 9 Kapanış Gecesi · 10 Arabulucu Masası (final, sonlar).

## 1. Bölüm · Takvime Düşen Toplantı (bolum1.js) — 4.016 kelime, 9 karar, mekân: sokak, ofis, kafe, ev
Özet: Metrobüste İK daveti. Sarp kravatla erken gelmiş, makroyu merak ediyor. Boğaziçi odasında Hakan + Burcu: fesih, ikale teklifi.
Şifre listesi, eylül mailini alma kararı, mutfakta Eda (liste sonradan eklendi duyumu), WhatsApp grubundan atılma, yağmurda Maslak, Deniz'in avizeli salon sevinci, gece Sarp'ın terfi bildirimi.
Bayraklar: davet_kabul/davet_sor/davet_eda; sarp_sor/masa_topla/rapor_calistir; neden_ben/sakin/mail_ima; imza_yok/teslim_imza/pazarlik;
makro_ver/makro_sifre; dosya_mail/dosya_foto/dosya_yok (+delil soru_maili, iptal); eda_bilir/eda_bilmez/eda_goz; ara_deniz/kafe_ilk/direkt_ev;
deniz_bilir/deniz_yalan/deniz_yarim. (deniz_bilir: Deniz'in bildiği her durum için ortak bayrak; sonraki itiraflar da bunu set eder.)

## 2. Bölüm · Takım Elbiseyle Kahvaltı (bolum2.js) — 4.001 kelime, 9 karar, mekân: ev, apartman, sokak, kafe
Özet: 06.45 alarmı. Cevdet Bey (emekli fizik öğretmeni, merdivende 14 saksı sular; oğlu Murat baharda evleniyor, bir yıl sonra daireyi isteyebilir; ocakta kira artışı).
Kart ekstresi 87.412,50 TL, asgari 34.965, son ödeme 12 Kasım; birikim 110 bin (düğün kumbarası). Sıfırıncı Kat: Yusuf'un "takım elbise defteri" (bu yıl 7 kişi; oyuncu 8.), askıda çay kavanozu.
Nevzat Bey: eski banka bölge müdürü, 4 aydır takım elbiseyle her gün kafeye geliyor, eşi bilmiyor; "Evdekine bu hafta söyle." Aile 🌸 WhatsApp grubu: teyze, Selin'in terfisi, annenin çiçekli günaydınları.
LinkedIn: Sarp'ın "Yeni rolüm" paylaşımı (214 beğeni), Sarp oyuncunun ergonomik sandalyesini aldı. Burcu'nun maili: teklif 16 Kasım'a kadar (pazarlik: 3 brüt maaşa çıktı; dosya_mail: "kişisel e-posta" uyarısı).
e-Devlet çıkış kodu 04 (işveren, haklı sebepsiz). Eda: Hakan ekibe "performans" dedi. Sarp akşam aradı: makro (makro_sifre: açılmıyor) ve Hakan'ın silmesini istediği "İptaller" sayfası (oyuncunun eylülden sonra eklediği sayfa).
Hakan Bey'in yeni beyaz arabası (otopark çıkışı). Gece Eda: "Netra ilan açacakmış." Deniz perşembe Maslak'a geliyor.
Bayraklar: takim_giy/rahat_giy/evde_kal; cevdet_bilir/cevdet_bilmez/cevdet_erteleme; asgari/tam_ode/taksit; yusuf_bilir/yusuf_yalan/yusuf_sus;
yesil_cerceve/gizli_cerceve/cerceve_yok; iskur/iskur_yok; avukat_niyet/imza_niyet/sarp_merak; iptal_sayfa_sil/sarp_uyar/sarp_ret; butce_plan/davetiye_sec/gece_kafe.

## 3. Bölüm · Ofisinin Altında Öğle Yemeği (bolum3.js) — 4.000 kelime, 10 karar, mekân: kafe, sokak, avukat_burosu, ev
Özet: Netra "Satış Operasyon Uzmanı" ilanı, fesihten iki gün sonra (VBA makro bilgisi isteniyor; 1 saatte 47 başvuru; Hakan "acil" istemiş). İlan delili: ilan_ss / ilan_basvur.
Ece (İK danışmanı, LinkedIn) Fırat Ödeme için görüşme teklif etti (Fırat: Netra'nın rakibi, iki plaza ötede). Yusuf: dayı Rıza Bey (Edremit'te) kafeyi devren satıyor.
Deniz'in Maslak ziyareti: deniz_bilir → kafeye gelir, Deniz "burası çok iyi olabilir" (kafe_fikir: Deniz eskiz çizer). Yalan yolları: lobi_plan (Eda ziyaretçi kartı alır, Sarp "eşyaların kaldı" der),
toplanti_yalan (Deniz kafede seni görür), itiraf. Avukat Nermin Tok (Şişli, Halaskargazi, 5. kat; ~60, gri kısa saç, zincirli gözlük, nane şekeri, sigarayı 7 yıl önce bıraktı; "sus payı alacaksan bari pahalı sus").
30 işçi üstü + 6 ay üstü kıdem → işe iade; arabulucu zorunlu, fesihten itibaren 1 ay. Ücret: kazanılanın %15'i. Akşam annene söyleme kararı. Gece 23.30 Hakan Bey aradı: Cumartesi 10.00 Beşiktaş iskelesi, "avukatlarla uğraşma" (avukattan nasıl haberi var? açık soru).
Bayraklar: ilan_ss/ilan_basvur/ilan_kapat; ilan_alinti/ilan_eda/ilan_sakla; lobi_plan/toplanti_yalan; kafe_fikir/deniz_bas; yalan_buyur/sarp_kenar; yalan_inat;
itiraf3 (bu bölümde itiraf; deniz_bilir de set); strateji_iade/strateji_alacak/strateji_pazarlik; nermin_her_sey/nermin_az; anne_bilir/anne_bilmez/anne_yarim.
Not: 3. bölüm sonunda Deniz hâlâ bilmiyorsa (yalan_inat) → 4. bölümde öğrenir.

## 4. Bölüm · Eski Patronla Vapur (bolum4.js) — 4.008 kelime, 9 karar, mekân: iskele, vapur, apartman, ev
Özet: Cumartesi 10.00 Beşiktaş iskelesi. Hakan Bey kot pantolonla, iki susamlı simit; Moda'da oturur, kızı 17, Hollanda'da üniversite istiyor. Avukat meselesi blöftü ("herkes ilk hafta avukata gider").
Vapurda Sarp'ın telefonu (makro / İptaller sayfası). Hakan: 3 maaş + Fırat genel müdürüne telefon (arkadaşı) karşılığında imza ve "iptal hikâyesini unut". Ekimde beyaz araba "prim ayı" (dinle yolunda kendi ağzıyla).
Kilit cümle (her yolda): "Bu iptal hikâyesini büyütmezsen referansın benden. Büyütürsen ben de büyütürüm." dosya_mail varsa: IT kaydı, "kod 29" tehdidi. Kayıt: kayit_ac / nermin_haber → delil kayit ("Vapur", 24:17).
Cevdet Bey: Murat'ın düğünü nisanda; banka ev telefonunu aradı (asgari). Deniz bilmiyorsa (yalan_inat): Netra santralini aradı, öğrendi (itiraf4 / koruma_bahane).
Deniz'in annesi Gönül Hanım (emekli öğretmen) düğüne 40 bin koydu. Düğün kararı. Annen çarşamba geliyor (bilmiyorsa teyzeyle, Çapa göz kontrolü bahanesiyle).
Fırat mülakatı çarşamba 10.00 (Pınar Hanım + operasyon direktörü). Gece kayıtsız numaradan "H." mesajı.
Bayraklar: kayit_ac/kayit_yok/nermin_haber; hakan_direkt/hakan_samimi/hakan_sessiz; dogrudan_sor/referans_yazili/dinle; hakan_dusun/hakan_ret/hakan_pazar;
nermin_ara/eda_ara/eve_kos; kira_kabul/kira_cikis/kira_erte; itiraf4/koruma_bahane (+deniz_bilir); hakan_anlat/hakan_gizle; dugun_ertele/dugun_ayni/dugun_kucuk.
Bu bölümden sonra Deniz her yolda biliyor (deniz_bilir).

## 5. Bölüm · Mülakatta Kırk Dakika (bolum5.js) — 4.002 kelime, 8 karar, mekân: ev, sokak, ofis (Fırat), kafe
Özet: Annen sabah 6.30 ütü yapıyor, tarhana; babanın notu "Kötü yerden kurtuldun". Nazar boncuğu. Fırat Ödeme: 20 kat (Kristal Kule'den bir kat eksik), oda "Fırat", Pınar Hanım (kırmızı gözlük, ev yapımı kurabiye),
Selim Bey (operasyon direktörü, kel, az konuşur; 1200 satırlık vaka; oyuncu mükerrer kayıt buldu, %4 şişkinlik, kötü niyet değil sistem hatası). Bekleme salonunda Tülin Hanım (Netra muhasebe, 4 yıl önce "istifa"; eşinin mali müşavir kartviziti).
Netra ilanı "yeniden yayınlandı", 210 başvuru (ilan_foto5 → delil ilan). Referans kararı. Yusuf'un peçetesi: devir 450 bin, kira 60 bin, "ORTAK?" (foodtruck: "Sıfırıncı Kat. Şimdi tekerlekli.").
Eda: Hakan Pınar'la telefonda (ref_hakan); Hakan'ın Q3 primi oyuncunun yıllık maaşından fazla (eda_bilir); hukuk oyuncu için "Risk" adlı dosya açtı. Nermin arabulucuya başvurdu (ilk toplantı ~2 hafta sonra, Çağlayan).
Annenin iki burgu bileziği (35 yıl). Gece Sarp: "Hakan Kasım kapanışında bir şey istiyor. Yapamam." + özür.
Bayraklar: nazar_tak/nazar_cep; anne_itiraf5 (+anne_bilir) / anne_yalan5; mulakat_durust/mulakat_klise/mulakat_kotule; vaka_cesur/vaka_sessiz/vaka_soru; maas_yuksek/maas_orta/maas_dusuk;
ref_eda/ref_hakan/ilan_foto5; kafe_ilgi/kafe_gec/foodtruck; para_iste/geri_don/ortaya_cikar; bilezik_al/bilezik_ret/bilezik_borc.

## 6. Bölüm · Sarp'ın İtirafı (bolum6.js) — 4.002 kelime, 8 karar, mekân: kafe, sokak, vapur, ev
Özet: Cuma 07.32 Sarp kravatsız (kravatı cebinde, turnikeden önce takar). Annesi öğretmen, babası yok, KYK borcu 40 bin. Bir hafta önceden biliyormuş.
Hakan'ın Kasım kapanışı planı: 60 bayi, 27-30 Kasım sisteme girilecek (Sarp'ın kullanıcı adıyla), aralığın ilk haftası "müşteri vazgeçti". Geçen yıl kasımda 52 giriş, aralıkta 49 iptal (İptaller sayfası iki yılı gösteriyor).
Sarp'ın telefonunda Q3 Prim Dağılımı (prim matrahı brüt satıştan; Hakan en üstte) → sarp_guven: delil prim. Ekip posta kutusunda eylül mailinin kopyası → sarp_risk: delil soru_maili.
Hakan arabasıyla otoparka girerken durdu: "Kahve güzel mi?", tebligat geldi, "Avukatın Nermin Tok". Nevzat Bey'in son günü (lojistikte uzman, yarı maaş; eşine söyleyecek mi?).
Rıza Bey (Edremit, bıyıklı): zincir kahveci 470 bin veriyor; iki hafta süre. Pınar: genel müdürle ikinci görüşme. Karaköy-Kadıköy vapuru, balık ekmek + turşu suyu.
Cumartesi Cevdet Bey + oğlu Murat + nişanlısı (metre, konsol) evi ölçtü. Deniz'in yapışkan notlu delil duvarı. Pazartesi Cevdet Bey noter zarfını imzalayıp getirdi: Netra vekili Av. Kerem Sayın, İhtarname.
Bayraklar: sarp_affet/sarp_mesafe; sarp_guven/sarp_supheli/sarp_etik; sarp_risk/sarp_koru/sarp_yapma/sarp_kaydet; eda_acikla/eda_test/eda_kapat; nevzat_yardim/nevzat_karisma;
kafe_bekle/kafe_rakam/kafe_hayir; ruya_ortak/secim_firat/secim_kafe; murat_kibar/murat_sinir/murat_kart.

## 7. Bölüm · Noterden Gelen Zarf (bolum7.js) — 4.000 kelime, 8 karar, mekân: apartman, avukat_burosu, resmi_daire, ev
Özet: İhtarname (Av. Kerem Sayın; dosya_mail → "tespit edilmiştir", değilse "ciddi şüphe"; ilan_alinti → sosyal medya paragrafı; 7 gün; teklif hatırlatması).
Nermin: Kerem genç, kibar, babası büyük büro sahibi; ihtarnameler şablon. Dosyaya göre: mail_sil (kötü: kendi kopyanı yok ettin) / mail_teslim (Nermin tutanakla aldı) / foto_teslim / foto_tut / ihtar_cevap / ihtar_sessiz.
Salı gecesi: annenin ördüğü lacivert kazak. Çarşamba 18 Kasım 14.00 Çağlayan, Arabuluculuk Bürosu oda 4: Arabulucu Levent Ekinci (65, beyaz bıyık, kendi Rize çayını getirir). Hakan gelmedi; Kerem + Burcu.
Teklif 2 maaş → Kerem koridordan telefonla 3 maaşa çıktı. İkinci toplantı: 2 Aralık Çarşamba 10.00.
Burcu çay makinesinde: listeyi o hazırladı, 3 isim; eylül sonunda Hakan bir ismi çıkarıp oyuncunun adını ekledi ("Bu daha uygun"). Peçeteyi Hakan koydurmuş ("Ağlarsa lazım olur"). Burcu bunu yazılı vermez.
Deniz'e Bodrum'da 3 aylık otel projesi teklif edildi (ocak). Eda: 30 Kasım pazartesi gece kapanış, Hakan pizza söyleyecek, 60 bayi.
Gece Fırat teklif mektubu: başlangıç 7 Aralık; not: genel müdür "hukuki ihtilafın 2 Aralık'tan önce sonuçlandırılması"nı istiyor (Hakan'ın arkadaşı).
Bayraklar: cevdet_ihtar/cevdet_kapat/deniz_oku; mail_sil/mail_teslim/foto_teslim/foto_tut/ihtar_cevap/ihtar_sessiz; koz_sakla/koz_ilan/koz_hepsi; sayi_sor/hakan_nerede/sessiz_masa;
ikinci_toplanti/alti_maas/teklif_dinle; burcu_bask/burcu_insan/burcu_nermin; deniz_yuru/deniz_dur; kapanis_dis/kapanis_uzak/kapanis_etik.

## 8. Bölüm · Kapora (bolum8.js) — 4.000 kelime, 8 karar, mekân: ofis (Fırat), kafe, iskele, ev
Özet: Perşembe 26 Kasım, Fırat genel müdürü Orhan Bey (60, beyaz saç, golf, Hakan'la Belek; "Hakan iyi çocuktur"): "Şart değil ama 2 Aralık'ta kapansa güzel olur."
Asansörde Pınar: "O notu ben yazmadım, Orhan Bey yazdırdı; teklif şartsız" (pinar_yazi: "Teklifimiz hukuki süreçlerinizden bağımsızdır" maili yazacak).
Zincir kahveci (yeşil tişörtler) kafeyi ölçtü, "saat yedi dakika geri, atarız". Rıza Bey 50 bin kapora istiyor (bir ay süre). Kıdem tazminatı pazartesi hesaba yattı.
Oyuncu ilk kez tezgâhın arkasında (siyah önlük; barista_dene: "kaktüs" latte art / kasa_bak: saatlik satış raporu). Nevzat Bey eşiyle geldi, kek getirdi: eşine söylemiş.
Sarp (17.30): Hakan gece için Sıfırıncı Kat'tan 12 latte istedi, saat 23.00 (Sarp kafeyi o önerdi). Giriş 22.00-24.00. sarp_etik: Hollanda'ya yazdı, cevap yok.
Kadıköy iskelesi yağmur: Deniz Bodrum'u reddetti. Eda gece pizza + şarap: yazıcıda bulunan Q3 iptal listesi (eda_iptal → delil iptal) ya da Kasım listesini çekme teklifi (eda_kasim).
Babanın hikâyesi (ilk kez): dokuma fabrikasında ustabaşı "ikinci kaliteyi birinci yaz" dedi, yazmadı, 3 ay gece vardiyası, sonra ustabaşı gitti o kaldı. Baban "iyi geceler" demez, "hadi" der.
Kerem "Nihai Teklif": 4 brüt maaş, gizlilik + karşılıklı ibra, 2 Aralık'ta imza şartıyla.
Bayraklar: firat_kabul/firat_dusun/firat_ret; pinar_yazi/pinar_tesekkur; kafe_kapora/kafe_hayir2/kafe_deniz; barista_dene/kasa_bak; kavga_firat/kavga_kafe/kavga_sus;
yagmur_saril/yagmur_ayri; eda_kasim/eda_iptal/eda_koru; baba_kafe/baba_firat/baba_sor.

## 9. Bölüm · Kapanış Gecesi (bolum9.js) — 4.000 kelime, 10 karar, mekân: kafe, sokak, ofis, ev
Özet: 30 Kasım pazartesi 22.40. Yusuf 12 latte hazırlar (Hakan: duble, sütü az). Kafe kapısında sokak köpeği "Müdür". Gece güvenliği Ramazan Abi (45, bıyıklı, termos).
teslimat_gir: siyah önlükle tepsiyle 23. kata; ziyaretçi defterine tam adını yazar; Ramazan Abi ilk kez "iyi akşamlar" der. Hakan'ın pizzası (sucuklu yanlış gelmiş), peynir halıya düşer.
Tepki: soguk_kahve / sarp_cagri (Eda güvenliği aramaz) / sessiz_birak. Ekranda "Yıllık Prim Simülasyonu. Brüt." → sim_foto: delil prim.
Sarp reddederse (sarp_cagri / sarp_yapma / sarp_etik / kapanis_etik / sarp_kaydet): "Benim adımla yalan ödemem." Hakan kendi kullanıcısıyla (hakan.akin, 23.06) girer → sarp_red.
Sarp girerse: finans onay ekranında "Talimat veren: hakan.akin" satırı (sistem yazıyor, Eda biliyordu) → sarp_girdi. eda_kasim: Eda masanın altından onay ekranlarını fotoğraflar.
camdan_bak: Eda üç kez el sallar; eda_isaret (hoparlörden "Sarp. Kaydetme.") / yusuf_yolla. Hakan 12 latte'yi kendi kartıyla ödedi (fiş "Hakan Akın. 23.09").
nermin_gece: Nermin "girme" der, eve gidersin. Hakan LinkedIn'de kapanış fotoğrafı paylaştı (köşede önlüğün yarısı).
Gece 01.14 LinkedIn ifşa taslağı ("Peçeteyi kim koydu, biliyorum."): ifsa (yayınladı, Nermin'in telefonuyla sildi; ekran görüntüleri kaldı) / ifsa_taslak / ifsa_sil.
Etik hattı: etik_bildir (kendi adınla, İngilizce, Deniz "bonus" diye düzeltti, 02.04) / etik_bekle. Kerem: "Hakan Akın yarın bizzat katılacak; yeni bir öneri." Bütçe ilk kez tomurcuk verdi (pembe).
Bayraklar: teslimat_gir/camdan_bak/nermin_gece; soguk_kahve/sarp_cagri/sessiz_birak; sim_foto/sim_birak; sarp_red/sarp_girdi + sarp_yaninda/hizli_cik; eda_isaret/yusuf_yolla; ifsa/ifsa_taslak/ifsa_sil; etik_bildir/etik_bekle.

## 10. Bölüm · Arabulucu Masası (bolum10.js + sonlar.js) — 4.026 kelime (son metinleri dahil), 8 karar, mekân: ev, resmi_daire, iskele, kafe
Özet: 2 Aralık çarşamba. Bütçe ilk kez çiçek açtı (pembe). Son kaşık tarhana / Deniz'le çiçek / Yusuf'un "Rezerve. Ortak." bardağı.
Pınar'ın maili (pinar_yazi) ya da Fırat notu. Cevdet Bey çatı kapısının pirinç anahtarını verdi ("Tepkinin yönünü sen seçersin").
Adliye koridorunda Eda (diş hekimi bahanesi; eda_kasim: onay ekranı fotoğrafları; değilse tanık olmaya hazır), sarp_red ise Sarp da geldi. Simitli adam (fabrikası kapanan, 3 yıldır bekleyen).
Hakan para yiyen çay makinesinin önünde: kızı Hollanda'ya kabul almış. cay_ismarla: oyuncu ona makineden çay çıkarır. Levent Bey'le "ayrı oturum".
Masa: Hakan tek elle tokalaştı. Kerem: 4 maaş + olumlu referans + gizlilik/ibra; ifsa → ekran görüntüsü tehdidi; mail_sil → silme suçlaması.
Ana karar: delilleri koy (route: delil_ilan + iptal/prim/kayıt → güçlü masa j3g, yoksa zayıf j3z) / imzala (e_imza) / herkes duyacak (e_icra) / yusuf>=4 kafeye (e_kafe).
Güçlü masa: ara sonrası 8 maaş, kod 04, ihtar geri, gizlilik kaldırıldı; makro_sifre ise Hakan Hollanda denetimi için şifreyi soruyor.
Sonlar: e_hak Hakkın Olan (klasik; Hollanda iç denetimi, Hakan ocakta ayrılır, Fırat'ta yeşil kordon), e_dugun Haziran On Dört (klasik, deniz>=4),
e_kafe Sıfırıncı Kat (sapma, yusuf>=4; Rıza'dan devir, Deniz'in avizesi, "Takım elbiseliye çay bedava"), e_makro Pamuk2019 (komik, makro_sifre; danışman, denetçilerin önünde şifre),
e_imza Sessiz İmza (buruk; gizlilik, Kasım iptalleri bültende, kafe zincire döner, Yusuf Edremit'e), e_icra Ekran Görüntüsü (karanlık; hakaret davası, icra, Deniz Bodrum'a gider).
Bayraklar: son_tarhana/son_cicek/son_yusuf; firat_son_evet/firat_son_bekle; final_para/final_gercek/final_ozgur; cay_ismarla/cay_yok; levent_liste/levent_sabah/levent_cumle;
masa_delil/masa_imza/masa_ifsa/masa_kafe; son_hak/son_dugun/son_makro/son_kafe/son_imza/son_icra.

## Mantık denetimi
- Oyuncu kim/ne istiyor: 1. bölüm a0'da (Netra, 6 yıl satış operasyon, rapor/makro) ve İK davetiyle ilk 3 satırda net.
- Hakan'ın "avukat" bilgisi 3. bölüm sonunda açık soru bırakıldı; 4. bölümde blöf olduğu söyleniyor.
- Deniz'in bilgisi tek bayrakta toplandı (deniz_bilir); itiraflar 3. (itiraf3) ve 4. bölümde (itiraf4/koruma_bahane) aynı bayrağı set eder; 4. bölümden sonra Deniz her yolda biliyor.
- Annenin bilgisi: anne_bilir 3. ya da 5. bölümde (anne_itiraf5). Teyze yalnızca annen bilmiyorken İstanbul'a gelir.
- Takvim (2026): 2 Kasım pzt fesih → 3 Kasım kafe → 4 Kasım çrş ilan (fesihten iki gün sonra) → 5 Kasım prş Deniz Maslak'ta + avukat → 7 Kasım cmt vapur → 11 Kasım çrş Fırat mülakatı + arabulucu başvurusu → 13 Kasım cuma Sarp → 14 Kasım cmt Murat evi ölçer → 16 Kasım pzt ihtarname → 18 Kasım çrş ilk arabuluculuk → 26 Kasım prş Orhan Bey → 30 Kasım pzt kapanış → 2 Aralık çrş final. Arabulucu başvurusu 1 aylık süre içinde.
- Usulsüzlüğün çözümü adil: kilit deliller sezona yayıldı (fesih 1, soru_maili/iptal 1-6-8, ilan 3-5, kayit 4, prim 6-9). Güçlü masa için ilan + (iptal|prim|kayıt) gerekir.
- Gerçekçilik: işe iade koşulları (30+ işçi, 6 ay kıdem), zorunlu arabuluculuk, çıkış kodu 04/29, kişisel maile dosya iletiminin riski, gizli ses kaydının tartışmalı delil olması Nermin'in ağzından verildi.
- Not: Fırat genel müdürünün "davayı kapat" baskısı şart olarak yazılmaz; Pınar'ın ağzından "şartsız" denir (yasal gerçekçilik).

## Görevler ve mini oyunlar (1-3. bölüm eki)
Kanonu değiştirmez; yeni bayraklar sonraki bölümlerde kullanılmaz. Ayrıntı: docs/YAZIM_REHBERI.md "Görevler ve mini oyunlar".
- 1: soğuk açılış (akşam, ZİYARETÇİ kartı). Görev `m1_iz` "Eli boş çıkma" (masa / mail / eda, 2 yeter; ödül: Hatice Abla bonus sahnesi:
  Burcu’nun çöpünde bir isim çizilip yerine oyuncunun adı yazılmış kâğıt — 7. bölümdeki Burcu itirafının ön işareti, kanıt değil).
  Yan `m1_yan`. a3 süreli karar (varsayılan sakin). g1ara: masa takvimi (12 Eylül “Hakan’a sor”), Boğaziçi rezervasyonu Hakan Akın, pazar 21.05.
  g1lobi: lobide Sarp “Dünyanın En İyi Excel’cisi” kupasını getirir (g1_sarp_biliyordun / g1_sarp_yardim / g1_sarp_sus). g1eda: Eda’yla yazışma.
- 2: soğuk açılış (beyaz araba). Görev `m2_gun` (kart / hak / aile / eda, 3 yeter; ödül yusuf +1, Yusuf numaranı Eda’dan aldı). Yan `m2_yan`.
  b2 süreli karar (varsayılan asgari). g2anne annenle yazışma; g2priz; g2yusuf: kasa defterinde askıda çay iki kere yazılmış (g2_kasa_bak / g2_kasa_tost / g2_kasa_yok).
- 3: soğuk açılış (Nermin’in odası). Görev `m3_koz` (ilan / sira / kanit / anlat). Yan `m3_yan`. c5 süreli karar (varsayılan anne_bilmez).
  g3sira, g3kanit (Nermin’e eylül maili ya da iptal listesi), g3nermin: Nermin’in ilk davası kendi patronunaydı, 31 yaşında (g3_nermin_sor / _hazir / _is). c3 ikiye bölündü (c3b).

## Görevler ve mini oyunlar (4-6. bölüm eki)
Kanonu değiştirmez. Mini oyun sonuçları kısa bir ara düğüme ve bir bayrağa gider; o bayrak aynı ya da sonraki bölümde bir satırda anılır.
- 4: soğuk açılış (vapurda “büyütürsen”). Görev `m4_vapur` “Vapurdan eli boş inme” (kayit / mont / not / deniz, 3 yeter; ödül: Nermin’in dosyasında “H.” sayfası,
  5. bölümde Nermin anar). Yan `m4_yan` (hat / kopya). g4ara: Hakan Bey büfedeyken montunda ikinci, ucuz bir telefon ve perşembe 23.12 tarihli Kristal Kule otopark fişi
  (aradığı saatte ofisteymiş) → g4_iki_telefon (d8’deki kayıtsız “H.” mesajında anılır) / g4_yakalandi (d3’te Hakan: “Ben de senin dosyana bakıyorum”).
  d3 süreli karar (varsayılan hakan_dusun). g4sira: vapuru Nermin için sırayla not et → g4_not_tam / g4_not_karisik (“VAPUR?” notu; 5. bölümde Nermin anar).
  g4sarp: üçlü arama, Sarp cumartesi ofiste (sensörlü lambalar, kravat cebinde), Eda menemen başında; oyuncu çoğunlukla dinler → g4_sarp_kopya / g4_nobet / g4_kapat
  (6. bölüm f0’da Sarp: kopya flaş bellekte, çorabında; ya da Eda günde üç kez masasının önünden geçiyor).
- 5: soğuk açılış (Selim Bey’in tablosu). Görev `m5_is` “Kırk dakikayı kazan” (prova / salon / vaka / ref, 3 yeter). Yan `m5_yan` (pecete / eda).
  g5sohbet: asansörde Deniz Pınar Hanım’ı oynar → g5_prova / g5_prova_kotu (e2’de “neden ayrıldınız” sorusunda anılır). g5ara: boş bekleme salonu; camın arkasında
  sarı satırlı tablo, “Adaylar için. Selim’e verme. P.” kurabiyeleri → g5_tablo (e3’te vakayı tanırsın; çözümü değiştirmez) / g5_kurabiye (Pınar Hanım: “kurabiyelerimi koklamışsınız”).
  e4 süreli karar (varsayılan maas_dusuk). g5masa: Eda ikinci telefonunu almaya döner, Yusuf ona vanilya şişesi ayırmış, “ORTAK?” peçetesi; Eda “kira değil fidye” der
  → g5_eda_finans (6. bölüm gecesi Eda’dan “Sıfırıncı Kat finans taslak v1.xlsx”) / g5_pecete_sir / g5_konu.
- 6: soğuk açılış (delil duvarında boşluk). Görev `m6_duvar` “Duvara bir not daha” (tablo / plan / eda / anahtar, 3 yeter; ödül deniz +1). Yan `m6_yan` (nevzat / riza).
  g6sira: Kasım planı (27-30 Kasım giriş → 30 Kasım kapanış → brüt prim → aralıkta iptal) → g6_plan_tam / g6_plan_karisik (f6 duvarında ortadaki boşluk dolar ya da boş kalır).
  g6yusuf: Eda kafenin sabit telefonunu arar, Yusuf hoparlöre alır; oyuncu susar, tepkiyle katılır. g6ara: gece apartman önünde Deniz’in anahtarı (kaktüslü anahtarlık)
  → g6_anahtar (f6 duvarında “Bütçe’nin ikizi”) / g6_cevdet_gece (Cevdet Bey pijamayla yedek anahtar verir; f5’te göz kırpar, Murat’a söylememiştir). f5 süreli karar (varsayılan murat_kibar).

## Görevler ve mini oyunlar (7-10. bölüm eki)
Kanonu değiştirmez. Oyun sonuçları kısa bir ara düğüme ve bir bayrağa gider; bayrak aynı bölümde bir satırda anılır. Görev ödüllerinde güven yok; sonların koşulları aynı.
- 7: soğuk açılış (adliyede para yiyen çay makinesi, “senin adın yoktu”). Görev `m7_masa` “İlk masaya eli dolu otur” (zarf / sira / canta / burcu, 3 yeter). Yan `m7_yan` (deniz / eda).
  g0’da 6. bölümün g6_cevdet_gece’si (Cevdet Bey’in hırkası). g7sira: Nermin’in bürosunda kronoloji (soru maili → fesih → ilan → iki maaş → ihtarname) → g7_kronoloji / _yok (g4’te Nermin’in dosyası).
  g7ara: salı akşamı çanta (kopya güneşli parkede, şarj perde dibinde, nane şekeri saksıda) → g7_hazir / g7_daginik (g3’te X-ray kuyruğu). g5 süreli (varsayılan burcu_insan).
  g7kanit: Deniz’in duvarında okun ucu boş (“Hakan’ın imzası lazım”); kayıt, eylül maili ya da Burcu’nun cümlesi doğru, fesih yanlış (imza Burcu’nun) → g7_imza / _yok. g6 bölündü (g6c).
  g7’deki Eda cevapları anlatıcıya alındı; g3’te Kerem ve Burcu sahnede.
- 8: soğuk açılış (şemsiyesiz iskele). Görev `m8_hafta` “Haftayı ayakta bitir” (pinar / deger / deniz / takvim). Yan `m8_yan` (onluk / eda).
  h1 bölündü (h1b). g8ara: zincirciler çıkınca satılık olmayanlar (askıda çay kavanozu, yedi dakika geri saat, takım elbise defteri) → g8_deger / _yok; h1b’de 5. bölümün g5_eda_finans’ı (peçete v2, sarı hücre).
  h3’teki Deniz telefonu akşam beşe alındı (Sarp beş buçukta geliyor). h3b’ye Yusuf–Sarp konuşması (Sarp yağsız latte; bardağın altına kaktüs). g8sohbet: Kadıköy vapurunda Deniz (“şemsiye aldın mı”)
  → g8_deniz_yumusak / _sert (h4). h4 süreli (varsayılan kavga_sus). h7 bölündü (h7b, bölüm sonu). g8sira: buzdolabı takvimi (latteler → Nermin’in bürosu 09.00 → oda dört → kira → Fırat) → g8_takvim / _karisik.
- 9: soğuk açılış (titreyen tepsi, yolu belli etmeden). Görev `m9_gece` (eda / karanlik / deniz, 2 yeter). Yan `m9_yan` (yusuf / taslak).
  i0 bölündü (i0b). g9sohbet: Eda yirmi üçüncü kattan; g6_plan_tam ise “27-30 kasım dedin ya” → g9_eda_yakin / _gergin (i0b, i5b’de Eda’nın gece mesajı).
  i1n’deki Nermin ve Eda satırları anlatıcıya alındı. i4r’ye Hakan–Sarp iki satır (“yavaş ödeyeni bekleyen yok”). i5 bölündü (i5b). g9ara: gece bir, karanlık salon (şarj perde dibinde, battaniye parkede;
  saksıda Bütçe’nin tomurcuğu seçilmiyor) → g9_battaniye / g9_uyandi (i6). i6 bölündü (i6b, süreli, varsayılan etik_bekle). g9kanit: Deniz’e gecenin delili; Hakan Bey’in “gece yarısı bile birlikteyiz” paylaşımı
  (kendi eliyle saat) ya da prim tablosu doğru → g9_paylasim / _yok (i7’de Nermin ekran görüntüsünü ister).
- 10: soğuk açılış (masada mavi kalem). Görev `m10_masa` “Masaya kendin otur” (eda / sira / nermin / levent, 3 yeter; ödül: j2’de Nermin’in “hangi kapıdan çıkacağını sen seçiyorsun” sözü, sonlara ipucu).
  Yan `m10_yan` (sabah / cay). g10sohbet: metrobüste Eda (“çağlayanda bir diş hekimi var. oda dört”; g4_sarp_kopya ise flaş bellek hâlâ çorabında) → g10_eda_iyi / _orta (j1’de sipariş).
  j1 bölündü (j1n). g10sira: Nermin’in kuralları (önce onların cümlesi, sonra yıkan kâğıt, sonra neden, sonra kim, rakam en son) → g10_sira_tam / _yok (j3g, j3z).
  j1b süreli (varsayılan cay_yok); g4_iki_telefon ise Hakan’ın cebinde iki telefon. j1c bölündü (j1d). g10kanit: Levent Bey’e seni getireni göster (Bütçe’nin çiçeği ya da simitli Hasan Bey’in simidi)
  → g10_levent_bilir / _yok (j2’de defterde kaktüs). Sonlar, kimlikleri ve ödülleri değişmedi.
