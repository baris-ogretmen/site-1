"""Ses: anlatım + özgün hafif müzik + ortam sesleri (hepsi burada üretilir)"""
import numpy as np,json,math,soundfile as sf
from scipy.signal import butter,sosfilt,fftconvolve
import sahneler as Q
from zaman import Z,SON,KAPANIS
SR=44100; N=int(SON*SR); rs=np.random.RandomState(11)
CK={f.__name__:(a,(Q.SIRA[i+1][0] if i+1<len(Q.SIRA) else SON)) for i,(a,f,_) in enumerate(Q.SIRA)}
def sz(x,a,b=None,t='low'): return sosfilt(butter(2,[a,b] if b else a,t if not b else 'band',fs=SR,output='sos'),x)
def koy(D,x,t,g=1.,pan=0.):
    i=int(t*SR); 
    if i<0 or i>=N: return
    x=x[:N-i]; D[0,i:i+len(x)]+=x*g*math.cos((pan+1)*math.pi/4); D[1,i:i+len(x)]+=x*g*math.sin((pan+1)*math.pi/4)
# --- anlatım
an=np.zeros(N)
for (i,j),(a,b) in Z.items():
    x,_=sf.read(f'/home/user/tts/c/{i}_{j}.wav'); k=int(a*SR); an[k:k+len(x)]+=x
an=sz(an,75,t='high'); an=an+.18*sz(an,130,260)+.10*sz(an,2600,5200); r=np.sqrt(np.mean(an[np.abs(an)>.02]**2)); an=np.tanh(an*.16/r*1.0)*.98
# --- müzik
M=np.zeros((2,N))
def tel(f,sn=2.8,sert=.5):
    n=int(SR/f); y=np.zeros(int(sn*SR)); b=rs.uniform(-1,1,n); b=np.convolve(b,np.ones(5)/5,'same'); 
    # hızlı Karplus: her periyotta süzgeç
    k=len(y)//n+1; L=[b]
    for q in range(k-1): c=L[-1]; L.append((.5*c+.5*np.roll(c,1))*(.9965-.0008*(f/200)))
    y=np.concatenate(L)[:len(y)]; return y*np.minimum(1,np.arange(len(y))/60)*np.exp(-np.arange(len(y))/SR*.9)
def yastik(f,sn):
    t=np.arange(int(sn*SR))/SR; y=0
    for d in(-.0022,0,.0025): y=y+np.sin(2*np.pi*f*(1+d)*t+rs.uniform(0,6))+.32*np.sin(4*np.pi*f*(1+d)*t)+.10*np.sin(6*np.pi*f*t)
    e=np.minimum(1,t/1.6)*np.minimum(1,(sn-t)/1.9).clip(0); return y*e/3
def nefesli(f,sn):
    t=np.arange(int(sn*SR))/SR; vib=.0045*np.sin(2*np.pi*4.7*t)*np.minimum(1,t/.8); ph=2*np.pi*np.cumsum(f*(1+vib))/SR; h=sz(rs.normal(0,1,len(t)),f*.9,f*2.3)*.06; e=np.minimum(1,t/.22)*np.minimum(1,(sn-t)/.35).clip(0); return (np.sin(ph)+.28*np.sin(2*ph)+.12*np.sin(3*ph)+h)*e
