/* Çize Çize · Barış Öğretmen — çizim motoru
   Çizim komutları (C, Y, grup, sil, hareket…) sıraya girer; soyle() cümleyi okurken sıra çizilir. */
const $=s=>document.querySelector(s), NS='http://www.w3.org/2000/svg';
const RENK={
 boya:{ak:'#22345C',sari:'#E9A400',mavi:'#1E6FD9',pembe:'#E0457B',yesil:'#2E9E4F',turuncu:'#EE6C1D',mor:'#7B4BC9',kirmizi:'#D93636',kahve:'#8A5A34',gri:'#8795AD',zemin:'#EDF4F8'},
 tebesir:{ak:'#F4F1E6',sari:'#FFE07A',mavi:'#9AD4F5',pembe:'#FFB0C4',yesil:'#B2E59B',turuncu:'#FFC08A',mor:'#D3BCFA',kirmizi:'#FF9C92',kahve:'#D9B18C',gri:'#8FA6AD',zemin:'#22363F'},
 isik:{ak:'#EAF2FF',sari:'#FFD84D',mavi:'#4CC9FF',pembe:'#FF6FB5',yesil:'#5CF2A0',turuncu:'#FF9A3D',mor:'#B08CFF',kirmizi:'#FF6B6B',kahve:'#D9A066',gri:'#7F93C4',zemin:'#0B1130'}};
const yuzeyi=g=>g<3?'boya':g<6?'tebesir':'isik';
const T={yuzey:'boya',hizli:false,hedef:null,olcek:1,no:0,dur:false,atla:false,ses:true,paket:null,sira:Promise.resolve(),ad:''};
const IPTAL={iptal:1};
function el(ad,oz,ust){const e=document.createElementNS(NS,ad);for(const k in oz)e.setAttribute(k,oz[k]);if(ust)ust.appendChild(e);return e}
/* sabit "titreme": aynı yerdeki çizgi her seferinde aynı titrer, canlı sahnede oynamaz */
const tit=(a,b,m)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return (s-Math.floor(s)-.5)*2*m};
const n1=v=>Math.round(v*10)/10;
/* ---- desenler (pastel boya / tebeşir dokusu) ---- */
function desenKur(){
 const s=el('svg',{width:0,height:0,'aria-hidden':'true',style:'position:absolute'});const df=el('defs',{},s);
 for(const y of['boya','tebesir'])for(const r in RENK[y]){if(r==='zemin')continue;
  const c=RENK[y][r],z=RENK[y].zemin,p=el('pattern',{id:`${y}-${r}`,width:70,height:70,patternUnits:'userSpaceOnUse'},df);
  el('rect',{width:70,height:70,fill:c},p);let d='';
  for(let i=0;i<(y==='boya'?70:95);i++){const x=35+tit(i,1,35),q=35+tit(i,2,35),u=.5+Math.abs(tit(i,3,1.3));d+=`M${n1(x)} ${n1(q)}l${n1(u*1.6)} ${n1(-u*1.2)}`}
  el('path',{d,stroke:z,'stroke-width':1.3,'stroke-linecap':'round',opacity:y==='boya'?.5:.62},p);
  const f=el('pattern',{id:`${y}-${r}-dolgu`,width:44,height:44,patternUnits:'userSpaceOnUse',patternTransform:'rotate(-38)'},df);
  el('rect',{width:44,height:44,fill:c,opacity:y==='boya'?.3:.24},f);
  for(let i=0;i<6;i++)el('path',{d:`M-2 ${n1(i*7.4+3+tit(i,5,1.4))}Q22 ${n1(i*7.4+3+tit(i,6,2.4))} 46 ${n1(i*7.4+3+tit(i,5,1.4))}`,stroke:c,'stroke-width':n1(3.4+tit(i,7,1.3)),opacity:y==='boya'?.6:.6},f);
 }
 document.body.prepend(s);
}
const boya=r=>T.yuzey==='isik'?RENK.isik[r]:`url(#${T.yuzey}-${r})`;
const dolgusu=r=>T.yuzey==='isik'?RENK.isik[r]:`url(#${T.yuzey}-${r}-dolgu)`;
/* ---- el çizimi yollar ---- */
const parca=(x1,y1,x2,y2)=>{const L=Math.hypot(x2-x1,y2-y1),m=Math.min(3,L*.012);return `Q${n1((x1+x2)/2+tit(x1,y2,m))} ${n1((y1+y2)/2+tit(y1,x2,m))} ${n1(x2)} ${n1(y2)}`};
const dogru=(x1,y1,x2,y2)=>`M${n1(x1)} ${n1(y1)}`+parca(x1,y1,x2,y2);
const kirik=p=>`M${n1(p[0][0])} ${n1(p[0][1])}`+p.slice(1).map((q,i)=>parca(p[i][0],p[i][1],q[0],q[1])).join('');
const cokgen=p=>kirik([...p,p[0]])+'Z';
const dikd=(x,y,w,h)=>cokgen([[x,y],[x+w,y],[x+w,y+h],[x,y+h]]);
const egri=(p,kapali)=>{let d=`M${n1(p[0][0])} ${n1(p[0][1])}`;const N=p.length,a=i=>kapali?p[(i+N)%N]:p[Math.max(0,Math.min(N-1,i))];
 for(let i=0;i<(kapali?N:N-1);i++){const[A,B,D,F]=[a(i-1),a(i),a(i+1),a(i+2)];d+=`C${n1(B[0]+(D[0]-A[0])/6)} ${n1(B[1]+(D[1]-A[1])/6)} ${n1(D[0]-(F[0]-B[0])/6)} ${n1(D[1]-(F[1]-B[1])/6)} ${n1(D[0])} ${n1(D[1])}`}return d+(kapali?'Z':'')};
