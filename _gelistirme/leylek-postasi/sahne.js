/* ---------- Sahne ---------- */
const yum=k=>-(Math.cos(Math.PI*k)-1)/2,ara01=(a,b,k)=>Math.max(0,Math.min(1,(k-a)/(b-a))),yyum=(a,b,k)=>yum(ara01(a,b,k));
let sorular=[],kaydir=0,jest=null,toz=[],sonT=0,hayvanKutu=null,evre=0,oncekiX=0,suruk=null;
function jestYap(){jest={t0:performance.now()};if(kayit.hayvan==='aslan')kukre(.4);else SESH[kayit.hayvan].L();}
function sac(x,y,tur,n){for(let i=0;i<n;i++)toz.push({x,y,vx:(Math.random()-.5)*150,vy:-40-Math.random()*130,t0:performance.now(),om:900+Math.random()*1300,b:2+Math.random()*5,tur,f:Math.random()*6});if(toz.length>160)toz.splice(0,toz.length-160);}
function tozCiz(g,t){toz=toz.filter(q=>t-q.t0<q.om);for(const q of toz){const s=(t-q.t0)/1000,k=(t-q.t0)/q.om;g.save();g.globalAlpha=1-k;let x=q.x+q.vx*s,y=q.y+q.vy*s;
 if(q.tur==='su'){y+=330*s*s;g.fillStyle='#e8f7ff';g.beginPath();g.arc(x,y,q.b*.6,0,7);g.fill();}
 else if(q.tur==='balon'){x=q.x+q.vx*.25*s+Math.sin(t/200+q.f)*5;y=q.y-90*s;g.strokeStyle='#ffffffcc';g.lineWidth=1.3;g.beginPath();g.arc(x,y,q.b,0,7);g.stroke();g.fillStyle='#ffffff44';g.fill();}
 else if(q.tur==='toz'){y=q.y-22*s;g.globalAlpha*=.35;g.fillStyle='#d8b98a';g.beginPath();g.arc(x,y,q.b*2.4*(1+k),0,7);g.fill();}
 else if(q.tur==='yaprak'){x+=Math.sin(t/260+q.f)*16;y+=70*s;g.translate(x,y);g.rotate(q.f+s*3);g.fillStyle=['#b98a35','#7f8f35','#a65d2a'][Math.floor(q.f)%3];g.beginPath();g.ellipse(0,0,q.b*1.7,q.b*.7,0,0,7);g.fill();}
 else{x+=q.vx*s*1.2;y=q.y-60*s-Math.sin(s*5+q.f)*10;const w=5+q.b;g.strokeStyle='#24313c';g.lineWidth=2;g.lineCap='round';const d=Math.sin(t/70+q.f)*w*.6;g.beginPath();g.moveTo(x-w,y-d);g.quadraticCurveTo(x-w*.4,y-d*.3-2,x,y);g.quadraticCurveTo(x+w*.4,y-d*.3-2,x+w,y-d);g.stroke();}
 g.restore();}}
function sis(g,x,H,cw,t,L){g.save();for(let i=0;i<7;i++){const px=x+Math.sin(i*2.4)*cw*.24+Math.sin(t/1900+i)*8,py=L.yy-L.u*(.12+.12*i),r=cw*(.34+.05*Math.sin(i*5));const q=g.createRadialGradient(px,py,0,px,py,r);q.addColorStop(0,'#f4f7f8e8');q.addColorStop(.55,'#eef3f5a0');q.addColorStop(1,'#eef3f500');g.fillStyle=q;g.beginPath();g.arc(px,py,r,0,7);g.fill();}
 g.restore();sorular.push(x);}
