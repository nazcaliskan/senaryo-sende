#!/usr/bin/env bash
# 2. tur karakter görüntüleri (uyluktan yukarı sinematik kadraj, yüksek çözünürlük, yeni renk yönetimi): kaldığı yerden
# sürer, her karakter bitince WebP'ye çevrilir (public/foto/kisi, kisi.json). Çizimler $FOTO/cizim2'ye.
#   FOTO=<ara klasör> nohup scripts/foto/kisi-hepsi2.sh [kimlik önekleri...] > $FOTO/hepsi2.log 2>&1 &
# $FOTO/DUR2 dosyası varsa sıradaki karaktere geçmeden durur.
set -uo pipefail
cd "$(dirname "$0")/../.."
FOTO=${FOTO:-/tmp/foto}; BLENDER=${BLENDER:-blender}; ORNEK=${ORNEK:-32}
export FOTO_BAS_ORNEK=${FOTO_BAS_ORNEK:-32}
mkdir -p "$FOTO/hdri" "$FOTO/cizim2" "$FOTO/log2" "$FOTO/islendi2"
export FOTO_HDRI=${FOTO_HDRI:-$FOTO/hdri/studio_small_09_2k.hdr}
[ -s "$FOTO_HDRI" ] || curl -sSfo "$FOTO_HDRI" https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_09_2k.hdr
[ -s "$FOTO/liste.json" ] || node scripts/foto/kisi-hazirla.mjs "$FOTO"
for kim in $(node -e "const l=require('$FOTO/liste.json');const a=process.argv.slice(1);const s=[];for(const p of (a.length?a:['']))for(const k of l)if(k.startsWith(p)&&!s.includes(k))s.push(k);console.log(s.join(' '))" "$@"); do
  [ -e "$FOTO/DUR2" ] && { echo "DUR2: durduruldu"; exit 0; }
  d="$FOTO/cizim2/$kim"
  if [[ $kim == oyuncu.* ]]; then ifd=notr,gulumse,endiseli; son=maske.png; else ifd=; son=sicak/govdeB.png; fi
  if [ ! -s "$d/$son" ]; then
    t=$(date +%s)
    timeout 5400 "$BLENDER" -b --factory-startup -P scripts/foto/kisi.py -- "$FOTO/tarif/$kim.json" "$FOTO/cizim2" 1 "$ORNEK" "$ifd" > "$FOTO/log2/$kim.log" 2>&1 || { echo "HATA $kim"; tail -3 "$FOTO/log2/$kim.log"; continue; }
    echo "$kim $(( $(date +%s) - t )) sn $(date +%H:%M)"
  fi
  if [ ! -e "$FOTO/islendi2/$kim" ] || [ "$d/$son" -nt "$FOTO/islendi2/$kim" ]; then
    python3 scripts/foto/kisi-son.py "$FOTO/cizim2" public/foto/kisi "$kim" > "$FOTO/log2/son_$kim.log" 2>&1 && touch "$FOTO/islendi2/$kim" || echo "HATA son $kim"
  fi
done
echo KISI2_BITTI
