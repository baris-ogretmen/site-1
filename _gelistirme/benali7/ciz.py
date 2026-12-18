# Ben Ali 7 görselleri (kodla çizim; Nim kredisi 0). İnsan/peygamber/sahabe/melek figürü YOK; yazı ve put YOK.
# Kullanım: python3 ciz.py <site-1 klasörü>
import random, math, os, sys
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'benali4'))
import ciz as C
from PIL import Image, ImageDraw, ImageFont
W, H = C.W, C.H
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
def fin(im, n): C.grain(im.convert('RGB')).save(os.path.join(OUT, n), quality=88)

def stars(d, n, ymax, seed):
    r = random.Random(seed)
    for _ in range(n):
        x, y = r.randint(0, W), r.randint(0, ymax); s = r.choice([1, 1, 2, 3])
        d.ellipse([x, y, x + s, y + s], fill=(255, 255, 238))

def pouch(d, x, y, s, col, rib):
    dark = tuple(int(c * .8) for c in col)
    d.polygon([(x - 34 * s, y - 92 * s), (x + 34 * s, y - 92 * s), (x + 14 * s, y - 56 * s), (x - 14 * s, y - 56 * s)], fill=dark)
    d.ellipse([x - 62 * s, y - 70 * s, x + 62 * s, y + 46 * s], fill=col)
    d.arc([x - 48 * s, y - 50 * s, x + 48 * s, y + 34 * s], 100, 200, fill=dark, width=int(6 * s))
    d.rounded_rectangle([x - 24 * s, y - 70 * s, x + 24 * s, y - 56 * s], int(6 * s), fill=rib)
    d.line([(x + 18 * s, y - 60 * s), (x + 40 * s, y - 26 * s)], fill=rib, width=int(8 * s))
    d.line([(x + 10 * s, y - 60 * s), (x + 18 * s, y - 18 * s)], fill=rib, width=int(8 * s))

def bilezik(d, x, y, s):
    d.ellipse([x - 50 * s, y - 24 * s, x + 50 * s, y + 24 * s], outline=(150, 156, 170), width=int(16 * s))
    d.ellipse([x - 50 * s, y - 28 * s, x + 50 * s, y + 20 * s], outline=(226, 230, 238), width=int(9 * s))

def anahtar(d, x, y, s, col=(150, 120, 70)):
    d.ellipse([x - 70 * s, y - 24 * s, x - 22 * s, y + 24 * s], outline=col, width=int(10 * s))
    d.line([(x - 24 * s, y), (x + 70 * s, y)], fill=col, width=int(11 * s))
    for k in (44, 62): d.line([(x + k * s, y), (x + k * s, y + 24 * s)], fill=col, width=int(10 * s))

def kandil(im, x, y):
    im = C.glow(im, (x + 60, y - 50), 190, (255, 190, 110), 190); d = ImageDraw.Draw(im)
    d.ellipse([x - 80, y - 30, x + 60, y + 30], fill=(176, 112, 62)); d.polygon([(x + 36, y - 14), (x + 88, y - 30), (x + 56, y + 12)], fill=(176, 112, 62))
    im = C.glow(im, (x + 84, y - 56), 36, (255, 224, 150), 230); d = ImageDraw.Draw(im)
    d.polygon([(x + 74, y - 32), (x + 84, y - 80), (x + 94, y - 32)], fill=(255, 226, 140)); return im

def oda(ust, alt, zemin):
    im = C.grad(W, H, [(0, ust), (.65, alt), (1, alt)]).convert('RGBA'); d = ImageDraw.Draw(im)
    d.rectangle([0, 880, W, H], fill=zemin); dk = tuple(int(c * .86) for c in zemin)
    for y in range(905, H, 52): d.line([(0, y), (W, y)], fill=dk, width=3)
    return im

