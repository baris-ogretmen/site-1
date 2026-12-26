#!/bin/sh
D=/home/claude/site-1/_gelistirme/cize-cize/dersler;cd /home/claude/arac;rm -f /tmp/r-*.txt
ls -S $D/*.js | xargs -P6 -I{} sh -c 'node dene.js --cikti=/tmp/oz '"$1"' {} > /tmp/r-$(basename {} .js).txt 2>&1'
cat /tmp/r-*.txt | grep -A4 '⚠️\|❌\|KOD HATASI\|TİPİNDE' | grep -v '^✅\|^--' ; cat /tmp/r-*.txt | grep -c '^✅\|^⚠️\|^❌'
