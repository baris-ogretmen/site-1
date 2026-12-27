(function(){'use strict';
var S=[].slice.call(document.querySelectorAll('.sayi')),i=0,E=function(x){return document.getElementById(x)},al=function(k){try{return localStorage.getItem(k)}catch(e){return null}};
function sus(){try{speechSynthesis.cancel()}catch(e){}[].forEach.call(document.querySelectorAll('.din'),function(b){b.textContent='🔊 Dinle'})}
function goster(n,yaz){i=Math.max(0,Math.min(S.length-1,n));S.forEach(function(s,k){s.hidden=k!==i});E('eski').disabled=i===S.length-1;E('yeni').disabled=i===0;sus();if(yaz){try{history.replaceState(null,'',i?'#'+S[i].dataset.t:location.pathname+location.search)}catch(e){}S[i].scrollIntoView({block:'start'})}}
function adres(){var h=decodeURIComponent(location.hash.slice(1));if(!h){goster(0);return}var k=S.findIndex(function(s){return s.dataset.t===h});if(k>=0){goster(k);return}var a=E(h),s=a&&a.closest('.sayi');if(s){goster(S.indexOf(s));a.scrollIntoView()}else goster(0)}
E('eski').onclick=function(){goster(i+1,1)};E('yeni').onclick=function(){goster(i-1,1)};
E('uz').onclick=function(){var v=document.body.classList.toggle('uz');this.setAttribute('aria-pressed',v);this.querySelector('b').textContent=v?'Kısa':'Ayrıntılı';sus();try{localStorage.setItem('zirve_manset_uzun',v?'1':'0')}catch(e){}};
if(al('zirve_manset_uzun')==='1')E('uz').click();
document.addEventListener('click',function(e){var b=e.target.closest('.din');if(!b)return;var ac=b.textContent.indexOf('Dinle')>=0;sus();if(!ac||!window.speechSynthesis)return;var h=b.closest('.h'),u=new SpeechSynthesisUtterance(h.querySelector('h3').textContent+'. '+h.querySelector(document.body.classList.contains('uz')?'.uzun':'.kisa').textContent);u.lang='tr-TR';u.rate=.95;var v=speechSynthesis.getVoices().find(function(x){return/^tr/i.test(x.lang)});if(v)u.voice=v;u.onend=u.onerror=function(){b.textContent='🔊 Dinle'};b.textContent='⏹ Durdur';speechSynthesis.speak(u)});
if(!window.speechSynthesis)[].forEach.call(document.querySelectorAll('.din'),function(b){b.hidden=true});
var cb=al('zirve_cocuk_boyu');if(cb==='1'||cb==='2'||(cb==null&&navigator.maxTouchPoints>0&&innerWidth>=1600))document.body.classList.add('cb');
E('site').onclick=function(e){try{if(window.top!==window){e.preventDefault();window.top.location.href=this.href}}catch(x){}};
addEventListener('hashchange',adres);addEventListener('pagehide',sus);adres();
document.addEventListener('keydown',function(e){if(e.key==='ArrowLeft'&&i<S.length-1)goster(i+1,1);if(e.key==='ArrowRight'&&i>0)goster(i-1,1)})})();
