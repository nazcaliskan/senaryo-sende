# Varlıklar ve lisansları

Oyundaki bütün dış kaynaklı varlıklar burada listelenir. Hepsi ticari kullanıma uygundur.

## 3D insanlar (src/insan/, public/insan/)

Oyunun varsayılan karakterleri. **Bütün kaynaklar CC0 1.0** (MakeHuman topluluğu, https://static.makehumancommunity.org/assets/assetpacks/index.html);
MakeHuman / MPFB2 ile üretilen insan modelleri de CC0'dır. Ücretli ya da kayıt isteyen bir servis kullanılmadı.

| Kullanılan | Kaynak paket(ler) | Lisans |
|---|---|---|
| Taban ağı (hm08), hedefler (kilo, kas, yaş, etnik köken, yüz biçimleri), oyun motoru iskeleti (`game_engine`) | MPFB2 2.0.18 ile gelen sistem verisi (extensions.blender.org) | CC0 (veri); eklenti GPL, yalnızca üretimde araç olarak kullanıldı, oyuna girmez |
| Yüz ifadeleri (ARKit yüz birimleri: göz kırpma, çene, gülümseme, kaş...) | `faceunits01` (işlevsel paket) | CC0 |
| Deri dokuları: young/middleage/old × caucasian/african × female/male (12 doku) | `makehuman_system_assets` | CC0 |
| Göz (yüksek çözünürlüklü göz ağı, 8 iris dokusu), diş, dil | `makehuman_system_assets`, `system_eye_materials01` | CC0 |
| Saç, kaş, kirpik, sakal, kıyafet, ayakkabı, gözlük, şapka (aşağıdaki tablo) | `makehuman_system_assets`, `hair01`, `eyebrows01`, `eyelashes01`, `bodyparts05`, `shirts01`, `pants01`, `skirts01`, `suits01`, `dress01`, `shoes01`, `glasses01`, `hats01` | CC0 (her varlığın lisansı paket bildiriminden okunur; CC0 olmayan varlık üretimi durdurur) |

Elenenler: `shoes01` paketindeki `culturalibre_heroine_boots_4` (CC-BY), CC-BY paketlerinin tamamı (hair02/03, shirts02/03, ...),
ve `system_eye_materials03` (CC-BY). Quaternius tabanlı eski 3D avatar (public/models) kaldırıldı.

**Üretim hattı** (`scripts/insan/`, Blender ve ham varlıklar depoya girmez): `hepsi.sh` →
`uret.py` (Blender 4.5 LTS + MPFB2, başsız: beden, şekil anahtarları, iskelet, varlıkların uydurulması, GLB) →
`paketle.mjs` (gltf-transform: 12 bit nicemleme, seyrek şekil anahtarları, meshopt) →
`dokular.py` (WebP dokular: deri 1K + masaüstü yakın çekim için 2K, kıyafet/saç gri ayrıntı + renk sınıfı maskesi, `insan.json` bildirimi).
`galeri_render.py`: kalite karşılaştırması için Blender EEVEE galeri görüntüsü (docs/ekran/3d/).

| Kimlik (public/insan/<cins>/) | Tür | MakeHuman varlığı | Paket | Yazar | Lisans |
|---|---|---|---|---|---|
| `kirpik1` | Kirpik | eyelashes01 | makehuman_system_assets | makehuman_system | CC0 |
| `kirpik2` | Kirpik | eyelashes02 | makehuman_system_assets | makehuman_system | CC0 |
| `kirpik3` | Kirpik | eyelashes03 | makehuman_system_assets | makehuman_system | CC0 |
| `kas01` | Kaş | eyebrow001 | makehuman_system_assets | makehuman_system | CC0 |
| `kas02` | Kaş | eyebrow002 | makehuman_system_assets | makehuman_system | CC0 |
| `kas03` | Kaş | eyebrow003 | makehuman_system_assets | makehuman_system | CC0 |
| `kas04` | Kaş | eyebrow004 | makehuman_system_assets | makehuman_system | CC0 |
| `kas05` | Kaş | eyebrow005 | makehuman_system_assets | makehuman_system | CC0 |
| `kas06` | Kaş | eyebrow006 | makehuman_system_assets | makehuman_system | CC0 |
| `kas07` | Kaş | eyebrow007 | makehuman_system_assets | makehuman_system | CC0 |
| `kas08` | Kaş | eyebrow008 | makehuman_system_assets | makehuman_system | CC0 |
| `kas09` | Kaş | eyebrow009 | makehuman_system_assets | makehuman_system | CC0 |
| `kas10` | Kaş | eyebrow010 | makehuman_system_assets | makehuman_system | CC0 |
| `kas11` | Kaş | eyebrow011 | makehuman_system_assets | makehuman_system | CC0 |
| `kas12` | Kaş | eyebrow012 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_long01` | Saç | long01 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_cl01` | Saç | culturalibre_hair_01 | hair01 | culturalibre | CC0 |
| `sac_bob02` | Saç | bob02 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_kakul` | Saç | toigo_blunt_bob_with_bangs | hair01 | MargaretToigo | CC0 |
| `sac_kivrik` | Saç | toigo_curled_under_bob | hair01 | MargaretToigo | CC0 |
| `sac_topuz` | Saç | rehmanpolanski_hair_bun_brown | hair01 | RehmanPolanski | CC0 |
| `sac_yantopuz` | Saç | elvs_reverse_french_braid_bun | hair01 | Elvaerwyn | CC0 |
| `sac_atkuyrugu` | Saç | ponytail01 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_bobcut` | Saç | littleright_bobcut_hair | hair01 | littleright | CC0 |
| `sac_orgu` | Saç | braid01 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_bulut` | Saç | cortu_strawberry_cloud_hair | hair01 | Cortu | CC0 |
| `sac_kut` | Saç | toigo_blunt_bob | hair01 | MargaretToigo | CC0 |
| `sac_kut2` | Saç | toigo_inverted_bob | hair01 | MargaretToigo | CC0 |
| `sac_short01` | Saç | short01 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_short02` | Saç | short02 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_short03` | Saç | short03 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_short04` | Saç | short04 | makehuman_system_assets | makehuman_system | CC0 |
| `sac_cl02` | Saç | culturalibre_hair_02 | hair01 | culturalibre | CC0 |
| `sac_cl05` | Saç | culturalibre_hair_05 | hair01 | culturalibre | CC0 |
| `sakal_scruffy` | Sakal/bıyık | wdg_scruffy_beard | bodyparts05 | WDG | CC0 |
| `sakal_biyik` | Sakal/bıyık | rehmanpolanski_moustache_viking | bodyparts05 | RehmanPolanski | CC0 |
| `sakal_keci` | Sakal/bıyık | culturalibre_faun_beard | bodyparts05 | culturalibre | CC0 |
| `gozluk_kare` | Gözlük | spamrakuen_tbm_glasses_frames_01 | glasses01 | spamrakuen | CC0 |
| `gozluk_ince` | Gözlük | kwnet_at_optical_glasses | glasses01 | kwnet_at | CC0 |
| `gozluk_yuvarlak` | Gözlük | toigo_round_glasses_leopard | glasses01 | MargaretToigo | CC0 |
| `gozluk_kedi` | Gözlük | spamrakuen_sagerfrogs_glasses_01 | glasses01 | spamrakuen | CC0 |
| `sapka_kasket` | Şapka | jujube_newsboy_cap | hats01 | jujube | CC0 |
| `sapka_fotr` | Şapka | fedora01 | makehuman_system_assets | makehuman_system | CC0 |
| `ust_tisort_e` | Üst giysi | elvs_crude_t-shirt_male | shirts01 | Elvaerwyn | CC0 |
| `ust_tisort_k` | Üst giysi | joepal_crude_t-shirt_female | shirts01 | Joel Palmius | CC0 |
| `ust_tisort` | Üst giysi | toigo_basic_tucked_t-shirt | shirts01 | MargaretToigo | CC0 |
| `ust_polo` | Üst giysi | namuhekam_male_polo_shirt | shirts01 | namuhekam | CC0 |
| `ust_kazak` | Üst giysi | toigo_fisherman_sweater | shirts01 | MargaretToigo | CC0 |
| `ust_askili` | Üst giysi | toigo_camisole_top | shirts01 | MargaretToigo | CC0 |
| `ust_atlet` | Üst giysi | toigo_keyhole_tank_top | shirts01 | MargaretToigo | CC0 |
| `ust_korse` | Üst giysi | toigo_bodice-style_top | shirts01 | MargaretToigo | CC0 |
| `set_e_gomlek` | Takım (üst+alt) | male_casualsuit01 | makehuman_system_assets | makehuman_system | CC0 |
| `set_e_uzunkol` | Takım (üst+alt) | male_casualsuit02 | makehuman_system_assets | makehuman_system | CC0 |
| `set_e_cizgili` | Takım (üst+alt) | male_casualsuit03 | makehuman_system_assets | makehuman_system | CC0 |
| `set_e_tisort` | Takım (üst+alt) | male_casualsuit04 | makehuman_system_assets | makehuman_system | CC0 |
| `set_e_mont` | Takım (üst+alt) | male_casualsuit05 | makehuman_system_assets | makehuman_system | CC0 |
| `set_e_beyaz` | Takım (üst+alt) | male_casualsuit06 | makehuman_system_assets | makehuman_system | CC0 |
| `set_e_takim` | Takım (üst+alt) | male_elegantsuit01 | makehuman_system_assets | makehuman_system | CC0 |
| `set_e_tulum` | Takım (üst+alt) | male_worksuit01 | makehuman_system_assets | makehuman_system | CC0 |
| `set_k_kot` | Takım (üst+alt) | female_casualsuit01 | makehuman_system_assets | makehuman_system | CC0 |
| `set_k_sort` | Takım (üst+alt) | female_casualsuit02 | makehuman_system_assets | makehuman_system | CC0 |
| `set_k_bluz` | Takım (üst+alt) | female_elegantsuit01 | makehuman_system_assets | makehuman_system | CC0 |
| `set_k_spor` | Takım (üst+alt) | female_sportsuit01 | makehuman_system_assets | makehuman_system | CC0 |
| `takim_k` | Takım (üst+alt) | toigo_female_suit | suits01 | MargaretToigo | CC0 |
| `takim_k2` | Takım (üst+alt) | toigo_female_suit_2 | suits01 | MargaretToigo | CC0 |
| `takim_k_kruvaze` | Takım (üst+alt) | toigo_female_double-breasted_suit | suits01 | MargaretToigo | CC0 |
| `takim_e` | Takım (üst+alt) | toigo_male_suit_3 | suits01 | MargaretToigo | CC0 |
| `takim_e_kravat` | Takım (üst+alt) | toigo_male_suit_tie_and_jacket | suits01 | MargaretToigo | CC0 |
| `takim_e_kruvaze` | Takım (üst+alt) | toigo_male_double-breasted_suit | suits01 | MargaretToigo | CC0 |
| `takim_e_smokin` | Takım (üst+alt) | toigo_suit_with_dinner_jacket | suits01 | MargaretToigo | CC0 |
| `elbise_duz` | Elbise/tunik | toigo_shift_dress | dress01 | MargaretToigo | CC0 |
| `elbise_halter` | Elbise/tunik | toigo_halter_dress_knee_length | dress01 | MargaretToigo | CC0 |
| `elbise_yaka` | Elbise/tunik | toigo_keyhole_neck_dress | dress01 | MargaretToigo | CC0 |
| `elbise_yazlik` | Elbise/tunik | toigo_camisole_dress_with_full_skirt | dress01 | MargaretToigo | CC0 |
| `elbise_korse` | Elbise/tunik | toigo_bodice_dress_with_lace_ruffle_skirt | dress01 | MargaretToigo | CC0 |
| `elbise_tunik` | Elbise/tunik | wdg_mycenaean_tunic | dress01 | WDG | CC0 |
| `elbise_kimono` | Elbise/tunik | mindfront_kimono | dress01 | Mindfront | CC0 |
| `alt_pantolon` | Alt giysi | toigo_wool_pants | pants01 | MargaretToigo | CC0 |
| `alt_kargo` | Alt giysi | cortu_cargo_pants | pants01 | Cortu | CC0 |
| `alt_etek_uzun` | Alt giysi | toigo_long_full_skirt | skirts01 | MargaretToigo | CC0 |
| `alt_etek_kat` | Alt giysi | toigo_tiered_skirt | skirts01 | MargaretToigo | CC0 |
| `ayk_klasik` | Ayakkabı | shoes01 | makehuman_system_assets | makehuman_system | CC0 |
| `ayk_spor` | Ayakkabı | shoes02 | makehuman_system_assets | makehuman_system | CC0 |
| `ayk_bot` | Ayakkabı | shoes03 | makehuman_system_assets | makehuman_system | CC0 |
| `ayk_siyah` | Ayakkabı | shoes04 | makehuman_system_assets | makehuman_system | CC0 |
| `ayk_beyaz` | Ayakkabı | shoes05 | makehuman_system_assets | makehuman_system | CC0 |
| `ayk_lacivert` | Ayakkabı | shoes06 | makehuman_system_assets | makehuman_system | CC0 |
| `ayk_babet` | Ayakkabı | toigo_flats | shoes01 | MargaretToigo | CC0 |
| `ayk_balerin` | Ayakkabı | toigo_ballet_flats | shoes01 | MargaretToigo | CC0 |
| `ayk_bot_k` | Ayakkabı | toigo_ankle_boots_female | shoes01 | MargaretToigo | CC0 |
| `ayk_bot_e` | Ayakkabı | toigo_ankle_boots_male | shoes01 | MargaretToigo | CC0 |
| `ayk_topuklu` | Ayakkabı | toigo_stiletto_booties | shoes01 | MargaretToigo | CC0 |

## Hikâye kapakları (public/kapak/)

`public/kapak/<id>.webp` (dikey 1000x1500, menü kartı) ve `<id>_genis.webp` (yatay 1920x1080, hikâye ayrıntısı) bu
projede **Blender 4.5 Cycles** ile üretildi (`scripts/kapak/hepsi.sh`: `hazirla.mjs` -> `kapak.py` -> `son.py`; plan:
`scripts/kapak/plan.json`). Ücretli servis ya da yapay zekâ görsel üreticisi kullanılmadı. İçerik:

| Öğe | Kaynak | Lisans |
| --- | --- | --- |
| Karakterler | Oyundaki 3D insanlarla aynı ağlar, şekil anahtarları ve dokular (`public/insan/`, MakeHuman/MPFB2 CC0 varlıkları; yukarıdaki tablo). Kadro eşlemesi oyundakiyle aynı (`src/insan/esle3d.js`), duruşlar kemik döndürme + iki kemikli IK ile | CC0 1.0 |
| Arka plan ve ortam ışığı | Poly Haven HDRI'ları (4K, kapak üretiminde indirilir, depoya girmez): golden_bay, shanghai_bund, vignaioli_night, construction_yard, small_empty_room_2, brown_photostudio_05, art_studio, unfinished_office_night, blue_lagoon_night, courtyard_night, cobblestone_street_night, fireplace, warm_bar, sundowner_deck, castle_zavelstein_cellar (https://polyhaven.com) | CC0 1.0 |
| Küçük sahne öğeleri | Kodla üretildi (yağmur çizgileri, bokeh ışıkları, vinç siluetti, pencere kasaları, telefon, yaka kartı, fincan, çay bardağı) | Proje |
| Yazı | Görsele gömülmez; başlık HTML'de Fraunces/Anton ile yazılır (Türkçe karakterler net kalır) | OFL (yazı tipleri bölümü) |

Görüntülerin kendisi bu projenin üretimidir ve projeyle aynı koşullarla kullanılır; içindeki bütün üçüncü taraf
varlıklar CC0 olduğundan atıf zorunluluğu yoktur (yine de kaynaklar yukarıda listelenmiştir).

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

### v3 gerçekçilik turu (Poly Haven, CC0 1.0)

Hepsi https://polyhaven.com/a/<kimlik> adresinden, `scripts/build-sahne.mjs` ile indirilip küçültüldü (dokular 512 px WebP;
küçük eşyaların model dokuları 256 px; modeller en çok 8 bin köşe, meshopt; HDRI'lar `scripts/hdr-kucult.mjs` ile 512x256).
Toplam ek boyut yaklaşık 6,8 MB; her mekân yalnızca kendi kullandıklarını ilk açıldığında yükler (en büyük ek: sokak, ~1,4 MB).

| Tür | Poly Haven kimlikleri (public/sahne/...) |
|---|---|
| PBR dokular (`doku/`) | asphalt_02, pavement_02, worn_plaster_wall, painted_worn_brick, concrete_wall_004, painted_metal_shutter, old_wood_floor, marble_tiles, interior_tiles, wood_floor_deck, rusty_painted_metal, concrete_floor_worn_001, beige_wall_001, rectangular_parquet |
| HDRI (`hdri/`) | comfy_cafe (kafe), warm_bar (gazino), school_hall (okul), old_room (apartman) |
| Modeller (`model/`) | covered_car, metal_trash_can, trashbag, exterior_aircon_unit, utility_box_01, water_manhole_cover, rollershutter_door, industrial_wall_lamp, hanging_industrial_lamp, CashRegister_01, classic_laptop, binder_notebook, drawer_cabinet, SchoolChair_01, standing_chalkboard_01, medical_box, cardboard_box_01, potted_plant_01, ornate_mirror_01, vintage_grandfather_clock_01, ocean_buoy, life_jacket, alarm_clock_01, standing_picture_frame_01 |

Aynı turda kodla üretilenler (`src/scene/sets/_sinema.js` ve `src/scene/post.js`, projeye ait): ışık hüzmeleri (lamba konileri,
pencereden giren ışık kütleleri), toz zerreleri, ıslak zemin ve su birikintisi maskeleri (düzlemsel yansıma gölgelendiricisi),
neon tabela dokuları, kir/aşınma çıkartmaları (duvar dibi, yağmur akıntısı, leke, is), dükkân vitrini içleri, polis
minibüsü gövdesi; görüntü hattında AgX ton eşleme (Blender/Filament'teki açık kaynak AgX sabitleri, three.js'teki uygulamanın
aynısı), renk derecelendirme, alan derinliği, kromatik sapma ve film greni gölgelendiricileri.

Kodla üretilenler (`src/scene/sets/_prosedur.js`, projeye ait): kilim/halı desenleri, kumaş dokusu, soyut ve manzara tablolar,
pencere dışı İstanbul manzarası (gündüz/gece), ekran içerikleri (kod, hesap tablosu, grafik, haber, mesajlaşma), dışarıdan görülen
yanık/karanlık pencereler, kartlı ağaç taçları, çiçek tarhları, çarşaf örtülü eşyalar, kitap sıraları, fincan/bardak, kablolar.
Ayrıca: su yüzeyinin dalga normal haritası, gökyüzü (three.js Sky), karşı kıyı silueti ve ışıkları,
yıldızlar, ay, ahşap fıçılar, piyano, sandık, demir kapı, sandal, ağaçlar, çiçekler ve mekânların duvar/zemin geometrisi.

## Sesler

### Müzik ve ortam kayıtları (public/muzik/)

Müzik temaları artık **gerçek, profesyonel kaydedilmiş** parçalarla çalar; liste ve meta veriler `src/audio/kayitlar.js`,
çalma mantığı `src/audio/kayit.js` (tembel yükleme, parçalar arası çapraz geçiş, ducking ve kaydırıcılar aynı karıştırıcıdan).
Dosya indirilemez / çözülemezse (ya da tarayıcı Opus/WebM desteklemiyorsa) eski sentez temaya / sentez ortama düşülür.
Hazırlık: `node scripts/build-muzik.mjs` (ffmpeg): sondaki sessizlik kesildi, uzun parçalar 120 sn'de 4 sn fade ile kesildi,
iki geçişli loudnorm ile **-18 LUFS** (tepe -1,5 dBTP), uçlarda kısa fade, **96 kbps stereo Opus/WebM**. Toplam müzik 23,4 MiB
(24,5 MB), ortam 1,7 MiB. Hiçbiri ilk yüklemede indirilmez; service worker çalındıkça önbelleğe alır.

FreePD.com 2025'te kapandı; parçalar sitenin Wayback Machine kopyasından (`web.archive.org/web/2024id_/https://freepd.com/music/<ad>.mp3`)
indirildi. FreePD'nin lisans beyanı (arşivlenmiş ana sayfa): "This music is all licensed CC0 1.0 Universal Public Domain Dedication",
yazılımda kullanım açıkça serbest. Sanatçı adları FreePD kategori sayfalarındaki "Written by" satırlarından alındı.

| Dosya (`public/muzik/`) | Tema | Parça | Sanatçı | Kaynak | Lisans |
|---|---|---|---|---|---|
| `menu_shining_stars.webm` | menü | Shining Stars | Rafael Krux | https://freepd.com/romantic.php | CC0 1.0 |
| `romantik_romantic_inspiration.webm` | romantik | Romantic Inspiration | Rafael Krux | https://freepd.com/romantic.php | CC0 1.0 |
| `romantik_lovely_piano_song.webm` | romantik | Lovely Piano Song | Rafael Krux | https://freepd.com/romantic.php | CC0 1.0 |
| `dram_nostalgic_piano.webm` | dram | Nostalgic Piano | Rafael Krux | https://freepd.com/romantic.php | CC0 1.0 |
| `dram_hidden_truth.webm` | dram | Hidden Truth | Rafael Krux | https://freepd.com/horror.php | CC0 1.0 |
| `safak_motions.webm` | şafak | Motions | Rafael Krux | https://freepd.com/upbeat.php | CC0 1.0 |
| `gizem_ice_and_snow.webm` | gizem | Ice and Snow | Rafael Krux | https://freepd.com/scoring.php | CC0 1.0 |
| `fantastik_magic_in_the_garden.webm` | fantastik | Magic in the Garden | Rafael Krux | https://freepd.com/scoring.php | CC0 1.0 |
| `polisiye_satin_danger.webm` | polisiye | Satin Danger | Kevin MacLeod | https://freepd.com/horror.php | CC0 1.0 |
| `polisiye_night_on_the_docks_sax.webm` | polisiye | Night on the Docks - Sax | Kevin MacLeod | https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100137 | **CC BY 4.0** |
| `mafya_tango_de_manzana.webm` | mafya (tango) | Tango de Manzana | Kevin MacLeod | https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100404 | **CC BY 4.0** |
| `komedi_hopeful.webm` | komedi | Hopeful | Rafael Krux | https://freepd.com/comedy.php | CC0 1.0 |
| `komedi_vintage_party.webm` | komedi | Vintage Party | Rafael Krux | https://freepd.com/comedy.php | CC0 1.0 |
| `lofi_study_and_relax.webm` | lo-fi | Study and Relax | Kevin MacLeod | https://freepd.com/misc.php | CC0 1.0 |
| `lofi_sakin_wisdom_in_the_sun.webm` | davulsuz lo-fi | Wisdom in the Sun | Kevin MacLeod | https://freepd.com/misc.php | CC0 1.0 |
| `gerilim_horror_suspense.webm` | gerilim | Horror Suspense | Rafael Krux | https://freepd.com/horror.php | CC0 1.0 |
| `gerilim_horror_mystery.webm` | gerilim | Horror Mytery (sic) | Rafael Krux | https://freepd.com/horror.php | CC0 1.0 |

CC BY 4.0 atfı (oyunda Ayarlar ekranının altında "Müzik" başlığıyla gösterilir):
"Night on the Docks - Sax" ve "Tango de Manzana" Kevin MacLeod (incompetech.com),
Licensed under Creative Commons: By Attribution 4.0 License, http://creativecommons.org/licenses/by/4.0/ (dosyalar ses düzeyi
eşitleme, kesme ve fade ile değiştirildi).

