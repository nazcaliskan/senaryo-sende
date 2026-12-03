// Hikâye kategorileri (menüdeki filtre çipleri). Bir hikâye birden çok kategoride olabilir.
// Öncelik: hikâyenin kendi `kategori` alanı (metin ya da dizi), sonra aşağıdaki kimlik listeleri.
export const GUNDELIK = 'Gündelik Hayat';
export const KATEGORILER = ['Tümü', GUNDELIK, 'Romantik', 'Gizem', 'Gerilim / Korku'];

// Gündelik hayat hikâyeleri (ileride eklenecekler dahil: maslak, kurye, donusum).
export const GUNDELIK_IDLER = ['evarkadasi', 'ailegrubu', 'ilkmaas', 'oda214', 'maslak', 'kurye', 'donusum'];

const KATEGORI = {
  yali: ['Gizem'], evarkadasi: ['Romantik'], ailegrubu: ['Romantik'], ilkmaas: ['Romantik'],
  oda214: ['Gizem'], vapur: ['Gizem', 'Gerilim / Korku'], pencere: ['Romantik'], ekip: ['Gizem', 'Gerilim / Korku'],
  fal: ['Romantik', 'Gizem'], racon: ['Gerilim / Korku'], masa: ['Romantik', GUNDELIK], gece: ['Gerilim / Korku']
};
// Eski ya da kısa yazımlar ("Gündelik", "gundelik hayat") aynı kategoriye gider.
function adlandir(k) {
  const s = String(k || '').trim();
  if (/^g[üu]ndelik( hayat)?$/i.test(s)) return GUNDELIK;
  const bilinen = KATEGORILER.find(x => x.toLocaleLowerCase('tr') === s.toLocaleLowerCase('tr'));
  return bilinen || s;
}

// w: hikâye ({ id, kategori? }). Dönen ilk kategori kapakta etiket olur.
export function kategorisi(w) {
  const id = w && w.id;
  let liste = w && w.kategori ? [].concat(w.kategori).map(adlandir).filter(Boolean) : (KATEGORI[id] || []).slice();
  if (GUNDELIK_IDLER.includes(id) && !liste.includes(GUNDELIK)) liste.unshift(GUNDELIK);
  if (!liste.length) liste = [GUNDELIK];
  return [...new Set(liste)];
}
