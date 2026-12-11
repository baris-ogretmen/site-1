# Ben Ali 6 görselleri (kodla çizim; Nim kredisi 0). İnsan/peygamber/sahabe/melek figürü YOK; yazı ve put YOK.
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

def tent(d, x, y, w, h, col, dark):
    d.polygon([(x - w, y), (x, y - h), (x + w, y)], fill=col)
    d.polygon([(x, y - h), (x + w, y), (x + w * .15, y)], fill=dark)
    d.polygon([(x - w * .18, y), (x, y - h * .55), (x + w * .18, y)], fill=(60, 36, 26))
    d.line([(x, y - h), (x, y - h - 26)], fill=(90, 60, 40), width=4)

def fire(im, x, y):
    im = C.glow(im, (x, y - 20), 90, (255, 170, 80), 200); d = ImageDraw.Draw(im)
    for k in range(5): d.line([(x - 40 + k * 20, y + 10), (x + 40 - k * 20, y - 6)], fill=(90, 56, 34), width=8)
    d.polygon([(x - 30, y), (x, y - 80), (x + 30, y)], fill=(250, 140, 50))
    d.polygon([(x - 16, y), (x + 2, y - 50), (x + 16, y)], fill=(255, 220, 120))
    return im

# 32 — Akşam: Mekke evleri, dağların arasındaki vadiye inen yol
def s32():
    sky = C.grad(W, H, [(0, (250, 170, 110)), (.45, (255, 214, 160)), (1, (230, 190, 150))])
    im = C.glow(sky, (680, 420), 120, (255, 236, 190), 220); d = ImageDraw.Draw(im)
    d.ellipse([630, 370, 730, 470], fill=(255, 236, 190))
    C.hill(d, 200, 470, 900, 320, (176, 120, 92), 32); C.hill(d, 760, 430, 900, 300, (160, 108, 84), 33)
    C.ridge(d, 820, 30, (196, 146, 110), 34)
    d.polygon([(440, 760), (470, 760), (620, H), (300, H)], fill=(226, 196, 150))
    C.houses(d, 980, 3, 32)
    C.birds(d, 5, 32)
    fin(im, 'ali32.jpg')

# 33 — Gece vadide çadırlar ve küçük ateş
def s33():
    sky = C.grad(W, H, [(0, (20, 24, 62)), (.55, (60, 50, 104)), (1, (40, 30, 56))])
    im = sky.convert('RGBA'); d = ImageDraw.Draw(im); stars(d, 240, 640, 33)
    d.ellipse([140, 160, 220, 240], fill=(255, 248, 216))
    C.hill(d, 120, 420, 1000, 340, (54, 44, 76), 1); C.hill(d, 800, 380, 1000, 330, (48, 40, 70), 2)
    d.rectangle([0, 960, W, H], fill=(84, 64, 60))
    im = fire(im, 448, 1120); d = ImageDraw.Draw(im)
    tent(d, 210, 1010, 150, 220, (178, 130, 96), (142, 100, 74))
    tent(d, 690, 1000, 160, 230, (196, 150, 110), (160, 116, 84))
    tent(d, 450, 930, 110, 160, (150, 110, 86), (120, 86, 66))
    fin(im, 'ali33.jpg')

# 34 — Kandil ışığında tabakta hurmalar ve iki küçük kâse
def s34():
    im = C.grad(W, H, [(0, (70, 44, 34)), (.6, (120, 76, 50)), (1, (90, 56, 38))]).convert('RGBA')
    im = C.glow(im, (640, 520), 200, (255, 190, 110), 190); d = ImageDraw.Draw(im)
    d.rectangle([0, 820, W, H], fill=(150, 96, 60))
    for y in range(840, H, 44): d.line([(0, y), (W, y)], fill=(132, 82, 50), width=2)
    # kandil
    d.ellipse([560, 640, 720, 700], fill=(170, 110, 60)); d.polygon([(700, 660), (760, 640), (720, 680)], fill=(170, 110, 60))
    im = C.glow(im, (758, 610), 40, (255, 220, 140), 230); d = ImageDraw.Draw(im)
    d.ellipse([748, 590, 768, 630], fill=(255, 226, 140))
    # iki küçük kâse; ikisinde de bir buçuk hurma (az ama adil bölüşülmüş)
    for x in (300, 560):
        d.chord([x - 110, 830, x + 110, 1110], 0, 180, fill=(70, 120, 150)); d.ellipse([x - 110, 940, x + 110, 1000], fill=(96, 150, 176))
        d.ellipse([x - 90, 950, x + 90, 990], fill=(60, 100, 126))
        d.ellipse([x - 60, 952, x + 10, 984], fill=(104, 44, 26)); d.ellipse([x - 46, 958, x - 20, 966], fill=(150, 80, 50))
        d.chord([x + 14, 948, x + 62, 984], 90, 270, fill=(104, 44, 26)); d.chord([x + 20, 954, x + 56, 978], 90, 270, fill=(196, 140, 80))
    fin(im, 'ali34.jpg')

