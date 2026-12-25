/* ===== ROTA-X v3 · DÜNYANIN İÇİNDE (gerçek 3B gezinti) ===== */
const D3=(()=>{
const R3=window.THREE,HK=3,SINIR=6,SAHA=20.5;            // HK: bir adım, SINIR: kare sayısı
const veri=[
{ad:'orman',ufuk:.8785,oran:.2181,off:.33,ust:'#6b6532',uzak:'#6f6338',ton:[1,1,.93],gunes:[7,12,-6],isik:'#ffe9b0',guc:.62,gok:'#e9f3c8',yer:'#5d5a38',ortam:.62,esya:'ışık çiçeği',esyaR:'#ffd84d',zem:6.2},
{ad:'mars',ufuk:.8625,oran:.1928,off:.36,ust:'#b0866f',uzak:'#ab5a3a',ton:[1.05,.95,.88],gunes:[9,10,-7],isik:'#ffd9b8',guc:.62,gok:'#ffd9c0',yer:'#7a3a22',ortam:.6,esya:'su buzu',esyaR:'#8fe9ff',zem:7},
{ad:'ay',ufuk:.8608,oran:.1904,off:.33,ust:'#04070d',uzak:'#9a9da4',ton:[1,1.02,1.08],gunes:[10,9,-4],isik:'#ffffff',guc:.78,gok:'#cfd8ee',yer:'#3d4048',ortam:.45,esya:'ay taşı',esyaR:'#b79bff',zem:7},
{ad:'deniz',ufuk:.8654,oran:.197,off:.2,ust:'#5cc3d8',uzak:'#5ea9b3',ton:[.82,1.02,1.1],gunes:[3,14,-3],isik:'#e6ffff',guc:.45,gok:'#bff3ff',yer:'#5aa7b5',ortam:.72,esya:'inci',esyaR:'#fff3fb',zem:7.5}];
// Kare düzeni (x sağ, y aşağı/bize doğru). Engeller ve görev yerleri birbirine değmez.
const yer=[
{engel:[['agac',-2,-3,1.15],['agac',4,-4,1.3],['agac',-5,0,1.2],['kutuk',3,1,1],['kaya',-1,3,1],['kaya',3,-2,.9],['agac',5,3,1.1],['agac',-4,-6,1.3],['kaya',-4,3,1.1]],kapi:[0,-4],esya:[[0,-2],[2,-3],[-2,-1],[4,0],[-3,-4]],fener:[[1,-5],[-3,1],[3,3]],us:[2,-5]},
{engel:[['kaya',-2,-3,1.3],['kaya',3,-1,1.05],['kubbe',5,-5,1],['arac',-3,1,1],['kaya',2,3,.9],['kaya',-5,-3,1.6],['direk',4,2,1],['kaya',-1,4,1]],kapi:[0,-4],esya:[[0,-2],[2,-4],[-2,-1],[4,0],[-3,-5]],fener:[[1,-5],[-4,3],[3,4]],us:[2,-5]},
{engel:[['inis',-3,-3,1],['kaya',3,-2,1.1],['kaya',-2,2,.9],['kaya',5,-5,1.6],['anten',4,1,1],['kaya',-5,1,1.3],['kaya',1,4,.8]],kapi:[0,-4],esya:[[0,-2],[2,-4],[-2,-1],[4,-1],[-2,-5]],fener:[[1,-5],[-4,3],[3,3]],us:[2,-5]},
{engel:[['mercan',-2,-3,1.2],['mercan',3,-1,1],['denizalti',-4,0,1],['mercan',5,-4,1.4],['sandik',2,2,1],['mercan',-1,4,1],['kaya',4,3,1.1],['mercan',-5,-4,1.5]],kapi:[0,-4],esya:[[0,-2],[2,-4],[-2,-1],[4,0],[-3,-5]],fener:[[1,-5],[-3,3],[3,4]],us:[2,-5]}];
const fenerR=[[0,'#22e06a','yeşil'],[2,'#ffdf3a','sarı'],[3,'#4d8dff','mavi']];
let tuval,ren,sahne,kam,ok=false,acik=false,kur=-1,grup=null,zam={value:0},anim=[],engeller=[],esyalar=[],fenerler=[],us=null,izgara=null,
rob,robBuyuk,robKucuk,robMat,foto3,golge,ok3,isaret,jet=[],parca,gunes,golgeAcik=true,doku={},resimler={},hazirMi={},oran=1,yavas=0,seviye=0,ekV=[];
// robot durumu
const s={x:0,z:0,d:0,yuk:0,hiz:0,adim:null,hedef:null,surukle:false,amp:0,faz:0,carp:0,kutla:0,bos:0,gozAci:0};
let kamYaw=0,kamYawH=0,kamKon=null,kamBak=null,icinde=false,serbestKam=false,bakX=0,bakY=0;
let kodAcik=false,kod=[],kosuyor=-1,kodBas=null,kodBekle=0,gorev={asama:0,sayi:0};
const yon=d=>[sin(d*PI/2),-cos(d*PI/2)],kis=(a,b,x)=>min(b,max(a,x)),yum=(h,dt)=>1-Math.exp(-h*dt);

/* ---------- gürültü ve yükseklik ---------- */
const kar=(x,y)=>{let n=sin(x*127.1+y*311.7)*43758.5453;return n-floor(n)};
function gur(x,y){let i=floor(x),j=floor(y),u=x-i,v=y-j;u=u*u*(3-2*u);v=v*v*(3-2*v);return mix(mix(kar(i,j),kar(i+1,j),u),mix(kar(i,j+1),kar(i+1,j+1),u),v)}
const krater=[[-7,8,4.2],[10.5,-11,5],[-15,-12,6],[14,12,5.4],[26,2,8],[-28,6,9],[4,-27,8]];
function yuk(x,z,w){
let r=Math.hypot(x,z),y=(gur(x*.16+9,z*.16+4)-.5)*[.35,.8,.55,.7][w]+(gur(x*.5,z*.5)-.5)*[.1,.16,.13,.12][w];
if(w==2)for(let [a,b,c] of krater){let q=Math.hypot(x-a,z-b)/c;if(q<1.5)y+=q<1?-.95*(1-q*q)+.34*q*q:.34*(1-(q-1)*2)}
if(r>24){let k=cl((r-24)/18)*cl((74-r)/20);y+=k*(gur(x*.09+w*7,z*.09)*[2.2,3.4,2.8,1.9][w]-.5)}
return r>70?y*cl((78-r)/8):y}

/* ---------- çizim yardımcıları ---------- */
const M4=()=>new R3.Matrix4(),renk=h=>new R3.Color(h);
function yerles(x,y,z,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){let m=M4();m.compose(new R3.Vector3(x,y,z),new R3.Quaternion().setFromEuler(new R3.Euler(rx,ry,rz,'YXZ')),new R3.Vector3(sx,sy,sz));return m}
class Yigin{constructor(){this.p=[];this.n=[];this.c=[];this.u=[]}
ekle(g,m,h,ao=null,uvK=0){if(g.index)g=g.toNonIndexed();let P=g.attributes.position,N=g.attributes.normal,U=g.attributes.uv,v=new R3.Vector3(),q=new R3.Vector3(),nm=new R3.Matrix3().getNormalMatrix(m),k=renk(h);
for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);q.fromBufferAttribute(N,i).applyMatrix3(nm).normalize();this.p.push(v.x,v.y,v.z);this.n.push(q.x,q.y,q.z);
let a=ao?ao(v,q):1;if(typeof a=='number')this.c.push(k.r*a,k.g*a,k.b*a);else this.c.push(a[0],a[1],a[2]);
if(uvK)this.u.push((v.x+v.y*.6)*uvK,(v.z+v.y*.8)*uvK);else this.u.push(U?U.getX(i):0,U?U.getY(i):0)}return this}
kutu(x,y,z,a,b,c,h,ry=0,rx=0,rz=0){return this.ekle(new R3.BoxGeometry(a,b,c),yerles(x,y,z,rx,ry,rz),h)}
sil(x,y,z,r1,r2,b,h,rx=0,rz=0,ry=0,n=14){return this.ekle(new R3.CylinderGeometry(r1,r2,b,n),yerles(x,y,z,rx,ry,rz),h)}
kure(x,y,z,r,h,sy=1,sx=1){return this.ekle(new R3.SphereGeometry(r,...(r<.22?[8,6]:[18,12])),yerles(x,y,z,0,0,0,sx,sy,1),h)}
cubuk(a,b,r,h,r2=r,n=8){let A=new R3.Vector3(...a),B=new R3.Vector3(...b),D=B.clone().sub(A),L=D.length(),m=M4();m.compose(A.add(B).multiplyScalar(.5),new R3.Quaternion().setFromUnitVectors(new R3.Vector3(0,1,0),D.normalize()),new R3.Vector3(1,1,1));return this.ekle(new R3.CylinderGeometry(r2,r,L,n),m,h)}
geo(){let g=new R3.BufferGeometry(),f=(a,n)=>new R3.BufferAttribute(new Float32Array(a),n);g.setAttribute('position',f(this.p,3));g.setAttribute('normal',f(this.n,3));g.setAttribute('color',f(this.c,3));g.setAttribute('uv',f(this.u,2));return g}}
function kayaGeo(t,det=3,ez=.72){let g=new R3.IcosahedronGeometry(1,det),P=g.attributes.position,v=new R3.Vector3();for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).normalize();
let a=gur(v.x*1.7+t*9+5,v.y*1.7+v.z*1.3+t*3+5),b=gur(v.x*4.3+t+11,v.z*4.3+v.y*3.1+7),q=.74+.42*a+.2*b;v.multiplyScalar(q);v.y=max(-.42,v.y*ez);P.setXYZ(i,v.x,v.y,v.z)}g.computeVertexNormals();
// köşeleri yumuşat: aynı konumdaki normalleri topla
let N=g.attributes.normal,m=new Map(),key=i=>P.getX(i).toFixed(3)+P.getY(i).toFixed(3)+P.getZ(i).toFixed(3);for(let i=0;i<P.count;i++){let k=key(i),o=m.get(k)||[0,0,0];o[0]+=N.getX(i);o[1]+=N.getY(i);o[2]+=N.getZ(i);m.set(k,o)}
for(let i=0;i<P.count;i++){let o=m.get(key(i)),l=Math.hypot(...o)||1;N.setXYZ(i,mix(N.getX(i),o[0]/l,.62),mix(N.getY(i),o[1]/l,.62),mix(N.getZ(i),o[2]/l,.62))}return g}
function resimDoku(w,h,f,opt={}){let q=document.createElement('canvas');q.width=w;q.height=h;f(q.getContext('2d'),w,h);let t=new R3.CanvasTexture(q);Object.assign(t,opt);return t}
let haleDoku,golgeDoku,noktaDoku;
function hale(r,b,op=.8){let sp=new R3.Sprite(new R3.SpriteMaterial({map:haleDoku,color:renk(r),blending:R3.AdditiveBlending,transparent:true,opacity:op,depthWrite:false}));sp.scale.setScalar(b);return sp}
// rüzgâr / akıntı: yüksek köşeler sallanır
function salla(mat,k){mat.onBeforeCompile=sh=>{sh.uniforms.zam=zam;sh.vertexShader='uniform float zam;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n#ifdef USE_INSTANCING\nfloat fz=instanceMatrix[3].x*.7+instanceMatrix[3].z;\n#else\nfloat fz=position.x*.5+position.z*.4;\n#endif\nfloat sy=max(0.,transformed.y);transformed.x+=sin(zam*1.6+fz+sy*.8)*sy*sy*'+k.toFixed(3)+';transformed.z+=cos(zam*1.2+fz)*sy*sy*'+(k*.6).toFixed(3)+';')};return mat}

