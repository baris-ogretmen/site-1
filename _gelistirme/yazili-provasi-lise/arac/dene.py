import sys
from playwright.sync_api import sync_playwright
U='file:///home/claude/site-1/yazili-provasi-lise.html';O='/home/claude/is/lise/ek/'
ID=sys.argv[1] if len(sys.argv)>1 else '9-fiz'
with sync_playwright() as p:
  b=p.chromium.launch();H=[]
  def yeni(w,h,**k):
    c=b.new_context(viewport={'width':w,'height':h},device_scale_factor=1.5 if w<600 else 1,**k);pg=c.new_page()
    pg.on('pageerror',lambda e:H.append(str(e)));pg.on('console',lambda m:m.type=='error' and 'ERR_' not in m.text and H.append(m.text));return pg
  t=yeni(390,844,is_mobile=True,has_touch=True)
  def s(pg,ad,full=False): pg.wait_for_timeout(250);pg.screenshot(path=O+ad+'.png',full_page=bool(full))
  def tasma(pg,ad):
    w=pg.evaluate('document.documentElement.scrollWidth-innerWidth')
    if w>1:H.append(f'{ad} yatay taşma {w}')
  t.goto(U+'?sade&gun=2026-12-23');s(t,'01-sinif');t.click(f'[data-a=sinif][data-v="{ID.split('-')[0]}"]');s(t,'02-ana',1);tasma(t,'ana')
  t.goto(U+f'?sade&gun=2026-12-23#/d/{ID}');s(t,'03-ders',1);tasma(t,'ders')
  t.locator('.ko').first.click();t.wait_for_timeout(200);t.locator('[data-a=ipucu]').first.click();t.locator('textarea').first.fill('deneme');t.locator('[data-a=kontrol]').first.click();s(t,'04-konu',1);tasma(t,'konu')
  t.goto(U+f'?sade&gun=2026-12-23#/p/{ID}/0/A/s');s(t,'05-basla');t.click('[data-a=baslat]');t.reload();t.wait_for_timeout(200);t.click('[data-a=surdur]');s(t,'06-sinav',1);tasma(t,'sınav')
  cv=t.evaluate('PR.L.map((x,i)=>i%2?"":x.q.cv)')
  for i,c in enumerate(cv):t.locator('textarea').nth(i).fill(c)
  t.locator('[data-a=bitir]').last.click();t.wait_for_timeout(100);t.locator('[data-a=bitir]').last.click();s(t,'07-puan',1);tasma(t,'puan');t.locator('[data-a=sonuc]').last.click();s(t,'08-sonuc',1);print('karne:\n',t.evaluate('PR.kr'))
  t.click('[data-git=""] >> nth=0');s(t,'09-ana2',1);t.goto(U+'?sade&gun=2026-12-23#/t');s(t,'10-tekrar');t.goto(U+'?sade&gun=2026-12-23#/plan');s(t,'11-plan',1);tasma(t,'plan')
  t.goto(U+'?sade&gun=2026-12-23#/veli');s(t,'12-veli',1);tasma(t,'veli')
  d=yeni(1280,800);d.goto(U+f'?sade&gun=2026-12-23&d={ID}&s=2');s(d,'20-ders');d.goto(U+'?sade&gun=2026-12-23#/ogt');s(d,'21-ogt',1);tasma(d,'ogt')
  d.evaluate('window.print=()=>{}');d.click('[data-a=kagit][data-v=hep]');d.wait_for_timeout(400);d.pdf(path=O+'kagit.pdf',prefer_css_page_size=True)
  d.goto(U+'?sade#/an');d.wait_for_timeout(200)
  for r in range(3):
    for q in range(5):d.fill(f'[data-h="{r}_{q}"]',str(r*3+q))
  s(d,'22-analiz',1);d.goto(U+'?sade#/op');s(d,'23-plan',1)
  k=yeni(1920,1080);k.goto(U+'?sade&cocuk=1#/ogt');k.click('[data-a=tahta]');k.wait_for_timeout(300);k.click('[data-t=ol]');k.click('[data-t=kal]');k.mouse.move(400,500);k.mouse.down();k.mouse.move(700,560,steps=5);k.mouse.up();s(k,'30-tahta')
  g=yeni(1280,800);g.goto(U+'?gun=2027-01-05&sinif=9');s(g,'31-karsilama')
  print('HATALAR',H or 'yok');b.close()
