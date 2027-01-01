// Üç WhatsApp durum görselini üretir. Kullanım: NODE_PATH=$(npm root -g) node durum.js <çıktı klasörü>   (tarayıcı yolu gerekirse CHROME=/yol)
const {chromium}=require('playwright'),path=require('path');const O=process.argv[2]||path.resolve(__dirname,'../../../gorseller');
(async()=>{const b=await chromium.launch(process.env.CHROME?{executablePath:process.env.CHROME,args:['--no-sandbox','--allow-file-access-from-files']}:{});
for(const [t,f] of [['hafta','nebevi-egitim-serisi-whatsapp.png'],['kitap','ben-ali-serisi-whatsapp.png'],['yazi','ebeveyn-kosesi-whatsapp.png']]){const p=await b.newPage({viewport:{width:1080,height:1920}});await p.goto('file://'+__dirname+'/durum.html?tip='+t);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(900);
console.log(t,'boş resim:',await p.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).length),'taşan:',await p.evaluate(()=>[...document.querySelectorAll('.u,.o,span,b')].filter(e=>{const r=e.getBoundingClientRect();return r.right>1060||r.bottom>1900}).map(e=>e.textContent)));
await p.screenshot({path:O+'/'+f});await p.close()}await b.close()})();
