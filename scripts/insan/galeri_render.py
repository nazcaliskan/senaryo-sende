# Kalite karşılaştırması için Blender (EEVEE) galeri görüntüsü: MPFB'nin kendi deri malzemesiyle (alt yüzey saçılımlı)
# birkaç karakter üretip yan yana çizer. Oyundaki gerçek zamanlı modellerle aynı varlıklar (CC0) kullanılır.
#   blender -b --python scripts/insan/galeri_render.py -- <çıkış.png> [genişlik] [yükseklik]
import bpy, sys, os, math, json
from bl_ext.user_default.mpfb.services.humanservice import HumanService
from bl_ext.user_default.mpfb.services.targetservice import TargetService
from bl_ext.user_default.mpfb.services.locationservice import LocationService
from mathutils import Matrix

ARG = sys.argv[sys.argv.index('--') + 1:]
OUT = ARG[0]; W = int(ARG[1]) if len(ARG) > 1 else 1600; H = int(ARG[2]) if len(ARG) > 2 else 900
D = LocationService.get_user_data()
bpy.ops.wm.read_factory_settings(use_empty=True)

# (cinsiyet, yaş, kilo, kas, ırk karışımı, deri, saç, kıyafetler, kaş)
KISILER = [
    (0.0, 0.5, 0.5, 0.5, (0.1, 0.8, 0.1), 'young_caucasian_female', 'hair/toigo_blunt_bob_with_bangs/toigo_blunt_bob_with_bangs.mhclo', ['clothes/toigo_fisherman_sweater/toigo_fisherman_sweater.mhclo', 'clothes/toigo_wool_pants/toigo_wool_pants.mhclo', 'clothes/toigo_flats/toigo_flats.mhclo'], 'eyebrow007'),
    (1.0, 0.62, 0.6, 0.55, (0.05, 0.85, 0.1), 'middleage_caucasian_male', 'hair/short02/short02.mhclo', ['clothes/toigo_male_suit_tie_and_jacket/toigo_male_suit_tie_and_jacket.mhclo', 'clothes/shoes04/shoes04.mhclo'], 'eyebrow004'),
    (0.0, 0.9, 0.62, 0.4, (0.05, 0.9, 0.05), 'old_caucasian_female', 'hair/rehmanpolanski_hair_bun_brown/rehmanpolanski_hair_bun_brown.mhclo', ['clothes/toigo_shift_dress/toigo_shift_dress.mhclo', 'clothes/toigo_ballet_flats/toigo_ballet_flats.mhclo'], 'eyebrow001'),
    (1.0, 0.5, 0.45, 0.7, (0.1, 0.45, 0.45), 'young_african_male', 'hair/short04/short04.mhclo', ['clothes/male_casualsuit05/male_casualsuit05.mhclo', 'clothes/shoes02/shoes02.mhclo'], 'eyebrow010'),
    (0.0, 0.55, 0.55, 0.5, (0.35, 0.55, 0.1), 'middleage_asian_female', 'hair/long01/long01.mhclo', ['clothes/toigo_female_suit/toigo_female_suit.mhclo', 'clothes/toigo_ankle_boots_female/toigo_ankle_boots_female.mhclo'], 'eyebrow003'),
]
x0 = -(len(KISILER) - 1) * 0.42
for i, (gen, yas, kilo, kas, irk, deri, sac, kiyafet, kas_) in enumerate(KISILER):
    m = TargetService.get_default_macro_info_dict()
    m.update({'gender': gen, 'age': yas, 'weight': kilo, 'muscle': kas, 'race': {'asian': irk[0], 'caucasian': irk[1], 'african': irk[2]}})
    bm = HumanService.create_human(macro_detail_dict=m)
    rig = HumanService.add_builtin_rig(bm, 'game_engine')
    HumanService.set_character_skin(os.path.join(D, 'skins', deri, deri + '.mhmat'), bm, skin_type='ENHANCED_SSS')
    parcalar = [('Eyes', 'eyes/high-poly/high-poly.mhclo'), ('Eyebrows', 'eyebrows/%s/%s.mhclo' % (kas_, kas_)), ('Eyelashes', 'eyelashes/eyelashes01/eyelashes01.mhclo'),
                ('Teeth', 'teeth/teeth_base/teeth_base.mhclo'), ('Hair', sac)] + [('Clothes', k) for k in kiyafet]
    nesneler = [bm]
    for t, f in parcalar:
        try:
            nesneler.append(HumanService.add_mhclo_asset(os.path.join(D, f), bm, asset_type=t, subdiv_levels=1, material_type='MAKESKIN'))
        except Exception as e:
            print('HATA', f, e)
    sub = bm.modifiers.new('yumusat', 'SUBSURF'); sub.levels = 1; sub.render_levels = 1
    rig.location.x += x0 + i * 0.84
    # rahat duruş: kollar yanlara iner, dirsekler hafif bükülür
    bpy.context.view_layer.objects.active = rig; bpy.ops.object.mode_set(mode='POSE')
    for ad, aci in (('upperarm_l', 0.62), ('upperarm_r', -0.62), ('lowerarm_l', 0.12), ('lowerarm_r', -0.12)):
        pb = rig.pose.bones[ad]; h = pb.head.copy()
        pb.matrix = Matrix.Translation(h) @ Matrix.Rotation(aci, 4, 'Y') @ Matrix.Translation(-h) @ pb.matrix
        bpy.context.view_layer.update()
    bpy.ops.object.mode_set(mode='OBJECT')
    print('KİŞİ', i)

