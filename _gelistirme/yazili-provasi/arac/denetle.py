import json,sys,re,collections
S=json.load(open('/home/claude/site-1/_gelistirme/yazili-provasi/iskelet.json'));T=0;top=0
YASAK=re.compile(r'savaş|\*\*|\\frac|\$|<b>|<br',re.I)
def sade(t): return t.replace('I','ı').replace('İ','i').lower().replace('â','a').replace('î','i').replace('û','u').replace('’',"'")
def bul(alt,c):
  a=sade(alt)
  if re.fullmatch(r'[\d.,/]+',a): return re.search(r'(?<![\d.,/])'+re.escape(a)+r'(?![\d/]|[.,]\d)',c)
  return a in c
for id in (sys.argv[1:] or [k for k in S]):
  H=[]
  try: D=json.load(open(f'/home/claude/site-1/_gelistirme/yazili-provasi/icerik/{id}.json',encoding='utf8'))
  except Exception as e: print(id,'OKUNAMADI',e);T+=1;continue
  is_=S[id]['kaz'];kod=[k['k'] for k in D['kaz']]
  if id!='7-tur' and kod!=[k['k'] for k in is_]: H.append(f'kazanım kodları/sırası farklı: {set(k["k"] for k in is_)^set(kod)}')
  mx={k['k']:max(k['d'] or [1]) for k in is_};gor=0;n=0;sorular=[]
  for k in D['kaz']:
    for f,t in(('ad',str),('oz',list),('hata',list),('taktik',str),('veli',str),('q',list)):
      if not isinstance(k.get(f),t) or not k[f]: H.append(f'{k["k"]} alan eksik {f}')
    if len(k['ad'])>70: H.append(f'{k["k"]} ad uzun')
    if not 4<=len(k['oz'])<=7: H.append(f'{k["k"]} oz {len(k["oz"])}')
    m=mx.get(k['k'],1);en={1:3,2:4,3:6}.get(m,3)
    if len(k['q'])<en: H.append(f'{k["k"]} soru {len(k["q"])}<{en}')
    if len({q.get("z") for q in k['q']})<2: H.append(f'{k["k"]} zorluk tek tip')
    for i,q in enumerate(k['q'],1):
      y=f'{k["k"]}#{i}';n+=1;sorular.append(q.get('s',''))
      if q.get('z') not in(1,2,3): H.append(y+' z')
      if not re.fullmatch('[A-F]',q.get('set','')): H.append(y+' set')
      for f in('s','ip','cv'):
        if not isinstance(q.get(f),str) or len(q[f])<8: H.append(y+' '+f)
      if q.get('m') and q['m'] not in D.get('metinler',{}): H.append(y+' metin yok '+q['m'])
      o=q.get('olcut',[])
      if sum(x['p'] for x in o)!=10 or not 2<=len(o)<=5 or any(not isinstance(x['p'],int) for x in o): H.append(y+f' ölçüt toplamı {sum(x["p"] for x in o)} / {len(o)}')
      c=sade(q.get('cv',''))
      for x in o:
        if 'a' not in x: H.append(y+' a yok');continue
        for g in x['a']:
          if not isinstance(g,list) or not g: H.append(y+' a grubu bozuk');continue
          if not any(bul(z,c) for z in g): H.append(y+f' örnek cevap anahtarı tutmuyor: {g}')
      g=q.get('g')
      if g:
        gor+=1
        if g.get('tip')=='tablo':
          if any(len(r)!=len(g['b']) for r in g['r']): H.append(y+' tablo sütun')
        elif g.get('tip') in('sutun','cizgi'):
          if len(g['e'])!=len(g['d']): H.append(y+' grafik')
        elif g.get('tip')=='histogram':
          if len(g['s'])!=len(g['d']): H.append(y+' histogram')
        elif g.get('tip')=='svg':
          import xml.etree.ElementTree as E
          try: E.fromstring(g['k'])
          except Exception as e: H.append(y+f' svg {e}')
          if re.search(r'<script|<style|href|\bid=|font-family',g['k']): H.append(y+' svg yasak öge')
          if not g.get('alt'): H.append(y+' svg alt')
          for f in re.findall(r"font-size=['\"]([\d.]+)",g['k']):
            if float(f)<12: H.append(y+f' svg yazı {f}')
        else: H.append(y+' g tipi')
  ham=json.dumps(D,ensure_ascii=False)
  for m in YASAK.finditer(ham): H.append('yasak: '+ham[max(0,m.start()-30):m.end()+20])
  for s,c in collections.Counter(sorular).items():
    if c>1: H.append('aynı soru: '+s[:50])
  zz=collections.Counter(q['z'] for k in D['kaz'] for q in k['q'])
  print(f'{id}: {len(D["kaz"])} çıktı · {n} soru · {gor} görsel · zorluk {dict(zz)} · {len(H)} hata');top+=n
  for h in H: print('  -',h)
  T+=len(H)
print('TOPLAM soru',top,'hata',T)
