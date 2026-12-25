# Dört Dakikada Kapındayım (eski adı Siparişin Yolda) · yazılmış bölümler, bayraklar ve kanon

Hikâye: id 'kurye', klasör src/stories/kurye/, kategori 'gundelik'. Gündelik hayat · dram · komedi. Doğaüstü, mafya yok.
Yeni bölüm yazan önce bunu, sonra docs/YAZIM_REHBERI.md ve docs/MANTIK_VE_SOKAK_DILI.md'yi okur. Her bölümden sonra güncellenir.
Dil: sokak dili, ikinci tekil şahıs, şimdiki zaman, altyazı gibi kısa satırlar; ilk 3 satırda olay. Telefon mesajları `tel` alanıyla.

## Karar omurgası (2026-12 yeniden yazım)
Bütün hikâye 2026-12'de yeni kurallarla (docs/YAZIM_REHBERI.md "2026-12 YENİ KURALLAR") baştan yazıldı. Bölüm başına iki büyük karar
(`buyuk`), her biri kalıcı bir `k<bölüm>_<konu>_<seçim>` bayrağı koyar. Eski bayrakların hiçbiri artık okunmaz; aşağıdaki bölüm
özetleri yeni metni anlatır. Küçük kararların bayrakları yalnızca kendi bölümünde okunur.

