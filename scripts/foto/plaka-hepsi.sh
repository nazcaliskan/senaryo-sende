#!/usr/bin/env bash
# Bütün plakalar (kaldığı yerden sürer: çizilmiş olanlar atlanır), en çok kullanılandan başlayarak. Tek Blender (CPU).
#   scripts/foto/plaka-hepsi.sh [mekân ...]
# Ortam: FOTO (ara çıktı klasörü), BLENDER, ORNEK (örnek sayısı, 96), OLCEK (1)
set -uo pipefail
cd "$(dirname "$0")/../.."
FOTO=${FOTO:-/tmp/foto}; BLENDER=${BLENDER:-blender}; ORNEK=${ORNEK:-48}; export PLAKA_SURE=${PLAKA_SURE:-420}; OLCEK=${OLCEK:-1}
mkdir -p "$FOTO/plaka" "$FOTO/log" "$FOTO/hdri"
# gereken HDRI'lar (Poly Haven, CC0)
for h in $(python3 -c "import json;d=json.load(open('scripts/foto/plaka.json'));s=set()
def g(x):
  if isinstance(x,dict):
    for k,v in x.items():
      if k=='hdri' and isinstance(v,str): s.add(v)
      else: g(v)
g(d);print(' '.join(sorted(s)))"); do
  [ -s "$FOTO/hdri/${h}_2k.hdr" ] || curl -sSfo "$FOTO/hdri/${h}_2k.hdr" "https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/${h}_2k.hdr" || echo "HDRI yok: $h"
done
node scripts/foto/plaka-liste.mjs | while read -r set mood n; do
  [ $# -gt 0 ] && [[ " $* " != *" $set "* ]] && continue
  [ -s "$FOTO/sahne/$set.glb" ] || node scripts/foto/plaka-cek.mjs "$FOTO" "$set" > "$FOTO/log/cek_$set.log" 2>&1 || { echo "HATA dışa aktarma $set"; continue; }
  png="$FOTO/plaka/${set}_${mood}.png"
  if [ ! -s "$png" ]; then
    t=$(date +%s)
    timeout 5400 "$BLENDER" -b --factory-startup -P scripts/foto/plaka.py -- "$FOTO" "$set" "$mood" "$png" "$OLCEK" "$ORNEK" > "$FOTO/log/plaka_${set}_${mood}.log" 2>&1 || { echo "HATA $set $mood"; tail -3 "$FOTO/log/plaka_${set}_${mood}.log"; continue; }
    echo "$set $mood $(( $(date +%s) - t )) sn"
  fi
  ufuk=$(python3 -c "import json;print(json.load(open('$png.json')).get('ufuk',0.34))" 2>/dev/null || echo 0.34)
  python3 scripts/foto/plaka-son.py "$png" public/foto "$set" "$mood" "$ufuk" > /dev/null
done