/* Arkada kalan eşya */
function esya(g,c,x,W,H,L,t,i){const u=L.u,y=L.yy,h=kayit.hayvan;
 if(c==='?')return;
 if(h==='leylek'){
  if(c==='t'){nesne(g,'tepe',x,y+u*.1,u*1.35);}
  else if(c==='e'){golge(g,x,y+u*.02,u*.42);nesne(g,'leylek_ev',x,y+u*.04,u*.82);}
  else if(c==='y'){golge(g,x,y+u*.03,u*.14);nesne(g,'leylek_yuva',x,y+u*.05,u*.56);}
  else if(c==='r')ruzgar(g,x,L,H,t,i);
 }else if(h==='aslan'){
  if(c==='t'){golge(g,x,y+u*.05,u*.4,.45);nesne(g,'leylek_kutuk',x,y+u*.08,u*.66);}
  else if(c==='e'){golge(g,x+u*.36,y,u*.12);nesne(g,'leylek_kutu',x+u*.36,y+u*.02,u*.25,true);}
  else if(c==='y'){golge(g,x,y-u*.02,u*.8);nesne(g,'banyan',x,y-u*.0,u*1.75);}
  else if(c==='r')dere(g,x,L,H,t);
  else if(i%2)nesne(g,'ot',x+L.cw*.3,y-u*.1,u*.24,false,Math.sin(t/900+i)*.04);
 }else{
  if(c==='t')nesne(g,'kaya',x,y+u*.1,u*.56);
  else if(c==='e')nesne(g,'denizkutu',x+u*.3,y+u*.06,u*.3,true);
  else if(c==='y')kumsal(g,x,W,H,L,t);
  else if(c==='r')akinti(g,x,L,H,t,i);
  else nesne(g,'cim',x+L.cw*(i%2?.28:-.3),y+u*.03,u*.26,i%2,Math.sin(t/800+i)*.09);
 }}
function ruzgar(g,x,L,H,t,i){g.save();g.lineCap='round';for(let k=0;k<7;k++){const u=((t*.16+k*97+i*37)%L.cw)-L.cw/2,yy=H*(.14+k*.085),a=1-Math.abs(u)/(L.cw*.55);g.globalAlpha=Math.max(0,a)*.75;g.strokeStyle='#ffffff';g.lineWidth=1.5+k%3;g.beginPath();g.moveTo(x+u-46,yy);g.bezierCurveTo(x+u-20,yy-12,x+u+6,yy+8,x+u+44,yy-3);g.stroke();}
 for(let k=0;k<5;k++){const u=((t*.12+k*71+i*53)%L.cw)-L.cw/2,yy=H*(.25+k*.11)+Math.sin(t/180+k)*9;g.globalAlpha=.85*(1-Math.abs(u)/(L.cw*.55));g.save();g.translate(x+u,yy);g.rotate(t/240+k);g.fillStyle=k%2?'#7a9a3c':'#c94b32';g.beginPath();g.ellipse(0,0,6,2.6,0,0,7);g.fill();g.restore();}g.restore();}
