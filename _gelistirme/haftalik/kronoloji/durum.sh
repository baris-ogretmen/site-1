#!/bin/bash
# WhatsApp durum görselleri (1 Ocak 2027 tasarımı). Önce durum-veri.js güncellenir, eski PNG'ler -eski-N.png olarak saklanır, sonra: bash durum.sh [çıktı klasörü]
cd "$(dirname "$0")" && NODE_PATH=${NODE_PATH:-$(npm root -g)} node durum.js "$@"