def sandik(d, y, dolu):
    # açık kapak + gövde; insan figürü ve yazı yok
    d.rounded_rectangle([158, y - 300, 738, y - 60], 46, fill=(112, 66, 36)); d.rounded_rectangle([184, y - 274, 712, y - 60], 34, fill=(84, 48, 28))
    d.rectangle([158, y - 70, 738, y], fill=(58, 34, 22))
    dolu(d)
    d.rounded_rectangle([140, y, 756, y + 260], 18, fill=(150, 92, 50))
    for k in (60, 130, 200): d.line([(140, y + k), (756, y + k)], fill=(124, 74, 40), width=4)
    for x in (200, 660): d.rectangle([x, y, x + 34, y + 260], fill=(206, 160, 84))
    d.rounded_rectangle([412, y - 10, 484, y + 70], 10, fill=(216, 172, 92)); d.ellipse([438, y + 14, 458, y + 34], fill=(92, 58, 30))

# 38 — Hüzün Yılı: akşam, Mekke evleri, iki pencerede sıcak ışık
def s38():
    sky = C.grad(W, H, [(0, (38, 44, 92)), (.5, (112, 92, 140)), (.72, (226, 160, 140)), (1, (200, 150, 130))])
    im = sky.convert('RGBA'); d = ImageDraw.Draw(im); stars(d, 90, 480, 38)
    im = C.glow(im, (640, 230), 80, (255, 246, 214), 170); d = ImageDraw.Draw(im); d.ellipse([600, 190, 680, 270], fill=(255, 249, 222))
    C.hill(d, 150, 620, 1000, 340, (112, 84, 112), 38); C.hill(d, 780, 590, 1000, 320, (100, 76, 104), 39)
    C.houses(d, 960, 4, 38, wall=(196, 170, 160), shade=(164, 138, 136), win=(90, 64, 70))
    for x, y in ((250, 1010), (600, 1100)):
        im = C.glow(im, (x, y), 50, (255, 206, 120), 230); d = ImageDraw.Draw(im); d.rounded_rectangle([x - 14, y - 20, x + 14, y + 20], 8, fill=(255, 220, 140))
    fin(im, 'ali38.jpg')

# 39 — Açık ahşap sandık: kurdeleli keseler, gümüş bilezik, eski anahtar
def s39():
    im = oda((196, 160, 120), (226, 196, 152), (164, 112, 72))
    im = C.glow(im, (448, 620), 330, (255, 240, 200), 150); d = ImageDraw.Draw(im)
    def dolu(d):
        for x, y, s, c, r in ((250, 740, 1.15, (196, 120, 84), (60, 110, 160)), (400, 715, 1.2, (120, 150, 110), (236, 190, 90)), (560, 730, 1.2, (150, 110, 160), (245, 235, 215)), (670, 752, 1.0, (212, 170, 104), (190, 50, 50))): pouch(d, x, y, s, c, r)
    sandik(d, 780, dolu)
    d.ellipse([170, 1120, 400, 1190], fill=(140, 94, 60)); bilezik(d, 285, 1136, 1.5)
    d.ellipse([520, 1126, 760, 1186], fill=(140, 94, 60)); anahtar(d, 640, 1140, 1.4)
    fin(im, 'ali39.jpg')

# 40 — Yıldızlı gece: sessiz evler ve dağlara uzanan ay ışıklı yol
def s40():
    sky = C.grad(W, H, [(0, (18, 26, 70)), (.6, (62, 70, 130)), (1, (60, 56, 92))])
    im = sky.convert('RGBA'); d = ImageDraw.Draw(im); stars(d, 260, 620, 40)
    im = C.glow(im, (650, 240), 120, (255, 246, 214), 190); d = ImageDraw.Draw(im); d.ellipse([595, 185, 705, 295], fill=(255, 249, 222))
    C.hill(d, 170, 520, 900, 340, (58, 58, 104), 40); C.hill(d, 740, 490, 900, 330, (50, 50, 94), 41)
    C.ridge(d, 830, 26, (92, 84, 122), 42)
    pts = [(452, 800), (470, 800), (520, 890), (470, 980), (560, 1090), (640, H), (330, H), (400, 1090), (390, 980), (470, 890)]
    d.polygon(pts, fill=(196, 182, 176))
    for x, y, w, h in ((-30, 1130, 300, 200), (640, 1150, 300, 220)):
        d.rectangle([x, y - h, x + w, y + 160], fill=(150, 134, 150)); d.rectangle([x, y - h, x + w, y - h + 12], fill=(122, 108, 130))
        d.rounded_rectangle([x + 120, y - h + 60, x + 160, y - h + 116], 14, fill=(78, 66, 92))
    im = C.glow(im, (110, 1020), 60, (255, 206, 120), 220); d = ImageDraw.Draw(im); d.rounded_rectangle([90, 990, 130, 1046], 14, fill=(255, 220, 140))
    fin(im, 'ali40.jpg')