/* ---------- robot: eski çizimin birebir aynı parçaları, artık gerçek 3B ---------- */
const malz=[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],AZAMI=260;
function robotKur(){
let q=document.createElement('canvas');q.width=q.height=640;let x=q.getContext('2d'),im=x.createImageData(128,128),d32=new Uint32Array(im.data.buffer);
for(let m of malz){let t=shadeTable(m);for(let j=0;j<128;j++)for(let i=0;i<128;i++)d32[(127-j)*128+i]=t[(j*2<<8)+i*2];x.putImageData(im,m%5*128,floor(m/5)*128)}
let tex=new R3.CanvasTexture(q);tex.flipY=false;tex.generateMipmaps=false;tex.minFilter=R3.LinearFilter;
robMat=new R3.ShaderMaterial({uniforms:{t:{value:tex},ton:{value:new R3.Vector3(1,1,1)},gol:{value:1}},vertexShader:`attribute float mz;varying float vm;varying vec3 vn,vp;varying float vy;void main(){vm=mz;mat3 k=mat3(instanceMatrix);vec3 s2=vec3(dot(k[0],k[0]),dot(k[1],k[1]),dot(k[2],k[2]));vec3 n=k*(position/s2);vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vy=(instanceMatrix*vec4(position,1.)).y;vec4 v=viewMatrix*w;vp=v.xyz;vn=normalize(mat3(viewMatrix)*mat3(modelMatrix)*n);gl_Position=projectionMatrix*v;}`,
fragmentShader:`uniform sampler2D t;uniform vec3 ton;uniform float gol;varying float vm;varying vec3 vn,vp;varying float vy;void main(){vec3 e=normalize(-vp),a=normalize(vec3(e.z,0.,-e.x)),b=cross(e,a),n=normalize(vn);vec2 u=vec2(dot(n,a),dot(n,b))*.485+.5;float m=floor(vm+.5);vec2 k=vec2(mod(m,5.),floor(m/5.+.001));vec3 c=texture2D(t,(k+clamp(vec2(u.x,1.-u.y),.012,.988))/5.).rgb;float isik=step(3.5,m)*step(m,5.5);c*=mix(ton*mix(.72,1.,smoothstep(-1.5,.4,vy)),vec3(1.05),isik);gl_FragColor=vec4(c,1.);}`});
let yap=(g)=>{g.setAttribute('mz',new R3.InstancedBufferAttribute(new Float32Array(AZAMI),1));g.attributes.mz.setUsage(R3.DynamicDrawUsage);let m=new R3.InstancedMesh(g,robMat,AZAMI);m.instanceMatrix.setUsage(R3.DynamicDrawUsage);m.frustumCulled=false;m.castShadow=true;return m};
robBuyuk=yap(new R3.SphereGeometry(1,30,20));robKucuk=yap(new R3.SphereGeometry(1,12,8));
rob=new R3.Group();rob.add(robBuyuk,robKucuk);
foto3=new R3.Mesh(new R3.CircleGeometry(.178,28),new R3.MeshBasicMaterial({color:'#fff'}));foto3.visible=false;rob.add(foto3);
for(let i of [-1,1]){let j=new R3.Mesh(new R3.ConeGeometry(.2,1.25,14,1,true),new R3.MeshBasicMaterial({color:'#59dcff',transparent:true,opacity:.7,blending:R3.AdditiveBlending,depthWrite:false,side:R3.DoubleSide}));j.rotation.x=PI;j.position.set(i*.45,-1.25,-.1);j.visible=false;rob.add(j);jet.push(j)}
}
let fotoKaynak=null;
function robotCiz(amp,faz,F,S){
cap=[];capY=0;mech(0,0,1,0,0,amp,faz,F,S,false);let L=cap;cap=null;let nb=0,nk=0,e;
let v=new R3.Vector3(),sag=new R3.Vector3(),on=new R3.Vector3(),yk=new R3.Vector3(),m=M4();
for(let p of L){let [x,y,z,a,b,d,mt,ax]=p;
if(ax){yk.set(ax[0],ax[1],ax[2]).normalize();sag.set(yk.y,-yk.x,0);if(sag.lengthSq()<1e-5)sag.set(1,0,0);sag.normalize();on.crossVectors(sag,yk)}else{sag.set(1,0,0);yk.set(0,1,0);on.set(0,0,1)}
e=m.elements;e[0]=sag.x*a;e[1]=sag.y*a;e[2]=sag.z*a;e[4]=yk.x*b;e[5]=yk.y*b;e[6]=yk.z*b;e[8]=on.x*d;e[9]=on.y*d;e[10]=on.z*d;e[12]=x;e[13]=y;e[14]=z;
if(max(a,b,d)>.3){if(nb<AZAMI){robBuyuk.setMatrixAt(nb,m);robBuyuk.geometry.attributes.mz.setX(nb++,mt)}}else if(nk<AZAMI){robKucuk.setMatrixAt(nk,m);robKucuk.geometry.attributes.mz.setX(nk++,mt)}}
robBuyuk.count=nb;robKucuk.count=nk;for(let r of [robBuyuk,robKucuk]){r.instanceMatrix.needsUpdate=true;r.geometry.attributes.mz.needsUpdate=true}
if(fotoKaynak!=facePic){fotoKaynak=facePic;if(foto3.material.map){foto3.material.map.dispose();foto3.material.map=null}if(facePic){let t=new R3.CanvasTexture(facePic);t.generateMipmaps=false;t.minFilter=R3.LinearFilter;foto3.material.map=t}foto3.material.needsUpdate=true}
foto3.visible=!!facePic;foto3.position.set(0,capY-.349,.842)}

