import json,sys
from playwright.sync_api import sync_playwright
G=open('/home/claude/is/arac/grafik.js').read()
with sync_playwright() as p:
  b=p.chromium.launch()
  for id in sys.argv[1:]:
    D=json.load(open(f'/home/claude/is/lise/icerik/{id}.json',encoding='utf8'))
    L=[(k['k']+'#'+str(i),q['s'],q['g']) for k in D['kaz'] for i,q in enumerate(k['q'],1) if q.get('g')]
    for s in range(0,len(L),9):
      pg=b.new_page(viewport={'width':1230,'height':700})
      pg.set_content('''<style>body{font:14px Nunito,sans-serif;margin:8px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px;color:#14213d}div.k{border:1px solid #aaa;padding:6px;border-radius:8px}svg{width:100%}figure{margin:4px 0}figcaption{font-weight:700;text-align:center}table{border-collapse:collapse;width:100%}td,th{border:1px solid #888;padding:3px;text-align:center}p{margin:2px;font-size:12px}b{color:#c00}</style>''')
      pg.evaluate('([c,L])=>{const f=new Function(c+";return gorsel")();document.body.innerHTML+=L.map(x=>`<div class=k><b>${x[0]}</b>${f(x[2])}<p>${x[1].slice(0,330)}</p></div>`).join("")}',[G,L[s:s+9]])
      f=f'/home/claude/is/lise/onizleme/{id}-{s//9+1}.png';pg.screenshot(path=f,full_page=True);print(f);pg.close()
