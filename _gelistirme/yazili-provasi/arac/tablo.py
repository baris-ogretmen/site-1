import re,json
D={'din':'Din Kültürü ve Ahlak Bilgisi','fen':'Fen Bilimleri','mat':'Matematik','sos':'Sosyal Bilgiler','tur':'Türkçe','ing':'İngilizce'}
out={}
for d in D:
  g=None;b=None
  for l in open(f'tablo/{d}.md',encoding='utf8'):
    l=l.replace('\\.','.')
    m=re.match(r'##\s*(\d)',l)
    if m: g=int(m[1]); hdr=None; unite='';konu='';continue
    if g not in(5,6,7) or not l.startswith('|'): continue
    c=[x.strip() for x in l.strip().strip('|').split('|')]
    if 'Senaryo 1' not in c and any('1. Ortak Yaz' in x for x in c):
      h=c; i1=next(i for i,x in enumerate(c) if '1. Dönem 1. Ortak' in x); continue
    if 'Senaryo 1' in c:
      idx=[i for i,x in enumerate(c) if x=='Senaryo 1']
      if len(idx)>1: b=idx[1]; n=len([x for x in c[b:] if x.startswith('Senaryo')])
      elif d=='mat' and g==6: b=idx[0]; n=5
      else: b=None;n=0
      out[f'{g}-{d}']={'g':g,'ders':D[d],'n':n,'kaz':[]}; continue
    ki=next((i for i,x in enumerate(c) if re.match(r'(DKAB\.|FB\.|MAT\.|SB[ .]7?|T\.[OY]|ENG\.|E\d\.)[\w.]+\s',x)),None)
    if ki is None or f'{g}-{d}' not in out: continue
    if c[0]: unite=c[0]
    kod,ad=re.match(r'((?:DKAB|FB|MAT|SB|T|ENG|E\d)\.[\w.]*?)(?:\.\s*|\s+)(\D.*)',c[ki].replace('SB 7','SB.7').replace('  ',' ')).groups()
    if d=='ing':
      m=re.match(r'([RVGW]\d)\.\s*',ad)
      if m: kod+='.'+m[1]; ad=ad[m.end():]
    v=[int(x) if x.isdigit() else 0 for x in (c[b:b+n]+['']*n)[:n]] if b else []
    out[f'{g}-{d}']['kaz'].append({'k':kod,'unite':unite,'resmi':ad,'d':v})
for k,o in out.items():
  o['toplam']=[sum(x['d'][i] for x in o['kaz']) for i in range(o['n'])]
  if k!='7-tur': o['kaz']=[x for x in o['kaz'] if any(x['d'])]
  print(k,o['n'],o['toplam'],len(o['kaz']),[x['k'] for x in o['kaz']][:3])
json.dump(out,open('iskelet.json','w'),ensure_ascii=False,indent=1)
print(sum(len(o['kaz']) for o in out.values()))
