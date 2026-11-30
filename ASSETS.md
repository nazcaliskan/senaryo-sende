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

## Sesler

Oyundaki seslerin neredeyse hepsi Web Audio API ile **kodla üretilir** (dosya yok, projeye aittir, lisans sorunu yoktur).
Tek kayıt martı sesidir.

| Ses | Kaynak | Lisans |
|---|---|---|
| Müzik temaları: menü, dram, polisiye, fantastik, mafya (tango), romantik komedi, gerilim | Kodla üretildi, `src/audio/muzik.js` (çalgılar `src/audio/sentez.js`) | Projeye ait |
| Gerilim katmanı (drone + kalp atışı; `gergin` ve `gece` ruh hâllerinde açılır) | Kodla üretildi, `src/audio/muzik.js` (`gerilimKur`) | Projeye ait |
| Mekân sesleri: dalga, su damlası + oda yankısı, monitör bip'i + floresan vızıltısı, şehir uğultusu + uzak araba, kuş + esinti, saat tıkırtısı, kalabalık uğultusu + bardak, oda tonu | Kodla üretildi, `src/audio/ortam.js` | Projeye ait |
| Arayüz sesleri: satır tıkı, karar tonu, ödül melodisi, bölüm sonu kapanışı | Kodla üretildi, `src/audio/arayuz.js` | Projeye ait |
| Martı: `public/audio/marti1.mp3` … `marti4.mp3` | Rango Mango, *Solo Seagull Sound Effects*, https://opengameart.org/content/solo-seagull-sound-effects (`Seagull Ambient 1, 2, 3, 5.wav`) | CC0 1.0 |

Martı dosyaları ffmpeg ile mono, 22 050 Hz, 48 kbit/s MP3'e çevrildi, baştaki/sondaki sessizlik kırpıldı ve
tepe düzeyleri yaklaşık -3 dB'e eşitlendi (toplam ~47 KB).

**Kaynak notu:** OpenGameArt sayfası CC0 olarak işaretli; yükleyici, seslerin bir YouTube videosundan
(https://www.youtube.com/watch?v=Nm4gg6GBBcc) "paylaşma, ticari kullanım ve atıfsız kullanım izniyle" kesildiğini yazıyor.
Yani yükleyici kaydın ilk sahibi değil. Bu izin zinciri tartışmaya açık görülürse dosyaları silmek yeterlidir:
`public/audio/marti*.mp3` yüklenemezse `src/audio/ortam.js` martıyı kodla sentezler.

Freesound.org ve Kenney (kenney.nl) bu çalışma ortamında erişilebilir değildi; OpenGameArt'ta başka CC0 martı kaydı bulunamadı.
