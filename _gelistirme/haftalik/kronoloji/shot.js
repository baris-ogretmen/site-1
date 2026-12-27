const S=process.env.SITE||require('path').resolve(__dirname,'../../..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const [f,w,h,o] of [['ben',1080,1920,S+'/gorseller/ben-ali-serisi-whatsapp.png'],['eb',1080,1920,S+'/gorseller/ebeveyn-kosesi-whatsapp.png'],['ak',1280,720,S+'/gorseller/asistan-vitrin-kapak.png']]){
const p=await b.newPage({viewport:{width:w,height:h}});await p.goto('file://'+process.cwd()+'/'+f+'.html');await p.waitForTimeout(800);await p.screenshot({path:o});await p.close()}
await b.close()})();
