# Ben Ali 8 görselleri (kodla çizim). İnsan/peygamber/sahabe/melek figürü YOK; yazı ve put YOK; kubbe/minare YOK (ilk mescid sadeydi).
# Kullanım: python3 ciz.py <site-1 klasörü>
import random, math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'benali4'))
import ciz as C
from PIL import Image, ImageDraw, ImageFont
W, H = C.W, C.H
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
def fin(im, n): C.grain(im.convert('RGB')).save(os.path.join(OUT, n), quality=88)

def sky_day(seed):
    im = C.grad(W, H, [(0, (120, 182, 230)), (.5, (200, 226, 240)), (.62, (250, 236, 206)), (1, (232, 206, 156))]).convert('RGBA')
    return im

def flags(d, x1, x2, y, seed):
    # damlar arasında renkli kumaş şeritler (sevinç süsü)
    r = random.Random(seed); pts = []
    for i in range(21):
        t = i / 20; pts.append((x1 + (x2 - x1) * t, y + 40 * math.sin(math.pi * t)))
    d.line(pts, fill=(120, 90, 60), width=3)
    for i in range(1, 20, 2):
        x, yy = pts[i]; c = r.choice([(234, 88, 12), (37, 99, 235), (22, 163, 74), (250, 204, 21), (219, 39, 119)])
        d.polygon([(x - 13, yy), (x + 13, yy), (x, yy + 34)], fill=c)

def kerpic(d, x, y, w=70, h=34, c=(178, 128, 84)):
    d.rectangle([x, y, x + w, y + h], fill=c); d.line([(x, y + h), (x + w, y + h)], fill=tuple(int(v * .8) for v in c), width=3)
    d.line([(x + w, y), (x + w, y + h)], fill=tuple(int(v * .8) for v in c), width=3)

def sandal(d, x, y, s, c):
    dk = tuple(int(v * .75) for v in c)
    d.rounded_rectangle([x, y, x + 46 * s, y + 104 * s], int(22 * s), fill=c)
    d.line([(x + 6 * s, y + 34 * s), (x + 40 * s, y + 34 * s)], fill=dk, width=int(9 * s))
    d.line([(x + 23 * s, y + 10 * s), (x + 23 * s, y + 34 * s)], fill=dk, width=int(6 * s))

def kase(d, x, y, s, c):
    d.chord([x - 50 * s, y - 40 * s, x + 50 * s, y + 40 * s], 0, 180, fill=c)
    d.ellipse([x - 50 * s, y - 10 * s, x + 50 * s, y + 10 * s], fill=(236, 240, 250)); d.ellipse([x - 42 * s, y - 6 * s, x + 42 * s, y + 6 * s], fill=(160, 196, 226))

def hurma_tabak(d, x, y, s=1.0, n=7, seed=1):
    r = random.Random(seed)
    d.ellipse([x - 90 * s, y - 26 * s, x + 90 * s, y + 26 * s], fill=(196, 150, 96)); d.ellipse([x - 78 * s, y - 20 * s, x + 78 * s, y + 16 * s], fill=(222, 184, 128))
    for k in range(n):
        hx = x + r.randint(-56, 56) * s; hy = y - 6 * s + r.randint(-8, 4) * s
        d.ellipse([hx - 16 * s, hy - 10 * s, hx + 16 * s, hy + 10 * s], fill=(110, 52, 30)); d.ellipse([hx - 8 * s, hy - 8 * s, hx + 2 * s, hy - 2 * s], fill=(150, 80, 50))

def testi(d, x, y, s=1.0, c=(196, 112, 70)):
    d.ellipse([x - 50 * s, y - 60 * s, x + 50 * s, y + 50 * s], fill=c)
    d.rectangle([x - 18 * s, y - 100 * s, x + 18 * s, y - 50 * s], fill=c); d.ellipse([x - 26 * s, y - 112 * s, x + 26 * s, y - 92 * s], fill=tuple(int(v * .8) for v in c))
    d.arc([x + 20 * s, y - 96 * s, x + 70 * s, y - 20 * s], 270, 90, fill=tuple(int(v * .8) for v in c), width=int(10 * s))
    d.line([(x - 40 * s, y - 10 * s), (x + 40 * s, y - 10 * s)], fill=(240, 220, 180), width=int(5 * s))