const kut=(cx,cy,r,a)=>[cx+r*Math.cos(a*Math.PI/180),cy-r*Math.sin(a*Math.PI/180)]; /* derece, saat yönünün tersi */
const oval=(cx,cy,a,b)=>{const p=[];for(let i=0;i<12;i++){const t=(100-i*30)*Math.PI/180,j=1+tit(i,cx+a,.008);p.push([cx+a*j*Math.cos(t),cy-b*j*Math.sin(t)])}return egri(p,true)};
const daire=(x,y,r)=>oval(x,y,r,r);
const yay=(cx,cy,r,a1,a2)=>{const[x1,y1]=kut(cx,cy,r,a1),[x2,y2]=kut(cx,cy,r,a2);return `M${n1(x1)} ${n1(y1)}A${n1(r)} ${n1(r)} 0 ${Math.abs(a2-a1)>180?1:0} ${a2>a1?0:1} ${n1(x2)} ${n1(y2)}`};
const dilim=(cx,cy,r,a1,a2)=>{if(Math.abs(a2-a1)>359.9)return daire(cx,cy,r);return `M${n1(cx)} ${n1(cy)}L${yay(cx,cy,r,a1,a2).slice(1)}Z`};
const ok=(x1,y1,x2,y2,u=16)=>{const a=Math.atan2(y2-y1,x2-x1),b=s=>[x2-u*Math.cos(a+s),y2-u*Math.sin(a+s)],[p,q]=[b(.5),b(-.5)];return dogru(x1,y1,x2,y2)+`M${n1(p[0])} ${n1(p[1])}L${n1(x2)} ${n1(y2)}L${n1(q[0])} ${n1(q[1])}`};
/* ---- zaman ---- */
const kare=()=>new Promise(r=>requestAnimationFrame(r));
async function akis(ms,fn){
 if(T.hizli){fn(1);return}
 const no=T.no;let g=0,s=performance.now();
 for(;;){if(no!==T.no)throw IPTAL;const t=performance.now();if(!T.dur)g+=Math.min(60,t-s);s=t;if(T.atla||g>=ms){fn(1);return}
  const u=g/ms;fn(u<.5?2*u*u:1-Math.pow(-2*u+2,2)/2);await kare()}
}
function ekle(is){ if(T.paket){T.paket.push(is);return} const no=T.no;T.sira=T.sira.then(()=>{if(no!==T.no)throw IPTAL;return is()});T.sira.catch(()=>{}) }
const bekle=()=>T.sira;
const ara=ms=>{ekle(()=>akis(ms,()=>{}))};
function paralel(fn){if(T.hizli){fn();return}const o=T.paket,p=T.paket=[];try{fn()}finally{T.paket=o}ekle(()=>Promise.all(p.map(i=>i())))}
/* ---- kalem ucu ---- */
function ucGoster(p,r){const u=T.uc;if(!u)return;u.setAttribute('transform',`translate(${n1(p.x)} ${n1(p.y)})`);u.style.opacity=1;const c=RENK[T.yuzey][r];if(u._c!==c){u._c=c;u.querySelectorAll('.r').forEach(e=>e.setAttribute('fill',c))}clearTimeout(u._z);u._z=setTimeout(()=>u.style.opacity=0,260);cizSesi()}
function ucKur(){const u=T.uc=el('g',{class:'uc'},T.svg);u.style.opacity=0;
 if(T.yuzey==='boya'){el('path',{class:'r',d:'M0 0L9-15 20-7Z'},u);el('path',{class:'r',d:'M9-15L40-60Q46-66 53-61T55-51L20-7Z'},u);el('path',{d:'M15-24L27-15M35-53L47-44',stroke:'#fff','stroke-width':3,opacity:.7},u)}
 else if(T.yuzey==='tebesir'){el('path',{class:'r',d:'M0 0L4-13 30-44Q36-48 42-43T43-33L14-4Z'},u);el('path',{d:'M4-13L14-4',stroke:'#0004','stroke-width':2},u)}
 else{el('circle',{class:'r',r:26,opacity:.16},u);el('circle',{class:'r',r:13,opacity:.35},u);el('circle',{r:5.5,fill:'#fff'},u)}}
