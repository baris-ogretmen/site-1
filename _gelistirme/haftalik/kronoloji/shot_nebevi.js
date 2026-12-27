const S=process.env.SITE||require('path').resolve(__dirname,'../../..');
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+process.cwd()+'/nebevi.html');await p.waitForTimeout(900);
const o=await p.evaluate(()=>{const r=[];document.querySelectorAll('.kol').forEach(k=>{r.push([k.scrollHeight,k.clientHeight])});return r});console.log('kolon',JSON.stringify(o));
await p.screenshot({path:process.argv[2]||S+'/gorseller/nebevi-egitim-serisi-whatsapp.png'});await b.close()})();