function akinti(g,x,L,H,t,i){g.save();const q=g.createLinearGradient(x-L.cw*.6,0,x+L.cw*.6,0);q.addColorStop(0,'#bff4ff00');q.addColorStop(.5,'#bff4ff3a');q.addColorStop(1,'#bff4ff00');g.fillStyle=q;g.fillRect(x-L.cw*.6,H*.12,L.cw*1.2,H*.66);g.lineCap='round';for(let k=0;k<8;k++){const u=((t*.13+k*83+i*41)%L.cw)-L.cw/2,yy=H*(.18+k*.075);g.globalAlpha=Math.max(0,1-Math.abs(u)/(L.cw*.55))*.7;g.strokeStyle='#eafcff';g.lineWidth=1.5+k%2;g.beginPath();g.moveTo(x+u-50,yy);g.bezierCurveTo(x+u-18,yy-10,x+u+10,yy+9,x+u+48,yy);g.stroke();g.beginPath();g.arc(x+u+58,yy-6,2+k%4,0,7);g.stroke();}g.restore();}
function derePath(g,x,L,H){const w=L.cw*.36,y0=L.yy-L.u*.085;g.beginPath();g.moveTo(x-w*.75,y0);g.bezierCurveTo(x-w*1.1,y0+(H-y0)*.4,x-w*.85,y0+(H-y0)*.7,x-w*1.25,H+4);g.lineTo(x+w*1.15,H+4);g.bezierCurveTo(x+w*.8,y0+(H-y0)*.65,x+w*1.1,y0+(H-y0)*.3,x+w*.8,y0);g.closePath();return y0;}
function suDoku(g,x,L,H,t,op){const y0=L.yy-L.u*.085,h=H-y0+6,w=L.cw;g.globalAlpha=op;for(let k=0;k<2;k++){g.globalAlpha=op*(k?.45:1);const kx=(t*.018*(k?-1:1)+k*300)%700+700;g.drawImage(R.su,((kx%1)+kx)%800,0,800,250,x-w,y0+(k?-3:0),w*2,h);}g.globalAlpha=1;}
function dere(g,x,L,H,t){g.save();g.save();g.shadowColor='#2b1a08aa';g.shadowBlur=18;g.fillStyle='#5b4a2c';derePath(g,x,L,H);g.fill();g.restore();derePath(g,x,L,H);g.clip();suDoku(g,x,L,H,t,1);g.restore();g.save();g.strokeStyle='#8a6a3a99';g.lineWidth=5;derePath(g,x,L,H);g.stroke();g.restore();}
function dereOn(g,x,L,H,t,ax){g.save();derePath(g,x,L,H);g.clip();g.beginPath();g.rect(x-L.cw,L.yy-L.u*.012,L.cw*2,H);g.clip();suDoku(g,x,L,H,t,.62);g.strokeStyle='#ffffffb0';g.lineWidth=2;for(let k=0;k<3;k++){const r=((t/900+k/3)%1);g.globalAlpha=(1-r)*.8;g.beginPath();g.ellipse(ax,L.yy+L.u*.02,L.u*(.2+.35*r),L.u*(.02+.03*r),0,0,7);g.stroke();}g.restore();}
function kumsal(g,x,W,H,L,t){const u=L.u,bx=x-u*.62,yol=()=>{g.beginPath();g.moveTo(bx-u*.1,-5);for(let k=0;k<=12;k++){const y=(H+10)*k/12;g.lineTo(bx+Math.sin(k*1.1+t/700)*u*.025-u*.14*(k/12-.5),y);}g.lineTo(W+60,H+10);g.lineTo(W+60,-5);g.closePath();};
 if(bx>W+30)return;g.save();yol();g.clip();const im=R.kir,sc=Math.max(H/560,(W-bx+90)/900);g.drawImage(im,340,0,900,560,bx-u*.2,0,900*sc,560*sc);g.fillStyle='#e2bf83';g.fillRect(bx-u*.3,L.yy-u*.02,W+u,H);
 const k=R.kum,gw=u*1.9;g.drawImage(k,bx-u*.3,L.yy-u*.72,gw,u*1.02);const q=g.createLinearGradient(0,L.yy+u*.2,0,L.yy+u*.4);g.drawImage(k,0,k.height*.62,k.width,k.height*.38,bx-u*.3,L.yy+u*.1,gw,H-L.yy);g.drawImage(k,k.width*.05,k.height*.62,k.width*.9,k.height*.38,bx-u*.3+gw*.93,L.yy-u*.05,gw,H-L.yy+u*.05);g.restore();
 g.save();g.strokeStyle='#ffffffd8';g.lineWidth=u*.022;g.shadowColor='#0b5f86';g.shadowBlur=10;g.beginPath();for(let k=0;k<=12;k++){const y=(H+10)*k/12;g[k?'lineTo':'moveTo'](bx+Math.sin(k*1.1+t/700)*u*.025-u*.14*(k/12-.5),y);}g.stroke();g.restore();}
