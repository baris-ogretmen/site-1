"""Ebû Tâlib her sahnede aynı kişi olsun: 3. resmin bedenine 7. resmin başı (aynı yüz, aynı örtü), yelek rengi 5. resme göre"""
import cv2,math,numpy as np
def oku(n): return cv2.imread(f'sp/{n}.png',-1).astype(np.float32),np.load(f'sp/{n}.npy')
def pol(sh,P,b=1): m=np.zeros(sh[:2],np.uint8);cv2.fillPoly(m,[np.int32(P)],255,cv2.LINE_AA);return cv2.GaussianBlur(m,(0,0),b).astype(np.float32)/255
def cizgi(S,P,k=3,renk=(20,30,56),yum=.7,al=1.):
    m=np.zeros(S.shape[:2],np.uint8); P=np.array(P,np.float32); q=[P[0]]
    for i in range(1,len(P)-1): 
        for u in np.linspace(0,1,8): a=(P[i-1]+P[i])/2 if i>1 else P[0]; b=(P[i]+P[i+1])/2 if i<len(P)-2 else P[-1]; q.append((1-u)**2*a+2*u*(1-u)*P[i]+u*u*b)
    cv2.polylines(m,[np.int32(np.array(q)*8)],False,255,k,cv2.LINE_AA,3); m=(cv2.GaussianBlur(m,(0,0),yum).astype(np.float32)/255*al)[...,None]; m=np.clip(m,0,1); return m
def ciz_(S,P,k=3,renk=(20,30,56),yum=.7,al=1.,ic=False):
    m=cizgi(S,P,k,renk,yum,al); m=m*(S[...,3:]/255) if ic else m; S[...,:3]=S[...,:3]*(1-m)+np.float32(renk)*m; 
    if not ic: S[...,3:]=np.maximum(S[...,3:],m*255)
for n in('cift7','ali7b'): # yandan yüz: kenar artığı ve ağız
    S,o=oku(n); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]
    S[...,3]*=1-pol(S.shape,T([(449.7,773),(458,773),(458,794),(453,794),(450.6,789)]),.6); S[...,3]*=1-pol(S.shape,T([(451.6,811.5),(458,806),(458,840),(447,828),(447.5,822),(450,816)]),.6)
    (sx,sy),=T([(434,816)]); r=np.median(S[int(sy)-3:int(sy)+4,int(sx)-3:int(sx)+4,:3].reshape(-1,3),0); m=pol(S.shape,T([(439,809),(451.5,809),(450.5,815),(448,820),(447,825),(440,824)]),.9)[...,None]*(S[...,3:]/255); S[...,:3]=S[...,:3]*(1-m)+np.float32(r)*np.float32([1.03,1.05,1.06])*m
    ciz_(S,T([(453.6,800),(451.5,808),(450.6,811.5),(451.3,814),(449,817.5),(448.6,820),(446.5,824.5),(441,830)]),3); ciz_(S,T([(450.3,814.6),(446,817.5),(440.5,814)]),3,(34,40,92),ic=True)
    cv2.imwrite(f'sp/{n}.png',np.clip(S,0,255).astype(np.uint8))
S,o=oku('ali4'); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]; m=pol(S.shape,T([(397.5,858),(410,858),(410,884),(401,880)]),.8); S[...,3]*=1-m; ciz_(S,T([(393,850),(398,868),(401.5,888),(403.5,911)]),4); cv2.imwrite('sp/ali4.png',np.clip(S,0,255).astype(np.uint8))
S,o=oku('cift3b'); T=lambda P:[((x-o[0])*2,(y-o[1])*2) for x,y in P]
b=pol(S.shape,T([(560,325),(720,325),(780,480),(640,400),(570,360)]),6); a=S[...,3]/255; y=np.clip((cv2.GaussianBlur(a,(0,0),4)-.5)*3+.5,0,1); S[...,3]=255*(a*(1-b)+y*b)
ciz_(S,T([(560,398),(610,408),(655,432),(690,478)]),26,(26,44,74),7,.75,ic=True)
ciz_(S,T([(586,345),(618,355),(652,358),(676,380),(704,410)]),4); ciz_(S,T([(690,482),(700,485),(713,486)]),3,ic=True)
cv2.imwrite('sp/cift3b.png',np.clip(S,0,255).astype(np.uint8))