/* ---------- dünyalar ---------- */
function resimYukle(k){return resimler[k]||(resimler[k]=new Promise(r=>{let i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=window.ROTAX_VARLIK[k]}))}
function dokuYap(w){let v=veri[w];if(hazirMi[w])return hazirMi[w];return hazirMi[w]=Promise.all([resimYukle(v.ad+'-ufuk'),resimYukle(v.ad+'-zemin')]).then(([a,b])=>{
let t=new R3.Texture(a);t.generateMipmaps=false;t.minFilter=R3.LinearFilter;t.needsUpdate=!!a;let z=new R3.Texture(b);z.wrapS=z.wrapT=R3.RepeatWrapping;z.anisotropy=min(8,ren.capabilities.getMaxAnisotropy());z.needsUpdate=!!b;doku[w]=[t,z]})}
const engelR={agac:1.5,kaya:1.45,kutuk:1.7,kubbe:2.6,arac:1.8,direk:.9,inis:2.1,anten:1.2,mercan:1.6,denizalti:2.3,sandik:1.2};
const engelAd={agac:'ağaç',kaya:'kaya',kutuk:'kütük',kubbe:'kubbe',arac:'keşif aracı',direk:'direk',inis:'iniş aracı',anten:'anten',mercan:'mercan',denizalti:'denizaltı',sandik:'sandık'};
function temizle(o){o.traverse(n=>{if(n.geometry)n.geometry.dispose();if(n.material&&!n.material.ortak){if(n.material.kendiDoku)n.material.kendiDoku.dispose();n.material.dispose()}})}
function ogrenci(){return P}
function dunyaKur(w){
if(grup){sahne.remove(grup);temizle(grup)}
kur=w;kurP=ogrenci();if(page=='voyage')sifirla();anim=[];engeller=[];esyalar=[];fenerler=[];us=null;ekV=[];let v=veri[w],Y=yer[w];grup=new R3.Group();sahne.add(grup);
sahne.fog=new R3.Fog(v.uzak,w==3?16:26,w==3?70:78);ren.setClearColor(v.ust);
robMat.uniforms.ton.value.set(...v.ton);
gunes.color.set(v.isik);gunes.intensity=v.guc;sahne.userData.gok.color.set(v.gok);sahne.userData.gok.groundColor.set(v.yer);sahne.userData.gok.intensity=v.ortam;
// ufuk (resmin kendisi, çevremizi sarar)
let gm=new R3.ShaderMaterial({side:R3.BackSide,depthWrite:false,uniforms:{t:{value:doku[w][0]},ust:{value:renk(v.ust)},uz:{value:renk(v.uzak)},a2:{value:w==2?.05:.2},a:{value:new R3.Vector3(v.ufuk,1/(v.oran*PI),v.off)}},
vertexShader:'varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}',
fragmentShader:'uniform sampler2D t;uniform vec3 ust,uz,a;uniform float a2;varying vec3 p;void main(){float u=fract(atan(p.x,-p.z)/3.14159265+a.z),h=p.y/length(p.xz)*a.y,k=a.x-h*1.14;vec3 c=texture2D(t,vec2(u,1.-clamp(k,.004,.996))).rgb;c=mix(c,ust,smoothstep(0.,a2,-k)*.97);c=mix(c,uz,smoothstep(.012,-.02,h));gl_FragColor=vec4(c,1.);}'});
let gk=new R3.Mesh(new R3.SphereGeometry(84,48,28),gm);gk.renderOrder=-5;gk.frustumCulled=false;grup.add(gk);
// zemin
let P=[],C=[],U=[],I=[],hal=[0];for(let r=.9;r<82;r*=r<24?1.105:1.13)hal.push(r);hal.push(82);let n=96,uz=renk(v.uzak);
hal.forEach((r,j)=>{for(let i=0;i<=n;i++){let a=i/n*tau,x=r*cos(a),z=r*sin(a),y=yuk(x,z,w);P.push(x,y,z);U.push(x/v.zem,z/v.zem);let b=.86+.3*gur(x*.13+3,z*.13+8)-.1*gur(x*.6,z*.6),q=cl((r-30)/45)*.55;if(w==2)for(let [kx,kz,kr] of krater){let f=Math.hypot(x-kx,z-kz)/kr;if(f<1)b*=.8+.2*f;else if(f<1.25)b*=1.08}C.push(b*(1-q)+q*1.1,b*(1-q)+q*1.1,b*(1-q)+q*1.1);
if(j&&i<n){let k=(j-1)*(n+1)+i;I.push(k,k+1,k+n+2,k,k+n+2,k+n+1)}}});
let zg=new R3.BufferGeometry();zg.setAttribute('position',new R3.Float32BufferAttribute(P,3));zg.setAttribute('uv',new R3.Float32BufferAttribute(U,2));zg.setAttribute('color',new R3.Float32BufferAttribute(C,3));zg.setIndex(I);zg.computeVertexNormals();
if(zg.attributes.normal.getY(200)<0){let q=zg.index.array;for(let i=0;i<q.length;i+=3){let t=q[i];q[i]=q[i+1];q[i+1]=t}zg.computeVertexNormals()}
let zm=new R3.MeshLambertMaterial({map:doku[w][1],vertexColors:true});
if(w==3)zm.onBeforeCompile=sh=>{sh.uniforms.zam=zam;sh.vertexShader='varying vec3 dk;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\ndk=position;');sh.fragmentShader='varying vec3 dk;uniform float zam;\nfloat kos(vec2 p){float c=0.;vec2 i=p;for(int n=0;n<3;n++){float t=zam*(.8-float(n)*.17);i=p+vec2(cos(t-i.x)+sin(t+i.y),sin(t-i.y)+cos(t+i.x));c+=1./length(vec2(p.x/(sin(i.x+t)/.009),p.y/(cos(i.y+t)/.009)));}c=1.17-pow(c/3.,1.4);return pow(abs(c),8.);}\n'+sh.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb*=vec3(.7,.8,.82)+.34*min(1.,kos(mod(dk.xz*.9,6.2831)-250.));')};
let ze=new R3.Mesh(zg,zm);ze.receiveShadow=true;grup.add(ze);
// engeller + süsler
let kay=new Yigin(),duz=new Yigin(),isi=new Yigin(),kg=[0,1,2,3].map(i=>kayaGeo(i+w*5,i<2?3:2,w==0?.62:.78)),kayaR=['#8f8d78','#d8a184','#c9ccd4','#b9c4bd'][w],
kaya=(x,z,b,i=0,ry=0,yy=null)=>{let y=yy??yuk(x,z,w);kay.ekle(kg[(abs(i)|0)%4],yerles(x,y+b*.18,z,0,ry,0,b,b*(.9+.2*kar(x,z)),b),kayaR,(p,q)=>{let a=.55+.5*cl((p.y-y)/(b*.9));return w==0?(q.y>.35?[1.05*a,1.3*a,.5*a]:[1.25*a,1.2*a,1*a]):w==3?[.8*a+.1,.86*a+.06,.8*a+.06]:a*(w==2?1.75:1.35)},.21)};
for(let [tip,gx,gy,b] of Y.engel){let x=gx*HK,z=gy*HK,y=yuk(x,z,w);engeller.push({x,z,r:engelR[tip]*b,tip,h:tip=='agac'?99:3.4*b});
if(tip=='kaya'){kaya(x,z,1.45*b,gx+9,gx);kaya(x+1.3*b,z+.7*b,.55*b,gx+2,gy);kaya(x-1.2*b,z+.8*b,.4*b,gx+3,gy)}else suslu(tip,x,y,z,b,duz,isi,kay,kaya,w)}
kapiKur(w,Y.kapi[0]*HK,Y.kapi[1]*HK,kay,duz,kg,kayaR);
// uzakta ve kenarda taşlar: derinlik
for(let i=0;i<46;i++){let a=i*2.399+w,r=21.5+i*.75+3*kar(i,w),x=r*cos(a),z=r*sin(a),b=.5+1.9*kar(i*3,w+2);if(w==1&&i%6==0)b*=2.1;if(w==0&&i%3)continue;kaya(x,z,b,i,a)}
for(let i=0;i<70;i++){let x=(kar(i,w+4)-.5)*40,z=(kar(i,w+9)-.5)*40;if(abs(x%HK)<.7&&abs(z%HK)<.7)continue;kaya(x,z,.1+.2*kar(i,3),i,i)}
bitki(w,duz,kay);
let km=new R3.MeshLambertMaterial({map:doku[w][1],vertexColors:true}),dm=new R3.MeshPhongMaterial({vertexColors:true,shininess:42,specular:'#3a4650'});
for(let [y,m] of [[kay,km],[duz,dm]])if(y.p.length){let q=new R3.Mesh(y.geo(),m);q.castShadow=q.receiveShadow=true;grup.add(q)}
if(isi.p.length)grup.add(new R3.Mesh(isi.geo(),new R3.MeshBasicMaterial({vertexColors:true})));
havaKur(w);gorevKur(w);if(page=='voyage'){let t=$('promptK')?.textContent;arayuz();if(t&&$('promptK'))$('promptK').textContent=t}}
function suslu(tip,x,y,z,b,D,I,K,kaya,w){
if(tip=='agac'){let k=['#6e5636','#59482f'];let g=new R3.CylinderGeometry(.42*b,.72*b,17,20,18),P=g.attributes.position;for(let i=0;i<P.count;i++){let px=P.getX(i),py=P.getY(i),pz=P.getZ(i),a=Math.atan2(pz,px),t=cl((-py-4.2)/3.3),r=1+.16*sin(a*5+py*.35)+.1*gur(a*3+9,py*1.3+20)+t*t*(1.15+.9*cos(a*4+1));P.setXYZ(i,px*r+.5*sin(py*.25),py,pz*r)}g.computeVertexNormals();
K.ekle(g,yerles(x,y+8.3,z),k[0],(p,q)=>{let a=(.55+.45*cl((p.y-y)/2))*(.8+.4*gur(p.y*.4,p.x*3)),m=gur(p.x*1.6+p.y*.5,p.z*1.6+p.y*.8)>.56&&p.y<y+6;return m?[1*a,1.2*a,.42*a]:[1.35*a,1.05*a,.78*a]},.3);
for(let i=0;i<5;i++){let a=i*1.3+x,q=2+kar(i,x)*1.5;D.cubuk([x+cos(a)*.7*b,y+8+i*.5,z+sin(a)*.7*b],[x+cos(a)*q,y+3.2+kar(i,z)*2,z+sin(a)*q],.035,'#4d6124')}}
if(tip=='kutuk'){K.ekle(new R3.CylinderGeometry(.62,.7,4.4,18,6,true),yerles(x,y+.6,z,0,.5,PI/2),'#6b5234',(p,q)=>q.y>.3&&gur(p.x*2,p.z*2)>.4?[1,1.25,.45]:[1.35,1.05,.75],.4);for(let s of [-1,1])D.ekle(new R3.CylinderGeometry(.62,.62,.04,20),yerles(x+s*2.2*cos(.5),y+.6,z-s*2.2*sin(.5),0,.5,PI/2),'#c79a62');mantar(D,x+.6,y+1.2,z+.2,.5);mantar(D,x-.8,y+1.25,z-.1,.36)}
if(tip=='kubbe'){let g=new R3.IcosahedronGeometry(2.6,2);D.ekle(new R3.CylinderGeometry(2.75,2.9,.5,32),yerles(x,y+.2,z),'#c9d3da');D.ekle(new R3.SphereGeometry(2.5,28,12,0,tau,0,PI/2),yerles(x,y+.35,z),'#bfd6e2',(p,q)=>{let a=.6+.4*q.y;return[.7*a,.86*a,.95*a]});
let e=new R3.EdgesGeometry(g).attributes.position;for(let i=0;i<e.count;i+=2){let a=[e.getX(i),e.getY(i),e.getZ(i)],c=[e.getX(i+1),e.getY(i+1),e.getZ(i+1)];if(a[1]<-.05||c[1]<-.05)continue;D.cubuk([x+a[0],y+.35+a[1],z+a[2]],[x+c[0],y+.35+c[1],z+c[2]],.045,'#f4f8fb',.045,5)}
D.kutu(x-1.6,y+.8,z+2.1,1.3,1.5,.9,'#dfe6ea',-.6);I.kutu(x-1.86,y+.8,z+2.5,.7,1,.06,'#9ff4ff',-.6);D.sil(x+2.6,y+2.6,z-1.4,.05,.12,5.4,'#e4eaee');I.kure(x+2.6,y+5.35,z-1.4,.13,'#ff5a4a')}
if(tip=='arac'){for(let i of [-1,0,1])for(let s of [-1,1]){D.sil(x+i*1.05,y+.42,z+s*.95,.42,.42,.36,'#2f3338',PI/2);D.sil(x+i*1.05,y+.42,z+s*1.12,.2,.2,.08,'#c9d0d4',PI/2);D.cubuk([x+i*1.05,y+.45,z+s*.8],[x+i*.6,y+.95,z+s*.5],.06,'#aab4ba')}
D.kutu(x,y+1.12,z,2.5,.5,1.25,'#f2f4f5');D.kutu(x-.3,y+1.42,z,1.5,.1,1.7,'#2d4a86');for(let i=-2;i<3;i++)D.kutu(x-.3+i*.28,y+1.48,z,.03,.02,1.7,'#c6d4ee');D.cubuk([x+.95,y+1.3,z],[x+.95,y+2.35,z],.07,'#dfe5e8');D.kutu(x+1,y+2.45,z,.36,.26,.6,'#e8edef');I.kure(x+1.2,y+2.45,z-.16,.09,'#54f5d5');I.kure(x+1.2,y+2.45,z+.16,.09,'#54f5d5');D.cubuk([x+1.25,y+1.1,z+.4],[x+1.9,y+.6,z+.7],.05,'#ff9821')}
if(tip=='direk'||tip=='anten'){D.sil(x,y+.2,z,.75,.95,.4,'#b9c2c9');for(let i=0;i<3;i++){let a=i*tau/3;D.cubuk([x+cos(a)*.75,y+.2,z+sin(a)*.75],[x,y+3.3,z],.06,'#dbe2e7')}D.sil(x,y+2.4,z,.06,.09,4.2,'#eef2f4');
let g=new R3.SphereGeometry(1.15,26,10,0,tau,0,.95);D.ekle(g,yerles(x-.1,y+3.05,z+.15,PI*.72,.3,0,1,1,1),'#e9eef1');D.ekle(g,yerles(x-.1,y+3.07,z+.17,PI*.72,.3,0,-1,1,1),'#aeb9c1');I.kure(x,y+4.6,z,.12,'#ff5a4a')}
if(tip=='inis'){D.ekle(new R3.CylinderGeometry(1.35,1.5,1.05,8),yerles(x,y+1.65,z,0,.39),'#d9a441',(p,q)=>{let a=.72+.42*gur(p.x*6+p.y*5,p.z*6+p.y*7);return[.92*a,.68*a,.26*a]});D.ekle(new R3.CylinderGeometry(.75,1.1,1,8),yerles(x,y+2.65,z,0,.39),'#cfd5da');D.kure(x,y+3.15,z,.72,'#e8ecee',.7);
for(let i=0;i<4;i++){let a=i*PI/2+PI/4,c=cos(a),q=sin(a),gy=yuk(x+c*2.2,z+q*2.2,w);D.cubuk([x+c*1.25,y+1.9,z+q*1.25],[x+c*2.2,gy+.12,z+q*2.2],.075,'#cfd5da');D.cubuk([x+c*1.1,y+1.25,z+q*1.1],[x+c*2.05,gy+.5,z+q*2.05],.05,'#cfd5da');D.sil(x+c*2.2,gy+.07,z+q*2.2,.36,.42,.12,'#d9a441')}
D.sil(x,y+.95,z,.35,.6,.5,'#4a4f55');for(let s of [-1,1])I.ekle(new R3.CircleGeometry(.2,16),yerles(x+s*.38,y+2.72,z+.92,-.32,0,0),'#8fe9ff');D.cubuk([x+.4,y+3.4,z],[x+.9,y+4.4,z],.035,'#e8ecee');I.kure(x+.9,y+4.42,z,.1,'#54f5d5');for(let i=0;i<5;i++)D.kutu(x,y+.5+i*.28,z+1.5+(4-i)*.08,.6,.05,.07,'#cfd5da')}
if(tip=='mercan'){let R=['#ff7f50','#c86bff','#ff5f9e','#ffb03b','#8e7bff'],h=R[abs(round(x+z*2))%5],h2=R[abs(round(x*3+z))%5];kaya(x,z,1.15*b,2,x);
let dal=(p,a,e,l,r,k,renk)=>{let q=[p[0]+cos(a)*sin(e)*l,p[1]+cos(e)*l,p[2]+sin(a)*sin(e)*l];D.cubuk(p,q,r,renk,r*.78,7);if(!k){D.kure(q[0],q[1],q[2],r*1.05,'#fff0e0');return}for(let i=0;i<(k>2?3:2);i++)dal(q,a+(i-.5)*1.7+kar(l*9,i+x),e*.75+.42*kar(i+z,l*7),l*.74,r*.74,k-1,renk)};
for(let i=0;i<3;i++){let a=i*2.1+x;dal([x+cos(a)*.5*b,y+.45*b,z+sin(a)*.5*b],a,.3,.72*b,.13*b,3,i%2?h2:h)}
D.ekle(new R3.SphereGeometry(.62*b,22,14),yerles(x+1.25*b,y+.25,z+.75*b,0,0,0,1,.8,1),h2,(p,q)=>.62+.45*abs(sin(atan3(p.x-x-1.25*b,p.z-z-.75*b)*7+p.y*9)));
for(let i=0;i<6;i++){let a=i*1.05,q=.32*b;D.cubuk([x-1.2*b,y+.05,z+.9*b],[x-1.2*b+cos(a)*q,y+.95*b,z+.9*b+sin(a)*q],.13*b,'#f2c14e',.1*b);D.kure(x-1.2*b+cos(a)*q,y+.95*b,z+.9*b+sin(a)*q,.1*b,'#fff3c2')}}
if(tip=='denizalti'){D.kure(x,y+1.55,z,1.15,'#18b7a4',.92,1.9);D.sil(x-.1,y+2.7,z,.42,.5,.7,'#0f8f86');D.sil(x-.1,y+3.15,z,.1,.1,.5,'#e8f3f2');D.kutu(x+.02,y+3.4,z,.36,.16,.16,'#e8f3f2');for(let i=-1;i<2;i++)for(let s of [-1,1]){D.sil(x+i*.85+.2,y+1.65,z+s*(1.02-abs(i)*.09),.3,.3,.14,'#e8f3f2',PI/2);I.sil(x+i*.85+.2,y+1.65,z+s*(1.05-abs(i)*.09),.21,.21,.14,'#fff2a8',PI/2)}
for(let i=0;i<4;i++)D.kutu(x-2.3,y+1.55,z,.08,1.3,.24,'#f2a93b',0,i*PI/4);D.kutu(x-1.75,y+1.55,z,.6,1.7,.08,'#f2a93b');for(let s of [-1,1])D.cubuk([x-1.1,y+.12,z+s*.55],[x+1.1,y+.12,z+s*.55],.09,'#e8f3f2');I.kure(x+2.05,y+1.45,z,.24,'#fffbd6')}
if(tip=='sandik'){D.kutu(x,y+.5,z,1.7,.95,1.1,'#8a5a2c');for(let i of [-.72,0,.72])D.kutu(x+i,y+.5,z,.14,1,1.16,'#e0b24a');D.ekle(new R3.CylinderGeometry(.56,.56,1.7,18,1,false,0,PI),yerles(x,y+1.05,z-.45,-1.1,0,PI/2),'#9b6733');for(let i=0;i<16;i++)I.kure(x-.6+1.2*kar(i,1),y+.98+.14*kar(i,2),z-.35+.7*kar(i,3),.12,i%3?'#ffd84d':'#fff3fb')}
}
const atan3=(a,b)=>Math.atan2(a,b);
function mantar(D,x,y,z,b){D.cubuk([x,y-.1,z],[x+.05*b,y+.7*b,z],.13*b,'#f3e9d2',.1*b);D.ekle(new R3.SphereGeometry(.45*b,18,10,0,tau,0,PI*.55),yerles(x+.05*b,y+.6*b,z,0,0,0,1,.85,1),'#d9422e');for(let i=0;i<6;i++){let a=i*1.1;D.kure(x+.05*b+cos(a)*.28*b,y+.86*b-.03*(i%2),z+sin(a)*.28*b,.055*b,'#fff')}}
// Altından geçilen kapı: robot arkasına girer, önüne çıkar
function kapiKur(w,x,z,K,D,kg,kr){let y=yuk(x,z,w),R=2.75;engeller.push({x:x-R-.2,z,r:.55,tip:'kaya',h:9},{x:x+R+.2,z,r:.55,tip:'kaya',h:9});
for(let i=0;i<=13;i++){let a=PI*i/13,px=x+cos(a)*(R+.25),py=y+sin(a)*(R+1.5),b=.72+.28*kar(i,w)+(i==0||i==13?.45:0);
K.ekle(kg[i%4],yerles(px,py,z+.25*sin(i*2.1),a,i,a*.6,b*1.05,b*1.25,b*.95),kr,(p,q)=>{let g=.62+.42*cl((p.y-y)/3.2);return w==0?(q.y>.1||gur(p.x*2,p.y*2)>.55?[1*g,1.25*g,.45*g]:[1.3*g,1.1*g,.85*g]):w==3?(i%2?[1.3*g,.72*g,.66*g]:[.95*g,.7*g,1.1*g]):g*(w==2?1.65:1.35)},.21)}
if(w==0)for(let i=0;i<9;i++){let a=PI*(.18+.08*i),px=x+cos(a)*R,py=y+sin(a)*(R+1);D.cubuk([px,py,z+.4],[px+.1,py-.7-kar(i,5)*.9,z+.5],.03,'#62802a')}
if(w==3)for(let i=0;i<7;i++){let a=PI*(.12+.126*i);D.kure(x+cos(a)*(R+.9),y+sin(a)*(R+2.2),z+.5,.26,['#ff5f9e','#ffb03b','#8e7bff'][i%3])}}
function bitki(w,D,K){
if(w==0){ // eğreltiler ve otlar
let yap=resimDoku(128,256,(x,a,b)=>{x.clearRect(0,0,a,b);x.strokeStyle='#5d8f2c';x.lineWidth=5;x.beginPath();x.moveTo(64,256);x.lineTo(64,8);x.stroke();for(let i=0;i<22;i++){let y=246-i*10.8,l=(i<3?22+i*12:58-i*2.35);for(let s of [-1,1]){x.fillStyle=['#5f9a2e','#79b43a','#4d8526'][i%3];x.beginPath();x.moveTo(64,y);x.quadraticCurveTo(64+s*l*.55,y-14,64+s*l,y-13-l*.22);x.quadraticCurveTo(64+s*l*.5,y+3,64,y+2);x.fill()}}});
let g=new Yigin();for(let k=0;k<8;k++){let q=new R3.PlaneGeometry(.62,1.7,1,5),P=q.attributes.position;for(let i=0;i<P.count;i++){let t=(P.getY(i)+.85)/1.7;P.setXYZ(i,P.getX(i),t*1.15-t*t*.55,t*1.15)}q.computeVertexNormals();g.ekle(q,yerles(0,0,0,0,k*tau/8+.2*kar(k,1),0,1,.9+.35*kar(k,2),1),k%2?'#f4ffd0':'#dcf5a8')}
let m=salla(new R3.MeshLambertMaterial({map:yap,emissive:'#2c3d12',alphaTest:.45,side:R3.DoubleSide,vertexColors:true}),.05);m.kendiDoku=yap;let say=74,I=new R3.InstancedMesh(g.geo(),m,say),j=0;
for(let i=0;j<say&&i<600;i++){let a=i*2.399,r=2.5+i*.21,x=r*cos(a)+kar(i,2),z=r*sin(a)+kar(i,7);if(r>44)break;if(r<21&&(Math.hypot(x/HK-round(x/HK),z/HK-round(z/HK))<.36||i%4))continue;let b=.75+.8*kar(i,8)+(r>21?.7:0);I.setMatrixAt(j++,yerles(x,yuk(x,z,0),z,0,i,0,b))}I.count=j;I.receiveShadow=true;I.frustumCulled=false;grup.add(I);
for(let i=0;i<9;i++){let a=i*.7+.3,r=23+4*kar(i,4);suslu('agac',r*cos(a),yuk(r*cos(a),r*sin(a),0),r*sin(a),1.1+.5*kar(i,1),D,null,K)}
for(let i=0;i<10;i++){let x=(kar(i,31)-.5)*34,z=(kar(i,37)-.5)*34;x=(floor(x/HK)+.5)*HK;mantar(D,x,yuk(x,z,0),z,.5+.5*kar(i,1))}}
if(w==3){ // yosunlar ve balıklar
let g=new Yigin();for(let k=0;k<6;k++){let q=new R3.PlaneGeometry(.26,3.2,1,8),P=q.attributes.position;for(let i=0;i<P.count;i++){let t=(P.getY(i)+1.6)/3.2;P.setXYZ(i,P.getX(i)*(1-t*.75)+.12*sin(t*9+k),t*3.2,.1*cos(t*7+k))}q.computeVertexNormals();let a=k*1.05;g.ekle(q,yerles(cos(a)*.3,0,sin(a)*.3,0,a,0,1,.6+.5*kar(k,3),1),['#3fae5a','#2c8f58','#86c24a'][k%3],p=>.55+.2*p.y)}
let m=salla(new R3.MeshLambertMaterial({side:R3.DoubleSide,vertexColors:true}),.05),I=new R3.InstancedMesh(g.geo(),m,46),j=0;for(let i=0;j<46&&i<400;i++){let a=i*2.399,r=9+i*.17,x=r*cos(a),z=r*sin(a);if(r<21&&(Math.hypot(x/HK-round(x/HK),z/HK-round(z/HK))<.42||i%3))continue;I.setMatrixAt(j++,yerles(x,yuk(x,z,3)-.1,z,0,i,0,.6+.7*kar(i,1)))}I.count=j;I.frustumCulled=false;grup.add(I);
let b=new Yigin();b.ekle(new R3.SphereGeometry(.34,16,10),yerles(0,0,0,0,0,0,.42,.72,1.25),'#fff',p=>abs(p.z-.12)<.07||abs(p.z+.2)<.05?1.4:1);b.ekle(new R3.ConeGeometry(.26,.36,3),yerles(0,0,-.52,PI/2,0,0,.25,1,1),'#fff');b.ekle(new R3.ConeGeometry(.15,.3,3),yerles(0,.3,-.05,-.5,0,0,.2,1,1),'#fff');for(let s of [-1,1])b.ekle(new R3.SphereGeometry(.05,8,6),yerles(s*.12,.06,.27),'#101820');
let F=new R3.InstancedMesh(b.geo(),new R3.MeshLambertMaterial({vertexColors:true}),34);F.frustumCulled=false;let bk=['#ff8a2a','#ffd23a','#5bb8ff','#ff6fa5'].map(renk),sr=[...Array(34)].map((_,i)=>({k:i%4,a:kar(i,1)*1.6+i%4*1.7,r:5.5+i%4*4+1.6*kar(i,2),y:1.7+i%4*.9+1.3*kar(i,3),h:.16+.05*(i%4)}));sr.forEach((q,i)=>F.setColorAt(i,bk[q.k]));grup.add(F);
anim.push((dt,t)=>{sr.forEach((q,i)=>{let a=q.a+t*q.h*(q.k%2?-1:1),yy=q.y+.35*sin(t*.8+i);let bx=q.r*cos(a),bz=q.r*sin(a)-2,uz=Math.hypot(bx-kam.position.x,bz-kam.position.z),bo=(.8+q.k*.12)*cl((uz-6)/3);F.setMatrixAt(i,yerles(bx,yy,bz,0,-a+(q.k%2?PI:0)+.25*sin(t*7+i),0,max(.001,bo)))});F.instanceMatrix.needsUpdate=true})}
}
function havaKur(w){ // toz, polen, kabarcık, yıldız + ışık huzmeleri
let n=w==2?90:150,P=new Float32Array(n*3);for(let i=0;i<n;i++){P[i*3]=(kar(i,1)-.5)*34;P[i*3+1]=kar(i,2)*9;P[i*3+2]=(kar(i,3)-.5)*34}
let g=new R3.BufferGeometry();g.setAttribute('position',new R3.BufferAttribute(P,3));let m=new R3.PointsMaterial({map:noktaDoku,color:['#fff0a0','#ffc79a','#e8ecff','#e8ffff'][w],size:[.13,.12,.07,.2][w],transparent:true,opacity:w==2?.5:.75,depthWrite:false}),p=new R3.Points(g,m);p.frustumCulled=false;grup.add(p);
anim.push((dt,t)=>{for(let i=0;i<n;i++){let j=i*3;P[j]+=dt*(w==1?1.5:.22)*sin(t*.4+i)+(w==1?dt*.8:0);P[j+1]+=dt*(w==3?.9:w==2?.05:.12*sin(t+i));if(P[j+1]>9)P[j+1]=0;if(P[j]>17)P[j]-=34}p.position.set(kam.position.x*.8,0,kam.position.z*.8);g.attributes.position.needsUpdate=true});
if(w==0||w==3){let d=resimDoku(64,256,(x,a,b)=>{let q=x.createLinearGradient(0,0,0,b);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=q;x.fillRect(0,0,a,b);let h=x.createLinearGradient(0,0,a,0);h.addColorStop(0,'rgba(0,0,0,1)');h.addColorStop(.5,'rgba(0,0,0,0)');h.addColorStop(1,'rgba(0,0,0,1)');x.globalCompositeOperation='destination-out';x.fillStyle=h;x.fillRect(0,0,a,b)});
for(let i=0;i<9;i++){let hm=new R3.MeshBasicMaterial({map:d,color:w?'#c9fbff':'#ffe9a0',transparent:true,opacity:.16,blending:R3.AdditiveBlending,depthWrite:false,side:R3.DoubleSide,fog:false}),q=new R3.Mesh(new R3.PlaneGeometry(2.2+2*kar(i,1),16),hm);if(!i)hm.kendiDoku=d;q.position.set((kar(i,4)-.5)*34,6.5,-4-16*kar(i,6));q.rotation.z=.38+.1*kar(i,2);grup.add(q);anim.push((dt,t)=>{hm.opacity=.12+.07*sin(t*.5+i*2)})}}}

