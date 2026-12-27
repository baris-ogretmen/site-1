"""Canlanan Hikâye birleştiricisi: ışıklı 3B sahne + kitabın resimlerinden kuklalar"""
import cv2,numpy as np,json,math,os
W,H=1600,900; KOK='/home/user/w/'
cv2.setNumThreads(1)
kis=lambda x,a=0.,b=1.:max(a,min(b,x))
sg=lambda t,a,b:kis((t-a)/max(b-a,1e-6))
def sm(t,a,b): u=sg(t,a,b); return u*u*(3-2*u)
def gur(x,sd=0):
    i=math.floor(x); f=x-i; u=f*f*(3-2*f); h=lambda n:(math.sin((n+sd*57.3)*127.1+311.7)*43758.5453)%1; return (h(i)*(1-u)+h(i+1)*u)*2-1
def ayna(P,x): return P
# ---------- sahne (plaka) ----------
class Plaka:
    def __init__(s,ad,doy=1.25,sicak=(.86,.98,1.10),gama=1.12,bul=0):
        im=cv2.imread(f'{KOK}pl/{ad}.png',-1); im=(im[...,:3].astype(np.float32)/(65535 if im.dtype==np.uint16 else 255)); im=im**gama; g=im.mean(2,keepdims=True); im=np.clip((g+(im-g)*doy)*np.float32(sicak),0,1.2)
        for x0,x1,y1,dx in {'ev':((508,546,134,70),(955,995,134,-75)),'kapi':((455,496,146,-70),(1005,1045,146,70))}.get(ad if ad=='ev' else ad[:4],()): # duvar ek yerleri kapatılır
            k=im.shape[1]/1500; x0,x1,y1,dx=[int(v*k) for v in(x0,x1,y1,dx)]; f=int(9*k); w=np.zeros((y1,x1-x0+2*f),np.float32); w[:,f:-f]=1; w=cv2.blur(w,(2*f+1,1))[...,None]; im[:y1,x0-f:x1+f]=im[:y1,x0-f:x1+f]*(1-w)+im[:y1,x0-f+dx:x1+f+dx]*w
        if bul: im=cv2.GaussianBlur(im,(0,0),bul)
        s.im=im.astype(np.float32); s.h,s.w=im.shape[:2]; p=f'{KOK}pl/{ad}_z.npy'
        z=np.load(p) if os.path.exists(p) else np.full((s.h,s.w),10,np.float32); z=np.minimum(z,3000); s.k=4; s.z=cv2.resize(z,(s.w//4,s.h//4),interpolation=cv2.INTER_NEAREST); s.iz=cv2.GaussianBlur(1/s.z,(0,0),1.2)
        s.f=json.load(open(f'{KOK}pl/{ad}.json'))['f']
    def bak(s,dx=0,dy=0,dz=0,zoom=1.12,px=0,py=0,roll=0,w=W,h=H):
        """kamera (dx sağa, dy yukarı, dz ileri; metre) + kadraj; derinliğe göre gerçek paralaks"""
        q=4; gx,gy=np.meshgrid((np.arange(0,w+q,q)-w/2),(np.arange(0,h+q,q)-h/2)); 
        if roll: c,n=math.cos(roll),math.sin(roll); gx,gy=gx*c-gy*n,gx*n+gy*c
        r=(s.w/w)/zoom; ox=(gx*r+px).astype(np.float32); oy=(gy*r+py).astype(np.float32); sx,sy=ox.copy(),oy.copy()
        if dx or dy or dz:
            for _ in range(5):
                iz=cv2.remap(s.iz,(sx+s.w/2)/s.k,(sy+s.h/2)/s.k,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE); m=1/np.maximum(1-dz*iz,.12)
                X=(sx-dx*s.f*iz)*m; Y=(sy+dy*s.f*iz)*m; sx+=(ox-X)*np.minimum(1,1/m); sy+=(oy-Y)*np.minimum(1,1/m)
        mx=cv2.resize(sx+s.w/2,None,fx=q,fy=q,interpolation=cv2.INTER_LINEAR)[:h,:w]; my=cv2.resize(sy+s.h/2,None,fx=q,fy=q,interpolation=cv2.INTER_LINEAR)[:h,:w]
        # resize yarım piksel kayması önemsiz
        return cv2.remap(s.im,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REFLECT)
# ---------- kukla ----------
def isikla(S,yon=(-.55,-.55,.63),guc=.55,cizgi=.55,kenar=.30,yuz=None):
    c=S[...,:3].astype(np.float32)/255; a=S[...,3].astype(np.float32)/255; L=c.mean(2)
    k=cv2.getStructuringElement(2,(11,11)); bh=np.clip(cv2.morphologyEx(L,cv2.MORPH_CLOSE,k)-L,0,1); s=np.full_like(L,cizgi)
    if yuz:
        for (x0,y0,x1,y1) in yuz: s[y0:y1,x0:x1]=cizgi*.25
        s=cv2.GaussianBlur(s,(0,0),6)
    yk=cv2.blur(cv2.dilate(c,k),(5,5)); m=(np.clip(bh*2.2,0,1)*s)[...,None]; c=c*(1-m)+yk*.86*m
    d=cv2.distanceTransform((a>.5).astype(np.uint8),2,5); R=max(d.max()*.8,20); hh=np.sqrt(np.clip(1-(1-np.clip(d/R,0,1))**2,0,1))*R*.9; hh=cv2.GaussianBlur(hh,(0,0),26)*1.15+cv2.GaussianBlur(L,(0,0),5)*20
    gx=cv2.Sobel(hh,5,1,0,ksize=5)/128*4; gy=cv2.Sobel(hh,5,0,1,ksize=5)/128*4; n=np.sqrt(gx*gx+gy*gy+1); l=np.float32(yon)/np.linalg.norm(yon); nl=(-gx*l[0]-gy*l[1]+l[2])/n
    gm=np.full_like(L,guc)
    for (x0,y0,x1,y1) in (yuz or []): gm[y0:y1,x0:x1]=guc*.35
    gm=cv2.GaussianBlur(gm,(0,0),14); sh=1-gm*.38+gm*np.clip(nl,-.2,1)*.82; yu=np.linspace(1,.0,L.shape[0],dtype=np.float32)[:,None]
    isik=np.dstack([sh*.93+.02*yu,sh*.98,sh*1.05]); c=c*isik
    rim=np.clip(nl-.80,0,1)*4*np.clip(1-d/26,0,1)*(a>.3); rim=cv2.GaussianBlur(rim.astype(np.float32),(0,0),1.5)*kenar; c=c+rim[...,None]*np.float32([.45,.72,.95])
    rs=np.random.RandomState(3).normal(0,1,L.shape).astype(np.float32); c*=1+cv2.GaussianBlur(rs,(0,0),1.1)[...,None]*.035
    return np.dstack([np.clip(c,0,1.3)*a[...,None],a]).astype(np.float32)   # önçarpımlı
def yumusak(sh,P,b,k=4):
    m=np.zeros((sh[0]//k+1,sh[1]//k+1),np.uint8); cv2.fillPoly(m,[np.int32(np.array(P)/k)],255); return cv2.GaussianBlur(m,(0,0),max(b/k,.5)).astype(np.float32)/255
class Kukla:
    """kemik: ad -> (maske çokgeni [özgün resim koordinatı], eksen, yumuşaklık)"""
    def __init__(s,ad,kemik={},yuz=(),yama={},**isk):
        S=cv2.copyMakeBorder(cv2.imread(f'{KOK}sp/{ad}.png',-1),120,120,120,120,cv2.BORDER_CONSTANT,value=0); s.o=np.load(f'{KOK}sp/{ad}.npy').astype(float)-60; T=lambda P:[((x-s.o[0])*2,(y-s.o[1])*2) for x,y in P]; s.T=T; s.S=S
        yz=[tuple(int(max(0,v)) for v in (*T([(a,b)])[0],*T([(c,d)])[0])) for a,b,c,d in yuz]; s.isk=isk; s.yz=yz
        s.im=isikla(S,yuz=yz,**isk); s.h,s.w=S.shape[:2]; s.km={k:(yumusak((s.h,s.w),T(P),b*2),T([e])[0]) for k,(P,e,b) in kemik.items()}
        s.ayak=np.where(S[...,3].max(1)>128)[0][-1]
    def yamala(s,ad,fn):
        """yüz yaması: göz kapağı / açık ağız dokusu"""
        S=s.S.copy(); fn(S,s.T); im=isikla(S,yuz=s.yz,**s.isk); f=np.abs(im-s.im).max(2)>.004; ys,xs=np.where(f)
        if not len(ys): return
        y0,y1,x0,x1=ys.min(),ys.max()+1,xs.min(),xs.max()+1; s.__dict__.setdefault('ym',{})[ad]=(y0,y1,x0,x1,im[y0:y1,x0:x1].copy())
    def kapaksinir(s,k,fark):
        q=s.__dict__.setdefault('ks',{})
        if k not in q:
            f=fark[...,0]>.25; h=f.shape[0]; v=f.any(0); u=np.where(v,f.argmax(0),0).astype(np.float32); a=np.where(v,h-f[::-1].argmax(0),0).astype(np.float32); g=v.astype(np.float32); n=np.maximum(cv2.blur(g[None],(9,1))[0],1e-3); q[k]=(cv2.blur(u[None],(9,1))/n,cv2.blur(a[None],(9,1))/n); q[k]=tuple(z[...,None] for z in q[k])
        return q[k]
    def doku(s,yama):
        a=[(k,v) for k,v in yama.items() if v>.02 and k in getattr(s,'ym',{})]
        if not a: return s.im
        im=s.im.copy()
        for k,v in a:
            y0,y1,x0,x1,p=s.ym[k]
            if k in('agoz','bgoz','goz') and v<.985: # göz kapağı yukarıdan iner
                e=im[y0:y1,x0:x1]; fark=np.clip(np.abs(p-e)[...,:3].max(2)*9,0,1)[...,None]; r=np.arange(y1-y0,dtype=np.float32)[:,None,None]; ust,alt=s.kapaksinir(k,fark); k_=ust+v*(alt-ust); m=np.clip((k_-r)/3,0,1); c=np.clip(1-np.abs(k_-r-1.5)/3,0,1)*fark*.6; e=e*(1-m)+p*m; e[...,:3]*=1-c; im[y0:y1,x0:x1]=e; continue
            im[y0:y1,x0:x1]=im[y0:y1,x0:x1]*(1-v)+p*v
        return im
    def ciz(s,x,y,b,poz={},yama={},f=1,don=0,w=W,h=H,ay=None,nefes=0,ic=None):
        """x,y: ayak noktası (ekran), b: özgün resim pikseli başına ekran pikseli; poz: kemik->(açı,dx,dy,ölçek)"""
        k=b/2; ay=s.ayak if ay is None else (ay-s.o[1])*2; ax=s.w/2 if ic is None else (ic-s.o[0])*2
        g_=(s.w-240)*k*.70+20+s.h*k*(.32 if ('bust' in poz or abs(don)>.02) else .04); x0=int(max(0,x-g_)); x1=int(min(w,x+g_)); y0=int(max(0,y-(ay-120)*k*1.10-20)); y1=int(min(h,y+(s.h-ay-120)*k+40))
        if x1<=x0+4 or y1<=y0+4: return None
        q=4; gx,gy=np.meshgrid(np.arange(x0,x1+q,q,dtype=np.float32)-x,np.arange(y0,y1+q,q,dtype=np.float32)-y)
        if don: c,n=math.cos(-don),math.sin(-don); gx,gy=gx*c-gy*n,gx*n+gy*c
        u=gx*f/k+ax; v=gy/k+ay
        if nefes: v=v+(v-ay)*nefes*.006; 
        dx=np.zeros_like(u); dy=np.zeros_like(u)
        for ad,p in poz.items():
            m,e=s.km[ad]; a,tx,ty,o=(list(p)+[0,0,0,1][len(p):]); 
            if abs(a)<1e-5 and abs(tx)<1e-3 and abs(ty)<1e-3 and abs(o-1)<1e-4: continue
            uu,vv=(u-dx).astype(np.float32),(v-dy).astype(np.float32)
            ww=cv2.remap(m,uu/4,vv/4,cv2.INTER_LINEAR,borderValue=0); c,n=math.cos(-a)/o,math.sin(-a)/o; ru,rv=uu-e[0]-tx*2,vv-e[1]-ty*2
            su,sv=ru*c-rv*n+e[0],ru*n+rv*c+e[1]
            # ağırlığı kaynakta yeniden oku (daha doğru)
            w2=cv2.remap(m,((uu+(su-uu)*ww)/4).astype(np.float32),((vv+(sv-vv)*ww)/4).astype(np.float32),cv2.INTER_LINEAR,borderValue=0); ww=np.maximum(ww,w2)*.5+w2*.5
            dx=dx+(uu-su)*ww; dy=dy+(vv-sv)*ww
        bu=lambda m:cv2.resize(m.astype(np.float32),(m.shape[1]*q,m.shape[0]*q))[:y1-y0,:x1-x0]; mx=bu(u-dx); my=bu(v-dy)
        im=s.doku(yama)
        if k<.62: # küçülürken örtüşme olmasın
            r=2; im=cv2.resize(im,(s.w//r,s.h//r),interpolation=cv2.INTER_AREA); mx=mx/r;my=my/r
        return (x0,y0,cv2.remap(im,mx,my,cv2.INTER_LINEAR,borderMode=cv2.BORDER_CONSTANT,borderValue=0))
def golge(P,K,y,egim=(1.5,.20),koyu=.6,yum=5,renk=(.55,.40,.30),bol=None):
    """gövdeden zemine düşen güneş gölgesi: y=ayak çizgisi; bol=[(x0,x1,y)] ayrı ayak çizgileri"""
    if K is None: return P
    x0,y0,im=K; h,w=P.shape[:2]; g=np.zeros((h,w),np.float32)
    for (a0,a1,yy) in (bol or [(0,w,y)]):
        a=im[...,3].copy(); a[:,:max(0,int(a0-x0))]=0; a[:,max(0,int(a1-x0)):]=0; M=np.float32([[1,-egim[0],x0+egim[0]*(yy-y0)],[0,egim[1],yy-egim[1]*(yy-y0)]]); g=np.maximum(g,cv2.warpAffine(a,M,(w,h)))
    g=cv2.GaussianBlur(g,(0,0),yum)*.75+cv2.GaussianBlur(g,(0,0),yum*3)*.25; P*=1-(g*koyu)[...,None]*(1-np.float32(renk)); return P
def temas(P,x,y,rx,ry,koyu=.5):
    h,w=P.shape[:2]; m=int(ry*2+16); x0,x1,y0,y1=(int(max(0,x-rx-m))//4*4,int(min(w,x+rx+m)),int(max(0,y-ry-m))//4*4,int(min(h,y+ry+m)))
    if x1-x0<8 or y1-y0<8: return P
    g=np.zeros(((y1-y0+3)//4,(x1-x0+3)//4),np.float32); cv2.ellipse(g,(int(x/4)-x0//4,int(y/4)-y0//4),(max(1,int(rx/4)),max(1,int(ry/4))),0,0,360,1,-1); g=cv2.resize(cv2.GaussianBlur(g,(0,0),max(1,ry/7)),(g.shape[1]*4,g.shape[0]*4))[:y1-y0,:x1-x0]; P[y0:y1,x0:x1]*=1-(g*koyu)[...,None]*np.float32([.55,.66,.75]); return P
def koy(P,K,ton=(1,1,1),isik=1.,bul=0,sis=0,sisR=(.80,.86,.90),alfa=1):
    if K is None: return P
    x0,y0,im=K; 
    if bul: im=cv2.GaussianBlur(im,(0,0),bul)
    h,w=im.shape[:2]; a=im[...,3:]*alfa; c=im[...,:3]*alfa*np.float32(ton)*isik
    if sis: c=c*(1-sis)+a*np.float32(sisR)*sis
    P[y0:y0+h,x0:x0+w]=P[y0:y0+h,x0:x0+w]*(1-a)+c; return P
# ---------- hava ----------
_toz=np.random.RandomState(7).rand(400,6)
def toz(P,t,n=120,hiz=60,renk=(.55,.78,1.),guc=.5,by=(0,1),boy=1.):
    h,w=P.shape[:2]; k=2; g=np.zeros((h//k,w//k),np.float32)
    for r in _toz[:n]:
        z=.35+r[2]; x=((r[0]*w*1.3+t*hiz*z*(.7+r[3]))%(w*1.3))-w*.15; y=h*(by[0]+(by[1]-by[0])*r[1])+math.sin(t*(.6+r[4])+r[5]*9)*22*z; q=.35+.65*abs(math.sin(t*(.8+r[3])+r[4]*7)); cv2.circle(g,(int(x/k*16),int(y/k*16)),int(max(.6,z*1.7*boy)*16),float(q*guc*z),-1,cv2.LINE_AA,4)
    g=cv2.GaussianBlur(g,(0,0),1.1); P+=cv2.resize(g,(w,h))[...,None]*np.float32(renk); return P
def kumruzgar(P,t,y0,y1,guc=.25,hiz=420,renk=(.52,.74,.95),sd=0):
    """yer hizasında sürüklenen kum perdesi"""
    h,w=P.shape[:2]
    if not hasattr(kumruzgar,'d'):
        r=np.random.RandomState(5).rand(128,512).astype(np.float32); r=sum(cv2.resize(cv2.GaussianBlur(r,(0,0),s),(2048,512))*a for s,a in((1.5,.5),(4,1.),(10,2.))); r=(r-r.min())/(r.max()-r.min()); kumruzgar.d=cv2.GaussianBlur(np.clip((r-.5)*3,0,1),(0,0),sigmaX=26,sigmaY=1.3)
    d=kumruzgar.d; yy=np.arange(y0,y1,dtype=np.float32); xx=np.arange(w,dtype=np.float32); gx,gy=np.meshgrid(xx,yy); u=(gy-y0)/(y1-y0); m=cv2.remap(d,((gx-t*hiz*(.5+u))*(1.1-.5*u)+sd*300)%2047,(gy*1.2+math.sin(t*.7)*12+sd*90)%511,cv2.INTER_LINEAR); m*=np.sin(np.pi*np.clip(u,0,1))**.8*guc; m=m[...,None]; P[y0:y1]=P[y0:y1]*(1-m)+np.float32(renk)*m; return P
_vin=None
def bitir(P,t,ton=(1,1,1),kontrast=1.06,isilti=.16,vin=.26,gren=.012,pozlama=1.,doy=1.08):
    global _vin
    h,w=P.shape[:2]; P=np.clip(P*np.float32(ton)*pozlama,0,None)
    s=cv2.resize(np.clip(P-.72,0,1),(w//8,h//8),interpolation=cv2.INTER_AREA); s=cv2.GaussianBlur(s,(0,0),9); P=P+cv2.resize(s,(w,h))*isilti*3
    g=P.mean(2,keepdims=True); P=g+(P-g)*doy; P=(P-.5)*kontrast+.5
    if _vin is None or _vin.shape[:2]!=(h,w): yy,xx=np.mgrid[-1:1:h*1j,-1:1:w*1j]; _vin=(np.clip((xx**2*.8+yy**2*.9),0,2)**1.4)[...,None].astype(np.float32)
    P=P*(1-vin*_vin*.62); r=np.random.RandomState(int(t*1000)%99991); P=P+cv2.resize(r.normal(0,gren,(h//2,w//2)).astype(np.float32),(w,h))[...,None]
    P=np.where(P>.86,.86+(1-np.exp(-(P-.86)/.16))*.14,P); return np.clip(P,0,1)
def yaz(P,yol): cv2.imwrite(yol,(P*255).astype(np.uint8))