/* ---- temel çizim ---- */
const taban=()=>T.hedef||T.kat;
function C(d,r='ak',dolgu,o={}){
 const k=(o.k||(T.yuzey==='isik'?5:7))/T.olcek,g=el('g',{},taban());g._t={x:0,y:0,s:1,d:0};let f,h;
 if(dolgu)f=el('path',{d,fill:dolgusu(dolgu),'fill-opacity':T.yuzey==='isik'?(o.op||.22):1},g);
 const or={d,fill:'none','stroke-linecap':'round','stroke-linejoin':'round'};
 if(T.yuzey==='isik')h=el('path',{...or,stroke:boya(r),'stroke-width':k*3,opacity:.17},g);
 const p=el('path',{...or,stroke:boya(r),'stroke-width':k},g);
 if(o.kes){for(const q of[p,h])if(q){q.setAttribute('stroke-dasharray',`${k*2.2} ${k*2.4}`)}}
 if(T.hizli)return g;
 g.style.opacity=0;
 ekle(async()=>{ if(!g.isConnected)return;
  if(o.kes){await akis(o.sure||350,u=>{g.style.opacity=u});g.style.opacity='';return}
  const L=p.getTotalLength()||1,ms=o.sure||Math.max(160,Math.min(900,L*T.olcek*1.05));let m=null;try{m=T.svg.getCTM().inverse().multiply(p.getCTM())}catch(e){}
  for(const q of[p,h])if(q)q.setAttribute('stroke-dasharray',L+' '+(L+50));
  if(f)f.style.opacity=0;g.style.opacity='';
  await akis(ms,u=>{const z=L*(1-u);p.setAttribute('stroke-dashoffset',z);if(h)h.setAttribute('stroke-dashoffset',z);if(m)ucGoster(p.getPointAtLength(L*u).matrixTransform(m),r)});
  for(const q of[p,h])if(q){q.removeAttribute('stroke-dasharray');q.removeAttribute('stroke-dashoffset')}
  if(f)await akis(200,u=>{f.style.opacity=u});
 });
 return g}
