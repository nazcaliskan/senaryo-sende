#!/usr/bin/env bash
# 3. tur: bütün karakterlere yapay zekâ yüz geçişi (scripts/foto/kisi-ai.py) + WebP (kisi-son.py). Kaldığı yerden sürer
# (bitmiş aileler .tamam, bitmiş karakterler .son ile atlanır); $FOTO/cizim_ai/DUR dosyası güvenle durdurur.
#   FOTO=<ara klasör> AI_VENV=<venv> AI_MODEL=<model klasörü> scripts/foto/kisi-ai-hepsi.sh [kimlik önekleri...]
set -uo pipefail
cd "$(dirname "$0")/../.."
: "${FOTO:?}" "${AI_VENV:?}" "${AI_MODEL:?}"
mkdir -p "$FOTO/cizim_ai"
AI_SON=public/foto/kisi "$AI_VENV/bin/python" -I scripts/foto/kisi-ai.py "$AI_MODEL" "$FOTO/cizim2" "$FOTO/cizim_ai" "$@" 2>&1 | grep --line-buffered -v -i "warn\|loading\|deprecat"
echo AI_HEPSI_BITTI
