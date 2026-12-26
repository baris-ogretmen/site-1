/* İSTİKLÂL MARŞI YOLU — metin MARS'ta birebir durur; resim ipuçları ve açıklamalar ayrıdır. */
const M_HEDEF=[
 [1,'Okul öncesinde ezber beklenmez. İlk kıtayı dinle, resimlerini tanı; istersen birlikte söyleyin.'],
 [2,'MEB Türkçe programı: 1. sınıfta ilk iki kıta.'],[4,'MEB Türkçe programı: 2. sınıfta ilk dört kıta.'],[6,'MEB Türkçe programı: 3. sınıfta ilk altı kıta.'],[10,'MEB Türkçe programı: 4. sınıfta tamamı.'],
 [10,'5. sınıfta hedef 10 kıtanın tamamı. MEB’in okuma yarışması da (2025-2026) bu sınıfta 10 kıtayla yapıldı.'],
 [10,'10 kıtanın tamamı: unutmamak için ara ara yeniden gez.'],[10,'10 kıtanın tamamı: unutmamak için ara ara yeniden gez.'],[10,'10 kıtanın tamamı: unutmamak için ara ara yeniden gez.']];
const mK=()=>kayit.mars=(kayit.mars&&typeof kayit.mars==='object')?kayit.mars:{};
const mYildiz=i=>{const b=mK()[i+1]||0;return (b&1)+(b>>1&1)+(b>>2&1)};
const mVer=(i,bit)=>{mK()[i+1]=(mK()[i+1]||0)|bit;kaydet()};
const yil3=y=>`<span aria-label="${y} yıldız">${'⭐'.repeat(y)}${'☆'.repeat(3-y)}</span>`;
let mHepsi=false;const mSon=()=>mHepsi?10:M_HEDEF[durum.sinif==null?4:durum.sinif][0];
/* Ses: cihazın Türkçe sesi */
let mSes=null;const sesBul=()=>{try{mSes=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang))||null}catch(e){}};
try{sesBul();speechSynthesis.addEventListener('voiceschanged',sesBul)}catch(e){}
/* Çift dokunma koruması ve klavye odağı */
let sonDok=0,klavye=0;const erken=()=>{const t=Date.now();if(t-sonDok<380)return true;sonDok=t;return false};
document.addEventListener('keydown',()=>klavye=1);document.addEventListener('pointerdown',()=>klavye=0);
const odak=s=>{const e=$(s);if(klavye&&e)e.focus({preventScroll:true})};
const sus=()=>{try{speechSynthesis.cancel()}catch(e){}};
function oku(dizeler,isaret){sus();const m=$('#sesm');if(!('speechSynthesis' in window)||!mSes){sesBul();if(!mSes){if(m)m.textContent='Bu cihazda Türkçe ses bulunamadı; sesli birlikte okuyabilirsiniz.';return}}
 dizeler.forEach((d,k)=>{const u=new SpeechSynthesisUtterance(d.replace(/ -|- |-$/g,' ').replace('ruh-ı','ruhı'));u.lang='tr-TR';u.voice=mSes;u.rate=.82;if(isaret)u.onstart=()=>isaret(k);speechSynthesis.speak(u)})}
