// 3D insanlar (src/insan/): hikâye kadrolarının 3D eşlemesi tutarlı ve geçerli; düzenleyicide yapılan her seçim
// oyundaki 3D avatarla birebir aynı; varlıklar diskte, lisansları CC0, indirme bütçesi içinde.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { WORLDS } from '../src/stories/index.js';
import { episodesOf } from '../src/engine/episodes.js';
import { hikayeEsle, bolumEsle } from '../src/karakter2d/eslem.js';
import { gorunum3d, SAC3D, KAS3D, SAKAL3D, GOZLUK3D } from '../src/insan/esle3d.js';
import { profil } from '../src/avatar/profil.js';
import { oyuncu2d, ALANLAR, FAR_RENK, ALT_RENK, IC_RENK, KRAVAT_RENK } from '../src/karakter2d/profil2d.js';
import { VARSAYILAN } from '../src/karakter2d/ciz.js';
import { SAC_KADIN, SAC_ERKEK } from '../src/karakter2d/sac.js';
import { KIYAFETLER } from '../src/karakter2d/govde.js';
import { TENLER, SAC_RENK, GOZ_RENK, KIYAFET_RENK, RUJ_RENK } from '../src/karakter2d/renk.js';

const KOK = new URL('../public/insan/', import.meta.url);
const B = JSON.parse(fs.readFileSync(new URL('insan.json', KOK)));
const boyut = f => fs.statSync(new URL(f, KOK)).size;
const var_ = f => fs.existsSync(new URL(f, KOK));

