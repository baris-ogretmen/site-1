import json,sys; sys.path.insert(0,'/home/user/tts')
from metin import S
import glob
BAS=2.2
# cümleden SONRAKİ boşluk (sn)
B={(0,0):.5,(0,1):2.6,(1,0):.9,(1,1):.5,(1,2):1.3,(1,3):.6,(1,4):1.5,(1,5):.35,(1,6):1.8,(2,0):.6,(2,1):.5,(2,2):.55,(2,3):1.1,(2,4):.9,(2,5):1.9,(3,0):1.0,(3,1):1.0,(3,2):.35,(3,3):.6,(3,4):.7,(3,5):.8,(3,6):2.4,(4,0):.6,(4,1):1.3,(4,2):1.2,(4,3):.35,(4,4):.9,(4,5):.35,(4,6):.35,(4,7):1.9,(5,0):.7,(5,1):1.2,(5,2):1.4,(5,3):.7,(5,4):1.2,(5,5):1.3,(5,6):.5,(5,7):.6,(5,8):1.5,(5,9):1.5,(5,10):.5,(5,11):2.6,(6,0):1.0,(6,1):1.0,(6,2):.5,(6,3):1.0,(6,4):1.6,(6,5):2.0,(6,6):4.0}
t=BAS; Z={}; L=[]
for i,(ad,c) in enumerate(S):
    for j,m in enumerate(c):
        d=json.load(open(f'/home/user/tts/c/{i}_{j}.json')); Z[i,j]=(t,t+d['sn']); L.append(dict(s=i,c=j,m=m,a=round(t,3),b=round(t+d['sn'],3),w=d['w'])); t+=d['sn']+B[i,j]
KAPANIS=t; SON=t+7.0
if __name__=='__main__': print(SON,[ (i,round(Z[i,0][0],1)) for i in range(7)]); json.dump(dict(son=SON,kapanis=KAPANIS,c=L,s=[a for a,_ in S]),open('/home/user/w/zaman.json','w'),ensure_ascii=False)