let kno=0;
function Y(x,y,m,b=44,r='ak',o={}){
 const g=el('g',{},taban());g._t={x:0,y:0,s:1,d:0};
 const t=el('text',{x,y:y+b*.35,'font-size':b,fill:RENK[T.yuzey][r],'text-anchor':o.hiza==='sol'?'start':o.hiza==='sag'?'end':'middle',class:o.temel?'yazi temel':'yazi'},g);
 m=String(m).replace(/\{ad\}/g,T.ad||'');if(/[_^]\{/.test(m)){/* alt/üst simge: H_{2}O, 10^{5} */let kay=0;for(const q of m.split(/([_^]\{[^}]*\})/)){if(!q)continue;const u=/^[_^]\{/.test(q),e=u?(q[0]==='^'?-b*.36:b*.2):0,s=el('tspan',{dy:n1(e-kay)},t);if(u)s.setAttribute('font-size','62%');s.textContent=u?q.slice(2,-1):q;kay=e}}else t.textContent=m;
 const en=o.en||960/T.olcek;let B;const olc=()=>{try{B=t.getBBox();if(B.width>en+.5){t.setAttribute('font-size',(+t.getAttribute('font-size'))*en/B.width);B=t.getBBox()}}catch(e){}};olc();
 if(T.hizli)return g;
 g.style.opacity=0;
 ekle(async()=>{ if(!g.isConnected)return;olc();if(!B||!B.width){g.style.opacity='';return}
  const id='k'+(++kno),cp=el('clipPath',{id},g),kr=el('rect',{x:B.x-6,y:B.y-8,width:0,height:B.height+16},cp);t.setAttribute('clip-path',`url(#${id})`);g.style.opacity='';
  let mt=null;try{mt=T.svg.getCTM().inverse().multiply(t.getCTM())}catch(e){}
  const P=T.svg.createSVGPoint();
  await akis(o.sure||Math.min(1300,140+t.textContent.length*55),u=>{const w=(B.width+12)*u;kr.setAttribute('width',w);if(mt){P.x=B.x+w-6;P.y=B.y+B.height*(.55+.2*Math.sin(u*t.textContent.length*2.6));ucGoster(P.matrixTransform(mt),r)}});
  t.removeAttribute('clip-path');cp.remove()});
 return g}
const don=g=>{const t=g._t;g.setAttribute('transform',`translate(${n1(t.x)} ${n1(t.y)}) rotate(${n1(t.d)}) scale(${t.s})`)};
function grup(fn,o={}){const g=el('g',{},taban());g._t={x:o.x||0,y:o.y||0,s:o.s||1,d:o.d||0};don(g);const h=T.hedef,k=T.olcek;T.hedef=g;T.olcek=k*g._t.s;try{fn()}finally{T.hedef=h;T.olcek=k}return g}
function hareket(g,h,ms=600){ekle(async()=>{const a={...g._t};await akis(ms,u=>{for(const k in h)g._t[k]=a[k]+(h[k]-a[k])*u;don(g)})})}
/* zıplama: dokununca / doğru olunca */
function zipla(g,ms=420){ekle(async()=>{const y=g._t.y;await akis(ms,u=>{g._t.y=y-34*Math.sin(Math.PI*u);don(g)})})}
/* silme: çizgi geldiği yoldan geri sarılır */
function sil(...gs){gs=gs.flat();ekle(async()=>{const ps=[];gs.forEach(g=>g.querySelectorAll('path').forEach(p=>{if(p.getAttribute('fill')==='none'&&!p.hasAttribute('stroke-dasharray')){const L=p.getTotalLength();p.setAttribute('stroke-dasharray',L+' '+(L+50));ps.push([p,L])}}));
 await akis(330,u=>{ps.forEach(([p,L])=>p.setAttribute('stroke-dashoffset',L*u));gs.forEach(g=>g.style.opacity=1-u*u)});gs.forEach(g=>g.remove())})}
function temizle(){const gs=[...T.kat.children];if(!gs.length)return;ekle(async()=>{await akis(280,u=>{gs.forEach(g=>g.style.opacity=1-u)});gs.forEach(g=>g.remove())})}
/* canlı sahne: her değerde yeniden çizilir */
function canli(fn){const g=el('g',{},T.kat);return v=>{g.textContent='';const s=[T.hizli,T.hedef,T.olcek];T.hizli=true;T.hedef=g;T.olcek=1;try{fn(v)}finally{[T.hizli,T.hedef,T.olcek]=s}return g}}
/* küçük resim (kart kapağı, şık) */
function mini(fn,yuzey,kutu='0 0 1000 600',s=1){const v=el('svg',{viewBox:kutu,class:'mini','aria-hidden':'true'});const e=[T.hizli,T.hedef,T.olcek,T.yuzey];T.hizli=true;T.hedef=el('g',{},v);T.olcek=s;T.yuzey=yuzey||T.yuzey;try{fn()}finally{[T.hizli,T.hedef,T.olcek,T.yuzey]=e}return v}
/* ---- ses ---- */
let AC;const ac=()=>{try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state!=='running')AC.resume()}catch(e){}return AC};
function nota(f,t=0,s=.16,v=.07){if(!T.ses||!ac())return;const o=AC.createOscillator(),g=AC.createGain(),z=AC.currentTime+t;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,z);g.gain.exponentialRampToValueAtTime(.0008,z+s);o.connect(g).connect(AC.destination);o.start(z);o.stop(z+s)}
const sDogru=()=>[523,659,784,1047].forEach((f,i)=>nota(f,i*.09,.25)),sTik=()=>nota(620,0,.07,.04),sYok=()=>{nota(300,0,.16,.05);nota(250,.13,.2,.05)};
let gur,gurS=0;function cizSesi(){if(!T.ses||!AC||AC.state!=='running')return;const n=AC.currentTime;if(n<gurS)return;gurS=n+.09;if(!gur){gur=AC.createBuffer(1,AC.sampleRate*.12,AC.sampleRate);const d=gur.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.sin(Math.PI*i/d.length)}
 const b=AC.createBufferSource(),f=AC.createBiquadFilter(),g=AC.createGain();b.buffer=gur;f.type='bandpass';f.frequency.value=T.yuzey==='tebesir'?3400:T.yuzey==='boya'?1700:5200;f.Q.value=.8;g.gain.value=T.yuzey==='isik'?.012:.03;b.connect(f).connect(g).connect(AC.destination);b.start(n,0,.11)}
