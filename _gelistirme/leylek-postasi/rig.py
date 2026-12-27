import cv2,numpy as np,os
from scipy.interpolate import LinearNDInterpolator
from scipy import ndimage as nd
os.makedirs('kare',exist_ok=True)
def oku(f):
    s=cv2.imread(f'kesik/{f}.png',-1).astype(np.float32)/255; s[...,:3]*=s[...,3:]; return s   # önçarpımlı
def yaz(p,s):
    a=s[...,3:]; c=np.where(a>1e-3,s[...,:3]/np.maximum(a,1e-3),0); cv2.imwrite(p,(np.dstack([c,a]).clip(0,1)*255+.5).astype(np.uint8))
def ust(alt,u): return u+alt*(1-u[...,3:])
def pol(sh,p,y=1.2):
    m=np.zeros(sh[:2],np.uint8); cv2.fillPoly(m,[np.array(p,np.int32)],255); return cv2.GaussianBlur(m,(0,0),y).astype(np.float32)/255
def ss(a,b,x): t=np.clip((x-a)/(b-a),0,1); return t*t*(3-2*t)
def rot(p,c,d): 
    d=np.deg2rad(d);x,y=p[...,0]-c[0],p[...,1]-c[1];return np.stack([c[0]+x*np.cos(d)-y*np.sin(d),c[1]+x*np.sin(d)+y*np.cos(d)],-1)
def sil(s,p,boya=None):   # küçük alanı komşu tüyle düzelt
    a=(s[...,3]*255).astype(np.uint8);c=(s[...,:3]*255).clip(0,255).astype(np.uint8);m=np.zeros(a.shape,np.uint8);cv2.fillPoly(m,[np.array(p,np.int32)],255)
    c2=cv2.inpaint(c,m,5,cv2.INPAINT_TELEA).astype(np.float32)/255; k=cv2.GaussianBlur(m,(0,0),1)[...,None]/255.
    s=s.copy();s[...,:3]=s[...,:3]*(1-k)+c2*s[...,3:]*k;return s
# ---------------- ASLAN ----------------
A=oku('aslan_yuru')
A=sil(A,[(236,240),(262,246),(258,262),(236,262)])
GY=414
B=dict( # p: maske, h: kalça, d: diz, b: bilek, bas: rampanın başı
 AY=dict(p=[(131,195),(200,190),(214,225),(200,262),(172,300),(135,335),(118,372),(134,400),(134,424),(80,424),(82,330),(100,316),(118,295),(131,250)],h=(165,205),d=(112,325),b=(103,392),r=(20,105),far=0),
 AU=dict(p=[(196,276),(232,240),(256,250),(260,262),(244,312),(224,345),(232,380),(268,392),(270,420),(214,420),(176,352),(192,300)],h=(226,240),d=(200,345),b=(236,396),r=(5,60),far=1),
 OY=dict(p=[(388,215),(440,215),(446,262),(432,300),(416,360),(410,386),(432,396),(434,424),(374,424),(370,366),(384,330),(386,292),(404,280),(400,250)],h=(418,205),d=(402,300),b=(394,392),r=(35,110),far=0),
 OU=dict(p=[(462,262),(530,262),(548,310),(572,368),(616,390),(620,424),(560,424),(526,384),(492,326),(470,296)],h=(500,240),d=(532,335),b=(578,398),r=(10,70),far=1))
