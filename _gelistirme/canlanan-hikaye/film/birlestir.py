"""Ebû Tâlib her sahnede aynı kişi olsun: 3. resmin bedenine 7. resmin başı (aynı yüz, aynı örtü), yelek rengi 5. resme göre"""
import cv2,math,numpy as np
def oku(n): return cv2.imread(f'sp/{n}.png',-1).astype(np.float32),np.load(f'sp/{n}.npy')
def pol(sh,P,b=1): m=np.zeros(sh[:2],np.uint8);cv2.fillPoly(m,[np.int32(P)],255,cv2.LINE_AA);return cv2.GaussianBlur(m,(0,0),b).astype(np.float32)/255
A,o3=oku('cift3'); B,o7=oku('baba7'); T3=lambda P:[((x-o3[0])*2,(y-o3[1])*2) for x,y in P]; T7=lambda P:[((x-o7[0])*2,(y-o7[1])*2) for x,y in P]
# yelek: kum rengi -> kahverengi (yalnız baba, eller hariç)
hsv=cv2.cvtColor(np.clip(A[...,:3],0,255).astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32); m=np.clip((hsv[...,1]-62)/40,0,1)*pol(A.shape,T3([(440,320),(800,320),(810,1060),(640,1060),(480,1040)]),3)
ten=np.clip((hsv[...,1]-112)/30,0,1)*np.clip((14-hsv[...,0])/3,0,1); el=np.maximum(cv2.GaussianBlur((ten>.5).astype(np.float32),(0,0),2),0)*pol(A.shape,T3([(655,680),(748,680),(748,810),(650,810)]),2)*1.3+pol(A.shape,T3([(395,660),(475,660),(470,760),(395,760)]),3)+pol(A.shape,T3([(515,740),(515,1100),(610,1100),(625,640),(560,600)]),3)*.8; m=cv2.GaussianBlur(m*np.clip(1-el,0,1),(0,0),1.2)[...,None]
A[...,:3]=A[...,:3]*(1-m)+A[...,:3]*np.float32([.50,.66,.80])*m
# eski başı kaldır, boynu örtü kapatır
bas=pol(A.shape,T3([(340,240),(530,240),(560,322),(640,326),(668,352),(640,372),(575,385),(548,372),(532,392),(515,420),(505,436),(470,446),(445,440),(430,410),(340,400)]),1.5)
A[...,3]*=1-bas
# omuz çizgisi: örtünün altındaki boşluğu yelek rengiyle doldur
dolgu=pol(A.shape,T3([(505,430),(530,400),(575,374),(620,353),(655,358),(700,402),(650,450),(560,470),(520,455)]),2)[...,None]; ren=np.float32([62,96,142]); bos=(1-A[...,3:]/255)*dolgu; A[...,:3]=A[...,:3]*(1-bos)+ren*bos; A[...,3:]=np.maximum(A[...,3:],dolgu*255*(bos>.02))
g2=pol(A.shape,T3([(440,410),(505,395),(560,380),(560,470),(515,500),(450,470)]),2)[...,None]; b2=(1-A[...,3:]/255)*g2; A[...,:3]=A[...,:3]*(1-b2)+np.float32([72,100,132])*b2; A[...,3:]=np.maximum(A[...,3:],g2*255*(b2>.02))
hd=pol(B.shape,T7([(255,470),(320,455),(372,478),(381,505),(379,532),(365,558),(355,588),(342,607),(326,618),(312,600),(300,606),(270,590),(240,600),(205,622),(178,672),(150,682),(150,650),(172,590),(222,535)]),1.2); B2=B.copy(); B2[...,3]*=hd
cx,cy=T7([(300,560)])[0]; hx,hy=T3([(488,368)])[0]; k=1.42; ac=np.deg2rad(-13); c,n=np.cos(ac)*k,np.sin(ac)*k
M=np.float32([[-c,-n*-1*-1,0],[-n*-1*-1*-1,c,0]]); R=np.float32([[np.cos(ac),-np.sin(ac)],[np.sin(ac),np.cos(ac)]])@np.float32([[-k,0],[0,k]]); M=np.hstack([R,(np.float32([[hx],[hy]])-R@np.float32([[cx],[cy]]))])
pad=60; A=cv2.copyMakeBorder(A,pad,0,0,0,cv2.BORDER_CONSTANT,value=0); M[1,2]+=pad
P=B2.copy(); P[...,:3]*=P[...,3:]/255; W=cv2.warpAffine(P,M.astype(np.float32),(A.shape[1],A.shape[0]),flags=cv2.INTER_CUBIC); a=np.clip(W[...,3:]/255,0,1); top=np.clip(W[...,:3],0,255)
ta=A[...,3:]/255; oa=a+ta*(1-a); rgb=(top+A[...,:3]*ta*(1-a))/np.maximum(oa,1e-3); O=np.dstack([np.clip(rgb,0,255),oa*255]).astype(np.uint8)
cv2.imwrite('sp/cift3b.png',O); np.save('sp/cift3b.npy',np.array([o3[0],o3[1]-pad/2]))
# 6. resim: saç tonu diğerleriyle aynı kahve
S,o=oku('ali6'); h=cv2.cvtColor(S[...,:3].astype(np.uint8),cv2.COLOR_BGR2HSV).astype(np.float32); L=S[...,:3].mean(2); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]
m=pol(S.shape,T([(330,280),(580,280),(580,400),(545,360),(500,345),(450,355),(420,400),(400,470),(370,470),(340,400)]),4)*np.clip((120-L)/40,0,1); m=cv2.GaussianBlur(m,(0,0),1)[...,None]; S[...,:3]=S[...,:3]*(1-m)+np.clip(S[...,:3]*np.float32([1.06,1.14,1.20])+6,0,255)*m; 
for P in ([(392,850),(425,770),(432,800),(425,880)],): pass
al=S[...,3]; k=cv2.getStructuringElement(2,(61,61)); fe=pol(S.shape,T([(300,730),(375,730),(372,870),(295,870)]),1)+pol(S.shape,T([(440,790),(515,790),(520,920),(440,920)]),1); kap=cv2.morphologyEx((al>90).astype(np.uint8)*255,cv2.MORPH_CLOSE,k).astype(np.float32); org=cv2.resize(cv2.imread('/home/claude/site-1/ali6.jpg'),None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC).astype(np.float32)[int(o[1]*2):,int(o[0]*2):][:S.shape[0],:S.shape[1]]
hh=cv2.cvtColor(np.clip(org,0,255).astype(np.uint8),cv2.COLOR_BGR2HSV); fe=fe*(hh[...,0]<17)*(hh[...,1]>70)
yeni=np.clip(cv2.GaussianBlur(cv2.erode(kap,np.ones((3,3))),(0,0),1)*np.clip(fe,0,1)-al,0,255); q=(yeni>20)[...,None]; q=cv2.GaussianBlur(q.astype(np.float32),(0,0),1)[...,None]; S[...,:3]=S[...,:3]*(1-q)+org*q; S[...,3]=np.maximum(al,al+yeni)
cv2.imwrite('sp/ali6b.png',S.astype(np.uint8)); np.save('sp/ali6b.npy',o)
S,o=oku('ali5'); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]; S[...,3]*=1-pol(S.shape,T([(341,748),(372,735),(376,800),(356,802),(346,782)]),1); cv2.imwrite('sp/ali5b.png',S.astype(np.uint8)); np.save('sp/ali5b.npy',o)
# el tek başına: 7. resimdeki babanın elleri arasındaki saç artığı
S,o=oku('baba7'); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]; L=S[...,:3].mean(2); m=pol(S.shape,T([(396,738),(460,730),(460,800),(380,790),(398,770)]),1)*np.clip((95-L)/20,0,1); S[...,3]*=1-cv2.dilate(m,np.ones((3,3))); cv2.imwrite('sp/baba7b.png',S.astype(np.uint8)); np.save('sp/baba7b.npy',o)
# 7. resimdeki Ali: babanın eli altında kalan saç tepesi
S,o=oku('ali7'); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]; pad=30; S=cv2.copyMakeBorder(S,pad,0,pad,0,cv2.BORDER_CONSTANT,value=0); o2=np.array([o[0]-pad/2,o[1]-pad/2]); T=lambda P:[((x-o2[0])*2,(y-o2[1])*2) for x,y in P]
ust_=[(343+49+math.cos(q)*51.5,784+math.sin(q)*44) for q in np.linspace(math.pi*.97,math.pi*1.78,26)]; tp=ust_+[(441,747),(436,760),(410,790),(380,800),(345,800)]; m=pol(S.shape,T(tp),1.2)[...,None]; K=np.zeros_like(S[...,:3]); yy,xx=np.mgrid[0:S.shape[0],0:S.shape[1]].astype(np.float32); (qx,qy),=T([(405,745)]); d=np.clip(1-np.hypot(xx-qx,(yy-qy)*1.3)/90,0,1)[...,None]; K[:]=np.float32([30,52,92]); K=K+d*np.float32([34,58,72])
rs=np.random.RandomState(5)
for i in range(15):
    f=i/14; a=T([(428-8*f,744+f*3)])[0]; b=T([(346+f*70,802-6*f)])[0]; c=T([(352+f*62,738+f*26)])[0]; pts=[((1-u)**2*a[0]+2*u*(1-u)*c[0]+u*u*b[0],(1-u)**2*a[1]+2*u*(1-u)*c[1]+u*u*b[1]) for u in np.linspace(0,1,24)]; KK=K.astype(np.uint8).copy(); cv2.polylines(KK,[np.int32(np.array(pts)*8)],False,(20,37,72) if i%2 else (40,68,108),1,cv2.LINE_AA,3); K=KK.astype(np.float32)
