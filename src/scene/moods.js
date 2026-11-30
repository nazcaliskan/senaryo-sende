// Ruh hâlleri: arka plan rengi ve ışıkların [renk, yoğunluk] değerleri.
// Her mekânın kendi adıyla bir varsayılan ruh hâli vardır; düğümler `mood` ile bunu değiştirebilir.
export const MOODS = {
  yali:   { bg: 0x23335a, amb: [0xffe6c8, 0.62], key: [0xffd9a0, 0.75], pt: [0xffb060, 1.1] },
  sokak:  { bg: 0x0d1428, amb: [0x8fa6d8, 0.5],  key: [0x9db4ff, 0.45], pt: [0xffc070, 1.2] },
  oda:    { bg: 0x241a3a, amb: [0xf2dcff, 0.62], key: [0xffe0c0, 0.55], pt: [0xffc890, 1.0] },
  gazino: { bg: 0x1a0810, amb: [0xffc8b0, 0.5],  key: [0xff9a70, 0.55], pt: [0xffb070, 1.2] },
  iskele: { bg: 0x0a1428, amb: [0x8fa8e0, 0.52], key: [0xa0b8ff, 0.5],  pt: [0xffc070, 1.3] },
  mahzen: { bg: 0x0c0907, amb: [0xffc890, 0.36], key: [0xff9a50, 0.32], pt: [0xff8a30, 1.7] },
  bahce:  { bg: 0xa8d4f2, amb: [0xffffff, 0.86], key: [0xfff2d0, 0.9],  pt: [0xfff0c0, 0.3] },
  gece:   { bg: 0x070b18, amb: [0x7f95d0, 0.36], key: [0x8aa2ff, 0.4],  pt: [0x9fb8ff, 0.7] },
  gergin: { bg: 0x1c0a0e, amb: [0xffb4a0, 0.42], key: [0xff6a4a, 0.7],  pt: [0xff5030, 1.1] },
  sihir:  { bg: 0x2a1250, amb: [0xdcc0ff, 0.6],  key: [0xc890ff, 0.7],  pt: [0xffd24a, 1.3], part: 0xffd86a },
  disko:  { bg: 0x2a0a3a, amb: [0xffd0f0, 0.55], key: [0xff70d0, 0.7],  pt: [0x40e0ff, 1.5], part: 0xff8ae0, disko: true },
  sualti: { bg: 0x06384a, amb: [0x9fe8ff, 0.55], key: [0x40d0e0, 0.7],  pt: [0x80ffe0, 1.0], part: 0xcff6ff },
  // hastane: gece, soğuk floresan. win: pencere camının ışığı.
  hastane: { bg: 0x0b1420, amb: [0xd4e6f2, 0.58], key: [0xcfe2ff, 0.45], pt: [0xe8f4ff, 0.9], win: 0x0d1a33 },
  // şafak: soğuk maviden sıcak sarıya; hiz küçük olduğu için geçiş birkaç saniye sürer.
  safak:   { bg: 0x2a2430, amb: [0xffe4c0, 0.66], key: [0xffc070, 0.95], pt: [0xffd8a0, 0.8], win: 0xffb860, hiz: 0.25 }
};