def bacak(k,uH,uD,uB,dy):
    q=B[k];m=pol(A.shape,q['p']);src=A*m[...,None]
    ys,xs=np.where(src[...,3]>.004);y0,y1,x0,x1=ys.min()-2,ys.max()+3,xs.min()-2,xs.max()+3
    gx,gy=np.meshgrid(np.arange(x0,x1,3.),np.arange(y0,y1+3,3.));P=np.stack([gx,gy],-1)
    h,d,b=[np.array(q[i],float) for i in 'hdb']
    e=(b-h)/np.linalg.norm(b-h);t=((P-h)*e).sum(-1)
    w1=ss(q['r'][0],q['r'][1],t);e2=(b-d)/np.linalg.norm(b-d);t2=((P-d)*e2).sum(-1);w2=ss(-22,24,t2);t3=((P-b)*e2).sum(-1);w3=ss(-12,10,t3)
    X=rot(P,b,0)
    # önce bilek, sonra diz, sonra kalça
    R=lambda p,c,ac,w: p+(rot(p,c,ac)-p)*w[...,None]
    X=R(X,b,uB,w3);X=R(X,d,uD,w2);X=R(X,h,uH,w1)
    X[...,1]+=dy*ss(q['r'][0],q['r'][0]+150,t)
    return src,P,X,w1
def tara(src,P,X,sh):
    # ileri haritayı üçgenlerle çiz: ters harita
    f=LinearNDInterpolator(X.reshape(-1,2),P.reshape(-1,2))
    x0,y0=np.floor(X.reshape(-1,2).min(0)).astype(int);x1,y1=np.ceil(X.reshape(-1,2).max(0)).astype(int)
    x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,sh[1]-1),min(y1,sh[0]-1)
    gx,gy=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));I=f(np.stack([gx,gy],-1).astype(float));I=np.nan_to_num(I,nan=-50).astype(np.float32)
    o=np.zeros(sh,np.float32);o[y0:y1+1,x0:x1+1]=cv2.remap(src,I[...,0],I[...,1],cv2.INTER_LINEAR,borderValue=0);return o
def aslan(N=16):
    sh=A.shape;gov=A.copy()
    for k in B:
        q=B[k];m=pol(sh,q['p'],1.5);h,b=np.array(q['h'],float),np.array(q['b'],float);e=(b-h)/np.linalg.norm(b-h);yy,xx=np.mgrid[:sh[0],:sh[1]]
        t=(xx-h[0])*e[0]+(yy-h[1])*e[1]; m=np.maximum(m,(cv2.dilate((m>.05).astype(np.float32),np.ones((9,9)))*ss(q['r'][1],q['r'][1]+15,(xx-h[0])*e[0]+(yy-h[1])*e[1])));kes=m*ss(q['r'][0]+(4 if q['far'] else 14),q['r'][0]+(16 if q['far'] else 40),t); gov*=(1-kes)[...,None]
    faz=dict(AY=0,OY=.25,AU=.5,OU=.75);out=[]
    dinlen={k:np.rad2deg(np.arctan2(B[k]['b'][0]-B[k]['h'][0],B[k]['b'][1]-B[k]['h'][1])) for k in B}
    for n in range(N):
        kat={}
        for k in B:
            on=k[0]=='O';u=(n/N+faz[k])%1;D=.62;GEN=17 if on else 16;mer=6 if on else -2
            if u<D: s=u/D;ac=mer+GEN*(1-2*s);diz=0;kal=0
            else: s=(u-D)/(1-D);ac=mer-GEN+2*GEN*ss(0,1,s);diz=np.sin(np.pi*min(1,s*1.08))*(38 if on else 34);kal=np.sin(np.pi*s)
            uH=-(ac-dinlen[k])            # ekranda + saat yönü, ileri = sağ
            uD=diz; uB=-diz*.55+(-(uH) if u<D else -uH*.6)
            src,P,X,w=bacak(k,uH,uD,uB,0)
            m=src[np.clip(P[...,1].astype(int),0,sh[0]-1),np.clip(P[...,0].astype(int),0,sh[1]-1),3]>.3
            alt=X[...,1][m].max();hedef=GY-kal*13;src,P,X,w=bacak(k,uH,uD,uB,hedef-alt)
            o=tara(src,P,X,sh); 
            if B[k]['far']: o[...,:3]*=.80
            kat[k]=o
        f=np.zeros(sh,np.float32)
        for k in('AU','OU'): f=ust(f,kat[k])
        f=ust(f,gov)
        for k in('AY','OY'): f=ust(f,kat[k])
        # gövde salınımı: baş ve kuyruk
        yy,xx=np.mgrid[:sh[0],:sh[1]].astype(np.float32);ph=2*np.pi*n/N
        dyy=ss(380,560,xx)*ss(330,230,yy)*2.6*np.sin(2*ph)+ss(420,150,yy)*1.6*np.sin(2*ph+1)
        tw=ss(135,40,xx)*ss(190,330,yy);dxx=tw*9*np.sin(ph)
        f=cv2.remap(f,(xx-dxx).astype(np.float32),(yy-dyy).astype(np.float32),cv2.INTER_LINEAR,borderValue=0);out.append(f)
    return out
