import re,json
D={'ede':'Türk Dili ve Edebiyatı','mat':'Matematik','fiz':'Fizik','kim':'Kimya','biy':'Biyoloji','tar':'Tarih','cog':'Coğrafya','fel':'Felsefe','din':'Din Kültürü ve Ahlak Bilgisi','ing':'İngilizce'}
K=r'(TDE\d|DKAB\.|FİZ\.|KİM\.|BİY\.|COĞ\.|TAR\.|FEL\.|MAT\.|ENG\.|E\d+\.|\d+\.\d+\.\d+)'
out={}
for d in D:
  g=None;b=None;n=0
  for l in open(f'tablo/{d}.md',encoding='utf8'):
    m=re.match(r'##\s*(\d+)',l)
    if m: g=int(m[1]);tema='';continue
    if g not in(9,10,11) or not l.startswith('|'): continue
    c=[x.strip() for x in l.strip().strip('|').split('|')]
    if 'Senaryo 1' in c:
      idx=[i for i,x in enumerate(c) if x=='Senaryo 1']
      if len(idx)>1: b=idx[1];n=sum(x.startswith('Senaryo') for x in c[b:])
      elif 'Ülke Geneli' in l and c.index('Senaryo 1')<[i for i,x in enumerate(c) if 'Ülke Geneli' in x][0]: b=None;n=0
      else: b=idx[0];n=sum(x.startswith('Senaryo') for x in c[b:])
      out[f'{g}-{d}']={'g':g,'ders':D[d],'n':n,'kaz':[]};continue
    if f'{g}-{d}' not in out: continue
    ki=next((i for i,x in enumerate(c[:4]) if re.match(K,x)),None)
    if ki is None: continue
    if c[0]: tema=c[0]
    m=re.match(r'(\S+?)(?:\.(?=Students)|\s+)(.*)',c[ki]);kod,ad=m[1].rstrip('.'),m[2]
    if d=='ing':
      q=re.match(r'([A-Z]+\d)\.\s*(.*)',ad)
      if q: kod+='.'+q[1];ad=q[2]
    if d=='ede': kod=kod+'.T'+(re.match(r'(\d)',tema)[1])
    v=[int(x) if x.isdigit() else 0 for x in (c[b:b+n]+['']*n)[:n]] if b else []
    out[f'{g}-{d}']['kaz'].append({'k':kod,'unite':tema,'konu':c[1] if ki>1 else '','resmi':ad,'d':v})
for k,o in out.items():
  o['toplam']=[sum(x['d'][i] for x in o['kaz']) for i in range(o['n'])]
  if o['n']:o['kaz']=[x for x in o['kaz'] if any(x['d'])]
  ks=[x['k'] for x in o['kaz']];print(k,o['n'],o['toplam'],len(ks),'TEKRAR' if len(set(ks))<len(ks) else '',ks)
json.dump(out,open('iskelet.json','w'),ensure_ascii=False,indent=1)
print(len(out),sum(len(o['kaz']) for o in out.values()))