let trSes=null,erSes=null,enSes=null; /* erSes: Din Kültürü derslerinde yalnız erkek ses kullanılır */const SS=window.speechSynthesis;
const sesBul=()=>{try{const h=SS.getVoices(),v=h.filter(v=>/^tr/i.test(v.lang));erSes=v.find(x=>/cem\b|tolga|ahmet|\bmale|erkek|emre|-ama-|-ama$|-tmc-|-tmc$/i.test(x.name+' '+x.voiceURI))||null;const n=h.filter(v=>/^en/i.test(v.lang));enSes=n.find(x=>/enhanced|premium|natural|online|google/i.test(x.name)&&/gb|us/i.test(x.lang))||n.find(x=>/gb|us/i.test(x.lang))||n[0]||null;trSes=v.find(x=>/enhanced|premium|natural|online|google/i.test(x.name))||v[0]||null}catch(e){}};if(SS){sesBul();try{SS.addEventListener('voiceschanged',sesBul)}catch(e){}}
function tekSoyle(m,dil){const ses=dil==='en'?enSes:T.din?erSes:trSes;return new Promise(r=>{let bit=false,z;const son=k=>{if(bit)return;bit=true;clearTimeout(z);if(T.sozBitir===son)T.sozBitir=null;r(k)};T.sozBitir=son;
 const okuma=m.length*66+700;
 if(!T.ses||!SS||(T.din&&!erSes)||(!ses&&dil!=='en'&&SS.getVoices().length)){z=setTimeout(()=>son('ok'),okuma);return}
 try{SS.cancel();const u=T._u=new SpeechSynthesisUtterance(m);u.lang=dil==='en'?'en-GB':'tr-TR';if(ses)u.voice=ses;u.rate=dil==='en'?.82:T.g<2?.88:.97;const t0=performance.now();u.onend=()=>{const e=performance.now()-t0;e<m.length*18?z=setTimeout(()=>son('ok'),okuma):son('ok')};u.onerror=()=>{if(!bit){clearTimeout(z);z=setTimeout(()=>son('ok'),okuma)}};SS.speak(u);z=setTimeout(()=>son('ok'),m.length*120+3500)}catch(e){z=setTimeout(()=>son('ok'),okuma)}})}
