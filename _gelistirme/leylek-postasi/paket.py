import cv2,numpy as np,base64,json,glob
from PIL import Image
import io
R={};M={}
def b64(im,q,a=True):
    b=io.BytesIO();im.save(b,'WEBP',quality=q,method=6,alpha_quality=88);return 'data:image/webp;base64,'+base64.b64encode(b.getvalue()).decode()
def ip(f,poly):
    s=cv2.imread(f'kesik/{f}.png',-1);m=np.zeros(s.shape[:2],np.uint8);cv2.ellipse(m,poly[0],poly[1],0,0,360,255,-1);s[:,:,:3]=cv2.inpaint(s[:,:,:3],m,4,cv2.INPAINT_TELEA);cv2.imwrite(f'kesik/{f}.png',s)
ip('aslan_kukre',((228,286),(9,11)));ip('aslan_kokla',((228,181),(12,12)))
def kirp(im):
    bb=im.getchannel('A').point(lambda v:255 if v>10 else 0).getbbox();return im.crop(bb),bb
for a,sut,ol in(('aslan',4,.86),('leylek',5,.9),('caretta',4,.86)):
    F=[Image.open(f) for f in sorted(glob.glob(f'kare/{a}_*.png'))];w,h=F[0].size;w2,h2=round(w*ol),round(h*ol);sat=-(-len(F)//sut)
    A=Image.new('RGBA',(w2*sut,h2*sat))
    for i,f in enumerate(F): A.paste(f.resize((w2,h2),Image.LANCZOS),(i%sut*w2,i//sut*h2))
    R[a]=b64(A,80);M[a]=dict(w=w2,h=h2,sut=sut,n=len(F),ol=ol)
for ad,mx in dict(aslan_atla=600,aslan_kukre=560,aslan_kokla=560,aslan_yat=600,leylek_suzul=540,leylek_dur=340,caretta_suzul=560,caretta_yukari=480,caretta_surun=580,caretta_yat=580,leylek_ev=460,leylek_yuva=400,leylek_kutuk=520,leylek_kutu=240,esya_kaya=380,esya_denizkutu=300,esya_kum=480,esya_balik=420,esya_banyan=536,esya_tepe=480,esya_ot=360,esya_cim=360).items():
    im=Image.open(f'kesik/{ad}.png');n0=im.size[0];im,bb=kirp(im)
    if ad=='esya_tepe':
        q=np.asarray(im).astype(np.float32).copy();h,w=q.shape[:2];yy,xx=np.mgrid[:h,:w];v=np.clip((h*.97-yy-np.abs(xx/w-.5)**2*h*.55+7*np.sin(xx*.9)+5*np.sin(xx*.37))/(h*.13),0,1)*np.clip(np.minimum(xx,w-xx)/(w*.09),0,1);q[...,3]*=v;im=Image.fromarray(q.astype(np.uint8))
    s=min(1,mx/im.size[0]);im=im.resize((round(im.size[0]*s),round(im.size[1]*s)),Image.LANCZOS);k=ad.split('_',1)[1] if ad.startswith('esya') else ad
    R[k]=b64(im,80);M[k]=dict(w=im.size[0],h=im.size[1],ol=s,bb=bb[:2])
for ad in('kir','orman','deniz'):
    I=np.asarray(Image.open(f'src/{ad}.jpg').convert('RGB').resize((2000,1125),Image.LANCZOS)).astype(np.float32);ov=400;A=I[:,:ov];B=I[:,-ov:]   # sol ve sağ kenarı en az fark eden dikişle birleştir
    e=cv2.GaussianBlur(np.abs(A-B).sum(2),(0,0),2);D=e.copy()
    for y in range(1,len(D)):
        p=np.pad(D[y-1],2,constant_values=1e9);D[y]+=np.min([p[i:i+ov] for i in range(5)],0)
    sx=np.zeros(len(D),int);sx[-1]=40+np.argmin(D[-1,40:-40])
    for y in range(len(D)-2,-1,-1):
        a=max(30,sx[y+1]-2);sx[y]=a+np.argmin(D[y,a:min(ov-30,sx[y+1]+3)])
    m=1/(1+np.exp(-(np.arange(ov)[None]-sx[:,None])/3.))[...,None] if False else 1/(1+np.exp(-(np.arange(ov)[None]-sx[:,None])/3.))
    if ad!='orman':
        uf=int(1125*{'kir':.55,'deniz':.70}[ad]);lin=np.linspace(0,1,ov)[None];lin=lin*lin*(3-2*lin);yk=np.clip((uf-np.arange(len(D)))/60.,0,1)[:,None];m=m*(1-yk)+lin*yk
    T=I[:,:-ov].copy();T[:,:ov]=B*(1-m[...,None])+A*m[...,None]
    im=Image.fromarray(T.clip(0,255).astype(np.uint8)).resize((1280,900),Image.LANCZOS);im.save(f'doku_{ad}.png');R[ad]=b64(im,76)
S=np.asarray(Image.open('src/deniz.jpg').convert('RGB'))[:300].astype(np.float32);g=S.mean(2);g=(g-g.min())/(g.max()-g.min());g=cv2.GaussianBlur(g,(0,0),1)
c0,c1,c2=np.array([44,46,26.]),np.array([112,106,66.]),np.array([232,222,186.]);W=np.where(g[...,None]<.6,c0+(c1-c0)*(g[...,None]/.6),c1+(c2-c1)*((g[...,None]-.6)/.4));W=np.hstack([W,W[:,::-1]])
R['su']=b64(Image.fromarray(W.astype(np.uint8)).resize((1600,235),Image.LANCZOS),70)
json.dump(M,open('olcu.json','w'));open('gorsel.js','w').write('const G64='+json.dumps(R)+';\nconst OL='+json.dumps(M)+';\n')
print({k:len(v)//1024 for k,v in R.items()},sum(map(len,R.values()))//1024,'KB');print(M)