/* Hayvanın çizimi: K.c ve k (0-1) ile duruş seçilir. sx,sy ekran konumu */
function hayvanCiz(g,sx,L,H,t,c,k,o){const u=L.u,h=kayit.hayvan,ty=L.yy;let mek=true,mx=0,my=0,kx=sx,ky=ty;const j=jest?(t-jest.t0)/1700:2;if(j>1)jest=null;const jj=j<=1&&!calisiyor;
 if(h==='aslan'){const z=u*.98/627;let y=ty+u*.015,kay=0;const du=(ad,op,a=0,yy=0,ay=1,ax=.5)=>poz(g,ad,sx+kay,y+yy,z,ax,ay,a,op);
  const yuru=(op=1,yy=0)=>kare(g,'aslan',o.yuruyor?evre:4,sx,y+yy,z,313,378,0,op);
  if(c==='Y'&&!o.takil){const q=ara01(.2,.82,k),hv=Math.sin(Math.PI*q),yy=-hv*u*.36,a=(q-.5)*.75*(q>0&&q<1?1:0);golge(g,sx,ty+u*.02,u*.42*(1-hv*.35),.38*(1-hv*.5));const ic=Math.min(ara01(.17,.26,k),1-ara01(.78,.87,k));yuru(1-ic,yy);if(ic>0)poz(g,'aslan_atla',sx,y+yy-u*.3,z,.5,.5,a,ic);mx=sx+u*.4;my=y+yy-u*.34+a*u*.4;}
  else{golge(g,sx,ty+u*.02,u*.46,.42);let p=0,poza=null;if(c==='M'&&o.kosar){p=Math.min(ara01(.58,.68,k),1-ara01(.93,1,k));poza='aslan_kokla';}if((c==='L'&&o.kosar)||jj){const kk=jj?j:k;p=Math.min(ara01(jj?0:.3,jj?.1:.38,kk),1-ara01(.88,.96,kk));poza='aslan_kukre';}
   if(o.yat){poz(g,'aslan_yat',sx,y+u*.02,z,.5,1,0,1,1+Math.sin(t/900)*.008);mek=false;}
   else{const s=c==='S'&&o.kosar?Math.sin(Math.PI*ara01(.1,.9,k))*u*.05:0;y+=s;if(p<1)yuru(1);if(p>0){if(poza==='aslan_kukre')poz(g,poza,sx+u*.02,y,z,.5,1,Math.sin(t/38)*.004,p);else poz(g,poza,sx+u*.02,y,z,.5,1,0,p);}
    mx=sx+u*.428;my=y-u*.35;if(poza==='aslan_kokla'&&p>.5){mek=false;}if(poza==='aslan_kukre'&&p>.4){mx=sx+u*.2;my=y-u*.33;}}}
  if(mek&&!o.teslim)zarf(g,mx,my,u*.115,true,Math.sin(t/300)*.08);hayvanKutu=[sx-u*.5,ty-u*.65,u,u*.7];return;}
 if(h==='leylek'){const z=u*.92/462;let y=H*.0+ty-u*.62+Math.sin(t/900)*u*.012,a=0,ad='uc';const f=o.takil||!o.kosar?t/85:evre;
  if(c==='C'||c==='takil'||!c){}
  if(c==='Y'){y-=Math.sin(Math.PI*k)*u*.34;a=-Math.cos(Math.PI*k)*.3;}
  if(c==='S'){ad='suz';a=Math.sin(k*Math.PI*2)*.07;y+=Math.sin(k*Math.PI)*u*.04;}
  if(c==='M'){y+=Math.sin(Math.PI*k)*u*.05;if(k>.45)mek=false;}
  if((c==='L'&&o.son)){const q=yyum(.05,.45,k),hy2=ty+u*.05-u*.56*(495/400)+u*.12;if(k<.45){y=y+(hy2-u*.2-y)*q;a=.12*Math.sin(Math.PI*q);ad=k>.2?'suz':'uc';}else{const b=k<.95?Math.abs(Math.sin(t/38))*.02:0;const zz=u*.92/462*.86;poz(g,'leylek_dur',sx,hy2,zz,.45,1,-.02-b*2,1,1);hayvanKutu=[sx-u*.3,hy2-u*.75,u*.6,u*.8];return;}}
  if((c==='L'&&!o.son)||jj){const kk=jj?j:k;a=-Math.sin(Math.PI*Math.min(1,kk))*.16+Math.sin(t/36)*.018;}
  if(o.kalk){const hy2=ty+u*.05-u*.56*(495/400)+u*.12;poz(g,'leylek_dur',sx,hy2,z*.86,.45,1,0,1,1);hayvanKutu=[sx-u*.3,hy2-u*.75,u*.6,u*.8];return;}
  golge(g,sx,ty+u*.05,u*.24,.2);if(ad==='suz')poz(g,'leylek_suzul',sx,y,z,.46,.62,a);else kare(g,'leylek',f,sx,y,z,230,248,a);
  const ux=ad==='suz'?.44:.462,uy=ad==='suz'?.0:.015;mx=sx+Math.cos(a)*u*ux-Math.sin(a)*u*uy;my=y+Math.sin(a)*u*ux+u*uy;if(mek&&!o.teslim)zarf(g,mx-u*.02,my,u*.15,true,Math.sin(t/260)*.1);hayvanKutu=[sx-u*.5,y-u*.4,u,u*.7];return;}
 { const z=u*.86/546;let y=ty-u*.5+Math.sin(t/1100)*u*.02,a=0;const f=o.kosar&&!o.takil?evre:t/110;
  if(c==='Y'){const q=Math.sin(Math.PI*k);y-=q*u*.36;a=-Math.cos(Math.PI*k)*.42;}
  if(c==='S')a=Math.sin(k*Math.PI*2)*.1;
  if(c==='M'){a=.1*Math.sin(Math.PI*k);if(k>.5)mek=false;}
  if(o.kalk||(c==='L'&&o.son&&k>.34)){const q=o.kalk?1:ara01(.34,.5,k),kz=o.kalk?0:Math.sin(t/110)*(k<.95?1:0),yy=ty-u*.02;golge(g,sx,yy,u*.36,.35);poz(g,k>.9||o.kalk?'caretta_yat':'caretta_surun',sx-u*.12*(1-q),yy,z,.5,1,kz*.025);if(kz>.9&&Math.random()<.5)sac(sx-u*.3,yy-4,'toz',1);hayvanKutu=[sx-u*.45,yy-u*.4,u*.9,u*.45];return;}
  if(c==='L'&&!o.son||jj){const kk=jj?j:k;a=-Math.PI*2*yum(Math.min(1,kk));if(Math.random()<.3)sac(sx,y,'balon',1);}
  if(c==='L'&&o.son)y+=(ty-u*.24-y)*yyum(0,.34,k);
  golge(g,sx,ty+u*.05,u*.3,.16);if(c==='S')poz(g,'caretta_suzul',sx,y,z,.45,.5,a);else if(c==='Y'&&k<.36)kare(g,'caretta',f,sx,y,z,270,144,a);else kare(g,'caretta',f,sx,y,z,270,144,a);
  g.save();g.translate(sx,y);g.rotate(a);if(mek&&!o.teslim)zarf(g,-u*.1,-u*.225,u*.135,false,-.1);g.restore();if(Math.random()<.02)sac(sx+u*.38,y,'balon',2);hayvanKutu=[sx-u*.45,y-u*.35,u*.9,u*.7];}}
