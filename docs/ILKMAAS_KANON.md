# Annem Hâlâ KPSS Diyor · kanon ve karar omurgası

Hikâye: id 'ilkmaas', klasör src/stories/ilkmaas/. Gündelik hayat, ofis, aile, flört; doğaüstü yok.
Ofis sahneleri `ofis`, ev `ev`, Karaköy sokakları `sokak`, Köşe Kahve ve Arda'nın stüdyosu `kafe`, tapu `resmi_daire`, yirmi beşinci yıl gecesi `gazino`.

## Karar omurgası (2026-12 yeniden yazım)
Bütün hikâye 2026-12'de yeni kurallarla (docs/YAZIM_REHBERI.md "2026-12 YENİ KURALLAR") baştan yazıldı. Bölüm başına iki büyük karar
(`buyuk`), her biri kalıcı bir `k<bölüm>_<konu>_<seçim>` bayrağı koyar. Eski bayrakların hiçbiri artık okunmaz. Küçük kararların
bayrakları kendi bölümünde okunur; istisnalar: 9. bölümün kose_*, sunum_*, kapanis_* bayrakları ve 7. bölümün kalem_al'ı 9-10. bölümde.

| Bölüm | Büyük karar | Seçenekler | Sonra nerede görünür |
|---|---|---|---|
| 1 | Annene deneme süresini söylemek | k1_anne_dogru (anne-1) / k1_anne_sakla (anne+1) | 2: başvuru sofrası; 3: dayının yemeği; 9: annen ofiste; 10: tapu koridoru; sonlar |
| 1 | Defne'yle ortak mı rakip mi | k1_defne_ortak (defne+1) / k1_defne_rakip (defne-1) | 3: Tolga Defne'yi suçlarken anlatıcı |
| 2 | "Demini bekle" kimin adına | k2_kredi_ben / k2_kredi_defne (defne+2) / k2_kredi_ekip | 3: Feride Hanım'ın sözü; 5: Selma'nın sorusu |
| 2 | KPSS başvurusu | k2_kpss_basvur / k2_kpss_basvurma | 3: dayı; 4: tapuda Hayati Bey (yalnızca basvur); 7: mülakat tarihi = final günü; 10: tapu sabahı ve e_memur yalnızca basvur |
| 3 | Kaan telefonunu isteyince | k3_telefon_ver (kaan+1) / k3_telefon_verme (Kaan'ın "Teklif hâlâ açık. C." mesajını görürsün) | 4, 5: "C." hatırlatması; 10: e_kalem/e_yanlis epilogu |
| 3 | Tolga Defne'nin kuzenini ortaya atınca | k3_defne_savun (defne+2) / k3_defne_sor (defne-2) | 3: köprüde Defne ya da Tolga; 4: Defne cumartesi gelir/gelmez, listesi panoda/masasında; 6: mavi dosya sahnesi; sonlar |
| 4 | Yazıcı kaydı | k4_kayit_selma / k4_kayit_bizde (kaan+1) | 4: Selma'nın odası ya da Kaan'ın gözcülük ricası; 5: misafir girişi e-postası, Kaan'ın kırk iki dakikası; 10: e_cay/e_kalem epilogu |
| 4 | Arda ve kilitli Kaynak_K klasörü | k4_arda_ac (arda-1) / k4_arda_dokunma (arda+1) | 5: Arda şifreyi arıyor; 6: kupa fotoğrafı (ac ya da arda>=3); 7: Arda kovulur (delil_kupa); 10: e_kose epilogu |
| 5 | Nurten Abla'nın mavi puantajı | k5_nurten_gizli / k5_nurten_selma (Selma'da kopya) | 5: gece telefonu; 6: Tolga'nın "dün gece ağlıyormuş"u, mavi dosya Defne'nin çekmecesinde; 8: Nurten'le kanarya; 10: e_cay |
| 5 | Kaan'ın Cem teklifi | k5_kaan_sir_tut (kaan+1) / k5_kaan_sir_soyle (kaan-1) | 7: Selma teklifi Kaan'dan ya da Cem'den öğrenir, Kaan sana sorgulayan bir bakış; 10: e_kalem/e_yanlis |
| 6 | Kupa fotoğrafı (yalnızca fotoğraf varsa) | k6_kupa_kaan / k6_kupa_tolga / k6_kupa_sakla | 7: Kaan Tolga'nın çekmecesinde yakalanır (kaan) ya da Tolga'nın teklifi tehdide döner (tolga); 9: Tolga'nın itirafı |
| 6 | Mavi dosya Defne'nin çekmecesinden çıkınca | k6_defne_kefil (defne+2) / k6_defne_sus (Defne bir hafta evde) | 7: Moda'daki eczane ve babası; 8: Defne'nin dönüşü; 10: e_sahne epilogu |
| 7 | Tolga'nın Parlak teklifi | k7_tolga_kabul / k7_tolga_oyna / k7_tolga_ret | 8: k8_gercek_ver yalnızca kabul, Tolga'nın Levent daveti; 9: k9_tolga_birlikte yalnızca kabul; 10: e_parlak |
| 7 | Annenin kırk bir yıllık mektubu | k7_mektup_soyle / k7_mektup_sakla | 8: baban anneni çiziyor ya da gece yalnız çiziyor; 10: dergiden cevap; e_memur epilogu |
| 8 | Kanarya tuzağı | k8_tuzak_kur (delil kanarya) / k8_tuzak_yok / k8_gercek_ver (if k7_tolga_kabul) | 9: Selma'nın odası; 10: kanıt yeterliliği, e_sahne/e_yanlis/e_parlak epilogları |
| 8 | Yirmi beşinci yıl gecesi kiminle | k8_gece_kaan (kaan+2) / k8_gece_arda (arda+2) / k8_gece_ekip (defne+1) | 9: Arda'nın masası; 10: e_kalem koşulu, son ekranındaki mesajlar |
| 9 | Tolga itiraf edince | k9_tolga_sans / k9_tolga_selma / k9_tolga_birlikte (if k7_tolga_kabul) | 10: "Abi, sen söyle" (sans), "Söz sizin" (selma), "Sus" (birlikte); Tolga'nın gece mesajı |
| 9 | Cem Parlak'ın "pazartesi sus"u | k9_cem_ret (kaan+1) / k9_cem_kayit (delil cem_kaydi) / k9_cem_kabul | 9: Arda'nın sorusu; 10: kayıt Demlik'te çalar, "Sus" seçeneği (kabul), e_parlak |
| 10 | Saat on, tapu (yalnızca k2_kpss_basvur) | k10_tapu_bitir (→ e_memur) / k10_tapu_kos | 10: geç gelince Defne sunuma başlamış |
| 10 | Demlik'te isim | k10_isim_tolga / k10_isim_kaan / k10_isim_bekle (if k9_tolga_sans) / k10_isim_selma (if k9_tolga_selma) / k10_isim_yok / k10_isim_sus (if k9_cem_kabul ya da k9_tolga_birlikte) | sonlar |