| Bölüm | Büyük karar | Seçenekler | Sonra nerede görünür |
|---|---|---|---|
| 1 | Saadet'in telefonundaki sahte mesaj | k1_saadet_uyar (delil sms, saadet+1) / k1_saadet_gec (puan+1) | 2: savcı aradığında Saadet ya seni arar ya Nazmi'ye söyler; 4 bankada; sonlar |
| 1 | Cemo'nun dilekçesi | k1_dilekce_imza (cemo+1) / k1_dilekce_ret (cemo-1) | 3: Burak'ın masasında kâğıdın kopyası; 5: listede yerin; sonlar |
| 2 | Savcı telefonunu duyunca | k2_savci_polis / k2_savci_cengiz / k2_savci_sus | 3: polis gelmiş ya da Cengiz aramış; 7: Hülya dosyayı tanıyor (polis); 6: Cengiz İstanbul'da (cengiz); sonlar |
| 2 | Annene kayıt dondurmayı söylemek | k2_anne_dogru / k2_anne_yalan | 3, 6: hastane faturası sahnesi; 9; 10: okul seçenekleri (k10_ikisi yalnızca dogru) ; sonlar |
| 3 | Burak'ın "Kaptan Kurye" teklifi | k3_kaptan_evet / k3_kaptan_ret / k3_kaptan_kayit (delil toplanti) | 4: Burak isim ister (evet); 5: liste; 8: pazarlık seçeneği yalnızca kayit; 10: Burak teklifi; sonlar |
| 3 | Volkan'ı uyarmak | k3_volkan_uyar / k3_volkan_sus | 6: Volkan merdivende sana kendisi gelir (uyar) ya da sen telefonunu görürsün (sus); sonlar |
| 4 | İskelede sözcülük | k4_sozcu_evet / k4_sozcu_hayir | 5: listede yerin; 8: mikrofon sende ya da Cemo'da; sonlar |
| 4 | Bankada | k4_banka_memur (para yarıda kalır, saadet-1) / k4_banka_izle (delil zarf, saadet+1) | 5: zarfın kalınlığı; 10: sandığın büyüklüğü |
| 5 | Saadet "Ankara" deyip altınları uzatınca | k5_ankara_soyle (saadet+1) / k5_ankara_oyna (altın Nazmi'nin kasasında) | 7: karakolda Saadet'in tavrı; 9: salon sahnesi; sonlar |
| 5 | Kazadan sonra "Geçmiş olsun şampiyon" bildirimi | k5_kaza_paylas (puan-2, cemo+1) / k5_kaza_sus (puan+1) | 6: Burak'ın tavrı ve fon; 8: eyleme gelen kalabalık; 10: reklam teklifi |
| 6 | Burak'ın fonu: "kusur bende" imzası | k6_fon_imza (Fıstık erken tamir, cemo-1, anne-1) / k6_fon_ret | 7, 10: Fıstık'ın dönüşü; 8: pazarlık; sonlar |
| 6 | Merdivende Volkan | k6_volkan_polis / k6_volkan_icerde | 7: Volkan ya ifade vermiş ya kanalda; 9: teslimat günü Volkan'ın rolü; sonlar |
| 7 | Kooperatifin santrali | k7_santral_evet / k7_santral_hayir | 8: eylem gecesi santral; 10: e_mahalle |
| 7 | Akşam kiminle | k7_aksam_mert / k7_aksam_selin / k7_aksam_yalniz | 8, 9: kutlama ve gece mesajları; 10: e_yedinci / e_nobet |
| 8 | Burak'ın son teklifi | k8_burak_imza / k8_burak_ret / k8_burak_pazarlik (if k3_kaptan_kayit) | 8: kamera; 10: e_bes_yildiz, sigorta satırı |
| 8 | Canlı yayında | k8_kamera_kol / k8_kamera_askiya / k8_kamera_cemo | 9: hesabın; 10: e_mahalle (askiya değilse), e_ayni_yagmur |
| 9 | Annene tehdidi söylemek | k9_anne_soyle / k9_anne_sakla | 9: hastane gecesi; 10: annenin sabahı; sonlar |
| 9 | Kerem | k9_kerem_savun / k9_kerem_kanun | 10: kooperatifte Kerem; sonlar |
| 10 | Kapıda'nın teklifleri | k10_reklam_evet (if k5_kaza_paylas veya k8_kamera_kol) / k10_burak_evet (if k8_burak_imza ya da k3_kaptan_evet) / k10_ikisi_ret | sonlar |
| 10 | Saat üç mü, saat beş mi | k10_koop / k10_okul / k10_ikisi (if k2_anne_dogru ve anne>=4) | sonlar |

### Sonlar ve açılma koşulları (son seçim yalnızca açılmışlar arasından)
- e_ayni_yagmur · Aynı Yağmurda (klasik): cemo>=3, !k8_kamera_askiya, !k10_burak_evet.
- e_yedinci · Yedinci Kat (klasik): k7_aksam_mert ve mert>=4.
- e_nobet · Gece Nöbeti (klasik): k7_aksam_selin ve selin>=4.
- e_mahalle · Mahalle Kuryesi (sapma): k7_santral_evet, !k8_kamera_askiya, k10_koop ya da k10_ikisi.
- e_kapicik · Kapıcık'ın Yüzü (komik): k10_reklam_evet.
- e_bes_yildiz · Beş Yıldız (karanlık): k10_burak_evet.
- e_kayit · Kayıt Yenileme (buruk): her zaman açık (yedek son).
Her sonun önünde bir epilog düğümü (x_<son>) var; oyuncunun büyük kararlarına adıyla gönderme yapan koşullu satırlar orada.

## Ölçerler (0-5, başlangıç 2)
- anne (güven ●, "Annen"): annenle arandaki güven; kayıt dondurma sırrı.
- cemo (güven ●, "Cemo"): kurye abisi; örgütlenme hattı.
- saadet (güven ●, "Saadet Hanım"): yaşlı müşteri; dolandırıcılık hattında sana inanması.
- puan (güven ●, "Kapıda Puanın"): uygulamadaki puanın / algoritmanın gözündeki yerin. Prim yolu.
- mert (kalp), selin (kalp): flört; oyuncu birini seçer (ya da hiçbirini).

## Dünya
- Kapıda: hayalî teslimat uygulaması. Sloganı "Kapıda, kapında." Maskotu Kapıcık: turuncu, kanatlı bir paket; bildirimleri "Hadi şampiyon!" diye başlar.
  Kurye "bağımsız iş ortağı" sayılır: sigorta yok, motor ve benzin senden. Müşteri yıldızı (1-5) + "Kurye Skoru". Kabul oranı yüzde doksanın altına inerse sıra sona.
  Haftalık prim: "Süper Kurye Haftası" 200 teslimat = 3.000 lira. Yağmur bonusu: teslimat başına 15 lira.
- Oyuncu ({ad}), 22: bilgisayar mühendisliği üçüncü sınıfta kaydını dondurdu (dört ay önce), annen bilmiyor; annen okula gidip akşamları kuryelik yaptığını sanıyor.
  Babası iki yıl önce öldü; geride ödenmemiş bir kredi kaldı. Motor: ikinci el, kırmızı, 125'lik, adı Fıstık (kredisi on bir taksit daha). Kaskında Cemo'nun yapıştırdığı "Yavaş, Fıstık" etiketi.
  Puanı bölüm 1 başında 4,87. Feriköy'de annesiyle iki oda bir salon, üçüncü kat.
- Lezzet Durağı: Kurtuluş Caddesi'nde esnaf lokantası (mekân: kafe). Mutfakta Nazmi Usta. Kuryelere "kurye çorbası" (bedava mercimek). Kapının yanında kuryelerin oturduğu tabure sırası.
- Kuryelerin buluştuğu yer: Ergenekon Caddesi'ndeki benzinliğin arkası, çay ocağı (mekân: sokak). Gece toplantıları Karaköy iskelesinde (iskele).
- Kapıda ofisi: Maslak'ta cam bir plaza (ofis). Duvarda "Biz bir aileyiz" yazısı.

## Karakterler
- Annen: hasta bakıcı, Şişli'deki devlet hastanesinde gece nöbetleri. Buzdolabına not bırakır. Sözü: "Kaskını tak, aklını da tak."
- Cemo (Cemal), 28: Adanalı, altı yıllık kurye. Sesli mesaj kralı, her mesajı "Kardeşimmm" diye başlar. "Kuryeler Dayanışma" WhatsApp grubunun kurucusu. Sözü: "Algoritma da insan yapımı kardeşim."
- Volkan, 31: "Süper Kurye" rozetli prim avcısı; eşi Esra hamile, bebek kasımda. "Ben sendika yemem, mama yerim." Kırmızı ceket giyer (uygulamanın değil, kendi aldığı). Telegram'da "VIP özel teslimat" işleri alıyor (dolandırıcıların paket alıcısı olduğunu bilmeden).
- Nazmi Usta, 61: Malatyalı aşçı, Lezzet Durağı'nın sahibi. Kepçeyi tencereye üç kere vurur. Sözü: "Çorba bekler, insan beklemez."
- Tuba, 24: Nazmi Usta'nın yeğeni, garson-komi. Astroloji, dedikodu, her şeye burç yorumu.
- Saadet Hanım, 79: emekli Fransızca öğretmeni, Kurtuluş'ta asansörsüz bir apartmanın dördüncü katı. Her gün öğlen bir mercimek, bir küçük ayran. Bahşişi zarfla verir, zarfa Fransızca bir kelime yazar. Kedisi Pamuk (anlatıcı anlatır). Tek akrabası Ankara'da yeğeni Cengiz, ayda bir arar.
- Mert, 26: Cihangir'de yedinci kat, asansörsüz. Oyunlar ve filmler için ses efekti yapıyor (foley). Gece ikide mercimek, ekstra limon. Her şeyin sesini kaydeder.
- Selin, 25: Feriköy'de gece açık bir veteriner kliniğinde nöbetçi veteriner. Sipariş: iki simit, bir ayran, bir kutu kedi maması. Dili sivri.
- Burak Bey, 34: Kapıda bölge operasyon sorumlusu. "Fırsat", "aile", "aksiyon" kelimeleri. Plazada beyaz spor ayakkabı.
- Hülya Komiser: Şişli'de dolandırıcılık bürosunda komiser yardımcısı (mekân: resmi_daire). (7. bölümden itibaren.)

## Sezon hattı: Saadet Hanım'ı dolandıran kim? (gerçekçi telefon dolandırıcılığı)
Yöntem: "Savcı Bey" ve "Komiser" diye arayan dolandırıcılar Saadet Hanım'a "Adınıza terör örgütüne para aktarılmış, paranızı ve altınlarınızı koruma altına alacağız, kimseye söylemeyin" der. Parayı ve altını "görevli kurye" alır. Kurye, Telegram'dan iş alan, ne taşıdığını bilmeyen Volkan'dır.
Deliller (planlanan bölüm):
- sms (1): Saadet Hanım'ın telefonunda "e-Devlet hesabınız askıya alındı" diye sahte bir mesaj ve bağlantı.
- dolap_notu (3): Saadet Hanım'ın buzdolabında not: "Savcı Kemal Bey. Kimseye söyleme. Perşembe."
- zarf (4): bankadan çekilmiş kalın bir nakit zarfı, üstünde banka adı; "Yeğenime söyleme."
- altin (5): Saadet Hanım altın kesesini sana uzatıyor: "Savcılığın gönderdiği kurye sen misin?"
- telegram (7): Volkan'ın telefonunda "VIP Özel Teslimat" kanalı; adres Saadet Hanım'ın sokağı, "paketi açma, sorma".
- kayit (9): dolandırıcının telefon konuşmasının kaydı.
- toplanti (3, yalnızca k3_kaptan_kayit): Burak'la görüşmenin kırk iki dakikalık gizli kaydı.

## Bölüm planı (2026-12 metni)
1 Dört Virgül Sekiz Yedi · 2 Kapıya Bırakıldı · 3 Bir Yıldız · 4 Yağmur Primi · 5 Savcılıktan Gelen Kurye · 6 Bağımsız İş Ortağı · 7 Kırmızı Ceket · 8 Uygulamayı Kapat · 9 Kontrollü Teslimat · 10 Son Teslimat.
Zaman: Perşembe (1) → Cuma-Cumartesi (2) → Pazartesi (3) → Salı yağmur, salı gecesi iskele, çarşamba sabahı banka (4) → çarşamba öğleden sonra "Ankara", perşembe 14.40 kaza (5) → Cuma taburcu, SGK, Burak, gece Volkan (6) → Cumartesi-Pazartesi (7) → Çarşamba ifade, perşembe santral, cuma eylem, pazartesi gece tehdit (8) → Salı kontrollü teslimat (9) → Cuma (10).

## Bölüm özetleri
1. Puan 4,87. Kırmızı ışık (süreli). Lezzet Durağı, Nazmi Usta, Tuba. Saadet Hanım'ın salonu (ara: 14 arama, yeni kilitler, takvim) ve sahte e-Devlet mesajı → **k1_saadet_uyar/gec**. Benzinlikte Cemo'nun dilekçesi → **k1_dilekce_imza/ret**; Volkan'ın Telegram işi; Cemo Hakan'ı anlatır. Burcu K., "hayatın anlamı" öğrencileri, Selin'in kliniği (ilk karşılaşma), annen "Okul nasıl?", Mert'in yedinci katı, Tuba yazışması (sohbet). Puan 4,79, Burak'ın e-postası; 04.10'da "SAVCI OLDUĞUNU SÖYLEDİ. KORKTUM."
2. 04.20 savcı telefonu; uyar yolunda Saadet seni arar, geç yolunda Nazmi haber verir. Hoparlördeki ses (süreli: al/işaret/dinle; dinle numarayı ve metrobüs anonsunu duyar) → **k2_savci_polis/cengiz/sus**. Lokantada sonuçları (polis sabah dokuzda geldi / Cengiz aradı / "Bugün de sen gel"). Annen acildeki teyzeyi yazar (sohbet). Bebek uyuyan ev, kırk lira ceza, Burak'ın pazartesi daveti. Annen kredi dosyasının başında, okuldan zarf → **k2_anne_dogru/yalan**. Cuma gecesi Mert / Selin (kediye ad) / Volkan'la prim. Cumartesi benzinlik toplantısı, Cemo söz ister. Saadet: "PAZARTESİ BANKAYA GİDECEĞİM. SEN GELME."
3. Annen Maslak'ta gece temizliğine başlıyor. Plazada toplantı odası (ara: "Lider: C.D.", Kaptan adayları kartı). Burak; dilekçenin fotokopisi imzaya göre değişir → **k3_kaptan_evet/ret/kayit** (kayit: delil toplanti). Latte. Cemo telefonda ne dediğini sorar (hepsi/yarım/yalan). Saadet: banka "çarşamba gel"; buzdolabı notu (delil dolap_notu), bilezikler; notun planı (sıra). Volkan lahmacun ısmarlar → **k3_volkan_uyar/sus**. Cemo: salı 23.00 iskele. Sabah dörtte Cemo'nun hesabı kapanır (kaptan_evet'te Burak "İyi başlangıç" yazar).
4. Yağmur bonusu, Cemo'nun yanı. Nazmi'nin teklifi → kooperatif fikri. Süreli: Selin'in yavrusu ya da Mert'in yağmuru. Saadet bankaya birlikte gitmeni ister. İskele (ara: Kapıda yaka kartı, kırmızı halkalı harita) → **k4_sozcu_evet/hayir**; kaptan_evet ise Burak isim ister (isim_ver/yalan/sus; isim_ver cemo-2, 10. bölüm epiloğunda anılır). Annen gece Maslak'tan yazar (sohbet). Çarşamba banka, memur Elif → **k4_banka_memur** (200 bin, delil yok) / **k4_banka_izle** (400 bin, delil zarf). Savcı: "Yarın saat üçte görevlimiz kurye kılığında." Saadet çantana bakar.
5. Saadet zarfları ve bilezikleri sana iter: "Ankara." → **k5_ankara_soyle** (gardırop) / **k5_ankara_oyna** (Nazmi'nin kasası); ikisi de delil altin. Nazmi'ye kanıt (kanıt) → Hülya Komiser'i arar. Saat üç planı. Canlı yayıncı, papağan. Volkan'ın siyah, mavi BİBERON çıkartmalı motoru. Sarıyer siparişi (süreli). 14.40 Saadet arar; sarı ışık (süreli), siyah cipin kapısı: kaza (bilek çatlak, altı dikiş, Fıstık çekicide). "Geçmiş olsun şampiyon! İptal ücreti" → **k5_kaza_paylas** (+unlu) / **k5_kaza_sus**. Cemo komşudan biberonlu motoru öğrenir. Burak'ın e-postası.
6. Taburcu masası (yalan yolunda annen burada öğrenir, babanın fırını). Hastane bahçesinde Mert/Selin (kalbe göre), Tuba'nın kumbarası. SGK, taşeron amca. Burak'ın odası (kanıt: alçı ya da toplantı kaydı) → **k6_fon_imza/ret**. Annen işten çıkarılmış, çöpteki liste (delil liste) önceki kararlara göre dört kol (kaptan / sözcü / imza / soru işareti). Eylem bir hafta ertelendi; annen "Sen ne istiyorsun?". Gece kapıda Volkan (süreli kapı); uyar yolunda kendisi gelir, sus yolunda kanal ona senin fotoğrafını yollamış → **k6_volkan_polis/icerde**.
7. Volkan kanalı gösterir (delil telegram). Saadet: oyna yolunda yalanını öğrenir; Cengiz bileti yırtar (cengiz yolu). Mandallı ip, Mahalle Kuryesi → **k7_santral_evet/hayir**. Saadet on yıl sonra lokantada, Rauf'un tabağı. Karakol: Hülya (polis yolunda dosyayı tanır), kanıt; "mağdur, kurye, kayıt". Kapıda'nın üç kat bonusu, cuma planı (sıra). Akşam → **k7_aksam_mert/selin/yalniz**. Yeni tarih salı 15.00, görevli K (Volkan ya da Hülya haber verir); Burak cuma 19.00.
8. Saadet'in ifadesi (süreli). Salı planı: nerede duracaksın (sali_mutfak/sokak/balkon, 9. bölüm okur). Santral gecesi (ara), Fikret Bey'in telefonu. Burak: analist işi → **k8_burak_imza** (+burak_kapisi) / **k8_burak_ret** / **k8_burak_pazarlik** (yalnızca k3_kaptan_kayit). Mecidiyeköy (paylas: 400, sus: 150 kurye), Kapıcık kostümlü öğrenci. Canlı yayın → **k8_kamera_kol** (+unlu; imza varsa burak_bozuldu) / **k8_kamera_askiya** / **k8_kamera_cemo**. Kutlama (aksam'a göre). Hesaplar kapanır (askiya: kurumsal hesap). Esra sancıda; savcı annenin adını anar.
9. Tehdit → **k9_anne_soyle/sakla**. Salon karakol odası (ara), Hülya'yla bekleyiş. 13.00 savcı (soru: sicil / yeşil çanta / metrobüs; delil kayit). Nerede durduğuna göre üç açılış; K kapıda, Saadet "Biliyor musun ne taşıdığını?" (süreli). Takip: mahalle ağı (askiya değilse) / Hülya / sinyal; icerde yolunda Volkan aracın değiştiğini yazar. Esenyurt dairesi, senaryo metni, listede Gülten. Karakol koridorunda Kerem (kanıt) → **k9_kerem_savun/kanun**. Volkan'ın oğlu (Hakan Cemal / Osman / Umut); sakla yolunda annen sivil polisleri görüp kırılır. Çarşamba mesajları (unlu: reklam, burak_kapisi: Burak).
10. Fıstık döner (fon_imza: Burak'ın parası, fon_ret: kumbara). Annen "Saat beşte okulda mısın?". Kapıda (kanıt) → **k10_reklam_evet / k10_burak_evet / k10_ikisi_ret**. Tuba'nın oylaması (sohbet). Saat üç kooperatif → **k10_koop / k10_okul / k10_ikisi**. Akşamüstü Mert/Selin/annen (son_mert/son_selin). Saadet'in sandığı ve Paris; anahtar. Son kapı (j6a/j6b), epilog, son.

## Mantık notları
- Koşullar tek bayrak okur; çoklu koşullar ya route kollarıyla (6. bölüm f5, 10. bölüm j3/j6) ya da tek seçenekte birden çok bayrak koyarak (unlu, burak_kapisi, son_mahalle, burak_bozuldu) çözüldü.
- 4. bölümün yagmur_mert/yagmur_selin bayrakları 5. bölümde (lokantada kim var) ve 10. bölüm epiloglarında okunur; 8. bölümün sali_* bayrakları 9. bölümde okunur. Diğer küçük bayraklar yalnızca kendi bölümünde.
- kanıt oyunlarında her zaman koşulsuz ya da her yolda verilen bir doğru eşya var (dolap_notu her yolda 3. bölümde, altin 5'te, telegram 7'de, liste 6'da).

## Ek sahneler (uzunluk turu, 2026-12)
Her bölüme olay ve karar içeren kısa sahneler eklendi (yalnızca kendi bölümünde okunan bayraklar):
1 öğrenci evi "hayatın anlamı", Selin'in kliniği, Cemo'nun Hakan'ı · 2 bebek uyuyan ev, cumartesi benzinlik toplantısı · 3 Maslak kurye girişinde hesabı kapanmış çocuk (9. bölümde Kerem olarak tanınır), Nermin Teyze'nin balkonu, gece mesajları · 4 çöp poşetli müşteri, Ali'nin alçısı, annen sabah yedide, taksi radyosu · 5 gece yarısı Saadet'in telefonu, canlı yayıncı ve papağan, Cemo'nun mahalle haritası (fırıncı Rıza / kapıcı Hasan / çiçekçi Zehra), kaza yerinde ilk arama, hastanede Hülya Komiser · 6 Kapıda'nın balonlu anketi, Kâğıthane sanayisi, "FISTIK" kavanozu · 7 Cemo'nun sarı ACEMİ kaskı, Kapıda destek hattı, otobüs durağında Saadet'in sorusu, Rahim'in ikamet izni · 8 koridorda Esra'nın sorusu, Hülya'nın kapı provası, Fikret Bey'in telefonu, pankartın son cümlesi, kostümlü öğrenci, milletvekiline mektup · 9 mahallenin "Kurtuluş, salı" grubu, Hülya'yla bekleyiş, Saadet'in "İyi miydim?", gece Hülya'nın listesi, Kerem'in annesi, merdivende Nermin'le kahve · 10 Rauf'un kuşlu defteri.

## Ek sahneler (genişletme turu 2, 2026-12)
Yeni küçük bayraklar yalnızca kendi bölümünde okunur; 8-9. bölüm eklerinde güven değişimi yok.
- 2: Fıstık lokanta önünde çalışmaz (fistik_it/cemo/yaya; b7d'de Cemo akünün kablosunu sıkar) · Saadet Hanım'ın kapısında zilleri çeken takım elbiseli "avukat" (adam_foto/yalan/takip; takip: gri araba mezarlığın yanında durur; b8'de anılır).
- 3: Feriköy'de kayınvalide sepeti (gelin_kurtar/anne/dogru; c4b'de baklava ya da "Kurye fazla dürüst") · Tuba'nın annesine ikinci arama (tuba_karakol/saadet/engel; c6 gece mesajları).
- 4: Bomonti ışığında Volkan, ekranda "Kurtuluş" (volkan_cagir/nerede/gec; d6, d7b, d10) · iskelede ikamet izni bekleyen Rahim (rahim_kask/git/cemo; d7b).
- 5: Banka memuru Elif lokantada, hesabı soran "avukat" (elif_numara/mudur/karisma; e1c ve e7'de Hülya) · sözcüyü arayan muhabir ya da Ali'nin cümlesi (muhabir_cemo/sonra, ali_kol/cemo; e6b).
- 6: Metrobüste "Savcı Bey"le konuşan teyze (metro_konus/alci/sus; f5e) · Cemo'nun kardeşi Dilan'ın dershane taksiti (dilan_ode/kavanoz/birak; f5e).
- 7: Esra gece arar, paralar onun hesabına yatmış (esra_hulya/volkan/yalan; g8) · santrale "Kemal Bey" adına sarı apartmana sipariş (ses_ad/saadet/rahim; g4'te Hülya, rahim: plakanın sonu 47).
- 8: Nermin Teyze'nin gözcüsü (gozcu_hulya/foto/gec; h1) · cuma zabıta tutanağı, zabıta amiri Erdal Saadet Hanım'ın öğrencisi (zabita_saadet/kayit/imza; h1y, h3, h5).
- 9: Üçüncü kattaki amca boyacılara bağırır (komsu_yalan/dogru/pide; i1c) · Saadet Hanım 1987 bileziğini çıkarmak istemez (bilezik_tak/cikar/cep; i3d).