// Bir 3D görünüşün geçerliliği: her parça, doku ve şekil anahtarı bildirimde ve diskte var
function gecerli(g, ad) {
  assert.ok(g.cins === 'k' || g.cins === 'e', ad + ' cins');
  assert.ok(B.deri[g.deri.doku], ad + ' deri ' + g.deri.doku);
  assert.match(g.deri.renk, /^#[0-9a-f]{6}$/i, ad + ' ten');
  assert.ok(B.goz[g.goz], ad + ' göz ' + g.goz);
  assert.ok(g.olcek > 0.9 && g.olcek < 1.1, ad + ' ölçek');
  for (const [a, w] of Object.entries(g.morf)) {
    assert.ok(B.anahtarlar.includes(a), ad + ' bilinmeyen şekil anahtarı ' + a);
    assert.ok(w >= 0 && w <= 1.5, ad + ' ' + a + '=' + w);
  }
  const turler = new Set();
  for (const p of g.parcalar) {
    const v = B.varliklar[p.id];
    assert.ok(v, ad + ' bilinmeyen parça ' + p.id);
    assert.ok(v.cins.includes(g.cins), ad + ' ' + p.id + ' bu cinsiyete uymuyor');
    assert.ok(var_(g.cins + '/' + p.id + '.glb'), p.id + ' GLB yok');
    for (const k of ['doku', 'normal', 'maske']) if (v[k]) assert.ok(var_('doku/' + v[k]), p.id + ' ' + k);
    if (p.renk) assert.match(p.renk, /^#[0-9a-f]{6}$/i, ad + ' ' + p.id + ' renk');
    turler.add(v.tur);
  }
  // her karakterin kaşı, kirpiği, ayakkabısı ve bir üst giysisi var; tek parçalı giysi yoksa alt giysisi de
  for (const t of ['kas', 'kirpik', 'ayakkabi']) assert.ok(turler.has(t), ad + ' ' + t + ' yok');
  assert.ok(turler.has('set') || turler.has('elbise') || (turler.has('ust') && turler.has('alt')), ad + ' kıyafet eksik: ' + [...turler]);
}

test('her hikâye karakteri geçerli bir 3D görünüşe eşlenir (40+ farklı karakter)', () => {
  const imzalar = new Set(); let n = 0;
  for (const w of WORLDS) for (const [k, p] of Object.entries(hikayeEsle(w))) {
    const g = gorunum3d(p, w.id + '.' + k); gecerli(g, w.id + '.' + k); n++;
    imzalar.add(JSON.stringify([g.cins, g.parcalar.map(x => x.id + x.renk), g.deri, g.morf]));
  }
  assert.ok(n >= 40, 'karakter sayısı ' + n);
  assert.ok(imzalar.size >= 40, 'farklı 3D görünüş sayısı ' + imzalar.size);
});

test('aynı karakter bütün bölümlerde aynı 3D görünüşe sahip (deterministik)', () => {
  for (const w of WORLDS) {
    const h = hikayeEsle(w);
    for (const ep of episodesOf(w)) {
      const m = bolumEsle(w, ep.cast || {}, w.id);
      for (const k of Object.keys(ep.cast || {})) assert.deepEqual(gorunum3d(m[k], w.id + '.' + k), gorunum3d(h[k], w.id + '.' + k), `${w.id}.${k} bölüm ${ep.no}`);
    }
    // yeniden hesaplama aynı sonucu verir
    for (const [k, p] of Object.entries(h)) assert.deepEqual(gorunum3d(JSON.parse(JSON.stringify(p)), w.id + '.' + k), gorunum3d(p, w.id + '.' + k));
  }
});

test('bir kadroda kadınlar kadın, erkekler erkek bedeniyle; yaşlılar yaşlı derisiyle; meslek kıyafetleri doğru', () => {
  for (const w of WORLDS) for (const [k, p] of Object.entries(hikayeEsle(w))) {
    const g = gorunum3d(p, w.id + '.' + k);
    assert.equal(g.cins, p.cins, w.id + '.' + k);
    assert.ok(g.deri.doku.includes('_' + (p.yas || 'genc') + '_'), w.id + '.' + k + ' yaş derisi');
    if (p.kiyafet === 'doktor') assert.ok(g.parcalar.some(x => x.id === 'takim_e_smokin' && x.renk === '#f4f4f2'), w.id + '.' + k + ' doktor önlüğü');
    if (p.kiyafet === 'hasta') assert.ok(g.parcalar.some(x => x.id === 'elbise_tunik'), w.id + '.' + k + ' hastane önlüğü');
    if (p.cins === 'e' && p.sakal && SAKAL3D[p.sakal]) assert.ok(g.parcalar.some(x => x.id === SAKAL3D[p.sakal]), w.id + '.' + k + ' sakal');
  }
});

// Düzenleyicinin sunduğu bütün seçenekler (karakter2d/duzenleyici.js ile aynı kaynaklar; test/oyuncu2d.test.js gibi)
function secenekler(cins) {
  const I = ALANLAR.IZIN, out = [];
  const ekle = (k, liste) => { for (const v of liste) out.push([k, v]); };
  for (const k of ['vucut', 'yuz', 'gozTip', 'burunTip', 'dudakTip', 'kasTip', 'ceneTip', 'poz', 'yas', 'gozluk', 'kupe', 'sapka', 'liner', 'kirpik', 'aci']) ekle(k, I[k]);
  ekle('sac', Object.keys(cins === 'k' ? SAC_KADIN : SAC_ERKEK));
  ekle('kiyafet', Object.keys(KIYAFETLER).filter(k => cins === 'k' || !KIYAFETLER[k].kadin));
  if (cins === 'k') ekle('alt', ['pantolon', 'etek']); else ekle('sakal', I.sakal);
  ekle('ten', TENLER); ekle('gozRenk', GOZ_RENK); ekle('sacRenk', SAC_RENK); ekle('ustRenk', KIYAFET_RENK); ekle('altRenk', ALT_RENK);
  ekle('icRenk', IC_RENK); ekle('vurgu', KRAVAT_RENK); ekle('ruj', RUJ_RENK); ekle('far', FAR_RENK); ekle('boy', [-1, -0.3, 0, 0.6, 1]);
  for (const k of ['burunBoy', 'gozAra', 'gozBoy', 'kasYuk', 'kasAci', 'agizEn', 'yuzEn']) ekle(k, [-1, 0.5, 1]);
  for (const k of ALANLAR.RENKLER) out.push([k, '#1f9e77']);
  return out;
}
const temel = cins => Object.assign({}, VARSAYILAN, { cins, sac: cins === 'k' ? 'uzun' : 'kisa', _v: 1 });
function kaydetYukle(p) {
  profil.k2 = JSON.parse(JSON.stringify(Object.assign({}, profil, { k2: p }))).k2;
  return oyuncu2d();
}

test('düzenleyicideki her seçim kaydedilip yeniden yüklenince oyundaki 3D avatar önizlemeyle birebir aynı', () => {
  for (const cins of ['k', 'e']) for (const [k, v] of secenekler(cins)) {
    const p = Object.assign(temel(cins), { [k]: v });
    const onizleme = gorunum3d(p, 'oyuncu');               // düzenleyicinin önizlemesi (stage.js buildMe)
    gecerli(onizleme, cins + ' ' + k + '=' + v);
    const oyun = gorunum3d(kaydetYukle(JSON.parse(JSON.stringify(p))), 'oyuncu');   // yeniden yüklemeden sonra oyunda
    assert.deepEqual(oyun, onizleme, `${cins} ${k}=${v} oyunda farklı`);
  }
});

test('düzenleyicideki görünür seçimler 3D avatarda gerçekten değişiklik yaratır', () => {
  const fark = (cins, k, a, b) => JSON.stringify(gorunum3d(Object.assign(temel(cins), { [k]: a }), 'oyuncu')) !== JSON.stringify(gorunum3d(Object.assign(temel(cins), { [k]: b }), 'oyuncu'));
  for (const cins of ['k', 'e']) {
    const sac = Object.keys(cins === 'k' ? SAC_KADIN : SAC_ERKEK);
    for (let i = 1; i < sac.length; i++) assert.ok(fark(cins, 'sac', sac[0], sac[i]), cins + ' saç ' + sac[i]);
    for (const k of ['yuz', 'gozTip', 'burunTip', 'dudakTip', 'ceneTip', 'vucut', 'yas']) { const l = ALANLAR.IZIN[k]; for (let i = 1; i < l.length; i++) assert.ok(fark(cins, k, l[0], l[i]), cins + ' ' + k + '=' + l[i]); }
    for (let i = 1; i < TENLER.length; i++) assert.ok(fark(cins, 'ten', TENLER[0], TENLER[i]), 'ten');
    for (const g of Object.keys(GOZLUK3D)) assert.ok(fark(cins, 'gozluk', null, g), 'gözlük ' + g);
    for (const kt of Object.keys(KAS3D)) if (kt !== 'orta') assert.ok(fark(cins, 'kasTip', 'orta', kt), 'kaş ' + kt);
  }
  for (const s of ['kirli', 'biyik', 'keci', 'sakal']) assert.ok(fark('e', 'sakal', null, s), 'sakal ' + s);
  assert.ok(fark('k', 'ruj', null, RUJ_RENK[1]), 'ruj');
  assert.equal(Object.keys(SAC3D.k).length, Object.keys(SAC_KADIN).length);
  assert.equal(Object.keys(SAC3D.e).length, Object.keys(SAC_ERKEK).length);
});

test('bütün 3D varlıklar CC0 ve her karakterin indirmesi 1,5 MB altında', () => {
  for (const [id, v] of Object.entries(B.varliklar)) assert.equal(v.kaynak && v.kaynak.lisans, 'CC0', id);
  for (const d of Object.values(B.deri)) assert.equal(d.lisans, 'CC0');
  for (const d of Object.values(B.goz)) assert.equal(d.lisans, 'CC0');
  const kar = g => boyut(g.cins + '/govde.glb') + boyut('doku/' + B.deri[g.deri.doku].doku) + boyut('doku/' + B.goz[g.goz].doku) +
    g.parcalar.reduce((t, p) => { const v = B.varliklar[p.id]; return t + boyut(g.cins + '/' + p.id + '.glb') + ['doku', 'normal', 'maske'].reduce((s, k) => s + (v[k] ? boyut('doku/' + v[k]) : 0), 0); }, 0);
  let enBuyuk = 0, ad = '';
  for (const w of WORLDS) for (const [k, p] of Object.entries(hikayeEsle(w))) { const b = kar(gorunum3d(p, w.id + '.' + k)); if (b > enBuyuk) { enBuyuk = b; ad = w.id + '.' + k; } }
  for (const cins of ['k', 'e']) for (const kiyafet of Object.keys(KIYAFETLER)) { const b = kar(gorunum3d(Object.assign(temel(cins), { kiyafet }), 'oyuncu')); if (b > enBuyuk) { enBuyuk = b; ad = cins + ' ' + kiyafet; } }
  assert.ok(enBuyuk < 1.5 * 1024 * 1024, `en büyük karakter ${ad}: ${Math.round(enBuyuk / 1024)} KB`);
});
