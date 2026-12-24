/* eski tablet ve tahtalar için */
if(!Element.prototype.replaceChildren)Element.prototype.replaceChildren=function(...c){while(this.firstChild)this.removeChild(this.firstChild);this.append(...c)};
/* ============================================================
   SINIF ATÖLYELERİ (v2) · 1–8. sınıf · istasyon motoru
   İçerik: _gelistirme/yz-atolye/icerik/*.json → VERI
   ============================================================ */
const YZ=(()=>{
const el=(t,o,...c)=>{const e=document.createElement(t);for(const k in o||{}){const v=o[k];if(k==='cls')e.className=v;else if(k==='html')e.innerHTML=v;else if(k.startsWith('on'))e[k]=v;else if(k==='stil')e.style.cssText=v;else if(k.startsWith('aria-')&&v!=null)e.setAttribute(k,v);else if(v!==false&&v!=null)e.setAttribute(k,v===true?'':v)}c.flat().forEach(x=>x!=null&&x!==false&&e.append(x));if(t==='button')e.type='button';return e};
const kar=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const PAD={baslik:['🔤','Başlık'],resim:['🖼️','Resim'],yazi:['📝','Yazı'],dugme:['🔘','Düğme'],menu:['☰','Menü'],link:['🔗','Bağlantı'],liste:['📋','Liste'],altbilgi:['📎','Alt bilgi'],arama:['🔎','Arama kutusu'],kod:['⌨️','Kod'],soru:['❓','Soru kartı']};
const PNE={baslik:'Başlık, sitenin adını söyler. Gelen ilk onu okur.',resim:'Resim, konuyu bir bakışta gösterir.',yazi:'Yazı, bilgi verir.',dugme:'Düğmeye basınca bir şey olur.',menu:'Menü, sitenin bütün sayfalarını gösterir. Kimse kaybolmaz.',link:'Bağlantı, başka bir sayfaya götürür.',liste:'Liste, bilgileri alt alta sıralar. Okumak kolaylaşır.',altbilgi:'Alt bilgi, en altta durur. Siteyi kimin hazırladığını ya da kaynağı yazar.',arama:'Arama kutusu, aradığını yazıp bulmanı sağlar.',soru:'Soru kartı, ziyaretçiyi düşündürür. Site ona cevap verir.'};
const FAZ={baslik:'Yeni sayfam',resim:'⭐',yazi:'Bugün hava güzel.',dugme:'Tıkla',menu:'Ana Sayfa|Hakkında',link:'Devamını oku',liste:'Birinci|İkinci',altbilgi:'Son güncelleme: bugün',arama:'Sitede ara'};
let EK='',ILR={},SN=0,I=null,TN=0;
const kay=()=>yaz('yzs'+EK,ILR);
/* ses */
const temiz=t=>String(t).replace(/<[^>]+>/g,' ').replace(/[\p{Extended_Pictographic}\u{FE0F}\u{200D}]/gu,'').replace(/\s+/g,' ').trim();
function sus(){try{speechSynthesis.cancel()}catch(e){}}
function oku2(t){if(!sesAcik||!window.speechSynthesis)return;try{sus();const u=new SpeechSynthesisUtterance(temiz(t));u.lang='tr-TR';u.rate=SN<3?.88:1;const v=speechSynthesis.getVoices().find(x=>/^tr/i.test(x.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
const kendi=t=>{if(SN&&SN<3)oku2(t)};
function konfeti(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const k=el('div',{cls:'konf','aria-hidden':'true'});for(let n=0;n<26;n++)k.append(el('i',{stil:`left:${Math.random()*100}%;animation-delay:${Math.random()*.5}s`},['🎉','⭐','🎈','✨'][n%4]));document.body.append(k);setTimeout(()=>k.remove(),2600)}
const ROBI='<svg class="robi" viewBox="0 0 100 100" aria-hidden="true"><path d="M50 8v12" stroke="#ffd166" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="8" r="6" fill="#ff8a5c"/><rect x="16" y="20" width="68" height="50" rx="18" fill="#ece8f9"/><rect x="25" y="30" width="50" height="28" rx="13" fill="#231c42"/><circle cx="40" cy="43" r="5.5" fill="#7ff0d0"/><circle cx="60" cy="43" r="5.5" fill="#7ff0d0"/><path d="M43 52q7 5 14 0" stroke="#7ff0d0" stroke-width="3" fill="none" stroke-linecap="round"/><rect x="28" y="74" width="44" height="20" rx="9" fill="#b9afd6"/><circle cx="50" cy="84" r="4" fill="#ff8a5c"/></svg>';
const robiDe=t=>el('div',{cls:'soz',html:ROBI+'<p>'+esc(t)+'</p>'});
/* site parçası çizimi */
function parca(p,ic,o){o=o||{};const d=el('div',{cls:'pr '+p}),b=String(ic).split('|');
 if(p==='menu')b.forEach(x=>d.append(el('span',0,x)));else if(p==='liste')d.append(el('ul',0,b.map(x=>el('li',0,x))));else if(p==='dugme'||p==='link'||p==='arama')d.append(el('span',0,(p==='arama'?'🔎 ':'')+ic));else d.textContent=ic;return d}
function pencere(adres,renk,ic){return el('div',{cls:'pen'},el('div',{cls:'cb','aria-hidden':'true'},el('u'),el('u'),el('u'),el('s',0,adres)),el('div',{cls:'sy',stil:'background:'+(renk||'#fff')},ic))}
/* sürükle ya da dokun */
function surukle(e,sec,birak,dokun){e.classList.add('sur');let x0,y0,k=null,b=false,bitti=0;
 const son=ev=>{if(!b)return;b=false;if(k){k.remove();k=null;bitti=Date.now();const h=ev.type==='pointerup'&&document.elementsFromPoint(ev.clientX,ev.clientY).map(q=>q.closest&&q.closest(sec)).find(Boolean);if(h)birak(h,ev)}};
 e.addEventListener('pointerdown',ev=>{if(ev.button)return;b=true;x0=ev.clientX;y0=ev.clientY;try{e.setPointerCapture(ev.pointerId)}catch(x){}});
 e.addEventListener('pointermove',ev=>{if(!b)return;if(!k&&Math.hypot(ev.clientX-x0,ev.clientY-y0)>10){k=e.cloneNode(true);k.className=e.className+' ucan';k.style.width=e.offsetWidth+'px';document.body.append(k)}if(k){k.style.left=ev.clientX+'px';k.style.top=ev.clientY+'px'}});
 e.addEventListener('pointerup',son);e.addEventListener('pointercancel',son);
 e.addEventListener('click',()=>{if(Date.now()-bitti<350)return;dokun()})}
/* ---------- ekranlar ---------- */
const hub=el('div',{id:'hub'});
function ust(ad,alt,ek){return el('div',{cls:'ust'},el('div',0,el('h2',0,ad,alt?el('small',0,alt):null)),ek||null)}
function alt(...b){return el('nav',{cls:'alt'},b)}
const dg=(t,f,c,o)=>el('button',{...(o||{}),cls:c||'',onclick:f},t);
function ekran(...c){sus();hub.className=SN&&SN<3?'k12':'';hub.replaceChildren(...c.filter(Boolean));const y=hub.querySelector('.ust h2');if(y){y.tabIndex=-1;y.style.outline='none';y.focus({preventScroll:true})}}
const ayarla=()=>$('#bay').click();
const IS=n=>VERI.s[n].istasyonlar,bitt=i=>!!(ILR[i.id]&&ILR[i.id].b),kurB=n=>!!(ILR['kur'+n]&&ILR['kur'+n].b);
const say=n=>IS(n).filter(bitt).length+(kurB(n)?1:0);
function mini(n){const k=(x,y,w,h,f,r)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r||3}" fill="${f}"/>`,Z=['#ffd9a8','#ffc7b3','#ffe08a','#bfe8c6','#b8e0f5','#c9d2ff','#e0c9ff','#ffc4dd'][n-1],K='#231c42',V='#e8683a',M='#4a3aa0';
 let s=k(0,0,220,92,Z,0)+k(18,12,184,84,'#fff',8)+k(18,12,184,12,'#d9d2ec',6)+`<circle cx="27" cy="18" r="2.4" fill="${V}"/><circle cx="35" cy="18" r="2.4" fill="#e0a92e"/><circle cx="43" cy="18" r="2.4" fill="#3c9d63"/>`;
 if(n===1)s+=k(66,32,88,10,K)+k(88,48,44,30,V,8);if(n===2)s+=k(66,30,88,9,K)+k(60,45,36,30,V,8)+k(106,50,56,5,'#b9afd6')+k(106,60,44,12,M,6);if(n===3)s+=k(28,29,164,9,K)+k(40,44,40,32,V,8)+k(92,46,80,5,'#b9afd6')+k(92,55,80,5,'#b9afd6')+k(92,65,38,11,M,5);
 if(n===4)s+=k(28,29,164,9,K)+[0,1,2].map(i=>k(30+i*55,44,48,26,[V,M,'#3c9d63'][i],6)).join('')+k(30,75,158,5,'#b9afd6');
 if(n===5)s+=['&lt;h1&gt;','&lt;p&gt;','&lt;ul&gt;'].map((t,i)=>`<text x="${30+i*10}" y="${40+i*17}" font-family="monospace" font-weight="700" font-size="13" fill="${[V,M,'#2c7d4c'][i]}">${t}</text>`+k(84+i*10,32+i*17,84-i*10,7,'#d9d2ec')).join('');
 if(n===6)s+=k(18,24,184,72,'#fff2e8',0)+k(28,32,60,48,V,10)+k(98,32,42,48,M,10)+k(150,32,42,48,'#e0a92e',10)+`<path d="M40 70l14-18 10 10 8-8 10 16z" fill="#fff"/>`;
 if(n===7)s+=k(18,24,92,72,'#1b1635',0)+[0,1,2,3].map(i=>k(26+(i%2)*8,33+i*12,[60,46,56,30][i],5,['#ffd166','#7ff0d0','#ff8a5c','#cfc6f2'][i])).join('')+k(126,36,60,16,M,8)+`<path d="M160 50l18 26-10-1-5 9z" fill="${K}"/>`;
 if(n===8)s+=k(28,29,164,8,K)+k(28,42,70,40,V,8)+k(106,42,86,6,'#b9afd6')+k(106,52,86,6,'#b9afd6')+k(106,64,40,16,M,6)+k(152,64,40,16,'#3c9d63',6)+`<path d="M52 62l8 9 17-19" stroke="#fff" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
 return `<svg class="mini" viewBox="0 0 220 92" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${s}</svg>`}
function sinifim(){const o=ogr(),n=o&&parseInt(o.sinif);return n>=1&&n<=8?n:0}
const arka=v=>{$('#menu').inert=v;$('#altbar').inert=v};
function ana(){hub.hidden=false;arka(true);SN=0;I=null;const ben=sinifim();
 ekran(el('div',{cls:'govde',stil:'padding-top:max(16px,env(safe-area-inset-top))'},el('div',{cls:'icrk'},
  el('div',{cls:'giris'},el('h1',0,'Yapay Zekâ Atölyesi'),el('p',0,'Sınıfını seç, istasyonları gez, sonunda kendi siteni kur. Robi yardım eder, son kararı sen verirsin.')),
  el('div',{cls:'snf'},[1,2,3,4,5,6,7,8].map(n=>{const t=IS(n).length+1;return el('button',{cls:n===ben?'ben':'',onclick:()=>sinif(n),html:mini(n)+`<div class="yz"><b>${n}. Sınıf</b><span>${esc(VERI.s[n].slogan)}</span><em>${n===ben?'Senin sınıfın · ':''}${say(n)} / ${t} tamam</em></div>`})})),
  el('button',{cls:'genis',onclick:eski,html:'<i>🧠</i><b>Kendi Modelini Eğit</b><span>5–8. sınıf için altı istasyon: çizerek eğit, karar ağacı, kelime tahmini, yapay nöron, yanlı veri, güvenli kullanım.</span>'}))),
  alt(dg('📁 Sitelerim',()=>KUR.liste(ana),'ana'),dg('⚙️ Ayarlar',ayarla),dg('❔ Yardım',yardim),dg('🏠 Siteye Dön',don)))}
function eski(){hub.hidden=true;arka(false);sus();if(!oku(KEY0+'_hos',0)){yaz(KEY0+'_hos',1);$('#dyr').showModal()}}
function yardim(){pencereAc('Yapay Zekâ Atölyesi',el('ol',{html:'<li><b>Sınıfını seç.</b> Her sınıfın istasyonları farklıdır.</li><li><b>İstasyonları gez.</b> Sırayla gitmek kolay olur, istersen istediğinden başla.</li><li><b>Sitemi Kur.</b> Öğrendiğin parçalarla kendi siteni yap.</li><li><b>Göster ya da indir.</b> Siten internete çıkmaz; yalnız bu cihazda durur.</li><li><b>Kişisel bilgi yazma.</b> Soyadı, adres, telefon ve okul adı sende kalsın.</li>'}),el('p',{cls:'msj',stil:'margin-top:12px'},'Robi gerçek bir yapay zekâ sohbeti değildir. “Örnekle öğret” istasyonunda tahminini gerçekten senin örneklerinden hesaplar; öbür sayfaları önceden hazırlanmıştır. İstem istasyonundaki usta da kurallarla çalışan bir taklittir.'))}
function pencereAc(bas,...ic){const d=el('dialog',0,el('h2',0,bas),ic,el('div',{cls:'dug'},el('button',{cls:'ana','data-kapat':''},'Tamam')));document.body.append(d);d.addEventListener('close',()=>d.remove());d.showModal();return d}
function sinif(n){hub.hidden=false;arka(true);SN=n;I=null;const L=IS(n),kt=KUR.ad(n);
 ekran(ust(n+'. Sınıf Atölyesi',VERI.s[n].slogan),el('div',{cls:'govde'},el('div',{cls:'icrk yol'},
  L.map((i,k)=>el('button',{cls:'dur',onclick:()=>istasyon(i),html:`<i>${i.ik}</i><b>${k+1}. ${esc(i.ad)}</b><span>${esc(i.kisa)}</span>${bitt(i)?'<em aria-label="tamam">✓</em>':''}`})),
  el('button',{cls:'dur kur',onclick:()=>KUR.basla(n),html:`<i>🏗️</i><b>Sitemi Kur</b><span>${esc(kt)}</span>${kurB(n)?'<em aria-label="tamam">✓</em>':''}`}),
  n>4?el('button',{cls:'dur',onclick:eski,html:'<i>🧠</i><b>Kendi Modelini Eğit</b><span>Yapay zekâ nasıl öğrenir? Altı istasyonda kendin dene.</span>'}):null)),
  alt(dg('◀ Sınıflar',ana),dg('📁 Sitelerim',()=>KUR.liste(()=>sinif(n))),dg('⚙️ Ayarlar',ayarla)));
 kendi(n+'. sınıf atölyesi. '+VERI.s[n].slogan)}
/* ---------- istasyon çatısı ---------- */
let X=null;
function istasyon(i,t){I=i;const r=ILR[i.id]=ILR[i.id]||{};r.t=Array.isArray(r.t)?r.t:[];TN=t!=null?t:Math.max(0,i.turlar.findIndex((_,k)=>!r.t[k]));tur()}
function tur(){const T=I.turlar[TN],r=ILR[I.id];
 const nok=el('div',{cls:'nok','aria-hidden':'true'},I.turlar.map((_,k)=>el('i',{cls:(r.t[k]?'d ':'')+(k===TN?'s':'')})));
 const yon=el('div',{cls:'yon'},T.yonerge,T.istek&&I.tur!=='av'?el('span',{cls:'istek'},'📌 '+T.istek):T.istek?el('span',{cls:'istek'},'📌 Robi’den istenen: '+T.istek):null);
 const s=el('div',{cls:'sahne2'}),pi=el('div',{cls:'ic'}),p=el('div',{cls:'pnl'},pi),kodlu=I.tur==='kod'||I.tur==='istem';
 const c=X={s,p:pi,T,bit:false,
  msj(t,k){let m=pi.querySelector('.ana1');if(!m){m=el('div',{role:'status'});pi.prepend(m)}m.className='msj ana1 '+(k||'');m.textContent=t;p.scrollTop=0;if(k)kendi(t)},
  yanlis(t,e){bip([330]);if(e){e.classList.remove('salla');void e.offsetWidth;e.classList.add('salla')}c.msj(t,'tek')},
  dogru(t){bip([660,880]);if(t)c.msj(t,'iyi')},
  bitti(t){if(c.bit)return;c.bit=true;r.t[TN]=1;const hep=I.turlar.every((_,k)=>r.t[k]),ilk=hep&&!r.b;if(hep)r.b=1;kay();bip([523,659,784]);if(ilk)konfeti();[...nok.children][TN].classList.add('d');
   const son=TN===I.turlar.length-1,L=IS(SN),k=L.indexOf(I);
   pi.replaceChildren(el('div',{cls:'msj iyi',role:'status'},'⭐ '+(t||T.soz||'Tamam!')),son&&hep?el('div',{cls:'msj'},'🏗️ '+I.neden):'',
    el('div',{cls:'dug',stil:'justify-content:center'},dg('↺ Yeniden',tur),!son?dg('Devam ▶',()=>{TN++;tur()},'ana'):k<L.length-1?dg('Sıradaki istasyon ▶',()=>istasyon(L[k+1]),'ana'):dg('🏗️ Sitemi Kur',()=>KUR.basla(SN),'ana')));p.scrollTop=0;kendi((t||T.soz||'')+(son&&hep?' '+I.neden:''))}};
 ekran(ust(I.ik+' '+I.ad,(TN+1)+' / '+I.turlar.length,nok),yon,el('div',{cls:'calis'+(kodlu?' kodlu':'')},s,p),
  alt(dg('◀ Geri',()=>sinif(SN)),dg('🔊 Dinle',()=>oku2(T.yonerge+' '+(T.istek||'')+' '+(T.senaryo||''))),TN?dg('◀ Önceki',()=>{TN--;tur()}):null));
 TUR[I.tur](T,c);kendi(T.yonerge+' '+(T.istek||''))}
/* ---------- türler ---------- */
const TUR={
parca(T,c){let sec=null;const Y=T.yuvalar.map(y=>({...y,d:false}));const tep=kar(Y.map((y,k)=>({p:y.p,ic:y.ic,k})).concat((T.fazla||[]).map(p=>({p,ic:FAZ[p]||'',k:-1}))));
 const yer=(k)=>{if(!sec)return c.msj('Önce aşağıdan bir parça seç.');const y=Y[k];if(y.d)return;if(sec.p===y.p&&sec.ic===y.ic){y.d=true;tep.splice(tep.indexOf(sec),1);const p=sec.p;sec=null;ciz();if(Y.every(q=>q.d)){c.bitti((tep.length?'Sayfa hazır! '+tep.map(t=>PAD[t.p][1]).join(', ')+' artık gerekmedi. ':'Sayfa hazır! ')+(T.soz||''))}else c.dogru(PNE[p])}
  else c.yanlis(sec.p===y.p?'İpucuna bak: başka bir '+PAD[y.p][1].toLocaleLowerCase('tr')+' olmalı.':PNE[sec.p]+' Bu yuva başka bir iş istiyor.',c.s.querySelectorAll('.sy>*')[k])};
 function ciz(){c.s.replaceChildren(pencere(T.baslik,T.renk,Y.map((y,k)=>y.d?parca(y.p,y.ic):el('button',{cls:'yuva'+(sec?' acik':''),'data-yuva':k,onclick:()=>yer(k)},y.ipucu))));
  let t=c.p.querySelector('.tep');if(!t){t=el('div',{cls:'tep'});c.p.append(t)}t.replaceChildren(...tep.map(q=>{const b=el('button',{cls:q===sec?'sec2':''},PAD[q.p][0]+' '+PAD[q.p][1]+(q.ic?' · '+(q.p==='resim'?q.ic:q.ic.split('|')[0].slice(0,22)+(q.ic.length>22||q.ic.includes('|')?'…':'')):''));
   surukle(b,'[data-yuva]',h=>{sec=q;yer(+h.dataset.yuva)},()=>{sec=q===sec?null:q;ciz();if(sec)kendi(PAD[q.p][1])});return b}))}
 ciz();c.msj('Parçayı seç, sonra yerine dokun. İstersen sürükle.')},

egit(T,c){const O=T.ornekler.map(o=>({...o,c:null}));let n=0,m=0,ev=0,ys=[],faz='ogret';
 const uz=(a,b)=>a.reduce((t,v,i)=>t+(v-b[i])**2,0),tah=y=>O.slice().sort((a,b)=>uz(a.o,y.o)-uz(b.o,y.o))[0];
 const sepet=()=>el('div',{cls:'kutular'},T.gruplar.map((g,k)=>{const b=el('div',{cls:'sepet','data-kutu':k},el('b',0,g.ik+' '+g.ad),el('div',{cls:'icr'},O.filter(o=>o.c===k).map(o=>el('button',{title:'Öbür gruba taşı','aria-label':o.ad+', öbür gruba taşı',onclick:()=>{if(faz==='sina')return;o.c=1-k;bip([500]);ciz()}},o.e,el('small',0,o.ad)))));return b}));
 const koy=k=>{O[n].c=k;n++;bip([600]);if(n>=O.length)faz='hazir';ciz()};
 function ciz(){const s=c.s,p=c.p;p.replaceChildren();
  if(faz==='ogret'){const o=O[n],kt=el('div',{cls:'bkart'},el('i',0,o.e),o.ad);surukle(kt,'[data-kutu]',h=>koy(+h.dataset.kutu),()=>oku2(o.ad));s.replaceChildren(el('div',{stil:'display:grid;gap:14px;justify-items:center;width:100%'},kt,sepet()));
   c.msj(`${n+1}. örnek: “${o.ad}” hangi gruba girer? Robi senden öğreniyor.`);p.append(el('div',{cls:'iki'},T.gruplar.map((g,k)=>dg(g.ik+' '+g.ad,()=>koy(k),k?'b2':''))));if(!n);else kendi(o.ad)}
  else if(faz==='hazir'){s.replaceChildren(el('div',{stil:'display:grid;gap:12px;justify-items:center;width:100%'},robiDe('Örneklerini gördüm. Şimdi yeni kartları tahmin edeyim!'),sepet()));c.msj('Bir örnek yanlış yerdeyse üstüne dokun, öbür gruba geçer.');p.append(dg('🤖 Robi’yi sına',()=>{faz='sina';m=0;ys=[];ciz()},'ana'))}
  else if(m<T.yeni.length){const y=T.yeni[m],yk=tah(y);s.replaceChildren(el('div',{stil:'display:grid;gap:12px;justify-items:center'},el('div',{cls:'bkart'},el('i',0,y.e),y.ad),robiDe(`Bence “${T.gruplar[yk.c].ad}”. Çünkü en çok ${yk.e} ${yk.ad} örneğine benziyor.`)));kendi(y.ad+'. Bence '+T.gruplar[yk.c].ad);c.msj(`Yeni kart ${m+1} / ${T.yeni.length}. Robi doğru mu tahmin etti?`);
   const cev=d=>{const g=yk.c===y.g;if(d!==g)return c.yanlis(g?`Bir daha bak: ${y.ad} gerçekten “${T.gruplar[y.g].ad}”. Robi bildi.`:`Bir daha bak: ${y.ad} “${T.gruplar[y.g].ad}” olmalı. Robi yanıldı.`);ys.push(g);m++;bip(g?[660,880]:[400]);ciz()};p.append(el('div',{cls:'iki'},dg('👍 Doğru',()=>cev(true)),dg('👎 Yanıldı',()=>cev(false),'b2')))}
  else{const d=ys.filter(Boolean).length,ok=d===T.yeni.length;s.replaceChildren(el('div',{stil:'display:grid;gap:12px;justify-items:center;width:100%'},robiDe(`${T.yeni.length} kartın ${d} tanesini bildim.`),sepet()));if(ok)c.bitti(T.soz);else{faz='hazir';c.msj('Robi neden yanıldı? Gruplardaki örneklere bak. Yanlış yerde duran varsa üstüne dokunup taşı, sonra yeniden sına.','tek');p.append(dg('🤖 Yeniden sına',()=>{faz='sina';m=0;ys=[];ciz()},'ana'))}}}
 ciz()},

tarif(T,c){const S=T.alanlar.map(()=>null);let son=null;
 function sayfa(v){const L=T.alanlar.map((a,k)=>[a,a.sec[v[k]]]),b=t=>(L.find(q=>q[0].tur===t)||[])[1],kn=b('konu'),r=b('renk'),sy=b('sayi'),km=b('kime'),d=b('dugme');
  return pencere(kn.baslik,r?r.renk:'#fff',[...L.filter(q=>q[0].tur==='parca'&&q[1].p==='menu').map(q=>parca('menu',q[1].ic)),parca('baslik',kn.baslik),parca('resim',Array(sy?sy.n:1).fill(kn.e).join(' ')),parca('yazi',kn.yazi),km&&km.yazi?parca('yazi',km.yazi):null,...L.filter(q=>q[0].tur==='parca'&&q[1].p!=='menu').map(q=>parca(q[1].p,q[1].ic||q[1].t)),d?parca('dugme',(d.e||'')+' '+d.t):null])}
 function yap(){const uy=[],v=S.map((x,k)=>{if(x!=null)return x;uy.push(k);const n=T.alanlar[k].sec.length;let r=Math.floor(Math.random()*n);if(r===T.hedef[k])r=(r+1)%n;return r});
  const ds=v.map((x,k)=>x===T.hedef[k]);c.s.replaceChildren(sayfa(v),el('div',{cls:'krs'},T.alanlar.map((a,k)=>el('div',0,(ds[k]?'✅ ':'🔁 ')+a.ad+': '+a.sec[v[k]].t+(uy.includes(k)?' (sen söylemedin, Robi uydurdu)':ds[k]?'':' (istekte başka yazıyor)')))));
  c.s.scrollTop=0;if(ds.every(Boolean)){c.bitti('İstenen site çıktı! '+(T.soz||''));return}c.yanlis(uy.length?'Boş bıraktığını Robi kendi uydurdu. Eksik kartı seç, yeniden dene.':'İsteği bir daha oku. İşaretli yeri değiştir.')}
 const al=el('div',{stil:'display:grid;gap:10px'});c.s.append(robiDe('Ne istediğini bana kartlarla anlat. Söylemediğini uydururum!'));
 const ciz=()=>al.replaceChildren(...T.alanlar.map((a,k)=>el('div',{cls:'alan'},el('b',0,a.ad),el('div',{cls:'tep'},a.sec.map((q,j)=>dg((q.e?q.e+' ':'')+q.t,()=>{S[k]=S[k]===j?null:j;kendi(q.t);ciz()},S[k]===j?'sec2':'',{'aria-pressed':S[k]===j}))))),dg('🤖 Robi, yap!',yap,'ana'));
 ciz();c.p.append(al)},

av(T,c){const top=T.sayfa.filter(p=>p.hata).length;let bul=0;const ds=T.sayfa.map(()=>0);
 function ciz(){c.s.replaceChildren(el('div',{cls:'avs',stil:'width:100%;display:grid;justify-items:center'},pencere('Robi’nin yaptığı sayfa',T.renk,T.sayfa.map((q,k)=>{const b=el('button',{cls:ds[k]===2?'bul':ds[k]?'tmm':'',onclick:()=>bas(k,b)},parca(q.p,ds[k]===2&&q.duzelt?q.duzelt:q.ic));return b}))))}
 function bas(k,b){if(c.bit||ds[k]===2)return;const q=T.sayfa[k];if(q.hata){ds[k]=2;bul++;ciz();if(bul===top)c.bitti('Buldun! '+q.hata+' '+(T.soz||''));else c.dogru(`Buldun! ${q.hata} (${bul} / ${top})`)}else{ds[k]=1;ciz();bip([440]);c.msj('Burada sorun yok. '+(q.dogru||'Başka yere bak.'),'tek')}}
 ciz();c.msj(`Sayfada ${top} yanlış var. Yanlış olan yere dokun.`);const ip=dg('💡 İpucu',()=>{const k=T.sayfa.findIndex((q,i)=>q.hata&&ds[i]<2);if(k<0)return;const y=T.sayfa.length;c.msj(`Sayfanın ${k<y/3?'üst':k<2*y/3?'orta':'alt'} kısmına bak. “${PAD[T.sayfa[k].p][1]}” parçası sana doğru geliyor mu?`)});c.p.append(el('div',{cls:'dug',stil:'justify-content:center'},ip))},

ayir(T,c){const K=kar(T.kartlar);let n=0,ilk=0,hata=false,bek=false;
 const koy=k=>{if(bek||c.bit)return;const q=K[n];if(q.k===k){if(!hata)ilk++;bek=true;c.dogru('✅ '+q.n);const s=c.p.querySelector('.iki');s.replaceChildren(dg(n+1<K.length?'Sonraki kart ▶':'Bitir',()=>{n++;hata=false;bek=false;n>=K.length?c.bitti(`${ilk?`${K.length} kartın ${ilk} tanesini ilk denemede ayırdın.`:'Hepsini doğru yere koydun.'} `+(T.soz||'')):ciz()},''));s.firstChild.style.gridColumn='1/-1'}else{hata=true;c.yanlis('Bir daha düşün. '+q.n,c.s.querySelector('.bkart'))}};
 function ciz(){const q=K[n],kt=el('div',{cls:'bkart'},el('i',0,q.e),q.t);surukle(kt,'[data-kutu]',h=>koy(+h.dataset.kutu),()=>oku2(q.t));c.s.replaceChildren(el('div',{stil:'display:grid;gap:14px;justify-items:center;width:100%'},kt,el('div',{cls:'kutular'},T.kutular.map((g,k)=>el('div',{cls:'sepet','data-kutu':k,stil:'min-height:0'},el('b',0,g.ik+' '+g.ad),el('div',{cls:'icr',stil:'font-size:1.4em;min-height:1.4em'},K.slice(0,n).filter(o=>o.k===k).map(o=>o.e+' ')))))));
  c.p.replaceChildren(el('div',{cls:'iki'},T.kutular.map((g,k)=>dg(g.ik+' '+g.ad,()=>koy(k),k?'b2':''))));c.msj(`Kart ${n+1} / ${K.length}`);if(n)kendi(q.t)}
 ciz()},

yol(T,c){const D=T.dugmeler.map(d=>({...d,ok:false}));let n=0,gez=null;const g=el('div',{cls:'syf'});
 const kart=k=>g.children[k];
 function cizgiler(){const sv=g.querySelector('svg');if(!sv)return;const R=g.getBoundingClientRect();sv.innerHTML='<defs><marker id="okb" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff8a5c"/></marker></defs>'+D.map((d,i)=>{if(!d.ok)return'';const u=g.querySelector(`[data-dg="${i}"]`),h=kart(d.h);if(!u||!h)return'';const a=u.getBoundingClientRect(),b=h.getBoundingClientRect(),x1=a.left+a.width/2-R.left,y1=a.top+a.height/2-R.top;const bx=b.left-R.left,by=b.top-R.top;const ay=Math.abs(by-(kart(d.s).getBoundingClientRect().top-R.top))<8;const x2=ay?(x1<bx?bx:bx+b.width):kisit(x1,bx+16+i*7,bx+b.width-16),y2=ay?by+16+i*5:(y1<by?by:by+b.height);return `<path d="M${x1} ${y1}Q${ay?(x1+x2)/2:x1+(x2-x1)*.15} ${ay?Math.min(y1,y2)-22:(y1+y2)/2} ${x2} ${y2}" fill="none" stroke="#ff8a5c" stroke-width="3.5" stroke-linecap="round" marker-end="url(#okb)"/>`}).join('')}
 function ciz(){g.replaceChildren(...T.sayfalar.map((s,k)=>el('div',{cls:'s'},el('b',0,s.ik+' '+s.ad),s.yazi,el('div',0,D.map((d,i)=>d.s===k?el('u',{'data-dg':i,cls:i===n&&!c.bit?'su':'',stil:'margin-right:6px'},d.t):null)))),document.createElementNS('http://www.w3.org/2000/svg','svg'));c.s.replaceChildren(g);requestAnimationFrame(cizgiler)}
 function pn(){const d=D[n];c.p.replaceChildren(el('div',{cls:'tep'},T.sayfalar.map((s,k)=>k===d.s?null:dg(s.ik+' '+s.ad,()=>{if(k===d.h){d.ok=true;n++;if(n>=D.length){ciz();bitir()}else{ciz();pn();c.dogru('Bağlandı! Sıradaki düğme: “'+D[n].t+'”')}}else c.yanlis(`Ziyaretçi “${d.t}” düğmesine bastı ama “${s.ad}” açıldı. Şaşırdı! Düğmenin yazısına bak.`)}))));c.msj(`“${d.t}” düğmesi ${T.sayfalar[d.s].ad} sayfasında duruyor. Hangi sayfayı açsın?`)}
 function bitir(){c.bitti();let y=0;const w=el('div',{stil:'display:grid;gap:10px'}),ck=()=>{const s=T.sayfalar[y];w.replaceChildren(el('div',{cls:'msj'},'👆 Şimdi siteyi gez:'),pencere(s.ad,'#fff',[parca('baslik',s.ik+' '+s.ad),parca('yazi',s.yazi),el('div',{cls:'tep'},D.map(d=>d.s===y?dg(d.t,()=>{y=d.h;bip([600]);ck()}):null))]))};ck();w.lastChild.style.margin='auto';c.p.append(w)}
 new ResizeObserver(cizgiler).observe(g);ciz();pn()},

sirala(T,c){let n=0;const A=T.adimlar,K=kar(A.map((_,k)=>k));if(K.every((v,k)=>v===k))K.reverse();
 function ciz(){c.s.replaceChildren(el('div',{cls:'sral'},A.map((a,k)=>el('div',{cls:k<n?'d':''},el('i',0,k+1),k<n?a.e+' '+a.t:k===n?'Sırada ne var?':''))));let t=c.p.querySelector('.tep');if(!t){t=el('div',{cls:'tep'});c.p.append(t)}t.replaceChildren(...K.filter(k=>k>=n).map(k=>{const b=dg(A[k].e+' '+A[k].t,()=>{if(k===n){n++;ciz();if(n===A.length)c.bitti();else c.dogru('Evet, sıra doğru. Sonra?')}else c.yanlis('Bundan önce yapılması gereken bir adım var.',b)});return b}))}
 ciz();c.msj('İlk adım hangisi? Sırayla dokun.')},

kart(T,c){let n=0,ilk=0;function ciz(){const q=T.sorular[n];let h=false;c.s.replaceChildren(el('div',{cls:'bkart'},el('i',0,q.e),q.s));const t=el('div',{stil:'display:grid;gap:8px'},kar(q.a.map((x,k)=>[x,k])).map(([x,k])=>{const b=dg(x,()=>{if(k){h=true;b.disabled=true;c.yanlis('Bunu bir daha düşün. Başka bir seçenek daha uygun.',b)}else{if(!h)ilk++;[...t.children].forEach(y=>y.disabled=true);b.style.cssText='background:#bfe8c6;opacity:1';c.dogru('✅ '+q.n);c.p.append(dg(n+1<T.sorular.length?'Sonraki soru ▶':'Bitir',()=>{n++;n<T.sorular.length?ciz():c.bitti(`${T.sorular.length} durumun ${ilk} tanesinde ilk denemede uygun yolu seçtin. `+(T.soz||''))},'ana'))}});return b}));c.p.replaceChildren(t);c.msj(`Durum ${n+1} / ${T.sorular.length}`);if(n)kendi(q.s)}ciz()},

kod(T,c){T.tip==='bosluk'?bosluk(T,c):yazdir(T,c)},
istem(T,c){USTA.istasyon(T,c)}
};
function bosluk(T,c){const par=T.kod.split(/\{\{(\d+)\}\}/),n=T.cozum.length,D=Array(n).fill(null),P=kar(T.parcalar.map((t,k)=>({t,k})));let yn=[];
 const fr=el('iframe',{cls:'onz',title:'Önizleme'}),pre=el('pre'),kod=()=>par.map((x,i)=>i%2?(D[+x]?D[+x].t:''):x).join('');
 c.s.replaceChildren(el('div',{cls:'ikili'},el('div',{cls:'kodk'},pre),fr));
 const t=el('div',{cls:'tep'}),ca=dg('▶ Çalıştır',()=>{const e=D.map((d,k)=>d&&d.t===T.cozum[k]);if(e.every(Boolean)){CALIS.koy(fr,{html:kod()});c.bitti()}else{yn=e.map((x,k)=>x?-1:k).filter(k=>k>=0);c.yanlis('İşaretli yere başka bir parça gerekiyor. Üstüne dokunup çıkar. Açılan etiketin kapanışını da unutma.');ciz()}},'ana');
 function ciz(){pre.replaceChildren(...par.map((x,i)=>{if(!(i%2))return x;const k=+x,d=D[k];return el('button',{cls:'bosl'+(d?' dolu':'')+(yn.includes(k)?' yan':''),'data-bos':k,'aria-label':d?d.t+', çıkar':(k+1)+'. boşluk',onclick:()=>{if(d&&!c.bit){D[k]=null;yn=[];ciz()}}},d?d.t:'  ?  ')}));
  t.replaceChildren(...P.map(q=>{const b=el('button',{stil:'font-family:ui-monospace,Menlo,monospace'},q.t);b.disabled=D.includes(q);surukle(b,'[data-bos]',h=>{D[+h.dataset.bos]=q;yn=[];ciz()},()=>{const k=D.indexOf(null);if(k<0)return;D[k]=q;yn=[];ciz()});return b}));ca.disabled=D.includes(null)}
 ciz();CALIS.koy(fr,{html:par.map((x,i)=>i%2?'':x).join('').replace(/<[^>]*$/,'')});c.p.append(t,ca);c.msj('Parçaya dokun, sıradaki boşluğa girer.')}
function yazdir(T,c){let dn=0,gos=false;const dil=T.dil,ta=el('textarea',{spellcheck:'false',autocapitalize:'off',autocomplete:'off',autocorrect:'off','aria-label':dil.toUpperCase()+' kodu'}),fr=el('iframe',{cls:'onz',title:'Önizleme'}),AD={html:'HTML',css:'CSS',js:'JavaScript'};
 ta.value=T.basla;sekme(ta);const kod=()=>({...T.sabit,[dil]:ta.value});
 const sk=el('div',{cls:'sek2',role:'tablist'}),pr=el('pre',{hidden:true}),diller=['html','css','js'].filter(d=>d===dil||(T.sabit&&T.sabit[d]));
 const sec=d=>{[...sk.children].forEach(b=>b.setAttribute('aria-selected',b.dataset.dl===d));ta.hidden=d!==dil;pr.hidden=d===dil;if(d!==dil)pr.textContent=T.sabit[d]};
 diller.forEach(d=>sk.append(dg((d===dil?'✏️ ':'👁️ ')+AD[d],()=>sec(d),'',{role:'tab','data-dl':d})));
 c.s.replaceChildren(el('div',{cls:'ikili'},el('div',{cls:'kodk'},sk,ta,pr),fr));sec(dil);
 const ol=el('ul',{cls:'olc'},T.kontrol.map(k=>el('li',0,'☐ '+k.ad)));
 let z;if(dil!=='js')ta.addEventListener('input',()=>{clearTimeout(z);z=setTimeout(()=>CALIS.koy(fr,kod()),450)});
 const dene=()=>{clearTimeout(z);dn++;ta.blur();const h=CALIS.denet(dil,ta.value);CALIS.koy(fr,kod(),T.kontrol,(s,ht)=>{if(X!==c)return;s.forEach((x,k)=>{const li=ol.children[k];li.className=x?'ok':'';li.textContent=(x?'✅ ':'☐ ')+T.kontrol[k].ad});
   if(s.every(Boolean)&&!h){c.bitti((gos?'Çözüme baktın, sorun değil. Şimdi kodu değiştirip kendin de dene. ':'')+T.soz);c.p.append(ol)}else c.yanlis(h||ht||(dn>1?'Az kaldı. İpucuna bakabilirsin.':'İşaretsiz ölçütlere bak, kodu düzelt, yeniden dene.'));if(dn>1)cz.hidden=false})};
 const cz=dg('👀 Çözüme bak',()=>{gos=true;ta.value=T.cozum;sec(dil);CALIS.koy(fr,kod());c.msj('Bu bir örnek çözüm. Satır satır oku, sonra ▶ Dene’ye bas.')});cz.hidden=true;let ip=0;
 c.p.append(ol,el('div',{cls:'dug'},dg('▶ Dene',dene,'ana'),dg('💡 İpucu',()=>c.msj('💡 '+T.ipucu[ip++%T.ipucu.length])),dg('↺ Başa al',()=>{ta.value=T.basla;sec(dil);CALIS.koy(fr,kod())}),cz));CALIS.koy(fr,kod());c.msj('Kodu değiştir, sonra ▶ Dene’ye bas.')}
function sekme(t){t.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Tab'&&!e.shiftKey){e.preventDefault();ekle(t,'  ')}})}
function ekle(t,m){const a=t.selectionStart,b=t.selectionEnd;t.setRangeText(m,a,b,'end');t.dispatchEvent(new Event('input'))}
/* giriş */
function girdi(){EK=KEY.slice(KEY0.length);ILR=oku('yzs'+EK,{});if(!ILR||typeof ILR!=='object'||Array.isArray(ILR))ILR={};KUR.yukle(EK);const q=new URLSearchParams(location.search),n=+q.get('sinif');if(q.get('bolum')==='model')eski();else if(n>=1&&n<=8)sinif(n);else ana();
 if(!oku('yzs_hos',0)){yaz('yzs_hos',1);yardim()}}
function hazir(){document.body.append(hub);hub.append(el('div',{cls:'govde'}));const a=$('#altbar');a.prepend(dg('◀ Sınıflar',ana,'ana'))}
return {el,dg,esc,kar,parca,pencere,pencereAc,surukle,konfeti,oku2,sus,kendi,ekran,ust,alt,ana,sinif,girdi,hazir,istasyon,PAD,PNE,sekme,ekle,ILR:()=>ILR,kay,hub,kurBitti(n){const r=ILR['kur'+n]=ILR['kur'+n]||{};const ilk=!r.b;r.b=1;kay();return ilk},get SN(){return SN},set SN(v){SN=v},tahminler:TUR,robiDe}})();
