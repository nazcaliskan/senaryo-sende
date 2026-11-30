import * as THREE from 'three';
import { mat, kutu, silindir, isik, isikli } from './_ortak.js';

// Lise koridoru ve sınıf kapıları: linolyum zemin, iki renkli boyalı duvarlar, dolaplar, ilan panosu,
// pencereden giren sabah ışığı, ucunda okul salonunun kapısı.
export default {
  hdri: 'hospital_room',
  bilgi: { sis: [14, 40], isikYon: [-6, 8, 2] },
  async kur(g, { doku }) {
    const [zemin, duvar] = await Promise.all([doku('old_linoleum_flooring_01', 0.5, 0.5, { color: 0xc8c0d0 }), doku('white_plaster_02', 0.5, 0.5, { color: 0xeee8dc })]);
    const W = 3.6, H = 3.3;
    kutu(g, 2 * W, 0.1, 26, zemin, 0, -0.05, -8);
    for (const s of [-1, 1]) { kutu(g, 0.2, H, 26, duvar, s * (W + 0.1), H / 2, -8); kutu(g, 0.05, 1.1, 26, mat(0x6a8ab8, 0.6), s * (W - 0.01), 0.55, -8); }
    kutu(g, 2 * W + 0.4, 0.12, 26, mat(0xf2f0ea, 0.9), 0, H + 0.06, -8).userData.golgesiz = true;
    for (let i = 0; i < 6; i++) { kutu(g, 0.4, 0.04, 1.3, isikli(0xf4f8ff, 1.0), 0, H - 0.02, 3 - i * 3.5).userData.golgesiz = true; }
    for (const z of [1.5, -5, -11]) isik(g, 0xf0f4ff, 4, 0, H - 0.3, z, 0);
    // sağda dolaplar
    const renk = [0xd84a4a, 0x4a8ad8, 0xe0b040, 0x5ab06a];
    for (let i = 0; i < 18; i++) { kutu(g, 0.45, 1.8, 0.5, mat(renk[(i / 6 | 0) % 4], 0.5, 0.3), W - 0.28, 0.9, 1.5 - i * 0.48); kutu(g, 0.02, 0.1, 0.04, mat(0x888888, 0.3, 1), W - 0.52, 1.0, 1.5 - i * 0.48 + 0.15); }
    // solda sınıf kapıları ve pencereler
    for (const z of [0, -6, -12]) { kutu(g, 0.08, 2.2, 1.0, mat(0x8a6a4a, 0.6), -W + 0.02, 1.1, z); kutu(g, 0.09, 0.4, 0.5, mat(0xcfe0e8, 0.1, 0, { transparent: true, opacity: 0.6 }), -W + 0.03, 1.6, z).userData.golgesiz = true; }
    for (const z of [-3, -9]) kutu(g, 0.05, 1.4, 2.2, isikli(0xfff4dc, 1.4), -W + 0.02, 1.9, z).userData.golgesiz = true;
    // ilan panosu
    kutu(g, 0.04, 1.0, 1.8, mat(0xb89060, 0.9), -W + 0.03, 1.6, 2.6);
    for (let i = 0; i < 6; i++) kutu(g, 0.02, 0.28, 0.22, mat([0xffffff, 0xffe08a, 0xa8e0ff][i % 3], 0.9), -W + 0.06, 1.4 + (i % 2) * 0.4, 2.0 + (i / 2 | 0) * 0.5);
    // uçta salon kapısı
    kutu(g, 2 * W, H, 0.2, duvar, 0, H / 2, -21); kutu(g, 2.2, 2.4, 0.1, mat(0x6a3a2a, 0.5), 0, 1.2, -20.88);
    return () => {};
  }
};