# 35 — Ay ışığında vadinin girişinde buğday çuvalları ve başaklar
def s35():
    sky = C.grad(W, H, [(0, (26, 34, 80)), (.6, (70, 70, 120)), (1, (60, 50, 70))])
    im = sky.convert('RGBA'); d = ImageDraw.Draw(im); stars(d, 200, 600, 35)
    im = C.glow(im, (640, 230), 90, (255, 245, 210), 160); d = ImageDraw.Draw(im)
    d.ellipse([590, 180, 690, 280], fill=(255, 248, 216))
    C.hill(d, 80, 500, 1000, 300, (64, 54, 84), 5); C.hill(d, 820, 460, 1000, 300, (58, 48, 78), 6)
    d.rectangle([0, 980, W, H], fill=(110, 86, 70))
    d.polygon([(400, 700), (500, 700), (640, 980), (260, 980)], fill=(124, 100, 82))
    for k, (x, y, s) in enumerate([(300, 1120, 1.0), (470, 1140, 1.1), (640, 1110, .95), (390, 1030, .85)]):
        d.rounded_rectangle([x - 80 * s, y - 110 * s, x + 80 * s, y + 70 * s], int(40 * s), fill=(214, 190, 140))
        d.ellipse([x - 40 * s, y - 140 * s, x + 40 * s, y - 96 * s], fill=(196, 170, 120))
        d.line([(x - 40 * s, y - 100 * s), (x + 40 * s, y - 100 * s)], fill=(150, 110, 70), width=6)
    r = random.Random(35)
    for k in range(9):
        x = 760 + k * 12; y0 = 1180
        d.line([(x, y0), (x + r.randint(-20, 20), y0 - 170)], fill=(226, 190, 100), width=4)
        tx = x + r.randint(-20, 20)
        for j in range(6): d.ellipse([tx - 7, y0 - 175 + j * 12, tx + 7, y0 - 163 + j * 12], fill=(236, 200, 110))
    fin(im, 'ali35.jpg')

