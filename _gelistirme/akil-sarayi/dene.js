const fs=require('fs');const c=require('@sparticuz/chromium').default||require('@sparticuz/chromium');const {chromium}=require('playwright-core');
const H='/home/claude/site-1/akil-sarayi.html';const URL0='https://baris-ogretmen.github.io/site-1/akil-sarayi.html';
(async()=>{const b=await chromium.launch({executablePath:await c.executablePath(),args:c.args,headless:true});const err=[];
const ac=async(w,h,q='',hiz=1,ek={})=>{const x=await b.newContext({viewport:{width:w,height:h},...ek});const g=await x.newPage();g.on('pageerror',e=>err.push(e.message));g.on('console',m=>m.type()==='error'&&!/ERR_/.test(m.text())&&err.push(m.text()));
 await x.route('**/*',r=>r.request().url().startsWith(URL0)?r.fulfill({contentType:'text/html; charset=utf-8',body:fs.readFileSync(H)}):r.abort());
 if(hiz>1)await g.addInitScript(k=>{const o=setTimeout,dn=Date.now,b0=dn();let ek=0;Date.now=()=>dn()+(ek+=400);window.setTimeout=(f,ms,...a)=>o(f,(ms||0)/k,...a)},hiz);await g.goto(URL0+q);return g};
if(process.argv[2]!=='gor'){
 // 1) bütün dersler: eski ve yeni, baştan sona
 let say=0;await Promise.all([0,1,2,3,4,5,6,7,8].map(async s=>{const g=await ac(390,844,'?sinif='+s,100);
  const r=await g.evaluate(async s=>{const w=ms=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,ms)));const D=q=>document.querySelector(q);const out=[];const n=KONULAR[s].length;
   for(let i=0;i<n;i++){D(`[data-i="${i}"]`).click();const K=KONULAR[s][i];if(!D('#b'))return ['giriş '+i];D('#b').click();
    for(let k=0;k<K[3].length;k++){let z=0;while(D('#b').disabled&&z++<50)await w(300);if(!D('.hud').textContent.includes(`${k+1}/${K[3].length}`))out.push('hud '+i);if(K[3][k][3]&&!D('.sahnec'))out.push('sahne '+i);D('#b').click()}
    D('#b').click();
    for(let k=0;k<K[3].length;k++){const c=[...document.querySelectorAll('.secenek button')].find(b=>b.textContent===K[3][k][0]+K[3][k][1]);if(!c){out.push('şık yok '+i+' '+k);break}c.click();const eski=c;let z=0;while(document.contains(eski)&&z++<50)await w(500)}
    if(!D('.yildiz')||D('.yildiz').textContent!=='⭐⭐⭐')out.push('bitiş '+i);D('#d').click()}
   const a=[...document.querySelectorAll('.konu .y')].filter(e=>e.textContent!=='⭐⭐⭐').length;if(a)out.push('yıldız kaydı '+a);return [n,...out,Object.keys(kayit).length]},s);say+=r[0];console.log(s,JSON.stringify(r));await g.context().close()}));console.log('ders',say);
 // 2) eski kayıt korunuyor mu
 {const g=await ac(390,844,'',1);await g.evaluate(()=>localStorage.setItem('akil_sarayi_v1','{"5-0":3,"5-1":2}'));await g.goto(URL0+'?sinif=5');console.log('eski kayıt',await g.$$eval('.konu[data-i="0"] .y,.konu[data-i="1"] .y',e=>e.map(x=>x.textContent)));
 // 3) metin birebir
 const M=JSON.parse(fs.readFileSync('/home/claude/is/mars.json'));await g.goto(URL0+'?sinif=4&ders=mars');await g.click('#tm');const t=await g.$$eval('.kita',e=>e.map(k=>[...k.querySelectorAll('p')].map(p=>p.textContent)));console.log('metin aynı',JSON.stringify(t)===JSON.stringify(M))}
 // 4) marş bütün adımlar
 {const g=await ac(390,844,'?sinif=1&ders=mars',60);const r=await g.evaluate(async()=>{const w=ms=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,ms)));const D=q=>document.querySelector(q),A=q=>[...document.querySelectorAll(q)];const o=[];
  o.push('ilk '+A('[data-m]').length);D('#hep').click();o.push('hepsi '+A('[data-m]').length);
  for(let i=0;i<10;i++){D(`[data-m="${i}"]`).click();const K=MARS[i];for(let k=0;k<K.length;k++){if(!A('.dz.on p')[0].textContent===K[k])o.push('x');D('#il').click()}if(A('.dz.on').length!==K.length)o.push('tam '+i);
   D('#sn').click();for(let v=0;v<3;v++)D('#az').click();if(A('.dz.on .soluk').length!==K.length)o.push('boş '+i);D('#ok').click();D('#sn').click();
   for(let k=0;k<K.length;k++)A('[data-j]').find(b=>b.textContent===K[k]).click();D('#sn').click();
   for(let k=0;k<K.length;k++){const p=D('.dz.on p').textContent;const c=A('[data-q]').find(b=>p.replace('______',b.textContent)===K[k]);if(A('[data-q]').length!==3)o.push('şık sayısı '+i+' '+k);if(!c){o.push('boşluk '+i+' '+k+p);break}c.click();let z=0;while(document.contains(c)&&z++<50)await w(300)}
   mars()}
  o.push('yıldız '+A('.y').map(e=>e.textContent).join(''));
  D('#gz').click();for(let k=0;k<10;k++){D('#gs').click();D(k===3?'#ty':'#ht').click()}o.push(D('h2').textContent,A('[data-m]').length);D('#b').click();
  D('#yr').click();for(let k=0;k<10;k++){const y=D('.mk h2').textContent;const i=OKUL.findIndex(x=>y===x[0]+' '+x[1]);const c=A('[data-x]').find(b=>+b.dataset.x===i);c.click();let z=0;while(document.contains(c)&&z++<50)await w(300)}o.push(D('h2').textContent);return o});console.log(r)}
 // 5) boşluk sorularında 300 tur: şık çakışması
 // 6) taşma
 for(const [w,h] of [[320,568],[390,844],[844,390],[768,1024],[1180,820],[1920,560],[1920,1080],[3840,2160]]){const g=await ac(w,h,'?sinif=4&ders=mars');const T=[];const bak=async ad=>{const f=await g.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,[...document.querySelectorAll('button')].filter(b=>b.scrollWidth>b.clientWidth+2).length]);if(f[0]>0||f[1])T.push(ad+f)};
  await bak('ana');for(let a=1;a<5;a++){await g.evaluate(a=>durak(9,a),a);await bak('d'+a)}await g.evaluate(()=>tumMetin(10));await bak('tum');await g.evaluate(()=>nerede(10));await bak('nerede');await g.evaluate(()=>{durum.sinif=8;sinif()});await bak('sinif');await g.evaluate(()=>ana());await bak('giris');console.log(w,h,T.length?T:'taşma yok');await g.context().close()}
}else{
 let n=0;const cek=async(g,ad,o={})=>g.screenshot({path:`g-${ad}.png`,...o});
 let g=await ac(390,844,'?sinif=4');await cek(g,'sinif');await g.evaluate(()=>mars());await cek(g,'mars');await g.evaluate(()=>durak(0,1));await cek(g,'d1',{fullPage:true});await g.evaluate(()=>durak(3,2));await g.click('[data-v="2"]');await cek(g,'d2',{fullPage:true});await g.evaluate(()=>durak(5,4));await cek(g,'d4',{fullPage:true});
 await g.evaluate(()=>{durum.sinif=5;sinif();document.querySelectorAll('[data-i]')[4].click();document.querySelector('#b').click()});await cek(g,'ders');
 g=await ac(1920,1080,'?sinif=4&ders=mars');await cek(g,'t-mars');await g.evaluate(()=>durak(9,1));await g.click('#il');await cek(g,'t-d1');g=await ac(1920,560,'?sinif=4&ders=mars');await g.evaluate(()=>durak(9,1));await cek(g,'cb-d1');
}
console.log('hata',[...new Set(err)]);await b.close()})().catch(e=>{console.log('ÇÖKTÜ',e.message);process.exit(1)})
