# Senaryo Sende

Kararlarını senin verdiğin, tarayıcıda çalışan etkileşimli bir dizi. Kendi avatarını yaratırsın, bir dünya seçersin
ve başrole geçersin: yalı draması, polisiye, fantastik gençlik, mafya draması, romantik komedi, gerilim. Kararlar
hikâyeyi değiştirir; her son koleksiyonuna bir ödül bırakır. *Sırr-ı Sahil* on bölümlük bir sezondur (her bölüm 6.000-7.000 kelime, 9-10 karar): kararların
ve karakterlerin sana duyduğu güven bölümden bölüme taşınır, final altı sondan birine, sezon boyunca kime güvendiğine göre açılır.

Three.js ile gerçek zamanlı 3B sahneler: gerçekçi, iskeletli insan modelleri (Microsoft Rocketbox; yüz ifadeleri, göz kırpma, bakış,
konuşma), PBR dokulu mekânlar, HDRI ışık, bloom ve renk düzeltme, kodla üretilen müzik ve ortam sesleri.
Telefonda ana ekrana eklenebilir ve internet koparsa oynanmış bölümler çalışmaya devam eder.

## Çalıştırma

```bash
npm install
npm run dev      # geliştirme sunucusu (http://localhost:5173)
npm test         # hikâye grafiği ve motor testleri
npm run build    # dist/ klasörüne derler
npm run preview  # dist/'i http://localhost:4173 adresinde açar
```

`dist/` bir web sunucusundan açılmalıdır (modeller ve mekânlar ayrı dosyalardır; `file://` ile açılmaz).

## Yayınlama (GitHub Pages)

`.github/workflows/pages.yml`, `main` dalına her gönderimde testleri çalıştırır, oyunu derler ve GitHub Pages'te yayınlar.
Bir kez ayarlamak yeterli: depoda **Settings → Pages → Build and deployment → Source: GitHub Actions**.
Oyun `https://<kullanıcı>.github.io/<depo>/` adresinde açılır (`base: './'` sayesinde alt klasörde çalışır).

Telefonda: Safari'de *Paylaş → Ana Ekrana Ekle*, Chrome'da *Ana ekrana ekle*. Uygulama tam ekran açılır.
Service worker (`public/sw.js`) kabuğu ve oynanırken yüklenen her dosyayı saklar; çevrimdışıyken ekranda kısa bir uyarı çıkar.

## Ayarlar

