import cv2,numpy as np,os
os.makedirs('kesik',exist_ok=True)
ER={'aslan':4,'caretta':3,'leylek':1,'esya':1}
SINIR={'ot':(1.28,.55),'cim':(.95,.6),'kum':(1.06,.62),'banyan':(1.12,.85),'yuva':(1.12,.92)}
def mat(ad):
    I=cv2.imread(f'src/{ad}.jpg').astype(np.float32)[:,:,::-1]
    bg=np.median(np.concatenate([I[:8].reshape(-1,3),I[-8:].reshape(-1,3)]),0)
    m=np.minimum(I[...,0],I[...,2])-I[...,1]; mb=min(bg[0],bg[2])-bg[1]
    a=1-np.clip((m-8)/(mb*.93-8),0,1); a=np.clip((a-.06)/.9,0,1)
    C=(I-(1-a[...,None])*bg)/np.maximum(a[...,None],.05)
    lim=C[...,1]+10+np.maximum(0,(C[...,0]-C[...,1])*0)       # mor saçılımı temizle
    C[...,2]=np.minimum(C[...,2],np.maximum(lim,C[...,1]*1.06))
    kenar=a<.95; C[...,0]=np.where(kenar&(C[...,0]>C[...,1]*1.9),C[...,1]*1.7,C[...,0])
    C=np.clip(C,0,255)
    from scipy import ndimage as nd
    temiz=(m<12)&(a>.97); temiz=nd.binary_erosion(temiz,iterations=ER.get(ad,1))
    if ad=='esya': temiz|=(m<2)&(a>.99)&(nd.uniform_filter(a,3)>.7)
    ix=nd.distance_transform_edt(~temiz,return_distances=False,return_indices=True)
    N=C[ix[0],ix[1]]; k=(~temiz)[...,None]; L=C.mean(-1,keepdims=True); LN=N.mean(-1,keepdims=True)
    C=np.where(k,N*np.clip(L/np.maximum(LN,8),.75,1.15),C); C=np.clip(C,0,255)
    if ad=='aslan':
        band=nd.minimum_filter(a,9)<.9; band[:, :]&=True
        dis=(C[...,0]>200)&(C[...,1]>185)
        C[...,2]=np.where(band&~dis,np.minimum(C[...,2],C[...,1]*.62+6),C[...,2]);C[...,0]=np.where(band&~dis,np.minimum(C[...,0],C[...,1]*1.5+6),C[...,0])
    return np.dstack([C,a*255]).astype(np.uint8)
S={'aslan':dict(yuru=(0,60,690,500),atla=(690,60,1390,460),kukre=(1400,40,2010,530),kokla=(690,680,1330,1070),yat=(1340,690,2048,1050)),
'leylek':dict(uc=(30,60,520,430),alcal=(520,220,1000,490),suzul=(1020,170,1600,450),dur=(1640,60,2010,545),ev=(0,670,530,1030),yuva=(560,620,1000,1152),kutuk=(1040,760,1640,1000),kutu=(1710,640,1980,1090)),
'caretta':dict(kal=(20,40,680,430),yuz=(690,150,1280,560),suzul=(1340,150,2040,400),yukari=(40,580,630,1080),surun=(660,740,1340,1050),yat=(1340,740,2040,1030)),
'esya':dict(kaya=(60,30,460,565),denizkutu=(590,30,950,580),kum=(1034,120,1526,503),balik=(1530,130,2000,480),banyan=(0,610,536,1075),tepe=(541,690,1025,1063),ot=(1050,640,1535,1065),cim=(1545,640,2045,1075))}
for ad,g in S.items():
    M=mat(ad)
    for k,(x0,y0,x1,y1) in g.items():
        s=M[y0:y1,x0:x1].copy()
        if k in SINIR:
            r,b=SINIR[k];f=s.astype(np.float32);G=f[...,1]
            if k=='kum': msk=np.arange(s.shape[0])[:,None]<250; msk=msk&((f[...,0]>G*1.45)|(f[...,2]>G))
            else: msk=np.ones(G.shape,bool)
            f[...,0]=np.where(msk,np.minimum(f[...,0],G*r+4),f[...,0]);f[...,2]=np.where(msk,np.minimum(f[...,2],G*b+4),f[...,2]);s=f.clip(0,255).astype(np.uint8)
        cv2.imwrite(f'kesik/{ad}_{k}.png',s[:,:,[2,1,0,3]])
