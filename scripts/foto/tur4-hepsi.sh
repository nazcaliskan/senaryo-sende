#!/usr/bin/env bash
# 4. tur kuyruğu (kaldığı yerden sürer): (1) kapaklar (scripts/kapak/kapak-ai-hepsi.sh), (2) bütün karakterler
# (scripts/foto/kisi-ai4.py: gövde/el/saç geçişi, göz kırpma, aksesuar) + oyunun WebP'leri (kisi-son.py).
#   FOTO=<ara klasör> KAPAK=<kapak ara klasörü> AI_VENV=<venv> AI_MODEL=<model> [AI_SURE=sn] scripts/foto/tur4-hepsi.sh [önek...]
# Bitenler atlanır ($FOTO/cizim_ai4/<kimlik>/<aile>/.tamam, .son; $KAPAK/ai/*.png). $FOTO/cizim_ai4/DUR güvenle durdurur.
set -uo pipefail
cd "$(dirname "$0")/../.."
: "${FOTO:?}" "${KAPAK:?}" "${AI_VENV:?}" "${AI_MODEL:?}"
export BLENDER=${BLENDER:-/usr/local/bin/blender}
mkdir -p "$FOTO/cizim_ai4"
if [ -z "${KAPAKSIZ:-}" ]; then CIKIS="$KAPAK" scripts/kapak/kapak-ai-hepsi.sh; fi
AI_SON=public/foto/kisi "$AI_VENV/bin/python" -I scripts/foto/kisi-ai4.py "$AI_MODEL" "$FOTO/cizim2" "$FOTO/cizim_ai" "$FOTO/cizim_ai4" "$@" 2>&1 | grep --line-buffered -v -i "warn\|loading\|deprecat"
echo TUR4_BITTI
