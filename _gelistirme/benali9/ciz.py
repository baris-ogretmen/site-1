# Ben Ali 9 görselleri (kodla çizim). İnsan/peygamber/sahabe/melek figürü YOK; yazı ve put YOK; kubbe/minare YOK (ilk mescid sadeydi).
# Kullanım: python3 _gelistirme/benali9/ciz.py <site-1 klasörü>   (kapak: kapak.html + kapak.js)
import random, math, os, sys
_d=os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.join(_d,'..','benali4')); import ciz as C
import importlib.util as iu
_s=iu.spec_from_file_location('ciz8',os.path.join(_d,'..','benali8','ciz.py')); B=iu.module_from_spec(_s); _s.loader.exec_module(B)
from PIL import Image, ImageDraw, ImageFilter
W,H=C.W,C.H; OUT=sys.argv[1] if len(sys.argv)>1 else '.'
def fin(im,n): C.grain(im.convert('RGB')).save(os.path.join(OUT,n),quality=90)

def golge(im, poly, a=70):
    m=Image.new('L',im.size,0); ImageDraw.Draw(m).polygon(poly,fill=a); m=m.filter(ImageFilter.GaussianBlur(3))
    l=Image.new('RGBA',im.size,(90,60,40,0)); l.putalpha(m); return Image.alpha_composite(im.convert('RGBA'),l)

def direkli(d,x,y,w,h,gece=False,yer=(226,196,146)):
    B.mescid(d,x,y,w,h,gece=gece); d.rectangle([x-4,y+1,x+w+4,y+30],fill=yer)
    for t in (.06,.3,.7,.94): d.rectangle([x+w*t-9,y-h,x+w*t+9,y],fill=(92,64,44) if gece else (122,86,54))

def yildiz(d,n,ymax,seed):
    r=random.Random(seed)
    for _ in range(n):
        x,y=r.randint(0,W),r.randint(0,ymax); s=r.choice([1,2,2,3]); d.ellipse([x,y,x+s,y+s],fill=(255,252,236))

def hilal(im,x,y,r,ic):
    im=C.glow(im,(x,y),int(r*1.9),(255,240,200),110)
    lay=Image.new('L',im.size,0); d=ImageDraw.Draw(lay); d.ellipse([x-r,y-r,x+r,y+r],fill=255); d.ellipse([x-r*.45,y-r*1.25,x+r*1.6,y+r*.8],fill=0)
    l=Image.new('RGBA',im.size,(255,246,214,0)); l.putalpha(lay); return Image.alpha_composite(im,l)

# 50 — Gündüz mescid ve uzayan gölgeler
def s50():
    im=B.sky_day(50); im=C.glow(im,(140,210),130,(255,246,214),210); d=ImageDraw.Draw(im); d.ellipse([92,162,188,258],fill=(255,249,222))
    C.ridge(d,640,22,(200,170,140),50); C.ridge(d,715,14,(150,176,104),51); C.houses(d,800,1,50)
    d.rectangle([0,860,W,H],fill=(226,196,146))
    d=ImageDraw.Draw(im); direkli(d,210,985,480,230)
    im=golge(im,[(212,986),(690,986),(880,1090),(410,1090)]); d=ImageDraw.Draw(im)
    for x,y,h,sd in ((80,1060,360,1),(800,990,290,2)):
        im=golge(im,[(x-8,y),(x+8,y),(x+200,y+72),(x+180,y+78)],80); d=ImageDraw.Draw(im); C.palm(d,x,y,h,sd)
    # gölge çubuğu (güneş saati gibi) + taşlar
    im=golge(im,[(330,1196),(338,1196),(470,1232),(466,1238)],110); d=ImageDraw.Draw(im); d.rectangle([328,1106,340,1198],fill=(120,80,46))
    for a in range(0,200,33):
        x=334+150*math.cos(math.radians(a)); y=1196+44*math.sin(math.radians(a)); d.ellipse([x-14,y-9,x+14,y+9],fill=(168,150,130)); d.ellipse([x-10,y-9,x+6,y],fill=(196,180,160))
    C.birds(d,5,50); fin(im,'ali50.jpg')

