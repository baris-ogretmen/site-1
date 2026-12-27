// node test/kapak.js çıktı.png : site kapağı 1280×720, oyunun kendi çizimleriyle
const{ac}=require('./tam.js');const fs=require('fs');(async()=>{const{e,w,hata}=ac(1280,720);await new Promise(r=>setTimeout(r,60));
e(`git('sayilar',sayilar);var K=document.createElement('canvas');K.width=1280;K.height=720;(()=>{const c=K.getContext('2d'),W=1280,H=720;c.fillStyle=R.sari;c.fillRect(0,0,W,H);tram(c,0,0,W,H,'rgba(255,75,62,.5)',26,(a,b)=>Math.max(0,b*1.1-.2));
yaz(c,'MANŞET',44,134,184,{f:'Anton',k:400,h:'left'});kutu(c,44,250,578,70,8);dolu(c,R.ink);yaz(c,'Yapay Zekâ Haber Merkezi',62,286,42,{h:'left',r:'#fff'});
yaz(c,'Haberi oku, görevi oyna,',46,366,37,{h:'left'});yaz(c,'kendi gazeteni bas.',46,412,37,{h:'left'});
manset(c,150,706,1.28,{yuz:'mutlu',sag:2.3,sol:.4});['1–8. sınıf','10 gerçek haber','7 görev oyunu'].forEach((m,i)=>{const y=478+i*76;kutu(c,276,y,300,62,31);dolu(c,'#fff',R.ink,5);yaz(c,m,426,y+32,31)});
const ps=[['yol',{tur:'sayi'}],['balik'],['dedektif'],['istem'],['hareket'],['radar']],cx=674,cw=280;
kutu(c,652,26,604,668,10);c.fillStyle='rgba(20,33,61,.25)';c.save();c.translate(12,12);c.fill();c.restore();kutu(c,652,26,604,668,10);dolu(c,'#fffdf7',R.ink,6);yaz(c,'MANŞET',954,78,62,{f:'Anton',k:400});c.fillStyle=R.ink;c.fillRect(674,122,560,5);
ps.forEach((p,i)=>{const x=cx+(i%2)*(cw+4),y=142+Math.floor(i/2)*182,o=document.createElement('canvas');o.width=552;o.height=332;kucuk(o,p[0],p[1]);c.drawImage(o,x,y,cw-4,166);c.strokeStyle=R.ink;c.lineWidth=5;c.strokeRect(x,y,cw-4,166)})})()`);
fs.writeFileSync(process.argv[2],e('K').__n.toBuffer('image/png'));if(hata.length)console.log(hata);w.close()})()
