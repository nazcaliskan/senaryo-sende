# Varlıklar ve lisansları

Oyundaki bütün dış kaynaklı varlıklar burada listelenir. Hepsi ticari kullanıma uygundur.

## İnsan modelleri (4. prompt)

| Dosya | Kaynak | Lisans |
|---|---|---|
| `public/models/{yuksek,dusuk}/kadin.glb`, `erkek.glb` | Quaternius, *Universal Base Characters* (Standard sürüm), https://quaternius.com/packs/universalbasecharacters.html | CC0 1.0 |
| `public/models/{yuksek,dusuk}/sac_*.glb`, `kas_*.glb` | Aynı paketin saç, sakal ve kaş modelleri | CC0 1.0 |

Paketteki glTF dosyaları `scripts/build-models.mjs` ile GLB'ye çevrildi: gereksiz köşe öznitelikleri atıldı,
dokular WebP'ye çevrildi (yüksek: 1024 px, hafif: 512 px), hafif sürümde çokgen sayısı yarıya indirildi.
Paket morph target, kıyafet ve animasyon içermez; bunlar `src/avatar/model.js` içinde kodla üretilir
(yüz biçimi morph'ları, göz kırpma ve ağız hareketi, kıyafet kabuğu, etek, kıyafet shader'ı).

### Değerlendirilen adaylar

| Aday | Lisans | Artı | Eksi | Karar |
|---|---|---|---|---|
| **Quaternius Universal Base Characters** | CC0 | Rig'li (UE iskeleti), UV'li, düşük çokgen (~7 bin köşe), saç/kaş/sakal dahil, telefonda hafif | Kıyafet ve morph target yok; "süper kahraman" vücut oranları | **Seçildi** |
| MakeHuman / MPFB2 ile üretilen modeller | Üretilen modeller ve sistem varlıkları CC0 | En gerçekçi; kıyafet ve yüz hedefleri var | Blender + eklenti ile üretim hattı gerekir; modeller telefon için ağır (20 bin+ köşe) | İleride gerçekçilik artırılırsa |
| Ready Player Me / Mixamo karakterleri | Özel kullanım şartları (CC0 değil) | Hazır kıyafetli | Ham dosyaların dağıtımı serbest değil | Elendi |

## Mekânlar (5. prompt)

Bütün mekân varlıkları **Poly Haven**'dan (https://polyhaven.com), lisansları **CC0 1.0**.
`scripts/build-sahne.mjs` ile indirilip küçültüldü (dokular 512 px WebP, modeller en çok 8-12 bin köşe, meshopt sıkıştırma);
HDRI'lar `scripts/hdr-kucult.mjs` ile 512x256'ya indirildi.

| Tür | Dosyalar (public/sahne/) | Poly Haven kimlikleri |
|---|---|---|
| PBR dokular | `doku/*_{renk,normal,arm,puruz}.webp` | herringbone_parquet, painted_plaster_wall, marble_01, fabric_pattern_05, weathered_planks, dark_wooden_planks, castle_brick_07, stone_tiles, leafy_grass, gravel_floor, white_plaster_02, old_linoleum_flooring_01, cobblestone_01, red_brick, yellow_plaster, wood_floor_worn, velour_velvet, plastered_wall, wood_floor, clay_roof_tiles, laminate_floor_02, floor_tiles_06, kitchen_wood, dirty_carpet, terrazzo_tiles |
| HDRI (ortam ışığı) | `hdri/*.hdr` | lythwood_room (yalı, oda), moonlit_golf (iskele), castle_zavelstein_cellar (mahzen), qwantani_morning_puresky (bahçe), hospital_room (hastane), cobblestone_street_night (sokak), billiard_hall (gazino), hotel_room (ev), unfinished_office (ofis) |
| Modeller | `model/*.glb` | Chandelier_01, Chandelier_02, ArmChair_01, Sofa_01, coffee_table_round_01, fancy_picture_frame_01, mantel_clock_01, Lantern_01, old_military_crate, street_lamp_01, street_lamp_02, outdoor_table_chair_set_01, potted_plant_02, potted_plant_04, painted_wooden_bench, round_wooden_table_01, SchoolDesk_01, desk_lamp_arm_01, dining_chair_02, WoodenTable_02, sofa_02, modern_coffee_table_01, throw_pillows_01, pachira_aquatica_01, modern_ceiling_lamp_01, office_notepads, wall_clock, ceramic_vase_01, Ottoman_01, lifebuoy, wine_bottles_01, wooden_crate_01, plastic_crate_01, wheelchair_01, WetFloorSign_01, korean_fire_extinguisher_01, old_tyre, caged_hanging_light, Television_01, tea_set_01, vintage_suitcase |

Gündelik mekânlar (`ev`, `ofis`) için eklenen dokular/modeller de Poly Haven CC0'dır; aynı betikle indirildi
(toplam ek boyut yaklaşık 2,8 MB; her mekân yalnızca kendi varlıklarını, ilk açıldığında yükler).

