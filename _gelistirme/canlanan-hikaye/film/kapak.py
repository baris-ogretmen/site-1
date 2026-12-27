from sahneler import *
G='/home/claude/site-1/gorseller/'; os.makedirs(G+'canlanan',exist_ok=True)
def sahne(cx,b,y,zoom,dz):
    p=pl('yol'); t=83.12; P=p.bak(dx=.1,dy=.10,dz=dz,zoom=zoom,py=-30); P=uclu(P,p,t,cx,y,b); P=kumruzgar(P,t,640,900,.22,380); return toz(P,t,60,60,guc=.22,by=(.62,1)),t
P,t=sahne(785,.73,812,1.1,.6); P=bitir(P,t); 
Q_=P[:,440:1160].copy(); Q_=cv2.resize(Q_,(1080,1350),interpolation=cv2.INTER_CUBIC)
def yz(P,Y,cx,cy):
    h,w=Y.shape[:2];x,y=int(cx-w/2),int(cy-h/2);x0,y0,x1,y1=max(0,x),max(0,y),min(P.shape[1],x+w),min(P.shape[0],y+h);K=Y[y0-y:y1-y,x0-x:x1-x];P[y0:y1,x0:x1]=P[y0:y1,x0:x1]*(1-K[...,3:])+K[...,:3];return P
Q_=yz(Q_,yazi('BEN ALİ',168,(255,238,200)),540,130); Q_=yz(Q_,yazi('Canlanan Hikâye',66,(255,214,120)),540,262)
g=np.clip((np.arange(1350)-1215)/70,0,1)[:,None,None]*.62; Q_=Q_*(1-g); Q_=yz(Q_,yazi('1. Kitap · Amcamın Oğlunun Evine',44,(255,246,226)),540,1262); Q_=yz(Q_,yazi('Barış İlkan · baris-ogretmen.github.io/site-1',34,(255,250,235)),540,1316)
yaz(np.clip(Q_,0,1),G+'ben-ali-1-canlanan-kapak.png'); cv2.imwrite('m1.png',(np.clip(Q_,0,1)*255).astype(np.uint8))
P,t=sahne(800,.80,862,1.1,.6); P=adres(yazkoy(yazkoy(bitir(P,t),yazi('BEN ALİ',150,(255,238,200)),400,190),yazi('Amcamın Oğlunun Evine',50,(255,246,226)),400,310)); cv2.imwrite(G+'canlanan/ben-ali-1-poster.jpg',cv2.resize((np.clip(P,0,1)*255).astype(np.uint8),(1280,720),interpolation=cv2.INTER_AREA),[cv2.IMWRITE_JPEG_QUALITY,84])
