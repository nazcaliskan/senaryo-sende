# Mantık ve sokak dili turu

Kullanıcı geri bildirimi: "Hikâyeler mantıklı değil (doesn't make sense)." "Daha sokak diliyle konuş." "Direkt başlaması lazım, hızlı hızlı anlatıp."

## 1. Mantık denetimi (önce bunu yap)
Hikâyeyi baştan sona (10 bölüm + sonlar + kanon) oku ve bir oyuncunun kafasını karıştıracak her şeyi listele, sonra düzelt:
- Neden-sonuç boşlukları: bir olay sebepsiz oluyorsa, karakter bir şeyi neden yaptığı belli değilse, ipucu hiç verilmeden sonuç çıkıyorsa.
- Oyuncu kim, neden orada, ne istiyor? 1. bölümün ilk 10 satırında net olmalı.
- Karakter tanıtımları: yeni biri çıktığında kim olduğu ve oyuncuyla ilişkisi tek cümleyle söylenmeli. Çok fazla isim varsa önemsizleri birleştir/isimsizleştir.
- Zaman çizelgesi ve yer tutarlılığı; önceki bölümde olanla çelişen satırlar.
- Seçimlerin sonucu anlaşılır olmalı: oyuncu seçtiği şeyin ne doğurduğunu sonraki 1-3 düğümde görmeli.
- Gizemlerde çözüm adil olmalı: ipuçları önceden verilmiş, çözüm 1-2 cümlede açıklanabilir.
- Anlaşılmayan, fazla edebî, dolambaçlı cümleleri sadeleştir.
Bulduklarını docs/<ID>_KANON.md sonuna "Mantık denetimi" başlığıyla kısa liste olarak yaz.

## 2. Dil: sokak dili, gündelik konuşma
- Anlatıcı: kanka gibi anlatan, hızlı, kısa, akıcı; "abi", "yani", "valla", "bi dakka", "neyse", "olay şu", "ne alaka" gibi gündelik İstanbul Türkçesi; espriler sokaktan. Edebî süs, uzun betimleme yok. Bir satır = bir hızlı fikir (1-2 kısa cümle), altyazı gibi okunsun.
- Diyaloglar: gerçek insanlar gibi — yarım cümleler, argo (küfür yok; "lan", "oğlum", "kızım", "hadi ya", "yok artık", "napıyosun" gibi hafif argo serbest), mesajlaşma dili ("tmm", "nbr", "slm" yalnızca telefon mesajlarında).
- Türe göre ayar: korku/gerilimde sokak dili gerilimi bozmasın; dram/yas sahnelerinde sade ve saygılı.
- Sesli okunacak: kısaltmaları anlatıcı satırlarında kullanma (mesaj içindekiler hariç).

## 3. Hız
- Bölüm açılışında uzun atmosfer girişi yok: ilk 3 satırda olay başlasın.
- Gereksiz tekrar ve dolgu satırlarını at. Kelime sayısı alt sınırı bu turda 4.000'dir (5.000 değil); içerik yoğun ve hızlı olsun.

## Dokunulmazlar
- Düğüm id'leri, `choices`/`to`/`set`/`guven`/`if`/`delil`/`route`/`next`/`son`/`end`/`tel`, satır koşulları, son ve ödül id'leri, hikâye/bölüm `ad` alanları korunur (kayıtlar bozulmasın). Mantık düzeltmesi için yeni düğüm/seçim ekleyebilirsin; mevcutları silmeden yönlendirebilirsin.
- test/yali.test.js'te aranan cümleler: "Hatice benim kızımdır", "Merdivenlerde bir gölge beliriyor. Kenan" (yali 1. bölüm, b3b) — korunmalı.
- Doğrulama: `SADECE_HIKAYE=<id> npm test` (uzun sürebilir; arka planda süre sınırsız çalıştır, bekle). git commit yapma.