const mBas=(t,geri)=>`<div class="mbas"><button class="geri" id="g">← ${geri}</button><b>${t}</b></div>`;
const kutu=h=>{app.classList.add('genis2');app.innerHTML=h;scrollTo(0,0);odak('#g')};
function mars(){temizle();sus();const s=durum.sinif==null?4:durum.sinif,[h,notu]=M_HEDEF[s];const son=mHepsi?10:h;
 kutu(ust('İstiklâl Marşı · '+SINIFLAR[s].ad)+`<button class="geri" id="g">← ${SINIFLAR[s].ad} konuları</button>
 <div class="kart mkapak"><div class="mres">${MS(0,null)}</div><div><h1>İstiklâl Marşı</h1><p class="soluk">Mehmet Âkif Ersoy · 10 kıta, 41 dize</p><p>Her kıtayı okulunda bir yere yerleştir. Okul kapısından başla, bayrak direğinde bitir. Okulda gerçekten yürüyerek de çalışabilirsin.</p><p class="ipucu">${notu}</p></div></div>
 <div class="mdurak">${MARS.slice(0,son).map((k,i)=>`<button class="konu" data-m="${i}"><span class="e">${OKUL[i][0]}</span><span><b>${i+1}. kıta · ${esc(OKUL[i][1])}</b><small>${esc(k[0])}</small></span><span class="y">${yil3(mYildiz(i))}</span></button>`).join('')}</div>
 ${h<10?`<button class="btn genis" id="hep">${mHepsi?(h===1?'Yalnız ilk kıtayı göster':`Yalnız ilk ${h} kıtayı göster`):'10 kıtanın tamamını aç'}</button>`:''}
 ${son>1?'<div class="mcift"><button class="btn ana genis" id="gz">🚶 Yolu baştan gez</button><button class="btn alt genis" id="yr">🧭 Hangi kıta nerede?</button></div>':''}
 <button class="btn genis" id="tm">📜 ${son===10?'10 kıtayı':(son===1?'İlk kıtayı':`İlk ${son} kıtayı`)} oku</button>
 <p class="not">Metin, Millî Eğitim Bakanlığı kitaplarındaki yazımla birebir verilmiştir. Resimler ve açıklamalar yalnız hatırlatmak içindir.</p>`);
 $('#g').onclick=()=>{app.classList.remove('genis2');sinif()};
 app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>durak(+b.dataset.m,1));
 if($('#hep'))$('#hep').onclick=()=>{mHepsi=!mHepsi;mars()};
 if(son>1){$('#gz').onclick=()=>yolGez(son);$('#yr').onclick=()=>nerede(son)}$('#tm').onclick=()=>tumMetin(son)}
function tumMetin(n){temizle();kutu(mBas('İstiklâl Marşı','Duraklar')+`<div class="kart mtum">${MARS.slice(0,n).map((k,i)=>`<div class="kita" data-k="${i}"><small>${i+1} · ${esc(OKUL[i][2])}</small>${k.map(d=>`<p>${esc(d)}</p>`).join('')}</div>`).join('')}<p class="imza">Mehmet Âkif Ersoy</p></div><div class="mcift"><button class="btn genis" id="d">🔊 Baştan dinle</button><button class="btn genis" id="dr">⏹ Durdur</button></div><div class="mesaj" role="status" id="sesm"></div>`);
 $('#g').onclick=mars;$('#dr').onclick=()=>{sus();app.querySelectorAll('.oku').forEach(e=>e.classList.remove('oku'))};$('#d').onclick=()=>{const L=MARS.slice(0,n).flatMap((k,i)=>k.map(d=>[d,i]));oku(L.map(x=>x[0]),j=>app.querySelectorAll('.kita').forEach(e=>e.classList.toggle('oku',+e.dataset.k===L[j][1])))}}
