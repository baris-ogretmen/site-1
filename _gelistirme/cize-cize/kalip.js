/* El çizimi kalıplar: merkez (0,0), yaklaşık 100×100 kutu */
const K={};const kal=(ad,fn)=>K[ad]=(x=0,y=0,s=1,o={})=>grup(()=>fn(o),{x,y,s});
kal('elma',o=>{C(egri([[0,-22],[24,-32],[42,-10],[32,28],[8,42],[-8,42],[-32,28],[-42,-10],[-24,-32]],true),o.r||'kirmizi',o.r||'kirmizi');C(egri([[0,-22],[3,-36],[10,-46]]),'kahve');C(egri([[6,-36],[24,-48],[34,-38],[18,-31]],true),'yesil','yesil')});
kal('kus',o=>{C(egri([[-34,2],[-18,-26],[10,-30],[30,-14],[28,14],[6,30],[-18,24]],true),o.r||'mavi',o.r||'mavi');C(kirik([[30,-12],[48,-4],[30,3]]),'turuncu','turuncu');C(egri([[-12,-4],[4,14],[14,-4]]),o.r||'mavi');C(kirik([[-32,4],[-54,-10],[-50,14],[-28,14]]),o.r||'mavi',o.r||'mavi');C(daire(15,-13,2.6),'ak');C('M-2 30L-4 44M10 29L10 44','turuncu')});
kal('ordek',o=>{C(egri([[-48,2],[-30,14],[-6,4],[4,-8],[2,-32],[18,-44],[34,-32],[32,-12],[44,10],[32,36],[-6,42],[-36,30]],true),'sari','sari');C(kirik([[33,-32],[54,-24],[33,-18]]),'turuncu','turuncu');C(daire(21,-29,2.6),'ak');C(egri([[-18,16],[2,28],[20,12]]),'turuncu')});
kal('yildiz',o=>{const p=[];for(let i=0;i<10;i++)p.push(kut(0,0,i%2?19:44,90-i*36));C(cokgen(p),o.r||'sari',o.r||'sari')});
kal('gunes',o=>{C(daire(0,0,26),'sari','sari');for(let i=0;i<8;i++){const a=kut(0,0,35,i*45),b=kut(0,0,49,i*45);C(dogru(...a,...b),'turuncu')}});
kal('bulut',o=>C(egri([[-46,18],[-48,-2],[-28,-12],[-16,-30],[10,-30],[22,-14],[44,-10],[48,12],[30,22],[-10,22]],true),o.r||'mavi',o.r||'mavi'));
kal('top',o=>{C(daire(0,0,40),'turuncu','turuncu');C('M-40 0Q0 6 40 0M0-40Q-5 0 0 40M-28-28Q-6 0-28 28M28-28Q6 0 28 28','ak',null,{k:4})});
kal('taskaya',o=>C(egri([[-42,22],[-36,-12],[-10,-28],[22,-22],[42,4],[36,26],[0,30]],true),'ak','gri'));
kal('yaprak',o=>{C(egri([[-40,24],[-26,-14],[14,-32],[42,-30],[30,8],[-6,28]],true),o.r||'yesil',o.r||'yesil');C(egri([[-48,32],[-10,4],[30,-20]]),'ak',null,{k:3})});
kal('cicek',o=>{C(dogru(0,8,0,50),'yesil');C(egri([[0,38],[20,24],[26,34],[4,42]]),'yesil','yesil');for(let i=0;i<5;i++){const[a,b]=kut(0,-10,20,90+i*72);C(daire(a,b,12),o.r||'pembe',o.r||'pembe')}C(daire(0,-10,9),'sari','sari')});
kal('lale',o=>{C(dogru(0,4,0,52),'yesil');C(egri([[0,50],[-26,30],[-30,4],[-14,24],[0,50]]),'yesil','yesil');C(egri([[0,50],[24,32],[30,10],[14,26],[0,50]]),'yesil','yesil');C(egri([[0,8],[-22,-2],[-26,-30],[-22,-46],[-10,-30],[0,-48],[10,-30],[22,-46],[26,-30],[22,-2]],true),'kirmizi','kirmizi')});
kal('kalp',o=>C(egri([[0,40],[-38,4],[-36,-24],[-16,-32],[0,-14],[16,-32],[36,-24],[38,4]],true),o.r||'pembe',o.r||'pembe'));
kal('ev',o=>{C(dikd(-34,-8,68,54),'ak',o.r||'turuncu');C(kirik([[-46,-6],[0,-46],[46,-6],[-46,-6]]),'kirmizi','kirmizi');C(dikd(-9,18,18,28),'kahve','kahve');if(!o.sade){C(dikd(-27,4,13,13),'mavi','mavi');C(dikd(15,4,13,13),'mavi','mavi')}});
kal('araba',o=>{C(egri([[-50,16],[-48,-4],[-28,-8],[-14,-30],[16,-30],[30,-8],[48,-2],[50,16]])+'L-50 16Z',o.r||'kirmizi',o.r||'kirmizi');C(kirik([[-20,-8],[-10,-23],[13,-23],[22,-8],[-20,-8]]),'mavi','mavi');C(daire(-26,18,11),'ak','gri');C(daire(27,18,11),'ak','gri')});
kal('cocuk',o=>{const r=o.r||'mavi';C(daire(0,-30,17),'ak',o.ten||'turuncu');C(o.sac==='uzun'?egri([[-17,-14],[-21,-36],[0,-52],[21,-36],[17,-14]]):egri([[-17,-32],[-10,-48],[4,-50],[17,-34],[4,-41],[-17,-32]]),'kahve',o.sac==='uzun'?null:'kahve');C(`M-6-32L-6-30M6-32L6-30`,'ak');C(o.uzgun?'M-6-19Q0-25 6-19':'M-7-24Q0-16 7-24','ak',null,{k:4});C(cokgen([[-12,-11],[12,-11],[15,20],[-15,20]]),r,r);const k=o.kol||0;C(kirik([[-12,-7],[-30,8-k*26]])+kirik([[12,-7],[30,8-(o.kol2??k)*26]]),'ak');C(dogru(-7,20,o.kos?-20:-9,46)+dogru(7,20,o.kos?18:9,o.kos?40:46),'ak')});
kal('kedi',o=>{C(egri([[-30,-6],[-34,-38],[-14,-28],[14,-28],[34,-38],[30,-6],[24,18],[0,26],[-24,18]],true),o.r||'turuncu',o.r||'turuncu');C('M-12-8L-12-4M12-8L12-4M-4 4L4 4 0 8ZM0 8Q-6 16-11 10M0 8Q6 16 11 10','ak',null,{k:4});C('M-18 6L-44 2M-18 10L-42 14M18 6L44 2M18 10L42 14','ak',null,{k:3})});
kal('balik',o=>{C(egri([[40,0],[14,-24],[-20,-16],[-34,0],[-20,16],[14,24]],true),o.r||'mavi',o.r||'mavi');C(kirik([[-32,0],[-52,-18],[-52,18],[-32,0]]),o.r||'mavi',o.r||'mavi');C(daire(20,-6,2.6),'ak')});
kal('kurbaga',o=>{C(egri([[-36,20],[-34,-8],[-22,-20],[22,-20],[34,-8],[36,20],[0,30]],true),'yesil','yesil');C(daire(-17,-25,9),'yesil','yesil');C(daire(17,-25,9),'yesil','yesil');C('M-17-26L-17-24M17-26L17-24','ak');C('M-18 0Q0 14 18 0','ak',null,{k:4});C('M-34 18Q-52 20-46 32L-26 30M34 18Q52 20 46 32L26 30','yesil')});
kal('ampul',o=>{C(egri([[-14,24],[-18,8],[-32,-10],[-24,-36],[0,-46],[24,-36],[32,-10],[18,8],[14,24]]),o.yan?'sari':'ak',o.yan?'sari':null);C('M-13 26L13 26M-12 34L12 34M-6 42L6 42','gri');C('M-8 22L-8-4 0 4 8-4 8 22',o.yan?'turuncu':'gri',null,{k:3});if(o.yan)for(let i=0;i<7;i++)C(dogru(...kut(0,-12,46,i*30),...kut(0,-12,62,i*30)),'sari')});
kal('buyutec',o=>{C(daire(-8,-10,28),'mavi','mavi');C(dogru(12,12,42,44),'kahve',null,{k:11})});
kal('kitap',o=>{C(egri([[0,-20],[-24,-30],[-50,-24]])+'L-50 26'+egri([[-50,26],[-24,20],[0,32]]).replace('M','L')+'Z',o.r||'mavi',o.r||'mavi');C(egri([[0,-20],[24,-30],[50,-24]])+'L50 26'+egri([[50,26],[24,20],[0,32]]).replace('M','L')+'Z',o.r||'mavi',o.r||'mavi')});
kal('bardak',o=>{C(kirik([[-26,-40],[-20,42],[20,42],[26,-40]]),'ak');const d=o.d??.7,y=42-78*d,w=20+6*d;C(cokgen([[-w,y],[w,y],[20,40],[-20,40]]),o.r||'sari',o.r||'sari')});
kal('agac',o=>{const m=o.m??1;C('M-9 50Q-4 10-7-6L7-6Q5 14 10 50Z','kahve','kahve');C('M-4 4L-26-18M4 0L28-20M0-4L0-30','kahve');
 const t=[[-24,-26],[-6,-44],[18,-38],[30,-20],[4,-22],[-32,-10],[14,-52],[-20,-48]];
 if(m===0)t.slice(0,7).forEach(([a,b],i)=>C(daire(a,b,i%2?5:7),'pembe','pembe',{k:4}));
 if(m===1)C(egri([[-42,-8],[-46,-34],[-24,-58],[6,-64],[36,-52],[46,-26],[34,-6],[0,0]],true),'yesil','yesil');
 if(m===2){t.slice(0,4).forEach(([a,b])=>C(egri([[a-6,b+5],[a,b-6],[a+8,b-3],[a+3,b+6]],true),'turuncu','turuncu',{k:4}));[[-34,40],[26,46],[38,30],[-20,52]].forEach(([a,b])=>C(egri([[a-6,b+4],[a,b-5],[a+8,b-2],[a+3,b+5]],true),'sari','sari',{k:4}))}
 if(m===3){C('M-30-22Q-24-28-18-14M22-24Q28-28 32-18M-5-34Q0-38 5-33','mavi',null,{k:8});for(let i=0;i<7;i++)C(daire(-48+i*16,-50+((i*37)%90),2.4),'mavi','mavi',{k:3})}});
/* hayvan/nesne dizisi: hepsi aynı anda çizilir */
const dizi=(k,n,x,y,dx,s=.8,o)=>{let a;paralel(()=>{a=Array.from({length:n},(_,i)=>K[k](x+i*dx,y,s,o))});return a};