def mescid(d, x, y, w, h, gece=False):
    # sade ilk mescid: kerpiç duvar, hurma gövdesi direkler, hurma dalı örtülü düz dam
    wall = (150, 110, 84) if gece else (206, 160, 112); dk = tuple(int(v * .8) for v in wall)
    d.rectangle([x, y - h, x + w, y], fill=wall)
    for yy in range(int(y - h) + 20, int(y), 26):
        off = 0 if ((yy // 26) % 2) else 30
        for xx in range(int(x) + off, int(x + w), 60): d.line([(xx, yy), (xx, yy + 26)], fill=dk, width=2)
        d.line([(x, yy), (x + w, yy)], fill=dk, width=2)
    d.rectangle([x - 14, y - h - 22, x + w + 14, y - h], fill=(116, 140, 72) if not gece else (70, 84, 54))
    for xx in range(int(x - 10), int(x + w + 10), 16): d.line([(xx, y - h - 22), (xx + 10, y - h - 34)], fill=(96, 124, 60) if not gece else (60, 72, 46), width=5)
    d.rounded_rectangle([x + w / 2 - 34, y - 110, x + w / 2 + 34, y], 30, fill=(96, 62, 40) if not gece else (255, 214, 140))

# 44 — Medine'ye giriş: hurma ağaçları, düz damlı evler, damlar arasında renkli süsler
def s44():
    im = sky_day(44); im = C.glow(im, (700, 230), 120, (255, 246, 214), 200); d = ImageDraw.Draw(im)
    d.ellipse([650, 180, 750, 280], fill=(255, 249, 222))
    C.ridge(d, 640, 24, (200, 170, 140), 44); C.ridge(d, 720, 16, (150, 176, 104), 45)
    C.houses(d, 830, 2, 44)
    d.rectangle([0, 1000, W, H], fill=(224, 194, 144)); d.polygon([(400, 1000), (496, 1000), (720, H), (180, H)], fill=(242, 218, 174))
    for x, y, h, sd in ((70, 1080, 360, 5), (200, 1010, 260, 6), (700, 1010, 270, 7), (830, 1090, 370, 8)): C.palm(d, x, y, h, sd)
    C.birds(d, 6, 44)
    fin(im, 'ali44.jpg')

# 45 — Mescid yapılıyor: kerpiç yığınları, kalıp, hurma gövdesi direkler, yarım duvar
def s45():
    im = sky_day(45); d = ImageDraw.Draw(im)
    C.ridge(d, 700, 18, (196, 168, 132), 46)
    d.rectangle([0, 900, W, H], fill=(214, 182, 132))
    # yarım duvar
    for row in range(5):
        y = 860 - row * 36; n = 11 - row * 2 if row > 1 else 11
        for k in range(n):
            kerpic(d, 60 + k * 72 + (36 if row % 2 else 0), y)
    # hurma gövdesi direkler + dallardan dam başlangıcı
    for x in (150, 448, 746):
        d.rectangle([x - 18, 520, x + 18, 900], fill=(122, 86, 54))
        for yy in range(530, 900, 28): d.line([(x - 18, yy), (x + 18, yy + 10)], fill=(98, 68, 42), width=4)
    d.rectangle([110, 506, 490, 524], fill=(110, 78, 50))
    for xx in range(116, 490, 18): d.line([(xx, 506), (xx + 14, 486)], fill=(90, 130, 66), width=6)
    # kerpiç yığını ve tahta kalıp, su kovası
    for row in range(4):
        for k in range(4 - row): kerpic(d, 520 + k * 74 + row * 36, 1150 - row * 36, c=(186, 134, 88))
    d.rectangle([140, 1120, 330, 1200], outline=(120, 80, 46), width=12); d.rectangle([150, 1130, 320, 1190], fill=(150, 116, 82))
    d.line([(235, 1120), (235, 1200)], fill=(120, 80, 46), width=10)
    d.polygon([(370, 1120), (470, 1120), (450, 1200), (390, 1200)], fill=(176, 136, 70))
    for yy in range(1132, 1200, 16): d.line([(376, yy), (464, yy)], fill=(146, 106, 50), width=4)
    d.arc([380, 1080, 460, 1150], 180, 360, fill=(146, 106, 50), width=7)
    C.birds(d, 4, 45)
    fin(im, 'ali45.jpg')

# 46 — Medine sokağı: açık kapı, kapının önünde su testisi ve hurma tabağı
def s46():
    im = Image.new('RGBA', (W, H), (232, 210, 170, 255)); d = ImageDraw.Draw(im); r = random.Random(46)
    for y in range(0, 1000, 64):
        off = 0 if (y // 64) % 2 else 60
        for x in range(-off, W, 120):
            c = 226 + r.randint(-10, 10); d.rounded_rectangle([x + 3, y + 3, x + 117, y + 61], 8, fill=(c, int(c * .9), int(c * .72)))
    im = C.glow(im, (800, 140), 400, (255, 246, 210), 160); d = ImageDraw.Draw(im)
    d.rectangle([250, 360, 650, 1000], fill=(150, 108, 70))
    d.rectangle([280, 390, 620, 1000], fill=(255, 226, 160)); im = C.glow(im, (450, 700), 200, (255, 230, 160), 160); d = ImageDraw.Draw(im)
    # açık kanatlar
    d.polygon([(280, 390), (200, 420), (200, 1010), (280, 1000)], fill=(70, 110, 150)); d.polygon([(620, 390), (700, 420), (700, 1010), (620, 1000)], fill=(70, 110, 150))
    for x0, x1 in ((200, 280), (620, 700)):
        for t in (.3, .7): d.line([(x0, 420 + 590 * t), (x1, 410 + 590 * t)], fill=(206, 160, 84), width=8)
    # içeride bir minder ve yastık
    d.rounded_rectangle([330, 860, 570, 930], 20, fill=(180, 60, 60)); d.rounded_rectangle([350, 820, 440, 870], 18, fill=(236, 190, 90))
    d.rectangle([0, 1000, W, H], fill=(206, 172, 126)); d.rounded_rectangle([200, 985, 700, 1050], 12, fill=(190, 152, 108))
    testi(d, 170, 1190, 1.0); hurma_tabak(d, 520, 1170, 1.15, 9, 46)
    for x in (60, 830):
        d.polygon([(x - 50, 900), (x + 50, 900), (x + 38, 1020), (x - 38, 1020)], fill=(190, 104, 66))
        for k in range(14):
            a = r.uniform(math.pi, 2 * math.pi); L = r.randint(50, 130); ex, ey = x + L * .7 * math.cos(a), 900 + L * math.sin(a)
            d.line([(x, 900), (ex, ey)], fill=(80, 136, 74), width=6); d.ellipse([ex - 12, ey - 12, ex + 12, ey + 12], fill=r.choice([(236, 110, 120), (250, 200, 90), (250, 240, 236)]))
    fin(im, 'ali46.jpg')

# 47 — Avlu kapısının önünde çift çift sandaletler; içeride yan yana iki kâse
def s47():
    im = C.grad(W, H, [(0, (250, 230, 196)), (.6, (236, 206, 160)), (1, (214, 176, 126))]).convert('RGBA'); d = ImageDraw.Draw(im)
    d.rectangle([0, 0, W, 640], fill=(226, 198, 156))
    for x in range(0, W, 112): d.line([(x, 0), (x, 640)], fill=(210, 180, 138), width=3)
    d.rectangle([0, 620, W, 660], fill=(180, 140, 96))
    # hasır
    d.rounded_rectangle([90, 700, 806, 1000], 30, fill=(214, 184, 120))
    for y in range(716, 1000, 22): d.line([(100, y), (796, y)], fill=(190, 160, 100), width=4)
    for x, c in ((250, (60, 120, 170)), (360, (60, 120, 170)), (540, (200, 120, 60)), (650, (200, 120, 60))): kase(d, x, 850, .95, c)
    im = C.glow(im, (448, 400), 260, (255, 240, 200), 120); d = ImageDraw.Draw(im)
    pal = [(150, 96, 56), (120, 78, 48), (172, 120, 70), (110, 90, 70), (160, 110, 80), (130, 100, 60)]
    for i, x in enumerate(range(70, 830, 132)):
        c = pal[i % len(pal)]; sandal(d, x, 1080, 1.0, c); sandal(d, x + 54, 1090, 1.0, c)
    fin(im, 'ali47.jpg')

# 48 — Çarşı tezgâhı: peynir kalıpları, yağ testisi, kumaş topları, terazi
def s48():
    im = sky_day(48); d = ImageDraw.Draw(im)
    C.houses(d, 700, 1, 48)
    for x, c in ((0, (200, 70, 60)), (300, (60, 120, 170)), (600, (230, 170, 60))):
        d.polygon([(x, 520), (x + 296, 520), (x + 316, 640), (x - 20, 640)], fill=c)
        for k in range(0, 296, 74): d.polygon([(x + k, 640), (x + k + 74, 640), (x + k + 37, 680)], fill=c)
    d.rectangle([0, 860, W, H], fill=(214, 182, 132))
    for x, y in ((30, 900), (870, 900)): C.palm(d, x, y, 300, x)
    d.rectangle([40, 900, 856, 960], fill=(150, 104, 62)); d.rectangle([60, 960, 836, 1180], fill=(122, 84, 50))
    for x in (60, 820): d.rectangle([x, 960, x + 16, 1240], fill=(96, 64, 38))
    # peynir kalıpları
    for i, x in enumerate((110, 190, 150)):
        y = 880 if i < 2 else 830; d.ellipse([x - 44, y - 24, x + 44, y + 24], fill=(250, 240, 210)); d.rectangle([x - 44, y - 40, x + 44, y], fill=(250, 240, 210)); d.ellipse([x - 44, y - 58, x + 44, y - 22], fill=(255, 248, 226))
    testi(d, 320, 880, .8, (200, 150, 70))
    # terazi
    d.line([(470, 780), (470, 900)], fill=(120, 100, 70), width=8); d.line([(400, 780), (540, 780)], fill=(120, 100, 70), width=6)
    for x in (400, 540):
        d.line([(x, 780), (x - 30, 840)], fill=(150, 130, 90), width=3); d.line([(x, 780), (x + 30, 840)], fill=(150, 130, 90), width=3)
        d.chord([x - 40, 820, x + 40, 870], 0, 180, fill=(196, 160, 90))
    # kumaş topları
    for x, c in ((640, (219, 39, 119)), (720, (37, 99, 235)), (800, (22, 163, 74))):
        d.rounded_rectangle([x - 34, 760, x + 34, 900], 14, fill=c); d.ellipse([x - 34, 744, x + 34, 776], fill=tuple(min(255, v + 50) for v in c))
    fin(im, 'ali48.jpg')

# 49 — Akşam Medine: sade mescid, ışıklı pencereler, hurma ağaçları, hilal
def s49():
    im = C.grad(W, H, [(0, (40, 46, 100)), (.45, (120, 96, 150)), (.68, (236, 170, 130)), (1, (196, 150, 120))]).convert('RGBA'); d = ImageDraw.Draw(im)
    r = random.Random(49)
    for _ in range(70):
        x, y = r.randint(0, W), r.randint(0, 420); s = r.choice([1, 2, 2, 3]); d.ellipse([x, y, x + s, y + s], fill=(255, 252, 236))
    d.ellipse([620, 150, 720, 250], fill=(255, 246, 214)); d.ellipse([648, 136, 748, 236], fill=(52, 56, 108))
    C.ridge(d, 760, 18, (120, 92, 120), 49)
    C.houses(d, 900, 3, 49, wall=(190, 160, 150), shade=(160, 130, 128), win=(255, 214, 140))
    d.rectangle([180, 960, 720, 1010], fill=(170, 136, 112))
    mescid(d, 250, 960, 400, 200, gece=True)
    for x in (262, 360, 540, 638): d.rectangle([x - 10, 760, x + 10, 960], fill=(92, 64, 44))
    for x, y in ((330, 880), (566, 880)):
        im = C.glow(im, (x, y), 40, (255, 210, 130), 220); d = ImageDraw.Draw(im); d.rounded_rectangle([x - 14, y - 22, x + 14, y + 22], 8, fill=(255, 222, 150))
    d.rectangle([0, 1180, W, H], fill=(150, 116, 96))
    for x, y, h, sd in ((80, 1220, 330, 1), (820, 1230, 340, 2)): C.palm(d, x, y, h, sd)
    fin(im, 'ali49.jpg')

def kapak(path):
    w, h = 1080, 1350
    src = Image.open(os.path.join(OUT, 'ali46.jpg')).convert('RGB')
    sc = max(w / src.width, h / src.height); src = src.resize((int(src.width * sc), int(src.height * sc)), Image.LANCZOS)
    x0 = (src.width - w) // 2; y0 = (src.height - h) // 2 + 20; im = src.crop((x0, y0, x0 + w, y0 + h)).convert('RGBA')
    ov = Image.new('RGBA', (w, h), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    for y in range(560): od.line([(0, y), (w, y)], fill=(20, 22, 60, int(200 * (1 - y / 560) ** 1.3)))
    for y in range(1100, h): od.line([(0, y), (w, y)], fill=(20, 22, 60, int(210 * ((y - 1100) / (h - 1100)) ** 1.2)))
    im = Image.alpha_composite(im, ov); d = ImageDraw.Draw(im)
    F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    ST = (30, 27, 75)
    def yaz(t, y, size, fill, stroke=ST, sw=8):
        f = ImageFont.truetype(F, size); bw = d.textlength(t, font=f)
        d.text(((w - bw) / 2 + 4, y + 5), t, font=f, fill=(0, 0, 0, 110), stroke_width=sw, stroke_fill=(0, 0, 0, 80))
        d.text(((w - bw) / 2, y), t, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke)
    yaz('BEN ALİ', 70, 170, (255, 248, 230))
    f = ImageFont.truetype(F, 40); t = '8. KİTAP'; bw = d.textlength(t, font=f)
    d.rounded_rectangle([(w - bw) / 2 - 28, 272, (w + bw) / 2 + 28, 334], radius=31, fill=(199, 210, 254), outline=ST, width=4)
    d.text(((w - bw) / 2, 280), t, font=f, fill=ST)
    yaz('KARDEŞLER ŞEHRİ', 360, 84, (224, 231, 255))
    f = ImageFont.truetype(F, 34); t = 'Nebevi Eğitim Modeline Uygun · Barış İlkan'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1218), t, font=f, fill=(255, 248, 230), stroke_width=4, stroke_fill=ST)
    f = ImageFont.truetype(F, 30); t = 'baris-ogretmen.github.io/site-1'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1275), t, font=f, fill=(199, 210, 254), stroke_width=3, stroke_fill=ST)
    im.convert('RGB').save(path, optimize=True)

if __name__ == '__main__':
    for fn in (s44, s45, s46, s47, s48, s49): fn()
    kapak(os.path.join(OUT, 'gorseller', 'ben-ali-8-kapak.png'))
