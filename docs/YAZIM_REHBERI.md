# Senaryo Sende · hikâye yazım rehberi

Bu oyunda bir "hikâye", oyuncunun başrolde olduğu, kararlarla dallanan bir dizidir. Bu rehber hem kullanıcının
kurallarını hem de veri biçimini anlatır. Örnek dosyalar: `src/stories/yali/bolum2.js` (biçim açıklaması başında),
`src/stories/yali/bolum3.js` (uzun bölüm), `src/stories/yali/index.js` (sezonlu hikâye), `src/stories/yali/sonlar.js`.

## Kullanıcının kuralları (aynen uy)
- Anlatıcı ikinci tekil şahıs ve şimdiki zaman kullansın. Cümleler kısa olsun. Karakterler ne hissettiğini söylemesin; yaptıklarıyla göstersin.
- **Anlatıcı anlatsın:** satırların çoğu (en az yarısı) anlatıcı satırı olsun. Anlatıcı mekânı, ışığı, sesi, kokuyu, bakışları, elleri, susmaları anlatır; diyaloglar arasında boşluk bırakmaz. Anlatıcı metni ileride sesli okunacak (seslendirme): sesli okununca akıcı olsun, parantez, kısaltma, emoji, ekran yönergesi olmasın; her satır 1-3 cümle.
- Her sahne bir soruyla ya da yarım kalan bir hareketle kesilsin.
- Her karar düğümüne bir ipucu (`ipucu`) yaz: yolu söylemesin, neyin değişeceğini sezdirsin.
- Hiçbir ara karar hikâyeyi bitirmesin (sonlar yalnızca son bölümde). Her karar ya bir güven/ilişki değerini ya bir bayrağı değiştirsin; en az bir kararın sonucu aynı bölüm içinde görünsün.
- Oyuncunun adı `{ad}`, hitaplar `{evlat}`, `{kh}`, `{Kh}` ile yazılsın (oyuncu kadın da erkek de olabilir; cinsiyete bağlı Türkçe ifadelerden kaçın ya da hitapları kullan).
- Gerçek dizi, film ya da kitaplardan sahne, replik ya da karakter alma. Her şey özgün.
- Yeni mekân ya da karakter gerekiyorsa dosyanın başına not düş.

## Ton: Wattpad gibi sürükleyici
- Her bölümün ilk iki satırında bir kanca; her bölüm sonunda bir "bir bölüm daha" cümlesi.
- Sırlar, yanlış anlamalar, kıskançlık, gerilim, mizah. Okuru karakterlere bağlayan küçük, somut ayrıntılar (bir alışkanlık, bir söz, bir eşya).
- Flört sahneleri: tatlı, gergin, iması bol; çıplaklık ya da açık cinsellik yok (genel izleyici). Oyuncu kiminle yakınlaşacağını kararlarıyla seçer.
- Cinayet/polisiye: oyuncu gerçekten çözer. Delilleri bulur, tanıkları sorgular, çelişkiyi yakalar; doğru suçlama ancak doğru deliller toplandıysa açılır. Kırmızı ringa olsun ama hile olmasın: çözüm, okurun gördüğü delillerle mantıklı olarak bulunabilsin.

## Veri biçimi
```js
// Düğüm
{ set: 'mekan', mood: 'ruhHali', bolum: 'kart yazısı', on: ['karakter', 'karakter?bayrak'],
  lines: [[N, 'anlatıcı'], ['karakter', 'söz', 'koşul?']],
  ipucu: '...', choices: [{ t, to, set?: 'bayrak' | ['a','b'], guven?: { kim: +1 }, toast?: 'not', if?: 'koşul', delil?: 'kimlik' }],
  next?: 'düğüm', route?: [['koşul', 'düğüm'], ['', 'varsayılan']], delil?: 'kimlik', son?: true, gelecek?: '...' }
// Son (yalnızca son bölümde): { end: 'klasik'|'karanlik'|'sapma'|'komik'|'buruk', ad, t, odul: { ad, aks? }, set?, mood?, on? }
```
- Koşul: `'bayrak'`, `'!bayrak'`, `'aras>=3'` (ölçer karşılaştırması). Delil koşulu: `'delil_kimlik'`.
- Ölçerler (güven/ilişki) 0-5, başlangıç 2; adlarını hikâye seçer (ör. `aras`, `deniz`). `iliskiler: { aras: { ad: "Aras" }, amir: { ad: "Amir", tur: "guven" } }` verilirse (tur guven: kalp yerine ●, not "sana daha çok güveniyor") defterde kalp olarak görünür ve değişince "Aras bunu beğendi ♥" notu çıkar.
- Deliller: hikâye `deliller: { kimlik: { ad: 'Kısa ad', t: 'Bir cümlelik açıklama' } }` tanımlar; karar ya da düğüm `delil: 'kimlik'` verir; oyuncu defterinde görür.
- Bölüm: `{ ad, start, nodes, cast? }` · Sezonlu hikâye: `{ id, ad, tur, sure, renk, ozet, set, cast, guven?, iliskiler?, deliller?, sonlar?, sezonlar: [{ ad, bolumler: [...] }] }`.
- Her ara bölümde tam bir `son: true` düğümü (lines'ı olan, `gelecek` cümlesiyle); son bölümde `son: true` yok, `end` düğümleri var.
- Mevcut sonların koleksiyon anahtarını korumak için son düğümlerini hikâyenin `sonlar` sözlüğüne de koy (aynı kimlik, `ad`, `odul`, `end`).
- Mekânlar: `src/scene/sets/index.js` (SET_ADLARI). Ruh hâlleri: `src/scene/moods.js`. Karakter: `{ ad, renk, sac, ek: [...] }`; ek: 'topuz', 'uzun', 'kravat', 'onluk', 'biyik', 'sapka', 'ceket', 'pantolon', 'baston', 'orkide'; istenirse `vucut: { boy, kilo, omuz, kalca, gogus }` ve `yuz: { ... }` (-1..1).

## Doğrulama
- `npm test`: her düğümün ve karar dizisinin bölüm sonuna/bir sona ulaştığını, karakter, mekân, ruh hâli ve delil adlarının tanımlı olduğunu denetler.
- `node scripts/bolum-ozet.mjs <hikâye id> <bölüm no>`: kelime, karar, mekân, önceki bölüm bayraklarına bağlı satır sayısı, eksik ipucu, etkisiz karar.
- Yazılmakta olan bir hikâyeyi ana listeye eklemeden test etmek için: `EK_HIKAYE=src/stories/<klasör>/index.js npm test` ve `EK_HIKAYE=src/stories/<klasör>/index.js node scripts/bolum-ozet.mjs <id> <no>`.
