# Anlatıcı cilası (akıcı + esprili anlatıcı)

Kullanıcı: "Anlatıcının konuşmaları daha akıcı ve komik olsun."

Hedef: Wattpad / Episode tadında, okuyana göz kırpan, kendine has sesi olan bir anlatıcı.
- **Akıcılık:** kesik kesik, telgraf gibi kısa cümleler yerine ritmi olan, birbirine bağlanan cümleler. Art arda gelen anlatıcı satırları tek düşünce akışı gibi okunmalı. Tekrarlayan kalıplardan ("Bir an susuyor." "Gözleri ...") kurtul. Sesli okununca (TTS) rahat okunmalı: parantez, kısaltma, emoji, ekran yönergesi yok; her satır 1-3 cümle; tırnak içinde iç ses kullanılabilir.
- **Mizah:** ikinci tekil şahısla oyuncuya takılan, gündelik gözlemlerle dolu espriler; ironi, abartma, beklenmedik benzetmeler, Türkçe günlük dil ("tabii ki", "ne yalan söyleyeyim", "bir de bu eksikti"). Her sahnede en az bir gülümseten an. Türe göre ayarla:
  - Komedi / gündelik / romantik: bol ve sıcak mizah.
  - Gizem / polisiye: kuru, zeki, kara mizah dokunuşları; gerilimi öldürmeden.
  - Korku / gerilim: mizah çok az ve sinir bozucu kara mizah biçiminde; ürkütücü an bozulmasın; esas odak akıcılık ve atmosfer.
  - Dram / ölüm / yas sahneleri: espri YOK, yalnızca akıcılık.
- Karakter diyaloglarını yalnızca anlatıcıyla çelişiyorsa ya da çok kesikse hafifçe düzelt; karakterlerin sesini değiştirme.

Dokunulmazlar (oyun mantığı):
- Yalnızca satır METİNLERİNİ değiştir. Düğüm id'leri, `choices`, `to`, `set`, `guven`, `if`, `delil`, `route`, `next`, `son`, `end`, `set`/`mood`/`on`, `tel`, satırların koşul (3. eleman) alanları, son/ödül id'leri AYNI kalır. Hikâye ve bölüm `ad` alanlarına dokunma (başka bir iş onları değiştiriyor).
- Satır ekleyip çıkarmak serbest ama koşullu satırları silme; bir koşullu satır önceki bölüm bayrağına bağlı olduğu için korunmalı.
- Seçim metinleri (`choices[].t`) kısa kalmalı; istersen daha esprili yap.
- Olayları, ipuçlarını, delilleri, kanonu değiştirme (docs/<ID>_KANON.md ile tutarlı kal).
- test/yali.test.js'teki doğrudan aranan cümleler korunmalı ("Hatice benim kızımdır", "Merdivenlerde bir gölge beliriyor. Kenan").
- Bölüm başına kelime sayısı 5.000'in altına düşmesin (`node scripts/bolum-ozet.mjs <id> <no>`).

Doğrulama: `SADECE_HIKAYE=<id> npm test` geçmeli (uzun sürebilir; arka planda, süre sınırsız çalıştır). git commit yapma.