function sahne(t){const [g,W,H]=tuval($('#g1'));if(W<2||H<2)return;const L=duzen(W,H),cw=L.cw,dt=Math.min(60,t-sonT);sonT=t;
 const c=K.c==='takil'?'takil':K.c,k=c&&c!=='takil'?Math.min((t-K.t0)/SURE(c),1):1,kosar=!!(c&&c!=='takil'&&k<1);
 const mk=c==='M'&&!hy().ucar?yyum(0,.6,k):c==='L'?(hy().ucar?yyum(0,.45,k):yyum(0,.32,k)):(c==='M'?yum(k):(calisiyor?k:yum(k)));
 const p=c==='takil'?K.hedefP:K.p+(K.hedefP-K.p)*mk,x0=p*cw;const hiz=Math.abs(x0-oncekiX);oncekiX=x0;const yuruyor=hiz>.05;
 evre+=kayit.hayvan==='aslan'?hiz/L.u*16*2.6:kosar?dt/(c==='Y'?48:62)*(kayit.hayvan==='caretta'?.62:1):0;
 const enk=Math.max(0,((serbest?3:gor.length)+.2)*cw);if(!suruk&&(calisiyor||kosar))kaydir*=.9;kaydir=Math.max(-cw,Math.min(enk,kaydir));
 const kam=x0-Math.min(W*.34,cw*1.15)+kaydir,n=serbest?1e6:gor.length;L.kay=hy().bg==='kir'?t*.002:0;
 g.fillStyle='#223';g.fillRect(0,0,W,H);zemin(g,W,H,kam,L);
 if(hy().bg==='deniz'){const bx=((-t*.035)%(W+700)+W+700)%(W+700)-350;g.save();g.globalAlpha=.6;nesne(g,'balik',bx,H*.42+Math.sin(t/900)*10,Math.min(170,W*.2));g.restore();}
 isik(g,W,H,t);
 const ilk=Math.max(0,Math.floor(kam/cw)-1),sn=Math.ceil((kam+W)/cw)+1;
 for(let i=ilk;i<=sn;i++){const h=i<n?(serbest?(kayit.hayvan==='leylek'||i%3?'d':'d'):gor[i]):null;if(h)esya(g,h,i*cw-kam,W,H,L,t,i);}
 const son=!serbest&&gor[K.hedefP]==='y',bitti=son&&c==='L'&&k>=1,sx=x0-kam,teslim=!serbest&&K.hedefP>=0&&!gor.slice(K.hedefP+(c==='M'&&k<1?0:1)).includes('e')&&/e/.test(gor);
 // düşen mektup
 for(const d of dusen){const q=(t-d.t0)/850;if(q<0||q>1.02)continue;const u=L.u,hh=kayit.hayvan,bx=d.p*cw-kam;let ax,ay,ex,ey;if(hh==='leylek'){ax=bx+u*.2;ay=L.yy-u*.55;ex=bx+u*.24;ey=L.yy-u*.06;}else if(hh==='aslan'){ax=bx+u*.2;ay=L.yy-u*.25;ex=bx+u*.33;ey=L.yy-u*.36;}else{ax=bx;ay=L.yy-u*.66;ex=bx+u*.24;ey=L.yy-u*.44;}zarf(g,ax+(ex-ax)*q,ay+(ey-ay)*(hh==='leylek'?q*q:q)-(hh==='leylek'?0:Math.sin(Math.PI*q)*u*.1),u*.14*(1-q*.45),false,q*.6);}
 hayvanCiz(g,sx,L,H,t,c,k,{kosar,yuruyor,takil:c==='takil',son,teslim,kalk:bitti,yat:bitti&&kayit.hayvan==='aslan'});
 for(let i=ilk;i<=sn;i++){const h=i<n&&!serbest?gor[i]:null,x=i*cw-kam;if(h==='r'&&kayit.hayvan==='aslan'&&Math.abs(x-sx)<cw*.95){dereOn(g,x,L,H,t,sx);if(yuruyor&&Math.random()<.35&&Math.abs(x-sx)<cw*.42)sac(sx+(Math.random()-.5)*L.u*.7,L.yy,'su',2);}if(h==='?')sis(g,x,H,cw,t,L);}
 if(kayit.hayvan==='aslan'&&yuruyor&&c==='C'&&Math.random()<.12)sac(sx-L.u*.3,L.yy+2,'toz',1);
 if(c==='takil'&&hayvanKutu){const bx=sx+L.u*.3,by=hayvanKutu[1]+L.u*.02,r=Math.max(20,L.u*.08);g.fillStyle='#fff';g.strokeStyle='#e8731c';g.lineWidth=3;g.beginPath();g.arc(bx,by,r,0,7);g.fill();g.stroke();g.fillStyle='#22384a';g.font=`900 ${r*1.25}px Nunito,system-ui`;g.textAlign='center';g.fillText('?',bx,by+r*.42);}
 tozCiz(g,t);vakitCiz(g,W,H,t,L);
 g.save();g.font=`900 ${L.cw*.3}px Nunito,system-ui`;g.textAlign='center';g.lineWidth=L.cw*.05;g.lineJoin='round';g.strokeStyle='#22384a';g.fillStyle='#fff';for(const x of sorular){g.strokeText('?',x,L.yy-L.u*.36);g.fillText('?',x,L.yy-L.u*.36);}sorular=[];g.restore();
 konfeti=konfeti.filter(q=>t-q.t0<1500);konfeti.forEach(q=>{const u=(t-q.t0)/1000;g.save();g.globalAlpha=Math.max(0,1-u/1.5);g.translate((q.x+q.vx*u)*W,(q.y+q.vy*u+.6*u*u)*H);g.rotate(q.a+u*4);g.fillStyle=q.r;g.fillRect(-6,-4,12,8);g.restore();});}