Ortam kayıtları (Freesound, yalnızca **CC0 1.0**; HQ önizleme dosyalarından bir bölüm alınıp sonu başına çapraz geçişle
eklenerek dikişsiz döngü yapıldı):

| Dosya | Kullanım | Kayıt | Kaydeden | Kaynak | Lisans |
|---|---|---|---|---|---|
| `ortam_deniz.webm` | deniz kıyısı (iskele, sahil) | Seawash (calm) | craiggroshek | https://freesound.org/people/craiggroshek/sounds/176617/ | CC0 1.0 |
| `ortam_sokak.webm` | sokak | citystreet3.wav | moxobna | https://freesound.org/people/moxobna/sounds/36734/ | CC0 1.0 |
| `ortam_kafe.webm` | kafe | Bustling Cafe Ambience | Talitha5 | https://freesound.org/people/Talitha5/sounds/509950/ | CC0 1.0 |
| `ortam_yagmur.webm` | yağmur (içeride boğuk) | rain_near_smooth.aif | loopbasedmusic | https://freesound.org/people/loopbasedmusic/sounds/157487/ | CC0 1.0 |

Ağdan erişilemeyen kaynaklar (proxy 403): pixabay.com, filmmusic.io, chosic.com, musopen.org. freepd.com kapalı (Wayback kullanıldı).

