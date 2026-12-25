#!/usr/bin/env bash
# 5. tur: belirgin yüz ifadeleri (kisi.py IFADE + yüz kemikleri KEMIK). Kaldığı yerden sürer:
#   (1) baş kareleri yeniden çizilir (FOTO_SADECE_BAS, gövde aynı kalır) ve cizim2'deki eski karelerin yerine konur,
#   (2) 3. tur yüz geçişi (kisi-ai.py) yeniden, (3) 4. turu olanlarda 4. tur (kisi-ai4.py) yeniden, (4) WebP (kisi-son.py).
#   FOTO=<ara klasör> AI_VENV=<venv> AI_MODEL=<model> [AI_SURE=sn] scripts/foto/tur5-ifade.sh <kimlik önekleri...>
# İşaretler: $FOTO/tur5/bas/<kimlik> (kareler yeni), $FOTO/tur5/sifir/<kimlik> (eski yapay zekâ işaretleri silindi).
# $FOTO/tur5/DUR dosyası güvenle durdurur.
set -uo pipefail
cd "$(dirname "$0")/../.."
: "${FOTO:?}" "${AI_VENV:?}" "${AI_MODEL:?}"
BLENDER=${BLENDER:-/usr/local/bin/blender}
T=$FOTO/tur5; mkdir -p "$T/bas" "$T/sifir" "$T/cizim" "$T/log"
export FOTO_HDRI=${FOTO_HDRI:-$FOTO/hdri/studio_small_09_2k.hdr}
KIMLER=$(node -e "const l=require('$FOTO/liste.json');const a=process.argv.slice(1);const s=[];for(const p of a)for(const k of l)if(k.startsWith(p)&&!s.includes(k))s.push(k);console.log(s.join(' '))" "$@")
BASLA=$(date +%s)
sure_doldu() { [ -e "$T/DUR" ] && return 0; [ $(( $(date +%s) - BASLA )) -gt "${AI_SURE:-1000000}" ]; }
# (1) baş kareleri
for kim in $KIMLER; do
  sure_doldu && { echo "AI_SURE doldu"; exit 0; }
  [ -e "$T/bas/$kim" ] && continue
  d=$FOTO/cizim2/$kim; [ -s "$d/bilgi.json" ] || continue
  if [[ $kim == oyuncu.* ]]; then ifd=notr,gulumse,endiseli; else ifd=; fi
  t=$(date +%s); rm -rf "$T/cizim/$kim"
  FOTO_SADECE_BAS=1 FOTO_BAS_ORNEK=${FOTO_BAS_ORNEK:-32} timeout 5400 nice "$BLENDER" -b --factory-startup -P scripts/foto/kisi.py -- "$FOTO/tarif/$kim.json" "$T/cizim" 1 32 "$ifd" > "$T/log/$kim.log" 2>&1 || { echo "HATA $kim"; tail -3 "$T/log/$kim.log"; continue; }
  for a in $(ls "$T/cizim/$kim"); do
    [ -d "$T/cizim/$kim/$a" ] || continue
    for f in "$T/cizim/$kim/$a"/*_[0kya].png; do cp "$f" "$d/$a/"; done
  done
  rm -rf "$T/cizim/$kim"; touch "$T/bas/$kim"
  echo "bas $kim $(( $(date +%s) - t )) sn $(date +%H:%M)"
done
# (2) eski yapay zekâ işaretleri (yalnızca başı yenilenenler; bir kez)
AI4=""; AI3=""
for kim in $KIMLER; do
  [ -e "$T/bas/$kim" ] || continue
  if [ ! -e "$T/sifir/$kim" ]; then
    rm -f "$FOTO/cizim_ai/$kim"/*/.tamam "$FOTO/cizim_ai/$kim/.son"
    if [ -d "$FOTO/cizim_ai4/$kim" ]; then rm -f "$FOTO/cizim_ai4/$kim"/*/.tamam "$FOTO/cizim_ai4/$kim/.son"; echo 4 > "$T/sifir/$kim"; else echo 3 > "$T/sifir/$kim"; fi
  fi
  if [ "$(cat "$T/sifir/$kim")" = 4 ]; then AI4="$AI4 $kim"; else AI3="$AI3 $kim"; fi
done
sure_doldu && { echo "AI_SURE doldu"; exit 0; }
F() { grep --line-buffered -v -i "warn\|loading\|deprecat"; }
KALAN=$(( ${AI_SURE:-1000000} - ( $(date +%s) - BASLA ) ))
# (3) 3. tur: 4. turu olmayanlar hemen WebP'ye; olanlar 4. tura
[ -n "$AI3" ] && AI_SURE=$KALAN AI_SON=public/foto/kisi "$AI_VENV/bin/python" -I scripts/foto/kisi-ai.py "$AI_MODEL" "$FOTO/cizim2" "$FOTO/cizim_ai" $AI3 2>&1 | F
sure_doldu && { echo "AI_SURE doldu"; exit 0; }
KALAN=$(( ${AI_SURE:-1000000} - ( $(date +%s) - BASLA ) ))
if [ -n "$AI4" ]; then
  AI_SURE=$KALAN "$AI_VENV/bin/python" -I scripts/foto/kisi-ai.py "$AI_MODEL" "$FOTO/cizim2" "$FOTO/cizim_ai" $AI4 2>&1 | F
  sure_doldu && { echo "AI_SURE doldu"; exit 0; }
  KALAN=$(( ${AI_SURE:-1000000} - ( $(date +%s) - BASLA ) ))
  AI_SURE=$KALAN AI_SON=public/foto/kisi "$AI_VENV/bin/python" -I scripts/foto/kisi-ai4.py "$AI_MODEL" "$FOTO/cizim2" "$FOTO/cizim_ai" "$FOTO/cizim_ai4" $AI4 2>&1 | F
fi
sure_doldu && { echo "AI_SURE doldu"; exit 0; }
# bitmeyen (ör. bellek yetmeyip öldürülen) varsa bitti denmez
for kim in $AI3; do [ -e "$FOTO/cizim_ai/$kim/.son" ] || { echo "EKSIK $kim"; exit 0; }; done
for kim in $AI4; do [ -e "$FOTO/cizim_ai4/$kim/.son" ] || { echo "EKSIK $kim"; exit 0; }; done
echo TUR5_BITTI "$@"
