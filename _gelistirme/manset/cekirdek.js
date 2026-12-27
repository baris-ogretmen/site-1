'use strict';
/* MANŞET · çekirdek: kayıt, ses, okuma, çizim yardımcıları */
const SURUM=1,SITE='https://baris-ogretmen.github.io/site-1/',ADRES=SITE+'oyunlar/manset.html';
const R={ink:'#14213d',mercan:'#ff4b3e',sari:'#ffc53d',kagit:'#f4f3ee',gri:'#d5d9d3',mavi:'#2563eb',yesil:'#16a34a',kirmizi:'#dc2626',sariYon:'#facc15',turuncu:'#f97316',deniz:'#0e7490'};
const $=(s,k)=>(k||document).querySelector(s),$$=(s,k)=>[...(k||document).querySelectorAll(s)];
const kacis=s=>String(s==null?'':s).replace(/[&<>"']/g,m=>'&#'+m.charCodeAt(0)+';');
const ls={al(a){try{return localStorage.getItem(a)}catch(e){return null}},koy(a,b){try{localStorage.setItem(a,b);return true}catch(e){return false}}};
function tohumla(s){let h=2166136261;for(const c of String(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return h>>>0}
function rasgele(a){a=a>>>0;return()=>{a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const sec=(r,d)=>d[Math.floor(r()*d.length)];
function karistir(r,d){d=d.slice();for(let i=d.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[d[i],d[j]]=[d[j],d[i]]}return d}
const sinirla=(x,a,b)=>Math.max(a,Math.min(b,x));
/* ---- kayıt ---- */
let KA='zirve_manset_kayit';const AYA='zirve_manset_ayar';
const ayar=Object.assign({ses:1,muzik:0,oku:1,sade:0},(()=>{try{return JSON.parse(ls.al(AYA))||{}}catch(e){return{}}})());
const ayarYaz=()=>ls.koy(AYA,JSON.stringify(ayar));
let kayit={surum:1,duzey:null,haber:{},atolye:{}};
function kayitOku(){for(const k of[KA,KA+'_yedek']){try{const d=JSON.parse(ls.al(k));if(d&&typeof d.surum==='number'&&d.haber&&typeof d.haber==='object'){for(const h in d.haber){const q=d.haber[h];if(!q||typeof q!=='object')delete d.haber[h];else if(!Array.isArray(q.y))q.y=[]}if(!d.atolye||typeof d.atolye!=='object')d.atolye={};return Object.assign({surum:1,duzey:null},d)}}catch(e){}}return{surum:1,duzey:null,haber:{},atolye:{}}}
function kayitYaz(){const e=ls.al(KA);if(e){try{JSON.parse(e);ls.koy(KA+'_yedek',e)}catch(x){}}ls.koy(KA,JSON.stringify(kayit))}
addEventListener('pagehide',()=>kayitYaz());document.addEventListener('visibilitychange',()=>{if(document.hidden)kayitYaz()});
/* ---- ses: yumuşak sinüs/üçgen, tiz törpüsü, kompresör ---- */
let ac=null,ana=null,muzikK=null,muzikZ=null;
function sesUyan(){try{if(!ac){const A=window.AudioContext||window.webkitAudioContext;if(!A)return;ac=new A();const lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6500;lp.Q.value=.3;const ko=ac.createDynamicsCompressor();ko.threshold.value=-20;ko.ratio.value=4;ana=ac.createGain();ana.gain.value=.55;ana.connect(lp);lp.connect(ko);ko.connect(ac.destination);muzikK=ac.createGain();muzikK.gain.value=.16;muzikK.connect(ana)}if(ac.state!=='running')ac.resume()}catch(e){}}
['pointerdown','touchend','click','keydown'].forEach(t=>addEventListener(t,sesUyan,{passive:true}));
function nota(f,s=.15,tip='sine',v=.25,g=0,h){if(!ac||(!ayar.ses&&!h))return;try{const t=ac.currentTime+g,o=ac.createOscillator(),k=ac.createGain();o.type=tip;o.frequency.value=f*(1+(Math.random()-.5)*.02);k.gain.setValueAtTime(.0001,t);k.gain.exponentialRampToValueAtTime(v,t+.012);k.gain.exponentialRampToValueAtTime(.0001,t+s);o.connect(k);k.connect(h||ana);o.start(t);o.stop(t+s+.03)}catch(e){}}
function hisir(s=.2,v=.12,f=900,g=0){if(!ac||!ayar.ses)return;try{const n=ac.sampleRate*s|0,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(1-i/n);const q=ac.createBufferSource(),l=ac.createBiquadFilter(),k=ac.createGain();l.type='lowpass';l.frequency.value=f;k.gain.value=v;q.buffer=b;q.connect(l);l.connect(k);k.connect(ana);q.start(ac.currentTime+g)}catch(e){}}
const SES={dokun:()=>nota(740,.06,'sine',.12),dogru:()=>{nota(523,.12);nota(659,.12,'sine',.25,.08);nota(784,.22,'sine',.25,.16)},nazik:()=>nota(330,.28,'triangle',.13),
 tur:()=>[523,659,784,1047].forEach((f,i)=>nota(f,.2,'sine',.24,i*.1)),damga:()=>{hisir(.12,.35,420);nota(130,.16,'triangle',.3)},adim:()=>nota(420,.07,'triangle',.12),
 su:()=>hisir(.35,.12,700),baski:i=>{hisir(.09,.16,650);nota(i%2?196:165,.08,'triangle',.12)},ip:()=>nota(980,.05,'triangle',.1)};
function muzikAyar(){clearInterval(muzikZ);muzikZ=null;if(!ayar.muzik)return;let i=0;const D=[262,330,392,330,294,349,440,349];muzikZ=setInterval(()=>{if(ac&&!document.hidden){nota(D[i%8],.5,'sine',.5,0,muzikK);if(i%4===0)nota(D[i%8]/2,.9,'triangle',.4,0,muzikK)}i++},420)}
/* ---- sesli okuma: cihazın kendi Türkçe sesi ---- */
function sus(){try{speechSynthesis.cancel()}catch(e){}}
function oku(m){if(!ayar.oku||!window.speechSynthesis)return;sus();try{const u=new SpeechSynthesisUtterance(String(m).replace(/<[^>]+>/g,' ').replace(/[\u{1F000}-\u{1FFFF}\u2190-\u27BF\uFE0F]/gu,' '));u.lang='tr-TR';u.rate=.95;const s=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(s)u.voice=s;speechSynthesis.speak(u)}catch(e){}}
/* ---- çizim ---- */
const azHareket=()=>ayar.sade||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function kutu(c,x,y,w,h,r){r=Math.min(r,w/2,h/2);c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function dolu(c,f,s,l){if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=l||3;c.stroke()}}
function yaz(c,m,x,y,b,o={}){c.save();c.font=`${o.k||900} ${b}px ${o.f||'Nunito'},system-ui,sans-serif`;c.textAlign=o.h||'center';c.textBaseline=o.d||'middle';c.fillStyle=o.r||R.ink;if(o.cev){c.strokeStyle=o.cev;c.lineWidth=b*.22;c.lineJoin='round';c.strokeText(m,x,y,o.en)}c.fillText(m,x,y,o.en);c.restore()}
function satirla(c,m,en){const s=[];let a='';for(const k of String(m).split(/\s+/)){const d=a?a+' '+k:k;if(c.measureText(d).width>en&&a){s.push(a);a=k}else a=d}if(a)s.push(a);return s}
function paragraf(c,m,x,y,en,b,o={}){c.save();c.font=`${o.k||700} ${b}px ${o.f||'Nunito'},system-ui,sans-serif`;c.fillStyle=o.r||R.ink;c.textAlign=o.h||'left';c.textBaseline='alphabetic';const ar=b*(o.a||1.3);let s=satirla(c,m,en);if(o.n&&s.length>o.n){s=s.slice(0,o.n);s[o.n-1]=s[o.n-1].replace(/.{0,2}$/,'…')}s.forEach((q,i)=>c.fillText(q,x,y+b+i*ar,en));c.restore();return y+s.length*ar}
/* gazete tramı (noktalı baskı) */
function tram(c,x,y,w,h,renk,ad=14,ct){c.save();c.fillStyle=renk;c.beginPath();for(let j=0,k=0;j<h;j+=ad,k++)for(let i=(k%2)*ad/2;i<w;i+=ad){const r=ad*.42*(ct?ct(i/w,j/h):.5);if(r>.4){c.moveTo(x+i+r,y+j);c.arc(x+i,y+j,r,0,7)}}c.fill();c.restore()}
/* muhabir robot Manşet: basın kartlı kutu kafa. o:{yuz,sol,sag,zip,t} kollar radyan */
function manset(c,x,y,s,o={}){const t=o.t||0,z=o.zip||0;c.save();c.translate(x,y);c.scale(s,s);
 c.fillStyle='rgba(20,33,61,.16)';c.beginPath();c.ellipse(0,4,46*(1-z*.004),9,0,0,7);c.fill();c.translate(0,-z);
 c.lineCap='round';c.lineJoin='round';
 const kol=(yon,a)=>{c.save();c.translate(yon*36,-68);c.rotate(yon*-a);c.strokeStyle=R.ink;c.lineWidth=15;c.beginPath();c.moveTo(0,0);c.lineTo(yon*8,34);c.stroke();c.strokeStyle='#9fb0c9';c.lineWidth=9;c.stroke();c.fillStyle=R.sari;c.strokeStyle=R.ink;c.lineWidth=3;c.beginPath();c.arc(yon*8,38,9,0,7);c.fill();c.stroke();c.restore()};
 for(const b of[-1,1]){c.fillStyle='#9fb0c9';kutu(c,b*17-9,-26,18,24,5);dolu(c,'#9fb0c9',R.ink,3);kutu(c,b*19-14,-8,28,12,6);dolu(c,R.ink)}
 kol(-1,o.sol==null?.15:o.sol);kol(1,o.sag==null?.15:o.sag);
 kutu(c,-34,-86,68,64,16);dolu(c,R.mercan,R.ink,4);kutu(c,-22,-70,44,26,5);dolu(c,'#fff',R.ink,2.5);yaz(c,'BASIN',0,-56,13,{f:'Anton',k:400,en:38});
 c.beginPath();c.arc(-12,-34,4,0,7);dolu(c,R.sari,R.ink,2);c.beginPath();c.arc(0,-34,4,0,7);dolu(c,'#fff',R.ink,2);c.beginPath();c.arc(12,-34,4,0,7);dolu(c,'#7dd3c0',R.ink,2);
 c.save();c.translate(0,-88);c.rotate((o.egik||0)+(azHareket()?0:Math.sin(t*2)*.03));
 c.strokeStyle=R.ink;c.lineWidth=5;c.beginPath();c.moveTo(0,-72);c.lineTo(0,-88);c.stroke();c.beginPath();c.arc(0,-93,7,0,7);dolu(c,o.isik||R.sari,R.ink,3);
 kutu(c,-52,-74,104,76,22);dolu(c,'#e8eef7',R.ink,4);kutu(c,-42,-63,84,53,14);dolu(c,R.ink);
 const kir=(t%4.2)>4.05;c.fillStyle='#7df0dc';c.strokeStyle='#7df0dc';c.lineWidth=5;
 for(const b of[-1,1]){if(kir||o.yuz==='kisik'){c.beginPath();c.moveTo(b*19-8,-40);c.lineTo(b*19+8,-40);c.stroke()}else if(o.yuz==='mutlu'){c.beginPath();c.arc(b*19,-36,9,Math.PI,0);c.stroke()}else{c.beginPath();c.ellipse(b*19,-41,7.5,o.yuz==='saskin'?11:9,0,0,7);c.fill()}}
 c.beginPath();if(o.yuz==='saskin'){c.arc(0,-21,5,0,7)}else c.arc(0,-28,10,.25,Math.PI-.25);c.lineWidth=4;c.stroke();
 for(const b of[-1,1]){kutu(c,b*56-6,-50,12,26,5);dolu(c,R.mercan,R.ink,3)}
 c.save();c.translate(30,-74);c.rotate(.28);kutu(c,-15,-20,30,20,3);dolu(c,R.sari,R.ink,3);yaz(c,'YZ',0,-9,12,{f:'Anton',k:400});c.restore();
 c.restore();c.restore()}
/* tuval: mantıksal ölçü (kısa kenar 600), keskin çizim, işaretçi */
function Tuval(kap,o){const cv=document.createElement('canvas');cv.className='tuval';cv.tabIndex=-1;kap.appendChild(cv);const c=cv.getContext('2d');const T={cv,c,W:1000,H:600,k:1,t:0,bitti:false};
 function olc(){const r=kap.getBoundingClientRect(),w=Math.max(60,r.width),h=Math.max(60,r.height),d=Math.min(window.devicePixelRatio||1,2.5);const a=w/h;if(a>=1){T.H=600;T.W=Math.min(2300,600*a)}else{T.W=600;T.H=Math.min(1500,600/a)}T.k=Math.min(w/T.W,h/T.H);T.ox=(w-T.W*T.k)/2;T.oy=(h-T.H*T.k)/2;const gw=Math.round(w*d),gh=Math.round(h*d);if(cv.width!==gw||cv.height!==gh){cv.width=gw;cv.height=gh}cv.style.width=w+'px';cv.style.height=h+'px';T.d=d;T.w=w;T.h=h;o.olcu&&o.olcu(T)}
 function yer(e){const r=cv.getBoundingClientRect(),z=r.width/T.w||1;return{x:((e.clientX-r.left)/z-T.ox)/T.k,y:((e.clientY-r.top)/z-T.oy)/T.k}}
 let id=null;cv.addEventListener('pointerdown',e=>{if(id!==null||!e.isPrimary&&e.pointerType==='touch')return;id=e.pointerId;try{cv.setPointerCapture(id)}catch(x){}e.preventDefault();o.bas&&o.bas(yer(e),e)});
 cv.addEventListener('pointermove',e=>{if(id===e.pointerId)o.sur&&o.sur(yer(e),e);else if(id===null)o.uzer&&o.uzer(yer(e))});
 const bit=e=>{if(id!==e.pointerId)return;id=null;o.birak&&o.birak(yer(e),e)};cv.addEventListener('pointerup',bit);cv.addEventListener('pointercancel',bit);
 let son=0;function kare(z){if(T.bitti)return;const dt=Math.min(.05,(z-son)/1000||.016);son=z;T.t+=dt;T.ciz(dt);requestAnimationFrame(kare)}
 T.ciz=dt=>{c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,cv.width,cv.height);const s=T.d*T.k;c.setTransform(s,0,0,s,T.d*T.ox,T.d*T.oy);o.ciz(c,T,dt)};
 let ro=null;if(window.ResizeObserver){ro=new ResizeObserver(olc);ro.observe(kap)}else addEventListener('resize',olc);olc();requestAnimationFrame(kare);
 T.yok=()=>{T.bitti=true;ro&&ro.disconnect();cv.remove()};T.olc=olc;return T}
/* konfeti: tek havuz */
const parca=[];function konfeti(x,y,n=26){if(azHareket())n=n>>1;for(let i=0;i<n&&parca.length<90;i++){const a=Math.random()*6.28,h=90+Math.random()*260;parca.push({x,y,vx:Math.cos(a)*h,vy:Math.sin(a)*h-160,o:1,r:[R.mercan,R.sari,'#7dd3c0',R.mavi][i%4],a})}}
function parcaCiz(c,dt){for(let i=parca.length-1;i>=0;i--){const p=parca[i];p.vy+=520*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.o-=dt*1.3;p.a+=dt*6;if(p.o<=0){parca.splice(i,1);continue}c.save();c.globalAlpha=Math.min(1,p.o*1.6);c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=p.r;c.fillRect(-6,-4,12,8);c.restore()}}
const MOTOR={};
