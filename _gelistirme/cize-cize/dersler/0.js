/* ANAOKULU — iki şık, ses esas, toplama yok */
{
const kuslar=()=>dizi('kus',4,230,170,180,.95);
const eslestir=n=>{for(let i=0;i<4;i++)K.kus(230+i*180,150,.95);const k=n>4?690/(n-1):180,x=n>4?155:230;for(let i=0;i<n;i++){const ex=x+i*k;if(i<4)C(dogru(230+i*180,200,ex,372),'yesil',null,{k:5});K.elma(ex,430,.9)}
 if(n<4)for(let i=n;i<4;i++)Y(230+i*180,260,'?',60,'kirmizi');if(n>4)for(let i=4;i<n;i++)C(daire(x+i*k,430,58),'kirmizi',null,{k:4,kes:1})};
D({id:'0-cok-az',g:0,d:'Matematik',t:'Çok mu, az mı, eşit mi?',kanca:'Kuşlar acıktı! Her kuşa bir elma düşecek mi?',
 kapak(){dizi('kus',3,250,190,250,1.5);dizi('elma',3,250,430,250,1.4)},
 async anlat(){const k=kuslar();await soyle('Bak, burada kuşlar var. Karınları aç.');const e=dizi('elma',3,230,430,180,.95);await soyle('Burada da elmalar var.');
  const c=[];await soyle('Saymadan da bulabiliriz! Her kuşu bir elmayla eşleştirelim.');for(let i=0;i<3;i++)c.push(C(dogru(230+i*180,215,230+i*180,372),'yesil'));await soyle('Bir kuşa bir elma. Bir kuşa bir elma. Bir kuşa bir elma.');
  const s=Y(770,330,'?',110,'kirmizi');zipla(k[3]);await soyle('Aaa! Bu kuşa elma kalmadı. Demek ki kuşlar çok, elmalar az.');temizle();
  await kaydir({gorev:'Artıya dokun, elma çiz. Hiçbir kuş elmasız kalmasın!',min:1,max:6,bas:1,ciz:eslestir,etiket:v=>v<4?'Elma az':v>4?'Elma çok':'Eşit!',hedef:v=>v===4,tamam:'İşte bu! Her kuşa bir elma düştü. Kuşlarla elmalar eşit.'});temizle();
  dizi('kus',2,380,170,240,1.1);dizi('elma',4,200,430,200,1);await sor({s:'Hangisi daha çok?',sik:[{ciz:()=>K.elma(),ad:'Elmalar'},{ciz:()=>K.kus(),ad:'Kuşlar'}],ipucu:'Eşleştirip bak: hangisi artıyor?',acik:'Evet! Elmalar daha çok.'});temizle();
  dizi('kus',3,260,170,240,1.1);dizi('elma',2,260,430,240,1);await sor({s:'Şimdi hangisi daha az?',sik:[{ciz:()=>K.elma(),ad:'Elmalar'},{ciz:()=>K.kus(),ad:'Kuşlar'}],ipucu:'Bir kuşa elma kalmadı. Hangisi az?',acik:'Doğru! Elmalar daha az.'})},
 son:'Aferin sana! Eşleştirince çoğu da azı da buldun.',
 merak:[['Sofrada ne işime yarar?',async()=>{dizi('cocuk',3,250,190,250,1.3);const b=dizi('bardak',3,250,440,250,1,{r:'mavi'});await soyle('Sofrayı kurarken her kişiye bir bardak koyarsın. Eksik kalırsa hemen görürsün!');zipla(b[1]);await bekle()}]]});

const sirada=[['elma','sari'],['yildiz']];
D({id:'0-oruntu',g:0,d:'Matematik',t:'Sırada ne var?',kanca:'Resimler sıraya girmiş. Bakalım sırada kim var?',
 kapak(){for(let i=0;i<4;i++)K[i%2?'yildiz':'elma'](160+i*225,300,1.8)},
 async anlat(){for(let i=0;i<2;i++){K.elma(120+i*320,250,1.1);await soyle('Elma.');K.yildiz(280+i*320,250,1.1);await soyle('Yıldız.')}C(daire(770,250,64),'ak',null,{kes:1});Y(770,250,'?',80,'turuncu');
  await soyle('Elma, yıldız, elma, yıldız. Hep aynı sırayla geliyor!');
  await sor({s:'Soru işaretinin yerine hangisi gelecek?',sik:[{ciz:()=>K.elma(),ad:'Elma'},{ciz:()=>K.yildiz(),ad:'Yıldız'}],ipucu:'Baştan söyle: elma, yıldız, elma, yıldız…',acik:'Evet, elma! Sıra yine başa döndü.'});temizle();
  const ad=['gunes','bulut','bulut'],say=['Güneş','bulut','bulut'];paralel(()=>{for(let i=0;i<6;i++)K[ad[i%3]](110+i*130,250,.95)});await soyle('Bu daha zor! Güneş, bulut, bulut. Güneş, bulut, bulut.');C(daire(890,250,60),'ak',null,{kes:1});
  await sor({s:'Şimdi kim gelecek?',sik:[{ciz:()=>K.gunes(),ad:'Güneş'},{ciz:()=>K.bulut(),ad:'Bulut'}],ipucu:'Güneş, bulut, bulut. Sonra hep kim geliyordu?',acik:'Harika! Güneş geldi.'});temizle();
  await kaydir({gorev:'Artıya dokun, sırayı sen uzat!',min:2,max:8,bas:2,ciz:v=>{C(egri([[60,330],[300,345],[620,325],[940,340]]),'gri');for(let i=0;i<v;i++)K[i%2?'cicek':'kalp'](110+i*112,260,.95)},etiket:v=>v%2?'Kalp':'Çiçek',hedef:v=>v===8,tamam:'Kocaman bir sıra yaptın! Kalp, çiçek, kalp, çiçek.'})},
 son:'Sıranın sırrını çözdün. Buna örüntü denir.',
 merak:[['Örüntü başka nerede var?',async()=>{for(let i=0;i<7;i++)C(dikd(130+i*108,170,96,250),'ak',i%2?null:'ak');await soyle('Yaya geçidine bak! Bir çizgi, bir boşluk, bir çizgi, bir boşluk. O da bir örüntü.')}]]});

const hece=async(kalip,heceler,ad)=>{temizle();K[kalip](500,190,2.4);await soyle(`Bu ne? ${ad}!`);const x0=500-(heceler.length-1)*85,L=[];paralel(()=>heceler.forEach((h,i)=>L.push(grup(()=>C(daire(0,0,46),'turuncu','sari'),{x:x0+i*170,y:460}))));await bekle();return[L,x0]};
D({id:'0-hece-alkis',g:0,d:'Türkçe',t:'Kelimeleri alkışla!',kanca:'Kelimelerin içinde minik parçalar saklı. Alkışlayınca ortaya çıkıyorlar!',
 kapak(){K.araba(500,200,3);for(let i=0;i<3;i++)C(daire(300+i*200,470,52),'turuncu','sari')},
 async anlat(){const oyna=async(k,h,a,son)=>{const[L]=await hece(k,h,a);await dokun({gorev:'Yuvarlaklara sırayla dokun, sen de alkışla!',ogeler:L,adlar:h,uygun:i=>i===L.filter(g=>g._ok).length,ipucu:'Soldan sağa gidelim. Sıradaki yuvarlağa dokun.',olay:async(i,g)=>{g._ok=1;nota(440+i*110,0,.12,.12);zipla(g);await soyle(h[i]+'.')}});await soyle(son)};
  await oyna('elma',['El','ma'],'Elma','El, ma. İki alkış!');await oyna('araba',['A','ra','ba'],'Araba','A, ra, ba. Üç alkış!');temizle();
  K.kus(500,200,2.6);const nk=n=>()=>{for(let i=0;i<n;i++)C(daire((i-(n-1)/2)*56,0,22),'turuncu','sari')};
  await sor({s:'Kuş! Kaç kere alkışlarsın?',sik:[{ciz:nk(1),ad:'Bir alkış'},{ciz:nk(2),ad:'İki alkış'}],ipucu:'Yavaşça söyle: kuş. Parçalanıyor mu?',acik:'Doğru! Kuş, tek alkış.'});temizle();
  K.kedi(500,200,2.6);await sor({s:'Kedi! Kaç kere alkışlarsın?',sik:[{ciz:nk(2),ad:'İki alkış'},{ciz:nk(3),ad:'Üç alkış'}],ipucu:'Alkışlayalım: ke, di.',acik:'Evet! Ke, di. İki alkış.'})},
 son:'Bravo! Kelimeleri parçalarına ayırdın.',
 merak:[['Adımı da alkışlar mıyım?',async()=>{K.cocuk(500,270,3.6,{kol:1});await soyle('Tabii! Adını yavaşça söyle ve her parçada bir kez alkışla.');ara(1200);await soyle('Kaç kez alkışladın? Şimdi sevdiğin birinin adını dene.')}]]});

const su=()=>{C(egri([[90,250],[230,238],[370,254],[510,240],[650,254],[790,240],[910,250]]),'mavi');C(kirik([[90,190],[90,560],[910,560],[910,190]]),'ak');};
const suDolgu=()=>C('M90 250L910 250L910 560L90 560Z','mavi','mavi',{k:1});
D({id:'0-yuzer-batar',g:0,d:'Fen ve Doğa',t:'Yüzer mi, batar mı?',kanca:'Suya bir şey bırakınca ne olur? Hadi deneyelim!',
 kapak(){K.ordek(500,205,2.2);C('M60 290L940 290L940 570L60 570Z','mavi','mavi');K.taskaya(260,490,1.4);K.balik(720,430,1.5)},
 async anlat(){suDolgu();su();await soyle('Kocaman bir kap su çizdik.');const y=K.yaprak(300,90,1.1),t=K.taskaya(700,90,1.1);await soyle('Bir yaprağımız, bir de taşımız var.');
  await sor({s:'Hangisi suyun dibine iner?',sik:[{ciz:()=>K.taskaya(),ad:'Taş'},{ciz:()=>K.yaprak(),ad:'Yaprak'}],ipucu:'İkisini de bırakıp görelim. Bir daha düşün!',acik:'Tahminin güzel. Şimdi dene!'});
  await dokun({gorev:'Resimlere dokun, suya bırak!',ogeler:[y,t],adlar:['Yaprak','Taş'],olay:async(i,g)=>{if(i){hareket(g,{y:520},900);await soyle('Cup! Taş battı.')}else{hareket(g,{y:232},700);hareket(g,{y:222},250);hareket(g,{y:232},250);await soyle('Yaprak suyun üstünde kaldı. Yüzüyor!')}}});
  const e=K.elma(400,80,1),o=K.top(590,80,1);await soyle('Peki elma ile top?');
  await dokun({gorev:'Onları da suya bırak!',ogeler:[e,o],adlar:['Elma','Top'],olay:async(i,g)=>{hareket(g,{y:228},700);hareket(g,{y:216},240);hareket(g,{y:228},240);await soyle(i?'Topun içi hava dolu. Yüzüyor!':'Şaşırdın mı? Elma da yüzer. İçinde minik hava boşlukları var.')}})},
 son:'Denedin ve gördün. İşte bilim insanları da böyle yapar!',
 merak:[['Kocaman gemi neden batmıyor?',async()=>{C('M60 330L940 330L940 570L60 570Z','mavi','mavi');C(cokgen([[220,240],[780,240],[700,400],[300,400]]),'ak','kirmizi');C(dikd(430,150,150,90),'ak','sari');await soyle('Geminin içi büyük ve boş. Boşluğun içinde hava var. Bu yüzden su onu taşır.')}]]});
}
