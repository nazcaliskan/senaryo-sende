// Oyuncu avatarı: düzenleyicide yapılan her seçim kayda geçer, yeniden yüklemede aynen geri gelir ve oyunda
// (menü, hikâyedeki karar anları) düzenleyici önizlemesiyle birebir aynı çizilir; yalnızca ifade ve kadraj değişebilir.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { profil } from '../src/avatar/profil.js';
import { oyuncu2d, dogrula, ALANLAR, FAR_RENK, ALT_RENK, IC_RENK, KRAVAT_RENK } from '../src/karakter2d/profil2d.js';
import { karakterSVG, VARSAYILAN } from '../src/karakter2d/ciz.js';
import { SAC_KADIN, SAC_ERKEK } from '../src/karakter2d/sac.js';
import { KIYAFETLER } from '../src/karakter2d/govde.js';
import { TENLER, SAC_RENK, GOZ_RENK, KIYAFET_RENK, RUJ_RENK } from '../src/karakter2d/renk.js';

// Kayıt (localStorage: senaryo_profil) ve yeniden yükleme benzetimi: JSON'a yazılır, okunur, oyuncu2d() doğrular.
function kaydetYukle(p) {
  const kayit = JSON.parse(JSON.stringify(Object.assign({}, profil, { k2: p })));
  profil.k2 = kayit.k2;
  return oyuncu2d();
}
// Çizimler yalnızca benzersiz id önekinde ve kadrajda (viewBox) ayrışabilir
const sade = svg => svg.replace(/\bk[0-9a-z]+_/g, 'K_').replace(/viewBox="[^"]*"/, '');
const temel = cins => Object.assign({}, VARSAYILAN, { cins, sac: cins === 'k' ? 'uzun' : 'kisa', _v: 1 });

// Düzenleyicinin sunduğu bütün seçenekler (karakter2d/duzenleyici.js ile aynı kaynaklar)
function secenekler(cins) {
  const I = ALANLAR.IZIN, out = [];
  const ekle = (k, liste) => { for (const v of liste) out.push([k, v]); };
  for (const k of ['vucut', 'yuz', 'gozTip', 'burunTip', 'dudakTip', 'kasTip', 'ceneTip', 'poz', 'yas', 'gozluk', 'kupe', 'sapka', 'liner', 'kirpik', 'aci']) ekle(k, I[k]);
  ekle('sac', Object.keys(cins === 'k' ? SAC_KADIN : SAC_ERKEK));
  ekle('kiyafet', Object.keys(KIYAFETLER).filter(k => cins === 'k' || !KIYAFETLER[k].kadin));
  if (cins === 'k') ekle('alt', ['pantolon', 'etek']); else ekle('sakal', I.sakal);
  ekle('ten', TENLER); ekle('gozRenk', GOZ_RENK); ekle('sacRenk', SAC_RENK); ekle('ustRenk', KIYAFET_RENK); ekle('altRenk', ALT_RENK);
  ekle('icRenk', IC_RENK); ekle('vurgu', KRAVAT_RENK); ekle('ruj', RUJ_RENK); ekle('far', FAR_RENK); ekle('sapkaRenk', ['#7a2a1a', null]);
  ekle('boy', [-1, -0.3, 0, 0.6, 1]);
  // serbest renk seçici (input type=color küçük harf #rrggbb verir)
  for (const k of ALANLAR.RENKLER) out.push([k, '#1f9e77']);
  return out;
}

test('düzenleyicideki her seçim kaydedilip yeniden yüklenince aynen geri gelir ve aynı çizilir', () => {
  for (const cins of ['k', 'e']) for (const [k, v] of secenekler(cins)) {
    const p = Object.assign(temel(cins), { [k]: v });
    const q = kaydetYukle(JSON.parse(JSON.stringify(p)));
    assert.deepEqual(q, p, `${cins} ${k}=${v} kayıttan farklı döndü`);
    for (const ifade of ['gulumse', 'notr']) {
      const onizle = karakterSVG(p, { ifade, kadraj: 'onizle' }), oyun = karakterSVG(q, { ifade, yon: +q.aci || 0 });
      assert.equal(sade(oyun), sade(onizle), `${cins} ${k}=${v} (${ifade}) oyunda farklı çiziliyor`);
    }
  }
});

test('belirgin bir avatar (kırmızı deri ceket, kıvırcık saç, koyu ten, gözlük) her yerde aynı kalır', () => {
  const p = Object.assign(temel('k'), { ten: '#47291c', sac: 'kivircik', sacRenk: '#141010', kiyafet: 'deri', ustRenk: '#b8403a', gozluk: 'yuvarlak', yuz: 'kare', vucut: 'dolgun', ceneTip: 'sivri', poz: 'kavus', aci: 1, burunBoy: 0.4, yuzEn: -0.6 });
  const q = kaydetYukle(JSON.parse(JSON.stringify(p)));
  assert.deepEqual(q, p);
  const svg = karakterSVG(q, { ifade: 'notr' });
  assert.equal(sade(svg), sade(karakterSVG(p, { ifade: 'notr', kadraj: 'onizle' })));
});

test('kayıtlı görünüm 3D seçimlerinden ya da hitaptan yeniden türetilip ezilmez; nesne kimliği korunur', () => {
  const p = Object.assign(temel('k'), { kiyafet: 'deri', ustRenk: '#b8403a', sac: 'kivircik' });
  const q = kaydetYukle(p), ref = profil.k2;
  Object.assign(profil, { hitap: 'b', renk: 0x2f5fa8, sacModel: 'kisa', sakal: true });
  const r = oyuncu2d();
  assert.equal(r, ref, 'oyuncu2d nesneyi değiştirdi (düzenleyici/sahne başvurusu eskir)');
  assert.equal(r.cins, 'k'); assert.equal(r.kiyafet, 'deri'); assert.equal(r.ustRenk, '#b8403a'); assert.equal(r.sac, 'kivircik');
  // düzenleyicideki değişiklik aynı nesnede: sahnenin elindeki başvuru da görür
  ref.ustRenk = '#2f5fa8'; assert.equal(oyuncu2d().ustRenk, '#2f5fa8');
  assert.equal(q, ref);
  profil.hitap = 'h';
});

test('bozuk ya da eski kayıt: geçersiz alanlar atılır, geçerliler korunur, çizim bozulmaz', () => {
  const p = dogrula({ cins: 'e', sac: 'topuz', kiyafet: 'yok', ustRenk: 'kirmizi', gozluk: 'kare', burunBoy: 3, gozAra: 0.5 });
  assert.equal(p.sac, 'kisa'); assert.equal(p.kiyafet, VARSAYILAN.kiyafet); assert.equal(p.ustRenk, VARSAYILAN.ustRenk);
  assert.equal(p.gozluk, 'kare'); assert.equal(p.gozAra, 0.5); assert.equal(p.burunBoy, undefined);
  assert.ok(!/NaN|undefined/.test(karakterSVG(p)));
  profil.k2 = 'bozuk'; const q = oyuncu2d();
  assert.equal(q._v, 1); assert.ok(['k', 'e'].includes(q.cins));
});
