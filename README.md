# Senaryo Sende

Seçimlere dayalı, three.js ile çalışan etkileşimli hikâye oyunu.

## Çalıştırma

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # dist/: bir web sunucusundan açılır (npm run preview ya da GitHub Pages)
npm run preview  # dist/'i http://localhost:4173 adresinde açar
npm test         # hikâye grafiği testleri
```

## Klasörler

| Klasör | İçerik |
|---|---|
| `src/engine/` | Diyalog motoru (`dialog.js`), bayraklar ve kayıt (`progress.js`), ekran geçişi (`transition.js`), paylaşılan durum (`state.js`), grafik yardımcıları (`graph.js`) |
| `src/scene/` | three.js sahnesi (`stage.js`: ışık, kamera, geç yükleme), ruh hâlleri (`moods.js`: ışık ve post-processing değerleri), varlık yükleyici (`varlik.js`), post-processing (`post.js`), dış mekân parçaları (`dis.js`: gökyüzü, su, karşı kıyı), karakter üretimi (`character.js`), mekânlar (`sets/`, her mekân ayrı dosya ve ilk kullanıldığında yüklenir) |
| `public/sahne/` | Mekân dokuları, HDRI'lar ve modelleri (Poly Haven, CC0). Yeniden üretmek için `scripts/build-sahne.mjs` |
| `src/avatar/` | Profil verisi (`profil.js`), gerçekçi insan modeli (`model.js`: morph'lar, makyaj katmanları, kıyafet, animasyon), avatar yaratma ekranı (`creator.js`), basit figürün yüz dokusu (`faceTex.js`) |
| `public/models/` | İnsan modelleri (GLB), yüksek ve hafif kalite. Kaynak ve lisans: `ASSETS.md`. Yeniden üretmek için `scripts/build-models.mjs` |
| `src/stories/` | Her hikâye ayrı dosya; sıralama `index.js` içinde. Yalıdaki Sır `yali/` klasöründe: her bölüm ayrı dosya, sezon finali sonları `sonlar.js` |
| `src/ui/` | Menü, koleksiyon, kurallar, son ekranı |
| `legacy/` | Projenin tek dosyalık ilk hâli (karşılaştırma için) |

localStorage anahtarları: `senaryo_profil`, `senaryo_sonlar`, `senaryo_kayit`, `senaryo_kural`, `senaryo_ayar`.

## Yeni hikâye eklemek

1. `src/stories/` altına `yali.js` biçiminde bir dosya yaz (düğümler, kararlar, sonlar).
2. `src/stories/index.js` içindeki `WORLDS` dizisine ekle.
3. `npm test`: bütün düğümlerin bir sona ulaştığını ve karakter/mekân adlarının tanımlı olduğunu denetler.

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
