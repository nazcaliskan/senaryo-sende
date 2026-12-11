#!/usr/bin/env bash
# Gerçekçi 3D insan hattının tamamı (kaynak ve lisans: ASSETS.md, Microsoft Rocketbox, MIT):
#   0) Rocketbox deposundan katalogdaki avatarların yalnızca gereken dosyaları (seyrek klon)
#   1) Blender ile dönüştürme (donustur.py): iskelet adları, yüz şekil anahtarları, göz malzemesi, UV taraması
#   2) Dokular ve boyama maskeleri (dokular.py) -> public/insan/<id>/*.webp
#   3) GLB sıkıştırma ve bildirim (paketle.mjs) -> public/insan/<id>/model.glb, public/insan/insan.json, src/insan/katalog3d.js
# Ortam: BLENDER (blender yürütülebilir dosyası), RB (Rocketbox klonu; yoksa indirilir), CIKIS (ara çıktı, depo dışında)
set -euo pipefail
cd "$(dirname "$0")/../.."
BLENDER=${BLENDER:-blender}
CIKIS=${CIKIS:-/tmp/insan_rb}
RB=${RB:-$CIKIS/Microsoft-Rocketbox}
mkdir -p "$CIKIS/ara"
KAYNAK=$(node -e "for (const k of JSON.parse(require('fs').readFileSync('scripts/insan-rb/katalog.json'))) console.log(k.id + ' ' + k.kaynak)")
if [ ! -d "$RB/.git" ]; then
  git clone --depth 1 --filter=blob:none --sparse https://github.com/microsoft/Microsoft-Rocketbox.git "$RB"
fi
YOL=(/LICENSE.md)
while read -r id k; do YOL+=("/Assets/Avatars/$k/Export/*_facial.fbx" "/Assets/Avatars/$k/Textures/*_color.tga" "/Assets/Avatars/$k/Textures/*_normal.tga" "/Assets/Avatars/$k/Textures/*_color_a.tga" "/Assets/Avatars/$k/Textures/*_normal_a.tga"); done <<< "$KAYNAK"
git -C "$RB" sparse-checkout set --no-cone "${YOL[@]}"
while read -r id k; do
  f=$(ls "$RB/Assets/Avatars/$k/Export/"*_facial.fbx | head -1)
  "$BLENDER" -b --python scripts/insan-rb/donustur.py -- "$f" "$CIKIS/ara" "$id" 2>&1 | grep -E "TAMAM|UYARI|Error" || true
done <<< "$KAYNAK"
python3 -I scripts/insan-rb/dokular.py "$RB/Assets/Avatars" "$CIKIS/ara" public/insan
node scripts/insan-rb/paketle.mjs "$CIKIS/ara" public/insan | grep -v "^prune\|^quantize\|^dedup\|^reorder\|^meshopt"
cp "$RB/LICENSE.md" public/insan/LICENSE-Rocketbox.txt   # MIT: telif ve izin metni varlıklarla birlikte dağıtılır
node scripts/insan-rb/onizleme.mjs