# 41 — Sabah: ahşap kapının eşiğinde kurdeleli keseler ve gümüş bilezik
def s41():
    im = Image.new('RGBA', (W, H), (226, 200, 160, 255)); d = ImageDraw.Draw(im); r = random.Random(41)
    for y in range(0, 1000, 64):
        off = 0 if (y // 64) % 2 else 60
        for x in range(-off, W, 120):
            c = 222 + r.randint(-12, 12); d.rounded_rectangle([x + 3, y + 3, x + 117, y + 61], 8, fill=(c, int(c * .88), int(c * .7)))
    im = C.glow(im, (90, 120), 420, (255, 246, 210), 170); d = ImageDraw.Draw(im)
    d.rectangle([250, 380, 650, 1000], fill=(176, 132, 90)); d.pieslice([250, 190, 650, 570], 180, 360, fill=(176, 132, 90))
    d.rectangle([280, 380, 620, 1000], fill=(60, 120, 116)); d.pieslice([280, 220, 620, 540], 180, 360, fill=(60, 120, 116))
    for x in (365, 450, 535): d.line([(x, 250), (x, 1000)], fill=(44, 96, 94), width=5)
    for y in (470, 820): d.rectangle([280, y, 620, y + 22], fill=(206, 160, 84))
    d.ellipse([560, 640, 600, 680], outline=(226, 186, 104), width=9)
    # aralık kapı: solda sıcak ışık
    d.polygon([(280, 380), (296, 320), (345, 262), (345, 1000), (280, 1000)], fill=(255, 226, 150)); im = C.glow(im, (312, 720), 110, (255, 226, 150), 170); d = ImageDraw.Draw(im)
    d.rectangle([0, 1000, W, H], fill=(206, 172, 126)); d.rounded_rectangle([200, 985, 700, 1050], 12, fill=(190, 152, 108))
    # sepet: emanetler içinde
    d.arc([280, 930, 640, 1290], 180, 360, fill=(150, 100, 56), width=16)
    pouch(d, 385, 1090, 1.1, (196, 120, 84), (60, 110, 160)); pouch(d, 530, 1088, 1.1, (120, 150, 110), (236, 190, 90)); bilezik(d, 458, 1100, .8)
    d.polygon([(266, 1110), (654, 1110), (610, 1250), (310, 1250)], fill=(196, 144, 84))
    for yy in range(1126, 1250, 24):
        for xx in range(300, 620, 32): d.arc([xx, yy - 10, xx + 34, yy + 12], 0, 180, fill=(160, 110, 60), width=5)
    d.rounded_rectangle([254, 1098, 666, 1122], 12, fill=(170, 118, 66))
    for x in (110, 790):
        d.polygon([(x - 60, 900), (x + 60, 900), (x + 44, 1040), (x - 44, 1040)], fill=(190, 104, 66))
        for k in range(16):
            a = r.uniform(math.pi, 2 * math.pi); L = r.randint(60, 150); ex, ey = x + L * .7 * math.cos(a), 900 + L * math.sin(a)
            d.line([(x, 900), (ex, ey)], fill=(80, 136, 74), width=6); d.ellipse([ex - 13, ey - 13, ex + 13, ey + 13], fill=r.choice([(236, 110, 120), (250, 200, 90), (250, 240, 236)]))
    fin(im, 'ali41.jpg')

# 42 — Kandil ışığında sandıkta kalan son kese (kırmızı kurdeleli)
def s42():
    im = oda((58, 46, 70), (112, 80, 78), (104, 68, 52)); im = C.glow(im, (448, 700), 300, (255, 200, 130), 130); d = ImageDraw.Draw(im)
    sandik(d, 780, lambda d: pouch(d, 448, 748, 1.35, (212, 170, 104), (200, 50, 50)))
    im = kandil(im, 250, 1150)
    fin(im, 'ali42.jpg')

# 43 — Gün doğarken Kubâ: hurma ağaçları, kerpiç evler, çölden gelen yol
def s43():
    sky = C.grad(W, H, [(0, (120, 180, 226)), (.45, (255, 220, 170)), (.6, (255, 238, 200)), (1, (232, 206, 156))])
    im = C.glow(sky, (448, 560), 150, (255, 246, 214), 230); d = ImageDraw.Draw(im); d.ellipse([388, 500, 508, 620], fill=(255, 243, 206))
    C.ridge(d, 660, 26, (214, 170, 140), 43); C.ridge(d, 730, 18, (160, 180, 110), 44)
    C.houses(d, 830, 2, 43)
    d.rectangle([0, 985, W, H], fill=(224, 194, 144)); d.polygon([(410, 985), (486, 985), (700, H), (190, H)], fill=(242, 218, 174))
    for x, y, h, sd in ((90, 1060, 330, 1), (230, 1000, 250, 2), (680, 1000, 260, 3), (810, 1070, 350, 4)): C.palm(d, x, y, h, sd)
    r = random.Random(43)
    for k in range(34):
        x = r.choice([r.randint(20, 200), r.randint(690, 880)]); y = r.randint(1110, 1260)
        d.line([(x, y), (x, y + 22)], fill=(90, 140, 70), width=3); c = r.choice([(240, 120, 90), (250, 200, 80), (250, 246, 240)])
        for a in range(5): d.ellipse([x + 9 * math.cos(a * 1.257) - 6, y + 9 * math.sin(a * 1.257) - 6, x + 9 * math.cos(a * 1.257) + 6, y + 9 * math.sin(a * 1.257) + 6], fill=c)
    C.birds(d, 7, 43)
    fin(im, 'ali43.jpg')

def kapak(path):
    w, h = 1080, 1350
    src = Image.open(os.path.join(OUT, 'ali39.jpg')).convert('RGB')
    sc = max(w / src.width, h / src.height); src = src.resize((int(src.width * sc), int(src.height * sc)), Image.LANCZOS)
    x0 = (src.width - w) // 2; y0 = (src.height - h) // 2 - 40; im = src.crop((x0, y0, x0 + w, y0 + h)).convert('RGBA')
    ov = Image.new('RGBA', (w, h), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    for y in range(520): od.line([(0, y), (w, y)], fill=(24, 40, 12, int(190 * (1 - y / 520) ** 1.4)))
    for y in range(1100, h): od.line([(0, y), (w, y)], fill=(30, 16, 10, int(200 * ((y - 1100) / (h - 1100)) ** 1.2)))
    im = Image.alpha_composite(im, ov); d = ImageDraw.Draw(im)
    F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    ST = (40, 62, 14)
    def yaz(t, y, size, fill, stroke=ST, sw=8):
        f = ImageFont.truetype(F, size); bw = d.textlength(t, font=f)
        d.text(((w - bw) / 2 + 4, y + 5), t, font=f, fill=(0, 0, 0, 110), stroke_width=sw, stroke_fill=(0, 0, 0, 80))
        d.text(((w - bw) / 2, y), t, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke)
    yaz('BEN ALİ', 70, 170, (255, 248, 230))
    f = ImageFont.truetype(F, 40); t = '7. KİTAP'; bw = d.textlength(t, font=f)
    d.rounded_rectangle([(w - bw) / 2 - 28, 272, (w + bw) / 2 + 28, 334], radius=31, fill=(190, 242, 100), outline=ST, width=4)
    d.text(((w - bw) / 2, 280), t, font=f, fill=ST)
    yaz('EMANETLERİN BEKÇİSİ', 360, 70, (217, 249, 157))
    f = ImageFont.truetype(F, 34); t = 'Nebevi Eğitim Modeline Uygun · Barış İlkan'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1218), t, font=f, fill=(255, 248, 230), stroke_width=4, stroke_fill=ST)
    f = ImageFont.truetype(F, 30); t = 'baris-ogretmen.github.io/site-1'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1275), t, font=f, fill=(217, 249, 157), stroke_width=3, stroke_fill=ST)
    im.convert('RGB').save(path, optimize=True)

if __name__ == '__main__':
    for fn in (s38, s39, s40, s41, s42, s43): fn()
    kapak(os.path.join(OUT, 'gorseller', 'ben-ali-7-kapak.png'))