/* ---------- görevler ---------- */
function gorevKur(w){
let v=veri[w],Y=yer[w];gorev.asama=min(3,(P.kesif||{})[w]||0);gorev.sayi=0;
let g=w==0?null:w==1?new R3.OctahedronGeometry(.42,1):w==2?new R3.OctahedronGeometry(.46,0):new R3.SphereGeometry(.36,22,16);
Y.esya.forEach(([gx,gy],i)=>{let x=gx*HK,z=gy*HK,o=new R3.Group(),m;
if(w==0){let y=new Yigin();for(let k=0;k<6;k++){let a=k*tau/6;y.ekle(new R3.SphereGeometry(.2,10,8),yerles(cos(a)*.27,0,sin(a)*.27,0,-a,.5,1.3,.45,.8),'#ffb52e')}y.kure(0,.08,0,.18,'#fff6c9');y.cubuk([0,-.75,0],[0,0,0],.035,'#6aa336');m=new R3.Mesh(y.geo(),new R3.MeshPhongMaterial({vertexColors:true,emissive:'#7a4a00',shininess:30}))}
else m=new R3.Mesh(g,new R3.MeshPhongMaterial({color:v.esyaR,emissive:renk(v.esyaR).multiplyScalar(.42),shininess:120,specular:'#ffffff',flatShading:w!=3}));
m.castShadow=true;o.add(m,hale(v.esyaR,1.9,.6));if(w==3){let k=new R3.Mesh(new R3.SphereGeometry(.7,20,8,0,tau,PI*.55,PI*.45),new R3.MeshPhongMaterial({color:'#f7a9c4',side:R3.DoubleSide}));k.position.y=.12;o.add(k)}
o.position.set(x,yuk(x,z,w)+.95,z);grup.add(o);let e={o,m,x,z,y:o.position.y,al:0,var:gorev.asama==0};o.visible=e.var;esyalar.push(e)});
Y.fener.forEach(([gx,gy],i)=>{let x=gx*HK,z=gy*HK,y=yuk(x,z,w),o=new R3.Group(),b=new Yigin();b.sil(0,.12,0,.62,.75,.24,'#3b4c5c');b.sil(0,.85,0,.13,.2,1.3,'#dbe5ea');b.sil(0,1.5,0,.34,.26,.14,'#3b4c5c');o.add(new R3.Mesh(b.geo(),new R3.MeshPhongMaterial({vertexColors:true,shininess:40})));
let mt=new R3.MeshBasicMaterial({color:renk(fenerR[i][1]).multiplyScalar(.42)}),l=new R3.Mesh(new R3.SphereGeometry(.38,20,14),mt);l.position.y=1.9;let h=hale(fenerR[i][1],3.4,0);h.position.y=1.9;let is=new R3.Mesh(new R3.CylinderGeometry(.3,.45,9,14,1,true),new R3.MeshBasicMaterial({color:fenerR[i][1],transparent:true,opacity:0,blending:R3.AdditiveBlending,depthWrite:false,side:R3.DoubleSide}));is.position.y=6.4;
o.add(l,h,is);o.position.set(x,y,z);o.visible=gorev.asama>=1;grup.add(o);fenerler.push({o,l,mt,h,is,x,z,yan:gorev.asama>1})});
{let [gx,gy]=Y.us,x=gx*HK,z=gy*HK,y=yuk(x,z,w),o=new R3.Group(),b=new Yigin();b.sil(0,.06,0,1.35,1.45,.14,'#24384a',0,0,0,40);b.ekle(new R3.TorusGeometry(1.18,.07,8,40),yerles(0,.15,0,PI/2),'#54f5d5');b.sil(-1.25,1.4,-.5,.05,.06,2.8,'#eef4f6');o.add(new R3.Mesh(b.geo(),new R3.MeshPhongMaterial({vertexColors:true})));
let bd=resimDoku(256,128,(x,a,c)=>{x.fillStyle='#f97316';x.fillRect(0,0,a,c);x.fillStyle='#fff';x.font='900 84px Arial';x.textAlign='center';x.fillText('ÜS',a/2,94)}),bm=new R3.MeshBasicMaterial({map:bd,side:R3.DoubleSide});bm.kendiDoku=bd;let bay=new R3.Mesh(new R3.PlaneGeometry(1.35,.7,8,1),bm);bay.position.set(-.55,2.4,-.5);o.add(bay);
let h=hale('#54f5d5',3.6,.35);h.position.y=.6;o.add(h);o.position.set(x,y,z);o.visible=gorev.asama>=2;grup.add(o);us={o,bay,x,z,h};anim.push((dt,t)=>{bay.rotation.y=.16*sin(t*2.4);h.material.opacity=.3+.15*sin(t*3)})}
izgaraKur(w);for(let e of esyalar)anim.push((dt,t)=>{if(!e.o.visible)return;if(e.al>0){e.al+=dt*2.2;e.o.position.y=e.y+e.al*1.6;e.o.scale.setScalar(max(.01,1.25-e.al*.8));if(e.al>1.5)e.o.visible=false}else{e.o.position.y=e.y+.12*sin(t*2+e.x);e.m.rotation.y=t*1.1+e.x}});
gorevYaz()}
function izgaraKur(w){let p=[],q=(SINIR+.5)*HK;for(let i=-SINIR;i<=SINIR+1;i++){let a=(i-.5)*HK;for(let j=-SINIR*3-1;j<=SINIR*3+1;j++){let b=j,c=j+1;if(abs(b)>q||abs(c)>q)continue;p.push(a,yuk(a,b,w)+.07,b,a,yuk(a,c,w)+.07,c,b,yuk(b,a,w)+.07,a,c,yuk(c,a,w)+.07,a)}}
let g=new R3.BufferGeometry();g.setAttribute('position',new R3.Float32BufferAttribute(p,3));izgara=new R3.LineSegments(g,new R3.LineBasicMaterial({color:w==3||w==2?'#06324a':'#ffffff',transparent:true,opacity:.38}));izgara.visible=kodAcik;grup.add(izgara)}
const gorevMetin=()=>{let v=veri[kur];if(!v||transitioning)return '';return gorev.asama==0?'<b>'+gorev.sayi+' / 5</b> '+v.esya+' topla':gorev.asama==1?fenerR.map((f,i)=>'<i class="nokta'+(fenerler[i]?.yan?' yan':'')+(i==gorev.sayi?' simdi':'')+'" style="--r:'+f[1]+'"></i>').join('')+' Işıkları sırayla yak':gorev.asama==2?(kodAcik?'Üsse giden yolu kodla':'<b>Kodla</b> düğmesine bas, üsse git'):'★ Görevler tamam, serbest gez'};
function gorevYaz(){let e=$('gorevK');if(e)e.innerHTML=gorevMetin();$('kodDug')?.classList.toggle('parla',gorev.asama==2&&!kodAcik)}
function asamaBit(){P.kesif=P.kesif||{};let n=++gorev.asama;gorev.sayi=0;P.kesif[kur]=max(P.kesif[kur]||0,n);save();s.kutla=1.6;patlat(s.x,s.z,60);beep(4);
if(n==1){fenerler.forEach(f=>f.o.visible=true);speak('Harika! Şimdi ışıkları sırayla yak. Yeşil, sarı, mavi.')}
if(n==2){us.o.visible=true;speak('Harika! Şimdi Kodla düğmesine bas ve üsse giden yolu kodla.')}
if(n==3){speak('Harika! '+zones[kur]+' görevlerini tamamladın.');setTimeout(()=>{if(page!='voyage')return;let z=(kur+1)%4,hep=[0,1,2,3].every(i=>(P.kesif||{})[i]>=3);box('Harika!','<h2 class=gold>★ ★ ★</h2><p>'+(hep?'Dört dünyanın bütün görevlerini tamamladın. Sen bir kâşifsin!':zones[kur]+' görevlerini tamamladın.')+'</p>'+btn('Sıradaki dünya: '+['Orman','Mars','Ay','Deniz'][z],'closeBox();jump('+z+')','primary')+btn('Serbest gez','closeBox()')+btn('Bu dünyayı baştan oyna','D3.bastan()'))},1500)}
gorevYaz()}
function bastan(){closeBox();P.kesif=P.kesif||{};P.kesif[kur]=0;save();kodKapat();sifirla();dunyaKur(kur)}
function yakala(){ // dokunma alanı: robot yaklaşınca
if(gorev.asama==0)for(let e of esyalar)if(e.var&&!e.al&&Math.hypot(e.x-s.x,e.z-s.z)<1.35){e.al=.01;gorev.sayi++;patlat(e.x,e.z,26,veri[kur].esyaR);beep(gorev.sayi-1);speak(['bir','iki','üç','dört','beş'][gorev.sayi-1]);s.kutla=.7;if(gorev.sayi==5)asamaBit();gorevYaz();return}
if(gorev.asama==1)fenerler.forEach((f,i)=>{let d=Math.hypot(f.x-s.x,f.z-s.z);if(d>2.4)f.uyar=0;if(d<1.75&&!f.yan){if(i==gorev.sayi){f.yan=true;gorev.sayi++;patlat(f.x,f.z,30,fenerR[i][1]);beep(i);if(gorev.sayi==3)asamaBit();else speak(fenerR[i][2]+' yandı. Şimdi '+fenerR[i+1][2]+'.');gorevYaz()}else if(!f.uyar){f.uyar=1;yaz('Önce '+fenerR[gorev.sayi][2]+' ışık');speak('Önce '+fenerR[gorev.sayi][2]+' ışığı yak.')}}});
if(gorev.asama==2&&kosuyor>=0&&Math.hypot(us.x-s.x,us.z-s.z)<1){kosuyor=-1;kodBekle=0;kod=[];kodCiz();asamaBit()}}
// parçacıklar
let pc=[];function patlat(x,z,n,h='#ffe27a'){let r=renk(h),y=s.yuk+yuk(x,z,kur)+1.2;for(let i=0;i<n&&pc.length<140;i++){let a=Math.random()*tau,k=1.5+Math.random()*3;pc.push({x,y,z,vx:cos(a)*k,vy:2.5+Math.random()*3.5,vz:sin(a)*k,o:1,r,g:kur==2?3:kur==3?1.5:7})}}
function toz(){if(kur==3||s.yuk>.6||pc.length>110)return;let r=renk(['#c9c19a','#d98a63','#c4c8d0','#fff'][kur]);for(let i=0;i<2;i++)pc.push({x:s.x+(Math.random()-.5)*1.6,y:yuk(s.x,s.z,kur)+.1,z:s.z+(Math.random()-.5)*1.6,vx:(Math.random()-.5),vy:.5+Math.random()*.7,vz:(Math.random()-.5),o:.55,r,g:.5})}
function parcaCiz(dt){let g=parca.geometry,P=g.attributes.position,C=g.attributes.color,j=0;pc=pc.filter(p=>(p.o-=dt*.75)>0);for(let p of pc){p.vy-=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.z+=p.vz*dt;P.setXYZ(j,p.x,p.y,p.z);C.setXYZ(j,p.r.r*p.o,p.r.g*p.o,p.r.b*p.o);j++}g.setDrawRange(0,j);P.needsUpdate=C.needsUpdate=true}

