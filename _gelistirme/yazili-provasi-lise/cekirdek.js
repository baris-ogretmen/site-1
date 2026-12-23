'use strict';
const $=(s,k)=>(k||document).querySelector(s),$$=(s,k)=>[...(k||document).querySelectorAll(s)];
const esc=t=>String(t??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const oku=(k,y)=>{try{const v=localStorage.getItem('ypl_'+k);return v==null?y:JSON.parse(v)}catch(e){return y}},yaz=(k,v)=>{try{localStorage.setItem('ypl_'+k,JSON.stringify(v))}catch(e){}};
const SITE='https://baris-ogretmen.github.io/site-1/',ADRES=SITE+'yazili-provasi-lise.html',SURUM=1;
const V=Object.setPrototypeOf(JSON.parse($('#veri').textContent),null),SN=Object.setPrototypeOf(JSON.parse($('#senaryo').textContent),null);
const SIN=[9,10,11],snf=id=>parseInt(id,10)||0;
const DS=['ede','mat','fiz','kim','biy','tar','cog','fel','din','ing'];
const DB={mat:['📐','Matematik','#1d4ed8'],din:['🕌','Din Kültürü ve Ahlak Bilgisi','#0f766e'],fiz:['🧲','Fizik','#0369a1'],kim:['🧪','Kimya','#a21caf'],biy:['🧬','Biyoloji','#16803c'],tar:['🏛️','Tarih','#92400e'],cog:['🌍','Coğrafya','#b45309'],fel:['💭','Felsefe','#4338ca'],ede:['📖','Türk Dili ve Edebiyatı','#be123c'],ing:['🗣️','İngilizce','#7c3aed']};
/* MEB takvimi · 1. dönem 2. yazılı */
const TAK={10:{fiz:'2027-01-04',fel:'2027-01-04',biy:'2027-01-05',tar:'2027-01-05',kim:'2027-01-07',cog:'2027-01-07',din:'2027-01-08',ede:'2027-01-08',ing:'2027-01-11',mat:'2027-01-12'}};
TAK[9]={...TAK[10],mat:'2027-01-06'};TAK[11]={...TAK[10],ing:null};
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],GN=['Pazar','Pazartesi','Salı','Çarşamba','Perşembe','Cuma','Cumartesi'];
const GK=['Paz','Pzt','Sal','Çar','Per','Cum','Cmt'];
const tar=s=>{const[a,b,c]=s.split('-').map(Number);return new Date(a,b-1,c)},iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const bugun=()=>{const m=/[?&]gun=(\d{4}-\d\d-\d\d)/.exec(location.search);if(m)return tar(m[1]);const d=new Date();return new Date(d.getFullYear(),d.getMonth(),d.getDate())};
const fark=s=>Math.round((tar(s)-bugun())/864e5),tyaz=(s,g)=>{const d=tar(s);return d.getDate()+' '+AY[d.getMonth()]+(g?' '+GN[d.getDay()]:'')};
const kalan=n=>n>1?n+' gün kaldı':n===1?'Yarın!':n===0?'Bugün!':'Sınav geçti';
let S={sinif:oku('sinif',0),rol:oku('rol','ogr'),sn:oku('sn',{}),us:oku('us',{}),def:oku('def',[]),gec:oku('gec',[]),cv:oku('cv',{}),plan:oku('plan',{}),tar:oku('tar',{}),bas:oku('bas',null),giz:oku('giz',[])};
/* bozuk kayıt gelirse varsayılana dön */
const nes=x=>x&&typeof x==='object'&&!Array.isArray(x)?x:{},gunMu=x=>typeof x==='string'&&/^\d{4}-\d\d-\d\d$/.test(x)&&!isNaN(tar(x));
if(!SIN.includes(S.sinif))S.sinif=0;if(!['ogr','veli','ogt'].includes(S.rol))S.rol='ogr';['sn','us','cv','plan','tar'].forEach(k=>S[k]=nes(S[k]));for(const k in S.tar)if(!gunMu(S.tar[k]))delete S.tar[k];for(const k in S.us)S.us[k]=nes(S.us[k]);if(!gunMu(S.bas))S.bas=null;
S.giz=Array.isArray(S.giz)?S.giz.filter(x=>V[x]):[];S.def=Array.isArray(S.def)?S.def.filter(a=>typeof a==='string'):[];S.gec=Array.isArray(S.gec)?S.gec.filter(x=>x&&V[x.id]&&gunMu(x.t)):[];
const kay=k=>yaz(k,S[k]);
const dkod=id=>id.split('-')[1],bilgi=id=>DB[dkod(id)],tarih=id=>S.tar[id]||TAK[snf(id)][dkod(id)];
/* almadığı dersi öğrenci gizleyebilir; öğretmen ekranları hepsini görür */
const tumu=g=>DS.map(d=>g+'-'+d).filter(x=>V[x]),idler=g=>{const a=tumu(g),b=a.filter(x=>!S.giz.includes(x));return b.length?b:a};
const sirali=(g,h)=>(h?tumu(g):idler(g)).sort((a,b)=>(tarih(a)||'9')<(tarih(b)||'9')?-1:1);
const kz=(id,k)=>V[id].kaz.find(x=>x.k===k);
const qa=(id,k,i)=>id+'|'+k+'|'+i,qbul=a=>{const[id,k,i]=a.split('|'),o=V[id]&&kz(id,k);return o&&o.q[+i]?{id,kz:o,q:o.q[+i],a}:null};
/* senaryolar */
const senSay=id=>V[id].sen?V[id].sen.length:SN[id].n;
const secili=id=>{const s=S.sn[id];return s==null||s<0||s>=senSay(id)?-1:s};
const sikl=(id,k)=>V[id].sen?V[id].sen.filter(s=>s.d[k]).length:SN[id].d[k].filter(Boolean).length;
const agir=(id,k)=>{const s=secili(id);if(s>=0)return V[id].sen?V[id].sen[s].d[k]||0:SN[id].d[k][s];return V[id].sen?V[id].sen.reduce((t,x)=>t+(x.d[k]||0),0)/V[id].sen.length:SN[id].d[k].reduce((a,b)=>a+b,0)/SN[id].n};
function dagilim(id,s){const D=V[id];
 if(D.sen)return D.sen[s<0?0:s].d;
 const d=SN[id].d;if(s>=0){const o={};for(const k in d)if(d[k][s])o[k]=d[k][s];return o}
 /* senaryo bilinmiyorsa: bütün senaryoların ağırlığına göre karma */
 const n=SN[id].n,or={},o={};let top=0;for(const k in d){or[k]=d[k].reduce((a,b)=>a+b,0)/n;top+=or[k]}
 for(let i=Math.round(top);i>0;i--){let en=null,ev=-9;for(const k in or){const e=or[k]-(o[k]||0);if(e>ev+1e-9){ev=e;en=k}}o[en]=(o[en]||0)+1}return o}