### Kodla üretilen sesler

Aşağıdakiler Web Audio API ile **kodla üretilir** (projeye ait); müzik temalarının sentez sürümü kayıt yüklenemezse yedektir.

| Ses | Kaynak | Lisans |
|---|---|---|
| Müzik temaları (yedek): menü, dram, polisiye, fantastik, mafya (tango), romantik komedi, gerilim | Kodla üretildi, `src/audio/muzik.js` (çalgılar `src/audio/sentez.js`) | Projeye ait |
| Gerilim katmanı (drone + kalp atışı; `gergin` ve `gece` ruh hâllerinde açılır) | Kodla üretildi, `src/audio/muzik.js` (`gerilimKur`) | Projeye ait |
| Mekân sesleri: dalga ve martı, su damlası + oda yankısı, monitör bip'i + floresan vızıltısı, şehir uğultusu + uzak araba, kuş + esinti, saat tıkırtısı, kalabalık uğultusu + bardak, oda tonu | Kodla üretildi, `src/audio/ortam.js` | Projeye ait |
| Arayüz sesleri: satır tıkı, karar tonu, ödül melodisi, bölüm sonu kapanışı | Kodla üretildi, `src/audio/arayuz.js` | Projeye ait |

Not: OpenGameArt'taki CC0 işaretli bir martı kaydı değerlendirildi ama yükleyicinin kaydı başkasının videosundan
kestiği anlaşıldığı için (lisans zinciri belirsiz) kullanılmadı. Gerçek bir martı kaydı eklemek için
`public/audio/` altına dosya koyup `src/audio/ortam.js` içindeki `MARTI_DOSYALARI` listesine yazmak yeterli.

