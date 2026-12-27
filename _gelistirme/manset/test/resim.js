// node test/resim.js : haber resimlerini oyunun kendi çizimleriyle PNG yapar → gorseller/manset/ (yeni konu eklenince çalıştır)
const{ac}=require('./tam.js');const fs=require('fs'),path=require('path');const D=path.join(__dirname,'../../../gorseller/manset');fs.mkdirSync(D,{recursive:true});
(async()=>{const{e,w,hata}=ac(1280,720);await new Promise(r=>setTimeout(r,60));const l=JSON.parse(e("JSON.stringify(Object.keys(KONU).map(k=>['konu:'+k,'',k]).concat([['yol','sayi','yol-sayi'],['yol','blok','yol-blok'],['yol','dagit','yol-dagit']],Object.keys(MOTOR).filter(m=>m!=='yol').map(m=>[m,'',m])))"));
for(const[m,t,ad]of l){e(`var K=document.createElement('canvas');K.width=840;K.height=472;kucuk(K,'${m}',{tur:'${t}'})`);fs.writeFileSync(path.join(D,ad+'.png'),e('K').__n.toBuffer('image/png'))}
console.log(l.length,'resim',hata.length?hata:'temiz');w.close()})()
