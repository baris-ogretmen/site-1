#!/bin/bash
# Kronoloji görsellerinin küçük resimlerini site-1'den kopyalar, sonra shot.js'i çalıştırır (6 Ara 2026).
# Kullanım: cd bu klasör && bash hazirla.sh
S=${1:-$(cd ../../.. && pwd)}
cp $S/gorseller/ben-ali-1-kapak.png k1.png; cp $S/ali8.jpg k2.png; cp $S/gorseller/ben-ali-3-kapak.jpg k3.jpg
for i in 4 5 6 7 8 9; do [ -f $S/gorseller/ben-ali-$i-kapak.png ] && cp $S/gorseller/ben-ali-$i-kapak.png k$i.png; done
node shot.js
