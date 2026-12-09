#!/usr/bin/env bash
# 3D insan üretim hattının tamamı (kaynaklar ve lisanslar: ASSETS.md):
#   1) Blender + MPFB2 ile beden ve varlıkları üret (uret.py, her cinsiyet ayrı süreçte)
#   2) GLB'leri sıkıştır (paketle.mjs) -> public/insan/<cins>/
#   3) Dokuları hazırla ve bildirimi yaz (dokular.py) -> public/insan/doku/, public/insan/insan.json
# Ortam değişkenleri: BLENDER (blender yürütülebilir dosyası), MPFB_VERI (MPFB kullanıcı verisi klasörü),
# CIKIS (ara çıktı klasörü, depo dışında).
set -euo pipefail
cd "$(dirname "$0")/../.."
BLENDER=${BLENDER:-blender}
MPFB_VERI=${MPFB_VERI:-$HOME/.config/blender/4.5/extensions/.user/user_default/mpfb/data}
CIKIS=${CIKIS:-/tmp/insan_uret}
mkdir -p "$CIKIS"
"$BLENDER" -b --python scripts/insan/uret.py -- k "$CIKIS" > "$CIKIS/uret_k.log" 2>&1 &
"$BLENDER" -b --python scripts/insan/uret.py -- e "$CIKIS" > "$CIKIS/uret_e.log" 2>&1
wait
grep -h "HATA" "$CIKIS"/uret_*.log || true
node scripts/insan/paketle.mjs "$CIKIS" public/insan | grep -v "^prune\|^quantize"
python3 scripts/insan/dokular.py "$MPFB_VERI" "$CIKIS" public/insan | tail -1
