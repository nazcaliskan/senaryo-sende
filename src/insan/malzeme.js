// Gerçekçi 3D insan malzemeleri (Rocketbox dokuları; scripts/insan-rb/dokular.py):
//  - deri (baş ve gövde dokuları): MeshPhysicalMaterial, renk + normal dokusu. Boyama maskesi (R deri, G saç / üst giysi,
//    B alt giysi) ile piksel başına: deri pürüzlülüğü ~0,55 + kırmızımsı sheen ve "sarmalayan" ışık (deri altı saçılımın
//    ucuz taklidi: gölge kenarı kırmızımsı yumuşar); kumaş daha mat. Ten, saç ve giysi rengi değiştirme maskeli ve
//    özgün renge oranlı (doku ayrıntısı korunur).
//  - saç (saç kartları): alfa sınaması (yüksek kalitede alfa-kapsama, MSAA ile yumuşak kenar), Kajiya-Kay anizotropik
//    parlama (iki lob), saç rengi değiştirme.
//  - göz: ıslak kornea (vernik katmanı); ek malzemeler (gözlük, şapka, teçhizat) özgün dokularıyla.
// Dokular sRGB (renk) / doğrusal (normal, maske) olarak yükle.js'te işaretlenir.
import * as THREE from 'three';

// Ortak kenar ışığı (bütün insan malzemeleri aynı uniform nesnelerini paylaşır; stage.js ruh hâline göre değiştirir)
export const RIM = { renk: { value: new THREE.Color(0xffc27a) }, guc: { value: 0.35 } };

