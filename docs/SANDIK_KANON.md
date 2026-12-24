# Sandıktan Babam Çıktı · kanon (id: sandik)
Gündelik hayat · mahalle seçimi komedisi. Kira üç katına çıkınca Kuzguncuk'taki baba evine dönen oyuncu, emekli postacı babası Tahsin'in
balkondan ilan ettiği muhtar adaylığının kampanya müdürü olur. Rakipler: 18 yıllık muhtar-bakkal Cevdet ve genç influencer Deniz.
Arka plan: Müteahhit Murat (Kuzguncuk Yapı) yüz yıllık bostanın yerine 48 daireli rezidans planlıyor; Cevdet seçimden sonra muhtarlık
kaşesini basacak. Tahsin'in defterinde üç yıl önce teslim edilemeyen bir Tapu Müdürlüğü zarfı var (bostanın kiralanmasına Cevdet'in
“olumlu” görüşü). Seçmen listesinde bakkalın üst katına kayıtlı 41 hayalet seçmen var.
Ölçerler: baba, anne, oy (güven); deniz, oguz (kalp). Deliller: zarf, hayalet, plan, ses, foto.
Bölümler: 1 Kirayla Gelen Felaket · 2 Bir Vesikalık, İki İmza · 3 Afiş Gecesi · 4 Kahvehane Münazarası · 5 Bostan · 6 Kırk Bir Hayalet
· 7 Vapurda Miting · 8 Tansiyon · 9 Yasak Başladı · 10 Sandık.
Sonlar: e_muhtar, e_aza (sapma), e_deniz, e_oguz (klasik), e_kura (komik), e_bostan (buruk), e_rezidans (karanlık).
Derinleştirme (Aralık 2026): yan iplikler: Cevdet'in tespihinden bostanda düşen kehribar tane (2. bölümde bulunur; tane_ver/tane_sakla, 9. bölümde tespih_tamam/tespih_al/tespih_birak),
Selçuk bakkalın üstündeki depoda yaşayan tek gerçek kişi (selcuk_konus/selcuk_birak), Cevdet'in Murat'a borcu (Selçuk şoförlükle ödüyor), lacivert takımlı Murat adamı (kurul, kafe),
Avukat Şükrü Erdem (annenin kırk yıllık müşterisi; kedisi Mahkeme), Paşa (kangal), Necati amca (telefon_tamir/telefon_ret), afiş ekibi üç çocuk (Wi-Fi şifresi “Postacı Tahsin 1986”),
doksanlık Beylerbeyi adayı, babanın Cevdet'e elden mektubu (9-10). Yeni küçük bayraklar: depozito_*, telefon_*, vapur_prova/otur, masa_yardim/yarin, zabita_dir/kapi, minibus_it/cek,
kafe_saklan/goster, yuh_espri/sus. Hiçbiri sonların route'unu değiştirmez.
Uzatma (22 Aralık 2026): 7. bölüm (vapur büfecisi annenin pul biber tarifini peçeteye yazar; Paşa'nın sokak turu, Cevdet'ten sucuk; afiş çocuklarının kareli defter anketi, en küçüğün naneli şekeri) ve 9. bölüm (babanın postacı bisikletiyle son kapı kapı turu, Ayten Hanım'ın fesleğeni — kocasının kötü haber mektubunu bir gün geç getirmişti; yasakta balkonlarda mavi çamaşırlar, zabıtanın da mavi gömleği; Hayriye'nin iple sarkıttığı nöbet sepeti; kepçeyi getiren tırın şoförü Selçuk, örtüye mavi 'Salı?' kâğıdı). Bayrak eklenmedi.
Uzatma (23 Aralık 2026): 8. bölüm (Murat hastaneye kapıdan sığmayan ‘Kuzguncuk Yapı’ lilyumlarıyla gelir — cicek_dagit/cicek_iade; Hayriye sabahlıkla hemşirelere gözleme; Rıza Abi’nin kahvehanesi, ‘Siyaset konuşmak yasaktır’ tabelası, Cevdet’çi Kemal Bey’le tavla — tavla_oyna/tavla_ret; Rıza’nın babadan otuz yıllık tavla alacağı) ve 10. bölüm (babanın kimliği buzdolabından çıkar; postacı çantası — canta_al/canta_birak; afiş çocuklarının naneli şekerli ‘sağ el / sol el’ çıkış anketi; annenin boş tepsisi mahallenin ikram sofrası olur, Ayşen Hanım: “Tarafsız. Ama çok iyi.”). Sonların route'u değişmedi.

## Görevler ve mini oyunlar (1-3. bölüm eki)
Kanonu değiştirmez; yeni bayrak yok (yalnızca görev bayrakları).
- 1: soğuk açılış (balkondan kepçeyle ilan). Görev `s1_donus` (son_tur / necati / bostan). g1ara eski evde son tur (şarj aleti,
  annenin fesleğeni, kaloriferin arkasında babanın açılmamış zarfı). a2 süreli (varsayılan başınla selam = cevdet_mesafe).
  g1tahsin kapı kapı: Ayten Hanım’ın oğlunun mektubunu bir ay babanın yazması, otuz yaşındaki kedi Pul.
- 2: soğuk açılış (vesikalık). Görev `s2_evrak` (aysen / dosya / borc). g2sira dosya sırası (camdaki liste), g2deniz lansman daveti,
  b2d süreli (varsayılan bir şey deme = borc_sus), g2oguz bostanda masa (yalnızca masa_yardim yolunda; Cevdet’in domates küslüğü).
- 3: soğuk açılış (yırtık afiş). Görev `s3_afis` (yer / intikam / tezgah). g3ara son afişin yeri, g3anne: otuz sekiz yıl yaslı
  evlere gizlice gözleme (“bu mahallede oy pusulası yok, gözleme tabağı var”). c4c süreli (varsayılan tezgâh kalkıyor = zabita_kapi).
