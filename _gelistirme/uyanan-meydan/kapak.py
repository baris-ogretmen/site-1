from pw import *
with sync_playwright() as p:
    g=ac(p,1280,720)
    g.evaluate("""()=>{UM.kayit.duz=1;const cs=['0,0;1,0;0,1','0,0;1,0;2,0;1,1','0,0;0,1;0,2','0,0;1,0;1,1','0,0;1,0;0,1;1,1','0,0;0,1;1,1','0,0;1,0;2,0'];for(let i=0;i<8;i++){UM.kayit.yil['1/0/'+i]=3;UM.kayit.can['1/0/'+i]=cs[i%7]};UM.macera(0,7);
      const t=UM.tb[0],s=UM.coz(t.L,1).sol[0];s.forEach((m,i)=>UM.uyandir(t,i,m));}""")
    ileri(g,2.2)
    g.evaluate("()=>{S3.gecSil();S3.calis=false;UM.tb[0].m.canlar.forEach(c=>{c.kalk(0);c.dans=0;});}")
    g.evaluate("""()=>{UM.final(0);}"""); ileri(g,6.0)
    g.evaluate("""()=>{S3.calis=false;const G=S3.DG;S3.gecSil();G.uyanik=1;G.ac=1;G.agiz.scale.y=.01;G.gul.visible=true;S3.dev.position.y=9.3;G.kol.forEach(a=>a.position.y=-8.6);
      const c=UM.tb[0].m.canlar;c.forEach(a=>{a.dans=1;a.kirp=9;});S3.seyirci.forEach((a,i)=>{a.dans=1;a.kirp=9;a.g.scale.setScalar(.8);a.g.position.set(i<4?-3.4+(i%4)*-.0:3.4,.02,-2+ (i%4)*1.6);});
      S3.seyirci.forEach((a,i)=>{a.g.position.x=i%2?3.55:-3.55;a.g.position.z=-1.8+Math.floor(i/2)*1.5;});
      S3.KH.p.set(0,12.6,36);S3.KH.h.set(0,7.4,0);S3.KH.sx=.36;S3.KH.sy=-.06;S3.hemen();G.kirp=9;for(let i=0;i<9;i++)S3.parcacik(S3.V((Math.random()-.5)*13,12,2),26,S3.D.can,1.8);}""")
    ileri(g,.52)
    g.add_style_tag(content='#balon,#panel,#ust,#dugmeler,.tepsi,#isaret{display:none!important}')
    g.set_viewport_size({'width':1280,'height':720}); 
    g.evaluate("""()=>{const L=document.createElement('div');L.innerHTML=`<style>.kp{position:fixed;left:44px;top:40px;width:560px;color:#fff;z-index:99}.kp h1{font-size:122px;line-height:.86;text-shadow:0 6px 0 #b43c22,0 14px 30px rgba(60,20,20,.35)}.kp p{font-size:30px;line-height:1.2;margin-top:22px;color:#2a2233}.kc2{display:flex;gap:12px;margin-top:22px}.kc2 canvas{width:112px;height:112px;background:#fff8ea;border-radius:20px;box-shadow:0 5px 0 rgba(42,34,51,.4)}.kf{position:fixed;left:44px;bottom:34px;z-index:99;font-size:22px;line-height:1.35;color:#2a2233;background:#fff8ea;border-radius:18px;padding:12px 20px;box-shadow:0 5px 0 rgba(42,34,51,.35)}</style>
      <div class="kp"><h1>Uyanan<br>Meydan</h1><p>Taşlarda saklanan canları bul,<br>uyuyan devi uyandır!</p><div class="kc2" id="kc2"></div></div><div class="kf">Anaokulu – 8. sınıf · Akıl ve zekâ oyunu<br>8 dünya, 192 bölüm · Barış Öğretmen</div>`;document.body.appendChild(L);
      const t=UM.tb[0];}""")
    ps=g.evaluate("()=>UM.tb[0].kart.map(b=>b.firstChild.toDataURL())")
    g.evaluate("l=>l.forEach(u=>{const i=new Image();i.src=u;i.style.cssText='width:112px;height:112px;background:#fff8ea;border-radius:20px;box-shadow:0 5px 0 rgba(42,34,51,.4)';document.getElementById('kc2').appendChild(i)})",ps)
    g.wait_for_timeout(300);g.evaluate("S3.ciz()");g.screenshot(path='kapak.png');print(g.hatalar)