hz=lambda m:440*2**((m-69)/12)
VU=60/66; OL=VU*4
# akorlar (re minör / fa majör çevresi)
A_=[(50,57,62,65),(46,53,58,62),(53,57,60,65),(48,55,60,64)]; B_=[(53,60,65,69),(48,55,60,64),(50,57,62,65),(46,53,58,65)]; C_=[(50,57,62,65),(43,55,58,62),(46,53,58,62),(45,57,61,64)]
SA=[Z[i,0][0] for i in range(7)]
def bolum(t): return max(i for i in range(7) if t>=SA[i]-1.2) if t>=SA[0]-1.2 else 0
ez=[74,72,69,70,69,67,65,67,69,65,62,64,65,67,69,72]; t=.2; o=0
while t<SON-2:
    b=bolum(t); A={0:B_,1:C_,2:A_,3:B_,4:B_,5:B_ if not CK['c_dur'][0]<t<CK['c_nefes'][0] else A_,6:A_}[b]; ak=A[o%4]; s=.9 if b in(0,3,5) else .7
    for q,m in enumerate(ak): koy(M,yastik(hz(m),OL+2.0),t,.030 if q else .046,(-.4,.3,-.15,.45)[q])
    if b not in(1,) or o%2==0:
        des=[0,2,1,3,2,1,3,2] if b in(3,5) else [0,None,2,None,3,None,1,None]
        for q,d in enumerate(des):
            if d is not None: koy(M,tel(hz(ak[d]+(12 if b in(3,5) or d>1 else 0))),t+q*VU/2+rs.uniform(-.012,.012),.085*s*rs.uniform(.7,1),(-.3,.35)[q%2])
    # kısa ezgi yalnız cümle aralarında duyulacak kadar hafif
    if o%2==1:
        for q in range(2): m=ez[(o+q*3)%16]; koy(M,nefesli(hz(m),VU*1.8),t+q*2*VU,.026,.1)
    t+=OL; o+=1
# oda yankısı
ir=rs.normal(0,1,(2,int(1.9*SR)))*np.exp(-np.arange(int(1.9*SR))/SR*3.4); ir=np.array([sz(q,3200) for q in ir]); ir/=np.sqrt((ir**2).sum(1,keepdims=True)); M=M+.42*np.array([fftconvolve(M[c],ir[c])[:N] for c in(0,1)])
M*=np.minimum(1,np.arange(N)/SR/1.5)*np.clip((SON-np.arange(N)/SR)/3.2,0,1)
# --- ortam
F=np.zeros((2,N)); tt=np.arange(N)/SR
g=rs.normal(0,1,N); w=sz(g,240,720)+.5*sz(rs.normal(0,1,N),900,1900)*.5; mod=.5+.35*np.interp(tt,np.arange(0,SON+3,2.2),rs.uniform(-1,1,len(np.arange(0,SON+3,2.2))))
def zarf(L,g=.8):
    e=np.zeros(N)
    for a,b,v in L: e=np.maximum(e,v*np.clip((tt-a)/g+.5,0,1)*np.clip((b-tt)/g+.5,0,1))
    return e
dis=zarf([(0,CK['c_sofra'][0],1),(CK['c_sofra'][0],CK['c_baba'][0],.15),(CK['c_baba'][0],CK['c_yol'][0],.35),(CK['c_yol'][0],CK['c_hurma'][0],1),(CK['c_hurma'][0],CK['c_zip'][0],.45),(CK['c_zip'][0],CK['c_kapi'][0],1),(CK['c_kapi'][0],KAPANIS,.3),(KAPANIS,SON,.8)]); F+=np.stack([w,np.roll(w,900)])*mod*dis*.055
yap=sz(rs.normal(0,1,N),2200,6500)*np.clip(np.interp(tt,np.arange(0,SON+3,.7),rs.uniform(-.4,1,len(np.arange(0,SON+3,.7)))),0,1); F+=yap*zarf([(CK['c_hurma'][0],CK['c_zip'][0],1)])*.020
def adim(sn=.17,g=1.,kum=1):
    n=int(sn*SR); t=np.arange(n)/SR; x=sz(rs.normal(0,1,n),500 if kum else 160,3800 if kum else 900)*np.sin(np.pi*np.minimum(1,t/sn))**.7*np.exp(-t*9); 
    if not kum: x=x*.5+np.sin(2*np.pi*(95-120*t)*t)*np.exp(-t*30)*1.1
    return x*g
a,b=CK['c_yol'][0],CK['c_evimiz'][0]
for (a,b) in((CK['c_yol'][0],CK['c_evimiz'][0]),(CK['c_ogul'][0],CK['c_emin'][0]),(CK['c_isim'][0],CK['c_hurma'][0])):
    q=math.ceil(a*1.72)
    while q/1.72<b: koy(F,adim(.2,1),q/1.72,.085,-.1+.2*(q%2)); q+=1
    q=math.ceil(a*2.44)
    while q/2.44<b: koy(F,adim(.12,1),q/2.44+.05,.040,-.3); q+=1
