# Ben Ali 5 görselleri (kodla çizim; Nim kredisi 0). İnsan/peygamber/sahabe/melek figürü YOK; yazı ve put YOK.
# Kullanım: python3 ciz.py <site-1 klasörü>
import random, math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'benali4'))
import ciz as C
from PIL import Image, ImageDraw, ImageFont
W, H = C.W, C.H
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
R = random.Random(5)
def fin(im, n): C.grain(im.convert('RGB')).save(os.path.join(OUT, n), quality=88)

def stars(d, n, ymax, seed):
    r = random.Random(seed)
    for _ in range(n):
        x, y = r.randint(0, W), r.randint(0, ymax); s = r.choice([1, 1, 2, 3])
        d.ellipse([x, y, x + s, y + s], fill=(255, 255, 238))

def waves(d, y0, y1, col, seed):
    r = random.Random(seed)
    for y in range(y0, y1, 26):
        for _ in range(7):
            x = r.randint(-60, W); L = r.randint(60, 160)
            d.arc([x, y, x + L, y + 22], 200, 340, fill=col, width=3)

def ship(d, x, y, s=1.0, hull=(110, 70, 44), sail=(250, 240, 220)):
    d.polygon([(x - 150 * s, y), (x + 150 * s, y), (x + 110 * s, y + 55 * s), (x - 110 * s, y + 55 * s)], fill=hull)
    d.rectangle([x - 6 * s, y - 260 * s, x + 6 * s, y], fill=(90, 58, 36))
    d.polygon([(x + 10 * s, y - 250 * s), (x + 10 * s, y - 30 * s), (x + 140 * s, y - 40 * s)], fill=sail)
    d.polygon([(x - 10 * s, y - 230 * s), (x - 10 * s, y - 40 * s), (x - 120 * s, y - 50 * s)], fill=tuple(max(0, c - 18) for c in sail))
    d.polygon([(x + 6 * s, y - 280 * s), (x + 6 * s, y - 258 * s), (x + 40 * s, y - 269 * s)], fill=(200, 60, 50))

def acacia(d, x, y, s, seed):
    r = random.Random(seed)
    d.line([(x, y), (x - 10 * s, y - 120 * s), (x + 5 * s, y - 200 * s)], fill=(96, 66, 44), width=int(14 * s))
    d.line([(x - 6 * s, y - 120 * s), (x - 70 * s, y - 190 * s)], fill=(96, 66, 44), width=int(9 * s))
    for _ in range(14):
        cx = x + r.randint(-140, 110) * s; cy = y - (200 + r.randint(-25, 20)) * s; rw = r.randint(50, 90) * s
        d.ellipse([cx - rw, cy - rw * .35, cx + rw, cy + rw * .35], fill=(72 + r.randint(-10, 10), 128 + r.randint(-10, 10), 70))

# 26 — Gece Mekke: evlerin üstünde yıldızlar; tek pencerede kandil ışığı
def s26():
    sky = C.grad(W, H, [(0, (18, 26, 66)), (.55, (52, 52, 112)), (.8, (110, 84, 120)), (1, (70, 56, 80))])
    im = sky.convert('RGBA'); d = ImageDraw.Draw(im); stars(d, 260, 700, 26)
    im = C.glow(im, (230, 200), 60, (255, 245, 205), 140); d = ImageDraw.Draw(im)
    d.ellipse([200, 170, 260, 230], fill=(255, 248, 216))
    C.ridge(d, 700, 40, (40, 36, 70), 3)
    C.houses(d, 860, 5, 26, wall=(96, 86, 112), shade=(76, 68, 94), win=(46, 40, 62))
    im = C.glow(im, (600, 1010), 46, (255, 200, 110), 220); d = ImageDraw.Draw(im)
    d.rounded_rectangle([586, 990, 614, 1030], 6, fill=(255, 214, 130))
    fin(im, 'ali26.jpg')

