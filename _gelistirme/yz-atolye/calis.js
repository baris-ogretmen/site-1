/* ============================================================
   ÇALIŞTIRICI · çocuğun kodu dışarı kapalı bir çerçevede çalışır
   (sandbox + CSP: internet, çerez, bu sayfanın kayıtları ona kapalı)
   ============================================================ */
const CALIS=(()=>{
const TEMEL='*{box-sizing:border-box}body{font-family:Nunito,system-ui,-apple-system,"Segoe UI",sans-serif;margin:14px;line-height:1.5;color:#1f1a38}img{max-width:100%}button{font:inherit;cursor:pointer;color:#1f1a38;background-color:#ece8f9;border:1px solid #8f86b3;border-radius:8px;padding:8px 14px}';
const CSP="default-src 'none'; img-src data:; style-src 'unsafe-inline'; script-src 'unsafe-inline'; form-action 'none'; base-uri 'none'";
/* çerçevenin içinde çalışan köprü */
function kopru(NO,KN,OZ){var P=function(o){o.no=NO;parent.postMessage(o,'*')},H=null,n=0;setInterval(function(){n=0},50);
 window.__g=function(){if(++n>300000)throw new Error('SONSUZ')};
 window.addEventListener('error',function(e){if(e.message&&!H){H={m:e.message,s:e.lineno};P({t:'hata',h:H})}});
 document.addEventListener('submit',function(e){e.preventDefault()},true);
 document.addEventListener('click',function(e){P({t:'tik'});var a=e.target.closest&&e.target.closest('a');if(!a)return;var h=a.getAttribute('href')||'';e.preventDefault();if(h[0]==='#'){var q=h.length>1?document.getElementById(decodeURIComponent(h.slice(1))):document.body;if(q)q.scrollIntoView({behavior:'smooth',block:'start'});else P({t:'bag',h:h})}else P({t:'dis',h:h})},true);
 function gor(s){try{return[].slice.call(document.querySelectorAll(s))}catch(e){return[]}}
 function renk(s){var m=s.match(/[\d.]+/g)||[0,0,0,0];return[+m[0],+m[1],+m[2],m.length>3?+m[3]:1]}
 function par(r){var f=function(v){v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)};return .2126*f(r[0])+.7152*f(r[1])+.0722*f(r[2])}
 function kars(){var k=99;gor('body *').forEach(function(e){if(/SCRIPT|STYLE/.test(e.tagName)||!e.offsetParent)return;var t=[].some.call(e.childNodes,function(c){return c.nodeType===3&&/[\p{L}\d]/u.test(c.textContent)});if(!t)return;var q=e,z=[255,255,255,1],r;while(q){var g=getComputedStyle(q);if(g.backgroundImage!=='none')return;r=renk(g.backgroundColor);if(r[3]>.5){z=r;break}q=q.parentElement}var a=par(renk(getComputedStyle(e).color)),b=par(z),o=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);if(o<k)k=o});return k}
 function olc(k){var S=document.getElementById('cs');
  if(k.ozel==='karsitlik')return kars()>=4.5;
  if(k.ozel==='icbag')return gor('a[href^="#"]').some(function(a){var h=a.getAttribute('href').slice(1);return h&&document.getElementById(h)});
  if(k.ozel==='degisir'){return gor('button,input[type=button],input[type=checkbox],[id]').slice(0,60).some(function(b){var c=function(){return document.documentElement.outerHTML+document.title+gor('input,textarea').map(function(i){return i.value+i.checked}).join('|')},o=c();try{b.click()}catch(e){}return o!==c()})}
  if(k.tikla){for(var i=0;i<(k.kez||1);i++){var d=gor(k.tikla)[0];if(!d)return false;d.click()}}
  if(!k.sec)return true;var L=gor(k.sec);if(k.metin){var R=new RegExp(k.metin);L=L.filter(function(e){var y=e.cloneNode(true);[].forEach.call(y.querySelectorAll('script,style'),function(q){q.remove()});return R.test(y.textContent)})}if(k.oz)L=L.filter(function(e){return(e.getAttribute(k.oz)||'').trim()});
  if(k.stil){L=L.filter(function(e){var s=getComputedStyle(e).getPropertyValue(k.stil);if(k.deger){var t=document.createElement(e.tagName);t.style.setProperty(k.stil,k.deger);e.parentNode.appendChild(t);var v=getComputedStyle(t).getPropertyValue(k.stil);t.remove();return s===v}S.disabled=true;var o=getComputedStyle(e).getPropertyValue(k.stil);S.disabled=false;return o!==s})}
  return L.length>=(k.en||1)}
 window.addEventListener('load',function(){setTimeout(function(){P({t:'son',s:KN.map(function(k){try{return!!olc(k)}catch(e){return false}}),h:H})},30)})}
