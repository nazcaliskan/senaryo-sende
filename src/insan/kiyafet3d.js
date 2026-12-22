// Fotogerçekçi oyuncu görüntüsünde kıyafet seçimi (4. tur). Rocketbox avatarlarının iskeleti cinsiyet içinde birebir
// aynı: oyuncunun seçtiği avatarın başı (yüz, saç, gözler) başka bir avatarın gövdesiyle (giysi, eller) birleştirilip
// önceden çizilir (scripts/foto/kiyafet-hazirla.mjs, insan_bl.kiyafet_tak). Görüntüler public/foto/kisi/oyuncu.<avatar>_<kıyafet>/.
// Gövdesi alınan avatarın kendi kıyafeti 'kendi' sayılır (aynı görüntü).
export const KIYAFET3D = {
  k: { gunluk: 'k13', ofis: 'k21', spor: 'k12', sik: 'k22', mont: 'k04' },
  e: { gunluk: 'e01', ofis: 'e21', spor: 'e10', sik: 'e25', mont: 'e04' }
};
export const KIYAFET3D_AD = { gunluk: 'Günlük', ofis: 'Ofis', spor: 'Spor', sik: 'Şık', mont: 'Mont' };
// avatar + kıyafet -> görüntü kimliği (kıyafet yoksa ya da avatarın kendi gövdesiyse avatarın kendisi)
export function kiyafetKimlik(avatar, cins, kiy) {
  const d = kiy && KIYAFET3D[cins] && KIYAFET3D[cins][kiy];
  return !d || d === avatar ? 'oyuncu.' + avatar : 'oyuncu.' + avatar + '_' + kiy;
}
