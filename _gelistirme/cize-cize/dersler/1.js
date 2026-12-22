/* 1. SINIF */
{
const onluk=n=>{for(let i=0;i<10;i++){const x=150+(i%5)*175,y=170+(i/5|0)*170;C(dikd(x-80,y-78,160,156),'gri',null,{k:4});K.elma(x,y,1.1,{r:i<n?'kirmizi':'yesil'})}};
D({id:'1-ona-tamamla',g:1,d:'Matematik',t:'10’un gizli arkadaşları',kanca:'On sayısının arkadaşları var. İkisi el ele verince hep on ediyorlar!',
 kapak(){for(let i=0;i<10;i++)K.elma(150+(i%5)*175,190+(i/5|0)*200,1.35,{r:i<3?'kirmizi':'yesil'})},
 async anlat(){const L=[];paralel(()=>{for(let i=0;i<10;i++){const x=150+(i%5)*175,y=150+(i/5|0)*160;C(dikd(x-80,y-74,160,148),'gri',null,{k:4})}});await soyle('Bu bir onluk kart. İçinde on kutu var.');
  paralel(()=>{for(let i=0;i<7;i++)K.elma(150+(i%5)*175,150+(i/5|0)*160,1)});await soyle('Yedi kırmızı elma koyduk. Kaç kutu boş kaldı?');paralel(()=>{for(let i=7;i<10;i++)K.elma(150+(i%5)*175,310,1,{r:'yesil'})});await soyle('Bir, iki, üç. Üç yeşil elma ile kart doldu.');
  Y(500,500,'7 + 3 = 10',90,'turuncu');await soyle('Yedi ile üç, onun arkadaşlarıdır.');temizle();
  await kaydir({gorev:'Çizime dokunup kaydır. Dört kırmızı elmanın arkadaşını bul!',min:0,max:10,bas:9,ciz:v=>{onluk(v);Y(500,500,`${v} + ${10-v} = 10`,90,'turuncu')},etiket:v=>`${v} kırmızı, ${10-v} yeşil`,hedef:v=>v===4,tamam:'Dört kırmızının arkadaşı altı yeşil. Dört, altı daha on eder!'});temizle();
  Y(500,260,'8 + ? = 10',130,'ak');await sor({s:'Sekizin arkadaşı kim?',sik:['2','3','1'],ipucu:'Kartı düşün: sekiz kutu dolu, kaç kutu boş?',acik:'Doğru! Sekiz ile iki, on eder.'});temizle();
  Y(500,260,'5 + ? = 10',130,'ak');await sor({s:'Beşin arkadaşı kim?',sik:['5','4','6'],ipucu:'Kartın üst sırası beş kutu. Alt sırası?',acik:'Evet! Beşin arkadaşı yine beş.'})},
 ozet:['1 + 9,  2 + 8,  3 + 7','4 + 6,  5 + 5','Hepsi 10 eder!'],son:'Bu ikilileri unutma: hepsi on eder.',
 merak:[['Bu ne işime yarayacak?',async()=>{Y(500,150,'8 + 5',100,'ak');await soyle('Sekiz ile beşi toplayalım. Sekize iki versem on olur.');C(ok(430,210,330,320),'yesil');C(ok(560,210,660,320),'mavi');Y(320,380,'8 + 2 = 10',64,'yesil');Y(690,380,'3 kaldı',64,'mavi');await soyle('Beşten iki aldık, geriye üç kaldı.');Y(500,510,'10 + 3 = 13',80,'turuncu');await soyle('On, üç daha on üç! Parmakla saymadan buldun.')}],
 ['On parmağımla olur mu?',async()=>{for(let i=0;i<10;i++){const x=122+i*84,u=[60,20,0,16,130,130,16,0,20,60][i]+170;C(egri([[x-24,450],[x-25,u+24],[x-14,u+2],[x,u-5],[x+14,u+2],[x+25,u+24],[x+24,450]]),'ak',i<6?'turuncu':null)};await soyle('Olur! Boyalı altı parmağı aç. Boyasız kalanlar dört. Altı ile dört, arkadaş!')}]]});

const X=i=>90+i*82,cetvel=(m=10)=>{C(dogru(60,440,950,440),'ak');for(let i=0;i<=m;i++){C(dogru(X(i),428,X(i),452),'ak');Y(X(i),492,i,40)}};
const zip=(a,b)=>yay2(X(a),X(b));const yay2=(a,b)=>`M${a} 425Q${(a+b)/2} ${425-110} ${b} 425`;
D({id:'1-kurbaga-toplama',g:1,d:'Matematik',t:'Kurbağayla topla',kanca:'Bu kurbağa zıplayarak toplama yapıyor. İzle ve sen de zıplat!',
 kapak(){C(dogru(60,470,950,470),'ak');for(let i=0;i<4;i++){C(`M${150+i*180} 455Q${240+i*180} 250 ${330+i*180} 455`,'yesil')}K.kurbaga(160,390,1.7)},
 async anlat(){paralel(()=>cetvel());await soyle('Sayıları bir yola dizdik.');const k=K.kurbaga(X(3),385,1);await soyle('Kurbağa üçün üstünde oturuyor.');const t=Y(500,100,'3 + 4 = ?',90,'ak');await soyle('Üçe dört ekleyeceğiz. Yani dört kere zıplayacak.');
  for(let i=0;i<4;i++){paralel(()=>{C(zip(3+i,4+i),'yesil',null,{sure:420});hareket(k,{x:X(4+i)},420)});await soyle(['Bir.','İki.','Üç.','Dört!'][i])}sil(t);Y(500,100,'3 + 4 = 7',90,'turuncu');await soyle('Kurbağa yediye geldi. Üç, dört daha yedi eder.');temizle();
  await kaydir({gorev:'Kurbağa beşte. Üç kere zıplat!',min:0,max:5,bas:0,ciz:v=>{cetvel();for(let i=0;i<v;i++)C(zip(5+i,6+i),'yesil');K.kurbaga(X(5+v),385,1);Y(500,100,`5 + ${v} = ${5+v}`,90,'turuncu')},nokta:x=>(x-X(5))/82,etiket:v=>v+' zıplama',hedef:v=>v===3,tamam:'Beş, üç daha sekiz eder!'});temizle();
  cetvel();K.kurbaga(X(2),385,1);Y(500,120,'2 + 6 = ?',90);await sor({s:'Kurbağa ikide. Altı kere zıplarsa nereye gelir?',sik:['8','7','6'],ipucu:'İkiden sonra say: üç, dört, beş…',acik:'Doğru! İki, altı daha sekiz eder.'})},
 ozet:['İlk sayıdan başla,','eklenecek kadar zıpla.'],son:'İlk sayıdan başla, eklenecek sayı kadar zıpla.',
 merak:[['Kısa yolu var mı?',async()=>{cetvel();Y(500,90,'2 + 6',80);await soyle('İkiden başlarsan altı kere zıplarsın.');const k=K.kurbaga(X(6),385,1);C(zip(6,7),'yesil');C(zip(7,8),'yesil');hareket(k,{x:X(8)});await soyle('Altıdan başlarsan iki zıplama yeter! Yer değiştirse de sonuç aynı: sekiz.')}],
 ['Geriye zıplarsa ne olur?',async()=>{cetvel();const k=K.kurbaga(X(7),385,1);await soyle('Yediden geriye doğru…');for(let i=0;i<3;i++)paralel(()=>{C(zip(7-i,6-i),'kirmizi');hareket(k,{x:X(6-i)},400)});Y(500,90,'7 − 3 = 4',80,'kirmizi');await soyle('Üç geri zıpladı, dörde geldi. Buna çıkarma denir.')}]]});

const el_=(x,y,s,r='turuncu')=>grup(()=>C(egri([[-30,60],[-34,10],[-52,-14],[-44,-26],[-24,-8],[-26,-58],[-14,-62],[-8,-18],[-4,-70],[8,-70],[8,-18],[18,-60],[29,-56],[24,-10],[38,-36],[48,-30],[36,12],[28,60]]),'ak',r),{x,y,s});
const harf=(x,h,r)=>Y(x,400,h,210,r,{temel:1});
D({id:'1-sesler-el-ele',g:1,d:'Türkçe',t:'Sesler el ele verince',kanca:'Sesler tek başına durur. Yan yana gelince ne olur, dinle!',
 kapak(){Y(330,270,'e',330,'mavi',{temel:1});Y(640,270,'l',330,'pembe',{temel:1});C(ok(420,470,470,470),'gri');C(ok(590,470,540,470),'gri')},
 async anlat(){harf(200,'e','mavi');await soyle('Bu ses: e.');harf(800,'l','mavi');await soyle('[Bu ses: l.|Bu, lale kelimesinin ilk sesi.]');
  temizle();await kaydir({gorev:'Kaydır, sesleri yan yana getir!',min:0,max:6,bas:0,ciz:v=>{const a=300*(1-v/6);if(v<6){harf(440-a,'e','mavi');harf(545+a,'l','mavi')}else{Y(500,400,'el',210,'mavi',{temel:1});el_(500,150,1.35)}},etiket:v=>v<6?'Yaklaşıyor…':'el',hedef:v=>v===6,tamam:'[e ve l birleşti: el!|İki ses birleşti: el!]'});temizle();
  harf(400,'a','mavi');harf(570,'t','mavi');await soyle('[a ile t yan yana.|İki ses yan yana geldi.]');await sor({s:'Birlikte nasıl okunur?',sik:['at','ta'],ipucu:'Önce soldaki sesi söyle.',acik:'Evet! at.'});temizle();
  harf(400,'t','mavi');harf(570,'a','mavi');await soyle('Yer değiştirdiler! [Şimdi önce t, sonra a.|Şimdi sıra değişti.]');await sor({s:'Şimdi nasıl okunur?',sik:['ta','at'],ipucu:'Önce soldaki sesi söyle.',acik:'Doğru! ta. Sıra değişince okunuş da değişti.'});temizle();
  Y(300,430,'la',170,'mavi',{temel:1});Y(700,430,'le',170,'mavi',{temel:1});K.lale(500,170,2.6);await soyle('İki heceyi de birleştirelim.');await sor({s:'Hangi kelime oldu?',sik:['lale','nane'],ipucu:'Önce la, sonra le.',acik:'Lale! Ne güzel bir çiçek.'})},
 son:'Aferin! Sesler el ele verdi, hece oldu. Heceler el ele verdi, kelime oldu.',
 merak:[['Başka hangi heceler çıkar?',async()=>{[['an',200],['in',500],['al',800]].forEach(([m,x])=>Y(x,200,m,130,'mavi',{temel:1}));await soyle('an. in. al.');[['na',200],['ni',500],['la',800]].forEach(([m,x])=>Y(x,420,m,130,'pembe',{temel:1}));await soyle('Yer değiştirince: na. ni. la.')}]]});

const mv=['İlkbahar','Yaz','Sonbahar','Kış'],ms=['Dallar çiçek açar.','Yapraklar yemyeşil olur, hava ısınır.','Yapraklar sararır ve dökülür.','Dallar çıplak kalır, kar yağar.'];
const sahne=v=>{C(egri([[60,520],[300,508],[640,526],[940,512]]),v===3?'mavi':v===2?'turuncu':'yesil');K.agac(430,350,3.2,{m:v});if(v===1)K.gunes(820,140,1.6);if(v===0){K.gunes(820,140,1);K.kus(760,330,1);K.cicek(180,460,1.1)}if(v===2){K.bulut(800,130,1.7,{r:'gri'})}if(v===3){K.bulut(800,130,1.7,{r:'gri'});C(daire(790,470,56),'ak','mavi');C(daire(790,370,40),'ak','mavi');C('M778 362L778 366M802 362L802 366M775 382Q790 392 806 382','ak')}};
D({id:'1-mevsimler',g:1,d:'Hayat Bilgisi',t:'Bir ağacın bir yılı',kanca:'Bu ağaç bir yıl boyunca dört kere kıyafet değiştiriyor!',
 kapak(){for(let i=0;i<4;i++)K.agac(140+i*240,320,2,{m:i})},
 async anlat(){sahne(0);await soyle('İlkbahar geldi. Dallar çiçek açtı.');temizle();await kaydir({gorev:'Kaydır, zamanı ilerlet. Kış mevsimini bul!',min:0,max:3,bas:0,ciz:v=>{sahne(v);Y(180,80,mv[v],60,['pembe','sari','turuncu','mavi'][v])},etiket:v=>ms[v],hedef:v=>v===3,tamam:'Kış geldi! Kıştan sonra yine ilkbahar gelecek.'});temizle();
  const P=[[500,130],[790,300],[500,480],[210,300]];paralel(()=>P.forEach(([x,y],i)=>Y(x,y,mv[i],56,['pembe','sari','turuncu','mavi'][i])));for(let i=0;i<4;i++){const a=90-i*90;C(i%2?yay(500,300,190,a-20,a-46):yay(500,300,190,a-44,a-70),'gri')}await soyle('Mevsimler bir çember gibi döner. Hep aynı sırayla gelir.');
  await sor({s:'Yapraklar hangi mevsimde dökülür?',sik:['Sonbahar','İlkbahar','Yaz'],ipucu:'Yapraklar önce sararır, sonra düşer.',acik:'Doğru! Sonbaharda dökülür.'});await sor({s:'Kıştan sonra hangi mevsim gelir?',sik:['İlkbahar','Sonbahar','Yaz'],ipucu:'Çemberde kıştan sonrakine bak.',acik:'Evet, ilkbahar!'})},
 ozet:['İlkbahar › Yaz','Sonbahar › Kış','Sonra yine ilkbahar!'],son:'İlkbahar, yaz, sonbahar, kış. Sonra yine ilkbahar!',
 merak:[['Ağaç kışın üşür mü?',async()=>{K.agac(500,330,3.4,{m:3});await soyle('Ağaç kışın dinlenir. Yapraklarını dökünce suyunu korur.');C(egri([[470,500],[430,560],[380,580]]),'kahve');C(egri([[530,500],[575,560],[640,575]]),'kahve');await soyle('Kökleri toprağın altında baharı bekler.')}],
 ['Kuşlar nereye gidiyor?',async()=>{paralel(()=>{for(let i=0;i<5;i++)K.kus(250+i*120,150+Math.abs(2-i)*70,.8,{r:'ak'})});C(ok(300,480,760,480),'turuncu');await soyle('Leylek ve kırlangıç gibi kuşlar sonbaharda sıcak ülkelere uçar. İlkbaharda geri gelirler.')}]]});
}