/* Boşluğa anlamca da oturan kelimeler şık olmaz */
const YAKIN={'belki':['benim','ancak'],'Ebedî':['benim'],'şanlı':['nazlı'],'nazlı':['şanlı'],'milletimin':['bayrağımın'],'ancak':['belki']};
const ADIM=['Yerleştir','İpucunu azalt','Sırala','Boşluğu bul'];
function durak(i,a){temizle();sus();const K=MARS[i],B=MARSB[i],n=K.length;
 kutu(mBas(`${i+1}. kıta · ${esc(OKUL[i][2])}`,'Duraklar')+`<div class="cipler mad">${ADIM.map((x,j)=>`<button class="cip${j+1===a?' on':''}" ${j+1===a?'aria-current="step"':''} data-a="${j+1}">${j+1}. ${x}</button>`).join('')}</div><div class="mduz ad${a}"><div class="mres" id="res">${MS(i)}</div><div id="ic"></div></div>`);
 $('#g').onclick=mars;app.querySelectorAll('[data-a]').forEach(b=>b.onclick=()=>durak(i,+b.dataset.a));
 const ic=$('#ic'),res=k=>$('#res').innerHTML=MS(i,k);
 const bitti=(yazi)=>{ic.insertAdjacentHTML('beforeend',`<div class="mcift"><button class="btn genis" id="tk">Tekrar</button><button class="btn ana genis" id="sn">${a<4?`${a+1}. ${ADIM[a]} ➜`:i<mSon()-1?'Sonraki durak ➜':'Duraklara dön'}</button></div>`);if(yazi)$('#m').innerHTML=yazi;$('#tk').onclick=()=>durak(i,a);odak('#sn');$('#sn').onclick=()=>a<4?durak(i,a+1):i<mSon()-1?durak(i+1,1):mars()};
 if(a===1){let k=0;const ciz=()=>{res(k);ic.innerHTML=`<div class="kart mk"><p class="soluk">${OKUL[i][0]} ${esc(OKUL[i][1])} durduğunu düşün. Resimde ${k+1} numaraya bak.</p>${K.map((d,j)=>`<div class="dz${j===k?' on':j>k?' gizli':''}"><i>${j+1}</i><div><p>${j<=k?esc(d):'…'}</p>${j===k?`<small>${esc(B.resim[j])}</small>`:''}</div></div>`).join('')}</div><button class="btn genis" id="din">🔊 Bu dizeyi dinle</button><div class="mesaj" role="status" id="sesm"></div><div class="mcift"><button class="btn genis" id="on" ${k?'':'disabled'}>← Önceki dize</button><button class="btn ana genis" id="il">${k<n-1?'Sonraki dize ➜':'Kıtanın tamamı ➜'}</button></div>`;
   odak('#il');$('#din').onclick=()=>oku([K[k]]);$('#on').onclick=()=>{sus();k--;ciz()};$('#il').onclick=()=>{sus();if(k<n-1){k++;ciz()}else hepsi()}};
  const hepsi=()=>{res(undefined);ic.innerHTML=`<div class="kart mk">${K.map((d,j)=>`<div class="dz on"><i>${j+1}</i><p>${esc(d)}</p></div>`).join('')}</div><button class="btn genis" id="din">🔊 Kıtayı dinle</button><div class="mesaj" role="status" id="sesm"></div><div class="kart"><h3>Bu kıta ne anlatıyor?</h3><p>${esc(B.anlam)}</p><details><summary>📖 Ne demek?</summary><ul class="liste">${B.sozluk.map(x=>`<li><b>${esc(x[0])}:</b> ${esc(x[1])}</li>`).join('')}</ul></details></div>`;$('#din').onclick=()=>oku(K,j=>res(j));bitti()};
  ciz()}
 if(a===2){let sv=0;const ac=new Set();const SV=['Tam','Az','İlk harf','Boş'];
  const kelime=(d,j)=>d.split(' ').map((w,z)=>{if(sv===0||ac.has(j))return esc(w);const h=w.replace(/[^\p{L}]/gu,'');if(!h)return esc(w);if(sv===1&&(z+j)%3!==1)return esc(w);if(sv===3)return '';const o=w.match(/^[^\p{L}]*\p{L}/u);return `<span class="bos">${sv===2||sv===1?esc(o?o[0]:w[0]):''}${'·'.repeat(Math.max(1,h.length-1))}</span>`}).join(' ');
  const ciz=()=>{ic.innerHTML=`<div class="cipler">${SV.map((x,j)=>`<button class="cip${j===sv?' on':''}" aria-pressed="${j===sv}" data-v="${j}">${x}</button>`).join('')}</div><div class="kart mk"><p class="soluk">Sesli oku, sonra ipucunu azalt. Takıldığın dizeye dokun, açılsın.</p>${K.map((d,j)=>`<button class="dz on" data-d="${j}"><i>${j+1}</i><p>${kelime(d,j).trim()||`<span class="soluk">${esc(B.resim[j])}</span>`}</p></button>`).join('')}</div>${sv<3?`<button class="btn ana genis" id="az">İpucunu azalt ➜</button>`:`<button class="btn ana genis" id="ok">✓ Bakmadan okudum</button>`}<div class="mesaj" role="status" id="m"></div>`;
   ic.querySelectorAll('[data-v]').forEach(b=>b.onclick=()=>{sv=+b.dataset.v;ac.clear();ciz()});ic.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const j=+b.dataset.d;ac.has(j)?ac.delete(j):ac.add(j);ciz()});
   if($('#az')){odak('#az');$('#az').onclick=()=>{if(erken())return;sv++;ac.clear();ciz()}}if($('#ok'))$('#ok').onclick=()=>{if(erken())return;if(ac.size){ac.clear();ciz();$('#m').textContent='Açtığın dizeleri kapattım, bir kez daha dene.';return}mVer(i,1);$('#ok').remove();bitti('⭐ Güzel! Yarın bir kez daha oku.')}};
  ciz()}
 if(a===3){let k=0,yan=0;const kar=(()=>{let q;do{q=karistir(K.map((d,j)=>j))}while(q.every((x,j)=>x===j));return q})();res(null);
  ic.innerHTML=`<div class="kart mk"><p class="soluk">Dizelere sırasıyla dokun.</p><div id="yz"></div></div><div class="secenek">${kar.map(j=>`<button data-j="${j}">${esc(K[j])}</button>`).join('')}</div><div class="mesaj" role="status" id="m"></div>`;
  ic.querySelectorAll('[data-j]').forEach(b=>b.onclick=()=>{if(erken())return;const j=+b.dataset.j;if(j===k){b.disabled=true;b.style.visibility='hidden';$('#yz').insertAdjacentHTML('beforeend',`<div class="dz on"><i>${k+1}</i><p>${esc(K[k])}</p></div>`);k++;$('#m').textContent='';if(k===n){res(undefined);if(yan<=1)mVer(i,2);bitti(yan<=1?'⭐ Dizeler yerli yerinde!':'Tamamladın. Bir kez daha dene, daha az yanlışla bitir.')}}else{yan++;b.classList.add('yn');setTimeout(()=>b.classList.remove('yn'),600);res(k);$('#m').textContent=`Resimde ${k+1} numaraya bak.`}})}
 if(a===4){let k=0,dog=0;const ham=w=>w.replace(/^[^\p{L}]+|[^\p{L}]+$/gu,'');const HAV=[...new Set(MARS.flatMap((x,z)=>z===i?[]:x.flatMap(d=>d.split(' ').map(ham))).filter(w=>w.length>4))];
  const soru=()=>{if(k===n){res(undefined);if(dog>=n-1)mVer(i,4);ic.innerHTML=`<div class="kart mk">${K.map((d,j)=>`<div class="dz on"><i>${j+1}</i><p>${esc(d)}</p></div>`).join('')}</div><div class="mesaj" role="status" id="m"></div>`;return bitti(`${dog>=n-1?'⭐ ':''}${dog}/${n} doğru`)}
   res(k);const W=K[k].split(' '),ad=W.map((w,z)=>[ham(w),z]).filter(x=>x[0].length>4&&!K[k].replace(x[0],'').includes(x[0])),[c,z]=sec(ad),yz=c[0]===c[0].toLocaleUpperCase('tr');
   const bic=w=>yz?w[0].toLocaleUpperCase('tr')+w.slice(1):(['Hakk’','Huda','İlâh'].some(q=>w.startsWith(q))?w:w[0].toLocaleLowerCase('tr')+w.slice(1));const dz=karistir([...new Set(HAV.map(bic))].filter(w=>w!==c&&!K[k].toLocaleLowerCase('tr').includes(w.toLocaleLowerCase('tr'))&&!(YAKIN[c]||[]).includes(w.toLocaleLowerCase('tr'))).sort((a,b)=>Math.abs(a.length-c.length)-Math.abs(b.length-c.length)).slice(0,9)).slice(0,2),S=karistir([c,...dz]);
   ic.innerHTML=`<div class="kart mk"><p class="soluk">${k+1}/${n} · Eksik kelime hangisi?</p><div class="dz on"><i>${k+1}</i><p>${W.map((w,q)=>q===z?w.split(c).map(esc).join('<span class="bos">______</span>'):esc(w)).join(' ')}</p></div></div><div class="secenek">${S.map((w,q)=>`<button data-q="${q}">${esc(w)}</button>`).join('')}</div><div class="mesaj" role="status" id="m"></div>`;
   let kl=false;ic.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{if(kl)return;kl=true;const iyi=S[+b.dataset.q]===c;if(iyi)dog++;b.classList.add(iyi?'dg':'yn');$('#m').innerHTML=iyi?'✓ Doğru':`Doğrusu: <b>${esc(c)}</b>`;k++;sonra(soru,iyi?900:2200)})};soru()}}
