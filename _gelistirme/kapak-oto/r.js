const {chromium}=require('playwright');const fs=require('fs');(async()=>{const D=process.argv[2];const L=JSON.parse(fs.readFileSync(D+'/liste.json'));
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:675}});await p.goto('file://'+D+'/t.html');await p.waitForTimeout(500);
for(const x of L){await p.evaluate(x=>{const B=document.body;B.style.setProperty('--c1',x.c1);B.style.setProperty('--c2',x.c2);
document.getElementById('lab').textContent=x.lab;const kd=document.getElementById('kd');kd.textContent=x.kademe;kd.style.display=x.kademe?'':'none';
document.getElementById('e').textContent=x.e;const h=document.getElementById('h');h.textContent=x.baslik;const n=x.baslik.length;B.style.setProperty('--fs',(n<22?92:n<40?76:n<64?62:52)+'px')},x);
await p.screenshot({path:'/home/claude/site-1/gorseller/oto-kapak-'+x.id+'.jpg',type:'jpeg',quality:84});}
await b.close();console.log('bitti',L.length)})();