/* ---------- kurulum ---------- */
function baslat(){
if(ok||!R3||kayip)return ok;try{
tuval=document.createElement('canvas');tuval.id='w3';$('interactive').insertBefore(tuval,sky);
ren=new R3.WebGLRenderer({canvas:tuval,antialias:(devicePixelRatio||1)<1.6,powerPreference:'high-performance'});
ren.shadowMap.enabled=true;ren.shadowMap.type=R3.PCFShadowMap;
sahne=new R3.Scene();kam=new R3.PerspectiveCamera(46,1,.12,190);sahne.add(kam);
let gok=new R3.HemisphereLight('#fff','#888',.6);sahne.add(gok);sahne.userData.gok=gok;
gunes=new R3.DirectionalLight('#fff',.6);gunes.castShadow=true;gunes.shadow.mapSize.set(1024,1024);Object.assign(gunes.shadow.camera,{left:-15,right:15,top:15,bottom:-15,near:1,far:60});gunes.shadow.camera.updateProjectionMatrix();gunes.shadow.bias=-.0012;gunes.shadow.normalBias=.03;sahne.add(gunes,gunes.target);
let rad=(ic,k)=>(x,a)=>{let g=x.createRadialGradient(a/2,a/2,0,a/2,a/2,a/2);ic.forEach((q,i)=>g.addColorStop(k[i],q));x.fillStyle=g;x.fillRect(0,0,a,a)};
haleDoku=resimDoku(128,128,rad(['rgba(255,255,255,1)','rgba(255,255,255,.32)','rgba(255,255,255,0)'],[0,.32,1]));golgeDoku=resimDoku(128,128,rad(['rgba(0,0,0,.78)','rgba(0,0,0,.5)','rgba(0,0,0,0)'],[0,.5,1]));noktaDoku=resimDoku(32,32,rad(['rgba(255,255,255,1)','rgba(255,255,255,.7)','rgba(255,255,255,0)'],[0,.4,1]));
robotKur();sahne.add(rob);
golge=new R3.Mesh(new R3.PlaneGeometry(1,1),new R3.MeshBasicMaterial({map:golgeDoku,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));golge.rotation.order='YXZ';sahne.add(golge);
let sk=new R3.Shape();[[0,.95],[.72,.1],[.3,.1],[.3,-.7],[-.3,-.7],[-.3,.1],[-.72,.1]].forEach(([a,b],i)=>i?sk.lineTo(a,b):sk.moveTo(a,b));ok3=new R3.Group();let og=new R3.ShapeGeometry(sk);let a1=new R3.Mesh(og,new R3.MeshBasicMaterial({color:'#ffffff',transparent:true,opacity:.9,depthWrite:false})),a2=new R3.Mesh(og,new R3.MeshBasicMaterial({color:inks[0],depthWrite:false,transparent:true}));a1.scale.set(1.28,1.2,1);a2.position.z=.02;a1.renderOrder=1;a2.renderOrder=2;ok3.add(a1,a2);ok3.rotation.order='YXZ';sahne.add(ok3);
isaret=new R3.Mesh(new R3.RingGeometry(.5,.72,36),new R3.MeshBasicMaterial({color:'#64ffdd',transparent:true,opacity:.9,depthWrite:false,side:R3.DoubleSide}));isaret.rotation.x=-PI/2;isaret.visible=false;sahne.add(isaret);
let g=new R3.BufferGeometry();g.setAttribute('position',new R3.BufferAttribute(new Float32Array(150*3),3));g.setAttribute('color',new R3.BufferAttribute(new Float32Array(150*3),3));parca=new R3.Points(g,new R3.PointsMaterial({size:.34,map:noktaDoku,vertexColors:true,transparent:true,depthWrite:false,blending:R3.AdditiveBlending}));parca.frustumCulled=false;sahne.add(parca);
tuval.addEventListener('webglcontextlost',e=>{e.preventDefault();kayip=true;ok=false;gizle()});tuval.addEventListener('webglcontextrestored',()=>{kayip=false;ok=true;bw=0});
kamKon=new R3.Vector3();kamBak=new R3.Vector3();ok=true}catch(e){ok=false;tuval?.remove();console.warn('3B açılamadı, düz görünüm kullanılacak',e)}
return ok}
function sifirla(){Object.assign(s,{x:0,z:0,d:0,yuk:0,hiz:0,adim:null,hedef:null,surukle:false,amp:0,carp:0,kutla:0,bos:0});kamYaw=kamYawH=0;serbestKam=false;camAngle=-.26;ilkKam=true;kosuyor=-1;donuyor=false;parmak=null;icindeAyar(false)}
let ilkKam=true,istek=-1,kurP=null,kayip=false,donuyor=false;
function hazirla(w){if(!baslat())return false;if(kur==w&&istek<0&&kurP===P)return true;if(istek!=w){istek=w;dokuYap(w).then(()=>{if(istek==w){try{dunyaKur(w)}catch(e){console.error('dünya kurulamadı',e);ok=false;gizle()}istek=-1;ilkKam=true}})}return kur==w&&kurP===P}
function gizle(){if(tuval)tuval.style.visibility='hidden';if(acik&&seviye){seviye=0;yavas=0;golgeAcik=true;gunes.castShadow=true}acik=false}
function goster(){tuval.style.visibility='visible';acik=true}
let bw=0,bh=0,bo=0;
function boyut(){let w=sky.clientWidth,h=sky.clientHeight,tavan=quality?2.3e6:1.1e6,r=min(devicePixelRatio||1,2)*[1,.82,.66,.52][seviye];if(w*h*r*r>tavan)r=sqrt(tavan/(w*h));if(w==bw&&h==bh&&r==bo)return;bw=w;bh=h;bo=r;ren.setPixelRatio(r);ren.setSize(w,h,false)}
function hizOlc(dt){if(document.hidden||dt>=.089&&T<4)return;yavas=mix(yavas,dt,.04);if(yavas>.043&&seviye<3){seviye++;yavas=.025;if(seviye>=2&&golgeAcik){golgeAcik=false;gunes.castShadow=false}}}

/* ---------- hareket ---------- */
function engelBul(x,z,ek=.95){if(s.yuk>2.3){for(let e of engeller)if(e.h>20&&Math.hypot(e.x-x,e.z-z)<e.r+ek)return e;return null}for(let e of engeller)if(Math.hypot(e.x-x,e.z-z)<e.r+ek)return e;return null}
const yaz=t=>{let e=$('promptK');if(e)e.textContent=t};
function komut(a,oto=false){ // düğme, klavye, el ve kod aynı yerden geçer
if(kur<0)return false;if(kodAcik&&!oto){held=-1;kodEkle(a);return true}if(s.adim||kosuyor>=0&&!oto)return false;
if(istek>=0)return false;s.hedef=null;s.surukle=false;s.bos=0;serbestKam=false;s.d=round(s.d);
if(a>1){s.adim={t:T,sr:oto?.55:.5,x0:s.x,z0:s.z,x1:s.x,z1:s.z,d0:s.d,d1:s.d+(a==2?-1:1),a};bitti(a);return true}
let [fx,fz]=yon(s.d),k=a?-1:1,x=s.x+fx*HK*k,z=s.z+fz*HK*k;if(kodAcik){x=round(x/HK)*HK;z=round(z/HK)*HK}
let e=engelBul(x,z)||engelBul((x+s.x)/2,(z+s.z)/2,.55),sin_=max(abs(x),abs(z))>(SINIR+.2)*HK;
if(e||sin_){held=-1;s.carp=.5;s.carpK=k;servo(.8);yaz(sin_?'Sınır • Dön':'Engel sensörü • '+engelAd[e.tip]);speak(sin_?'Burası dünyanın sınırı. Dönelim.':(a?'Arkamda ':'Önümde ')+engelAd[e.tip]+' var.');gui.querySelector('.pressed')?.classList.remove('pressed');return null}
s.adim={t:T,sr:held>=0?.5:.62,x0:s.x,z0:s.z,x1:x,z1:z,d0:s.d,d1:s.d,a,surek:held>=0};bitti(a);return true}
function bitti(a){yaz(zones[kur]+' • '+['İleri (yukarı)','Geri (aşağı)','Sol','Sağ'][a]);servo();gui.querySelector('.pressed')?.classList.remove('pressed');gui.querySelector('[data-motion="'+a+'"]')?.classList.add('pressed')}
function hareket(dt){
let yuru=0;
if(s.adim){let q=s.adim,u=cl((T-q.t)/q.sr),k=q.surek?u:u*u*(3-2*u);s.x=mix(q.x0,q.x1,k);s.z=mix(q.z0,q.z1,k);s.d=mix(q.d0,q.d1,k);yuru=1;s.faz+=dt*9.5*(q.a==1?-1:1);if(u>=1){s.adim=null;s.d=((s.d+40)%4+4)%4;kamYawEs();gui.querySelector('.pressed')?.classList.remove('pressed');if(kosuyor>=0)kodBekle=T+.12}}
else if(s.hedef){let X=s.hedef.x-s.x,Z=s.hedef.z-s.z,m=Math.hypot(X,Z);if(m<.3)s.hedef=s.surukle?s.hedef:null;else{let h=Math.atan2(X,-Z)/(PI/2),f=((h-s.d+42)%4)-2,dn=kis(-dt*5.2,dt*5.2,f);s.d+=dn;let v=min(7,m*3)*cl(1.25-abs(f));let [fx,fz]=yon(s.d),nx=s.x+fx*v*dt,nz=s.z+fz*v*dt;
if(s.yuk<2.3||1)for(let e of engeller){if(s.yuk>2.3&&e.h<20)continue;let q=Math.hypot(nx-e.x,nz-e.z),g=e.r+.85;if(q<g){nx=e.x+(nx-e.x)/q*g;nz=e.z+(nz-e.z)/q*g}}
let r=Math.hypot(nx,nz),g2=SAHA;if(r>g2){nx*=g2/r;nz*=g2/r}let git=Math.hypot(nx-s.x,nz-s.z);s.x=nx;s.z=nz;yuru=cl(git/dt/3.4+.15);s.faz+=dt*(4+v*.95);s.bos=0;s.tikan=git<dt*.4&&!s.surukle?(s.tikan||0)+dt:0;if(s.tikan>.7){s.hedef=null;s.tikan=0}}}
s.amp=mix(s.amp,yuru,yum(12,dt));s.carp=max(0,s.carp-dt);s.kutla=max(0,s.kutla-dt);s.bos+=dt;
if(yuru>.4&&sin(s.faz*2)>.6)toz();yakala()}
function kamYawEs(){let f=((s.d-kamYawH+42)%4)-2;kamYawH+=f}

/* ---------- kodlama modu ---------- */
function kodEkle(a){if(kosuyor>=0||kod.length>=20)return;kod.push(a);beep(a);speak(['ileri','geri','sola dön','sağa dön'][a]);kodCiz()}
function kodCiz(){let e=$('kodSerit');if(!e)return;e.innerHTML=kod.length?kod.map((a,i)=>'<span class="'+(i==kosuyor?'suan':i<kosuyor?'gecti':'')+'">'+pict(a)+'</span>').join(''):'<span class=pill>＋ Okları sırala</span>';let k=e.children[max(0,kosuyor)];if(kosuyor<0)e.scrollLeft=9999;else if(k)e.scrollLeft=k.offsetLeft-e.clientWidth/2}
function kodDegis(){if(kosuyor>=0||donuyor||kur<0||istek>=0||!izgara)return;if(kodAcik)return kodKapat();kodAcik=true;kod=[];s.hedef=null;s.adim=null;s.d=round(s.d);let x=kis(-SINIR,SINIR,round(s.x/HK)),z=kis(-SINIR,SINIR,round(s.z/HK));
if(engelBul(x*HK,z*HK)||gorev.asama==2){x=0;z=0;s.d=0;kamYawH=0;kamYaw=0}s.adim={t:T,sr:.5,x0:s.x,z0:s.z,x1:x*HK,z1:z*HK,d0:s.d,d1:s.d,a:0};izgara.visible=true;arayuz();speak('Okları sırala, sonra başlat.')}
function kodKapat(){kodAcik=false;kod=[];kosuyor=-1;if(izgara)izgara.visible=false;arayuz()}
function kodSil(){if(kosuyor<0){kod.pop();kodCiz()}}
function kodBaslat(){if(kosuyor>=0||s.adim||donuyor)return;if(!kod.length){speak('Önce okları sırala.');return}kodBas={x:s.x,z:s.z,d:s.d};kosuyor=0;kodBekle=T;kodCiz()}
function kodYurut(){if(kosuyor<0||s.adim||T<kodBekle)return;
if(kosuyor>=kod.length){let us2=gorev.asama==2;kosuyor=-1;if(us2){yaz('Üsse varamadık • Kodunu düzelt');speak('Üsse varamadık. Kodunu düzelt, yeniden dene.');geriDon()}else{yaz('Kod tamamlandı ★');beep(4);s.kutla=1.2;kod=[]}kodCiz();return}
let a=kod[kosuyor],r=komut(a,true);if(r===null){let n=kosuyor+1;kosuyor=-1;let t=$('promptK')?.textContent;geriDon();setTimeout(()=>{if(page=='voyage')yaz(n+'. komutta durdu • '+(t||'').replace('Engel sensörü • ',''))},60);kodCiz();return}
if(r){kodCiz();kosuyor++}}
function geriDon(){let b=kodBas;if(!b)return;donuyor=true;setTimeout(()=>{donuyor=false;if(!kodAcik||s.adim)return;s.adim={t:T,sr:.9,x0:s.x,z0:s.z,x1:b.x,z1:b.z,d0:s.d,d1:s.d+((b.d-s.d+42)%4-2),a:0}},1300)}

// kare üzerinde yol arama (denetim ve ipucu): engellere değmeden hedefe giden en kısa komut dizisi
function yolBul(hx=yer[kur].us[0],hy=yer[kur].us[1],bx=0,by=0,bd=0){let bos=(x,y)=>abs(x)<=SINIR&&abs(y)<=SINIR&&!engelBul(x*HK,y*HK),q=[[bx,by,bd,'']],g=new Set();while(q.length){let [x,y,d,p]=q.shift();if(x==hx&&y==hy)return p;let k=x+','+y+','+d;if(g.has(k))continue;g.add(k);for(let a of [0,1]){let [fx,fz]=yon(d).map(round),m=a?-1:1,X=x+fx*m,Y=y+fz*m;if(bos(X,Y)&&!engelBul((x+X)/2*HK,(y+Y)/2*HK,.55))q.push([X,Y,d,p+a])}q.push([x,y,(d+3)%4,p+2],[x,y,(d+1)%4,p+3])}return null}
function ulasim(){let Y=yer[kur];return [...Y.esya,...Y.fener.map(([x,y])=>[x,y]),Y.us].filter(([x,y])=>yolBul(x,y)==null).join(' ')}
/* ---------- arayüz ---------- */
function arayuz(){if(page!='voyage')return;let mini=(t,f,k='',ek='')=>btn(t,f,'mini '+k,ek);
gui.innerHTML=topnav(backKey()+btn(camIcon+' Kamera','camIntro()'))+'<div class="caption gez"><div><span id=gorevK></span><small id=promptK>'+zones[max(0,zone)]+'</small></div></div>'+(icinde?'<div class=vizor></div>':'')+'<div class="playbar gezbar">'+
(kodAcik?'<div class=sequence id=kodSerit></div>':'<div class=sequence>'+zones.map((x,i)=>btn(['Orman','Mars','Ay','Deniz'][i],'jump('+i+')','mini'+(i==(transitioning?previousZone:zone)?' secili':''))).join('')+'</div>')+arrowsUI('gezTik')+
(kodAcik?'<div class=row>'+btn('Sil','D3.kodSil()')+btn('▶ BAŞLAT','D3.kodBaslat()','basla')+btn('Bitir','D3.kodDegis()')+'</div>':'<div class="row gezek">'+btn(ic('code')+'Kodla','D3.kodDegis()','','id=kodDug')+btn(icinde?'Dışarı çık':'👁 İçine gir','D3.iceri()')+btn('Dönüştür','changeShape()')+btn(ic('spin')+'Kamera','D3.dondur()')+'</div>')+'</div>';
gorevYaz();kodCiz()}
function icindeAyar(v){icinde=v}
function iceri(){if(kur<0||istek>=0)return;icinde=!icinde;serbestKam=false;camAngle=-.26;kamYawEs();servo();speak(icinde?'Şimdi robotun gözünden bakıyorsun.':'Dışarı çıktık.');arayuz()}
function dondur(){camAngle+=PI/2;serbestKam=false}
function yolculuk(j){if(!baslat())return false;if(izgara)izgara.visible=false;kodAcik=false;kod=[];sifirla();icinde=false;hazirla(j);arayuz();return true}

/* ---------- dokunma: yeri tut sürükle, robot parmağını izlesin ---------- */
const isin=R3?new R3.Raycaster():null,duzlem=R3?new R3.Plane(new R3.Vector3(0,1,0),0):null;let parmak=null;
function yereBak(X,Y){let r=sky.getBoundingClientRect(),v=new R3.Vector2((X-r.left)/r.width*2-1,1-(Y-r.top)/r.height*2);isin.setFromCamera(v,kam);duzlem.constant=-yuk(s.x,s.z,kur)-(s.yuk>1?s.yuk*.5:.2);let p=new R3.Vector3();if(!isin.ray.intersectPlane(duzlem,p)||p.distanceTo(kam.position)>58)return null;let m=Math.hypot(p.x,p.z);if(m>SAHA)p.multiplyScalar(SAHA/m);return p}
function bas(e){if(!acik||kur<0||parmak)return false;let p=yereBak(e.clientX,e.clientY);parmak={id:e.pointerId,x:e.clientX,y:e.clientY,x0:e.clientX,t:performance.now(),yer:!!p&&!(kodAcik)&&!icinde,sag:e.button==2};try{sky.setPointerCapture(e.pointerId)}catch{}
if(parmak.sag)parmak.yer=false;if(parmak.yer){if(s.adim||kosuyor>=0){parmak=null;return true}s.surukle=true;s.hedef=p;serbestKam=true;yaz(zones[kur]+' • Parmağını izliyorum')}return true}
function oyna(e){if(!parmak||e.pointerId!=parmak.id)return;if(!parmak.yer){camAngle-=(e.clientX-parmak.x)*.0065;bakY=kis(-.35,.45,bakY+(e.clientY-parmak.y)*.002)}parmak.x=e.clientX;parmak.y=e.clientY}
function birak(e){if(!parmak||e&&e.pointerId!=parmak.id)return;if(parmak.yer)s.surukle=false;parmak=null}
if(R3)sky.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- her kare ---------- */
function sahneTik(dt){zam.value=T%1000;for(let a of anim)a(dt,T);for(let f of fenerler){if(f.yan){f.mt.color.lerp(renk(fenerR[fenerler.indexOf(f)][1]),yum(6,dt));f.h.material.opacity=.75+.15*sin(T*4);f.is.material.opacity=.26}else{let g=gorev.asama==1&&fenerler.indexOf(f)==gorev.sayi;f.h.material.opacity=g?.35+.3*sin(T*5):0}}
parcaCiz(dt)}
function robotYerles(dt,F,S,bakis){let y=yuk(s.x,s.z,kur),eg=.7,yx=yuk(s.x+eg,s.z,kur)-yuk(s.x-eg,s.z,kur),yz=yuk(s.x,s.z+eg,kur)-yuk(s.x,s.z-eg,kur),vu=s.carp>0?sin(s.carp*4*PI)*.22*(s.carpK||1):0,[fx,fz]=yon(s.d);
let u=max(F*(page=='cam'&&!camMode?.8:2.75),S*(page=='cam'&&!camMode?.45:.75))+(F>.1||S>.1?.14*sin(T*2.2):0);s.yuk=mix(s.yuk,u,yum(4,dt));
let zip=s.kutla>0?abs(sin(s.kutla*7))*.55:0;rob.position.set(s.x+fx*vu,y+1.21+s.yuk+zip-.04*s.amp,s.z+fz*vu);rob.rotation.order='YXZ';let yer1=1-cl(s.yuk);
rob.rotation.set(Math.atan2(yz*fz+yx*fx,2*eg)*.0,PI-bakis*PI/2+(s.kutla>.8?(1.6-s.kutla)*7.85:0),0);rob.rotation.x=(s.adim&&s.adim.a<2||s.hedef?.07:0)*(s.adim?.a==1?-1:1)*(1+F*2);
robotCiz(s.amp*(1-.8*max(F,S)),s.faz,F,S);jet.forEach((j,i)=>{j.visible=F>.25&&kur!=3;j.scale.set(1,.7+.35*Math.random(),1);j.position.y=-.95-.2*j.scale.y});
golge.position.set(s.x,y+.05,s.z);golge.rotation.set(-PI/2+Math.atan2(yz,2*eg)*-1,0,Math.atan2(yx,2*eg));golge.scale.setScalar(3.5-min(1.3,s.yuk*.4));golge.material.opacity=(golgeAcik?.62:.95)*(1-min(.6,s.yuk*.2));
gunes.target.position.set(s.x,y,s.z);let g=veri[kur].gunes;gunes.position.set(s.x+g[0]*2,y+g[1]*2,s.z+g[2]*2)}
function kare(dt){ // gezinti sayfası
if(!hazirla(zone)){if(!ok)return false;if(kur<0){gizle();return true}}
goster();boyut();hizOlc(dt);let yol=T-travelAt,hizli=yol<3.7;
if(parmak&&parmak.yer){let p=yereBak(parmak.x,parmak.y);if(p)s.hedef=p;let r=sky.getBoundingClientRect(),q=(parmak.x-r.left)/r.width-.5;if(performance.now()-parmak.t>260)kamYawH+=dt*.95*kis(-1,1,q*2.6)*(abs(q)>.14?1:0)}
if(!$('modal').open){hareket(dt);kodYurut()}
let flyNow=cl(min(yol*1.48,(3.65-yol)*1.52)),F=max(flyNow,+(formMode==1)),S=+(zone==3&&(formMode==0||formMode==2)||formMode==2);wing=mix(wing,F,yum(4,dt));dive=mix(dive,S,yum(4,dt));
eyeX=.5*sin(T*.7);handL=handR=s.kutla>0?.8:mix(handL,0,yum(6,dt));
let bakis=s.d;if(s.bos>7&&!icinde&&!kodAcik){let q=cl(min(s.bos-7,10.5-s.bos)*1.6);if(s.bos>13)s.bos=0;s.gozAci=mix(s.gozAci,q,yum(5,dt));if(q>.6)handR=.55+.3*sin(T*9)}else s.gozAci=mix(s.gozAci,0,yum(8,dt));
let kk=(camAngle+.26)/(PI/2);bakis=s.d+s.gozAci*((((kamYaw+kk)+2-s.d+42)%4)-2);
sahneTik(dt);robotYerles(dt,wing,dive,bakis);
// yön oku
let [fx,fz]=yon(s.d),ax=s.x+fx*2.1,az=s.z+fz*2.1;ok3.visible=!icinde&&!hizli&&!s.surukle;ok3.position.set(ax,yuk(ax,az,kur)+.14+.05*sin(T*4),az);ok3.rotation.set(-PI/2,-s.d*PI/2,0);
isaret.visible=!!s.hedef;if(s.hedef){isaret.position.set(s.hedef.x,yuk(s.hedef.x,s.hedef.z,kur)+.12,s.hedef.z);isaret.scale.setScalar(1+.15*sin(T*8))}
kamera(dt,kk,hizli?flyNow:0);rob.visible=!(icinde&&!hizli);golge.visible=rob.visible;
kisiPlan&&(kisiPlan.visible=false);yildizGrup&&(yildizGrup.visible=false);ren.render(sahne,kam);return true}
function kamera(dt,kk,uc){let dik=H>W,cw=W/H;if(!serbestKam)kamYawEs();
kamYaw=mix(kamYaw,kamYawH,yum(serbestKam?4:6.5,dt));let y=yuk(s.x,s.z,kur);
if(icinde&&!uc){let [fx,fz]=yon(kamYaw+kk),sa=.05*abs(sin(s.faz))*s.amp;kam.fov=dik?74:60;kam.position.set(s.x+fx*.35,y+2.15+s.yuk+sa,s.z+fz*.35);kam.lookAt(s.x+fx*8,y+1.35+s.yuk-bakY*6,s.z+fz*8);kam.clearViewOffset();kam.aspect=cw;kam.updateProjectionMatrix();ilkKam=true;return}
let [fx,fz]=yon(kamYaw+kk),D=(dik?13.5:cw>2.2?9.4:9.8)+uc*5+(kodAcik?4.5:page=='cam'?2.4:0),h=(dik?4.6:3)+(kodAcik?4.2:0)+s.yuk*.55+bakY*7;
for(let i=0;i<6;i++){let q=1;for(let e of engeller){for(let t=.35;t<=1;t+=.13)if(Math.hypot(s.x-fx*D*t-e.x,s.z-fz*D*t-e.z)<e.r*.62+.35&&(e.h>20||e.h>h*t)){q=0;break}if(!q)break}if(q)break;D*=.87;h+=.35}
let cx=s.x-fx*D,cz=s.z-fz*D,cy=max(y+h,yuk(cx,cz,kur)+1.2),hy=y+(kodAcik?.6:dik?2:2.25)+s.yuk*.8,k=ilkKam?1:yum(serbestKam?5:7,dt);
let L=new R3.Vector3(s.x+fx*(kodAcik?2.5:1.6),hy,s.z+fz*(kodAcik?2.5:1.6));kamKon.lerp(new R3.Vector3(cx,cy,cz),k);kamBak.lerp(L,ilkKam?1:yum(9,dt));ilkKam=false;
kam.position.copy(kamKon);kam.lookAt(kamBak);kam.fov=dik?50:46;kam.aspect=cw;kam.setViewOffset(W,H,0,H*(dik?.09:H<620?.09:.07),W,H);kam.updateProjectionMatrix()}

/* ---------- KAMERA: çocuk dünyanın içinde ---------- */
let kisiPlan=null,kisiM,yildizGrup=null,yildizlar=[],yildizSayi=0,ayna={x:1.6,z:-7.4,yan:1,d:2,zip:0},jiro=null,kisiKay=0,kY=0;
function kisiKur(){
kisiM=new R3.ShaderMaterial({transparent:true,uniforms:{v:{value:null},m:{value:null},ayna:{value:1},ton:{value:new R3.Vector3(1,1,1)},al:{value:0},px:{value:new R3.Vector2(1/256,1/256)}},vertexShader:'varying vec2 u;uniform float ayna;void main(){u=vec2(mix(uv.x,1.-uv.x,ayna),uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:'uniform sampler2D v,m;uniform vec3 ton;uniform float al;uniform vec2 px;varying vec2 u;void main(){float a=texture2D(m,u).r*.4+(texture2D(m,u+vec2(px.x,0.)).r+texture2D(m,u-vec2(px.x,0.)).r+texture2D(m,u+vec2(0.,px.y)).r+texture2D(m,u-vec2(0.,px.y)).r)*.15;a=smoothstep(.42,.68,a)*al;if(a<.03)discard;vec3 c=texture2D(v,u).rgb;c=mix(c*c*ton*.25+c*ton*.82,c*ton,.35);c+=ton*.16*(1.-smoothstep(.6,1.,a));gl_FragColor=vec4(c,a);}'});
kisiPlan=new R3.Mesh(new R3.PlaneGeometry(1,1),kisiM);kisiPlan.frustumCulled=false;kisiPlan.renderOrder=6;kam.add(kisiPlan);
yildizGrup=new R3.Group();kam.add(yildizGrup);let sk=new R3.Shape();for(let i=0;i<10;i++){let r=i%2?.44:1,a=i*PI/5;i?sk.lineTo(sin(a)*r,cos(a)*r):sk.moveTo(0,1)}let g=new R3.ExtrudeGeometry(sk,{depth:.24,bevelEnabled:true,bevelSize:.1,bevelThickness:.1,bevelSegments:2});g.translate(0,0,-.12);
[[2,.15,.44],[3,.85,.44],[0,.5,.2]].forEach(([k,x,y])=>{let m=new R3.Mesh(g,new R3.MeshPhongMaterial({color:inks[k],emissive:renk(inks[k]).multiplyScalar(.45),shininess:90,fog:false})),h=hale(inks[k],3.6,.7);let o=new R3.Group();o.add(m,h);yildizGrup.add(o);yildizlar.push({o,m,k,x,y,var:false,al:0})})}
let siradaki=-1,yBekle=0;
function yildizSec(){let q=yildizlar.filter((_,i)=>i!=siradaki),y=q[floor(Math.random()*q.length)];siradaki=yildizlar.indexOf(y);y.var=true;y.al=0;speak(['ileri, yukarı uzan','','sola uzan','sağa uzan'][y.k]);status(['İLERİ (yukarı) uzan ★','','SOLA uzan ★','SAĞA uzan ★'][y.k])}
function yildizDokun(X,Y,r=.105){let as=W/H;for(let y of yildizlar)if(y.var&&!y.al&&Math.hypot((X-y.x)*as,Y-y.y)<r*max(1,as*.72)){y.al=.01;yildizSayi++;beep(y.k);s.kutla=1.1;ayna.don=T;yBekle=T+1.5;let e=$('yildizK');if(e)e.textContent='★ '+yildizSayi;return true}return false}
function kamKare(dt){ // ALG: algılama sonucu
let w=max(0,camDunya);zone=w;if(!hazirla(w)){if(kur!=w){gizle();return false}}
if(!kisiPlan)kisiKur();goster();boyut();hizOlc(dt);c.clearRect(0,0,W,H);
let A=ALG,as=W/H,arka=camSide=='environment'&&!mirrorView;kisiM.uniforms.v.value=A.dokuV;kisiM.uniforms.m.value=A.dokuM;kisiM.uniforms.ayna.value=mirrorView?1:0;let t=veri[w].ton;kisiM.uniforms.ton.value.set(t[0],t[1],t[2]);kisiM.uniforms.al.value=mix(kisiM.uniforms.al.value,A.maskeVar?1:0,yum(5,dt));kisiPlan.visible=!!A.dokuV;
rob.visible=golge.visible=true;ok3.visible=false;isaret.visible=false;let K=A.kisi,va=A.en/A.boy||1.7;
if(camMode){ // elimle sür: robot dünyada gezer, çocuk sol altta
if(!$('modal').open)hareket(dt);let F=+(formMode==1),S=+(w==3);wing=mix(wing,F,yum(4,dt));dive=mix(dive,S,yum(4,dt));handL=mix(handL,s.kutla>0?.8:0,yum(6,dt));handR=handL;eyeX=0;eyeY=0;
sahneTik(dt);robotYerles(dt,wing,dive,s.d);let [fx,fz]=yon(s.d),ax=s.x+fx*2.1,az=s.z+fz*2.1;ok3.visible=true;ok3.position.set(ax,yuk(ax,az,kur)+.14,az);ok3.rotation.set(-PI/2,-s.d*PI/2,0);
kamera(dt,0,0);kam.clearViewOffset();kam.setViewOffset(W,H,0,-H*.015,W,H);kam.updateProjectionMatrix();yildizGrup.visible=false;
let d=3.2,vh=2*Math.tan(kam.fov*PI/360)*d,b=H>W?.27:.42;kisiPlan.scale.set(vh*b*va,vh*b,1);kisiPlan.position.set(-vh*as/2+vh*b*va*.42,-vh/2+vh*b/2+vh*(H>W?.2:.0),-d);ren.render(sahne,kam);elleSur(dt);return true}
// ayna: çocuk dünyanın içinde, robot yanında onu taklit eder
let dik=H>W;kam.clearViewOffset();kam.fov=dik?56:44;kam.aspect=as;let px=K.var?K.x-.5:0,ky=1.95;
if(jiro&&arka){jiroKam();kam.position.set(0,ky+.2+yuk(0,3,w),3.5)}else{kam.position.x=mix(kam.position.x,-px*1.1,ilkKam?1:yum(3,dt));kam.position.y=ky+yuk(0,3,w);kam.position.z=3.5;kam.rotation.set(-.035+bakY*.6,(arka?-(camAngle+.26):0)+px*.09,0)}ilkKam=true;kam.updateProjectionMatrix();
let d=1.74/Math.tan(kam.fov*PI/360),vh=2*Math.tan(kam.fov*PI/360)*d,hh=vh*as/2,sig=K.var?kis(-hh*.8,hh*.8,px*2*hh):0;
let kay=0;if(K.var&&K.ayak>0&&!jiro){let yy=vh/2-K.ayak*vh,hed=yuk(kam.position.x+sig,3.5-d,w)-kam.position.y+d*.035;kay=kis(-vh*.35,vh*.35,hed-yy)}kisiKay=mix(kisiKay,kay,yum(3,dt));kisiPlan.scale.set(vh*va,vh,1);kisiPlan.position.set(0,kisiKay,-d);
// robot: boş olan yana geçer, çocukla birlikte kayar
if(s.surukle||s.hedef){hareket(dt)}else{
if(K.var){if(sig*ayna.yan>hh*.28)ayna.yan*=-1;let uz=kis(-1.6,2.2,(K.boy-.55)*5),hz=(dik?-6.6:-4.2)+uz*.6,or=(3.5-hz)/d,gen=hh*or-1.5,ara=dik?1.9:min(3.7,gen*.62),hx=kis(-gen,gen,sig*or+ayna.yan*ara+kam.position.x);let ox=s.x,oz=s.z;s.x=mix(s.x,hx,yum(4.5,dt));s.z=mix(s.z,hz,yum(3,dt));let v=Math.hypot(s.x-ox,s.z-oz)/max(dt,.001);s.amp=mix(s.amp,cl(v/1.8),yum(8,dt));s.faz+=dt*(3+v*3.2)*(v>.12?1:0);let don=kis(-.75,.75,(hx-ox)*-.55);ayna.d=mix(ayna.d,2+don,yum(6,dt));if(K.zipla>0){s.kutla=max(s.kutla,.45);K.zipla=0}}
else{s.amp=mix(s.amp,0,yum(6,dt));ayna.d=mix(ayna.d,2,yum(4,dt));if(!arka||abs(s.x)>9||abs(s.z)>14){s.x=mix(s.x,dik?0:1.5,yum(2,dt));s.z=mix(s.z,dik?-6.6:-4.2,yum(2,dt))}}s.d=ayna.d;s.kutla=max(0,s.kutla-dt)}
handL=mix(handL,K.var?K.sol:.0,yum(12,dt));handR=mix(handR,K.var?K.sag:(sin(T*.5)>.6?.5+.3*sin(T*8):0),yum(12,dt));eyeX=K.var?kis(-1,1,(sig-s.x)*.4):.4*sin(T);eyeY=.2;
wing=mix(wing,K.var&&min(K.sol,K.sag)>.55?1:0,yum(4,dt));dive=mix(dive,w==3?.55:0,yum(4,dt));sahneTik(dt);robotYerles(dt,wing,dive,s.d);
// yıldızlar
yildizGrup.visible=K.var||yildizlar.some(y=>y.al);if(K.var&&!yildizlar.some(y=>y.var)&&T>yBekle)yildizSec();
yildizlar.forEach(y=>{if(!y.var){y.o.visible=false;return}y.o.visible=true;let dd=d*.9,v2=2*Math.tan(kam.fov*PI/360)*dd;if(y.al){y.al+=dt*2;if(y.al>1.2){y.var=false;y.al=0;return}}y.o.position.set((y.x-.5)*v2*as,(.5-y.y)*v2,-dd);y.o.scale.setScalar(.24*(y.al?1+y.al:1+.09*sin(T*5)));y.m.rotation.y=.6*sin(T*2.2);y.o.children[1].material.opacity=y.al?max(0,.9-y.al*.8):.6});
for(let h of K.eller)yildizDokun(h[0],h[1]-kisiKay/vh);
ren.render(sahne,kam);
for(let h of K.eller){let X=h[0]*W,Y=(h[1])*H-kisiKay/vh*H;glow(X,Y,H*.05,'#64ffddcc')}
return true}
// el düğmeleri
const elYer=[[.5,.24],[.5,.775],[.13,.5],[.87,.5]];let elSon=[0,0,0,0];
function elYari(){return min(H*.095,W*.085,86)}
function elleSur(dt){let r=elYari(),E=ALG.imlec;for(let i=0;i<4;i++){let X=elYer[i][0]*W,Y=elYer[i][1]*H,var_=E.some(q=>Math.hypot(q[0]*W-X,q[1]*H-Y)<r*1.3);
elSon[i]=var_?elSon[i]+dt:max(0,elSon[i]-dt*3);if(var_&&elSon[i]>.28&&T>cmdLock&&!$('modal').open){if(komut(i)!==false){cmdLock=T+(i>1?.85:.5);status(['İLERİ (yukarı)','GERİ (aşağı)','SOL','SAĞ'][i])}}
c.save();c.translate(X,Y);let b=1+.12*cl(elSon[i]*3);c.scale(b,b);c.globalAlpha=var_?1:.86;oval(0,4,r*1.05,r*1.05,'#0004');oval(0,0,r,r,inks[i]);c.lineWidth=5;c.strokeStyle='#ffffffcc';c.beginPath();c.arc(0,0,r-2,0,tau);c.stroke();if(elSon[i]>0){c.lineWidth=9;c.strokeStyle='#fff';c.beginPath();c.arc(0,0,r+7,-PI/2,-PI/2+tau*cl(elSon[i]/.28));c.stroke()}
c.fillStyle=i==2?'#172434':'#fff';c.textAlign='center';c.font='900 '+round(r*.95)+'px Arial';c.fillText(arrows[i],0,r*.2);c.font='800 '+round(r*.27)+'px Arial';c.fillText(['İLERİ','GERİ','SOL','SAĞ'][i],0,r*.52);if(i<2){c.font='700 '+round(r*.2)+'px Arial';c.fillText(i?'(aşağı)':'(yukarı)',0,r*.75)}c.restore()}
for(let q of E){let X=q[0]*W,Y=q[1]*H;glow(X,Y,r*.9,'#64ffddbb');c.save();c.translate(X,Y);c.font=round(r*.8)+'px sans-serif';c.textAlign='center';c.fillText('✋',0,r*.28);c.restore()}}
function kamBas(e){let r=sky.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;if(camMode){let q=elYari();for(let i=0;i<4;i++)if(Math.hypot((x-elYer[i][0])*W,(y-elYer[i][1])*H)<q*1.35){komut(i);cmdLock=T+.6;return true}return bas(e)}
if(yildizDokun(x,y,.13))return true;if(ALG.kisi.var)return true;return bas(e)}
function kamAc(){if(izgara)izgara.visible=false;kisiKay=0;ilkKam=true;yildizSayi=0;yBekle=T+3;yildizlar.forEach(y=>{y.var=false;y.al=0});kodAcik=false;kosuyor=-1;icinde=false;formMode=0;Object.assign(s,{x:1.5,z:-3.4,d:2,adim:null,hedef:null,surukle:false,yuk:0});ayna.d=2;kamYaw=kamYawH=0;camAngle=-.26;bakY=0}
function kamModu(){s.adim=null;s.hedef=null;s.surukle=false;parmak=null;ilkKam=true;if(camMode){s.x=0;s.z=0;s.d=0;kamYaw=kamYawH=0}else kamAc();camAngle=-.26;bakY=0;if(izgara)izgara.visible=false;gorev.asama>=0&&0}
// arka kamera: tableti çevirince dünya da döner
let jo=null,jy=null;function jiroDinle(e){if(e.alpha==null)return;jo=e;if(!jiro){jiro=true;jy=null}}
function jiroAc(v){window.removeEventListener('deviceorientation',jiroDinle);jiro=null;jo=null;if(!v||!R3)return;let D=window.DeviceOrientationEvent;if(!D)return;window.addEventListener('deviceorientation',jiroDinle)}
async function jiroIzin(){try{let D=window.DeviceOrientationEvent;if(D&&D.requestPermission)await D.requestPermission()}catch{}}
function jiroKam(){let r=PI/180,q=new R3.Quaternion().setFromEuler(new R3.Euler(jo.beta*r,jo.alpha*r,-jo.gamma*r,'YXZ'));q.multiply(new R3.Quaternion(-Math.SQRT1_2,0,0,Math.SQRT1_2));let o=(screen.orientation?.angle??window.orientation??0)*r;q.multiply(new R3.Quaternion().setFromAxisAngle(new R3.Vector3(0,0,1),-o));
let f=new R3.Vector3(0,0,-1).applyQuaternion(q),y=Math.atan2(f.x,-f.z);if(jy==null)jy=y;let b=new R3.Quaternion().setFromAxisAngle(new R3.Vector3(0,1,0),jy);kam.quaternion.slerp(b.multiply(q),.35)}
function atla(){icinde=false;if(izgara)izgara.visible=false;kodAcik=false;kod=[];kosuyor=-1;arayuz()}
return {baslat,atla,yolculuk,kare,komut,arayuz,hazirla,gizle,bas,oyna,birak,iceri,dondur,kodDegis,kodSil,kodBaslat,bastan,kamKare,kamBas,kamAc,kamModu,jiroAc,jiroIzin,patlat,get ok(){return ok},get acik(){return acik},get s(){return s},get kod(){return kod},get kodAcik(){return kodAcik},get gorev(){return gorev},get kur(){return kur},get jiroVar(){return !!jiro},get bilgi(){return {seviye,oran:bo,cagri:ren&&ren.info.render.calls,ucgen:ren&&ren.info.render.triangles,golge:golgeAcik,yavas,yildiz:yildizSayi}},get ic(){return icinde},yolBul,ulasim,get yerler(){return yer[kur]},get tani(){return {ren,sahne,kam,rob,grup}}}
})();
