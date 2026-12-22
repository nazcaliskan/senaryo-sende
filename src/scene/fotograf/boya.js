// Oyuncu görüntüsünde ten / saç / giysi rengi değiştirme (avatar düzenleyicisi; fotogerçekçi biçim). Çizimdeki
// boyama maskesi (scripts/foto/kisi.py: R deri, G saç, B giysi; üst 1.0, alt 0.5) ile piksel piksel, oyunun 3D
// malzemesindeki formülün (src/insan/malzeme.js) görüntü uzayındaki karşılığı:
//   deri:  piksel × (hedef ten / özgün ten)                   (kanal başına; ışık ve gölge aynen kalır)
//   saç, giysi: hedef renk × (piksel parlaklığı / özgün rengin parlaklığı)   (kumaş kıvrımı ve gölgesi korunur)
// Hesap doğrusal ışıkta yapılır (sRGB çözülür); parlaklar yumuşak kırpılır (beyaz giysi patlamasın).
const lutDog = new Float32Array(256);
for (let i = 0; i < 256; i++) { const c = i / 255; lutDog[i] = c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); }
const geri = x => { x = x <= 0 ? 0 : x >= 1 ? 1 : x; const c = x <= 0.0031308 ? x * 12.92 : 1.055 * Math.pow(x, 1 / 2.4) - 0.055; return c * 255 + 0.5; };
const lin = h => { const s = String(h || '#808080').replace('#', ''); return [0, 2, 4].map(i => lutDog[parseInt(s.slice(i, i + 2), 16)]); };
const lum = c => 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
// saç: piksel/ortalama parlaklık oranı (açığa boyarken kontrast üssüyle yumuşar), parlak tel uçları yumuşakça sınırlanır
const sacOran = (k, gam) => { k = gam === 1 ? k : Math.pow(Math.max(k, 0), gam); return k < 1.6 ? k : 1.6 + Math.log1p(k - 1.6) * 0.6; };
// yumuşak kırpma: 0.8'in üstü 1'e asimptotik yaklaşır
const yk = x => (x < 0.8 ? x : 0.8 + 0.2 * (1 - Math.exp(-(x - 0.8) / 0.2)));

// Boya tarifi: gor = esle3d.gorunum3d çıktısı (ten, sac, ust, alt: hedef renk ya da null), ref = avatarın özgün renkleri
// ist: görüntüdeki sınıf ortalamaları (maskeIstatistik): deri parlaklığı ışığın gücünü verir (özgün ten rengi bilindiği
// için); saç/giysi sınıfının ortalaması hedef rengin aynı ışıktaki karşılığına eşlenir, piksel farkları (gölge, kıvrım) korunur.
export function boyaTarifi(gor, ref, ist) {
  if (!gor || !ref || !ist || !(gor.ten || gor.sac || gor.ust || gor.alt)) return null;
  const t = { imza: [gor.ten, gor.sac, gor.ust, gor.alt].join('|') };
  if (gor.ten) { const a = lin(gor.ten), b = lin(ref.ten); t.ten = a.map((x, i) => x / Math.max(b[i], 0.005)); }
  const E = Math.min(3, Math.max(0.3, ist.deri / Math.max(0.01, lum(lin(ref.ten)))));
  const tek = (h, L) => (h && L > 0.001 ? { c: lin(h).map(x => x * E), L } : null);
  t.sac = tek(gor.sac, ist.sac);
  // koyu saçtan açık renge geçerken telin parlaklık farkları (oran olarak) çok büyür: kontrast yumuşatılır
  if (t.sac) t.sac.gam = lum(t.sac.c) > t.sac.L * 1.5 ? 0.7 : 1;
  t.ust = tek(gor.ust, ist.ust); t.alt = tek(gor.alt, ist.alt);
  return t;
}
// Maskeli sınıfların görüntüdeki ortalama doğrusal parlaklığı (veri: govde ImageData, maske: aynı boyutta)
export function maskeIstatistik(veri, maske) {
  const d = veri.data, m = maske.data, top = { deri: 0, sac: 0, ust: 0, alt: 0 }, n = { deri: 0, sac: 0, ust: 0, alt: 0 };
  for (let i = 0; i < d.length; i += 16) {
    if (d[i + 3] < 250) continue;
    const L = 0.2126 * lutDog[d[i]] + 0.7152 * lutDog[d[i + 1]] + 0.0722 * lutDog[d[i + 2]];
    if (m[i] > 200) { top.deri += L; n.deri++; }
    else if (m[i + 1] > 200) { top.sac += L; n.sac++; }
    else if (m[i + 2] > 220) { top.ust += L; n.ust++; }
    else if (m[i + 2] > 100 && m[i + 2] < 160) { top.alt += L; n.alt++; }
  }
  const o = {}; for (const k in top) o[k] = n[k] ? top[k] / n[k] : 0;
  return o;
}

// Bölgeyi boyar: veri = ImageData (tuvalden), maske = aynı boyutlu tam maske verisi (Uint8ClampedArray, tuval boyutunda),
// x0, y0: bölgenin tuvaldeki yeri, mw: maskenin genişliği
export function boya(veri, maske, mw, x0, y0, t) {
  const d = veri.data, w = veri.width, h = veri.height;
  for (let y = 0; y < h; y++) {
    let mi = ((y0 + y) * mw + x0) * 4, i = y * w * 4;
    for (let x = 0; x < w; x++, i += 4, mi += 4) {
      if (d[i + 3] === 0) continue;
      // saç sınıfında maskenin ince gürültüsü (deride %5'e kadar) eşiklenir: açık saç rengi seçilince yüz boyanmasın
      const mR = maske[mi] / 255, mG = Math.min(1, Math.max(0, (maske[mi + 1] / 255 - 0.12) / 0.76)), mB = maske[mi + 2] / 255;
      if (mR + mG + mB < 0.02) continue;
      let r = lutDog[d[i]], g = lutDog[d[i + 1]], b = lutDog[d[i + 2]];
      const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
      let nr = r, ng = g, nb = b;
      if (t.ten && mR > 0) { nr += (r * t.ten[0] - r) * mR; ng += (g * t.ten[1] - g) * mR; nb += (b * t.ten[2] - b) * mR; }
      if (t.sac && mG > 0) { const k = sacOran(L / t.sac.L, t.sac.gam); nr += (t.sac.c[0] * k - nr) * mG; ng += (t.sac.c[1] * k - ng) * mG; nb += (t.sac.c[2] * k - nb) * mG; }
      if (mB > 0) {
        // üst 1.0, alt 0.5 (kenarda ara değerler en yakınına)
        const ust = mB > 0.75, s = ust ? t.ust : t.alt, a = ust ? Math.min(1, (mB - 0.5) * 2) : Math.min(1, mB * 2);
        if (s && a > 0) { const k = L / s.L; nr += (s.c[0] * k - nr) * a; ng += (s.c[1] * k - ng) * a; nb += (s.c[2] * k - nb) * a; }
      }
      d[i] = geri(yk(nr)); d[i + 1] = geri(yk(ng)); d[i + 2] = geri(yk(nb));
    }
  }
  return veri;
}
