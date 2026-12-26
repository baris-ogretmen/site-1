/* Çize Çize · ekranlar */
const DERS=[],D=(o)=>DERS.push(o);
const AD=g=>g?g+'. Sınıf':'Anaokulu';
/* PLAN: {ders id: [ders adı, tema no, tema adı, sıra]} — konular/*.json'dan kur.py koyar */
const PLAN=window.CIZE_PLAN||{},DS=['Matematik','Türkçe','Hayat Bilgisi','Fen','Fen Bilimleri','Sosyal','Sosyal Bilgiler','İnkılap Tarihi','Din Kültürü','İngilizce'];
const dersi=d=>(PLAN[d.id]||[d.d])[0],derseGore=(g,a)=>DERS.filter(d=>d.g===g&&dersi(d)===a).sort((x,y)=>(PLAN[x.id]||[,,,999])[3]-(PLAN[y.id]||[,,,999])[3]);
const dersler=g=>[...new Set(DERS.filter(d=>d.g===g).map(dersi))].sort((a,b)=>(DS.indexOf(a)+1||99)-(DS.indexOf(b)+1||99));
const kay={al(k,v){try{return JSON.parse(localStorage.getItem(k))??v}catch(e){return v}},yaz(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let S=kay.al('cize_cize_1',{ad:'',sinif:null,biten:{},ses:true});if(!S||typeof S!=='object')S={biten:{}};S.biten=S.biten||{};S.alan=S.alan||{};
const sakla=()=>kay.yaz('cize_cize_1',S);
const adTemiz=s=>String(s||'').replace(/[^\p{L} \-']/gu,'').trim().split(/\s+/)[0].slice(0,16);
if(!S.ad){const z=kay.al('zirve_ogrenci',null);if(z&&z.ad)S.ad=adTemiz(z.ad);const c=z&&parseInt(z.sinif);if(S.sinif==null&&z)S.sinif=/ana/i.test(z.sinif)?0:c>=1&&c<=8?c:null}
function yuzeyAyarla(y){T.yuzey=y;document.documentElement.dataset.yuzey=y;const m=$('meta[name=theme-color]');if(m)m.content=RENK[y].zemin}
function durdur(){T.no++;T.dur=false;T.atla=true;T.sozBitir&&T.sozBitir('iptal');T.kir&&T.kir();T.kir=T.gec=null;sus();clearTimeout(T._h);T.sira=Promise.resolve();T.paket=null;T.hedef=null;T.hizli=false;T.olcek=1}
/* ---- ana ekran ---- */
function anaEkran(g,alan){durdur();document.body.className='evde';if(g==null)g=S.sinif??0;S.sinif=g;const al=dersler(g);if(alan)S.alan[g]=alan;if(!al.includes(S.alan[g]))S.alan[g]=al[0];alan=S.alan[g];sakla();T.g=g;T.din=false;yuzeyAyarla(yuzeyi(g));
 $('#ders').hidden=true;$('#ev').hidden=false;
 const s=$('#siniflar');s.textContent='';for(let i=0;i<9;i++){const b=dug(i?String(i):'Anaokulu',i===g?'secili':'',()=>{sTik();anaEkran(i)});b.setAttribute('aria-label',AD(i));b.setAttribute('aria-pressed',i===g);s.append(b)}
 const son=s.querySelector('.secili');if(son.offsetLeft+son.offsetWidth>s.clientWidth+s.scrollLeft||son.offsetLeft<s.scrollLeft)s.scrollLeft=son.offsetLeft-40;
 const A=$('#alanlar');A.textContent='';al.forEach(a=>{const D_=derseGore(g,a),n=D_.filter(d=>S.biten[d.id]).length,b=dug(a,a===alan?'secili':'',()=>{sTik();const y=scrollY;anaEkran(g,a);scrollTo(0,y)});b.setAttribute('aria-pressed',a===alan);const k=document.createElement('small');k.textContent=n?n+' / '+D_.length:D_.length+' ders';b.append(k);A.append(b)});
 $('#not').hidden=g!==4&&g!==8;$('#not').textContent=g+'. sınıf konuları yayımlanan yeni Maarif programına göredir. Bu yılın ders kitabı eski programdan olduğu için konu sırası farklı olabilir.';
 const L=$('#liste');L.textContent='';let tema=null;derseGore(g,alan).forEach((d,i)=>{const p=PLAN[d.id];if(p&&p[2]&&p[2]!==tema){tema=p[2];const h=document.createElement('h2');h.textContent=tema;L.append(h)}const b=document.createElement('button');b.type='button';b.className='kart';b.dataset.id=d.id;b.style.setProperty('--i',Math.min(i,9));kapakKoy(b,d,g);
  const y=document.createElement('span');y.className='yazilar';const k=document.createElement('small');k.textContent=(PLAN[d.id]&&PLAN[d.id][4])||d.d;const a=document.createElement('b');a.textContent=d.t;y.append(k,a);b.append(y);if(S.biten[d.id]){b.classList.add('bitti');const z=document.createElement('em');z.textContent='Bitirdin';k.append(z)}b.onclick=()=>dersAc(d);L.append(b)});
 const bs=$('#baslikCiz');bs.textContent='';const v=el('svg',{viewBox:'0 0 620 150','aria-hidden':'true'},bs);T.svg=v;T.kat=el('g',{},v);ucKur();T.hizli=matchMedia('(prefers-reduced-motion:reduce)').matches;
 Y(4,62,'Çize Çize',112,'ak',{hiza:'sol',en:600});C(egri([[10,128],[120,118],[260,134],[400,120],[540,130]]),'turuncu');C(egri([[560,122],[590,104],[606,122],[586,134]],true),'sari','sari');T.hizli=false;
 try{history.replaceState(null,'','?sinif='+g+'&alan='+encodeURIComponent(alan)+(CB?'&'+CB:''))}catch(e){}}
const CB=new URLSearchParams(location.search).get('bo_cb')?'bo_cb='+new URLSearchParams(location.search).get('bo_cb'):'';
/* kapaklar görününce çizilir (kalabalık listede ilk açılış hızlı kalsın) */
let gz=null;function kapakKoy(b,d,g){const v=el('svg',{viewBox:'0 0 1000 600',class:'mini','aria-hidden':'true'});b.append(v);const ciz=()=>{try{const m=mini(d.kapak,yuzeyi(g));v.replaceWith(m)}catch(e){console.error(d.id,e)}};if(!window.IntersectionObserver){ciz();return}
 if(!gz)gz=new IntersectionObserver(L=>L.forEach(e=>{if(e.isIntersecting&&e.target._ciz){const c=e.target._ciz;e.target._ciz=null;gz.unobserve(e.target);c()}}),{rootMargin:'500px'});b._ciz=ciz;gz.observe(b)}
/* ---- ders ekranı ---- */
function tahtaKur(){const y=$('#tahta');y.textContent='';T.svg=el('svg',{viewBox:'0 0 1000 600',id:'cizim',role:'img'},y);T.kat=el('g',{},T.svg);T.ogr=el('g',{class:'ogr'},T.svg);T.hedef=null;ucKur();kalemKur()}
async function dersAc(d){durdur();ac();T.ders=d;T.g=d.g;S.sinif=d.g;S.alan[d.g]=dersi(d);T.din=/^Din/.test(dersi(d));yuzeyAyarla(yuzeyi(d.g));document.body.className='derste';$('#ev').hidden=true;$('#ders').hidden=false;$('#dersAd').textContent=AD(d.g)+' · '+dersi(d);kapan0();tahtaKur();T.svg.setAttribute('aria-label',d.t);T.atla=false;T.dogru=T.soruN=0;durDug();$('#sesYok').hidden=!(T.ses&&(!SS||SS.getVoices().length&&!(T.din?erSes:trSes)));$('#sesYok').textContent=T.din&&trSes?'Bu derste sesi yalnız erkek ses okur. Bu cihazda erkek Türkçe ses bulunamadı, yazıları birlikte okuyun.':'Bu cihazda Türkçe ses bulunamadı. Yazıları birlikte okuyun.';window.scrollTo(0,0);
 try{history.replaceState(null,'','?ders='+d.id+(CB?'&'+CB:''))}catch(e){}
 const no=T.no;try{
  Y(500,62,d.t,60,'sari');grup(d.kapak,{x:100,y:118,s:.8});
  const ilk=!T.selam;T.selam=true;await soyle((ilk&&S.ad?'Merhaba {ad}! ':'')+d.kanca);temizle();await bekle();
  await d.anlat();temizle();await bekle();
  if(d.ozet&&d.g>0){Y(500,70,'Aklında kalsın',50,'sari');C(egri([[330,106],[440,100],[560,108],[670,101]]),'turuncu');d.ozet.forEach((m,i)=>{Y(500,200+i*105,m,d.ozet.length>2?46:52,['ak','mavi','yesil'][i])});await soyle(d.son||d.ozet.join('. '))}
  else{K.yildiz(500,290,3.4);K.yildiz(250,330,1.6,{r:'pembe'});K.yildiz(750,330,1.6,{r:'mavi'});await soyle(d.son||'Aferin sana! Dersi bitirdin.')}
  S.biten[d.id]=Math.max(S.biten[d.id]||0,T.soruN?Math.round(T.dogru/T.soruN*3):3)||1;sakla();await bitis(d);
 }catch(e){if(e!==IPTAL){console.error(e);if(no===T.no){$('#altyazi').textContent='Kalem takıldı. Dersi baştan açalım.';panel().append(dug('Baştan başla','ana',()=>dersAc(d)))}}}}
const kapan0=()=>{T.svg&&kapan();$('#altyazi').textContent=''};
async function bitis(d){const sorulan=new Set();for(;;){const sec=await bekleSec(bit=>{const p=panel();$('#altyazi').textContent=T.g?'Aklına takılan var mı?':'Bir şey daha göstereyim mi?';p.className='son';
  const m=document.createElement('div');m.className='merak';d.merak.forEach(([s],i)=>{const b=dug(s,'soru'+(sorulan.has(i)?' soruldu':''),()=>bit(i));m.append(b)});
  const a=document.createElement('div');a.className='gec';const L=derseGore(d.g,dersi(d)),s=L[(L.indexOf(d)+1)%L.length];a.append(dug('Baştan','',()=>bit('bas')),dug('Bütün dersler','',()=>bit('ev')),dug('Sıradaki: '+s.t,'ana',()=>bit(s)));p.append(m,a);T.gec=null});if(T.dur){T.dur=false;durDug()}
  if(sec==='bas'){dersAc(d);return}if(sec==='ev'){anaEkran(d.g);return}if(typeof sec==='object'&&sec){dersAc(sec);return}
  if(typeof sec==='number'){sorulan.add(sec);temizle();await bekle();await d.merak[sec][1]()}}}
/* sevinç: tahtaya küçük yıldızlar saçılır */
T.sevin=()=>{for(let i=0;i<9;i++){const p=[];for(let j=0;j<10;j++)p.push(kut(0,0,j%2?6:14,90-j*36));const e=el('path',{d:'M'+p.map(q=>q.map(n1).join(' ')).join('L')+'Z',fill:RENK[T.yuzey][['sari','pembe','mavi','yesil'][i%4]],class:'konfeti'},T.svg);e.style.setProperty('--x',(80+i*105)+'px');e.style.setProperty('--g',(i%3)*70+'ms');setTimeout(()=>e.remove(),1300)}};
/* ---- çocuğun kendi kalemi ---- */
let kr=0;function kalemKur(){T.kalem=false;const s=T.svg;let p=null,d='';s.addEventListener('pointerdown',e=>{if(!T.kalem)return;const q=svgNokta(e);d=`M${n1(q.x)} ${n1(q.y)}l.1 .1`;p=el('path',{d,fill:'none',stroke:RENK[T.yuzey][['pembe','sari','mavi','yesil'][kr%4]],'stroke-width':8,'stroke-linecap':'round','stroke-linejoin':'round'},T.ogr);try{s.setPointerCapture(e.pointerId)}catch(x){}e.preventDefault()});
 s.addEventListener('pointermove',e=>{if(!p)return;const q=svgNokta(e);d+=`L${n1(q.x)} ${n1(q.y)}`;p.setAttribute('d',d)});for(const k of['pointerup','pointercancel'])s.addEventListener(k,()=>{p=null});kalemGor()}
function kalemGor(){$('#kalem').setAttribute('aria-pressed',!!T.kalem);$('#kalem').textContent=T.kalem?'Kalemi bırak':'Sen de çiz';$('#temiz').hidden=!T.ogr||!T.ogr.childNodes.length&&!T.kalem;T.svg.classList.toggle('kalemde',!!T.kalem)}
function durDug(){$('#dur').textContent=T.dur?'Sürdür':'Durdur';$('#dur').setAttribute('aria-pressed',!!T.dur)}
function duraklat(){T.dur=!T.dur;if(T.dur){sus();T.sozBitir&&T.sozBitir('dur')}durDug()}
function gec(){if(T.dur)duraklat();if(T.gec){T.gec();return}T.atla=true;sus();T.sozBitir&&T.sozBitir('ok')}
function sesDug(){$('#ses').textContent=T.ses?'Ses açık':'Ses kapalı';$('#ses').setAttribute('aria-pressed',T.ses)}
/* ---- başlat ---- */
function basla(){desenKur();T.ses=S.ses!==false;
 if(window.top!==window)$('#bo-don').hidden=true;
 $('#bo-don').onclick=e=>{try{if(document.referrer.indexOf('baris-ogretmen.github.io/site-1')>-1&&history.length>1){e.preventDefault();history.back();setTimeout(()=>location.href='https://baris-ogretmen.github.io/site-1/',700)}}catch(x){}};
 $('#geri').onclick=()=>anaEkran(T.g);$('#dur').onclick=duraklat;$('#gec').onclick=gec;$('#kalem').onclick=()=>{T.kalem=!T.kalem;kr++;kalemGor()};$('#temiz').onclick=()=>{T.ogr.textContent='';kalemGor()};
 $('#ses').onclick=()=>{T.ses=!T.ses;S.ses=T.ses;sakla();if(!T.ses){sus();T.sozBitir&&T.sozBitir('ok')}sesDug()};sesDug();
 const a=$('#ad');a.value=S.ad||'';T.ad=S.ad||'';a.oninput=()=>{S.ad=T.ad=adTemiz(a.value);T.selam=false;sakla()};
 document.addEventListener('keydown',e=>{if(e.target.matches('input,button,[role=button]')||$('#ders').hidden)return;if(e.key===' '){e.preventDefault();duraklat()}else if(e.key==='ArrowRight')gec();else if(e.key==='Escape')anaEkran(T.g)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!$('#ders').hidden&&!T.dur&&!T.gec)duraklat()});
 const q=new URLSearchParams(location.search),d=DERS.find(x=>x.id===q.get('ders')),g=q.get('sinif');
 const gn=/^ana/i.test(g||'')?0:/^[0-8]$/.test(g||'')?+g:null;const ist=q.get('alan');anaEkran(d?d.g:gn,d?dersi(d):ist||undefined);
 if(d){/* bağlantıyla gelen derste ses için ilk dokunuş gerekir: kart parlatılır */const k=[...$('#liste').querySelectorAll('.kart')].find(x=>x.dataset.id===d.id);k.classList.add('cagri');k.scrollIntoView({block:'center'})}}
