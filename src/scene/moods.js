// Ruh hâlleri. Her mekânın kendi adıyla bir varsayılan ruh hâli vardır; düğümler `mood` ile bunu değiştirebilir.
//   bg: arka plan/sis rengi        amb, key, pt: [renk, yoğunluk] (ortam, yönlü ana ışık, kamera yanındaki dolgu ışığı)
//   env: HDRI ortam ışığı gücü     poz: pozlama (ACES)
//   bloom, vinyet, sicaklik (-1 soğuk .. 1 sıcak), doygunluk, ao (ortam kapatma gücü, varsayılan 0.85): post-processing
//   part: parçacık rengi           disko: renk değiştiren ışık     win: (hastane) pencere ışığı
//   hiz: geçiş hızı (küçükse yavaş; şafak gibi uzun geçişler için)
export const MOODS = {
  yali:    { bg: 0x0b1322, amb: [0xffe6c8, 0.15], key: [0xaebfe6, 0.8],  pt: [0xffb878, 7],  env: 0.6,  poz: 1.05, bloom: 0.4, vinyet: 0.4,  sicaklik: 0.35 },
  sokak:   { bg: 0x0a1020, amb: [0x8fa6d8, 0.08], key: [0x9db4ff, 0.5],  pt: [0xffc890, 1.5],  env: 0.4,  poz: 1.05, bloom: 0.7,  vinyet: 0.45, sicaklik: -0.1 },
  oda:     { bg: 0x241a3a, amb: [0xf2dcff, 0.2],  key: [0xffe0c0, 0.9],  pt: [0xffc890, 6],  env: 0.6,  poz: 1.0,  bloom: 0.6,  vinyet: 0.3,  sicaklik: 0.2 },
  gazino:  { bg: 0x16070d, amb: [0xffc8b0, 0.12], key: [0xff9a70, 0.7],  pt: [0xffb070, 7],  env: 0.45, poz: 1.0,  bloom: 0.75, vinyet: 0.5,  sicaklik: 0.4, doygunluk: 1.1 },
  iskele:  { bg: 0x081224, amb: [0x8fa8e0, 0.12], key: [0xa8bcff, 0.9],  pt: [0xffc070, 5],  env: 0.5,  poz: 1.05, bloom: 0.7,  vinyet: 0.45, sicaklik: -0.25 },
  mahzen:  { bg: 0x0a0806, amb: [0xffc890, 0.06], key: [0xff9a50, 0.15], pt: [0xff9a40, 3],  env: 0.35, poz: 1.0,  bloom: 0.8,  vinyet: 0.6,  sicaklik: 0.55 },
  bahce:   { bg: 0xa8d4f2, amb: [0xffffff, 0.1],  key: [0xfff2d8, 2.0],  pt: [0xfff0c0, 0.5], env: 0.55, poz: 0.8,  bloom: 0.15, vinyet: 0.2,  sicaklik: 0.15, sis: 0xcfe2f0 },
  gece:    { bg: 0x060a16, amb: [0x7f95d0, 0.08], key: [0x8aa2ff, 0.5],  pt: [0x9fb8ff, 3],  env: 0.35, poz: 0.95, bloom: 0.6,  vinyet: 0.55, sicaklik: -0.4, doygunluk: 0.85 },
  gergin:  { bg: 0x180a0e, amb: [0xffb4a0, 0.1],  key: [0xff7a5a, 0.8],  pt: [0xff5a40, 5],  env: 0.4,  poz: 1.0,  bloom: 0.6,  vinyet: 0.6,  sicaklik: 0.3, doygunluk: 0.9 },
  sihir:   { bg: 0x2a1250, amb: [0xdcc0ff, 0.2],  key: [0xc890ff, 1.0],  pt: [0xffd24a, 7],  env: 0.6,  poz: 1.05, bloom: 1.0,  vinyet: 0.35, part: 0xffd86a },
  disko:   { bg: 0x2a0a3a, amb: [0xffd0f0, 0.15], key: [0xff70d0, 1.0],  pt: [0x40e0ff, 9],  env: 0.5,  poz: 1.05, bloom: 1.1,  vinyet: 0.35, part: 0xff8ae0, disko: true, doygunluk: 1.2 },
  sualti:  { bg: 0x06384a, amb: [0x9fe8ff, 0.2],  key: [0x40d0e0, 1.0],  pt: [0x80ffe0, 6],  env: 0.5,  poz: 1.0,  bloom: 0.7,  vinyet: 0.45, part: 0xcff6ff, sicaklik: -0.5 },
  gazino_ust:    { bg: 0x0c0806, amb: [0xffd0a0, 0.1],  key: [0xffb070, 0.3],  pt: [0xffc080, 3],  env: 0.4,  poz: 1.0,  bloom: 0.55, vinyet: 0.55, sicaklik: 0.5, doygunluk: 0.85 },
  gazino_bahce:  { bg: 0x081224, amb: [0x8fa8e0, 0.25], key: [0xa8bcff, 1.4],  pt: [0xffc070, 12],  env: 0.6,  poz: 1.0,  bloom: 0.6,  vinyet: 0.5,  sicaklik: -0.1, doygunluk: 0.85 },
  kuzguncuk:     { bg: 0xb8d4ea, amb: [0xffffff, 0.05], key: [0xfff0d8, 1.3],  pt: [0xfff0c0, 0.3], env: 0.4,  poz: 0.7,  bloom: 0.1,  vinyet: 0.25, sicaklik: 0.1, sis: 0xd8e4ec },
  kuzguncuk_oda: { bg: 0x1a140e, amb: [0xffe8c8, 0.08], key: [0xffe0b0, 0.3],  pt: [0xffd8a0, 2],  env: 0.35, poz: 1.0,  bloom: 0.5,  vinyet: 0.55, sicaklik: 0.35, doygunluk: 0.8 },
  sariyer_sahil: { bg: 0x070d1a, amb: [0x8fa0c8, 0.08], key: [0x9db0e8, 0.6],  pt: [0xffc080, 3],  env: 0.4,  poz: 1.0,  bloom: 0.6,  vinyet: 0.55, sicaklik: -0.35, doygunluk: 0.8 },
  avukat_burosu: { bg: 0x1a1612, amb: [0xfff0dc, 0.12], key: [0xe8eeff, 0.8],  pt: [0xffe0b8, 4],  env: 0.6,  poz: 1.0,  bloom: 0.35, vinyet: 0.35, sicaklik: 0.1 },
  resmi_daire:   { bg: 0x10141a, amb: [0xe8eef8, 0.12], key: [0xe0e8ff, 0.5],  pt: [0xf0f4ff, 3],  env: 0.5,  poz: 0.95, bloom: 0.3,  vinyet: 0.35, sicaklik: -0.2, doygunluk: 0.75 },
  gazino_bugun:  { bg: 0x0a0a0c, amb: [0x9fb4e0, 0.08], key: [0x9fb4e0, 0.3],  pt: [0xfff0d8, 2],  env: 0.3,  poz: 1.0,  bloom: 0.45, vinyet: 0.65, sicaklik: -0.2, doygunluk: 0.7 },
  sariyer_barinak: { bg: 0x060c18, amb: [0x8fa0c8, 0.12], key: [0x9db0e8, 0.8], pt: [0xffc080, 6], env: 0.45, poz: 1.0, bloom: 0.55, vinyet: 0.55, sicaklik: -0.35, doygunluk: 0.8 },
  vapur:         { bg: 0x0a0c12, amb: [0xffe0c0, 0.12], key: [0xffd8b0, 0.5],  pt: [0xffc890, 5],  env: 0.45, poz: 1.0,  bloom: 0.5,  vinyet: 0.5,  sicaklik: 0.3 },
  vapur_guverte: { bg: 0x05080e, amb: [0x8090b0, 0.12], key: [0x8a9ab8, 0.4],  pt: [0xffc880, 4],  env: 0.35, poz: 1.0,  bloom: 0.5,  vinyet: 0.6,  sicaklik: -0.4, doygunluk: 0.7 },
  kafe:          { bg: 0x1a120c, amb: [0xffe8c8, 0.15], key: [0xffe0b0, 0.6],  pt: [0xffc890, 6],  env: 0.55, poz: 1.0,  bloom: 0.55, vinyet: 0.35, sicaklik: 0.45 },
  apartman:      { bg: 0x121620, amb: [0xffe8d0, 0.12], key: [0xb8c8e8, 0.6],  pt: [0xffd0a0, 5],  env: 0.5,  poz: 1.0,  bloom: 0.55, vinyet: 0.4,  sicaklik: 0.2 },
  okul:          { bg: 0xdde4ec, amb: [0xffffff, 0.15], key: [0xfff4dc, 1.6],  pt: [0xffffff, 3],  env: 0.6,  poz: 0.95, bloom: 0.25, vinyet: 0.25, sicaklik: 0.05 },
  // gündelik mekânlar: ev (öğleden sonra güneşi giren apartman dairesi), ofis (gün ışığı + soğuk tavan aydınlatması)
  ev:            { bg: 0xcfc4b4, amb: [0xfff2e4, 0.2],  key: [0xffd6a0, 2.8],  pt: [0xffe8cc, 2.5], env: 0.75, poz: 1.0,  bloom: 0.3,  vinyet: 0.28, sicaklik: 0.2,  ao: 1.0 },
  ofis:          { bg: 0xd2dae2, amb: [0xf0f6ff, 0.22], key: [0xfff2dc, 2.2],  pt: [0xf2f6ff, 2.5], env: 0.8,  poz: 1.0,  bloom: 0.25, vinyet: 0.25, sicaklik: -0.05, ao: 1.0 },
  yagmur:        { bg: 0x0c121c, amb: [0x9fb0cc, 0.14], key: [0xa8b8d8, 0.5],  pt: [0xffd0a0, 4],  env: 0.45, poz: 1.0,  bloom: 0.5,  vinyet: 0.5,  sicaklik: -0.3, doygunluk: 0.8, part: 0xa8c0e0, yagis: true },
  // yangın: turuncu titreyen ışık, uçuşan kıvılcımlar, duman tonu (alev: kamera yanındaki ışık titrer)
  yangin:        { bg: 0x1a0804, amb: [0xff9a60, 0.15], key: [0xff7a30, 1.2],  pt: [0xff6a20, 14], env: 0.35, poz: 1.0,  bloom: 0.9,  vinyet: 0.6,  sicaklik: 0.8, doygunluk: 1.1, part: 0xffa040, alev: true },
  // hastane: gece, soğuk floresan. win: pencere camının ışığı.
  hastane: { bg: 0x0b1420, amb: [0xd4e6f2, 0.1],  key: [0xcfe2ff, 0.4],  pt: [0xe8f4ff, 3],  env: 0.45, poz: 0.9,  bloom: 0.3,  vinyet: 0.35, sicaklik: -0.35, doygunluk: 0.85, win: 0x0d1a33 },
  // şafak: soğuk maviden sıcak sarıya; hiz küçük olduğu için geçiş birkaç saniye sürer.
  safak:   { bg: 0x2a2430, amb: [0xffe4c0, 0.15], key: [0xffc070, 1.2],  pt: [0xffd8a0, 3],  env: 0.55, poz: 0.95, bloom: 0.4, vinyet: 0.3,  sicaklik: 0.5, win: 0xffb860, hiz: 0.25 }
};