const provalar=id=>V[id].sen?['Prova']:['A','B','C'];
function kur(id,s,v){const D=V[id],dg=dagilim(id,s);if(D.sen)v=D.sen[s<0?0:s].set;
 const L=[];D.kaz.forEach(k=>{const c=dg[k.k];if(!c)return;const st=[...new Set(k.q.map(q=>q.set))].sort(),b=Math.max(0,st.indexOf(v));
  k.q.map((q,i)=>({q,i,o:((st.indexOf(q.set)-b+st.length)%st.length)*100+i})).sort((a,b)=>a.o-b.o).slice(0,c).forEach(x=>L.push({id,kz:k,q:x.q,a:qa(id,k.k,x.i)}))});
 metneGore(L);puanla(L);return L}
function metneGore(L){const ms=[...new Set(L.map(x=>x.q.m).filter(Boolean))].sort();L.forEach((x,i)=>x.o=(x.q.m?ms.indexOf(x.q.m):99)*100+i);L.sort((a,b)=>a.o-b.o)}
function pay(w,t){const s=w.reduce((a,b)=>a+b,0),h=w.map(x=>x*t/s),f=h.map(Math.floor);let k=t-f.reduce((a,b)=>a+b,0);h.map((x,i)=>[x-f[i],i]).sort((a,b)=>b[0]-a[0]||a[1]-b[1]).slice(0,k).forEach(x=>f[x[1]]++);return f}
function puanla(L){pay(L.map(x=>[0,5,6,7][x.q.z]),100).forEach((p,i)=>{L[i].p=p;L[i].op=pay(L[i].q.olcut.map(o=>o.p),p)})}
/* akıllı ön puanlama: örnek anahtar kavramları cevapta arar */
const sade=t=>String(t).replace(/I/g,'ı').replace(/İ/g,'i').toLowerCase().replace(/â/g,'a').replace(/î/g,'i').replace(/û/g,'u').replace(/[’‘`]/g,"'");
const gecer=(alt,c)=>{const a=sade(alt);if(/^[\d.,/]+$/.test(a)){const r=a.replace(/[.*+?^${}()|[\]\\/]/g,'\\$&');return new RegExp('(^|[^\\d.,/])'+r+'(?![\\d/]|[.,]\\d)').test(c)}/* anahtarın başındaki/sonundaki boşluk = sözcük sınırı (" sempatik" → "parasempatik" tutmaz) */
const b0=/^\s/.test(alt),b1=/\s$/.test(alt),k=a.trim();if(!b0&&!b1)return c.includes(a);const H=/[a-zçğıöşüâîû0-9]/;for(let i=c.indexOf(k);k&&i>=0;i=c.indexOf(k,i+1))if((!b0||!H.test(c[i-1]||''))&&(!b1||!H.test(c[i+k.length]||'')))return true;return false};
/* soru metnini aynen kopyalayan cümleler sayılmaz */
const onPuan=(q,cv)=>{const s0=sade(q.s).replace(/\s+/g,' '),c=sade(cv||'').split(/(?<=[.?!])\s+|\n/).filter(t=>{const u=t.replace(/\s+/g,' ').trim();return u&&!(u.length>14&&s0.includes(u))}).join('\n');return q.olcut.map(o=>!!(c.trim().length&&o.a&&o.a.length&&o.a.every(g=>g.some(x=>gecer(x,c)))))};
/* ilerleme */
function islet(a,oran){const[id,k]=a.split('|');const u=S.us[id]=S.us[id]||{},e=u[k]||{p:0,n:0};e.p=e.n?Math.round((e.p*.4+oran*.6)*100)/100:oran;e.n++;u[k]=e;kay('us');
 const i=S.def.indexOf(a);if(oran<.6&&i<0)S.def.push(a);else if(oran>=.8&&i>=0)S.def.splice(i,1);kay('def')}
const hazir=id=>{let t=0,s=0;V[id].kaz.forEach(k=>{const w=agir(id,k.k);t+=w;s+=w*((S.us[id]||{})[k.k]||{p:0}).p});return t?Math.round(s/t*100):0};
/* düz metin + paylaşım */
window.ZIRVE=window.ZIRVE||{};ZIRVE.duzMetin=h=>{const d=document.createElement('div');d.innerHTML=String(h).replace(/<(br|\/p|\/li|\/div|\/h\d)[^>]*>/gi,'$&\n');return d.textContent.replace(/\*\*|__|`/g,'').replace(/\n{3,}/g,'\n\n').trim()};
let tz;function tost(t,ms){const e=$('#tost');e.textContent=t;e.classList.add('ac');clearTimeout(tz);tz=setTimeout(()=>e.classList.remove('ac'),ms||2800)}
async function kopyala(t){try{await navigator.clipboard.writeText(t)}catch(e){const a=document.createElement('textarea');a.value=t;document.body.append(a);a.select();document.execCommand('copy');a.remove()}tost('✅ Kopyalandı')}
async function paylas(t){t=ZIRVE.duzMetin(esc(t));if(navigator.share&&/Mobi|Android|iPad|iPhone/.test(navigator.userAgent)){try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}}const w=window.open('https://wa.me/?text='+encodeURIComponent(t),'_blank');if(!w)kopyala(t)}
/* yazdırma */
function yazdir(h,ad){$('#print').innerHTML=h;const e=document.title;document.title=ad||e;setTimeout(()=>{window.print();setTimeout(()=>document.title=e,800)},120)}
/* çalışma planı */
function planKur(g){if(!S.bas){S.bas=iso(bugun());kay('bas')}
 const b=tar(S.bas),son=tar('2027-01-12'),gun={},don=d=>iso(d),art=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
 const kap=s=>/12-31|01-01/.test(s)?2:3;const ko=(s,m)=>(gun[s]||[]).length<m;
 sirali(g).forEach(id=>{const t=tarih(id),e=t?art(tar(t),-1):son;let en=e<b?b:e;if(t&&tar(t)<b)return;
  const P=provalar(id),I=[['k0','Konu özetlerini oku, eksiğini işaretle'],['p0',(P.length>1?'Prova A':'Prova 1')+' · sınav gibi çöz'],['e','Zorlandığın konuları tekrar et'],['p1',(P.length>1?'Prova B':'Prova 2')+' · süre tut'],['s','Son tekrar: Tekrar Defteri ve son prova']];
  let d=en;for(let i=I.length-1;i>=0;i--){const is={id,t:id+'.'+I[i][0],ad:I[i][1],r:I[i][0]};
   if(i===I.length-1){(gun[don(d)]=gun[don(d)]||[]).push(is);d=art(d,-1);continue}
   let x=d,k=null;while(x>=b){if(ko(don(x),kap(don(x)))){k=x;break}x=art(x,-1)}
   if(!k){x=d;while(x>=b){if(ko(don(x),4)){k=x;break}x=art(x,-1)}}
   if(!k)continue;(gun[don(k)]=gun[don(k)]||[]).push(is);d=art(k,-1)}});
 /* boş günlere, sonraki kalabalık günlerden görev çek (ders içi sıra bozulmaz) */
 for(let x=new Date(b);x<=son;x=art(x,1)){const s=don(x);if((gun[s]||[]).length)continue;const G=Object.keys(gun).filter(y=>y>s).sort();let al=null;const gor=new Set;
  for(const y of G){if(gun[y].length>1){const j=gun[y].findIndex(q=>q.r!=='s'&&!gor.has(q.id));if(j>=0){al=gun[y].splice(j,1)[0];break}}gun[y].forEach(q=>gor.add(q.id))}
  if(!al)break;gun[s]=[al]}return gun}