# 27 — Veda sabahı: aralık ahşap kapı, eşikte bohça ve su tulumu, şafak
def s27():
    sky = C.grad(W, H, [(0, (120, 130, 180)), (.5, (250, 200, 150)), (1, (240, 212, 170))])
    im = C.glow(sky, (W // 2, 620), 160, (255, 240, 200), 200); d = ImageDraw.Draw(im)
    C.ridge(d, 700, 40, (190, 140, 120), 7); C.houses(d, 860, 2, 27)
    wall = Image.new('RGBA', (W, H), (168, 132, 98, 255)); wd = ImageDraw.Draw(wall)
    for y in range(0, H, 56):
        off = 0 if (y // 56) % 2 else 50
        for x in range(-off, W, 100):
            c = 156 + R.randint(-12, 12); wd.rounded_rectangle([x + 3, y + 3, x + 97, y + 53], 8, fill=(c, int(c * .8), int(c * .62), 255))
    m = Image.new('L', (W, H), 255); md = ImageDraw.Draw(m)
    md.rectangle([230, 380, 666, 1080], fill=0); md.ellipse([230, 160, 666, 600], fill=0)
    im = Image.composite(wall, im, m).convert('RGBA'); d = ImageDraw.Draw(im)
    # aralık kapı kanadı
    d.polygon([(230, 380), (330, 420), (330, 1060), (230, 1080)], fill=(120, 76, 44))
    for k in range(5): d.line([(240, 470 + k * 120), (322, 486 + k * 118)], fill=(96, 60, 34), width=6)
    d.rectangle([180, 1080, 716, 1130], fill=(150, 112, 80)); d.rectangle([0, 1130, W, H], fill=(196, 160, 120))
    # bohça
    d.ellipse([440, 990, 620, 1110], fill=(46, 112, 140)); d.polygon([(520, 990), (500, 950), (560, 960)], fill=(36, 96, 124))
    for k in range(4): d.ellipse([462 + k * 36, 1030, 480 + k * 36, 1048], fill=(240, 200, 90))
    # su tulumu
    d.ellipse([640, 1020, 760, 1120], fill=(140, 90, 56)); d.rectangle([688, 990, 712, 1030], fill=(120, 76, 46))
    fin(im, 'ali27.jpg')

# 28 — Şafakta deniz: yelkenli gemi ufka doğru
def s28():
    sky = C.grad(W, H, [(0, (90, 120, 180)), (.38, (250, 190, 150)), (.5, (255, 226, 180)), (.5001, (60, 120, 160)), (1, (20, 70, 110))])
    im = C.glow(sky, (W // 2 + 120, 620), 110, (255, 236, 190), 230); d = ImageDraw.Draw(im)
    d.ellipse([W // 2 + 70, 580, W // 2 + 170, 680], fill=(255, 238, 200))
    for y in range(642, 700, 10): d.line([(W // 2 + 40, y), (W // 2 + 200, y)], fill=(255, 220, 170), width=3)
    waves(d, 660, H, (150, 196, 220), 28)
    ship(d, 330, 930, 1.15); C.birds(d, 6, 28, col=(60, 60, 80))
    fin(im, 'ali28.jpg')

# 29 — Necâşî'nin sarayında salon: kemerler, kandiller, halı ve boş taht
def s29():
    im = C.grad(W, H, [(0, (70, 40, 40)), (.6, (150, 90, 60)), (1, (110, 60, 40))]).convert('RGBA'); d = ImageDraw.Draw(im)
    for i, x in enumerate([60, 330, 600]):
        d.rectangle([x, 300, x + 236, 1000], fill=(228, 200, 150))
        d.rectangle([x + 30, 420, x + 206, 1000], fill=(90, 120, 150)); d.ellipse([x + 30, 330, x + 206, 510], fill=(90, 120, 150))
        d.rectangle([x + 30, 700, x + 206, 1000], fill=(70, 130, 90))
    d.rectangle([0, 1000, W, H], fill=(140, 80, 50))
    # halı
    d.polygon([(300, 1280), (596, 1280), (540, 1000), (356, 1000)], fill=(170, 40, 50))
    for k in range(6): d.line([(330 + k * 6, 1260 - k * 45), (566 - k * 6, 1260 - k * 45)], fill=(230, 180, 80), width=4)
    # boş taht
    d.rounded_rectangle([370, 760, 526, 1000], 20, fill=(200, 150, 60)); d.rounded_rectangle([390, 800, 506, 920], 14, fill=(160, 40, 60))
    d.ellipse([420, 720, 476, 776], fill=(230, 190, 80)); d.rectangle([380, 900, 516, 940], fill=(220, 170, 70))
    for x in (150, 746):
        d.line([(x, 0), (x, 200)], fill=(90, 60, 40), width=3)
        im = C.glow(im, (x, 230), 50, (255, 210, 120), 220); d = ImageDraw.Draw(im)
        d.ellipse([x - 24, 206, x + 24, 252], fill=(230, 170, 60))
    fin(im, 'ali29.jpg')

# 30 — Habeşistan'ın yeşil tepeleri, nehir; önde geri verilen deri hediye denkleri
def s30():
    sky = C.grad(W, H, [(0, (120, 180, 230)), (.5, (220, 236, 240)), (1, (200, 220, 190))])
    im = C.glow(sky, (680, 260), 90, (255, 250, 220), 220); d = ImageDraw.Draw(im)
    C.ridge(d, 560, 50, (110, 150, 120), 11); C.ridge(d, 660, 40, (86, 140, 90), 12); C.ridge(d, 760, 30, (96, 160, 90), 13)
    d.polygon([(380, 760), (520, 760), (700, H), (160, H)], fill=(120, 180, 210))
    for y in range(780, H, 40): d.line([(380 - (y - 760) * .4 + 30, y), (520 + (y - 760) * .35 - 30, y)], fill=(170, 210, 230), width=2)
    acacia(d, 120, 900, 1.2, 1); acacia(d, 800, 860, 1.0, 2)
    for k, (x, y) in enumerate([(640, 1110), (760, 1130), (700, 1040)]):
        d.rounded_rectangle([x - 70, y - 50, x + 70, y + 50], 18, fill=(150, 96, 56)); d.line([(x - 70, y), (x + 70, y)], fill=(110, 66, 36), width=6)
        d.line([(x, y - 50), (x, y + 50)], fill=(110, 66, 36), width=6)
    C.birds(d, 5, 30)
    fin(im, 'ali30.jpg')

# 31 — Gece pencere önü: dengede duran bir terazi, dolunay
def s31():
    sky = C.grad(W, H, [(0, (24, 30, 74)), (.6, (64, 56, 116)), (1, (40, 34, 70))])
    im = sky.convert('RGBA'); d = ImageDraw.Draw(im); stars(d, 200, 700, 31)
    im = C.glow(im, (660, 240), 80, (255, 245, 200), 150); d = ImageDraw.Draw(im)
    d.ellipse([610, 190, 710, 290], fill=(255, 248, 215)); C.ridge(d, 760, 30, (34, 30, 58), 14)
    d.rectangle([0, 900, W, H], fill=(96, 66, 48))
    for y in range(900, H, 40): d.line([(0, y), (W, y)], fill=(82, 56, 42), width=2)
    gold = (220, 176, 80); dark = (170, 128, 50); cx = 420
    d.rectangle([cx - 70, 1100, cx + 70, 1130], fill=dark); d.rectangle([cx - 10, 640, cx + 10, 1100], fill=gold)
    d.ellipse([cx - 22, 618, cx + 22, 662], fill=gold); d.rectangle([cx - 230, 660, cx + 230, 676], fill=gold)
    for sx in (cx - 220, cx + 220):
        d.line([(sx, 676), (sx - 70, 860)], fill=gold, width=4); d.line([(sx, 676), (sx + 70, 860)], fill=gold, width=4)
        d.chord([sx - 90, 820, sx + 90, 900], 0, 180, fill=dark)
    # bir kefede hurma, ötekinde aynı sayıda hurma (eşit)
    for sx in (cx - 220, cx + 220):
        for k in range(3): d.ellipse([sx - 45 + k * 30, 836, sx - 21 + k * 30, 858], fill=(110, 50, 30))
    im = C.glow(im, (780, 985), 40, (255, 200, 110), 200); d = ImageDraw.Draw(im)
    d.ellipse([700, 1000, 820, 1050], fill=(150, 90, 50)); d.ellipse([772, 965, 788, 995], fill=(255, 220, 130))
    fin(im, 'ali31.jpg')

def kapak(path):
    w, h = 1080, 1350
    src = Image.open(os.path.join(OUT, 'ali28.jpg')).convert('RGB')
    sc = max(w / src.width, h / src.height); src = src.resize((int(src.width * sc), int(src.height * sc)), Image.LANCZOS)
    x0 = (src.width - w) // 2; im = src.crop((x0, 0, x0 + w, h)).convert('RGBA')
    ov = Image.new('RGBA', (w, h), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    for y in range(520): od.line([(0, y), (w, y)], fill=(20, 30, 70, int(160 * (1 - y / 520) ** 1.4)))
    for y in range(1100, h): od.line([(0, y), (w, y)], fill=(10, 30, 50, int(200 * ((y - 1100) / (h - 1100)) ** 1.2)))
    im = Image.alpha_composite(im, ov); d = ImageDraw.Draw(im)
    F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    def yaz(t, y, size, fill, stroke=(20, 40, 70), sw=8):
        f = ImageFont.truetype(F, size); bw = d.textlength(t, font=f)
        d.text(((w - bw) / 2 + 4, y + 5), t, font=f, fill=(0, 0, 0, 110), stroke_width=sw, stroke_fill=(0, 0, 0, 80))
        d.text(((w - bw) / 2, y), t, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke)
    yaz('BEN ALİ', 70, 170, (255, 248, 230))
    f = ImageFont.truetype(F, 40); t = '5. KİTAP'; bw = d.textlength(t, font=f)
    d.rounded_rectangle([(w - bw) / 2 - 28, 272, (w + bw) / 2 + 28, 334], radius=31, fill=(255, 205, 100), outline=(20, 40, 70), width=4)
    d.text(((w - bw) / 2, 280), t, font=f, fill=(20, 40, 70))
    yaz('ADİL KRALIN ÜLKESİ', 360, 70, (255, 205, 100))
    f = ImageFont.truetype(F, 34); t = 'Nebevi Eğitim Modeline Uygun · Barış İlkan'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1218), t, font=f, fill=(255, 248, 230), stroke_width=4, stroke_fill=(20, 40, 70))
    f = ImageFont.truetype(F, 30); t = 'baris-ogretmen.github.io/site-1'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1275), t, font=f, fill=(255, 215, 120), stroke_width=3, stroke_fill=(20, 40, 70))
    im.convert('RGB').save(path, optimize=True)

if __name__ == '__main__':
    for fn in (s26, s27, s28, s29, s30, s31): fn()
    kapak(os.path.join(OUT, 'gorseller', 'ben-ali-5-kapak.png'))