sc = bpy.context.scene
sc.render.engine = 'BLENDER_EEVEE_NEXT'
sc.eevee.taa_render_samples = 32
try:
    sc.eevee.use_shadows = True; sc.eevee.use_raytracing = True
except Exception:
    pass
sc.render.resolution_x, sc.render.resolution_y = W, H
sc.view_settings.view_transform = 'AgX'
cam = bpy.data.objects.new('kamera', bpy.data.cameras.new('kamera')); sc.collection.objects.link(cam); sc.camera = cam
cam.location = (0, -6.2, 1.05); cam.rotation_euler = (math.radians(88.5), 0, 0); cam.data.lens = 50
def isik(ad, tur, enerji, konum, boyut=1.0, renk=(1, 1, 1)):
    l = bpy.data.objects.new(ad, bpy.data.lights.new(ad, tur)); l.data.energy = enerji; l.data.color = renk
    if tur == 'AREA': l.data.size = boyut
    l.location = konum; sc.collection.objects.link(l)
    c = l.constraints.new('TRACK_TO'); c.target = cam; c.track_axis = 'TRACK_NEGATIVE_Z'; c.up_axis = 'UP_Y'
    hedef = bpy.data.objects.new(ad + '_h', None); hedef.location = (0, 0, 1.2); sc.collection.objects.link(hedef); c.target = hedef
    return l
isik('anahtar', 'AREA', 1400, (3.5, -4.5, 4.0), 3.0, (1.0, 0.95, 0.88))
isik('dolgu', 'AREA', 500, (-4.5, -3.5, 2.2), 4.0, (0.85, 0.9, 1.0))
isik('kenar', 'AREA', 900, (0.5, 4.0, 3.5), 3.0, (1.0, 0.92, 0.8))
w = bpy.data.worlds.new('dunya'); sc.world = w; w.use_nodes = True
w.node_tree.nodes['Background'].inputs[0].default_value = (0.05, 0.05, 0.06, 1); w.node_tree.nodes['Background'].inputs[1].default_value = 1.0
bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
zemin = bpy.context.active_object; mt = bpy.data.materials.new('zemin'); mt.use_nodes = True
mt.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.12, 0.11, 0.11, 1); mt.node_tree.nodes['Principled BSDF'].inputs['Roughness'].default_value = 0.6
zemin.data.materials.append(mt)
sc.render.filepath = OUT
bpy.ops.render.render(write_still=True)
print('BİTTİ', OUT)