function yolGez(n){temizle();sus();let k=0;const tek=[];
 const adim=()=>{if(k===n){kutu(mBas('Yol bitti','Duraklar')+`<div class="kart sahne"><div class="esya">${tek.length?'📌':'⭐'}</div><h2>${n-tek.length}/${n} durağı hatırladın</h2>${tek.length?`<p>Bu duraklara yeniden uğra:</p><div class="mdurak">${tek.map(i=>`<button class="konu" data-m="${i}"><span class="e">${OKUL[i][0]}</span><span><b>${i+1}. kıta · ${esc(OKUL[i][1])}</b><small>${esc(MARS[i][0])}</small></span></button>`).join('')}</div>`:'<p>Birkaç gün sonra yolu bir kez daha gez.</p>'}</div><button class="btn ana genis" id="b">Duraklara dön</button>`);$('#g').onclick=$('#b').onclick=mars;app.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>durak(+b.dataset.m,1));return}
  kutu(mBas(`${k+1}/${n} · ${esc(OKUL[k][2])}`,'Duraklar')+`<div class="mduz"><div class="mres">${MS(k)}</div><div><div class="kart mk" id="yz"><h2>${OKUL[k][0]} ${esc(OKUL[k][1])}</h2><p>${k+1}. kıtayı resimdeki numaraları izleyerek bakmadan söyle.</p></div><div id="dg"><button class="btn ana genis" id="gs">Metni göster</button></div></div></div>`);
  $('#g').onclick=mars;$('#gs').onclick=()=>{$('#yz').innerHTML=MARS[k].map((d,j)=>`<div class="dz on"><i>${j+1}</i><p>${esc(d)}</p></div>`).join('');$('#dg').innerHTML=`<div class="mcift"><button class="btn genis" id="ty">Tekrar bakacağım</button><button class="btn ana genis" id="ht">Hatırladım ➜</button></div>`;$('#ty').onclick=()=>{tek.push(k++);adim()};$('#ht').onclick=()=>{k++;adim()}}};
 adim()}
