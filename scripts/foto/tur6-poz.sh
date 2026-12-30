#!/usr/bin/env bash
# 6. tur: yeni kol/el duruşları (insan_bl.py kollar_uygula, parmaklar; kisi.py CESIT_A/B) + 5. turun ifadeleri.
# tur5-ifade.sh gibi, ama karakter baştan (gövde A/B + baş kareleri) çizilir. Kaldığı yerden sürer:
#   (1) bütün kareler yeniden çizilir ve cizim2'deki karakterin yerine konur,
#   (2) 3. tur yüz geçişi (kisi-ai.py) yeniden, (3) 4. turu olanlarda 4. tur (kisi-ai4.py) yeniden, (4) WebP (kisi-son.py).
#   FOTO=<ara klasör> AI_VENV=<venv> AI_MODEL=<model> [AI_SURE=sn] scripts/foto/tur6-poz.sh <kimlik önekleri...>
# İşaretler: $FOTO/tur6/bas/<kimlik> (kareler yeni), $FOTO/tur6/sifir/<kimlik> (eski yapay zekâ işaretleri silindi).
# $FOTO/tur6/DUR dosyası güvenle durdurur.
set -uo pipefail
cd "$(dirname "$0")/../.."
: "${FOTO:?}" "${AI_VENV:?}" "${AI_MODEL:?}"
BLENDER=${BLENDER:-/usr/local/bin/blender}
T=$FOTO/tur6; mkdir -p "$T/bas" "$T/sifir" "$T/cizim" "$T/log"
export FOTO_HDRI=${FOTO_HDRI:-$FOTO/hdri/studio_small_09_2k.hdr}
KIMLER=$(node -e "const l=require('$FOTO/liste.json');const a=process.argv.slice(1);const s=[];for(const p of a)for(const k of l)if(k.startsWith(p)&&!s.includes(k))s.push(k);console.log(s.join(' '))" "$@")
BASLA=$(date +%s)
sure_doldu() { [ -e "$T/DUR" ] && return 0; [ $(( $(date +%s) - BASLA )) -gt "${AI_SURE:-1000000}" ]; }
# (1) baş kareleri
for kim in $KIMLER; do
  sure_doldu && { echo "AI_SURE doldu"; exit 0; }
  [ -e "$T/bas/$kim" ] && continue
  d=$FOTO/cizim2/$kim; [ -s "$FOTO/tarif/$kim.json" ] || continue   # ara klasör yeniyse cizim2 boş olabilir
  if [[ $kim == oyuncu.* ]]; then ifd=notr,gulumse,endiseli; son=maske.png; else ifd=; son=sicak/govdeB.png; fi
  t=$(date +%s); rm -rf "$T/cizim/$kim"
  FOTO_BAS_ORNEK=${FOTO_BAS_ORNEK:-32} timeout 7000 nice "$BLENDER" -b --factory-startup -P scripts/foto/kisi.py -- "$FOTO/tarif/$kim.json" "$T/cizim" 1 "${ORNEK:-32}" "$ifd" > "$T/log/$kim.log" 2>&1 || { echo "HATA $kim"; tail -3 "$T/log/$kim.log"; continue; }
  [ -s "$T/cizim/$kim/$son" ] || { echo "HATA eksik $kim"; continue; }
  rm -rf "$T/cizim/$kim/_exr"; rm -rf "$d.eski6"; mkdir -p "$FOTO/cizim2"; { [ ! -d "$d" ] || mv "$d" "$d.eski6"; } && mv "$T/cizim/$kim" "$d" && rm -rf "$d.eski6"
  touch "$T/bas/$kim"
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
  # TUR6_AI4=0: 4. tur geçişi atlanır (önce duruşlar hızla yayınlansın; 4. tur sonra ayrı kuyrukta)
  if [ "$(cat "$T/sifir/$kim")" = 4 ] && [ "${TUR6_AI4:-1}" != 0 ]; then AI4="$AI4 $kim"; else AI3="$AI3 $kim"; fi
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
[ "${TUR6_AI4:-1}" = 0 ] && for kim in $KIMLER; do [ -s "$FOTO/tur6/sifir/$kim" ] && [ "$(cat "$FOTO/tur6/sifir/$kim")" = 4 ] && echo "$kim" >> "$FOTO/tur6/ai4_bekleyen.txt"; done
for kim in $AI4; do [ -e "$FOTO/cizim_ai4/$kim/.son" ] || { echo "EKSIK $kim"; exit 0; }; done
echo TUR6_BITTI "$@"
