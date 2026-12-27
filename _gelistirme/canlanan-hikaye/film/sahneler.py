from kuklalar import *
from zaman import Z,SON,KAPANIS
from PIL import Image,ImageDraw,ImageFont
import functools,os
A=lambda i,j:Z[i,j][0]; E=lambda i,j:Z[i,j][1]
@functools.lru_cache(None)
def pl(ad,**k):
    T=dict(yol=(1.22,(.88,.99,1.07),1.30),ev=(1.12,(.88,.98,1.05),1.55),mekke=(1.18,(.84,.97,1.10),1.12),kitlik=(1.15,(.86,.98,1.06),1.45),sofra=(1.12,(.90,.98,1.05),1.05),hurma=(1.12,(.86,1.,1.05),1.45),ova=(1.28,(.84,.98,1.10),1.28),kapi=(.86,(.92,.985,1.04),1.40),esik=(1.12,(.90,.99,1.04),1.05),baslik=(1.25,(.86,.98,1.09),1.12))
    
    if os.environ.get('TASLAK') and not os.path.exists(f'{KOK}pl/{ad}.png'): ad='kapi0'
    kk='kapi' if ad.startswith('kapi') else ad; return Plaka(ad,*T[kk])
# ---------- yazı ----------
@functools.lru_cache(None)
def yazi(m,boy,renk=(255,240,205),kal='baslik.ttf',golge_=1):
    f=ImageFont.truetype(KOK+kal,boy); b=f.getbbox(m); w,h=b[2]-b[0]+boy,b[3]-b[1]+boy; im=Image.new('L',(w,h),0); ImageDraw.Draw(im).text((boy//2-b[0],boy//2-b[1]),m,255,font=f); a=np.asarray(im,np.float32)/255; g=cv2.GaussianBlur(a,(0,0),boy*.10)*.75*golge_; al=np.maximum(a,g); c=np.float32(renk[::-1])/255*a[...,None]; return np.dstack([c,al])
def yazkoy(P,Y,cx,cy,alfa=1,olc=1):
    if alfa<=.01: return P
    if olc!=1: Y=cv2.resize(Y,None,fx=olc,fy=olc)
    h,w=Y.shape[:2]; x,y=int(cx-w/2),int(cy-h/2); x0,y0,x1,y1=max(0,x),max(0,y),min(W,x+w),min(H,y+h); K=Y[y0-y:y1-y,x0-x:x1-x]*alfa; P[y0:y1,x0:x1]=P[y0:y1,x0:x1]*(1-K[...,3:])+K[...,:3]; return P
def adres(P): return yazkoy(P,yazi('baris-ogretmen.github.io/site-1',23,(255,250,235)),W-218,H-32,.92)
def tasi(p,x,y,Z_,dx=0,dy=0,dz=0,zoom=1.12):
    f=p.f/((p.w/W)/zoom); s=Z_/(Z_-dz); return W/2+(x-W/2-dx*f/Z_)*s,H/2+(y-H/2+dy*f/Z_)*s,s
def zemin(P,K,ayak,koyu=.5): # temas gölgeleri
    for (x,y,r) in ayak: P=temas(P,x,y,r,r*.17,koyu)
    return P
# ---------- hazır oyunlar ----------
def yuru5(t,q=1.,sd=0):
    f=t*.86; g=t*1.22; a,b=adim(f,15*q),adim(f+.5,15*q); c,d=adim(g,11*q),adim(g+.5,11*q); s=math.sin(2*math.pi*f)*q; r=math.sin(2*math.pi*g)*q
    return {'b1':(0,0,a[0],1+(a[1]-1)*q),'b2':(0,0,b[0],1+(b[1]-1)*q),'a1':(0,0,c[0],1+(c[1]-1)*q),'a2':(0,0,d[0],1+(d[1]-1)*q),'betek':(s*.022,s*3.5,0),'aetek':(r*.03,r*3,0),'bkol':(s*.07,0,0),'govde':(-s*.010,-s*1.6,0),'bbas':(s*.008,0,abs(s)*1.0),'abas':(r*.018,0,-abs(r)*1.2)},-abs(math.sin(2*math.pi*f))*7*q
def yurudeve(t,q=1.):
    f=t*.62; L={}; 
    for ad,fz,b in(('on1',0,20),('ar1',.12,14),('on2',.5,20),('ar2',.62,14)): a=adim(f+fz,b*q); L[ad]=(math.sin(2*math.pi*(f+fz))*.02*q,0,a[0],1+(a[1]-1)*q)
    s=math.sin(2*math.pi*f); L['boyun']=(s*.022*q,s*5*q,math.sin(4*math.pi*f)*5*q); L['bas']=(math.sin(2*math.pi*f-.6)*.035+.02*gur(t*.5,3),0,0); L['ortu1']=(-s*.05*q,0,0); L['ortu2']=(-s*.05*q,0,0); L['kuyruk']=(math.sin(t*2.6)*.35,0,0); return L,-abs(s)*6*q
def kon(t,a,b,sd=0):
    """konuşma ağzı"""
    if t<a or t>b: return 0.
    return kis(.35+.6*gur(t*7.5,sd)+.35*math.sin(t*21+sd),0,1)*sm(t,a,a+.12)*(1-sm(t,b-.15,b))
def baba_yama(t,a=0,b=-1,sd=2): k=kon(t,a,b,sd); return {'bgoz':kirp(t,sd,4.1),'bagiz':k},{'cene':(0,0,k*3.4)}
# ================= ÇEKİMLER =================
_bas={}
def c_baslik(t,u,s):
    """şafakta çöl; rüzgâr geçtikçe başlık kumun içinden belirir"""
    p=pl('yol'); e=sm(u,0,1); P=p.bak(dx=-1.2+2.0*e,dy=.35-.3*e,dz=-.2+1.6*e,zoom=1.14); g=sm(t,0,5.5); P=P*np.float32([.50+.42*g,.40+.56*g,.46+.54*g]); P*=.35+.65*sm(t,0,1.6)
    if not _bas:
        L=np.zeros((H,W,4),np.float32)
        for m,b,r,x,y in(('BEN ALİ',210,(255,226,160),W/2,300),('Amcamın Oğlunun Evine',74,(255,246,226),W/2,480),('1. Kitap',44,(255,226,160),W/2,585)): 
            Y=yazi(m,b,r); h,w=Y.shape[:2]; x0,y0=int(x-w/2),int(y-h/2); K=Y; L[y0:y0+h,x0:x0+w]=L[y0:y0+h,x0:x0+w]*(1-K[...,3:])+K
        rs=np.random.RandomState(9); n=cv2.resize(rs.rand(H//10,W//10).astype(np.float32),(W,H),interpolation=cv2.INTER_CUBIC)*.6+cv2.resize(rs.rand(H//3,W//3).astype(np.float32),(W,H))*.4; _bas['L']=L; _bas['n']=n
    n=_bas['n']; gx=np.linspace(0,1,W,dtype=np.float32)[None,:]+(n-.5)*.34; k=-.25+1.6*sg(t,.7,4.2); m=np.clip((k-gx)/.10,0,1)[...,None]; kn=np.clip(1-np.abs(k-gx)/.055,0,1)[...,None]*_bas['L'][...,3:]
    kay=int(26*(1-sm(t,.7,4.4))); L=np.roll(_bas['L'],kay,1); P=P*(1-L[...,3:]*m)+L[...,:3]*m; P=P*(1-kn*.75)+np.float32([.45,.72,.98])*kn*.75
    P=kumruzgar(P,t,420,900,.34,620); return toz(P,t,110,120,guc=.34,by=(.35,1)),dict(ton=(.98,1,1.02))
def c_mekke(t,u,s):
    p=pl('mekke'); e=u; P=p.bak(dx=-1.6+3.0*e,dy=.8*(1-e),dz=3*e,zoom=1.14+.05*e); 
    q=sm(t,s,s+5); P*=np.float32([.72+.28*q,.70+.30*q,.80+.20*q]); P=kumruzgar(P,t,560,900,.20,300)
    # güneş ışığı süzülmesi
    gx,gy=np.meshgrid(np.linspace(0,1,W//8),np.linspace(0,1,H//8)); g=np.exp(-((gx+.05)**2*2.2+(gy-.05)**2*4)).astype(np.float32)*.30*q; P+=cv2.resize(g,(W,H))[...,None]*np.float32([.45,.72,1.]); return toz(P,t,80,40,guc=.22,by=(.45,1)),{}
def c_kitlik(t,u,s):
    p=pl('kitlik'); P=p.bak(dx=-.03+.06*u,dz=.04*u,zoom=1.16+.20*u,px=-120+300*u,py=20*u); 
    b=cv2.GaussianBlur
    # bulut gölgesi gelir, yağmadan geçer
    gx,gy=np.meshgrid(np.linspace(0,1,W//8,dtype=np.float32),np.linspace(0,1,H//8,dtype=np.float32)); m=1/(1+np.exp(-(.30-np.abs(gx*.9+gy*.3-(-.35+1.7*u)))*14)); P*=1-.34*cv2.resize(m,(W,H))[...,None]*np.float32([.8,.95,1.05]); P=kumruzgar(P,t,250,760,.34,480); return toz(P,t,120,210,guc=.35),dict(ton=(.97,1,1.02))
def c_sofra(t,u,s):
    p=pl('sofra'); P=p.bak(dx=-.12+.24*u,dz=.10+.15*u,zoom=1.18+.30*sm(u,.1,1),px=-130+430*sm(u,.05,1),py=20); return toz(P,t,150,14,guc=.42,by=(.1,.9)),dict(pozlama=1.12,isilti=.10)
def c_baba(t,u,s):
    """Ebû Tâlib evin önünde, düşünceli"""
    p=pl('ev'); k=yukle('baba5'); dz=.35*u; P=p.bak(dx=-.05,dz=dz,zoom=1.62,px=-1.15*p.f/6.4,py=-60); P=cv2.GaussianBlur(P,(0,0),2.2); x,y,z=850+10*gur(t*.2),1610+175*u,1.42+.24*u
    y_,c_=baba_yama(t); n=math.sin(t*1.5); K=k.ciz(x,y,1.18*z,{**ruz(t,.6),**c_,'bbas':(.03+.05*sm(t,s+1.2,s+2.6)+.03*math.sin((t-s)*1.15)*sm(t,s,s+1),0,2.5*sm(t,s+1,s+2.6)),'bkol':(.01*n,0,0),'kol1':(.16,0,6)},{**y_,'bgoz':max(y_['bgoz'],.0)},nefes=n*.6); return toz(koy(P,K,ton=(.95,.98,1.0)),t,60,16,guc=.25),{}
def cift3(P,p,t,x,y,b,dik=0.,konus=(0,-1),bak_=0.,sd=0,gol=1,uz=0,jest=0.,kafa=0.,inis=0.):
    """baba ile Ali el ele; dik=1 doğrulmuş, 0 eğilmiş"""
    k=yukle('cift3'); kk=kon(t,*konus,5); n=math.sin(t*1.45+sd); a=dik*.46
    poz={'bust':(a+.006*n,0,0),'bbas':(-a*.35+.02*gur(t*.55,sd)+bak_+kk*.012,0,kk*1.5),'cene':(0,0,kk*3.2),'abas':(-.02+kafa+.03*gur(t*.42,sd+7),0,-1.5*n*.4+inis),'akol':(a*.55,0,-a*18),'bkol':(-a*.5+.015*n+jest*(.20+.05*math.sin(t*4.2)),0,-9*jest),'betek':(.006*n,0,0),'aetek':(.012*gur(t*.7,4),0,0)}
    K=k.ciz(x,y,b,poz,{'agoz':kirp(t,sd+3)},nefes=n*.45)
    if gol: P=golge(P,K,y,(-.85,.20),.42,7); 
    for (ax,ay,r) in((255,1176,42),(350,1160,42),(540,1150,62),(672,1186,66)): P=temas(P,x+(ax-(k.o[0]+k.w/4))*b,y+(ay-1196)*b,r*b,r*b*.17,.55)
    return koy(P,K,ton=(.95,.98,1.0))
def c_eltut(t,u,s):
    """el ele tutuşma: yakından elden yüze"""
    p=pl('ev'); q=sm(t,A(1,5)+1.6,A(1,6)+1.0); zo=2.25-1.0*q; P=p.bak(dx=-.12,dz=.2*u,zoom=1.12*1.5,py=70-60*q); P=cv2.GaussianBlur(P,(0,0),2.4-1.4*q)
    b=1.72-.86*q; k=yukle('cift3'); # el noktası (445,735) ekran ortasında başlar
    ex,ey=(445-(k.o[0]+k.w/4)),(735-1196); x=W/2-ex*b*(1-q*.75)-10*q; y=H*.55-ey*b-(H*.55-ey*b-900)*q; P=cift3(P,p,t,x,y,b,dik=1-.0*q,konus=(A(1,6),E(1,6)),gol=0); return toz(P,t,60,16,guc=.25),{}
def c_egil(t,u,s):
    """babası eğilir, göz göze gelir"""
    p=pl('ev'); dz=.75*sm(u,0,1); P=p.bak(dx=.25*(1-u),dz=dz,zoom=1.05,py=25); d=1-sm(t,A(2,0)+.4,A(2,0)+3.6); x,y,z=tasi(p,830,858,6.4,.25*(1-u),0,dz,1.05); P=cift3(P,p,t,x,y,.735*z,dik=d); return toz(P,t,60,16,guc=.25),{}
def c_babayuz(t,u,s):
    p=pl('ev'); P=p.bak(dx=.05,dz=.5+.2*u,zoom=2.0,px=60,py=-120); P=cv2.GaussianBlur(P,(0,0),4); b=1.66+.30*u; ko=(A(2,1),E(2,1)); P=cift3(P,p,t,800-70*u,1690+190*u,b,konus=ko,gol=0,bak_=.035*math.sin((t-s)*1.45),jest=icinde2(t,A(2,1)+.7,A(2,1)+2.6,.7)+.8*icinde2(t,A(2,1)+3.4,E(2,1)-.1,.7)); return toz(P,t,50,16,guc=.25),{}
def c_aliyuz(t,u,s):
    p=pl('ev'); P=p.bak(dx=-.08,dz=.5+.25*u,zoom=2.0,px=-.62*p.f/6.4,py=0); P=cv2.GaussianBlur(P,(0,0),4); b=1.84+.36*u; P=cift3(P,p,t,1290+60*u,1360+165*u,b,konus=(A(2,2),E(2,2)),gol=0,kafa=.05*math.sin((t-s)*1.2)+.05*icinde2(t,A(2,2)+3.2,A(2,2)+4.1,.4),inis=4*icinde2(t,A(2,2)+3.2,A(2,2)+4.1,.4)); return toz(P,t,50,16,guc=.25),{}
def c_ikili(t,u,s):
    p=pl('ev'); dz=.5-.5*u; P=p.bak(dx=-.2+.5*u,dz=dz,zoom=1.08,py=25); x,y,z=tasi(p,830,868,6.4,-.2+.5*u,0,dz,1.08); P=cift3(P,p,t,x,y,.76*z,konus=(A(2,3),E(2,3)),bak_=.03*math.sin(t*1.1)); return toz(P,t,60,16,guc=.25),{}
_an={}
def katman(ad):
    if ad not in _an:
        if os.environ.get('TASLAK') and not os.path.exists(f'{KOK}pl/{ad}.png'): ad='anne112'
        if ad in _an: return _an[ad]
        a=cv2.imread(f'{KOK}pl/{ad}.png',-1).astype(np.float32)/65535; al=a[...,3:]; c=a[...,:3]**1.25; _an[ad]=cv2.resize(np.dstack([c*al,al[...,0]]),(int(W*1.12),int(H*1.12)),interpolation=cv2.INTER_AREA)
    return _an[ad]
def c_anne(t,u,s):
    """annesi Fâtıma eşikten el sallar (arkadan, tamamen örtülü)"""
    p=pl('esik'); dx=-.10+.22*u; P=p.bak(dx=dx,dz=.12*u,zoom=1.12); 
    # dışarıda baba ile Ali: el ele, küçük ve uzak
    k=yukle('cift5'); w,yy=yuru5(t,.0); yb={'bgoz':kirp(t,2,4.1),'agoz':kirp(t,5)}; w['akol']=(-.35+.40*math.sin(t*6.2)*icinde2(t,s+.8,s+4.5),0,-6); K=k.ciz(700-20*u,664,.265,w,yb); P=golge(P,K,664,(-.7,.22),.45,3); P=temas(P,668,663,20,4,.4);P=temas(P,735,664,32,5,.4); P=koy(P,K,ton=(1.05,1.05,1.05),sis=.10,bul=.9)
    P=P*np.float32([1.,1.,1.]); X=int(-W*.06+60-34*u*1.6)+130; Yk=-int(H*.06)+26
    def bas(P,I,al=1):
        h,w_=I.shape[:2]; x0,y0=X,Yk; sx,sy=max(0,-x0),max(0,-y0); ex,ey=min(w_,W-x0),min(h,H-y0); J=I[sy:ey,sx:ex]; a=J[...,3:]*al; q=(slice(y0+sy,y0+ey),slice(x0+sx,x0+ex)); P[q]=P[q]*(1-a)+J[...,:3]*al*np.float32([.74,.92,1.10])*1.12; return P
    f=3+2.6*math.sin(t*5.6)*icinde2(t,s+.5,s+5.5); P=bas(P,katman('anne%d'%(100+int(round(f*4))))); P=bas(P,katman('anne')); return toz(P,t,90,12,guc=.38,by=(.1,.95)),dict(isilti=.24)
def icinde2(t,a,b,g=.6): return sm(t,a,a+g)*(1-sm(t,b-g,b))
def c_merak(t,u,s):
    p=pl('yol'); P=p.bak(dx=-.4,dz=1.2-.4*u,zoom=1.7,py=-120); P=cv2.GaussianBlur(P,(0,0),4.5); b=2.15+.14*u; P=cift3(P,p,t,1390+30*u,1530+90*u,b,gol=0,sd=2); g=1-.12*sm(t,A(2,5)+2.0,E(2,5)); return toz(P*g,t,50,16,guc=.25,by=(.62,1)),{}
def bohcakoy(P,kd,x,y,b,dy,t,**k):
    B=bohca(); h,w=B.shape[:2]; zz=b*.60; s_=math.sin(2*math.pi*t*.62); I=cv2.resize(B,None,fx=zz,fy=zz,interpolation=cv2.INTER_AREA); X0,Y0=int(x+58*b-w*zz/2+s_*4*b),int(y-742*b-h*zz*.55+dy); sy,sx=max(0,-Y0),max(0,-X0); I=I[sy:min(I.shape[0],H-Y0),sx:min(I.shape[1],W-X0)]; return koy(P,(X0+sx,Y0+sy,I),**k) if I.size else P
def uclu(P,p,t,cx,y,b,q=1.,konus=(0,-1),deveX=265,aliBak=0.,kpoz=None):
    kd=yukle('deve'); L,dyd=yurudeve(t,q); yd=y-52*b/.8; KD=kd.ciz(cx+deveX*b/.8,yd+dyd,.70*b/.8,L,{'goz':kirp(t,9,3.0)}); P=golge(P,KD,yd,(.75,.22),.40,7)
    k=yukle('cift5'); w,yy=yuru5(t,q); y_,c_=baba_yama(t,*konus); n=math.sin(t*1.5)
    w['bbas']=(w['bbas'][0]+(.05 if konus[1]>konus[0] else 0)+y_['bagiz']*.012,0,w['bbas'][2]+y_['bagiz']); w['abas']=(w['abas'][0]+aliBak,0,w['abas'][2]); w.update(c_); w['akol']=(.10*math.sin(t*1.9),0,0); w.update(ruz(t))
    if kpoz: w.update(kpoz)
    K=k.ciz(cx-60*b/.8,y+yy,b,w,{**y_,'agoz':kirp(t,5)},don=.004*math.sin(t*5.4)*q); P=golge(P,K,y,(.75,.22),.44,7,bol=[(0,cx-180*b/.8,y-6),(cx-180*b/.8,W,y)])
    bx=cx+(kd.o[0]*0)+deveX*b/.8
    for (ax,ay) in((524,1130),(638,1118),(590,1032),(680,1048)): P=temas(P,bx+(ax-(kd.o[0]+kd.w/4))*.70*b/.8,yd+(ay-1144)*.70*b/.8,34*b/.8,6*b/.8,.42)
    P=bohcakoy(P,kd,cx+deveX*b/.8,yd,.70*b/.8,dyd,t,ton=(.97,.99,1.0),sis=.04); P=koy(P,KD,ton=(.96,.99,1.01),sis=.05)
    for (ax,ay,r) in((293,1160,30),(368,1150,30),(494,1165,44),(590,1167,44)): P=temas(P,cx-60*b/.8+(ax-(k.o[0]+k.w/4))*b,y+(ay-1180)*b+yy*.4,r*b*1.2,r*b*.2,.5)
    return koy(P,K,ton=(.95,.98,1.0))
def c_yol(t,u,s):
    p=pl('yol'); d=2.6-.95*(t-s); P=p.bak(dx=.25*math.sin(u*2),dy=.10,dz=d,zoom=1.10); P=uclu(P,p,t,800,862,.80,konus=(0,-1)); P=kumruzgar(P,t,600,900,.22,380); return toz(P,t,70,60,guc=.22,by=(.6,1)),{}
def c_deve(t,u,s):
    """uzun bacaklı, sevimli deve ve bohça"""
    p=pl('yol'); P=p.bak(dx=1.6,dy=-.2,dz=2.2-.8*(t-s),zoom=1.35,py=-40); kd=yukle('deve'); L,dy=yurudeve(t); e=sm(u,.1,.75); b=.98+.95*(1-e)*0+.0; b=1.42-.60*e; y=1450-590*e; x=790+10*e
    # bohça: sırtın arkasında
    K=kd.ciz(x,y+dy*b,b,L,{'goz':kirp(t,9,2.4)}); P=golge(P,K,y,(.75,.22),.42,8)
    P=bohcakoy(P,kd,x,y,b,dy*b,t,ton=(.97,.99,1.0))
    for (ax,ay) in((524,1130),(638,1118),(590,1032),(680,1048)): P=temas(P,x+(ax-(kd.o[0]+kd.w/4))*b,y+(ay-1138)*b,34*b,6*b,.45)
    P=koy(P,K,ton=(.96,.99,1.01)); P=kumruzgar(P,t,560,900,.22,380); return toz(P,t,60,60,guc=.22,by=(.6,1)),{}
@functools.lru_cache(None)
def bohca():
    n=360; y,x=np.mgrid[0:n,0:n].astype(np.float32); an=np.arctan2(y-225,x-180); R=132*(1+.05*np.sin(an*3+.6)+.035*np.sin(an*7)); r=np.hypot(x-180,(y-225)*np.where(y>225,1.35,1.12))/R; g=np.clip((1-r)/.03,0,1); X=(x-180)/132; Yy=(y-225)/110
    dg=np.arctan2(Yy+1.0,X)-math.pi/2; uz=np.hypot(X,Yy+1.0); kiv=(np.sin(dg*21+np.sin(uz*3.2)*1.2)*.6+np.sin(dg*37+1.5)*.3)*np.clip(1.5-uz*.62,.15,1); nz=np.sqrt(np.clip(1-r*r,0,1)); l=np.clip(.50+.34*(-X*.5-Yy*.6+nz*.5)+kiv*.17,0,1.1); c=np.float32([104,158,214])/255*(.38+.75*l)[...,None]; c*=1-.45*np.exp(-((r-1)/.05)**2)[...,None]; S=np.dstack([c*g[...,None],g])
    def bas(m,l,S): c=np.float32([104,158,214])/255*l[...,None]; m=m[...,None]; return np.dstack([S[...,:3]*(1-m)+c*m,S[...,3]*(1-m[...,0])+m[...,0]])
    for yon in(-1,1): # düğümün iki ucu: yana sarkan kumaş kulak
        u=(x-180)*yon; e=np.clip(u/92,0,1); mer=112-30*np.sin(e*2.3)+12*e; kal=2+28*np.clip(np.sin(np.clip(e*.93+.12,0,1)*math.pi),0,1)**.8; m=np.clip((1-np.abs(y-mer)/kal)/.10,0,1)*(u>0)*(u<92); S=bas(m,.62+.30*np.sin((y-mer)/kal*3+e*4)+.10*(1-e),S)
    k=np.hypot((x-180)/24,(y-112)/19); S=bas(np.clip((1-k)/.08,0,1),.55+.45*np.clip(1-k,0,1)+.12*np.sin((x-180)/5),S); return cv2.GaussianBlur(S.astype(np.float32),(0,0),.8)
def c_anlat(t,u,s):
    """yürürken anlatır (orta plan)"""
    p=pl('yol'); P=p.bak(dx=-.6,dz=2.4-.75*(t-s),zoom=1.5,py=-60); P=cv2.GaussianBlur(P,(0,0),1.8); b=1.34; P=uclu(P,p,t,690,1330,b,konus=(A(3,3),E(3,3)) if t>A(3,3) else (0,-1),aliBak=-.03,kpoz={'bkol':(-.22*icinde2(t,A(3,3),E(3,4)+.4)*(1+.3*math.sin(t*3)),0,-26*icinde2(t,A(3,3),E(3,4)+.4))}); return toz(P,t,60,50,guc=.22,by=(.6,1)),{}
def c_evimiz(t,u,s):
    """'bizim evimizde büyüdü': yalnız ev görünür, kimse yok"""
    p=pl('ev'); P=p.bak(dx=.6-1.0*u,dz=-.1+1.1*u,zoom=1.06,py=10); g=P.mean(2,keepdims=True); P=P*.72+g*np.float32([.62,.82,1.02])*.30; return toz(P,t,34,12,guc=.30),dict(isilti=.34,vin=.5,ton=(.94,1,1.05))
def c_ogul(t,u,s):
    """baba anlatır; araya onu dinleyen Ali girer; baba daha yakından sürdürür"""
    p=pl('yol'); k=yukle('cift5'); k1,k2=A(3,5)-.45,A(3,5)+1.5; w,yy=yuru5(t,.8); y_,c_=baba_yama(t,A(3,4),E(3,5)); w.update(c_); w.update(ruz(t,1.25)); kz=1 if t<k1 else 0
    if t<k1: v=sg(t,s,k1); dz,zo,px,py,bl=1.4-.5*(t-s),1.7,-70*v,-120,2.8; b=1.62+.20*v; x,y=700-20*v,1530+165*v; bas_=.04+.075*sm(t,s+1.0,s+2.0)-.05*sm(t,E(3,4)-.3,E(3,4)+.3)
    elif t<k2: v=sg(t,k1,k2); dz,zo,px,py,bl=.6-.5*(t-k1),2.2,110+60*v,-150,4.2; b=2.55+.16*v; x,y=1360+10*v,1590+70*v; bas_=.05
    else: v=sg(t,k2,E(3,5)+.4); dz,zo,px,py,bl=1.6-.5*(t-k2),2.2,60-90*v,-190,4.4; b=2.15+.16*v; x,y=880-14*v,1980+120*v; bas_=.02+.05*math.sin((t-k2)*1.9)
    P=p.bak(dx=-.9,dz=dz,zoom=zo,px=px,py=py); P=cv2.GaussianBlur(P,(0,0),bl); w['bbas']=(bas_+y_['bagiz']*.014+.015*math.sin(t*1.3),0,1.5+y_['bagiz']); on=sm(t,A(3,5)+.2,A(3,5)+.6)*(1-sm(t,A(3,5)+.6,A(3,5)+1.1)); w['abas']=(-.05+.03*math.sin(t*1.1)+.05*on,0,-1.5+4*on)
    K=k.ciz(x,y+yy*2,b,w,{**y_,'agoz':kirp(t,5,2.6)}); P=koy(P,K,ton=(.95,.98,1.0)); P=kumruzgar(P,t,560,900,.13,420); return toz(P,t,60,60,guc=.24,by=(.5,1)),{}
def c_emin(t,u,s):
    """bütün Mekke ona El-Emîn der: şehir ve yazı"""
    p=pl('mekke'); P=p.bak(dx=1.4-2.6*u,dy=.9*u,dz=.5+2.5*u,zoom=1.13); P=kumruzgar(P,t,600,900,.16,260); a=sm(t,A(3,6)+.9,A(3,6)+2.2)*(1-sm(t,s+u*0+(E(3,6)+1.6),E(3,6)+2.3)); P*=1-.18*a*np.clip(1.2-np.linspace(0,1,H)[:,None,None]*2.2,0,1).astype(np.float32); return yazkoy(P,yazi('El-Emîn',150,(255,226,150)),W/2,175,a,.94+.06*sm(t,A(3,6)+.9,A(3,6)+4)),{}
def c_isim(t,u,s):
    """Ali ismi kendi kendine tekrarlar: yürürken, sonra yakından gülümserken"""
    p=pl('yol'); k=yukle('ali4'); c=A(4,1)-.3; yak=t>=c; f=t*1.22; r=math.sin(2*math.pi*f)*(.45 if yak else 1); n=math.sin(t*1.6); a1,a2=adim(f,11),adim(f+.5,11)
    if not yak: v=sg(t,s,c); P=p.bak(dx=.5+.5*v,dz=2.4-.62*(t-s),zoom=1.35,px=-60*v,py=-60); P=cv2.GaussianBlur(P,(0,0),1.9); b=1.22+.34*v; x,y=700+70*v,905+250*v
    else: v=sg(t,c,E(4,1)+.8); P=p.bak(dx=.9,dz=.5-.4*(t-c),zoom=2.0,px=60-120*v,py=-160); P=cv2.GaussianBlur(P,(0,0),3.8); b=2.25+.20*v; x,y=850-20*v,1440+95*v
    w={'abas':(-.03+.06*math.sin(t*1.05)+r*.014,0,-abs(r)),'k1':(r*.09,0,0),'k2':(r*.09,0,0),'aetek':(r*.035,r*3.5,0),'govde':(-r*.014,0,0),'a1':(0,0,a1[0],a1[1]),'a2':(0,0,a2[0],a2[1])}
    K=k.ciz(x,y-abs(r)*7*b/2,b,w,{'agoz':max(kirp(t,5,3.1),icinde2(t,A(4,1)+.9,E(4,1)+.3,.25)*.98)},nefes=n*.5)
    if not yak:
        P=golge(P,K,y,(.75,.22),.42,8); 
        for q in(-24,26): P=temas(P,x+q*b,y-4,24*b,5*b,.45)
    P=koy(P,K,ton=(.95,.98,1.0)); P=kumruzgar(P,t,600,900,.18,400); return toz(P,t,60,40,guc=.24,by=(.55,1)),{}
def yaprakgolge(P,t,guc=.36):
    if not hasattr(yaprakgolge,'d'):
        r=np.random.RandomState(4); g=np.zeros((700,1200),np.uint8)
        for _ in range(46):
            x,y,a=r.uniform(0,1200),r.uniform(0,700),r.uniform(0,6.28)
            for q in range(-13,14): L=60*(1-abs(q)/15); d=a+q*.10; cv2.line(g,(int(x),int(y)),(int(x+math.cos(d)*L*2.0),int(y+math.sin(d)*L*2.0)),255,3,cv2.LINE_AA)
        yaprakgolge.d=cv2.GaussianBlur(g,(0,0),3.2).astype(np.float32)/255
    a=.03*math.sin(t*.8); M=np.float32([[1.7*math.cos(a),-math.sin(a),-220+16*math.sin(t*.9)],[math.sin(a),1.55*math.cos(a),-90+9*math.sin(t*1.3)]]); m=cv2.warpAffine(yaprakgolge.d,M,(W,H)); return P*(1-guc*m[...,None]*np.float32([.75,.9,1.0]))
def golgede(K,t,guc=.30):
    """yaprak gölgesi kişilerin üstüne de düşer"""
    if K is None: return K
    x,y,I=K; T=np.ones((H,W,3),np.float32); T=yaprakgolge(T,t,guc)[y:y+I.shape[0],x:x+I.shape[1]]; J=I.copy(); J[...,:3]*=T; return (x,y,J)
def hurmalik(t,u,dx,dz,zoom,cx,y,b,konB=(0,-1),konA=(0,-1),bul=0,py=20,deve=1,gul=0):
    p=pl('hurma'); P=p.bak(zoom=zoom*(1+dz*.10),px=dx*90,py=py); P=cv2.GaussianBlur(P,(0,0),bul) if bul else P
    if deve: kd=yukle('deve'); L,dy=yurudeve(t*.0+.2,.0); L['bas']=(.04*math.sin(t*.7),0,3*math.sin(t*.5)); L['boyun']=(.03*math.sin(t*.45),0,0); L['kuyruk']=(math.sin(t*1.9)*.3,0,0); s_=b/.78; xd=cx+455*s_; yd=y-105*s_; KD=kd.ciz(xd,yd,.60*s_,L,{'goz':kirp(t,9,2.6)}); P=golge(P,KD,yd,(.7,.2),.36,7); P=bohcakoy(P,kd,xd,yd,.60*s_,0,.2,ton=(.90,.90,.90),sis=.05,bul=bul*.5); P=koy(P,golgede(KD,t),sis=.06,bul=bul*.5)
    k=yukle('cift5'); y_,c_=baba_yama(t,*konB); ka=kon(t,*konA,8); n=math.sin(t*1.4); w=dict(c_); w['bbas']=(.055+.02*math.sin(t*.8)+y_['bagiz']*.012+gul*.04*math.sin(t*2.6),0,1+y_['bagiz']); ks=icinde2(t,konA[0]-.3,konA[1]+.4,.5) if konA[1]>konA[0] else 0; w['abas']=(-.045*ks-.02+.03*gur(t*.5,3)+.02*ks*math.sin(t*2.1),0,-1.0-1.2*ks); w['akol']=(-.18*(konA[0]<t<konA[1])*math.sin(t*3.2)+.03*n,0,-4*(konA[0]<t<konA[1])); w['bkol']=(.012*n,0,0); w['aetek']=(.012*gur(t*.6,2),0,0); w['betek']=(.006*n,0,0); w.update(ruz(t,.7))
    if konB[0]<t<konB[1]+.4: w['bbas']=(w['bbas'][0]+.045*math.sin((t-konB[0])*1.7),0,w['bbas'][2])
    K=k.ciz(cx-60*b/.8,y,b,w,{**y_,'agoz':kirp(t,5),'aagiz':ka},nefes=n*.45); P=golge(P,K,y,(.75,.20),.40,8,bol=[(0,cx-180*b/.8,y-6),(cx-180*b/.8,W,y)])
    for (ax,ay,r) in((293,1160,30),(368,1150,30),(494,1165,44),(590,1167,44)): P=temas(P,cx-60*b/.8+(ax-(k.o[0]+k.w/4))*b,y+(ay-1168)*b,r*b*1.2,r*b*.2,.5)
    P=koy(P,golgede(K,t,.07 if b>2.3 else .30),ton=(.95,.99,1.0)); return toz(P,t,90,12,guc=.34,renk=(.6,.85,1.)),{}
def c_hurma(t,u,s): return hurmalik(t,u,-1.6+1.9*sm(u,0,1),.2+.7*u,1.06,820-30*u,868,.70+.03*u)
def c_sor(t,u,s):
    c=A(4,4)-.2
    if t<c: v=sg(t,s,c); return hurmalik(t,u,-.8+.3*v,1.4+.4*v,1.7,1230-20*v,1600+70*v,1.92+.10*v,bul=2.6,py=-90,deve=0)
    v=sg(t,c,E(4,4)+.7); return hurmalik(t,u,.6-.5*v,2.2+.5*v,2.0,1290+15*v,1590+95*v,2.45+.20*v,konA=(A(4,4),E(4,4)),bul=3.6,py=-60,deve=0)
def c_gul(t,u,s): return hurmalik(t,u,.9-.8*u,1.4+.5*u,1.7,640-30*u,1800+90*u,1.84+.18*u,konB=(A(4,6),E(4,7)),bul=2.6,py=-120,deve=0,gul=1)
def c_gul2(t,u,s): return hurmalik(t,u,.4-.7*u,.9-.6*u,1.2,810,930,.92,konB=(A(4,6),E(4,7)),bul=.8,py=0)
def c_zip(t,u,s):
    """kumda bir sağa bir sola zıplar"""
    p=pl('ova'); k=yukle('ali6'); T=1.02; q=(t-s)/T; i=int(q); f=q-i; yon=1 if i%2==0 else -1; x0=640 if yon==1 else 930; x1=930 if yon==1 else 640; hv=kis((f-.16)/.74); hav=0<hv<1; x=x0+(x1-x0)*(hv*hv*(3-2*hv)); h=4*hv*(1-hv)*175; ez=1-.10*math.sin(math.pi*kis(f/.16)) if f<.16 else (1-.10*math.sin(math.pi*kis((f-.90)/.10)) if f>.9 else 1+.035*math.sin(math.pi*hv)); y=842
    kx=(x-785)*.35; P=p.bak(dx=-.5+u*1.0+kx/420,dz=.5+.4*u,zoom=1.10); a=math.sin(2*math.pi*hv); K=k.ciz(x-kx*.4,y-h,.80,{'k1':(.30*math.sin(math.pi*hv)*1+.10*a-.12,0,0),'k2':(-.30*math.sin(math.pi*hv)+.10*a+.12,0,0),'a1':(.25*math.cos(math.pi*hv),0,0),'a2':(-.25*math.cos(math.pi*hv),0,0),'aetek':(yon*-.08*math.cos(math.pi*hv),0,-8*math.cos(math.pi*hv)),'abas':(yon*.06*math.cos(math.pi*hv),0,-3*a)},{},f=1,don=yon*.07*math.cos(math.pi*hv))
    # gölge yerde kalır, yükselince küçülür
    g=.55-.30*h/175; P=temas(P,x-kx*.4,y+2,92*(1-.3*h/175),15*(1-.3*h/175),g+.15); 
    if K: 
        kk=(K[0]+int(h*.75),K[1]+int(h),K[2]); hh=min(kk[2].shape[0],H-kk[1]); ww=min(kk[2].shape[1],W-kk[0]); 
        if hh>10 and ww>10: P=golge(P,(kk[0],kk[1],kk[2][:hh,:ww]),y,(.75,.20),.34,9)
    # ayak izleri
    for j in range(i+1): xx=(640 if j%2==0 else 930); P=temas(P,xx-kx*.4-24+((j*37)%30),y+6+(j*13)%16,20,5,.15); P=temas(P,xx-kx*.4+26+((j*53)%26),y+2+(j*11)%16,20,5,.15)
    P=koy(P,K,ton=(.95,.99,1.02)); P=kumsicra(P,t,x0-kx*.4,y,(f-.16)*T); P=kumsicra(P,t,x1-kx*.4,y,(f-.90)*T,1.2); P=kumsicra(P,t,x0-kx*.4,y,(f+.10)*T,1.2); return toz(P,t,60,40,guc=.22,by=(.6,1)),dict(ton=(.97,1,1.02))
def kumsicra(P,t,x,y,a,g=1.):
    if a<0 or a>.9: return P
    r=np.random.RandomState(int(x)); L=np.zeros((H//2,W//2),np.float32)
    for q in range(int(110*g)): vx,vy=r.normal(0,150),-r.uniform(60,330); X=x+r.normal(0,34)+vx*a; Y=y+vy*a+520*a*a; 
    r=np.random.RandomState(int(x))
    for q in range(int(150*g)):
        vx,vy,z=r.normal(0,140),-r.uniform(50,320),r.uniform(.6,1.8); X=x+r.normal(0,30)+vx*a; Y=y+vy*a+520*a*a
        if Y<y+14: cv2.circle(L,(int(X*8),int(Y*8)),int(z*16),float(.9*(1-a/.9)),-1,cv2.LINE_AA,4)
    puf=np.zeros((H//8,W//8),np.float32); cv2.ellipse(puf,(int(x/8),int((y-14)/8)),(int(10+16*a),int(2+5*a)),0,0,360,1,-1); puf=cv2.GaussianBlur(puf,(0,0),2.4)*.45*(1-a/.9); m=np.clip(cv2.resize(cv2.GaussianBlur(L,(0,0),.6),(W,H))+cv2.resize(puf,(W,H)),0,1)[...,None]; return P*(1-m*.85)+np.float32([.40,.66,.92])*m*.85
def c_kalp(t,u,s):
    """kalbi pır pır: nefes nefese, göğsü hızlı hızlı iner kalkar"""
    p=pl('ova'); P=p.bak(dx=.4,dz=1.2,zoom=1.8,py=-120); P=cv2.GaussianBlur(P,(0,0),3.4); k=yukle('ali4'); v=t*2.1; vu=max(0,math.sin(2*math.pi*v))**3; b=2.02*(1+.006*vu); n=math.sin(t*5.2); K=k.ciz(800,1345,b,{'govde':(0,0,-2.2*vu,1+.018*vu),'abas':(.03*math.sin(t*1.7),0,-1.6*vu),'k1':(.05*n,0,-vu*2),'k2':(-.05*n,0,-vu*2)},{'agoz':kirp(t,5,2.0)},nefes=n*.9); P=koy(P,K,ton=(.95,.99,1.02)); z=1+.012*vu; P=cv2.warpAffine(P,np.float32([[z,0,W/2*(1-z)],[0,z,H/2*(1-z)]]),(W,H),borderMode=cv2.BORDER_REFLECT); return toz(P,t,60,40,guc=.24,by=(.62,1)),dict(ton=(.96,1,1.04))
def c_dur(t,u,s):
    """birden durur, yüzü düşer"""
    p=pl('ova'); P=p.bak(dx=-.4,dz=.9+.5*u,zoom=1.75,py=-90); P=cv2.GaussianBlur(P,(0,0),3); k=yukle('ali4'); q=sm(t,s+.1,s+1.2); b=2.02+.18*u; n=math.sin(t*1.3); ka=kon(t,A(5,4),E(5,4),8); K=k.ciz(800,1345+45*u,b,{'abas':(.10*q+.012*n,0,6*q),'k1':(.04*q,0,5*q),'k2':(-.04*q,0,5*q),'govde':(.0,0,4*q)},{'agoz':kirp(t,5),'huzun':q,'hagiz':ka},nefes=n*.6); P=koy(P,K,ton=(.97,.98,.98)); m=1-.16*sm(t,s+.3,s+2.5); return toz(P*m,t,50,30,guc=.2,by=(.62,1)),{}
def c_ani(t,u,s):
    """özlediği: eşikte el sallayan annesi (hatıra)"""
    P,o=c_anne(t,.45+.35*u,s-1.2); g=P.mean(2,keepdims=True); P=P*.6+g*np.float32([.70,.88,1.03])*.42; return P,dict(isilti=.4,vin=.55)
def c_saril(t,u,s):
    """Ebû Tâlib oğlunu kucaklar"""
    p=pl('ova'); a5=A(5,5); yak=sm(t,a5+.1,a5+1.9); sar=sm(t,a5+.9,a5+2.4); ger=sm(t,A(5,7),E(5,8)+1); dz=.4+.25*u; zo=1.10; P=p.bak(dx=.4-.5*u,dz=dz,zoom=zo); 
    zk=1+.55*sm(t,a5+1.4,A(5,6)+2.5); y=850+330*(zk-1)*1.0; b=.98*zk; kb=yukle('baba7'); ka=yukle('ali7'); n=math.sin(t*1.25); bx=640-60*(zk-1); ax=(1010-290*yak*1.0); ax=W/2+(ax-W/2)*zk+(bx-640)
    sal=math.sin(t*1.15)*.010*sar
    f=t*1.4; r=math.sin(2*math.pi*f)*(1-yak)*(yak>0.02)
    KA=ka.ciz(ax,y+4,b*1.0,{'akol':(-.30*sar,0,-10*sar),'bilek':(-.2*sar,0,0),'abas':(.02+.16*sar,0,5*sar),'govde':(.03*sar,0,0)},f=-1,don=-.035*sar+sal,nefes=n*.5)
    e=.38*sar; yb_=y+58*sar*(zk-1)/.55; bend={'bust':(e+.008*n+sal,0,0),'bbas':(.10*sar+.02*math.sin(t*.8)*sar,0,2*sar)}
    KB=kb.ciz(bx,yb_,b,{**bend,'kol':(.16*sar,2*sar,84*sar)},nefes=n*.5)
    P=golge(P,KB,yb_,(.75,.20),.42,8); P=golge(P,KA,y,(.75,.20),.40,8)
    for (X,r_) in((bx-60*b,46),(bx+40*b,46),(ax-20*b,26),(ax+26*b,26)): P=temas(P,X,y-2,r_*b*1.25,r_*b*.22,.5)
    if sar>.05:
        im0=kb.im; kb.im=uzakel(kb,sm(sar,.05,.45)); KB=kb.ciz(bx,yb_,b,{**bend,'kol':(.16*sar,2*sar,84*sar)},nefes=n*.5); kb.im=im0
    P=koy(P,KB,ton=(.95,.98,1.0)); P=koy(P,KA,ton=(.95,.98,1.0))
    # yakın kol Ali'nin sırtına dolanır (öne bindirilir)
    if sar>.02:
        x0,y0,I=KB; M=onkol(kb,bx,yb_,b,{**bend,'kol':(.16*sar,2*sar,84*sar)},n); 
        if M is not None: xx,yy,J=M; P=koy(P,(xx,yy,J*sm(sar,0,.35)),ton=(.95,.98,1.0))
    return toz(P,t,60,30,guc=.22,by=(.6,1)),dict(ton=(.96,1,1.03))
def c_kucak(t,u,s):
    """yakın plan: Ali'nin başı babasının göğsünde, babanın kolu onu sarar"""
    a5=A(5,5); q=sm(t,s-.3,s+1.5); ok=.5-.5*math.cos(t*1.7); n=math.sin(t*1.25); sal=.012*math.sin(t*.9)*q
    p=pl('ova'); P=p.bak(dx=.5-.5*u,dz=1.3+.5*u,zoom=1.75,py=-110); P=cv2.GaussianBlur(P,(0,0),3.4)
    yk=t>=A(5,7)-.2; b=2.10+.16*sg(t,s,A(5,7)-.2); bx=700; y=1625+(b-2.10)*560
    if yk: b=2.74+.16*sg(t,A(5,7)-.2,A(5,9)-.7); bx=600; y=2025+(b-2.74)*700; P=cv2.GaussianBlur(p.bak(dx=.2-.3*u,dz=1.9+.4*u,zoom=2.2,py=-170),(0,0),4.4)
    kb=yukle('babasar'); ka=yukle('alisar')
    kol=(.10*(1-q)+.010*ok,0,14*(1-q)); poz={**({}),'bust':(.15*q+sal,0,0),'bbas':(.16*q+.012*math.sin(t*.8),2*q,6*q),'kol':kol,'bilek':(.10+.16*q-.10*ok,0,0),'cene':(0,0,3.2*max(kon(t,*Z[5,j],2) for j in(6,7,8)))}; ym={'bgoz':max(kirp(t,2,4.1),.0,sm(t,A(5,7)-.2,A(5,7)+.6)*(1-sm(t,E(5,8)-.2,E(5,8)+.5)))}
    im0=kb.im; kb.im=uzakel(kb,1.); KB=kb.ciz(bx,y,b,poz,ym,nefes=n*.5); kb.im=im0
    ax,ay,ab,adon=AL; KA=ka.ciz(bx+(ax+48*(1-q))*b,y+ay*b,b*ab,{'abas':(-.10*q+.01*n,0,0)},{'agoz':sm(t,s+.75,s+.87)},f=-1,don=adon*q+sal,nefes=n*.6)
    im=kb.im; onkol(kb,0,0,b,poz,n); kb.im=kb.kolim; KK=kb.ciz(bx,y,b,poz,nefes=n*.5); kb.im=im
    ton=(.95,.98,1.0); P=koy(P,KB,ton=ton)
    if KA is not None and KK is not None: # kolun ve başın Ali'ye düşen yumuşak gölgesi
        x0,y0,I=KK; g=np.zeros((H,W),np.float32); g[y0:y0+I.shape[0],x0:x0+I.shape[1]]=I[...,3]; g=cv2.GaussianBlur(np.roll(g,(16,8),(0,1)),(0,0),11); xa,ya,J=KA; J=J.copy(); J[...,:3]*=1-.38*g[ya:ya+J.shape[0],xa:xa+J.shape[1],None]*np.float32([.8,.9,1.]); KA=(xa,ya,J)
        gg=np.zeros((H,W),np.float32); gg[ya:ya+J.shape[0],xa:xa+J.shape[1]]=J[...,3]; gg=cv2.GaussianBlur(gg,(0,0),14); M=np.zeros((H,W),np.float32); xb,yb,Q=KB; M[yb:yb+Q.shape[0],xb:xb+Q.shape[1]]=Q[...,3]; P*=1-.35*(gg*M)[...,None]*np.float32([.8,.9,1.])
    P=koy(P,KA,ton=ton); P=koy(P,KK,ton=ton)
    return toz(P,t,60,30,guc=.22,by=(.6,1)),dict(ton=(.95,1,1.05),isilti=.24)
AL=(-93,-112,.77,-.05)
def uzakel(k,a):
    if not hasattr(k,'um'): m=np.zeros((k.h,k.w),np.uint8); cv2.fillPoly(m,[np.int32(k.T([(352,722),(450,712),(450,756),(396,752),(376,750),(352,748)]))],255); k.um=cv2.GaussianBlur(m,(0,0),1.2).astype(np.float32)[...,None]/255
    return k.im*(1-k.um*a)
def onkol(k,x,y,b,poz,n):
    """babanın öndeki kolu ayrı katman"""
    if not hasattr(k,'kolim'):
        m=np.zeros((k.h,k.w),np.uint8); P=k.T([(196,625),(205,605),(232,612),(262,690),(318,745),(326,757),(350,751),(372,750),(388,755),(402,768),(400,788),(340,790),(300,832),(275,835),(212,770),(196,700)]); cv2.fillPoly(m,[np.int32(P)],255); m=cv2.GaussianBlur(m,(0,0),1.5).astype(np.float32)/255; k.kolim=k.im*m[...,None]
    e=k.im; k.im=k.kolim
    try: return k.ciz(x,y,b,poz,nefes=n*.5)
    finally: k.im=e
def c_nefes(t,u,s):
    """derin nefes; ışık ile gölge yan yana"""
    p=pl('ova'); P=p.bak(dx=-.5+.8*u,dz=.4+.8*u,zoom=1.35 if t<A(5,10)-.35 else 1.8,py=-40 if t<A(5,10)-.35 else -120); P=cv2.GaussianBlur(P,(0,0),1.6 if t<A(5,10)-.35 else 3.2); k=yukle('ali4'); a=A(5,9); ne=arc_(t,a+.1,a+3.6); w=math.sin(t*1.1); yk=t>=A(5,10)-.35; b=2.02+.16*sg(t,A(5,10)-.35,E(5,11)+1.5) if yk else 1.32+.22*sg(t,s,A(5,10)-.35); yn=(1345+75*(b-2.02)/.16) if yk else 1170+90*(b-1.32)/.22; K=k.ciz(800,yn,b,{'govde':(0,0,-7*ne,1+.045*ne),'abas':(-.05*ne+.012*w+.07*icinde2(t,A(5,10)+1.5,E(5,10)+.55,.5),0,-7*ne+4*icinde2(t,A(5,10)+1.5,E(5,10)+.55,.5)),'k1':(.05*ne,0,-5*ne),'k2':(-.05*ne,0,-5*ne),'aetek':(.02*gur(t*.8,2),0,0)},{'agoz':max(kirp(t,5),icinde2(t,a+.5,a+2.4,.3)),'huzun':icinde2(t,A(5,10)+1.5,E(5,10)+.55,.5)}); P=golge(P,K,yn,(.75,.2),.3,8); P=koy(P,K,ton=(.95,.99,1.02))
    # hem sevinç hem hüzün: ışık ile bulut gölgesi aynı anda üstünde
    q=sm(t,A(5,10)-.4,A(5,10)+2.2); gx=np.linspace(0,1,W,dtype=np.float32)[None,:,None]+.10*np.sin(np.linspace(0,3,H,dtype=np.float32))[:,None,None]; m=1/(1+np.exp(-(gx-(1.25-.72*q-.05*math.sin(t*.5)))*16)); yy=np.clip((np.linspace(0,1,H,dtype=np.float32)[:,None,None]-.20)/.60,.35,1); P=P*(1-m*.42*yy*np.float32([.82,.93,1.0]))+P*(1-m)*q*yy*np.float32([.0,.02,.05]); return toz(P,t,60,30,guc=.24,by=(.62,1)),dict(ton=(.98,1,1.02))
def arc_(t,a,b): return math.sin(math.pi*sg(t,a,b))**1.2
KX=930
def kapi_(t,u,dx,dz,zoom,py,x,y,b,poz=None,aralik=0.,titre=0.,bul=0,sadece=False):
    zoom=zoom*(1+.80*dz/6.0); dz=dz*.2; px=dx*.8*pl('kapi0').f/6.4; dx=dx*.2
    if aralik<=0: P=pl('kapi0').bak(dx=dx,dz=dz,zoom=zoom,px=px,py=py)
    else:
        L=[0,3,6,9,12,15,18,21,24,27,30,33]; f=kis(aralik)*(len(L)-1); i=min(len(L)-2,int(f)); f-=i; P=pl('kapi%d'%L[i]).bak(dx=dx,dz=dz,zoom=zoom,px=px,py=py)*(1-f)+pl('kapi%d'%L[i+1]).bak(dx=dx,dz=dz,zoom=zoom,px=px,py=py)*f
    if bul: P=cv2.GaussianBlur(P,(0,0),bul)
    if titre: P=np.roll(P,int(round(titre)),1)
    if sadece: return P
    k=yukle('cift7'); n=math.sin(t*1.35); w={'bbas':(.03+.015*math.sin(t*.8),0,0),'eller':(0,3.5*math.sin(t*1.9),1.2*math.sin(t*3.8))}; 
    if poz: w.update(poz)
    K=k.ciz(x,y,b,w,{'bgoz':kirp(t,2,3.7)},nefes=n*.4); P=golge(P,K,y,(.55,.10),.40,8)
    for (ax,ay,r) in((205,1150,52),(290,1122,50),(370,1130,26),(430,1132,28)): P=temas(P,x+(ax-(k.o[0]+k.w/4))*b,y+(ay-1160)*b,r*b*1.2,r*b*.18,.5)
    return koy(P,K,ton=(.95,.97,1.0))
def c_kapi(t,u,s):
    q=sm(t,s,A(6,0)+1.0); P=kapi_(t,u,-.8+.9*sm(u,0,1),-.55+.75*u,1.02,25,360+90*q,866,.80,{'eller':(0,0,0)}); return toz(P,t,70,18,guc=.26),dict(ton=(.95,1,1.04))
def c_oksa(t,u,s):
    a=2.4; P=kapi_(t,u,-1.0,.9+.2*u,1.75,-60,560,1370+20*u,1.62+.05*u,{'eller':(.03*math.sin(t*a),7*math.sin(t*a),2.5*math.sin(t*a*2)),'akol':(0,0,0)},bul=2.6); return toz(P,t,50,16,guc=.26),dict(ton=(.95,1,1.04))
VUR=[]
def vurus():
    if not VUR:
        d=json.load(open('/home/user/tts/c/6_3.json')); VUR.extend([A(6,3)+w[1]+.10 for w in d['w']][:3])
    return VUR
def c_vur(t,u,s):
    """Tak, tak, tak"""
    kal=sm(t,A(6,2)+.5,A(6,2)+2.2); v=0.; ti=0.
    for a in vurus(): v+=math.exp(-((t-a)/.055)**2); ti+= (2.2*math.exp(-(t-a)*14)*math.sin((t-a)*90) if t>=a else 0)
    P=kapi_(t,u,-.55+.1*u,1.0+.35*u,1.55,30,640+20*u,1130+40*u,1.42+.08*u,{'akol':(-.80*kal,8*kal,-6*kal),'bilek':(-.45*kal+.45*v*kal,4*v,0),'eller':(0,0,0),'bbas':(.05,0,0)},titre=ti)
    for a in vurus():
        if t>a: P=yazkoy(P,yazi('Tak',74,(255,232,170)),1150+(vurus().index(a))*120,330-vurus().index(a)*64-26*sg(t,a,a+1.2),sm(t,a,a+.12)*(1-sm(t,a+1.1,a+2.0)))
    return toz(P,t,60,18,guc=.28),dict(ton=(.95,1,1.04))
def c_ayak(t,u,s):
    """içeriden yaklaşan ayak sesleri: yalnız kapının tokmağı ve eşik"""
    ti=0
    for j in range(6): a=s+.7+j*.62; ti+=(1.1*math.exp(-(t-a)*9)*math.sin((t-a)*60) if t>=a else 0)
    P=kapi_(t,u,.0,2.2+.9*u,1.7,40,0,0,1,titre=ti,sadece=True); return toz(P,t,120,10,guc=.42),dict(ton=(.94,.99,1.05),vin=.55)
def c_aralan(t,u,s):
    q=sm(t,A(6,5)+.1,E(6,5)-.1); P=kapi_(t,u,-.35,.55+.6*u,1.25,20,500,960+20*u,1.02+.05*u,{'eller':(0,0,0),'akol':(.10,0,3),'abas':(-.02-.03*q,0,-2*q)},aralik=q); return toz(P,t,90,14,guc=.34),dict(ton=(.95,1,1.04))
def c_soru(t,u,s):
    k0=1; P=kapi_(t,u,-.05,1.2+1.3*sm(u,0,1),1.35,10,330-160*u,1190+120*u,1.36+.16*u,{'eller':(0,0,0),'abas':(-.05,0,-3)},aralik=1.); kar=sm(t,E(6,6)+1.6,E(6,6)+3.9); return toz(P*(1-kar*.75),t,110,14,guc=.40),dict(ton=(.95,1,1.04),vin=.45)
def c_son(t,u,s):
    p=pl('mekke' if False else 'ova'); P=p.bak(dx=-1+2*u,dz=.4*u,zoom=1.12); q=sm(t,s,s+1.2); P=P*.62; P=toz(P,t,90,60,guc=.32); P=kumruzgar(P,t,480,900,.26,360)
    P=yazkoy(P,yazi('BEN ALİ',132,(255,238,200)),W/2,235,sm(t,s+.4,s+1.4)); P=yazkoy(P,yazi('Amcamın Oğlunun Evine',58,(255,246,226)),W/2,350,sm(t,s+.8,s+1.8)); P=yazkoy(P,yazi('Yazan: Barış İlkan',40,(255,246,226)),W/2,450,sm(t,s+1.2,s+2.2)); P=yazkoy(P,yazi('2. Kitap: Gül Kokulu Ev',44,(255,226,150)),W/2,560,sm(t,s+1.8,s+2.8)); P=yazkoy(P,yazi('baris-ogretmen.github.io/site-1',46,(255,250,235)),W/2,680,sm(t,s+2.2,s+3.2)); return P*(1-sm(t,SON-1.0,SON-.05)),dict(ton=(.97,1,1.03))
# ================= SIRA: (başlangıç, çekim, geçiş süresi) =================
SIRA=[(0,c_baslik,0),(A(1,0)-1.0,c_mekke,.9),(A(1,1)-.35,c_kitlik,.6),(A(1,3)-.5,c_sofra,.6),(A(1,4)-.2,c_baba,.5),(A(1,5)-.6,c_eltut,.6),
 (A(2,0)-.9,c_egil,.7),(A(2,1)-.1,c_babayuz,0),(A(2,2)-.2,c_aliyuz,0),(A(2,3)-.2,c_ikili,.4),(A(2,4)-.5,c_anne,.5),(A(2,5)-.4,c_merak,.5),
 (A(3,0)-1.0,c_yol,.9),(A(3,1)-.4,c_deve,.4),(A(3,2)-.3,c_anlat,.4),(A(3,3)+2.4,c_evimiz,.5),(A(3,4)-.2,c_ogul,.5),(A(3,6)-.5,c_emin,.6),
 (A(4,0)-.9,c_isim,.8),(A(4,2)-.6,c_hurma,.8),(A(4,3)-.1,c_sor,0),(A(4,5)-.3,c_gul,0),(A(4,7)-.1,c_gul2,.4),
 (A(5,0)-.8,c_zip,.8),(A(5,2)-.3,c_kalp,.3),(A(5,3)-.1,c_dur,.2),(A(5,4)+1.9,c_ani,.5),(A(5,5)-.6,c_saril,.5),(A(5,5)+1.0,c_kucak,.0),(A(5,9)-.7,c_nefes,.7),
 (A(6,0)-1.4,c_kapi,.9),(A(6,1)-.3,c_oksa,.3),(A(6,2)-.3,c_vur,.3),(A(6,4)-.3,c_ayak,.4),(A(6,5)-.4,c_aralan,.4),(A(6,6)-.4,c_soru,.5),(KAPANIS-.2,c_son,.8)]
KARART={'c_evimiz','c_emin','c_anne','c_ani','c_sofra','c_son','c_baba','c_yol','c_isim','c_hurma','c_zip','c_saril','c_kapi','c_nefes'}
KES={'c_kucak','c_eltut','c_egil','c_ikili','c_deve','c_anlat','c_gul2','c_kalp','c_dur','c_oksa','c_vur','c_ayak','c_aralan','c_soru'} # aynı mekân: doğrudan kesme
SIRA=[(a,f,0 if f.__name__ in KES else g) for a,f,g in SIRA]
def cekim(i,t):
    s,f,_=SIRA[i]; e=SIRA[i+1][0]+SIRA[i+1][2] if i+1<len(SIRA) else SON; P,o=f(t,kis((t-s)/(e-s)),s); return bitir(P,t,**o)
def kare(t):
    i=max(j for j,q in enumerate(SIRA) if t>=q[0]); s,f,g=SIRA[i]; P=cekim(i,t)
    if g and t<s+g and i:
        if SIRA[i][1].__name__ in KARART or SIRA[i-1][1].__name__ in KARART: q=sg(t,s,s+g); P=(cekim(i-1,t)*(1-sm(q,0,.5)) if q<.5 else P*sm(q,.5,1)) # iki görüntü hiç üst üste binmez
        else: q=sm(t,s,s+g); P=cekim(i-1,t)*(1-q)+P*q
    return adres(P)
if __name__=='__main__':
    import sys
    if sys.argv[1]=='liste':
        for i,q in enumerate(SIRA): print(i,q[1].__name__,round(q[0],2))
    else:
        L=[]
        for a in sys.argv[2:]:
            i,u=a.split(':'); i=int(i); s=SIRA[i][0]; e=SIRA[i+1][0] if i+1<len(SIRA) else SON; t=s+float(u)*(e-s); P=kare(t); P=cv2.resize(P,(800,450),interpolation=cv2.INTER_AREA); P=(np.clip(P,0,1)*255).astype(np.uint8).copy(); cv2.putText(P,f'{i} {SIRA[i][1].__name__} {t:.1f}',(8,20),0,.55,(255,255,255),1,cv2.LINE_AA); P=P.astype(np.float32)/255; L.append(P)
        while len(L)%2: L.append(np.zeros_like(L[0]))
        yaz(np.vstack([np.hstack(L[j:j+2]) for j in range(0,len(L),2)]),sys.argv[1])
