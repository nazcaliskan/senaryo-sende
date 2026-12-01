# 3 bölümlük hikâyeyi 10 bölüme uzatma

Önce `docs/YAZIM_REHBERI.md`'yi oku (kurallar, ton, veri biçimi). Örnek uzun sezon: `src/stories/yali/` ve `docs/YALI_KANON.md`.

1. Hikâyenin klasörünü (index.js, bolum1-3.js, sonlar.js varsa) tamamen oku. `docs/<ID>_KANON.md` dosyasını aç: 1-3. bölümün özeti, bütün bayraklar/ölçerler/deliller, karakterler, kanon ayrıntıları. Her yeni bölümden sonra bu dosyaya ekle (bağlam dolarsa buradan devam edersin).
2. 3. bölümün sonundaki final kararını ve sonlara yönlendirmeyi 10. bölüme taşı: 3. bölüm artık bir `son: true` düğümüyle (yeni bir sarsıcı gelişme ya da kanca, `gelecek` cümlesi) bitsin. 1-3. bölümün öbür düğümleri, kararları, bayrakları ve delilleri olduğu gibi kalsın.
3. 4-10. bölümleri yaz: her biri 5.000-6.000 kelime, 8-10 karar, 3-4 mekân; ara bölümlerde tek `son: true` + `gelecek`; önceki bölümlerin bayraklarına bağlı en az 6 satır; anlatıcı ağırlıklı (sesli okunacak). Hikâye büyüsün: yeni sırlar, yeni karakterler, yan hikâyeler, flört gelişimi, ters köşeler; gizem varsa çözüm 10. bölümde, kilit deliller sezona yayılsın.
4. 10. bölüm finaldir: mevcut bütün sonlar AYNI kimlik, `ad`, `odul`, `end` türüyle orada (metinleri sezona göre yeniden yazılabilir) ve hikâyenin `sonlar` sözlüğünde. İstersen 1-2 yeni son eklenebilir. Her son oynanarak ulaşılabilir olmalı.
5. index.js'te `sezonlar[0].bolumler`'e yeni bölümleri ekle; `sure: 'sezonluk dizi · 10 bölüm'`.
6. Doğrulama her bölümden sonra: `SADECE_HIKAYE=<id> npm test` geçmeli; `node scripts/bolum-ozet.mjs <id> <no>` ölçüleri tutmalı. Yalnızca kendi hikâyenin klasörüne ve kendi kanon dosyana dokun. Mekân/ruh hâli için yalnızca var olanları kullan (src/scene/sets/index.js, src/scene/moods.js); yeni mekân gerekiyorsa dosya başına not düş. git commit YAPMA.
7. Son raporu ÇOK kısa tut (en çok 10 satır): bölüm başlıkları, sonlar, ölçümlerin tuttuğu, varsa sorun.
