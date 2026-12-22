# Yeni hikâyeler · üretilecek görüntüler

Bu dosyadaki hikâyelerin fotogerçekçi karakter görüntüleri (`public/foto/kisi/<hikâye>.<anahtar>/`) ve sinematik kapakları
(`public/kapak/<hikâye>.webp`, `<hikâye>_genis.webp`, `scripts/kapak/plan.json` girdisi) henüz üretilmedi.

Şimdilik nasıl görünüyorlar:
- Karakterler: oyun, karakterin 3D avatarının oyuncu görüntüsünü (özgün renkleriyle) kullanır (`src/scene/fotograf/bildirim.js` `kisiBul`).
  Avatar kadro eşlemesinden (`src/karakter2d/eslem.js` → `src/insan/esle3d.js` `avatarSec`) gelir; aşağıdaki tabloda yazılı. Aynı hikâyede iki
  karakter aynı yedek görüntüyü paylaşmaz (test denetler).
- Kapak: menü kartı `./kapak/<id>.webp` yüklenemeyince 2D yedek kapağa düşer (`src/ui/kapak.js`, `BAS` tablosundaki iki karakter).
- `src/stories/render_bekleyen.js` listesindeki hikâyeler için testler bu yedeklerin var olduğunu denetler.

Üretim (görsel hattı sahibi için): `node scripts/foto/kisi-hazirla.mjs <çıkış> firar.` ile tarifler çıkar, `scripts/foto/kisi-hepsi.sh firar.`
ile görüntüler üretilir; kapak için `scripts/kapak/plan.json`'a girdi eklenir. Hepsi bitince hikâye `RENDER_BEKLEYEN` listesinden çıkarılır.

## Babaanne Firarda (`firar`) · Gündelik hayat · yol komedisi
Kapak önerisi: Kocazeytin'in (dev, oyuk gövdeli yaşlı zeytin ağacı) altında, kırmızı traktör römorkunda saman balyalarının üstünde lila elbiseli
babaanne (Nebahat) gülüyor; önde kaptan kasketli Hüsnü direksiyonda. Işık: öğle, Ege güneşi. Plan karakterleri: `nebahat` (gulumse), `husnu` (gulumse).

| anahtar | ad | yaş / cinsiyet | görünüş | kıyafet | kişilik | şimdiki yedek avatar |
|---|---|---|---|---|---|---|
| nebahat | Babaannen (Nebahat) | 79 · kadın | beyaz saç topuz, ince gözlük, inci küpe | lila hırka / lila elbise; nikâhta krem, papatyalı yakalı gelinlik | emekli terzi, hazırcevap, inatçı, naftalin çeker | k22 |
| husnu | Hüsnü Kaptan | 81 · erkek | beyaz saç, beyaz pala bıyık, güneş yanığı | lacivert kaptan ceketi, kaptan kasketi | emekli vapur kaptanı, yavaş konuşur, fıkra anlatır | e32 |
| baba | Baban (Necati) | 58 · erkek | kırlaşmış saç, bıyık, gözlük | düz gömlek, yelek; finalde kahverengi eski ceket | emekli gümrük memuru, kuralcı, navigasyona küs | e23 |
| anne | Annen (Sevda) | 55 · kadın | koyu saç topuz | balıkçı yaka kazak, önlük | ordu doyuracak kadar yemek yapar, sessiz ağlar | k02 |
| gonul | Gönül Hala | 52 · kadın | kızıl boyalı uzun saç, koyu rimel | yeşil bluz | boşanmış, yüksek sesli, komplo teorisyeni, kalbi yumuşak | k05 |
| efe | Efe | 17 · erkek | koyu saç, ince | siyah kapüşonlu | her şeyi canlı yayınlar | e07 |
| baris | Barış | 31 · erkek | koyu saç, düzgün tıraş | ütülü beyaz gömlek, ceket | kabin memuru, kuru espri, titiz | e25 |
| nehir | Nehir Muhtar | 29 · kadın | koyu kumral, topuz ya da açık saç, güneş yanığı | kot tulum, lastik çizme; kına gecesinde elbise | genç muhtar, ziraat mühendisi, traktör kullanır | k17 |
| turan | Turan Amca | 61 · erkek | gri saç, kalın bıyık, göbekli | takım elbise | zeytinyağcı, güleç, borç batağında | e03 |
| haluk | Haluk Bey | 57 · erkek | jöleli koyu-gri saç | takım elbise, kravat | sigorta bölge müdürü, sert ama kırılgan | e24 |
| doktor | Dr. Sinan | 40 · erkek | koyu saç, gözlük | beyaz önlük | köy sağlık ocağı doktoru, vicdanıyla Turan arasında | e30 |
| memur | Nikâh Memuru Fikret Bey | 60 · erkek | gri saç, gözlük | gri takım elbise | resmî ama gülümser | e27 |
