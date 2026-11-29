import sys
from PIL import Image, ImageDraw, ImageFont, ImageFilter
SITE=sys.argv[1]
w,h=1080,1350
src=Image.open(f'{SITE}/ali2.jpg').convert('RGB')
sc=max(w/src.width,h/src.height); src=src.resize((int(src.width*sc),int(src.height*sc)),Image.LANCZOS)
x0=(src.width-w)//2; c=src.crop((x0,0,x0+w,h)); top=c.getpixel((w//2,2)); im=Image.new('RGB',(w,h),top); im.paste(c,(0,95))
for yy in range(95):
    ImageDraw.Draw(im).line([(0,yy),(w,yy)],fill=top)
# üst ve alt koyulaştırma
ov=Image.new('RGBA',(w,h),(0,0,0,0)); d=ImageDraw.Draw(ov)
for y in range(560):
    a=int(170*(1-y/560)**1.4); d.line([(0,y),(w,y)],fill=(30,40,90,a))
for y in range(1080,h):
    a=int(200*((y-1080)/(h-1080))**1.2); d.line([(0,y),(w,y)],fill=(60,30,15,a))
im=Image.alpha_composite(im.convert('RGBA'),ov)
d=ImageDraw.Draw(im)
F='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def yaz(t,y,size,fill,stroke=(70,36,20),sw=8):
    f=ImageFont.truetype(F,size); bw=d.textlength(t,font=f)
    d.text(((w-bw)/2+4,y+5),t,font=f,fill=(0,0,0,110),stroke_width=sw,stroke_fill=(0,0,0,80))
    d.text(((w-bw)/2,y),t,font=f,fill=fill,stroke_width=sw,stroke_fill=stroke)
yaz('BEN ALİ',70,170,(255,248,230))
# rozet
f=ImageFont.truetype(F,40); t='1. KİTAP'; bw=d.textlength(t,font=f)
d.rounded_rectangle([(w-bw)/2-28,272,(w+bw)/2+28,334],radius=31,fill=(255,205,100),outline=(120,70,40),width=4)
d.text(((w-bw)/2,280),t,font=f,fill=(70,36,20))
yaz('AMCAMIN OĞLUNUN EVİNE',360,58,(255,205,100))
f=ImageFont.truetype(F,34); t='Nebevi Eğitim Modeline Uygun · Barış İlkan'; bw=d.textlength(t,font=f)
d.text(((w-bw)/2,1218),t,font=f,fill=(255,248,230),stroke_width=4,stroke_fill=(70,36,20))
f=ImageFont.truetype(F,30); t='baris-ogretmen.github.io/site-1'; bw=d.textlength(t,font=f)
d.text(((w-bw)/2,1275),t,font=f,fill=(255,215,120),stroke_width=3,stroke_fill=(70,36,20))
im.convert('RGB').save(f'{SITE}/gorseller/ben-ali-1-kapak.png',optimize=True)