### Seslendirme ve kayıtlı efektler (ElevenLabs ile üretildi)

**Seslendirme** (`public/ses/<hikâye>/*.mp3`, `manifest.json`): anlatıcı ve karakter satırları ElevenLabs
metinden sese modeliyle (`eleven_turbo_v2_5`, Türkçe, `mp3_22050_32`) üretildi; betik `scripts/seslendir.mjs`,
harcama kaydı `scripts/ses_harcama.json`, satır → ses kaydı `scripts/ses_uretim.json`. Sesler ElevenLabs ses
kütüphanesinden (ana dili Türkçe olan sesler) seçildi; kullanım ElevenLabs hizmet koşullarına tabidir (ücretli
plan çıktısı).
Kapsam: hikâyelerin 1. bölümleri (bütçe sınırında sondaki hikâyede kısmi; ayrıntı `scripts/ses_harcama.json`).
`{ad}` gibi oyuncuya göre değişen yer tutuculu satırlar ve telefon ekranındaki yazışmalar seslendirilmez
(sessiz altyazı olarak akar; tarayıcının robotik konuşma sentezi kullanılmaz). Oyuncunun kendi repliği yoktur
(seçimler metin), seslendirilmez. Seslendirilmiş bölümler menüde ve bölüm listesinde "🎧 Sesli" rozetiyle
gösterilir (`src/audio/sesli_dizin.js`, `node scripts/sesli-dizin.mjs` üretir).

