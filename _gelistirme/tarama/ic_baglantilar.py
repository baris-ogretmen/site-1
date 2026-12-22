import re,os,json,urllib.parse as U,collections
S='/home/claude/site-1/';L=json.load(open('liste.json'));B=collections.defaultdict(set)
pat=re.compile(r'''["'`(]((?:https://baris-ogretmen\.github\.io/site-1/|\.{0,2}/)?[A-Za-z0-9ÇĞİÖŞÜçğıöşü_%][A-Za-z0-9ÇĞİÖŞÜçğıöşü ._%\-/]*\.(?:html?|png|jpe?g|webp|mp3|mp4|pdf|json|js|css|glb))(?:[?#][^"'`)]*)?["'`)]''')
for x in L:
    if x['dis']:continue
    y=U.unquote(re.split(r'[?#]',x['l'])[0]);y+= 'index.html' if y.endswith('/') else '';k=os.path.dirname(y)
    t=open(S+y,encoding='utf-8',errors='replace').read()
    for m in set(pat.findall(t)):
        if len(m)>120:continue
        r=U.unquote(m)
        if r.startswith('https://'):p=r[len('https://baris-ogretmen.github.io/site-1/'):]
        elif r.startswith('/'):p=r[1:].removeprefix('site-1/')
        else:p=os.path.normpath(os.path.join(k,r))
        if not os.path.exists(S+p) and not os.path.exists(S+r.lstrip('./')):B[(x['b'],y,x['ar'])].add(m)
for a,b in B.items():print(a,sorted(b)[:14],len(b))
