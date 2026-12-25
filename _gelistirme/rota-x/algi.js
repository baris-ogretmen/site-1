/* ===== ROTA-X v3 · GÖRME: beden ve el takibi. Görüntü yalnız bu cihazda işlenir, kaydedilmez, gönderilmez. ===== */
let camDunya=2;
const ALG=(()=>{
const KOK=window.ROTAX_ALGI||'algi/',DEPO='rotax-algi-3',BOY={'vision_wasm_internal.wasm':9423986,'vision_wasm_nosimd_internal.wasm':9294247,'pose_landmarker_lite.task':5777746,'selfie_segmenter.tflite':249537,'hand_landmarker.task':7819105};
let durum=0,yuzde=0,V=null,fs=null,poz=null,bol=null,el=null,elIs=false,kaynak=document.createElement('canvas'),kc=kaynak.getContext('2d',{willReadFrequently:true}),dokuV=null,dokuM=null,mv=null,sonZ=0,sure=30,tik=0,ts=0,yokT=0,omuzY=null,omuzHiz=0;
const kisi={var:false,x:.5,boy:.5,sol:0,sag:0,ayak:0,eller:[],zipla:0},o={get durum(){return durum},get yuzde(){return yuzde},get hazir(){return durum==2},kisi,imlec:[],maskeVar:false,en:0,boy:0,get dokuV(){return dokuV},get dokuM(){return dokuM},get sure(){return sure},yukle,tara,birak,elVar:()=>!!el,yontem:''};
async function getir(ad,ilerle){let url=new URL(KOK+ad,location.href).href,top=BOY[ad],dep=null;try{dep=await caches.open(DEPO);let r=await dep.match(url);if(r){let b=await r.blob();if(b.size==top){ilerle(top);return b}}}catch{dep=null}
let r=await fetch(url);if(!r.ok)throw Error(ad+' '+r.status);let par=[],al=0;if(r.body&&r.body.getReader){let k=r.body.getReader();for(;;){let {done,value}=await k.read();if(done)break;par.push(value);al+=value.length;ilerle(min(al,top))}}else par=[await r.arrayBuffer()];
let b=new Blob(par,{type:ad.endsWith('.wasm')?'application/wasm':'application/octet-stream'});if(b.size!=top)throw Error(ad+' eksik indi');try{dep&&await dep.put(url,new Response(b))}catch{}ilerle(top);return b}
const tampon=async b=>new Uint8Array(await b.arrayBuffer());
async function kurGorev(S,ek,cihaz){for(let d of cihaz){try{return await S.createFromOptions(fs,{baseOptions:{modelAssetBuffer:await tampon(ek.model),delegate:d},runningMode:'VIDEO',canvas:document.createElement('canvas'),...ek.ayar})}catch(e){console.warn('algı '+d,e)}}throw Error('model kurulamadı')}
let isler=null;
function yukle(){if(durum==2)return Promise.resolve(true);if(isler)return isler;durum=1;yuzde=0;return isler=(async()=>{try{
if(!window.WebAssembly)throw Error('wasm yok');let kok=new URL(KOK,location.href).href;V=window.ROTAX_VISION?await window.ROTAX_VISION():await import(kok+'vision_bundle.mjs');
let simd=await V.FilesetResolver.isSimdSupported(),w='vision_wasm_'+(simd?'':'nosimd_')+'internal',ad=[w+'.wasm','pose_landmarker_lite.task','selfie_segmenter.tflite'],al={},top=ad.reduce((a,x)=>a+BOY[x],0);
let [a,b,s]=await Promise.all(ad.map(x=>getir(x,n=>{al[x]=n;yuzde=round(100*Object.values(al).reduce((p,q)=>p+q,0)/top)})));
fs={wasmLoaderPath:window.ROTAX_WASMJS?await window.ROTAX_WASMJS(w+'.js'):kok+w+'.js',wasmBinaryPath:URL.createObjectURL(a)};
bol=await kurGorev(V.ImageSegmenter,{model:s,ayar:{outputConfidenceMasks:true,outputCategoryMask:false}},['CPU','GPU']);
poz=await kurGorev(V.PoseLandmarker,{model:b,ayar:{numPoses:1,minPoseDetectionConfidence:.5,minPosePresenceConfidence:.5,minTrackingConfidence:.5}},['GPU','CPU']);
durum=2;return true}catch(e){console.warn('Beden takibi açılamadı, basit takip sürüyor',e);durum=3;isler=null;return false}})()}
async function elYukle(){if(el||elIs||durum!=2)return;elIs=true;try{let m=await getir('hand_landmarker.task',()=>{});el=await kurGorev(V.HandLandmarker,{model:m,ayar:{numHands:2,minHandDetectionConfidence:.5,minHandPresenceConfidence:.5,minTrackingConfidence:.5}},['GPU','CPU'])}catch(e){console.warn('el takibi yok',e)}}
// video noktası → ekrandaki yer (yükseklik tam sığar)
function ekran(u,v,kapla){let oran=o.en/o.boy,as=W/H,x,y=v;if(kapla&&as>oran){let k=as/oran;x=u;y=.5+(v-.5)*k}else x=.5+(u-.5)*oran/as;return [mirrorView?1-x:x,y]}
function kare(){let a=feed.videoWidth,b=feed.videoHeight;if(!a||!b)return false;let k=min(1,640/max(a,b)),w=round(a*k),h=round(b*k);if(kaynak.width!=w||kaynak.height!=h){kaynak.width=w;kaynak.height=h;if(dokuV){dokuV.dispose();dokuV=null}}kc.drawImage(feed,0,0,w,h);o.en=w;o.boy=h;return true}
function maskeYaz(m){let f=m.getAsFloat32Array(),w=m.width,h=m.height,n=w*h,R3=window.THREE;if(!mv||mv.length!=n*4){mv=new Uint8Array(n*4);if(dokuM)dokuM.dispose();dokuM=new R3.DataTexture(mv,w,h,R3.RGBAFormat);dokuM.minFilter=dokuM.magFilter=R3.LinearFilter}
let t=0;for(let y=0;y<h;y++){let s=y*w,d=(h-1-y)*w*4;for(let x=0;x<w;x++,d+=4){let v=f[s+x];if(v>.5)t++;mv[d]=mv[d]*.3+v*255*.7}}dokuM.needsUpdate=true;o.maskeVar=t>n*.012;
if(!dokuV){dokuV=new R3.CanvasTexture(kaynak);dokuV.generateMipmaps=false;dokuV.minFilter=R3.LinearFilter}dokuV.needsUpdate=true}
function pozOku(r,kapla,dt){let L=r.landmarks&&r.landmarks[0],g=(i)=>L[i].visibility??1;if(!L||min(g(11),g(12))<.35){if(T-yokT>.6){kisi.var=false;kisi.eller=[];omuzY=null}return false}
yokT=T;let q=i=>ekran(L[i].x,L[i].y,kapla),as=W/H,om=[q(11),q(12)],bas=q(0),X=(om[0][0]+om[1][0])/2,Y=(om[0][1]+om[1][1])/2,sw=max(Math.hypot((om[0][0]-om[1][0])*as,om[0][1]-om[1][1]),abs(Y-bas[1])*.95,.035);
if(!kisi.var){kisi.x=X;kisi.boy=sw*4}kisi.var=true;kisi.x=mix(kisi.x,X,.55);kisi.boy=mix(kisi.boy,sw*4,.25);
let kol=(o_,b)=>{if(g(b)<.35)return 0;let p=q(b);return cl((q(o_)[1]+sw*1.35-p[1])/(sw*2.5))},a=kol(11,15),b=kol(12,16),solda=om[0][0]<om[1][0];// ekranda solda olan kol = robotun ekranda soldaki kolu
let S=solda?a:b,D=solda?b:a;kisi.sol=mix(kisi.sol,S,.6);kisi.sag=mix(kisi.sag,D,.6);
let ay=[27,28].filter(i=>g(i)>.6).map(i=>q(i)[1]);kisi.ayak=ay.length&&max(...ay)<.99?mix(kisi.ayak||max(...ay),max(...ay)+.03,.3):0;
if(omuzY!=null&&dt>0){let v=(omuzY-Y)/dt/sw;if(v>4.2&&T>omuzHiz){kisi.zipla=1;omuzHiz=T+1}}omuzY=Y;
kisi.eller=[15,16].filter(i=>g(i)>.4).map(i=>{let p=q(i),e=q(i-2);return [p[0]+(p[0]-e[0])*.28,p[1]+(p[1]-e[1])*.28]});
// el imleci: omuzlara göre, çocuk nerede durursa dursun aynı çalışır
let I=[];for(let i of [15,16])if(g(i)>.45){let p=q(i),e=q(i-2),nx=((p[0]+(p[0]-e[0])*.25-X)*as)/sw,ny=(p[1]+(p[1]-e[1])*.25-Y)/sw,kalca=[23,24].map(q)[i-15];if(ny>1.62||(ny>.95&&abs(nx)>.62))continue;I.push([cl(.5+nx*.185),cl(.48+ny*.215)])}
o.yontem='beden';imlecYaz(I);return true}
function imlecYaz(I){let E=o.imlec;o.imlec=I.map(p=>{let k=E.find(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<.3);return k?[mix(k[0],p[0],.55),mix(k[1],p[1],.55)]:p})}
function elOku(r,kapla){let L=r.landmarks||[];if(!L.length)return false;let as=[];for(let h of L){let x=(h[0].x+h[5].x+h[17].x+h[9].x)/4,y=(h[0].y+h[5].y+h[17].y+h[9].y)/4,p=ekran(x,y,kapla);p=[mirrorView?1-(.5+(x-.5)*1.3):.5+(x-.5)*1.3,.5+(y-.5)*1.3];as.push([cl(p[0]),cl(p[1])])}o.yontem='el';imlecYaz(as);if(!kisi.var)kisi.eller=L.map(h=>ekran(h[9].x,h[9].y,kapla));return true}
let sonPoz=0,hata=0,elBek=0;
function tara(kapla){ // her karede çağrılır; hızına göre kendini seyreltir
if(durum!=2||!media||feed.readyState<2)return false;let n=performance.now();if(n<sonZ)return false;if(!kare())return false;ts=max(ts+1,round(n));tik++;
try{if(!kapla){bol.segmentForVideo(kaynak,ts,r=>{let m=r.confidenceMasks&&r.confidenceMasks[r.confidenceMasks.length-1];if(m)maskeYaz(m)})}
let dt=(n-sonPoz)/1000;sonPoz=n;let v=null;poz.detectForVideo(kaynak,ts,r=>{v={landmarks:r.landmarks.map(l=>l.slice())}});let bul=v&&pozOku(v,kapla,dt);
if(bul)elBek=n;if(camMode&&!bul){if(n-elBek>1800)elYukle();if(el&&!elOku(el.detectForVideo(kaynak,ts),kapla))o.imlec=[]}else if(!bul)o.imlec=[];hata=0}catch(e){console.warn(e);if(++hata>4){hata=0;for(let m of [poz,bol,el])try{m&&m.close()}catch{}poz=bol=el=null;elIs=false;isler=null;durum=3;if(page=='cam'){camUI();status('Basit takip açık. Hareket et, robot da etsin.')}}return false}
sure=mix(sure,performance.now()-n,.2);sonZ=performance.now()+max(18,sure*1.1);return true}
function birak(){kisi.var=false;kisi.eller=[];kisi.sol=kisi.sag=0;o.imlec=[];o.maskeVar=false;kc.clearRect(0,0,kaynak.width,kaynak.height);kaynak.width=kaynak.height=2;if(mv){mv.fill(0);dokuM.needsUpdate=true}if(dokuV){dokuV.dispose();dokuV=null}}
return o})();