// Deri altı saçılım taklidi: doğrudan ışığın dağınık kısmı renk kanalı başına "sarmalanır" (kırmızı daha geniş).
// gCilt: piksel deri maskesi (kumaşta sıradan Lambert).
const CILT_ISIK = THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );', `
  vec3 sarW = vec3(0.5, 0.24, 0.17);
  vec3 sar = clamp((vec3(dot(geometryNormal, directLight.direction)) + sarW) / (1.0 + sarW), 0.0, 1.0);
  vec3 irrC = mix(irradiance, sar * sar * directLight.color, gCilt);
  reflectedLight.directDiffuse += irrC * diffuseBRDF * ( 1.0 - F );`);

// Saç: Kajiya-Kay (birincil beyazımsı keskin lob, ikincil saç renginde geniş lob).
const SAC_ISIK = THREE.ShaderChunk.lights_physical_pars_fragment.replace('reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );', `
  // saç: yumuşatılmış (sarmalanan) yaygın ışık; kartların yönü parlaklığı az değiştirsin (köşeli görünmesin)
  float sacW = 0.5 + 0.5 * dot( geometryNormal, directLight.direction );
  reflectedLight.directDiffuse += directLight.color * ( 0.25 + 0.6 * sacW * sacW ) * diffuseBRDF;`).replace(
  'reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;', `
  {
    vec3 H = normalize( directLight.direction + geometryViewDir );
    vec3 T1 = normalize( gSacT + geometryNormal * 0.08 ), T2 = normalize( gSacT - geometryNormal * 0.12 );
    float c1 = dot( T1, H ), c2 = dot( T2, H );
    float s1 = pow( sqrt( max( 0.0, 1.0 - c1 * c1 ) ), 110.0 ), s2 = pow( sqrt( max( 0.0, 1.0 - c2 * c2 ) ), 28.0 );
    float sar = saturate( ( dot( geometryNormal, directLight.direction ) + 0.4 ) / 1.4 );
    reflectedLight.directSpecular += directLight.color * sar * ( 0.09 * s1 * mix( vec3( 1.0 ), gSacRenk, 0.3 ) + 0.13 * s2 * gSacRenk );
  }`);
// Tel doğrultusu: dünya "yukarı" yönünün yüzeye izdüşümü (saçlar çoğunlukla aşağı akar). Köşeden enterpolasyonlu
// normalden hesaplandığı için pürüzsüzdür (UV türevlerinden bulunan doğrultu üçgen başına sabitti, kartlar köşeli
// parlıyordu); başın çevresinde doğal "hale" parlaması verir.
const SAC_T = `
  {
    vec3 yuk = normalize( ( viewMatrix * vec4( 0.0, 1.0, 0.0, 0.0 ) ).xyz );
    vec3 tu = yuk - normal * dot( normal, yuk );
    gSacT = length( tu ) > 1e-4 ? normalize( tu ) : normalize( cross( normal, vec3( 1.0, 0.0, 0.0 ) ) );
  }`;
const RIM_GLSL = `
  {
    float rimNV = 1.0 - saturate(dot(normalize(normal), normalize(vViewPosition)));
    totalEmissiveRadiance += uRimRenk * uRimGuc * pow(rimNV, 3.0) * (0.35 + 0.65 * diffuseColor.rgb / max(max(diffuseColor.r, diffuseColor.g), 0.04));
  }`;
// Renk değiştirme: hedef renk × (doku parlaklığı / özgün ortalama parlaklık). Saçta parlaklık oranı yumuşatılır
// (koyu saçtan beyaza geçerken teller kaybolmasın, gürültü büyümesin).
const BOYA = `
  float boyaL( vec3 c ) { return dot( c, vec3( 0.2126, 0.7152, 0.0722 ) ); }
  vec3 boya( vec3 c, vec4 hedef, float refL, float yumusak ) {
    float o = boyaL( c ) / max( refL, 0.002 );
    o = mix( o, 0.55 + 0.45 * o, yumusak );
    return mix( c, min( hedef.rgb * clamp( o, 0.0, 2.6 ), vec3( 1.0 ) ), hedef.a );
  }`;

const lin = hex => new THREE.Color(hex);   // three.js Color: hex sRGB kabul eder, içeride doğrusal tutar
const luma = c => 0.2126 * c.r + 0.7152 * c.g + 0.0722 * c.b;
// Uniform: hedef renk (doğrusal) + güç (a: 0 kapalı)
const hedef = (hex, a = 1) => { if (!hex) return new THREE.Vector4(0, 0, 0, 0); const c = lin(hex); return new THREE.Vector4(c.r, c.g, c.b, a); };
const refL = hex => luma(lin(hex || '#808080'));

function ekle(m, U, { deri = false, bas = false, sac = false, sacIsik = false, goz = false } = {}) {
  m.userData.U = U;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U, { uRimRenk: RIM.renk, uRimGuc: RIM.guc });
    let fs = sh.fragmentShader;
    const tanim = ['uniform vec3 uRimRenk;', 'uniform float uRimGuc;'];
    let renk = '', puruz = '';
    if (deri) {
      tanim.push('uniform sampler2D uMaske;', 'uniform vec3 uTenCarp;', 'uniform float uTenW;', 'uniform vec4 uB1;', 'uniform vec4 uB2;', 'uniform vec2 uRef;', 'float gCilt = 0.0;', BOYA);
      fs = fs.replace('#include <lights_physical_pars_fragment>', CILT_ISIK);
      renk = `
        vec3 mk = texture2D( uMaske, vMapUv ).rgb;
        gCilt = mk.r;
        diffuseColor.rgb = mix( diffuseColor.rgb, diffuseColor.rgb * uTenCarp, mk.r * uTenW );
        ${bas
          ? 'diffuseColor.rgb = mix( diffuseColor.rgb, boya( diffuseColor.rgb, uB1, uRef.x, 1.0 ), mk.g );'
          : 'diffuseColor.rgb = mix( diffuseColor.rgb, boya( diffuseColor.rgb, uB1, uRef.x, 0.0 ), mk.g );\n        diffuseColor.rgb = mix( diffuseColor.rgb, boya( diffuseColor.rgb, uB2, uRef.y, 0.0 ), mk.b );'}`;
      // deri ~0,55, kumaş / saç ~0,82 pürüzlülük
      puruz = 'roughnessFactor = mix( 0.84, 0.54, gCilt );';
    }
    if (sac) {
      tanim.push('uniform vec4 uB1;', 'uniform vec2 uRef;', 'vec3 gSacT = vec3( 0.0, 1.0, 0.0 );', 'vec3 gSacRenk = vec3( 0.5 );', BOYA);
      if (sacIsik) fs = fs.replace('#include <lights_physical_pars_fragment>', SAC_ISIK).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + SAC_T);
      renk = `
        diffuseColor.rgb = boya( diffuseColor.rgb, uB1, uRef.x, 1.0 );
        gSacRenk = diffuseColor.rgb / max( max( diffuseColor.r, diffuseColor.g ), max( diffuseColor.b, 0.02 ) );`;
    }
    if (goz) {
      // iris: orta parlaklıktaki pikseller (beyaz sklera ve siyah gözbebeği korunur) hedef renge, parlaklığa oranlı
      tanim.push('uniform vec4 uB1;', BOYA);
      renk = `
        { float l = boyaL( diffuseColor.rgb ); float iw = smoothstep( 0.015, 0.06, l ) * ( 1.0 - smoothstep( 0.3, 0.5, l ) );
          diffuseColor.rgb = mix( diffuseColor.rgb, min( uB1.rgb * l / 0.16, vec3( 1.0 ) ), iw * uB1.a ); }`;
    }
    fs = fs.replace('#include <common>', '#include <common>\n' + tanim.join('\n'));
    if (renk) fs = fs.replace('#include <map_fragment>', '#include <map_fragment>\n' + renk);
    if (puruz) fs = fs.replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\n' + puruz);
    // kenar ışığı saç kartlarında yok: ince kartlar hep yandan görüldüğünden turuncu lekeler yapıyordu
    if (!sac) fs = fs.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + RIM_GLSL);
    sh.fragmentShader = fs;
  };
  m.customProgramCacheKey = () => 'rb' + (m.isMeshPhysicalMaterial ? 'P' : '') + (deri ? 'D' : '') + (bas ? 'B' : '') + (sac ? 'S' : '') + (sacIsik ? 'K' : '') + (goz ? 'G' : '') + (m.normalMap ? 'N' : '');
  return m;
}

// Deri (baş ya da gövde dokusu). tint: { ten, tenRef, b1, b1Ref, b2, b2Ref } (hex; b1/b2 baş: saç, gövde: üst/alt giysi)
export function deriMalzeme({ map, normalMap, maske, bas = false, fiziksel = true, tint = {} }) {
  const Sinif = fiziksel ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new Sinif({ map, normalMap: normalMap || null, roughness: 0.6, metalness: 0 });
  if (normalMap) m.normalScale.set(bas ? 0.9 : 1, bas ? 0.9 : 1);
  m.envMapIntensity = 0.8;
  if (fiziksel) { m.sheen = bas ? 0.3 : 0.2; m.sheenRoughness = 0.5; m.sheenColor = new THREE.Color(0.9, 0.45, 0.36); m.specularIntensity = 0.5; }
  const U = { uMaske: { value: maske }, uTenCarp: { value: new THREE.Vector3(1, 1, 1) }, uTenW: { value: 0 },
    uB1: { value: new THREE.Vector4() }, uB2: { value: new THREE.Vector4() }, uRef: { value: new THREE.Vector2(0.2, 0.2) } };
  ekle(m, U, { deri: true, bas });
  tintAyarla(m, tint);
  return m;
}

// Saç kartları (ve kirpikler)
export function sacMalzeme({ map, fiziksel = true, a2c = false, tint = {} }) {
  const Sinif = fiziksel ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new Sinif({ map, roughness: 0.62, metalness: 0, side: THREE.DoubleSide, alphaTest: a2c ? 0.35 : 0.45, alphaToCoverage: a2c });
  m.envMapIntensity = 0.55;
  if (fiziksel) m.specularIntensity = 0.1;   // sheen yok: ince kartların kenarında gri parlama yapıyordu; parlama Kajiya-Kay lobundan
  const U = { uB1: { value: new THREE.Vector4() }, uRef: { value: new THREE.Vector2(0.1, 0) } };
  ekle(m, U, { sac: true, sacIsik: fiziksel });
  tintAyarla(m, tint);
  return m;
}

// Göz: ıslak kornea (ince, çok parlak vernik katmanı: ışık noktası ve ortam yansıması)
export function gozMalzeme(map, { islak = true, renk = null } = {}) {
  const m = islak ? new THREE.MeshPhysicalMaterial({ map, roughness: 0.35, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, ior: 1.376 })
    : new THREE.MeshStandardMaterial({ map, roughness: 0.15, metalness: 0 });
  m.envMapIntensity = islak ? 1.5 : 1.2;
  return ekle(m, { uB1: { value: hedef(renk) } }, { goz: true });
}

// Ek parçalar (gözlük, şapka, teçhizat): özgün dokularıyla; gözlük camı gibi alfalı dokular alfa sınamasıyla
export function ekMalzeme({ map, normalMap, alfa = false }) {
  const m = new THREE.MeshStandardMaterial({ map, normalMap: normalMap || null, roughness: 0.55, metalness: 0.05, side: alfa ? THREE.DoubleSide : THREE.FrontSide, alphaTest: alfa ? 0.4 : 0 });
  return ekle(m, {}, {});
}

// Renk değiştirmeyi sonradan ayarlama (düzenleyicide yeniden kurmadan). tint alanları hex ya da null (özgün renk).
export function tintAyarla(m, t = {}) {
  const U = m.userData.U; if (!U) return;
  if (U.uTenCarp) {
    if (t.ten && t.tenRef) { const a = lin(t.ten), b = lin(t.tenRef); U.uTenCarp.value.set(a.r / Math.max(b.r, 0.01), a.g / Math.max(b.g, 0.01), a.b / Math.max(b.b, 0.01)); U.uTenW.value = 1; }
    else U.uTenW.value = 0;
  }
  if (U.uB1) { U.uB1.value.copy(hedef(t.b1)); if (U.uRef) U.uRef.value.x = refL(t.b1Ref); }
  if (U.uB2) { U.uB2.value.copy(hedef(t.b2)); U.uRef.value.y = refL(t.b2Ref); }
  if (m.sheenColor && m.userData.sacSheen && t.b1) m.sheenColor.set(t.b1).lerp(new THREE.Color(1, 1, 1), 0.3);
}
