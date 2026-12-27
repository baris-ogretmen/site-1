/* ---------- Görseller ---------- */
const PROP={leylek:{t:'tepe',e:'leylek_ev',y:'leylek_yuva'},aslan:{t:'leylek_kutuk',e:'leylek_kutu',y:'banyan'},caretta:{t:'kaya',e:'denizkutu',y:'kum'}};
const R={},DUNYA={kir:{yer:.875,ufuk:.735},orman:{yer:.835,ufuk:.752},deniz:{yer:.9,ufuk:.66}};
function hazirla(){return Promise.all(Object.keys(G64).map(k=>new Promise(ok=>{const i=new Image();i.onload=()=>{R[k]=i;ok();};i.onerror=()=>ok();i.src=G64[k];}))).then(()=>{
 for(const k in DUNYA){const im=R[k];if(!im)continue;const c=document.createElement('canvas'),y=Math.round(900*DUNYA[k].ufuk),p=34;c.width=im.width;c.height=900-y+p;const g=c.getContext('2d');g.drawImage(im,0,-(y-p));g.globalCompositeOperation='destination-in';const q=g.createLinearGradient(0,0,0,p*1.6);q.addColorStop(0,'#0000');q.addColorStop(1,'#000');g.fillStyle=q;g.fillRect(0,0,c.width,c.height);R[k+'_yer']=c;}
 const b=document.createElement('canvas');b.width=64;b.height=128;const q=b.getContext('2d'),d=q.createImageData(64,128);for(let y=0;y<128;y++)for(let x=0;x<64;x++){const i=(y*64+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=255;d.data[i+3]=255*Math.pow(Math.sin(Math.PI*x/63),2)*(1-y/127);}q.putImageData(d,0,0);R.huzme=b;});}
function yuvarla(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath();}
function zarf(g,x,y,b,ip=true,a=0){ // b: genişlik; üst ortasından asılı
 g.save();g.translate(x,y);g.rotate(a);const h=b*.92;
 if(ip){g.strokeStyle='#5b4327';g.lineWidth=Math.max(1.2,b*.045);g.beginPath();g.moveTo(-b*.3,b*.26);g.lineTo(0,0);g.lineTo(b*.3,b*.26);g.stroke();}
 g.translate(-b/2,ip?b*.24:0);g.shadowColor='#0007';g.shadowBlur=b*.14;g.shadowOffsetY=b*.05;const q=g.createLinearGradient(0,0,b*.4,h);q.addColorStop(0,'#c79a62');q.addColorStop(1,'#8d6235');g.fillStyle=q;yuvarla(g,0,0,b,h,b*.08);g.fill();g.shadowColor='transparent';
 g.strokeStyle='#f3dcb588';g.lineWidth=Math.max(1,b*.02);g.setLineDash([b*.06,b*.045]);yuvarla(g,b*.045,b*.045,b*.91,h-b*.09,b*.05);g.stroke();g.setLineDash([]);
 g.fillStyle='#1b1512';yuvarla(g,b*.13,h*.12,b*.74,h*.76,b*.05);g.fill();const u=b*.128;for(let i=0;i<25;i++){const yn=kayit.mektup[i]==='1',cx=b*.18+(i%5+.5)*u,cy=h*.17+(Math.floor(i/5)+.5)*h*.132;if(yn){g.fillStyle='#ff4a2a55';g.beginPath();g.arc(cx,cy,u*.62,0,7);g.fill();}g.fillStyle=yn?'#ff7a55':'#4a3f38';g.beginPath();g.arc(cx,cy,u*.3,0,7);g.fill();}
 g.restore();}
/* Kaynak pikseline göre çizim: z = ekran/kaynak ölçeği, (ax,ay) = kaynakta dayanak noktası */
function kare(g,ad,n,x,y,z,ax,ay,a=0,op=1){const o=OL[ad],i=((Math.floor(n)%o.n)+o.n)%o.n,k=z/o.ol;g.save();g.globalAlpha*=op;g.translate(x,y);g.rotate(a);g.drawImage(R[ad],i%o.sut*o.w,Math.floor(i/o.sut)*o.h,o.w,o.h,-ax*z,-ay*z,o.w*k,o.h*k);g.restore();}
function poz(g,ad,x,y,z,ax,ay,a=0,op=1,sy=1){const o=OL[ad],k=z/o.ol;g.save();g.globalAlpha*=op;g.translate(x,y);g.rotate(a);g.scale(1,sy);g.drawImage(R[ad],-ax*o.w*k,-ay*o.h*k,o.w*k,o.h*k);g.restore();}
function nesne(g,ad,x,y,gen,ayna,egim=0){const o=OL[ad],h=gen*o.h/o.w;g.save();g.translate(x,y);if(ayna)g.scale(-1,1);if(egim)g.transform(1,0,egim,1,0,0);g.drawImage(R[ad],-gen/2,-h,gen,h);g.restore();return h;}
function golge(g,x,y,w,op=.33){g.save();g.translate(x,y);g.scale(1,.16);const q=g.createRadialGradient(0,0,0,0,0,w);q.addColorStop(0,`rgba(20,12,4,${op})`);q.addColorStop(.6,`rgba(20,12,4,${op*.6})`);q.addColorStop(1,'rgba(20,12,4,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,w,0,7);g.fill();g.restore();}
function dose(g,im,x0,y,sw,sh,W){const n=Math.floor(x0/sw);for(let i=n;i*sw-x0<W;i++){const x=i*sw-x0;g.drawImage(im,x,y,sw+1,sh);}}
/* Ortak sahne ölçüleri */
function duzen(W,H){const d=DUNYA[hy().bg],yy=H*.86,sc=Math.max(yy/(900*d.yer)*1.01,W/2300,(H-yy)/(900*(1-d.yer))),u=Math.min(H*{leylek:.57,aslan:.84,caretta:.68}[kayit.hayvan],Math.max(W*.5,170),430);return{d,yy,sc,u,cw:u*1.12};}
function zemin(g,W,H,kam,L){const b=hy().bg,sw=R[b].width*L.sc,sh=900*L.sc,y=L.yy-L.d.yer*sh;g.imageSmoothingQuality='high';dose(g,R[b],kam*.22+(L.kay||0),y,sw,sh,W);const c=R[b+'_yer'];dose(g,c,kam,y+(900*L.d.ufuk-34)*L.sc,sw,c.height*L.sc,W);}
