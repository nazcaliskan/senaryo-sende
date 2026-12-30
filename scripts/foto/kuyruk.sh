#!/usr/bin/env bash
# Yeniden çizim kuyruğu (kopuk çalışır, kapsayıcı yenilenene dek kendini sürdürür; bitenler işaretlerle atlanır).
#   ARAC=<araç klasörü> FOTO=<ara klasör> setsid nohup scripts/foto/kuyruk.sh <parça listesi dosyaları...> \
#     > $FOTO/kuyruk.log 2>&1 < /dev/null &
# Her parça dosyası boşlukla ayrılmış kimlikler içerir; parça scripts/foto/tur6-poz.sh ile çizilir (gövde + baş kareleri,
# 3. tur yüz geçişi, WebP public/foto/kisi'ye). Parça bitince günlüğe "PARCA_BITTI <dosya>" yazılır ve
# $FOTO/kuyruk/<dosya adı>.bitti oluşur. $FOTO/kuyruk/DUR dosyası kuyruğu bir sonraki adımda durdurur.
set -uo pipefail
cd "$(dirname "$0")/../.."
: "${ARAC:?}" "${FOTO:?}"
export FOTO BLENDER=$ARAC/blender/blender AI_VENV=$ARAC/ai AI_MODEL=$ARAC/modeller TUR6_AI4=0 SON_Q=${SON_Q:-84}
# AMX/bfloat16'sız işlemcide bfloat16 öykünmesi çok yavaş (~6 kat): float32
grep -q 'amx_bf16\|avx512_bf16' /proc/cpuinfo || export AI_FP32=${AI_FP32:-1}
Q=$FOTO/kuyruk; mkdir -p "$Q"
for parca in "$@"; do
  ad=$(basename "$parca")
  [ -e "$Q/$ad.bitti" ] && continue
  for deneme in 1 2 3 4 5 6; do
    [ -e "$Q/DUR" ] && { echo "DUR"; exit 0; }
    echo "PARCA $ad deneme $deneme $(date +%H:%M)"
    AI_SURE=200000 scripts/foto/tur6-poz.sh $(cat "$parca") > "$Q/$ad.log" 2>&1
    tail -3 "$Q/$ad.log"
    if tail -1 "$Q/$ad.log" | grep -q TUR6_BITTI; then touch "$Q/$ad.bitti"; echo "PARCA_BITTI $ad $(date +%H:%M)"; break; fi
  done
done
echo "KUYRUK_BITTI $(date +%H:%M)"