const sus=()=>{try{SS&&SS.cancel()}catch(e){}};
/* {en:apple} parçaları İngilizce sesle okunur */
async function oku(m){for(const q of m.split(/(\{en:[^}]*\})/)){if(!q.trim()||/^[\s.,;:!?…]+$/.test(q))continue;const e=/^\{en:/.test(q);await okuTek(e?q.slice(4,-1):q,e?'en':'tr');if(T.atla)return}}
async function okuTek(m,dil){const no=T.no;for(;;){while(T.dur){if(no!==T.no)throw IPTAL;await kare()}if(no!==T.no)throw IPTAL;const r=await tekSoyle(m,dil);if(no!==T.no)throw IPTAL;if(r!=='dur')return}}
/* [görünen|okunan] yazımı: altyazıda "½", seste "bir bölü iki" */
const US='⁰¹²³⁴⁵⁶⁷⁸⁹',AS='₀₁₂₃₄₅₆₇₈₉',simge=(q,u)=>[...q].map(c=>c==='-'||c==='−'?(u===US?'⁻':'₋'):c==='+'?(u===US?'⁺':'₊'):/\d/.test(c)?u[+c]:c).join('');
const gorunen=m=>m.replace(/\{en:([^}]*)\}/g,'$1').replace(/\^\{([^}]*)\}/g,(_,q)=>simge(q,US)).replace(/_\{([^}]*)\}/g,(_,q)=>simge(q,AS)).replace(/\[([^\]|]+)\|([^\]]+)\]/g,'$1').replace(/,? ?\{ad\}/g,a=>T.ad?a.replace('{ad}',T.ad):''),okunan=m=>m.replace(/\[([^\]|]+)\|([^\]]+)\]/g,'$2').replace(/,? ?\{ad\}/g,a=>T.ad?a.replace('{ad}',T.ad):'');
async function soyle(m){const a=$('#altyazi');a.textContent=gorunen(m);a.classList.remove('yeni');void a.offsetWidth;a.classList.add('yeni');
 T.atla=false;await Promise.all([oku(okunan(m)),bekle()]);await akis(T.atla?0:180,()=>{});T.atla=false}