Kanıt yeterli sayılır (k10_isim_tolga): delil_kanarya, ya da delil_cem_kaydi, ya da delil_kupa + delil_turnike. Yetmezse z4z: ısrar → e_yanlis, geri çekil → e_cay.

### Sonlar ve açılma koşulları (son seçim yalnızca açılmışlar arasından)
- e_sahne · Sahne Senin (klasik): Tolga kanıtla, kendi itirafıyla (k9_tolga_sans + bekle) ya da Selma'nın dosyasıyla (k9_tolga_selma) açığa çıkar; z6'da her zaman açık.
- e_kalem · Kırmızı Kalem (klasik): aynı yol + k8_gece_kaan ve kaan>=4.
- e_kose · Köşe Stüdyo (sapma): aynı yol + kose_hayir değil (9. bölümde masaya evet ya da belki) ve arda>=4.
- e_memur · Devlet Kapısı (buruk): k2_kpss_basvur ve final sabahı k10_tapu_bitir.
- e_cay · Bir Bardak Yeter (komik): k10_isim_yok ya da kanıtsız suçlamadan geri çekilmek.
- e_yanlis · Yanlış İsim (karanlık): k10_isim_kaan ya da kanıtsız Tolga suçlamasında ısrar.
- e_parlak · Cam Kule (karanlık, yeni): k9_cem_kabul ya da k9_tolga_birlikte iken Demlik'te susmak.
Her sonun önünde bir epilog düğümü (x_<son>) var; oyuncunun büyük kararlarına adıyla gönderme yapan koşullu satırlar orada. Her sonun `ipucu`'su sonlar.js'te.

