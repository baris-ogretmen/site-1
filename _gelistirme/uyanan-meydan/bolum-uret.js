// 3 düzey × 8 dünya × 8 bölüm üretir → bolumler.js  (node bolum-uret.js)
const M=require('./mantik.js'),fs=require('fs');const B=[],gor=new Set();let kotu=0;
for(let z=0;z<3;z++){B[z]=[];for(let d=0;d<8;d++){B[z][d]=[];const ozet=[];for(let b=0;b<8;b++){const t0=Date.now();let L,y;for(let t=0;t<8;t++){L=M.yap(d,z,b,'v1-'+t,z===2?500:700);if(!L)continue;y=M.yaz(L);if(!gor.has(y))break;L=null;}
  if(!L){console.log('YOK',z,d,b);kotu++;B[z][d].push(null);continue;}gor.add(y);const c=M.coz(L,400);
  if(M.yaz(M.oku(y))!==y)throw 'yazım';B[z][d].push(y);ozet.push(`${L.w}x${L.h}/${M.bilgi(L).n}t/${L.H.length}h/ç${c.sol.length}/z${M.zorluk(L,c.A).toFixed(1)}/${Date.now()-t0}ms`);}
  console.log(['Minik','Orta','Usta'][z],M.KURAL[d],ozet.join('  '));}}
fs.writeFileSync('bolumler.js','/* bolum-uret.js çıktısı — elle düzeltilmez */\nconst BOLUMLER='+JSON.stringify(B)+';\n');console.log('eksik',kotu);
