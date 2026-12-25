// <audio> öğe havuzu (iPhone/iPad yolu; Web Audio çözemediğinde masaüstünde de): satır ekrana geldiğinde sesi beklemeden
// başlasın diye sonraki satırların dosyaları boştaki öğelere önceden yüklenir (preload = 'auto') ve cümle parçasının
// başına önceden sarılır. Satır gelince o öğe hemen çalınır; src değişmez, yeniden indirme/çözme beklenmez.
// Ölçüm (Aralık 2026, iPhone kimliği, tek öğe): satır ile ses arası 1-3,6 sn idi (her satırda src değişiyordu).
//
// Havuz küçüktür (BOYUT öğe) ve öğeler hiç yeniden yaratılmaz: iOS bir medya öğesine ancak bir kullanıcı hareketiyle
// bir kez çaldırıldıktan sonra kendiliğinden çalma izni verir; bütün öğeler ilk dokunuşta ısıtılır (anlatici.js).
// Bellek: öğe başına yalnızca bir mp3'ün tamponu (birkaç yüz KB), yeni öğe ya da blob adresi üretilmez.
//
// Öncelik: güçlü istekler (bu düğümün sonraki iki satırı) en son KORU güçlü isteğin öğesini korur: zayıf istekler
// (sonraki düğümlerin ve bölümün ilk satırları) yalnızca korunmayan öğeleri alabilir, alamazsa vazgeçer.
// Bu dosya DOM'a doğrudan dokunmaz: öğeyi `yeni()` üretir (testlerde sahte öğe).
export const BOYUT = 4, KORU = 3;

export function havuzKur(yeni, boyut = BOYUT) {
  const ogeler = [];   // { el, url (tam adres, # olmadan), bas (hazırlanan başlangıç sn), t, calan, isindi, solmaT }
  let saat = 0, guclu = [];
  const hepsi = () => {
    while (ogeler.length < boyut) { let el = null; try { el = yeni(); } catch (e) { el = null; } if (!el) break; ogeler.push({ el, url: '', bas: 0, t: 0, calan: false, isindi: false, solmaT: 0 }); }
    return ogeler;
  };
  // Öğeyi baştan s saniyeye sar (meta veri yoksa yüklenince)
  const sar = (o, s) => {
    o.bas = s;
    const el = o.el, uygula = () => { try { if (Math.abs((el.currentTime || 0) - s) > 0.05) el.currentTime = s; } catch (e) { /* meta veri yok */ } };
    if (el.readyState >= 1) uygula(); else el.onloadedmetadata = () => { if (o.url && !o.calan && o.bas === s) uygula(); };
  };
  // Öğeye dosyayı yükle (çalmadan): başlangıç parçası medya parçası adresiyle (#t=) de verilir
  const yukle = (o, url, bas) => {
    const el = o.el;
    solmaBitir(o);
    o.url = url; o.bas = bas || 0;
    try { el.preload = 'auto'; } catch (e) { /* eski */ }
    el.onended = null; el.onerror = () => { if (!o.calan && o.url === url) o.url = ''; };
    el.src = bas ? url + '#t=' + bas : url;
    try { if (el.load) el.load(); } catch (e) { /* yok */ }
    sar(o, o.bas);
  };
  const solmaBitir = o => { if (o.solmaT) { clearInterval(o.solmaT); o.solmaT = 0; try { o.el.pause(); } catch (e) { /* yok */ } } };
  const korunan = o => o.url && guclu.includes(o.url);
  // Yeni dosya için boş öğe: çalmayan, solmayan, (zayıf istekte) korunmayan; en eski kullanılan
  const bos = (zayif, haric) => {
    let en = null;
    for (const o of hepsi()) {
      if (o.calan || o === haric) continue;
      if (korunan(o) && zayif) continue;
      const puan = (o.solmaT ? 1e9 : 0) + (korunan(o) ? 1e6 : 0) + o.t;
      if (!en || puan < en.p) en = { o, p: puan };
    }
    return en && en.o;
  };
  return {
    hepsi,
    get ogeler() { return ogeler; },
    // Önden yükleme: url (tam adres) bas saniyesinden çalmaya hazır olsun. Hazırlanan öğe (ya da null) döner.
    hazirla(url, bas = 0, zayif = false) {
      if (!url) return null;
      if (!zayif) guclu = [url, ...guclu.filter(u => u !== url)].slice(0, KORU);
      let o = ogeler.find(x => x.url === url && !x.calan);
      if (o) { if (!zayif) o.t = ++saat; if (Math.abs(o.bas - bas) > 0.05 && !o.solmaT) sar(o, bas); return o; }
      if (ogeler.some(x => x.calan && x.url === url && Math.abs(x.bas - bas) < 0.05)) return null;   // şu an tam bu parça çalıyor
      o = bos(zayif); if (!o) return null;
      o.t = zayif ? saat - 0.5 : ++saat;
      yukle(o, url, bas); return o;
    },
    // Çalmak için öğe al: dosyası hazırlanmış öğe varsa o (hazir: true), yoksa en eski boş öğeye yüklenir.
    // haric: bırakılmayacak (şu an çalan) öğe.
    al(url, bas = 0, haric = null) {
      let o = ogeler.find(x => x.url === url && !x.calan && x !== haric), hazir = !!o;
      if (!o) { o = bos(false, haric) || ogeler.find(x => x !== haric) || null; if (!o) return null; o.calan = false; yukle(o, url, bas); }
      solmaBitir(o);
      o.calan = true; o.t = ++saat;
      if (Math.abs((o.el.currentTime || 0) - bas) > 0.05) sar(o, bas);
      return { o, el: o.el, hazir: hazir && o.el.readyState >= 3 };
    },
    // Çalma bitti: öğe boşa çıkar (dosyası durur: aynı satır yeniden gelirse yine hazırdır)
    birak(o) { if (o) o.calan = false; },
    // Kısa ses kısarak durdurma (iOS'ta volume salt okunur olabilir: yine de en geç ~120 ms'de durur)
    sol(o, adim = 5, ara = 24) {
      if (!o) return; o.calan = false;
      const el = o.el, v0 = el.volume; let i = 0; clearInterval(o.solmaT);
      o.solmaT = setInterval(() => { i++; try { el.volume = Math.max(0, v0 * (1 - i / adim)); } catch (e) { /* iOS */ } if (i >= adim) { clearInterval(o.solmaT); o.solmaT = 0; try { el.pause(); } catch (e) { /* yok */ } if (o.url) sar(o, o.bas); } }, ara);
    },
    oge: el => ogeler.find(x => x.el === el) || null,
    // Tanı: hangi adresler hazır
    durum: () => ogeler.map(o => ({ url: o.url.split('/').pop(), bas: o.bas, calan: o.calan, hazir: o.el.readyState, korunan: korunan(o) }))
  };
}
