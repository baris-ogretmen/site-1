/* OKUL ÖNCESİ · MATEMATİK — iki şık, ses esas, rakamla işlem yok */
{
const S1=['Bir','İki','Üç','Dört','Beş','Altı','Yedi','Sekiz','Dokuz','On'];
const Z={1:[[0,0]],2:[[-22,0],[22,0]],3:[[-24,18],[0,-22],[24,18]],4:[[-22,-22],[22,-22],[-22,22],[22,22]],5:[[-28,-28],[28,-28],[0,0],[-28,28],[28,28]],6:[[-26,-30],[26,-30],[-26,0],[26,0],[-26,30],[26,30]]};
const zar=(n,x=0,y=0,s=1,r='kirmizi')=>grup(()=>{C(dikd(-52,-52,104,104),'ak',null,{k:5});Z[n].forEach(([a,b])=>C(daire(a,b,9),r,r,{k:4}))},{x,y,s});
const tik=()=>C('M-34 4L-10 30 38-30','yesil',null,{k:12}),carpi=()=>C('M-30-30L30 30M30-30L-30 30','kirmizi',null,{k:12});
const tabak=(x,y,s=1)=>grup(()=>C(oval(0,0,110,40),'mavi','mavi'),{x,y,s});
const kurabiye=(x,y,s=1)=>grup(()=>{C(daire(0,0,30),'kahve','kahve');[[-10,-8],[10,-4],[-2,12]].forEach(([a,b])=>C(daire(a,b,3),'ak'))},{x,y,s});
const yer=(y,r='yesil')=>C(egri([[50,y],[300,y-8],[640,y+6],[950,y-2]]),r);

D({id:'0-mat-say',g:0,d:'Matematik',t:'Kaç ördek var?',kanca:'Ördekler göle atlıyor! Hepsini sayabilir miyiz?',
 kapak(){C('M60 380L940 380L940 560L60 560Z','mavi','mavi');dizi('ordek',4,200,320,200,1.5)},
 async anlat(){C('M60 400L940 400L940 560L60 560Z','mavi','mavi');const L=dizi('ordek',5,140,150,180,1);await soyle('Ördekler suya atlamak istiyor.');
  let n=0;await dokun({gorev:'Her ördeğe bir kere dokun. Birlikte sayalım!',ogeler:L,adlar:S1.slice(0,5).map(()=>'Ördek'),olay:async(i,g)=>{hareket(g,{y:400},500);nota(400+n*60,0,.15);await soyle(S1[n++]+'.')}});
  await soyle('En son beş dedik. Demek ki beş ördek var!');temizle();
  zar(3,500,270,3);ara(500);await soyle('Hızlıca bak! Saymadan söyleyebilir misin?');await sor({s:'Bununla aynı sayıda nokta hangisinde var?',sik:[{ciz:()=>Z[3].forEach(([a,b])=>C(daire(a,b,12),'mavi','mavi')),ad:'Üç nokta'},{ciz:()=>Z[5].forEach(([a,b])=>C(daire(a,b,12),'mavi','mavi')),ad:'Beş nokta'}],ipucu:'Parmağınla say: bir, iki, üç.',acik:'Evet! Üç nokta. Bir bakışta gördün.'});temizle();
  await kaydir({gorev:'Artıya dokun, her kutuya bir elma koy!',min:0,max:10,bas:0,ciz:v=>{for(let i=0;i<10;i++){const x=150+(i%5)*175,y=170+(i/5|0)*200;C(dikd(x-78,y-84,156,168),'gri',null,{k:4});if(i<v)K.elma(x,y,1.2)}},etiket:v=>v?S1[v-1]:'Boş',hedef:v=>v===10,tamam:'On! Bütün kutular doldu. Her kutuda bir elma var.'});temizle();
  dizi('cicek',4,230,270,180,1.6);await sor({s:'Kaç çiçek var?',sik:[{ciz:()=>zar(4),ad:'Dört nokta'},{ciz:()=>zar(6),ad:'Altı nokta'}],ipucu:'Her çiçeğe parmağınla bir kere dokunarak say.',acik:'Doğru! Dört çiçek var.'})},
 son:'Her şeye bir kere dokunup sayarsan kaç tane olduğunu bulursun.',
 merak:[['Ondan sonra ne var?',async()=>{const a=[];paralel(()=>{for(let i=0;i<20;i++)a.push(K.yildiz(110+(i%10)*87,190+(i/10|0)*190,.8,{r:i<10?'sari':'pembe'}))});await soyle('Bir, iki, üç, dört, beş, altı, yedi, sekiz, dokuz, on.');await soyle('On bir, on iki, on üç, on dört, on beş.');await soyle('On altı, on yedi, on sekiz, on dokuz, yirmi! Yirmi yıldız saydık.');zipla(a[19]);await bekle()}]]});

const roket=(x,y,s,ates)=>grup(()=>{C(egri([[-34,50],[-38,-10],[0,-92],[38,-10],[34,50]])+'Z','ak','mavi');C(daire(0,-18,15),'ak','sari');C(kirik([[-36,14],[-64,58],[-34,50]]),'kirmizi','kirmizi');C(kirik([[36,14],[64,58],[34,50]]),'kirmizi','kirmizi');if(ates)C(egri([[-22,56],[-14,92],[0,120],[14,92],[22,56]]),'turuncu','sari')},{x,y,s});
const kule=(n,x,r)=>grup(()=>{for(let i=0;i<n;i++)C(dikd(-48,-(i+1)*62,96,58),'ak',r,{k:5})},{x,y:500});
D({id:'0-mat-geri-say',g:0,d:'Matematik',t:'Üç, iki, bir… Roket!',kanca:'Roket kalkmadan önce geriye doğru sayılır. Sen de kaptan ol!',
 kapak(){roket(500,250,2.2,1);for(let i=0;i<3;i++)K.yildiz(150+i*90,140+i*130,.8)},
 async anlat(){roket(760,330,2);const L=[];paralel(()=>{for(let i=0;i<5;i++)L.push(grup(()=>C(daire(0,0,34),'turuncu','sari'),{x:240,y:510-i*100}))});await soyle('Roketin beş ışığı var. Üstten aşağıya doğru sönecekler.');
  let k=5;await dokun({gorev:'En üstteki ışıktan başla, sırayla söndür!',ogeler:L,adlar:S1.slice(0,5),uygun:i=>i===k-1,ipucu:'Önce en üstte yanan ışığa dokun.',olay:async(i,g)=>{nota(300+k*70,0,.2);k--;const p=soyle(S1[i]+'.');sil(g);await p}});
  await soyle('Hiç ışık kalmadı. Buna sıfır deriz.');temizle();
  await kaydir({gorev:'Artıya dokun, roketi yıldızlara uçur!',min:0,max:6,bas:0,ciz:v=>{for(let i=0;i<6;i++)K.yildiz(180+i*130+(i>2?90:0),90+(i%2)*80,.6);yer(560);roket(500,440-v*50,1.2,v>0)},etiket:v=>v?'Yükseliyor!':'Hazır',hedef:v=>v===6,tamam:'Beş, dört, üç, iki, bir, sıfır… Uçtuk!'});temizle();
  const kl=[kule(4,250,'pembe'),kule(2,500,'sari'),kule(5,750,'mavi')],sira=[1,0,2];let j=0;await soyle('Üç kule var. Boyları farklı.');
  await dokun({gorev:'En kısa kuleden başla, en uzuna doğru dokun!',ogeler:kl,adlar:['Dört katlı','İki katlı','Beş katlı'],uygun:i=>i===sira[j],ipucu:'Kalan kulelerin en kısası hangisi?',olay:async(i,g)=>{j++;zipla(g);await soyle(['Dört kat.','İki kat. En kısası.','Beş kat. En uzunu!'][i])}});temizle();
  zar(3,190,280,1.5);C(ok(290,280,370,280),'gri');zar(4,470,280,1.5);C(ok(570,280,650,280),'gri');C(daire(760,280,80),'ak',null,{kes:1});Y(760,280,'?',90,'turuncu');
  await sor({s:'Üç, dört… Dörtten sonra hangisi gelir?',sik:[{ciz:()=>zar(5),ad:'Beş nokta'},{ciz:()=>zar(2),ad:'İki nokta'}],ipucu:'Bir nokta daha ekle.',acik:'Evet, beş! Dörtten sonra beş gelir.'})},
 son:'İleriye de saydın, geriye de saydın. Hiç kalmayınca sıfır dedin.',
 merak:[['Ondan geriye nasıl sayarım?',async()=>{paralel(()=>{for(let i=0;i<10;i++)C(dikd(90+i*84,150+i*36,76,390-i*36),'ak',['sari','pembe'][i%2],{k:4})});await soyle('Merdivenden iner gibi! On, dokuz, sekiz, yedi, altı…');await soyle('Beş, dört, üç, iki, bir. Yere geldik!')}]]});

const kay=()=>{C(kirik([[720,520],[720,180],[790,180],[960,520]]),'turuncu');C('M720 260L760 260M720 340L800 340M720 420L845 420','turuncu')};
D({id:'0-mat-sira',g:0,d:'Matematik',t:'Birinci kim, sonuncu kim?',kanca:'Hayvanlar kaydırak için sıraya girdi. Kim kaçıncı sırada?',
 kapak(){K.kedi(720,300,2);K.kurbaga(470,320,1.9);K.ordek(220,310,1.9);yer(430)},
 async anlat(){kay();yer(530);const a=K.kedi(600,470,1),b=K.ordek(450,475,1),c=K.kurbaga(300,480,1),e=K.kus(150,475,1);await soyle('Kaydırağın önünde bir sıra var.');
  zipla(a);await soyle('Kedi en önde. Kedi birinci.');zipla(b);await soyle('Arkasında ördek var. Ördek ikinci.');zipla(c);await soyle('Kurbağa üçüncü.');zipla(e);await soyle('Kuş dördüncü. En sonda o var.');
  await dokun({gorev:'İkinci sıradaki hayvana dokun!',ogeler:[a,b,c,e],kac:1,adlar:['Kedi','Ördek','Kurbağa','Kuş'],uygun:i=>i===1,ipucu:'Kaydırağa en yakın olan birinci. Ondan sonraki?',olay:async(i,g)=>{zipla(g);await soyle('Evet! Ördek ikinci.')}});
  await sor({s:'Üçüncü sırada kim var?',sik:[{ciz:()=>K.kurbaga(),ad:'Kurbağa'},{ciz:()=>K.kedi(),ad:'Kedi'}],ipucu:'Kediden başla: birinci, ikinci, üçüncü.',acik:'Doğru! Kurbağa üçüncü.'});
  paralel(()=>{hareket(a,{x:770,y:140},500);hareket(b,{x:600},500);hareket(c,{x:450},500);hareket(e,{x:300},500)});await soyle('Kedi kaydırağa çıktı. Herkes bir adım ilerledi.');
  await sor({s:'Şimdi sıranın birincisi kim?',sik:[{ciz:()=>K.ordek(),ad:'Ördek'},{ciz:()=>K.kus(),ad:'Kuş'}],ipucu:'Kaydırağa en yakın olana bak.',acik:'Evet! Sıra ördeğe geldi. Artık birinci o.'});temizle();
  await kaydir({gorev:'Kırmızı arabayı sürükle, yarışı birinci bitirsin!',min:0,max:3,bas:0,ciz:v=>{for(let i=0;i<8;i++)C(dikd(890+(i%2)*28,110+i*50,28,50),'ak',i%2?null:'ak',{k:3});['mavi','sari','yesil'].forEach((r,i)=>{const x=250+i*200-(v>i?90:0);K.araba(x,190+i*70,1.1,{r})});K.araba(130+v*230,440,1.3)},etiket:v=>['Dördüncü','Üçüncü','İkinci','Birinci'][v],hedef:v=>v===3,tamam:'Kırmızı araba birinci oldu! En öne geçti.'})},
 son:'Birinci, ikinci, üçüncü… Artık kimin kaçıncı olduğunu biliyorsun.',
 merak:[['Ortadaki kim?',async()=>{K.elma(250,280,1.6);const o=K.yildiz(500,280,1.6);K.kalp(750,280,1.6);await soyle('Elma ilk sırada. Kalp son sırada.');zipla(o);await soyle('İkisinin arasındaki yıldız ise ortada!')}]]});

const ayi=(x,y,s)=>grup(()=>{C(daire(-26,-30,13),'kahve','kahve');C(daire(26,-30,13),'kahve','kahve');C(daire(0,0,38),'kahve','kahve');C(oval(0,14,17,13),'ak','sari',{k:4});C('M-13-8L-13-4M13-8L13-4','ak');C(daire(0,8,4),'ak','ak',{k:4});C('M-7 18Q0 24 7 18','ak',null,{k:4})},{x,y,s});
D({id:'0-mat-boyut',g:0,d:'Matematik',t:'Üç ayının üç yatağı',kanca:'Üç ayı uyumak istiyor. Ama hangisi hangi yatağa sığar?',
 kapak(){[[200,.9],[450,1.4],[770,2]].forEach(([x,s])=>ayi(x,430-58*s,s*1.4));yer(470,'kahve')},
 async anlat(){const yatak=(x,w)=>{C(dikd(x-w/2,470,w,44),'ak','mavi');C(dogru(x-w/2,410,x-w/2,550),'kahve');C(dogru(x+w/2,470,x+w/2,550),'kahve')};paralel(()=>{yatak(170,150);yatak(440,240);yatak(780,340)});
  const L=[ayi(200,170,2),ayi(500,190,.8),ayi(760,180,1.4)],hd=[[780,388],[170,436],[440,412]],s=[1,2,0];let j=0;await soyle('Üç ayı var. Biri küçük, biri orta, biri büyük.');
  await dokun({gorev:'Küçükten başla! Her ayıyı yatağına götür.',ogeler:L,adlar:['Büyük ayı','Küçük ayı','Orta ayı'],uygun:i=>i===s[j],ipucu:'Kalanların en küçüğü hangisi?',olay:async(i,g)=>{j++;hareket(g,{x:hd[i][0],y:hd[i][1]},700);await soyle(['Büyük ayı büyük yatağa.','Küçük ayı küçük yatağa.','Orta ayı orta boy yatağa.'][i])}});temizle();
  await kaydir({gorev:'Mavi kalemi uzat. Kırmızıdan daha uzun olsun!',min:2,max:9,bas:3,ciz:v=>{const kl=(y,u,r)=>{C(dikd(110,y,u,64),'ak',r);C(cokgen([[110+u,y],[170+u,y+32],[110+u,y+64]]),'ak','sari')};C(dogru(110,100,110,480),'gri',null,{kes:1});kl(160,480,'kirmizi');kl(340,v*80,'mavi')},etiket:v=>v<6?'Mavi kısa':v===6?'İkisi eşit':'Mavi uzun',hedef:v=>v>6,tamam:'Şimdi mavi kalem uzun, kırmızı kalem kısa kaldı!'});temizle();
  C(dikd(230,90,60,420),'ak','kahve');C(dikd(620,90,180,420),'ak','kahve');await soyle('İki ağaç gövdesi. Boyları aynı! Ama biri ince, biri kalın.');
  await sor({s:'Hangisi kalın?',sik:[{ciz:()=>C(dikd(-34,-60,68,120),'ak','kahve'),ad:'Kalın gövde'},{ciz:()=>C(dikd(-9,-60,18,120),'ak','kahve'),ad:'İnce gövde'}],ipucu:'Kucaklaman daha zor olan hangisi?',acik:'Evet! Bu gövde kalın.'});temizle();
  K.cicek(300,350,1);K.agac(690,310,2.6);yer(440);await sor({s:'Hangisi daha kısa?',sik:[{ciz:()=>K.cicek(),ad:'Çiçek'},{ciz:()=>K.agac(0,5),ad:'Ağaç'}],ipucu:'İkisinin de yerden ne kadar yükseldiğine bak.',acik:'Doğru! Çiçek kısa, ağaç uzun.'})},
 son:'Büyük, küçük, uzun, kısa, ince, kalın. Yan yana koyunca hemen gördün!',
 merak:[['Kısa olan hep küçük müdür?',async()=>{C(dikd(170,110,50,400),'ak','yesil');C(dikd(420,330,400,180),'ak','turuncu');await soyle('Yeşil olan uzun ama incecik. Turuncu olan kısa ama geniş!');await soyle('Bir şeye bakarken hem boyuna hem enine bakabilirsin.')}]]});

const terazi=(e,sol,sag)=>{/* e: + sağ ağır */const d=e*70;C(kirik([[440,540],[500,300],[560,540],[440,540]]),'ak','gri');C(dogru(220,300-d,780,300+d),'kahve',null,{k:12});const kefe=(x,y,f)=>{C(`M${x-95} ${y}Q${x} ${y+70} ${x+95} ${y}Z`,'mavi','mavi');grup(f,{x,y:y-8})};kefe(220,300-d,sol);kefe(780,300+d,sag)};
const karpuz=(x,y,s)=>grup(()=>{C(oval(0,0,70,58),'yesil','yesil');C('M-40-46Q-60 0-40 46M0-58Q-12 0 0 58M40-46Q60 0 40 46','ak',null,{k:4})},{x,y,s});
const tuy=(x,y,s)=>grup(()=>{C(egri([[-46,30],[-20,-18],[24,-38],[44,-34],[34,-4],[0,24],[-34,28]],true),'pembe','pembe');C(egri([[-60,44],[-10,2],[34,-28]]),'ak',null,{k:4})},{x,y,s});
D({id:'0-mat-agir-hafif',g:0,d:'Matematik',t:'Ağır mı, hafif mi?',kanca:'Tahterevallide kim aşağı iner? Tahmin et, sonra bakalım!',
 kapak(){terazi(1,()=>tuy(0,-40,1),()=>karpuz(0,-52,1))},
 async anlat(){karpuz(280,230,1.5);tuy(720,240,1.6);await soyle('Bir karpuz, bir de kuş tüyü. Birini eline alsan hangisi ağır gelir?');
  await sor({s:'Sence hangisi ağır?',sik:[{ciz:()=>karpuz(0,0,.9),ad:'Karpuz'},{ciz:()=>tuy(0,0,1),ad:'Tüy'}],ipucu:'Hangisini iki elinle zor taşırsın?',acik:'Güzel tahmin! Şimdi tahterevalliye koyup bakalım.'});temizle();
  terazi(1,()=>tuy(0,-36,.9),()=>karpuz(0,-52,1));await soyle('Karpuz aşağı indi, çünkü ağır. Tüy yukarı çıktı, çünkü hafif.');temizle();
  await kaydir({gorev:'Artıya dokun, elma ekle. İki taraf eşit olsun!',min:0,max:6,bas:0,ciz:v=>terazi((v-4)/4,()=>karpuz(0,-50,.95),()=>{for(let i=0;i<v;i++)K.elma(-58+(i%3)*58,-32-(i/3|0)*56,.72)}),etiket:v=>v<4?'Karpuz ağır':v>4?'Elmalar ağır':'Eşit!',hedef:v=>v===4,tamam:'Durdu! Şimdi iki tarafın ağırlığı eşit.'});temizle();
  K.bardak(330,280,2.2,{d:.95,r:'mavi'});K.bardak(670,280,2.2,{d:.02,r:'mavi'});await soyle('İki bardak. Biri dolu, biri boş.');
  await sor({s:'Hangi bardak hafif?',sik:[{ciz:()=>C(kirik([[-34,-54],[-26,54],[26,54],[34,-54]]),'ak'),ad:'Boş bardak'},{ciz:()=>K.bardak(0,0,1.3,{d:.95,r:'mavi'}),ad:'Dolu bardak'}],ipucu:'İçinde su olmayanı düşün.',acik:'Evet! Boş bardak hafif. Su doldukça ağırlaşır.'})},
 son:'Önce tahmin ettin, sonra tarttın. Ağır olan aşağı iner.',
 merak:[['Büyük olan hep ağır mı?',async()=>{terazi(.8,()=>C(egri([[0,0],[-60,-70],[-50,-150],[0,-176],[50,-150],[60,-70]],true),'kirmizi','kirmizi'),()=>K.taskaya(0,-26,.9));await soyle('Hayır! Kocaman balon hafif, küçücük taş ağır. Büyüklüğe bakıp aldanma, tartıp bak.')}]]});

const ayak=(x,y,s=1,r='turuncu')=>grup(()=>{C(egri([[-43,2],[-32,-17],[-8,-13],[14,-20],[28,-6],[22,16],[-4,12],[-32,18]],true),'ak',r,{k:4});[[33,-15,6],[38,-4,5],[37,6,4.5],[32,15,4]].forEach(([a,b,c])=>C(daire(a,b,c),'ak',r,{k:3}))},{x,y,s});
D({id:'0-mat-olcme',g:0,d:'Matematik',t:'Halı kaç ayak?',kanca:'Metremiz yok ama ayaklarımız var! Halıyı ayağımızla ölçelim.',
 kapak(){C(dikd(100,330,800,130),'ak','pembe');for(let i=0;i<6;i++)ayak(170+i*132,260,1.35)},
 async anlat(){C(dikd(140,320,720,130),'ak','pembe');await soyle('Bu halının boyu ne kadar? Ayaklarımızı uç uca koyup sayalım.');const L=[];for(let i=0;i<6;i++)L.push([200+i*120,250]);
  let i=0;for(const[x,y]of L){ayak(x,y,1.3);nota(420+i*50,0,.12);await soyle(S1[i++]+'.')}await soyle('Halının boyu altı ayak!');temizle();
  await kaydir({gorev:'Karışlarını yan yana koy. Masanın sonuna kadar git!',min:0,max:6,bas:0,ciz:v=>{C(dikd(180,300,625,50),'ak','kahve');C(dogru(210,350,210,540),'kahve');C(dogru(775,350,775,540),'kahve');for(let k=0;k<v;k++)grup(()=>{C(egri([[-60,34],[-38,6],[-34,-46],[-22,-48],[-16,-14],[-10,-66],[4,-66],[8,-14],[18,-54],[30,-50],[28,-4],[60,30],[34,38],[-26,42]],true),'ak','turuncu',{k:5})},{x:242+k*125,y:252})},etiket:v=>v?S1[v-1]+' karış':'Başla',hedef:v=>v===5,tamam:'Tam sonuna geldin. Masanın boyu beş karış!'});temizle();
  C(dikd(120,150,300,90),'ak','mavi');for(let k=0;k<3;k++)ayak(170+k*100,300,1.05);C(dikd(120,400,500,90),'ak','yesil');for(let k=0;k<5;k++)ayak(170+k*100,545,1.05);
  await sor({s:'Hangi halı daha uzun?',sik:[{ciz:()=>C(dikd(-62,-22,124,44),'ak','yesil'),ad:'Yeşil halı'},{ciz:()=>C(dikd(-36,-22,72,44),'ak','mavi'),ad:'Mavi halı'}],ipucu:'Hangi halıya daha çok ayak sığdı?',acik:'Doğru! Yeşil halıya beş ayak sığdı. O daha uzun.'});temizle();
  C(dikd(120,240,760,90),'ak','pembe');ayak(175,200,1.1);ayak(400,200,1.1);ayak(700,200,1.1);
  await sor({s:'Ayaklar böyle aralıklı konursa doğru ölçer miyiz?',sik:[{ciz:carpi,ad:'Hayır'},{ciz:tik,ad:'Evet'}],ipucu:'Aralarda boşluk kaldı. O boşlukları saydık mı?',acik:'Hayır! Ayaklar uç uca gelmeli, boşluk kalmamalı.'})},
 son:'Uç uca koydun, saydın ve ölçtün. Boşluk bırakmadın!',
 merak:[['Babam ölçerse kaç çıkar?',async()=>{C(dikd(140,260,720,100),'ak','pembe');for(let k=0;k<6;k++)ayak(200+k*120,210,1.3,'sari');await soyle('Senin ayağınla altı ayak.');for(let k=0;k<4;k++)ayak(230+k*180,430,1.95,'mavi');await soyle('Babanın ayağı büyük. Onunla dört ayak! Halı aynı, ayak farklı.')}]]});

const kutu=(x,y,s=1)=>grup(()=>{C(dikd(-110,-80,220,160),'ak','turuncu');C(dogru(-110,-40,110,-40),'ak',null,{k:4})},{x,y,s});
D({id:'0-mat-konum',g:0,d:'Matematik',t:'Kedi nereye saklandı?',kanca:'Minik kedi saklambaç oynuyor. Onu bulmama yardım eder misin?',
 kapak(){K.kedi(500,190,2);kutu(500,400,1.5)},
 async anlat(){await kaydir({gorev:'Kediyi gezdir. Kutunun altına saklansın!',min:0,max:3,bas:0,ciz:v=>{C(dogru(300,370,700,370),'kahve',null,{k:12});C(dogru(320,370,320,560),'kahve');C(dogru(680,370,680,560),'kahve');kutu(500,280);const p=[[500,150],[790,300],[500,490],[170,300]][v];K.kedi(p[0],p[1],1.3)},etiket:v=>['Kutunun üstünde','Kutunun yanında','Kutunun altında','Öbür yanında'][v],hedef:v=>v===2,tamam:'Buldun! Kedi masanın ve kutunun altında.'});temizle();
  C(dikd(180,230,260,220),'ak','turuncu');const bi=K.top(310,350,1.1),d=K.top(720,400,1.1);await soyle('İki top var. Biri kutunun içinde, biri dışında.');
  await dokun({gorev:'Kutunun dışındaki topa dokun, onu da içeri koy!',ogeler:[bi,d],kac:1,adlar:['İçerideki top','Dışarıdaki top'],uygun:i=>i===1,ipucu:'O zaten içeride. Dışarıda kalan hangisi?',olay:async(i,g)=>{hareket(bi,{x:255});hareket(g,{x:365,y:350},700);await soyle('Şimdi iki top da kutunun içinde!')}});temizle();
  K.cocuk(230,330,2.1);K.cocuk(770,330,2.1,{r:'yesil',sac:'uzun'});K.kedi(500,370,1.6);await soyle('Kedi iki çocuğun arasında oturuyor.');temizle();
  grup(()=>{K.kus(20,-30,1.5)},{x:330,y:320});K.agac(300,330,3);K.kus(790,330,1.5,{r:'pembe'});K.cicek(700,400,1);await sor({s:'Hangi kuş ağacın arkasında?',sik:[{ciz:()=>K.kus(),ad:'Mavi kuş'},{ciz:()=>K.kus(0,0,1,{r:'pembe'}),ad:'Pembe kuş'}],ipucu:'Ağaç hangisinin önünü kapatıyor?',acik:'Evet! Mavi kuş ağacın arkasında. Ağaç da kuşun önünde.'});temizle();
  const yo=[['yukari',500,'yesil','M0 40L0-36M-26-10L0-38 26-10'],['sag',0,'mavi','M-40 0L36 0M10-26L38 0 10 26'],['yukari',0,'yesil','M0 40L0-36M-26-10L0-38 26-10']];K.ev(820,150,1.2);const kd=K.kedi(200,480,.9);C(kirik([[200,420],[200,320],[820,320],[820,230]]),'gri',null,{kes:1});const O=yo.map(([, ,r,p],i)=>grup(()=>{C(daire(0,0,52),r,r);C(p,'ak',null,{k:9})},{x:[90,500,930][i],y:[380,410,290][i],s:.85}));let n=0;
  await dokun({gorev:'Kedi eve gidecek. Okun yanındaki düğmelere sırayla dokun!',ogeler:O,adlar:['İleri, yukarı','Sağ','İleri, yukarı'],uygun:i=>i===n,ipucu:'Kediye en yakın düğmeden başla.',olay:async(i,g)=>{n++;hareket(kd,[{y:320},{x:820},{y:235}][i],700);await soyle(['İleri, yani yukarı!','Sağa!','Yine ileri! Kedi eve geldi.'][i])}})},
 son:'İçinde, dışında, altında, üstünde, yanında, arkasında. Kedi artık senden saklanamaz!',
 merak:[['Uzak ve yakın nedir?',async()=>{yer(500);K.ev(200,380,2);K.ev(780,455,.6);await soyle('İki ev de aynı boyda! Biri yakın, o yüzden büyük görünüyor. Öteki uzak, küçücük görünüyor.')}]]});

const pizza=(x,y,r,a,k=4)=>{for(let i=0;i<k;i++)if(a>i)C(dilim(x,y,r,90-(i+1)*360/k,90-i*360/k),'kahve','sari')};
D({id:'0-mat-parca-butun',g:0,d:'Matematik',t:'Parçalar birleşince',kanca:'Evin parçaları dağılmış! Hepsini yerine koyarsak ne olur?',
 kapak(){C(daire(500,300,215),'ak',null,{kes:1});pizza(500,300,200,3);C(dilim(440,250,200,90,180),'kahve','sari')},
 async anlat(){C(dikd(380,280,240,210),'ak',null,{kes:1});C(kirik([[340,280],[500,130],[660,280]]),'ak',null,{kes:1});
  const g=[grup(()=>C(dikd(-120,-105,240,210),'ak','turuncu'),{x:180,y:300,s:.8}),grup(()=>C(cokgen([[-160,75],[0,-75],[160,75]]),'kirmizi','kirmizi'),{x:830,y:170,s:.8}),grup(()=>C(dikd(-32,-55,64,110),'ak','kahve'),{x:830,y:420})],h=[[500,385],[500,205],[500,435]],a=['Duvar yerine oturdu.','Çatı en üste kondu.','Kapıyı da taktık.'];let n=0;await soyle('Duvar, çatı ve kapı. Bunlar evin parçaları.');
  await dokun({gorev:'Önce duvara, sonra çatıya, sonra kapıya dokun!',ogeler:g,adlar:['Duvar','Çatı','Kapı'],uygun:i=>i===n,ipucu:'Sıra: turuncu duvar, kırmızı çatı, kahverengi kapı.',olay:async(i,q)=>{n++;hareket(q,{x:h[i][0],y:h[i][1],s:1},700);await soyle(a[i])}});await soyle('Parçalar birleşti, bütün bir ev oldu!');temizle();
  await kaydir({gorev:'Pizza dilimlerini ekle, bütün pizzayı yap!',min:1,max:4,bas:1,ciz:v=>{C(daire(500,300,225),'ak',null,{kes:1});pizza(500,300,205,v)},etiket:v=>['Bir parça','Yarım','Az kaldı','Bütün'][v-1],hedef:v=>v===4,tamam:'Tamam! Hiç eksik yok. Bu bir bütün pizza.'});temizle();
  C(egri([[620,300],[500,200],[380,230],[320,300],[380,370],[500,400]],true),'mavi','mavi');C(daire(550,275,8),'ak');C(cokgen([[322,300],[230,220],[230,380]]),'ak',null,{kes:1});await sor({s:'Balığın bir parçası eksik. Hangisi?',sik:[{ciz:()=>C(cokgen([[45,0],[-40,-50],[-40,50]]),'mavi','mavi'),ad:'Kuyruk'},{ciz:()=>C(daire(0,0,42),'mavi','mavi'),ad:'Yuvarlak'}],ipucu:'Kesik çizgili yerin biçimine bak.',acik:'Evet, kuyruk! Şimdi balık yüzebilir.'});temizle();
  C(daire(500,300,170),'ak',null,{kes:1});C(dilim(500,300,170,90,270),'yesil','kirmizi');await sor({s:'Bu karpuzun ne kadarı kalmış?',sik:[{ciz:()=>C(dilim(20,0,56,90,270),'yesil','kirmizi'),ad:'Yarım'},{ciz:()=>C(daire(0,0,56),'yesil','kirmizi'),ad:'Tam'}],ipucu:'Kesik çizgi bütün karpuzu gösteriyor.',acik:'Doğru! Yarım karpuz kalmış.'})},
 son:'Parçalar birleşince bütün olur. Bütünü iki eş parçaya bölersen yarım olur.',
 merak:[['Yarım ile yarım ne eder?',async()=>{const a=grup(()=>C(dilim(0,0,150,90,270),'kahve','sari'),{x:330,y:300}),b=grup(()=>C(dilim(0,0,150,-90,90),'kahve','sari'),{x:670,y:300});await soyle('İki yarım pide var.');paralel(()=>{hareket(a,{x:498});hareket(b,{x:502})});await soyle('Yan yana gelince bir bütün pide oldu!')}]]});

const bon=(x,y,r,s=1)=>grup(()=>C(daire(0,0,38),'ak',r),{x,y,s});
D({id:'0-mat-oruntu-kur',g:0,d:'Matematik',t:'Boncuklarda bir yanlış var!',kanca:'Kolye yaparken bir boncuk yanlış takılmış. Bulabilir misin?',
 kapak(){C(egri([[70,180],[300,370],[500,410],[700,370],[930,180]]),'gri');[[150,250],[290,360],[430,400],[570,400],[710,360],[850,250]].forEach(([x,y],i)=>bon(x,y,i%2?'mavi':'kirmizi',1.4))},
 async anlat(){C(dogru(50,270,950,270),'gri');const r=['kirmizi','mavi','kirmizi','mavi','kirmizi','kirmizi','kirmizi','mavi'];let L;paralel(()=>{L=r.map((q,i)=>bon(130+i*106,270,q,1.15))});await soyle('Kırmızı, mavi, kırmızı, mavi diye dizecektik.');
  await dokun({gorev:'Sırayı bozan boncuğa dokun!',ogeler:L,kac:1,adlar:r.map(q=>q==='mavi'?'Mavi boncuk':'Kırmızı boncuk'),uygun:i=>i===5,ipucu:'Baştan söyle: kırmızı, mavi, kırmızı, mavi, kırmızı… Şimdi mavi gelmeliydi.',olay:async(i,g)=>{hareket(g,{y:480},400);bon(130+5*106,270,'mavi',1.15);await soyle('Buldun! Burada mavi olmalıydı. Düzelttik.')}});temizle();
  const tip=[['sari','sari','sari'],['sari','mor','sari','mor'],['sari','sari','mor'],['sari','mor','pembe']],ad=['Hep aynı','İkili sıra','İki sarı, bir mor','Üçlü sıra'];
  await kaydir({gorev:'Kolyeni seç! Üç renkli sırayı bulana kadar değiştir.',min:0,max:3,bas:0,ciz:v=>{C(egri([[60,150],[300,300],[500,330],[700,300],[940,150]]),'gri');for(let i=0;i<9;i++){const x=120+i*95;bon(x,335-Math.pow((x-500)/400,2)*150,tip[v][i%tip[v].length],1.1)}},etiket:v=>ad[v],hedef:v=>v===3,tamam:'Sarı, mor, pembe! Sonra yine baştan. Senin örüntün çok güzel.'});temizle();
  paralel(()=>{['ordek','ordek','balik','ordek','ordek'].forEach((k,i)=>K[k](120+i*160,270,1.15))});C(daire(890,270,62),'ak',null,{kes:1});await sor({s:'Ördek, ördek, balık. Sonra ördek, ördek… Kim gelecek?',sik:[{ciz:()=>K.balik(),ad:'Balık'},{ciz:()=>K.ordek(),ad:'Ördek'}],ipucu:'İki ördekten sonra kim gelmişti?',acik:'Evet, balık! İki ördek, bir balık.'});temizle();
  paralel(()=>['mavi','yesil','mavi','sari','mavi','yesil'].forEach((q,i)=>bon(180+i*130,270,q,1.3)));await sor({s:'Mavi, yeşil, mavi, yeşil olacaktı. Bozan hangisi?',sik:[{ciz:()=>bon(0,0,'sari',1.3),ad:'Sarı'},{ciz:()=>bon(0,0,'yesil',1.3),ad:'Yeşil'}],ipucu:'Sırada olmaması gereken renk hangisi?',acik:'Doğru! Sarı buraya ait değil.'})},
 son:'Bozuk olanı buldun, kendi örüntünü de kurdun.',
 merak:[['Sesle örüntü olur mu?',async()=>{for(let i=0;i<6;i++){K[i%2?'kedi':'kus'](130+i*150,280,1.1);nota(i%2?260:700,.2,.25,.1);await soyle(i%2?'Miyav.':'Cik.')}await soyle('Cik, miyav, cik, miyav. Seslerden de örüntü olur!')}]]});

D({id:'0-mat-olur-mu',g:0,d:'Matematik',t:'Olur mu, olmaz mı?',kanca:'Bir resimde komik şeyler olmuş. Hangisi gerçekten olabilir?',
 kapak(){K.agac(330,330,3.2);K.araba(250,190,.9);K.araba(410,160,.9,{r:'mavi'});K.balik(760,170,1.6)},
 async anlat(){yer(500);C(oval(700,540,170,42),'mavi','mavi');K.agac(250,340,3);const L=[K.araba(210,240,.8),K.balik(560,130,1.3),K.kus(800,150,1.3),K.elma(300,230,.8)];K.gunes(900,80,.8);await soyle('Bu resimde bazı şeyler olur, bazı şeyler olmaz.');
  await dokun({gorev:'Olmayacak iki şeye dokun!',ogeler:L,kac:2,adlar:['Ağaçta araba','Gökte balık','Uçan kuş','Ağaçta elma'],uygun:i=>i<2,ipucu:'Bu olabilir. Başka bir şeye bak!',olay:async(i,g)=>{if(i){hareket(g,{x:700,y:535},600);await soyle('Balık gökte yüzmez! Suda yüzer.')}else{hareket(g,{x:460,y:480},600);await soyle('Ağaçta araba yetişmez! Araba yolda gider.')}}});temizle();
  K.bulut(500,120,2.4,{r:'gri'});C('M400 210L385 260M480 215L465 265M560 210L545 260M620 205L605 255','mavi');K.cocuk(500,420,2,{uzgun:1});await sor({s:'Şemsiyesiz çıktık, ıslandık. Böyle bir şey olur mu?',sik:[{ciz:tik,ad:'Olur'},{ciz:carpi,ad:'Olmaz'}],ipucu:'Yağmur damlaları nereye düşer?',acik:'Evet, bu olur. Islanırız!'});temizle();
  K.kedi(300,330,2.2);K.kus(700,300,2);await sor({s:'Kedi kanat çırptı, uçtu. Böyle bir şey olur mu?',sik:[{ciz:carpi,ad:'Olmaz'},{ciz:tik,ad:'Olur'}],ipucu:'Kedinin kanadı var mı?',acik:'Doğru, olmaz! Kedinin kanadı yok.'});temizle();
  await kaydir({gorev:'Üçgene köşe ekle. Köşesi dört olunca hâlâ üçgen mi?',min:3,max:4,bas:3,ciz:v=>{const p=v===3?[[500,120],[720,460],[280,460]]:[[330,140],[670,140],[670,460],[330,460]];C(cokgen(p),'ak',v===3?'yesil':'mavi');p.forEach(([x,y])=>C(daire(x,y,16),'kirmizi','kirmizi'))},etiket:v=>v===3?'Üç köşe: üçgen':'Dört köşe: kare',hedef:v=>v===4,tamam:'Artık üçgen değil! Dört köşeli üçgen olmaz.'})},
 son:'Düşünüp karar verdin: bu olur, bu olmaz!',
 merak:[['Masallarda neden olur?',async()=>{K.kitap(500,440,2.6);K.balik(350,200,1.3);K.bulut(620,190,1.6);await soyle('Masallarda balıklar uçar, bulutlar konuşur. Orası hayal dünyası! Hayal kurmak da çok güzel.')}]]});

const dal=y=>C(egri([[60,y],[350,y-14],[650,y+10],[940,y-6]]),'kahve',null,{k:12});
D({id:'0-mat-bir-araya',g:0,d:'Matematik',t:'Kuşlar bir araya gelince',kanca:'Dalda kuşlar var, yenileri geliyor. Kaç kuş olacak?',
 kapak(){dal(400);dizi('kus',2,200,340,150,1.2);dizi('kus',2,620,340,150,1.2,{r:'pembe'})},
 async anlat(){dal(400);const a=dizi('kus',3,180,345,150,1);await soyle('Dalda üç mavi kuş oturuyor.');const b=dizi('kus',2,680,120,150,1,{r:'pembe'});await soyle('İki pembe kuş da onlara doğru uçuyor.');
  await dokun({gorev:'Pembe kuşlara dokun, dala konsunlar!',ogeler:b,adlar:['Pembe kuş','Pembe kuş'],olay:async(i,g)=>{hareket(g,{y:345},700);await soyle(i?'Bu da geldi.':'Kondu!')}});
  await soyle('Hepsi bir arada! Sayalım: bir, iki, üç, dört, beş. Beş kuş oldu.');temizle();
  await kaydir({gorev:'Sepette iki elma var. Üç elma daha koy!',min:0,max:5,bas:0,ciz:v=>{C('M280 300Q500 640 720 300Z','ak','kahve');C(dogru(260,300,740,300),'kahve',null,{k:12});for(let i=0;i<2;i++)K.elma(410+i*170,240,1);for(let i=0;i<v;i++)K.elma(320+i*90,130,1,{r:'yesil'})},etiket:v=>v?S1[v-1]+' yeşil elma':'Yeşil elma yok',hedef:v=>v===3,tamam:'İki kırmızı, üç yeşil elma bir araya geldi. Sayınca beş elma!'});temizle();
  const L=dizi('balik',4,170,280,215,1.2);await soyle('Dört balık yüzüyor.');hareket(L[3],{x:930},500);sil(L[3]);await soyle('Biri yüzüp gitti!');await sor({s:'Geriye kaç balık kaldı?',sik:[{ciz:()=>zar(3),ad:'Üç nokta'},{ciz:()=>zar(5),ad:'Beş nokta'}],ipucu:'Kalan balıkları parmağınla say.',acik:'Evet, üç balık kaldı. Biri gidince azaldı.'});temizle();
  dizi('cicek',2,170,280,130,1.3);dizi('cicek',2,680,280,130,1.3,{r:'mavi'});C(ok(420,280,490,280),'gri');C(ok(580,280,510,280),'gri');await sor({s:'Çiçekleri bir vazoya koyarsak kaç çiçek olur?',sik:[{ciz:()=>zar(4),ad:'Dört nokta'},{ciz:()=>zar(2),ad:'İki nokta'}],ipucu:'Hepsini baştan say: önce pembeler, sonra maviler.',acik:'Doğru! Hepsi birlikte dört çiçek.'})},
 son:'Bir araya gelince çoğalır, biri gidince azalır.',
 merak:[['Hiç gelmezse ne olur?',async()=>{dal(400);const a=dizi('kus',3,320,345,180,1.1);await soyle('Dalda üç kuş var. Hiç kuş gelmedi, hiç kuş gitmedi.');a.forEach(g=>zipla(g));await soyle('Yine üç kuş! Hiçbir şey değişmedi.')}]]});

D({id:'0-mat-paylas',g:0,d:'Matematik',t:'Kurabiyeyi paylaşalım',kanca:'Altı kurabiye, iki arkadaş. Kimse üzülmesin, nasıl paylaşalım?',
 kapak(){K.cocuk(220,280,2.2);K.cocuk(780,280,2.2,{r:'pembe',sac:'uzun'});for(let i=0;i<6;i++)kurabiye(410+(i%3)*90,250+(i/3|0)*100,1.3)},
 async anlat(){K.cocuk(150,170,1.5);K.cocuk(850,170,1.5,{r:'pembe',sac:'uzun'});tabak(220,470,1.4);tabak(780,470,1.4);const L=[];paralel(()=>{for(let i=0;i<6;i++)L.push(kurabiye(410+(i%3)*90,150+(i/3|0)*90,1))});await soyle('Bir sana, bir ona verelim. Böylece karışmaz!');
  let n=0;await dokun({gorev:'Kurabiyelere birer birer dokun, dağıtalım!',ogeler:L,adlar:L.map(()=>'Kurabiye'),olay:async(i,g)=>{const s=n%2,k=n>>1;n++;hareket(g,{x:(s?780:220)-75+k*75,y:455},600);await soyle(s?'Bir ona.':'Bir sana.')}});
  await soyle('Üç kurabiye burada, üç kurabiye orada. Eşit oldu!');temizle();
  K.cocuk(200,170,1.5,{uzgun:1});K.cocuk(800,170,1.5,{r:'pembe',sac:'uzun'});tabak(200,460,1.4);tabak(800,460,1.4);kurabiye(200,445,1);for(let i=0;i<3;i++)kurabiye(725+i*75,445,1);await sor({s:'Burada paylaşım eşit mi?',sik:[{ciz:carpi,ad:'Hayır'},{ciz:tik,ad:'Evet'}],ipucu:'Tabakları karşılaştır. Aynı sayıda mı?',acik:'Hayır, eşit değil. Birinde az, birinde çok var.'});temizle();
  await kaydir({gorev:'Kaydır, sağdan sola kurabiye ver. İkisi eşit olsun!',min:0,max:3,bas:0,ciz:v=>{K.cocuk(200,170,1.5,{uzgun:v!==1});K.cocuk(800,170,1.5,{r:'pembe',sac:'uzun',uzgun:v>1});tabak(200,460,1.6);tabak(800,460,1.6);for(let i=0;i<1+v;i++)kurabiye(200+(i-v/2)*66,445,.95);for(let i=0;i<3-v;i++)kurabiye(800+(i-(2-v)/2)*66,445,.95)},etiket:v=>v===1?'Eşit!':v?'Şimdi de sol çok':'Sağ çok',hedef:v=>v===1,tamam:'İkişer kurabiye oldu. İkisi de gülümsüyor!'});temizle();
  tabak(220,300,1.2);tabak(500,300,1.2);tabak(780,300,1.2);[220,500,780].forEach((x,i)=>{for(let k=0;k<(i===2?1:2);k++)kurabiye(x-34+k*68,290,.9)});await sor({s:'Üçüncü tabak eksik. Kaç kurabiye koymalıyız?',sik:[{ciz:()=>zar(1),ad:'Bir nokta'},{ciz:()=>zar(3),ad:'Üç nokta'}],ipucu:'Öteki tabaklarda ikişer tane var.',acik:'Evet, bir tane daha! Şimdi hepsi eşit.'})},
 son:'Bir sana, bir ona. Böyle dağıtınca paylaşım eşit olur.',
 merak:[['Bir tane artarsa ne yaparız?',async()=>{tabak(250,430,1.3);tabak(750,430,1.3);kurabiye(250,415,1);kurabiye(750,415,1);const k=kurabiye(500,180,1.6);await soyle('Üç kurabiye, iki kişi. Bir tanesi arttı.');sil(k);C(dilim(470,180,50,90,270),'kahve','kahve');C(dilim(530,180,50,-90,90),'kahve','kahve');await soyle('Onu ortadan ikiye böleriz. Yarısı sana, yarısı ona!')}]]});

const ucg=(x,y,r,d=0)=>grup(()=>C(cokgen([kut(0,0,r,90),kut(0,0,r,210),kut(0,0,r,330)]),'ak','yesil'),{x,y,d}),kar=(x,y,r,d=0)=>grup(()=>C(dikd(-r,-r,2*r,2*r),'ak','mavi'),{x,y,d});
D({id:'0-mat-sekiller',g:0,d:'Matematik',t:'Köşesi olan, olmayan',kanca:'Şekiller yokuştan aşağı yarışıyor. Hangisi yuvarlanır?',
 kapak(){C(daire(200,300,110),'ak','sari');ucg(500,330,140);kar(800,300,105)},
 async anlat(){C(kirik([[80,200],[700,500],[950,500]]),'kahve');const d=grup(()=>{C(daire(0,0,46),'ak','sari');C(dogru(0,0,40,0),'ak',null,{k:4})},{x:150,y:180});await soyle('Bu bir daire. Hiç köşesi yok!');paralel(()=>hareket(d,{x:760,y:450,d:720},1100));await soyle('Yuvarlandı gitti!');kar(300,253,38,26);await soyle('Bu bir kare. Köşeleri var, yokuşta takılıp kaldı.');temizle();
  const P=[[500,110],[760,470],[240,470]];C(cokgen(P),'ak','yesil');const L=P.map(([x,y])=>grup(()=>C(daire(0,0,24),'kirmizi','kirmizi'),{x,y}));let n=0;await dokun({gorev:'Köşelere dokun, sayalım!',ogeler:L,adlar:['Köşe','Köşe','Köşe'],olay:async(i,g)=>{zipla(g);await soyle(S1[n++]+'.')}});await soyle('Üç köşesi var. Üç de kenarı var. Adı üçgen!');temizle();
  await kaydir({gorev:'Kareyi uzat, dikdörtgen yap!',min:0,max:5,bas:0,ciz:v=>{const w=240+v*90;C(dikd(500-w/2,180,w,240),'ak',v?'mor':'mavi');[[-1,0],[1,0],[-1,1],[1,1]].forEach(([a,b])=>C(daire(500+a*w/2,180+b*240,12),'kirmizi','kirmizi'))},etiket:v=>v?'Dikdörtgen':'Kare',hedef:v=>v>=3,tamam:'Bu bir dikdörtgen. Yine dört köşe! Ama iki kenarı uzun, iki kenarı kısa.'});temizle();
  ucg(180,300,130);ucg(490,290,85,40);ucg(790,300,130,180);await sor({s:'Biri büyük, biri küçük, biri ters. Bunların adı ne?',sik:[{ciz:()=>ucg(0,12,60),ad:'Üçgen'},{ciz:()=>kar(0,0,46),ad:'Kare'}],ipucu:'Köşelerini say. Kaç köşe var?',acik:'Hepsi üçgen! Dönse de büyüse de üç köşesi var.'});temizle();
  K.ev(500,300,4,{sade:1});await sor({s:'Evin çatısı hangi şekle benziyor?',sik:[{ciz:()=>ucg(0,12,60),ad:'Üçgen'},{ciz:()=>C(daire(0,0,50),'ak','sari'),ad:'Daire'}],ipucu:'Kırmızı çatının köşelerini say.',acik:'Doğru! Çatı üçgene benziyor.'})},
 son:'Dairenin köşesi yok. Üçgenin üç köşesi, karenin dört köşesi var.',
 merak:[['Top da bir daire mi?',async()=>{K.top(280,290,2.4);await soyle('Top her yanından yuvarlak. Ona küre deriz.');C(cokgen([[600,240],[760,240],[760,400],[600,400]]),'ak','mavi');C(kirik([[600,240],[660,180],[820,180],[760,240]]),'ak','mavi');C(cokgen([[760,240],[820,180],[820,340],[760,400]]),'ak','mavi');await soyle('Oyuncak bloğun her yüzü kare. Ona da küp deriz.')}]]});

const rakamlar=[1,2,3,4,5,6,7,8,9,10];
const nk10=(v,x,y,s=1,r='kirmizi')=>{for(let i=0;i<v;i++)C(daire(x+(i%5)*70*s,y+(i/5|0)*70*s,22*s),r,r,{k:4})};
D({id:'0-mat-rakam',g:0,d:'Matematik',t:'Rakamlar ne söylüyor?',kanca:'Asansörde, kapıda, pastada… Rakamlar her yerde! Ne diyorlar?',
 kapak(){Y(230,300,'1',260,'kirmizi');Y(500,300,'2',260,'yesil');Y(770,300,'3',260,'mavi')},
 async anlat(){const L=[Y(170,200,'3',150,'mavi'),K.yildiz(420,200,1.4),Y(660,200,'5',150,'mavi'),K.kalp(860,200,1.3),Y(300,440,'2',150,'mavi'),K.ev(620,440,1.4)];await soyle('Bunların bazıları resim, bazıları rakam.');
  await dokun({gorev:'Üç tane rakam var. Bul ve dokun!',ogeler:L,kac:3,adlar:['Üç','Yıldız','Beş','Kalp','İki','Ev'],uygun:i=>[0,2,4].includes(i),ipucu:'Bu bir resim. Sayı söyleyen işareti ara.',olay:async(i,g)=>{zipla(g);await soyle({0:'Üç!',2:'Beş!',4:'İki!'}[i])}});temizle();
  Y(270,280,'3',300,'mavi');nk10(3,560,280,1.4);await soyle('Bu rakam üç diyor. Yani üç tane!');temizle();
  await kaydir({gorev:'Noktaları çoğalt. Yedi rakamını bul!',min:1,max:10,bas:1,ciz:v=>{Y(230,280,v,250,'mavi');nk10(v,480,240,1.35)},etiket:v=>S1[v-1],hedef:v=>v===7,tamam:'Yedi rakamı, yedi nokta!'});temizle();
  dizi('elma',4,230,280,180,1.5);await sor({s:'Kaç elma var? Rakamını bul!',sik:[{ciz:()=>Y(0,0,'4',110,'mavi'),ad:'Dört'},{ciz:()=>Y(0,0,'2',110,'mavi'),ad:'İki'}],ipucu:'Önce say. Bir, iki, üç, dört…',acik:'Evet! Dört elma, dört rakamı.'});temizle();
  Y(500,270,'5',300,'mavi');await sor({s:'Bu beş rakamı. Hangi kartta beş nokta var?',sik:[{ciz:()=>zar(5),ad:'Beş nokta'},{ciz:()=>zar(3),ad:'Üç nokta'}],ipucu:'Kartlardaki noktaları say.',acik:'Doğru! Beş nokta, beş rakamı.'})},
 son:'Rakamlar kaç tane olduğunu söyleyen işaretlerdir.',
 merak:[['Altı ile dokuz kardeş mi?',async()=>{const g=grup(()=>Y(0,0,'6',300,'turuncu'),{x:500,y:290});await soyle('Bu altı rakamı. Şimdi baş aşağı çevirelim!');hareket(g,{d:180},900);await soyle('Aaa, dokuz rakamına benzedi! Biçimleri benziyor ama söyledikleri sayı farklı.')}]]});

const gok=v=>{const x=[200,500,800,500][v],y=[230,110,250,120][v];if(v===3){C('M40 30L960 30L960 420L40 420Z','mor','mor',{k:2});C(egri([[x+20,y-60],[x-50,y-20],[x-40,y+50],[x+30,y+66],[x-8,y+5]],true),'sari','sari');[[160,120],[300,240],[720,90],[860,230]].forEach(([a,b])=>K.yildiz(a,b,.45))}else K.gunes(x,y,1.5);yer(440)};
D({id:'0-mat-gun',g:0,d:'Matematik',t:'Güneş nerede, saat ne?',kanca:'Güneş gökyüzünde geziyor. O gezerken biz neler yapıyoruz?',
 kapak(){C(yay(500,520,380,20,160),'gri',null,{kes:1});K.gunes(210,330,1.3);K.gunes(500,160,1.7);C(egri([[800,260],[735,300],[745,370],[815,386],[778,325]],true),'mavi','mavi')},
 async anlat(){const is=[()=>{K.bardak(720,480,.9,{r:'ak'});tabak(560,520,.9);C(daire(540,510,14),'sari','sari')},()=>{K.cocuk(300,470,1.5,{kos:1,kol:1});K.top(430,520,.7)},()=>{K.kitap(480,510,1.3);K.cocuk(300,480,1.4)},()=>{C(dikd(330,490,340,60),'ak','mavi');C(daire(380,475,24),'ak','turuncu')}];
  gok(0);is[0]();await soyle('Güneş yeni doğdu. Sabah oldu! Kahvaltımızı yaparız.');temizle();
  await kaydir({gorev:'Güneşi gezdir. Uyku zamanını bul!',min:0,max:3,bas:0,ciz:v=>{gok(v);is[v]()},etiket:v=>['Sabah: kahvaltı','Öğle: oyun','Akşam: kitap','Gece: uyku'][v],hedef:v=>v===3,tamam:'Gece oldu. Ay ve yıldızlar çıktı. Uyku zamanı!'});temizle();
  K.bardak(400,290,1.8,{r:'ak'});tabak(640,340,1.4);C(daire(610,320,26),'sari','sari');await sor({s:'Kahvaltıyı ne zaman yaparız?',sik:[{ciz:()=>{C(dogru(-60,34,60,34),'yesil');K.gunes(0,-6,1)},ad:'Sabah güneşi'},{ciz:()=>{C(egri([[14,-44],[-34,-10],[-24,34],[24,44],[-2,2]],true),'mavi','mavi');K.yildiz(38,-30,.35)},ad:'Gece ayı'}],ipucu:'Uykudan yeni kalktın. Gökyüzünde kim var?',acik:'Evet, sabah!'});temizle();
  const L=[1,3,0].map((v,i)=>grup(()=>{C(dikd(-125,-120,250,240),'ak');if(v===3){C(egri([[10,-80],[-50,-40],[-40,30],[30,46],[-10,-15]],true),'sari','mavi');K.yildiz(70,-50,.45)}else{K.gunes(v?0:-60,v?-50:20,1);C(dogru(-120,70,120,70),'yesil')}},{x:190+i*310,y:270}));let n=0;const s=[2,0,1];
  await dokun({gorev:'Sabahtan başla, öğle ve gece diye sırayla dokun!',ogeler:L,adlar:['Öğle','Gece','Sabah'],uygun:i=>i===s[n],ipucu:'Güneş alçaktaysa sabah, tepedeyse öğle, ay varsa gece.',olay:async(i,g)=>{n++;zipla(g);await soyle(['Öğle!','Gece!','Sabah!'][i])}})},
 son:'Sabah, öğle, akşam, gece. Sonra yine sabah olur!',
 merak:[['Gece güneş nereye gidiyor?',async()=>{C(daire(500,300,150),'ak','mavi');K.gunes(130,300,1.4);C(ok(240,300,320,300),'sari');await soyle('Güneş bir yere gitmiyor. Dünyamız dönüyor!');C(yay(500,300,190,60,-60),'turuncu');await soyle('Biz arka tarafa dönünce güneşi görmeyiz. O zaman bize gece olur.')}]]});

D({id:'0-mat-grafik',g:0,d:'Matematik',t:'En çok hangi meyve?',kanca:'Sepet karışmış! Meyveleri dizersek hangisinin çok olduğunu görürüz.',
 kapak(){C(kirik([[180,90],[180,520],[850,520]]),'ak');for(let i=0;i<4;i++)K.elma(320,455-i*100,1);for(let i=0;i<2;i++)K.yaprak(510,455-i*100,.9);for(let i=0;i<3;i++)K.cicek(700,455-i*100,.8)},
 async anlat(){const tur=['elma','muz','elma','uzum','elma','muz','elma'],ciz={elma:()=>K.elma(0,0,.8),muz:()=>C(egri([[-34,-22],[-22,14],[14,28],[38,10],[10,8],[-14,-14],[-24,-30]],true),'sari','sari'),uzum:()=>[[-16,-16],[16,-16],[0,0],[-14,16],[14,14],[0,32]].forEach(([a,b])=>C(daire(a,b,12),'mor','mor',{k:4}))};
  const km={elma:[600,0],muz:[730,0],uzum:[860,0]},P=[[110,170],[250,130],[390,190],[130,330],[280,290],[400,350],[230,450]];C(kirik([[520,90],[520,520],[950,520]]),'ak');const L=tur.map((t,i)=>grup(ciz[t],{x:P[i][0],y:P[i][1]}));await soyle('Meyveler karışık duruyor. Hangisi çok, anlamak zor.');
  await dokun({gorev:'Meyvelere dokun, her çeşit kendi sırasına dizilsin!',ogeler:L,adlar:tur.map(t=>({elma:'Elma',muz:'Muz',uzum:'Üzüm'}[t])),olay:async(i,g)=>{const k=km[tur[i]];hareket(g,{x:k[0],y:470-k[1]++*92},600);await soyle({elma:'Elma!',muz:'Muz!',uzum:'Üzüm!'}[tur[i]])}});
  await soyle('Alttan yukarı dizdik. Bu bir grafik! Şimdi bakınca hemen görüyoruz.');
  await sor({s:'En çok hangi meyve var?',sik:[{ciz:ciz.elma,ad:'Elma'},{ciz:ciz.uzum,ad:'Üzüm'}],ipucu:'En yüksek sıra hangisi?',acik:'Evet, elma! Onun sırası en yüksek.'});
  await sor({s:'En az hangi meyve var?',sik:[{ciz:ciz.uzum,ad:'Üzüm'},{ciz:ciz.muz,ad:'Muz'}],ipucu:'En kısa sıraya bak.',acik:'Doğru! Üzüm yalnız bir tane.'});temizle();
  await kaydir({gorev:'Mavi balık ekle. İki sıra eşit olsun!',min:1,max:5,bas:1,ciz:v=>{C(kirik([[220,70],[220,540],[840,540]]),'ak');for(let i=0;i<4;i++)K.balik(390,485-i*105,1,{r:'turuncu'});for(let i=0;i<v;i++)K.balik(660,485-i*105,.95)},etiket:v=>v<4?'Mavi az':v>4?'Mavi çok':'Eşit!',hedef:v=>v===4,tamam:'İki sıra aynı boyda. Dört turuncu, dört mavi balık!'})},
 son:'Aynı olanları üst üste dizdin. Grafik sana çoğu, azı, eşiti gösterdi.',
 merak:[['Evde grafik yapabilir miyim?',async()=>{C(kirik([[180,110],[180,520],[850,520]]),'ak');for(let i=0;i<3;i++)C(dikd(270,430-i*95,90,80),'ak','kirmizi');for(let i=0;i<2;i++)C(dikd(470,430-i*95,90,80),'ak','sari');C(dikd(670,430,90,80),'ak','mavi');await soyle('Tabii! Oyuncak bloklarını renklerine göre üst üste diz. En yüksek kule, en çok olan renktir.')}]]});
}
