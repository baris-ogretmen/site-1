/* ===== SAHNE — three.js r128: taş meydan, canlılar, dünya, uyuyan dev ===== */
const S3=(function(){
  const T=THREE,cv=document.getElementById('sahne'),V=(x,y,z)=>new T.Vector3(x,y,z);
  let rend;try{rend=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});}catch(e){return null;}
  rend.outputEncoding=T.sRGBEncoding;rend.toneMapping=T.ACESFilmicToneMapping;rend.toneMappingExposure=1.25;rend.shadowMap.enabled=true;rend.shadowMap.type=T.PCFSoftShadowMap;
  const sahne=new T.Scene(),kam=new T.PerspectiveCamera(30,1,.5,160);
  const gok=new T.HemisphereLight(0xffffff,0x8a7a60,.62),gunes=new T.DirectionalLight(0xfff0d8,1.35);gunes.castShadow=true;gunes.shadow.mapSize.set(2048,2048);gunes.shadow.bias=-.0006;gunes.shadow.normalBias=.03;gunes.shadow.radius=3;
  sahne.add(gok,gunes,gunes.target);
  const azalt=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* --- yumuşak geçişler --- */
  const E={ob:k=>{const m=k-1;return 1+2.70158*m*m*m+1.70158*m*m;},oc:k=>1-Math.pow(1-k,3),io:k=>-(Math.cos(Math.PI*k)-1)/2,l:k=>k};
  let gec=[];function tw(s,f,e,b,o){const g={t:-(b||0),s,f,e:e||E.oc,o,i:0};gec.push(g);return g;}
  function twDur(g){const i=gec.indexOf(g);if(i>=0)gec.splice(i,1);}
  /* --- dokular --- */
  function doku(n,ciz,tek){const c=document.createElement('canvas');c.width=c.height=n;ciz(c.getContext('2d'),n);const t=new T.CanvasTexture(c);if(!tek)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=Math.min(8,rend.capabilities.getMaxAnisotropy());return t;}
  const rs=M.rng(77);
  function benek(k,n){return(x,N)=>{x.fillStyle='rgb(236,236,236)';x.fillRect(0,0,N,N);for(let i=0;i<k;i++){const r=1+rs()*rs()*N*n,a=rs()*.10,p=rs()*N,q=rs()*N;x.fillStyle=rs()<.5?`rgba(255,255,255,${a})`:`rgba(60,50,45,${a})`;for(const dx of[-N,0,N])for(const dy of[-N,0,N]){x.beginPath();x.ellipse(p+dx,q+dy,r,r*(.5+rs()*.01+.3),i,0,7);x.fill();}}
      for(let i=0;i<1500;i++){x.fillStyle=`rgba(40,35,30,${rs()*.20})`;x.fillRect(rs()*N,rs()*N,1.4,1.4);x.fillStyle=`rgba(255,255,255,${rs()*.25})`;x.fillRect(rs()*N,rs()*N,1.2,1.2);}};}
  const tasD=doku(512,benek(420,.10)),kilD=doku(256,benek(110,.10)),cimD=doku(512,(x,N)=>{x.fillStyle='#e8e8e8';x.fillRect(0,0,N,N);for(let i=0;i<9000;i++){const a=rs()*N,b=rs()*N,g=150+rs()*105|0;x.strokeStyle=`rgba(${g},${g},${g*.9|0},.5)`;x.lineWidth=1;x.beginPath();x.moveTo(a,b);x.lineTo(a+rs()*5-2.5,b-3-rs()*7);x.stroke();}});
  tasD.repeat.set(.27,.27);kilD.repeat.set(.4,.4);cimD.repeat.set(9,9);[tasD,kilD,cimD].forEach(t=>t.encoding=T.sRGBEncoding);
  /* --- hücrelerden yuvarlak köşeli çevre çizgisi --- */
  function kontur(cells,ic,r){const s=new Set(cells.map(p=>p.join())),v=(x,y)=>s.has(x+','+y),ol=new Map();const ek=(a,b,c,d)=>{const k=a+','+b;if(!ol.has(k))ol.set(k,[]);ol.get(k).push([a,b,c,d]);};
    for(const[x,y]of cells){if(!v(x,y-1))ek(x,y,x+1,y);if(!v(x+1,y))ek(x+1,y,x+1,y+1);if(!v(x,y+1))ek(x+1,y+1,x,y+1);if(!v(x-1,y))ek(x,y+1,x,y);}
    const son=[];while(ol.size){let k=ol.keys().next().value,e=ol.get(k)[0];const l=[];const bas=e;do{const a=ol.get(e[0]+','+e[1]);a.splice(a.indexOf(e),1);if(!a.length)ol.delete(e[0]+','+e[1]);l.push(e);const n=ol.get(e[2]+','+e[3]);if(!n)break;const dx=e[2]-e[0],dy=e[3]-e[1];e=n.find(q=>q[2]-q[0]===-dy&&q[3]-q[1]===dx)||n[0];}while(!(l[l.length-1][2]===bas[0]&&l[l.length-1][3]===bas[1]));
      const p=[];for(let i=0;i<l.length;i++){const a=l[(i+l.length-1)%l.length],b=l[i],d1=[a[2]-a[0],a[3]-a[1]],d2=[b[2]-b[0],b[3]-b[1]];if(d1[0]===d2[0]&&d1[1]===d2[1])continue;p.push({x:b[0]+ic*(-d1[1]-d2[1]),y:b[1]+ic*(d1[0]+d2[0]),d1,d2});}
      let A=0;p.forEach((a,i)=>{const b=p[(i+1)%p.length];A+=a.x*b.y-b.x*a.y;});son.push({p,A});}
    son.sort((a,b)=>b.A-a.A);const yol=(o,h)=>{o.p.forEach((q,i)=>{const a=[q.x-q.d1[0]*r,-(q.y-q.d1[1]*r)],b=[q.x+q.d2[0]*r,-(q.y+q.d2[1]*r)];if(!i)h.moveTo(a[0],a[1]);else h.lineTo(a[0],a[1]);h.quadraticCurveTo(q.x,-q.y,b[0],b[1]);});h.closePath();return h;};
    const S=yol(son[0],new T.Shape());for(const o of son.slice(1))if(o.A<0)S.holes.push(yol(o,new T.Path()));return S;}
  function kabart(sh,h,bv,sg){const g=new T.ExtrudeGeometry(sh,{depth:h,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:sg||3,curveSegments:5});g.rotateX(-Math.PI/2);return g;}
  function kutu(w,h,d,r,bv){return kabart(kutuS(w,d,r),h,bv,4);}
  function kutuS(w,d,r){const s=new T.Shape(),a=w/2,b=d/2;s.moveTo(-a+r,-b);s.lineTo(a-r,-b);s.quadraticCurveTo(a,-b,a,-b+r);s.lineTo(a,b-r);s.quadraticCurveTo(a,b,a-r,b);s.lineTo(-a+r,b);s.quadraticCurveTo(-a,b,-a,b-r);s.lineTo(-a,-b+r);s.quadraticCurveTo(-a,-b,-a+r,-b);return s;}
  const lin=c=>new T.Color(c).convertSRGBToLinear();
  const mal=(c,o)=>{const p=Object.assign({roughness:.8},o||{},{color:lin(c)});if(p.emissive!==undefined)p.emissive=lin(p.emissive);return new T.MeshStandardMaterial(p);};
  const golge=(m,a,b)=>{m.castShadow=a!==false;m.receiveShadow=b!==false;return m;};
  const KURE=new T.SphereGeometry(1,28,20),KAPAK=new T.SphereGeometry(1,28,12,0,Math.PI*2,0,Math.PI/2),SIL=new T.CylinderGeometry(1,1,1,18);
  const beyaz=mal(0xffffff,{roughness:.22}),siyah=mal(0x17131c,{roughness:.15}),parlak=new T.MeshBasicMaterial({color:0xffffff}),ayakM=mal(0x3a2c33,{roughness:.6});
  /* --- göz: kapak gerçekten kapanır, bebek gerçekten bakar --- */
  function Goz(r,renkM){const g=new T.Group(),b=golge(new T.Mesh(KURE,beyaz),true,false);b.scale.set(r,r*.8,r);const p=new T.Group(),s=new T.Mesh(KURE,siyah);s.scale.set(r*.56,r*.3,r*.56);s.position.y=r*.62;const i=new T.Mesh(KURE,parlak);i.scale.setScalar(r*.15);i.position.set(r*.18,r*.92,-r*.2);p.add(s,i);
    const k=new T.Mesh(KAPAK,renkM);k.scale.set(r*1.09,r*.98,r*1.09);g.add(b,p,k);g.ac=v=>{k.rotation.x=-.35-v*1.75;k.visible=v<.97;p.visible=v>.12;};
    g.bak=(x,z)=>{p.rotation.set(z*.55,0,-x*.55);};g.ac(0);return g;}
  /* ---------- CANLI ---------- */
  class Can{
    constructor(cells,renk,o){o=o||{};this.cells=cells;this.renk=renk;this.alan=cells.length;this.g=new T.Group();const ys=cells.map(p=>p[1]),xs=cells.map(p=>p[0]),ust=Math.min(...ys),alt=Math.max(...ys);
      const ox=(Math.min(...xs)+Math.max(...xs)+1)/2,oz=alt+1;this.ox=ox;this.oz=oz;this.boy=alt-ust+1;this.en=Math.max(...xs)-Math.min(...xs)+1;
      this.m=mal(renk,{map:kilD,bumpMap:kilD,bumpScale:.02,roughness:.62});const g=kabart(kontur(cells,.115,.17),.26,.075,4);g.translate(-ox,.075,-oz);this.govde=golge(new T.Mesh(g,this.m));this.ic=new T.Group();this.ic.add(this.govde);this.g.add(this.ic);
      const kosu=y=>{const a=xs.filter((x,i)=>ys[i]===y).sort((p,q)=>p-q);let en=[],s=[];for(const x of a){if(s.length&&x===s[s.length-1]+1)s.push(x);else s=[x];if(s.length>en.length)en=s.slice();}return en;};
      const k=kosu(ust),mx=(k[0]+k[k.length-1]+1)/2-ox,ay=k.length>1?Math.min(k.length-.62,1.25)/2:.215,r=k.length>1?.2:.17,Y=.41,z=ust+.42-oz;
      this.gz=[-1,1].map(s=>{const e=new Goz(r,this.m);e.position.set(mx+s*ay,Y,z);this.ic.add(e);return e;});
      this.agiz=new T.Mesh(KURE,mal(0x5a1424,{roughness:.5}));this.agiz.position.set(mx,Y,z+.33);this.agiz.scale.set(.1,.012,.03);this.ic.add(this.agiz);
      this.yanak=[-1,1].map(s=>{const y=new T.Mesh(KURE,mal(0xff7f8f,{roughness:.9,transparent:true,opacity:.55}));y.scale.set(.075,.012,.05);y.position.set(mx+s*(ay+.02),Y,z+.27);this.ic.add(y);return y;});
      const b=kosu(alt),bx=b.length>1?[b[0]+.5,b[b.length-1]+.5]:[b[0]+.3,b[0]+.7];this.bacak=bx.map(x=>{const q=new T.Group(),l=golge(new T.Mesh(SIL,this.m)),f=golge(new T.Mesh(KURE,ayakM));l.scale.set(.085,.36,.085);l.rotation.x=Math.PI/2;l.position.z=.14;f.scale.set(.15,.19,.1);f.position.set(0,.06,.36);q.add(l,f);q.position.set(x-ox,.2,-.06);q.scale.setScalar(.001);this.ic.add(q);return q;});
      const or=this.boy>1?ust+Math.floor((this.boy-1)/2+.5):ust,sx=xs.filter((x,i)=>ys[i]===or);this.kol=[[Math.min(...sx),-1],[Math.max(...sx)+1,1]].map(([x,s])=>{const q=new T.Group(),l=golge(new T.Mesh(SIL,this.m)),f=golge(new T.Mesh(KURE,this.m));l.scale.set(.06,.4,.06);l.rotation.z=Math.PI/2;l.position.x=s*.16;f.scale.setScalar(.1);f.position.x=s*.37;q.add(l,f);q.position.set(x-ox-s*.1,.2,or+.55-oz);q.scale.setScalar(.001);q.s=s;this.ic.add(q);return q;});
      this.ackl=0;this.kirp=1+Math.random()*3;this.bx=0;this.bz=0;this.ayakta=0;this.dans=0;this.sark=0;this.f=Math.random()*6;this.hx=0;this.hz=0;this.gzS(0);if(o.dik){this.gzS(1);this.ackl=1;this.kalk(0);}}
    gzS(s){this.gz.forEach(g=>g.scale.setScalar(Math.max(.001,s)));this.yanak.forEach(y=>y.visible=s>.5);this.agiz.visible=s>.5;}
    uyan(){tw(.34,k=>this.ic.scale.set(1+.10*Math.sin(k*Math.PI),1+.5*Math.sin(k*Math.PI),1+.10*Math.sin(k*Math.PI)),E.l);tw(.3,k=>this.gzS(k),E.ob,.12);tw(.32,k=>this.ackl=k,E.oc,.5);this.sark=.6;this.esne=1.1;}
    uyu(b){tw(.22,k=>this.ackl=1-k,E.oc,0,()=>{tw(.12,k=>this.gzS(1-k),E.l,0,b);});}
    kalk(s,b){const bas=this.ayakta;const f=k=>{this.ayakta=bas+(1-bas)*k;const a=this.ayakta;this.ic.rotation.x=a*1.32;this.bacak.concat(this.kol).forEach(q=>q.scale.setScalar(Math.max(.001,Math.min(1,a*1.3))));};if(!s)f(1);else tw(s,f,E.ob,b||0);}
    yat(s){tw(s||.4,k=>{const a=1-k;this.ayakta=a;this.ic.rotation.x=a*1.32;this.bacak.concat(this.kol).forEach(q=>q.scale.setScalar(Math.max(.001,a)));});}
    salla(){tw(.5,k=>{this.ic.rotation.z=Math.sin(k*Math.PI*5)*.05*(1-k);},E.l);}
    guncelle(t,dt,bak){const f=this.f+t;this.kirp-=dt;let a=this.ackl;if(this.kirp<0){const q=-this.kirp/.16;if(q>=1)this.kirp=1.5+Math.random()*4;else a*=Math.abs(1-2*q);}this.gz.forEach(g=>g.ac(a));
      if(bak){const w=this.g.position,dx=bak.x-(w.x+(this.g.parent?this.g.parent.position.x:0)),dz=bak.z-(w.z-this.boy+(this.g.parent?this.g.parent.position.z:0)),n=Math.max(1,Math.hypot(dx,dz)/1.2);this.hx=dx/n;this.hz=dz/n;}else{this.hx=Math.sin(f*.5)*.8;this.hz=Math.cos(f*.37)*.5;}
      this.bx+=(this.hx-this.bx)*Math.min(1,dt*7);this.bz+=(this.hz-this.bz)*Math.min(1,dt*7);this.gz.forEach(g=>g.bak(this.bx,this.bz));
      if(this.esne>0)this.esne-=dt;this.sark=Math.max(0,this.sark-dt);const ag=this.dans?.5+.5*Math.sin(f*14.6):this.esne>.1?Math.sin((1.1-this.esne)*3.1):this.sark>0?.6:0;this.agiz.scale.set(.1+.02*ag,.012,.026+.075*Math.max(0,ag));
      const D=this.dans?1:0,h=this.ayakta;let y=.33*h,z=0,ry=0;if(D&&!azalt){const s=Math.abs(Math.sin(f*7.3));y+=s*.34*(h?1:.35);z=Math.sin(f*7.3)*.1;const e=1-s;this.ic.scale.set(1+e*.05,1,1-e*.07);}else if(h){y+=Math.sin(f*2.2)*.02;}
      this.ic.position.y=y;if(h>.5)this.ic.rotation.y=z*.6;else this.ic.rotation.y=0;this.ic.rotation.z=D?z:this.ic.rotation.z*(gec.length?1:.8);
      this.kol.forEach((q,i)=>{q.rotation.y=q.s*(D?1.0+Math.sin(f*14.6+i*2)*.5:-.55+Math.sin(f*2+i)*.1);});this.bacak.forEach((q,i)=>{q.rotation.y=D?Math.sin(f*7.3+i*3.1)*.28:0;});}
    sil(){this.govde.geometry.dispose();this.m.dispose();if(this.g.parent)this.g.parent.remove(this.g);}
  }
  /* ---------- DÜNYALAR ---------- */
  const DUNYA=[
   {ust:'#8fd0f2',alt:'#e9f6ea',yer:0x8fbf5a,yerD:1,tas:[0xe3d3b4,0xd8c6a4,0xeadcc2,0xcfbd9c],derz:0x8a7658,cer:0x2a9aa3,cer2:0xf4ead2,can:[0xf0603f,0xffb52e,0x4a90e2,0x9b5de5,0x31b57b,0xf06aa7,0xef8a3c],dev:0x9fb56b,sus:'cicek',hava:'polen'},
   {ust:'#a9c6f5',alt:'#fbeedd',yer:0xa9c36b,yerD:1,tas:[0xaab7c6,0x9caabb,0xb9c4d1,0x8f9fb2],derz:0x56616f,cer:0x7a5bb5,cer2:0xf0e6fa,can:[0xffc52e,0xf2674a,0x2fb3a8,0xf07fb4,0x5b7cf0,0x8ac23f,0xff8f3c],dev:0x8f8fc4,sus:'lavanta',hava:'yaprak'},
   {ust:'#7fd6e0',alt:'#eafcf6',yer:0x3fa9b8,yerD:0,tas:[0xcfe8dc,0xbfdccf,0xdcf0e6,0xb2d3c4],derz:0x5b8a80,cer:0xf2f8f4,cer2:0x3f8fa8,can:[0xf2668f,0xff9d3c,0x7a5cf0,0xf2c62e,0x2f8fe0,0xe04f4f,0x44b56a],dev:0x5fb8a4,sus:'gol',hava:'polen'},
   {ust:'#9adcf0',alt:'#fff3cf',yer:0x7cb84a,yerD:1,tas:[0xdc9a78,0xcf8a68,0xe5a988,0xc47e5e],derz:0x7a4632,cer:0xf6e7c6,cer2:0xb5482e,can:[0x3f8df0,0xffd23e,0x2fae7a,0xfff0dc,0x8c5be0,0xf26aa0,0x46c6d8],dev:0xc98a62,sus:'meyve',hava:'yaprak'},
   {ust:'#ffd9a0',alt:'#fff6df',yer:0xe2c284,yerD:0,tas:[0xf2e6cf,0xe8d9bd,0xf8efdd,0xdfcfb0],derz:0x9a7f52,cer:0xe0693a,cer2:0xfff2d8,can:[0x2f9fd8,0xf0603f,0x7fb83a,0xa85be0,0xffb02e,0x1fae9c,0xec5f92],dev:0xe0a860,sus:'pazar',hava:'polen'},
   {ust:'#ffb98a',alt:'#ffe9cf',yer:0xc8744a,yerD:0,tas:[0xd9b8a0,0xccaa92,0xe3c6b0,0xbe9c84],derz:0x7a4a38,cer:0x2f8f86,cer2:0xf7dcc0,can:[0x1fb5a0,0xffcf3e,0x5a7ff0,0xf7f0e4,0xf0587a,0x8fcf4a,0x9a62e0],dev:0xc06f4c,sus:'mantar',hava:'toz'},
   {ust:'#a8cdf0',alt:'#f4faff',yer:0xf2f7fc,yerD:0,tas:[0xc3d6e8,0xb4cadf,0xd1e0ef,0xa7bfd6],derz:0x64809c,cer:0x3f6fae,cer2:0xffffff,can:[0xe2473f,0xffb92e,0x2f9a5a,0x8a4fd0,0xf0709a,0x2a78d8,0xf28a36],dev:0x9fc4e4,sus:'kar',hava:'kar'},
   {ust:'#131a48',alt:'#51408c',yer:0x2f4a5e,yerD:1,tas:[0x6f74a8,0x646a9c,0x7b80b4,0x595f90],derz:0x272a52,cer:0xe8b23a,cer2:0x3a3f78,can:[0xffc93c,0xff7a59,0x4fe0c0,0xff8fc7,0x7fb2ff,0xc6f06a,0xd0a0ff],dev:0x5c62a8,sus:'fener',hava:'ates',gece:1}];
  const dunya=new T.Group(),dev=new T.Group(),sabit=new T.Group();sahne.add(sabit,dev);let D=null,yer=null,susler=[],DG=null,fenerler=[];
  function ork(tip,x,z,s,ust){const g=new T.Group();const gv=(w,h,c)=>{const m=golge(new T.Mesh(SIL,mal(c)));m.scale.set(w,h,w);m.position.y=h/2;return m;};
    if(tip==='agac'||tip==='meyve'){g.add(gv(.16,1.3,0x7a5236));const c=tip==='meyve'?0x4f9a3f:0x5fa84a;[[0,1.9,0,.95],[.6,1.55,.2,.65],[-.55,1.6,-.1,.7],[.1,1.5,.55,.6]].forEach(([a,b,d,r],i)=>{const m=golge(new T.Mesh(KURE,mal(new T.Color(c).offsetHSL(0,0,(i-1.5)*.02),{map:kilD,bumpMap:kilD,bumpScale:.12})));m.position.set(a,b,d);m.scale.setScalar(r);g.add(m);});
      if(tip==='meyve')for(let i=0;i<9;i++){const m=new T.Mesh(KURE,mal(0xf0452f,{roughness:.35}));const a=i*2.4;m.position.set(Math.cos(a)*.86,1.5+(i%3)*.4,Math.sin(a)*.86);m.scale.setScalar(.12);g.add(m);}}
    else if(tip==='cam'||tip==='karcam'){g.add(gv(.14,.7,0x6b4630));for(let i=0;i<4;i++){const m=golge(new T.Mesh(new T.ConeGeometry(1-.2*i,1.05,14),mal(tip==='karcam'?(i%2?0xffffff:0x3f7f6a):0x3f8a50)));m.position.y=.95+i*.52;g.add(m);}}
    else if(tip==='selvi'){g.add(gv(.1,.5,0x6b4630));const m=golge(new T.Mesh(KURE,mal(0x4c8a4a,{map:kilD,bumpMap:kilD,bumpScale:.1})));m.scale.set(.5,1.7,.5);m.position.y=2;g.add(m);}
    else if(tip==='saksi'){const p=golge(new T.Mesh(new T.CylinderGeometry(.5,.36,.62,20),mal(ust||0xd97b52)));p.position.y=.31;g.add(p);for(let i=0;i<16;i++){const a=i*2.4,r=.09+.12*Math.sqrt(i),h=.72+.22*Math.cos(i),m=new T.Mesh(KURE,mal([0xff5f7e,0xffc93c,0xffffff,0x9b6bff][i%4]));m.scale.set(.12,.08,.12);m.position.set(Math.cos(a)*r,h,Math.sin(a)*r);m.castShadow=true;g.add(m);}const y=new T.Mesh(KURE,mal(0x4d9a3c));y.scale.set(.5,.28,.5);y.position.y=.66;g.add(y);}
    else if(tip==='fener'){g.add(gv(.07,2.1,0x2e2b45));const m=new T.Mesh(KURE,mal(0xffd88a,{emissive:0xffb84a,emissiveIntensity:1.5}));m.scale.set(.32,.4,.32);m.position.y=2.3;g.add(m);const l=new T.PointLight(0xffb766,1.1,8,2);l.position.y=2.3;g.add(l);fenerler.push(l);}
    else if(tip==='mantar'){const m=gv(.26,1.1,0xf5e8d2);g.add(m);const k=golge(new T.Mesh(KAPAK,mal(0xd8433a,{roughness:.45})));k.scale.set(1,.8,1);k.position.y=.95;g.add(k);for(let i=0;i<7;i++){const a=i*2.4,r=.25+.09*i,n=new T.Mesh(KURE,beyaz);n.scale.set(.11,.05,.11);n.position.set(Math.cos(a)*r,.95+.8*Math.sqrt(Math.max(0,1-r*r)),Math.sin(a)*r);g.add(n);}}
    else if(tip==='kaya'){const m=golge(new T.Mesh(new T.IcosahedronGeometry(.8,1),mal(ust||0xa9a093,{map:tasD,flatShading:true})));m.scale.set(1.1,.75,.9);m.position.y=.35;g.add(m);}
    else if(tip==='nilufer'){const m=golge(new T.Mesh(new T.CylinderGeometry(.75,.75,.05,26,1,false,.4,5.7),mal(0x4fae5a)));m.position.y=.05;g.add(m);for(let i=0;i<8;i++){const p=new T.Mesh(KURE,mal(0xff9fc6,{roughness:.5}));p.scale.set(.09,.2,.09);const a=i*.785;p.position.set(Math.cos(a)*.17,.2,Math.sin(a)*.17);p.rotation.set(Math.sin(a)*.6,0,-Math.cos(a)*.6);g.add(p);}}
    else if(tip==='lavanta'){for(let i=0;i<13;i++){const a=i*2.4,r=.12*Math.sqrt(i),b=new T.Mesh(SIL,mal(0x6b9a4f));b.scale.set(.02,.6,.02);b.position.set(Math.cos(a)*r,.3,Math.sin(a)*r);const c=new T.Mesh(KURE,mal(0x8d62d8));c.scale.set(.07,.2,.07);c.position.set(Math.cos(a)*r,.7,Math.sin(a)*r);c.castShadow=true;g.add(b,c);}}
    else if(tip==='degirmen'){const b=golge(new T.Mesh(new T.CylinderGeometry(.85,1.3,3.4,20),mal(0xf5efe4,{map:kilD})));b.position.y=1.7;g.add(b);const k=golge(new T.Mesh(new T.ConeGeometry(1.1,1.1,20),mal(0xc04f3a)));k.position.y=3.9;g.add(k);const p=new T.Group();for(let i=0;i<4;i++){const q=new T.Group(),m=golge(new T.Mesh(new T.BoxGeometry(.5,1.9,.05),mal(0xfffaf0)));m.position.y=1.2;q.add(m);q.rotation.z=i*Math.PI/2;p.add(q);}p.position.set(0,3.1,1.25);g.add(p);g.don=p;}
    else if(tip==='tezgah'){const b=golge(new T.Mesh(new T.BoxGeometry(2,.8,1),mal(0xa9713f,{map:kilD})));b.position.y=.4;g.add(b);[[-.9,-.4],[.9,-.4],[-.9,.4],[.9,.4]].forEach(([a,c])=>{const m=golge(new T.Mesh(SIL,mal(0x8a5a30)));m.scale.set(.05,2.1,.05);m.position.set(a,1.05,c);g.add(m);});for(let i=0;i<6;i++){const m=golge(new T.Mesh(new T.BoxGeometry(.37,.06,1.4),mal(i%2?0xffffff:0xe0523a)));m.position.set(-.93+i*.37,2.12,0);m.rotation.x=.18;g.add(m);}for(let i=0;i<14;i++){const m=new T.Mesh(KURE,mal([0xf0862e,0xe23f3a,0x7fb83a,0xf2c62e][i%4],{roughness:.4}));m.scale.setScalar(.15);m.position.set(-.8+(i%7)*.27,.92,i<7?.2:-.15);m.castShadow=true;g.add(m);}}
    else if(tip==='kardanadam'){[[.55,.5],[.4,1.25],[.28,1.8]].forEach(([r,y])=>{const m=golge(new T.Mesh(KURE,mal(0xffffff,{map:kilD})));m.scale.setScalar(r);m.position.y=y;g.add(m);});const b=new T.Mesh(new T.ConeGeometry(.06,.34,10),mal(0xf07a2a));b.rotation.x=Math.PI/2;b.position.set(0,1.8,.4);g.add(b);[-.1,.1].forEach(x=>{const e=new T.Mesh(KURE,siyah);e.scale.setScalar(.04);e.position.set(x,1.9,.25);g.add(e);});}
    g.position.set(x,0,z);g.scale.setScalar(s||1);g.rotation.y=(x*7+z*3)%.8;g.sus=1;g.f=x+z;return g;}
  const SUS={cicek:[['selvi',-1.6,-1.2,1.1],['agac',1.5,-1.6,1.25],['saksi',-1.15,.1,1.05],['saksi',1.15,.25,1.05],['agac',-2.6,-.4,1.2],['selvi',2.6,-.5,1.2],['selvi',.0,-1.9,1],['kaya',-1.5,.8,.6]],
    lavanta:[['degirmen',1.25,-1.75,1],['selvi',-1.5,-1.5,1.1],['lavanta',-1.2,-.3,1.2],['lavanta',-1.25,.2,1.2],['lavanta',1.2,.1,1.2],['lavanta',1.25,.55,1.2],['lavanta',-.4,-1.35,1.2],['agac',-2.5,-.7,1.1]],
    gol:[['nilufer',-1.35,-.6,1.2],['nilufer',1.35,-.2,1.3],['nilufer',-1.5,.45,1],['nilufer',.5,-1.6,1.4],['nilufer',1.6,.7,1],['kaya',-1.0,-1.6,1.1],['nilufer',-.3,-1.45,1],['selvi',2.3,-1.9,1.3],['agac',-2.3,-1.9,1.3]],
    meyve:[['meyve',-1.55,-1.2,1.25],['meyve',1.55,-1.3,1.3],['meyve',0,-2,1.2],['saksi',-1.15,.3,1],['saksi',1.15,.3,1],['meyve',2.6,-.2,1.2],['meyve',-2.6,-.1,1.2]],
    pazar:[['tezgah',-.75,-1.6,1.15],['tezgah',.95,-1.65,1.15],['saksi',-1.2,-.4,1],['saksi',1.2,-.4,1],['selvi',-2.2,-1.2,1.2],['selvi',2.2,-1.2,1.2],['kaya',1.4,.6,.6]],
    mantar:[['mantar',-1.35,-1.1,1.5],['mantar',1.45,-.8,1.2],['mantar',1.0,-1.8,1.9],['kaya',-1.25,.1,1],['kaya',1.25,.4,.8],['mantar',-2.3,-.3,2],['kaya',-.4,-1.7,1.3]],
    kar:[['karcam',-1.5,-1.3,1.2],['karcam',1.5,-1.4,1.3],['kardanadam',1.2,.1,1],['karcam',0,-2,1.4],['karcam',-2.4,-.3,1.3],['karcam',2.5,-.4,1.2],['kaya',-1.2,.35,.8]],
    fener:[['fener',-1.12,-1.08,1.2],['fener',1.12,-1.08,1.2],['cam',-2,-1.4,1.3],['cam',2,-1.5,1.4],['fener',-1.15,.4,1.05],['fener',1.15,.4,1.05],['cam',.2,-2.2,1.4]]};
  function bosalt(g){g.traverse(o=>{if(o.isMesh&&o.geometry&&![KURE,KAPAK,SIL].includes(o.geometry))o.geometry.dispose();if(o.isMesh&&o.material&&![beyaz,siyah,parlak,ayakM].includes(o.material))o.material.dispose();});while(g.children.length)g.remove(g.children[0]);}
  /* meydan w×h (toplam alan) için dünyayı kurar */
  function kurDunya(no,w,h){D=DUNYA[no%8];DG=null;susler=[];fenerler=[];bosalt(sabit);bosalt(dev);dev.position.y=0;const R=Math.max(w,h)/2;
    if(sahne.background&&sahne.background.dispose)sahne.background.dispose();
    sahne.background=doku(256,(x,N)=>{const g=x.createLinearGradient(0,0,0,N);g.addColorStop(0,D.ust);g.addColorStop(1,D.alt);x.fillStyle=g;x.fillRect(0,0,N,N);if(D.gece)for(let i=0;i<70;i++){x.fillStyle=`rgba(255,255,255,${.3+rs()*.6})`;const r=rs()*.7;x.fillRect(rs()*N,rs()*N*.8,r+.4,r+.4);}},1);sahne.background.encoding=T.sRGBEncoding;
    sahne.fog=new T.Fog(lin(D.alt).getHex(),46,120);gok.intensity=D.gece?.46:.62;gok.color.set(D.gece?0xa9b0ff:0xffffff);gok.groundColor.set(D.gece?0x2a2550:0x9a8a70);gunes.intensity=D.gece?.55:1.35;gunes.color.set(D.gece?0xbfc8ff:0xfff0d8);
    yer=new T.Mesh(new T.CircleGeometry(90,48),mal(D.yer,D.yerD?{map:cimD,roughness:.95}:no===2?{roughness:.16,metalness:.1}:{map:tasD,roughness:.95}));yer.rotation.x=-Math.PI/2;yer.position.y=-.16;yer.receiveShadow=true;sabit.add(yer);
    /* sahanlık = devin başının tepesi */
    const tepe=golge(new T.Mesh(kutu(w+2.3,.16,h+2.3,.9,.12),mal(D.dev,{map:tasD,bumpMap:tasD,bumpScale:.03})),false);tepe.position.y=-.36;dev.add(tepe);
    const cer=golge(new T.Mesh(kutu(w+1.1,.14,h+1.1,.42,.06),mal(D.cer,{map:tasD,roughness:.5})));cer.position.y=-.16;dev.add(cer);
    /* çini kenar */
    const ck=new T.BoxGeometry(.3,.05,.3),cm=mal(D.cer2,{roughness:.4}),ad=[];for(let x=-w/2;x<=w/2+.01;x+=1){ad.push([x,-h/2-.32],[x,h/2+.32]);}for(let z=-h/2+.5;z<h/2;z+=1)ad.push([-w/2-.32,z],[w/2+.32,z]);const im=new T.InstancedMesh(ck,cm,ad.length),q=new T.Object3D();ad.forEach(([x,z],i)=>{q.position.set(x,.055,z);q.rotation.y=Math.PI/4;q.updateMatrix();im.setMatrixAt(i,q.matrix);});im.receiveShadow=true;dev.add(im);
    for(const[t,a,b,s]of SUS[D.sus]){const o=ork(t,a*(w/2+1.9)+Math.sign(a)*.3,b*(h/2+1.9),s);sabit.add(o);susler.push(o);}
    /* yerde küçük çiçekler / taşlar */
    if(no!==2){const n=90,g=new T.SphereGeometry(.09,7,5),m=new T.InstancedMesh(g,mal(0xffffff),n),c=new T.Color(),pal=D.sus==='kar'?[0xffffff,0xdcebf8]:D.gece?[0x7fd8ff,0xffd98a]:D.yerD?[0xffffff,0xffd34a,0xff8fb0]:[0xd9b27a,0xb98a60];for(let i=0;i<n;i++){let x,z;do{x=(rs()-.5)*(w+16);z=(rs()-.6)*(h+16);}while(Math.abs(x)<w/2+1.6&&Math.abs(z)<h/2+1.6);q.position.set(x,-.1,z);q.rotation.set(0,0,0);q.scale.setScalar(.6+rs());q.updateMatrix();m.setMatrixAt(i,q.matrix);m.setColorAt(i,c.copy(lin(pal[i%pal.length])));}q.scale.setScalar(1);sabit.add(m);}
    const L=R+4.5;gunes.position.set(-6.5,13,-3.5);gunes.target.position.set(0,0,0);Object.assign(gunes.shadow.camera,{left:-L*1.5,right:L*1.5,top:L*1.5,bottom:-L*1.5,near:1,far:44});gunes.shadow.camera.updateProjectionMatrix();if(gunes.shadow.map){gunes.shadow.map.dispose();gunes.shadow.map=null;}havaKur();}
  /* ---------- UYUYAN DEV: meydan onun başının üstü ---------- */
  function devKur(w,h){if(DG)return DG;const W=w+2.6,Dp=h+2.6,H=8,g=new T.Group(),m=mal(D.dev,{map:tasD,bumpMap:tasD,bumpScale:.12}),kf=golge(new T.Mesh(kutu(W-.6,H,Dp-.6,1.2,.5),m));kf.position.y=-H-.9;g.add(kf);
    const on=Dp/2+.18,k=W/8;const goz=[-1,1].map(s=>{const e=new Goz(1.05*k,m);e.rotation.x=Math.PI/2;e.position.set(s*1.75*k,-3.1,on);g.add(e);return e;});
    const burun=golge(new T.Mesh(KURE,m));burun.scale.set(.75*k,.6*k,.7*k);burun.position.set(0,-4.6,on+.2);const agiz=new T.Mesh(KURE,mal(0x4a1822));agiz.scale.set(1.15*k,.01,.25);agiz.position.set(0,-6.1,on);const gul=new T.Mesh(new T.TorusGeometry(1.35*k,.13*k,10,30,Math.PI*.72),mal(0x4a1822));gul.rotation.z=Math.PI*1.14;gul.position.set(0,-5.1*1,on+.12);g.add(gul);const ynk=[-1,1].map(s=>{const y=new T.Mesh(KURE,mal(0xff8a8a,{transparent:true,opacity:.5}));y.scale.set(.6*k,.36*k,.12);y.position.set(s*2.5*k,-5,on+.02);return y;});
    const kas=[-1,1].map(s=>{const y=golge(new T.Mesh(KURE,mal(D.yerD?D.yer:new T.Color(D.dev).offsetHSL(0,0,-.16),{map:cimD})));y.scale.set(.95*k,.26*k,.35);y.position.set(s*1.75*k,-1.55,on+.15);y.rotation.z=-s*.12;return y;});g.add(burun,agiz,...ynk,...kas);
    const kol=[-1,1].map(s=>{const a=new T.Group(),u=golge(new T.Mesh(SIL,m)),e=golge(new T.Mesh(KURE,m));u.scale.set(.8,12,.8);u.position.y=-1.3;e.scale.set(1.25,1.35,1.05);e.position.y=5.1;a.add(u,e);for(let i=0;i<4;i++){const p=golge(new T.Mesh(KURE,m));p.scale.set(.32,.62,.34);p.position.set(-.78+i*.52,6.25-Math.abs(i-1.5)*.13,0);a.add(p);}a.position.set(s*(W/2+1.9),-13,.4);a.s=s;g.add(a);return a;});
    dev.add(g);DG={g,goz,agiz,gul,kol,kas,ac:0,H,W,Dp,uyanik:0};goz.forEach(e=>e.ac(0));return DG;}
  let sarsT=0,sarsM=0;function sars(s,m){if(azalt)return;sarsT=s;sarsM=m;}
  /* ---------- MEYDAN ---------- */
  const RAK={};function rakam(n,nokta,koyu){const k=n+(nokta?'n':'')+(koyu?'k':'');if(RAK[k])return RAK[k];return RAK[k]=new T.MeshBasicMaterial({transparent:true,depthWrite:false,toneMapped:false,map:doku(192,(x,N)=>{x.clearRect(0,0,N,N);x.fillStyle=koyu?'#ffffff':'#3c2f23';if(nokta){const s=n<=1?[[.5,.5]]:n===2?[[.3,.5],[.7,.5]]:n===3?[[.2,.5],[.5,.5],[.8,.5]]:n===4?[[.3,.3],[.7,.3],[.3,.7],[.7,.7]]:Array.from({length:n},(_,i)=>[.2+.3*(i%3),.32+.36*Math.floor(i/3)]);s.forEach(([a,b])=>{x.beginPath();x.arc(a*N,b*N,N*.105,0,7);x.fill();});}else{x.font='800 150px Nunito,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(n,N/2,N*.55);}},1)});}
  const duz=new T.PlaneGeometry(1,1);duz.rotateX(-Math.PI/2);
  class Meydan{
    constructor(L,ox,oz){this.L=L;this.b=M.bilgi(L);this.g=new T.Group();this.g.position.set(ox||0,0,oz||0);dev.add(this.g);this.canlar=[];this.imlec=null;
      const tb=new T.Mesh(kabart(kutuS(L.w+.12,L.h+.12,.12),.02,.01),mal(D.derz,{map:kilD}));tb.position.y=.03;tb.receiveShadow=true;this.g.add(tb);
      this.tas=this.b.h.map((c,i)=>{const g=kabart(kontur(c,.075,.075),.13,.045,3);g.translate(-L.w/2,.09,-L.h/2);const uv=g.attributes.uv,a=rs()*4,b=rs()*4;for(let k=0;k<uv.count;k++)uv.setXY(k,uv.getX(k)+a,uv.getY(k)+b);const r=new T.Color(D.tas[Math.floor(rs()*4)]).offsetHSL(0,0,(rs()-.5)*.035),ln=lin(r),m=golge(new T.Mesh(g,mal(r,{map:tasD,bumpMap:tasD,bumpScale:.028,roughness:.82})));
        const o={m,r:ln,h:0,y:0,k:0,hedef:0,isik:0,renk:lin(D.can[0]),c};
        if(L.s){const n=L.s[i],nk=L.nokta,p=new T.Mesh(duz,rakam(n,nk,D.gece));const mx=c.reduce((q,z)=>q+z[0]+.5,0)/c.length-L.w/2,mz=c.reduce((q,z)=>q+z[1]+.5,0)/c.length-L.h/2;const xs=c.map(z=>z[0]),en=Math.max(...xs)-Math.min(...xs)+1,by=c.length/en;const sc=nk?Math.min(1.5,Math.max(en,by)*.62+.2):.74;p.scale.set(sc,1,sc);if(nk&&by>en)p.rotation.y=Math.PI/2;p.position.set(mx,.268,mz);m.add(p);}
        this.g.add(m);return o;});}
    hucreW(x,y){return V(x+.5-this.L.w/2+this.g.position.x,.25,y+.5-this.L.h/2+this.g.position.z);}
    sec(m,renk){this.tas.forEach((t,i)=>{const s=m>>>i&1;if(s&&!t.hedef)t.renk.copy(lin(renk));t.hedef=s?1:0;});}
    isik(m,s){this.tas.forEach((t,i)=>{if(m>>>i&1)t.isik=s;});}
    titre(m){tw(.4,k=>this.tas.forEach((t,i)=>{if(m>>>i&1)t.m.position.x=Math.sin(k*Math.PI*6)*.05*(1-k);}),E.l);}
    uyandir(m,renk){const c=M.hucre(this.L,m),a=new Can(c,renk);a.g.position.set(a.ox-this.L.w/2,.06,a.oz-this.L.h/2);a.m0=m;this.g.add(a.g);this.canlar.push(a);this.tas.forEach((t,i)=>{if(m>>>i&1){t.m.visible=false;t.hedef=0;t.k=0;t.h=0;t.isik=0;}});a.uyan();const p=this.hucreW(a.ox-.5,a.oz-a.boy/2-.5);parcacik(p,26,renk);return a;}
    uyut(a,b){const i=this.canlar.indexOf(a);if(i<0)return;this.canlar.splice(i,1);a.uyu(()=>{a.sil();this.tas.forEach((t,j)=>{if(a.m0>>>j&1&&!this.canlar.some(c=>c.m0>>>j&1)){t.m.visible=true;t.k=.8;}});if(b)b();});}
    don(t,dt){for(const s of this.tas){if(!s.m.visible)continue;s.k+=((s.hedef?1:0)-s.k)*Math.min(1,dt*14);s.isik=Math.max(0,s.isik-dt);const p=s.isik>0?.5+.5*Math.sin(s.isik*6.2):0;s.m.position.y=s.k*.10+p*.04;s.m.material.color.copy(s.r).lerp(s.renk,Math.min(1,s.k*.94));if(p>0)s.m.material.emissive.setRGB(p*.75,p*.5,p*.06);else s.m.material.emissive.setRGB(0,0,0);}}
    sil(){this.canlar.forEach(c=>c.sil());bosalt(this.g);dev.remove(this.g);}
  }
  /* ---------- parçacık + hava ---------- */
  const PN=260,pp=new Float32Array(PN*3),pc=new Float32Array(PN*3),pv=[];for(let i=0;i<PN;i++){pv.push({o:0,x:0,y:0,z:0});pp[i*3+1]=-99;}
  const nokD=doku(64,(x,N)=>{const g=x.createRadialGradient(32,32,2,32,32,31);g.addColorStop(0,'#fff');g.addColorStop(.6,'rgba(255,255,255,.95)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,N,N);},1);
  const pg=new T.BufferGeometry();pg.setAttribute('position',new T.BufferAttribute(pp,3));pg.setAttribute('color',new T.BufferAttribute(pc,3));const pm=new T.Points(pg,new T.PointsMaterial({size:.2,map:nokD,transparent:true,vertexColors:true,depthWrite:false}));pm.frustumCulled=false;sahne.add(pm);let pi=0;const tc=new T.Color();
  function parcacik(p,n,renk,guc){if(azalt)n=n/2|0;for(let k=0;k<n;k++){const i=pi++%PN,v=pv[i],a=Math.random()*6.28,g=(guc||1)*(1+Math.random()*2);v.o=.55+Math.random()*.5;v.x=Math.cos(a)*g;v.z=Math.sin(a)*g;v.y=(guc||1)*(2+Math.random()*2.6);pp[i*3]=p.x+Math.cos(a)*.3;pp[i*3+1]=p.y+.1;pp[i*3+2]=p.z+Math.sin(a)*.3;tc.copy(lin(Array.isArray(renk)?renk[k%renk.length]:k%3?renk:0xfff3d0));pc[i*3]=tc.r;pc[i*3+1]=tc.g;pc[i*3+2]=tc.b;}pg.attributes.color.needsUpdate=true;}
  let hava=null,HN=70;function havaKur(){if(hava){sahne.remove(hava);hava.geometry.dispose();hava.material.dispose();}const p=new Float32Array(HN*3);for(let i=0;i<HN;i++){p[i*3]=(rs()-.5)*22;p[i*3+1]=rs()*7;p[i*3+2]=(rs()-.5)*20;}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const t=D.hava;
    hava=new T.Points(g,new T.PointsMaterial({size:t==='kar'?.16:t==='ates'?.17:t==='yaprak'?.15:.08,map:nokD,transparent:true,opacity:t==='polen'||t==='toz'?.55:.9,depthWrite:false,color:lin(t==='kar'?0xffffff:t==='ates'?0xffe27a:t==='yaprak'?0xffb3c7:0xfff2c0)}));hava.frustumCulled=false;sahne.add(hava);}
  /* ---------- kamera: meydanı verilen ekran bölgesine oturtur ---------- */
  const K={p:V(0,14,9),h:V(0,0,0),sx:0,sy:0},KH={p:V(0,14,9),h:V(0,0,0),sx:0,sy:0};let W=1,H=1,bolge=null,olcu=[6,6],serbest=false;
  function sigdir(egim,yuk){if(!bolge)return;const[x0,y0,x1,y1]=bolge,a=egim||.98,yon=V(0,Math.sin(a),Math.cos(a)),k=new T.PerspectiveCamera(30,W/H,.5,160),w=olcu[0]/2+.62,h=olcu[1]/2+.62;const no=[];for(const x of[-w,w])for(const z of[-h,h])no.push(V(x,.1,z));no.push(V(-w,.9,-h),V(w,.9,-h));if(yuk)no.push(V(-w,yuk,h*.2),V(w,yuk,h*.2));
    const olc=d=>{k.position.copy(yon).multiplyScalar(d);k.lookAt(0,0,0);k.updateMatrixWorld();let a=9,b=-9,c=9,e=-9;for(const p of no){const q=p.clone().project(k);a=Math.min(a,q.x);b=Math.max(b,q.x);c=Math.min(c,q.y);e=Math.max(e,q.y);}return[a,b,c,e];};
    const gw=(x1-x0)/W*2,gh=(y1-y0)/H*2;let lo=4,hi=110;for(let i=0;i<26;i++){const d=(lo+hi)/2,[a,b,c,e]=olc(d);if(b-a>gw||e-c>gh)lo=d;else hi=d;}const[ax,bx,cy,ey]=olc(hi);KH.p.copy(k.position);KH.h.set(0,0,0);KH.sx=((x0+x1)/W-1)-(ax+bx)/2;KH.sy=(1-(y0+y1)/H)-(cy+ey)/2;}
  function uygulaKam(){kam.position.copy(K.p);kam.lookAt(K.h);kam.updateProjectionMatrix();kam.projectionMatrix.elements[8]-=K.sx;kam.projectionMatrix.elements[9]-=K.sy;kam.projectionMatrixInverse.copy(kam.projectionMatrix).invert();kam.updateMatrixWorld();}
  function hemen(){K.p.copy(KH.p);K.h.copy(KH.h);K.sx=KH.sx;K.sy=KH.sy;}
  let oran=Math.min(devicePixelRatio||1,2);
  function boyut(){W=innerWidth;H=innerHeight;rend.setPixelRatio(oran);rend.setSize(W,H,false);kam.aspect=W/H;}
  const isin=new T.Raycaster(),duzlem=new T.Plane(V(0,1,0),-.24),n2=new T.Vector2();
  function yerNok(x,y){n2.set(x/W*2-1,1-y/H*2);isin.setFromCamera(n2,kam);const p=V();duzlem.constant=-.24-dev.position.y;return isin.ray.intersectPlane(duzlem,p)?p:null;}
  function susBul(x,y){n2.set(x/W*2-1,1-y/H*2);isin.setFromCamera(n2,kam);const i=isin.intersectObjects(susler,true)[0];if(!i)return null;let o=i.object;while(o&&!o.sus)o=o.parent;return o;}
  function devMi(x,y){if(!DG||!DG.uyanik)return false;n2.set(x/W*2-1,1-y/H*2);isin.setFromCamera(n2,kam);return isin.intersectObject(DG.g,true).length>0;}
  const ekran=v=>{const p=v.clone().project(kam);return[(p.x+1)/2*W,(1-p.y)/2*H];};
  /* ---------- döngü ---------- */
  let son=0,t=0,bak=null,dis=null,kare=0,kT=0,meydanlar=[],seyirci=[],calis=true;
  function adim(dt){t+=dt;const L=gec.slice();for(const g of L){g.t+=dt;if(g.t<0)continue;const k=Math.min(1,g.t/g.s);g.f(g.e(k));if(k>=1){const i=gec.indexOf(g);if(i>=0)gec.splice(i,1);if(g.o)g.o();}}
    if(dis)dis(t,dt);meydanlar.forEach(m=>{m.don(t,dt);m.canlar.forEach(c=>c.guncelle(t,dt,bak));});seyirci.forEach(c=>c.guncelle(t,dt,null));
    for(const s of susler){if(s.don)s.don.rotation.z-=dt*.8;const e=s.zip||0;if(e>0)s.zip=e-dt;s.rotation.z=Math.sin(t*.9+s.f)*.012+(e>0?Math.sin(e*18)*.12*e:0);}
    if(D&&D.gece)fenerler.forEach((l,i)=>l.intensity=1.05+Math.sin(t*5+i*2)*.12);
    for(let i=0;i<PN;i++){const v=pv[i];if(v.o<=0)continue;v.o-=dt;v.y-=9*dt;pp[i*3]+=v.x*dt;pp[i*3+1]+=v.y*dt;pp[i*3+2]+=v.z*dt;if(v.o<=0)pp[i*3+1]=-99;}pg.attributes.position.needsUpdate=true;
    if(hava&&!azalt){const p=hava.geometry.attributes.position.array,h=D.hava;for(let i=0;i<HN;i++){if(h==='ates'){p[i*3]+=Math.sin(t+i)*dt*.4;p[i*3+1]+=Math.cos(t*.8+i*2)*dt*.3;}else{p[i*3]+=Math.sin(t*.7+i)*dt*.35;p[i*3+1]-=dt*(h==='kar'?.75:h==='yaprak'?.5:.12);if(p[i*3+1]<-.1)p[i*3+1]=7;}}hava.geometry.attributes.position.needsUpdate=true;}
    if(DG)DG.agiz.visible=DG.agiz.scale.y>.05;
    if(DG&&DG.uyanik){DG.kirp=(DG.kirp||3)-dt;let a=DG.ac;if(DG.kirp<0){const q=-DG.kirp/.3;if(q>=1)DG.kirp=2+Math.random()*3;else a*=Math.abs(1-2*q);}DG.goz.forEach(e=>{e.ac(a);e.bak(Math.sin(t*.8)*.6,Math.sin(t*.5)*.4-.1);});DG.kol.forEach((k,i)=>{k.rotation.z=-k.s*(.28+Math.sin(t*3.4+i)*.16);});}
    /* uyuyan devin soluğu: meydan hafifçe inip kalkar */
    if(!serbest)dev.position.y=azalt?0:Math.sin(t*1.05)*.028;
    const f=1-Math.exp(-dt*(serbest?1.7:6));K.p.lerp(KH.p,f);K.h.lerp(KH.h,f);K.sx+=(KH.sx-K.sx)*f;K.sy+=(KH.sy-K.sy)*f;uygulaKam();
    if(sarsT>0){sarsT-=dt;const a=sarsM*Math.min(1,sarsT);kam.position.x+=Math.sin(t*41)*a;kam.position.y+=Math.sin(t*53)*a;kam.updateMatrixWorld();}}
  function dongu(z){requestAnimationFrame(dongu);if(!calis||document.hidden){son=z;return;}const dt=Math.min(.05,(z-son)/1000||.016);son=z;adim(dt);rend.render(sahne,kam);
    kare++;kT+=dt;if(kT>2.5){const f=kare/kT;kare=0;kT=0;const enaz=Math.min(1,Math.max(.55,1280/W));if(f<30&&oran>enaz){oran=Math.max(enaz,oran*.75);boyut();}else if(f<21&&rend.shadowMap.enabled&&gunes.shadow.mapSize.x>1024){gunes.shadow.mapSize.set(1024,1024);if(gunes.shadow.map){gunes.shadow.map.dispose();gunes.shadow.map=null;}}}}
  return{T,V,sahne,kam,rend,DUNYA,Meydan,Can,Goz,E,tw,twDur,kurDunya,devKur,dev,get DG(){return DG;},get D(){return D;},parcacik,sars,boyut,sigdir,hemen,K,KH,yerNok,susBul,devMi,ekran,azalt,
    get meydanlar(){return meydanlar;},set meydanlar(v){meydanlar=v;},seyirci,set bak(v){bak=v;},set dis(v){dis=v;},set serbest(v){serbest=v;},get serbest(){return serbest;},set bolge(v){bolge=v;},get bolge(){return bolge;},set olcu(v){olcu=v;},
    basla(){boyut();requestAnimationFrame(z=>{son=z;dongu(z);});},adim,ciz(){rend.render(sahne,kam);},set calis(v){calis=v;},get t(){return t;},gecSil(){gec=[];}};
})();