# 36 — Duvarda kenarları kemirilmiş, boş deri sayfa; uçuşan küçük güveler
def s36():
    im = Image.new('RGBA', (W, H), (176, 140, 104, 255)); d = ImageDraw.Draw(im)
    r = random.Random(36)
    for y in range(0, H, 60):
        off = 0 if (y // 60) % 2 else 55
        for x in range(-off, W, 110):
            c = 166 + r.randint(-14, 14); d.rounded_rectangle([x + 3, y + 3, x + 107, y + 57], 8, fill=(c, int(c * .8), int(c * .62)))
    im = C.glow(im, (W // 2, 560), 360, (255, 236, 190), 110); d = ImageDraw.Draw(im)
    # deri sayfa: kenarı kemirilmiş (yarım daire boşluklar), üzerinde yazı yok
    x0, y0, x1, y1 = 200, 300, 696, 900
    d.rectangle([x0, y0, x1, y1], fill=(236, 214, 170))
    for k in range(28):
        side = r.choice('tblr'); rr = r.randint(14, 40)
        if side == 't': cx, cy = r.randint(x0, x1), y0
        elif side == 'b': cx, cy = r.randint(x0, x1), y1
        elif side == 'l': cx, cy = x0, r.randint(y0, y1)
        else: cx, cy = x1, r.randint(y0, y1)
        c = im.getpixel((int(cx), int(cy) - rr - 2 if cy - rr - 2 > 0 else int(cy)))
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=(176, 140, 104))
    for k in range(9):
        cx, cy, rr = r.randint(x0 + 60, x1 - 60), r.randint(y0 + 60, y1 - 60), r.randint(6, 16)
        d.ellipse([cx - rr, cy - rr, cx + rr, cy + rr], fill=(186, 150, 112))
    d.ellipse([440, 280, 456, 296], fill=(120, 90, 60))
    # ortada kalan küçük iz (harf yok; soyut, ışıltılı bir çizgi)
    im = C.glow(im, (448, 600), 70, (255, 230, 150), 170); d = ImageDraw.Draw(im)
    d.rounded_rectangle([388, 594, 508, 606], 6, fill=(140, 96, 50))
    # güveler
    for k in range(7):
        x, y = r.randint(120, 780), r.randint(180, 1000)
        if x0 - 20 < x < x1 + 20 and y0 - 20 < y < y1 + 20: x = r.choice([110, 780])
        d.polygon([(x, y), (x - 22, y - 14), (x - 18, y + 10)], fill=(214, 200, 176)); d.polygon([(x, y), (x + 22, y - 14), (x + 18, y + 10)], fill=(214, 200, 176))
        d.ellipse([x - 4, y - 8, x + 4, y + 10], fill=(150, 130, 110))
    d.rectangle([0, 1080, W, H], fill=(140, 104, 74))
    fin(im, 'ali36.jpg')

# 37 — Şafak: vadiden Mekke'ye dönen yol, çiçekler, kuşlar
def s37():
    sky = C.grad(W, H, [(0, (130, 170, 220)), (.42, (255, 206, 160)), (.6, (255, 232, 190)), (1, (230, 210, 170))])
    im = C.glow(sky, (W // 2, 560), 150, (255, 244, 210), 230); d = ImageDraw.Draw(im)
    d.ellipse([W // 2 - 60, 500, W // 2 + 60, 620], fill=(255, 240, 200))
    C.ridge(d, 600, 30, (200, 150, 130), 37)
    C.houses(d, 640, 2, 37)
    C.hill(d, 70, 640, 1060, 260, (190, 140, 100), 8); C.hill(d, 840, 620, 1060, 260, (180, 130, 96), 9)
    d.rectangle([0, 1000, W, H], fill=(214, 186, 140))
    d.polygon([(420, 820), (476, 820), (700, H), (200, H)], fill=(236, 210, 166))
    r = random.Random(37)
    for k in range(40):
        x = r.choice([r.randint(20, 300), r.randint(600, 880)]); y = r.randint(1040, 1260)
        col = r.choice([(240, 120, 90), (250, 200, 80), (240, 240, 240), (230, 120, 170)])
        d.line([(x, y), (x, y + 24)], fill=(90, 140, 70), width=3)
        for a in range(5):
            ang = a * 2 * math.pi / 5; px, py = x + 9 * math.cos(ang), y + 9 * math.sin(ang)
            d.ellipse([px - 6, py - 6, px + 6, py + 6], fill=col)
        d.ellipse([x - 4, y - 4, x + 4, y + 4], fill=(250, 220, 100))
    C.birds(d, 7, 37)
    fin(im, 'ali37.jpg')

def kapak(path):
    w, h = 1080, 1350
    src = Image.open(os.path.join(OUT, 'ali33.jpg')).convert('RGB')
    sc = max(w / src.width, h / src.height); src = src.resize((int(src.width * sc), int(src.height * sc)), Image.LANCZOS)
    x0 = (src.width - w) // 2; y0 = src.height - h - 60; im = src.crop((x0, y0, x0 + w, y0 + h)).convert('RGBA')
    ov = Image.new('RGBA', (w, h), (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    for y in range(520): od.line([(0, y), (w, y)], fill=(20, 20, 50, int(150 * (1 - y / 520) ** 1.4)))
    for y in range(1100, h): od.line([(0, y), (w, y)], fill=(30, 16, 10, int(200 * ((y - 1100) / (h - 1100)) ** 1.2)))
    im = Image.alpha_composite(im, ov); d = ImageDraw.Draw(im)
    F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    ST = (90, 34, 10)
    def yaz(t, y, size, fill, stroke=ST, sw=8):
        f = ImageFont.truetype(F, size); bw = d.textlength(t, font=f)
        d.text(((w - bw) / 2 + 4, y + 5), t, font=f, fill=(0, 0, 0, 110), stroke_width=sw, stroke_fill=(0, 0, 0, 80))
        d.text(((w - bw) / 2, y), t, font=f, fill=fill, stroke_width=sw, stroke_fill=stroke)
    yaz('BEN ALİ', 70, 170, (255, 248, 230))
    f = ImageFont.truetype(F, 40); t = '6. KİTAP'; bw = d.textlength(t, font=f)
    d.rounded_rectangle([(w - bw) / 2 - 28, 272, (w + bw) / 2 + 28, 334], radius=31, fill=(255, 170, 90), outline=ST, width=4)
    d.text(((w - bw) / 2, 280), t, font=f, fill=ST)
    yaz('VADİDEKİ PAYLAŞMA', 360, 74, (255, 190, 110))
    f = ImageFont.truetype(F, 34); t = 'Nebevi Eğitim Modeline Uygun · Barış İlkan'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1218), t, font=f, fill=(255, 248, 230), stroke_width=4, stroke_fill=ST)
    f = ImageFont.truetype(F, 30); t = 'baris-ogretmen.github.io/site-1'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1275), t, font=f, fill=(255, 200, 120), stroke_width=3, stroke_fill=ST)
    im.convert('RGB').save(path, optimize=True)

if __name__ == '__main__':
    for fn in (s32, s33, s34, s35, s36, s37): fn()
    kapak(os.path.join(OUT, 'gorseller', 'ben-ali-6-kapak.png'))