| Rol | ElevenLabs sesi |
|---|---|
| Anlatıcı: Gündelik Hayat, romantik komedi, fantastik (samimi/esprili) | GÖZDE ARIKAN |
| Anlatıcı: yalı, romantik dram (zarif) | MELTEM - Calm, Warm Turkish Narrator |
| Anlatıcı: gerilim, cinayet (ürkütücü) | Kartal - Deep Documentary & Audiobook |
| Anlatıcı: polisiye, mafya (olgun erkek) | Kaan - Deep, Warm Storyteller & Narrator |
| Karakterler | `src/audio/karakter_sesleri.js` (`ESLEME`: hikâye → karakter → ses; `SESLER`: ad, cinsiyet, yaş) |

Karakterlerde kullanılan kütüphane sesleri: Ahmet Karagulle, Ahu - Cheerful, Encouraging and Inviting, Aras, Arif Yaşaroğlu - Dublaj Sanatçısı, Aslan - Natural Turkish Male Narrator, Ayla - Warm & Reassuring Storyteller, Bahadır - Podcast Host, Barış - Warm Turkish Narrator, Birgül, Boğaçhan, Cansu, Dilara - Warm, Natural, Conversational, Doğucan - Calm Turkish Storyteller, Duygu C - Clear, Warm, Duygu Eris - Warm, Encouraging and Soft, Ece - Soft and Soulful, Eda Atlas - Smooth, Clear and Balanced, Efe - Energetic and Friendly, Elif E. - Clear & Warm Turkish, emir, Emir Berat - Dynamic Podcast Host, EmirGasim Emiqa - Energetic Turkish Male, Eray.voice, Ergun Kalbak, Erman - Professional Storyteller, Esra - Turkish, Warm & Energetic, Ezgi - Cute, Füsun Tuncer, Gamze - Excited, friendly, serious, Gökhan - Warm Turkish Narrator, Kerem - Deep and Commanding, Ladin Şahin - Sıcak ve Gizemli Anlatıcı, Mert - Calm and Articulate, Miren - Engaging & Friendly & Charming, Mustafa Hüseyin Keser, Nazlı - sosyal medya Türkçe ses, Nihat - The Timeless Voice, Perihan - Warm & Calm Mature Narrator, Saadet - Warm & Sophisticated, SABİR RASİM, Sadık Açıkgöz, Serhat Topcu, Seyfullah Kartal, Sibel Malkoc, Sinem Ferda, Tuğçe, Ümit - Mature, Reassuring, Confident, Zeki - Calm & Friendly, Zeynep - Graceful and Warm.

