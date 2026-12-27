const fs=require('fs'),path=require('path'),vm=require('vm');const B=path.join(__dirname,'..');
global.window=global;global.addEventListener=()=>{};global.document={addEventListener(){}};global.localStorage={getItem(){return null},setItem(){}};
vm.runInThisContext(fs.readFileSync(B+'/cekirdek.js','utf8')+fs.readFileSync(B+'/motor/balik.js','utf8')+';globalThis.X={MOTOR,rasgele}');
const{T_,TUR,uret,tahmin,sinav}=X.MOTOR.balik._;
for(const tl of TUR){const g={tam:0,yuz:0,n:0,tekbol:[0,0,0]};for(let s=0;s<300;s++){const r=X.rasgele(s+1);const t=al=>sinav(r,tl).filter(x=>tahmin(x,al).canli===T_[x.t].canli).length;g.tam+=t(tl.map(q=>uret(r,q)))>=7;const y=tl.filter(q=>T_[q].bol===0).map(q=>uret(r,q));if(y.length)g.yuz+=t(y)>=7}console.log(tl.length,'tam örnekle geçme',g.tam/300,'yalnız yüzeyle geçme',g.yuz/300)}
