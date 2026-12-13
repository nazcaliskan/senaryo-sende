#!/usr/bin/env bash
# Fotogerçekçi görüntülerin tamamı, tek komut, yeniden başlatılabilir (bitmiş olanlar atlanır):
#   FOTO=<ara klasör> nohup scripts/foto/hepsi.sh > <ara klasör>/hepsi.log 2>&1 &
# Sıra: Gündelik Hayat hikâyelerinin karakterleri ve oyuncu avatarları, sonra plakalar, sonra diğer karakterler.
set -uo pipefail
cd "$(dirname "$0")/../.."
export FOTO=${FOTO:-/tmp/foto}
scripts/foto/kisi-hepsi.sh kurye. maslak. donusum. ailegrubu. evarkadasi. ilkmaas. oda214. oyuncu.
scripts/foto/plaka-hepsi.sh
scripts/foto/kisi-hepsi.sh
echo HEPSI_BITTI