def kus():
    n=int(.13*SR); t=np.arange(n)/SR; f=rs.uniform(2500,3600); return np.sin(2*np.pi*(f*t+rs.choice([-1,1])*2600*t*t))*np.sin(np.pi*t/.13)**2
for (a,b,adt) in((CK['c_mekke'][0]+1.5,CK['c_kitlik'][0],4),(CK['c_hurma'][0]+.5,CK['c_zip'][0]-1,13),(CK['c_nefes'][0]+1,CK['c_kapi'][0]-1,4)):
    for _ in range(adt):
        t0=rs.uniform(a,b); 
        for q in range(rs.randint(2,5)): koy(F,kus(),t0+q*.17,.020,rs.uniform(-.8,.8))
s0,e0=CK['c_zip']; i=0
while s0+(i+.9)*1.02<e0+.2: koy(F,adim(.30,1.4),s0+(i+.90)*1.02,.17,.15*(-1)**i); koy(F,adim(.12,1),s0+(i+.16)*1.02,.07); i+=1
v=CK['c_kalp'][0]; 
while v<CK['c_dur'][0]:
    for d,g_ in((0,1),(.17,.7)): n=int(.16*SR); t=np.arange(n)/SR; koy(F,np.sin(2*np.pi*(62-90*t)*t)*np.exp(-t*22)*np.minimum(1,t/.006),v+d,.30*g_)
    v=v+1/2.1
def tak():
    n=int(.22*SR); t=np.arange(n)/SR; x=np.sin(2*np.pi*182*t)*np.exp(-t*34)+.7*np.sin(2*np.pi*317*t)*np.exp(-t*48)+.35*np.sin(2*np.pi*640*t)*np.exp(-t*80); x[:260]+=rs.normal(0,.6,260)*np.linspace(1,0,260); return x
for a in Q.vurus(): koy(F,tak(),a,.30,.15)
for j in range(6): koy(F,adim(.2,1,0),CK['c_ayak'][0]+.7+j*.62,.05+.030*j,.05)
a=Z[6,5][0]; n=int(2.6*SR); t=np.arange(n)/SR; fr=np.cumsum(np.interp(t,np.arange(0,2.8,.12),rs.uniform(26,58,24)))/SR; gic=np.sign(np.sin(2*np.pi*fr))*np.exp(-((fr%1)*7)); gic=sz(gic,420,1500)+.6*sz(gic,1500,2600); koy(F,gic*np.sin(np.pi*t/2.6)**.8,a+.1,.13,.1)
def nf(sn,yon): n=int(sn*SR); t=np.arange(n)/SR; return sz(rs.normal(0,1,n),500,2300)*np.sin(np.pi*(t/sn)**(.7 if yon else 1.4))**2
a=Z[5,9][0]; koy(F,nf(1.5,1),a+.2,.045); koy(F,nf(1.9,0),a+1.9,.035)
# --- karışım: anlatım varken müzik kısılır
e=np.convolve((np.abs(an)>.015).astype(float)[::441],np.ones(45)/45,'same'); e=np.interp(tt,np.arange(len(e))/100,np.clip(e*2.4,0,1)); e=np.convolve(e[::441],np.ones(30)/30,'same'); e=np.interp(tt,np.arange(len(e))/100,e)
def yaz(ad,X): X=np.tanh(X*1.05)*.96; sf.write(ad,X.T.astype(np.float32),SR,subtype='PCM_16')
yaz('ses.wav',an*.92+M*(1-.62*e)*1.15+F*(1-.35*e)*1.2)
rms=lambda x:20*math.log10(np.sqrt(np.mean(x**2))+1e-9); print('anlatim',rms(an[np.abs(an)>.01]),'muzik',rms(M),'konusurken',rms((M*(1-.62*e))[:,e>.8]),'ortam',rms(F),'tepe',np.abs(an*.92+M+F).max())
