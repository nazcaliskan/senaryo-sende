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
