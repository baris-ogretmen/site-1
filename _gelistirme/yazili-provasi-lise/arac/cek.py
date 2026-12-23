from playwright.sync_api import sync_playwright
from PIL import Image,ImageDraw,ImageFont
import subprocess
U='file:///home/claude/site-1/yazili-provasi-lise.html?sade&gun=2026-12-23';K='/home/claude/site-1/_gelistirme/yazili-provasi-lise/'
with sync_playwright() as p:
  b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':846},device_scale_factor=2,is_mobile=True,has_touch=True);g=c.new_page()
  g.goto(U+'&sinif=10#/ogr');g.evaluate("""()=>{const y={mat:.72,ede:.55,fiz:.4,din:.8,cog:.3,ing:.5,tar:.6,biy:.35,kim:.45,fel:.7};for(const id of idler(10)){S.us[id]={};V[id].kaz.forEach((k,i)=>S.us[id][k.k]={p:Math.min(1,y[dkod(id)]+(i%3-1)*.15),n:1})}kay('us');ciz()}""");g.wait_for_timeout(300);g.screenshot(path='k1.png')
  g.goto(U+'#/p/10-mat/0/A/s');g.click('[data-a=baslat]');g.wait_for_timeout(1200);g.evaluate("document.querySelector('.gor').closest('.kag').scrollIntoView();scrollBy(0,0)");g.wait_for_timeout(300);g.screenshot(path='k2.png')
  cv=g.evaluate('PR.L.map((x,i)=>i%3==1?x.q.cv.slice(0,x.q.cv.length/2|0):x.q.cv)')
  for i,t in enumerate(cv):g.locator('textarea').nth(i).fill(t)
  g.locator('[data-a=bitir]').first.click();g.wait_for_timeout(200);g.evaluate("document.querySelector('.cev').scrollIntoView({block:'start'});scrollBy(0,-150)");g.wait_for_timeout(200);g.screenshot(path='k3.png')
  g.locator('[data-a=sonuc]').first.click();g.wait_for_timeout(200);g.evaluate('scrollTo(0,0)');g.wait_for_timeout(200);g.screenshot(path='k4.png')
  g.goto(U+'#/veli');g.wait_for_timeout(300);g.screenshot(path='k5.png');g.goto(U+'#/plan');g.wait_for_timeout(300);g.screenshot(path='k6.png');g.goto(U+'#/k/9-fiz/FİZ.9.2.4');g.wait_for_timeout(300);g.screenshot(path='k7.png')
  d=b.new_page(viewport={'width':1280,'height':800});d.goto(U+'#/ogt');d.wait_for_timeout(300);d.screenshot(path='o1.png')
  d.evaluate("window.print=()=>{};OG.id='11-mat';OG.s=0;OG.v='A';kagit('hep')");d.wait_for_timeout(400);d.pdf(path='o.pdf',prefer_css_page_size=True)
  t=b.new_page(viewport={'width':1920,'height':1080});t.goto(U+'&cocuk=1#/ogt');t.evaluate("OG.id='10-mat';OG.s=0;tahtaAc()");t.wait_for_timeout(300);[t.click('[data-t=ol]') for _ in range(2)];t.wait_for_timeout(200);t.screenshot(path='o3.png')
  k=b.new_page(viewport={'width':1200,'height':675});k.goto('file://'+K+'kapak.html');k.wait_for_timeout(500);k.screenshot(path='kapak.png')
F=ImageFont.truetype('/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf',30)
def m(L,o):
  w=520;h=int(w*846/390);c=Image.new('RGB',((w+30)*len(L)+30,h+110),'#1f5557');d=ImageDraw.Draw(c)
  for i,(f,t) in enumerate(L):
    x=30+i*(w+30);c.paste(Image.open(f+'.png').convert('RGB').resize((w,h)),(x,80));d.text((x+w/2,40),t,font=F,fill='#ffe14d',anchor='mm')
  c.save(o)
m([('k1','Öğrenci ana ekranı'),('k2','40 dakikalık sınav'),('k3','Ölçüt ölçüt puanlama'),('k4','Konu konu sonuç')],'01-ogrenci.png')
m([('k5','Veli bölümü'),('k6','Günlük çalışma planı'),('k7','Konu özeti')],'02-veli-plan-konu.png')
subprocess.run('pdftoppm -r 80 -png o.pdf op; montage op-01.png op-1.png op-02.png op-2.png op-04.png op-4.png -tile 3x -geometry +10+10 -background "#1f5557" 04-kagit.png 2>/dev/null; ls op*',shell=True)
