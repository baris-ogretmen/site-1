/* ===== MANTIK — Uyanan Meydan bulmaca motoru (saf hesap, ekrandan bağımsız) =====
   Bölüm: {w,h,g:[hücre→taş no], s:[taş sayıları]|null, H:[hedefler], elele, tam}
   Hedef: {t:'s',c:[[x,y]…],d:döner mi,a:ayna mı,k:ölçek,gz:gizli mi} · {t:'t',n:taş sayısı(0=serbest),s:toplam} · {t:'c',a:alan,p:çevre} */
const M=(function(){
  function rng(t){let a=(t>>>0)||1;return()=>{a|=0;a=a+0x6D2B79F5|0;let x=Math.imul(a^a>>>15,1|a);x=x+Math.imul(x^x>>>7,61|x)^x;return((x^x>>>14)>>>0)/4294967296;};}
  function tohum(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619);}return h>>>0;}
  const norm=c=>{const mx=Math.min(...c.map(p=>p[0])),my=Math.min(...c.map(p=>p[1]));return c.map(p=>[p[0]-mx,p[1]-my]).sort((a,b)=>a[1]-b[1]||a[0]-b[0]);};
  const anah=c=>norm(c).map(p=>p.join()).join(';');
  const don=c=>norm(c.map(([x,y])=>[-y,x]));
  const ayna=c=>norm(c.map(([x,y])=>[-x,y]));
  const olcek=(c,k)=>k>1?norm(c.flatMap(([x,y])=>{const r=[];for(let i=0;i<k;i++)for(let j=0;j<k;j++)r.push([x*k+i,y*k+j]);return r;})):norm(c);
  function yonler(h){let c=olcek(h.c,h.k||1);if(h.a)c=ayna(c);const l=[c],g=new Set([anah(c)]);if(h.d)for(let i=0;i<3;i++){c=don(c);const a=anah(c);if(!g.has(a)){g.add(a);l.push(c);}}return l;}
  /* tür adı: dönmüş ve aynalı hâlleri aynı canlı sayılır */
  function turAnah(c){let en=null;for(let m=0;m<2;m++){let q=m?ayna(c):norm(c);for(let i=0;i<4;i++){const a=anah(q);if(en===null||a<en)en=a;q=don(q);}}return en;}
  function cevre(cells){const s=new Set(cells.map(p=>p.join()));let n=0;for(const[x,y]of cells)for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]])if(!s.has((x+a)+','+(y+b)))n++;return n;}
  function bilgi(L){ if(L._b)return L._b;
    const n=Math.max(...L.g)+1,h=Array.from({length:n},()=>[]),kom=new Array(n).fill(0);
    L.g.forEach((t,i)=>h[t].push([i%L.w,Math.floor(i/L.w)]));
    L.g.forEach((t,i)=>{const x=i%L.w,y=Math.floor(i/L.w);if(x+1<L.w){const u=L.g[i+1];if(u!==t){kom[t]|=1<<u;kom[u]|=1<<t;}}if(y+1<L.h){const u=L.g[i+L.w];if(u!==t){kom[t]|=1<<u;kom[u]|=1<<t;}}});
    const b={n,h,kom,alan:h.map(x=>x.length)};Object.defineProperty(L,'_b',{value:b,enumerable:false});return b;}
  const maske=l=>l.reduce((a,b)=>a|1<<b,0);
  const liste=m=>{const l=[];for(let i=0;i<31;i++)if(m>>>i&1)l.push(i);return l;};
  const hucre=(L,m)=>liste(m).flatMap(i=>bilgi(L).h[i]);
  function komsu(L,m){const b=bilgi(L);let k=0;for(const i of liste(m))k|=b.kom[i];return k&~m;}
  function bagli(L,m){if(!m)return false;const b=bilgi(L);let g=m&-m,o=0;while(g!==o){o=g;for(const i of liste(g))g|=b.kom[i]&m;}return g===m;}
  function uyar(L,h,m){ if(!m)return false;
    if(h.t==='s'){const a=anah(hucre(L,m));return yonler(h).some(c=>anah(c)===a);}
    if(!bagli(L,m))return false;const l=liste(m);
    if(h.t==='t')return(!h.n||l.length===h.n)&&l.reduce((a,i)=>a+L.s[i],0)===h.s;
    const c=hucre(L,m);return c.length===h.a&&cevre(c)===h.p;}
  function adaylar(L,h){const b=bilgi(L),r=new Set();
    if(h.t==='s'){for(const c of yonler(h)){const W=Math.max(...c.map(p=>p[0])),Y=Math.max(...c.map(p=>p[1]));
        for(let oy=0;oy+Y<L.h;oy++)for(let ox=0;ox+W<L.w;ox++){let m=0;for(const[x,y]of c)m|=1<<L.g[(oy+y)*L.w+ox+x];let a=0;for(const i of liste(m))a+=b.alan[i];if(a===c.length)r.add(m);}}
      return[...r];}
    const gor=new Set(),lim=h.t==='t'?(m,t,n)=>t<=h.s&&(!h.n||n<=h.n):(m,t)=>t<=h.a,deg=h.t==='t'?i=>L.s[i]:i=>b.alan[i];
    const y=[];for(let i=0;i<b.n;i++){const t=deg(i);if(lim(1<<i,t,1))y.push([1<<i,t,1]);}
    while(y.length){const[m,t,n]=y.pop();if(gor.has(m))continue;gor.add(m);if(uyar(L,h,m))r.add(m);
      for(const i of liste(komsu(L,m))){const t2=t+deg(i);if(lim(0,t2,n+1)&&!gor.has(m|1<<i))y.push([m|1<<i,t2,n+1]);}if(gor.size>60000)break;}
    return[...r];}
  const hAnah=h=>h.t==='s'?'s'+[h.d?1:0,h.a?1:0,h.k||1]+yonler(h).map(anah).sort()[0]:JSON.stringify(h);
  /* sabit: {hedefNo:maske} önceden uyanmış canlılar. Çözümleri döndürür (en çok lim). */
  function coz(L,lim,sabit){sabit=sabit||{};lim=lim||2;const n=L.H.length,A=L.H.map((h,i)=>sabit[i]?[sabit[i]]:adaylar(L,h)),k=L.H.map(hAnah),sol=[],dolu=(bilgi(L).n>=31?0x7fffffff:(1<<bilgi(L).n)-1);
    const sira=[...Array(n).keys()].sort((a,b)=>A[a].length-A[b].length||a-b);const sec=new Array(n).fill(0),gor=new Set();
    (function git(d,kul){if(sol.length>=lim)return;if(d===n){if(L.tam&&kul!==dolu)return;if(L.elele&&!(komsu(L,sec[0])&sec[1]))return;
        const im=sec.map((m,i)=>k[i]+':'+m).sort().join('|');if(gor.has(im))return;gor.add(im);sol.push(sec.slice());return;}
      const i=sira[d];for(const m of A[i])if(!(m&kul)){sec[i]=m;git(d+1,kul|m);if(sol.length>=lim)return;}sec[i]=0;})(0,0);
    return{sol,A};}
  /* ---------- üretici ---------- */
  function buyut(r,bos,w,h,alan){const l=[...bos];if(!l.length)return null;const s=[l[Math.floor(r()*l.length)]],k=new Set(s);
    while(s.length<alan){const a=[];for(const i of s){const x=i%w,y=Math.floor(i/w);for(const[p,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const u=x+p,v=y+q,j=v*w+u;if(u>=0&&v>=0&&u<w&&v<h&&bos.has(j)&&!k.has(j))a.push(j);}}
      if(!a.length)return null;const j=a[Math.floor(r()*a.length)];s.push(j);k.add(j);}return s;}
  const TAS=[[1,1,2],[1,2,5],[2,1,5],[2,2,2.2],[3,1,2.4],[1,3,2.4]];
  function dose(r,bolge,w,g,no,tas){const b=new Set(bolge);while(b.size){const l=[...b].sort((x,y)=>x-y),i=l[0],x=i%w,y=Math.floor(i/w);const ol=[];
      for(const[a,c,p]of tas||TAS){let ok=true;for(let v=0;v<c&&ok;v++)for(let u=0;u<a;u++)if(x+u>=w||!b.has((y+v)*w+x+u)){ok=false;break;}if(ok)ol.push([a,c,p]);}
      let t=r()*ol.reduce((q,o)=>q+o[2],0),s=ol[0];for(const o of ol){t-=o[2];if(t<=0){s=o;break;}}
      for(let v=0;v<s[1];v++)for(let u=0;u<s[0];u++){const j=(y+v)*w+x+u;b.delete(j);g[j]=no;}no++;}return no;}
  /* p:{kural,duz,w,h,n,al:[enaz,ençok],don,zor} */
  function dene(r,p){const{w,h}=p,bos=new Set(Array.from({length:w*h},(_,i)=>i)),B=[];const K=p.kural;
    if(K==='olcek'){const W=Math.floor(w/2),Y=Math.floor(h/2),ox=r()<.5?0:w-2*W,oy=r()<.5?0:h-2*Y;const kb=new Set(Array.from({length:W*Y},(_,i)=>i));
      for(let i=0;i<p.n;i++){const c=buyut(r,kb,W,Y,p.al[0]+Math.floor(r()*(p.al[1]-p.al[0]+1)));if(!c)return null;c.forEach(j=>kb.delete(j));
        const f=c.flatMap(j=>{const x=j%W*2+ox,y=Math.floor(j/W)*2+oy;return[[0,0],[1,0],[0,1],[1,1]].map(([a,b])=>(y+b)*w+x+a);});f.forEach(j=>bos.delete(j));B.push([f,c.map(j=>[j%W,Math.floor(j/W)])]);}}
    else if(K==='tam'){let kal=w*h;for(let i=0;i<p.n;i++){const son=i===p.n-1;if(son){const l=[...bos];if(l.length<p.al[0]||l.length>p.al[1]+3)return null;const c=buyut(r,bos,w,h,l.length);if(!c)return null;B.push([c]);bos.clear();}
        else{const c=buyut(r,bos,w,h,Math.max(p.al[0],Math.min(p.al[1],Math.round(kal/(p.n-i)+(r()*3-1.5)))));if(!c)return null;kal-=c.length;c.forEach(j=>bos.delete(j));B.push([c]);}}}
    else for(let i=0;i<p.n;i++){let c;const al=p.al[0]+Math.floor(r()*(p.al[1]-p.al[0]+1));
        if(K==='elele'&&i===1){c=null;for(let q=0;q<12&&!c;q++){const d=buyut(r,bos,w,h,al);if(d&&d.some(j=>B[0][0].some(k=>Math.abs(j%w-k%w)+Math.abs(Math.floor(j/w)-Math.floor(k/w))===1)))c=d;}}
        else c=buyut(r,bos,w,h,al);if(!c)return null;c.forEach(j=>bos.delete(j));B.push([c]);}
    const g=new Array(w*h).fill(-1);let no=0;const son=[];
    for(const b of B){const a=no;no=dose(r,b[0],w,g,no,p.tas);son.push([a,no]);if(K!=='olcek'&&b[0].length>2&&no-a<2)return null;}
    no=dose(r,[...bos],w,g,no,p.tas);if(no>30)return null;
    const yn=new Array(no).fill(-1);let q=0;for(let i=0;i<g.length;i++)if(yn[g[i]]<0)yn[g[i]]=q++;
    const L={w,h,g:g.map(t=>yn[t]),s:null,H:[]};
    if(K==='elele')L.elele=1;if(K==='tam')L.tam=1;
    if(K==='toplam'){const al=bilgi(L).alan;L.s=p.duz===0?al.slice():al.map(()=>1+Math.floor(r()*p.enb));}
    B.forEach((b,i)=>{const c=norm((b[1]||b[0].map(j=>[j%w,Math.floor(j/w)])));
      if(K==='toplam'){let s=0;const l=[];for(let t=son[i][0];t<son[i][1];t++)l.push(yn[t]);for(const t of l)s+=L.s[t];L.H.push({t:'t',n:p.duz===0?0:l.length,s});}
      else if(K==='cevre')L.H.push({t:'c',a:c.length,p:cevre(c)});
      else{const o={t:'s',c};if(K==='ayna')o.c=ayna(c);if(K==='ayna')o.a=1;if(K==='olcek')o.k=2;if(K==='gizli')o.gz=1;if(p.don){o.d=1;let k=1+Math.floor(r()*3);while(k--)o.c=don(o.c);}L.H.push(o);}});
    if(K==='ayna'&&!L.H.every(o=>{const x=yonler(o);return!yonler({...o,a:0}).some(c=>x.some(z=>anah(z)===anah(c)));}))return null;
    if(p.don&&K!=='ayna'&&!L.H.some(o=>yonler(o).length>1))return null;
    if(L.H.some(o=>o.t==='c'&&o.a===1))return null;
    return L;}
  function zorluk(L,A){return A.reduce((a,l)=>a+Math.log2(l.length),0)+Math.max(0,L.H.length-1)*.7;}
  function uret(p,r,tur){let en=null,ef=1e9;for(let i=0;i<(tur||400);i++){const L=dene(r,p);if(!L)continue;const c=coz(L,p.cok?400:2);if(!c.sol.length||(!p.cok&&c.sol.length!==1))continue;
      if(L.elele&&coz({...L,elele:0},2).sol.length<2)continue; /* el ele kuralı gerçekten işe yarasın */
      const f=Math.abs(zorluk(L,c.A)-p.zor);if(f<ef){ef=f;en=L;if(f<.25)break;}}return en;}
  /* dünya d (0..7), düzey z (0 Minik,1 Orta,2 Usta), bölüm b (0..7; sonsuzda daha büyük olabilir) */
  const KURAL=['bul','don','ayna','elele','toplam','olcek','cevre','tam'];
  /* testere dişi: her tırmanıştan sonra bir nefes */
  const EGRI=[0,.22,.45,.3,.6,.8,.45,1];
  function ayar(d,z,b){const e=EGRI[Math.min(b,7)],q=(a,c)=>Math.round(a+(c-a)*e);let K=KURAL[d];if(d===6&&z===0)K='gizli';
    const p={kural:K,duz:z,zor:0,don:0};
    p.w=[q(4,5),q(5,6),q(6,8)][z];p.h=[q(4,5),q(5,6),q(6,7)][z];p.n=[q(1,3),q(2,3),q(3,4)][z];p.al=[[2,4],[3,6],[4,7]][z];p.zor=[.8+e*2.4,2+e*3.5,4+e*5][z];
    if(b===0&&z===0)p.n=1;
    if(K==='don'){p.don=1;}
    if(K==='ayna'){p.al=[[4,5],[4,6],[5,7]][z];p.don=z===2?1:0;p.n=[q(1,2),q(2,3),q(2,4)][z];}
    if(K==='elele'){p.n=[2,q(2,3),q(3,4)][z];if(z===2)p.don=1;}
    if(K==='toplam'){p.enb=z===1?5:9;p.al=[[2,4],[3,6],[4,7]][z];p.n=[q(1,2),q(2,3),q(2,3)][z];p.cok=z===0?1:0;if(z===2){p.w=q(5,6);p.h=6;p.tas=[[1,1,1],[1,2,5],[2,1,5],[2,2,3],[3,1,3],[1,3,3]];}}
    if(K==='olcek'){p.w=[q(4,6),q(6,6),q(6,8)][z];p.h=[4,q(5,6),q(6,8)][z];p.al=[[1,2],[2,3],[3,4]][z];p.n=[q(1,2),q(2,2),q(2,3)][z];if(z===2)p.don=1;p.tas=[[1,1,1],[1,2,5],[2,1,5],[2,2,4],[3,1,3],[1,3,3],[3,2,2],[2,3,2]];p.zor=[.6+e*1.4,1.4+e*1.6,2+e*2.6][z];}
    if(K==='cevre'){p.w=[5,5,q(5,6)][z];p.h=[5,q(4,5),q(5,5)][z];p.n=[2,q(1,2),2][z];p.al=[[3,5],[3,6],[4,8]][z];p.zor=1.5+e*4;p.tas=[[1,1,1.4],[1,2,5],[2,1,5],[2,2,3],[3,1,3],[1,3,3]];}
    if(K==='gizli'){p.n=q(1,2);p.al=[2,4];}
    if(K==='tam'){p.w=[q(4,5),q(5,6),q(6,7)][z];p.h=[4,q(4,5),q(5,7)][z];p.n=[q(3,4),q(4,5),q(5,7)][z];p.al=[[3,6],[3,7],[4,8]][z];p.don=z?1:0;p.zor=[1+e*2.6,3+e*4,5+e*6][z];}
    return p;}
  function yap(d,z,b,t,tur){const r=rng(tohum(d+'/'+z+'/'+b+'/'+t));for(let k=0;k<6;k++){const p=ayar(d,z,b);const L=uret(p,r,tur);if(L){L.d=d;return L;}}return null;}
  /* çocuğun çizdiği canlıları (liste) meydana saklar; tek çözümlü yer arar */
  function sakla(liste_,r,donsun){const L0=liste_.map(norm),top=L0.reduce((a,c)=>a+c.length,0);let yedek=null;
    for(let t=0;t<1500;t++){const enb=Math.max(...L0.map(c=>Math.max(...c.flat())+1)),k=Math.max(enb+(t%3?1:0),Math.ceil(Math.sqrt(top*(t<700?2.3:2.8))),5);const w=Math.min(8,k),h=Math.min(8,k),g=new Array(w*h).fill(-1),bos=new Set(Array.from({length:w*h},(_,i)=>i));let ok=true;const B=[];
      for(const c of L0){let q=c,n=donsun?Math.floor(r()*4):0;while(n--)q=don(q);const qw=Math.max(...q.map(p=>p[0]))+1,qh=Math.max(...q.map(p=>p[1]))+1;let kon=null;for(let y=0;y<14&&!kon;y++){if(qw>w||qh>h)break;const ox=Math.floor(r()*(w-qw+1)),oy=Math.floor(r()*(h-qh+1)),ic=q.map(([a,b])=>(b+oy)*w+a+ox);if(ic.every(i=>bos.has(i)))kon=ic;}if(!kon){ok=false;break;}kon.forEach(i=>bos.delete(i));B.push(kon);}
      if(!ok)continue;let no=0;for(const b of B)no=dose(r,b,w,g,no);no=dose(r,[...bos],w,g,no);if(no>30)continue;
      const yn=[];let z=0;for(const a of g)if(yn[a]===undefined)yn[a]=z++;const L={w,h,g:g.map(a=>yn[a]),s:null,H:L0.map(c=>donsun?{t:'s',c,d:1}:{t:'s',c})};if(coz(L,2).sol.length===1)return L;yedek=yedek||L;if(t>900)return yedek;}return yedek;}
  const C36='0123456789abcdefghijklmnopqrstuvwxyz';
  /* sıkı yazım: w h | taşlar | sayılar | hedefler | bayrak */
  function yaz(L){const h=L.H.map(o=>o.t==='s'?'s'+((o.d?1:0)|(o.a?2:0)|(o.k===2?4:0)|(o.gz?8:0)).toString(16)+o.c.map(p=>C36[p[0]]+C36[p[1]]).join(''):o.t==='t'?'t'+o.n+'-'+o.s:'c'+o.a+'-'+o.p);
    return[''+L.w+L.h,L.g.map(i=>C36[i]).join(''),L.s?L.s.join(''):'',h.join('.'),(L.elele?'e':'')+(L.tam?'t':'')].join('_');}
  function oku(m){try{const[a,g,s,h,b]=String(m).split('_');const w=+a[0],y=+a[1];if(!(w>=2&&w<=9&&y>=2&&y<=9)||g.length!==w*y||!/^[0-9a-u]+$/.test(g))return null;
      const L={w,h:y,g:[...g].map(c=>C36.indexOf(c)),s:s?[...s].map(Number):null,H:h.split('.').map(o=>{if(o[0]==='s'){const f=parseInt(o[1],16),c=[];for(let i=2;i+1<o.length;i+=2)c.push([C36.indexOf(o[i]),C36.indexOf(o[i+1])]);const r={t:'s',c};if(f&1)r.d=1;if(f&2)r.a=1;if(f&4)r.k=2;if(f&8)r.gz=1;return r;}
        const[x,z]=o.slice(1).split('-').map(Number);return o[0]==='t'?{t:'t',n:x,s:z}:{t:'c',a:x,p:z};})};
      if(b&&b.includes('e'))L.elele=1;if(b&&b.includes('t'))L.tam=1;const n=Math.max(...L.g)+1;for(let i=0;i<n;i++)if(!L.g.includes(i))return null;if(L.s&&L.s.length!==n)return null;
      if(!L.H.length||L.H.some(o=>o.t==='s'&&(!o.c.length||o.c.length>64||o.c.some(p=>p[0]<0||p[1]<0))))return null;return L;}catch(e){return null;}}
  return{rng,tohum,norm,anah,don,ayna,olcek,yonler,turAnah,cevre,bilgi,maske,liste,hucre,komsu,bagli,uyar,adaylar,coz,yap,ayar,sakla,yaz,oku,zorluk,KURAL};
})();
if(typeof module!=='undefined')module.exports=M;