/* Işık huzmeleri ve havada asılı tozlar */
function isik(g,W,H,t){const b=hy().bg;if(b==='kir')return;g.save();g.globalCompositeOperation='screen';for(let i=0;i<5;i++){const x=W*(.06+i*.21)+Math.sin(t/3000+i)*18;g.globalAlpha=(.16+.1*Math.sin(t/1700+i*2))*(kayit.vakit===2?.4:1);g.save();g.transform(1,0,.32,1,x,-8);g.drawImage(R.huzme,0,0,W*(.09+.03*(i%3)),H*.9);g.restore();}
 for(let i=0;i<22;i++){const x=(i*137.5+t*.006*(1+i%3))%W,y=(i*71+Math.sin(t/1500+i)*20)%(H*.8);g.globalAlpha=.25+.25*Math.sin(t/700+i);g.fillStyle=b==='orman'?'#ffe9b0':'#dff9ff';g.beginPath();g.arc(x,y,1.2+i%3*.6,0,7);g.fill();}g.restore();}
function vakitCiz(g,W,H,t,L){const v=kayit.vakit;if(!v)return;g.save();g.globalCompositeOperation='multiply';const q=g.createLinearGradient(0,0,0,H);if(v===1){q.addColorStop(0,'#d98a86');q.addColorStop(.6,'#ffc07a');q.addColorStop(1,'#d79a74');}else{q.addColorStop(0,'#26365f');q.addColorStop(1,'#4b5f8d');}g.fillStyle=q;g.fillRect(0,0,W,H);g.globalCompositeOperation='screen';
 if(v===1){const r=g.createRadialGradient(W*.78,H*.3,0,W*.78,H*.3,W*.4);r.addColorStop(0,'#ffb45c88');r.addColorStop(1,'#ffb45c00');g.fillStyle=r;g.fillRect(0,0,W,H);}
 else{const b=hy().bg;if(b==='kir'){for(let i=0;i<46;i++){g.globalAlpha=.35+.5*Math.abs(Math.sin(t/900+i*1.7));g.fillStyle='#fff';g.beginPath();g.arc((i*173.3)%W,(i*59.7)%(H*.5),.8+i%3*.5,0,7);g.fill();}g.globalAlpha=1;const r=g.createRadialGradient(W*.82,H*.16,H*.03,W*.82,H*.16,H*.3);r.addColorStop(0,'#fff8e0');r.addColorStop(.12,'#dfe8ff66');r.addColorStop(1,'#dfe8ff00');g.fillStyle=r;g.fillRect(0,0,W,H);}
  else for(let i=0;i<18;i++){const x=(i*211+Math.sin(t/1300+i)*46+W)%W,y=H*(.35+.5*((i*.37)%1))+Math.cos(t/1100+i*2)*18,a=Math.max(0,Math.sin(t/600+i*1.9));const r=g.createRadialGradient(x,y,0,x,y,11);r.addColorStop(0,b==='orman'?`rgba(225,255,120,${a})`:`rgba(120,255,240,${a*.8})`);r.addColorStop(1,'rgba(120,255,160,0)');g.fillStyle=r;g.beginPath();g.arc(x,y,11,0,7);g.fill();}}
 g.restore();}