## Ölçerler (0-5, başlangıç 2)
- kaan (kalp), arda (kalp): flört.
- defne (güven, ●): rakip stajyerle ilişki.
- anne (güven, ●, "Annen"): ailenin gönlü; memurluk baskısı.
Nurten Abla ölçer değil, bayraklarla izlenir.

## Dünya
- Kavanoz Reklam: Karaköy, Rıhtım Han'ın dördüncü katı. Asansör "2019'dan beri bakımda". Merdiven 86 basamak.
  Resepsiyonda kocaman bir cam kavanoz: herkes fikrini kâğıda yazıp atar ("Fikir Kavanozu"). Pencereden Haliç ve Galata Köprüsü.
  Ofis kedisi Brif: gri, tombul, yazıcının üstünde uyur (yazıcı ısınınca). Karakter değil, anlatıcı anlatır.
  Toplantı odasının adı "Demlik". Mutfakta çay ocağı, kapağı kırık.
- Deneme süresi üç ay. İki stajyerden (oyuncu ve Defne) yalnızca biri kadroya alınır. Karar büyük sunumdan sonra.
- Müşteri: Yalınkat Çay (Rizeli, altmış yıllık aile şirketi; gençlere ulaşmak istiyor). Pazarlama müdürü Feride Hanım.
  Rakip ajans: Parlak Reklam (Levent'te cam bir kule; sahibi Cem Parlak).
- Köşe Kahve: hanın altındaki kafe; Arda orada barista. Bardakların üstüne kalemle küçük bir tilki çizer.

## Karakterler
- Oyuncu ({ad}): yeni mezun, ilk işi. Annesiyle babasıyla Kurtuluş'ta (apartman) oturuyor.
- Kaan: takım lideri (kreatif grup başkanı), 31. Siyah ceket, kırmızı keçeli kalem, şekersiz duble espresso. "Bana satın." Notlarını "K." diye imzalar.
  Masasının alt çekmecesi "Mezarlık": reddedilmiş bütün fikirler orada. Geçen yıl Tolga'nın üstüne terfi etti.
- Defne: rakip stajyer, 23. Renk renk yapışkan not, her yere on dakika erken, termos. Babası eczacı; eczaneyi devralması bekleniyor. Kuzeni Ozan Parlak Reklam'da (kırmızı ringa).
- Nurten Abla: muhasebe, yirmi altı yıldır Kavanoz'da. "Ben bir şey demiyorum ama..." Çekmecesinde gül lokumu. Öğlenleri örgü örer. Puantajı (mesai, turnike) o tutar. Herkesin maaşını bilir.
- Tolga: kıdemli metin yazarı, 42, on dört yıldır burada. Her sabah herkese simit. Kupasının üstünde "DÜNYANIN EN İYİ ABİSİ" yazar, kulpu kırık ve yapıştırılmış (yeğeni hediye etmiş). Oyuncuya "çırak" der. Sözü: "İlk fikir herkesin fikridir. Üçüncüsü senindir." SEZONUN SIZDIRICISI.
- Arda: eski sevgili (üniversitede iki yıl). Köşe Kahve'de barista, Parlak'a serbest storyboard çizer (kırmızı ringa). Gece 01.12'de "Uyudun mu?" yazar.
- Selma Hanım: kurucu, 63. Kısa gümüş saç, gözlüğü başının üstünde, ofiste terlik. "Fikir, demini bekleyen çay gibidir."
- Annen: memurluk ister ("Devlet kapısı kapanmayan kapıdır"). Saklama kaplarına not yapıştırır. Her gün 12.30'da arar.
- Baban: emekli postacı. Az konuşur, çay demler. Sırrı: gençken karikatürist olmak istemişti (dolapta bir kutu çizim; 7. bölüm).
- Dayın Necmi (tapu müdürlüğünde), kuzen Sevgi (belediyede memur, ailenin gözbebeği).

## Sezon gizemi: Sunumu kim sızdırıyor? Çözüm: Tolga (10. bölüm)
Motif: Kaan'ın terfisi; Cem Parlak ona kreatif direktörlük vaat etti. Yöntem: sunumun basılı v3 hâlini misafir kullanıcıyla bastı, fotoğrafladı, erken çıktı.
Deliller (planlanan bölüm):
- yazim_hatasi (3): sızan sunumda "Yalnıkat" hatası var; yalnızca basılı v3'te vardı. Sızıntı kâğıttan.
- yazici_kaydi (4): yazıcı kaydı: o akşam 19.42'de "misafir" kullanıcısı v3'ü bastı.
- turnike (5): Tolga o gece 19-22 mesai yazdı ama turnike 19.50'de çıktığını söylüyor.
- kupa (6): Parlak'taki sızan fotoğrafın köşesinde kulpu yapıştırılmış bir kupa ve "...ABİSİ" yazısı.
- kanarya (8, yalnızca k8_tuzak_kur): dört farklı son kare; Parlak'a giden C yalnızca Tolga'ya verilmişti.
- gazoz (7, Mezarlık'ta Tolga yığını): eski sızıntı, "Her yudum bir mola."
- cem_kaydi (9, yalnızca k9_cem_kayit): Cem Parlak'ın Köşe Kahve'deki teklifinin kaydı.
Kırmızı ringalar: Kaan'ın Cem Parlak'la öğle yemeği (parlak_yemek), Defne'nin kuzeni (kuzen_parlak), Arda'nın Parlak'a çizim yapması.

## Bölüm planı (2026-12 metni)
1 Seksen Altı Basamak: KPSS kitabı, annene deneme süresi, merdivende Defne (süreli), Nurten'in misafir şifresi 1907, Tolga'nın kupası, Kaan'ın çay ocağı sınavı, ofisi tanı (ara), Defne'yle ortak/rakip, Selma, Köşe Kahve'de Arda, düşen KPSS kitabı, Mezarlık, kavanoza ilk kâğıt, gece Arda yazıyor (sohbet).
2 Üçüncü Fikir: üçüncü cümle, Feride'nin bardakları, Tolga'nın plaketi (Yılın Metni 2015), merdivende "Demini bekle", kredi, Arda'ya Parlak'tan mail, Defne'nin eczanesi, KPSS başvurusu ve dayının telefonu, lahmacun gecesi (Tolga "kızım" diye sürçer), sayfaları diz (sıra), 19.42 misafir 5/5, Yalnıkat, Kaan'la iskele (süreli).
3 Yedinci Sayfa: Parlak'ın sunumunda YALNIKAT (delil yazim_hatasi), Feride'nin altı haftası, Kaan'ın telefon isteği, Tolga'nın Ozan suçlaması, Selma "ne gördün", annenin 12.30 telefonu, köprüde Defne ya da Tolga, Arda'nın gece fotoğrafları, beşinci kopyanın izi (ara), Nurten'in kayıtları, Kaan'ın "Baştan." dosyası, dayı ve Sevgi, gece Defne yazıyor (sohbet): v3_tarama.pdf.
4 Yazıcıdaki İz: cumartesi Kaan farklı çoraplarla, yazıcının hafızası (ara, delil yazici_kaydi), kayıt Selma'ya mı, Kaan'ın annesi ve iki tava, babanın gazete kenarı çizimleri, Arda ekmekle gelir (Kaynak_K), tapuda Hayati Bey (basvur), Tolga'nın sorusu, Selma'nın odası ya da Kaan'ın ricası, Defne'nin çıkış saatleri listesi, kavanozdan Kaan-Cem fotoğrafı (süreli).
5 Turnikedeki Saat: Kaan'ın kırk iki dakikası, konsept toplantısı, Defne'nin kirası, Tolga'nın Parlak yılı ve Elif, ilk maaş 28.450, Eminönü'nde Kaan'ın sırrı, Nurten'in anahtarı, Nurten'e göster (kanıt), turnike 19.50 (delil turnike), Arda'nın doğum günü (süreli), babanın 1983 zarfı, gece mavi dosya kayıp.
6 Ödünç Bardaklar: vapurda Tolga'nın sürçmesi, kayıp bardak (ara), Kadıköy masası, Feride habersiz gelir, Kaynak_K'de 18. fotoğraf (delil kupa) ya da Arda'nın Parlak ikilemi, Kemal Amca ve bardak kutusu, güvertede korkuluk (süreli), Nurten'in anahtarı öbür cepte, mavi dosya Defne'nin çekmecesinde.
7 Gömülü Fikirler: Mezarlık (delil gazoz), Kaan'la gece, Kaan izne çıkarılır (süreli), Selma'nın "ismi sen ya da ben" ve kırmızı kalem, Galata'da şifre teslimi, Nurten'in şüphesi, balıkçıda Tolga'nın teklifi, Arda işsiz, Moda'da kanarya fikri ve Defne'nin babası, annene göster (kanıt), annenin mektubu.
8 Kanarya Susunca: dört kare ve tuzak, Nurten'in babası madenci, Tolga'nın Levent daveti, Arda'nın turuncu duvarı, izindeki Kaan (süreli), babanın çizimi ve lacivert şal, Defne'yle prova, gazinoda Selma'nın ilk kâğıdı, Brif'i bul (ara), kiminle, terasta "Son sürüm bende", Ozan'ın fotoğrafı (delil kanarya).
9 Kavanozun Dibi: Nurten'in 2015 kâğıdı, Selma'nın odası, Köşe Stüdyo'nun turuncu masası, annen ofiste (ara), Kaan'ın "Satar." defteri, Tolga'nın itirafı, Cem'in teklifi, Arda'nın sorusu, Feride'nin gece telefonu, son kare (süreli), Tolga'nın gece mesajı.
10 Kim Önce Söylerse: dergiden cevap, yanına bir şey al, sabah Nurten (sohbet), tapu ya da Kavanoz, Demlik'te isim, kanıt/itiraf/Selma'nın dosyası, sunum, Feride'ye o his (kanıt), son kapı (z6) ve yedi son.


## Genişletme (2026-12, 3-9. bölüm)
Bölümler 2.200+ kelimeye çıkarıldı. Her ek sahnede bir karar var ve sonucu aynı bölümün sonraki bir düğümünde görünür; ek
bayraklar (g<bölüm>_*) yalnızca kendi bölümünde okunur, güven değiştirmez. Karar omurgası, sonlar ve kapıları değişmedi.
- 3: s5t turnike stajyer kartını tanımıyor; Nurten "turnike her şeyi dakikasıyla yazar" (g3_turnike_sor / _kart -> s6) ·
  s6e bakkalda iki mi üç mü ekmek (g3_ekmek_iki / _uc -> s7 dayının sofrası).
- 4: m1d Rıhtım Han'ın bekçisi Remzi Efendi'nin defteri (g4_defter_ad / g4_defter_brif -> m5e Defne'nin listesi) · m3c annenin
  "Barıştınız mı?" sorusu (g4_anne_arkadas / _bilmem -> m5b) · m4n Nurten'in puantaj tablosu donuyor; seçili satır Tolga'nınki
  (g4_excel_duzelt / _bilgi -> m6b) · m5c Köşe Kahve'de Parlak'ın asistanı, takvimde "Perşembe 08.30 · Kavanoz · kahvaltı"
  (g4_asistan_konus / _bos -> m6b).
- 5: t3c bankamatik ilk maaş kartını yutar (g5_atm_vur: fiş 28.450 / g5_atm_banka: kırk dakika geç -> t5b) · t5t Tolga'nın
  uydurduğu "Kavanoz geleneği", ilk maaşın sabahı tatlı (g5_tatli_al / _sor -> t5d) · t6k komşu Saniye Teyze merdivende KPSS'yi
  sorar (g5_komsu_hayir / _bakariz -> t8).
- 6: v0d Arda vapurda çizdiği sayfayı verir (g6_arda_cizim -> v3d annen buzdolabında / g6_arda_pano -> v4b Selma "bu çocuğun
  adını not edin") · v1z Kadıköy zabıtası (g6_zabita_selma: "ben her kâğıdı saklarım" / g6_zabita_cay -> v1b) · v2k Kemal Amca'nın
  Almanya'daki torunu (g6_kemal_video / _izin -> v3c) · v4a 2019'dan beri bozuk asansör çalışır, Tolga'yla içinde kalırsın; telefonda
  "C." arıyor, Tolga reddediyor, "eski bir müşteri, matbaacı" der (g6_asansor_sor / _gorme -> v4a2, v4b).
- 7: g3k köprüde balıkçının oltası ya da Kaan'ın peşinden yürümek (g7_olta_tut / g7_kaan_takip -> g8b) · g5a annenin 12.30
  telefonu balıkçı masasında (g7_anne_ac / _red -> g7kanit) · g5e Milano'dan Elif'in görüntülü araması (g7_elif_konus -> g9
  "Bana hep yeğenim der") · g6c Fermuar'a bir hafta ev (g7_fermuar_ev / _nurten -> g8b) · g7k Defne'nin babasının ilaç kolisi,
  beşinci kattaki Hayriye Hanım (g7_koli_tasi / _hayir -> g7c, g9).
- 8: k0s Selma gözlüğünü arıyor, gözlük başında (g8_gozluk_soyle / _yedek -> k5 gazinoda konuşma) · k1u gerçek dosyanın USB'si
  kaybolur, Brif'in altından çıkar (g8_usb_defne / _sessiz -> k4) · k1k Kaan'ın annesi arar (g8_kaananne_* -> k2b) · k3n Nurten'in
  e-Devlet şifresi (g8_nurten_edevlet / _defne -> k6) · k5s annenin nişan şalına çay dökülür (g8_sal_yika / _birak -> k6).
- 9: h1d Defne'nin babası eczanenin devir kâğıtlarını hazırlatmış (g9_defne_kendin / _baba -> h6) · h3e babanın kuşlar çizimi,
  7. bölümün mektup kararına göre annen yanında ya da baban yalnız; imza (g9_baba_imza / _isimsiz -> h6) · h3f yazıcı misafirden
  basıyor: Nurten'in örgü deseni, misafir şifresi 1907'yi bütün ofis bilir (g9_yazici_bak / _iptal -> h3g, h4b) · h4c Parlak'tan
  beyaz güller ve "Bu akşam yedide Köşe Kahve. C." kartı; Cem akşam güllere ne olduğunu biliyor, ofisten biri ona anlatıyor
  (g9_cicek_cop / _nurten -> h5).
Yeni konuşan karakter yok; Remzi Efendi, Saniye Teyze, Kemal Amca, zabıta, asistan, Kaan'ın annesi, Defne'nin babası, Elif ve
bakkal Cevdet anlatıcı ağzından konuşur.
