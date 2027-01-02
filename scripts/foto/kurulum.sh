#!/usr/bin/env bash
# Fotogerçekçi karakter hattını sıfırdan kurar (kapsayıcı yenilenince tek komut). Ücretsiz araç ve varlıklar:
#   Blender 4.5 LTS (GPL, blender.org), Poly Haven studio_small_09 HDRI (CC0), Rocketbox avatarları (repo, MIT),
#   Realistic Vision V5.1 noVAE (CreativeML OpenRAIL-M) + LCM-LoRA SD1.5 (openrail++) + sd-vae-ft-mse (MIT), Hugging Face.
#   ARAC=<araç klasörü> FOTO=<ara klasör> scripts/foto/kurulum.sh
# Yapılanlar (her adım zaten yapılmışsa atlanır):
#   1) Blender  -> $ARAC/blender/blender          2) npm ci (repo)
#   3) yapay zekâ venv'i (CPU torch, diffusers...) -> $ARAC/ai    4) modeller -> $ARAC/modeller/{rv51,vae,lcm}
#   5) HDRI -> $FOTO/hdri/studio_small_09_2k.hdr   6) tarifler ve düz GLB'ler -> $FOTO/{tarif,glb,liste.json}
# Sonra kuyruk: ARAC=... FOTO=... scripts/foto/kuyruk.sh <liste dosyaları...> (bkz. kuyruk.sh)
set -euo pipefail
cd "$(dirname "$0")/../.."
: "${ARAC:?}" "${FOTO:?}"
BLV=${BLENDER_SURUM:-4.5.9}
mkdir -p "$ARAC" "$FOTO/hdri"
if [ ! -x "$ARAC/blender/blender" ]; then
  echo "[kurulum] Blender $BLV"
  curl -sSfL "https://download.blender.org/release/Blender4.5/blender-$BLV-linux-x64.tar.xz" -o "$ARAC/blender.tar.xz"
  tar -xJf "$ARAC/blender.tar.xz" -C "$ARAC" && rm -f "$ARAC/blender.tar.xz"
  mv "$ARAC/blender-$BLV-linux-x64" "$ARAC/blender"
  # Blender'ın paylaşılan kitaplıkları (başsız çizim için)
  command -v apt-get >/dev/null && { apt-get install -y -qq libxrender1 libxi6 libxkbcommon0 libsm6 libgl1 libxxf86vm1 libxfixes3 >/dev/null 2>&1 || true; }
fi
"$ARAC/blender/blender" -b --version | head -1
[ -d node_modules ] || { echo "[kurulum] npm ci"; npm ci --no-audit --no-fund >/dev/null; }
if [ ! -x "$ARAC/ai/bin/python" ]; then
  echo "[kurulum] yapay zekâ venv"
  python3 -m venv "$ARAC/ai"
  "$ARAC/ai/bin/pip" install -q --index-url https://download.pytorch.org/whl/cpu torch
  "$ARAC/ai/bin/pip" install -q diffusers transformers peft accelerate safetensors opencv-python-headless numpy pillow huggingface_hub
fi
if [ ! -e "$ARAC/modeller/.tamam" ]; then
  echo "[kurulum] modeller (~4,3 GB)"
  "$ARAC/ai/bin/python" - "$ARAC/modeller" <<'PY'
import sys, os
from huggingface_hub import snapshot_download
M = sys.argv[1]
snapshot_download('SG161222/Realistic_Vision_V5.1_noVAE', local_dir=os.path.join(M, 'rv51'),
                  allow_patterns=['model_index.json', 'scheduler/*', 'text_encoder/*', 'tokenizer/*', 'unet/*', 'vae/*'],
                  ignore_patterns=['*.bin', '*fp16*', '*.ckpt'] )
snapshot_download('stabilityai/sd-vae-ft-mse', local_dir=os.path.join(M, 'vae'), allow_patterns=['config.json', '*.safetensors'])
snapshot_download('latent-consistency/lcm-lora-sdv1-5', local_dir=os.path.join(M, 'lcm'), allow_patterns=['*.safetensors', '*.json'])
open(os.path.join(M, '.tamam'), 'w').close()
PY
fi
H="$FOTO/hdri/studio_small_09_2k.hdr"
[ -s "$H" ] || curl -sSfo "$H" https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/studio_small_09_2k.hdr
[ -d "$FOTO/maske" ] || { echo "[kurulum] saç maskeleri"; python3 scripts/foto/maske-bas-duzelt.py public/insan "$FOTO/maske_bas" >/dev/null
  TABAN="$FOTO/maske_bas" python3 scripts/foto/sac_maske.py public/insan "$FOTO/maske" >/dev/null
  python3 scripts/foto/kiyafet_maske_k22.py public/insan "$FOTO/maske" >/dev/null; }
[ -s "$FOTO/liste.json" ] || { echo "[kurulum] tarifler"; node scripts/foto/kisi-hazirla.mjs "$FOTO" >/dev/null; }
echo "[kurulum] tamam: BLENDER=$ARAC/blender/blender AI_VENV=$ARAC/ai AI_MODEL=$ARAC/modeller FOTO=$FOTO"