function nerede(n){temizle();sus();const m=Math.max(n,4),sira=karistir([...Array(n).keys()]);let k=0,d=0;
 const soru=()=>{if(k===n){kutu(mBas('Hangi kıta nerede?','Duraklar')+`<div class="kart sahne"><div class="esya">🧭</div><h2>${d}/${n} doğru</h2><p>${d===n?'Bütün kıtaların yerini biliyorsun.':'Yolu bir kez gezip yeniden dene.'}</p></div><div class="mcift"><button class="btn genis" id="t">Tekrar</button><button class="btn ana genis" id="b">Duraklara dön</button></div>`);$('#g').onclick=$('#b').onclick=mars;$('#t').onclick=()=>nerede(n);return}
  const c=sira[k],S=karistir([c,...karistir([...Array(m).keys()].filter(x=>x!==c)).slice(0,3)]);
  kutu(mBas(`${k+1}/${n} · Doğru: ${d}`,'Duraklar')+`<div class="mduz"><div class="mres">${MS(c,null)}</div><div><div class="kart mk"><h2>${OKUL[c][0]} ${esc(OKUL[c][1])}</h2><p>Burada hangi kıta başlıyor?</p></div><div class="secenek">${S.map(x=>`<button data-x="${x}">${esc(MARS[x][0])}</button>`).join('')}</div><div class="mesaj" role="status" id="m"></div></div></div>`);
  $('#g').onclick=mars;let kl=false;app.querySelectorAll('[data-x]').forEach(b=>b.onclick=()=>{if(kl)return;kl=true;const iyi=+b.dataset.x===c;if(iyi)d++;b.classList.add(iyi?'dg':'yn');$('#m').innerHTML=iyi?'✓ Doğru':`Burada ${c+1}. kıta var: <b>${esc(MARS[c][0])}</b>`;k++;sonra(soru,iyi?900:2600)})};soru()}