/* ---- etkileşim ---- */
const panel=()=>$('#panel');
function kapan(){const p=panel();p.textContent='';p.className='';T.svg.onpointerdown=T.svg.onpointermove=T.svg.onpointerup=T.svg.onpointercancel=null;T.svg.classList.remove('tut')}
const dug=(m,s,f)=>{const b=document.createElement('button');b.type='button';b.className=s;if(m instanceof Node)b.append(m);else b.textContent=m;b.onclick=f;return b};
function bekleSec(kur){const no=T.no;return new Promise((r,x)=>{T.kir=()=>x(IPTAL);T.atla=false;let bitti=false;const bit=v=>{if(bitti||no!==T.no)return;bitti=true;T.kir=T.gec=null;kapan();r(v)};const z=performance.now();T.gec=()=>{if(performance.now()-z>600)bit(null)};kur(bit)})}
const svgNokta=e=>{const p=T.svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(T.svg.getScreenCTM().inverse())};
const gorevYaz=m=>{const d=document.createElement('p');d.className='gorev';d.textContent=gorunen(m);panel().append(d);$('#altyazi').textContent='';sus();const no=T.no;oku(okunan(m)).catch(()=>{});return d};
/* kaydırıcı: tahtadaki çizimi parmakla sürüklemek de aynı işi yapar */
async function kaydir(o){await bekle();const adim=o.adim||1;let v=o.bas??o.min,oldu=false;const ciz=canli(o.ciz);ciz(v);
 const son=await bekleSec(bit=>{const p=panel();gorevYaz(o.gorev);const s=document.createElement('div');s.className='kay';
  const i=document.createElement('input');i.type='range';i.min=o.min;i.max=o.max;i.step=adim;i.value=v;i.setAttribute('aria-label',gorunen(o.gorev));
  const et=document.createElement('output');const ileri=dug('Devam','ana',()=>bit(v));ileri.hidden=true;
  const koy=(n,sesli)=>{n=Math.round((Math.max(o.min,Math.min(o.max,n))-o.min)/adim)*adim+o.min;n=Math.round(n*1000)/1000;if(n===v&&sesli)return;v=n;i.value=v;et.textContent=o.etiket?o.etiket(v):v;ciz(v);if(sesli){sTik();
    if(o.hedef){if(!oldu&&o.hedef(v)){oldu=true;const u=v;clearTimeout(T._h);T._h=setTimeout(()=>{if(v!==u&&!o.hedef(v)){oldu=false;return}if(!s.isConnected)return;sDogru();ileri.hidden=false;ileri.classList.add('parla');if(o.tamam){p.querySelector('.gorev').textContent=gorunen(o.tamam);sus();oku(okunan(o.tamam)).catch(()=>{})}},380)}}
    else ileri.hidden=false}};
  s.append(dug('−','tur',()=>koy(v-adim,1)),i,dug('+','tur',()=>koy(v+adim,1)));p.append(s,et,ileri);koy(v,0);
  i.oninput=()=>koy(+i.value,1);let tut=false;const nk=o.nokta||((x)=>o.min+(o.max-o.min)*(x-150)/700);
  T.svg.classList.add('tut');T.svg.onpointerdown=e=>{if(T.kalem)return;tut=true;try{T.svg.setPointerCapture(e.pointerId)}catch(x){}const q=svgNokta(e);koy(nk(q.x,q.y,v),1)};
  T.svg.onpointermove=e=>{if(tut){const q=svgNokta(e);koy(nk(q.x,q.y,v),1)}};T.svg.onpointerup=T.svg.onpointercancel=()=>{tut=false}});
 return son===null?v:son}
/* tahtadaki çizimlere dokunma: o.ogeler=[grup…], o.olay(i,g) */
async function dokun(o){await bekle();const kalan=new Set(o.ogeler.map((_,i)=>i));let n=0;
 const alan=o.ogeler.map((g,i)=>{const b=g.getBBox(),r=el('rect',{x:b.x-14,y:b.y-14,width:b.width+28,height:b.height+28,fill:'transparent',class:'hedefAlan'},g);g.classList.add('dokunmali');g.setAttribute('tabindex',0);g.setAttribute('role','button');if(o.adlar)g.setAttribute('aria-label',o.adlar[i]);return r});
 const temiz=()=>o.ogeler.forEach((g,i)=>{g.classList.remove('dokunmali');g.removeAttribute('tabindex');g.onclick=g.onkeydown=null;alan[i].remove()});
 try{await bekleSec(bit=>{gorevYaz(o.gorev);let mes=false;o.ogeler.forEach((g,i)=>{g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();g.onclick()}};
   g.onclick=async()=>{if(T.kalem||mes||!kalan.has(i))return;if(o.uygun&&!o.uygun(i)){sYok();const p=panel().querySelector('.gorev');if(p&&o.ipucu){p.textContent=gorunen(o.ipucu);sus();oku(okunan(o.ipucu)).catch(()=>{})}return}
    mes=true;const eskiGec=T.gec;T.gec=null;kalan.delete(i);g.classList.remove('dokunmali');sTik();n++;sus();try{await o.olay(i,g);await bekle()}catch(e){return}mes=false;T.gec=eskiGec;if(!kalan.size||n>=(o.kac||99))bit(1)}})})}finally{temiz()}}
