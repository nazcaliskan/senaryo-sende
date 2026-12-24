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

// 4. tur (ikinci sürüm): üst ve alt ayrı. Her parça bir kaynak avatarın gövde görüntüsünden kesilmiş katman
// (scripts/foto/parca-son.py, public/foto/kisi/_parca/<cins>_<yer>_<tür>/); tam: elbise gibi alt giysiyi de kaplar.
export const PARCA3D = {"k": {"ust": {"tisort": {"av": "k08"}, "gomlek": {"av": "k01"}, "bluz": {"av": "k15"}, "kazak": {"av": "k14"}, "kapusonlu": {"av": "k12"}, "blazer": {"av": "k05"}, "ceket": {"av": "k21"}, "mont": {"av": "k04"}, "atlet": {"av": "k29"}, "elbise": {"av": "k11", "tam": 1}}, "alt": {"kot": {"av": "k08"}, "kumas": {"av": "k21"}, "haki": {"av": "k04"}, "etek": {"av": "k15"}, "sort": {"av": "k18"}}}, "e": {"ust": {"tisort": {"av": "e16"}, "polo": {"av": "e01"}, "gomlek": {"av": "e08"}, "kazak": {"av": "e02"}, "kapusonlu": {"av": "e20"}, "esofman": {"av": "e10"}, "ceket": {"av": "e25"}, "mont": {"av": "e04"}, "kotceket": {"av": "e12"}, "atlet": {"av": "e38"}}, "alt": {"kot": {"av": "e16"}, "kumas": {"av": "e25"}, "chino": {"av": "e14"}, "esofman": {"av": "e10"}, "sort": {"av": "e38"}}}};
export const PARCA3D_AD = { tisort: 'Tişört', polo: 'Polo', gomlek: 'Gömlek', bluz: 'Bluz', kazak: 'Kazak', kapusonlu: 'Kapüşonlu', blazer: 'Blazer',
  ceket: 'Ceket', mont: 'Mont', kotceket: 'Kot ceket', esofman: 'Eşofman', atlet: 'Atlet', elbise: 'Elbise', kot: 'Kot', kumas: 'Kumaş pantolon',
  haki: 'Haki pantolon', chino: 'Chino', etek: 'Etek', sort: 'Şort' };
// eski kayıtlar (kiy3, tek parça kıyafet) -> üst + alt
export const KIY_ESKI = { k: { gunluk: ['tisort', 'kot'], ofis: ['ceket', 'kumas'], spor: ['kapusonlu', 'kot'], sik: ['blazer', 'kumas'], mont: ['mont', 'kot'] },
  e: { gunluk: ['polo', 'chino'], ofis: ['ceket', 'kumas'], spor: ['esofman', 'esofman'], sik: ['ceket', 'kumas'], mont: ['mont', 'kot'] } };
