import { bolum1, cast as cast1 } from './bolum1.js';
import { bolum2, cast as cast2 } from './bolum2.js';
import { bolum3, cast as cast3 } from './bolum3.js';
import { bolum4, cast as cast4 } from './bolum4.js';
import { bolum5, cast as cast5 } from './bolum5.js';
import { bolum6, cast as cast6 } from './bolum6.js';
import { bolum7, cast as cast7 } from './bolum7.js';
import { bolum8, cast as cast8 } from './bolum8.js';
import { bolum9, cast as cast9 } from './bolum9.js';
import { bolum10, cast as cast10 } from './bolum10.js';
import { sonlar } from './sonlar.js';

export default { id: 'ailegrubu', ad: 'Aile Grubundan Çıkılmaz', tur: 'Aile komedisi · romantik', sure: 'sezonluk dizi · 10 bölüm', renk: '#5fb3a1', set: 'ev',
  ozet: 'Ablanın düğününe üç ay kala baban aile grubuna yanlış mesaj atıyor ve yedi yıl önce “Görüldü”de bıraktığın kişi düğünün müziğini çalmaya geliyor.',
  cast: {
    anne: { ad: 'Annen', renk: 0xb04a5a, sac: 0x4a2a1a, ek: ['topuz', 'onluk'] },
    baba: { ad: 'Baban', renk: 0x5c6b4a, sac: 0x9a958c, ek: ['biyik'] },
    selin: { ad: 'Selin', renk: 0x6a4c93, sac: 0x2a1a12, ek: ['uzun'] },
    onur: { ad: 'Onur', renk: 0x3d6e8f, sac: 0x3a2a1c, ek: ['ceket'] },
    arda: { ad: 'Arda', renk: 0x2f8f6a, sac: 0x1a120c, ek: [] },
    alaz: { ad: 'Alaz', renk: 0xd9822b, sac: 0x5a3a22, ek: ['pantolon'] },
    ege: { ad: 'Ege', renk: 0x1f2a36, sac: 0x15100c, ek: ['ceket'] },
    anneanne: { ad: 'Anneanne', renk: 0x7a5c8a, sac: 0xe8e4dc, ek: ['topuz'] },
    turgut: { ad: 'Turgut Dayı', renk: 0x4a4a52, sac: 0x6a6660, ek: ['ceket', 'kravat'] },
    sevim: { ad: 'Sevim Hanım', renk: 0xe07a9a, sac: 0xc08a3a, ek: ['topuz'] },
    kemal: { ad: 'Kemal Bey', renk: 0x6b4a3a, sac: 0xbab6ae, ek: ['biyik', 'sapka', 'ceket'] },
    defne: { ad: 'Defne', renk: 0xe0b040, sac: 0x9a3a1a, ek: ['uzun'] }
  },
  // Sonlar 10. bölümde (sonlar.js): e_ege, e_alaz (klasik), e_grup (komik), e_firin (sapma), e_gorudu, e_satildi (buruk), e_sessiz (karanlık).
  // Gizli ölçer koz (iliskiler'de yok, bildirim çıkmaz): başkalarının sırlarını açma eğilimi. Kanon: docs/AILEGRUBU_KANON.md
  sonlar,
  iliskiler: { ege: { ad: 'Ege' }, alaz: { ad: 'Alaz' }, selin: { ad: 'Selin' }, aile: { ad: 'Ailen', tur: 'guven' } },
  sezonlar: [{ ad: '1. Sezon', bolumler: [
    { ad: 'Arife Mesajı', ...bolum1, cast: cast1 },
    { ad: 'Eşikte Yedi Yıl', ...bolum2, cast: cast2 },
    { ad: 'İğne İplik', ...bolum3, cast: cast3 },
    { ad: 'Olağanüstü Toplantı', ...bolum4, cast: cast4 },
    { ad: 'İskelede Gece Yarısı', ...bolum5, cast: cast5 },
    { ad: 'Kayıttaki Ses', ...bolum6, cast: cast6 },
    { ad: 'Yedi Yıllık Mektup', ...bolum7, cast: cast7 },
    { ad: 'Nikâh Defteri', ...bolum8, cast: cast8 },
    { ad: 'Kararsız Gece', ...bolum9, cast: cast9 },
    { ad: 'Yokuştan İnen Gelin', ...bolum10, cast: cast10 }
  ] }] };