# ---------------- Kanat / yüzgeç: kökten uca bükülen şerit ----------------
def kanat(kat,A0,yon,L,al,bk,egim,xk=1.,sh=None,kay=(0,0),olc=1.):
    # yon: kökten uca birim yön (kaynakta). al: kök açısı (derece, + yukarı), bk: uçtaki gecikme
    H,W=int(L*1.12)+30,int(L*2.4);ac=np.arctan2(yon[0],-yon[1])       # yön -> yukarı
    c,s=np.cos(-ac),np.sin(-ac);M=np.array([[c,-s,W/2-(c*A0[0]-s*A0[1])],[s,c,H-30-(s*A0[0]+c*A0[1])]],np.float32)
    D=cv2.warpAffine(kat,M,(W,H),flags=cv2.INTER_CUBIC);kok=H-30
    h=np.arange(-28,H-31).astype(float);a=np.deg2rad(al-bk*np.clip(h/L,0,1)**1.4);v=np.where(h<0,1.,np.sin(a));Y=np.cumsum(v)-np.cumsum(v)[28]
    o=np.zeros((2*H,W,4),np.float32);mid=H
    for i in range(len(h)-1):
        ya,yb=Y[i],Y[i+1];r=D[int(np.clip(kok-h[i],0,H-1))]
        lo,hi=sorted((mid-ya,mid-yb));
        if h[i]<0 and al<0: continue
        for y in range(int(np.floor(lo)),int(np.floor(hi))+1):
            if 0<=y<2*H: 
                o[y]=np.where(r[:,3:]>o[y][:,3:]*.6,r,o[y])
    o=cv2.GaussianBlur(o,(1,3),0) if False else o
    c,s=np.cos(np.deg2rad(egim))*olc,np.sin(np.deg2rad(egim))*olc
    M2=np.array([[c*xk,-s,A0[0]+kay[0]-(c*xk*W/2-s*mid)],[s*xk,c,A0[1]+kay[1]-(s*xk*W/2+c*mid)]],np.float32)
    return cv2.warpAffine(o,M2,(sh[1],sh[0]),flags=cv2.INTER_LINEAR)
def leylek(N=14):
    S=oku('leylek_uc');pad=190;S=cv2.copyMakeBorder(S,0,pad,0,0,cv2.BORDER_CONSTANT,value=0);sh=S.shape
    m=pol(sh,[(60,0),(300,0),(285,251),(262,262),(214,270),(170,280),(150,281),(60,130)],1.6)
    kat=S*m[...,None];gov=S*(1-m)[...,None];out=[]
    for n in range(N):
        ph=2*np.pi*n/N;al=8+62*np.cos(ph);bk=-34*np.sin(ph)
        ge=2+(1-np.cos(ph))*0
        yk=kanat(kat,(226,268),(0,-1),250,al,bk,-13 if al>0 else 8,sh=sh);uz=kanat(kat,(226,268),(0,-1),250,al,bk,-2 if al>0 else 0,sh=sh,kay=(30,-3),olc=.93)
        uz[...,:3]*=.72
        f=ust(ust(uz,gov),yk);dy=int(round(5*np.cos(ph+.6)));f=np.roll(f,dy,0);out.append(f)
    return out
