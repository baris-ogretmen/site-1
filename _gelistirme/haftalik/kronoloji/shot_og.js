const S=process.env.SITE||require('path').resolve(__dirname,'../../..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1200,height:630}});
const L=[['og-ebeveyn-kosesi.png','🌱','Ebeveyn Köşesi','Nebevi eğitim modeliyle anne-babalara kısa yazılar','linear-gradient(135deg,#1e1b4b,#4338ca 60%,#7c3aed)'],
['og-baris-ogretmen.png','🎓','Dijital Eğitim Üssü','Okul öncesinden ortaokula oyunlar, kitaplar, setler','linear-gradient(135deg,#7c2d12,#c2410c 55%,#db2777)']];
for(const [f,e,t,a,bg] of L){await p.goto('file://'+process.cwd()+'/og.html?'+new URLSearchParams({e,t,a,bg}));await p.waitForTimeout(600);await p.screenshot({path:S+'/gorseller/'+f})}
await b.close()})();
