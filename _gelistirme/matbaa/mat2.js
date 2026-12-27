var OZ='Özel Eğitim ve Dil-Konuşma',D={},HEP=[],SEC=null;
function kac(t){return String(t).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
/* örneği bu sayfada basılan biçimler */
var FB=[['karma','Çalışma kâğıdı'],['test','Çoktan seçmeli test'],['bosluk','Boşluk doldurma'],['dy','Doğru / yanlış'],['esles','Eşleştirme'],['kart','Kesilebilir bilgi kartları'],['info','İnfografik'],['zihin','Zihin haritası'],['hata','Hata dedektifi'],['avi','Kelime avı'],['sifre','Şifre kırıcı'],['anagram','Karışık harfler']],FA={};
FB.forEach(function(f){FA[f[0]]=f[1]});FA.sifre='Şifre kırıcı';
var DIGER=BI.filter(function(b){return!FB.some(function(f){return b[0].indexOf(f[1])===0})});
function uygun(s){return FB.filter(function(f){return s==='Okul Öncesi'?!/avi|sifre|anagram/.test(f[0]):s===OZ?!/avi|sifre/.test(f[0]):true})}
var SIM=[[/Matemat/,'➗'],[/Türkçe|Edebiyat/,'📖'],[/İngilizce/,'🔤'],[/Fizik/,'🧲'],[/Kimya/,'⚗️'],[/Biyoloji/,'🧬'],[/Fen/,'🔬'],[/Tarih/,'🏛️'],[/Coğrafya/,'🗺️'],[/Sosyal Bil/,'🌍'],[/Din/,'🕌'],[/Felsefe/,'💭'],[/Bilişim/,'💻'],[/Müzik/,'🎵'],[/Görsel San|Sanat/,'🎨'],[/Fiziki|Motor Gel/,'🤸'],[/Hayat|Doğa/,'🌱'],[/Trafik/,'🚦'],[/İnsan Hak/,'🤝'],[/Sesletim/,'👄'],[/Dil geliş/,'🗣️'],[/Akıcı kon/,'🌬️'],[/Ses fark/,'👂'],[/Okuma güç/,'📚'],[/Dikkat/,'🎯'],[/Sosyal|duygu/i,'💛'],[/bakım/i,'🧼'],[/Kavram/,'🔺'],[/İnce motor/,'✍️']];
function sim(d){for(var i=0;i<SIM.length;i++)if(SIM[i][0].test(d))return SIM[i][1];return'📄'}
var RNK=['#2f49c4','#b4235a','#0f766e','#9a3d0a','#6d28d9','#0b6aa8','#a11d1d','#3f6212','#86198f','#1f5f4a'];
function hs(t){for(var h=2166136261,i=0;i<t.length;i++){h^=t.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;return h>>>0}
function rn(t){var h=hs(t)||1;return function(){h^=h<<13;h^=h>>>17;h^=h<<5;return(h>>>0)/4294967296}}
function kar(L,t){var r=rn(t),a=L.slice();for(var i=a.length-1;i>0;i--){var j=r()*(i+1)|0,x=a[i];a[i]=a[j];a[j]=x}return a}
function renk(d){return RNK[hs(d)%10]}
function kyt(p){return D[p.s]&&D[p.s][p.d]&&D[p.s][p.d][p.k]}
/* kâğıt parçaları */
function qT(t,i,n){return'<li><p class="sr">'+(n?n+'. ':'')+kac(t[0])+'</p><div class="sk">'+t[1].map(function(c,j){var d=+(j===t[2]);return i?'<button type="button" data-d="'+d+'"><i>'+'ABC'[j]+'</i>'+kac(c)+'</button>':'<span data-d="'+d+'"><i>'+'ABC'[j]+'</i>'+kac(c)+'</span>'}).join('')+'</div></li>'}
function qB(b,n){return'<li>'+(n?'<b>'+n+'.</b> ':'')+kac(b[0]).replace(/_{3,}/,'<span class="cz"><u class="cv">'+kac(b[1])+'</u></span>')+'</li>'}
function qD(d){return'<li><span>'+kac(d[0])+'</span><span class="k"><span class="'+(d[1]?'do':'')+'">D</span><span class="'+(d[1]?'':'do')+'">Y</span></span>'+(d[1]?'':'<span class="cv">Doğrusu: '+kac(d[2])+'</span>')+'</li>'}
function avi(W,t){var N=Math.max(8,Math.max.apply(0,W.map(function(w){return w.length}))),r=rn(t),g,ok=false;for(var dn=0;dn<60&&!ok;dn++){g={};ok=W.every(function(w){for(var z=0;z<80;z++){var v=r()<.45,a=r()*(N-w.length+1)|0,b=r()*N|0,u=true,i;for(i=0;i<w.length;i++){var q=v?(a+i)*N+b:b*N+a+i;if(g[q]&&g[q]!==w[i]){u=false;break}}if(u){for(i=0;i<w.length;i++)g[v?(a+i)*N+b:b*N+a+i]=w[i];return true}}return false})}
 var h='',A='ABCÇDEFGHIİKLMNOÖPRSŞTUÜVYZ';for(var i=0;i<N*N;i++)h+='<i'+(g[i]?' class="b1x"':'')+'>'+(g[i]||A[r()*A.length|0])+'</i>';return'<div class="avi" style="grid-template-columns:repeat('+N+',1fr)">'+h+'</div><div class="wl">'+W.map(function(w){return'<span>'+w+'</span>'}).join('')+'</div>'}
function govde(p,r,m){var b=p.b,id=p.s+p.d+p.k,y;
 if(b==='test')return'<ol>'+(m?[r.t[hs(id)%3]]:r.t).map(function(t,i){return qT(t,!m,m?0:i+1)}).join('')+'</ol>';
 if(b==='bosluk')return'<ol>'+r.b.map(function(x,i){return qB(x,i+1)}).join('')+'</ol>';
 if(b==='dy')return'<ol class="dyl">'+r.d.map(qD).join('')+'</ol>';
 if(b==='esles'){var L=r.e.slice(0,m?3:4),S=kar(L,id);return'<div class="esl">'+L.map(function(x,i){return'<span><b>'+(i+1)+'</b>'+kac(x[0])+'</span><span>'+kac(S[i][1])+' <u class="cv">'+(L.indexOf(S[i])+1)+'</u></span>'}).join('')+'</div>'}
 if(b==='kart')return'<div class="krt">'+r.e.map(function(x){return'<div><b>'+kac(x[0])+'</b><small>'+kac(x[1])+'</small></div>'}).join('')+'</div>';
 if(b==='info')return'<div class="inf"><p>'+kac(r.o)+'</p>'+r.e.slice(0,m?2:4).map(function(x,i){return'<div><i>'+(i+1)+'</i><span><b>'+kac(x[0])+'</b><small>'+kac(x[1])+'</small></span></div>'}).join('')+'</div>';
 if(b==='zihin')return'<div class="zih"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 50 22 22M50 50 78 22M50 50 22 78M50 50 78 78" stroke="'+renk(p.d)+'" stroke-width="3" vector-effect="non-scaling-stroke"/></svg>'+r.e.map(function(x){return'<div><strong>'+kac(x[0])+'</strong>'+(m?'':'<small>'+kac(x[1])+'</small>')+'</div>'}).join('')+'<b>'+kac(p.k)+'</b></div>';
 if(b==='hata'){y=r.d.filter(function(x){return!x[1]})[0];return'<div class="hta"><span>🕵️ Bu cümlede bir yanlış var:</span><q>'+kac(y[0])+'</q>'+(m?'':'<span>Yanlış olan yerin altını çiz, doğrusunu yaz.</span>')+'<div class="ciz"></div>'+(m?'':'<span class="cv">'+kac(y[2])+'</span>')+'</div>'+(m?'':'<ol style="margin-top:16px">'+qT(r.t[1],true)+'</ol>')}
 if(b==='avi')return avi(r.k,id);
 if(b==='sifre'){var W=kar(r.k,id).slice(0,m?1:2),H=[];W.join('').split('').forEach(function(c){if(H.indexOf(c)<0)H.push(c)});H=kar(H,id+'h');return'<div class="anh">'+H.map(function(c,i){return'<span>'+c+'<small>'+(i+1)+'</small></span>'}).join('')+'</div><ol>'+W.map(function(w){return'<li class="sfr">'+w.split('').map(function(c){return'<span><u><span class="cv">'+c+'</span></u><small>'+(H.indexOf(c)+1)+'</small></span>'}).join('')+'</li>'}).join('')+'</ol>'}
 if(b==='anagram')return'<ol>'+r.k.slice(0,m?2:4).map(function(w,i){var q=w,n=0;while(q===w&&n<9)q=kar(w.split(''),w+n++).join('');return'<li><div class="hrf">'+q.split('').map(function(c){return'<i>'+c+'</i>'}).join('')+'</div>'+(m?'':'<div class="ciz"><span class="cv">'+w+'</span></div>')+'</li>'}).join('')+'</ol>';
 return'<div class="oz">'+kac(r.o)+'</div>'+(m?'<ol>'+qB(r.b[0])+'</ol>':'<ol>'+qT(r.t[0],true,1)+qB(r.b[0],2)+'</ol><ol class="dyl" style="margin-top:16px">'+r.d.map(qD).join('')+'</ol>')}
var YON={karma:'Oku, düşün, cevapla.',test:'Doğru seçeneğe dokun.',bosluk:'Boşluğa uygun sözcüğü ya da sayıyı yaz.',dy:'Doğruysa D, yanlışsa Y.',esles:'Birbirine uyanları çizgiyle birleştir.',kart:'Noktalı yerlerden kes, eşini anlat.',info:'İncele, sonra kendi cümlenle anlat.',zihin:'Her dala bir örnek de sen ekle.',hata:'Dedektif sensin.',avi:'Kelimeler soldan sağa ve yukarıdan aşağıya saklandı.',sifre:'Her sayı bir harf. Şifreyi çöz.',anagram:'Harfleri doğru sıraya koy.'};
function kagit(p){var r=kyt(p),D2=DIGER[p.b],ad=D2?D2[0]:FA[p.b],h='<p class="ks">'+sim(p.d)+' '+kac(p.s)+' · '+kac(p.d)+' · '+kac(ad)+'</p><h3>'+kac(p.k)+'</h3><div class="ad"><span>Ad: ..................</span><span>Tarih: ..........</span></div>';
 if(!r)return h+C[D2?D2[1]:'hikaye']+'<p class="alt2">Bu konunun kâğıdı istek üzerine hazırlanır.</p>';
 if(D2)return h+C[D2[1]]+'<p class="alt2">“'+kac(ad)+'” istek üzerine hazırlanır. Konudan kısa bir tat:</p><div class="ky" style="margin-top:12px">'+govde({s:p.s,d:p.d,k:p.k,b:'karma'},r)+'</div>';
 return h+'<p class="alt2" style="margin:0 0 12px">'+(p.s==='Okul Öncesi'||p.s===OZ?'Yönergeyi büyük okur. ':'')+YON[p.b]+'</p><div class="ky" style="--r:'+renk(p.d)+'">'+govde(p,r)+'</div>'}
document.addEventListener('click',function(e){var b=e.target.closest('.sk button');if(!b)return;[].forEach.call(b.parentNode.children,function(x){x.className=''});b.className=b.dataset.d==='1'?'iyi':'yok'});
/* ---- makine ---- */
var op=function(L,a){return L.map(function(x){var v=a?x[0]:x,t=a?x[1]:x;return'<option value="'+kac(v)+'">'+kac(t)+'</option>'}).join('')};
var SI=Object.keys(MUF),S1=$('#s1'),S2=$('#s2'),S3=$('#s3'),S4=$('#s4');
S1.innerHTML='<optgroup label="Destek alanı">'+op([OZ])+'</optgroup><optgroup label="Sınıflar">'+op(SI.filter(function(s){return s!==OZ}))+'</optgroup>';
function bicim(){var o=S4.value,U=uygun(S1.value);S4.innerHTML='<optgroup label="Örneği hazır">'+op(U,1)+'</optgroup><optgroup label="İstek üzerine">'+op(DIGER.map(function(b,i){return[i,b[0]]}),1)+'</optgroup>';if(o&&S4.querySelector('option[value="'+o+'"]'))S4.value=o}
function kur(p){S1.value=p.s;S2.innerHTML=op(Object.keys(MUF[S1.value]));if(p.d)S2.value=p.d;S3.innerHTML=op(MUF[S1.value][S2.value]);if(p.k)S3.value=p.k;bicim();if(p.b!==undefined)S4.value=p.b}
var MP;function bas(can){MP={s:S1.value,d:S2.value,k:S3.value,b:S4.value};var m=$('#mak');m.classList.remove('bas-iy');void m.offsetWidth;$('#kagit').innerHTML=kagit(MP)+'<div class="dg"><button type="button" class="b b3" data-iste="mak">Bu çalışmayı istiyorum</button><button type="button" class="b bc" data-cvp>Cevapları göster</button></div>';$('#kagit').classList.remove('cvp');
 if(can){m.classList.add('bas-iy');setTimeout(function(){m.classList.remove('bas-iy')},1600);var r=$('.cikis').getBoundingClientRect();if(r.top>innerHeight*.45||r.top<0)scrollTo({top:scrollY+r.top-70,behavior:yumus()})}}
function yumus(){return matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'}
S1.onchange=function(){kur({s:S1.value});bas(false)};S2.onchange=function(){kur({s:S1.value,d:S2.value});bas(false)};S3.onchange=S4.onchange=function(){bas(false)};
$('#pano').addEventListener('submit',function(e){e.preventDefault();bas(true)});
$('#zar').onclick=function(){if(!HEP.length)return;kur(HEP[Math.random()*HEP.length|0]);bas(true)};
var HZ=[['🧩 Özel eğitim',{s:OZ,d:'Dikkat ve hafıza'}],['🗣️ Dil ve konuşma',{s:OZ,d:'Sesletim (artikülasyon)',b:'esles'}],['✏️ 1. sınıf Türkçe',{s:'1. Sınıf',d:'Türkçe'}],['🧸 Okul öncesi',{s:'Okul Öncesi'}],['➗ 4. sınıf matematik',{s:'4. Sınıf',d:'Matematik',b:'test'}],['🎯 8. sınıf · LGS',{s:'8. Sınıf',d:'Matematik',b:'test'}],['🎓 12. sınıf',{s:'12. Sınıf',b:'test'}]];
$('#hiz').innerHTML=HZ.map(function(h,i){return'<button type="button" data-h="'+i+'">'+h[0]+'</button>'}).join('');$('#hiz').onclick=function(e){var b=e.target.closest('button');if(b){kur(HZ[+b.dataset.h][1]);bas(true)}};
/* ---- iğneler ---- */
function pin(p){return'<button type="button" class="pn" data-p="'+p.i+'" style="--r:'+renk(p.d)+'"><header><span aria-hidden="true">'+sim(p.d)+'</span>'+kac(p.s===OZ?p.d:p.s+' · '+p.d)+'</header><div><h3>'+kac(p.k)+'</h3><div class="ky" style="font-size:inherit;line-height:inherit">'+govde(p,kyt(p),true)+'</div><em>'+FA[p.b]+'</em></div></button>'}
var AL2=[['Dil gelişimi','Sözcükten cümleye'],['Sesletim (artikülasyon)','R, S, Ş, K… ses ses'],['Akıcı konuşma ve ses','Rahat ve sakin konuşma'],['Ses farkındalığı','Hece, kafiye, ilk ses'],['Okuma güçlüğüne destek','b-d-p, heceleme, akıcılık'],['Dikkat ve hafıza','Bak, bul, hatırla'],['Sosyal iletişim ve duygular','Selam, sıra, duygu'],['Öz bakım ve günlük yaşam','Adım adım bağımsızlık'],['Kavram öğretimi','Renk, şekil, az-çok'],['İnce motor ve yazıya hazırlık','Çizgi, makas, kalem']];
$('#ozk').innerHTML=AL2.map(function(a){return'<button type="button" data-oz="'+kac(a[0])+'"><span aria-hidden="true">'+sim(a[0])+'</span>'+kac(a[0])+'<small>'+a[1]+'</small></button>'}).join('');
$('#ozk').onclick=function(e){var b=e.target.closest('button');if(b){F={s:OZ,d:b.dataset.oz,q:'',b:''};suz(true)}};$('#oz-h').onclick=function(){F={s:OZ,d:'',q:'',b:''};suz(true)};
/* ---- dev duvar ---- */
var F={s:'',d:'',q:'',b:''},LST=[],nr=0,KOL=[];
$('#bf').innerHTML='<option value="">Bütün biçimler</option>'+op(FB,1);
function kucuk(t){return t.toLocaleLowerCase('tr')}
function suz(git){var q=kucuk(F.q.trim());LST=HEP.filter(function(p){return(!F.s||p.s===F.s)&&(!F.d||p.d===F.d)&&(!F.b||p.b===F.b)&&(!q||p.ar.indexOf(q)>-1)});
 $('#dz').innerHTML=[['','Hepsi'],[OZ,'🧩 Özel eğitim, dil-konuşma']].concat(SI.filter(function(s){return s!==OZ}).map(function(s){return[s,s]})).map(function(a){return'<button type="button" data-s="'+kac(a[0])+'" aria-pressed="'+(F.s===a[0])+'">'+a[1]+'</button>'}).join('');
 $('#dr').innerHTML=F.s?[''].concat(Object.keys(MUF[F.s])).map(function(d){return'<button type="button" data-s="'+kac(d)+'" aria-pressed="'+(F.d===d)+'">'+(d?sim(d)+' '+kac(d):'Hepsi')+'</button>'}).join(''):'';
 $('#bf').value=F.b;if($('#q').value!==F.q)$('#q').value=F.q;
 $('#kac').textContent=LST.length?LST.length.toLocaleString('tr-TR')+' kâğıt':HEP.length?'Bu aramada örnek yok. İsterseniz konuyu yazın, hazırlayalım.':'Kâğıtlar geliyor…';
 [['#dz'],['#dr']].forEach(function(x){var a=$(x[0]+' [aria-pressed=true]');if(a)$(x[0]).scrollLeft=a.offsetLeft-60});
 kolon();if(git)scrollTo({top:scrollY+$('#duvar').getBoundingClientRect().top,behavior:yumus()})}
function kolon(){var n=innerWidth<720?2:innerWidth<1040?3:4;$('#dv').innerHTML=Array(n+1).join('<div></div>');KOL=[].slice.call($('#dv').children);nr=0;dok()}
function dok(){if(nr>=LST.length)return;var s=nr+24;for(;nr<s&&nr<LST.length;nr++){var k=KOL.reduce(function(a,b){return b.offsetHeight<a.offsetHeight?b:a});k.insertAdjacentHTML('beforeend',pin(LST[nr]))}}
var don=0;function dipte(){if(don)return;don=1;(function d(){don=0;if($('#dip').getBoundingClientRect().top<innerHeight+1400&&nr<LST.length){dok();don=1;requestAnimationFrame(d)}})()}
if('IntersectionObserver'in window)new IntersectionObserver(function(e){if(e[0].isIntersecting)dipte()},{rootMargin:'1400px'}).observe($('#dip'));addEventListener('scroll',dipte,{passive:true});
var gw=innerWidth;addEventListener('resize',function(){if((innerWidth<720?2:innerWidth<1040?3:4)!==KOL.length)kolon()});
$('#dz').onclick=function(e){var b=e.target.closest('button');if(b){F.s=b.dataset.s;F.d='';suz(true)}};$('#dr').onclick=function(e){var b=e.target.closest('button');if(b){F.d=b.dataset.s;suz()}};$('#bf').onchange=function(){F.b=this.value;suz()};var zz;$('#q').oninput=function(){var t=this;clearTimeout(zz);zz=setTimeout(function(){F.q=t.value;suz()},220)};
/* ---- büyüyen kâğıt ---- */
function ac(d){d.showModal?d.open||d.showModal():d.setAttribute('open','');d.scrollTop=0}function kapa(d){d.close?d.close():d.removeAttribute('open')}
function goster(p){SEC=p;var k=$('#kg-k');k.classList.remove('cvp');$('#kg-c').textContent='Cevapları göster';k.innerHTML=kagit(p);$('#kg-b').innerHTML=uygun(p.s).map(function(f){return'<button type="button" data-b="'+f[0]+'" aria-pressed="'+(f[0]===p.b)+'">'+f[1]+'</button>'}).join('');ac($('#kg'))}
$('#kg-b').onclick=function(e){var b=e.target.closest('button');if(b)goster({s:SEC.s,d:SEC.d,k:SEC.k,b:b.dataset.b})};
function cvp(k,b){b.textContent=k.classList.toggle('cvp')?'Cevapları gizle':'Cevapları göster'}$('#kg-c').onclick=function(){cvp($('#kg-k'),this)};
/* ---- istek listesi ---- */
var L=[],sonP=null;try{L=JSON.parse(localStorage.getItem('mat_liste')||'[]').filter(function(x){return typeof x==='string'}).slice(0,30)}catch(e){}
function adi(p){return p.s+' · '+p.d+' · '+p.k+' · '+(DIGER[p.b]?DIGER[p.b][0]:FA[p.b])}
function yaz(){try{localStorage.setItem('mat_liste',JSON.stringify(L))}catch(e){}$('#hap').hidden=!L.length;$('#hap b').textContent=L.length}
function oneri(p){if(!p)return['Bana uygun bir başlangıç paketi','Öğrenme DNA\'sı · çocuğa özel öğrenme profili'];var K=MUF[p.s][p.d],i=K.indexOf(p.k),U=uygun(p.s),j=U.map(function(f){return f[0]}).indexOf(p.b),o=[];
 [2,5].forEach(function(a){var f=U[(Math.max(0,j)+a)%U.length][0];o.push(adi({s:p.s,d:p.d,k:p.k,b:f}))});[1,2].forEach(function(a){var k=K[(i+a)%K.length];if(k!==p.k)o.push(adi({s:p.s,d:p.d,k:k,b:p.b}))});
 o.push(p.k+' · konunun tam fasikülü',p.s+' · '+p.d+' · bütün konuların seti','Öğrenme DNA\'sı · çocuğa özel öğrenme profili');return o}
function sat(t,on){var a=t.split(' · '),b=a.length>3?a.slice(2).join(' · '):t,k=a.length>3?a[0]+' · '+a[1]:'';return'<div class="ls'+(on?' on':'')+'"><span><b>'+kac(b)+'</b>'+(k?'<small>'+kac(k)+'</small>':'')+'</span><button type="button" data-t="'+kac(t)+'" aria-label="'+(on?'Çıkar':'Ekle')+': '+kac(b)+'">'+(on?'✓':'Ekle')+'</button></div>'}
function liste(){$('#ls-h').textContent=L.length?'Listenizde '+L.length+' çalışma':'Listeniz boş';$('#ls-l').innerHTML=L.map(function(t){return sat(t,true)}).join('');$('#ls-o').innerHTML=oneri(sonP).filter(function(t){return L.indexOf(t)<0}).map(function(t){return sat(t)}).join('');
 var m='Merhaba Barış Öğretmenim, Matbaa\'dan '+(L.length?'şu çalışmaları istiyorum:\n'+L.map(function(t,i){return(i+1)+') '+t}).join('\n'):'çalışmalar hakkında bilgi almak istiyorum.');$('#ls-w').href='https://wa.me/905076319287?text='+encodeURIComponent(m);$('#ls-e').href='mailto:barilkay466@gmail.com?subject='+encodeURIComponent('Matbaa çalışma isteği')+'&body='+encodeURIComponent(m);yaz()}
$('#ls').addEventListener('click',function(e){var b=e.target.closest('[data-t]');if(b){var t=b.dataset.t,i=L.indexOf(t);if(i<0)L.push(t);else L.splice(i,1);liste()}});
$('#hap').onclick=function(){liste();ac($('#ls'))};
document.addEventListener('click',function(e){var t=e.target,b;if(t.id==='kg'||t.id==='ls')return kapa(t);if(b=t.closest('#kg .kpt,#ls .kpt'))return kapa(b.closest('dialog'));if(b=t.closest('.pn'))return goster(HEP[+b.dataset.p]);if(b=t.closest('[data-cvp]'))return cvp($('#kagit'),b);
 if(b=t.closest('[data-iste]')){sonP=b.dataset.iste==='kg'?SEC:MP;var a=adi(sonP);if(L.indexOf(a)<0)L.push(a);if($('#kg').open)kapa($('#kg'));liste();ac($('#ls'))}});
/* ---- başlat ---- */
var U0=new URLSearchParams(location.search),BP={s:'1. Sınıf',d:'Türkçe',k:'Söz varlığı',b:'karma'};if(MUF[U0.get('duzey')]){BP={s:U0.get('duzey')};if(MUF[BP.s][U0.get('ders')])BP.d=U0.get('ders');if(BP.d&&MUF[BP.s][BP.d].indexOf(U0.get('konu'))>-1)BP.k=U0.get('konu');if(FA[U0.get('bicim')])BP.b=U0.get('bicim')}
kur(BP);yaz();suz();
fetch('veri/matbaa-ornek.json').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){D=j;SI.forEach(function(s){for(var d in MUF[s])MUF[s][d].forEach(function(k){if(!(D[s]&&D[s][d]&&D[s][d][k]))return;uygun(s).forEach(function(f){HEP.push({s:s,d:d,k:k,b:f[0],ar:kucuk(s+' '+d+' '+k+' '+f[1])})})})});
 HEP=HEP.map(function(p){return[hs(p.k+p.b+p.s),p]}).sort(function(a,b){return a[0]-b[0]}).map(function(x,i){x[1].i=i;return x[1]});
 $('#top').textContent=HEP.length.toLocaleString('tr-TR');bas(false);suz();
 var g={},o=HEP.filter(function(p){if(p.s!==OZ||g[p.d]||/karma|hata|bosluk/.test(p.b))return false;return g[p.d]=1});$('#ozo').innerHTML=o.map(pin).join('')}).catch(function(){bas(false);$('#kac').textContent='Kâğıtlar şu an yüklenemedi. Sayfayı yenileyin ya da WhatsApp\'tan yazın.'});
