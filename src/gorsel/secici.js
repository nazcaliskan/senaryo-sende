// Görsel anlatım: ekran bombardımanını önleyen seçici (saf; zaman saniye cinsinden dışarıdan verilir).
//  - iki insert arası en az `aralik` saniye (açık işaretleme hariç)
//  - herhangi 60 saniyede en çok `enCok` insert
//  - aynı tür `tekrar` saniye (telefon türleri tekrar/3) içinde yeniden gösterilmez; telefon türleri yeni bir mesaj metniyle gelirse istisna
//  - aynı içerik (tür + metin) bir daha gösterilmez (hatırlanan mesajlar)
import { TURLER } from './kurallar.js';

export class Secici {
  constructor(o = {}) {
    this.aralik = o.aralik ?? 22;
    this.enCok = o.enCok ?? 3;
    this.tekrar = o.tekrar ?? 240;      // telefon türleri için: tekrar / 3
    this.gecmis = [];          // [{ tur, t, anahtar }]
    this.goruldu = new Set();
  }
  sifirla() { this.gecmis = []; this.goruldu.clear(); }
  // aday: { tur, veri, acik? } · t: şimdiki zaman (sn). Gösterilecekse true döner ve kaydeder.
  dene(aday, t) {
    if (!aday) return false;
    const v = aday.veri || {}, anahtar = aday.tur + '|' + (v.mesaj || v.baslik || '');
    const kaydet = () => { this.gecmis.push({ tur: aday.tur, t, anahtar }); if (this.gecmis.length > 20) this.gecmis.shift(); this.goruldu.add(anahtar); return true; };
    const son = this.gecmis[this.gecmis.length - 1];
    if (aday.acik) return son && son.anahtar === anahtar && t - son.t < 30 ? false : kaydet();
    if ((v.mesaj || v.baslik) && this.goruldu.has(anahtar)) return false;
    if (son && t - son.t < this.aralik) return false;
    if (this.gecmis.filter(g => t - g.t < 60).length >= this.enCok) return false;
    const tel = TURLER[aday.tur] && TURLER[aday.tur].telefon;
    const ayni = this.gecmis.filter(g => g.tur === aday.tur && t - g.t < (tel ? this.tekrar / 3 : this.tekrar));
    if (ayni.length) {
      const yeniMesaj = tel && v.mesaj;
      if (!yeniMesaj || (son && son.tur === aday.tur && t - son.t < this.aralik * 1.5)) return false;
    }
    return kaydet();
  }
}

// Bir satırın okunma süresi (kapsam ölçümü ve test için yaklaşık): daktilo + okuma.
export const satirSuresi = metin => 1.6 + (metin || '').length / 17;
