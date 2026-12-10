#!/usr/bin/env bash
# Bütün kapakları üretir (kaynaklar ve lisanslar: ASSETS.md):
#   1) hazirla.mjs: hikâye kadrosu -> oyundaki 3D görünüş, Blender için karakter GLB'leri ve tarifler
#   2) kapak.py: Blender Cycles (CPU, OIDN) ile dikey (1000x1500) ve geniş (1920x1080) görüntü
#   3) son.py: kenar karartma + gren, WebP -> public/kapak/<id>.webp ve <id>_genis.webp
# Ortam değişkenleri: BLENDER, CIKIS (ara çıktı, depo dışında; 4K HDRI'lar $CIKIS/hdri altında, yoksa Poly Haven'dan
# indirilir), OLCEK (önizleme için < 1), ORNEK (örnek sayısı), GORUNUM ("dikey genis").
# Kullanım: scripts/kapak/hepsi.sh [hikâye kimlikleri...]
set -euo pipefail
cd "$(dirname "$0")/../.."
BLENDER=${BLENDER:-blender}
CIKIS=${CIKIS:-/tmp/kapak_uret}
OLCEK=${OLCEK:-1}
ORNEK=${ORNEK:-0}
GORUNUM=${GORUNUM:-"dikey genis"}
mkdir -p "$CIKIS/hdri" "$CIKIS/png" public/kapak
IDS=${*:-$(node -e "const p=require('./scripts/kapak/plan.json');console.log(Object.keys(p).filter(k=>k[0]!=='_').join(' '))")}
for h in $(node -e "const p=require('./scripts/kapak/plan.json');console.log([...new Set(Object.values(p).filter(x=>x.sahne).map(x=>x.sahne.hdri))].join(' '))"); do
  [ -s "$CIKIS/hdri/${h}_4k.hdr" ] || curl -sSf -o "$CIKIS/hdri/${h}_4k.hdr" "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/${h}_4k.hdr"
done
node scripts/kapak/hazirla.mjs "$CIKIS" $IDS
for id in $IDS; do
  for g in $GORUNUM; do
    ek=$([ "$g" = genis ] && echo _genis || true)
    KAPAK_HDRI="$CIKIS/hdri" "$BLENDER" -b --python scripts/kapak/kapak.py -- "$CIKIS/$id.json" "$g" "$CIKIS/png/$id$ek.png" "$OLCEK" "$ORNEK" > "$CIKIS/png/$id$ek.log" 2>&1 || { echo "HATA $id $g"; tail -5 "$CIKIS/png/$id$ek.log"; continue; }
    [ "$OLCEK" = 1 ] && python3 scripts/kapak/son.py "$CIKIS/png/$id$ek.png" "public/kapak/$id$ek.webp" 0.45 $([ "$g" = genis ] && echo 84 || echo 86)
    echo "$id $g tamam"
  done
done
