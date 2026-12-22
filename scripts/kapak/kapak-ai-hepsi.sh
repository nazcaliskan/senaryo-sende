#!/usr/bin/env bash
# 4. tur: bütün kapaklara yapay zekâ geçişi (scripts/kapak/kapak-ai.py). Önceden çizilmiş PNG'ler ($CIKIS/png, bkz.
# hepsi.sh) kullanılır; Blender yalnızca baş konumları için çalışır (çizim yok). Bitenler atlanır ($CIKIS/ai/*.png).
#   CIKIS=<kapak ara klasörü> AI_VENV=<venv> AI_MODEL=<model> scripts/kapak/kapak-ai-hepsi.sh [hikâye kimlikleri...]
set -uo pipefail
cd "$(dirname "$0")/../.."
: "${CIKIS:?}" "${AI_VENV:?}" "${AI_MODEL:?}"
BLENDER=${BLENDER:-blender}
mkdir -p "$CIKIS/ai"
IDS=${*:-$(node -e "const p=require('./scripts/kapak/plan.json');console.log(Object.keys(p).filter(k=>k[0]!=='_').join(' '))")}
IS=()
for id in $IDS; do
  for g in dikey genis; do
    ek=$([ "$g" = genis ] && echo _genis || true)
    png="$CIKIS/png/$id$ek.png"; ai="$CIKIS/ai/$id$ek.png"; bj="$CIKIS/ai/$id$ek.baslar.json"
    [ -s "$png" ] || { echo "YOK $png"; continue; }
    [ -s "$ai" ] && continue
    [ -s "$bj" ] || KAPAK_BASLAR="$bj" KAPAK_HDRI="$CIKIS/hdri" "$BLENDER" -b --python scripts/kapak/kapak.py -- "$CIKIS/$id.json" "$g" /dev/null > "$CIKIS/ai/$id$ek.blog" 2>&1
    [ -s "$bj" ] || { echo "HATA baslar $id $g"; continue; }
    IS+=("$png" "$bj" "$ai")
  done
done
[ ${#IS[@]} -gt 0 ] && "$AI_VENV/bin/python" -I scripts/kapak/kapak-ai.py "$AI_MODEL" "${IS[@]}" 2>&1 | grep --line-buffered -v -i "warn\|loading\|deprecat"
for id in $IDS; do
  for g in dikey genis; do
    ek=$([ "$g" = genis ] && echo _genis || true)
    ai="$CIKIS/ai/$id$ek.png"
    [ -s "$ai" ] && [ "$ai" -nt "public/kapak/$id$ek.webp" ] && python3 scripts/kapak/son.py "$ai" "public/kapak/$id$ek.webp" 0.45 $([ "$g" = genis ] && echo 84 || echo 86)
  done
done
echo KAPAK_AI_BITTI
