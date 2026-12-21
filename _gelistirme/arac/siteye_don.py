#!/usr/bin/env python3
"""KURAL (Barış, 21 Ara 2026): Siteye yüklenen HER çalışmada siteye dönüş düğmesi (🏠 Site) olur.
Bu betik düğmesi olmayan .html dosyalarına <script id="bo-siteye-don"> ekler. İçerik silinmez, yalnız </body> önüne eklenir.
Düğme sitenin kendi çerçevesinde (iframe) açılınca görünmez; doğrudan açılınca sağ üstte durur, sürüklenebilir."""
import os, re, sys
KOK = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
PARCA = open(os.path.join(KOK, '_gelistirme/arac/siteye_don_parca.html'), encoding='utf-8').read()
HARIC_KLASOR = ('sayfa/', '_gelistirme/', '.github/', 'node_modules/')
HARIC_DOSYA = {'index.html', 'yonetici.html'}
eklenen = []
for kok, _, dosyalar in os.walk(KOK):
    for d in dosyalar:
        if not d.lower().endswith(('.html', '.htm')): continue
        yol = os.path.join(kok, d); rel = os.path.relpath(yol, KOK).replace(os.sep, '/')
        if rel.startswith(HARIC_KLASOR) or rel in HARIC_DOSYA or re.match(r'google[0-9a-f]+\.html$', rel): continue
        try:
            with open(yol, encoding='utf-8', newline='') as f: t = f.read()
        except Exception: continue
        if 'bo-siteye-don' in t or '<html' not in t.lower()[:5000] and '<body' not in t.lower(): continue
        son = None
        for m in re.finditer(r'</body\s*>', t, re.I): son = m
        t2 = t[:son.start()] + PARCA + t[son.start():] if son else t + '\n' + PARCA
        with open(yol, 'w', encoding='utf-8', newline='') as f: f.write(t2)
        eklenen.append(rel)
print(len(eklenen), 'dosyaya siteye dönüş düğmesi eklendi')
for r in eklenen: print(' +', r)