Menüdeki **Ayarlar**: **Görüntü** (Fotogerçekçi — varsayılan, önerilen: Blender Cycles ile önceden çizilmiş mekân
plakaları ve karakter görüntüleri, WebGL kullanmaz; Gerçek zamanlı 3D; Çizim), günde bir bölüm (sonraki bölüm ertesi gün açılır), görüntü kalitesi (otomatik: telefon saniyede
30 karenin altına düşerse hafif modellere ve post-processing'siz çizime geçer), müzik ve efekt ses düzeyi.

## Klasörler

| Klasör | İçerik |
|---|---|
| `src/engine/` | Diyalog motoru (`dialog.js`), bayraklar ve kayıt (`progress.js`), ekran geçişi (`transition.js`), paylaşılan durum (`state.js`), grafik yardımcıları (`graph.js`) |
| `src/scene/` | three.js sahnesi (`stage.js`: ışık, kamera, geç yükleme), ruh hâlleri (`moods.js`: ışık ve post-processing değerleri), varlık yükleyici (`varlik.js`), post-processing (`post.js`), dış mekân parçaları (`dis.js`: gökyüzü, su, karşı kıyı), karakter üretimi (`character.js`), mekânlar (`sets/`, her mekân ayrı dosya ve ilk kullanıldığında yüklenir) |
| `public/sahne/` | Mekân dokuları, HDRI'lar ve modelleri (Poly Haven, CC0). Yeniden üretmek için `scripts/build-sahne.mjs` |
| `src/scene/fotograf/` | Fotogerçekçi biçim (varsayılan): plaka + karakter görüntüsü birleştirici (`sahne.js`: ufuk çizgisi hizalı yerleşim, nefes, göz kırpma, ses/hece ile ağız, ifade, Ken Burns, plakaya göre ton), bildirimler (`bildirim.js`), oyuncu rengi boyama (`boya.js`), biçim seçimi (`ayar.js`) |
| `public/foto/` | Fotogerçekçi görüntüler: `plaka/<mekân>/<ruh>_{y,d}.webp` (yatay / telefon), `kisi/<dünya.karakter>/` (gövde + ifade şeritleri, 900 ve 1400 px), bildirimler `plaka.json`, `kisi.json`. Üretim: `scripts/foto/` (`kisi-hepsi.sh`, `plaka-hepsi.sh`; Blender 4.5) |
| `src/avatar/` | Profil verisi (`profil.js`), avatar yaratma ekranının girişi (`creator.js`; düzenleyici `src/karakter2d/duzenleyici.js`, 3D'de önizleme sahnedeki 3D avatardır) |
| `src/insan/` | Gerçekçi 3D insanlar (varsayılan; Microsoft Rocketbox avatarları, MIT): 2D parametrelerden avatar seçimi ve renk değiştirme (`esle3d.js`, katalog `katalog3d.js`), kurma ve prosedürel canlandırma (`insan3d.js`: nefes, bakış, göz kırpma, hece hece ve ses genliğiyle ağız, ARKit yüz ifadeleri, el hareketleri, IK duruşları), PBR deri/saç/göz malzemeleri (`malzeme.js`), yükleme (`yukle.js`), geliştirme galerisi (`galeri.js`, `galeri.html`) |
| `public/insan/` | 3D insan varlıkları (Microsoft Rocketbox, MIT; avatar başına `model.glb` + WebP dokular ve maskeler, `insan.json`, lisans metni). Kaynak ve lisans: `ASSETS.md`. Yeniden üretmek için `scripts/insan-rb/hepsi.sh` (Blender 4.5) |
| `src/stories/` | Her hikâye ayrı dosya; sıralama `index.js` içinde. Sırr-ı Sahil `yali/` klasöründe: her bölüm ayrı dosya, sezon finali sonları `sonlar.js` |
| `src/ui/` | Menü, koleksiyon, kurallar, son ekranı |
| `legacy/` | Projenin tek dosyalık ilk hâli (karşılaştırma için) |

| `src/audio/` | Web Audio ile kodla üretilen müzik temaları, gerilim katmanı, mekân ve arayüz sesleri |
| `public/` | `insan/` (3D insanlar), `sahne/` (mekân varlıkları), `ikon/`, `manifest.webmanifest`, `sw.js` |
| `scripts/` | Varlık üretim betikleri (`insan-rb/`: 3D insan hattı; `build-sahne.mjs`, `hdr-kucult.mjs`) ve bölüm ölçümü (`bolum-ozet.mjs`) |
| `docs/YALI_KANON.md` | Sırr-ı Sahil'in yazılmış bölümleri, bütün bayraklar ve kanon ayrıntıları |

localStorage anahtarları: `senaryo_profil`, `senaryo_sonlar`, `senaryo_kayit`, `senaryo_kural`, `senaryo_ayar`.

Varlıkların kaynakları ve lisansları: `ASSETS.md` (hepsi CC0 ya da kodla üretilmiş).

## Yeni hikâye eklemek

1. `src/stories/` altına bir dosya aç (örnek: `ekip.js` kısa hikâye, `yali/` sezonlu hikâye).
2. Hikâye nesnesi: `{ id, ad, tur, sure, renk, ozet, set, cast, start, nodes }`.
   - `cast`: `{ anahtar: { ad, renk, sac, ek: ['kravat', 'uzun', 'topuz', 'biyik', 'onluk', 'sapka', 'ceket', 'baston', ...] } }`
     (yüz biçimi her karakterin anahtarından türetilir; istenirse `yuz: { yuzGen, cene, burun, gozAra, dudak }` verilebilir).
   - Düğüm: `{ lines: [[konuşan, metin, koşul?]], choices: [{ t, to, set?, guven?, toast?, if? }], next?, route?, set?: mekân, mood?, on: [sahnedekiler], bolum?: kart yazısı, ipucu? }`.
     Konuşan `'*'` ise anlatıcıdır; metinde `{ad}`, `{evlat}`, `{kh}`, `{Kh}` oyuncunun adı ve hitabıyla değişir.
   - Son: `{ end: 'klasik' | 'karanlik' | 'sapma' | 'komik' | 'buruk', ad, t, odul: { ad, aks? } }`.
3. `src/stories/index.js` içindeki `WORLDS` dizisine ekle.
4. `npm test`: her düğümün ve her karar dizisinin bir sona ulaştığını, karakter, mekân ve ruh hâli adlarının tanımlı olduğunu denetler.
   Sezonlu hikâyede bölüm ölçüleri için `node scripts/bolum-ozet.mjs <id> <bölüm no>`.

Mekânlar: `yali`, `iskele`, `mahzen`, `bahce`, `hastane`, `sokak`, `gazino`, `oda` (`src/scene/sets/`).
Yeni mekân için bu klasöre bir dosya ekleyip `sets/index.js`'e yazmak yeterli. Ruh hâlleri: `src/scene/moods.js`.

## Sezonlu hikâyeler

```js
{ id, ad, tur, cast, set, guven: { kenan: 3 },          // guven: başlangıç değerleri (yoksa 2)
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Sofra', start: 'b1', nodes: { ... } },        // oynanabilir bölüm
    { ad: 'Kriz' }                                       // düğümü yok: menüde "yakında"
  ] }] }
```

- Karar: `{ t, to, set: 'bayrak', guven: { kenan: -1, hatice: +1 }, toast: 'Kenan bunu unutmayacak.' }`. Güven 0-5 arasında kalır, ekranda sayı gösterilmez.
- Koşul (`lines[2]`, `if`, `route`): `'bayrak'`, `'!bayrak'`, `'selim>=3'`, `'hatice<2'`.
- `route: [[koşul, düğüm], ...]`: satırı olmayan düğümde hemen, satırı olan düğümde satırlar bitince ilk uyan koşula gider; son dal `''` olmalı.
- `son: true` olan düğümde bölüm biter; `gelecek` alanı bölüm sonu ekranında görünür. `end` olan düğümler sezonun gerçek sonlarıdır.
- Bayraklar ve güven değerleri bir sonraki bölüme taşınır. Ayarlardaki "Günde bir bölüm" açıksa sonraki bölüm ertesi gün açılır.