const karis=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
/* soru: sik ilk eleman DOĞRU yazılır, ekranda karışır (sirali:true ise d dizini kullanılır) */
async function sor(o){await bekle();T.soruN++;let ilk=true;const L=o.sik.map((s,i)=>({s,d:i===(o.d||0)})),sira=o.sirali?L:karis(L);
 await bekleSec(bit=>{const p=panel();gorevYaz(o.s);const k=document.createElement('div');k.className='siklar n'+sira.length;p.append(k);
  sira.forEach(({s,d})=>{const b=dug(s.ciz?mini(s.ciz,T.yuzey,s.kutu||'-75 -75 150 150',s.s||1):gorunen(s),'sik'+(s.ciz?' resim':''),()=>{if(b.disabled)return;
    if(!d){ilk=false;b.disabled=true;b.classList.add('yanlis');sYok();const m=o.ipucu||'Bir daha bak, resim sana söylüyor.';p.querySelector('.gorev').textContent=gorunen(m);sus();oku(okunan(m)).catch(()=>{});return}
    if(ilk)T.dogru++;b.classList.add('dogru');k.querySelectorAll('button').forEach(z=>z.disabled=true);sDogru();sus();const m=o.acik||'Doğru!';p.querySelector('.gorev').textContent=gorunen(m);T.sevin&&T.sevin();
    const no=T.no;oku(okunan(m)).then(()=>{if(no===T.no&&k.isConnected)bit(1)}).catch(()=>{});p.append(dug('Devam','ana',()=>{sus();T.sozBitir&&T.sozBitir('ok');bit(1)}))});if(s.ad)b.setAttribute('aria-label',s.ad);k.append(b)})})}

/* kesir: pay, çizgi, payda */
const kesir=(x,y,a,b,s=60,r='ak')=>grup(()=>{Y(0,-s*.62,a,s,r);C(dogru(-s*.55,0,s*.55,0),r);Y(0,s*.66,b,s,r)},{x,y});
/* cümleden parça buldurma: parçalar tahtada, doğru olana dokunulur */
function cumle(parcalar,y=300,b=46,renk='ak'){const L=parcalar.map(p=>Y(0,y,p,b,renk,{hiza:'sol',en:9999})),t=L.map(g=>g.querySelector('text')),w=t.map(e=>e.getBBox().width),ar=b*.42,top=w.reduce((a,c)=>a+c,0)+ar*(w.length-1),k=Math.min(1,950/top);let x=500-top*k/2;t.forEach((e,i)=>{e.setAttribute('font-size',b*k);e.setAttribute('x',n1(x));x+=(w[i]+ar)*k});return L}
async function bul(L,hedef,soru,ipucu,olay){T.soruN++;let ilk=true;await dokun({gorev:soru,ogeler:L,kac:1,uygun:i=>{const d=[].concat(hedef).includes(i);if(!d)ilk=false;return d},ipucu,olay:async(i,g)=>{if(ilk)T.dogru++;sDogru();await olay(i,g)}})}
const yaziKutu=g=>(g.querySelector('text')||g).getBBox();
const altCiz=(g,r)=>{const b=yaziKutu(g);return C(egri([[b.x,b.y+b.height-3],[b.x+b.width*.4,b.y+b.height-8],[b.x+b.width,b.y+b.height-2]]),r)};
