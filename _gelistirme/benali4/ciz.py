# Ben Ali 4 görselleri (kodla çizim). İnsan/peygamber/sahabe/melek figürü YOK; yazı ve put YOK.
import random, math, os, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont
W, H = 896, 1280
OUT = sys.argv[1] if len(sys.argv) > 1 else '.'
R = random.Random(4)

def grad(w, h, stops):
    im = Image.new('RGB', (w, h)); d = ImageDraw.Draw(im)
    for y in range(h):
        t = y / (h - 1)
        for i in range(len(stops) - 1):
            a, ca = stops[i]; b, cb = stops[i + 1]
            if a <= t <= b:
                k = (t - a) / (b - a) if b > a else 0
                c = tuple(int(ca[j] + (cb[j] - ca[j]) * k) for j in range(3)); break
        d.line([(0, y), (w, y)], fill=c)
    return im

def grain(im, amt=14):
    n = Image.effect_noise(im.size, 40).convert('L')
    n = n.point(lambda v: 128 + (v - 128) * amt // 40)
    base = im.convert('RGB')
    return Image.blend(base, Image.merge('RGB', (n, n, n)), 0.08)

def glow(im, xy, r, col, a=150):
    m = Image.new('L', im.size, 0); d = ImageDraw.Draw(m)
    x, y = xy; d.ellipse([x - r, y - r, x + r, y + r], fill=a)
    m = m.filter(ImageFilter.GaussianBlur(r * 0.6))
    lay = Image.new('RGBA', im.size, col + (0,)); lay.putalpha(m)
    return Image.alpha_composite(im.convert('RGBA'), lay)

def ridge(d, y0, amp, col, seed, step=24, h=H):
    r = random.Random(seed); pts = [(0, h)]; y = y0
    for x in range(0, W + step, step):
        y = y0 + amp * math.sin(x / 140 + seed) + r.randint(-amp // 3, amp // 3)
        pts.append((x, y))
    pts.append((W, h)); d.polygon(pts, fill=col)

def hill(d, cx, top, base, wid, col, seed):
    r = random.Random(seed); pts = [(cx - wid, base)]
    n = 18
    for i in range(n + 1):
        t = i / n; x = cx - wid + 2 * wid * t
        y = base - (base - top) * (math.sin(math.pi * t) ** 1.3) + r.randint(-10, 10)
        pts.append((x, y))
    pts.append((cx + wid, base)); d.polygon(pts, fill=col)
    # kaya lekeleri
    for _ in range(40):
        t = r.random(); x = cx - wid * 0.8 + 1.6 * wid * t
        y = base - (base - top) * (math.sin(math.pi * t) ** 1.3) * r.uniform(0.1, 0.9)
        s = r.randint(8, 22)
        c = tuple(max(0, v - r.randint(10, 25)) for v in col)
        d.ellipse([x - s, y - s * 0.6, x + s, y + s * 0.6], fill=c)

def houses(d, y0, rows, seed, wall=(236, 222, 196), shade=(206, 186, 156), win=(120, 86, 60)):
    r = random.Random(seed)
    for row in range(rows):
        y = y0 + row * 95; x = -40 + r.randint(0, 40)
        while x < W:
            w = r.randint(90, 150); h = r.randint(60, 95)
            d.rectangle([x, y - h, x + w, y + 60], fill=wall)
            d.rectangle([x + w - 14, y - h, x + w, y + 60], fill=shade)
            d.rectangle([x, y - h, x + w, y - h + 8], fill=shade)
            for k in range(r.randint(1, 2)):
                wx = x + 18 + k * 40; d.rounded_rectangle([wx, y - h + 25, wx + 14, y - h + 45], 5, fill=win)
            if r.random() < .6:
                dx = x + w // 2; d.rounded_rectangle([dx - 11, y + 10, dx + 11, y + 60], 10, fill=win)
            x += w + r.randint(4, 20)

def palm(d, x, y, h, seed):
    r = random.Random(seed)
    for i in range(int(h / 14)):
        yy = y - i * 14; xx = x + math.sin(i / 6) * 8
        d.ellipse([xx - 9, yy - 8, xx + 9, yy + 8], fill=(120, 82, 50))
    tx, ty = x + math.sin(h / 84) * 8, y - h
    for a in range(0, 360, 36):
        ang = math.radians(a + r.randint(-10, 10)); L = r.randint(110, 160)
        pts = [(tx, ty)]
        for s in range(1, 9):
            t = s / 8; pts.append((tx + math.cos(ang) * L * t, ty + math.sin(ang) * L * t * 0.6 + 40 * t * t))
        d.line(pts, fill=(64, 122, 64), width=12, joint='curve')

def birds(d, n, seed, col=(80, 70, 70)):
    r = random.Random(seed)
    for _ in range(n):
        x, y = r.randint(80, W - 80), r.randint(120, 380)
        d.line([(x - 10, y), (x, y + 5), (x + 10, y)], fill=col, width=2)

def finish(im, name):
    im = grain(im.convert('RGB'))
    im.save(os.path.join(OUT, name), quality=88)

# 20 — Şafakta kemerli pencere: yeni bir gün, yeni bir ayet
def s20():
    sky = grad(W, H, [(0, (110, 120, 170)), (.45, (247, 196, 140)), (.7, (252, 226, 170)), (1, (240, 214, 170))])
    im = glow(sky, (W // 2, 700), 180, (255, 240, 200), 200)
    d = ImageDraw.Draw(im)
    ridge(d, 760, 40, (196, 140, 120), 1); ridge(d, 840, 30, (170, 118, 98), 2)
    houses(d, 950, 3, 20)
    # taş duvar + kemer
    wall = Image.new('RGBA', (W, H), (150, 116, 88, 255)); wd = ImageDraw.Draw(wall)
    for y in range(0, H, 56):
        off = 0 if (y // 56) % 2 else 50
        for x in range(-off, W, 100):
            c = 140 + R.randint(-12, 12); wd.rounded_rectangle([x + 3, y + 3, x + 97, y + 53], 8, fill=(c, int(c * .78), int(c * .6), 255))
    mask = Image.new('L', (W, H), 255); md = ImageDraw.Draw(mask)
    md.rectangle([150, 420, W - 150, 1100], fill=0); md.ellipse([150, 140, W - 150, 700], fill=0)
    im = Image.composite(wall, im, mask).convert('RGBA'); d = ImageDraw.Draw(im)
    # pencere içi pervaz
    d.rectangle([120, 1100, W - 120, 1150], fill=(176, 140, 104))
    # su testisi
    d.ellipse([560, 980, 680, 1100], fill=(190, 100, 60)); d.rectangle([600, 950, 640, 990], fill=(180, 92, 55))
    d.ellipse([594, 940, 646, 960], fill=(150, 75, 45))
    # hurma tabağı
    d.ellipse([220, 1070, 400, 1110], fill=(245, 240, 230))
    for i in range(6): d.ellipse([240 + i * 22, 1060, 268 + i * 22, 1084], fill=(110, 50, 30))
    finish(im, 'ali20.jpg')

# 21 — Safâ tepesi, sabah; tepeye çıkan patika
def s21():
    sky = grad(W, H, [(0, (120, 170, 220)), (.5, (250, 220, 170)), (1, (230, 200, 160))])
    im = glow(sky, (690, 330), 110, (255, 246, 210), 230); d = ImageDraw.Draw(im)
    ridge(d, 560, 50, (200, 160, 140), 3)
    hill(d, 430, 470, 1000, 420, (168, 128, 98), 5)
    # patika
    pts = [(470, 1020), (380, 920), (500, 820), (410, 700), (460, 560), (440, 490)]
    d.line(pts, fill=(222, 196, 156), width=26, joint='curve'); d.line(pts, fill=(232, 210, 172), width=12, joint='curve')
    houses(d, 1080, 2, 21)
    palm(d, 90, 1180, 420, 1); palm(d, 800, 1210, 360, 2)
    birds(d, 7, 21)
    finish(im, 'ali21.jpg')

# 22 — Her yerden tepeye doğru giden ayak izleri (insanlar toplanıyor)
def s22():
    sky = grad(W, H, [(0, (250, 205, 150)), (.35, (252, 232, 190)), (1, (226, 192, 148))])
    im = glow(sky, (W // 2, 330), 130, (255, 250, 220), 230); d = ImageDraw.Draw(im)
    hill(d, W // 2, 330, 640, 380, (170, 128, 96), 6)
    d.rectangle([0, 620, W, H], fill=(228, 196, 150))
    for _ in range(60):
        x, y = R.randint(0, W), R.randint(640, H); d.ellipse([x, y, x + R.randint(20, 60), y + 8], fill=(214, 180, 134))
    # ayak izi yolları: dört yönden tepeye
    starts = [(-20, 1300), (W + 20, 1300), (-20, 860), (W + 20, 900), (W // 2 - 60, 1320), (W // 2 + 120, 1320)]
    tgt = (W // 2, 650)
    for sx, sy in starts:
        n = 22
        for i in range(n):
            t = i / n; x = sx + (tgt[0] - sx) * t; y = sy + (tgt[1] - sy) * t
            ang = math.atan2(tgt[1] - sy, tgt[0] - sx); side = 9 if i % 2 else -9
            px, py = x + math.cos(ang + math.pi / 2) * side, y + math.sin(ang + math.pi / 2) * side
            s = 13 * (1 - 0.55 * t)
            d.ellipse([px - s * .6, py - s, px + s * .6, py + s], fill=(176, 136, 96))
    finish(im, 'ali22.jpg')

# 23 — Tepenin ardındaki vadi: hayalî toz bulutu (düşünce balonu içinde)
def s23():
    sky = grad(W, H, [(0, (140, 180, 220)), (.55, (248, 222, 178)), (1, (220, 186, 144))])
    im = sky.convert('RGBA'); d = ImageDraw.Draw(im)
    hill(d, W // 2, 640, 1050, 520, (160, 120, 92), 7)
    d.rectangle([0, 1040, W, H], fill=(214, 180, 136))
    # düşünce balonu
    bx, by, br = W // 2, 330, 230
    for k, (x, y, r) in enumerate([(W // 2 - 40, 640, 22), (W // 2 - 10, 590, 34)]):
        d.ellipse([x - r, y - r, x + r, y + r], fill=(255, 252, 244), outline=(180, 150, 120), width=4)
    d.ellipse([bx - br, by - br * .78, bx + br, by + br * .78], fill=(255, 250, 238), outline=(180, 150, 120), width=5)
    # balon içi: vadi + toz bulutu
    inner = Image.new('RGBA', im.size, (0, 0, 0, 0)); idr = ImageDraw.Draw(inner)
    idr.polygon([(bx - 220, 400), (bx - 100, 300), (bx, 380), (bx + 90, 290), (bx + 220, 400), (bx + 220, 520), (bx - 220, 520)], fill=(196, 150, 112))
    for i in range(14):
        x = bx - 150 + i * 22 + R.randint(-8, 8); y = 380 + R.randint(-20, 20); r = R.randint(28, 50)
        idr.ellipse([x - r, y - r, x + r, y + r], fill=(222, 200, 170, 220))
    m = Image.new('L', im.size, 0); ImageDraw.Draw(m).ellipse([bx - br + 8, by - br * .78 + 8, bx + br - 8, by + br * .78 - 8], fill=255)
    inner.putalpha(Image.composite(inner.getchannel('A'), Image.new('L', im.size, 0), m))
    im = Image.alpha_composite(im, inner)
    finish(im, 'ali23.jpg')

# 24 — Rüzgârlı akşamüstü: kalabalık dağılıyor (uzaklaşan ayak izleri), ama tepede ışık sönmüyor
def s24():
    sky = grad(W, H, [(0, (70, 80, 120)), (.45, (160, 120, 130)), (.7, (220, 160, 120)), (1, (190, 150, 120))])
    im = glow(sky, (W // 2, 520), 70, (255, 230, 170), 220); d = ImageDraw.Draw(im)
    hill(d, W // 2, 540, 820, 420, (110, 84, 72), 8)
    d.rectangle([0, 800, W, H], fill=(176, 140, 112))
    # rüzgâr çizgileri
    for _ in range(26):
        x, y = R.randint(-100, W), R.randint(100, 1200); L = R.randint(80, 220)
        d.arc([x, y, x + L, y + 40], 200, 340, fill=(235, 220, 210), width=3)
    # dağılan ayak izleri (tepeden uzağa)
    for ex in [-40, W + 40, 150, W - 150]:
        for i in range(16):
            t = i / 16; x = W // 2 + (ex - W // 2) * t; y = 830 + (1300 - 830) * t
            side = 8 if i % 2 else -8; s = 7 + 7 * t
            d.ellipse([x + side - s * .6, y - s, x + side + s * .6, y + s], fill=(140, 106, 82))
    finish(im, 'ali24.jpg')

# 25 — Gece: duru su kabında ay; doğruluk gibi berrak
def s25():
    sky = grad(W, H, [(0, (20, 28, 70)), (.6, (60, 50, 110)), (1, (40, 34, 70))])
    im = sky.convert('RGBA'); d = ImageDraw.Draw(im)
    for _ in range(220):
        x, y = R.randint(0, W), R.randint(0, 760); s = R.choice([1, 1, 2, 3])
        d.ellipse([x, y, x + s, y + s], fill=(255, 255, 240))
    im = glow(im, (640, 220), 70, (255, 245, 200), 140); d = ImageDraw.Draw(im)
    d.ellipse([600, 180, 680, 260], fill=(255, 248, 215))
    ridge(d, 760, 30, (34, 30, 58), 9)
    # pencere pervazı / masa
    d.rectangle([0, 900, W, H], fill=(92, 64, 48))
    for y in range(900, H, 40): d.line([(0, y), (W, y)], fill=(80, 56, 42), width=2)
    # su kabı (geniş bakır kase)
    d.ellipse([200, 960, 700, 1100], fill=(170, 96, 50))
    d.ellipse([220, 950, 680, 1040], fill=(130, 70, 36))
    d.ellipse([240, 958, 660, 1032], fill=(36, 44, 92))
    d.ellipse([430, 975, 480, 1005], fill=(255, 246, 210))  # suda ay
    for i in range(3): d.arc([300 - i * 10, 970 - i * 4, 600 + i * 10, 1020 + i * 4], 10, 170, fill=(70, 80, 140), width=2)
    # kandil
    d.ellipse([720, 1000, 840, 1050], fill=(150, 90, 50)); d.polygon([(830, 1015), (870, 1000), (840, 1030)], fill=(150, 90, 50))
    im = glow(im, (862, 985), 40, (255, 200, 110), 200); d = ImageDraw.Draw(im)
    d.ellipse([855, 965, 870, 995], fill=(255, 220, 130))
    finish(im, 'ali25.jpg')

# Kapak 1080x1350 PNG
def kapak(path):
    w, h = 1080, 1350
    sky = grad(w, h, [(0, (90, 110, 160)), (.35, (246, 196, 140)), (.6, (252, 226, 176)), (1, (214, 176, 134))])
    im = glow(sky, (w // 2, 640), 150, (255, 246, 210), 230); d = ImageDraw.Draw(im)
    global W, H
    W0, H0 = W, H; W, H = w, h
    hill(d, w // 2, 600, 1050, 470, (166, 124, 94), 11)
    pts = [(560, 1060), (460, 950), (590, 840), (500, 720), (540, 620)]
    d.line(pts, fill=(226, 200, 160), width=24, joint='curve')
    houses(d, 1130, 2, 30); palm(d, 90, 1340, 460, 3); palm(d, 990, 1360, 400, 4); birds(d, 8, 31)
    W, H = W0, H0
    F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
    def yaz(t, y, size, fill, stroke=(70, 36, 20)):
        f = ImageFont.truetype(F, size); bw = d.textlength(t, font=f)
        d.text(((w - bw) / 2 + 4, y + 5), t, font=f, fill=(0, 0, 0, 90), stroke_width=8, stroke_fill=(0, 0, 0, 60))
        d.text(((w - bw) / 2, y), t, font=f, fill=fill, stroke_width=8, stroke_fill=stroke)
    yaz('BEN ALİ 4', 90, 150, (255, 248, 230))
    yaz('SAFÂ TEPESİNDEKİ', 290, 66, (255, 205, 100))
    yaz('ÇAĞRI', 370, 66, (255, 205, 100))
    d.line([(380, 470), (520, 470)], fill=(120, 70, 40), width=4); d.line([(560, 470), (700, 470)], fill=(120, 70, 40), width=4)
    d.regular_polygon((540, 470, 10), 4, fill=(255, 205, 100))
    f = ImageFont.truetype(F, 34); t = 'Nebevi Eğitim Modeline Uygun · Barış İlkan'; bw = d.textlength(t, font=f)
    d.text(((w - bw) / 2, 1270), t, font=f, fill=(255, 248, 230), stroke_width=4, stroke_fill=(70, 36, 20))
    grain(im.convert('RGB')).save(path)

if __name__ == '__main__':
    for fn in (s20, s21, s22, s23, s24, s25): fn()
    kapak(os.path.join(OUT, 'gorseller', 'ben-ali-4-kapak.png'))
