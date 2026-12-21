#!/usr/bin/env python3
"""KURAL (Barış, 21 Ara 2026): Siteye yüklenen her oyunda Çocuk Boyu ayarlı olmalı.
Kendi Çocuk Boyu'su (zirve_cocuk_boyu) OLMAYAN oyunlara <script id="bo-cocuk-boyu"> ekler.
Betik tahtada ya da Çocuk Boyu açıkken oyunu oyna.html üzerinden ekranın ALT bölümünde açar.
Kullanım: python3 _gelistirme/arac/cocuk_boyu.py oyun1.html klasor/oyun2.html ...
Hiçbir içerik silinmez; yalnız </body> önüne eklenir. Zaten varsa dokunmaz."""
import os, re, sys
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PARCA = open(os.path.join(KOK, '_gelistirme/arac/cocuk_boyu_parca.html'), encoding='utf-8').read().strip() + '\n'
for rel in sys.argv[1:]:
    yol = os.path.join(KOK, rel)
    with open(yol, encoding='utf-8', newline='') as f: t = f.read()
    if 'bo-cocuk-boyu' in t:
        print(' =', rel, '(zaten var)'); continue
    if 'zirve_cocuk_boyu' in t:
        print(' =', rel, '(kendi Çocuk Boyu ayarı var, eklenmedi)'); continue
    son = None
    for m in re.finditer(r'</body\s*>', t, re.I): son = m
    t2 = t[:son.start()] + PARCA + t[son.start():] if son else t + '\n' + PARCA
    with open(yol, 'w', encoding='utf-8', newline='') as f: f.write(t2)
    print(' +', rel)