Zayıf kalan mekânların ikinci elden geçirilişinde (sahil, barınak, gazino bahçesi/üst kat, vapur, resmî daire, hastane,
mahzen, iskele, avukat bürosu) 12 küçük Poly Haven CC0 modeli daha eklendi: lifebuoy, wine_bottles_01, wooden_crate_01,
plastic_crate_01, wheelchair_01, WetFloorSign_01, korean_fire_extinguisher_01, old_tyre, caged_hanging_light,
Television_01, tea_set_01, vintage_suitcase (https://polyhaven.com/a/<kimlik>, CC0 1.0; toplam yaklaşık 2,3 MB, aynı betikle küçültüldü).
Aynı turda kodla üretilenler (`src/scene/sets/_gece.js`, projeye ait): gece gök kubbesi, ışık havuzları ve haleler, yakın kıyı
siluetleri (ışıklı pencereli yapılar, cami, ağaçlar), balıkçı teknesi gövdeleri, tabela ve afiş dokuları.

Kodla üretilenler (`src/scene/sets/_prosedur.js`, projeye ait): kilim/halı desenleri, kumaş dokusu, soyut ve manzara tablolar,
pencere dışı İstanbul manzarası (gündüz/gece), ekran içerikleri (kod, hesap tablosu, grafik, haber, mesajlaşma), dışarıdan görülen
yanık/karanlık pencereler, kartlı ağaç taçları, çiçek tarhları, çarşaf örtülü eşyalar, kitap sıraları, fincan/bardak, kablolar.
Ayrıca: su yüzeyinin dalga normal haritası, gökyüzü (three.js Sky), karşı kıyı silueti ve ışıkları,
yıldızlar, ay, ahşap fıçılar, piyano, sandık, demir kapı, sandal, ağaçlar, çiçekler ve mekânların duvar/zemin geometrisi.

## Sesler

Oyundaki bütün sesler Web Audio API ile **kodla üretilir**: ses dosyası yoktur, hepsi projeye aittir, lisans sorunu yoktur.

| Ses | Kaynak | Lisans |
|---|---|---|
| Müzik temaları: menü, dram, polisiye, fantastik, mafya (tango), romantik komedi, gerilim | Kodla üretildi, `src/audio/muzik.js` (çalgılar `src/audio/sentez.js`) | Projeye ait |
| Gerilim katmanı (drone + kalp atışı; `gergin` ve `gece` ruh hâllerinde açılır) | Kodla üretildi, `src/audio/muzik.js` (`gerilimKur`) | Projeye ait |
| Mekân sesleri: dalga ve martı, su damlası + oda yankısı, monitör bip'i + floresan vızıltısı, şehir uğultusu + uzak araba, kuş + esinti, saat tıkırtısı, kalabalık uğultusu + bardak, oda tonu | Kodla üretildi, `src/audio/ortam.js` | Projeye ait |
| Arayüz sesleri: satır tıkı, karar tonu, ödül melodisi, bölüm sonu kapanışı | Kodla üretildi, `src/audio/arayuz.js` | Projeye ait |

Not: OpenGameArt'taki CC0 işaretli bir martı kaydı değerlendirildi ama yükleyicinin kaydı başkasının videosundan
kestiği anlaşıldığı için (lisans zinciri belirsiz) kullanılmadı. Gerçek bir martı kaydı eklemek için
`public/audio/` altına dosya koyup `src/audio/ortam.js` içindeki `MARTI_DOSYALARI` listesine yazmak yeterli.

## 2D çizim karakterler (src/karakter2d/)

Dış varlık kullanılmadı. Bütün karakter görselleri (yüz, gözler, saç modelleri, kıyafetler, aksesuarlar, ifadeler)
`src/karakter2d/` içindeki kodla, parametrik ve katmanlı SVG olarak çalışma anında üretilir; bu kod projenin kendi
kodudur. Hazır vektör parça, yazı tipi ya da görsel üretim servisi kullanılmadı, dolayısıyla ek lisans yükümlülüğü yoktur.

## Yazı tipleri

Hepsi Google Fonts'tan indirilen, değiştirilmemiş woff2 dilimleri (latin + latin-ext); `public/fonts/` altında yerelden yüklenir
(çevrimdışı/PWA). Lisans: **SIL Open Font License 1.1** (https://openfontlicense.org). Türkçe glifler (ç ğ ı İ ö ş ü â î û) her birinde
fontTools ile ve tarayıcıda (Chrome CDP `getPlatformFontsForNode`: yedek fonta düşüş yok) doğrulandı.

| Dosyalar (public/fonts/) | Font | Kaynak | Kullanım (`--font-*` değişkeni) |
|---|---|---|---|
| `anton-latin*.woff2` | Anton (Vernon Adams, The Anton Project Authors) | https://fonts.google.com/specimen/Anton | `--font-baslik`: logo, bölüm/son başlıkları, bölüm başlıkları, mekân kartı |
| `manrope-latin*.woff2` | Manrope, değişken 200-800 (The Manrope Project Authors) | https://fonts.google.com/specimen/Manrope | `--font-metin`: diyalog, anlatı, seçimler, bütün arayüz |
| `fraunces-latin*.woff2` | Fraunces, değişken (The Fraunces Project Authors) | https://fonts.google.com/specimen/Fraunces | `--font-dizi`: kapaklardaki ve açılıştaki dizi adları |

Telefon (mesajlaşma) ekranı `--font-ui` ile cihazın sistem fontunu kullanır. Elenen adaylar: Bebas Neue (yalnızca büyük harf;
küçük i ile ı aynı I glifine düştüğü için Türkçe ayrımı kayboluyor), Playfair Display (önceki başlık fontu, okunabilirlik).