K=cv2.GaussianBlur(K,(0,0),.9); A0=S[...,3:]/255; ust=np.maximum(m*(1-A0),m*pol(S.shape,T([(340,770),(395,770),(440,742),(440,775),(400,795),(345,800)]),6)[...,None]*.85); S[...,:3]=S[...,:3]*(1-ust)+K*ust; S[...,3:]=np.maximum(S[...,3:],m*255)
kk=np.zeros(S.shape[:2],np.uint8); cv2.polylines(kk,[np.int32(np.array(T(tp[:27]))*8)],False,255,3,cv2.LINE_AA,3); kk=cv2.GaussianBlur(kk,(0,0),.7).astype(np.float32)[...,None]/255; S[...,:3]=S[...,:3]*(1-kk)+np.float32([18,30,58])*kk; S[...,3:]=np.maximum(S[...,3:],kk*255)
cv2.imwrite('sp/ali7b.png',np.clip(S,0,255).astype(np.uint8)); np.save('sp/ali7b.npy',o2)
S,o=oku('baba7b'); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]
for P in ([(352,747),(372,743.5),(397,742),(401,768),(390,757),(376,751.5),(354,750)],[(409,715),(445,715),(445,770),(403,756),(400,742),(409,737)],[(319,788),(327,785),(340,786),(334,796),(319,796)]): S[...,3]*=1-pol(S.shape,T(P),.8)
cv2.imwrite('sp/baba7b.png',np.clip(S,0,255).astype(np.uint8))
for n in('cift5','baba5'):
    S,o=oku(n); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]; k=np.clip((S[...,:3].min(2)-175)/35,0,1); k=cv2.dilate(k,np.ones((5,5)))*pol(S.shape,T([(632,790),(668,790),(668,862),(636,862)]),1)
    S[...,3]*=1-np.clip(k*1.3,0,1)
    if n=='cift5':
        for P in([(372,785),(388,785),(388,802),(372,802)],[(399,832),(406,832),(410,846),(400,846)],[(428,822),(433,822),(433,834),(428,834)]): S[...,3]*=1-pol(S.shape,T(P),1)
    cv2.imwrite(f'sp/{n}.png',np.clip(S,0,255).astype(np.uint8))