**Kayıtlı efektler** (`public/efekt/*.webm`): ElevenLabs ses efekti modeliyle (`eleven_text_to_sound_v3`) metinden
üretildi, -18 LUFS'a eşitlenip Opus/WebM'e çevrildi (`src/audio/efekt.js`). Dosya yüklenemezse eski sentez
(`src/audio/arayuz.js`) çalar. Efektler: telefon bildirimi, sohbet mesajı balonu (genel bir "pop", marka taklidi
değil), gönderme, kapı çalma, kapı açılıp kapanma, ayak sesleri, kalp atışı, delil zili, önemli karar vuruşu, bölüm
sonu vuruşu, bölüm açılış whoosh'u, kahkaha/kalabalık, motosiklet geçişi, yağmurda trafik, kart ödeme bip'i, ofis
klavyesi, çay kaşığı şıngırtısı, cam kırılması, uzaktan çığlık, araba freni.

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

## Güvence katmanı görüntüleri

`public/arka/<mekân>_y.webp` (1600×900, masaüstü kadrajı) ve `<mekân>_d.webp` (860×1864, dikey telefon kadrajı):
oyunun kendi 3D mekânlarının (yukarıdaki CC0 dokular, modeller ve HDRI'larla) karakterler olmadan, yüksek kalitede
alınmış görüntüleri; `node scripts/arka-cek.mjs` (Playwright + headless chromium) üretir. Tuvalin arkasında CSS arka
planı olarak durur; WebGL çizemediğinde (WebGL2 yok, bağlam kaybı, siyah ekran, mekân yüklenemedi) mekân yine görünür
(`src/scene/arka.js`). Mekân değişirse görüntüler yeniden çekilmelidir.