/* döngülerin koşuluna sayaç koyar: sonsuz döngü sayfayı dondurmaz. Tırnak ve açıklama içindekine dokunmaz. */
function koru(js){let c='',i=0;const n=js.length;const atla=j=>{const h=js[j];if(h==='"'||h==="'"||h==='`'){for(j++;j<n&&js[j]!==h;j++)if(js[j]==='\\')j++;return j+1}if(h==='/'&&js[j+1]==='/'){const k=js.indexOf('\n',j);return k<0?n:k}if(h==='/'&&js[j+1]==='*'){const k=js.indexOf('*/',j+2);return k<0?n:k+2}return j};
 while(i<n){const k=atla(i);if(k!==i){c+=js.slice(i,k);i=k;continue}const m=/^(for|while)(\s*)\(/.exec(js.slice(i,i+40));if(m&&!/[\w$.]/.test(js[i-1]||' ')){let d=1,j=i+m[0].length,a=j;while(j<n&&d){const y=atla(j);if(y!==j){j=y;continue}if(js[j]==='(')d++;else if(js[j]===')')d--;j++}const ic=koru(js.slice(a,j-1));if(d){c+=js.slice(i);break}c+=m[1]==='while'?`while(!__g()&&(${ic}))`:`for(${ic})if(!__g())`;i=j;continue}c+=js[i++]}return c}
let NO=0;const bek={};
addEventListener('message',e=>{const d=e.data;if(!d||typeof d!=='object'||!bek[d.no]||e.source!==bek[d.no].f.contentWindow)return;bek[d.no].cb(d)});
function belge(k,no,kn){const js=(k.js||'').replace(/<\/script/gi,'<\\/script'),bas=`<!DOCTYPE html><html lang="tr"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${CSP}"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${TEMEL}</style><style id="cs">${(k.css||'').replace(/<\/style/gi,'<\\/style')}</style><script>(${kopru})(${no},${JSON.stringify(kn).replace(/</g,'\\u003c')})<\/script></head><body>${k.html||''}\n<script>\n`;
 return{b:bas+koru(js)+'\n<\/script></body></html>',s:bas.split('\n').length}}
/* çerçeveye koy; ölçütler verilirse cb(sonuçlar, hataMetni) */
function koy(f,k,kn,cb,ol){f.setAttribute('sandbox','allow-scripts');const no=++NO;for(const x in bek)if(bek[x].f===f)delete bek[x];
 const L=kn||[],son=L.map(()=>false),tk=L.map((q,i)=>i).filter(i=>L[i].tikla||L[i].ozel==='degisir'),dz=L.map((q,i)=>tk.includes(i)?{sec:'__yok'}:q);
 const B=belge(k,no,dz);let ht='',geldi=false,kez=0;
 /* art arda yüklemede tarayıcı bazen son sayfayı atlıyor: cevap gelmezse yeniden yükle */
 const izle=()=>{if(geldi||!bek[no]||!f.isConnected)return;if(kez++<3){f.srcdoc=B.b;setTimeout(izle,2000)}else{geldi=true;cb&&cb(son,ht||'Sayfa yanıt vermedi. Bir daha dene.')}};
 bek[no]={f,cb:d=>{if(d.t==='hata'&&d.h){ht=cevir(d.h.m,d.h.s-B.s+1);ol&&ol(d,ht)}else if(d.t==='son'){if(geldi)return;geldi=true;if(!cb){ol&&ol(d);return}d.s.forEach((x,i)=>{if(!tk.includes(i))son[i]=x});kodOlc(L,son,k);sira(0)}else ol&&ol(d)}};
 f.srcdoc=B.b;setTimeout(izle,2000);
 function sira(n){if(n>=tk.length){cb(son,ht);return}const g=document.createElement('iframe');g.style.cssText='position:fixed;left:-2000px;top:0;width:420px;height:700px;border:0';g.setAttribute('sandbox','allow-scripts');g.setAttribute('aria-hidden','true');const y=++NO,bit=v=>{if(!bek[y])return;delete bek[y];clearTimeout(z);g.remove();son[tk[n]]=v&&(!L[tk[n]].kod||kodTut(L[tk[n]],k));sira(n+1)},z=setTimeout(()=>bit(false),4000);bek[y]={f:g,cb:d=>{if(d.t==='son')bit(d.s[0])}};g.srcdoc=belge(k,y,[L[tk[n]]]).b;document.body.append(g)}}
const tum=k=>(k.yazilan!=null?k.yazilan:[k.html,k.css,k.js].filter(Boolean).join('\n'));
const kodTut=(q,k)=>{try{return new RegExp(q.kod).test(tum(k))}catch(e){return false}};
function kodOlc(L,s,k){L.forEach((q,i)=>{if(q.tikla||q.ozel==='degisir')return;if(q.kod&&!q.sec&&!q.ozel)s[i]=kodTut(q,k);else if(q.kod)s[i]=s[i]&&kodTut(q,k)})}
/* hataları çocuğun anlayacağı dile çevir */
function cevir(m,s){const st=s>0&&s<2000?` (JavaScript, ${s}. satır civarı)`:'';let r;if(/SONSUZ/.test(m))return'Bir döngü hiç bitmiyor. Döngünün ne zaman duracağını kontrol et.';if(r=m.match(/(?:ReferenceError: )?(?:Can't find variable: )?([\w$çğıöşüÇĞİÖŞÜ]+)(?: is not defined)?$/),/is not defined|Can't find variable/.test(m)&&r)return`“${r[1]}” adında bir şey yok. Yazımını ve tırnaklarını kontrol et.`+st;
 if(/null|undefined is not an object/.test(m))return'Aranan öğe bulunamadı. id doğru mu, başında # var mı?'+st;if(/is not a function/.test(m))return'Olmayan bir komut çağrılmış. Büyük küçük harfe ve yazıma bak.'+st;if(/constant|readonly/.test(m))return'const ile açılan değer değiştirilemez. Değişecekse let kullan.'+st;return'Kod çalışırken durdu: '+m.replace(/^Uncaught /,'')+st}
function denet(dil,t){return dil==='html'?etiket(t):dil==='js'?js(t):css(t)}
function js(t){try{new Function(t);return''}catch(e){const m=e.message;if(/Unexpected end|end of (script|input)/i.test(m))return'Kod yarıda kalmış. Bir } ya da ) eksik olabilir.';if(/missing \)|Expected.*\)/i.test(m))return'Bir kapanış parantezi ) eksik.';if(/Invalid or unexpected token|string literal|Unexpected EOF/i.test(m))return'Bir tırnak işareti açılıp kapanmamış ya da yabancı bir işaret var.';const r=m.match(/['"](.+?)['"]/);return'Kodda yazım hatası var'+(r?`: “${r[1]}” işaretinin çevresine bak`:'')+'. Parantez, tırnak ya da virgül eksik olabilir.'}}
function css(t){const s=t.replace(/\/\*[\s\S]*?\*\//g,''),a=(s.match(/\{/g)||[]).length,b=(s.match(/\}/g)||[]).length;return a>b?'Bir } eksik. Her { için bir } gerekir.':b>a?'Fazladan bir } var.':''}
const BOS=/^(br|hr|img|input|meta|link|source|wbr|col|area|embed|track|base)$/;
function etiket(t){const y=[];const bk=m=>m.replace(/[^\n]/g,' '),s=t.replace(/<!--[\s\S]*?-->/g,bk).replace(/(<(script|style)[^>]*>)([\s\S]*?)(<\/\2>)/gi,(m,a,b,c,d)=>a+bk(c)+d),ac=s.indexOf('<!--');if(ac>=0)return`${s.slice(0,ac).split('\n').length}. satırda açılan açıklamanın --> işareti eksik.`;const R=/<(\/?)([a-zA-Z][a-zA-Z0-9]*)((?:"[^"]*"|'[^']*'|[^'">])*)(>?)/g;let m;while((m=R.exec(s))){const st=s.slice(0,m.index).split('\n').length,a=m[2].toLowerCase();if(!m[4])return`${st}. satırda <${m[1]}${a} etiketinin > işareti ya da bir tırnağı eksik.`;if(/<[a-zA-Z/]/.test(m[3].replace(/"[^"]*"|'[^']*'/g,'')))return`${st}. satırda <${m[1]}${a} etiketinin > işareti eksik.`;if(BOS.test(a)||/(^|[\s"'])\/$/.test(m[3]))continue;if(!m[1])y.push([a,st]);else{const u=y.pop();if(!u)return`${st}. satırda </${a}> var ama açılışı yok.`;if(u[0]!==a)return`${u[1]}. satırda açılan <${u[0]}>, kapanmadan </${a}> gelmiş (${st}. satır).`}}
 const u=y.pop();return u?`${u[1]}. satırda açılan <${u[0]}> kapanmamış. </${u[0]}> ekle.`:''}
/* kişisel bilgi denetimi */
function kisisel(t){const b=[],S=' '+t+' ';if(/(^|\D)(?:(?:\+?90|0)[\s(.-]*5\d{2}[\s).-]*\d{3}[\s.-]*\d{2}[\s.-]*\d{2}|5\d{9}(?!\s*(?:yıl|km|kilometre|ton|kişi))|5\d{2}[ -]\d{3}[ -]\d{2}[ -]\d{2})(?!\d)/.test(S))b.push('telefon numarası');if(/[\w.+-]+@[\w-]+\.\w{2,}/.test(S))b.push('e-posta adresi');if(/(^|\D)[1-9]\d{10}(\D|$)/.test(S))b.push('11 haneli kimlik numarası');
 if(/(^|[^\p{L}])(mahallesi|mah\.?|soka[kğ][\p{L}’']*|sok\.?|sk\.?|cadde[\p{L}’']*|cad\.?|apartman[\p{L}’']*|apt\.?)[\s,]*(no|numara|daire|kapı)[\p{L}]*\s*[:.]?\s*\d+/iu.test(S)||/(^|[^\p{L}])(sokağı|sokak|sok\.|sk\.|caddesi|cad\.|apartmanı|apt\.)[’']?(?:ta|da|nda)?[\s,]+\d+\s*(numara|no)/iu.test(S))b.push('ev adresi');
 if(/şifre(m|miz)\s*(:|=|şu)\s*\S/i.test(S)||/şifrem\s+\S*\d/i.test(S))b.push('şifre');if(/(?:^|[^\p{L}])(?!(?:Ben|Bir|Her|Biz|Hangi|Hiçbir|Bence|Yeni|Eski|Özel|Tüm|Bazı|Çoğu|Benim|Bizim)\s)\p{Lu}[\p{L}]{2,}\s+([İi]lkokulu|[Oo]rtaokulu|[Aa]naokulu|[Kk]oleji|İLKOKULU|ORTAOKULU|ANAOKULU|KOLEJİ)(?!\p{L})/u.test(S))b.push('okul adı');
 const o=ogr();if(o&&o.ad&&o.soyad&&o.soyad.length>1){const K=x=>x.toLocaleLowerCase('tr').replace(/[^\p{L}]+/gu,' ').trim();if((' '+K(t)+' ').includes(' '+K(o.ad).split(' ').pop()+' '+K(o.soyad)))b.push('soyadın')}return b}
return{koy,denet,etiket,js,kisisel,koru,belge,TEMEL}})();