def caretta(N=16):
    S=oku('caretta_yuz');S=cv2.copyMakeBorder(S,190,20,0,20,cv2.BORDER_CONSTANT,value=0);sh=S.shape;o=190
    yk=[(294,160),(306,150),(346,150),(354,165),(350,206),(326,300),(262,392),(206,400),(208,362),(240,290),(258,235),(272,206)]
    uk=[(428,184),(440,168),(488,160),(506,245),(500,310),(456,356),(440,350),(441,300),(430,230)]
    my=pol(sh,[(x,y+o) for x,y in yk],2.2);mu=pol(sh,[(x,y+o) for x,y in uk],1.5)
    ky=S*my[...,None];kyz=S*mu[...,None]
    yy,xx=np.mgrid[:sh[0],:sh[1]];mu2=mu*ss(176+o,190+o,yy);mk=my*ss(158+o,172+o,yy);mk=np.maximum(mk,(cv2.dilate(my.astype(np.float32),np.ones((7,7)))>.02)*(yy>208+o));gov=S*(1-np.maximum(mu2,mk))[...,None]
    # karnı komşu dokuyla doldur (60 piksel soldan kopya, alt kenar korunur)
    kay=np.roll(gov,104,1);d=pol(sh,[(268,160+o),(300,164+o),(366,164+o),(372,212+o),(262,212+o)],2.5)[...,None]
    kay=kay*np.roll(gov[...,3:],104,1);alt=pol(sh,[(240,100+o),(384,100+o),(384,198+o),(350,203+o),(300,207+o),(240,208+o)],1.0)[...,None]
    kay=kay*alt; gov=kay*d+gov*(1-d)
    out=[]
    for n in range(N):
        ph=2*np.pi*n/N;al=-6+60*np.cos(ph);bk=-40*np.sin(ph)
        L=242;y1=np.array([225-324,392-172]);y1=y1/np.linalg.norm(y1);L2=180;y2=np.array([470-462,350-180]);y2=y2/np.linalg.norm(y2)
        # kaynak aşağı bakıyor; yukarı vuruşta ayna
        e=lambda u:( -18 if u>0 else 18)
        f1=kanat(ky,(324,172+o),y1,L,al,bk,-20*np.sign(al) if False else (-16 if al>0 else 16),sh=sh);f2=kanat(kyz,(462,180+o),y2,L2,al,bk,(12 if al>0 else -4),sh=sh)
        f2[...,:3]*=.8
        f=ust(ust(f2,gov),f1);yy,xx=np.mgrid[:sh[0],:sh[1]].astype(np.float32);w=ss(150,40,xx)*ss(155+o,215+o,yy)
        f=cv2.remap(f,xx.astype(np.float32),yy-(w*10*np.sin(ph+1)-4*np.cos(ph+.5)).astype(np.float32),cv2.INTER_LINEAR,borderValue=0);out.append(f)
    return out
if __name__=='__main__':
    import sys
    for ad,fn in dict(aslan=aslan,leylek=leylek,caretta=caretta).items():
        if len(sys.argv)>1 and ad not in sys.argv[1:]: continue
        F=fn();al=np.max([f[...,3] for f in F],0);ys,xs=np.where(al>.02);k=(max(ys.min()-2,0),ys.max()+3,max(xs.min()-2,0),xs.max()+3);print(ad,len(F),F[0].shape,k)
        for i,f in enumerate(F): 
            lab,nn=nd.label(f[...,3]>.02);b=nd.sum(np.ones(lab.shape),lab,range(1,nn+1));f=f*np.isin(lab,[q+1 for q in range(nn) if b[q]>500])[...,None]
            yaz(f'kare/{ad}_{i:02d}.png',f[k[0]:k[1],k[2]:k[3]])
