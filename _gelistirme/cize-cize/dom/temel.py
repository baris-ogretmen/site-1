from fontTools.ttLib import TTFont
from fontTools.pens.ttGlyphPen import TTGlyphPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.transformPen import TransformPen
from fontTools import subset
f=TTFont('node_modules/@fontsource/abeezee/files/abeezee-latin-400-normal.woff2');cm=f.getBestCmap();gs=f.getGlyphSet()
print([hex(k) for k in(0xb8,0x2d8,0x2d9,0xb7,0xa8) if k in cm],'glyf' in f)
def b(n):
    p=BoundsPen(gs);gs[n].draw(p);return p.bounds
yeni={}
def yap(taban,ek):
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    pen=TTGlyphPen(None);r=DecomposingRecordingPen(gs);gs[taban].draw(r);r.replay(pen);ek(pen);return pen.glyph()
def nokta(cx,y,r):
    def e(p):p.moveTo((cx-r,y));p.lineTo((cx-r,y+2*r));p.lineTo((cx+r,y+2*r));p.lineTo((cx+r,y));p.closePath()
    return e
def breve(cx,y,w,h,k):
    def e(p):
        p.moveTo((cx-w,y+h));p.lineTo((cx-w+k,y+h));p.qCurveTo((cx-w+k,y+k),(cx,y+k));p.qCurveTo((cx+w-k,y+k),(cx+w-k,y+h));p.lineTo((cx+w,y+h));p.qCurveTo((cx+w,y),(cx,y));p.qCurveTo((cx-w,y),(cx-w,y+h));p.closePath()
    return e
def cedil(cx):
    ced=cm[0xb8];B=b(ced);c=(B[0]+B[2])/2
    def e(p):
        from fontTools.pens.recordingPen import DecomposingRecordingPen
        r=DecomposingRecordingPen(gs);gs[ced].draw(r);r.replay(TransformPen(p,(1,0,0,1,cx-c,0)))
    return e
i=b(cm[ord('i')]);noktaR=(i[2]-i[0])/2
def M(n):x=b(cm[ord(n)]);return (x[0]+x[2])/2,x
top=b(cm[ord('g')])[3]
ek={'ğ':('g',breve(M('g')[0],top+70,125,110,62)),'Ğ':('G',breve(M('G')[0],M('G')[1][3]+60,150,120,66)),'İ':('I',nokta(M('I')[0],M('I')[1][3]+70,noktaR*.95)),'ş':('s',cedil(M('s')[0])),'Ş':('S',cedil(M('S')[0]))}
sira=f.getGlyphOrder()[:]
for h,(t,e) in ek.items():
    n='tr%04X'%ord(h);g=yap(cm[ord(t)],e);sira.append(n);f.setGlyphOrder(sira);f['glyf'][n]=g;f['hmtx'][n]=f['hmtx'][cm[ord(t)]]
    for tb in f['cmap'].tables:
        if tb.isUnicode():tb.cmap[ord(h)]=n
o=subset.Options();o.layout_features=[];o.hinting=False;s=subset.Subsetter(o);s.populate(unicodes=[ord(c) for c in ek]);s.subset(f);f.flavor='woff2';f.save('ttf/temel-ext.woff2')
