# PDF'e girecek resimleri küçültür (en fazla 1400 px, JPEG %82) — veliler telefonda kolay indirsin. Kullanım: python3 kucult.py <kök> <hedef_klasör> dosya1 dosya2 ...
import sys, os
from PIL import Image
kok, hedef = sys.argv[1], sys.argv[2]; os.makedirs(hedef, exist_ok=True)
for rel in sys.argv[3:]:
    out = os.path.join(hedef, rel.replace('/', '__') + '.jpg')
    if os.path.exists(out): continue
    try:
        im = Image.open(os.path.join(kok, rel)).convert('RGB')
        if im.width > 1400: im = im.resize((1400, round(im.height * 1400 / im.width)), Image.LANCZOS)
        im.save(out, 'JPEG', quality=82, optimize=True, progressive=True)
    except Exception as e: print('atlandı', rel, e)
