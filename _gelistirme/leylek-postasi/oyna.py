from sun import ac
from playwright.sync_api import sync_playwright
U=ac();E=[]
with sync_playwright() as p:
    b=p.chromium.launch();x=b.new_context(viewport={'width':1180,'height':820});x.route('**/fonts.g*',lambda r:r.abort());g=x.new_page();g.on('pageerror',lambda e:E.append(str(e)));g.goto(U+'?cocuk=0');g.wait_for_selector('#yukle',state='detached')
    # 135 yolculuk: çözüm kartlarını düğmelerle diz, motorla doğrula
    print(g.evaluate("""()=>{let n=0,h=[];const eski=kayit.hayvan;for(const a in HAY){kayit.hayvan=a;SINIF.forEach((s,i)=>s.sv.forEach((v,j)=>{snf=i;sv=j;serbest=false;ekran('oyun');seviyeAc();const koy=(l,k)=>{hedef=l;for(const q of k){secili=null;ciz();const b=document.querySelector(`.kart[data-c="${q.c}"]`);if(!b){h.push([a,i,j,q.c]);continue;}b.click();const d=l==='ana'?ana:paket;d[d.length-1].n=q.n;}};koy('paket',coz(v.p));koy('ana',coz(v.c));for(let t=0;t<40;t++)if(!calistir(ana,paket,dunya(v.y)).bitti){h.push([a,i,j]);break;}if(/[{}]|undefined/.test($('#gorev').textContent+$('#kartlar').textContent))h.push([a,i,j,'yazi']);n++;}));}kayit.hayvan=eski;giris();return [n,h.length,JSON.stringify(h.slice(0,5))]}"""))
    def oyna(h,sn,sv,ms):
        g.evaluate("([h,a,b])=>{kayit.hayvan=h;kayit.ses=true;snf=a;sv=b;serbest=false;ekran('oyun');seviyeAc();ana=coz(V().c);paket=coz(V().p);ciz();}",[h,sn,sv]);g.locator('#bBasla').click();g.wait_for_timeout(ms);print(h,sn,sv,g.inner_text('#balon').replace('\n',' | '))
    oyna('caretta',2,3,14500);g.screenshot(path='o1.png');oyna('leylek',6,1,14000);oyna('aslan',8,2,32000);g.screenshot(path='o2.png')
    g.evaluate("()=>{kayit.hayvan='aslan';snf=1;sv=1;ekran('oyun');seviyeAc()}");g.wait_for_timeout(300);bb=g.locator('#g1').bounding_box();k=g.evaluate('hayvanKutu');g.mouse.click(bb['x']+k[0]+k[2]/2,bb['y']+k[1]+k[3]/2);g.wait_for_timeout(500);print('jest',g.evaluate('!!jest'));g.screenshot(path='o3.png')
    g.wait_for_timeout(1800);g.mouse.move(bb['x']+900,bb['y']+100);g.mouse.down();g.mouse.move(bb['x']+300,bb['y']+100,steps=5);g.mouse.up();print('kaydir',g.evaluate('kaydir'));g.wait_for_timeout(200);g.screenshot(path='o4.png');g.locator('#vakit').click();print(g.inner_text('#vakit'))
    print('kare suresi ms',g.evaluate("()=>{const a=performance.now();for(let i=0;i<20;i++)sahne(performance.now());return (performance.now()-a)/20}"),E);b.close()
