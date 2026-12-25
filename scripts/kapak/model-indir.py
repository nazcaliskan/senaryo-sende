# Poly Haven'dan (CC0) glTF model indirir: <klasör>/<ad>/<ad>_1k.gltf (+ .bin, dokular). kapak.py KAPAK_MODEL=<klasör>.
#   python3 scripts/kapak/model-indir.py <klasör> <ad> [ad ...]
import sys, os, json, subprocess
al = lambda url, yol: subprocess.run(['curl', '-sSfL', '-o', yol, url], check=True)
kl = sys.argv[1]
for ad in sys.argv[2:]:
    d = os.path.join(kl, ad); os.makedirs(d, exist_ok=True)
    js = json.loads(subprocess.run(['curl', '-sSfL', 'https://api.polyhaven.com/files/' + ad], check=True, capture_output=True).stdout)
    if 'gltf' not in js: print(ad, 'glTF yok, atlandı'); continue
    g = js['gltf']['1k']['gltf']
    hedef = os.path.join(d, ad + '_1k.gltf')
    if not os.path.exists(hedef): al(g['url'], hedef)
    for yol, f in g.get('include', {}).items():
        p = os.path.join(d, yol); os.makedirs(os.path.dirname(p), exist_ok=True)
        if not os.path.exists(p): al(f['url'], p)
    print(ad, 'tamam')
