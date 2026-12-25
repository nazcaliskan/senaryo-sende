# İK Seni Çağırıyor (eski adı Yaka Kartı) · yazılmış bölümler, bayraklar ve kanon

Hikâye: id 'maslak', klasör src/stories/maslak/, kategori 'gundelik'. Gündelik dram + mizah; doğaüstü/mafya yok.
Ana listede. Test: `SADECE_HIKAYE=maslak TAKILMA=0 npm test`.
Yeni bölüm yazan önce bunu, sonra docs/YAZIM_REHBERI.md, docs/MANTIK_VE_SOKAK_DILI.md ve önceki bölüm dosyalarını okur.

## Ölçerler (0-5, başlangıç 2)
- deniz (kalp): nişanlın.
- eda (güven), yusuf (güven), anne (güven, "Annen"), sarp (güven; 2026-12 yeni).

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
- Para: kart limiti 100 bin; Deniz 2 Kasım sabahı düğün salonu kaporası 60 bini oyuncunun kartından çekti. Düğün 14 Haziran, cumartesi, avizeli salon. Ortak hesap ("düğün kumbarası", iki yıldır her ay biriken): 2. bölümün başında 137 bin; kartın tamamını kapatmak üçte ikisini götürür.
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
fesih (1, her yolda) · soru_maili + iptal (1: k1_dosya_mail ya da k1_dosya_foto; iptal ayrıca 6: Sarp'ın flaş belleği, 8: Eda'nın yazıcı kâğıtları) ·
ilan (3, her yolda) · kayit (4: k4_kayit_ac) · prim (6: k6_prim_al ya da 9: içeride ekranın fotoğrafı) · kasim (9: eda_kasim) · liste (10: k7_burcu_birak) · bordro (10: k10_eda_cagir).

## 2026-12 yeniden yazım
Kullanıcı: "Türkçesi bozuk, fazla konuşma var, daha çok karar ve kararlar sonu değiştirsin." Bütün bölümler baştan yazıldı: kısa, akan cümleler,
anlatıcı yorum yapmıyor, her karakterin kendi ağzı (Eda küçük harfle hızlı yazar; Nermin kısa ve kuru; Yusuf "hocam"; Hakan "biz bir aileyiz", spiker sesi;
Burcu resmî; annen "kuzum"). Konu, kadro, usulsüzlük ve çözümü aynı; Nevzat Bey, Tülin Hanım, Orhan Bey, Ramazan Abi, Hatice Abla anlatıcı ağzından.
Takvim: 2 Kasım fesih → 3 Kasım kafe → 4 Kasım ilan → 5 Kasım Deniz Maslak'ta + Nermin → 7 Kasım vapur → 11 Kasım Fırat mülakatı → 13 Kasım Sarp → 14 Kasım Murat ölçü →
16 Kasım ihtarname → 18 Kasım ilk arabuluculuk → 19 Kasım Orhan Bey → 23 Kasım kıdem yattı → 30 Kasım kapanış → 2 Aralık final.

## Karar omurgası
Her bölümde iki büyük karar (seçenekte `buyuk`, kalıcı bayrak `k<bölüm>_<konu>_<seçim>`). Nerede geri döndükleri:
- 1 k1_dosya_mail / _foto / _yok (eylül maili ve iptal listesi): 1'de IT'nin poşeti, 2'de Burcu'nun "tespit edilmiştir" maili, 4'te Hakan'ın "kod 29" tehdidi, 7'de ihtarnamenin dili ve mail_sil seçeneği, 10'da Kerem ve sonsözler.
  k1_deniz_soyle / _sakla: 2'de takım elbise sabahı, 3'te Kristal Kule önünde Deniz (itiraf ya da yalan_inat), 4'te santral, e_dugun / e_yalniz sonsözleri. (deniz_bilir ortak bayrak.)
