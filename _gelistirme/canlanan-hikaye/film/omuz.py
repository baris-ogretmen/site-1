"""5. resim: Ali'nin sol omzu ve kolu (eskiden saydam kalmıştı) özgün resimden geri konur"""
import cv2,numpy as np
S=cv2.imread('sp/cift5_v61.png',-1).astype(np.float32);o=np.load('sp/cift5.npy');R=cv2.resize(cv2.imread('/home/claude/site-1/ali5.jpg'),None,fx=2,fy=2,interpolation=cv2.INTER_CUBIC).astype(np.float32); R=cv2.bilateralFilter(R,7,18,3)
R=R[int(o[1]*2):int(o[1]*2)+S.shape[0],int(o[0]*2):int(o[0]*2)+S.shape[1]]
def pol(P,b): m=np.zeros(S.shape[:2],np.uint8);cv2.fillPoly(m,[np.int32([((x-o[0])*2,(y-o[1])*2) for x,y in P])],255,cv2.LINE_AA);return cv2.GaussianBlur(m,(0,0),b).astype(np.float32)[...,None]/255
m=pol([(340,800),(349,796),(357,794),(362,784),(367,783),(373,785),(380,790),(384,798),(389,811),(396,824),(400,835),(402,841),(408,845),(407,851),(395,858),(380,858),(374,845),(372,815),(355,806)],1.0)
S[...,:3]=S[...,:3]*(1-m)+R*m; S[...,3:]=np.maximum(S[...,3:],m*255)
S[...,3:]*=1-pol([(438,738),(439,780),(430,790),(415,795),(412,799),(422,776),(432,755)],.8)*np.clip((S[...,:3].min(2)-150)/40,0,1)[...,None]
cv2.imwrite('sp/cift5.png',np.clip(S,0,255).astype(np.uint8))
