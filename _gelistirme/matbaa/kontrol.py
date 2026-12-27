import json,glob,sys,re
h=sys.argv[1];G=json.load(open(f'/home/claude/aa/ornek/gorev_{h}.json'));R={}
for f in sorted(glob.glob(f'/home/claude/aa/ornek/out/{h}_*.json')):
    for a,x in json.load(open(f)).items():
        for b,y in x.items():R.setdefault(a,{}).setdefault(b,{}).update(y)
E=[];n=0;ds=[0,0,0]
for a,x in G.items():
    for b,y in x.items():
        for k in y:
            r=R.get(a,{}).get(b,{}).get(k);w=f'{a}>{b}>{k}: '
            if not r:E.append(w+'YOK');continue
            n+=1
            try:
                if set(r)!=set('otbdek'):E.append(w+'alanlar')
                if len(r['o'])>190:E.append(w+'o uzun')
                if len(r['t'])!=3 or len(r['b'])!=2 or len(r['d'])!=2 or len(r['e'])!=4 or len(r['k'])!=4:E.append(w+'adet')
                for s,c,i in r['t']:
                    ds[i]+=1
                    if len(c)!=3 or len(set(c))!=3 or len(s)>160 or max(map(len,c))>48:E.append(w+'test '+s[:40])
                for s,c in r['b']:
                    if '___' not in s or len(c)>24:E.append(w+'bosluk '+s[:40])
                if sorted(z[1] for z in r['d'])!=[0,1]:E.append(w+'dy')
                if any(len(z)!=3 or (z[1]==0 and not z[2]) for z in r['d']):E.append(w+'dy düzeltme')
                if len(set(z[0] for z in r['e']))<4 or len(set(z[1] for z in r['e']))<4 or any(len(z[0])>26 or len(z[1])>56 for z in r['e']):E.append(w+'eş')
                for z in r['k']:
                    if not re.fullmatch('[A-ZÇĞİÖŞÜÂ]{3,9}',z):E.append(w+'k '+z)
                j=json.dumps(r,ensure_ascii=False)
                if ('savaş' in j.lower() or '<' in j or '**' in j):E.append(w+'yasak')
            except Exception as e:E.append(w+'yapı '+repr(e))
print(n,'konu; doğru şık dağılımı',ds);print('TAMAM' if not E else '\n'.join(E[:60])+f'\n{len(E)} sorun')