- 2 k2_kumbara_bozdur / _dokunma (kumbara_gizli: Deniz'e sormadan): 3'te itiraf, 4'te Deniz'in telefonu ve düğün masası, 8'de kapora parası, e_yalniz.
  k2_iptal_sakla / _sil / k2_sarp_kapat: 3'te Sarp'ın flaş belleği ya da "aferin", 5'te gece mesajı, 6'da flaş bellek (delil iptal) ya da "keşke silmeseydim".
- 3 k3_ilan_paylas / _sakla (paylas → acik_savas): 3'te Hakan'ın gece telefonu, 4'te vapur, 5'te Pınar, 7'de ihtarname, 10'da "herkes duyacak" seçeneği (e_icra).
  k3_anne_soyle / _sakla: 4'te annenin mesajı, 5'te sabah ütü ya da FESİH kâğıdı, bilezikler ya da teyze sofrası.
- 4 k4_kayit_ac / _yok (delil kayit): 6'da duvar, 7'de Nermin "tartışmalı", 10'da Kerem'in itirazı, e_imza sonsözü.
  k4_dugun_ayni / _ertele / _kucuk: 7'de Bodrum, 8'de kapora parası, e_dugun ve e_yalniz sonsözleri.
- 5 k5_ref_eda / _hakan / _yok: 6'da Hakan otoparkta, 8'de Orhan Bey ve Eda'nın "masama geldi"si, 10'da Eda, e_eda.
  k5_ortak_evet / _dusun / _hayir (yusuf ±): 6'da Rıza Bey'in telefonu, 8'de kapora, e_kafe / e_imza.
- 6 k6_sarp_affet / _mesafe (sarp ±): 7'de Sarp'ın mesajı, 8'de latte siparişi (bilerek / soğuk), 9'da Sarp'ın reddi (sarp ölçeri), e_makro.
  k6_prim_al / k6_sarp_koru (delil prim): 6'da duvarın ortası, 9'da ikinci şans (içerideysen), 10'da masa.
- 7 k7_delil_teslim / _sakla / k7_mail_sil: 8'de Kerem'in "delil karartma" maddesi ve Eda'nın yazıcı kâğıtları, 10'da masa.
  k7_burcu_birak / _bask: 8'de Kerem'in "baskı" maddesi, 10'da Burcu'nun zarfı (delil liste) yalnızca bırakırsan.
- 8 k8_firat_kabul / _ret: 9'da önceki, sonsözlerde Fırat. k8_kapora_ver / _deniz (deniz>=3) / _yok: 9'da önlük, e_kafe, e_imza, e_yalniz, e_dugun.
  (Ayrıca eda_kasim / eda_koru: 9'da Eda'nın fotoğrafları, delil kasim; e_eda.)
- 9 k9_gece_gir / _disarida: 9'da prim fotoğrafı şansı, Sarp'ın kararını kimin görmesi (gir + sarp>=3 ya da sarp>=4 → sarp_red), Hakan'ın paylaşımında önlük.
  k9_ifsa_yayinla (acik_savas, deniz -1) / k9_etik_bildir / k9_ifsa_sil (deniz +1): 10'da Kerem'in hakaret tehdidi, Hollanda denetimi, e_icra / e_hak / e_makro.
- 10 k10_eda_cagir (delil bordro) / _disarda; k10_cay_ismarla / _yok (güçlü masada makro seçeneği yalnızca çayla açılır); son seçim.

## Sonlar ve koşulları (bolum10.js başındaki not)
Masa gücü: iptal, prim, kayit, liste, kasim, bordro delillerinden en az ikisi → güçlü masa (sekiz maaş, kod 04, ihtar geri, gizlilik yok); yoksa zayıf masa (dört maaş).
- e_hak Hakkın Olan (klasik): güçlü masa, kabul, deniz>=2, Eda masada değil.
- e_eda Kaynağı Belli (karanlık, yeni): güçlü masa, kabul, deniz>=2, Eda tanık; Eda işini kaybeder.
- e_dugun Haziran On Dört (klasik): güçlü masa, deniz>=4.
- e_makro Pamuk2019 (komik): makro_sifre (1. bölüm) ve ya güçlü masada Hakan'a çay ya da zayıf masa.
- e_kafe Sıfırıncı Kat (sapma): yusuf>=4 (ortaklık evet +2, kapora +2/+1, Fırat'ı reddetmek +1, kafeyi seçmek +1...). Masanın başında ya da sonunda.
- e_icra Ekran Görüntüsü (karanlık): acik_savas (k3_ilan_paylas ya da k9_ifsa_yayinla).
- e_imza Sessiz İmza (buruk): imza, deniz>=2.
- e_yalniz Tek Kristal (buruk, yeni): kabul ya da imza, deniz<=1 (yalanlar, gizli kumbara, erteleme, sormadan kapora, ifşa).
Her sonsöz düğümü (s_*) oyuncunun en az üç büyük kararını koşullu satırlarla anar; son düğümlerinde `ipucu` var.

## Mini oyunlar ve görevler (her bölümde bir görev, iki-üç oyun)
1 g1ara (ara), a3 (süreli), g1eda (sohbet); görev m1_iz, ödül g1bonus (Hatice Abla'nın kâğıdı, m1_bonus 7'de Burcu'nun önünde) ·
2 b1 (süreli), g2anne (sohbet) · 3 g3sira, g3kanit · 4 g4ara (Hakan'ın montu, g4_iki_telefon), d3 (süreli) · 5 g5 sohbet (e1, Deniz Pınar'ı oynar), e4 (süreli) ·
6 f1 (sıra: kasım planı), f6 (süreli) · 7 g7ara (çanta), g2 (süreli) · 8 g8ara (satılık olmayanlar), g8sohbet · 9 g9sohbet, g9kanit (fiş ya da paylaşım her yolda doğru) ·
10 g10sohbet, g10sira. Tarayıcı testinin kullandığı 1. bölüm düğümleri (g1ara, g1eda, a3) korundu.

## 2026-12 genişletme (bölüm 2-9 → 2.200+ kelime)
Her bölüme 3-6 yeni sahne eklendi; her birinde gerçek bir karar var ve sonucu aynı ya da sonraki bölümde görünüyor. Omurga, sonlar ve
kapıları değişmedi. Yeni yan karakterler yalnızca anlatıcı ağzından konuşur (cast değil): gündüz güvenliği Şükrü Abi, pazarlamadan
Ayla Hanım, Kadıköy’de manav Gül Hanım (iptal listesindeki imzasız sözleşmelerden biri), stajyer Kaan, Deniz’in annesi Gönül Hanım,
Sarp’ın annesi Hülya Hanım. (Tülin Hanım 5. bölümde dört yıl önce ayrılmış muhasebeci olarak kalır; 23. kattaki çalışan Ayla’dır.)
- 2: b2c turnike ve Şükrü Abi (sukru_dost / kart_iade / sukru_yok → 2 Hakan’ın arabası, 3 Deniz turnikede, 6 Sarp’ı görmezden gelir, 9 Ramazan Abi) ·
  b3d Nevzat Bey’in eşi arıyor (nevzat_yalan / _soyle / _uzak → 2 akşam, 3 mülakat, 6 son gün) · b4e Ayla Hanım kafede (selam_ver / menu_saklan → 3 Eda, 6 plaket) ·
  b4c değerleme kartı (degerleme_soyle / _sakla / _birak → 3 ekspertiz, 4, 5 Yusuf) · b5c IT’nin kişisel cihaz beyanı (beyan_imza / beyan_yok → 3 Hakan’ın telefonu, 7 ihtarname ve Nermin, 9).
- 3: c1d Nevzat Bey’e Excel (nevzat_ders / _kisayol / _ders_yok → 4 mesaj, 6 kravat sahnesi) · c2w ekspertiz günü (degerleme_tablo / _oyun / _karisma → 4 Rıza’nın fiyatı) ·
  c2z asansörde lahmacun (lahmacun_tasi / asansor_bekle → 3, 7 Nermin) · c3c santralin araması (numara_ara: takvim Netra hesabına bağlıymış; numara_birak → 3 son, 4 vapurda “kimseden duymadım”).
- 4: d0t turnikede Hakan (hakan_bip / hakan_makine) · d2c peçeteci kız (kiz_koru: Hakan “listeye bu yüzden kolay girdin” der; kiz_sus → 9) · d4g manav Gül Hanım, yalnızca k3_ilan_paylas
  (gul_numara → 4 Nermin, 5, 7 dosya, 10 koridor) · d5b banka ya da Gönül Hanım (yapilandir / kayinvalide_para / _ret → 4 düğün masası) · d6y Yusuf’un pazar kalabalığı (yusuf_pazar, deniz_kasa → 5 Pınar seni tanır) · d6z Sarp’ın paylaşımı (sarp_begen / sarp_yorum → 4, 6).
- 5: e0c annen ve Cevdet Bey (annen_cevdet → 5, 6, 7, 8) · e1l lobide Kaan (kaan_yardim / _ciz / _yok → 5, 8) · e4k tuzlu kurabiye (kurabiye_durust → 5, 7, 8) · e5p Pınar Hanım pazarı hatırlar (pinar_kafe_durust → 7, 8) ·
  e8a annen Çapa’da (capa_git / capa_taksi: Eda “Risk” klasörünü anlatır) · e8k vapur dökümü (vapur_doku → 6 Nermin) · e9d davetli listesinde Hakan (davet_hakan_sil / _bos / _kal → 5, 8, 10).
- 6: f2r Sarp’ı arka kapıdan çıkar (sarp_arka / sarp_on → 6 Hakan, Sarp’ın mesajı) · f3k Hakan’ın arabasında Fırat dosyaları (firat_koli → 6 duvar, 8) · f4k Nevzat Bey’in kravatı (nevzat_kravat → 7, 9, 10) ·
  f5c Ayla Hanım’ın getirdiği plaket (plaket_nermin / plaket_kafe → 6, 7, 9, 10) · f5e Eda’dan prim tablosunu açanların listesi istendi (eda_liste_dogru / _bekle / _yalniz; eda ve sarp ±) · f6b duvarın fotoğrafı (duvar_foto → 7) ·
  f6m davetiyede “Deiz” (davetiye_duzelt / _hata / _sor → 8) · f7d Hakan’a kod adı (kod_tilki / kod_spiker / kod_yok → 7, 8).
- 7: g1k Kerem Sayın kafede (kerem_dinle: masada yeni seçenek “ertelemeyi mi düşünüyorsunuz”, kerem_tanis, kerem_tuz → 8) · g1d Yusuf’un kredi dosyası (yusuf_kredi → 7, 8, 9) ·
  g7d Deniz Çağlayan’a gelsin mi (deniz_caglayan) · g2b annen babanın sözünü iletir (baba_konus → masada).
- 8: h0b Orhan Bey’in masasında “H. Akın, Ocak” dosyası (dosya_sor / dosya_foto → 8 gece, 9 Hakan’a yeni cevap, 10 makinenin önü) · h2c davetiyeler geldi (davetiye_anne / _cevdet) ·
  h3m kıdem yattı (kidem_kart / kidem_kumbara / kidem_bekle → kapora sahnesi) · h4c Sarp’ın annesi Hülya Hanım (sarp_anne_dogru / _soz / _kacin → 8, 9) · h4e Pınar Hanım’ın rekabet maddesi ya da sorusu (firat_madde / firat_imza / firat_ret_*).
- 9: i0g asansörde Burcu Hanım (gir; burcu_gece_sor: “Fesih Listeleri, Eylül”) · i0w Ramazan Abi: Kerem Sayın 23.15’te yukarıda (dışarıda; ramazan_foto) · i4 Hakan’a “Ocakta Fırat” (hakan_firat_vur, dosya_foto gerekir) ·
  i4h Hülya Hanım’ın gece telefonu (hulya_iyi / hulya_zor / hulya_kisa → 9, 10).