/* Dokunma: hayvana dokun, yolu kaydır, doğaya dokun */
function dokunus(cv){let bx=0,by=0,k0=0,gez=false;cv.addEventListener('pointerdown',e=>{uyan();bx=e.offsetX;by=e.offsetY;k0=kaydir;gez=false;suruk=cv.id;try{cv.setPointerCapture(e.pointerId);}catch(x){}});cv.addEventListener('pointermove',e=>{if(suruk!==cv.id||cv.id!=='g1'||calisiyor)return;const d=e.offsetX-bx;if(Math.abs(d)>8)gez=true;if(gez)kaydir=k0-d;});
 const son=e=>{if(suruk!==cv.id)return;suruk=null;if(gez)return;const h=hayvanKutu;if(h&&bx>h[0]&&bx<h[0]+h[2]&&by>h[1]&&by<h[1]+h[3]&&!calisiyor){jestYap();return;}const b=hy().bg;if(b==='deniz'){sac(bx,by,'balon',12);for(let i=0;i<4;i++)nota(420+i*120,.07,'sine',.07,i*.06);}else if(b==='orman'){sac(bx,by,'yaprak',12);gurultu(.35,2500,1200,.06,.7);}else{sac(bx,by,by<cv.clientHeight*.7?'kus':'yaprak',7);nota(2600,.07,'sine',.05);nota(3000,.07,'sine',.05,.1);}};
 cv.addEventListener('pointerup',son);cv.addEventListener('pointercancel',()=>{suruk=null;});}
