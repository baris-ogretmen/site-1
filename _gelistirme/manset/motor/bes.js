/* BEŞ N BİR K: haber metninde soruların cevabını bul. Veri haberin n5 alanından gelir: [soru, kolay metinde birebir geçen parça].
   1–4. sınıf: cevap olabilecek yerlerin altı çizili. 5–8. sınıf: metnin her parçasına dokunulabilir. */
(()=>{
const TUR=[[/kaç/i,'Bu soru bir sayı ya da sıra arıyor.'],[/ne zaman/i,'Bu soru zamanı arıyor: gün, ay, yıl ya da bir an.'],[/nere/i,'Bu soru bir yer arıyor: ülke, şehir, okul…'],[/nasıl/i,'Bu soru yolu arıyor: İş nasıl yapılıyor?'],[/neden|niçin|neyi amaç/i,'Bu soru sebebi ya da amacı arıyor.'],[/kim/i,'Bu soru bir kişiyi ya da grubu arıyor.']];
const ipucuMetni=s=>(TUR.find(q=>q[0].test(s))||[0,'Bu soru olayı ya da yapılan işi arıyor.'])[1];
const RENK=['#ffc53d','#7dd3c0','#ffb3ab','#b9d4ff','#d8c3f5'];
function parcala(m,n5,hepsi){const y=n5.map(([s,c],i)=>({i,a:m.indexOf(c),b:m.indexOf(c)+c.length})).sort((p,q)=>p.a-q.a),o=[];let k=0;
 const ara=t=>{if(!t)return;if(!hepsi){o.push({t});return}const w=t.match(/\s*\S+\s*/g)||[t];let g=[];const at=()=>{if(g.length){o.push({t:g.join(''),yem:/[\p{L}\d]{2}/u.test(g.join(''))});g=[]}};w.forEach(x=>{g.push(x);if(g.length>=4||/[.,;:!?]\s*$/.test(x))at()});at()};
 y.forEach(q=>{ara(m.slice(k,q.a));o.push({t:m.slice(q.a,q.b),c:q.i});k=q.b});ara(m.slice(k));return o}
MOTOR.bes={ad:'5N1K Masası',sim:'🔎',ne:'Haberin sorularını cevapla',_:{parcala,ipucuMetni},
nasil:()=>'Muhabir hep sorar: Ne, Nerede, Ne zaman, Nasıl, Neden ve Kim? Cevabı haberin içinde bul ve dokun.',
kur(k){const h=k.haber,N=h.n5.slice(0,k.d===0?2:9),pr=parcala(h.kolay,h.n5,k.d>1),bul={};let su=0,yan=0,bu=0,bitti=false;
 k.kap.innerHTML=`<div class="kay_"><div class="bes"><p class="bm">${pr.map((p,i)=>p.c!=null||p.yem?`${/^\s/.test(p.t)?' ':''}<span role="button" tabindex="0" class="pr${p.c!=null&&k.d<2?' cz':''}" data-i="${i}">${kacis(p.t.trim())}</span>${/\s$/.test(p.t)?' ':''}`:kacis(p.t)).join('')}</p></div></div>`;
 const P=$$('.pr',k.kap);
 const sondur=()=>P.forEach(b=>b.classList.remove('parla'));
 function alt(){k.alt.innerHTML='';N.forEach(([s],i)=>{const b=k.dug(bul[i]?`✓ ${kacis(s)}`:kacis(s),()=>{if(bul[i]||bitti)return;su=i;bu=0;sondur();alt();sor();const o=$$('.sr',k.alt)[i];o&&o.focus({preventScroll:true})},'sr'+(i===su&&!bul[i]?' secili':'')+(bul[i]?' tamam':''));b.style.setProperty('--r',RENK[i%5]);b.setAttribute('aria-pressed',i===su)})}
 const sor=()=>k.soyle(`${N[su][0]} Haberde cevabını bul ve dokun.`);
 function dokun(b){if(bitti)return;const p=pr[+b.dataset.i];if(p.c===su){bul[su]=1;bu=0;SES.dogru();b.classList.add('ok');sondur();b.style.setProperty('--r',RENK[su%5]);const e=document.createElement('small');e.textContent=N[su][0];b.prepend(e);const z=N.findIndex((_,i)=>!bul[i]);if(z<0){bitti=true;P.forEach(q=>q.classList.add('dur'));const y=yan===0?3:yan<3?2:1;k.foto=(c,a,d)=>konuCiz(c,h.konu||'genel',a,d);k.bitti(y,`${N.length} sorunun cevabını haberde buldun. İyi haber bu soruları cevaplar.`)}else{su=z;alt();sor()}}
  else if(p.c!=null&&bul[p.c])return;else{yan++;bu++;SES.nazik();b.classList.add('sal');setTimeout(()=>b.classList.remove('sal'),500);ipucu()}}
 function ipucu(){if(bitti)return;k.soyle(`${N[su][0]} ${ipucuMetni(N[su][0])}${bu>1?' Parlayan yere bak.':''}`,'ip');if(bu>1)P.forEach(b=>{const v=pr[+b.dataset.i].c===su;b.classList.toggle('parla',v);if(v&&b.scrollIntoView)b.scrollIntoView({block:'center'})})}
 P.forEach(b=>{b.onclick=()=>dokun(b);b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();dokun(b)}}});alt();
 return{yok(){},ipucu(){bu++;ipucu()},_:{pr,P,N,dokun,su:()=>su}}}};
})();
