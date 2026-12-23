from playwright.sync_api import sync_playwright
U='file:///home/claude/site-1/yazili-provasi-lise.html?sade&gun=2026-12-23'
with sync_playwright() as p:
  b=p.chromium.launch();c=b.new_context(viewport={'width':390,'height':844});g=c.new_page();H=[];g.on('pageerror',lambda e:H.append(str(e)))
  g.goto(U+'#/p/9-fiz/0/A/r');g.locator('[data-a=kontrol]').first.click();g.locator('[data-a=kaydet]').first.click();print('ipuçlu kayıt',g.evaluate('[S.def.length,Object.keys(S.us).length]'))
  g.goto(U+'#/p/9-fiz/0/A/s');g.click('[data-a=baslat]');g.locator('textarea').first.fill('yeni ay');g.wait_for_timeout(1500);g.reload();print('devam:',g.inner_text('[data-a=surdur]'));g.click('[data-a=surdur]');print(g.input_value('textarea >> nth=0'))
  g.locator('[data-a=bitir]').first.click();g.locator('[data-a=bitir]').first.click();g.locator('.olc').nth(1).click();a=g.inner_text('#top');g.reload();g.click('[data-a=surdur]');print('puanlama',a,g.inner_text('#top'))
  g.goto(U+'#/an')
  g.evaluate("""()=>{const e=document.querySelector('[data-h="0_0"]');const d=new DataTransfer();d.setData('text','\\t10\\t99\\n5\\tabc\\t3');e.dispatchEvent(new ClipboardEvent('paste',{clipboardData:d,bubbles:true,cancelable:true}))}""");print('yapıştır',g.evaluate('AN'),g.locator('.ht').count(),g.inner_text('#anS')[:90])
  for u in('?sade&d=constructor','?sade#/d/constructor','?sade#/p/toString/0/A/s','?sade#/p/9-mat/9/Prova/s','?sade#/%E0%A4%A','?sade#/p/10-mat/9/Z/s','?sade#/p/10-mat'):
    q=c.new_page();q.on('pageerror',lambda e:H.append(u+str(e)));q.goto(U.split('?')[0]+u);print(u,len(q.inner_text('main')))
  for k in('sn','us','def','gec','cv','plan','tar','og','bas','sinif'):
    for v in('null','{}','[{}]','12','"x"'):
      q=b.new_context().new_page();q.on('pageerror',lambda e:H.append(k+v+str(e)));q.add_init_script(f"localStorage.setItem('ypl_{k}','{v}')")
      for y in('ogr','veli','ogt'):q.goto(U+f'&sinif=9&rol={y}');q.wait_for_timeout(30)
      q.context.close()
  # değiştir: metin sırası ve 100 puan
  g.goto(U+'#/ogt');print('değiştir',g.evaluate("""()=>{let k=0,n=0;for(const id of Object.keys(V)){OG.id=id;OG.v='A';OG.s=V[id].sen?0:-1;OG.deg={};let L=ogL();for(let j=0;j<L.length;j++){const x=ogL()[j];A.degis(x.kok||x.a,{dataset:{s:x.a}});n++;const M=ogL(),m=M.map(y=>y.q.m||''),d=m.filter((y,i)=>y&&m.indexOf(y)!==i&&m[i-1]!==y).length;if(d||M.reduce((a,y)=>a+y.p,0)!==100||new Set(M.map(y=>y.a)).size!==M.length)k++}}OG.deg={};return[n,k]}"""))
  # bütün PDF'ler
  d=b.new_page();d.goto(U+'#/ogt');d.evaluate('window.print=()=>{}');import subprocess,re
  for i in d.evaluate('Object.keys(V)'):
    d.evaluate(f"OG.id='{i}';OG.s=V[OG.id].sen?0:1;OG.v='A';kagit('ogr')");d.wait_for_timeout(200);d.pdf(path='/tmp/k.pdf',prefer_css_page_size=True)
    t=subprocess.run(['pdftotext','-layout','/tmp/k.pdf','-'],capture_output=True,text=True).stdout.split('\f')[:-1];print(i,len(t),'sayfa, en az satır',min(len([l for l in s.split('\n') if l.strip()]) for s in t),end=' | ')
  print('\nHATA',H or 'yok')
