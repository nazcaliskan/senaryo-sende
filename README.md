# Senaryo Sende

Seçimlere dayalı, three.js ile çalışan etkileşimli hikâye oyunu.

## Çalıştırma

```bash
npm install
npm run dev      # geliştirme sunucusu
npm run build    # dist/index.html: tek dosya, tarayıcıda doğrudan açılabilir
npm test         # hikâye grafiği testleri
```

## Klasörler

| Klasör | İçerik |
|---|---|
| `src/engine/` | Diyalog motoru (`dialog.js`), bayraklar ve kayıt (`progress.js`), ekran geçişi (`transition.js`), paylaşılan durum (`state.js`), grafik yardımcıları (`graph.js`) |
| `src/scene/` | three.js sahnesi (`stage.js`), ruh hâlleri (`moods.js`), karakter üretimi (`character.js`), mekânlar (`sets/`, her mekân ayrı dosya) |
| `src/avatar/` | Profil verisi (`profil.js`), yüz dokusu (`faceTex.js`), avatar yaratma ekranı (`creator.js`) |
| `src/stories/` | Her hikâye ayrı dosya; sıralama `index.js` içinde |
| `src/ui/` | Menü, koleksiyon, kurallar, son ekranı |
| `legacy/` | Projenin tek dosyalık ilk hâli (karşılaştırma için) |

localStorage anahtarları: `senaryo_profil`, `senaryo_sonlar`, `senaryo_kayit`, `senaryo_kural`.

## Yeni hikâye eklemek

1. `src/stories/` altına `yali.js` biçiminde bir dosya yaz (düğümler, kararlar, sonlar).
2. `src/stories/index.js` içindeki `WORLDS` dizisine ekle.
3. `npm test`: bütün düğümlerin bir sona ulaştığını ve karakter/mekân adlarının tanımlı olduğunu denetler.
