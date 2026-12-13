#!/usr/bin/env bash
# Karakter görüntüleri: kaldığı yerden sürer (bitmiş karakterler ve bitmiş kareler atlanır), her karakter bitince
# WebP'ye çevrilir (public/foto/kisi, kisi.json). Sırayla tek Blender (CPU).
#   scripts/foto/kisi-hepsi.sh [kimlik önekleri...]      ör. kurye. oyuncu.   (önek yoksa hepsi)
# Ortam: FOTO (ara çıktı klasörü), BLENDER, ORNEK (gövde örnek sayısı, 96), FOTO_HDRI (stüdyo HDRI'sı; yoksa indirilir)
set -uo pipefail
cd "$(dirname "$0")/../.."
FOTO=${FOTO:-/tmp/foto}; BLENDER=${BLENDER:-blender}; ORNEK=${ORNEK:-96}
mkdir -p "$FOTO/hdri" "$FOTO/cizim" "$FOTO/log"
export FOTO_HDRI=${FOTO_HDRI:-$FOTO/hdri/studio_small_09_2k.hdr}
[ -s "$FOTO_HDRI" ] || curl -sSfo "$FOTO_HDRI" https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_09_2k.hdr
[ -s "$FOTO/liste.json" ] || node scripts/foto/kisi-hazirla.mjs "$FOTO"
for kim in $(node -e "const l=require('$FOTO/liste.json');const a=process.argv.slice(1);const s=[];for(const p of (a.length?a:['']))for(const k of l)if(k.startsWith(p)&&!s.includes(k))s.push(k);console.log(s.join(' '))" "$@"); do
  d="$FOTO/cizim/$kim"
  # oyuncu avatarları yalnızca menüde (gülümser) ve karar anında (nötr / endişeli) görünür; tek duruş, boyama maskesi
  if [[ $kim == oyuncu.* ]]; then ifd=notr,gulumse,endiseli; son=maske.png; else ifd=; son=sicak/govdeB.png; fi
  if [ ! -s "$d/$son" ]; then
    t=$(date +%s)
    timeout 5400 "$BLENDER" -b --factory-startup -P scripts/foto/kisi.py -- "$FOTO/tarif/$kim.json" "$FOTO/cizim" 1 "$ORNEK" "$ifd" > "$FOTO/log/$kim.log" 2>&1 || { echo "HATA $kim"; tail -3 "$FOTO/log/$kim.log"; continue; }
    echo "$kim $(( $(date +%s) - t )) sn"
  fi
  # WebP (çizimden yeniyse yeniden)
  if [ ! -e "$FOTO/islendi/$kim" ] || [ "$d/$son" -nt "$FOTO/islendi/$kim" ]; then
    mkdir -p "$FOTO/islendi"
    python3 scripts/foto/kisi-son.py "$FOTO/cizim" public/foto/kisi "$kim" > "$FOTO/log/son_$kim.log" 2>&1 && touch "$FOTO/islendi/$kim" || echo "HATA son $kim"
  fi
done
