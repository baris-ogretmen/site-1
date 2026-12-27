import re
s=open('surum2.html').read()
# siteye dön ve çocuk boyu betikleri olduğu gibi kalır
def r(a,b,n=1):
    global s; assert s.count(a)==n,(s.count(a),a[:80]); s=s.replace(a,b)
def ara(a,b,yeni):
    global s; i=s.index(a);j=s.index(b,i); s=s[:i]+yeni+s[j:]
# ---------- stil ----------
r("/* oyun */","""#giris canvas{touch-action:none;cursor:pointer}
.hayvanlar{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;max-width:1100px;margin:8px auto 10px}
.hayvan{background:#fff center/cover;border:4px solid var(--cizgi);border-radius:18px;min-height:clamp(78px,15vmin,190px);position:relative;overflow:hidden;font-size:clamp(14px,2.6vmin,32px);font-weight:900}
.hayvan img{position:absolute;left:50%;bottom:26%;transform:translateX(-50%);max-width:86%;max-height:66%;filter:drop-shadow(0 4px 5px #0006)}
.hayvan span{position:absolute;left:0;right:0;bottom:0;background:#fff8eaf2;padding:3px 2px;line-height:1.15}
.hayvan[aria-pressed=true]{border-color:var(--turuncu);box-shadow:0 0 0 3px var(--turuncu)}
#yukle{position:fixed;inset:0;background:var(--kagit);display:grid;place-items:center;z-index:99;font-size:clamp(20px,4vmin,44px);font-weight:900}
.hucre{overflow:hidden}.hucre img{width:92%;height:92%;object-fit:contain;min-height:0}
#vakit{position:absolute;right:10px;bottom:10px;min-width:clamp(64px,9vmin,104px);min-height:clamp(60px,8vmin,96px);border-radius:18px;background:#fff8eae6;font-size:clamp(13px,2vmin,24px);padding:4px 8px}
#balon small{display:block;font-size:.8em;font-weight:700;margin-top:4px;max-width:34em}
#sahne canvas{touch-action:none;cursor:grab}
/* oyun */""")
r("@media(orientation:landscape) and (max-height:520px){","@media(max-height:700px) and (max-width:480px){.hayvan{min-height:66px}.sinif,.yan button{min-height:52px}.alt p{margin-bottom:4px}}\n@media(orientation:landscape) and (max-height:700px){.hayvanlar{max-width:760px}.hayvan{min-height:78px}.siniflar{grid-template-columns:repeat(10,1fr)}.alt p{margin:0 0 4px}}\n@media(orientation:landscape) and (max-height:520px){.hayvan{min-height:60px}#giris .alt{padding:6px 12px 8px}.sinif,.yan button{min-height:46px}")
# ---------- işaretleme ----------
r("<p>Leyleği kodla, mektuplar yerine ulaşsın.</p>","<p>Hayvanını seç, yolunu kodla, mektup yerine ulaşsın.</p>\n    <div class=\"hayvanlar\" id=\"hayvanlar\"></div>")
r('<section class="ekran acik" id="giris">','<div id="yukle">Hayvanlar geliyor…</div>\n<section class="ekran acik" id="giris">')
r('<div id="balon" role="status"></div>','<div id="balon" role="status"></div><button id="vakit" aria-label="Günün vaktini değiştir">Gündüz</button>')
r("Serbest Uçuş</button>","Serbest Gezi</button>")
r("Leylek bu resmi taşır, robotun ekranında da bu yanar.","Hayvanın bu resmi taşır, robotun ekranında da bu yanar.")
r("<h3>Gerekenler (1 leylek için)</h3>","<p>Leylek, aslan ve caretta aynı kartları kullanır; hepsi aynı robotu çalıştırır.</p>\n  <h3>Gerekenler (1 leylek için)</h3>")
# ---------- görsel verisi ----------
r("<script>\n'use strict';","<script>/*GORSEL*/</script>\n<script>\n'use strict';")
r('d=Math.min(devicePixelRatio||1,2);','d=Math.min(devicePixelRatio||1,OLCEK);');r('function tuval(c){','let OLCEK=2;\nfunction tuval(c){')
r('#balon.altta{top:auto;bottom:12px}','#balon.altta{top:auto;bottom:12px}\n@media(min-width:820px){#balon.altta{left:auto;right:14px;transform:none;max-width:52%}}')
r('width:clamp(44px,8vmin,100px);height:clamp(44px,8vmin,100px)','width:clamp(50px,8vmin,100px);height:clamp(50px,8vmin,100px)')
r('@media(max-width:480px){.dizi{','@media(max-width:819px){#balon.altta{position:fixed;bottom:calc(10px + env(safe-area-inset-bottom));z-index:9;width:94%;max-width:560px;box-shadow:0 8px 30px #0007}}\n@media(max-width:370px){#oyun .dizi button:not(.basla){font-size:11px}}\n@media(max-width:480px) and (max-height:700px){.kart{min-height:54px;padding:3px 6px}.kart svg{width:26px;height:26px}#kartlar{gap:6px;margin-bottom:6px}.serit{margin-bottom:5px;padding:4px}#masa{padding:5px 8px 7px}}\n@media(max-width:480px){.dizi{')
r("d.firstChild.onclick=b[1];e.append(d);","d.firstChild.onclick=b[1];if(b[0]==='Birlikte yapalım'){const q=document.createElement('button');q.textContent='Ben denerim';q.onclick=()=>balon('');d.append(q);}else if(b[0]==='Sonraki yolculuk'){const q=document.createElement('button');q.textContent='Sınıflar';q.onclick=()=>giris();d.append(q);}e.append(d);")
# ---------- kart adları ----------
r("/* Yol hücreleri:","""const PATI=svg('<ellipse cx="24" cy="32" rx="10" ry="8"/><path d="M10 22v-2M18 14v-3M30 14v-3M38 22v-2"/>'),ATLA=svg('<path d="M5 38q8-32 26-20M31 18l-9-3M31 18l3-9M28 42h16v-8H28z"/>'),DALGA=svg('<path d="M4 16q5-6 10 0t10 0 10 0 10 0M4 28q5-6 10 0t10 0 10 0 10 0M4 40q5-6 10 0t10 0 10 0 10 0"/>'),YUZGEC=svg('<path d="M8 30q2-16 18-16t18 14q-18 8-36 2zM22 32L12 43M34 30l6 12"/>'),KAZ=svg('<path d="M4 40h40M10 40q14-22 28 0M20 40q4-8 8 0M36 8l-8 14M31 5l10 6"/>');
/* ---------- Üç hayvan, üç dünya. Kod motoru ve kart harfleri ortaktır. ---------- */
const HAY={
 leylek:{ad:'Leylek',yer:'Köyüne',bg:'kir',ucar:1,kart:{C:'KANAT ÇIRP',Y:'YÜKSEL',S:'SÜZÜL',M:'MEKTUP BIRAK',L:'LAK LAK',K:'RÜZGÂR VARSA SÜZÜL, YOKSA ÇIRP',W:'ENGELE KADAR UÇ'},ik:{},
  yol:{d:'açık gökyüzü',t:'bir tepe',r:'rüzgâr',e:'bir ev',y:'yuva'},soz:{c:'kanat çırp',s:'süzül',l:'yuvada lak lak yap',t:'tepe',tde:'tepede yüksel',r:'rüzgâr',e:'ev',yu:'yuvana',K:'rüzgâr varsa süzül, yoksa kanat çırp'},
  bilgi:['Leylekler ötmek yerine gagalarını takırdatarak haberleşir.','Leylekler sıcak hava akımlarıyla yükselir, sonra uzun süre süzülür. Böylece az yorulurlar.','Leylekler çoğu zaman her yıl aynı yuvaya döner.','Leyleğin iki kanadının ucu arası 2 metreye yaklaşabilir.','Türkiye, leyleklerin önemli göç yollarından birinin üstündedir.']},
 aslan:{ad:'Aslan',yer:'Ormanına',bg:'orman',kart:{C:'YÜRÜ',Y:'ATLA',S:'DEREDEN GEÇ',M:'MEKTUP BIRAK',L:'KÜKRE',K:'DERE VARSA GEÇ, YOKSA YÜRÜ',W:'ENGELE KADAR GİT'},ik:{C:PATI,Y:ATLA,S:DALGA},
  yol:{d:'düz patika',t:'devrik bir kütük',r:'bir dere',e:'posta kutusu',y:'orman yuvası'},soz:{c:'yürü',s:'dereden geç',l:'orman yuvanda kükre',t:'kütük',tde:'kütüğün üstünden atla',r:'dere',e:'posta kutusu',yu:'ormana',K:'dere varsa geç, yoksa yürü'},
  bilgi:['Asya aslanı doğada yalnızca Hindistan’da, Gir Ormanı ve çevresinde yaşar.','Aslanın kükremesi kilometrelerce uzaktan duyulabilir.','Aslanlar günün büyük bölümünü dinlenerek geçirir.','Dişi aslanlar yavrularına çoğu zaman birlikte bakar.','Yele yalnızca erkek aslanlarda gürdür, yaşla birlikte koyulaşabilir.']},
 caretta:{ad:'Caretta',yer:'Kumsalına',bg:'deniz',ucar:1,kart:{C:'YÜZ',Y:'ÜSTÜNDEN GEÇ',S:'AKINTIYLA SÜZÜL',M:'MEKTUP BIRAK',L:'YUVA KAZ',K:'AKINTI VARSA SÜZÜL, YOKSA YÜZ',W:'ENGELE KADAR YÜZ'},ik:{C:YUZGEC,S:DALGA,L:KAZ},
  yol:{d:'açık deniz',t:'bir kaya',r:'akıntı',e:'posta kutusu',y:'kumsal'},soz:{c:'yüz',s:'akıntıyla süzül',l:'kumsalda yuva kaz',t:'kaya',tde:'kayanın üstünden geç',r:'akıntı',e:'posta kutusu',yu:'kumsala',K:'akıntı varsa süzül, yoksa yüz'},
  bilgi:['Caretta caretta yumurtalarını kumsala gömer, sonra denize döner.','Dalyan’daki İztuzu, carettaların Türkiye’deki önemli yuvalama kumsallarındandır.','Deniz kaplumbağaları akciğerle solur; nefes almak için yüzeye çıkar.','Yavruların dişi mi erkek mi olacağını kumun sıcaklığı belirler.','Yavrular denizi aydınlığa bakarak bulur. Bu yüzden yuva kumsallarında ışık yakılmaz.']}
};
const hy=()=>HAY[kayit.hayvan],kad=c=>c==='P'?'PAKET':hy().kart[c],kik=c=>hy().ik[c]||KART[c].ik,YERH=c=>hy().yol[c];
const soyle=m=>m.replace(/\\{(\\w+)\\}/g,(_,k)=>hy().soz[k]).replace(/(^|[.!?] )([a-zçğıöşü])/g,(_,a,b)=>a+b.toLocaleUpperCase('tr'));
/* Yol hücreleri:""")
r("const YER={d:'açık gökyüzü',t:'bir tepe',r:'rüzgâr',e:'bir ev',y:'yuva'};\n","")
ara("const YOLIK={","/* ---------- Seviyeler","const YOLIK={};\nfunction yolIk(c){if(c==='?')return '?';if(c==='d')return svg('<path d=\"M8 24h30M30 15l9 9-9 9\"/>');if(c==='r')return `<span style=\"color:#0f7f8c;display:contents\">${kik('S')}</span>`;return `<img alt=\"\" src=\"${G64[PROP[kayit.hayvan][c]]}\">`;}\n")
# ---------- görev yazıları ----------
G={"Kanat çırp, sonra yuvada lak lak yap.":"{c}, sonra {l}.","İki kez kanat çırp, sonra lak lak.":"İki kez {c}, sonra {l}.","Uç ve eve mektup bırak.":"Yola çık ve mektubu bırak.","İki eve de mektup götür.":"İki yere de mektup götür.","Mektubu bırak, yuvana dön.":"Mektubu bırak, {yu} dön.","Tepe çıktı! Tepede yüksel.":"Engel çıktı! {tde}.","İki tepe var.":"İki {t} var.","Tepenin ardında biraz daha uç.":"Engelin ardında biraz daha {c}.","İki mektup, iki tepe.":"İki mektup, iki {t}.","Rüzgârda süzül, sonra çırp.":"Önce {s}, sonra {c}.","Yan yana iki ev var.":"Yan yana iki {e} var.","Önce düz uç, sonra paketi çağır.":"Önce düz git, sonra paketi çağır.","Hava belli değil! Koşul kartı havaya bakıp karar verir.":"Sis var, önün belli değil! Koşul kartı bakıp karar verir.","İki kez havaya bak.":"İki kez bakıp karar ver.","Her havada çalışan kodu yaz.":"Sisin altında ne olursa olsun çalışan kodu yaz.","Her havada çalışsın.":"Sisin altında ne olursa olsun çalışsın.","Yol kaç adım, bilinmiyor! “Engele kadar uç” kartını dene.":"Yol kaç adım, bilinmiyor! “Engele kadar” kartını dene.","Tepe, ev ve yuva birer engeldir.":"{t}, {e} ve son durak birer engeldir.","Önce teslim et, sonra uç.":"Önce teslim et, sonra yola çık."}
for a,b in G.items(): r("g:'"+a+"'","g:'"+b+"'")
# ---------- kayıt ----------
r("ses:true};\ntry","ses:true,hayvan:'leylek',vakit:0};\ntry")
r("const kaydet=()","if(!HAY[kayit.hayvan])kayit.hayvan='leylek';\nconst ynh=(i,j)=>(kayit.hayvan==='leylek'?'':kayit.hayvan+':')+i+'-'+j;\nconst kaydet=()")
r("const y=hata===0?3:hata<3?2:1,an=snf+'-'+sv;","const y=hata===0?3:hata<3?2:1,an=ynh(snf,sv);")
r("kayit.yildiz[i+'-'+j]","kayit.yildiz[ynh(i,j)]"); r("kayit.yildiz[i+'-'+sv]","kayit.yildiz[ynh(i,sv)]")
r("i+'. sınıf':'Anaokulu')+', '+s.kavram+', '+y+' uçuş tamam'","i+'. sınıf':'Anaokulu')+', '+s.kavram+', '+y+' yolculuk tamam'")
# ---------- sesler ----------
r("const SES={","""function gurultu(sure,f0,f1,v,q=1,gec=0,tit=0){if(!ac||!kayit.ses)return;const z=ac.currentTime+gec,n=Math.floor(ac.sampleRate*sure),b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*(tit?.6+.4*Math.sin(i/ac.sampleRate*tit*6.28):1);const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),k=ac.createGain();s.buffer=b;fl.type='bandpass';fl.Q.value=q;fl.frequency.setValueAtTime(f0,z);fl.frequency.exponentialRampToValueAtTime(f1,z+sure);k.gain.setValueAtTime(.0001,z);k.gain.exponentialRampToValueAtTime(v,z+sure*.25);k.gain.exponentialRampToValueAtTime(.0001,z+sure);s.connect(fl);fl.connect(k);k.connect(ac.destination);s.start(z);}
function kukre(v=.5){if(!ac||!kayit.ses)return;const z=ac.currentTime,k=ac.createGain(),fl=ac.createBiquadFilter(),t=ac.createOscillator(),tg=ac.createGain();fl.type='lowpass';fl.frequency.setValueAtTime(260,z);fl.frequency.linearRampToValueAtTime(900,z+.35);fl.frequency.linearRampToValueAtTime(200,z+1.3);k.gain.setValueAtTime(.0001,z);k.gain.exponentialRampToValueAtTime(v,z+.25);k.gain.setValueAtTime(v,z+.7);k.gain.exponentialRampToValueAtTime(.0001,z+1.4);[74,111,149].forEach((f,i)=>{const o=ac.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*1.25,z);o.frequency.linearRampToValueAtTime(f*.72,z+1.35);const g=ac.createGain();g.gain.value=[.6,.35,.2][i];o.connect(g);g.connect(fl);o.start(z);o.stop(z+1.45);});t.frequency.value=27;tg.gain.value=v*.35;t.connect(tg);tg.connect(k.gain);t.start(z);t.stop(z+1.4);fl.connect(k);k.connect(ac.destination);gurultu(1.35,380,150,v*.7,.7,0,27);}
const SESH={
 leylek:{C:()=>{gurultu(.28,500,240,.16,.8);gurultu(.28,520,240,.14,.8,.55);},Y:()=>{for(let i=0;i<3;i++)gurultu(.24,600,260,.16,.8,i*.33);},S:()=>gurultu(1.2,500,900,.1,1.2),L:()=>{for(let i=0;i<14;i++)gurultu(.035,2100,1500,.35,3,i*.075);}},
 aslan:{C:()=>{for(let i=0;i<4;i++)gurultu(.13,260,110,.13,.9,i*.34);},Y:()=>{gurultu(.2,300,120,.2,.8);gurultu(.25,220,80,.3,.8,.85);},S:()=>{for(let i=0;i<5;i++)gurultu(.26,900,1700,.13,.8,i*.26);},L:()=>setTimeout(()=>kukre(),650)},
 caretta:{C:()=>gurultu(.9,300,700,.09,.8),Y:()=>{for(let i=0;i<6;i++)nota(300+i*70,.09,'sine',.08,i*.13);},S:()=>gurultu(1.3,350,900,.12,1),L:()=>{for(let i=0;i<4;i++)gurultu(.22,1500,700,.16,.7,.7+i*.32);}}};
/* Ortam sesi: seyrek ve kısık */
setInterval(()=>{if(!ac||!kayit.ses||document.hidden||ac.state!=='running')return;const h=kayit.hayvan;if(h==='caretta'){gurultu(3.4,180,320,.035,.6);if(Math.random()<.5)for(let i=0;i<4;i++)nota(500+Math.random()*500,.06,'sine',.03,i*.11);}else if(kayit.vakit===2){for(let i=0;i<5;i++)nota(4200,.035,'sine',.012,i*.07);}else if(Math.random()<.75){const f=2300+Math.random()*1500;for(let i=0;i<2+Math.random()*4;i++)nota(f*(1+.12*Math.sin(i*2)),.07,'sine',.022,i*.12);}},3600);
const SES={""")
r("SES[a.c]();gonder(a.c)","sesle(a.c);gonder(a.c)")
r("function oku(m)","const sesle=c=>(SESH[kayit.hayvan][c]||SES[c])();\nfunction oku(m)")
r("(d.voices","(d.voices",0)
# ---------- çizim ----------
ara("/* ---------- Çizim ---------- */","let OLCEK=2;",open('cizim.js').read())
r("/* ---------- Oyun durumu ---------- */","/* ---------- Oyun durumu ---------- */")
ara("const SURE=()=>1000;","const S=()=>SINIF[snf]","const SURE=c=>({C:1500,Y:1700,S:1700,M:2200,L:2600})[c]||1500;\n")
r("p:a.p,t0:performance.now()+SURE()*.55","p:a.p,t0:performance.now()+SURE('M')*(hy().ucar?.45:.72)")
r("await bekle(SURE()+90)","await bekle(SURE(a.c)+(a.c===r.adim[r.adim.indexOf(a)+1]?.c?0:60))")
r("'Serbest Uçuş: gösterini sen yaz!'","'Serbest Gezi: yolculuğunu sen yaz!'")
r("· ${sv+1}/5 · ${V().g}`","· ${sv+1}/5 · ${soyle(V().g)}`")
r("if(!serbest&&snf<2)oku(V().g);}","if(!serbest&&snf<2)oku(soyle(V().g));}")
r("oku(serbest?'Gösterini sen yaz!':V().g)","oku(serbest?'Yolculuğunu sen yaz!':soyle(V().g))")
r("konfeti=[];sifirla();","konfeti=[];kaydir=0;jest=null;sifirla();")
r("YOLIK[c]","yolIk(c)")
r("KART[k.c].ik+","kik(k.c)+"); r("KART[k.c].ad+","kad(k.c)+")
r("KART[c].ik+`<span>${c==='K'?'KOŞUL':KART[c].ad}</span>`","kik(c)+`<span>${c==='K'?'KOŞUL':kad(c)}</span>`")
r("b.setAttribute('aria-label',KART[c].ad);b.onclick","b.setAttribute('aria-label',kad(c));b.onclick")
r("oku(KART[c].ad.toLocaleLowerCase('tr'))","oku(kad(c).toLocaleLowerCase('tr'))")
r("balon('Koşul: rüzgâr varsa süzül, yoksa kanat çırp.')","balon('Koşul: '+soyle('{K}').toLocaleLowerCase('tr')+'.')")
r("balon('Tepe, ev ya da yuva görene kadar havaya göre uçar.')","balon('Bir engel, posta ya da son durak görene kadar yolun durumuna göre ilerler.')")
r("Bu havada oldu! Ama hava değişirse olmaz. Her havada çalışan kodu bul.","Bu sefer oldu! Ama sisin altı değişirse olmaz. Her durumda çalışan kodu bul.")
r("'Gösteri bitti. Alkış!'","'Yolculuk bitti. Alkış!'")
r("'Leylek burada durdu.'","hy().ad+' burada durdu.'")
r("Önünde ${YER[c]} var.","Önünde ${YERH(c)} var."); r("“${KART[GEREK[c]].ad}” gerekir.","“${kad(GEREK[c])}” gerekir.")
r("'Sonraki uçuş'","'Sonraki yolculuk'"); r("' Bu sınıfın rotası tamam.'","' Bu sınıfın yolculukları tamam.'")
r("}}]);if(snf<2)oku('Harika! Mektup yerine ulaştı.');","}}],hy().bilgi[sv]);if(snf<2)oku('Harika! Mektup yerine ulaştı. '+hy().bilgi[sv]);")
r("function balon(m,b){","function balon(m,b,not){"); r("e.classList.toggle('altta',!!b);","e.classList.toggle('altta',!!b);$('#vakit').style.display=b?'none':'';if(not){const q=document.createElement('small');q.textContent='Biliyor muydun? '+not;e.append(q);}")
# ---------- sahne ----------
ara("/* ---------- Sahne döngüsü ---------- */","/* ---------- Robot (micro:bit",open('sahne.js').read())
# ---------- giriş ----------
r("const e=$('#siniflar');e.innerHTML='';","const hk=$('#hayvanlar');hk.innerHTML='';for(const k in HAY){const b=document.createElement('button');b.className='hayvan';b.style.backgroundImage=`url(${G64[HAY[k].bg]})`;b.innerHTML=`<img alt=\"\" src=\"${G64[{leylek:'leylek_suzul',aslan:'aslan_kukre',caretta:'caretta_yukari'}[k]]}\"><span>${HAY[k].ad}</span>`;b.setAttribute('aria-pressed',k===kayit.hayvan);b.setAttribute('aria-label',HAY[k].ad+', '+HAY[k].yer.toLocaleLowerCase('tr')+' gidiyor');b.onclick=()=>{uyan();kayit.hayvan=k;kaydet();giris();jestYap();if(kayit.ses)oku(HAY[k].ad);};hk.append(b);}\n const e=$('#siniflar');e.innerHTML='';")
r("giris();requestAnimationFrame(dongu);","""$('#vakit').onclick=()=>{kayit.vakit=(kayit.vakit+1)%3;kaydet();vakitYaz();};
const vakitYaz=()=>{$('#vakit').textContent=['Gündüz','Gün batımı','Gece'][kayit.vakit];};
hazirla().then(()=>{$('#yukle').remove();vakitYaz();giris();requestAnimationFrame(dongu);});""")
s=s.replace("Leylek Postası · Barış Öğretmen</title>","Leylek Postası · Barış Öğretmen</title>")
open('sablon.html','w').write(s)
s=s.replace("/*GORSEL*/",open('gorsel.js').read())
open('leylek-postasi.html','w').write(s); print(len(s)//1024,'KB',s.count('\n')+1,'satır')
