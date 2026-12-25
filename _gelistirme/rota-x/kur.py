#!/usr/bin/env python3
# ROTA-X v3 kurucu: v2-index.html (hiç silinmeyen taban) + dunya.js + algi.js + ek.css + varlik/ + three.min.js → ../../rota-x/index.html
import base64,sys,os
B=os.path.dirname(os.path.abspath(__file__)); oku=lambda a:open(os.path.join(B,a),encoding='utf8').read()
s=oku('v2-index.html'); eski=s
def r(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:90]); s=s.replace(a,b)
r("</style>\n<section id=interactive>",oku('ek.css')+"</style>\n<section id=interactive>")
v='window.ROTAX_VARLIK={'+','.join("'%s':'data:image/webp;base64,%s'"%(a[:-5],base64.b64encode(open(os.path.join(B,'varlik',a),'rb').read()).decode()) for a in sorted(os.listdir(os.path.join(B,'varlik'))) if a.endswith('.webp'))+'};'
r("<script>\nif(!String.prototype.replaceAll)","<script>if(/[?&]deneme=1/.test(location.search))document.write('<script src=algi/deneme.js><\\/script>')</script>\n<script>/* three.js r128, MIT */\n"+oku('three.min.js').strip()+"\n</script>\n<script>"+v+"</script>\n<script>\nif(!String.prototype.replaceAll)")
r("if(time-last<(quality?25:50))return;","if(time-last<(D3.acik&&quality?14:quality?25:50))return;")
# robot parçaları: 3B yakalama
r("function ball(x,y,z,a,b,d,material,v=null){\n","let cap=null,capY=0;\nfunction ball(x,y,z,a,b,d,material,v=null){\nif(cap){cap.push([x,y,z,a,b,d,material,v]);return}\n")
r("let size=round(min(quality?740:364,","if(!cap){let size=round(min(quality?740:364,")
r("cosP=cos(pitch);sinP=sin(pitch);\nlet [head,suit","cosP=cos(pitch);sinP=sin(pitch)}\nlet [head,suit")
r("let axle=feet?.94:1;","capY=y;let axle=feet?.94:1;")
r("lc.putImageData(buf,0,0);let span=scale*5.45;","if(cap)return;\nlc.putImageData(buf,0,0);let span=scale*5.45;")
# gezinti
r("if(page=='cam')return cameraFrame(dt);\n","if(page=='cam')return cameraFrame(dt);\nif(page!='voyage')D3.gizle();\n")
r("panorama(zone,zone==2?.83:.5+.1*sin(T*.3));\nif((child==1","if(page=='voyage'&&(D3.ok||D3.acik)&&D3.kare(dt)){if(D3.acik)c.clearRect(0,0,W,H);else panorama(zone,.5);flyby(travel,previousZone);return}\nD3.gizle();\npanorama(zone,zone==2?.83:.5+.1*sin(T*.3));\nif((child==1")
r("$('promptK').innerHTML='✦ '+zones[j]}","if(D3.ok)D3.atla();$('promptK').innerHTML='✦ '+zones[j]}")
r("if(j)jump(j);else speak('Yön oklarını kullan. İstersen Mars’a gidebilirsin.')}","let uc=D3.yolculuk(0);if(j)jump(j);else speak(uc?'Dünyanın içindesin. Okları kullan ya da yere dokun, robot gelsin.':'Yön oklarını kullan. İstersen Mars’a gidebilirsin.')}")
r("sky.onpointerdown=e=>{if(page=='hub'","sky.onpointerdown=e=>{if(page=='voyage'&&D3.acik)return D3.bas(e);if(page=='hub'")
r("sky.onpointermove=e=>{if(","sky.onpointermove=e=>{if(D3.acik)D3.oyna(e);if(")
r("sky.onpointerup=sky.onpointercancel=()=>dragCam=null;","sky.onpointerup=sky.onpointercancel=e=>{D3.birak(e);dragCam=null};")
r("if(page=='voyage'){\nif(T-travelAt<3.7)return;\n","if(page=='voyage'){\nif(T-travelAt<3.7)return;\nif(D3.acik)return D3.komut(a);\n")
r("arrows.map((a,i)=>btn(a+'<span>'+dirs[i]+'</span>',","arrows.map((a,i)=>btn(a+'<span>'+(fn=='gezTik'?['İLERİ<em>(yukarı)</em>','GERİ<em>(aşağı)</em>','SOL','SAĞ'][i]:dirs[i])+'</span>',")
r("held=+b.dataset.motion;planetStep(held)\n});","held=+b.dataset.motion;gezP=true;planetStep(held)\n});\nlet gezP=false;function gezTik(a){if(gezP){gezP=false;return}tapK(a)}")
r("btn('▶ Başlat','goK()','primary')","btn('▶ Başlat','goK()','basla')")
# kamera
r("if(page=='cam')cameraMove(i);else tapK(i)","if(page=='cam'){if(camMode&&kamDunyada()&&D3.acik)D3.komut(i);else cameraMove(i)}else tapK(i)")
r("'<p>Tableti sabit tut. Bir kişi kameranın karşısına geçsin. Robot hareketleri takip eder. Canlı görüntüyü akıllı tahtaya yansıtabilirsin.</p><p>Görüntü cihazda işlenir.","'<p><b>Ön kamera:</b> karşısına geç, dünyanın içinde görün. Sen hareket edince robot da eder.<br><b>Arka kamera:</b> tableti arkadaşına tut, o dünyaya girsin.</p><p>Görüntü yalnız bu cihazda işlenir, kaydedilmez, kimseye gönderilmez. İlk açılışta takip dosyaları iner (yaklaşık 15 MB), biraz bekle.")
r("btn(camIcon+' Kamerayı aç','cameraOpen()','primary')","'<div class=row>'+btn(camIcon+' Ön kamera','cameraOpen()','primary')+btn(camIcon+' Arka kamera',\"cameraOpen('environment')\",'primary')+'</div>'")
r("function stopCamera(){\n","function stopCamera(){\nALG.birak();D3.jiroAc(false);\n")
r("stopCamera();showPage('cam');let token=requestNo;camSide=side;","stopCamera();let onceki=page;showPage('cam');let token=requestNo;camSide=side;if(onceki=='voyage')camDunya=zone;if(side=='environment')D3.jiroIzin();if(D3.baslat())D3.kamAc();")
r("if(token!=requestNo)return;\nstatus('Kollarını kaldır","if(token!=requestNo)return;\ncamUI();if(!mirrorView)D3.jiroAc(true);ALG.yukle().then(v=>{if(token!=requestNo)return;if(v){speak('Dünyanın içindesin!');camUI()}else status('Basit takip açık. Hareket et, robot da etsin.')});\nstatus('Kollarını kaldır")
r("camMode=1-camMode;photoOn=false;calUntil=0;camAnim=null;camX=camY=camD=0;camUI();","camMode=1-camMode;photoOn=false;calUntil=0;camAnim=null;camX=camY=camD=0;if(D3.ok)D3.kamModu();camUI();")
r("status(camMode?'Renkli alanın içinde elini salla.':'Robot seni takip ediyor.')","status(camMode?(ALG.hazir?'Elini renkli düğmeye götür, robot gitsin.':'Renkli alanın içinde elini salla.'):'Robot seni takip ediyor.')")
r("gui.innerHTML=topnav(btn('Kapat','hub()','camStart')+","gui.innerHTML=topnav('<span class=\"kamCan'+(media?'':' kamBek')+'\">'+(media?'Kamera açık':'Kamera açılıyor')+'</span>'+btn('Kapat','hub()','camStart')+")
r("btn(camMode?'Aynaya dön':'El komutları','swapMode()','primary')+btn('Kalibre et','calibrate()')","(ALG.hazir?btn('🌍 '+(camDunya<0?'Sınıfımız':['Orman','Mars','Ay','Deniz'][camDunya]),'dunyaDegis()'):'')+btn(camMode?'🪞 Aynaya dön':'✋ El komutları','swapMode()','primary')+(ALG.hazir?'':btn('Kalibre et','calibrate()'))")
r("+'<div class=statusCam id=camInfo></div>","+'<div class=\"statusCam'+(camMode?' yan':'')+'\"><span id=camInfo></span> <span id=yildizK></span></div>")
r("'<p><b>Ayna</b> modunda hareketin görüldüğü yere robot da gider. İki kolunu açınca kanatları açılır.","'<p><b>🌍</b> düğmesi dünyayı değiştirir: Orman, Mars, Ay, Deniz ya da kendi sınıfınız.</p><p><b>Ayna</b> modunda sen nereye gidersen robot da oraya gider. Kolunu kaldır, o da kaldırsın. İki kolunu kaldırınca uçar. Zıplarsan zıplar. Yıldızlara elinle uzan.</p><p><b>El komutları</b> modunda elini renkli düğmenin üstünde tut, robot dünyada gezer. Düğmelere dokunmak da olur.</p><p><b>Arka kamerada</b> tableti çevir, dünyanın içine bak. Yere dokun, robot oraya gitsin.</p><p>Takip dosyaları inmezse basit takip çalışır. O zaman ")
r("Daha iyi takip için kamerayı sabitle, Kalibre et düğmesine bas ve 4 saniye kadrajdan çık. Ardından geri gel.</p><p><b>El komutları</b> modunda ekranın kenarlarındaki","kamerayı sabitle, Kalibre et düğmesine bas ve 4 saniye kadrajdan çık. Ardından geri gel. El komutlarında ekranın kenarlarındaki")
r("sky.addEventListener('pointerdown',e=>{if(page!='cam'||!camMode)return;","sky.addEventListener('pointerdown',e=>{if(page=='cam'&&kamDunyada()&&D3.acik)return D3.kamBas(e);if(page!='cam'||!camMode)return;")
r("rect(0,0,W,H,'#061827');if(!media||feed.readyState<2)return;\ncameraPicture(c,W,H);","rect(0,0,W,H,'#061827');if(!media||feed.readyState<2)return;\nif(kamDunyada()){ALG.tara(false);kamDurum();if(D3.kamKare(dt))return}\nD3.gizle();\ncameraPicture(c,W,H);")
r("if(T>scanAt&&!$('modal').open){scanAt=T+.073;scanMotion()}","if(ALG.hazir&&!calUntil){ALG.tara(true);sinifTakip(dt)}else if(T>scanAt&&!$('modal').open){scanAt=T+.073;scanMotion();if(ALG.durum==1&&!calUntil)status('Dünya hazırlanıyor… %'+ALG.yuzde)}")
kopru='''
function kamDunyada(){return ALG.hazir&&camDunya>=0&&!photoOn&&!calUntil&&D3.baslat()}
function dunyaDegis(){camDunya=camDunya==3?-1:camDunya<0?0:camDunya+1;D3.kamModu();camUI();status(camDunya<0?'Kendi sınıfımız':zones[camDunya]);servo()}
let kamDT=0;
function kamDurum(){if(T<kamDT)return;kamDT=T+.8;if(camMode)status(ALG.imlec.length?'Elini renkli düğmenin üstünde tut.':'Elini kaldır, ya da düğmelere dokun.');
else if(!ALG.kisi.var)status(mirrorView?'Kameranın karşısına geç.':D3.jiroVar?'Tableti çevir, dünyaya bak. Yere dokun, robot gelsin.':'Kamerayı arkadaşına tut. Yere dokun, robot gelsin.');
else if(ALG.kisi.boy>2.1)status('Biraz geri çekil.');else if(/geç\\.|gelsin|çekil/.test(camStatus))status('Hareket et, robot da etsin!')}
let sinifHiz=0;
function sinifTakip(dt){let K=ALG.kisi;if(K.var){person.energy=mix(person.energy,cl(abs(K.x-person.x)*9),.4);person.x=mix(person.x,K.x,.35);person.y=.5;person.left=K.sol;person.right=K.sag}else{person.left*=.9;person.right*=.9;person.energy*=.9}
zonesNow=[0,0,0,0];if(camMode){let hit=-1;boxes().forEach(([x,y],i)=>{if(ALG.imlec.some(q=>abs(q[0]-x)<.12&&abs(q[1]-y)<.115)){hit=i;zonesNow[i]=60}});for(let q of ALG.imlec){glow(q[0]*W,q[1]*H,H*.06,'#64ffddcc');c.save();c.font=round(H*.07)+'px sans-serif';c.textAlign='center';c.fillText('✋',q[0]*W,q[1]*H+H*.025);c.restore()}sinifHiz=hit>=0&&hit==camHover?sinifHiz+dt:0;camHover=hit;if(sinifHiz>.25&&T>cmdLock)cameraMove(hit)}}
'''
r("\nhub();requestAnimationFrame(draw)</script>","\n"+oku('algi.js')+"\n"+oku('dunya.js')+kopru+"\nhub();requestAnimationFrame(draw)</script>")
import shutil;shutil.copy(os.path.join(B,'deneme.js'),os.path.join(B,'../../rota-x/algi/deneme.js'))
h=sys.argv[1] if len(sys.argv)>1 else os.path.join(B,'../../rota-x/index.html')
open(h,'w',encoding='utf8').write(s)
print('satır',eski.count('\n'),'→',s.count('\n'),' KB',len(eski.encode())//1024,'→',len(s.encode())//1024)