# 51 — İstişare: çan, boru, bayrak, ateş
def s51():
    im=C.grad(W,H,[(0,(250,230,196)),(.55,(238,208,162)),(1,(212,172,122))]).convert('RGBA'); d=ImageDraw.Draw(im); r=random.Random(51)
    for y in range(0,560,56):
        off=0 if (y//56)%2 else 60
        for x in range(-off,W,120): c=228+r.randint(-8,8); d.rounded_rectangle([x+3,y+3,x+117,y+53],7,fill=(c,int(c*.9),int(c*.74)))
    d.rectangle([0,556,W,590],fill=(186,148,104))
    for x in (120,448,776): d.rectangle([x-20,0,x+20,580],fill=(128,90,56)); [d.line([(x-20,yy),(x+20,yy+10)],fill=(102,70,42),width=4) for yy in range(6,570,30)]
    d.rounded_rectangle([50,650,846,1200],34,fill=(216,186,122))
    for y in range(668,1196,22): d.line([(62,y),(834,y)],fill=(192,162,102),width=4)
    d.rounded_rectangle([50,650,846,1200],34,outline=(168,84,60),width=12)
    im=C.glow(im,(660,1010),150,(255,190,90),170); d=ImageDraw.Draw(im)
    # bayrak (desensiz)
    d.rectangle([196,400,210,850],fill=(122,82,48)); d.ellipse([188,386,218,416],fill=(206,160,84))
    d.polygon([(210,424),(300,410),(380,436),(450,420),(450,560),(380,578),(300,552),(210,566)],fill=(15,140,128)); d.polygon([(300,410),(380,436),(380,578),(300,552)],fill=(13,118,108))
    d.polygon([(150,860),(256,860),(236,816),(170,816)],fill=(168,150,130))
    # çan
    cx,cy=640,770
    d.arc([cx-26,cy-122,cx+26,cy-70],180,360,fill=(150,104,40),width=10)
    d.polygon([(cx-44,cy-60),(cx+44,cy-60),(cx+62,cy+50),(cx+92,cy+84),(cx-92,cy+84),(cx-62,cy+50)],fill=(214,164,66)); d.pieslice([cx-44,cy-100,cx+44,cy-20],180,360,fill=(214,164,66))
    d.polygon([(cx-30,cy-56),(cx-12,cy-56),(cx-22,cy+70),(cx-52,cy+70)],fill=(244,208,120)); d.ellipse([cx-18,cy+72,cx+18,cy+108],fill=(150,104,40)); d.rectangle([cx-92,cy+76,cx+92,cy+88],fill=(180,130,46))
    # boynuz boru
    n=60; L=[];Rr=[]
    for i in range(n+1):
        t=i/n; a=math.radians(200-150*t); R0=170; x=300+R0*math.cos(a); y=1130-R0*.95*math.sin(a); w=8+38*t**1.5
        L.append((x+w*math.cos(a),y-w*math.sin(a))); Rr.append((x-w*math.cos(a),y+w*math.sin(a)))
    d.polygon(L+Rr[::-1],fill=(226,196,150))
    for k in (14,30,45): d.line([L[k],Rr[k]],fill=(150,104,60),width=8)
    ex=(L[-1][0]+Rr[-1][0])/2; ey=(L[-1][1]+Rr[-1][1])/2; d.ellipse([ex-46,ey-22,ex+46,ey+22],fill=(150,104,60)); d.ellipse([ex-36,ey-15,ex+36,ey+15],fill=(84,54,32))
    # ateş (küçük mangal)
    for s,c in ((1,(234,104,40)),(.68,(250,170,60)),(.36,(255,232,150))):
        bx,by=660,1060; d.polygon([(bx-58*s,by),(bx-44*s,by-70*s),(bx-20*s,by-50*s),(bx,by-140*s),(bx+24*s,by-62*s),(bx+46*s,by-84*s),(bx+58*s,by)],fill=c)
    d.chord([576,1010,744,1130],0,180,fill=(128,84,58)); d.ellipse([576,1052,744,1088],outline=(96,60,40),width=8)
    fin(im,'ali51.jpg')

# 52 — Mescidin kapısından sokağa uzanan ışıklı yol
def s52():
    im=Image.new('RGBA',(W,H),(176,130,90,255)); d=ImageDraw.Draw(im)
    for row in range(0,34):
        for k in range(-1,9): B.kerpic(d,k*112+(56 if row%2 else 0),row*38,108,34,c=(190,142,98) if (row+k)%3 else (182,134,92))
    op=Image.new('L',(W,H),0); od=ImageDraw.Draw(op); od.rounded_rectangle([200,250,696,1120],240,fill=255); od.rectangle([200,600,696,1120],fill=255)
    di=B.sky_day(52); dd=ImageDraw.Draw(di); di=C.glow(di,(450,430),130,(255,246,214),220); dd=ImageDraw.Draw(di); dd.ellipse([405,385,495,475],fill=(255,249,222))
    C.ridge(dd,680,18,(200,170,140),52); C.ridge(dd,740,12,(150,176,104),53); C.houses(dd,830,2,52); dd.rectangle([0,960,W,H],fill=(226,196,146)); dd.polygon([(410,960),(486,960),(640,1130),(256,1130)],fill=(246,224,182))
    C.palm(dd,290,1010,250,3); C.palm(dd,620,1000,230,4); C.birds(dd,5,52)
    im=Image.composite(di.convert('RGBA'),im,op); d=ImageDraw.Draw(im)
    d.rounded_rectangle([186,236,710,1400],254,outline=(120,82,52),width=26)
    d.rectangle([0,1120,W,H],fill=(206,172,126)); 
    for y in range(1136,H,22): d.line([(0,y),(W,y)],fill=(190,156,110),width=4)
    m=Image.new('L',(W,H),0); ImageDraw.Draw(m).polygon([(214,1120),(682,1120),(820,H),(76,H)],fill=150); m=m.filter(ImageFilter.GaussianBlur(14)); l=Image.new('RGBA',(W,H),(255,236,180,0)); l.putalpha(m); im=Image.alpha_composite(im,l); d=ImageDraw.Draw(im)
    B.testi(d,90,1160,.9); B.sandal(d,770,1090,.9,(150,96,56)); B.sandal(d,820,1096,.9,(150,96,56))
    fin(im,'ali52.jpg')

# 53 — Gece penceresi: yıldızlar, hilal, minder, kandil
def s53():
    im=Image.new('RGBA',(W,H),(96,80,110,255)); d=ImageDraw.Draw(im); r=random.Random(53)
    for y in range(0,960,60):
        off=0 if (y//60)%2 else 60
        for x in range(-off,W,120): c=r.randint(-5,5); d.rounded_rectangle([x+3,y+3,x+117,y+57],7,fill=(112+c,94+c,124+c))
    op=Image.new('L',(W,H),0); od=ImageDraw.Draw(op); od.rounded_rectangle([210,120,686,800],238,fill=255); od.rectangle([210,400,686,800],fill=255)
    sk=C.grad(W,H,[(0,(22,28,78)),(.4,(52,58,124)),(.62,(112,96,158)),(1,(112,96,158))]).convert('RGBA'); sd=ImageDraw.Draw(sk); yildiz(sd,150,640,53); sk=hilal(sk,540,290,58,None); sd=ImageDraw.Draw(sk)
    for x,y in ((310,300),(390,210),(330,470),(600,470)):
        sd.polygon([(x,y-15),(x+4,y-4),(x+15,y),(x+4,y+4),(x,y+15),(x-4,y+4),(x-15,y),(x-4,y-4)],fill=(255,244,200))
    C.ridge(sd,690,14,(66,60,106),53); C.houses(sd,790,1,53,wall=(104,92,136),shade=(84,74,116),win=(255,214,140)); C.palm(sd,262,830,210,5)
    im=Image.composite(sk,im,op); d=ImageDraw.Draw(im); d.arc([196,106,700,610],180,360,fill=(70,50,62),width=24); d.rectangle([196,356,220,800],fill=(70,50,62)); d.rectangle([676,356,700,800],fill=(70,50,62)); 
    d.rectangle([150,790,746,842],fill=(84,60,66))
    d.rectangle([0,900,W,H],fill=(104,80,94))
    for y in range(916,H,24): d.line([(0,y),(W,y)],fill=(94,70,86),width=4)
    im=C.glow(im,(740,960),210,(255,190,100),190); d=ImageDraw.Draw(im)
    d.rounded_rectangle([90,1010,640,1130],44,fill=(46,110,120)); d.rounded_rectangle([90,1076,640,1130],26,fill=(36,90,100)); d.rounded_rectangle([110,950,270,1040],36,fill=(232,196,120)); d.rounded_rectangle([330,1000,646,1120],30,fill=(176,70,84))
    for x in range(360,640,48): d.line([(x,1006),(x,1116)],fill=(232,196,120),width=6)
    # kandil
    d.rectangle([706,1000,774,1150],fill=(92,62,48)); d.rectangle([680,990,800,1010],fill=(112,78,58)); d.chord([690,930,790,1010],0,180,fill=(206,140,80)); d.polygon([(786,962),(826,948),(790,982)],fill=(206,140,80)); d.ellipse([806,908,830,954],fill=(255,214,110)); d.ellipse([812,924,824,952],fill=(255,246,214))
    fin(im,'ali53.jpg')

# 54 — İlk ezan: gün doğumu, mescid, havaya yayılan altın halkalar (kapak ve durum görselinin sahnesi)
def s54():
    im=C.grad(W,H,[(0,(38,70,128)),(.3,(92,120,172)),(.48,(232,160,140)),(.6,(255,214,150)),(1,(255,214,150))]).convert('RGBA'); d=ImageDraw.Draw(im); yildiz(d,40,260,54)
    cx,cy=448,760
    im=C.glow(im,(cx,cy),250,(255,232,170),230)
    for i,r in enumerate((190,290,400,520,650)):
        l=Image.new('RGBA',(W,H),(0,0,0,0)); ImageDraw.Draw(l).arc([cx-r,cy-r,cx+r,cy+r],180,360,fill=(255,236,170,170-i*26),width=10-i); im=Image.alpha_composite(im,l)
    d=ImageDraw.Draw(im); d.ellipse([cx-80,cy-80,cx+80,cy+80],fill=(255,246,210))
    C.ridge(d,760,20,(150,104,120),54); C.ridge(d,810,12,(120,110,90),55)
    C.houses(d,880,2,54,wall=(226,186,150),shade=(186,140,118),win=(255,232,160))
    d.rectangle([0,1020,W,H],fill=(198,150,110))
    d.polygon([(400,1084),(496,1084),(660,H),(236,H)],fill=(234,194,144))
    direkli(d,214,1090,468,210,yer=(198,150,110)); d.polygon([(400,1084),(496,1084),(660,H),(236,H)],fill=(234,194,144)); d.rounded_rectangle([414,980,482,1090],32,fill=(255,226,150))
    for x in (300,596): im=C.glow(im,(x,1000),34,(255,220,140),220); d=ImageDraw.Draw(im); d.rounded_rectangle([x-14,976,x+14,1024],8,fill=(255,232,160))
    d.rounded_rectangle([414,980,482,1090],32,fill=(255,226,150))
    for x,y,h,sd in ((84,1150,380,1),(814,1160,390,2),(170,1080,230,3),(736,1080,240,4)): C.palm(d,x,y,h,sd)
    r=random.Random(5)
    for _ in range(9):
        x,y=r.randint(120,780),r.randint(300,560); d.line([(x-14,y-6),(x,y+4),(x+14,y-6)],fill=(70,60,90),width=4)
    fin(im,'ali54.jpg')

# 55 — Seher: yüksek evin damı, ufukta ilk ışık
def s55():
    im=C.grad(W,H,[(0,(20,26,74)),(.35,(48,62,122)),(.55,(150,120,160)),(.66,(250,190,140)),(1,(250,190,140))]).convert('RGBA'); d=ImageDraw.Draw(im); yildiz(d,90,520,55); im=hilal(im,190,230,50,None); im=C.glow(im,(660,820),210,(255,224,160),170); d=ImageDraw.Draw(im)
    C.ridge(d,810,16,(96,80,122),55); C.houses(d,920,3,55,wall=(140,116,146),shade=(112,92,124),win=(255,214,140))
    # yüksek ev (kerpiç)
    for row in range(0,22):
        for k in range(0,5): B.kerpic(d,40+k*84+(0 if row%2 else 0),540+row*36,82,33,c=(172,126,106) if (row+k)%2 else (164,118,100))
    d.rectangle([24,512,478,546],fill=(128,90,72)); 
    d.rectangle([34,488,468,514],fill=(150,108,88)); d.line([(34,488),(468,488)],fill=(190,146,120),width=5)
    for x,y in ((120,640),(330,640),(120,820),(330,820)):
        im=C.glow(im,(x+25,y+40),40,(255,210,130),170 if y>700 else 60); d=ImageDraw.Draw(im); d.rounded_rectangle([x,y,x+50,y+84],22,fill=(255,222,150) if y>700 else (92,72,96))
    d.rounded_rectangle([206,1060,292,1332],36,fill=(84,60,62))
    d.rectangle([0,1196,W,H],fill=(120,92,104)); C.palm(d,800,1230,360,7); C.palm(d,640,1216,220,8)
    fin(im,'ali55.jpg')

if __name__=='__main__':
    for f in (s50,s51,s52,s53,s54,s55): f()