dokunus($('#g1'));dokunus($('#g0'));
let gx=0;
function kapak(t){const [g,W,H]=tuval($('#g0'));if(W<2||H<2)return;const L=duzen(W,H);L.u=Math.min(H*.92,W*.62);const dt=Math.min(60,t-sonT);sonT=t;const dur=jest&&kayit.hayvan==='aslan';if(!dur&&!sakin){gx+=dt*L.u*.00042;evre+=kayit.hayvan==='aslan'?dt*L.u*.00042/L.u*16*3:dt/(kayit.hayvan==='caretta'?100:64);}zemin(g,W,H,gx,L);isik(g,W,H,t);hayvanCiz(g,W*.48,L,H,t,null,1,{kosar:true,yuruyor:!dur&&!sakin});tozCiz(g,t);vakitCiz(g,W,H,t,L);}
let yavas=0,onceki=0;
function dongu(t){const f=t-onceki;onceki=t;if(f<200&&!document.hidden){yavas=yavas*.96+(f>30?1:0)*.04;if(yavas>.6&&OLCEK>1){OLCEK=Math.max(1,OLCEK-.35);yavas=0;}}if($('#oyun').classList.contains('acik'))sahne(t);else if($('#giris').classList.contains('acik'))kapak(t);requestAnimationFrame(dongu);}
