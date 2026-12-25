# ROTA-X v3 · resimlerden 3B dünya dokuları: 180° ufuk şeridi + döşenebilir zemin
import sys,cv2,numpy as np
A=cv2.imread(sys.argv[1]); out=sys.argv[2]
h2,w2=A.shape[0]//2,A.shape[1]//2
rng=np.random.default_rng(7)
# ad, sütun, satır, ufuk satırı, aynadan silinecek kutular (x0,y0,x1,y1)
D=[('orman',0,0,318,[]),
   ('mars',1,0,276,[(690,0,826,150,556,150),(570,140,826,268,310,128)]),
   ('ay',0,1,272,[(545,0,828,196,250,132)]),
   ('deniz',1,1,283,[(670,75,810,215,530,140)])]
for ad,cx,cy,uf,sil in D:
    im=A[cy*h2+3:(cy+1)*h2-3, cx*w2+3:(cx+1)*w2-3].copy(); H,W=im.shape[:2]
    ay=im.copy()
    for (x0,y0,x1,y1,kx,kh) in sil:   # kutu, kopyanın alındığı x, kaynak yüksekliği
        w_,h_=x1-x0,y1-y0; src=cv2.resize(im[y0:y0+kh,kx:kx+w_],(w_,h_)).astype(float); f=26
        m=np.zeros((h_+2*f,w_+2*f),np.float32); m[(0 if y0==0 else 2*f):h_,2*f:w_]=1
        m=cv2.GaussianBlur(m,(0,0),f*.42)[f:-f,f:-f,None]; 
        ay[y0:y1,x0:x1]=np.clip(src*m+ay[y0:y1,x0:x1]*(1-m),0,255).astype(np.uint8)
    pano=np.concatenate([im,ay[:,::-1]],1)
    son=min(H,uf+44); pano=pano[:son]
    pano=cv2.resize(pano,(2048,int(round(son*2048/pano.shape[1]))),interpolation=cv2.INTER_LANCZOS4)
    cv2.imwrite(f'{out}/{ad}-ufuk.webp',pano,[cv2.IMWRITE_WEBP_QUALITY,84])
    # zemin: perspektifi düzelt, sonra dikişsiz dokuya dönüştür
    N=512; y0=int(uf+(H-uf)*.4); g=im[y0:]; g=cv2.resize(g,(W,int(g.shape[0]*1.9)),interpolation=cv2.INTER_CUBIC).astype(np.float32)
    ort=g.reshape(-1,3).mean(0); g=g-cv2.GaussianBlur(g,(0,0),40)*.85+ort*.85   # geniş ışık farkını al
    T=np.tile(ort,(N,N,1)).astype(np.float32); P=min(190,g.shape[0]-2); k=np.hanning(P+2)[1:-1]; K=np.clip(np.outer(k,k)*2.6,0,1)[...,None]
    pts=[(i,j) for i in range(0,N,86) for j in range(0,N,86)]; rng.shuffle(pts)
    for (i,j) in pts:
        a=rng.integers(0,g.shape[0]-P+1); b=rng.integers(0,W-P); p=g[a:a+P,b:b+P]
        if rng.random()<.5:p=p[:,::-1]
        iy=(np.arange(P)+i)%N; ix=(np.arange(P)+j)%N
        T[np.ix_(iy,ix)]=T[np.ix_(iy,ix)]*(1-K)+p*K
    cv2.imwrite(f'{out}/{ad}-zemin.webp',np.clip(T,0,255).astype(np.uint8),[cv2.IMWRITE_WEBP_QUALITY,80])
    uz=im[uf+4:uf+22].reshape(-1,3).mean(0)[::-1]; us=im[:14].reshape(-1,3).mean(0)[::-1]; z=ort[::-1]
    print(ad,'ufuk orani',round(uf/son,4),'oran',round(son/(2*W),4),'uzak',uz.round(),'ust',us.round(),'zemin',z.round())
